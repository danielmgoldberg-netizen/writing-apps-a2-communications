import { useState } from "react";

export function ScoreRing({ score, max = 100 }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(1, score / max));
  const offset = circumference * (1 - progress);
  const color = score >= max * 0.9 ? "#2D5043" : score >= max * 0.7 ? "#7A6B2A" : "#B85C38";
  return (
    <div style={{ position: "relative", width: 108, height: 108, flexShrink: 0 }}>
      <svg width="108" height="108" viewBox="0 0 108 108">
        <circle cx="54" cy="54" r={radius} fill="none" stroke="#E8E0D0" strokeWidth="7" />
        <circle
          cx="54" cy="54" r={radius} fill="none" stroke={color} strokeWidth="7"
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round" transform="rotate(-90 54 54)"
          style={{ transition: "stroke-dashoffset 0.6s ease, stroke 0.3s ease" }}
        />
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "flex",
        alignItems: "center", justifyContent: "center", flexDirection: "column",
        fontFamily: "'Fraunces', serif"
      }}>
        <div style={{ fontSize: 30, fontWeight: 600, color: "#1F1B16", lineHeight: 1 }}>{score}</div>
        <div style={{ fontSize: 11, color: "#6B5D54", marginTop: 2, fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: "0.05em" }}>OF {max}</div>
      </div>
    </div>
  );
}

export function CategoryBar({ label, score, max }) {
  const pct = max > 0 ? (score / max) * 100 : 0;
  const earned = score === max;
  return (
    <div style={{ marginBottom: 9 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
        <span style={{ fontSize: 13, color: "#1F1B16", fontWeight: 500 }}>{label}</span>
        <span style={{
          fontSize: 12, color: earned ? "#2D5043" : "#8A6F30",
          fontVariantNumeric: "tabular-nums", fontWeight: 500
        }}>
          {score} / {max}
        </span>
      </div>
      <div style={{ height: 6, background: "#EFE7D6", borderRadius: 3, overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${pct}%`,
          background: earned ? "#2D5043" : "#C99452",
          transition: "width 0.5s ease"
        }} />
      </div>
    </div>
  );
}

export function Collapsible({ title, subtitle, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="a2-collapse">
      <button className="a2-collapse-head" onClick={() => setOpen(o => !o)} type="button">
        <span>
          {title}
          {subtitle && <span style={{ color: "#8A7B6A", fontWeight: 400 }}> · {subtitle}</span>}
        </span>
        <span className="a2-collapse-icon">{open ? "–" : "+"}</span>
      </button>
      {open && <div className="a2-collapse-body">{children}</div>}
    </div>
  );
}

export function ParaCheckCard({ state, paraNum }) {
  if (!state) return null;
  return (
    <div style={{
      padding: "12px 14px", marginBottom: 10, borderRadius: 8,
      background: "#EDF3FA", border: "1px solid #BCD3EC"
    }}>
      <div style={{
        fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em",
        color: "#2C5A87", fontWeight: 700, marginBottom: 6
      }}>
        🔎 Quick check for paragraph {paraNum} (not an attempt)
      </div>
      {state.loading && <div style={{ fontSize: 13, color: "#2C5A87" }}><span className="mit-spin blue" /> Reading your paragraph…</div>}
      {state.error && <div style={{ fontSize: 13, color: "#7A3818" }}>{state.error}</div>}
      {state.data && state.data.observations && (
        <div style={{ display: "grid", gap: 8 }}>
          {state.data.observations.map((o, i) => (
            <div key={i} style={{ fontSize: 13, color: "#1F2A36", lineHeight: 1.5 }}>
              <div>{o.what}</div>
              {o.hint && <div style={{ color: "#3A5266", fontStyle: "italic" }}>💡 {o.hint}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export const kickerStyle = {
  fontSize: 11,
  textTransform: "uppercase",
  letterSpacing: "0.07em",
  color: "#6B5D54",
  fontWeight: 700,
  margin: "14px 0 6px"
};

export const pageWrap = {
  minHeight: "100vh",
  background: "#FAF6ED",
  padding: "28px 20px 60px",
  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
  color: "#1F1B16"
};

export const welcomeH = {
  fontFamily: "'Fraunces', serif",
  fontSize: 21,
  fontWeight: 500,
  color: "#1F1B16",
  margin: "0 0 12px 0"
};
