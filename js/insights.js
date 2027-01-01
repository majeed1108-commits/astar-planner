/* =======================================================================
   INSIGHTS: predicted grades with confidence, unit and topic breakdowns,
   grade-boundary comparisons, trends, activity and statistics.
   ======================================================================= */
let insightsUnit = null;
let insightsTopic = null;                              // topic opened in the breakdown
const insightsFilter = { subject: "all", days: 90 };  // dashboard filters (not saved)
const insSubjects = () => insightsFilter.subject === "all" ? Object.keys(board().subjects) : [insightsFilter.subject];
const insSince = () => insightsFilter.days ? addDays(todayStr(), -(insightsFilter.days - 1)) : "0000-00-00";
const periodText = () => insightsFilter.days ? `last ${insightsFilter.days} days` : "all time";

function gradeChanceBar(ch) {
  const order = ["A*", "A", "B", "C", "D", "E", "U"], shown = order.filter(g => ch[g] >= 0.005);
  const label = (g) => g === "A*" ? "astar" : g.toLowerCase();
  return `<div class="chance-bar" role="img" aria-label="${shown.map(g => `${g} ${pct(ch[g])}%`).join(", ")}">${shown.map(g =>
    `<span class="ch-${label(g)}" style="width:${ch[g] * 100}%" data-tip="<b>${g}</b><br>${pct(ch[g])}% of simulated results">${ch[g] >= 0.08 ? `${g} ${pct(ch[g])}%` : ""}</span>`).join("")}</div>`;
}
// How many of a unit's lessons are finished, so a predicted mark isn't read as progress.
function unitLessonCount(code) {
  const ids = unitPoints(code).filter(p => LESSONS[p.id]).map(p => p.id);
  return `${ids.filter(lessonResult).length} of ${ids.length} lessons done.`;
}
function marksAwayHtml(away) {
  return `${away.length ? `<div class="away"><h4>Marks away</h4><ul class="list">${away.map(x => `<li><div class="grow-1"><strong>${x.code}: ${x.thin ? `too soon to say` : x.away ? `${plural(x.away, "mark")} from ${x.target === "A*" ? "A*" : "an A"}` : `at ${x.target === "A*" ? "A*" : "an A"}`}</strong> <span class="muted">${x.thin ? `only ${plural(x.seen, "real exam mark")} so far, and ${x.need} of ${x.max} are needed for ${x.target === "A*" ? "A*" : "an A"}. Sit ${plural(Math.ceil(x.max / 2) - x.seen, "more mark")} to see how far off you are.` : `about ${x.have} of ${x.max} now, ${x.need} needed on a typical paper (grade ${gradeOf(x.avg)} now)`}</span>
      ${x.topics.length ? `<br><span class="muted">Lost in: ${x.topics.map(t => escapeHtml(t.title) + (t.n >= 1 ? ` (${Math.round(t.n)})` : "")).join(", ")}</span>` : ""}</div></li>`).join("")}</ul>
      <p class="muted small">From Pearson's own boundaries. Pearson sets an A* boundary for A2 units only, so AS units aim for an A.</p></div>` : ""}`;
}
function predictionCard(s) {
  // No subject grade until half its units have real exam marks (gradeHidden in habit.js); a unit's own marks show from the first one.
  if (subjectEarly(s.subjectKey)) return `<div class="card"><p class="eyebrow">${escapeHtml(s.name)} · predicted grade</p>
    <div class="grade-row"><span class="grade grade-none" aria-hidden="true">?</span><span>Not yet</span></div>${estimateBlock(s.subjectKey)}${marksAwayHtml(marksAway(s.subjectKey))}</div>`;
  const away = marksAway(s.subjectKey);
  const a2Gap = 90 - s.a2, overallGap = 80 - s.overall, rule = board().subjects[s.subjectKey].aStar;
  const advice = s.noEvidence ? "" : s.grade === "A*" ? "On course for A*. Keep the A2 papers at 90%+." :
    overallGap > 0 ? `About ${Math.ceil(overallGap)} more UMS points on average for an A, and an A2 average of 90% for A*.` :
    s.a2 == null ? `An A is predicted. A* needs ${rule}, and none of the units here are A2 units yet.` :
    `An A is predicted. For A* you need ${rule}: about ${Math.ceil(a2Gap)} more UMS points on average there.`;
  const rows = s.units.map(u => `<div class="pred-row">
      <span class="pred-code">${u.code}<span class="muted">${u.estimated ? "estimate" : isA2(u.code) ? "A2" : "AS"}${umsWeight(u.code) < Math.max(...s.units.map(x => umsWeight(x.code))) ? " · ½" : ""}</span></span>
      ${rangeBar(u, { a2: aStarUnit(u.code) })}
      <span class="pred-val" data-tip="Predicted mark for ${u.code} (UMS), not how much is done. ${unitLessonCount(u.code)}">${Math.round(u.pred)}%</span></div>`).join("");
  let chances = "";
  if (!s.noEvidence) {
    const ch = gradeChances(s.subjectKey, s), d = predictionDrivers(s.subjectKey);
    const atLeastA = ch["A*"] + ch["A"], atLeastB = atLeastA + ch["B"];
    chances = `<div class="chances"><p class="chance-head"><strong>Chance of A*: ${pct(ch["A*"])}%</strong> <span class="muted">· A or better ${pct(atLeastA)}% · B or better ${pct(atLeastB)}%</span></p>
      ${gradeChanceBar(ch)}
      <ul class="tidy small">
        ${d.uncertain.length ? `<li><strong>Least certain:</strong> ${d.uncertain.map(u => `${u.code} (±${Math.round(u.sd * GRADE_SIM.z80)} UMS: ${escapeHtml(u.reason)})`).join("; ")}.</li>` : ""}
        ${d.lever && d.lever.gain >= 0.01 ? `<li><strong>Biggest lever:</strong> 5 more UMS points in ${d.lever.code} would raise your A* chance by about ${pct(d.lever.gain)} percentage points.</li>` : ""}
      </ul></div>`;
  }
  return `<div class="card">
    <div class="card-head"><div><p class="eyebrow">${escapeHtml(s.name)} · predicted grade</p>
      <div class="grade-row">${s.noEvidence ? `<span class="grade grade-none" aria-hidden="true">?</span>` : gradeBadge(s.grade)}<span>${s.noEvidence ? "No evidence yet" : `${Math.round(s.overall)}% UMS overall · ${aStarText(s)}`}</span></div></div>${confChip(s.label)}</div>
    <p class="muted">${s.noEvidence ? "Answer questions or log a paper in this subject and a prediction appears here. " : ""}${s.noEvidence ? "" : s.gradeLow === s.gradeHigh ? `Likely grade ${s.grade}.` : `Likely between ${s.gradeLow} and ${s.gradeHigh}.`} ${advice}</p>
    ${board().subjects[s.subjectKey].coverage ? `<p class="muted small">${escapeHtml(board().subjects[s.subjectKey].coverage)}</p>` : ""}
    ${marksAwayHtml(away)}
    ${chances}
    ${s.noEvidence ? "" : `<p class="muted small">Each unit's % is its predicted mark (UMS) from your answers so far, not how much of it you've done. Lessons you haven't reached count as 0, so it rises as you finish more. Tap a % to see lessons done.</p><div class="pred">${rangeScale()}${rows}</div>
    <div class="legend"><span><i class="sw band"></i>Likely range</span><span><i class="sw dotk"></i>Prediction</span><span><i class="sw line-a"></i>A and A* lines</span></div>`}
    ${s.noEvidence ? "" : tableView(["Unit", "Predicted UMS", "Range", "Confidence", "Papers", "Evidence on"],
      s.units.map(u => [u.code, Math.round(u.pred) + "%", u.official ? "official" : `${Math.round(u.low)}-${Math.round(u.high)}%${u.estimated ? " (no evidence yet)" : ""}`, u.label, u.papers, pct(u.coverage) + "% of points"]))}
  </div>`;
}

