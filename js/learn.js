/* =======================================================================
   LEARN: a lesson for every learning point, and the topic map.
   Marking a lesson question records evidence for that point, which the
   Readiness Engine uses straight away.
   ======================================================================= */
const lessonIds = () => Object.keys(LESSONS).filter(id => pointInfo(id));
const scopedLessonIds = () => lessonIds().filter(inScope);   // lessons in the current subject space

// A lesson's total once every question has a score; null until then.
function lessonResult(id) {
  const core = coreQuestions(id), qs = core.map(o => o.q);   // A* extras and later-unit questions aren't needed
  const scores = core.map(o => state.scores[id + "#" + o.qi]);
  if (scores.some(s => s === undefined)) return null;
  const got = scores.reduce((a, b) => a + b, 0), max = qs.reduce((a, q) => a + q.marks, 0);
  return { got, max, pct: Math.round(got / max * 100) };
}

/* ---------- Starred lessons ----------
   Star a hard lesson, move on, and come back to it from Learn > Starred.
   Unstarring keeps a record (on: false) so the change reaches your other devices. */
const isStarred = (id) => !!state.stars?.[id]?.on;
const starredIds = () => lessonIds().filter(isStarred).sort((a, b) => state.stars[b].at - state.stars[a].at);   // newest first
function starButtonHtml(id, withText = false) {
  const on = isStarred(id);
  return `<button type="button" class="star-btn ${withText ? "btn" : "icon-btn"}" data-star="${id}" aria-pressed="${on}" aria-label="Star this lesson: ${escapeHtml(LESSONS[id].title)}">${icon("star")}${withText ? `<span class="star-text">${on ? "Starred" : "Star to come back to"}</span>` : ""}</button>`;
}
function toggleStar(id) {
  (state.stars ||= {})[id] = { on: !isStarred(id), at: Date.now() };
  save();
  // Buttons change in place: redrawing would close open boxes, and in the list a mis-tap can be tapped back.
  document.querySelectorAll(`[data-star="${id}"]`).forEach(b => {
    b.setAttribute("aria-pressed", isStarred(id));
    const t = b.querySelector(".star-text");
    if (t) t.textContent = isStarred(id) ? "Starred" : "Star to come back to";
  });
  renderStarCount();
}
function renderStarCount() {
  const n = starredIds().filter(inScope).length;
  $("starred-count").textContent = n ? ` (${n})` : "";
}
function renderStarred() {
  const all = starredIds(), ids = all.filter(inScope), others = all.length - ids.length;
  renderStarCount();
  $("starred").innerHTML = `<div class="card"><h3>Starred lessons</h3>
    <p class="muted">${ids.length ? "The ones you marked to come back to, newest first. Tap the star again once a lesson makes sense." : "Nothing starred yet. When a lesson is hard, tap its star and move on. It will be waiting here."}</p>
    ${ids.length ? `<ul class="ls-list">${ids.map(id => { const s = lessonStatus(id); return `<li class="star-row">
      <button type="button" class="ls-item" data-open-lesson="${id}"><span class="ls-title"><span class="star-unit">${escapeHtml(pointInfo(id).unit.code)}</span>${escapeHtml(LESSONS[id].title)}</span><span class="ls-status ${s.cls}">${s.text}</span></button>${starButtonHtml(id)}</li>`; }).join("")}</ul>` : ""}
    ${others ? `<p class="muted small">${plural(others, "more starred lesson")} in your other subjects. Switch subject at the top to see ${others === 1 ? "it" : "them"}.</p>` : ""}</div>`;
}

function renderLessonSelect() {
  renderStarred();
  const groups = {};
  lessonIds().forEach(id => {
    const p = pointInfo(id);
    (groups[`${p.unit.code} · ${p.topic.title}`] ||= []).push(
      `<option value="${id}">${lessonResult(id) ? "✓ " : ""}${escapeHtml(LESSONS[id].title)}</option>`);
  });
  $("lesson-select").innerHTML = Object.entries(groups).map(([t, opts]) =>
    `<optgroup label="${escapeHtml(t)}">${opts.join("")}</optgroup>`).join("");
  if (!state.lesson || !LESSONS[state.lesson] || !pointInfo(state.lesson) || !inScope(state.lesson)) state.lesson = scopedLessonIds()[0];
  $("lesson-select").value = state.lesson;
  const cp = pointInfo(state.lesson), cs = lessonStatus(state.lesson);
  $("lesson-pick-unit").textContent = `${cp.unit.code} · ${cp.topic.title}`;
  $("lesson-pick-title").textContent = LESSONS[state.lesson].title;
  $("lesson-pick-status").className = "lp-status ls-status " + cs.cls;
  $("lesson-pick-status").textContent = cs.text;
  const done = scopedLessonIds().filter(lessonResult).length, total = scopedLessonIds().length;
  $("lesson-progress").textContent = `${done} of ${total} lessons completed`;
  $("lesson-meter").style.width = (done / total * 100) + "%";
}

