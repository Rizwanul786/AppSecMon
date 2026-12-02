import React from 'react'
import FindingCard from './FindingCard.jsx'

const ORDER = ['Critical', 'High', 'Medium', 'Low', 'Info']
const COLOR = {
  Critical: 'var(--critical)', High: 'var(--high)', Medium: 'var(--medium)',
  Low: 'var(--low)', Info: 'var(--info)',
}

export default function FindingsList({ findings }) {
  if (!findings?.length) return null

  const grouped = ORDER.map(sev => ({
    severity: sev,
    items: findings.filter(f => f.severity === sev),
  })).filter(g => g.items.length > 0)

  return (
    <div>
      {grouped.map(g => (
        <div key={g.severity} style={{ marginBottom: 22 }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10,
            paddingBottom: 6, borderBottom: `1px solid ${COLOR[g.severity]}44`,
          }}>
            <span className="display" style={{
              fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: COLOR[g.severity],
            }}>
              {g.severity.toUpperCase()}
            </span>
            <span className="mono" style={{ fontSize: 11, color: 'var(--text-dim)' }}>
              ({g.items.length})
            </span>
          </div>
          {g.items.map((f, i) => <FindingCard key={i} finding={f} />)}
        </div>
      ))}
    </div>
  )
}
