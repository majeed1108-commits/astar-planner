/* -----------------------------------------------------------------------
   CHEMISTRY: EXAM-DEMAND ADDITIONS (v5.6 teacher review)
   Added after reading 24 full Pearson mark schemes for WCH11, WCH12,
   WCH14 and WCH15 (October 2023 to June 2025). In those papers about 23%
   of marks are multiple choice, 15 to 25% are calculations (often 4 to 7
   marks, several steps), about 5% are mechanisms and most papers have at
   least one 6-mark answer marked with indicative content and reasoning.
   The app had no Chemistry question above 5 marks and almost no
   multi-step calculations. These questions fill those gaps. All are
   original, written for this app.

   Each question is APPENDED to its lesson, so saved scores (stored by
   question number) never move. Extra fields:
     table  : a data table shown with the question
     levels : the real exam marks this answer with indicative content
     n      : the lesson notes that explain the question
     ans / worked : final answer and full working for calculations
   ----------------------------------------------------------------------- */
(function () {
  const add = (id, qs, examples) => {
    const L = LESSONS[id];
    if (!L) throw new Error("exam-chemistry: no lesson " + id);
    L.questions.push(...qs);
    if (examples) L.examples = (L.examples || []).concat(examples);
  };

  /* ===================== Unit 1 ===================== */
  add("chem-amounts.0", [
    { q: "Calculate the total number of ions in 2.84 g of sodium sulfate, Na₂SO₄ (Mr 142.1). Use L = 6.02 × 10²³ mol⁻¹.", marks: 3, n: [3, 4],
      ms: ["moles Na₂SO₄ = 2.84 ÷ 142.1 = 0.0200 mol", "each Na₂SO₄ gives 3 ions: the 2 after Na means 2 Na⁺, and SO₄ is one sulfate ion, SO₄²⁻ (2 + 1 = 3), so 3 × 0.0200 = 0.0600 mol of ions", "0.0600 × 6.02 × 10²³ = 3.61 × 10²² ions"], ans: "3.61 × 10²² ions",
      worked: ["Moles of Na₂SO₄ = 2.84 ÷ 142.1 = 0.0200 mol.", "Count the ions from the formula. Na₂SO₄ is made of Na⁺ ions and SO₄²⁻ ions. The small 2 after Na means 2 Na⁺ ions. SO₄ has no number after it, so there is 1 SO₄²⁻ ion; its 4 counts the oxygen atoms inside that one ion, not separate ions. (The charges agree: 2 × (+1) balances −2.) So each formula unit gives 2 + 1 = 3 ions: 3 × 0.0200 = 0.0600 mol of ions.", "Number of ions = 0.0600 × 6.02 × 10²³ = 3.61 × 10²²."] }
  ]);

  add("chem-amounts.1", [
    { q: "2.46 g of hydrated magnesium sulfate, MgSO₄·xH₂O, was heated to constant mass. 1.20 g of anhydrous MgSO₄ (Mr 120.4) remained. Calculate x, and explain why the sample was heated to constant mass.", marks: 4, n: [2],
      ms: ["mass of water = 2.46 − 1.20 = 1.26 g", "moles: MgSO₄ = 1.20 ÷ 120.4 = 0.00997; H₂O = 1.26 ÷ 18.0 = 0.0700", "ratio 0.0700 ÷ 0.00997 = 7.0, so x = 7", "heating to constant mass makes sure all the water of crystallisation has been removed"], ans: "x = 7",
      worked: ["Water lost = 2.46 − 1.20 = 1.26 g.", "Moles of MgSO₄ = 1.20 ÷ 120.4 = 0.00997 mol. Moles of H₂O = 1.26 ÷ 18.0 = 0.0700 mol.", "Divide by the smaller: 0.0700 ÷ 0.00997 = 7.02, so x = 7 (MgSO₄·7H₂O).", "If the mass was still falling, some water would remain and x would come out too small."] }
  ]);

  add("chem-amounts.2", [
    { q: "Aluminium reacts with dilute sulfuric acid. Write the balanced equation and the ionic equation, both with state symbols.", marks: 3, n: [0, 2, 1],
      ms: ["2Al(s) + 3H₂SO₄(aq) → Al₂(SO₄)₃(aq) + 3H₂(g)", "2Al(s) + 6H⁺(aq) → 2Al³⁺(aq) + 3H₂(g)", "all state symbols correct, sulfate left out of the ionic equation as a spectator ion"] }
  ]);

  add("chem-amounts.3", [
    { q: "In the thermite reaction, 2Al + Fe₂O₃ → Al₂O₃ + 2Fe, 5.40 g of aluminium was mixed with 20.0 g of iron(III) oxide. 9.50 g of iron was obtained. Show which reactant is limiting, then calculate the percentage yield of iron and the atom economy for iron. (Ar: Al 27.0, Fe 55.8, O 16.0)", marks: 6, n: [1, 2, 3],
      ms: ["moles Al = 5.40 ÷ 27.0 = 0.200; moles Fe₂O₃ = 20.0 ÷ 159.6 = 0.125", "0.200 mol Al needs only 0.100 mol Fe₂O₃, so Fe₂O₃ is in excess and Al is limiting", "maximum Fe = 0.200 mol = 0.200 × 55.8 = 11.2 g", "percentage yield = 9.50 ÷ 11.16 × 100 = 85.1%", "Mr Al₂O₃ = 102.0; mass of products = 102.0 + 2 × 55.8 = 213.6", "atom economy = 111.6 ÷ 213.6 × 100 = 52.2%"], ans: "Al limiting; yield 85.1%; atom economy 52.2%",
      worked: ["Mr Fe₂O₃ = 2 × 55.8 + 3 × 16.0 = 159.6. Moles: Al = 5.40 ÷ 27.0 = 0.200; Fe₂O₃ = 20.0 ÷ 159.6 = 0.125.", "The ratio is 2 Al : 1 Fe₂O₃, so 0.200 mol Al needs 0.100 mol Fe₂O₃. There is 0.125 mol, so Fe₂O₃ is in excess: Al is limiting.", "Fe formed = 0.200 mol (2 Al : 2 Fe), mass = 0.200 × 55.8 = 11.16 g.", "Yield = 9.50 ÷ 11.16 × 100 = 85.1%.", "Atom economy = (2 × 55.8) ÷ (102.0 + 111.6) × 100 = 111.6 ÷ 213.6 × 100 = 52.2%."] }
  ], [
    { q: "Worked example: finding the limiting reagent. 2.43 g of magnesium is added to 50.0 cm³ of 1.00 mol dm⁻³ hydrochloric acid. Mg + 2HCl → MgCl₂ + H₂. What mass of MgCl₂ (Mr 95.3) can form?",
      steps: ["Moles Mg = 2.43 ÷ 24.3 = 0.100 mol. Moles HCl = 1.00 × 50.0 ÷ 1000 = 0.0500 mol.", "Divide each by its number in the equation: Mg 0.100 ÷ 1 = 0.100; HCl 0.0500 ÷ 2 = 0.0250. The smaller value is the limiting reagent: HCl.", "MgCl₂ formed = 0.0500 ÷ 2 = 0.0250 mol, so mass = 0.0250 × 95.3 = 2.38 g.", "Exam tip: always use the limiting reagent for the product, and say which reactant is in excess."] }
  ]);

  add("chem-amounts.4", [
    { q: "A 1.00 g antacid tablet containing calcium carbonate was added to 50.0 cm³ of 0.500 mol dm⁻³ hydrochloric acid (an excess). The acid left over needed 21.40 cm³ of 0.400 mol dm⁻³ NaOH to neutralise it. Calculate the percentage by mass of CaCO₃ (Mr 100.1) in the tablet.", marks: 5, n: [3, 0],
      ms: ["HCl added = 0.500 × 0.0500 = 0.0250 mol", "HCl left over = NaOH = 0.400 × 0.02140 = 0.00856 mol", "HCl that reacted with CaCO₃ = 0.0250 − 0.00856 = 0.01644 mol", "CaCO₃ + 2HCl, so CaCO₃ = 0.01644 ÷ 2 = 0.00822 mol; mass = 0.00822 × 100.1 = 0.823 g", "percentage = 0.823 ÷ 1.00 × 100 = 82.3%"], ans: "82.3%",
      worked: ["This is a back titration: the tablet does not dissolve easily, so add excess acid and titrate what is left.", "HCl added = 0.500 × 50.0 ÷ 1000 = 0.0250 mol. HCl left = 0.400 × 21.40 ÷ 1000 = 0.00856 mol (1 : 1 with NaOH).", "HCl used by the tablet = 0.0250 − 0.00856 = 0.01644 mol. CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O, so CaCO₃ = 0.00822 mol.", "Mass = 0.00822 × 100.1 = 0.823 g, which is 82.3% of the 1.00 g tablet."] },
    { q: "A 250 g sample of drinking water contains 0.0050 g of nitrate ions. Calculate the concentration in parts per million.", marks: 1, n: [4],
      ms: ["0.0050 ÷ 250 × 10⁶ = 20 ppm"], ans: "20 ppm" },
    { q: "Calculate the concentration, in mol dm⁻³, of a solution made by dissolving 2.65 g of sodium carbonate, Na₂CO₃ (Mr 106.0), in water and making it up to 250 cm³.", marks: 2, n: [0],
      ms: ["moles = 2.65 ÷ 106.0 = 0.0250 mol", "concentration = 0.0250 ÷ 0.250 = 0.100 mol dm⁻³"], ans: "0.100 mol dm⁻³" },
    { q: "Calculate the mass of sodium hydroxide, NaOH (Mr 40.0), needed to make 500 cm³ of a 0.150 mol dm⁻³ solution.", marks: 2, n: [0, 2],
      ms: ["moles = 0.150 × 0.500 = 0.0750 mol", "mass = 0.0750 × 40.0 = 3.00 g"], ans: "3.00 g" }
  ], [
    { q: "Worked example: find the concentration of chloride ions, in g dm⁻³, when 1.11 g of calcium chloride, CaCl₂ (Mr 111.1), is dissolved to make 200 cm³ of solution. (Ar: Cl = 35.5)",
      steps: ["Moles of CaCl₂ = 1.11 ÷ 111.1 = 0.00999 mol.", "Concentration of CaCl₂ = 0.00999 ÷ 0.200 = 0.0500 mol dm⁻³.", "Each CaCl₂ gives 2 Cl⁻, so the chloride concentration is 0.0999 mol dm⁻³.", "In g dm⁻³: 0.0999 × 35.5 = 3.55 g dm⁻³.", "Exam tip: write each step on its own line. Marks go to the steps, even if a later one goes wrong."] }
  ]);

  add("chem-amounts.5", [
    { q: "0.250 g of a volatile liquid was vaporised at 373 K and 101 kPa. The vapour occupied 85.0 cm³. Calculate the molar mass of the liquid. (R = 8.31 J mol⁻¹ K⁻¹)", marks: 4, n: [2, 3, 4],
      ms: ["p = 101 000 Pa and V = 85.0 × 10⁻⁶ m³", "n = pV ÷ RT = 101 000 × 8.50 × 10⁻⁵ ÷ (8.31 × 373)", "n = 2.77 × 10⁻³ mol", "M = 0.250 ÷ 2.77 × 10⁻³ = 90.3 g mol⁻¹"], ans: "90.3 g mol⁻¹",
      worked: ["Convert to SI units: p = 101 × 1000 = 101 000 Pa; V = 85.0 × 10⁻⁶ = 8.50 × 10⁻⁵ m³; T = 373 K.", "n = pV ÷ RT = (101 000 × 8.50 × 10⁻⁵) ÷ (8.31 × 373) = 8.585 ÷ 3099.6 = 2.77 × 10⁻³ mol.", "Molar mass = mass ÷ moles = 0.250 ÷ 2.77 × 10⁻³ = 90.3 g mol⁻¹."] }
  ]);

  add("chem-atomic.0", [
    { q: "State the numbers of protons, neutrons and electrons in one ⁵⁶Fe³⁺ ion (atomic number 26).", marks: 2, n: [1, 4],
      ms: ["26 protons and 30 neutrons", "23 electrons"] }
  ]);

  add("chem-atomic.1", [
    { q: "Gallium has two isotopes, ⁶⁹Ga and ⁷¹Ga. Its relative atomic mass is 69.8. Calculate the percentage abundance of each isotope.", marks: 3, n: [1],
      ms: ["let the abundance of ⁶⁹Ga be x%: 69x + 71(100 − x) = 6980", "−2x = 6980 − 7100, x = 60", "⁶⁹Ga 60%, ⁷¹Ga 40%"], ans: "⁶⁹Ga 60%, ⁷¹Ga 40%",
      worked: ["Let ⁶⁹Ga be x% and ⁷¹Ga be (100 − x)%.", "(69x + 71(100 − x)) ÷ 100 = 69.8, so 69x + 7100 − 71x = 6980.", "−2x = −120, so x = 60: 60% ⁶⁹Ga and 40% ⁷¹Ga."] },
    { q: "Chlorine is 75% ³⁵Cl and 25% ³⁷Cl. Predict the m/z values and relative heights of the molecular ion peaks of Cl₂.", marks: 3, n: [3],
      ms: ["peaks at m/z 70, 72 and 74", "probabilities: ³⁵Cl–³⁵Cl 0.75 × 0.75 = 0.5625; ³⁵Cl–³⁷Cl 2 × 0.75 × 0.25 = 0.375; ³⁷Cl–³⁷Cl 0.0625", "ratio 9 : 6 : 1"], ans: "70 : 72 : 74 in the ratio 9 : 6 : 1" }
  ]);

  add("chem-atomic.2", [
    { q: "The first five ionisation energies of element X are 578, 1817, 2745, 11 577 and 14 842 kJ mol⁻¹. Deduce the group of X and explain your answer.", marks: 3, n: [2],
      table: { cap: "Successive ionisation energies of X / kJ mol⁻¹", head: ["1st", "2nd", "3rd", "4th", "5th"], rows: [["578", "1817", "2745", "11 577", "14 842"]] },
      ms: ["large jump between the 3rd and 4th ionisation energies", "the 4th electron is removed from a shell closer to the nucleus / less shielded", "so X has 3 outer electrons: Group 13 (Group 3)"] },
    { q: "Explain the trend in first ionisation energy across Period 3 from sodium to argon, including why the values for aluminium and sulfur do not fit the general trend.", marks: 6, levels: true, n: [1, 4],
      ms: ["general increase across the period", "nuclear charge (number of protons) increases", "electrons are added to the same shell, so shielding is similar and atomic radius decreases", "so the outer electron is held more strongly", "Al lower than Mg: its outer electron is in a 3p sub-shell, higher in energy (and slightly more shielded) than 3s", "S lower than P: S has a pair of electrons in one 3p orbital", "repulsion between the paired electrons makes one easier to remove"] }
  ]);

  add("chem-atomic.3", [
    { q: "Give the electron configurations of a copper atom and a Cu²⁺ ion using [Ar] notation, and state the number of unpaired electrons in an Fe²⁺ ion.", marks: 3, n: [3, 4, 6],
      ms: ["Cu: [Ar] 3d¹⁰ 4s¹", "Cu²⁺: [Ar] 3d⁹ (4s electron lost first)", "Fe²⁺ is [Ar] 3d⁶: 4 unpaired electrons"] }
  ]);

  add("chem-atomic.4", [
    { q: "Explain the melting points of the Period 3 elements sodium, silicon, phosphorus (P₄) and argon in terms of structure and bonding.", marks: 6, levels: true, n: [2],
      table: { cap: "Melting points", head: ["Element", "Na", "Si", "P₄", "Ar"], rows: [["Melting point / K", "371", "1687", "317", "84"]] },
      ms: ["sodium: giant metallic lattice of Na⁺ ions and delocalised electrons", "metallic bonding must be overcome, but only one delocalised electron per atom, so moderate melting point", "silicon: giant covalent structure", "many strong covalent bonds must be broken, so very high melting point", "phosphorus: simple molecules (P₄) held by weak London forces", "argon: single atoms; weakest London forces (fewest electrons), so lowest melting point"] }
  ]);

  add("chem-bonding.0", [
    { q: "Explain why magnesium oxide has a much higher melting point than sodium chloride.", marks: 3, n: [5, 2],
      ms: ["both are giant ionic lattices", "Mg²⁺ and O²⁻ have higher charges (and Mg²⁺ is smaller) than Na⁺ and Cl⁻", "so the electrostatic attraction between ions is stronger and more energy is needed to overcome it"] }
  ]);

  add("chem-bonding.1", [
    { q: "Aluminium chloride exists as Al₂Cl₆ molecules in the vapour. Explain how the two AlCl₃ units join.", marks: 3, n: [2, 4],
      ms: ["the Al in AlCl₃ has only six outer electrons (electron deficient)", "a lone pair on a Cl atom of one AlCl₃ is donated to the Al of the other", "forming two dative covalent bonds"] }
  ]);

  add("chem-bonding.2", [
    { q: "Predict the shape and bond angle of XeF₄, and explain why the H–N–H bond angle in NH₃ is smaller than in NH₄⁺.", marks: 4, n: [0, 1, 2],
      ms: ["XeF₄: 4 bonding pairs and 2 lone pairs, square planar, 90°", "NH₃ has 3 bonding pairs and 1 lone pair; NH₄⁺ has 4 bonding pairs", "lone pairs repel more than bonding pairs", "so the angle closes to about 107° in NH₃, compared with 109.5° in NH₄⁺"] }
  ]);

  add("chem-bonding.3", [
    { q: "Use the electronegativity values to decide which of these bonds is the most polar: C–Cl, H–Cl, O–H. Explain why NaCl is ionic.", marks: 3, n: [0, 4],
      table: { cap: "Pauling electronegativity", head: ["Element", "Na", "H", "C", "Cl", "O"], rows: [["Electronegativity", "0.9", "2.1", "2.5", "3.0", "3.5"]] },
      ms: ["differences: C–Cl 0.5, H–Cl 0.9, O–H 1.4", "O–H is the most polar", "Na–Cl difference is 2.1, large enough for the electrons to transfer: ionic"] }
  ]);

  add("chem-bonding.4", [
    { q: "Explain why metals are malleable.", marks: 2, n: [3],
      ms: ["layers of positive ions can slide over each other", "the delocalised electrons still hold the ions together in the new positions, so the metal does not break"] }
  ]);

  add("chem-bonding.5", [
    { q: "Explain the melting points and electrical conductivity of sodium chloride, silicon dioxide and iodine in terms of their structure and bonding.", marks: 6, levels: true, n: [0, 1, 2],
      ms: ["NaCl: giant ionic lattice; strong attraction between oppositely charged ions, so high melting point", "NaCl conducts only when molten or dissolved, when ions are free to move", "SiO₂: giant covalent; many strong covalent bonds to break, very high melting point", "SiO₂ does not conduct: no free ions or delocalised electrons", "iodine: simple molecular (I₂) with weak London forces between molecules, low melting point (sublimes)", "iodine does not conduct: no charged particles free to move"] }
  ]);

  add("chem-alkanes.0", [
    { q: "Give the molecular formula, empirical formula and general formula of hexane.", marks: 2, n: [1],
      ms: ["molecular C₆H₁₄ and empirical C₃H₇", "general formula CₙH₂ₙ₊₂"] }
  ]);

  add("chem-alkanes.1", [
    { q: "Name the four structural isomers of C₄H₉Br.", marks: 4, n: [0, 1, 2],
      ms: ["1-bromobutane", "2-bromobutane", "1-bromo-2-methylpropane", "2-bromo-2-methylpropane"] }
  ]);

  add("chem-alkanes.2", [
    { q: "C₁₄H₃₀ is cracked to form octane and ethene only. Write the equation, and explain why the reaction is useful.", marks: 3, n: [2, 3],
      ms: ["C₁₄H₃₀ → C₈H₁₈ + 3C₂H₄", "octane is in demand for petrol, more than the long-chain alkane", "ethene is used to make polymers / other chemicals"] }
  ]);

  add("chem-alkanes.3", [
    { q: "Calculate the volume of carbon dioxide, measured at room temperature and pressure, made when 5.70 g of octane (Mr 114) burns completely. (Molar volume 24.0 dm³ mol⁻¹)", marks: 3, n: [0],
      ms: ["C₈H₁₈ + 12½O₂ → 8CO₂ + 9H₂O", "moles octane = 5.70 ÷ 114 = 0.0500; CO₂ = 8 × 0.0500 = 0.400 mol", "volume = 0.400 × 24.0 = 9.60 dm³"], ans: "9.60 dm³",
      worked: ["Equation: C₈H₁₈ + 12½O₂ → 8CO₂ + 9H₂O.", "Moles of octane = 5.70 ÷ 114 = 0.0500 mol, so CO₂ = 8 × 0.0500 = 0.400 mol.", "Volume = 0.400 × 24.0 = 9.60 dm³."] },
    { q: "Evaluate the use of bioethanol as an alternative to petrol for cars.", marks: 6, levels: true, n: [4, 3],
      ms: ["bioethanol is renewable: made by fermenting crops such as sugar cane", "CO₂ taken in by the crop during photosynthesis balances some of the CO₂ released on burning", "but not carbon neutral: energy for farming, fertiliser, fermentation, distillation and transport releases CO₂", "land used for fuel crops is not available for food / may lead to deforestation", "ethanol releases less energy per litre than petrol, so more fuel is needed", "less sulfur, so less SO₂ than petrol from crude oil", "a judgement, e.g. it reduces dependence on crude oil but its benefit depends on how it is produced"] }
  ]);

  add("chem-alkanes.4", [
    { q: "Ethane reacts with bromine in UV light. Write equations for the initiation step, the two propagation steps that form bromoethane, and a termination step that forms butane.", marks: 4, n: [1, 2, 3],
      ms: ["Br₂ → 2Br• (UV light)", "Br• + C₂H₆ → HBr + •C₂H₅", "•C₂H₅ + Br₂ → C₂H₅Br + Br•", "2•C₂H₅ → C₄H₁₀"] }
  ]);

  add("chem-alkanes.5", [
    { q: "Bromine is toxic and corrosive, and the reaction of bromine with hexane is done in sunlight. Give two hazards and a suitable precaution for each.", marks: 2, n: [1, 2],
      ms: ["bromine vapour is toxic: use a fume cupboard", "bromine is corrosive / hexane is flammable: wear gloves and eye protection / no naked flames"] }
  ]);

  add("chem-alkenes.0", [
    { q: "How many σ bonds and how many π bonds are in a molecule of buta-1,3-diene, CH₂=CH–CH=CH₂?", marks: 2, n: [0, 2],
      ms: ["9 σ bonds (6 C–H and 3 C–C)", "2 π bonds"], ans: "9 σ, 2 π" }
  ]);

  add("chem-alkenes.1", [
    { q: "Explain whether 1,2-dichloroethene (CHCl=CHCl) and 1,1-dichloroethene (CH₂=CCl₂) show E/Z isomerism.", marks: 3, n: [1, 2],
      ms: ["both have restricted rotation about the C=C", "1,2-dichloroethene has two different groups (H and Cl) on each carbon, so it has E and Z isomers", "1,1-dichloroethene has two identical groups (2 H) on one carbon, so it does not"] }
  ]);

  add("chem-alkenes.2", [
    { q: "Describe the mechanism for the reaction of but-2-ene with bromine. Describe each curly arrow and name the type of reaction.", marks: 5, n: [2, 5, 0],
      ms: ["the C=C induces a dipole in Br₂ (Brδ+ near the double bond)", "curly arrow from the C=C π bond to the Brδ+; curly arrow from the Br–Br bond to the Brδ−", "carbocation intermediate forms, with Br⁻", "curly arrow from a lone pair on Br⁻ to the positive carbon", "product 2,3-dibromobutane; electrophilic addition"] }
  ]);

  add("chem-alkenes.3", [
    { q: "Name the organic product when propene is shaken with acidified potassium manganate(VII), and state the colour change.", marks: 2, n: [2, 3],
      ms: ["propane-1,2-diol", "purple to colourless"] }
  ]);

  add("chem-alkenes.4", [
    { q: "Describe the repeat unit of poly(tetrafluoroethene), and explain why addition polymers cause problems in landfill.", marks: 3, n: [1, 3],
      ms: ["–CF₂–CF₂– with extension bonds, in brackets with n", "the chain has strong, non-polar C–C and C–F bonds", "so it is unreactive / not biodegradable and persists for a very long time"] }
  ]);

  /* ===================== Unit 2 ===================== */
  add("chem-energetics1.0", [
    { q: "Define standard enthalpy change of combustion and write the equation for the standard enthalpy change of combustion of propan-1-ol, C₃H₇OH(l).", marks: 4, n: [4],
      ms: ["enthalpy change when one mole of a substance is burned completely in oxygen", "under standard conditions (100 kPa, stated temperature), substances in standard states", "C₃H₇OH(l) + 4½O₂(g) → 3CO₂(g) + 4H₂O(l)", "correct state symbols"] }
  ]);

  add("chem-energetics1.1", [
    { q: "0.460 g of ethanol (Mr 46.0) was burned under a copper can holding 200 g of water. The temperature rose by 11.5 °C. Calculate ΔcH of ethanol, and the percentage of the data book value (−1367 kJ mol⁻¹) that this represents. (c = 4.18 J g⁻¹ K⁻¹)", marks: 5, n: [0, 1, 3, 4],
      ms: ["Q = 200 × 4.18 × 11.5 = 9614 J", "moles ethanol = 0.460 ÷ 46.0 = 0.0100 mol", "ΔcH = −9.614 ÷ 0.0100 = −961 kJ mol⁻¹", "negative sign because the reaction is exothermic", "961 ÷ 1367 × 100 = 70.3%; the rest is mostly heat lost to the surroundings"], ans: "−961 kJ mol⁻¹ (70.3%)",
      worked: ["Use the mass of water, not ethanol: Q = 200 × 4.18 × 11.5 = 9614 J = 9.614 kJ.", "Moles of ethanol burned = 0.460 ÷ 46.0 = 0.0100 mol.", "ΔcH = −9.614 ÷ 0.0100 = −961 kJ mol⁻¹ (negative, exothermic).", "961 ÷ 1367 × 100 = 70.3% of the data book value. Heat lost to the air and the can, and incomplete combustion, explain the gap."] },
    { q: "Zinc powder (an excess) was added to 50.0 cm³ of 0.200 mol dm⁻³ copper(II) sulfate. The temperature rise, found by extrapolating a temperature–time graph back to the time of mixing, was 10.2 °C. Calculate ΔrH for Zn + CuSO₄ → ZnSO₄ + Cu, and explain why the graph is extrapolated.", marks: 4, n: [0, 1, 2],
      ms: ["Q = 50.0 × 4.18 × 10.2 = 2132 J", "moles CuSO₄ = 0.200 × 0.0500 = 0.0100 mol (limiting)", "ΔrH = −2.132 ÷ 0.0100 = −213 kJ mol⁻¹", "extrapolating corrects for heat lost while the reaction was happening, giving the rise at the moment of mixing"], ans: "−213 kJ mol⁻¹",
      worked: ["Q = 50.0 × 4.18 × 10.2 = 2132 J (2.132 kJ).", "Zinc is in excess, so CuSO₄ is limiting: 0.200 × 50.0 ÷ 1000 = 0.0100 mol.", "ΔrH = −2.132 ÷ 0.0100 = −213 kJ mol⁻¹."] }
  ], [
    { q: "Worked example: 25.0 cm³ of 2.00 mol dm⁻³ HCl is mixed with 25.0 cm³ of 2.00 mol dm⁻³ NaOH. The temperature rises from 21.0 °C to 34.4 °C. Find ΔneutH.",
      steps: ["Mass of solution = 25.0 + 25.0 = 50.0 g (assume 1 cm³ = 1 g). ΔT = 34.4 − 21.0 = 13.4 K.", "Q = mcΔT = 50.0 × 4.18 × 13.4 = 2801 J = 2.801 kJ.", "Moles of water formed = moles of HCl = 2.00 × 25.0 ÷ 1000 = 0.0500 mol.", "ΔneutH = −2.801 ÷ 0.0500 = −56.0 kJ mol⁻¹.", "Exam tip: use the total volume of both solutions as the mass, and divide by moles of the limiting reactant."] }
  ]);

  add("chem-energetics1.2", [
    { q: "Use the standard enthalpy changes of combustion to calculate the standard enthalpy change of formation of ethanol: 2C(s) + 3H₂(g) + ½O₂(g) → C₂H₅OH(l). ΔcH: C(s) −394, H₂(g) −286, C₂H₅OH(l) −1367 kJ mol⁻¹.", marks: 3, n: [2, 3, 4],
      ms: ["ΔfH = ΣΔcH(reactants) − ΣΔcH(products)", "= [2(−394) + 3(−286)] − (−1367)", "= −279 kJ mol⁻¹"], ans: "−279 kJ mol⁻¹",
      worked: ["With combustion data, ΔrH = ΣΔcH(reactants) − ΣΔcH(products). O₂ has no enthalpy of combustion.", "Reactants: 2 × (−394) + 3 × (−286) = −788 − 858 = −1646 kJ mol⁻¹.", "ΔfH = −1646 − (−1367) = −279 kJ mol⁻¹."] },
    { q: "In core practical 2, ΔH for KHCO₃(s) + HCl(aq) → KCl(aq) + CO₂(g) + H₂O(l) was +30.0 kJ mol⁻¹ and ΔH for K₂CO₃(s) + 2HCl(aq) → 2KCl(aq) + CO₂(g) + H₂O(l) was −35.0 kJ mol⁻¹. Calculate ΔH for 2KHCO₃(s) → K₂CO₃(s) + CO₂(g) + H₂O(l), and explain why it cannot be measured directly.", marks: 4, n: [6, 3],
      ms: ["Hess cycle via KCl + CO₂ + H₂O: ΔH = 2ΔH1 − ΔH2", "= 2(+30.0) − (−35.0)", "= +95.0 kJ mol⁻¹", "the decomposition needs continuous strong heating, so its temperature change cannot be measured / it does not go to completion at room temperature"], ans: "+95.0 kJ mol⁻¹",
      worked: ["Both solids react with HCl to give the same products, so use them as the bottom of a Hess cycle.", "Route: 2KHCO₃ + 2HCl → products is 2 × (+30.0) = +60.0 kJ. K₂CO₃ + CO₂ + H₂O + 2HCl → the same products is −35.0 kJ.", "ΔH = 2ΔH1 − ΔH2 = 60.0 − (−35.0) = +95.0 kJ mol⁻¹."] }
  ], [
    { q: "Worked example: use ΔfH values (C₂H₄(g) +52, H₂O(l) −286, C₂H₅OH(l) −278 kJ mol⁻¹) to find ΔrH for C₂H₄(g) + H₂O(l) → C₂H₅OH(l).",
      steps: ["ΔrH = ΣΔfH(products) − ΣΔfH(reactants).", "Products: −278. Reactants: +52 + (−286) = −234.", "ΔrH = −278 − (−234) = −44 kJ mol⁻¹.", "Exam tip: write the formula first, show both sums, and remember ΔfH of an element is zero."] }
  ]);

  add("chem-energetics1.3", [
    { q: "Use mean bond enthalpies to calculate ΔcH of propane gas, C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(g). Explain why the data book value is different.", marks: 4, n: [0, 2, 3],
      table: { cap: "Mean bond enthalpies / kJ mol⁻¹", head: ["C–C", "C–H", "O=O", "C=O", "O–H"], rows: [["347", "413", "498", "805", "464"]] },
      ms: ["broken: 2(347) + 8(413) + 5(498) = 6488 kJ", "made: 6(805) + 8(464) = 8542 kJ", "ΔH = 6488 − 8542 = −2054 kJ mol⁻¹", "mean values are averages over many compounds / water in the data book value is liquid, not gas"], ans: "−2054 kJ mol⁻¹",
      worked: ["Bonds broken: 2 C–C = 694; 8 C–H = 3304; 5 O=O = 2490. Total 6488 kJ.", "Bonds made: 6 C=O (two in each CO₂) = 4830; 8 O–H = 3712. Total 8542 kJ.", "ΔH = broken − made = 6488 − 8542 = −2054 kJ mol⁻¹."] }
  ]);

  add("chem-imf.0", [
    { q: "Name all the types of intermolecular force between molecules of (a) methane, (b) chloromethane and (c) methanol.", marks: 3, n: [0, 1, 2],
      ms: ["(a) London forces only", "(b) London forces and permanent dipole-dipole forces", "(c) London forces, permanent dipole-dipole forces and hydrogen bonds"] }
  ]);

  add("chem-imf.1", [
    { q: "Explain the differences in the boiling points of these three compounds, which have similar relative molecular masses.", marks: 6, levels: true, n: [0, 1, 3],
      table: { cap: "Boiling points", head: ["Compound", "Propane, CH₃CH₂CH₃", "Ethanal, CH₃CHO", "Ethanol, CH₃CH₂OH"], rows: [["Mr", "44", "44", "46"], ["Boiling point / °C", "−42", "20", "78"]] },
      ms: ["boiling overcomes intermolecular forces, not covalent bonds", "all three have similar numbers of electrons, so similar London forces", "propane is non-polar: London forces only, so lowest boiling point", "ethanal has a polar C=O bond, so permanent dipole-dipole forces as well", "ethanol has an O–H bond, so hydrogen bonds between molecules", "hydrogen bonds are the strongest intermolecular force, so ethanol has the highest boiling point"] }
  ]);

  add("chem-groups.0", [
    { q: "Write the half-equation for acidified dichromate(VI) ions, Cr₂O₇²⁻, being reduced to Cr³⁺, then combine it with Fe²⁺ → Fe³⁺ + e⁻ to give the overall ionic equation.", marks: 3, n: [3, 4],
      ms: ["Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O", "iron half-equation × 6", "Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 7H₂O + 6Fe³⁺"] }
  ]);

  add("chem-groups.1", [
    { q: "0.200 g of a Group 2 metal M reacted completely with water, giving 120 cm³ of hydrogen at room temperature and pressure. Identify M. (Molar volume 24.0 dm³ mol⁻¹)", marks: 3, n: [1],
      ms: ["M + 2H₂O → M(OH)₂ + H₂: moles H₂ = 0.120 ÷ 24.0 = 0.00500 mol", "moles M = 0.00500, so Ar = 0.200 ÷ 0.00500 = 40.0", "M is calcium"], ans: "calcium (Ar 40)" },
    { q: "Describe and explain the trends in the reactions of the Group 2 metals magnesium to barium with water, and in the solubility of their hydroxides and sulfates. Include equations.", marks: 6, levels: true, n: [0, 1, 3, 4],
      ms: ["reactivity with water increases down the group", "atomic radius and shielding increase, so the outer electrons are lost more easily (ionisation energy falls)", "Mg reacts very slowly with cold water but burns in steam: Mg + H₂O → MgO + H₂", "Ca to Ba react with cold water: Ca + 2H₂O → Ca(OH)₂ + H₂, increasingly vigorously", "hydroxides become more soluble down the group, so solutions are more alkaline", "sulfates become less soluble: BaSO₄ is insoluble, used in the sulfate test and in barium meals"] }
  ]);

  add("chem-groups.2", [
    { q: "2.00 g of magnesium nitrate, Mg(NO₃)₂, was heated until it fully decomposed: 2Mg(NO₃)₂ → 2MgO + 4NO₂ + O₂. Calculate the mass of MgO formed. (Ar: Mg 24.3, N 14.0, O 16.0)", marks: 3, n: [0],
      ms: ["Mr Mg(NO₃)₂ = 148.3; moles = 2.00 ÷ 148.3 = 0.0135 mol", "moles MgO = 0.0135 (1 : 1)", "mass = 0.0135 × 40.3 = 0.543 g"], ans: "0.543 g",
      worked: ["Mr Mg(NO₃)₂ = 24.3 + 2 × (14.0 + 3 × 16.0) = 148.3.", "Moles = 2.00 ÷ 148.3 = 0.01349 mol. 2 Mg(NO₃)₂ : 2 MgO, so 0.01349 mol MgO.", "Mass of MgO = 0.01349 × 40.3 = 0.543 g."] }
  ]);

  add("chem-groups.3", [
    { q: "Chlorine reacts with hot concentrated sodium hydroxide: 3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O. Use oxidation numbers to explain why this is disproportionation.", marks: 3, n: [3, 4],
      ms: ["chlorine starts at 0 in Cl₂", "it is reduced to −1 in NaCl", "and oxidised to +5 in NaClO₃: the same element is both oxidised and reduced"] },
    { q: "Predict, with a reason, two properties of astatine, the element below iodine in Group 7.", marks: 2, n: [5, 1],
      ms: ["black solid / higher melting point than iodine, because it has more electrons and stronger London forces", "weakest oxidising agent of the group / will not displace iodine / AgAt insoluble in concentrated ammonia"] }
  ]);

  add("chem-groups.4", [
    { q: "Concentrated sulfuric acid is added to solid sodium bromide. Write equations for the two reactions that happen, and give the change in oxidation number of sulfur.", marks: 4, n: [1],
      ms: ["NaBr + H₂SO₄ → NaHSO₄ + HBr", "2HBr + H₂SO₄ → Br₂ + SO₂ + 2H₂O", "sulfur goes from +6 in H₂SO₄ to +4 in SO₂", "observations: steamy fumes (HBr) and orange-brown fumes (Br₂)"] }
  ]);

  add("chem-groups.5", [
    { q: "1.325 g of anhydrous sodium carbonate (Mr 106.0) was made up to 250.0 cm³ of solution. 25.0 cm³ of this needed a mean titre of 22.75 cm³ of hydrochloric acid, using methyl orange. Calculate the concentration of the acid. Na₂CO₃ + 2HCl → 2NaCl + CO₂ + H₂O", marks: 4, n: [0, 1],
      ms: ["moles Na₂CO₃ in 250 cm³ = 1.325 ÷ 106.0 = 0.0125 mol", "in 25.0 cm³: 1.25 × 10⁻³ mol", "moles HCl = 2 × 1.25 × 10⁻³ = 2.50 × 10⁻³ mol", "concentration = 2.50 × 10⁻³ ÷ 0.02275 = 0.110 mol dm⁻³"], ans: "0.110 mol dm⁻³",
      worked: ["Moles of Na₂CO₃ = 1.325 ÷ 106.0 = 0.0125 mol in 250.0 cm³.", "A 25.0 cm³ portion holds one tenth: 1.25 × 10⁻³ mol.", "The ratio is 1 Na₂CO₃ : 2 HCl, so HCl = 2.50 × 10⁻³ mol.", "[HCl] = 2.50 × 10⁻³ ÷ (22.75 ÷ 1000) = 0.110 mol dm⁻³."] },
    { q: "For the titration above, the uncertainties were: balance ±0.005 g for each of two readings, volumetric flask ±0.2 cm³, pipette ±0.06 cm³ and burette ±0.05 cm³ for each reading. Calculate the total percentage uncertainty in the concentration of the acid.", marks: 3, n: [3],
      ms: ["mass: 0.010 ÷ 1.325 × 100 = 0.75%; flask 0.2 ÷ 250.0 × 100 = 0.08%", "pipette 0.06 ÷ 25.0 × 100 = 0.24%; titre 0.10 ÷ 22.75 × 100 = 0.44%", "total = 0.75 + 0.08 + 0.24 + 0.44 = 1.5%"], ans: "1.5%" }
  ]);

  add("chem-kin-eq1.0", [
    { q: "Use the Maxwell-Boltzmann distribution to explain how increasing the temperature and adding a catalyst each increase the rate of a reaction.", marks: 6, levels: true, n: [0, 1, 2, 3],
      ms: ["particles must collide with energy at least equal to the activation energy", "at a higher temperature the curve flattens and the peak moves to higher energy, with the same area", "many more molecules have energy ≥ Ea, so more successful collisions per second", "collision frequency also rises slightly, but this is the smaller effect", "a catalyst provides an alternative route with a lower activation energy; the curve is unchanged", "Ea moves to the left, so a larger proportion of molecules have energy ≥ Ea"] }
  ]);

  add("chem-kin-eq1.1", [
    { q: "Marble chips reacted with 1.0 mol dm⁻³ hydrochloric acid. Use the data to calculate the mean rate over the first 30 s and over 60 to 90 s, and explain why the rate falls.", marks: 4, n: [0, 6],
      table: { cap: "Volume of CO₂ collected", head: ["Time / s", "0", "30", "60", "90", "120"], rows: [["Volume / cm³", "0", "48", "78", "96", "106"]] },
      ms: ["0–30 s: 48 ÷ 30 = 1.6 cm³ s⁻¹", "60–90 s: (96 − 78) ÷ 30 = 0.60 cm³ s⁻¹", "acid concentration falls as it is used up", "so fewer collisions per second / fewer successful collisions"], ans: "1.6 and 0.60 cm³ s⁻¹" }
  ]);

  add("chem-kin-eq1.2", [
    { q: "[Co(H₂O)₆]²⁺(aq, pink) + 4Cl⁻(aq) ⇌ [CoCl₄]²⁻(aq, blue) + 6H₂O(l). The forward reaction is endothermic. Predict and explain the colour change when the mixture is (a) heated and (b) diluted with water.", marks: 4, n: [1, 4, 2],
      ms: ["(a) turns more blue", "equilibrium moves in the endothermic (forward) direction to oppose the temperature rise", "(b) turns more pink", "adding water moves the equilibrium to the left to remove the added water / [Cl⁻] falls"] }
  ]);

  add("chem-kin-eq1.3", [
    { q: "Ethanol is made by C₂H₄(g) + H₂O(g) ⇌ C₂H₅OH(g), ΔH = −45 kJ mol⁻¹, at about 300 °C and 60 atm with a phosphoric acid catalyst. Explain why these conditions are chosen.", marks: 6, levels: true, n: [0, 1, 2],
      ms: ["exothermic, so a lower temperature would give a higher equilibrium yield", "but the rate would be too slow; 300 °C is a compromise between rate and yield", "fewer moles of gas on the right (1 vs 2), so high pressure increases yield and rate", "but very high pressure is expensive to build and run, and dangerous; ethene may polymerise", "the catalyst increases rate (does not affect yield) so a lower temperature can be used", "unreacted ethene is recycled, so overall conversion is high (about 95%) though each pass converts only about 5%"] }
  ]);

  add("chem-halo-alc.0", [
    { q: "Describe the SN2 mechanism for the reaction of bromoethane with hydroxide ions, describing each curly arrow.", marks: 4, n: [1, 5],
      ms: ["C–Br bond is polar, with Cδ+", "curly arrow from a lone pair on OH⁻ to the δ+ carbon", "curly arrow from the C–Br bond to Br, forming Br⁻ (transition state with partial bonds)", "product ethanol, CH₃CH₂OH"] },
    { q: "Describe how you would compare the rates of hydrolysis of 1-chlorobutane, 1-bromobutane and 1-iodobutane, and explain the results you would expect.", marks: 6, levels: true, n: [4, 6],
      ms: ["equal volumes (e.g. 2 drops) of each halogenoalkane in separate tubes with the same volume of ethanol", "add the same volume of aqueous silver nitrate, all warmed to the same temperature in a water bath (e.g. 50 °C)", "time how long until a precipitate appears", "AgI yellow first, then AgBr cream, then AgCl white (slowest)", "rate order: iodo > bromo > chloro", "because the C–I bond is the weakest (lowest bond enthalpy), not because of polarity"] }
  ]);

  add("chem-halo-alc.1", [
    { q: "Butan-2-ol is heated with concentrated phosphoric acid. Name the three alkenes that can form, and explain why there are three.", marks: 3, n: [4],
      ms: ["but-1-ene", "E-but-2-ene and Z-but-2-ene", "water can be eliminated in two directions, and but-2-ene has E/Z isomers"] },
    { q: "In core practical 6, 7.40 g of 2-methylpropan-2-ol (Mr 74.0) gave 6.48 g of 2-chloro-2-methylpropane (Mr 92.5). Calculate the percentage yield and give one reason why it is less than 100%.", marks: 3, n: [6],
      ms: ["moles = 7.40 ÷ 74.0 = 0.100 mol, so maximum mass = 9.25 g", "yield = 6.48 ÷ 9.25 × 100 = 70.1%", "loss during separation / washing / distillation, or incomplete reaction"], ans: "70.1%",
      worked: ["Moles of alcohol = 7.40 ÷ 74.0 = 0.100 mol. The reaction is 1 : 1.", "Maximum mass of product = 0.100 × 92.5 = 9.25 g.", "Yield = 6.48 ÷ 9.25 × 100 = 70.1%."] }
  ]);

  add("chem-halo-alc.2", [
    { q: "The mass spectrum of butanone, CH₃COCH₂CH₃, has peaks at m/z 72, 57, 43 and 29. Identify the species responsible for each peak and write an equation for the formation of the ion at 43.", marks: 4, n: [0, 2, 4],
      ms: ["72: molecular ion [CH₃COCH₂CH₃]⁺", "57: C₂H₅CO⁺ and 43: CH₃CO⁺", "29: C₂H₅⁺", "[CH₃COCH₂CH₃]⁺ → CH₃CO⁺ + •CH₂CH₃"] }
  ]);

  add("chem-halo-alc.3", [
    { q: "Compound Y has a molecular ion peak at m/z = 74. Its IR spectrum has a very broad absorption at 2500–3300 cm⁻¹ and a strong absorption at 1715 cm⁻¹. It contains C, H and O only. Identify Y, explaining each piece of evidence.", marks: 4, n: [1],
      ms: ["very broad 2500–3300 cm⁻¹: O–H of a carboxylic acid", "1715 cm⁻¹: C=O", "so a carboxylic acid; Mr 74", "Y is propanoic acid, CH₃CH₂COOH"] }
  ]);

  /* ===================== Unit 3 practical skills ===================== */
  add("chem-p1.0", [
    { q: "You will measure the molar volume of hydrogen by reacting magnesium ribbon with excess hydrochloric acid, collecting the gas in a 100 cm³ gas syringe. Calculate a suitable mass of magnesium to give about 80 cm³ of gas, and give two ways to make the result more accurate. (Ar Mg 24.3; assume 24.0 dm³ mol⁻¹)", marks: 4, n: [1, 2],
      ms: ["moles H₂ = 80 ÷ 24 000 = 3.33 × 10⁻³ mol = moles Mg", "mass = 3.33 × 10⁻³ × 24.3 = 0.081 g", "clean the magnesium with emery paper to remove the oxide layer", "keep the acid in a separate tube inside the sealed flask and tip it in after the bung is in, so no gas escapes"], ans: "about 0.081 g" }
  ]);

  add("chem-p1.1", [
    { q: "A white solid gives a lilac flame. Its solution gives a cream precipitate with dilute nitric acid and silver nitrate; the precipitate dissolves in concentrated but not dilute ammonia. Identify the solid and write an ionic equation for the precipitate.", marks: 3, n: [0, 2],
      ms: ["lilac flame: K⁺", "cream precipitate soluble in concentrated ammonia: Br⁻, so potassium bromide (KBr)", "Ag⁺(aq) + Br⁻(aq) → AgBr(s)"] }
  ]);

  add("chem-p1.2", [
    { q: "State and explain the effect on the titre of each error: (a) an air bubble in the burette tip that disappears during the titration, (b) the pipette was rinsed with water but not with the solution.", marks: 4, n: [0, 2],
      ms: ["(a) titre too large", "part of the reading is the volume of the bubble, not solution delivered", "(b) titre too small", "the water dilutes the solution in the pipette, so fewer moles are put in the flask"] }
  ]);

  add("chem-p1.3", [
    { q: "In a calorimetry experiment, 50.0 cm³ of solution was measured with a measuring cylinder (±0.5 cm³) and the temperature rose by 6.5 °C, measured with a thermometer (±0.1 °C per reading). Calculate the total percentage uncertainty in Q and suggest the best improvement.", marks: 3, n: [0, 2, 3],
      ms: ["volume: 0.5 ÷ 50.0 × 100 = 1.0%", "temperature change: 0.2 ÷ 6.5 × 100 = 3.1%; total = 4.1%", "temperature is the largest: use more concentrated solutions for a bigger temperature rise, or a more precise thermometer"], ans: "4.1%" }
  ]);

  add("chem-p1.4", [
    { q: "A student found ΔneutH = −51.0 kJ mol⁻¹; the data book value is −57.1 kJ mol⁻¹. The total measurement uncertainty was 4.0%. Calculate the percentage error and decide whether the difference can be explained by measurement uncertainty. Suggest the main source of error.", marks: 3, n: [0, 1],
      ms: ["percentage error = (57.1 − 51.0) ÷ 57.1 × 100 = 10.7%", "10.7% is larger than 4.0%, so the difference is not explained by measurement uncertainty alone: there is a systematic error", "heat lost to the surroundings (use a lid, insulate, extrapolate)"], ans: "10.7%" }
  ]);

  /* Worked examples for the most-examined Unit 1 skill */
  add("chem-amounts.0", [], [
    { q: "Worked example: how many oxygen atoms are in 0.88 g of carbon dioxide (Mr 44.0)?",
      steps: ["Moles of CO₂ = 0.88 ÷ 44.0 = 0.020 mol.", "Each CO₂ has 2 O atoms: 2 × 0.020 = 0.040 mol of O atoms.", "Number of atoms = 0.040 × 6.02 × 10²³ = 2.4 × 10²².", "Exam tip: read whether the question asks for molecules, atoms or ions, and multiply by the number in one formula."] }
  ]);
})();