function unitMasteryChart() {
  const units = allUnits().filter(u => insSubjects().includes(u.subjectKey));
  const cols = units.map(u => { const p = unitPrediction(u.code);
    return { code: u.code, m: p.mastery, cov: p.coverage, pred: p.pred }; });
  return `<div class="card"><h3>Mastery by unit</h3><p class="muted">Tap a unit to see its topics and points below.</p>
    <div class="unit-cols">${cols.map(c => `<button class="unit-col ${c.code === insightsUnit ? "on" : ""}" data-ins-unit="${c.code}" aria-pressed="${c.code === insightsUnit}"
        data-tip="<b>${c.code}</b><br>Mastery ${pct(c.m)}%<br>Evidence on ${pct(c.cov)}% of points<br>Predicted ${Math.round(c.pred)}% UMS">
        <span class="unit-col-bar"><span class="${masteryClass(c.m, c.cov > 0)}" style="height:${Math.max(3, pct(c.m))}%"></span></span>
        <span class="vval">${c.cov > 0 ? pct(c.m) + "%" : "–"}</span><span class="vlabel">${c.code}</span></button>`).join("")}</div>
    ${masteryLegend()}</div>`;
}

function pointRows(topic) {
  return topic.points.map((text, i) => {
    const id = topic.id + "." + i, pm = pointMastery(id), s = state.srs[id], R = retrievability(id), h = state.history[id] || [];
    const recall = R === null ? "–" : pct(R) + "%";
    return `<li class="pt-row"><div class="grow-1"><span>${escapeHtml(LESSONS[id]?.title || text)}</span>
        <div class="mini-bar" data-tip="Mastery ${pm.known ? pct(pm.m) + "%" : "no evidence"}"><span class="${masteryClass(pm.m, pm.known)}" style="width:${Math.max(2, pct(pm.m))}%"></span></div>
        <p class="pt-meta muted">${plural(h.length, "answer")} · recall today ${recall}${s?.due ? ` · next review ${s.due <= todayStr() ? "<strong>due now</strong>" : niceDate(s.due)}` : ""}${examWeight(id) >= 1.3 ? " · examined often" : ""}</p></div>
      <span class="num-label">${pm.known ? pct(pm.m) + "%" : "–"}</span>
      ${LESSONS[id] ? `<span class="pt-actions"><button class="chip-btn" data-learn="${id}">Lesson</button><button class="chip-btn" data-quiz-points="${id}">Quiz</button></span>` : ""}</li>`;
  }).join("");
}

