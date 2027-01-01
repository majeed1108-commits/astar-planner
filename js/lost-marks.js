/* =======================================================================
   LOST MARKS: the cause of each lost mark, and a route that matches (v6.55).
   js/causes.js decides; this file gathers the facts, lets the student correct
   the guess, and changes what comes next.

   state.lost = { "pointId#question@time": { at, d, n: marks lost, of: marks,
     g: guessed cause or null, p: how sure, w: [why codes], s?: what the student said } }
   The key is the saved first answer's key (js/marking.js) when there is one.
   state.causeSets = { cause: { d: day of the last set on it, got, max, id? } }

   What changes:
   - Each point: its next review or second try matches why it was last missed
     (routeFor, used by resolveSlot in js/practice.js). Review dates don't move.
   - Each day: a cause that keeps costing marks gets one short set on a full day, in
     place of that day's mix-up drill, so the day is no longer than before.
   ======================================================================= */
const LOST_MAX = 800;
const causeOfLoss = (x) => x?.s || x?.g || null;
const lossPoint = (key) => key.slice(0, key.indexOf("#"));

/* ---------- The facts about one answer ---------- */
const LINK_WORDS = { explain: /\b(?:because|so|therefore|hence|thus|since|as|due to|means?|meaning|leads?|leading|causes?|causing|results?|resulting|which|allows?|allowing|to)\b|→|=>/i,
  compare: /\b(?:whereas|while|whilst|but|both|however|than|unlike|neither|same|different|similar|compared|only|more|less|fewer|higher|lower)\b/i };
const topicWords = {};
function lessonTerms(id) {
  const L = LESSONS[id]; if (!L) return [];
  return topicWords[id] ||= termsIn([...(L.terms || []), ...(L.notes || []), ...L.questions.flatMap(q => q.ms || [])].join(" "));
}
// The share of one mark-scheme point's key terms that are in the answer (the better version of "a or b").
function termShare(point, roots) {
  const ways = String(point).split(/\s\/\s|\bOR\b|\bor\b|;/).map(termsIn).filter(w => w.length >= 2), whole = termsIn(point);
  return Math.max(0, ...[whole, ...ways].filter(w => w.length).map(w => w.filter(r => hasTerm(r, roots)).length / w.length));
}
// What the app can tell about the final number: right, wrong, or how it's wrong.
function finalState(q, text) {
  const c = q.check || {}, typed = /(?:^|\n)Final answer: ([^\n]*)$/.exec(String(text))?.[1];
  if (typed && q.check) {
    const r = c.unit !== undefined && typeof checkPhysics === "function" ? checkPhysics(typed, c) : checkAnswer(typed, c);
    if (r.status === "partial") return "part";
    if (r.status === "right" || r.status === "power" || r.status === "sign" || r.status === "unit") return r.status;
    if (r.status !== "wrong") return null;
  }
  // No answer built in to check against: the value on the last calculation line of the mark scheme.
  const line = q.check ? null : q.ms.map(String).filter(m => pointFound(m, "").num).pop();
  const single = line ? numbersIn(/=\s*[^=]*$/.exec(line)[0])[0] : c.v?.length === 1 && typeof c.v[0] === "number" ? c.v[0] : null;
  if (single === null) return typed && q.check ? "wrong" : null;
  const src = typed ?? text, nums = numbersIn(src), last = nums[nums.length - 1];
  if (last === undefined) return typed ? "wrong" : null;
  if ((typed ? [last] : nums).some(n => sameNumber(n, Math.abs(single)))) return "right";
  // numbersIn reads sizes only, so a wrong sign is left to the checkers above.
  return numberSlip(last, Math.abs(single)) || "wrong";
}
function lossFacts(id, q, text, got, ticks, cf = null, more = {}) {
  const roots = termsIn(text), given = termsIn(q.q), kind = qKindOf(q), ms = q.ms.map(String);
  const numeric = !!q.check || ["calc", "method"].includes(kind) || ms.some(m => pointFound(m, "").num);
  // With a level-marked or "any 3 from 5" scheme, only as many points as marks were lost.
  const lost = ms.map((m, i) => i).filter(i => !ticks?.includes(i)), inWords = lost.filter(i => !/→|⇌/.test(ms[i]) && !pointFound(ms[i], "").num && termsIn(ms[i]).length);
  const near = inWords.map(i => termShare(ms[i], roots)).sort((a, b) => b - a).slice(0, Math.max(1, q.marks - got));
  const own = roots.filter(r => !hasTerm(r, given)), ask = commandOf(q.q);
  return { empty: isNoAnswer(text), got, max: q.marks, numeric, final: finalState(q, text), near, rev: inWords.some(i => reversedPoint(ms[i], text)),
    words: wordsOf(text).length, topic: own.filter(r => lessonTerms(id).includes(r)).length,
    ask: LINK_WORDS[ask] ? ask : null, linked: LINK_WORDS[ask]?.test(text) ?? true,
    knew: new Set((state.history[id] || []).filter(e => e.d < todayStr() && e.p >= 67).map(e => e.d)).size, sure: cf, kind, timed: false, help: 0, ...more };
}
// What the student has said so far: it tilts later guesses.
function causeCounts() {
  const n = {};
  for (const x of Object.values(state.lost || {})) if (x.s) n[x.s] = (n[x.s] || 0) + 1;
  return n;
}

