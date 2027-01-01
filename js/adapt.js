/* -----------------------------------------------------------------------
   SELF-LEARNING COACH
   Runs on your device, offline. It never writes new content: it learns
   from your own answers which ways of studying work best for you, then
   re-orders and tunes what the app already has.

   1. Forgetting curve. When you come back to a point you knew, did you
      still know it? If you remember more than the 85% target, review gaps
      are stretched; if less, they are shortened.
   2. Study methods. Every study session is logged (method, minutes, points
      touched). When those points come up again on a later day, the session
      is scored: points still remembered per minute spent. A Thompson-
      sampling bandit uses these scores to choose the order of today's
      actions, while still trying the others now and then.
   3. Difficulty. Recent accuracy decides whether quizzes lean towards
      shorter questions and cards (build), a mix (balanced), or longer
      questions (stretch).
   Everything here is explainable: see "What I've learned about you".
   ----------------------------------------------------------------------- */

const ADAPT = {
  targetRecall: 0.85,      // aim to review when you'd still remember about 85%
  recallPass: 65,          // an answer of 65% or more counts as remembered
  forgetPrior: 10,         // pseudo-reviews at the target, so a few results can't swing it
  forgetMin: 0.6, forgetMax: 1.6,
  armPrior: 3,             // pseudo-sessions at the average for each method
  minToCompare: 3,         // matured sessions before a method is called "best"
  maxSessions: 300,
  idleGapMs: 10 * 60000,   // a gap longer than this counts as 2 minutes (you were away)
  windowDays: 90
};

const METHODS = {
  review:   { label: "Spaced reviews",          short: "spaced reviews" },
  mistakes: { label: "Mistake review",          short: "redoing mistakes" },
  lesson:   { label: "Lessons (read, then answer)", short: "lessons" },
  exam:     { label: "Exam-question quizzes",   short: "exam-question quizzes" },
  timed:    { label: "Timed questions",         short: "timed questions" },
  cards:    { label: "Recall cards",            short: "recall cards" },
  feed:     { label: "Swipe feed",              short: "the swipe feed" }
};
const LENGTH_BUCKETS = [
  { key: "short", label: "short (under 8 min)", max: 8, questions: 5 },
  { key: "medium", label: "medium (8 to 16 min)", max: 16, questions: 10 },
  { key: "long", label: "long (over 16 min)", max: Infinity, questions: 15 }
];
const lengthBucket = (min) => LENGTH_BUCKETS.find(b => min < b.max);

