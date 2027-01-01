/* =======================================================================
   CORE: saved data, safe saving, migration, snapshots, helpers.
   Every other file builds on this one.
   ======================================================================= */

/* ---------- Saved data ----------
   Everything lives in `state` and is saved to this device after each change.
   The storage key is unchanged since version 1, so old progress carries over.
   `schema` records the data format version for safe upgrades. */
const STORAGE_KEY = "astar-planner-v1";
const SNAPSHOT_KEY = "astar-planner-snapshots";
const SCHEMA = 4;
/* Maths students sit two applied units. These are the pairs Pearson allows for the International A Level. */
const MATHS_PAIRS = [["WME01", "WST01"], ["WME01", "WDM11"], ["WST01", "WDM11"], ["WME01", "WME02"], ["WST01", "WST02"]];
const DEFAULT_MATHS_OPTIONS = ["WME01", "WST01"];
/* Further Maths: FP1, then FP2 and/or FP3, then applied units, six in all. A unit can't count for both Maths and
   Further Maths, so the applied units chosen here are never ones Maths already uses. furtherOptions holds the
   Further Pure units (FP2, FP3) and the applied units the student ticked; at least one of FP2 and FP3 is kept. */
const FURTHER_PURE = ["WFM02", "WFM03"];
const FURTHER_TOTAL = 6;
const appliedCodes = (b = BOARDS[state.board]) => (b.subjects.maths?.units || []).filter(u => u.optional).map(u => u.code);
const furtherMaxApplied = (fo) => FURTHER_TOTAL - 1 - (fo || []).filter(c => FURTHER_PURE.includes(c)).length;
// The FP2/FP3 and applied units Further Maths uses: null if the student doesn't take Further Maths.
function furtherUnits(s = state) {
  if (!Array.isArray(s.furtherOptions)) return null;
  const b = BOARDS[s.board], ok = appliedCodes(b), maths = s.mathsOptions || DEFAULT_MATHS_OPTIONS;
  const pureHere = FURTHER_PURE.filter(c => b.subjects.further?.units.some(u => u.code === c));
  const uniq = [...new Set(s.furtherOptions)];
  let pure = pureHere.filter(c => uniq.includes(c));
  if (!pure.length && pureHere.length) pure = [pureHere[0]];
  const applied = uniq.filter(c => ok.includes(c) && !maths.includes(c)).slice(0, FURTHER_TOTAL - 1 - pure.length);
  return pure.concat(applied);
}

// Bump when a learning point id is reused for different content, and list the ids in CONTENT_RESETS.
const CONTENT_VERSION = 1;
const CONTENT_RESETS = {
  // v1: spec audit. These points were rewritten (caffeine/Daphnia -> CP1 and CP2; PEDs -> adrenaline;
  // critical periods -> brain imaging; iodine-thiosulfate -> acid-base titrations), so old evidence no longer applies.
  1: ["bio-t1.10", "bio-t7.8", "bio-t8.4", "chem-groups.5"]
};

