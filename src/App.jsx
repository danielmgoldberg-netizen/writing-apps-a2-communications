import { useState, useRef, useEffect } from "react";
import "./styles.css";
import infographicImg from "./assets/infographic.jpg";
import useSessionLog from "./hooks/useSessionLog.js";
import { TEACHERS, TASK, PARAGRAPHS, GENERAL, CATEGORY, NEWS, RESEARCH, INFOGRAPHIC, CONNECTOR_GROUPS, PHRASES } from "./data.js";
import { gradeReport, checkParagraph, weakestLabel, PARA_KEYS } from "./grading.js";
import { countWords, countConnectors, countCitations } from "./lib.js";
import { ScoreRing, CategoryBar, Collapsible, ParaCheckCard, kickerStyle, pageWrap, welcomeH } from "./ui.jsx";

const MODES = {
  practice: {
    name: "Practice mode", icon: "💡",
    blurb: "Get hints while you write.",
    points: ["Check each paragraph as often as you like", "Language help and a citation guide", "Connector and citation counters"]
  },
  exam: {
    name: "Exam mode", icon: "📝",
    blurb: "Write on your own, like in the exam.",
    points: ["Only the source documents and the outline", "No hints or spell check while you write", "Feedback after you submit"]
  }
};

const EMPTY = { p1: "", p2: "", p3: "", p4: "" };
const serif = "'Fraunces', serif";
const card = { background: "#FFFFFF", border: "1px solid #E8E0D0", borderRadius: 14, padding: "22px 26px", marginBottom: 18 };
const label = { display: "block", fontSize: 12, fontWeight: 600, color: "#6B5D54", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 6 };
const small = { fontSize: 13, color: "#2A2520", lineHeight: 1.55 };
const tabHeading = { fontFamily: serif, fontSize: 20, fontWeight: 500, margin: "0 0 4px" };
const row = { ...small, padding: "6px 9px", background: "#FDFAF2", border: "1px solid #EDE3CE", borderRadius: 6 };

// ── REFERENCE PANEL ─────────────────────────────────────────────────────────
function TextSource({ source, showCitation }) {
  return (
    <div>
      <h3 style={tabHeading}>{source.title}</h3>
      <div style={{ fontSize: 12.5, color: "#6B5D54" }}>{source.byline}</div>
      {source.url && <a className="a2-link" style={{ fontSize: 12.5 }} href={source.url} target="_blank" rel="noopener noreferrer">Read the full article ↗</a>}
      {showCitation && <div style={{ ...row, marginTop: 10 }}>Cite it like this: <strong>{source.citation}</strong></div>}
      {source.groups.map(([h, pts]) => (
        <div key={h}>
          <div style={kickerStyle}>{h}</div>
          <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 6 }}>{pts.map(p => <li key={p} style={small}>{p}</li>)}</ul>
        </div>
      ))}
    </div>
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
    <div>
      <h3 style={tabHeading}>{INFOGRAPHIC.title}</h3>
      <div style={{ fontSize: 12.5, color: "#6B5D54", marginBottom: 8 }}>Click the picture to make it bigger.</div>
      <button type="button" className="a2-img-btn" onClick={() => setZoom(true)} aria-label="Enlarge the infographic">
        <img src={infographicImg} alt="Infographic about obesity trends in Israel. All of its figures are listed below." />
      </button>
      {zoom && <button type="button" className="a2-lightbox" onClick={() => setZoom(false)} aria-label="Close the large picture"><img src={infographicImg} alt="" /></button>}
      <div style={kickerStyle}>The figures{showCitation ? " and how to cite them" : ""}</div>
      <div style={{ display: "grid", gap: 6 }}>
        {INFOGRAPHIC.points.map(p => (
          <div key={p.text} style={row}>{p.text} {showCitation ? <strong>{p.citation}</strong> : <span style={{ color: "#6B5D54" }}>[Reference {p.n}]</span>}</div>
        ))}
      </div>
      <div style={kickerStyle}>References</div>
      <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 7 }}>
        {INFOGRAPHIC.references.map(r => <li key={r} style={{ fontSize: 12, color: "#2A2520", lineHeight: 1.5, overflowWrap: "anywhere" }}>{r}</li>)}
      </ol>
    </div>
  );
}

