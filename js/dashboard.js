/* =======================================================================
   DASHBOARD (v7, Insights > Progress): the next thing to do, then where you stand.
   Every number comes from locked answers and real papers. Anything without enough
   behind it says so, and says what would change that.
   ======================================================================= */
let dashUnit = null;
const dashSubject = () => scope() || (focusActive() ? focusSubjects()[0] : Object.keys(board().subjects).find(k => coveredIds(k).length) || Object.keys(board().subjects)[0]);
function nextActionCard() {
  const a = nextAction();
  if (!a) return `<div class="card next-card"><p class="eyebrow">Next</p><h3>Today's list is done</h3><p class="muted">Rest is part of it. The next review brings itself back.</p></div>`;
  return `<div class="card next-card"><p class="eyebrow">Do this next</p><h3>${escapeHtml(a.label)}</h3><p>${escapeHtml(a.why)}</p><button type="button" class="btn primary" data-today="${a.k}" ${a.key ? `data-today-key="${a.key}"` : ""} ${a.s ? `data-today-subject="${a.s}"` : ""}>Start</button></div>`;
}
function indicatorHtml(x) {
  const r = x.range;
  return `<div class="ind"><div class="ind-head"><strong>${x.name}</strong><span class="${x.ready ? "ind-val" : "muted"}">${x.ready ? `${pct(x.value)}${x.key === "overall" ? "<small>/100</small>" : "%"}` : "Not enough evidence"}</span></div>
    ${x.ready ? `<div class="ind-bar" role="img" aria-label="${x.name}: ${pct(x.value)} percent${r ? `, likely between ${pct(r[0])} and ${pct(r[1])}` : ""}">${r ? `<i class="ind-range" style="left:${pct(r[0])}%;width:${Math.max(1, pct(r[1]) - pct(r[0]))}%"></i>` : `<i class="ind-fill" style="width:${pct(x.value)}%"></i>`}${r ? `<i class="ind-dot" style="left:${pct(x.value)}%"></i>` : ""}</div><p class="small">${x.show}</p>` : ""}
    <p class="muted small">${x.evidence} ${x.doubt}</p><p class="small"><strong>${x.ready ? "To raise it:" : "What's needed:"}</strong> ${x.change}</p></div>`;
}
// Topics down the side, one square per point, darker for a higher level.
function levelMap(subjectKey) {
  const units = board().subjects[subjectKey].units.filter(u => sittingUnits().includes(u.code)); if (!units.length) return "";
  const u = units.find(x => x.code === dashUnit) || units.find(x => x.topics.some(t => t.points.some((_, i) => masteryLevel(`${t.id}.${i}`).level !== null))) || units[0];
  return `<div class="card"><div class="card-head"><h3>Level on every point</h3><div><label class="sr-only" for="dash-unit">Unit</label><select id="dash-unit">${units.map(x => `<option value="${x.code}" ${x === u ? "selected" : ""}>${x.code}: ${escapeHtml(x.title)}</option>`).join("")}</select></div></div>
    <p class="muted small">Tap a square to open its lesson. Levels come only from new questions, right without help, on different days.</p>
    <div class="lvmap">${u.topics.map(t => `<div class="lvrow"><span class="lvname">${escapeHtml(t.title)}</span><span class="lvcells">${t.points.map((txt, i) => { const id = `${t.id}.${i}`, l = masteryLevel(id), name = LESSONS[id]?.title || txt; return `<button type="button" class="lv ${l.level === null ? "lvn" : "lv" + l.level}" ${LESSONS[id] ? `data-open-lesson-from="${id}"` : "disabled"} aria-label="${escapeHtml(name)}: ${l.name}" data-tip="<b>${escapeHtml(name)}</b><br>${l.name}${l.why.length ? ": " + escapeHtml(l.why.join("; ")) : ""}${l.missing[0] ? "<br>Next: " + escapeHtml(l.missing[0]) : ""}">${l.level === null ? "–" : l.level}</button>`; }).join("")}</span></div>`).join("")}</div>
    <div class="lvkey"><span><i class="lv lvn">–</i>Not enough evidence</span>${LEVEL_NAMES.map((n, i) => `<span><i class="lv lv${i}">${i}</i>${n}</span>`).join("")}</div></div>`;
}
function renderDash() {
  const k = dashSubject(), rep = readinessReport(k), ids = scope() ? [k] : Object.keys(board().subjects).filter(s => sittingUnits().some(c => unitByCode(c)?.subjectKey === s));
  const ms = mistakeList({ subjectKey: scope() }), s = mistakeStats(ms), exams = upcomingExams().filter(e => unitInScope(e.code)).slice(0, 4), w = weekState(), fl = { recent: 0, understood: 0, retained: 0, applied: 0, exam: 0 };
  allPoints().filter(p => p.subjectKey === k && state.history[p.id]?.length).forEach(p => { const f = flagsOf(p.id); Object.keys(fl).forEach(x => { if (f[x]) fl[x]++; }); });
  const last = Object.entries(state.tries || {}).filter(([key, t]) => t.got !== undefined && questionOf(key) && inScope(key.split("#")[0])).sort((a, b) => b[1].at - a[1].at).slice(0, 5), papers = state.papers.filter(p => unitInScope(p.unit) && realPaper(p)).slice(-3).reverse();
  $("dash").innerHTML = `${nextActionCard()}${sameDateCard()}
    <div class="card"><h3>${escapeHtml(board().subjects[k].name)}: are you ready?</h3>${rep.cold ? `<p><strong>Not enough evidence yet.</strong> No grade or score is shown until there is. Here's what's missing:</p>` : `<p class="muted">Estimates from your own answers. They haven't been checked against real results yet.</p>`}<div class="inds">${rep.indicators.map(indicatorHtml).join("")}</div>${marksAwayHtml(rep.indicators[4].away)}</div>
    ${levelMap(k)}
    <div class="grid-2"><div class="card"><h3>Costing you the most</h3>${s.open.length ? `<ul class="list">${s.topics.slice(0, 4).map(t => `<li><span class="grow-1">${escapeHtml(t.title)}</span><span class="muted">${plural(t.marks, "mark")} lost</span></li>`).join("")}</ul><button type="button" class="btn" data-ins-view="mistakes">Fix mistakes</button>` : `<p class="muted">No open mistakes.</p>`}</div>
      <div class="card"><h3>What you can do so far</h3><ul class="list">${Object.entries(fl).map(([x, n]) => `<li><span class="grow-1">${FLAG_NAMES[x]}</span><span>${plural(n, "point")}</span></li>`).join("")}</ul></div></div>
    <div class="grid-2"><div class="card"><h3>Latest answers</h3>${last.length ? `<ul class="list">${last.map(([key, t]) => `<li><span class="grow-1">${escapeHtml(LESSONS[key.split("#")[0]].title)}<span class="muted small"> ${niceDate(t.d)}${t.h ? `, with ${HELP_NAME[t.h].toLowerCase()}` : ""}</span></span><strong>${t.got}/${t.max}</strong></li>`).join("")}</ul>` : `<p class="muted">Written answers show here once you lock one in.</p>`}
        ${papers.map(p => `<p class="small"><strong>${escapeHtml(p.session)}: ${p.score}/${p.max}</strong> ${escapeHtml(marksToBoundary(p).text)}</p>`).join("")}</div>
      <div class="card"><h3>This week, and your exams</h3><p>${w.done} of ${w.goal} study days.</p>${ids.length > 1 ? `<ul class="list">${ids.map(x => `<li><span class="grow-1">${escapeHtml(board().subjects[x].name)}</span><span class="muted">${focusLessonIds(x).filter(lessonLearnt).length} of ${focusLessonIds(x).length} lessons</span></li>`).join("")}</ul>` : ""}${exams.length ? `<ul class="list">${exams.map(e => `<li><span class="grow-1">${e.code}</span><span class="muted">${niceDate(e.date)}, ${relDays(daysBetween(todayStr(), e.date))}</span></li>`).join("")}</ul>` : `<p class="muted">No exam dates yet. Add them in Plan.</p>`}</div></div>`;
}
const INS_VIEWS = { dash: () => renderDash(), mistakes: () => renderMistakes(), marking: () => renderMarking(), detail: () => renderInsights() };
const insView = () => $("tab-insights")?.querySelector('.ins-seg [aria-selected="true"]')?.dataset.view || "dash";
function openInsights(view = insView()) { showView($("tab-insights"), view); }
function initDash() {
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-ins-view]"); if (b) { showTab("insights"); openInsights(b.dataset.insView); window.scrollTo(0, 0); } });
  $("dash").addEventListener("change", (e) => { if (e.target.id === "dash-unit") { dashUnit = e.target.value; renderDash(); $("dash-unit").focus(); } });
}
