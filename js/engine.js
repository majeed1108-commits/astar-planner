/* =======================================================================
   A* READINESS ENGINE
   Turns your evidence (marked answers, past papers, official results) into:
   - mastery for every learning point and topic (0 to 1)
   - a predicted UMS % and grade for every unit and subject, with a
     confidence level and a likely range
   - an A* readiness score (0 to 100)
   - a priority for every point, used by the quiz, the plan and the Coach
   - today's recommended actions

   Ticks and self-ratings count for very little on their own: a self-rating
   is only a weak starting guess until real answers replace it.
   ======================================================================= */

const ENGINE = {
  recentWeight: 0.8,      // each older answer counts 0.8x the one after it
  priorWeight: 0.5,       // a self-rating counts as half of one answer
  priorOf: [null, 0.15, 0.4, 0.65, 0.85],   // mastery guessed from a 1-4 self-rating
  masteredAt: 0.9,        // at or above this (and not due), a point is left alone
  defaultABoundary: 0.72, // assumed A boundary (share of raw marks) when you don't enter one
  paperWeight: 0.65,      // unit prediction = 65% past papers + 35% mastery, once papers exist
  examSoonDays: 56        // within 8 weeks of an exam, timed papers are recommended
};
const GRADES = [["A*", 90], ["A", 80], ["B", 70], ["C", 60], ["D", 50], ["E", 40], ["U", 0]];

/* ---------- Mastery of one point ---------- */
// Marks kept against the app's check don't count (js/marking.js).
const counted = (e) => e.c ?? (e.u === 1 ? Math.min(e.p, 50) : e.p);
function pointMastery(id) {
  const h = state.history[id] || [], r = state.ratings[id] || 0;
  if (!h.length && !r) return { m: 0, n: 0, known: false, decay: 1 };
  let sum = 0, wsum = 0;
  // Older unchecked marks, and your own marks on points where they've been unreliable, weigh less (js/attempts.js).
  const rel = typeof markReliability === "function" ? markReliability(id) : 1;
  h.slice().reverse().forEach((e, k) => { const w = Math.pow(ENGINE.recentWeight, k) * (typeof trustOf === "function" ? trustOf(e, rel) : 1); sum += w * counted(e) / 100; wsum += w; });
  // The self-rating is only a starting guess: once real answers exist, they replace it.
  if (r && !h.length) { sum += ENGINE.priorWeight * ENGINE.priorOf[r]; wsum += ENGINE.priorWeight; }
  let m = sum / wsum;
  if (!h.length) m *= 0.6;   // a rating with no answers behind it is discounted
  // Memory fades once a review is overdue: predicted recall today against the 90% target
  // (never below 60% of the mastery shown).
  const R = retrievability(id);
  const decay = R === null ? 1 : clamp(R / SRS.target, 0.6, 1);
  m *= decay;
  return { m: clamp(m, 0, 1), n: h.length, known: true, decay };
}

/* ---------- Past paper evidence ---------- */
const unitPapers = (code) => state.papers.filter(p => p.unit === code).slice().sort((a, b) => (a.date || "").localeCompare(b.date || ""));

// Raw mark to UMS %. Boundaries typed in with the paper come first, then Pearson's own for that
// session (js/boundaries.js), then typical ones for the unit.
function paperUms(p) {
  const raw = p.score / p.max;
  if (p.aBoundary) return rawToUms(raw, p.aBoundary / p.max, p.aStar ? p.aStar / p.max : 0);
  return typeof unitUms === "function" ? unitUms(p.unit, raw, p.session) : rawToUms(raw);
}
function rawToUms(raw, a = ENGINE.defaultABoundary, star = 0) {
  raw = clamp(raw, 0, 1);
  if (star > a) return shareToUms(raw, [[a, 80], [star, 90]]);
  if (a >= 1) return raw >= 1 ? 100 : 80 * raw / a;
  return raw >= a ? 80 + 20 * (raw - a) / (1 - a) : 80 * raw / a;
}
// Real evidence for a grade: a Pearson paper or a timed section of one. Mocks made by the app are practice.
const realPaper = (p) => !p.mock;
// How much a paper counts towards a prediction: by its share of a full paper, and half for an app mock.
function paperEvidence(p) { const full = typeof GRADE_BOUNDS !== "undefined" && GRADE_BOUNDS[p.unit]?.max || p.max; return clamp(p.max / full, 0.1, 1) * (p.mock ? 0.5 : 1); }
function gradeOf(ums) { return GRADES.find(([, min]) => ums >= min)[0]; }