function OutlineTab() {
  const item = (text, pts) => (
    <div key={text} style={{ ...row, display: "flex", justifyContent: "space-between", gap: 10 }}>
      <span>{text}</span><span style={{ color: "#7A6B2A", fontWeight: 600 }}>{pts}</span>
    </div>
  );
  return (
    <div>
      <h3 style={tabHeading}>Your task</h3>
      <p style={{ ...small, margin: "0 0 14px" }}>{TASK.brief} Use the news article, the research article and the infographic to write a four-paragraph report.</p>
      {PARAGRAPHS.map(p => (
        <div key={p.key} style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 13.5, fontWeight: 700, marginBottom: 6 }}>
            <span>{p.num}. {p.title}</span><span style={{ color: "#2D5043", whiteSpace: "nowrap" }}>{p.pts} pts</span>
          </div>
          <div style={{ display: "grid", gap: 5 }}>{p.elements.map(e => item(e.label, 5))}</div>
        </div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, fontWeight: 700, marginBottom: 6 }}>
        <span>The whole report</span><span style={{ color: "#2D5043" }}>25 pts</span>
      </div>
      <div style={{ display: "grid", gap: 5 }}>{GENERAL.map(g => item(`${g.label}: ${g.note}`, g.max))}</div>
    </div>
  );
}

