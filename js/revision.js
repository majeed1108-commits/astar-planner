/* =======================================================================
   REVISION ENGINE EXTRAS (version 4)
   - Multiple-choice questions: auto-marked, so they give objective evidence.
   - Confidence: before you see the answer you can say how sure you are.
     Being sure and wrong is the strongest sign of a misconception, so those
     points are pushed to the top of the queue.
   - Timing: how long each answer took, compared with exam pace.
   - Leitner boxes: a simple view of the memory model (FSRS stability).
   - Interleaving: quizzes never put two questions from one topic together
     when they can avoid it, because mixing topics improves long-term recall.
   - Skills readiness, A* trajectory and milestones for the dashboards.
   - A calendar file for daily reminders (phones can't be woken by a web
     app reliably, so the calendar does the reminding).
   ======================================================================= */
const MCQ = Object.assign({}, typeof MCQ_BIO !== "undefined" ? MCQ_BIO : {}, typeof MCQ_CHEM !== "undefined" ? MCQ_CHEM : {}, typeof MCQ_MATHS !== "undefined" ? MCQ_MATHS : {}, typeof MCQ_PHYS !== "undefined" ? MCQ_PHYS : {});
const CONFIDENCE = { 3: "Sure", 2: "Unsure", 1: "Guessing" };
const PACE = { secondsPerMark: 78 };   // about 1.3 minutes per mark in IAL papers

/* ---------- Multiple choice ---------- */
const hasMcq = (id) => !!MCQ[id];
// Extra multiple-choice questions per point (js/mcq-*-more.js), added to the one in MCQ.
const mcqPool = (id) => MCQ[id] ? [MCQ[id], ...((typeof MCQ_MORE !== "undefined" && MCQ_MORE[id]) || [])] : [];
const mcqLast = {};   // the question last shown for each point, so the next one differs
// Options are shuffled every time, so the position of the answer is never a clue.
function mcqItem(id, n) {
  const pool = mcqPool(id);
  if (n === undefined) {
    n = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && n === mcqLast[id]) n = (n + 1) % pool.length;
  }
  mcqLast[id] = n;
  const [q, options, answer, why] = pool[n];
  const order = options.map((_, i) => i).sort(() => Math.random() - 0.5);
  return { type: "mcq", pointId: id, q, options: order.map(i => options[i]), correct: order.indexOf(answer), why, n, of: pool.length };
}

/* ---------- Confidence and misconceptions ---------- */
// Answers where you said you were sure but scored under half.
function confidentMistakes(days = 60) {
  const since = addDays(todayStr(), -days), out = [];
  for (const [id, h] of Object.entries(state.history)) {
    const bad = h.filter(e => e.d >= since && e.cf === 3 && e.p < 50);
    if (!bad.length || !LESSONS[id]) continue;
    const last = h[h.length - 1];
    // Fixed once a later answer is strong.
    if (last && last.p >= 65 && !bad.includes(last)) continue;
    out.push({ id, n: bad.length, last: bad[bad.length - 1].d });
  }
  return out.sort((a, b) => b.n - a.n || b.last.localeCompare(a.last));
}
const isMisconception = (id) => {
  const h = state.history[id] || [];
  const last = h[h.length - 1];
  return !!last && last.cf === 3 && last.p < 50;
};
// How accurate you are at each confidence level: are you well calibrated?
function calibration(days = 60) {
  const since = addDays(todayStr(), -days), by = { 1: [], 2: [], 3: [] };
  for (const h of Object.values(state.history)) for (const e of h) if (e.d >= since && by[e.cf]) by[e.cf].push(e.p);
  const out = {};
  for (const k of [3, 2, 1]) out[k] = by[k].length ? { n: by[k].length, pct: mean(by[k]) } : { n: 0, pct: null };
  return out;
}
function calibrationNote(c = calibration()) {
  if (c[3].n < 5) return "Say how sure you are before checking answers. After a few, this shows whether your confidence matches your marks.";
  if (c[3].pct < 65) {
    const flat = c[1].n >= 5 && c[3].pct - c[1].pct < 10;
    return `When you feel sure you score ${Math.round(c[3].pct)}%${flat ? `, about the same as when guessing (${Math.round(c[1].pct)}%). Feeling sure isn't yet a reliable signal` : ""}. Answers you were sure of but got wrong are where exam marks leak: check them against the mark scheme wording.`;
  }
  if (c[2].n >= 5 && c[2].pct >= 75) return `Your "unsure" answers still score ${Math.round(c[2].pct)}%. You know more than you think, so trust your first answer more.`;
  return `When you feel sure you score ${Math.round(c[3].pct)}%. Your confidence is a good guide to what you know.`;
}

