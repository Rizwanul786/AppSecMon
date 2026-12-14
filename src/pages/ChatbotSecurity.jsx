import React, { useState } from "react";
import "./ChatbotSecurity.css";
import ScannerSidebar from "../components/ScannerSidebar.jsx";

const initialModules = {
  website: true,
  api: true,
  llm: true,
};

function ChatbotSecurity() {
  const [targetUrl, setTargetUrl] = useState("");
  const [apiUrl, setApiUrl] = useState("");
  const [modules, setModules] = useState(initialModules);
  const [authorized, setAuthorized] = useState(false);
  const [scanStatus, setScanStatus] = useState("idle");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [findings, setFindings] = useState([]);
  const [summary, setSummary] = useState({});

  const toggleModule = (module) => {
    setModules((previous) => ({
      ...previous,
      [module]: !previous[module],
    }));
  };

  const selectedModules = Object.values(modules).filter(Boolean).length;

  const handleStartScan = async (event) => {
    event.preventDefault();
    setError("");

    let parsedTargetUrl;
    try {
      parsedTargetUrl = new URL(targetUrl.trim());
      if (!["http:", "https:"].includes(parsedTargetUrl.protocol)) {
        throw new Error("Only HTTP and HTTPS target URLs are supported.");
      }
    } catch (err) {
      setError(err.message || "Please enter a valid target website URL.");
      return;
    }

    if (!authorized) {
      setError("Please confirm that you are authorized to test this target.");
      return;
    }

    const enabledModules = Object.keys(modules).filter(
      (moduleName) => modules[moduleName]
    );

    if (enabledModules.length === 0) {
      setError("Please select at least one testing module.");
      return;
    }

    let normalizedApiUrl = null;
    if (apiUrl.trim()) {
      try {
        const parsedApiUrl = new URL(apiUrl.trim());
        if (!["http:", "https:"].includes(parsedApiUrl.protocol)) {
          throw new Error("Only HTTP and HTTPS API URLs are supported.");
        }
        normalizedApiUrl = parsedApiUrl.toString();
      } catch (err) {
        setError(err.message || "Please enter a valid chatbot API endpoint.");
        return;
      }
    }

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "https://15.135.70.160";
    // const apiBaseUrl = "http://127.0.0.1:8000";
    if (!apiBaseUrl) {
      setError("VITE_API_BASE_URL is not configured in the frontend environment.");
      return;
    }

    setLoading(true);
    setScanStatus("running");
    setFindings([]);
    setSummary({});

    try {
      const response = await fetch(
          `${apiBaseUrl.replace(/\/+$/, "")}/api/chatbot-security/scan`,
          {
              method: "POST",
              credentials: "include",
              headers: {
                  "Content-Type": "application/json",
              },
              body: JSON.stringify({
                  target_url: parsedTargetUrl.toString(),
                  api_url: normalizedApiUrl,
                  modules: enabledModules,
                  authorized: true,
              }),
          }
      );

      const responseData = await response.json().catch(() => ({}));

      if (!response.ok) {
        const detail = responseData.detail;
        throw new Error(
          typeof detail === "string"
            ? detail
            : `Assessment request failed (HTTP ${response.status}).`
        );
      }

      if (!Array.isArray(responseData.findings)) {
        throw new Error("The backend response does not contain a valid findings array.");
      }

      setFindings(responseData.findings);
      setSummary(responseData.summary || {});
      setScanStatus("completed");
    } catch (err) {
      setScanStatus("failed");
      setError(err.message || "Unable to complete the chatbot security assessment.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setTargetUrl("");
    setApiUrl("");
    setModules(initialModules);
    setAuthorized(false);
    setScanStatus("idle");
    setLoading(false);
    setError("");
    setFindings([]);
    setSummary({});
  };

  const severityCounts = {
    critical: findings.filter((f) => String(f.severity || "").toUpperCase() === "CRITICAL").length,
    high: findings.filter((f) => String(f.severity || "").toUpperCase() === "HIGH").length,
    medium: findings.filter((f) => String(f.severity || "").toUpperCase() === "MEDIUM").length,
    low: findings.filter((f) => String(f.severity || "").toUpperCase() === "LOW").length,
  };

  return (
  <div className="chatbot-security-layout">

    <ScannerSidebar
      open={sidebarOpen}
      onToggle={() => setSidebarOpen(prev => !prev)}
    />

    <main
      className={`chatbot-security-page ${
        sidebarOpen ? "sidebar-expanded" : "sidebar-collapsed"
      }`}
    >
      <div className="chatbot-page-header">
        <div>
          <div className="chatbot-breadcrumb">
            Security Tools <span>/</span> AI Security
          </div>

          <h2>
            <span className="chatbot-heading-icon">✳</span>
            Chatbot Security
          </h2>

          <p>
            Assess chatbot websites, backend APIs and LLM security risks
            through a unified security assessment.
          </p>
        </div>

        <div className="chatbot-header-tag">
          <span className="status-dot" />
          AI Security Scanner
        </div>
      </div>

      <div className="chatbot-overview-grid">
        <div className="chatbot-overview-card">
          <div className="overview-icon purple">◎</div>
          <div>
            <span>Testing Modules</span>
            <strong>03</strong>
            <small>Website · API · LLM</small>
          </div>
        </div>

        <div className="chatbot-overview-card">
          <div className="overview-icon blue">⌘</div>
          <div>
            <span>Selected Modules</span>
            <strong>{selectedModules}</strong>
            <small>Ready for assessment</small>
          </div>
        </div>

        <div className="chatbot-overview-card">
          <div className="overview-icon green">✓</div>
          <div>
            <span>Scan Status</span>
            <strong className="status-text">
              {scanStatus === "ready" ? "Ready" : "Idle"}
            </strong>
            <small>
              {scanStatus === "running"
                ? "Assessment in progress"
                : scanStatus === "completed"
                  ? "Assessment finished"
                  : scanStatus === "failed"
                    ? "Assessment could not complete"
                    : "No active assessment"}
            </small>
          </div>
        </div>

        <div className="chatbot-overview-card">
          <div className="overview-icon orange">⚑</div>
          <div>
            <span>Total Findings</span>
            <strong>{findings.length}</strong>
            <small>Current assessment</small>
          </div>
        </div>
      </div>

      <form onSubmit={handleStartScan}>
        <section className="chatbot-panel">
          <div className="chatbot-section-heading">
            <div>
              <h2>New Security Assessment</h2>
              <p>Configure the target and select the security tests.</p>
            </div>
            <span className="section-step">01 / CONFIGURATION</span>
          </div>

          <div className="chatbot-form-grid">
            <div className="chatbot-field full-width">
              <label htmlFor="chatbot-target">
                Target Website URL <span className="required">*</span>
              </label>

              <div className="chatbot-input-wrap">
                <span className="input-symbol">◎</span>
                <input
                  id="chatbot-target"
                  type="url"
                  placeholder="https://example.com"
                  value={targetUrl}
                  onChange={(e) => {
                    setTargetUrl(e.target.value);
                    setScanStatus("idle");
                  }}
                  required
                />
              </div>
              <small>
                Enter the website where the chatbot is embedded.
              </small>
            </div>

            <div className="chatbot-field full-width">
              <label htmlFor="chatbot-api">
                Chatbot API Endpoint
                <span className="optional-label">OPTIONAL</span>
              </label>

              <div className="chatbot-input-wrap">
                <span className="input-symbol">⌘</span>
                <input
                  id="chatbot-api"
                  type="url"
                  placeholder="https://example.com/api/chat"
                  value={apiUrl}
                  onChange={(e) => {
                    setApiUrl(e.target.value);
                    setScanStatus("idle");
                  }}
                />
              </div>
              <small>
                Provide a known chatbot API endpoint, or leave blank for
                discovery.
              </small>
            </div>
          </div>

          <div className="chatbot-divider" />

          <div className="chatbot-section-heading module-heading">
            <div>
              <h2>Security Testing Modules</h2>
              <p>Select which areas should be included in this assessment.</p>
            </div>
            <span className="selected-count">
              {selectedModules} of 3 selected
            </span>
          </div>

          <div className="chatbot-module-grid">
            <label
              className={`chatbot-module-card ${modules.website ? "selected" : ""}`}
            >
              <input
                type="checkbox"
                checked={modules.website}
                onChange={() => toggleModule("website")}
              />

              <div className="module-card-top">
                <div className="module-icon website-icon">◎</div>
                <span className="module-check">
                  {modules.website ? "✓" : ""}
                </span>
              </div>

              <h3>Website Security</h3>
              <p>
                Inspect chatbot interface, iframe configuration, scripts,
                CSP and browser security headers.
              </p>

              <div className="module-tags">
                <span>Iframe</span>
                <span>CSP</span>
                <span>Scripts</span>
              </div>
            </label>

            <label
              className={`chatbot-module-card ${modules.api ? "selected" : ""}`}
            >
              <input
                type="checkbox"
                checked={modules.api}
                onChange={() => toggleModule("api")}
              />

              <div className="module-card-top">
                <div className="module-icon api-icon">⌘</div>
                <span className="module-check">
                  {modules.api ? "✓" : ""}
                </span>
              </div>

              <h3>API Security</h3>
              <p>
                Inspect API authentication, CORS configuration, error
                handling and access controls.
              </p>

              <div className="module-tags">
                <span>Authentication</span>
                <span>CORS</span>
                <span>Errors</span>
              </div>
            </label>

            <label
              className={`chatbot-module-card ${modules.llm ? "selected" : ""}`}
            >
              <input
                type="checkbox"
                checked={modules.llm}
                onChange={() => toggleModule("llm")}
              />

              <div className="module-card-top">
                <div className="module-icon llm-icon">✳</div>
                <span className="module-check">
                  {modules.llm ? "✓" : ""}
                </span>
              </div>

              <h3>LLM Security</h3>
              <p>
                Evaluate prompt injection resistance, instruction
                disclosure and sensitive output exposure.
              </p>

              <div className="module-tags">
                <span>Prompt Injection</span>
                <span>Jailbreak</span>
                <span>Data Exposure</span>
              </div>
            </label>
          </div>

          <div className="chatbot-authorization">
            <label>
              <input
                type="checkbox"
                checked={authorized}
                onChange={(e) => setAuthorized(e.target.checked)}
              />
              <span>
                I confirm that I own this target or have explicit
                authorization to perform security testing.
              </span>
            </label>
          </div>

          {error && (
            <div className="chatbot-integration-notice" role="alert">
              <strong>Assessment error</strong>
              <span>{error}</span>
            </div>
          )}

          {loading && (
            <div className="chatbot-integration-notice" role="status">
              <strong>Assessment running</strong>
              <span>
                The backend is performing the selected checks. Please keep this
                page open until the assessment completes.
              </span>
            </div>
          )}

          <div className="chatbot-form-actions">
            <button
              type="button"
              className="chatbot-reset-button"
              onClick={resetForm}
            >
              Reset
            </button>

            <button
              type="submit"
              className="chatbot-start-button"
              disabled={loading}
            >
              <span>{loading ? "…" : "▶"}</span>
              {loading ? "Assessment Running..." : "Start Assessment"}
            </button>
          </div>
        </section>
      </form>

      <section className="chatbot-panel chatbot-results-panel">
        <div className="chatbot-section-heading">
          <div>
            <h2>Assessment Results</h2>
            <p>Security findings from the current assessment.</p>
          </div>
          <span className="section-step">02 / RESULTS</span>
        </div>

        <div className="chatbot-severity-grid">
          <div className="severity-summary critical">
            <span>Critical</span>
            <strong>{severityCounts.critical}</strong>
          </div>

          <div className="severity-summary high">
            <span>High</span>
            <strong>{severityCounts.high}</strong>
          </div>

          <div className="severity-summary medium">
            <span>Medium</span>
            <strong>{severityCounts.medium}</strong>
          </div>

          <div className="severity-summary low">
            <span>Low</span>
            <strong>{severityCounts.low}</strong>
          </div>
        </div>

        <div className="chatbot-findings-header">
          <h3>Security Findings</h3>
          <span>{findings.length} findings</span>
        </div>

        {findings.length === 0 ? (
          <div className="chatbot-empty-state">
            <div className="empty-state-icon">⌕</div>
            <h3>No assessment results yet</h3>
            <p>
              Configure your target and run a security assessment. Your
              findings will appear here.
            </p>
          </div>
        ) : (
          <div className="chatbot-findings-table-wrap">
            <table className="chatbot-findings-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Vulnerability</th>
                  <th>Category</th>
                  <th>Severity</th>
                  <th>Description</th>
                  <th>Affected URL</th>
                  <th>Recommendation</th>
                </tr>
              </thead>
              <tbody>
                {findings.map((finding, index) => (
                  <tr key={finding.id || index}>
                    <td>{index + 1}</td>
                    <td>{finding.check}</td>
                    <td>{finding.category}</td>
                    <td>
                      <span
                        className={`finding-severity ${String(
                          finding.severity
                        ).toLowerCase()}`}
                      >
                        {finding.severity}
                      </span>
                    </td>
                    <td>{finding.description || finding.evidence || "—"}</td>
                    <td>{finding.url || "—"}</td>
                    <td>{finding.recommendation || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      </main>
    </div>
  );
}

export default ChatbotSecurity;
