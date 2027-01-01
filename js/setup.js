/* =======================================================================
   SETUP: a plan for each student, and the placement check (v6.43).

   Until now every student got the same plan: Chemistry first, one lesson a day.
   Now a new student says which subjects, units and exam series are theirs, how
   many days a week and how long, and the plan (state.focusPlan, js/focus.js) is
   built from that. A plan already in use is left exactly as it is: whoever
   started with Chemistry first keeps it, with its dates and progress.

   state.focusPlan = { mine: 1, subject, subjects: [..], units: [codes], order: "mix" | "one",
     perDay, days (a week), start, target (finish lessons by), until (last exam) }

   The placement check: about 15 minutes of mixed written questions, a topic at a
   time in turn, easy to stop and carry on. Two right answers on a point skip its
   lesson, and it's checked again a week later. One miss means that topic gets
   its full teaching. state.place = { log: [{ id, q, got, max, u?, d }], done? }
   state.skip[pointId] = { on, at }
   ======================================================================= */
const PLACE = { minutes: 15, perMark: 0.7, right: 0.67, maxMarks: 3, more: 10, recheck: 7 };

/* ---------- Whose plan is it? ---------- */
// The Chemistry-first plan was once given to everyone. It's only really yours if Chemistry is one of your
// subjects: you've studied it, or ticked a Chemistry unit.
function defaultPlanFits(f = state.focusPlan) {
  if (!f || f.mine) return !!f;
  const units = state.form?.units || [], has = (code) => unitByCode(code)?.subjectKey === f.subject;
  if (units.length) return units.some(has);
  return Object.keys(state.history).some(id => pointInfo(id)?.subjectKey === f.subject) || Object.keys(state.teach || {}).some(id => pointInfo(id)?.subjectKey === f.subject);
}
const needsSetup = () => !state.focusPlan || (!state.focusPlan.mine && !defaultPlanFits());

/* ---------- Exam series ---------- */
const SERIES = [["01", "08", "January"], ["05", "10", "May and June"], ["10", "05", "October"]];
function nextSeries(n = 7, t = todayStr()) {
  const out = [], y0 = Number(t.slice(0, 4));
  for (let y = y0; out.length < n; y++) for (const [m, d, name] of SERIES) { const date = `${y}-${m}-${d}`; if (date > addDays(t, 21) && out.length < n) out.push({ date, name: `${name} ${y}` }); }
  return out;
}
// When the lessons should be finished: leaves a quarter of the time (2 to 8 weeks) for papers.
function lessonTarget(start, lastExam) {
  const days = Math.max(1, daysBetween(start, lastExam));
  return addDays(lastExam, -clamp(Math.round(days * 0.25), Math.min(14, Math.floor(days / 2)), 56));
}
/* The pace a plan needs: lessons a week, and the date that sets it. Each exam series has its own finish
   line (AS units in May need learning by April, whatever the A2 units are doing), so the steepest one counts. */
function neededPace(units, t = todayStr(), { start = t, target = null, have = lessonIds() } = {}) {
  let best = null;
  const mine = have.filter(id => units[pointInfo(id).unit.code] && !lessonLearnt(id));
  for (const d of [...new Set(Object.values(units))].filter(d => d > t).sort()) {
    const line = [lessonTarget(start, d), target].filter(Boolean).sort()[0], left = mine.filter(id => units[pointInfo(id).unit.code] <= d).length;
    if (!left) continue;
    const per = left / (Math.max(1, daysBetween(t, line) + 1) / 7);
    if (!best || per > best.per + 0.01) best = { per, by: line < t ? t : line, left, exam: d };
  }
  return best;
}
const planUnits = (f = focusPlan()) => Object.fromEntries((f?.units || []).filter(c => state.examDates[c]).map(c => [c, state.examDates[c]]));
// Save a student's own plan. units: { code: exam date }.
function saveOwnPlan({ units, days = 5, minutes = 45, order = "mix" }) {
  const codes = Object.keys(units), t = todayStr();
  const first = (k) => codes.filter(c => unitByCode(c)?.subjectKey === k).map(c => units[c]).sort()[0];
  const subjects = [...new Set(codes.map(c => unitByCode(c)?.subjectKey).filter(Boolean))].sort((a, b) => first(a).localeCompare(first(b)));
  const last = Object.values(units).sort().pop();
  state.form = { ...state.form, start: t, hours: Math.max(1, Math.round(days * minutes / 60)), units: codes }; delete state.form.exam;   // each unit has its own date
  state.examDates = { ...state.examDates }; allUnits().forEach(u => { if (units[u.code]) state.examDates[u.code] = units[u.code]; else delete state.examDates[u.code]; });
  state.focusPlan = { mine: 1, subject: subjects[0], subjects, units: codes, order: subjects.length > 1 ? order : "one", perDay: 1, days, start: t, target: lessonTarget(t, last), until: addDays(last, 1) };
  state.goals = { ...state.goals, days, minutes: clamp(minutes, 15, 600), size: minutes <= 10 ? 1 : minutes <= 25 ? 2 : 3 };
  bringBackPoints();
  state.onboarded = true; state.arabicMode = false;
  state.focus = subjects.length === 1 ? subjects[0] : null; state.subject = subjects[0];
  const firstLesson = nextFocusLesson(); if (firstLesson) state.lesson = firstLesson;
  save();
  return state.focusPlan;
}

