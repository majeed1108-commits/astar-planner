/* =======================================================================
   QUESTION BANK (v7): one description for every question.

   questionRecord(pointId, qi) gives the same fields for any question in the app:
     { id, subject, board, specRef, topic, subtopic, difficulty 1-6, type, marks,
       seconds, ao, markScheme, modelAnswer, misconceptions, source, tagged }

   difficulty: 1 foundation · 2 standard · 3 advanced application · 4 multi-step
               5 A* discriminator · 6 unfamiliar or synoptic
   source:     "generated": written for this app by AI, never an official Pearson question
               (real Pearson questions are only ever linked to: js/ladder.js, js/papers.js)
   tagged:     "seed" if a person-readable record below was written for it and its answer
               was recomputed by the tests, "inferred" if the fields were worked out from
               the question's marks, command word and A* flag.

   SEED holds the full records: 30 questions on the first Chemistry and Biology unit.
   Spec references name the unit and topic only; statement numbers aren't invented.
   ======================================================================= */
const DIFFICULTY = [null, "Foundation", "Standard", "Advanced application", "Multi-step", "A* discriminator", "Unfamiliar or synoptic"];
// qid: [difficulty, assessment objective, [misconceptions], answer for the tests to recompute (or null)]
const SEED = {
  "chem-amounts.0#0": [1, "AO2", ["Multiplying mass by Mr instead of dividing"], () => 4.40 / 44.0],
  "chem-amounts.0#1": [2, "AO2", ["Counting molecules, not the 4 hydrogen atoms in each"], () => 0.5 * 4 * 6.02e23],
  "chem-amounts.0#2": [3, "AO2", ["Splitting the sulfate ion into S and O", "Forgetting there are two sodium ions"], () => 2.84 / 142.1 * 3 * 6.02e23],
  "chem-amounts.0#3": [5, "AO2", ["Using the Ar of bromine for Br₂", "Forgetting each molecule has two atoms"], () => 3.10 * 0.05 / 159.8 * 2 * 6.02e23],
  "chem-amounts.0#4": [4, "AO2", ["Not converting cm³ to dm³", "Counting 2 ions, not 5"], () => 0.04 * 0.025 * 5 * 6.02e23],
  "chem-amounts.1#0": [2, "AO2", ["Stopping at the empirical formula"], null],
  "chem-amounts.1#1": [4, "AO2", ["Dividing by the mass of hydrate, not anhydrous salt", "Saying “to make sure it has reacted”"], null],
  "chem-amounts.1#2": [5, "AO2", ["Forgetting to work out the oxygen first"], null],
  "chem-amounts.1#3": [6, "AO2", ["Leaving volume in cm³ in pV = nRT", "Leaving pressure in kPa"], null],
  "chem-amounts.1#4": [5, "AO3", ["Using one sample when it says use all the results"], null],
  "chem-amounts.2#0": [2, "AO2", ["Leaving spectator ions in", "Missing state symbols"], null],
  "chem-amounts.2#2": [3, "AO2", ["Splitting solid calcium carbonate into ions"], null],
  "chem-amounts.2#3": [3, "AO2", ["Charges that don't balance across the arrow"], null],
  "chem-amounts.2#5": [6, "AO2", ["Writing observations as names of products"], null],
  "chem-amounts.3#0": [2, "AO2", ["Using the mass ratio from the equation, not the mole ratio"], () => 25 / 100 * 56],
  "chem-amounts.3#2": [4, "AO2", ["Taking the smaller mass as the limiting reactant"], null],
  "chem-amounts.3#3": [5, "AO2", ["Forgetting the 2 in 2Fe", "Using the yield before the moles, upside down"], () => 0.82 * 2.5e6 / 159.6 * 2 * 55.8 * 0.91 / 1000],
  "chem-amounts.5#1": [3, "AO2", ["Forgetting m³ to cm³ is × 10⁶"], () => 0.05 * 8.31 * 300 / 101000 * 1e6],
  "chem-amounts.5#3": [4, "AO2", ["Leaving kPa or cm³ unconverted"], () => 0.25 / (101000 * 85e-6 / (8.31 * 373))],
  "chem-amounts.5#4": [5, "AO2", ["Leaving the temperature in °C", "Using the mole ratio the wrong way up"], () => 110000 * 0.065 / (8.31 * 303) * 2 / 3 * 65],
  "chem-atomic.2#1": [3, "AO1", ["Blaming nuclear charge, not electron-pair repulsion"], null],
  "chem-atomic.2#2": [3, "AO3", ["Counting the jump as the group number plus one"], null],
  "chem-bonding.2#2": [4, "AO2", ["Forgetting lone pairs when naming the shape"], null],
  "chem-bonding.5#3": [5, "AO2", ["Talking about intermolecular forces in a giant covalent lattice"], null],
  "bio-t1.0#0": [2, "AO1", ["Saying water “carries” without linking polarity to dissolving"], null],
  "bio-t1.0#3": [5, "AO2", ["Saying the ions bond covalently with water"], null],
  "bio-t1.7#0": [3, "AO3", ["Treating correlation as proof"], null],
  "bio-t1.7#4": [6, "AO3", ["Comparing percentages without the group sizes"], null],
  "bio-t1.11#0": [3, "AO2", ["Saying the curve shifts left", "Saying haemoglobin's affinity rises"], null],
  "bio-t1.11#4": [6, "AO2", ["Saying a left-shifted curve releases oxygen more easily"], null]
};
function inferDifficulty(q) {
  const k = qKindOf(q);
  if (q.x) return q.marks >= 7 ? 6 : 5;
  if (q.marks >= 5) return 4;
  if (["data", "evaluate"].includes(k)) return q.marks >= 3 ? 4 : 3;
  if (q.marks >= 3) return 3;
  return q.marks === 1 || k === "recall" ? 1 : 2;
}
const AO_OF = { recall: "AO1", describe: "AO1", explain: "AO2", compare: "AO2", calc: "AO2", equation: "AO2", method: "AO2", proof: "AO2", sketch: "AO2", data: "AO3", evaluate: "AO3", practical: "AO3" };
function questionRecord(id, qi) {
  const L = LESSONS[id], q = L?.questions[qi], p = pointInfo(id); if (!q || !p) return null;
  const s = SEED[`${id}#${qi}`], version = typeof qi === "string" && qi.startsWith("v.");
  const inferred = inferDifficulty(q);
  return { id: `${id}#${qi}`, subject: p.subject.name, board: "Pearson Edexcel IAL", specRef: `${p.unit.code} · ${p.topic.title}${L.spec ? ` · ${L.spec}` : ""}`, topic: p.topic.title, subtopic: L.title,
    difficulty: s ? s[0] : inferred, type: qKindOf(q), marks: q.marks, seconds: q.marks * SECONDS_PER_MARK, ao: s ? s[1] : AO_OF[qKindOf(q)] || "AO2",
    markScheme: q.ms, modelAnswer: q.worked?.join("\n") || q.ans || q.ms.join("\n"), misconceptions: s ? s[2] : L.mistake ? [L.mistake] : [], source: "generated", version, tagged: s ? "seed" : "inferred" };
}
/* The next question on a point, by how well it's known: one step above what you've shown, unseen first.
   challenge asks for difficulty 5 or 6. Returns a question key, or null. */
function chooseQuestion(id, { challenge = false, avoid = null } = {}) {
  const qs = LESSONS[id]?.questions; if (!qs) return null;
  const lv = masteryLevel(id).level ?? 0, want = challenge ? 5 : clamp(lv + 2, 2, 5);
  const open = qs.map((_, i) => i).filter(i => !qs[i].later && i !== avoid && (!challenge || questionRecord(id, i).difficulty >= 5));
  const fresh = open.filter(i => unseenQuestion(id, i));
  if (!fresh.length && !challenge) { const v = newVariant(id); if (v) return v; }
  const c = routeFor(id), fit = (i) => c && ROUTE_FITS[c]?.(qs[i]) ? -0.5 : 0;   // leans towards what was last getting in the way
  return (fresh.length ? fresh : open).sort((a, b) => Math.abs(questionRecord(id, a).difficulty - want) + fit(a) - Math.abs(questionRecord(id, b).difficulty - want) - fit(b) || a - b)[0] ?? null;
}
