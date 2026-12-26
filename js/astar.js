/* =======================================================================
   A* PAPER LEVEL (v6.26): what the real paper asks on each lesson's point.
   Data: ASTAR[pointId] = { ask, win, lose, qs } in js/astar-*.js, written
   from Pearson's papers, mark schemes and specification (never copied).
   This file, loaded straight after the data:
   - adds each lesson's A* questions after its other questions, marked
     x: 1. They are used everywhere questions are (quizzes, mocks, timed
     questions), but a lesson still counts as finished without them, so
     nothing you've finished is undone;
   - marks questions that belong to a later unit (later: "..."). They stay
     in the list so saved scores never move, but are never asked in quizzes
     or mocks and never needed to finish the lesson.
   ======================================================================= */
var ASTAR = window.ASTAR || {};
// Pearson's specification (statement 1.5) says titration calculations are not required in
// Chemistry Unit 1. They are examined from Unit 2, in the lesson on acid-base titrations.
const LATER_QUESTIONS = { "chem-amounts.4": { qs: [0, 1, 2], note: "Unit 2 (acid-base titrations)" } };

Object.entries(LATER_QUESTIONS).forEach(([id, { qs, note }]) => qs.forEach(i => { LESSONS[id].questions[i].later = note; }));
Object.entries(ASTAR).forEach(([id, a]) => {
  if (!LESSONS[id]) throw new Error("astar: no lesson " + id);
  LESSONS[id].questions.push(...a.qs.map(q => ({ ...q, x: 1 })));
});

// The questions a lesson needs before it counts as finished.
const isCoreQ = (q) => !q.x && !q.later;
const coreQuestions = (id) => LESSONS[id].questions.map((q, qi) => ({ q, qi })).filter(o => isCoreQ(o.q));
// A* questions on a point that you haven't answered anywhere yet.
function astarLeft(id) {
  const seen = new Set((state.history[id] || []).map(e => e.q));
  return (LESSONS[id]?.questions || []).map((q, qi) => qi).filter(qi => LESSONS[id].questions[qi].x && !seen.has(qi) && state.scores[id + "#" + qi] === undefined);
}

// "What the real paper asks": three short lists above the exam questions.
function astarExamHtml(id) {
  const a = ASTAR[id];
  if (!a) return "";
  const row = (h, xs) => `<h5>${h}</h5><ul>${xs.map(x => `<li>${teachText(x)}</li>`).join("")}</ul>`;
  return `<section class="box astar-exam" aria-labelledby="ax-h"><h4 id="ax-h">What the real paper asks</h4>
    ${row("How it comes up", a.ask)}${row("What wins the marks", a.win)}${row("What loses them", a.lose)}</section>`;
}
