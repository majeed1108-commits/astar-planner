/* =======================================================================
   THE WEEK (v6.43): sizes of day, a weekly target and before-and-after.

   Why: a daily streak punishes one bad day and rewards opening the app. What
   moves a grade is coming back most days of the week and keeping up with the
   lessons the exam date needs. So:
   - Three sizes of day. 5 minutes (3 recall questions), 20 minutes (recall and
     part of a lesson) or a full lesson. A small day counts as showing up, never
     as a lesson, and the pace the exam date needs stays on screen.
   - After 2 missed days the app suggests 5 minutes. After 3 good small days it
     suggests the next size up. It only suggests: the size is yours.
   - A weekly target (Settings, 5 days to start with) in place of a streak.
     Monday starts fresh, and missed lessons are spread over the time left.
   - If the finish date isn't realistic it says so, and offers real choices.
   - Before and after: something you got wrong at least a week ago comes back as
     a new question, and the two answers are shown side by side.

   state.days[day] = 1 (5 min), 2 (20 min) or 3 (full), the largest done
   state.habit.size = { d, s }: the size picked for that day; goals.size: the usual one
   state.beforeAfter = { pointId: { was: try key, now: try key, d, gain } }
   ======================================================================= */
const WEEK = { days: 5, missed: 2, good: 3, perDayMax: 3, perDayHard: 2, beforeAfter: 7 };
const SIZE = { 1: ["5 min", "3 recall questions"], 2: ["20 min", "recall and part of a lesson"], 3: ["Full", "a whole lesson"] };
const MIX_WHY = "These are easy to mix up in an exam. It feels harder than doing one at a time, and that's the point: choosing which idea fits is the part exams test.";

const weekDays = () => clamp(Math.round(Number(state.goals?.days)) || WEEK.days, 1, 7);
const showedUp = (d) => activeDay(state.activity[d]);
const sizeDone = (d) => Number(state.days?.[d]) || (showedUp(d) ? 1 : 0);
const usualSize = () => [1, 2, 3].includes(state.goals?.size) ? state.goals.size : 3;
function daySize(t = todayStr()) { const s = state.habit?.size; return s?.d === t ? s.s : usualSize(); }
function setDaySize(s) { habit().size = { d: todayStr(), s }; save(); }

// Called after every answer and lesson: the largest size of day reached so far.
function markDay(t = todayStr()) {
  if (!showedUp(t)) return;
  const min = appMinutesOn(t) + loggedMinutesOn(t), qs = state.activity[t].questions || 0;
  const full = (state.activity[t].papers || 0) > 0 || (state.activity[t].mocks || 0) > 0 || lessonIds().some(id => state.history[id]?.some(e => e.d === t) && lessonDoneOn(id) === t);
  const s = full ? 3 : min >= 18 || qs >= 10 ? 2 : 1;
  if (s > (state.days?.[t] || 0)) (state.days ||= {})[t] = s;
}
const lessonMinutesOn = (id, t) => (state.timeLog?.[t]?.L?.[id] || 0) / 60;