/* One lesson question, in the order marking.js sets out: answer, lock, mark, correct. */
function lessonAnswerHtml(id, qi, q, num) {
  const qid = id + "#" + qi, got = state.scores[qid], open = openTryKey(qid), last = triesOf(qid).pop();
  if (open) {
    const t = state.tries[open];
    const b = startMarkBox("L|" + qid, { qid, q, text: t.a, tryKey: open, done: (m, info) => scoreLessonQuestion(qid, m, info) });
    if (b.right === undefined) b.right = numberRight(q, t.a, answerChecks[qid]?.result ? answerChecks[qid].result.status === "right" : null);
    return markBoxHtml("L|" + qid);
  }
  if (got === undefined) return `<div class="prelock"><label class="sr-only" for="ans-${qi}">Your answer to question ${num}</label>
      <textarea id="ans-${qi}" data-answer="${qid}" placeholder="${q.check || q.worked ? "Write your working. On paper? Type your main steps and final answer here" : "Write your answer. On paper? Type your main points here"}">${escapeHtml(state.answers[qid] || "")}</textarea>
      ${answerCheckHtml(qid, q)}
      <div class="row"><button class="btn primary" data-reveal="${qid}">Lock in my answer and check</button><span class="muted small">Not sure? Write what you can, or leave it empty.</span></div>${stuckHtml(qid)}</div>`;
  const text = last ? state.tries[last].a : state.answers[qid] || "";
  return `<div class="first-answer"><p class="eyebrow">Your first answer</p><p class="fa-text">${text.trim() ? escapeHtml(text).replace(/\n/g, "<br>") : `<span class="muted">Left empty</span>`}</p></div>
    <div class="ms"><p class="marked-line"><strong>${got} of ${plural(q.marks, "mark")}</strong> ${isNoAnswer(text) ? "" : `<button class="link small" data-remark="${qid}">Mark it again</button>`}</p>${last && state.tries[last].h ? `<p class="helped-note">${helpedText(state.tries[last].h)}</p>` : ""}${last ? doubtHtml(last) : ""}
      <strong>Mark scheme</strong> <span class="muted">(${q.levels ? "indicative content" : "one mark per point"}, up to ${q.marks})</span>${msLegend(q)}${listHtml(q.ms)}${solutionHtml(q)}</div>
    ${got < q.marks ? `<details class="explain-wrap" open><summary>Why marks were lost</summary>${last ? causeHtml(last) : ""}${explainHtml(id, qi, got)}</details>` : ""}
    ${last ? fixHtml(last) : ""}`;
}
// Lock the answer. Nothing written (or "I don't know") is 0 straight away; otherwise the mark box opens.
function lockLessonAnswer(qid) {
  const [id, qi] = qid.split("#"), q = LESSONS[id].questions[qi], box = document.querySelector(`[data-answer="${CSS.escape(qid)}"]`);
  const typed = box ? box.value : state.answers[qid] || "", fin = finalAnswerOf(qid, q), text = withFinal(typed, fin.text);
  state.answers[qid] = typed;
  const key = lockTry(qid, text, "lesson");
  if (isNoAnswer(text)) { zeroTry(key, q.marks); return scoreLessonQuestion(qid, 0, { tryKey: key, blank: 1 }); }
  const auto = state.tries[key].h === 3 ? null : autoMark(q, text, numberRight(q, text, fin.right));
  if (auto !== null) { autoTry(key, auto, q.marks); return scoreLessonQuestion(qid, auto, { tryKey: key, am: 1 }); }
  save(); renderLesson();
  document.querySelector(`[data-mark-box="${CSS.escape("L|" + qid)}"] .mb-pt`)?.focus({ preventScroll: true });
}
function renderLesson() {
  const id = state.lesson, L = LESSONS[id], p = pointInfo(id);
  if (!L || !p) { $("lesson").innerHTML = '<p class="muted">No lessons here yet.</p>'; return; }
  const pm = pointMastery(id), srs = state.srs[id];
  // Numbered in the order shown: questions for a later unit come last.
  const shownAs = L.questions.map((_, i) => i).sort((a, b) => !!L.questions[a].later - !!L.questions[b].later || a - b);
  const cards = L.questions.map((q, qi) => {
    const num = shownAs.indexOf(qi) + 1;
    const qid = id + "#" + qi, got = state.scores[qid];
    return `<div class="question">
      <div class="q-text"><strong>Q${num}.</strong> ${questionHtml(q)} <span class="marks">[${q.marks}]</span></div>
      ${lessonAnswerHtml(id, qi, q, num)}
    </div>`;
  });
  const pickCards = (f) => cards.filter((_, qi) => f(L.questions[qi])).join("");
  const questions = pickCards(isCoreQ), later = pickCards(q => q.later), stars = pickCards(q => q.x);
  const starAll = L.questions.filter(q => q.x).length, starLeft = astarLeft(id).length;

  const result = lessonResult(id);
  $("lesson").innerHTML = `
    <div class="lesson-head">
      <div><p class="eyebrow">${escapeHtml(p.unit.code)} · ${escapeHtml(p.topic.title)}</p><h3 class="lesson-title">${escapeHtml(L.title)}</h3></div>
      <div class="lesson-head-side">${starButtonHtml(id)}<span class="mastery-pill ${masteryClass(pm.m, pm.known)}" data-tip="${pm.known ? `Mastery ${pct(pm.m)}% from ${plural(pm.n, "answer")}` : "No evidence yet"}">${pm.known ? pct(pm.m) + "%" : "New"}</span></div>
    </div>
    <p class="muted">Spec point (paraphrased): ${escapeHtml(p.text)}${L.spec ? ` <span class="spec-ref">· ${/^\d/.test(L.spec) ? `specification statement${/[,–-]/.test(L.spec) ? "s" : ""} ${escapeHtml(L.spec)}` : escapeHtml(L.spec)}</span>` : ""}</p>
    ${(f => f ? `<p class="freq-note${f.high ? " high" : ""}">${escapeHtml(f.text)}</p>` : "")(examFreqNote(id))}
    ${quizButtonHtml(id)}
    ${quizIsOpen(id) ? quizLessonHtml(id) : `${gcseInlineHtml(id)}
    <div class="talk-start-row"><button class="btn primary talk-start" data-talk-start="${id}">${state.talkPos?.[id] ? "Carry on: talk me through it" : "Talk me through it"}</button><span class="muted small">Read aloud, one step at a time. Answer by voice, a tap or typing.</span></div>
    ${lessonModeTabs(id)}
    ${currentLessonMode(id) === "learn" ? teachHtml(id) : `
    <h4>${hasTeach(id) ? "Summary notes" : "Notes"}</h4>${listHtml(L.notes)}
    ${(L.examples || []).map(workedExampleHtml).join("")}
    <h4>Key terms</h4><div class="chips">${L.terms.map(t => `<span>${escapeHtml(t)}</span>`).join("")}</div>
    <div class="box tip"><strong>Phrases that earn marks</strong>${listHtml(L.examiner)}</div>
    <div class="box warn"><strong>Common mistake:</strong> ${escapeHtml(L.mistake)}</div>
    ${lessonMcqHtml(id)}
    ${astarExamHtml(id)}
    <h4>Exam-style questions</h4>${questions}
    ${stars ? `<div class="astar-qs"><h4>A* questions</h4><p class="muted">As hard as the hardest questions in the real papers. ${starLeft ? `Do one now, or leave them: they come back one at a time as your daily timed question, so the lesson counts as finished without them.` : `You've tried ${starAll === 1 ? "it" : `all ${starAll}`}.`}</p>${stars}</div>` : ""}
    ${later ? `<details class="box later-qs"><summary><strong>Not needed yet: ${escapeHtml(L.questions.find(q => q.later).later)}</strong></summary><p class="muted small">Pearson doesn't examine these in this unit. They're here for when you reach that lesson.</p>${later}</details>` : ""}
    ${realPapersHtml(id)}
    ${result ? `<div class="box good" role="status"><strong>You scored ${result.got}/${result.max} (${result.pct}%).</strong> Mastery is now ${pct(pointMastery(id).m)}%. Next review ${niceDate(srs?.due || todayStr())}.</div>` : ""}
    <div class="row"><button class="btn" data-quiz-topic="${p.topic.id}" data-quiz-from="${id}">Quiz me on this topic</button><span class="muted small">Only lessons in this topic you've already studied</span></div>
    ${aiOn() ? `<div class="box tutor-box"><strong>Ask the tutor</strong> <span class="pill">AI</span>
      <label class="sr-only" for="tutor-q">Your question about this lesson</label>
      <textarea id="tutor-q" placeholder="For example: why does the curve shift right?">${escapeHtml(tutorChat.q || "")}</textarea>
      <div class="row"><button class="btn" id="tutor-ask" ${tutorChat.busy ? "disabled" : ""}>${tutorChat.busy ? "Thinking…" : "Ask"}</button></div>
      ${tutorChat.a ? `<div class="tutor-answer" role="status">${escapeHtml(tutorChat.a).replace(/\n/g, "<br>")}</div><p class="muted">AI answers can be wrong. Check them against the notes above.</p>` : ""}
      ${tutorChat.err ? `<p class="form-error" role="alert">${escapeHtml(tutorChat.err)}</p>` : ""}</div>` : ""}`}`}
    ${quizIsOpen(id) ? "" : `<div class="row star-foot">${starButtonHtml(id, true)}<span class="muted small">Found it hard? Star it and move on.</span></div>`}`;
  const ids = scopedLessonIds(), i = ids.indexOf(id);
  $("lesson-prev").disabled = i <= 0; $("lesson-next").disabled = i >= ids.length - 1;
}