/* ---------- Timing ---------- */
// Seconds per mark on written questions (median, so one long pause doesn't skew it).
function paceStats(days = 60) {
  const since = addDays(todayStr(), -days), per = [];
  for (const [id, h] of Object.entries(state.history)) for (const e of h) {
    if (e.d < since || !e.t || e.q === undefined) continue;
    const q = LESSONS[id]?.questions[e.q];
    if (q) per.push(e.t / q.marks);
  }
  per.sort((a, b) => a - b);
  return per.length ? { n: per.length, median: per[Math.floor(per.length / 2)] } : { n: 0, median: null };
}

/* ---------- Leitner boxes (a view of the memory model) ----------
   Box 1: memory lasts under a day; 2: up to 3 days; 3: up to a week;
   4: up to 3 weeks; 5: longer. A good answer moves a point up, a poor one
   moves it back down, exactly as the spaced-repetition model says. */
const LEITNER = [1, 3, 7, 21];
function leitnerBox(id) {
  const mem = memoryOf(state.srs[id]);
  if (!mem) return 0;
  const i = LEITNER.findIndex(d => mem.S < d);
  return i < 0 ? 5 : i + 1;
}
function leitnerCounts(subjectKey = null) {
  const counts = [0, 0, 0, 0, 0, 0];
  allPoints().forEach(p => { if (LESSONS[p.id] && (!subjectKey || p.subjectKey === subjectKey)) counts[leitnerBox(p.id)]++; });
  return counts;   // index 0 = not started
}

/* ---------- Interleaving ----------
   Reorder so neighbouring questions come from different topics where possible. */
function interleave(items, topicOf) {
  const left = items.slice(), out = [];
  while (left.length) {
    const prev = out.length ? topicOf(out[out.length - 1]) : null;
    let i = left.findIndex(x => topicOf(x) !== prev);
    if (i < 0) i = 0;
    out.push(left.splice(i, 1)[0]);
  }
  return out;
}

/* ---------- Skills readiness ----------
   Accuracy on each skill the exam tests, from your own answers. The 80% line
   is a rough guide to A*-level answers, not an official boundary. */
const SKILLS = [
  { key: "recall", label: "Recall and definitions", kinds: ["recall", "card", "mcq"] },
  { key: "written", label: "Explaining and describing", kinds: ["describe", "explain", "compare"] },
  { key: "calc", label: "Calculations and equations", kinds: ["calc", "equation"] },
  { key: "apply", label: "Data, practical and evaluation", kinds: ["data", "practical", "evaluate"] },
  { key: "timed", label: "Under timed conditions", source: ["timed", "mock"] }
];
const SKILL_TARGET = 80;
function skillStats(days = 90, subjectKey = null) {
  const since = addDays(todayStr(), -days), by = Object.fromEntries(SKILLS.map(s => [s.key, []]));
  for (const [id, h] of Object.entries(state.history)) {
    const p = pointInfo(id);
    if (!p || (subjectKey && p.subjectKey !== subjectKey)) continue;
    for (const e of h) {
      if (e.d < since) continue;
      const k = answerKind(id, e);
      for (const s of SKILLS) if ((s.source && [].concat(s.source).includes(e.s)) || (k && s.kinds?.includes(k))) by[s.key].push(e.p);
    }
  }
  return SKILLS.map(s => ({ ...s, n: by[s.key].length, pct: by[s.key].length ? mean(by[s.key]) : null }));
}

/* ---------- Trajectory ----------
   A straight-line trend through the last 6 weeks of readiness, projected to
   your last exam. Only shown with at least 2 weeks of readings, and always
   labelled as a projection, not a promise. */
function readinessTrajectory(subjectKey = null) {
  const key = subjectKey || "overall";
  const since = addDays(todayStr(), -42);
  const pts = Object.entries(state.readinessLog).filter(([d, v]) => d >= since && typeof v[key] === "number").sort(([a], [b]) => a.localeCompare(b));
  if (pts.length < 5 || daysBetween(pts[0][0], pts[pts.length - 1][0]) < 14) return null;
  const xs = pts.map(([d]) => daysBetween(pts[0][0], d)), ys = pts.map(([, v]) => v[key]);
  const mx = mean(xs), my = mean(ys);
  const sxx = xs.reduce((s, x) => s + (x - mx) ** 2, 0);
  if (!sxx) return null;
  const slope = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / sxx;   // points per day
  const exams = upcomingExams();
  const last = exams.length ? exams[exams.length - 1].date : null;
  const days = last ? daysBetween(todayStr(), last) : null;
  const now = ys[ys.length - 1];
  return { slope, perWeek: slope * 7, now, days, examDate: last, projected: days !== null ? Math.round(clamp(now + slope * days, 0, 100)) : null };
}

