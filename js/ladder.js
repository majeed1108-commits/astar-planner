/* =======================================================================
   THE LADDER (v6.43): real Pearson questions from the first week, and a test
   of whether the app works.

   Three rungs, each only on lessons you've finished:
   1. A real exam question every few lessons, and one when a topic is finished.
   2. A timed 15-mark section of a real paper once two topics are finished.
      It counts towards your predicted grade, by its share of a full paper.
   3. A full paper when a unit is finished.
   Questions come from PAPER_MAP (js/paper-map.js): Units 1, 2, 4 and 5 of
   Biology and Chemistry. No question text is copied: the app opens Pearson's
   own PDF, tells you which questions to do, then opens the mark scheme.

   The outcome test: two different sections of similar difficulty are picked at
   the start. You sit one now and the other in week 4. Marked by someone else,
   the change between them is the fairest sign of whether this is working.

   state.ladder = { q: { "WCH11|2025-06|5(a)": { got, max, d, id } }, s: { key: { kind, unit, session, qs, got, max, by, min, d } } }
   state.outcome = { subject: { unit, a: set, b: set, start: key, end: key, at, off } }
   state.ladderSit = the one being sat now (this device only)
   ======================================================================= */
const LADDER = { every: 3, section: 15, sectionMin: 12, sectionMax: 18, topics: 2, gapDays: 5, weeks: 4, unseenAfter: 6 };
// Every mapped question once: { key, unit, session, q, marks, mcq, doc, ids: [points it tests] }
let realQs = null;
function realQuestions() {
  if (realQs) return realQs;
  const by = {};
  if (typeof PAPER_MAP !== "undefined") for (const [id, rows] of Object.entries(PAPER_MAP)) for (const [unit, session, q, marks, mcq, doc] of rows)
    (by[`${unit}|${session}|${q}`] ||= { key: `${unit}|${session}|${q}`, unit, session, q, marks, mcq, doc, ids: [] }).ids.push(id);
  return realQs = Object.values(by);
}
const ladder = () => { const l = state.ladder ||= {}; l.q ||= {}; l.s ||= {}; return l; };
const mainNumber = (q) => parseInt(q, 10) || 0;
const qOrder = (a, b) => mainNumber(a.q) - mainNumber(b.q) || a.q.localeCompare(b.q);
const ladderUnits = () => [...new Set(focusLessonIds().map(id => pointInfo(id).unit.code))].filter(c => realQuestions().some(x => x.unit === c));
const unitLessons = (c) => focusLessonIds().filter(id => pointInfo(id).unit.code === c);
const topicDone = (t) => t.points.every((_, i) => !LESSONS[`${t.id}.${i}`] || lessonLearnt(`${t.id}.${i}`));
const sessionWords = (s) => paperSessionName([s, "01"]);
// Kept apart for the outcome test, so the week-4 section hasn't been seen.
const reservedQs = () => new Set(Object.values(state.outcome || {}).filter(o => !o.off).flatMap(o => [o.a, o.b].filter(Boolean).flatMap(s => s.qs)));
const freeQs = (unit) => { const r = reservedQs(), l = ladder(); return realQuestions().filter(x => x.unit === unit && !l.q[x.key] && !r.has(x.key)); };

/* ---------- Picking questions ---------- */
// The best set from one session: whole questions kept together, as near 15 marks as possible, written before multiple choice.
function buildSet(rows, want = LADDER.section) {
  const groups = {};
  rows.forEach(x => (groups[mainNumber(x.q)] ||= []).push(x));
  let best = { 0: { w: 0, g: [] } };
  for (const g of Object.values(groups)) {
    const m = g.reduce((s, x) => s + x.marks, 0), w = g.reduce((s, x) => s + (x.mcq ? 0 : x.marks), 0), next = { ...best };
    for (const [k, v] of Object.entries(best)) { const t = Number(k) + m; if (t <= LADDER.sectionMax && (!next[t] || next[t].w < v.w + w)) next[t] = { w: v.w + w, g: [...v.g, ...g] }; }
    best = next;
  }
  const t = Object.keys(best).map(Number).filter(x => x >= LADDER.sectionMin).sort((a, b) => Math.abs(a - want) - Math.abs(b - want) || best[b].w - best[a].w)[0];
  return t ? { marks: t, qs: best[t].g.sort(qOrder).map(x => x.key) } : null;
}
const bySession = (rows) => { const o = {}; rows.forEach(x => (o[x.session] ||= []).push(x)); return o; };
function pickSection(unit) {
  const ok = freeQs(unit).filter(x => x.ids.every(lessonLearnt)), fresh = (x) => !Object.values(ladder().s).some(s => s.topics?.includes(pointInfo(x.ids[0]).topic.id));
  return Object.entries(bySession(ok)).map(([session, rows]) => { const s = buildSet(rows); return s && { unit, session, ...s, n: s.qs.filter(k => fresh(rows.find(r => r.key === k))).length }; })
    .filter(Boolean).sort((a, b) => b.n - a.n || Math.abs(a.marks - LADDER.section) - Math.abs(b.marks - LADDER.section) || a.session.localeCompare(b.session))[0] || null;
}
function pickRealQuestion(unit, topicId = null) {
  const recent = Object.values(ladder().q).map(x => x.id);
  return freeQs(unit).filter(x => !x.mcq && x.marks >= 2 && x.ids.every(lessonLearnt) && (!topicId || pointInfo(x.ids[0]).topic.id === topicId))
    .sort((a, b) => recent.includes(a.ids[0]) - recent.includes(b.ids[0]) || Math.abs(a.marks - 4) - Math.abs(b.marks - 4) || examWeight(b.ids[0]) - examWeight(a.ids[0]))[0] || null;
}

