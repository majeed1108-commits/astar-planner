/* =======================================================================
   MOCK EXAMS: a full paper for any unit, sat against the clock.

   Each mock uses the real paper's length and total marks (from Pearson's
   2018 IAL specifications and the 2023-2025 papers the app was checked
   against) and is built from the app's own exam questions and
   multiple-choice questions. Points are picked in proportion to how often
   they are examined (js/frequency*.js), questions you haven't answered yet
   come first, and the marks always add up to the paper's total.

   The mock lives in state.mock, so it is saved as you type and survives
   closing the app. The clock runs on the wall clock, as in the real exam;
   Pause stops it (and is noted in the results). When time is up the paper
   goes to marking: multiple choice marks itself, written answers are marked
   against the mark scheme (by you, or by the AI tutor when it is on).
   Every answer then becomes evidence for its point, and the paper is logged
   with topic marks so it feeds the unit's predicted grade.
   ======================================================================= */

/* Real paper lengths (minutes), total marks and multiple-choice marks.
   Chemistry and Physics open with a multiple-choice Section A (20 and 10
   marks). Biology spreads 6-9 one-mark multiple-choice items through the
   paper (the average in the October 2023 to June 2025 papers). Maths papers
   are 1 hour 30 minutes for 75 marks with no multiple choice. */
const MOCK_SPEC = {
  WBI11: { min: 90, marks: 80, mcq: 6 }, WBI12: { min: 90, marks: 80, mcq: 8 }, WBI13: { min: 80, marks: 50, mcq: 0 },
  WBI14: { min: 105, marks: 90, mcq: 8 }, WBI15: { min: 105, marks: 90, mcq: 9 }, WBI16: { min: 80, marks: 50, mcq: 0 },
  WCH11: { min: 90, marks: 80, mcq: 20, sectionA: true }, WCH12: { min: 90, marks: 80, mcq: 20, sectionA: true }, WCH13: { min: 80, marks: 50, mcq: 0 },
  WCH14: { min: 105, marks: 90, mcq: 20, sectionA: true }, WCH15: { min: 105, marks: 90, mcq: 20, sectionA: true }, WCH16: { min: 80, marks: 50, mcq: 0 },
  WPH11: { min: 90, marks: 80, mcq: 10, sectionA: true }, WPH12: { min: 90, marks: 80, mcq: 10, sectionA: true }, WPH13: { min: 80, marks: 50, mcq: 0 },
  WPH14: { min: 105, marks: 90, mcq: 10, sectionA: true }, WPH15: { min: 105, marks: 90, mcq: 10, sectionA: true }, WPH16: { min: 80, marks: 50, mcq: 0 }
};
const MOCK = { extraTime: 1.25, keepLog: 12, warnAt: [10, 5, 1], seenWeight: 0.3, tries: 80 };
function mockSpec(code) {
  if (MOCK_SPEC[code]) return MOCK_SPEC[code];
  const u = unitByCode(code);
  // Every Maths and Further Maths unit: 1 hour 30 minutes, 75 marks.
  return u && ["maths", "further"].includes(u.subjectKey) ? { min: 90, marks: 75, mcq: 0, maths: true } : null;
}
const mockUnits = () => allUnits().filter(u => mockSpec(u.code) && u.topics.some(t => t.points.some((_, i) => LESSONS[`${t.id}.${i}`])));
const fmtMinutes = (m) => { m = Math.round(m); const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h${r ? ` ${r} min` : ""}` : `${r} min`; };
const fmtClock = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}` : `${m}:${String(x).padStart(2, "0")}`; };

/* ---------- Building a paper ---------- */
// One weighted pick (weights need not sum to 1).
function mockPick(items, weight) {
  const ws = items.map(weight), total = ws.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) { r -= ws[i]; if (r < 0) return items[i]; }
  return items[items.length - 1];
}
// Questions already answered somewhere in the app (lessons, quizzes, earlier mocks).
function answeredQuestions() {
  const seen = new Set(Object.keys(state.scores || {}));
  for (const [id, h] of Object.entries(state.history)) for (const e of h) if (e.q !== undefined) seen.add(`${id}#${e.q}`);
  return seen;
}
// Written questions adding up to exactly `target` marks, if the pool allows. Randomised greedy with restarts:
// each step picks a point by exam weight (less likely once used), then one of its questions that still fits.
function fillWritten(cands, target) {
  let best = null;
  for (let t = 0; t < MOCK.tries; t++) {
    const used = new Set(), perPoint = {}, picks = [];
    let left = target;
    while (left > 0) {
      const fit = cands.filter(c => !used.has(c.key) && c.m <= left);
      if (!fit.length) break;
      const c = mockPick(fit, c => c.w / Math.pow(1 + (perPoint[c.id] || 0), 2.5));
      picks.push(c); used.add(c.key); perPoint[c.id] = (perPoint[c.id] || 0) + 1; left -= c.m;
    }
    if (!best || left < best.left) best = { picks, left };
    if (left === 0) break;
  }
  return best || { picks: [], left: target };
}

/* Build a mock for one unit. size: "full" or "half"; extra: 25% extra time. */
function buildMock(code, { size = "full", extra = false } = {}) {
  const spec = mockSpec(code);
  if (!spec) return null;
  const order = {}; unitPoints(code).forEach((p, i) => order[p.id] = i);
  const pts = unitPoints(code).filter(p => LESSONS[p.id]);
  const half = size === "half";
  const paperMarks = half ? Math.round(spec.marks / 2) : spec.marks;
  const seen = answeredQuestions();
  // Written questions on offer: weight = how often the point is examined, lower once answered.
  const cands = pts.flatMap(p => LESSONS[p.id].questions.map((q, qi) => ({ id: p.id, qi, m: q.marks, key: `${p.id}#${qi}`,
    w: examWeight(p.id) * (seen.has(`${p.id}#${qi}`) ? MOCK.seenWeight : 1) * (spec.maths ? q.marks : 1) })).filter(c => !LESSONS[c.id].questions[c.qi].later));
  const writtenTotal = cands.reduce((s, c) => s + c.m, 0);
  // Multiple choice: distinct points first (by exam weight), then round again with other questions.
  let mcqWant = half ? Math.round(spec.mcq / 2) : spec.mcq;
  const mcqPts = pts.filter(p => hasMcq(p.id)), mcqs = [], usedQ = {};
  const takeMcq = (id) => {
    const pool = mcqPool(id), left = pool.map((_, n) => n).filter(n => !(usedQ[id] || []).includes(n));
    if (!left.length) return false;
    const n = left[Math.floor(Math.random() * left.length)];
    (usedQ[id] ||= []).push(n);
    const opts = pool[n][1].map((_, i) => i).sort(() => Math.random() - 0.5);
    mcqs.push({ t: "mcq", id, n, order: opts, m: 1 });
    return true;
  };
  for (let round = 0; mcqs.length < mcqWant && round < 6; round++) {
    let open = mcqPts.filter(p => mcqPool(p.id).length > (usedQ[p.id] || []).length);
    if (!open.length) break;
    while (mcqs.length < mcqWant && open.length) {
      const p = mockPick(open, p => examWeight(p.id));
      takeMcq(p.id);
      open = open.filter(x => x !== p);
    }
  }
  mcqWant = mcqs.length;
  // Practical units: the app may hold fewer marks than the real paper. Then the mock uses all of them,
  // with the time scaled to match, and says so.
  let target = paperMarks - mcqWant, short = false;
  if (writtenTotal < target) { target = writtenTotal; short = true; }
  const fill = fillWritten(cands, target);
  let written = fill.picks.map(c => ({ t: "q", id: c.id, qi: c.qi, m: c.m }));
  // A mark the written pool can't make up exactly is topped up with multiple choice where possible.
  for (let k = 0; k < fill.left && !short; k++) {
    const open = mcqPts.filter(p => mcqPool(p.id).length > (usedQ[p.id] || []).length);
    if (!open.length || !takeMcq(mockPick(open, p => examWeight(p.id)).id)) break;
  }
  const marks = written.reduce((s, x) => s + x.m, 0) + mcqs.length;
  if (!marks) return null;
  // Order like the real paper: Section A multiple choice first (Chemistry, Physics); Maths in rising marks;
  // otherwise following the specification, with Biology's multiple choice inside its topics.
  const bySpec = (a, b) => order[a.id] - order[b.id] || (a.qi ?? -1) - (b.qi ?? -1);
  let items;
  if (spec.sectionA) items = mcqs.sort(bySpec).concat(written.sort(bySpec));
  else if (spec.maths) items = written.sort((a, b) => a.m - b.m || bySpec(a, b)).concat(mcqs);
  else items = written.concat(mcqs).sort(bySpec);
  const full = half ? spec.min / 2 : spec.min;
  const minutes = Math.max(5, Math.round(full * (marks / paperMarks) * (extra ? MOCK.extraTime : 1)));
  return {
    v: 1, id: "m" + Date.now().toString(36), unit: code, size, extra, short, sectionA: !!spec.sectionA,
    minutes, marks, paperMarks: spec.marks, paperMin: spec.min, created: Date.now(),
    phase: "ready", cur: 0, startedAt: null, endsAt: null, pausedLeft: null, pausedMs: 0, pauses: 0,
    items, ans: items.map(() => null), fin: items.map(() => ""), flags: items.map(() => false), secs: items.map(() => 0),
    marked: items.map(() => null), warned: [], timeUp: false
  };
}

