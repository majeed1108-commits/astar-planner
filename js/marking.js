/* =======================================================================
   MARKING: first answer first, then an honest mark (v6.43).

   Why: marks the student gives themselves decide every review, prediction and
   "next lesson". A saved backup showed a blank-minded "i dont know" scored full
   marks, and correct ionic equations scored 0. So for every written question:
   1. The first answer is locked before the mark scheme opens. What you add
      afterwards is kept as a correction, separately.
   2. An empty answer or "I don't know" scores 0 by itself. It isn't a telling
      off: you get the mark scheme to learn from, and it comes back.
   3. For each mark you claim, you tap the words in your answer that earned it.
   4. The app then checks the numbers, equations and key terms, and points out
      marks that look too generous or too harsh. You decide, but a mark kept
      against the check doesn't count as proof that you know it.
   This is for written questions only: blanks and multiple choice are quick.

   state.tries = { "pointId#q@time": { d, a: first answer, s: where, got?, max?,
     ev?: { markIndex: "the words you tapped" }, u?: 1 if marks were kept against
     the check, fix?: your corrected answer } }
   An open try (no `got`) means the answer is locked but not marked yet.
   ======================================================================= */
const TRIES = { max: 1200, text: 1500, unseenDays: 56 };

/* ---------- Is there an answer at all? ---------- */
const NO_ANSWER = new RegExp("^(?:idk|dunno|dno|no idea|no clue|not sure|unsure|nothing|none|pass|skip|n ?a|help|no answer|blank"
  + "|(?:sorry )?(?:i|ive|i have)\\s+(?:(?:really|honestly|just|literally) )*(?:dont|do not|cant|cannot|havent|have not|have no|didnt|did not|not)\\s+(?:(?:really|even|got) )*(?:know|remember|do|understand|get|answer|think|learnt?|learned|revised?|study|studied|idea|clue|sure)\\b.*"
  + "|(?:dont|do not) (?:really )?(?:know|remember|understand)\\b.*|(?:i |ive |i have )?(?:forgot|forgotten|forget)\\b.*)$");
