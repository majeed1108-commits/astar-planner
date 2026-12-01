/* =======================================================================
   INSIGHTS: predicted grades with confidence, unit and topic breakdowns,
   grade-boundary comparisons, trends, activity and statistics.
   ======================================================================= */
let insightsUnit = null;

function predictionCard(s) {
  const a2Gap = 90 - s.a2, overallGap = 80 - s.overall;
  const advice = s.noEvidence ? "" : s.grade === "A*" ? "On course for A*. Keep the A2 papers at 90%+." :
    overallGap > 0 ? `About ${Math.ceil(overallGap)} more UMS points on average for an A, and an A2 average of 90% for A*.` :
    `An A is predicted. Raise the A2 average (units 4-6) by about ${Math.ceil(a2Gap)} points for A*.`;
  const rows = s.units.map(u => `<div class="pred-row">
      <span class="pred-code">${u.code}<span class="muted">${u.estimated ? "estimate" : isA2(u.code) ? "A2" : "AS"}${umsWeight(u.code) === 1 ? " · ½" : ""}</span></span>
      ${rangeBar(u, { a2: isA2(u.code) })}
      <span class="pred-val">${Math.round(u.pred)}%</span></div>`).join("");
  return `<div class="card">
    <div class="card-head"><div><p class="eyebrow">${escapeHtml(s.name)} · predicted grade</p>
      <div class="grade-row">${gradeBadge(s.noEvidence ? "–" : s.grade)}<span>${s.noEvidence ? "No evidence yet" : `${Math.round(s.overall)}% UMS overall · A2 ${Math.round(s.a2)}%`}</span></div></div>${confChip(s.label)}</div>
    <p class="muted">${s.noEvidence ? "Answer questions or log a paper in this subject and a prediction appears here. " : ""}${s.noEvidence ? "" : s.gradeLow === s.gradeHigh ? `Likely grade ${s.grade}.` : `Likely between ${s.gradeLow} and ${s.gradeHigh}.`} ${advice}</p>
    ${s.noEvidence ? "" : `<div class="pred">${rangeScale()}${rows}</div>
    <div class="legend"><span><i class="sw band"></i>Likely range</span><span><i class="sw dotk"></i>Prediction</span><span><i class="sw line-a"></i>A and A* lines</span></div>`}
    ${s.noEvidence ? "" : tableView(["Unit", "Predicted UMS", "Range", "Confidence", "Papers", "Evidence on"],
      s.units.map(u => [u.code, Math.round(u.pred) + "%", u.official ? "official" : `${Math.round(u.low)}-${Math.round(u.high)}%${u.estimated ? " (no evidence yet)" : ""}`, u.label, u.papers, pct(u.coverage) + "% of points"]))}
  </div>`;
}

function topicBreakdown() {
  const units = allUnits();
  if (!insightsUnit) insightsUnit = upcomingExams()[0]?.code || units[0].code;
  const u = unitPrediction(insightsUnit);
  const rows = u.topics.slice().sort((a, b) => a.m - b.m).map(t => {
    const known = t.coverage > 0 || t.paper.pct !== null;
    return `<div class="hrow">
      <span class="hlabel" title="${escapeHtml(t.topic.title)}">${escapeHtml(t.topic.title)}</span>
      <div class="hbar" data-tip="<b>${escapeHtml(t.topic.title)}</b><br>Mastery ${pct(t.m)}%<br>Evidence on ${pct(t.coverage)}% of points${t.paper.pct !== null ? `<br>Papers: ${pct(t.paper.pct)}% of ${t.paper.of} marks` : ""}">
        <span class="${masteryClass(t.m, known)}" style="width:${Math.max(1, pct(t.m))}%"></span></div>
      <span class="hval">${known ? pct(t.m) + "%" : "–"}</span></div>`;
  }).join("");
  return `<div class="card">
    <div class="card-head"><h3>Topic breakdown</h3>
      <div><label for="ins-unit" class="sr-only">Unit</label><select id="ins-unit">${units.map(x => `<option value="${x.code}" ${x.code === insightsUnit ? "selected" : ""}>${x.code} · ${escapeHtml(x.subject)}</option>`).join("")}</select></div></div>
    <p class="muted">${escapeHtml(u.unit.title)}. Weakest first. Mastery blends your answers with topic marks from past papers.</p>
    ${masteryLegend()}<div class="hchart topics">${rows}</div>
    ${tableView(["Topic", "Mastery", "Evidence on", "Paper marks"], u.topics.map(t => [escapeHtml(t.topic.title), pct(t.m) + "%", pct(t.coverage) + "%", t.paper.pct !== null ? `${pct(t.paper.pct)}% of ${t.paper.of}` : "–"]))}
  </div>`;
}