/* ---------- Helpers on a mock ---------- */
const mockQ = (it) => it.t === "q" ? LESSONS[it.id].questions[it.qi] : null;
function mockMcq(it) {
  if (it.pm) { const p = ORIG.mcq[it.pm]; return { q: p.q, options: p.options, correct: p.right, why: p.why, table: p.table, svg: p.svg, head: p.head }; }
  const [q, options, answer, why] = mcqPool(it.id)[it.n];
  return { q, options: it.order.map(i => options[i]), correct: it.order.indexOf(answer), why };
}
// An original paper (js/orig-kit.js) numbers its parts as on the exam paper: 19(b)(ii).
const mockNo = (it, i) => it.no || String(i + 1);
const mockQText = (q) => q.head ? origHeadHtml(q.head) + origPartHtml(q) : questionHtml(q);
const mockName = (r) => r.paper && ORIG.papers[r.paper] ? origName(r.paper).toLowerCase() : r.size === "half" ? "half paper" : "";
const DRAWN = /^Drawn on paper\.\s*/;
const isAnswered = (mk, i) => mk.items[i].t === "mcq" ? mk.ans[i] !== null && mk.ans[i] !== undefined : !!(String(mk.ans[i] || "").trim() || String(mk.fin[i] || "").trim());
const mockLeft = (mk) => mk.pausedLeft !== null ? mk.pausedLeft : mk.endsAt - Date.now();
const mockUsedMs = (mk) => Math.max(0, mk.minutes * 60000 - Math.max(0, mockLeft(mk)));
function mockAutoMark(mk) {
  // Multiple choice marks itself; a blank written answer scores 0. Everything else waits for marking.
  mk.items.forEach((it, i) => {
    if (mk.marked[i]) return;
    if (it.t === "mcq") mk.marked[i] = { got: mk.ans[i] === mockMcq(it).correct ? 1 : 0, auto: true };
    else if (mk.onPaper ? false : isNoAnswer(withFinal(mk.ans[i], mk.fin[i]))) mk.marked[i] = { got: 0, auto: true, blank: true };
  });
}
const toMark = (mk) => mk.items.map((_, i) => i).filter(i => !mk.marked[i]);

/* ---------- Saving: as you type, and when the app is hidden ---------- */
let mockSaveTimer = null;
function mockSaveSoon() {
  clearTimeout(mockSaveTimer);
  mockSaveTimer = setTimeout(() => { mockSaveTimer = null; save(); const el = $("mock-saved"); if (el) { el.textContent = "Saved"; el.classList.add("on"); } }, 400);
}
function mockSaveNow() { if (mockSaveTimer) { clearTimeout(mockSaveTimer); mockSaveTimer = null; } save(); }

/* ---------- The clock ---------- */
let mockTicker = null, mockView = { result: null, setup: null, confirm: null };
function mockOnScreen() {
  const pane = document.querySelector('#tab-practice [data-pane="mock"]');
  return typeof currentTab !== "undefined" && currentTab === "practice" && !!pane && !pane.classList.contains("hidden");
}
function mockEnsureTicker() {
  const need = !!state.mock && state.mock.phase !== "ready";
  if (need && !mockTicker) { mockTicker = setInterval(mockTick, 1000); mockTick(); }
  else if (!need && mockTicker) { clearInterval(mockTicker); mockTicker = null; }
  mockChrome();
}
function mockTick() {
  const mk = state.mock;
  if (!mk) return mockEnsureTicker();
  if (mk.phase === "sit") {
    const left = mockLeft(mk), paused = mk.pausedLeft !== null;
    // Time spent on the question on screen (for pace in Insights).
    if (!paused && document.visibilityState === "visible" && mockOnScreen() && !mockView.confirm) mk.secs[mk.cur] = (mk.secs[mk.cur] || 0) + 1;
    if (!paused) for (const w of MOCK.warnAt) {
      if (left <= w * 60000 && left > 0 && !mk.warned.includes(w) && mk.minutes > w * 2) {
        mk.warned.push(w); save();
        toast(w === 1 ? "1 minute left." : `${w} minutes left.`);
        const live = $("mock-live"); if (live) live.textContent = `${w} minute${w === 1 ? "" : "s"} left`;
      }
    }
    if (!paused && left <= 0) { mockToMarking(true); return; }
    mockChrome(); mockPaintClocks(mk);
    if (Math.floor(Date.now() / 1000) % 15 === 0) save();
    return;
  }
  mockChrome();
}
function mockPaintClocks(mk) {
  const left = mockLeft(mk), paused = mk.pausedLeft !== null, txt = paused ? "Paused" : fmtClock(left);
  document.querySelectorAll("[data-mock-clock]").forEach(el => {
    if (el.textContent !== txt) el.textContent = txt;
    el.classList.toggle("low", !paused && left <= 5 * 60000);
    el.classList.toggle("paused", paused);
  });
}
// The resume pill (when you're elsewhere in the app) and the dock hidden while you sit the paper on a phone.
function mockChrome() {
  if (!$("main")) return;   // outside the app shell (the tests page)
  const mk = state.mock, here = mockOnScreen();
  // The exam bar sticks under the app's top bar (a side rail on computers, so nothing to clear there).
  const head = document.querySelector(".app-header");
  if (here && head) document.documentElement.style.setProperty("--mock-top", (getComputedStyle(head).position === "fixed" && innerWidth >= 1024 ? 0 : head.offsetHeight) + "px");
  document.documentElement.classList.toggle("mock-focus", !!mk && mk.phase === "sit" && here);
  let pill = $("mock-pill");
  const show = !!mk && !here && mk.phase !== "ready";
  if (!show) { pill?.remove(); return; }
  if (!pill) {
    document.body.insertAdjacentHTML("beforeend", `<button id="mock-pill" class="mock-pill" type="button"></button>`);
    pill = $("mock-pill");
    pill.addEventListener("click", openMockView);
  }
  const paused = mk.pausedLeft !== null;
  const html = mk.phase === "sit"
    ? `${icon("timer", 18)}<span><strong>${escapeHtml(mk.unit)} mock</strong> <span class="mock-pill-time" data-mock-clock></span></span><span class="mock-pill-go">Resume</span>`
    : `${icon("check", 18)}<span><strong>${escapeHtml(mk.unit)} mock</strong> ${toMark(mk).length} to mark</span><span class="mock-pill-go">Mark it</span>`;
  if (pill.dataset.html !== html) { pill.innerHTML = html; pill.dataset.html = html; if (mk.phase === "sit") mockPaintClocks(mk); }
  pill.setAttribute("aria-label", mk.phase === "sit" ? `Resume your ${mk.unit} mock` : `Mark your ${mk.unit} mock`);
}
function openMockView() {
  showTab("practice"); showView($("tab-practice"), "mock");
  window.scrollTo(0, 0);
}

/* ---------- Moving through the mock ---------- */
function mockStartClock() {
  const mk = state.mock;
  mk.phase = "sit"; mk.startedAt = Date.now(); mk.endsAt = mk.startedAt + mk.minutes * 60000; mk.cur = 0;
  save(); mockEnsureTicker(); renderMock(); mockAlign();
  $("mock-q-title")?.focus({ preventScroll: true });
}
function mockPause(on) {
  const mk = state.mock;
  if (on && mk.pausedLeft === null) { mk.pausedLeft = Math.max(0, mk.endsAt - Date.now()); mk.pauses++; mk.pausedAt = Date.now(); }
  else if (!on && mk.pausedLeft !== null) { mk.endsAt = Date.now() + mk.pausedLeft; mk.pausedMs += Date.now() - (mk.pausedAt || Date.now()); mk.pausedLeft = null; }
  save(); renderMock();
}
function mockToMarking(timeUp = false) {
  const mk = state.mock;
  if (!mk || mk.phase !== "sit") return;
  if (mk.pausedLeft !== null) mockPause(false);
  mk.usedMs = mockUsedMs(mk);
  mk.phase = "mark"; mk.timeUp = timeUp; mk.finishedAt = Date.now();
  mockAutoMark(mk);
  const left = toMark(mk);
  mk.cur = left.length ? left[0] : 0;
  mockView.confirm = null;
  save(); mockEnsureTicker();
  if (timeUp) toast(`Time's up on your ${mk.unit} mock. Now mark it.`);
  if (mockOnScreen() || timeUp) renderMock();
}
function mockGo(i) {
  const mk = state.mock;
  const box = $("mock-answer"); if (box && mk.phase === "sit") mk.ans[mk.cur] = box.value;
  mk.cur = clamp(i, 0, mk.items.length - 1);
  mockView.confirm = null;
  mockSaveSoon(); renderMock();
  mockAlign();
  $("mock-q-title")?.focus({ preventScroll: true });
}
// Scroll so the exam bar sits in its stuck place with the question list and the question just under it.
function mockAlign() {
  const shell = document.querySelector(".mock-shell");
  if (!shell || !mockOnScreen()) return;
  const stuck = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--mock-top")) || 0;
  window.scrollTo(0, Math.max(0, shell.getBoundingClientRect().top + window.scrollY - stuck));
}
function mockDiscard() {
  const started = state.mock?.phase !== "ready";
  state.mock = null; mockView = { result: null, setup: null, confirm: null };
  save(); mockEnsureTicker(); renderMock(); if (started) toast("Mock discarded. Nothing was recorded.");
}