function topicBreakdown() {
  const units = allUnits().filter(u => insSubjects().includes(u.subjectKey));
  if (!insightsUnit || !units.some(u => u.code === insightsUnit)) insightsUnit = upcomingExams().find(e => units.some(u => u.code === e.code))?.code || units[0].code;
  const u = unitPrediction(insightsUnit);
  const rows = u.topics.slice().sort((a, b) => a.m - b.m).map(t => {
    const known = t.coverage > 0 || t.paper.pct !== null, open = insightsTopic === t.topic.id;
    return `<div class="topic-block ${open ? "open" : ""}"><button class="hrow hrow-btn" data-ins-topic="${t.topic.id}" aria-expanded="${open}">
      <span class="hlabel" title="${escapeHtml(t.topic.title)}">${escapeHtml(t.topic.title)}</span>
      <div class="hbar" data-tip="<b>${escapeHtml(t.topic.title)}</b><br>Mastery ${pct(t.m)}%<br>Evidence on ${pct(t.coverage)}% of points${t.paper.pct !== null ? `<br>Papers: ${pct(t.paper.pct)}% of ${t.paper.of} marks` : ""}">
        <span class="${masteryClass(t.m, known)}" style="width:${Math.max(1, pct(t.m))}%"></span></div>
      <span class="hval">${known ? pct(t.m) + "%" : "–"}</span></button>
      ${open ? `<ul class="list pt-list">${pointRows(t.topic)}</ul>` : ""}</div>`;
  }).join("");
  return `<div class="card" id="ins-topics">
    <div class="card-head"><h3>Topic breakdown</h3>
      <div><label for="ins-unit" class="sr-only">Unit</label><select id="ins-unit">${units.map(x => `<option value="${x.code}" ${x.code === insightsUnit ? "selected" : ""}>${x.code} · ${escapeHtml(x.subject)}</option>`).join("")}</select></div></div>
    <p class="muted">${escapeHtml(u.unit.title)}. Weakest first. Tap a topic to see every point in it, with your recall today and the next review.</p>
    ${masteryLegend()}<div class="hchart topics">${rows}</div>
    ${tableView(["Topic", "Mastery", "Evidence on", "Paper marks"], u.topics.map(t => [escapeHtml(t.topic.title), pct(t.m) + "%", pct(t.coverage) + "%", t.paper.pct !== null ? `${pct(t.paper.pct)}% of ${t.paper.of}` : "–"]))}
  </div>`;
}

function weaknessCard() {
  const subj = insightsFilter.subject === "all" ? null : insightsFilter.subject;
  const rec = recurringWeaknesses(8, subj);
  return `<div class="card" id="ins-weak"><h3>Recurring weaknesses</h3>
    <p class="muted">Found automatically from your last ${WEAK.days} days of answers and your past papers: points that stay weak across days, topics with several weak points, question types you score lower on, and topics you drop marks on in more than one paper.</p>
    ${rec.length ? weaknessList(rec) : `<p class="good-note">Nothing recurring right now. Keep answering questions and this will flag patterns as they appear.</p>`}</div>`;
}

