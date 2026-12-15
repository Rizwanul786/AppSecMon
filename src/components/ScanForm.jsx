import React, { useState } from 'react'

export default function ScanForm({ onSubmit, disabled }) {
  const [url, setUrl] = useState('')
  const [deepScan, setDeepScan] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [loginUrl, setLoginUrl] = useState('')
  const [pageUrls, setPageUrls] = useState('')
  const [maxPages, setMaxPages] = useState(20)
  const [maxActivePages, setMaxActivePages] = useState(10)

  const [authMode, setAuthMode] = useState('none') // 'none' | 'credentials' | 'cookie'
  const [authLoginUrl, setAuthLoginUrl] = useState('')
  const [authUsername, setAuthUsername] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [sessionCookieRaw, setSessionCookieRaw] = useState('') // "name=value" or "name1=value1; name2=value2"

  const [sqlmap, setSqlmap] = useState(false)
  const [sqlmapURL, setSqlMapURL]=useState('')

  function submit(e) {
    e.preventDefault()
    if (!url.trim()) return
    const parsedPageUrls = pageUrls
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean)

    let sessionCookies = null
    if (authMode === 'cookie' && sessionCookieRaw.trim()) {
      sessionCookies = {}
      for (const pair of sessionCookieRaw.split(';')) {
        const idx = pair.indexOf('=')
        if (idx > 0) {
          sessionCookies[pair.slice(0, idx).trim()] = pair.slice(idx + 1).trim()
        }
      }
    }

    onSubmit({
      targetUrl: url.trim(),
      deepScan,
      sqlmap,
      sqlmapURL,
      loginUrl: loginUrl.trim(),
      pageUrls: parsedPageUrls,
      maxPages: Number(maxPages) || 20,
      maxActivePages: Number(maxActivePages) || 10,
      authUsername: authMode === 'credentials' ? authUsername.trim() : null,
      authPassword: authMode === 'credentials' ? authPassword : null,
      authLoginUrl: authMode === 'credentials' ? (authLoginUrl.trim() || loginUrl.trim()) : null,
      sessionCookies,
    })
  }

  const inputStyle = {
    width: '100%', marginTop: 6, padding: '10px 12px', borderRadius: 6,
    border: '1px solid var(--border)', background: 'var(--surface)',
    color: 'var(--text)', fontFamily: 'var(--font-mono)', fontSize: 13,
    outline: 'none',
  }
  const labelStyle = { fontSize: 11, color: '#F0F8FF', letterSpacing: '0.05em' }

  return (
    <form onSubmit={submit} style={{ width: '100%' }}>
      <div style={{ display: 'flex', gap: 10 }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <span style={{
            position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
            color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: 14,
          }}>&gt;</span>
          <input
            type="text"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="target.gov.in"
            disabled={disabled}
            style={{
              width: '100%', padding: '14px 14px 14px 30px', borderRadius: 6,
              border: '1px solid var(--border-bright)', background: 'var(--surface)',
              color: 'var(--text)', fontFamily: 'var(--font-mono)', fontSize: 14,
              outline: 'none',
            }}
          />
        </div>
        <button
          type="submit"
          disabled={disabled || !url.trim()}
          style={{
            padding: '0 24px', borderRadius: 6, border: 'none',
            background: disabled ? 'var(--border-bright)' : 'var(--accent)',
            color: disabled ? 'var(--text-muted)' : '#062420',
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14,
            cursor: disabled || !url.trim() ? 'not-allowed' : 'pointer',
            letterSpacing: '0.03em',
          }}
        >
          {disabled ? 'SCANNING…' : 'RUN SCAN'}
        </button>
      </div>

      <br/>

      <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 12, fontSize: 13, color: '#24b911' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
          <input type="checkbox" checked={deepScan} onChange={e => setDeepScan(e.target.checked)} disabled={disabled} />
          Deep scan (active checks — only run against authorized targets)
        </label>
        <button
          type="button"
          onClick={() => setShowAdvanced(v => !v)}
          style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontSize: 12.5, padding: 0 }}
        >
          {showAdvanced ? '− advanced' : '+ advanced'}
        </button>
      </div>
      <br/>
      

      {showAdvanced && (
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={labelStyle}>LOGIN PAGE URL (optional — auto-discovered if left blank)</label>
            <input
              type="text"
              value={loginUrl}
              onChange={e => setLoginUrl(e.target.value)}
              placeholder="target.gov.in/login"
              disabled={disabled}
              style={inputStyle}
            />
          </div>

          {/* <div>
            <label style={labelStyle}>
              KNOWN PAGES (optional — one per line, path or full URL. Merged with auto-discovered links.)
            </label>
            <textarea
              value={pageUrls}
              onChange={e => setPageUrls(e.target.value)}
              placeholder={'/about\n/pricing\n/dashboard\n/account/settings'}
              disabled={disabled}
              rows={4}
              style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
            />
          </div> */}

          <div style={{ display: 'flex', gap: 20 }}>
            <div>
              <label style={labelStyle}>MAX PAGES TO CRAWL</label>
              <input
                type="number" min={1} max={50}
                value={maxPages}
                onChange={e => setMaxPages(e.target.value)}
                disabled={disabled}
                style={{ ...inputStyle, width: 90 }}
              />
            </div>
            <div>
              <label style={labelStyle}>MAX PAGES ACTIVELY PROBED (deep scan)</label>
              <input
                type="number" min={1} max={30}
                value={maxActivePages}
                onChange={e => setMaxActivePages(e.target.value)}
                disabled={disabled}
                style={{ ...inputStyle, width: 90 }}
              />
            </div>
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', lineHeight: 1.5 }}>
            Active probing (XSS/SQLi/redirect/command-injection tests) sends real requests to every page
            it covers — keep this number to pages you're specifically authorized to test.
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
            <label style={labelStyle}>AUTHENTICATED SCAN (optional — test as a logged-in user)</label>
            <div style={{ display: 'flex', gap: 14, marginTop: 8, fontSize: 12, color: 'var(--text-muted)' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
                <input type="radio" name="authMode" checked={authMode === 'none'} onChange={() => setAuthMode('none')} disabled={disabled} />
                None
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
                <input type="radio" name="authMode" checked={authMode === 'credentials'} onChange={() => setAuthMode('credentials')} disabled={disabled} />
                Username + Password
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
                <input type="radio" name="authMode" checked={authMode === 'cookie'} onChange={() => setAuthMode('cookie')} disabled={disabled} />
                Session Cookie
              </label>
            </div>

            {authMode === 'credentials' && (
              <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div>
                  <label style={labelStyle}>LOGIN FORM URL (defaults to Login Page URL above if blank)</label>
                  <input type="text" value={authLoginUrl} onChange={e => setAuthLoginUrl(e.target.value)}
                    placeholder="target.gov.in/login" disabled={disabled} style={inputStyle} />
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <div style={{ flex: 1 }}>
                    <label style={labelStyle}>USERNAME / EMAIL</label>
                    <input type="text" value={authUsername} onChange={e => setAuthUsername(e.target.value)}
                      disabled={disabled} style={inputStyle} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={labelStyle}>PASSWORD</label>
                    <input type="password" value={authPassword} onChange={e => setAuthPassword(e.target.value)}
                      disabled={disabled} style={inputStyle} />
                  </div>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-dim)', lineHeight: 1.5 }}>
                  The scanner submits these to a simple username+password form itself. Won't work
                  through MFA, CAPTCHA, or SSO — use "Session Cookie" below for those.
                </div>
              </div>
            )}

            {authMode === 'cookie' && (
              <div style={{ marginTop: 10 }}>
                <label style={labelStyle}>SESSION COOKIE(S)</label>
                <input type="text" value={sessionCookieRaw} onChange={e => setSessionCookieRaw(e.target.value)}
                  placeholder="session=abc123; csrftoken=xyz789" disabled={disabled} style={inputStyle} />
                <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 6, lineHeight: 1.5 }}>
                  Log in yourself in a real browser, copy the cookie value(s) from DevTools → Application →
                  Cookies, and paste as <code>name=value</code> (semicolon-separated for multiple). Works
                  regardless of MFA/SSO/CAPTCHA since you're handling the actual login.
                </div>
              </div>
            )}
          </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 12, fontSize: 12.5, color: 'var(--text-muted)' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                    <input type="checkbox" checked={sqlmap} onChange={e => setSqlmap(e.target.checked)} disabled={disabled} />
                    SQLMAP Tool (active checks - only run on staging Application)
                  </label>

              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 1, fontSize: 12.5, color: 'var(--text-muted)' }}>
                {sqlmap && (
                <div>
                <textarea
                  value={sqlmapURL}
                  onChange={e => setSqlMapURL(e.target.value)}
                  placeholder={'Enter target URL. Ex: https://staging.test1'}
                  rows={2}
                  style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6,width:'950px' }}
                  />
                  </div>
                )}
              </div>
        </div>
      )}
    </form>
  )
}