/* ---------- Finishing: answers become evidence, the paper feeds the prediction ---------- */
function finishMock() {
  const mk = state.mock;
  if (!mk || toMark(mk).length) return;
  const info = unitByCode(mk.unit), subjectKey = info?.subjectKey;
  const readyBefore = readiness(), predBefore = unitPrediction(mk.unit).pred;
  const dayWasActive = activeDay(state.activity[todayStr()]);
  const results = [], topicMarks = {};
  mk.items.forEach((it, i) => {
    const got = clamp(mk.marked[i].got, 0, it.m), firstEvidence = !(state.history[it.id] || []).length;
    const before = pointMastery(it.id).m, boxBefore = typeof leitnerBox === "function" ? leitnerBox(it.id) : null;
    const extra = it.t === "q" ? { q: it.qi } : { k: "mcq" };
    Object.assign(extra, markExtra(mk.marked[i]), it.t === "q" && !isAnswered(mk, i) ? { z: 1 } : {});
    if (it.t === "q" && isAnswered(mk, i)) {   // keep the first answer, for Before and after
      if (unseenQuestion(it.id, it.qi)) extra.un = 1;
      const k = lockTry(it.id + "#" + it.qi, withFinal(mk.ans[i], mk.fin[i]), "mock");
      Object.assign(state.tries[k], { at: Date.now() + i, got, max: it.m, ev: mk.marked[i].ev });
      if (noteTryLoss(k, mk.marked[i].ticks)) mk.marked[i].loss = k;   // why the marks went (js/lost-marks.js)
    }
    if (mk.secs[i] > 0) extra.t = Math.min(1800, Math.round(mk.secs[i]));
    recordAnswer(it.id, got, it.m, "mock", extra, { w: "mock", sec: extra.t, a: logText(it.t === "mcq" ? mockMcq(it).options[mk.ans[i]] : [mk.ans[i], mk.fin[i]].filter(Boolean).join(" ")) });
    results.push({ pointId: it.id, got, max: it.m, before, after: pointMastery(it.id).m, boxBefore, firstEvidence });
    const tid = pointInfo(it.id).topic.id, tm = topicMarks[tid] ||= { got: 0, of: 0 };
    tm.got += got; tm.of += it.m;
  });
  const score = results.reduce((s, r) => s + r.got, 0);
  const weakTopics = Object.entries(topicMarks).filter(([, t]) => t.got < t.of * 0.65).map(([id]) => id);
  const label = mk.paper ? `App mock: ${origName(mk.paper).toLowerCase()}` : `App mock${mk.size === "half" ? " (half paper)" : mk.short ? " (short)" : ""}`;
  state.papers.push(asPaper({ unit: mk.unit, session: label, score, max: mk.marks, aBoundary: null, topicMarks, weakTopics, date: todayStr(), mock: mk.id }));
  logEvent("mock", { u: mk.unit, got: score, max: mk.marks, from: mk.startedAt, sec: Math.round((mk.usedMs ?? mockUsedMs(mk)) / 1000) });
  // A mock is a sat paper (it counts towards the weekly papers goal) and a mock (for streaks and the first-week guide).
  logActivity({ papers: 1, mocks: 1, subjectKey });
  if (typeof checkMilestones === "function") checkMilestones();
  logReadiness();
  const rec = {
    id: mk.id, unit: mk.unit, date: todayStr(), size: mk.size, ...(mk.paper ? { paper: mk.paper } : {}), extra: mk.extra, short: mk.short, minutes: mk.minutes,
    usedMs: mk.usedMs ?? mockUsedMs(mk), pausedMs: mk.pausedMs, pauses: mk.pauses, timeUp: mk.timeUp,
    marks: mk.marks, paperMarks: mk.paperMarks, score, items: mk.items, ans: mk.ans, fin: mk.fin, marked: mk.marked, secs: mk.secs,
    topicMarks, readyBefore, readyAfter: readiness(), predBefore, predAfter: unitPrediction(mk.unit).pred, results
  };
  state.mockLog = (state.mockLog || []).concat(rec).slice(-MOCK.keepLog);
  // What the mock earned (streak, new points, memory boxes), from habit.js, shown once on the results screen.
  try { mockView.rewards = typeof sessionRewards === "function" && typeof rewardsHtml === "function" ? rewardsHtml(sessionRewards(results, { dayWasActive })) : ""; } catch { mockView.rewards = ""; }
  state.mock = null;
  save();
  if (typeof finishPendingAction === "function") finishPendingAction(x => x.key.includes("paper:"));
  mockView = { result: rec.id, setup: null, confirm: null, rewards: mockView.rewards };
  mockEnsureTicker(); renderMock();
  window.scrollTo(0, 0);
}

/* ---------- Screens ---------- */
function renderMock() {
  const root = $("mock");
  if (!root) return;
  const mk = state.mock;
  let html;
  if (mk && mk.phase === "ready") html = mockCoverHtml(mk);
  else if (mk && mk.phase === "sit") html = mockSitHtml(mk);
  else if (mk && mk.phase === "mark") html = mockMarkHtml(mk);
  else if (mockView.result && (state.mockLog || []).some(r => r.id === mockView.result)) html = mockResultHtml(state.mockLog.find(r => r.id === mockView.result));
  else html = mockHomeHtml();
  root.innerHTML = html;
  // Keep the current question's chip in view in the phone strip.
  const strip = root.querySelector(".mock-chips"), cur = strip?.querySelector(".cur");
  if (strip && cur && strip.scrollWidth > strip.clientWidth) strip.scrollLeft = cur.offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + cur.offsetWidth / 2;
  mockEnsureTicker();
  if (mk && mk.phase === "sit") mockTick();
}

