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

// The points the student earned. Each block has its own label directly below it.
const SCORE_GROUPS = [
  { title: "Your four paragraphs", keys: ["p1", "p2", "p3", "p4"] },
  { title: "Your report as a whole", keys: ["references", "presentation", "language"] }
];

export function ScoreStrip({ scores }) {
  const sum = (keys, get) => keys.reduce((n, k) => n + get(k), 0);
  return SCORE_GROUPS.map(g => (
    <section key={g.title}>
      <div className="grouphead">
        <h3 className="title">{g.title}</h3>
        <span className="num">{sum(g.keys, k => scores[k])} of {sum(g.keys, k => CATEGORY[k].max)} points</span>
      </div>
      <ul className="strip score">
        {g.keys.map(k => {
          const c = CATEGORY[k];
          return (
            <li key={k} style={{ flexGrow: c.max, ...tone(c.color) }}>
              <div className="bar" aria-hidden="true"><i style={{ width: `${(scores[k] / c.max) * 100}%` }} /></div>
              <b>{scores[k]}<small> / {c.max}</small></b>
              <span>{c.label}</span>
            </li>
          );
        })}
      </ul>
    </section>
  ));
}

export function Pips({ score }) {
  return (
    <span className="pips" role="img" aria-label={`${score} out of 5`}>
      {[1, 2, 3, 4, 5].map(n => <i key={n} className={n <= score ? "on" : ""} />)}
      <b className="num">{score}/5</b>
    </span>
  );
}

// What works, what the grade needs, and what is only a suggestion, always in that order.
export function Strength({ text }) {
  return text ? <div className="fb good"><h4>What works</h4><p>{text}</p></div> : null;
}

export function Required({ items, title = "Required for your grade" }) {
  if (!items.length) return null;
  return (
    <div className="fb required">
      <h4>{title}</h4>
      <ul>{items.map((x, i) => <li key={i}>{x.label && <strong>{x.label}: </strong>}{x.what}{x.hint && <span className="hint">{x.hint}</span>}</li>)}</ul>
    </div>
  );
}

export function Stronger({ items }) {
  if (!items.length) return null;
  return (
    <div className="fb optional">
      <h4>To make it stronger <span>(optional, does not affect your grade)</span></h4>
      <ul>{items.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </div>
  );
}

const STATUS = { done: "Done", partly: "Not complete", missing: "Missing" };
export function Status({ value }) {
  return <span className={`status ${value}`}>{STATUS[value]}</span>;
}

export function CheckNote({ state, num }) {
  if (!state) return null;
  const d = state.data;
  return (
    <div className="check" aria-live="polite">
      <p><strong>Quick check of paragraph {num}.</strong> This does not count as an attempt.</p>
      {state.loading && <p><span className="spin" /> Reading your paragraph…</p>}
      {state.error && <p>{state.error}</p>}
      {d && (
        <>
          <Strength text={d.strength} />
          {d.required.length ? <Required items={d.required} /> : <div className="fb required"><h4>Required for your grade</h4><p>You have included everything this paragraph needs.</p></div>}
          <div className="fb required">
            <h4>Language check</h4>
            {d.language.length
              ? <ul>{d.language.map((x, i) => <li key={i}><strong>{x.type}: </strong>{x.hint}</li>)}</ul>
              : <p>No clear language errors found.</p>}
            <p className="muted small">Language is worth 15 points. You get your language mark when you submit the full report.</p>
          </div>
          <Stronger items={d.stronger} />
        </>
      )}
    </div>
  );
}
