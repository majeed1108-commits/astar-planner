/* =======================================================================
   SMART QUIZ
   Builds a quiz from your weakest and most overdue points. It mixes:
   - exam-style questions (from the lessons), which you self-mark, and
   - quick-recall cards made automatically from the lesson notes: a key
     term is blanked out of a sentence and you recall it.
   Each answer updates the point's rating and its next review date.
   Everything runs on your phone; no internet or AI service is needed.
   ======================================================================= */
let quiz = null;   // the quiz in progress (not saved; finishing it saves results)

// Make quick-recall cards from a lesson: find notes that contain a key term
// and blank the term out.
function makeCards(id) {
  const L = LESSONS[id], cards = [];
  L.terms.forEach(term => {
    const t = term.split(" / ")[0].trim();
    if (t.length < 4) return;
    const pattern = new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    const note = L.notes.find(n => pattern.test(n));
    if (!note) return;
    cards.push({ type: "card", pointId: id, front: note.replace(pattern, "______"), back: note.match(pattern)[0], full: note });
  });
  return cards;
}

// Weighted random pick: higher priority = more likely, but not always the same order.
function weightedPick(items, n) {
  const pool = items.map(it => ({ it, key: Math.pow(Math.random(), 1 / Math.max(0.05, it.priority * it.priority)) }));
  return pool.sort((a, b) => b.key - a.key).slice(0, n).map(x => x.it);
}

function buildQuiz({ subjectKey = null, length = 10, mode = "smart", topicId = null, unitCode = null }) {
  let candidates = rankedPoints({ subjectKey, onlyWithLessons: true });
  if (topicId) candidates = allPoints().filter(p => p.topic.id === topicId && LESSONS[p.id]).map(p => ({ ...p, priority: pointPriority(p) }));
  if (unitCode) candidates = allPoints().filter(p => p.unit.code === unitCode && LESSONS[p.id]).map(p => ({ ...p, priority: pointPriority(p) }));
  // In smart mode focus on the top of the list (weak, due, exam soon).
  if (mode === "smart" && !topicId && !unitCode) candidates = candidates.slice(0, Math.max(length * 3, 30));
  const chosen = weightedPick(candidates, length);
  return chosen.map(p => {
    const cards = makeCards(p.id);
    const useCard = mode === "cards" || (mode === "smart" && cards.length && Math.random() < 0.3);
    if (useCard && cards.length) return cards[Math.floor(Math.random() * cards.length)];
    const qs = LESSONS[p.id].questions;
    return { type: "exam", pointId: p.id, qi: Math.floor(Math.random() * qs.length) };
  });
}

function startQuiz(options) {
  const items = buildQuiz(options);
  showTab("quiz");
  if (!items.length) { $("quiz-area").innerHTML = '<div class="card"><p>No questions match. Try another subject or unit.</p></div>'; return; }
  quiz = { items, i: 0, shown: false, results: [] };
  renderQuizItem();
}

function renderQuizItem() {
  if (!quiz) { $("quiz-area").innerHTML = ""; return; }
  if (quiz.i >= quiz.items.length) return renderQuizSummary();
  const it = quiz.items[quiz.i], p = pointInfo(it.pointId), L = LESSONS[it.pointId];
  const progress = `<div class="progress"><span style="width:${quiz.i / quiz.items.length * 100}%"></span></div>
    <p class="eyebrow">Question ${quiz.i + 1} of ${quiz.items.length} · ${shortSubject(p.subjectKey)} · ${escapeHtml(p.unit.code)} · ${escapeHtml(L.title)}</p>`;
  let body;
  if (it.type === "exam") {
    const q = L.questions[it.qi];
    body = `<p class="q">${escapeHtml(q.q)} <span class="muted">[${q.marks} mark${q.marks > 1 ? "s" : ""}]</span></p>
      <textarea id="quiz-answer" placeholder="Write your answer, then reveal the mark scheme"></textarea>
      ${quiz.shown ? `<div class="ms"><strong>Mark scheme</strong>${listHtml(q.ms)}
         <div class="score">Marks you got: ${Array.from({ length: q.marks + 1 }, (_, m) => `<button class="btn small" data-qm="${m}">${m}</button>`).join("")}</div></div>`
       : `<button class="btn primary" id="quiz-reveal">Show mark scheme</button>`}`;
  } else {
    body = `<p class="tag-line"><span class="pill">Quick recall</span> Fill the blank:</p>
      <p class="q">${escapeHtml(it.front)}</p>
      ${quiz.shown ? `<div class="ms"><strong>Answer: ${escapeHtml(it.back)}</strong><p class="muted">${escapeHtml(it.full)}</p>
         <div class="score"><button class="btn small" data-card="0">Not yet</button><button class="btn small" data-card="1">Got it</button></div></div>`
       : `<button class="btn primary" id="quiz-reveal">Show answer</button>`}`;
  }
  $("quiz-area").innerHTML = `<div class="card quiz-card">${progress}${body}
    <p class="muted small-print">Each answer updates this point's rating and when it comes back for review.</p>
    <button class="btn ghost" id="quiz-stop">End quiz</button></div>`;
}