/* ---------- The setup sheet ---------- */
let setupDraft = null;
function openSetup() {
  const f = state.focusPlan, have = state.form?.units || [], series = nextSeries(1)[0].date;
  const own = f && defaultPlanFits(f);
  setupDraft = { step: 1, subjects: new Set(own ? [...focusSubjects(), ...have.map(c => unitByCode(c)?.subjectKey).filter(Boolean)] : scope() ? [scope()] : []),
    units: Object.fromEntries(have.filter(c => unitByCode(c)).map(c => [c, state.examDates[c] || series])), days: state.goals?.days || 5, minutes: state.goals?.minutes === 120 ? 45 : state.goals?.minutes || 45, order: f?.order || "mix", replacing: !!own };
  openReviewSheet({ title: own ? "Change your plan" : "Make your plan", sub: "About a minute", body: `<div id="setup-body"></div>` });
  renderSetup();
}
function renderSetup() {
  const el = $("setup-body"), s = setupDraft; if (!el || !s) return;
  const subs = Object.entries(board().subjects), nav = (back, next, label = "Next") => `<p class="form-error" id="setup-err" role="alert"></p><div class="row spread">${back ? `<button class="btn ghost" data-setup="back">Back</button>` : "<span></span>"}<button class="btn primary" data-setup="${next}">${label}</button></div>`;
  let html = `<p class="eyebrow">Step ${s.step} of 3</p>`;
  if (s.step === 1) html += `<h3>Which subjects are you taking?</h3>
    <div class="setup-pick">${subs.map(([k, x]) => `<button type="button" class="btn setup-sub sc-${k}" data-setup-sub="${k}" aria-pressed="${s.subjects.has(k)}"><span class="sw-dot" aria-hidden="true"></span>${escapeHtml(x.name)}</button>`).join("")}</div>
    <p class="muted small">Further Maths and your applied maths units are chosen in Settings.</p>${nav(false, "next")}`;
  else if (s.step === 2) {
    const ser = nextSeries(), opts = (d) => [...ser, ...(d && !ser.some(x => x.date === d) ? [{ date: d, name: niceDate(d) + " " + d.slice(0, 4) }] : [])].sort((a, b) => a.date.localeCompare(b.date)).map(x => `<option value="${x.date}" ${x.date === d ? "selected" : ""}>${x.name}</option>`).join("");
    html += `<h3>Which units, and when?</h3><p class="muted">Untick any you've already sat or aren't sitting. You can put in exact dates later, in Plan.</p>
      ${subs.filter(([k]) => s.subjects.has(k)).map(([k, x]) => `<fieldset class="setup-units"><legend>${escapeHtml(x.name)}</legend>${x.units.map(u => `<div class="setup-unit"><label class="check"><input type="checkbox" data-setup-unit="${u.code}" ${s.units[u.code] ? "checked" : ""}> <span>${escapeHtml(u.title)}</span></label>
        <select data-setup-date="${u.code}" aria-label="${u.code} exam series" ${s.units[u.code] ? "" : "disabled"}>${opts(s.units[u.code])}</select></div>`).join("")}</fieldset>`).join("")}${nav(true, "next")}`;
  } else {
    const multi = s.subjects.size > 1, pick = (name, v, list) => `<div class="seg setup-seg" role="radiogroup" aria-label="${name}">${list.map(([x, l]) => `<button type="button" role="radio" data-setup-${name}="${x}" aria-checked="${v === x}">${l}</button>`).join("")}</div>`;
    html += `<h3>How much can you really do?</h3><p class="muted">Pick what you'd manage in an ordinary week. Steady beats heroic, and you can change it any time.</p>
      <p class="field-label">Study days a week</p>${pick("days", s.days, [[3, "3"], [4, "4"], [5, "5"], [6, "6"], [7, "7"]])}
      <p class="field-label">On a study day</p>${pick("minutes", s.minutes, [[10, "5–10 min"], [20, "20 min"], [45, "45 min"], [90, "90 min"], [120, "2 hours"]])}
      ${multi ? `<p class="field-label">Order</p>${pick("order", s.order, [["mix", "Side by side"], ["one", "One at a time"]])}` : ""}
      <div class="box tip" id="setup-sum">${setupSummary()}</div>
      ${s.replacing ? `<p class="muted small">This replaces your current plan. Your lessons, answers and reviews all stay.</p>` : ""}
      ${nav(true, "save", s.replacing ? "Save my plan" : "Make my plan")}`;
  }
  el.innerHTML = html;
}
// What the choices mean, before they're saved: lessons, weeks, and whether it fits.
function setupSummary(s = setupDraft) {
  const dates = Object.values(s.units).sort(), last = dates[dates.length - 1], t = todayStr(), target = lessonTarget(t, last);
  const ids = lessonIds().filter(id => s.units[pointInfo(id).unit.code]), left = ids.filter(id => !lessonLearnt(id)).length;
  const need = neededPace(s.units), per = need?.per || 0, perDay = per / s.days;
  const fit = paceWords(per, s.days);
  return `<strong>${plural(left, "lesson")} to learn by ${niceDate(target)}</strong>${need && need.left < left ? `, ${need.left} of them by ${niceDate(need.by)} for your first exams` : ""}. That's about ${Math.ceil(per)} a week to start with, then papers until your last exam. ${fit.ok ? (perDay <= 1.05 ? "That's comfortable." : `That's about ${Math.round(perDay * 10) / 10} a study day.`) : `<strong>That's too many to learn properly.</strong> The placement check may take some off. Otherwise add study days, or move some units to a later series.`}`;
}
function setupClick(e) {
  const t = e.target.closest("[data-setup],[data-setup-sub],[data-setup-days],[data-setup-minutes],[data-setup-order],[data-setup-open],[data-place]");
  if (!t) return;
  const d = t.dataset, s = setupDraft;
  if (d.setupOpen) return openSetup();
  if (d.place) return d.place === "start" ? startPlacement() : endPlacement(true);
  if (!s) return;
  if (d.setupSub) {
    const k = d.setupSub;
    if (s.subjects.has(k)) { s.subjects.delete(k); board().subjects[k].units.forEach(u => delete s.units[u.code]); }
    else { s.subjects.add(k); const def = nextSeries(1)[0].date, ser = nextSeries(4); board().subjects[k].units.forEach(u => { s.units[u.code] = state.examDates[u.code] || (isA2(u.code) ? ser.find(x => daysBetween(def, x.date) >= 200)?.date || def : def); }); }
    return renderSetup();
  }
  if (d.setupDays) { s.days = Number(d.setupDays); return renderSetup(); }
  if (d.setupMinutes) { s.minutes = Number(d.setupMinutes); return renderSetup(); }
  if (d.setupOrder) { s.order = d.setupOrder; return renderSetup(); }
  if (d.setup === "back") { s.step--; return renderSetup(); }
  if (d.setup === "next") {
    if (s.step === 1 && !s.subjects.size) { $("setup-err").textContent = "Pick at least one subject."; return; }
    if (s.step === 1) [...s.subjects].forEach(k => { const us = board().subjects[k].units; if (!us.some(u => s.units[u.code])) us.forEach(u => { s.units[u.code] = nextSeries(1)[0].date; }); });
    if (s.step === 2 && !Object.keys(s.units).length) { $("setup-err").textContent = "Tick at least one unit."; return; }
    s.step++; renderSetup(); $("rs-body").scrollTop = 0; return;
  }
  if (d.setup === "save") {
    const first = !s.replacing;
    saveOwnPlan(s); setupDraft = null; closeReviewSheet();
    setScope(state.focus); renderUnitPicker(); $("hours").value = state.form.hours; $("start-date").value = state.form.start;
    try { makePlan(true); } catch (err) { console.error(err); }
    setTimeout(() => { showTab(rootTab()); window.scrollTo(0, 0); }, 60);
    if (!first) setTimeout(() => toast("Plan changed. All your progress is still here."), 80);
  }
}
function initSetup() {
  document.addEventListener("click", setupClick);
  document.addEventListener("change", (e) => {
    const d = e.target.dataset || {}, s = setupDraft; if (!s) return;
    if (d.setupUnit) {
      const sel = document.querySelector(`[data-setup-date="${d.setupUnit}"]`);
      if (e.target.checked) s.units[d.setupUnit] = sel.value; else delete s.units[d.setupUnit];
      sel.disabled = !e.target.checked;
    } else if (d.setupDate) s.units[d.setupDate] = e.target.value;
  });
}
// The first thing a new student sees.
function setupCard() {
  return `<div class="card starter">
    <p class="eyebrow">Start here</p>
    <h3 class="starter-title">Make a plan that's yours</h3>
    <p>Your subjects, your exams, and how much time you really have. Then an optional 15-minute check finds what you already know, so you don't sit through it again.</p>
    <p class="muted">No sign-up. Nothing leaves this device.</p>
    <button class="btn primary starter-go" data-setup-open="1">Make my plan</button>
  </div>`;
}
// Started, but without a plan that fits: offered once, above Today's list.
function setupNudge() {
  return needsSetup() ? `<div class="card notice"><div class="grow-1"><strong>Make a plan that's yours</strong><p class="muted">Pick your subjects, units and exam dates, and Today's list will follow them. Everything you've done stays.</p></div><button class="btn primary" data-setup-open="1">Make my plan</button></div>` : "";
}

