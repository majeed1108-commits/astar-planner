/* =======================================================================
   ATTEMPTS (v7): one honest record for every written answer.

   Two things used to be impossible to tell apart: "got it wrong" and "needed
   help". Now every locked first answer also says how much help was used, what
   you claimed, what the check said, and what finally counted.

   Stored on state.tries (js/marking.js) so nothing is kept twice. attemptOf(key)
   gives the full record:
     { id, pointId, questionId, firstAnswer, lockedAt, revealedAt, selfMark,
       helpUsed: none | hint | worked-example | answer-shown, corrections: [..],
       finalMark, max, flag: overGenerous | tooHarsh | clean,
       reason: blank | wrong | helped | null, v }

   What an answer is allowed to change:
     unassisted        -> history, mastery and the spaced-repetition engine (core.js)
     helped (any level)-> none of those. It books what comes next instead:
        hint                          -> an unassisted retest tomorrow (within 48 hours)
        worked example, answer shown  -> "relearn": the lesson again, then a retest
   Only a right answer without help, on a later day, closes a retest or relearn.

   state.helpOpen = { qid: { l: level, at } }   help opened before the answer was locked
   state.retest   = { pointId: { k: "retest" | "relearn", due, d, at, l, q, done? } }
   state.reports  = { key: { at, what } }       "marking looks wrong"
   ======================================================================= */
const ATTEMPT_V = 4;
const HELP_LEVELS = ["none", "hint", "worked-example", "answer-shown"];
const HELP_NAME = ["No help", "A hint", "A worked example", "The answer"];
const RELIABLE = { prior: 4, low: 0.7, auditWeekly: 5 };

/* ---------- The record ---------- */
function attemptOf(key) {
  const t = state.tries?.[key]; if (!t) return null;
  const questionId = key.slice(0, key.lastIndexOf("@")), pointId = questionId.split("#")[0], marked = t.got !== undefined, help = t.h || 0;
  const final = !marked ? null : t.c !== undefined ? Math.round(t.c * t.max / 100) : t.got;
  return { id: key, pointId, questionId, firstAnswer: t.a, lockedAt: t.at, revealedAt: t.rev || null, selfMark: t.self ?? (marked && !t.auto ? t.got : null),
    helpUsed: HELP_LEVELS[help], corrections: t.fx?.length ? t.fx.slice() : t.fix ? [{ at: null, text: t.fix }] : [], finalMark: final, max: t.max ?? null,
    flag: t.flag || "clean", reason: !marked ? null : isNoAnswer(t.a) ? "blank" : help ? "helped" : final < t.max ? "wrong" : null, v: t.v || 3 };
}
const attemptsFor = (id) => Object.keys(state.tries || {}).filter(k => k.startsWith(id + "#") && state.tries[k].got !== undefined);

/* ---------- Help ---------- */
// Help opened in the last day counts for the next answer to that question; older help has been forgotten.
const helpOpen = (qid) => { const h = state.helpOpen?.[qid]; return h && Date.now() - h.at < 86400000 ? h.l : 0; };
function useHelp(qid, l) {
  const old = helpOpen(qid), id = qid.split("#")[0];
  (state.helpOpen ||= {})[qid] = { l: Math.max(old, l), at: Date.now() };
  logEvent("help", { id, q: qid.slice(id.length + 1), l: HELP_LEVELS[l] });
  save();
}
const helpExtra = (key) => { const l = state.tries?.[key]?.h; return l ? { hp: l } : {}; };

