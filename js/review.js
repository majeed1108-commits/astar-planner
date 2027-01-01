/* =======================================================================
   REVIEW (v6.22): the app is built around active recall on a schedule.

   Every point you have answered has a memory model (core.js, FSRS). This
   file turns it into the day's work and into something you can see:
   - Today's reviews: the points whose predicted recall has fallen to the
     target, most at risk first, named by area ("Cardiac cycle, Enzymes"),
     within a daily budget taken from your study time (Settings). Reviews
     are recall, not recognition: you write an answer or fill a blank.
     Multiple choice is never used for a review.
   - Same-day booster: a clear miss is retested an hour or more later the
     same day, as well as tomorrow.
   - Still solid: green, amber or red for every topic you've covered, from
     how well you answered last time and how long ago that was.
   - Recall then summary: before going back to a topic, write what you
     remember on a blank page, then check it against a one-page summary.
   - Mix-ups: pairs that are easy to confuse, drilled one after the other
     once you've covered both, on their own spaced schedule.
   - On track: one line on what you reviewed today and what comes back
     next, and an early, plain warning if reviews are piling up.
   Only lessons you have really studied are ever reviewed (core.js lessonStudied):
   a single answer from a practice quiz, swipe card or starter doesn't count.
   ======================================================================= */
const REVIEW = {
  minutesPer: 2,       // a recall review takes about 2 minutes (a blank or a short written answer)
  share: 0.4,          // up to 40% of the day's study time goes on reviews; the rest is new learning and exam practice
  boostAfterMin: 60,   // a same-day retest waits at least an hour, so it is real recall
  areaNames: 2         // areas named in a Today step before "+ n more"
};
const studyMinutes = () => clamp(Number(state.goals?.minutes) || 120, 15, 600);
const reviewBudget = () => Math.max(5, Math.round(studyMinutes() * REVIEW.share / REVIEW.minutesPer));

/* ---------- What you've covered, and how solid it is ---------- */
const lastAnswer = (id) => { const h = state.history[id]; return h?.length ? h[h.length - 1] : null; };
// Points you've studied: they have a memory model and a lesson to review from.
function coveredIds(subjectKey = null) {
  return Object.keys(state.srs).filter(id => state.srs[id]?.last && lessonStudied(id) && pointInfo(id) && (!subjectKey || pointInfo(id).subjectKey === subjectKey));
}
// green: still solid; amber: due for review, or last answer shaky; red: needs a look.
function pointSolid(id) {
  const R = retrievability(id), last = lastAnswer(id), p = last ? last.p : 100;
  if (R === null) return null;
  if (R < SRS.target - 0.1 || p < 50) return "red";
  if (isDue(id) || p < 65) return "amber";
  return "green";
}
function topicMemory(topic) {
  const ids = topic.points.map((_, i) => `${topic.id}.${i}`).filter(id => state.srs[id]?.last && lessonStudied(id));
  if (!ids.length) return null;
  const n = { green: 0, amber: 0, red: 0 };
  ids.forEach(id => n[pointSolid(id)]++);
  const score = (n.green + 0.5 * n.amber) / ids.length;
  const colour = n.red / ids.length >= 1 / 3 ? "red" : score >= 0.85 && !n.red ? "green" : "amber";
  const last = ids.map(id => state.srs[id].last).sort().pop();
  const next = ids.map(id => state.srs[id].due).filter(Boolean).sort()[0] || null;
  return { topic, ids, n, colour, last, next, due: ids.filter(isDue).length, of: topic.points.length };
}
function coveredTopics(subjectKey = null) {
  const out = [];
  for (const [k, s] of Object.entries(board().subjects)) {
    if (subjectKey && k !== subjectKey) continue;
    s.units.forEach(u => u.topics.forEach(t => { const m = topicMemory(t); if (m) out.push({ ...m, unit: u, subjectKey: k }); }));
  }
  const rank = { red: 0, amber: 1, green: 2 };
  return out.sort((a, b) => rank[a.colour] - rank[b.colour] || b.due - a.due || (a.next || "").localeCompare(b.next || ""));
}

