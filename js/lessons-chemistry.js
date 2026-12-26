/* LESSONS: chem-u1 */
Object.assign(LESSONS, {
  /* ===================== Chemistry Unit 1: Formulae, Equations and Amounts of Substance ===================== */
  "chem-amounts.0": {
    title: "The mole and molar mass",
    notes: [
      "One mole is the amount of substance containing 6.02 × 10²³ particles (the Avogadro constant, L).",
      "Relative atomic mass (Ar): the weighted mean mass of an atom of an element compared with 1/12 of the mass of an atom of carbon-12.",
      "Relative formula mass (Mr): sum of the Ar values in the formula. Molar mass has the same number with units g mol⁻¹.",
      "Moles = mass (g) ÷ molar mass (g mol⁻¹).",
      "Number of particles = moles × 6.02 × 10²³. Watch out for questions asking for atoms in a molecule, e.g. 1 mol of H₂O contains 3 mol of atoms."
    ],
    terms: ["mole", "Avogadro constant", "relative atomic mass", "relative formula mass", "molar mass"],
    examiner: ["n = m ÷ M", "1/12 the mass of a carbon-12 atom", "weighted mean", "answer to appropriate significant figures with units"],
    mistake: "Rounding too early in multi-step calculations. Keep full values in your calculator and round only the final answer.",
    questions: [
      { q: "Calculate the number of moles in 4.40 g of carbon dioxide (Mr = 44.0).", marks: 1, ms: ["4.40 ÷ 44.0 = 0.100 mol"] },
      { q: "Calculate the number of hydrogen atoms in 0.500 mol of methane, CH₄.", marks: 2,
        ms: ["0.500 × 4 = 2.00 mol of H atoms", "2.00 × 6.02 × 10²³ = 1.20 × 10²⁴"] }
    ]
  },
  "chem-amounts.1": {
    title: "Empirical and molecular formulae",
    notes: [
      "Empirical formula: the simplest whole-number ratio of atoms of each element in a compound.",
      "Molecular formula: the actual number of atoms of each element in one molecule.",
      "Method: divide mass (or %) of each element by its Ar to get moles. Divide all by the smallest. If you get .5, multiply all by 2; if .33, multiply by 3.",
      "Molecular formula: find the mass of one empirical unit, divide Mr by it, and multiply the empirical formula by that number.",
      "Combustion data: all C in the compound ends up in CO₂ and all H in H₂O. Find moles of C and H from these; any remaining mass is oxygen."
    ],
    terms: ["empirical formula", "molecular formula", "mole ratio"],
    examiner: ["divide by Ar", "divide by smallest", "whole number ratio", "Mr ÷ empirical formula mass"],
    mistake: "Rounding 1.5 to 2. A ratio of 1 : 1.5 means 2 : 3.",
    questions: [
      { q: "A compound contains 85.7% carbon and 14.3% hydrogen by mass. Its Mr is 56. Find its empirical and molecular formulae.", marks: 3,
        ms: ["C: 85.7 ÷ 12 = 7.14; H: 14.3 ÷ 1 = 14.3; ratio 1 : 2", "empirical formula CH₂ (mass 14)", "56 ÷ 14 = 4 so C₄H₈"] }
    ]
  },
  "chem-amounts.2": {
    title: "Balanced and ionic equations",
    notes: [
      "Balance equations by changing the numbers in front of formulae, never the formulae themselves. Check every element and the total charge.",
      "State symbols: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.",
      "Ionic equations show only the species that react. Split soluble ionic compounds (aq) into ions, then cancel the spectator ions that appear unchanged on both sides.",
      "Examples: neutralisation H⁺(aq) + OH⁻(aq) → H₂O(l). Precipitation of silver chloride: Ag⁺(aq) + Cl⁻(aq) → AgCl(s).",
      "Solids, liquids, gases and weak acids are not split into ions.",
      "Write ionic equations for simple test-tube reactions: displacement (Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)), acid reactions (H⁺(aq) + OH⁻(aq) → H₂O(l); CO₃²⁻(aq) + 2H⁺(aq) → CO₂(g) + H₂O(l), or for a solid carbonate CaCO₃(s) + 2H⁺(aq) → Ca²⁺(aq) + CO₂(g) + H₂O(l)) and precipitation (Ag⁺(aq) + Cl⁻(aq) → AgCl(s)). Leave out spectator ions and include state symbols."
    ],
    terms: ["balanced equation", "state symbols", "ionic equation", "spectator ions", "precipitate"],
    examiner: ["correct formulae", "balanced", "state symbols where asked", "spectator ions removed", "charges balance"],
    mistake: "Splitting a precipitate or a gas into ions in an ionic equation. Only aqueous ionic substances are split.",
    questions: [
      { q: "Write the ionic equation, with state symbols, for the reaction of barium chloride solution with sodium sulfate solution.", marks: 2,
        ms: ["Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)", "correct state symbols"] },
      { q: "Balance: Al + O₂ → Al₂O₃", marks: 1,
        ms: ["4Al + 3O₂ → 2Al₂O₃"] },
      { q: "Write the ionic equation, with state symbols, for the reaction of solid calcium carbonate with dilute hydrochloric acid.", marks: 2,
        ms: ["CaCO₃(s) + 2H⁺(aq) → Ca²⁺(aq) + CO₂(g) + H₂O(l)", "correct state symbols, with the spectator Cl⁻ left out and CaCO₃ not split (it is a solid)"] }
    ]
  },
  "chem-amounts.3": {
    title: "Reacting masses, yield and atom economy",
    notes: [
      "Reacting masses: convert the known mass to moles, use the equation's mole ratio, then convert back to mass.",
      "Limiting reagent: the reactant that runs out first; it decides how much product forms. Find moles of each and compare with the ratio in the equation.",
      "Percentage yield = actual yield ÷ theoretical yield × 100. Yield is below 100% because of incomplete reactions, side reactions, and losses during transfer and purification.",
      "Atom economy = (Mr of desired product ÷ total Mr of all products) × 100, using the balanced equation.",
      "High atom economy means less waste, fewer raw materials, and is more sustainable. Addition reactions have 100% atom economy."
    ],
    terms: ["limiting reagent", "theoretical yield", "percentage yield", "atom economy"],
    examiner: ["moles → mole ratio → mass", "percentage yield formula", "atom economy uses balanced equation", "reasons for low yield"],
    mistake: "Mixing up yield and atom economy. Yield depends on the experiment; atom economy depends only on the equation.",
    questions: [
      { q: "Calculate the maximum mass of CaO formed by heating 25.0 g of CaCO₃. CaCO₃ → CaO + CO₂. (Mr CaCO₃ = 100, CaO = 56)", marks: 2,
        ms: ["25.0 ÷ 100 = 0.250 mol", "0.250 × 56 = 14.0 g"] },
      { q: "Calculate the atom economy for making CaO in the reaction above (Mr CO₂ = 44).", marks: 1, ms: ["56 ÷ (56 + 44) × 100 = 56%"] }
    ]
  },
  "chem-amounts.4": {
    title: "Concentration and parts per million",
    notes: [
      "Concentration (mol dm⁻³) = moles ÷ volume (dm³). Convert cm³ to dm³ by dividing by 1000.",
      "Concentration in g dm⁻³ = mol dm⁻³ × molar mass.",
      "To make a solution of known concentration, work out the moles you need (concentration × volume in dm³), then the mass (moles × molar mass). For a hydrated solid, use the molar mass with its water included.",
      "One formula unit can release several ions. In 0.10 mol dm⁻³ MgCl₂ the chloride ion concentration is 0.20 mol dm⁻³, because each MgCl₂ gives 2 Cl⁻. (Titration calculations are not examined in Unit 1. They come in Unit 2.)",
      "ppm (parts per million) is used for very small concentrations: mass of solute ÷ mass of solution × 10⁶.",
      "Parts per million (ppm) for gases are usually by volume: ppm = (volume of the gas ÷ total volume of the mixture) × 10⁶. For example, 0.04% CO₂ in air is 400 ppm."
    ],
    terms: ["concentration", "solute", "solvent", "hydrated", "anhydrous", "ppm"],
    examiner: ["convert cm³ to dm³ (÷ 1000)", "moles = concentration × volume", "multiply by the number of ions in the formula", "ppm ÷ 10⁶ gives the fraction"],
    mistake: "Using a volume in cm³ in moles = concentration × volume. Divide by 1000 first.",
    questions: [
      { q: "25.0 cm³ of NaOH was neutralised by 20.0 cm³ of 0.100 mol dm⁻³ HCl. Calculate the concentration of the NaOH.", marks: 3,
        ms: ["moles HCl = 0.100 × 20.0 ÷ 1000 = 2.00 × 10⁻³", "1 : 1 so moles NaOH = 2.00 × 10⁻³", "2.00 × 10⁻³ ÷ 0.0250 = 0.0800 mol dm⁻³"],
        worked: ["Start with the solution you know both values for: 0.100 × 0.0200 dm³ = 2.00 × 10⁻³ mol of HCl.", "HCl + NaOH → NaCl + H₂O is 1 : 1, so there are 2.00 × 10⁻³ mol of NaOH in 25.0 cm³. Dividing by 0.0250 dm³ gives 0.0800 mol dm⁻³."] },
      { q: "Titres were 24.50, 23.80, 23.70 and 23.75 cm³. Calculate the mean titre.", marks: 1,
        ms: ["24.50 is rough / not concordant: (23.80 + 23.70 + 23.75) ÷ 3 = 23.75 cm³"],
        worked: ["Only average titres that agree within 0.10 cm³ (concordant titres). 24.50 is the rough one, so leave it out: (23.80 + 23.70 + 23.75) ÷ 3 = 23.75 cm³."] }
    ]
  },
  "chem-amounts.5": {
    title: "Gas volumes, the ideal gas equation and core practical 1",
    notes: [
      "At room temperature and pressure (RTP), one mole of any gas occupies 24.0 dm³ (24 000 cm³). Moles of gas = volume ÷ 24.0 dm³.",
      "Equal volumes of gases contain equal numbers of moles (at the same T and P), so volume ratios equal mole ratios in an equation.",
      "Ideal gas equation: pV = nRT. p in pascals (Pa), V in m³, n in moles, R = 8.31 J mol⁻¹ K⁻¹, T in kelvin.",
      "Conversions: K = °C + 273. 1 dm³ = 1 × 10⁻³ m³; 1 cm³ = 1 × 10⁻⁶ m³. 1 kPa = 1000 Pa.",
      "You can use pV = nRT to find the Mr of a volatile liquid: find n, then Mr = mass ÷ n.",
      "Core practical 1, measuring the molar volume of a gas: react a weighed mass of a solid (e.g. magnesium with excess ethanoic or hydrochloric acid, or calcium carbonate with acid) and collect the gas in a gas syringe or an inverted burette over water. Molar volume = volume of gas ÷ moles of gas. Errors: gas escaping before the bung is replaced, gas dissolving in the water, and impure or oxidised metal."
    ],
    terms: ["molar gas volume", "RTP", "ideal gas equation", "kelvin", "pascal"],
    examiner: ["volume in m³", "temperature in K", "pressure in Pa", "rearrange correctly", "units in the final answer"],
    mistake: "Using cm³ or dm³ in pV = nRT. Volume must be in m³.",
    questions: [
      { q: "Calculate the volume of hydrogen at RTP formed when 0.240 g of magnesium reacts with excess acid. Mg + 2HCl → MgCl₂ + H₂ (Ar Mg = 24.0)", marks: 2,
        ms: ["0.240 ÷ 24.0 = 0.0100 mol Mg = 0.0100 mol H₂", "0.0100 × 24.0 = 0.240 dm³ (240 cm³)"] },
      { q: "0.0500 mol of gas is at 300 K and 101 000 Pa. Calculate its volume in cm³.", marks: 2,
        ms: ["V = nRT ÷ p = 0.0500 × 8.31 × 300 ÷ 101 000 = 1.23 × 10⁻³ m³", "= 1230 cm³"] },
      { q: "0.0960 g of magnesium reacted with excess acid and produced 98.0 cm³ of hydrogen. Calculate the molar volume of hydrogen in dm³ mol⁻¹ (Ar Mg = 24.0).", marks: 3,
        ms: ["moles Mg = 0.0960 ÷ 24.0 = 4.00 × 10⁻³ mol", "moles H₂ = 4.00 × 10⁻³ (1 : 1 ratio)", "molar volume = 0.0980 dm³ ÷ 4.00 × 10⁻³ = 24.5 dm³ mol⁻¹"] }
    ]
  },

  /* ===================== Chemistry Unit 1: Atomic Structure and the Periodic Table ===================== */
  "chem-atomic.0": {
    title: "Atoms, ions and isotopes",
    notes: [
      "Protons: relative mass 1, charge +1. Neutrons: mass 1, charge 0. Electrons: mass about 1/1840, charge −1.",
      "Atomic number (Z): number of protons. Mass number (A): protons + neutrons.",
      "Isotopes: atoms of the same element with the same number of protons but different numbers of neutrons.",
      "Isotopes have the same chemical properties (same electron configuration) but slightly different physical properties (e.g. density, rate of diffusion).",
      "Ions: atoms that have gained or lost electrons. Positive ions have fewer electrons than protons."
    ],
    terms: ["proton", "neutron", "electron", "atomic number", "mass number", "isotope", "ion"],
    examiner: ["same number of protons, different number of neutrons", "same electron configuration so same chemical properties"],
    mistake: "Saying isotopes have different numbers of protons or electrons. Only the neutron number differs.",
    questions: [
      { q: "State the numbers of protons, neutrons and electrons in ³⁷Cl⁻ (Z = 17).", marks: 2,
        ms: ["17 protons, 20 neutrons", "18 electrons"] },
      { q: "Explain why isotopes of an element have the same chemical properties.", marks: 1, ms: ["same number of electrons / same electron configuration"] }
    ]
  },
  "chem-atomic.1": {
    title: "Mass spectra and relative atomic mass",
    notes: [
      "A mass spectrometer separates ions by their mass-to-charge ratio (m/z). Peak heights show the relative abundance of each isotope.",
      "Ar = Σ(isotopic mass × abundance) ÷ Σ abundances.",
      "For molecules, the peak with the highest m/z (the molecular ion peak, M⁺) gives the relative molecular mass.",
      "Diatomic elements such as Cl₂ give peaks for each isotope combination, e.g. ³⁵Cl–³⁵Cl (70), ³⁵Cl–³⁷Cl (72), ³⁷Cl–³⁷Cl (74).",
      "Uses: identifying elements in space probes, carbon dating, testing for drugs in sport.",
      "How a mass spectrometer works: the sample is vaporised, ionised (an electron is knocked off to form positive ions), accelerated by an electric field, separated (deflected by a magnetic field, or by time of flight: lighter ions travel faster), and detected. The detector records each m/z value and its abundance.",
      "Some ions lose two electrons and appear at half their mass: a 2+ ion of ²⁰Ne gives a peak at m/z = 10."
    ],
    terms: ["mass spectrometer", "m/z", "relative abundance", "molecular ion peak"],
    examiner: ["weighted mean", "multiply mass by abundance and divide by total abundance", "molecular ion peak gives Mr"],
    mistake: "Dividing by the number of isotopes instead of the total abundance.",
    questions: [
      { q: "Copper has two isotopes: ⁶³Cu (69.2%) and ⁶⁵Cu (30.8%). Calculate the Ar of copper to 1 decimal place.", marks: 2,
        ms: ["(63 × 69.2 + 65 × 30.8) ÷ 100", "= 63.6"] },
      { q: "A sample of neon contains ²⁰Ne. Explain why a small peak appears at m/z = 10.", marks: 2,
        ms: ["some atoms lose two electrons / form ²⁰Ne²⁺ ions", "m/z = 20 ÷ 2 = 10"] }
    ]
  },
  "chem-atomic.2": {
    title: "Ionisation energies",
    notes: [
      "First ionisation energy: the energy needed to remove one mole of electrons from one mole of gaseous atoms to form one mole of gaseous 1+ ions. X(g) → X⁺(g) + e⁻.",
      "Factors: nuclear charge (more protons, more attraction), distance of the electron from the nucleus (further, less attraction), and shielding by inner electrons.",
      "Successive ionisation energies of one element increase each time. A big jump shows an electron is being removed from a new shell closer to the nucleus; this gives evidence for shells and tells you the group.",
      "Down a group, first IE decreases: the outer electron is further away and more shielded, despite more protons.",
      "Across a period, first IE generally increases: more protons, similar shielding. Dips: between Group 2 and 3 (electron in a higher-energy p sub-shell, e.g. Be to B) and between Group 5 and 6 (paired electrons in the same p orbital repel, e.g. N to O).",
      "Every ionisation energy is endothermic (positive ΔH), because energy must be supplied to pull an electron away from the attraction of the nucleus."
    ],
    terms: ["first ionisation energy", "successive ionisation energies", "shielding", "nuclear charge", "sub-shell"],
    examiner: ["gaseous atoms", "one mole", "outer electron further from nucleus / more shielding", "electron in p sub-shell higher in energy", "repulsion between paired electrons"],
    mistake: "Leaving out the state symbol (g) in the ionisation equation. It is required for the mark.",
    questions: [
      { q: "Write an equation for the second ionisation energy of calcium.", marks: 1,
        ms: ["Ca⁺(g) → Ca²⁺(g) + e⁻"] },
      { q: "Explain why the first ionisation energy of oxygen is lower than that of nitrogen.", marks: 2,
        ms: ["oxygen has a pair of electrons in one 2p orbital", "repulsion between the paired electrons makes one easier to remove"] }
    ]
  },
  "chem-atomic.3": {
    title: "Orbitals and electron configurations",
    notes: [
      "Electrons occupy shells (principal quantum levels), divided into sub-shells: s (1 orbital, 2 electrons), p (3 orbitals, 6), d (5 orbitals, 10).",
      "An orbital holds up to two electrons with opposite spins. s orbitals are spherical; p orbitals are dumbbell-shaped.",
      "Filling order: 1s 2s 2p 3s 3p 4s 3d 4p. Electrons occupy orbitals in a sub-shell singly before pairing (Hund's rule).",
      "Exceptions: chromium is [Ar] 3d⁵ 4s¹ and copper is [Ar] 3d¹⁰ 4s¹.",
      "When transition metals form ions, 4s electrons are lost before 3d, e.g. Fe²⁺ is [Ar] 3d⁶.",
      "Blocks of the periodic table: s-block (Groups 1–2), p-block (3–0), d-block (transition metals).",
      "Electrons-in-boxes notation: each box is an orbital holding up to two electrons drawn as opposite arrows (opposite spins). In a sub-shell, electrons fill boxes singly before pairing (e.g. nitrogen 2p: three single arrows)."
    ],
    terms: ["orbital", "sub-shell", "s / p / d", "spin pairing", "Hund's rule", "electron configuration", "s-, p-, d-block", "electrons-in-boxes"],
    examiner: ["correct order of filling", "4s removed before 3d", "Cr and Cu exceptions", "maximum two electrons per orbital, opposite spins"],
    mistake: "Removing 3d electrons first when forming transition metal ions. The 4s electrons go first.",
    questions: [
      { q: "Write the full electron configuration of a sulfur atom and of a Fe³⁺ ion.", marks: 2,
        ms: ["S: 1s² 2s² 2p⁶ 3s² 3p⁴", "Fe³⁺: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵"] }
    ]
  },
  "chem-atomic.4": {
    title: "Periodicity",
    notes: [
      "Periodicity: repeating trends in properties across periods.",
      "Atomic radius decreases across a period: more protons pull the same shell closer.",
      "Melting points across Period 3: increase from Na to Al (metallic bonding gets stronger: more delocalised electrons, smaller ions with higher charge); Si is highest (giant covalent, many strong covalent bonds to break); then low for P₄, S₈, Cl₂ and Ar (simple molecules, weak London forces). S₈ is higher than P₄ because it is larger, with more electrons.",
      "Period 2 shows the same pattern: Li, Be (metallic), B and C (giant covalent, very high), then N₂, O₂, F₂, Ne (low).",
      "First ionisation energy generally increases across a period (see the ionisation energy lesson)."
    ],
    terms: ["periodicity", "atomic radius", "metallic bonding", "giant covalent", "simple molecular", "London forces"],
    examiner: ["link melting point to type of structure and bonding", "strong covalent bonds broken in Si", "only weak London forces broken in simple molecules", "more delocalised electrons"],
    mistake: "Saying covalent bonds break when sulfur or chlorine melt. Only the London forces between molecules are overcome.",
    questions: [
      { q: "Explain why silicon has a much higher melting point than phosphorus.", marks: 3,
        ms: ["silicon is giant covalent", "many strong covalent bonds must be broken", "phosphorus is simple molecular (P₄) with weak London forces between molecules"] },
      { q: "Explain why the melting point of aluminium is higher than that of sodium.", marks: 2,
        ms: ["Al³⁺ has higher charge / smaller ion and more delocalised electrons", "stronger attraction between ions and delocalised electrons / stronger metallic bonding"] }
    ]
  },

  /* ===================== Chemistry Unit 1: Bonding and Structure ===================== */
  "chem-bonding.0": {
    title: "Ionic bonding",
    notes: [
      "Ionic bonding: strong electrostatic attraction between oppositely charged ions in a giant lattice.",
      "Draw dot-and-cross diagrams showing the outer electrons, with ions in square brackets and charges.",
      "Ionic radius: positive ions are smaller than their atoms (lost a shell). Negative ions are larger (more electron repulsion). In an isoelectronic series (same number of electrons, e.g. N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺), radius decreases as nuclear charge increases.",
      "Ionic radius increases down a group (more shells).",
      "Evidence for ions: electrolysis (coloured ions move to electrodes, e.g. copper chromate experiment) and electron density maps.",
      "Properties: high melting points (strong attraction in all directions), conduct when molten or dissolved (ions free to move), brittle.",
      "Evidence for ionic bonding: electron density maps from X-ray diffraction show almost spherical, separate regions of electron density around each ion with almost zero density between them. Ionic compounds also conduct when molten or dissolved, and coloured ions migrate in electrolysis."
    ],
    terms: ["ionic bond", "electrostatic attraction", "giant ionic lattice", "isoelectronic", "ionic radius", "electron density map"],
    examiner: ["strong electrostatic attraction between oppositely charged ions", "ions free to move when molten / dissolved", "more protons attract same number of electrons more strongly"],
    mistake: "Calling an ionic lattice 'molecules' or saying ionic compounds conduct when solid.",
    questions: [
      { q: "Explain why the ionic radius of Mg²⁺ is smaller than that of Na⁺.", marks: 2,
        ms: ["isoelectronic / same number of electrons", "Mg²⁺ has more protons, so stronger attraction pulls electrons closer"] },
      { q: "Describe an experiment that provides evidence for the existence of ions.", marks: 3,
        ms: ["copper(II) chromate(VI) solution on moist filter paper / in electrolyte between electrodes", "apply DC voltage", "blue colour moves to negative electrode and yellow to positive, showing charged particles"] }
    ]
  },
  "chem-bonding.1": {
    title: "Covalent and dative bonds",
    notes: [
      "A covalent bond is the strong electrostatic attraction between two nuclei and a shared pair of electrons between them.",
      "Double and triple bonds share two or three pairs. Multiple bonds are shorter and stronger.",
      "A dative covalent (coordinate) bond is a shared pair of electrons where both electrons come from one atom. Examples: NH₄⁺ (from NH₃ + H⁺), H₃O⁺, and Al₂Cl₆.",
      "Draw dot-and-cross diagrams with outer electrons only; show dative bonds as an arrow from the donor atom.",
      "Some atoms expand their octet (e.g. S in SF₆, P in PCl₅), and some have fewer than eight (e.g. B in BF₃)."
    ],
    terms: ["covalent bond", "shared pair", "dative covalent bond", "coordinate bond", "lone pair", "bond length", "bond strength"],
    examiner: ["attraction between nuclei and shared pair of electrons", "both electrons from the same atom", "arrow from lone pair donor"],
    mistake: "Defining a covalent bond as just 'sharing electrons'. Mention the electrostatic attraction between nuclei and the shared pair.",
    questions: [
      { q: "Explain how the ammonium ion forms from ammonia and a hydrogen ion.", marks: 2,
        ms: ["nitrogen's lone pair donated to H⁺", "forming a dative covalent bond"] },
      { q: "Define a covalent bond.", marks: 1, ms: ["electrostatic attraction between two nuclei and a shared pair of electrons"] }
    ]
  },
  "chem-bonding.2": {
    title: "Shapes of molecules",
    notes: [
      "Electron-pair repulsion theory: electron pairs around a central atom repel each other and spread out as far as possible. Lone pairs repel more than bonding pairs, reducing bond angles by about 2.5° per lone pair.",
      "2 bonding pairs: linear, 180° (CO₂, BeCl₂). 3: trigonal planar, 120° (BF₃). 4: tetrahedral, 109.5° (CH₄). 5: trigonal bipyramidal, 90° and 120° (PCl₅). 6: octahedral, 90° (SF₆).",
      "With lone pairs: NH₃ (3 bonding, 1 lone) is pyramidal, 107°. H₂O (2 bonding, 2 lone) is bent, 104.5°.",
      "Count electron pairs: valence electrons of the central atom + one per bonded atom (for single bonds), adjust for charge, divide by 2. Double bonds count as one region.",
      "Always state the number of bonding and lone pairs, that they repel equally / lone pairs repel more, and the shape and angle.",
      "More examples to learn: BCl₃ trigonal planar 120° (three bonding pairs, no lone pairs); NH₄⁺ tetrahedral 109.5° (four bonding pairs); C₂H₄ trigonal planar about each carbon, about 120° (a double bond counts as one region of electron density)."
    ],
    terms: ["electron-pair repulsion", "bonding pair", "lone pair", "linear", "trigonal planar", "tetrahedral", "pyramidal", "bent", "octahedral"],
    examiner: ["number of bonding pairs and lone pairs", "pairs repel to be as far apart as possible", "lone pairs repel more than bonding pairs", "shape name and bond angle"],
    mistake: "Saying atoms repel each other. It is the electron pairs that repel.",
    questions: [
      { q: "Predict the shape and bond angle of PH₃, and explain your answer.", marks: 3,
        ms: ["3 bonding pairs and 1 lone pair", "lone pair repels more than bonding pairs / pairs repel as far apart as possible", "pyramidal, about 107°"] },
      { q: "State the shape and bond angle of SF₆.", marks: 1,
        ms: ["octahedral, 90°"] }
    ]
  },
  "chem-bonding.3": {
    title: "Electronegativity, polarity and polarisation",
    notes: [
      "Electronegativity is the ability of an atom to attract the bonding pair of electrons in a covalent bond.",
      "It increases across a period and up a group. Fluorine is the most electronegative element.",
      "When two atoms with different electronegativities bond, the electrons are pulled towards the more electronegative atom, giving a polar bond with δ+ and δ− ends.",
      "A molecule with polar bonds can still be non-polar if it is symmetrical so the dipoles cancel (e.g. CO₂, CCl₄, BF₃). Asymmetrical molecules with polar bonds are polar (e.g. H₂O, NH₃, CHCl₃).",
      "Bonding is a spectrum from pure covalent to ionic. Large electronegativity differences give ionic character.",
      "Polarisation in ionic compounds: a cation distorts the electron cloud of a nearby anion. Polarising power is greater for small cations with a high charge (high charge density), e.g. Al³⁺, Mg²⁺. Anions are more polarisable when they are large and highly charged, e.g. I⁻.",
      "Strong polarisation gives an ionic compound some covalent character (the lattice energy evidence for this is covered in Unit 4). Example: AlCl₃ behaves mainly covalently because Al³⁺ is small and highly charged."
    ],
    terms: ["electronegativity", "polar bond", "dipole", "δ+ / δ−", "symmetrical", "non-polar molecule", "polarising power", "polarisability", "covalent character", "charge density"],
    examiner: ["ability to attract the bonding pair of electrons", "difference in electronegativity", "dipoles cancel because molecule is symmetrical"],
    mistake: "Saying CO₂ is non-polar because its bonds are non-polar. The bonds are polar; the dipoles cancel.",
    questions: [
      { q: "Explain why CCl₄ has polar bonds but is a non-polar molecule.", marks: 2,
        ms: ["chlorine is more electronegative than carbon so C–Cl bonds are polar", "tetrahedral / symmetrical so the dipoles cancel"] },
      { q: "Explain why aluminium chloride has a significant amount of covalent character.", marks: 3,
        ms: ["Al³⁺ is small and has a high charge / high charge density", "so it has high polarising power and distorts the electron cloud of the Cl⁻ ion", "electron density is shared between the ions / partial covalent bonding"] }
    ]
  },
  "chem-bonding.4": {
    title: "Metallic bonding",
    notes: [
      "Metallic bonding: strong electrostatic attraction between a lattice of positive metal ions and a sea of delocalised electrons.",
      "Metals conduct electricity because delocalised electrons can move through the structure.",
      "High melting points: many strong attractions must be overcome. Strength increases with more delocalised electrons per atom and a smaller ion with higher charge.",
      "Malleable and ductile: layers of ions can slide over each other while the delocalised electrons keep holding them together."
    ],
    terms: ["metallic bonding", "delocalised electrons", "positive ions", "malleable", "ductile"],
    examiner: ["attraction between positive ions and delocalised electrons", "delocalised electrons move / carry charge", "layers slide"],
    mistake: "Writing that metals contain 'free protons' or 'free atoms'. It is positive ions and delocalised electrons.",
    questions: [
      { q: "Explain why magnesium conducts electricity and has a higher melting point than sodium.", marks: 3,
        ms: ["delocalised electrons can move through the structure", "Mg²⁺ has a higher charge than Na⁺ and is smaller", "Mg has two delocalised electrons per atom so stronger metallic bonding"] }
    ]
  },
  "chem-bonding.5": {
    title: "Structures and properties; carbon allotropes",
    notes: [
      "Giant ionic: high melting point, conduct when molten or in solution, often soluble in water.",
      "Giant covalent (e.g. diamond, graphite, silicon dioxide): very high melting points because many strong covalent bonds must be broken. Usually insoluble and non-conducting (except graphite).",
      "Simple molecular: low melting and boiling points because only weak intermolecular forces are overcome. Do not conduct.",
      "Giant metallic: high melting points, conduct as solid and liquid.",
      "Diamond: each carbon bonded to four others tetrahedrally; very hard; does not conduct.",
      "Graphite: each carbon bonded to three others in hexagonal layers, with one delocalised electron per carbon, so it conducts. Weak forces between layers let them slide.",
      "Graphene: a single layer of graphite; strong, conducts, transparent. Fullerenes (e.g. C₆₀) and nanotubes are molecular forms with uses in drug delivery and electronics."
    ],
    terms: ["giant covalent", "simple molecular", "allotrope", "diamond", "graphite", "graphene", "fullerene", "nanotube"],
    examiner: ["each C bonded to 4 / 3 others", "delocalised electrons in graphite", "weak forces between layers", "strong covalent bonds need much energy"],
    mistake: "Saying graphite layers are held by covalent bonds. Between layers there are only weak London forces.",
    questions: [
      { q: "Explain why graphite conducts electricity but diamond does not.", marks: 2,
        ms: ["in graphite each carbon forms three bonds, leaving one delocalised electron", "in diamond all four outer electrons are used in bonding, so no free electrons"] },
      { q: "Explain why graphite is used as a lubricant.", marks: 2,
        ms: ["weak forces between layers", "so layers slide over each other easily"] }
    ]
  },

  /* ===================== Chemistry Unit 1: Introductory Organic Chemistry and Alkanes ===================== */
  "chem-alkanes.0": {
    title: "Naming and formulae in organic chemistry",
    notes: [
      "A homologous series has the same general formula and functional group, similar chemical properties, and a trend in physical properties. Each member differs by CH₂.",
      "Formula types: molecular (C₄H₁₀), empirical (C₂H₅), structural (CH₃CH₂CH₂CH₃), displayed (all bonds shown), skeletal (lines only, carbon at each corner, H on carbon not shown), general (CnH2n+2).",
      "Naming: find the longest carbon chain (meth, eth, prop, but, pent, hex), add suffix for the functional group (-ane, -ene, -ol), number from the end that gives the lowest numbers, name branches (methyl, ethyl) and halogens (chloro, bromo) in alphabetical order.",
      "Example: CH₃CH(CH₃)CH₂CH₃ is 2-methylbutane.",
      "Cycloalkanes are saturated rings with the general formula CₙH₂ₙ (the same as the alkenes), e.g. cyclohexane C₆H₁₂."
    ],
    terms: ["homologous series", "functional group", "general formula", "displayed formula", "skeletal formula", "structural formula", "cycloalkane"],
    examiner: ["same general formula", "differ by CH₂", "same functional group / similar chemical properties", "lowest locant numbers"],
    mistake: "Choosing the wrong main chain. The longest chain may bend in a drawn structure.",
    questions: [
      { q: "Name CH₃CHBrCH(CH₃)CH₃.", marks: 1,
        ms: ["2-bromo-3-methylbutane"] },
      { q: "State three features of a homologous series.", marks: 3,
        ms: ["same general formula", "same functional group / similar chemical properties", "successive members differ by CH₂", "gradual trend in physical properties"] }
    ]
  },
  "chem-alkanes.1": {
    title: "Structural isomerism",
    notes: [
      "Structural isomers have the same molecular formula but different structural formulae.",
      "Chain isomers: different carbon skeletons (e.g. butane and 2-methylpropane).",
      "Position isomers: the functional group is in a different position (e.g. propan-1-ol and propan-2-ol).",
      "Functional group isomers: different functional groups (e.g. propanal and propanone, both C₃H₆O).",
      "Branched isomers have lower boiling points than straight-chain ones because they have less surface contact, so weaker London forces."
    ],
    terms: ["structural isomer", "chain isomer", "position isomer", "functional group isomer"],
    examiner: ["same molecular formula", "different structural formula", "branching reduces surface contact / London forces"],
    mistake: "Drawing the same molecule twice, just bent differently. Check that the names differ.",
    questions: [
      { q: "Draw or name all structural isomers of C₅H₁₂.", marks: 3, ms: ["pentane", "2-methylbutane", "2,2-dimethylpropane"] }
    ]
  },
  "chem-alkanes.2": {
    title: "Crude oil: distillation, cracking and reforming",
    notes: [
      "Crude oil is a mixture of hydrocarbons, mostly alkanes. Fractional distillation separates it into fractions with similar boiling points: oil is heated and vaporised, and vapour rises up a column that is cooler at the top. Fractions condense at different heights.",
      "Larger molecules have stronger London forces, so higher boiling points, and condense lower down.",
      "Cracking breaks long-chain alkanes into shorter alkanes (more useful as fuels, e.g. petrol) and alkenes (used to make polymers). Catalytic cracking uses a zeolite catalyst at about 450 °C.",
      "Example: C₁₀H₂₂ → C₈H₁₈ + C₂H₄.",
      "Reforming converts straight-chain alkanes into branched alkanes and cyclic hydrocarbons (including arenes), which burn more smoothly in engines (higher octane number, less knocking)."
    ],
    terms: ["fractional distillation", "fraction", "cracking", "zeolite catalyst", "reforming", "branched", "cyclic"],
    examiner: ["separated by boiling point", "temperature gradient in column", "cracking produces shorter alkanes and alkenes", "reforming makes branched / cyclic molecules for efficient combustion"],
    mistake: "Writing that fractional distillation is a chemical reaction. It is a physical separation.",
    questions: [
      { q: "Write an equation for cracking C₁₂H₂₆ into octane and one other product.", marks: 1, ms: ["C₁₂H₂₆ → C₈H₁₈ + 2C₂H₄ (or C₈H₁₈ + C₄H₈)"] },
      { q: "Explain why cracking is carried out.", marks: 2,
        ms: ["demand for shorter alkanes / petrol is greater than supply", "alkenes produced for making polymers / chemicals"] }
    ]
  },
  "chem-alkanes.3": {
    title: "Combustion, pollutants and alternative fuels",
    notes: [
      "Complete combustion of alkanes gives carbon dioxide and water. Incomplete combustion (limited oxygen) gives carbon monoxide (toxic: binds to haemoglobin) and soot (carbon particulates).",
      "Sulfur impurities burn to form SO₂, causing acid rain. High engine temperatures make nitrogen and oxygen react to form NOx, also causing acid rain and smog. Unburnt hydrocarbons contribute to smog.",
      "Catalytic converters (platinum/rhodium) convert CO, NOx and unburnt hydrocarbons into CO₂, N₂ and H₂O, e.g. 2CO + 2NO → 2CO₂ + N₂.",
      "CO₂ is a greenhouse gas linked to climate change.",
      "Alternative fuels: biofuels (e.g. bioethanol, biodiesel) are renewable and may be close to carbon neutral, but use land needed for food and energy for farming and processing. Hydrogen produces only water when burned but must be made and stored."
    ],
    terms: ["complete combustion", "incomplete combustion", "carbon monoxide", "particulates", "NOx", "acid rain", "catalytic converter", "biofuel", "carbon neutral"],
    examiner: ["balanced combustion equation", "CO binds to haemoglobin / toxic", "NOx formed at high temperature in engine", "carbon neutral argument and its limits"],
    mistake: "Saying biofuels are completely carbon neutral. Energy for farming, fertiliser, processing and transport adds CO₂.",
    questions: [
      { q: "Write equations for the complete and incomplete (forming CO) combustion of propane.", marks: 2,
        ms: ["C₃H₈ + 5O₂ → 3CO₂ + 4H₂O", "2C₃H₈ + 7O₂ → 6CO + 8H₂O"] },
      { q: "Explain how nitrogen oxides form in a car engine.", marks: 2,
        ms: ["high temperature / spark in the engine", "provides energy for nitrogen and oxygen from the air to react"] }
    ]
  },
  "chem-alkanes.4": {
    title: "Free radical substitution",
    notes: [
      "Alkanes react with halogens in UV light, by free radical substitution.",
      "Initiation: UV light causes homolytic fission of Cl₂ into two chlorine radicals. Cl₂ → 2Cl•",
      "Propagation: Cl• + CH₄ → HCl + •CH₃, then •CH₃ + Cl₂ → CH₃Cl + Cl•. The radical is regenerated, so it is a chain reaction.",
      "Termination: two radicals join, e.g. Cl• + •CH₃ → CH₃Cl, or 2•CH₃ → C₂H₆.",
      "Problems: further substitution gives CH₂Cl₂, CHCl₃ and CCl₄, and termination gives longer chains, so a mixture of products forms and yield of the desired product is low.",
      "A radical is a species with an unpaired electron, shown with a dot.",
      "In mechanisms, homolytic fission and the movement of single electrons are shown with half-headed curly arrows (fish-hooks). Initiation: Cl–Cl → 2Cl•, drawn with one fish-hook from the bond to each Cl."
    ],
    terms: ["free radical", "homolytic fission", "initiation", "propagation", "termination", "UV light", "substitution", "fish-hook arrow"],
    examiner: ["UV light", "homolytic fission", "correct propagation steps that regenerate the radical", "termination: two radicals combine", "mixture of products"],
    mistake: "Writing H• in a propagation step. In the chlorination of methane, Cl• removes H to make HCl; H• does not form.",
    questions: [
      { q: "Write equations for the initiation and two propagation steps in the reaction of methane with chlorine.", marks: 3,
        ms: ["Cl₂ → 2Cl• (UV)", "Cl• + CH₄ → HCl + •CH₃", "•CH₃ + Cl₂ → CH₃Cl + Cl•"] },
      { q: "Explain why this reaction gives a low yield of chloromethane.", marks: 2,
        ms: ["further substitution forms CH₂Cl₂ / CHCl₃ / CCl₄", "termination produces other products such as ethane"] }
    ]
  },
  "chem-alkanes.5": {
    title: "Hazard and risk in organic chemistry",
    notes: [
      "A hazard is something that could cause harm (e.g. flammable, toxic, corrosive). A risk is the chance of harm happening in a given situation.",
      "Reduce risk by changing the method: use smaller amounts, a fume cupboard for toxic gases or volatile liquids, no naked flames for flammable organics (use a water bath or electric heater), eye protection and gloves.",
      "Many organic liquids are volatile and flammable, so heat them with a water bath or heating mantle, not a Bunsen burner.",
      "Choose less hazardous alternatives where possible.",
      "A risk assessment lists each hazard, the risk, and the control measure."
    ],
    terms: ["hazard", "risk", "flammable", "toxic", "corrosive", "fume cupboard", "risk assessment"],
    examiner: ["hazard with specific precaution", "water bath / heating mantle instead of naked flame", "fume cupboard for toxic vapours"],
    mistake: "Writing 'wear goggles' as the answer to every safety question. Give the precaution that matches the specific hazard.",
    questions: [
      { q: "Ethanol is flammable. Suggest how a mixture containing ethanol should be heated, with a reason.", marks: 2,
        ms: ["using a water bath / electric heater / heating mantle", "no naked flame that could ignite ethanol vapour"] }
    ]
  },

  /* ===================== Chemistry Unit 1: Alkenes ===================== */
  "chem-alkenes.0": {
    title: "Sigma and pi bonds",
    notes: [
      "A sigma (σ) bond forms from direct (end-on) overlap of orbitals between two nuclei. All single bonds are σ bonds.",
      "A pi (π) bond forms from sideways overlap of p orbitals above and below the bond axis.",
      "A C=C double bond is one σ bond and one π bond.",
      "The π bond is weaker than the σ bond and its electrons are exposed, so it is an area of high electron density. This makes alkenes more reactive than alkanes and attractive to electrophiles.",
      "The π bond stops rotation around the C=C bond, which causes E/Z isomerism."
    ],
    terms: ["sigma bond", "pi bond", "orbital overlap", "electron density", "restricted rotation"],
    examiner: ["σ: end-on / direct overlap", "π: sideways overlap of p orbitals", "π electrons exposed / high electron density", "π bond weaker"],
    mistake: "Saying a double bond is twice as strong as a single bond. The π bond is weaker than the σ bond.",
    questions: [
      { q: "Describe how a π bond forms and explain why alkenes are more reactive than alkanes.", marks: 3,
        ms: ["sideways overlap of p orbitals", "electron density above and below the plane / exposed", "π bond weaker / attracts electrophiles"] }
    ]
  },
  "chem-alkenes.1": {
    title: "E/Z isomerism",
    notes: [
      "Stereoisomers have the same structural formula but a different arrangement of atoms in space.",
      "E/Z isomerism needs a C=C double bond (restricted rotation) and two different groups on each carbon of the double bond.",
      "Use Cahn-Ingold-Prelog priority: on each carbon, the atom with the higher atomic number has higher priority.",
      "Z isomer: higher priority groups on the same side. E isomer: on opposite sides.",
      "Cis/trans is used when there is an H on each carbon; cis usually matches Z."
    ],
    terms: ["stereoisomer", "E/Z isomerism", "restricted rotation", "priority", "cis/trans"],
    examiner: ["restricted rotation about C=C", "two different groups on each carbon", "higher priority on same side = Z"],
    mistake: "Claiming but-1-ene has E/Z isomers. One carbon of its double bond has two hydrogens, so it does not.",
    questions: [
      { q: "Explain why but-2-ene has E/Z isomers but but-1-ene does not.", marks: 2,
        ms: ["restricted rotation about the C=C bond", "in but-1-ene one carbon of the double bond has two identical groups (two H)"] },
      { q: "In a molecule of CHCl=CHBr, the Cl and Br atoms are on opposite sides of the double bond. Is this the E or the Z isomer?", marks: 1,
        ms: ["E (Cl and Br are the higher-priority groups on each carbon and are on opposite sides)"] }
    ]
  },
  "chem-alkenes.2": {
    title: "Electrophilic addition",
    notes: [
      "An electrophile is an electron-pair acceptor, attracted to areas of high electron density such as a C=C bond.",
      "With HBr: the H–Br bond is polar (Hδ+). The π electrons attack Hδ+, the H–Br bond breaks heterolytically, and a carbocation and Br⁻ form. Br⁻ then bonds to the carbocation.",
      "With Br₂: the approaching C=C induces a dipole in Br₂; the mechanism is the same, forming a dibromoalkane.",
      "With unsymmetrical alkenes, the major product comes from the more stable carbocation. Tertiary carbocations are more stable than secondary, which are more stable than primary, because alkyl groups push electrons towards the positive carbon (positive inductive effect).",
      "Other additions: hydrogen (nickel catalyst, 150 °C) gives alkanes; steam (phosphoric acid catalyst) gives alcohols.",
      "Mechanism arrows: curly arrows start from a bond or lone pair and go to where the electrons move."
    ],
    terms: ["electrophile", "electrophilic addition", "carbocation", "heterolytic fission", "major / minor product", "inductive effect", "curly arrow"],
    examiner: ["curly arrow from C=C to Hδ+", "arrow from H–Br bond to Br", "carbocation intermediate", "arrow from Br⁻ lone pair to C⁺", "more stable (secondary / tertiary) carbocation"],
    mistake: "Starting a curly arrow from an atom or a charge. Arrows start from a bond or a lone pair.",
    questions: [
      { q: "Explain why propene reacts with HBr to give mainly 2-bromopropane.", marks: 3,
        ms: ["two possible carbocations form: primary or secondary", "secondary carbocation is more stable", "because more alkyl groups donate electron density / positive inductive effect"] },
      { q: "State the conditions needed to convert ethene to ethane.", marks: 2, ms: ["hydrogen with a nickel catalyst", "about 150 °C"] }
    ]
  },
  "chem-alkenes.3": {
    title: "Testing and oxidising alkenes",
    notes: [
      "Test for C=C: add bromine water. It changes from orange to colourless as bromine adds across the double bond. Alkanes give no change (in the dark).",
      "With bromine water, the main product is actually a bromoalcohol because water also takes part, but the colour change is the key observation.",
      "Acidified potassium manganate(VII) oxidises alkenes to diols (two OH groups). It changes from purple to colourless.",
      "Example: ethene + [O] + H₂O → ethane-1,2-diol."
    ],
    terms: ["bromine water", "decolourise", "potassium manganate(VII)", "diol", "oxidation"],
    examiner: ["orange to colourless", "purple to colourless", "diol formed"],
    mistake: "Writing 'clear' instead of 'colourless'. Clear means transparent and can be coloured.",
    questions: [
      { q: "Describe a test to distinguish cyclohexane from cyclohexene. Give the result for each.", marks: 3,
        ms: ["add bromine water and shake", "cyclohexene: orange to colourless", "cyclohexane: stays orange"] }
    ]
  },
  "chem-alkenes.4": {
    title: "Addition polymers and polymer waste",
    notes: [
      "Alkenes undergo addition polymerisation: the π bonds break and many monomers join into a long saturated chain. No other product forms.",
      "Draw a repeat unit by turning the C=C into C–C, putting the side groups on, and adding extension bonds through brackets with n.",
      "Examples: poly(ethene), poly(propene), poly(chloroethene) (PVC), poly(tetrafluoroethene) (PTFE).",
      "Polymers are unreactive and non-biodegradable because of strong C–C and C–H bonds, so they persist in landfill and oceans.",
      "Disposal options: landfill (takes up space), incineration (energy recovery, but releases CO₂ and toxic gases such as HCl from PVC, which can be removed by scrubbers), recycling (saves crude oil but needs sorting), and feedstock recycling (cracking polymers back into chemicals).",
      "Biodegradable and photodegradable polymers are being developed."
    ],
    terms: ["addition polymerisation", "monomer", "repeat unit", "non-biodegradable", "incineration", "recycling", "feedstock recycling"],
    examiner: ["repeat unit with extension bonds and n", "C=C becomes C–C", "chemically inert / non-biodegradable", "toxic gases from incineration removed by scrubbing"],
    mistake: "Leaving a double bond in the repeat unit. The polymer chain is saturated.",
    questions: [
      { q: "Draw or describe the repeat unit of poly(propene).", marks: 1, ms: ["–CH₂–CH(CH₃)– with extension bonds, in brackets with n"] },
      { q: "Give one advantage and one disadvantage of disposing of waste PVC by incineration.", marks: 2,
        ms: ["advantage: energy released can generate electricity / reduces landfill", "disadvantage: produces CO₂ / toxic HCl gas"] }
    ]
  }
});
/* END: chem-u1 */