/* A size to suggest, or null. Nothing on a day already started, and never the size already picked. */
function sizeSuggestion(t = todayStr()) {
  const s = state.habit?.size; if (s?.d === t || showedUp(t)) return null;
  const last = lastStudyDayBefore(t), usual = usualSize();
  if (!last) return null;
  const missed = daysBetween(last, t) - 1;
  if (missed >= WEEK.missed && usual > 1) return { s: 1, text: missed > 7 ? "Good to see you back. Five minutes today gets you going again, and everything is where you left it." : `${plural(missed, "day")} off happens. Five minutes today gets you going again, and nothing is lost.` };
  const recent = Object.keys(state.activity).filter(d => d < t && showedUp(d)).sort().slice(-WEEK.good);
  if (usual < 3 && recent.length === WEEK.good && daysBetween(recent[0], t) <= WEEK.good + 2 && recent.every(d => sizeDone(d) >= usual))
    return { s: usual + 1, up: true, text: `${WEEK.good} good days. Ready for ${SIZE[usual + 1][0] === "Full" ? "a full lesson" : SIZE[usual + 1][0]} today?` };
  return null;
}
function sizePickHtml() {
  const cur = daySize(), g = sizeSuggestion();
  return `<div class="size-pick" role="group" aria-label="How much today?">${[1, 2, 3].map(s => `<button type="button" class="size-btn" data-size="${s}" aria-pressed="${s === cur}"><strong>${SIZE[s][0]}</strong><span>${SIZE[s][1]}</span></button>`).join("")}</div>
    ${g ? `<p class="size-hint">${escapeHtml(g.text)} <button type="button" class="chip-btn" data-size="${g.s}">${g.s === 1 ? "Make today 5 minutes" : "Yes"}</button></p>` : ""}`;
}
// The 5-minute day's questions: due first, then whatever is closest to slipping.
function smallDayIds(n = 3) {
  const plan = focusActive() ? focusReviewIds() : reviewPlan().today.filter(inScope);
  const more = coveredIds().filter(id => !plan.includes(id) && (focusActive() ? focusSubjects().includes(pointInfo(id).subjectKey) : inScope(id)) && state.srs[id].last < todayStr())
    .sort((a, b) => (retrievability(a) ?? 1) - (retrievability(b) ?? 1));
  return [...plan, ...more].slice(0, n);
}

/* ---------- This week ---------- */
function weekState(t = todayStr()) {
  const mon = weekStart(t), days = Array.from({ length: 7 }, (_, i) => addDays(mon, i)), goal = weekDays();
  const done = days.filter(d => d <= t && showedUp(d)).length, leftDays = days.filter(d => d > t || (d === t && !showedUp(d))).length;
  const out = { mon, days, goal, done, leftDays, studyLeft: clamp(goal - done, 0, leftDays), spare: leftDays - Math.max(0, goal - done), lessonsDone: 0, lessonsGoal: 0, lessonsLeft: 0 };
  const f = focusActive(t) ? focusPlan() : null;
  if (f) {
    const ids = focusLessonIds(), from = f.start && f.start > mon ? f.start : mon;
    out.lessonsDone = ids.filter(id => { const d = lessonDoneOn(id); return d && d >= mon && d <= t; }).length;
    const left = ids.filter(id => !lessonLearnt(id)).length + out.lessonsDone, weeks = Math.max(1 / 7, (daysBetween(from, f.target) + 1) / 7);
    // A part week (the plan started on a Thursday, or ends on one) asks for its share only.
    const share = Math.min(1, (daysBetween(from, addDays(mon, 6)) + 1) / 7);
    const need = f.units ? neededPace(planUnits(f), from, { start: f.start, target: f.target }) : null;
    out.lessonsGoal = left ? Math.min(left, Math.ceil((need ? need.per * (need.left + out.lessonsDone) / need.left : left / Math.max(weeks, 1)) * share)) : 0;
    out.lessonsLeft = Math.max(0, out.lessonsGoal - out.lessonsDone);
  }
  return out;
}
// What a weekly number of lessons means on your study days.
function paceWords(per, days = weekDays()) {
  const d = per / days, r = Math.round(d * 10) / 10;
  if (d <= 1.05) return { ok: true, level: 0, text: `That fits one a day on ${plural(days, "study day")}.` };
  if (d <= WEEK.perDayHard) return { ok: true, level: 1, text: `About ${r} on each study day: some days need two.` };
  if (d <= WEEK.perDayMax) return { ok: false, level: 2, text: `That's ${r} on each study day, which is heavy.` };
  return { ok: false, level: 3, text: `That's ${r} on each study day, more than anyone can learn properly. The plan needs to change.` };
}
function weekText(w = weekState()) {
  const d = w.done >= w.goal ? `${w.done} study days. Target met.` : w.spare >= 0 ? `${w.done} of ${w.goal} study days${w.spare ? `, ${plural(w.spare, "spare day")}` : ""}` : `${plural(w.done, "study day")} so far, ${plural(w.leftDays, "day")} left`;
  return `${d}${w.lessonsGoal ? ` · ${w.lessonsDone} of ${w.lessonsGoal} lessons` : ""}`;
}
function weekDots(w = weekState()) {
  const t = todayStr(), name = (d) => parseDate(d).toLocaleDateString(undefined, { weekday: "long" });
  return `<span class="week-dots" role="img" aria-label="${w.days.filter(showedUp).map(name).join(", ") || "No days yet"} this week">${w.days.map(d => `<i class="wd s${d <= t ? sizeDone(d) : 0} ${d === t ? "now" : ""}" title="${name(d)}${sizeDone(d) ? ": " + SIZE[sizeDone(d)][0] : ""}"><b>${name(d)[0]}</b></i>`).join("")}</span>`;
}
const weekLineHtml = () => `<div class="week-line">${weekDots()}<span class="small">${escapeHtml(weekText())}</span></div>`;
// Overview and Coach chips.
function weekChips() {
  const w = weekState(), today = sumActivity(todayStr());
  return `<span class="w-chip ${w.done ? "on" : ""}" data-tip="Your week runs Monday to Sunday. Any study counts, even 5 minutes. Monday always starts fresh.">${icon("flame", 16)}${w.done >= w.goal ? `${w.done} days this week` : `${w.done} of ${w.goal} days this week`}</span>
    ${today.questions ? `<span class="w-chip on">${icon("check", 16)}${plural(today.questions, "question")} today</span>` : ""}`;
}
// Full weeks on target, newest back: for Insights and milestones.
function weeksOnTarget() {
  const first = Object.keys(state.activity).filter(showedUp).sort()[0]; if (!first) return { n: 0, of: 0 };
  let n = 0, of = 0;
  for (let m = weekStart(first); m <= weekStart(); m = addDays(m, 7)) {
    const c = Array.from({ length: 7 }, (_, i) => addDays(m, i)).filter(showedUp).length;
    if (m === weekStart() && c < weekDays()) continue;
    of++; if (c >= weekDays()) n++;
  }
  return { n, of };
}

