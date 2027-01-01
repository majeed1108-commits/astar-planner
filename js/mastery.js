/* =======================================================================
   MASTERY LEVELS AND READINESS (v7).

   pointMastery() in js/engine.js is a running average that orders the work. It is
   not proof. A level here is, and comes only from PROOFS: right written answers
   (67%+), without help, to questions you hadn't met, at difficulty 3 or more, where
   the mark held up against the app's check.

     0 not learned   answers on it, but none right without help
     1 developing    some right answers without help, not enough proof yet
     2 competent     2 proofs, 7+ days apart, in 2 question types
     3 strong        3 proofs over 21+ days, in 2 question types
     4 A* mastery    strong, and right under timed conditions, and on a difficulty 5-6 question
   No answers without help at all: no level ("not enough evidence"), never a number.

   Levels fall: the last two unassisted written answers both wrong (one level), predicted
   recall under 70% (one level), something to relearn (no higher than developing), or your
   marks on the point proving unreliable (no higher than competent).

   Readiness is five separate indicators. Each shows what it rests on and how uncertain it
   is, and stays blank until there's enough to say something. The thresholds are set by
   hand, not calibrated against real results, and the screen says so.
   ======================================================================= */
const LEVEL_NAMES = ["Not learned", "Developing", "Competent", "Strong", "A* mastery"];
const PROOF = { pct: 67, difficulty: 3, apart: 7, strongSpan: 21, recall: 0.7, types: 2 };
const unaided = (id) => (state.history[id] || []).filter(e => !e.lt && !e.hp);
const isWritten = (e) => (e.q !== undefined || e.s === "real") && WRITTEN_SOURCES.includes(e.s);
const underTime = (e) => e.s === "timed" || e.s === "mock" || (e.s === "real" && e.ti);
function evidenceQuestion(id, e) {
  if (e.s === "real" || e.q === undefined) return { difficulty: 4, type: "real paper" };
  const m = questionRecord(id, e.q); return m ? { difficulty: m.difficulty, type: m.type } : { difficulty: 0, type: "unknown" };
}
function proofs(id) {
  return unaided(id).filter(e => isWritten(e) && e.un && !e.u && counted(e) >= PROOF.pct).map(e => ({ ...evidenceQuestion(id, e), d: e.d, timed: underTime(e) })).filter(p => p.difficulty >= PROOF.difficulty);
}
function masteryLevel(id) {
  const ev = unaided(id), written = ev.filter(isWritten), ps = proofs(id), t = todayStr(), missing = [], why = [];
  if (!ev.length) return { level: null, name: "Not enough evidence", proofs: 0, missing: ["Answer a written question on it without help"], why: [], flags: flagsOf(id, ps) };
  const days = [...new Set(ps.map(p => p.d))].sort(), span = days.length ? daysBetween(days[0], days[days.length - 1]) : 0, types = new Set(ps.map(p => p.type)).size;
  // Proofs on the same day, or within a week of each other, only count once.
  let spaced = 0, last = null; for (const d of days) if (!last || daysBetween(last, d) >= PROOF.apart) { spaced++; last = d; }
  const timed = ps.some(p => p.timed), hard = ps.some(p => p.difficulty >= 5);
  let level = ev.some(e => counted(e) >= PROOF.pct) ? 1 : 0;
  if (spaced >= 2 && types >= PROOF.types) level = 2;
  if (level === 2 && spaced >= 3 && span >= PROOF.strongSpan) level = 3;
  if (level === 3 && timed && hard) level = 4;
  const top = level;
  const recent = written.slice(-2); if (level > 0 && recent.length === 2 && recent.every(e => counted(e) < 50)) { level--; why.push("your last two written answers missed"); }
  const R = retrievability(id); if (level > 1 && R !== null && R < PROOF.recall) { level--; why.push("it's been long enough to forget some of it"); }
  if (level > 1 && openRetest(id)?.k === "relearn") { level = 1; why.push("it's down to learn again"); }
  if (level > 2 && markReliability(id) < RELIABLE.low) { level = 2; why.push("your marks on this point haven't been reliable"); }
  if (!ps.length) missing.push("A new question of 3 marks or more, right without help");
  else if (spaced < 2) missing.push(`Another new question right, on or after ${niceDate(addDays(last, PROOF.apart))}`);
  if (ps.length && types < 2) missing.push("A different type of question");
  if (top === 2) missing.push("One more right, three weeks or more after the first");
  if (top >= 2 && !timed) missing.push("One right against the clock");
  if (top >= 2 && !hard) missing.push("One A*-level or unfamiliar question right");
  return { level, name: LEVEL_NAMES[level], proofs: ps.length, top, why, missing, flags: flagsOf(id, ps) };
}
// Five different things that "I know it" can mean.
function flagsOf(id, ps = proofs(id)) {
  const t = todayStr(), w = unaided(id).filter(isWritten), last = w[w.length - 1], first = (state.history[id] || [])[0]?.d, done = typeof lessonDoneOn === "function" ? lessonDoneOn(id) : null, R = retrievability(id);
  return { recent: !!done && daysBetween(done, t) <= 7, understood: !!last && counted(last) >= PROOF.pct, retained: w.some(e => counted(e) >= PROOF.pct && daysBetween(first, e.d) >= 7) && (R === null || R >= PROOF.recall),
    applied: ps.some(p => p.difficulty >= 4), exam: ps.some(p => p.timed) };
}
const FLAG_NAMES = { recent: "Learned this week", understood: "Right last time", retained: "Still there after a week", applied: "Used in a harder question", exam: "Done under exam time" };

