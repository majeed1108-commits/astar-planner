/* =======================================================================
   MISTAKES (v7): what kind of mistake it was, and what to do about it.

   js/causes.js finds one of four causes. This file says which of ten kinds it
   was, keeps the mistake open until it's been put right, and ranks what's left
   by what it costs in the exam. classifyMistake() is pure, like the causes.

   A mistake is corrected only by a right answer, without help, to a question you
   hadn't met, on a later day. Kind is a best guess: your choice always wins.
   state.lost[key] also holds k: guessed kind, ks: the kind you chose, h: help used.
   ======================================================================= */
const MISTAKES = {
  missing: { cause: "know", label: "Missing knowledge", why: "The idea wasn't there to use yet.", fix: "Learn this part again, then say it back from memory before you look." },
  concept: { cause: "know", label: "Conceptual misunderstanding", why: "The idea is there but it points the wrong way, so it will keep costing marks until it's put right.", fix: "Write the correct version next to what you wrote, and say what makes the first one wrong." },
  application: { cause: "know", label: "Incorrect application", why: "You know this, but it didn't come across to this question.", fix: "Before you start, name which idea the question needs, and write its first line." },
  maths: { cause: "calc", label: "Mathematical error", why: "The method was right and the working slipped.", fix: "Write every step with its unit, then estimate the answer to check its size." },
  careless: { cause: "calc", label: "Careless mistake", why: "You can do this: it slipped through at the end.", fix: "Spend the last 20 seconds on sign, unit and significant figures." },
  analysis: { cause: "read", label: "Weak analytical reasoning", why: "The facts are there, but they aren't compared, weighed or linked to what the question shows.", fix: "Use the pattern: what the evidence shows, what it means, and how sure that is." },
  misread: { cause: "read", label: "Question misread", why: "You answered something other than what was asked.", fix: "Underline the command word and the quantity asked for before writing." },
  incomplete: { cause: "word", label: "Incomplete explanation", why: "The idea is started but not finished in the words that earn the mark.", fix: "Use the exact term, then add “because” or “so” and finish the chain." },
  points: { cause: "word", label: "Missing marking points", why: "What you wrote is right, but there were more marks than points.", fix: "Count the marks, then make one separate point for each." },
  technique: { cause: "word", label: "Poor exam technique", why: "The marks went on how it was shown, or on time, not on what you know.", fix: "Show each step an examiner would tick, and leave nothing blank." }
};
const MISTAKE_KEYS = Object.keys(MISTAKES);
/* f: the facts js/lost-marks.js gathers, plus kind (question type), timed, and help (0 to 3).
   r: what js/causes.js made of them. Returns a kind, or null when the clues don't settle it. */
function classifyMistake(f, r = diagnoseCause(f)) {
  if (f.empty) return f.timed && f.knew >= 1 ? "technique" : f.knew >= 2 ? "application" : "missing";
  if (f.help && f.got >= f.max) return f.help === 1 ? "application" : "missing";   // right, but only with help
  const w = r.why[0], analytic = ["data", "evaluate", "compare"].includes(f.kind), slip = ["power", "sign", "unit", "round", "right"].includes(f.final);
  if (f.rev) return "concept";
  if (f.numeric && !f.got && !slip && f.knew >= 1) return "application";
  if (f.kind === "compare" && !f.linked && f.got < f.max && r.top !== "know") return "analysis";
  if (!r.c) {   // the cause is a close call, but the kind can still be clear
    if (f.numeric) return null;
    if (f.got / f.max >= 0.5) return "points";
    if (!f.got && f.topic >= 8) return "misread";   // a full answer about the topic that earned nothing
    return !f.linked && Math.max(0, ...(f.near || [])) >= 0.3 ? "incomplete" : null;
  }
  if (r.c === "know") {
    if (f.sure === 3 && f.got === 0) return "concept";
    if (f.knew >= 2 || (f.knew >= 1 && f.numeric)) return "application";
    if (w === "gap" && f.got / f.max >= 0.5) return analytic && f.kind !== "compare" ? "analysis" : "points";
    return "missing";
  }
  if (r.c === "calc") return w === "sign" || w === "unit" || (f.knew >= 2 && w !== "power") ? "careless" : "maths";
  if (r.c === "read") return w === "pairs" ? "analysis" : "misread";
  if (w === "shown" || f.timed && w === "few") return "technique";
  if (w === "few") return "points";
  return f.kind === "evaluate" || (w === "reasons" && analytic) ? "analysis" : "incomplete";
}
const KIND_FROM_CAUSE = { know: "missing", calc: "maths", read: "misread", word: "incomplete" };
// What you said wins. Older records have a cause but no kind.
const mistakeKind = (x) => x.ks || (x.s && (!x.k || MISTAKES[x.k].cause !== x.s) ? KIND_FROM_CAUSE[x.s] : x.k) || KIND_FROM_CAUSE[x.g] || null;

