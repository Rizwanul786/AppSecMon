import React, { useEffect, useState } from 'react'

const STAGES = [
  'resolving host…',
  'validating target is in-scope…',
  'inspecting response headers…',
  'checking TLS/certificate configuration…',
  'probing for exposed paths…',
  'fingerprinting stack…',
  'locating login surface…',
  'compiling findings…',
]

export default function StatusConsole() {
  const [visible, setVisible] = useState([STAGES[0]])

  useEffect(() => {
    let i = 1
    const id = setInterval(() => {
      if (i < STAGES.length) {
        setVisible(v => [...v, STAGES[i]])
        i++
      } else {
        i = 1
        setVisible([STAGES[0]])
      }
    }, 1400)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={{
      border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)',
      padding: '16px 18px', fontSize: 12.5, lineHeight: 1.9, color: 'var(--text-muted)',
      minHeight: 160,
    }}>
      {visible.map((line, i) => (
        <div key={i}>
          <span style={{ color: 'var(--accent)' }}>$</span> {line}
          {i === visible.length - 1 && <span className="cursor-blink" style={{ color: 'var(--accent)' }}>▌</span>}
        </div>
      ))}
      <style>{`
        .cursor-blink { animation: blink 1s step-start infinite; }
        @keyframes blink { 50% { opacity: 0; } }
      `}</style>
    </div>
  )
}