// A helped answer: real practice, so it counts as activity, but it proves nothing yet.
function recordHelped(id, got, max, source, extra, how) {
  const info = pointInfo(id);
  bookRetest(id, extra.hp, extra.q);
  logActivity({ questions: 1, marks: got, max, subjectKey: info?.subjectKey });
  if (how && typeof logEvent === "function") logEvent("ans", { id, s: source, got, max, q: extra.q, cf: extra.cf, hp: extra.hp, ...how });
}
function bookRetest(id, l, q, t = todayStr()) {
  const old = openRetest(id), k = l >= 2 || old?.k === "relearn" ? "relearn" : "retest";
  (state.retest ||= {})[id] = { k, due: addDays(t, 1), d: t, at: Date.now(), l: Math.max(l, old?.l || 0), q };
}
const openRetest = (id) => { const r = state.retest?.[id]; return r && !r.done ? r : null; };
const retestDue = (id, t = todayStr()) => { const r = openRetest(id); return !!r && r.due <= t; };
const relearnIds = (t = todayStr()) => Object.keys(state.retest || {}).filter(id => openRetest(id)?.k === "relearn" && retestDue(id, t) && LESSONS[id] && pointInfo(id)).sort((a, b) => impact(b) - impact(a));
// After an unassisted answer: a right written one on a later day closes it, a wrong one means relearning.
function settleRetest(id, p, extra, source, t = todayStr()) {
  const r = openRetest(id); if (!r || t <= r.d) return;
  const written = extra.q !== undefined || source === "real"; if (!written) return;
  if (p >= 67 && !extra.u) state.retest[id] = { ...r, done: t, at: Date.now() };
  else state.retest[id] = { ...r, k: "relearn", due: addDays(t, 1), at: Date.now() };
}

/* ---------- "Stuck?" ---------- */
// The hint is built from the question's own mark scheme and lesson: a nudge, never the answer.
function hintFor(id, q) {
  const L = LESSONS[id], out = [], want = commandOf(q.q);
  if (want) out.push(`${COMMANDS[want][1]}. ${plural(q.marks, "mark")} here means ${plural(q.marks, q.check ? "step" : "separate point")}.`);
  const given = termsIn(q.q), need = (L.terms || []).filter(t => { const r = termsIn(t); return r.length && r.some(x => q.ms.some(m => termsIn(m).some(y => hasTerm(x, [y])))) && !r.every(x => hasTerm(x, given)); }).slice(0, 2);
  if (need.length) out.push(`Use ${need.length > 1 ? "these ideas" : "this idea"}: ${need.map(t => t.split(/[:=(]/)[0].trim()).join(" and ")}.`);
  if (q.check?.hint) out.push(`Give the answer ${q.check.hint.startsWith("in ") ? "" : "as "}${q.check.hint}.`.replace("as as", "as"));
  if (!out.length || (out.length === 1 && want)) out.push(`Go back to the main idea of this lesson: ${L.title}. What does it say happens, and why?`);
  return out;
}
// A worked example on the same idea: the lesson's own, or its notes closest to this question.
function exampleFor(id, q) {
  const L = LESSONS[id];
  if (L.examples?.length) return workedExampleHtml(L.examples.slice().sort((a, b) => overlap(b.q, q.q) - overlap(a.q, q.q))[0]);
  const notes = (L.notes || []).slice().sort((a, b) => overlap(b, q.q + " " + q.ms.join(" ")) - overlap(a, q.q + " " + q.ms.join(" "))).slice(0, 3);
  return `<div class="box example"><strong>The idea, explained</strong>${listHtml(notes)}</div>`;
}
const overlap = (a, b) => { const x = termsIn(a), y = termsIn(b); return x.filter(r => hasTerm(r, y)).length; };
function stuckHtml(qid) {
  const id = qid.split("#")[0], q = LESSONS[id].questions[qid.slice(id.length + 1)], l = helpOpen(qid);
  return `<details class="stuck" data-stuck="${escapeHtml(qid)}" ${l ? "open" : ""}><summary>Stuck?</summary>
    ${l >= 1 ? `<div class="box tip"><strong>Hint</strong>${listHtml(hintFor(id, q))}</div>` : ""}
    ${l >= 2 ? exampleFor(id, q) : ""}
    <p class="muted small">${l ? `Help used: ${HELP_NAME[l].toLowerCase()}. ${l === 1 ? "You'll get a similar question without help tomorrow." : "This will come back as something to learn again, then a question without help."}` : "Using help is fine. It just isn't counted as knowing it yet, so a question without help follows."}</p>
    <div class="row">${l < 1 ? `<button type="button" class="btn" data-help="1">Give me a hint</button>` : ""}${l < 2 ? `<button type="button" class="btn" data-help="2">Show a worked example</button>` : ""}<button type="button" class="btn ghost" data-help="3">Show the answer</button></div></details>`;
}