function kindChart() {
  const subj = insightsFilter.subject === "all" ? null : insightsFilter.subject;
  const ks = kindStats(insightsFilter.days || 3650, subj);
  const rows = Object.entries(ks.by).filter(([, s]) => s.n >= 1).sort((a, b) => a[1].pct - b[1].pct);
  if (!rows.length) return `<div class="card"><h3>Accuracy by question type</h3><p class="muted">Answer some exam-style questions and this shows which types (calculations, explain, compare...) cost you the most marks.</p></div>`;
  return `<div class="card"><h3>Accuracy by question type</h3><p class="muted">Share of marks by command word, ${periodText()}. Lowest first. Overall: ${Math.round(ks.overall)}%.</p>
    <div class="hchart">${rows.map(([k, s]) => `<div class="hrow">
      <span class="hlabel">${escapeHtml(KIND_INFO[k].label)}</span>
      <div class="hbar" data-tip="<b>${escapeHtml(KIND_INFO[k].label)}</b><br>${Math.round(s.pct)}% over ${plural(s.n, "answer")}"><span class="${masteryClass(s.pct / 100)}" style="width:${Math.max(1, s.pct)}%"></span></div>
      <span class="hval">${Math.round(s.pct)}%</span></div>`).join("")}</div>
    ${tableView(["Question type", "Accuracy", "Answers"], rows.map(([k, s]) => [escapeHtml(KIND_INFO[k].label), Math.round(s.pct) + "%", s.n]))}</div>`;
}

/* ---------- Skills: what an A* answer needs, and where you are ---------- */
function skillsCard() {
  const subj = insightsFilter.subject === "all" ? null : insightsFilter.subject;
  const rows = skillStats(insightsFilter.days || 3650, subj);
  const any = rows.some(r => r.n);
  return `<div class="card"><h3>Readiness by skill</h3>
    <p class="muted">Your share of marks on each skill the exams test, ${periodText()}. The line at ${SKILL_TARGET}% is a rough guide to A*-standard answers, not an official boundary.</p>
    ${any ? rows.map(r => `<div class="skill-row">
      <span>${escapeHtml(r.label)}<br><span class="muted">${r.n ? plural(r.n, "answer") : "no answers yet"}</span></span>
      <div class="skill-track" data-tip="<b>${escapeHtml(r.label)}</b><br>${r.n ? Math.round(r.pct) + "% over " + plural(r.n, "answer") : "No evidence yet"}">${r.n ? `<span class="${masteryClass(r.pct / 100)}" style="width:${Math.max(2, r.pct)}%"></span>` : ""}<i style="left:${SKILL_TARGET}%"></i></div>
      <span class="num-label">${r.n ? Math.round(r.pct) + "%" : "–"}</span></div>`).join("")
      : `<p class="muted">Answer a mix of questions and this shows which skills are holding you back from A*.</p>`}
    ${any ? tableView(["Skill", "Accuracy", "Answers"], rows.map(r => [escapeHtml(r.label), r.n ? Math.round(r.pct) + "%" : "–", r.n])) : ""}</div>`;
}

/* ---------- Confidence and pace ---------- */
function confidenceCard() {
  const c = calibration(insightsFilter.days || 3650), pace = paceStats(insightsFilter.days || 3650), sure = confidentMistakes();
  const cell = (k) => `<div><span class="muted">When ${CONFIDENCE[k].toLowerCase()}</span><strong>${c[k].n ? Math.round(c[k].pct) + "%" : "–"}</strong><span class="muted">${plural(c[k].n, "answer")}</span></div>`;
  return `<div class="card"><h3>Confidence and pace</h3>
    <p class="muted">${escapeHtml(calibrationNote(c))}</p>
    <div class="stat-pair">${cell(3)}${cell(2)}${cell(1)}</div>
    ${sure.length ? `<p><strong>${plural(sure.length, "confident mistake")}</strong> to fix${sure.length > 4 ? ", starting with" : ""}:</p>
      <ul class="mistake-list">${sure.slice(0, 4).map(x => `<li><button class="link" data-learn="${x.id}">${escapeHtml(LESSONS[x.id].title)}</button></li>`).join("")}</ul>
      <button class="btn" data-quiz-points="${sure.slice(0, 8).map(x => x.id).join(",")}">Practise them</button>` : ""}
    <h4>Pace on written questions</h4>
    <p class="muted">${pace.n >= 3 ? `You take about <strong>${Math.round(pace.median)} seconds per mark</strong> (middle value of ${pace.n} answers). Exam pace is about ${PACE.secondsPerMark}. ${pace.median > PACE.secondsPerMark * 1.2 ? "Practise timed questions to speed up." : "You're on pace."}` : "Timing appears after a few written answers. It's measured from when the question appears to when you mark it, so it includes reading the mark scheme."}</p></div>`;
}

