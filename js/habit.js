/* =======================================================================
   HABIT: the motivation loop (v5.10). See MOTIVATION.md for the design.
   Rules this file keeps:
   - Every reward comes from real evidence: an answer, a lesson, a paper
     or a mock. Opening the app earns nothing.
   - Streaks count study days, and saved rest days bridge a missed day.
     A broken streak is never shamed: the app offers a short way back.
   - No "one more" offers late at night or after a long sitting.
   - Predictions and mastery are never inflated to make a reward look bigger.
   ======================================================================= */
const HABIT = {
  restMax: 2,          // rest days you can hold
  restEvery: 7,        // one rest day earned for every 7 study days in a row
  lateFrom: 23, lateTo: 5,   // no nudges to keep going between 11 pm and 5 am
  longSitting: 45,     // minutes: after this, suggest a break instead of another round
  sittingGap: 20,      // minutes without an answer that end a sitting
  starterLength: 3,
  weekOneDays: 14      // the first-week guide shows for up to 14 days after your first answer
};
function habit() {
  const h = state.habit ||= {};
  h.rest ||= {}; h.earned ||= {};
  if (typeof h.restDays !== "number") h.restDays = 1;   // everyone starts with one rest day
  return h;
}
// Reminder times after 9:30 pm or before 6 am eat into sleep (Settings says so).
const lateReminder = (t) => !!t && (t >= "21:30" || t < "06:00");
const lateNight = (d = new Date()) => d.getHours() >= HABIT.lateFrom || d.getHours() < HABIT.lateTo;
const isNewUser = () => totalAnswers() === 0 && !state.papers.length && !Object.keys(state.results).length && !Object.values(state.activity).some(activeDay);
const subjectStarted = (k) => Object.keys(state.history).some(id => state.history[id].length && pointInfo(id)?.subjectKey === k);
// No answers, papers or results in this subject yet.
const subjectFresh = (k) => !subjectStarted(k) && !state.papers.some(p => unitByCode(p.unit)?.subjectKey === k) && !Object.keys(state.results).some(c => unitByCode(c)?.subjectKey === k);
/* ---------- Early days ----------
   A grade from three answers would mostly be noise, and a "U" after a first try
   teaches nothing. Until a subject has 10 answers (or a paper or result), the
   app shows how close the first estimate is instead of a grade. Nothing is
   faked: the estimate appears, with its range, as soon as there is enough evidence. */
const ESTIMATE_AT = 10;
function subjectAnswers(k) {
  let n = 0;
  for (const [id, h] of Object.entries(state.history)) if (pointInfo(id)?.subjectKey === k) n += h.length;
  return n;
}
const subjectHasPapers = (k) => state.papers.some(p => unitByCode(p.unit)?.subjectKey === k) || Object.keys(state.results).some(c => unitByCode(c)?.subjectKey === k);
// v6.39: a predicted grade after 2 of 98 lessons says nothing about ability (it showed U and
// "Chance of A*: 0%"). It stays hidden until most of a unit (GRADE_AFTER of its lessons) is
// learnt, or a paper or result is logged; lessons learnt are shown instead.
const GRADE_AFTER = 0.75;
function gradeUnitProgress(k) {
  let best = null;
  allUnits().filter(u => u.subjectKey === k).forEach(u => {
    const ids = unitPoints(u.code).map(p => p.id).filter(id => LESSONS[id]);
    if (!ids.length) return;
    const n = ids.filter(id => typeof lessonLearnt === "function" ? lessonLearnt(id) : !!lessonResult(id)).length, of = Math.ceil(ids.length * GRADE_AFTER);
    if (!best || n / of > best.n / best.of) best = { code: u.code, n: Math.min(n, of), of, total: ids.length };
  });
  return best || { code: "", n: 0, of: 1, total: 0 };
}
const gradeHidden = (k) => !subjectHasPapers(k) && (() => { const g = gradeUnitProgress(k); return g.n < g.of; })();
const subjectEarly = (k) => !subjectHasPapers(k) && (subjectAnswers(k) < ESTIMATE_AT || gradeHidden(k));
// What the early ring and bar count: answers at first, then lessons learnt in the furthest unit.
function estimateProgress(k) {
  if (subjectAnswers(k) < ESTIMATE_AT) return { n: subjectAnswers(k), of: ESTIMATE_AT, unit: "answers", label: "Answers towards a first predicted grade" };
  const g = gradeUnitProgress(k);
  return { n: g.n, of: g.of, unit: "lessons", code: g.code, total: g.total, label: `Lessons learnt towards a first predicted grade (${g.code})` };
}
function estimateBlock(k, cls = "") {
  const e = estimateProgress(k), left = e.of - e.n;
  const text = e.unit === "answers"
    ? (e.n ? `${plural(left, "more answer")} to your first estimate` : `Your first estimate comes after ${ESTIMATE_AT} answers`)
    : `${e.n} ${e.code} lessons learnt. A predicted grade appears after ${e.of} of its ${e.total}, so it reflects what you've studied, not what you haven't reached yet.`;
  return `<div class="estimate ${cls}"><div class="progress" role="progressbar" aria-label="${escapeHtml(e.label)}" aria-valuemin="0" aria-valuemax="${e.of}" aria-valuenow="${e.n}"><span style="width:${e.n / e.of * 100}%"></span></div>
    <span>${text}</span></div>`;
}
function lastStudyDayBefore(day) {
  return Object.keys(state.activity).filter(d => d < day && activeDay(state.activity[d])).sort().pop() || null;
}