// What your last 3 papers say about one topic: marks per topic and "lost marks here" flags.
function topicPaperEvidence(topicId, unitCode) {
  const recent = unitPapers(unitCode).slice(-3);
  let got = 0, of = 0, flags = 0;
  recent.forEach(p => {
    const t = p.topicMarks?.[topicId];
    if (t && t.of > 0) { got += t.got; of += t.of; }
    if (p.weakTopics?.includes(topicId)) flags++;
  });
  return { pct: of ? got / of : null, of, flags };
}

/* ---------- Topic mastery ---------- */
function topicMastery(topic, unitCode) {
  const ids = topic.points.map((_, i) => `${topic.id}.${i}`);
  const pm = ids.map(pointMastery);
  const known = pm.reduce((s, x) => s + (x.n ? 1 : x.known ? 0.25 : 0), 0);   // a self-rating alone is a quarter of the evidence
  let m = mean(pm.map(x => x.m));          // unknown points count as 0: you haven't shown it yet
  const paper = topicPaperEvidence(topic.id, unitCode);
  if (paper.pct !== null) m = known ? 0.5 * m + 0.5 * paper.pct : 0.7 * paper.pct;
  m = Math.max(0, m - Math.min(paper.flags, 2) * 0.08);
  return { topic, unitCode, m: clamp(m, 0, 1), coverage: known / ids.length, answers: pm.reduce((s, x) => s + x.n, 0), paper };
}

/* ---------- Exams: which units you're sitting and when ---------- */
function sittingUnits() {
  const chosen = state.form.units || [];
  if (chosen.length) return chosen;
  const dated = Object.keys(state.examDates || {});
  return dated.length ? dated : allUnits().map(u => u.code);
}
function examDate(code) {
  if (state.examDates?.[code]) return state.examDates[code];
  return (state.form.units || []).includes(code) && state.form.exam ? state.form.exam : null;
}
function upcomingExams() {
  return sittingUnits().map(code => ({ code, date: examDate(code), unit: allUnits().find(u => u.code === code) }))
    .filter(e => e.date && e.date >= todayStr() && !state.results[e.code])
    .sort((a, b) => a.date.localeCompare(b.date));
}