/* ---------- The list ---------- */
// Put right: without help, on a question that was new, on a later day.
const mistakeFixed = (id, d) => (state.history[id] || []).filter(e => e.d > d && e.un && !e.u && !e.lt && counted(e) >= 67 && (e.q !== undefined || e.s === "real")).map(e => e.d).sort()[0] || null;
const mistakeTried = (id, d) => (state.history[id] || []).some(e => e.d > d && e.q !== undefined);
// What a point is worth working on: how weak it is x how close its exam is x how often it's examined. A hand-set rule of thumb.
const impact = (id) => (1 - pointMastery(id).m) * urgency(pointInfo(id).unit.code) * examWeight(id);
function mistakeList({ subjectKey = null } = {}) {
  const all = Object.entries(state.lost || {}).map(([key, x]) => ({ key, x, id: lossPoint(key) })).filter(({ id }) => LESSONS[id] && pointInfo(id) && (!subjectKey || pointInfo(id).subjectKey === subjectKey))
    .map(({ key, x, id }) => { const kind = mistakeKind(x), fixed = mistakeFixed(id, x.d);
      return { key, id, d: x.d, kind, lost: x.n, of: x.of, help: x.h || 0, status: fixed ? "corrected" : mistakeTried(id, x.d) ? "practised" : "open", fixed, next: openRetest(id)?.due || state.srs[id]?.due || null }; });
  const days = {}; all.forEach(m => { if (m.kind) (days[m.id + m.kind] ||= new Set()).add(m.d); });
  all.forEach(m => { m.repeated = !!m.kind && days[m.id + m.kind].size >= 2; m.cost = (m.lost || 0.5) * (m.repeated ? 1.5 : 1) * urgency(pointInfo(m.id).unit.code) * examWeight(m.id); });
  return all.sort((a, b) => b.cost - a.cost || b.d.localeCompare(a.d));
}
function mistakeStats(list) {
  const by = {}, topics = {}, weeks = [];
  list.forEach(m => {
    if (m.kind) { const k = by[m.kind] ||= { n: 0, marks: 0 }; k.n++; k.marks += m.lost; }
    if (m.status !== "corrected") { const t = pointInfo(m.id).topic, x = topics[t.id] ||= { title: t.title, marks: 0, n: 0 }; x.marks += m.lost; x.n++; }
  });
  const keys = Object.keys(by);
  // Marks lost out of marks tried on written answers, each week: is it getting better?
  for (let i = 5; i >= 0; i--) { const from = addDays(weekStart(), -7 * i), to = addDays(from, 6); let got = 0, max = 0;
    Object.entries(state.tries || {}).forEach(([k, t]) => { if (t.got === undefined || t.h || t.d < from || t.d > to || !pointInfo(k.split("#")[0])) return; got += t.got; max += t.max; }); weeks.push({ from, max, lost: max ? (max - got) / max : null }); }
  return { by, often: keys.sort((a, b) => by[b].n - by[a].n)[0] || null, costly: keys.slice().sort((a, b) => by[b].marks - by[a].marks)[0] || null, topics: Object.values(topics).sort((a, b) => b.marks - a.marks),
    repeated: list.filter(m => m.repeated && m.status !== "corrected"), corrected: list.filter(m => m.status === "corrected"), open: list.filter(m => m.status !== "corrected"), weeks };
}

