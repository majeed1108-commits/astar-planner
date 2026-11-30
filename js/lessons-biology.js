/* -----------------------------------------------------------------------
   PART A2: LESSONS
   Teaching notes and practice questions, keyed by learning point id
   (topic id + "." + point number, the same ids the checklist uses).
   Each lesson has:
     notes     : the content, in exam-ready sentences
     terms     : key words to learn
     examiner  : phrases that tend to earn marks
     mistake   : a common way students lose marks
     questions : original exam-style questions, each with a mark scheme
   All questions are written for this app. They are not copied from Pearson papers.
   To teach another unit, add more entries here with that unit's point ids.
   ----------------------------------------------------------------------- */
const LESSONS = {

  /* ===================== Topic 1: Molecules, Transport and Health ===================== */

  "bio-t1.0": {
    title: "Water: a dipole and a solvent",
    notes: [
      "A water molecule is polar (a dipole). Oxygen is more electronegative than hydrogen, so it pulls the shared electrons towards itself. The oxygen gets a slight negative charge (δ−) and each hydrogen a slight positive charge (δ+).",
      "Hydrogen bonds form between the δ+ hydrogen of one water molecule and the δ− oxygen of another. They are weak individually but there are very many of them.",
      "Water is a good solvent: water molecules cluster around ions and other polar molecules (δ− oxygen faces positive ions, δ+ hydrogen faces negative ions), so they dissolve.",
      "Because substances dissolve, metabolic reactions can happen in solution, and molecules such as glucose, amino acids, ions and urea can be transported dissolved in blood plasma.",
      "Water has a high specific heat capacity because energy is needed to break the hydrogen bonds. Blood can carry heat around the body without large temperature changes.",
      "Hydrogen bonding also makes water cohesive, so it can move as a continuous column (for example in xylem)."
    ],
    terms: ["polar", "dipole", "δ+ / δ−", "hydrogen bond", "solvent", "specific heat capacity", "cohesion"],
    examiner: ["water is polar / a dipole", "hydrogen bonds form between water molecules", "ions / polar molecules dissolve in water", "transported in solution", "high specific heat capacity"],
    mistake: "Saying water molecules contain hydrogen bonds. The bonds inside a water molecule are covalent. Hydrogen bonds are between molecules.",
    questions: [
      { q: "Explain why water is a good transport medium in the blood.", marks: 3,
        ms: ["water is polar / a dipole", "so ions and polar molecules dissolve in it", "so substances (e.g. glucose, amino acids, ions) are carried in solution in plasma", "OR high specific heat capacity so it can carry heat without large temperature change"] },
      { q: "Draw or describe how a hydrogen bond forms between two water molecules.", marks: 2,
        ms: ["the δ+ hydrogen of one molecule", "is attracted to the δ− oxygen of another molecule"] }
    ]
  },

  "bio-t1.1": {
    title: "Carbohydrates: sugars, starch and glycogen",
    notes: [
      "Monosaccharides are single sugar units, e.g. glucose, fructose and galactose (all C6H12O6). Glucose exists as α-glucose and β-glucose, which differ in the position of the OH group on carbon 1.",
      "Two monosaccharides join by a condensation reaction, forming a glycosidic bond and releasing a molecule of water. Maltose = glucose + glucose. Sucrose = glucose + fructose. Lactose = glucose + galactose.",
      "Hydrolysis breaks a glycosidic bond by adding water.",
      "Starch is the energy store in plants. It is a mixture of amylose (α-1,4 glycosidic bonds, unbranched, coils into a compact helix) and amylopectin (α-1,4 and α-1,6 bonds, branched).",
      "Glycogen is the energy store in animals. It is like amylopectin but more highly branched, so it has many ends where enzymes can hydrolyse glucose off quickly.",
      "Starch and glycogen are good stores because they are compact (lots stored in a small space), insoluble (do not affect the water potential of the cell), and too large to leave the cell."
    ],
    terms: ["monosaccharide", "disaccharide", "polysaccharide", "condensation", "hydrolysis", "glycosidic bond", "amylose", "amylopectin", "glycogen"],
    examiner: ["condensation reaction, water released", "1,4 and 1,6 glycosidic bonds", "branched so many ends for rapid hydrolysis", "compact", "insoluble so no effect on water potential / osmosis"],
    mistake: "Saying glycogen is 'soluble so it can be transported'. It is insoluble, and that is the point: it stays in the cell and does not affect osmosis.",
    questions: [
      { q: "Name the type of reaction that forms a glycosidic bond, and the molecule released.", marks: 2,
        ms: ["condensation", "water"] },
      { q: "Explain how the structure of glycogen makes it suitable as an energy store in animals.", marks: 4,
        ms: ["highly branched", "so many ends for enzymes to hydrolyse glucose off rapidly", "compact, so a lot is stored in a small space", "insoluble, so does not affect water potential / osmosis", "large, so cannot leave the cell"] }
    ]
  },

  "bio-t1.2": {
    title: "Lipids: triglycerides",
    notes: [
      "A triglyceride is made of one glycerol molecule and three fatty acids.",
      "Each fatty acid joins to glycerol by a condensation reaction that forms an ester bond and releases water, so forming one triglyceride releases three water molecules.",
      "Saturated fatty acids have no C=C double bonds. Their chains are straight and pack closely, so saturated fats are usually solid at room temperature (e.g. animal fats).",
      "Unsaturated fatty acids have one (monounsaturated) or more (polyunsaturated) C=C double bonds. The double bonds put kinks in the chain, so they cannot pack closely and are usually liquid at room temperature (oils).",
      "Triglycerides store more energy per gram than carbohydrates, and are also used for insulation and protecting organs.",
      "Diets high in saturated fat are linked to higher blood LDL cholesterol and a higher risk of cardiovascular disease."
    ],
    terms: ["triglyceride", "glycerol", "fatty acid", "ester bond", "saturated", "unsaturated", "monounsaturated", "polyunsaturated"],
    examiner: ["one glycerol and three fatty acids", "ester bond", "condensation, three water molecules released", "C=C double bonds cause kinks", "cannot pack closely"],
    mistake: "Calling the bond in a triglyceride a glycosidic or peptide bond. It is an ester bond.",
    questions: [
      { q: "Compare the structure of a saturated and an unsaturated fatty acid, and explain how this affects the fat at room temperature.", marks: 3,
        ms: ["saturated has no C=C double bonds, unsaturated has one or more", "double bonds cause kinks in the chain", "so unsaturated chains cannot pack closely and are liquid at room temperature"] },
      { q: "State how many water molecules are released when one triglyceride is made, and name the bonds formed.", marks: 2,
        ms: ["three", "ester bonds"] }
    ]
  },

  "bio-t1.3": {
    title: "Why we need a circulatory system",
    notes: [
      "Small organisms have a large surface area to volume ratio and short diffusion distances, so diffusion alone supplies their cells.",
      "Larger organisms have a smaller surface area to volume ratio, longer diffusion distances and often a higher metabolic rate. Diffusion would be too slow, so they need a mass transport system that moves substances in bulk.",
      "In a single circulation (e.g. fish), blood passes through the heart once per circuit: heart, gills, body, heart. Blood pressure drops a lot after the gills, so flow to the body is slow.",
      "In a double circulation (mammals), blood passes through the heart twice per circuit: the pulmonary circuit (heart to lungs) and the systemic circuit (heart to body).",
      "Advantage of double circulation: blood returns to the heart after the lungs and is pumped again, so oxygenated blood reaches the tissues at high pressure and quickly. The lungs can receive blood at a lower pressure, which avoids damaging the delicate capillaries."
    ],
    terms: ["surface area to volume ratio", "diffusion distance", "mass transport", "single circulation", "double circulation", "pulmonary", "systemic"],
    examiner: ["small surface area to volume ratio", "diffusion too slow / distance too great", "blood passes through the heart twice", "blood re-pressurised after the lungs", "delivered to tissues at high pressure"],
    mistake: "Writing that a double circulation 'carries more oxygen'. The blood carries the same oxygen. The advantage is the higher pressure and faster delivery.",
    questions: [
      { q: "Explain why large multicellular organisms need a mass transport system.", marks: 3,
        ms: ["small surface area to volume ratio", "long diffusion distance to inner cells", "so diffusion would be too slow to meet the needs of cells / high metabolic rate"] },
      { q: "Explain the advantage of a double circulation in mammals.", marks: 3,
        ms: ["blood returns to the heart after the lungs", "and is pumped again / pressure raised", "so oxygenated blood is delivered to tissues at high pressure / quickly", "lower pressure in lungs avoids damage to capillaries"] }
    ]
  },

  "bio-t1.4": {
    title: "Arteries, veins and capillaries",
    notes: [
      "Arteries carry blood away from the heart at high pressure. They have a thick wall with lots of elastic fibres and smooth muscle, collagen for strength, and a relatively narrow lumen.",
      "The elastic fibres stretch when the ventricle pushes blood in, then recoil. This evens out the surges in pressure and keeps blood flowing smoothly. The smooth muscle can contract to narrow the artery and control blood flow.",
      "Veins carry blood back to the heart at low pressure. They have a thin wall with little muscle and elastic tissue, a wide lumen (less resistance), and valves that stop blood flowing backwards. Contracting skeletal muscles squeeze veins and help push blood along.",
      "Capillaries have a wall only one cell thick (endothelium), which gives a short diffusion distance. Their narrow lumen slows red blood cells and brings them close to the wall. There are huge numbers of them, giving a large surface area for exchange, and they are close to every cell."
    ],
    terms: ["lumen", "elastic fibres", "smooth muscle", "collagen", "endothelium", "valves"],
    examiner: ["elastic fibres stretch and recoil", "maintains / smooths pressure", "thick wall withstands high pressure", "valves prevent backflow", "wall one cell thick, short diffusion distance"],
    mistake: "Saying arteries 'pump' blood with their muscle. The heart pumps. Elastic recoil smooths the flow, and the muscle controls the lumen diameter.",
    questions: [
      { q: "Explain how the structure of an artery is related to its function.", marks: 4,
        ms: ["thick wall / collagen to withstand high pressure", "elastic fibres stretch when blood is pumped in", "and recoil to smooth the flow / maintain pressure", "smooth muscle contracts to narrow the lumen and control blood flow", "folded endothelium allows stretching"] },
      { q: "Give two ways capillaries are adapted for exchange of substances with tissues.", marks: 2,
        ms: ["wall one cell thick, short diffusion distance", "large number, large surface area", "narrow lumen so red blood cells slow and close to the wall", "close to cells"] }
    ]
  },

  "bio-t1.5": {
    title: "The heart and the cardiac cycle",
    notes: [
      "The heart has four chambers. The right side pumps deoxygenated blood to the lungs. The left side pumps oxygenated blood to the body. The septum keeps them apart.",
      "The left ventricle wall is thicker than the right because it must generate higher pressure to push blood all round the body.",
      "Atrioventricular (AV) valves sit between atria and ventricles. Semilunar valves sit at the bases of the aorta and pulmonary artery. Valves open and close because of pressure differences, never because of muscles pulling them.",
      "Atrial systole: atria contract, pressure in atria rises above ventricles, blood is pushed through the open AV valves into the ventricles.",
      "Ventricular systole: ventricles contract. When ventricle pressure rises above atrial pressure, the AV valves close (stopping backflow). When ventricle pressure rises above aorta pressure, the semilunar valves open and blood leaves.",
      "Diastole: heart muscle relaxes. Ventricle pressure falls below the aorta, so semilunar valves close. Blood fills the atria from the veins, and when atrial pressure exceeds ventricular pressure the AV valves open.",
      "On a pressure graph, wherever two pressure lines cross, a valve opens or closes.",
      "Cardiac output = stroke volume × heart rate."
    ],
    terms: ["atrium", "ventricle", "atrioventricular valve", "semilunar valve", "systole", "diastole", "stroke volume", "cardiac output"],
    examiner: ["pressure in ventricle higher than in atrium", "AV valve closes to prevent backflow", "pressure in ventricle higher than in aorta, semilunar valve opens", "thicker wall, more muscle, higher pressure"],
    mistake: "Forgetting units in cardiac output calculations, or mixing cm³ and dm³. Show working and units every time.",
    questions: [
      { q: "Explain why the atrioventricular valve closes at the start of ventricular systole.", marks: 2,
        ms: ["ventricle contracts, so pressure in the ventricle rises above pressure in the atrium", "valve closes to prevent backflow of blood into the atrium"] },
      { q: "A person has a stroke volume of 70 cm³ and a heart rate of 72 beats per minute. Calculate their cardiac output in dm³ per minute.", marks: 2,
        ms: ["70 × 72 = 5040 cm³ per minute", "= 5.04 dm³ per minute"] },
      { q: "Explain why the wall of the left ventricle is thicker than the wall of the right ventricle.", marks: 2,
        ms: ["more muscle to contract more strongly / generate higher pressure", "to pump blood around the whole body rather than just to the lungs"] }
    ]
  },

  "bio-t1.6": {
    title: "Blood clotting and atherosclerosis",
    notes: [
      "Clotting: damage to a blood vessel exposes collagen. Platelets stick to it and release thromboplastin.",
      "Thromboplastin (with calcium ions and vitamin K) catalyses the conversion of prothrombin into thrombin.",
      "Thrombin catalyses the conversion of soluble fibrinogen into insoluble fibrin. Fibrin forms a mesh of fibres that traps platelets and red blood cells, forming a clot.",
      "Atherosclerosis: the endothelium lining an artery is damaged, for example by high blood pressure or chemicals from smoking.",
      "An inflammatory response follows. White blood cells move into the artery wall, and cholesterol (from LDL) builds up there. Calcium salts and fibrous tissue also build up, forming a hard plaque called an atheroma.",
      "The atheroma narrows the lumen and makes the artery less elastic. This raises blood pressure, which causes more damage (positive feedback).",
      "If the atheroma breaks through the endothelium, a clot (thrombus) can form. If it blocks a coronary artery, heart muscle is starved of oxygen and dies: a heart attack (myocardial infarction). If it blocks an artery to the brain, it causes a stroke."
    ],
    terms: ["platelets", "thromboplastin", "prothrombin", "thrombin", "fibrinogen", "fibrin", "endothelium", "atheroma", "thrombosis", "myocardial infarction"],
    examiner: ["prothrombin to thrombin", "soluble fibrinogen to insoluble fibrin", "mesh traps red blood cells", "damage to endothelium", "white blood cells and LDL / cholesterol in the wall", "narrows lumen", "less oxygen to heart muscle"],
    mistake: "Mixing up the order. Learn it as a chain: thromboplastin → (prothrombin → thrombin) → (fibrinogen → fibrin).",
    questions: [
      { q: "Describe the process of blood clotting.", marks: 4,
        ms: ["platelets release thromboplastin", "thromboplastin converts prothrombin to thrombin", "thrombin converts soluble fibrinogen to insoluble fibrin", "fibrin forms a mesh that traps red blood cells / platelets", "calcium ions / vitamin K needed"] },
      { q: "Explain how atherosclerosis in a coronary artery can lead to a myocardial infarction.", marks: 4,
        ms: ["atheroma narrows the lumen", "atheroma may rupture and cause a blood clot", "blocks the coronary artery, reducing blood flow", "so less oxygen reaches heart muscle", "heart muscle cannot respire aerobically and dies"] }
    ]
  },

  "bio-t1.7": {
    title: "Risk factors and reading the evidence",
    notes: [
      "Risk is the probability that something harmful will happen. People often judge risk wrongly, overestimating rare dramatic risks and underestimating common ones.",
      "Risk factors for cardiovascular disease you cannot change: genetic inheritance, age (risk rises with age), and sex (men have a higher risk at younger ages).",
      "Risk factors you can change: high blood pressure, smoking, high blood (LDL) cholesterol, obesity, physical inactivity, a diet high in salt and saturated fat, and high alcohol intake.",
      "A correlation shows that two variables change together. It does not prove one causes the other. A causal link needs a plausible mechanism and evidence from controlled studies.",
      "Confounding variables can create a correlation. For example, people who drink lots of coffee may also smoke more.",
      "To judge a study, look at sample size, whether the sample is representative, whether other variables were controlled, whether results were repeated, who funded it, and whether it was peer reviewed."
    ],
    terms: ["risk", "risk factor", "correlation", "causation", "confounding variable", "sample size", "peer review"],
    examiner: ["correlation does not prove causation", "other factors may be involved (name one)", "large, representative sample", "control variables", "mechanism needed"],
    mistake: "Writing 'the study is unreliable' without saying why. Name the specific problem, such as small sample size or an uncontrolled variable.",
    questions: [
      { q: "A study found that people who ate more red meat had higher rates of CVD. Suggest why this does not show that red meat causes CVD.", marks: 3,
        ms: ["correlation does not prove causation", "other factors may be involved, e.g. smoking, exercise, alcohol, genetics", "these were not controlled / need a controlled study or a mechanism"] },
      { q: "Give two features of a study that would make its conclusions about CVD risk more valid.", marks: 2,
        ms: ["large sample size", "representative sample (age, sex, ethnicity)", "other risk factors controlled or matched", "long duration / repeated", "peer reviewed"] }
    ]
  },

  "bio-t1.8": {
    title: "Energy budgets, BMI and cholesterol",
    notes: [
      "Energy budget: if energy taken in (food) is greater than energy used (basal metabolic rate plus activity), the extra is stored as fat and mass increases. If intake is less, stores are used and mass falls.",
      "BMI = mass (kg) ÷ height² (m²). Roughly: below 18.5 underweight, 18.5 to 24.9 healthy, 25 to 29.9 overweight, 30 or more obese.",
      "Waist-to-hip ratio = waist circumference ÷ hip circumference. A high ratio means more fat around the abdomen, which is linked to a higher CVD risk.",
      "Cholesterol is carried in the blood as lipoproteins (lipid plus protein).",
      "LDL (low-density lipoprotein) has more lipid and less protein. It carries cholesterol to body cells. High LDL is linked to atheroma formation.",
      "HDL (high-density lipoprotein) has more protein. It carries cholesterol from body tissues to the liver for removal. High HDL is linked to lower CVD risk.",
      "Saturated fat tends to raise LDL. Unsaturated fat tends to lower LDL and may raise HDL."
    ],
    terms: ["energy budget", "basal metabolic rate", "BMI", "waist-to-hip ratio", "lipoprotein", "LDL", "HDL"],
    examiner: ["energy input greater than energy output", "excess stored as fat", "HDL transports cholesterol to the liver", "LDL deposits cholesterol in artery walls / atheroma"],
    mistake: "Calling HDL 'good cholesterol' as your whole answer. Examiners want what it does: carries cholesterol to the liver to be removed.",
    questions: [
      { q: "A student has a mass of 85 kg and a height of 1.75 m. Calculate their BMI and state which category it falls in.", marks: 2,
        ms: ["85 ÷ 1.75² = 27.8", "overweight"] },
      { q: "Explain why a high ratio of HDL to LDL in the blood reduces the risk of CVD.", marks: 3,
        ms: ["HDL carries cholesterol to the liver to be removed / broken down", "LDL carries cholesterol to cells and it can be deposited in artery walls", "so less atheroma forms / less atherosclerosis"] }
    ]
  },

  "bio-t1.9": {
    title: "Treating CVD: benefits and risks",
    notes: [
      "Antihypertensives lower blood pressure (types include diuretics, beta blockers, ACE inhibitors and calcium channel blockers). Benefit: less damage to artery walls, so less atheroma. Risks: low blood pressure causing dizziness and fainting, tiredness, and other side effects that differ by drug.",
      "Statins lower blood LDL cholesterol by inhibiting an enzyme the liver uses to make cholesterol. Benefit: less atheroma. Risks: muscle pain and weakness, digestive problems, and rarely liver damage. They should be combined with a healthy diet, not replace it.",
      "Anticoagulants (e.g. warfarin, heparin) reduce blood clotting. Benefit: fewer clots, so lower risk of heart attack and stroke. Risk: excessive bleeding, e.g. after injury.",
      "Platelet inhibitors (e.g. aspirin, clopidogrel) stop platelets sticking together. Benefit: fewer clots. Risks: bleeding, and stomach irritation or ulcers with aspirin.",
      "Evaluation questions want both benefits and risks, and a conclusion. Mention that side effects vary between people and that the drugs treat risk but do not cure CVD."
    ],
    terms: ["antihypertensive", "statin", "anticoagulant", "platelet inhibitor", "side effect"],
    examiner: ["lowers blood pressure / LDL", "reduces atheroma formation", "reduces clot formation", "risk of excessive bleeding", "side effects such as muscle pain", "judgement / conclusion"],
    mistake: "Listing only benefits in an 'evaluate' question. You need benefits, drawbacks and a judgement to reach full marks.",
    questions: [
      { q: "Evaluate the use of statins to reduce the risk of CVD.", marks: 4,
        ms: ["reduce blood LDL cholesterol", "so less atheroma / lower risk of heart attack", "side effects such as muscle pain / digestive problems / liver damage", "must be taken long-term / may make people neglect diet", "a judgement, e.g. benefits outweigh risks for people with high cholesterol"] },
      { q: "Explain why a person taking an anticoagulant would be advised to take care to avoid cuts.", marks: 2,
        ms: ["blood clots more slowly / less fibrin formed", "so cuts could cause excessive bleeding"] }
    ]
  },

  "bio-t1.10": {
    title: "Core practicals: vitamin C and Daphnia heart rate",
    notes: [
      "Vitamin C uses DCPIP, a blue dye that is decolourised by vitamin C.",
      "Method: put a fixed volume of DCPIP (e.g. 1 cm³) in a tube. Add a standard vitamin C solution of known concentration from a burette or pipette, swirling, until the blue just disappears. Record the volume. Repeat with the juice. Compare the volumes to find the juice's vitamin C concentration.",
      "Calculation: concentration in juice = (volume of standard needed ÷ volume of juice needed) × concentration of standard. Less juice needed means more vitamin C.",
      "Controls: same volume and concentration of DCPIP, same end point judged against a white background, repeats, same shaking.",
      "Daphnia (water fleas) are transparent, so you can see the heart beating under a microscope.",
      "Method: let each Daphnia acclimatise in the solution, then count heartbeats for a set time (e.g. 15 seconds, multiply by 4 for beats per minute). Use a range of caffeine concentrations and a control with distilled water. Repeat with several Daphnia.",
      "Control: temperature (Daphnia are ectotherms and the microscope lamp heats the water), size or age of Daphnia, volume of solution, time in solution.",
      "Ethics: Daphnia are invertebrates with a simpler nervous system and are thought less likely to feel pain. Handle carefully and return them to their habitat."
    ],
    terms: ["DCPIP", "standard solution", "end point", "ectotherm", "acclimatise", "control"],
    examiner: ["same volume / concentration of DCPIP", "until blue colour disappears", "compare with standard", "temperature controlled because heart rate affected by temperature", "acclimatisation time", "ethical: invertebrate"],
    mistake: "Thinking more juice needed means more vitamin C. It is the opposite: if you need more juice to decolourise the DCPIP, the juice has less vitamin C.",
    questions: [
      { q: "2.5 cm³ of a 1.0 mg cm⁻³ vitamin C solution decolourised 1 cm³ of DCPIP. 5.0 cm³ of orange juice decolourised 1 cm³ of the same DCPIP. Calculate the vitamin C concentration of the juice.", marks: 2,
        ms: ["2.5 mg of vitamin C decolourises 1 cm³ DCPIP, so 5.0 cm³ juice contains 2.5 mg", "2.5 ÷ 5.0 = 0.5 mg cm⁻³"] },
      { q: "Explain why temperature must be controlled when measuring the effect of caffeine on Daphnia heart rate.", marks: 2,
        ms: ["Daphnia are ectotherms / their heart rate changes with temperature", "the microscope lamp can heat the water, so temperature would be a confounding variable"] }
    ]
  },

  /* ===================== Topic 2: Membranes, Proteins, DNA and Gene Expression ===================== */

  "bio-t2.0": {
    title: "The fluid mosaic model and membrane permeability",
    notes: [
      "Membranes are a phospholipid bilayer. The hydrophilic phosphate heads face the watery inside and outside of the cell. The hydrophobic fatty acid tails face inwards.",
      "Proteins are scattered through the bilayer like tiles in a mosaic: channel proteins, carrier proteins, and glycoproteins (proteins with carbohydrate chains) used for cell recognition and as receptors. Glycolipids also act in recognition.",
      "It is fluid because phospholipids and many proteins can move sideways within the layer. Cholesterol sits between phospholipids and regulates fluidity.",
      "The model was developed from evidence over time (for example electron microscope images and freeze-fracture studies), replacing earlier models. This is an example of scientific ideas changing with new evidence.",
      "Higher temperature gives phospholipids more kinetic energy, so the membrane becomes more fluid and permeable. At high temperatures membrane proteins denature, leaving gaps, so permeability increases sharply.",
      "Solvents such as ethanol dissolve the lipids in the membrane, increasing permeability.",
      "Core practical: beetroot cells contain a red pigment. Cut equal-sized pieces, wash them, place them in water at different temperatures for a set time, then measure the colour of the water with a colorimeter. Higher absorbance means more pigment leaked, so the membrane was more permeable."
    ],
    terms: ["phospholipid bilayer", "hydrophilic", "hydrophobic", "channel protein", "carrier protein", "glycoprotein", "cholesterol", "colorimeter", "absorbance"],
    examiner: ["phospholipids gain kinetic energy / move more", "proteins denature, leaving gaps", "more pigment leaks out", "higher absorbance", "same surface area of beetroot", "wash to remove pigment from cut cells"],
    mistake: "Saying the membrane 'melts' or 'denatures'. Phospholipids do not denature. Proteins in the membrane denature.",
    questions: [
      { q: "Beetroot pieces were placed in water at temperatures from 20 °C to 70 °C. The absorbance of the water increased slowly up to 40 °C, then sharply. Explain these results.", marks: 4,
        ms: ["as temperature increases, phospholipids gain kinetic energy / membrane more fluid", "so more pigment leaks out, higher absorbance", "above about 40 °C membrane proteins denature", "leaving gaps so much more pigment leaks / sharp rise"] },
      { q: "Explain why the beetroot pieces should be washed before they are put in the water.", marks: 1,
        ms: ["to remove pigment released from cells damaged during cutting"] }
    ]
  },

  "bio-t2.1": {
    title: "Moving substances across membranes",
    notes: [
      "Diffusion: the net movement of particles from a region of higher concentration to a region of lower concentration. It is passive (no ATP). Small, non-polar molecules such as O2 and CO2 diffuse straight through the bilayer.",
      "Facilitated diffusion: passive movement down a concentration gradient through channel proteins or carrier proteins. Used for ions and polar molecules that cannot cross the hydrophobic core.",
      "Osmosis: the net movement of water molecules from a region of higher water potential (more dilute) to a region of lower water potential (more concentrated), across a partially permeable membrane.",
      "Active transport: movement against a concentration gradient using carrier proteins and energy from ATP (made in respiration). The carrier changes shape when ATP is hydrolysed.",
      "Endocytosis: the membrane surrounds material and pinches off to form a vesicle inside the cell. Exocytosis: a vesicle fuses with the membrane and releases its contents outside. Both need ATP and move large amounts or large molecules."
    ],
    terms: ["net movement", "concentration gradient", "passive", "channel protein", "carrier protein", "water potential", "partially permeable", "ATP", "vesicle"],
    examiner: ["net movement", "down / against a concentration gradient", "requires ATP / energy from respiration", "carrier protein changes shape", "from higher to lower water potential"],
    mistake: "Missing the word 'net', or describing osmosis using 'water concentration'. Use water potential.",
    questions: [
      { q: "Give two differences between facilitated diffusion and active transport.", marks: 2,
        ms: ["facilitated diffusion is passive / no ATP; active transport uses ATP", "facilitated diffusion goes down a concentration gradient; active transport can go against it", "facilitated diffusion can use channel proteins; active transport uses carrier proteins only"] },
      { q: "Define osmosis.", marks: 3,
        ms: ["net movement of water molecules", "from higher to lower water potential", "across a partially permeable membrane"] }
    ]
  },

  "bio-t2.2": {
    title: "Gas exchange surfaces and Fick's law",
    notes: [
      "Fick's law: rate of diffusion ∝ (surface area × difference in concentration) ÷ thickness of the exchange surface.",
      "So a good exchange surface has a large surface area, a steep concentration gradient and a thin surface (short diffusion distance).",
      "Lungs: millions of alveoli give a large surface area.",
      "The alveolar wall and the capillary wall are each one cell thick, made of flattened (squamous) cells, so the diffusion distance is short.",
      "Ventilation (breathing) keeps bringing in air high in oxygen, and blood flow keeps carrying oxygenated blood away. Together they maintain a steep concentration gradient.",
      "The alveoli are surrounded by a dense network of capillaries, and the moist lining lets gases dissolve before they diffuse."
    ],
    terms: ["Fick's law", "alveoli", "squamous epithelium", "diffusion distance", "concentration gradient", "ventilation"],
    examiner: ["large surface area", "thin / one cell thick, short diffusion distance", "ventilation and blood flow maintain a steep concentration gradient"],
    mistake: "Saying alveoli have 'thin cell walls'. Animal cells have no cell walls. Say the alveolar wall is one cell thick.",
    questions: [
      { q: "Explain how the structure of the lungs makes gas exchange efficient.", marks: 4,
        ms: ["many alveoli give a large surface area", "alveolar and capillary walls are one cell thick / squamous, short diffusion distance", "ventilation maintains a steep concentration gradient", "good blood supply / many capillaries remove oxygen and maintain the gradient"] },
      { q: "Using Fick's law, explain how emphysema (which breaks down alveolar walls) reduces the rate of gas exchange.", marks: 2,
        ms: ["alveolar walls break down so surface area decreases", "rate of diffusion is proportional to surface area, so less oxygen diffuses into the blood"] }
    ]
  },

  "bio-t2.3": {
    title: "Proteins: structure and shape",
    notes: [
      "An amino acid has a central carbon attached to an amine group (NH2), a carboxyl group (COOH), a hydrogen atom and a variable R group. There are 20 different R groups.",
      "Two amino acids join by a condensation reaction between the carboxyl group of one and the amine group of the other, forming a peptide bond and releasing water. Many amino acids form a polypeptide.",
      "Primary structure: the sequence of amino acids. Secondary structure: the chain coils into an α-helix or folds into a β-pleated sheet, held by hydrogen bonds.",
      "Tertiary structure: further folding into a specific 3D shape, held by hydrogen bonds, ionic bonds, disulfide bridges and hydrophobic interactions between R groups.",
      "Quaternary structure: two or more polypeptide chains joined together, e.g. haemoglobin has four chains, each with a haem group containing iron.",
      "Globular proteins (e.g. haemoglobin, enzymes) are compact and soluble because hydrophilic R groups face outwards. They have metabolic roles.",
      "Fibrous proteins (e.g. collagen) are long, insoluble chains with structural roles. Collagen is three polypeptide chains wound into a triple helix, with cross-links between chains, giving high tensile strength. Every third amino acid is glycine, which is small and allows tight winding."
    ],
    terms: ["amino acid", "R group", "peptide bond", "polypeptide", "primary / secondary / tertiary / quaternary structure", "disulfide bridge", "globular", "fibrous", "collagen"],
    examiner: ["sequence of amino acids", "peptide bond formed by condensation", "hydrogen bonds, ionic bonds, disulfide bridges", "specific 3D shape", "hydrophilic R groups on the outside, so soluble"],
    mistake: "Saying primary structure is 'the amino acids'. It is the sequence (order) of amino acids.",
    questions: [
      { q: "Explain how a change in the primary structure of an enzyme could stop it working.", marks: 3,
        ms: ["different R groups / sequence of amino acids changes", "so different bonds form and the tertiary structure / 3D shape changes", "active site changes shape and is no longer complementary to the substrate"] },
      { q: "Explain why haemoglobin is soluble in water but collagen is not.", marks: 2,
        ms: ["haemoglobin is globular with hydrophilic R groups on the outside", "collagen is fibrous, long chains with many hydrophobic R groups exposed / not folded with hydrophilic groups outside"] }
    ]
  },

  "bio-t2.4": {
    title: "Enzymes and reaction rates",
    notes: [
      "Enzymes are biological catalysts. They speed up reactions by lowering the activation energy, and are not used up.",
      "The active site has a specific shape that is complementary to its substrate. When they bind, an enzyme-substrate complex forms. In the induced-fit model the active site changes shape slightly as the substrate binds, putting strain on bonds.",
      "Intracellular enzymes work inside cells. Extracellular enzymes are secreted and work outside cells (e.g. digestive enzymes such as amylase).",
      "Increasing substrate concentration increases rate, because more collisions and more enzyme-substrate complexes form. Eventually all active sites are occupied, so the rate levels off. Enzyme concentration is then the limiting factor.",
      "If substrate is in excess, rate increases in proportion to enzyme concentration.",
      "Initial rate is measured at the start, before substrate is used up. On a graph of product against time, draw a tangent to the curve at time zero and calculate its gradient.",
      "Core practical: investigate how enzyme or substrate concentration affects initial rate (e.g. using a colorimeter or measuring gas produced). Control temperature (water bath), pH (buffer) and volumes."
    ],
    terms: ["activation energy", "active site", "complementary", "enzyme-substrate complex", "induced fit", "intracellular", "extracellular", "initial rate", "tangent", "limiting factor"],
    examiner: ["lowers activation energy", "active site complementary to substrate", "more enzyme-substrate complexes form", "all active sites occupied", "tangent at time zero"],
    mistake: "Writing that the substrate and active site are 'the same shape'. They are complementary.",
    questions: [
      { q: "Explain why the rate of an enzyme-controlled reaction stops increasing at high substrate concentrations.", marks: 2,
        ms: ["all active sites are occupied / enzyme is saturated", "so enzyme concentration becomes the limiting factor"] },
      { q: "Describe how you would find the initial rate of reaction from a graph of product formed against time.", marks: 2,
        ms: ["draw a tangent to the curve at time zero", "calculate the gradient (change in y ÷ change in x)"] }
    ]
  },

  "bio-t2.5": {
    title: "DNA, RNA and DNA replication",
    notes: [
      "A nucleotide is made of a pentose sugar, a phosphate group and a nitrogenous base. Nucleotides join by condensation to form phosphodiester bonds, making a sugar-phosphate backbone.",
      "DNA: deoxyribose sugar, bases A, T, C and G, two antiparallel strands in a double helix. Complementary base pairing: A with T (two hydrogen bonds) and C with G (three hydrogen bonds).",
      "RNA: ribose sugar, uracil (U) instead of thymine, usually a single strand, shorter than DNA.",
      "Semi-conservative replication: DNA helicase breaks the hydrogen bonds between bases, so the strands separate. Each strand acts as a template. Free nucleotides pair with complementary bases. DNA polymerase joins the nucleotides with phosphodiester bonds. Each new DNA molecule has one original strand and one new strand.",
      "Meselson and Stahl's evidence: bacteria were grown on heavy nitrogen (15N) so their DNA was heavy, then moved to light nitrogen (14N). After one generation all DNA was of intermediate density, which ruled out conservative replication. After two generations, half was intermediate and half light, which ruled out dispersive replication and supported semi-conservative replication."
    ],
    terms: ["nucleotide", "deoxyribose", "ribose", "phosphodiester bond", "complementary base pairing", "antiparallel", "DNA helicase", "DNA polymerase", "semi-conservative"],
    examiner: ["hydrogen bonds between bases broken by helicase", "both strands act as templates", "free nucleotides, complementary base pairing", "DNA polymerase forms phosphodiester bonds", "one old and one new strand"],
    mistake: "Saying DNA polymerase breaks hydrogen bonds or joins bases together by hydrogen bonds. Helicase breaks them. Polymerase joins nucleotides with phosphodiester bonds.",
    questions: [
      { q: "Describe the process of semi-conservative DNA replication.", marks: 4,
        ms: ["DNA helicase breaks hydrogen bonds between bases / strands separate", "both strands act as templates", "free nucleotides pair by complementary base pairing", "DNA polymerase joins nucleotides with phosphodiester bonds", "each new molecule has one original and one new strand"] },
      { q: "In Meselson and Stahl's experiment, explain why the results after one generation in 14N ruled out conservative replication.", marks: 2,
        ms: ["all DNA was of intermediate density / one band", "conservative replication would give one heavy and one light band"] }
    ]
  },

  "bio-t2.6": {
    title: "The genetic code, transcription and translation",
    notes: [
      "A gene is a sequence of bases on DNA that codes for the amino acid sequence of a polypeptide.",
      "The code is a triplet code: three bases (a codon on mRNA) code for one amino acid. It is non-overlapping (each base is read once), degenerate (most amino acids have more than one codon), and includes start and stop codons.",
      "Transcription happens in the nucleus. The DNA unwinds and hydrogen bonds between strands break. One strand is the template. Free RNA nucleotides pair with complementary bases (U pairs with A). RNA polymerase joins them to form mRNA, which leaves the nucleus through a nuclear pore.",
      "Translation happens at a ribosome in the cytoplasm. mRNA attaches to the ribosome. tRNA molecules, each carrying a specific amino acid, have an anticodon that is complementary to a codon on the mRNA.",
      "The ribosome holds two tRNAs at a time. A peptide bond forms between their amino acids. The ribosome moves along the mRNA one codon at a time until it reaches a stop codon, and the polypeptide is released."
    ],
    terms: ["gene", "codon", "anticodon", "triplet", "degenerate", "non-overlapping", "mRNA", "tRNA", "RNA polymerase", "ribosome"],
    examiner: ["RNA polymerase", "complementary base pairing, uracil pairs with adenine", "mRNA leaves through nuclear pore", "tRNA anticodon complementary to mRNA codon", "peptide bond between adjacent amino acids", "ribosome moves along mRNA"],
    mistake: "Writing that tRNA 'codes for' an amino acid or that the ribosome reads DNA. Ribosomes read mRNA; tRNA carries amino acids.",
    questions: [
      { q: "Describe the process of translation.", marks: 4,
        ms: ["mRNA attaches to a ribosome", "tRNA anticodon binds to complementary codon on mRNA", "each tRNA carries a specific amino acid", "peptide bonds form between adjacent amino acids", "ribosome moves along mRNA until a stop codon"] },
      { q: "Explain what is meant by the genetic code being degenerate, and why this can be an advantage.", marks: 2,
        ms: ["most amino acids are coded for by more than one triplet / codon", "so some base substitutions do not change the amino acid"] }
    ]
  },

  "bio-t2.7": {
    title: "Mutations and cystic fibrosis",
    notes: [
      "A gene mutation is a change in the base sequence of DNA. Point mutations include substitution (one base swapped), insertion (one added) and deletion (one removed).",
      "A substitution changes one codon. Because the code is degenerate, it may code for the same amino acid (no effect) or a different one.",
      "An insertion or deletion causes a frameshift: every codon after it is read differently, so many amino acids change.",
      "A change in the amino acid sequence (primary structure) can change the tertiary structure, so the protein may not work.",
      "Cystic fibrosis (CF) is caused by recessive alleles of the CFTR gene. The most common mutation deletes three bases, so one amino acid (phenylalanine) is missing from the CFTR protein.",
      "CFTR is a chloride ion channel. In CF it does not work, so chloride ions are not moved out of cells. Less water leaves the cells by osmosis, so the mucus outside is thick and sticky.",
      "Effects: in the lungs, cilia cannot clear the mucus, so there are more infections and less efficient gas exchange. In the pancreas, ducts are blocked so digestive enzymes do not reach the small intestine. In the reproductive system, sperm ducts can be blocked and cervical mucus is thicker."
    ],
    terms: ["mutation", "substitution", "insertion", "deletion", "frameshift", "CFTR", "chloride ion channel", "recessive allele"],
    examiner: ["change in base sequence", "change in amino acid sequence / primary structure", "different tertiary structure", "chloride ions not transported out of cells", "less water moves out by osmosis", "thick, sticky mucus"],
    mistake: "Saying CF 'makes the body produce more mucus'. The amount is not the main issue. The mucus is thicker because less water moves into it.",
    questions: [
      { q: "Explain why people with cystic fibrosis have thick, sticky mucus.", marks: 4,
        ms: ["CFTR protein is faulty / does not fold correctly", "chloride ions are not transported out of epithelial cells", "so the water potential outside the cell is not lowered / less water leaves by osmosis", "so mucus has less water and is thick and sticky"] },
      { q: "Explain why a deletion of one base usually has a greater effect than a substitution of one base.", marks: 2,
        ms: ["deletion causes a frameshift, changing all following codons / many amino acids", "substitution changes only one codon, which may still code for the same amino acid"] }
    ]
  },

  "bio-t2.8": {
    title: "Monohybrid inheritance",
    notes: [
      "A gene is a length of DNA coding for a polypeptide. Alleles are different versions of the same gene.",
      "Genotype is the alleles an organism has (e.g. Ff). Phenotype is its observable characteristics.",
      "Homozygous: two identical alleles (FF or ff). Heterozygous: two different alleles (Ff).",
      "A dominant allele is expressed whenever it is present. A recessive allele is only expressed when there is no dominant allele (homozygous recessive). A heterozygous person with a recessive disease allele is a carrier.",
      "Use a genetic diagram: parents' genotypes, gametes, a Punnett square, offspring genotypes, offspring phenotypes and ratios or probabilities.",
      "Pedigree diagrams: if two unaffected parents have an affected child, the condition must be recessive and both parents are carriers.",
      "Each fertilisation is independent. A 1 in 4 chance applies to every pregnancy, regardless of earlier children."
    ],
    terms: ["gene", "allele", "genotype", "phenotype", "dominant", "recessive", "homozygous", "heterozygous", "carrier", "Punnett square", "pedigree"],
    examiner: ["parental genotypes shown", "gametes shown", "offspring genotypes", "linked to phenotypes", "probability as 0.25 / 25% / 1 in 4"],
    mistake: "Skipping the gametes step in a genetic diagram. Examiners often give a mark for showing gametes clearly.",
    questions: [
      { q: "Two parents are both carriers of cystic fibrosis. Use a genetic diagram to find the probability that their child will have cystic fibrosis.", marks: 3,
        ms: ["parents Ff × Ff with gametes F, f and F, f", "offspring FF, Ff, Ff, ff", "probability of CF (ff) = 0.25 / 25% / 1 in 4"] },
      { q: "Their first child has cystic fibrosis. State the probability that their second child will also have it, and explain why.", marks: 2,
        ms: ["0.25 / 1 in 4", "each fertilisation is independent / random"] }
    ]
  },

  "bio-t2.9": {
    title: "Genetic screening and the ethics",
    notes: [
      "Amniocentesis: at about 15 to 20 weeks of pregnancy, a needle is put through the abdomen to take amniotic fluid containing fetal cells. The cells are tested. There is a small risk of miscarriage (around 1%).",
      "Chorionic villus sampling (CVS): at about 10 to 13 weeks, cells are taken from the chorionic villi of the placenta, through the abdomen or cervix. Results come earlier, but the miscarriage risk is slightly higher.",
      "Pre-implantation genetic diagnosis (PGD): embryos made by IVF are tested before being implanted, by removing one cell. Only embryos without the disease allele are implanted. This avoids the question of terminating a pregnancy, but IVF is expensive and has a low success rate.",
      "Benefits of screening: parents can make informed choices and prepare, and conditions may be managed early.",
      "Ethical issues: risk of miscarriage, false positive or false negative results, decisions about termination, the fear of 'designer babies', possible discrimination against people with disabilities, who decides which conditions are tested, and cost.",
      "In 'discuss' or 'evaluate' questions, give points on both sides. Ethical frameworks can help: rights (the right to choose), and weighing outcomes (the greatest good)."
    ],
    terms: ["amniocentesis", "chorionic villus sampling", "pre-implantation genetic diagnosis", "IVF", "false positive", "false negative", "termination"],
    examiner: ["CVS earlier but higher miscarriage risk", "fetal cells tested", "only healthy embryos implanted", "informed choice", "risk of miscarriage", "designer babies / discrimination"],
    mistake: "Writing a one-sided ethics answer. Balance benefits and concerns, then give a judgement if asked to evaluate.",
    questions: [
      { q: "Compare amniocentesis and chorionic villus sampling.", marks: 3,
        ms: ["both remove fetal cells to test DNA / both carry a risk of miscarriage", "CVS can be done earlier (10–13 weeks vs 15–20 weeks)", "CVS has a slightly higher risk of miscarriage", "CVS samples placenta, amniocentesis samples amniotic fluid"] },
      { q: "Discuss the ethical issues raised by using PGD to select embryos without the cystic fibrosis allele.", marks: 4,
        ms: ["benefit: child will not have CF / reduces suffering", "benefit: avoids termination later in pregnancy", "concern: unused embryos are destroyed", "concern: could lead to selecting for non-medical traits / designer babies", "concern: may suggest people with CF are less valued / discrimination", "IVF is costly / not available to all"] }
    ]
  }
};

