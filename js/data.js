/* -----------------------------------------------------------------------
   PART A: THE DATA
   Each board has subjects. Each subject has units. Each unit has topics.
   Each topic has an id (never change it once you've rated things, because
   your ratings are saved against it) and a list of learning points.

   The learning points below are short paraphrases written for revision,
   not the official wording. Always check the official specification
   (linked in specUrl) for the exact statements.
   ----------------------------------------------------------------------- */
const BOARDS = {
  "edexcel-ial": {
    name: "Pearson Edexcel International A Level (2018 specification)",
    subjects: {
      biology: {
        name: "Biology",
        code: "YBI11",
        aStar: "90% average UMS across units 4, 5 and 6",
        specUrl: "https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/biology-2018.html",
        // Past papers, mark schemes and examiner reports are under "Course materials" on this page.
        papersUrl: "https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/biology-2018.coursematerials.html#filterQuery=category:Pearson-UK:Category%2FExam-materials",
        units: [
          { code: "WBI11", title: "Unit 1: Molecules, Diet, Transport and Health", topics: [
            { id: "bio-t1", title: "Molecules, Transport and Health", points: [
              "Why water's polarity and hydrogen bonding make it a good solvent and transport medium",
              "Monosaccharides, disaccharides and polysaccharides (starch, glycogen); condensation and hydrolysis of glycosidic bonds",
              "Triglyceride structure, ester bonds, saturated vs unsaturated fatty acids",
              "Why large organisms need mass transport; single vs double circulation",
              "Structure of arteries, veins and capillaries linked to their function",
              "Heart structure and the cardiac cycle, including pressure and volume changes",
              "Blood clotting cascade and how atherosclerosis develops",
              "Risk factors for cardiovascular disease; correlation vs causation when reading data",
              "Energy budgets, BMI and waist-to-hip ratio; cholesterol, HDL and LDL",
              "Benefits and risks of CVD treatments (antihypertensives, statins, anticoagulants, platelet inhibitors)",
              "Core practicals 1 and 2: sugar and starch tests with colour standards; vitamin C content (DCPIP)",
              "Haemoglobin, the oxygen dissociation curve, the Bohr effect and fetal haemoglobin",
              "Antioxidants, dietary studies and how people perceive health risks"
            ]},
            { id: "bio-t2", title: "Membranes, Proteins, DNA and Gene Expression", points: [
              "Fluid mosaic model and factors that affect membrane permeability (beetroot, core practical 3)",
              "Diffusion, facilitated diffusion, osmosis, active transport, endocytosis and exocytosis",
              "Gas exchange surfaces and Fick's law",
              "Amino acids, peptide bonds and primary to quaternary protein structure; globular vs fibrous proteins",
              "How enzymes work (active site, activation energy); initial rates with temperature, pH and concentration (core practical 4)",
              "DNA and RNA structure; semi-conservative replication and the Meselson-Stahl evidence",
              "The genetic code; transcription and translation",
              "Gene mutations and their effect on proteins, e.g. cystic fibrosis",
              "Monohybrid and sex-linked inheritance (colour blindness), genetic diagrams and pedigrees",
              "Genetic screening and prenatal testing, with the ethical issues"
            ]}
          ]},
          { code: "WBI12", title: "Unit 2: Cells, Development, Biodiversity and Conservation", topics: [
            { id: "bio-t3", title: "Cell Structure, Reproduction and Development", points: [
              "Eukaryotic and prokaryotic cell ultrastructure and organelle functions",
              "The protein secretion pathway (RER, Golgi, vesicles)",
              "Magnification and resolution calculations; light vs electron microscopes",
              "Cell cycle, mitosis stages and mitotic index (root tip squash, core practical 6)",
              "Meiosis and how it creates variation (independent assortment, crossing over)",
              "Gamete structure and fertilisation in mammals and flowering plants",
              "Gene loci and linkage (sex linkage recap from Unit 1)",
              "Stem cells (totipotent, pluripotent), their uses and the ethical debate",
              "Differentiation through differential gene expression and transcription factors",
              "How genotype and environment both shape phenotype; polygenic, continuous variation",
              "Core practical 5: light microscopy, staining and measuring cells with a graticule",
              "One gene, many proteins: RNA splicing; epigenetic modification and inheritance"
            ]},
            { id: "bio-t4", title: "Plant Structure and Function, Biodiversity and Conservation", points: [
              "Plant cell structures (cell wall, chloroplast, amyloplast, vacuole, plasmodesmata, pits)",
              "Starch vs cellulose structure and function",
              "Xylem, phloem and sclerenchyma; plan diagrams of roots, stems and leaves (core practical 7)",
              "Tensile strength of plant fibres (core practical 8)",
              "Mineral ions plants need (nitrates, calcium, magnesium) and deficiency investigation (recommended practical)",
              "Drug testing past and present: Withering's digitalis vs modern double-blind trials",
              "Antimicrobial properties of plants (core practical 9)",
              "Measuring biodiversity: species richness, index of diversity, genetic diversity (heterozygosity)",
              "Adaptation, natural selection, niche, endemism and speciation; Hardy-Weinberg calculations",
              "Classification, the three-domain system and how the scientific community validates new ideas",
              "Conservation in zoos and seed banks, and reintroduction programmes",
              "Sustainability: plant fibres and starch instead of oil-based products"
            ]}
          ]},
          { code: "WBI13", title: "Unit 3: Practical Skills in Biology I", topics: [
            { id: "bio-p1", title: "Practical skills (Units 1 and 2 core practicals)", points: [
              "Recall the method, variables and safety for core practicals 1 to 9",
              "Identify independent, dependent and control variables",
              "Draw tables and graphs correctly; calculate means, rates and percentage change",
              "Evaluate methods: sources of error, reliability, accuracy and improvements",
              "Write a conclusion that uses the data"
            ]}
          ]},
          { code: "WBI14", title: "Unit 4: Energy, Environment, Microbiology and Immunity", topics: [
            { id: "bio-t5", title: "Energy Flow, Ecosystems and the Environment", points: [
              "Chloroplast structure and photosynthetic pigments; chromatography",
              "Light-dependent reactions: photolysis and photophosphorylation",
              "Light-independent reactions: Calvin cycle, RuBisCO, GP and GALP",
              "Limiting factors of photosynthesis (core practical 10)",
              "Gross and net primary productivity; efficiency of energy transfer",
              "Ecosystems: biotic and abiotic factors, succession, sampling methods (core practical 11)",
              "Evidence for climate change (temperature records, dendrochronology, pollen in peat)",
              "The carbon cycle and the role of human activity",
              "Effects of climate change on organisms; temperature and development (core practical 12)",
              "Speciation and isolation; how evidence is debated and peer reviewed",
              "ATP; absorption and action spectra of photosynthetic pigments",
              "Climate models, who draws conclusions about climate change, reforestation and biofuels"
            ]},
            { id: "bio-t6", title: "Microbiology, Immunity and Forensics", points: [
              "Culturing bacteria; measuring growth, growth rate constant, growth curve (core practical 13)",
              "DNA profiling: PCR and gel electrophoresis",
              "Estimating time of death (temperature, rigor mortis, decomposition, insect succession)",
              "Structure of bacteria and viruses (Ebola, TMV, HIV, λ phage); how TB and HIV cause disease",
              "Non-specific defences: barriers, inflammation, lysozyme, interferon, phagocytosis",
              "Specific immunity: B and T cells, antibodies, clonal selection, memory cells",
              "Types of immunity (active/passive, natural/artificial) and vaccination",
              "Antibiotics, antibiotic resistance and hospital-acquired infections (core practical 14)",
              "The evolutionary race between pathogens and hosts",
              "Decomposers and the recycling of carbon"
            ]}
          ]},
          { code: "WBI15", title: "Unit 5: Respiration, Internal Environment, Coordination and Gene Technology", topics: [
            { id: "bio-t7", title: "Respiration, Muscles and the Internal Environment", points: [
              "Glycolysis, link reaction and Krebs cycle",
              "Oxidative phosphorylation and chemiosmosis",
              "Anaerobic respiration, lactate and oxygen debt; respirometer and RQ (core practical 16)",
              "Muscles, tendons, ligaments and antagonistic pairs; sliding filament theory; fast vs slow twitch fibres",
              "Control of heart rate (SAN, AVN, Purkyne fibres) and reading ECGs",
              "Control of breathing; tidal volume and minute ventilation (spirometer, core practical 17)",
              "Homeostasis, negative feedback and thermoregulation",
              "Kidney: urea formation, ultrafiltration, selective reabsorption, loop of Henle and ADH",
              "Adrenaline and the fight or flight response; nervous vs hormonal coordination",
              "Core practical 15: a redox indicator to investigate respiration in yeast"
            ]},
            { id: "bio-t8", title: "Coordination, Response and Gene Technology", points: [
              "Neurone structure; resting and action potentials; saltatory conduction",
              "Synapses and neurotransmitters; how drugs affect synapses",
              "Photoreceptors (rods, rhodopsin) and the pupil reflex",
              "Plant responses: phytochrome and auxins",
              "Brain regions and their functions; imaging the brain (CT, MRI, fMRI, PET)",
              "Habituation (recommended practical)",
              "Peptide and steroid hormones; transcription factors and epigenetics",
              "Imbalances in brain chemicals: Parkinson's disease and depression",
              "Gene technology: recombinant DNA, GM organisms and drugs from them; benefits, risks and ethics",
              "Reflex arcs; the central and peripheral nervous systems",
              "Core practical 18: gibberellin and amylase production in germinating cereal grains",
              "DNA microarrays and bioinformatics",
              "The pre-released scientific article: preparing for and answering the article questions in the Unit 5 paper"
            ]}
          ]},
          { code: "WBI16", title: "Unit 6: Practical Skills in Biology II", topics: [
            { id: "bio-p2", title: "Practical skills (Units 4 and 5 core practicals)", points: [
              "Recall the method, variables and safety for core practicals 10 to 18",
              "Plan an investigation: hypothesis, variables, controls, risk assessment",
              "Choose and apply the right statistical test and interpret it",
              "Evaluate data and methods; suggest further work"
            ]}
          ]}
        ]
      },

      chemistry: {
        name: "Chemistry",
        code: "YCH11",
        aStar: "90% average UMS across units 4, 5 and 6",
        specUrl: "https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/chemistry-2018.html",
        papersUrl: "https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/chemistry-2018.coursematerials.html#filterQuery=category:Pearson-UK:Category%2FExam-materials",
        units: [
          { code: "WCH11", title: "Unit 1: Structure, Bonding and Introduction to Organic Chemistry", topics: [
            { id: "chem-amounts", title: "Formulae, Equations and Amounts of Substance", points: [
              "The mole, Avogadro constant and molar mass",
              "Empirical and molecular formulae",
              "Balanced and ionic equations, including state symbols",
              "Reacting masses, percentage yield and atom economy",
              "Concentration in mol dm⁻³ and g dm⁻³, and parts per million (ppm)",
              "Molar volume, gas volumes and pV = nRT (core practical 1)"
            ]},
            { id: "chem-atomic", title: "Atomic Structure and the Periodic Table", points: [
              "Protons, neutrons, electrons and isotopes",
              "Mass spectra and calculating relative atomic mass",
              "Ionisation energies as evidence for shells and sub-shells",
              "Orbitals (s, p, d) and electron configurations",
              "Periodicity: trends in melting point and ionisation energy across periods 2 and 3"
            ]},
            { id: "chem-bonding", title: "Bonding and Structure", points: [
              "Ionic bonding, ionic radii and evidence for ions",
              "Covalent and dative covalent bonding",
              "Shapes of molecules and ions using electron-pair repulsion",
              "Electronegativity, bond polarity, polar molecules and polarisation of ions",
              "Metallic bonding",
              "Giant vs simple structures and how they explain properties; carbon allotropes"
            ]},
            { id: "chem-alkanes", title: "Introductory Organic Chemistry and Alkanes", points: [
              "Naming, formulae types and homologous series",
              "Structural isomerism",
              "Crude oil: fractional distillation, cracking and reforming",
              "Combustion, pollutants and alternative fuels",
              "Free radical substitution mechanism",
              "Hazard and risk in organic practical work"
            ]},
            { id: "chem-alkenes", title: "Alkenes", points: [
              "Sigma and pi bonds in the C=C double bond",
              "E/Z (geometric) isomerism",
              "Electrophilic addition mechanism and carbocation stability",
              "Test for alkenes; oxidation with acidified potassium manganate(VII)",
              "Addition polymers and dealing with polymer waste"
            ]}
          ]},
          { code: "WCH12", title: "Unit 2: Energetics, Group Chemistry, Halogenoalkanes and Alcohols", topics: [
            { id: "chem-energetics1", title: "Energetics", points: [
              "Enthalpy changes and standard conditions; definitions of standard enthalpy changes",
              "Measuring enthalpy changes by calorimetry",
              "Hess's law cycles",
              "Mean bond enthalpies and their limitations"
            ]},
            { id: "chem-imf", title: "Intermolecular Forces", points: [
              "London forces, permanent dipole forces and hydrogen bonding",
              "How intermolecular forces explain boiling points and solubility"
            ]},
            { id: "chem-groups", title: "Redox Chemistry and Groups 1, 2 and 7", points: [
              "Oxidation numbers and redox half-equations",
              "Group 1 and 2 reactions with oxygen, chlorine and water; Group 2 trends: reactivity, solubility, thermal stability",
              "Flame tests and thermal decomposition of Group 1 and 2 compounds",
              "Group 7 trends, displacement and disproportionation reactions",
              "Halide reactions with concentrated sulfuric acid; silver nitrate tests",
              "Acid-base titrations (core practicals 3 and 4), uncertainty and tests for ions"
            ]},
            { id: "chem-kin-eq1", title: "Introduction to Kinetics and Equilibria", points: [
              "Collision theory and the Maxwell-Boltzmann distribution",
              "Effects of concentration, pressure, temperature and catalysts on rate",
              "Dynamic equilibrium and Le Chatelier's principle",
              "Compromise conditions in industrial processes"
            ]},
            { id: "chem-halo-alc", title: "Organic Chemistry: Halogenoalkanes, Alcohols and Spectra", points: [
              "Halogenoalkanes: nucleophilic substitution and elimination; reactivity and bond enthalpy",
              "Alcohols: classification, oxidation, halogenation and dehydration",
              "Mass spectrometry fragmentation patterns",
              "Infrared spectroscopy for identifying functional groups"
            ]}
          ]},
          { code: "WCH13", title: "Unit 3: Practical Skills in Chemistry I", topics: [
            { id: "chem-p1", title: "Practical skills (Units 1 and 2)", points: [
              "Recall the method, apparatus and safety for core practicals 1 to 8",
              "Tests for ions and functional groups, with expected observations",
              "Titration technique and processing results",
              "Uncertainties and percentage errors",
              "Evaluating procedures and suggesting improvements"
            ]}
          ]},
          { code: "WCH14", title: "Unit 4: Rates, Equilibria and Further Organic Chemistry", topics: [
            { id: "chem-kinetics2", title: "Kinetics", points: [
              "Rate equations, orders of reaction and the rate constant",
              "Finding orders from initial rates and concentration-time graphs; half-life",
              "Rate-determining step and proposing mechanisms",
              "Arrhenius equation and finding activation energy"
            ]},
            { id: "chem-entropy", title: "Entropy and Energetics", points: [
              "Entropy of the system and surroundings; total entropy change",
              "Gibbs free energy (optional) and feasibility using ΔStotal",
              "Lattice energy and Born-Haber cycles",
              "Polarisation and the ionic model; enthalpies of hydration and solution"
            ]},
            { id: "chem-equilibria", title: "Chemical Equilibria", points: [
              "Writing and calculating Kc and Kp",
              "What changes K; ΔStotal = R ln K and the extent of reaction"
            ]},
            { id: "chem-acids", title: "Acid-base Equilibria", points: [
              "Brønsted-Lowry acids and bases; conjugate pairs",
              "pH, Kw, Ka and pKa calculations for strong and weak acids and bases",
              "Buffer solutions: how they work and pH calculations",
              "Titration curves and choosing indicators"
            ]},
            { id: "chem-carbonyls", title: "Organic Chemistry: Carbonyls, Carboxylic Acids and Chirality", points: [
              "Optical isomerism and how mechanism affects the product (SN1 vs SN2)",
              "Aldehydes and ketones: nucleophilic addition and chemical tests",
              "Carboxylic acids, esters and acyl chlorides; polyesters",
              "NMR spectroscopy (carbon-13 and proton)",
              "Chromatography (including HPLC and GC)"
            ]}
          ]},
          { code: "WCH15", title: "Unit 5: Transition Metals and Organic Nitrogen Chemistry", topics: [
            { id: "chem-redox2", title: "Redox Equilibria", points: [
              "Standard electrode potentials and the standard hydrogen electrode",
              "Cell EMF and predicting feasibility",
              "Fuel cells",
              "Redox titrations with manganate(VII) and with iodine-thiosulfate (core practicals 13a and 13b)"
            ]},
            { id: "chem-tm", title: "Transition Metals", points: [
              "Electron configurations and variable oxidation states",
              "Complex ions: ligands, coordination number and shapes",
              "Why complexes are coloured (d-orbital splitting)",
              "Ligand exchange and the chelate effect (entropy)",
              "Reactions of metal ions with hydroxide and ammonia; vanadium and chromium chemistry",
              "Transition metals as heterogeneous and homogeneous catalysts"
            ]},
            { id: "chem-arenes", title: "Organic Chemistry: Arenes", points: [
              "Structure of benzene: Kekulé vs delocalised model and the evidence",
              "Electrophilic substitution: nitration, halogenation, Friedel-Crafts",
              "Phenol and why it reacts differently"
            ]},
            { id: "chem-nitrogen", title: "Organic Nitrogen Compounds: Amines, Amides, Amino Acids and Proteins", points: [
              "Amines: basicity and preparation",
              "Amides and condensation polymers (polyamides)",
              "Amino acids, zwitterions and peptides",
              "Phenylamine, diazonium salts and azo dyes",
              "Addition vs condensation polymers, including poly(ethenol) and poly(propenamide)"
            ]},
            { id: "chem-synthesis", title: "Organic Synthesis", points: [
              "Planning multi-step synthesis routes",
              "Grignard reagents for forming C-C bonds",
              "Practical techniques: reflux, distillation, recrystallisation, melting point",
              "Core practical 16: preparing and purifying aspirin"
            ]}
          ]},
          { code: "WCH16", title: "Unit 6: Practical Skills in Chemistry II", topics: [
            { id: "chem-p2", title: "Practical skills (Units 4 and 5)", points: [
              "Recall the method, apparatus and safety for core practicals 9 to 16",
              "Planning experiments and identifying hazards",
              "Processing data: graphs, gradients, uncertainties",
              "Evaluating results and identifying unknowns from tests and spectra"
            ]}
          ]}
        ]
      },

      // Mathematics: every unit is 100 UMS. A* = 480/600 overall and 180/200 across P3 and P4,
      // so aStarUnits names P3 and P4 (M2 and S2 are a2 as well, which matters for Further Maths).
      maths: {
        name: "Mathematics",
        code: "YMA01",
        aStarUnits: ["WMA13", "WMA14"], // M2 and S2 are A2 units too, but the Maths A* rule only looks at P3 and P4
        aStar: "180 of the 200 UMS across P3 and P4 (90%)",
        coverage: "P1 to P4 plus two applied units: M1 and S1 unless you pick another pair in Settings.",
        specUrl: "https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/mathematics-2018.html",
        papersUrl: "https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/mathematics-2018.coursematerials.html#filterQuery=category:Pearson-UK:Category%2FExam-materials",
        units: [
          { code: "WMA11", title: "P1: Pure Mathematics 1", weight: 1, a2: false, topics: [
            { id: "ma-p1-alg", title: "Algebra and functions", points: [
              "Laws of indices for all rational exponents",
              "Surds: simplifying and rationalising the denominator",
              "Quadratic functions and their graphs; the discriminant and the nature of the roots",
              "Completing the square; solving quadratic equations, including hidden quadratics",
              "Simultaneous equations (one linear, one quadratic) by substitution",
              "Linear and quadratic inequalities, including regions on a graph",
              "Polynomials: expanding brackets, collecting terms and factorising",
              "Sketching cubics, quartics and y = k/x, y = k/x², with asymptotes; using intersections to solve equations",
              "Transformations y = af(x), y = f(x) + a, y = f(x + a), y = f(ax)"
            ]},
            { id: "ma-p1-geo", title: "Coordinate geometry and trigonometry", points: [
              "Straight lines: gradient, y − y₁ = m(x − x₁), ax + by + c = 0; parallel and perpendicular lines",
              "Sine rule (including the ambiguous case), cosine rule and area = ½ab sin C",
              "Radian measure, arc length and sector area",
              "Graphs of sin, cos and tan: symmetry, periodicity and transformations"
            ]},
            { id: "ma-p1-calc", title: "Differentiation and integration", points: [
              "The derivative as a gradient and a limit; differentiation from first principles; second derivatives",
              "Differentiating xⁿ and sums of terms; tangents and normals",
              "Integrating xⁿ (n ≠ −1); the constant of integration; finding a curve from f′(x) and a point"
            ]}
          ]},
          { code: "WMA12", title: "P2: Pure Mathematics 2", weight: 1, a2: false, topics: [
            { id: "ma-p2-alg", title: "Proof, algebra and circles", points: [
              "Proof by deduction and by exhaustion; disproof by counter-example",
              "Algebraic division, the factor theorem and the remainder theorem",
              "Circles: centre and radius, and the tangent, chord and semicircle properties"
            ]},
            { id: "ma-p2-seq", title: "Sequences, series and the binomial expansion", points: [
              "Sequences: nth term, recurrence relations; increasing, decreasing and periodic sequences",
              "Arithmetic sequences and series, Σ notation and the sum of the first n natural numbers",
              "Geometric sequences and series, and the sum to infinity",
              "Binomial expansion of (a + bx)ⁿ for positive integer n"
            ]},
            { id: "ma-p2-exp", title: "Exponentials, logarithms and trigonometry", points: [
              "y = aˣ and the laws of logarithms",
              "Solving aˣ = b and equations involving logarithms",
              "The identities tan θ = sin θ / cos θ and sin²θ + cos²θ = 1",
              "Solving trigonometric equations in a given interval"
            ]},
            { id: "ma-p2-calc", title: "Differentiation and integration", points: [
              "Stationary points, maxima and minima; increasing and decreasing functions",
              "Optimisation problems",
              "Definite integrals and areas, including between a curve and a line",
              "The trapezium rule"
            ]}
          ]},
          { code: "WMA13", title: "P3: Pure Mathematics 3", weight: 1, a2: true, topics: [
            { id: "ma-p3-fun", title: "Algebra and functions", points: [
              "Simplifying rational expressions, including algebraic division",
              "Functions: domain, range, composite functions and inverse functions",
              "The modulus function: graphs, equations and inequalities",
              "Combinations of transformations"
            ]},
            { id: "ma-p3-trig", title: "Trigonometry", points: [
              "sec, cosec and cot; arcsin, arccos and arctan with their graphs",
              "The identities sec²θ = 1 + tan²θ and cosec²θ = 1 + cot²θ",
              "Compound angle and double angle formulae",
              "Writing a cos θ + b sin θ as R cos(θ ± α) or R sin(θ ± α)"
            ]},
            { id: "ma-p3-exp", title: "Exponentials and logarithms", points: [
              "eˣ and ln x, their graphs, and solving equations with them",
              "Using logarithmic graphs to estimate a and n in y = axⁿ, or k and b in y = kbˣ"
            ]},
            { id: "ma-p3-calc", title: "Calculus and numerical methods", points: [
              "Differentiating eᵏˣ, ln kx, sin kx, cos kx and tan kx",
              "The product, quotient and chain rules",
              "dy/dx = 1 ÷ (dx/dy); exponential growth and decay models",
              "Integrating eᵏˣ, 1/x, sin kx and cos kx",
              "Integrating by recognition, and using trigonometric identities",
              "Locating roots by a change of sign; iteration xₙ₊₁ = g(xₙ)"
            ]}
          ]},
          { code: "WMA14", title: "P4: Pure Mathematics 4", weight: 1, a2: true, topics: [
            { id: "ma-p4-alg", title: "Proof, partial fractions, parametric equations and series", points: [
              "Proof by contradiction",
              "Partial fractions, including repeated factors and improper fractions",
              "Parametric equations and converting to Cartesian form",
              "The binomial series for any rational n, and when it is valid"
            ]},
            { id: "ma-p4-diff", title: "Differentiation", points: [
              "Implicit differentiation",
              "Differentiating parametric equations; tangents and normals",
              "Connected rates of change and forming differential equations"
            ]},
            { id: "ma-p4-int", title: "Integration and differential equations", points: [
              "Integration by substitution",
              "Integration by parts",
              "Integration using partial fractions",
              "Separable first-order differential equations",
              "Volumes of revolution about the x-axis",
              "Areas under parametric curves"
            ]},
            { id: "ma-p4-vec", title: "Vectors", points: [
              "Vectors in 2D and 3D: magnitude, unit vectors, position vectors and distance",
              "Vector equations of lines: parallel, intersecting or skew",
              "The scalar product and the angle between two lines"
            ]}
          ]},
          // Applied units: a student sits two of these (see MATHS_PAIRS in core.js); only the chosen ones are shown.
          { code: "WME01", title: "M1: Mechanics 1", weight: 1, a2: false, optional: true, topics: [
            { id: "ma-m1-mod", title: "Modelling", points: [
              "Mathematical models in mechanics: particles, light strings, smooth surfaces and other assumptions"
            ]},
            { id: "ma-m1-vec", title: "Vectors in mechanics", points: [
              "Magnitude and direction of a vector; resultants and bearings",
              "Position and velocity vectors: r = r₀ + vt, meeting and distances",
              "Vectors for acceleration and force: F = ma in i, j form"
            ]},
            { id: "ma-m1-kin", title: "Kinematics in a straight line", points: [
              "Constant acceleration: the suvat equations",
              "Vertical motion under gravity",
              "Speed-time and velocity-time graphs"
            ]},
            { id: "ma-m1-dyn", title: "Dynamics", points: [
              "Newton's laws: F = ma, weight, reaction and resistance",
              "Connected particles: pulleys, strings and towbars",
              "Friction in motion, including inclined planes",
              "Momentum, impulse and direct collisions"
            ]},
            { id: "ma-m1-sta", title: "Statics of a particle", points: [
              "Resolving forces and finding a resultant",
              "Equilibrium of a particle under coplanar forces",
              "Limiting friction in equilibrium"
            ]},
            { id: "ma-m1-mom", title: "Moments", points: [
              "Moments: uniform rods in equilibrium on supports",
              "Non-uniform rods and the point of tilting"
            ]}
          ]},
          { code: "WST01", title: "S1: Statistics 1", weight: 1, a2: false, optional: true, topics: [
            { id: "ma-s1-mod", title: "Modelling", points: [
              "Statistical models: what they are for, and how they are refined"
            ]},
            { id: "ma-s1-data", title: "Representing and summarising data", points: [
              "Histograms (frequency density) and stem and leaf diagrams",
              "Median and quartiles (including interpolation), box plots and outliers",
              "Mean, variance and standard deviation, including from Σx and Σx², and coding",
              "Skewness and comparing distributions"
            ]},
            { id: "ma-s1-prob", title: "Probability", points: [
              "Venn diagrams, set notation and the addition rule",
              "Tree diagrams and conditional probability",
              "Independent and mutually exclusive events"
            ]},
            { id: "ma-s1-cor", title: "Correlation and regression", points: [
              "Sxx, Syy, Sxy and the product moment correlation coefficient",
              "The least squares regression line, and using it"
            ]},
            { id: "ma-s1-drv", title: "Discrete random variables", points: [
              "Probability functions and the cumulative distribution function",
              "Mean and variance of X, and of aX + b",
              "The discrete uniform distribution"
            ]},
            { id: "ma-s1-nor", title: "The Normal distribution", points: [
              "Normal probabilities by standardising",
              "Finding values, and finding μ and σ, from Normal probabilities"
            ]}
          ]},
          { code: "WDM11", title: "D1: Decision Mathematics 1", weight: 1, a2: false, optional: true, topics: [
            { id: "ma-d1-alg", title: "Algorithms", points: [
              "Algorithms from flow charts and text; trace tables",
              "Bubble sort and quick sort",
              "Binary search",
              "Bin packing: first fit, first fit decreasing, full bins and the lower bound"
            ]},
            { id: "ma-d1-gra", title: "Algorithms on graphs", points: [
              "Graph vocabulary: vertices, edges, degree, paths, cycles, trees",
              "Minimum spanning trees: Kruskal's and Prim's algorithms (including from a matrix)",
              "Dijkstra's algorithm for the shortest path"
            ]},
            { id: "ma-d1-rte", title: "Route inspection and travelling salesman", points: [
              "Route inspection (Chinese postman) with up to four odd vertices",
              "Travelling salesman: upper bounds from a minimum spanning tree, lower bounds by deleting a vertex",
              "The nearest neighbour algorithm"
            ]},
            { id: "ma-d1-cpa", title: "Critical path analysis", points: [
              "Activity networks from precedence tables, including dummies",
              "Early and late event times and the critical path",
              "Total float, cascade (Gantt) charts and the lower bound for workers",
              "Scheduling activities to workers"
            ]},
            { id: "ma-d1-lp", title: "Linear programming", points: [
              "Formulating a linear programming problem",
              "Graphical solution: feasible region, objective line and vertex methods",
              "Integer solutions"
            ]}
          ]},
          { code: "WME02", title: "M2: Mechanics 2", weight: 1, a2: true, optional: true, topics: [
            { id: "ma-m2-kin", title: "Kinematics", points: [
              "Projectiles: horizontal and vertical motion, range, greatest height and time of flight",
              "Variable acceleration in a straight line: calculus with displacement, velocity and acceleration",
              "Motion in two dimensions: differentiating and integrating position and velocity vectors"
            ]},
            { id: "ma-m2-com", title: "Centres of mass", points: [
              "Centre of mass of a system of particles on a line and in a plane",
              "Centres of mass of uniform laminas, rods and composite shapes",
              "Equilibrium of a lamina: hanging freely, on a pivot, and toppling"
            ]},
            { id: "ma-m2-wen", title: "Work, energy and power", points: [
              "Work done by a force; kinetic and gravitational potential energy",
              "The work-energy principle, including resistances and inclined planes",
              "Power: driving force, tractive force and maximum speed"
            ]},
            { id: "ma-m2-col", title: "Collisions", points: [
              "Impulse and momentum in vector form",
              "Newton's law of restitution, direct impact and loss of kinetic energy",
              "Successive direct impacts, including with a smooth wall"
            ]},
            { id: "ma-m2-sta", title: "Statics of rigid bodies", points: [
              "Moments and equilibrium of a rigid body under coplanar forces",
              "Ladders and rods resting against walls, with friction"
            ]}
          ]},
          { code: "WST02", title: "S2: Statistics 2", weight: 1, a2: true, optional: true, topics: [
            { id: "ma-s2-bp", title: "Binomial and Poisson distributions", points: [
              "The binomial distribution: conditions and probabilities",
              "The Poisson distribution: conditions, probabilities and adding independent Poisson variables",
              "Mean and variance of the binomial and Poisson distributions",
              "The Poisson approximation to the binomial"
            ]},
            { id: "ma-s2-crv", title: "Continuous random variables", points: [
              "Probability density functions",
              "Cumulative distribution functions, and moving between f(x) and F(x)",
              "Mean, variance, mode, median and quartiles of a continuous random variable"
            ]},
            { id: "ma-s2-cd", title: "Continuous distributions", points: [
              "The continuous uniform (rectangular) distribution",
              "Normal approximations to the binomial and Poisson, with a continuity correction"
            ]},
            { id: "ma-s2-hyp", title: "Sampling and hypothesis tests", points: [
              "Populations, samples, censuses, sampling frames, statistics and sampling distributions",
              "Hypothesis tests: null and alternative hypotheses, critical regions and actual significance levels",
              "One- and two-tailed tests for a binomial proportion, including with a normal approximation",
              "One- and two-tailed tests for the mean of a Poisson distribution"
            ]}
          ]},
          // M3 and S3 count only towards Further Maths (no Maths pair uses them).
          { code: "WME03", title: "M3: Mechanics 3", weight: 1, a2: true, optional: true, topics: [
            { id: "ma-m3-kin", title: "Further kinematics", points: [
              "Variable acceleration given in terms of time or velocity",
              "Acceleration given in terms of displacement, using v dv/dx"
            ]},
            { id: "ma-m3-ela", title: "Elastic strings and springs", points: [
              "Hooke's law, the modulus of elasticity and equilibrium with elastic strings and springs",
              "Elastic potential energy and work-energy problems"
            ]},
            { id: "ma-m3-dyn", title: "Further dynamics", points: [
              "Newton's laws with a variable force, including the inverse square law of gravitation",
              "Simple harmonic motion: proving SHM and using the standard formulae",
              "Oscillations of a particle on an elastic string or spring"
            ]},
            { id: "ma-m3-cir", title: "Motion in a circle", points: [
              "Angular speed and radial acceleration",
              "Uniform motion in a horizontal circle: conical pendulums and banked tracks",
              "Motion in a vertical circle"
            ]},
            { id: "ma-m3-sta", title: "Statics of rigid bodies", points: [
              "Centres of mass by integration, and standard results",
              "Centres of mass of composite bodies",
              "Equilibrium of rigid bodies: suspension, sliding and toppling"
            ]}
          ]},
          { code: "WST03", title: "S3: Statistics 3", weight: 1, a2: true, optional: true, topics: [
            { id: "ma-s3-cmb", title: "Combinations of random variables", points: [
              "Linear combinations of independent normal random variables"
            ]},
            { id: "ma-s3-smp", title: "Sampling", points: [
              "Simple random sampling and the use of random numbers",
              "Stratified, systematic and quota sampling: uses, advantages and disadvantages"
            ]},
            { id: "ma-s3-est", title: "Estimation, confidence intervals and tests", points: [
              "Estimators, bias, unbiased estimates of mean and variance, and standard error",
              "The distribution of the sample mean and the Central Limit Theorem",
              "Confidence intervals for a population mean",
              "Hypothesis tests for a population mean (known variance or large sample)",
              "Comparing two population means"
            ]},
            { id: "ma-s3-gof", title: "Goodness of fit and contingency tables", points: [
              "Chi-squared goodness of fit tests for discrete distributions, degrees of freedom and combining cells",
              "Goodness of fit tests for the normal and continuous uniform distributions",
              "Contingency tables and tests for independence"
            ]},
            { id: "ma-s3-cor", title: "Regression and correlation", points: [
              "Spearman's rank correlation coefficient",
              "Testing for zero correlation with Spearman's and the product moment coefficient"
            ]}
          ]}
        ]
      },

      // Further Mathematics (shown only if the student says they take it, in Settings). Every unit is 100 UMS.
      // FP1 is always in; FP2 and FP3 are optional (at least one), chosen with the applied units in state.furtherOptions.
      // A* = an A overall (480/600) and at least 270 of the 300 UMS across the best three IA2 units, so a2Best: 3.
      // FP1 is compulsory, plus FP2 or FP3; the other units come from the applied units, which are defined once
      // under Mathematics (a unit result can't count for both qualifications, so each is shown in one subject only).
      further: {
        name: "Further Mathematics",
        code: "YFM01",
        optIn: true,
        a2Best: 3,
        appliedFrom: "maths",
        aStar: "270 of the 300 UMS across your best three IA2 units, such as FP2, FP3, M2, M3, S2 and S3 (90%)",
        coverage: "FP1, plus FP2 and/or FP3 and the applied units you chose in Settings (from M1 to M3, S1 to S3 and D1).",
        specUrl: "https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/mathematics-2018.html",
        papersUrl: "https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/mathematics-2018.coursematerials.html#filterQuery=category:Pearson-UK:Category%2FExam-materials",
        units: [
          { code: "WFM01", title: "FP1: Further Pure Mathematics 1", weight: 1, a2: false, topics: [
            { id: "fm-fp1-cx", title: "Complex numbers", points: [
              "Complex numbers: arithmetic, conjugates and equating real and imaginary parts",
              "Modulus and argument, and the Argand diagram",
              "Complex roots of quadratic, cubic and quartic equations with real coefficients"
            ]},
            { id: "fm-fp1-rts", title: "Roots of quadratic equations", points: [
              "Sum and product of the roots of a quadratic, and expressions in them",
              "Forming a quadratic whose roots are related to the roots of another"
            ]},
            { id: "fm-fp1-num", title: "Numerical solution of equations", points: [
              "Interval bisection, linear interpolation and the Newton-Raphson method"
            ]},
            { id: "fm-fp1-crd", title: "Coordinate systems", points: [
              "The parabola: Cartesian and parametric equations, focus and directrix",
              "The rectangular hyperbola xy = c² and its parametric form",
              "Tangents and normals to the parabola and the rectangular hyperbola"
            ]},
            { id: "fm-fp1-mat", title: "Matrix algebra", points: [
              "Matrix addition, scalar multiples and products",
              "Determinants, singular matrices and the inverse of a 2 × 2 matrix"
            ]},
            { id: "fm-fp1-trf", title: "Transformations using matrices", points: [
              "Linear transformations as 2 × 2 matrices: rotations, reflections, enlargements and stretches",
              "Combined and inverse transformations, and the determinant as an area scale factor"
            ]},
            { id: "fm-fp1-ser", title: "Series", points: [
              "Sums of series using the standard results for Σr, Σr² and Σr³"
            ]},
            { id: "fm-fp1-prf", title: "Proof by induction", points: [
              "Proof by induction: sums of series",
              "Proof by induction: divisibility, recurrence relations and powers of matrices"
            ]}
          ]},
          // FP2 and FP3: a student sits at least one of them (chosen in Settings, like the applied units).
          { code: "WFM02", title: "FP2: Further Pure Mathematics 2", weight: 1, a2: true, optional: true, topics: [
            { id: "fm-fp2-ineq", title: "Inequalities", points: [
              "Algebraic inequalities, including those with the modulus sign"
            ]},
            { id: "fm-fp2-ser", title: "Series", points: [
              "Summing finite series by the method of differences, using partial fractions"
            ]},
            { id: "fm-fp2-cx", title: "Further complex numbers", points: [
              "Euler's relation and the exponential form re^iθ",
              "De Moivre's theorem: proof, multiple angles and powers of sin and cos",
              "Roots of complex numbers, including roots of unity",
              "Loci and regions in the Argand diagram",
              "Transformations from the z-plane to the w-plane"
            ]},
            { id: "fm-fp2-de1", title: "First order differential equations", points: [
              "Separable and linear first order equations; the integrating factor",
              "First order equations reduced to a standard form by a given substitution"
            ]},
            { id: "fm-fp2-de2", title: "Second order differential equations", points: [
              "The auxiliary equation and the complementary function",
              "Particular integrals and particular solutions from given conditions",
              "Second order equations reduced by a given substitution"
            ]},
            { id: "fm-fp2-mac", title: "Maclaurin and Taylor series", points: [
              "Higher derivatives and Maclaurin series",
              "Taylor series about a point",
              "Series solutions of differential equations"
            ]},
            { id: "fm-fp2-pol", title: "Polar coordinates", points: [
              "Polar coordinates and sketching polar curves",
              "Areas enclosed by polar curves",
              "Tangents parallel or perpendicular to the initial line"
            ]}
          ]},
          { code: "WFM03", title: "FP3: Further Pure Mathematics 3", weight: 1, a2: true, optional: true, topics: [
            { id: "fm-fp3-hyp", title: "Hyperbolic functions", points: [
              "Definitions, graphs and identities of the hyperbolic functions; solving equations",
              "Inverse hyperbolic functions and their logarithmic forms"
            ]},
            { id: "fm-fp3-con", title: "Further coordinate systems", points: [
              "Cartesian and parametric equations of the ellipse and hyperbola",
              "Focus-directrix properties and eccentricity",
              "Tangents, normals and simple loci"
            ]},
            { id: "fm-fp3-dif", title: "Differentiation", points: [
              "Differentiating hyperbolic functions",
              "Differentiating inverse trigonometric and inverse hyperbolic functions"
            ]},
            { id: "fm-fp3-int", title: "Integration", points: [
              "Integrating hyperbolic functions and inverse functions",
              "Integration by hyperbolic and trigonometric substitutions, including quadratic surds",
              "Reduction formulae",
              "Arc length and area of a surface of revolution"
            ]},
            { id: "fm-fp3-vec", title: "Vectors", points: [
              "The vector product and the triple scalar product",
              "Equations of lines and planes",
              "Distances, angles and intersections of lines and planes"
            ]},
            { id: "fm-fp3-mat", title: "Further matrix algebra", points: [
              "3 × 3 matrices: transformations, transposes, determinants and inverses",
              "Eigenvalues and eigenvectors of 2 × 2 and 3 × 3 matrices",
              "Diagonalising symmetric matrices"
            ]}
          ]}
        ]
      },

      // Physics: units 1, 2, 4 and 5 are 120 UMS, units 3 and 6 are 60 (the default weights).
      // A* = an A overall (480/600) and 270 of the 300 UMS across units 4, 5 and 6, the same rule as Biology and Chemistry.
      physics: {
        name: "Physics",
        code: "YPH11",
        aStar: "90% average UMS across units 4, 5 and 6",
        specUrl: "https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/physics-2018.html",
        papersUrl: "https://qualifications.pearson.com/en/qualifications/edexcel-international-advanced-levels/physics-2018.coursematerials.html#filterQuery=category:Pearson-UK:Category%2FExam-materials",
        units: [
          { code: "WPH11", title: "Unit 1: Mechanics and Materials", topics: [
            { id: "ph-mech", title: "Mechanics", points: [
              "Equations of uniformly accelerated motion (suvat) in one dimension",
              "Displacement–time, velocity–time and acceleration–time graphs: gradients and areas, including non-uniform acceleration",
              "Scalars and vectors; resolving a vector into perpendicular components; adding two vectors by drawing and calculation",
              "Projectile motion: independence of horizontal and vertical motion",
              "Free-body force diagrams; Newton's first and second laws (ΣF = ma); terminal velocity",
              "Weight and gravitational field strength (W = mg); core practical 1: acceleration of free fall",
              "Newton's third law and the properties of force pairs",
              "Momentum (p = mv) and its conservation in one dimension",
              "Moments, centre of gravity and the principle of moments for bodies in equilibrium",
              "Work done (ΔW = FΔs), kinetic energy and change in gravitational potential energy",
              "Conservation of energy, including work done against resistive forces",
              "Power (P = E/t = W/t) and efficiency"
            ]},
            { id: "ph-mat", title: "Materials", points: [
              "Density and upthrust (upthrust = weight of fluid displaced)",
              "Viscous drag and Stokes' law (F = 6πηrv), its conditions, and viscosity's dependence on temperature; core practical 2: falling-ball viscosity",
              "Hooke's law (ΔF = kΔx), force–extension and force–compression graphs; elastic and plastic deformation, elastic limit and yield point",
              "Stress, strain and the Young modulus; stress–strain graphs and breaking stress; core practical 3: Young modulus",
              "Elastic strain energy (½FΔx) and the area under a force–extension graph"
            ]}
          ]},
          { code: "WPH12", title: "Unit 2: Waves and Electricity", topics: [
            { id: "ph-wave", title: "Waves and the Particle Nature of Light", points: [
              "Amplitude, frequency, period, speed and wavelength; v = fλ; transverse and longitudinal waves and their graphs",
              "Core practical 4: the speed of sound in air using a two-beam oscilloscope",
              "Wavefronts, coherence, superposition, interference; path difference and phase difference",
              "Standing waves: nodes and antinodes; wave speed on a string v = √(T/μ); core practical 5: frequency of a vibrating string",
              "Intensity I = P/A",
              "Refraction and refractive index (n₁ sin θ₁ = n₂ sin θ₂, n = c/v), critical angle and total internal reflection; measuring n",
              "Plane polarisation",
              "Diffraction and Huygens' construction; the diffraction grating nλ = d sin θ; core practical 6: wavelength by diffraction grating",
              "Electron diffraction as evidence for the wave nature of electrons; the de Broglie equation λ = h/p",
              "Transmission and reflection at interfaces; pulse-echo techniques and their limits",
              "Wave and photon models of electromagnetic radiation; E = hf; the electronvolt",
              "The photoelectric effect: threshold frequency, work function, hf = φ + ½mv²max, and evidence for photons",
              "Atomic line spectra and transitions between discrete energy levels"
            ]},
            { id: "ph-elec", title: "Electric Circuits", points: [
              "Current as rate of flow of charge (I = ΔQ/Δt) and potential difference (W = QV)",
              "Resistance (R = V/I) and Ohm's law; I–V characteristics of ohmic conductors, filament lamps, thermistors and diodes",
              "Current and p.d. in series and parallel circuits from conservation of charge and energy; resistor combinations",
              "Electrical power and energy: P = VI = I²R = V²/R, W = VIt",
              "Resistivity (R = ρl/A); core practical 7: resistivity of a material",
              "I = nqvA and the range of resistivities of conductors, semiconductors and insulators",
              "Potential along a uniform wire; potential dividers, including thermistors and LDRs",
              "E.m.f. and internal resistance; core practical 8: e.m.f. and internal resistance of a cell",
              "How resistance changes with temperature (metals, NTC thermistors) and illumination (LDRs)"
            ]}
          ]},
          { code: "WPH13", title: "Unit 3: Practical Skills in Physics I", topics: [
            { id: "ph-p1", title: "Practical skills (Units 1 and 2)", points: [
              "Planning experiments: variables, apparatus, range of readings and safety",
              "Measurement techniques: resolution, parallax, zero errors, repeats and timing",
              "Uncertainties: absolute and percentage, combining them, and comparing with accepted values",
              "Processing results: tables, significant figures, graphs, gradients and linearising equations",
              "Evaluating results: random and systematic errors, improvements and conclusions",
              "Recall the method, apparatus and safety for core practicals 1 to 8"
            ]}
          ]},
          { code: "WPH14", title: "Unit 4: Further Mechanics, Fields and Particles", topics: [
            { id: "ph-fmech", title: "Further Mechanics", points: [
              "Impulse: FΔt = Δp; core practical 9: force and change of momentum",
              "Conservation of linear momentum in two dimensions; core practical 10: collisions analysed with ICT",
              "Elastic and inelastic collisions; Ek = p²/2m",
              "Radians; angular velocity, v = ωr and ω = 2π/T",
              "Centripetal acceleration and force: a = v²/r = rω², F = mv²/r = mrω²"
            ]},
            { id: "ph-field", title: "Electric and Magnetic Fields", points: [
              "Electric fields: E = F/Q, Coulomb's law and the field of a point charge",
              "Electric potential; uniform fields (E = V/d), radial potential, field lines and equipotentials",
              "Capacitance (C = Q/V) and the energy stored (W = ½QV)",
              "Charging and discharging capacitors: the time constant RC and exponential equations; core practical 11",
              "Magnetic flux density, flux and flux linkage",
              "Forces on moving charges and currents: F = Bqv sin θ, F = BIl sin θ, Fleming's left-hand rule",
              "Electromagnetic induction: Faraday's and Lenz's laws"
            ]},
            { id: "ph-part", title: "Nuclear and Particle Physics", points: [
              "Nucleon and proton numbers; alpha-particle scattering and the nuclear model of the atom",
              "Thermionic emission; linear accelerators, cyclotrons and particle detectors",
              "r = p/BQ for charged particles in magnetic fields; conservation laws and particle tracks",
              "Why high energies are needed; ΔE = c²Δm, pair production and annihilation; MeV and GeV/c²; relativistic lifetimes",
              "The standard model: quarks, leptons, baryons, mesons and antiparticles",
              "Conservation of charge, baryon number and lepton number; particle equations"
            ]}
          ]},
          { code: "WPH15", title: "Unit 5: Thermodynamics, Radiation, Oscillations and Cosmology", topics: [
            { id: "ph-therm", title: "Thermodynamics", points: [
              "Specific heat capacity (ΔE = mcΔθ) and specific latent heat (ΔE = LΔm); core practical 13: specific latent heat",
              "Core practical 12: calibrating a thermistor in a potential divider as a thermostat",
              "Internal energy; absolute zero and the link between molecular kinetic energy and absolute temperature",
              "The ideal gas equation pV = NkT; core practical 14: pressure and volume at constant temperature",
              "Kinetic theory: ½m⟨c²⟩ = 3/2 kT"
            ]},
            { id: "ph-nuc", title: "Nuclear Decay", points: [
              "Binding energy and mass deficit (ΔE = c²Δm); the atomic mass unit",
              "Fission and fusion and the binding energy per nucleon curve; conditions for fusion",
              "Alpha, beta and gamma radiation; background radiation; nuclear equations; core practical 15: absorption of gamma radiation by lead",
              "Random, spontaneous decay; activity, decay constant and half-life; exponential decay equations"
            ]},
            { id: "ph-osc", title: "Oscillations", points: [
              "Conditions for simple harmonic motion (F = −kx) and the SHM equations",
              "Periods of a mass–spring system and a simple pendulum",
              "Displacement–time and velocity–time graphs for SHM; energy in damped and undamped oscillations",
              "Free and forced oscillations, resonance and damping; core practical 16: unknown mass from resonant frequencies"
            ]},
            { id: "ph-astro", title: "Astrophysics and Cosmology", points: [
              "Gravitational fields: g = F/m, Newton's law of gravitation and g = GM/r²",
              "Gravitational potential (V = −GM/r) and comparing gravitational and electric fields",
              "Orbital motion using Newton's laws and gravitation",
              "Black-body radiation; the Stefan–Boltzmann law (L = σAT⁴) and Wien's law",
              "Intensity and luminosity (I = L/4πd²); distances by trigonometric parallax and standard candles",
              "The Hertzsprung–Russell diagram and the life cycle of stars",
              "The Doppler effect, redshift (z = Δλ/λ ≈ v/c) and Hubble's law (v = H₀d)",
              "The age and ultimate fate of the universe; the Hubble constant and dark matter"
            ]}
          ]},
          { code: "WPH16", title: "Unit 6: Practical Skills in Physics II", topics: [
            { id: "ph-p2", title: "Practical skills (Units 4 and 5)", points: [
              "Recall the method, apparatus and safety for core practicals 9 to 16",
              "Logarithmic graphs for exponential and power-law relationships",
              "Uncertainties from graphs: error bars and worst-fit lines",
              "Planning and evaluating A2 experiments",
              "Using data loggers, sensors, video and spreadsheets"
            ]}
          ]}
        ]
      }
    }
  }
  // To add a board, put a comma above and add e.g.  "cambridge": { name: ..., subjects: {...} }
};