/* ---------- On screen ---------- */
function startFix(key) {
  const x = state.lost[key], id = lossPoint(key), q = key.slice(id.length + 1, key.lastIndexOf("@")), cause = MISTAKES[mistakeKind(x)]?.cause;
  const first = questionForCause(id, cause, { avoid: q }) ?? chooseQuestion(id, { avoid: Number(q) });
  if (scope() && scope() !== pointInfo(id).subjectKey) setScope(pointInfo(id).subjectKey);
  startQuiz({ mode: "mistakes", items: [{ type: "exam", pointId: id, qi: first, route: cause }, { type: "slot", pointId: id, mode: "recall", avoidQ: first, route: cause }] });
}
function mistakeHtml(m, open = false) {
  const k = MISTAKES[m.kind], q = questionOf(m.key), t = state.tries?.[m.key], qi = m.key.slice(m.id.length + 1, m.key.lastIndexOf("@"));
  const missed = q ? (t?.ev ? q.ms.filter((_, i) => !(i in t.ev)) : q.ms) : [];
  return `<details class="mistake" ${open ? "open" : ""}><summary><span class="grow-1"><strong>${escapeHtml(LESSONS[m.id].title)}</strong><span class="muted small">${k ? k.label : "Not sure which kind"} · ${m.lost ? `${plural(m.lost, "mark")} lost` : "right, with help"} · ${niceDate(m.d)}${m.repeated ? " · keeps coming back" : ""}</span></span><span class="pill ${m.status === "corrected" ? "good" : m.status === "practised" ? "soon" : "due"}">${m.status === "corrected" ? "Put right" : m.status === "practised" ? "Practised" : "To fix"}</span></summary>
    ${q ? `<div class="q-text">${questionHtml(q)} <span class="marks">[${q.marks}]</span></div>` : ""}
    ${t?.a ? `<p class="muted small">You wrote: ${escapeHtml(t.a.slice(0, 400))}</p>` : ""}
    ${k ? `<p><strong>What went wrong.</strong> ${k.why} ${escapeHtml((state.lost[m.key].w || []).map(w => CAUSE_WHY[w]).filter(Boolean).join(" "))}</p><p><strong>How to put it right.</strong> ${k.fix}</p>` : `<p>The app couldn't tell from your answer. Pick the closest one below.</p>`}
    ${missed.length ? `<p class="explain-label">What the marks needed</p>${listHtml(missed.slice(0, 4))}` : ""}
    ${q ? `<details class="worked"><summary>See one worked through</summary>${exampleFor(m.id, q)}</details>` : ""}
    <label class="field-label" for="mk-${cssId(m.key)}">Not that? Say what it was</label><select id="mk-${cssId(m.key)}" data-mkind="${escapeHtml(m.key)}">${m.kind ? "" : `<option value="">Choose one</option>`}${MISTAKE_KEYS.map(x => `<option value="${x}" ${x === m.kind ? "selected" : ""}>${MISTAKES[x].label}</option>`).join("")}</select>
    <p class="muted small">${m.status === "corrected" ? `Put right on ${niceDate(m.fixed)}, on a new question without help.` : `${m.next ? `Checked again ${m.next <= todayStr() ? "today" : niceDate(m.next)}. ` : ""}It's put right when you get a new question on it right, without help, on another day.`}</p>
    <div class="row">${q ? `<button type="button" class="btn primary" data-fix-mistake="${escapeHtml(m.key)}">Practise this</button>` : ""}<button type="button" class="btn ghost" data-open-lesson-from="${m.id}">Open the lesson</button></div></details>`;
}
let mistakesShown = 8;
function renderMistakes() {
  const list = mistakeList({ subjectKey: scope() }), s = mistakeStats(list);
  if (!list.length) { $("mistakes").innerHTML = `<div class="card empty"><h3>No mistakes logged yet</h3><p class="muted">When a written answer drops marks, or needs help, it lands here with what went wrong and a way to fix it.</p></div>`; return; }
  const max = Math.max(...MISTAKE_KEYS.map(k => s.by[k]?.marks || 0), 1), rows = MISTAKE_KEYS.filter(k => s.by[k]).sort((a, b) => s.by[b].marks - s.by[a].marks), w = s.weeks.filter(x => x.lost !== null);
  $("mistakes").innerHTML = `<div class="card"><h3>${s.open.length ? `${plural(s.open.length, "mistake")} to put right` : "Every mistake is put right"}</h3>
    <div class="stats">${statTile(s.open.length, "To fix", "")}${statTile(s.corrected.length, "Put right", "on a new question, without help")}${statTile(s.repeated.length, "Keep coming back", "")}${statTile(s.often ? `<small>${MISTAKES[s.often].label}</small>` : "–", "Most often", s.often ? plural(s.by[s.often].n, "time") : "")}${statTile(s.costly ? `<small>${MISTAKES[s.costly].label}</small>` : "–", "Costs the most", s.costly ? plural(s.by[s.costly].marks, "mark") : "")}</div></div>
    <div class="card"><h3>Fix these first</h3><p class="muted">In order of what they cost in your exam: marks lost, how often it's examined, how soon the exam is, and whether it keeps happening.</p>${s.open.slice(0, mistakesShown).map((m, i) => mistakeHtml(m, i === 0)).join("") || `<p class="good-note">Nothing left to fix.</p>`}${s.open.length > mistakesShown ? `<button type="button" class="btn ghost" data-more-mistakes="1">Show ${Math.min(8, s.open.length - mistakesShown)} more</button>` : ""}</div>
    <div class="grid-2"><div class="card"><h3>Marks lost, by kind</h3><div class="hchart">${rows.map(k => `<div class="hrow"><span class="hlabel">${MISTAKES[k].label}</span><div class="hbar" data-tip="<b>${MISTAKES[k].label}</b><br>${plural(s.by[k].marks, "mark")}, ${plural(s.by[k].n, "answer")}"><span class="c-bar" style="width:${s.by[k].marks / max * 100}%"></span></div><span class="hval">${s.by[k].marks}</span></div>`).join("")}</div><p class="muted small">Best guesses from your answer and the mark scheme. Correct any that are wrong.</p></div>
    <div class="card"><h3>Topics losing marks</h3><ul class="list">${s.topics.slice(0, 5).map(t => `<li><span class="grow-1">${escapeHtml(t.title)}</span><span class="muted">${plural(t.marks, "mark")}</span></li>`).join("") || "<li>None open</li>"}</ul>
      <h4>Getting better?</h4>${w.length >= 2 ? `<p>${Math.round(w[0].lost * 100)}% of written marks lost in the week of ${niceDate(w[0].from)}, ${Math.round(w[w.length - 1].lost * 100)}% in the week of ${niceDate(w[w.length - 1].from)}.</p>` : `<p class="muted">Needs written answers from two different weeks.</p>`}</div></div>
    ${s.corrected.length ? `<div class="card"><h3>Put right</h3>${s.corrected.slice(0, 5).map(m => mistakeHtml(m)).join("")}</div>` : ""}`;
}
function initMistakes() {
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-fix-mistake]"), l = e.target.closest("[data-open-lesson-from]");
    if (f) return startFix(f.dataset.fixMistake);
    if (l) { openLesson(l.dataset.openLessonFrom); window.scrollTo(0, 0); return; }
    if (e.target.closest("[data-more-mistakes]")) { mistakesShown += 8; renderMistakes(); }
  });
  document.addEventListener("change", (e) => {
    const k = e.target.dataset?.mkind, x = k && state.lost?.[k]; if (!x || !MISTAKES[e.target.value]) return;
    x.ks = e.target.value; x.s = MISTAKES[x.ks].cause; x.at = Date.now(); save(); renderMistakes(); toast("Noted. What comes next follows your choice.");
  });
}