function freshState() {
  return {
    schema: SCHEMA,
    board: "edexcel-ial",
    subject: "biology", // the topic map's subject
    focus: null,        // the subject space you're working in (null: both subjects)
    ratings: {},      // self-assessed confidence 1-4 per learning point
    history: {},      // evidence per point: [{ d: "2026-11-30", p: 75, s: "quiz", q?: question, cf?: confidence 1-3, t?: seconds }]  (p = % of marks)
    srs: {},          // spaced repetition: { S (stability, days), D (difficulty 1-10), interval, reps, due, last }
    plan: null, done: {}, form: {}, examDates: {},
    lesson: null, answers: {}, scores: {},
    papers: [],       // { unit, session, score, max, aBoundary?, topicMarks: {topicId:{got,of}}, weakTopics: [], date }
    results: {},      // official UMS % for units already sat: { "WBI11": 86 }
    activity: {},     // per day totals for the week and stats
    goals: { daily: 10, weeklyPapers: 1, target: "A*", minutes: 120, days: 5 },
    theme: "auto",
    readinessLog: {}, // { "2026-11-30": { overall: 54, biology: 50, chemistry: 58 } } for trend graphs
    coachDone: {},    // today's recommended actions you finished: { date, keys: [] }
    lastBackup: null,
    onboarded: false,
    contentVersion: CONTENT_VERSION,
    adapt: { sessions: [], resetAt: null }, // self-learning coach: study sessions it has logged
    milestones: {},   // { key: date earned }
    trimmed: 0,       // answers dropped from history once a point has more than 20 (trimHistory)
    helpOpen: {}, retest: {}, reports: {},   // help used, what it booked, and marks reported (js/attempts.js)
    parked: {},       // points answered once but never taught, waiting for their lesson (js/planner.js)
    reminder: { time: "18:00" },
    mathsOptions: DEFAULT_MATHS_OPTIONS.slice(), // the two applied Maths units this student sits
    furtherOptions: null, // Further Maths: null if not taken, otherwise the applied units it uses (FP1 is always in)
    habit: {},        // the motivation loop (habit.js) and today's size of day (js/week.js)
    mock: null,       // the mock exam in progress (js/mock.js), saved as you type
    paperSit: null,   // the real past paper being sat against the clock (js/papers.js)
    mockLog: [],      // finished mocks, newest last, kept for review (the last 12)
    arabic: null,     // the 90-day Arabic course (js/arabic.js)
    arabicMode: false, // true while the Arabic space is your start screen
    tomb: {},         // papers removed, so the removal reaches your other devices (js/sync.js)
    syncEpoch: 0,     // set by restore and clear: that copy then replaces the one on your other devices
    updatedAt: 0,     // when this device last saved a change (ms), for sync
    refresh: {},      // GCSE refreshers (js/refreshers.js): { refresherId: { d: last answered, k: { question: option picked } } }
    mix: {},          // mix-up pairs drilled (js/review.js): { "idA|idB": { S, D, interval, reps, last, due } }
    stars: {},        // lessons starred to come back to (js/learn.js): { pointId: { on, at: ms it was starred or unstarred } }
    teach: {},        // teaching lessons (js/teach.js): { pointId: { p: parts reached, done, doneOn?, k: { check: 1 or 0 } } }
    events: [],       // the study log (js/activity-log.js): one entry per answer, skip, quiz or lesson, with its time and how it went
    tries: {},        // first answers, locked before marking (js/marking.js): { "pointId#q@time": { d, a, got, max, ev, fix } }
    lost: {},         // why marks were lost (js/lost-marks.js): { "pointId#q@time": { at, d, n, of, g: guess, p, w, s?: what you said } }
    causeSets: {},    // the last short set on each cause: { calc: { d, got, max } }
    days: {},         // the size of day done (js/week.js): { "2027-01-04": 1 (5 min), 2 (20 min) or 3 (full) }
    skip: {},         // lessons skipped by the placement check (js/setup.js): { pointId: { on, at } }
    place: null,      // the placement check: where it got to
    ladder: {},       // real exam questions, sections and papers done (js/ladder.js)
    outcome: {},      // the outcome test: a real section on day 1 and another in week 4
    beforeAfter: {},  // old answer next to new answer on the same point (js/week.js)
    ladderSit: null,  // real exam questions being done now, on this device only
    qz: {}            // Learn by quiz (js/quiz-lesson.js): { pointId: { f: first tries, ok: cleared, m: misses, runs, done, doneOn, score } }
  };
}
let state = freshState();

// Bring older saved data up to the current format without losing anything.
/* Subject space: one subject on its own, or all of them (null). */
const scope = () => state.focus || null;
const inScope = (id) => !state.focus || pointInfo(id)?.subjectKey === state.focus;
const unitInScope = (code) => !state.focus || allUnits().find(u => u.code === code)?.subjectKey === state.focus;
const scopeName = () => state.focus ? board().subjects[state.focus].name : "All subjects";

