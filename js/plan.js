/* =======================================================================
   ADAPTIVE STUDY PLAN
   How it works:
   1. Each unit can have its own exam date (IAL exams are modular).
   2. The last few weeks before each unit's exam are an exam window:
      mostly timed full papers for that unit, plus fixing weak spots.
   3. Before that, topics are scheduled "earliest exam first", and within
      that, weakest first. Weak topics (low ratings, marks lost in papers)
      get more hours.
   4. Every learning week has past-paper questions, rising from 25% to 45%
      of the week as the next exam gets closer, plus a short spaced review.
   5. The plan notices when your ratings change and offers to rebuild from
      today, so it keeps adapting as you improve.
   ======================================================================= */
function ratingSignature() {
  return Object.entries(state.ratings).reduce((s, [k, v]) => s + v * (k.length + 7), 0) + state.papers.length * 1000;
}

function topicNeed(topic) {
  const scores = topic.points.map((_, i) => NEED[state.ratings[`${topic.id}.${i}`] || 0]);
  return scores.reduce((a, b) => a + b, 0) / scores.length + Math.min(flaggedInPapers(topic.id), 3) * 0.75;
}

function makePlan(fromToday = false) {
  if (fromToday) $("start-date").value = todayStr();
  const start = $("start-date").value, finalExam = $("exam-date").value;
  const hours = Number($("hours").value);
  const units = [...document.querySelectorAll("#unit-picker input[type=checkbox]:checked")].map(i => i.value);
  document.querySelectorAll("#unit-picker input[type=date]").forEach(inp => {
    if (inp.value) state.examDates[inp.dataset.unit] = inp.value; else delete state.examDates[inp.dataset.unit];
  });
  state.form = { start, exam: finalExam, hours, units };

  if (!start) return alert("Pick a start date.");
  if (!units.length) return alert("Tick at least one unit.");
  if (!(hours > 0)) return alert("Enter how many hours a week you can study.");
  const dateOf = (code) => state.examDates[code] || finalExam;
  if (units.some(u => !dateOf(u))) return alert("Give every ticked unit an exam date, or fill in the final exam date.");
  if (units.some(u => dateOf(u) <= start)) return alert("Every exam date must be after the start date.");

  const lastExam = units.map(dateOf).sort().pop();
  const totalWeeks = Math.max(1, Math.ceil(daysBetween(start, lastExam) / 7));
  const weekOf = (date) => clamp(Math.floor(daysBetween(start, date) / 7), 0, totalWeeks - 1);

  // Exam window per unit: about a quarter of its time, 1 to 4 weeks.
  const unitInfo = {};
  units.forEach(code => {
    const examWeek = weekOf(dateOf(code));
    const windowWeeks = clamp(Math.round((examWeek + 1) * 0.25), 1, 4);
    unitInfo[code] = { examWeek, windowStart: Math.max(0, examWeek - windowWeeks + 1) };
  });
  const inWindow = (w) => units.filter(u => w >= unitInfo[u].windowStart && w <= unitInfo[u].examWeek);
  const nextExamWeek = (w) => Math.min(...units.map(u => unitInfo[u].examWeek).filter(e => e >= w), totalWeeks - 1);
  // Past-paper share in learning weeks rises from 25% to 45% as the next exam gets closer.
  const ppShare = (w) => 0.25 + 0.2 * clamp(1 - (nextExamWeek(w) - w) / 8, 0, 1);
  const topicShare = (w) => inWindow(w).length ? 0.25 : 1 - ppShare(w) - 0.1;

  // Topics, with a deadline (the week their unit's exam window starts) and a weight.
  const topics = [];
  allUnits().filter(u => units.includes(u.code)).forEach(u => u.topics.forEach((topic, order) => {
    const need = topicNeed(topic);
    topics.push({ topic, unit: u.code, subjectKey: u.subjectKey, need, weight: need * topic.points.length, order,
                  deadline: unitInfo[u.code].windowStart });
  }));
  let capacity = 0;
  for (let w = 0; w < totalWeeks; w++) capacity += hours * topicShare(w);
  const totalWeight = topics.reduce((s, t) => s + t.weight, 0) || 1;
  topics.forEach(t => t.left = Math.max(0.5, Math.floor(t.weight / totalWeight * capacity * 2) / 2));
  // Earliest deadline first; then weakest first; alternate subjects on ties.
  const queue = topics.sort((a, b) => a.deadline - b.deadline || b.need - a.need || a.order - b.order);

  const weeks = [];
  for (let w = 0; w < totalWeeks; w++) {
    const items = [], window = inWindow(w);
    let room = hours * topicShare(w);
    while (room >= 0.5 && queue.length) {
      const t = queue[0], h = Math.min(t.left, round(room));
      if (h < 0.5) break;
      const late = w >= t.deadline && t.deadline > 0;
      items.push({ type: "topic", subjectKey: t.subjectKey, hours: h, topicId: t.topic.id,
                   text: `${t.unit} · ${t.topic.title}`, note: late ? "catch up: exam window has started" : "learn it, then its exam questions" });
      t.left = round(t.left - h); room -= h;
      if (t.left < 0.5) queue.shift();
    }
    if (window.length) {
      window.forEach(u => items.push({ type: "pp", hours: round(hours * 0.6 / window.length),
        text: `Full ${u} paper, timed. Mark it, read the examiner report, log it in Past papers` }));
      const weak = topics.filter(t => window.includes(t.unit)).sort((a, b) => b.need - a.need).slice(0, 2);
      weak.forEach(t => items.push({ type: "topic", subjectKey: t.subjectKey, hours: Math.max(0.5, round(hours * 0.15 / Math.max(1, weak.length))),
        topicId: t.topic.id, text: `Fix weak spot: ${t.unit} · ${t.topic.title}`, note: "redo the questions you dropped marks on" }));
    } else {
      const covered = [...new Set(weeks.flatMap(wk => wk.items).concat(items).filter(i => i.type === "topic").map(i => i.text.split(" · ")[0]))];
      items.push({ type: "pp", hours: round(hours * ppShare(w)), text: `Past-paper questions on topics done so far (${covered.join(", ")})` });
      items.push({ type: "review", hours: round(hours * 0.1), text: "Spaced review: clear the reviews due in the Today tab" });
    }
    const exams = units.filter(u => unitInfo[u].examWeek === w);
    weeks.push({ start: addDays(start, w * 7), phase: window.length ? "exam" : "learn", exams, items });
  }

  state.plan = { weeks, made: todayStr(), signature: ratingSignature(), leftover: queue.reduce((s, t) => s + t.left, 0) };
  state.done = {};
  save();
  renderPlan();
}

