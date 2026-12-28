import { useState, useRef, useEffect } from "react";
import "./styles.css";
import infographicImg from "./assets/infographic.jpg";
import useSessionLog from "./hooks/useSessionLog.js";
import { TEACHERS, TASK, PARAGRAPHS, GENERAL, CATEGORY, NEWS, RESEARCH, INFOGRAPHIC, CONNECTOR_GROUPS, PHRASES } from "./data.js";
import { gradeReport, checkParagraph, weakestLabel, PARA_KEYS } from "./grading.js";
import { countWords, countConnectors, countCitations } from "./lib.js";
import { PointsMap, ScoreStrip, Pips, Strength, Required, Stronger, Status, CheckNote } from "./ui.jsx";

const MODES = {
  practice: {
    name: "Practice mode", blurb: "Get hints while you write.",
    points: ["Check each paragraph as often as you like", "Language help and a citation guide", "Connector and citation counters"]
  },
  exam: {
    name: "Exam mode", blurb: "Write on your own, like in the exam.",
    points: ["Only the source documents and the outline", "No hints or spell check while you write", "Feedback after you submit"]
  }
};

const EMPTY = { p1: "", p2: "", p3: "", p4: "" };
const count = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

// ── REFERENCE PANEL ─────────────────────────────────────────────────────────
function TextSource({ source, showCitation }) {
  return (
    <>
      <div>
        <h3 className="title">{source.title}</h3>
        <p className="muted small" style={{ marginTop: 6 }}>{source.byline}</p>
        {source.url && <a className="small" href={source.url} target="_blank" rel="noopener noreferrer">Read the full article</a>}
      </div>
      {showCitation && <div className="cite"><strong>How to cite it.</strong> {source.citeRule}</div>}
      {source.groups.map(([h, pts]) => <div key={h}><h4>{h}</h4><ul>{pts.map(p => <li key={p}>{p}</li>)}</ul></div>)}
    </>
  );
}

function InfographicTab({ showCitation }) {
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    if (!zoom) return;
    const onKey = e => e.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);
  return (
    <>
      <div>
        <h3 className="title">{INFOGRAPHIC.title}</h3>
        <p className="muted small" style={{ marginTop: 6 }}>Click the picture to make it bigger.</p>
      </div>
      <button type="button" className="imgbtn" onClick={() => setZoom(true)} aria-label="Enlarge the infographic">
        <img src={infographicImg} alt="Infographic about obesity trends in Israel. All of its figures are listed below." />
      </button>
      {zoom && <button type="button" className="lightbox" onClick={() => setZoom(false)} aria-label="Close the large picture"><img src={infographicImg} alt="" /></button>}
      <div>
        <h4>The figures</h4>
        {showCitation && <div className="cite" style={{ marginBottom: 8 }}><strong>How to cite them.</strong> Use the reference number to find the source in the list below. Then cite its author and year. If the author is an organization, write its full name.</div>}
        <ul className="facts">
          {INFOGRAPHIC.points.map(p => <li key={p.text}><span>{p.text} <span className="muted">[Reference {p.n}]</span></span></li>)}
        </ul>
      </div>
      <div>
        <h4>References</h4>
        <ol style={{ fontSize: 13, overflowWrap: "anywhere" }}>{INFOGRAPHIC.references.map(r => <li key={r}>{r}</li>)}</ol>
      </div>
    </>
  );
}

function OutlineTab() {
  const block = (title, pts, color, items) => (
    <div key={title}>
      <h4 style={{ display: "flex", justifyContent: "space-between", color }}><span>{title}</span><span className="num">{pts} points</span></h4>
      <ul className="facts">{items.map(([t, n]) => <li key={t}><span>{t}</span><span className="num">{n}</span></li>)}</ul>
    </div>
  );
  return (
    <>
      <div>
        <h3 className="title">Your task</h3>
        <p style={{ marginTop: 8, fontSize: 15 }}>{TASK.brief} Use the news article, the research article and the infographic to write a four-paragraph report.</p>
      </div>
      {PARAGRAPHS.map(p => block(`${p.num}. ${p.title}`, p.pts, CATEGORY[p.key].color, p.elements.map(e => [e.label, 5])))}
      {block("The whole report", 25, undefined, GENERAL.map(g => [`${g.label}: ${g.note}`, g.max]))}
    </>
  );
}