/* ---------- Today's reviews ---------- */
// Risk of forgetting: how far predicted recall has fallen below the target, more so
// as the unit's exam gets close. Ties go to the point that has been overdue longest.
function reviewRisk(id) {
  const R = retrievability(id) ?? 0, info = pointInfo(id);
  return (SRS.target - R + 0.02) * urgency(info.unit.code) * examWeight(id) + overdueDays(id) * 0.002;
}
// All due reviews, most at risk first, within the daily budget. The rest are carried
// to the next days (they stay due, and the most at-risk always come first).
function reviewPlan() {
  const relearn = relearnIds(), due = dueIds().filter(id => (state.srs[id]?.last || retestDue(id)) && !relearn.includes(id)).sort((a, b) => reviewRisk(b) - reviewRisk(a));
  const cap = reviewBudget(), today = due.slice(0, cap), bySubject = {};
  today.forEach(id => (bySubject[pointInfo(id).subjectKey] ||= []).push(id));
  return { due, today, bySubject, backlog: Math.max(0, due.length - cap), cap };
}
// Reviews done today: points answered today that were already in review before today.
function reviewedToday(subjectKey = null) {
  const t = todayStr();
  return Object.entries(state.srs).filter(([id, s]) => s.last === t && s.prev?.last && s.prev.last < t && lessonStudied(id) && pointInfo(id) && (!subjectKey || pointInfo(id).subjectKey === subjectKey)).length;
}
// "Cardiac cycle, Enzymes + 2 more": the areas a set of points comes from, most at risk first.
function areaNames(ids, n = REVIEW.areaNames) {
  const names = [...new Set(ids.map(id => LESSONS[id]?.title || pointInfo(id).text))];
  return names.slice(0, n).join(", ") + (names.length > n ? ` + ${names.length - n} more` : "");
}
// Review questions are recall: a blank to fill or a written exam answer, never multiple choice.
// v6.43: points you've had right on two days are mixed across topics, so you also have to work out which
// idea each question needs. Anything newer stays with its own topic: mixing too early only confuses.
const settled = (id) => new Set((state.history[id] || []).filter(e => counted(e) >= 67).map(e => e.d)).size >= 2;
function reviewItems(ids) {
  const order = [], byTopic = new Map(), old = ids.filter(settled), mix = new Set(old).size >= 3 && new Set(old.map(id => pointInfo(id).topic.id)).size >= 2 ? old : [];
  ids.filter(id => !mix.includes(id)).forEach(id => { const t = pointInfo(id).topic.id; if (!byTopic.has(t)) { byTopic.set(t, []); order.push(t); } byTopic.get(t).push(id); });
  const slot = (id) => ({ type: "slot", pointId: id, mode: "recall", review: true });
  const mixed = interleave(mix, id => pointInfo(id).topic.id).map((id, i) => {
    // The first few also ask you to name the idea first.
    const others = [...new Set(mix)].filter(x => x !== id && pointInfo(x).subjectKey === pointInfo(id).subjectKey).sort(() => Math.random() - 0.5).slice(0, 2);
    return { ...slot(id), mixed: true, ...(i < 3 && others.length === 2 ? { name: [id, ...others].sort(() => Math.random() - 0.5) } : {}) };
  });
  return [...order.flatMap(t => byTopic.get(t)).map(slot), ...mixed];
}
// One topic, on demand: its covered points, least likely remembered first.
function topicReviewIds(topicId, n = 8) {
  const ids = topicPoints(topicId).map(p => p.id).filter(id => state.srs[id]?.last && lessonStudied(id));
  return ids.sort((a, b) => (retrievability(a) ?? 0) - (retrievability(b) ?? 0)).slice(0, n);
}
// Same-day booster: clear misses from earlier today, an hour or more ago.
function boosterIds(subjectKey = null) {
  const t = todayStr(), now = Date.now();
  return Object.entries(state.srs).filter(([id, s]) => s.missAt && s.last === t && now - s.missAt >= REVIEW.boostAfterMin * 60000 && lessonStudied(id) && pointInfo(id)
    && (!subjectKey || pointInfo(id).subjectKey === subjectKey)).map(([id]) => id);
}
// Reviews booked for each of the next n days (today's due count as day 0).
function reviewForecast(days = 7) {
  const t = todayStr(), out = Array.from({ length: days }, (_, i) => ({ d: addDays(t, i + 1), n: 0 }));
  for (const [id, s] of Object.entries(state.srs)) {
    if (!s?.due || !s.last || !lessonStudied(id) || !pointInfo(id)) continue;
    const k = daysBetween(t, s.due) - 1;
    if (k >= 0 && k < days) out[k].n++;
  }
  return out;
}