function migrate(data) {
  const s = Object.assign(freshState(), data);
  s.goals = Object.assign(freshState().goals, data.goals || {});
  const pairKey = (p) => [...(p || [])].sort().join();
  if (!MATHS_PAIRS.some(p => pairKey(p) === pairKey(s.mathsOptions))) s.mathsOptions = DEFAULT_MATHS_OPTIONS.slice();
  s.furtherOptions = furtherUnits(s);
  if (s.focus === "further" && !s.furtherOptions) s.focus = null;
  if (s.subject === "further" && !s.furtherOptions) s.subject = "maths";
  s.papers = (s.papers || []).map(p => { const x = { topicMarks: {}, weakTopics: [], ...p }; return typeof asPaper === "function" ? asPaper(x) : x; });
  // Version 1-2 had no answer history: rebuild some from completed lessons so evidence isn't lost.
  if (!data.history && data.scores) {
    Object.entries(data.scores).forEach(([qid, got]) => {
      const [id, qi] = qid.split("#");
      const q = LESSONS[id]?.questions[Number(qi)];
      if (!q) return;
      (s.history[id] ||= []).push({ d: data.srs?.[id]?.last || todayStr(), p: Math.round(got / q.marks * 100), s: "lesson" });
    });
  }
  if (s.plan && !s.plan.weeks?.[0]?.start) s.plan = null;   // old plan format: rebuild needed
  for (let v = (data.contentVersion || 0) + 1; v <= CONTENT_VERSION; v++) {
    for (const id of CONTENT_RESETS[v] || []) {
      delete s.ratings[id]; delete s.history[id]; delete s.srs[id];
      for (const store of [s.scores, s.answers]) for (const k of Object.keys(store || {})) if (k.startsWith(id + "#")) delete store[k];
    }
  }
  s.contentVersion = CONTENT_VERSION;
  s.schema = SCHEMA;
  return s;
}

let saveFailed = false;
function save() {
  try {
    state.updatedAt = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (typeof syncSoon === "function") syncSoon();
    if (saveFailed) { saveFailed = false; toast("Saving works again."); }
  } catch (err) {
    saveFailed = true;
    toast("Couldn't save: your device storage may be full. Download a backup in Settings.", "error");
  }
}

function load() {
  let raw = null;
  try { raw = localStorage.getItem(STORAGE_KEY); } catch { /* storage blocked */ }
  if (!raw) return;
  try { state = migrate(JSON.parse(raw)); }
  catch (err) {
    // Never throw away data we can't read: keep a copy and start fresh.
    try { localStorage.setItem(STORAGE_KEY + "-unreadable-" + Date.now(), raw); } catch {}
    state = freshState();
    setTimeout(() => toast("Saved data couldn't be read. A copy was kept; restore a backup in Settings.", "error"), 500);
  }
}

/* ---------- Automatic snapshots ----------
   Once a day the app keeps a copy of your data (the last 5 days), so a bad
   import or a mistake can be undone from Settings. */
function snapshots() { try { return JSON.parse(localStorage.getItem(SNAPSHOT_KEY) || "[]"); } catch { return []; } }
function takeSnapshot(reason = "daily", force = false) {
  const list = snapshots();
  if (!force && list.some(s => s.date === todayStr() && s.reason === "daily")) return;
  // The study log can be large, so only the latest forced snapshot carries a copy. Restoring one without it keeps the log you have.
  // The first answers (tries) are treated the same way.
  const { events, tries, ...rest } = state;
  if (force) for (const s of list) { try { const d = JSON.parse(s.data); if (d.events || d.tries) { delete d.events; delete d.tries; s.data = JSON.stringify(d); } } catch {} }
  list.unshift({ date: todayStr(), time: new Date().toISOString(), reason, data: JSON.stringify(force ? state : rest) });
  try { localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(list.slice(0, 5))); } catch { /* storage full: skip */ }
}

// Ask the browser not to clear our storage when space is low.
function requestPersistence() { if (navigator.storage?.persist) navigator.storage.persist().catch(() => {}); }

