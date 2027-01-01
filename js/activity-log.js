/* =======================================================================
   STUDY LOG (v6.41): what you did, when, and how.
   state.events is a list that only ever grows at the end: one small entry per
   answer, skip, quiz opened or finished, lesson finished, paper logged and so on.
   An entry never changes once written, so two synced devices can simply be joined.
   It is a record only: mastery, reviews and streaks don't read it.

   Every entry: { at: ms, k: kind, dv: "phone" | "computer", ... }
     open  Learn by quiz opened          { id, left }
     q     Learn by quiz question        { id, q: card key, v: number set, ok, first?, tr: wrong tries, a: final answer,
                                           help?, skip?, left? (closed before solving it), got?, max?, sec, el }
     fin   Learn by quiz finished        { id, score, n }      redo  started again { id, missed? }
     ans   a marked answer               { id, s: source, w: where, got, max, q? | n?, a?, cf?, rt?, ck? (swipe card key), sec?, el? }
     chk   a check inside a lesson       { id, q, ok, a?, v? }
     les   a lesson finished             { id, score?, v? }    rm  an answer re-marked { id, q, got, max }
     pq    practice quiz started         { m: type, n }        pqe practice quiz ended { n, of, got, max, sec, el }
     talk  voice lesson started or ended { id?, x, n? }        gcse a GCSE refresher answer { r, q, ok, a }
     ar    an Arabic exercise            { x: skill, p }
     mock  { u, got, max, sec, from: ms started }          paper { u, s, got, max, on }          away { on, min, a }
   sec: active study seconds (the study timer's rules). el: seconds on the clock, when that's clearly longer. */
const LOG = { max: 8000, text: 240, gap: 30 * 60000 };
let studyClock = 0;   // active seconds since the app opened; addStudy (focus.js) moves it on

const logDevice = () => typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches ? "phone" : "computer";
const logText = (s) => { const t = String(s ?? "").trim().replace(/\s+/g, " "); return t.length > LOG.text ? t.slice(0, LOG.text) + "…" : t; };
function logEvent(k, data = {}) {
  const e = { at: Date.now(), k, dv: logDevice() };
  for (const [key, v] of Object.entries(data)) if (v !== undefined && v !== null && v !== "" && v !== false && !(Array.isArray(v) && !v.length)) e[key] = v;
  (state.events ||= []).push(e);
  logTrim(state);
  return e;
}
function logTrim(s) { if (Array.isArray(s.events) && s.events.length > LOG.max) s.events = s.events.slice(-LOG.max); }
// Timing one question: start when it appears, read when it's answered.
const logStart = () => ({ at: Date.now(), c: studyClock });
// Going to another screen stops the clock; coming back carries on.
function logPause(t) { if (t && !t.off) t.off = { at: Date.now(), c: studyClock }; }
function logResume(t) { if (t?.off) { t.at += Date.now() - t.off.at; t.c += studyClock - t.off.c; t.off = null; } }
function logTook(t) {
  if (!t) return {};
  logResume(t);
  const el = Math.max(1, Math.round((Date.now() - t.at) / 1000)), sec = clamp(Math.round(studyClock - t.c), 1, el);
  return { sec, el: el > sec + 5 ? el : undefined };
}
// Join two copies of the log (restoring a backup never loses what was logged since).
function logJoin(a, b) {
  [a, b] = [a, b].map(x => Array.isArray(x) ? x : []);
  const seen = new Set(), all = [];
  for (const e of [...a, ...b]) { const key = JSON.stringify(Object.entries(e).sort()); if (!seen.has(key)) { seen.add(key); all.push(e); } }
  return all.sort((x, y) => x.at - y.at).slice(-LOG.max);
}