/* ---------- On track, or falling behind ---------- */
function reviewOnTrack() {
  const plan = reviewPlan(), covered = coveredIds().length;
  if (!covered) return null;
  const did = reviewedToday(), left = plan.today.length, fc = reviewForecast(7);
  const week = fc.reduce((s, x) => s + x.n, 0), tomorrow = fc[0].n;
  const next = `Next: ${tomorrow ? plural(tomorrow, "review") : "nothing"} tomorrow, ${week} over the next 7 days.`;
  const lines = [];
  if (!left) lines.push(did ? `You're on track. You recalled ${plural(did, "point")} today, and nothing you've covered is past its review. ${next}`
    : `You're on track. Nothing you've covered is due today. ${next}`);
  else lines.push(`${plural(left, "review")} left today${did ? ` (${did} done)` : ""}. Do them and everything you've covered stays on track. ${next}`);
  // Early warnings, plainly: a backlog beyond today's budget, or next week heavier than the budget.
  const warn = [];
  if (plan.backlog) {
    const days = Math.ceil(plan.backlog / Math.max(1, plan.cap - Math.round(week / 7)));
    warn.push(`${plural(plan.backlog, "more review")} ${plan.backlog === 1 ? "is" : "are"} due beyond today's budget of ${plan.cap}. The least at risk wait; at full pace they clear in about ${plural(Math.max(1, days), "day")}. Keep new topics light until then.`);
  } else if (week / 7 > plan.cap * 0.9) warn.push(`The next 7 days average ${Math.round(week / 7)} reviews a day, close to your budget of ${plan.cap}. Slow down on new topics for a few days so reviews don't pile up.`);
  return { text: lines[0], warn: warn[0] || "", did, left, plan };
}

/* ---------- Mix-ups: pairs that are easy to confuse ----------
   [point A, point B, short name, the difference in one or two lines]. A pair is
   drilled once you've studied both, then on its own spaced schedule (state.mix). */