/* ---------- Small maths helpers (pure, testable) ---------- */
function seededRng(seedText) {
  let h = 1779033703 ^ seedText.length;
  for (let i = 0; i < seedText.length; i++) { h = Math.imul(h ^ seedText.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function gaussian(rng) { let u = 0; while (u === 0) u = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rng()); }
function sd(xs) { if (xs.length < 2) return 0; const m = mean(xs); return Math.sqrt(xs.reduce((a, x) => a + (x - m) ** 2, 0) / (xs.length - 1)); }

/* ---------- 1. Personal forgetting curve ----------
   Pairs of answers on the same point on different days, where the first
   answer showed you knew it. Recall R = share still known next time
   (with a prior at the target). With exponential forgetting, the gap that
   gives the target recall is gap × ln(target) / ln(R). */
function fitForgetting(history, sinceDate = null) {
  let n = 0, kept = 0;
  for (const h of Object.values(history || {})) {
    const hs = h.filter(e => !sinceDate || e.d >= sinceDate);
    for (let i = 1; i < hs.length; i++) {
      const a = hs[i - 1], b = hs[i];
      if (b.d <= a.d || a.p < ADAPT.recallPass) continue;
      n++; if (b.p >= ADAPT.recallPass) kept++;
    }
  }
  const recall = (kept + ADAPT.targetRecall * ADAPT.forgetPrior) / (n + ADAPT.forgetPrior);
  const r = clamp(recall, 0.05, 0.99);
  const mult = clamp(Math.log(ADAPT.targetRecall) / Math.log(r), ADAPT.forgetMin, ADAPT.forgetMax);
  return { n, kept, observed: n ? kept / n : null, recall, mult: Math.round(mult * 100) / 100 };
}

/* ---------- 2. Scoring sessions and the bandit ---------- */
// A session's reward = mastery gained per 10 minutes: for each point it
// touched, how well you knew it the next time it came up (on a later day)
// minus how well you knew it before the session. It only counts once at
// least half of its points have been seen again.
function sessionReward(sess, history) {
  const ids = sess.ids || [];
  if (!ids.length || !(sess.min > 0)) return null;
  let seen = 0, gain = 0;
  for (const id of ids) {
    const next = (history[id] || []).find(e => e.d > sess.d);
    if (next) { seen++; gain += next.p / 100 - (sess.pre?.[id] || 0); }
  }
  if (seen < Math.ceil(ids.length / 2)) return null;
  return (gain * ids.length / seen) / Math.max(sess.min, 1) * 10;
}
function armStats(sessions, history, keyOf, keys) {
  const scored = sessions.map(s => ({ s, r: sessionReward(s, history) })).filter(x => x.r !== null);
  const all = scored.map(x => x.r);
  const mu = all.length ? mean(all) : 1;
  const spread = Math.max(all.length >= 3 ? sd(all) : 0.5, 0.15);
  const arms = {};
  for (const k of keys) {
    const rs = scored.filter(x => keyOf(x.s) === k).map(x => x.r);
    const k0 = ADAPT.armPrior;
    arms[k] = { key: k, n: rs.length, raw: rs.length ? mean(rs) : null,
      mean: (k0 * mu + rs.reduce((a, b) => a + b, 0)) / (k0 + rs.length), sd: spread / Math.sqrt(k0 + rs.length),
      logged: sessions.filter(s => keyOf(s) === k).length };
  }
  return { arms, mu, scored: scored.length };
}
// Thompson sampling: draw a plausible score for each method from what we know.
function thompson(arms, rng) {
  const out = {};
  for (const [k, a] of Object.entries(arms)) out[k] = a.mean + a.sd * gaussian(rng);
  return out;
}
function bestArm(arms) {
  const ok = Object.values(arms).filter(a => a.n >= ADAPT.minToCompare).sort((a, b) => b.mean - a.mean);
  return ok.length >= 2 ? ok[0] : null;
}

/* ---------- 3. Difficulty from recent accuracy ---------- */
function fitDifficulty(history) {
  const recent = Object.values(history || {}).flat().sort((a, b) => a.d < b.d ? 1 : -1).slice(0, 30);
  if (recent.length < 8) return { level: "balanced", n: recent.length, acc: null };
  const acc = mean(recent.map(e => e.p)) / 100;
  return { level: acc >= 0.8 ? "stretch" : acc < 0.5 ? "build" : "balanced", n: recent.length, acc };
}
const DIFFICULTY_TEXT = {
  build: "Building up: more short questions and recall cards until accuracy climbs.",
  balanced: "Balanced: a mix of short and longer questions.",
  stretch: "Stretch: more long, high-mark questions, because you're getting most right."
};
// Weight for choosing a question with this many marks.
function difficultyWeight(marks, level) {
  if (level === "build") return marks <= 2 ? 3 : marks <= 3 ? 1.5 : 0.6;
  if (level === "stretch") return marks >= 4 ? 3 : marks === 3 ? 1.5 : 0.6;
  return 1;
}
function cardShare(level) { return level === "build" ? 0.45 : level === "stretch" ? 0.15 : 0.3; }

/* ---------- The model, cached for the day ---------- */
let adaptCache = null;
function adaptData() { return state.adapt ||= { sessions: [], resetAt: null }; }
function adaptModel() {
  const A = adaptData();
  const sig = todayStr() + "|" + A.sessions.length + "|" + Object.values(state.history).reduce((n, h) => n + h.length, 0) + "|" + A.resetAt + "|" + (state.activity[todayStr()]?.questions || 0);
  if (adaptCache?.sig === sig) return adaptCache.model;
  const since = A.resetAt ? A.resetAt.slice(0, 10) : null;
  const windowStart = addDays(todayStr(), -ADAPT.windowDays);
  const sessions = A.sessions.filter(s => s.d >= windowStart && (!since || s.d >= since));
  const methods = armStats(sessions, state.history, s => s.m, Object.keys(METHODS));
  const lengths = armStats(sessions.filter(s => s.m !== "lesson"), state.history, s => lengthBucket(s.min).key, LENGTH_BUCKETS.map(b => b.key));
  const forget = fitForgetting(state.history, since);
  const difficulty = fitDifficulty(state.history);
  const rng = seededRng(todayStr() + (A.resetAt || ""));
  const model = { methods, lengths, forget, difficulty, best: bestArm(methods.arms), bestLength: bestArm(lengths.arms),
    draw: thompson(methods.arms, rng), sessions: sessions.length };
  adaptCache = { sig, model };
  return model;
}
function intervalMultiplier() { return adaptModel().forget.mult; }

/* ---------- Logging sessions ---------- */
let currentSession = null;
function adaptBegin(method, since = null) {
  adaptEnd();
  if (!METHODS[method]) return;
  const now = since || Date.now();
  currentSession = { home: method === "lesson" ? "learn" : method === "feed" ? "feed" : "practice", m: method, d: todayStr(), t0: now, last: now, active: 0, ids: [], n: 0 };
}
function adaptTouch(id, before = 0) {
  if (!currentSession) return;
  currentSession.pre ||= {};
  if (!(id in currentSession.pre)) currentSession.pre[id] = Math.round(before * 100) / 100;
  const now = Date.now(), gap = now - currentSession.last;
  currentSession.active += gap > ADAPT.idleGapMs ? 120000 : gap;
  currentSession.last = now;
  currentSession.n++;
  if (!currentSession.ids.includes(id)) currentSession.ids.push(id);
}
function adaptEnd() {
  const s = currentSession; currentSession = null;
  try { localStorage.removeItem(OPEN_SESSION_KEY); } catch {}
  if (!s || !s.n) return null;
  const min = Math.round(Math.max(s.active / 60000, 0.25) * 10) / 10;
  const rec = { d: s.d, m: s.m, min, n: s.n, ids: s.ids, pre: s.pre || {} };
  const A = adaptData();
  A.sessions.push(rec);
  if (A.sessions.length > ADAPT.maxSessions) A.sessions.splice(0, A.sessions.length - ADAPT.maxSessions);
  save();
  return rec;
}
// Keep an unfinished session safe if the app is closed or put in the background.
// It is kept under its own key, so a background tab never overwrites your main data.
const OPEN_SESSION_KEY = "astar-planner-open-session";
function adaptCheckpoint() {
  try {
    if (currentSession) localStorage.setItem(OPEN_SESSION_KEY, JSON.stringify(currentSession));
    else localStorage.removeItem(OPEN_SESSION_KEY);
  } catch { /* storage full or blocked: the session is simply not logged */ }
}
function adaptRecover() {
  let open = null;
  try { open = JSON.parse(localStorage.getItem(OPEN_SESSION_KEY) || "null"); localStorage.removeItem(OPEN_SESSION_KEY); } catch {}
  if (open && !currentSession && open.m && Array.isArray(open.ids)) { currentSession = open; adaptEnd(); }
}

function resetAdapt() {
  state.adapt = { sessions: [], resetAt: new Date().toISOString() };
  adaptCache = null; currentSession = null;
  save();
}
const quizMethod = (mode) => ({ due: "review", mistakes: "mistakes", timed: "timed", cards: "cards", feed: "feed" }[mode] || "exam");

/* ---------- Using what it has learned ---------- */
function actionMethod(a) {
  const r = a.run || {};
  if (r.type === "lesson") return "lesson";
  if (r.type === "quiz") return quizMethod(r.mode);
  if (r.type === "feed") return "feed";
  if (r.type === "page" && (r.view === "papers" || r.view === "mock")) return "timed";
  return null;
}
// Due reviews stay first (on-time reviews are what make spacing work);
// the rest are ordered by today's bandit draw.
function orderActions(actions) {
  const m = adaptModel();
  // Until at least one method has been scored a few times, keep the engine's own order.
  if (!Object.values(m.methods.arms).some(a => a.n >= ADAPT.minToCompare)) return actions;
  const score = (a) => { const k = actionMethod(a); return k ? m.draw[k] : 0; };
  const first = actions.filter(a => a.key === "due");
  const rest = actions.filter(a => a.key !== "due").map((a, i) => ({ a, i, s: score(a) }))
    .sort((x, y) => (y.s - x.s) || (x.i - y.i)).map(x => x.a);
  const best = m.best?.key;
  rest.forEach(a => { if (best && actionMethod(a) === best) a.why = `${METHODS[best].label}: your most effective method so far.`; });
  return first.concat(rest);
}
// Suggested quiz length from the session length that has worked best.
function suggestedQuizLength(fallback = 10) {
  const b = adaptModel().bestLength;
  return b ? LENGTH_BUCKETS.find(x => x.key === b.key).questions : fallback;
}

/* ---------- Explaining it ---------- */
function adaptInsights() {
  const m = adaptModel(), out = [];
  const fmt = (x) => x === null ? "–" : (Math.round(x * 100) / 100).toFixed(2);
  if (m.best) {
    const others = Object.values(m.methods.arms).filter(a => a.n >= ADAPT.minToCompare && a.key !== m.best.key).sort((a, b) => b.mean - a.mean);
    const worst = others[others.length - 1];
    out.push(`Your most effective method so far is ${METHODS[m.best.key].short}: about ${fmt(m.best.raw)} points of mastery gained per 10 minutes` +
      (worst ? `, compared with ${fmt(worst.raw)} for ${METHODS[worst.key].short}.` : "."));
  } else {
    const ready = Object.values(m.methods.arms).filter(a => a.n >= ADAPT.minToCompare).length;
    out.push(`Still comparing study methods. I need ${ADAPT.minToCompare} scored sessions of at least two methods (${ready} so far). Sessions are scored once you meet the same points again on a later day.`);
  }
  const f = m.forget;
  if (f.n >= 8) {
    const dir = f.mult > 1.05 ? `so I've stretched your review gaps (×${f.mult.toFixed(2)})` : f.mult < 0.95 ? `so I've shortened your review gaps (×${f.mult.toFixed(2)})` : "which is on target, so review gaps are unchanged";
    out.push(`When you came back to points you knew, you still remembered ${Math.round(f.observed * 100)}% (${f.kept} of ${f.n}). The target is ${Math.round(ADAPT.targetRecall * 100)}%, ${dir}.`);
  } else out.push(`Your personal forgetting curve needs a few more reviews on later days (${f.n} of 8). Until then, standard spacing is used.`);
  if (m.bestLength) out.push(`Your most efficient sessions are ${LENGTH_BUCKETS.find(b => b.key === m.bestLength.key).label}, so quick quizzes default to ${suggestedQuizLength()} questions.`);
  out.push(keptText());
  out.push(DIFFICULTY_TEXT[m.difficulty.level] + (m.difficulty.acc !== null ? ` (recent accuracy ${Math.round(m.difficulty.acc * 100)}%).` : ""));
  return out;
}
function adaptTable() {
  const m = adaptModel();
  const rows = Object.entries(METHODS).map(([k, meta]) => {
    const a = m.methods.arms[k];
    return [meta.label, String(a.logged), String(a.n), a.raw === null ? "–" : a.raw.toFixed(2)];
  });
  return { head: ["Method", "Sessions", "Scored", "Mastery gained per 10 min"], rows };
}

/* ---------- Does swiping last? (v6.42) ----------
   The swipe feed has to earn its place by what is still known later, not by minutes. For every gap of
   KEPT.gap days or more on a point you last got right, was the first answer afterwards right? Split by
   whether that last practice was swipe cards only, or didn't use them. */
const KEPT = { gap: 5, min: 10 };
function keptLater(history = state.history) {
  const out = { feed: { n: 0, kept: 0 }, other: { n: 0, kept: 0 } };
  for (const h of Object.values(history || {})) {
    const days = [];
    for (const e of h) { const d = days[days.length - 1]; if (d && d[0].d === e.d) d.push(e); else days.push([e]); }
    for (let i = 1; i < days.length; i++) {
      const a = days[i - 1], b = days[i][0], swiped = a.filter(e => e.s === "feed").length;
      if (daysBetween(a[0].d, b.d) < KEPT.gap || !a.some(e => e.p >= 67) || (swiped && swiped < a.length)) continue;
      const k = out[swiped ? "feed" : "other"];
      k.n++; if (b.p >= 67) k.kept++;
    }
  }
  return out;
}
function keptText() {
  const { feed: f, other: o } = keptLater();
  if (f.n < KEPT.min || o.n < KEPT.min) return `Does swiping last? Too early to say: I compare what you still know ${KEPT.gap} or more days later, and need ${KEPT.min} checks each for swipe cards (${f.n} so far) and everything else (${o.n} so far).`;
  const a = f.kept / f.n, b = o.kept / o.n;
  return `Still right ${KEPT.gap} or more days later: ${f.kept} of ${f.n} after swipe cards, ${o.kept} of ${o.n} after other practice.` +
    (a < b - 0.1 ? " Swiping is lasting less well for you, so use quizzes and written questions first." : " Swiping is holding up.") + " The topics differ, so treat it as a guide.";
}

/* ---------- Cards ---------- */
function learnedCard() {
  const m = adaptModel(), t = adaptTable();
  return `<div class="card learned" id="learned">
    <div class="card-head"><h3>${icon("spark", 20)} What I've learned about you</h3><span class="muted">${m.sessions} session${m.sessions === 1 ? "" : "s"} logged</span></div>
    <ul class="tidy">${adaptInsights().map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
    ${tableView(t.head, t.rows)}
    <details class="how-inner"><summary>How this works</summary>
      <ul class="tidy">
        <li>Each study session is logged on this device: the method, the minutes and the points you answered.</li>
        <li>When you meet those points again on a later day, the session gets a score: how much better you knew them than before the session, per 10 minutes spent.</li>
        <li>Today's actions are ordered using these scores, with a little randomness so every method keeps getting tried. Due reviews always stay first.</li>
        <li>Review gaps are scaled so you'd still remember about 85% when a point comes back.</li>
        <li>Nothing is sent anywhere, and it only re-orders and tunes existing lessons and questions.</li>
      </ul>
    </details>
    <div class="row-end"><button class="btn" data-reset-adapt="1">Reset what it has learned</button></div>
  </div>`;
}
function learnedChip() {
  const m = adaptModel();
  const text = m.best ? `Most effective for you so far: ${METHODS[m.best.key].short}` : m.forget.n >= 8 && Math.abs(m.forget.mult - 1) >= 0.05 ? `Review gaps tuned to your memory (×${m.forget.mult.toFixed(2)})` : "Learning how you study best";
  return `<button class="learned-chip" data-go="insights" data-scroll="learned">${icon("spark", 16)}<span>${escapeHtml(text)}</span></button>`;
}