/* ---------- Unit prediction ---------- */
function unitPrediction(code) {
  const unit = allUnits().find(u => u.code === code);
  const topics = unit.topics.map(t => topicMastery(t, code));
  const npts = unit.topics.reduce((s, t) => s + t.points.length, 0);
  const mastery = topics.reduce((s, t) => s + t.m * t.topic.points.length, 0) / npts;
  const coverage = topics.reduce((s, t) => s + t.coverage * t.topic.points.length, 0) / npts;
  const answers = topics.reduce((s, t) => s + t.answers, 0);
  const papers = unitPapers(code);
  const umsList = papers.map(paperUms);
  const trend = umsList.length >= 2 ? umsList[umsList.length - 1] - umsList[umsList.length - 2] : 0;
  const base = { code, unit, topics, mastery, coverage, answers, papers: papers.length, trend, umsList };

  if (state.results[code] !== undefined && state.results[code] !== "") {
    const r = Number(state.results[code]);
    return { ...base, pred: r, low: r, high: r, conf: 1, label: "Official", official: true };
  }
  const masteryUms = typeof unitUms === "function" ? unitUms(code, mastery) : rawToUms(mastery);
  let pred;
  if (umsList.length) {
    const recent = umsList.slice(-3), w = recent.map((_, i) => (i + 1) * paperEvidence(papers.slice(-3)[i]));   // newest and longest count most
    const paperAvg = recent.reduce((s, u, i) => s + u * w[i], 0) / w.reduce((a, b) => a + b, 0);
    // Questions in the app refine a full paper only for the part of the unit you've answered on: points never
    // asked about aren't wrong answers, and the paper already tested them. A short section says less about
    // the lessons you haven't reached, so the rest of the estimate still counts those as unknown.
    const mixed = ENGINE.paperWeight * paperAvg + (1 - ENGINE.paperWeight) * masteryUms, share = (1 - ENGINE.paperWeight) * coverage;
    const known = coverage > 0 ? Math.min(1, mastery / coverage) : 0, knownUms = typeof unitUms === "function" ? unitUms(code, known) : rawToUms(known);
    const full = (1 - share) * paperAvg + share * knownUms, E = Math.min(1, papers.slice(-3).reduce((s, p) => s + paperEvidence(p), 0));
    pred = E * full + (1 - E) * mixed;
  } else pred = masteryUms;
  // Confidence: how much of the unit you've shown evidence on, how many papers, how many answers.
  const conf = clamp(0.4 * coverage + 0.4 * Math.min(1, papers.reduce((s, p) => s + paperEvidence(p), 0) / 3) + 0.2 * Math.min(1, answers / npts), 0, 1);
  const band = 4 + 16 * (1 - conf);
  return { ...base, pred: clamp(pred, 0, 100), low: clamp(pred - band, 0, 100), high: clamp(pred + band, 0, 100),
           conf, label: conf >= 0.7 ? "High" : conf >= 0.4 ? "Medium" : "Low" };
}

/* ---------- Subject prediction (IAL rules) ----------
   Units 1, 2, 4, 5 count double; units 3 and 6 (practical) count single.
   A* = an A overall (80%+ UMS) and 90%+ average UMS across units 4, 5 and 6.
   Mathematics: the A* units are P3 and P4 only (aStarUnits), even when M2 or S2 is an applied unit.
   Further Maths: the A* units are the best three IA2 units (a2Best: 3), whichever they are. */
const aStarUnit = (code) => { const u = unitByCode(code), sub = u && board().subjects[u.subjectKey];
  return sub?.aStarUnits ? sub.aStarUnits.includes(code) : isA2(code); };