const MIXUPS = [
  ["bio-t3.3", "bio-t3.4", "Mitosis vs meiosis", "Mitosis: one division, two genetically identical cells with the same chromosome number. Meiosis: two divisions, four genetically different haploid cells, with crossing over and independent assortment."],
  ["bio-t1.1", "bio-t4.1", "Starch and glycogen vs cellulose", "Starch and glycogen: α-glucose, 1,4 links (1,6 branches in amylopectin and glycogen), compact stores. Cellulose: β-glucose, every other molecule flipped, straight chains held by hydrogen bonds in microfibrils for strength."],
  ["bio-t5.1", "bio-t5.2", "Light-dependent vs light-independent", "Light-dependent: thylakoid membranes, needs light, photolysis gives O₂, makes ATP and reduced NADP. Light-independent (Calvin cycle): stroma, RuBisCO fixes CO₂ onto RuBP, and that ATP and reduced NADP turn GP into GALP."],
  ["bio-t7.0", "bio-t7.1", "Krebs cycle vs oxidative phosphorylation", "Glycolysis (cytoplasm), link reaction and Krebs cycle (matrix) make reduced NAD/FAD, CO₂ and a little ATP. Oxidative phosphorylation (inner membrane): the electron transport chain pumps H⁺, ATP synthase makes most of the ATP, and O₂ is the final electron acceptor."],
  ["bio-t5.1", "bio-t7.1", "Photophosphorylation vs oxidative phosphorylation", "Both make ATP by chemiosmosis through ATP synthase. Photophosphorylation: energy from light, thylakoid membranes. Oxidative: energy from reduced NAD/FAD, inner mitochondrial membrane, oxygen as the final acceptor."],
  ["bio-t6.4", "bio-t6.5", "Non-specific vs specific immunity", "Non-specific: the same fast response to any pathogen (barriers, inflammation, lysozyme, interferon, phagocytes). Specific: lymphocytes respond to one antigen, slower the first time, and leave memory cells."],
  ["bio-t2.5", "bio-t2.6", "Replication vs transcription", "Replication: the whole DNA molecule, both strands are templates, DNA polymerase, semi-conservative. Transcription: one gene, one template strand, RNA polymerase, makes mRNA with uracil instead of thymine."],
  ["bio-t1.5", "bio-t7.4", "Cardiac cycle vs control of heart rate", "Cardiac cycle: what chambers and valves do in one beat (pressure differences open and close the valves). Control: the SAN starts each beat, the AVN delays it, Purkyne fibres carry it to the apex; the medulla changes the rate."],
  ["bio-t7.4", "bio-t7.5", "Control of heart rate vs control of breathing", "Heart rate: cardiovascular centre in the medulla, sympathetic and vagus nerves to the SAN. Breathing: ventilation centre in the medulla, nerves to the intercostal muscles and diaphragm, driven mainly by CO₂ (pH) detected by chemoreceptors."],
  ["chem-bonding.0", "chem-bonding.1", "Ionic vs covalent bonding", "Ionic: electrostatic attraction between oppositely charged ions after electrons are transferred. Covalent: a shared pair of electrons attracted to both nuclei. Dative: both shared electrons come from one atom."],
  ["chem-bonding.5", "chem-imf.0", "Breaking bonds vs overcoming intermolecular forces", "Simple molecular substances melt and boil by overcoming intermolecular forces; their covalent bonds stay intact. Giant covalent structures (diamond, SiO₂) melt only when strong covalent bonds break."],
  ["chem-alkanes.4", "chem-alkenes.2", "Free radical substitution vs electrophilic addition", "Alkanes with halogens in UV: free radical substitution (initiation, propagation, termination; homolytic fission). Alkenes: electrophilic addition, the π bond attacks an electrophile, carbocation intermediate, heterolytic fission."],
  ["chem-halo-alc.0", "chem-arenes.1", "Nucleophilic vs electrophilic substitution", "Halogenoalkanes: a nucleophile (OH⁻, CN⁻, NH₃) attacks the δ+ carbon and replaces the halogen. Benzene: the delocalised ring attacks an electrophile (such as NO₂⁺) and then loses H⁺ to restore the ring."],
  ["chem-alkenes.2", "chem-carbonyls.1", "Electrophilic vs nucleophilic addition", "C=C is electron-rich and non-polar, so it attacks an electrophile: electrophilic addition. C=O is polar, so a nucleophile (such as CN⁻) attacks the δ+ carbon: nucleophilic addition."],
  ["chem-alkenes.1", "chem-carbonyls.0", "E/Z vs optical isomerism", "E/Z: restricted rotation about C=C with two different groups on each carbon. Optical: a chiral carbon with four different groups; the enantiomers rotate plane-polarised light in opposite directions."],
  ["chem-kinetics2.0", "chem-equilibria.0", "Rate equation vs Kc", "Kc uses equilibrium concentrations with the balanced equation's coefficients as powers. A rate equation's orders come only from experiment, never from the balanced equation."],
  ["chem-kin-eq1.1", "chem-kin-eq1.2", "Rate vs position of equilibrium", "A catalyst speeds up the forward and backward reactions equally: equilibrium is reached sooner but its position and K are unchanged. Only temperature changes the value of K."],
  ["chem-acids.1", "chem-acids.2", "Weak acid pH vs buffer pH", "Weak acid alone: [H⁺] = √(Ka[HA]). Buffer: [H⁺] = Ka[HA]/[A⁻], with large amounts of both the weak acid and its salt."],
  ["chem-alkenes.4", "chem-nitrogen.1", "Addition vs condensation polymers", "Addition polymers form from alkenes with no other product, and the backbone is all C–C. Condensation polymers (polyesters, polyamides) join two functional groups and lose a small molecule such as water or HCl each time."],
  ["chem-entropy.2", "chem-entropy.3", "Lattice energy vs hydration enthalpy", "Lattice energy: gaseous ions forming one mole of solid lattice (exothermic). Hydration enthalpy: gaseous ions becoming aqueous ions. Enthalpy of solution = −lattice energy + the sum of the hydration enthalpies."],
  ["chem-halo-alc.2", "chem-halo-alc.3", "Mass spectra vs infrared spectra", "Mass spectrum: the molecular ion peak gives the relative molecular mass, and fragments show parts of the structure. Infrared: absorptions identify bonds and functional groups (broad O–H, strong C=O near 1700 cm⁻¹)."],
  ["ma-p1-calc.1", "ma-p1-calc.2", "Differentiating vs integrating xⁿ", "Differentiate: multiply by the power, then reduce the power by 1. Integrate: increase the power by 1, divide by the new power, and add + c."],
  ["ma-p2-seq.1", "ma-p2-seq.2", "Arithmetic vs geometric series", "Arithmetic: add d each time, uₙ = a + (n − 1)d, Sₙ = n/2 [2a + (n − 1)d]. Geometric: multiply by r, uₙ = arⁿ⁻¹, Sₙ = a(1 − rⁿ)/(1 − r), and S∞ = a/(1 − r) only when |r| < 1."],
  ["ma-p2-seq.3", "ma-p4-alg.3", "Binomial: positive integer n vs any rational n", "Positive integer n: a finite expansion using ⁿCᵣ, valid for every x. Any rational n: write it as (1 + kx)ⁿ first, an infinite series, valid only for |kx| < 1."],
  ["ma-p4-int.0", "ma-p4-int.1", "Substitution vs integration by parts", "Substitution: one part is (nearly) the derivative of an inner function; change dx and the limits too. Parts: a product of two unrelated types (x eˣ, x sin x, ln x); u is the one that gets simpler when differentiated."],
  ["ma-p1-alg.8", "ma-p3-fun.3", "Transformations inside vs outside f", "Inside the bracket acts on x and goes the 'opposite' way: f(x + a) moves left by a, f(ax) stretches by 1/a horizontally. Outside acts on y as expected: f(x) + a moves up, af(x) stretches by a vertically."],
  ["ma-s1-cor.0", "ma-s3-cor.0", "PMCC vs Spearman's rank", "PMCC uses the actual values and measures linear correlation. Spearman's uses ranks and measures whether one variable rises (or falls) as the other does, not necessarily in a straight line."],
  ["ma-s2-bp.0", "ma-s2-bp.1", "Binomial vs Poisson", "Binomial: a fixed number of independent trials, two outcomes, constant p. Poisson: events occur singly, independently and at random at a constant average rate; mean = variance = λ."],
  ["ma-s1-drv.0", "ma-s2-crv.0", "Discrete vs continuous random variables", "Discrete: P(X = x) from a probability function, and the probabilities sum to 1. Continuous: probabilities are areas under f(x), the total area is 1, and P(X = x) = 0 for any single value."],
  ["ma-m1-kin.0", "ma-m2-kin.1", "suvat vs variable acceleration", "suvat only when acceleration is constant. When acceleration changes with time, differentiate (s → v → a) or integrate (a → v → s) instead."],
  ["ma-d1-gra.1", "ma-d1-gra.2", "Minimum spanning tree vs Dijkstra", "Kruskal and Prim connect every vertex with the least total weight. Dijkstra finds the shortest route from one start vertex; its tree is usually not the minimum spanning tree."],
  ["ma-d1-rte.0", "ma-d1-rte.1", "Route inspection vs travelling salesman", "Route inspection: travel every edge and return, pairing the odd vertices. Travelling salesman: visit every vertex and return, found with upper and lower bounds."],
  ["fm-fp1-crd.1", "fm-fp3-con.0", "Rectangular hyperbola vs FP3 hyperbola", "xy = c²: parameters (ct, c/t), asymptotes are the axes. x²/a² − y²/b² = 1: parameters (a cosh t, b sinh t) or (a sec θ, b tan θ), asymptotes y = ±(b/a)x."],
  ["ma-p2-exp.2", "fm-fp3-hyp.0", "Trig vs hyperbolic identities", "cos²x + sin²x = 1 but cosh²x − sinh²x = 1. Osborn's rule: change the sign of any term that contains a product of two sines."],
  ["ph-mech.4", "ph-mech.6", "Balanced forces vs Newton's third law pairs", "Balanced forces act on one object and can be different types (weight and reaction on a book). A third law pair acts on two different objects, is the same type, and is equal and opposite."],
  ["ph-mech.7", "ph-fmech.2", "Momentum vs kinetic energy in collisions", "Momentum is conserved in every collision with no external force. Kinetic energy is conserved only in elastic collisions."],
  ["ph-wave.0", "ph-wave.3", "Progressive vs standing waves", "Progressive waves transfer energy and every point has the same amplitude. Standing waves don't transfer energy; amplitude goes from zero at nodes to a maximum at antinodes, and points between adjacent nodes are in phase."],
  ["ph-elec.1", "ph-elec.4", "Resistance vs resistivity", "Resistance (Ω) belongs to one component. Resistivity (Ω m) is a property of the material: R = ρl/A."],
  ["ph-mat.2", "ph-mat.3", "Stiffness vs Young modulus", "Stiffness k (N m⁻¹) belongs to one object. Young modulus (Pa) = stress / strain is a property of the material."],
  ["ph-field.0", "ph-astro.0", "Electric vs gravitational fields", "Both follow an inverse square law for a point source. Gravity acts on mass and only attracts: g = GM/r². Electric fields act on charge and attract or repel: E = Q/4πε₀r²."],
  ["ph-field.5", "ph-field.6", "Motor effect vs electromagnetic induction", "Motor effect (left hand): a current in a field feels a force, F = BIl sin θ. Induction (Faraday and Lenz): a changing flux linkage induces an e.m.f. that opposes the change."],
  ["ph-field.3", "ph-nuc.3", "Capacitor discharge vs radioactive decay", "Both are exponential: Q = Q₀e^(−t/RC) and N = N₀e^(−λt). The time constant RC is the time to fall to 37%; a half-life is the time to fall to 50% (t½ = ln 2/λ, or RC ln 2 for a capacitor)."],
  ["ph-fmech.4", "ph-osc.0", "Circular motion vs simple harmonic motion", "Circular motion: acceleration v²/r towards the centre, constant in size. SHM: acceleration proportional to displacement and towards equilibrium, a = −ω²x, so its size changes."]
];
const mixKey = (m) => m[0] + "|" + m[1];
const mixById = (key) => MIXUPS.find(m => mixKey(m) === key);
// Pairs you've studied both halves of, in the units you sit.
function activeMixups(subjectKey = null) {
  return MIXUPS.filter(([a, b]) => [a, b].every(id => state.srs[id]?.last && lessonStudied(id) && pointInfo(id))
    && (!subjectKey || pointInfo(a).subjectKey === subjectKey || pointInfo(b).subjectKey === subjectKey));
}
// Never drilled first (newest pairs), then the most overdue.
function dueMixups(subjectKey = null) {
  const t = todayStr();
  return activeMixups(subjectKey).filter(m => { const s = state.mix?.[mixKey(m)]; return !s?.due || s.due <= t; })
    .sort((x, y) => (state.mix?.[mixKey(x)]?.due || "").localeCompare(state.mix?.[mixKey(y)]?.due || ""));
}
// The pair's own memory: the same model as a point, with a next-day first step.
function mixDone(key, p) {
  const t = todayStr(), s = (state.mix ||= {})[key] || {};
  if (s.last === t) return;
  const g = gradeFromPct(p), mem = nextMemory(memoryOf(s), g, s.last ? daysBetween(s.last, t) : 0);
  let interval = g === 1 ? 1 : Math.max(1, Math.round(intervalFor(mem.S, SRS.target)));
  if (!(s.reps > 0)) interval = Math.min(interval, g === 4 ? 3 : 1);
  state.mix[key] = { S: mem.S, D: mem.D, interval, reps: g === 1 ? 0 : (s.reps || 0) + 1, last: t, due: addDays(t, interval) };
}
// The drill: recall questions on the two points, each one named before it's answered.
function mixupItems(key) {
  const [a, b] = mixById(key);
  return [a, b, b, a].map(id => ({ type: "slot", pointId: id, mode: "recall", review: true, name: [a, b] }));
}
function startMixup(key) {
  const m = mixById(key); if (!m) return;
  startQuiz({ mode: "due", items: mixupItems(key), subjectKey: pointInfo(m[0]).subjectKey, mixup: key });
}