// Home: pick a unit, set the length and extra time, and see earlier mocks.
function mockHomeHtml() {
  const units = mockUnits().filter(u => unitInScope(u.code));
  const log = (state.mockLog || []).filter(r => unitInScope(r.unit)).slice().reverse();
  const lastOf = (code) => log.find(r => r.unit === code);
  const setup = mockView.setup && units.find(u => u.code === mockView.setup.unit) ? mockView.setup : null;
  const groups = {};
  units.forEach(u => (groups[u.subject] ||= []).push(u));
  const unitRow = (u) => {
    const s = mockSpec(u.code), last = lastOf(u.code), on = setup?.unit === u.code;
    const lastTxt = last ? `Last: ${Math.round(last.score / last.marks * 100)}% · ${niceDate(last.date)}` : "Not sat yet";
    return `<li class="mock-unit ${on ? "on" : ""}"><button class="mock-unit-btn" data-mock-setup="${u.code}" aria-expanded="${on}">
      <span class="mock-unit-code">${escapeHtml(u.code)}</span>
      <span class="mock-unit-text"><strong>${escapeHtml(u.title)}</strong><span class="muted">${fmtMinutes(s.min)} · ${s.marks} marks${s.mcq ? ` · ${s.mcq} multiple choice` : ""}</span></span>
      <span class="mock-unit-last ${last ? "" : "muted"}">${last ? gradeBadge(gradeOf(unitUms(last.unit || u.code, last.score / last.marks))) : ""}<span>${lastTxt}</span></span></button>
      ${on ? mockSetupHtml(u, setup) : ""}</li>`;
  };
  return `<div class="card mock-intro">
      <div class="mock-intro-head"><span class="notice-icon">${icon("timer", 22)}</span>
      <div><h3>Mock exams</h3><p class="muted">A full paper for one unit, with the real time limit and total marks. Questions come from the app, picked by how often each point is examined in recent Pearson papers, with ones you haven't answered first. Afterwards you mark it against the mark scheme and it counts towards your predicted grade.</p></div></div>
    </div>
    ${units.length ? Object.entries(groups).map(([name, us]) => `<div class="card"><h3>${escapeHtml(name)}</h3><ul class="mock-units">${us.map(unitRow).join("")}</ul></div>`).join("")
      : `<div class="card empty"><p>No units to sit in this subject yet.</p></div>`}
    ${log.length ? `<div class="card"><h3>Your mocks</h3><ul class="list">${log.map(r => {
      const p = Math.round(r.score / r.marks * 100), ums = Math.round(unitUms(r.unit, r.score / r.marks));
      return `<li><div class="grow-1">${gradeBadge(gradeOf(ums))} <strong>${escapeHtml(r.unit)}</strong> <span class="muted">${r.score}/${r.marks} (${p}%) · about ${ums}% UMS · ${niceDate(r.date)}${mockName(r) ? ` · ${mockName(r)}` : ""}</span></div>
        <button class="chip-btn" data-mock-review="${r.id}" aria-label="Review your ${escapeHtml(r.unit)} mock from ${niceDate(r.date)}">Review</button></li>`;
    }).join("")}</ul></div>` : ""}`;
}
function mockSetupHtml(u, setup) {
  const s = mockSpec(u.code), half = setup.size === "half" && !setup.paper;
  const pts = unitPoints(u.code).filter(p => LESSONS[p.id]);
  const avail = pts.reduce((n, p) => n + LESSONS[p.id].questions.reduce((a, q) => a + (q.later ? 0 : q.marks), 0), 0);
  const short = avail < (half ? s.marks / 2 : s.marks) - (half ? Math.round(s.mcq / 2) : s.mcq);
  const mins = (half ? s.min / 2 : s.min) * (setup.extra ? MOCK.extraTime : 1);
  const weighted = typeof EXAM_FREQ !== "undefined" && pts.some(p => EXAM_FREQ.weights[p.id]);
  const from = typeof EXAM_FREQ !== "undefined" ? EXAM_FREQ.sessions[u.code] || [] : [];
  const orig = origPapers(u.code), pid = orig.some(p => p.id === setup.paper) ? setup.paper : null;
  const satOn = (id) => (state.mockLog || []).filter(r => r.paper === id).pop()?.date || state.papers.find(p => p.unit === u.code && p.session === `App mock: ${origName(id).toLowerCase()}`)?.date;
  const which = orig.length ? `<div class="mock-which"><span class="field-label" id="mw-${u.code}">Paper</span>
      <div class="seg" role="radiogroup" aria-labelledby="mw-${u.code}">${orig.map(p => `<button role="radio" aria-checked="${pid === p.id}" data-mock-paper="${p.id}">${origName(p.id)}${satOn(p.id) ? " (sat)" : ""}</button>`).join("")}
        <button role="radio" aria-checked="${!pid}" data-mock-paper="">Mixed questions</button></div></div>` : "";
  const open = pts.filter(p => typeof lessonStudied === "function" ? !lessonStudied(p.id) : false).length;
  if (pid) return `<div class="mock-setup fade-in">${which}
    <label class="mock-check"><input type="checkbox" data-mock-extra ${setup.extra ? "checked" : ""}> <span>25% extra time <span class="muted">(if you have it in the exam)</span></span></label>
    <p class="mock-setup-sum"><strong>${s.marks} marks</strong> in <strong>${fmtMinutes(mins)}</strong>, set out like the real paper: linked questions in parts${s.sectionA ? `, after a ${s.mcq}-mark multiple-choice Section A` : ""}, with an examiner-style mark scheme.</p>
    <p class="muted">${open ? `You haven't finished ${plural(open, "lesson")} in this unit yet, so this paper will ask about things you haven't met. It's worth most once you've finished the unit. ` : ""}${satOn(pid) ? `You sat this one on ${niceDate(satOn(pid))}, so a second go will flatter your mark. ` : ""}Every question is original, written for A* Coach by AI. Not a Pearson paper, and not checked by a teacher.</p>
    <div class="row"><button class="btn primary" data-mock-build="${u.code}">Prepare my paper</button><button class="btn ghost" data-mock-setup="">Cancel</button></div>
  </div>`;
  return `<div class="mock-setup fade-in">${which}
    <div class="mock-setup-row">
      <div><span class="field-label" id="ml-${u.code}">Length</span>
        <div class="seg" role="radiogroup" aria-labelledby="ml-${u.code}">
          <button role="radio" aria-checked="${!half}" data-mock-size="full">Full paper</button>
          <button role="radio" aria-checked="${half}" data-mock-size="half">Half paper</button></div></div>
      <label class="mock-check"><input type="checkbox" data-mock-extra ${setup.extra ? "checked" : ""}> <span>25% extra time <span class="muted">(if you have it in the exam)</span></span></label>
    </div>
    <p class="mock-setup-sum"><strong>${short ? `All ${avail} marks the app has for ${escapeHtml(u.code)}` : `${half ? Math.round(s.marks / 2) : s.marks} marks`}</strong> in <strong>${short ? "about " : ""}${fmtMinutes(short ? mins * avail / (half ? s.marks / 2 : s.marks) : mins)}</strong>${s.sectionA ? `, starting with Section A: ${half ? Math.round(s.mcq / 2) : s.mcq} multiple-choice questions` : s.mcq ? `, with about ${half ? Math.round(s.mcq / 2) : s.mcq} multiple-choice questions` : ""}.</p>
    <p class="muted">${short ? `The real paper is ${s.marks} marks in ${fmtMinutes(s.min)}. The app doesn't yet hold that many marks of practical questions, so this mock is shorter, with the time scaled to match. ` : ""}${weighted ? `Topics are weighted by the ${escapeHtml(u.code)} mark schemes${from.length > 1 ? ` from ${from[0]} to ${from[from.length - 1]}` : ""}.` : "Each topic is weighted by its share of the specification."}</p>
    <div class="row"><button class="btn primary" data-mock-build="${u.code}">Prepare my paper</button><button class="btn ghost" data-mock-setup="">Cancel</button></div>
  </div>`;
}

// The front cover: what's in the paper and how it works. The clock starts on the button.
function mockCoverHtml(mk) {
  const u = unitByCode(mk.unit), nMcq = mk.items.filter(x => x.t === "mcq").length, nQ = mk.items.length - nMcq;
  const maths = ["maths", "further"].includes(u?.subjectKey), phys = u?.subjectKey === "physics";
  return `<div class="card mock-cover fade-in">
    <p class="eyebrow">${mk.paper ? origName(mk.paper) : "Mock exam"} · ${escapeHtml(u?.subject || "")}</p>
    <h3 class="mock-cover-title">${escapeHtml(mk.unit)} ${escapeHtml(u?.title || "")}</h3>
    <div class="mock-facts">
      <div><strong>${fmtMinutes(mk.minutes)}</strong><span>Time${mk.extra ? " (with 25% extra)" : ""}</span></div>
      <div><strong>${mk.marks}</strong><span>Marks${mk.size === "half" ? " (half paper)" : ""}</span></div>
      <div><strong>${mk.items.length}</strong><span>${mk.paper ? "Question parts" : "Questions"}${nMcq ? `: ${nMcq} multiple choice, ${nQ} written` : ""}</span></div>
    </div>
    <h4>Before you start</h4>
    <ul class="tidy">
      <li>The clock keeps running if you leave the app, as in the real exam. If you're interrupted, use <strong>Pause</strong>; pauses are noted in your results.</li>
      <li>Answers save as you type. You can move between questions and flag any to come back to.</li>
      <li>${maths ? "Work on paper as you would in the exam, then type your key steps and the final answer for each question." : phys ? "Have a calculator ready. For calculations, type your working and give the final answer with its unit." : "Have a calculator ready. Write answers as you would in the exam: one clear point per mark."}${mk.items.some(it => mockQ(it)?.check) ? " Where a question has a final answer box, the app checks it when you mark." : ""}</li>
      <li>No mark scheme until you finish. ${nMcq ? "Multiple choice then marks itself, and you" : "You then"} mark the written answers against the mark scheme${typeof aiOn === "function" && aiOn() ? ", or let the AI tutor mark them" : ""}.</li>
      <li>Your result is logged as a paper for ${escapeHtml(mk.unit)} and every answer updates that point's mastery and next review.</li>
    </ul>
    <div class="row"><button class="btn primary mock-go" data-mock-start="1">${icon("timer", 18)} Start the clock</button><button class="btn ghost" data-mock-discard="1">Cancel</button></div>
    <h4>Rather write on paper?</h4>
    <p class="muted">Print this paper, or choose "Save as PDF" in the print window. Then start the clock here, write your answers by hand, tap in your multiple-choice answers and mark the rest at the end.</p>
    <div class="row"><button class="btn" data-mock-print="paper">Print question paper</button><button class="btn" data-mock-print="scheme">Print mark scheme</button></div>
    <label class="mock-check"><input type="checkbox" data-mock-onpaper ${mk.onPaper ? "checked" : ""}> <span>I'm writing my answers on paper</span></label>
  </div>`;
}

function mockBarHtml(mk, marking) {
  const done = marking ? mk.items.length - toMark(mk).length : mk.items.filter((_, i) => isAnswered(mk, i)).length;
  const paused = mk.pausedLeft !== null;
  return `<div class="mock-bar">
    <div class="mock-bar-id"><strong>${escapeHtml(mk.unit)} <span class="mock-bar-word">${marking ? "marking" : "mock"}</span></strong>
      <span class="muted">${done}/${mk.items.length} ${marking ? "marked" : "answered"}${marking ? "" : ` <span class="mock-dot" aria-hidden="true">·</span> <span id="mock-saved" class="mock-saved">Autosaved</span>`}</span></div>
    ${marking ? "" : `<div class="mock-clock ${paused ? "paused" : ""}" data-mock-clock role="timer" aria-live="off" aria-label="Time left">${paused ? "Paused" : fmtClock(mockLeft(mk))}</div>`}
    <div class="mock-bar-actions">
      ${marking ? `<button class="btn primary" data-mock-finish-mark="1" ${toMark(mk).length ? "disabled" : ""}>See results</button>`
        : `<button class="btn mock-pause-btn" data-mock-pause="${paused ? 0 : 1}" aria-label="${paused ? "Resume" : "Pause"} the clock">${svgIcon(paused ? '<path d="M7 5l12 7-12 7z"/>' : '<path d="M9 5v14M15 5v14"/>', 18)}<span class="mock-pause-word">${paused ? "Resume" : "Pause"}</span></button><button class="btn primary" data-mock-finish="1">Finish</button>`}
    </div>
    <div class="mock-progress" aria-hidden="true"><span style="width:${done / mk.items.length * 100}%"></span></div>
    <p class="sr-only" id="mock-live" role="status" aria-live="polite"></p>
  </div>`;
}

// Question chips: Section A / B on Chemistry and Physics papers.
function mockNavHtml(mk, marking) {
  const chip = (it, i) => {
    let cls = "", label = `Question ${mockNo(it, i)}`;
    if (marking) {
      const m = mk.marked[i];
      cls = !m ? "todo" : m.got >= it.m ? "full" : m.got > 0 ? "part" : "zero";
      label += !m ? ", not marked yet" : `, ${m.got} of ${it.m}`;
    } else {
      if (isAnswered(mk, i)) { cls = "ans"; label += ", answered"; }
      if (mk.flags[i]) { cls += " flag"; label += ", flagged"; }
    }
    return `<button class="mock-chip ${it.no?.length > 2 ? "wide" : ""} ${cls} ${i === mk.cur ? "cur" : ""}" data-mock-go="${i}" aria-label="${label}" ${i === mk.cur ? 'aria-current="step"' : ""}>${mockNo(it, i)}</button>`;
  };
  const firstB = mk.sectionA ? mk.items.findIndex(it => it.t !== "mcq") : -1;
  const chips = mk.paper ? mk.items.map((it, i) => (it.sec && it.sec !== mk.items[i - 1]?.sec ? `<span class="mock-sec">${it.sec}</span>` : "") + chip(it, i)).join("") : mk.items.map((it, i) => (mk.sectionA && i === 0 ? `<span class="mock-sec">A</span>` : "") + (i === firstB && firstB > 0 ? `<span class="mock-sec">B</span>` : "") + chip(it, i)).join("");
  const legend = marking ? `<span><i class="mk full"></i>Full marks</span><span><i class="mk part"></i>Some</span><span><i class="mk zero"></i>None</span><span><i class="mk todo"></i>To mark</span>`
    : `<span><i class="mk ans"></i>Answered</span><span><i class="mk flag"></i>Flagged</span>`;
  return `<nav class="mock-nav" aria-label="Questions"><div class="mock-chips">${chips}</div><div class="mock-legend" aria-hidden="true">${legend}</div></nav>`;
}

function mockSitHtml(mk) {
  const it = mk.items[mk.cur], i = mk.cur, last = i === mk.items.length - 1;
  let body;
  if (mk.pausedLeft !== null) {
    body = `<div class="mock-paused"><h3>Paused</h3><p class="muted">The questions are hidden while the clock is stopped. ${fmtClock(mk.pausedLeft)} left.</p><button class="btn primary" data-mock-pause="0">Resume</button></div>`;
  } else if (mockView.confirm) {
    const blank = mk.items.filter((_, k) => !isAnswered(mk, k)).length, flagged = mk.flags.filter(Boolean).length;
    body = `<div class="mock-confirm" role="alertdialog" aria-labelledby="mock-confirm-h"><h3 id="mock-confirm-h" tabindex="-1">Finish and mark your paper?</h3>
      <p>You have <strong>${fmtClock(mockLeft(mk))}</strong> left.${blank ? ` <strong>${plural(blank, "question")}</strong> ${blank === 1 ? "has" : "have"} no answer and will score 0.` : " Every question has an answer."}${flagged ? ` ${plural(flagged, "question")} ${flagged === 1 ? "is" : "are"} flagged.` : ""}</p>
      <p class="muted">Once you finish you can't change your answers.</p>
      <div class="row"><button class="btn" data-mock-confirm="0">Keep working</button><button class="btn primary" data-mock-confirm="1">Finish and mark</button></div></div>`;
  } else {
    const head = `<div class="mock-q-head"><h3 id="mock-q-title" tabindex="-1">Question ${mockNo(it, i)} <span class="muted">${it.no ? `part ${i + 1} ` : ""}of ${mk.items.length}</span></h3><span class="marks">${plural(it.m, "mark")}</span></div>`;
    if (it.t === "mcq") {
      const m = mockMcq(it);
      body = `${head}${mk.sectionA ? `<p class="eyebrow">Section A · multiple choice</p>` : ""}<div class="q">${mockQText(m)}</div>
        <div class="mcq-options" role="radiogroup" aria-labelledby="mock-q-title">${m.options.map((o, k) =>
          `<button class="mcq-opt ${mk.ans[i] === k ? "picked" : ""}" role="radio" aria-checked="${mk.ans[i] === k}" data-mock-pick="${k}"><span class="mcq-letter">${"ABCD"[k]}</span><span>${escapeHtml(o)}</span></button>`).join("")}</div>`;
    } else {
      const q = mockQ(it), check = q.check;
      body = `${head}<div class="q">${mockQText(q)}</div>
        ${q.draw ? `<label class="mock-check"><input type="checkbox" data-mock-drawn ${DRAWN.test(mk.ans[i] || "") ? "checked" : ""}> <span>I've drawn this on paper <span class="muted">(you'll compare it with the mark scheme when you mark)</span></span></label>` : ""}
        <label class="field-label" for="mock-answer">Your answer</label>
        <textarea id="mock-answer" class="mock-answer" rows="${Math.min(14, 4 + it.m * 2)}" spellcheck="true" placeholder="${it.m >= 5 ? "Plan the points you'll make, then write them in linked sentences." : "Write your answer as you would in the exam."}">${escapeHtml(mk.ans[i] || "")}</textarea>
        ${check ? `<label class="field-label" for="mock-final">Final answer <span class="muted">${escapeHtml(check.hint || (check.unit !== undefined ? "with its unit" : "optional: lets the app check it when you mark"))}</span></label>
          <input id="mock-final" class="mock-final" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="text" value="${escapeHtml(mk.fin[i] || "")}">` : ""}`;
    }
    body += `<div class="mock-q-foot">
      <button class="btn" data-mock-go="${i - 1}" ${i === 0 ? "disabled" : ""}><span aria-hidden="true">←</span> Previous</button>
      <button class="btn ghost mock-flag ${mk.flags[i] ? "on" : ""}" data-mock-flag="1" aria-pressed="${mk.flags[i]}">${mk.flags[i] ? "Flagged" : "Flag"}</button>
      ${last ? `<button class="btn primary" data-mock-finish="1">Finish</button>` : `<button class="btn primary" data-mock-go="${i + 1}">Next <span aria-hidden="true">→</span></button>`}
    </div>`;
  }
  return `<div class="mock-shell sitting">${mockBarHtml(mk, false)}<div class="mock-body">${mockNavHtml(mk, false)}<article class="card mock-q fade-in">${body}</article></div>
    <div class="row spread mock-foot"><button class="chip-btn" data-mock-leave="1">Leave (the clock keeps running)</button><button class="chip-btn danger-chip" data-mock-discard-ask="1">Discard mock</button></div></div>`;
}

// Marking one question at a time. Multiple choice is already marked; written answers are ticked against the scheme.
let mockTicks = {}, mockAi = {};
function mockMarkHtml(mk) {
  const left = toMark(mk), i = mk.cur, it = mk.items[i], m = mk.marked[i];
  const written = mk.items.filter(x => x.t === "q").length, autoMcq = mk.items.filter(x => x.t === "mcq");
  const mcqGot = autoMcq.reduce((s, x) => s + (mk.marked[mk.items.indexOf(x)]?.got || 0), 0);
  const ai = typeof aiOn === "function" && aiOn();
  const aiTodo = left.filter(k => mk.items[k].t === "q" && !mockAi[k]?.busy);
  const intro = `<div class="card notice compact mock-mark-intro"><span class="notice-icon">${icon("check", 22)}</span><div class="grow-1">
      <strong>${mk.timeUp ? "Time's up. " : ""}${left.length ? `${plural(left.length, "answer")} to mark` : "All marked"}</strong>
      <p class="muted">${autoMcq.length ? `Multiple choice is marked for you: ${mcqGot}/${autoMcq.length}. ` : ""}${written ? "For each written answer, tap a mark-scheme point you made, then the words that earned it. Be as strict as an examiner: a point counts only if your answer clearly makes it." : ""}</p></div>
      ${ai && aiTodo.length ? `<button class="btn" data-mock-ai-all="1">${icon("spark", 18)} Mark ${aiTodo.length === 1 ? "it" : `all ${aiTodo.length}`} with AI</button>` : ""}</div>`;
  let body;
  const head = `<div class="mock-q-head"><h3 id="mock-q-title" tabindex="-1">Question ${mockNo(it, i)} <span class="muted">${it.no ? `part ${i + 1} ` : ""}of ${mk.items.length}</span></h3><span class="marks">${plural(it.m, "mark")}</span></div>
    <p class="eyebrow">${escapeHtml(LESSONS[it.id].title)}</p>`;
  if (it.t === "mcq") {
    const q = mockMcq(it), pick = mk.ans[i];
    body = `${head}<div class="q">${mockQText(q)}</div><div class="mcq-options">${q.options.map((o, k) =>
      `<div class="mcq-opt ${k === q.correct ? "right" : k === pick ? "wrong" : "dim"}"><span class="mcq-letter">${"ABCD"[k]}</span><span>${escapeHtml(o)}</span>${k === q.correct ? '<span class="sr-only"> (correct answer)</span>' : ""}${k === pick && k !== q.correct ? '<span class="sr-only"> (your answer)</span>' : ""}</div>`).join("")}</div>
      <div class="ms mcq-feedback ${pick === q.correct ? "good" : "bad"}"><strong>${pick === null || pick === undefined ? `Not answered. The answer is ${"ABCD"[q.correct]}.` : pick === q.correct ? "Correct: 1 mark." : `Not quite. The answer is ${"ABCD"[q.correct]}.`}</strong><p>${escapeHtml(q.why)}</p></div>`;
  } else {
    const q = mockQ(it), ticks = mockTicks[i] ||= new Set(m?.ticks || []), a = mockAi[i];
    const ans = String(mk.ans[i] || "").trim(), fin = String(mk.fin[i] || "").trim();
    let checkMsg = "";
    if (q.check && fin) {
      const r = q.check.unit !== undefined && typeof checkPhysics === "function" ? checkPhysics(fin, q.check) : checkAnswer(fin, q.check);
      checkMsg = r.status === "right" ? `<p class="ac-msg good">${icon("check", 16)} Your final answer matches.${r.notes?.includes("unit") ? " But it has no unit, which can cost the final mark." : ""}</p>`
        : r.status === "partial" ? `<p class="ac-msg warn">${r.matched} of ${r.of} final values match.</p>`
        : r.status === "unreadable" ? `<p class="ac-msg warn">The app couldn't read your final answer. Compare it with the mark scheme yourself.</p>`
        : `<p class="ac-msg bad">Your final answer doesn't match the expected answer${r.status === "power" ? " (the power of ten is off)" : r.status === "sign" ? " (the sign is wrong)" : r.status === "unit" ? " (the unit doesn't fit)" : ""}. Method marks may still be available.</p>`;
    }
    const aiBox = !ai || !ans ? "" : a?.busy ? `<p class="muted" role="status">Marking with AI…</p>`
      : a?.err ? `<p class="form-error" role="alert">${escapeHtml(a.err)}</p>`
      : a?.result ? `<div class="box tip ai-result" role="status"><strong>AI examiner: ${a.result.marks}/${it.m}</strong> <span class="pill">AI</span><p>${escapeHtml(a.result.feedback)}</p>${a.result.misconception ? `<p><strong>Misconception:</strong> ${escapeHtml(a.result.misconception)}</p>` : ""}<p class="muted">Check the ticks below and change anything you disagree with.</p></div>`
      : `<div class="row"><button class="btn" data-mock-ai="${i}">${icon("spark", 18)} Mark with AI</button><span class="muted">or tick the points yourself</span></div>`;
    body = `${head}<div class="q">${mockQText(q)}</div>
      <div class="mock-your"><span class="field-label">Your answer</span>${ans ? `<div class="mock-your-text">${escapeHtml(ans)}</div>` : `<p class="muted">${mk.onPaper ? "Check the answer you wrote on paper." : "No answer written."}</p>`}
        ${fin ? `<p class="mock-your-final"><strong>Final answer:</strong> ${escapeHtml(fin)}</p>` : ""}${checkMsg}</div>
      ${ans || fin ? `${aiBox}${mockBoxHtml(mk, i, q, it, m)}` : m?.blank ? `<div class="ms"><strong>No answer: 0 marks.</strong>${solutionHtml(q)}<ul>${q.ms.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul></div>`
        : `<div class="ms">${aiBox}<strong>Mark scheme</strong> <span class="muted">Tick each point your answer makes.</span>${msLegend(q)}
        <ul class="ms-ticks">${q.ms.map((x, k) => `<li><label><input type="checkbox" data-mock-tick="${k}" ${ticks.has(k) ? "checked" : ""}> <span>${escapeHtml(x)}</span></label></li>`).join("")}</ul>${solutionHtml(q)}
        <div class="score" role="group" aria-label="Marks for this answer">Marks: ${Array.from({ length: it.m + 1 }, (_, k) =>
          `<button class="score-btn ${m && m.got === k ? "on" : ""} ${!m && ticks.size && k === Math.min(it.m, ticks.size) ? "suggest" : ""}" data-mock-score="${k}" aria-pressed="${!!m && m.got === k}" aria-label="${plural(k, "mark")}">${k}</button>`).join("")}</div></div>`}`;
  }
  const nextTodo = left.find(k => k > i) ?? left[0];
  body += `<div class="mock-q-foot">
    <button class="btn" data-mock-go="${i - 1}" ${i === 0 ? "disabled" : ""}>Previous</button>
    ${left.length ? `<button class="btn primary" data-mock-go="${nextTodo}" ${nextTodo === i ? "disabled" : ""}>Next to mark</button>`
      : `<button class="btn primary" data-mock-finish-mark="1">See results</button>`}
    ${i < mk.items.length - 1 ? `<button class="btn ghost" data-mock-go="${i + 1}">Next</button>` : ""}
  </div>`;
  return `<div class="mock-shell marking">${mockBarHtml(mk, true)}${intro}<div class="mock-body">${mockNavHtml(mk, true)}<article class="card mock-q fade-in">${body}</article></div>
    <div class="row spread mock-foot"><span></span><button class="chip-btn danger-chip" data-mock-discard-ask="1">Discard mock</button></div></div>`;
}

