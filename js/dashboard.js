/* =======================================================================
   PROGRESS DASHBOARD: statistics and graphs, all drawn in plain HTML/SVG
   (no chart library, so it works offline). Hover or tap any bar, square or
   point to see its numbers.
   ======================================================================= */

function statTile(value, label, sub = "") {
  return `<div class="stat"><strong>${value}</strong><span>${label}</span>${sub ? `<em>${sub}</em>` : ""}</div>`;
}

// Chart 1: how your ratings are spread across each unit.
function masteryChart() {
  const legend = `<div class="legend">${[1, 2, 3, 4, 0].map(r => `<span><i class="sw r${r}"></i>${RATING_LABEL[r]}</span>`).join("")}</div>`;
  const rows = allUnits().map(u => {
    const ids = u.topics.flatMap(t => t.points.map((_, i) => `${t.id}.${i}`));
    const counts = ratingCounts(ids);
    const segs = [1, 2, 3, 4, 0].filter(r => counts[r]).map(r =>
      `<span class="r${r}" style="flex:${counts[r]}" data-tip="<b>${u.code}</b><br>${RATING_LABEL[r]}: ${counts[r]} of ${ids.length} points"></span>`).join("");
    return `<div class="hrow"><span class="hlabel">${u.code}</span><div class="hbar">${segs}</div><span class="hval">${readiness(ids.map(pointInfo))}%</span></div>`;
  }).join("");
  const table = `<details class="table-view"><summary>View as table</summary><table><tr><th>Unit</th>${[1, 2, 3, 4, 0].map(r => `<th>${RATING_LABEL[r]}</th>`).join("")}<th>Ready</th></tr>` +
    allUnits().map(u => { const ids = u.topics.flatMap(t => t.points.map((_, i) => `${t.id}.${i}`)); const c = ratingCounts(ids);
      return `<tr><td>${u.code}</td>${[1, 2, 3, 4, 0].map(r => `<td>${c[r]}</td>`).join("")}<td>${readiness(ids.map(pointInfo))}%</td></tr>`; }).join("") + "</table></details>";
  return `<div class="card"><h2>Mastery by unit</h2><p class="muted">Share of each unit's points at each rating. The % is readiness.</p>${legend}<div class="hchart">${rows}</div>${table}</div>`;
}

// Chart 2: activity heatmap for the last 18 weeks (questions answered per day).
function heatmap() {
  const weeks = 18, start = addDays(weekStart(), -7 * (weeks - 1));
  const bucket = (q) => q === 0 ? 0 : q < 5 ? 1 : q < 10 ? 2 : q < 20 ? 3 : 4;
  let cells = "";
  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < 7; d++) {
      const day = addDays(start, w * 7 + d);
      if (day > todayStr()) { cells += `<i class="empty"></i>`; continue; }
      const a = state.activity[day] || { questions: 0, lessons: 0, papers: 0, marks: 0, max: 0 };
      const tip = `<b>${niceDate(day)}</b><br>${a.questions} questions${a.lessons ? `, ${a.lessons} lessons` : ""}${a.papers ? `, ${a.papers} papers` : ""}${a.max ? `<br>${Math.round(a.marks / a.max * 100)}% of marks` : ""}`;
      cells += `<i class="h${bucket(a.questions)}" data-tip="${tip}"></i>`;
    }
  }
  return `<div class="card"><h2>Daily activity</h2><p class="muted">Questions answered per day, last 18 weeks. Each column is a week (Mon at top).</p>
    <div class="heat" style="grid-template-columns:repeat(${weeks},1fr)">${cells}</div>
    <div class="legend scale"><span>Less</span>${[0, 1, 2, 3, 4].map(b => `<i class="h${b}"></i>`).join("")}<span>More</span></div></div>`;
}

