import React, { useState } from 'react'
import ScanForm from './components/ScanForm.jsx'
import ScoreGauge from './components/ScoreGauge.jsx'
import FindingsList from './components/FindingsList.jsx'
import StatusConsole from './components/StatusConsole.jsx'
import { startScan, pollScan, downloadReport } from './api.js'

export default function App() {
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [downloading, setDownloading] = useState(false)

  async function handleSubmit({ targetUrl, deepScan, loginUrl }) {
    setScanning(true)
    setError(null)
    setResult(null)
    try {
      const started = await startScan({ targetUrl, deepScan, loginUrl })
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
    <div style={{ minHeight: '100vh', padding: '48px 20px 80px' }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <div style={{
            width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)',
            boxShadow: '0 0 8px var(--accent)',
          }} />
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
            SENTRY SCAN
          </span>
        </div>
        <h1 className="display" style={{ fontSize: 26, fontWeight: 700, margin: '0 0 6px' }}>
          Web Vulnerability Scanner
        </h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-muted)', margin: '0 0 28px', maxWidth: 800 }}>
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
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              border: '1px solid var(--border)', borderRadius: 8, padding: '20px 28px',
              background: 'var(--surface-raised)', marginBottom: 28, flexWrap: 'wrap', gap: 16,
            }}>
              <ScoreGauge score={result.score ?? 0} />
              <div style={{ flex: 1, minWidth: 220 }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 4 }}>TARGET</div>
                <div style={{ fontSize: 14, wordBreak: 'break-all', marginBottom: 16 }}>{result.target_url}</div>
                <button
                  onClick={handleDownload}
                  disabled={downloading}
                  style={{
                    padding: '10px 18px', borderRadius: 6, border: '1px solid var(--accent)',
                    background: 'transparent', color: 'var(--accent)', fontFamily: 'var(--font-display)',
                    fontWeight: 600, fontSize: 13, cursor: downloading ? 'not-allowed' : 'pointer',
                  }}
                >
                  {downloading ? 'GENERATING…' : '↓ DOWNLOAD PDF REPORT'}
                </button>
              </div>
            </div>

            <FindingsList findings={result.findings} />
          </div>
        )}
      </div>
    </div>
  )
}