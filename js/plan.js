/* =======================================================================
   ADAPTIVE STUDY PLAN
   How it works:
   1. Each unit can have its own exam date (IAL exams are modular).
   2. The last few weeks before each unit's exam are an exam window:
      mostly timed full papers (real length plus marking time), shared
      across the units in that series, plus fixing weak spots.
   3. With a long run-up, a revision pass comes before the window: every
      topic again, weakest first, so early topics are fresh for the exam.
   4. Before that, topics are learned "earliest exam first", AS before A2,
      in specification order, with every subject moving forward each week.
      Weak topics (low ratings, marks lost in papers) get more hours.
   5. Every learning week has past-paper questions, rising from 25% to 45%
      of the week as the next exam gets closer, plus a short spaced review.
   6. Topic need comes from the Readiness Engine (mastery from your answers
      and paper topic marks), so mastered topics get little time.
   7. The plan notices when your evidence changes a lot and offers to
      rebuild from today, so it keeps adapting as you improve.
   ======================================================================= */
// A fingerprint of your evidence: when it moves enough, the plan offers a rebuild.
function evidenceSignature() {
  return Object.values(state.history).reduce((s, h) => s + h.length, 0) + state.papers.length * 25 + Object.keys(state.results).length * 25;
}

// How much time a topic needs: low mastery = more time; untouched = full time.
function topicNeed(topic, unitCode) {
  const t = topicMastery(topic, unitCode);
  const freq = mean(topic.points.map((_, i) => examWeight(topic.id + "." + i)));
  return (0.25 + (1 - t.m) * 1.5) * freq + Math.min(t.paper.flags, 2) * 0.3;
}

