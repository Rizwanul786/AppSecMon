const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

function headers(json = true) {
  const h = {};

  if (json) {
    h["Content-Type"] = "application/json";
  }

  return h;
}

async function handle(res) {
  if (!res.ok) {
    let detail = res.statusText;

    try {
      const body = await res.json();
      detail = body.detail || detail;
    } catch {
      // ignore
    }

    throw new Error(detail);
  }

  return res;
}

export async function getSqlmapCommands() {
  try {
    const response = await fetch(`${API_BASE}/sqlmap/commands`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Failed to fetch SQLMAP commands');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching SQLMAP commands:', error);
    throw error;
  }
}

export async function executeSqlmapCommand({ targetUrl, command, args, database, table }) {
  try {
    const response = await fetch(`${API_BASE}/sqlmap/execute`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        targetUrl,
        command,
        args,
        database: database || '',
        table: table || '',
      }),
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Failed to execute SQLMAP command');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error executing SQLMAP:', error);
    throw error;
  }
}

export async function getSqlmapResult(scanId) {
  try {
    const response = await fetch(`${API_BASE}/sqlmap/result/${scanId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Failed to get SQLMAP result');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error getting SQLMAP result:', error);
    throw error;
  }
}

export async function getSqlmapStatus(scanId) {
  try {
    const response = await fetch(`${API_BASE}/sqlmap/status/${scanId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Failed to get SQLMAP status');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error getting SQLMAP status:', error);
    throw error;
  }
}

export async function downloadSqlmapReport(scanId) {
  try {
    const response = await fetch(`${API_BASE}/sqlmap/report/${scanId}`, {
      method: 'GET',
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Failed to download report');
    }
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sqlmap_report_${scanId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Error downloading report:', error);
    throw error;
  }
}

export async function getMe() {
  const response = await fetch(`${API_BASE}/api/auth/me`, {
    method: "GET",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    return null;
  }

  return response.json();
}


export async function startScan({
  targetUrl,
  deepScan,
  sqlmap,
  sqlmapURL,
  loginUrl,
  pageUrls,
  maxPages,
  maxActivePages,
  authUsername,
  authPassword,
  authLoginUrl,
  sessionCookies,
}) {
  const res = await fetch(`${API_BASE}/scan`, {
    method: "POST",

    headers: headers(),

    // IMPORTANT:
    // Send the HttpOnly authentication cookie
    credentials: "include",

    body: JSON.stringify({
      target_url: targetUrl,
      deep_scan: deepScan,

      sqlmap: sqlmap,
      sqlmapURL: sqlmapURL,

      login_url: loginUrl || null,

      page_urls:
        pageUrls && pageUrls.length
          ? pageUrls
          : null,

      max_pages: maxPages || 20,
      max_active_pages: maxActivePages || 10,

      auth_username:
        authUsername || null,

      auth_password:
        authPassword || null,

      auth_login_url:
        authLoginUrl || null,

      session_cookies:
        sessionCookies || null,
    }),
  });

  await handle(res);

  return res.json();
}


export async function getScan(scanId) {
  const res = await fetch(
    `${API_BASE}/scan/${encodeURIComponent(scanId)}`,
    {
      method: "GET",
      credentials: "include",
      headers: headers(false),
    }
  );

  await handle(res);

  return res.json();
}


export async function downloadReport(scanId) {
  const res = await fetch(
    `${API_BASE}/scan/${encodeURIComponent(scanId)}/report`,
    {
      method: "GET",
      credentials: "include",
      headers: headers(false),
    }
  );

  await handle(res);

  const blob = await res.blob();

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download =
    `vulnscan-report-${scanId.slice(0, 8)}.pdf`;

  document.body.appendChild(a);

  a.click();

  a.remove();

  URL.revokeObjectURL(url);
}


export async function pollScan(
  scanId,
  {
    intervalMs = 2000,
    timeoutMs = 900000,
    onTick,
  } = {}
) {
  const start = Date.now();

  while (Date.now() - start < timeoutMs) {

    const data = await getScan(scanId);

    onTick?.(data);

    if (
      data.status === "completed" ||
      data.status === "failed"
    ) {
      return data;
    }

    await new Promise((resolve) =>
      setTimeout(resolve, intervalMs)
    );
  }

  throw new Error(
    "Scan timed out waiting for results"
  );
}


const API_BASE_URL = 'http://localhost:8000/api';


export async function startSecurityScan(scanData) {
  try {
    const formattedData = {
      ...scanData,
      target_scope_confirmed: true,
      requests: scanData.requests.map(request => ({
        ...request,
        id: String(request.id),

        headers: (request.headers || []).map(header => ({
          ...header,
          id: String(header.id)
        })),

        params: (request.params || []).map(param => ({
          ...param,
          id: String(param.id)
        }))
      }))
    };

    const response = await fetch(
      `${API_BASE_URL}/security-scan/scan`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formattedData)
      }
    );

    if (!response.ok) {
      const errorData = await response.json();

      throw new Error(
        typeof errorData.detail === 'string'
          ? errorData.detail
          : JSON.stringify(errorData.detail || errorData)
      );
    }

    return await response.json();

  } catch (error) {
    console.error('Error starting security scan:', error);
    throw error;
  }
}


export async function getScanStatus(scanId) {
  try {
    const response = await fetch(`${API_BASE_URL}/security-scan/status/${scanId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Failed to get scan status');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error getting scan status:', error);
    throw error;
  }
}

export async function getScanResults(scanId) {
  try {
    const response = await fetch(`${API_BASE_URL}/security-scan/results/${scanId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Failed to get scan results');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error getting scan results:', error);
    throw error;
  }
}

export async function getSecurityTestInfo() {
  try {
    const response = await fetch(`${API_BASE_URL}/security-scan/test-info`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Failed to get test info');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error getting test info:', error);
    throw error;
  }
}




export async function saveScanReport(reportData) {
  try {
    const response = await fetch(`${API_BASE_URL}/reports/save`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(reportData),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to save report');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error saving report:', error);
    throw error;
  }
}


export async function getReports(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.scan_type) params.append('scan_type', filters.scan_type);
    if (filters.status) params.append('status', filters.status);
    if (filters.search) params.append('search', filters.search);
    if (filters.user_id) params.append('user_id', filters.user_id);
    if (filters.limit) params.append('limit', filters.limit);
    if (filters.offset) params.append('offset', filters.offset);
    
    const response = await fetch(`${API_BASE_URL}/reports/list?${params.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to fetch reports');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching reports:', error);
    throw error;
  }
}


export async function getReportDetails(reportId) {
  try {
    const response = await fetch(`${API_BASE_URL}/reports/${reportId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to fetch report details');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching report details:', error);
    throw error;
  }
}


export async function deleteReport(reportId) {
  try {
    const response = await fetch(`${API_BASE_URL}/reports/${reportId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to delete report');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error deleting report:', error);
    throw error;
  }
}


export async function bulkDeleteReports(reportIds) {
  try {
    const response = await fetch(`${API_BASE_URL}/reports/bulk-delete`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(reportIds),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to delete reports');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error deleting reports:', error);
    throw error;
  }
}


export async function downloadReportPDF(reportId) {
  try {
    const response = await fetch(`${API_BASE_URL}/reports/${reportId}/pdf`, {
      method: 'GET',
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to download PDF');
    }
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scan_report_${reportId}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Error downloading PDF:', error);
    throw error;
  }
}


export async function downloadReportJSON(reportId) {
  try {
    const response = await fetch(`${API_BASE_URL}/reports/${reportId}/json`, {
      method: 'GET',
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to download JSON');
    }
    
    const data = await response.json();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scan_report_${reportId}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Error downloading JSON:', error);
    throw error;
  }
}


export async function getReportStats(user_id = null) {
  try {
    const params = new URLSearchParams();
    if (user_id) params.append('user_id', user_id);
    
    const response = await fetch(`${API_BASE_URL}/reports/stats?${params.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to fetch stats');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching stats:', error);
    throw error;
  }
}