/* ---------- One multiple-choice check per lesson, marked instantly ---------- */
let lessonMcq = null;   // { id, item, picked }
let tutorChat = { id: null, q: "", a: "", err: "", busy: false };
function lessonMcqHtml(id) {
  if (!hasMcq(id)) return "";
  if (!lessonMcq || lessonMcq.id !== id) lessonMcq = { id, item: mcqItem(id), picked: undefined };
  const it = lessonMcq.item, picked = lessonMcq.picked;
  return `<h4>Quick check</h4><div class="lesson-q"><p>${escapeHtml(it.q)} <span class="marks">[1]</span></p>
    <div class="mcq-options">${it.options.map((o, i) => {
      const cls = picked === undefined ? "" : i === it.correct ? "right" : i === picked ? "wrong" : "dim";
      return `<button class="mcq-opt ${cls}" data-lmcq="${i}" ${picked !== undefined ? "disabled" : ""}><span class="mcq-letter">${"ABCD"[i]}</span><span>${escapeHtml(o)}</span></button>`;
    }).join("")}</div>
    ${picked === undefined ? "" : `<div class="ms mcq-feedback ${picked === it.correct ? "good" : "bad"}" role="status"><strong>${picked === it.correct ? "Correct." : `Not quite. The answer is ${"ABCD"[it.correct]}.`}</strong><p>${escapeHtml(it.why)}</p></div>
    ${typeof mcqEnoughToday === "function" && mcqEnoughToday(id) ? `<p class="muted small">You picked the right answer. Now explain it: try a written question below, which shows you understand it.</p>` : it.of > 1 ? `<div class="row"><button class="btn" data-lmcq-next>Try another (${it.of} on this point)</button></div>` : ""}`}</div>`;
}

