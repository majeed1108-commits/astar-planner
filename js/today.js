/* =======================================================================
   TODAY: one list of today's real work, at the top of every start screen
   (Overview, Coach and Arabic), with one button for the next step.

   Why (v6.16): a backup showed the app being opened on days when nothing
   was studied, A-level study that never got past 2 questions because the
   start screen was Arabic, and a stop after the first long Arabic day.
   The targets are not made smaller here. The card just puts the full day
   (your daily question goal and one timed exam question in every
   A-level subject, overdue Arabic words and the next Arabic block) in one place, A-levels first, so opening the app leads straight
   into the work.
   ======================================================================= */
function todayTimedDone(k, t = todayStr()) {
  return Object.entries(state.history).some(([id, h]) => pointInfo(id)?.subjectKey === k && h.some(e => e.d === t && (e.s === "timed" || e.s === "mock")));
}
// Every A-level subject gets the full daily goal plus one timed exam question.
function todaySteps() {
  const t = todayStr(), goal = state.goals?.daily || 10, steps = [];
  if (!Object.keys(state.examDates).length)
    steps.push({ k: "dates", done: false, label: "Add your exam dates", why: "The plan works back from them to A*. About a minute." });
  for (const [k, sub] of Object.entries(board().subjects)) {
    const did = state.activity[t]?.[k]?.questions || 0, timed = todayTimedDone(k, t);
    const due = dueIds().filter(id => pointInfo(id)?.subjectKey === k).length;
    if (subjectFresh(k)) { steps.push({ k: "starter", s: k, done: false, label: `${sub.name}: 3 starter questions`, why: `They place you on the ${sub.name} map. Then the daily ${goal} and a timed question start.` }); continue; }
    const parts = [did >= goal ? `${did} questions done` : `${did} of ${goal} questions${due ? ` (${plural(due, "review")} due first)` : ""}`, timed ? "timed question done" : "timed question to do"];
    steps.push({ k: did < goal ? "quiz" : "timed", s: k, done: did >= goal && timed, label: `${sub.name}: ${goal} questions, then 1 timed exam question`, why: parts.join(" · ") + "." });
  }
  const A = state.arabic;
  if (A?.start && typeof arBlocksFor === "function") {
    const day = A.day, rec = A.days?.[day], blocks = arBlocksFor(day);
    const next = blocks.find(b => !rec?.blocks?.[b.k]);
    const finishedToday = Object.values(A.days || {}).some(r => r.finished === t);
    const nDone = blocks.filter(b => rec?.blocks?.[b.k]).length;
    const left = blocks.filter(b => !rec?.blocks?.[b.k]).reduce((s, b) => s + b.min, 0);
    // Overdue words the warm-up doesn't cover: cleared before new material piles on.
    const due = typeof arDueCount === "function" ? arDueCount() : 0, warmDone = !!rec?.blocks?.warm || day === 1;
    if (due && (warmDone || next?.k !== "warm"))
      steps.push({ k: "arreview", done: false, label: `Arabic: strengthen ${due} word${due === 1 ? "" : "s"}`, why: `Rounds of ${AR_WARM.quick}, about 5 minutes each. A word you half-forgot and then recall sticks harder than one you never lost.` });
    steps.push({ k: "arabic", block: next?.k || null, done: finishedToday || !next,
      label: finishedToday ? "Arabic: today's day finished" : `Arabic Day ${day}: ${next ? next.name : "finished"}`,
      why: finishedToday ? "" : `${nDone} of ${blocks.length} blocks done, about ${left} minutes left. Finish the day to unlock Day ${Math.min(90, day + 1)}.` });
  }
  return steps;
}
// Your strongest points with a multiple-choice question (a likely win), else the
// first starter points. Avoids the points already in today's main set.
function todayWarmIds(k, avoid = new Set(), n = 2) {
  const known = Object.keys(state.history).filter(id => hasMcq(id) && !avoid.has(id) && pointInfo(id)?.subjectKey === k && state.history[id].some(e => e.p >= 67))
    .sort((a, b) => pointMastery(b).m - pointMastery(a).m);
  const out = known.slice(0, n);
  for (const id of starterPoints(k, n + 2)) if (out.length < n && !avoid.has(id) && !out.includes(id)) out.push(id);
  return out;
}
// Proof that memory is working: things you got right again on a later day.
function memoryProof() {
  let pts = 0;
  for (const h of Object.values(state.history)) {
    const first = h[0]?.d;
    if (first && h.some(e => e.d > first && e.p >= 67)) pts++;
  }
  const words = Object.values(state.arabic?.words || {}).filter(w => (w.box || 0) >= 2).length;
  return { pts, words };
}
function todayCard() {
  const steps = todaySteps(), done = steps.filter(s => s.done).length, next = steps.find(s => !s.done);
  return `<section class="card week-one today-card" aria-label="Today's work">
    <div class="card-head"><h3>${next ? "Today's A* work" : "Today's target is done"}</h3><span class="muted">${done} of ${steps.length} done</span></div>
    ${(() => { const m = memoryProof(); const bits = [m.pts ? plural(m.pts, "A-level point") : "", m.words ? `${m.words} Arabic words` : ""].filter(Boolean);
      return bits.length ? `<p class="today-proof">${icon("check", 16)}<span><strong>Your memory is working.</strong> ${bits.join(" and ")} remembered on a later day.</span></p>` : ""; })()}
    <div class="progress" role="progressbar" aria-label="Today's steps" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="${done}"><span style="width:${done / steps.length * 100}%"></span></div>
    <ol class="w1-steps">${steps.map(s => `<li class="${s.done ? "done" : s === next ? "next" : ""}">
      <span class="w1-mark">${s.done ? icon("check", 16) : steps.indexOf(s) + 1}</span>
      <span class="grow-1"><strong>${escapeHtml(s.label)}</strong>${s.why ? `<span class="muted w1-why">${escapeHtml(s.why)}</span>` : ""}</span>
      ${s.done ? "" : `<button class="btn ${s === next ? "primary" : ""} small-btn" data-today="${s.k}" ${s.block ? `data-today-block="${s.block}"` : ""} ${s.s ? `data-today-subject="${s.s}"` : ""}>${s === next ? "Start" : "Go"}</button>`}</li>`).join("")}</ol>
    ${next ? `<p class="muted small">Each session starts with 2 warm-up questions you're likely to get. Getting some later ones wrong is normal and useful: that's how you find what to fix before the exam does.</p>` : `<p class="muted">Everything on today's list is done. More practice now is extra on top of the target.</p>`}
  </section>`;
}
function initToday() {
  // A* Coach opened from the daily reminder (…/#go): skip the menu and start the
  // first unfinished A-level step straight away (exam dates can wait for later).
  if (location.hash === "#go") setTimeout(() => {
    const card = $("tab-" + currentTab)?.querySelector(".today-card");
    const btn = [...(card?.querySelectorAll("[data-today]") || [])].find(x => x.dataset.today !== "dates");
    btn?.click();
  }, 60);
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-today]");
    if (!b) return;
    const k = b.dataset.today, subj = b.dataset.todaySubject || scope();
    if (k === "dates") return showTab("plan");
    if (k === "starter") return startStarter(subj || Object.keys(board().subjects)[0]);
    if (subj && subj !== scope() && k !== "starter") setScope(subj);
    if (k === "quiz") {
      const goal = state.goals?.daily || 10, did = state.activity[todayStr()]?.[subj]?.questions || 0;
      // Due reviews first, then the coach's own picks to make up the full target.
      const n = Math.max(5, goal - did), due = buildQuiz({ mode: "due", length: n, subjectKey: subj });
      const seen = new Set(due.map(i => i.pointId));
      const rest = buildQuiz({ mode: "smart", length: n, subjectKey: subj }).filter(i => !seen.has(i.pointId)).slice(0, n - due.length);
      // Two warm-up questions on what you already know best come first, so every session
      // opens with a win. They're extra: the full target still follows.
      const main = [...due, ...rest], used = new Set(main.map(i => i.pointId));
      const warm = todayWarmIds(subj, used).map(id => ({ ...mcqItem(id), warm: true }));
      return startQuiz({ mode: due.length ? "due" : "smart", items: [...warm, ...main], subjectKey: subj });
    }
    if (k === "timed") return startQuiz({ mode: "timed", length: 1, subjectKey: subj });
    if (k === "arreview" || k === "arabic") {
      if (currentTab !== "arabic") showTab("arabic");
      if (k === "arreview") {
        const due = arDueItems(AR_WARM.quick); if (!due.length) return;
        arStartBlock("warm", { practice: true, title: "Word review", steps: due.map(({ it, dl }) => arProduceStep(it, dl, { day: it.day, src: "review", hint: arAutoHint(it, dl) })) });
        return;
      }
      if (b.dataset.todayBlock) arStartBlock(b.dataset.todayBlock);
    }
  });
}