/* LESSONS: bio-u2 */
Object.assign(LESSONS, {
  /* ===================== Biology Unit 2, Topic 3: Cell Structure, Reproduction and Development ===================== */
  "bio-t3.0": {
    title: "Eukaryotic and prokaryotic cells",
    notes: [
      "Eukaryotic cells (animals, plants, fungi) have a nucleus and membrane-bound organelles.",
      "Nucleus: contains DNA as chromatin; nucleolus makes ribosomes; nuclear envelope has pores for mRNA to leave.",
      "Mitochondria: site of aerobic respiration, make ATP. Double membrane, inner membrane folded into cristae.",
      "Rough endoplasmic reticulum (RER): ribosomes on its surface make proteins, which are transported inside it. Smooth ER: makes and processes lipids.",
      "Golgi apparatus: modifies and packages proteins (e.g. adds carbohydrate) into vesicles. Lysosomes: vesicles of digestive enzymes. Centrioles: form the spindle in animal cell division.",
      "Ribosomes: 80S in eukaryotes (cytoplasm and RER), site of protein synthesis.",
      "Prokaryotic cells (bacteria) have no nucleus. They have a circular DNA molecule free in the cytoplasm, plasmids, 70S ribosomes, a cell wall (peptidoglycan), and may have a capsule, flagella and pili. They have no membrane-bound organelles."
    ],
    terms: ["eukaryotic", "prokaryotic", "nucleolus", "cristae", "RER", "SER", "Golgi apparatus", "lysosome", "centriole", "70S / 80S ribosomes", "plasmid"],
    examiner: ["no nucleus, DNA free in cytoplasm", "circular DNA / plasmids", "70S ribosomes (smaller)", "no membrane-bound organelles", "cell wall of peptidoglycan"],
    mistake: "Saying prokaryotes have no DNA or no ribosomes. They have both: circular DNA and smaller 70S ribosomes.",
    questions: [
      { q: "Give three differences between a prokaryotic cell and an animal cell.", marks: 3,
        ms: ["prokaryote has no nucleus / DNA free in cytoplasm", "circular DNA / plasmids present", "70S ribosomes instead of 80S", "no membrane-bound organelles such as mitochondria", "cell wall present (peptidoglycan)", "may have capsule / flagellum / pili"] },
      { q: "Cells that secrete a lot of enzyme contain many mitochondria and a large amount of RER. Explain why.", marks: 3,
        ms: ["RER has ribosomes that make proteins / enzymes", "and transports them to the Golgi", "mitochondria provide ATP for protein synthesis / for exocytosis / secretion"] }
    ]
  },
  "bio-t3.1": {
    title: "How cells make and secrete proteins",
    notes: [
      "The gene is transcribed into mRNA in the nucleus, and mRNA leaves through a nuclear pore.",
      "Ribosomes on the rough ER translate the mRNA. The polypeptide moves into the RER, where it folds.",
      "Vesicles pinch off the RER and carry the protein to the Golgi apparatus.",
      "The Golgi modifies the protein (for example adds carbohydrate to make a glycoprotein) and packages it into secretory vesicles.",
      "Vesicles move to the cell surface membrane, fuse with it and release the protein by exocytosis. This needs ATP from mitochondria."
    ],
    terms: ["RER", "Golgi apparatus", "vesicle", "glycoprotein", "exocytosis", "secretion"],
    examiner: ["synthesised on ribosomes on RER", "transported in vesicles to Golgi", "modified / packaged by Golgi", "vesicle fuses with cell surface membrane", "exocytosis"],
    mistake: "Missing out the vesicle steps. Proteins do not float from the RER to the Golgi; vesicles carry them.",
    questions: [
      { q: "Describe the route taken by an extracellular enzyme from its synthesis to its release from a cell.", marks: 4,
        ms: ["made on ribosomes on the RER", "transported through RER and in vesicles to the Golgi", "modified / packaged in the Golgi", "secretory vesicles move to and fuse with the cell surface membrane", "released by exocytosis"] }
    ]
  },
  "bio-t3.2": {
    title: "Microscopes, magnification and resolution",
    notes: [
      "Magnification = image size ÷ actual size. Rearrange as needed, and convert to the same units first (1 mm = 1000 µm; 1 µm = 1000 nm).",
      "Resolution is the ability to distinguish two points close together as separate. Magnification without resolution just gives a bigger blurry image.",
      "Light microscopes have resolution of about 200 nm, so they can show the nucleus but not detailed organelle structure. They can view living cells in colour.",
      "Transmission electron microscopes (TEM) use electrons, which have a much shorter wavelength, giving much higher resolution (about 0.1–1 nm). They show ultrastructure, but samples must be dead and in a vacuum, and images are black and white.",
      "Scanning electron microscopes (SEM) give 3D images of surfaces at lower resolution than TEM.",
      "To measure with a light microscope, calibrate an eyepiece graticule against a stage micrometer at each magnification."
    ],
    terms: ["magnification", "resolution", "TEM", "SEM", "eyepiece graticule", "stage micrometer", "ultrastructure"],
    examiner: ["electrons have a shorter wavelength", "higher resolution", "convert to the same units", "calibrate graticule with stage micrometer"],
    mistake: "Writing 'electron microscopes have higher magnification' when the question asks why they show more detail. The answer is resolution.",
    questions: [
      { q: "A mitochondrion is 2 µm long. In a photograph it is 40 mm long. Calculate the magnification.", marks: 2,
        ms: ["40 mm = 40 000 µm", "40 000 ÷ 2 = × 20 000"] },
      { q: "Explain why ribosomes can be seen with an electron microscope but not with a light microscope.", marks: 2,
        ms: ["electron microscope has higher resolution", "because electrons have a shorter wavelength than light / ribosomes smaller than resolution limit of light microscope"] }
    ]
  },
  "bio-t3.3": {
    title: "The cell cycle and mitosis",
    notes: [
      "The cell cycle: interphase (G1 growth and protein synthesis; S, DNA replication; G2, more growth and checking), then mitosis, then cytokinesis.",
      "Prophase: chromosomes condense and become visible as two sister chromatids joined at a centromere; nuclear envelope breaks down; spindle forms.",
      "Metaphase: chromosomes line up on the equator, attached to spindle fibres by their centromeres.",
      "Anaphase: centromeres divide and spindle fibres shorten, pulling sister chromatids to opposite poles.",
      "Telophase: chromatids reach the poles, nuclear envelopes reform, chromosomes uncoil. Cytokinesis then divides the cytoplasm.",
      "Mitosis produces two genetically identical diploid cells, used for growth, repair and asexual reproduction.",
      "Core practical: root tip squash. Cut a root tip (where cells divide), soften in hydrochloric acid, stain DNA (e.g. toluidine blue or acetic orcein), squash to make a single layer of cells. Mitotic index = number of cells in mitosis ÷ total number of cells."
    ],
    terms: ["interphase", "S phase", "sister chromatids", "centromere", "spindle", "prophase", "metaphase", "anaphase", "telophase", "cytokinesis", "mitotic index"],
    examiner: ["DNA replicates in interphase / S phase", "chromosomes line up on the equator", "centromeres divide, chromatids pulled to opposite poles", "genetically identical", "acid breaks down / softens tissue", "squash to get a single layer of cells"],
    mistake: "Saying chromosomes are pulled apart in anaphase. It is the sister chromatids that separate.",
    questions: [
      { q: "In a root tip squash, 24 of 300 cells were in mitosis. Calculate the mitotic index.", marks: 1, ms: ["24 ÷ 300 = 0.08 (8%)"] },
      { q: "Explain why the root tip is placed in hydrochloric acid and then squashed.", marks: 2,
        ms: ["acid breaks down the material holding cells together / softens tissue", "squashing spreads cells into a single layer so light passes through / cells can be seen separately"] },
      { q: "Describe what happens to chromosomes during metaphase and anaphase.", marks: 3,
        ms: ["metaphase: chromosomes line up on the equator", "attached to spindle by centromere", "anaphase: centromeres divide and chromatids are pulled to opposite poles"] }
    ]
  },
  "bio-t3.4": {
    title: "Meiosis and variation",
    notes: [
      "Meiosis makes four haploid gametes from one diploid cell, by two divisions. The cells are genetically different from each other and from the parent.",
      "Meiosis I separates homologous chromosomes; meiosis II separates sister chromatids.",
      "Crossing over: in prophase I, homologous chromosomes pair up and non-sister chromatids exchange sections at chiasmata, creating new combinations of alleles.",
      "Independent assortment: in metaphase I, each homologous pair lines up independently of the others, so many combinations of maternal and paternal chromosomes go into gametes.",
      "Random fertilisation of gametes adds further variation.",
      "Halving the chromosome number means fertilisation restores the diploid number."
    ],
    terms: ["haploid", "diploid", "homologous chromosomes", "crossing over", "chiasmata", "independent assortment", "gamete"],
    examiner: ["homologous chromosomes pair", "non-sister chromatids exchange alleles", "new combinations of alleles", "pairs arranged randomly / independently", "haploid gametes, fertilisation restores diploid"],
    mistake: "Calling crossing over a mutation. It reshuffles existing alleles; no new alleles are made.",
    questions: [
      { q: "Explain how meiosis produces genetically different gametes.", marks: 4,
        ms: ["crossing over between non-sister chromatids of homologous chromosomes", "exchanges alleles / new combinations of alleles", "independent assortment of homologous pairs in metaphase I", "different combinations of maternal and paternal chromosomes in gametes"] },
      { q: "Explain why gametes must be haploid.", marks: 2,
        ms: ["fertilisation fuses two gametes", "so the diploid number is restored / chromosome number stays constant each generation"] }
    ]
  },
  "bio-t3.5": {
    title: "Gametes and fertilisation",
    notes: [
      "Sperm: haploid nucleus, acrosome containing digestive enzymes, many mitochondria in the midpiece for ATP, flagellum for swimming.",
      "Egg (ovum): haploid nucleus, large cytoplasm with nutrients, surrounded by the zona pellucida (a glycoprotein layer) and follicle cells.",
      "Mammal fertilisation: the acrosome reaction releases enzymes that digest the zona pellucida. The sperm membrane fuses with the egg membrane.",
      "The cortical reaction: cortical granules release enzymes that harden the zona pellucida, stopping more sperm entering (preventing polyspermy). The sperm nucleus fuses with the egg nucleus.",
      "Flowering plants: a pollen grain lands on the stigma and grows a pollen tube down the style, controlled by the tube nucleus and digesting its way with enzymes. Two male nuclei travel down.",
      "Double fertilisation: one male nucleus fuses with the egg nucleus to make the diploid zygote; the other fuses with two polar nuclei to make the triploid endosperm (food store)."
    ],
    terms: ["acrosome", "zona pellucida", "acrosome reaction", "cortical reaction", "polyspermy", "pollen tube", "double fertilisation", "endosperm"],
    examiner: ["acrosome releases enzymes / digests zona pellucida", "cortical granules", "zona pellucida hardens", "prevents entry of more sperm", "one nucleus fuses with egg, one with polar nuclei"],
    mistake: "Thinking the pollen tube grows by itself without enzymes, or forgetting the second male nucleus forms the endosperm.",
    questions: [
      { q: "Describe the events in mammalian fertilisation, from the sperm reaching the egg to fusion of nuclei.", marks: 4,
        ms: ["acrosome reaction releases digestive enzymes", "enzymes digest the zona pellucida", "sperm and egg membranes fuse", "cortical reaction: cortical granules release contents / zona pellucida hardens", "prevents polyspermy", "nuclei fuse to form a diploid zygote"] },
      { q: "Explain what is meant by double fertilisation in flowering plants.", marks: 2,
        ms: ["one male nucleus fuses with the egg nucleus to form the zygote", "the other fuses with two polar nuclei to form the endosperm"] }
    ]
  },
  "bio-t3.6": {
    title: "Linkage and sex linkage",
    notes: [
      "Genes on the same chromosome are linked. They tend to be inherited together unless crossing over separates them, so expected ratios are changed.",
      "Sex is determined by sex chromosomes: XX female, XY male. The Y chromosome is small and carries few genes.",
      "Sex-linked genes are on the X chromosome with no matching allele on the Y. Write genotypes as X^H X^h, X^h Y and so on.",
      "Males have only one X, so a single recessive X-linked allele is expressed. This is why conditions like haemophilia and red-green colour blindness are more common in males.",
      "A carrier female (X^H X^h) has a 50% chance of passing the recessive allele to each child. Fathers pass their X to all daughters and never to sons."
    ],
    terms: ["linkage", "sex chromosomes", "sex linkage", "X-linked", "carrier", "haemophilia"],
    examiner: ["gene on X chromosome", "no corresponding allele on Y", "males have only one X so recessive allele expressed", "genotypes written with X and Y"],
    mistake: "Writing sex-linked genotypes like Hh. You must show the X and Y, e.g. X^H Y.",
    questions: [
      { q: "A carrier woman (X^H X^h) and an unaffected man (X^H Y) have a child. What is the probability that the child is a son with haemophilia?", marks: 3,
        ms: ["gametes X^H, X^h and X^H, Y", "offspring X^H X^H, X^H X^h, X^H Y, X^h Y", "probability = 0.25 / 1 in 4"] },
      { q: "Explain why haemophilia is more common in males than females.", marks: 2,
        ms: ["gene is on the X chromosome; males have only one X / no allele on Y", "so one recessive allele is expressed; females need two recessive alleles"] }
    ]
  },
  "bio-t3.7": {
    title: "Stem cells",
    notes: [
      "Stem cells are undifferentiated cells that can divide and differentiate into specialised cells.",
      "Totipotent cells (e.g. the first few cells of an embryo) can become any cell type, including placenta. Pluripotent cells (e.g. embryonic stem cells from a blastocyst) can become almost any body cell. Multipotent adult stem cells can form a limited range.",
      "Induced pluripotent stem cells (iPS cells) are made by reprogramming adult cells with transcription factors.",
      "Uses: replacing damaged tissue (e.g. in Parkinson's disease, spinal injuries, type 1 diabetes), research, and testing drugs.",
      "Ethical issues: obtaining embryonic stem cells destroys an embryo, which some people believe has a right to life. Other concerns: risk of rejection, risk of tumours, consent. Society decides through regulatory bodies, which consider scientific and ethical opinion."
    ],
    terms: ["stem cell", "totipotent", "pluripotent", "multipotent", "blastocyst", "induced pluripotent stem cell", "differentiation"],
    examiner: ["undifferentiated", "can divide and differentiate into many / all cell types", "embryo destroyed", "regulatory authorities / licences", "risk of rejection / tumours"],
    mistake: "Confusing totipotent and pluripotent. Totipotent cells can also make placenta and extra-embryonic tissue.",
    questions: [
      { q: "Explain the difference between totipotent and pluripotent stem cells.", marks: 2,
        ms: ["totipotent cells can differentiate into any cell type including placenta / a whole organism", "pluripotent cells can differentiate into most body cells but not placenta / extra-embryonic cells"] },
      { q: "Discuss the arguments for and against using embryonic stem cells in medicine.", marks: 4,
        ms: ["for: can treat diseases with no current cure / replace damaged tissue", "for: pluripotent so can form many cell types", "for: embryos used may be spare IVF embryos that would be destroyed", "against: embryo destroyed / embryo may have a right to life", "against: risk of rejection / tumours", "alternatives such as adult or iPS cells exist"] }
    ]
  },
  "bio-t3.8": {
    title: "Differentiation and gene expression",
    notes: [
      "All cells in an organism contain the same genes, but different cells express (switch on) different genes. This is differential gene expression.",
      "Transcription factors are proteins that bind to DNA near a gene (at the promoter) and switch transcription on or off.",
      "When a gene is switched on, its mRNA is made and translated, so the protein is produced. The proteins a cell makes determine its structure and function.",
      "Cells become specialised and form tissues (similar cells working together), organs (several tissues) and organ systems.",
      "Epigenetic changes, such as DNA methylation and histone modification, can make genes harder or easier to transcribe without changing the base sequence."
    ],
    terms: ["differential gene expression", "transcription factor", "promoter", "tissue", "organ", "epigenetics", "methylation"],
    examiner: ["some genes switched on / off", "transcription factors bind to DNA / promoter", "mRNA transcribed and translated", "proteins produced determine cell structure / function"],
    mistake: "Saying specialised cells 'lose' the genes they do not need. They keep all genes; the genes are just not expressed.",
    questions: [
      { q: "Explain how a stem cell becomes a specialised cell.", marks: 4,
        ms: ["some genes switched on and others off", "transcription factors bind to DNA", "only active genes are transcribed to mRNA", "mRNA translated into specific proteins", "proteins change cell structure / function, so the cell is specialised"] }
    ]
  },
  "bio-t3.9": {
    title: "Genes, environment and continuous variation",
    notes: [
      "Phenotype is the result of the genotype interacting with the environment.",
      "Discontinuous variation: distinct categories (e.g. blood group), usually controlled by one or two genes with little environmental effect.",
      "Continuous variation: a range of values (e.g. height, skin colour), usually polygenic (many genes) and affected by the environment. It gives a normal distribution.",
      "Examples of environmental effects: diet affects height; light affects plant growth (chlorosis when grown in the dark or without magnesium); temperature affects fur colour in Himalayan rabbits.",
      "Twin studies help separate genetic and environmental effects: identical twins reared apart share genes but not environment."
    ],
    terms: ["phenotype", "genotype", "polygenic", "continuous variation", "discontinuous variation", "normal distribution", "twin studies"],
    examiner: ["many genes / polygenic", "environment also affects phenotype", "range of values / normal distribution", "identical twins have the same genotype"],
    mistake: "Claiming a characteristic is 'only genetic' or 'only environmental' when the data shows both contribute.",
    questions: [
      { q: "Height in humans shows continuous variation. Explain why.", marks: 3,
        ms: ["controlled by many genes / polygenic", "each with small additive effects", "also affected by environment, e.g. diet", "so gives a range of values / no distinct categories"] },
      { q: "Explain why studies of identical twins raised apart are useful.", marks: 2,
        ms: ["identical twins have the same genotype", "so differences between them must be due to the environment"] }
    ]
  },

  /* ===================== Biology Unit 2, Topic 4: Plant Structure and Function, Biodiversity and Conservation ===================== */
  "bio-t4.0": {
    title: "Plant cell structure",
    notes: [
      "Plant cells have everything animal cells have (except centrioles in most), plus extra structures.",
      "Cell wall: cellulose microfibrils in a matrix; gives strength and stops the cell bursting. The middle lamella (pectins) glues neighbouring cells together.",
      "Plasmodesmata: channels through cell walls linking the cytoplasm of neighbouring cells. Pits: thin areas of the wall where water can move between cells.",
      "Chloroplasts: site of photosynthesis, with thylakoids stacked into grana and fluid stroma.",
      "Amyloplasts: store starch grains (e.g. in potato cells).",
      "Large permanent vacuole surrounded by the tonoplast: contains cell sap, keeps the cell turgid."
    ],
    terms: ["cell wall", "middle lamella", "plasmodesmata", "pits", "chloroplast", "amyloplast", "tonoplast", "vacuole"],
    examiner: ["cellulose cell wall provides strength", "plasmodesmata allow transport between cells", "amyloplasts store starch", "tonoplast surrounds the vacuole"],
    mistake: "Writing that plasmodesmata are gaps in the membrane. They are channels through the cell wall, lined by membrane, joining cytoplasm.",
    questions: [
      { q: "Name three structures found in plant cells but not animal cells, and give the function of each.", marks: 3,
        ms: ["cell wall: strength / support / prevents bursting", "chloroplast: photosynthesis", "large permanent vacuole: stores sap / keeps cell turgid", "amyloplast: stores starch", "plasmodesmata: link cytoplasm of adjacent cells"] }
    ]
  },
  "bio-t4.1": {
    title: "Starch vs cellulose",
    notes: [
      "Starch is made of α-glucose. Amylose has 1,4 bonds and coils into a helix; amylopectin also has 1,6 branches. It is a compact, insoluble energy store.",
      "Cellulose is made of β-glucose joined by 1,4 glycosidic bonds. Alternate glucose units are flipped, so the chain is straight, not coiled.",
      "Hydrogen bonds form between parallel cellulose chains, making microfibrils. Many microfibrils form fibres with very high tensile strength.",
      "The microfibrils are laid down in layers at different angles in the cell wall, adding strength in many directions."
    ],
    terms: ["α-glucose", "β-glucose", "cellulose", "microfibril", "hydrogen bonds", "tensile strength"],
    examiner: ["β-glucose", "alternate molecules inverted / flipped", "straight unbranched chains", "hydrogen bonds between chains", "microfibrils give strength"],
    mistake: "Saying cellulose is branched or coiled. It is straight and unbranched, which is what lets chains lie side by side.",
    questions: [
      { q: "Compare the structure of cellulose and amylose.", marks: 3,
        ms: ["cellulose made of β-glucose, amylose of α-glucose", "both have 1,4 glycosidic bonds", "cellulose chains straight, amylose coiled / helical", "cellulose chains joined by hydrogen bonds into microfibrils"] },
      { q: "Explain how the structure of cellulose gives cell walls their strength.", marks: 3,
        ms: ["long straight chains", "hydrogen bonds between parallel chains", "form microfibrils / fibres", "microfibrils in layers at different angles"] }
    ]
  },
  "bio-t4.2": {
    title: "Xylem, phloem and sclerenchyma",
    notes: [
      "Xylem vessels transport water and mineral ions from roots upwards. They are dead, hollow tubes with no end walls, so water flows continuously. Their walls are thickened with lignin, which gives strength and waterproofing. Pits let water move sideways.",
      "Phloem transports sucrose and amino acids (assimilates) in both directions. Sieve tube elements are living, with little cytoplasm, no nucleus, and sieve plates between cells. Companion cells beside them provide ATP and keep them alive.",
      "Sclerenchyma fibres are dead cells with very thick lignified walls. They support the plant.",
      "Core practical: identify these tissues in a stem section. Cut thin sections, stain with toluidine blue (lignin stains blue-green) and view under a light microscope. In a dicot stem, vascular bundles are arranged in a ring, with xylem on the inside and phloem on the outside, and sclerenchyma outside the phloem."
    ],
    terms: ["xylem", "phloem", "lignin", "sieve tube element", "sieve plate", "companion cell", "sclerenchyma", "vascular bundle"],
    examiner: ["dead, hollow, no end walls", "lignin for strength / support / waterproof", "pits allow lateral movement", "companion cells provide ATP", "sieve plates"],
    mistake: "Saying xylem carries sugar or phloem carries water. Xylem: water and minerals up. Phloem: sugars and amino acids, both directions.",
    questions: [
      { q: "Explain how xylem vessels are adapted to transport water.", marks: 3,
        ms: ["no end walls / hollow so continuous column of water", "lignin strengthens walls so they do not collapse", "lignin waterproofs", "pits allow water to move sideways between vessels", "dead so no cytoplasm to obstruct flow"] },
      { q: "Describe how you would prepare and stain a section of a plant stem to identify the xylem.", marks: 3,
        ms: ["cut a very thin cross section with a sharp blade", "stain with toluidine blue / suitable stain", "lignified xylem stains blue-green / view under a light microscope"] }
    ]
  },
  "bio-t4.3": {
    title: "Core practical: tensile strength of plant fibres",
    notes: [
      "Tensile strength is the maximum force (or mass) a fibre can hold before it breaks.",
      "Extract fibres by soaking stems (retting) so soft tissue rots away, leaving sclerenchyma and xylem fibres.",
      "Method: clamp one end of a fibre and hang masses from the other, adding equal masses one at a time until it snaps. Record the mass at which it breaks.",
      "Control: length of fibre, diameter or cross-sectional area, how the fibre is attached, plant species and age. Repeat with several fibres to get a mean.",
      "Safety: stand clear and use a tray of sand or soft landing under the masses.",
      "Plant fibres are useful as sustainable materials (ropes, fabrics), are renewable and biodegradable."
    ],
    terms: ["tensile strength", "retting", "sclerenchyma fibres", "cross-sectional area"],
    examiner: ["add masses until fibre breaks", "same length of fibre", "repeat and calculate a mean", "safety: tray / soft landing for masses"],
    mistake: "Forgetting to control the fibre's thickness. Thicker fibres hold more mass regardless of species.",
    questions: [
      { q: "Describe how to compare the tensile strength of fibres from two plant species.", marks: 4,
        ms: ["extract fibres, e.g. by soaking / retting", "fix one end, hang masses on the other", "add masses one at a time until the fibre breaks", "same length / thickness of fibre", "repeat for several fibres and calculate a mean"] }
    ]
  },
  "bio-t4.4": {
    title: "Mineral ions and plant growth",
    notes: [
      "Nitrate ions: needed to make amino acids, proteins and nucleic acids (DNA, ATP). Deficiency: stunted growth and yellow older leaves.",
      "Magnesium ions: needed to make chlorophyll. Deficiency: chlorosis (yellowing between leaf veins).",
      "Calcium ions: needed to make calcium pectate in the middle lamella, holding cells together. Deficiency: poor growth, damaged growing points.",
      "Plants also need water for photosynthesis, turgor and transport.",
      "Core practical: grow seedlings in solutions each lacking one mineral, plus a complete control. Measure height, mass or leaf colour over time. Keep light, temperature and volume of solution the same. Cover containers to stop algae."
    ],
    terms: ["nitrate", "magnesium", "calcium", "chlorophyll", "chlorosis", "deficiency", "control"],
    examiner: ["nitrates for amino acids / proteins / DNA", "magnesium for chlorophyll", "calcium for middle lamella / calcium pectate", "complete nutrient solution as control"],
    mistake: "Saying magnesium is 'for photosynthesis'. Be specific: it is part of the chlorophyll molecule.",
    questions: [
      { q: "Explain why a plant grown without magnesium ions has yellow leaves and grows slowly.", marks: 3,
        ms: ["magnesium needed to make chlorophyll", "less chlorophyll so leaves yellow / chlorosis", "less light absorbed so less photosynthesis / less glucose for growth"] },
      { q: "Describe a control for an investigation into the effect of nitrate deficiency, and explain why it is needed.", marks: 2,
        ms: ["seedlings grown in a complete nutrient solution containing all minerals", "to show that differences are due to the lack of nitrate"] }
    ]
  },
  "bio-t4.5": {
    title: "Drug testing past and present",
    notes: [
      "William Withering (1700s) investigated foxglove extract (digitalis) to treat dropsy (fluid build-up from heart failure). He tried different doses on patients, recorded the effects, and found a dose that worked without poisoning them. It was trial and error with no controls.",
      "Modern drug testing has stages. Preclinical: tests on cells, tissues and animals for safety and effectiveness.",
      "Phase 1: a small number of healthy volunteers, to check safety, side effects and dosage.",
      "Phase 2: a larger group of patients with the disease, to check that it works and find the best dose.",
      "Phase 3: a large number of patients, comparing the new drug with an existing drug or a placebo.",
      "Double-blind trial: neither patient nor doctor knows who has the drug, which removes bias. A placebo is an inactive substance that looks the same, so any placebo effect can be accounted for."
    ],
    terms: ["digitalis", "preclinical", "phase 1, 2, 3", "placebo", "placebo effect", "double-blind", "bias"],
    examiner: ["double-blind removes bias", "placebo for comparison", "large sample", "phase 1 healthy volunteers for safety", "Withering had no controls / small sample"],
    mistake: "Saying a placebo is 'a fake drug to trick patients'. Its purpose is a comparison that accounts for the placebo effect.",
    questions: [
      { q: "Explain why phase 3 trials are double-blind and use a placebo.", marks: 3,
        ms: ["double-blind: neither patient nor doctor knows who receives the drug", "removes bias in reporting / assessing results", "placebo accounts for the placebo effect / gives a comparison"] },
      { q: "Give two ways Withering's method differed from modern drug testing.", marks: 2,
        ms: ["no control group / placebo", "not double-blind", "small sample / not standardised dosage", "tested directly on patients without preclinical or phase 1 safety testing"] }
    ]
  },
  "bio-t4.6": {
    title: "Core practical: antimicrobial properties of plants",
    notes: [
      "Some plants (e.g. garlic, mint, tea tree) produce chemicals that kill or inhibit bacteria.",
      "Method: grind plant material with ethanol to extract chemicals, then soak sterile paper discs in the extract. Evaporate the ethanol. Make a control disc soaked in ethanol only (evaporated).",
      "Spread bacteria evenly on an agar plate (a lawn). Place the discs on the agar, tape the lid but do not seal it fully, and incubate at 25 °C (not 37 °C, to avoid growing human pathogens).",
      "Measure the diameter of the clear zone of inhibition around each disc. A larger zone suggests a stronger antimicrobial effect. Area = πr².",
      "Aseptic technique: disinfect bench, use a Bunsen burner for an upward air current, flame the neck of bottles, sterilise tools, keep lids on, dispose of plates safely."
    ],
    terms: ["antimicrobial", "zone of inhibition", "aseptic technique", "agar plate", "control disc"],
    examiner: ["control disc with ethanol only", "evaporate ethanol before placing discs", "measure diameter / area of clear zone", "incubate at 25 °C", "aseptic technique: flame / disinfect / lid"],
    mistake: "Forgetting the solvent control. Without it you cannot tell if the ethanol, not the plant, killed the bacteria.",
    questions: [
      { q: "Explain why a disc soaked in ethanol and then dried is included.", marks: 2,
        ms: ["control", "to show that any zone of inhibition is due to the plant extract, not the ethanol"] },
      { q: "Give three aseptic techniques used in this practical, with a reason for each.", marks: 3,
        ms: ["disinfect bench: kills microbes on the surface", "work near a Bunsen flame: upward air current carries microbes away", "flame neck of culture bottle / sterilise loop: kills microbes", "keep lid on / only lift partly: prevents airborne contamination"] }
    ]
  },
  "bio-t4.7": {
    title: "Measuring biodiversity",
    notes: [
      "Biodiversity is the variety of life in an area. It includes species diversity and genetic diversity.",
      "Species richness is the number of different species in an area. It ignores how many of each species there are.",
      "An index of diversity takes both the number of species and the number of individuals of each into account: D = N(N − 1) ÷ Σn(n − 1), where N is the total number of organisms and n is the number of each species. A higher D means higher diversity.",
      "Genetic diversity within a species is the variety of alleles. It can be measured with the heterozygosity index: H = number of heterozygotes ÷ number of individuals in the population.",
      "Endemism: a species is endemic if it is found in only one place in the world. Areas with many endemic species are a high conservation priority."
    ],
    terms: ["biodiversity", "species richness", "index of diversity", "genetic diversity", "heterozygosity index", "endemic"],
    examiner: ["number of species and number of individuals of each", "higher index = greater diversity", "heterozygotes ÷ total individuals", "endemic: found only in one area"],
    mistake: "Using species richness when the question asks about diversity. Richness ignores relative abundance.",
    questions: [
      { q: "An area has 3 species with 10, 5 and 5 individuals. Calculate the index of diversity using D = N(N − 1) ÷ Σn(n − 1).", marks: 2,
        ms: ["N = 20, so N(N − 1) = 380; Σn(n − 1) = 90 + 20 + 20 = 130", "D = 380 ÷ 130 = 2.92"] },
      { q: "Explain why an index of diversity is more useful than species richness for comparing two habitats.", marks: 2,
        ms: ["index also takes into account the number of individuals of each species", "a habitat dominated by one species is less diverse even if species richness is the same"] }
    ]
  },
  "bio-t4.8": {
    title: "Adaptation, natural selection and Hardy-Weinberg",
    notes: [
      "A niche is the role of a species in its habitat, including its biotic and abiotic interactions. Two species cannot occupy exactly the same niche for long.",
      "Adaptations can be anatomical (structure), physiological (body processes) or behavioural.",
      "Natural selection: there is variation in a population due to mutation; organisms with advantageous alleles are more likely to survive and reproduce; they pass on those alleles; over many generations the allele frequency increases.",
      "The Hardy-Weinberg equations predict allele and genotype frequencies in a population that is not evolving: p + q = 1 and p² + 2pq + q² = 1, where p is the dominant allele frequency and q the recessive.",
      "Conditions assumed: large population, random mating, no mutation, no migration, no selection. If observed frequencies differ from predicted, the population is evolving."
    ],
    terms: ["niche", "adaptation", "natural selection", "allele frequency", "Hardy-Weinberg", "p + q = 1"],
    examiner: ["variation / mutation", "selection pressure", "advantageous allele", "survive and reproduce", "pass on alleles", "allele frequency increases over generations"],
    mistake: "Writing that organisms 'adapt' or mutate in order to survive. Mutations are random; selection acts on existing variation.",
    questions: [
      { q: "In a population, 16% of individuals show a recessive phenotype. Calculate the percentage of heterozygotes.", marks: 3,
        ms: ["q² = 0.16 so q = 0.4", "p = 1 − 0.4 = 0.6", "2pq = 2 × 0.6 × 0.4 = 0.48, so 48%"] },
      { q: "Explain how natural selection can increase the frequency of an allele in a population.", marks: 4,
        ms: ["variation exists due to mutation", "individuals with the advantageous allele are more likely to survive", "and reproduce", "passing the allele to offspring", "allele frequency increases over many generations"] }
    ]
  },
  "bio-t4.9": {
    title: "Classification and the scientific community",
    notes: [
      "A species is a group of organisms with similar characteristics that can interbreed to produce fertile offspring.",
      "Organisms are classified into a hierarchy: domain, kingdom, phylum, class, order, family, genus, species. Binomial names use genus and species (e.g. Homo sapiens).",
      "The three-domain system: Bacteria, Archaea and Eukarya. It was proposed after molecular evidence (rRNA base sequences) showed archaea differ from bacteria as much as from eukaryotes.",
      "New evidence for classification comes from DNA sequences and protein (amino acid) sequences, as well as anatomy.",
      "The scientific community validates new ideas through publication in peer-reviewed journals, presentation at conferences, and other scientists repeating the work."
    ],
    terms: ["species", "taxonomy", "hierarchy", "binomial", "three-domain system", "archaea", "peer review"],
    examiner: ["can interbreed to produce fertile offspring", "molecular evidence / DNA or rRNA sequences", "peer review", "conferences", "repeat / replicate findings"],
    mistake: "Saying peer review proves a result is correct. It checks the methods and conclusions are valid before publication.",
    questions: [
      { q: "Describe how the scientific community checks a proposal to reclassify an organism.", marks: 3,
        ms: ["published in a scientific journal", "peer reviewed by other experts", "presented at conferences", "other scientists repeat the investigation / test the evidence"] },
      { q: "Explain why molecular evidence led to the three-domain system.", marks: 2,
        ms: ["comparing DNA / rRNA base sequences", "showed archaea are very different from bacteria / as different as from eukaryotes"] }
    ]
  },
  "bio-t4.10": {
    title: "Conservation: zoos and seed banks",
    notes: [
      "Zoos: captive breeding programmes increase numbers of endangered species. They keep studbooks to avoid inbreeding and keep genetic diversity. Animals may be reintroduced to the wild.",
      "Zoos also do research and educate the public. Problems: animals may not breed in captivity, may lose wild behaviours, and reintroduced animals may struggle if the habitat is still damaged.",
      "Seed banks store seeds in cold, dry conditions so they stay viable for many years. They store many seeds from many individuals to keep genetic diversity.",
      "Seed banks test seeds regularly by germinating samples, and use them to restore habitats or reintroduce species.",
      "Advantages of seed banks: cheap, compact, store huge numbers. Disadvantages: some seeds cannot be dried or frozen; stored seeds do not evolve with changing conditions."
    ],
    terms: ["captive breeding", "studbook", "inbreeding", "reintroduction", "seed bank", "viability", "genetic diversity"],
    examiner: ["maintain genetic diversity", "avoid inbreeding", "cold, dry conditions", "test germination / viability", "reintroduce to the wild", "education and research"],
    mistake: "Ignoring genetic diversity. Many exam answers on zoos and seed banks hinge on keeping a variety of alleles.",
    questions: [
      { q: "Explain how seed banks help to conserve plant species.", marks: 4,
        ms: ["store seeds in cold, dry conditions so they remain viable", "store seeds from many individuals to maintain genetic diversity", "test viability by germinating samples regularly", "seeds can be used to reintroduce species / restore habitats", "protect against extinction in the wild"] },
      { q: "Suggest two difficulties of reintroducing animals bred in zoos into the wild.", marks: 2,
        ms: ["habitat may still be damaged / threats remain", "animals may lack survival behaviours, e.g. hunting, avoiding predators", "low genetic diversity / disease", "may not be accepted by wild populations"] }
    ]
  }
});
/* END: bio-u2 */

