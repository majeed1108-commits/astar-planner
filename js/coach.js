/* =======================================================================
   COACH (home): A* readiness, predicted grades, exam countdowns, today's
   recommended actions, goals, weakest topics and weekly progress.
   ======================================================================= */
let pendingAction = null;   // the recommended action you started, ticked off when you finish it

function readinessChange(days = 7) {
  const past = Object.keys(state.readinessLog).filter(d => d <= addDays(todayStr(), -days)).sort().pop();
  const key = scope() || "overall";
  return past && typeof state.readinessLog[past][key] === "number" ? readiness(scope()) - state.readinessLog[past][key] : null;
}

// Early days: how close the first honest estimate is, instead of a 0 and a U.
function earlyHero(keys) {
  const es = keys.map(estimateProgress), lessons = es.some(e => e.unit === "lessons");
  const n = es.reduce((t, e) => t + Math.min(e.of, e.n), 0), of = es.reduce((t, e) => t + e.of, 0), left = of - n;
  return `<div class="card hero">
    <div class="hero-score">
      ${ring(n / of, `<span>${n}</span>`, `of ${of}`, { size: 132, stroke: 11, cls: "big" })}
      <div>
        <p class="eyebrow">Your first estimate</p>
        <h3 class="hero-title">${lessons ? `${n} lesson${n === 1 ? "" : "s"} learnt` : left === 1 ? "One answer to go" : `${left} answers to go`}</h3>
        <p class="muted">${lessons ? "A predicted grade waits until most of a unit is learnt, so it shows what you know, not what you haven't reached yet. Until then, count lessons learnt: that's the progress that matters now." : `After ${ESTIMATE_AT} answers${keys.length > 1 ? " in a subject" : ""}, the coach can give a first predicted grade with an honest range. Until then, every answer is already shaping your plan and your reviews.`}</p>
      </div>
    </div>
    <div class="grade-cards${keys.length === 1 ? " single" : ""}">${keys.map(k => `<div class="grade-card early-card"><span class="eyebrow">${escapeHtml(board().subjects[k].name)}</span>${estimateBlock(k, "on-hero")}</div>`).join("")}</div>
  </div>`;
}
function coachHero() {
  const keys = Object.keys(board().subjects).filter(k => !scope() || k === scope());
  if (keys.every(subjectEarly)) return earlyHero(keys);
  const r = readiness(scope()), change = readinessChange();
  const subjects = Object.keys(board().subjects).filter(k => !scope() || k === scope()).map(subjectPrediction);
  const lowConf = subjects.every(s => s.conf < 0.4);
  const grades = subjects.map(s => `
    <button class="grade-card" data-go="insights" aria-label="${escapeHtml(s.name)}: predicted ${s.grade}, ${s.label} confidence. Open Insights">
      <span class="eyebrow">${escapeHtml(s.name)}</span>
      ${s.noEvidence ? `<span class="grade-row"><span class="grade grade-none" aria-hidden="true">?</span><strong class="no-grade">No grade yet</strong></span><span class="muted">Answer a few questions to see one</span>` : `
      <span class="grade-row">${gradeBadge(s.grade)}<span class="muted">${s.gradeLow === s.gradeHigh ? "" : `likely ${s.gradeLow} to ${s.gradeHigh}`}</span></span>
      <span class="muted">${Math.round(s.overall)}% UMS · ${aStarText(s)}</span>
      ${confChip(s.label)}`}
    </button>`).join("");
  return `<div class="card hero">
    <div class="hero-score">
      ${ring(r / 100, `<span data-count="${r}">${r}</span>`, "of 100", { size: 132, stroke: 11, cls: "big" })}
      <div>
        <p class="eyebrow">A* readiness</p>
        <h3 class="hero-title">${r >= 85 ? "On course for A*" : r >= 65 ? "Within reach of A*" : r >= 35 ? "Building towards A*" : "Early days: let's build evidence"}</h3>
        ${change !== null ? `<p class="delta ${change >= 0 ? "up" : "down"}">${icon(change >= 0 ? "up" : "down", 14)} ${Math.abs(change)} points this week</p>` : ""}
        <p class="muted">${lowConf ? "Based on very little evidence so far. Answer questions and log papers to sharpen it." : "Calculated from your marked answers, past papers and results, not ticks."}</p>
      </div>
    </div>
    <div class="grade-cards${subjects.length === 1 ? " single" : ""}">${grades}</div>
  </div>`;
}