/* ---------- Sheets: recall then summary, and side by side ---------- */
function topicSummaryHtml(topicId) {
  const pts = topicPoints(topicId).filter(p => LESSONS[p.id]);
  return pts.map(p => {
    const L = LESSONS[p.id], T = typeof TEACH !== "undefined" ? TEACH[p.id] : null, studied = lessonStudied(p.id);
    const keys = (T?.sum?.length ? T.sum : L.notes.slice(0, 3)).map(x => typeof x === "string" ? x : String(x));
    return `<section class="sum-point ${studied ? "" : "not-yet"}"><h4>${escapeHtml(L.title)}${studied ? "" : ` <span class="pill">Not studied yet</span>`}</h4>
      <ul>${keys.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
      ${L.terms?.length ? `<p class="muted small"><strong>Key terms:</strong> ${escapeHtml(L.terms.join(", "))}</p>` : ""}
      ${L.mistake ? `<p class="small sum-mistake"><strong>Watch out:</strong> ${escapeHtml(L.mistake)}</p>` : ""}</section>`;
  }).join("");
}
function mixupSideHtml(key) {
  const [a, b, , tip] = mixById(key);
  const col = (id) => { const L = LESSONS[id]; return `<div class="mix-col"><h4>${escapeHtml(L.title)}</h4><ul>${L.notes.slice(0, 3).map(n => `<li>${escapeHtml(n)}</li>`).join("")}</ul></div>`; };
  return `<p class="box tip"><strong>The difference:</strong> ${escapeHtml(tip)}</p><div class="mix-cols">${col(a)}${col(b)}</div>`;
}
let reviewSheetBody = null;
function openReviewSheet({ title, sub = "", body, actions = "" }) {
  closeReviewSheet();
  document.body.insertAdjacentHTML("beforeend", `<div class="sheet-backdrop" id="review-sheet">
    <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="rs-h">
      <div class="sheet-grip" aria-hidden="true"></div>
      <div class="sheet-head"><div><h2 id="rs-h">${escapeHtml(title)}</h2>${sub ? `<p class="muted">${escapeHtml(sub)}</p>` : ""}</div>
        <button type="button" class="icon-btn sheet-close" aria-label="Close">${svgIcon('<path d="M6 6l12 12M18 6L6 18"/>', 22)}</button></div>
      <div class="sheet-body" id="rs-body">${body}</div>
      ${actions ? `<div class="sheet-actions row">${actions}</div>` : ""}
    </div></div>`);
  document.body.classList.add("sheet-open");
  overlayOpened("review");
  const root = $("review-sheet");
  root.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); closeReviewSheet(); } });
  requestAnimationFrame(() => root.querySelector("textarea, .sheet-close")?.focus({ preventScroll: true }));
}
function closeReviewSheet(fromHistory = false) {
  const el = $("review-sheet");
  if (!el) return;
  el.remove();
  document.body.classList.remove("sheet-open");
  if (!fromHistory) overlayClosed("review");
}
// Recall first: a blank page for the topic, then the one-page summary to check it against.
function openTopicRecall(topicId) {
  const t = topicPoints(topicId)[0]?.topic; if (!t) return;
  const ids = topicReviewIds(topicId, 99);
  openReviewSheet({ title: t.title, sub: "Recall first, then check",
    body: `<p>Before you look: write everything you remember about this topic. Rules, steps, examples, the words a mark scheme wants. Gaps are fine. Finding them is the point.</p>
      <label class="sr-only" for="rs-recall">What you remember</label>
      <textarea id="rs-recall" class="rs-recall" placeholder="Everything you can remember about ${escapeHtml(t.title)}"></textarea>
      <div class="row"><button type="button" class="btn primary" data-rs-reveal="${escapeHtml(topicId)}">Check against the summary</button></div>
      <div id="rs-summary" hidden></div>`,
    actions: ids.length ? `<button type="button" class="btn" data-rs-review="${escapeHtml(topicId)}">Recall questions on this topic (${Math.min(ids.length, 8)})</button>` : "" });
}
function openMixupSheet(key) {
  const m = mixById(key); if (!m) return;
  openReviewSheet({ title: m[2], sub: "Side by side", body: mixupSideHtml(key),
    actions: `<button type="button" class="btn primary" data-rs-mix="${escapeHtml(key)}">Drill this pair</button>` });
}

