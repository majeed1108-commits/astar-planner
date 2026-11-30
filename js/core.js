/* =======================================================================
   CORE: saved data, helpers, dates, activity, spaced repetition, priority
   Every other file uses the functions in here.
   ======================================================================= */

/* ---------- Saved data ----------
   Everything you do is kept in `state` and saved to the browser's
   localStorage after each change. The key stays "v1" so progress from the
   first version of the app carries over. */
const STORAGE_KEY = "astar-planner-v1";

let state = {
  board: "edexcel-ial",
  subject: "biology",
  ratings: {},     // { "bio-t1.0": 3 }  confidence 1-4 per learning point
  plan: null,      // last generated plan
  done: {},        // plan items ticked off
  form: {},        // plan form values (start, exam, hours, units)
  examDates: {},   // { "WBI11": "2027-01-10" }  optional date per unit
  lesson: null,    // lesson you were last on
  answers: {},     // typed answers in lessons
  scores: {},      // marks you gave yourself in lessons
  papers: [],      // logged past papers
  srs: {},         // spaced repetition per point: { ease, interval, reps, due, last }
  activity: {},    // per day: { "2026-11-30": { questions, marks, max, lessons, papers, bio:{...}, chem:{...} } }
  goals: { daily: 10, weeklyPapers: 1 },
  theme: "auto"    // "auto", "light" or "dark"
};

function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function load() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;
  const data = JSON.parse(saved);
  state = Object.assign(state, data);
  state.goals = Object.assign({ daily: 10, weeklyPapers: 1 }, data.goals || {});
}