// Average over the A* units (the best few, where the rule says so); null when the subject has none yet.
function aStarAverage(list, key, best) {
  if (!list.length) return null;
  const xs = best ? list.slice().sort((x, y) => y[key] - x[key]).slice(0, best) : list;
  return xs.reduce((s, u) => s + u[key] * umsWeight(u.code), 0) / xs.reduce((s, u) => s + umsWeight(u.code), 0);
}
const gradeFrom = (overall, a2avg) => overall >= 80 ? (a2avg != null && a2avg >= 90 ? "A*" : "A") : gradeOf(overall);
// "A2 86%", "best 3 A2 units 86%", or a note when there are no A* units yet.
function aStarText(s) {
  if (s.a2 == null) return "no A2 units yet";
  return `${s.a2Best ? `best ${Math.min(s.a2Best, s.units.filter(u => aStarUnit(u.code)).length)} A2` : "A2"} ${Math.round(s.a2)}%`;
}
function subjectPrediction(subjectKey) {
  let units = board().subjects[subjectKey].units.map(u => unitPrediction(u.code));
  // Units with no evidence yet are filled in from the units you do have evidence on,
  // with a wide range and no confidence, so one untouched unit doesn't read as a U.
  const hasEv = (u) => u.official || u.papers || u.coverage >= 0.02;
  const ev = units.filter(hasEv);
  if (ev.length && ev.length < units.length) {
    const fill = ev.reduce((s, u) => s + u.pred * umsWeight(u.code), 0) / ev.reduce((s, u) => s + umsWeight(u.code), 0);
    units = units.map(u => hasEv(u) ? u : { ...u, pred: fill, low: Math.max(0, fill - 25), high: Math.min(100, fill + 12), conf: 0, label: "Low", estimated: true });
  }
  const wavg = (list, key) => list.reduce((s, u) => s + u[key] * umsWeight(u.code), 0) / list.reduce((s, u) => s + umsWeight(u.code), 0);
  const best = board().subjects[subjectKey].a2Best || 0;
  const a2 = units.filter(u => aStarUnit(u.code)), a2of = (key) => aStarAverage(a2, key, best);
  const overall = wavg(units, "pred"), a2avg = a2of("pred");
  const conf = mean(units.map(u => u.conf));
  return {
    subjectKey, name: board().subjects[subjectKey].name, units, overall, a2: a2avg, a2Best: best,
    grade: gradeFrom(overall, a2avg),
    gradeLow: gradeFrom(wavg(units, "low"), a2of("low")),
    gradeHigh: gradeFrom(wavg(units, "high"), a2of("high")),
    conf, label: conf >= 0.7 ? "High" : conf >= 0.4 ? "Medium" : "Low",
    noEvidence: units.every(u => u.coverage < 0.02 && !u.papers && !u.official)
  };
}

/* ---------- Marks away from A* (v6.43) ----------
   For each unit with a real paper or section: the raw marks it takes (A* for A2 units, A for AS,
   where Pearson sets no A*), what you'd score now on the last three, and the topics the marks went on. */
function marksAway(subjectKey) {
  return board().subjects[subjectKey].units.map(u => {
    const papers = unitPapers(u.code).filter(realPaper).slice(-3);
    if (!papers.length || state.results[u.code] !== undefined) return null;
    const target = aStarUnit(u.code) ? "A*" : "A", ums = target === "A*" ? 90 : 80;
    const need = typeof marksFor === "function" ? marksFor(u.code, target) : null;
    if (!need) return null;
    // Your average UMS, turned back into marks on a typical paper.
    const w = papers.map((p, i) => (i + 1) * paperEvidence(p)), avg = papers.reduce((s, p, i) => s + paperUms(p) * w[i], 0) / w.reduce((a, b) => a + b, 0);
    let have = 0; while (have < need.max && unitUms(u.code, (have + 1) / need.max) <= avg + 1e-9) have++;
    const lost = {};
    papers.forEach(p => { Object.entries(p.topicMarks || {}).forEach(([id, m]) => { lost[id] = (lost[id] || 0) + (m.of - m.got); }); (p.weakTopics || []).forEach(id => { lost[id] ??= 0.5; }); });
    const topics = Object.entries(lost).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).slice(0, 3)
      .map(([id, n]) => ({ id, n, title: u.topics.find(t => t.id === id)?.title || id }));
    return { code: u.code, target, ums, avg, have, need: need.raw, max: need.max, away: Math.max(0, need.raw - have), topics, papers: papers.length,
      seen: papers.reduce((n, p) => n + p.max, 0), thin: papers.reduce((n, p) => n + p.max, 0) < need.max / 2 };
  }).filter(Boolean);
}

/* ---------- Grade chances ----------
   The prediction is a best guess with a likely range. To turn that into a
   chance of each grade, the app simulates 2,000 possible exam results from
   your evidence: each unit's score varies within its range (a wider range
   for units with less evidence), partly together (a good or bad exam season
   tends to affect every unit) and partly on its own. The IAL grade rules are
   applied to each simulated result, and the chances are the share of results
   at each grade. The same evidence always gives the same numbers. */