/* ---------- Placement check ---------- */
// Two short questions a point can be checked with: written, not for a later unit, not an A* stretch.
function placeQuestions(id) {
  return (LESSONS[id]?.questions || []).map((q, qi) => ({ q, qi })).filter(({ q }) => !q.later && !q.x && !q.levels && q.marks <= PLACE.maxMarks && !/\babove\b/i.test(q.q))
    .sort((a, b) => a.q.marks - b.q.marks || a.qi - b.qi);
}
const placeLog = (id) => (state.place?.log || []).filter(x => x.id === id);
const placeRight = (x) => x.got / x.max >= PLACE.right && !x.u;
const placeMinutes = () => (state.place?.log || []).reduce((n, x) => n + x.max * PLACE.perMark + 0.4, 0);
const placeLimit = () => PLACE.minutes + (state.place?.more || 0);
// Units are checked in the order they're taught, the first of each subject together.
function placeBlocks() {
  const bySub = {};
  focusLessonIds().forEach(id => { const p = pointInfo(id), u = (bySub[p.subjectKey] ||= []); if (!u.includes(p.unit.code)) u.push(p.unit.code); });
  const n = Math.max(0, ...Object.values(bySub).map(u => u.length));
  return Array.from({ length: n }, (_, i) => Object.values(bySub).map(u => u[i]).filter(Boolean));
}
// A topic: its most examined points first. Open until a point is missed or there's nothing left to ask.
function placeTopic(topicId) {
  const ids = topicPoints(topicId).map(p => p.id).filter(id => !lessonLearnt(id) && placeQuestions(id).length >= 2 || placeLog(id).length)
    .sort((a, b) => examWeight(b) - examWeight(a));
  const log = ids.flatMap(placeLog), missed = log.some(x => !placeRight(x));
  const id = missed ? null : ids.find(i => placeLog(i).length < 2);
  return { topicId, log, missed, next: id, asked: log.length, half: id ? placeLog(id).length === 1 : false };
}
// The next question, or null when the check is finished.
function placeNext() {
  if (state.place?.done || placeMinutes() >= placeLimit()) return null;
  for (const codes of placeBlocks()) {
    const topics = codes.flatMap(c => unitByCode(c).topics.map(t => placeTopic(t.id)));
    const last = (state.place?.log || []).slice(-1)[0], lastTopic = last && pointInfo(last.id)?.topic.id;
    const open = topics.filter(t => t.next).sort((a, b) => (a.topicId === lastTopic) - (b.topicId === lastTopic) || b.half - a.half || a.asked - b.asked);
    if (open.length) {
      const id = open[0].next, used = placeLog(id).map(x => x.q), q = placeQuestions(id).find(x => !used.includes(x.qi));
      return { type: "exam", pointId: id, qi: q.qi, place: true };
    }
    // Nothing in this unit is known well yet: later units build on it, so teaching starts here.
    if (!topics.some(t => topicPoints(t.topicId).some(p => state.skip?.[p.id]?.on))) return null;
  }
  return null;
}
function startPlacement() {
  state.place ||= { log: [], start: todayStr() };
  if (state.place.done) { delete state.place.done; if (placeMinutes() >= placeLimit() - 2) state.place.more = (state.place.more || 0) + PLACE.more; }
  save();
  const it = placeNext();
  if (!it) return endPlacement(true);
  startQuiz({ mode: "place", items: [it], place: true });
}
function placeRecord(it, got, max, u = 0) {
  (state.place ||= { log: [], start: todayStr() }).log.push({ id: it.pointId, q: it.qi, got, max, d: todayStr(), ...(u ? { u: 1 } : {}) });
  const log = placeLog(it.pointId);
  if (log.length >= 2 && log.every(placeRight)) skipLesson(it.pointId);
}
// Skipped, not forgotten: it comes back as a review a week later.
function skipLesson(id) {
  (state.skip ||= {})[id] = { on: true, at: Date.now() };
  const s = state.srs[id]; if (s) { s.due = addDays(todayStr(), PLACE.recheck); s.interval = PLACE.recheck; }
}
// Called after every answer: a skipped lesson missed later goes back on the list to be taught.
function skipCheck(id, p) {
  const s = state.skip?.[id], last = (state.history[id] || []).slice(-1)[0];
  if (!s?.on || p >= 50 || last?.s === "place") return;
  state.skip[id] = { on: false, at: Date.now() };
  if (typeof toast === "function") toast(`${LESSONS[id].title}: this one has slipped, so its lesson is back in your plan.`);
}
function endPlacement(finished) { if (state.place) { if (finished) state.place.done = todayStr(); save(); } showTab(rootTab()); }
const placeSkipped = () => [...new Set((state.place?.log || []).map(x => x.id))].filter(id => state.skip?.[id]?.on);
function placeSummaryHtml(finished) {
  const log = state.place?.log || [], skipped = placeSkipped(), gaps = [...new Set(log.filter(x => !placeRight(x)).map(x => pointInfo(x.id).topic.title))], next = nextFocusLesson();
  return `<div class="card starter-done fade-in"><p class="eyebrow">Placement check</p>
    <h3 class="starter-title">${finished ? (skipped.length ? `${plural(skipped.length, "lesson")} you can skip` : "A clear starting point") : "Saved. Carry on whenever you like."}</h3>
    <p>${skipped.length ? `You showed you know ${skipped.length === 1 ? "this" : "these"}, so ${skipped.length === 1 ? "it's" : "they're"} off your list. ${skipped.length === 1 ? "It comes" : "They come"} back in a week, to check.` : "Nothing to skip yet, so you'll be taught everything from the start. That's the most common result, and it means no gaps get missed."}</p>
    ${skipped.length ? `<ul class="list place-list">${skipped.map(id => `<li>${icon("check", 16)} <span>${escapeHtml(LESSONS[id].title)}</span></li>`).join("")}</ul>` : ""}
    ${gaps.length ? `<p class="muted">Full teaching in: ${escapeHtml(gaps.join(", "))}.</p>` : ""}
    <div class="row">${finished ? (next ? `<button class="btn primary" data-learn="${next}">Start: ${escapeHtml(LESSONS[next].title)}</button>` : "") : `<button class="btn primary" data-place="start">Carry on</button>`}<button class="btn ghost" data-go="${rootTab()}">${finished ? "See today's list" : "Stop for now"}</button>${finished && placeCanGoOn() ? `<button class="btn ghost" data-place="start">Check more topics (10 min)</button>` : ""}</div></div>`;
}
// Finished, but there are topics it never got to.
function placeCanGoOn() {
  const p = state.place; if (!p?.done) return false;
  const keep = { ...p }; delete p.done; p.more = (p.more || 0) + PLACE.more;
  const more = !!placeNext(); state.place = keep; return more;
}
// On Today's list: offered to students with a plan of their own until it's done or turned down.
const placeOpen = () => !!focusPlan() && !state.place?.done && !!placeNext();