/* ---------- Small helpers ---------- */
const $ = (id) => document.getElementById(id);
// The board as this student sees it: optional (applied) units they don't sit are left out everywhere,
// a subject they opt into (Further Maths) appears only once chosen, and an applied unit chosen for
// Further Maths moves there (it is listed in one subject only, as Pearson counts it for one only).
let _boardView = null, _boardKey = "";
function board() {
  const opts = state.mathsOptions || DEFAULT_MATHS_OPTIONS, fo = furtherUnits();
  const key = state.board + "|" + opts.join(",") + "|" + (fo ? fo.join(",") : "-");
  if (_boardView && _boardKey === key) return _boardView;
  const raw = BOARDS[state.board];
  _boardKey = key; _points = _pointMap = _unitMap = null;
  const subjects = Object.fromEntries(Object.entries(raw.subjects).filter(([, s]) => !s.optIn || fo).map(([k, s]) => {
    const own = s.units.filter(u => !u.optional || (s.optIn ? fo : opts).includes(u.code));
    const applied = s.appliedFrom ? raw.subjects[s.appliedFrom].units.filter(u => u.optional && fo.includes(u.code)) : [];
    return [k, { ...s, units: own.concat(applied), everyUnit: s.units }];
  }));
  return (_boardView = { ...raw, subjects });
}
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const round = (h) => Math.round(h * 2) / 2;
const pct = (x) => Math.round(x * 100);
const shortSubject = (key) => ({ chemistry: "Chem", maths: "Maths", biology: "Bio", physics: "Phys", further: "FM" })[key] || board().subjects[key]?.name || "";
const mean = (xs) => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;

/* ---------- Dates (local time, "YYYY-MM-DD") ---------- */
function dateStr(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
const todayStr = () => dateStr(new Date());
function parseDate(s) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = parseDate(s); d.setDate(d.getDate() + n); return dateStr(d); }
function daysBetween(a, b) { return Math.round((parseDate(b) - parseDate(a)) / 86400000); }
function niceDate(s) { return parseDate(s).toLocaleDateString(undefined, { day: "numeric", month: "short" }); }
function weekStart(s = todayStr()) { const d = parseDate(s); return addDays(s, -((d.getDay() + 6) % 7)); }

/* ---------- The specification: points, topics, units ---------- */
let _points = null, _pointMap = null;
function allPoints() {
  board();                                  // drops the caches if the chosen units changed
  if (_points) return _points;
  _points = [];
  Object.entries(board().subjects).forEach(([subjectKey, subject]) =>
    subject.units.forEach(unit => unit.topics.forEach(topic => topic.points.forEach((text, i) =>
      _points.push({ id: `${topic.id}.${i}`, text, topic, unit, subjectKey, subject })))));
  _pointMap = Object.fromEntries(_points.map(p => [p.id, p]));
  return _points;
}
function pointInfo(id) { allPoints(); return _pointMap[id] || null; }
function allUnits() {
  return Object.entries(board().subjects).flatMap(([key, s]) => s.units.map(u => ({ ...u, subject: s.name, subjectKey: key })));
}
const unitPoints = (code) => allPoints().filter(p => p.unit.code === code);
const topicPoints = (topicId) => allPoints().filter(p => p.topic.id === topicId);
const unitNumber = (code) => Number(code.slice(-1));           // WBI14 -> 4
let _unitMap = null;
const unitByCode = (code) => (board(), _unitMap ||= Object.fromEntries(allUnits().map(u => [u.code, u])))[code];
// A unit can say for itself whether it counts towards the A* rule (a2) and its UMS weight.
// Science units follow the numbering: units 4-6 are A2, practical units 3 and 6 are worth half.
const isA2 = (code) => { const u = unitByCode(code); return u && "a2" in u ? u.a2 : unitNumber(code) >= 4; };
const umsWeight = (code) => { const u = unitByCode(code); return u && "weight" in u ? u.weight : [3, 6].includes(unitNumber(code)) ? 1 : 2; };