const GRADE_SIM = { runs: 2000, shared: 0.6, z80: 1.2816 };
function unitSd(u) { return u.official ? 0 : Math.max(1.5, (u.high - u.low) / 2 / GRADE_SIM.z80); }
function gradeChances(subjectKey, s = subjectPrediction(subjectKey), bump = null) {
  const rng = seededRng("grades|" + subjectKey + "|" + s.units.map(u => Math.round(u.pred * 10) + ":" + Math.round(unitSd(u) * 10)).join(","));
  const counts = {}, a = GRADE_SIM.shared, b = Math.sqrt(1 - a * a);
  const units = s.units.map(u => ({ code: u.code, w: umsWeight(u.code), a2: aStarUnit(u.code), mu: u.pred + (bump && bump.code === u.code ? bump.by : 0), sd: unitSd(u) }));
  const wAll = units.reduce((t, u) => t + u.w, 0), best = s.a2Best || 0;
  for (let r = 0; r < GRADE_SIM.runs; r++) {
    const common = gaussian(rng);
    let all = 0;
    const a2 = [];
    for (const u of units) {
      const x = clamp(u.mu + u.sd * (a * common + b * gaussian(rng)), 0, 100);
      all += x * u.w; if (u.a2) a2.push({ code: u.code, x });
    }
    const g = gradeFrom(all / wAll, aStarAverage(a2, "x", best));
    counts[g] = (counts[g] || 0) + 1;
  }
  return Object.fromEntries(GRADES.map(([g]) => [g, (counts[g] || 0) / GRADE_SIM.runs]));
}
// What makes the prediction uncertain, biggest first, and where 5 more UMS points would help most.
function predictionDrivers(subjectKey) {
  const s = subjectPrediction(subjectKey);
  const base = gradeChances(subjectKey, s)["A*"];
  const units = s.units.filter(u => !u.official).map(u => {
    const reason = u.estimated ? "no evidence yet" : u.papers === 0 ? `no past papers logged, evidence on ${pct(u.coverage)}% of points` :
      u.coverage < 0.5 ? `evidence on only ${pct(u.coverage)}% of points` : `${plural(u.papers, "paper")} logged`;
    const gain = gradeChances(subjectKey, s, { code: u.code, by: 5 })["A*"] - base;
    return { code: u.code, spread: unitSd(u) * umsWeight(u.code), sd: unitSd(u), reason, gain };
  });
  return { uncertain: units.slice().sort((x, y) => y.spread - x.spread).slice(0, 3), lever: units.slice().sort((x, y) => y.gain - x.gain)[0] || null, base };
}

/* ---------- A* readiness (0-100) ----------
   For each unit: 0 at a grade E (40% UMS), 100 at the A* target
   (90% for A2 units, which the A* rule needs, and 80% for AS units).
   Weighted like the real qualification. */
function unitReadiness(u) {
  const target = aStarUnit(u.code) ? 90 : 80;
  return clamp((u.pred - 40) / (target - 40), 0, 1);
}
function readiness(subjectKey = null) {
  const keys = subjectKey ? [subjectKey] : Object.keys(board().subjects);
  const units = keys.flatMap(k => board().subjects[k].units.map(u => unitPrediction(u.code)));
  const wsum = units.reduce((s, u) => s + umsWeight(u.code), 0);
  return Math.round(units.reduce((s, u) => s + unitReadiness(u) * umsWeight(u.code), 0) / wsum * 100);
}
// Keep one readiness reading per day for the trend graph.
function logReadiness() {
  // Nothing is logged until a subject has real exam marks: a row of zeros isn't a measurement.
  if (Object.keys(board().subjects).every(subjectEarly)) return;
  state.readinessLog[todayStr()] = Object.fromEntries([["overall", readiness()], ...Object.keys(board().subjects).map(k => [k, readiness(k)])]);
}

/* ---------- Priority of each point ----------
   priority = (1 - mastery) x exam urgency  +  overdue review  +  weak in papers
   Mastered points that aren't due are nearly switched off, so you don't over-revise. */
