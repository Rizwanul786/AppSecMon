import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import ScannerSidebar from "../components/ScannerSidebar.jsx";
import ScoreGauge from "../components/ScoreGauge.jsx";
import HistoryFindingsList from "../components/HistoryFindingsList.jsx";
import RiskBarChart from "../components/RiskBarChart.jsx";

import { getReportDetails, downloadReportPDF, downloadReportJSON } from "../api.js";

import "./DeepSentryScan.css";

function normalizeFindings(data) {
  const report = data?.report || {};

  let raw = data?.findings;
  if (!raw || raw.length === 0) {
    const stored = report.result || report.result_json || report.findings_json;
    try {
      const parsed = typeof stored === "string" ? JSON.parse(stored) : stored;
      raw = parsed?.findings || [];
    } catch {
      raw = [];
    }
  }

  return raw.map((f, i) => ({
    ...f,
    id: f.id ?? i,
    title: f.title || f.name || f.check || "Untitled finding",
    description: f.description || f.detail || f.details || "",
    severity: (f.severity || "low").toString().toLowerCase(), // use toUpperCase() if FindingsList expects uppercase
    remediation: f.remediation || f.recommendation || f.fix || "",
    endpoint: f.endpoint || f.url || f.location || "",
  }));
}

export default function ScanReportDetails() {
  const { reportId } = useParams();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await getReportDetails(reportId);
        if (!cancelled) setData(res);
      } catch (e) {
        if (!cancelled) setError(e.message || "Failed to load report");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [reportId]);

  async function handleDownloadPDF() {
    setDownloading(true);
    try {
      await downloadReportPDF(reportId);
    } catch (e) {
      setError(e.message || "Could not generate report");
    } finally {
      setDownloading(false);
    }
  }

  const report = data?.report;
  const findings = data ? normalizeFindings(data) : [];


  return (
    <div className="scanner-layout">
      <ScannerSidebar open={sidebarOpen} onToggle={() => setSidebarOpen((p) => !p)} />

      <main className={`scanner-content ${sidebarOpen ? "content-sidebar-open" : "content-sidebar-collapsed"}`}>
        <div style={{ minHeight: "100vh", padding: "48px 20px 80px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>

            <button
              onClick={() => navigate("/history")}
              style={{
                marginBottom: 16, padding: "8px 14px", borderRadius: 6,
                border: "1px solid blue", background: "transparent",
                color: "white", cursor: "pointer", fontSize: 13,
              }}
            >
              ← Back to Scan History
            </button>

            {loading && <p style={{ color: "white" }}>Loading report...</p>}

            {error && (
              <div style={{
                border: "1px solid var(--critical)", borderRadius: 6, background: "var(--critical-bg)",
                color: "var(--critical)", padding: "14px 16px", fontSize: 13, marginTop: 4,
              }}>
                {error}
              </div>
            )}

            {report && !loading && (
              <>
                <h1 className="display" style={{ fontSize: 26, fontWeight: 700, margin: "0 0 6px" }}>
                  {report.scan_name}
                </h1>
                <p style={{ fontSize: 13.5, color: "white", margin: "0 0 28px", maxWidth: 800 }}>
                  <strong>Target:</strong> {report.target_url} &nbsp;|&nbsp;{" "}
                  <strong>Type:</strong> {report.scan_type} &nbsp;|&nbsp;{" "}
                  <strong>Status:</strong> {report.status} &nbsp;|&nbsp;{" "}
                  <strong>Started:</strong> {new Date(report.started_at).toLocaleString()}
                </p>

                <div style={{ marginTop: 8 }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "260px minmax(0, 1fr)",
                      gap: 20,
                      marginBottom: 28,
                    }}
                  >
                    {/* Score */}
                    <div
                      style={{
                        border: "1px solid var(--border)", borderRadius: 8,
                        background: "var(--surface-raised)", display: "flex",
                        flexDirection: "column", alignItems: "center", justifyContent: "center",
                        minHeight: 280, padding: "20px 15px", boxSizing: "border-box",
                      }}
                    >
                      <ScoreGauge score={report.score ?? 0} />

                      <button
                        onClick={handleDownloadPDF}
                        disabled={downloading}
                        style={{
                          marginTop: 14, padding: "10px 14px", width: "100%", borderRadius: 6,
                          border: "1px solid var(--accent)", background: "transparent",
                          color: "var(--accent)", fontFamily: "var(--font-display)",
                          fontWeight: 600, fontSize: 11, letterSpacing: "0.03em",
                          cursor: downloading ? "not-allowed" : "pointer",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {downloading ? "GENERATING…" : "↓ DOWNLOAD PDF REPORT"}
                      </button>

                      <button
                        onClick={() => downloadReportJSON(reportId)}
                        style={{
                          marginTop: 8, padding: "10px 14px", width: "100%", borderRadius: 6,
                          border: "1px solid var(--border)", background: "transparent",
                          color: "white", fontFamily: "var(--font-display)",
                          fontWeight: 600, fontSize: 11, letterSpacing: "0.03em", cursor: "pointer",
                        }}
                      >
                        ↓ DOWNLOAD JSON
                      </button>
                    </div>

                    {/* Severity chart */}
                    <RiskBarChart findings={findings} />
                  </div>

                  {report.executive_summary && (
                    <div style={{
                      border: "1px solid var(--accent)", borderRadius: 8, padding: "18px 20px",
                      background: "var(--accent-dim)", marginBottom: 24,
                    }}>
                      <div className="display" style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: "var(--accent)", marginBottom: 8 }}>
                        AI-GENERATED EXECUTIVE SUMMARY
                      </div>
                      <div style={{ fontSize: 13.5, lineHeight: 1.6, color: "var(--text)" }}>
                        {report.executive_summary}
                      </div>
                    </div>
                  )}


                  {findings &&
                  <HistoryFindingsList findings={findings} />
                  }


                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}