/* ---------- Marked by the app ---------- */
// Full marks or none that the app can settle alone: a calculation whose checked final answer is right and whose
// scheme is all numbers, or a 1-mark numeric answer. Anything in words is for the student to mark.
function autoMark(q, text, right) {
  if (q.levels) return null;
  // No answer built in: the last number written against the last line of an all-numbers mark scheme.
  if (!q.check) { const last = numbersIn(text).pop(), want = q.ms.every(m => pointFound(m, "").num) ? numbersIn(/=\s*[^=]*$/.exec(q.ms[q.ms.length - 1])[0])[0] : undefined; right = last !== undefined && want !== undefined && sameNumber(last, want) ? true : null; }
  if (right === null || right === undefined) return null;
  if (right === true && q.ms.every(m => pointFound(m, "").num || /[=→×÷]/.test(m)) && !/show that|explain|state|why/i.test(q.q)) return q.marks;
  if (q.marks === 1 && right === false) return 0;
  return null;
}

function autoTry(key, got, max) { Object.assign(state.tries[key], { got, max, rev: Date.now(), auto: 1, flag: "clean" }); if (got < max || state.tries[key].h) noteTryLoss(key); save(); }
// Was this the first time the question was met? The attempt being marked doesn't count as having seen it.
function firstMeeting(id, qi, key) {
  const t = state.tries[key], got = t?.got; if (!t) return 0;
  delete t.got; const un = unseenQuestion(id, qi) ? 1 : 0; if (got !== undefined) t.got = got;
  return un;
}
const helpedText = (l) => l === 1 ? "You used a hint, so this isn't counted as known yet. A question on it without help comes tomorrow." : `You used ${l === 2 ? "a worked example" : "the answer"}, so this is down to learn again, then try without help.`;
const helpedLine = (key) => { const l = state.tries?.[key]?.h; return l ? `<p class="helped-note">${helpedText(l)}</p>` : ""; };

/* ---------- "Marking looks wrong", and the weekly check ---------- */
function doubtHtml(key) {
  if (!key) return "";
  return state.reports?.[key] ? `<p class="muted small" role="status">Noted. It's waiting in Insights, under Marking.</p>` : `<button type="button" class="link small" data-doubt="${escapeHtml(key)}">Marking looks wrong?</button>`;
}
const needsAudit = (key) => { const t = state.tries[key]; return t.got !== undefined && !t.aud && (!!state.reports?.[key] || !!t.u || (t.max >= 4 && t.flag && t.flag !== "clean")); };
// This week's list: everything reported first, then the answers the check disagreed with, newest first.
function auditQueue(n = RELIABLE.auditWeekly) {
  const all = Object.keys(state.tries || {}).filter(k => needsAudit(k) && questionOf(k)).sort((a, b) => !!state.reports?.[b] - !!state.reports?.[a] || state.tries[b].at - state.tries[a].at);
  const ws = weekStart(), did = Object.values(state.tries || {}).filter(t => t.aud && t.aud.d >= ws).length;
  const reported = all.filter(k => state.reports?.[k]).length;
  return { all, now: all.slice(0, Math.max(reported, n - did, 0)), did };
}
const questionOf = (key) => { const qid = key.slice(0, key.lastIndexOf("@")), id = qid.split("#")[0]; return LESSONS[id]?.questions[qid.slice(id.length + 1)] || null; };
/* The result of looking again. A changed mark corrects the stored answer. The review engine isn't re-run on
   the past: if the true mark is lower, the point simply comes back tomorrow. */