/* ---------- Ratings (self-assessment) ---------- */
const RATING_LABEL = ["Not rated", "Lost", "Shaky", "Okay", "Exam-ready"];
function ratingFromPct(p) { return p >= 90 ? 4 : p >= 65 ? 3 : p >= 35 ? 2 : 1; }

/* ---------- Recording evidence ----------
   Every marked answer is stored against its point. This is what the
   Readiness Engine uses, rather than ticks or self-ratings alone. */
// how: what the study log keeps about this answer (js/activity-log.js); null when the caller logs it itself.
function recordAnswer(id, got, max, source, extra = {}, how = {}) {
  // Helped answers never reach mastery or the review engine: they book a retest instead (js/attempts.js).
  if (extra.hp) return recordHelped(id, got, max, source, extra, how);
  const p = Math.round(got / max * 100), info = pointInfo(id);
  const pm = typeof pointMastery === "function" ? pointMastery(id) : null, before = pm?.known ? pm.m : 0;
  const h = state.history[id] ||= [];
  // un: a question you hadn't met (or not for 8 weeks). Only these show you'd manage a new one in the exam.
  if (extra.q !== undefined && extra.un === undefined && typeof unseenQuestion === "function" && unseenQuestion(id, extra.q)) extra = { ...extra, un: 1 };
  h.push({ d: todayStr(), p, s: source, ...extra });
  state.trimmed = (state.trimmed || 0) + trimHistory(h);
  updateSrs(id, extra.c ?? p);
  if (typeof settleRetest === "function") settleRetest(id, extra.c ?? p, extra, source);
  if (typeof parkCheck === "function") parkCheck(id, p);
  if (typeof skipCheck === "function") skipCheck(id, p);   // a skipped lesson that turns out to be shaky comes back
  if (typeof adaptTouch === "function") adaptTouch(id, before);
  // Self-rating follows the evidence, one step at a time.
  const target = ratingFromPct(p), old = state.ratings[id];
  state.ratings[id] = old ? clamp(old + Math.sign(target - old), 1, 4) : target;
  logActivity({ questions: 1, marks: got, max, subjectKey: info?.subjectKey });
  if (how && typeof logEvent === "function") logEvent("ans", { id, s: source, got, max, q: extra.q, cf: extra.cf, ...how });
}

/* Keep about 20 answers per point, and never drop one the schedule or a level depends on: the first answer
   (its date), and right written answers. Returns how many were dropped; the study log still lists them. */
const HISTORY = { keep: 20, max: 60 };
const keepAnswer = (e, i) => i === 0 || (e.q !== undefined || e.s === "real") && e.p >= 67 && WRITTEN_SOURCES.includes(e.s);
function trimHistory(h) {
  let n = 0;
  while (h.length > HISTORY.keep) {
    let i = h.findIndex((e, k) => !keepAnswer(e, k));
    if (i < 0 || i >= h.length - 1) { if (h.length <= HISTORY.max) break; i = 1; }
    h.splice(i, 1); n++;
  }
  return n;
}

/* ---------- Activity: streaks, goals, statistics ---------- */
// mocks: a finished mock exam (its answers also come through recordAnswer).
function logActivity({ questions = 0, marks = 0, max = 0, lessons = 0, papers = 0, mocks = 0, subjectKey = null }) {
  const day = state.activity[todayStr()] ||= { questions: 0, marks: 0, max: 0, lessons: 0, papers: 0 };
  day.questions += questions; day.marks += marks; day.max += max; day.lessons += lessons; day.papers += papers;
  if (mocks) day.mocks = (day.mocks || 0) + mocks;
  if (subjectKey) {
    const s = day[subjectKey] ||= { questions: 0, marks: 0, max: 0 };
    s.questions += questions; s.marks += marks; s.max += max;
  }
  if (typeof habitAfterStudy === "function") habitAfterStudy();
}
// A study day: any answer (quiz, lesson, swipe card, mock), lesson or paper. Opening the app doesn't count.
// v6.23: study logged away from the app (d.away minutes: handwritten notes, a voice lesson) counts too.
const activeDay = (d) => !!d && (d.questions + d.lessons + d.papers + (d.mocks || 0) + (d.away || 0)) > 0;
function sumActivity(fromDay, toDay = todayStr()) {
  const t = { questions: 0, marks: 0, max: 0, lessons: 0, papers: 0, days: 0 };
  Object.entries(state.activity).forEach(([d, a]) => {
    if (d < fromDay || d > toDay) return;
    t.questions += a.questions; t.marks += a.marks; t.max += a.max; t.lessons += a.lessons; t.papers += a.papers;
    if (activeDay(a)) t.days++;
  });
  return t;
}