/* ---------- Rest days ----------
   A short gap (no more days than the rest days you hold) is bridged so the
   streak carries on. A longer gap isn't bridged and no rest days are spent:
   the streak starts again with the next answer. */
function applyRestDays(today = todayStr()) {
  const h = habit(), last = lastStudyDayBefore(today);
  if (!last) return 0;
  const missing = [];
  for (let d = addDays(last, 1); d < today; d = addDays(d, 1)) if (!h.rest[d]) missing.push(d);
  if (!missing.length || missing.length > h.restDays) return 0;
  missing.forEach(d => { h.rest[d] = true; });
  h.restDays -= missing.length;
  h.restNote = { day: today, n: missing.length };
  return missing.length;
}

/* ---------- After every piece of study (called from logActivity) ---------- */
function habitAfterStudy() {
  const h = habit(), today = todayStr(), now = Date.now();
  // A sitting: answers with no gap longer than 20 minutes.
  if (!h.sitting || now - h.sitting.last > HABIT.sittingGap * 60000) h.sitting = { start: now, last: now };
  else h.sitting.last = now;
  const streak = currentStreak();
  if (streak > 0 && streak % HABIT.restEvery === 0 && !h.earned[today]) {
    h.earned[today] = streak;
    if (h.restDays < HABIT.restMax) { h.restDays++; h.newRest = today; }
  }
  const t = sumActivity(today);
  if (t.questions >= state.goals.daily && h.goalDay !== today) {
    h.goalDay = today;
    if (typeof toast === "function") toast(`Daily goal done: ${t.questions} questions. Anything more today is a bonus.`);
  }
}
const sittingMinutes = () => { const s = habit().sitting; return s && Date.now() - s.last < HABIT.sittingGap * 60000 ? Math.round((s.last - s.start) / 60000) : 0; };

/* ---------- What a session earned ----------
   results: [{ pointId, got, max, boxBefore, firstEvidence, cf }] (quiz, starter or mock). */