/* ---------- Reading it back ---------- */
const LOG_WHERE = { quiz: "Learn by quiz", practice: "Practice quiz", lesson: "Lesson", voice: "Talk me through it", feed: "Swipe cards", mock: "Mock exam", gcse: "GCSE refresher", arabic: "Arabic", paper: "Past paper logged", away: "Study away from the app" };
const LOG_MODES = { smart: "Smart mix", exam: "Exam questions", mcq: "Multiple choice", cards: "Quick recall", due: "Due reviews", mistakes: "Recent mistakes", timed: "Timed question" };
function logWhere(e) {
  return { open: "quiz", q: "quiz", fin: "quiz", redo: "quiz", pq: "practice", pqe: "practice", talk: "voice", gcse: "gcse", ar: "arabic", mock: "mock", paper: "paper", away: "away" }[e.k] || (e.v ? "voice" : e.w) || "lesson";
}
const logTitle = (id) => (id && typeof LESSONS !== "undefined" && LESSONS[id]?.title) || "";
// The question as it was asked, or "" if it can't be found any more.
function logQuestion(e) {
  try {
    if (e.k === "q") { const c = quizCard(e.id, e.q); return c ? c.mk(e.v || 0).q.split("\n")[0] : ""; }
    if (e.k === "chk") { const [p, b] = e.q.split(".").map(Number); return TEACH[e.id].parts[p].b[b].q; }
    if (e.k === "gcse") return REFRESHERS[e.r].checks[e.q].q;
    if (e.q !== undefined) return LESSONS[e.id]?.questions[e.q]?.q || "";
    if (e.ck) return feedCards(e.id).find(c => c.key === e.ck).front;
    if (e.n !== undefined && e.k === "ans") return mcqPool(e.id)[e.n][0];
  } catch {}
  return "";
}
// Entries next to each other that belong to the same piece of work make one sitting.
function logSittings(events = state.events || []) {
  const out = [];
  let cur = null;
  for (const e of events.slice().sort((a, b) => a.at - b.at)) {
    const where = logWhere(e), own = ["quiz", "lesson"].includes(where), key = `${where}|${own ? e.id || "" : ""}|${e.dv}`;
    const from = e.at - 1000 * (e.k === "pqe" || where === "mock" ? 0 : e.el || e.sec || 0);
    if (!cur || cur.key !== key || from - cur.end > LOG.gap || e.k === "pq" || where === "paper" || where === "away" || dateStr(new Date(e.at)) !== cur.day)
      out.push(cur = { key, where, id: own || e.k === "talk" ? e.id || null : null, dv: e.dv, day: dateStr(new Date(e.at)), start: from, end: e.at, events: [] });
    if (e.k === "mock" && e.from) cur.start = Math.min(cur.start, e.from);
    cur.end = e.at; cur.events.push(e);
  }
  return out;
}
const LOG_ANSWERS = ["q", "ans", "chk", "gcse"];
const logRight = (e) => ["q", "chk", "gcse"].includes(e.k) ? !!e.ok : e.got === e.max;
function logSummary(s) {
  const ev = s.events, qs = ev.filter(e => LOG_ANSWERS.includes(e.k) && !e.skip && !e.left), bits = [];
  const sec = ev.reduce((n, e) => n + (LOG_ANSWERS.includes(e.k) ? e.sec || 0 : 0), 0);
  if (s.where === "away") return `${ev[0].min} minutes${ev[0].a ? `: ${ev[0].a}` : ""}`;
  if (s.where === "paper") return `${ev[0].u} ${ev[0].s || ""}: ${ev[0].got}/${ev[0].max}`;
  if (s.where === "arabic") return plural(ev.length, "exercise") + `, average ${Math.round(mean(ev.map(e => e.p || 0)))}%`;
  const mock = ev.find(e => e.k === "mock");
  if (mock) return `${mock.u}: ${mock.got}/${mock.max}${mock.sec ? ` in ${logDuration(mock.sec)}` : ""}`;
  const pq = ev.find(e => e.k === "pq"), end = ev.find(e => e.k === "pqe");
  if (pq) bits.push(LOG_MODES[pq.m] || "Smart mix");
  if (qs.length) {
    bits.push(plural(qs.length, "question"), `${qs.filter(logRight).length} fully right${s.where === "quiz" ? " with no slips" : ""}`);
  }
  const skipped = ev.filter(e => e.skip).length;
  if (skipped) bits.push(`${skipped} skipped`);
  if (sec) bits.push(`${logDuration(sec)} answering`);
  if (s.where === "quiz") bits.push(ev.some(e => e.k === "fin") ? "finished the quiz" : qs.length ? "stopped part-way" : "opened, nothing answered");
  if (pq) bits.push(end && end.n >= end.of ? "finished" : qs.length ? "stopped early" : "nothing answered");
  if (ev.some(e => e.k === "les")) bits.push("lesson finished");
  if (s.where === "voice" && !ev.some(e => e.k === "les") && !qs.length) bits.push("listened");
  return bits.join(" · ") || "opened";
}
const logDuration = (s) => s < 60 ? `${Math.round(s)} sec` : `${Math.round(s / 60)} min`;
const logClock = (ms) => new Date(ms).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
// How one question was answered, in words.
function logHow(e) {
  const bits = [], tr = e.tr || [];
  if (e.skip) bits.push("Skipped");
  else if (e.left) bits.push("Left before getting it right");
  else if (e.max > 1) bits.push(`${e.got}/${e.max} marks`);
  else bits.push(logRight(e) ? "Right" : e.k === "q" ? (tr.length ? `Right after ${tr.length} wrong ${tr.length === 1 ? "try" : "tries"}` : "Right with help") : "Wrong");
  if (e.help) bits.push("used Show me how");
  if (e.rt) bits.push("second go");
  if (e.cf) bits.push(`felt ${(CONFIDENCE[e.cf] || "unsure").toLowerCase()}`);
  if (e.sec) bits.push(logDuration(e.sec) + (e.el ? ` (${logDuration(e.el)} on the clock)` : ""));
  return bits.join(" · ");
}