/* ---------- Spaced repetition: a memory model for every point ----------
   Based on the open FSRS model (version 4.5, default parameters). Each point
   has a stability S (days until recall drops to 90%) and a difficulty D (1-10).
   Recall fades as R = (1 + t / (9S))^-1. A good answer when recall was low
   grows S the most; a failed answer shrinks it. The next review is set for
   when recall is predicted to fall to the target: 90% normally, 95% in the
   last three weeks before that unit's exam, and never after the exam.
   v6.21: 90% stays the everyday target, the most efficient point (higher
   costs many more reviews for little gain), with 95% in each exam's final
   three weeks so you walk in at your peak. New and relearned
   points get a short first step (tomorrow, or 3 days if it was easy) before
   the model's longer gaps take over, and each gap is nudged by a day or so
   to the quietest nearby day, so no day piles up with reviews. */
const FSRS_W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
// unprovenMax (v6.39): the longest gap before a written answer on the point has been right on a later day.
// seenMax (v6.43): the longest gap after a review that used only questions you'd already met.
const SRS = { unprovenMax: 7, seenMax: 21, target: 0.9, examTarget: 0.95, examWindow: 21, maxInterval: 365 };
const gradeFromPct = (p) => p >= 90 ? 4 : p >= 65 ? 3 : p >= 35 ? 2 : 1;   // easy, good, hard, again
const recallAt = (t, S) => Math.pow(1 + Math.max(0, t) / (9 * Math.max(S, 0.1)), -1);
const intervalFor = (S, r) => 9 * S * (1 / r - 1);
const initDifficulty = (g) => clamp(FSRS_W[4] - (g - 3) * FSRS_W[5], 1, 10);
function nextMemory(mem, g, elapsed) {
  const w = FSRS_W;
  if (!mem || !(mem.S > 0)) return { S: w[g - 1], D: initDifficulty(g) };
  const R = recallAt(elapsed, mem.S);
  let D = mem.D - w[6] * (g - 3);
  D = clamp(w[7] * initDifficulty(3) + (1 - w[7]) * D, 1, 10);
  let S;
  if (g === 1) S = w[11] * Math.pow(mem.D, -w[12]) * (Math.pow(mem.S + 1, w[13]) - 1) * Math.exp(w[14] * (1 - R));
  else S = mem.S * (1 + Math.exp(w[8]) * (11 - mem.D) * Math.pow(mem.S, -w[9]) * (Math.exp(w[10] * (1 - R)) - 1) * (g === 2 ? w[15] : 1) * (g === 4 ? w[16] : 1));
  return { S: clamp(S, 0.1, 3650), D };
}
// Older saved reviews (SM-2 style) become a memory state: stability from the last gap.
function memoryOf(s) {
  if (!s) return null;
  if (s.S > 0) return { S: s.S, D: s.D || 5 };
  if (!s.last) return null;
  return { S: Math.max(1, s.interval || 1), D: clamp(11 - ((s.ease || 2.5) - 1.3) * 5, 1, 10) };
}
// Predicted chance of recalling a point today (null if never reviewed).
function retrievability(id, day = todayStr()) {
  const s = state.srs[id], mem = memoryOf(s);
  if (!mem || !s.last) return null;
  return recallAt(daysBetween(s.last, day), mem.S);
}
const WRITTEN_SOURCES = ["lesson", "quiz", "timed", "review", "mock", "place", "real"];
// Right today on a written question that was new to you. u: a mark kept against the app's check, so not proof.
function newProof(id, day = todayStr()) { return (state.history[id] || []).some(e => e.d === day && e.un && !e.u && e.p >= 67 && WRITTEN_SOURCES.includes(e.s)); }
function writtenProven(id) {
  const h = state.history[id] || [], first = h.map(e => e.d).sort()[0];
  return h.some(e => (e.q !== undefined || e.s === "real") && WRITTEN_SOURCES.includes(e.s) && e.p >= 67 && !e.u && e.d > first);
}
function updateSrs(id, p) {
  const today = todayStr();
  let s = state.srs[id] || { reps: 0 };
  // Several answers on the same day count as one review, judged on their average,
  // so a 3-question lesson doesn't push the next review weeks away.
  let pSum = p, pN = 1;
  if (s.last === today && s.prev) { pSum += s.pSum || 0; pN += s.pN || 0; s = { ...s.prev }; }
  const prev = { S: s.S, D: s.D, interval: s.interval, reps: s.reps, due: s.due, last: s.last, ease: s.ease };
  const g = gradeFromPct(pSum / pN);
  const mem = nextMemory(memoryOf(s), g, s.last ? daysBetween(s.last, today) : 0);
  // Target recall: higher in the run-up to this point's exam.
  const info = pointInfo(id), exam = info && typeof examDate === "function" ? examDate(info.unit.code) : null;
  const daysLeft = exam ? daysBetween(today, exam) : null;
  const target = daysLeft !== null && daysLeft >= 0 && daysLeft <= SRS.examWindow ? SRS.examTarget : weightedTarget(id);
  // The personal forgetting curve stretches or shortens the gap (see adapt.js).
  const mult = typeof intervalMultiplier === "function" ? intervalMultiplier() : 1;
  let interval = g === 1 ? 1 : Math.max(1, Math.round(intervalFor(mem.S, target) * mult));
  // Learning step: a new or just-relearned point is checked again tomorrow (3 days if it was easy),
  // before the model's longer gaps take over.
  if (!(s.reps > 0)) interval = Math.min(interval, g === 4 ? 3 : 1);
  interval = Math.min(interval, SRS.maxInterval);
  // v6.39: recognising the answer isn't proof it will be there in the exam. Until a written or
  // worked answer on this point has been right on a later day than it was first met, the gap
  // stays at a week or less, however many multiple-choice answers were right.
  if (!writtenProven(id)) interval = Math.min(interval, SRS.unprovenMax);
  // v6.43: getting the same question right again can be memory of the question. Only a right answer
  // to a new one pushes the review further than about three weeks.
  else if (!newProof(id)) interval = Math.min(interval, SRS.seenMax);
  // Spread the load: move the review by up to about 5% to the quietest nearby day.
  interval = balancedInterval(id, today, interval);
  // Always one more review before the exam, if there's room for it.
  if (daysLeft !== null && daysLeft > 2) interval = Math.min(interval, daysLeft - 2);
  Object.assign(s, { S: mem.S, D: mem.D, interval, reps: g === 1 ? 0 : (s.reps || 0) + 1, last: today, due: addDays(today, interval), prev, pSum, pN });
  // A clear miss is retested later the same day (the booster on Today's list), not only tomorrow.
  if (pSum / pN < 50) s.missAt = Date.now(); else delete s.missAt;
  delete s.ease;
  state.srs[id] = s;
}
// Time goes where the marks are: a point the mark schemes reward often is kept at up to 93% recall,
// one they rarely reward at down to 87% (fewer reviews). Unweighted units stay at 90%.
function weightedTarget(id) {
  const w = typeof examWeight === "function" ? examWeight(id) : 1;
  return clamp(SRS.target + (w - 1) * 0.05, SRS.target - 0.03, SRS.target + 0.03);
}
// Load balancing (like FSRS's): gaps of 3 days or more may move by about 5% either way, to the
// day with the fewest reviews already booked, preferring the planned day when it's a tie.
function balancedInterval(id, today, interval) {
  if (interval < 3) return interval;
  const spread = Math.max(1, Math.round(interval * 0.05)), lo = Math.max(2, interval - spread), hi = interval + spread;
  const load = {};
  for (const [k, x] of Object.entries(state.srs)) if (k !== id && x?.due) load[x.due] = (load[x.due] || 0) + 1;
  let best = interval, bestCost = Infinity;
  for (let d = lo; d <= hi; d++) {
    const cost = (load[addDays(today, d)] || 0) + Math.abs(d - interval) * 0.5;
    if (cost < bestCost) { best = d; bestCost = cost; }
  }
  return best;
}
/* A lesson you've really studied (v6.23.2): its teaching finished, or all of its exam questions
   answered from the lesson (on screen or by voice). A single answer elsewhere (a practice quiz, a
   swipe card, a starter or a mock) doesn't count, so reviews, recall and quizzes never ask about a
   lesson you haven't reached. */