/* LESSONS: bio-u3 */
Object.assign(LESSONS, {
  /* ===================== Biology Unit 3: Practical Skills I ===================== */
  "bio-p1.0": {
    title: "The Unit 1 and 2 core practicals at a glance",
    notes: [
      "Unit 3 is a written paper that tests practical skills using the core practicals from Units 1 and 2. You must know each method well enough to describe it, spot errors and suggest improvements.",
      "Unit 1: vitamin C with DCPIP; caffeine and Daphnia heart rate; beetroot membrane permeability (temperature or ethanol); enzyme concentration and initial rate.",
      "Unit 2: mitosis in a root tip squash; identifying tissues in a stem section; tensile strength of plant fibres; mineral deficiencies in plants; antimicrobial properties of plants; and any others listed in the specification.",
      "For each practical learn: the independent variable, the dependent variable and how it is measured, at least three control variables and how they are controlled, the main hazards and how to reduce them, and one key source of error.",
      "Make a one-page summary card for each practical and test yourself by writing the method from memory."
    ],
    terms: ["core practical", "method", "hazard", "risk assessment", "source of error"],
    examiner: ["name the independent and dependent variables", "state how a control variable is kept constant (e.g. water bath)", "specific hazard with a specific precaution"],
    mistake: "Giving vague control variables such as 'same conditions'. Name each variable and say how you would keep it constant.",
    questions: [
      { q: "For the beetroot permeability practical, state the independent variable, the dependent variable and two control variables.", marks: 4,
        ms: ["independent: temperature (or ethanol concentration)", "dependent: absorbance of the solution / colour intensity", "control: size / surface area of beetroot pieces", "control: time in water / volume of water / washing time / same beetroot"] },
      { q: "Give one hazard in the root tip squash practical and how to reduce the risk.", marks: 2,
        ms: ["hydrochloric acid is corrosive / irritant", "wear eye protection / gloves; use dilute acid"] }
    ]
  },
  "bio-p1.1": {
    title: "Variables and controls",
    notes: [
      "Independent variable: the one you change deliberately. Dependent variable: the one you measure. Control variables: everything else that could affect the result, kept constant.",
      "Always say how you control a variable: water bath (temperature), buffer (pH), measuring cylinder or pipette (volume), cork borer and ruler (size), timer (time).",
      "A control experiment is a separate set-up without the independent variable (e.g. boiled enzyme, distilled water, ethanol-only disc). It shows the effect is caused by the independent variable.",
      "Choose a suitable range (at least five values) and interval for the independent variable, and repeat each at least three times."
    ],
    terms: ["independent variable", "dependent variable", "control variable", "control experiment", "range", "interval", "repeats"],
    examiner: ["state the variable and the method to control it", "control experiment to show effect is due to IV", "at least five values in the range", "repeat and calculate mean"],
    mistake: "Confusing a control variable with a control experiment. They are different things and examiners check that you know which is which.",
    questions: [
      { q: "In an investigation of the effect of temperature on enzyme activity, explain how pH would be controlled and why.", marks: 2,
        ms: ["use a buffer solution (at a stated pH)", "pH affects enzyme activity / shape of active site, so it must not vary"] },
      { q: "Explain the purpose of a control experiment using boiled enzyme.", marks: 2,
        ms: ["boiling denatures the enzyme", "shows that any reaction is due to the active enzyme, not the substrate alone / other factors"] }
    ]
  },
  "bio-p1.2": {
    title: "Tables, graphs and calculations",
    notes: [
      "Tables: independent variable in the first column, dependent variable (with repeats and mean) after it. Units go in the column headings, not in the cells. Use a consistent number of decimal places.",
      "Graphs: independent variable on the x-axis. Label both axes with quantity and unit. Use a scale that fills more than half the grid and goes up in sensible steps. Plot points accurately with small crosses. Draw a line or curve of best fit, or join points with straight lines if the trend between them is unknown.",
      "Rate = change ÷ time, or 1 ÷ time for a fixed end point.",
      "Percentage change = (new − original) ÷ original × 100. It can be negative.",
      "Mean: add repeats and divide by the number of repeats. Leave out anomalies and say why.",
      "Gradient of a curve at a point: draw a tangent and calculate change in y ÷ change in x."
    ],
    terms: ["mean", "anomaly", "percentage change", "rate", "line of best fit", "tangent", "significant figures"],
    examiner: ["units in column headings", "axes labelled with units", "scale uses over half the grid", "anomaly identified and excluded from mean"],
    mistake: "Putting the independent variable on the y-axis, or using an uneven scale. Both lose marks immediately.",
    questions: [
      { q: "The mass of a potato piece went from 2.50 g to 2.15 g. Calculate the percentage change.", marks: 2,
        ms: ["(2.15 − 2.50) ÷ 2.50 × 100", "= −14%"] },
      { q: "Repeat readings were 12, 13, 26 and 12. Calculate the mean and explain your method.", marks: 2,
        ms: ["26 is an anomaly and is excluded", "mean = (12 + 13 + 12) ÷ 3 = 12.3"] }
    ]
  },
  "bio-p1.3": {
    title: "Evaluating methods: error, accuracy, precision",
    notes: [
      "Accurate results are close to the true value. Precise results are close to each other (small spread). Repeatable: same person, same method gets similar results. Reproducible: other people or methods get similar results.",
      "Random errors cause scatter in results (e.g. judging a colour end point). Reduce them by repeating and calculating a mean.",
      "Systematic errors shift all results the same way (e.g. a balance that is not zeroed). Repeats do not remove them; fix the equipment or method.",
      "Measurement uncertainty is usually ± half the smallest division for a scale (e.g. ±0.5 mm for a ruler). Percentage uncertainty = uncertainty ÷ reading × 100.",
      "Improvements should be specific: use a colorimeter instead of judging colour by eye; use a water bath with a thermometer; use a data logger; increase repeats; use a narrower interval near the optimum."
    ],
    terms: ["accuracy", "precision", "repeatability", "reproducibility", "random error", "systematic error", "uncertainty"],
    examiner: ["specific source of error linked to its effect", "repeat to reduce effect of random error", "use colorimeter for objective measurement", "percentage uncertainty"],
    mistake: "Saying 'human error' or 'be more careful'. These score nothing. Name the exact step and the improvement.",
    questions: [
      { q: "A student judged the end point of a DCPIP titration by eye. Explain why this is a source of error and suggest an improvement.", marks: 2,
        ms: ["colour change is subjective / hard to judge exactly when blue disappears", "use a colorimeter / compare against a colour standard on a white tile"] },
      { q: "A length of 25 mm is measured with a ruler marked in mm. Calculate the percentage uncertainty.", marks: 2,
        ms: ["uncertainty ±0.5 mm", "0.5 ÷ 25 × 100 = 2%"] }
    ]
  },
  "bio-p1.4": {
    title: "Writing conclusions",
    notes: [
      "A conclusion states the trend shown by the data, uses numbers from the data, and explains it using biology.",
      "Structure: 'As [independent variable] increases, [dependent variable] increases/decreases.' Then quote data, e.g. 'from 2.1 at 20 °C to 7.8 at 50 °C'. Then explain why, using your biological knowledge.",
      "Only conclude what the data shows. If there is a correlation, do not claim causation without a controlled experiment.",
      "Comment on reliability: large spread or overlapping ranges mean the difference may not be real.",
      "If asked whether data supports a hypothesis, say yes or no, give the evidence for, and any evidence against."
    ],
    terms: ["trend", "correlation", "hypothesis", "supports", "spread of data", "overlap"],
    examiner: ["describe the trend", "use data with units", "explain with biological reasons", "comment on overlap / reliability"],
    mistake: "Describing every data point instead of the overall trend, or giving a trend without any numbers.",
    questions: [
      { q: "Rate of oxygen release from pondweed was 5, 12, 20, 21 and 21 bubbles per minute at light intensities of 10, 20, 30, 40 and 50 units. Write a conclusion.", marks: 3,
        ms: ["rate increases as light intensity increases up to 30 units", "then levels off at about 21 bubbles per minute", "light is the limiting factor at first; above 30 another factor (e.g. CO2, temperature) limits"] }
    ]
  }
});
/* END: bio-u3 */

