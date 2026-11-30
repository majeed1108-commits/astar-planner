/* =======================================================================
   LEARN: one lesson per learning point, with self-marked questions.
   When every question in a lesson is marked:
   - your percentage sets the point's rating (90%+ = 4, 65%+ = 3, 35%+ = 2, else 1)
   - the point is scheduled for spaced review
   ======================================================================= */
const lessonIds = () => Object.keys(LESSONS).filter(id => pointInfo(id));
const revealed = new Set();   // mark schemes shown on screen (not saved)

function renderLessonSelect() {
  const groups = {};
  lessonIds().forEach(id => {
    const p = pointInfo(id);
    (groups[`${p.unit.code} · ${p.topic.title}`] ||= []).push(
      `<option value="${id}">${state.scores[id + "#0"] !== undefined && lessonResult(id) ? "✓ " : ""}${escapeHtml(LESSONS[id].title)}</option>`);
  });
  $("lesson-select").innerHTML = Object.entries(groups).map(([t, opts]) =>
    `<optgroup label="${escapeHtml(t)}">${opts.join("")}</optgroup>`).join("");
  if (!state.lesson || !LESSONS[state.lesson]) state.lesson = lessonIds()[0];
  $("lesson-select").value = state.lesson;
  const done = lessonIds().filter(lessonResult).length;
  $("lesson-progress").textContent = `${done} of ${lessonIds().length} lessons completed`;
}

const listHtml = (items) => "<ul>" + items.map(x => `<li>${escapeHtml(x)}</li>`).join("") + "</ul>";

function renderLesson() {
  const id = state.lesson, L = LESSONS[id], p = pointInfo(id);
  if (!L || !p) { $("lesson").innerHTML = '<p class="muted">No lessons for this board yet.</p>'; return; }
  const questions = L.questions.map((q, qi) => {
    const qid = id + "#" + qi, got = state.scores[qid];
    const shown = got !== undefined || revealed.has(qid);
    const scoreButtons = Array.from({ length: q.marks + 1 }, (_, m) =>
      `<button class="btn small ${got === m ? "on" : ""}" data-score="${qid}" data-m="${m}">${m}</button>`).join("");
    return `<div class="question">
      <p><strong>Q${qi + 1}.</strong> ${escapeHtml(q.q)} <span class="muted">[${q.marks} mark${q.marks > 1 ? "s" : ""}]</span></p>
      <textarea data-answer="${qid}" placeholder="Write your answer here first...">${escapeHtml(state.answers[qid] || "")}</textarea>
      ${shown ? `<div class="ms"><strong>Mark scheme</strong> <span class="muted">(one mark per point, up to ${q.marks})</span>${listHtml(q.ms)}
                 <div class="score">How many marks did you get? ${scoreButtons}</div></div>`
              : `<p><button class="btn" data-reveal="${qid}">Show mark scheme</button></p>`}
    </div>`;
  }).join("");

  const result = lessonResult(id);
  $("lesson").innerHTML = `
    <p class="eyebrow">${escapeHtml(p.unit.code)} · ${escapeHtml(p.topic.title)}</p>
    <h2>${escapeHtml(L.title)}</h2>
    <p class="muted">Spec point (paraphrased): ${escapeHtml(p.text)}</p>
    <h3>Notes</h3>${listHtml(L.notes)}
    <h3>Key terms</h3><div class="chips">${L.terms.map(t => `<span>${escapeHtml(t)}</span>`).join("")}</div>
    <div class="box tip"><strong>Phrases that earn marks</strong>${listHtml(L.examiner)}</div>
    <div class="box warn"><strong>Common mistake:</strong> ${escapeHtml(L.mistake)}</div>
    <h3>Exam-style questions</h3>${questions}
    ${result ? `<div class="box good"><strong>You scored ${result.got}/${result.max} (${result.pct}%).</strong> Rating set to ${result.rating} (${RATING_LABEL[result.rating]}). Next review: ${niceDate(state.srs[id]?.due || todayStr())}.</div>` : ""}
    <p><button class="btn" data-quiz-topic="${p.topic.id}">Quiz me on this topic</button></p>`;
}

// Total up a lesson once every question has a score; null until then.
function lessonResult(id) {
  const qs = LESSONS[id].questions;
  const scores = qs.map((_, qi) => state.scores[id + "#" + qi]);
  if (scores.some(s => s === undefined)) return null;
  const got = scores.reduce((a, b) => a + b, 0), max = qs.reduce((a, q) => a + q.marks, 0);
  const pct = Math.round(got / max * 100);
  return { got, max, pct, rating: ratingFromPct(pct) };
}

function openLesson(id) {
  state.lesson = id; save();
  showTab("learn");
  $("lesson-select").value = id;
  renderLesson();
  window.scrollTo(0, 0);
}

function initLearn() {
  $("lesson-select").addEventListener("change", (e) => openLesson(e.target.value));
  $("lesson-prev").addEventListener("click", () => {
    const ids = lessonIds(), i = ids.indexOf(state.lesson);
    if (i > 0) openLesson(ids[i - 1]);
  });
  $("lesson-next").addEventListener("click", () => {
    const ids = lessonIds(), i = ids.indexOf(state.lesson);
    if (i < ids.length - 1) openLesson(ids[i + 1]);
  });
  $("lesson").addEventListener("input", (e) => {
    if (e.target.dataset.answer) { state.answers[e.target.dataset.answer] = e.target.value; save(); }
  });
  $("lesson").addEventListener("click", (e) => {
    const d = e.target.dataset;
    if (d.quizTopic) return startQuiz({ topicId: d.quizTopic, length: 5 });
    if (d.reveal) { revealed.add(d.reveal); renderLesson(); }
    if (d.score) {
      const id = d.score.split("#")[0], qi = Number(d.score.split("#")[1]);
      const first = state.scores[d.score] === undefined;
      const wasComplete = !!lessonResult(id);
      state.scores[d.score] = Number(d.m);
      // Count it towards today's activity the first time you mark a question.
      if (first) logActivity({ questions: 1, marks: Number(d.m), max: LESSONS[id].questions[qi].marks, subjectKey: pointInfo(id).subjectKey });
      const result = lessonResult(id);
      if (result) {
        state.ratings[id] = result.rating;   // feeds the checklist, plan and dashboard
        updateSrs(id, result.pct);
        if (!wasComplete) logActivity({ lessons: 1 });
      }
      save(); renderLesson(); renderLessonSelect();
    }
  });
}