/* LESSONS: chem-u2 */
Object.assign(LESSONS, {
  /* ===================== Chemistry Unit 2: Energetics ===================== */
  "chem-energetics1.0": {
    title: "Enthalpy changes and standard definitions",
    notes: [
      "Enthalpy change (ΔH) is the heat energy change at constant pressure. Exothermic reactions release heat (ΔH negative); endothermic reactions absorb heat (ΔH positive).",
      "Standard conditions: 100 kPa pressure, a stated temperature (usually 298 K), and substances in their standard states. Solutions are 1 mol dm⁻³.",
      "Standard enthalpy change of reaction (ΔrH°): the enthalpy change when the molar quantities in the equation react under standard conditions.",
      "Standard enthalpy change of formation (ΔfH°): when one mole of a compound is formed from its elements in their standard states under standard conditions. ΔfH° of an element is zero.",
      "Standard enthalpy change of combustion (ΔcH°): when one mole of a substance is burned completely in oxygen under standard conditions.",
      "Standard enthalpy change of neutralisation (ΔneutH°): when an acid and alkali react to form one mole of water under standard conditions.",
      "Enthalpy level diagrams show reactants and products at different heights with an arrow for ΔH.",
      "Standard enthalpy change of atomisation (ΔatH°): the enthalpy change when one mole of gaseous atoms is formed from an element in its standard state, e.g. ½Cl₂(g) → Cl(g). It is always endothermic."
    ],
    terms: ["enthalpy change", "exothermic", "endothermic", "standard conditions", "standard state", "enthalpy of formation", "enthalpy of combustion", "enthalpy of neutralisation"],
    examiner: ["one mole of compound / substance / water", "elements in standard states", "completely in oxygen", "100 kPa and 298 K"],
    mistake: "Forgetting 'one mole' or 'standard states' in definitions. Each key phrase is usually a mark.",
    questions: [
      { q: "Define standard enthalpy change of formation.", marks: 3,
        ms: ["enthalpy change when one mole of a compound is formed", "from its elements in their standard states", "under standard conditions (100 kPa, stated temperature, usually 298 K)"] },
      { q: "Write the equation that represents the standard enthalpy change of formation of ethanol, C₂H₅OH(l).", marks: 2,
        ms: ["2C(s) + 3H₂(g) + ½O₂(g) → C₂H₅OH(l)", "correct state symbols"] }
    ]
  },
  "chem-energetics1.1": {
    title: "Calorimetry",
    notes: [
      "Heat energy transferred: Q = m × c × ΔT, where m is the mass of the solution or water (in g, assume 1 cm³ = 1 g), c is the specific heat capacity (4.18 J g⁻¹ K⁻¹), and ΔT is the temperature change.",
      "ΔH = −Q ÷ moles of the limiting reactant (in kJ mol⁻¹, so divide Q by 1000). Add a negative sign if the temperature rose (exothermic).",
      "For reactions in solution, use a polystyrene cup with a lid. Record temperatures before and after mixing, ideally plotting temperature against time and extrapolating back to the time of mixing to correct for heat loss.",
      "For combustion, burn fuel under a copper can of water and measure mass of fuel burned and temperature rise.",
      "Errors: heat loss to surroundings (biggest error; values are less exothermic than data book values), incomplete combustion, evaporation of fuel, heat capacity of the container ignored."
    ],
    terms: ["calorimetry", "specific heat capacity", "Q = mcΔT", "polystyrene cup", "extrapolation", "heat loss"],
    examiner: ["mass of solution not mass of solid", "divide by moles of limiting reagent", "negative sign for exothermic", "heat loss to surroundings", "incomplete combustion"],
    mistake: "Using the mass of the fuel in Q = mcΔT. The mass is the water (or solution) being heated.",
    questions: [
      { q: "50.0 cm³ of 1.00 mol dm⁻³ HCl reacted with 50.0 cm³ of 1.00 mol dm⁻³ NaOH. The temperature rose by 6.5 °C. Calculate ΔneutH.", marks: 3,
        ms: ["Q = 100 × 4.18 × 6.5 = 2717 J", "moles of water = 0.0500", "ΔH = −2.717 ÷ 0.0500 = −54.3 kJ mol⁻¹"] },
      { q: "Give two reasons why a value of ΔcH from a spirit burner experiment is less exothermic than the data book value.", marks: 2,
        ms: ["heat lost to the surroundings", "incomplete combustion", "evaporation of fuel from the wick", "heat absorbed by the can / not under standard conditions"] }
    ]
  },
  "chem-energetics1.2": {
    title: "Hess's law",
    notes: [
      "Hess's law: the enthalpy change for a reaction is independent of the route taken, provided the starting and finishing conditions are the same.",
      "Using enthalpies of formation: ΔrH = ΣΔfH(products) − ΣΔfH(reactants).",
      "Using enthalpies of combustion: ΔrH = ΣΔcH(reactants) − ΣΔcH(products).",
      "Draw a cycle: reactants at the top, products on the other side, and elements (for formation) or combustion products (for combustion) at the bottom. Follow arrows; going against an arrow means changing the sign.",
      "Multiply each value by the number of moles in the equation.",
      "Hess's law lets you find enthalpy changes that cannot be measured directly, e.g. the formation of methane, or the conversion of anhydrous to hydrated copper sulfate.",
      "Core practical 2 uses Hess's law to find an enthalpy change that cannot be measured directly, e.g. the decomposition of potassium hydrogencarbonate (2KHCO3 → K₂CO₃ + CO₂ + H₂O). Measure the temperature change for the reaction of KHCO₃ with excess HCl and of K₂CO₃ with excess HCl, find each ΔH = −mcΔT ÷ moles, then combine them in a Hess cycle."
    ],
    terms: ["Hess's law", "energy cycle", "route independent"],
    examiner: ["correct cycle with arrows", "multiply by stoichiometric numbers", "products − reactants (formation)", "reactants − products (combustion)"],
    mistake: "Forgetting that ΔfH of an element (such as O₂) is zero, or forgetting to multiply by the number of moles.",
    questions: [
      { q: "Calculate ΔrH for CH₄ + 2O₂ → CO₂ + 2H₂O using ΔfH values: CH₄ −75, CO₂ −394, H₂O(l) −286 kJ mol⁻¹.", marks: 2,
        ms: ["[−394 + 2(−286)] − [−75]", "= −891 kJ mol⁻¹"] },
      { q: "State Hess's law.", marks: 1,
        ms: ["the enthalpy change of a reaction is independent of the route taken (if initial and final conditions are the same)"] }
    ]
  },
  "chem-energetics1.3": {
    title: "Bond enthalpies",
    notes: [
      "Bond enthalpy: the energy needed to break one mole of a particular bond in gaseous molecules. Bond breaking is endothermic; bond making is exothermic.",
      "Mean bond enthalpy is an average over many different compounds, because the exact value depends on the environment of the bond.",
      "ΔH = Σ(bonds broken) − Σ(bonds made).",
      "Values calculated from mean bond enthalpies differ from data book values because mean values are averages, and because bond enthalpies apply to gases; if some substances are liquids, extra energy is involved in changing state."
    ],
    terms: ["bond enthalpy", "mean bond enthalpy", "bond breaking", "bond making"],
    examiner: ["energy to break one mole of bonds in gaseous molecules", "average over a range of compounds", "bonds broken − bonds made", "substances not gaseous"],
    mistake: "Doing 'bonds made − bonds broken'. It is bonds broken minus bonds made.",
    questions: [
      { q: "Calculate ΔH for H₂ + Cl₂ → 2HCl. Bond enthalpies: H–H 436, Cl–Cl 243, H–Cl 432 kJ mol⁻¹.", marks: 2,
        ms: ["broken: 436 + 243 = 679; made: 2 × 432 = 864", "679 − 864 = −185 kJ mol⁻¹"] },
      { q: "Explain why ΔcH of methane calculated from mean bond enthalpies is different from the data book value.", marks: 2,
        ms: ["mean bond enthalpies are averages over many compounds", "water is a liquid under standard conditions, but bond enthalpies apply to gases"] }
    ]
  },

  /* ===================== Chemistry Unit 2: Intermolecular Forces ===================== */
  "chem-imf.0": {
    title: "Types of intermolecular force",
    notes: [
      "London forces (instantaneous dipole-induced dipole) exist between all molecules. Electrons move randomly, creating a temporary dipole that induces a dipole in a neighbouring molecule. Strength increases with more electrons and with greater surface contact.",
      "Permanent dipole-dipole forces occur between polar molecules (δ+ end of one attracts δ− end of another), in addition to London forces.",
      "Hydrogen bonds are the strongest intermolecular force. They form between a hydrogen atom bonded to N, O or F (very electronegative, making H strongly δ+) and a lone pair on an N, O or F atom of another molecule.",
      "In a hydrogen bond, the H, the lone pair and the atom are in a straight line (about 180°).",
      "All intermolecular forces are much weaker than covalent bonds."
    ],
    terms: ["London forces", "instantaneous dipole", "induced dipole", "permanent dipole", "hydrogen bond", "lone pair"],
    examiner: ["electrons move creating instantaneous dipole", "induces a dipole in neighbouring molecule", "H bonded to N, O or F", "lone pair on N, O or F", "more electrons, stronger London forces"],
    mistake: "Drawing a hydrogen bond to the H of the same molecule, or using C–H as the donor. The H must be bonded to N, O or F.",
    questions: [
      { q: "Explain how London forces arise between molecules.", marks: 3,
        ms: ["electrons move / uneven distribution at an instant", "creates an instantaneous dipole", "induces a dipole in a neighbouring molecule, causing attraction"] },
      { q: "Explain why hydrogen bonds form between water molecules.", marks: 2,
        ms: ["O is very electronegative so O–H is very polar / H is strongly δ+", "H attracted to a lone pair on the O of another molecule"] }
    ]
  },
  "chem-imf.1": {
    title: "Boiling points and solubility",
    notes: [
      "Boiling a simple molecular substance overcomes intermolecular forces, not covalent bonds. Stronger forces mean higher boiling points.",
      "Alkanes: boiling point increases with chain length (more electrons, stronger London forces). Branched isomers boil lower (less surface contact).",
      "Hydrogen halides: HF has an unusually high boiling point because of hydrogen bonding; HCl to HI increase because of more electrons (London forces dominate).",
      "Water has a high boiling point for its size because each molecule can form two hydrogen bonds. Ice is less dense than water because hydrogen bonds hold molecules in an open lattice.",
      "Solubility: substances dissolve when the new attractions with the solvent are similar in strength to those broken. Alcohols dissolve in water by forming hydrogen bonds; solubility falls as the hydrocarbon chain gets longer. Non-polar substances dissolve in non-polar solvents.",
      "Halogenoalkanes are polar but cannot form hydrogen bonds with water, so they are only slightly soluble in water. Non-polar or weakly polar substances dissolve in non-aqueous solvents that have similar intermolecular forces (like dissolves like)."
    ],
    terms: ["boiling point", "surface contact", "hydrogen bonding", "solubility", "polar solvent", "non-polar solvent"],
    examiner: ["more electrons so stronger London forces", "more energy needed to overcome", "hydrogen bonds in HF / water", "hydrogen bonds form with water"],
    mistake: "Saying covalent bonds break when a liquid boils. Only intermolecular forces are overcome.",
    questions: [
      { q: "Explain why the boiling point of HF is higher than that of HCl, but HI boils higher than HCl.", marks: 3,
        ms: ["HF has hydrogen bonds between molecules", "hydrogen bonds stronger than forces in HCl", "HI has more electrons so stronger London forces than HCl"] },
      { q: "Explain why ethanol is soluble in water but hexane is not.", marks: 2,
        ms: ["ethanol forms hydrogen bonds with water molecules", "hexane is non-polar / cannot form hydrogen bonds, so cannot overcome hydrogen bonds between water molecules"] }
    ]
  },

  /* ===================== Chemistry Unit 2: Redox Chemistry and Groups 1, 2 and 7 ===================== */
  "chem-groups.0": {
    title: "Oxidation numbers and half-equations",
    notes: [
      "Oxidation is loss of electrons or an increase in oxidation number. Reduction is gain of electrons or a decrease in oxidation number.",
      "Rules: elements are 0; oxidation numbers in a compound add to zero (or to the charge on an ion); O is usually −2 (−1 in peroxides); H is usually +1 (−1 in metal hydrides); F is always −1; Group 1 is +1, Group 2 is +2.",
      "Use Roman numerals in names: iron(III) chloride, manganate(VII).",
      "Half-equations: balance the element, balance O with H₂O, balance H with H⁺, then balance charge with electrons. E.g. MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.",
      "Combine half-equations by multiplying so the electrons cancel.",
      "Disproportionation: the same element is both oxidised and reduced in one reaction."
    ],
    terms: ["oxidation", "reduction", "oxidation number", "oxidising agent", "reducing agent", "half-equation", "disproportionation"],
    examiner: ["change in oxidation number with values", "electrons balanced", "species and charges balanced", "oxidising agent is reduced"],
    mistake: "Mixing up the agent and what happens to it. An oxidising agent gets reduced.",
    questions: [
      { q: "Give the oxidation number of chromium in Cr₂O₇²⁻.", marks: 1, ms: ["+6"] },
      { q: "Combine Fe²⁺ → Fe³⁺ + e⁻ and MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O into an overall equation.", marks: 2,
        ms: ["multiply the iron half-equation by 5", "MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺"] }
    ]
  },
  "chem-groups.1": {
    title: "Groups 1 and 2: reactions and trends",
    notes: [
      "Down Group 2, atomic radius increases and first ionisation energy decreases, so the elements become more reactive (outer electrons lost more easily).",
      "With water: Mg reacts very slowly with cold water but burns in steam to give MgO + H₂. Ca, Sr and Ba react with cold water increasingly vigorously, forming hydroxides and hydrogen: Ca + 2H₂O → Ca(OH)₂ + H₂.",
      "With oxygen: burn to form white oxides, MO.",
      "Solubility of hydroxides increases down the group (Mg(OH)₂ sparingly soluble; Ba(OH)₂ soluble), so solutions become more alkaline.",
      "Solubility of sulfates decreases down the group (BaSO₄ insoluble). This is the basis of the sulfate test: add acidified barium chloride; a white precipitate shows sulfate ions.",
      "Group 2 oxides and hydroxides are bases: they neutralise acids. Uses: Mg(OH)₂ in indigestion remedies, Ca(OH)₂ to neutralise acidic soil.",
      "Group 1 (Li, Na, K) react with water to give a hydroxide and hydrogen, e.g. 2Na + 2H₂O → 2NaOH + H₂. Reactivity increases down the group: lithium fizzes steadily, sodium melts into a ball and moves around, potassium burns with a lilac flame. They burn in oxygen (lithium gives Li₂O) and react with chlorine to form white chlorides, e.g. 2Na + Cl₂ → 2NaCl.",
      "Group 2 metals react with chlorine to form chlorides, e.g. Mg + Cl₂ → MgCl₂. Group 1 and 2 oxides and hydroxides react with dilute acids to form a salt and water, e.g. MgO + 2HCl → MgCl₂ + H₂O."
    ],
    terms: ["reactivity", "hydroxide solubility", "sulfate solubility", "alkaline", "barium sulfate"],
    examiner: ["outer electrons further from nucleus / more shielding", "less energy to remove electrons", "hydroxides more soluble down group", "sulfates less soluble down group"],
    mistake: "Swapping the hydroxide and sulfate solubility trends. Hydroxides: more soluble down. Sulfates: less soluble down.",
    questions: [
      { q: "Explain why reactivity increases down Group 2.", marks: 3,
        ms: ["atomic radius increases / more shells", "more shielding", "outer electrons less strongly attracted, so ionisation energy decreases and electrons are lost more easily"] },
      { q: "Write an equation for the reaction of strontium with water.", marks: 1,
        ms: ["Sr + 2H₂O → Sr(OH)₂ + H₂"] }
    ]
  },
  "chem-groups.2": {
    title: "Thermal stability and flame tests",
    notes: [
      "Group 2 carbonates decompose on heating: MCO₃ → MO + CO₂. Group 2 nitrates decompose: 2M(NO₃)₂ → 2MO + 4NO₂ + O₂ (brown gas seen).",
      "Thermal stability increases down Group 2. Smaller cations with a higher charge density (e.g. Mg²⁺) polarise the large carbonate or nitrate ion more, distorting its electron cloud and weakening its bonds, so it decomposes more easily.",
      "Group 1 compounds are more stable than Group 2 (lower charge, less polarising). Most Group 1 carbonates do not decompose at Bunsen temperatures (except Li₂CO₃). Group 1 nitrates (except LiNO₃) decompose to the nitrite and oxygen: 2NaNO₃ → 2NaNO₂ + O₂.",
      "Flame tests: dip a clean nichrome wire (cleaned in concentrated HCl) into the sample, hold in a blue flame. Li red, Na yellow-orange, K lilac, Ca orange-red (brick red), Sr red (crimson), Ba pale green.",
      "Colours arise because heat excites electrons to higher energy levels; when they fall back, they emit light of particular frequencies.",
      "Tests for the gases given off: oxygen relights a glowing splint; nitrogen dioxide is a brown, acidic gas; carbon dioxide turns limewater milky."
    ],
    terms: ["thermal decomposition", "thermal stability", "polarisation", "charge density", "flame test"],
    examiner: ["smaller cation / higher charge density", "polarises the anion / distorts the electron cloud", "weakens bonds in the anion", "electrons excited, emit light as they return"],
    mistake: "Saying the electrons 'burn' or that colour comes from electrons gaining energy. The light is emitted when electrons fall back.",
    questions: [
      { q: "Explain why magnesium carbonate decomposes at a lower temperature than barium carbonate.", marks: 3,
        ms: ["Mg²⁺ is smaller with a higher charge density", "polarises / distorts the carbonate ion electron cloud more", "weakens C–O bonds so it decomposes more easily"] },
      { q: "Explain how a flame test produces a colour.", marks: 2,
        ms: ["electrons absorb energy and are promoted to higher energy levels", "they fall back and release energy as light of a specific frequency / colour"] }
    ]
  },
  "chem-groups.3": {
    title: "Group 7: trends and reactions",
    notes: [
      "Halogens exist as diatomic molecules. Down the group: fluorine (pale yellow gas), chlorine (green gas), bromine (red-brown liquid), iodine (grey-black solid, purple vapour). Boiling points increase because of stronger London forces (more electrons).",
      "Electronegativity and oxidising power decrease down the group: atoms are larger, so the incoming electron is further from the nucleus and more shielded.",
      "Displacement: a more reactive halogen oxidises halide ions of a less reactive halogen. Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. In water bromine is orange-yellow, iodine brown; in cyclohexane bromine is orange, iodine purple.",
      "Disproportionation of chlorine in water: Cl₂ + H₂O ⇌ HCl + HClO (chlorine goes from 0 to −1 and +1). Used to kill bacteria in water treatment.",
      "With cold dilute NaOH: Cl₂ + 2NaOH → NaCl + NaClO + H₂O (bleach). With hot concentrated NaOH, chlorate(V) forms: 3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O.",
      "Predict the properties of fluorine and astatine from the trends: fluorine is a pale yellow gas and the strongest oxidising agent; astatine would be a black solid, the weakest oxidising agent, and its silver salt would be insoluble in concentrated ammonia."
    ],
    terms: ["halogen", "halide", "displacement", "oxidising power", "disproportionation", "chlorate(I)"],
    examiner: ["larger atom / more shielding so less attraction for an extra electron", "more reactive halogen displaces less reactive", "chlorine oxidised and reduced", "colours in organic solvent"],
    mistake: "Writing that chlorine 'displaces bromine' when you mean bromide ions. It displaces (oxidises) bromide ions to bromine.",
    questions: [
      { q: "Chlorine water is added to potassium iodide solution, then cyclohexane is added and shaken. Describe what you would see and write an ionic equation.", marks: 3,
        ms: ["solution turns brown", "cyclohexane layer turns purple", "Cl₂ + 2I⁻ → 2Cl⁻ + I₂"] },
      { q: "Explain why the reaction of chlorine with water is a disproportionation.", marks: 2,
        ms: ["chlorine changes from 0 to −1 in HCl (reduced)", "and from 0 to +1 in HClO (oxidised)"] }
    ]
  },
  "chem-groups.4": {
    title: "Halides: sulfuric acid and silver nitrate",
    notes: [
      "Reducing power of halide ions increases down the group (larger ions lose electrons more easily).",
      "With concentrated sulfuric acid: NaCl gives HCl only (steamy fumes); no redox. NaBr gives HBr, then Br⁻ reduces H₂SO₄ to SO₂, giving orange-brown Br₂ fumes. NaI gives HI, then reduces H₂SO₄ to SO₂, S (yellow solid) and H₂S (bad egg smell), with purple/black iodine.",
      "Silver nitrate test: dissolve the sample, add dilute nitric acid (removes carbonate and other ions that could form precipitates), then silver nitrate solution.",
      "Results: chloride white precipitate (AgCl), soluble in dilute ammonia. Bromide cream precipitate (AgBr), soluble in concentrated ammonia. Iodide yellow precipitate (AgI), insoluble in concentrated ammonia.",
      "Ag⁺(aq) + X⁻(aq) → AgX(s).",
      "Hydrogen halides are colourless gases that dissolve in water to form acids (e.g. HCl → hydrochloric acid, steamy fumes in moist air). With ammonia gas they form white smoke of an ammonium halide: NH₃(g) + HCl(g) → NH₄Cl(s). This is a test for HCl."
    ],
    terms: ["reducing power", "concentrated sulfuric acid", "silver nitrate", "precipitate", "ammonia solubility"],
    examiner: ["nitric acid added first to remove carbonate ions", "white / cream / yellow precipitates", "solubility in dilute / concentrated ammonia", "iodide reduces S from +6 to −2 in H₂S"],
    mistake: "Using hydrochloric acid to acidify before adding silver nitrate. That adds chloride ions and gives a false positive.",
    questions: [
      { q: "Describe the test, with results, to distinguish between solutions of sodium chloride and sodium bromide.", marks: 4,
        ms: ["add dilute nitric acid then silver nitrate solution", "chloride gives white precipitate, bromide gives cream precipitate", "add dilute ammonia: AgCl dissolves", "AgBr only dissolves in concentrated ammonia"] },
      { q: "Explain why iodide ions reduce sulfuric acid further than bromide ions do.", marks: 2,
        ms: ["iodide ion is larger / outer electrons further from nucleus and more shielded", "so it loses electrons more easily / is a stronger reducing agent"] }
    ]
  },
  "chem-groups.5": {
    title: "Acid-base titrations (CP3, CP4) and tests for ions",
    notes: [
      "Core practical 3: find the concentration of hydrochloric acid by titrating it against a standard alkali (e.g. sodium hydroxide or sodium carbonate solution of known concentration), using a suitable indicator.",
      "Core practical 4: prepare a standard solution from a solid acid (e.g. sulfamic acid). Weigh it accurately by difference, dissolve it in distilled water in a beaker, transfer the solution and all the washings to a volumetric flask, make up to the mark (bottom of the meniscus on the line) and invert to mix. Then use it to find the concentration of a sodium hydroxide solution by titration.",
      "Indicators: methyl orange (red in acid, yellow in alkali, orange at the end point) and phenolphthalein (colourless in acid, pink in alkali). For a strong acid with a strong base either works; use methyl orange with sodium carbonate.",
      "Minimising uncertainty: use a volumetric pipette and a burette, read the bottom of the meniscus at eye level, aim for titres of about 20–25 cm³ so the percentage uncertainty is small, and repeat until titres are concordant (within 0.20 cm³). The overall percentage uncertainty is the sum of the percentage uncertainties of the balance, flask, pipette and burette.",
      "Tests for ions: carbonate and hydrogencarbonate ions fizz with dilute acid, giving CO₂, which turns limewater cloudy; sulfate ions give a white precipitate of barium sulfate with acidified barium chloride; ammonium ions release ammonia when warmed with sodium hydroxide, which turns damp red litmus blue and forms white smoke with HCl fumes."
    ],
    terms: ["standard solution", "volumetric flask", "weighing by difference", "concordant titres", "methyl orange", "phenolphthalein", "percentage uncertainty", "limewater"],
    examiner: ["weigh by difference", "transfer washings to the volumetric flask", "make up to the mark and invert to mix", "concordant titres within 0.20 cm³", "acidified barium chloride gives a white precipitate", "damp red litmus turns blue"],
    mistake: "Forgetting to rinse the beaker and transfer the washings to the volumetric flask. Some solute is lost, so the standard solution is weaker than calculated.",
    questions: [
      { q: "1.30 g of sulfamic acid, H₂NSO₃H (Mr 97.1), was dissolved and made up to 250 cm³. 25.0 cm³ of this solution neutralised 22.40 cm³ of NaOH. Sulfamic acid is monoprotic. Calculate the concentration of the NaOH.", marks: 3,
        ms: ["moles in 250 cm³ = 1.30 ÷ 97.1 = 0.01339 mol", "moles in 25.0 cm³ = 1.339 × 10⁻³ mol = moles of NaOH", "1.339 × 10⁻³ ÷ 0.02240 = 0.0598 mol dm⁻³"] },
      { q: "Describe a test to show that a white solid contains ammonium ions.", marks: 2,
        ms: ["warm with sodium hydroxide solution", "gas turns damp red litmus paper blue / forms white smoke with HCl fumes"] },
      { q: "A titre is 23.50 cm³. Each burette reading has an uncertainty of ±0.05 cm³. Calculate the percentage uncertainty in the titre.", marks: 1,
        ms: ["0.10 ÷ 23.50 × 100 = 0.43%"] }
    ]
  },

  /* ===================== Chemistry Unit 2: Introduction to Kinetics and Equilibria ===================== */
  "chem-kin-eq1.0": {
    title: "Collision theory and Maxwell-Boltzmann",
    notes: [
      "For a reaction to happen, particles must collide with enough energy (at least the activation energy, Ea) and in the correct orientation.",
      "The Maxwell-Boltzmann distribution shows the number of molecules with each energy. It starts at the origin, has a peak (most probable energy), and never touches the energy axis at high energy. The area under the curve is the total number of molecules.",
      "Only molecules with energy ≥ Ea (to the right of Ea on the graph) can react.",
      "At a higher temperature, the curve flattens and the peak moves to the right, with the same area. Many more molecules have energy ≥ Ea."
    ],
    terms: ["collision theory", "activation energy", "Maxwell-Boltzmann distribution", "most probable energy", "successful collision"],
    examiner: ["energy ≥ activation energy", "correct orientation", "curve starts at origin and does not touch the x-axis", "same area at higher temperature, peak lower and to the right"],
    mistake: "Drawing the high-temperature curve with a higher peak or a larger area. The peak is lower and the area stays the same.",
    questions: [
      { q: "Describe how the Maxwell-Boltzmann curve changes at a higher temperature.", marks: 3,
        ms: ["peak moves to the right / higher energy", "peak is lower", "area under the curve stays the same / more molecules at high energy"] }
    ]
  },
  "chem-kin-eq1.1": {
    title: "Factors affecting rate",
    notes: [
      "Concentration (or pressure for gases): more particles in the same volume, so more frequent collisions, so more successful collisions per second.",
      "Surface area: smaller pieces expose more particles, so more frequent collisions.",
      "Temperature: particles have more kinetic energy. The main effect is that a much greater proportion of collisions have energy ≥ Ea. Collisions are also slightly more frequent.",
      "Catalysts provide an alternative reaction pathway with a lower activation energy, so more particles have energy ≥ Ea. They are not used up. Mark the lower Ea on the Maxwell-Boltzmann graph; the curve does not change.",
      "Catalysts are important industrially: lower temperatures and energy costs, and more sustainable processes.",
      "A reaction profile for a reaction with an intermediate has two humps: the intermediate sits in the dip between them, and the higher hump is the overall activation energy.",
      "Measuring rate: the initial rate is the gradient of the tangent at t = 0 on a concentration–time graph. For 'clock' or 'time to a fixed point' experiments, rate is proportional to 1/time."
    ],
    terms: ["rate of reaction", "frequency of collisions", "catalyst", "alternative pathway", "lower activation energy"],
    examiner: ["more frequent successful collisions", "greater proportion of molecules with energy ≥ Ea", "alternative route with lower activation energy", "catalyst not used up"],
    mistake: "Saying a catalyst gives particles more energy. It lowers the activation energy instead.",
    questions: [
      { q: "Explain why increasing temperature increases the rate of reaction.", marks: 3,
        ms: ["particles have more kinetic energy", "a greater proportion of collisions have energy ≥ activation energy", "more frequent successful collisions"] },
      { q: "Explain how a catalyst increases the rate of reaction, referring to the Maxwell-Boltzmann distribution.", marks: 3,
        ms: ["provides an alternative pathway with a lower activation energy", "Ea marked further left on the distribution", "a greater proportion of molecules have energy ≥ Ea"] }
    ]
  },
  "chem-kin-eq1.2": {
    title: "Dynamic equilibrium and Le Chatelier",
    notes: [
      "Dynamic equilibrium: in a closed system, the forward and reverse reactions occur at the same rate, so concentrations stay constant.",
      "Le Chatelier's principle: if a change is made to a system at equilibrium, the position of equilibrium moves to oppose the change.",
      "Concentration: adding a reactant moves equilibrium to the right, using it up.",
      "Pressure: increasing pressure moves equilibrium to the side with fewer gas molecules.",
      "Temperature: increasing temperature moves equilibrium in the endothermic direction.",
      "Catalysts do not change the position of equilibrium. They speed up forward and reverse reactions equally, so equilibrium is reached faster."
    ],
    terms: ["dynamic equilibrium", "closed system", "position of equilibrium", "Le Chatelier's principle"],
    examiner: ["rate of forward reaction equals rate of reverse reaction", "concentrations remain constant", "moves to oppose the change", "fewer moles of gas", "endothermic direction"],
    mistake: "Saying concentrations of reactants and products are equal at equilibrium. They are constant, not equal.",
    questions: [
      { q: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92 kJ mol⁻¹. Explain the effect on the yield of ammonia of increasing the pressure and of increasing the temperature.", marks: 4,
        ms: ["higher pressure: equilibrium moves right", "because fewer moles of gas on the right (2 vs 4)", "higher temperature: equilibrium moves left / lower yield", "because the forward reaction is exothermic / reverse is endothermic"] }
    ]
  },
  "chem-kin-eq1.3": {
    title: "Industrial compromise conditions",
    notes: [
      "Industrial conditions balance yield, rate, cost and safety.",
      "Haber process (ammonia): about 450 °C, 200 atm, iron catalyst. A lower temperature would give a higher yield but too slow a rate. A higher pressure would give more yield but costs more to build and run and is more dangerous.",
      "Contact process (sulfuric acid): 2SO₂ + O₂ ⇌ 2SO₃, exothermic; about 450 °C, 1–2 atm, vanadium(V) oxide catalyst. High conversion is achieved even at low pressure, so higher pressure is not worth the cost.",
      "Unreacted gases are recycled, so overall conversion is high even if the yield per pass is low.",
      "Sustainability: catalysts reduce energy use; atom economy and recycling reduce waste."
    ],
    terms: ["compromise temperature", "compromise pressure", "yield", "rate", "recycling unreacted gases"],
    examiner: ["low temperature gives higher yield but rate too slow", "high pressure expensive / dangerous", "catalyst increases rate", "unreacted gases recycled"],
    mistake: "Saying the catalyst increases yield. It increases rate only.",
    questions: [
      { q: "Explain why a temperature of about 450 °C is used in the Haber process even though a lower temperature gives a higher yield.", marks: 3,
        ms: ["forward reaction exothermic so lower temperature gives a higher equilibrium yield", "but rate would be too slow", "450 °C is a compromise giving acceptable yield at a reasonable rate"] }
    ]
  },

  /* ===================== Chemistry Unit 2: Halogenoalkanes, Alcohols and Spectra ===================== */
  "chem-halo-alc.0": {
    title: "Halogenoalkanes: substitution and elimination",
    notes: [
      "Halogenoalkanes are classified as primary, secondary or tertiary by the number of carbons attached to the carbon bearing the halogen.",
      "The C–X bond is polar (Cδ+), so nucleophiles (electron-pair donors with a lone pair) attack the carbon.",
      "Nucleophilic substitution with aqueous NaOH (heat under reflux) gives an alcohol. With KCN in ethanol, it gives a nitrile (one more carbon). With excess ammonia in ethanol, heated in a sealed tube, it gives an amine.",
      "Elimination: with ethanolic KOH (hot, alcoholic), OH⁻ acts as a base, removing H⁺ and forming an alkene.",
      "Rate of hydrolysis: C–I > C–Br > C–Cl. Bond enthalpy, not polarity, decides this: the C–I bond is weakest and breaks most easily. Test by adding silver nitrate in ethanol to each halogenoalkane in a water bath and timing the precipitate.",
      "Primary halogenoalkanes react mostly by an SN2 mechanism (one step); tertiary by SN1 (carbocation intermediate). (The names SN1 and SN2 are examined in Unit 4, not Unit 2.)",
      "Core practical 5: compare rates of hydrolysis. Warm equal volumes of 1-chlorobutane, 1-bromobutane and 1-iodobutane with ethanol and aqueous silver nitrate in a water bath, and time how long a precipitate takes to appear (white AgCl, cream AgBr, yellow AgI). Ethanol is used because halogenoalkanes do not dissolve in water. Repeat with a primary, secondary and tertiary isomer (e.g. of bromobutane): tertiary reacts fastest. In Unit 2 you need these trends; the SN1/SN2 mechanisms are covered in detail later."
    ],
    terms: ["halogenoalkane", "primary / secondary / tertiary", "nucleophile", "nucleophilic substitution", "elimination", "reflux", "SN1", "SN2"],
    examiner: ["aqueous for substitution, ethanolic for elimination", "nucleophile attacks δ+ carbon", "C–I bond weakest / lowest bond enthalpy", "precipitate forms fastest with iodoalkane"],
    mistake: "Explaining the reactivity order with bond polarity. C–Cl is the most polar, but C–I reacts fastest because it is the weakest bond.",
    questions: [
      { q: "Explain why 1-iodobutane hydrolyses faster than 1-chlorobutane.", marks: 2,
        ms: ["C–I bond has a lower bond enthalpy / is weaker than C–Cl", "so less energy needed to break it"] },
      { q: "State the reagent and conditions to convert 2-bromopropane into propene.", marks: 2,
        ms: ["KOH / NaOH dissolved in ethanol", "heat (under reflux)"] }
    ]
  },
  "chem-halo-alc.1": {
    title: "Alcohols: classification and reactions",
    notes: [
      "Alcohols are classified as primary, secondary or tertiary by the number of carbons attached to the carbon bearing the OH group.",
      "Combustion: alcohols burn to give CO₂ and H₂O.",
      "Oxidation with acidified potassium dichromate(VI) (orange → green): primary alcohols give aldehydes (distil immediately) then carboxylic acids (heat under reflux with excess oxidant). Secondary alcohols give ketones. Tertiary alcohols are not oxidised.",
      "Halogenation: with PCl₅ at room temperature, steamy fumes of HCl form (a test for OH). Concentrated HCl converts tertiary alcohols to chloroalkanes. With KBr and 50% concentrated sulfuric acid (which makes HBr), alcohols give bromoalkanes. With red phosphorus and iodine (forming PI₃) they give iodoalkanes.",
      "Dehydration: heating with concentrated phosphoric acid (or passing vapour over hot alumina) eliminates water to give an alkene.",
      "Sodium reacts with alcohols to give sodium alkoxide and hydrogen.",
      "Core practical 6: shake 2-methylpropan-2-ol with concentrated hydrochloric acid in a separating funnel (release the pressure). Run off the aqueous layer, wash the organic layer with sodium hydrogencarbonate solution to remove acid, dry with anhydrous sodium sulfate, then distil and collect the 2-chloro-2-methylpropane at about 51 °C.",
      "Core practical 7: oxidise propan-1-ol with acidified potassium dichromate(VI). Distil immediately to collect propanal; heat under reflux with excess oxidant to make propanoic acid. Test the products: the aldehyde gives a brick-red precipitate with Benedict's or Fehling's solution (and a silver mirror with Tollens'), and the acid fizzes with sodium hydrogencarbonate."
    ],
    terms: ["primary / secondary / tertiary alcohol", "oxidation", "acidified potassium dichromate(VI)", "distillation", "reflux", "dehydration", "PCl₅"],
    examiner: ["orange to green", "distil to get aldehyde", "reflux to get carboxylic acid", "tertiary not oxidised", "steamy fumes with PCl₅"],
    mistake: "Writing that the dichromate turns from green to orange. It is reduced from orange Cr₂O₇²⁻ to green Cr³⁺.",
    questions: [
      { q: "Describe how propan-1-ol can be oxidised to (a) propanal and (b) propanoic acid.", marks: 4,
        ms: ["acidified potassium dichromate(VI)", "(a) heat and distil off the aldehyde as it forms", "(b) heat under reflux", "with excess oxidising agent"] },
      { q: "Explain how you could distinguish between butan-2-ol and 2-methylpropan-2-ol.", marks: 2,
        ms: ["warm with acidified potassium dichromate(VI)", "butan-2-ol (secondary) turns it from orange to green; tertiary stays orange"] }
    ]
  },
  "chem-halo-alc.2": {
    title: "Mass spectrometry of organic compounds",
    notes: [
      "The molecular ion peak (M⁺) is the peak with the highest m/z (ignoring small M+1 peaks from carbon-13). It gives the Mr.",
      "The molecular ion can fragment into a positive ion and a radical. Only positive ions are detected.",
      "Common fragments: m/z 15 (CH₃⁺), 29 (C₂H₅⁺ or CHO⁺), 43 (C₃H₇⁺ or CH₃CO⁺), 31 (CH₂OH⁺, typical of primary alcohols), 45 (COOH⁺).",
      "Isomers can be told apart by their fragmentation patterns, e.g. pentan-2-one gives a peak at 43 (CH₃CO⁺), while pentan-3-one gives a peak at 57 (C₂H₅CO⁺).",
      "Equation for fragmentation: M⁺• → X⁺ + Y•."
    ],
    terms: ["molecular ion", "fragmentation", "m/z", "base peak", "radical"],
    examiner: ["molecular ion peak at highest m/z gives Mr", "fragment ion is positive", "identify fragment with correct formula and charge"],
    mistake: "Writing fragments without a positive charge. Only charged fragments are detected and the + is needed.",
    questions: [
      { q: "The mass spectrum of a compound has a molecular ion at m/z = 58 and a large peak at m/z = 43. Suggest the identity of the fragment at 43 and a possible structure for the compound.", marks: 2,
        ms: ["CH₃CO⁺ (or C₃H₇⁺)", "propanone, CH₃COCH₃ (or butane)"] }
    ]
  },
  "chem-halo-alc.3": {
    title: "Infrared spectroscopy",
    notes: [
      "Bonds absorb infrared radiation at particular frequencies, making them vibrate (stretch or bend). Absorption is shown as a downward peak at a particular wavenumber (cm⁻¹).",
      "Key absorptions: O–H in alcohols, broad at 3200–3600; O–H in carboxylic acids, very broad at 2500–3300; C=O, strong and sharp at 1680–1750; C–H at 2850–3000; N–H at 3300–3500.",
      "Use IR to identify functional groups, and to follow reactions, e.g. oxidation of an alcohol: the broad O–H disappears and a C=O peak appears.",
      "The fingerprint region (below 1500 cm⁻¹) is unique to each compound; compare it with a database to identify a substance.",
      "Greenhouse gases (CO₂, H₂O, CH₄) absorb IR, which is linked to global warming."
    ],
    terms: ["infrared spectroscopy", "wavenumber", "bond vibration", "absorption", "fingerprint region"],
    examiner: ["absorption at a named wavenumber range", "linked to the correct bond", "broad O–H", "C=O around 1700 cm⁻¹"],
    mistake: "Quoting a peak but not saying which bond causes it. Link each wavenumber to its bond.",
    questions: [
      { q: "An alcohol is oxidised. The product's IR spectrum has a strong peak at 1720 cm⁻¹ and no broad peak at 3200–3600 cm⁻¹. What does this tell you?", marks: 2,
        ms: ["C=O present: aldehyde or ketone formed", "no O–H so no alcohol or carboxylic acid left"] }
    ]
  }
});
/* END: chem-u2 */

