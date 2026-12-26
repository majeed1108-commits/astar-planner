/* -----------------------------------------------------------------------
   A* PAPER LEVEL: CHEMISTRY UNIT 2 (WCH12), v6.26. Format: js/astar-chem-u1.js
   Original questions, not reviewed by a teacher. Started with titrations,
   which moved here from Unit 1 (Pearson's specification examines them in
   Unit 2, not Unit 1).
   ----------------------------------------------------------------------- */
(() => {
const A = (id, exam, ...qs) => { (window.ASTAR ||= {})[id] = { ...exam, qs }; };

A("chem-groups.5", {
  ask: ["A full titration calculation with a dilution, so one step scales up from 25.0 cm³ to the whole flask.", "A back titration: excess acid is added to a solid, and what's left over is titrated.", "How to do the practical accurately, and what each error does to the answer."],
  win: ["Labelled steps: moles used, ratio, moles in 25.0 cm³, moles in the flask, final answer.", "A mean from concordant titres only (within 0.20 cm³ of each other).", "The colour change the right way round for the indicator and what is in the flask."],
  lose: ["Forgetting to scale up by 10 (250 ÷ 25.0).", "Including the rough titre in the mean.", "Ignoring the 1 : 2 ratio for acids such as H₂SO₄ or bases such as Na₂CO₃."] },
  { q: "25.0 cm³ of a vinegar is made up to 250.0 cm³ with distilled water. 25.0 cm³ portions of the diluted vinegar need a mean titre of 21.60 cm³ of 0.100 mol dm⁻³ sodium hydroxide.\nCH₃COOH + NaOH → CH₃COONa + H₂O\nCalculate the concentration of ethanoic acid in the original vinegar in g dm⁻³.\n[Mr: CH₃COOH = 60.0]", marks: 4, kind: "calc", n: [0],
    ms: ["moles of NaOH = 0.100 × 0.02160 = 2.16 × 10⁻³ mol", "ratio 1 : 1, so 2.16 × 10⁻³ mol of acid in 25.0 cm³ of diluted vinegar, which is 0.0864 mol dm⁻³", "undo the dilution: 0.0864 × 10 = 0.864 mol dm⁻³", "0.864 × 60.0 = 51.8 g dm⁻³"], ans: "51.8 g dm⁻³",
    worked: ["Start with the solution you know everything about, NaOH: 0.100 × 0.02160 = 2.16 × 10⁻³ mol.", "The ratio is 1 : 1. Divide by 0.0250 dm³ for the diluted vinegar: 0.0864 mol dm⁻³.", "It was diluted from 25.0 to 250.0 cm³, which is 10 times, so the original is 0.864 mol dm⁻³.", "Multiply by the molar mass for g dm⁻³: 51.8 g dm⁻³."] },
  { q: "An indigestion tablet of mass 0.650 g contains calcium carbonate. It is added to 50.0 cm³ of 0.300 mol dm⁻³ hydrochloric acid, which is in excess. The acid left over needs 22.35 cm³ of 0.200 mol dm⁻³ sodium hydroxide.\nCaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂\nHCl + NaOH → NaCl + H₂O\nCalculate the percentage by mass of calcium carbonate in the tablet.\n[Mr: CaCO₃ = 100.1]", marks: 5, kind: "calc", n: [0],
    ms: ["moles of HCl added = 0.300 × 0.0500 = 0.0150 mol", "moles of HCl left over = moles of NaOH = 0.200 × 0.02235 = 4.47 × 10⁻³ mol", "moles of HCl that reacted with the tablet = 0.0150 − 0.00447 = 0.01053 mol", "moles of CaCO₃ = 0.01053 ÷ 2 = 5.265 × 10⁻³ mol, so mass = 0.527 g", "percentage = 0.527 ÷ 0.650 × 100 = 81.1%"], ans: "81.1%",
    worked: ["This is a back titration: total acid, minus the acid left over, is the acid that reacted.", "Total: 0.0150 mol. Left over: 4.47 × 10⁻³ mol. Reacted: 0.01053 mol.", "Two HCl react with each CaCO₃, so halve it: 5.265 × 10⁻³ mol.", "Mass = 5.265 × 10⁻³ × 100.1 = 0.527 g, which is 81.1% of the tablet."] });
})();