function LanguageTab() {
  return (
    <div>
      <h3 style={tabHeading}>Language help</h3>
      <div style={kickerStyle}>Connectors: use at least one in every paragraph</div>
      {Object.entries(CONNECTOR_GROUPS).map(([fn, words]) => (
        <div key={fn} style={{ ...small, marginBottom: 5 }}><strong style={{ color: "#2D5043" }}>{fn}:</strong> {words.join(", ")}</div>
      ))}
      <div style={kickerStyle}>Citing in APA</div>
      <div style={{ display: "grid", gap: 6 }}>
        <div style={row}>After the fact: author and year in brackets, before the full stop, like <strong>(Rose et al., 2023)</strong>.</div>
        <div style={row}>In the sentence: author first, then the year, like <strong>Rose et al. (2023) found that…</strong></div>
        <div style={row}>Three or more authors: use the first name and <strong>et al.</strong></div>
      </div>
      {PHRASES.map(([h, list]) => (
        <div key={h}>
          <div style={kickerStyle}>{h}</div>
          <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 4 }}>{list.map(p => <li key={p} style={small}>{p}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

// ── FEEDBACK ────────────────────────────────────────────────────────────────
function IssueCard({ issue }) {
  const c = CATEGORY[issue.category];
  return (
    <div style={{ padding: "11px 14px", background: "#FDFAF2", border: `1px solid ${c.color}55`, borderRadius: 8, marginBottom: 8 }}>
      <div style={{ fontSize: 12, color: c.color, fontWeight: 700, marginBottom: 4 }}>{c.emoji} {c.label}</div>
      <div style={{ fontSize: 14, lineHeight: 1.5 }}>{issue.what}</div>
      {issue.hint && <div style={{ fontSize: 13, color: "#5A4D43", lineHeight: 1.5, marginTop: 4 }}>💡 <strong>Hint:</strong> {issue.hint}</div>}
    </div>
  );
}

function nextStep(feedback) {
  const s = feedback.totalScore;
  if (s >= 90) return ["Excellent work. This is a strong report.", "You can stop here, or edit it and submit again."];
  if (s >= 70) return ["You are close. One more pass will help.", "Read the hints above each paragraph, edit your text and submit again."];
  if (s >= 50) return [`Good progress. Start with this part: ${weakestLabel(feedback)}.`, "Work through the hints one by one, then submit again."];
  return ["Keep going. Open the Outline tab and try again.", "Make sure every item in the outline appears in your report."];
}

function FeedbackSummary({ feedback, attempt, best, innerRef }) {
  const general = feedback.issues.filter(i => !PARA_KEYS.includes(i.category));
  const [headline, body] = nextStep(feedback);
  return (
    <section ref={innerRef} style={{ ...card, borderColor: "#D4C7A8", scrollMarginTop: 16 }} className="mit-fade-in" aria-label="Your feedback">
      <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap", marginBottom: 16 }}>
        <ScoreRing score={feedback.totalScore} />
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontFamily: serif, fontSize: 17, fontWeight: 500, lineHeight: 1.45 }}>{feedback.encouragement}</div>
          <div style={{ fontSize: 12.5, color: "#6B5D54", marginTop: 4 }}>Attempt {attempt}. Best so far: {best}/100.</div>
        </div>
      </div>
      {Object.entries(CATEGORY).map(([k, c]) => <CategoryBar key={k} label={c.label} score={feedback.scores[k]} max={c.max} />)}
      {feedback.voiceConcern && (
        <div style={{ ...small, padding: "12px 14px", background: "#FBF1E5", border: "1px solid #E8C9A8", borderRadius: 10, margin: "14px 0" }}>🗣️ {feedback.voiceConcern}</div>
      )}
      {general.length > 0 && (
        <div style={{ margin: "16px 0 14px" }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Notes on the whole report</div>
          {general.map((i, n) => <IssueCard key={n} issue={i} />)}
        </div>
      )}
      {feedback.sampleEssay && (
        <div style={{ marginBottom: 14 }}>
          <Collapsible title="✨ See one way to write this report">
            {feedback.sampleEssay.split(/\n\s*\n/).map((p, i) => <p key={i} style={{ fontSize: 13.5, lineHeight: 1.65, margin: "0 0 10px" }}>{p}</p>)}
            <div style={{ fontSize: 12, color: "#5A4D43" }}>This is only one example. Your own ideas can be just as good.</div>
          </Collapsible>
        </div>
      )}
      <div style={{ padding: "13px 15px", background: "#F4EEDC", border: "1px solid #D4C7A8", borderRadius: 10 }}>
        <div style={{ fontFamily: serif, fontSize: 16, fontWeight: 500, marginBottom: 4 }}>{headline}</div>
        <div style={{ fontSize: 13, color: "#5A4D43", lineHeight: 1.55 }}>{body}</div>
      </div>
    </section>
  );
}

function Checklist({ para, elements }) {
  return (
    <ul style={{ listStyle: "none", margin: "10px 0 12px", padding: 0, display: "grid", gap: 5 }}>
      {para.elements.map(e => {
        const s = elements ? elements[e.key] : null;
        return (
          <li key={e.key} style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 13, color: "#5A4D43", lineHeight: 1.45 }}>
            <span>{s === null ? "•" : s === 5 ? "✅" : "🔸"} {e.label}</span>
            {s !== null && <strong style={{ color: s === 5 ? "#2D5043" : "#8A4B20", whiteSpace: "nowrap" }}>{s}/5</strong>}
          </li>
        );
      })}
    </ul>
  );
}

function Header({ compact, student, teacher, onChangeMode, mode }) {
  return (
    <header style={{ marginBottom: 18, paddingLeft: 4, display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      <div>
        <h1 style={{ fontFamily: serif, fontSize: compact ? 22 : 30, fontWeight: 500, margin: 0, letterSpacing: "-0.02em" }}>Communications: Campaign Report Writing Tutor</h1>
        {student
          ? <div style={{ fontSize: 13, color: "#6B5D54", marginTop: 4 }}>👤 {student} · Teacher: {teacher}{mode && <> · {MODES[mode].icon} {MODES[mode].name}</>}</div>
          : <p style={{ fontSize: 14.5, color: "#6B5D54", margin: "6px 0 0", lineHeight: 1.5, maxWidth: 620 }}>Advanced 2 Communications. Plan a public health campaign and practice the four-paragraph report from the exam.</p>}
      </div>
      {onChangeMode && <button type="button" className="mit-btn mit-btn-secondary mit-btn-sm" onClick={onChangeMode}>Change mode</button>}
    </header>
  );
}

// ── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [teacher, setTeacher] = useState("");
  const [stage, setStage] = useState("welcome"); // welcome | mode | work
  const [mode, setMode] = useState("");
  const [tab, setTab] = useState("news");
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
    setLoading(false); setConfirmLeave(false); setMode(""); setTab("news"); setStage("mode");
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
      <div style={pageWrap}><div style={{ maxWidth: 720, margin: "0 auto" }}>
        <Header />
        <form style={card} className="mit-fade-in" onSubmit={e => { e.preventDefault(); if (ready) setStage("mode"); }}>
          <h2 style={welcomeH}>👋 Welcome! Please introduce yourself.</h2>
          <div style={{ display: "flex", gap: 12, marginBottom: 14, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 160 }}><label style={label} htmlFor="fn">First name</label><input id="fn" className="mit-input" placeholder="e.g. Yuval" value={firstName} onChange={e => setFirstName(e.target.value)} /></div>
            <div style={{ flex: 1, minWidth: 160 }}><label style={label} htmlFor="sn">Surname</label><input id="sn" className="mit-input" placeholder="e.g. Cohen" value={surname} onChange={e => setSurname(e.target.value)} /></div>
          </div>
          <label style={label} htmlFor="tc">My teacher is</label>
          <select id="tc" className="mit-select" style={{ marginBottom: 20 }} value={teacher} onChange={e => setTeacher(e.target.value)}>
            <option value="">Select your teacher…</option>
            {TEACHERS.map(t => <option key={t}>{t}</option>)}
          </select>
          <div style={{ textAlign: "right" }}><button className="mit-btn mit-btn-primary" disabled={!ready}>Start ➜</button></div>
        </form>
      </div></div>
    );
  }

  if (stage === "mode") {
    return (
      <div style={pageWrap}><div style={{ maxWidth: 780, margin: "0 auto" }}>
        <Header student={student} teacher={teacher} />
        <section style={card} className="mit-fade-in">
          <h2 style={welcomeH}>Your task: {TASK.topic}</h2>
          <p style={{ fontSize: 14, color: "#5A4D43", lineHeight: 1.6, margin: "0 0 18px" }}>{TASK.brief}</p>
          <h2 style={welcomeH}>How do you want to work?</h2>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {Object.entries(MODES).map(([key, m]) => (
              <button key={key} type="button" className="a2-scard" onClick={() => { setMode(key); setStage("work"); }}>
                <span style={{ display: "block", fontFamily: serif, fontSize: 19, fontWeight: 500 }}>{m.icon} {m.name}</span>
                <span style={{ display: "block", fontSize: 14, color: "#5A4D43", margin: "4px 0 10px" }}>{m.blurb}</span>
                {m.points.map(p => <span key={p} style={{ display: "block", fontSize: 13, color: "#5A4D43", lineHeight: 1.6 }}>• {p}</span>)}
              </button>
            ))}
          </div>
        </section>
      </div></div>
    );
  }

  const tabs = [["news", "📰 News"], ["research", "🔬 Research"], ["info", "📊 Infographic"], ["outline", "📝 Outline"]];
  if (practice) tabs.push(["language", "🔤 Language"]);

  return (
    <div style={pageWrap}><div style={{ maxWidth: 1220, margin: "0 auto" }}>
      <Header compact student={student} teacher={teacher} mode={mode} onChangeMode={() => (hasText ? setConfirmLeave(true) : leaveToModes())} />
      {confirmLeave && (
        <div role="alert" style={{ ...card, padding: "14px 18px", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", borderColor: "#E0B8A0" }}>
          <span style={{ fontSize: 14 }}>Changing mode clears your report. Copy your text first if you want to keep it.</span>
          <span style={{ display: "flex", gap: 8 }}>
            <button type="button" className="mit-btn mit-btn-primary mit-btn-sm" onClick={() => setConfirmLeave(false)}>Keep writing</button>
            <button type="button" className="mit-btn mit-btn-secondary mit-btn-sm" onClick={leaveToModes}>Clear and change mode</button>
          </span>
        </div>
      )}
      <div className="a2-panels">
        <aside className="a2-left" aria-label="Source documents and outline">
          <div className="a2-tabbar" style={{ borderRadius: "14px 14px 0 0" }}>
            {tabs.map(([k, t]) => <button key={k} type="button" aria-pressed={tab === k} className={`a2-tab${tab === k ? " active" : ""}`} onClick={() => setTab(k)}>{t}</button>)}
          </div>
          <div className="a2-tabpanel">
            {TASK.referenceFiles && <a className="mit-btn mit-btn-primary mit-btn-sm" style={{ display: "inline-block", textDecoration: "none", marginBottom: 14 }} href={TASK.referenceFiles.url} target="_blank" rel="noopener noreferrer">📁 {TASK.referenceFiles.label} ↗</a>}
            {tab === "news" && <TextSource source={NEWS} showCitation={practice} />}
            {tab === "research" && <TextSource source={RESEARCH} showCitation={practice} />}
            {tab === "info" && <InfographicTab showCitation={practice} />}
            {tab === "outline" && <OutlineTab />}
            {tab === "language" && <LanguageTab />}
          </div>
        </aside>

        <main className="a2-right">
          {feedback && <FeedbackSummary innerRef={feedbackRef} feedback={feedback} attempt={attempts.length} best={best} />}
          {PARAGRAPHS.map(para => {
            const val = texts[para.key];
            const wc = countWords(val), conn = countConnectors(val), cites = countCitations(val);
            const check = checks[para.key];
            return (
              <section key={para.key} style={card}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 6 }}>
                  <h2 style={{ fontFamily: serif, fontSize: 18, fontWeight: 500, margin: 0 }}>{para.num}. {para.title}</h2>
                  <span style={{ fontSize: 13, color: "#6B5D54", fontWeight: 600 }}>{feedback ? `${feedback.scores[para.key]}/${para.pts}` : `${para.pts} pts`}</span>
                </div>
                <Checklist para={para} elements={feedback && feedback.elements} />
                {feedback && feedback.issues.filter(i => i.category === para.key).map((i, n) => <IssueCard key={n} issue={i} />)}
                {practice && <ParaCheckCard state={check} paraNum={para.num} />}
                <textarea
                  className="mit-textarea" style={{ minHeight: 170 }} value={val} disabled={loading} spellCheck={practice} lang="en"
                  aria-label={`Paragraph ${para.num}: ${para.title}`} placeholder={`Write paragraph ${para.num} here…`}
                  onChange={e => { const v = e.target.value; setTexts(t => ({ ...t, [para.key]: v })); setError(null); }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <span className="a2-badge">{wc} word{wc === 1 ? "" : "s"}</span>
                    {practice && <><span className="a2-badge">🔗 {conn} connector{conn === 1 ? "" : "s"}</span><span className="a2-badge">📚 {cites} citation{cites === 1 ? "" : "s"}</span></>}
                  </div>
                  {practice && <button type="button" className="mit-btn mit-btn-secondary mit-btn-sm" disabled={!val.trim() || loading || (check && check.loading)} onClick={() => handleCheck(para)}>{check && check.loading ? "Checking…" : "Check this paragraph"}</button>}
                </div>
              </section>
            );
          })}
          <section style={{ ...card, textAlign: "center" }}>
            <button type="button" className="mit-btn mit-btn-primary" style={{ fontSize: 16, padding: "14px 32px" }} disabled={loading || !PARA_KEYS.every(k => texts[k].trim())} onClick={handleSubmit}>
              {loading && <span className="mit-spin" />}{loading ? "Grading your report…" : `Submit my report (attempt ${attempts.length + 1})`}
            </button>
            <div style={{ fontSize: 12.5, color: "#6B5D54", marginTop: 8 }}>Write all four paragraphs to submit.</div>
            {error && <div role="alert" style={{ marginTop: 12, padding: "10px 14px", background: "#F8E5DC", border: "1px solid #E0B8A0", borderRadius: 8, fontSize: 13.5, color: "#7A3818", textAlign: "left" }}>{error}</div>}
          </section>
        </main>
      </div>
    </div></div>
  );
}