function lessonStudied(id) {
  const L = LESSONS[id];
  if (!L) return false;
  if (state.teach?.[id]?.done || state.skip?.[id]?.on) return true;
  if (typeof lessonResult === "function" && lessonResult(id)) return true;
  const asked = new Set((state.history[id] || []).filter(e => e.s === "lesson" && e.q !== undefined).map(e => e.q));
  const core = coreQuestions(id);
  return core.length > 0 && core.every(({ qi }) => asked.has(qi));
}
// Due: the review engine says so, or an answer with help booked a retest (js/attempts.js).
const srsDue = (id) => !!state.srs[id] && state.srs[id].due <= todayStr();
const isDue = (id) => srsDue(id) || (typeof retestDue === "function" && retestDue(id));
const overdueDays = (id) => srsDue(id) ? daysBetween(state.srs[id].due, todayStr()) : 0;

/* ---------- Toasts: short messages at the bottom of the screen ---------- */
function toast(message, kind = "info") {
  let box = $("toasts");
  if (!box) { box = document.createElement("div"); box.id = "toasts"; box.setAttribute("role", "status"); box.setAttribute("aria-live", "polite"); document.body.appendChild(box); }
  const t = document.createElement("div");
  t.className = "toast " + kind;
  t.textContent = message;
  box.appendChild(t);
  setTimeout(() => t.classList.add("out"), kind === "error" ? 6000 : 3000);
  setTimeout(() => t.remove(), kind === "error" ? 6500 : 3500);
}