/* ---------- Insights: your study log ---------- */
let logDaysShown = 3;
function studyLogCard(subs, since) {
  const all = insightsFilter.subject === "all";
  const list = logSittings().filter(s => s.day >= since && (all || s.events.some(e => e.id && subs.includes(pointInfo(e.id)?.subjectKey))));
  const first = state.events?.[0];
  const head = sectionHead("Study log", "measured", "When you studied, what you did and how each question went.");
  if (!list.length) return `${head}<div class="card"><p class="muted">${first ? "Nothing logged for this filter." : "Nothing here yet. From now on, every question you answer is logged with its date and time."}</p></div>`;
  const days = [...new Set(list.map(s => s.day))].reverse(), shown = days.slice(0, logDaysShown);
  return `${head}<div class="card slog">${shown.map(d => `<h4>${d === todayStr() ? "Today" : parseDate(d).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "short" })}</h4>
    ${list.filter(s => s.day === d).reverse().map(logSittingHtml).join("")}`).join("")}
    ${days.length > shown.length ? `<button type="button" class="btn" data-log-more>Show earlier days</button>` : `<p class="muted small">Times are recorded from ${niceDate(dateStr(new Date(first.at)))}. Answers before that were saved without a time.</p>`}</div>`;
}
function logSittingHtml(s) {
  const rows = s.events.filter(e => LOG_ANSWERS.includes(e.k)), title = logTitle(s.id);
  const head = `<span class="slog-time">${logClock(s.start)}${s.end - s.start >= 60000 ? `–${logClock(s.end)}` : ""}</span><span class="slog-what"><strong>${escapeHtml(LOG_WHERE[s.where])}${title ? `: ${escapeHtml(title)}` : ""}</strong><small class="muted">${escapeHtml(logSummary(s))} · on ${s.dv}</small></span>`;
  if (!rows.length) return `<div class="slog-row">${head}</div>`;
  return `<details class="slog-row"><summary>${head}</summary><ol class="slog-qs">${rows.map(e => {
    const q = logQuestion(e), wrong = (e.tr || []).map(escapeHtml).join("; ");
    return `<li><span class="muted small">${logClock(e.at)}${s.id ? "" : e.id ? ` · ${escapeHtml(logTitle(e.id))}` : ""}</span>
      <div>${q ? quizText(q) : "Recall card"}</div><div class="small"><strong>${escapeHtml(logHow(e))}</strong>${wrong ? `<br>Wrong tries: ${wrong}` : ""}${e.a ? `<br>Your answer: ${escapeHtml(e.a)}` : ""}</div></li>`; }).join("")}</ol></details>`;
}
// The same log in plain words, added to a backup file so it can be read without the app.
function logReadable() {
  const plain = (s) => String(s).replace(/\*\*/g, "");
  return logSittings().map(s => ({
    date: s.day, from: logClock(s.start), to: logClock(s.end), what: LOG_WHERE[s.where], lesson: logTitle(s.id) || undefined, device: s.dv, summary: logSummary(s),
    questions: s.events.filter(e => LOG_ANSWERS.includes(e.k)).map(e => ({ time: logClock(e.at), lesson: s.id ? undefined : logTitle(e.id) || undefined, question: plain(logQuestion(e)) || undefined, result: logHow(e), wrongTries: e.tr, answer: e.a }))
  }));
}
