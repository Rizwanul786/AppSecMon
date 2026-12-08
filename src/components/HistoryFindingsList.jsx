import React, { useState, useMemo } from "react";

const SEVERITY_ORDER = ["critical", "high", "medium", "low", "info"];

const SEVERITY_COLORS = {
  critical: "#dc2626",
  high: "#f97316",
  medium: "#eab308",
  low: "#3b82f6",
  info: "#64748b",
};

function normSeverity(s) {
  const v = (s || "info").toString().toLowerCase();
  return SEVERITY_ORDER.includes(v) ? v : "info";
}

// "url1, url2, ... (+10 more)" -> { items: [...], more: 10 }
function parseEvidence(evidence) {
  if (!evidence || typeof evidence !== "string") return { items: [], more: 0, raw: "" };

  let text = evidence.trim();
  let more = 0;
  const m = text.match(/\s*\(\+(\d+)\s+more\)\s*$/);
  if (m) {
    more = parseInt(m[1], 10);
    text = text.slice(0, m.index).trim();
  }

  if (/^https?:\/\//i.test(text)) {
    const items = [...new Set(text.split(/,\s*(?=https?:\/\/)/).map((s) => s.trim()).filter(Boolean))];
    return { items, more, raw: "" };
  }
  return { items: [], more, raw: text };
}

function SeverityBadge({ severity }) {
  const color = SEVERITY_COLORS[severity];
  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px 8px",
        borderRadius: 4,
        fontSize: 10.5,
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color: "#fff",
        background: color,
        flexShrink: 0,
      }}
    >
      {severity}
    </span>
  );
}