function answerQuiz(got, max) {
  const it = quiz.items[quiz.i], pct = got / max * 100, p = pointInfo(it.pointId);
  const before = state.ratings[it.pointId] || 0;
  updateSrs(it.pointId, pct);
  nudgeRating(it.pointId, pct);
  logActivity({ questions: 1, marks: got, max, subjectKey: p.subjectKey });
  quiz.results.push({ pointId: it.pointId, got, max, before, after: state.ratings[it.pointId] });
  save();
  quiz.i++; quiz.shown = false;
  renderQuizItem();
}

function renderQuizSummary() {
  if (!quiz.results.length) { quiz = null; $("quiz-area").innerHTML = ""; return; }
  const got = quiz.results.reduce((s, r) => s + r.got, 0), max = quiz.results.reduce((s, r) => s + r.max, 0);
  const pct = max ? Math.round(got / max * 100) : 0;
  const weak = quiz.results.filter(r => r.got / r.max < 0.65);
  const up = quiz.results.filter(r => r.before && r.after > r.before).length;
  const fresh = quiz.results.filter(r => !r.before).length;
  $("quiz-area").innerHTML = `<div class="card">
    <h2>Quiz complete: ${pct}%</h2>
    <p>${got} of ${max} marks. ${up} point${up === 1 ? "" : "s"} moved up a rating${fresh ? `, ${fresh} rated for the first time` : ""}. Each one is now scheduled for review.</p>
    ${weak.length ? `<h3>Go back over these</h3><ul class="list">${[...new Set(weak.map(r => r.pointId))].map(id =>
      `<li><span>${escapeHtml(LESSONS[id].title)}</span><button class="chip-btn" data-learn="${id}">Learn</button></li>`).join("")}</ul>`
      : "<p>Nothing scored under 65%. Well done.</p>"}
    <p><button class="btn primary" id="quiz-again">Another smart quiz</button></p></div>`;
  quiz = null;
  renderTodayIfVisible();
}

function initQuiz() {
  $("quiz-unit").innerHTML = '<option value="">Any unit (smart pick)</option>' +
    allUnits().filter(u => u.topics.some(t => LESSONS[t.id + ".0"])).map(u => `<option value="${u.code}">${u.code} · ${escapeHtml(u.subject)}</option>`).join("");
  $("quiz-start").addEventListener("click", () => startQuiz({
    subjectKey: $("quiz-subject").value || null,
    length: Number($("quiz-length").value),
    mode: $("quiz-mode").value,
    unitCode: $("quiz-unit").value || null
  }));
  $("quiz-area").addEventListener("click", (e) => {
    if (e.target.dataset.learn) return openLesson(e.target.dataset.learn);
    if (e.target.id === "quiz-again") return startQuiz({ length: 10 });
    if (!quiz) return;
    if (e.target.id === "quiz-reveal") { quiz.shown = true; renderQuizItem(); }
    if (e.target.id === "quiz-stop") { quiz.items = quiz.items.slice(0, quiz.i); renderQuizItem(); }
    if (e.target.dataset.qm !== undefined) answerQuiz(Number(e.target.dataset.qm), LESSONS[quiz.items[quiz.i].pointId].questions[quiz.items[quiz.i].qi].marks);
    if (e.target.dataset.card !== undefined) answerQuiz(Number(e.target.dataset.card), 1);
  });
}
