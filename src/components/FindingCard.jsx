import React, { useState } from 'react'
import {
  ShieldAlert, AlertTriangle, AlertCircle, Info, CircleDot,
  SearchCode, Wrench, Link2, Bot, CheckCircle2, XCircle, HelpCircle, ChevronDown,
} from 'lucide-react'

const SEVERITY = {
  Critical: { color: '#f87171', bg: 'rgba(248,113,113,0.12)', border: 'rgba(248,113,113,0.35)', Icon: ShieldAlert },
  High:     { color: '#fb923c', bg: 'rgba(251,146,60,0.12)',  border: 'rgba(251,146,60,0.35)',  Icon: AlertTriangle },
  Medium:   { color: '#fbbf24', bg: 'rgba(251,191,36,0.12)',  border: 'rgba(251,191,36,0.35)',  Icon: AlertCircle },
  Low:      { color: '#34d399', bg: 'rgba(52,211,153,0.12)',  border: 'rgba(52,211,153,0.35)',  Icon: CircleDot },
  Info:     { color: '#38bdf8', bg: 'rgba(56,189,248,0.12)',  border: 'rgba(56,189,248,0.35)',  Icon: Info },
}

function verdictTone(verdict = '') {
  if (verdict.includes('True')) return { color: '#f87171', bg: 'rgba(248,113,113,0.08)', Icon: CheckCircle2 }
  if (verdict.includes('False')) return { color: '#34d399', bg: 'rgba(52,211,153,0.08)', Icon: XCircle }
  return { color: '#9ca3af', bg: 'rgba(156,163,175,0.06)', Icon: HelpCircle }
}

export default function FindingCard({ finding, defaultExpanded = true }) {
  const s = SEVERITY[finding.severity] || SEVERITY.Info
  const [open, setOpen] = useState(defaultExpanded)
  const hasBody = finding.evidence || finding.recommendation || finding.url || finding.ai_verdict

  return (
    <div
      style={{
        position: 'relative',
        border: '1px solid var(--border)',
        borderRadius: 10,
        marginBottom: 12,
        background: 'linear-gradient(180deg, var(--surface) 0%, color-mix(in srgb, var(--surface) 92%, black) 100%)',
        overflow: 'hidden',
        transition: 'border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = s.border
        e.currentTarget.style.boxShadow = `0 4px 20px -6px ${s.bg}, 0 0 0 1px ${s.border}`
        e.currentTarget.style.transform = 'translateY(-1px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* severity rail */}
      <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 3, background: s.color }} />

      <div style={{ padding: '14px 18px 14px 20px' }}>
        {/* header */}
        <div
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, cursor: hasBody ? 'pointer' : 'default' }}
          onClick={() => hasBody && setOpen((v) => !v)}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap', minWidth: 0 }}>
            <span className="display" style={{ fontWeight: 650, fontSize: 15, color: 'var(--text)', letterSpacing: '-0.01em' }}>
              {finding.check}
            </span>
            {finding.category && (
              <span
                className="mono"
                style={{
                  fontSize: 10, fontWeight: 600, letterSpacing: '0.07em', color: 'var(--text-dim)',
                  border: '1px solid var(--border)', borderRadius: 4, padding: '2px 6px',
                }}
              >
                {finding.category.toUpperCase()}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <span
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                fontSize: 10.5, fontWeight: 700, letterSpacing: '0.06em',
                padding: '4px 9px', borderRadius: 20,
                color: s.color, background: s.bg, border: `1px solid ${s.border}`,
                whiteSpace: 'nowrap',
              }}
            >
              <s.Icon size={12} strokeWidth={2.5} />
              {finding.severity?.toUpperCase()}
            </span>
            {hasBody && (
              <ChevronDown
                size={15}
                color="var(--text-dim)"
                style={{ transition: 'transform 160ms ease', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
              />
            )}
          </div>
        </div>

        {/* description */}
        <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--text)', opacity: 0.92, margin: '8px 0 0', whiteSpace: 'pre-line' }}>
          {finding.description}
        </p>

        {/* body */}
        {hasBody && open && (
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 7 }}>
            {finding.evidence && (
              <MetaRow icon={SearchCode} label="Evidence">
                <code
                  className="mono"
                  style={{
                    fontSize: 11.5, color: 'var(--accent)', background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border)', borderRadius: 4, padding: '2px 6px', wordBreak: 'break-all',
                  }}
                >
                  {finding.evidence}
                </code>
              </MetaRow>
            )}

            {finding.recommendation && (
              <MetaRow icon={Wrench} label="Fix">
                <span style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>{finding.recommendation}</span>
              </MetaRow>
            )}

            {finding.url && (
              <MetaRow icon={Link2} label="URL">
                <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-dim)', wordBreak: 'break-all' }}>
                  {finding.url}
                </span>
              </MetaRow>
            )}

            {finding.ai_verdict && (() => {
              const v = verdictTone(finding.ai_verdict)
              return (
                <div
                  style={{
                    marginTop: 4, padding: '10px 12px', borderRadius: 8,
                    background: v.bg, border: `1px solid ${v.color}30`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Bot size={13} color={v.color} strokeWidth={2.25} />
                    <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: v.color }}>
                      AI TRIAGE
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, fontWeight: 650, color: v.color, marginLeft: 2 }}>
                      <v.Icon size={13} />
                      {finding.ai_verdict}
                    </span>
                    {finding.ai_confidence && (
                      <span className="mono" style={{ fontSize: 10, color: 'var(--text-dim)', marginLeft: 'auto' }}>
                        {finding.ai_confidence}
                      </span>
                    )}
                  </div>
                  {finding.ai_reasoning && (
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.55, marginTop: 6 }}>
                      {finding.ai_reasoning}
                    </div>
                  )}
                </div>
              )
            })()}
          </div>
        )}
      </div>
    </div>
  )
}