/* ---------- Tooltips: any element with data-tip shows it on hover or tap ---------- */
function initTooltips() {
  const tip = document.createElement("div");
  tip.className = "tooltip"; tip.setAttribute("aria-hidden", "true");
  document.body.appendChild(tip);
  const show = (e) => {
    const el = e.target.closest?.("[data-tip]");
    if (!el) { tip.style.opacity = 0; return; }
    tip.innerHTML = el.dataset.tip;
    tip.style.opacity = 1;
    const x = e.touches ? e.touches[0].clientX : e.clientX, y = e.touches ? e.touches[0].clientY : e.clientY;
    tip.style.left = clamp(x - tip.offsetWidth / 2, 8, window.innerWidth - tip.offsetWidth - 8) + "px";
    tip.style.top = Math.max(8, y - tip.offsetHeight - 14) + "px";
  };
  document.addEventListener("mousemove", show);
  document.addEventListener("touchstart", show, { passive: true });
  document.addEventListener("scroll", () => tip.style.opacity = 0, true);
}

/* ---------- If anything goes wrong, tell the user and keep going ---------- */
window.addEventListener("error", (e) => { console.error(e.error || e.message); toast("Something went wrong on this screen. Your data is safe.", "error"); });
window.addEventListener("unhandledrejection", (e) => { console.error(e.reason); });