function urgency(code) {
  if (state.results[code] !== undefined && state.results[code] !== "") return 0;
  const d = examDate(code);
  if (!d) return 1;
  const days = daysBetween(todayStr(), d);
  if (days < 0) return 0.05;
  return 1 + 2 * clamp(1 - days / 120, 0, 1);
}
// How often a point is examined, relative to an average point in its unit (1 = average).
function examWeight(id) {
  return (typeof EXAM_FREQ !== "undefined" && EXAM_FREQ.weights[id]) || 1;
}
// Plain words for the weight, with the papers it came from. Null for unweighted units.
function examFreqNote(id) {
  const p = pointInfo(id);
  if (typeof EXAM_FREQ === "undefined" || !p || !EXAM_FREQ.weights[id]) return null;
  const w = examWeight(id), from = EXAM_FREQ.sessions[p.unit.code] || [];
  const level = w >= 1.3 ? "Examined often" : w <= 0.85 ? "Examined less often" : "Examined about as often as average";
  const share = w >= 1.15 ? "extra time" : w <= 0.9 ? "a little less time" : "its normal share of time";
  const range = from.length > 1 ? `${from[0]} to ${from[from.length - 1]}` : from[0];
  const source = EXAM_FREQ.source?.[p.unit.code] || "mark schemes";
  const legacy = EXAM_FREQ.legacy?.[p.unit.code] ? ` ${EXAM_FREQ.legacy[p.unit.code]}` : "";
  return { level, high: w >= 1.3, text: `${level} in the ${p.unit.code} ${source} from ${range}, so the coach gives it ${share}.${legacy}` };
}
function pointPriority(p, cache = {}) {
  const pm = pointMastery(p.id);
  const u = cache[p.unit.code] ??= urgency(p.unit.code);
  if (u === 0) return 0;
  const due = isDue(p.id) ? 0.5 + Math.min(overdueDays(p.id), 14) * 0.03 : 0;
  const paper = topicPaperEvidence(p.topic.id, p.unit.code);
  const paperBoost = paper.flags ? 0.3 : paper.pct !== null && paper.pct < 0.7 ? 0.3 * (1 - paper.pct) : 0;
  const learn = pm.known ? 1 - pm.m : 0.7;       // a point you've never touched is a strong but not top need
  // Sure but wrong last time: a misconception, the most valuable thing to fix.
  const misconception = typeof isMisconception === "function" && isMisconception(p.id) ? 0.6 : 0;
  const base = learn * u * examWeight(p.id) + due + paperBoost + misconception;
  if (pm.known && pm.m >= ENGINE.masteredAt && !due) return Math.max(0.01, base * 0.05);
  return Math.max(0.01, base);   // known well and not due: last in line, but never ruled out
}
function rankedPoints({ subjectKey = null, unitCode = null, topicId = null, onlyWithLessons = false } = {}) {
  const cache = {};
  return allPoints()
    .filter(p => (!subjectKey || p.subjectKey === subjectKey) && (!unitCode || p.unit.code === unitCode) &&
                 (!topicId || p.topic.id === topicId) && (!onlyWithLessons || LESSONS[p.id]))
    .map(p => ({ ...p, priority: pointPriority(p, cache), mastery: pointMastery(p.id) }))
    .sort((a, b) => b.priority - a.priority);
}

/* ---------- Weakest topics (with some evidence) ---------- */
function weakestTopics(n = 5, subjectKey = null) {
  return allUnits().filter(u => (!subjectKey || u.subjectKey === subjectKey) && urgency(u.code) > 0)
    .flatMap(u => u.topics.map(t => ({ ...topicMastery(t, u.code), unit: u })))
    .filter(t => t.coverage > 0 || t.paper.pct !== null || t.paper.flags)
    .sort((a, b) => a.m - b.m).slice(0, n);
}