function sessionRewards(results, { dayWasActive = true } = {}) {
  const ids = [...new Set(results.map(r => r.pointId))];
  const first = (id) => results.find(r => r.pointId === id);
  const lit = ids.filter(id => results.some(r => r.pointId === id && r.firstEvidence));
  const boxUp = ids.filter(id => !lit.includes(id) && first(id).boxBefore > 0 && leitnerBox(id) > first(id).boxBefore);
  const longTerm = boxUp.filter(id => leitnerBox(id) === 5);
  const fixed = ids.filter(id => {
    const h = state.history[id] || [], last = h[h.length - 1];
    if (!last || last.p < 80) return false;
    const prior = h.slice(0, -1);
    let bad = -1; prior.forEach((e, i) => { if (e.cf === 3 && e.p < 50) bad = i; });
    return bad >= 0 && !prior.slice(bad + 1).some(e => e.p >= 80);
  });
  const today = todayStr(), tomorrow = addDays(today, 1);
  const dueTomorrow = Object.entries(state.srs).filter(([id, s]) => s.due && s.due <= tomorrow && s.due > today && LESSONS[id] && pointInfo(id)).length;
  return {
    lit, boxUp, longTerm, fixed, dueTomorrow,
    streak: currentStreak(),
    secured: !dayWasActive && activeDay(state.activity[today]),
    restEarned: habit().newRest === today
  };
}
// The "what you earned" list. Each line is a fact about your evidence, so it varies with what you actually did.
function rewardsHtml(rw) {
  const items = [];
  if (rw.secured) items.push(["flame", rw.streak > 1 ? `Day ${rw.streak} of your streak` : "Streak started", rw.streak > 1 ? "Today counts. Come back tomorrow to keep it going." : "Study tomorrow and it becomes 2 days."]);
  if (rw.lit.length) items.push(["spark", `${plural(rw.lit.length, "new point")} lit up`, "These points now have evidence, so the coach can plan around them."]);
  if (rw.longTerm.length) items.push(["shield", `${plural(rw.longTerm.length, "point")} in long-term memory`, "Predicted to last more than 3 weeks before it fades."]);
  else if (rw.boxUp.length) items.push(["up", `${plural(rw.boxUp.length, "point")} moved up a memory box`, "You'll remember these for longer, so their next review is further away."]);
  if (rw.fixed.length) items.push(["redo", `Fixed ${plural(rw.fixed.length, "misconception")}`, "You were sure and wrong before. Now you're right."]);
  if (rw.restEarned) items.push(["shield", "Rest day earned", `For 7 study days in a row. You hold ${plural(habit().restDays, "rest day")}: one covers a missed day so your streak carries on.`]);
  if (!items.length) return "";
  return `<div class="earned" aria-label="What you earned"><p class="eyebrow">What you earned</p><ul>${items.map(([ic, t, d], i) =>
    `<li style="--i:${i}"><span class="earned-icon">${icon(ic, 18)}</span><span><strong>${escapeHtml(t)}</strong><span class="muted">${escapeHtml(d)}</span></span></li>`).join("")}</ul></div>`;
}
// The end of a session: one honest next step. Late at night or after a long sitting, that step is rest.
function nextStepHtml(rw, weak = []) {
  const tomorrow = rw.dueTomorrow ? `<p class="muted next-loop">${icon("calendar", 16)} Tomorrow: ${plural(rw.dueTomorrow, "review")} ready, about ${Math.max(2, Math.round(rw.dueTomorrow * 0.7))} min.</p>` : "";
  if (lateNight()) return `<div class="notice rest-note"><div><strong>That's a good place to stop.</strong><p class="muted">It's late, and sleep is when today's learning gets stored. Your reviews will be waiting in the morning.</p></div></div>${tomorrow}`;
  const mins = sittingMinutes();
  if (mins >= HABIT.longSitting) return `<div class="notice rest-note"><div><strong>You've been going for ${mins} minutes.</strong><p class="muted">Take a 10-minute break. A rest between rounds helps the last one stick, and the next round goes better.</p></div></div>${tomorrow}`;
  const one = weak.length ? `<button class="btn primary" data-habit="redo" data-ids="${weak.slice(0, 3).join(",")}">Fix what you missed (${Math.min(3, weak.length)} questions)</button>`
    : `<button class="btn primary" data-habit="stretch">One more: 3 harder questions</button>`;
  return `<div class="one-more">${one}</div>${tomorrow}`;
}

/* ---------- Starter check: the first 60 seconds ----------
   Three multiple-choice questions on the most examined points of a subject's
   first unit, from different topics. Real answers, so they light up real points. */