function auditAttempt(key, got) {
  const t = state.tries[key], id = key.split("#")[0], qi = key.slice(id.length + 1, key.lastIndexOf("@")), from = t.got;
  got = clamp(Math.round(got), 0, t.max);
  t.aud = { d: todayStr(), from, to: got };
  if (got !== from) {
    t.got = got; delete t.c; delete t.u; t.flag = from > got ? "overGenerous" : "tooHarsh";
    const e = (state.history[id] || []).slice().reverse().find(x => String(x.q) === qi && x.d === t.d);
    if (e) { e.p = Math.round(got / t.max * 100); delete e.c; delete e.u; e.rm = todayStr(); }
    if (state.scores[`${id}#${qi}`] !== undefined) state.scores[`${id}#${qi}`] = got;
    const s = state.srs[id]; if (got < from && s?.due > addDays(todayStr(), 1)) { s.due = addDays(todayStr(), 1); s.interval = Math.max(1, daysBetween(s.last, s.due)); }
    if (got >= t.max && !t.h) delete state.lost?.[key]; else noteTryLoss(key);
  }
  logEvent("audit", { id, q: qi, from, to: got }); save();
}
/* How far your own marks on a point can be trusted, 0 to 1. Starts at 1 and falls with marks the check disagreed
   with (half) and marks changed on a second look (full). */
function markReliability(id) {
  let n = RELIABLE.prior, good = RELIABLE.prior;
  for (const k of attemptsFor(id)) { const t = state.tries[k]; if (t.auto || isNoAnswer(t.a)) continue; n++; good += t.aud ? (t.aud.from === t.aud.to ? 1 : 0) : t.flag && t.flag !== "clean" ? 0.5 : 1; }
  return good / n;
}
// How much one stored answer weighs in mastery: app-marked answers fully, your own by how reliable they've been,
// and marks from before v7, which nothing checked, by half.
const SELF_MARKED = ["lesson", "quiz", "timed", "review", "mock", "place", "card", "feed"];
const selfMarked = (e) => SELF_MARKED.includes(e.s) && !e.am;
const trustOf = (e, rel) => (e.lt ? 0.5 : 1) * (selfMarked(e) ? rel : 1);