function openLesson(id) {
  if (id !== state.lesson) logPause(quizRuns[state.lesson]?.cur?.t);
  state.lesson = id; save();
  if (tutorChat.id !== id) tutorChat = { id, q: "", a: "", err: "", busy: false };
  showTab("learn");
  adaptBegin("lesson");
  showView($("tab-learn"), "lessons");
  renderLessonSelect();
  renderLesson();
}

function scoreLessonQuestion(qid, m, info = {}) {
  const [id, qiStr] = qid.split("#"), qi = Number(qiStr), q = LESSONS[id].questions[qi];
  const old = state.scores[qid], wasComplete = !!lessonResult(id);
  if (old === m) { if (info.tryKey) { save(); renderLesson(); } return; }
  state.scores[qid] = m;
  if (old === undefined) {
    if (currentSession?.m !== "lesson") adaptBegin("lesson", Math.max(learnShownAt, Date.now() - 30 * 60000));
    recordAnswer(id, m, q.marks, "lesson", { q: qi, ...markExtra(info), ...helpExtra(info.tryKey), ...(info.blank ? { z: 1 } : {}), ...(info.am ? { am: 1 } : {}), ...(info.tryKey ? { un: firstMeeting(id, qi, info.tryKey) } : {}) }, { w: "lesson", v: typeof talk !== "undefined" && talk ? 1 : null, a: logText(typeof talk !== "undefined" && talk ? talk.heard : state.answers[qid]) });
  }
  else {
    // Changed your mind: correct the evidence you gave earlier today rather than adding more.
    const e = (state.history[id] || []).slice().reverse().find(x => x.s === "lesson" && x.q === qi && x.d === todayStr())
      // v6.39: a re-mark on a later day also corrects the answer it re-marks, flagged with the day it changed.
      || (state.history[id] || []).slice().reverse().find(x => x.s === "lesson" && x.q === qi);
    if (e) { delete e.u; delete e.c; Object.assign(e, markExtra(info)); e.p = Math.round(m / q.marks * 100); if (e.d !== todayStr()) e.rm = todayStr(); }
    logEvent("rm", { id, q: qi, got: m, max: q.marks });
  }
  if (!wasComplete && lessonResult(id)) {
    logActivity({ lessons: 1 });
    finishPendingAction(a => a.run.id === id || a.run.topicId === pointInfo(id).topic.id);
  }
  save(); renderLesson(); renderLessonSelect();
}