/* LESSONS: chem-u3 */
Object.assign(LESSONS, {
  /* ===================== Chemistry Unit 3: Practical Skills I ===================== */
  "chem-p1.0": {
    title: "The Unit 1 and 2 core practicals (CP1–CP8) at a glance",
    notes: [
      "Unit 3 (WCH13) is a written paper on practical skills, based on core practicals 1 to 8 and the techniques behind them.",
      "The list: CP1 measuring the molar volume of a gas; CP2 finding an enthalpy change using Hess's law; CP3 finding the concentration of a hydrochloric acid solution by titration; CP4 preparing a standard solution from a solid acid and using it to find the concentration of sodium hydroxide; CP5 rates of hydrolysis of halogenoalkanes; CP6 chlorination of 2-methylpropan-2-ol with concentrated HCl; CP7 oxidation of propan-1-ol to propanal and propanoic acid; CP8 analysis of some inorganic and organic unknowns.",
      "For each, learn the apparatus and how to use it, the measurements, typical observations (colours, precipitates, gases), hazards and how to reduce risk, and main sources of error.",
      "Practise drawing apparatus for heating under reflux and for distillation (with condenser water entering at the bottom)."
    ],
    terms: ["standard solution", "volumetric flask", "reflux", "distillation", "observation", "hazard"],
    examiner: ["correct apparatus named and drawn", "observations in full (colour before and after)", "specific hazard with specific precaution"],
    mistake: "Writing an observation as a conclusion, e.g. 'chlorine formed'. An observation is what you see, e.g. 'green gas, bleaches damp litmus'.",
    questions: [
      { q: "Describe how to make 250 cm³ of a standard solution from a weighed solid.", marks: 4,
        ms: ["weigh the solid accurately in a weighing bottle; reweigh the empty bottle", "dissolve in a small volume of distilled water in a beaker", "transfer with washings to a 250 cm³ volumetric flask", "make up to the mark with distilled water (bottom of meniscus on line)", "stopper and invert to mix"] }
    ]
  },
  "chem-p1.1": {
    title: "Tests for ions and functional groups",
    notes: [
      "Cations: flame tests (Li red, Na yellow, K lilac, Ca brick red, Sr crimson, Ba pale green). Ammonium: warm with NaOH, ammonia turns damp red litmus blue.",
      "Anions: carbonate (add dilute acid, effervescence, gas turns limewater milky); sulfate (acidify with HCl, add BaCl₂, white precipitate); halides (acidify with HNO₃, add AgNO₃: white / cream / yellow precipitates, then ammonia).",
      "Gases: H₂ (squeaky pop with lighted splint), O₂ (relights glowing splint), CO₂ (limewater milky), Cl₂ (bleaches damp litmus), NH₃ (damp red litmus turns blue).",
      "Alkenes: bromine water orange to colourless.",
      "Alcohols: PCl₅ gives steamy fumes of HCl; primary and secondary alcohols turn acidified dichromate from orange to green.",
      "Halogenoalkanes: warm with NaOH(aq), acidify with HNO₃, add AgNO₃ to see the halide precipitate.",
      "Carboxylic acids: effervescence with sodium carbonate or hydrogencarbonate.",
      "CP8 (analysis of some inorganic and organic unknowns) brings these tests together: flame tests, tests for gases, anions (carbonate, sulfate, halides) and cations (NH₄⁺), and organic tests (bromine water, acidified dichromate, PCl₅, sodium carbonate). Record observations precisely, then deduce the identity step by step."
    ],
    terms: ["flame test", "precipitate", "effervescence", "limewater", "damp litmus"],
    examiner: ["reagent, then observation with colour", "acidify with the correct acid first", "precipitate colour and solubility in ammonia"],
    mistake: "Writing 'bubbles of CO₂'. The observation is effervescence; the gas is identified by a separate test.",
    questions: [
      { q: "Describe a test to identify ammonium ions, giving the result.", marks: 3,
        ms: ["add sodium hydroxide solution and warm", "hold damp red litmus paper at the mouth of the tube", "turns blue (ammonia released)"] },
      { q: "Describe how to show that an unknown organic liquid contains a carboxylic acid group.", marks: 2,
        ms: ["add sodium carbonate / sodium hydrogencarbonate", "effervescence; gas turns limewater milky"] }
    ]
  },
  "chem-p1.2": {
    title: "Titration technique",
    notes: [
      "Rinse the pipette with the solution it will measure, and the burette with the solution it will hold. Rinse the conical flask with distilled water only (extra water does not change the moles).",
      "Use a pipette filler. Fill the pipette so the bottom of the meniscus is on the line at eye level. Let it drain and touch the tip on the flask surface.",
      "Fill the burette including the tip below the tap (no air bubble). Read to 0.05 cm³ at the bottom of the meniscus.",
      "Add a few drops of indicator. Do a rough titration, then accurate titrations adding dropwise near the end point while swirling. Stand the flask on a white tile.",
      "Repeat until you have concordant titres within 0.20 cm³ and calculate the mean of these.",
      "Indicators: methyl orange (red in acid, yellow in alkali, orange at end point); phenolphthalein (colourless in acid, pink in alkali)."
    ],
    terms: ["pipette", "burette", "meniscus", "indicator", "rough titration", "concordant", "white tile"],
    examiner: ["rinse burette with the solution", "read bottom of meniscus at eye level", "add dropwise near end point and swirl", "concordant within 0.10 cm³"],
    mistake: "Rinsing the conical flask with the solution going into it. That adds extra moles and makes the titre too big.",
    questions: [
      { q: "Explain why the burette is rinsed with the acid it will contain, but the conical flask is rinsed only with distilled water.", marks: 2,
        ms: ["burette: water would dilute the acid / change its concentration", "flask: the moles of alkali added by pipette are fixed; extra water does not change the moles"] },
      { q: "Give two ways to make the end point of a titration more accurate.", marks: 2,
        ms: ["add the solution dropwise near the end point", "swirl the flask", "use a white tile to see the colour change", "do a rough titration first"] }
    ]
  },
  "chem-p1.3": {
    title: "Uncertainties and percentage error",
    notes: [
      "Every measurement has an uncertainty. For a single reading, it is usually ± half the smallest division. For a burette, each reading is ±0.05 cm³, and a titre uses two readings, so the titre uncertainty is ±0.10 cm³.",
      "Typical uncertainties: 25.0 cm³ pipette ±0.06 cm³; 250 cm³ volumetric flask ±0.2 cm³; 2-decimal balance ±0.005 g per reading.",
      "Percentage uncertainty = uncertainty ÷ measured value × 100.",
      "To reduce percentage uncertainty: measure larger quantities (larger mass, larger titre, bigger temperature change), or use more precise equipment.",
      "Percentage error compared with a known value = (experimental − accepted) ÷ accepted × 100.",
      "If the percentage difference from the accepted value is larger than the total percentage uncertainty, there must be other errors (systematic errors such as heat loss)."
    ],
    terms: ["uncertainty", "percentage uncertainty", "percentage error", "systematic error", "random error", "precision"],
    examiner: ["two readings for titre so ±0.10", "uncertainty ÷ value × 100", "use larger quantities to reduce percentage uncertainty", "compare total uncertainty with percentage difference"],
    mistake: "Using ±0.05 for a titre. A titre is the difference of two readings, so it is ±0.10 cm³.",
    questions: [
      { q: "A titre of 22.40 cm³ was recorded. Calculate its percentage uncertainty.", marks: 2,
        ms: ["uncertainty = ±0.10 cm³ (two readings)", "0.10 ÷ 22.40 × 100 = 0.45%"] },
      { q: "A temperature rise of 4.0 °C was measured with a thermometer reading to ±0.5 °C per reading. Suggest how to reduce the percentage uncertainty.", marks: 2,
        ms: ["use more concentrated solutions / larger amounts to get a bigger temperature change", "use a more precise thermometer (e.g. ±0.1 °C) / data logger"] }
    ]
  },
  "chem-p1.4": {
    title: "Evaluating procedures",
    notes: [
      "Identify the largest source of error and explain how it affects the result (too high or too low).",
      "Common errors: heat loss in calorimetry (ΔH less negative); gas escaping before the bung is replaced (gas volume too low); loss of product during transfer or purification (lower yield); incomplete reaction; impure product.",
      "Improvements must be practical and specific, e.g. insulate and use a lid; use a divided flask so reactants mix after the bung is in; use a gas syringe instead of collecting over water if the gas is soluble.",
      "Distinguish between improving accuracy (removing systematic error) and precision (reducing random error by repeats).",
      "Suggest safer alternatives where appropriate (e.g. a water bath instead of a Bunsen with flammable liquids)."
    ],
    terms: ["evaluation", "systematic error", "random error", "accuracy", "precision", "improvement"],
    examiner: ["named error and its direction of effect", "specific improvement linked to the error", "explain why the improvement works"],
    mistake: "Suggesting 'use better equipment'. Name the equipment and explain why it helps.",
    questions: [
      { q: "In an experiment, CO₂ from marble chips and acid was collected over water. The measured volume was lower than expected. Suggest two reasons and an improvement.", marks: 3,
        ms: ["gas lost before the bung was inserted", "CO₂ is slightly soluble in water", "improvement: use a gas syringe / add acid from a separate tube after sealing"] }
    ]
  }
});
/* END: chem-u3 */