/* ---------- Saving and correcting ---------- */
function noteLoss(key, id, q, text, got, ticks = [], cf = null, more = {}) {
  const all = state.lost ||= {}, old = all[key];
  // Full marks with help is still something to fix (js/mistakes.js); full marks without it isn't.
  if (got >= q.marks && !more.help) { delete all[key]; return null; }
  const f = lossFacts(id, q, text, got, ticks, cf, more), r = got >= q.marks ? { c: null, p: 0, why: [] } : diagnoseCause(f, causeCounts()), k = classifyMistake(f, r);
  // Marked again: the guess is made afresh, but what the student said stays.
  all[key] = { at: Date.now(), d: old?.d || todayStr(), n: q.marks - got, of: q.marks, g: r.c, p: r.p, w: r.c ? r.why : [], ...(k ? { k } : {}), ...(more.help ? { h: more.help } : {}), ...(old?.s ? { s: old.s } : {}), ...(old?.ks ? { ks: old.ks } : {}) };
  trimLost(state);
  return all[key];
}
// From a saved first answer (js/marking.js), once it has a mark.
function noteTryLoss(tryKey, ticks = [], cf = null) {
  const t = state.tries?.[tryKey]; if (!t || t.got === undefined) return null;
  const qid = tryKey.slice(0, tryKey.lastIndexOf("@")), id = lossPoint(qid), q = LESSONS[id]?.questions[qid.slice(id.length + 1)];
  if (!q || t.s === "place") return null;   // the placement check asks about things not learnt yet
  const x = noteLoss(tryKey, id, q, t.a, t.got, ticks, cf, { timed: ["timed", "mock"].includes(t.s), help: t.h || 0 });
  if (x) x.d = t.d || x.d;
  return x;
}
function trimLost(s) {
  const keys = Object.keys(s.lost || {}); if (keys.length <= LOST_MAX) return;
  keys.sort((a, b) => s.lost[a].at - s.lost[b].at).slice(0, keys.length - LOST_MAX).forEach(k => delete s.lost[k]);
}
function sayCause(key, c) {
  const x = state.lost?.[key]; if (!x || !CAUSES[c]) return;
  x.s = c; if (x.ks && MISTAKES[x.ks].cause !== c) delete x.ks; x.at = Date.now(); save();
}