function starterPoints(k, n = HABIT.starterLength) {
  const pts = allPoints().filter(p => p.subjectKey === k && LESSONS[p.id] && hasMcq(p.id));
  if (!pts.length) return [];
  const unit = pts[0].unit.code, inUnit = pts.filter(p => p.unit.code === unit);
  const ranked = inUnit.slice().sort((a, b) => examWeight(b.id) - examWeight(a.id));
  const out = [], topics = new Set();
  for (const p of ranked) if (out.length < n && !topics.has(p.topic.id)) { out.push(p.id); topics.add(p.topic.id); }
  for (const p of ranked) if (out.length < n && !out.includes(p.id)) out.push(p.id);
  return out;
}
function startStarter(k) {
  const ids = starterPoints(k);
  if (!ids.length) return;
  if (scope() !== k) setScope(k);
  startQuiz({ mode: "mcq", items: ids.map(id => mcqItem(id, 0)), starter: k });
}
function starterCard(everySubject = false) {
  const subs = Object.entries(board().subjects).filter(([k]) => everySubject || !scope() || k === scope());
  const single = subs.length === 1;
  return `<div class="card starter">
    <p class="eyebrow">${single ? escapeHtml(subs[0][1].name) + " · " : ""}Start here</p>
    <h3 class="starter-title">See where you stand in 60 seconds</h3>
    <p>Three quick questions on the most examined points${single ? "" : " of one subject"}. Each answer lights up a point on your map, and the coach starts planning around you.</p>
    <p class="muted">No sign-up. Nothing leaves this device.</p>
    ${single ? `<button class="btn primary starter-go" data-starter="${subs[0][0]}">Start the 60-second check</button>`
      : `<p class="starter-pick-label">Pick a subject to start with</p><div class="starter-pick">${subs.map(([k, s]) => `<button class="btn starter-sub sc-${k}" data-starter="${k}"><span class="sw-dot" aria-hidden="true"></span>${escapeHtml(s.name)}</button>`).join("")}</div>`}
  </div>`;
}
// The starter's results: the first win, the first open loop (tomorrow's review), then a choice.
function starterSummaryHtml(q) {
  const k = q.starter, sub = board().subjects[k];
  const right = q.results.filter(r => r.got === r.max).length, n = q.results.length;
  const unit = pointInfo(q.results[0].pointId).unit;
  const pts = unitPoints(unit.code).filter(p => LESSONS[p.id]);
  const litNow = new Set(q.results.map(r => r.pointId));
  const dots = pts.map(p => {
    const lit = litNow.has(p.id), had = !lit && state.history[p.id]?.length;
    return `<i class="dot ${lit ? "lit " + masteryClass(pointMastery(p.id).m) : had ? masteryClass(pointMastery(p.id).m) : ""}" title="${escapeHtml(p.text)}"></i>`;
  }).join("");
  const head = right === n ? "All three right. Strong start." : right === 0 ? "A real starting point." : `${right} of ${n} right. Good start.`;
  const sub2 = right === n ? "These come back in a few days to check they've stuck." : "The ones you missed come back tomorrow. That's how they stick.";
  return `<div class="card starter-done fade-in">
    <p class="eyebrow">${escapeHtml(sub.name)} · starter check</p>
    <h3 class="starter-title">${head}</h3>
    <p>${sub2}</p>
    <div class="map-dots" aria-label="${n} of ${pts.length} ${escapeHtml(unit.code)} points now have evidence">${dots}</div>
    <p class="muted small">${escapeHtml(unit.code)}: ${n} of ${pts.length} points lit. Each dot is one point in the specification.</p>
    ${rewardsHtml(sessionRewards(q.results, { dayWasActive: q.dayWasActive }))}
    <p class="muted">Your first predicted grade appears after ${ESTIMATE_AT} answers in a subject, with an honest range. It is never padded to look better.</p>
    <div class="row">${lateNight() ? "" : `<button class="btn primary" data-habit="more" data-subject="${k}">Keep going: 5 more (about 3 min)</button>`}
      ${Object.keys(state.examDates).length ? "" : `<button class="btn" data-go="plan">Add my exam dates</button>`}
      <button class="btn ghost" data-go="coach">Done for now</button></div>
  </div>`;
}

/* ---------- First week: a short guide of real study steps ----------
   Shown for the first two weeks or until done. The first step is already done
   when you see it (you did the starter), which makes the rest feel close. */
