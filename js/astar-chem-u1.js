/* -----------------------------------------------------------------------
   A* PAPER LEVEL: CHEMISTRY UNIT 1 (WCH11), v6.26
   Written after reading the WCH11 papers and mark schemes from January 2024
   to October 2025 beside Pearson's 2018 specification. For each lesson:
     ask  : how the real paper tests this point
     win  : what the mark schemes insist on
     lose : answers they refuse or ignore
     qs   : original questions at the level of the hardest real ones (hidden
            first step, several linked marks, working marked step by step)
   Questions are written for this app, never copied from Pearson, and not
   reviewed by a teacher. They are added after a lesson's other questions
   with x: 1, so saved scores never move and a lesson you've finished stays
   finished. One mark-scheme line per mark. Loaded by astar.js.
   ----------------------------------------------------------------------- */
(() => {
const A = (id, exam, ...qs) => { (window.ASTAR ||= {})[id] = { ...exam, qs }; };

/* ===================== Topic 1: amounts ===================== */
A("chem-amounts.0", {
  ask: ["A density, a drop of liquid or a volume of solution is given, and you must see that moles is the hidden middle step.", "Multiple choice on numbers of atoms or ions, with wrong options for forgetting to multiply by the atoms in the formula."],
  win: ["Every line of working, because marks go to steps.", "The number of atoms or ions per formula unit, shown as its own step."],
  lose: ["An answer to 1 significant figure.", "Molecules when the question says atoms."] },
  { q: "A dropper releases a 0.0500 cm³ drop of liquid bromine, Br₂. The density of bromine is 3.10 g cm⁻³. Calculate the number of bromine atoms in the drop. Give your answer to 3 significant figures.\n[Ar: Br = 79.9; L = 6.02 × 10²³ mol⁻¹]", marks: 4, kind: "calc", n: [3, 4],
    ms: ["mass = 3.10 × 0.0500 = 0.155 g", "moles of Br₂ = 0.155 ÷ 159.8 = 9.70 × 10⁻⁴ mol", "moles of Br atoms = 2 × 9.70 × 10⁻⁴ = 1.94 × 10⁻³ mol", "atoms = 1.94 × 10⁻³ × 6.02 × 10²³ = 1.17 × 10²¹ (3 s.f.)"], ans: "1.17 × 10²¹ atoms",
    worked: ["The question gives a volume and a density, so start with mass: 3.10 × 0.0500 = 0.155 g.", "Bromine is Br₂, so M = 2 × 79.9 = 159.8 g mol⁻¹ and n = 0.155 ÷ 159.8 = 9.70 × 10⁻⁴ mol of molecules.", "It asks for atoms, and each molecule has 2: 1.94 × 10⁻³ mol of atoms.", "Multiply by L: 1.17 × 10²¹ atoms."] },
  { q: "Calculate the total number of ions in 25.0 cm³ of 0.0400 mol dm⁻³ aluminium sulfate solution, Al₂(SO₄)₃(aq).\n[L = 6.02 × 10²³ mol⁻¹]", marks: 3, kind: "calc", n: [4],
    ms: ["moles of Al₂(SO₄)₃ = 0.0400 × 25.0 ÷ 1000 = 1.00 × 10⁻³ mol", "5 ions per formula unit (2 Al³⁺ and 3 SO₄²⁻), so 5.00 × 10⁻³ mol of ions", "ions = 5.00 × 10⁻³ × 6.02 × 10²³ = 3.01 × 10²¹"], ans: "3.01 × 10²¹ ions",
    worked: ["Moles in solution = concentration × volume in dm³ = 0.0400 × 0.0250 = 1.00 × 10⁻³ mol.", "Al₂(SO₄)₃ separates into 2 Al³⁺ and 3 SO₄²⁻, which is 5 ions. Sulfate stays together as one ion.", "5 × 1.00 × 10⁻³ × 6.02 × 10²³ = 3.01 × 10²¹ ions."] });

A("chem-amounts.1", {
  ask: ["Percentages for all but one element, so you find the last by subtraction.", "\"Show that the formula is…\", or Mr hidden behind pV = nRT.", "Water of crystallisation from a table or a graph of masses."],
  win: ["Three clear rows: percentage ÷ Ar, divide by the smallest, whole-number ratio.", "In a \"show that\", the final comparison with the Mr as well as the ratio."],
  lose: ["Dividing by atomic number, or by Mr of O₂ or Cl₂ instead of Ar.", "Rounding 1.5 or 1.33 to a whole number."] },
  { q: "A preservative contains 36.5% sodium and 25.5% sulfur by mass. The remainder is oxygen. Its molar mass is 126.1 g mol⁻¹. Show that its formula is Na₂SO₃. You must show your working.\n[Ar: O = 16.0, Na = 23.0, S = 32.1]", marks: 4, kind: "calc", n: [2, 3],
    ms: ["% oxygen = 100 − 36.5 − 25.5 = 38.0%", "moles: Na = 36.5 ÷ 23.0 = 1.587; S = 25.5 ÷ 32.1 = 0.794; O = 38.0 ÷ 16.0 = 2.375", "divide by 0.794: Na 2.00, S 1.00, O 2.99, so the empirical formula is Na₂SO₃", "mass of Na₂SO₃ = 46.0 + 32.1 + 48.0 = 126.1, which equals the molar mass"], ans: "Na₂SO₃, formula mass 126.1",
    worked: ["Oxygen isn't given, so subtract: 38.0%.", "Divide each percentage by its Ar: 1.587, 0.794 and 2.375.", "Divide by the smallest, 0.794: 2.00 : 1.00 : 2.99, which is 2 : 1 : 3.", "Finish the \"show that\": the formula mass is 126.1, the same as the molar mass, so the formula is Na₂SO₃."] },
  { q: "A volatile liquid contains 24.2% carbon and 4.1% hydrogen by mass. The rest is chlorine. When 0.620 g of the liquid is vaporised at 370 K and 100 kPa, it occupies 192 cm³. Deduce the molecular formula of the liquid.\n[Ar: H = 1.0, C = 12.0, Cl = 35.5; R = 8.31 J mol⁻¹ K⁻¹; pV = nRT]", marks: 6, kind: "calc", n: [2, 3],
    ms: ["% Cl = 71.7% and moles: C = 24.2 ÷ 12.0 = 2.02; H = 4.1 ÷ 1.0 = 4.1; Cl = 71.7 ÷ 35.5 = 2.02", "ratio 1 : 2 : 1, so the empirical formula is CH₂Cl", "p = 100 000 Pa and V = 1.92 × 10⁻⁴ m³", "n = pV ÷ RT = (100 000 × 1.92 × 10⁻⁴) ÷ (8.31 × 370) = 6.24 × 10⁻³ mol", "M = 0.620 ÷ 6.24 × 10⁻³ = 99.3 g mol⁻¹", "99.3 ÷ 49.5 = 2, so the molecular formula is C₂H₄Cl₂"], ans: "C₂H₄Cl₂",
    worked: ["Chlorine = 100 − 24.2 − 4.1 = 71.7%. Dividing by Ar gives 2.02 : 4.1 : 2.02, so CH₂Cl.", "The gas data gives the Mr. Convert first: 100 kPa = 100 000 Pa and 192 cm³ = 1.92 × 10⁻⁴ m³.", "n = 19.2 ÷ 3074.7 = 6.24 × 10⁻³ mol, so M = 0.620 ÷ 6.24 × 10⁻³ = 99.3 g mol⁻¹.", "One CH₂Cl unit has mass 49.5. 99.3 ÷ 49.5 is 2, so the molecule is C₂H₄Cl₂."] },
  { q: "Samples of hydrated sodium carbonate, Na₂CO₃·xH₂O, are heated to constant mass. The results are in the table.\n(a) Use all the results to find x. [4]\n(b) Give one reason why using several samples is better than using one. [1]\n[Mr: Na₂CO₃ = 106.0, H₂O = 18.0]", marks: 5, kind: "calc", n: [2],
    table: { head: ["Mass of hydrate / g", "Mass of Na₂CO₃ / g"], rows: [["2.00", "0.74"], ["4.00", "1.48"], ["6.00", "2.22"], ["8.00", "2.97"]] },
    ms: ["the masses are in a constant ratio (straight line through the origin): 1.00 g of hydrate gives 0.37 g of Na₂CO₃", "so 1.00 g of hydrate contains 0.63 g of water", "moles: Na₂CO₃ = 0.37 ÷ 106.0 = 0.00349; H₂O = 0.63 ÷ 18.0 = 0.0350", "ratio = 10.0, so x = 10 (a whole number)", "a mean or line of best fit reduces the effect of random error / shows up an anomalous result"], ans: "x = 10",
    worked: ["Divide each pair: 0.74 ÷ 2.00, 1.48 ÷ 4.00, 2.22 ÷ 6.00 and 2.97 ÷ 8.00 are all 0.37. This is the gradient if you plot a graph.", "In every 1.00 g of hydrate, 0.37 g is Na₂CO₃ and 0.63 g is water.", "Moles: 0.00349 and 0.0350. Dividing gives 10.0, so x = 10.", "Several results let you spot an odd one and average out small errors."] });

A("chem-amounts.2", {
  ask: ["An observation is described and you write the equation, or an equation is given and you say what you'd see.", "Equations for reactions you haven't met, with state symbols worth their own mark."],
  win: ["Balanced species first: the state symbol mark usually depends on them.", "Observations you could see: fizzing, solid disappears, colour change, precipitate."],
  lose: ["\"Hydrogen is given off\" as an observation. Say bubbles or effervescence.", "Splitting a solid into ions, or leaving spectator ions in."] },
  { q: "A strip of zinc is placed in colourless silver nitrate solution.\n(a) Give two observations you would make. [2]\n(b) Write the ionic equation for the reaction. Include state symbols. [2]", marks: 4, kind: "equation", n: [2, 5],
    ms: ["the zinc gets smaller / dissolves", "a grey or silvery solid (crystals) forms on the zinc", "Zn + 2Ag⁺ → Zn²⁺ + 2Ag", "Zn(s), Ag⁺(aq), Zn²⁺(aq) and Ag(s) all correct"], ans: "Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s)",
    worked: ["Zinc is more reactive, so it goes into solution as Zn²⁺ and silver metal comes out. You'd see the zinc shrink and silvery crystals grow.", "Nitrate is a spectator ion, so leave it out. Each Zn loses 2 electrons and each Ag⁺ gains 1, so you need 2Ag⁺.", "Check the charges: +2 on both sides."] },
  { q: "Two test-tube reactions are carried out.\nReaction 1: lead(II) nitrate solution is mixed with potassium iodide solution, and a yellow solid forms.\nReaction 2: solid magnesium carbonate is added to excess dilute nitric acid.\n(a) Write the ionic equation for Reaction 1, with state symbols. [2]\n(b) Write the ionic equation for Reaction 2, with state symbols. [2]\n(c) Give two observations for Reaction 2. [2]", marks: 6, kind: "equation", n: [2, 4, 5],
    ms: ["Pb²⁺ + 2I⁻ → PbI₂", "Pb²⁺(aq), I⁻(aq) and PbI₂(s)", "MgCO₃ + 2H⁺ → Mg²⁺ + CO₂ + H₂O", "MgCO₃(s), H⁺(aq), Mg²⁺(aq), CO₂(g) and H₂O(l)", "effervescence / fizzing / bubbles", "the white solid disappears, leaving a colourless solution"], ans: "Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s); MgCO₃(s) + 2H⁺(aq) → Mg²⁺(aq) + CO₂(g) + H₂O(l)",
    worked: ["Reaction 1 makes a solid, so it is a precipitation. The yellow solid is lead(II) iodide, PbI₂. K⁺ and NO₃⁻ are spectators.", "In Reaction 2 the carbonate is a solid, so it stays whole. Only the acid is written as H⁺(aq).", "For observations, say what you see: bubbles and a solid that disappears. \"Carbon dioxide forms\" is not an observation."] });

A("chem-amounts.3", {
  ask: ["Long chains of 4 to 6 marks: impure solid or solution, moles, ratio, mass, yield.", "Which reactant is in excess, then the percentage yield of a hydrated product."],
  win: ["Moles of both reactants, then a sentence saying which is in excess.", "A yield below 100%. Working from your own earlier answer still scores."],
  lose: ["Using masses, not moles, in the ratio.", "Leaving the water of crystallisation out of the product's Mr."] },
  { q: "Iron is extracted from an ore that contains 82.0% iron(III) oxide by mass.\nFe₂O₃ + 3CO → 2Fe + 3CO₂\nCalculate the mass of iron, in kg, produced from 2.50 tonnes of the ore if the percentage yield is 91.0%. Give your answer to 3 significant figures.\n[Mr: Fe₂O₃ = 159.6; Ar: Fe = 55.8; 1 tonne = 1000 kg]", marks: 5, kind: "calc", n: [0, 2],
    ms: ["mass of Fe₂O₃ = 0.820 × 2.50 × 10⁶ = 2.05 × 10⁶ g", "moles of Fe₂O₃ = 2.05 × 10⁶ ÷ 159.6 = 1.284 × 10⁴ mol", "moles of Fe = 2 × 1.284 × 10⁴ = 2.569 × 10⁴ mol", "maximum mass of Fe = 2.569 × 10⁴ × 55.8 = 1.433 × 10⁶ g", "actual mass = 0.910 × 1.433 × 10⁶ g = 1300 kg (3 s.f.)"], ans: "1300 kg (1.30 × 10³ kg)", check: { v: [1300], tol: 0.006, hint: "in kg" },
    worked: ["Only 82.0% of the ore reacts: 2.05 tonnes = 2.05 × 10⁶ g of Fe₂O₃.", "Moles of Fe₂O₃ = 2.05 × 10⁶ ÷ 159.6 = 12 845 mol. Each gives 2 Fe: 25 689 mol.", "Mass of Fe = 25 689 × 55.8 = 1.433 × 10⁶ g = 1433 kg if nothing is lost.", "With a 91.0% yield: 0.910 × 1433 = 1304 kg, which is 1300 kg to 3 s.f."] },
  { q: "A student reacts 3.00 g of copper(II) oxide with 50.0 cm³ of 0.800 mol dm⁻³ sulfuric acid, then crystallises the solution. The mass of dry CuSO₄·5H₂O crystals is 7.48 g.\nCuO + H₂SO₄ → CuSO₄ + H₂O\n(a) Show which reactant is in excess. [3]\n(b) Calculate the percentage yield of the crystals. [2]\n(c) Suggest one reason why the yield is less than 100%, other than spilling. [1]\n[Mr: CuO = 79.5, CuSO₄·5H₂O = 249.6]", marks: 6, kind: "calc", n: [0, 1, 2],
    ms: ["moles of CuO = 3.00 ÷ 79.5 = 0.0377 mol", "moles of H₂SO₄ = 0.800 × 0.0500 = 0.0400 mol", "they react 1 : 1, so the sulfuric acid is in excess", "maximum mass of crystals = 0.0377 × 249.6 = 9.42 g", "percentage yield = 7.48 ÷ 9.42 × 100 = 79.4%", "some copper(II) sulfate stays dissolved in the solution left after crystallising"], ans: "H₂SO₄ in excess; 79.4%", check: { v: [79.4], tol: 0.004, hint: "percentage yield" },
    worked: ["Find moles of both: 0.0377 mol of CuO and 0.0400 mol of H₂SO₄. The ratio is 1 : 1, so CuO runs out first and the acid is in excess.", "The limiting reactant sets the yield: 0.0377 mol of crystals at most. Use the Mr with water in it: 0.0377 × 249.6 = 9.42 g.", "7.48 ÷ 9.42 × 100 = 79.4%.", "Crystallising never removes everything: some salt is still in the solution."] });

A("chem-amounts.4", {
  ask: ["A concentration in g dm⁻³ or mol dm⁻³ from a mass, often of a hydrated solid.", "ppm of a gas in a room or the atmosphere, turned into moles or molecules."],
  win: ["cm³ to dm³ and m³ to dm³ shown as a step.", "ppm used as a fraction: volume × ppm ÷ 10⁶."],
  lose: ["Forgetting to scale down when the volume isn't 1 dm³.", "Using the anhydrous Mr for a hydrate."] },
  { q: "Hydrated sodium thiosulfate, Na₂S₂O₃·5H₂O, is used to make 250 cm³ of a solution of concentration 0.0800 mol dm⁻³.\n(a) Calculate the mass of Na₂S₂O₃·5H₂O needed. [2]\n(b) Calculate the concentration of sodium ions in the solution, in mol dm⁻³ and in g dm⁻³. [2]\n[Mr: Na₂S₂O₃·5H₂O = 248.2; Ar: Na = 23.0]", marks: 4, kind: "calc", n: [0, 1],
    ms: ["moles = 0.0800 × 0.250 = 0.0200 mol", "mass = 0.0200 × 248.2 = 4.96 g", "2 Na⁺ per formula unit, so 2 × 0.0800 = 0.160 mol dm⁻³", "0.160 × 23.0 = 3.68 g dm⁻³"], ans: "4.96 g; 0.160 mol dm⁻³; 3.68 g dm⁻³",
    worked: ["250 cm³ = 0.250 dm³, so 0.0200 mol is needed: 0.0200 × 248.2 = 4.96 g. The water of crystallisation is part of what you weigh.", "Each formula unit releases 2 Na⁺, so the sodium ion concentration is double: 0.160 mol dm⁻³. It doesn't depend on the volume.", "Multiply by the molar mass of Na⁺: 3.68 g dm⁻³."] },
  { q: "A classroom has a volume of 90.0 m³. During a lesson, the concentration of carbon dioxide rises from 420 ppm to 950 ppm by volume. Calculate the number of extra carbon dioxide molecules in the room.\n[Molar volume of gas = 24.0 dm³ mol⁻¹; L = 6.02 × 10²³ mol⁻¹]", marks: 4, kind: "calc", n: [5],
    ms: ["increase = 950 − 420 = 530 ppm", "extra volume = 530 ÷ 10⁶ × 90.0 = 0.0477 m³ = 47.7 dm³", "moles = 47.7 ÷ 24.0 = 1.99 mol", "molecules = 1.99 × 6.02 × 10²³ = 1.20 × 10²⁴"], ans: "1.20 × 10²⁴ molecules",
    worked: ["ppm is a fraction out of a million, so work with the increase: 530 ÷ 1 000 000 of the room.", "0.000530 × 90.0 m³ = 0.0477 m³. The molar volume is in dm³, so multiply by 1000: 47.7 dm³.", "47.7 ÷ 24.0 = 1.9875 mol, and × 6.02 × 10²³ gives 1.20 × 10²⁴ molecules."] });

A("chem-amounts.5", {
  ask: ["pV = nRT joined to something else: a density, an equation ratio, a percentage or an Mr.", "Core practical 1: work out the molar volume, then explain errors."],
  win: ["Unit conversions, which carry their own marks: °C to K, kPa to Pa, cm³ or dm³ to m³.", "The rearranged equation with numbers in it.", "For errors: what goes wrong, and which way it moves the answer."],
  lose: ["1 dm³ = 1000 m³ (it's 1 ÷ 1000).", "\"Human error\" as a reason."] },
  { q: "A car airbag is filled by the reaction 2NaN₃(s) → 2Na(s) + 3N₂(g). The airbag must hold 65.0 dm³ of nitrogen at 30 °C and 110 kPa. Calculate the mass of sodium azide, NaN₃, needed.\n[Ar: N = 14.0, Na = 23.0; R = 8.31 J mol⁻¹ K⁻¹; pV = nRT]", marks: 5, kind: "calc", n: [2, 3],
    ms: ["T = 303 K, p = 110 000 Pa and V = 0.0650 m³", "n(N₂) = pV ÷ RT = (110 000 × 0.0650) ÷ (8.31 × 303)", "n(N₂) = 2.84 mol", "n(NaN₃) = 2.84 × 2 ÷ 3 = 1.89 mol", "mass = 1.89 × 65.0 = 123 g"], ans: "123 g", check: { v: [123], tol: 0.006, hint: "in g" },
    worked: ["Convert everything first: 30 + 273 = 303 K, 110 000 Pa and 0.0650 m³.", "n = 7150 ÷ 2517.9 = 2.84 mol of nitrogen.", "The equation says 3 mol of N₂ comes from 2 mol of NaN₃, so multiply by 2 and divide by 3: 1.89 mol.", "M(NaN₃) = 23.0 + 3 × 14.0 = 65.0, so the mass is 123 g."] },
  { q: "In Core Practical 1, a student adds 0.150 g of calcium carbonate to excess dilute ethanoic acid, then quickly puts the bung in. The carbon dioxide is collected over water in a measuring cylinder. The volume collected is 33.5 cm³.\n(a) Calculate the molar volume of carbon dioxide from these results, in dm³ mol⁻¹. [2]\n(b) The accepted value under these conditions is 24.0 dm³ mol⁻¹. Give two reasons, linked to this method, why the student's value is low, with an improvement for each. [4]\n[Mr: CaCO₃ = 100.1]", marks: 6, kind: "practical", n: [5],
    ms: ["moles of CaCO₃ = moles of CO₂ = 0.150 ÷ 100.1 = 1.50 × 10⁻³ mol", "molar volume = 0.0335 ÷ 1.50 × 10⁻³ = 22.4 dm³ mol⁻¹", "some gas escapes before the bung is in", "keep the solid in a small tube inside the flask and tip it in once the bung is on", "some carbon dioxide dissolves in the water", "collect the gas in a gas syringe (or use water already saturated with CO₂)"], ans: "22.4 dm³ mol⁻¹",
    worked: ["The ratio is 1 : 1, so 1.50 × 10⁻³ mol of gas fills 0.0335 dm³. Dividing gives 22.4 dm³ mol⁻¹.", "A low value means some gas was made but not measured. Look for where it went.", "It can escape before the bung goes in, and carbon dioxide is slightly soluble in water. Match each fault with a change to the apparatus."] });

/* ===================== Topic 2: atomic structure ===================== */
A("chem-atomic.0", {
  ask: ["Compare two atoms or ions and give actual numbers of protons, neutrons and electrons.", "Multiple choice where an ion's charge changes the electron count."],
  win: ["One similarity and each difference, with numbers.", "\"Same number of protons, different number of neutrons\" for isotopes."],
  lose: ["\"More neutrons\" with no number.", "Defining isotopes by relative atomic mass."] },
  { q: "Potassium-40 is radioactive. Some of its atoms change into argon-40. Compare and contrast the atomic structure of an atom of potassium-40 with that of an atom of argon-40.", marks: 4, kind: "compare", n: [1, 2],
    ms: ["both have the same mass number: 40 protons and neutrons in total", "potassium has 19 protons and argon has 18", "potassium has 21 neutrons and argon has 22", "potassium has 19 electrons and argon has 18"],
    worked: ["Use the Periodic Table: K is element 19 and Ar is element 18.", "Neutrons = mass number − protons: 40 − 19 = 21 and 40 − 18 = 22.", "They are atoms, so electrons equal protons. \"Compare and contrast\" needs the similarity too: the same mass number."] },
  { q: "Consider the ions ²³Na⁺ and ²⁴Mg²⁺.\n(a) Give the two types of subatomic particle that are present in equal numbers in both ions, with the number of each. [2]\n(b) Explain which ion has the smaller radius. [2]", marks: 4, kind: "explain", n: [1, 4],
    ms: ["both have 12 neutrons", "both have 10 electrons", "Mg²⁺ is smaller", "it has more protons (12 compared with 11) attracting the same number of electrons"],
    worked: ["Na: 11 protons, 23 − 11 = 12 neutrons, and 11 − 1 = 10 electrons. Mg: 12 protons, 12 neutrons and 12 − 2 = 10 electrons.", "With equal electrons, the ion with more protons pulls them in more strongly, so Mg²⁺ is smaller."] });

A("chem-atomic.1", {
  ask: ["Work backwards from Ar to a missing isotope's abundance or mass number.", "Draw or predict molecular ion peaks for molecules containing chlorine.", "Explain a small peak at half the expected m/z."],
  win: ["The expression with every isotope in it, before you rearrange.", "A whole number for a mass number.", "Peak heights in the right ratio as well as the right m/z."],
  lose: ["A mass number such as 25.998 left as the final answer.", "Leaving the charge off an ion in a mass spectrum."] },
  { q: "A sample of lead has a relative atomic mass of 207.24. The table shows three of its four isotopes. Calculate the mass number of the fourth isotope. You must show your working.", marks: 4, kind: "calc", n: [1],
    table: { head: ["Mass number", "206", "207", "208"], rows: [["Abundance / %", "24.1", "22.1", "52.4"]] },
    ms: ["abundance of the fourth isotope = 100 − 24.1 − 22.1 − 52.4 = 1.4%", "207.24 = (206 × 24.1 + 207 × 22.1 + 208 × 52.4 + 1.4y) ÷ 100", "y = (20 724 − 20 438.5) ÷ 1.4 = 203.9", "mass number = 204 (must be a whole number)"], ans: "204", check: { v: [204], tol: 0.0001, hint: "a whole number" },
    worked: ["The abundances add up to 100%, so the fourth is 1.4%.", "Write the Ar equation with y as the unknown mass: 20 724 = 20 438.5 + 1.4y.", "y = 285.5 ÷ 1.4 = 203.9.", "A mass number counts protons and neutrons, so it is a whole number: 204."] },
  { q: "Bromine has two isotopes, ⁷⁹Br and ⁸¹Br, in the ratio 1 : 1. Chlorine has two isotopes, ³⁵Cl and ³⁷Cl, in the ratio 3 : 1.\n(a) Predict the m/z values and the ratio of heights of the molecular ion peaks for BrCl. [4]\n(b) There is also a small peak at m/z = 57. Give the formula of the ion that causes it. [1]", marks: 5, kind: "data", n: [2, 3, 6],
    ms: ["peaks at m/z 114, 116 and 118", "114 is ⁷⁹Br³⁵Cl (½ × ¾ = 3/8) and 118 is ⁸¹Br³⁷Cl (½ × ¼ = 1/8)", "116 has two sources, ⁸¹Br³⁵Cl and ⁷⁹Br³⁷Cl: 3/8 + 1/8 = 4/8", "ratio 3 : 4 : 1", "(⁷⁹Br³⁵Cl)²⁺, because 114 ÷ 2 = 57"], ans: "114 : 116 : 118 = 3 : 4 : 1",
    worked: ["List every combination: 79 + 35 = 114, 79 + 37 = 116, 81 + 35 = 116, 81 + 37 = 118.", "Multiply the chances for each one. 116 can be made in two ways, so add them.", "3/8 : 4/8 : 1/8 is 3 : 4 : 1.", "A 2+ ion appears at half its mass, so 57 is the 114 molecule with a 2+ charge."] });

A("chem-atomic.2", {
  ask: ["Explain a trend for 2 to 4 marks: down a group, across a period, or a dip.", "Equations for second or third ionisation energies with state symbols.", "Identify an element from successive values."],
  win: ["Down a group: larger radius, more shielding, less attraction, **despite** more protons.", "Dip 2 to 3: the electron comes from a p sub-shell, which is higher in energy than s.", "Dip 5 to 6: the electron is paired in a p orbital and is repelled."],
  lose: ["\"Atomic number increases\" in place of more protons or greater nuclear charge.", "\"Electron pairs repel\". It is the two electrons within one orbital that repel."] },
  { q: "The first ionisation energy of magnesium is 738 kJ mol⁻¹. The first ionisation energy of barium is 503 kJ mol⁻¹. A barium nucleus has 44 more protons than a magnesium nucleus. Explain why barium has the lower first ionisation energy.", marks: 4, kind: "explain", n: [1, 3],
    ms: ["the outer electron of barium is further from the nucleus / in a higher energy level / more shells", "there is more shielding from inner shells in barium", "so there is less attraction between the nucleus and the outer electron", "and this outweighs barium's greater nuclear charge"],
    worked: ["Go through the three factors in the same order every time: distance, shielding, nuclear charge.", "Distance and shielding both weaken the attraction in barium.", "The question points at the extra protons, so deal with them: the greater nuclear charge is outweighed."] },
  { q: "(a) Write the equation for the third ionisation energy of aluminium. Include state symbols. [2]\n(b) The first four ionisation energies of aluminium are 578, 1817, 2745 and 11 578 kJ mol⁻¹. Explain why the fourth is so much larger than the third. [3]", marks: 5, kind: "explain", n: [0, 2],
    ms: ["Al²⁺ → Al³⁺ + e⁻", "(g) on both Al²⁺ and Al³⁺", "the first three electrons are removed from the third shell", "the fourth is removed from the second shell, which is closer to the nucleus", "with less shielding, so it is attracted much more strongly"], ans: "Al²⁺(g) → Al³⁺(g) + e⁻",
    worked: ["The third ionisation energy starts from the 2+ ion, not from the atom, and only one electron leaves.", "Aluminium is 1s² 2s² 2p⁶ 3s² 3p¹. Three electrons are in shell 3.", "The fourth has to come from shell 2, so say all three things: new shell, closer to the nucleus, less shielding."] });

A("chem-atomic.3", {
  ask: ["Full configurations of atoms and ions up to krypton, in s, p, d notation or boxes.", "What an orbital is, the shape of s and p orbitals, and why arrows point in opposite directions."],
  win: ["\"A region that can hold up to two electrons with opposite spins\": two separate marks.", "Say sub-shell or orbital, never \"p shell\"."],
  lose: ["[Ar] shorthand when the question says full.", "\"Circle\" for the s orbital. It is spherical."] },
  { q: "(a) State what is meant by the term orbital. [2]\n(b) Give the full electronic configuration of a Ni²⁺ ion. [1]\n(c) Deduce the number of unpaired electrons in a Ni²⁺ ion. Explain your answer. [2]\n[Atomic number: Ni = 28]", marks: 5, kind: "explain", n: [1, 2, 4],
    ms: ["a region (within an atom) where electrons are likely to be found", "that can hold up to two electrons with opposite spins", "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸", "the five 3d orbitals are filled singly before pairing", "8 electrons give 3 pairs and 2 unpaired electrons"], ans: "2 unpaired electrons",
    worked: ["Ni is 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸ 4s². The 4s electrons leave first, so Ni²⁺ ends in 3d⁸.", "Put 8 electrons into 5 boxes: one in each first, then 3 more pair up. That leaves 2 boxes with a single electron."] },
  { q: "Explain whether all the electrons in the n = 3 energy level of a phosphorus atom have the same energy, and describe the shapes of the orbitals they occupy.", marks: 4, kind: "explain", n: [0, 1],
    ms: ["no: two are in the 3s sub-shell and three are in the 3p sub-shell", "electrons in 3p have higher energy than electrons in 3s", "the s orbital is spherical", "the p orbitals are dumbbell-shaped"],
    worked: ["Phosphorus is 1s² 2s² 2p⁶ 3s² 3p³, so level 3 contains two different sub-shells.", "Within one level, p is higher in energy than s.", "Shapes: sphere for s, dumbbell (figure of eight) for p."] });

A("chem-atomic.4", {
  ask: ["Explain or sketch melting temperatures across Period 2 or 3.", "Explain one high or low value from its structure and bonding."],
  win: ["Name the structure, name the force or bond that is overcome, then say how much energy that needs.", "For simple molecules, compare the number of electrons."],
  lose: ["Mentioning molecules or intermolecular forces for silicon, carbon or a metal.", "\"Covalent bonds break\" when a simple molecule melts."] },
  { q: "The table shows the melting temperatures of three Period 3 elements. Explain the order of these values.", marks: 4, kind: "explain", n: [2],
    table: { head: ["Element", "Phosphorus, P₄", "Sulfur, S₈", "Chlorine, Cl₂"], rows: [["Melting temperature / K", "317", "392", "172"]] },
    ms: ["all three are simple molecular", "melting overcomes London forces between molecules (not covalent bonds)", "number of electrons per molecule: S₈ > P₄ > Cl₂", "so S₈ has the strongest London forces and needs the most energy to melt"],
    worked: ["Use the formulae given. Electrons: S₈ has 8 × 16 = 128, P₄ has 4 × 15 = 60 and Cl₂ has 2 × 17 = 34.", "More electrons means stronger London forces, so more energy is needed to separate the molecules.", "That gives the order S₈, P₄, Cl₂."] },
  { q: "(a) State what is meant by a periodic property. [1]\n(b) Lithium melts at 454 K, carbon (diamond) at about 4000 K and nitrogen at 63 K. Explain the differences between these values in terms of structure and bonding. [5]", marks: 6, kind: "explain", n: [0, 2, 3],
    ms: ["a pattern in a property that repeats across each period", "lithium: metallic bonding, attraction between Li⁺ ions and delocalised electrons", "carbon: giant covalent lattice", "many strong covalent bonds must be broken, which needs the most energy", "nitrogen: simple molecules, N₂, with weak London forces between them", "London forces need least energy to overcome; lithium's metallic bonding is in between"],
    worked: ["Take each element in turn: structure, what holds it together, how much energy it takes.", "Keep the words separate. Ions and delocalised electrons belong to lithium, covalent bonds to carbon and London forces to nitrogen.", "Finish with a comparison, because the question asks about differences."] });

/* ===================== Topic 3: bonding and structure ===================== */
A("chem-bonding.0", {
  ask: ["Compare the melting temperatures of two ionic compounds.", "Describe an experiment that shows ions moving.", "Dot-and-cross diagrams of ions, and a labelled lattice."],
  win: ["Compare the ions: charge **and** radius, then the strength of attraction between ions.", "Diagrams: right electrons and right charge on each ion, with 2 separate Na⁺ for Na₂O."],
  lose: ["Any mention of molecules, covalent bonds or intermolecular forces.", "Comparing atoms (\"magnesium is smaller\") when you mean ions."] },
  { q: "Calcium oxide melts at 2613 °C and calcium chloride melts at 772 °C.\n(a) Explain why calcium oxide has the higher melting temperature. [3]\n(b) Explain why both compounds conduct electricity when molten but not when solid. [2]", marks: 5, kind: "explain", n: [0, 5],
    ms: ["O²⁻ has a higher charge than Cl⁻", "O²⁻ is smaller than Cl⁻ (a smaller ionic radius)", "so the electrostatic attraction between the ions is stronger in CaO and takes more energy to overcome", "when molten, the ions are free to move", "when solid, the ions are held in fixed positions in the lattice"],
    worked: ["Both contain Ca²⁺, so the difference must come from the negative ion.", "Compare O²⁻ with Cl⁻ on the two things that matter, charge and radius, then link to stronger attraction.", "For conduction, name the particle: ions. There are no delocalised electrons here."] },
  { q: "The ions S²⁻, Cl⁻, K⁺ and Ca²⁺ are isoelectronic.\n(a) State what is meant by isoelectronic. [1]\n(b) Put the ions in order of increasing radius and explain the order. [3]", marks: 4, kind: "explain", n: [2],
    ms: ["they have the same number of electrons (18)", "Ca²⁺ < K⁺ < Cl⁻ < S²⁻", "the number of protons increases from S²⁻ (16) to Ca²⁺ (20)", "so the same electrons are attracted more strongly and pulled closer to the nucleus"], ans: "Ca²⁺ < K⁺ < Cl⁻ < S²⁻",
    worked: ["Each has 18 electrons: 16 + 2, 17 + 1, 19 − 1 and 20 − 2.", "With equal electrons, only the protons differ. More protons means a stronger pull and a smaller ion.", "Read the order asked for: increasing, so the smallest comes first."] });

A("chem-bonding.1", {
  ask: ["Dot-and-cross diagrams of harder species: Al₂Cl₆, NH₄⁺, sulfate, or molecules with double bonds.", "Describe covalent bonding for 1 mark."],
  win: ["Attraction between **the shared pair** and **both nuclei**.", "Both electrons of a dative bond shown as the same symbol.", "Every lone pair on the outer atoms."],
  lose: ["\"Sharing electrons\" as a definition.", "Missing lone pairs on Cl, F or O."] },
  { q: "Boron trifluoride, BF₃, reacts with ammonia, NH₃, to form a single molecule, F₃BNH₃.\n(a) Explain why BF₃ can form this extra bond. [2]\n(b) Name the type of bond formed and explain how it forms. [2]", marks: 4, kind: "explain", n: [2, 4],
    ms: ["boron has only six electrons in its outer shell in BF₃", "so it can accept a pair of electrons", "dative covalent (coordinate) bond", "nitrogen donates its lone pair, so both shared electrons come from nitrogen"],
    worked: ["Count boron's outer electrons: 3 of its own plus 3 shared by the fluorines gives 6, two short of 8.", "Ammonia's nitrogen has a lone pair ready to give.", "When both electrons come from the same atom, it's a dative covalent bond."] },
  { q: "(a) Describe a dot-and-cross diagram for carbon monoxide, CO, which has a triple bond. Say how many electrons in the bond come from each atom, and where the lone pairs are. [3]\n(b) The bond in N₂ is shorter and stronger than the N–N bond in N₂H₄. Explain why. [2]", marks: 5, kind: "equation", n: [0, 1, 2, 3],
    ms: ["three shared pairs between C and O", "two pairs are made of one electron from each atom; the third is dative, with both electrons from oxygen", "one lone pair on carbon and one lone pair on oxygen", "N₂ has a triple bond (three shared pairs) and N₂H₄ has a single N–N bond (one pair)", "so there is a stronger attraction between the nuclei and the shared electrons in N₂"],
    worked: ["Carbon brings 4 outer electrons and oxygen brings 6: 10 in total. Three shared pairs use 6, leaving one lone pair on each atom.", "Carbon supplies 2 of the shared electrons and oxygen supplies 4, so one of the three pairs is dative.", "More shared electrons between the nuclei means more attraction, which pulls the atoms closer."] });

A("chem-bonding.2", {
  ask: ["Shapes you haven't learnt, worked out from electron pairs: often 5 or 6 pairs with a lone pair.", "Compare two species, such as a molecule and its ion.", "Draw in 3D with a wedge and a dashed bond, and give the angles."],
  win: ["Number of bonding pairs **and** lone pairs.", "Pairs repel to a position of minimum repulsion (maximum separation).", "Lone pairs repel more than bonding pairs, if there is one."],
  lose: ["\"Bonds repel\" or \"atoms repel\".", "Bipyramidal for ammonia: it is (trigonal) pyramidal."] },
  { q: "Boron trifluoride reacts with fluoride ions: BF₃ + F⁻ → BF₄⁻.\nExplain, using electron-pair repulsion theory, how the shape and bond angle change in this reaction.", marks: 5, kind: "explain", n: [0, 1, 4],
    ms: ["BF₃ has three bonding pairs (and no lone pairs) around boron", "so it is trigonal planar with a bond angle of 120°", "BF₄⁻ has four bonding pairs (and no lone pairs)", "so it is tetrahedral with a bond angle of 109.5°", "electron pairs repel to a position of minimum repulsion / maximum separation"],
    worked: ["Count pairs: boron has 3 outer electrons, plus 3 from fluorine, giving 3 pairs.", "F⁻ brings a lone pair that becomes a fourth bonding pair.", "Match each count to a shape and angle, then give the reason once: pairs get as far apart as possible."] },
  { q: "In chlorine trifluoride, ClF₃, the chlorine atom has 10 electrons in its outer shell.\n(a) Deduce the number of bonding pairs and lone pairs around chlorine. [1]\n(b) Describe the shape of ClF₃ and predict the F–Cl–F bond angle. [2]\n(c) Explain why the bond angle is slightly less than 90°. [1]", marks: 4, kind: "explain", n: [0, 3],
    ms: ["3 bonding pairs and 2 lone pairs", "T-shaped (based on a trigonal bipyramid, with both lone pairs around the middle)", "about 87° (accept 85 to 90°)", "lone pairs repel more than bonding pairs, pushing the bonds closer together"],
    worked: ["10 electrons is 5 pairs. Three bond to F, so two are lone pairs.", "Five pairs start as a trigonal bipyramid. Lone pairs take the roomier middle positions, which leaves a T.", "The angle in PCl₅ between top and middle is 90°. Lone pairs squeeze it to just below."] });

A("chem-bonding.3", {
  ask: ["Decide whether a molecule is polar and explain it from bonds **and** shape.", "Explain why something ionic has covalent character."],
  win: ["Two steps: the bonds are polar because electronegativity differs; the dipoles do or don't cancel because of the shape.", "Polarising power: small, highly charged cation. Polarisability: large anion."],
  lose: ["\"Symmetrical\" with no mention of dipoles cancelling.", "Talking about electronegativity of a whole molecule."] },
  { q: "BCl₃ and PCl₃ both contain polar bonds. Explain why PCl₃ is a polar molecule but BCl₃ is not.", marks: 4, kind: "explain", n: [2, 3],
    ms: ["the bonds are polar because chlorine is more electronegative than boron or phosphorus", "BCl₃ is trigonal planar (symmetrical), so the dipoles cancel", "PCl₃ is pyramidal because phosphorus has a lone pair", "so the dipoles in PCl₃ do not cancel and the molecule has an overall dipole"],
    worked: ["Work out the shapes first. Boron has 3 bonding pairs and no lone pairs; phosphorus has 3 bonding pairs and 1 lone pair.", "Flat and even: the three pulls cancel. Pyramid: the three pulls all lean one way.", "Say what happens to the dipoles in both molecules."] },
  { q: "Lithium iodide has much more covalent character than potassium fluoride. Explain why, using ideas about the cations and the anions.", marks: 4, kind: "explain", n: [5, 6],
    ms: ["Li⁺ is smaller than K⁺ (same charge)", "so Li⁺ has greater polarising power", "I⁻ is larger than F⁻, so it is more easily polarised", "Li⁺ distorts the electron cloud of I⁻, so electron density is partly shared between the ions"],
    worked: ["Compare cation with cation, then anion with anion.", "Charges are all 1, so the only difference is size. A small cation pulls hardest; a big anion is easiest to distort.", "Finish with what distortion means: some electron density sits between the ions, which is covalent character."] });

A("chem-bonding.4", {
  ask: ["Describe metallic bonding for 1 or 2 marks, often with a labelled diagram.", "Explain a property: conducting, high melting temperature, or an alloy being harder."],
  win: ["Electrostatic attraction between **metal ions** and **delocalised electrons**.", "In a diagram: regular rows of ions with the right charge, electrons in between."],
  lose: ["Any mention of molecules, intermolecular forces or ions moving.", "\"Free electrons\" with no mention of them moving or being delocalised."] },
  { q: "Potassium melts at 337 K and calcium melts at 1115 K.\n(a) Describe the bonding in a metal such as calcium. [2]\n(b) Explain why calcium has the higher melting temperature. [3]", marks: 5, kind: "explain", n: [0, 2],
    ms: ["(strong) electrostatic attraction", "between positive metal ions and delocalised electrons", "Ca²⁺ has a higher charge than K⁺ and is smaller", "calcium has two delocalised electrons per atom and potassium has one", "so the metallic bonding in calcium is stronger and needs more energy to overcome"],
    worked: ["Learn the two-part description: what the force is, and what it is between.", "Then compare the ions (charge and size) and the number of delocalised electrons.", "End with the link the question wants: stronger attraction, more energy, higher melting temperature."] },
  { q: "Brass is an alloy of copper and zinc. The zinc atoms are larger than the copper atoms.\n(a) Explain why brass is less malleable than pure copper. [2]\n(b) Explain why brass still conducts electricity. [1]", marks: 3, kind: "explain", n: [1, 3],
    ms: ["the different-sized atoms disrupt the regular layers", "so the layers cannot slide over each other as easily", "it still has delocalised electrons that can move through the structure"],
    worked: ["Pure copper bends because identical layers slide.", "Bigger zinc atoms break up the neat rows, so sliding is harder.", "The bonding is still metallic, so there are still mobile electrons."] });

A("chem-bonding.5", {
  ask: ["Explain a property of an unfamiliar solid by spotting which structure type it matches.", "Draw or compare diamond, graphite and graphene, and link a use to a property."],
  win: ["Structure first (giant covalent, simple molecular), then the bond or force, then the energy.", "Graphite: three bonds per carbon, one delocalised electron, weak forces between layers."],
  lose: ["\"Strong intermolecular forces\" for a giant structure.", "Giant covalent on its own, with no mention of many strong bonds."] },
  { q: "Silicon carbide, SiC, has the same type of structure as diamond.\n(a) Explain why silicon carbide has a very high melting temperature. [3]\n(b) Explain why silicon carbide does not conduct electricity but graphite does. [2]", marks: 5, kind: "explain", n: [1, 4, 5],
    ms: ["giant covalent lattice / structure", "with strong covalent bonds between the atoms", "many of these must be broken, which needs a lot of energy", "in SiC every outer electron is used in bonding, so there are no delocalised electrons", "in graphite each carbon forms three bonds, leaving one delocalised electron that can move along the layers"],
    worked: ["\"Same structure as diamond\" is the clue: giant covalent, four bonds per atom.", "Write structure, bond, energy as three separate points for three marks.", "For conducting, count bonds per atom: four leaves nothing free, three leaves one electron."] },
  { q: "Graphene is a single layer of graphite.\n(a) Describe the structure and bonding of graphene. [2]\n(b) Give two properties of graphene, each with a use that depends on it. [2]", marks: 4, kind: "describe", n: [5, 6],
    ms: ["one layer of carbon atoms in hexagons, each carbon covalently bonded to three others", "one electron per carbon is delocalised over the layer", "conducts electricity: electronic components, touch screens or batteries", "very strong for its mass: composite materials (or transparent: screens)"],
    worked: ["Describe one graphite layer: hexagons, three bonds each, one delocalised electron.", "For uses, always pair the property with the use. A use on its own doesn't answer the question."] });

/* ===================== Topic 4: organic and alkanes ===================== */
A("chem-alkanes.0", {
  ask: ["A skeletal or structural formula to name, and turn into molecular and empirical formulae.", "Explain why two compounds are in the same homologous series."],
  win: ["Longest chain, lowest numbers, alphabetical order.", "Same functional group, same **general** formula, differ by CH₂."],
  lose: ["\"Same molecular formula\" for a homologous series: that describes isomers.", "\"CH₂ molecule\". It is a CH₂ group."] },
  { q: "A compound has the structural formula (CH₃)₂CHCH(CH₂CH₃)₂.\n(a) Name the compound. [1]\n(b) Give its molecular formula and empirical formula. [2]\n(c) Name an unbranched alkane that is an isomer of it. [1]", marks: 4, kind: "recall", n: [1, 2],
    ms: ["3-ethyl-2-methylpentane", "molecular formula C₈H₁₈", "empirical formula C₄H₉", "octane"], ans: "3-ethyl-2-methylpentane, C₈H₁₈",
    worked: ["Draw it out. The longest chain is 5 carbons: CH₃–CH–CH–CH₂–CH₃, so pentane.", "Carbon 2 carries CH₃ and carbon 3 carries CH₂CH₃. Ethyl comes before methyl in the alphabet.", "Count the carbons: 2 + 1 + 1 + 4 = 8, so C₈H₁₈. Halve it for the empirical formula. The straight-chain C₈H₁₈ is octane."] },
  { q: "Fluoroethene, CH₂=CHF, and 1-fluoropropene, CH₃CH=CHF, are in the same homologous series.\n(a) Deduce the general formula of the series. [1]\n(b) Give two other features that show they belong to the same series. [2]", marks: 3, kind: "recall", n: [0],
    ms: ["CₙH₂ₙ₋₁F", "both have the same functional groups (C=C and F), so similar chemical properties", "they differ by a CH₂ group"], ans: "CₙH₂ₙ₋₁F",
    worked: ["Fluoroethene is C₂H₃F and 1-fluoropropene is C₃H₅F. H is one less than twice the carbons.", "The other features are the ones you learn: same functional group, similar chemical reactions, each member CH₂ more than the last."] });

A("chem-alkanes.1", {
  ask: ["Find structures from clues: \"does not decolourise bromine water\", \"has geometric isomers\".", "Draw the missing isomers in a set, often as skeletal formulae."],
  win: ["Remember rings: CₙH₂ₙ can be an alkene or a cycloalkane.", "A name and structure that agree."],
  lose: ["The same molecule drawn bent.", "Missing hydrogens in displayed formulae."] },
  { q: "Draw the skeletal formulae of all the structural isomers of C₆H₁₄, and name each one.", marks: 5, kind: "equation", n: [0, 1],
    ms: ["hexane", "2-methylpentane", "3-methylpentane", "2,2-dimethylbutane", "2,3-dimethylbutane"],
    worked: ["Work in order so you don't miss any: longest chain of 6, then 5, then 4.", "Chain of 5: the methyl can go on carbon 2 or 3. Carbon 4 is the same as 2 counted from the other end.", "Chain of 4: two methyls on the same carbon (2,2) or on neighbours (2,3). A chain of 3 can't hold the rest."] },
  { q: "Compounds P, Q, R and S all have the molecular formula C₄H₈.\nP and Q decolourise bromine water. P has two geometric isomers and Q is branched.\nR and S do not decolourise bromine water.\nIdentify P, Q, R and S by name.", marks: 4, kind: "recall", n: [0, 1, 2],
    ms: ["P is but-2-ene", "Q is methylpropene (2-methylprop-1-ene)", "R is cyclobutane", "S is methylcyclopropane (R and S may be swapped)"],
    worked: ["C₄H₈ fits CₙH₂ₙ, so each has either one C=C or one ring.", "Geometric isomers need two different groups on each carbon of the C=C: but-2-ene. The branched alkene is methylpropene.", "No reaction with bromine water means no C=C, so R and S are rings: four carbons, or three with a methyl group."] });

A("chem-alkanes.2", {
  ask: ["Complete or write equations for cracking and reforming.", "Describe how fractional distillation separates two named compounds."],
  win: ["Atoms balanced on both sides, with an alkene in the products of cracking.", "Boils first **and** condenses, then is collected."],
  lose: ["\"Distillation\" on its own when fractional distillation is needed.", "Saying bonds within molecules break in fractional distillation."] },
  { q: "Crude oil contains hexadecane, C₁₆H₃₄, and hexane, C₆H₁₄.\n(a) Explain how fractional distillation separates these two compounds. [2]\n(b) One mole of hexadecane is cracked to form two moles of propene, one mole of ethene and one mole of an alkane. Write the equation. [2]\n(c) Hexane is reformed into cyclohexane. Write the equation, and give one reason why reforming is useful. [2]", marks: 6, kind: "equation", n: [0, 1, 2, 4],
    ms: ["hexane has weaker London forces, so it has a lower boiling temperature", "so hexane rises further up the column and condenses nearer the top", "C₃H₆ and C₂H₄ identified as the alkenes", "C₁₆H₃₄ → 2C₃H₆ + C₂H₄ + C₈H₁₈", "C₆H₁₄ → C₆H₁₂ + H₂", "cyclic (or branched) hydrocarbons burn more smoothly / have a higher octane number"], ans: "C₁₆H₃₄ → 2C₃H₆ + C₂H₄ + C₈H₁₈",
    worked: ["Separating is physical: compare London forces and boiling temperatures, then say where each one condenses.", "For the cracking equation, subtract what you know: C 16 − 6 − 2 = 8, H 34 − 12 − 4 = 18, so C₈H₁₈. It fits CₙH₂ₙ₊₂, which confirms an alkane.", "Making a ring from a chain removes 2 H, so H₂ is the other product."] },
  { q: "An alkane X, C₁₄H₃₀, is cracked. One molecule of X gives one molecule of a branched alkane with 8 carbon atoms and two molecules of the same alkene, Y.\n(a) Write the equation for the reaction, using molecular formulae. [2]\n(b) Calculate the maximum mass, in kg, of Y from 396 kg of X. [3]\n[Ar: H = 1.0, C = 12.0]", marks: 5, kind: "calc", n: [2, 3],
    ms: ["alkane is C₈H₁₈ and Y is C₃H₆", "C₁₄H₃₀ → C₈H₁₈ + 2C₃H₆", "moles of X = 396 000 ÷ 198 = 2000 mol", "moles of Y = 2 × 2000 = 4000 mol", "mass of Y = 4000 × 42.0 = 168 000 g = 168 kg"], ans: "C₁₄H₃₀ → C₈H₁₈ + 2C₃H₆; 168 kg",
    worked: ["The alkane has 8 carbons, so it is C₈H₁₈. Subtract it from X: C₆H₁₂ is left, shared between two molecules of Y, so Y is C₃H₆.", "Mr of X = 14 × 12.0 + 30 × 1.0 = 198. Change kg to g: 396 000 ÷ 198 = 2000 mol.", "Each X gives two Y: 4000 mol. Mass = 4000 × 42.0 = 168 000 g, which is 168 kg."] });

A("chem-alkanes.3", {
  ask: ["A combustion equation, then a long calculation from volume of fuel to mass or volume of CO₂.", "How each pollutant forms, with conditions, and the problem it causes."],
  win: ["CO: incomplete combustion, not enough oxygen. NO: nitrogen and oxygen **from the air**, at high temperature.", "CO is toxic because it binds to haemoglobin, so less oxygen is carried."],
  lose: ["Nitrogen \"from the fuel\".", "Linking CO₂ to the ozone layer, or calling it toxic."] },
  { q: "A generator burns 2.40 dm³ of diesel fuel. Assume the fuel is only pentadecane, C₁₅H₃₂, with density 0.769 g cm⁻³.\n(a) Write the equation for the complete combustion of pentadecane. [1]\n(b) One tree takes in 60.0 g of carbon dioxide a day. Calculate the number of days the tree needs to take in all the carbon dioxide from this fuel. [5]\n[Mr: C₁₅H₃₂ = 212, CO₂ = 44.0]", marks: 6, kind: "calc", n: [0],
    ms: ["C₁₅H₃₂ + 23O₂ → 15CO₂ + 16H₂O", "mass of fuel = 2400 × 0.769 = 1846 g", "moles of fuel = 1846 ÷ 212 = 8.71 mol", "moles of CO₂ = 15 × 8.71 = 131 mol", "mass of CO₂ = 131 × 44.0 = 5746 g", "days = 5746 ÷ 60.0 = 95.8"], ans: "95.8 days (accept 96)", check: { v: [95.8], tol: 0.006, hint: "number of days" },
    worked: ["Balance carbon, then hydrogen, then oxygen: 30 + 16 = 46 O atoms, so 23O₂.", "The density is in g cm⁻³, so change 2.40 dm³ to 2400 cm³. Mass = 1845.6 g.", "Moles of fuel = 8.706. The equation gives 15 CO₂ for each: 130.6 mol, which is 5746 g.", "Divide by 60.0 g a day: 95.8 days. Keep the unrounded numbers in your calculator."] },
  { q: "Petrol engines produce carbon monoxide and nitrogen monoxide.\n(a) Explain how nitrogen monoxide forms in the engine. [2]\n(b) Explain why carbon monoxide is toxic. [2]\n(c) Write the equation for the reaction that removes both gases in a catalytic converter. [1]", marks: 5, kind: "explain", n: [0, 1, 2],
    ms: ["nitrogen and oxygen from the air react", "because of the high temperature in the engine (or the spark)", "carbon monoxide binds (strongly) to haemoglobin", "so the blood carries less oxygen", "2CO + 2NO → 2CO₂ + N₂"], ans: "2CO + 2NO → 2CO₂ + N₂",
    worked: ["Two marks for NO means two facts: where the elements come from, and the condition that makes them react.", "For toxicity, go beyond \"poisonous\": say what it binds to and what follows.", "Carbon monoxide takes the oxygen from NO, leaving N₂. Balance with 2s."] });

A("chem-alkanes.4", {
  ask: ["Any step of the mechanism for an alkane you haven't practised.", "Initiation with half-arrows and the condition; a termination step that makes a named product.", "Why the method is not useful for making one product."],
  win: ["Half-arrows from the bond, one to each atom, and UV light.", "The dot on every radical, in every step.", "Further substitution, so a mixture of products."],
  lose: ["H• in any step.", "\"Light\" without UV or sunlight. Charges on radicals."] },
  { q: "Cyclohexane, C₆H₁₂, reacts with chlorine.\n(a) Give the initiation step, stating the condition and describing the arrows you would draw. [3]\n(b) Give the two propagation steps that form chlorocyclohexane, C₆H₁₁Cl. [2]\n(c) Give a termination step that forms a hydrocarbon. [1]", marks: 6, kind: "equation", n: [1, 2, 3, 6],
    ms: ["Cl₂ → 2Cl•", "ultraviolet (UV) light", "two curly half-arrows from the Cl–Cl bond, one to each Cl", "Cl• + C₆H₁₂ → •C₆H₁₁ + HCl", "•C₆H₁₁ + Cl₂ → C₆H₁₁Cl + Cl•", "2•C₆H₁₁ → C₁₂H₂₂"],
    worked: ["The steps are the same for every alkane. Only the formula changes.", "First propagation: Cl• takes an H and makes HCl. Second: the carbon radical takes a Cl from Cl₂ and gives Cl• back.", "A hydrocarbon has no chlorine, so join two C₆H₁₁ radicals: C₁₂H₂₂."] },
  { q: "5.80 g of butane reacts with bromine in UV light. After separation, 3.43 g of 1-bromobutane is obtained.\nC₄H₁₀ + Br₂ → C₄H₉Br + HBr\n(a) Calculate the percentage yield of 1-bromobutane. [3]\n(b) Suggest two reasons why the yield is low. [2]\n[Mr: C₄H₁₀ = 58.0, C₄H₉Br = 136.9]", marks: 5, kind: "calc", n: [4],
    ms: ["moles of butane = 5.80 ÷ 58.0 = 0.100 mol", "maximum mass of 1-bromobutane = 0.100 × 136.9 = 13.69 g", "yield = 3.43 ÷ 13.69 × 100 = 25.1%", "further substitution forms compounds with more than one bromine", "bromine can also replace a hydrogen on carbon 2, forming 2-bromobutane (or termination forms other products)"], ans: "25.1%", check: { v: [25.1], tol: 0.006, hint: "percentage yield" },
    worked: ["Moles of butane = 0.100, and the ratio is 1 : 1, so at most 13.69 g can form.", "3.43 ÷ 13.69 × 100 = 25.1%.", "Radicals aren't selective: they attack more than once and in more than one place."] });

A("chem-alkanes.5", {
  ask: ["A specific experiment, and you suggest precautions with reasons.", "The difference between hazard and risk."],
  win: ["Pair each hazard with its own precaution: toxic vapour with a fume cupboard, flammable liquid with no naked flame.", "Risk as the **chance** of harm."],
  lose: ["Goggles and lab coat as a general answer.", "\"Be careful\" or \"wear a mask\"."] },
  { q: "A student plans to heat 50 cm³ of cyclohexene, a flammable liquid with a harmful vapour, in an open beaker over a Bunsen burner.\n(a) Explain the difference between a hazard and a risk, using this experiment. [2]\n(b) Suggest three changes that would reduce the risk, with a reason for each. [3]", marks: 5, kind: "practical", n: [0, 1, 2],
    ms: ["hazard: something that could cause harm, here the flammable liquid or harmful vapour", "risk: the chance that it does cause harm, here high because of the open beaker and flame", "heat with a water bath or electric heater, so there is no flame to ignite the vapour", "work in a fume cupboard, so the vapour isn't breathed in", "use a smaller volume, so less vapour forms and a fire would be smaller"],
    worked: ["The hazard belongs to the substance and doesn't change. The risk depends on what you do with it.", "Take each hazard in turn. Flammable: remove the flame. Harmful vapour: remove the vapour. Both: use less.", "Every suggestion needs its reason to score."] },
  { q: "A student plans to add bromine to cyclohexene, using 25 cm³ of cyclohexene in an open beaker, warmed with a Bunsen burner. Bromine is toxic, corrosive and volatile. Cyclohexene is flammable.\nGive three changes that would lower the risk. Justify each one from the hazard it deals with. [6]", marks: 6, kind: "practical", n: [1, 2],
    ms: ["no naked flame: use a water bath or electric heater", "because cyclohexene is flammable", "work in a fume cupboard", "because bromine vapour is toxic", "use a smaller amount, or dilute bromine water in place of bromine", "so there is less harm if there is a spill, or less toxic vapour forms (allow gloves, because bromine is corrosive)"],
    worked: ["Take the hazards in the question one at a time, and write a pair for each: the change, then the reason.", "Flammable: swap the flame for a water bath. Toxic and volatile: fume cupboard.", "The third pair is about scale or a safer form: use dilute bromine water or a much smaller volume. Goggles alone would not score, because they are standard."] });

/* ===================== Topic 5: alkenes ===================== */
A("chem-alkenes.0", {
  ask: ["Describe how σ and π bonds differ, with a labelled diagram, for up to 4 marks.", "Count σ and π bonds in a molecule."],
  win: ["σ: end-on overlap, between the nuclei. π: sideways overlap of p orbitals, above and below.", "A diagram showing **orbitals or electron density**, not lines."],
  lose: ["A diagram using only lines for bonds.", "\"The π bond is stronger\"."] },
  { q: "The double bond in ethene is made of a σ bond and a π bond.\n(a) Describe how each bond forms and where its electron density is. [4]\n(b) Explain why the C=C bond is stronger than a C–C bond, but not twice as strong. [2]", marks: 6, kind: "describe", n: [0, 1, 2, 3],
    ms: ["σ bond: end-on (head-on) overlap of orbitals", "electron density lies between the two nuclei", "π bond: sideways overlap of p orbitals", "electron density lies above and below the line joining the nuclei", "C=C has a σ bond and a π bond, and C–C has only a σ bond", "the π bond is weaker than the σ bond because sideways overlap is less effective"],
    worked: ["Give each bond two facts: how the orbitals overlap and where the electrons end up.", "If you can draw it, show two p orbitals side by side with a region above and a region below labelled π.", "For strength, add up the parts: one strong σ plus one weaker π is less than two σ bonds."] },
  { q: "Cyclohexene has the molecular formula C₆H₁₀ and contains one C=C bond.\nDeduce the number of σ bonds and π bonds in one molecule. Show how you worked it out.", marks: 3, kind: "recall", n: [0, 2],
    ms: ["10 C–H σ bonds", "6 σ bonds between carbon atoms around the ring (including one in the C=C), so 16 σ bonds in total", "1 π bond"], ans: "16 σ bonds and 1 π bond",
    worked: ["Every bond, single or double, contains exactly one σ bond.", "A six-membered ring has 6 carbon–carbon links, so 6 σ. Add 10 C–H bonds: 16.", "Only the double bond has a π bond: 1."] });

A("chem-alkenes.1", {
  ask: ["Explain why one alkene has geometric isomers and another does not.", "Name or draw E and Z isomers where cis and trans don't work."],
  win: ["**Restricted rotation** about the C=C.", "Two **different** groups on **each** carbon of the C=C, naming the groups.", "Priority by atomic number of the attached atom."],
  lose: ["\"The molecule can't rotate\" with no mention of the double bond.", "\"Different molecules on each side\"."] },
  { q: "3-methylpent-2-ene, CH₃CH=C(CH₃)CH₂CH₃, exists as two geometric isomers.\n(a) Explain why it has geometric isomers. [2]\n(b) Explain, using priorities, which arrangement is the Z isomer. [3]", marks: 5, kind: "explain", n: [1, 2, 3],
    ms: ["restricted rotation about the C=C bond", "each carbon of the C=C has two different groups: H and CH₃ on one, CH₃ and C₂H₅ on the other", "on carbon 2, CH₃ has priority over H (carbon has a higher atomic number)", "on carbon 3, CH₂CH₃ has priority over CH₃ (the first atoms are both C, so compare what they carry: C, H, H beats H, H, H)", "in the Z isomer, the CH₃ on carbon 2 and the CH₂CH₃ on carbon 3 are on the same side"],
    worked: ["Always give both conditions for geometric isomers: no rotation, and two different groups on each carbon.", "Rank the pair on each carbon by atomic number. When the first atoms tie, move one atom further out.", "Z means the two higher-priority groups are together, on the same side."] },
  { q: "There are five alkenes with the molecular formula C₅H₁₀ that are structural isomers of each other.\nExplain which one of pent-1-ene, pent-2-ene and 2-methylbut-2-ene can exist as E and Z isomers, and why the other two cannot.", marks: 3, kind: "explain", n: [1],
    ms: ["pent-2-ene: each carbon of the C=C has two different groups (H and CH₃; H and C₂H₅)", "pent-1-ene: one carbon of the C=C has two hydrogen atoms", "2-methylbut-2-ene: one carbon of the C=C has two methyl groups"],
    worked: ["Write each structure: CH₂=CHCH₂CH₂CH₃, CH₃CH=CHCH₂CH₃ and (CH₃)₂C=CHCH₃.", "Check each C=C carbon separately. If either one carries two identical groups, there are no geometric isomers.", "Only pent-2-ene passes on both carbons."] });

A("chem-alkenes.2", {
  ask: ["The full mechanism for 4 marks, with dipoles, curly arrows, the carbocation and the lone pair.", "Why one product is the major product.", "Steam and hydrogen: catalysts and products."],
  win: ["Arrow from the C=C **to** the Hδ⁺, and from the H–Br bond **to** Brδ⁻.", "Arrow from the lone pair on Br⁻ to the C⁺.", "\"Forms via a secondary **carbocation**, which is more stable than the primary\"."],
  lose: ["\"2-bromopropane is a secondary carbocation\".", "Half-arrows, or arrows starting at an atom or a charge."] },
  { q: "Hydrogen bromide reacts with 2-methylpropene, (CH₃)₂C=CH₂.\nGive the mechanism for the formation of the major product. If you can't draw, describe each arrow, dipole and charge.", marks: 6, kind: "equation", n: [1, 3, 5],
    ms: ["dipole on HBr: Hδ⁺ and Brδ⁻", "curly arrow from the C=C bond to the Hδ⁺", "curly arrow from the H–Br bond to the Brδ⁻", "tertiary carbocation (CH₃)₃C⁺ as the intermediate", "Br⁻ with a lone pair, and a curly arrow from the lone pair to the C⁺", "product 2-bromo-2-methylpropane, (CH₃)₃CBr"],
    worked: ["Hydrogen adds to the CH₂ end, because that puts the positive charge on the carbon with three alkyl groups.", "Draw two arrows in step 1 (C=C to H, bond to Br) and one in step 2 (lone pair to C⁺).", "Then check your drawing for dipoles, the + charge, the − charge and the lone pair. These are the marks people drop."] },
  { q: "But-1-ene and but-2-ene both react with steam.\n(a) State the type of catalyst needed. [1]\n(b) But-1-ene forms two alcohols but but-2-ene forms only one. Name the alcohols and explain why. [4]", marks: 5, kind: "explain", n: [4],
    ms: ["an acid catalyst (phosphoric acid, H₃PO₄)", "H and OH can add either way round across the C=C", "but-1-ene forms butan-1-ol and butan-2-ol", "but-2-ene is symmetrical, so OH on either carbon gives the same product", "but-2-ene forms only butan-2-ol"],
    worked: ["Steam adds H to one carbon of the C=C and OH to the other.", "In but-1-ene the two carbons are different, so OH on carbon 1 or carbon 2 gives different alcohols.", "In but-2-ene, OH on carbon 2 or carbon 3 is the same molecule counted from the other end."] },
  { q: "Bromine, Br₂, is a non-polar molecule, but it still reacts with ethene.\n(a) Explain why bromine is non-polar. [1]\n(b) Explain how ethene is able to react with bromine. [2]\n(c) Name the type of reaction and mechanism. [1]", marks: 4, kind: "explain", n: [0, 2],
    ms: ["both atoms are the same, so there is no difference in electronegativity", "the C=C (π bond) has high electron density, which repels the electrons in the Br–Br bond", "this induces a dipole, making the nearer bromine δ+", "electrophilic addition"],
    worked: ["Same atom at both ends means the pair is shared equally.", "As the molecules approach, the π electrons push the bromine electrons away. The near end becomes δ+ and can be attacked.", "Give both words: electrophilic and addition."] });

A("chem-alkenes.3", {
  ask: ["What a colour change, or no change, tells you about a structure.", "Products and colours for bromine water and acidified manganate(VII)."],
  win: ["Start and end colours.", "Say what the result means: no C=C present, so an alkane or cycloalkane."],
  lose: ["\"Clear\" for colourless.", "\"No reaction\" with no colour when you're asked what you see."] },
  { q: "Hydrocarbon Y contains 87.8% carbon by mass and has Mr = 82.0. 0.0100 mol of Y reacts with exactly 0.0200 mol of bromine.\n(a) Deduce the molecular formula of Y. [3]\n(b) Deduce what the reaction with bromine shows about the structure of Y. [1]\n(c) State what you would see when a few drops of bromine water are shaken with an excess of Y. [1]\n[Ar: H = 1.0, C = 12.0]", marks: 5, kind: "calc", n: [0],
    ms: ["% H = 12.2; moles: C = 87.8 ÷ 12.0 = 7.32 and H = 12.2 ÷ 1.0 = 12.2", "ratio 1 : 1.67 = 3 : 5, so the empirical formula is C₃H₅", "82.0 ÷ 41.0 = 2, so the molecular formula is C₆H₁₀", "1 mol of Y reacts with 2 mol of Br₂, so it has two C=C bonds", "orange to colourless"], ans: "C₆H₁₀, with two C=C bonds",
    worked: ["Hydrocarbon means only C and H, so hydrogen is 12.2%.", "7.32 : 12.2 is 1 : 1.67. That ends in .67, so multiply by 3: 3 : 5.", "C₃H₅ has mass 41.0, so double it: C₆H₁₀.", "Each C=C adds one Br₂. The ratio 0.0100 : 0.0200 is 1 : 2, so there are two C=C bonds."] },
  { q: "Cyclohexene is shaken with acidified potassium manganate(VII).\n(a) State the colour change. [1]\n(b) Name the organic product and the type of reaction. [2]", marks: 3, kind: "recall", n: [2, 3],
    ms: ["purple to colourless", "cyclohexane-1,2-diol", "oxidation"],
    worked: ["Manganate(VII) is purple and is used up.", "An OH group adds to each carbon of the C=C, giving a diol on neighbouring carbons.", "Oxygen is added, so it's oxidation."] });

A("chem-alkenes.4", {
  ask: ["Draw one or two repeat units, or work back from the polymer to the monomer.", "Advantages and disadvantages of ways to deal with polymer waste."],
  win: ["Brackets, extension bonds and n, with a single C–C bond.", "Side groups hanging off the two main-chain carbons, never in the chain.", "A specific point: \"incinerating PVC releases toxic HCl\"."],
  lose: ["A C=C left in the repeat unit.", "\"Bad for the environment\" or \"cheap\"."] },
  { q: "A polymer has the repeat unit –CH(CH₃)–CH(CH₂CH₃)–.\n(a) Give the structure and name of the monomer. [2]\n(b) A chain of this polymer has a relative molecular mass of 2.80 × 10⁵. Calculate the number of repeat units in the chain. [2]\n(c) Explain why the atom economy for making the polymer is 100%. [1]\n[Ar: H = 1.0, C = 12.0]", marks: 5, kind: "calc", n: [0, 1],
    ms: ["CH₃CH=CHCH₂CH₃", "pent-2-ene", "Mr of the repeat unit, C₅H₁₀ = 70.0", "2.80 × 10⁵ ÷ 70.0 = 4000", "it is addition polymerisation, so the polymer is the only product"], ans: "pent-2-ene; 4000 repeat units", check: { v: [4000], tol: 0.001, hint: "number of repeat units" },
    worked: ["Put the double bond back between the two main-chain carbons: CH₃CH=CHCH₂CH₃. The C=C starts at carbon 2 of five, so pent-2-ene.", "The repeat unit has the same formula as the monomer: C₅H₁₀, mass 70.0.", "Divide the chain's mass by 70.0: 4000 units.", "Every atom of the monomer ends up in the polymer."] },
  { q: "Waste poly(chloroethene), PVC, can be incinerated.\n(a) Give one advantage of incinerating polymer waste. [1]\n(b) Identify the toxic, acidic gas formed when PVC burns, and explain how it can be removed from the waste gases. [2]\n(c) Give one other way chemists reduce the problems of polymer waste. [1]", marks: 4, kind: "explain", n: [4, 5],
    ms: ["the energy released can be used to generate electricity / less waste goes to landfill", "hydrogen chloride, HCl", "it is neutralised by passing the gases through a base, such as calcium carbonate or sodium hydroxide solution", "developing biodegradable polymers (or recycling / using the polymers as feedstock)"],
    worked: ["Choose an advantage with a reason behind it.", "PVC contains chlorine, so burning it makes HCl. It's an acid, so a base removes it.", "The specification names two approaches: biodegradable polymers and removing toxic gases."] });
})();
