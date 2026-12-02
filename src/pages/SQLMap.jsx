import React, { useState, useEffect } from "react";
import ScannerSidebar from "../components/ScannerSidebar.jsx";
import { 
  getSqlmapCommands, 
  executeSqlmapCommand, 
  getSqlmapResult,
  downloadSqlmapReport 
} from "../api.js";
import "./deep_sentry_scan.css";

export default function SQLMAP() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedCommand, setSelectedCommand] = useState("");
  const [commandArgs, setCommandArgs] = useState("");
  const [targetUrl, setTargetUrl] = useState("");
  const [database, setDatabase] = useState("");
  const [table, setTable] = useState("");
  const [availableCommands, setAvailableCommands] = useState([]);
  const [scanId, setScanId] = useState(null);
  const [isPolling, setIsPolling] = useState(false);

  // Load available commands on component mount
  useEffect(() => {
    loadCommands();
  }, []);

  // Poll for results when scan is running
  useEffect(() => {
    let pollInterval;
    
    if (isPolling && scanId) {
      pollInterval = setInterval(async () => {
        try {
          const status = await getSqlmapResult(scanId);
          if (status.status !== 'running') {
            setResult(status);
            setScanning(false);
            setIsPolling(false);
            clearInterval(pollInterval);
          }
        } catch (e) {
          console.error('Polling error:', e);
        }
      }, 2000); // Poll every 2 seconds
    }

    return () => {
      if (pollInterval) {
        clearInterval(pollInterval);
      }
    };
  }, [isPolling, scanId]);

  const loadCommands = async () => {
    try {
      const commands = await getSqlmapCommands();
      setAvailableCommands(commands);
      if (commands.length > 0) {
        setSelectedCommand(commands[0].id);
      }
    } catch (e) {
      setError("Failed to load SQLMAP commands: " + e.message);
    }
  };

  async function handleSubmit(e) {
    e.preventDefault();
    if (!targetUrl || !selectedCommand) {
      setError("Please provide target URL and select a command");
      return;
    }

    setScanning(true);
    setError(null);
    setResult(null);
    setScanId(null);

    try {
      const response = await executeSqlmapCommand({
        targetUrl,
        command: selectedCommand,
        args: commandArgs,
        database,
        table,
      });
      
      if (response.success) {
        setScanId(response.scan_id);
        setIsPolling(true);
        setResult(response);
      } else {
        setError(response.message || "Execution failed");
        setScanning(false);
      }
    } catch (e) {
      setError(e.message || "SQLMAP execution failed");
      setScanning(false);
    }
  }

  async function handleDownload() {
    if (!scanId) return;
    setDownloading(true);
    try {
      await downloadSqlmapReport(scanId);
    } catch (e) {
      setError(e.message || "Could not generate report");
    } finally {
      setDownloading(false);
    }
  }

  // Render additional fields based on selected command
  const renderAdditionalFields = () => {
    const selected = availableCommands.find(cmd => cmd.id === selectedCommand);
    if (!selected) return null;

    if (selected.id === 'tables' || selected.id === 'dump') {
      return (
        <>
          {selected.id === 'dump' && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', color: '#fff', marginBottom: 8, fontWeight: 500 }}>
                Database Name
              </label>
              <input
                type="text"
                value={database}
                onChange={(e) => setDatabase(e.target.value)}
                placeholder="Enter database name"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 6,
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(0,0,0,0.3)',
                  color: '#fff',
                  fontSize: 14,
                }}
                required
              />
            </div>
          )}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', color: '#fff', marginBottom: 8, fontWeight: 500 }}>
              Table Name
            </label>
            <input
              type="text"
              value={table}
              onChange={(e) => setTable(e.target.value)}
              placeholder="Enter table name"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 6,
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(0,0,0,0.3)',
                color: '#fff',
                fontSize: 14,
              }}
              required
            />
          </div>
        </>
      );
    }
    return null;
  };

  return (
    <div className="scanner-layout">
      <ScannerSidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen(prev => !prev)}
      />

      <main
        className={`scanner-content ${
          sidebarOpen ? "content-sidebar-open" : "content-sidebar-collapsed"
        }`}
      >
        <div style={{ minHeight: "100vh", padding: "48px 20px 80px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h1
              className="display"
              style={{
                fontSize: 26,
                fontWeight: 700,
                margin: "0 0 6px",
                color: "#fff",
              }}
            >
              SQLMAP Tool
            </h1>
            <p
              style={{
                fontSize: 13.5,
                color: "white",
                margin: "0 0 28px",
                maxWidth: 700,
              }}
            >
              Execute SQLMAP commands directly from the browser
            </p>

            {/* Command Execution Form */}
            <div
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: 12,
                padding: 24,
                marginBottom: 24,
              }}
            >
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 16 }}>
                  <label
                    style={{
                      display: "block",
                      color: "#fff",
                      marginBottom: 8,
                      fontWeight: 500,
                    }}
                  >
                    Target URL
                  </label>
                  <input
                    type="url"
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    placeholder="https://example.com/page.php?id=1"
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: 6,
                      border: "1px solid rgba(255,255,255,0.1)",
                      background: "rgba(0,0,0,0.3)",
                      color: "#fff",
                      fontSize: 14,
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label
                    style={{
                      display: "block",
                      color: "#fff",
                      marginBottom: 8,
                      fontWeight: 500,
                    }}
                  >
                    Select Command
                  </label>
                  <select
                    value={selectedCommand}
                    onChange={(e) => {
                      setSelectedCommand(e.target.value);
                      // Reset database and table fields when command changes
                      setDatabase("");
                      setTable("");
                    }}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: 6,
                      border: "1px solid rgba(255,255,255,0.1)",
                      background: "rgba(0,0,0,0.3)",
                      color: "#fff",
                      fontSize: 14,
                    }}
                  >
                    {availableCommands.map((cmd) => (
                      <option key={cmd.id} value={cmd.id}>
                        {cmd.name} - {cmd.description}
                      </option>
                    ))}
                  </select>
                </div>

                {renderAdditionalFields()}

                <div style={{ marginBottom: 16 }}>
                  <label
                    style={{
                      display: "block",
                      color: "#fff",
                      marginBottom: 8,
                      fontWeight: 500,
                    }}
                  >
                    Additional Arguments (Optional)
                  </label>
                  <input
                    type="text"
                    value={commandArgs}
                    onChange={(e) => setCommandArgs(e.target.value)}
                    placeholder="--level=3 --risk=2 --threads=10"
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: 6,
                      border: "1px solid rgba(255,255,255,0.1)",
                      background: "rgba(0,0,0,0.3)",
                      color: "#fff",
                      fontSize: 14,
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={scanning}
                  style={{
                    background: "#00d4ff",
                    color: "#000",
                    border: "none",
                    padding: "12px 32px",
                    borderRadius: 6,
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: scanning ? "not-allowed" : "pointer",
                    opacity: scanning ? 0.6 : 1,
                    transition: "opacity 0.2s",
                  }}
                >
                  {scanning ? "Executing..." : "Execute SQLMAP"}
                </button>
              </form>
            </div>

            {/* Error Display */}
            {error && (
              <div
                style={{
                  background: "rgba(255,0,0,0.1)",
                  border: "1px solid rgba(255,0,0,0.3)",
                  borderRadius: 8,
                  padding: 16,
                  marginBottom: 16,
                  color: "#ff6b6b",
                }}
              >
                <strong>Error:</strong> {error}
              </div>
            )}

            {/* Results Display */}
            {result && (
              <div
                style={{
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: 12,
                  padding: 24,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 16,
                  }}
                >
                  <h2
                    style={{
                      color: "#00d4ff",
                      fontSize: 20,
                      margin: 0,
                    }}
                  >
                    {scanning ? "Executing..." : "Results"}
                    {isPolling && (
                      <span style={{ marginLeft: 12, fontSize: 14, color: '#ffd700' }}>
                        ⏳ Polling for results...
                      </span>
                    )}
                  </h2>
                  {scanId && !scanning && (
                    <button
                      onClick={handleDownload}
                      disabled={downloading}
                      style={{
                        background: "#00d4ff",
                        color: "#000",
                        border: "none",
                        padding: "8px 20px",
                        borderRadius: 6,
                        fontSize: 14,
                        fontWeight: 600,
                        cursor: downloading ? "not-allowed" : "pointer",
                        opacity: downloading ? 0.6 : 1,
                      }}
                    >
                      {downloading ? "Downloading..." : "Download Report"}
                    </button>
                  )}
                </div>

                {result.output && (
                  <div
                    style={{
                      background: "rgba(0,0,0,0.3)",
                      borderRadius: 8,
                      padding: 16,
                      maxHeight: 400,
                      overflow: "auto",
                      fontFamily: "monospace",
                      fontSize: 13,
                      color: "#00ff00",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {result.output}
                  </div>
                )}

                {/* Command Details */}
                {result.command_details && (
                  <div
                    style={{
                      marginTop: 16,
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                      gap: 12,
                    }}
                  >
                    {Object.entries(result.command_details).map(([key, value]) => (
                      <div
                        key={key}
                        style={{
                          background: "rgba(0,0,0,0.2)",
                          borderRadius: 6,
                          padding: 12,
                        }}
                      >
                        <div
                          style={{
                            color: "#888",
                            fontSize: 11,
                            textTransform: "uppercase",
                            marginBottom: 4,
                          }}
                        >
                          {key.replace(/_/g, ' ')}
                        </div>
                        <div style={{ color: "#fff", fontSize: 14 }}>{String(value)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}