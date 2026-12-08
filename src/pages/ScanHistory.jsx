import React, { useState, useEffect } from "react";
import ScannerSidebar from "../components/ScannerSidebar.jsx";
import {
  getReports,
  getReportDetails,
  deleteReport,
  bulkDeleteReports,
  downloadReportPDF,
  downloadReportJSON,
  getReportStats,
} from "../api.js";
import "./scan_history.css";
import { useNavigate } from "react-router-dom";

export default function ScanHistory() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedReports, setSelectedReports] = useState([]);
  const [filter, setFilter] = useState({ scan_type: '', status: '', search: '' });
  const [stats, setStats] = useState(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [limit] = useState(20);
  const [selectedReport, setSelectedReport] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    loadReports();
    loadStats();
  }, [filter, page]);

  const loadReports = async () => {
    setLoading(true);
    try {
      const response = await getReports({
        ...filter,
        limit,
        offset: page * limit,
      });
      setReports(response.reports);
      setTotal(response.total);
    } catch (error) {
      console.error('Failed to load reports:', error);
    }
    setLoading(false);
  };

  const loadStats = async () => {
    try {
      const data = await getReportStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const handleDelete = async (reportId) => {
    if (!window.confirm('Are you sure you want to delete this report?')) return;
    
    try {
      await deleteReport(reportId);
      await loadReports();
      await loadStats();
    } catch (error) {
      console.error('Failed to delete report:', error);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedReports.length === 0) return;
    if (!window.confirm(`Delete ${selectedReports.length} reports?`)) return;
    
    try {
      await bulkDeleteReports(selectedReports);
      setSelectedReports([]);
      await loadReports();
      await loadStats();
    } catch (error) {
      console.error('Failed to delete reports:', error);
    }
  };

  const handleDownloadPDF = async (reportId) => {
    try {
      await downloadReportPDF(reportId);
    } catch (error) {
      console.error('Failed to download PDF:', error);
    }
  };

  const handleDownloadJSON = async (reportId) => {
    try {
      await downloadReportJSON(reportId);
    } catch (error) {
      console.error('Failed to download JSON:', error);
    }
  };

  const handleViewDetails = async (reportId) => {
    try {
      const data = await getReportDetails(reportId);
      setSelectedReport(data);
      setShowDetails(true);
    } catch (error) {
      console.error('Failed to load report details:', error);
    }
  };

  const toggleSelect = (reportId) => {
    setSelectedReports(prev =>
      prev.includes(reportId)
        ? prev.filter(id => id !== reportId)
        : [...prev, reportId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedReports.length === reports.length) {
      setSelectedReports([]);
    } else {
      setSelectedReports(reports.map(r => r.id));
    }
  };

  const getSeverityBadge = (severity) => {
    const colors = {
      CRITICAL: 'bg-red-600',
      HIGH: 'bg-orange-500',
      MEDIUM: 'bg-yellow-500',
      LOW: 'bg-blue-500',
    };
    return `badge ${colors[severity] || 'bg-gray-500'}`;
  };

  const getStatusBadge = (status) => {
    const colors = {
      completed: 'bg-green-500',
      running: 'bg-blue-500',
      failed: 'bg-red-500',
    };
    return `badge ${colors[status] || 'bg-gray-500'}`;
  };

  return (
    <div className="scan-history-layout">
      <ScannerSidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen(prev => !prev)}
      />

      <main className={`scan-history-main ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        {/* Header */}
        <header className="history-header">
          <div>
            <h1>Scan History</h1>
            <p>View and manage all your security scan reports</p>
          </div>
        </header>

        {/* Statistics Cards */}
        {stats && (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <div className="stat-value">{stats.total_reports}</div>
                <div className="stat-label">Total Reports</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <div className="stat-value">{stats.completed}</div>
                <div className="stat-label">Completed</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">❌</div>
              <div className="stat-content">
                <div className="stat-value">{stats.failed}</div>
                <div className="stat-label">Failed</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🔄</div>
              <div className="stat-content">
                <div className="stat-value">{stats.running}</div>
                <div className="stat-label">Running</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-content">
                <div className="stat-value">{stats.recent_30_days}</div>
                <div className="stat-label">Last 30 Days</div>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="filters-bar">
          <div className="filters-left">
            <input
              type="text"
              placeholder="Search by name or URL..."
              value={filter.search}
              onChange={(e) => setFilter({ ...filter, search: e.target.value })}
              className="filter-input"
            />
            <select
              value={filter.scan_type}
              onChange={(e) => setFilter({ ...filter, scan_type: e.target.value })}
              className="filter-select"
            >
              <option value="">All Types</option>
              <option value="api_security">API Security</option>
              <option value="sqlmap">SQLMAP</option>
              <option value="web_vulnerability">Web Vulnerability</option>
            </select>
            <select
              value={filter.status}
              onChange={(e) => setFilter({ ...filter, status: e.target.value })}
              className="filter-select"
            >
              <option value="">All Status</option>
              <option value="completed">Completed</option>
              <option value="running">Running</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          <div className="filters-right">
            {selectedReports.length > 0 && (
              <button onClick={handleBulkDelete} className="btn-danger">
                Delete Selected ({selectedReports.length})
              </button>
            )}
            <button onClick={loadReports} className="btn-secondary">
              🔄 Refresh
            </button>
          </div>
        </div>

        {/* Reports Table */}
        <div className="table-container">
          <table className="reports-table">
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={selectedReports.length === reports.length && reports.length > 0}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th>Scan Name</th>
                <th>Type</th>
                <th>Target URL</th>
                <th>Findings</th>
                <th>Score</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" style={{ textAlign: 'center', padding: 40 }}>
                    Loading reports...
                  </td>
                </tr>
              ) : reports.length === 0 ? (
                <tr>
                  <td colSpan="9" style={{ textAlign: 'center', padding: 40 }}>
                    No reports found. Run a security scan to generate reports.
                  </td>
                </tr>
              ) : (
                reports.map((report) => (
                  <tr key={report.id}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedReports.includes(report.id)}
                        onChange={() => toggleSelect(report.id)}
                      />
                    </td>
                    <td>
                      <strong>{report.scan_name}</strong>
                    </td>
                    <td>
                      <span className="badge badge-info">
                        {report.scan_type}
                      </span>
                    </td>
                    <td className="url-cell">{report.target_url}</td>
                    <td>
                      {report.total_findings > 0 ? (
                        <div className="findings-summary">
                          {report.critical_count > 0 && (
                            <span className="badge badge-critical">{report.critical_count} Critical</span>
                          )}
                          {report.high_count > 0 && (
                            <span className="badge badge-high">{report.high_count} High</span>
                          )}
                          {report.medium_count > 0 && (
                            <span className="badge badge-medium">{report.medium_count} Medium</span>
                          )}
                          {report.low_count > 0 && (
                            <span className="badge badge-low">{report.low_count} Low</span>
                          )}
                        </div>
                      ) : (
                        <span className="text-success">✓ No findings</span>
                      )}
                    </td>
                    <td>
                      <div className="score-circle">
                        {report.score || 0}%
                      </div>
                    </td>
                    <td>
                      <span className={getStatusBadge(report.status)}>
                        {report.status}
                      </span>
                    </td>
                    <td className="date-cell">
                      {new Date(report.started_at).toLocaleDateString()}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          onClick={() => navigate(`/scan-history/${report.id}`)}
                          className="btn-icon"
                          title="View Details"
                        >
                          👁️
                        </button>
                        <button
                          onClick={() => handleDownloadPDF(report.id)}
                          className="btn-icon"
                          title="Download PDF"
                        >
                          📄
                        </button>
                        <button
                          onClick={() => handleDownloadJSON(report.id)}
                          className="btn-icon"
                          title="Download JSON"
                        >
                          📋
                        </button>
                        <button
                          onClick={() => handleDelete(report.id)}
                          className="btn-icon delete"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {total > 0 && (
          <div className="pagination">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
            >
              Previous
            </button>
            <span>Page {page + 1} of {Math.ceil(total / limit)}</span>
            <button
              onClick={() => setPage(Math.min(Math.ceil(total / limit) - 1, page + 1))}
              disabled={page >= Math.ceil(total / limit) - 1}
            >
              Next
            </button>
          </div>
        )}

        {/* Report Details Modal */}
        {showDetails && selectedReport && (
          <div className="modal-overlay" onClick={() => setShowDetails(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{selectedReport.report.scan_name}</h2>
                <button onClick={() => setShowDetails(false)} className="modal-close">×</button>
              </div>
              
              <div className="modal-body">
                <div className="report-meta">
                  <div>
                    <strong>Type:</strong> {selectedReport.report.scan_type}
                  </div>
                  <div>
                    <strong>Target:</strong> {selectedReport.report.target_url}
                  </div>
                  <div>
                    <strong>Status:</strong> {selectedReport.report.status}
                  </div>
                  <div>
                    <strong>Started:</strong> {new Date(selectedReport.report.started_at).toLocaleString()}
                  </div>
                  <div>
                    <strong>Security Score:</strong> {selectedReport.report.score}%
                  </div>
                </div>

                {selectedReport.findings.length > 0 ? (
                  <div className="findings-details">
                    <h3>Findings ({selectedReport.findings.length})</h3>
                    {selectedReport.findings.map((finding, index) => (
                      <div key={index} className={`finding-item severity-${finding.severity.toLowerCase()}`}>
                        <div className="finding-header">
                          <span className={getSeverityBadge(finding.severity)}>
                            {finding.severity}
                          </span>
                          <strong>{finding.title}</strong>
                        </div>
                        <p>{finding.description}</p>
                        {finding.remediation && (
                          <div className="remediation">
                            <strong>Remediation:</strong> {finding.remediation}
                          </div>
                        )}
                        {finding.endpoint && (
                          <div className="endpoint">
                            <strong>Endpoint:</strong> {finding.endpoint}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-findings">✅ No vulnerabilities found</div>
                )}
              </div>

              <div className="modal-footer">
                <button onClick={() => handleDownloadPDF(selectedReport.report.id)} className="btn-primary">
                  📄 Download PDF
                </button>
                <button onClick={() => handleDownloadJSON(selectedReport.report.id)} className="btn-secondary">
                  📋 Download JSON
                </button>
                <button onClick={() => setShowDetails(false)} className="btn-secondary">
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}