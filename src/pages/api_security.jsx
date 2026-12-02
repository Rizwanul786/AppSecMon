import React, { useMemo, useState } from "react";
import ScannerSidebar from "../components/ScannerSidebar.jsx";
import { startSecurityScan, getScanStatus, getScanResults } from "../api.js";
import "./api_security.css";

const createRequest = (index) => ({
  id: Date.now() + Math.random(),
  name: `API Request ${index}`,
  method: "GET",
  url: "",
  enabled: true,

  headers: [
    {
      id: Date.now() + Math.random(),
      key: "",
      value: "",
    },
  ],

  params: [
    {
      id: Date.now() + Math.random(),
      key: "",
      value: "",
    },
  ],

  body: "",

  auth: {
    type: "none",
    token: "",
    username: "",
    password: "",
    apiKeyName: "X-API-Key",
    apiKeyValue: "",
  },

  status: "idle",
  response: null,
  responseTime: null,
  error: null,
});


const SECURITY_TESTS = [
  {
    id: "auth",
    title: "Authentication",
    description: "JWT, API key and session validation",
  },
  {
    id: "authorization",
    title: "Authorization",
    description: "Access control and IDOR checks",
  },
  {
    id: "injection",
    title: "Injection",
    description: "SQL, NoSQL and command injection",
  },
  {
    id: "rate-limit",
    title: "Rate Limiting",
    description: "Abuse and throttling checks",
  },
  {
    id: "cors",
    title: "CORS",
    description: "Cross-origin configuration",
  },
  {
    id: "sensitive-data",
    title: "Sensitive Data",
    description: "PII, secrets and token exposure",
  },
];


export default function ApiSecurity() {

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [requests, setRequests] = useState([createRequest(1),]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [activeTab, setActiveTab] = useState("params");
  const [executionMode, setExecutionMode] = useState("parallel");
  const [concurrency, setConcurrency] =useState(5);
  const [globalAuth, setGlobalAuth] = useState("none");
  const [scanning, setScanning] =useState(false);
  const [selectedTests, setSelectedTests] =
    useState([
      "auth",
      "authorization",
      "injection",
      "rate-limit",
      "cors",
      "sensitive-data",
    ]);
  const [scanId, setScanId] = useState(null);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResults, setScanResults] = useState(null);
  const [scanError, setScanError] = useState("");
  


  const activeRequest = useMemo(() => {

    if (selectedRequest === null) {
      return requests[0];
    }

    return (
      requests.find(
        item => item.id === selectedRequest
      ) || requests[0]
    );

  }, [requests, selectedRequest]);


  const allFindings = useMemo(() => {
  const results = scanResults?.results || [];

  return results.flatMap((result, index) => {
    const findings = result.findings || [];

    return findings.map((finding, findingIndex) => ({
      ...finding,
      requestName:
        result.request?.name ||
        result.request?.url ||
        `Request ${index + 1}`,
      requestUrl: result.request?.url || "",
      findingId: `${index}-${findingIndex}`,
    }));
  });
}, [scanResults]);

const findingCounts = useMemo(() => {
  const counts = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
    info: 0,
  };

  allFindings.forEach(finding => {
    const severity = String(
      finding.severity || "info"
    ).toLowerCase();

    if (counts[severity] !== undefined) {
      counts[severity]++;
    }
  });

  return counts;
}, [allFindings]);


  function updateRequest(id, field, value) {

    setRequests(previous =>
      previous.map(request =>
        request.id === id
          ? {
              ...request,
              [field]: value,
            }
          : request
      )
    );

  }


  function updateAuth(id, field, value) {

    setRequests(previous =>
      previous.map(request =>
        request.id === id
          ? {
              ...request,
              auth: {
                ...request.auth,
                [field]: value,
              },
            }
          : request
      )
    );

  }


  function addRequest() {

    const request =
      createRequest(requests.length + 1);

    setRequests(previous => [
      ...previous,
      request,
    ]);

    setSelectedRequest(request.id);

  }


  function removeRequest(id) {

    if (requests.length === 1) {
      return;
    }

    setRequests(previous =>
      previous.filter(
        request => request.id !== id
      )
    );

    if (selectedRequest === id) {
      setSelectedRequest(null);
    }

  }


  function duplicateRequest(request) {

    const copy = {
      ...request,
      id: Date.now() + Math.random(),
      name: `${request.name} Copy`,
      status: "idle",
      response: null,
      error: null,
    };

    setRequests(previous => [
      ...previous,
      copy,
    ]);

    setSelectedRequest(copy.id);

  }


  function addHeader() {

    const headers = [
      ...activeRequest.headers,
      {
        id: Date.now() + Math.random(),
        key: "",
        value: "",
      },
    ];

    updateRequest(
      activeRequest.id,
      "headers",
      headers
    );

  }


  function updateHeader(id, field, value) {

    const headers =
      activeRequest.headers.map(header =>
        header.id === id
          ? {
              ...header,
              [field]: value,
            }
          : header
      );

    updateRequest(
      activeRequest.id,
      "headers",
      headers
    );

  }


  function removeHeader(id) {

    updateRequest(
      activeRequest.id,
      "headers",
      activeRequest.headers.filter(
        header => header.id !== id
      )
    );

  }


  function addParam() {

    const params = [
      ...activeRequest.params,
      {
        id: Date.now() + Math.random(),
        key: "",
        value: "",
      },
    ];

    updateRequest(
      activeRequest.id,
      "params",
      params
    );

  }


  function updateParam(id, field, value) {

    const params =
      activeRequest.params.map(param =>
        param.id === id
          ? {
              ...param,
              [field]: value,
            }
          : param
      );

    updateRequest(
      activeRequest.id,
      "params",
      params
    );

  }


  function removeParam(id) {

    updateRequest(
      activeRequest.id,
      "params",
      activeRequest.params.filter(
        param => param.id !== id
      )
    );

  }


  function toggleSecurityTest(id) {

    setSelectedTests(previous =>
      previous.includes(id)
        ? previous.filter(
            test => test !== id
          )
        : [...previous, id]
    );

  }