/* ---------- Mistakes: points you scored under 65% on in the last 2 days ---------- */
function recentMistakes(days = 2) {
  const since = addDays(todayStr(), -days);
  return Object.entries(state.history)
    .filter(([id, h]) => LESSONS[id] && pointInfo(id) && h.some(e => e.d >= since && e.d < todayStr() && e.p < 65))
    .map(([id]) => id);
}
// Reviews come only from lessons you've studied (core.js lessonStudied).
const dueIds = () => allPoints().filter(p => LESSONS[p.id] && isDue(p.id) && urgency(p.unit.code) > 0 && lessonStudied(p.id)).map(p => p.id);

/* ---------- Today's recommended actions ----------
   Each action: { key, icon, title, detail, minutes, run: {...} }. `run` says
   what the button does (a quiz, a lesson or a page). Finished actions are ticked. */
function recommendedActions() {
  const actions = [], today = todayStr(), doneToday = sumActivity(today);
  const subj = scope(), exams = upcomingExams().filter(e => unitInScope(e.code)), next = exams[0];

  // 1. Reviews that are due.
  const due = dueIds().filter(inScope);
  if (due.length) actions.push({ key: "due", icon: "review", title: `Clear ${Math.min(due.length, 15)} due review${due.length === 1 ? "" : "s"}`,
    detail: `${due.length} point${due.length === 1 ? " is" : "s are"} due. Reviewing on time locks them into long-term memory.`,
    minutes: Math.min(due.length, 15) * 2, run: { type: "quiz", mode: "due", length: Math.min(due.length, 15), subjectKey: subj } });

  // 2. Yesterday's mistakes.
  const mistakes = recentMistakes().filter(inScope);
  if (mistakes.length) actions.push({ key: "mistakes", icon: "redo", title: `Redo ${Math.min(mistakes.length, 8)} recent mistake${mistakes.length === 1 ? "" : "s"}`,
    detail: "Questions you scored under 65% on in the last two days. Fixing them now stops the same marks slipping in the exam.",
    minutes: Math.min(mistakes.length, 8) * 3, run: { type: "quiz", mode: "mistakes", length: Math.min(mistakes.length, 8), subjectKey: subj } });

  // 2b. Misconceptions: answers you were sure about but got wrong.
  const sure = typeof confidentMistakes === "function" ? confidentMistakes().filter(x => inScope(x.id) && urgency(pointInfo(x.id).unit.code) > 0) : [];
  if (sure.length) actions.push({ key: "misconceptions", icon: "target", title: `Fix ${plural(Math.min(sure.length, 8), "confident mistake")}`,
    detail: "Points you felt sure about but lost marks on. A wrong idea you're sure of costs marks every time, so these come first.",
    minutes: Math.min(sure.length, 8) * 3, run: { type: "quiz", mode: "smart", pointIds: sure.slice(0, 8).map(x => x.id), length: Math.min(sure.length, 8) } });

  // 3. The weakest topic in the unit with the nearest exam (or overall).
  const focusUnit = next?.code;
  const weak = (focusUnit && weakestTopics(60, subj).find(t => t.unitCode === focusUnit)) || weakestTopics(1, subj)[0];
  if (weak) {
    const firstWeak = rankedPoints({ topicId: weak.topic.id, onlyWithLessons: true })[0];
    actions.push({ key: "weak:" + weak.topic.id, icon: "target", title: `Revise your weakest area: ${weak.topic.title}`,
      detail: `${weak.unitCode} · mastery ${pct(weak.m)}%${next ? ` · exam in ${daysBetween(today, next.date)} days` : ""}. Read the lesson, then answer its questions.`,
      minutes: 25, run: firstWeak ? { type: "lesson", id: firstWeak.id, topicId: weak.topic.id } : { type: "quiz", topicId: weak.topic.id, length: 5 } });
  }

  // 3b. The biggest recurring weakness (a pattern across days, topics or question types).
  const rec = typeof recurringWeaknesses === "function" ? recurringWeaknesses(1, subj)[0] : null;
  if (rec) actions.push({ key: "recurring:" + rec.key, icon: "redo", title: `Fix a recurring weakness: ${rec.title}`,
    detail: rec.detail + " A focused set targets it.", minutes: 15, run: { type: "quiz", ...weaknessQuiz(rec) } });

  // 4. Exam questions towards your daily goal.
  const left = Math.max(0, state.goals.daily - doneToday.questions);
  const n = clamp(left || (typeof suggestedQuizLength === "function" ? suggestedQuizLength(5) : 5), 3, 20);
  actions.push({ key: "exam", icon: "bolt", title: `Attempt ${n} exam question${n === 1 ? "" : "s"}`,
    detail: left ? `Picked from your highest-priority points. ${doneToday.questions} of ${state.goals.daily} done today.` : "Daily goal met. These are a bonus round on your weakest points.",
    minutes: n * 3, run: { type: "quiz", mode: "exam", length: n, subjectKey: subj }, done: left === 0 && doneToday.questions > 0 });

  // 5. One timed question, or a full timed paper when an exam is close.
  const recentPaper = next && state.papers.some(p => p.unit === next.code && p.date && daysBetween(p.date, today) < 7);
  if (next && daysBetween(today, next.date) <= ENGINE.examSoonDays && !recentPaper) {
    const spec = typeof mockSpec === "function" ? mockSpec(next.code) : null;
    actions.push({ key: "paper:" + next.code, icon: "timer", title: `Sit a timed ${next.code} paper`,
      detail: `Exam in ${daysBetween(today, next.date)} days. Sit a real Pearson past paper against the clock${spec ? ` (${spec.marks} marks)` : ""} and log it with topic marks, or a mock in the app.`,
      minutes: spec ? spec.min : 105, run: { type: "page", tab: "practice", view: typeof REAL_PAPERS !== "undefined" && REAL_PAPERS[next.code] ? "real" : spec ? "mock" : "papers" } });
  } else {
    actions.push({ key: "timed", icon: "timer", title: "One timed exam question",
      detail: "A longer question under exam timing (about 1.3 minutes per mark). Builds speed and calm.",
      minutes: 8, run: { type: "quiz", mode: "timed", length: 1, subjectKey: subj } });
  }

  // 6. A quick swipe session: short recall cards on due and weak points.
  actions.push({ key: "feed", icon: "swipe", title: "Swipe to recall: 5 minutes, or carry on",
    detail: "One question at a time: answer, check, mark yourself. Misses come back. Good for spare moments.", minutes: 5, run: { type: "feed" } });

  // 7. Coverage gap: a unit with an exam where most points have no evidence.
  if (next) {
    const u = unitPrediction(next.code);
    const fresh = rankedPoints({ unitCode: next.code, onlyWithLessons: true }).find(p => !p.mastery.known);
    if (u.coverage < 0.6 && fresh && !actions.some(a => a.run.id === fresh.id))
      actions.push({ key: "new:" + fresh.id, icon: "book", title: `Start something new: ${LESSONS[fresh.id].title}`,
        detail: `You've shown evidence on ${pct(u.coverage)}% of ${next.code}. The prediction gets sharper as this rises.`,
        minutes: 20, run: { type: "lesson", id: fresh.id } });
  }

  const ordered = typeof orderActions === "function" ? orderActions(actions) : actions;
  // Each subject space ticks off its own actions.
  if (subj) ordered.forEach(a => { a.key = subj + ":" + a.key; });
  const done = state.coachDone?.date === today ? state.coachDone.keys : [];
  ordered.forEach(a => { if (done.includes(a.key)) a.done = true; });
  return ordered;
}
function markActionDone(key) {
  if (!key) return;
  if (state.coachDone?.date !== todayStr()) state.coachDone = { date: todayStr(), keys: [] };
  if (!state.coachDone.keys.includes(key)) state.coachDone.keys.push(key);
}