// A typed answer is marked like every other written question (js/marking.js); a mark can be changed until you finish.
function mockBoxHtml(mk, i, q, it, m) {
  const text = withFinal(mk.ans[i], mk.fin[i]), qid = it.id + "#" + it.qi, key = "M|" + i, ai = mockAi[i]?.result;
  if (m && !m.redo) return `<div class="ms"><p class="marked-line"><strong>${m.got} of ${plural(it.m, "mark")}</strong> ${m.blank ? "" : `<button class="link small" data-mock-redo="1">Mark it again</button>`}</p>${msLegend(q)}<ul>${q.ms.map((x, k) => `<li class="${m.ticks?.includes(k) ? "ms-got" : ""}">${escapeHtml(x)}</li>`).join("")}</ul>${solutionHtml(q)}</div>`;
  let right = null;
  if (q.check && mk.fin[i]) { const r = q.check.unit !== undefined && typeof checkPhysics === "function" ? checkPhysics(mk.fin[i], q.check) : checkAnswer(mk.fin[i], q.check); right = r.status === "right" ? true : ["wrong", "power", "sign", "unit"].includes(r.status) ? false : null; }
  const b = startMarkBox(key, { qid, q, text, credited: m?.ticks || ai?.credited || null, done: (got, info) => {
    const now = state.mock; if (!now || now.id !== mk.id) return;
    now.marked[i] = { got, ticks: info.ticks, ai: !!ai, ev: info.ev, ...markExtra(info) };
    save();
    const left = toMark(now), next = left.find(k => k > i) ?? left[0];
    if (next !== undefined) mockGo(next); else renderMock();
  } });
  if (b.right === undefined) b.right = numberRight(q, text, right);
  return markBoxHtml(key);
}

