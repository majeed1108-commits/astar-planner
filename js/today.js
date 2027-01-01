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
  // v6.23: while the focus plan runs, only the focus subject, one lesson a day (js/focus.js).
  if (focusActive(t)) return holdNewLessons(focusSteps(), t);
  if (daySize(t) === 1) { const ids = smallDayIds(); if (ids.length) return [{ k: "small", done: (state.activity[t]?.questions || 0) >= 3, label: "3 recall questions", why: "From what you're closest to forgetting. That's the whole list today." }]; }
  if (!Object.keys(state.examDates).length)
    steps.push({ k: "dates", done: false, label: "Add your exam dates", why: "The plan works back from them to A*. About a minute." });
  const rl = relearnStep(t), ck = checkStep(t); if (rl) steps.push(rl); if (ck) steps.push(ck);
  // v6.21: reviews come first. Each names the areas, most at risk first, within the day's review budget.
  if (typeof reviewPlan === "function") {
    const plan = reviewPlan();
    for (const [k, sub] of Object.entries(board().subjects)) {
      const ids = plan.bySubject[k] || [], did = reviewedToday(k);
      if (ids.length) {
        const lasts = ids.map(id => daysBetween(state.srs[id]?.last || state.retest[id].d, t)), lo = Math.min(...lasts), hi = Math.max(...lasts);
        steps.push({ k: "review", s: k, done: false, label: `${sub.name}: recall ${areaNames(ids)}`,
          why: `${plural(ids.length, "point")} last recalled ${lo === hi ? plural(lo, "day") : `${lo} to ${hi} days`} ago, now at the point where memory starts to slip. Recalling them now resets the clock, about ${ids.length * REVIEW.minutesPer} minutes.` });
      } else if (did) steps.push({ k: "review", s: k, done: true, label: `${sub.name}: ${plural(did, "review")} done`, why: "" });
    }
    const boost = boosterIds();
    if (boost.length) steps.push({ k: "booster", done: false, label: `Retest today's misses: ${areaNames(boost)}`,
      why: `${plural(boost.length, "point")} you missed earlier today. Recalling them again after a gap, the same day, makes tomorrow's review far more likely to stick.` });
    const cs = causeStep(t), mx = dueMixups()[0];
    if (cs) steps.push(cs);
    else if (mx) steps.push({ k: "mixup", key: mixKey(mx), done: false, label: `Mix-up drill: ${mx[2]}`,
      why: "Two things that are easy to confuse, recalled one after the other. About 8 minutes." });
  }
  for (const [k, sub] of Object.entries(board().subjects)) {
    const did = state.activity[t]?.[k]?.questions || 0, timed = todayTimedDone(k, t);
    const due = dueIds().filter(id => pointInfo(id)?.subjectKey === k).length;
    if (subjectFresh(k)) { steps.push({ k: "starter", s: k, done: false, label: `${sub.name}: 3 starter questions`, why: `They place you on the ${sub.name} map. Then the daily ${goal} and a timed question start.` }); continue; }
    const parts = [did >= goal ? `${did} questions done` : `${did} of ${goal} questions${due && typeof reviewPlan !== "function" ? ` (${plural(due, "review")} due first)` : ""}`, timed ? "timed question done" : "timed question to do"];
    steps.push({ k: did < goal ? "quiz" : "timed", s: k, done: did >= goal && timed, label: `${sub.name}: ${goal} questions, then 1 timed exam question`, why: parts.join(" · ") + "." });
  }
  // Past papers from the start, not only at the end: exam technique is where A becomes A*.
  const wp = state.goals?.weeklyPapers || 0;
  if (wp && !Object.keys(board().subjects).every(subjectFresh)) {
    const ws = weekStart(t), n = Object.entries(state.activity).filter(([d]) => d >= ws && d <= t).reduce((s2, [, a]) => s2 + (a.papers || 0) + (a.mocks || 0), 0);
    if (n < wp || Object.entries(state.activity).some(([d, a]) => d === t && (a.papers || a.mocks)))
      steps.push({ k: "paper", done: n >= wp, label: n >= wp ? "Past paper done this week" : `Past paper this week (${n} of ${wp})`,
        why: n >= wp ? "" : "A timed mock from real exam-style questions, or a real paper you mark and log. Do one even before you've covered everything: technique is where the marks between A and A* are won." });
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
  // Only lessons you've finished: a warm-up never asks about something you haven't studied.
  const known = Object.keys(state.history).filter(id => hasMcq(id) && !avoid.has(id) && lessonStudied(id) && pointInfo(id)?.subjectKey === k && state.history[id].some(e => e.p >= 67))
    .sort((a, b) => pointMastery(b).m - pointMastery(a).m);
  return known.slice(0, n);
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
  const steps = todaySteps(), done = steps.filter(s => s.done).length, next = steps.find(s => !s.done && !s.held);
  const focus = focusActive();
  return `<section class="card week-one today-card" aria-label="Today's work">
    <div class="card-head"><h3>${next ? "Today's A* work" : "Today's target is done"}</h3><span class="muted">${done} of ${steps.length} done</span></div>
    ${focus ? focusPanelHtml() : `<div class="focus-panel">${sizePickHtml()}${weekLineHtml()}</div>`}
    ${focus ? "" : (() => { const ot = typeof reviewOnTrack === "function" ? reviewOnTrack() : null;
      return ot ? `<p class="on-track">${icon(ot.left ? "review" : "check", 16)}<span>${escapeHtml(ot.text)}</span></p>${ot.warn ? `<p class="notice warn small behind">${escapeHtml(ot.warn)}</p>` : ""}` : ""; })()}
    ${focus ? "" : (() => { const m = memoryProof(); const bits = [m.pts ? plural(m.pts, "A-level point") : "", m.words ? `${m.words} Arabic words` : ""].filter(Boolean);
      return bits.length ? `<p class="today-proof">${icon("check", 16)}<span><strong>Your memory is working.</strong> ${bits.join(" and ")} remembered on a later day.</span></p>` : ""; })()}
    <div class="progress" role="progressbar" aria-label="Today's steps" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="${done}"><span style="width:${done / steps.length * 100}%"></span></div>
    <ol class="w1-steps">${steps.map(s => `<li class="${s.done ? "done" : s === next ? "next" : ""}">
      <span class="w1-mark">${s.done ? icon("check", 16) : steps.indexOf(s) + 1}</span>
      <span class="grow-1"><strong>${escapeHtml(s.label)}</strong>${s.why && (s === next || s.held) ? `<span class="muted w1-why">${escapeHtml(s.why)}</span>` : ""}</span>
      ${s.done ? "" : s.held ? `<button class="btn ghost small-btn" data-backlog-skip="1">Start it anyway</button>` : `<button class="btn ${s === next ? "primary" : ""} small-btn" data-today="${s.k}" ${s.block ? `data-today-block="${s.block}"` : ""} ${s.key ? `data-today-key="${s.key}"` : ""} ${s.s ? `data-today-subject="${s.s}"` : ""}>${s === next ? "Start" : "Go"}</button>`}</li>`).join("")}</ol>
    ${focus ? focusFooterHtml() : ""}
    ${focus ? "" : next ? `<p class="muted small">Each session starts with 2 warm-up questions you're likely to get. Getting some later ones wrong is normal and useful: that's how you find what to fix before the exam does.</p>` : `<p class="muted">Everything on today's list is done. More practice now is extra on top of the target.</p>`}
  </section>`;
}
function initToday() {
  // A* Coach opened from the daily reminder (…/#go): skip the menu and open one question
  // straight away (js/week.js), or the first unfinished step if there's nothing to recall yet.
  if (location.hash === "#go") setTimeout(() => {
    if (startGo()) return;
    const card = $("tab-" + currentTab)?.querySelector(".today-card");
    const btn = [...(card?.querySelectorAll("[data-today]") || [])].find(x => x.dataset.today !== "dates");
    btn?.click();
  }, 60);
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-today]");
    if (!b) return;
    const k = b.dataset.today, subj = b.dataset.todaySubject || scope();
    if (k === "dates") return showTab("plan");
    if (k === "paper") return openMockView();
    if (k === "check") return startQuiz({ mode: "due", items: todaysChecks().map(id => ({ type: "slot", pointId: id, written: true, review: true })) });
    if (k === "recheck") { const fk = pointInfo(b.dataset.todayKey).subjectKey; if (scope() && fk !== scope()) setScope(fk); return startQuiz({ mode: "due", items: [{ type: "slot", pointId: b.dataset.todayKey, mode: "recall", written2: true, review: true }] }); }
    if (k === "lesson" || k === "fix" || k === "relearn") {
      const id = b.dataset.todayKey, fk = pointInfo(id)?.subjectKey; if (fk && scope() && fk !== scope()) setScope(fk);
      if (typeof hasQuiz === "function" && hasQuiz(id) && typeof quizOpen !== "undefined") quizOpen[id] = true;
      else if (hasTeach(id)) lessonMode[id] = "learn";
      openLesson(id); return;
    }
    if (k === "written") { const fk = pointInfo(b.dataset.todayKey)?.subjectKey; if (fk && scope() && fk !== scope()) setScope(fk); return startQuiz({ mode: "smart", items: [{ type: "slot", pointId: b.dataset.todayKey, written: true }], subjectKey: fk }); }
    if (k === "timedpt") { if (subj && subj !== scope()) setScope(subj); return startQuiz({ mode: "timed", items: [{ type: "slot", pointId: b.dataset.todayKey, mode: "timed", timed: true }], subjectKey: subj }); }
    if (k === "booster") return startQuiz({ mode: "due", items: reviewItems(boosterIds()), subjectKey: scope() });
    if (k === "place") return startPlacement();
    if (k === "small") return startQuiz({ mode: "due", items: reviewItems(smallDayIds()), subjectKey: scope(), go: 3 });
    if (k === "before") return startBeforeAfter(b.dataset.todayKey);
    if (k === "real") return openLadder(b.dataset.todayKey);
    if (k === "mixup") return startMixup(b.dataset.todayKey);
    if (k === "cause") return startCauseSet(b.dataset.todayKey);
    if (k === "review") {
      if (subj && subj !== scope()) setScope(subj);
      const ids = focusActive() ? focusReviewIds(daySize() === 2 ? 5 : Infinity) : reviewPlan().bySubject[subj] || [];
      return startQuiz({ mode: "due", items: reviewItems(ids), subjectKey: subj });
    }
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