/* LESSONS: chem-u4 */
Object.assign(LESSONS, {
  /* ===================== Chemistry Unit 4: Kinetics ===================== */
  "chem-kinetics2.0": {
    title: "Rate equations and orders",
    notes: [
      "Rate equation: rate = k[A]^m[B]^n, where m and n are the orders with respect to A and B, found by experiment, not from the equation. Overall order = m + n.",
      "Zero order: changing [A] has no effect on rate. First order: doubling [A] doubles rate. Second order: doubling [A] multiplies rate by 4.",
      "k is the rate constant. It changes only with temperature (increases as temperature rises).",
      "Units of k: rearrange k = rate ÷ (concentration terms). Rate is mol dm⁻³ s⁻¹. First order overall: s⁻¹. Second order: dm³ mol⁻¹ s⁻¹. Third order: dm⁶ mol⁻² s⁻¹.",
      "Rate can be measured by following a property that changes: gas volume, mass loss, colour (colorimeter), pH, conductivity, or by sampling and quenching then titrating.",
      "Choose the technique to suit the reaction: collecting the volume of gas evolved (gas syringe), loss of mass as a gas escapes, colorimetry when a reactant or product is coloured, or titration of quenched samples."
    ],
    terms: ["rate equation", "order of reaction", "rate constant", "overall order", "continuous monitoring", "quenching"],
    examiner: ["orders found by experiment", "k depends only on temperature", "correct units of k", "doubling concentration and the effect on rate"],
    mistake: "Taking orders from the balanced equation. Orders come only from experimental data.",
    questions: [
      { q: "rate = k[NO]²[O₂]. What happens to the rate if [NO] is tripled and [O₂] is halved?", marks: 1,
        ms: ["9 × 0.5 = 4.5 times faster"] },
      { q: "For rate = k[A][B], the rate is 3.0 × 10⁻⁴ mol dm⁻³ s⁻¹ when [A] = 0.10 and [B] = 0.20 mol dm⁻³. Calculate k with units.", marks: 2,
        ms: ["k = 3.0 × 10⁻⁴ ÷ (0.10 × 0.20) = 0.015", "dm³ mol⁻¹ s⁻¹"] }
    ]
  },
  "chem-kinetics2.1": {
    title: "Initial rates, graphs and half-life",
    notes: [
      "Initial rates method: run the reaction several times, changing the concentration of one reactant while keeping others constant, and measure the initial rate each time. Compare how rate changes to find the order. A clock reaction measures the time to reach a fixed point; initial rate ∝ 1 ÷ time.",
      "Concentration-time graphs: zero order gives a straight line going down; first order gives a curve with constant half-life; second order gives a curve with increasing half-life.",
      "Rate-concentration graphs: zero order horizontal line; first order straight line through the origin; second order upward curve (parabola).",
      "Half-life (t½): time for the concentration to halve. For a first-order reaction it is constant, and k = ln 2 ÷ t½ (= 0.693 ÷ t½).",
      "Gradient of a tangent on a concentration-time graph gives the rate at that time.",
      "Core practical 9a: follow the iodine-propanone reaction (acid catalyst) by titration. Remove samples at timed intervals, quench each by adding it to sodium hydrogencarbonate (which neutralises the acid catalyst), then titrate the remaining iodine with sodium thiosulfate using starch. A straight line on a graph of [I₂] against time shows the reaction is zero order in iodine.",
      "Core practical 9b: a clock reaction (e.g. the iodine clock). Measure the time for the blue-black colour to appear at different concentrations; rate ∝ 1/time."
    ],
    terms: ["initial rate", "clock reaction", "concentration-time graph", "rate-concentration graph", "half-life"],
    examiner: ["constant half-life shows first order", "tangent gradient gives rate", "k = 0.693 ÷ t½", "only one concentration changed at a time"],
    mistake: "Reading the order from a concentration-time graph shape as if it were a rate-concentration graph. Check the axes first.",
    questions: [
      { q: "A first-order reaction has a half-life of 35 s. Calculate k.", marks: 1,
        ms: ["0.693 ÷ 35 = 0.0198 s⁻¹"] },
      { q: "Doubling [X] while keeping [Y] constant increased the initial rate by a factor of 4. Doubling [Y] with [X] constant had no effect. Write the rate equation.", marks: 2,
        ms: ["second order in X, zero order in Y", "rate = k[X]²"] }
    ]
  },
  "chem-kinetics2.2": {
    title: "Rate-determining step and mechanisms",
    notes: [
      "Most reactions happen in several steps. The slowest step is the rate-determining step.",
      "Species in the rate equation (and their orders) show which particles, and how many, are in the rate-determining step or steps before it.",
      "A proposed mechanism must add up to the overall equation and be consistent with the rate equation.",
      "Halogenoalkane hydrolysis: primary halogenoalkanes react by SN2 (rate = k[RX][OH⁻]): one step via a transition state. Tertiary react by SN1 (rate = k[RX]): slow step forms a carbocation, which then reacts quickly with OH⁻.",
      "Catalysts can appear in the rate equation even though they are not in the overall equation.",
      "Iodination of propanone (acid catalyst): CH₃COCH₃ + I₂ → CH₃COCH₂I + HI. The rate equation is rate = k[CH₃COCH₃][H⁺]. It is zero order in iodine, so iodine is not involved in the rate-determining step: it reacts in a fast step afterwards. H⁺ appears in the rate equation even though it is a catalyst.",
      "Catalysts: a homogeneous catalyst is in the same phase as the reactants and works through an intermediate; a heterogeneous catalyst is in a different phase. Industrial gas reactions use solid catalysts because they provide a surface where gas molecules adsorb, bonds weaken and the reaction takes place, then products desorb. The catalyst is easily separated from the products."
    ],
    terms: ["rate-determining step", "mechanism", "intermediate", "transition state", "SN1", "SN2", "homogeneous catalyst", "heterogeneous catalyst"],
    examiner: ["species in rate equation are in / before the rate-determining step", "SN1: carbocation intermediate, first order", "SN2: one step, second order", "steps add up to overall equation"],
    mistake: "Putting a species in the slow step that is zero order in the rate equation.",
    questions: [
      { q: "2-bromo-2-methylpropane is hydrolysed by OH⁻. rate = k[(CH₃)₃CBr]. Suggest a two-step mechanism.", marks: 3,
        ms: ["slow step: (CH₃)₃CBr → (CH₃)₃C⁺ + Br⁻", "fast step: (CH₃)₃C⁺ + OH⁻ → (CH₃)₃COH", "only the halogenoalkane in the slow step, consistent with first order"] },
      { q: "For the acid-catalysed iodination of propanone, rate = k[CH₃COCH₃][H⁺]. Explain what this tells you about the mechanism.", marks: 3,
        ms: ["propanone and H⁺ are involved in the rate-determining step (or steps before it)", "iodine is not in the rate equation, so it reacts after the rate-determining step / in a fast step", "the H⁺ catalyst takes part in the mechanism but is regenerated"] }
    ]
  },
  "chem-kinetics2.3": {
    title: "The Arrhenius equation",
    notes: [
      "k = Ae^(−Ea/RT). Taking logs: ln k = ln A − Ea/(RT).",
      "Plot ln k (y-axis) against 1/T (x-axis). The line is straight with gradient = −Ea/R and intercept ln A.",
      "So Ea = −gradient × R, with R = 8.31 J mol⁻¹ K⁻¹. Ea comes out in J mol⁻¹; divide by 1000 for kJ mol⁻¹.",
      "You can use 1/time from a clock reaction instead of k, because rate ∝ k when concentrations are the same.",
      "Larger Ea means k is more sensitive to temperature.",
      "Core practical 10: find the activation energy by measuring the rate (often as 1/time for a clock reaction) at several temperatures. Plot ln(1/t) against 1/T (in K). The gradient is −Ea/R, so Ea = −gradient × 8.31."
    ],
    terms: ["Arrhenius equation", "pre-exponential factor", "activation energy", "ln k", "1/T"],
    examiner: ["plot ln k against 1/T", "gradient = −Ea/R", "T in kelvin", "convert J to kJ"],
    mistake: "Using temperature in °C for 1/T. It must be kelvin.",
    questions: [
      { q: "A plot of ln k against 1/T has a gradient of −6000 K. Calculate Ea in kJ mol⁻¹.", marks: 2,
        ms: ["Ea = 6000 × 8.31 = 49 860 J mol⁻¹", "= 49.9 kJ mol⁻¹"] }
    ]
  },

  /* ===================== Chemistry Unit 4: Entropy and Energetics ===================== */
  "chem-entropy.0": {
    title: "Entropy",
    notes: [
      "Entropy (S) is a measure of the number of ways particles and their energy can be arranged (disorder). Units: J K⁻¹ mol⁻¹. All substances above 0 K have positive entropy.",
      "Entropy increases from solid to liquid to gas, when a solid dissolves, when the number of gas molecules increases, and with temperature.",
      "ΔS(system) = ΣS(products) − ΣS(reactants).",
      "ΔS(surroundings) = −ΔH ÷ T (ΔH in J mol⁻¹). Exothermic reactions increase the entropy of the surroundings.",
      "ΔS(total) = ΔS(system) + ΔS(surroundings). A reaction is thermodynamically feasible if ΔS(total) is positive.",
      "Feasible does not mean fast: a reaction may have a high activation energy (kinetic stability).",
      "Enthalpy change alone cannot predict whether a reaction happens: some endothermic changes, such as dissolving ammonium nitrate or barium hydroxide reacting with ammonium chloride, are spontaneous at room temperature.",
      "Entropy is about the dispersal of molecules and of energy quanta: the more ways they can be arranged, the higher the entropy. A perfect crystal at 0 K has zero entropy. Natural changes go in the direction of increasing total entropy, e.g. a gas spreading through a room.",
      "Entropy changes to explain: melting and boiling (changes of state) increase entropy; dissolving an ionic lattice usually increases it (ions dispersed) although the water around the ions becomes more ordered; a reaction that increases the number of moles, especially of gas, increases it.",
      "Temperature and feasibility: raising T makes ΔSsurroundings (−ΔH ÷ T) smaller in size. So an endothermic reaction with a positive ΔSsystem becomes feasible above the temperature where ΔSsystem = ΔH ÷ T, i.e. T = ΔH ÷ ΔSsystem."
    ],
    terms: ["entropy", "ΔS system", "ΔS surroundings", "ΔS total", "feasible", "kinetic stability", "energy quanta"],
    examiner: ["more ways of arranging particles / energy", "ΔSsurr = −ΔH/T", "convert kJ to J", "ΔStotal positive for feasibility"],
    mistake: "Forgetting to convert ΔH from kJ to J when combining with entropy in J K⁻¹ mol⁻¹.",
    questions: [
      { q: "For a reaction, ΔH = −92 kJ mol⁻¹ and ΔS(system) = −199 J K⁻¹ mol⁻¹. Calculate ΔS(total) at 298 K and state whether it is feasible.", marks: 3,
        ms: ["ΔSsurr = 92 000 ÷ 298 = +309 J K⁻¹ mol⁻¹", "ΔStotal = −199 + 309 = +110 J K⁻¹ mol⁻¹", "positive so feasible"] },
      { q: "Predict the sign of ΔS(system) for CaCO₃(s) → CaO(s) + CO₂(g) and explain.", marks: 2,
        ms: ["positive", "a gas is formed from a solid / more ways of arranging"] }
    ]
  },
  "chem-entropy.1": {
    title: "Gibbs free energy (optional in IAL) and ΔStotal",
    notes: [
      "ΔG = ΔH − TΔS(system). A reaction is feasible when ΔG ≤ 0 (negative).",
      "Units: ΔH in kJ mol⁻¹ and ΔS in J K⁻¹ mol⁻¹, so divide ΔS by 1000 first.",
      "The temperature at which a reaction becomes feasible: set ΔG = 0, so T = ΔH ÷ ΔS.",
      "If ΔH is negative and ΔS positive, always feasible. ΔH positive and ΔS negative, never feasible. Other combinations depend on temperature.",
      "You do not need ΔG to link feasibility to the equilibrium constant in this course: use ΔStotal = R ln K (see the equilibria lesson).",
      "In the IAL specification ΔG is optional: you can always answer feasibility questions using ΔStotal = ΔSsystem + ΔSsurroundings, where ΔSsurroundings = −ΔH ÷ T. A reaction is feasible when ΔStotal is positive. Both methods give the same answer, because ΔG = −TΔStotal.",
      "ΔStotal links to the equilibrium constant by ΔStotal = R ln K. A large positive ΔStotal means a large K."
    ],
    terms: ["Gibbs free energy", "feasibility", "ΔG = ΔH − TΔS"],
    examiner: ["ΔG negative for feasibility", "convert ΔS to kJ", "T = ΔH/ΔS when ΔG = 0"],
    mistake: "Mixing kJ and J in ΔG = ΔH − TΔS.",
    questions: [
      { q: "For CaCO₃ → CaO + CO₂, ΔH = +178 kJ mol⁻¹ and ΔS = +161 J K⁻¹ mol⁻¹. Calculate the minimum temperature for the reaction to be feasible.", marks: 2,
        ms: ["T = 178 ÷ 0.161", "= 1106 K"] }
    ]
  },
  "chem-entropy.2": {
    title: "Lattice energy and Born-Haber cycles",
    notes: [
      "Lattice energy: the energy change when one mole of an ionic solid is formed from its gaseous ions (exothermic, negative).",
      "Enthalpy of atomisation: energy to form one mole of gaseous atoms from the element in its standard state (always positive).",
      "First electron affinity: energy change when one mole of gaseous atoms each gain an electron to form one mole of gaseous 1− ions (usually negative). Second electron affinity is positive (adding an electron to a negative ion needs energy).",
      "A Born-Haber cycle uses Hess's law: ΔfH = atomisation of metal + ionisation energy(s) + atomisation of non-metal + electron affinity(ies) + lattice energy.",
      "Lattice energy is more exothermic for smaller ions and higher charges (stronger attraction)."
    ],
    terms: ["lattice energy", "enthalpy of atomisation", "electron affinity", "Born-Haber cycle"],
    examiner: ["one mole of solid formed from gaseous ions", "correct order of steps in the cycle", "smaller ions / higher charge so more exothermic"],
    mistake: "Using the bond enthalpy of Cl₂ instead of half of it for the atomisation of chlorine (one mole of Cl atoms).",
    questions: [
      { q: "Calculate the lattice energy of NaCl. ΔfH(NaCl) = −411; atomisation Na = +107; first IE Na = +496; atomisation Cl = +122; electron affinity Cl = −349 (all kJ mol⁻¹).", marks: 2,
        ms: ["LE = −411 − (107 + 496 + 122 − 349)", "= −787 kJ mol⁻¹"] },
      { q: "Explain why the lattice energy of MgO is much more exothermic than that of NaCl.", marks: 2,
        ms: ["Mg²⁺ and O²⁻ have higher charges", "and are smaller, so stronger electrostatic attraction"] }
    ]
  },
  "chem-entropy.3": {
    title: "Polarisation, hydration and solution",
    notes: [
      "If the experimental (Born-Haber) lattice energy is more exothermic than the theoretical value from a pure ionic model, the compound has some covalent character.",
      "This happens when a small, highly charged cation polarises (distorts) the electron cloud of a large anion.",
      "Enthalpy of hydration: energy change when one mole of gaseous ions dissolve in water to form an infinitely dilute solution (exothermic). It is more exothermic for smaller ions with higher charge.",
      "Enthalpy of solution: energy change when one mole of an ionic solid dissolves in enough water to form an infinitely dilute solution.",
      "ΔsolH = −LE + ΣΔhydH (where LE is the lattice energy as defined for formation).",
      "Hydration enthalpy and lattice energy both become more exothermic as ionic charge increases and ionic radius decreases (higher charge density, stronger attraction).",
      "Predicting solubility: a salt dissolves when ΔStotal for dissolving is positive. This depends on ΔsolH (lattice energy against hydration enthalpies, which affects ΔSsurroundings) and on ΔSsystem. Use this to discuss Group 2 trends, e.g. the hydroxides become more soluble down the group while the sulfates become less soluble."
    ],
    terms: ["polarisation", "covalent character", "enthalpy of hydration", "enthalpy of solution"],
    examiner: ["small cation with high charge density", "distorts the anion's electron cloud", "experimental more exothermic than theoretical shows covalent character", "ΔsolH = −LE + ΣΔhydH"],
    mistake: "Getting the sign of lattice energy wrong in the solution cycle. Dissolving breaks the lattice, which is the reverse of lattice formation.",
    questions: [
      { q: "The experimental lattice energy of AgI is much more exothermic than the theoretical value. Explain why.", marks: 3,
        ms: ["Ag⁺ polarises the large I⁻ ion", "electron cloud of iodide distorted towards Ag⁺", "some covalent character, which the ionic model does not account for"] },
      { q: "LE(KCl) = −711; ΔhydH(K⁺) = −322; ΔhydH(Cl⁻) = −364 kJ mol⁻¹. Calculate ΔsolH(KCl).", marks: 2,
        ms: ["ΔsolH = 711 + (−322 − 364)", "= +25 kJ mol⁻¹"] }
    ]
  },

  /* ===================== Chemistry Unit 4: Chemical Equilibria ===================== */
  "chem-equilibria.0": {
    title: "Kc and Kp",
    notes: [
      "For aA + bB ⇌ cC + dD, Kc = [C]^c[D]^d ÷ [A]^a[B]^b, using equilibrium concentrations.",
      "Heterogeneous equilibria: leave solids (and pure liquids) out of the expression.",
      "Units of Kc: substitute mol dm⁻³ into the expression and cancel.",
      "Calculations: set up an ICE table (initial, change, equilibrium moles), then divide by volume to get concentrations.",
      "Kp uses partial pressures for gases. Mole fraction = moles of gas ÷ total moles. Partial pressure = mole fraction × total pressure. Pressures are often given in atm (they may be in kPa): use the units given and work out the units of Kp from the expression.",
      "Kp = (pC)^c(pD)^d ÷ (pA)^a(pB)^b."
    ],
    terms: ["equilibrium constant", "Kc", "Kp", "partial pressure", "mole fraction", "heterogeneous equilibrium"],
    examiner: ["correct expression with powers", "equilibrium concentrations / partial pressures", "units worked out", "solids omitted"],
    mistake: "Using initial amounts instead of equilibrium amounts in the expression.",
    questions: [
      { q: "H₂ + I₂ ⇌ 2HI. At equilibrium [H₂] = 0.10, [I₂] = 0.10 and [HI] = 0.70 mol dm⁻³. Calculate Kc.", marks: 2,
        ms: ["Kc = 0.70² ÷ (0.10 × 0.10)", "= 49 (no units)"] },
      { q: "A gas mixture at a total pressure of 2.0 atm contains 0.5 mol N₂O₄ and 1.5 mol NO₂. Calculate Kp for N₂O₄ ⇌ 2NO₂, with units.", marks: 3,
        ms: ["mole fractions: N₂O₄ 0.25, NO₂ 0.75", "pN₂O₄ = 0.50 atm, pNO₂ = 1.5 atm", "Kp = 1.5² ÷ 0.50 = 4.5 atm"] }
    ]
  },
  "chem-equilibria.1": {
    title: "What changes K?",
    notes: [
      "Only temperature changes the value of K.",
      "If the forward reaction is exothermic, increasing temperature decreases K (equilibrium moves left). If endothermic, increasing temperature increases K.",
      "Changing concentration or pressure changes the position of equilibrium, but K stays the same: the system shifts until the ratio in the expression equals K again.",
      "Catalysts do not change K; they reach equilibrium faster.",
      "Use K to explain Le Chatelier: e.g. increasing pressure makes the quotient temporarily different from Kp, so the equilibrium shifts to restore it.",
      "ΔStotal = R ln K. A reaction with a large positive ΔStotal has a large K (K > 1, mostly products); a negative ΔStotal gives K < 1. As a rough guide, K above about 10¹⁰ means the reaction goes to completion and K below about 10⁻¹⁰ means it effectively does not happen.",
      "Changing temperature changes ΔSsurroundings (= −ΔH ÷ T), so ΔStotal and K change too. For an exothermic reaction, raising T makes ΔSsurroundings less positive, so K falls."
    ],
    terms: ["equilibrium constant", "position of equilibrium", "temperature dependence"],
    examiner: ["only temperature changes K", "exothermic forward: K decreases with temperature", "concentration change: system shifts to restore ratio to K"],
    mistake: "Saying adding more reactant increases K. It shifts the position; K is unchanged.",
    questions: [
      { q: "For an exothermic forward reaction, explain the effect of increasing temperature on Kc and on the yield of product.", marks: 3,
        ms: ["Kc decreases", "equilibrium moves in the endothermic direction / to the left", "so yield of product decreases"] },
      { q: "Use ΔStotal = R ln K to explain why K for an exothermic reaction decreases when the temperature rises.", marks: 3,
        ms: ["ΔSsurroundings = −ΔH ÷ T is positive for an exothermic reaction", "raising T makes ΔSsurroundings smaller (less positive), so ΔStotal decreases", "ln K = ΔStotal ÷ R, so K decreases"] }
    ]
  },

  /* ===================== Chemistry Unit 4: Acid-base Equilibria ===================== */
  "chem-acids.0": {
    title: "Brønsted-Lowry acids and bases",
    notes: [
      "A Brønsted-Lowry acid is a proton (H⁺) donor. A base is a proton acceptor.",
      "Conjugate acid-base pairs differ by one H⁺. In HCl + H₂O → H₃O⁺ + Cl⁻: HCl/Cl⁻ and H₃O⁺/H₂O are pairs.",
      "Strong acids dissociate fully in water (HCl, HNO₃, H₂SO₄ first proton). Weak acids dissociate only partly (ethanoic acid).",
      "Water can act as an acid or a base (amphoteric).",
      "Strength (degree of dissociation) is different from concentration (amount per dm³)."
    ],
    terms: ["Brønsted-Lowry acid", "Brønsted-Lowry base", "conjugate pair", "strong acid", "weak acid", "amphoteric"],
    examiner: ["proton donor / acceptor", "conjugate pairs identified correctly", "fully vs partially dissociates"],
    mistake: "Confusing strong with concentrated. A dilute strong acid is still fully dissociated.",
    questions: [
      { q: "Identify the two conjugate acid-base pairs in NH₃ + H₂O ⇌ NH₄⁺ + OH⁻.", marks: 2, ms: ["NH₄⁺ (acid) / NH₃ (base)", "H₂O (acid) / OH⁻ (base)"] }
    ]
  },
  "chem-acids.1": {
    title: "pH, Kw and Ka calculations",
    notes: [
      "pH = −log[H⁺]. [H⁺] = 10^−pH.",
      "Strong acid: [H⁺] = acid concentration (for monoprotic acids).",
      "Kw = [H⁺][OH⁻] = 1.00 × 10⁻¹⁴ mol² dm⁻⁶ at 298 K. For a strong base, find [OH⁻], then [H⁺] = Kw ÷ [OH⁻].",
      "Weak acid: Ka = [H⁺][A⁻] ÷ [HA]. Assuming [H⁺] = [A⁻] and [HA] ≈ initial concentration, [H⁺] = √(Ka × c).",
      "pKa = −log Ka. Smaller pKa = stronger acid.",
      "Pure water is neutral when [H⁺] = [OH⁻], even though its pH changes with temperature (Kw increases with temperature because ionisation is endothermic).",
      "Diluting by a factor of 10 raises the pH of a strong acid by 1, but raises the pH of a weak acid by only about 0.5, because the weak acid dissociates more as it is diluted ([H⁺] = √(Ka × c)).",
      "You can find Ka from the pH and the mass of acid used: work out c from mass ÷ Mr ÷ volume, find [H⁺] = 10^−pH, then Ka = [H⁺]² ÷ c.",
      "pKw = −log Kw = 14.00 at 298 K, so pH + pOH = 14.00 there.",
      "Measuring pH of equimolar solutions shows strength: a strong acid has a lower pH than a weak acid of the same concentration, a strong base a higher pH than a weak base. Salts are not always neutral: the salt of a strong acid and weak base (e.g. NH₄Cl) is acidic, and the salt of a weak acid and strong base (e.g. CH₃COONa) is alkaline."
    ],
    terms: ["pH", "Kw", "ionic product of water", "Ka", "pKa", "pKw"],
    examiner: ["pH = −log[H⁺]", "[H⁺] = Kw ÷ [OH⁻]", "[H⁺] = √(Ka × c)", "two assumptions for weak acid"],
    mistake: "Treating a weak acid as fully dissociated, so pH = −log c. You must use Ka.",
    questions: [
      { q: "Calculate the pH of 0.050 mol dm⁻³ NaOH.", marks: 2,
        ms: ["[H⁺] = 1.0 × 10⁻¹⁴ ÷ 0.050 = 2.0 × 10⁻¹³", "pH = 12.70"] },
      { q: "Calculate the pH of 0.10 mol dm⁻³ ethanoic acid (Ka = 1.7 × 10⁻⁵ mol dm⁻³).", marks: 2,
        ms: ["[H⁺] = √(1.7 × 10⁻⁵ × 0.10) = 1.30 × 10⁻³", "pH = 2.88"] },
      { q: "0.600 g of ethanoic acid (Mr 60.0) was dissolved to make 100 cm³ of solution. Its pH was 2.88. Calculate Ka.", marks: 3,
        ms: ["c = 0.600 ÷ 60.0 ÷ 0.100 = 0.100 mol dm⁻³", "[H⁺] = 10^−2.88 = 1.32 × 10⁻³ mol dm⁻³", "Ka = (1.32 × 10⁻³)² ÷ 0.100 = 1.74 × 10⁻⁵ mol dm⁻³"] }
    ]
  },
  "chem-acids.2": {
    title: "Buffer solutions",
    notes: [
      "A buffer resists changes in pH when small amounts of acid or alkali are added.",
      "Acidic buffer: a weak acid and its salt (conjugate base), e.g. ethanoic acid and sodium ethanoate. There are large reservoirs of HA and A⁻.",
      "Added H⁺ combines with A⁻ to form HA. Added OH⁻ reacts with HA to form A⁻ and water (or with H⁺, and HA dissociates to replace it). The ratio [HA]/[A⁻] barely changes, so pH barely changes.",
      "pH calculation: [H⁺] = Ka × [HA] ÷ [A⁻], then pH = −log[H⁺]. When [HA] = [A⁻], pH = pKa.",
      "A buffer can also be made by partly neutralising a weak acid with a strong base.",
      "Blood is buffered by the carbonic acid / hydrogencarbonate system.",
      "Buffers in food: weak acids and their salts (e.g. citric acid and sodium citrate) keep the pH of foods and drinks stable, which affects taste, colour and how well preservatives work.",
      "To make a buffer of a given pH, rearrange: [HA] ÷ [A⁻] = [H⁺] ÷ Ka, where [H⁺] = 10^−pH, then choose concentrations (or amounts) in that ratio."
    ],
    terms: ["buffer", "weak acid", "conjugate base", "reservoir", "Henderson relationship"],
    examiner: ["large reservoir of HA and A⁻", "added H⁺ reacts with A⁻", "added OH⁻ reacts with HA", "ratio [HA]/[A⁻] stays nearly constant"],
    mistake: "Saying a buffer keeps pH completely constant. It minimises change for small additions.",
    questions: [
      { q: "Calculate the pH of a buffer containing 0.10 mol dm⁻³ ethanoic acid and 0.20 mol dm⁻³ sodium ethanoate (Ka = 1.7 × 10⁻⁵).", marks: 2,
        ms: ["[H⁺] = 1.7 × 10⁻⁵ × 0.10 ÷ 0.20 = 8.5 × 10⁻⁶", "pH = 5.07"] },
      { q: "Explain how an ethanoic acid / ethanoate buffer resists a fall in pH when a small amount of acid is added.", marks: 2,
        ms: ["added H⁺ reacts with CH₃COO⁻ to form CH₃COOH", "large reservoir of ethanoate so [H⁺] / ratio hardly changes"] },
      { q: "A buffer of pH 4.50 is needed using ethanoic acid (Ka = 1.7 × 10⁻⁵ mol dm⁻³) at 0.10 mol dm⁻³. Calculate the concentration of sodium ethanoate needed.", marks: 3,
        ms: ["[H⁺] = 10^−4.50 = 3.16 × 10⁻⁵ mol dm⁻³", "[A⁻] = Ka × [HA] ÷ [H⁺] = 1.7 × 10⁻⁵ × 0.10 ÷ 3.16 × 10⁻⁵", "= 0.054 mol dm⁻³"] }
    ]
  },
  "chem-acids.3": {
    title: "Titration curves and indicators",
    notes: [
      "A titration curve plots pH against volume added. The steep (vertical) section is around the equivalence point.",
      "Strong acid + strong base: vertical section about pH 3 to 11; equivalence at pH 7.",
      "Weak acid + strong base: starts higher, buffer region, vertical section about 7 to 11; equivalence above 7. At half-neutralisation, pH = pKa, so you can read pKa from the curve.",
      "Strong acid + weak base: vertical section about 3 to 7; equivalence below 7. Weak acid + weak base: no sharp vertical section, so no indicator is suitable.",
      "An indicator is suitable if its colour-change range lies within the vertical section. Phenolphthalein (about 8.2–10) suits weak acid / strong base. Methyl orange (about 3.1–4.4) suits strong acid / weak base.",
      "Enthalpy of neutralisation of weak acids is less exothermic, because energy is needed to finish dissociating the acid.",
      "Core practical 11: find Ka of a weak acid (e.g. propanoic acid). Calibrate the pH meter, titrate the acid with NaOH to find the equivalence volume, then make a half-neutralised solution (or read the pH at half the equivalence volume). There pH = pKa, so Ka = 10^−pH.",
      "Diprotic acids (e.g. ethanedioic acid with NaOH) or a diprotic base (e.g. sodium carbonate with HCl) give a titration curve with two steep sections, one for each proton transferred, and need twice the volume of base for full neutralisation."
    ],
    terms: ["titration curve", "equivalence point", "vertical section", "half-neutralisation", "indicator range", "diprotic"],
    examiner: ["indicator range within the vertical section", "pH = pKa at half-equivalence", "weak acid ΔneutH less exothermic because energy needed to dissociate"],
    mistake: "Choosing methyl orange for weak acid / strong base. Its range is below the vertical section.",
    questions: [
      { q: "Explain why phenolphthalein, not methyl orange, is used for titrating ethanoic acid with NaOH.", marks: 2,
        ms: ["vertical section is about pH 7–11", "phenolphthalein changes colour within this range; methyl orange changes below it"] },
      { q: "Explain how pKa of a weak acid can be found from its titration curve with NaOH.", marks: 2,
        ms: ["find the volume at the equivalence point and halve it", "pH at half-equivalence equals pKa, since [HA] = [A⁻]"] }
    ]
  },

  /* ===================== Chemistry Unit 4: Carbonyls, Carboxylic Acids and Chirality ===================== */
  "chem-carbonyls.0": {
    title: "Optical isomerism",
    notes: [
      "A chiral carbon has four different groups attached. It gives two optical isomers (enantiomers) that are non-superimposable mirror images.",
      "Enantiomers rotate plane-polarised light by the same angle in opposite directions.",
      "A racemic mixture contains equal amounts of both enantiomers. It does not rotate plane-polarised light, because the rotations cancel.",
      "SN1 reactions go via a planar carbocation, which the nucleophile can attack from either side, giving a racemic mixture.",
      "SN2 reactions attack from the side opposite the leaving group, giving a single enantiomer with inverted configuration, so the product rotates plane-polarised light.",
      "Nucleophilic addition to a C=O (planar) on an unsymmetrical aldehyde or ketone also gives a racemic mixture.",
      "The light used is plane-polarised monochromatic light (a single wavelength). Draw enantiomers in 3D, with wedge and dashed bonds, as mirror images."
    ],
    terms: ["chiral centre", "enantiomer", "optical isomer", "plane-polarised light", "racemic mixture", "inversion"],
    examiner: ["four different groups", "non-superimposable mirror images", "rotate plane-polarised light in opposite directions", "planar intermediate attacked from either side"],
    mistake: "Saying a racemic mixture does not contain optical isomers. It contains both, in equal amounts.",
    questions: [
      { q: "Explain why the reaction of a tertiary halogenoalkane with a chiral centre gives a product that does not rotate plane-polarised light.", marks: 3,
        ms: ["SN1 mechanism with a planar carbocation intermediate", "nucleophile attacks equally from either side", "racemic mixture forms, so rotations cancel"] }
    ]
  },
  "chem-carbonyls.1": {
    title: "Aldehydes and ketones",
    notes: [
      "The C=O bond is polar (Cδ+), so carbonyls undergo nucleophilic addition.",
      "With HCN (from KCN and dilute acid): CN⁻ attacks the δ+ carbon, then the O⁻ is protonated, forming a hydroxynitrile. This extends the carbon chain by one.",
      "Reduction with LiAlH₄ in dry ether: aldehydes give primary alcohols; ketones give secondary alcohols.",
      "2,4-DNPH (Brady's reagent): orange precipitate with any aldehyde or ketone. The melting point of the purified derivative identifies the compound.",
      "Distinguishing aldehydes from ketones: Fehling's or Benedict's solution (blue to brick-red precipitate) and Tollens' reagent (silver mirror) are reduced by aldehydes only. Acidified dichromate turns green with aldehydes only.",
      "Iodoform test: iodine and sodium hydroxide give a pale yellow precipitate of CHI₃ with methyl ketones (CH₃CO–), ethanal, and alcohols with CH₃CH(OH)–.",
      "Name aldehydes with -al (e.g. propanal) and ketones with -one (e.g. butanone), and draw them as structural, displayed and skeletal formulae.",
      "Physical properties: aldehyde and ketone molecules cannot hydrogen bond to each other (no O–H), so their boiling points are lower than alcohols of similar Mr. Short-chain ones are soluble in water because water molecules hydrogen bond to the lone pairs on the C=O oxygen."
    ],
    terms: ["nucleophilic addition", "hydroxynitrile", "LiAlH₄", "2,4-DNPH", "Fehling's", "Tollens'", "iodoform test"],
    examiner: ["CN⁻ nucleophile attacks δ+ carbon", "curly arrows from lone pair and from C=O to O", "orange precipitate with 2,4-DNPH", "silver mirror / brick-red precipitate for aldehydes"],
    mistake: "Saying 2,4-DNPH distinguishes aldehydes from ketones. It reacts with both.",
    questions: [
      { q: "Describe tests to show that a compound is a ketone and not an aldehyde.", marks: 3,
        ms: ["2,4-DNPH gives orange precipitate (carbonyl present)", "Tollens' reagent: no silver mirror (or Fehling's stays blue)", "so not an aldehyde, therefore a ketone"] },
      { q: "Name the product formed when propanone reacts with HCN, and the type of reaction.", marks: 2,
        ms: ["2-hydroxy-2-methylpropanenitrile", "nucleophilic addition"] }
    ]
  },
  "chem-carbonyls.2": {
    title: "Carboxylic acids, esters and acyl chlorides",
    notes: [
      "Carboxylic acids are weak acids. They react with metals (H₂), bases (salt + water) and carbonates (salt + water + CO₂: effervescence).",
      "Reduction with LiAlH₄ in dry ether gives primary alcohols. With PCl₅ they form acyl chlorides (steamy fumes of HCl).",
      "Esterification: carboxylic acid + alcohol, heated with a concentrated sulfuric acid catalyst, reversibly forms an ester and water.",
      "Ester hydrolysis: with dilute acid (reversible) gives acid + alcohol; with NaOH (heated under reflux, goes to completion) gives the carboxylate salt + alcohol.",
      "Acyl chlorides are very reactive (no catalyst needed, steamy fumes of HCl): with water → carboxylic acid; with alcohol → ester; with ammonia → amide; with amines → N-substituted amides.",
      "Polyesters: a diol and a dicarboxylic acid (or diacyl chloride) join by condensation polymerisation, losing water (or HCl) at each ester link. Terylene (PET) is made from benzene-1,4-dicarboxylic acid and ethane-1,2-diol. The ester links can be hydrolysed by acid or alkali.",
      "Making carboxylic acids: oxidise a primary alcohol or an aldehyde with acidified potassium dichromate(VI) under reflux, or hydrolyse a nitrile by heating with dilute acid.",
      "Carboxylic acids have higher boiling points than alcohols of similar Mr, because their molecules form hydrogen bonds (often pairing up as dimers). Short-chain acids are soluble in water because they hydrogen bond with water molecules."
    ],
    terms: ["carboxylic acid", "ester", "esterification", "hydrolysis", "acyl chloride", "condensation polymer", "polyester", "terylene"],
    examiner: ["concentrated sulfuric acid catalyst", "reversible with acid, complete with alkali", "acyl chlorides react vigorously with steamy fumes", "repeat unit with ester link"],
    mistake: "Forgetting that alkaline hydrolysis gives the carboxylate salt, not the free acid.",
    questions: [
      { q: "Write an equation for the reaction of ethanoyl chloride with methanol and name the organic product.", marks: 2,
        ms: ["CH₃COCl + CH₃OH → CH₃COOCH₃ + HCl", "methyl ethanoate"] },
      { q: "Explain why acyl chlorides are often used instead of carboxylic acids to make esters.", marks: 2,
        ms: ["reaction is faster / at room temperature / no catalyst needed", "not reversible, so higher yield"] }
    ]
  },
  "chem-carbonyls.3": {
    title: "NMR spectroscopy",
    notes: [
      "Carbon-13 NMR: the number of peaks equals the number of different carbon environments. Chemical shift (δ, ppm) shows the type of environment (e.g. C=O around 160–220).",
      "Proton (¹H) NMR: the number of peaks equals the number of different hydrogen environments. The relative peak area (integration) gives the ratio of H atoms in each environment.",
      "Splitting (n + 1 rule): a peak is split into n + 1 lines by n hydrogens on adjacent carbons. Singlet (0 neighbours), doublet (1), triplet (2), quartet (3).",
      "Chemical shift tells you the environment, e.g. H next to C=O about 2–2.5 ppm; H on C–O about 3.3–4.3; aldehyde H about 9–10; carboxylic acid OH about 11–12.",
      "TMS (tetramethylsilane) is the reference at δ = 0: inert, one signal, volatile. Samples are dissolved in deuterated solvents such as CDCl₃ so the solvent gives no ¹H signal.",
      "OH and NH protons are often broad singlets and are not split; they disappear when D₂O is added.",
      "High-resolution mass spectrometry measures m/z to four or more decimal places. Molecules with the same integer Mr can then be told apart: C₃H₈ = 44.0624 and CO₂ = 43.9898 (both 44 to the nearest whole number)."
    ],
    terms: ["chemical shift", "environment", "integration", "splitting", "n + 1 rule", "TMS", "deuterated solvent"],
    examiner: ["number of peaks = number of environments", "relative area = ratio of H", "n + 1 rule with adjacent H", "TMS reference, CDCl₃ solvent"],
    mistake: "Counting H on the same carbon as neighbours for splitting. Only H on adjacent carbons cause splitting.",
    questions: [
      { q: "Predict the ¹H NMR spectrum of ethyl ethanoate, CH₃COOCH₂CH₃: number of peaks, ratio and splitting.", marks: 3,
        ms: ["3 peaks in ratio 3 : 2 : 3", "CH₃CO singlet", "OCH₂ quartet and CH₂CH₃ triplet"] },
      { q: "How many peaks are in the carbon-13 NMR spectrum of propanone?", marks: 1,
        ms: ["2"] },
      { q: "A gas has a molecular ion peak at m/z = 43.9898 in a high-resolution mass spectrum. Using C = 12.0000, H = 1.0078 and O = 15.9949, show whether it is CO₂ or C₃H₈.", marks: 2,
        ms: ["CO₂ = 12.0000 + 2 × 15.9949 = 43.9898; C₃H₈ = 3 × 12.0000 + 8 × 1.0078 = 44.0624", "so the gas is CO₂"] }
    ]
  },
  "chem-carbonyls.4": {
    title: "Chromatography",
    notes: [
      "Chromatography separates mixtures using a stationary phase and a mobile phase. Components separate because they have different affinities for (or solubility in) the two phases.",
      "Thin-layer chromatography (TLC): stationary phase is silica or alumina on a plate; mobile phase is a solvent. Rf = distance moved by spot ÷ distance moved by solvent front.",
      "HPLC (high-performance liquid chromatography): liquid mobile phase is pumped at high pressure through a column packed with small solid particles. Each component has a characteristic retention time.",
      "Gas chromatography (GC): an inert carrier gas carries the vaporised sample through a column with a liquid stationary phase. Peak area is proportional to the amount of each component.",
      "GC or HPLC can be linked to a mass spectrometer to identify each separated component. Uses: drug testing, forensic analysis, food and environmental testing.",
      "Paper chromatography works in the same way as TLC, with paper as the stationary phase. Rf = distance moved by the spot ÷ distance moved by the solvent front. Comparing Rf values with known substances under the same conditions helps identify components."
    ],
    terms: ["stationary phase", "mobile phase", "Rf", "retention time", "HPLC", "GC", "GC-MS"],
    examiner: ["different affinities for stationary and mobile phase", "retention time identifies a component", "peak area proportional to amount", "linked to mass spectrometer to identify"],
    mistake: "Saying retention time is how long the component is 'stuck'. It is the time from injection to detection.",
    questions: [
      { q: "Explain how GC-MS can identify the components of a mixture.", marks: 3,
        ms: ["GC separates components by different retention times", "each component passes into the mass spectrometer", "mass spectrum / fragmentation pattern compared with database to identify it"] }
    ]
  }
});
/* END: chem-u4 */