function LanguageTab() {
  return (
    <>
      <h3 className="title">Language help</h3>
      <div>
        <h4>Connectors: use at least one in every paragraph</h4>
        <ul className="facts">{Object.entries(CONNECTOR_GROUPS).map(([fn, words]) => <li key={fn} style={{ display: "block" }}><strong>{fn}:</strong> {words.join(", ")}</li>)}</ul>
      </div>
      <div>
        <h4>Citing in APA</h4>
        <ul>
          <li>After the fact: put the author's surname and the year in brackets, with a comma between them. The full stop comes after the brackets.</li>
          <li>In the sentence: write the author's surname first, then only the year in brackets.</li>
          <li>Two authors: write both surnames, joined with &amp; inside brackets or "and" in the sentence.</li>
          <li>Three or more authors: write the first surname, then <strong>et al.</strong></li>
          <li>An organization: use its full name as the author.</li>
        </ul>
      </div>
      {PHRASES.map(([h, list]) => <div key={h}><h4>{h}</h4><ul>{list.map(p => <li key={p}>{p}</li>)}</ul></div>)}
    </>
  );
}

// ── FEEDBACK ────────────────────────────────────────────────────────────────
function nextStep(feedback) {
  const s = feedback.totalScore;
  if (s >= 90) return ["Excellent work. This is a strong report.", "You can stop here, or edit it and submit again."];
  if (s >= 70) return ["You are close. One more pass will help.", "Work through the required notes first, then submit again."];
  if (s >= 50) return [`Good progress. Start with this part: ${weakestLabel(feedback).replace(/^\d\. /, "")}.`, "Work through the required notes one by one, then submit again."];
  return ["Keep going. Open the Outline tab and try again.", "Make sure every item in the outline appears in your report."];
}