/* ---------- The next rung ---------- */
const fullPaperDone = (unit) => state.papers.some(p => p.unit === unit && realPaper(p) && !p.section && p.max >= 40);
function nextRung(t = todayStr()) {
  const secs = Object.values(ladder().s), lastSec = secs.map(s => s.d).sort().pop(), rested = !lastSec || daysBetween(lastSec, t) >= LADDER.gapDays;
  for (const unit of ladderUnits()) {
    const ids = unitLessons(unit), learnt = ids.filter(lessonLearnt); if (!learnt.length) continue;
    const topics = unitByCode(unit).topics.filter(topicDone), inSec = new Set(secs.filter(s => s.unit === unit).flatMap(s => s.topics || []));
    if (learnt.length === ids.length && !fullPaperDone(unit)) return { kind: "paper", unit };
    const open = topics.filter(x => !inSec.has(x.id));
    if (rested && (open.length >= LADDER.topics || (open.length && topics.length === unitByCode(unit).topics.length))) { const s = pickSection(unit); if (s) return { kind: "section", ...s }; }
    const done = Object.values(ladder().q).filter(x => x.one && pointInfo(x.id)?.unit.code === unit);
    const bare = topics.find(x => !done.some(d => pointInfo(d.id).topic.id === x.id && d.end)), q = bare && pickRealQuestion(unit, bare.id);
    if (q) return { kind: "question", unit, session: q.session, qs: [q.key], marks: q.marks, end: 1, topic: bare.title };
    if (learnt.length >= LADDER.every * (done.length + 1)) { const e = pickRealQuestion(unit); if (e) return { kind: "question", unit, session: e.session, qs: [e.key], marks: e.marks, early: 1, topic: pointInfo(e.ids[0]).topic.title }; }
  }
  return null;
}
function ladderStep(t = todayStr()) {
  if (state.ladderSit) return { k: "real", key: "sit", done: false, label: "Finish your real exam questions", why: "You started these. Carry on where you left off." };
  const o = outcomeDue(t); if (o) return o;
  const l = ladder(), did = Object.values(l.s).some(s => s.d === t) ? "Timed section done" : Object.values(l.q).some(q => q.one && q.d === t) ? "Real exam question done" : "";
  if (did) return { k: "real", done: true, label: did, why: "" };
  const r = nextRung(t); if (!r) return null;
  if (r.kind === "paper") return { k: "real", key: "paper:" + r.unit, done: false, label: `Full past paper: ${r.unit}`, why: "You've finished this unit's lessons. Pick a quiet hour or two this week: a full paper against the clock is where marks between A and A* are won." };
  if (r.kind === "section") return { k: "real", key: "next", done: false, label: `Timed section: ${r.marks} marks of a real ${r.unit} paper`, why: `About ${sectionMinutes(r.unit, r.marks)} minutes to answer, then mark it. It counts towards your predicted grade.` };
  return { k: "real", key: "next", done: false, label: `Real exam question: ${r.topic} (${plural(r.marks, "mark")})`, why: r.early ? "From a real Pearson paper, on lessons you've finished. Early ones are practice: this is what the exam looks like." : "You've finished this topic. One real Pearson question on it, then its mark scheme." };
}
function sectionMinutes(unit, marks) { const s = mockSpec(unit); return Math.max(2, Math.round(marks * (s ? s.min / s.marks : 1.2))); }