/* LESSONS: chem-u5 */
Object.assign(LESSONS, {
  /* ===================== Chemistry Unit 5: Redox Equilibria ===================== */
  "chem-redox2.0": {
    title: "Electrode potentials and the hydrogen electrode",
    notes: [
      "A half-cell is an element in contact with its ions (e.g. Zn in Zn²⁺), or two ions of the same element with a platinum electrode (e.g. Fe³⁺/Fe²⁺).",
      "Standard electrode potential (E°): the voltage of a half-cell measured against the standard hydrogen electrode under standard conditions.",
      "Standard hydrogen electrode: hydrogen gas at 100 kPa bubbling over a platinum electrode in a solution with [H⁺] = 1.00 mol dm⁻³, at 298 K. Its E° is defined as 0.00 V.",
      "Standard conditions for half-cells: 298 K, 100 kPa for gases, 1.00 mol dm⁻³ ion solutions.",
      "A cell is made by joining two half-cells with a wire (through a high-resistance voltmeter) and a salt bridge (e.g. filter paper soaked in saturated KNO₃) that lets ions move and completes the circuit.",
      "Half-equations are written as reductions. A more positive E° means the species on the left is a stronger oxidising agent (more easily reduced).",
      "Oxidation is loss of electrons (oxidation number increases); reduction is gain of electrons (oxidation number decreases). This applies to s-, p- and d-block elements.",
      "A reference electrode is needed because the potential of a single half-cell cannot be measured on its own: only a difference between two half-cells can. Measuring E°: for a metal, dip it into 1.00 mol dm⁻³ of its ions; for a non-metal (e.g. Cl₂/Cl⁻) or two ions of the same element (e.g. Fe³⁺/Fe²⁺, both 1.00 mol dm⁻³), use a platinum electrode. Connect to the standard hydrogen electrode with a salt bridge and a high-resistance voltmeter.",
      "E° values are standard reduction potentials. Listed in order, they form the electrochemical series: the most negative are the strongest reducing agents, the most positive the strongest oxidising agents."
    ],
    terms: ["half-cell", "standard electrode potential", "standard hydrogen electrode", "salt bridge", "high-resistance voltmeter", "electrochemical series", "reference electrode"],
    examiner: ["100 kPa H₂, 1 mol dm⁻³ H⁺, 298 K, platinum electrode", "salt bridge completes circuit / allows ion movement", "high-resistance voltmeter so no current flows"],
    mistake: "Using KCl in a salt bridge for a silver half-cell. Chloride would precipitate silver ions; use KNO₃.",
    questions: [
      { q: "Describe the standard hydrogen electrode.", marks: 3,
        ms: ["hydrogen gas at 100 kPa", "platinum electrode", "1.00 mol dm⁻³ H⁺ (e.g. HCl) at 298 K"] },
      { q: "State the function of the salt bridge.", marks: 1,
        ms: ["completes the circuit by allowing ions to move between half-cells"] }
    ]
  },
  "chem-redox2.1": {
    title: "Cell EMF and feasibility",
    notes: [
      "E°cell = E°(more positive half-cell) − E°(less positive half-cell). Or E°cell = E°(reduction) − E°(oxidation).",
      "The half-cell with the more positive E° is reduced (positive electrode). The more negative one is oxidised (negative electrode).",
      "A reaction is predicted to be feasible if E°cell is positive. E°cell is proportional to ΔS(total) and to ln K.",
      "A feasible reaction may not happen in practice if the activation energy is high (too slow) or if conditions are non-standard (different concentrations change E).",
      "Cell diagrams: Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s). The oxidised half-cell goes on the left.",
      "Disproportionation: one species is both oxidised and reduced, e.g. 2Cu⁺ → Cu + Cu²⁺. Find the half-equation where the species is reduced (Cu⁺ + e⁻ → Cu, E° = +0.52 V) and the one where it is formed from its oxidised form (Cu²⁺ + e⁻ → Cu⁺, E° = +0.15 V). E°cell = 0.52 − 0.15 = +0.37 V, positive, so disproportionation is feasible.",
      "Core practical 12: build half-cells in beakers (e.g. Zn in Zn²⁺, Cu in Cu²⁺), connect them with a salt bridge of filter paper soaked in potassium nitrate solution, and measure the cell voltage with a high-resistance voltmeter. Potassium nitrate is used because it does not react with the ions in the half-cells."
    ],
    terms: ["E°cell", "feasibility", "cell diagram", "non-standard conditions"],
    examiner: ["E°cell = right − left / positive − negative", "positive E°cell means feasible", "kinetic barrier / high activation energy", "non-standard concentrations"],
    mistake: "Multiplying E° values when a half-equation is multiplied. E° does not change with the number of moles.",
    questions: [
      { q: "E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V. Calculate E°cell and write the overall equation.", marks: 2,
        ms: ["0.34 − (−0.76) = +1.10 V", "Zn + Cu²⁺ → Zn²⁺ + Cu"] },
      { q: "Give two reasons why a reaction with a positive E°cell might not be observed.", marks: 2,
        ms: ["high activation energy so reaction too slow", "conditions not standard, e.g. different concentrations"] }
    ]
  },
  "chem-redox2.2": {
    title: "Fuel cells",
    notes: [
      "A fuel cell converts the chemical energy of a fuel and oxygen directly into electrical energy. Reactants are supplied continuously.",
      "Hydrogen fuel cell (alkaline): at the negative electrode H₂ + 2OH⁻ → 2H₂O + 2e⁻. At the positive electrode O₂ + 2H₂O + 4e⁻ → 4OH⁻. Overall 2H₂ + O₂ → 2H₂O.",
      "Advantages: only water produced at the point of use; more efficient than combustion engines; quiet.",
      "Disadvantages: hydrogen is flammable and hard to store (high pressure); it is often made from fossil fuels or electrolysis using electricity from fossil fuels; fuel cells are expensive and contain catalysts such as platinum.",
      "Fuel cells can also run on methanol and other hydrogen-rich fuels, which are easier to store than hydrogen gas.",
      "Acidic hydrogen fuel cell: at the negative electrode H₂ → 2H⁺ + 2e⁻; at the positive electrode O₂ + 4H⁺ + 4e⁻ → 2H₂O. Overall the same as the alkaline cell: 2H₂ + O₂ → 2H₂O."
    ],
    terms: ["fuel cell", "hydrogen fuel cell", "electrode reactions"],
    examiner: ["correct half-equations for each electrode", "water only product", "hydrogen storage / production from fossil fuels"],
    mistake: "Calling a fuel cell 'zero emission' without qualification. Producing hydrogen can release CO₂.",
    questions: [
      { q: "Write the half-equations for an alkaline hydrogen fuel cell.", marks: 2,
        ms: ["H₂ + 2OH⁻ → 2H₂O + 2e⁻", "O₂ + 2H₂O + 4e⁻ → 4OH⁻"] },
      { q: "Give one advantage and one disadvantage of hydrogen fuel cells in cars.", marks: 2,
        ms: ["advantage: only water produced / more efficient", "disadvantage: hydrogen hard to store / flammable / often made using fossil fuels / expensive"] }
    ]
  },
  "chem-redox2.3": {
    title: "Redox titrations (core practicals 13a and 13b)",
    notes: [
      "Potassium manganate(VII) titrations: MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺. The ratio MnO₄⁻ : Fe²⁺ is 1 : 5.",
      "KMnO₄ is self-indicating: it is purple, and Mn²⁺ is almost colourless. The end point is the first permanent pale pink colour.",
      "Acidify with dilute sulfuric acid. Not hydrochloric acid (Cl⁻ would be oxidised to Cl₂) or nitric acid (it is an oxidising agent).",
      "Read the top of the meniscus in the burette, because the purple solution is hard to see through.",
      "Core practical 13b, iodine-thiosulfate titrations: an oxidising agent (e.g. Cu²⁺, IO₃⁻ or ClO⁻) is added to excess potassium iodide, which releases iodine: 2Cu²⁺ + 4I⁻ → 2CuI + I₂. The iodine is titrated with sodium thiosulfate: I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻. When the brown colour fades to pale yellow, add starch (blue-black), then titrate until the blue-black colour disappears. Add the starch near the end point, otherwise iodine stays bound to it.",
      "Use these to find the percentage of iron in iron tablets or the purity of a sample.",
      "Core practical 13a: titrate a solution of iron(II) (e.g. from iron tablets or ammonium iron(II) sulfate) with potassium manganate(VII) in dilute sulfuric acid. For copper by thiosulfate (13b) the overall ratio is 2Cu²⁺ → I₂ → 2S₂O₃²⁻, so Cu²⁺ : S₂O₃²⁻ = 1 : 1.",
      "Uncertainty: combine the percentage uncertainties of the burette (two readings), pipette and any balance readings. If the difference from the expected value is bigger than the total uncertainty, the method has a systematic error and the result is less valid."
    ],
    terms: ["redox titration", "potassium manganate(VII)", "self-indicating", "end point", "mole ratio"],
    examiner: ["1 : 5 ratio", "acidified with dilute sulfuric acid", "colourless to pale pink", "read top of meniscus"],
    mistake: "Acidifying with HCl in a manganate titration. Cl⁻ is oxidised, so more manganate is used.",
    questions: [
      { q: "20.0 cm³ of 0.0200 mol dm⁻³ KMnO₄ reacted with the Fe²⁺ from one iron tablet. Calculate the mass of iron in the tablet (Ar Fe = 55.8).", marks: 3,
        ms: ["moles MnO₄⁻ = 0.0200 × 0.0200 = 4.00 × 10⁻⁴", "moles Fe²⁺ = 5 × 4.00 × 10⁻⁴ = 2.00 × 10⁻³", "mass = 2.00 × 10⁻³ × 55.8 = 0.112 g"] },
      { q: "A solution containing Cu²⁺ was added to excess KI. The iodine released needed 18.0 cm³ of 0.100 mol dm⁻³ sodium thiosulfate. Calculate the moles of Cu²⁺.", marks: 2,
        ms: ["moles S₂O₃²⁻ = 0.0180 × 0.100 = 1.80 × 10⁻³", "Cu²⁺ : S₂O₃²⁻ = 1 : 1, so 1.80 × 10⁻³ mol Cu²⁺"] }
    ]
  },

  /* ===================== Chemistry Unit 5: Transition Metals ===================== */
  "chem-tm.0": {
    title: "Transition metals and oxidation states",
    notes: [
      "A transition metal is a d-block element that forms one or more stable ions with an incomplete d sub-shell.",
      "Scandium (only Sc³⁺, 3d⁰) and zinc (only Zn²⁺, 3d¹⁰) are d-block elements but not transition metals.",
      "When forming ions, 4s electrons are lost before 3d.",
      "Characteristic properties: variable oxidation states, coloured ions, formation of complex ions, and catalytic activity.",
      "Variable oxidation states occur because 4s and 3d sub-shells are close in energy, so different numbers of electrons can be lost."
    ],
    terms: ["transition metal", "d-block", "incomplete d sub-shell", "variable oxidation states"],
    examiner: ["stable ion with incomplete d sub-shell", "Zn²⁺ has full 3d, Sc³⁺ empty 3d", "4s lost before 3d", "4s and 3d similar in energy"],
    mistake: "Defining a transition metal as 'an element in the d-block'. The definition is about ions with incomplete d sub-shells.",
    questions: [
      { q: "Explain why zinc is not classed as a transition metal.", marks: 2, ms: ["it only forms Zn²⁺", "which has a full 3d sub-shell (3d¹⁰)"] },
      { q: "Write the electron configuration of Cr³⁺.", marks: 1, ms: ["1s² 2s² 2p⁶ 3s² 3p⁶ 3d³"] }
    ]
  },
  "chem-tm.1": {
    title: "Complex ions: ligands and shapes",
    notes: [
      "A complex ion is a central metal ion surrounded by ligands joined by dative covalent bonds.",
      "A ligand is a species with a lone pair that it donates to the metal ion. Monodentate ligands (H₂O, NH₃, Cl⁻, CN⁻) form one bond. Bidentate ligands (ethane-1,2-diamine 'en', ethanedioate) form two. EDTA⁴⁻ is hexadentate (six bonds).",
      "Coordination number: the number of dative bonds to the metal ion.",
      "Shapes: six-coordinate complexes are octahedral (90°), e.g. [Cu(H₂O)₆]²⁺. Four-coordinate are usually tetrahedral (109.5°) with large ligands such as Cl⁻, e.g. [CuCl₄]²⁻, or square planar, e.g. cisplatin [Pt(NH₃)₂Cl₂]. Two-coordinate are linear, e.g. [Ag(NH₃)₂]⁺ (Tollens').",
      "Square planar cisplatin, [Pt(NH₃)₂Cl₂], has the two Cl ligands next to each other. It is an anticancer drug that binds to DNA. It is supplied as the pure cis isomer, not mixed with the trans isomer, which does not have the same effect.",
      "Bidentate ethane-1,2-diamine is NH₂CH₂CH₂NH₂: each nitrogen donates a lone pair. EDTA⁴⁻ donates six lone pairs (hexadentate)."
    ],
    terms: ["complex ion", "ligand", "dative bond", "coordination number", "monodentate", "bidentate", "hexadentate", "octahedral", "tetrahedral", "square planar"],
    examiner: ["ligand donates a lone pair", "dative covalent bonds", "coordination number", "shape with bond angle"],
    mistake: "Confusing coordination number with the number of ligands. With bidentate ligands, three ligands give coordination number 6.",
    questions: [
      { q: "State the coordination number and shape of [Cu(en)3]²⁺.", marks: 2,
        ms: ["6", "octahedral"] },
      { q: "Explain why [CuCl₄]²⁻ is tetrahedral but [Cu(H₂O)₆]²⁺ is octahedral.", marks: 1,
        ms: ["Cl⁻ ligands are larger, so only four fit around the Cu²⁺ ion"] }
    ]
  },
  "chem-tm.2": {
    title: "Why complexes are coloured",
    notes: [
      "In a complex, the ligands split the d orbitals into two groups with different energies (ΔE).",
      "Electrons absorb light of a frequency where ΔE = hf, and are promoted to the higher d orbitals.",
      "The colour seen is the light not absorbed (transmitted or reflected): the complementary colour.",
      "ΔE depends on the metal, its oxidation state, the ligands and the coordination number. Changing any of these changes the colour.",
      "Ions with empty (3d⁰) or full (3d¹⁰) d sub-shells cannot have d-d transitions, so they are colourless (e.g. Sc³⁺, Zn²⁺, Cu⁺).",
      "Colorimetry uses absorbance to find concentration of a coloured complex, with a calibration curve and a filter of the complementary colour."
    ],
    terms: ["d-orbital splitting", "ΔE = hf", "complementary colour", "absorption", "colorimetry", "calibration curve"],
    examiner: ["ligands split d orbitals", "electrons absorb energy / light and are promoted", "remaining frequencies transmitted / seen", "full or empty d sub-shell so no transitions"],
    mistake: "Saying the colour comes from electrons 'emitting' light as they fall back. In complexes, colour comes from absorption.",
    questions: [
      { q: "Explain why [Cu(H₂O)₆]²⁺ is blue.", marks: 3,
        ms: ["water ligands split the 3d orbitals", "electrons absorb red / orange light and are promoted to higher d orbitals", "remaining (blue) light is transmitted / seen"] },
      { q: "Explain why Zn²⁺ compounds are white.", marks: 2, ms: ["Zn²⁺ has a full 3d sub-shell", "no electrons can be promoted between d orbitals, so no visible light absorbed"] }
    ]
  },
  "chem-tm.3": {
    title: "Ligand exchange and the chelate effect",
    notes: [
      "Ligand exchange: one ligand replaces another, often changing the colour, shape or coordination number.",
      "[Cu(H₂O)₆]²⁺ (blue) + 4Cl⁻ ⇌ [CuCl₄]²⁻ (yellow-green) + 6H₂O, with concentrated HCl. Coordination number changes from 6 to 4.",
      "With excess ammonia: [Cu(H₂O)₆]²⁺ + 4NH₃ → [Cu(NH₃)₄(H₂O)₂]²⁺ (deep blue) + 4H₂O.",
      "Chelate effect: replacing monodentate ligands with multidentate ones is favoured because it increases the number of particles, so entropy increases. E.g. [Cu(H₂O)₆]²⁺ + 3en → [Cu(en)3]²⁺ + 6H₂O: 4 particles become 7, ΔS positive. ΔH is small because similar bonds are broken and made.",
      "EDTA⁴⁻ forms very stable complexes and is used to remove metal ions (water softening, treating metal poisoning).",
      "In haemoglobin, O₂ binds to Fe²⁺. Carbon monoxide binds more strongly and is not easily replaced, which is why CO is toxic.",
      "Core practical 14: prepare a transition metal complex and calculate the percentage yield. The Pearson practical guide suggests either tetraamminecopper(II) sulfate, [Cu(NH₃)₄]SO₄·H₂O (from copper(II) sulfate and aqueous ammonia, crystallised by adding ethanol), or iron(II) ethanedioate, FeC₂O₄·2H₂O (from acidified iron(II) ammonium sulfate and ethanedioic acid).",
      "With ammonia, copper first forms a pale blue precipitate, [Cu(OH)₂(H₂O)₄], which dissolves in excess ammonia to the deep blue [Cu(NH₃)₄(H₂O)₂]²⁺.",
      "Cobalt: pink [Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ blue [CoCl₄]²⁻ + 6H₂O with concentrated HCl (octahedral to tetrahedral).",
      "Haemoglobin is an iron(II) complex with a polydentate ligand. Carbon monoxide replaces O₂ by ligand exchange and binds more strongly, so less oxygen is carried."
    ],
    terms: ["ligand exchange", "chelate effect", "multidentate", "entropy", "EDTA"],
    examiner: ["number of particles increases", "entropy increases / ΔS positive", "ΔH approximately zero", "so ΔG negative / feasible"],
    mistake: "Explaining the chelate effect with stronger bonds. The key reason is the increase in entropy.",
    questions: [
      { q: "Explain why EDTA⁴⁻ readily replaces water ligands in [Cu(H₂O)₆]²⁺.", marks: 3,
        ms: ["[Cu(H₂O)₆]²⁺ + EDTA⁴⁻ → [Cu(EDTA)]²⁻ + 6H₂O: 2 particles become 7", "entropy increases", "ΔH about zero, so ΔG negative / reaction feasible"] },
      { q: "Describe what you would see when concentrated HCl is added to aqueous copper(II) sulfate.", marks: 1,
        ms: ["blue to yellow-green (yellow) solution"] }
    ]
  },
  "chem-tm.4": {
    title: "Reactions of metal ions; vanadium and chromium",
    notes: [
      "With NaOH (a few drops): Cu²⁺ blue precipitate; Fe²⁺ green precipitate (turns brown on standing in air); Fe³⁺ orange-brown precipitate; Co²⁺ blue precipitate (turns pink on standing); Cr³⁺ grey-green precipitate that dissolves in excess NaOH to a dark green solution (amphoteric). The Cu²⁺, Fe²⁺, Fe³⁺ and Co²⁺ precipitates do not dissolve in excess NaOH.",
      "With ammonia (a few drops) the same hydroxide precipitates form. In excess ammonia: Cu²⁺ gives a deep blue solution; Cr³⁺ dissolves (slowly) to purple [Cr(NH₃)₆]³⁺; Co²⁺ dissolves to give a straw-coloured solution that darkens in air.",
      "Vanadium oxidation states with zinc and acid reduce in steps: VO₂⁺ (+5, yellow) → VO²⁺ (+4, blue) → V³⁺ (+3, green) → V²⁺ (+2, violet).",
      "Chromium: dichromate Cr₂O₇²⁻ (+6, orange) ⇌ chromate CrO₄²⁻ (yellow) on adding alkali. Zinc and acid reduce orange dichromate(VI) to green Cr³⁺ and then to blue Cr²⁺, which is reoxidised by air.",
      "Use E° values to explain which reductions zinc can achieve.",
      "More ions with NaOH and with ammonia: Ni²⁺ gives a green precipitate with both; it dissolves in excess ammonia to give a blue/violet solution of [Ni(NH₃)₆]²⁺, but not in excess NaOH. Zn²⁺ gives a white precipitate with both, which dissolves in excess NaOH (amphoteric) and in excess ammonia. Mn²⁺ gives an off-white precipitate that darkens to brown in air.",
      "Cr³⁺ to chromate: warm with hydrogen peroxide in alkaline solution to oxidise green Cr³⁺ (as [Cr(OH)₆]³⁻) to yellow chromate(VI), CrO₄²⁻. Adding acid then gives orange dichromate(VI): 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O.",
      "Ionic equations: deprotonation by OH⁻ or NH₃, e.g. [Cr(H₂O)₆]³⁺ + 3OH⁻ → [Cr(OH)₃(H₂O)₃] + 3H₂O and [Cu(H₂O)₆]²⁺ + 2NH₃ → [Cu(OH)₂(H₂O)₄] + 2NH₄⁺. Amphoteric: [Cr(OH)₃(H₂O)₃] + 3OH⁻ → [Cr(OH)₆]³⁻ + 3H₂O. Ligand exchange in excess ammonia: [Cr(H₂O)₆]³⁺ + 6NH₃ → [Cr(NH₃)₆]³⁺ + 6H₂O."
    ],
    terms: ["hydroxide precipitate", "amphoteric", "excess ammonia", "vanadium oxidation states", "dichromate", "chromate", "deprotonation"],
    examiner: ["correct colours of precipitates and solutions", "dissolves in excess", "zinc reduces in steps", "E° used to justify feasibility"],
    mistake: "Writing 'blue solution' when a precipitate forms. Say 'blue precipitate' and, if it dissolves, what the solution looks like.",
    questions: [
      { q: "Describe what you would see when NaOH is added drop by drop and then in excess to a solution of chromium(III) ions.", marks: 2,
        ms: ["grey-green precipitate", "dissolves in excess to give a dark green solution"] },
      { q: "Describe the colour changes when zinc and acid are added to a solution of ammonium vanadate(V).", marks: 2,
        ms: ["yellow → blue → green → violet", "+5 → +4 → +3 → +2"] }
    ]
  },
  "chem-tm.5": {
    title: "Transition metals as catalysts",
    notes: [
      "Heterogeneous catalysts are in a different phase from the reactants (usually a solid with gases). Reactants adsorb onto active sites on the surface, bonds weaken, the reaction happens, and products desorb.",
      "Examples: iron in the Haber process; vanadium(V) oxide in the Contact process; platinum and rhodium in catalytic converters.",
      "Adsorption must be strong enough to weaken bonds but weak enough to let products leave. Catalysts are spread on a support to increase surface area. They can be poisoned (e.g. lead blocks active sites).",
      "Contact process: V₂O₅ + SO₂ → V₂O₄ + SO₃, then V₂O₄ + ½O₂ → V₂O₅. The catalyst uses variable oxidation states and is regenerated.",
      "Homogeneous catalysts are in the same phase. Example: Fe²⁺ catalyses S₂O₈²⁻ + 2I⁻ → 2SO₄²⁻ + I₂. The uncatalysed reaction is slow because two negative ions repel. Fe²⁺ is oxidised by S₂O₈²⁻ to Fe³⁺, which then oxidises I⁻, regenerating Fe²⁺.",
      "Autocatalysis: a product catalyses the reaction, e.g. Mn²⁺ in the reaction of manganate(VII) with ethanedioate."
    ],
    terms: ["heterogeneous catalyst", "homogeneous catalyst", "adsorption", "desorption", "catalyst poisoning", "autocatalysis"],
    examiner: ["adsorption, bonds weakened, desorption", "variable oxidation states", "catalyst regenerated", "repulsion between negative ions in uncatalysed reaction"],
    mistake: "Saying the catalyst is not involved in the reaction. It takes part and is regenerated.",
    questions: [
      { q: "Explain, with equations, how Fe²⁺ catalyses the reaction between peroxodisulfate and iodide ions.", marks: 4,
        ms: ["uncatalysed: two negative ions repel, high activation energy", "S₂O₈²⁻ + 2Fe²⁺ → 2SO₄²⁻ + 2Fe³⁺", "2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂", "Fe²⁺ regenerated; each step involves oppositely charged ions"] }
    ]
  },

  /* ===================== Chemistry Unit 5: Arenes ===================== */
  "chem-arenes.0": {
    title: "The structure of benzene",
    notes: [
      "Kekulé proposed a ring of alternating single and double C–C bonds.",
      "Evidence against Kekulé: (1) all C–C bond lengths are equal (X-ray diffraction), between single and double bond lengths. (2) The enthalpy of hydrogenation is −208 kJ mol⁻¹, much less exothermic than the −360 expected for three C=C bonds (3 × −120), so benzene is about 152 kJ mol⁻¹ more stable. (3) Benzene does not decolourise bromine water and prefers substitution to addition.",
      "Delocalised model: each carbon uses three electrons in σ bonds; the fourth is in a p orbital. The p orbitals overlap sideways to form a ring of delocalised π electrons above and below the plane of the ring.",
      "This delocalisation gives extra stability, so benzene keeps its ring by undergoing substitution rather than addition.",
      "Infrared evidence: the IR spectrum of benzene does not show the C=C absorption typical of an alkene; its ring absorptions differ, as expected for delocalised bonds."
    ],
    terms: ["Kekulé structure", "delocalised", "π system", "enthalpy of hydrogenation", "stability"],
    examiner: ["all bond lengths equal", "hydrogenation less exothermic than expected", "p orbitals overlap to form delocalised ring", "substitution preserves the stable ring"],
    mistake: "Saying benzene is more stable 'because of three double bonds'. It is stable because the π electrons are delocalised.",
    questions: [
      { q: "Explain how thermochemical evidence shows that benzene does not have the Kekulé structure.", marks: 3,
        ms: ["hydrogenation of cyclohexene is −120 kJ mol⁻¹, so Kekulé benzene should be −360", "actual value is about −208", "benzene is more stable than expected, by about 150 kJ mol⁻¹, due to delocalisation"] }
    ]
  },
  "chem-arenes.1": {
    title: "Electrophilic substitution",
    notes: [
      "The delocalised ring is attacked by electrophiles. The ring is temporarily disrupted, then H⁺ is lost to restore it.",
      "Nitration: concentrated nitric acid and concentrated sulfuric acid, below about 55 °C (to avoid multiple substitution). Electrophile: NO₂⁺, made by HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻. Product: nitrobenzene.",
      "Halogenation: bromine with a halogen carrier (FeBr₃ or iron filings) at room temperature. Br₂ + FeBr₃ → Br⁺ + FeBr₄⁻. Product: bromobenzene. The catalyst is regenerated: H⁺ + FeBr₄⁻ → FeBr₃ + HBr.",
      "Friedel-Crafts acylation: an acyl chloride with AlCl₃ catalyst forms an acylium ion RCO⁺, giving a ketone (e.g. phenylethanone). Friedel-Crafts alkylation uses a halogenoalkane and AlCl₃.",
      "Mechanism: curly arrow from the ring to the electrophile; intermediate with a broken horseshoe ring and + charge; curly arrow from the C–H bond back into the ring as H⁺ leaves.",
      "Benzene burns with a very smoky (sooty) flame because it has a high carbon-to-hydrogen ratio, so combustion is incomplete. Sulfonation: heating benzene with fuming sulfuric acid (containing SO₃) gives benzenesulfonic acid, C₆H₅SO₃H."
    ],
    terms: ["electrophilic substitution", "nitronium ion", "halogen carrier", "Friedel-Crafts", "acylium ion", "intermediate"],
    examiner: ["equation for forming the electrophile", "arrow from delocalised ring to electrophile", "intermediate with partial ring and + charge", "arrow from C–H bond to restore ring"],
    mistake: "Drawing the intermediate with a full circle. The horseshoe covers only five carbons; the sixth has the H and the new group.",
    questions: [
      { q: "State the reagents and conditions for the nitration of benzene, and write an equation for forming the electrophile.", marks: 3,
        ms: ["concentrated nitric acid and concentrated sulfuric acid", "below 55 °C", "HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻"] },
      { q: "Explain the role of AlCl₃ in Friedel-Crafts acylation.", marks: 2,
        ms: ["halogen carrier / catalyst", "forms the electrophile: RCOCl + AlCl₃ → RCO⁺ + AlCl₄⁻"] }
    ]
  },
  "chem-arenes.2": {
    title: "Phenol",
    notes: [
      "Phenol has an OH group attached directly to a benzene ring.",
      "A lone pair on the oxygen is partly delocalised into the ring, increasing the electron density of the ring.",
      "So phenol reacts with bromine water at room temperature, without a halogen carrier, decolourising it and forming a white precipitate of 2,4,6-tribromophenol.",
      "Phenol is a very weak acid: it reacts with NaOH to form sodium phenoxide, but does not react with carbonates (no effervescence). This distinguishes it from carboxylic acids.",
      "Benzene needs a catalyst to react with bromine because its π electron density is too low to polarise Br₂."
    ],
    terms: ["phenol", "lone pair delocalised", "electron density", "2,4,6-tribromophenol", "weak acid"],
    examiner: ["oxygen lone pair delocalised into ring", "increased electron density", "Br₂ polarised more easily", "white precipitate"],
    mistake: "Saying phenol is more reactive 'because of the OH group' without explaining the lone pair delocalisation.",
    questions: [
      { q: "Explain why phenol reacts with bromine water but benzene does not.", marks: 3,
        ms: ["lone pair on O delocalised into the ring", "ring electron density increased", "so bromine molecules are polarised / attracted enough to react without a catalyst"] },
      { q: "Describe a test to distinguish phenol from ethanoic acid.", marks: 2, ms: ["add sodium carbonate", "ethanoic acid effervesces; phenol does not"] }
    ]
  },

  /* ===================== Chemistry Unit 5: Organic Nitrogen Compounds ===================== */
  "chem-nitrogen.0": {
    title: "Amines",
    notes: [
      "Amines are derivatives of ammonia where H atoms are replaced by alkyl or aryl groups (primary, secondary, tertiary).",
      "They are bases because the lone pair on nitrogen accepts a proton: CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻. They react with acids to form salts.",
      "Base strength: aliphatic amines are stronger bases than ammonia because alkyl groups push electron density onto the nitrogen (positive inductive effect). Phenylamine is weaker because the lone pair is partly delocalised into the ring.",
      "Preparation: halogenoalkane + excess ethanolic ammonia, heated in a sealed tube (excess reduces further substitution). Or reduce a nitrile with LiAlH₄.",
      "Phenylamine: reduce nitrobenzene with tin and concentrated HCl under reflux, then add NaOH to release the free amine.",
      "Amines react with acyl chlorides to form N-substituted amides, and with copper(II) ions to form deep blue complexes (like ammonia).",
      "Short-chain amines such as butylamine are miscible with water because they form hydrogen bonds with water molecules. Their solutions are alkaline.",
      "Amines react with halogenoalkanes, because the nitrogen lone pair is a nucleophile: this gives secondary and tertiary amines and quaternary ammonium salts, which is why excess ammonia is used when making a primary amine."
    ],
    terms: ["amine", "base", "lone pair", "inductive effect", "phenylamine", "nitrile reduction"],
    examiner: ["lone pair on N accepts a proton", "alkyl groups increase electron density on N", "lone pair delocalised into ring in phenylamine", "Sn and concentrated HCl"],
    mistake: "Saying phenylamine is a stronger base because of the benzene ring. Delocalisation makes it weaker.",
    questions: [
      { q: "Explain why ethylamine is a stronger base than ammonia, which is stronger than phenylamine.", marks: 3,
        ms: ["ethyl group pushes electrons onto N, making the lone pair more available", "in phenylamine the lone pair is delocalised into the ring", "less available to accept a proton"] },
      { q: "State the reagents to convert nitrobenzene into phenylamine.", marks: 2,
        ms: ["tin and concentrated hydrochloric acid, heat under reflux", "then add sodium hydroxide"] }
    ]
  },
  "chem-nitrogen.1": {
    title: "Amides and polyamides",
    notes: [
      "Amides contain the –CONH₂ group (or –CONH– in N-substituted amides).",
      "Made by reacting an acyl chloride with ammonia (forming a primary amide) or with an amine (N-substituted amide). HCl is produced, which reacts with excess ammonia or amine.",
      "Polyamides form by condensation polymerisation between a dicarboxylic acid (or diacyl chloride) and a diamine. Each link is an amide (peptide) link, and water (or HCl) is lost.",
      "Nylon-6,6 is made from hexanedioic acid (or hexanedioyl dichloride) and 1,6-diaminohexane. Nylon-6,10 uses decanedioyl dichloride and 1,6-diaminohexane, and can be pulled as a 'nylon rope' from the boundary between the two solutions.",
      "Polyamides can be hydrolysed by acid or alkali, breaking the amide links. Hydrogen bonds between chains give polyamides high strength."
    ],
    terms: ["amide", "N-substituted amide", "polyamide", "condensation polymerisation", "nylon", "Kevlar"],
    examiner: ["amide link –CONH–", "small molecule lost", "repeat unit drawn with both monomer parts", "hydrogen bonds between chains"],
    mistake: "Drawing a polyamide repeat unit with only one monomer. The repeat unit includes one diacid part and one diamine part.",
    questions: [
      { q: "Write an equation for the reaction of ethanoyl chloride with ammonia.", marks: 1,
        ms: ["CH₃COCl + 2NH₃ → CH₃CONH₂ + NH₄Cl (or + HCl with 1 NH₃)"] },
      { q: "Explain why polyamides are biodegradable, unlike poly(ethene).", marks: 2,
        ms: ["amide links are polar and can be hydrolysed", "poly(ethene) has only non-polar C–C and C–H bonds"] }
    ]
  },
  "chem-nitrogen.2": {
    title: "Amino acids and peptides",
    notes: [
      "α-amino acids have the amine and carboxylic acid groups on the same carbon: RCH(NH₂)COOH. All except glycine are chiral.",
      "In solution at a particular pH (the isoelectric point), they exist as zwitterions: H₃N⁺–CHR–COO⁻. This explains their high melting points and solubility in water.",
      "In acid, the COO⁻ is protonated (overall positive). In alkali, the NH₃⁺ loses a proton (overall negative).",
      "Two amino acids join by condensation to form a dipeptide with a peptide (amide) link, losing water. Many form a polypeptide (protein).",
      "Proteins are hydrolysed by heating under reflux with 6 mol dm⁻³ HCl, giving amino acids. These can be separated by chromatography and located with ninhydrin (purple spots), then identified by Rf values.",
      "Because all amino acids except glycine have a chiral carbon, their solutions rotate plane-polarised light."
    ],
    terms: ["amino acid", "zwitterion", "isoelectric point", "peptide link", "dipeptide", "hydrolysis", "ninhydrin"],
    examiner: ["zwitterion with NH₃⁺ and COO⁻", "structure in acid / alkali", "condensation, water lost", "6 mol dm⁻³ HCl reflux to hydrolyse", "ninhydrin to locate"],
    mistake: "Drawing zwitterions in acid. At low pH the amino acid is a cation (NH₃⁺ and COOH).",
    questions: [
      { q: "Draw or describe the structure of alanine, CH₃CH(NH₂)COOH, (a) as a zwitterion and (b) in strongly acidic solution.", marks: 2,
        ms: ["(a) CH₃CH(NH₃⁺)COO⁻", "(b) CH₃CH(NH₃⁺)COOH"] },
      { q: "Describe how the amino acids in a protein can be identified.", marks: 3,
        ms: ["hydrolyse by heating under reflux with 6 mol dm⁻³ HCl", "separate by (paper / thin-layer) chromatography", "spray with ninhydrin and compare Rf values with known amino acids"] }
    ]
  },

  "chem-nitrogen.3": {
    title: "Diazonium salts and azo dyes",
    notes: [
      "Phenylamine (C₆H₅NH₂) is made from nitrobenzene by reduction with tin and concentrated hydrochloric acid, heated under reflux, followed by sodium hydroxide to release the free amine.",
      "Diazotisation: phenylamine reacts with nitrous acid (made in the flask from sodium nitrite, NaNO₂, and hydrochloric acid) below 10 °C to form benzenediazonium chloride, C₆H₅N₂⁺Cl⁻.",
      "The temperature must stay below 10 °C because diazonium salts are unstable: above this they decompose, giving off nitrogen gas and forming phenol.",
      "Coupling: benzenediazonium ions react with phenol in alkaline solution (NaOH) to give a yellow-orange azo dye. The –N=N– azo group links the two benzene rings, extending the delocalised electron system so the compound absorbs visible light.",
      "Azo compounds are used as dyes (in textiles and food) and as indicators such as methyl orange."
    ],
    terms: ["phenylamine", "nitrous acid", "diazotisation", "benzenediazonium ion", "coupling reaction", "azo dye", "–N=N–"],
    examiner: ["sodium nitrite and hydrochloric acid", "below 10 °C", "diazonium ion decomposes above 10 °C", "couple with phenol in alkaline solution", "–N=N– group / extended delocalisation"],
    mistake: "Leaving out the temperature, or saying the reaction needs heating. Diazotisation must be kept below 10 °C.",
    questions: [
      { q: "Describe how phenylamine can be converted into an azo dye. Give reagents and conditions for each step.", marks: 4,
        ms: ["NaNO₂ and HCl (nitrous acid)", "below 10 °C, forming benzenediazonium chloride", "add to phenol dissolved in NaOH / alkaline solution", "yellow-orange azo dye (precipitate) forms"] },
      { q: "Explain why the diazotisation reaction is carried out below 10 °C.", marks: 2,
        ms: ["benzenediazonium ion / diazonium salt is unstable", "decomposes at higher temperature, giving nitrogen gas (and phenol)"] }
    ]
  },

  "chem-nitrogen.4": {
    title: "Addition and condensation polymers",
    notes: [
      "Addition polymers form from monomers with a C=C bond, with no other product. Condensation polymers form from monomers with two functional groups, with a small molecule (usually water or HCl) lost at each link.",
      "Polyamides form from a diamine and a dicarboxylic acid (or diacyl chloride), joined by amide links –CONH–. Polyesters form from a diol and a dicarboxylic acid, joined by ester links –COO–. Proteins are natural polyamides made from amino acids.",
      "Poly(ethenol) has many –OH groups that form hydrogen bonds with water, so it dissolves in water. It is used for soluble laundry bags (hospital laundry) and liquid detergent capsules.",
      "Poly(propenamide) (polyacrylamide) is an addition polymer with –CONH₂ groups that hydrogen bond with water. It absorbs water and is used as a thickener and in water treatment.",
      "Condensation polymers can be hydrolysed (by acid or alkali) at their amide or ester links, so they can biodegrade. Addition polymers have a C–C backbone, are mostly unreactive and do not biodegrade easily."
    ],
    terms: ["addition polymer", "condensation polymer", "polyamide", "polyester", "poly(ethenol)", "poly(propenamide)", "hydrolysis"],
    examiner: ["small molecule (water / HCl) lost", "two functional groups per monomer", "–OH groups hydrogen bond with water", "amide / ester links can be hydrolysed"],
    mistake: "Drawing a condensation polymer's repeat unit with the lost water still in it. Remove H from one end and OH (or Cl) from the other.",
    questions: [
      { q: "Explain why poly(ethenol) is soluble in water.", marks: 2,
        ms: ["it has many –OH groups", "which form hydrogen bonds with water molecules"] },
      { q: "State two differences between addition and condensation polymerisation.", marks: 2,
        ms: ["addition: monomer has C=C; condensation: monomers have two functional groups (e.g. –OH, –COOH, –NH₂)", "addition: only one product; condensation: a small molecule such as water or HCl is also formed"] }
    ]
  },

  /* ===================== Chemistry Unit 5: Organic Synthesis ===================== */
  "chem-synthesis.0": {
    title: "Planning synthesis routes",
    notes: [
      "Learn reactions as a map linking functional groups: alkane → halogenoalkane (UV, halogen); alkene → halogenoalkane (HX) or alcohol (steam) or dihaloalkane (X2); halogenoalkane → alcohol (NaOH aq), nitrile (KCN ethanol), amine (NH₃ ethanol), alkene (KOH ethanol).",
      "Alcohol → aldehyde (dichromate, distil) → carboxylic acid (dichromate, reflux); secondary alcohol → ketone; alcohol → alkene (dehydration).",
      "Carboxylic acid → acyl chloride (PCl₅) → ester, amide; carboxylic acid → ester (alcohol, H₂SO₄); aldehyde/ketone → hydroxynitrile (HCN); nitrile → carboxylic acid (acid hydrolysis) or amine (LiAlH₄).",
      "Benzene → nitrobenzene → phenylamine; benzene → phenylketone (Friedel-Crafts).",
      "To add a carbon: use KCN (nitrile) or HCN (hydroxynitrile), or a Grignard reagent.",
      "For each step, give reagents, conditions and the intermediate. Fewer steps usually give a higher overall yield.",
      "Combustion analysis: burn a known mass of an organic compound and measure the masses of CO₂ and H₂O formed. Moles of C = moles of CO₂; moles of H = 2 × moles of H₂O; any mass left over is oxygen. Then find the empirical formula, and the molecular formula from the Mr (e.g. from the molecular ion peak)."
    ],
    terms: ["synthesis route", "reagents", "conditions", "intermediate", "functional group interconversion"],
    examiner: ["correct reagent and condition for each step", "intermediates named or drawn", "increase chain length using cyanide"],
    mistake: "Writing reagents without conditions (e.g. 'NaOH' without saying aqueous or ethanolic). Conditions decide the product.",
    questions: [
      { q: "Suggest a two-step synthesis of propanoic acid from bromoethane.", marks: 4,
        ms: ["step 1: KCN in ethanol, heat under reflux", "forms propanenitrile, CH₃CH₂CN", "step 2: heat under reflux with dilute acid (e.g. HCl)", "hydrolyses nitrile to propanoic acid"] },
      { q: "Combustion of 0.230 g of a compound containing C, H and O gave 0.440 g of CO₂ and 0.270 g of H₂O. Find the empirical formula.", marks: 3,
        ms: ["C: 0.440 ÷ 44.0 = 0.0100 mol (0.120 g); H: 2 × 0.270 ÷ 18.0 = 0.0300 mol (0.0300 g)", "O: 0.230 − 0.120 − 0.0300 = 0.0800 g = 0.00500 mol", "ratio C : H : O = 2 : 6 : 1, so C₂H₆O"] }
    ]
  },
  "chem-synthesis.1": {
    title: "Grignard reagents",
    notes: [
      "Grignard reagents are made by reacting a halogenoalkane with magnesium in dry ether: CH₃CH₂Br + Mg → CH₃CH₂MgBr.",
      "Everything must be dry, because water destroys the reagent (forming an alkane).",
      "The carbon bonded to Mg is δ−, so it acts as a nucleophile and forms new C–C bonds.",
      "With carbon dioxide (then acid): carboxylic acid with one more carbon. With methanal: primary alcohol. With other aldehydes: secondary alcohols. With ketones: tertiary alcohols. A dilute acid work-up follows each.",
      "They are very useful for building carbon skeletons in synthesis."
    ],
    terms: ["Grignard reagent", "dry ether", "nucleophile", "C–C bond formation"],
    examiner: ["Mg in dry ether", "anhydrous conditions", "product type for each carbonyl", "then hydrolyse with dilute acid"],
    mistake: "Forgetting the dry conditions. Any water reacts with the Grignard reagent.",
    questions: [
      { q: "Name the product formed when CH₃MgBr reacts with propanone, followed by dilute acid, and classify it.", marks: 2, ms: ["2-methylpropan-2-ol", "tertiary alcohol"] },
      { q: "Explain why the apparatus must be dry when making a Grignard reagent.", marks: 1, ms: ["water reacts with / destroys the Grignard reagent, forming an alkane"] }
    ]
  },
  "chem-synthesis.2": {
    title: "Practical techniques for organic preparations",
    notes: [
      "Heating under reflux: a vertical condenser returns evaporated reactants to the flask, so the mixture can be heated for a long time without losing volatile substances. Add anti-bumping granules.",
      "Distillation: separates a liquid product by boiling point. The thermometer bulb is at the side arm; collect the fraction at the product's boiling point. Condenser water enters at the bottom.",
      "Separating funnel: separates immiscible liquids. Wash organic layer with sodium hydrogencarbonate solution to remove acid (release pressure from CO₂), then with water.",
      "Drying: add anhydrous magnesium sulfate or calcium chloride to the organic liquid until it no longer clumps, then decant or filter.",
      "Recrystallisation (solids): dissolve in the minimum volume of hot solvent, filter hot to remove insoluble impurities, cool to crystallise, filter under reduced pressure (Buchner funnel), wash with a little cold solvent, dry.",
      "Purity: a pure solid has a sharp melting point that matches the data book value. Impurities lower the melting point and widen its range.",
      "Steam distillation separates a volatile, water-insoluble product (e.g. an oil) from a mixture at below its boiling point. Washing: shake the organic product with water or sodium hydrogencarbonate solution in a separating funnel to remove water-soluble impurities and acid, then dry it.",
      "Solvent extraction: shake the mixture with an immiscible solvent in which the product is more soluble, separate the layers, and repeat with fresh solvent.",
      "Plans must include risk controls for each hazard, e.g. a fume cupboard for toxic vapours, a water bath for flammable solvents, and gloves for corrosive reagents."
    ],
    terms: ["reflux", "distillation", "anti-bumping granules", "separating funnel", "drying agent", "recrystallisation", "Buchner filtration", "melting point", "solvent extraction"],
    examiner: ["reflux prevents loss of volatile reactants", "minimum volume of hot solvent", "cool to crystallise", "wash with cold solvent", "sharp melting point close to data value"],
    mistake: "Using too much hot solvent in recrystallisation. The product then stays dissolved and yield falls.",
    questions: [
      { q: "Describe how to purify an impure solid organic product by recrystallisation.", marks: 4,
        ms: ["dissolve in minimum volume of hot solvent", "filter hot to remove insoluble impurities", "cool so crystals form (soluble impurities stay in solution)", "filter under reduced pressure, wash with cold solvent and dry"] },
      { q: "How would you show that the recrystallised solid is pure?", marks: 2,
        ms: ["measure melting point", "sharp and matches the data book value"] }
    ]
  },

  "chem-synthesis.3": {
    title: "Core practical 16: aspirin",
    notes: [
      "Aspirin is made by acylating 2-hydroxybenzoic acid (salicylic acid) with ethanoic anhydride: the –OH group on the ring becomes an ester (–OCOCH₃) and ethanoic acid is the by-product. A few drops of concentrated sulfuric or phosphoric acid act as a catalyst.",
      "Ethanoic anhydride is used rather than ethanoyl chloride because it reacts less violently, is cheaper, and does not give off corrosive HCl fumes.",
      "Method: warm the reactants in a water bath (about 85 °C) for around 10 minutes, add cold water to destroy excess anhydride, cool in ice so crude aspirin crystallises, then filter under reduced pressure (Buchner funnel).",
      "Recrystallisation: dissolve the crude product in the minimum of hot ethanol (keep below its boiling point of 78 °C, no naked flames), add warm water, cool slowly, filter, wash with a little ice-cold water and dry.",
      "Purity: measure the melting point. Pure aspirin melts sharply at about 136 °C; impure aspirin melts lower and over a range. Percentage yield = actual mass ÷ maximum (theoretical) mass × 100."
    ],
    terms: ["2-hydroxybenzoic acid", "ethanoic anhydride", "acylation", "recrystallisation", "Buchner funnel", "melting point", "percentage yield"],
    examiner: ["minimum volume of hot solvent", "filter under reduced pressure", "sharp melting point close to data value shows purity", "anhydride less vigorous / no HCl"],
    mistake: "Using too much hot ethanol in recrystallisation, so much of the aspirin stays dissolved and the yield falls.",
    questions: [
      { q: "2.00 g of 2-hydroxybenzoic acid (Mr 138) gave 1.70 g of aspirin (Mr 180). The reaction is 1 : 1. Calculate the percentage yield.", marks: 3,
        ms: ["moles = 2.00 ÷ 138 = 0.0145 mol", "maximum mass aspirin = 0.0145 × 180 = 2.61 g", "yield = 1.70 ÷ 2.61 × 100 = 65.2%"] },
      { q: "Explain how melting point can be used to show that a sample of aspirin is pure.", marks: 2,
        ms: ["pure sample has a sharp melting point / melts over a narrow range", "close to the data book value (about 136 °C); impurities lower it and widen the range"] }
    ]
  }
});
/* END: chem-u5 */

