/* -----------------------------------------------------------------------
   MORE MULTIPLE-CHOICE QUESTIONS: CHEMISTRY (v5.9)
   Real Chemistry papers give about a fifth of their marks to multiple choice.
   These add 2 to 4 original questions per learning point, more for points that
   carry more marks in recent mark schemes (js/frequency.js). Same format as
   js/mcq-chemistry.js: [question, [4 options], index of answer, explanation].
   Written for this app, not copied from Pearson papers.
   ----------------------------------------------------------------------- */
var MCQ_MORE = typeof MCQ_MORE !== "undefined" ? MCQ_MORE : {};
(() => {
const M = (id, ...qs) => { (MCQ_MORE[id] = MCQ_MORE[id] || []).push(...qs); };

/* ---------- Unit 1 ---------- */
M("chem-amounts.0",
  ["How many atoms are in 0.25 mol of ammonia, NH3? (L = 6.02 × 10²³ mol⁻¹)",
    ["6.02 × 10²³", "1.51 × 10²³", "4.52 × 10²³", "2.41 × 10²⁴"], 0,
    "Each NH3 molecule has 4 atoms, so atoms = 0.25 × 4 × 6.02 × 10²³ = 6.02 × 10²³. 1.51 × 10²³ is the number of molecules, not atoms."],
  ["What is the mass of 0.150 mol of calcium carbonate, CaCO3? (Mr = 100.1)",
    ["667 g", "15.0 g", "1.50 g", "150 g"], 1,
    "Mass = moles × molar mass = 0.150 × 100.1 = 15.0 g. Dividing 100.1 by 0.150 gives 667 g, which is the wrong way round."],
  ["Which sample contains the greatest number of molecules? (Ar: H = 1.0, C = 12.0, O = 16.0)",
    ["3.0 g of H2", "32 g of O2", "88 g of CO2", "18 g of H2O"], 2,
    "Convert each to moles: H2 1.5 mol, O2 1.0 mol, CO2 2.0 mol, H2O 1.0 mol. The most moles means the most molecules, so 88 g of CO2, even though H2 is the lightest gas."],
  ["0.20 mol of a substance has a mass of 11.2 g. What is its molar mass?",
    ["2.24 g mol⁻¹", "11.4 g mol⁻¹", "0.018 g mol⁻¹", "56 g mol⁻¹"], 3,
    "Molar mass = mass ÷ moles = 11.2 ÷ 0.20 = 56 g mol⁻¹. Multiplying gives 2.24, and 0.018 is moles ÷ mass."]);

M("chem-amounts.1",
  ["A compound contains 40.0% carbon, 6.7% hydrogen and 53.3% oxygen by mass. What is its empirical formula?",
    ["CH2O", "C2H4O", "CHO", "CH2O2"], 0,
    "Moles: C = 40.0 ÷ 12.0 = 3.33, H = 6.7 ÷ 1.0 = 6.7, O = 53.3 ÷ 16.0 = 3.33. Dividing by 3.33 gives 1 : 2 : 1, so CH2O."],
  ["A hydrocarbon has the empirical formula CH2 and a relative molecular mass of 56. What is its molecular formula?",
    ["C3H6", "C4H8", "C4H10", "C5H10"], 1,
    "CH2 has a mass of 14. 56 ÷ 14 = 4, so the molecular formula is C4H8. C4H10 has Mr 58 and is not a multiple of CH2."],
  ["2.50 g of hydrated copper(II) sulfate, CuSO4·xH2O, is heated to constant mass, leaving 1.60 g of anhydrous CuSO4 (Mr = 159.6). What is the value of x?",
    ["2", "4", "5", "9"], 2,
    "Water lost = 2.50 − 1.60 = 0.90 g = 0.90 ÷ 18.0 = 0.050 mol. CuSO4 = 1.60 ÷ 159.6 = 0.0100 mol. Ratio 0.050 : 0.0100 = 5, so x = 5."],
  ["Complete combustion of 0.10 mol of a hydrocarbon gives 0.40 mol of CO2 and 0.50 mol of H2O. What is its molecular formula?",
    ["C4H10", "C4H5", "C2H5", "C4H8"], 0,
    "Each mole of hydrocarbon gives 4 mol CO2 (4 C atoms) and 5 mol H2O (10 H atoms), so C4H10. C2H5 is its empirical formula; C4H5 forgets that each H2O has two H atoms."]);

M("chem-amounts.2",
  ["Which equation for the complete combustion of propane is correctly balanced?",
    ["C3H8 + 4O2 → 3CO2 + 4H2O", "C3H8 + 5O2 → 3CO2 + 4H2O", "C3H8 + 5O2 → 3CO2 + 8H2O", "C3H8 + 7O2 → 3CO2 + 4H2O"], 1,
    "3 C atoms give 3CO2 and 8 H atoms give 4H2O. That needs 6 + 4 = 10 O atoms on the right, which is 5O2."],
  ["Silver nitrate solution is added to sodium chloride solution and a white precipitate forms. Which is the ionic equation?",
    ["AgNO3 + NaCl → AgCl + NaNO3", "Na⁺(aq) + NO3⁻(aq) → NaNO3(s)", "Ag⁺(aq) + Cl⁻(aq) → AgCl(aq)", "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)"], 3,
    "Na⁺ and NO3⁻ are spectator ions. The precipitate is solid silver chloride, so its state symbol is (s), not (aq)."],
  ["Which is the ionic equation for the reaction of magnesium with dilute hydrochloric acid?",
    ["Mg(s) + 2H⁺(aq) → Mg²⁺(aq) + H2(g)", "Mg(s) + H⁺(aq) → Mg²⁺(aq) + H2(g)", "Mg(s) + 2HCl(aq) → MgCl2(aq) + H2(g)", "Mg(s) + 2Cl⁻(aq) → MgCl2(aq)"], 0,
    "Cl⁻ is a spectator ion. The ionic equation must balance in atoms and in charge: 2H⁺ gives +2 on the left, matching Mg²⁺ on the right. The third option is the full equation."]);

M("chem-amounts.3",
  ["What mass of calcium oxide forms when 25.0 g of calcium carbonate is heated until it fully decomposes? (Mr: CaCO3 = 100.1, CaO = 56.1)",
    ["44.6 g", "11.0 g", "14.0 g", "25.0 g"], 2,
    "CaCO3 → CaO + CO2 is 1 : 1. Moles CaCO3 = 25.0 ÷ 100.1 = 0.250 mol, so mass CaO = 0.250 × 56.1 = 14.0 g. 11.0 g is the mass of CO2 lost."],
  ["Ethanol is made by fermentation: C6H12O6 → 2C2H5OH + 2CO2. What is the atom economy for ethanol? (Mr: C6H12O6 = 180.0, C2H5OH = 46.0)",
    ["25.6%", "51.1%", "48.9%", "100%"], 1,
    "Atom economy = mass of wanted product ÷ total mass of reactants × 100 = (2 × 46.0) ÷ 180.0 × 100 = 51.1%. Forgetting the 2 gives 25.6%; 48.9% is the share wasted as CO2."],
  ["Why is the atom economy of an addition reaction always 100%?",
    ["There is only one product, so no atoms are wasted", "The percentage yield is always 100%", "No energy is lost to the surroundings", "The reactants are always used in excess"], 0,
    "Atom economy compares the mass of the wanted product with the mass of all reactants. In an addition reaction all the atoms end up in the one product. Yield is a different measure and is rarely 100%."]);

M("chem-amounts.4",
  ["What volume of water must be added to 50.0 cm³ of 2.00 mol dm⁻³ acid to dilute it to 0.500 mol dm⁻³?",
    ["200 cm³", "100 cm³", "150 cm³", "12.5 cm³"], 2,
    "The concentration falls by a factor of 4, so the final volume is 4 × 50.0 = 200 cm³. The water added is 200 − 50.0 = 150 cm³; 200 cm³ is the final volume, not the water added."],
  ["25.0 cm³ of sodium carbonate solution reacts with 20.0 cm³ of 0.100 mol dm⁻³ HCl: Na2CO3 + 2HCl → 2NaCl + H2O + CO2. What is the concentration of the sodium carbonate?",
    ["0.0400 mol dm⁻³", "0.0800 mol dm⁻³", "0.160 mol dm⁻³", "0.0625 mol dm⁻³"], 0,
    "Moles HCl = 0.100 × 20.0 ÷ 1000 = 2.00 × 10⁻³. The ratio is 1 : 2, so Na2CO3 = 1.00 × 10⁻³ mol in 0.0250 dm³ = 0.0400 mol dm⁻³. Using 1 : 1 gives 0.0800."]);

M("chem-amounts.5",
  ["What is the volume of 0.0500 mol of an ideal gas at 298 K and 101 kPa? (R = 8.31 J mol⁻¹ K⁻¹)",
    ["1.23 m³", "1.23 dm³", "0.123 dm³", "0.0123 dm³"], 1,
    "V = nRT ÷ p = 0.0500 × 8.31 × 298 ÷ 101 000 = 1.23 × 10⁻³ m³ = 1.23 dm³. With p in Pa the answer comes out in m³, so multiply by 1000 for dm³."],
  ["How many moles of gas are in 240 cm³ at room temperature and pressure? (molar volume = 24.0 dm³ mol⁻¹)",
    ["10.0", "0.100", "0.0100", "5760"], 2,
    "240 cm³ = 0.240 dm³. Moles = 0.240 ÷ 24.0 = 0.0100 mol. Using 240 without converting to dm³ gives 10.0."],
  ["A student measures the molar volume of a gas by reacting a metal carbonate with excess acid and collecting the gas in a syringe. Which change would NOT change the volume of gas collected?",
    ["Using a larger excess of the acid", "Letting some gas escape before the bung is fitted", "Using a smaller mass of the metal carbonate", "Doing the experiment at a higher temperature"], 0,
    "The carbonate is the limiting reagent, so more excess acid makes no more gas. Gas escaping, less carbonate or a higher temperature (gas expands) all change the volume measured."],
  ["What volume of oxygen is needed to burn 50 cm³ of methane completely? All volumes are measured at the same temperature and pressure.",
    ["25 cm³", "50 cm³", "100 cm³", "150 cm³"], 2,
    "CH4 + 2O2 → CO2 + 2H2O. Equal volumes of gases contain equal numbers of moles (Avogadro), so 50 cm³ of CH4 needs 2 × 50 = 100 cm³ of O2."]);

M("chem-atomic.0",
  ["Which species has 16 protons, 18 neutrons and 18 electrons?",
    ["³⁴S²⁻", "³⁴Cl⁻", "³²S²⁻", "³⁴Ar"], 0,
    "16 protons means sulfur. 18 neutrons gives mass number 16 + 18 = 34. 18 electrons is two more than the protons, so the charge is 2−. ³²S²⁻ has only 16 neutrons."],
  ["Isotopes of an element have the same chemical properties. Why?",
    ["They have the same number of neutrons", "They have the same mass number", "They have the same electron configuration", "They have the same relative atomic mass"], 2,
    "Chemical reactions involve electrons, and isotopes have the same number of electrons arranged in the same way. They differ in neutrons and so in mass number."]);

M("chem-atomic.1",
  ["Gallium is 60.1% ⁶⁹Ga and 39.9% ⁷¹Ga. What is its relative atomic mass?",
    ["69.6", "69.8", "70.0", "70.2"], 1,
    "Ar = (69 × 60.1 + 71 × 39.9) ÷ 100 = (4146.9 + 2832.9) ÷ 100 = 69.8. Swapping the abundances gives 70.2; a simple average gives 70.0."],
  ["Chlorine is 75% ³⁵Cl and 25% ³⁷Cl. In the mass spectrum of Cl2, what is the ratio of the peak heights at m/z = 70, 72 and 74?",
    ["9 : 6 : 1", "3 : 2 : 1", "9 : 3 : 1", "1 : 2 : 1"], 0,
    "Probabilities: ³⁵Cl–³⁵Cl = 3/4 × 3/4 = 9/16; ³⁵Cl–³⁷Cl in either order = 2 × 3/4 × 1/4 = 6/16; ³⁷Cl–³⁷Cl = 1/16. So 9 : 6 : 1."],
  ["At what m/z value is the peak for the ion ²⁴Mg²⁺?",
    ["24", "48", "12", "26"], 2,
    "m/z is mass divided by charge, so 24 ÷ 2 = 12. Most ions in a mass spectrum have a 1+ charge, so m/z usually equals the mass, but not here."]);

M("chem-atomic.2",
  ["Which equation represents the second ionisation energy of calcium?",
    ["Ca(g) → Ca²⁺(g) + 2e⁻", "Ca⁺(g) → Ca²⁺(g) + e⁻", "Ca⁺(s) → Ca²⁺(s) + e⁻", "Ca(g) + e⁻ → Ca⁻(g)"], 1,
    "The second ionisation energy removes one electron from each 1+ ion, all in the gas phase. The first option is the sum of the first and second ionisation energies."],
  ["The first four ionisation energies of an element are 738, 1451, 7733 and 10 541 kJ mol⁻¹. Which group is it in?",
    ["Group 1", "Group 2", "Group 3", "Group 4"], 1,
    "The big jump is between the second (1451) and third (7733) values, so the third electron comes from a shell nearer the nucleus. Two outer electrons means Group 2 (this is magnesium)."],
  ["Why is the first ionisation energy of aluminium lower than that of magnesium?",
    ["Aluminium has a smaller nuclear charge than magnesium", "The electron removed from aluminium is paired, so repulsion helps remove it", "The electron removed from aluminium is in a 3p orbital, higher in energy than 3s", "The outer electron of aluminium is in a new shell"], 2,
    "Aluminium has more protons, but its outer electron is in the 3p sub-shell, which is higher in energy and slightly more shielded than magnesium's 3s. Pairing explains the dip from phosphorus to sulfur, not this one."],
  ["Which shows the first ionisation energies of these Period 3 elements in increasing order?",
    ["Na < Mg < Al < Si", "Na < Al < Mg < Si", "Mg < Na < Al < Si", "Na < Al < Si < Mg"], 1,
    "Values are about Na 496, Al 578, Mg 738 and Si 787 kJ mol⁻¹. The general rise across the period has a dip at aluminium, whose electron comes from the higher-energy 3p sub-shell."]);

M("chem-atomic.3",
  ["What is the electron configuration of the Fe²⁺ ion? (Fe: atomic number 26)",
    ["1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁴ 4s²", "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²", "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶", "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s¹"], 2,
    "Fe is [Ar] 3d⁶ 4s². When a transition metal forms ions, the 4s electrons are lost first, so Fe²⁺ is [Ar] 3d⁶."],
  ["How many unpaired electrons does a nitrogen atom have in its ground state?",
    ["0", "1", "3", "5"], 2,
    "Nitrogen is 1s² 2s² 2p³. The three 2p electrons go into separate p orbitals with parallel spins before any pair up, so there are 3 unpaired electrons."],
  ["Which element has atoms with the electron configuration [Ar] 3d¹⁰ 4s¹?",
    ["Zinc", "Copper", "Nickel", "Potassium"], 1,
    "Copper is the exception: a full 3d sub-shell is more stable, so one 4s electron moves into 3d. Zinc is [Ar] 3d¹⁰ 4s² and potassium is [Ar] 4s¹."]);

M("chem-atomic.4",
  ["Which Period 3 element has the highest melting temperature?",
    ["Aluminium", "Silicon", "Phosphorus", "Sulfur"], 1,
    "Silicon has a giant covalent structure, so melting breaks many strong covalent bonds. Phosphorus and sulfur are simple molecules held by weak London forces."],
  ["Why does atomic radius decrease across Period 3?",
    ["Nuclear charge increases while shielding stays about the same", "Each element has one more electron shell", "The atoms get heavier", "Electrons repel each other less"], 0,
    "Across a period electrons are added to the same shell, so shielding barely changes, but each element has one more proton. The outer electrons are pulled closer."]);

M("chem-bonding.0",
  ["Which list is in order of increasing ionic radius?",
    ["Al³⁺, Mg²⁺, Na⁺, F⁻", "F⁻, Na⁺, Mg²⁺, Al³⁺", "Na⁺, Mg²⁺, Al³⁺, F⁻", "Mg²⁺, Al³⁺, Na⁺, F⁻"], 0,
    "These ions all have 10 electrons. The more protons, the more strongly those electrons are pulled in, so Al³⁺ (13 protons) is smallest and F⁻ (9 protons) is largest."],
  ["Which compound has the strongest ionic bonding?",
    ["NaF", "KCl", "CaO", "MgO"], 3,
    "Ionic bonding is stronger when the ions have larger charges and smaller radii. MgO and CaO both have 2+ and 2− ions, but Mg²⁺ is smaller than Ca²⁺."],
  ["Which observation is the best evidence that ionic compounds contain ions?",
    ["They have high melting temperatures", "They dissolve in water", "Coloured ions move towards the electrodes during electrolysis", "The solids do not conduct electricity"], 2,
    "In the copper(II) chromate(VI) experiment, blue Cu²⁺ moves to the negative electrode and yellow CrO4²⁻ to the positive one. Only charged particles would move like that."]);

M("chem-bonding.1",
  ["How many electrons are shared between the two atoms in a nitrogen molecule, N2?",
    ["2", "3", "6", "10"], 2,
    "N2 has a triple bond: three shared pairs, so 6 electrons. Each nitrogen also keeps one lone pair. 3 is the number of bonds, not electrons."],
  ["In which molecule does the central atom have fewer than eight electrons in its outer shell?",
    ["BF3", "NH3", "PCl5", "CO2"], 0,
    "Boron has three outer electrons and forms three bonds, giving it only six. PCl5 is the opposite case: phosphorus has ten electrons around it."],
  ["Aluminium chloride exists as Al2Cl6 molecules in the vapour. How do two AlCl3 units join?",
    ["Each aluminium atom donates a lone pair to a chlorine atom", "A lone pair on a chlorine atom forms a dative bond to an aluminium atom", "Hydrogen bonds form between the units", "Ionic bonds form between Al³⁺ and Cl⁻"], 1,
    "The aluminium in AlCl3 has only six outer electrons. A chlorine atom on the other unit donates a lone pair to it, and this happens twice, linking the two units."],
  ["Which bond is the shortest?",
    ["C–C", "C=C", "C≡C", "C–Cl"], 2,
    "More shared pairs pull the two nuclei closer together, so a triple bond is shorter and stronger than a double or single bond. C–Cl is longer still because Cl is larger."]);

M("chem-bonding.2",
  ["What is the shape of a PCl5 molecule?",
    ["Trigonal bipyramidal", "Square pyramidal", "Octahedral", "Pentagonal planar"], 0,
    "Phosphorus has five bonding pairs and no lone pairs. Five pairs are furthest apart as a trigonal bipyramid, with bond angles of 120° and 90°."],
  ["What is the shape of a XeF4 molecule?",
    ["Tetrahedral", "Square planar", "Octahedral", "Square pyramidal"], 1,
    "Xenon has 4 bonding pairs and 2 lone pairs, six pairs in all, arranged octahedrally. The two lone pairs sit opposite each other, leaving the four F atoms in a square plane."],
  ["What is the H–O–H bond angle in water?",
    ["104.5°", "107°", "109.5°", "180°"], 0,
    "Oxygen has 2 bonding pairs and 2 lone pairs. Each lone pair closes the angle by about 2.5° from 109.5°, so 104.5°. 107° is for one lone pair, as in NH3."],
  ["Which pair of species have the same shape?",
    ["NH3 and BF3", "NH4⁺ and CH4", "H2O and CO2", "SF6 and PCl5"], 1,
    "NH4⁺ and CH4 both have four bonding pairs and no lone pairs, so both are tetrahedral. NH3 is pyramidal but BF3 is trigonal planar; H2O is bent but CO2 is linear."]);

M("chem-bonding.3",
  ["Which molecule is polar?",
    ["CCl4", "CO2", "BF3", "CHCl3"], 3,
    "All four have polar bonds, but in CCl4, CO2 and BF3 the dipoles cancel because the shapes are symmetrical. In CHCl3 the C–H bond is different, so the dipoles do not cancel."],
  ["Which cation is the most polarising?",
    ["Na⁺", "K⁺", "Mg²⁺", "Al³⁺"], 3,
    "Polarising power is highest for small ions with a large charge, that is, a high charge density. Al³⁺ has the highest charge and the smallest radius of these."]);

M("chem-bonding.4",
  ["Which metal has the highest melting temperature?",
    ["Sodium", "Magnesium", "Aluminium", "Potassium"], 2,
    "Aluminium forms 3+ ions and gives three electrons each to the delocalised sea, and Al³⁺ is the smallest of these ions, so its metallic bonding is strongest."],
  ["Why do solid metals conduct electricity?",
    ["Their positive ions can move through the lattice", "They contain delocalised electrons that can move through the structure", "They contain free protons", "Their electrons are held in fixed orbitals"], 1,
    "The delocalised electrons carry the charge. The positive ions stay in fixed positions in the lattice; ions only carry current in molten or dissolved ionic compounds."]);

M("chem-bonding.5",
  ["Why is graphite soft and slippery?",
    ["The covalent bonds within each layer are weak", "There are only weak London forces between the layers, so they slide over each other", "It contains delocalised electrons", "Its atoms are held by ionic bonds"], 1,
    "Within each layer the covalent bonds are very strong. Between the layers there are only weak London forces, so layers slide easily, which is why graphite is used as a lubricant."],
  ["A substance melts at 1610 °C, is insoluble in water, and does not conduct electricity when solid or molten. What is its structure?",
    ["Giant covalent", "Giant ionic", "Simple molecular", "Metallic"], 0,
    "A very high melting point means a giant structure. Giant ionic compounds conduct when molten, and metals conduct as solids, so it must be giant covalent, like silicon dioxide."]);

M("chem-alkanes.0",
  ["What is the systematic name of CH3CH(CH3)CH2CH3?",
    ["3-methylbutane", "2-methylbutane", "Pentane", "2-ethylpropane"], 1,
    "The longest chain has four carbons (butane), with a methyl branch. Numbering from the end nearest the branch puts it on carbon 2, so 2-methylbutane, not 3-methylbutane."],
  ["What is the general formula of the cycloalkanes?",
    ["CnH2n+2", "CnH2n", "CnH2n−2", "CnHn"], 1,
    "Joining the ends of an alkane chain into a ring removes two hydrogen atoms, so CnH2n+2 becomes CnH2n, the same as the alkenes. Cyclohexane is C6H12."]);

M("chem-alkanes.1",
  ["How many structural isomers have the molecular formula C5H12?",
    ["2", "3", "4", "5"], 1,
    "Pentane, 2-methylbutane and 2,2-dimethylpropane. Other drawings, such as 3-methylbutane, are the same molecule as one of these named differently."],
  ["Which pair of compounds are chain isomers?",
    ["Propan-1-ol and propan-2-ol", "Ethanol and methoxymethane", "Butane and 2-methylpropane", "But-1-ene and cyclobutane"], 2,
    "Chain isomers differ in the carbon skeleton. Propan-1-ol and propan-2-ol are positional isomers; the other two pairs have different functional groups."]);

M("chem-alkanes.2",
  ["Why are long-chain alkanes from crude oil cracked?",
    ["To remove sulfur impurities", "To make shorter alkanes and alkenes, which are in higher demand", "To make the chains longer", "To make the fractions easier to distil"], 1,
    "Crude oil contains more long-chain fractions than are needed. Cracking breaks them into shorter alkanes for fuels and alkenes for making polymers and other chemicals."],
  ["What does reforming do?",
    ["Breaks long alkanes into shorter ones", "Converts straight-chain alkanes into branched and cyclic hydrocarbons", "Turns alkenes into alkanes", "Separates crude oil into fractions"], 1,
    "Reforming rearranges straight chains into branched alkanes, cycloalkanes and arenes. These burn more smoothly in engines, so they make better petrol."]);

M("chem-alkanes.3",
  ["Which balanced equation shows incomplete combustion of methane to form carbon monoxide?",
    ["2CH4 + 3O2 → 2CO + 4H2O", "CH4 + O2 → CO + 2H2O", "CH4 + 2O2 → CO2 + 2H2O", "2CH4 + 5O2 → 2CO + 4H2O"], 0,
    "2CH4 gives 2C and 8H, so 2CO and 4H2O, which contain 2 + 4 = 6 O atoms, that is 3O2. The second option is unbalanced, and the third is complete combustion."],
  ["Which reaction takes place in a catalytic converter?",
    ["2CO + 2NO → 2CO2 + N2", "N2 + O2 → 2NO", "2SO2 + O2 → 2SO3", "C + O2 → CO2"], 0,
    "The catalyst lets the two pollutants, carbon monoxide and nitrogen monoxide, react with each other to form carbon dioxide and nitrogen. N2 + O2 → 2NO is how NO forms in the engine."],
  ["Biofuels are described as 'carbon neutral', but they are not completely so. Why?",
    ["Plants release more carbon dioxide than they absorb", "Burning a biofuel produces no carbon dioxide", "Energy from fossil fuels is used to grow, harvest and process the crops", "Biofuels contain sulfur"], 2,
    "The carbon dioxide released on burning was absorbed as the plant grew, but fertilisers, farm machinery, transport and processing usually burn fossil fuels, which adds extra CO2."]);

M("chem-alkanes.4",
  ["Which is the initiation step in the reaction of methane with chlorine in UV light?",
    ["CH4 → CH3• + H•", "Cl2 → 2Cl•", "Cl• + CH4 → HCl + CH3•", "Cl2 → Cl⁺ + Cl⁻"], 1,
    "UV light breaks the weakest bond, Cl–Cl, homolytically: each chlorine atom keeps one electron, giving two radicals. Splitting into ions (heterolysis) does not happen here."],
  ["Which is a propagation step in the chlorination of methane?",
    ["Cl• + Cl• → Cl2", "CH3• + Cl• → CH3Cl", "CH3• + Cl2 → CH3Cl + Cl•", "CH4 + Cl• → CH3Cl + H•"], 2,
    "A propagation step uses one radical and makes another, so the chain continues. Steps where two radicals join are termination. The last option is not a real step: the H• radical does not form."],
  ["Which termination step forms ethane during the chlorination of methane?",
    ["CH3• + CH3• → C2H6", "CH3• + Cl• → CH3Cl", "CH4 + CH3• → C2H6 + H•", "Cl• + Cl• → Cl2"], 0,
    "Two methyl radicals join to form ethane. This is why small amounts of ethane, and then chloroethane, appear in the product mixture."],
  ["Why is free radical substitution a poor way to make pure chloromethane?",
    ["The reaction needs a catalyst", "Further substitution gives a mixture including CH2Cl2, CHCl3 and CCl4", "Methane does not react with chlorine", "The reaction is too slow"], 1,
    "Chlorine radicals can also remove hydrogen from chloromethane, so more chlorine atoms are substituted. The product is a mixture that must be separated."]);

M("chem-alkanes.5",
  ["What is the difference between a hazard and a risk?",
    ["They mean the same thing", "A hazard is the chance of harm; a risk is the thing that causes it", "A hazard is something that could cause harm; a risk is the chance of harm under the conditions used", "A hazard only applies to toxic substances"], 2,
    "A substance is a hazard if it could cause harm, for example by being flammable. The risk depends on how it is used, so it can be reduced, for example by using small amounts."],
  ["Why is ethanol heated in a water bath rather than over a Bunsen burner flame?",
    ["Ethanol is flammable", "Ethanol is corrosive", "A water bath heats faster", "Ethanol is toxic"], 0,
    "Ethanol vapour catches fire easily, so a naked flame is a fire risk. An electric water bath heats it with no flame and also keeps the temperature steady."]);

M("chem-alkenes.0",
  ["How is a π bond formed?",
    ["By end-on overlap of two s orbitals", "By sideways overlap of two p orbitals", "By end-on overlap of two p orbitals", "By transfer of electrons from one atom to another"], 1,
    "A π bond forms when p orbitals on neighbouring atoms overlap sideways, putting electron density above and below the bond axis. End-on overlap gives a σ bond."],
  ["How many σ bonds and π bonds are there in a molecule of ethene, C2H4?",
    ["5 σ and 1 π", "4 σ and 2 π", "6 σ and 0 π", "4 σ and 1 π"], 0,
    "Four C–H bonds and the C=C σ bond make 5 σ bonds; the second bond of the C=C is the one π bond. A double bond is always one σ plus one π."]);

M("chem-alkenes.1",
  ["Which compound has E/Z isomers?",
    ["But-1-ene", "But-2-ene", "2-methylpropene", "Propene"], 1,
    "E/Z isomerism needs two different groups on each carbon of the C=C. In but-2-ene each carbon has a CH3 and an H. In the others one carbon has two identical groups (two H or two CH3)."],
  ["Why does but-2-ene exist as E and Z isomers?",
    ["The molecule can rotate freely about the C=C bond", "There is restricted rotation about the C=C bond and each carbon of the double bond has two different groups", "It has a chiral carbon atom", "It has two different functional groups"], 1,
    "The π bond stops rotation about the C=C, so groups are fixed on one side or the other. Both conditions are needed: restricted rotation and two different groups on each carbon."],
  ["Which compound can exist as E/Z isomers?",
    ["CH2=CCl2", "(CH3)2C=CHCH3", "ClCH=CHCl", "CH2=CHCH3"], 2,
    "In ClCH=CHCl each carbon of the double bond carries one Cl and one H. In each of the others, one carbon has two identical groups attached, so there is only one arrangement."]);

M("chem-alkenes.2",
  ["What is the major product when hydrogen bromide reacts with 2-methylpropene, (CH3)2C=CH2?",
    ["1-bromo-2-methylpropane", "2-bromo-2-methylpropane", "2-bromobutane", "1,2-dibromo-2-methylpropane"], 1,
    "H⁺ adds to the CH2 end, giving a tertiary carbocation on the carbon with two methyl groups, which is the most stable. Br⁻ then bonds there."],
  ["Why is 2-bromopropane the major product when HBr adds to propene?",
    ["The primary carbocation is more stable", "The secondary carbocation is more stable, because two alkyl groups push electrons towards the positive carbon", "Bromine always bonds to the middle carbon", "The reaction is a free radical substitution"], 1,
    "Alkyl groups release electron density, which spreads out the positive charge. The secondary carbocation has two alkyl groups and is more stable, so it forms faster and gives the major product."],
  ["In the first step of the reaction between bromine and ethene, what happens?",
    ["A bromine radical attacks the double bond", "The π electrons of the C=C attack the δ+ bromine atom of a polarised Br2 molecule", "A bromide ion attacks a carbon atom", "Bromine attacks a hydrogen atom of ethene"], 1,
    "The high electron density of the π bond induces a dipole in Br2. The π electrons attack the δ+ bromine and the Br–Br bond breaks heterolytically, giving a carbocation and Br⁻."],
  ["Ethene is bubbled through bromine water. What is the main organic product?",
    ["2-bromoethanol", "1,2-dibromoethane", "Ethanol", "Bromoethane"], 0,
    "Water molecules are far more common than Br⁻ ions in bromine water, so the carbocation is mostly attacked by water, giving 2-bromoethanol. Some 1,2-dibromoethane also forms."]);

M("chem-alkenes.3",
  ["Which compound decolourises bromine water at room temperature?",
    ["Cyclohexane", "Cyclohexene", "Benzene", "Hexane"], 1,
    "Cyclohexene has a C=C bond that adds bromine. Benzene has delocalised π electrons but does not react with bromine water, because addition would destroy its stable ring."],
  ["Ethene is shaken with cold, dilute, acidified potassium manganate(VII). What is the organic product and the colour change?",
    ["Ethane-1,2-diol; purple to colourless", "Ethanol; orange to green", "Ethanoic acid; purple to colourless", "Ethane-1,2-diol; orange to colourless"], 0,
    "The manganate(VII) oxidises the alkene, adding an OH group to each carbon of the double bond to give a diol. The purple MnO4⁻ is reduced to almost colourless Mn²⁺."]);

M("chem-alkenes.4",
  ["What is the repeat unit of poly(propene)?",
    ["–CH2–CH2–CH2–", "–CH2–CH(CH3)–", "–CH(CH3)–CH(CH3)–", "–CH=CH(CH3)–"], 1,
    "In addition polymerisation only the C=C opens up. Propene is CH2=CHCH3, so the repeat unit is two carbons with a methyl branch. The polymer has no C=C left."],
  ["Why are poly(alkenes) a problem in landfill?",
    ["They are soluble in water", "They are saturated and unreactive, so they are not biodegradable", "They contain double bonds that react with air", "They release chlorine"], 1,
    "The polymer chain has only strong, non-polar C–C and C–H bonds, which microbes cannot break down. Their lack of reactivity is useful in use but a problem as waste."]);

/* ---------- Unit 2 and the Unit 3 practical skills ---------- */
M("chem-energetics1.0",
  ["Which equation represents the standard enthalpy change of formation of water?",
    ["2H2(g) + O2(g) → 2H2O(l)", "H2(g) + ½O2(g) → H2O(l)", "H2(g) + ½O2(g) → H2O(g)", "H2O(l) → H2(g) + ½O2(g)"], 1,
    "Formation makes one mole of the compound from its elements in their standard states. Water's standard state is liquid, so (l), and the first option makes two moles."],
  ["Which equation represents the standard enthalpy change of combustion of ethanol?",
    ["C2H5OH(l) + 3O2(g) → 2CO2(g) + 3H2O(l)", "C2H5OH(l) + 3O2(g) → 2CO2(g) + 3H2O(g)", "2C2H5OH(l) + 6O2(g) → 4CO2(g) + 6H2O(l)", "C2H5OH(g) + 3O2(g) → 2CO2(g) + 3H2O(l)"], 0,
    "Combustion is per mole of the fuel, burnt completely in oxygen, with everything in its standard state at 298 K: ethanol and water are liquids."]);

M("chem-energetics1.1",
  ["The temperature of 50.0 cm³ of solution rises by 6.0 °C. How much heat energy was given out? (c = 4.18 J g⁻¹ °C⁻¹; 1 cm³ of solution has a mass of 1.00 g)",
    ["1.25 kJ", "1254 kJ", "0.209 kJ", "12.5 kJ"], 0,
    "Q = mcΔT = 50.0 × 4.18 × 6.0 = 1254 J = 1.25 kJ. The answer comes out in joules, so divide by 1000 for kJ."],
  ["In a reaction, 0.0250 mol of acid gives out 1.254 kJ of heat. What is the enthalpy change per mole of acid?",
    ["+50.2 kJ mol⁻¹", "−50.2 kJ mol⁻¹", "−5.02 kJ mol⁻¹", "−0.0314 kJ mol⁻¹"], 1,
    "ΔH = −Q ÷ moles = −1.254 ÷ 0.0250 = −50.2 kJ mol⁻¹. The sign is negative because heat was given out (exothermic)."],
  ["A student measures the enthalpy change of combustion of a fuel with a spirit burner and a metal can of water. The value is much less exothermic than the data book value. What is the main reason?",
    ["Heat is lost to the surroundings and combustion is incomplete", "The water was heated too quickly", "Too much fuel was burnt", "The specific heat capacity of water is too large"], 0,
    "Much of the heat warms the air and the can, not the water, and some fuel burns to carbon or CO, releasing less energy. Both make the measured value less negative."]);

M("chem-energetics1.2",
  ["Enthalpy changes of combustion (kJ mol⁻¹): C(s) −394, H2(g) −286, CH4(g) −890. What is the enthalpy change of formation of methane?",
    ["−76 kJ mol⁻¹", "+76 kJ mol⁻¹", "+210 kJ mol⁻¹", "−1856 kJ mol⁻¹"], 0,
    "ΔfH = ΣΔcH(reactants) − ΣΔcH(products) = [−394 + 2 × (−286)] − (−890) = −966 + 890 = −76 kJ mol⁻¹. Forgetting the 2 for H2 gives +210."],
  ["ΔfH values (kJ mol⁻¹): CaCO3 −1207, CaO −635, CO2 −394. What is ΔH for CaCO3 → CaO + CO2?",
    ["−178 kJ mol⁻¹", "+178 kJ mol⁻¹", "−2236 kJ mol⁻¹", "+572 kJ mol⁻¹"], 1,
    "ΔrH = ΣΔfH(products) − ΣΔfH(reactants) = (−635 − 394) − (−1207) = +178 kJ mol⁻¹. It is endothermic, which is why limestone must be heated strongly."]);

M("chem-energetics1.3",
  ["Bond enthalpies (kJ mol⁻¹): H–H 436, Cl–Cl 243, H–Cl 432. What is ΔH for H2(g) + Cl2(g) → 2HCl(g)?",
    ["+185 kJ mol⁻¹", "−185 kJ mol⁻¹", "+247 kJ mol⁻¹", "−432 kJ mol⁻¹"], 1,
    "Bonds broken = 436 + 243 = 679. Bonds made = 2 × 432 = 864. ΔH = 679 − 864 = −185 kJ mol⁻¹. Using only one H–Cl bond gives +247."],
  ["Bond enthalpies (kJ mol⁻¹): C=C 612, C–C 348, H–H 436, C–H 412. What is ΔH for C2H4 + H2 → C2H6?",
    ["−124 kJ mol⁻¹", "+124 kJ mol⁻¹", "−536 kJ mol⁻¹", "+1048 kJ mol⁻¹"], 0,
    "Broken: C=C + H–H = 612 + 436 = 1048. Made: C–C + 2 C–H = 348 + 824 = 1172. ΔH = 1048 − 1172 = −124 kJ mol⁻¹. The four C–H bonds already in ethene cancel out."]);

M("chem-imf.0",
  ["Which compound forms hydrogen bonds between its own molecules?",
    ["CH3OCH3", "CH3OH", "CH3CHO", "CH3Cl"], 1,
    "Hydrogen bonding needs an H atom bonded directly to N, O or F. Methanol has an O–H group. The others contain O or Cl but no H on it."],
  ["Which intermolecular forces act between propanone molecules, CH3COCH3?",
    ["London forces only", "London forces and permanent dipole–dipole forces", "Hydrogen bonds", "Covalent bonds"], 1,
    "Every molecule has London forces. The polar C=O bond gives propanone a permanent dipole. It cannot hydrogen bond with itself because no H is bonded to the oxygen."],
  ["Why do the boiling points of the halogens increase from fluorine to iodine?",
    ["The covalent bonds get stronger", "The molecules have more electrons, so London forces get stronger", "The molecules become more polar", "Hydrogen bonding increases"], 1,
    "Larger molecules have more electrons, which give bigger instantaneous and induced dipoles. Boiling separates the molecules, so no covalent bonds break."]);

M("chem-imf.1",
  ["Ethanol (Mr 46) boils at 78 °C but propane (Mr 44) boils at −42 °C. Why?",
    ["Ethanol has more electrons", "Ethanol molecules form hydrogen bonds with each other", "The covalent bonds in ethanol are stronger", "Propane molecules are polar"], 1,
    "The two have similar numbers of electrons, so similar London forces. Ethanol's O–H group forms hydrogen bonds, which need much more energy to overcome."],
  ["Pentane boils at 36 °C and 2,2-dimethylpropane, an isomer, boils at 10 °C. Why?",
    ["2,2-dimethylpropane has fewer electrons", "The branched molecules have fewer points of contact, so London forces are weaker", "Pentane forms hydrogen bonds", "The branched isomer has stronger covalent bonds"], 1,
    "Both have the same number of electrons. Branched molecules are more compact and cannot pack as closely, so there is less surface contact and weaker London forces."]);

M("chem-groups.0",
  ["What is the oxidation number of chromium in Cr2O7²⁻?",
    ["+3", "+6", "+7", "+12"], 1,
    "Seven oxygens give −14 and the ion's charge is −2, so the two Cr atoms total +12, which is +6 each. +12 forgets to divide by two."],
  ["What is the oxidation number of chlorine in the chlorate ion, ClO3⁻?",
    ["−1", "+3", "+5", "+7"], 2,
    "Three oxygens give −6. The ion's charge is −1, so Cl = −1 − (−6) = +5. That is why the ion is called chlorate(V)."],
  ["Which half-equation shows the reduction of manganate(VII) ions in acidic solution?",
    ["MnO4⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H2O", "MnO4⁻ + 8H⁺ + 3e⁻ → Mn²⁺ + 4H2O", "MnO4⁻ + 4H⁺ + 5e⁻ → Mn²⁺ + 2H2O", "MnO4⁻ + 8H⁺ → Mn²⁺ + 4H2O + 5e⁻"], 0,
    "Mn goes from +7 to +2, gaining 5 electrons. Four O atoms need 8H⁺ to form 4H2O. Check charges: −1 + 8 − 5 = +2 on the left matches Mn²⁺. Electrons on the right would be oxidation."],
  ["Chlorine reacts with cold sodium hydroxide: Cl2 + 2OH⁻ → Cl⁻ + ClO⁻ + H2O. What happens to the chlorine?",
    ["It is only oxidised", "It is only reduced", "It is oxidised from 0 to +1 and reduced from 0 to −1", "It is neither oxidised nor reduced"], 2,
    "This is disproportionation: one element is both oxidised and reduced. One Cl atom goes to Cl⁻ (−1) and the other to ClO⁻ (+1)."]);

M("chem-groups.1",
  ["Which Group 2 hydroxide is the least soluble in water?",
    ["Mg(OH)2", "Ca(OH)2", "Sr(OH)2", "Ba(OH)2"], 0,
    "The hydroxides become more soluble down the group, so magnesium hydroxide is the least soluble. Group 2 sulfates show the opposite trend."],
  ["Which equation shows barium reacting with water?",
    ["Ba + H2O → BaO + H2", "Ba + 2H2O → Ba(OH)2 + H2", "Ba + 2H2O → Ba(OH)2 + O2", "2Ba + H2O → Ba2O + H2"], 1,
    "Group 2 metals react with cold water to form the hydroxide and hydrogen. Magnesium reacts with steam to form the oxide instead."],
  ["Magnesium is heated in steam. What forms?",
    ["Magnesium oxide and hydrogen", "Magnesium hydroxide and hydrogen", "Magnesium hydroxide and oxygen", "No reaction takes place"], 0,
    "Mg + H2O(g) → MgO + H2, with a bright white glow. With cold water magnesium reacts only very slowly, forming the hydroxide."],
  ["Which Group 2 sulfate is the least soluble in water?",
    ["MgSO4", "CaSO4", "SrSO4", "BaSO4"], 3,
    "Sulfates become less soluble down the group. Barium sulfate is so insoluble that it forms a white precipitate in the test for sulfate ions, and is safe to swallow for X-rays."]);

M("chem-groups.2",
  ["Which nitrate decomposes at the lowest temperature?",
    ["Mg(NO3)2", "Ba(NO3)2", "NaNO3", "KNO3"], 0,
    "Mg²⁺ is small and doubly charged, so it has a high charge density and polarises the nitrate ion most, weakening its N–O bonds. Group 1 nitrates are the most stable."],
  ["What flame colour do potassium compounds give?",
    ["Yellow", "Lilac", "Brick red", "Apple green"], 1,
    "Potassium gives lilac. Sodium is yellow, calcium is brick red and barium is apple green."]);

M("chem-groups.3",
  ["Which mixture reacts?",
    ["Bromine water and potassium iodide solution", "Iodine solution and potassium bromide solution", "Bromine water and potassium chloride solution", "Iodine solution and potassium chloride solution"], 0,
    "A halogen oxidises the halide ions of halogens below it: Br2 + 2I⁻ → 2Br⁻ + I2, turning the solution brown. Iodine is too weak an oxidising agent to oxidise bromide or chloride."],
  ["Which halogen is the strongest oxidising agent?",
    ["Chlorine", "Bromine", "Iodine", "Astatine"], 0,
    "Oxidising power decreases down Group 7. Smaller atoms attract an extra electron more strongly because it enters a shell closer to the nucleus with less shielding."]);

M("chem-groups.4",
  ["Which product forms when concentrated sulfuric acid reacts with sodium iodide but NOT when it reacts with sodium bromide?",
    ["Hydrogen sulfide, H2S", "Sulfur dioxide, SO2", "A hydrogen halide", "Sodium hydrogensulfate"], 0,
    "Iodide is a stronger reducing agent than bromide, so it reduces sulfur all the way from +6 to −2 in H2S. Bromide only reduces it to +4 in SO2, which both reactions produce."],
  ["A solution gives a cream precipitate with silver nitrate. The precipitate dissolves in concentrated ammonia but not in dilute ammonia. Which ion is present?",
    ["Chloride", "Bromide", "Iodide", "Fluoride"], 1,
    "AgCl is white and dissolves in dilute ammonia; AgBr is cream and needs concentrated ammonia; AgI is yellow and is insoluble in both. AgF is soluble, so no precipitate forms."]);

M("chem-groups.5",
  ["Which test shows that a solid contains ammonium ions?",
    ["Add dilute acid; the gas turns limewater milky", "Warm with sodium hydroxide solution; the gas turns damp red litmus blue", "Add silver nitrate; a white precipitate forms", "Do a flame test; a lilac flame is seen"], 1,
    "NH4⁺ + OH⁻ → NH3 + H2O on warming. Ammonia is the only common alkaline gas, so it turns damp red litmus blue. The limewater test is for carbonates."],
  ["Which test shows the presence of carbonate ions?",
    ["Add dilute acid; the gas turns limewater milky", "Add barium chloride; a white precipitate forms", "Add sodium hydroxide; a blue precipitate forms", "Add silver nitrate; a yellow precipitate forms"], 0,
    "Carbonates react with acid to give carbon dioxide, which turns limewater milky. A white precipitate with barium chloride, after adding acid, is the test for sulfate."],
  ["Why is a burette rinsed with the solution it will contain before a titration?",
    ["To remove air bubbles", "So the solution is not diluted by water left in the burette", "To warm the burette", "To make the end point easier to see"], 1,
    "Water left in the burette would dilute the solution and lower its concentration, so a larger titre would be needed. The conical flask, by contrast, is rinsed with water only."],
  ["Titres (cm³): rough 24.50, then 23.95, 24.05 and 23.80. What is the mean titre to use?",
    ["24.08 cm³", "23.93 cm³", "24.00 cm³", "23.88 cm³"], 2,
    "Use only concordant titres, within 0.10 cm³ of each other: 23.95 and 24.05, giving a mean of 24.00 cm³. The rough titre and 23.80 are left out."]);

M("chem-kin-eq1.0",
  ["How does the Maxwell–Boltzmann distribution of a gas change when the temperature is raised?",
    ["The peak moves to higher energy and becomes lower, and more molecules have energy at or above Ea", "The peak becomes higher and moves to lower energy", "The activation energy decreases", "The area under the curve increases"], 0,
    "At higher temperature more molecules have high energies, so the curve flattens and shifts right. The number of molecules, and so the area, stays the same, and Ea does not change."],
  ["How does a catalyst increase the rate of a reaction?",
    ["It gives the particles more energy", "It provides a route with a lower activation energy, so more molecules have enough energy to react", "It changes the shape of the Maxwell–Boltzmann distribution", "It increases the equilibrium yield"], 1,
    "The distribution of energies is unchanged, but with Ea lower a larger proportion of collisions have enough energy. A catalyst speeds up forward and back reactions equally."]);

M("chem-kin-eq1.1",
  ["Why does increasing the concentration of a reactant in solution increase the rate?",
    ["The particles have more energy", "There are more particles per unit volume, so collisions are more frequent", "The activation energy is lower", "The particles move faster"], 1,
    "More particles in the same volume means more collisions per second, so more successful collisions per second. The energy of each collision is unchanged."],
  ["Why does powdered marble react faster with acid than the same mass of marble chips?",
    ["The powder has a larger surface area, so collisions with acid particles are more frequent", "The powder has a lower activation energy", "The powder contains more calcium carbonate", "The powder makes the acid more concentrated"], 0,
    "Only particles on the surface of the solid can be hit by acid particles. Powdering exposes far more surface, so more collisions happen each second."]);

M("chem-kin-eq1.2",
  ["What is the effect of adding a catalyst to a reaction at equilibrium?",
    ["The position moves to the right", "The position is unchanged, but equilibrium is reached faster", "The position moves to the left", "The equilibrium constant increases"], 1,
    "A catalyst speeds up the forward and back reactions equally, so the equilibrium position and the yield do not change. It only saves time."],
  ["2SO2(g) + O2(g) ⇌ 2SO3(g), ΔH = −196 kJ mol⁻¹. What is the effect of raising the temperature?",
    ["The equilibrium yield of SO3 increases", "The equilibrium yield of SO3 decreases", "The equilibrium yield is unchanged but the rate falls", "The reaction stops"], 1,
    "The forward reaction is exothermic. Raising the temperature shifts the position in the endothermic direction, to the left, so less SO3 is present at equilibrium, though it is reached faster."]);

M("chem-kin-eq1.3",
  ["Ammonia is made at about 450 °C even though a lower temperature gives a higher equilibrium yield. Why?",
    ["The catalyst only works above 450 °C", "At lower temperatures the rate is too slow, so 450 °C is a compromise between yield and rate", "Ammonia decomposes below 450 °C", "The reaction is endothermic"], 1,
    "The forward reaction is exothermic, so a low temperature favours ammonia, but the rate would be far too slow. 450 °C gives an acceptable yield quickly."],
  ["Why is the Haber process not run at a much higher pressure than about 200 atm?",
    ["Higher pressure would lower the yield", "Very high pressures need expensive, strong equipment and use a lot of energy", "The catalyst is poisoned at high pressure", "Nitrogen liquefies at high pressure"], 1,
    "Higher pressure would increase both rate and yield, but the cost of the plant and of compressing gases, and the safety risks, outweigh the gain."]);

M("chem-halo-alc.0",
  ["Which halogenoalkane is hydrolysed fastest when warmed with aqueous silver nitrate?",
    ["1-fluorobutane", "1-chlorobutane", "1-bromobutane", "1-iodobutane"], 3,
    "The rate depends on breaking the C–X bond. C–I is the longest and weakest bond, so the yellow AgI precipitate appears first. Bond strength matters more than bond polarity here."],
  ["2-bromopropane is heated under reflux with potassium hydroxide dissolved in ethanol. What is the main organic product?",
    ["Propan-2-ol", "Propene", "Propan-1-ol", "2-aminopropane"], 1,
    "In ethanol, OH⁻ acts as a base and removes HBr: an elimination reaction giving propene. In aqueous solution it acts as a nucleophile and gives propan-2-ol."],
  ["What forms when bromoethane is heated with excess concentrated ammonia in ethanol in a sealed tube?",
    ["Ethylamine", "Ethanol", "Ethene", "Ethanenitrile"], 0,
    "Ammonia is a nucleophile: its lone pair attacks the δ+ carbon and replaces Br, giving CH3CH2NH2. Excess ammonia reduces further substitution. KCN would give a nitrile."],
  ["In the reaction of hydroxide ions with 1-bromobutane, what happens?",
    ["OH⁻ attacks the δ+ carbon and the C–Br bond breaks heterolytically", "OH⁻ attacks the δ− bromine atom", "A bromine radical is formed", "A carbocation forms first, then is attacked"], 0,
    "OH⁻ is a nucleophile that uses its lone pair to attack the δ+ carbon. Both electrons of the C–Br bond go to bromine, which leaves as Br⁻. Primary halogenoalkanes react in one step."]);

M("chem-halo-alc.1",
  ["Which alcohol is tertiary?",
    ["Butan-1-ol", "Butan-2-ol", "2-methylpropan-1-ol", "2-methylpropan-2-ol"], 3,
    "A tertiary alcohol has the OH on a carbon bonded to three other carbons. In 2-methylpropan-2-ol carbon 2 carries two CH3 groups and the CH3 of the chain."],
  ["Propan-1-ol is heated under reflux with excess acidified potassium dichromate(VI). What is the product and the colour change?",
    ["Propanal; orange to green", "Propanoic acid; orange to green", "Propanone; orange to green", "Propanoic acid; green to orange"], 1,
    "Reflux with excess oxidising agent oxidises a primary alcohol fully to the carboxylic acid. Orange Cr2O7²⁻ is reduced to green Cr³⁺. Distilling off the product as it forms gives the aldehyde."],
  ["Which alcohol is NOT oxidised by acidified potassium dichromate(VI)?",
    ["Ethanol", "Propan-2-ol", "Butan-1-ol", "2-methylpropan-2-ol"], 3,
    "A tertiary alcohol has no hydrogen on the carbon bearing the OH, so it cannot be oxidised this way and the solution stays orange."],
  ["Which reagent converts ethanol into chloroethane at room temperature?",
    ["Phosphorus(V) chloride, PCl5", "Chlorine in UV light", "Sodium chloride solution", "Chlorine water"], 0,
    "PCl5 replaces the OH group with Cl, giving steamy fumes of HCl: CH3CH2OH + PCl5 → CH3CH2Cl + POCl3 + HCl. This reaction is also a test for the OH group."]);

M("chem-halo-alc.2",
  ["The molecular ion peak of a compound is at m/z = 58. Which compound could it be?",
    ["Butane", "Propane", "Propan-1-ol", "Ethanoic acid"], 0,
    "Mr of butane, C4H10, is 4 × 12 + 10 = 58. Propane is 44; propan-1-ol and ethanoic acid are both 60."],
  ["Which ion causes the peak at m/z = 43 in the mass spectrum of butanone, CH3COCH2CH3?",
    ["CH3CO⁺", "C2H5⁺", "CH3⁺", "C2H5CO⁺"], 0,
    "CH3CO⁺ has mass 12 + 3 + 12 + 16 = 43. C2H5⁺ is 29, CH3⁺ is 15, and C2H5CO⁺ is 57. Fragments must be positive ions to be detected."],
  ["Why is there a small peak one unit above the molecular ion peak in the spectrum of an organic compound?",
    ["Some molecules contain a ¹³C atom", "Some molecules gain a hydrogen atom", "The molecular ion has a 2+ charge", "Some molecules contain ²H atoms only"], 0,
    "About 1.1% of carbon atoms are ¹³C, so some molecules are one mass unit heavier. This M+1 peak gets bigger as the number of carbon atoms increases."]);

M("chem-halo-alc.3",
  ["An infrared spectrum has a very broad absorption from 2500 to 3300 cm⁻¹ and a strong absorption near 1700 cm⁻¹. What type of compound is it?",
    ["An alcohol", "A ketone", "A carboxylic acid", "An alkene"], 2,
    "The very broad band is the hydrogen-bonded O–H of a carboxylic acid, and 1700 cm⁻¹ is C=O. An alcohol's O–H is at 3200 to 3550 cm⁻¹ with no C=O."],
  ["How does an infrared spectrum show that ethanol has been fully oxidised to ethanal?",
    ["A new absorption appears near 3300 cm⁻¹", "The O–H absorption disappears and a C=O absorption appears near 1730 cm⁻¹", "The C–H absorption disappears", "All absorptions disappear"], 1,
    "Ethanal has no O–H group but has C=O. If any broad O–H absorption remains, some ethanol is still present, or it has been oxidised on to ethanoic acid."]);

M("chem-p1.0",
  ["Why is a polystyrene cup used to measure the enthalpy change of a reaction in solution?",
    ["It is a good insulator and has a low heat capacity", "It is unreactive with acids", "It is transparent", "It is easy to weigh"], 0,
    "Polystyrene lets very little heat in or out and absorbs very little heat itself, so almost all the energy change shows up as a temperature change of the solution."],
  ["To find an enthalpy change that cannot be measured directly, two reactions are carried out and a Hess cycle is used. What must be measured?",
    ["The temperature change of each reaction and the amounts reacting", "The rate of each reaction", "The volume of gas made", "The mass of product formed"], 0,
    "Each measured temperature change gives an enthalpy change (Q = mcΔT, then per mole). The Hess cycle combines the two, as for the hydration of copper(II) sulfate."]);

M("chem-p1.1",
  ["Which reagent gives a red precipitate with propanal but not with propanone?",
    ["Fehling's solution", "Tollens' reagent", "Bromine water", "2,4-dinitrophenylhydrazine"], 0,
    "Aldehydes reduce blue Fehling's solution to a red precipitate of copper(I) oxide; ketones do not. Tollens' gives a silver mirror, not a red precipitate, and 2,4-DNPH gives an orange precipitate with both."],
  ["To identify the halogen in a halogenoalkane, it is warmed with NaOH(aq), then dilute nitric acid is added before silver nitrate. Why is the nitric acid added?",
    ["To neutralise excess hydroxide ions, which would form a brown precipitate with silver ions", "To dissolve the halogenoalkane", "To make the precipitate form faster", "To oxidise the halide ions"], 0,
    "OH⁻ reacts with Ag⁺ to give a brown precipitate of silver oxide, which would hide the halide precipitate. Hydrochloric acid cannot be used because it adds chloride ions."]);

M("chem-p1.2",
  ["To what precision should a burette be read?",
    ["To the nearest 1 cm³", "To the nearest 0.1 cm³", "To the nearest 0.05 cm³", "To the nearest 0.01 cm³"], 2,
    "Burettes are marked every 0.1 cm³, and you can judge whether the meniscus is on a line or halfway between, so readings end in .00 or .05."],
  ["Why is the conical flask placed on a white tile during a titration?",
    ["To keep the flask clean", "To make the colour change at the end point easier to see", "To stop the flask from getting hot", "To make the flask easier to swirl"], 1,
    "A white background shows the first permanent colour change clearly, so you can stop adding from the burette at the right drop."]);

M("chem-p1.3",
  ["A burette has an uncertainty of ±0.05 cm³ for each reading. What is the percentage uncertainty in a titre of 25.00 cm³?",
    ["0.05%", "0.20%", "0.40%", "4.0%"], 2,
    "A titre uses two readings, start and finish, so the uncertainty is 2 × 0.05 = 0.10 cm³. 0.10 ÷ 25.00 × 100 = 0.40%. Using one reading gives 0.20%."],
  ["A balance has an uncertainty of ±0.005 g for each reading. A mass of 0.50 g is found by difference. What is the percentage uncertainty?",
    ["0.2%", "0.5%", "1.0%", "2.0%"], 3,
    "Weighing by difference uses two readings, so the uncertainty is 2 × 0.005 = 0.010 g. 0.010 ÷ 0.50 × 100 = 2.0%. A small mass gives a large percentage uncertainty."]);

M("chem-p1.4",
  ["In a calorimetry experiment, which change would most reduce the error caused by heat loss?",
    ["Using a thermometer with more decimal places", "Putting a lid on the polystyrene cup", "Using a larger beaker", "Repeating the experiment"], 1,
    "A lid cuts heat lost by convection and evaporation from the surface. A more precise thermometer reduces reading uncertainty but not heat loss, which is a systematic error."],
  ["What does repeating an experiment and calculating a mean improve?",
    ["It removes systematic errors", "It reduces the effect of random errors", "It makes the apparatus more precise", "It improves the accuracy of each reading"], 1,
    "Random errors scatter results either side of the true value and partly cancel in a mean. Systematic errors push every result the same way, so repeats do not remove them."]);

/* ---------- Unit 4 ---------- */
M("chem-kinetics2.0",
  ["The rate equation is rate = k[A][B]². What are the units of k, with concentrations in mol dm⁻³ and time in s?",
    ["mol dm⁻³ s⁻¹", "s⁻¹", "dm³ mol⁻¹ s⁻¹", "dm⁶ mol⁻² s⁻¹"], 3,
    "The overall order is 3. k = rate ÷ [A][B]² = (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³)³ = mol⁻² dm⁶ s⁻¹."],
  ["Rate = k[NO]²[O2]. What happens to the rate if [NO] is doubled and [O2] is halved?",
    ["It stays the same", "It doubles", "It quadruples", "It increases eight times"], 1,
    "Doubling [NO] multiplies the rate by 2² = 4, and halving [O2] multiplies it by ½. Overall 4 × ½ = 2, so the rate doubles."]);

M("chem-kinetics2.1",
  ["A concentration–time graph for a reactant is a straight line sloping down. What is the order with respect to that reactant?",
    ["Zero", "First", "Second", "Third"], 0,
    "A straight line means the rate (the gradient) stays constant as the concentration falls, so the rate does not depend on that concentration: zero order."],
  ["The half-life of a reactant stays the same as its concentration falls. What is the order with respect to it?",
    ["Zero", "First", "Second", "It cannot be told"], 1,
    "A constant half-life is the sign of a first-order reaction. For zero order the half-lives get shorter; for second order they get longer."],
  ["A first-order reaction has a half-life of 20 s. What is its rate constant?",
    ["0.0347 s⁻¹", "0.0500 s⁻¹", "13.9 s⁻¹", "28.9 s⁻¹"], 0,
    "For a first-order reaction k = ln 2 ÷ t½ = 0.693 ÷ 20 = 0.0347 s⁻¹. 1 ÷ 20 = 0.0500 ignores the ln 2."],
  ["Initial rates: [A] 0.10, [B] 0.10 gives 2.0 × 10⁻⁴; [A] 0.20, [B] 0.10 gives 4.0 × 10⁻⁴; [A] 0.10, [B] 0.20 gives 8.0 × 10⁻⁴ (mol dm⁻³ s⁻¹). What is the rate equation?",
    ["rate = k[A][B]", "rate = k[A]²[B]", "rate = k[A][B]²", "rate = k[B]²"], 2,
    "Doubling [A] doubles the rate, so first order in A. Doubling [B] multiplies the rate by 4, so second order in B. Rate = k[A][B]²."]);

M("chem-kinetics2.2",
  ["The hydrolysis of 2-bromo-2-methylpropane by OH⁻ has rate = k[(CH3)3CBr]. Which is the rate-determining step?",
    ["(CH3)3CBr → (CH3)3C⁺ + Br⁻", "(CH3)3C⁺ + OH⁻ → (CH3)3COH", "(CH3)3CBr + OH⁻ → (CH3)3COH + Br⁻", "OH⁻ + H⁺ → H2O"], 0,
    "OH⁻ is not in the rate equation, so it cannot be in the slow step. The slow step is the C–Br bond breaking to form a carbocation, an SN1 mechanism."],
  ["2NO2 + F2 → 2NO2F has rate = k[NO2][F2]. Which could be the rate-determining step?",
    ["2NO2 + F2 → 2NO2F", "NO2 + F2 → NO2F + F", "NO2 + F → NO2F", "F2 → 2F"], 1,
    "The slow step must involve one NO2 and one F2, matching the rate equation. The first option would make the reaction second order in NO2."]);

M("chem-kinetics2.3",
  ["What happens to the rate constant, k, when a catalyst is added?",
    ["It increases, because the activation energy is lower", "It stays the same, because only temperature changes k", "It decreases", "It increases, because the temperature rises"], 0,
    "In k = Ae^(−Ea/RT), a catalyst lowers Ea, so k gets larger at the same temperature. Temperature and catalysts are the two things that change k; concentration does not."],
  ["Why does a small rise in temperature cause a large increase in rate?",
    ["The activation energy falls", "The proportion of molecules with energy at or above the activation energy increases greatly", "Collisions become far more frequent", "The rate constant decreases"], 1,
    "Collision frequency rises only slightly. The main effect is that many more molecules are in the high-energy tail of the distribution, so k rises exponentially."]);

M("chem-entropy.0",
  ["Which change has the most positive entropy change of the system?",
    ["N2(g) + 3H2(g) → 2NH3(g)", "H2O(g) → H2O(l)", "CaCO3(s) → CaO(s) + CO2(g)", "2Mg(s) + O2(g) → 2MgO(s)"], 2,
    "Decomposing a solid to make a gas greatly increases the number of ways of arranging particles and energy. The other three all reduce the number of gas molecules."],
  ["Which list shows the entropy of water in increasing order?",
    ["H2O(s) < H2O(l) < H2O(g)", "H2O(g) < H2O(l) < H2O(s)", "H2O(l) < H2O(s) < H2O(g)", "They are all the same"], 0,
    "Entropy increases from solid to liquid to gas as the particles become more free to move and more disordered. The jump from liquid to gas is the largest."]);

M("chem-entropy.1",
  ["A reaction has ΔH = −92 kJ mol⁻¹ at 298 K. What is ΔS of the surroundings?",
    ["+309 J K⁻¹ mol⁻¹", "−309 J K⁻¹ mol⁻¹", "+0.309 J K⁻¹ mol⁻¹", "+27 400 J K⁻¹ mol⁻¹"], 0,
    "ΔSsurroundings = −ΔH ÷ T = −(−92 000) ÷ 298 = +309 J K⁻¹ mol⁻¹. Convert kJ to J first, or the answer is 1000 times too small."],
  ["At 298 K a reaction has ΔH = −50 kJ mol⁻¹ and ΔSsystem = −120 J K⁻¹ mol⁻¹. What is ΔStotal?",
    ["+47.8 J K⁻¹ mol⁻¹, so it is feasible", "−287.8 J K⁻¹ mol⁻¹, so it is not feasible", "+167.8 J K⁻¹ mol⁻¹, so it is feasible", "−120.2 J K⁻¹ mol⁻¹, so it is not feasible"], 0,
    "ΔSsurroundings = −ΔH ÷ T = +50 000 ÷ 298 = +167.8. ΔStotal = −120 + 167.8 = +47.8 J K⁻¹ mol⁻¹, which is positive, so the reaction is feasible at 298 K."]);

M("chem-entropy.2",
  ["Data (kJ mol⁻¹): ΔfH NaCl −411; atomisation Na +107; first ionisation Na +496; atomisation Cl +122; electron affinity Cl −349. What is the lattice energy of NaCl?",
    ["−787 kJ mol⁻¹", "−35 kJ mol⁻¹", "−909 kJ mol⁻¹", "−1485 kJ mol⁻¹"], 0,
    "Lattice energy = ΔfH − (atomisations + ionisation + electron affinity) = −411 − (107 + 496 + 122 − 349) = −411 − 376 = −787 kJ mol⁻¹. Treating the electron affinity as positive gives −1485."],
  ["The experimental lattice energy of silver iodide is more exothermic than the value calculated from a purely ionic model. Why?",
    ["Silver iodide is a metal", "The large iodide ion is polarised by Ag⁺, so the bonding has some covalent character", "The ions are smaller than expected", "The calculation ignores ionisation energy"], 1,
    "The ionic model treats ions as perfect spheres. Ag⁺ distorts the large, easily polarised I⁻ ion, adding covalent character that makes the lattice stronger than predicted."]);

M("chem-entropy.3",
  ["Which ion has the most exothermic enthalpy change of hydration?",
    ["Na⁺", "K⁺", "Ca²⁺", "Mg²⁺"], 3,
    "Hydration enthalpy is more exothermic for ions with a larger charge and a smaller radius, which attract the polar water molecules more strongly. Mg²⁺ has the highest charge density here."],
  ["For NaCl: lattice energy −787, hydration enthalpies Na⁺ −406 and Cl⁻ −378 (kJ mol⁻¹). What is the enthalpy change of solution?",
    ["+3 kJ mol⁻¹", "−3 kJ mol⁻¹", "−1571 kJ mol⁻¹", "+1571 kJ mol⁻¹"], 0,
    "ΔsolH = −(lattice energy) + sum of hydration enthalpies = +787 + (−406 − 378) = +3 kJ mol⁻¹. The lattice must be broken up, so its sign is reversed."],
  ["Why is the lattice energy of MgO much more exothermic than that of NaF?",
    ["Mg²⁺ and O²⁻ have twice the charges of Na⁺ and F⁻", "MgO has covalent bonds", "Mg²⁺ is larger than Na⁺", "MgO has a different crystal structure"], 0,
    "The ions are similar in size, but the attraction depends on the product of the charges: 2 × 2 = 4 compared with 1 × 1 = 1. Mg²⁺ is also smaller than Na⁺, not larger."]);

M("chem-equilibria.0",
  ["What is the expression for Kc for H2(g) + I2(g) ⇌ 2HI(g)?",
    ["[HI]² ÷ ([H2][I2])", "[HI] ÷ ([H2][I2])", "[H2][I2] ÷ [HI]²", "2[HI] ÷ ([H2][I2])"], 0,
    "Kc is products over reactants, each concentration raised to the power of its number in the balanced equation, so [HI] is squared."],
  ["At equilibrium in 1.00 dm³ there are 0.20 mol H2, 0.20 mol I2 and 1.60 mol HI. What is Kc for H2 + I2 ⇌ 2HI?",
    ["8.0", "40", "64", "0.0156"], 2,
    "Kc = [HI]² ÷ ([H2][I2]) = 1.60² ÷ (0.20 × 0.20) = 2.56 ÷ 0.040 = 64. It has no units because the powers cancel. Forgetting the square gives 40."],
  ["N2O4(g) ⇌ 2NO2(g). At equilibrium the total pressure is 100 kPa and the mole fraction of NO2 is 0.40. What is Kp?",
    ["26.7 kPa", "0.667", "0.0375 kPa⁻¹", "16.0 kPa"], 0,
    "Partial pressures: NO2 = 0.40 × 100 = 40 kPa, N2O4 = 60 kPa. Kp = 40² ÷ 60 = 26.7 kPa. The units are kPa because there is one more pressure term on top."]);

M("chem-equilibria.1",
  ["Which change alters the value of the equilibrium constant?",
    ["Adding a catalyst", "Changing the temperature", "Changing the pressure", "Changing the concentration of a reactant"], 1,
    "Only temperature changes K. Changing pressure or concentration shifts the position, but the ratio in the K expression returns to the same value."],
  ["N2O4(g) ⇌ 2NO2(g). The pressure is increased at constant temperature. What happens?",
    ["K is unchanged and the position moves to the left", "K increases and the position moves to the right", "K decreases and the position moves to the left", "K and the position are both unchanged"], 0,
    "Pressure does not change K. Raising it favours the side with fewer gas molecules (N2O4), and the partial pressures adjust until the ratio again equals K."]);

M("chem-acids.0",
  ["What is the conjugate base of H2PO4⁻?",
    ["H3PO4", "HPO4²⁻", "PO4³⁻", "H2PO4"], 1,
    "A conjugate base is the acid minus one H⁺. Removing H⁺ from H2PO4⁻ gives HPO4²⁻. H3PO4 is its conjugate acid."],
  ["In HNO3 + H2SO4 → H2NO3⁺ + HSO4⁻, which species acts as a Brønsted–Lowry acid?",
    ["HNO3", "H2SO4", "H2NO3⁺ only", "HSO4⁻"], 1,
    "A Brønsted–Lowry acid donates a proton. H2SO4 gives H⁺ to HNO3, which acts as a base here. This is the first step in making the nitronium ion for nitrating benzene."]);

M("chem-acids.1",
  ["What is the pH of 0.020 mol dm⁻³ hydrochloric acid?",
    ["0.020", "1.30", "1.70", "2.00"], 2,
    "HCl is a strong acid, so [H⁺] = 0.020 mol dm⁻³ and pH = −log 0.020 = 1.70."],
  ["What is the pH of 0.050 mol dm⁻³ sodium hydroxide at 298 K? (Kw = 1.00 × 10⁻¹⁴ mol² dm⁻⁶)",
    ["1.30", "11.70", "12.70", "13.70"], 2,
    "[OH⁻] = 0.050, so [H⁺] = Kw ÷ 0.050 = 2.0 × 10⁻¹³ and pH = 12.70. 1.30 is the pOH."],
  ["What is the pH of 0.10 mol dm⁻³ ethanoic acid? (Ka = 1.74 × 10⁻⁵ mol dm⁻³)",
    ["1.00", "2.88", "4.76", "5.76"], 1,
    "[H⁺] = √(Ka × [HA]) = √(1.74 × 10⁻⁶) = 1.32 × 10⁻³, so pH = 2.88. 1.00 treats it as a strong acid; 4.76 is the pKa."],
  ["At 50 °C, Kw = 5.48 × 10⁻¹⁴ mol² dm⁻⁶. What is the pH of pure water at this temperature, and is it neutral?",
    ["7.00, neutral", "6.63, neutral", "6.63, acidic", "7.37, alkaline"], 1,
    "[H⁺] = √Kw = 2.34 × 10⁻⁷, so pH = 6.63. Pure water is always neutral because [H⁺] = [OH⁻]; the neutral pH simply falls as Kw rises."]);

M("chem-acids.2",
  ["A buffer contains 0.10 mol dm⁻³ ethanoic acid and 0.20 mol dm⁻³ sodium ethanoate. What is its pH? (pKa = 4.76)",
    ["4.46", "4.76", "5.06", "2.88"], 2,
    "pH = pKa + log([salt] ÷ [acid]) = 4.76 + log 2 = 4.76 + 0.30 = 5.06. With more salt than acid, the pH is above the pKa."],
  ["Which mixture forms a buffer solution?",
    ["Excess ethanoic acid with a little sodium hydroxide", "Hydrochloric acid and sodium chloride", "Sodium hydroxide and sodium chloride", "Ethanoic acid and hydrochloric acid"], 0,
    "The NaOH turns some ethanoic acid into sodium ethanoate, leaving a weak acid and its conjugate base together. A strong acid and its salt cannot buffer."]);

M("chem-acids.3",
  ["Which indicator is suitable for titrating ethanoic acid with sodium hydroxide?",
    ["Methyl orange (range pH 3.1–4.4)", "Phenolphthalein (range pH 8.2–10.0)", "Either indicator", "Neither indicator"], 1,
    "A weak acid with a strong base has an equivalence point above 7, and the steep part of the curve is roughly pH 7 to 11. Phenolphthalein changes within it; methyl orange does not."],
  ["Hydrochloric acid is titrated with sodium hydroxide. Which statement is correct?",
    ["The equivalence point is at pH 7 and either methyl orange or phenolphthalein can be used", "The equivalence point is below 7, so only methyl orange can be used", "The equivalence point is above 7, so only phenolphthalein can be used", "No indicator changes colour on the steep part of the curve"], 0,
    "With a strong acid and a strong base the vertical part of the curve runs from about pH 3 to 11, so both indicators change colour within it."],
  ["What is the pH at the equivalence point when a strong acid is titrated with a weak base such as ammonia?",
    ["Exactly 7", "Below 7", "Above 7", "It depends on the indicator"], 1,
    "At equivalence the solution contains NH4⁺, the conjugate acid of a weak base, which is weakly acidic. Methyl orange is a suitable indicator for this titration."]);

M("chem-carbonyls.0",
  ["Which molecule has a chiral carbon atom?",
    ["Propan-2-ol", "Butan-2-ol", "Butan-1-ol", "2-methylpropan-2-ol"], 1,
    "Carbon 2 of butan-2-ol has four different groups attached: H, OH, CH3 and C2H5. In propan-2-ol, carbon 2 has two identical CH3 groups."],
  ["Hydrogen cyanide adds to ethanal to give a product with a chiral carbon, but the product is not optically active. Why?",
    ["The product has no chiral centre", "The C=O group is planar, so the cyanide ion attacks equally from either side, giving a racemic mixture", "The reaction is SN1", "Ethanal is optically active"], 1,
    "Attack from above or below the planar carbonyl is equally likely, giving equal amounts of the two enantiomers. Their effects on plane-polarised light cancel."]);

M("chem-carbonyls.1",
  ["What is formed when propanone is reduced with lithium tetrahydridoaluminate(III) in dry ether?",
    ["Propan-1-ol", "Propan-2-ol", "Propanal", "Propanoic acid"], 1,
    "A ketone is reduced to a secondary alcohol. The C=O in propanone is on carbon 2, so the OH ends up there too. Aldehydes are reduced to primary alcohols."],
  ["What is the product when HCN adds to propanal, CH3CH2CHO?",
    ["2-hydroxybutanenitrile", "2-hydroxypropanenitrile", "Butanenitrile", "1-hydroxybutanenitrile"], 0,
    "Nucleophilic addition puts CN on the carbonyl carbon and turns the O into OH. That adds one carbon to the chain, giving four, with OH on carbon 2 next to the nitrile carbon."],
  ["Which compound gives a yellow precipitate with iodine in alkaline solution?",
    ["Propanal", "Propanone", "Pentan-3-one", "Methanal"], 1,
    "The iodoform test is positive for compounds with a CH3CO– group (and ethanal, and alcohols that oxidise to them). Propanone has it; pentan-3-one has ethyl groups either side."],
  ["What does an orange precipitate with 2,4-dinitrophenylhydrazine show?",
    ["An aldehyde only", "A ketone only", "A carbonyl group, in an aldehyde or a ketone", "A carboxylic acid"], 2,
    "2,4-DNPH reacts with the C=O of both aldehydes and ketones. Fehling's or Tollens' then tells them apart, and the precipitate's melting point identifies the compound."]);

M("chem-carbonyls.2",
  ["What is the name of the ester formed from ethanoic acid and propan-1-ol?",
    ["Ethyl propanoate", "Propyl ethanoate", "Propyl propanoate", "Ethyl ethanoate"], 1,
    "The alcohol part comes first as the alkyl group (propyl) and the acid part second (ethanoate). Ethyl propanoate would come from propanoic acid and ethanol."],
  ["What forms when ethanoyl chloride is added to water?",
    ["Ethanol and HCl", "Ethanoic acid and HCl", "Ethanal and HCl", "Ethanoic acid and Cl2"], 1,
    "Acyl chlorides are hydrolysed vigorously at room temperature: CH3COCl + H2O → CH3COOH + HCl. The HCl gives off steamy fumes."],
  ["What is the organic product when ethanoyl chloride reacts with ammonia?",
    ["Ethylamine", "Ethanamide", "Ethanenitrile", "Ammonium ethanoate"], 1,
    "NH3 attacks the carbonyl carbon and replaces Cl, giving CH3CONH2, an amide. The HCl formed reacts with more ammonia to give ammonium chloride."],
  ["Why is an ester usually hydrolysed with sodium hydroxide rather than with dilute acid?",
    ["The reaction with alkali goes to completion because the carboxylate salt is not attacked by the alcohol", "Acid does not hydrolyse esters", "Alkali gives the carboxylic acid directly", "Alkali hydrolysis is reversible"], 0,
    "Acid hydrolysis is reversible and reaches equilibrium. With NaOH the acid is converted to its sodium salt, which cannot react back, so all the ester is hydrolysed."]);

M("chem-carbonyls.3",
  ["How many peaks are in the ¹³C NMR spectrum of propan-2-ol, CH3CH(OH)CH3?",
    ["1", "2", "3", "4"], 1,
    "The two CH3 carbons are in identical environments, and the CH carbon is different, so there are 2 peaks. Propan-1-ol would give 3."],
  ["In the high-resolution ¹H NMR spectrum of ethyl ethanoate, CH3COOCH2CH3, what is the splitting of the CH2 peak?",
    ["Singlet", "Doublet", "Triplet", "Quartet"], 3,
    "The CH2 protons have three hydrogens on the adjacent carbon. By the n + 1 rule the peak is split into 3 + 1 = 4, a quartet. The CH3 next to C=O has no H neighbours, so it is a singlet."],
  ["Why is tetramethylsilane (TMS) used as a standard in NMR?",
    ["It gives a single peak, upfield of most organic compounds, and is defined as 0 ppm", "It absorbs infrared radiation", "It dissolves all samples", "It has no hydrogen atoms"], 0,
    "All 12 hydrogens of TMS are equivalent and give one strong peak. Chemical shifts are measured from it. TMS is also inert and volatile, so it is easy to remove."]);

M("chem-carbonyls.4",
  ["On a chromatogram a spot has moved 4.2 cm and the solvent front 7.0 cm. What is its Rf value?",
    ["0.42", "0.60", "1.67", "2.8"], 1,
    "Rf = distance moved by spot ÷ distance moved by solvent front = 4.2 ÷ 7.0 = 0.60. Rf is always less than 1."],
  ["In gas chromatography, why do components of a mixture leave the column at different times?",
    ["They have different solubilities in the liquid stationary phase", "They have different colours", "They have different charges", "They react with the carrier gas"], 0,
    "Components more soluble in the stationary phase spend longer dissolved in it, so they have longer retention times. The carrier gas is inert."]);

/* ---------- Unit 5 and the Unit 6 practical skills ---------- */
M("chem-redox2.0",
  ["What is the standard electrode potential of the standard hydrogen electrode?",
    ["0.00 V, by definition", "+1.00 V", "−0.76 V", "+0.34 V"], 0,
    "All other E⁰ values are measured against the hydrogen electrode, which is given the value 0.00 V. A positive E⁰ means a half-cell is a better oxidising agent than H⁺."],
  ["Why is the platinum in a hydrogen electrode coated with platinum black?",
    ["To make it react with hydrogen", "It gives a large surface area that catalyses the equilibrium between H2 and H⁺", "To make it heavier", "To stop it conducting"], 1,
    "The finely divided platinum lets the equilibrium 2H⁺ + 2e⁻ ⇌ H2 be set up quickly on its surface. Platinum itself takes no part in the reaction."],
  ["What is the purpose of the salt bridge in an electrochemical cell?",
    ["To let electrons flow between the half-cells", "To let ions move between the half-cells and complete the circuit", "To stop the solutions from reacting", "To provide the reactants"], 1,
    "Electrons flow through the external wire; ions move through the salt bridge to keep each solution electrically neutral. Potassium nitrate is often used because it reacts with neither solution."],
  ["Which is the conventional cell diagram for a zinc–copper cell?",
    ["Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)", "Cu(s) | Cu²⁺(aq) || Zn²⁺(aq) | Zn(s)", "Zn²⁺(aq) | Zn(s) || Cu(s) | Cu²⁺(aq)", "Zn(s) | Cu²⁺(aq) || Zn²⁺(aq) | Cu(s)"], 0,
    "The negative electrode, where oxidation happens (zinc), goes on the left, with the phase boundaries from the electrode outwards. || is the salt bridge."]);

M("chem-redox2.1",
  ["E⁰: Ag⁺/Ag = +0.80 V, Cu²⁺/Cu = +0.34 V. What is the standard emf of a copper–silver cell?",
    ["+0.46 V", "+1.14 V", "−0.46 V", "+1.26 V"], 0,
    "E⁰cell = +0.80 − (+0.34) = +0.46 V. E⁰ values are not multiplied when an equation is doubled, so 2 × 0.80 − 0.34 = 1.26 V is wrong."],
  ["E⁰: Fe³⁺/Fe²⁺ = +0.77 V, I2/I⁻ = +0.54 V. Will Fe³⁺ ions oxidise iodide ions under standard conditions?",
    ["Yes, because E⁰cell = +0.23 V", "No, because E⁰cell = −0.23 V", "Yes, because E⁰cell = +1.31 V", "No, because iodide cannot be oxidised"], 0,
    "Fe³⁺ is reduced (+0.77 V) and I⁻ is oxidised (+0.54 V). E⁰cell = 0.77 − 0.54 = +0.23 V, which is positive, so the reaction is feasible."],
  ["E⁰cell for a reaction is positive, but no reaction is seen. What is the most likely reason?",
    ["The E⁰ values are wrong", "The activation energy is high, so the reaction is very slow", "The reaction is endothermic", "The products are unstable"], 1,
    "E⁰ values show whether a reaction is feasible, not how fast it goes. A high activation energy, or non-standard conditions, can mean nothing is seen."],
  ["E⁰ (V): Zn²⁺/Zn −0.76; Fe²⁺/Fe −0.44; Cu²⁺/Cu +0.34; Ag⁺/Ag +0.80. Which is the strongest reducing agent?",
    ["Zn", "Fe", "Cu", "Ag"], 0,
    "The strongest reducing agent is the species on the right of the half-equation with the most negative E⁰. Zinc gives up electrons most readily. Ag⁺ is the strongest oxidising agent."]);

M("chem-redox2.2",
  ["In an acidic hydrogen–oxygen fuel cell, which reaction happens at the positive electrode?",
    ["O2 + 4H⁺ + 4e⁻ → 2H2O", "H2 → 2H⁺ + 2e⁻", "O2 + 2H2O + 4e⁻ → 4OH⁻", "2H2O → O2 + 4H⁺ + 4e⁻"], 0,
    "Oxygen is reduced at the positive electrode. In acid it combines with H⁺ ions that have crossed from the negative electrode, where H2 is oxidised. O2 + 2H2O + 4e⁻ is the alkaline version."],
  ["What is an advantage of a hydrogen fuel cell over burning hydrogen in an engine?",
    ["It produces carbon dioxide", "It converts chemical energy to electrical energy more efficiently, and the only product is water", "It needs no fuel", "It works without a catalyst"], 1,
    "Fuel cells avoid wasting much of the energy as heat, as combustion does. Making and storing the hydrogen, though, still uses energy and can cause pollution."]);

M("chem-redox2.3",
  ["25.0 cm³ of Fe²⁺ solution reacts with 20.0 cm³ of 0.0200 mol dm⁻³ KMnO4: MnO4⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H2O + 5Fe³⁺. What is the concentration of Fe²⁺?",
    ["0.0160 mol dm⁻³", "0.0800 mol dm⁻³", "0.00320 mol dm⁻³", "0.400 mol dm⁻³"], 1,
    "Moles MnO4⁻ = 0.0200 × 0.0200 = 4.00 × 10⁻⁴. Fe²⁺ = 5 × 4.00 × 10⁻⁴ = 2.00 × 10⁻³ mol in 0.0250 dm³ = 0.0800 mol dm⁻³. Ignoring the 1 : 5 ratio gives 0.0160."],
  ["Why is no indicator needed when titrating with potassium manganate(VII)?",
    ["The manganate(VII) ions are purple and are decolourised until the end point, when the solution turns pale pink", "The Fe³⁺ ions are colourless", "The reaction gives off a gas at the end point", "The solution turns green at the end point"], 0,
    "While Fe²⁺ remains, each drop of purple MnO4⁻ is reduced to almost colourless Mn²⁺. The first drop in excess gives a permanent pale pink colour."],
  ["Iodine is titrated with 22.0 cm³ of 0.100 mol dm⁻³ sodium thiosulfate: 2S2O3²⁻ + I2 → 2I⁻ + S4O6²⁻. How many moles of iodine were present?",
    ["5.50 × 10⁻⁴", "1.10 × 10⁻³", "2.20 × 10⁻³", "4.40 × 10⁻³"], 1,
    "Moles thiosulfate = 0.100 × 22.0 ÷ 1000 = 2.20 × 10⁻³. The ratio is 2 : 1, so iodine = 1.10 × 10⁻³ mol."],
  ["In an iodine–thiosulfate titration, why is starch added only near the end point?",
    ["Starch reacts with thiosulfate", "If added too early, a starch–iodine complex forms that releases iodine slowly, making the end point unclear", "Starch is only blue in dilute solution", "Starch speeds up the reaction"], 1,
    "When the solution is pale straw-yellow, little iodine is left. Adding starch then gives a blue-black colour that disappears sharply at the end point."]);

M("chem-tm.0",
  ["Why can transition metals form ions with several different oxidation states?",
    ["The 4s and 3d electrons have similar energies, so different numbers can be lost", "They have very high ionisation energies", "They have no d electrons", "Their atoms are very large"], 0,
    "Because 4s and 3d are close in energy, removing one more electron costs a similar amount each time, and the extra energy can be repaid by bonding or hydration. Iron forms Fe²⁺ and Fe³⁺, for example."],
  ["What is the oxidation state of chromium in [CrCl2(H2O)4]⁺?",
    ["+1", "+2", "+3", "+5"], 2,
    "Water ligands are neutral and each chloride is −1. Cr + 2 × (−1) = +1, so Cr is +3."],
  ["What is the electron configuration of Cu²⁺? (Cu: atomic number 29)",
    ["[Ar] 3d⁹", "[Ar] 3d⁹ 4s²", "[Ar] 3d⁸ 4s¹", "[Ar] 3d¹⁰"], 0,
    "Copper is [Ar] 3d¹⁰ 4s¹. Forming Cu²⁺ removes the 4s electron first, then one 3d electron, leaving [Ar] 3d⁹. [Ar] 3d¹⁰ is Cu⁺."]);

M("chem-tm.1",
  ["What is the shape of the [CuCl4]²⁻ ion?",
    ["Octahedral", "Square planar", "Tetrahedral", "Linear"], 2,
    "Chloride ions are large, so only four fit around the copper ion, giving a tetrahedral complex. Six smaller water ligands give the octahedral [Cu(H2O)6]²⁺."],
  ["What is the coordination number of cobalt in [Co(H2NCH2CH2NH2)3]³⁺?",
    ["3", "4", "6", "9"], 2,
    "Each 1,2-diaminoethane ligand is bidentate, forming two dative bonds through its two nitrogen atoms. Three ligands × 2 = 6 bonds."],
  ["Cisplatin, [Pt(NH3)2Cl2], is a square planar complex. What type of isomerism does it show?",
    ["Optical isomerism", "Cis–trans isomerism", "Chain isomerism", "No isomerism"], 1,
    "In a square planar complex the two Cl ligands can be next to each other (cis) or opposite (trans). Only the cis isomer is the anti-cancer drug."],
  ["Why do chloride ligands usually form four-coordinate complexes, while water forms six-coordinate ones?",
    ["Chloride ions are larger than water molecules", "Chloride ions are neutral", "Water has no lone pairs", "Chloride ions form covalent bonds only"], 0,
    "Fewer of the larger Cl⁻ ions fit around the central metal ion. That is why ligand exchange from water to chloride also changes the shape and coordination number."]);

M("chem-tm.2",
  ["A complex ion absorbs orange light. What colour does it appear?",
    ["Blue", "Orange", "Red", "Yellow"], 0,
    "The colour seen is made of the light not absorbed, which is the complementary colour. Orange and blue are opposite each other on the colour wheel."],
  ["Which ion forms a colourless complex with water?",
    ["Cu²⁺", "Fe³⁺", "Cr³⁺", "Zn²⁺"], 3,
    "Zn²⁺ has a full 3d¹⁰ sub-shell, so no electron can move between d orbitals and no visible light is absorbed. Sc³⁺, with 3d⁰, is colourless for the same reason."]);

M("chem-tm.3",
  ["Concentrated hydrochloric acid is added to a blue solution of [Cu(H2O)6]²⁺. What is seen?",
    ["A blue precipitate forms", "The solution turns yellow-green as [CuCl4]²⁻ forms", "The solution turns deep blue", "No change"], 1,
    "Chloride ions replace the six water ligands to form yellow [CuCl4]²⁻, and a mix with the remaining blue ion looks green. A deep blue colour is the ammonia complex."],
  ["Why is [Cu(H2O)6]²⁺ + 3en → [Cu(en)3]²⁺ + 6H2O (en = 1,2-diaminoethane) favoured?",
    ["Cu–N bonds are much stronger than Cu–O bonds", "The number of particles increases from 4 to 7, so entropy increases", "The reaction is very exothermic", "en is a monodentate ligand"], 1,
    "The bonds made and broken are similar, so ΔH is small. The increase in the number of free particles makes ΔS positive, which drives the reaction: the chelate effect."],
  ["EDTA⁴⁻ is a hexadentate ligand. How many EDTA⁴⁻ ions replace all six water ligands in [Cu(H2O)6]²⁺?",
    ["1", "2", "3", "6"], 0,
    "One EDTA⁴⁻ forms six dative bonds, so it replaces all six water molecules, releasing 6 molecules of water: a large entropy increase."]);

M("chem-tm.4",
  ["Sodium hydroxide solution is added drop by drop, then in excess, to a solution of Cr³⁺ ions. What is seen?",
    ["A green precipitate that does not dissolve in excess", "A green precipitate that dissolves in excess to give a dark green solution", "A blue precipitate that turns brown", "A white precipitate"], 1,
    "Cr(OH)3(H2O)3 is a green precipitate. It is amphoteric, so excess OH⁻ forms [Cr(OH)6]³⁻, a dark green solution."],
  ["Ammonium vanadate(V) is reduced by zinc and acid. In what order are the colours seen?",
    ["Yellow, blue, green, violet", "Violet, green, blue, yellow", "Blue, yellow, green, violet", "Yellow, green, blue, violet"], 0,
    "VO2⁺ (+5) is yellow, VO²⁺ (+4) blue, V³⁺ (+3) green and V²⁺ (+2) violet. An early green mixes yellow and blue, but the +3 green comes after blue."]);

M("chem-tm.5",
  ["Which is an example of a heterogeneous catalyst?",
    ["Iron in the Haber process", "Fe²⁺ ions in the reaction of S2O8²⁻ with I⁻", "Mn²⁺ ions in the reaction of MnO4⁻ with ethanedioate", "Sulfuric acid in esterification"], 0,
    "A heterogeneous catalyst is in a different phase from the reactants: solid iron with gaseous N2 and H2. The other three catalysts are in the same solution as the reactants."],
  ["Why can Fe²⁺ ions catalyse the reaction between S2O8²⁻ and I⁻ ions?",
    ["Iron is a heavy metal", "Iron can change between the +2 and +3 oxidation states, giving a route between oppositely charged ions", "Fe²⁺ adsorbs the reactants", "Fe²⁺ raises the activation energy"], 1,
    "Both reactants are negative ions, so they repel and react slowly. Fe²⁺ is oxidised to Fe³⁺ by S2O8²⁻, then Fe³⁺ oxidises I⁻ and is reduced back to Fe²⁺."]);

M("chem-arenes.0",
  ["Which evidence shows that benzene does not have three separate C=C bonds?",
    ["Benzene burns with a smoky flame", "Its enthalpy change of hydrogenation is much less exothermic than three times that of cyclohexene", "Benzene is a liquid", "Benzene has six hydrogen atoms"], 1,
    "Three C=C bonds would give about 3 × −120 = −360 kJ mol⁻¹, but benzene gives about −208. The delocalised ring is about 150 kJ mol⁻¹ more stable than the Kekulé structure."],
  ["X-ray diffraction shows that all the carbon–carbon bonds in benzene are the same length. What does this tell us?",
    ["Benzene has alternating single and double bonds", "All the bonds are between single and double in character, because the π electrons are delocalised", "All the bonds are double bonds", "Benzene is not planar"], 1,
    "In a Kekulé structure the C=C bonds would be shorter than the C–C bonds. Equal lengths (about 0.139 nm) between the two show delocalisation."],
  ["Why does benzene not decolourise bromine water, unlike an alkene?",
    ["Benzene is not soluble in water", "Addition would destroy the stable delocalised π system, so benzene reacts by substitution and needs a catalyst", "Benzene has no π electrons", "Bromine is not an electrophile"], 1,
    "The delocalised ring spreads the electron density, so it cannot polarise Br2 enough, and addition would lose the delocalisation stability. Substitution keeps the ring intact."]);

M("chem-arenes.1",
  ["Which conditions nitrate benzene to give mainly nitrobenzene?",
    ["Concentrated nitric and sulfuric acids, below 55 °C", "Dilute nitric acid at room temperature", "Concentrated nitric acid alone at 100 °C", "Nitrogen dioxide with a nickel catalyst"], 0,
    "Sulfuric acid is needed to make the NO2⁺ electrophile. Keeping the temperature below about 55 °C stops further nitration to dinitrobenzene."],
  ["What is the role of aluminium chloride in the Friedel–Crafts acylation of benzene?",
    ["It is a reducing agent", "It is a catalyst that forms the electrophile CH3CO⁺ from the acyl chloride", "It is a nucleophile", "It removes water"], 1,
    "AlCl3 accepts a Cl⁻ from the acyl chloride: CH3COCl + AlCl3 → CH3CO⁺ + AlCl4⁻. It is regenerated when AlCl4⁻ takes H⁺ from the intermediate."],
  ["What is the organic product when benzene reacts with ethanoyl chloride in the presence of aluminium chloride?",
    ["Phenylethanone, C6H5COCH3", "Ethylbenzene", "Phenol", "Methyl benzoate"], 0,
    "An acyl group, CH3CO–, replaces one hydrogen on the ring, giving the ketone phenylethanone and HCl. Ethylbenzene comes from alkylation with chloroethane."],
  ["Which reagents and conditions are used to make bromobenzene from benzene?",
    ["Bromine water at room temperature", "Bromine with an iron(III) bromide catalyst", "Hydrogen bromide gas", "Bromine in UV light"], 1,
    "FeBr3 polarises Br2 to give a Br⁺ electrophile that the stable ring can attack. Benzene does not react with bromine water, and UV light gives radical reactions."]);

M("chem-arenes.2",
  ["What is seen when bromine water is added to phenol?",
    ["No change", "The bromine water is decolourised and a white precipitate of 2,4,6-tribromophenol forms", "An orange precipitate forms", "A purple colour appears"], 1,
    "Phenol reacts with bromine water at room temperature with no catalyst, substituting three ring positions to give a white precipitate."],
  ["Why does phenol react with bromine much more readily than benzene does?",
    ["Phenol has fewer π electrons", "A lone pair on the oxygen is partly delocalised into the ring, increasing the electron density", "The OH group is an electrophile", "Phenol is a stronger acid than bromine"], 1,
    "The extra electron density makes the ring able to polarise bromine molecules and attack them, so no halogen carrier is needed."],
  ["Which substance reacts with phenol?",
    ["Sodium hydroxide solution", "Sodium carbonate solution", "Dilute hydrochloric acid", "Sodium chloride solution"], 0,
    "Phenol is a weak acid: it forms sodium phenoxide and water with NaOH. It is too weak an acid to react with sodium carbonate, which is how it is told apart from carboxylic acids."]);

M("chem-nitrogen.0",
  ["Which list puts these bases in order of increasing base strength?",
    ["Phenylamine < ammonia < ethylamine", "Ethylamine < ammonia < phenylamine", "Ammonia < phenylamine < ethylamine", "Phenylamine < ethylamine < ammonia"], 0,
    "In phenylamine the nitrogen lone pair is delocalised into the ring and is less available to accept H⁺. The ethyl group pushes electrons onto the nitrogen, making ethylamine stronger than ammonia."],
  ["Which reagents reduce nitrobenzene to phenylamine?",
    ["Tin and concentrated hydrochloric acid, then sodium hydroxide", "Hydrogen with a nickel catalyst at room temperature", "Acidified potassium dichromate(VI)", "Lithium tetrahydridoaluminate(III) in water"], 0,
    "Tin and HCl reduce the NO2 group, giving the phenylammonium salt. Sodium hydroxide is then added to release the free amine."]);

M("chem-nitrogen.1",
  ["Which pair of monomers forms nylon-6,6?",
    ["Hexanedioic acid and hexane-1,6-diamine", "Ethane-1,2-diol and hexanedioic acid", "Ethene and propene", "Two molecules of 6-aminohexanoic acid"], 0,
    "Each monomer has six carbons. The –COOH groups of the diacid react with the –NH2 groups of the diamine to form amide links, releasing water."],
  ["Why can polyamides be broken down by hydrolysis, while poly(alkenes) cannot?",
    ["Polyamides contain polar amide links that can be attacked by water, acid or alkali", "Polyamides are smaller molecules", "Poly(alkenes) contain amide links", "Polyamides contain C=C bonds"], 0,
    "The C–N bond in the amide link has a δ+ carbon that nucleophiles can attack. Poly(alkenes) have only non-polar C–C and C–H bonds."]);

M("chem-nitrogen.2",
  ["What is the structure of glycine, H2NCH2COOH, at its isoelectric point?",
    ["H3N⁺CH2COO⁻", "H2NCH2COO⁻", "H3N⁺CH2COOH", "H2NCH2COOH only"], 0,
    "In a zwitterion the –COOH group has given H⁺ to the –NH2 group, so the molecule carries both charges but is neutral overall. This is why amino acids have high melting points."],
  ["How many different dipeptides can be made containing one glycine and one alanine unit?",
    ["1", "2", "3", "4"], 1,
    "Gly-Ala and Ala-Gly are different: in one the glycine's –COOH forms the peptide bond, in the other its –NH2 does."]);

M("chem-nitrogen.3",
  ["Benzenediazonium chloride is made from phenylamine, sodium nitrite and hydrochloric acid. Why is the mixture kept below 10 °C?",
    ["The diazonium ion decomposes at higher temperatures, releasing nitrogen", "The reaction is endothermic", "Nitrous acid freezes above 10 °C", "To make the product coloured"], 0,
    "Benzenediazonium ions are unstable. Above about 10 °C they react with water to form phenol and nitrogen gas, so the product must be kept cold."],
  ["What forms when benzenediazonium chloride is added to phenol in alkaline solution?",
    ["A yellow-orange azo dye", "Nitrobenzene", "Phenylamine", "Benzene"], 0,
    "The diazonium ion is an electrophile that couples with the electron-rich phenoxide ring, giving a –N=N– link between two rings. The extended delocalisation makes it coloured."]);

M("chem-nitrogen.4",
  ["Which pair of monomers forms a condensation polymer?",
    ["Ethene and propene", "Ethane-1,2-diol and benzene-1,4-dicarboxylic acid", "Ethanol and ethanoic acid", "Chloroethene alone"], 1,
    "Each monomer needs two reactive groups so the chain can keep growing. The diol and diacid form a polyester, losing water. Ethanol and ethanoic acid have one group each, so they give only one ester."],
  ["What is the main difference between addition and condensation polymerisation?",
    ["Condensation polymerisation also releases a small molecule such as water or HCl", "Addition polymers contain C=O bonds", "Condensation polymers are always made from one monomer", "Addition polymerisation needs two different monomers"], 0,
    "In addition polymerisation all atoms of the monomers end up in the polymer. In condensation polymerisation each link forms with the loss of a small molecule."]);

M("chem-synthesis.0",
  ["Which reagent and conditions add one carbon atom to the chain of a halogenoalkane?",
    ["KCN in ethanol, heated under reflux", "Aqueous NaOH, heated", "Excess ammonia in ethanol", "Ethanolic KOH, heated"], 0,
    "CN⁻ substitutes the halogen to give a nitrile with one more carbon. The nitrile can then be hydrolysed to a carboxylic acid or reduced to an amine."],
  ["Which reagents and conditions convert propan-1-ol into propanoic acid?",
    ["Excess acidified potassium dichromate(VI), heated under reflux", "Acidified potassium dichromate(VI), distilling off the product as it forms", "PCl5 at room temperature", "Concentrated phosphoric acid, heated"], 0,
    "Reflux keeps the aldehyde in contact with the oxidising agent until it is oxidised to the acid. Distilling off the product as it forms gives propanal instead."],
  ["Which two-step route converts ethene into ethylamine?",
    ["HBr, then excess ammonia in ethanol under pressure", "Steam with an acid catalyst, then ammonia", "Bromine water, then KCN", "Hydrogen with nickel, then ammonia"], 0,
    "HBr adds to ethene to give bromoethane, and ammonia then substitutes the bromine. Ethanol does not react with ammonia to give an amine."],
  ["Which two-step route converts benzene into phenylamine?",
    ["Concentrated HNO3 and H2SO4, then tin and concentrated HCl followed by NaOH", "Ammonia with an AlCl3 catalyst", "Chlorine with FeCl3, then aqueous ammonia", "Concentrated H2SO4, then ammonia"], 0,
    "Nitration gives nitrobenzene, which is then reduced. A chlorine on a benzene ring does not undergo nucleophilic substitution with ammonia under normal conditions."]);

M("chem-synthesis.1",
  ["Why must a Grignard reagent be made in dry ether?",
    ["Water reacts with the Grignard reagent, destroying it", "Ether reacts with the magnesium", "Water makes the magnesium dissolve", "To keep the temperature low"], 0,
    "Grignard reagents are very strong bases and nucleophiles. Water protonates them, giving an alkane, so all apparatus and solvent must be dry."],
  ["Methylmagnesium bromide reacts with carbon dioxide, then dilute acid is added. What is the organic product?",
    ["Ethanoic acid", "Methanoic acid", "Ethanol", "Propanone"], 0,
    "The CH3 group adds to the carbon of CO2, forming a new C–C bond. After acid is added the product is CH3COOH, which has one more carbon than the Grignard reagent's alkyl group."]);

M("chem-synthesis.2",
  ["How is water removed from a liquid organic product?",
    ["Shake it with an anhydrous salt such as magnesium sulfate, then filter or decant", "Heat it under reflux", "Add concentrated sodium hydroxide", "Add more water and separate the layers"], 0,
    "Anhydrous MgSO4 or CaCl2 absorbs water. The liquid is ready when it turns from cloudy to clear, then the solid is removed by filtering or decanting."],
  ["In recrystallisation, why is the impure solid dissolved in the minimum volume of hot solvent?",
    ["So that as much as possible of the product crystallises out on cooling", "To make the impurities crystallise", "To speed up evaporation", "To make the product more soluble"], 0,
    "The product is much less soluble when cold. Too much solvent would keep more of it in solution on cooling, lowering the yield. Soluble impurities stay dissolved."]);

M("chem-synthesis.3",
  ["Which reagent reacts with 2-hydroxybenzoic acid to make aspirin in core practical 16?",
    ["Ethanoic anhydride", "Ethanol", "Methanol", "Ethanal"], 0,
    "Ethanoic anhydride acylates the phenol OH group to form the ester in aspirin, with ethanoic acid as the by-product. Methanol would react with the COOH group instead."],
  ["How does the melting point show that a sample of aspirin is impure?",
    ["It melts sharply at the data book value", "It melts below the data book value and over a range of temperatures", "It melts above the data book value", "It does not melt"], 1,
    "Impurities disrupt the lattice, so the solid melts at a lower temperature and over several degrees. A pure sample melts sharply at the expected value."],
  ["2.00 g of 2-hydroxybenzoic acid (Mr 138) gives 1.80 g of aspirin (Mr 180). The reaction is 1 : 1. What is the percentage yield?",
    ["69.0%", "76.7%", "90.0%", "145%"], 0,
    "Theoretical yield = 2.00 ÷ 138 × 180 = 2.61 g. Percentage yield = 1.80 ÷ 2.61 × 100 = 69.0%. Comparing the masses directly (1.80 ÷ 2.00) gives 90.0%."]);

M("chem-p2.0",
  ["In an iodine clock experiment, what does 1/t, where t is the time for the blue-black colour to appear, measure?",
    ["The rate of reaction", "The rate constant exactly", "The activation energy", "The order of reaction"], 0,
    "The colour appears when a fixed amount of iodine has formed, so a faster reaction takes less time. The initial rate is proportional to 1/t."],
  ["To find an activation energy, an iodine clock reaction is timed at several temperatures. What graph is plotted?",
    ["ln(1/t) against 1/T", "t against T", "1/t against T", "ln t against T"], 0,
    "1/t is proportional to k, so ln(1/t) = constant − Ea ÷ RT. The gradient is −Ea ÷ R, giving Ea. T must be in kelvin."]);

M("chem-p2.1",
  ["Which precaution is most important when using bromine in a reaction?",
    ["Use it in a fume cupboard and wear gloves, because it is toxic and corrosive", "Keep it away from water", "Heat it gently", "Store it in a plastic container"], 0,
    "Bromine is a toxic, corrosive liquid that gives off a choking vapour. A fume cupboard removes the vapour and gloves protect the skin."],
  ["A student investigates how temperature affects the rate of a reaction. What must be kept the same?",
    ["The concentrations and volumes of the reactants", "The temperature", "The time taken", "The rate"], 0,
    "Temperature is the independent variable and the time or rate is measured. Concentrations and volumes are control variables, because they also change the rate."]);

M("chem-p2.2",
  ["How is the initial rate found from a graph of concentration against time?",
    ["Draw a tangent to the curve at t = 0 and find its gradient", "Divide the final concentration by the total time", "Read the concentration at t = 0", "Find the area under the curve"], 0,
    "The rate at any moment is the gradient of the curve. At the start, the tangent at t = 0 gives the initial rate. The overall average rate is usually smaller."],
  ["A student measures ΔH = −52.0 kJ mol⁻¹. The data book value is −57.1 kJ mol⁻¹. What is the percentage error?",
    ["5.1%", "8.9%", "9.8%", "91%"], 1,
    "Percentage error = (difference ÷ accepted value) × 100 = (5.1 ÷ 57.1) × 100 = 8.9%. Dividing by the measured value gives 9.8%."]);

M("chem-p2.3",
  ["An unknown compound gives an orange precipitate with 2,4-DNPH, does not change Tollens' reagent, and does not fizz with sodium carbonate. What is it?",
    ["An aldehyde", "A ketone", "A carboxylic acid", "An alcohol"], 1,
    "The precipitate shows a C=O group. No silver mirror rules out an aldehyde, and no fizzing rules out a carboxylic acid."],
  ["A student's organic product melts over a 5 °C range, 3 °C below the data book value. What should they conclude?",
    ["The product is pure", "The product is impure and should be recrystallised", "The thermometer is broken", "The product is a different compound"], 1,
    "A low and broad melting range is the sign of an impure solid. Recrystallising and re-measuring should give a sharper melting point nearer the data book value."]);
})();