/* ---------- Milestones ---------- */
function milestonesCard() {
  const ms = milestones(), n = ms.filter(m => m.earned).length;
  return `<div class="card"><h3>Milestones</h3><p class="muted">${n} of ${ms.length} earned, all from real evidence.</p>
    <ul class="milestones">${ms.map(m => `<li class="${m.earned ? "earned" : ""}">${icon(m.earned ? "check" : "target", 16)}<span>${escapeHtml(m.label)}${m.date ? `<br><span class="muted">${niceDate(m.date)}</span>` : ""}</span></li>`).join("")}</ul></div>`;
}

function memoryCard() {
  const pts = allPoints().filter(p => insSubjects().includes(p.subjectKey) && state.srs[p.id]?.last);
  if (!pts.length) return `<div class="card"><h3>Memory and reviews</h3><p class="muted">Once you've answered questions, this shows how well you're likely to remember each point today and when reviews are coming up.</p></div>`;
  const R = pts.map(p => retrievability(p.id));
  const bands = [["Strong (90%+)", R.filter(r => r >= 0.9).length, "r4"], ["Fading (70-89%)", R.filter(r => r >= 0.7 && r < 0.9).length, "r3"], ["At risk (under 70%)", R.filter(r => r < 0.7).length, "r1"]];
  const cols = [];
  for (let d = 0; d < 7; d++) {
    const day = addDays(todayStr(), d);
    const n = pts.filter(p => d === 0 ? state.srs[p.id].due <= day : state.srs[p.id].due === day).length;
    const label = d === 0 ? "Today" : parseDate(day).toLocaleDateString(undefined, { weekday: "short" });
    cols.push({ label, value: n, display: n || "", current: d === 0, tip: `<b>${d === 0 ? "Due now" : niceDate(day)}</b><br>${plural(n, "review")}` });
  }
  const later = pts.filter(p => state.srs[p.id].due > addDays(todayStr(), 6)).length;
  return `<div class="card"><h3>Memory and reviews</h3>
    <p class="muted">Predicted recall today for the ${plural(pts.length, "point")} you've reviewed, from each point's memory model.</p>
    <div class="mem-bands">${bands.map(([l, n, c]) => `<div class="mem-band"><span class="dot ${c}"></span><strong>${n}</strong><span class="muted">${l}</span></div>`).join("")}</div>
    <h4>Memory boxes</h4>
    <p class="muted">Like Leitner boxes: a point moves up a box when you remember it and back down when you don't. Box 5 means it should last weeks.</p>
    ${(() => { const subj = insightsFilter.subject === "all" ? null : insightsFilter.subject, b = leitnerCounts(subj), max = Math.max(...b, 1);
      const names = ["Not started", "Box 1", "Box 2", "Box 3", "Box 4", "Box 5"], tips = ["no answers yet", "lasts under a day", "up to 3 days", "up to a week", "up to 3 weeks", "3 weeks or more"];
      return `<div class="boxes" role="img" aria-label="Points in each memory box: ${b.map((n, i) => names[i] + " " + n).join(", ")}">${b.map((n, i) => `<div data-tip="<b>${names[i]}</b><br>${plural(n, "point")}: ${tips[i]}"><b>${n}</b><span class="bar ${i ? "r" + Math.min(4, i) : "r0"}" style="height:${Math.max(2, n / max * 90)}%"></span></div>`).join("")}</div>
        <div class="box-labels" aria-hidden="true">${names.map(n => `<span>${n}</span>`).join("")}</div>`; })()}
    <h4>Reviews this week</h4>${columnChart(cols, Math.max(...cols.map(c => c.value), 1))}
    <p class="muted small">${plural(later, "more review")} after that.</p></div>`;
}