/* ---------- Milestones ----------
   Earned from real evidence only. New ones are announced once. */
function totalAnswers() { return Object.values(state.history).reduce((s, h) => s + h.length, 0) + (state.trimmed || 0); }
const MILESTONES = [
  { key: "a10", label: "First 10 answers", test: () => totalAnswers() >= 10 },
  { key: "a100", label: "100 answers", test: () => totalAnswers() >= 100 },
  { key: "a500", label: "500 answers", test: () => totalAnswers() >= 500 },
  { key: "w1", label: "First week on target", test: () => weeksOnTarget().n >= 1 },
  { key: "w4", label: "4 weeks on target", test: () => weeksOnTarget().n >= 4 },
  { key: "w12", label: "12 weeks on target", test: () => weeksOnTarget().n >= 12 },
  { key: "p1", label: "First past paper logged", test: () => state.papers.length >= 1 },
  { key: "p10", label: "10 past papers", test: () => state.papers.length >= 10 },
  { key: "topic", label: "First topic mastered", test: () => allUnits().some(u => u.topics.some(t => t.points.length && t.points.every((_, i) => pointMastery(`${t.id}.${i}`).m >= 0.8))) },
  { key: "box5", label: "10 points in long-term memory", test: () => leitnerCounts()[5] >= 10 },
  { key: "fix", label: "Fixed a misconception", test: () => Object.values(state.history).some(h => h.some((e, i) => e.cf === 3 && e.p < 50 && h.slice(i + 1).some(x => x.p >= 80))) },
  { key: "unit", label: "Evidence on every point in a unit", test: () => allUnits().some(u => { const pr = unitPrediction(u.code); return pr.coverage >= 0.999; }) }
];
function milestones() {
  const got = state.milestones || {};
  return MILESTONES.map(m => { let ok = !!got[m.key]; if (!ok) { try { ok = m.test(); } catch { ok = false; } } return { ...m, earned: ok, date: got[m.key] || null }; });
}
// Called after saving progress: records and announces anything newly earned.
function checkMilestones() {
  state.milestones ||= {};
  const fresh = milestones().filter(m => m.earned && !state.milestones[m.key]);
  fresh.forEach(m => state.milestones[m.key] = todayStr());
  if (fresh.length) { save(); toast(`Milestone: ${fresh.map(m => m.label).join(", ")}`); }
  return fresh;
}

/* ---------- Reminders (calendar file) ---------- */
function icsDate(d) { return d.replace(/-/g, ""); }
function icsEscape(s) { return String(s).replace(/[\\;,]/g, m => "\\" + m).replace(/\n/g, "\\n"); }
const GO_URL = "https://majeed1108-commits.github.io/astar-planner/#go";
function reminderCalendar({ time = "18:00", minutes = 30 } = {}) {
  const [hh, mm] = time.split(":").map(Number);
  const start = `${icsDate(todayStr())}T${String(hh).padStart(2, "0")}${String(mm).padStart(2, "0")}00`;
  const endMin = hh * 60 + mm + minutes;
  const end = `${icsDate(endMin >= 1440 ? addDays(todayStr(), 1) : todayStr())}T${String(Math.floor(endMin / 60) % 24).padStart(2, "0")}${String(endMin % 60).padStart(2, "0")}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const ev = (uid, lines) => ["BEGIN:VEVENT", `UID:${uid}@astar-coach`, `DTSTAMP:${stamp}`, ...lines, "END:VEVENT"];
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//A* Coach//EN", "CALSCALE:GREGORIAN"];
  lines.push(...ev("daily-study", [`DTSTART:${start}`, `DTEND:${end}`, "RRULE:FREQ=DAILY", `SUMMARY:${icsEscape("A* Coach: today's revision")}`,
    `DESCRIPTION:${icsEscape("Tap to start straight away: " + GO_URL)}`, `URL:${GO_URL}`, "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Revision time", "TRIGGER:-PT0M", "END:VALARM"]));
  for (const e of upcomingExams()) {
    lines.push(...ev("exam-" + e.code, [`DTSTART;VALUE=DATE:${icsDate(e.date)}`, `DTEND;VALUE=DATE:${icsDate(addDays(e.date, 1))}`, `SUMMARY:${icsEscape(e.code + " exam: " + e.unit.title)}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEscape(e.code + " exam in one week")}`, "TRIGGER:-P7D", "END:VALARM"]));
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}
function downloadReminders(opts) {
  const blob = new Blob([reminderCalendar(opts)], { type: "text/calendar" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "astar-coach-reminders.ics";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
