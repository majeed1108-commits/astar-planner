/* =======================================================================
   DATA CLEAN-UP (v7), once per device, and small checks on every start.

   Before anything changes, the whole saved state is copied to its own slot
   (BEFORE_KEY) that the daily snapshots never push out. Settings can put it back.
   Nothing is thrown away: what leaves the live data goes to state.legacy.

   What it does, once:
   - Marks from before v7 that nothing checked are flagged lt (low trust). They stay
     in your history at half weight and no longer count as proof.
   - Review dates are rebuilt from answers that were unassisted and checked by the app,
     with the same engine (nextMemory and the same intervals in core.js). Points whose
     only support was low trust get an early check, a few a day.
   - Stray points from units you don't sit, with a single answer and no lesson, are set aside,
     and come back if you add the unit.
   - Days of "0 readiness" logged before there was any evidence are removed.
   - Blank exam field, unused rest days and stale timers are cleared.
   ======================================================================= */
const BEFORE_KEY = "astar-planner-before-v7";
const V7 = { perDay: 3 };
// A mark the app gave, or one it checked and didn't dispute.
function checkedMark(s, id, e) {
  if (!SELF_MARKED.includes(e.s) || (["card", "feed"].includes(e.s) && e.c)) return true;
  if (e.s === "card" || e.s === "feed") return false;
  return !e.u && Object.entries(s.tries || {}).some(([k, t]) => t.got !== undefined && t.d === e.d && k.startsWith(`${id}#${e.q}@`) && t.ev);
}
// The review engine run over past days, using only answers in the list. Returns an srs entry, or null.
function replaySrs(id, entries, today = todayStr()) {
  const days = {}; entries.forEach(e => (days[e.d] ||= []).push(counted(e)));
  let s = null;
  for (const d of Object.keys(days).sort()) {
    const g = gradeFromPct(mean(days[d])), mem = nextMemory(memoryOf(s), g, s ? daysBetween(s.last, d) : 0);
    let gap = g === 1 ? 1 : Math.max(1, Math.round(intervalFor(mem.S, weightedTarget(id))));
    if (!(s?.reps > 0)) gap = Math.min(gap, g === 4 ? 3 : 1);
    const upTo = entries.filter(e => e.d <= d), proven = upTo.some(e => isWritten(e) && counted(e) >= 67 && !e.u && e.d > entries[0].d);
    gap = Math.min(gap, proven ? SRS.seenMax : SRS.unprovenMax);
    const prev = s ? { S: s.S, D: s.D, interval: s.interval, reps: s.reps, due: s.due, last: s.last } : { reps: 0 };
    s = { S: mem.S, D: mem.D, interval: gap, reps: g === 1 ? 0 : (s?.reps || 0) + 1, last: d, due: addDays(d, gap), prev, pSum: days[d].reduce((a, b) => a + b, 0), pN: days[d].length };
  }
  return s && { ...s, v: 7 };
}
function migrateV7() {
  if (state.v7) { tidyOnStart(); return false; }
  const used = Object.keys(state.history).length || state.papers.length || Object.keys(state.teach || {}).length;
  if (used) try { if (!localStorage.getItem(BEFORE_KEY)) localStorage.setItem(BEFORE_KEY, JSON.stringify(state)); } catch { takeSnapshot("before version 7", true); }
  const old = { at: todayStr(), srs: state.srs, readinessLog: {}, offPlan: {} }, t = todayStr(), check = [];
  // 1. Stray points from units that aren't being sat.
  const sat = state.form?.units?.length ? new Set(state.form.units) : null;
  if (sat) for (const id of Object.keys({ ...state.history, ...state.ratings })) {
    const p = pointInfo(id); if (!p || sat.has(p.unit.code) || (state.history[id] || []).length > 1 || state.teach?.[id]?.done) continue;
    old.offPlan[id] = { h: state.history[id], r: state.ratings[id], s: state.srs[id], t: state.teach?.[id], unit: p.unit.code };
    delete state.history[id]; delete state.ratings[id]; if (state.teach) delete state.teach[id];
  }
  // 2. Low trust, and the review dates rebuilt without it.
  const srs = {};
  for (const [id, h] of Object.entries(state.history)) {
    h.forEach(e => { if (!checkedMark(state, id, e)) e.lt = 1; });
    const good = h.filter(e => !e.lt), had = state.srs[id]; if (!had && !good.length) continue;
    const s = good.length ? replaySrs(id, good) : null;
    srs[id] = s || { ...had, reps: 0, v: 7 };
    const proven = good.some(e => isWritten(e) && counted(e) >= 67);
    if (lessonStudied(id) && !proven) check.push(id);
  }
  for (const [id, s] of Object.entries(state.srs)) if (!srs[id] && !old.offPlan[id]) srs[id] = { ...s, v: 7 };
  state.srs = srs;
  // 3. Points with no checked written answer: one question each, a few a day, soonest first.
  check.sort((a, b) => (srs[a].due || t).localeCompare(srs[b].due || t)).forEach((id, i) => { const day = addDays(t, Math.floor(i / V7.perDay)); if (!srs[id].due || srs[id].due > day) { srs[id].due = day; srs[id].interval = Math.max(1, daysBetween(srs[id].last || t, day)); } });
  // 4. Readings logged before there was anything to read.
  for (const [d, v] of Object.entries(state.readinessLog || {})) if (Object.values(v).every(x => !x)) { old.readinessLog[d] = v; delete state.readinessLog[d]; }
  if (state.form && !state.form.exam) delete state.form.exam;
  state.papers = state.papers.map(asPaper);
  if (used) state.legacy = old;
  state.v7 = { d: t, flagged: Object.values(state.history).flat().filter(e => e.lt).length, checks: check.length, setAside: Object.keys(old.offPlan).length, seen: !used };
  tidyOnStart(); save();
  return true;
}
// Every start: timers left open by closing the app.
function tidyOnStart(now = Date.now(), t = todayStr()) {
  const h = state.habit || {};
  if (h.sitting && now - h.sitting.last > HABIT.sittingGap * 60000) delete h.sitting;
  delete h.restDays;
  for (const s of Object.values(state.srs)) if (s.missAt && s.last !== t) delete s.missAt;
  if (!state.coachDone?.date) state.coachDone = { date: null, keys: [] };
  for (const [q, x] of Object.entries(state.helpOpen || {})) if (now - x.at > 86400000) delete state.helpOpen[q];
}
// Points set aside for a unit you have since added.
function bringBackPoints() {
  const off = state.legacy?.offPlan || {}, units = new Set(state.form?.units || []);
  for (const [id, x] of Object.entries(off)) if (units.has(x.unit)) {
    if (x.h && !state.history[id]) state.history[id] = x.h; if (x.r && !state.ratings[id]) state.ratings[id] = x.r; if (x.s && !state.srs[id]) state.srs[id] = { ...x.s, v: 7 }; if (x.t && !state.teach?.[id]) (state.teach ||= {})[id] = x.t;
    delete off[id];
  }
}
const beforeV7 = () => { try { return localStorage.getItem(BEFORE_KEY); } catch { return null; } };
function undoV7() {
  const raw = beforeV7(); if (!raw) return;
  takeSnapshot("before undoing version 7", true);
  const data = JSON.parse(raw);
  restoreData({ ...data, v7: { d: todayStr(), undone: 1, seen: 1 } });
}
function v7Note() {
  const v = state.v7; if (!v || v.seen || v.undone) return "";
  return `<div class="card notice"><div class="grow-1"><strong>Your reviews have been rebuilt on answers that can be trusted</strong><p class="muted">${plural(v.flagged, "older mark")} had nothing to check ${v.flagged === 1 ? "it" : "them"} against, so ${v.flagged === 1 ? "it counts" : "they count"} for less.${v.checks ? ` ${plural(v.checks, "point")} will get one new question each over the next few days.` : ""} Your plan, lessons and answers are all still here, and you can undo this in Settings.</p></div><button type="button" class="btn" data-v7-seen="1">Got it</button></div>`;
}
function dataCard() {
  const v = state.v7; if (!v) return "";
  return `<div class="card"><h3>Your data</h3><p class="muted">${state.trimmed ? `${plural(state.trimmed, "older answer")} on well-practised points no longer ${state.trimmed === 1 ? "sits" : "sit"} in the short history. No review date, level or proof depends on ${state.trimmed === 1 ? "it" : "them"}.` : "Every answer is still in your history."}${v.flagged ? ` ${plural(v.flagged, "mark")} from before version 7 ${v.flagged === 1 ? "counts" : "count"} for half, because nothing checked ${v.flagged === 1 ? "it" : "them"}.` : ""}${v.setAside ? ` ${plural(v.setAside, "stray point")} from units you don't sit ${v.setAside === 1 ? "was" : "were"} set aside.` : ""}</p>
    ${beforeV7() && !v.undone ? `<button type="button" class="btn ghost" data-v7-undo="1">Undo the version 7 rebuild</button><p class="muted small">Puts back your progress exactly as it was on ${niceDate(v.d)}. Anything done since is kept in a snapshot.</p>` : ""}</div>`;
}
function initHygiene() {
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-v7-seen]")) { state.v7.seen = 1; save(); e.target.closest(".card").remove(); }
    if (e.target.closest("[data-v7-undo]") && confirm("Put back your progress as it was before version 7? What you've done since is kept in a snapshot you can restore.")) undoV7();
  });
}

/* ---------- Papers ---------- */
/* The full record for a past paper or timed section:
   { id, unit, date, timed, marks, max, boundaryA, boundaryAStar, questions, markedBy } */
function paperRecord(p) {
  const b = p.aBoundary ? { b: [p.aStar || 0, p.aBoundary], max: p.max, typical: false } : boundsFor(p.unit, p.session), whole = b && b.max === p.max;
  return { id: p.id, unit: p.unit, date: p.date || null, timed: p.timed ?? null, marks: p.score, max: p.max, boundaryA: whole ? b.b[1] : null, boundaryAStar: whole && b.b[0] ? b.b[0] : null, typical: !!b?.typical,
    questions: p.questions || Object.entries(p.topicMarks || {}).map(([topic, m]) => ({ topic, got: m.got, of: m.of })), markedBy: p.markedBy || (p.by === "other" ? "someone else" : "me") };
}
const asPaper = (p) => ({ ...p, id: p.id || `${p.unit}|${p.session}|${p.date || ""}|${p.score}`, timed: p.timed ?? (p.mock ? true : p.section ? true : null), markedBy: p.markedBy || (p.by === "other" ? "someone else" : p.mock ? "me, in the app" : "me") });
// How far one paper was from A and A*, and the topics the marks went on.
function marksToBoundary(p) {
  const r = paperRecord(p), titles = Object.fromEntries((unitByCode(p.unit)?.topics || []).map(t => [t.id, t.title]));
  const lost = r.questions.filter(q => q.of > q.got).map(q => ({ topic: q.topic, title: titles[q.topic] || q.topic, lost: q.of - q.got })).sort((a, b) => b.lost - a.lost);
  const gap = (b) => b === null ? null : Math.max(0, b - r.marks);
  return { unit: r.unit, toA: gap(r.boundaryA), toAStar: gap(r.boundaryAStar), typical: r.typical, lost,
    text: r.boundaryA === null ? "" : `${gap(r.boundaryAStar ?? r.boundaryA) ? `${plural(gap(r.boundaryAStar ?? r.boundaryA), "mark")} from ${r.boundaryAStar ? "A*" : "an A"}` : `at ${r.boundaryAStar ? "A*" : "an A"}`} in Unit ${unitNumber(r.unit)}${lost[0] ? `, ${lost[0].lost} of them lost in ${lost[0].title.charAt(0).toLowerCase() + lost[0].title.slice(1)}` : ""}` };
}