/* ---------- Lesson picker: a sheet grouped by unit and topic ----------
   Replaces the phone's plain dropdown: search, a subject filter, and a
   status on every lesson (done with score, mastery so far, or new). */
const lessonSheet = { q: "", subject: "all" };
function lessonStatus(id) {
  const r = lessonResult(id);
  if (r) return { cls: "done", text: `Done · ${r.pct}%` };
  const pm = pointMastery(id);
  return pm.known ? { cls: "started", text: `${pct(pm.m)}%` } : { cls: "new", text: "New" };
}
function lessonSheetList() {
  const q = lessonSheet.q.trim().toLowerCase(), units = {};
  lessonIds().forEach(id => {
    const p = pointInfo(id);
    if (lessonSheet.subject !== "all" && p.subjectKey !== lessonSheet.subject) return;
    if (q && ![LESSONS[id].title, p.topic.title, p.unit.code, p.unit.title].some(t => t.toLowerCase().includes(q))) return;
    const u = units[p.unit.code] ||= { code: p.unit.code, title: p.unit.title, topics: {} };
    (u.topics[p.topic.title] ||= []).push(id);
  });
  const list = Object.values(units);
  if (!list.length) return `<p class="empty">No lessons match “${escapeHtml(lessonSheet.q)}”.</p>`;
  return list.map(u => `<section class="ls-unit">
    <h3 class="ls-unit-head"><span class="ls-code">${escapeHtml(u.code)}</span>${escapeHtml(u.title)}</h3>
    ${Object.entries(u.topics).map(([t, ids]) => `<h4 class="ls-topic">${escapeHtml(t)}</h4>
      <ul class="ls-list">${ids.map(id => {
        const s = lessonStatus(id), cur = id === state.lesson;
        return `<li><button type="button" class="ls-item${cur ? " current" : ""}" data-pick="${id}"${cur ? ' aria-current="true"' : ""}>
          <span class="ls-title">${isStarred(id) ? `<span class="ls-star">${icon("star", 15)}<span class="sr-only">Starred: </span></span>` : ""}${escapeHtml(LESSONS[id].title)}${hasTeach(id) ? `<span class="ls-teach">${state.teach?.[id]?.done ? "Learnt" : "Full lesson"}</span>` : ""}</span><span class="ls-status ${s.cls}">${s.text}</span></button></li>`;
      }).join("")}</ul>`).join("")}
  </section>`).join("");
}
function openLessonSheet() {
  if ($("lesson-sheet")) return;
  lessonSheet.q = "";
  lessonSheet.subject = scope() || "all";
  const ids = scopedLessonIds(), done = ids.filter(lessonResult).length;
  document.body.insertAdjacentHTML("beforeend", `<div class="sheet-backdrop" id="lesson-sheet">
    <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="ls-h">
      <div class="sheet-grip" aria-hidden="true"></div>
      <div class="sheet-head"><div><h2 id="ls-h">Choose a lesson</h2><p class="muted">${done} of ${ids.length} done</p></div>
        <button type="button" class="icon-btn sheet-close" aria-label="Close">${svgIcon('<path d="M6 6l12 12M18 6L6 18"/>', 22)}</button></div>
      <div class="sheet-tools">
        <input type="search" id="ls-search" placeholder="Search lessons or topics" aria-label="Search lessons or topics" autocomplete="off" enterkeyhint="search">
        <div class="seg" role="radiogroup" aria-label="Subject">${[["all", "All"], ...Object.entries(board().subjects).map(([k, s]) => [k, s.name])].map(([k, l]) =>
          `<button type="button" role="radio" aria-checked="${lessonSheet.subject === k}" data-ls-subj="${k}">${l}</button>`).join("")}</div>
      </div>
      <div class="sheet-body" id="ls-body">${lessonSheetList()}</div>
    </div></div>`);
  document.body.classList.add("sheet-open");
  overlayOpened("lessons");
  const root = $("lesson-sheet");
  root.addEventListener("click", (e) => {
    if (e.target === root || e.target.closest(".sheet-close")) return closeLessonSheet();
    const pick = e.target.closest("[data-pick]");
    if (pick) { const id = pick.dataset.pick; closeLessonSheet(); setTimeout(() => { openLesson(id); window.scrollTo(0, 0); }, 60); return; }
    const subj = e.target.closest("[data-ls-subj]");
    if (subj) {
      lessonSheet.subject = subj.dataset.lsSubj;
      root.querySelectorAll("[data-ls-subj]").forEach(b => b.setAttribute("aria-checked", b === subj));
      $("ls-body").innerHTML = lessonSheetList(); $("ls-body").scrollTop = 0;
    }
  });
  $("ls-search").addEventListener("input", (e) => { lessonSheet.q = e.target.value; $("ls-body").innerHTML = lessonSheetList(); $("ls-body").scrollTop = 0; });
  root.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); return closeLessonSheet(); }
    if (e.key !== "Tab") return;
    const f = [...root.querySelectorAll("button, input")].filter(x => x.offsetParent !== null);
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  requestAnimationFrame(() => {
    const cur = root.querySelector(".ls-item.current"), body = $("ls-body");
    if (cur) body.scrollTop = cur.offsetTop - body.offsetTop - body.clientHeight / 2 + cur.offsetHeight / 2;
    root.querySelector(".sheet-close").focus({ preventScroll: true });
  });
}
function closeLessonSheet(fromHistory = false) {
  const el = $("lesson-sheet");
  if (!el) return;
  el.remove();
  document.body.classList.remove("sheet-open");
  if (!fromHistory) overlayClosed("lessons");
  $("lesson-pick")?.focus({ preventScroll: true });
}