// Results: score, grade, where the marks went, and every answer to look back over.
function mockResultHtml(r) {
  const u = unitByCode(r.unit), p = r.marks ? r.score / r.marks : 0, ums = Math.round(unitUms(r.unit, p)), g = gradeOf(ums);
  const titleOf = Object.fromEntries((u?.topics || []).map(t => [t.id, t.title]));
  const topics = Object.entries(r.topicMarks).map(([id, t]) => ({ id, ...t, pct: t.of ? t.got / t.of : 0 })).sort((a, b) => a.pct - b.pct);
  // Question types: multiple choice, calculations, explaining, long answers and so on.
  const kinds = {};
  r.items.forEach((it, i) => {
    const k = it.t === "mcq" ? "mcq" : (mockQ(it)?.levels || it.m >= 6) ? "long" : qKindOf(mockQ(it));
    const x = kinds[k] ||= { got: 0, of: 0 }; x.got += r.marked[i].got; x.of += it.m;
  });
  const kindLabel = (k) => k === "long" ? "Long answers (6+ marks)" : KIND_INFO[k]?.label || k;
  const dropped = r.items.map((it, i) => ({ it, i, got: r.marked[i].got })).filter(x => x.got < x.it.m);
  const weakIds = [...new Set(dropped.filter(x => x.got / x.it.m < 0.65).map(x => x.it.id))];
  const used = r.usedMs || 0, paceMin = used / 60000;
  const predChange = Math.round(r.predAfter) - Math.round(r.predBefore), readyChange = r.readyAfter - r.readyBefore;
  const rewards = mockView.result === r.id && mockView.rewards ? mockView.rewards : "";
  const bar = (got, of) => `<div class="hbar" aria-hidden="true"><span class="${masteryClass(of ? got / of : 0)}" style="width:${Math.max(2, of ? got / of * 100 : 0)}%"></span></div>`;
  return `<div class="card mock-result fade-in">
    <div class="summary-head">${ring(p, Math.round(p * 100) + "%", `${r.score}/${r.marks}`, { size: 104 })}
      <div><p class="eyebrow">${escapeHtml(r.unit)} mock · ${niceDate(r.date)}${mockName(r) ? ` · ${mockName(r)}` : ""}</p>
        <h3>${gradeBadge(g)} About ${ums}% UMS</h3>
        <p class="muted">Converted with typical Pearson boundaries for ${escapeHtml(r.unit)}, since this paper was made by the app. It's practice: only real Pearson papers and sections give a predicted grade.</p></div></div>
    <div class="mock-facts">
      <div><strong>${fmtMinutes(paceMin)}</strong><span>Time used of ${fmtMinutes(r.minutes)}${r.timeUp ? " (ran out)" : ""}</span></div>
      <div><strong>${Math.round(r.predAfter)}%</strong><span>Predicted ${escapeHtml(r.unit)} UMS${predChange ? ` (${predChange > 0 ? "+" : ""}${predChange})` : ""}</span></div>
      <div><strong>${r.readyAfter}</strong><span>A* readiness${readyChange ? ` (${readyChange > 0 ? "+" : ""}${readyChange})` : ""}</span></div>
    </div>
    ${r.pauses ? `<p class="muted">Paused ${plural(r.pauses, "time")} for ${fmtMinutes(Math.max(1, (r.pausedMs || 0) / 60000))} in all. In the real exam the clock doesn't stop.</p>` : ""}
    ${r.short ? `<p class="muted">The app held ${r.marks} of the real paper's ${r.paperMarks} marks for this unit, so this was a shorter paper with time scaled to match.</p>` : ""}
    <p class="muted">Logged as a paper for ${escapeHtml(r.unit)}, so it now counts towards your predicted grade, and each answer updated its point's mastery and next review.</p>
    ${rewards}
    </div>
    <div class="mock-result-grid">
      <div class="card"><h3>By topic</h3><ul class="mock-bars">${topics.map(t => `<li><span class="mock-bar-label">${escapeHtml(titleOf[t.id] || t.id)}</span>${bar(t.got, t.of)}<span class="mock-bar-num">${t.got}/${t.of}</span></li>`).join("")}</ul></div>
      <div class="card"><h3>By question type</h3><ul class="mock-bars">${Object.entries(kinds).sort((a, b) => a[1].got / a[1].of - b[1].got / b[1].of).map(([k, x]) => `<li><span class="mock-bar-label">${escapeHtml(kindLabel(k))}</span>${bar(x.got, x.of)}<span class="mock-bar-num">${x.got}/${x.of}</span></li>`).join("")}</ul></div>
    </div>
    <div class="card"><h3>Where the marks went</h3>
      ${dropped.length ? `<p class="muted">${plural(dropped.reduce((s, x) => s + x.it.m - x.got, 0), "mark")} dropped across ${plural(dropped.length, "question")}.</p>
        ${causeLine(r.marked.map(m => m.loss).filter(Boolean))}
        ${weakIds.length ? `<div class="row"><button class="btn primary" data-mock-practise="${r.id}">Practise the ${plural(Math.min(weakIds.length, 10), "weak point")}</button></div>` : ""}
        <ul class="list">${weakIds.slice(0, 12).map(id => `<li><span>${escapeHtml(LESSONS[id].title)}</span><button class="chip-btn" data-learn="${id}">Lesson</button></li>`).join("")}</ul>`
        : `<p class="good-note">Full marks. Well done.</p>`}
    </div>
    <div class="card"><h3>Your answers</h3><div class="mock-review">${r.items.map((it, i) => mockReviewItem(r, it, i)).join("")}</div></div>
    <div class="row"><button class="btn primary" data-mock-home="1">Another mock</button><button class="btn" data-go="coach">Back to Coach</button></div>`;
}
function mockReviewItem(r, it, i) {
  const got = r.marked[i].got, cls = got >= it.m ? "full" : got > 0 ? "part" : "zero";
  let inner;
  if (it.t === "mcq") {
    const q = mockMcq(it), pick = r.ans[i];
    inner = `<div class="q">${mockQText(q)}</div><p>${pick === null || pick === undefined ? "No answer." : `You chose ${"ABCD"[pick]}: ${escapeHtml(q.options[pick])}.`} The answer is ${"ABCD"[q.correct]}: ${escapeHtml(q.options[q.correct])}.</p><p class="muted">${escapeHtml(q.why)}</p>`;
  } else {
    const q = mockQ(it), ans = String(r.ans[i] || "").trim();
    inner = `<div class="q">${mockQText(q)}</div><div class="mock-your-text">${ans ? escapeHtml(ans) : '<span class="muted">No answer written.</span>'}</div>${r.fin?.[i] ? `<p><strong>Final answer:</strong> ${escapeHtml(r.fin[i])}</p>` : ""}
      <div class="ms"><strong>Mark scheme</strong><ul>${q.ms.map((x, k) => `<li class="${r.marked[i].ticks?.includes(k) ? "ms-got" : ""}">${escapeHtml(x)}</li>`).join("")}</ul>${solutionHtml(q)}</div>${r.marked[i].loss ? causeHtml(r.marked[i].loss) : ""}`;
  }
  return `<details class="mock-rev ${cls}"><summary><span class="mock-chip ${cls} ${it.no?.length > 2 ? "wide" : ""}" aria-hidden="true">${mockNo(it, i)}</span><span class="grow-1">${escapeHtml(LESSONS[it.id].title)}</span><span class="marks">${got}/${it.m}</span></summary>
    <div class="mock-rev-body">${inner}<button class="chip-btn" data-learn="${it.id}">Open the lesson</button></div></details>`;
}

/* ---------- AI marking (only with the tutor turned on in Settings) ---------- */
function mockAiMark(i) {
  const mk = state.mock, it = mk?.items[i];
  if (!it || it.t !== "q" || typeof aiMark !== "function") return Promise.resolve();
  const id = mk.id;
  mockAi[i] = { busy: true }; if (mk.cur === i) renderMock();
  const text = [mk.ans[i], mk.fin[i] ? `Final answer: ${mk.fin[i]}` : ""].filter(Boolean).join("\n");
  return aiMark(it.id, it.qi, text).then(result => {
    if (state.mock?.id !== id) return;
    mockAi[i] = { result };
    mockTicks[i] = new Set(result.credited);
    delete markBox["M|" + i];
    mk.marked[i] = { got: clamp(result.marks, 0, it.m), ticks: [...mockTicks[i]], ai: true };
    save();
  }).catch(err => { if (state.mock?.id === id) mockAi[i] = { err: err.message }; })
    .finally(() => { if (state.mock?.id === id && mockOnScreen()) renderMock(); });
}

/* ---------- Events ---------- */
function initMock() {
  const root = $("mock");
  if (!root) return;
  root.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    const d = t.dataset, mk = state.mock;
    if (d.learn) return openLesson(d.learn);
    if (d.go) return showTab(d.go);
    if (d.mockSetup !== undefined) {
      const open = d.mockSetup && mockView.setup?.unit !== d.mockSetup;   // tapping the open unit again closes it
      mockView.setup = open ? { unit: d.mockSetup, paper: (origPapers(d.mockSetup).find(p => !(state.mockLog || []).some(r => r.paper === p.id)) || {}).id || null, size: state.mockSetupPrefs?.size || "full", extra: !!state.mockSetupPrefs?.extra } : null;
      renderMock();
      if (open) { root.querySelector(`[data-mock-setup="${d.mockSetup}"]`)?.focus({ preventScroll: true }); root.querySelector(".mock-setup")?.scrollIntoView({ block: "nearest", behavior: reducedMotion() ? "auto" : "smooth" }); }
      return; }
    if (d.mockSize) { mockView.setup.size = d.mockSize; renderMock(); root.querySelector(`[data-mock-size="${d.mockSize}"]`)?.focus(); return; }
    if (d.mockPaper !== undefined) { mockView.setup.paper = d.mockPaper || null; renderMock(); root.querySelector(`[data-mock-paper="${d.mockPaper}"]`)?.focus(); return; }
    if (d.mockBuild) {
      const built = mockView.setup?.paper ? buildOrigPaper(mockView.setup.paper, { extra: mockView.setup.extra }) : buildMock(d.mockBuild, { size: mockView.setup?.size, extra: mockView.setup?.extra });
      if (!built) return toast("Couldn't build a paper for this unit yet.", "error");
      state.mockSetupPrefs = { size: built.paper ? state.mockSetupPrefs?.size || "full" : built.size, extra: built.extra };
      Object.keys(markBox).filter(k => k.startsWith("M|")).forEach(k => delete markBox[k]);
      state.mock = built; mockTicks = {}; mockAi = {}; save(); renderMock(); window.scrollTo(0, 0); return;
    }
    if (d.mockReview) { mockView = { result: d.mockReview, setup: null, confirm: null }; renderMock(); window.scrollTo(0, 0); return; }
    if (d.mockHome) { mockView = { result: null, setup: null, confirm: null }; renderMock(); window.scrollTo(0, 0); return; }
    if (d.mockPractise) {
      const r = state.mockLog.find(x => x.id === d.mockPractise);
      const ids = [...new Set(r.items.filter((it, i) => r.marked[i].got / it.m < 0.65).map(it => it.id))].slice(0, 10);
      return startQuiz({ mode: "smart", pointIds: ids, length: ids.length });
    }
    if (!mk) return;
    if (d.mockPrint) { if (d.mockPrint === "paper") { mk.onPaper = true; save(); renderMock(); } return void printMock(d.mockPrint === "scheme"); }
    if (d.mockStart) return mockStartClock();
    if (d.mockDiscard) return mockDiscard();
    if (d.mockDiscardAsk) return askDiscard();
    if (d.mockKeep) return renderMock();
    if (d.mockLeave) { mockSaveNow(); showTab(rootTab()); return; }
    if (d.mockPause !== undefined) return mockPause(d.mockPause === "1");
    if (d.mockGo !== undefined) return mockGo(Number(d.mockGo));
    if (d.mockFlag) { mk.flags[mk.cur] = !mk.flags[mk.cur]; const box = $("mock-answer"); if (box) mk.ans[mk.cur] = box.value; mockSaveSoon(); renderMock(); root.querySelector("[data-mock-flag]")?.focus(); return; }
    if (d.mockPick !== undefined) { mk.ans[mk.cur] = Number(d.mockPick); mockSaveSoon(); renderMock(); root.querySelector(`[data-mock-pick="${d.mockPick}"]`)?.focus(); return; }
    if (d.mockFinish) { const box = $("mock-answer"); if (box) mk.ans[mk.cur] = box.value; mockView.confirm = true; renderMock(); $("mock-confirm-h")?.focus(); return; }
    if (d.mockConfirm !== undefined) { if (d.mockConfirm === "1") { mockToMarking(false); mockAlign(); } else { mockView.confirm = null; renderMock(); } return; }
    if (d.mockScore !== undefined) {
      const it = mk.items[mk.cur];
      mk.marked[mk.cur] = { got: Number(d.mockScore), ticks: [...(mockTicks[mk.cur] || [])], ai: !!mockAi[mk.cur]?.result };
      save();
      const left = toMark(mk), next = left.find(k => k > mk.cur) ?? left[0];
      if (next !== undefined && it) mockGo(next); else renderMock();
      return;
    }
    if (d.mockRedo) { mk.marked[mk.cur].redo = 1; delete markBox["M|" + mk.cur]; return renderMock(); }
    if (d.mockAi !== undefined) return void mockAiMark(Number(d.mockAi));
    if (d.mockAiAll) {
      const todo = toMark(mk).filter(k => mk.items[k].t === "q");
      (async () => { for (const k of todo) { if (state.mock?.id !== mk.id) return; await mockAiMark(k); } })();
      return;
    }
    if (d.mockFinishMark) return finishMock();
  });
  root.addEventListener("input", (e) => {
    const mk = state.mock;
    if (!mk || mk.phase !== "sit") return;
    if (e.target.id === "mock-answer") mk.ans[mk.cur] = e.target.value;
    else if (e.target.id === "mock-final") mk.fin[mk.cur] = e.target.value;
    else return;
    const el = $("mock-saved"); if (el) { el.textContent = "Saving…"; el.classList.remove("on"); }
    mockSaveSoon();
    // The chip and the answered count follow as you type.
    const chip = root.querySelector(`.mock-chip[data-mock-go="${mk.cur}"]`);
    if (chip) chip.classList.toggle("ans", isAnswered(mk, mk.cur));
  });
  root.addEventListener("change", (e) => {
    if (e.target.matches("[data-mock-extra]")) { mockView.setup.extra = e.target.checked; renderMock(); root.querySelector("[data-mock-extra]")?.focus(); return; }
    const mk = state.mock;
    if (mk && e.target.matches("[data-mock-drawn]")) { const box = $("mock-answer"), t = box.value.replace(DRAWN, ""); box.value = mk.ans[mk.cur] = e.target.checked ? "Drawn on paper. " + t : t; mockSaveSoon(); root.querySelector(`.mock-chip[data-mock-go="${mk.cur}"]`)?.classList.toggle("ans", isAnswered(mk, mk.cur)); return; }
    if (mk && e.target.matches("[data-mock-onpaper]")) { mk.onPaper = e.target.checked; save(); return; }
    if (!mk || e.target.dataset.mockTick === undefined) return;
    const k = Number(e.target.dataset.mockTick), ticks = mockTicks[mk.cur] ||= new Set();
    e.target.checked ? ticks.add(k) : ticks.delete(k);
    const max = mk.items[mk.cur].m;
    root.querySelectorAll("[data-mock-score]").forEach(b => b.classList.toggle("suggest", !mk.marked[mk.cur] && ticks.size > 0 && Number(b.dataset.mockScore) === Math.min(max, ticks.size)));
  });
  // Keyboard: Alt + arrow keys move between questions while sitting or marking.
  document.addEventListener("keydown", (e) => {
    if (!state.mock || state.mock.phase === "ready" || !mockOnScreen() || !e.altKey) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); mockGo(state.mock.cur + (e.key === "ArrowRight" ? 1 : -1)); }
  });
  // Keep answers safe when the app is hidden or closed, and catch up the clock when it returns.
  document.addEventListener("visibilitychange", () => { if (!state.mock) return; if (document.visibilityState === "hidden") mockSaveNow(); else mockTick(); });
  addEventListener("pagehide", () => { if (state.mock) mockSaveNow(); });
  // Switching screens: hide or show the resume pill straight away.
  document.addEventListener("click", () => setTimeout(mockChrome, 0));
  addEventListener("popstate", () => setTimeout(mockChrome, 0));
  // A mock left open from an earlier visit: time may have run out meanwhile.
  if (state.mock?.phase === "sit" && state.mock.pausedLeft === null && mockLeft(state.mock) <= 0) mockToMarking(true);
  mockEnsureTicker();
}
// Discard asks first, inline, because it can't be undone.
function askDiscard() {
  const mk = state.mock;
  const foot = document.querySelector(".mock-foot");
  if (!foot || foot.querySelector("[data-mock-discard]")) return;
  foot.innerHTML = `<span class="mock-discard-ask" role="alert">Discard this mock? ${mk.phase === "mark" ? "Your answers and marks" : "Your answers"} will be lost and nothing is recorded.</span>
    <span class="row tight"><button class="btn" data-mock-keep="1">Keep it</button><button class="btn danger" data-mock-discard="1">Discard</button></span>`;
  foot.querySelector("[data-mock-discard]").focus();
}