/* ---------- When the pace isn't realistic: say so, and offer choices ---------- */
function paceOptions(t = todayStr()) {
  const f = focusPlan(), left = focusLessonIds().filter(id => !lessonLearnt(id)).length, exam = Object.keys(state.examDates).filter(c => unitByCode(c) && (!f.units ? unitByCode(c).subjectKey === f.subject : f.units.includes(c))).map(c => state.examDates[c]).sort();
  const days = weekDays(), weeks = Math.max(1 / 7, daysBetween(t, f.target) / 7), out = [], perWeek = (f.units && neededPace(planUnits(f), t, { start: f.start, target: f.target })?.per) || left / weeks;
  // Finish later, at one lesson a study day, still leaving time for papers before the first exam.
  const ease = addDays(t, Math.ceil(left / days * 7)), latest = exam.length ? addDays(exam[0], -42) : null;
  const to = latest && ease > latest ? latest : ease;
  if (!f.units && to > f.target) out.push({ k: "later", to, label: `Finish by ${niceDate(to)} ${to.slice(0, 4)}`, why: `${Math.ceil(left / Math.max(1 / 7, daysBetween(t, to) / 7))} lessons a week. ${exam.length ? `Your first exam is ${niceDate(exam[0])} ${exam[0].slice(0, 4)}, so that still leaves ${plural(Math.round(daysBetween(to, exam[0]) / 7), "week")} for papers and revision.` : "Add your exam dates to check this leaves time for papers."}` });
  if (days < 7) out.push({ k: "days", to: Math.min(7, days + 1), label: `Study ${Math.min(7, days + 1)} days a week`, why: `About ${Math.round(perWeek / Math.min(7, days + 1) * 10) / 10} lessons on each study day instead of ${Math.round(perWeek / days * 10) / 10}.` });
  if (!f.first) out.push({ k: "first", label: "Most examined first", why: "Same lessons and dates, but the points that come up least move to the end. If time runs out, what you miss costs the fewest marks." });
  else out.push({ k: "unfirst", label: "Back to the normal order", why: "Every lesson in specification order." });
  return out;
}
function openPace() {
  const p = focusPace();
  openReviewSheet({ title: "Your pace", sub: `${p.done} of ${p.total} lessons learnt`, body: `<p>${escapeHtml(p.text)}</p><p class="muted">Going faster than you can learn doesn't help: skimmed lessons come back as lost marks. Pick what suits you, or leave it as it is.</p>
    <div class="pace-opts">${paceOptions().map(o => `<button type="button" class="btn pace-opt" data-pace="${o.k}" data-pace-to="${o.to || ""}"><strong>${escapeHtml(o.label)}</strong><span class="muted">${escapeHtml(o.why)}</span></button>`).join("")}</div>
    ${focusPlan().mine ? `<button type="button" class="link" data-setup-open="1">Change subjects, units or exam dates</button>` : ""}` });
}
function setPace(k, to) {
  const f = focusPlan(); if (!f) return;
  if (k === "later") { f.target = to; if (f.until <= to) f.until = addDays(to, 2); }
  else if (k === "days") state.goals.days = Number(to);
  else if (k === "first") f.first = 1;
  else if (k === "unfirst") delete f.first;
  save(); closeReviewSheet(); toast("Done. Your plan has been spread out again."); refreshToday();
}