/* ---------- The route ---------- */
function losses({ days = CAUSE.days, from = days, subjectKey = null, ids = null } = {}) {
  const lo = addDays(todayStr(), -from + 1), hi = addDays(todayStr(), days - from);
  return Object.entries(state.lost || {}).map(([key, x]) => ({ key, id: lossPoint(key), c: causeOfLoss(x), n: x.n, d: x.d, at: x.at }))
    .filter(x => x.n > 0 && x.d >= lo && x.d <= hi && pointInfo(x.id) && (!subjectKey || pointInfo(x.id).subjectKey === subjectKey) && (!ids || ids.includes(x.id)));
}
// Put right since: a written answer of 67% or more on a later day.
const lossCleared = (x) => (state.history[x.id] || []).some(e => e.d > x.d && counted(e) >= 67 && (e.q !== undefined || e.s === "real"));
// Why this point was last missed, if that hasn't been put right yet.
function routeFor(id) {
  const open = settleCauses(losses({ ids: [id] })).filter(x => x.c && !lossCleared(x)).sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : a.at - b.at));
  return open.pop()?.c || null;
}
const ROUTE_FITS = {
  calc: (q) => !!q.check || ["calc", "method"].includes(qKindOf(q)),
  word: (q) => !q.check && ["explain", "describe", "compare", "recall", "evaluate", "practical"].includes(qKindOf(q)),
  read: (q) => !!commandOf(q.q)
};
// A question on this point that practises the cause: one you haven't met if there is one. Null if none fits.
function questionForCause(id, c, { avoid, used = [] } = {}) {
  const fits = ROUTE_FITS[c]; if (!fits) return null;
  const qs = LESSONS[id].questions, v = newVariant(id);
  const open = qs.map((_, i) => i).filter(i => !qs[i].later && String(i) !== String(avoid) && !used.includes(i) && fits(qs[i]) && followsOn(LESSONS[id], i) === null);
  const fresh = open.filter(i => unseenQuestion(id, i));
  if (v && !used.includes(v) && fits(qs[v]) && (!fresh.length || Math.random() < 0.5)) return v;
  if (fresh.length) return fresh[0];
  const last = (i) => (state.history[id] || []).filter(e => e.q === i).map(e => e.d).sort().pop() || "";
  return open.sort((a, b) => last(a).localeCompare(last(b)))[0] ?? null;
}
// Shown with the question, before answering. Kept to one line: a habit to copy in the exam.
const ROUTE_HINT = {
  calc: "Last time the method was fine and the numbers slipped. Write each step with its unit, then check the size, sign and unit before you lock it in.",
  word: (q) => `Last time the idea was there but the wording lost marks. ${plural(q.marks, "mark")} means ${plural(q.marks, "separate point")}: use the exact term for each.`,
  read: "Last time the answer didn't match the question. Find the command word, then say to yourself what it wants."
};
function routeHintHtml(c, q) {
  const h = ROUTE_HINT[c]; if (!h) return "";
  return `<p class="route-hint"><strong>${CAUSES[c].name}:</strong> ${escapeHtml(typeof h === "function" ? h(q) : h)}</p>`;
}
// Misread before: choose what the question wants first. Three choices, always in the same order.
function commandChoices(q) {
  const right = commandOf(q.q); if (!right) return null;
  const near = { recall: ["describe", "explain"], describe: ["explain", "compare"], explain: ["describe", "recall"], compare: ["describe", "explain"], calc: ["describe", "explain"], evaluate: ["describe", "compare"] }[right];
  return { right, keys: Object.keys(COMMANDS).filter(k => k === right || near.includes(k)) };
}