function paperTrend() {
  if (!state.papers.length) return `<div class="card"><h3>Past paper trend</h3><p class="muted">Log papers in Practice → Past papers to see your UMS trend against the A and A* lines.</p></div>`;
  const papers = state.papers.map(p => ({ ...p, ums: paperUms(p) })).sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  const units = [...new Set(papers.map(p => p.unit))].slice(0, 6);
  const series = units.map((u, si) => ({ name: u, cls: "s" + (si + 1),
    points: papers.map((p, i) => p.unit === u ? { i, y: p.ums, tip: `<b>${u} · ${escapeHtml(p.session)}</b><br>${p.score}/${p.max} raw · ${Math.round(p.ums)}% UMS (${gradeOf(p.ums)})` } : null).filter(Boolean) }));
  const boundaryRows = papers.filter(p => p.aBoundary).map(p => [p.unit, escapeHtml(p.session), `${p.score}/${p.max}`, p.aBoundary,
    `${p.score - p.aBoundary >= 0 ? "+" : ""}${p.score - p.aBoundary} marks`]);
  return `<div class="card"><h3>Past paper trend</h3><p class="muted">Each paper converted to UMS, in the order you sat them.</p>
    ${seriesLegend(series)}${lineChart(series, { targets: [{ y: 80, label: "A 80" }, { y: 90, label: "A* 90" }], xLabels: papers.map(p => p.date ? niceDate(p.date) : ""), aria: "Past paper UMS over time" })}
    ${tableView(["Date", "Unit", "Session", "Raw", "UMS", "Grade"], papers.map(p => [p.date ? niceDate(p.date) : "–", p.unit, escapeHtml(p.session), `${p.score}/${p.max}`, Math.round(p.ums) + "%", gradeOf(p.ums)]))}
    ${boundaryRows.length ? `<h4>Against the grade boundary</h4><div class="table-scroll"><table class="plain"><thead><tr><th>Unit</th><th>Session</th><th>Raw</th><th>A boundary</th><th>Distance</th></tr></thead><tbody>${boundaryRows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
      : `<p class="muted">Add the A boundary when you log a paper to compare against it here.</p>`}
  </div>`;
}

function readinessTrend() {
  const log = Object.entries(state.readinessLog).sort(([a], [b]) => a.localeCompare(b)).slice(-90);
  if (log.length < 2) return "";
  const keys = Object.keys(board().subjects);
  const series = keys.map((k, i) => ({ name: board().subjects[k].name, cls: "s" + (i + 1), points: log.map(([d, v]) => ({ y: v[k], tip: `<b>${niceDate(d)}</b><br>${board().subjects[k].name}: ${v[k]}` })) }));
  return `<div class="card"><h3>Readiness over time</h3>${seriesLegend(series)}${lineChart(series, { xLabels: log.map(([d]) => niceDate(d)), aria: "A* readiness by subject over time" })}
    ${tableView(["Date", ...series.map(s => s.name)], log.map(([d, v]) => [niceDate(d), ...keys.map(k => v[k])]))}</div>`;
}

function heatmap() {
  const weeks = 18, start = addDays(weekStart(), -7 * (weeks - 1));
  const bucket = (q) => q === 0 ? 0 : q < 5 ? 1 : q < 10 ? 2 : q < 20 ? 3 : 4;
  let cells = "";
  for (let w = 0; w < weeks; w++) for (let d = 0; d < 7; d++) {
    const day = addDays(start, w * 7 + d);
    if (day > todayStr()) { cells += `<i class="empty"></i>`; continue; }
    const a = state.activity[day] || { questions: 0, lessons: 0, papers: 0, marks: 0, max: 0 };
    cells += `<i class="h${bucket(a.questions)}" data-tip="<b>${niceDate(day)}</b><br>${a.questions} questions${a.lessons ? `, ${a.lessons} lessons` : ""}${a.papers ? `, ${a.papers} papers` : ""}${a.max ? `<br>${Math.round(a.marks / a.max * 100)}% of marks` : ""}"></i>`;
  }
  return `<div class="card"><h3>Daily activity</h3><p class="muted">Questions answered per day over 18 weeks. Each column is a week, Monday at the top.</p>
    <div class="heat" style="grid-template-columns:repeat(${weeks},minmax(0,1fr))" role="img" aria-label="Activity heatmap">${cells}</div>
    <div class="legend scale"><span>Less</span>${[0, 1, 2, 3, 4].map(b => `<i class="h${b}"></i>`).join("")}<span>More</span></div></div>`;
}

function accuracyChart() {
  const cols = [];
  for (let i = 7; i >= 0; i--) {
    const from = addDays(weekStart(), -7 * i), t = sumActivity(from, addDays(from, 6));
    const p = t.max ? Math.round(t.marks / t.max * 100) : null;
    cols.push({ label: niceDate(from), value: p || 0, display: p === null ? "–" : p + "%", current: i === 0, tip: `<b>Week of ${niceDate(from)}</b><br>${t.questions} questions${p !== null ? `<br>${p}% of marks` : ""}` });
  }
  return `<div class="card"><h3>Accuracy per week</h3><p class="muted">Share of marks you earned in lessons and quizzes.</p>${columnChart(cols, 100)}</div>`;
}

function renderInsights() {
  const all = sumActivity("0000-00-00"), month = sumActivity(addDays(todayStr(), -29)), prevMonth = sumActivity(addDays(todayStr(), -59), addDays(todayStr(), -30));
  const acc = (t) => t.max ? Math.round(t.marks / t.max * 100) : null;
  const pts = allPoints(), withEvidence = pts.filter(p => state.history[p.id]?.length).length;
  const mastered = pts.filter(p => { const m = pointMastery(p.id); return m.known && m.m >= ENGINE.masteredAt; }).length;
  $("insights").innerHTML = `
    <div class="stats">
      ${statTile(`<span data-count="${readiness()}">${readiness()}</span>`, "A* readiness", "out of 100", readinessChange())}
      ${statTile(`${withEvidence}<small>/${pts.length}</small>`, "Points with evidence", `${mastered} mastered`)}
      ${statTile(all.questions, "Questions answered", `${month.questions} in 30 days`)}
      ${statTile(acc(month) === null ? "–" : acc(month) + "%", "Accuracy, 30 days", "", acc(month) !== null && acc(prevMonth) !== null ? acc(month) - acc(prevMonth) : null)}
      ${statTile(state.papers.length, "Papers logged", state.papers.length ? `average ${Math.round(mean(state.papers.map(paperUms)))}% UMS` : "")}
      ${statTile(currentStreak(), "Day streak", `best ${bestStreak()}`)}
    </div>
    <div class="grid-2">${Object.keys(board().subjects).map(k => predictionCard(subjectPrediction(k))).join("")}</div>
    <div class="card how"><details><summary><strong>How predictions work</strong></summary>
      <ul class="tidy">
        <li>Each point's mastery comes from your marked answers (recent ones count most). Your 1-4 self-rating counts as only half an answer.</li>
        <li>Mastery fades if a review is overdue, so you see what you'd score today.</li>
        <li>A unit's prediction is 65% your recent past papers (converted to UMS) and 35% mastery. With no papers it's mastery alone, with low confidence.</li>
        <li>Confidence depends on how much of the unit you've shown evidence on, how many papers you've logged, and how many answers.</li>
        <li>Subject grade follows IAL rules: units 3 and 6 count half; A* needs an A overall and 90% average UMS across units 4, 5 and 6.</li>
        <li>Official results you enter replace the prediction for that unit.</li>
      </ul></details></div>
    ${learnedCard()}
    ${topicBreakdown()}
    ${paperTrend()}
    ${readinessTrend()}
    <div class="grid-2">${accuracyChart()}${heatmap()}</div>`;
  animateCounts($("insights"));
}

function initInsights() {
  $("insights").addEventListener("click", (e) => {
    if (!e.target.closest("[data-reset-adapt]")) return;
    if (!confirm("Reset what the coach has learned about how you study? Your answers, marks and progress are kept.")) return;
    resetAdapt(); renderInsights(); toast("The coach will start learning about you again.");
  });
  $("insights").addEventListener("change", (e) => {
    if (e.target.id === "ins-unit") { insightsUnit = e.target.value; renderInsights(); $("ins-unit")?.focus(); }
  });
}