// Chart 3: your past paper percentages over time, one line per unit, with the A* line at 90%.
function paperChart() {
  if (!state.papers.length) return `<div class="card"><h2>Past paper scores</h2><p class="muted">Log papers in the Past papers tab to see your trend here.</p></div>`;
  const papers = state.papers.map((p, i) => ({ ...p, n: i + 1, pct: Math.round(p.score / p.max * 100) }));
  const units = [...new Set(papers.map(p => p.unit))];
  const shown = units.slice(0, 6);   // up to six lines stay readable; extra units are in the table
  const W = 600, H = 240, L = 36, R = 64, T = 12, B = 28;
  const x = (n) => L + (papers.length === 1 ? (W - L - R) / 2 : (n - 1) / (papers.length - 1) * (W - L - R));
  const y = (pct) => T + (100 - pct) / 100 * (H - T - B);
  let svg = [0, 25, 50, 75, 100].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${L - 6}" y="${y(v) + 4}" class="tick" text-anchor="end">${v}</text>`).join("");
  svg += `<line x1="${L}" x2="${W - R}" y1="${y(90)}" y2="${y(90)}" class="target"/><text x="${W - R + 6}" y="${y(90) + 4}" class="tick">A* 90%</text>`;
  shown.forEach((u, si) => {
    const pts = papers.filter(p => p.unit === u);
    svg += `<polyline class="line s${si + 1}" points="${pts.map(p => `${x(p.n)},${y(p.pct)}`).join(" ")}"/>`;
    svg += pts.map(p => `<circle class="dot s${si + 1}" cx="${x(p.n)}" cy="${y(p.pct)}" r="5" data-tip="<b>${u} · ${escapeHtml(escapeHtml(p.session))}</b><br>${p.score}/${p.max} (${p.pct}%)"/>`).join("");
    const lastP = pts[pts.length - 1];
    if (shown.length <= 4) svg += `<text x="${x(lastP.n) + 8}" y="${y(lastP.pct) - 8}" class="tick">${u}</text>`;
  });
  svg += `<text x="${(W - R + L) / 2}" y="${H - 6}" class="tick" text-anchor="middle">Papers, in the order you logged them</text>`;
  const legend = shown.length > 1 ? `<div class="legend">${shown.map((u, si) => `<span><i class="sw s${si + 1}"></i>${u}</span>`).join("")}</div>` : "";
  const table = `<details class="table-view"><summary>View as table</summary><table><tr><th>#</th><th>Unit</th><th>Session</th><th>Score</th></tr>` +
    papers.map(p => `<tr><td>${p.n}</td><td>${p.unit}</td><td>${escapeHtml(p.session)}</td><td>${p.pct}%</td></tr>`).join("") + "</table></details>";
  return `<div class="card"><h2>Past paper scores</h2>${legend}<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="Past paper percentages over time">${svg}</svg>${table}</div>`;
}

// Chart 4: percentage of marks gained each week (lessons and quizzes), last 8 weeks.
function weeklyChart() {
  const weeks = [];
  for (let i = 7; i >= 0; i--) {
    const from = addDays(weekStart(), -7 * i), t = sumActivity(from, addDays(from, 6));
    weeks.push({ from, ...t, pct: t.max ? Math.round(t.marks / t.max * 100) : null });
  }
  const bars = weeks.map(w => `<div class="vcol" data-tip="<b>Week of ${niceDate(w.from)}</b><br>${w.questions} questions${w.pct !== null ? `<br>${w.pct}% of marks` : ""}">
      <div class="vbar-wrap">${w.pct !== null ? `<div class="vbar" style="height:${Math.max(2, w.pct)}%"></div>` : ""}</div>
      <span class="vval">${w.pct !== null ? w.pct + "%" : "–"}</span><span class="vlabel">${niceDate(w.from)}</span></div>`).join("");
  return `<div class="card"><h2>Marks gained per week</h2><p class="muted">Percentage of marks you gave yourself in lessons and quizzes.</p><div class="vchart">${bars}</div></div>`;
}

function weakestTopics() {
  const topics = allUnits().flatMap(u => u.topics.map(t => {
    const ids = t.points.map((_, i) => `${t.id}.${i}`);
    return { t, u, ids, ready: readiness(ids.map(pointInfo)), rated: ids.filter(id => state.ratings[id]).length };
  })).filter(x => x.rated > 0).sort((a, b) => a.ready - b.ready).slice(0, 5);
  if (!topics.length) return "";
  return `<div class="card"><h2>Weakest topics</h2><ul class="list">${topics.map(x =>
    `<li><span>${escapeHtml(x.u.code)} · ${escapeHtml(x.t.title)} <span class="muted">${x.ready}% ready</span></span><button class="chip-btn" data-quiz-topic="${x.t.id}">Quiz</button></li>`).join("")}</ul></div>`;
}

function renderDashboard() {
  const pts = allPoints();
  const rated = pts.filter(p => state.ratings[p.id]).length;
  const all = sumActivity("0000-00-00"), month = sumActivity(addDays(todayStr(), -29)), week = sumActivity(addDays(todayStr(), -6));
  const paperAvg = state.papers.length ? Math.round(state.papers.reduce((s, p) => s + p.score / p.max, 0) / state.papers.length * 100) + "%" : "–";
  const subj = (key) => readiness(pts.filter(p => p.subjectKey === key));
  $("dashboard").innerHTML = `
    <div class="stats">
      ${statTile(readiness(pts) + "%", "Overall readiness", `Bio ${subj("biology")}% · Chem ${subj("chemistry")}%`)}
      ${statTile(`${rated}/${pts.length}`, "Points rated")}
      ${statTile(currentStreak(), "Day streak", `Best ${bestStreak()}`)}
      ${statTile(all.questions, "Questions answered", `${week.questions} in the last 7 days`)}
      ${statTile(month.max ? Math.round(month.marks / month.max * 100) + "%" : "–", "Marks, last 30 days")}
      ${statTile(state.papers.length, "Papers logged", `Average ${paperAvg}`)}
    </div>
    ${masteryChart()}${heatmap()}${weeklyChart()}${paperChart()}${weakestTopics()}`;
}

function initDashboard() {
  $("dashboard").addEventListener("click", (e) => {
    if (e.target.dataset.quizTopic) startQuiz({ topicId: e.target.dataset.quizTopic, length: 5 });
  });
}