function initLearn() {
  initTeach();
  initQuizLesson();
  $("lesson").addEventListener("toggle", gcseToggle, true);   // toggle doesn't bubble
  $("tab-learn").addEventListener("click", (e) => {
    const star = e.target.closest("[data-star]"), open = e.target.closest("[data-open-lesson]");
    if (star) { toggleStar(star.dataset.star); if (star.closest("#lesson")) renderStarred(); }
    else if (open) { openLesson(open.dataset.openLesson); window.scrollTo(0, 0); }
  });
  $("lesson-pick").addEventListener("click", openLessonSheet);
  $("lesson-select").addEventListener("change", (e) => openLesson(e.target.value));
  $("lesson-prev").addEventListener("click", () => { const ids = scopedLessonIds(), i = ids.indexOf(state.lesson); if (i > 0) openLesson(ids[i - 1]); });
  $("lesson-next").addEventListener("click", () => { const ids = scopedLessonIds(), i = ids.indexOf(state.lesson); if (i < ids.length - 1) openLesson(ids[i + 1]); });
  let typingTimer;
  $("lesson").addEventListener("input", (e) => {
    if (e.target.id === "tutor-q") { tutorChat.q = e.target.value; return; }
    if (!e.target.dataset.answer) return;
    state.answers[e.target.dataset.answer] = e.target.value;
    clearTimeout(typingTimer); typingTimer = setTimeout(save, 400);
  });
  $("lesson").addEventListener("click", async (e) => {
    if (gcseClick(e)) return;
    const t = e.target.closest("[data-quiz-topic],[data-reveal],[data-remark],[data-lmcq],[data-lmcq-next],#tutor-ask");
    if (!t) return;
    if (t.dataset.lmcqNext !== undefined && lessonMcq) {
      lessonMcq = { id: lessonMcq.id, item: mcqItem(lessonMcq.id), picked: undefined };
      renderLesson();
      $("lesson").querySelector("[data-lmcq]")?.focus?.();
      return;
    }
    if (t.dataset.lmcq !== undefined && lessonMcq && lessonMcq.picked === undefined) {
      lessonMcq.picked = Number(t.dataset.lmcq);
      recordAnswer(lessonMcq.id, lessonMcq.picked === lessonMcq.item.correct ? 1 : 0, 1, "mcq", {}, { w: "lesson", n: lessonMcq.item.n, a: logText(lessonMcq.item.options[lessonMcq.picked]) });
      save(); checkMilestones(); renderLesson();
      $("lesson").querySelector(".mcq-feedback")?.focus?.();
      return;
    }
    if (t.id === "tutor-ask") {
      const id = state.lesson, q = $("tutor-q").value.trim();
      if (!q) return;
      tutorChat = { id, q, a: "", err: "", busy: true }; renderLesson();
      try { tutorChat.a = await aiAsk(id, q); } catch (err) { tutorChat.err = err.message; }
      tutorChat.busy = false;
      if (state.lesson === id) renderLesson();
      return;
    }
    const d = t.dataset;
    if (d.quizTopic) return startQuiz({ topicId: d.quizTopic, fromId: d.quizFrom, length: 5 });
    if (d.reveal) return lockLessonAnswer(d.reveal);
    // Marking again uses the same first answer: only the mark can change, never what was written.
    if (d.remark) {
      const last = triesOf(d.remark).pop();
      if (last) delete state.tries[last].got;
      else {
        const [id, qi] = d.remark.split("#"), key = lockTry(d.remark, state.answers[d.remark] || "", "lesson");
        state.tries[key].d = (state.history[id] || []).filter(x => x.s === "lesson" && String(x.q) === qi).pop()?.d || todayStr();   // the day it was written
      }
      save(); renderLesson();
    }
  });
}