/* ---------- The one thing to do next ---------- */
function focusCard() {
  const a = recommendedActions().find(x => !x.done);
  if (!a) return `<div class="card focus-card"><div><p class="eyebrow">Your next step</p><h3>Everything's done for today</h3>
    <p class="muted">Rest is part of the plan. If you want more, a swipe session keeps things fresh.</p></div>
    <button class="btn" data-feed-open="1">Swipe session</button></div>`;
  return `<div class="card focus-card"><div><p class="eyebrow">Your most valuable next step</p><h3>${escapeHtml(a.title)}</h3>
    <p class="muted">${escapeHtml(a.detail)} About ${a.minutes >= 60 ? round(a.minutes / 60) + " h" : a.minutes + " min"}.</p></div>
    <button class="btn primary" data-action="${escapeHtml(a.key)}">Start</button></div>`;
}

/* ---------- The questions a student asks, answered at a glance ---------- */
function accuracyBetween(from, to) {
  if (scope()) {
    let n = 0, sum = 0;
    for (const [id, h] of Object.entries(state.history)) if (inScope(id)) for (const e of h) if (e.d >= from && e.d <= to) { n++; sum += e.p; }
    return { pct: n ? Math.round(sum / n) : null, n };
  }
  const t = sumActivity(from, to);
  return t.max ? { pct: Math.round(t.marks / t.max * 100), n: t.questions } : { pct: null, n: t.questions };
}
function glanceTiles() {
  const today = todayStr();
  const now = accuracyBetween(addDays(today, -13), today), before = accuracyBetween(addDays(today, -27), addDays(today, -14));
  const subjects = Object.keys(board().subjects).filter(k => !scope() || k === scope()).map(subjectPrediction).filter(s => !s.noEvidence);
  const chances = subjects.map(s => `${shortSubject(s.subjectKey)} ${Math.round(gradeChances(s.subjectKey, s)["A*"] * 100)}%`);
  const rec = recurringWeaknesses(1, scope())[0], weak = weakestTopics(1, scope())[0];
  let improving;
  if (now.n >= 10 && before.n >= 10) {
    const d = now.pct - before.pct;
    improving = { cls: d >= 3 ? "trend-up" : d <= -3 ? "trend-down" : "trend-flat", text: d >= 3 ? `Yes, up ${d} points` : d <= -3 ? `Down ${-d} points` : "Holding steady", sub: `accuracy ${before.pct}% → ${now.pct}% (2 weeks)` };
  } else {
    const c = readinessChange();
    improving = c === null ? { cls: "trend-flat", text: "Not enough data yet", sub: "needs two weeks of answers" }
      : { cls: c > 0 ? "trend-up" : c < 0 ? "trend-down" : "trend-flat", text: c > 0 ? `Yes, +${c} readiness` : c < 0 ? `${c} readiness` : "Holding steady", sub: "change over the last week" };
  }
  const tile = (label, main, sub, cls = "", go = "") => `<div ${go ? `role="button" tabindex="0" data-go="${go}" class="glance-link"` : ""}><span class="q-label">${label}</span><strong class="${cls}">${main}</strong><span class="muted">${sub}</span></div>`;
  return `<div class="glance" aria-label="At a glance">
    ${tile("How am I doing?", now.pct === null ? "No answers yet" : `${now.pct}% of marks`, now.n ? `${plural(now.n, "question")} in 2 weeks` : "answer a few questions to see")}
    ${tile("How close to A*?", `${readiness(scope())} / 100 ready`, chances.length ? `chance of A*: ${chances.join(", ")}` : "predicted grades appear with evidence")}
    ${tile("Weakest area", escapeHtml(rec ? rec.title : weak ? weak.topic.title : "None yet"), rec ? escapeHtml(rec.where) : weak ? `${weak.unitCode} · ${pct(weak.m)}% mastery` : "appears once you've answered questions")}
    ${tile("Am I improving?", improving.text, improving.sub, improving.cls)}
  </div>`;
}

