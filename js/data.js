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
              "Core practicals: vitamin C content of food; effect of caffeine on Daphnia heart rate"
            ]},
            { id: "bio-t2", title: "Membranes, Proteins, DNA and Gene Expression", points: [
              "Fluid mosaic model and factors that affect membrane permeability (beetroot core practical)",
              "Diffusion, facilitated diffusion, osmosis, active transport, endocytosis and exocytosis",
              "Gas exchange surfaces and Fick's law",
              "Amino acids, peptide bonds and primary to quaternary protein structure; globular vs fibrous proteins",
              "How enzymes work (active site, activation energy); measuring initial rates (core practical)",
              "DNA and RNA structure; semi-conservative replication and the Meselson-Stahl evidence",
              "The genetic code; transcription and translation",
              "Gene mutations and their effect on proteins, e.g. cystic fibrosis",
              "Monohybrid inheritance, genetic diagrams and pedigrees",
              "Genetic screening and prenatal testing, with the ethical issues"
            ]}
          ]},
          { code: "WBI12", title: "Unit 2: Cells, Development, Biodiversity and Conservation", topics: [
            { id: "bio-t3", title: "Cell Structure, Reproduction and Development", points: [
              "Eukaryotic and prokaryotic cell ultrastructure and organelle functions",
              "The protein secretion pathway (RER, Golgi, vesicles)",
              "Magnification and resolution calculations; light vs electron microscopes",
              "Cell cycle, mitosis stages and mitotic index (root tip core practical)",
              "Meiosis and how it creates variation (independent assortment, crossing over)",
              "Gamete structure and fertilisation in mammals and flowering plants",
              "Gene linkage and sex linkage",
              "Stem cells (totipotent, pluripotent), their uses and the ethical debate",
              "Differentiation through differential gene expression and transcription factors",
              "How genotype and environment both shape phenotype; polygenic, continuous variation"
            ]},
            { id: "bio-t4", title: "Plant Structure and Function, Biodiversity and Conservation", points: [
              "Plant cell structures (cell wall, chloroplast, amyloplast, vacuole, plasmodesmata, pits)",
              "Starch vs cellulose structure and function",
              "Xylem, phloem and sclerenchyma; identifying them in a stem section (core practical)",
              "Tensile strength of plant fibres (core practical)",
              "Mineral ions plants need (nitrates, calcium, magnesium) and deficiency investigation",
              "Drug testing past and present: Withering's digitalis vs modern double-blind trials",
              "Antimicrobial properties of plants (core practical)",
              "Measuring biodiversity: species richness, index of diversity, genetic diversity (heterozygosity)",
              "Adaptation, natural selection, niche and endemism; Hardy-Weinberg calculations",
              "Classification, the three-domain system and how the scientific community validates new ideas",
              "Conservation in zoos and seed banks, and reintroduction programmes"
            ]}
          ]},
          { code: "WBI13", title: "Unit 3: Practical Skills in Biology I", topics: [
            { id: "bio-p1", title: "Practical skills (Units 1 and 2 core practicals)", points: [
              "Recall the method, variables and safety for every Unit 1 and 2 core practical",
              "Identify independent, dependent and control variables",
              "Draw tables and graphs correctly; calculate means, rates and percentage change",
              "Evaluate methods: sources of error, reliability, accuracy and improvements",
              "Write a conclusion that uses the data"
            ]}
          ]},
          { code: "WBI14", title: "Unit 4: Energy, Environment, Microbiology and Immunity", topics: [
            { id: "bio-t5", title: "Energy Flow, Ecosystems and the Environment", points: [
              "Chloroplast structure and photosynthetic pigments (chromatography core practical)",
              "Light-dependent reactions: photolysis and photophosphorylation",
              "Light-independent reactions: Calvin cycle, RuBisCO, GP and GALP",
              "Limiting factors of photosynthesis",
              "Gross and net primary productivity; efficiency of energy transfer",
              "Ecosystems: biotic and abiotic factors, succession, sampling methods (core practical)",
              "Evidence for climate change (temperature records, dendrochronology, pollen in peat)",
              "The carbon cycle and the role of human activity",
              "Effects of climate change on organisms; temperature and development (core practical)",
              "Speciation and isolation; how evidence is debated and peer reviewed"
            ]},
            { id: "bio-t6", title: "Microbiology, Immunity and Forensics", points: [
              "Culturing bacteria aseptically; serial dilution and counting; growth curve phases",
              "DNA profiling: PCR and gel electrophoresis",
              "Estimating time of death (temperature, rigor mortis, decomposition, insect succession)",
              "Structure of bacteria and viruses; how TB and HIV cause disease",
              "Non-specific defences: barriers, inflammation, lysozyme, interferon, phagocytosis",
              "Specific immunity: B and T cells, antibodies, clonal selection, memory cells",
              "Types of immunity (active/passive, natural/artificial) and vaccination",
              "Antibiotics, antibiotic resistance and hospital-acquired infections (core practical)",
              "The evolutionary race between pathogens and hosts"
            ]}
          ]},
          { code: "WBI15", title: "Unit 5: Respiration, Internal Environment, Coordination and Gene Technology", topics: [
            { id: "bio-t7", title: "Respiration, Muscles and the Internal Environment", points: [
              "Glycolysis, link reaction and Krebs cycle",
              "Oxidative phosphorylation and chemiosmosis",
              "Anaerobic respiration, lactate and oxygen debt; respirometer and RQ (core practical)",
              "Muscle structure and the sliding filament theory; fast vs slow twitch fibres",
              "Control of heart rate (SAN, AVN, Purkyne fibres) and reading ECGs",
              "Control of breathing; tidal volume and VO2 max (spirometer core practical)",
              "Homeostasis, negative feedback and thermoregulation",
              "Kidney: ultrafiltration, selective reabsorption, loop of Henle and ADH",
              "Exercise and health; performance-enhancing drugs and the ethics of their use"
            ]},
            { id: "bio-t8", title: "Coordination, Response and Gene Technology", points: [
              "Neurone structure; resting and action potentials; saltatory conduction",
              "Synapses and neurotransmitters; how drugs affect synapses",
              "Photoreceptors (rods, rhodopsin) and the pupil reflex",
              "Plant responses: phytochrome and auxins",
              "Brain structure and imaging (CT, MRI, fMRI); critical periods in development",
              "Habituation (core practical)",
              "Hormonal control and the role of transcription factors; epigenetics",
              "Imbalances in brain chemicals: Parkinson's disease and depression",
              "Gene technology: recombinant DNA, GM organisms, and their benefits, risks and ethics"
            ]}
          ]},
          { code: "WBI16", title: "Unit 6: Practical Skills in Biology II", topics: [
            { id: "bio-p2", title: "Practical skills (Units 4 and 5 core practicals)", points: [
              "Recall the method, variables and safety for every Unit 4 and 5 core practical",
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
              "Gas volumes: molar volume and the ideal gas equation"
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
              "Electronegativity and bond polarity",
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
              "Group 2 trends: reactivity, hydroxide and sulfate solubility, thermal stability",
              "Flame tests and thermal decomposition of Group 1 and 2 compounds",
              "Group 7 trends, displacement and disproportionation reactions",
              "Halide reactions with concentrated sulfuric acid; silver nitrate tests",
              "Iodine-thiosulfate titrations; tests for ions"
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
              "Recall the methods and observations for the Unit 1 and 2 practicals",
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
              "Gibbs free energy and reaction feasibility",
              "Lattice energy and Born-Haber cycles",
              "Polarisation and the ionic model; enthalpies of hydration and solution"
            ]},
            { id: "chem-equilibria", title: "Chemical Equilibria", points: [
              "Writing and calculating Kc and Kp",
              "How temperature changes K, and why concentration, pressure and catalysts do not"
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
              "Redox titrations (manganate(VII), iodine-thiosulfate)"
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
              "Amino acids, zwitterions and peptides"
            ]},
            { id: "chem-synthesis", title: "Organic Synthesis", points: [
              "Planning multi-step synthesis routes",
              "Grignard reagents for forming C-C bonds",
              "Practical techniques: reflux, distillation, recrystallisation, melting point"
            ]}
          ]},
          { code: "WCH16", title: "Unit 6: Practical Skills in Chemistry II", topics: [
            { id: "chem-p2", title: "Practical skills (Units 4 and 5)", points: [
              "Recall the methods and observations for the Unit 4 and 5 practicals",
              "Planning experiments and identifying hazards",
              "Processing data: graphs, gradients, uncertainties",
              "Evaluating results and identifying unknowns from tests and spectra"
            ]}
          ]}
        ]
      }
    }
  }
  // To add a board, put a comma above and add e.g.  "cambridge": { name: ..., subjects: {...} }
};