/* ---------- Topic map: every point with its evidence-based mastery ----------
   The 1-4 buttons are your own confidence. They only nudge mastery until
   real answers replace them. */
function renderChecklist() {
  const subject = board().subjects[state.subject];
  $("subject-select").value = state.subject;
  $("map-legend").innerHTML = masteryLegend().replace(/^<div class="legend">|<\/div>$/g, "");
  $("spec-source").innerHTML = `${escapeHtml(subject.name)} (${subject.code}). Points are paraphrased for revision; check the exact wording in the
    <a href="${subject.specUrl}" target="_blank" rel="noopener">official specification</a>. Colours show mastery from your answers and papers.
    The 1-4 buttons are your own confidence, which counts only a little.`;
  const open = new Set([...document.querySelectorAll("#checklist details[open]")].map(d => d.dataset.key));
  $("checklist").innerHTML = subject.units.map(unit => {
    const u = unitPrediction(unit.code);
    const uLessons = unitPoints(unit.code).filter(p => LESSONS[p.id]).map(p => p.id), uDone = uLessons.filter(lessonResult).length;
    const topicsHtml = u.topics.map(tm => {
      const topic = tm.topic;
      const points = topic.points.map((text, i) => {
        const key = `${topic.id}.${i}`, pm = pointMastery(key), r = state.ratings[key] || 0;
        const buttons = [1, 2, 3, 4].map(n => `<button data-key="${key}" data-r="${n}" class="${r === n ? "on" : ""}" aria-pressed="${r === n}" aria-label="Confidence ${n}: ${RATING_LABEL[n]}">${n}</button>`).join("");
        return `<div class="point">
          <span class="dot-m ${masteryClass(pm.m, pm.known)}" data-tip="${pm.known ? `Mastery ${pct(pm.m)}%${pm.n ? ` from ${plural(pm.n, "answer")}` : " (your rating only)"}` : "No evidence yet"}"></span>
          <span class="point-text">${escapeHtml(text)} ${isDue(key) ? '<span class="pill due">Review due</span>' : ""}</span>
          <div class="rating">${LESSONS[key] ? `<button class="chip-btn" data-learn="${key}">Learn</button>` : ""}<span class="rating-btns" role="group" aria-label="Your confidence">${buttons}</span></div></div>`;
      }).join("");
      return `<details class="topic" data-key="${topic.id}" ${open.has(topic.id) ? "open" : ""}>
        <summary><span>${escapeHtml(topic.title)}</span><span class="topic-meta"><span class="mini-bar wide" data-tip="Mastery ${pct(tm.m)}%"><span class="${masteryClass(tm.m, tm.coverage > 0 || tm.paper.pct !== null)}" style="width:${Math.max(2, pct(tm.m))}%"></span></span><span class="num-label">${pct(tm.m)}%</span></span></summary>${points}</details>`;
    }).join("");
    return `<details class="card unit" data-key="${unit.code}" ${open.has(unit.code) ? "open" : ""}>
      <summary><div><h3>${escapeHtml(unit.title)}</h3><span class="muted">${unit.code} · ${uDone} of ${uLessons.length} lessons done · predicted mark ${Math.round(u.pred)}% UMS · evidence on ${pct(u.coverage)}% of points</span></div>
        <span class="mini-bar wide"><span class="${masteryClass(u.mastery, u.coverage > 0)}" style="width:${Math.max(2, pct(u.mastery))}%"></span></span></summary>
      ${topicsHtml}</details>`;
  }).join("");
}