/* LESSONS: bio-u4 */
Object.assign(LESSONS, {
  /* ===================== Biology Unit 4, Topic 5: Energy Flow, Ecosystems and the Environment ===================== */
  "bio-t5.0": {
    title: "Chloroplasts and photosynthetic pigments",
    notes: [
      "Chloroplasts have a double membrane (envelope). Inside are thylakoids (flattened membrane sacs) stacked into grana, linked by lamellae, surrounded by the stroma.",
      "The thylakoid membranes hold chlorophyll and other pigments, electron carriers and ATP synthase: the light-dependent reactions happen here. The stroma contains enzymes (including RuBisCO) for the light-independent reactions.",
      "Several pigments (chlorophyll a, chlorophyll b, carotenoids) absorb different wavelengths, so more of the light spectrum can be used.",
      "Core practical: separate pigments by chromatography. Grind leaves with a solvent (e.g. propanone), spot the extract repeatedly on a pencil line on chromatography paper, place in solvent below the line, and let it run.",
      "Rf value = distance moved by pigment ÷ distance moved by solvent front. Each pigment has a characteristic Rf in a given solvent."
    ],
    terms: ["thylakoid", "granum", "stroma", "chlorophyll a / b", "carotenoids", "chromatography", "Rf value", "solvent front"],
    examiner: ["thylakoid membranes contain chlorophyll / site of light-dependent reaction", "stroma contains enzymes for Calvin cycle", "different pigments absorb different wavelengths", "Rf = distance of spot ÷ distance of solvent front"],
    mistake: "Drawing the start line in pen or putting it below the solvent level. Use pencil, and keep the line above the solvent.",
    questions: [
      { q: "A pigment moved 3.4 cm and the solvent front moved 8.5 cm. Calculate the Rf value.", marks: 1, ms: ["3.4 ÷ 8.5 = 0.40"] },
      { q: "Explain why a plant having several photosynthetic pigments is an advantage.", marks: 2,
        ms: ["each pigment absorbs different wavelengths of light", "so a wider range of light is absorbed / more energy for photosynthesis"] }
    ]
  },
  "bio-t5.1": {
    title: "The light-dependent reactions",
    notes: [
      "Light energy is absorbed by chlorophyll in photosystems in the thylakoid membranes. It excites electrons, which leave the chlorophyll.",
      "The electrons pass along a chain of electron carriers. Energy released is used to pump protons (H+) into the thylakoid space. Protons flow back through ATP synthase, making ATP from ADP and Pi. This is photophosphorylation.",
      "Photolysis: light energy splits water: 2H2O → 4H+ + 4e− + O2. The electrons replace those lost by chlorophyll. Oxygen is released as a by-product.",
      "The protons and electrons reduce NADP to reduced NADP.",
      "Products for the Calvin cycle: ATP and reduced NADP. Waste: oxygen.",
      "Non-cyclic photophosphorylation makes ATP, reduced NADP and oxygen. Cyclic photophosphorylation uses only photosystem I and makes ATP only."
    ],
    terms: ["photosystem", "photophosphorylation", "photolysis", "electron carrier", "ATP synthase", "NADP", "reduced NADP", "cyclic / non-cyclic"],
    examiner: ["light excites electrons in chlorophyll", "electrons pass along electron carriers", "photolysis of water produces H+, electrons and oxygen", "ATP made by photophosphorylation", "NADP reduced"],
    mistake: "Saying the oxygen released comes from carbon dioxide. It comes from water, by photolysis.",
    questions: [
      { q: "Describe the role of water in the light-dependent reactions.", marks: 3,
        ms: ["water split by light / photolysis", "provides electrons to replace those lost by chlorophyll", "provides H+ to reduce NADP", "oxygen released as a by-product"] },
      { q: "Name the two products of the light-dependent reactions used in the light-independent reactions.", marks: 2, ms: ["ATP", "reduced NADP"] }
    ]
  },
  "bio-t5.2": {
    title: "The Calvin cycle",
    notes: [
      "The light-independent reactions (Calvin cycle) happen in the stroma.",
      "Carbon dioxide combines with ribulose bisphosphate (RuBP, a 5-carbon compound). The enzyme RuBisCO catalyses this. The unstable 6-carbon product splits into two molecules of glycerate 3-phosphate (GP, 3-carbon).",
      "GP is reduced to glyceraldehyde 3-phosphate (GALP) using reduced NADP and ATP.",
      "Most GALP (5 of every 6 molecules) is used to regenerate RuBP, using more ATP.",
      "The rest of the GALP is used to make glucose and other useful substances: starch, cellulose, sucrose, amino acids and lipids.",
      "If light stops, GP builds up and RuBP falls, because ATP and reduced NADP run out. If CO2 falls, RuBP builds up and GP falls."
    ],
    terms: ["Calvin cycle", "RuBP", "RuBisCO", "GP", "GALP", "carbon fixation", "stroma"],
    examiner: ["CO2 combines with RuBP", "catalysed by RuBisCO", "forms two GP", "GP reduced to GALP using reduced NADP and ATP", "RuBP regenerated"],
    mistake: "Calling the Calvin cycle the 'dark reaction' that only happens at night. It needs products of the light-dependent reaction, so it stops soon after dark.",
    questions: [
      { q: "Describe how carbon dioxide is converted into GALP in the Calvin cycle.", marks: 4,
        ms: ["CO2 combines with RuBP", "catalysed by RuBisCO", "forms two molecules of GP", "GP reduced to GALP", "using ATP and reduced NADP from the light-dependent reaction"] },
      { q: "Explain why the concentration of GP rises when a plant is moved from light into darkness.", marks: 3,
        ms: ["no ATP / reduced NADP produced in the dark", "GP cannot be reduced to GALP", "but GP still made from RuBP and CO2 for a short time"] }
    ]
  },
  "bio-t5.3": {
    title: "Limiting factors of photosynthesis",
    notes: [
      "A limiting factor is the factor in shortest supply, which restricts the rate of a process. Increasing it increases the rate.",
      "Light intensity: affects the light-dependent reactions (ATP and reduced NADP).",
      "Carbon dioxide concentration: affects the Calvin cycle (CO2 fixation by RuBisCO).",
      "Temperature: affects enzymes such as RuBisCO. Too high and enzymes denature.",
      "On a graph, where the line rises, the factor on the x-axis is limiting. Where it levels off, another factor is limiting.",
      "Growers increase yield in glasshouses by adding CO2, artificial lighting and heating, as long as the extra cost is less than the value of extra crop."
    ],
    terms: ["limiting factor", "light intensity", "carbon dioxide concentration", "temperature", "RuBisCO"],
    examiner: ["when the curve rises, the x-axis factor is limiting", "when the curve plateaus, another factor is limiting", "named factor linked to the reaction it affects"],
    mistake: "Saying 'light is no longer a factor' at the plateau. Light is still needed; it is just no longer limiting.",
    questions: [
      { q: "At low light the rate of photosynthesis was the same at 0.04% and 0.1% CO2. At high light the rate was higher at 0.1% CO2. Explain.", marks: 3,
        ms: ["at low light, light intensity is the limiting factor", "so increasing CO2 has no effect", "at high light, CO2 concentration is limiting, so more CO2 increases rate"] }
    ]
  },
  "bio-t5.4": {
    title: "Productivity and energy transfer",
    notes: [
      "Gross primary productivity (GPP): the rate at which plants store chemical energy by photosynthesis.",
      "Net primary productivity (NPP) = GPP − R, where R is the energy lost in respiration. NPP is the energy available for growth and for the next trophic level.",
      "Only a small percentage of light energy is fixed by plants: much is reflected, misses chlorophyll, is the wrong wavelength, or other factors limit photosynthesis.",
      "Energy is lost between trophic levels: not all parts are eaten (roots, bones), not all is digested (lost in faeces), and energy is lost in respiration as heat and in excretion.",
      "Efficiency of transfer = energy in next level ÷ energy in previous level × 100. It is typically around 10%.",
      "Units are usually kJ m⁻² year⁻¹."
    ],
    terms: ["GPP", "NPP", "respiration", "trophic level", "efficiency of energy transfer"],
    examiner: ["NPP = GPP − respiration", "energy lost as heat from respiration", "not all eaten / not all digested / egested", "efficiency = transferred ÷ available × 100"],
    mistake: "Writing 'energy is used up' or 'energy is lost in respiration' without saying 'as heat'. Energy is not destroyed.",
    questions: [
      { q: "A plant has GPP of 24 000 kJ m⁻² year⁻¹ and loses 14 000 kJ m⁻² year⁻¹ in respiration. Primary consumers gain 1 000 kJ m⁻² year⁻¹. Calculate NPP and the efficiency of transfer to primary consumers.", marks: 3,
        ms: ["NPP = 24 000 − 14 000 = 10 000 kJ m⁻² year⁻¹", "efficiency = 1 000 ÷ 10 000 × 100", "= 10%"] },
      { q: "Give three reasons why only a small proportion of energy passes from one trophic level to the next.", marks: 3,
        ms: ["not all of the organism is eaten", "some is not digested / lost in faeces", "energy lost as heat in respiration", "lost in excretion / urine"] }
    ]
  },
  "bio-t5.5": {
    title: "Ecosystems, succession and sampling",
    notes: [
      "An ecosystem includes all the organisms (community) and the abiotic factors in an area. A population is all individuals of one species in an area.",
      "Abiotic factors: non-living, e.g. light, temperature, water, pH, soil nutrients. Biotic factors: living, e.g. competition, predation, disease.",
      "Succession: change in a community over time. Primary succession starts on bare ground. Pioneer species (e.g. lichens) colonise, break down rock and add organic matter when they die, forming soil. Conditions change, new species outcompete earlier ones, and diversity increases until a stable climax community forms.",
      "Sampling: use random quadrats (coordinates from a random number generator) to compare areas, and a transect (quadrats along a line) to study change across a gradient.",
      "Measure abundance by percentage cover or counting individuals. Measure abiotic factors with light meters, thermometers, pH probes or soil moisture meters at each quadrat."
    ],
    terms: ["ecosystem", "community", "population", "abiotic", "biotic", "succession", "pioneer species", "climax community", "quadrat", "transect"],
    examiner: ["random coordinates to avoid bias", "transect for a gradient / change across an area", "pioneer species change conditions", "species better adapted outcompete earlier ones", "diversity increases"],
    mistake: "Placing quadrats where it 'looks interesting'. Random sampling avoids bias; say how you get random coordinates.",
    questions: [
      { q: "Describe how you would investigate how plant distribution changes from the edge of a woodland into a field.", marks: 4,
        ms: ["lay a tape measure / line transect from woodland into field", "place quadrats at regular intervals along it", "record species present / percentage cover in each quadrat", "measure an abiotic factor (e.g. light intensity) at each quadrat", "repeat with further transects"] },
      { q: "Explain how pioneer species allow other species to colonise bare rock.", marks: 3,
        ms: ["pioneer species break down rock", "when they die and decompose, they add organic matter / nutrients", "forming soil which can hold water / support other plants"] }
    ]
  },
  "bio-t5.6": {
    title: "Evidence for climate change",
    notes: [
      "Temperature records: direct measurements from weather stations and satellites over about 150 years show warming. Older records may be less reliable or come from fewer places.",
      "Dendrochronology: tree rings are wider in warm, wet years. Dated rings give a record of past climate over hundreds or thousands of years.",
      "Pollen in peat bogs: peat builds up in layers without decaying, preserving pollen. Older layers are deeper. The types of pollen show which plants grew, and therefore the climate at the time.",
      "Ice cores: trapped air bubbles show past CO2 levels, and isotope ratios show past temperature.",
      "Each source has limitations: local records may not represent the whole world, and tree ring width is affected by factors other than temperature."
    ],
    terms: ["dendrochronology", "peat bog", "pollen analysis", "ice core", "temperature records"],
    examiner: ["wider rings in warmer years", "peat preserves pollen in layers", "deeper = older", "pollen identifies plant species, which indicate climate", "limitations of each source"],
    mistake: "Saying tree rings only show temperature. Rainfall and other factors also affect growth.",
    questions: [
      { q: "Explain how pollen grains from a peat bog can provide evidence about past climates.", marks: 3,
        ms: ["peat forms in layers / deeper layers are older", "conditions prevent decay so pollen is preserved", "pollen identifies plant species present", "each species grows in particular climate conditions"] },
      { q: "Give one limitation of using tree rings as evidence for climate change.", marks: 1,
        ms: ["ring width also affected by other factors, e.g. rainfall, nutrients, disease / only reflects local conditions"] }
    ]
  },
  "bio-t5.7": {
    title: "The carbon cycle and human activity",
    notes: [
      "Carbon dioxide is removed from the air by photosynthesis and returned by respiration of plants, animals and decomposers.",
      "Carbon is also stored in fossil fuels, wood and oceans. Combustion of fossil fuels releases carbon locked away for millions of years.",
      "The greenhouse effect: greenhouse gases (CO2, methane, water vapour) absorb infrared radiation reflected from the Earth's surface and re-radiate it, warming the atmosphere.",
      "Human activities increasing greenhouse gases: burning fossil fuels, deforestation (less photosynthesis, and burning releases CO2), rice farming and cattle (methane).",
      "Reducing CO2: renewable energy, reforestation, biofuels (carbon neutral in theory), and carbon capture."
    ],
    terms: ["carbon cycle", "greenhouse effect", "infrared radiation", "methane", "deforestation", "carbon neutral", "biofuel"],
    examiner: ["fossil fuel combustion releases CO2", "deforestation reduces photosynthesis / CO2 uptake", "greenhouse gases absorb / trap infrared radiation", "decomposers respire"],
    mistake: "Confusing the greenhouse effect with ozone depletion. They are different processes.",
    questions: [
      { q: "Explain how deforestation contributes to increased atmospheric carbon dioxide.", marks: 3,
        ms: ["fewer trees so less CO2 removed by photosynthesis", "trees often burned, releasing CO2", "decomposition of remaining wood by microorganisms releases CO2 by respiration"] }
    ]
  },
  "bio-t5.8": {
    title: "Effects of climate change on organisms",
    notes: [
      "Rising temperature affects enzyme activity, so it changes growth and development rates of plants and ectotherms.",
      "Species distributions shift towards the poles and up mountains. Species that cannot move or adapt may become extinct.",
      "Timing (phenology) changes: earlier flowering, earlier egg laying. This can cause mismatches, e.g. chicks hatching after the peak in their caterpillar food.",
      "Changes in rainfall patterns affect plant growth and water availability.",
      "Core practical: investigate the effect of temperature on development, e.g. hatching time of brine shrimp eggs or germination of seeds, at a range of temperatures in water baths or incubators.",
      "Temperature coefficient: Q10 = rate at (T + 10 °C) ÷ rate at T. A Q10 of about 2 suggests an enzyme-controlled process."
    ],
    terms: ["distribution", "phenology", "ectotherm", "Q10", "temperature coefficient", "extinction"],
    examiner: ["temperature affects enzyme activity", "change in range / distribution", "timing mismatch", "Q10 = rate at T + 10 ÷ rate at T"],
    mistake: "Claiming all organisms will die because it is warmer. Effects vary: some species gain range, others lose it.",
    questions: [
      { q: "Brine shrimp eggs took 40 hours to hatch at 20 °C and 22 hours at 30 °C. Calculate Q10 using rate = 1 ÷ time.", marks: 2,
        ms: ["rates: 1/40 = 0.025 and 1/22 = 0.045 per hour", "Q10 = 0.045 ÷ 0.025 = 1.8"] },
      { q: "Suggest how an increase in global temperature could reduce a bird population that feeds its chicks on caterpillars.", marks: 2,
        ms: ["caterpillars may emerge earlier because development rate increases with temperature", "chicks hatch after peak food availability / mismatch, so fewer survive"] }
    ]
  },
  "bio-t5.9": {
    title: "Speciation and debating evidence",
    notes: [
      "Speciation is the formation of a new species. It happens when populations are isolated so gene flow stops.",
      "Allopatric speciation: geographical separation (e.g. a river or mountain). The two populations face different selection pressures and mutations, so allele frequencies change until they can no longer interbreed.",
      "Sympatric speciation: in the same area, reproductive isolation through behavioural, seasonal (temporal) or mechanical differences.",
      "Molecular evidence (DNA and protein sequences) supports evolution: more closely related species have more similar sequences.",
      "Scientific debate about climate change: data may be selected or interpreted differently, models make assumptions, and there can be bias from funding or vested interests. Peer review, large datasets and independent replication strengthen confidence."
    ],
    terms: ["speciation", "allopatric", "sympatric", "reproductive isolation", "gene flow", "selection pressure"],
    examiner: ["populations isolated / no gene flow", "different selection pressures", "different mutations", "allele frequencies change", "can no longer interbreed to produce fertile offspring"],
    mistake: "Stopping at 'they become different'. The final step must be that they can no longer interbreed to produce fertile offspring.",
    questions: [
      { q: "Explain how a mountain range could lead to the formation of two species.", marks: 4,
        ms: ["populations geographically isolated / no gene flow", "different selection pressures / environments on each side", "different mutations occur", "natural selection changes allele frequencies", "eventually cannot interbreed to produce fertile offspring"] }
    ]
  },

  /* ===================== Biology Unit 4, Topic 6: Microbiology, Immunity and Forensics ===================== */
  "bio-t6.0": {
    title: "Culturing and counting bacteria",
    notes: [
      "Bacteria are grown in nutrient broth (liquid) or on nutrient agar (solid), with aseptic technique to avoid contamination.",
      "Serial dilution: dilute a culture step by step (e.g. 1 cm³ into 9 cm³ water each time, giving ×10 dilutions) so colonies can be counted.",
      "Viable count: spread a known volume of a diluted sample on agar, incubate, count colonies (each from one live cell), then multiply by the dilution factor. This counts only living cells.",
      "Total count: count all cells using a haemocytometer under a microscope, or estimate using turbidity (cloudiness) with a colorimeter. This includes dead cells.",
      "Growth curve: lag phase (adapting, making enzymes), log/exponential phase (rapid division), stationary phase (birth rate = death rate, nutrients run low, waste builds up), death/decline phase."
    ],
    terms: ["aseptic technique", "serial dilution", "viable count", "total count", "haemocytometer", "turbidity", "lag / log / stationary / death phase"],
    examiner: ["each colony from one bacterium", "multiply by dilution factor", "lag phase: enzymes being made", "stationary: nutrients limited / toxins accumulate"],
    mistake: "Forgetting to multiply by the dilution factor and by the volume conversion when calculating cells per cm³.",
    questions: [
      { q: "A culture was diluted 10⁻⁵. 0.1 cm³ was spread on a plate and 46 colonies grew. Calculate the number of bacteria per cm³ in the original culture.", marks: 2,
        ms: ["46 ÷ 0.1 = 460 per cm³ of diluted sample", "460 × 10⁵ = 4.6 × 10⁷ per cm³"] },
      { q: "Explain the shape of the bacterial growth curve during the lag and stationary phases.", marks: 3,
        ms: ["lag: bacteria adapting / making enzymes / little division", "stationary: nutrients used up / toxic waste accumulates", "so rate of division equals rate of death"] }
    ]
  },
  "bio-t6.1": {
    title: "DNA profiling: PCR and gel electrophoresis",
    notes: [
      "The genome contains short tandem repeats (STRs) in non-coding DNA. The number of repeats varies between people, so the lengths of these regions differ.",
      "PCR (polymerase chain reaction) makes many copies of DNA. Heat to about 95 °C to separate strands; cool to about 55 °C so primers bind; heat to about 72 °C so Taq DNA polymerase (heat-stable) builds new strands. Each cycle doubles the DNA.",
      "Restriction enzymes cut DNA at specific base sequences, giving fragments.",
      "Gel electrophoresis: DNA fragments are placed in wells in agarose gel and a current is applied. DNA is negatively charged (phosphate groups), so it moves towards the positive electrode. Shorter fragments move further.",
      "Fragments are made visible with a fluorescent stain or labelled probe. Profiles are compared band by band: matching bands indicate the same source or related individuals.",
      "Uses: forensic identification, paternity testing, and identifying species."
    ],
    terms: ["short tandem repeat", "PCR", "primer", "Taq polymerase", "restriction enzyme", "gel electrophoresis", "DNA profile"],
    examiner: ["denature at 95 °C", "primers anneal", "DNA polymerase extends", "DNA negatively charged, moves to positive electrode", "smaller fragments move further"],
    mistake: "Saying bigger fragments move faster. Smaller fragments move further through the gel in the same time.",
    questions: [
      { q: "Describe the stages of one cycle of PCR.", marks: 3,
        ms: ["heat to about 95 °C to separate DNA strands / break hydrogen bonds", "cool to about 55 °C so primers bind", "heat to about 72 °C so DNA polymerase adds nucleotides to make new strands"] },
      { q: "Explain why DNA fragments separate in gel electrophoresis.", marks: 2,
        ms: ["DNA is negatively charged so moves towards the positive electrode", "smaller fragments move more easily through the gel / travel further"] }
    ]
  },
  "bio-t6.2": {
    title: "Estimating time of death",
    notes: [
      "Body temperature: after death, respiration stops and the body cools towards the surrounding temperature. Rate depends on body size, clothing, air temperature and air movement.",
      "Rigor mortis: muscles stiffen a few hours after death because ATP runs out, so myosin stays bound to actin. It starts in small muscles (face) and later wears off as proteins break down.",
      "Decomposition: bacteria and fungi break down tissues, causing changes in colour, gases and smell over days. Warmer conditions speed it up.",
      "Forensic entomology: insects arrive in a predictable succession (e.g. blowflies lay eggs within hours). The developmental stage of larvae, adjusted for temperature, estimates time since death.",
      "Stomach contents and the extent of digestion can also help."
    ],
    terms: ["rigor mortis", "decomposition", "forensic entomology", "succession", "body temperature"],
    examiner: ["no respiration so no ATP", "actin and myosin cannot separate", "temperature affects rate of decomposition / insect development", "insect species arrive in a predictable order"],
    mistake: "Forgetting that every method is affected by temperature, so estimates must be adjusted.",
    questions: [
      { q: "Explain why rigor mortis occurs.", marks: 3,
        ms: ["respiration stops so no ATP is produced", "ATP needed to break actin-myosin cross bridges", "so muscles remain contracted / stiff"] },
      { q: "Explain how blowfly larvae can be used to estimate time of death.", marks: 3,
        ms: ["flies lay eggs soon after death", "larvae develop at a known rate", "stage / length of larvae indicates time since eggs were laid", "rate depends on temperature, so adjust"] }
    ]
  },
  "bio-t6.3": {
    title: "Bacteria, viruses, TB and HIV",
    notes: [
      "Viruses are not cells. They consist of nucleic acid (DNA or RNA) inside a protein coat (capsid), sometimes with a lipid envelope. They replicate only inside host cells.",
      "Lytic cycle: virus injects nucleic acid, host makes new viruses, cell bursts. Latency: viral DNA is inserted into the host's DNA and stays inactive for a time.",
      "Tuberculosis (TB) is caused by the bacterium Mycobacterium tuberculosis, spread by droplets. Bacteria are engulfed by macrophages in the lungs but survive inside them. A tubercle forms around them, and they can lie dormant. Active TB destroys lung tissue and causes weight loss.",
      "HIV is a retrovirus with RNA and reverse transcriptase. It infects T helper cells, its RNA is copied into DNA, and the DNA is inserted into the host genome. Over years, T helper cells are destroyed.",
      "AIDS develops when T helper cell numbers fall so low that the immune system fails, and opportunistic infections (such as TB) take hold."
    ],
    terms: ["virus", "capsid", "lytic cycle", "latency", "retrovirus", "reverse transcriptase", "T helper cell", "tubercle", "opportunistic infection"],
    examiner: ["HIV infects T helper cells", "reverse transcriptase makes DNA from viral RNA", "T helper cells destroyed / immune system weakened", "opportunistic infections", "TB bacteria survive inside macrophages"],
    mistake: "Saying people die of HIV or AIDS itself. They die of opportunistic infections the weakened immune system cannot fight.",
    questions: [
      { q: "Explain why people with AIDS are more likely to develop TB.", marks: 3,
        ms: ["HIV destroys T helper cells", "so fewer B cells activated / less antibody / fewer cytotoxic T cells", "immune system cannot control the TB bacteria / dormant TB becomes active"] },
      { q: "Give two differences between the structure of a bacterium and a virus.", marks: 2,
        ms: ["virus has no cytoplasm / ribosomes / cell membrane", "virus has a protein capsid, bacterium a cell wall", "virus may contain RNA; bacteria contain DNA", "virus much smaller"] }
    ]
  },
  "bio-t6.4": {
    title: "Non-specific defences",
    notes: [
      "Barriers: skin (keratin, tough outer layer, with sebum and skin flora), mucous membranes that trap pathogens, stomach acid, and lysozyme in tears and saliva, which breaks down bacterial cell walls.",
      "Inflammation: damaged cells and mast cells release histamine. Arterioles dilate (more blood, redness, heat) and capillaries become more permeable, so fluid and white cells enter the tissue (swelling).",
      "Phagocytosis: neutrophils and macrophages engulf pathogens into a vesicle (phagosome). Lysosomes fuse with it and their enzymes digest the pathogen.",
      "Macrophages then present antigens from the pathogen on their surface (antigen-presenting cells), linking to the specific response.",
      "Interferon: virus-infected cells release interferon, which stops viruses replicating in nearby cells.",
      "Fever: raised body temperature slows pathogen reproduction and speeds up the immune response."
    ],
    terms: ["non-specific", "lysozyme", "inflammation", "histamine", "phagocytosis", "phagosome", "lysosome", "interferon", "antigen-presenting cell"],
    examiner: ["histamine causes vasodilation and increased capillary permeability", "phagocyte engulfs pathogen", "lysosome fuses / enzymes digest", "interferon inhibits viral replication", "lysozyme breaks down cell walls"],
    mistake: "Calling phagocytosis specific. It is non-specific: phagocytes engulf any foreign material.",
    questions: [
      { q: "Describe how a phagocyte destroys a bacterium.", marks: 4,
        ms: ["phagocyte recognises / attaches to the bacterium", "engulfs it into a vesicle / phagosome", "lysosomes fuse with the phagosome", "hydrolytic enzymes / lysozyme digest the bacterium", "antigens presented on surface"] },
      { q: "Explain how histamine helps to fight an infection.", marks: 2,
        ms: ["causes vasodilation / more blood to the area", "makes capillaries more permeable so white blood cells / fluid enter tissue"] }
    ]
  },
  "bio-t6.5": {
    title: "The specific immune response",
    notes: [
      "Antigens are molecules (usually proteins) on the surface of pathogens that the immune system recognises as foreign.",
      "Antigen-presenting cells (e.g. macrophages) show antigens to T helper cells with a complementary receptor. These T helper cells are activated and divide by mitosis (clonal selection and expansion).",
      "T helper cells release cytokines that activate B cells and cytotoxic T cells with complementary receptors.",
      "Activated B cells divide to form plasma cells, which secrete antibodies specific to that antigen, and B memory cells.",
      "Antibodies: Y-shaped proteins (two heavy, two light chains) with a variable region forming an antigen-binding site. They agglutinate pathogens, neutralise toxins, and mark pathogens for phagocytosis.",
      "Cytotoxic (killer) T cells destroy infected body cells, e.g. by releasing perforin that makes holes in the membrane.",
      "Memory cells remain in the blood. On second exposure the secondary response is faster and larger, so the pathogen is destroyed before symptoms appear."
    ],
    terms: ["antigen", "antibody", "T helper cell", "cytotoxic T cell", "B cell", "plasma cell", "memory cell", "clonal selection", "cytokines", "secondary response"],
    examiner: ["complementary receptor / antigen-binding site", "clonal selection", "plasma cells secrete antibodies", "memory cells", "secondary response faster and greater"],
    mistake: "Saying antibodies kill pathogens directly. They bind antigens, causing agglutination and helping phagocytes destroy them.",
    questions: [
      { q: "Describe the role of T helper cells in the specific immune response.", marks: 3,
        ms: ["T helper cell with complementary receptor binds to antigen on antigen-presenting cell", "divides by mitosis / clones", "releases cytokines that activate B cells and cytotoxic T cells"] },
      { q: "Explain why a second infection by the same pathogen does not usually cause illness.", marks: 3,
        ms: ["memory cells remain from the first infection", "recognise the antigen quickly / rapidly divide into plasma cells", "more antibodies made faster, so pathogen destroyed before symptoms"] }
    ]
  },
  "bio-t6.6": {
    title: "Types of immunity and vaccination",
    notes: [
      "Active immunity: your own immune system makes antibodies and memory cells. It takes time but lasts long. Natural active: catching the disease. Artificial active: vaccination.",
      "Passive immunity: antibodies are given to you, so protection is immediate but short-lived because no memory cells are made. Natural passive: antibodies across the placenta or in breast milk. Artificial passive: antibody injection (e.g. antivenom, tetanus antitoxin).",
      "Vaccines contain antigens, e.g. dead or weakened (attenuated) pathogens, inactivated toxins, or antigen proteins. They trigger a primary response so memory cells form without illness.",
      "Herd immunity: when a high proportion of the population is vaccinated, the pathogen cannot spread easily, protecting those who cannot be vaccinated."
    ],
    terms: ["active immunity", "passive immunity", "natural", "artificial", "vaccine", "attenuated", "herd immunity"],
    examiner: ["vaccine contains antigen", "primary response produces memory cells", "passive: antibodies given, no memory cells, short-lived", "herd immunity"],
    mistake: "Saying a vaccine contains antibodies. It contains antigens; antibody injections give passive immunity.",
    questions: [
      { q: "Compare active and passive immunity.", marks: 3,
        ms: ["active: body makes its own antibodies; passive: antibodies received from elsewhere", "active produces memory cells / long-lasting; passive does not / short-lived", "active takes time to develop; passive is immediate"] },
      { q: "Explain how vaccination protects a person against a disease.", marks: 3,
        ms: ["vaccine contains antigens from the pathogen", "triggers a primary immune response / B and T cells activated", "memory cells produced, giving a rapid secondary response on infection"] }
    ]
  },
  "bio-t6.7": {
    title: "Antibiotics and antibiotic resistance",
    notes: [
      "Antibiotics are chemicals that kill bacteria (bactericidal) or stop them growing (bacteriostatic). They target features bacteria have and human cells do not, e.g. cell wall synthesis, 70S ribosomes, or bacterial enzymes.",
      "Antibiotics do not work on viruses, which have no cell wall or ribosomes of their own.",
      "Resistance: random mutation gives a bacterium an allele for resistance. When antibiotics are used, non-resistant bacteria die; resistant ones survive and reproduce, passing on the allele (natural selection). Resistance genes on plasmids can also spread between bacteria.",
      "Hospital-acquired infections (e.g. MRSA, C. difficile) spread easily where many sick people and antibiotics are concentrated.",
      "Reducing spread: hand washing, isolating patients, cleaning, and prescribing antibiotics only when needed and finishing courses.",
      "Core practical: effect of antibiotics on bacterial growth uses antibiotic-soaked discs on an agar lawn; larger zones of inhibition mean more effective antibiotics."
    ],
    terms: ["bactericidal", "bacteriostatic", "antibiotic resistance", "mutation", "plasmid", "MRSA", "hospital-acquired infection"],
    examiner: ["mutation gives resistance allele", "antibiotic acts as a selection pressure", "resistant bacteria survive and reproduce", "allele frequency increases", "plasmids transferred between bacteria"],
    mistake: "Saying bacteria 'become resistant' or 'build up immunity' because of the antibiotic. The mutation already exists; the antibiotic selects for it.",
    questions: [
      { q: "Explain how a population of bacteria becomes resistant to an antibiotic.", marks: 4,
        ms: ["random mutation produces resistance allele", "antibiotic kills non-resistant bacteria", "resistant bacteria survive and reproduce", "pass on the allele / allele frequency increases", "resistance genes may spread on plasmids"] },
      { q: "Suggest two hospital practices that reduce the spread of antibiotic-resistant bacteria.", marks: 2,
        ms: ["hand washing / hand gel", "isolating infected patients", "only prescribing antibiotics when needed", "screening patients on admission / cleaning surfaces"] }
    ]
  },
  "bio-t6.8": {
    title: "The evolutionary race between pathogen and host",
    notes: [
      "Hosts evolve defences, and pathogens evolve ways around them. Each side acts as a selection pressure on the other.",
      "Pathogen strategies: antigenic variation (changing surface antigens, e.g. influenza and HIV), so memory cells no longer recognise them; hiding inside host cells (e.g. TB inside macrophages); suppressing the immune system (HIV kills T helper cells).",
      "Host adaptations: varied immune genes in the population, so some individuals resist new strains.",
      "Antigenic variation is why new flu vaccines are needed each year."
    ],
    terms: ["evolutionary race", "antigenic variation", "selection pressure", "co-evolution"],
    examiner: ["antigens change so memory cells / antibodies no longer complementary", "pathogen hides inside host cells", "HIV destroys T helper cells"],
    mistake: "Thinking vaccines stop working because the person loses memory cells. Usually the pathogen's antigens have changed.",
    questions: [
      { q: "Explain why a new influenza vaccine is needed every year.", marks: 3,
        ms: ["influenza virus mutates frequently", "its antigens change / antigenic variation", "memory cells / antibodies from old vaccine are not complementary to the new antigens"] },
      { q: "Describe two ways Mycobacterium tuberculosis avoids the immune system.", marks: 2,
        ms: ["survives inside macrophages after being engulfed", "thick waxy cell wall resists digestion", "lies dormant inside tubercles", "suppresses antigen presentation"] }
    ]
  }
});
/* END: bio-u4 */