/* ---------- The memory card (Overview and Coach) ---------- */
const DOT_LABEL = { green: "Still solid", amber: "Review soon", red: "Needs a look" };
function agoText(d) { const n = daysBetween(d, todayStr()); return n === 0 ? "today" : n === 1 ? "yesterday" : `${n} days ago`; }
let memoryShowAll = false;
function memoryMapCard() {
  const subj = scope(), topics = coveredTopics(subj);
  if (!topics.length) return "";
  const fc = reviewForecast(7), mx = activeMixups(subj), dueMx = new Set(dueMixups(subj).map(mixKey));
  const shown = memoryShowAll ? topics : topics.slice(0, 6);
  const max = Math.max(1, ...fc.map(x => x.n));
  const count = (c) => topics.filter(t => t.colour === c).length;
  return `<section class="card memory-card" aria-labelledby="mem-h">
    <div class="card-head"><h3 id="mem-h">Your memory</h3><span class="muted">${count("green")} solid · ${count("amber")} review soon · ${count("red")} need a look</span></div>
    <div class="forecast" role="img" aria-label="Reviews booked for the next 7 days: ${fc.map(x => `${niceDate(x.d)} ${x.n}`).join(", ")}">
      ${fc.map(x => `<div class="fc-day"><span class="fc-bar"><span style="height:${Math.round(x.n / max * 100)}%"></span></span><span class="fc-n">${x.n}</span><span class="fc-d">${parseDate(x.d).toLocaleDateString(undefined, { weekday: "narrow" })}</span></div>`).join("")}
    </div>
    <ul class="mem-topics">${shown.map(t => `<li>
      <span class="mem-dot ${t.colour}" title="${DOT_LABEL[t.colour]}"></span>
      <span class="grow-1"><strong>${escapeHtml(t.topic.title)}</strong> <span class="muted small">${escapeHtml(t.unit.code)}</span>
        <span class="muted small mem-why">${DOT_LABEL[t.colour]} · ${t.ids.length} of ${t.of} points studied · last recalled ${agoText(t.last)}${t.due ? ` · ${plural(t.due, "point")} due now` : t.next ? ` · next ${relDays(daysBetween(todayStr(), t.next))}` : ""}</span></span>
      <span class="mem-btns"><button class="chip-btn" data-mem-recall="${t.topic.id}">Recall + summary</button>${t.due || t.colour !== "green" ? `<button class="chip-btn" data-mem-review="${t.topic.id}">Review</button>` : ""}</span></li>`).join("")}</ul>
    ${topics.length > 6 ? `<button class="btn ghost small-btn" data-mem-all="1">${memoryShowAll ? "Show fewer" : `Show all ${topics.length} topics`}</button>` : ""}
    ${mx.length ? `<h4 class="mem-sub">Mix-ups</h4><ul class="mem-topics">${mx.map(m => `<li><span class="mem-dot ${dueMx.has(mixKey(m)) ? "amber" : "green"}"></span>
      <span class="grow-1"><strong>${escapeHtml(m[2])}</strong><span class="muted small mem-why">${dueMx.has(mixKey(m)) ? "Drill due" : `Next drill ${relDays(daysBetween(todayStr(), state.mix[mixKey(m)].due))}`}</span></span>
      <span class="mem-btns"><button class="chip-btn" data-mix-side="${mixKey(m)}">Side by side</button><button class="chip-btn" data-mix-drill="${mixKey(m)}">Drill</button></span></li>`).join("")}</ul>` : ""}
  </section>`;
}
function rerenderStart() {
  if (currentTab === "home" && typeof renderHome === "function") renderHome();
  else if (currentTab === "coach" && typeof renderCoach === "function") renderCoach();
}
function initReview() {
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-mem-recall],[data-mem-review],[data-mem-all],[data-mix-side],[data-mix-drill],[data-rs-reveal],[data-rs-review],[data-rs-mix]");
    if (t?.closest("#review-sheet") === null && e.target.closest("#review-sheet") && !t) return;
    const root = $("review-sheet");
    if (root && (e.target === root || e.target.closest(".sheet-close"))) return closeReviewSheet();
    if (!t) return;
    const d = t.dataset;
    if (d.memRecall) return openTopicRecall(d.memRecall);
    if (d.memReview || d.rsReview) {
      const id = d.memReview || d.rsReview, ids = topicReviewIds(id);
      closeReviewSheet();
      return startQuiz({ mode: "due", items: reviewItems(ids), subjectKey: pointInfo(ids[0])?.subjectKey || scope() });
    }
    if (d.memAll) { memoryShowAll = !memoryShowAll; return rerenderStart(); }
    if (d.mixSide) return openMixupSheet(d.mixSide);
    if (d.mixDrill || d.rsMix) { closeReviewSheet(); return startMixup(d.mixDrill || d.rsMix); }
    if (d.rsReveal) {
      const box = $("rs-summary"); box.hidden = false;
      box.innerHTML = `<h3 class="rs-h3">The summary</h3><p class="muted small">Tick off in your head what you had. Anything you missed is what to recall next.</p>${topicSummaryHtml(d.rsReveal)}`;
      t.remove(); box.scrollIntoView?.({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
    }
  });
}