function makePlan(fromToday = false) {
  if (fromToday) $("start-date").value = todayStr();
  const start = $("start-date").value, finalExam = $("exam-date").value;
  const hours = Number($("hours").value);
  const units = [...document.querySelectorAll("#unit-picker input[type=checkbox]:checked")].map(i => i.value);
  document.querySelectorAll("#unit-picker input[type=date]").forEach(inp => {
    if (inp.value) state.examDates[inp.dataset.unit] = inp.value; else delete state.examDates[inp.dataset.unit];
  });
  state.form = { start, ...(finalExam ? { exam: finalExam } : {}), hours, units };
  bringBackPoints();

  state.onboarded = true;
  save();
  const err = (msg) => { $("plan-error").textContent = msg; };
  err("");
  if (!start) return err("Pick a start date.");
  if (!units.length) return err("Tick at least one unit you're sitting.");
  if (!(hours > 0)) return err("Enter how many hours a week you can study.");
  const dateOf = (code) => state.examDates[code] || finalExam;
  if (units.some(u => !dateOf(u))) return err("Give every ticked unit an exam date, or fill in the last exam date.");
  if (units.some(u => dateOf(u) <= start)) return err("Every exam date must be after the start date.");

  const lastExam = units.map(dateOf).sort().pop();
  const totalWeeks = Math.max(1, Math.ceil(daysBetween(start, lastExam) / 7));
  const weekOf = (date) => clamp(Math.floor(daysBetween(start, date) / 7), 0, totalWeeks - 1);
  const unitOf = (code) => allUnits().find(u => u.code === code);
  // One full timed paper: the real paper length plus about 30 minutes to mark it.
  const paperHours = (code) => Math.max(1, round(((typeof mockSpec === "function" && mockSpec(code)?.min) || 90) / 60 + 0.5));

  // Phases per unit, counted back from its exam:
  //   exam window: timed full papers. Long enough for about 3 papers of every unit sitting in the same series
  //                (4 to 8 weeks), but never more than a quarter of the time before the exam.
  //   revision:    with 16+ weeks to go before the window, a second pass over every topic, weakest first
  //                (15% of the time, 2 to 8 weeks), so topics learned months earlier are fresh again.
  //   learning:    everything before that, one subject's topics alongside the other's.
  // Units sitting in the same series (exams within 5 weeks of each other) share their phases,
  // counted back from the series' first exam; each unit's papers carry on until its own exam.
  const unitInfo = {};
  units.forEach(code => {
    const examWeek = weekOf(dateOf(code));
    const series = units.filter(v => Math.abs(daysBetween(dateOf(v), dateOf(code))) <= 35);
    const firstWeek = Math.min(...series.map(v => weekOf(dateOf(v))));
    const needWeeks = Math.ceil(3 * series.reduce((s, v) => s + paperHours(v), 0) / (hours * 0.65));
    const windowWeeks = clamp(Math.round((firstWeek + 1) * 0.25), 1, clamp(needWeeks, 4, 8));
    const windowStart = Math.max(0, firstWeek - windowWeeks + 1);
    const reviseWeeks = windowStart >= 16 ? clamp(Math.round(windowStart * 0.15), 2, 8) : 0;
    unitInfo[code] = { examWeek, windowStart, reviseStart: windowStart - reviseWeeks };
  });
  const inWindow = (w) => units.filter(u => w >= unitInfo[u].windowStart && w <= unitInfo[u].examWeek);
  const inRevision = (w) => units.filter(u => w >= unitInfo[u].reviseStart && w < unitInfo[u].windowStart);
  const nextExamWeek = (w) => Math.min(...units.map(u => unitInfo[u].examWeek).filter(e => e >= w), totalWeeks - 1);
  // Past-paper share in learning weeks rises from 25% to 45% as the next exam gets closer.
  const ppShare = (w) => 0.25 + 0.2 * clamp(1 - (nextExamWeek(w) - w) / 8, 0, 1);
  const topicShare = (w) => inWindow(w).length ? 0.25 : 1 - ppShare(w) - 0.1;

  // Topics: a learning pass (due when revision starts) and, when there's time, a revision pass
  // (due when the exam window starts). Each unit's hours come from the weeks it is in that phase,
  // shared with the other units in the same phase by their weight.
  const topics = [];
  allUnits().filter(u => units.includes(u.code)).forEach(u => u.topics.forEach((topic, order) => {
    const need = topicNeed(topic, u.code);
    topics.push({ topic, unit: u.code, subjectKey: u.subjectKey, a2: isA2(u.code), need, weight: need * topic.points.length, order });
  }));
  const unitWeight = {};
  topics.forEach(t => unitWeight[t.unit] = (unitWeight[t.unit] || 0) + t.weight);
  const learning = (u, w) => w < unitInfo[u].reviseStart, revising = (u, w) => w >= unitInfo[u].reviseStart && w < unitInfo[u].windowStart;
  const capacity = (u, phase) => {
    let c = 0;
    for (let w = 0; w < totalWeeks; w++) {
      if (!phase(u, w)) continue;
      const share = units.filter(v => phase(v, w)).reduce((s, v) => s + (unitWeight[v] || 0), 0) || 1;
      c += hours * topicShare(w) * (unitWeight[u] || 0) / share;
    }
    return c;
  };
  const cap = {};
  units.forEach(u => cap[u] = { learn: capacity(u, learning), revise: capacity(u, revising) });
  // A unit whose exam is too close for a learning phase still gets its topics, squeezed into the time left.
  const items0 = [];
  topics.forEach(t => {
    const info = unitInfo[t.unit], share = t.weight / (unitWeight[t.unit] || 1);
    const learnCap = cap[t.unit].learn || cap[t.unit].revise || hours * 0.25;
    items0.push({ ...t, kind: "learn", notBefore: 0, deadline: info.reviseStart || info.windowStart,
                  left: Math.max(0.5, Math.floor(share * learnCap * 2) / 2) });
    if (cap[t.unit].learn && cap[t.unit].revise)
      items0.push({ ...t, kind: "revise", notBefore: info.reviseStart, deadline: info.windowStart,
                    left: Math.max(0.5, Math.floor(share * cap[t.unit].revise * 2) / 2) });
  });
  // Learning: earliest deadline first, AS units before A2 (A2 builds on AS), then in specification order.
  // Revision: earliest deadline first, then weakest first.
  const queue = items0.sort((a, b) => a.deadline - b.deadline || (a.kind === "revise") - (b.kind === "revise")
    || (a.kind === "revise" ? b.need - a.need : (a.a2 - b.a2 || a.unit.localeCompare(b.unit) || a.order - b.order)));

  // Fill a week's topic time: each subject gets an equal share, so every subject moves forward every week;
  // time a subject can't use goes to the others.
  function takeTopics(w, room) {
    const items = [];
    const ready = () => queue.filter(t => t.notBefore <= w && t.left >= 0.5);
    const take = (subjectKey, limit) => {
      let used = 0;
      for (const t of ready().filter(t => t.subjectKey === subjectKey)) {
        const h = Math.min(t.left, Math.floor((limit - used) * 2) / 2);
        if (h < 0.5) break;
        const late = w >= t.deadline && t.deadline > 0;
        const prev = items.find(i => i.topicId === t.topic.id && i.kind === t.kind);
        if (prev) prev.hours = round(prev.hours + h);
        else items.push({ type: "topic", kind: t.kind, subjectKey: t.subjectKey, hours: h, topicId: t.topic.id,
          text: `${t.kind === "revise" ? "Revise: " : ""}${t.unit} · ${t.topic.title}`,
          note: t.kind === "revise" ? (late ? "catch up: exam window has started" : "redo its exam questions from memory, then fix the gaps")
                                    : (late ? "catch up: revision should have started" : "learn it, then its exam questions") });
        t.left = round(t.left - h); used += h;
      }
      return used;
    };
    // Shares follow how much each subject still has to do before its deadline, so subjects finish together.
    const left = {};
    ready().forEach(t => left[t.subjectKey] = (left[t.subjectKey] || 0) + t.left);
    const total = Object.values(left).reduce((a, b) => a + b, 0), r0 = room;
    Object.keys(left).forEach(s => room -= take(s, Math.max(0.5, Math.round(r0 * left[s] / total * 2) / 2)));
    for (const s of [...new Set(ready().map(t => t.subjectKey))]) if (room >= 0.5) room -= take(s, room);
    for (let i = queue.length - 1; i >= 0; i--) if (queue[i].left < 0.5) queue.splice(i, 1);
    return { items, room };
  }

  const papersDone = {}, fixedWeak = new Set(), rehearsed = new Map();
  // Units whose exams fall on the same day, e.g. Biology and Chemistry Unit 2 on one Tuesday.
  const byDate = {};
  units.forEach(u => (byDate[dateOf(u)] ||= []).push(u));
  const sameDay = Object.values(byDate).filter(g => g.length >= 2);
  const weeks = [];
  for (let w = 0; w < totalWeeks; w++) {
    const window = inWindow(w), revision = inRevision(w);
    const { items, room: spare } = takeTopics(w, hours * topicShare(w));
    if (window.length) {
      // Timed papers: spread across the units in the window, fewest papers so far first, then nearest exam.
      let ppRoom = hours * 0.6 + spare;
      const count = {};
      // Exam week: the day before each exam goes on final revision for that paper, in exam order.
      window.filter(u => unitInfo[u].examWeek === w).sort((a, b) => dateOf(a).localeCompare(dateOf(b))).forEach(u => {
        const h = Math.min(1.5, Math.max(0.5, round(ppRoom / 4)));
        if (ppRoom < h) return;
        items.push({ type: "pp", hours: h, text: `Final revision for ${u} on the day before its exam (${niceDate(dateOf(u))}): your mistake log, definitions, required practicals, one timed section` });
        ppRoom -= h;
      });
      // Exam-day rehearsal: where two of your exams share a day, sit both papers on one day first.
      const pair = sameDay.filter(g => g.every(u => window.includes(u)) && unitInfo[g[0]].examWeek > w)
        .sort((a, b) => (rehearsed.get(a) || 0) - (rehearsed.get(b) || 0) || dateOf(a[0]).localeCompare(dateOf(b[0])))[0];
      if (pair && (rehearsed.get(pair) || 0) < 2) {
        const h = pair.reduce((x, u) => x + paperHours(u), 0);
        if (h <= ppRoom) {
          rehearsed.set(pair, (rehearsed.get(pair) || 0) + 1);
          pair.forEach(u => { count[u] = (count[u] || 0) + 1; papersDone[u] = (papersDone[u] || 0) + 1; });
          ppRoom -= h;
          items.push({ type: "pp", hours: round(h), text: `Exam-day rehearsal: ${pair.join(" in the morning, then ")} in the afternoon, both timed on the same day, as on ${niceDate(dateOf(pair[0]))}. Mark both and log them` });
        }
      }
      const paired = new Set(items.filter(i => /^Exam-day rehearsal/.test(i.text)).flatMap(() => pair));
      for (;;) {   // at most 2 papers of one unit a week
        const u = window.filter(v => (count[v] || 0) < 2 && unitInfo[v].examWeek > w)   // not in its own exam week
          .sort((a, b) => (count[a] || 0) - (count[b] || 0) || (papersDone[a] || 0) - (papersDone[b] || 0) || dateOf(a).localeCompare(dateOf(b)))
          .find(v => paperHours(v) <= ppRoom);
        if (!u) break;
        count[u] = (count[u] || 0) + 1; papersDone[u] = (papersDone[u] || 0) + 1; ppRoom -= paperHours(u);
      }
      Object.entries(count).map(([u, n]) => [u, n - (paired.has(u) ? 1 : 0)]).filter(([, n]) => n > 0).sort((a, b) => dateOf(a[0]).localeCompare(dateOf(b[0]))).forEach(([u, n]) => items.push({ type: "pp", hours: round(n * paperHours(u)),
        text: `${n > 1 ? n + " full " + u + " papers, timed. Mark each" : "Full " + u + " paper, timed. Mark it"}, read the examiner report, log it in Practice → Results` }));
      if (ppRoom >= 0.5) items.push({ type: "pp", hours: round(ppRoom), text: `Timed exam questions from ${window.join(", ")} past papers, on your weakest topics` });
      // Weak spots: the two weakest topics of the window's units, moving down the list week by week.
      const pool = topics.filter(t => window.includes(t.unit)).sort((a, b) => b.need - a.need);
      let fresh = pool.filter(t => !fixedWeak.has(t));
      if (fresh.length < 2) { pool.forEach(t => fixedWeak.delete(t)); fresh = pool; }
      const weak = fresh.slice(0, 2);
      weak.forEach(t => fixedWeak.add(t));
      weak.forEach(t => items.push({ type: "topic", subjectKey: t.subjectKey, hours: Math.max(0.5, round(hours * 0.15 / Math.max(1, weak.length))),
        topicId: t.topic.id, text: `Fix weak spot: ${t.unit} · ${t.topic.title}`, note: "redo the questions you dropped marks on" }));
    } else {
      const covered = [...new Set(weeks.flatMap(wk => wk.items).concat(items).filter(i => i.type === "topic").map(i => i.text.replace(/^Revise: /, "").split(" · ")[0]))];
      items.push({ type: "pp", hours: round(hours * ppShare(w) + spare), text: covered.length
        ? `Past-paper questions on topics done so far (${covered.join(", ")})` : "Past-paper questions on the topics you know best" });
      items.push({ type: "review", hours: round(hours * 0.1), text: "Spaced review: clear the reviews due on the Coach page" });
    }
    const exams = units.filter(u => unitInfo[u].examWeek === w);
    weeks.push({ start: addDays(start, w * 7), phase: window.length ? "exam" : revision.length ? "revise" : "learn", exams, items });
  }

  state.plan = { weeks, made: todayStr(), signature: evidenceSignature(), leftover: queue.reduce((s, t) => s + t.left, 0) };
  state.done = {};
  save();
  renderPlan();
  toast("Plan saved. The Coach now knows your exam dates.");
  $("plan").scrollIntoView?.({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
}

function renderPlan() {
  const plan = state.plan;
  if (!plan || !plan.weeks[0]?.start) { $("plan").innerHTML = ""; return; }
  const stale = Math.abs(evidenceSignature() - (plan.signature || 0)) >= 30 || daysBetween(plan.made, todayStr()) >= 7;
  const notices = [];
  if (stale) notices.push(`<div class="card notice"><span>Your evidence has changed since this plan was made on ${niceDate(plan.made)}. Rebuilding puts time where you're weakest now.</span>
     <button class="btn primary" id="rebuild">Rebuild from today</button></div>`);
  if (plan.leftover > 0.5) notices.push(`<div class="card notice warn">About ${round(plan.leftover)} hours of topics didn't fit. Add hours per week or tick fewer units.</div>`);
  // In a subject space, show that subject's tasks; the plan itself still shares your hours across all subjects.
  if (scope()) notices.push(`<p class="muted plan-scope">Showing ${escapeHtml(scopeName())} tasks and shared paper practice. Your weekly hours are shared across all your subjects.</p>`);
  const show = (it) => !scope() || !it.subjectKey || it.subjectKey === scope();
  $("plan").innerHTML = notices.join("") + plan.weeks.map((wk, w) => {
    const current = wk.start <= todayStr() && todayStr() < addDays(wk.start, 7);
    return `<div class="card week ${wk.phase} ${current ? "current" : ""}">
      <h3>Week ${w + 1} <span class="muted">from ${niceDate(wk.start)} · ${wk.phase === "exam" ? "Exam practice" : wk.phase === "revise" ? "Revise and practise" : "Learn and practise"}</span>
        ${current ? '<span class="pill due">This week</span>' : ""}${wk.exams.filter(unitInScope).map(u => `<span class="pill soon">${u} exam</span>`).join("")}</h3>
      <ul>${wk.items.map((it, i) => {
        if (!show(it)) return "";
        const key = `w${w}-${i}`;
        const tag = it.type === "pp" ? '<span class="tag pp">Papers</span>' : it.type === "review" ? '<span class="tag">Review</span>'
                  : `<span class="tag ${it.subjectKey}">${shortSubject(it.subjectKey)}</span>`;
        return `<li><label class="check"><input type="checkbox" data-done="${key}" ${state.done[key] ? "checked" : ""} aria-label="Done">
                <span class="${state.done[key] ? "done" : ""}">${tag}${escapeHtml(it.text)}${it.note ? ` <span class="muted">· ${escapeHtml(it.note)}</span>` : ""} <span class="muted">(${it.hours} h)</span></span></label></li>`;
      }).join("")}</ul></div>`;
  }).join("");
}

function renderUnitPicker() {
  const chosen = state.form.units || [];
  $("unit-picker").innerHTML = Object.values(board().subjects).map(s =>
    `<div class="unit-group"><strong>${escapeHtml(s.name)}</strong>` + s.units.map(u =>
      `<div class="unit-row"><label class="check"><input type="checkbox" value="${u.code}" ${chosen.includes(u.code) ? "checked" : ""}> ${u.code}</label>
       <input type="date" data-unit="${u.code}" value="${state.examDates[u.code] || ""}" aria-label="${u.code} exam date"></div>`
    ).join("") + "</div>").join("");
}

function initPlan() {
  $("start-date").value = state.form.start || todayStr();
  $("exam-date").value = state.form.exam || "";
  $("hours").value = state.form.hours || 10;
  $("make-plan").addEventListener("click", () => makePlan(false));
  $("print-plan").addEventListener("click", () => window.print());
  $("plan").addEventListener("click", (e) => { if (e.target.id === "rebuild") makePlan(true); });
  $("plan").addEventListener("change", (e) => {
    const key = e.target.dataset.done;
    if (!key) return;
    state.done[key] = e.target.checked;
    save();
    renderPlan();
  });
}