/* ---------- One short set on the cause that costs the most ---------- */
const CAUSE_SET = 3;
const causePoints = (ids) => ids.filter(id => LESSONS[id] && lessonStudied(id) && urgency(pointInfo(id).unit.code) > 0);
const causeScope = () => { const subs = focusActive() ? focusSubjects() : Object.keys(board().subjects).filter(k => !scope() || k === scope()); return (x) => subs.includes(pointInfo(x.id).subjectKey); };
// Up to yesterday, so the list you started the day with doesn't grow as you work through it.
const settledLosses = () => losses({ from: CAUSE.days + 1 }).filter(causeScope()).filter(x => causePoints([x.id]).length);
function causePlan() {
  const all = settledLosses(), m = causeTotals(all), c = causeToFix(m, state.causeSets, (d) => daysBetween(d, todayStr()));
  if (!c) return null;
  const b = m.by[c], open = settleCauses(all).filter(x => x.c === c && !lossCleared(x));
  const marks = {}; open.forEach(x => { marks[x.id] = (marks[x.id] || 0) + x.n; });
  const ids = Object.keys(marks).filter(id => c === "know" ? id !== nextFocusLesson() : LESSONS[id].questions.some(ROUTE_FITS[c]) || questionForCause(id, c) !== null).sort((a, z) => marks[z] * examWeight(z) - marks[a] * examWeight(a));
  return ids.length ? { c, ids, marks: b.marks, qs: b.qs, share: b.share } : null;
}
const CAUSE_STEP = {
  know: (p) => [`Learn again: ${LESSONS[p.ids[0]].title}`, "Most of your lost marks lately are things you didn't know yet, and this lesson cost the most. Go through it again, then one written question."],
  calc: (p) => ["Calculation slips: 3 questions with new numbers", `${plural(p.qs, "question")} lately lost marks to slips, not to the method. Practise the check at the end, and those marks come back.`],
  read: (p) => ["Read it right: 3 questions", `${plural(p.qs, "question")} lately went on answering something else. Say what the question wants before you answer.`],
  word: (p) => ["Exam wording: 3 questions", `${plural(p.qs, "question")} lately lost marks when you knew the idea. Practise one exact point for each mark.`]
};
// Today's list: the set itself, or a tick once it's done today.
function causeStep(t = todayStr()) {
  const done = Object.entries(state.causeSets || {}).find(([c, s]) => s.d === t && CAUSES[c]);
  if (done) { const [c, s] = done, relearn = c === "know" && LESSONS[s.id];
    const finished = !relearn || fixedToday(s.id, t);
    return { k: "cause", key: c, done: finished, label: relearn ? `Learn again: ${LESSONS[s.id].title}` : `${CAUSES[c].name}: set done`, why: finished ? "" : "Finish with one written question on it." }; }
  const p = causePlan(); if (!p) return null;
  const [label, why] = CAUSE_STEP[p.c](p);
  return { k: "cause", key: p.c, done: false, label, why };
}
function startCauseSet(c) {
  const t = todayStr(), s = state.causeSets?.[c];
  if (c === "know") {
    const again = s?.d === t && LESSONS[s.id] ? s.id : null, p = again ? null : causePlan(), id = again || (p?.c === "know" ? p.ids[0] : null);
    if (!id) return;
    // Opened today already: the lesson has been gone through, so the written question is what's left.
    if (again) return startQuiz({ mode: "smart", items: [{ type: "slot", pointId: id, written: true }], subjectKey: pointInfo(id).subjectKey });
    (state.causeSets ||= {}).know = { d: t, id }; save();
    if (scope() && scope() !== pointInfo(id).subjectKey) setScope(pointInfo(id).subjectKey);
    if (hasQuiz(id)) quizOpen[id] = true; else if (hasTeach(id)) lessonMode[id] = "learn";
    return openLesson(id);
  }
  const p = causePlan(); if (!p || p.c !== c) return;
  const items = Array.from({ length: CAUSE_SET }, (_, i) => ({ type: "slot", pointId: p.ids[i % p.ids.length], mode: "recall", route: c }));
  startQuiz({ mode: "mistakes", items, cause: c, subjectKey: scope() });
}
function causeSetDone(c, got, max) { (state.causeSets ||= {})[c] = { d: todayStr(), got, max }; }

