/* =======================================================================
   PLANNER RULES (v7): old work is cleared before new work starts.

   Nothing here stores a plan. Today's list is worked out from your answers every
   time it's shown, so a lesson, an answer, a mistake, forgetting, a mock or a change
   of hours changes it straight away. This file adds to js/focus.js and js/today.js:
   - Quick check: points you answered once but were never taught. They used to be
     overdue for ever and never shown. Three a day, in any subject. A right answer
     books a proper review; a miss parks the point until its lesson.
   - Learn again: points where you needed a worked example or the answer.
   - Backlog first: today's new lesson waits until overdue work is done. You can
     always choose to start it anyway.

   What matters most is impact(id) in js/mistakes.js:
     weakness (1 - mastery) x how close the exam is (1 to 3) x how often it's examined
   It's a rule of thumb set by hand, not fitted to results.
   ======================================================================= */
const BACKLOG = { checks: 3 };
// Overdue, never taught, and not already waiting for its lesson.
function checkIds(t = todayStr()) {
  return Object.keys(state.srs).filter(id => srsDue(id) && LESSONS[id] && pointInfo(id) && !lessonStudied(id) && urgency(pointInfo(id).unit.code) > 0 && !(state.parked?.[id]?.d >= (state.srs[id].last || "")))
    .sort((a, b) => overdueDays(b) - overdueDays(a) || impact(b) - impact(a));
}
// Called after every unassisted answer: a miss on a point that hasn't been taught waits for its lesson.
function parkCheck(id, p) { if (p < 67 && LESSONS[id] && !lessonStudied(id)) (state.parked ||= {})[id] = { d: todayStr(), at: Date.now() }; }
const checksDone = (t = todayStr()) => state.checkDay?.d === t ? state.checkDay.ids.filter(id => state.srs[id]?.last === t).length : 0;
// Fixed for the day, so the list doesn't refill as you work through it.
function todaysChecks(t = todayStr()) {
  if (state.checkDay?.d !== t) { const ids = checkIds(t).slice(0, BACKLOG.checks); if (!ids.length) return []; state.checkDay = { d: t, ids }; }
  return state.checkDay.ids.filter(id => state.srs[id]?.last !== t && LESSONS[id] && pointInfo(id));
}
function checkStep(t = todayStr()) {
  const left = todaysChecks(t), did = checksDone(t), more = checkIds(t).length;
  if (left.length) return { k: "check", done: false, label: `Quick check: ${areaNames(left)}`, why: `You answered ${left.length === 1 ? "this" : "these"} a while ago, before the lesson. One question each shows what's really there. “I don't know” is a useful answer: it waits for its lesson.` };
  return did ? { k: "check", done: true, label: `${plural(did, "older point")} checked${more ? `, ${more} left for another day` : ""}`, why: "" } : null;
}
function relearnStep(t = todayStr(), subs = null) {
  const id = relearnIds(t).find(i => !subs || subs.includes(pointInfo(i).subjectKey)); if (!id) return null;
  const read = typeof lessonMinutesOn === "function" && lessonMinutesOn(id, t) >= 3;
  return read ? { k: "recheck", key: id, done: false, label: `Now without help: ${LESSONS[id].title}`, why: "One question, from memory. Right, and it goes back to normal reviews." }
    : { k: "relearn", key: id, done: false, label: `Learn again: ${LESSONS[id].title}`, why: "You needed the working last time. Go through it once more, then try one question without help." };
}
// Overdue work that new lessons wait for.
const backlogFirst = (steps) => steps.filter(s => !s.done && ["review", "check", "relearn", "recheck"].includes(s.k));
const backlogSkipped = (t = todayStr()) => state.backlogSkip === t;
function holdNewLessons(steps, t = todayStr()) {
  const first = backlogFirst(steps); if (!first.length || backlogSkipped(t)) return steps;
  const fresh = (s) => !s.done && s.k === "lesson", held = steps.filter(fresh); if (!held.length) return steps;
  held.forEach(s => { s.held = true; s.why = `Opens when ${first.length === 1 ? "the step" : `the ${first.length} steps`} above ${first.length === 1 ? "is" : "are"} done: what's slipping comes before anything new.`; });
  return steps;
}
// The one thing to do now, and why it's first.
function nextAction() {
  const s = todaySteps().find(x => !x.done && !x.held); if (!s) return null;
  return { ...s, why: s.why || "It's the next step on today's list." };
}

/* ---------- Exam dates that can't be right ---------- */
// Several units on one date is a placeholder: real papers are spread over weeks.
function sameDateUnits() {
  const by = {}; upcomingExams().forEach(e => (by[e.date] ||= []).push(e.code));
  const [date, codes] = Object.entries(by).sort((a, b) => b[1].length - a[1].length)[0] || [];
  return codes?.length >= 4 && state.datesOk !== date ? { date, codes } : null;
}
function sameDateCard() {
  const s = sameDateUnits(); if (!s) return "";
  return `<div class="card notice"><div class="grow-1"><strong>${s.codes.length} exams are all set to ${niceDate(s.date)} ${s.date.slice(0, 4)}</strong><p class="muted">Real papers are on different days, and often in different series. The plan decides what's urgent from these dates, so it can't be right until they are.</p></div>
    <div class="row"><button type="button" class="btn primary" data-go-dates="1">Set the real dates</button><button type="button" class="btn ghost" data-dates-ok="${s.date}">Leave it for now</button></div></div>`;
}
function initPlanner() {
  document.addEventListener("click", (e) => {
    const ok = e.target.closest("[data-dates-ok]");
    if (ok) { state.datesOk = ok.dataset.datesOk; save(); ok.closest(".card").remove(); return; }
    if (e.target.closest("[data-go-dates]")) { showTab("plan"); $("unit-picker")?.scrollIntoView({ block: "center" }); return; }
    if (e.target.closest("[data-backlog-skip]")) { state.backlogSkip = todayStr(); save(); refreshToday(); }
  });
}