function filterBar() {
  const subj = [["all", "All"], ...Object.entries(board().subjects).map(([k, v]) => [k, `<span class="seg-long">${escapeHtml(v.name)}</span><span class="seg-short">${escapeHtml(shortSubject(k))}</span>`])];
  const days = [[30, "30 days"], [90, "90 days"], [0, "All time"]];
  return `<div class="filter-bar card">
    <div class="filter-group"><span class="filter-label" id="f-subj">Subject</span><div class="seg" role="radiogroup" aria-labelledby="f-subj">${subj.map(([k, l]) =>
      `<button role="radio" aria-checked="${insightsFilter.subject === k}" data-f-subject="${k}">${l}</button>`).join("")}</div></div>
    <div class="filter-group"><span class="filter-label" id="f-days">Period</span><div class="seg" role="radiogroup" aria-labelledby="f-days">${days.map(([k, l]) =>
      `<button role="radio" aria-checked="${insightsFilter.days === k}" data-f-days="${k}">${l}</button>`).join("")}</div></div></div>`;
}

function paperTrend() {
  if (!state.papers.length) return `<div class="card"><h3>Past paper trend</h3><p class="muted">Log papers in Practice → Results to see your UMS trend against the A and A* lines.</p></div>`;
  const papers = state.papers.map(p => ({ ...p, ums: paperUms(p) })).sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  const units = [...new Set(papers.map(p => p.unit))].slice(0, 6);
  const series = units.map((u, si) => ({ name: u, cls: "s" + (si + 1),
    points: papers.map((p, i) => p.unit === u ? { i, y: p.ums, tip: `<b>${u} · ${escapeHtml(p.session)}</b><br>${p.score}/${p.max} raw · ${Math.round(p.ums)}% UMS (${gradeOf(p.ums)})` } : null).filter(Boolean) }));
  const boundaryRows = papers.filter(p => realPaper(p) && !p.section).map(p => { const bd = p.aBoundary ? { b: [p.aStar || 0, p.aBoundary], max: p.max } : boundsFor(p.unit, p.session); if (!bd || bd.max !== p.max) return null;
    const gap = (b) => b ? `${p.score - b >= 0 ? "+" : ""}${p.score - b}` : "–";
    return [p.unit, escapeHtml(p.session) + (bd.typical ? " (typical)" : ""), `${p.score}/${p.max}`, `${bd.b[1]} (${gap(bd.b[1])})`, bd.b[0] ? `${bd.b[0]} (${gap(bd.b[0])})` : "not set for AS"]; }).filter(Boolean);
  return `<div class="card"><h3>Past paper trend</h3><p class="muted">Each paper converted to UMS, in the order you sat them.</p>
    ${seriesLegend(series)}${lineChart(series, { targets: [{ y: 80, label: "A 80" }, { y: 90, label: "A* 90" }], xLabels: papers.map(p => p.date ? niceDate(p.date) : ""), aria: "Past paper UMS over time" })}
    ${tableView(["Date", "Unit", "Session", "Raw", "UMS", "Grade"], papers.map(p => [p.date ? niceDate(p.date) : "–", p.unit, escapeHtml(p.session), `${p.score}/${p.max}`, Math.round(p.ums) + "%", gradeOf(p.ums)]))}
    ${boundaryRows.length ? `<h4>Against Pearson's grade boundaries</h4><div class="table-scroll"><table class="plain"><thead><tr><th>Unit</th><th>Session</th><th>Raw</th><th>A (distance)</th><th>A* (distance)</th></tr></thead><tbody>${boundaryRows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
      : ""}
  </div>`;
}

function readinessTrend() {
  const log = Object.entries(state.readinessLog).filter(([d]) => d >= insSince()).sort(([a], [b]) => a.localeCompare(b)).slice(-365);
  if (log.length < 2) return "";
  const keys = insSubjects();
  const series = keys.map((k, i) => ({ name: board().subjects[k].name, cls: "s" + (i + 1), points: log.map(([d, v]) => ({ y: v[k], tip: `<b>${niceDate(d)}</b><br>${board().subjects[k].name}: ${v[k]}` })) }));
  const tr = readinessTrajectory(insightsFilter.subject === "all" ? null : insightsFilter.subject);
  const trText = tr ? `<p><strong>Trajectory:</strong> ${tr.perWeek >= 0 ? "+" : ""}${round(tr.perWeek)} readiness points a week over the last six weeks.${tr.projected !== null ? ` If that pace continues, about <strong>${tr.projected}</strong> by your last exam (${niceDate(tr.examDate)}).` : ""} <span class="muted">A straight-line projection, not a promise: revision usually speeds up near exams, and readiness can't go above 100.</span></p>` : `<p class="muted">A trajectory appears after two weeks of readings.</p>`;
  return `<div class="card"><h3>Readiness over time</h3><p class="muted">${periodText()[0].toUpperCase() + periodText().slice(1)}.</p>${trText}${seriesLegend(series)}${lineChart(series, { xLabels: log.map(([d]) => niceDate(d)), aria: "A* readiness by subject over time" })}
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
  const weeks = insightsFilter.days === 30 ? 5 : insightsFilter.days === 90 ? 13 : 26, cols = [];
  for (let i = weeks - 1; i >= 0; i--) {
    const from = addDays(weekStart(), -7 * i), to = addDays(from, 6);
    let marks = 0, max = 0, qs = 0;
    Object.entries(state.activity).forEach(([d, a]) => {
      if (d < from || d > to) return;
      if (insightsFilter.subject === "all") { marks += a.marks; max += a.max; qs += a.questions; }
      else if (a[insightsFilter.subject]) { const x = a[insightsFilter.subject]; marks += x.marks; max += x.max; qs += x.questions; }
    });
    const p = max ? Math.round(marks / max * 100) : null;
    cols.push({ label: niceDate(from), value: p || 0, display: p === null ? "–" : p + "%", current: i === 0, tip: `<b>Week of ${niceDate(from)}</b><br>${qs} questions${p !== null ? `<br>${p}% of marks` : ""}` });
  }
  return `<div class="card"><h3>Accuracy per week</h3><p class="muted">Share of marks you earned in lessons and quizzes${insightsFilter.subject === "all" ? "" : ` in ${escapeHtml(board().subjects[insightsFilter.subject].name)}`}.</p>${columnChart(cols, 100)}</div>`;
}

// Section headings mark every block as measured (what you scored) or predicted (an estimate).
function sectionHead(title, kind, note) {
  return `<div class="section-head"><h3>${title}</h3><span class="evi evi-${kind}">${kind === "predicted" ? "Predicted" : "Measured"}</span><p class="muted">${note}</p></div>`;
}
function renderInsights() {
  const since = insSince(), subs = insSubjects();
  const inSubj = (id) => subs.includes(pointInfo(id)?.subjectKey);
  let qs = 0, marks = 0, max = 0, prevMarks = 0, prevMax = 0;
  const span = insightsFilter.days || 0, prevFrom = span ? addDays(since, -span) : null;
  for (const [id, h] of Object.entries(state.history)) {
    if (!inSubj(id)) continue;
    for (const e of h) {
      if (e.d >= since) { qs++; marks += e.p; max += 100; }
      else if (prevFrom && e.d >= prevFrom) { prevMarks += e.p; prevMax += 100; }
    }
  }
  const acc = max ? Math.round(marks / max * 100) : null, prevAcc = prevMax ? Math.round(prevMarks / prevMax * 100) : null;
  const pts = allPoints().filter(p => subs.includes(p.subjectKey)), withEvidence = pts.filter(p => state.history[p.id]?.length).length;
  const mastered = pts.filter(p => { const m = pointMastery(p.id); return m.known && m.m >= ENGINE.masteredAt; }).length;
  const papers = state.papers.filter(p => subs.includes(allUnits().find(u => u.code === p.unit)?.subjectKey) && (p.date || "") >= since);
  const ready = insightsFilter.subject === "all" ? readiness() : readiness(insightsFilter.subject);
  $("insights").innerHTML = `
    ${filterBar()}
    ${sectionHead("Where you stand", "measured", "Counted directly from your answers and papers.")}
    <div class="stats">
      ${statTile(`<span data-count="${ready}">${ready}</span>`, "A* readiness", "out of 100", insightsFilter.subject === "all" ? readinessChange() : null)}
      ${statTile(`${withEvidence}<small>/${pts.length}</small>`, "Points with evidence", `${mastered} mastered`)}
      ${statTile(qs, "Answers", periodText())}
      ${statTile(acc === null ? "–" : acc + "%", "Accuracy", periodText(), acc !== null && prevAcc !== null ? acc - prevAcc : null)}
      ${statTile(papers.length, "Papers logged", papers.length ? `average ${Math.round(mean(papers.map(paperUms)))}% UMS` : periodText())}
      ${(w => statTile(w.of ? `${w.n}<small>/${w.of}</small>` : "–", "Weeks on target", `${weekDays()} study days a week`))(weeksOnTarget())}
    </div>
    ${studyLogCard(subs, since)}
    ${sectionHead("Predicted grades", "predicted", "Estimates with a likely range. They get more certain as you add evidence, and are never a promise.")}
    <div class="grid-2 predicted-zone">${subs.map(k => predictionCard(subjectPrediction(k))).join("")}</div>
    <div class="card how"><details><summary><strong>How predictions work</strong></summary>
      <ul class="tidy">
        <li>Each point's mastery comes from your marked answers (recent ones count most). Your 1-4 self-rating counts as only half an answer.</li>
        <li>Mastery fades as your predicted recall of a point drops below 90%, so you see what you'd score today.</li>
        <li>A unit's prediction is 65% your recent past papers (converted to UMS) and 35% mastery. A short section counts for less than a full paper, and a mock made by the app counts half. With no real paper or section in a subject, no grade is shown at all.</li>
        <li>Confidence depends on how much of the unit you've shown evidence on, how many papers you've logged, and how many answers.</li>
        <li>Grade chances come from 2,000 simulated exam seasons: each unit's score varies within its likely range, partly together and partly on its own, and the IAL rules are applied to each one.</li>
        <li>Subject grade follows IAL rules. Biology and Chemistry: units 3 and 6 count half, and A* needs an A overall plus 90% average UMS across units 4, 5 and 6. Mathematics: all six units count equally, and A* needs an A overall (480 of 600 UMS) plus 180 of the 200 UMS across P3 and P4. Physics follows the Biology and Chemistry rule. Further Mathematics: all units count equally, and A* needs an A overall plus 270 of the 300 UMS across your best three A2 units (FP2, FP3, M2, M3, S2, S3).</li>
        <li>Official results you enter replace the prediction for that unit.</li>
      </ul></details></div>
    ${sectionHead("Strengths and weaknesses", "measured", "From your marked answers, recent ones counting most.")}
    ${causeCard()}
    ${weaknessCard()}
    ${unitMasteryChart()}
    ${topicBreakdown()}
    <div class="grid-2">${skillsCard()}${confidenceCard()}</div>
    <div class="grid-2">${kindChart()}${memoryCard()}</div>
    ${learnedCard()}
    ${sectionHead("Trends over time", "measured", "How your results have moved. A projection, where shown, is labelled as one.")}
    ${paperTrend()}
    ${readinessTrend()}
    <div class="grid-2">${accuracyChart()}${heatmap()}</div>
    ${sectionHead("Habit and milestones", "measured", "Earned only from real evidence.")}
    ${outcomeCard(subs)}
    ${beforeAfterCard()}
    ${habitCard()}
    ${milestonesCard()}`;
  animateCounts($("insights"));
}

function initInsights() {
  $("insights").addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.resetAdapt !== undefined) {
      if (!confirm("Reset what the coach has learned about how you study? Your answers, marks and progress are kept.")) return;
      resetAdapt(); renderInsights(); toast("The coach will start learning about you again.");
    }
    else if (t.dataset.logMore !== undefined) { logDaysShown += 7; renderInsights(); }
    else if (t.dataset.fSubject) { insightsFilter.subject = t.dataset.fSubject; renderInsights(); $("insights").querySelector(`[data-f-subject="${t.dataset.fSubject}"]`)?.focus(); }
    else if (t.dataset.fDays !== undefined) { insightsFilter.days = Number(t.dataset.fDays); renderInsights(); $("insights").querySelector(`[data-f-days="${t.dataset.fDays}"]`)?.focus(); }
    else if (t.dataset.insUnit) { insightsUnit = t.dataset.insUnit; insightsTopic = null; renderInsights(); $("ins-topics")?.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" }); }
    else if (t.dataset.insTopic) { insightsTopic = insightsTopic === t.dataset.insTopic ? null : t.dataset.insTopic; renderInsights(); $("insights").querySelector(`[data-ins-topic="${t.dataset.insTopic}"]`)?.focus({ preventScroll: true }); }
    else if (t.dataset.learn) openLesson(t.dataset.learn);
    else if (t.dataset.quizPoints) startQuiz({ mode: "smart", pointIds: t.dataset.quizPoints.split(","), length: 3 });
    else if (t.dataset.fix) startWeaknessQuiz(t.dataset.fix);
  });
  $("insights").addEventListener("change", (e) => {
    if (e.target.id === "ins-unit") { insightsUnit = e.target.value; insightsTopic = null; renderInsights(); $("ins-unit")?.focus(); }
  });
}
