import React, { useState } from "react";

import ScannerSidebar from "../components/ScannerSidebar.jsx";

import ScanForm from "../components/ScanForm.jsx";
import ScoreGauge from "../components/ScoreGauge.jsx";
import FindingsList from "../components/FindingsList.jsx";
import StatusConsole from "../components/StatusConsole.jsx";
import RiskBarChart from '../components/RiskBarChart.jsx'

import {
  startScan,
  pollScan,
  downloadReport
} from "../api.js";

import "./deep_sentry_scan.css";

export default function DeepSentryScan() {
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [downloading, setDownloading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true);

  async function handleSubmit({ targetUrl, deepScan, sqlmap, sqlmapURL, loginUrl, pageUrls, maxPages, maxActivePages, authUsername, authPassword, authLoginUrl, sessionCookies }) {
    setScanning(true)
    setError(null)
    setResult(null)
    try {
      const started = await startScan({ targetUrl, deepScan, sqlmap, sqlmapURL, loginUrl, pageUrls, maxPages, maxActivePages, authUsername, authPassword, authLoginUrl, sessionCookies })
      const final = await pollScan(started.scan_id)
      if (final.status === 'failed') {
        setError(final.error || 'Scan failed')
      } else {
        setResult(final)
      }
    } catch (e) {
      setError(e.message || 'Something went wrong')
    } finally {
      setScanning(false)
    }
  }

  async function handleDownload() {
    if (!result) return
    setDownloading(true)
    try {
      await downloadReport(result.scan_id)
    } catch (e) {
      setError(e.message || 'Could not generate report')
    } finally {
      setDownloading(false)
    }
  }

  return (
  <div className="scanner-layout">

    <ScannerSidebar
      open={sidebarOpen}
      onToggle={() =>
        setSidebarOpen(prev => !prev)
      }
    />

    <main
      className={
        `scanner-content ${
          sidebarOpen
            ? "content-sidebar-open"
            : "content-sidebar-collapsed"
        }`
      }
    >

   <div style={{ minHeight: '100vh', padding: '48px 20px 80px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <h1
        className="display"
        style={{
            fontSize: 26,
            fontWeight: 700,
            margin: "0 0 6px"
        }}
        >
        Web Vulnerability Scanner
        </h1>
        <p style={{ fontSize: 13.5, color: 'white', margin: '0 0 28px', maxWidth: 700 }}>
          Header, TLS, disclosure, and login-hardening checks against a single target.
          Only scan systems you own or are explicitly authorized to test.
        </p>

        {/* Scan form */}
        <div style={{
          border: '1px solid var(--border)', borderRadius: 8, padding: 20,
          background: 'var(--surface-raised)', marginBottom: 24,
        }}>
          <ScanForm onSubmit={handleSubmit} disabled={scanning} />
        </div>

        {/* Scanning state */}
        {scanning && <StatusConsole />}

        {/* Error */}
        {error && (
          <div style={{
            border: '1px solid var(--critical)', borderRadius: 6, background: 'var(--critical-bg)',
            color: 'var(--critical)', padding: '14px 16px', fontSize: 13, marginTop: 4,
          }}>
            {error}
          </div>
        )}

        {/* Results */}
        {result && !scanning && (
          <div style={{ marginTop: 8 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '260px minmax(0, 1fr)',
                gap: 20,
                marginBottom: 28,
              }}
            >
              {/* Score */}
              <div
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  background: 'var(--surface-raised)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 280,
                  padding: '20px 15px',
                  boxSizing: 'border-box',
                }}
              >
                {/* Gauge */}
                <ScoreGauge score={result.score ?? 0} />

                {/* Download button */}
                <button
                  onClick={handleDownload}
                  disabled={downloading}
                  style={{
                    marginTop: 14,
                    padding: '10px 14px',
                    width: '100%',
                    borderRadius: 6,
                    border: '1px solid var(--accent)',
                    background: 'transparent',
                    color: 'var(--accent)',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: 11,
                    letterSpacing: '0.03em',
                    cursor: downloading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {downloading
                    ? 'GENERATING…'
                    : '↓ DOWNLOAD PDF REPORT'}
                </button>
              </div>

              {/* Severity chart */}
              <RiskBarChart
                findings={result.findings || []}
              />
            </div>



            {result.executive_summary && (
              <div style={{
                border: '1px solid var(--accent)', borderRadius: 8, padding: '18px 20px',
                background: 'var(--accent-dim)', marginBottom: 24,
              }}>
                <div className="display" style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--accent)', marginBottom: 8 }}>
                  AI-GENERATED EXECUTIVE SUMMARY
                </div>
                <div style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--text)' }}>
                  {result.executive_summary}
                </div>
              </div>
            )}

            <FindingsList findings={result.findings} />
          </div>
        )}
      </div>
    </div>

    </main>

  </div>
);
}
