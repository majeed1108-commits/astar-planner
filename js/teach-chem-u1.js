/* TEACH: full teaching lessons for Chemistry Unit 1 (WCH11), starting with
   the first topic, Formulae, Equations and Amounts of Substance (v6.23).
   See js/teach.js for the format. AI-written for this app, checked against the
   Pearson IAL Chemistry specification, with every calculation worked again by
   hand. Not copied from Pearson papers and not reviewed by a teacher.
   Ar values used: H 1.0, C 12.0, N 14.0, O 16.0, Na 23.0, S 32.1, Cl 35.5,
   Ca 40.1, Fe 55.8. */
window.TEACH = Object.assign(window.TEACH || {}, {
 "chem-amounts.0": {
  "mins": 20,
  "goal": "explain what a mole is, define relative atomic mass in exam words, and move between mass, moles and number of particles without losing marks to rounding or to atoms versus molecules.",
  "know": [
   "Atoms, molecules and ions, and how to read a formula such as H₂SO₄ (GCSE).",
   "Standard form on a calculator: 6.02 × 10²³."
  ],
  "parts": [
   {
    "h": "Counting particles by weighing",
    "b": [
     { "t": "p", "x": "Atoms are far too small to count one by one, so chemists count them in huge, fixed batches. One batch is called a **mole**. A mole of anything contains **6.02 × 10²³** particles. That number is the **Avogadro constant**, written L." },
     { "t": "p", "x": "It works like a dozen. A dozen eggs and a dozen elephants are both 12 things, but they weigh very different amounts. A mole of carbon atoms and a mole of iron atoms are both 6.02 × 10²³ atoms, but the iron weighs more, because each iron atom is heavier." },
     { "t": "key", "h": "Definitions the mark scheme wants", "x": [
      "Relative atomic mass, Ar: the **weighted mean** mass of an atom of an element, relative to **1/12** of the mass of an atom of **carbon-12**.",
      "Relative formula mass, Mr: the sum of the Ar values of all the atoms in the formula.",
      "Molar mass, M: the mass of one mole, the same number as Mr but with units of g mol⁻¹."
     ] },
     { "t": "p", "x": "\"Weighted mean\" is there because most elements are a mixture of isotopes. Chlorine's Ar is 35.5 because about three quarters of its atoms are chlorine-35 and a quarter are chlorine-37. No single chlorine atom has a mass of 35.5." },
     { "t": "chk", "q": "What is the Mr of sulfuric acid, H₂SO₄? (H = 1.0, S = 32.1, O = 16.0)", "o": ["98.1", "49.1", "97.1", "50.1"], "c": 0,
      "why": "2 × 1.0 + 32.1 + 4 × 16.0 = 2.0 + 32.1 + 64.0 = 98.1. The small 4 belongs to the O, so oxygen counts four times." }
    ]
   },
   {
    "h": "Mass and moles",
    "b": [
     { "t": "key", "x": "moles = mass ÷ molar mass, or **n = m ÷ M**. Mass in grams, M in g mol⁻¹." },
     { "t": "p", "x": "Rearrange it as you need: mass = n × M, and M = m ÷ n. If the question gives a mass and asks for anything else, finding the moles first is almost always the first step." },
     { "t": "ex", "lvl": "Core", "q": "Calculate the amount, in moles, of carbon dioxide in 4.40 g of CO₂. [1]", "s": [
      "Find M: 12.0 + 2 × 16.0 = 44.0 g mol⁻¹.",
      "n = m ÷ M = 4.40 ÷ 44.0 = 0.100 mol.",
      "Give it to 3 significant figures, the same as the data: 0.100 mol."
     ], "a": "0.100 mol" },
     { "t": "mis", "w": "Round each step as you go, then round the answer again.", "r": "Keep the full number in the calculator and round only the final answer.",
      "why": "Rounding in the middle of a three-step calculation can move the last figure, and the mark scheme checks the final value." },
     { "t": "chk", "q": "How many moles of water, H₂O, are in 9.0 g? (H = 1.0, O = 16.0) Type the number of moles.", "v": [0.5], "tol": 0.01, "hint": "a number, in mol",
      "a": "0.50 mol", "why": "M = 2 × 1.0 + 16.0 = 18.0 g mol⁻¹, so n = 9.0 ÷ 18.0 = 0.50 mol." },
     { "t": "ex", "lvl": "Core", "q": "Calculate the mass of 0.250 mol of calcium carbonate, CaCO₃. (Ca = 40.1, C = 12.0, O = 16.0) [2]", "s": [
      "M = 40.1 + 12.0 + 3 × 16.0 = 100.1 g mol⁻¹.",
      "mass = n × M = 0.250 × 100.1 = 25.025 g.",
      "To 3 significant figures: 25.0 g."
     ], "a": "25.0 g" }
    ]
   },
   {
    "h": "Moles and numbers of particles",
    "b": [
     { "t": "key", "x": "number of particles = moles × 6.02 × 10²³" },
     { "t": "p", "x": "Read the question for **which** particle it wants. One mole of H₂O molecules contains 2 moles of H atoms, 1 mole of O atoms and 3 moles of atoms altogether. Multiply by the number in the formula before you multiply by L." },
     { "t": "ex", "lvl": "Exam", "q": "Calculate the number of hydrogen atoms in 0.500 mol of methane, CH₄. [2]", "s": [
      "Each CH₄ has 4 H atoms, so moles of H atoms = 0.500 × 4 = 2.00 mol.",
      "Number of H atoms = 2.00 × 6.02 × 10²³ = 1.20 × 10²⁴."
     ], "a": "1.20 × 10²⁴" },
     { "t": "mis", "w": "The number of atoms in 0.500 mol of CH₄ is 0.500 × 6.02 × 10²³.", "r": "That is the number of molecules. Atoms: 0.500 × 5 × 6.02 × 10²³, because each molecule has 5 atoms.",
      "why": "This is one of the most common lost marks in mole questions: answering for molecules when the question asked for atoms." },
     { "t": "chk", "q": "How many moles of oxygen atoms are in 0.20 mol of carbon dioxide, CO₂? Type the number of moles.", "v": [0.4], "tol": 0.01, "hint": "a number, in mol",
      "a": "0.40 mol", "why": "Each CO₂ has 2 O atoms, so 0.20 × 2 = 0.40 mol of O atoms." },
     { "t": "ex", "lvl": "A*", "q": "Calculate the total number of atoms in 3.60 g of water. (H = 1.0, O = 16.0) [3]", "s": [
      "n(H₂O) = 3.60 ÷ 18.0 = 0.200 mol of molecules.",
      "Each molecule has 3 atoms, so 0.200 × 3 = 0.600 mol of atoms.",
      "0.600 × 6.02 × 10²³ = 3.61 × 10²³ atoms (3 s.f.)."
     ], "a": "3.61 × 10²³" },
     { "t": "key", "h": "How these questions are marked", "x": [
      "Real papers rarely say \"find the moles\". They give a density, a volume of solution or a gas and expect you to see that moles is the hidden middle step.",
      "Marks go to each step of working. A bare final answer can earn as little as 1 mark out of 3 or 4, so always write the steps.",
      "A mistake early on is usually carried forward: later steps done correctly with your wrong number still score."
     ] },
     { "t": "ex", "lvl": "A*", "q": "Ethanol, C₂H₅OH, has a density of 0.789 g cm⁻³. Calculate the number of ethanol molecules in 10.0 cm³ of ethanol. [Ar: H = 1.0, C = 12.0, O = 16.0; L = 6.02 × 10²³ mol⁻¹] [3]", "s": [
      "Mass from density: 0.789 × 10.0 = 7.89 g.",
      "M(C₂H₅OH) = 2 × 12.0 + 6 × 1.0 + 16.0 = 46.0 g mol⁻¹, so n = 7.89 ÷ 46.0 = 0.1715 mol.",
      "Molecules = 0.1715 × 6.02 × 10²³ = 1.03 × 10²³."
     ], "a": "1.03 × 10²³ molecules" }
    ]
   }
  ],
  "sum": [
   "One mole is 6.02 × 10²³ particles, the Avogadro constant.",
   "Ar is the weighted mean mass of an atom relative to 1/12 of the mass of a carbon-12 atom.",
   "n = m ÷ M; find the moles first, round only at the end.",
   "Particles = moles × 6.02 × 10²³; check whether the question wants atoms, molecules or ions."
  ]
 },

 "chem-amounts.1": {
  "mins": 25,
  "goal": "find an empirical formula from masses, percentages or combustion data, turn it into a molecular formula, and handle the awkward ratios (1.5, 1.33) that catch people out.",
  "know": [
   "n = m ÷ M (the lesson before this one).",
   "In combustion, all the carbon ends up in CO₂ and all the hydrogen in H₂O (GCSE)."
  ],
  "parts": [
   {
    "h": "Two kinds of formula",
    "b": [
     { "t": "key", "x": [
      "Empirical formula: the **simplest whole-number ratio** of atoms of each element in a compound.",
      "Molecular formula: the **actual number** of atoms of each element in one molecule."
     ] },
     { "t": "p", "x": "Ethane is C₂H₆: that is its molecular formula. Divide by 2 and you get the simplest ratio, CH₃, its empirical formula. Glucose, C₆H₁₂O₆, has the empirical formula CH₂O. Sometimes the two are the same: water is H₂O either way." },
     { "t": "chk", "q": "What is the empirical formula of butene, C₄H₈?", "o": ["CH₂", "C₂H₄", "C₄H₈", "CH"], "c": 0,
      "why": "Divide both numbers by 4: C₁H₂. C₂H₄ is a smaller ratio than C₄H₈ but not the simplest." }
    ]
   },
   {
    "h": "The method: masses to a ratio",
    "b": [
     { "t": "p", "x": "Use the same four rows every time. Write the mass (or percentage) of each element, divide each by its Ar to get moles, divide every answer by the smallest, then read off the whole-number ratio." },
     { "t": "ex", "lvl": "Core", "q": "A hydrocarbon contains 80.0% carbon and 20.0% hydrogen by mass. Find its empirical formula. [2]", "s": [
      "Take 100 g, so 80.0 g C and 20.0 g H.",
      "Moles: C = 80.0 ÷ 12.0 = 6.67; H = 20.0 ÷ 1.0 = 20.0.",
      "Divide by the smallest (6.67): C = 1, H = 3.00.",
      "Empirical formula: CH₃."
     ], "a": "CH₃" },
     { "t": "key", "h": "When the ratio isn't whole", "x": [
      "Ends in .5: multiply everything by 2.",
      "Ends in .33 or .67: multiply everything by 3.",
      "Ends in .25 or .75: multiply everything by 4.",
      "Only round numbers that are within about 0.1 of a whole number."
     ] },
     { "t": "mis", "w": "A ratio of 1 : 1.33 rounds to 1 : 1.", "r": "1 : 1.33 is 3 : 4 (multiply by 3).",
      "why": "1.33 is not close to a whole number. Rounding it throws away a third of an atom per atom, and gives the wrong compound." },
     { "t": "chk", "q": "After dividing by the smallest you get Fe = 1.00 and O = 1.50. What is the empirical formula?", "o": ["Fe₂O₃", "FeO", "FeO₂", "Fe₃O₄"], "c": 0,
      "why": "1.50 ends in .5, so multiply both by 2: Fe = 2, O = 3, giving Fe₂O₃." },
     { "t": "ex", "lvl": "Exam", "q": "An oxide of iron contains 72.4% iron by mass. Find its empirical formula. (Fe = 55.8, O = 16.0) [3]", "s": [
      "Oxygen is 100 − 72.4 = 27.6%.",
      "Moles: Fe = 72.4 ÷ 55.8 = 1.297; O = 27.6 ÷ 16.0 = 1.725.",
      "Divide by the smallest: Fe = 1.00, O = 1.725 ÷ 1.297 = 1.33.",
      "1.33 is not whole, so multiply by 3: Fe = 3, O = 4. Empirical formula Fe₃O₄."
     ], "a": "Fe₃O₄" }
    ]
   },
   {
    "h": "From empirical to molecular formula",
    "b": [
     { "t": "p", "x": "The molecular formula is a whole number of empirical units. Work out the mass of one empirical unit, divide the Mr by it, and multiply the empirical formula by the answer." },
     { "t": "ex", "lvl": "Core", "q": "A compound has the empirical formula CH₂ and Mr = 56.0. Find its molecular formula. [2]", "s": [
      "Mass of one CH₂ unit = 12.0 + 2 × 1.0 = 14.0.",
      "56.0 ÷ 14.0 = 4.",
      "Molecular formula = 4 × CH₂ = C₄H₈."
     ], "a": "C₄H₈" },
     { "t": "chk", "q": "A compound has the empirical formula CH₂O and Mr = 180. How many CH₂O units are in one molecule? Type the number.", "v": [6], "tol": 0.001, "hint": "a whole number",
      "a": "6", "why": "One CH₂O unit has mass 12.0 + 2.0 + 16.0 = 30.0, and 180 ÷ 30.0 = 6, so the molecular formula is C₆H₁₂O₆." }
    ]
   },
   {
    "h": "Combustion data",
    "b": [
     { "t": "p", "x": "Burning a compound turns all its carbon into CO₂ and all its hydrogen into H₂O. So the moles of CO₂ give the moles of C, and the moles of H₂O give the moles of H, **times 2**, because every H₂O has two hydrogen atoms. If the compound also contains oxygen, find it by mass: what is left after the C and H." },
     { "t": "mis", "w": "moles of H = moles of H₂O", "r": "moles of H = 2 × moles of H₂O",
      "why": "Each water molecule carries two hydrogen atoms. Forgetting the 2 halves the hydrogen and gives the wrong formula." },
     { "t": "ex", "lvl": "Exam", "q": "0.60 g of a compound containing C, H and O burns completely to give 0.88 g of CO₂ and 0.36 g of H₂O. Find its empirical formula. [4]", "s": [
      "C: 0.88 ÷ 44.0 = 0.020 mol CO₂, so 0.020 mol C, mass 0.020 × 12.0 = 0.24 g.",
      "H: 0.36 ÷ 18.0 = 0.020 mol H₂O, so 0.040 mol H, mass 0.040 × 1.0 = 0.040 g.",
      "O by difference: 0.60 − 0.24 − 0.040 = 0.32 g, so 0.32 ÷ 16.0 = 0.020 mol O.",
      "Ratio C : H : O = 0.020 : 0.040 : 0.020 = 1 : 2 : 1. Empirical formula CH₂O."
     ], "a": "CH₂O" },
     { "t": "ex", "lvl": "A*", "q": "A hydrocarbon burns completely to give 2.64 g of CO₂ and 1.08 g of H₂O. Its Mr is 42.0. Find its molecular formula. [4]", "s": [
      "C: 2.64 ÷ 44.0 = 0.0600 mol.",
      "H: 1.08 ÷ 18.0 = 0.0600 mol H₂O, so 0.120 mol H.",
      "Ratio C : H = 0.0600 : 0.120 = 1 : 2, so the empirical formula is CH₂ (mass 14.0).",
      "42.0 ÷ 14.0 = 3, so the molecular formula is C₃H₆."
     ], "a": "C₃H₆" },
     { "t": "ex", "lvl": "A*", "q": "A compound contains 40.0% carbon and 6.7% hydrogen by mass; the rest is oxygen. Its Mr is 60.0. Show that its molecular formula is C₂H₄O₂. [Ar: H = 1.0, C = 12.0, O = 16.0] [3]", "s": [
      "Oxygen by subtraction: 100 − 40.0 − 6.7 = 53.3%.",
      "Moles: C = 40.0 ÷ 12.0 = 3.33; H = 6.7 ÷ 1.0 = 6.7; O = 53.3 ÷ 16.0 = 3.33. Divide by 3.33: C 1, H 2.0, O 1, so the empirical formula is CH₂O (mass 30.0).",
      "60.0 ÷ 30.0 = 2, so the molecular formula is C₂H₄O₂. In a \"show that\" question every step must be written, because the answer is already given."
     ], "a": "CH₂O × 2 = C₂H₄O₂" }
    ]
   }
  ],
  "sum": [
   "Empirical formula: simplest whole-number ratio. Molecular formula: actual atoms in a molecule.",
   "Mass ÷ Ar, divide by the smallest, then fix .5 (×2), .33 or .67 (×3), .25 (×4).",
   "Molecular formula: Mr ÷ mass of the empirical unit, then multiply.",
   "Combustion: moles of C = moles of CO₂; moles of H = 2 × moles of H₂O; oxygen by difference."
  ]
 },

 "chem-amounts.2": {
  "mins": 30,
  "goal": "write correct formulae from ion charges, name salts from the acid they came from, balance equations with state symbols, and write ionic equations that leave out spectator ions and never split a solid.",
  "know": [
   "Metals form positive ions; non-metals form negative ions (GCSE).",
   "The GCSE section at the top of this lesson, if any of the ions below are new."
  ],
  "parts": [
   {
    "h": "Formulae from ions",
    "b": [
     { "t": "p", "x": "An ionic compound has no overall charge, so the positive and negative charges must cancel. Learn the ions in the table: almost every formula at this level is built from them." },
     { "t": "table", "head": ["Positive ions", "Negative ions"], "rows": [
      ["H⁺ hydrogen (positive: it has lost its electron)", "Cl⁻ chloride, Br⁻ bromide, I⁻ iodide"],
      ["Na⁺ sodium, K⁺ potassium", "O²⁻ oxide, S²⁻ sulfide"],
      ["Mg²⁺ magnesium, Ca²⁺ calcium", "OH⁻ hydroxide"],
      ["Al³⁺ aluminium", "NO₃⁻ nitrate, CO₃²⁻ carbonate"],
      ["NH₄⁺ ammonium", "SO₄²⁻ sulfate"]
     ] },
     { "t": "key", "h": "Naming rules", "x": [
      "**-ide** means just that element: chloride is chlorine as Cl⁻, fluoride is fluorine as F⁻. They are different elements.",
      "**-ate** means the element plus oxygen: nitrate NO₃⁻, sulfate SO₄²⁻, carbonate CO₃²⁻.",
      "Hydroxide, OH⁻, is one ion. It stays together, and needs brackets when there is more than one: Ca(OH)₂."
     ] },
     { "t": "p", "x": "To build a formula, take enough of each ion for the charges to cancel. Calcium hydroxide: Ca²⁺ needs two OH⁻, so Ca(OH)₂. Aluminium sulfate: two Al³⁺ (+6) balance three SO₄²⁻ (−6), so Al₂(SO₄)₃." },
     { "t": "chk", "q": "What is the formula of aluminium sulfate?", "o": ["Al₂(SO₄)₃", "AlSO₄", "Al₃(SO₄)₂", "Al₂SO₄₃"], "c": 0,
      "why": "Al³⁺ and SO₄²⁻: 2 × (+3) = +6 and 3 × (−2) = −6. The sulfate group goes in brackets so the 3 applies to the whole ion." },
     { "t": "chk", "q": "What is the name of MgCl₂?", "o": ["magnesium chloride", "magnesium fluoride", "magnesium chlorate", "manganese chloride"], "c": 0,
      "why": "Cl is chlorine, and as the ion Cl⁻ it is called chloride. Fluoride would be F⁻, chlorate would contain oxygen, and Mn is manganese." }
    ]
   },
   {
    "h": "Acids and their salts",
    "b": [
     { "t": "table", "head": ["Acid", "Formula", "Its salts are"], "rows": [
      ["hydrochloric acid", "HCl", "chlorides, e.g. NaCl"],
      ["sulfuric acid", "H₂SO₄", "sulfates, e.g. Na₂SO₄"],
      ["nitric acid", "HNO₃", "nitrates, e.g. NaNO₃"]
     ] },
     { "t": "p", "x": "Every acid in water releases H⁺ ions. The rest of the acid becomes the negative ion of the salt. Nitric acid is HNO₃: hydrogen plus the nitrate ion. It is not NO₂, which is nitrogen dioxide, a brown gas." },
     { "t": "key", "x": [
      "acid + metal → salt + hydrogen",
      "acid + base (metal oxide or hydroxide) → salt + water",
      "acid + carbonate → salt + water + carbon dioxide"
     ] },
     { "t": "chk", "q": "Which salt forms when magnesium oxide reacts with nitric acid?", "o": ["Mg(NO₃)₂", "MgNO₃", "MgCl₂", "MgSO₄"], "c": 0,
      "why": "Nitric acid makes nitrates. Mg²⁺ needs two NO₃⁻ ions, in brackets: Mg(NO₃)₂." }
    ]
   },
   {
    "h": "Balancing and state symbols",
    "b": [
     { "t": "key", "x": [
      "Never change a formula to balance. Only change the big numbers in front.",
      "Balance elements that appear in one substance on each side first; treat a group such as SO₄ that stays intact as one unit; leave H and O until last.",
      "State symbols: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water. Water itself is (l), not (aq)."
     ] },
     { "t": "ex", "lvl": "Core", "q": "Balance: Al + O₂ → Al₂O₃ [1]", "s": [
      "O: 2 on the left and 3 on the right. The lowest common multiple is 6, so 3O₂ and 2Al₂O₃.",
      "Al: now 4 on the right, so 4Al.",
      "4Al + 3O₂ → 2Al₂O₃. Check: Al 4 = 4, O 6 = 6."
     ], "a": "4Al + 3O₂ → 2Al₂O₃" },
     { "t": "chk", "q": "Which is the balanced equation for sodium reacting with water?", "o": ["2Na + 2H₂O → 2NaOH + H₂", "Na + H₂O → NaOH + H₂", "Na + 2H₂O → NaOH + H₂", "2Na + H₂O → 2NaOH + H₂"], "c": 0,
      "why": "H₂ has 2 H, and each NaOH has 1, so use 2NaOH and 2H₂O: H 4 = 2 + 2, O 2 = 2, Na 2 = 2." },
     { "t": "ex", "lvl": "Core", "q": "Write a balanced equation, with state symbols, for the complete combustion of methane, CH₄. [2]", "s": [
      "C: one C, so one CO₂.",
      "H: 4 H, so 2H₂O.",
      "O: 2 + 2 = 4 O atoms on the right, so 2O₂.",
      "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)"
     ], "a": "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)" }
    ]
   },
   {
    "h": "Ionic equations",
    "b": [
     { "t": "p", "x": "In solution, ionic compounds are split into their ions. Ions that are the same on both sides take no part in the reaction: they are **spectator ions**. An ionic equation leaves them out and shows only what actually changes." },
     { "t": "key", "h": "Four steps", "x": [
      "1. Write the balanced full equation with state symbols.",
      "2. Split only **(aq) ionic compounds**, including acids, into ions.",
      "3. Keep together anything (s), (l) or (g), and covalent molecules such as H₂O and CO₂.",
      "4. Cross out ions that appear unchanged on both sides. Check atoms **and** charges balance."
     ] },
     { "t": "ex", "lvl": "Core", "q": "Write the ionic equation for hydrochloric acid reacting with sodium hydroxide solution. [1]", "s": [
      "Full: HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)",
      "Split: H⁺(aq) + Cl⁻(aq) + Na⁺(aq) + OH⁻(aq) → Na⁺(aq) + Cl⁻(aq) + H₂O(l)",
      "Na⁺ and Cl⁻ are spectators. Ionic: H⁺(aq) + OH⁻(aq) → H₂O(l)"
     ], "a": "H⁺(aq) + OH⁻(aq) → H₂O(l)" },
     { "t": "mis", "w": "CaCO₃(s) + 2H⁺(aq) → … can be written as CO₃²⁻(s) + 2H⁺(aq) → …", "r": "A solid is never split. Solid calcium carbonate stays as CaCO₃(s); only a dissolved carbonate is written as CO₃²⁻(aq).",
      "why": "In a solid, the ions are locked in a lattice and react together, so the solid appears whole in the ionic equation." },
     { "t": "chk", "q": "Which is the ionic equation for zinc reacting with copper(II) sulfate solution?", "o": ["Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)", "Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s)", "Zn²⁺(aq) + Cu(s) → Zn(s) + Cu²⁺(aq)", "Zn(s) + SO₄²⁻(aq) → ZnSO₄(aq)"], "c": 0,
      "why": "SO₄²⁻ is the spectator. Zinc atoms give electrons to copper ions. The second option is the full equation, not the ionic one." },
     { "t": "ex", "lvl": "Exam", "q": "Write the ionic equation, with state symbols, for solid calcium carbonate reacting with dilute hydrochloric acid. [2]", "s": [
      "Full: CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + CO₂(g) + H₂O(l)",
      "Split the (aq) ionic compounds: 2HCl(aq) becomes 2H⁺(aq) + 2Cl⁻(aq); CaCl₂(aq) becomes Ca²⁺(aq) + 2Cl⁻(aq). CaCO₃ is a solid, so it stays whole.",
      "Cross out 2Cl⁻. Ionic: CaCO₃(s) + 2H⁺(aq) → Ca²⁺(aq) + CO₂(g) + H₂O(l)",
      "Check charge: +2 on the left, +2 on the right."
     ], "a": "CaCO₃(s) + 2H⁺(aq) → Ca²⁺(aq) + CO₂(g) + H₂O(l)" },
     { "t": "ex", "lvl": "Exam", "q": "Write the ionic equation for the precipitation of silver chloride when silver nitrate solution is added to sodium chloride solution. [1]", "s": [
      "Full: AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)",
      "Na⁺ and NO₃⁻ are spectators; AgCl is a solid, so it stays whole.",
      "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)"
     ], "a": "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)" }
    ]
   }
  ],
  "sum": [
   "Charges in an ionic formula cancel; groups such as OH⁻, NO₃⁻ and SO₄²⁻ stay together, in brackets when there is more than one.",
   "-ide is the element alone (chloride, Cl⁻); -ate contains oxygen (nitrate, NO₃⁻). Nitric acid is HNO₃.",
   "Balance with big numbers only; water is (l).",
   "Ionic equations: split only (aq) ionic compounds, never solids, and cross out spectator ions; atoms and charges must balance."
  ]
 }
});