function weekOneSteps() {
  const days = Object.keys(state.activity).filter(d => activeDay(state.activity[d]));
  const twoDays = Object.values(state.history).some(h => new Set(h.map(e => e.d)).size >= 2);
  const lessonDone = lessonIds().some(lessonResult);
  const timed = Object.values(state.history).some(h => h.some(e => e.s === "timed" || e.s === "mock")) || state.papers.length > 0;
  return [
    { done: totalAnswers() > 0, label: "Answer your first questions", go: "starter" },
    { done: Object.keys(state.examDates).length > 0, label: "Add your exam dates", why: "so the coach knows what's urgent", go: "plan" },
    { done: lessonDone, label: "Finish a lesson", why: "notes, then exam questions you mark", go: "learn" },
    { done: twoDays, label: "Do your first review on another day", why: "the step that makes memory last", go: "review" },
    { done: totalAnswers() >= 30, label: "Reach 30 answers", why: "your predicted grade gets much firmer", go: "quiz" },
    { done: timed, label: "Try a timed exam question or mock", why: "practice at exam pace", go: "timed" },
    { done: days.length >= 3, label: "Study on 3 different days", go: "quiz" }
  ];
}
function weekOneCard() {
  const firstDay = Object.keys(state.activity).filter(d => activeDay(state.activity[d])).sort()[0];
  if (!firstDay || daysBetween(firstDay, todayStr()) >= HABIT.weekOneDays) return "";
  const steps = weekOneSteps(), done = steps.filter(s => s.done).length;
  if (done === steps.length) return "";
  const next = steps.findIndex(s => !s.done);
  return `<div class="card week-one">
    <div class="card-head"><h3>Your first week</h3><span class="muted">${done} of ${steps.length} done</span></div>
    <div class="progress" role="progressbar" aria-label="First week steps" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="${done}"><span style="width:${done / steps.length * 100}%"></span></div>
    <ol class="w1-steps">${steps.map((s, i) => `<li class="${s.done ? "done" : i === next ? "next" : ""}">
      <span class="w1-mark">${s.done ? icon("check", 16) : i + 1}</span>
      <span class="grow-1"><strong>${escapeHtml(s.label)}</strong>${s.why && !s.done ? `<span class="muted w1-why">${escapeHtml(s.why)}</span>` : ""}</span>
      ${!s.done && i === next ? `<button class="btn primary small-btn" data-habit="w1" data-go-step="${s.go}">Go</button>` : ""}</li>`).join("")}</ol>
  </div>`;
}

/* ---------- Coming back after a break: no guilt, a short way in ---------- */
function comebackCard() {
  const today = todayStr();
  if (isNewUser() || activeDay(state.activity[today]) || lateNight()) return "";   // no nudges late at night
  const last = lastStudyDayBefore(today);
  if (!last || daysBetween(last, today) < 3 || currentStreak() > 0) return "";
  const due = dueIds().filter(inScope).length, best = bestStreak();
  return `<div class="card comeback">
    <div><p class="eyebrow">Welcome back</p><h3>Everything is where you left it</h3>
      <p>Memory fades a little between sessions; it doesn't vanish. The quickest way back in is a 5-minute review of what slipped most${due ? ` (${plural(due, "point")} ready)` : ""}.</p>
      ${best >= 3 ? `<p class="muted">Your best streak is ${best} days. Today's first answer starts a new one.</p>` : ""}</div>
    <button class="btn primary" data-habit="comeback">Start a 5-minute review</button>
  </div>`;
}

/* ---------- Late at night ---------- */
function lateNote() {
  if (!lateNight()) return "";
  return `<div class="notice rest-note"><div><strong>It's late.</strong><p class="muted">Sleep is when today's learning gets stored, so tonight anything more is a bonus, not a target. If you've studied today, your streak is already safe.</p></div></div>`;
}

/* ---------- Busy but not learning ----------
   If most of this week's answers were quick recall cards, the streak is real
   but the grade won't move much. Say so, kindly. */
function balanceNote() {
  const from = addDays(todayStr(), -6);
  let all = 0, quick = 0;
  for (const h of Object.values(state.history)) for (const e of h) if (e.d >= from) { all++; if (e.s === "feed" || e.s === "card") quick++; }
  if (all < 30 || quick / all < 0.7) return "";
  return `<div class="notice"><div><strong>Mix in some exam questions</strong><p class="muted">${Math.round(quick / all * 100)}% of this week's answers were quick recall cards. They keep facts fresh, but written and calculation questions are what move your grade.</p></div>
    <button class="btn" data-habit="exam">Exam questions</button></div>`;
}

/* ---------- Streak chips (Overview and Coach) ---------- */
function streakChips() {
  const h = habit(), streak = currentStreak(), today = sumActivity(todayStr()), goal = state.goals.daily;
  const restTip = `Rest days: you hold ${h.restDays} of ${HABIT.restMax}. One covers a missed day so your streak carries on. You earn one for every ${HABIT.restEvery} study days in a row.`;
  const note = h.restNote?.day === todayStr() ? `<span class="w-chip rest" data-tip="${escapeHtml(restTip)}">${icon("shield", 16)}Rest day used, streak kept</span>` : "";
  return `<span class="w-chip ${streak ? "on" : ""}">${icon("flame", 16)}${streak ? `${streak}-day streak` : "Start a streak today"}</span>
    ${note || (h.restDays && !isNewUser() ? `<span class="w-chip" data-tip="${escapeHtml(restTip)}" tabindex="0">${icon("shield", 16)}${plural(h.restDays, "rest day")}</span>` : "")}
    <span class="w-chip ${today.questions >= goal ? "on" : ""}">${icon("check", 16)}${today.questions ? `${today.questions} of ${goal} questions today` : `Today: ${goal} questions`}</span>`;
}

