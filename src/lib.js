import { ALL_CONNECTORS } from "./data.js";

export function countWords(s) {
  const m = (s || "").trim().match(/\S+/g);
  return m ? m.length : 0;
}

export function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function countConnectors(text) {
  const t = (text || "").toLowerCase();
  let n = 0;
  for (const c of ALL_CONNECTORS) {
    const re = new RegExp(`(^|[^a-z])${escapeRegex(c)}([^a-z]|$)`, "g");
    const m = t.match(re);
    if (m) n += m.length;
  }
  return n;
}

export function countCitations(text) {
  const m = (text || "").match(/\([^()]*\b(?:\d{4}|n\.d\.)\b[^()]*\)/g);
  return m ? m.length : 0;
}

export function ensureEndPunct(text) {
  if (!text || typeof text !== "string") return text;
  const trimmed = text.trim();
  if (!trimmed) return trimmed;
  const last = trimmed.slice(-1);
  if (last === "." || last === "!" || last === "?") return trimmed;
  return trimmed + ".";
}

export function extractJson(rawResp) {
  const cleaned = String(rawResp).replace(/```json/gi, "").replace(/```/g, "").trim();
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  const jsonStr =
    firstBrace >= 0 && lastBrace > firstBrace ? cleaned.slice(firstBrace, lastBrace + 1) : cleaned;
  try {
    return JSON.parse(jsonStr);
  } catch (e) {
    // The response was cut off (e.g. the model hit its token limit) before the
    // JSON closed, which strands the later parts of the feedback — the
    // conclusion issues in particular, since they come after the introduction
    // and main-body ones. Salvage every complete piece we did receive.
    const salvaged = salvageFeedbackJson(cleaned.slice(firstBrace < 0 ? 0 : firstBrace));
    if (salvaged) return salvaged;
    throw e;
  }
}

export function salvageFeedbackJson(body) {
  const scoresMatch = body.match(/"scores"\s*:\s*(\{[^{}]*\})/);
  if (!scoresMatch) return null;
  let scores;
  try { scores = JSON.parse(scoresMatch[1]); } catch (e) { return null; }

  const strField = (name) => {
    const m = body.match(new RegExp(`"${name}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`));
    try { return m ? JSON.parse(`"${m[1]}"`) : undefined; } catch (e) { return undefined; }
  };
  const numField = (name) => {
    const m = body.match(new RegExp(`"${name}"\\s*:\\s*(-?\\d+(?:\\.\\d+)?)`));
    return m ? Number(m[1]) : undefined;
  };

  const issues = [];
  const issuesStart = body.indexOf('"issues"');
  const arrStart = issuesStart >= 0 ? body.indexOf("[", issuesStart) : -1;
  if (arrStart >= 0) {
    let depth = 0, objStart = -1, inStr = false, esc = false;
    for (let i = arrStart + 1; i < body.length; i++) {
      const ch = body[i];
      if (inStr) {
        if (esc) esc = false;
        else if (ch === "\\") esc = true;
        else if (ch === '"') inStr = false;
        continue;
      }
      if (ch === '"') { inStr = true; }
      else if (ch === "{") { if (depth === 0) objStart = i; depth++; }
      else if (ch === "}") {
        depth--;
        if (depth === 0 && objStart >= 0) {
          try { issues.push(JSON.parse(body.slice(objStart, i + 1))); } catch (e) { /* skip partial */ }
          objStart = -1;
        }
      } else if (ch === "]" && depth === 0) {
        break;
      }
    }
  }

  return {
    scores,
    totalScore: numField("totalScore"),
    encouragement: strField("encouragement"),
    voiceConcern: /"voiceConcern"\s*:\s*null/.test(body) ? null : (strField("voiceConcern") ?? null),
    issues,
    sampleEssay: null
  };
}
