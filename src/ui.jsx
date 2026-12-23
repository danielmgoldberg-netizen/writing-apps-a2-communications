import { CATEGORY, PARAGRAPHS } from "./data.js";

const tone = color => ({ "--c": color });

// The exam's 100 points drawn to scale: a map of the report on the first screens.
export function PointsMap() {
  return (
    <div className="strip map" aria-label="How the 100 points are divided">
      {PARAGRAPHS.map(p => (
        <div key={p.key} style={{ flex: p.pts, background: CATEGORY[p.key].color }}><span>{p.title}</span><b>{p.pts}<small>points</small></b></div>
      ))}
      <div style={{ flex: 25, background: "#000" }}><span>References, presentation and language</span><b>25<small>points</small></b></div>
    </div>
  );
}

// The same strip, filled with the points the student earned.
export function ScoreStrip({ scores }) {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div className="strip score" aria-hidden="true">
        {Object.entries(CATEGORY).map(([k, c]) => (
          <div key={k} style={{ flex: c.max, ...tone(c.color) }}><i style={{ width: `${(scores[k] / c.max) * 100}%` }} /></div>
        ))}
      </div>
      <ul className="legend">
        {Object.entries(CATEGORY).map(([k, c]) => <li key={k} style={tone(c.color)}><span>{c.label}</span><b>{scores[k]} / {c.max}</b></li>)}
      </ul>
    </div>
  );
}

export function Pips({ score }) {
  return (
    <span className="pips" role="img" aria-label={`${score} out of 5`}>
      {[1, 2, 3, 4, 5].map(n => <i key={n} className={n <= score ? "on" : ""} />)}
      <b className="num">{score}/5</b>
    </span>
  );
}

export function Note({ issue, showLabel }) {
  const c = CATEGORY[issue.category];
  return (
    <div className="note" style={tone(c.color)}>
      {showLabel && <strong style={{ color: c.color }}>{c.label}</strong>}
      <span>{issue.what}</span>
      {issue.hint && <span className="muted"><strong>Hint:</strong> {issue.hint}</span>}
    </div>
  );
}

export function CheckNote({ state, num }) {
  if (!state) return null;
  return (
    <div className="note tight" style={{ gap: 10 }} aria-live="polite">
      <strong>Quick check of paragraph {num}. This does not count as an attempt.</strong>
      {state.loading && <span><span className="spin" /> Reading your paragraph…</span>}
      {state.error && <span>{state.error}</span>}
      {state.data && state.data.observations.map((o, i) => (
        <span key={i}>{o.what}{o.hint && <span className="muted"><br /><strong>Hint:</strong> {o.hint}</span>}</span>
      ))}
    </div>
  );
}