/* ---------- Study habit (Insights): stickiness and learning, side by side ---------- */
function habitStats() {
  const today = todayStr(), from = addDays(today, -13);
  const days = Object.keys(state.activity).filter(d => d >= from && activeDay(state.activity[d])).length;
  // Came back after a miss: a study day that followed at least one missed day.
  const all = Object.keys(state.activity).filter(d => activeDay(state.activity[d])).sort();
  let returns = 0; for (let i = 1; i < all.length; i++) if (daysBetween(all[i - 1], all[i]) > 1) returns++;
  // Reviews done on time: answers to a point whose review was due, given within 2 days of the due date.
  let reviewed = 0, onTime = 0;
  for (const s of Object.values(state.srs)) if (s.prev?.due && s.last && s.prev.last) { reviewed++; if (daysBetween(s.prev.due, s.last) <= 2) onTime++; }
  const sess = (state.adapt?.sessions || []).filter(s => s.d >= from);
  const avgMin = sess.length ? Math.round(mean(sess.map(s => s.min || 0))) : null;
  const ans = Object.values(state.history).reduce((n, h) => n + h.filter(e => e.d >= from).length, 0);
  return { days, returns, reviewed, onTime: reviewed ? Math.round(onTime / reviewed * 100) : null, avgMin, perDay: days ? Math.round(ans / days) : 0 };
}
function habitCard() {
  const s = habitStats();
  if (!s.days) return "";
  return `<div class="card"><h3>Your study habit</h3><p class="muted">The last 2 weeks on this device. A good habit is regular and spaced, not long.</p>
    <div class="stats compact">
      ${statTile(`${s.days}<small>/14</small>`, "Days studied", "last 2 weeks")}
      ${statTile(s.perDay, "Answers a day", "on days you studied")}
      ${statTile(s.onTime === null ? "–" : s.onTime + "%", "Reviews on time", s.reviewed ? `of ${plural(s.reviewed, "review")}` : "after your first reviews")}
      ${statTile(s.returns, "Comebacks", "times you returned after a missed day")}
    </div></div>`;
}

/* ---------- Clicks ---------- */
function initHabit() {
  const used = applyRestDays();
  if (used) { save(); setTimeout(() => toast(`Rest day used: your streak carries on. ${plural(habit().restDays, "rest day")} left.`), 800); }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-starter],[data-habit]");
    if (!t) return;
    if (t.dataset.starter) return startStarter(t.dataset.starter);
    const k = t.dataset.habit;
    if (k === "more") startQuiz({ mode: "mcq", length: 5, subjectKey: t.dataset.subject || scope() });
    else if (k === "redo") startQuiz({ mode: "smart", pointIds: t.dataset.ids.split(","), length: 3 });
    else if (k === "stretch") startQuiz({ mode: "smart", length: 3, subjectKey: scope() });
    else if (k === "comeback") startQuiz({ mode: dueIds().filter(inScope).length ? "due" : "smart", length: 5, subjectKey: scope() });
    else if (k === "exam") startQuiz({ mode: "smart", length: 5, subjectKey: scope(), kind: null });
    else if (k === "w1") {
      const g = t.dataset.goStep;
      if (g === "starter") startStarter(scope() || Object.keys(board().subjects)[0]);
      else if (g === "plan") showTab("plan");
      else if (g === "learn") { showTab("learn"); if (typeof openLessonSheet === "function") openLessonSheet(); }
      else if (g === "review") startQuiz({ mode: dueIds().filter(inScope).length ? "due" : "smart", length: 5, subjectKey: scope() });
      else if (g === "timed") startQuiz({ mode: "timed", length: 1, subjectKey: scope() });
      else startQuiz({ mode: "smart", length: 10, subjectKey: scope() });
    }
  });
}