/* LESSONS: bio-u5 */
Object.assign(LESSONS, {
  /* ===================== Biology Unit 5, Topic 7: Respiration, Muscles and the Internal Environment ===================== */
  "bio-t7.0": {
    title: "Glycolysis, the link reaction and the Krebs cycle",
    notes: [
      "Glycolysis happens in the cytoplasm. Glucose is phosphorylated using 2 ATP, then split into two triose phosphate molecules. These are oxidised to two pyruvate. Net yield per glucose: 2 ATP and 2 reduced NAD.",
      "Link reaction (mitochondrial matrix): pyruvate is decarboxylated (CO2 removed) and dehydrogenated (reduced NAD formed), forming an acetyl group that combines with coenzyme A to make acetyl CoA.",
      "Krebs cycle (matrix): acetyl CoA (2C) combines with oxaloacetate (4C) to form citrate (6C). Citrate is decarboxylated and dehydrogenated in steps, regenerating oxaloacetate.",
      "Per turn of the Krebs cycle: 2 CO2, 3 reduced NAD, 1 reduced FAD and 1 ATP (by substrate-level phosphorylation). The cycle turns twice per glucose.",
      "The main purpose of the link reaction and Krebs cycle is to produce reduced NAD and reduced FAD, which carry hydrogen to oxidative phosphorylation."
    ],
    terms: ["glycolysis", "phosphorylation", "triose phosphate", "pyruvate", "link reaction", "acetyl CoA", "Krebs cycle", "decarboxylation", "dehydrogenation", "NAD", "FAD"],
    examiner: ["glucose phosphorylated using ATP", "net 2 ATP from glycolysis", "pyruvate decarboxylated and dehydrogenated", "acetyl CoA combines with oxaloacetate", "reduced NAD / FAD produced"],
    mistake: "Saying glycolysis happens in the mitochondria. It happens in the cytoplasm; only pyruvate enters the mitochondrion.",
    questions: [
      { q: "Describe what happens in the link reaction.", marks: 3,
        ms: ["pyruvate enters the mitochondrial matrix", "decarboxylated / CO2 removed and dehydrogenated / NAD reduced", "acetyl group combines with coenzyme A to form acetyl CoA"] },
      { q: "Explain why the Krebs cycle is described as a cycle.", marks: 2,
        ms: ["oxaloacetate is regenerated at the end", "so it can combine with another acetyl CoA"] }
    ]
  },
  "bio-t7.1": {
    title: "Oxidative phosphorylation and chemiosmosis",
    notes: [
      "Reduced NAD and reduced FAD deliver hydrogen atoms to the electron transport chain on the inner mitochondrial membrane (cristae).",
      "Hydrogen atoms split into protons (H+) and electrons. Electrons pass along a chain of carriers, losing energy at each step.",
      "The energy is used to pump protons from the matrix into the intermembrane space, creating a proton concentration (electrochemical) gradient.",
      "Chemiosmosis: protons diffuse back into the matrix through ATP synthase, which uses the energy to make ATP from ADP and Pi.",
      "Oxygen is the final electron acceptor. It combines with electrons and protons to form water. Without oxygen, the chain stops and reduced NAD cannot be reoxidised.",
      "Cristae are highly folded, giving a large surface area for electron carriers and ATP synthase."
    ],
    terms: ["electron transport chain", "intermembrane space", "proton gradient", "chemiosmosis", "ATP synthase", "final electron acceptor", "cristae"],
    examiner: ["electrons pass along carriers releasing energy", "protons pumped into intermembrane space", "protons diffuse through ATP synthase", "oxygen is the final electron acceptor, forming water"],
    mistake: "Saying oxygen is needed to 'make ATP' directly. Its role is to accept electrons and protons so the chain keeps running.",
    questions: [
      { q: "Describe how ATP is produced by chemiosmosis.", marks: 4,
        ms: ["electrons passed along electron transport chain", "energy released used to pump protons into intermembrane space", "proton gradient formed", "protons diffuse back through ATP synthase", "energy used to make ATP from ADP and Pi"] },
      { q: "Cyanide stops the last carrier passing electrons to oxygen. Explain why this stops ATP production by oxidative phosphorylation.", marks: 3,
        ms: ["electrons cannot pass to oxygen so the chain stops", "no energy to pump protons / no proton gradient", "so no protons flow through ATP synthase"] }
    ]
  },
  "bio-t7.2": {
    title: "Anaerobic respiration and respirometers",
    notes: [
      "Without oxygen, oxidative phosphorylation stops. In animals, pyruvate is reduced to lactate using reduced NAD. This regenerates NAD so glycolysis can continue, making 2 ATP per glucose.",
      "Lactate is carried to the liver and converted back to pyruvate or glucose. The extra oxygen needed afterwards is the oxygen debt (excess post-exercise oxygen consumption).",
      "In plants and yeast, pyruvate is converted to ethanol and carbon dioxide.",
      "Respiratory quotient: RQ = CO2 produced ÷ O2 used. Carbohydrate gives RQ of 1.0, lipids about 0.7, proteins about 0.9.",
      "Core practical: a respirometer measures oxygen uptake. Organisms are in a sealed tube with soda lime (absorbs CO2). As they use oxygen, the volume of gas falls and the coloured liquid in the capillary tube moves towards them. Volume = πr² × distance moved. A control tube with glass beads of equal volume compensates for temperature and pressure changes."
    ],
    terms: ["anaerobic respiration", "lactate", "oxygen debt", "respiratory quotient", "respirometer", "soda lime"],
    examiner: ["reduced NAD reoxidised so glycolysis continues", "soda lime absorbs CO2", "fall in volume due to O2 uptake", "control tube with glass beads", "volume = πr²h"],
    mistake: "Saying anaerobic respiration produces no ATP. It produces 2 ATP per glucose from glycolysis.",
    questions: [
      { q: "Explain why lactate production allows ATP to be made without oxygen.", marks: 2,
        ms: ["pyruvate reduced to lactate using reduced NAD, so NAD regenerated", "NAD needed for glycolysis to continue, producing ATP"] },
      { q: "In a respirometer the liquid moved 25 mm in 10 minutes in a capillary of radius 0.5 mm. Calculate the rate of oxygen uptake in mm³ per minute.", marks: 2,
        ms: ["volume = π × 0.5² × 25 = 19.6 mm³", "÷ 10 = 1.96 mm³ per minute"] }
    ]
  },
  "bio-t7.3": {
    title: "Muscles and the sliding filament theory",
    notes: [
      "Skeletal muscle is made of muscle fibres containing myofibrils, which are divided into sarcomeres. Thick filaments are myosin; thin filaments are actin.",
      "A nerve impulse causes calcium ions to be released from the sarcoplasmic reticulum.",
      "Calcium ions bind to troponin, which moves tropomyosin away from the myosin-binding sites on actin.",
      "Myosin heads bind to actin, forming cross-bridges. The heads tilt (power stroke), pulling actin towards the centre of the sarcomere, and ADP and Pi are released.",
      "ATP binds to the myosin head, causing it to detach. ATP is hydrolysed, and the head returns to its original position ready to bind again.",
      "During contraction, the sarcomere, I band and H zone shorten; the A band stays the same length.",
      "Slow twitch fibres: many mitochondria, much myoglobin, good blood supply, aerobic, resist fatigue (endurance). Fast twitch: fewer mitochondria, more anaerobic, contract fast and powerfully but tire quickly."
    ],
    terms: ["sarcomere", "actin", "myosin", "troponin", "tropomyosin", "cross-bridge", "power stroke", "sarcoplasmic reticulum", "slow / fast twitch"],
    examiner: ["calcium ions bind to troponin", "tropomyosin moves, exposing binding sites", "myosin heads bind to actin / cross-bridges", "ATP needed to detach myosin head", "I band and H zone shorten, A band unchanged"],
    mistake: "Saying the filaments themselves shorten. They slide past each other; the filaments stay the same length.",
    questions: [
      { q: "Describe the role of calcium ions and ATP in muscle contraction.", marks: 4,
        ms: ["calcium ions bind to troponin", "tropomyosin moves to expose binding sites on actin", "myosin heads bind / cross-bridges form", "ATP binds so myosin head detaches", "ATP hydrolysis re-cocks the head"] },
      { q: "Explain why slow twitch fibres are suited to endurance.", marks: 3,
        ms: ["many mitochondria for aerobic respiration", "much myoglobin stores oxygen", "good capillary supply", "so less lactate / resist fatigue"] }
    ]
  },
  "bio-t7.4": {
    title: "Control of heart rate and ECGs",
    notes: [
      "Heart muscle is myogenic: it contracts without nerve impulses.",
      "The sinoatrial node (SAN), the pacemaker in the right atrium wall, sends waves of electrical activity across both atria, which contract.",
      "A layer of non-conducting tissue stops the wave reaching the ventricles directly. The atrioventricular node (AVN) delays it briefly, so the atria finish emptying.",
      "The wave travels down the bundle of His and into Purkyne fibres in the ventricle walls, so ventricles contract from the apex upwards, pushing blood into the arteries.",
      "The cardiovascular centre in the medulla changes heart rate: sympathetic nerves increase SAN rate; the vagus (parasympathetic) nerve decreases it. Inputs come from chemoreceptors (CO2, pH) and baroreceptors (pressure).",
      "An ECG shows electrical activity: P wave (atrial depolarisation), QRS complex (ventricular depolarisation), T wave (ventricular repolarisation). Heart rate = 60 ÷ time for one beat in seconds."
    ],
    terms: ["myogenic", "SAN", "AVN", "bundle of His", "Purkyne fibres", "cardiovascular centre", "sympathetic", "parasympathetic", "ECG", "P wave", "QRS", "T wave"],
    examiner: ["SAN initiates wave of excitation", "non-conducting tissue between atria and ventricles", "AVN delay allows atria to empty", "Purkyne fibres, ventricles contract from base / apex upwards"],
    mistake: "Saying the brain starts each heartbeat. The SAN does; the brain only changes the rate.",
    questions: [
      { q: "Explain how the heartbeat is coordinated so that the ventricles contract after the atria.", marks: 4,
        ms: ["SAN sends wave of excitation across atria", "non-conducting tissue prevents direct spread to ventricles", "AVN delays the impulse so atria empty first", "impulse passes down bundle of His / Purkyne fibres", "ventricles contract from the apex upwards"] },
      { q: "On an ECG, one heartbeat takes 0.75 s. Calculate the heart rate.", marks: 1, ms: ["60 ÷ 0.75 = 80 beats per minute"] }
    ]
  },
  "bio-t7.5": {
    title: "Breathing, tidal volume and VO2 max",
    notes: [
      "The ventilation centre in the medulla controls breathing. During exercise, CO2 rises and blood pH falls. Chemoreceptors in the medulla, aorta and carotid arteries detect this and send impulses to the ventilation centre, which increases the rate and depth of breathing.",
      "Tidal volume: the volume of air breathed in or out in one normal breath (about 0.5 dm³ at rest).",
      "Vital capacity: the maximum volume that can be breathed out after a maximum breath in.",
      "Ventilation rate = tidal volume × breathing rate.",
      "VO2 max: the maximum rate of oxygen uptake during exercise. It is higher in trained athletes.",
      "Core practical: a spirometer records breathing as a trace. Soda lime absorbs CO2, so the trace slopes downward as oxygen is used. The slope gives oxygen consumption. Safety: disinfect mouthpiece, use medical grade oxygen, stop if dizzy, and do not use with asthma."
    ],
    terms: ["ventilation centre", "chemoreceptors", "tidal volume", "vital capacity", "ventilation rate", "VO2 max", "spirometer"],
    examiner: ["increased CO2 / decreased pH detected by chemoreceptors", "impulses to ventilation centre in medulla", "increased rate and depth", "soda lime absorbs CO2 so trace falls as O2 used"],
    mistake: "Saying low oxygen is the main trigger for faster breathing in exercise. The main stimulus is rising CO2 / falling pH.",
    questions: [
      { q: "Explain how breathing rate increases during exercise.", marks: 4,
        ms: ["more CO2 produced by respiration", "blood pH falls", "detected by chemoreceptors (medulla / aortic / carotid bodies)", "impulses sent to the ventilation centre in the medulla", "more impulses to intercostal muscles and diaphragm"] },
      { q: "A person has a tidal volume of 0.6 dm³ and a breathing rate of 15 per minute. Calculate their ventilation rate.", marks: 1, ms: ["0.6 × 15 = 9 dm³ per minute"] }
    ]
  },
  "bio-t7.6": {
    title: "Homeostasis and thermoregulation",
    notes: [
      "Homeostasis keeps the internal environment (temperature, blood glucose, water potential, pH) within narrow limits so enzymes and cells work properly.",
      "Negative feedback: a change from the set point is detected by receptors, and effectors reverse the change. Positive feedback amplifies a change (e.g. oxytocin in childbirth).",
      "Thermoregulation: temperature receptors in the skin and hypothalamus detect changes; the hypothalamus coordinates responses.",
      "Too hot: vasodilation of arterioles near the skin (more heat lost by radiation), sweating (evaporation removes heat), hairs lie flat, lower metabolic rate.",
      "Too cold: vasoconstriction, shivering (muscle contraction releases heat), hairs raised to trap air, higher metabolic rate (thyroxine and adrenaline), behavioural changes."
    ],
    terms: ["homeostasis", "negative feedback", "positive feedback", "hypothalamus", "vasodilation", "vasoconstriction", "set point"],
    examiner: ["detected by thermoreceptors / hypothalamus", "arterioles dilate / constrict", "evaporation of sweat removes heat", "shivering releases heat from respiration", "negative feedback restores to set point"],
    mistake: "Saying capillaries move closer to the skin. Capillaries do not move; arterioles dilate or constrict to change blood flow.",
    questions: [
      { q: "Explain how the body responds to a rise in core temperature.", marks: 4,
        ms: ["detected by thermoreceptors in hypothalamus", "vasodilation of arterioles supplying skin capillaries", "more heat lost by radiation", "sweat glands secrete sweat", "evaporation of sweat removes heat"] },
      { q: "Explain what is meant by negative feedback.", marks: 2,
        ms: ["a change from the set point is detected", "effectors bring about a response that reverses the change / returns to set point"] }
    ]
  },
  "bio-t7.7": {
    title: "The kidney",
    notes: [
      "The nephron is the functional unit of the kidney. Blood enters the glomerulus via the afferent arteriole and leaves via the narrower efferent arteriole, so pressure is high.",
      "Ultrafiltration: high pressure forces small molecules (water, glucose, urea, ions, amino acids) through the capillary endothelium, basement membrane and podocytes into Bowman's capsule. Large proteins and blood cells stay in the blood.",
      "Selective reabsorption in the proximal convoluted tubule: all glucose and amino acids and much water and ions are reabsorbed. Cells have microvilli and many mitochondria for active transport (co-transport with sodium).",
      "Loop of Henle: the ascending limb actively pumps sodium and chloride ions out into the medulla, lowering its water potential. Water leaves the descending limb by osmosis. This lets the kidney make concentrated urine.",
      "ADH (antidiuretic hormone): when blood water potential is low, osmoreceptors in the hypothalamus detect it and the posterior pituitary releases ADH. ADH makes the collecting duct walls more permeable to water (aquaporins inserted), so more water is reabsorbed and urine is more concentrated."
    ],
    terms: ["nephron", "glomerulus", "Bowman's capsule", "ultrafiltration", "selective reabsorption", "proximal convoluted tubule", "loop of Henle", "collecting duct", "ADH", "aquaporins", "osmoreceptors"],
    examiner: ["efferent arteriole narrower so high hydrostatic pressure", "small molecules filtered, proteins remain", "glucose reabsorbed by active transport / co-transport", "low water potential in medulla", "ADH increases permeability of collecting duct, aquaporins"],
    mistake: "Saying ADH makes you produce more urine. ADH means 'anti-diuretic': it reduces urine volume.",
    questions: [
      { q: "Explain how ADH reduces water loss when you are dehydrated.", marks: 4,
        ms: ["osmoreceptors in hypothalamus detect low blood water potential", "posterior pituitary releases ADH", "ADH makes collecting duct more permeable / aquaporins inserted", "more water reabsorbed by osmosis", "small volume of concentrated urine"] },
      { q: "Explain why glucose is not normally found in urine.", marks: 2,
        ms: ["all glucose is reabsorbed in the proximal convoluted tubule", "by active transport / co-transport with sodium ions"] }
    ]
  },
  "bio-t7.8": {
    title: "Exercise, health and performance-enhancing drugs",
    notes: [
      "Moderate exercise reduces risk of CVD, type 2 diabetes and obesity, and improves the immune system. Too much exercise can damage joints (wear and tear, osteoarthritis) and may suppress the immune system.",
      "Damaged joints can be treated with keyhole surgery (smaller cuts, faster recovery, less infection risk) and prosthetics (e.g. artificial knee joints).",
      "Performance-enhancing drugs include anabolic steroids (increase muscle growth), erythropoietin (EPO, increases red blood cells), and creatine (increases short-burst energy).",
      "Arguments against their use: unfair advantage, health risks (e.g. EPO thickens blood, steroids damage the liver and heart), and pressure on others to use them.",
      "Arguments for: athletes' own choice, and some argue it would level the playing field if allowed openly. Ethical frameworks include rights (personal freedom) and consequences (harm caused)."
    ],
    terms: ["keyhole surgery", "prosthesis", "anabolic steroids", "EPO", "performance-enhancing drugs", "ethics"],
    examiner: ["EPO increases red blood cell production so more oxygen to muscles", "increases blood viscosity / risk of clots", "steroids increase protein synthesis / muscle mass", "unfair / health risks"],
    mistake: "Giving only one side in an ethics question. Give arguments for and against.",
    questions: [
      { q: "Explain how EPO could improve an athlete's performance, and give one health risk.", marks: 3,
        ms: ["EPO increases production of red blood cells", "more oxygen carried to muscles / more aerobic respiration / delays fatigue", "blood more viscous so higher risk of clots / stroke / heart attack"] },
      { q: "Give two advantages of keyhole surgery over open surgery for knee injuries.", marks: 2,
        ms: ["smaller incisions so less blood loss / scarring", "faster recovery / shorter hospital stay", "lower infection risk / less pain"] }
    ]
  },

  /* ===================== Biology Unit 5, Topic 8: Coordination, Response and Gene Technology ===================== */
  "bio-t8.0": {
    title: "Neurones and the action potential",
    notes: [
      "Neurones carry electrical impulses. Motor neurones have a cell body, dendrites, and a long axon, often wrapped in a myelin sheath made by Schwann cells with gaps called nodes of Ranvier.",
      "Resting potential (about −70 mV): the sodium-potassium pump moves 3 Na+ out and 2 K+ in. The membrane is more permeable to K+, which diffuses out. The inside is negative relative to the outside: the membrane is polarised.",
      "Depolarisation: a stimulus opens voltage-gated sodium channels. Na+ diffuses in, making the inside positive (about +40 mV).",
      "Repolarisation: sodium channels close and voltage-gated potassium channels open. K+ diffuses out, making the inside negative again. Hyperpolarisation briefly overshoots below resting potential.",
      "Refractory period: sodium channels cannot reopen for a short time, so impulses travel in one direction and are separate.",
      "Saltatory conduction: in myelinated neurones, depolarisation only occurs at nodes of Ranvier, so impulses jump from node to node and travel faster. Larger axon diameter also increases speed.",
      "All-or-nothing: an action potential only happens if the threshold is reached, and it is always the same size. A stronger stimulus causes more frequent impulses."
    ],
    terms: ["resting potential", "sodium-potassium pump", "depolarisation", "repolarisation", "voltage-gated channel", "threshold", "refractory period", "myelin", "saltatory conduction"],
    examiner: ["sodium ions diffuse in through voltage-gated channels", "potassium ions diffuse out", "refractory period", "impulse jumps between nodes of Ranvier", "all-or-nothing"],
    mistake: "Saying ions are 'pumped' during an action potential. During depolarisation and repolarisation they diffuse through channels; the pump maintains resting potential.",
    questions: [
      { q: "Describe how an action potential is produced and how the membrane returns to resting potential.", marks: 4,
        ms: ["stimulus opens voltage-gated sodium channels", "sodium ions diffuse in, depolarisation / inside becomes positive", "sodium channels close, potassium channels open", "potassium ions diffuse out, repolarisation", "sodium-potassium pump restores resting potential"] },
      { q: "Explain why impulses travel faster along myelinated axons.", marks: 2,
        ms: ["myelin insulates / depolarisation only at nodes of Ranvier", "impulse jumps from node to node / saltatory conduction"] }
    ]
  },
  "bio-t8.1": {
    title: "Synapses and drugs",
    notes: [
      "An action potential arrives at the presynaptic knob and opens voltage-gated calcium channels. Calcium ions diffuse in.",
      "Calcium causes vesicles containing neurotransmitter (e.g. acetylcholine) to fuse with the presynaptic membrane and release it into the synaptic cleft by exocytosis.",
      "Neurotransmitter diffuses across the cleft and binds to complementary receptors on the postsynaptic membrane, opening sodium channels. If enough sodium enters to reach threshold, a new action potential starts.",
      "Neurotransmitter is then broken down (e.g. acetylcholinesterase breaks down acetylcholine) or taken back up, so the signal stops.",
      "Synapses make transmission one-way and allow summation and inhibition.",
      "Drugs can mimic neurotransmitters, block receptors, stop breakdown or reuptake, or change release. For example, MDMA increases serotonin in the cleft by blocking reuptake; some antidepressants (SSRIs) block serotonin reuptake."
    ],
    terms: ["presynaptic", "postsynaptic", "synaptic cleft", "neurotransmitter", "acetylcholine", "acetylcholinesterase", "reuptake", "summation"],
    examiner: ["calcium ions enter the presynaptic knob", "vesicles fuse with membrane, exocytosis", "neurotransmitter diffuses across cleft", "binds to complementary receptors", "sodium ions enter, depolarisation", "neurotransmitter broken down / reabsorbed"],
    mistake: "Saying the impulse 'jumps' across the synapse. It is carried by a chemical (neurotransmitter) diffusing across.",
    questions: [
      { q: "Describe how an impulse is transmitted across a synapse.", marks: 4,
        ms: ["action potential causes calcium ions to enter the presynaptic knob", "vesicles fuse with presynaptic membrane, releasing neurotransmitter", "neurotransmitter diffuses across the cleft", "binds to receptors on postsynaptic membrane", "sodium ions enter, depolarising the postsynaptic membrane"] },
      { q: "Explain why a drug that inhibits acetylcholinesterase causes continuous muscle contraction.", marks: 2,
        ms: ["acetylcholine not broken down so remains bound to receptors", "postsynaptic membrane stays depolarised / continuous impulses to the muscle"] }
    ]
  },
  "bio-t8.2": {
    title: "Photoreceptors and the pupil reflex",
    notes: [
      "Rod cells in the retina detect dim light, in black and white. Cones detect colour and work in bright light.",
      "Rods contain rhodopsin. Light breaks rhodopsin into retinal and opsin (bleaching).",
      "In the dark, rods have sodium channels open, so they are depolarised and release an inhibitory neurotransmitter (glutamate) onto bipolar cells.",
      "When light bleaches rhodopsin, a pathway closes the sodium channels, the rod hyperpolarises and stops releasing glutamate. The bipolar cell is no longer inhibited, depolarises, and triggers an action potential in a ganglion cell (optic nerve).",
      "Several rods connect to one bipolar cell, giving high sensitivity (summation) but low resolution.",
      "Pupil reflex: bright light is detected by the retina, impulses pass via a sensory neurone to the brain (midbrain) and back via a motor neurone. Circular muscles of the iris contract and radial muscles relax, so the pupil constricts. This protects the retina."
    ],
    terms: ["rod", "cone", "rhodopsin", "retinal", "opsin", "bipolar cell", "ganglion cell", "hyperpolarisation", "pupil reflex", "iris"],
    examiner: ["light breaks down rhodopsin", "sodium channels close / rod hyperpolarised", "less glutamate released", "bipolar cell depolarises", "circular muscles contract, radial muscles relax"],
    mistake: "Saying light depolarises the rod. In rods, light causes hyperpolarisation.",
    questions: [
      { q: "Describe how light falling on a rod cell leads to an action potential in the optic nerve.", marks: 4,
        ms: ["light breaks rhodopsin into retinal and opsin", "sodium ion channels close / rod hyperpolarises", "rod stops releasing inhibitory neurotransmitter (glutamate)", "bipolar cell depolarises", "action potential in ganglion / optic nerve neurone"] },
      { q: "Describe the pupil reflex in response to bright light.", marks: 3,
        ms: ["light detected by retina / photoreceptors", "impulse via sensory neurone to brain, then motor neurone to iris", "circular muscles contract and radial muscles relax, pupil constricts"] }
    ]
  },
  "bio-t8.3": {
    title: "Plant responses: phytochrome and auxins",
    notes: [
      "Phytochrome is a plant pigment with two forms: Pr absorbs red light (660 nm) and changes to Pfr; Pfr absorbs far-red light (730 nm) and changes back to Pr. Pfr slowly converts to Pr in the dark.",
      "Pfr is the active form. It affects transcription of genes, controlling germination, flowering (photoperiodism) and stem growth.",
      "Auxins such as IAA are made in shoot tips and diffuse down the shoot. They increase cell elongation in shoots by loosening cell walls (acidifying them).",
      "Phototropism: light on one side causes auxin to move to the shaded side. Cells there elongate more, so the shoot bends towards the light.",
      "In roots, high auxin concentration inhibits elongation, so roots bend the other way in gravitropism."
    ],
    terms: ["phytochrome", "Pr", "Pfr", "photoperiodism", "auxin", "IAA", "cell elongation", "phototropism"],
    examiner: ["Pr converted to Pfr by red light", "Pfr is the active form", "auxin moves to the shaded side", "cells on shaded side elongate more", "shoot bends towards light"],
    mistake: "Saying light destroys auxin on the lit side. In the model you need for exams, auxin is redistributed to the shaded side.",
    questions: [
      { q: "Explain how a shoot bends towards light from one side.", marks: 3,
        ms: ["auxin / IAA made in shoot tip", "auxin moves / accumulates on the shaded side", "causes greater cell elongation on the shaded side, so the shoot bends towards the light"] },
      { q: "Explain how a flash of red light during the night can affect flowering.", marks: 2,
        ms: ["red light converts Pr to Pfr", "so Pfr levels rise, changing gene expression / switching on or off flowering"] }
    ]
  },
  "bio-t8.4": {
    title: "The brain, imaging and critical periods",
    notes: [
      "Cerebrum: two hemispheres, controls conscious thought, memory, language and voluntary actions. Cerebellum: balance and coordination of movement. Medulla oblongata: heart rate and breathing. Hypothalamus: temperature, water balance, links to the pituitary.",
      "CT scans use X-rays to give cross-sectional images. MRI uses magnetic fields and radio waves to give detailed images of soft tissue, without radiation.",
      "fMRI shows brain activity, because active areas receive more oxygenated blood. It is used to find which regions are used for tasks.",
      "Critical period: a time in early life when the nervous system needs certain stimuli to develop normally. Evidence: Hubel and Wiesel sutured one eye of kittens closed; after the critical period the kittens remained blind in that eye because synapses from it were lost.",
      "Ethical issues of animal research: animals suffer, but results can help understand human conditions (e.g. childhood cataracts). The 3Rs: replace, reduce, refine."
    ],
    terms: ["cerebrum", "cerebellum", "medulla", "hypothalamus", "CT", "MRI", "fMRI", "critical period", "visual cortex"],
    examiner: ["fMRI detects increased blood flow / oxygen to active areas", "MRI no ionising radiation", "critical period: stimulation needed for synapses / neurones to develop", "unused synapses lost"],
    mistake: "Saying MRI shows brain activity. Plain MRI shows structure; fMRI shows activity.",
    questions: [
      { q: "Explain how the kitten experiments provided evidence for a critical period in visual development.", marks: 3,
        ms: ["one eye deprived of light during early life", "after the critical period the kitten could not see with that eye", "neurones / synapses from that eye did not develop / were lost, so stimulation is needed during a critical period"] },
      { q: "Give one advantage of MRI over CT scanning.", marks: 1, ms: ["no ionising radiation / better detail of soft tissue"] }
    ]
  },
  "bio-t8.5": {
    title: "Core practical: habituation in snails",
    notes: [
      "Habituation is learning to ignore a repeated stimulus that is not harmful, so energy is not wasted on unnecessary responses.",
      "Mechanism: with repeated stimulation, fewer calcium channels open in the presynaptic knob, so less neurotransmitter is released and the postsynaptic neurone is less likely to fire.",
      "Method: let a snail acclimatise on a clean surface. Touch it gently on the head with a cotton bud and time how long its tentacles take to re-emerge. Repeat at fixed intervals (e.g. every 1 minute) for 10 or more touches.",
      "Expected result: the time to re-emerge decreases as the snail habituates.",
      "Control: same pressure of touch, same place, same interval, same temperature and humidity. Use several snails and take a mean.",
      "Ethics: handle snails gently, keep them moist, return them to their habitat."
    ],
    terms: ["habituation", "stimulus", "acclimatise", "calcium channels", "neurotransmitter"],
    examiner: ["fewer calcium ions enter presynaptic knob", "less neurotransmitter released", "time for tentacles to re-emerge decreases", "same force / same position / same interval"],
    mistake: "Calling habituation a reflex or fatigue. It is a simple form of learning, caused by changes at the synapse.",
    questions: [
      { q: "Explain the neurological basis of habituation.", marks: 3,
        ms: ["repeated stimulation reduces calcium ion entry into the presynaptic knob", "less neurotransmitter released", "so fewer action potentials in postsynaptic neurone / weaker response"] },
      { q: "Suggest two variables to control when investigating habituation in snails.", marks: 2,
        ms: ["force / pressure of touch", "position of touch", "time interval between touches", "temperature", "size / species of snail"] }
    ]
  },
  "bio-t8.6": {
    title: "Hormones, transcription factors and epigenetics",
    notes: [
      "Hormones are chemical messengers secreted by endocrine glands into the blood. They act on target cells with specific receptors.",
      "Peptide hormones (e.g. adrenaline, insulin) cannot cross the membrane. They bind to receptors on the surface, activating a second messenger such as cyclic AMP inside the cell.",
      "Steroid hormones (e.g. oestrogen) are lipid-soluble and diffuse through the membrane. They bind to receptors inside the cell, and the hormone-receptor complex acts as a transcription factor, switching genes on.",
      "Epigenetics: changes in gene expression without changes to the DNA base sequence. DNA methylation (adding methyl groups to cytosine) usually silences genes. Histone modification changes how tightly DNA is wound: acetylation loosens it, making genes easier to transcribe.",
      "Epigenetic marks can be affected by environment (diet, stress) and some can be passed on to offspring."
    ],
    terms: ["hormone", "target cell", "second messenger", "cyclic AMP", "steroid hormone", "transcription factor", "epigenetics", "methylation", "histone acetylation"],
    examiner: ["steroid hormone diffuses through membrane", "hormone-receptor complex acts as transcription factor", "methylation prevents transcription", "acetylation of histones allows transcription", "no change in base sequence"],
    mistake: "Saying epigenetic changes are mutations. The base sequence does not change.",
    questions: [
      { q: "Explain how oestrogen can cause a gene to be expressed.", marks: 3,
        ms: ["oestrogen is lipid-soluble and diffuses through the cell membrane", "binds to a receptor in the cytoplasm / nucleus", "complex acts as a transcription factor, binding to DNA and starting transcription"] },
      { q: "Explain how DNA methylation can switch off a gene.", marks: 2,
        ms: ["methyl groups added to DNA (cytosine)", "prevents transcription factors / RNA polymerase binding, so gene not transcribed"] }
    ]
  },
  "bio-t8.7": {
    title: "Brain chemistry: Parkinson's and depression",
    notes: [
      "Parkinson's disease: neurones in the brain that make dopamine die. Less dopamine means less control of movement: tremors, stiffness and slow movement.",
      "Treatments: L-dopa (a precursor converted to dopamine in the brain, because dopamine cannot cross the blood-brain barrier), dopamine agonists that mimic dopamine, and drugs that stop dopamine breakdown. Gene therapy and stem cell transplants are being researched.",
      "Depression is linked to low levels of serotonin.",
      "SSRIs (selective serotonin reuptake inhibitors) block the reuptake of serotonin into the presynaptic neurone, so more stays in the synaptic cleft to stimulate postsynaptic receptors.",
      "MDMA (ecstasy) increases serotonin in the synapse by stopping reuptake and causing more release, giving mood effects; it can cause harmful side effects such as overheating and dehydration.",
      "The Human Genome Project allows drugs to be designed for people with particular alleles (personalised medicine)."
    ],
    terms: ["dopamine", "Parkinson's disease", "L-dopa", "dopamine agonist", "serotonin", "SSRI", "reuptake", "MDMA"],
    examiner: ["loss of dopamine-secreting neurones", "L-dopa converted to dopamine", "SSRIs block reuptake so serotonin stays in cleft longer", "more postsynaptic receptors stimulated"],
    mistake: "Saying SSRIs make the brain produce more serotonin. They stop it being removed from the cleft.",
    questions: [
      { q: "Explain how SSRIs can relieve the symptoms of depression.", marks: 3,
        ms: ["block serotonin reuptake proteins on the presynaptic membrane", "serotonin stays in the synaptic cleft for longer / higher concentration", "more binding to postsynaptic receptors / more impulses"] },
      { q: "Explain why patients with Parkinson's disease are given L-dopa rather than dopamine.", marks: 2,
        ms: ["dopamine cannot cross the blood-brain barrier", "L-dopa can, and is converted to dopamine in the brain"] }
    ]
  },
  "bio-t8.8": {
    title: "Gene technology",
    notes: [
      "Recombinant DNA: DNA from two different sources joined together.",
      "Steps: cut the gene from DNA with a restriction enzyme (or make it from mRNA with reverse transcriptase). Cut a plasmid with the same restriction enzyme, so the sticky ends are complementary. Join them with DNA ligase. Put the recombinant plasmid into bacteria (transformation). Identify transformed cells using marker genes (e.g. antibiotic resistance or fluorescence).",
      "Other vectors: viruses, and in plants Agrobacterium tumefaciens or a gene gun.",
      "Uses: producing human insulin in bacteria; GM crops that are pest-resistant (Bt toxin) or herbicide-tolerant; Golden Rice with extra vitamin A precursor.",
      "Benefits: higher yields, less pesticide, more nutritious food, medicines. Concerns: genes spreading to wild relatives, effects on non-target insects, reduced biodiversity, corporate control of seed, and long-term health effects being unknown."
    ],
    terms: ["recombinant DNA", "restriction enzyme", "sticky ends", "DNA ligase", "plasmid", "vector", "transformation", "marker gene", "GM organism"],
    examiner: ["same restriction enzyme cuts gene and plasmid", "complementary sticky ends", "DNA ligase joins sugar-phosphate backbone", "marker genes identify transformed bacteria", "balanced benefits and risks"],
    mistake: "Saying ligase forms hydrogen bonds. Ligase forms phosphodiester bonds in the sugar-phosphate backbone.",
    questions: [
      { q: "Describe how a gene can be inserted into a bacterial plasmid.", marks: 4,
        ms: ["gene cut out with a restriction enzyme", "plasmid cut with the same restriction enzyme", "complementary sticky ends", "DNA ligase joins gene into plasmid", "plasmid taken up by bacteria / transformation"] },
      { q: "Evaluate the use of pest-resistant GM crops.", marks: 4,
        ms: ["higher yield / less crop lost", "less pesticide spraying, saving money / less environmental damage", "gene may transfer to wild plants / superweeds", "may harm non-target insects / reduce biodiversity", "pests may evolve resistance", "judgement"] }
    ]
  }
});
/* END: bio-u5 */