/* ---------- Readiness: five indicators ---------- */
// The likely range behind "got n of N right" (Wilson, 90%): wide when there's little to go on.
function likelyRange(k, n) {
  if (!n) return null;
  const z = 1.645, p = k / n, c = (p + z * z / (2 * n)) / (1 + z * z / n), h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n);
  return [Math.max(0, c - h), Math.min(1, c + h)];
}
const NEED = { content: 5, application: 5, technique: 30, retention: 5 };
function readinessReport(subjectKey) {
  const pts = allPoints().filter(p => p.subjectKey === subjectKey && sittingUnits().includes(p.unit.code)), ids = pts.map(p => p.id);
  const lv = ids.map(masteryLevel), seen = lv.filter(x => x.level !== null).length, ok = lv.filter(x => x.level >= 2).length;
  const ind = (o) => ({ value: null, range: null, ...o });
  const out = [];
  out.push(ind({ key: "content", name: "Content", ready: seen >= NEED.content, value: seen >= NEED.content ? ok / ids.length : null, show: `${ok} of ${ids.length} points competent or better`,
    evidence: `${plural(seen, "point")} of ${ids.length} with an answer given without help.`, doubt: seen < ids.length ? `${plural(ids.length - seen, "point")} never tested, so this can only go up from what you show.` : "Every point has been tested.",
    change: seen >= NEED.content ? "Prove more points: two new questions right, a week apart." : `Answers without help on ${plural(NEED.content - seen, "more point")}.` }));
  const app = ids.flatMap(id => unaided(id).filter(e => isWritten(e) && e.un).map(e => ({ ok: counted(e) >= PROOF.pct && !e.u, ...evidenceQuestion(id, e) }))).filter(x => x.difficulty >= 3), aok = app.filter(x => x.ok).length, ar = likelyRange(aok, app.length);
  out.push(ind({ key: "application", name: "Application", ready: app.length >= NEED.application, value: app.length >= NEED.application ? aok / app.length : null, range: app.length >= NEED.application ? ar : null, show: `${aok} of ${app.length} new questions right`,
    evidence: `${plural(app.length, "new question")} of 3 marks or more, answered without help.`, doubt: app.length >= NEED.application ? `The true rate is likely between ${pct(ar[0])}% and ${pct(ar[1])}%.` : "Too few to say anything.",
    change: app.length >= NEED.application ? "More new questions narrow the range." : `${plural(NEED.application - app.length, "more new question")} of 3 marks or more.` }));
  // Technique: written marks lost to wording, reading, time or slips, on topics that were known.
  const tries = Object.entries(state.tries || {}).filter(([k, t]) => t.got !== undefined && !t.h && t.max && pointInfo(k.split("#")[0])?.subjectKey === subjectKey && !isNoAnswer(t.a)), max = tries.reduce((n, [, t]) => n + t.max, 0);
  const lostTo = tries.reduce((n, [k]) => { const x = state.lost?.[k], m = x && mistakeKind(x); return n + (m && MISTAKES[m].cause !== "know" ? x.n : 0); }, 0);
  const timedN = ids.reduce((n, id) => n + unaided(id).filter(underTime).length, 0);
  out.push(ind({ key: "technique", name: "Exam technique", ready: max >= NEED.technique, value: max >= NEED.technique ? 1 - lostTo / max : null, range: max >= NEED.technique ? likelyRange(max - lostTo, max) : null, show: `${lostTo} of ${plural(max, "written mark")} lost to wording, reading or slips`,
    evidence: `${plural(tries.length, "written answer")}, ${plural(timedN, "timed answer")}.`, doubt: timedN ? "Kinds of mistake are best guesses." : "None of it was timed, so it says nothing yet about pace.", change: max >= NEED.technique ? "A timed section of a real paper." : `Written answers worth ${plural(NEED.technique - max, "more mark")}.` }));
  const later = ids.map(id => { const u = unaided(id), f = u[0]?.d, e = f && u.filter(x => daysBetween(f, x.d) >= 7).pop(); return e ? counted(e) >= PROOF.pct : null; }).filter(x => x !== null), rok = later.filter(Boolean).length, rr = likelyRange(rok, later.length);
  out.push(ind({ key: "retention", name: "Retention", ready: later.length >= NEED.retention, value: later.length >= NEED.retention ? rok / later.length : null, range: later.length >= NEED.retention ? rr : null, show: `${rok} of ${plural(later.length, "point")} still right a week or more later`,
    evidence: `${plural(later.length, "point")} asked again at least a week after the first time.`, doubt: later.length >= NEED.retention ? `The true rate is likely between ${pct(rr[0])}% and ${pct(rr[1])}%.` : "Too few to say anything.", change: later.length >= NEED.retention ? "Keep reviews on time." : `Reviews on ${plural(NEED.retention - later.length, "more point")}, a week after you learn them.` }));
  const early = subjectEarly(subjectKey), away = marksAway(subjectKey), real = state.papers.filter(p => unitByCode(p.unit)?.subjectKey === subjectKey && realPaper(p));
  const pred = early ? null : subjectPrediction(subjectKey);
  out.push(ind({ key: "overall", name: "Overall A* readiness", ready: !early, value: early ? null : readiness(subjectKey) / 100, show: early ? "" : `Estimated grade ${pred.grade}${pred.gradeLow === pred.gradeHigh ? "" : `, likely ${pred.gradeLow} to ${pred.gradeHigh}`}`,
    evidence: real.length ? `${plural(real.length, "real paper or timed section")}.` : "No real paper or timed section yet.", doubt: early ? "No grade is shown from app questions alone: only real exam marks can say what you'd get." : `${pred.label} confidence. An estimate, never a promise.`,
    change: early ? "A timed section of a real Pearson paper, in half the units." : "More full papers, sat to time.", away }));
  return { subjectKey, indicators: out, cold: out.every(x => !x.ready) };
}