/* ---------- Doing it ---------- */
function openLadder(key) {
  if (key?.startsWith("paper:")) { paperView.unit = key.slice(6); return openRealPapers(); }
  if (key?.startsWith("outcome:")) return openOutcome(key.slice(8));
  if (!state.ladderSit) { const r = nextRung(); if (!r || r.kind === "paper") return; startSit(r); }
  renderSit();
}
function startSit(r, extra = {}) {
  state.ladderSit = { kind: r.kind, unit: r.unit, session: r.session, qs: r.qs, marks: r.marks, end: r.end || 0, early: r.early || 0, min: sectionMinutes(r.unit, r.marks), stage: "do", a: "", m: {}, by: "me", ...extra };
  save();
}
const sitRows = (s = state.ladderSit) => s.qs.map(k => realQuestions().find(x => x.key === k)).filter(Boolean);
let sitClock = null;
function renderSit() {
  const s = state.ladderSit; if (!s) return closeReviewSheet();
  const rows = sitRows(s), [qp, ms] = PAPER_DOCS[rows[0].doc], one = s.kind === "question";
  const list = `<ul class="list sit-list">${rows.map(x => `<li><span><strong>Question ${escapeHtml(x.q)}</strong> <span class="muted">${plural(x.marks, "mark")}${x.mcq ? ", multiple choice" : ""}</span></span>${s.stage === "mark" ? `<label class="sit-mark"><span class="sr-only">Marks for question ${escapeHtml(x.q)}</span><select data-sit-m="${escapeHtml(x.key)}"><option value="">–</option>${Array.from({ length: x.marks + 1 }, (_, n) => `<option ${s.m[x.key] === n ? "selected" : ""}>${n}</option>`).join("")}</select> / ${x.marks}</label>${s.m[x.key] < x.marks && s.outcome !== "a" ? `<label class="sit-why"><span>Why lost?</span><select data-sit-w="${escapeHtml(x.key)}"><option value="">Not sure</option>${CAUSE_KEYS.map(k => `<option value="${k}" ${s.w?.[x.key] === k ? "selected" : ""}>${CAUSES[k].label}</option>`).join("")}</select></label>` : ""}` : ""}</li>`).join("")}</ul>`;
  const title = s.outcome ? (s.outcome === "a" ? "Your starting point" : "Week 4 check") : one ? "Real exam question" : "Timed section";
  const body = s.stage === "do" ? `<p><strong>${s.unit}, ${sessionWords(s.session)}.</strong> ${one ? "Open the paper, find this question and answer it without notes." : `Do these questions on paper, without notes, in ${s.min} minutes.`}</p>
      ${s.outcome === "a" ? `<p class="muted">You haven't learnt all of this yet, and you're not meant to have. Write what you can. In week 4 you'll sit a different section like it, and the two together show what changed.</p>` : ""}
      ${list}<div class="row">${extLink(qp, "Open the question paper")}${one ? "" : s.ends ? `<strong class="timer" id="sit-clock"></strong>` : `<button type="button" class="btn" data-sit="clock">Start the clock</button>`}</div>
      ${one ? `<label for="sit-a">Your answer, or the main points if it's on paper</label><textarea id="sit-a">${escapeHtml(s.a)}</textarea>` : ""}
      <p class="muted small">Stuck in the PDF viewer? Come back to the app: your place is saved here.</p>`
    : `<p><strong>Now mark it${one ? "" : ", strictly"}.</strong> Give a mark only where the words or numbers on the mark scheme are really there.</p>
      ${one && s.a ? `<div class="first-answer"><p class="eyebrow">Your first answer, locked</p><p class="fa-text">${escapeHtml(s.a)}</p></div>` : ""}
      <div class="row">${extLink(ms, "Open the mark scheme")}${extLink(qp, "Question paper", "btn ghost")}</div>${list}
      ${one ? "" : `<p class="field-label">Who marked it?</p><div class="seg" role="radiogroup" aria-label="Who marked it?"><button type="button" role="radio" data-sit-by="me" aria-checked="${s.by === "me"}">I did</button><button type="button" role="radio" data-sit-by="other" aria-checked="${s.by === "other"}">Someone else</button></div>
        <p class="muted small">${s.outcome ? "For a fair before-and-after, ask a teacher, parent or friend to mark both with the mark scheme. Marked by you, it's shown as practice." : "A teacher or friend marking it is fairer than marking your own."}</p>`}<p class="form-error" id="sit-err" role="alert"></p>`;
  openReviewSheet({ title, sub: one ? plural(s.marks, "mark") : `${s.marks} marks, ${s.min} minutes`, body,
    actions: `<button type="button" class="btn primary" data-sit="${s.stage === "do" ? "finish" : "save"}">${s.stage === "do" ? "I've finished: mark it" : "Save my marks"}</button><button type="button" class="btn ghost" data-sit="drop">Not this one</button>` });
  clearInterval(sitClock);
  const tick = () => { const el = $("sit-clock"); if (!el) return clearInterval(sitClock); const left = s.ends - Date.now(); el.textContent = left > 0 ? fmtClock(left) : "Time's up"; el.classList.toggle("low", left < 60000); };
  if (s.ends && s.stage === "do") { tick(); sitClock = setInterval(tick, 1000); }
}
function saveSit() {
  const s = state.ladderSit, rows = sitRows(s);
  if (rows.some(x => s.m[x.key] === undefined)) { $("sit-err").textContent = "Put a mark for every question. 0 is fine."; return; }
  const l = ladder(), got = rows.reduce((n, x) => n + s.m[x.key], 0), max = rows.reduce((n, x) => n + x.marks, 0), d = todayStr(), one = s.kind === "question", key = `${s.unit}|${s.session}|${Date.now()}`, topicMarks = {};
  rows.forEach(x => {
    const id = x.ids.find(lessonStudied) || x.ids[0], tp = pointInfo(id).topic.id, tm = topicMarks[tp] ||= { got: 0, of: 0 };
    tm.got += s.m[x.key]; tm.of += x.marks;
    l.q[x.key] = { got: s.m[x.key], max: x.marks, d, id, ...(one ? { one: 1, ...(s.end ? { end: 1 } : {}) } : {}) };
    // The starting point is sat before the lessons, so its lost marks say nothing about a cause.
    if (s.m[x.key] < x.marks && CAUSES[s.w?.[x.key]] && s.outcome !== "a")
      (state.lost ||= {})[`${id}#real.${x.key}@${Date.now()}`] = { at: Date.now(), d, n: x.marks - s.m[x.key], of: x.marks, g: null, p: 0, w: [], s: s.w[x.key] };
    recordAnswer(id, s.m[x.key], x.marks, "real", { un: 1, ...(one ? {} : { ti: 1 }) }, { w: "practice", a: one ? logText(s.a) : null });
  });
  if (!one) {
    l.s[key] = { kind: s.kind, unit: s.unit, session: s.session, qs: s.qs, got, max, by: s.by, d, topics: Object.keys(topicMarks), ...(s.startedAt ? { min: Math.round((s.finishedAt - s.startedAt) / 60000) } : {}) };
    // The starting point is sat before the lessons, so it isn't a prediction of the exam.
    if (s.outcome !== "a") state.papers.push(asPaper({ unit: s.unit, session: sessionWords(s.session), score: got, max, topicMarks, weakTopics: Object.keys(topicMarks).filter(k => topicMarks[k].got < topicMarks[k].of), date: d, section: true, by: s.by }));
    if (s.outcome) { const o = state.outcome[s.subject]; o[s.outcome === "a" ? "start" : "end"] = key; if (s.outcome === "a") o.at = d; }
  }
  state.ladderSit = null; markDay(); logReadiness(); checkMilestones(); save(); closeReviewSheet();
  toast(`Saved: ${got} of ${max}. ${s.outcome === "a" ? "That's your starting line. It doesn't affect your predicted grade." : s.outcome === "b" ? "Your before and after is in Insights." : got / max >= 0.8 ? "That's A-level work." : "What you missed is back in your reviews."}`);
  refreshToday();
}