/* LESSONS: bio-u6 */
Object.assign(LESSONS, {
  /* ===================== Biology Unit 6: Practical Skills II ===================== */
  "bio-p2.0": {
    title: "The Unit 4 and 5 core practicals at a glance",
    notes: [
      "Unit 6 is a written paper testing practical skills from the Unit 4 and 5 core practicals, at a higher level than Unit 3: planning, statistics and deeper evaluation.",
      "Unit 4: chromatography of photosynthetic pigments; ecological sampling with quadrats and transects; effect of temperature on development (e.g. brine shrimp hatching); antibiotics and bacterial growth with aseptic technique; serial dilution and counting.",
      "Unit 5: respirometer and oxygen uptake; spirometer traces; habituation in snails; and any others listed in the specification (check the spec list).",
      "For each, learn the variables, apparatus, how each measurement is taken, controls, hazards, and the most likely errors.",
      "Practise turning raw data into processed values (rates, means, standard deviations) and stating what the processed data shows."
    ],
    terms: ["core practical", "planning", "statistical test", "evaluation"],
    examiner: ["specific apparatus named", "method gives measurable dependent variable", "controls with method of control", "hazard with precaution"],
    mistake: "Planning answers that only describe what you would change, not how you would measure the result. Always say what you measure, with what, and when.",
    questions: [
      { q: "In the respirometer practical, explain why the apparatus is left for several minutes with the tap open before readings are taken.", marks: 2,
        ms: ["allows apparatus / organisms to reach the water bath temperature / equilibrate", "so changes in volume are due to respiration, not temperature changes"] },
      { q: "Give two hazards when working with bacterial cultures and a precaution for each.", marks: 2,
        ms: ["pathogenic bacteria may grow: incubate at 25 °C / do not open sealed plates", "contamination of hands: wash hands / disinfect bench", "burns from Bunsen / inoculating loop: care when flaming"] }
    ]
  },
  "bio-p2.1": {
    title: "Planning an investigation",
    notes: [
      "Start with a testable hypothesis: what you predict, linked to a biological reason, e.g. 'As temperature increases up to 40 °C, the rate of respiration in yeast increases because enzymes gain kinetic energy.'",
      "A full plan includes: independent variable with range and intervals (at least five values); dependent variable and exactly how it is measured; at least three control variables and how each is controlled; a control experiment; repeats (at least three); a risk assessment.",
      "Also include a pilot study to find a suitable range and timing, and say how you will process the data (calculate means, plot a graph, carry out a statistical test).",
      "For fieldwork, describe random sampling (random number generator for coordinates) and sample size.",
      "For living organisms, note ethical points: minimise harm, return organisms to their habitat."
    ],
    terms: ["hypothesis", "null hypothesis", "pilot study", "range", "interval", "risk assessment"],
    examiner: ["hypothesis with biological reason", "how the dependent variable is measured, with units", "how each control variable is controlled", "pilot study", "repeats and means", "statistical test named"],
    mistake: "Listing control variables without saying how they are controlled. 'Temperature' alone scores less than 'temperature kept at 25 °C using a thermostatically controlled water bath'.",
    questions: [
      { q: "Plan an investigation into the effect of temperature on the rate of respiration in yeast. Give the key points of your plan.", marks: 6,
        ms: ["IV: temperature, at least five values, e.g. 20–60 °C in 10 °C steps, water bath", "DV: volume of CO2 / gas produced per minute, gas syringe / respirometer, or rate of methylene blue decolourisation", "control: concentration / volume of glucose solution", "control: mass / concentration of yeast", "control: pH with buffer / time acclimatised", "repeats at each temperature and mean", "control experiment, e.g. boiled yeast", "risk: hot water / glassware"] }
    ]
  },
  "bio-p2.2": {
    title: "Statistical tests",
    notes: [
      "Use a statistical test to decide whether results are significant or could be due to chance. State a null hypothesis: there is no difference / no correlation / no association.",
      "Choosing a test: Spearman's rank correlation for a relationship between two variables. Student's t-test for a difference between two means. Chi-squared for observed vs expected frequencies (e.g. genetics ratios, or categories).",
      "Compare the calculated value with the critical value at p = 0.05 with the correct degrees of freedom (or number of pairs).",
      "If the calculated value is greater than the critical value, reject the null hypothesis: the result is significant (less than 5% probability it is due to chance). If less, accept the null hypothesis.",
      "Standard deviation shows the spread of data around the mean. If error bars of ±2 standard deviations overlap, a difference may not be significant.",
      "Correlation still does not prove causation, even if significant."
    ],
    terms: ["null hypothesis", "significance", "p = 0.05", "critical value", "degrees of freedom", "Spearman's rank", "t-test", "chi-squared", "standard deviation"],
    examiner: ["null hypothesis stated", "compare calculated value with critical value at p = 0.05", "reject / accept null hypothesis", "less than 5% probability results due to chance"],
    mistake: "Saying the test 'proves' the hypothesis. It only shows whether the result is likely to be due to chance.",
    questions: [
      { q: "Name the statistical test you would use to find out whether there is a correlation between light intensity and the number of daisies per quadrat. Give a reason.", marks: 2,
        ms: ["Spearman's rank correlation coefficient", "testing for a correlation / relationship between two variables"] },
      { q: "A t-test gives t = 3.1. The critical value at p = 0.05 is 2.1. What should you conclude?", marks: 2,
        ms: ["calculated value greater than critical value, so reject the null hypothesis", "difference between means is significant / probability of being due to chance is less than 5%"] }
    ]
  },
  "bio-p2.3": {
    title: "Evaluating data and suggesting further work",
    notes: [
      "Evaluate the method: identify the biggest source of error (often the hardest measurement or an uncontrolled variable) and explain its effect on the results.",
      "Evaluate the data: is there a clear trend? Are there anomalies? Is the spread large? Do error bars or standard deviations overlap? Was a statistical test significant?",
      "Evaluate the conclusion: is it supported by the data across the whole range? Can it be extended beyond the range tested, or to other species? Usually not.",
      "Further work should be specific: test more values near the optimum, test a different organism, increase sample size, or measure a related variable.",
      "Validity: does the method actually measure what it claims, with all other variables controlled?"
    ],
    terms: ["validity", "reliability", "anomaly", "extrapolation", "limitations", "further work"],
    examiner: ["named limitation with effect on results", "overlapping error bars / SD so difference may not be significant", "cannot extrapolate beyond the range tested", "specific further investigation"],
    mistake: "Suggesting 'do more repeats' as the only improvement. It helps precision, but examiners usually want a fix to the main error.",
    questions: [
      { q: "A student concluded that a fertiliser increases growth in all plants, after testing one species. Evaluate this conclusion.", marks: 3,
        ms: ["only one species tested so cannot generalise to all plants", "need to check for significance / overlap in data", "need to test other species / range of concentrations before concluding"] }
    ]
  }
});
/* END: bio-u6 */