/* ---------- The Marking page (Insights > Marking) ---------- */
let auditPick = {};
function renderMarking() {
  const a = auditQueue(), keys = Object.keys(state.tries || {}).filter(k => state.tries[k].got !== undefined), v4 = keys.map(attemptOf);
  const helped = v4.filter(x => x.helpUsed !== "none").length, blank = v4.filter(x => x.reason === "blank").length, gen = v4.filter(x => x.flag === "overGenerous").length, harsh = v4.filter(x => x.flag === "tooHarsh").length;
  const noisy = [...new Set(keys.map(k => k.split("#")[0]))].filter(id => LESSONS[id] && pointInfo(id)).map(id => [id, markReliability(id)]).filter(([, r]) => r < 0.95).sort((x, y) => x[1] - y[1]).slice(0, 6);
  const other = Object.entries(state.reports || {}).filter(([k]) => !state.tries?.[k]).slice(-5);
  $("marking").innerHTML = `<div class="card"><h3>Can your marks be trusted?</h3>
    <p class="muted">Every review and level is built on these marks, so a few are worth a second look each week.</p>
    ${keys.length ? `<div class="stats">${statTile(keys.length, "Locked answers", "written first, then marked")}${statTile(helped, "With help", "kept out of mastery")}${statTile(blank, "Left blank", "scored 0, and say so")}${statTile(gen, "Looked generous", "")}${statTile(harsh, "Looked harsh", "")}</div>` : `<p>No written answers yet. Once you lock in your first one, it shows here.</p>`}
    ${noisy.length ? `<h4>Topics where your marks have been less reliable</h4><ul class="list">${noisy.map(([id, r]) => `<li><span class="grow-1">${escapeHtml(LESSONS[id].title)}</span><span class="muted">${pct(r)}% reliable, so it counts for less</span></li>`).join("")}</ul>` : ""}</div>
    <div class="card"><h3>Look again</h3>${a.now.length ? `<p class="muted">${plural(a.now.length, "answer")} this week, out of ${a.all.length} where the app's check disagreed, or you said the mark looked wrong.</p>${a.now.map(auditItemHtml).join("")}` : `<p class="muted">${a.did ? `${plural(a.did, "answer")} checked this week. That's enough.` : "Nothing to check. Answers land here when the app disagrees with a mark, or when you press “Marking looks wrong?”."}</p>`}</div>
    ${other.length ? `<div class="card"><h3>Questions you reported</h3><ul class="list">${other.map(([k, r]) => `<li><span class="grow-1">${escapeHtml(r.what || k)}</span><span class="muted">${niceDate(r.d)}</span></li>`).join("")}</ul><p class="muted small">Kept on this device, and included in your backup.</p></div>` : ""}`;
}
function auditItemHtml(key) {
  const x = attemptOf(key), q = questionOf(key), n = auditPick[key] ?? state.tries[key].got;
  return `<article class="audit-item" data-audit="${escapeHtml(key)}"><p class="eyebrow">${escapeHtml(LESSONS[x.pointId].title)} · ${niceDate(state.tries[key].d)}${state.reports?.[key] ? " · you reported this" : x.flag === "clean" ? "" : x.flag === "overGenerous" ? " · looked generous" : " · looked harsh"}</p>
    <div class="q-text">${questionHtml(q)} <span class="marks">[${q.marks}]</span></div>
    <div class="first-answer"><p class="eyebrow">Your first answer</p><p class="fa-text">${escapeHtml(x.firstAnswer).replace(/\n/g, "<br>") || "Left empty"}</p></div>
    <div class="ms"><strong>Mark scheme</strong>${listHtml(q.ms)}</div>
    <div class="score" role="group" aria-label="What should the mark be?">What should it be? ${Array.from({ length: x.max + 1 }, (_, i) => `<button type="button" class="score-btn ${i === n ? "on" : ""}" data-audit-pick="${i}" aria-pressed="${i === n}">${i}</button>`).join("")}</div>
    <div class="row"><button type="button" class="btn primary" data-audit-save="1">${n === state.tries[key].got ? `${n} of ${x.max} was right` : `Change it to ${n} of ${x.max}`}</button></div></article>`;
}

function initAttempts() {
  document.addEventListener("click", (e) => {
    const h = e.target.closest("[data-help]"), d = e.target.closest("[data-doubt]"), au = e.target.closest("[data-audit-pick],[data-audit-save]");
    if (d) {
      const key = d.dataset.doubt, t = state.tries?.[key];
      (state.reports ||= {})[key] = { at: Date.now(), d: todayStr(), what: d.dataset.what || (t ? "" : key) };
      if (t) delete t.aud;
      save(); d.outerHTML = doubtHtml(key); return;
    }
    if (h) {
      const qid = h.closest("[data-stuck]").dataset.stuck, l = Number(h.dataset.help), inQuiz = !!h.closest("#quiz-area");
      const box = inQuiz ? $("quiz-answer") : document.querySelector(`[data-answer="${CSS.escape(qid)}"]`);
      if (inQuiz) quiz.draft = box?.value ?? quiz.draft; else if (box) state.answers[qid] = box.value;
      useHelp(qid, l);
      // The answer: whatever is written now is locked as the first answer before the mark scheme opens.
      if (l === 3) return inQuiz ? lockQuizAnswer() : lockLessonAnswer(qid);
      inQuiz ? renderQuizItem() : renderLesson();
      document.querySelector(`[data-stuck="${CSS.escape(qid)}"] summary`)?.focus({ preventScroll: true });
      return;
    }
    if (au) {
      const key = au.closest("[data-audit]").dataset.audit;
      if (au.dataset.auditPick !== undefined) auditPick[key] = Number(au.dataset.auditPick);
      else { auditAttempt(key, auditPick[key] ?? state.tries[key].got); delete auditPick[key]; delete state.reports?.[key]; save(); toast("Checked. Thank you."); }
      renderMarking();
    }
  });
  // A correction is added to the list when you leave the box; the first answer never changes.
  document.addEventListener("change", (e) => {
    const k = e.target.dataset?.fix, t = k && state.tries?.[k], text = e.target.value?.trim();
    if (!t || !text || t.fx?.[t.fx.length - 1]?.text === text) return;
    (t.fx ||= []).push({ at: Date.now(), text: text.slice(0, TRIES.text) }); t.fx = t.fx.slice(-5); save();
  });
}