/* ---------- Small helpers ---------- */
const $ = (id) => document.getElementById(id);
const board = () => BOARDS[state.board];
function escapeHtml(text) {
  return String(text).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const round = (h) => Math.round(h * 2) / 2;   // nearest half hour
const shortSubject = (key) => key === "chemistry" ? "Chem" : "Bio";

/* ---------- Dates (always local time, as "YYYY-MM-DD") ---------- */
function dateStr(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const todayStr = () => dateStr(new Date());
function parseDate(s) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = parseDate(s); d.setDate(d.getDate() + n); return dateStr(d); }
function daysBetween(a, b) { return Math.round((parseDate(b) - parseDate(a)) / 86400000); }
function niceDate(s) { return parseDate(s).toLocaleDateString(undefined, { day: "numeric", month: "short" }); }

/* ---------- Every learning point, with its topic, unit and subject ---------- */
let _points = null, _pointMap = null;
function allPoints() {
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

/* ---------- Ratings ---------- */
const RATING_LABEL = ["Not rated", "Lost", "Shaky", "Okay", "Exam-ready"];
const NEED = { 0: 2.5, 1: 3, 2: 2, 3: 1, 4: 0.3 };   // how much time a rating "needs"
function ratingFromPct(pct) { return pct >= 90 ? 4 : pct >= 65 ? 3 : pct >= 35 ? 2 : 1; }
// After a quiz answer, move the rating towards how you did (not all the way at once).
function nudgeRating(id, pct) {
  const target = ratingFromPct(pct), old = state.ratings[id];
  state.ratings[id] = old ? Math.round((old + target) / 2 + (target > old ? 0.01 : -0.01)) : target;
}

/* ---------- Activity log: powers streaks, goals and statistics ---------- */
function logActivity({ questions = 0, marks = 0, max = 0, lessons = 0, papers = 0, subjectKey = null }) {
  const day = state.activity[todayStr()] ||= { questions: 0, marks: 0, max: 0, lessons: 0, papers: 0 };
  day.questions += questions; day.marks += marks; day.max += max; day.lessons += lessons; day.papers += papers;
  if (subjectKey) {
    const s = day[subjectKey] ||= { questions: 0, marks: 0, max: 0 };
    s.questions += questions; s.marks += marks; s.max += max;
  }
}
const activeDay = (d) => d && (d.questions + d.lessons + d.papers) > 0;

// Days in a row with some revision. Today counts if you've done something;
// if not, the streak from yesterday is still alive until midnight.
function currentStreak() {
  let day = todayStr(), n = 0;
  if (!activeDay(state.activity[day])) day = addDays(day, -1);
  while (activeDay(state.activity[day])) { n++; day = addDays(day, -1); }
  return n;
}
function bestStreak() {
  const days = Object.keys(state.activity).filter(d => activeDay(state.activity[d])).sort();
  let best = 0, run = 0, prev = null;
  days.forEach(d => { run = prev && daysBetween(prev, d) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = d; });
  return best;
}
function sumActivity(fromDay, toDay = todayStr()) {
  const t = { questions: 0, marks: 0, max: 0, lessons: 0, papers: 0, days: 0 };
  Object.entries(state.activity).forEach(([d, a]) => {
    if (d < fromDay || d > toDay) return;
    t.questions += a.questions; t.marks += a.marks; t.max += a.max; t.lessons += a.lessons; t.papers += a.papers;
    if (activeDay(a)) t.days++;
  });
  return t;
}
function weekStart(s = todayStr()) { const d = parseDate(s); return addDays(s, -((d.getDay() + 6) % 7)); }  // Monday

/* ---------- Spaced repetition (a simple version of the SM-2 method) ----------
   Each time you're tested on a point, the gap before its next review grows
   if you did well and resets to 1 day if you didn't. */
function updateSrs(id, pct) {
  const q = pct >= 90 ? 5 : pct >= 65 ? 4 : pct >= 35 ? 3 : 1;
  const s = state.srs[id] || { ease: 2.5, interval: 0, reps: 0 };
  if (q < 3) { s.reps = 0; s.interval = 1; }
  else {
    s.reps += 1;
    s.interval = s.reps === 1 ? 1 : s.reps === 2 ? 3 : Math.round(s.interval * s.ease);
  }
  s.ease = Math.max(1.3, s.ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  s.last = todayStr();
  s.due = addDays(s.last, s.interval);
  state.srs[id] = s;
}
const isDue = (id) => state.srs[id] && state.srs[id].due <= todayStr();
const overdueDays = (id) => isDue(id) ? daysBetween(state.srs[id].due, todayStr()) : 0;

/* ---------- Adaptive priority ----------
   Decides what you should study next. It combines:
   - how weak the point is (your rating),
   - whether it's due for spaced review,
   - whether you dropped marks on its topic in a past paper,
   - how soon the exam for its unit is. */
function unitExamDate(code) { return state.examDates[code] || state.form.exam || null; }
function urgency(code) {
  const date = unitExamDate(code);
  if (!date) return 1;
  const left = daysBetween(todayStr(), date);
  if (left < 0) return 0.2;                       // exam already done
  return 1 + 2 * clamp(1 - left / 120, 0, 1);    // up to 3x in the last 4 months
}
function activeUnitCodes() {
  const chosen = state.form.units || [];
  return chosen.length ? chosen : allUnits().map(u => u.code);
}
function flaggedInPapers(topicId) {
  return state.papers.filter(p => p.weakTopics.includes(topicId)).length;
}
function pointPriority(p) {
  let score = NEED[state.ratings[p.id] || 0] * urgency(p.unit.code);
  if (isDue(p.id)) score += 1.5 * (1 + Math.min(overdueDays(p.id), 14) / 14);
  score += Math.min(flaggedInPapers(p.topic.id), 3) * 0.5;
  return score;
}
// Why a point is on your list, in words.
function priorityReason(p) {
  if (isDue(p.id)) return { tag: "Review due", cls: "due" };
  const r = state.ratings[p.id] || 0;
  const date = unitExamDate(p.unit.code);
  if (date && daysBetween(todayStr(), date) >= 0 && daysBetween(todayStr(), date) <= 30) return { tag: "Exam soon", cls: "soon" };
  if (flaggedInPapers(p.topic.id)) return { tag: "Lost marks in a paper", cls: "weak" };
  if (r === 0) return { tag: "Not started", cls: "new" };
  return { tag: RATING_LABEL[r], cls: "weak" };
}
function rankedPoints({ subjectKey = null, onlyWithLessons = false } = {}) {
  const units = activeUnitCodes();
  return allPoints()
    .filter(p => units.includes(p.unit.code))
    .filter(p => !subjectKey || p.subjectKey === subjectKey)
    .filter(p => !onlyWithLessons || LESSONS[p.id])
    .map(p => ({ ...p, priority: pointPriority(p) }))
    .sort((a, b) => b.priority - a.priority);
}

/* ---------- Readiness: one number for how prepared you are ----------
   Each rating counts as a share of "exam ready". Unrated counts as 0. */
const READY = { 0: 0, 1: 0.1, 2: 0.4, 3: 0.7, 4: 0.95 };
function readiness(points) {
  if (!points.length) return 0;
  return Math.round(points.reduce((s, p) => s + READY[state.ratings[p.id] || 0], 0) / points.length * 100);
}

/* ---------- Tooltip used by charts and badges ----------
   Any element with data-tip="..." shows that text on hover or tap. */
function initTooltips() {
  const tip = document.createElement("div");
  tip.className = "tooltip";
  document.body.appendChild(tip);
  const show = (e) => {
    const el = e.target.closest("[data-tip]");
    if (!el) { tip.style.opacity = 0; return; }
    tip.innerHTML = el.dataset.tip;
    tip.style.opacity = 1;
    const x = (e.touches ? e.touches[0].clientX : e.clientX), y = (e.touches ? e.touches[0].clientY : e.clientY);
    const w = tip.offsetWidth;
    tip.style.left = clamp(x - w / 2, 8, window.innerWidth - w - 8) + "px";
    tip.style.top = (y - tip.offsetHeight - 14) + "px";
  };
  document.addEventListener("mousemove", show);
  document.addEventListener("touchstart", show, { passive: true });
  document.addEventListener("scroll", () => tip.style.opacity = 0, true);
}