function countdowns() {
  const exams = upcomingExams().filter(e => unitInScope(e.code));
  if (!exams.length) return `<div class="card notice">
      <div><strong>When are your exams?</strong><p class="muted">Add your units and exam dates so the Coach knows what's urgent and can count down.</p></div>
      <button class="btn primary" data-go="plan">Add exam dates</button></div>`;
  return `<div class="countdown" role="list">${exams.slice(0, 6).map(e => {
    const d = daysBetween(todayStr(), e.date), u = unitPrediction(e.code);
    return `<div role="listitem" class="${d <= 14 ? "soon" : ""}" data-tip="<b>${e.code}</b> ${escapeHtml(e.unit.title)}<br>${niceDate(e.date)} · predicted ${Math.round(u.pred)}% UMS">
      <strong>${d}</strong><span>day${d === 1 ? "" : "s"} · ${e.code}</span></div>`;
  }).join("")}</div>`;
}

function actionsCard() {
  const actions = recommendedActions();
  const left = actions.filter(a => !a.done), mins = left.reduce((s, a) => s + a.minutes, 0);
  return `<div class="card">
    <div class="card-head"><h3>Today's recommended actions</h3><span class="muted">${left.length ? `about ${mins >= 60 ? round(mins / 60) + " h" : mins + " min"}` : "all done"}</span></div>
    <ol class="actions">${actions.map((a, i) => `
      <li class="action ${a.done ? "done" : ""}" style="--i:${i}">
        <span class="action-icon">${icon(a.done ? "check" : a.icon, 20)}</span>
        <div class="action-body"><strong>${escapeHtml(a.title)}</strong><span class="muted">${escapeHtml(a.detail)}</span>${a.why ? `<span class="why">${icon("spark", 14)} ${escapeHtml(a.why)}</span>` : ""}</div>
        ${a.done ? `<span class="pill good">Done</span>` : `<button class="btn ${i === 0 ? "primary" : ""}" data-action="${escapeHtml(a.key)}">Start<span class="sr-only">: ${escapeHtml(a.title)}</span></button>`}
      </li>`).join("")}</ol>
    ${left.length ? "" : `<p class="good-note">Everything's done for today. Rest is part of the plan too.</p>`}
    ${learnedChip()}
  </div>`;
}

function goalsCard() {
  const today = sumActivity(todayStr()), week = sumActivity(weekStart());
  const streak = currentStreak();
  return `<div class="card">
    <div class="card-head"><h3>Goals</h3><button class="link" data-go="settings">Change</button></div>
    <div class="rings">
      ${ring(today.questions / state.goals.daily, today.questions, `of ${state.goals.daily}`)}
      ${ring(state.goals.weeklyPapers ? week.papers / state.goals.weeklyPapers : 1, week.papers, `of ${state.goals.weeklyPapers}`)}
      ${ring(Math.min(1, streak / 7), streak, streak === 1 ? "day" : "days", { cls: "streak" })}
    </div>
    <div class="rings-labels"><span>Questions today</span><span>Papers this week</span><span>Day streak · best ${bestStreak()}</span></div>
  </div>`;
}

function weakCard() {
  const rec = recurringWeaknesses(4, scope());
  if (rec.length) return `<div class="card"><h3>Recurring weaknesses</h3><p class="muted">Patterns that keep coming back in your answers and papers.</p>
    ${weaknessList(rec, { compact: true })}<button class="btn ghost" data-go="insights" data-scroll="#ins-weak">See all and why</button></div>`;
  const weak = weakestTopics(5, scope());
  if (!weak.length) return `<div class="card"><h3>Weakest topics</h3><p class="muted">Appears once you've answered a few questions or logged a paper with topic marks.</p></div>`;
  return `<div class="card"><h3>Weakest topics</h3><ul class="list">${weak.map(t => `
    <li><div class="grow-1"><span>${escapeHtml(t.topic.title)}</span> <span class="muted">${t.unitCode}</span>
        <div class="mini-bar" data-tip="Mastery ${pct(t.m)}% · evidence on ${pct(t.coverage)}% of points"><span class="${masteryClass(t.m)}" style="width:${Math.max(2, pct(t.m))}%"></span></div></div>
      <span class="num-label">${pct(t.m)}%</span>
      <button class="chip-btn" data-quiz-topic="${t.topic.id}">Quiz</button></li>`).join("")}</ul></div>`;
}

