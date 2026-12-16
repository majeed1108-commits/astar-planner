/* =======================================================================
   TODAY: one list of today's real work, at the top of every start screen
   (Overview, Coach and Arabic), with one button for the next step.

   Why (v6.16): a backup showed the app being opened on days when nothing
   was studied, A-level study that never got past 2 questions because the
   start screen was Arabic, and a stop after the first long Arabic day.
   The targets are not made smaller here. The card just puts the full day
   (your daily question goal, one timed exam question, the next Arabic
   block) in one place, A-levels first, so opening the app leads straight
   into the work.
   ======================================================================= */
function todayTimedDone(t = todayStr()) {
  return Object.values(state.history).some(h => h.some(e => e.d === t && (e.s === "timed" || e.s === "mock")));
}
function todaySteps() {
  const t = todayStr(), goal = state.goals?.daily || 10;
  const did = state.activity[t]?.questions || 0;
  const subj = scope(), name = subj ? board().subjects[subj].name : "all subjects";
  const due = dueIds().filter(inScope).length;
  const steps = [];
  if (!Object.keys(state.examDates).length)
    steps.push({ k: "dates", done: false, label: "Add your exam dates", why: "The plan works back from them to A*. About a minute." });
  steps.push(isNewUser()
    ? { k: "starter", done: false, label: `Start ${name === "all subjects" ? "a subject" : name}: 3 quick questions`, why: "They place you on the map, then the daily target starts." }
    : { k: "quiz", done: did >= goal, label: `${goal} exam questions in ${name}`,
        why: did >= goal ? `${did} answered today.` : `${did} of ${goal} done today${due ? `. ${plural(due, "review")} due, and those come first` : ""}.` });
  steps.push({ k: "timed", done: todayTimedDone(t), label: "1 timed exam question", why: "A long question at exam pace, marked against the mark scheme." });
  const A = state.arabic;
  if (A?.start && typeof arBlocksFor === "function") {
    const day = A.day, rec = A.days?.[day], blocks = arBlocksFor(day);
    const next = blocks.find(b => !rec?.blocks?.[b.k]);
    const finishedToday = Object.values(A.days || {}).some(r => r.finished === t);
    const nDone = blocks.filter(b => rec?.blocks?.[b.k]).length;
    const left = blocks.filter(b => !rec?.blocks?.[b.k]).reduce((s, b) => s + b.min, 0);
    steps.push({ k: "arabic", block: next?.k || null, done: finishedToday || !next,
      label: finishedToday ? "Arabic: today's day finished" : `Arabic Day ${day}: ${next ? next.name : "finished"}`,
      why: finishedToday ? "" : `${nDone} of ${blocks.length} blocks done, about ${left} minutes left. Finish the day to unlock Day ${Math.min(90, day + 1)}.` });
  }
  return steps;
}
function todayCard() {
  const steps = todaySteps(), done = steps.filter(s => s.done).length, next = steps.find(s => !s.done);
  return `<section class="card week-one today-card" aria-label="Today's work">
    <div class="card-head"><h3>${next ? "Today's A* work" : "Today's target is done"}</h3><span class="muted">${done} of ${steps.length} done</span></div>
    <div class="progress" role="progressbar" aria-label="Today's steps" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="${done}"><span style="width:${done / steps.length * 100}%"></span></div>
    <ol class="w1-steps">${steps.map(s => `<li class="${s.done ? "done" : s === next ? "next" : ""}">
      <span class="w1-mark">${s.done ? icon("check", 16) : steps.indexOf(s) + 1}</span>
      <span class="grow-1"><strong>${escapeHtml(s.label)}</strong>${s.why ? `<span class="muted w1-why">${escapeHtml(s.why)}</span>` : ""}</span>
      ${s.done ? "" : `<button class="btn ${s === next ? "primary" : ""} small-btn" data-today="${s.k}" ${s.block ? `data-today-block="${s.block}"` : ""}>${s === next ? "Start" : "Go"}</button>`}</li>`).join("")}</ol>
    ${next ? "" : `<p class="muted">Everything on today's list is done. More practice now is extra on top of the target.</p>`}
  </section>`;
}
function initToday() {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-today]");
    if (!b) return;
    const k = b.dataset.today, subj = scope();
    if (k === "dates") return showTab("plan");
    if (k === "starter") return startStarter(subj || Object.keys(board().subjects)[0]);
    if (k === "quiz") {
      const goal = state.goals?.daily || 10, did = state.activity[todayStr()]?.questions || 0;
      // Due reviews first, then the coach's own picks to make up the full target.
      const n = Math.max(5, goal - did), due = buildQuiz({ mode: "due", length: n, subjectKey: subj });
      const seen = new Set(due.map(i => i.pointId));
      const rest = buildQuiz({ mode: "smart", length: n, subjectKey: subj }).filter(i => !seen.has(i.pointId)).slice(0, n - due.length);
      return startQuiz({ mode: due.length ? "due" : "smart", items: [...due, ...rest], subjectKey: subj });
    }
    if (k === "timed") return startQuiz({ mode: "timed", length: 1, subjectKey: subj });
    if (k === "arabic") {
      if (currentTab !== "arabic") showTab("arabic");
      if (b.dataset.todayBlock) arStartBlock(b.dataset.todayBlock);
    }
  });
}