function MetaRow({ icon: Icon, label, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, width: 74, flexShrink: 0, paddingTop: 1 }}>
        <Icon size={12} color="var(--text-dim)" strokeWidth={2} />
        <span style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.05em', color: 'var(--text-dim)' }}>{label}</span>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
    </div>
  )
}

/* ---------------- demo wrapper (remove in your app) ---------------- */
const SAMPLE_FINDINGS = [
  {
    check: 'Exposed .git directory',
    category: 'recon',
    severity: 'Critical',
    description: 'The .git directory is publicly accessible, allowing full source history disclosure including past secrets and internal logic.',
    evidence: 'GET /.git/config → 200 OK',
    recommendation: 'Block access to .git/ at the web server or remove it from the deployed build entirely.',
    url: 'https://target.example.com/.git/config',
    ai_verdict: 'True Positive',
    ai_confidence: '96%',
    ai_reasoning: 'Response returned a valid git config file with an internal remote URL, confirming genuine exposure rather than a decoy path.',
  },
  {
    check: 'Missing Content-Security-Policy header',
    category: 'headers',
    severity: 'Medium',
    description: 'No CSP header was found, increasing the impact of any future XSS vulnerability.',
    recommendation: "Add a restrictive Content-Security-Policy header, starting with default-src 'self'.",
    ai_verdict: 'False Positive',
    ai_confidence: '71%',
    ai_reasoning: 'Site is a static marketing page with no user input surfaces, so CSP absence has minimal real-world impact here.',
  },
  {
    check: 'Verbose server banner',
    category: 'fingerprint',
    severity: 'Info',
    description: 'Server response reveals framework and version information.',
    evidence: 'Server: nginx/1.24.0',
    url: 'https://target.example.com/',
  },
]

export function FindingCardDemo() {
  return (
    <div style={{
      '--critical': '#f87171', '--high': '#fb923c', '--medium': '#fbbf24', '--low': '#34d399', '--info': '#38bdf8',
      '--surface': '#12161f', '--border': '#242a37', '--text': '#e6e9ef', '--text-dim': '#6b7280',
      '--text-muted': '#9ca3af', '--accent': '#a78bfa',
      background: '#0a0e17', minHeight: '100vh', padding: '28px 20px',
      fontFamily: 'ui-sans-serif, system-ui, sans-serif',
    }}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-dim)' }}>SCAN RESULTS</div>
          <div className="display" style={{ fontSize: 20, fontWeight: 650, color: 'var(--text)', marginTop: 2 }}>3 findings</div>
        </div>
        {SAMPLE_FINDINGS.map((f, i) => (
          <FindingCard key={i} finding={f} defaultExpanded={i === 0} />
        ))}
      </div>
    </div>
  )
}