/* Units 4 and 5, and the Unit 6 practical skills (same rules as above) */
(function () {
  const add = (id, qs, examples) => {
    const L = LESSONS[id];
    if (!L) throw new Error("exam-chemistry: no lesson " + id);
    L.questions.push(...qs);
    if (examples) L.examples = (L.examples || []).concat(examples);
  };

  /* ===================== Unit 4 ===================== */
  add("chem-kinetics2.0", [
    { q: "For 2NO(g) + 2H₂(g) → N₂(g) + 2H₂O(g), rate = k[NO]²[H₂]. The rate is 4.5 × 10⁻³ mol dm⁻³ s⁻¹ when [NO] = 0.030 mol dm⁻³ and [H₂] = 0.010 mol dm⁻³. Calculate k with its units, and state the overall order.", marks: 3, n: [0, 3],
      ms: ["k = 4.5 × 10⁻³ ÷ (0.030² × 0.010)", "k = 500 dm⁶ mol⁻² s⁻¹", "third order overall"], ans: "500 dm⁶ mol⁻² s⁻¹",
      worked: ["k = rate ÷ ([NO]²[H₂]) = 4.5 × 10⁻³ ÷ (9.0 × 10⁻⁴ × 0.010) = 4.5 × 10⁻³ ÷ 9.0 × 10⁻⁶ = 500.", "Units: (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)³ = mol⁻² dm⁶ s⁻¹, written dm⁶ mol⁻² s⁻¹.", "Overall order = 2 + 1 = 3."] }
  ]);

  add("chem-kinetics2.1", [
    { q: "Use the initial rates data to find the order with respect to A and to B. Write the rate equation and calculate k with units.", marks: 5, n: [0],
      table: { cap: "Initial rates for A + B → products", head: ["Experiment", "[A] / mol dm⁻³", "[B] / mol dm⁻³", "Initial rate / mol dm⁻³ s⁻¹"], rows: [["1", "0.10", "0.10", "2.0 × 10⁻⁴"], ["2", "0.20", "0.10", "8.0 × 10⁻⁴"], ["3", "0.10", "0.30", "6.0 × 10⁻⁴"]] },
      ms: ["1 → 2: [A] doubles, rate × 4, so second order in A", "1 → 3: [B] × 3, rate × 3, so first order in B", "rate = k[A]²[B]", "k = 2.0 × 10⁻⁴ ÷ (0.10² × 0.10) = 0.20", "units dm⁶ mol⁻² s⁻¹"], ans: "rate = k[A]²[B]; k = 0.20 dm⁶ mol⁻² s⁻¹",
      worked: ["Compare experiments where only one concentration changes.", "1 and 2: [A] × 2 (B constant), rate × 4 = 2², so second order in A.", "1 and 3: [B] × 3 (A constant), rate × 3, so first order in B.", "rate = k[A]²[B], so k = 2.0 × 10⁻⁴ ÷ (0.010 × 0.10) = 0.20 dm⁶ mol⁻² s⁻¹."] },
    { q: "In a reaction, [X] fell from 0.80 to 0.40 mol dm⁻³ in 120 s, and from 0.40 to 0.20 mol dm⁻³ in a further 120 s. Deduce the order with respect to X and calculate k.", marks: 3, n: [2, 3],
      ms: ["the half-life is constant (120 s)", "so the reaction is first order in X", "k = 0.693 ÷ 120 = 5.78 × 10⁻³ s⁻¹"], ans: "first order; k = 5.78 × 10⁻³ s⁻¹" }
  ], [
    { q: "Worked example: deducing an order from a clock reaction. When [I⁻] is doubled, the time for the blue-black colour falls from 64 s to 32 s. When [S₂O₈²⁻] is halved, the time rises from 64 s to 128 s. Find the orders.",
      steps: ["Initial rate ∝ 1 ÷ time.", "Doubling [I⁻] halves the time, so the rate doubles: first order in I⁻.", "Halving [S₂O₈²⁻] doubles the time, so the rate halves: first order in S₂O₈²⁻.", "rate = k[I⁻][S₂O₈²⁻], second order overall.", "Exam tip: always state which experiments you compared and what stayed constant."] }
  ]);

  add("chem-kinetics2.2", [
    { q: "For 2NO₂(g) + F₂(g) → 2NO₂F(g), rate = k[NO₂][F₂]. Suggest a two-step mechanism and identify the rate-determining step.", marks: 3, n: [1, 2],
      ms: ["slow step: NO₂ + F₂ → NO₂F + F", "fast step: NO₂ + F → NO₂F", "the slow step is rate-determining and contains one NO₂ and one F₂, matching the rate equation; the steps add up to the overall equation"] },
    { q: "1-bromobutane and 2-bromo-2-methylpropane are each hydrolysed by aqueous hydroxide ions. Explain, with reference to their rate equations and mechanisms, why the two reactions differ.", marks: 6, levels: true, n: [3, 1],
      ms: ["1-bromobutane (primary): rate = k[RBr][OH⁻], second order", "SN2: one step; OH⁻ attacks the δ+ carbon as the C–Br bond breaks, through a transition state", "2-bromo-2-methylpropane (tertiary): rate = k[RBr], first order", "SN1: slow step, the C–Br bond breaks heterolytically to give a tertiary carbocation and Br⁻; fast step, OH⁻ attacks the carbocation", "tertiary carbocation is stabilised by three alkyl groups (positive inductive effect)", "tertiary carbon is crowded (steric hindrance), so OH⁻ cannot easily attack it directly"] }
  ]);

  add("chem-kinetics2.3", [
    { q: "The rate constant of a reaction was measured at four temperatures. Plot or use ln k against 1/T to find the activation energy. (R = 8.31 J mol⁻¹ K⁻¹)", marks: 4, n: [1, 2],
      table: { cap: "Rate constant at different temperatures", head: ["T / K", "298", "308", "318", "328"], rows: [["(1/T) / 10⁻³ K⁻¹", "3.356", "3.247", "3.145", "3.049"], ["ln k", "−6.73", "−6.00", "−5.33", "−4.69"]] },
      ms: ["gradient = (−4.69 − (−6.73)) ÷ ((3.049 − 3.356) × 10⁻³)", "gradient = −6.6 × 10³ K (accept −6500 to −6800)", "Ea = −gradient × R = 6650 × 8.31", "Ea = 55 kJ mol⁻¹ (accept 54 to 57)"], ans: "about 55 kJ mol⁻¹",
      worked: ["Gradient = Δ(ln k) ÷ Δ(1/T) = (−4.69 + 6.73) ÷ ((3.049 − 3.356) × 10⁻³) = 2.04 ÷ (−3.07 × 10⁻⁴) = −6650 K.", "The Arrhenius plot has gradient −Ea/R, so Ea = 6650 × 8.31 = 55 300 J mol⁻¹.", "Ea ≈ 55 kJ mol⁻¹. On a real graph, use a best-fit line and a large triangle."] }
  ], [
    { q: "Worked example: a clock reaction takes 80 s at 293 K and 40 s at 303 K. Estimate Ea.",
      steps: ["Rate ∝ 1/t, so use ln(1/t) in place of ln k: ln(1/80) = −4.382 and ln(1/40) = −3.689.", "1/T: 1/293 = 3.413 × 10⁻³ and 1/303 = 3.300 × 10⁻³ K⁻¹.", "Gradient = (−3.689 + 4.382) ÷ (3.300 − 3.413) × 10⁻³ = 0.693 ÷ (−1.13 × 10⁻⁴) = −6.1 × 10³ K.", "Ea = 6.1 × 10³ × 8.31 = 5.1 × 10⁴ J mol⁻¹, about 51 kJ mol⁻¹.", "Exam tip: two points give only an estimate; the exam usually wants a best-fit line through several points."] }
  ]);

  add("chem-entropy.0", [
    { q: "For 2NaHCO₃(s) → Na₂CO₃(s) + CO₂(g) + H₂O(g), ΔH = +129 kJ mol⁻¹. Calculate ΔSsystem, ΔSsurroundings and ΔStotal at 298 K, decide whether the reaction is feasible, and find the minimum temperature at which it becomes feasible.", marks: 6, n: [2, 3, 4, 9],
      table: { cap: "Standard molar entropies / J K⁻¹ mol⁻¹", head: ["NaHCO₃(s)", "Na₂CO₃(s)", "CO₂(g)", "H₂O(g)"], rows: [["102", "135", "214", "189"]] },
      ms: ["ΔSsystem = (135 + 214 + 189) − 2(102) = +334 J K⁻¹ mol⁻¹", "ΔSsurroundings = −129 000 ÷ 298 = −433 J K⁻¹ mol⁻¹", "ΔStotal = 334 − 433 = −99 J K⁻¹ mol⁻¹", "negative, so not feasible at 298 K", "feasible when ΔStotal ≥ 0: T = ΔH ÷ ΔSsystem = 129 000 ÷ 334", "T = 386 K"], ans: "ΔStotal = −99 J K⁻¹ mol⁻¹; feasible above 386 K",
      worked: ["ΔSsystem = ΣS(products) − ΣS(reactants) = (135 + 214 + 189) − 2 × 102 = 538 − 204 = +334 J K⁻¹ mol⁻¹. It is positive because two gases form from a solid.", "ΔSsurroundings = −ΔH ÷ T = −129 000 ÷ 298 = −433 J K⁻¹ mol⁻¹ (convert kJ to J).", "ΔStotal = 334 + (−433) = −99 J K⁻¹ mol⁻¹, so not feasible at 298 K.", "At the threshold ΔStotal = 0, so ΔSsystem = ΔH ÷ T and T = 129 000 ÷ 334 = 386 K."] }
  ]);

  add("chem-entropy.1", [
    { q: "For the decomposition of sodium hydrogencarbonate, ΔH = +129 kJ mol⁻¹ and ΔSsystem = +334 J K⁻¹ mol⁻¹. Calculate ΔG at 298 K and explain what it shows.", marks: 2, n: [0, 1],
      ms: ["ΔG = 129 − 298 × 0.334 = +29.5 kJ mol⁻¹", "positive, so not feasible at 298 K"], ans: "+29.5 kJ mol⁻¹" }
  ]);

  add("chem-entropy.2", [
    { q: "Use the data to calculate the lattice energy of magnesium chloride, MgCl₂.", marks: 4, n: [3, 1, 2],
      table: { cap: "Enthalpy changes / kJ mol⁻¹", head: ["Change", "Value"], rows: [["ΔfH MgCl₂(s)", "−641"], ["ΔatH Mg(s)", "+148"], ["1st IE Mg", "+738"], ["2nd IE Mg", "+1451"], ["ΔatH Cl (per mole of Cl atoms)", "+122"], ["1st electron affinity Cl", "−349"]] },
      ms: ["ΔfH = ΔatH(Mg) + IE1 + IE2 + 2ΔatH(Cl) + 2EA(Cl) + LE", "sum of steps = 148 + 738 + 1451 + 2(122) + 2(−349) = +1883", "LE = −641 − 1883", "= −2524 kJ mol⁻¹"], ans: "−2524 kJ mol⁻¹",
      worked: ["Born-Haber: ΔfH = (atomise Mg) + (IE1 + IE2) + 2 × (atomise Cl) + 2 × EA + LE.", "Two Cl atoms and two Cl⁻ ions are needed, so double those steps: 148 + 738 + 1451 + 244 − 698 = +1883 kJ mol⁻¹.", "LE = ΔfH − 1883 = −641 − 1883 = −2524 kJ mol⁻¹."] }
  ], [
    { q: "Worked example: why does MgCl₂ form rather than MgCl or MgCl₃?",
      steps: ["MgCl₂ needs the second ionisation energy of Mg (+1451), but Mg²⁺ is small and doubly charged, so its lattice energy is far more exothermic than MgCl's. The extra lattice energy outweighs IE2, so ΔfH(MgCl₂) is much more negative.", "MgCl₃ would need a third ionisation energy from an inner shell (about +7700 kJ mol⁻¹), which no extra lattice energy can repay, so ΔfH would be strongly positive.", "Exam tip: compare the energy put in (ionisation) with the energy given out (lattice energy) when explaining which compound forms."] }
  ]);

  add("chem-entropy.3", [
    { q: "Calculate the enthalpy change of solution of MgCl₂. Lattice energy −2524; ΔhydH Mg²⁺ −1920; ΔhydH Cl⁻ −364 kJ mol⁻¹.", marks: 3, n: [5, 4],
      ms: ["ΔsolH = −LE + ΔhydH(Mg²⁺) + 2ΔhydH(Cl⁻)", "= +2524 − 1920 − 2(364)", "= −124 kJ mol⁻¹"], ans: "−124 kJ mol⁻¹" },
    { q: "Explain how the sizes and charges of ions affect lattice energy and hydration enthalpy, and use these ideas with entropy to explain why the solubility of an ionic compound in water is hard to predict from lattice energy alone.", marks: 6, levels: true, n: [3, 6, 1],
      ms: ["smaller ions and higher charges give greater charge density", "so lattice energy is more exothermic (stronger attraction between ions in the lattice)", "and hydration enthalpy is more exothermic (stronger attraction between ions and polar water molecules)", "ΔsolH = −LE + ΣΔhydH is a small difference between two large numbers, so it can be positive or negative", "solubility depends on ΔStotal, which includes ΔSsystem (ions dispersing increases entropy; ordering water around small, highly charged ions decreases it)", "so a compound with an endothermic ΔsolH can still dissolve if ΔSsystem is positive enough"] }
  ]);

  add("chem-equilibria.0", [
    { q: "1.00 mol of ethanoic acid and 1.00 mol of ethanol were mixed and left to reach equilibrium. 0.67 mol of ethyl ethanoate was present at equilibrium. Calculate Kc for CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.", marks: 4, n: [0, 3, 2],
      ms: ["at equilibrium: ester 0.67 and water 0.67 mol", "acid 0.33 and alcohol 0.33 mol", "Kc = (0.67 × 0.67) ÷ (0.33 × 0.33); volumes cancel", "Kc = 4.1 (no units)"], ans: "Kc = 4.1",
      worked: ["ICE: start acid 1.00, alcohol 1.00, ester 0, water 0. Change −0.67, −0.67, +0.67, +0.67.", "Equilibrium: acid 0.33, alcohol 0.33, ester 0.67, water 0.67 mol.", "Concentrations are each ÷ V, and V cancels because there are 2 moles on each side.", "Kc = 0.67² ÷ 0.33² = 4.1, with no units."] },
    { q: "1.00 mol of N₂O₄ was heated in a sealed container. At equilibrium 20% had dissociated (N₂O₄ ⇌ 2NO₂) and the total pressure was 150 kPa. Calculate Kp with units.", marks: 5, n: [4, 5],
      ms: ["equilibrium moles: N₂O₄ 0.80, NO₂ 0.40, total 1.20", "mole fractions: N₂O₄ 0.667, NO₂ 0.333", "partial pressures: N₂O₄ 100 kPa, NO₂ 50 kPa", "Kp = 50² ÷ 100", "Kp = 25 kPa"], ans: "25 kPa",
      worked: ["20% of 1.00 mol dissociates: 0.20 mol N₂O₄ used, making 0.40 mol NO₂. N₂O₄ left = 0.80 mol. Total = 1.20 mol.", "Mole fractions: N₂O₄ 0.80 ÷ 1.20 = 0.667; NO₂ 0.40 ÷ 1.20 = 0.333.", "Partial pressures: N₂O₄ 0.667 × 150 = 100 kPa; NO₂ 0.333 × 150 = 50 kPa.", "Kp = p(NO₂)² ÷ p(N₂O₄) = 2500 ÷ 100 = 25 kPa (units kPa² ÷ kPa = kPa)."] }
  ], [
    { q: "Worked example: 0.200 mol of PCl₅ is heated in a 2.00 dm³ flask. At equilibrium 0.050 mol of Cl₂ has formed: PCl₅ ⇌ PCl₃ + Cl₂. Find Kc.",
      steps: ["ICE: PCl₅ 0.200 − 0.050 = 0.150 mol; PCl₃ 0.050 mol; Cl₂ 0.050 mol.", "Concentrations (÷ 2.00 dm³): PCl₅ 0.0750, PCl₃ 0.0250, Cl₂ 0.0250 mol dm⁻³.", "Kc = [PCl₃][Cl₂] ÷ [PCl₅] = 0.0250 × 0.0250 ÷ 0.0750 = 8.33 × 10⁻³ mol dm⁻³.", "Exam tip: here the volume does not cancel (2 moles on the right, 1 on the left), so you must divide by it."] }
  ]);

  add("chem-equilibria.1", [
    { q: "For the esterification CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O, Kc = 4.1 at 298 K. Calculate ΔStotal, and state the effect on Kc of adding more ethanol.", marks: 3, n: [5],
      ms: ["ΔStotal = R ln K = 8.31 × ln 4.1", "= +11.7 J K⁻¹ mol⁻¹ (accept 11.7 to 11.8)", "Kc does not change; only temperature changes K (the position moves right)"], ans: "about +11.7 J K⁻¹ mol⁻¹" }
  ]);

  add("chem-acids.0", [
    { q: "In concentrated acids, H₂SO₄ + HNO₃ ⇌ HSO₄⁻ + H₂NO₃⁺. Identify the two conjugate acid-base pairs.", marks: 2, n: [0, 1],
      ms: ["H₂SO₄ (acid) and HSO₄⁻ (conjugate base)", "HNO₃ (base here) and H₂NO₃⁺ (conjugate acid)"] }
  ]);

  add("chem-acids.1", [
    { q: "25.0 cm³ of 0.100 mol dm⁻³ HCl is mixed with 30.0 cm³ of 0.100 mol dm⁻³ NaOH. Calculate the pH of the mixture. (Kw = 1.00 × 10⁻¹⁴ mol² dm⁻⁶)", marks: 4, n: [2, 1],
      ms: ["moles HCl = 2.50 × 10⁻³; moles NaOH = 3.00 × 10⁻³", "excess OH⁻ = 5.0 × 10⁻⁴ mol in 55.0 cm³", "[OH⁻] = 5.0 × 10⁻⁴ ÷ 0.0550 = 9.09 × 10⁻³; [H⁺] = 1.00 × 10⁻¹⁴ ÷ 9.09 × 10⁻³ = 1.10 × 10⁻¹²", "pH = 11.96"], ans: "pH 11.96",
      worked: ["Moles: HCl = 0.100 × 0.0250 = 2.50 × 10⁻³; NaOH = 0.100 × 0.0300 = 3.00 × 10⁻³.", "They react 1 : 1, leaving 5.0 × 10⁻⁴ mol OH⁻ in a total volume of 55.0 cm³.", "[OH⁻] = 5.0 × 10⁻⁴ ÷ 0.0550 = 9.09 × 10⁻³ mol dm⁻³.", "[H⁺] = Kw ÷ [OH⁻] = 1.10 × 10⁻¹² mol dm⁻³, so pH = 11.96."] },
    { q: "A 0.050 mol dm⁻³ solution of methanoic acid has a pH of 2.53. Calculate Ka and pKa.", marks: 3, n: [3, 4],
      ms: ["[H⁺] = 10⁻²·⁵³ = 2.95 × 10⁻³ mol dm⁻³", "Ka = (2.95 × 10⁻³)² ÷ 0.050 = 1.74 × 10⁻⁴ mol dm⁻³", "pKa = 3.76"], ans: "Ka = 1.74 × 10⁻⁴ mol dm⁻³; pKa 3.76" }
  ], [
    { q: "Worked example: find the pH of 0.0200 mol dm⁻³ barium hydroxide, Ba(OH)₂.",
      steps: ["Ba(OH)₂ is a strong base and gives two OH⁻ per formula: [OH⁻] = 2 × 0.0200 = 0.0400 mol dm⁻³.", "[H⁺] = Kw ÷ [OH⁻] = 1.00 × 10⁻¹⁴ ÷ 0.0400 = 2.50 × 10⁻¹³ mol dm⁻³.", "pH = −log(2.50 × 10⁻¹³) = 12.60.", "Exam tip: check how many H⁺ or OH⁻ each formula releases, and give pH to 2 decimal places."] }
  ]);

  add("chem-acids.2", [
    { q: "20.0 cm³ of 0.200 mol dm⁻³ NaOH is added to 50.0 cm³ of 0.200 mol dm⁻³ ethanoic acid (Ka = 1.7 × 10⁻⁵ mol dm⁻³). Calculate the pH of the buffer formed.", marks: 4, n: [4, 3],
      ms: ["moles CH₃COOH = 0.0100; moles NaOH = 0.00400", "after reaction: CH₃COOH 0.00600 mol, CH₃COO⁻ 0.00400 mol", "[H⁺] = 1.7 × 10⁻⁵ × 0.00600 ÷ 0.00400 = 2.55 × 10⁻⁵ (volumes cancel)", "pH = 4.59"], ans: "pH 4.59",
      worked: ["Moles of acid = 0.200 × 0.0500 = 0.0100; moles of NaOH = 0.200 × 0.0200 = 0.00400.", "NaOH converts 0.00400 mol of acid to ethanoate: acid left 0.00600 mol, ethanoate 0.00400 mol.", "[H⁺] = Ka × [HA] ÷ [A⁻] = 1.7 × 10⁻⁵ × 0.00600 ÷ 0.00400 = 2.55 × 10⁻⁵ mol dm⁻³ (same volume, so it cancels).", "pH = −log(2.55 × 10⁻⁵) = 4.59."] },
    { q: "Explain how the carbonic acid / hydrogencarbonate system keeps the pH of blood close to 7.4 when small amounts of acid or alkali enter the blood.", marks: 6, levels: true, n: [5, 2, 0],
      ms: ["equilibrium H₂CO₃ ⇌ H⁺ + HCO₃⁻", "large reservoirs of both H₂CO₃ and HCO₃⁻", "added H⁺ combines with HCO₃⁻ to form H₂CO₃, so the equilibrium moves left", "added OH⁻ reacts with H⁺ (or H₂CO₃); H₂CO₃ dissociates to replace the H⁺, moving the equilibrium right", "the ratio [H₂CO₃] ÷ [HCO₃⁻] hardly changes, so [H⁺] and pH hardly change", "excess H₂CO₃ is removed as CO₂ by the lungs"] }
  ], [
    { q: "Worked example: what mass of sodium ethanoate (Mr 82.0) must be added to 500 cm³ of 0.100 mol dm⁻³ ethanoic acid to make a buffer of pH 5.00? (Ka = 1.7 × 10⁻⁵)",
      steps: ["[H⁺] = 10⁻⁵·⁰⁰ = 1.00 × 10⁻⁵ mol dm⁻³.", "[A⁻] = Ka × [HA] ÷ [H⁺] = 1.7 × 10⁻⁵ × 0.100 ÷ 1.00 × 10⁻⁵ = 0.170 mol dm⁻³.", "Moles in 500 cm³ = 0.170 × 0.500 = 0.0850 mol, so mass = 0.0850 × 82.0 = 6.97 g.", "Exam tip: rearrange Ka = [H⁺][A⁻] ÷ [HA] for the unknown before putting numbers in."] }
  ]);

  add("chem-acids.3", [
    { q: "Describe how you would use a pH meter to find the Ka of propanoic acid (core practical 11).", marks: 6, levels: true, n: [6, 4],
      ms: ["calibrate the pH meter with buffer solutions of known pH", "pipette 25.0 cm³ of propanoic acid into a beaker; titrate with NaOH from a burette using an indicator (phenolphthalein) to find the end point volume", "repeat without indicator, adding exactly half that volume of NaOH (or record pH throughout and find the half-equivalence volume from the curve)", "at half-neutralisation [HA] = [A⁻], so pH = pKa", "Ka = 10^−pH", "stir and wait for a steady reading; rinse the electrode with distilled water between readings"] }
  ]);

  add("chem-carbonyls.0", [
    { q: "Lactic acid is CH₃CH(OH)COOH. Explain why it has two optical isomers, and how a sample of one isomer could be distinguished from a racemic mixture.", marks: 3, n: [0, 1, 2],
      ms: ["the central carbon has four different groups (CH₃, H, OH, COOH): a chiral centre", "so there are two non-superimposable mirror images", "one isomer rotates plane-polarised light; the racemic mixture does not"] }
  ]);

  add("chem-carbonyls.1", [
    { q: "Describe the mechanism for the reaction of propanal with HCN in the presence of KCN, describing each curly arrow. Explain why the product is a racemic mixture.", marks: 6, n: [0, 1],
      ms: ["C=O is polar, Cδ+", "curly arrow from the lone pair on the carbon of CN⁻ to the δ+ carbon", "curly arrow from the C=O π bond to the oxygen, giving an O⁻ intermediate", "curly arrow from a lone pair on O⁻ to the H of HCN (or H⁺), forming 2-hydroxybutanenitrile and regenerating CN⁻", "the C=O group is planar, so CN⁻ can attack from either side with equal probability", "giving equal amounts of the two enantiomers (racemic mixture)"] },
    { q: "Describe chemical tests that would distinguish between propanal, propanone and propan-1-ol. Give the results.", marks: 6, levels: true, n: [3, 4, 5],
      ms: ["2,4-DNPH: orange precipitate with propanal and propanone, none with propan-1-ol", "Tollens' reagent, warm: silver mirror with propanal only", "or Fehling's / Benedict's, warm: brick-red precipitate with propanal only", "iodine and NaOH (iodoform test): pale yellow precipitate with propanone only", "acidified dichromate, warm: orange to green with propanal and propan-1-ol, no change with propanone", "PCl₅ / sodium: steamy fumes / effervescence with propan-1-ol only"] }
  ]);

  add("chem-carbonyls.2", [
    { q: "Write equations for the hydrolysis of methyl propanoate (a) with dilute acid and (b) with sodium hydroxide. Explain why alkaline hydrolysis gives a higher yield.", marks: 4, n: [3],
      ms: ["(a) CH₃CH₂COOCH₃ + H₂O ⇌ CH₃CH₂COOH + CH₃OH", "(b) CH₃CH₂COOCH₃ + NaOH → CH₃CH₂COONa + CH₃OH", "acid hydrolysis is reversible (equilibrium)", "alkaline hydrolysis goes to completion because the carboxylate ion does not react with the alcohol"] }
  ]);

  add("chem-carbonyls.3", [
    { q: "Compound Z, C₄H₈O, gives an orange precipitate with 2,4-DNPH but no silver mirror with Tollens' reagent. Its ¹H NMR spectrum is shown. Identify Z, explaining how each peak supports your answer, and state how many peaks its ¹³C NMR spectrum has.", marks: 5, n: [2, 3, 1, 0],
      table: { cap: "¹H NMR spectrum of Z", head: ["δ / ppm", "Relative area", "Splitting"], rows: [["1.05", "3", "triplet"], ["2.15", "3", "singlet"], ["2.45", "2", "quartet"]] },
      ms: ["carbonyl but not aldehyde: a ketone", "triplet (3H) and quartet (2H): CH₃CH₂– group, each split by the other's neighbours", "singlet 3H at 2.15: CH₃ next to C=O with no H neighbours", "Z is butanone, CH₃COCH₂CH₃", "four ¹³C peaks (four different carbon environments)"] }
  ], [
    { q: "Worked example: how to interpret a ¹H NMR spectrum.",
      steps: ["Count the peaks: each is one hydrogen environment.", "Use the relative areas for the number of H in each environment (simplify to whole numbers).", "Use the splitting (n + 1 rule): a quartet means 3 H on the next carbon; a triplet 2; a doublet 1; a singlet none.", "Use chemical shift for what is nearby: about 2.0–2.5 ppm next to C=O; 3.3–4.3 on a carbon bonded to O; 9–10 an aldehyde H; 11–12 a carboxylic acid H.", "Put the fragments together and check the molecular formula and every peak. Example: triplet 3H + quartet 2H nearly always means an ethyl group."] }
  ]);

  add("chem-carbonyls.4", [
    { q: "A gas chromatogram of a fuel shows three peaks with areas 30, 50 and 20 (arbitrary units). Calculate the percentage of the middle component, and explain how the components are identified.", marks: 3, n: [3, 4],
      ms: ["50 ÷ (30 + 50 + 20) × 100 = 50%", "compare retention times with known compounds under the same conditions", "or pass each component into a mass spectrometer and compare fragmentation patterns with a database (GC-MS)"], ans: "50%" }
  ]);

  /* ===================== Unit 5 ===================== */
  add("chem-redox2.0", [
    { q: "Describe how you would measure the standard electrode potential of the Fe³⁺/Fe²⁺ half-cell.", marks: 6, levels: true, n: [7, 2, 4],
      ms: ["solution containing 1.00 mol dm⁻³ Fe³⁺ and 1.00 mol dm⁻³ Fe²⁺", "platinum electrode, because there is no solid metal in the half-equation", "connected to a standard hydrogen electrode: H₂ at 100 kPa over platinum in 1.00 mol dm⁻³ H⁺", "at 298 K", "salt bridge of filter paper soaked in saturated KNO₃ to complete the circuit", "high-resistance voltmeter so no current flows; the reading is E° (+0.77 V)"] }
  ]);

  add("chem-redox2.1", [
    { q: "Use E° values to predict whether (a) acidified dichromate(VI) will oxidise chloride ions and (b) Fe³⁺ will oxidise iodide ions. E°: Cr₂O₇²⁻/Cr³⁺ +1.33 V; Cl₂/Cl⁻ +1.36 V; Fe³⁺/Fe²⁺ +0.77 V; I₂/I⁻ +0.54 V.", marks: 4, n: [0, 2],
      ms: ["(a) E°cell = 1.33 − 1.36 = −0.03 V", "negative, so not feasible", "(b) E°cell = 0.77 − 0.54 = +0.23 V", "positive, so feasible: 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂"] },
    { q: "A cell is made from Cu²⁺/Cu (E° = +0.34 V) and Ag⁺/Ag (E° = +0.80 V). Write the cell diagram, calculate E°cell and give the overall equation.", marks: 3, n: [4, 0],
      ms: ["Cu(s) | Cu²⁺(aq) || Ag⁺(aq) | Ag(s)", "E°cell = 0.80 − 0.34 = +0.46 V", "Cu + 2Ag⁺ → Cu²⁺ + 2Ag"], ans: "+0.46 V" }
  ]);

  add("chem-redox2.2", [
    { q: "In an acidic methanol fuel cell, methanol is oxidised to CO₂ at one electrode and oxygen is reduced at the other. Write both half-equations and the overall equation.", marks: 3, n: [4, 5],
      ms: ["CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻", "O₂ + 4H⁺ + 4e⁻ → 2H₂O", "2CH₃OH + 3O₂ → 2CO₂ + 4H₂O"] }
  ]);

  add("chem-redox2.3", [
    { q: "An iron tablet (0.512 g) was dissolved in dilute sulfuric acid and made up to 250.0 cm³. 25.0 cm³ portions needed a mean titre of 11.20 cm³ of 0.00500 mol dm⁻³ KMnO₄. Calculate the percentage by mass of iron in the tablet. (Ar Fe 55.8)", marks: 5, n: [0, 6],
      ms: ["moles MnO₄⁻ = 0.00500 × 0.01120 = 5.60 × 10⁻⁵", "moles Fe²⁺ in 25.0 cm³ = 5 × 5.60 × 10⁻⁵ = 2.80 × 10⁻⁴", "in 250.0 cm³: 2.80 × 10⁻³ mol", "mass Fe = 2.80 × 10⁻³ × 55.8 = 0.156 g", "percentage = 0.156 ÷ 0.512 × 100 = 30.5%"], ans: "30.5%",
      worked: ["Moles of MnO₄⁻ = 0.00500 × 11.20 ÷ 1000 = 5.60 × 10⁻⁵ mol.", "MnO₄⁻ : Fe²⁺ = 1 : 5, so Fe²⁺ = 2.80 × 10⁻⁴ mol in 25.0 cm³.", "Scale up × 10 for 250.0 cm³: 2.80 × 10⁻³ mol.", "Mass = 2.80 × 10⁻³ × 55.8 = 0.156 g; 0.156 ÷ 0.512 × 100 = 30.5%."] },
    { q: "0.500 g of brass was dissolved in nitric acid, neutralised and made up to 100.0 cm³. A 25.0 cm³ portion was added to excess KI, and the iodine released needed 19.70 cm³ of 0.0500 mol dm⁻³ sodium thiosulfate. Calculate the percentage of copper in the brass. (Ar Cu 63.5)", marks: 5, n: [4, 6],
      ms: ["2Cu²⁺ + 4I⁻ → 2CuI + I₂ and I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻, so Cu²⁺ : S₂O₃²⁻ = 1 : 1", "moles S₂O₃²⁻ = 0.0500 × 0.01970 = 9.85 × 10⁻⁴ = moles Cu²⁺ in 25.0 cm³", "in 100.0 cm³: 3.94 × 10⁻³ mol", "mass Cu = 3.94 × 10⁻³ × 63.5 = 0.250 g", "percentage = 0.250 ÷ 0.500 × 100 = 50.0%"], ans: "50.0%",
      worked: ["From the two equations, 2Cu²⁺ → I₂ → 2S₂O₃²⁻, so 1 Cu²⁺ : 1 S₂O₃²⁻.", "Moles of thiosulfate = 0.0500 × 19.70 ÷ 1000 = 9.85 × 10⁻⁴ mol = Cu²⁺ in 25.0 cm³.", "× 4 for 100.0 cm³: 3.94 × 10⁻³ mol, mass = 3.94 × 10⁻³ × 63.5 = 0.250 g.", "Percentage = 0.250 ÷ 0.500 × 100 = 50.0%."] }
  ], [
    { q: "Worked example: in a manganate(VII) titration, why does the end point appear as pale pink, and why is the top of the meniscus read?",
      steps: ["While Fe²⁺ remains, each drop of purple MnO₄⁻ is reduced to almost colourless Mn²⁺, so the colour disappears.", "Once all Fe²⁺ has reacted, the next drop of MnO₄⁻ is not reduced, so the solution stays pale pink: that is the end point, and no indicator is needed.", "KMnO₄ solution is so dark that the bottom of the meniscus cannot be seen, so read the top of the meniscus, consistently, for both readings.", "Exam tip: in calculations, state the 1 : 5 ratio of MnO₄⁻ to Fe²⁺ before using it."] }
  ]);

  add("chem-tm.0", [
    { q: "Copper forms Cu⁺ and Cu²⁺ ions. Explain why copper is classed as a transition metal, using electron configurations.", marks: 3, n: [0, 2],
      ms: ["Cu⁺ is [Ar] 3d¹⁰: full d sub-shell", "Cu²⁺ is [Ar] 3d⁹: incomplete d sub-shell", "a transition metal forms at least one stable ion with an incomplete d sub-shell, so copper qualifies"] }
  ]);

  add("chem-tm.1", [
    { q: "For the complex ion [Co(NH₃)₄Cl₂]⁺, give the oxidation number of cobalt, the coordination number and the shape, and explain why it has two stereoisomers.", marks: 4, n: [2, 4],
      ms: ["Co is +3 (NH₃ neutral, 2 Cl⁻ give −2, overall +1)", "coordination number 6, octahedral", "the two Cl⁻ ligands can be next to each other (cis, 90°)", "or opposite each other (trans, 180°)"] }
  ]);

  add("chem-tm.2", [
    { q: "A colorimeter was calibrated with solutions of a coloured complex. An unknown solution had an absorbance of 0.36. Find its concentration, and explain why a filter of the complementary colour is used.", marks: 3, n: [5],
      table: { cap: "Calibration data", head: ["Concentration / mol dm⁻³", "0.020", "0.040", "0.060", "0.080"], rows: [["Absorbance", "0.15", "0.30", "0.45", "0.60"]] },
      ms: ["absorbance is proportional to concentration: 0.36 ÷ 0.15 × 0.020", "= 0.048 mol dm⁻³", "the complex absorbs the complementary colour most strongly, so the reading changes most with concentration"], ans: "0.048 mol dm⁻³" }
  ]);

  add("chem-tm.3", [
    { q: "Write equations for the reactions of [Co(H₂O)₆]²⁺ with (a) concentrated hydrochloric acid and (b) excess ethane-1,2-diamine. Give the colour change for (a) and explain the change in coordination number.", marks: 4, n: [6, 3],
      ms: ["(a) [Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ + 6H₂O", "pink to blue; coordination number 6 to 4 because Cl⁻ ligands are larger than water", "(b) [Co(H₂O)₆]²⁺ + 3en → [Co(en)3]²⁺ + 6H₂O", "coordination number stays 6: each en is bidentate"] }
  ]);

  add("chem-tm.4", [
    { q: "Sodium hydroxide solution is added drop by drop, then in excess, to aqueous chromium(III) ions. Hydrogen peroxide is then added and the mixture warmed; finally it is acidified. Describe what you would see at each stage and give an equation for each.", marks: 6, levels: true, n: [0, 6, 7],
      ms: ["grey-green precipitate: [Cr(H₂O)₆]³⁺ + 3OH⁻ → [Cr(OH)₃(H₂O)₃] + 3H₂O", "dissolves in excess to a dark green solution: [Cr(OH)₃(H₂O)₃] + 3OH⁻ → [Cr(OH)₆]³⁻ + 3H₂O (amphoteric)", "with H₂O₂, warm: yellow solution of chromate(VI)", "2[Cr(OH)₆]³⁻ + 3H₂O₂ → 2CrO₄²⁻ + 2OH⁻ + 8H₂O (Cr +3 to +6)", "acidify: orange dichromate(VI)", "2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O (not redox: Cr stays +6)"] },
    { q: "Zinc and acid reduce vanadium(V) all the way to V²⁺. Use E° values to show that zinc can reduce V³⁺ to V²⁺. E°: Zn²⁺/Zn −0.76 V; V³⁺/V²⁺ −0.26 V.", marks: 2, n: [4],
      ms: ["E°cell = −0.26 − (−0.76) = +0.50 V", "positive, so zinc reducing V³⁺ to V²⁺ is feasible"], ans: "+0.50 V" }
  ]);

  add("chem-tm.5", [
    { q: "In the titration of acidified ethanedioate with manganate(VII), the first few drops decolourise slowly, then later drops decolourise almost at once. Explain this.", marks: 3, n: [5],
      ms: ["the reaction is catalysed by Mn²⁺, which is a product (autocatalysis)", "at the start there is no Mn²⁺, so the reaction between two negative ions is slow (high activation energy)", "as Mn²⁺ forms, the rate increases"] }
  ]);

  add("chem-arenes.0", [
    { q: "Explain the evidence that benzene does not have the Kekulé structure, and describe the delocalised model that replaced it.", marks: 6, levels: true, n: [0, 1, 2, 3],
      ms: ["all C–C bonds are the same length (X-ray diffraction), between single and double", "enthalpy of hydrogenation is about −208 kJ mol⁻¹, not −360 (3 × −120) expected for three C=C", "so benzene is about 152 kJ mol⁻¹ more stable than Kekulé's structure", "benzene does not decolourise bromine water and undergoes substitution, not addition", "each carbon has one electron in a p orbital; p orbitals overlap sideways all round the ring", "forming a ring of delocalised π electrons above and below the plane, which gives the extra stability"] }
  ]);

  add("chem-arenes.1", [
    { q: "Describe the mechanism for the reaction of benzene with bromine in the presence of iron(III) bromide. Include the formation of the electrophile and describe each curly arrow.", marks: 6, n: [2, 4],
      ms: ["Br₂ + FeBr₃ → Br⁺ + FeBr₄⁻", "curly arrow from the delocalised ring to Br⁺", "intermediate: horseshoe covering five carbons, positive charge, with H and Br on the sixth carbon", "curly arrow from the C–H bond back into the ring", "product bromobenzene and H⁺", "H⁺ + FeBr₄⁻ → FeBr₃ + HBr (catalyst regenerated)"] }
  ]);

  add("chem-arenes.2", [
    { q: "0.94 g of phenol (Mr 94.0) reacts with excess bromine water. Calculate the maximum mass of 2,4,6-tribromophenol (Mr 330.7) formed, and state what you would see.", marks: 3, n: [2],
      ms: ["moles phenol = 0.94 ÷ 94.0 = 0.0100 mol = moles tribromophenol", "mass = 0.0100 × 330.7 = 3.31 g", "bromine water decolourised (orange to colourless) and a white precipitate forms"], ans: "3.31 g" }
  ]);

  add("chem-nitrogen.0", [
    { q: "Ethylamine is made from bromoethane and ammonia. Give the conditions, write the equation, and explain why a mixture of amines can form.", marks: 4, n: [3, 7],
      ms: ["excess ammonia in ethanol, heated in a sealed tube", "CH₃CH₂Br + 2NH₃ → CH₃CH₂NH₂ + NH₄Br", "ethylamine has a lone pair on N, so it is a nucleophile too", "it reacts with more bromoethane to give secondary and tertiary amines (and quaternary salts)"] }
  ]);

  add("chem-nitrogen.1", [
    { q: "Nylon-6,6 is made from hexanedioic acid and 1,6-diaminohexane. Describe its repeat unit and name the small molecule lost. Explain why nylon fibres are strong.", marks: 3, n: [3, 2, 4],
      ms: ["–CO(CH₂)₄CO–NH(CH₂)₆NH– with extension bonds", "water is lost at each amide link", "hydrogen bonds between N–H and C=O groups on neighbouring chains"] }
  ]);

  add("chem-nitrogen.2", [
    { q: "How many different dipeptides can form from glycine and alanine, using each amino acid as often as you like? Explain your answer and name the bond formed.", marks: 3, n: [3],
      ms: ["four: Gly-Gly, Ala-Ala, Gly-Ala, Ala-Gly", "Gly-Ala and Ala-Gly differ because the free NH₂ and COOH ends are different", "peptide (amide) bond, formed by condensation (water lost)"], ans: "4" }
  ]);

  add("chem-nitrogen.3", [
    { q: "Describe how an azo dye can be made from benzene in three stages. Give the reagents and conditions for each stage and the name of each product.", marks: 6, levels: true, n: [0, 1, 3],
      ms: ["nitration: concentrated HNO₃ and concentrated H₂SO₄, below 55 °C, giving nitrobenzene", "reduction: tin and concentrated HCl, heat under reflux, then NaOH, giving phenylamine", "diazotisation: NaNO₂ and HCl (nitrous acid), below 10 °C, giving benzenediazonium chloride", "low temperature because the diazonium salt decomposes (giving N₂) when warm", "coupling: add to phenol in NaOH (alkaline), cold", "yellow-orange azo dye with an –N=N– link joining two rings"] }
  ]);

  add("chem-nitrogen.4", [
    { q: "Classify each polymer as addition or condensation and name the type of link: (a) poly(ethenol), (b) a polymer from ethane-1,2-diol and benzene-1,4-dicarboxylic acid, (c) a protein.", marks: 3, n: [0, 1, 2],
      ms: ["(a) addition (C–C backbone)", "(b) condensation: polyester (ester links)", "(c) condensation: polyamide / polypeptide (peptide or amide links)"] }
  ]);

  add("chem-synthesis.0", [
    { q: "Devise a three-step synthesis of propanoic acid from ethene. Give the reagents and conditions for each step and the intermediates.", marks: 6, levels: true, n: [0, 1, 2, 4],
      ms: ["step 1: HBr at room temperature, giving bromoethane", "electrophilic addition", "step 2: KCN in ethanol, heat under reflux, giving propanenitrile", "this step adds the extra carbon (nucleophilic substitution)", "step 3: heat under reflux with dilute HCl (or H₂SO₄), giving propanoic acid", "hydrolysis of the nitrile"] },
    { q: "The three steps above have yields of 80%, 70% and 60%. Calculate the overall percentage yield.", marks: 1, n: [5],
      ms: ["0.80 × 0.70 × 0.60 × 100 = 33.6%"], ans: "33.6%" }
  ]);

  add("chem-synthesis.1", [
    { q: "Name a Grignard reagent and a carbonyl compound that could be used to make 2-methylbutan-2-ol, CH₃CH₂C(OH)(CH₃)₂, and give the conditions.", marks: 3, n: [3, 0],
      ms: ["CH₃MgBr (methylmagnesium bromide) with butanone, or CH₃CH₂MgBr with propanone", "in dry ether (no water)", "then add dilute acid to give the tertiary alcohol"] }
  ]);

  add("chem-synthesis.2", [
    { q: "A liquid ester is made by heating ethanoic acid and ethanol with concentrated sulfuric acid. Describe how you would separate and purify the ester, giving the purpose of each step.", marks: 5, n: [0, 1, 2, 3],
      ms: ["heat under reflux so volatile reactants are not lost", "distil to collect the crude ester", "shake with sodium hydrogencarbonate solution in a separating funnel to remove acid, releasing the pressure (CO₂)", "run off the aqueous layer, then dry the organic layer with anhydrous calcium chloride / magnesium sulfate", "redistil and collect the fraction at the boiling point of the ester"] }
  ]);

  add("chem-synthesis.3", [
    { q: "Describe how you would prepare a pure sample of aspirin from 2-hydroxybenzoic acid and show that it is pure.", marks: 6, levels: true, n: [0, 2, 3, 4],
      ms: ["warm 2-hydroxybenzoic acid with ethanoic anhydride and a few drops of concentrated sulfuric (or phosphoric) acid in a water bath (about 85 °C)", "add cold water to destroy excess anhydride, cool in ice to crystallise", "filter under reduced pressure (Buchner funnel)", "recrystallise: dissolve in the minimum of hot ethanol, add warm water, cool slowly, filter and wash with ice-cold water, dry", "measure the melting point: pure aspirin melts sharply at about 136 °C", "safety: no naked flames with ethanol; ethanoic anhydride and sulfuric acid are corrosive (gloves, eye protection)"] }
  ]);

  /* ===================== Unit 6 practical skills ===================== */
  add("chem-p2.0", [
    { q: "In core practical 9a, samples of the iodine-propanone reaction mixture are added to sodium hydrogencarbonate solution and titrated with sodium thiosulfate. Explain why the samples are added to sodium hydrogencarbonate, and how the results show the order with respect to iodine.", marks: 4, n: [1, 3],
      ms: ["sodium hydrogencarbonate neutralises the acid catalyst", "so the reaction stops (quenching) at a known time", "plot [I₂] (or titre) against time", "a straight line (constant gradient) shows the reaction is zero order in iodine"] }
  ]);

  add("chem-p2.1", [
    { q: "Plan an experiment to find the percentage by mass of iron in iron tablets using potassium manganate(VII). Include quantities, the procedure, the calculation and safety.", marks: 6, levels: true, n: [0, 1, 2, 3],
      ms: ["weigh several tablets (e.g. 5) accurately and find the mean mass; grind them", "dissolve a weighed sample in dilute sulfuric acid, make up to 250.0 cm³ in a volumetric flask with washings, invert to mix", "pipette 25.0 cm³ portions into a conical flask, with extra dilute sulfuric acid", "titrate with standard KMnO₄ (e.g. 0.00500 mol dm⁻³) to the first permanent pale pink; repeat for concordant titres", "moles MnO₄⁻ × 5 = moles Fe²⁺; × 10 for the flask; × 55.8 for mass; ÷ sample mass × 100", "safety: eye protection; sulfuric acid is corrosive / irritant"] }
  ]);

  add("chem-p2.2", [
    { q: "The initial rate of a reaction was measured at different concentrations of X. A graph of log(rate) against log[X] is a straight line passing through (−2.00, −4.10) and (−1.00, −2.10). Deduce the order with respect to X.", marks: 2, n: [2],
      ms: ["gradient = (−2.10 − (−4.10)) ÷ (−1.00 − (−2.00)) = 2.0", "gradient = order, so second order in X"], ans: "second order" }
  ]);

  add("chem-p2.3", [
    { q: "Compound W, C₃H₆O₂, fizzes with sodium carbonate solution. Its ¹³C NMR spectrum has three peaks and its ¹H NMR spectrum has a triplet (3H), a quartet (2H) and a broad singlet (1H) at about 11.5 ppm. Identify W, explaining how each piece of evidence supports your answer.", marks: 4, n: [1, 4],
      ms: ["effervescence with carbonate: carboxylic acid (COOH)", "three carbon environments", "triplet and quartet: CH₃CH₂– group; singlet at 11.5 ppm: COOH proton", "W is propanoic acid, CH₃CH₂COOH"] }
  ]);
})();