async function runScan() {
  setScanning(true);
  setScanId(null);
  setScanResults(null);
  setScanProgress(0);
  setScanError("");

  setRequests(previous =>
    previous.map(request => ({
      ...request,
      status: request.enabled ? "queued" : "idle",
      response: null,
      error: null,
    }))
  );

  try {
    const scanData = {
      requests: requests.map(req => ({
        ...req,
        id: String(req.id),
        headers: (req.headers || []).map(header => ({
          ...header,
          id: String(header.id),
        })),
        params: (req.params || []).map(param => ({
          ...param,
          id: String(param.id),
        })),
      })),
      executionMode,
      concurrency,
      securityTests: selectedTests,
    };

    const response = await startSecurityScan(scanData);

    setScanId(response.scan_id);

    let isComplete = false;
    let attempts = 0;
    const maxAttempts = 60;

    while (!isComplete && attempts < maxAttempts) {
      await new Promise(resolve =>
        setTimeout(resolve, 5000)
      );

      const status = await getScanStatus(response.scan_id);

      const completed = Number(
        status.summary?.completed_requests || 0
      );

      const total = Number(
        status.summary?.total_requests || 0
      );

      setScanProgress(
        total > 0 ? (completed / total) * 100 : 0
      );

      if (
        status.status === "completed" ||
        status.status === "failed"
      ) {
        isComplete = true;

        const results = await getScanResults(
          response.scan_id
        );

        setScanResults(results);
        setScanProgress(100);

        setRequests(previous =>
          previous.map(request => {
            const result = (results.results || []).find(
              r =>
                String(r.request?.id) === String(request.id)
            );

            if (result) {
              return {
                ...request,
                status: "completed",
                response: {
                  findings: result.findings || [],
                  status: result.status_code || null,
                },
              };
            }

            return request;
          })
        );

        if (status.status === "failed") {
          setScanError(
            status.error || "Security scan failed."
          );
        }
      }

      attempts++;
    }

    if (!isComplete) {
      setScanError(
        "Scan is taking longer than expected. Please check its status again."
      );
    }

  } catch (error) {
    console.error("Scan failed:", error);

    setScanError(
      error.message || "Security scan failed."
    );

  } finally {
    setScanning(false);
  }
}


  return (

    <div className="api-scanner-layout">

      <ScannerSidebar
        open={sidebarOpen}
        onToggle={() =>
          setSidebarOpen(
            previous => !previous
          )
        }
      />


      <main
        className={
          `api-scanner-main ${
            sidebarOpen
              ? "api-sidebar-open"
              : "api-sidebar-closed"
          }`
        }
      >

        {/* =====================================================
            TOP BAR
        ===================================================== */}

        <header className="api-topbar">

          <div>

            <h1>
              API Security Testing
            </h1>

            <p>
              Test multiple API endpoints in parallel
              for security vulnerabilities.
            </p>

          </div>


          <div className="api-top-actions">

            <button className="secondary-btn">
              ↓ Import OpenAPI
            </button>

            <button className="secondary-btn">
              ♧ Save Collection
            </button>

          </div>

        </header>


        {/* <section className="api-summary">

          <div className="summary-item">

            <span className="summary-icon">
              ◉
            </span>

            <div>
              <small>ENDPOINTS</small>
              <strong>
                {requests.length}
              </strong>
            </div>

          </div>


          <div className="summary-divider" />


          <div className="summary-item">

            <span className="summary-icon">
              ⇉
            </span>

            <div>
              <small>EXECUTION</small>
              <strong>
                {executionMode === "parallel"
                  ? "Parallel"
                  : "Sequential"}
              </strong>
            </div>

          </div>


          <div className="summary-divider" />


          <div className="summary-item">

            <span className="summary-icon">
              ⚡
            </span>

            <div>
              <small>CONCURRENCY</small>
              <strong>
                {concurrency}
              </strong>
            </div>

          </div>


          <div className="summary-divider" />


          <div className="summary-item">

            <span className="summary-icon">
              ✓
            </span>

            <div>
              <small>TESTS</small>
              <strong>
                {selectedTests.length}
              </strong>
            </div>

          </div>

        </section> */}


        {/* =====================================================
            EXECUTION CONFIG
        ===================================================== */}

        <section className="execution-panel">

          <div className="execution-left">

            <div className="panel-label">
              EXECUTION STRATEGY
            </div>

            <div className="mode-selector">

              <button
                className={
                  executionMode === "parallel"
                    ? "mode-active"
                    : ""
                }
                onClick={() =>
                  setExecutionMode(
                    "parallel"
                  )
                }
              >
                <span>⇉</span>

                <div>
                  <strong>
                    Parallel
                  </strong>

                  <small>
                    Execute endpoints concurrently
                  </small>
                </div>

              </button>


              <button
                className={
                  executionMode === "sequential"
                    ? "mode-active"
                    : ""
                }
                onClick={() =>
                  setExecutionMode(
                    "sequential"
                  )
                }
              >
                <span>→</span>

                <div>
                  <strong>
                    Sequential
                  </strong>

                  <small>
                    Execute one request at a time
                  </small>
                </div>

              </button>

            </div>

          </div>


          {executionMode === "parallel" && (

            <div className="concurrency-control">

              <label>
                MAX CONCURRENT REQUESTS
              </label>

              <div className="concurrency-row">

                <input
                  type="range"
                  min="1"
                  max="20"
                  value={concurrency}
                  onChange={e =>
                    setConcurrency(
                      Number(e.target.value)
                    )
                  }
                />

                <span>
                  {concurrency}
                </span>

              </div>

            </div>

          )}

        </section>


        {/* =====================================================
            WORKSPACE
        ===================================================== */}

        <div className="api-workspace">


          {/* REQUEST QUEUE */}

          <aside className="request-queue">

            <div className="queue-header">

              <div>

                <span>
                  REQUEST QUEUE
                </span>

                <strong>
                  {requests.length}
                </strong>

              </div>

              <button
                onClick={addRequest}
                className="add-request-btn"
              >
                + Add
              </button>

            </div>


            <div className="queue-list">

              {requests.map(
                (request, index) => (

                  <div
                    key={request.id}
                    className={
                      `queue-card ${
                        activeRequest?.id ===
                        request.id
                          ? "queue-active"
                          : ""
                      }`
                    }
                    onClick={() =>
                      setSelectedRequest(
                        request.id
                      )
                    }
                  >

                    <div className="queue-card-top">

                      <span
                        className={
                          `method method-${request.method.toLowerCase()}`
                        }
                      >
                        {request.method}
                      </span>

                      <span
                        className={
                          `request-status status-${request.status}`
                        }
                      >
                        {request.status ===
                        "completed"
                          ? "●"
                          : request.status ===
                            "queued"
                          ? "◌"
                          : "○"}
                      </span>

                    </div>


                    <strong>
                      {request.name}
                    </strong>


                    <span className="queue-url">

                      {request.url ||
                        "No endpoint configured"}

                    </span>


                    <div className="queue-card-actions">

                      <button
                        onClick={e => {
                          e.stopPropagation();
                          duplicateRequest(
                            request
                          );
                        }}
                      >
                        ⧉
                      </button>

                      <button
                        onClick={e => {
                          e.stopPropagation();
                          removeRequest(
                            request.id
                          );
                        }}
                      >
                        ×
                      </button>

                    </div>

                  </div>

                )
              )}

            </div>

          </aside>


          {/* REQUEST EDITOR */}

          <section className="request-editor">

            <div className="editor-header">

              <div>

                <div className="editor-request-label">
                  REQUEST {requests.indexOf(
                    activeRequest
                  ) + 1}
                </div>

                <input
                  className="request-name-input"
                  value={
                    activeRequest?.name || ""
                  }
                  onChange={e =>
                    updateRequest(
                      activeRequest.id,
                      "name",
                      e.target.value
                    )
                  }
                />

              </div>


              <div className="editor-header-actions">

                <label className="enable-toggle">

                  <input
                    type="checkbox"
                    checked={
                      activeRequest?.enabled
                    }
                    onChange={e =>
                      updateRequest(
                        activeRequest.id,
                        "enabled",
                        e.target.checked
                      )
                    }
                  />

                  <span>
                    Enabled
                  </span>

                </label>

              </div>

            </div>


            {/* URL BAR */}

            <div className="url-bar">

              <select
                value={
                  activeRequest?.method
                }
                onChange={e =>
                  updateRequest(
                    activeRequest.id,
                    "method",
                    e.target.value
                  )
                }
              >

                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>PATCH</option>
                <option>DELETE</option>
                <option>OPTIONS</option>

              </select>


              <input
                type="text"
                placeholder="https://api.example.gov.in/v1/users"
                value={
                  activeRequest?.url || ""
                }
                onChange={e =>
                  updateRequest(
                    activeRequest.id,
                    "url",
                    e.target.value
                  )
                }
              />


              <button
                className="send-request-btn"
                onClick={runScan}
                disabled={scanning}
              >
              {scanning
                ? "RUNNING.."
                : "SEND"}
              </button>

            </div>


            {/* TABS */}

            <div className="request-tabs">

              {[
                ["params", "Params"],
                ["headers", "Headers"],
                ["body", "Body"],
                ["auth", "Authentication"],
              ].map(([id, label]) => (

                <button
                  key={id}
                  className={
                    activeTab === id
                      ? "tab-active"
                      : ""
                  }
                  onClick={() =>
                    setActiveTab(id)
                  }
                >
                  {label}

                  {id === "headers" &&
                    activeRequest.headers.length >
                      1 && (
                      <span className="tab-count">
                        {activeRequest.headers.length}
                      </span>
                    )}

                </button>

              ))}

            </div>


            {/* =================================================
                PARAMS
            ================================================= */}

            {activeTab === "params" && (

              <div className="editor-section">

                <div className="section-heading">

                  <div>
                    <strong>
                      Query Parameters
                    </strong>

                    <span>
                      Parameters appended to the URL
                    </span>
                  </div>

                  <button
                    onClick={addParam}
                  >
                    + Add Parameter
                  </button>

                </div>


                <div className="key-value-table">

                  {activeRequest.params.map(
                    param => (

                      <div
                        className="kv-row"
                        key={param.id}
                      >

                        <input
                          placeholder="Parameter"
                          value={param.key}
                          onChange={e =>
                            updateParam(
                              param.id,
                              "key",
                              e.target.value
                            )
                          }
                        />

                        <input
                          placeholder="Value"
                          value={param.value}
                          onChange={e =>
                            updateParam(
                              param.id,
                              "value",
                              e.target.value
                            )
                          }
                        />

                        <button
                          onClick={() =>
                            removeParam(
                              param.id
                            )
                          }
                        >
                          ×
                        </button>

                      </div>

                    )
                  )}

                </div>

              </div>

            )}


            {/* =================================================
                HEADERS
            ================================================= */}

            {activeTab === "headers" && (

              <div className="editor-section">

                <div className="section-heading">

                  <div>
                    <strong>
                      HTTP Headers
                    </strong>

                    <span>
                      Custom request headers
                    </span>
                  </div>

                  <button
                    onClick={addHeader}
                  >
                    + Add Header
                  </button>

                </div>


                <div className="key-value-table">

                  {activeRequest.headers.map(
                    header => (

                      <div
                        className="kv-row"
                        key={header.id}
                      >

                        <input
                          placeholder="Header name"
                          value={header.key}
                          onChange={e =>
                            updateHeader(
                              header.id,
                              "key",
                              e.target.value
                            )
                          }
                        />

                        <input
                          placeholder="Header value"
                          value={header.value}
                          onChange={e =>
                            updateHeader(
                              header.id,
                              "value",
                              e.target.value
                            )
                          }
                        />

                        <button
                          onClick={() =>
                            removeHeader(
                              header.id
                            )
                          }
                        >
                          ×
                        </button>

                      </div>

                    )
                  )}

                </div>

              </div>

            )}


            {/* =================================================
                BODY
            ================================================= */}

            {activeTab === "body" && (

              <div className="editor-section">

                <div className="body-toolbar">

                  <span>
                    REQUEST BODY
                  </span>

                  <select>
                    <option>
                      application/json
                    </option>

                    <option>
                      application/x-www-form-urlencoded
                    </option>

                    <option>
                      text/plain
                    </option>
                  </select>

                </div>


                <textarea
                  className="body-editor"
                  placeholder={`{
                  "username": "test",
                  "email": "test@example.com"
                }`}
                  value={
                    activeRequest.body
                  }
                  onChange={e =>
                    updateRequest(
                      activeRequest.id,
                      "body",
                      e.target.value
                    )
                  }
                />

              </div>

            )}


            {/* =================================================
                AUTH
            ================================================= */}

            {activeTab === "auth" && (

              <div className="editor-section">

                <div className="section-heading">

                  <div>
                    <strong>
                      Authentication
                    </strong>

                    <span>
                      Configure credentials for this request
                    </span>
                  </div>

                </div>


                <div className="auth-selector">

                  {[
                    ["none", "No Auth"],
                    ["bearer", "Bearer / JWT"],
                    ["api-key", "API Key"],
                    ["basic", "Basic Auth"],
                  ].map(
                    ([value, label]) => (

                      <button
                        key={value}
                        className={
                          activeRequest.auth.type ===
                          value
                            ? "auth-active"
                            : ""
                        }
                        onClick={() =>
                          updateAuth(
                            activeRequest.id,
                            "type",
                            value
                          )
                        }
                      >
                        {label}
                      </button>

                    )
                  )}

                </div>


                {activeRequest.auth.type ===
                  "bearer" && (

                  <div className="credential-field">

                    <label>
                      BEARER TOKEN
                    </label>

                    <input
                      type="password"
                      placeholder="eyJhbGciOi..."
                      value={
                        activeRequest.auth.token
                      }
                      onChange={e =>
                        updateAuth(
                          activeRequest.id,
                          "token",
                          e.target.value
                        )
                      }
                    />

                  </div>

                )}


                {activeRequest.auth.type ===
                  "api-key" && (

                  <div className="credential-grid">

                    <div className="credential-field">

                      <label>
                        HEADER NAME
                      </label>

                      <input
                        value={
                          activeRequest.auth
                            .apiKeyName
                        }
                        onChange={e =>
                          updateAuth(
                            activeRequest.id,
                            "apiKeyName",
                            e.target.value
                          )
                        }
                      />

                    </div>


                    <div className="credential-field">

                      <label>
                        API KEY
                      </label>

                      <input
                        type="password"
                        value={
                          activeRequest.auth
                            .apiKeyValue
                        }
                        onChange={e =>
                          updateAuth(
                            activeRequest.id,
                            "apiKeyValue",
                            e.target.value
                          )
                        }
                      />

                    </div>

                  </div>

                )}


                {activeRequest.auth.type ===
                  "basic" && (

                  <div className="credential-grid">

                    <div className="credential-field">

                      <label>
                        USERNAME
                      </label>

                      <input
                        value={
                          activeRequest.auth
                            .username
                        }
                        onChange={e =>
                          updateAuth(
                            activeRequest.id,
                            "username",
                            e.target.value
                          )
                        }
                      />

                    </div>


                    <div className="credential-field">

                      <label>
                        PASSWORD
                      </label>

                      <input
                        type="password"
                        value={
                          activeRequest.auth
                            .password
                        }
                        onChange={e =>
                          updateAuth(
                            activeRequest.id,
                            "password",
                            e.target.value
                          )
                        }
                      />

                    </div>

                  </div>

                )}

              </div>

            )}

          </section>


          {/* =====================================================
              SECURITY TESTS
          ===================================================== */}

          <aside className="security-tests">

            <div className="security-tests-header">

              <div>

                <span>
                  SECURITY TESTS
                </span>

                <strong>
                  {selectedTests.length}
                  {" "}
                  selected
                </strong>

              </div>

            </div>


            <div className="security-test-list">

              {SECURITY_TESTS.map(test => {

                const selected =
                  selectedTests.includes(
                    test.id
                  );

                return (

                  <button
                    key={test.id}
                    className={
                      `security-test ${
                        selected
                          ? "security-test-selected"
                          : ""
                      }`
                    }
                    onClick={() =>
                      toggleSecurityTest(
                        test.id
                      )
                    }
                  >

                    <span className="test-checkbox">

                      {selected
                        ? "✓"
                        : ""}

                    </span>


                    <span>

                      <strong>
                        {test.title}
                      </strong>

                      <small>
                        {test.description}
                      </small>

                    </span>

                  </button>

                );

              })}

            </div>


            <div className="global-auth">

              <label>
                GLOBAL AUTHENTICATION
              </label>

              <select
                value={globalAuth}
                onChange={e =>
                  setGlobalAuth(
                    e.target.value
                  )
                }
              >

                <option value="none">
                  Per-request
                </option>

                <option value="bearer">
                  Global Bearer Token
                </option>

                <option value="api-key">
                  Global API Key
                </option>

              </select>

            </div>


            <button
              className="run-security-btn"
              onClick={runScan}
              disabled={scanning}
            >

              {scanning
                ? "RUNNING SECURITY SCAN..."
                : "⚡ RUN SECURITY SCAN"}

            </button>

          </aside>

        </div>



{/* =====================================================
    SECURITY SCAN RESULTS DASHBOARD
===================================================== */}

{(scanning || scanResults || scanError) && (

  <section className="scan-dashboard">

    {/* RESULTS HEADER */}

    <div className="scan-dashboard-header">

      <div>
        <span className="dashboard-eyebrow">
          SECURITY ANALYSIS
        </span>

        <h2>Scan Results</h2>

        <p>
          Security assessment and vulnerability overview
        </p>
      </div>

      <div className={`scan-status-badge ${
        scanning ? "scan-running" : scanError ? "scan-failed" : "scan-completed"
      }`}>
        <span className="status-dot"></span>
        {scanning ? "Scan Running" : scanError ? "Scan Failed" : "Scan Completed"}
      </div>

    </div>


    {/* ERROR */}

    {scanError && (
      <div className="scan-error">
        <strong>Scan Notice</strong>
        <p>{scanError}</p>
      </div>
    )}


    {/* SUMMARY CARDS */}

    {scanResults && (

      <>

        <div className="finding-summary-grid">

          <div className="finding-summary-card">
            <span>Total Findings</span>
            <strong>{allFindings.length}</strong>
            <small>Detected security issues</small>
          </div>

          <div className="finding-summary-card severity-critical">
            <span>Critical</span>
            <strong>{findingCounts.critical}</strong>
            <small>Immediate attention</small>
          </div>

          <div className="finding-summary-card severity-high">
            <span>High</span>
            <strong>{findingCounts.high}</strong>
            <small>High-risk issues</small>
          </div>

          <div className="finding-summary-card severity-medium">
            <span>Medium</span>
            <strong>{findingCounts.medium}</strong>
            <small>Needs review</small>
          </div>

          <div className="finding-summary-card severity-low">
            <span>Low</span>
            <strong>{findingCounts.low}</strong>
            <small>Low-risk issues</small>
          </div>

        </div>


        {/* FINDINGS */}

        <div className="findings-panel">

          <div className="findings-panel-header">

            <div>
              <h3>Vulnerability Findings</h3>
              <p>
                Detailed results from the selected security tests
              </p>
            </div>

            <span className="findings-count">
              {allFindings.length} Findings
            </span>

          </div>


          {allFindings.length === 0 ? (

            <div className="no-findings">
              <div className="no-findings-icon">✓</div>
              <h3>No vulnerabilities detected</h3>
              <p>
                The selected security tests did not report any findings.
                This does not guarantee that the API is completely secure.
              </p>
            </div>

          ) : (

            <div className="finding-list">

              {allFindings.map(finding => (

                <details
                  className="finding-card"
                  key={finding.findingId}
                >

                  <summary>

                    <div className="finding-main">

                      <span className={`severity-tag severity-${String(
                        finding.severity || "info"
                      ).toLowerCase()}`}>
                        {finding.severity || "Info"}
                      </span>

                      <div className="finding-title-area">

                        <strong>
                          {finding.title ||
                            finding.vulnerability_type ||
                            finding.type ||
                            "Security Finding"}
                        </strong>

                        <small>
                          {finding.requestName}
                        </small>

                      </div>

                    </div>

                    <span className="finding-expand">
                      View Details ↓
                    </span>

                  </summary>


                  <div className="finding-details">

                    {finding.description && (
                      <div className="finding-detail-block">
                        <label>Description</label>
                        <p>{finding.description}</p>
                      </div>
                    )}

                    {finding.requestUrl && (
                      <div className="finding-detail-block">
                        <label>Endpoint</label>
                        <code>{finding.requestUrl}</code>
                      </div>
                    )}

                    {finding.evidence && (
                      <div className="finding-detail-block">
                        <label>Evidence</label>
                        <pre>{typeof finding.evidence === "string"
                          ? finding.evidence
                          : JSON.stringify(finding.evidence, null, 2)}
                        </pre>
                      </div>
                    )}

                    {finding.remediation && (
                      <div className="finding-detail-block remediation-block">
                        <label>Recommended Remediation</label>
                        <p>{finding.remediation}</p>
                      </div>
                    )}

                  </div>

                </details>

              ))}

            </div>

          )}

        </div>

      </>

    )}

  </section>

)}


      </main>

    </div>
  );
}