function FindingCard({ finding }) {
  const [open, setOpen] = useState(false);
  const severity = normSeverity(finding.severity);
  const color = SEVERITY_COLORS[severity];

  const title = finding.title || finding.check || "Untitled finding";
  const remediation = finding.remediation || finding.recommendation;
  const endpoint = finding.endpoint || finding.url;
  const { items, more, raw } = parseEvidence(finding.evidence);

  const hasAI = finding.ai_verdict || finding.ai_reasoning || finding.ai_confidence != null;
  const hasDetails = remediation || endpoint || items.length > 0 || raw || hasAI;

  return (
    <div
      style={{
        border: "1px solid var(--border)",
        borderLeft: `4px solid ${color}`,
        borderRadius: 8,
        background: "var(--surface-raised)",
        marginBottom: 12,
        overflow: "hidden",
      }}
    >
      <div
        onClick={() => hasDetails && setOpen((o) => !o)}
        style={{
          padding: "14px 16px",
          cursor: hasDetails ? "pointer" : "default",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <SeverityBadge severity={severity} />
          <strong style={{ fontSize: 14, color: "var(--text, white)", flex: 1, minWidth: 0 }}>
            {title}
          </strong>
          {finding.category && (
            <span style={{ fontSize: 11, color: "#9ca3af", border: "1px solid var(--border)", borderRadius: 4, padding: "2px 7px" }}>
              {finding.category}
            </span>
          )}
          {hasDetails && (
            <span style={{ color: "#9ca3af", fontSize: 12 }}>{open ? "▲" : "▼"}</span>
          )}
        </div>

        {finding.description && (
          <p style={{ margin: "10px 0 0", fontSize: 13, lineHeight: 1.55, color: "var(--text, white)" }}>
            {finding.description}
          </p>
        )}
      </div>

      {open && hasDetails && (
        <div style={{ borderTop: "1px solid var(--border)", padding: "14px 16px", fontSize: 13, color: "var(--text, white)" }}>
          {endpoint && (
            <div style={{ marginBottom: 12 }}>
              <div style={labelStyle}>Endpoint</div>
              <code style={{ wordBreak: "break-all" }}>{endpoint}</code>
            </div>
          )}

          {(items.length > 0 || raw) && (
            <div style={{ marginBottom: 12 }}>
              <div style={labelStyle}>Evidence</div>
              {items.length > 0 ? (
                <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
                  {items.map((u) => (
                    <li key={u} style={{ wordBreak: "break-all" }}>
                      <code>{u}</code>
                    </li>
                  ))}
                </ul>
              ) : (
                <pre style={preStyle}>{raw}</pre>
              )}
              {more > 0 && (
                <div style={{ marginTop: 6, fontSize: 12, color: "#9ca3af" }}>+ {more} more not shown</div>
              )}
            </div>
          )}

          {remediation && (
            <div style={{ marginBottom: 12 }}>
              <div style={labelStyle}>Remediation</div>
              <div style={{ lineHeight: 1.6 }}>{remediation}</div>
            </div>
          )}

          {hasAI && (
            <div
              style={{
                border: "1px solid var(--accent)",
                background: "var(--accent-dim)",
                borderRadius: 6,
                padding: "10px 12px",
              }}
            >
              <div style={{ ...labelStyle, color: "var(--accent)" }}>AI Analysis</div>
              {finding.ai_verdict && (
                <div style={{ marginBottom: 4 }}>
                  <strong>Verdict:</strong> {finding.ai_verdict}
                </div>
              )}
              {finding.ai_confidence != null && (
                <div style={{ marginBottom: 4 }}>
                  <strong>Confidence:</strong> {finding.ai_confidence}
                  {typeof finding.ai_confidence === "number" && finding.ai_confidence <= 1 ? "" : ""}
                </div>
              )}
              {finding.ai_reasoning && (
                <div style={{ lineHeight: 1.6 }}>
                  <strong>Reasoning:</strong> {finding.ai_reasoning}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const labelStyle = {
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#9ca3af",
  marginBottom: 4,
};

const preStyle = {
  margin: 0,
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
  fontSize: 12,
  background: "rgba(0,0,0,0.25)",
  padding: 10,
  borderRadius: 6,
};

export default function HistoryFindingsList({ findings = [] }) {
  const [filter, setFilter] = useState("all");

  const sorted = useMemo(() => {
    return [...findings].sort(
      (a, b) =>
        SEVERITY_ORDER.indexOf(normSeverity(a.severity)) -
        SEVERITY_ORDER.indexOf(normSeverity(b.severity))
    );
  }, [findings]);

  const counts = useMemo(() => {
    const c = { critical: 0, high: 0, medium: 0, low: 0, info: 0 };
    findings.forEach((f) => {
      c[normSeverity(f.severity)] += 1;
    });
    return c;
  }, [findings]);

  const visible = filter === "all" ? sorted : sorted.filter((f) => normSeverity(f.severity) === filter);

  const chip = (key, label, color) => {
    const active = filter === key;
    return (
      <button
        key={key}
        onClick={() => setFilter(key)}
        style={{
          padding: "6px 12px",
          borderRadius: 999,
          border: `1px solid ${color}`,
          background: active ? color : "transparent",
          color: active ? "#fff" : color,
          fontSize: 12,
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        {label}
      </button>
    );
  };

  return (
    <section>
      <h2
        className="display"
        style={{ fontSize: 16, fontWeight: 700, margin: "0 0 12px", color: "var(--text, white)" }}
      >
        Findings ({findings.length})
      </h2>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {chip("all", `All (${findings.length})`, "#9ca3af")}
        {SEVERITY_ORDER.filter((s) => counts[s] > 0).map((s) =>
          chip(s, `${s[0].toUpperCase() + s.slice(1)} (${counts[s]})`, SEVERITY_COLORS[s])
        )}
      </div>

      {visible.length === 0 ? (
        <div
          style={{
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: 24,
            textAlign: "center",
            background: "var(--surface-raised)",
            color: "var(--text, white)",
          }}
        >
          ✅ No findings to display
        </div>
      ) : (
        visible.map((f, i) => <FindingCard key={f.id ?? i} finding={f} />)
      )}
    </section>
  );
}