function initChecklist() {
  $("subject-select").innerHTML = Object.entries(board().subjects).map(([k, s]) => `<option value="${k}">${escapeHtml(s.name)}</option>`).join("");
  $("subject-select").addEventListener("change", (e) => { state.subject = e.target.value; save(); renderChecklist(); });
  $("checklist").addEventListener("click", (e) => {
    const learn = e.target.closest("[data-learn]");
    if (learn) return openLesson(learn.dataset.learn);
    const btn = e.target.closest("button[data-r]");
    if (!btn) return;
    const key = btn.dataset.key, r = Number(btn.dataset.r);
    if (state.ratings[key] === r) delete state.ratings[key]; else state.ratings[key] = r;
    save(); renderChecklist();
  });
}

/* ---------- Real Pearson questions on this point (js/paper-map.js) ---------- */
function realPapersHtml(id) {
  const rows = typeof PAPER_MAP !== "undefined" && PAPER_MAP[id];
  if (!rows?.length) return "";
  const groups = new Map();
  rows.forEach(r => { const k = r[0] + "|" + r[1]; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r); });
  const month = (s) => { const [y, m] = s.split("-"); return `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][Number(m) - 1]} ${y}`; };
  const marks = rows.reduce((a, r) => a + r[3], 0);
  return `<details class="box real-papers"><summary><strong>Real Pearson questions on this</strong> <span class="muted">${plural(rows.length, "question part")}, ${marks} marks, ${groups.size} papers</span></summary>
    <p class="muted small">Do them on paper, timed at about a minute and a quarter a mark, then mark them with the official mark scheme. Listed by the topic Pearson's question was filed under, so a few may be about a neighbouring point.</p>
    <ul class="rp-list">${[...groups.values()].map(g => { const [qp, ms] = PAPER_DOCS[g[0][5]];
      return `<li><strong>${escapeHtml(g[0][0])} ${month(g[0][1])}</strong>: ${g.map(r => `Q${escapeHtml(r[2])} [${r[3]}]${r[4] ? " (MCQ)" : ""}`).join(", ")}
        <span class="rp-links"><a href="${escapeHtml(qp)}" target="_blank" rel="noopener">Paper</a> · <a href="${escapeHtml(ms)}" target="_blank" rel="noopener">Mark scheme</a></span></li>`; }).join("")}</ul>
  </details>`;
}
