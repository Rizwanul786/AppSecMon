import React from 'react'

const BANDS = [
  { max: 10, label: 'LOW', color: 'var(--low)' },
  { max: 25, label: 'MEDIUM', color: 'var(--medium)' },
  { max: 50, label: 'HIGH', color: 'var(--high)' },
  { max: 101, label: 'CRITICAL', color: 'var(--critical)' },
]

function bandFor(score) {
  return BANDS.find(b => score < b.max) || BANDS[BANDS.length - 1]
}

// Semi-circle gauge: 180deg arc, needle rotates from -90deg (0) to +90deg (100)
export default function ScoreGauge({ score = 0 }) {
  const clamped = Math.max(0, Math.min(100, score))
  const angle = -90 + (clamped / 100) * 180
  const band = bandFor(clamped)

  const cx = 100, cy = 100, r = 78

  const arcSegments = [
    { from: 0, to: 10, color: 'var(--low)' },
    { from: 10, to: 25, color: 'var(--medium)' },
    { from: 25, to: 50, color: 'var(--high)' },
    { from: 50, to: 100, color: 'var(--critical)' },
  ]

  const polarToCartesian = (angleDeg) => {
    const rad = (angleDeg - 180) * (Math.PI / 180)
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
  }

  const arcPath = (fromPct, toPct) => {
    const a0 = (fromPct / 100) * 180
    const a1 = (toPct / 100) * 180
    const p0 = polarToCartesian(a0)
    const p1 = polarToCartesian(a1)
    const largeArc = a1 - a0 > 180 ? 1 : 0
    return `M ${p0.x} ${p0.y} A ${r} ${r} 0 ${largeArc} 1 ${p1.x} ${p1.y}`
  }

  const needleRad = (angle) * (Math.PI / 180)
  const needleLen = r - 14
  const nx = cx + needleLen * Math.cos(needleRad)
  const ny = cy + needleLen * Math.sin(needleRad)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg viewBox="0 0 200 118" width="220" height="130">
        {arcSegments.map((seg, i) => (
          <path
            key={i}
            d={arcPath(seg.from, seg.to)}
            stroke={seg.color}
            strokeWidth="12"
            fill="none"
            strokeLinecap="butt"
            opacity="0.35"
          />
        ))}
        <path
          d={arcPath(0, clamped)}
          stroke={band.color}
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          style={{ transition: 'all 0.6s ease' }}
        />
        <circle cx={cx} cy={cy} r="4" fill="var(--text-muted)" />
        <line
          x1={cx} y1={cy} x2={nx} y2={ny}
          stroke="var(--text)"
          strokeWidth="2"
          style={{ transition: 'all 0.6s ease' }}
        />
      </svg>
      <div style={{ marginTop: -8, textAlign: 'center' }}>
        <div className="display" style={{ fontSize: 34, fontWeight: 700, color: band.color, lineHeight: 1 }}>
          {clamped}
        </div>
        <div className="mono" style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--text-muted)', marginTop: 4 }}>
          RISK SCORE / 100
        </div>
        <div className="display" style={{ fontSize: 13, fontWeight: 700, color: band.color, letterSpacing: '0.08em', marginTop: 6 }}>
          {band.label}
        </div>
      </div>
    </div>
  )
}