/* ---------- The reminder link (#go): one question, straight away ---------- */
function startGo() {
  const ids = smallDayIds(1);
  if (ids.length) { startQuiz({ mode: "due", items: reviewItems(ids), go: 1 }); return true; }
  const next = focusActive() ? nextFocusLesson() : null;
  if (next) { openLesson(next); return true; }
  return false;
}
function goMoreHtml(q) {
  const did = state.activity[todayStr()]?.questions || 0, w = weekState();
  return `<div class="card fade-in go-done"><h3>${q.go === 1 ? "That's one. Today counts." : "That's your 5 minutes."}</h3>
    ${weekDots(w)}<p class="muted">${escapeHtml(weekText(w))}</p>
    <div class="row">${q.go === 1 && did < 3 && smallDayIds(1).length ? `<button class="btn primary" data-go-more="2">Two more, about 3 minutes</button>` : `<button class="btn primary" data-go="${rootTab()}">See today's list</button>`}
      <button class="btn ghost" data-go="${rootTab()}">Done for now</button></div></div>`;
}

/* ---------- Before and after ----------
   Something you got wrong at least a week ago, asked again as a question you haven't seen. The two
   answers go side by side, with the marks gained. Real progress you can read, in your own words. */
const tryPoint = (key) => key.slice(0, key.indexOf("#"));
const tryQ = (key) => key.slice(key.indexOf("#") + 1, key.lastIndexOf("@"));
function oldMisses(t = todayStr()) {
  const by = {}, cut = addDays(t, -WEEK.beforeAfter);
  for (const [k, x] of Object.entries(state.tries || {})) {
    const id = tryPoint(k);
    if (x.got === undefined || x.d > cut || x.got / x.max >= 0.67 || !LESSONS[id] || !pointInfo(id) || !lessonStudied(id)) continue;
    const done = state.beforeAfter?.[id];
    if (done && x.d <= done.d) continue;
    if (!by[id] || state.tries[by[id]].at < x.at) by[id] = k;
  }
  return Object.entries(by).sort(([, a], [, b]) => state.tries[a].got / state.tries[a].max - state.tries[b].got / state.tries[b].max || examWeight(tryPoint(b)) - examWeight(tryPoint(a)));
}
const baThisWeek = (t = todayStr()) => Object.entries(state.beforeAfter || {}).find(([, x]) => x.d >= weekStart(t));
function beforeAfterStep(t = todayStr()) {
  const did = baThisWeek(t);
  if (did) return did[1].d === t ? { k: "before", done: true, label: "Before and after: done for this week", why: "" } : null;
  const m = oldMisses(t).find(([id]) => focusSubjects().includes(pointInfo(id).subjectKey));
  return m ? { k: "before", key: m[0], done: false, label: `Before and after: ${LESSONS[m[0]].title}`, why: `You dropped marks on this ${agoText(state.tries[m[1]].d)}. A new version of the question, then both answers side by side.` } : null;
}
function startBeforeAfter(id) {
  const was = (oldMisses().find(([i]) => i === id) || [])[1]; if (!was) return;
  const q = typeof pickUnseen === "function" ? pickUnseen(id, { avoid: tryQ(was), written: true }) : null;
  const qi = q ?? LESSONS[id].questions.findIndex((x, i) => !x.later && String(i) !== tryQ(was));
  startQuiz({ mode: "due", items: [{ type: "exam", pointId: id, qi: qi === -1 ? 0 : qi, review: true }], before: was });
}
// Called when that quiz ends.
function saveBeforeAfter(was, id) {
  const old = state.tries[was], now = Object.keys(state.tries).filter(k => tryPoint(k) === id && state.tries[k].got !== undefined && state.tries[k].at > old.at).sort((a, b) => state.tries[a].at - state.tries[b].at).pop();
  if (!now) return null;
  const n = state.tries[now], x = { was, now, d: todayStr(), gain: Math.round((n.got / n.max - old.got / old.max) * 100) };
  (state.beforeAfter ||= {})[id] = x; save(); return x;
}
function beforeAfterHtml(id, x) {
  const side = (key, head) => { const t = state.tries[key]; if (!t) return ""; const q = LESSONS[id].questions[tryQ(key)];
    return `<div class="ba-side"><p class="eyebrow">${head} · ${agoText(t.d)}</p>${q ? `<p class="small muted ba-q">${questionHtml({ ...q, table: null, svg: null })}</p>` : ""}<p class="ba-ans">${t.a.trim() ? escapeHtml(t.a) : "<em>No answer</em>"}</p><p><strong>${t.got} of ${t.max}</strong></p></div>`; };
  if (!state.tries[x.was] || !state.tries[x.now]) return "";
  return `<div class="ba"><div class="ba-cols">${side(x.was, "Before")}${side(x.now, "Now")}</div>
    <p class="${x.gain > 0 ? "good-note" : "muted"}">${x.gain > 0 ? `${icon("up", 16)} From ${pctOf(x.was)}% to ${pctOf(x.now)}% of the marks, on a question you hadn't seen.` : x.gain === 0 ? "The same share of the marks. It stays in your reviews, so there's another go soon." : "This one slipped. It comes back tomorrow, and the lesson is one tap away."}</p></div>`;
}
const pctOf = (key) => { const t = state.tries[key]; return Math.round(t.got / t.max * 100); };
function beforeAfterCard() {
  const all = Object.entries(state.beforeAfter || {}).filter(([id, x]) => LESSONS[id] && state.tries[x.was] && state.tries[x.now]).sort((a, b) => b[1].d.localeCompare(a[1].d));
  if (!all.length) return "";
  const gained = all.filter(([, x]) => x.gain > 0).length;
  return `<div class="card"><h3>Before and after</h3><p class="muted">Your own answers, at least a week apart, on different questions. ${gained} of ${all.length} gained marks.</p>
    ${all.slice(0, 3).map(([id, x]) => `<h4>${escapeHtml(LESSONS[id].title)}</h4>${beforeAfterHtml(id, x)}`).join("")}</div>`;
}
function initWeek() {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-size],[data-pace],[data-go-more]"); if (!b) return;
    if (b.dataset.size) { setDaySize(Number(b.dataset.size)); return refreshToday(); }
    if (b.dataset.pace) return setPace(b.dataset.pace, b.dataset.paceTo);
    if (b.dataset.goMore) { const ids = smallDayIds(2); if (ids.length) startQuiz({ mode: "due", items: reviewItems(ids), go: 3 }); else showTab(rootTab()); }
  });
}
