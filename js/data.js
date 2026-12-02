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
              "DNA microarrays and bioinformatics"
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
              "Concentrations and titration calculations",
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
      // so only P3 and P4 are marked a2 here (that flag drives the A* rule and the readiness target).
      maths: {
        name: "Mathematics",
        code: "YMA01",
        aStar: "180 of the 200 UMS across P3 and P4 (90%)",
        coverage: "P1 to P4 plus two applied units: M1 and S1 unless you pick another pair in Settings. Further Maths is being added next.",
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
          ]}
        ]
      }
    }
  }
  // To add a board, put a comma above and add e.g.  "cambridge": { name: ..., subjects: {...} }
};

