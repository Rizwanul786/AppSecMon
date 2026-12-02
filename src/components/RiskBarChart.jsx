import React from 'react'

const SEVERITIES = [
  {
    key: 'critical',
    label: 'Critical',
    color: 'var(--critical)',
  },
  {
    key: 'high',
    label: 'High',
    color: 'var(--high)',
  },
  {
    key: 'medium',
    label: 'Medium',
    color: 'var(--medium)',
  },
  {
    key: 'low',
    label: 'Low',
    color: 'var(--low)',
  },
  {
    key: 'info',
    label: 'Info',
    color: 'var(--text-muted)',
  },
]

export default function RiskBarChart({ findings = [] }) {
  const counts = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
    info: 0,
  }

  findings.forEach((finding) => {
    const severity = String(finding.severity || '').toLowerCase()

    if (severity === 'critical') counts.critical++
    else if (severity === 'high') counts.high++
    else if (severity === 'medium') counts.medium++
    else if (severity === 'low') counts.low++
    else counts.info++
  })

  const maxValue = Math.max(
    ...Object.values(counts),
    1
  )

  return (
    <div
      style={{
        border: '1px solid var(--border)',
        borderRadius: 8,
        background: 'var(--surface-raised)',
        padding: '20px 22px',
        minWidth: 0,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 22,
        }}
      >
        <div>
          <div
            className="display"
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            FINDINGS BY SEVERITY
          </div>

          <div
            style={{
              fontSize: 12,
              color: 'var(--text-muted)',
              marginTop: 4,
            }}
          >
            Vulnerability distribution detected during scan
          </div>
        </div>

        <div
          className="mono"
          style={{
            fontSize: 11,
            color: 'var(--text-dim)',
          }}
        >
          TOTAL: {findings.length}
        </div>
      </div>

      {/* Chart */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 17,
        }}
      >
        {SEVERITIES.map((severity) => {
          const value = counts[severity.key]

          const percentage =
            value === 0
              ? 0
              : Math.max((value / maxValue) * 100, 4)

          return (
            <div key={severity.key}>
              {/* Label row */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 7,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      background: severity.color,
                      boxShadow: `0 0 8px ${severity.color}`,
                    }}
                  />

                  <span
                    style={{
                      fontSize: 12,
                      color: 'var(--text)',
                    }}
                  >
                    {severity.label}
                  </span>
                </div>

                <span
                  className="mono"
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color:
                      value > 0
                        ? severity.color
                        : 'var(--text-dim)',
                  }}
                >
                  {value}
                </span>
              </div>

              {/* Bar background */}
              <div
                style={{
                  height: 8,
                  width: '100%',
                  borderRadius: 20,
                  background: 'var(--surface)',
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${percentage}%`,
                    minWidth: value > 0 ? 5 : 0,
                    borderRadius: 20,
                    background: severity.color,
                    boxShadow:
                      value > 0
                        ? `0 0 10px ${severity.color}`
                        : 'none',
                    transition:
                      'width 0.7s cubic-bezier(.4,0,.2,1)',
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 8,
          marginTop: 24,
          paddingTop: 16,
          borderTop: '1px solid var(--border)',
        }}
      >
        <MiniStat
          label="CRITICAL"
          value={counts.critical}
          color="var(--critical)"
        />

        <MiniStat
          label="HIGH"
          value={counts.high}
          color="var(--high)"
        />

        <MiniStat
          label="MEDIUM"
          value={counts.medium}
          color="var(--medium)"
        />
      </div>
    </div>
  )
}

function MiniStat({ label, value, color }) {
  return (
    <div
      style={{
        padding: '10px 8px',
        borderRadius: 6,
        background: 'var(--surface)',
        textAlign: 'center',
      }}
    >
      <div
        className="mono"
        style={{
          fontSize: 9,
          letterSpacing: '0.08em',
          color: 'var(--text-dim)',
          marginBottom: 5,
        }}
      >
        {label}
      </div>

      <div
        style={{
          fontSize: 18,
          fontWeight: 700,
          color,
        }}
      >
        {value}
      </div>
    </div>
  )
}