/* ---------- On screen ---------- */
const CAUSE_NEXT = {
  know: "Next: this comes back to recall from memory. If it keeps costing marks, the route sends you back to its lesson.",
  calc: "Next: this comes back with new numbers. The lesson stays as learnt.",
  read: "Next: this comes back, and you'll say what it asks for before you answer.",
  word: "Next: this comes back as a written question, with a reminder to use exact terms."
};
function causeHtml(key) {
  const x = state.lost?.[key]; if (!x) return "";
  if (!x.n) return "";
  const c = causeOfLoss(x), marks = plural(x.n, "mark");
  const head = x.s ? `<strong>${CAUSES[x.s].label}.</strong> ${x.s === x.g ? "" : "Thanks, noted."}` : x.g ? `<strong>Most likely: ${CAUSES[x.g].label.toLowerCase()}.</strong> ${escapeHtml(x.w.map(w => CAUSE_WHY[w]).filter(Boolean).join(" "))}` : `<strong>I can't tell from your answer.</strong> Which was it?`;
  return `<div class="cause-box" data-cause-box="${escapeHtml(key)}"><p class="explain-label">Why ${x.n === 1 ? "this mark was" : `these ${marks} were`} lost</p>
    <p role="status">${head}</p>${mistakeKind(x) ? `<p><strong>${MISTAKES[mistakeKind(x)].label}:</strong> ${MISTAKES[mistakeKind(x)].fix}</p>` : ""}
    <div class="conf-row" role="group" aria-label="Why were the marks lost?">${x.s || !x.g ? "" : `<span class="muted">Is that right?</span>`}
      ${CAUSE_KEYS.map(k => `<button type="button" class="conf-btn ${c === k ? (x.s ? "on" : "guess") : ""}" data-cause="${k}" aria-pressed="${x.s === k}">${CAUSES[k].label}</button>`).join("")}</div>
    ${c ? `<p class="muted small">${CAUSE_NEXT[c]}</p>` : ""}</div>`;
}
// A line for a mock's results: where the marks went, by cause.
function causeLine(keys) {
  const t = causeTotals(keys.map(k => [k, state.lost?.[k]]).filter(([, x]) => x).map(([k, x]) => ({ c: causeOfLoss(x), n: x.n, id: lossPoint(k), d: x.d })));
  const bits = CAUSE_KEYS.filter(k => t.by[k].marks).sort((a, b) => t.by[b].marks - t.by[a].marks).map(k => `${CAUSES[k].label.toLowerCase()} ${t.by[k].marks}`);
  if (!bits.length && !t.unsure) return "";
  return `<p><strong>Why written marks went:</strong> ${bits.length ? bits.join(", ") + "." : ""} ${t.unsure ? `${plural(t.unsure, "question")} I couldn't tell.` : ""} <span class="muted">Open an answer below to correct any of these.</span></p>`;
}
function causeCard() {
  const subj = insightsFilter.subject === "all" ? null : insightsFilter.subject, all = losses({ subjectKey: subj }), m = causeTotals(all), rows = CAUSE_KEYS.filter(k => m.by[k].qs).sort((a, b) => m.by[b].marks - m.by[a].marks);
  const asked = all.filter(x => !x.c && state.lost[x.key]).sort((a, b) => b.at - a.at).slice(0, 3);
  const said = Object.values(state.lost || {}).filter(x => x.s && x.g), right = said.filter(x => x.s === x.g).length;
  const top = rows[0], pattern = top && m.by[top].qs >= CAUSE.minQs && m.by[top].share >= CAUSE.minShare;
  const does = { know: "So the route sends you back to those lessons first, then asks for them from memory.", calc: "So those points come back with new numbers, and their lessons aren't repeated.", read: "So those questions ask what's wanted before you answer.", word: "So those points come back as written questions, one exact point for each mark." };
  return `<div class="card" id="ins-causes"><h3>Why you lose marks</h3>
    <p class="muted">Written answers from the last ${CAUSE.days} days. These are best guesses from your answer and the mark scheme, and yours wins if you correct one.</p>
    ${rows.length ? `<p>${pattern ? `<strong>Mostly: ${CAUSES[top].name.toLowerCase()}</strong> (${m.by[top].marks} of ${plural(m.marks, "mark")}). ${does[top]}` : "No clear pattern yet, so each point is handled on its own."}</p>
    <div class="hchart">${rows.map(k => `<div class="hrow"><span class="hlabel">${CAUSES[k].name}</span><div class="hbar" data-tip="<b>${CAUSES[k].name}</b><br>${plural(m.by[k].marks, "mark")} on ${plural(m.by[k].qs, "question")}"><span class="c-bar" style="width:${Math.max(2, m.by[k].share * 100)}%"></span></div><span class="hval">${m.by[k].marks}</span></div>`).join("")}</div>`
      : asked.length ? "" : `<p class="muted">Nothing to show yet. Each time a written answer drops marks, its likely cause appears here.</p>`}
    ${asked.length ? `<details class="cause-ask"><summary>${plural(m.unsure, "answer")} I couldn't tell: say which it was</summary>${asked.map(x => { const q = LESSONS[x.id]?.questions[x.key.slice(x.id.length + 1, x.key.lastIndexOf("@"))];
      return `<div class="cause-item"><p><strong>${escapeHtml(LESSONS[x.id].title)}</strong> <span class="muted">${niceDate(x.d)}</span></p>${q ? `<div class="q">${questionHtml(q)}</div>` : ""}${state.tries?.[x.key]?.a ? `<p class="muted small">You wrote: ${escapeHtml(state.tries[x.key].a.slice(0, 300))}</p>` : ""}${causeHtml(x.key)}</div>`; }).join("")}</details>` : ""}
    ${said.length >= 5 ? `<p class="muted small">You've checked ${said.length} guesses, and ${right} were right. Your corrections make the next ones better.</p>` : ""}</div>`;
}
function initLostMarks() {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cause]"), box = b?.closest("[data-cause-box]"); if (!box) return;
    const key = box.dataset.causeBox;
    sayCause(key, b.dataset.cause);
    box.outerHTML = causeHtml(key);
    document.querySelector(`[data-cause-box="${CSS.escape(key)}"] [data-cause="${b.dataset.cause}"]`)?.focus({ preventScroll: true });
  });
}
