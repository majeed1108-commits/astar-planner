/* REFRESHERS: the GCSE knowledge that IAL Biology and Chemistry take for granted.
   Pearson's IAL specifications assume International GCSE (or GCSE) science. Each refresher
   covers one block of that prior knowledge, lists the A level lessons that lean on it ("used"),
   and ends with quick multiple-choice checks marked on the spot.
   Refreshers are not specification points: they never change mastery, predictions or the plan.
   AI-written for this app from the International GCSE content; not reviewed by a teacher.
   Shown inside each lesson that uses it (js/refreshers.js), never as a separate thing to learn.
   Format: { subject, title, why, notes: [...], table?: { head: [...], rows: [[...]] },
             used: [lesson ids], checks: [{ q, o: [4 options], a: index of the right one, why }] } */
const REFRESHERS = {
  /* ============================== Chemistry ============================== */
  "gc-atoms": {
    subject: "chemistry",
    title: "Atoms, elements and the periodic table",
    why: "Unit 1 starts with moles and isotopes, and treats protons, neutrons and electron shells as known.",
    notes: [
      "An atom has a tiny **nucleus** of protons and neutrons, with electrons in shells around it.",
      "**Atomic number** (Z) = number of protons. It decides which element it is. **Mass number** (A) = protons + neutrons, so neutrons = A − Z.",
      "A neutral atom has the same number of electrons as protons.",
      "**Isotopes** are atoms of the same element (same number of protons) with different numbers of neutrons. They react the same way because they have the same electrons.",
      "Electron shells hold 2, then 8, then 8 for the first 20 elements: sodium is 2,8,1 and chlorine is 2,8,7. Unit 1 replaces shells with orbitals (1s² 2s² 2p⁶ …), but the idea is the same.",
      "For groups 1 to 7, the **group number** = electrons in the outer shell. The **period** (row) = number of occupied shells.",
      "Elements in a group react in similar ways because they have the same number of outer electrons. Group 0 (the noble gases) have full outer shells and are unreactive.",
      "Metals are on the left and in the middle of the table; non-metals are on the right."
    ],
    table: { head: ["Particle", "Relative mass", "Relative charge", "Where"],
      rows: [["Proton", "1", "+1", "Nucleus"], ["Neutron", "1", "0", "Nucleus"], ["Electron", "1/1840 (about 0)", "−1", "Shells"]] },
    used: ["chem-amounts.0", "chem-atomic.0", "chem-atomic.1", "chem-atomic.3", "chem-atomic.4"],
    checks: [
      { q: "Chlorine has atomic number 17. How many neutrons are in an atom of chlorine-37?", o: ["17", "20", "37", "54"], a: 1, why: "Neutrons = mass number − atomic number = 37 − 17 = 20." },
      { q: "Which is the electron arrangement of magnesium (atomic number 12)?", o: ["2,8,2", "2,10", "2,8,1,1", "2,2,8"], a: 0, why: "Fill 2, then 8, then the last 2. Two outer electrons, so magnesium is in group 2." },
      { q: "Isotopes of the same element have the same number of:", o: ["neutrons", "nucleons", "protons", "mass number"], a: 2, why: "Same element means same atomic number (protons). The neutrons differ, so the mass number differs." }
    ]
  },
  "gc-ions": {
    subject: "chemistry",
    title: "Ions and their charges",
    why: "Every formula, equation and mole calculation in Unit 1 assumes you can write the formula of an ionic compound straight away.",
    notes: [
      "An **ion** is an atom or group of atoms that has gained or lost electrons, so it carries an overall charge.",
      "Metals lose electrons to form **positive ions**. Non-metals gain electrons to form **negative ions**. A simple ion has the same electron arrangement as a noble gas: Na⁺ is 2,8 and Cl⁻ is 2,8,8.",
      "The group tells you the charge: group 1 → +1, group 2 → +2, aluminium (group 3) → +3, group 6 → −2, group 7 → −1.",
      "A negative ion of one element ends in **-ide**: chloride Cl⁻, oxide O²⁻, sulfide S²⁻. An ion ending in **-ate** also contains oxygen: sulfate SO₄²⁻, nitrate NO₃⁻, carbonate CO₃²⁻.",
      "Transition metals can form more than one ion, so the Roman numeral gives the charge: iron(II) is Fe²⁺, iron(III) is Fe³⁺, copper(II) is Cu²⁺. Learn Ag⁺ and Zn²⁺ too.",
      "To write a formula, make the charges add up to zero. Na⁺ and O²⁻ give **Na₂O**. Mg²⁺ and Cl⁻ give **MgCl₂**. Al³⁺ and O²⁻ give **Al₂O₃** (+6 and −6).",
      "Put brackets round a group ion when you need more than one: Ca(OH)₂, Mg(NO₃)₂, (NH₄)₂SO₄, Al₂(SO₄)₃. Never change the formula inside the ion."
    ],
    table: { head: ["Ion", "Formula", "Ion", "Formula"],
      rows: [
        ["Hydrogen", "H⁺", "Hydroxide", "OH⁻"],
        ["Ammonium", "NH₄⁺", "Nitrate", "NO₃⁻"],
        ["Sodium, potassium", "Na⁺, K⁺", "Carbonate", "CO₃²⁻"],
        ["Magnesium, calcium", "Mg²⁺, Ca²⁺", "Hydrogencarbonate", "HCO₃⁻"],
        ["Aluminium", "Al³⁺", "Sulfate", "SO₄²⁻"],
        ["Silver", "Ag⁺", "Phosphate", "PO₄³⁻"],
        ["Iron(II), iron(III)", "Fe²⁺, Fe³⁺", "Oxide, sulfide", "O²⁻, S²⁻"],
        ["Copper(II), zinc", "Cu²⁺, Zn²⁺", "Chloride, bromide, iodide", "Cl⁻, Br⁻, I⁻"]
      ] },
    used: ["chem-amounts.0", "chem-amounts.2", "chem-amounts.4", "chem-atomic.0", "chem-bonding.0", "chem-groups.1", "chem-groups.4", "chem-groups.5", "chem-entropy.2"],
    checks: [
      { q: "What is the formula of calcium nitrate?", o: ["CaNO₃", "Ca(NO₃)₂", "Ca₂NO₃", "Ca(NO₃)₃"], a: 1, why: "Ca²⁺ needs two NO₃⁻ ions to balance its charge, and the brackets show two whole nitrate ions." },
      { q: "What is the formula of aluminium oxide?", o: ["AlO", "Al₃O₂", "Al₂O₃", "AlO₃"], a: 2, why: "Two Al³⁺ give +6 and three O²⁻ give −6, so the charges cancel." },
      { q: "What is the charge on a sulfate ion?", o: ["2−", "1−", "2+", "3−"], a: 0, why: "Sulfate is SO₄²⁻. Sulfuric acid is H₂SO₄: two H⁺ balance one SO₄²⁻." },
      { q: "What is the formula of ammonium sulfate?", o: ["NH₄SO₄", "(NH₄)₂SO₄", "NH₄(SO₄)₂", "(NH₄)₃SO₄"], a: 1, why: "Each NH₄⁺ is +1 and SO₄²⁻ is −2, so you need two ammonium ions." }
    ]
  },
  "gc-equations": {
    subject: "chemistry",
    title: "Formulae, equations and state symbols",
    why: "Balanced equations are the starting point of every reacting-mass, titration and gas-volume question.",
    notes: [
      "Learn these formulae: water H₂O, carbon dioxide CO₂, carbon monoxide CO, ammonia NH₃, methane CH₄, hydrochloric acid HCl, sulfuric acid H₂SO₄, nitric acid HNO₃, sodium hydroxide NaOH.",
      "Seven elements exist as two-atom molecules: **H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂**. Write O₂, never O, in an equation.",
      "A word equation names reactants → products. A symbol equation uses formulae and must be **balanced**: the same number of each type of atom on both sides.",
      "Balance by changing the big numbers in front of formulae, never the small numbers inside them. Changing H₂O to H₂O₂ makes a different substance.",
      "Balance one element at a time, leaving elements on their own (such as O₂) until last. Then count every atom again.",
      "State symbols: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water. Water itself is (l), not (aq).",
      "Example: magnesium burns in oxygen: 2Mg(s) + O₂(g) → 2MgO(s)."
    ],
    used: ["chem-amounts.2", "chem-amounts.3", "chem-amounts.5", "chem-alkanes.3"],
    checks: [
      { q: "Balance: __CH₄ + __O₂ → __CO₂ + __H₂O", o: ["1, 1, 1, 2", "1, 2, 1, 2", "2, 3, 2, 4", "1, 2, 1, 1"], a: 1, why: "1 C gives 1 CO₂. 4 H give 2 H₂O. That is 2 + 2 = 4 O on the right, so 2 O₂ on the left." },
      { q: "Which state symbol shows sodium chloride dissolved in water?", o: ["(s)", "(l)", "(aq)", "(g)"], a: 2, why: "(aq) means aqueous: dissolved in water. (l) is for a pure liquid, such as water itself." },
      { q: "Which equation for hydrogen reacting with chlorine is correct?", o: ["H + Cl → HCl", "H₂ + Cl₂ → 2HCl", "H₂ + Cl₂ → H₂Cl₂", "2H + 2Cl → 2HCl"], a: 1, why: "Hydrogen and chlorine are diatomic (H₂, Cl₂), and the product is HCl, so you balance with a 2 in front." }
    ]
  },
  "gc-maths": {
    subject: "chemistry",
    title: "Relative mass and the maths of chemistry",
    why: "Mole calculations need Mr, unit changes, rearranging and significant figures from the very first lesson.",
    notes: [
      "**Relative formula mass (Mr)**: add up the relative atomic masses (Ar) of every atom in the formula. Mr of H₂SO₄ = 2(1.0) + 32.1 + 4(16.0) = 98.1.",
      "A bracket multiplies everything inside it: Mr of Ca(OH)₂ = 40.1 + 2(16.0 + 1.0) = 74.1.",
      "Percentage by mass of an element = (Ar × number of those atoms ÷ Mr) × 100.",
      "Standard form: 6.02 × 10²³ is 602 followed by 21 zeros. Use the ×10ˣ (or EXP) key on your calculator, not × 10 ^.",
      "Volume units: **1 dm³ = 1000 cm³**, so divide cm³ by 1000 to get dm³. Mass: 1 kg = 1000 g; 1 tonne = 10⁶ g.",
      "Significant figures: give the answer to the same number of significant figures as the least precise data, usually 3. Zeros at the front don't count: 0.00456 has 3 significant figures.",
      "Rearranging: if n = m ÷ M, then m = n × M and M = m ÷ n. The same works for c = n ÷ V.",
      "Ratios: if an equation shows 2 mol of A reacting with 1 mol of B, you need half as many moles of B as of A."
    ],
    used: ["chem-amounts.0", "chem-amounts.1", "chem-amounts.3", "chem-amounts.4", "chem-amounts.5", "chem-p1.3"],
    checks: [
      { q: "What is the Mr of Mg(NO₃)₂? (Mg = 24.3, N = 14.0, O = 16.0)", o: ["86.3", "148.3", "102.3", "172.3"], a: 1, why: "24.3 + 2 × (14.0 + 3 × 16.0) = 24.3 + 2 × 62.0 = 148.3." },
      { q: "What is 250 cm³ in dm³?", o: ["0.250", "2.50", "25.0", "250 000"], a: 0, why: "Divide by 1000: 250 ÷ 1000 = 0.250 dm³." },
      { q: "What is 0.004027 to 3 significant figures?", o: ["0.004", "0.00403", "0.00402", "0.0040"], a: 1, why: "The first significant figure is the 4. Keep 4, 0, 2; the next digit is 7, so round the 2 up to 3." },
      { q: "What is the percentage by mass of oxygen in water? (H = 1.0, O = 16.0)", o: ["11.1%", "50.0%", "88.9%", "94.1%"], a: 2, why: "Mr = 18.0. 16.0 ÷ 18.0 × 100 = 88.9%." }
    ]
  },
  "gc-bonding": {
    subject: "chemistry",
    title: "Ionic, covalent and metallic bonding",
    why: "The bonding topic builds on dot-and-cross diagrams and the three types of structure you met at GCSE.",
    notes: [
      "**Ionic bonding**: between a metal and a non-metal. Electrons transfer from the metal to the non-metal, and the oppositely charged ions attract strongly in all directions in a **giant ionic lattice**.",
      "In a dot-and-cross diagram of an ionic compound, draw each ion in square brackets with its charge outside, and the full outer shell inside.",
      "**Covalent bonding**: between non-metal atoms. A covalent bond is a **shared pair of electrons**, attracted to both nuclei. A double bond (O=O, C=O) shares two pairs; a triple bond (N≡N) shares three.",
      "**Simple molecular** substances (H₂O, CO₂, CH₄, I₂): strong covalent bonds inside each molecule, but weak forces between molecules. Melting or boiling only overcomes the forces between molecules, so the temperatures are low.",
      "**Giant covalent** structures (diamond, graphite, silicon dioxide): every atom is covalently bonded in a network, so melting needs many strong bonds broken and the melting point is very high.",
      "**Metallic bonding**: a lattice of positive metal ions in a sea of **delocalised electrons**, held by the attraction between them.",
      "Conducting electricity needs charged particles that can move: metals and graphite (delocalised electrons), and ionic compounds only when molten or dissolved (ions free to move). Simple molecules don't conduct."
    ],
    used: ["chem-bonding.0", "chem-bonding.1", "chem-bonding.2", "chem-bonding.4", "chem-bonding.5", "chem-imf.0", "chem-imf.1"],
    checks: [
      { q: "Why does water boil at a low temperature?", o: ["Its covalent bonds are weak", "The forces between its molecules are weak", "Its ions are free to move", "It has delocalised electrons"], a: 1, why: "Boiling separates molecules. The O–H covalent bonds don't break; only the weak forces between molecules are overcome." },
      { q: "Why does solid sodium chloride not conduct electricity?", o: ["It has no electrons", "Its ions can't move", "Its molecules are neutral", "Its bonds are covalent"], a: 1, why: "The ions are fixed in the lattice. Melt or dissolve it and the ions can move, so it conducts." },
      { q: "How many electrons are shared in a C=O double bond?", o: ["2", "4", "6", "8"], a: 1, why: "Each covalent bond is a shared pair. Two bonds = two pairs = 4 electrons." }
    ]
  },
  "gc-acids": {
    subject: "chemistry",
    title: "Acids, bases and salts",
    why: "Titrations, Group 2 reactions and the acids topic in Unit 4 all assume the GCSE reactions of acids.",
    notes: [
      "The pH scale runs from 0 to 14: below 7 is acidic, 7 is neutral, above 7 is alkaline.",
      "Acids release **H⁺ ions** in water. Alkalis release **OH⁻ ions**. A base is any substance that neutralises an acid; an alkali is a base that dissolves in water.",
      "Neutralisation as an ionic equation: **H⁺(aq) + OH⁻(aq) → H₂O(l)**.",
      "acid + metal → salt + hydrogen; acid + metal oxide or hydroxide → salt + water; acid + metal carbonate → salt + water + carbon dioxide; acid + ammonia → ammonium salt.",
      "The salt's name comes from the acid: hydrochloric acid makes chlorides, sulfuric acid makes sulfates, nitric acid makes nitrates.",
      "**Strong** acids (HCl, H₂SO₄, HNO₃) fully ionise in water; **weak** acids (such as ethanoic acid) only partly ionise. Strong is not the same as concentrated.",
      "Indicators: litmus is red in acid and blue in alkali; phenolphthalein is colourless in acid and pink in alkali; methyl orange is red in acid and yellow in alkali.",
      "A **salt** is what you get when the hydrogen of an acid is replaced by a metal (or ammonium). Take the H off HNO₃ and put potassium in its place: KNO₃, potassium nitrate. The metal comes from the base or alkali; the ending comes from the acid."
    ],
    used: ["chem-amounts.4", "chem-groups.1", "chem-groups.5", "chem-p1.2", "chem-acids.0", "chem-acids.1"],
    checks: [
      { q: "What are the products when hydrochloric acid reacts with calcium carbonate?", o: ["CaCl₂ + H₂", "CaCl₂ + H₂O + CO₂", "CaO + CO₂ + H₂", "CaCl₂ + H₂O"], a: 1, why: "Acid + carbonate gives a salt, water and carbon dioxide. Hydrochloric acid makes a chloride." },
      { q: "Which salt forms when sulfuric acid neutralises potassium hydroxide?", o: ["Potassium sulfide", "Potassium sulfate", "Potassium sulfite", "Potassium hydride"], a: 1, why: "Sulfuric acid makes sulfates: H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O." },
      { q: "Which ion makes a solution alkaline?", o: ["H⁺", "OH⁻", "Cl⁻", "Na⁺"], a: 1, why: "Alkalis release hydroxide ions, OH⁻, in water." }
    ]
  },
  "gc-redox": {
    subject: "chemistry",
    title: "Oxidation, reduction and reactivity",
    why: "Unit 2 redefines oxidation with electrons and oxidation numbers, and Unit 5 builds electrode potentials on top.",
    notes: [
      "At GCSE, oxidation is gain of oxygen and reduction is loss of oxygen. A level uses electrons: **OIL RIG**, Oxidation Is Loss, Reduction Is Gain (of electrons).",
      "Oxidation and reduction always happen together: a **redox** reaction.",
      "Example: Mg + Cu²⁺ → Mg²⁺ + Cu. Magnesium loses 2 electrons (oxidised); Cu²⁺ gains 2 electrons (reduced).",
      "Half-equations show the electrons, and the charges balance on each side: Mg → Mg²⁺ + 2e⁻ and Cu²⁺ + 2e⁻ → Cu.",
      "Reactivity series (most to least reactive): K, Na, Ca, Mg, Al, (C), Zn, Fe, (H), Cu, Ag, Au. A more reactive metal **displaces** a less reactive one from its compounds.",
      "Halogens get less reactive down group 7. A more reactive halogen displaces a less reactive one from a solution of its halide: Cl₂ + 2KBr → 2KCl + Br₂."
    ],
    used: ["chem-groups.0", "chem-groups.3", "chem-groups.4", "chem-redox2.0"],
    checks: [
      { q: "In Zn + CuSO₄ → ZnSO₄ + Cu, which species is oxidised?", o: ["Cu²⁺", "Zn", "SO₄²⁻", "Cu"], a: 1, why: "Zn → Zn²⁺ + 2e⁻: zinc loses electrons, so it is oxidised. Cu²⁺ is reduced." },
      { q: "Which is the half-equation for chlorine forming chloride ions?", o: ["Cl₂ → 2Cl⁻ + 2e⁻", "Cl₂ + 2e⁻ → 2Cl⁻", "Cl + e⁻ → Cl⁻", "Cl₂ + e⁻ → 2Cl⁻"], a: 1, why: "Two Cl atoms each gain one electron. The charge is −2 on both sides." },
      { q: "Which of these turns potassium iodide solution brown by making iodine?", o: ["Bromine water", "Potassium chloride solution", "Iodine solution", "Sodium bromide solution"], a: 0, why: "Bromine is more reactive than iodine, so it displaces it: Br₂ + 2KI → 2KBr + I₂. Halide ions can't displace anything." }
    ]
  },
  "gc-energy": {
    subject: "chemistry",
    title: "Energy changes in reactions",
    why: "Enthalpy, calorimetry and bond enthalpies in Unit 2 start from exothermic, endothermic and energy profiles.",
    notes: [
      "**Exothermic** reactions transfer energy to the surroundings, so the temperature of the surroundings rises: combustion, neutralisation, respiration.",
      "**Endothermic** reactions take in energy from the surroundings, so the temperature falls: thermal decomposition, photosynthesis, dissolving ammonium nitrate.",
      "On a reaction profile, the products are lower than the reactants for an exothermic reaction and higher for an endothermic one.",
      "**Activation energy** is the minimum energy colliding particles need to react. It is the hump on the profile, measured from the reactants.",
      "Breaking bonds **takes in** energy; making bonds **releases** energy. If more energy is released making bonds than is taken in breaking them, the reaction is exothermic.",
      "A level adds a sign: the enthalpy change ΔH is negative for exothermic and positive for endothermic reactions."
    ],
    used: ["chem-energetics1.0", "chem-energetics1.1", "chem-energetics1.3", "chem-kin-eq1.0"],
    checks: [
      { q: "The temperature of a solution falls as a solid dissolves. The process is:", o: ["exothermic", "endothermic", "neither", "combustion"], a: 1, why: "Energy is taken in from the surroundings (the water), so the temperature falls." },
      { q: "Breaking a chemical bond is:", o: ["exothermic", "endothermic", "neither", "exothermic or endothermic, depending on the bond"], a: 1, why: "It always takes energy to pull bonded atoms apart." },
      { q: "Breaking the bonds takes in 2000 kJ; making the new bonds releases 2400 kJ. The reaction:", o: ["is endothermic, taking in 400 kJ", "is exothermic, releasing 400 kJ", "is exothermic, releasing 4400 kJ", "is endothermic, taking in 4400 kJ"], a: 1, why: "More is released than taken in: 2400 − 2000 = 400 kJ released, so ΔH = −400 kJ." }
    ]
  },
  "gc-rates": {
    subject: "chemistry",
    title: "Rates and reversible reactions",
    why: "Kinetics and equilibria in Units 2 and 4 extend GCSE collision theory and dynamic equilibrium.",
    notes: [
      "Particles react only when they **collide** with at least the **activation energy**.",
      "Rate goes up with higher **temperature** (particles move faster, so collisions are more frequent and more of them have enough energy), higher **concentration** or **pressure** (more frequent collisions) and larger **surface area** (smaller pieces).",
      "A **catalyst** speeds up a reaction without being used up. It gives an alternative route with a lower activation energy.",
      "Measure rate by following the volume of gas made or the loss of mass over time. Rate = change ÷ time; on a graph, the rate is the gradient, steepest at the start.",
      "A **reversible** reaction is shown with ⇌, for example N₂ + 3H₂ ⇌ 2NH₃ (the Haber process).",
      "In a closed system a reversible reaction reaches **dynamic equilibrium**: the forward and backward reactions carry on at the same rate, so the amounts stay constant (not necessarily equal).",
      "A catalyst speeds up the forward and backward reactions equally, so it doesn't change the position of equilibrium; it only gets there sooner."
    ],
    used: ["chem-kin-eq1.0", "chem-kin-eq1.1", "chem-kin-eq1.2", "chem-kinetics2.0", "chem-equilibria.0"],
    checks: [
      { q: "Why does powdered marble react faster with acid than marble lumps?", o: ["The particles have more energy", "Larger surface area, so collisions are more frequent", "Its activation energy is lower", "There is more acid"], a: 1, why: "More surface is exposed to the acid particles, so there are more collisions per second." },
      { q: "How does a catalyst speed up a reaction?", o: ["It raises the temperature", "It gives a route with a lower activation energy", "It increases the concentration", "It moves the equilibrium to the right"], a: 1, why: "More collisions then have enough energy to react. The catalyst is not used up." },
      { q: "At dynamic equilibrium:", o: ["the reactions have stopped", "the forward and backward rates are equal", "the reactants and products have equal concentrations", "only products are present"], a: 1, why: "Both reactions continue at the same rate, so concentrations stay constant, but they are not usually equal." }
    ]
  },
  "gc-organic": {
    subject: "chemistry",
    title: "Hydrocarbons and simple organic chemistry",
    why: "Unit 1's organic topics assume you know alkanes, alkenes, crude oil and the bromine water test.",
    notes: [
      "A **hydrocarbon** contains hydrogen and carbon only. Carbon makes four bonds, hydrogen one, oxygen two.",
      "**Alkanes** are saturated (only C–C single bonds), general formula CₙH₂ₙ₊₂: methane CH₄, ethane C₂H₆, propane C₃H₈, butane C₄H₁₀.",
      "**Alkenes** have a C=C double bond, so they are unsaturated, general formula CₙH₂ₙ: ethene C₂H₄, propene C₃H₆.",
      "Name stems give the number of carbons: meth 1, eth 2, prop 3, but 4, pent 5, hex 6.",
      "Test for an alkene: shake with **bromine water**. It turns from orange to colourless. An alkane leaves it orange.",
      "Crude oil is a mixture of hydrocarbons, separated by **fractional distillation**: longer chains have higher boiling points. **Cracking** breaks long alkanes into shorter alkanes and alkenes.",
      "**Complete combustion**: hydrocarbon + oxygen → carbon dioxide + water. With too little oxygen (incomplete), toxic carbon monoxide and soot (carbon) form as well.",
      "Other families: alcohols contain –OH (ethanol C₂H₅OH); carboxylic acids contain –COOH (ethanoic acid CH₃COOH).",
      "A displayed formula shows every atom and bond; a structural formula such as CH₃CH₂CH₃ shows the groups in order."
    ],
    used: ["chem-alkanes.0", "chem-alkanes.1", "chem-alkanes.2", "chem-alkanes.3", "chem-alkenes.0", "chem-alkenes.2", "chem-alkenes.3", "chem-alkenes.4", "chem-halo-alc.1"],
    checks: [
      { q: "What is the formula of the alkane with five carbon atoms?", o: ["C₅H₁₀", "C₅H₁₂", "C₅H₈", "C₅H₁₄"], a: 1, why: "CₙH₂ₙ₊₂ with n = 5 gives C₅H₁₂ (pentane). C₅H₁₀ is the alkene, pentene." },
      { q: "What do you see when ethene is shaken with bromine water?", o: ["It stays orange", "Orange to colourless", "Colourless to orange", "It turns blue"], a: 1, why: "Bromine adds across the C=C double bond, so the orange colour disappears." },
      { q: "Which toxic gas forms in incomplete combustion?", o: ["Carbon dioxide", "Carbon monoxide", "Water vapour", "Oxygen"], a: 1, why: "With too little oxygen, carbon is only partly oxidised, to CO." }
    ]
  },
  "gc-tests": {
    subject: "chemistry",
    title: "Chemical tests and titration basics",
    why: "The ion tests and titrations in Units 2 and 3 assume the GCSE tests for gases and ions, and how to use a burette.",
    notes: [
      "Gases: **hydrogen** gives a squeaky pop with a lit splint; **oxygen** relights a glowing splint; **carbon dioxide** turns limewater milky; **chlorine** bleaches damp litmus paper; **ammonia** turns damp red litmus paper blue.",
      "Flame tests: Li⁺ red, Na⁺ yellow, K⁺ lilac, Ca²⁺ orange-red, Cu²⁺ blue-green.",
      "Halide ions: add dilute nitric acid, then silver nitrate solution. Cl⁻ gives a white precipitate, Br⁻ cream, I⁻ yellow.",
      "Sulfate ions: add dilute hydrochloric acid, then barium chloride solution: a white precipitate of barium sulfate.",
      "Carbonate ions: add dilute acid. It fizzes and the gas turns limewater milky.",
      "Titration: measure a fixed volume with a pipette into a conical flask, add indicator, add solution from the burette while swirling, then drop by drop near the end point. Read the bottom of the meniscus at eye level, and repeat until results are concordant (within 0.20 cm³)."
    ],
    used: ["chem-groups.2", "chem-groups.4", "chem-groups.5", "chem-p1.0", "chem-p1.1", "chem-p1.2"],
    checks: [
      { q: "What colour does potassium give in a flame test?", o: ["Yellow", "Lilac", "Red", "Blue-green"], a: 1, why: "K⁺ is lilac. Yellow is sodium, red is lithium, blue-green is copper(II)." },
      { q: "Which test identifies carbon dioxide?", o: ["Relights a glowing splint", "Turns limewater milky", "Squeaky pop", "Bleaches damp litmus"], a: 1, why: "CO₂ reacts with limewater (calcium hydroxide solution) to make a cloudy precipitate of calcium carbonate." },
      { q: "Silver nitrate is added to an acidified solution of iodide ions. What do you see?", o: ["White precipitate", "Cream precipitate", "Yellow precipitate", "No change"], a: 2, why: "Silver iodide, AgI, is a yellow precipitate. Chloride gives white, bromide cream." }
    ]
  },

  /* ============================== Biology ============================== */
  "gb-chem": {
    subject: "biology",
    title: "The chemistry biology needs",
    why: "Unit 1 opens with water, sugars and lipids, and explains them with bonds, ions and pH.",
    notes: [
      "Everything is made of atoms. In a **covalent bond**, two atoms share a pair of electrons. The bonds inside water, glucose and proteins are covalent.",
      "An **ion** is a charged particle: Na⁺, K⁺, Ca²⁺, H⁺, Cl⁻, NO₃⁻ and PO₄³⁻ all matter in biology. Opposite charges attract.",
      "A **molecule** is atoms bonded together, written as a formula: water H₂O, carbon dioxide CO₂, oxygen O₂, glucose C₆H₁₂O₆.",
      "pH measures acidity: below 7 is acidic (more H⁺ ions), 7 is neutral, above 7 is alkaline.",
      "A **solution** is a solute dissolved in a solvent. Water is the solvent in cells, blood plasma and xylem.",
      "Large biological molecules (**polymers**) are made of many small units (**monomers**) joined together: starch from glucose, proteins from amino acids."
    ],
    used: ["bio-t1.0", "bio-t1.1", "bio-t1.2", "bio-t2.3", "bio-t2.4"],
    checks: [
      { q: "What is a covalent bond?", o: ["An attraction between two ions", "A shared pair of electrons between two atoms", "A weak force between molecules", "A transfer of electrons from a metal"], a: 1, why: "Covalent bonds hold the atoms of a molecule together by sharing electrons. Ionic bonding is the attraction between ions, which form when electrons are transferred." },
      { q: "A solution has pH 3. It is:", o: ["strongly alkaline", "neutral", "acidic", "weakly alkaline"], a: 2, why: "Below 7 is acidic: there are more H⁺ ions than in pure water." },
      { q: "What is the formula of glucose?", o: ["C₆H₁₂O₆", "C₁₂H₂₂O₁₁", "CH₂O", "C₆H₆O₆"], a: 0, why: "Glucose is C₆H₁₂O₆. C₁₂H₂₂O₁₁ is a disaccharide such as sucrose or maltose." }
    ]
  },
  "gb-molecules": {
    subject: "biology",
    title: "Food molecules and food tests",
    why: "Unit 1's carbohydrates, lipids, proteins and core practicals start from the GCSE food groups and food tests.",
    notes: [
      "**Carbohydrates** contain carbon, hydrogen and oxygen. Starch, glycogen and cellulose are made of many glucose units joined together.",
      "**Proteins** are made of **amino acids**. **Lipids** (fats and oils) are made of **fatty acids and glycerol**.",
      "Digestive enzymes break them down: amylase turns starch into sugars (maltose); proteases turn proteins into amino acids; lipases turn lipids into fatty acids and glycerol.",
      "Starch test: add **iodine** solution. Orange-brown turns **blue-black**.",
      "Reducing sugar test (such as glucose): add **Benedict's** solution and heat in a water bath. Blue turns green, yellow, orange or **brick-red**, depending on how much sugar there is.",
      "Protein test: add **biuret** reagent. Blue turns **purple** (lilac).",
      "Lipid test: shake with **ethanol**, then pour into water. A white cloudy **emulsion** shows a lipid.",
      "Sucrose is a non-reducing sugar: it stays blue with Benedict's unless you first boil it with dilute acid."
    ],
    used: ["bio-t1.1", "bio-t1.2", "bio-t1.10", "bio-t2.3", "bio-t4.1", "bio-p1.0", "bio-t8.10"],
    checks: [
      { q: "What colour shows a positive biuret test?", o: ["Brick-red", "Blue-black", "Purple", "White emulsion"], a: 2, why: "Biuret turns from blue to purple with protein. Brick-red is Benedict's, blue-black is iodine, emulsion is the lipid test." },
      { q: "Which food test needs heating in a water bath?", o: ["Iodine", "Benedict's", "Biuret", "Ethanol emulsion"], a: 1, why: "Benedict's only reacts with reducing sugars when heated." },
      { q: "Starch is made of many units of:", o: ["amino acids", "glucose", "fatty acids", "glycerol"], a: 1, why: "Starch is a polymer of glucose. Unit 1 names the bond between them: a glycosidic bond." }
    ]
  },
  "gb-cells": {
    subject: "biology",
    title: "Cells, organelles and microscopes",
    why: "Units 1 and 2 go deep into membranes, organelles and magnification, assuming the GCSE cell first.",
    notes: [
      "Animal cells: **nucleus** (contains DNA, controls the cell), **cytoplasm** (most reactions happen here), **cell membrane** (controls what goes in and out), **mitochondria** (aerobic respiration), **ribosomes** (make proteins).",
      "Plant cells also have a **cellulose cell wall** (strength), **chloroplasts** (photosynthesis) and a **permanent vacuole** of cell sap (keeps the cell firm).",
      "Bacteria are **prokaryotes**: no nucleus. Their DNA is a single loop in the cytoplasm, often with small rings called **plasmids**. They are much smaller than plant and animal cells.",
      "Specialised cells are adapted to a job: red blood cells (no nucleus, biconcave), sperm (tail, many mitochondria), root hair cells (large surface area).",
      "Organisation: cells → tissues → organs → organ systems → organism.",
      "Units: **1 mm = 1000 μm** and 1 μm = 1000 nm. Most animal cells are 10 to 30 μm across; bacteria about 1 to 5 μm.",
      "**Magnification = image size ÷ actual size**, with both in the same units. Electron microscopes have a much higher magnification and resolution than light microscopes."
    ],
    used: ["bio-t2.0", "bio-t3.0", "bio-t3.1", "bio-t3.2", "bio-t3.10", "bio-t4.0", "bio-t3.8"],
    checks: [
      { q: "Which structure is in plant cells but not animal cells?", o: ["Ribosome", "Mitochondrion", "Chloroplast", "Cell membrane"], a: 2, why: "Chloroplasts (and the cellulose wall and permanent vacuole) are found only in plant cells." },
      { q: "Where is the DNA in a bacterium?", o: ["In a nucleus", "In a loop in the cytoplasm, plus plasmids", "In the mitochondria", "In the cell wall"], a: 1, why: "Prokaryotes have no nucleus; their DNA is free in the cytoplasm." },
      { q: "A cell 20 μm across is 10 mm across in a drawing. What is the magnification?", o: ["×0.5", "×50", "×500", "×5000"], a: 2, why: "10 mm = 10 000 μm. 10 000 ÷ 20 = ×500. Convert to the same units first." }
    ]
  },
  "gb-transport": {
    subject: "biology",
    title: "Diffusion, osmosis and active transport",
    why: "Membrane transport, gas exchange and the need for a circulation in Unit 1 all start here.",
    notes: [
      "**Diffusion**: the net movement of particles from a higher to a lower concentration, down a concentration gradient. It is passive: no energy from respiration is needed.",
      "Diffusion is faster with a steeper concentration gradient, a higher temperature, a larger surface area and a shorter distance.",
      "**Osmosis**: the net movement of water molecules across a partially permeable membrane, from a dilute solution to a more concentrated one. Unit 1 describes the same thing with water potential.",
      "**Active transport**: movement against a concentration gradient (low to high), using energy from respiration and carrier proteins in the membrane. Example: root hair cells taking up mineral ions.",
      "**Surface area to volume ratio**: as an organism gets bigger, its ratio gets smaller. Large organisms can't rely on diffusion through their surface, so they need exchange surfaces (lungs, gills) and a transport system.",
      "In pure water a plant cell takes in water and becomes **turgid**; in a strong sugar or salt solution it loses water and becomes **flaccid**, then **plasmolysed**. An animal cell would burst or shrivel."
    ],
    used: ["bio-t1.3", "bio-t2.1", "bio-t2.2", "bio-t7.7"],
    checks: [
      { q: "Which of these needs energy from respiration?", o: ["Diffusion", "Osmosis", "Active transport", "Evaporation"], a: 2, why: "Active transport moves substances against their concentration gradient, which needs energy." },
      { q: "What is the surface area to volume ratio of a cube with 2 cm sides?", o: ["2 : 1", "3 : 1", "6 : 1", "1 : 3"], a: 1, why: "Surface area = 6 × 2 × 2 = 24 cm². Volume = 2 × 2 × 2 = 8 cm³. 24 : 8 = 3 : 1." },
      { q: "Osmosis is the movement of:", o: ["solute particles down a gradient", "water across a partially permeable membrane", "any molecule through a membrane", "ions using energy"], a: 1, why: "Osmosis is specifically about water, and it needs a partially permeable membrane." }
    ]
  },
  "gb-enzymes": {
    subject: "biology",
    title: "Enzymes",
    why: "Unit 1 extends lock and key to induced fit, activation energy and initial rates.",
    notes: [
      "Enzymes are **biological catalysts**: proteins that speed up reactions without being used up.",
      "Each enzyme has an **active site** with a specific shape. Only a substrate with a complementary shape fits (the lock and key model).",
      "Temperature: the rate rises up to the **optimum** (about 37 °C for human enzymes), then falls fast as the enzyme is **denatured**: the active site changes shape, so the substrate no longer fits. Denaturing can't be undone.",
      "pH: each enzyme has an optimum pH (pepsin in the stomach works best at about pH 2; most others around pH 7). Far from the optimum, the enzyme denatures.",
      "Substrate concentration: the rate rises until all the active sites are in use, then levels off.",
      "Rate = 1 ÷ time taken, or amount of product made ÷ time."
    ],
    used: ["bio-t2.4", "bio-t8.10", "bio-t5.8"],
    checks: [
      { q: "Why does an enzyme stop working at 70 °C?", o: ["It is killed", "Its active site changes shape: it is denatured", "The substrate is used up", "The particles move too fast to react"], a: 1, why: "Enzymes aren't alive, so they can't be killed. Heat breaks the bonds holding the shape of the active site." },
      { q: "A reaction takes 40 s. What is the rate, as 1 ÷ time?", o: ["40 s⁻¹", "0.025 s⁻¹", "0.25 s⁻¹", "4 s⁻¹"], a: 1, why: "1 ÷ 40 = 0.025 s⁻¹." },
      { q: "At high substrate concentrations the rate levels off because:", o: ["the enzyme is used up", "all the active sites are occupied", "the enzyme is denatured", "the product stops the reaction"], a: 1, why: "Adding more substrate can't help once every enzyme molecule is busy. More enzyme would." }
    ]
  },
  "gb-circulation": {
    subject: "biology",
    title: "The heart, blood and blood vessels",
    why: "Unit 1's circulation, cardiac cycle and haemoglobin lessons build on the GCSE heart and blood.",
    notes: [
      "Mammals have a **double circulation**: the right side of the heart pumps deoxygenated blood to the lungs, and the left side pumps oxygenated blood to the body.",
      "Four chambers: two **atria** at the top receive blood; two **ventricles** below pump it out. The left ventricle has the thickest wall because it pumps blood all round the body.",
      "Route: vena cava → right atrium → right ventricle → pulmonary artery → lungs → pulmonary vein → left atrium → left ventricle → aorta → body. **Valves** stop blood flowing backwards.",
      "The **coronary arteries** supply the heart muscle itself with oxygenated blood.",
      "**Arteries** carry blood away from the heart at high pressure: thick, muscular, elastic walls. **Veins** carry it back at low pressure: thinner walls, a wider lumen and valves. **Capillaries** have walls one cell thick, for exchange.",
      "Blood: **plasma** carries dissolved glucose, carbon dioxide, urea and hormones; **red blood cells** carry oxygen on haemoglobin and have no nucleus; **white blood cells** defend against pathogens; **platelets** are cell fragments that help blood clot.",
      "Coronary heart disease: fatty deposits narrow the coronary arteries, so less oxygen reaches the heart muscle. Risk factors include smoking, high blood pressure, a diet high in saturated fat and too little exercise."
    ],
    used: ["bio-t1.3", "bio-t1.4", "bio-t1.5", "bio-t1.6", "bio-t1.7", "bio-t1.11", "bio-t7.4"],
    checks: [
      { q: "Which vessel carries oxygenated blood from the lungs to the heart?", o: ["Pulmonary artery", "Pulmonary vein", "Vena cava", "Aorta"], a: 1, why: "Veins go to the heart. The pulmonary vein is the one vein that carries oxygenated blood." },
      { q: "Why does the left ventricle have a thicker wall than the right?", o: ["It pumps blood to the lungs", "It pumps blood all round the body, at higher pressure", "It holds more blood", "It has more valves"], a: 1, why: "Both ventricles pump the same volume; the left needs a higher pressure to reach the whole body." },
      { q: "What do platelets do?", o: ["Carry oxygen", "Engulf pathogens", "Help the blood clot", "Carry hormones"], a: 2, why: "Platelets start clotting at a wound. Unit 1 covers the clotting cascade in detail." }
    ]
  },
  "gb-genetics": {
    subject: "biology",
    title: "DNA, genes and inheritance",
    why: "DNA replication, protein synthesis and genetic diagrams in Units 1 and 2 assume the GCSE vocabulary of genetics.",
    notes: [
      "**DNA** is a polymer of two strands twisted into a **double helix**. A **gene** is a section of DNA that codes for a particular sequence of amino acids, to make a specific protein.",
      "**Chromosomes** are long DNA molecules in the nucleus. Human body cells have 23 pairs (46). Sex chromosomes: XX is female, XY is male.",
      "DNA has four bases. **A pairs with T, and C pairs with G**. A sequence of three bases codes for one amino acid.",
      "**Alleles** are different versions of the same gene. A **dominant** allele (capital letter) shows with one copy; a **recessive** allele (lower case) shows only with two copies.",
      "**Homozygous**: two identical alleles (AA or aa). **Heterozygous**: two different alleles (Aa). **Genotype** is the alleles; **phenotype** is the characteristic you see.",
      "A Punnett square for Aa × Aa gives 1 AA : 2 Aa : 1 aa. That is a 3 : 1 ratio of dominant to recessive phenotype, and a 25% chance of aa.",
      "A **mutation** is a change in the DNA base sequence. It can change the protein that is made."
    ],
    used: ["bio-t2.5", "bio-t2.6", "bio-t2.7", "bio-t2.8", "bio-t2.9", "bio-t3.6", "bio-t3.9", "bio-t4.8", "bio-t3.8"],
    checks: [
      { q: "Cystic fibrosis is caused by a recessive allele. Two heterozygous parents (Ff × Ff) have a child. What is the probability the child has cystic fibrosis?", o: ["0%", "25%", "50%", "75%"], a: 1, why: "Ff × Ff gives FF, Ff, Ff, ff. Only ff has the condition: 1 in 4." },
      { q: "What does 'phenotype' mean?", o: ["The alleles an organism has", "The characteristics an organism shows", "The number of chromosomes", "The order of bases in DNA"], a: 1, why: "Phenotype is what you see; genotype is the alleles that cause it." },
      { q: "In DNA, adenine (A) pairs with:", o: ["cytosine (C)", "guanine (G)", "thymine (T)", "uracil (U)"], a: 2, why: "A pairs with T and C with G. Uracil replaces thymine in RNA, which Unit 1 introduces." }
    ]
  },
  "gb-division": {
    subject: "biology",
    title: "Mitosis, meiosis and stem cells",
    why: "Unit 2's cell cycle, meiosis and stem cell lessons go further than the GCSE outlines.",
    notes: [
      "**Mitosis**: one division that makes two **genetically identical** cells with the full number of chromosomes (diploid). It is for growth, repair and asexual reproduction. The DNA is copied first.",
      "**Meiosis**: two divisions that make four **genetically different** gametes with half the number of chromosomes (haploid: 23 in humans). It happens in the testes and ovaries (and in plants, the anthers and ovaries).",
      "**Fertilisation**: two gametes fuse, so the zygote has the full number of chromosomes again (46 in humans).",
      "**Stem cells** are undifferentiated cells that can divide and become specialised. Embryonic stem cells can become almost any type of cell; adult stem cells, fewer. Plants have stem cells in **meristems**.",
      "Cancer is the result of uncontrolled cell division, forming a tumour."
    ],
    used: ["bio-t3.3", "bio-t3.4", "bio-t3.5", "bio-t3.7"],
    checks: [
      { q: "How many chromosomes are in a human sperm cell?", o: ["46", "23", "92", "22"], a: 1, why: "Gametes are haploid: half of 46." },
      { q: "Mitosis produces:", o: ["four genetically different haploid cells", "two genetically identical diploid cells", "two haploid cells", "four identical cells"], a: 1, why: "Mitosis copies cells exactly, for growth and repair. Meiosis makes four different gametes." },
      { q: "Which cells are made by meiosis?", o: ["Skin cells", "Gametes", "Stem cells", "Muscle cells"], a: 1, why: "Meiosis makes sex cells (sperm and eggs, pollen and ovules)." }
    ]
  },
  "gb-energy": {
    subject: "biology",
    title: "Respiration and photosynthesis",
    why: "Unit 4 (photosynthesis) and Unit 5 (respiration) take the GCSE equations apart step by step.",
    notes: [
      "**Aerobic respiration**: glucose + oxygen → carbon dioxide + water, releasing energy. C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O. Most of it happens in the mitochondria.",
      "**Anaerobic respiration** in muscles: glucose → lactic acid (lactate). In yeast and plants: glucose → ethanol + carbon dioxide (fermentation). It releases much less energy than aerobic respiration.",
      "Respiration **releases** energy from glucose; it doesn't make energy. A level adds that the energy is used to make ATP.",
      "**Photosynthesis**: carbon dioxide + water → glucose + oxygen, using light energy absorbed by **chlorophyll** in the **chloroplasts**. 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. It is endothermic.",
      "**Limiting factors**: light intensity, carbon dioxide concentration and temperature. Whichever is in shortest supply limits the rate.",
      "Plants use the glucose for respiration, store it as starch, and make cellulose, lipids and (with nitrate ions) proteins from it."
    ],
    used: ["bio-t5.0", "bio-t5.1", "bio-t5.2", "bio-t5.3", "bio-t5.10", "bio-t7.0", "bio-t7.1", "bio-t7.2", "bio-t7.9"],
    checks: [
      { q: "What are the products of anaerobic respiration in yeast?", o: ["Lactic acid only", "Ethanol and carbon dioxide", "Carbon dioxide and water", "Oxygen and glucose"], a: 1, why: "Yeast ferments glucose to ethanol and CO₂. Lactic acid is the product in animal muscle." },
      { q: "Where in a plant cell does photosynthesis happen?", o: ["Mitochondria", "Chloroplasts", "Nucleus", "Vacuole"], a: 1, why: "Chloroplasts contain chlorophyll, which absorbs the light." },
      { q: "The rate of photosynthesis stays the same when light intensity increases. What is limiting the rate?", o: ["Light intensity", "Another factor, such as CO₂ concentration or temperature", "Chlorophyll is used up", "Oxygen concentration"], a: 1, why: "If more light doesn't help, light isn't the limiting factor; something else is in short supply." }
    ]
  },
  "gb-disease": {
    subject: "biology",
    title: "Pathogens, immunity and antibiotics",
    why: "Unit 4's immunity, TB, HIV and antibiotic resistance lessons build on GCSE disease and defence.",
    notes: [
      "**Pathogens** are microorganisms that cause disease: bacteria, viruses, fungi and protists. Bacteria can release toxins; viruses reproduce inside cells and damage them.",
      "The body's first barriers: skin, mucus and cilia in the airways, and stomach acid.",
      "White blood cells: **phagocytes** engulf and digest pathogens (phagocytosis); **lymphocytes** make **antibodies** that fit the **antigens** on a specific pathogen, and antitoxins.",
      "**Memory cells** stay after an infection, so a second infection by the same pathogen gets a faster, bigger response: you are immune.",
      "**Vaccination**: a dead or weakened pathogen (or its antigens) is introduced, so memory cells form without you getting ill. If most people are vaccinated, the disease spreads less (herd immunity).",
      "**Antibiotics** kill bacteria (or stop them growing) but have no effect on viruses. Overuse selects for **resistant** bacteria such as MRSA.",
      "Growing bacteria safely uses aseptic technique: sterilise the loop in a flame, tape the lid on the dish, and incubate at no more than 25 °C in a school lab."
    ],
    used: ["bio-t6.0", "bio-t6.3", "bio-t6.4", "bio-t6.5", "bio-t6.6", "bio-t6.7", "bio-t6.8", "bio-t4.6"],
    checks: [
      { q: "Why can't antibiotics treat flu?", o: ["Flu is caused by a bacterium", "Flu is caused by a virus, and antibiotics don't affect viruses", "Antibiotics are too strong", "You are already immune to flu"], a: 1, why: "Viruses reproduce inside your cells and have none of the structures antibiotics target." },
      { q: "Which cells make antibodies?", o: ["Phagocytes", "Lymphocytes", "Platelets", "Red blood cells"], a: 1, why: "Lymphocytes make antibodies. Phagocytes engulf pathogens." },
      { q: "What does a vaccine contain?", o: ["Antibodies", "Antibiotics", "A dead or weakened pathogen, or its antigens", "White blood cells"], a: 2, why: "The antigens trigger your own lymphocytes to respond and form memory cells." }
    ]
  },
  "gb-control": {
    subject: "biology",
    title: "Nerves, hormones and homeostasis",
    why: "Unit 5's neurones, synapses, heart rate control, thermoregulation and the kidney all extend GCSE coordination.",
    notes: [
      "The nervous pathway: **stimulus → receptor → sensory neurone → relay neurone (in the CNS) → motor neurone → effector** (a muscle or gland) → response.",
      "A **reflex** is fast and automatic. The impulse goes through a relay neurone in the spinal cord, without waiting for the conscious brain.",
      "A **synapse** is the gap between two neurones. A chemical (a neurotransmitter) diffuses across it to start an impulse in the next neurone.",
      "**Hormones** are chemical messengers made by glands and carried in the blood to target organs. They act more slowly than nerves but last longer. Examples: insulin (pancreas), adrenaline (adrenal glands), ADH (pituitary gland).",
      "**Homeostasis** keeps internal conditions such as body temperature, blood glucose and water content constant. It uses **negative feedback**: a change sets off a response that reverses it.",
      "Too hot: sweating and **vasodilation** (more blood flows near the skin, so more heat is lost). Too cold: shivering and **vasoconstriction**.",
      "The kidneys filter the blood, remove urea and control water content; ADH makes them reabsorb more water."
    ],
    used: ["bio-t7.4", "bio-t7.6", "bio-t7.7", "bio-t7.8", "bio-t8.0", "bio-t8.1", "bio-t8.2", "bio-t8.6", "bio-t8.9"],
    checks: [
      { q: "Which is the right order in a reflex arc?", o: ["Receptor → motor → relay → sensory → effector", "Receptor → sensory → relay → motor → effector", "Effector → motor → relay → sensory → receptor", "Receptor → relay → sensory → motor → effector"], a: 1, why: "Sensory neurones carry impulses in to the CNS; motor neurones carry them out to the effector." },
      { q: "How does vasodilation help when you are too hot?", o: ["It makes you shiver", "More blood flows near the skin surface, so more heat is lost", "It reduces sweating", "It increases respiration"], a: 1, why: "Arterioles supplying the skin widen, so more warm blood passes close to the surface." },
      { q: "Blood glucose rises after a meal and insulin brings it back down. This is an example of:", o: ["positive feedback", "negative feedback", "a reflex", "active transport"], a: 1, why: "The response reverses the change and returns glucose to its normal level." }
    ]
  },
  "gb-ecology": {
    subject: "biology",
    title: "Ecosystems, energy and the carbon cycle",
    why: "Unit 4's ecosystems, productivity, sampling and climate change start from GCSE ecology.",
    notes: [
      "A food chain starts with a **producer** (a plant or alga), then primary, secondary and tertiary **consumers**. The arrows show the direction energy flows.",
      "Energy is lost at every **trophic level** (through respiration, movement, heat and waste), so only about 10% passes on. That is why food chains are short.",
      "**Population**: all the organisms of one species in an area. **Community**: all the populations in an area. **Ecosystem**: the community plus the non-living (abiotic) parts.",
      "**Biotic** factors are living (predators, food, disease); **abiotic** factors are non-living (light, temperature, water, pH).",
      "Sampling: place **quadrats** at random coordinates, or along a **transect** to see change across a habitat. Population estimate = mean number per quadrat × (total area ÷ quadrat area).",
      "The **carbon cycle**: photosynthesis removes CO₂ from the air; respiration, combustion and decomposition return it. **Decomposers** (bacteria and fungi) break down dead material.",
      "Carbon dioxide and methane are **greenhouse gases**: they absorb heat (infrared) radiated from the Earth. Rising levels cause global warming."
    ],
    used: ["bio-t5.4", "bio-t5.5", "bio-t5.6", "bio-t5.7", "bio-t5.8", "bio-t6.9"],
    checks: [
      { q: "Grass stores 10 000 kJ and the rabbits eating it store 1000 kJ. What is the efficiency of the transfer?", o: ["1%", "10%", "90%", "1000%"], a: 1, why: "1000 ÷ 10 000 × 100 = 10%." },
      { q: "What is the role of decomposers in the carbon cycle?", o: ["They photosynthesise", "They break down dead material and release CO₂ by respiration", "They burn fossil fuels", "They store carbon as starch"], a: 1, why: "Bacteria and fungi respire as they digest dead organisms, returning carbon to the air." },
      { q: "A 100 m² field is sampled with 0.25 m² quadrats. The mean is 4 daisies per quadrat. Estimate the population.", o: ["400", "1600", "100", "25"], a: 1, why: "4 ÷ 0.25 = 16 per m². 16 × 100 = 1600." }
    ]
  },
  "gb-evolution": {
    subject: "biology",
    title: "Variation, evolution and classification",
    why: "Unit 2's biodiversity, natural selection and classification lessons start from the GCSE ideas.",
    notes: [
      "**Variation** has genetic and environmental causes. **Continuous** variation has a range of values (height, mass); **discontinuous** variation falls into groups (blood group).",
      "**Natural selection**: there is variation in a population, caused by mutations. Individuals with advantageous characteristics are more likely to survive and reproduce, so they pass on their alleles. Over many generations, those alleles become more common.",
      "A **species** is a group of organisms that can interbreed to produce **fertile** offspring.",
      "Classification groups organisms: kingdom, phylum, class, order, family, genus, species. The **binomial** name is genus then species, such as Homo sapiens.",
      "Evidence for evolution includes fossils and antibiotic resistance in bacteria.",
      "**Biodiversity** is the variety of living organisms in an area. Extinction reduces it."
    ],
    used: ["bio-t3.9", "bio-t4.7", "bio-t4.8", "bio-t4.9", "bio-t5.9", "bio-t6.8"],
    checks: [
      { q: "What defines organisms as the same species?", o: ["They look alike", "They can interbreed to produce fertile offspring", "They live in the same habitat", "They have the same number of cells"], a: 1, why: "A horse and a donkey can breed, but the mule is infertile, so they are different species." },
      { q: "Which is an example of continuous variation?", o: ["Blood group", "Height", "Rhesus blood type", "Sex"], a: 1, why: "Height takes any value in a range. The others fall into separate categories." },
      { q: "In natural selection, what causes the original variation?", o: ["The environment changing", "Mutations in DNA", "Organisms trying to adapt", "Competition"], a: 1, why: "Mutations create new alleles. The environment then selects which ones are passed on; organisms don't change on purpose." }
    ]
  },
  "gb-maths": {
    subject: "biology",
    title: "Maths skills for biology",
    why: "Every unit has calculation marks: percentage change, rates, means, unit changes and reading graphs.",
    notes: [
      "**Percentage change** = (new − original) ÷ original × 100. A fall gives a negative answer.",
      "**Mean** = total ÷ number of values. The **range** is highest − lowest.",
      "**Rate** = change ÷ time, with units such as cm³ min⁻¹. On a graph, the rate is the gradient.",
      "Units: 1 mm = 1000 μm; 1 dm³ = 1000 cm³; 1 kg = 1000 g. Convert before you calculate.",
      "Standard form: 3.2 × 10⁻⁴ = 0.00032. Use the ×10ˣ key on your calculator.",
      "Graphs: the independent variable (the one you change) goes on the x-axis; the dependent variable (the one you measure) on the y-axis. Label both with units, and draw a line or curve of best fit.",
      "Significant figures: give answers to the same number as the data, usually 2 or 3."
    ],
    used: ["bio-t1.8", "bio-t3.2", "bio-p1.1", "bio-p1.2", "bio-p1.3", "bio-t6.0"],
    checks: [
      { q: "A plant's mass goes from 40 g to 50 g. What is the percentage change?", o: ["10%", "20%", "25%", "+125%"], a: 2, why: "(50 − 40) ÷ 40 × 100 = 25%. Divide by the original value, not the new one." },
      { q: "What is 0.5 mm in micrometres?", o: ["0.0005 μm", "5 μm", "50 μm", "500 μm"], a: 3, why: "1 mm = 1000 μm, so 0.5 × 1000 = 500 μm." },
      { q: "You change the temperature and measure the rate of an enzyme reaction. Which goes on the x-axis?", o: ["Rate", "Temperature", "Time", "Either"], a: 1, why: "Temperature is the independent variable (the one you change), so it goes on the x-axis." }
    ]
  }
};

/* Which parts of a refresher a lesson shows, where the lesson needs only some of it.
   { lessonId: [[refresherId, [note indexes, in the order shown], [check indexes]], ...] }
   A lesson not listed here shows each refresher that names it in "used", in full.
   Indexes point into the refresher's notes and checks, so add new notes and checks at the end. */
const LESSON_GCSE = {
  // Balanced and ionic equations: the teaching already builds formulae from ions and names salts,
  // so this keeps to what it takes for granted. The salt note answers "what makes it a salt?".
  "chem-amounts.2": [
    ["gc-ions", [0, 1, 2], [0, 2]],
    ["gc-acids", [1, 7, 3], [0, 1]],
    ["gc-equations", [0, 1, 3, 4, 5, 6], [0, 1, 2]]
  ]
};
