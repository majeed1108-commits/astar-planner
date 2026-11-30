/* =======================================================================
   TODAY: your streak, goals, exam countdown and what to study now.
   The list is re-ranked every time you open it (see pointPriority in core.js).
   ======================================================================= */
function ringHtml(value, goal, label) {
  const pct = clamp(goal ? value / goal : 0, 0, 1), r = 30, c = 2 * Math.PI * r;
  return `<div class="ring" role="img" aria-label="${label}: ${value} of ${goal}">
    <svg viewBox="0 0 72 72" width="72" height="72">
      <circle cx="36" cy="36" r="${r}" class="ring-track"/>
      <circle cx="36" cy="36" r="${r}" class="ring-fill" stroke-dasharray="${c * pct} ${c}" transform="rotate(-90 36 36)"/>
    </svg>
    <div class="ring-text"><strong>${value}</strong><span>/ ${goal}</span></div>
    <p>${label}</p></div>`;
}

function upcomingExams() {
  const codes = activeUnitCodes();
  return codes.map(code => ({ code, date: unitExamDate(code) }))
    .filter(e => e.date && daysBetween(todayStr(), e.date) >= 0)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function renderToday() {
  const today = state.activity[todayStr()] || { questions: 0 };
  const week = sumActivity(weekStart());
  const streak = currentStreak();
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const goalMet = today.questions >= state.goals.daily;

  const exams = upcomingExams();
  const examHtml = exams.length
    ? `<div class="countdown">${exams.slice(0, 4).map(e => {
        const left = daysBetween(todayStr(), e.date);
        return `<div><strong>${left}</strong><span>days to ${escapeHtml(e.code)}</span></div>`;
      }).join("")}</div>`
    : `<p class="muted">Add your exam dates in the Plan tab to get a countdown and smarter priorities.</p>`;

  const focus = rankedPoints().slice(0, 6);
  const dueCount = allPoints().filter(p => isDue(p.id)).length;
  const focusHtml = focus.map(p => {
    const why = priorityReason(p);
    return `<li><div><span class="pill ${why.cls}">${why.tag}</span> <span class="muted">${shortSubject(p.subjectKey)} · ${escapeHtml(p.unit.code)}</span><br>${escapeHtml(p.text)}</div>
      <div class="actions">${LESSONS[p.id] ? `<button class="chip-btn" data-learn="${p.id}">Learn</button><button class="chip-btn" data-quiz-point="${p.topic.id}">Quiz</button>` : ""}</div></li>`;
  }).join("");

  // This week's part of your plan, if you've made one.
  let planHtml = "";
  if (state.plan) {
    const w = state.plan.weeks.findIndex(wk => wk.start <= todayStr() && todayStr() < addDays(wk.start, 7));
    if (w >= 0) {
      const wk = state.plan.weeks[w];
      const done = wk.items.filter((_, i) => state.done[`w${w}-${i}`]).length;
      planHtml = `<div class="card"><h2>This week's plan <span class="muted">${done}/${wk.items.length} done</span></h2>
        <ul class="list">${wk.items.map((it, i) => `<li class="${state.done[`w${w}-${i}`] ? "done" : ""}"><span>${escapeHtml(it.text)}</span><span class="muted">${it.hours} h</span></li>`).join("")}</ul>
        <button class="btn ghost" data-goto="plan">Open plan</button></div>`;
    }
  }

  $("today").innerHTML = `
    <div class="card hero">
      <div><p class="eyebrow">${greet}</p>
        <h2>${goalMet ? "Daily goal done. Keep the streak going tomorrow." : `${Math.max(0, state.goals.daily - today.questions)} questions to hit today's goal`}</h2>
        <p class="muted">${dueCount} point${dueCount === 1 ? "" : "s"} due for review · ${week.questions} questions this week</p>
        <button class="btn primary big" id="today-quiz">Start smart quiz</button></div>
      <div class="rings">
        ${ringHtml(today.questions, state.goals.daily, "Questions today")}
        <div class="ring streak"><div class="flame" aria-hidden="true">${ICONS.flame}</div><div class="ring-text"><strong>${streak}</strong><span>day${streak === 1 ? "" : "s"}</span></div><p>Streak</p></div>
        ${ringHtml(week.papers, state.goals.weeklyPapers, "Papers this week")}
      </div>
    </div>
    <div class="card"><h2>Exam countdown</h2>${examHtml}</div>
    <div class="card"><h2>Study next</h2>
      <p class="muted">Ranked by weakness, reviews due, marks lost in papers, and how close each exam is.</p>
      <ul class="list focus">${focusHtml}</ul></div>
    ${planHtml}`;
}

function renderTodayIfVisible() { if (!$("tab-today").classList.contains("hidden")) renderToday(); }

function initToday() {
  $("today").addEventListener("click", (e) => {
    const d = e.target.dataset;
    if (e.target.id === "today-quiz") return startQuiz({ length: 10 });
    if (d.learn) return openLesson(d.learn);
    if (d.quizPoint) return startQuiz({ topicId: d.quizPoint, length: 5 });
    if (d.goto) return showTab(d.goto);
  });
}