function renderPlan() {
  const plan = state.plan;
  if (!plan || !plan.weeks[0]?.start) { $("plan").innerHTML = ""; return; }
  const stale = plan.signature !== ratingSignature() || daysBetween(plan.made, todayStr()) >= 7;
  const notices = [];
  if (stale) notices.push(`<div class="card notice">Your ratings or papers have changed since this plan was made on ${niceDate(plan.made)}.
     <button class="btn primary" id="rebuild">Rebuild from today</button></div>`);
  if (plan.leftover > 0.5) notices.push(`<div class="card notice warn">About ${round(plan.leftover)} hours of topics didn't fit. Add hours per week or tick fewer units.</div>`);
  $("plan").innerHTML = notices.join("") + plan.weeks.map((wk, w) => {
    const current = wk.start <= todayStr() && todayStr() < addDays(wk.start, 7);
    return `<div class="card week ${wk.phase} ${current ? "current" : ""}">
      <h3>Week ${w + 1} <span class="muted">from ${niceDate(wk.start)} · ${wk.phase === "exam" ? "Exam practice" : "Learn and practise"}</span>
        ${current ? '<span class="pill due">This week</span>' : ""}${wk.exams.map(u => `<span class="pill soon">${u} exam</span>`).join("")}</h3>
      <ul>${wk.items.map((it, i) => {
        const key = `w${w}-${i}`;
        const tag = it.type === "pp" ? '<span class="tag pp">Papers</span>' : it.type === "review" ? '<span class="tag">Review</span>'
                  : `<span class="tag ${it.subjectKey}">${shortSubject(it.subjectKey)}</span>`;
        return `<li><label class="check"><input type="checkbox" data-done="${key}" ${state.done[key] ? "checked" : ""}>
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
  $("plan").addEventListener("click", (e) => { if (e.target.id === "rebuild") makePlan(true); });
  $("plan").addEventListener("change", (e) => {
    const key = e.target.dataset.done;
    if (!key) return;
    state.done[key] = e.target.checked;
    save();
    renderPlan();
  });
}