function weeklyCard() {
  const cols = [];
  for (let i = 7; i >= 0; i--) {
    const from = addDays(weekStart(), -7 * i), t = sumActivity(from, addDays(from, 6));
    cols.push({ label: niceDate(from), value: t.questions, display: t.questions, current: i === 0,
      tip: `<b>Week of ${niceDate(from)}</b><br>${t.questions} questions${t.max ? `, ${Math.round(t.marks / t.max * 100)}% of marks` : ""}<br>${t.lessons} lessons · ${t.papers} papers` });
  }
  const max = Math.max(...cols.map(c => c.value));
  const log = Object.entries(state.readinessLog).sort(([a], [b]) => a.localeCompare(b)).slice(-60);
  const trend = log.length >= 2 ? `<h4>A* readiness over time</h4>` + lineChart(
      [{ name: "Readiness", cls: "s1", points: log.map(([d, v]) => ({ y: v.overall, tip: `<b>${niceDate(d)}</b><br>Readiness ${v.overall}` })) }],
      { xLabels: log.map(([d]) => niceDate(d)), aria: "A* readiness over time" }) : "";
  return `<div class="card"><h3>Weekly progress</h3><p class="muted">Questions answered each week. The dashed line is your weekly goal (${state.goals.daily * 7}).</p>
    ${columnChart(cols, max, { goal: state.goals.daily * 7 })}${trend}</div>`;
}

function renderCoach() {
  logReadiness(); applyRestDays(); save();
  const early = Object.keys(board().subjects).filter(k => !scope() || k === scope()).every(subjectEarly);
  // Nothing to show yet: no wall of zeros, just the 60-second starter and exam dates.
  if (isNewUser() || (scope() && subjectFresh(scope()))) {
    $("coach").innerHTML = `${welcome()}${lateNote()}${starterCard()}${countdowns()}${backupNotice()}`;
    return;
  }
  $("coach").innerHTML = `
    ${welcome()}
    ${lateNote()}
    ${todayCard()}
    ${typeof memoryMapCard === "function" ? memoryMapCard() : ""}
    ${coachHero()}
    ${weekOneCard()}
    ${focusCard()}
    ${balanceNote()}
    ${early ? "" : glanceTiles()}
    ${countdowns()}
    ${backupNotice()}
    <div class="grid-2">${actionsCard()}<div>${goalsCard()}${weakCard()}</div></div>
    ${early ? "" : weeklyCard()}`;
  animateCounts($("coach"));
}
// Welcome strip: greeting, date, and two honest chips (streak, next exam).
function welcome() {
  const h = new Date().getHours(), next = upcomingExams().filter(e => unitInScope(e.code))[0];
  const days = next ? daysBetween(todayStr(), next.date) : null;
  return `<div class="welcome">
    <div><p class="eyebrow">${scope() ? `${escapeHtml(scopeName())} · ` : ""}${new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}</p>
      <p class="coach-title">${h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"}</p></div>
    <div class="welcome-chips">
      ${streakChips()}
      ${next ? `<span class="w-chip">${icon("calendar", 16)}${days === 0 ? `${next.code} today` : `${next.code} in ${plural(days, "day")}`}</span>` : ""}
    </div>
  </div>`;
}

function runAction(key) {
  const a = recommendedActions().find(x => x.key === key);
  if (!a) return;
  pendingAction = a;
  const r = a.run;
  if (r.type === "quiz") startQuiz({ mode: r.mode || "smart", length: r.length || 5, subjectKey: r.subjectKey || null, topicId: r.topicId || null, pointIds: r.pointIds || null, kind: r.kind || null, actionKey: a.key });
  else if (r.type === "lesson") openLesson(r.id);
  else if (r.type === "feed") openFeed();
  else if (r.type === "page") { showTab(r.tab); if (r.view) showView($("tab-" + r.tab), r.view); }
}
// Called by lessons and papers when a started action is finished.
function finishPendingAction(match) {
  if (pendingAction && match(pendingAction)) { markActionDone(pendingAction.key); pendingAction = null; save(); toast("Action done. Nice work."); }
}

function initCoach() {
  $("coach").addEventListener("click", (e) => {
    const t = e.target.closest("[data-action],[data-go],[data-quiz-topic],[data-fix]");
    if (!t) return;
    if (t.dataset.fix) return startWeaknessQuiz(t.dataset.fix);
    if (t.dataset.action) runAction(t.dataset.action);
    else if (t.dataset.go) { showTab(t.dataset.go); if (t.dataset.scroll) $(t.dataset.scroll)?.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" }); }
    else if (t.dataset.quizTopic) startQuiz({ mode: "smart", topicId: t.dataset.quizTopic, length: 5 });
  });
}