/* LESSONS: chem-u6 */
Object.assign(LESSONS, {
  /* ===================== Chemistry Unit 6: Practical Skills II ===================== */
  "chem-p2.0": {
    title: "The Unit 4 and 5 core practicals (CP9–CP16) at a glance",
    notes: [
      "Unit 6 (WCH16) is a written paper on practical skills, based on core practicals 9 to 16 and the Unit 3 techniques.",
      "The list: CP9a following the rate of the iodine-propanone reaction by titration; CP9b a clock reaction (iodine clock); CP10 finding the activation energy of a reaction; CP11 finding Ka for a weak acid; CP12 investigating electrochemical cells; CP13a redox titration of iron(II) with potassium manganate(VII); CP13b redox titration of iodine with sodium thiosulfate; CP14 preparing a transition metal complex; CP15 analysis of some inorganic and organic unknowns; CP16 preparing aspirin.",
      "For each, learn the apparatus, key steps, measurements, expected observations, hazards and the largest errors.",
      "Practise processing data into graphs (ln k against 1/T, concentration against time) and reading gradients and intercepts."
    ],
    terms: ["core practical", "continuous monitoring", "pH probe", "colorimeter", "data processing"],
    examiner: ["specific apparatus and how it is used", "processing method stated (e.g. plot ln k against 1/T)", "hazard with specific precaution"],
    mistake: "Describing a pH curve experiment without calibrating the pH meter. Always calibrate with buffer solutions of known pH first.",
    questions: [
      { q: "Describe how to obtain a pH curve for the titration of ethanoic acid with sodium hydroxide.", marks: 4,
        ms: ["calibrate pH meter with buffers", "pipette a known volume of acid into a beaker", "add NaOH from a burette in small portions, stirring, recording pH after each", "smaller additions near the equivalence point", "plot pH against volume added"] }
    ]
  },
  "chem-p2.1": {
    title: "Planning experiments and hazards",
    notes: [
      "A good plan states: the aim, the apparatus with sizes (e.g. 25.0 cm³ pipette), the quantities and concentrations, the steps in order, what is measured and when, how variables are controlled, how data will be processed, and a risk assessment.",
      "Choose quantities sensibly: e.g. aim for titres of about 20–25 cm³; use enough material for measurable gas volumes or temperature changes.",
      "Controlling temperature: use a thermostatically controlled water bath and let solutions reach temperature before mixing.",
      "Hazards: corrosive acids and alkalis (eye protection, gloves); toxic or irritant gases such as SO₂, Cl₂, NO₂ (fume cupboard); flammable organics (no naked flames, use a water bath or electric heater); harmful transition metal compounds such as dichromate (gloves, avoid skin contact).",
      "Waste: dispose of heavy-metal and organic waste in labelled containers, not down the sink."
    ],
    terms: ["plan", "risk assessment", "fume cupboard", "thermostatically controlled water bath", "waste disposal"],
    examiner: ["named apparatus with sizes", "quantities stated", "control of temperature", "specific hazard linked to specific precaution", "processing of results"],
    mistake: "Leaving out quantities. A plan without volumes, masses or concentrations usually loses several marks.",
    questions: [
      { q: "Plan an experiment to find the activation energy of the reaction between sodium thiosulfate and hydrochloric acid.", marks: 5,
        ms: ["fixed volumes and concentrations of thiosulfate and acid, e.g. 50 cm³ and 5 cm³", "warm both in a water bath to a set temperature before mixing", "time how long until a cross under the flask disappears", "repeat at five or more temperatures", "rate ∝ 1/t; plot ln(1/t) against 1/T (in K)", "Ea = −gradient × R", "hazard: SO₂ produced, ventilate / fume cupboard"] }
    ]
  },
  "chem-p2.2": {
    title: "Processing data: graphs, gradients, uncertainties",
    notes: [
      "Graphs: put the independent variable on the x-axis, label axes with quantity and unit, choose a scale using at least half the grid, plot accurately and draw a best-fit straight line or smooth curve.",
      "Gradient: use a large triangle on the best-fit line (at least half the line). For a curve, draw a tangent at the point.",
      "Logarithmic graphs: ln k against 1/T for Arrhenius; log(rate) against log(concentration) gives the order as the gradient.",
      "Combine uncertainties: add percentage uncertainties of each measurement to get the total percentage uncertainty of the result.",
      "Significant figures: give the final answer to the same number of significant figures as the least precise data used.",
      "Anomalous points: identify, give a possible reason, and exclude from the line."
    ],
    terms: ["gradient", "tangent", "best-fit line", "logarithmic plot", "percentage uncertainty", "significant figures", "anomaly"],
    examiner: ["triangle uses large part of line", "units of gradient", "add percentage uncertainties", "final answer to sensible significant figures"],
    mistake: "Using two data points instead of the best-fit line to find a gradient.",
    questions: [
      { q: "A mass was measured as 2.50 g (±0.01 g) and a volume as 25.0 cm³ (±0.1 cm³). Calculate the total percentage uncertainty in the concentration.", marks: 2,
        ms: ["0.01 ÷ 2.50 × 100 = 0.4%; 0.1 ÷ 25.0 × 100 = 0.4%", "total = 0.8%"] }
    ]
  },
  "chem-p2.3": {
    title: "Evaluating results and identifying unknowns",
    notes: [
      "Compare the result with a data book value: calculate percentage error, compare with total uncertainty, and suggest systematic errors if the difference is larger.",
      "Identifying an unknown organic compound: combine evidence. Test-tube reactions give functional groups. Mass spectrum gives Mr and fragments. IR gives bonds present. ¹³C and ¹H NMR give carbon and hydrogen environments and connectivity.",
      "Work step by step: (1) Mr from M⁺ peak; (2) functional group from tests and IR; (3) number of environments and ratio from NMR; (4) splitting to connect groups; (5) propose a structure and check it fits every piece of data.",
      "Identifying unknown inorganic substances: flame test or NaOH/ammonia tests for cations; silver nitrate, barium chloride and acid tests for anions.",
      "Explain each conclusion with the evidence that supports it."
    ],
    terms: ["percentage error", "systematic error", "structure determination", "combined spectra"],
    examiner: ["each piece of evidence linked to a deduction", "final structure consistent with all data", "systematic error with direction of effect"],
    mistake: "Giving a final structure without explaining how each piece of data supports it. Most marks are for the reasoning.",
    questions: [
      { q: "Compound X (C₃H₆O) gives an orange precipitate with 2,4-DNPH, no silver mirror with Tollens' reagent, and one peak in its ¹H NMR spectrum. Identify X with reasons.", marks: 3,
        ms: ["2,4-DNPH positive: carbonyl group", "Tollens' negative: not an aldehyde, so a ketone", "one H environment: propanone, CH₃COCH₃"] }
    ]
  }
});
/* END: chem-u6 */