function Result({ feedback, attempt, best, innerRef }) {
  const general = feedback.issues.filter(i => !PARA_KEYS.includes(i.category));
  const [headline, body] = nextStep(feedback);
  return (
    <section ref={innerRef} className="sheet result" aria-label="Your feedback">
      <div className="scoreline">
        <div className="bigscore" aria-label={`Your score is ${feedback.totalScore} out of 100`}>{feedback.totalScore}</div>
        <div>
          <p className="muted">out of 100 on attempt {attempt}{attempt > 1 && `. Your best so far is ${best}.`}</p>
          <p className="title" style={{ marginTop: 6 }}>{feedback.encouragement}</p>
        </div>
      </div>
      <ScoreStrip scores={feedback.scores} />
      {feedback.voiceConcern && <div className="fb">{feedback.voiceConcern}</div>}
      {general.length > 0 && <div><h3 className="title" style={{ marginBottom: 10 }}>Notes on your report as a whole</h3>{["references", "presentation", "language"].map(k => <Required key={k} title={CATEGORY[k].label} items={general.filter(i => i.category === k)} />)}</div>}
      {feedback.sampleEssay && (
        <details>
          <summary>See one way to write this report</summary>
          {feedback.sampleEssay.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
          <p className="muted small">This is only one example. Your own ideas can be just as good.</p>
        </details>
      )}
      <div className="next"><h3>What to do next</h3><p className="title">{headline}</p><p>{body}</p></div>
    </section>
  );
}

// ── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [teacher, setTeacher] = useState("");
  const [stage, setStage] = useState("welcome"); // welcome | mode | work
  const [mode, setMode] = useState("");
  const [tab, setTab] = useState("outline");
  const [texts, setTexts] = useState(EMPTY);
  const [attempts, setAttempts] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [checks, setChecks] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const feedbackRef = useRef(null);
  const run = useRef(0); // ignores replies that arrive after the student changed mode

  const sessionLog = useSessionLog({ app: "a2-communications", maxScore: 100, firstName: firstName.trim(), surname: surname.trim(), teacher });
  const student = `${firstName.trim()} ${surname.trim()}`;
  const practice = mode === "practice";
  const best = attempts.reduce((m, s) => Math.max(m, s), 0);
  const hasText = PARA_KEYS.some(k => texts[k].trim());

  useEffect(() => { window.scrollTo(0, 0); }, [stage]);
  useEffect(() => {
    if (feedback && feedbackRef.current) feedbackRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [feedback]);

  const leaveToModes = () => {
    run.current += 1;
    sessionLog.end();
    setTexts(EMPTY); setAttempts([]); setFeedback(null); setChecks({}); setError(null);
    setLoading(false); setConfirmLeave(false); setMode(""); setTab("outline"); setStage("mode");
  };

  const handleCheck = async para => {
    const text = texts[para.key].trim();
    if (countWords(text) < 15) {
      setChecks(c => ({ ...c, [para.key]: { error: "Write a few more sentences first. Then I can give you a useful check." } }));
      return;
    }
    const id = run.current;
    setChecks(c => ({ ...c, [para.key]: { loading: true } }));
    let result;
    try { result = { data: await checkParagraph(para, text) }; }
    catch (e) { console.error(e); result = { error: "The check did not work this time. Please try again." }; }
    if (id === run.current) setChecks(c => ({ ...c, [para.key]: result }));
  };

  const handleSubmit = async () => {
    const t = Object.fromEntries(PARA_KEYS.map(k => [k, texts[k].trim()]));
    if (PARA_KEYS.reduce((n, k) => n + countWords(t[k]), 0) < 80) {
      setError("Your report is very short. Develop each paragraph a little more before you submit.");
      return;
    }
    const id = run.current;
    setLoading(true); setError(null);
    try {
      const f = await gradeReport(t, attempts.length + 1, mode);
      if (id !== run.current) return;
      sessionLog.recordAttempt(`${TASK.logTitle} (${mode})`, f.totalScore);
      setAttempts(a => [...a, f.totalScore]);
      setFeedback(f); setChecks({});
    } catch (e) {
      if (id !== run.current) return;
      setError("We could not grade your report this time. Your text is safe, and this did not count as an attempt. Please try again in a moment.");
    }
    setLoading(false);
  };

  if (stage === "welcome") {
    const ready = firstName.trim() && surname.trim() && teacher;
    return (
      <div className="page welcome">
        <h1 className="poster" aria-label="Campaign report writing tutor">Campaign<br />report</h1>
        <div style={{ display: "grid", gap: 40 }}>
          <div className="intro">
            <p style={{ fontSize: 18, lineHeight: 1.4 }}>Plan a public health campaign and practice the four-paragraph report from the Communications Advanced 2 exam.</p>
            <form className="signin" onSubmit={e => { e.preventDefault(); if (ready) setStage("mode"); }}>
              <label className="field"><span>First name</span><input id="fn" className="input" placeholder="Yuval" value={firstName} onChange={e => setFirstName(e.target.value)} /></label>
              <label className="field"><span>Surname</span><input id="sn" className="input" placeholder="Cohen" value={surname} onChange={e => setSurname(e.target.value)} /></label>
              <label className="field"><span>My teacher</span>
                <select id="tc" className="input" value={teacher} onChange={e => setTeacher(e.target.value)}>
                  <option value="">Choose</option>
                  {TEACHERS.map(t => <option key={t}>{t}</option>)}
                </select>
              </label>
              <button className="pill solid" disabled={!ready}>Start</button>
            </form>
          </div>
          <PointsMap />
        </div>
      </div>
    );
  }

  if (stage === "mode") {
    return (
      <div className="page" style={{ display: "grid", gap: 36 }}>
        <p className="muted">{student}, {teacher}'s class</p>
        <div className="intro">
          <h1 className="display">{TASK.topic}</h1>
          <p style={{ fontSize: 18 }}>{TASK.brief}</p>
        </div>
        <section>
          <h2 className="title" style={{ marginBottom: 14 }}>How do you want to work?</h2>
          <div className="modes">
            {Object.entries(MODES).map(([key, m]) => (
              <button key={key} type="button" className="mode" onClick={() => { setMode(key); setStage("work"); }}>
                <span className="display">{m.name}</span>
                <span>{m.blurb}</span>
                <ul>{m.points.map(p => <li key={p}>{p}</li>)}</ul>
              </button>
            ))}
          </div>
        </section>
        <PointsMap />
      </div>
    );
  }

  const tabs = [["outline", "Outline"], practice && ["language", "Language"], ["news", "News"], ["research", "Research"], ["info", "Infographic"]].filter(Boolean);

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <h1 className="title">Campaign report</h1>
          <p className="muted small">{student}, {teacher}'s class. {MODES[mode].name}.</p>
        </div>
        <button type="button" className="pill sm" onClick={() => (hasText ? setConfirmLeave(true) : leaveToModes())}>Change mode</button>
      </header>
      {confirmLeave && (
        <div role="alert" className="sheet" style={{ marginBottom: 16, padding: "16px 20px", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          <span>Changing mode clears your report. Copy your text first if you want to keep it.</span>
          <span style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" className="pill solid sm" onClick={() => setConfirmLeave(false)}>Keep writing</button>
            <button type="button" className="pill sm" onClick={leaveToModes}>Clear and change mode</button>
          </span>
        </div>
      )}
      <div className="panels">
        <aside className="sheet sources" aria-label="Source documents and outline">
          <div className="tabs">{tabs.map(([k, t]) => <button key={k} type="button" className="tab" aria-pressed={tab === k} onClick={() => setTab(k)}>{t}</button>)}</div>
          <div className="tabbody" key={tab}>
            {TASK.referenceFiles && <a className="pill sm docs" style={{ justifySelf: "start" }} href={TASK.referenceFiles.url} target="_blank" rel="noopener noreferrer">{TASK.referenceFiles.label}</a>}
            {tab === "news" && <TextSource source={NEWS} showCitation={practice} />}
            {tab === "research" && <TextSource source={RESEARCH} showCitation={practice} />}
            {tab === "info" && <InfographicTab showCitation={practice} />}
            {tab === "outline" && <OutlineTab />}
            {tab === "language" && <LanguageTab />}
          </div>
        </aside>

        <main className="main">
          {feedback && <Result innerRef={feedbackRef} feedback={feedback} attempt={attempts.length} best={best} />}
          {PARAGRAPHS.map(para => {
            const val = texts[para.key];
            const check = checks[para.key];
            return (
              <section key={para.key} className="sheet para" style={{ "--c": CATEGORY[para.key].color }}>
                <div className="numeral" aria-hidden="true">{para.num}</div>
                <div>
                  <div className="parahead">
                    <h2 className="title">{para.title}</h2>
                    <span className="num">{feedback ? `${feedback.scores[para.key]} / ${para.pts}` : `${para.pts} points`}</span>
                  </div>
                  <ul className="checklist">
                    {para.elements.map(e => <li key={e.key}><span>{e.label}</span>{check && check.data ? <Status value={check.data.items[e.key]} /> : feedback && <Pips score={feedback.elements[e.key]} />}</li>)}
                  </ul>
                  {feedback && !(check && check.data) && (
                    <div className="feedback">
                      <Strength text={feedback.strengths[para.key]} />
                      <Required items={feedback.issues.filter(i => i.category === para.key)} />
                      <Stronger items={feedback.stronger.filter(i => i.category === para.key).map(i => i.what)} />
                    </div>
                  )}
                  {practice && <CheckNote state={check} num={para.num} />}
                  <textarea
                    className="write" value={val} disabled={loading} spellCheck={practice} lang="en"
                    aria-label={`Paragraph ${para.num}: ${para.title}`} placeholder={`Write paragraph ${para.num} here…`}
                    onChange={e => { const v = e.target.value; setTexts(t => ({ ...t, [para.key]: v })); setError(null); }}
                  />
                  <div className="under">
                    <div className="counts">
                      <span>{count(countWords(val), "word")}</span>
                      {practice && <><span>{count(countConnectors(val), "connector")}</span><span>{count(countCitations(val), "citation")}</span></>}
                    </div>
                    {practice && <button type="button" className="pill sm" disabled={!val.trim() || loading || !!(check && check.loading)} onClick={() => handleCheck(para)}>{check && check.loading ? "Checking…" : "Check this paragraph"}</button>}
                  </div>
                </div>
              </section>
            );
          })}
          <section className="sheet submit">
            <button type="button" className="pill solid" disabled={loading || !PARA_KEYS.every(k => texts[k].trim())} onClick={handleSubmit}>
              {loading && <span className="spin" />}{loading ? "Grading your report…" : `Submit my report (attempt ${attempts.length + 1})`}
            </button>
            {!PARA_KEYS.every(k => texts[k].trim()) && <p className="muted small">Write all four paragraphs to submit.</p>}
            {error && <div role="alert" className="alert">{error}</div>}
          </section>
        </main>
      </div>
    </div>
  );
}