/* ---------- The outcome test ---------- */
// How hard a session was: the share of marks Pearson asked for an A.
const sessionHard = (unit, session) => { const b = boundsFor(unit, session); return b ? b.b[1] / b.max : 0.7; };
// Two sections from different sessions on the lessons of the next 4 weeks, matched on marks, topics and boundary.
function pickPair(subject) {
  const ids = focusLessonIds(subject), unit = [...new Set(focusLessonIds().filter(id => pointInfo(id).subjectKey === subject && !lessonLearnt(id)).map(id => pointInfo(id).unit.code))].find(c => realQuestions().some(x => x.unit === c));
  if (!unit) return null;
  const all = ids.filter(id => pointInfo(id).unit.code === unit), learnt = all.filter(lessonLearnt), n = clamp(Math.ceil(weekState().lessonsGoal * LADDER.weeks / focusSubjects().length), 8, 24);
  const win = new Set([...learnt, ...all.filter(id => !lessonLearnt(id)).slice(0, n)]);
  const sets = Object.entries(bySession(freeQs(unit).filter(x => x.ids.every(i => win.has(i))))).map(([session, rows]) => { const s = buildSet(rows); return s && { unit, session, ...s, mix: topicMix(s.qs) }; }).filter(Boolean);
  let best = null;
  for (const a of sets) for (const b of sets) if (a.session < b.session) {
    const tops = new Set([...Object.keys(a.mix), ...Object.keys(b.mix)]), far = [...tops].reduce((s, k) => s + Math.abs((a.mix[k] || 0) - (b.mix[k] || 0)), 0);
    const cost = Math.abs(a.marks - b.marks) * 0.1 + far + Math.abs(sessionHard(unit, a.session) - sessionHard(unit, b.session)) * 8;
    if (!best || cost < best.cost) best = { cost, a, b };
  }
  return best && { unit, a: { session: best.a.session, qs: best.a.qs, marks: best.a.marks }, b: { session: best.b.session, qs: best.b.qs, marks: best.b.marks } };
}
function topicMix(keys) { const o = {}; let t = 0; keys.forEach(k => { const x = realQuestions().find(r => r.key === k), id = pointInfo(x.ids[0]).topic.id; o[id] = (o[id] || 0) + x.marks; t += x.marks; }); Object.keys(o).forEach(k => { o[k] /= t; }); return o; }
function outcomeDue(t = todayStr()) {
  for (const k of focusSubjects()) {
    const o = state.outcome?.[k];
    if (o?.off || (o?.later && o.later > t)) continue;
    if (!o?.start) { const day = daysBetween(focusPlan().start || t, t); if (day > 14 || (day < 3 && placeOpen()) || !pickPair(k)) continue;   // the placement check first, but it never blocks a section for good
      return { k: "real", key: "outcome:" + k, done: false, label: `Your starting point: 15 marks of a real ${board().subjects[k].name} paper`, why: "Optional, about 20 minutes. You're not expected to do well yet. In week 4 you sit another like it, and that shows whether this is working." }; }
    if (!o.end && daysBetween(o.at, t) >= LADDER.weeks * 7) return { k: "real", key: "outcome:" + k, done: false, label: `Week 4 check: a real ${board().subjects[k].name} section`, why: "A different section, about as hard as your first. Then both marks side by side." };
  }
  return null;
}
function openOutcome(k) {
  const o = state.outcome?.[k];
  if (!o?.start) {
    const p = pickPair(k); if (!p) return;
    return openReviewSheet({ title: "Your starting point", sub: "Optional, about 20 minutes", body: `<p>${p.a.marks} marks from a real ${p.unit} paper, before you've had the lessons. Most people score low here. That's the point of a starting line.</p>
      <p>In four weeks you'll sit a different section, picked now to match it for marks, topics and how hard that year's paper was. The gap between the two is the honest answer to "is this working?"</p>
      <p class="muted">It never lowers your predicted grade, and nothing is shared unless you choose to.</p>`,
      actions: `<button type="button" class="btn primary" data-out="start" data-out-k="${k}">Start now</button><button type="button" class="btn" data-out="later" data-out-k="${k}">In a few days</button><button type="button" class="btn ghost" data-out="off" data-out-k="${k}">No thanks</button>` });
  }
  startSit({ kind: "section", unit: o.unit, ...o.b }, { outcome: "b", subject: k }); renderSit();
}
// Unseen questions answered 6 days or more after the lesson: did it last, on something new?
function laterUnseen(k) {
  let got = 0, n = 0;
  for (const id of lessonIds().filter(id => pointInfo(id).subjectKey === k)) {
    const on = lessonDoneOn(id); if (!on) continue;
    (state.history[id] || []).filter(e => e.un && !e.u && daysBetween(on, e.d) >= LADDER.unseenAfter && e.s !== "mcq").forEach(e => { got += e.p; n++; });
  }
  return n ? { p: Math.round(got / n), n } : null;
}
function outcomeCard(subs = focusSubjects()) {
  const rows = subs.map(k => {
    const o = state.outcome?.[k], a = o?.start && ladder().s[o.start], b = o?.end && ladder().s[o.end], u = laterUnseen(k);
    if (!a && !u) return "";
    const who = (x) => x.by === "other" ? "marked by someone else" : "marked by you, so practice only", p = (x) => Math.round(x.got / x.max * 100);
    return `<h4>${escapeHtml(board().subjects[k].name)}</h4><ul class="tidy">
      ${a ? `<li><strong>Start: ${a.got} of ${a.max} (${p(a)}%)</strong>, ${niceDate(a.d)}, ${who(a)}.</li>` : ""}
      ${b ? `<li><strong>Week 4: ${b.got} of ${b.max} (${p(b)}%)</strong>, ${niceDate(b.d)}, ${who(b)}. Change: ${p(b) - p(a) > 0 ? "+" : ""}${p(b) - p(a)} points.</li>` : a ? `<li>Week 4 check: ${daysBetween(todayStr(), addDays(a.d, LADDER.weeks * 7)) > 0 ? `from ${niceDate(addDays(a.d, LADDER.weeks * 7))}` : "ready on Today's list"}.</li>` : ""}
      ${u ? `<li><strong>New questions a week or more after the lesson: ${u.p}%</strong> of marks, over ${plural(u.n, "answer")}.</li>` : ""}</ul>
      ${b ? `<p class="muted small">One short section can swing by 2 or 3 marks on luck alone. A jump of 4 or more means something.</p>` : ""}`;
  }).join("");
  return rows ? `<div class="card"><h3>Is it working?</h3><p class="muted">Real exam marks before and after, and how well lessons last.</p>${rows}<button type="button" class="btn ghost small-btn" data-out="copy">Copy these results</button><p class="muted small">Only you can see this. Copy it if you want to show someone.</p></div>` : "";
}
function outcomeText() {
  return focusSubjects().map(k => { const o = state.outcome?.[k], f = (x) => x ? `${x.got}/${x.max} (${x.unit} ${sessionWords(x.session)}, ${x.by === "other" ? "marked by someone else" : "self-marked"}, ${x.d})` : "not done", u = laterUnseen(k);
    return `${board().subjects[k].name}\nStart: ${f(o?.start && ladder().s[o.start])}\nWeek 4: ${f(o?.end && ladder().s[o.end])}\nNew questions a week or more after the lesson: ${u ? `${u.p}% over ${u.n}` : "none yet"}\nStudy days: ${Object.keys(state.activity).filter(d => showedUp(d) && (!o?.at || d >= o.at)).length}`; }).join("\n\n");
}
function initLadder() {
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-sit],[data-sit-by],[data-out]"); if (!t) return;
    const s = state.ladderSit, d = t.dataset, k = d.outK;
    if (d.out === "copy") { navigator.clipboard?.writeText(outcomeText()).then(() => toast("Copied."), () => toast("Couldn't copy on this device.")); return; }
    if (d.out) {
      const o = (state.outcome ||= {});
      if (d.out === "start") { o[k] = pickPair(k); startSit({ kind: "section", unit: o[k].unit, ...o[k].a }, { outcome: "a", subject: k }); return renderSit(); }
      o[k] = d.out === "off" ? { off: 1 } : { later: addDays(todayStr(), 3) }; save(); closeReviewSheet(); return refreshToday();
    }
    if (!s) return;
    if (d.sitBy) { s.by = d.sitBy; save(); return renderSit(); }
    if (d.sit === "clock") { s.startedAt = Date.now(); s.ends = s.startedAt + s.min * 60000; save(); return renderSit(); }
    if (d.sit === "finish") { s.stage = "mark"; s.finishedAt = Date.now(); save(); return renderSit(); }
    if (d.sit === "save") return saveSit();
    if (d.sit === "drop") { if (s.outcome === "a") delete state.outcome[s.subject]; state.ladderSit = null; save(); closeReviewSheet(); refreshToday(); }
  });
  document.addEventListener("input", (e) => { const s = state.ladderSit; if (!s) return;
    if (e.target.id === "sit-a") { s.a = e.target.value.slice(0, 1500); save(); }
    if (e.target.dataset?.sitM) { const v = e.target.value; const k = e.target.dataset.sitM, max = sitRows(s).find(x => x.key === k)?.marks, asked = s.m[k] < max; if (v === "") delete s.m[k]; else s.m[k] = Number(v); save();
      if (asked !== (s.m[k] < max)) { renderSit(); document.querySelector(`[data-sit-m="${CSS.escape(k)}"]`)?.focus(); } }
    if (e.target.dataset?.sitW) { const v = e.target.value; if (v) (s.w ||= {})[e.target.dataset.sitW] = v; else if (s.w) delete s.w[e.target.dataset.sitW]; save(); } });
}