function isNoAnswer(text) {
  const t = String(text || "").toLowerCase().replace(/[’']/g, "").replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
  if (!t) return !/[→=+−-]\s*\S/.test(String(text || ""));
  if (/^\p{L}$/u.test(t) && !/^[a-d]$/.test(t)) return true;   // "g", "x": a slip or a skip, not an answer
  return t.length <= 70 && NO_ANSWER.test(t) && !/\b(but|because|so|maybe|think it|i think)\b/.test(t);
}

/* ---------- Reading an answer: numbers, equations and key terms ---------- */
const SUPDIG = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-", "⁺": "+" };
function plainText(s) {
  return String(s || "").replace(/\\\(|\\\)/g, " ").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => SUPDIG[c])
    .replace(/⁻/g, "-").replace(/⁺/g, "+").normalize("NFKC").replace(/[−–—]/g, "-").replace(/[×✕]/g, "x").toLowerCase();
}
// Every number in the text, reading 1.2 × 10²⁴, 1.2e24, 1.2x10^24 and 6,020 as single numbers.
function numbersIn(text) {
  const t = String(text || "").replace(/[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => "^" + [...m].map(c => SUPDIG[c]).join("")).normalize("NFKC").replace(/[−–—]/g, "-").replace(/(\d),(\d{3})(?!\d)/g, "$1$2");
  const out = [];
  for (const m of t.matchAll(/(?<![\p{L}\d.])(\d+(?:\.\d+)?|\.\d+)(?:\s*(?:[x×*]\s*10\s*\^?\s*\(?\s*(-?\+?\d+)\)?|e(-?\+?\d+)))?/giu)) {
    const e = m[2] ?? m[3];
    out.push(Number(m[1]) * (e !== undefined ? Math.pow(10, Number(e)) : 1));
  }
  return out;
}
const sameNumber = (a, b) => a === b || Math.abs(a - b) <= 0.015 * Math.max(Math.abs(a), Math.abs(b));
// An equation with the spaces, arrow style and state symbols taken out, so ways of typing it compare equal.
const squashEq = (s) => plainText(s).replace(/<?[-=]+>|→|⇌|⟶|<=>/g, ">").replace(/\((aq|s|l|g)\)/g, "").replace(/\^|\s|[()\[\]{}]/g, "");
const STOP_WORDS = new Set("the and that this with from into than then them they their there these those which when where what will would could should have has had been being because therefore also only each both other such more less most very same about between under over after before during while does doing done make makes made give gives given uses used using can cannot not are was were its for but any all one two three four five six some many much award allow accept marks mark point answer example correct correctly either reference idea stated states state shown show".split(" "));
// Word roots: "diffuses", "diffusion" and "diffusing" count as the same term.
const wordRoot = (w) => w.length <= 5 ? w.replace(/s$/, "") : w.slice(0, Math.max(5, Math.ceil(w.length * 0.62)));
/* The same thing under another name, so an answer in everyday words still counts: short forms (CO2, Hb) and
   plain phrases ("lets go of more O2", "holds on less tightly"). Used on the answer and the mark scheme alike. */
const SAME_NAMES = [[/\bcarbon dioxide\b|\bco2\b/g, "carbondioxide"], [/\boxygen gas\b|\bo2\b/g, "oxygen"], [/\bh2o\b/g, "water"],
  [/\b(?:oxy)?hemoglobin\b|\bhb\b/g, "haemoglobin"], [/sulph/g, "sulf"],
  [/\b(?:lets?|letting) go(?: of)?\b|\b(?:gives?|giving) up\b|\bdrops? off\b/g, "unloads releases"],
  [/\b(?:holds?|holding) on(?: to)?\b|\b(?:holds?|binds?|sticks?)(?= (?:\S+ ){0,3}(?:less|more) (?:tightly|strongly|easily|well)\b)/g, "$& affinity"],
  [/\bexercising\b/g, "$& respiring"], [/\bbreak(?:s|ing)? down\b|\bsplits?\b/g, "$& hydrolyses"], [/\bspeeds? up\b/g, "$& increases rate"], [/\bslows? down\b/g, "$& decreases rate"]];
const sameNames = (plain) => SAME_NAMES.reduce((t, [a, b]) => t.replace(a, b), plain);
function termsIn(s) {
  return [...new Set(sameNames(plainText(s)).replace(/\([^)]*\)/g, " ").split(/[^\p{L}\p{N}+δα-ω]+/u).filter(w => w.length >= 4 && !/^\d/.test(w) && !STOP_WORDS.has(w)).map(wordRoot))];
}
const hasTerm = (root, roots) => roots.some(r => r === root || (root.length >= 5 && r.length >= 5 && (r.startsWith(root.slice(0, 5)) || root.startsWith(r.slice(0, 5)))));
/* How well one mark-scheme point shows up in an answer: { there, missing }. Both false means the
   app can't tell, so it says nothing. */
function pointFound(ms, answer) {
  const line = String(ms), eqs = line.match(/[^.;:]*(?:→|⇌)[^.;:]*/);
  const ans = squashEq(answer);
  if (eqs) {
    const want = squashEq(eqs[0]), sides = want.split(">");
    if (ans.includes(want)) return { there: true, missing: false };
    if (sides.length === 2 && sides.every(x => x.length > 1 && ans.includes(x))) return { there: true, missing: false };
    return { there: false, missing: !ans.includes(">") && !sides.some(x => x.length > 1 && ans.includes(x)) };
  }
  // A calculation line: the value after the last equals sign is what has to be there.
  const calc = /=\s*[^=]*$/.exec(line)?.[0], vals = calc ? numbersIn(calc) : [];
  if (calc && vals.length) { const nums = numbersIn(answer), hit = nums.some(n => sameNumber(n, vals[0])); return { there: hit, missing: !hit, num: true }; }
  const words = termsIn(answer);
  // "a / b" and "a or b": either version is enough.
  const ways = line.split(/\s\/\s|\bOR\b|\bor\b|;/).map(termsIn).filter(w => w.length);
  if (!ways.length) return { there: false, missing: false };
  if (reversedPoint(line, answer)) return { there: false, missing: false, rev: true };
  const whole = termsIn(line), share = (w) => w.filter(r => hasTerm(r, words)).length / w.length;
  const best = Math.max(share(whole), ...ways.filter(w => w.length >= 2).map(share)), any = whole.some(r => hasTerm(r, words));
  return { there: best >= 0.67 && whole.length >= 2, missing: !any || (best < 0.2 && whole.length >= 4) };
}

/* The science the wrong way round: "affinity rises" where the mark scheme says it falls shares every key
   term, so words alone would credit it. Each term takes the direction word nearest to it (within 4 words, same
   clause); the line is reversed if more shared terms point the opposite way than the same way. */
const UP_WORD = /^(?:increas|ris(?:e|es|ing|en)$|rose$|high(?:er|est)?$|more$|greater|gain|faster$|stronger$|larger$|bigger$|longer$|thicker$|rais|speeds?$)/, DOWN_WORD = /^(?:decreas|fall(?:s|ing|en)?$|fell$|low(?:er|est|ers|ered|ering)?$|less$|fewer$|reduc|drop|lose|loses$|lost$|slower$|weaker$|smaller$|shorter$|thinner$|declin)/;
function directionsIn(text) {
  const out = {};
  for (const clause of sameNames(plainText(text)).split(/[.;,\n/]|\b(?:so|because|and|which|therefore|but|while|whereas)\b/)) {
    const ws = clause.split(/[^\p{L}\p{N}+δ]+/u).filter(Boolean), dir = ws.map((w, i) => (UP_WORD.test(w) ? 1 : DOWN_WORD.test(w) ? -1 : 0) * (/^(?:not|no|never|doesnt|dont|isnt|cannot|without)$/.test(ws[i - 1] || "") ? NaN : 1));
    if (dir.some(Number.isNaN)) continue;
    ws.forEach((w, i) => {
      if (dir[i] || w.length < 2 || STOP_WORDS.has(w)) return;
      const near = dir.map((d, k) => [d, Math.abs(k - i)]).filter(([d, n]) => d && n <= 4).sort((a, b) => a[1] - b[1]);
      if (!near.length || (near[1] && near[1][1] === near[0][1] && near[1][0] !== near[0][0])) return;
      const r = wordRoot(w); out[r] = out[r] === undefined || out[r] === near[0][0] ? near[0][0] : 0;
    });
  }
  return out;
}
function reversedPoint(ms, answer) {
  const a = directionsIn(ms), b = directionsIn(answer); let same = 0, opp = 0;
  for (const k of Object.keys(a)) if (a[k] && b[k]) a[k] === b[k] ? same++ : opp++;
  return opp > same;
}

/* ---------- The saved first answers ---------- */
const triesOf = (qid) => Object.keys(state.tries || {}).filter(k => k.slice(0, k.lastIndexOf("@")) === qid).sort((a, b) => state.tries[a].at - state.tries[b].at);
const openTryKey = (qid) => triesOf(qid).filter(k => state.tries[k].got === undefined).pop() || null;
function lockTry(qid, text, where) {
  const t = (state.tries ||= {}), at = Date.now(), key = `${qid}@${at}`;
  const help = typeof helpOpen === "function" && !["mock", "place", "timed"].includes(where) ? helpOpen(qid) : 0;
  t[key] = { at, d: todayStr(), a: String(text || "").slice(0, TRIES.text), s: where, v: ATTEMPT_V, ...(help ? { h: help } : {}) };
  if (state.helpOpen?.[qid]) delete state.helpOpen[qid];
  trimTries(state);
  return key;
}
// Keep the newest; when full, answers that lost no marks go first (the others are what Before and after needs).
function trimTries(s) {
  const t = s.tries, keys = Object.keys(t || {});
  if (keys.length <= TRIES.max) return;
  const full = (k) => t[k].got !== undefined && t[k].got === t[k].max ? 0 : 1;
  keys.sort((a, b) => full(a) - full(b) || (t[a].at || 0) - (t[b].at || 0)).slice(0, keys.length - TRIES.max).forEach(k => delete t[k]);
}
// New to you: not answered before, or not for 8 weeks. Only these can prove you'd manage it in the exam.
function unseenQuestion(id, q, day = todayStr()) {
  const since = addDays(day, -TRIES.unseenDays), qid = `${id}#${q}`;
  if ((state.history[id] || []).some(e => String(e.q) === String(q) && e.d > since)) return false;
  if (Object.entries(state.tries || {}).some(([k, t]) => t.got !== undefined && t.d > since && k.startsWith(qid + "@"))) return false;
  return true;
}

/* ---------- The mark box ----------
   markBox[key] = { qid, q, text, cl: { mark: [word numbers] | "paper" }, act, pick, flags, seen, tryKey, done } */
const markBox = {};
const wordsOf = (text) => String(text || "").split(/(\s+)/).filter(w => w.trim());
const pickedMarks = (b) => Object.keys(b.cl).filter(i => b.cl[i] === "paper" || b.cl[i].length).map(Number);
const byLevels = (q) => !!q.levels;
function boxMark(b) {
  const n = pickedMarks(b).length;
  if (!byLevels(b.q)) return Math.min(b.q.marks, n);
  return b.pick === null || b.pick === undefined ? Math.min(b.q.marks, n) : Math.min(b.pick, levelMax(b));
}
// Level-marked answers: the points made set the ceiling (physics adds up to 2 for structure).
const levelMax = (b) => { const n = pickedMarks(b).length; return n ? Math.min(b.q.marks, n + (b.q.levels === "physics" ? 2 : 1)) : 0; };
function startMarkBox(key, { qid, q, text, tryKey = null, done, credited = null }) {
  const cur = markBox[key];
  if (cur && cur.qid === qid && cur.text === text) { cur.done = done; return cur; }
  const b = markBox[key] = { qid, q, text, cl: {}, act: null, pick: null, flags: null, kept: {}, tryKey, done };
  // The mark scheme opens now, after the answer was locked.
  const t = tryKey && state.tries?.[tryKey]; if (t && !t.rev) t.rev = Date.now();
  if (credited) creditMarks(key, credited);
  return b;
}
// Marks suggested by the AI examiner: claimed, with the app's own best guess at the words.
function creditMarks(key, list) {
  const b = markBox[key]; if (!b) return;
  b.cl = {}; b.flags = null;
  list.forEach(i => creditOne(b, i));
}
/* Is the answer about this question at all? Two ideas from the mark scheme that the question doesn't mention, or
   three in all. Then a mark the app can't match is "can't tell" (your own words may be right), not "not there". */
function onTopic(q, text) {
  const words = termsIn(text), asked = termsIn(q.q), hits = [...new Set(q.ms.flatMap(termsIn))].filter(r => hasTerm(r, words));
  return hits.length >= 3 || hits.filter(r => !hasTerm(r, asked)).length >= 2;
}
/* Marks to look at again. right: the final answer checked by the app was right (true), wrong (false) or unknown (null). */
function markFlags(q, text, claimed, evidence = {}, right = null) {
  const out = [], finals = q.ms.map((m, i) => [pointFound(m, text), i]);
  const lastNum = finals.filter(([f]) => f.num).pop()?.[1];
  finals.forEach(([f, i]) => {
    const has = claimed.includes(i), ev = evidence[i];
    if (has && ev === "paper") return out.push({ i, t: "p" });
    if (f.num) {
      // A right final answer earns the steps before it; a wrong one can still earn method marks.
      if (has && f.missing && right !== true && !finals.some(([g, k]) => g.num && k > i && g.there)) out.push({ i, t: "g" });
      else if (has && i === lastNum && right === false) out.push({ i, t: "g" });
      else if (!has && (f.there || (right === true && i === lastNum))) out.push({ i, t: "h" });
      return;
    }
    if (has && f.rev) out.push({ i, t: "o" });
    else if (has && f.missing && right !== true) out.push({ i, t: onTopic(q, text) ? "m" : "g" });
    else if (!has && f.there) out.push({ i, t: "h" });
  });
  if (!byLevels(q) && q.ms.length > q.marks && claimed.length >= q.marks) return out.filter(f => f.t !== "h");
  return out;
}
function boxFlags(b) {
  const ev = {}; pickedMarks(b).forEach(i => { ev[i] = b.cl[i]; });
  return markFlags(b.q, b.text, pickedMarks(b), ev, b.right ?? null).filter(f => b.kept[f.i] !== f.t);
}
const FLAG_TEXT = {
  g: "Looks generous: the app can't find this in your answer.",
  m: "The app can't match this to your words. If an examiner would accept them, keep the mark: it counts as half until you show it again.",
  o: "Check the direction: your answer seems to say the opposite, such as rises where the mark scheme says falls.",
  h: "Looks harsh: this seems to be in your answer.",
  p: "On paper: the app can't check this one. Is it really written there, clearly enough for an examiner?"
};
function markBoxHtml(key) {
  const b = markBox[key]; if (!b) return "";
  const q = b.q, ws = wordsOf(b.text), claimed = pickedMarks(b), m = boxMark(b), act = b.act;
  const used = new Set(act !== null && Array.isArray(b.cl[act]) ? b.cl[act] : []);
  const other = new Set(Object.entries(b.cl).filter(([i]) => Number(i) !== act).flatMap(([, w]) => Array.isArray(w) ? w : []));
  const flags = b.flags || [];
  const words = ws.map((w, k) => `<button type="button" class="mw ${used.has(k) ? "on" : other.has(k) ? "was" : ""}" data-mb-word="${k}" ${act === null ? "tabindex=\"-1\"" : ""} aria-pressed="${used.has(k)}">${escapeHtml(w)}</button>`).join(" ");
  const point = (x, i) => {
    const c = b.cl[i], on = claimed.includes(i), ev = c === "paper" ? "in your working on paper" : Array.isArray(c) && c.length ? `“${escapeHtml(c.slice().sort((p, r) => p - r).map(k => ws[k]).join(" "))}”` : "";
    const f = flags.find(z => z.i === i);
    return `<li class="${on ? "on" : ""} ${act === i ? "act" : ""}"><button type="button" class="mb-pt" data-mb-pt="${i}" aria-pressed="${on}"><span class="mb-tick">${on ? icon("check", 16) : ""}</span><span>${escapeHtml(x)}</span></button>
      ${ev ? `<span class="mb-ev">Earned by ${ev}</span>` : ""}
      ${act === i ? `<span class="mb-hint">${on ? "Tap more words, or the next point." : "Now tap the words in your answer that earned it."} <button type="button" class="link small" data-mb-paper="${i}">It's in my working on paper</button></span>` : ""}
      ${f ? `<span class="mb-flag ${f.t}"><strong>${FLAG_TEXT[f.t]}</strong> ${f.t === "h" ? `<button type="button" class="chip-btn" data-mb-give="${i}">Give the mark</button> <button type="button" class="chip-btn" data-mb-keep="${i}">No, leave it</button>` : `<button type="button" class="chip-btn" data-mb-take="${i}">Take it off</button> <button type="button" class="chip-btn" data-mb-keep="${i}">Keep it</button>`}</span>` : ""}</li>`;
  };
  return `<div class="mark-box ms" data-mark-box="${escapeHtml(key)}">
    <p class="eyebrow">Your first answer, locked</p>
    <p class="mb-words ${act === null ? "" : "picking"}">${words}</p>
    <p><strong>Mark scheme</strong> <span class="muted">Tap a point you made, then tap the words that earned it.</span></p>${msLegend(q)}
    <ul class="mb-points">${q.ms.map(point).join("")}</ul>${solutionHtml(q)}
    ${byLevels(q) && claimed.length ? `<div class="score" role="group" aria-label="Level mark">Overall, for how well it's linked: ${Array.from({ length: levelMax(b) + 1 }, (_, n) => `<button type="button" class="score-btn ${n === m ? "on" : ""}" data-mb-pick="${n}" aria-pressed="${n === m}">${n}</button>`).join("")}</div>` : ""}
    ${flags.length ? `<p class="mb-check" role="status"><strong>${plural(flags.length, "mark")} to look at again.</strong> Then save.</p>` : ""}
    <div class="row"><button type="button" class="btn primary" data-mb-save="1">${flags.length ? `Save ${m} of ${q.marks}` : `${m} of ${plural(q.marks, "mark")}: check and save`}</button></div>
  </div>`;
}
// What goes into the answer history with a mark the check disagrees with.
const markExtra = (info) => info?.u ? { u: info.u, ...(info.c !== undefined ? { c: info.c } : {}) } : {};
const noAnswerHtml = (q) => `<div class="ms mark-zero"><strong>0 of ${q.marks} this time.</strong> <p class="muted">That's fine: finding what you don't know yet is the point. Read this through, and it will come back on another day.</p>
  <strong>Mark scheme</strong>${msLegend(q)}${listHtml(q.ms)}${solutionHtml(q)}</div>`;
function paintMarkBox(key) {
  const el = document.querySelector(`[data-mark-box="${CSS.escape(key)}"]`); if (!el) return;
  const at = document.activeElement?.dataset || {}, sel = at.mbWord !== undefined ? `[data-mb-word="${at.mbWord}"]` : at.mbPt !== undefined ? `[data-mb-pt="${at.mbPt}"]` : null;
  el.outerHTML = markBoxHtml(key);
  const now = document.querySelector(`[data-mark-box="${CSS.escape(key)}"]`);
  now.style.animation = "none";
  if (sel) now.querySelector(sel)?.focus({ preventScroll: true });
}
function saveMarkBox(key) {
  const b = markBox[key]; if (!b) return;
  const flags = boxFlags(b);
  // What you claimed before the check said anything, and what the check thought of it.
  if (b.self === undefined) { b.self = boxMark(b); b.flag = flags.some(f => f.t === "g" || f.t === "o") ? "overGenerous" : flags.some(f => f.t === "h") ? "tooHarsh" : "clean"; }
  if (flags.length && !b.flags) { b.flags = flags; paintMarkBox(key); document.querySelector(`[data-mark-box="${CSS.escape(key)}"] .mb-flag`)?.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" }); return; }
  const got = boxMark(b), ws = wordsOf(b.text), ev = {};
  pickedMarks(b).forEach(i => { ev[i] = b.cl[i] === "paper" ? "on paper" : b.cl[i].slice().sort((p, r) => p - r).map(k => ws[k]).join(" "); });
  // Marks still against the check (kept, or saved without deciding) are your call, but not proof.
  // u 1: words the check can't find, or the wrong way round. u 2: working on paper, which it can't see. Only 1
  // lowers what counts towards mastery: c is the percentage the check does support, with half for a mark it can't
  // tell about (right idea, other words), so the lesson comes back soon without your answer counting as nothing.
  const left = markFlags(b.q, b.text, pickedMarks(b), Object.fromEntries(pickedMarks(b).map(i => [i, b.cl[i]])), b.right ?? null).filter(f => f.t !== "h"), bad = left.reduce((n, f) => n + (f.t === "p" ? 0 : f.t === "m" ? 0.5 : 1), 0);
  const u = bad ? 1 : left.length && (got - left.length) / b.q.marks < 0.67 ? 2 : 0, c = bad ? Math.round(Math.max(0, got - bad) / b.q.marks * 100) : undefined;
  const t = b.tryKey && state.tries?.[b.tryKey];
  if (t) { Object.assign(t, { got, max: b.q.marks, ev, self: t.self ?? b.self, flag: b.flag }); if (u) t.u = u; else delete t.u; if (c !== undefined) t.c = c; else delete t.c; }
  if (t) noteTryLoss(b.tryKey, pickedMarks(b), key === "quiz" && typeof quiz !== "undefined" ? quiz?.cf : null);
  delete markBox[key];
  b.done?.(got, { ev, u, c, ticks: pickedMarks(b), tryKey: b.tryKey });
}
// Nothing written: 0, recorded at once.
function zeroTry(tryKey, max) { const t = state.tries?.[tryKey]; if (t) { Object.assign(t, { got: 0, max, rev: t.rev || Date.now(), flag: "clean" }); noteTryLoss(tryKey); } }
// How many of the topic's own terms are in an answer, leaving out any the question gave.
function topicShare(qid, text) {
  const id = qid.split("#")[0], q = LESSONS[id]?.questions[qid.slice(id.length + 1)]; if (!q) return 0;
  const given = termsIn(q.q); return termsIn(text).filter(r => !hasTerm(r, given) && lessonTerms(id).includes(r)).length;
}
// The final-answer box under a calculation: read when the answer is locked, never before.
function finalAnswerOf(qid, q) {
  if (!q.check) return { text: "", right: null };
  const text = document.querySelector(`[data-ac-input="${CSS.escape(qid)}"]`)?.value ?? answerChecks[qid]?.text ?? "";
  if (!text.trim()) return { text: "", right: null };
  const r = q.check.unit !== undefined && typeof checkPhysics === "function" ? checkPhysics(text, q.check) : checkAnswer(text, q.check);
  answerChecks[qid] = { text, result: r };
  return { text, right: r.status === "right" ? true : ["wrong", "power", "sign", "unit"].includes(r.status) ? false : null };
}
const withFinal = (text, fin) => [String(text || "").trim(), fin ? `Final answer: ${fin.trim()}` : ""].filter(Boolean).join("\n");
// A number typed in the written answer also settles it, when the question has a checked value.
function numberRight(q, text, right) {
  if (right !== null || !q.check?.v?.length || !q.check.v.every(v => typeof v === "number")) return right;
  const nums = numbersIn(text);
  return q.check.v.every(v => nums.some(n => sameNumber(n, Math.abs(v)))) ? true : null;
}

/* ---------- Corrections: kept apart from the first answer ---------- */
function fixHtml(tryKey) {
  const t = state.tries?.[tryKey]; if (!t || t.got === undefined || t.got >= t.max) return "";
  return `<label class="fix-label" for="fix-${cssId(tryKey)}">Your corrected answer <span class="muted">(optional: writing it out properly now is what makes it stick)</span></label>
    <textarea id="fix-${cssId(tryKey)}" data-fix="${escapeHtml(tryKey)}" placeholder="Write the full-mark version in your own words">${escapeHtml(t.fix || "")}</textarea>`;
}

function initMarking() {
  let saving;
  document.addEventListener("input", (e) => {
    const k = e.target.dataset?.fix; if (!k || !state.tries?.[k]) return;
    state.tries[k].fix = e.target.value.slice(0, TRIES.text);
    clearTimeout(saving); saving = setTimeout(save, 500);
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-mb-pt],[data-mb-word],[data-mb-paper],[data-mb-pick],[data-mb-save],[data-mb-give],[data-mb-take],[data-mb-keep]");
    const key = t?.closest("[data-mark-box]")?.dataset.markBox, b = key && markBox[key];
    if (!b) return;
    const d = t.dataset;
    if (d.mbSave) return saveMarkBox(key);
    if (d.mbPt !== undefined) {
      const i = Number(d.mbPt);
      if (b.act === i && pickedMarks(b).includes(i)) { delete b.cl[i]; b.act = null; }   // tap again: take it off
      else if (b.act === i) b.act = null;
      else { b.act = i; b.cl[i] ||= []; }
      if (b.flags) b.flags = boxFlags(b);
    } else if (d.mbWord !== undefined) {
      if (b.act === null || b.cl[b.act] === "paper") return;
      const k = Number(d.mbWord), w = b.cl[b.act] ||= [];
      w.includes(k) ? w.splice(w.indexOf(k), 1) : w.push(k);
      if (b.flags) b.flags = boxFlags(b);
    } else if (d.mbPaper !== undefined) { b.cl[Number(d.mbPaper)] = "paper"; b.act = null; if (b.flags) b.flags = boxFlags(b); }
    else if (d.mbPick !== undefined) b.pick = Number(d.mbPick);
    else if (d.mbGive !== undefined) { creditOne(b, Number(d.mbGive)); b.flags = boxFlags(b); }
    else if (d.mbTake !== undefined) { delete b.cl[Number(d.mbTake)]; if (b.act === Number(d.mbTake)) b.act = null; b.flags = boxFlags(b); }
    else if (d.mbKeep !== undefined) { const i = Number(d.mbKeep), f = b.flags.find(x => x.i === i); b.kept[i] = f?.t; b.flags = boxFlags(b); }
    paintMarkBox(key);
  });
}
function creditOne(b, i) {
  const roots = termsIn(b.q.ms[i]), nums = numbersIn(b.q.ms[i]);
  const w = wordsOf(b.text).map((x, k) => [x, k]).filter(([x]) => termsIn(x).some(r => hasTerm(r, roots)) || numbersIn(x).some(n => nums.some(m => sameNumber(n, m)))).map(([, k]) => k);
  b.cl[i] = w.length ? w : wordsOf(b.text).map((_, k) => k).slice(0, 1);
}
