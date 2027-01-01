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
      "Monosaccharides are single sugar units, e.g. glucose, fructose and galactose (all C₆H₁₂O₆). Glucose exists as α-glucose and β-glucose, which differ in the position of the OH group on carbon 1.",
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
    title: "Core practicals 1 and 2: sugars, starch and vitamin C",
    notes: [
      "Core practical 1 is semi-quantitative: you estimate how much reducing sugar or starch is present by comparing colours with a set of standards of known concentration.",
      "Reducing sugars (e.g. glucose, maltose): add an equal volume of Benedict's reagent and heat in a water bath at about 80–90 °C for a fixed time. The colour changes from blue through green, yellow and orange to brick red as the concentration rises, because more copper(II) ions are reduced to a red precipitate of copper(I) oxide.",
      "Colour standards: make a dilution series of glucose (e.g. 0, 0.1, 0.25, 0.5 and 1.0%) and test each in exactly the same way. Match the unknown to the nearest standard. A colorimeter (after removing the precipitate by filtering or centrifuging) is more objective: the less blue that remains, the more sugar was present.",
      "Starch: add a few drops of iodine in potassium iodide solution. The colour changes from orange-brown to blue-black. Compare the depth of colour with standards of known starch concentration.",
      "Control variables for CP1: the same volumes of sample and reagent, the same heating temperature and time, and the same lighting and observer (or use a colorimeter).",
      "Core practical 2, vitamin C: DCPIP is a blue dye that is decolourised by vitamin C. Put a fixed volume of DCPIP (e.g. 1 cm³) in a tube and add a vitamin C standard of known concentration drop by drop from a burette or syringe, swirling, until the blue just disappears. Record the volume. Repeat with the food or drink.",
      "Calculation: vitamin C concentration in the sample = (volume of standard needed ÷ volume of sample needed) × concentration of standard. The less sample needed, the more vitamin C it contains.",
      "Controls for CP2: the same volume and concentration of DCPIP, the same shaking, the end point judged against a white background, and repeats to give a mean. Use fresh samples, because vitamin C is oxidised over time and by heat."
    ],
    terms: ["Benedict's reagent", "reducing sugar", "colour standards", "semi-quantitative", "iodine solution", "DCPIP", "end point", "colorimeter"],
    examiner: ["heat with Benedict's in a water bath for a fixed time", "compare with colour standards of known concentration", "brick-red precipitate", "blue-black with iodine", "volume of standard ÷ volume of sample × concentration", "same volume and concentration of DCPIP"],
    mistake: "Thinking that needing more juice means more vitamin C. It is the opposite: if more juice is needed to decolourise the DCPIP, the juice contains less vitamin C.",
    questions: [
      { q: "2.5 cm³ of a 1.0 mg cm⁻³ vitamin C solution decolourised 1 cm³ of DCPIP. 5.0 cm³ of orange juice decolourised 1 cm³ of the same DCPIP. Calculate the vitamin C concentration of the juice.", marks: 2,
        ms: ["2.5 mg of vitamin C decolourises 1 cm³ DCPIP, so 5.0 cm³ of juice contains 2.5 mg", "2.5 ÷ 5.0 = 0.5 mg cm⁻³"] },
      { q: "Describe how colour standards could be used to estimate the concentration of glucose in a sample of fruit juice.", marks: 4,
        ms: ["make a dilution series of glucose solutions of known concentration", "add the same volume of Benedict's reagent to each standard and to the juice", "heat all in a water bath at the same temperature for the same time", "compare the colour of the juice with the standards / use a colorimeter, and match to the closest standard"] },
      { q: "Explain why a colorimeter gives a more valid result than judging the colour by eye.", marks: 2,
        ms: ["judging colour by eye is subjective / varies between people", "a colorimeter gives an objective, quantitative absorbance reading"] }
    ]
  },

  "bio-t1.11": {
    title: "Haemoglobin and oxygen transport",
    notes: [
      "Haemoglobin is a globular protein with quaternary structure: four polypeptide chains, each with a haem group containing an iron(II) ion. Each haem binds one oxygen molecule, so one haemoglobin carries up to four O₂.",
      "In the lungs the partial pressure of oxygen (pO₂) is high, so haemoglobin loads oxygen and becomes almost fully saturated. In respiring tissues pO₂ is low, so oxyhaemoglobin unloads (dissociates) oxygen.",
      "The oxygen dissociation curve is S-shaped (sigmoid). Binding the first O₂ changes the shape of the molecule, making it easier for the next ones to bind (cooperative binding). So a small fall in pO₂ on the steep part of the curve releases a lot of oxygen.",
      "The Bohr effect: a higher partial pressure of CO₂ (as in actively respiring tissue) lowers the affinity of haemoglobin for oxygen. The curve shifts to the right, so more oxygen is unloaded where it is needed.",
      "Fetal haemoglobin has a higher affinity for oxygen than adult haemoglobin, so its curve is to the left. At the low pO₂ in the placenta, oxygen moves from the mother's haemoglobin to the fetus's."
    ],
    terms: ["haemoglobin", "haem", "partial pressure (pO₂)", "saturation", "dissociation curve", "Bohr effect", "fetal haemoglobin", "affinity"],
    examiner: ["high partial pressure of oxygen in the lungs so haemoglobin loads oxygen", "carbon dioxide lowers the affinity of haemoglobin for oxygen", "curve shifts to the right", "more oxygen released to respiring tissues", "fetal haemoglobin has a higher affinity for oxygen"],
    mistake: "Saying the Bohr effect makes haemoglobin 'take up more oxygen'. More CO₂ lowers affinity, so more oxygen is released.",
    questions: [
      { q: "Explain how the Bohr effect helps supply oxygen to exercising muscle.", marks: 3,
        ms: ["muscle respires more, so the partial pressure of CO₂ rises", "this lowers the affinity of haemoglobin for oxygen / shifts the curve to the right", "so more oxygen is unloaded / dissociates at the muscle"] },
      { q: "Explain why fetal haemoglobin has a dissociation curve to the left of adult haemoglobin.", marks: 2,
        ms: ["fetal haemoglobin has a higher affinity for oxygen", "so it can take up oxygen from the mother's haemoglobin at the low partial pressure in the placenta"] }
    ]
  },

  "bio-t1.12": {
    title: "Antioxidants, studies and risk perception",
    notes: [
      "Antioxidants (e.g. vitamin C and vitamin E, and polyphenols in fruit and vegetables) react with free radicals and stop them damaging cells. Free radical damage to artery walls may contribute to atherosclerosis, so antioxidants may reduce the risk of cardiovascular disease.",
      "Evidence comes from studies, which must be judged. A valid study has a large, representative sample, a control group, controlled variables (e.g. age, sex, smoking), and results that can be repeated. Double-blind, placebo-controlled trials are best for testing a supplement.",
      "A correlation does not prove causation: people who eat more fruit may also exercise more and smoke less.",
      "People often misjudge risk. They overestimate risks that are rare, dramatic or outside their control (e.g. plane crashes) and underestimate common risks they choose (e.g. smoking, poor diet, lack of exercise).",
      "Risk can be expressed as a probability, or as relative risk: the risk in one group compared with another, e.g. smokers are about twice as likely to develop CVD."
    ],
    terms: ["antioxidant", "free radical", "placebo", "double-blind", "correlation", "causation", "relative risk"],
    examiner: ["large sample size", "control group / placebo", "control other variables such as age, sex, smoking", "correlation does not mean causation", "people overestimate unfamiliar or dramatic risks"],
    mistake: "Concluding that a supplement prevents disease from a correlation. Other factors could explain the link.",
    questions: [
      { q: "A study found that people who ate more fruit had a lower rate of heart disease. Explain why this does not prove that antioxidants in fruit prevent heart disease.", marks: 3,
        ms: ["correlation does not prove causation", "other factors could be responsible, e.g. people who eat more fruit exercise more / smoke less / eat less saturated fat", "a controlled trial with a placebo is needed / other variables were not controlled"] },
      { q: "Suggest two features of a well-designed trial to test whether vitamin E supplements reduce the risk of CVD.", marks: 2,
        ms: ["large sample", "placebo group", "double-blind", "participants matched for age / sex / smoking / diet", "long duration / repeated by other scientists"] }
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
      "Core practical 3: beetroot cells contain a red pigment. Cut equal-sized pieces, wash them, place them in water at different temperatures for a set time, then measure the colour of the water with a colorimeter. Higher absorbance means more pigment leaked, so the membrane was more permeable."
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
      "Diffusion: the net movement of particles from a region of higher concentration to a region of lower concentration. It is passive (no ATP). Small, non-polar molecules such as O₂ and CO₂ diffuse straight through the bilayer.",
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
      "An amino acid has a central carbon attached to an amine group (NH₂), a carboxyl group (COOH), a hydrogen atom and a variable R group. There are 20 different R groups.",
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
      "Core practical 4: investigate how temperature, pH, enzyme concentration and substrate concentration affect the initial rate of an enzyme-controlled reaction (e.g. catalase and hydrogen peroxide, collecting oxygen; or trypsin and milk protein, measured with a colorimeter). Change one variable at a time. Control temperature with a water bath, pH with a buffer, and keep volumes and the other concentration the same.",
      "Temperature and pH: as temperature rises, molecules have more kinetic energy, so more enzyme-substrate complexes form and rate increases up to the optimum. Above the optimum, and at pH values away from the optimum, the bonds holding the tertiary structure break, the active site changes shape and the enzyme is denatured, so the substrate no longer fits."
    ],
    terms: ["activation energy", "active site", "complementary", "enzyme-substrate complex", "induced fit", "intracellular", "extracellular", "initial rate", "tangent", "limiting factor"],
    examiner: ["lowers activation energy", "active site complementary to substrate", "more enzyme-substrate complexes form", "all active sites occupied", "tangent at time zero"],
    mistake: "Writing that the substrate and active site are 'the same shape'. They are complementary.",
    questions: [
      { q: "Explain why the rate of an enzyme-controlled reaction stops increasing at high substrate concentrations.", marks: 2,
        ms: ["all active sites are occupied / enzyme is saturated", "so enzyme concentration becomes the limiting factor"] },
      { q: "Describe how you would find the initial rate of reaction from a graph of product formed against time.", marks: 2,
        ms: ["draw a tangent to the curve at time zero", "calculate the gradient (change in y ÷ change in x)"] },
      { q: "Explain why the rate of an enzyme-controlled reaction falls above the optimum temperature.", marks: 3,
        ms: ["bonds (e.g. hydrogen bonds) in the tertiary structure break / enzyme denatures", "active site changes shape", "substrate no longer fits / is not complementary, so fewer enzyme-substrate complexes form"] }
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
    title: "Monohybrid and sex-linked inheritance",
    notes: [
      "A gene is a length of DNA coding for a polypeptide. Alleles are different versions of the same gene.",
      "Genotype is the alleles an organism has (e.g. Ff). Phenotype is its observable characteristics.",
      "Homozygous: two identical alleles (FF or ff). Heterozygous: two different alleles (Ff).",
      "A dominant allele is expressed whenever it is present. A recessive allele is only expressed when there is no dominant allele (homozygous recessive). A heterozygous person with a recessive disease allele is a carrier.",
      "Use a genetic diagram: parents' genotypes, gametes, a Punnett square, offspring genotypes, offspring phenotypes and ratios or probabilities.",
      "Pedigree diagrams: if two unaffected parents have an affected child, the condition must be recessive and both parents are carriers.",
      "Each fertilisation is independent. A 1 in 4 chance applies to every pregnancy, regardless of earlier children.",
      "Sex linkage: some genes are on the X chromosome and have no matching allele on the shorter Y chromosome. Males (XY) have only one copy, so a recessive X-linked allele is always expressed in males. Red-green colour blindness is an example. Write genotypes with the allele on the X, e.g. XᴮXᵇ (carrier female) and XᵇY (affected male).",
      "X-linked recessive conditions are much more common in males, because females need two recessive alleles. A carrier mother passes the allele to half of her sons on average. An affected father passes it to all of his daughters (who become carriers) and to none of his sons, because sons receive his Y chromosome."
    ],
    terms: ["gene", "allele", "genotype", "phenotype", "dominant", "recessive", "homozygous", "heterozygous", "carrier", "Punnett square", "pedigree", "sex linkage", "X-linked"],
    examiner: ["parental genotypes shown", "gametes shown", "offspring genotypes", "linked to phenotypes", "probability as 0.25 / 25% / 1 in 4", "allele is on the X chromosome", "no corresponding allele on the Y chromosome", "males only have one allele so recessive allele is expressed"],
    mistake: "Skipping the gametes step in a genetic diagram. Examiners often give a mark for showing gametes clearly.",
    questions: [
      { q: "Two parents are both carriers of cystic fibrosis. Use a genetic diagram to find the probability that their child will have cystic fibrosis.", marks: 3,
        ms: ["parents Ff × Ff with gametes F, f and F, f", "offspring FF, Ff, Ff, ff", "probability of CF (ff) = 0.25 / 25% / 1 in 4"] },
      { q: "Their first child has cystic fibrosis. State the probability that their second child will also have it, and explain why.", marks: 2,
        ms: ["0.25 / 1 in 4", "each fertilisation is independent / random"] },
      { q: "A woman who is a carrier of red-green colour blindness (XᴮXᵇ) has children with a man who has normal colour vision (XᴮY). Use a genetic diagram to find the probability that their son will be colour blind.", marks: 3,
        ms: ["parents XᴮXᵇ × XᴮY; gametes Xᴮ, Xᵇ and Xᴮ, Y", "offspring XᴮXᴮ, XᴮXᵇ, XᴮY, XᵇY", "a son is XᴮY or XᵇY, so probability = 0.5 / 1 in 2"] }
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
      "Mitochondria: site of the link reaction, Krebs cycle and oxidative phosphorylation (the aerobic stages of respiration), making most of the cell's ATP. Double membrane, inner membrane folded into cristae.",
      "Rough endoplasmic reticulum (RER): ribosomes on its surface make proteins, which are transported inside it. Smooth ER: makes and processes lipids.",
      "Golgi apparatus: modifies and packages proteins (e.g. adds carbohydrate) into vesicles. Lysosomes: vesicles of digestive enzymes. Centrioles: form the spindle in animal cell division.",
      "Ribosomes: 80S in eukaryotes (cytoplasm and RER), site of protein synthesis.",
      "Prokaryotic cells (bacteria) have no nucleus. They have a circular DNA molecule free in the cytoplasm, plasmids, 70S ribosomes, a cell wall (peptidoglycan), and may have a capsule, flagella and pili. They have no membrane-bound organelles.",
      "Smooth endoplasmic reticulum (SER) has no ribosomes. It makes and processes lipids, such as phospholipids and steroids.",
      "You must be able to recognise these organelles in electron micrographs: nucleus (large, double membrane with pores, dark nucleolus), mitochondria (double membrane, folded cristae), RER (flattened sacs studded with dots, the ribosomes), Golgi (stack of curved flattened sacs with vesicles at the edges), lysosomes (small dark round vesicles), and centrioles (two short cylinders at right angles)."
    ],
    terms: ["eukaryotic", "prokaryotic", "nucleolus", "cristae", "RER", "SER", "Golgi apparatus", "lysosome", "centriole", "70S / 80S ribosomes", "plasmid", "smooth endoplasmic reticulum", "electron micrograph"],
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
      "Core practical 6: root tip squash. Cut a root tip (where cells divide), soften in hydrochloric acid, stain DNA (e.g. toluidine blue or acetic orcein), squash to make a single layer of cells. Mitotic index = number of cells in mitosis ÷ total number of cells."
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
      "Double fertilisation: one male nucleus fuses with the egg nucleus to make the diploid zygote; the other fuses with two polar nuclei to make the triploid endosperm (food store).",
      "Recommended practical: investigate factors (such as sucrose concentration or temperature) that affect pollen tube growth, by germinating pollen on a slide in sucrose solution and measuring tube length with a graticule."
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
    title: "Gene loci and linkage",
    notes: [
      "A locus is the position of a gene on a chromosome. Genes at loci on the same chromosome are linked: they tend to be inherited together, because they do not assort independently in meiosis. Crossing over in prophase I can separate them, producing recombinant offspring, so the expected ratios change.",
      "Sex is determined by sex chromosomes: XX female, XY male. The Y chromosome is small and carries few genes.",
      "Sex-linked genes are on the X chromosome with no matching allele on the Y. Write genotypes as Xᴴ Xʰ, Xʰ Y and so on.",
      "Males have only one X, so a single recessive X-linked allele is expressed. This is why conditions like haemophilia and red-green colour blindness are more common in males.",
      "A carrier female (Xᴴ Xʰ) has a 50% chance of passing the recessive allele to each child. Fathers pass their X to all daughters and never to sons.",
      "Sex linkage is part of Unit 1 (with monohybrid inheritance). It is kept here as a recap, because sex-linked genes are a special case of linkage: they are all linked on the X chromosome."
    ],
    terms: ["linkage", "sex chromosomes", "sex linkage", "X-linked", "carrier", "haemophilia", "locus", "linked genes", "recombinant"],
    examiner: ["gene on X chromosome", "no corresponding allele on Y", "males have only one X so recessive allele expressed", "genotypes written with X and Y"],
    mistake: "Writing sex-linked genotypes like Hh. You must show the X and Y, e.g. Xᴴ Y.",
    questions: [
      { q: "A carrier woman (Xᴴ Xʰ) and an unaffected man (Xᴴ Y) have a child. What is the probability that the child is a son with haemophilia?", marks: 3,
        ms: ["gametes Xᴴ, Xʰ and Xᴴ, Y", "offspring Xᴴ Xᴴ, Xᴴ Xʰ, Xᴴ Y, Xʰ Y", "probability = 0.25 / 1 in 4"] },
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
      "Ethical issues: obtaining embryonic stem cells destroys an embryo, which some people believe has a right to life. Other concerns: risk of rejection, risk of tumours, consent. Society decides through regulatory bodies, which consider scientific and ethical opinion.",
      "Early embryo stages: after fertilisation the zygote divides to form a solid ball of cells (the morula), whose cells are totipotent. It then becomes a hollow ball (the blastocyst); the inner cell mass of the blastocyst is the source of pluripotent embryonic stem cells."
    ],
    terms: ["stem cell", "totipotent", "pluripotent", "multipotent", "blastocyst", "induced pluripotent stem cell", "differentiation", "morula", "inner cell mass"],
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
      "Twin studies help separate genetic and environmental effects: identical twins reared apart share genes but not environment.",
      "Multiple alleles: some genes have more than two alleles in the population, although each person carries only two. The ABO blood group gene has three alleles (Iᴬ, Iᴮ and Iᴼ); Iᴬ and Iᴮ are codominant and both are dominant to Iᴼ. Polygenic characteristics, affected by the environment as well, give continuous variation."
    ],
    terms: ["phenotype", "genotype", "polygenic", "continuous variation", "discontinuous variation", "normal distribution", "twin studies", "multiple alleles", "codominance"],
    examiner: ["many genes / polygenic", "environment also affects phenotype", "range of values / normal distribution", "identical twins have the same genotype"],
    mistake: "Claiming a characteristic is 'only genetic' or 'only environmental' when the data shows both contribute.",
    questions: [
      { q: "Height in humans shows continuous variation. Explain why.", marks: 3,
        ms: ["controlled by many genes / polygenic", "each with small additive effects", "also affected by environment, e.g. diet", "so gives a range of values / no distinct categories"] },
      { q: "Explain why studies of identical twins raised apart are useful.", marks: 2,
        ms: ["identical twins have the same genotype", "so differences between them must be due to the environment"] },
      { q: "A woman with blood group A (genotype IᴬIᴼ) and a man with blood group B (IᴮIᴼ) have a child. Give the possible blood groups of the child and their probabilities.", marks: 3,
        ms: ["gametes Iᴬ, Iᴼ and Iᴮ, Iᴼ", "offspring IᴬIᴮ, IᴬIᴼ, IᴮIᴼ, IᴼIᴼ", "AB, A, B and O, each 0.25 / 1 in 4"] }
    ]
  },

  "bio-t3.10": {
    title: "Core practical 5: microscopy and the graticule",
    notes: [
      "Core practical 5: prepare and stain a slide of cells (e.g. cheek cells stained with methylene blue, or onion epidermis with iodine), look at it with a light microscope, make a labelled drawing and measure cells with an eyepiece graticule.",
      "Stains make structures visible by colouring them: methylene blue stains nuclei blue, and iodine stains starch blue-black (and nuclei yellow-brown). Add a coverslip at an angle with a mounted needle to avoid air bubbles.",
      "The eyepiece graticule has a scale with no units. Calibrate it for each objective lens with a stage micrometer (a slide with a ruled scale of known length). Line up the two scales and find how many micrometres one graticule division is worth.",
      "Example: 40 graticule divisions line up with 100 µm on the micrometer, so one division = 2.5 µm. A cell 18 divisions long is 18 × 2.5 = 45 µm.",
      "Re-calibrate whenever you change the objective, because each division then covers a different length of the specimen. Drawings: a few cells, large, with sharp single lines, no shading, and labels."
    ],
    terms: ["eyepiece graticule", "stage micrometer", "calibrate", "methylene blue", "iodine stain"],
    examiner: ["calibrate the graticule with a stage micrometer", "for each objective lens", "one division = ... µm", "stain makes structures visible / adds contrast"],
    mistake: "Forgetting to re-calibrate after changing objective lens, or reading graticule divisions as if they were micrometres.",
    questions: [
      { q: "At ×400, 40 eyepiece graticule divisions are equal to 100 µm on a stage micrometer. A cell measures 18 graticule divisions. Calculate its actual length.", marks: 2,
        ms: ["one division = 100 ÷ 40 = 2.5 µm", "18 × 2.5 = 45 µm"] },
      { q: "Explain why the eyepiece graticule must be calibrated again when a different objective lens is used.", marks: 2,
        ms: ["magnification of the specimen changes but the graticule scale does not", "so each division represents a different actual length"] }
    ]
  },

  "bio-t3.11": {
    title: "RNA splicing and epigenetics",
    notes: [
      "Genes contain introns (non-coding) and exons (coding). Transcription makes pre-mRNA. Splicing removes the introns and joins the exons to make mature mRNA.",
      "Alternative splicing: exons can be joined in different combinations, so one gene can code for several different proteins. This helps explain why humans have fewer genes than expected.",
      "Epigenetic modification changes gene expression without changing the base sequence. DNA methylation (adding methyl groups to cytosine) usually stops transcription. Histone modification changes how tightly DNA is packed: acetylation loosens it so genes can be transcribed; removing acetyl groups packs it tightly and silences genes.",
      "Epigenetic marks are affected by the environment (diet, stress, toxins). Some are copied when cells divide, and some can be passed to offspring, so the environment of one generation can affect the next.",
      "Differences in epigenetic marks help explain why genetically identical twins become different, and how cells differentiate."
    ],
    terms: ["intron", "exon", "pre-mRNA", "splicing", "alternative splicing", "methylation", "histone acetylation", "epigenetic inheritance"],
    examiner: ["introns removed, exons joined", "exons joined in different combinations", "one gene codes for more than one protein", "no change in base sequence", "methylation prevents transcription"],
    mistake: "Calling epigenetic changes mutations. The base sequence is unchanged; only expression changes.",
    questions: [
      { q: "Explain how one gene can code for more than one protein.", marks: 3,
        ms: ["pre-mRNA contains introns and exons", "introns removed and exons joined / spliced", "exons can be joined in different combinations / alternative splicing, giving different mRNAs and polypeptides"] },
      { q: "Explain how acetylation of histones can affect gene expression.", marks: 2,
        ms: ["acetylation loosens the packing of DNA around histones", "so transcription factors / RNA polymerase can bind and the gene is transcribed"] }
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
      "The microfibrils are laid down in layers at different angles in the cell wall, adding strength in many directions.",
      "Secondary thickening: xylem vessels and sclerenchyma fibres lay down extra layers of cellulose microfibrils, impregnated with lignin, inside the primary cell wall. This makes the walls thicker, stronger and rigid, giving these tissues the tensile strength that makes plant fibres useful to humans (e.g. for rope and textiles)."
    ],
    terms: ["α-glucose", "β-glucose", "cellulose", "microfibril", "hydrogen bonds", "tensile strength", "secondary thickening", "lignin"],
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
    title: "Xylem, phloem and sclerenchyma (core practical 7)",
    notes: [
      "Xylem vessels transport water and mineral ions from roots upwards. They are dead, hollow tubes with no end walls, so water flows continuously. Their walls are thickened with lignin, which gives strength and waterproofing. Pits let water move sideways.",
      "Phloem transports sucrose and amino acids (assimilates) in both directions. Sieve tube elements are living, with little cytoplasm, no nucleus, and sieve plates between cells. Companion cells beside them provide ATP and keep them alive.",
      "Sclerenchyma fibres are dead cells with very thick lignified walls. They support the plant.",
      "Core practical 7: use a light microscope to make plan diagrams of transverse sections of roots, stems and leaves, and draw a few cells (such as xylem vessels) in detail. Cut very thin sections with a sharp blade, or use prepared slides. Stain to show lignin: acidified phloroglucinol stains lignified walls red-pink (toluidine blue stains them blue-green), so xylem and sclerenchyma stand out.",
      "Where the tissues are: in a dicot stem the vascular bundles form a ring near the edge, with xylem on the inside, phloem on the outside and a cap of sclerenchyma fibres outside the phloem. In a root the xylem forms a central star (X shape) with phloem between its arms. In a leaf the main vascular bundle is in the midrib, with xylem towards the upper surface.",
      "A plan diagram shows the outlines of tissues only, not individual cells. Use clear, single, sharp lines with no shading, keep the proportions right and label each tissue. A detailed drawing shows a few cells, with the correct wall thickness.",
      "Translocation is the movement of solutes such as sucrose and amino acids through the phloem, from sources (e.g. leaves) to sinks (e.g. roots, fruits, growing points)."
    ],
    terms: ["xylem", "phloem", "lignin", "sieve tube element", "sieve plate", "companion cell", "sclerenchyma", "vascular bundle", "translocation", "source", "sink"],
    examiner: ["dead, hollow, no end walls", "lignin for strength / support / waterproof", "pits allow lateral movement", "companion cells provide ATP", "sieve plates"],
    mistake: "Saying xylem carries sugar or phloem carries water. Xylem: water and minerals up. Phloem: sugars and amino acids, both directions.",
    questions: [
      { q: "Explain how xylem vessels are adapted to transport water.", marks: 3,
        ms: ["no end walls / hollow so continuous column of water", "lignin strengthens walls so they do not collapse", "lignin waterproofs", "pits allow water to move sideways between vessels", "dead so no cytoplasm to obstruct flow"] },
      { q: "Describe how you would prepare and stain a section of a plant stem to identify the xylem.", marks: 3,
        ms: ["cut a very thin cross section with a sharp blade", "stain with toluidine blue / suitable stain", "lignified xylem stains blue-green / view under a light microscope"] },
      { q: "Describe how the position of xylem differs in a transverse section of a root and of a stem.", marks: 2,
        ms: ["root: xylem in the centre / forms a star (X) shape, phloem between the arms", "stem: xylem in vascular bundles arranged in a ring, xylem on the inside of each bundle (phloem outside)"] }
    ]
  },
  "bio-t4.3": {
    title: "Core practical 8: tensile strength of plant fibres",
    notes: [
      "Tensile strength is the maximum force a fibre can hold before it breaks, usually given for each unit of cross-sectional area (N mm⁻²) so that thick and thin fibres can be compared.",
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
      "Nitrate ions: needed to make amino acids, proteins and nucleic acids (DNA and RNA), and ATP. Deficiency: stunted growth and yellow older leaves.",
      "Magnesium ions: needed to make chlorophyll. Deficiency: chlorosis (yellowing between leaf veins).",
      "Calcium ions: needed to make calcium pectate in the middle lamella, holding cells together. Deficiency: poor growth, damaged growing points.",
      "Plants also need water for photosynthesis, turgor and transport.",
      "Investigating deficiencies (a recommended practical, not one of the 18 core practicals): grow seedlings in solutions each lacking one mineral, plus a complete-nutrient control. Measure height, mass or leaf colour over time. Keep light, temperature and volume of solution the same. Cover containers to stop algae growing."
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
    title: "Core practical 9: antimicrobial properties of plants",
    notes: [
      "Some plants (e.g. garlic, mint, tea tree) produce chemicals that kill or inhibit bacteria.",
      "Method: grind plant material with ethanol to extract chemicals, then soak sterile paper discs in the extract. Evaporate the ethanol. Make a control disc soaked in ethanol only (evaporated).",
      "Spread bacteria evenly on an agar plate (a lawn). Place the discs on the agar, tape the lid but do not seal it fully, and incubate at 25 °C (not 37 °C, to avoid growing human pathogens).",
      "Measure the diameter of the clear zone of inhibition around each disc. A larger zone suggests a stronger antimicrobial effect. Area = πr².",
      "Aseptic technique: disinfect bench, use a Bunsen burner for an upward air current, flame the neck of bottles, sterilise tools, keep lids on, dispose of plates safely.",
      "Bacteria grow when they have nutrients (a source of carbon, nitrogen and minerals), water, a suitable temperature and pH and, for aerobes, oxygen. Incubating at 25 °C rather than 37 °C makes it less likely that bacteria harmful to humans will grow."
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
      "Conditions assumed: large population, random mating, no mutation, no migration, no selection. If observed frequencies differ from predicted, the population is evolving.",
      "New species: if two populations are separated (e.g. by a geographical barrier), different mutations arise and different selection pressures act on each. Over time their gene pools change so much that they can no longer interbreed to produce fertile offspring. This is reproductive isolation, and they are now separate species."
    ],
    terms: ["niche", "adaptation", "natural selection", "allele frequency", "Hardy-Weinberg", "p + q = 1", "reproductive isolation", "speciation", "gene pool"],
    examiner: ["variation / mutation", "selection pressure", "advantageous allele", "survive and reproduce", "pass on alleles", "allele frequency increases over generations"],
    mistake: "Writing that organisms 'adapt' or mutate in order to survive. Mutations are random; selection acts on existing variation.",
    questions: [
      { q: "In a population, 16% of individuals show a recessive phenotype. Calculate the percentage of heterozygotes.", marks: 3,
        ms: ["q² = 0.16 so q = 0.4", "p = 1 − 0.4 = 0.6", "2pq = 2 × 0.6 × 0.4 = 0.48, so 48%"] },
      { q: "Explain how natural selection can increase the frequency of an allele in a population.", marks: 4,
        ms: ["variation exists due to mutation", "individuals with the advantageous allele are more likely to survive", "and reproduce", "passing the allele to offspring", "allele frequency increases over many generations"] },
      { q: "Explain how two populations of one species can become two different species.", marks: 4,
        ms: ["populations separated / no gene flow (e.g. geographical barrier)", "different mutations occur in each population", "different selection pressures, so different alleles become more frequent", "eventually cannot interbreed to produce fertile offspring / reproductively isolated"] }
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
  },

  "bio-t4.11": {
    title: "Plant materials and sustainability",
    notes: [
      "Plant fibres (e.g. cotton, hemp, sisal) are strong because they are made of long cellulose microfibrils, often in lignified sclerenchyma. They can be used for ropes, textiles and building materials.",
      "Starch can be made into bioplastics, which can replace some oil-based plastics.",
      "Why this is more sustainable: plants are renewable (they can be regrown); they absorb CO₂ while growing, so they add less to atmospheric CO₂ overall; and products are often biodegradable, so less waste goes to landfill.",
      "Limits: growing them uses land, water and fertiliser, can compete with food crops, and processing still uses energy.",
      "Sustainable resources can be used without being used up and without damaging the environment for future generations."
    ],
    terms: ["sustainable", "renewable", "biodegradable", "bioplastic", "plant fibre"],
    examiner: ["renewable / can be regrown", "biodegradable", "plants absorb CO₂ as they grow", "less use of fossil fuels / oil"],
    mistake: "Saying plant-based products produce no CO₂. Processing and transport still release some; the gain is in renewability and CO₂ taken up while growing.",
    questions: [
      { q: "Explain why using starch-based plastics is more sustainable than using oil-based plastics.", marks: 3,
        ms: ["starch comes from plants, which are renewable / can be regrown", "oil is a finite resource", "starch plastics are biodegradable / less landfill", "plants absorb CO₂ as they grow, so less net CO₂"] }
    ]
  }
});
/* END: bio-u2 */

/* LESSONS: bio-u3 */
Object.assign(LESSONS, {
  /* ===================== Biology Unit 3: Practical Skills I ===================== */
  "bio-p1.0": {
    title: "The Unit 1 and 2 core practicals (CP1–CP9) at a glance",
    notes: [
      "Unit 3 (WBI13) is a written paper of 1 hour 20 minutes worth 50 marks. It tests practical skills using core practicals 1 to 9. You must know each method well enough to describe it, spot errors and suggest improvements.",
      "Unit 1: CP1 semi-quantitative tests for reducing sugars and starch using colour standards; CP2 vitamin C content of food and drink (DCPIP); CP3 membrane permeability: effect of temperature or alcohol on beetroot; CP4 initial rates of enzyme reactions (temperature, pH, enzyme and substrate concentration).",
      "Unit 2: CP5 light microscopy of cells, including staining and measuring with an eyepiece graticule; CP6 root tip squash to observe the stages of mitosis; CP7 plan diagrams of transverse sections of roots, stems and leaves; CP8 tensile strength of plant fibres; CP9 antimicrobial properties of plants, with aseptic technique.",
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
        ms: ["rate increases as light intensity increases up to 30 units", "then levels off at about 21 bubbles per minute", "light is the limiting factor at first; above 30 another factor (e.g. CO₂, temperature) limits"] }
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
      "Pigments can be separated by chromatography (a useful technique, but not one of the 18 core practicals). Grind leaves with a solvent (e.g. propanone), spot the extract repeatedly on a pencil line on chromatography paper, place in solvent below the line, and let it run.",
      "Rf value = distance moved by pigment ÷ distance moved by solvent front. Each pigment has a characteristic Rf in a given solvent."
    ],
    terms: ["thylakoid", "granum", "stroma", "chlorophyll a / b", "carotenoids", "chromatography", "Rf value", "solvent front"],
    examiner: ["thylakoid membranes contain chlorophyll / site of light-dependent reaction", "stroma contains enzymes for Calvin cycle", "different pigments absorb different wavelengths", "Rf = distance of spot ÷ distance of solvent front"],
    mistake: "Drawing the start line in pen or putting it below the solvent level. Use pencil, and keep the line above the solvent.",
    questions: [
      { q: "A pigment moved 3.4 cm and the solvent front moved 8.5 cm. Calculate the Rf value.", marks: 1,
        ms: ["3.4 ÷ 8.5 = 0.40"] },
      { q: "Explain why a plant having several photosynthetic pigments is an advantage.", marks: 2,
        ms: ["each pigment absorbs different wavelengths of light", "so a wider range of light is absorbed / more energy for photosynthesis"] }
    ]
  },
  "bio-t5.1": {
    title: "The light-dependent reactions",
    notes: [
      "Light energy is absorbed by chlorophyll in photosystems in the thylakoid membranes. It excites electrons, which leave the chlorophyll.",
      "The electrons pass along a chain of electron carriers. Energy released is used to pump protons (H⁺) into the thylakoid space. Protons flow back through ATP synthase, making ATP from ADP and Pi. This is photophosphorylation.",
      "Photolysis: light energy splits water: 2H₂O → 4H⁺ + 4e⁻ + O₂. The electrons replace those lost by chlorophyll. Oxygen is released as a by-product.",
      "The protons and electrons reduce NADP to reduced NADP.",
      "Products for the Calvin cycle: ATP and reduced NADP. Waste: oxygen.",
      "Non-cyclic photophosphorylation makes ATP, reduced NADP and oxygen. Cyclic photophosphorylation uses only photosystem I and makes ATP only."
    ],
    terms: ["photosystem", "photophosphorylation", "photolysis", "electron carrier", "ATP synthase", "NADP", "reduced NADP", "cyclic / non-cyclic"],
    examiner: ["light excites electrons in chlorophyll", "electrons pass along electron carriers", "photolysis of water produces H⁺, electrons and oxygen", "ATP made by photophosphorylation", "NADP reduced"],
    mistake: "Saying the oxygen released comes from carbon dioxide. It comes from water, by photolysis.",
    questions: [
      { q: "Describe the role of water in the light-dependent reactions.", marks: 3,
        ms: ["water split by light / photolysis", "provides electrons to replace those lost by chlorophyll", "provides H⁺ to reduce NADP", "oxygen released as a by-product"] },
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
      "If light stops, GP builds up and RuBP falls, because ATP and reduced NADP run out. If CO₂ falls, RuBP builds up and GP falls."
    ],
    terms: ["Calvin cycle", "RuBP", "RuBisCO", "GP", "GALP", "carbon fixation", "stroma"],
    examiner: ["CO₂ combines with RuBP", "catalysed by RuBisCO", "forms two GP", "GP reduced to GALP using reduced NADP and ATP", "RuBP regenerated"],
    mistake: "Calling the Calvin cycle the 'dark reaction' that only happens at night. It needs products of the light-dependent reaction, so it stops soon after dark.",
    questions: [
      { q: "Describe how carbon dioxide is converted into GALP in the Calvin cycle.", marks: 4,
        ms: ["CO₂ combines with RuBP", "catalysed by RuBisCO", "forms two molecules of GP", "GP reduced to GALP", "using ATP and reduced NADP from the light-dependent reaction"] },
      { q: "Explain why the concentration of GP rises when a plant is moved from light into darkness.", marks: 3,
        ms: ["no ATP / reduced NADP produced in the dark", "GP cannot be reduced to GALP", "but GP still made from RuBP and CO₂ for a short time"] }
    ]
  },
  "bio-t5.3": {
    title: "Limiting factors of photosynthesis",
    notes: [
      "A limiting factor is the factor in shortest supply, which restricts the rate of a process. Increasing it increases the rate.",
      "Light intensity: affects the light-dependent reactions (ATP and reduced NADP).",
      "Carbon dioxide concentration: affects the Calvin cycle (CO₂ fixation by RuBisCO).",
      "Temperature: affects enzymes such as RuBisCO. Too high and enzymes denature.",
      "On a graph, where the line rises, the factor on the x-axis is limiting. Where it levels off, another factor is limiting.",
      "Growers increase yield in glasshouses by adding CO₂, artificial lighting and heating, as long as the extra cost is less than the value of extra crop.",
      "Core practical 10: investigate a factor affecting the rate of photosynthesis in an aquatic plant (e.g. Elodea or Cabomba). Place the plant in sodium hydrogencarbonate solution (to supply CO₂). Change light intensity by moving a lamp, or change wavelength with coloured filters, CO₂ concentration or temperature. Measure the volume of oxygen collected in a capillary tube (photosynthometer) or count bubbles in a fixed time. Use a heat shield (a beaker of water) so the lamp does not change the temperature, and let the plant acclimatise at each new setting.",
      "Light intensity is proportional to 1/d², where d is the distance from the lamp, so halving the distance gives four times the light intensity."
    ],
    terms: ["limiting factor", "light intensity", "carbon dioxide concentration", "temperature", "RuBisCO", "photosynthometer", "inverse square law"],
    examiner: ["when the curve rises, the x-axis factor is limiting", "when the curve plateaus, another factor is limiting", "named factor linked to the reaction it affects"],
    mistake: "Saying 'light is no longer a factor' at the plateau. Light is still needed; it is just no longer limiting.",
    questions: [
      { q: "At low light the rate of photosynthesis was the same at 0.04% and 0.1% CO₂. At high light the rate was higher at 0.1% CO₂. Explain.", marks: 3,
        ms: ["at low light, light intensity is the limiting factor", "so increasing CO₂ has no effect", "at high light, CO₂ concentration is limiting, so more CO₂ increases rate"] },
      { q: "In core practical 10, a student measured the rate of photosynthesis of pondweed with a lamp at different distances. Give three variables they should control, and explain why the lamp light should pass through a beaker of water first.", marks: 4,
        ms: ["temperature (water bath)", "CO₂ concentration / same concentration of sodium hydrogencarbonate", "same plant / same length / same species of plant; same wavelength of light; same time to acclimatise", "beaker of water absorbs heat from the lamp so temperature does not change with distance / acts as a heat shield"] }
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
      "Definitions: a population is all the organisms of one species in a habitat at the same time; a community is all the populations of different species in a habitat; a habitat is the place where an organism lives; an ecosystem is the community together with the non-living (abiotic) parts of its environment.",
      "Abiotic factors: non-living, e.g. light, temperature, water, pH, soil nutrients. Biotic factors: living, e.g. competition, predation, disease.",
      "Succession: change in a community over time. Primary succession starts on bare ground. Pioneer species (e.g. lichens) colonise, break down rock and add organic matter when they die, forming soil. Conditions change, new species outcompete earlier ones, and diversity increases until a stable climax community forms.",
      "Sampling: use random quadrats (coordinates from a random number generator) to compare areas, and a transect (quadrats along a line) to study change across a gradient.",
      "Measure abundance by percentage cover or counting individuals. Measure abiotic factors with light meters, thermometers, pH probes or soil moisture meters at each quadrat.",
      "Niche and distribution: each species can only live where conditions suit its niche (its role and the range of biotic and abiotic conditions it can tolerate). So the niche explains where a species is found and how abundant it is, and why two species competing for the same niche cannot coexist for long."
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
      "Ice cores: trapped air bubbles show past CO₂ levels, and isotope ratios show past temperature.",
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
      "The greenhouse effect: the Earth's surface absorbs sunlight and emits infrared radiation. Greenhouse gases (CO₂, methane, water vapour) absorb this infrared and re-radiate it, some back towards the Earth, warming the atmosphere.",
      "Human activities increasing greenhouse gases: burning fossil fuels, deforestation (less photosynthesis, and burning releases CO₂), rice farming and cattle (methane).",
      "Reducing CO₂: renewable energy, reforestation, biofuels (carbon neutral in theory), and carbon capture."
    ],
    terms: ["carbon cycle", "greenhouse effect", "infrared radiation", "methane", "deforestation", "carbon neutral", "biofuel"],
    examiner: ["fossil fuel combustion releases CO₂", "deforestation reduces photosynthesis / CO₂ uptake", "greenhouse gases absorb / trap infrared radiation", "decomposers respire"],
    mistake: "Confusing the greenhouse effect with ozone depletion. They are different processes.",
    questions: [
      { q: "Explain how deforestation contributes to increased atmospheric carbon dioxide.", marks: 3,
        ms: ["fewer trees so less CO₂ removed by photosynthesis", "trees often burned, releasing CO₂", "decomposition of remaining wood by microorganisms releases CO₂ by respiration"] }
    ]
  },
  "bio-t5.8": {
    title: "Effects of climate change on organisms",
    notes: [
      "Rising temperature affects enzyme activity, so it changes growth and development rates of plants and ectotherms.",
      "Species distributions shift towards the poles and up mountains. Species that cannot move or adapt may become extinct.",
      "Timing (phenology) changes: earlier flowering, earlier egg laying. This can cause mismatches, e.g. chicks hatching after the peak in their caterpillar food.",
      "Changes in rainfall patterns affect plant growth and water availability.",
      "Core practical 12: investigate the effect of temperature on development, e.g. hatching time of brine shrimp eggs or germination of seeds, at a range of temperatures in water baths or incubators.",
      "Temperature coefficient: Q₁₀ = rate at (T + 10 °C) ÷ rate at T. A Q₁₀ of about 2 suggests an enzyme-controlled process."
    ],
    terms: ["distribution", "phenology", "ectotherm", "Q₁₀", "temperature coefficient", "extinction"],
    examiner: ["temperature affects enzyme activity", "change in range / distribution", "timing mismatch", "Q₁₀ = rate at T + 10 ÷ rate at T"],
    mistake: "Claiming all organisms will die because it is warmer. Effects vary: some species gain range, others lose it.",
    questions: [
      { q: "Brine shrimp eggs took 40 hours to hatch at 20 °C and 22 hours at 30 °C. Calculate Q₁₀ using rate = 1 ÷ time.", marks: 2,
        ms: ["rates: 1/40 = 0.025 and 1/22 = 0.045 per hour", "Q₁₀ = 0.045 ÷ 0.025 = 1.8"] },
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

  "bio-t5.10": {
    title: "ATP and absorption/action spectra",
    notes: [
      "ATP (adenosine triphosphate) is a nucleotide made of adenine, ribose and three phosphate groups. Hydrolysis of ATP to ADP and inorganic phosphate (Pi), catalysed by ATPase, releases energy for cell processes.",
      "ATP is a good energy currency: it releases energy in small, usable amounts; it is hydrolysed in one quick step; and it is quickly remade from ADP and Pi (by ATP synthase) during photosynthesis and respiration.",
      "An absorption spectrum shows how much light of each wavelength a pigment absorbs. Chlorophylls absorb mainly blue and red light and reflect green. Carotenoids absorb blue-violet.",
      "An action spectrum shows the rate of photosynthesis at each wavelength. It closely matches the combined absorption spectra of the pigments, which is evidence that these pigments absorb the light used in photosynthesis.",
      "Green light is little used, so the rate of photosynthesis is lowest in green light."
    ],
    terms: ["ATP", "ADP", "Pi", "ATP synthase", "ATPase", "absorption spectrum", "action spectrum"],
    examiner: ["hydrolysis of ATP releases energy", "ATP is resynthesised from ADP and Pi", "action spectrum matches the absorption spectrum", "pigments absorb the wavelengths used in photosynthesis"],
    mistake: "Saying ATP 'stores lots of energy' or that energy is in the bond. Hydrolysis releases a small, usable amount of energy.",
    questions: [
      { q: "Explain why the action spectrum for photosynthesis is similar to the absorption spectrum of chlorophyll.", marks: 2,
        ms: ["light absorbed by chlorophyll is used in photosynthesis / drives the light-dependent reactions", "so wavelengths that are absorbed most give the highest rate"] },
      { q: "Give two reasons why ATP is suitable as the immediate energy source for cells.", marks: 2,
        ms: ["releases energy in small, manageable amounts", "hydrolysed in a single step / quickly", "easily resynthesised", "soluble / easily moved within the cell"] }
    ]
  },

  "bio-t5.11": {
    title: "Climate models, evidence and solutions",
    notes: [
      "Climate models use data on CO₂ emissions, temperature and other factors to predict future climate. Predictions depend on assumptions (e.g. future emissions), so models give a range of possible outcomes.",
      "Extrapolating a trend beyond the data is uncertain, because factors may change. Shorter-range predictions are more reliable than long-range ones.",
      "Conclusions about climate change can be affected by who is drawing them: the source of funding and the organisation's interests (e.g. an oil company or an environmental group). Peer review and repeated independent studies make conclusions more trustworthy.",
      "Reforestation: growing trees takes CO₂ from the atmosphere as they photosynthesise, storing carbon in wood (a carbon sink).",
      "Biofuels (e.g. bioethanol from sugar cane) are made from plants that absorbed CO₂ as they grew, so they are closer to carbon neutral than fossil fuels. But land used for fuel cannot grow food, forests may be cleared to grow them, and farming and processing release CO₂."
    ],
    terms: ["climate model", "extrapolation", "peer review", "reforestation", "carbon sink", "biofuel", "carbon neutral"],
    examiner: ["models are based on assumptions / data", "extrapolation is uncertain", "funding or bias may affect conclusions", "trees remove CO₂ by photosynthesis", "biofuel crops absorbed CO₂ as they grew"],
    mistake: "Calling biofuels completely carbon neutral. Growing, fertilising, transporting and processing them releases CO₂.",
    questions: [
      { q: "Explain why predictions about temperature in 2100 from climate models are uncertain.", marks: 3,
        ms: ["future CO₂ emissions are not known / depend on human actions", "models are based on assumptions / incomplete data", "extrapolation beyond the data range is unreliable / other factors may change"] },
      { q: "Discuss whether replacing petrol with bioethanol reduces the carbon dioxide concentration in the atmosphere.", marks: 4,
        ms: ["crops absorb CO₂ by photosynthesis as they grow", "the same CO₂ is released when burned, so close to carbon neutral", "but energy for farming, fertiliser, transport and processing releases CO₂", "clearing forests to grow crops releases CO₂ / removes a carbon sink"] }
    ]
  },

  /* ===================== Biology Unit 4, Topic 6: Microbiology, Immunity and Forensics ===================== */
  "bio-t6.0": {
    title: "Culturing and counting bacteria; growth rate (core practical 13)",
    notes: [
      "Bacteria are grown in nutrient broth (liquid) or on nutrient agar (solid), with aseptic technique to avoid contamination.",
      "Serial dilution: dilute a culture step by step (e.g. 1 cm³ into 9 cm³ water each time, giving ×10 dilutions) so colonies can be counted.",
      "Viable count: spread a known volume of a diluted sample on agar, incubate, count colonies (each from one live cell), then multiply by the dilution factor. This counts only living cells.",
      "Total count: count all cells using a haemocytometer under a microscope, or estimate using turbidity (cloudiness) with a colorimeter. This includes dead cells.",
      "Growth curve: lag phase (adapting, making enzymes), log/exponential phase (rapid division), stationary phase (birth rate = death rate, nutrients run low, waste builds up), death/decline phase.",
      "Ways to measure growth: viable counts after dilution plating; a total cell count with a haemocytometer; turbidity (cloudiness) with a colorimeter; or dry mass (filter and dry the cells, then weigh). Each has limits: turbidity and haemocytometer counts include dead cells; dry mass needs large samples and kills them.",
      "Core practical 13: follow the growth of a microorganism (e.g. yeast or a safe bacterium) in liquid culture over time, measuring turbidity or making counts at regular intervals. Plot log₁₀ of the population against time: exponential growth gives a straight line.",
      "Growth rate constant: k = (log₁₀ N − log₁₀ N₀) ÷ (0.301 × t), where N₀ is the starting population, N the population after time t, and 0.301 is log₁₀ 2. k is the number of generations per unit time."
    ],
    terms: ["aseptic technique", "serial dilution", "viable count", "total count", "haemocytometer", "turbidity", "lag / log / stationary / death phase", "dry mass", "growth rate constant"],
    examiner: ["each colony from one bacterium", "multiply by dilution factor", "lag phase: enzymes being made", "stationary: nutrients limited / toxins accumulate"],
    mistake: "Forgetting to multiply by the dilution factor and by the volume conversion when calculating cells per cm³.",
    questions: [
      { q: "A culture was diluted 10⁻⁵. 0.1 cm³ was spread on a plate and 46 colonies grew. Calculate the number of bacteria per cm³ in the original culture.", marks: 2,
        ms: ["46 ÷ 0.1 = 460 per cm³ of diluted sample", "460 × 10⁵ = 4.6 × 10⁷ per cm³"] },
      { q: "Explain the shape of the bacterial growth curve during the lag and stationary phases.", marks: 3,
        ms: ["lag: bacteria adapting / making enzymes / little division", "stationary: nutrients used up / toxic waste accumulates", "so rate of division equals rate of death"] },
      { q: "A culture contained 2.0 × 10³ cells cm⁻³. After 2.5 hours of exponential growth it contained 6.4 × 10⁴ cells cm⁻³. Calculate the growth rate constant, k, using k = (log₁₀ N − log₁₀ N₀) ÷ (0.301 × t).", marks: 2,
        ms: ["log₁₀ 6.4 × 10⁴ = 4.806 and log₁₀ 2.0 × 10³ = 3.301, difference 1.505", "k = 1.505 ÷ (0.301 × 2.5) = 2.0 per hour"] }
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
      "AIDS develops when T helper cell numbers fall so low that the immune system fails, and opportunistic infections (such as TB) take hold.",
      "Named viruses: Ebola is an RNA virus with a lipid envelope; tobacco mosaic virus (TMV) is a rod-shaped RNA virus with no envelope; HIV is an enveloped RNA retrovirus with reverse transcriptase; λ (lambda) phage is a DNA virus with no envelope that infects bacteria and can follow a lytic cycle or become latent (lysogenic) in the host's DNA."
    ],
    terms: ["virus", "capsid", "lytic cycle", "latency", "retrovirus", "reverse transcriptase", "T helper cell", "tubercle", "opportunistic infection", "Ebola", "TMV", "λ phage", "lysogeny"],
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
      "Barriers: skin (keratin, a tough outer layer, with sebum and skin flora), mucous membranes that trap pathogens, stomach acid that kills most microbes, harmless gut and skin flora that outcompete pathogens, and lysozyme in tears and saliva, which breaks down bacterial cell walls.",
      "Inflammation: damaged cells and mast cells release histamine. Arterioles dilate (more blood, redness, heat) and capillaries become more permeable, so fluid and white cells enter the tissue (swelling).",
      "Phagocytosis: neutrophils and macrophages engulf pathogens into a vesicle (phagosome). Lysosomes fuse with it and their enzymes digest the pathogen.",
      "Macrophages then present antigens from the pathogen on their surface (antigen-presenting cells), linking to the specific response.",
      "Interferon: virus-infected cells release interferon, which stops viruses replicating in nearby cells.",
      "Fever: raised body temperature slows pathogen reproduction and speeds up the immune response.",
      "Main routes in: the gas exchange surfaces (droplets breathed in, e.g. TB), the digestive system (contaminated food and water), cuts and breaks in the skin, and the reproductive system (sexually transmitted, e.g. HIV)."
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
      "Core practical 14: effect of antibiotics on bacterial growth uses antibiotic-soaked discs on an agar lawn; larger zones of inhibition mean more effective antibiotics.",
      "Hospitals follow codes of practice that came from the rise in hospital-acquired infections: rules on prescribing antibiotics (only when needed, the narrowest effective antibiotic, completing courses) and on infection control (hand hygiene, isolating infected patients, cleaning and screening)."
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
      "Antigenic variation is why new flu vaccines are needed each year.",
      "Examples of pathogens evading the immune system: HIV infects and kills the T helper cells that coordinate the response, and its antigens change rapidly; Mycobacterium tuberculosis survives inside macrophages and is walled off in tubercles, hidden from antibodies. Hosts in turn evolve better recognition and a wider variety of immune genes, which is evidence for an evolutionary race."
    ],
    terms: ["evolutionary race", "antigenic variation", "selection pressure", "co-evolution", "evade"],
    examiner: ["antigens change so memory cells / antibodies no longer complementary", "pathogen hides inside host cells", "HIV destroys T helper cells"],
    mistake: "Thinking vaccines stop working because the person loses memory cells. Usually the pathogen's antigens have changed.",
    questions: [
      { q: "Explain why a new influenza vaccine is needed every year.", marks: 3,
        ms: ["influenza virus mutates frequently", "its antigens change / antigenic variation", "memory cells / antibodies from old vaccine are not complementary to the new antigens"] },
      { q: "Describe two ways Mycobacterium tuberculosis avoids the immune system.", marks: 2,
        ms: ["survives inside macrophages after being engulfed", "thick waxy cell wall resists digestion", "lies dormant inside tubercles", "suppresses antigen presentation"] }
    ]
  },

  "bio-t6.9": {
    title: "Decomposers and carbon recycling",
    notes: [
      "Decomposers (bacteria and fungi) break down dead organisms and waste. They secrete enzymes onto the material (extracellular digestion) and absorb the products.",
      "Decomposers respire, so carbon in dead material is released to the atmosphere as CO₂. Plants then take up the CO₂ in photosynthesis, so carbon is recycled.",
      "Decomposition also releases mineral ions, such as nitrates and phosphates, back into the soil for plants to absorb.",
      "The rate of decomposition depends on temperature, water, oxygen and pH, because these affect the decomposers' enzymes and growth.",
      "If conditions prevent decomposition (e.g. waterlogged, acidic, low oxygen), carbon stays locked in dead material, which over millions of years can form peat and fossil fuels."
    ],
    terms: ["decomposer", "saprotroph", "extracellular digestion", "carbon cycle", "recycling"],
    examiner: ["decomposers secrete enzymes / extracellular digestion", "respiration by decomposers releases CO₂", "CO₂ used by plants in photosynthesis", "mineral ions returned to the soil"],
    mistake: "Saying decomposers 'eat' the material. They secrete enzymes outside their cells and then absorb the soluble products.",
    questions: [
      { q: "Describe the role of decomposers in recycling carbon.", marks: 3,
        ms: ["decomposers secrete enzymes to digest dead material / extracellular digestion", "absorb the products and respire them", "releasing CO₂ into the atmosphere, which plants use in photosynthesis"] },
      { q: "Explain why dead leaves decompose more slowly in cold, waterlogged soil.", marks: 2,
        ms: ["low temperature: enzymes work slowly / less kinetic energy", "waterlogged: little oxygen, so less aerobic respiration by decomposers"] }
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
      "Link reaction (mitochondrial matrix): pyruvate is decarboxylated (CO₂ removed) and dehydrogenated (reduced NAD formed), forming an acetyl group that combines with coenzyme A to make acetyl CoA.",
      "Krebs cycle (matrix): acetyl CoA (2C) combines with oxaloacetate (4C) to form citrate (6C). Citrate is decarboxylated and dehydrogenated in steps, regenerating oxaloacetate.",
      "Per turn of the Krebs cycle: 2 CO₂, 3 reduced NAD, 1 reduced FAD and 1 ATP (by substrate-level phosphorylation). The cycle turns twice per glucose.",
      "The main purpose of the link reaction and Krebs cycle is to produce reduced NAD and reduced FAD, which carry hydrogen to oxidative phosphorylation."
    ],
    terms: ["glycolysis", "phosphorylation", "triose phosphate", "pyruvate", "link reaction", "acetyl CoA", "Krebs cycle", "decarboxylation", "dehydrogenation", "NAD", "FAD"],
    examiner: ["glucose phosphorylated using ATP", "net 2 ATP from glycolysis", "pyruvate decarboxylated and dehydrogenated", "acetyl CoA combines with oxaloacetate", "reduced NAD / FAD produced"],
    mistake: "Saying glycolysis happens in the mitochondria. It happens in the cytoplasm; only pyruvate enters the mitochondrion.",
    questions: [
      { q: "Describe what happens in the link reaction.", marks: 3,
        ms: ["pyruvate enters the mitochondrial matrix", "decarboxylated / CO₂ removed and dehydrogenated / NAD reduced", "acetyl group combines with coenzyme A to form acetyl CoA"] },
      { q: "Explain why the Krebs cycle is described as a cycle.", marks: 2,
        ms: ["oxaloacetate is regenerated at the end", "so it can combine with another acetyl CoA"] }
    ]
  },
  "bio-t7.1": {
    title: "Oxidative phosphorylation and chemiosmosis",
    notes: [
      "Reduced NAD and reduced FAD deliver hydrogen atoms to the electron transport chain on the inner mitochondrial membrane (cristae).",
      "Hydrogen atoms split into protons (H⁺) and electrons. Electrons pass along a chain of carriers, losing energy at each step.",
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
    title: "Anaerobic respiration, respirometers and RQ (core practical 16)",
    notes: [
      "Without oxygen, oxidative phosphorylation stops. In animals, pyruvate is reduced to lactate using reduced NAD. This regenerates NAD so glycolysis can continue, making 2 ATP per glucose.",
      "Lactate is carried to the liver and converted back to pyruvate or glucose. The extra oxygen needed afterwards is the oxygen debt (excess post-exercise oxygen consumption).",
      "In plants and yeast, pyruvate is converted to ethanol and carbon dioxide.",
      "Respiratory quotient: RQ = CO₂ produced ÷ O₂ used. Carbohydrate gives RQ of 1.0, lipids about 0.7, proteins about 0.9.",
      "A respirometer measures oxygen uptake. Organisms are in a sealed tube with soda lime (absorbs CO₂). As they use oxygen, the volume of gas falls and the coloured liquid in the capillary tube moves towards them. Volume = πr² × distance moved. A control tube with glass beads of equal volume compensates for temperature and pressure changes.",
      "Core practical 16: use a simple respirometer to find the rate of respiration and RQ. Run it first with soda lime (absorbs CO₂) to measure O₂ uptake. Then run it without soda lime: the movement now shows O₂ taken in minus CO₂ given out. CO₂ produced = O₂ uptake − (movement without soda lime). RQ = CO₂ produced ÷ O₂ used. Keep the respirometer in a water bath and use a control tube with glass beads of the same volume as the organisms."
    ],
    terms: ["anaerobic respiration", "lactate", "oxygen debt", "respiratory quotient", "respirometer", "soda lime"],
    examiner: ["reduced NAD reoxidised so glycolysis continues", "soda lime absorbs CO₂", "fall in volume due to O₂ uptake", "control tube with glass beads", "volume = πr²h"],
    mistake: "Saying anaerobic respiration produces no ATP. It produces 2 ATP per glucose from glycolysis.",
    questions: [
      { q: "Explain why lactate production allows ATP to be made without oxygen.", marks: 2,
        ms: ["pyruvate reduced to lactate using reduced NAD, so NAD regenerated", "NAD needed for glycolysis to continue, producing ATP"] },
      { q: "In a respirometer the liquid moved 25 mm in 10 minutes in a capillary of radius 0.5 mm. Calculate the rate of oxygen uptake in mm³ per minute.", marks: 2,
        ms: ["volume = π × 0.5² × 25 = 19.6 mm³", "÷ 10 = 1.96 mm³ per minute"] },
      { q: "Germinating seeds took up 1.2 cm³ of oxygen in 20 minutes (with soda lime). Without soda lime, the gas volume fell by 0.3 cm³ in 20 minutes. Calculate the RQ.", marks: 2,
        ms: ["CO₂ produced = 1.2 − 0.3 = 0.9 cm³", "RQ = 0.9 ÷ 1.2 = 0.75"] }
    ]
  },
  "bio-t7.3": {
    title: "Muscles, joints and the sliding filament theory",
    notes: [
      "Skeletal muscle is made of muscle fibres containing myofibrils, which are divided into sarcomeres. Thick filaments are myosin; thin filaments are actin.",
      "A nerve impulse causes calcium ions to be released from the sarcoplasmic reticulum.",
      "Calcium ions bind to troponin, which moves tropomyosin away from the myosin-binding sites on actin.",
      "Myosin heads bind to actin, forming cross-bridges. The heads tilt (power stroke), pulling actin towards the centre of the sarcomere, and ADP and Pi are released.",
      "ATP binds to the myosin head, causing it to detach from actin. The myosin head acts as an ATPase: it hydrolyses ATP to ADP and Pi, and the energy released returns (re-cocks) the head to its original position, ready to bind again.",
      "During contraction, the sarcomere, I band and H zone shorten; the A band stays the same length.",
      "Slow twitch fibres: many mitochondria, much myoglobin, good blood supply, aerobic, resist fatigue (endurance). Fast twitch: fewer mitochondria, more anaerobic, contract fast and powerfully but tire quickly.",
      "Skeleton and movement: muscles can only pull (contract), so they work in antagonistic pairs, e.g. biceps (flexor) bends the elbow and triceps (extensor) straightens it. Tendons join muscle to bone and do not stretch, so the pull is transmitted. Ligaments join bone to bone at joints and hold them together. Synovial joints allow movement."
    ],
    terms: ["sarcomere", "actin", "myosin", "troponin", "tropomyosin", "cross-bridge", "power stroke", "sarcoplasmic reticulum", "slow / fast twitch", "antagonistic pair", "flexor", "extensor", "tendon", "ligament"],
    examiner: ["calcium ions bind to troponin", "tropomyosin moves, exposing binding sites", "myosin heads bind to actin / cross-bridges", "ATP needed to detach myosin head", "I band and H zone shorten, A band unchanged"],
    mistake: "Saying the filaments themselves shorten. They slide past each other; the filaments stay the same length.",
    questions: [
      { q: "Describe the role of calcium ions and ATP in muscle contraction.", marks: 4,
        ms: ["calcium ions bind to troponin", "tropomyosin moves to expose binding sites on actin", "myosin heads bind / cross-bridges form", "ATP binds so myosin head detaches", "ATP hydrolysis re-cocks the head"] },
      { q: "Explain why slow twitch fibres are suited to endurance.", marks: 3,
        ms: ["many mitochondria for aerobic respiration", "much myoglobin stores oxygen", "good capillary supply", "so less lactate / resist fatigue"] },
      { q: "Explain why muscles that move a joint work in antagonistic pairs.", marks: 2,
        ms: ["muscles can only contract / pull, they cannot push", "so a second muscle is needed to move the joint back / one contracts while the other relaxes (e.g. biceps flexes, triceps extends)"] }
    ]
  },
  "bio-t7.4": {
    title: "Control of heart rate and ECGs",
    notes: [
      "Heart muscle is myogenic: it contracts without nerve impulses.",
      "The sinoatrial node (SAN), the pacemaker in the right atrium wall, sends waves of electrical activity across both atria, which contract.",
      "A layer of non-conducting tissue stops the wave reaching the ventricles directly. The atrioventricular node (AVN) delays it briefly, so the atria finish emptying.",
      "The wave travels down the bundle of His and into Purkyne fibres in the ventricle walls, so ventricles contract from the apex upwards, pushing blood into the arteries.",
      "The cardiovascular centre in the medulla changes heart rate: sympathetic nerves increase SAN rate; the vagus (parasympathetic) nerve decreases it. Inputs come from chemoreceptors (CO₂, pH) and baroreceptors (pressure).",
      "An ECG shows electrical activity: P wave (atrial depolarisation), QRS complex (ventricular depolarisation), T wave (ventricular repolarisation). Heart rate = 60 ÷ time for one beat in seconds."
    ],
    terms: ["myogenic", "SAN", "AVN", "bundle of His", "Purkyne fibres", "cardiovascular centre", "sympathetic", "parasympathetic", "ECG", "P wave", "QRS", "T wave"],
    examiner: ["SAN initiates wave of excitation", "non-conducting tissue between atria and ventricles", "AVN delay allows atria to empty", "Purkyne fibres, ventricles contract from the apex upwards"],
    mistake: "Saying the brain starts each heartbeat. The SAN does; the brain only changes the rate.",
    questions: [
      { q: "Explain how the heartbeat is coordinated so that the ventricles contract after the atria.", marks: 4,
        ms: ["SAN sends wave of excitation across atria", "non-conducting tissue prevents direct spread to ventricles", "AVN delays the impulse so atria empty first", "impulse passes down bundle of His / Purkyne fibres", "ventricles contract from the apex upwards"] },
      { q: "On an ECG, one heartbeat takes 0.75 s. Calculate the heart rate.", marks: 1, ms: ["60 ÷ 0.75 = 80 beats per minute"] }
    ]
  },
  "bio-t7.5": {
    title: "Breathing, tidal volume and minute ventilation (core practical 17)",
    notes: [
      "The ventilation centre in the medulla controls breathing. During exercise, CO₂ rises and blood pH falls. Chemoreceptors in the medulla, aorta and carotid arteries detect this and send impulses to the ventilation centre, which increases the rate and depth of breathing.",
      "Tidal volume: the volume of air breathed in or out in one normal breath (about 0.5 dm³ at rest).",
      "Vital capacity: the maximum volume that can be breathed out after a maximum breath in.",
      "Minute ventilation (respiratory minute ventilation) = tidal volume × breathing rate (breaths per minute).",
      "During exercise, tidal volume and breathing rate both rise, so minute ventilation and oxygen consumption increase.",
      "Core practical 17: use spirometer traces to find tidal volume, breathing rate, minute ventilation and oxygen consumption, at rest and after exercise. Soda lime absorbs CO₂, so the trace slopes downward as oxygen is used; the slope (volume fall ÷ time) gives oxygen consumption. Without soda lime the trace stays level, because the CO₂ breathed out replaces the O₂ used. Safety: disinfect the mouthpiece, use medical-grade oxygen, stop if the person feels dizzy, and do not test people with asthma or heart problems."
    ],
    terms: ["ventilation centre", "chemoreceptors", "tidal volume", "vital capacity", "minute ventilation", "oxygen consumption", "spirometer"],
    examiner: ["increased CO₂ / decreased pH detected by chemoreceptors", "impulses to ventilation centre in medulla", "increased rate and depth", "soda lime absorbs CO₂ so trace falls as O₂ used"],
    mistake: "Saying low oxygen is the main trigger for faster breathing in exercise. The main stimulus is rising CO₂ / falling pH.",
    questions: [
      { q: "Explain how breathing rate increases during exercise.", marks: 4,
        ms: ["more CO₂ produced by respiration", "blood pH falls", "detected by chemoreceptors (medulla / aortic / carotid bodies)", "impulses sent to the ventilation centre in the medulla", "more impulses to intercostal muscles and diaphragm"] },
      { q: "A person has a tidal volume of 0.6 dm³ and a breathing rate of 15 per minute. Calculate their ventilation rate.", marks: 1,
        ms: ["0.6 × 15 = 9 dm³ per minute"] },
      { q: "On a spirometer trace (with soda lime), the volume fell by 0.60 dm³ over 50 seconds. Calculate the oxygen consumption in dm³ per minute.", marks: 2,
        ms: ["0.60 ÷ 50 = 0.012 dm³ per second", "× 60 = 0.72 dm³ per minute"] }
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
      "ADH (antidiuretic hormone): when blood water potential is low, osmoreceptors in the hypothalamus detect it and the posterior pituitary releases ADH. ADH makes the collecting duct walls more permeable to water (aquaporins inserted), so more water is reabsorbed and urine is more concentrated.",
      "Urea is made in the liver. Excess amino acids cannot be stored, so the amino group is removed (deamination) to form ammonia, which is converted into less toxic urea. The rest of the molecule is used in respiration or stored.",
      "The loop of Henle is a countercurrent multiplier: fluid flows down the descending limb and up the ascending limb in opposite directions, and the ions pumped out of the ascending limb build up an increasingly concentrated medulla deeper down. This lets water be reabsorbed from the collecting duct by osmosis all the way along it."
    ],
    terms: ["nephron", "glomerulus", "Bowman's capsule", "ultrafiltration", "selective reabsorption", "proximal convoluted tubule", "loop of Henle", "collecting duct", "ADH", "aquaporins", "osmoreceptors", "deamination", "urea", "countercurrent multiplier"],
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
    title: "Adrenaline and the fight or flight response",
    notes: [
      "When a threat is detected, the hypothalamus activates the sympathetic nervous system and the adrenal medulla releases adrenaline into the blood. This prepares the body for intense activity: the fight or flight response.",
      "Effects of adrenaline: heart rate and stroke volume increase, raising cardiac output; breathing rate and depth increase and the bronchioles dilate; blood is diverted to skeletal muscles (vasodilation there, vasoconstriction in the gut and skin); glycogen in the liver is broken down to glucose, raising blood glucose; pupils dilate and alertness increases.",
      "Together these deliver more oxygen and glucose to the muscles, so more aerobic respiration and more ATP are possible, and carbon dioxide is removed faster.",
      "Adrenaline is not lipid-soluble, so, like peptide hormones, it binds to receptors on the cell surface membrane of target cells. This activates a second messenger (cyclic AMP) inside the cell, which activates enzymes.",
      "Nervous and hormonal coordination compared: nerve impulses are electrical (and chemical at synapses), very fast, short-lived and act on specific cells. Hormones travel in the blood, act more slowly, last longer and can affect any cell that has the right receptors.",
      "Many responses use both: sympathetic nerves act within a second, and adrenaline keeps the response going."
    ],
    terms: ["adrenaline", "adrenal medulla", "fight or flight", "sympathetic nervous system", "second messenger", "cyclic AMP", "target cell", "cardiac output"],
    examiner: ["increases heart rate / cardiac output", "more oxygen and glucose delivered to muscles", "glycogen converted to glucose in the liver", "binds to receptors on the cell surface membrane", "second messenger / cAMP activates enzymes", "vasodilation of arterioles supplying muscles"],
    mistake: "Saying adrenaline enters cells to act. It binds to receptors on the cell surface and acts through a second messenger.",
    questions: [
      { q: "Explain how adrenaline increases the energy available to skeletal muscles during the fight or flight response.", marks: 4,
        ms: ["heart rate / stroke volume / cardiac output increases", "breathing rate and depth increase / bronchioles dilate, so more oxygen taken in", "blood diverted to muscles by vasodilation (and away from the gut by vasoconstriction)", "glycogen broken down to glucose in the liver, raising blood glucose", "more aerobic respiration, so more ATP in muscles"] },
      { q: "Give two differences between nervous and hormonal coordination.", marks: 2,
        ms: ["nervous is faster", "nervous effects are short-lived / hormonal effects last longer", "nervous acts on specific cells via neurones; hormones reach all cells with receptors via the blood", "nervous signal is electrical (and chemical at synapses); hormonal is chemical only"] }
    ]
  },

  "bio-t7.9": {
    title: "Core practical 15: redox indicators and yeast",
    notes: [
      "In respiration, dehydrogenase enzymes remove hydrogen from substrates (e.g. in glycolysis and the Krebs cycle). A redox indicator can accept this hydrogen in place of NAD, and changes colour when it is reduced.",
      "Indicators: methylene blue and DCPIP go from blue to colourless when reduced. TTC (triphenyltetrazolium chloride) goes from colourless to red.",
      "Method: mix yeast suspension and glucose solution in a test tube in a water bath at the chosen temperature. Add a few drops of methylene blue and time how long it takes to go colourless (compare with a colour standard). Rate of respiration ∝ 1 ÷ time.",
      "Do not shake the tube, because oxygen from the air would re-oxidise the indicator and turn it blue again. Use a control with boiled (denatured) yeast.",
      "Variables to investigate: temperature, glucose concentration or type of sugar. Control the volume and concentration of yeast, glucose and indicator."
    ],
    terms: ["redox indicator", "dehydrogenase", "methylene blue", "TTC", "DCPIP", "reduced"],
    examiner: ["indicator accepts hydrogen / is reduced", "rate = 1 / time", "do not shake / oxygen re-oxidises the indicator", "boiled yeast control"],
    mistake: "Shaking the tube to mix it. Oxygen dissolves and re-oxidises the indicator, so the colour returns.",
    questions: [
      { q: "Methylene blue took 120 s to decolourise at 25 °C and 40 s at 35 °C. Calculate the rate at each temperature and the factor by which the rate increased.", marks: 2,
        ms: ["rates = 1/120 = 0.0083 s⁻¹ and 1/40 = 0.025 s⁻¹", "increase = 3 times"] },
      { q: "Explain why methylene blue turns colourless when added to respiring yeast.", marks: 2,
        ms: ["dehydrogenase enzymes remove hydrogen from substrates in respiration", "methylene blue accepts the hydrogen / is reduced, which makes it colourless"] }
    ]
  },

  /* ===================== Biology Unit 5, Topic 8: Coordination, Response and Gene Technology ===================== */
  "bio-t8.0": {
    title: "Neurones and the action potential",
    notes: [
      "Neurones carry electrical impulses. Motor neurones have a cell body, dendrites, and a long axon, often wrapped in a myelin sheath made by Schwann cells with gaps called nodes of Ranvier.",
      "Resting potential (about −70 mV): the sodium-potassium pump moves 3 Na⁺ out and 2 K⁺ in. The membrane is more permeable to K⁺, which diffuses out. The inside is negative relative to the outside: the membrane is polarised.",
      "Depolarisation: a stimulus opens voltage-gated sodium channels. Na⁺ diffuses in, making the inside positive (about +40 mV).",
      "Repolarisation: sodium channels close and voltage-gated potassium channels open. K⁺ diffuses out, making the inside negative again. Hyperpolarisation briefly overshoots below resting potential.",
      "Refractory period: sodium channels cannot reopen for a short time, so impulses travel in one direction and are separate.",
      "Saltatory conduction: in myelinated neurones, depolarisation only occurs at nodes of Ranvier, so impulses jump from node to node and travel faster. Larger axon diameter also increases speed.",
      "All-or-nothing: an action potential only happens if the threshold is reached, and it is always the same size. A stronger stimulus causes more frequent impulses.",
      "Three types of neurone: sensory neurones carry impulses from receptors to the CNS (cell body in the middle, just outside the spinal cord); relay neurones in the CNS connect sensory and motor neurones; motor neurones carry impulses from the CNS to effectors (muscles or glands), with the cell body in the CNS."
    ],
    terms: ["resting potential", "sodium-potassium pump", "depolarisation", "repolarisation", "voltage-gated channel", "threshold", "refractory period", "myelin", "saltatory conduction", "sensory neurone", "relay neurone", "motor neurone"],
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
      "Drugs can mimic neurotransmitters, block receptors, stop breakdown or reuptake, or change release. Examples you need: nicotine mimics acetylcholine and binds to nicotinic receptors, stimulating the postsynaptic neurone; lidocaine blocks voltage-gated sodium channels, so no action potential is produced (local anaesthetic); cobra venom (alpha-toxin) binds to acetylcholine receptors and blocks them, causing paralysis; L-DOPA is converted to dopamine in the brain (treats Parkinson's disease); MDMA increases serotonin in the cleft by blocking its reuptake and causing more release; SSRIs block serotonin reuptake."
    ],
    terms: ["presynaptic", "postsynaptic", "synaptic cleft", "neurotransmitter", "acetylcholine", "acetylcholinesterase", "reuptake", "summation", "nicotine", "lidocaine", "alpha-toxin", "L-DOPA"],
    examiner: ["calcium ions enter the presynaptic knob", "vesicles fuse with membrane, exocytosis", "neurotransmitter diffuses across cleft", "binds to complementary receptors", "sodium ions enter, depolarisation", "neurotransmitter broken down / reabsorbed"],
    mistake: "Saying the impulse 'jumps' across the synapse. It is carried by a chemical (neurotransmitter) diffusing across.",
    questions: [
      { q: "Describe how an impulse is transmitted across a synapse.", marks: 4,
        ms: ["action potential causes calcium ions to enter the presynaptic knob", "vesicles fuse with presynaptic membrane, releasing neurotransmitter", "neurotransmitter diffuses across the cleft", "binds to receptors on postsynaptic membrane", "sodium ions enter, depolarising the postsynaptic membrane"] },
      { q: "Explain why a drug that inhibits acetylcholinesterase causes continuous muscle contraction.", marks: 2,
        ms: ["acetylcholine not broken down so remains bound to receptors", "postsynaptic membrane stays depolarised / continuous impulses to the muscle"] },
      { q: "Lidocaine is a local anaesthetic that blocks voltage-gated sodium channels. Explain how it stops a person feeling pain.", marks: 3,
        ms: ["sodium ions cannot enter the sensory neurone (axon membrane)", "so no depolarisation / threshold not reached / no action potential", "so no impulses reach the brain / CNS"] }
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
      "Phytochrome is a plant pigment with two forms, Pr and Pfr (also written PR and PFR): Pr absorbs red light (660 nm) and changes to Pfr; Pfr absorbs far-red light (730 nm) and changes back to Pr. Pfr slowly converts to Pr in the dark.",
      "Pfr is the active form. It affects transcription of genes, controlling germination, flowering (photoperiodism) and stem growth.",
      "Auxins such as IAA are made in shoot tips and diffuse down the shoot. They increase cell elongation in shoots by loosening cell walls (acidifying them).",
      "Phototropism: light on one side causes auxin to move to the shaded side. Cells there elongate more, so the shoot bends towards the light.",
      "In roots, high auxin concentration inhibits elongation, so roots bend the other way in gravitropism.",
      "Gibberellins are plant growth regulators that cause stem elongation and trigger seed germination. Like Pfr, they act by changing gene transcription: in germinating cereal grains they switch on the genes for amylase (see core practical 18)."
    ],
    terms: ["phytochrome", "Pr", "Pfr", "photoperiodism", "auxin", "IAA", "cell elongation", "phototropism", "gibberellin"],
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
    title: "The brain and brain imaging",
    notes: [
      "Cerebral hemispheres (cerebrum): conscious thought, memory, language, interpreting the senses and starting voluntary movement. The outer layer, the cerebral cortex, is folded, giving a large surface area.",
      "Hypothalamus: controls body temperature, water balance (osmoreceptors) and other homeostasis, and controls the pituitary gland.",
      "Pituitary gland: releases hormones such as ADH (from the posterior pituitary) and hormones that control other endocrine glands.",
      "Cerebellum: coordinates movement, balance and posture, using information from muscles and the inner ear.",
      "Medulla oblongata: controls automatic functions, including heart rate (cardiovascular centre) and breathing (ventilation centre).",
      "CT (computed tomography): X-rays from many angles give cross-sectional images. Good for showing bleeding, bone and tumours, but uses ionising radiation and shows less soft-tissue detail than MRI.",
      "MRI (magnetic resonance imaging): strong magnetic fields and radio waves give detailed images of soft tissue, with no ionising radiation. Used to find tumours, damage after a stroke and multiple sclerosis lesions. Not suitable for people with some metal implants or pacemakers.",
      "fMRI (functional MRI): detects changes in blood oxygenation, so it shows which brain regions are active during a task (active areas receive more oxygenated blood).",
      "PET (positron emission tomography): a radioactive tracer (e.g. labelled glucose) is injected; active regions take up more, showing metabolic activity. Used to study brain function and diagnose conditions such as Alzheimer's disease and tumours. It uses ionising radiation."
    ],
    terms: ["cerebrum", "cerebral cortex", "hypothalamus", "pituitary", "cerebellum", "medulla oblongata", "CT", "MRI", "fMRI", "PET"],
    examiner: ["fMRI detects increased oxygenated blood flow to active areas", "MRI uses no ionising radiation", "PET uses a radioactive tracer", "CT uses X-rays", "cerebellum coordinates movement and balance", "medulla controls heart rate and breathing"],
    mistake: "Saying MRI shows brain activity. Plain MRI shows structure; fMRI and PET show activity.",
    questions: [
      { q: "After a head injury, a patient has problems with balance and coordinated movement. Suggest which region of the brain is damaged and an imaging method to confirm it, with a reason.", marks: 3,
        ms: ["cerebellum", "MRI (or CT)", "MRI gives detailed images of soft tissue without ionising radiation / CT quickly shows bleeding or damage"] },
      { q: "Explain how fMRI shows which part of the brain is used during a memory task.", marks: 3,
        ms: ["active neurones respire more / need more oxygen", "more oxygenated blood flows to active regions", "fMRI detects the change in blood oxygenation, so active regions show up"] },
      { q: "Give one advantage of MRI over CT.", marks: 1,
        ms: ["no ionising radiation / better detail of soft tissue"] }
    ]
  },
  "bio-t8.5": {
    title: "Habituation in snails (recommended practical)",
    notes: [
      "Habituation is learning to ignore a repeated stimulus that is not harmful, so energy is not wasted on unnecessary responses.",
      "Mechanism: with repeated stimulation, fewer calcium channels open in the presynaptic knob, so less neurotransmitter is released and the postsynaptic neurone is less likely to fire.",
      "Method: let a snail acclimatise on a clean surface. Touch it gently on the head with a cotton bud and time how long its tentacles take to re-emerge. Repeat at fixed intervals (e.g. every 1 minute) for 10 or more touches.",
      "Expected result: the time to re-emerge decreases as the snail habituates.",
      "Control: same pressure of touch, same place, same interval, same temperature and humidity. Use several snails and take a mean.",
      "Ethics: handle snails gently, keep them moist, return them to their habitat.",
      "Habituation is a recommended practical, not one of the 18 core practicals, but it is a good context for planning and evaluation questions in Unit 6."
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
      "Peptide hormones (e.g. insulin) and amine hormones such as adrenaline cannot cross the membrane. They bind to receptors on the cell surface, activating a second messenger such as cyclic AMP inside the cell.",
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
      "Benefits: higher yields, less pesticide, more nutritious food, medicines. Concerns: genes spreading to wild relatives, effects on non-target insects, reduced biodiversity, corporate control of seed, and long-term health effects being unknown.",
      "Drugs from GM organisms: GM bacteria make human insulin and growth hormone; GM plants can make vaccines and medicines; GM animals (pharming) can secrete human proteins, such as antithrombin, in their milk. Benefits: large amounts of pure human protein at lower cost. Concerns: animal welfare, and the risk of genes or products causing harm."
    ],
    terms: ["recombinant DNA", "restriction enzyme", "sticky ends", "DNA ligase", "plasmid", "vector", "transformation", "marker gene", "GM organism", "pharming"],
    examiner: ["same restriction enzyme cuts gene and plasmid", "complementary sticky ends", "DNA ligase joins sugar-phosphate backbone", "marker genes identify transformed bacteria", "balanced benefits and risks"],
    mistake: "Saying ligase forms hydrogen bonds. Ligase forms phosphodiester bonds in the sugar-phosphate backbone.",
    questions: [
      { q: "Describe how a gene can be inserted into a bacterial plasmid.", marks: 4,
        ms: ["gene cut out with a restriction enzyme", "plasmid cut with the same restriction enzyme", "complementary sticky ends", "DNA ligase joins gene into plasmid", "plasmid taken up by bacteria / transformation"] },
      { q: "Evaluate the use of pest-resistant GM crops.", marks: 4,
        ms: ["higher yield / less crop lost", "less pesticide spraying, saving money / less environmental damage", "gene may transfer to wild plants / superweeds", "may harm non-target insects / reduce biodiversity", "pests may evolve resistance", "judgement"] },
      { q: "Give one benefit and one concern of producing a human protein in the milk of GM goats.", marks: 2,
        ms: ["benefit: large quantities / pure human protein / cheaper / easy to collect from milk", "concern: animal welfare / ethical objections / possible health effects on the animals / risk of contamination"] }
    ]
  },

  "bio-t8.9": {
    title: "Reflex arcs and the nervous system",
    notes: [
      "The central nervous system (CNS) is the brain and spinal cord. The peripheral nervous system (PNS) is all the neurones outside it, carrying impulses to and from the CNS.",
      "A reflex is a rapid, automatic (involuntary) response to a stimulus. It protects the body, e.g. withdrawing a hand from something hot.",
      "Reflex arc: stimulus → receptor → sensory neurone → relay neurone in the spinal cord → motor neurone → effector (muscle) → response.",
      "Reflexes are fast because there are few synapses and the impulse does not have to go through the conscious parts of the brain. The brain is informed afterwards.",
      "The spinal cord has grey matter in the centre (cell bodies, relay neurones and synapses) surrounded by white matter (myelinated axons). Sensory neurones enter through the dorsal root and motor neurones leave through the ventral root."
    ],
    terms: ["CNS", "PNS", "reflex arc", "receptor", "effector", "relay neurone", "spinal cord", "grey matter", "white matter"],
    examiner: ["receptor detects stimulus", "sensory neurone to relay neurone in spinal cord", "motor neurone to effector", "few synapses so fast", "involuntary / not under conscious control"],
    mistake: "Saying reflexes are controlled by the brain. A spinal reflex is coordinated in the spinal cord; the brain is informed afterwards.",
    questions: [
      { q: "Describe the pathway of a reflex arc that causes you to pull your hand away from a hot object.", marks: 4,
        ms: ["temperature / pain receptor in the skin detects the stimulus", "impulse travels along a sensory neurone to the spinal cord", "relay neurone in the spinal cord passes it to a motor neurone", "motor neurone carries impulse to muscle (effector), which contracts"] },
      { q: "Explain why a reflex response is faster than a voluntary response.", marks: 2,
        ms: ["fewer neurones / synapses in the pathway", "impulse does not pass through the conscious brain / is coordinated by the spinal cord"] }
    ]
  },

  "bio-t8.10": {
    title: "Core practical 18: gibberellin and amylase",
    notes: [
      "When a cereal grain (e.g. barley) absorbs water, the embryo releases gibberellin. Gibberellin switches on genes in the aleurone layer for amylase. Amylase hydrolyses starch in the endosperm to maltose, which the embryo uses for respiration and growth.",
      "Core practical 18: soak grains (or grains with the embryo removed) in water or gibberellin solutions of different concentrations. Cut them in half and place the cut surface on a starch agar plate. Incubate at a fixed temperature.",
      "Amylase diffuses into the agar and breaks down the starch. Flood the plate with iodine solution: the agar turns blue-black where starch remains and leaves a clear zone where it has been digested.",
      "Measure the diameter of each clear zone and calculate its area (πr²). A larger area means more amylase was produced. Area increases with the square of the radius, so differences show up more clearly.",
      "Controls: grains with the embryo removed and no gibberellin (should make little amylase), and boiled grains (amylase denatured). Keep the same number of grains, incubation time and temperature."
    ],
    terms: ["gibberellin", "aleurone layer", "endosperm", "amylase", "starch agar", "clear zone"],
    examiner: ["gibberellin stimulates amylase production", "amylase hydrolyses starch to maltose", "iodine shows remaining starch blue-black", "clear zone area measures amylase activity"],
    mistake: "Saying gibberellin digests the starch. Gibberellin switches on amylase genes; amylase digests the starch.",
    questions: [
      { q: "Explain how gibberellin causes the starch in a germinating barley grain to be used by the embryo.", marks: 3,
        ms: ["gibberellin from the embryo switches on genes in the aleurone layer", "amylase is made and secreted into the endosperm", "amylase hydrolyses starch to maltose / sugars for respiration by the embryo"] },
      { q: "A clear zone on a starch agar plate had a diameter of 12 mm. Calculate its area.", marks: 1,
        ms: ["π × 6² = 113 mm²"] }
    ]
  },

  "bio-t8.11": {
    title: "Microarrays and bioinformatics",
    notes: [
      "A DNA microarray is a small slide with thousands of different DNA probes fixed in a grid. Each probe is a short single-stranded sequence complementary to one gene or allele.",
      "To find which genes are expressed, mRNA is extracted from cells and converted to fluorescently labelled cDNA with reverse transcriptase. The labelled cDNA is washed over the array and binds (hybridises) to complementary probes. A scanner detects fluorescence: the brighter the spot, the more that gene is expressed.",
      "Microarrays can compare gene expression in healthy and diseased cells (e.g. cancer), and identify alleles that affect disease risk or how a person responds to a drug.",
      "Bioinformatics is the use of computers and statistics to store, search and analyse huge amounts of biological data, such as genome sequences and microarray results. It is needed because the data sets are far too large to analyse by hand.",
      "Ethical issues: who can see genetic data (insurers, employers), consent, and the stress of learning about disease risks."
    ],
    terms: ["DNA microarray", "probe", "hybridise", "cDNA", "fluorescent label", "bioinformatics", "gene expression"],
    examiner: ["probes complementary to genes", "labelled cDNA hybridises to probes", "fluorescence shows which genes are expressed", "computers analyse large data sets"],
    mistake: "Saying the microarray detects proteins. It detects nucleic acids (DNA or cDNA made from mRNA).",
    questions: [
      { q: "Describe how a DNA microarray can show which genes are being expressed in a cancer cell.", marks: 4,
        ms: ["mRNA extracted from the cells", "reverse transcriptase makes cDNA, labelled with a fluorescent tag", "cDNA hybridises to complementary probes on the array", "fluorescent spots show which genes are expressed / brightness shows how much"] },
      { q: "Explain why bioinformatics is needed to analyse microarray data.", marks: 2,
        ms: ["thousands of genes / very large amount of data", "computers can store, compare and analyse it quickly / find patterns statistically"] }
    ]
  },

  "bio-t8.12": {
    title: "The scientific article (Unit 5)",
    notes: [
      "The Unit 5 paper (WBI15) includes questions on a scientific article that Pearson releases to schools several weeks before the exam. In recent papers the article question was worth about 20 of the 90 marks, so preparing it well is one of the most valuable things you can do for Unit 5.",
      "The questions test three things: understanding the article itself (its terms, methods and data), linking it to biology you know from the whole course (synoptic questions often reach back to Units 1, 2 and 4), and judging the science (the methods, sample sizes, controls, data and conclusions of the studies it describes).",
      "Prepare actively: read it several times; make a glossary of every technical term and abbreviation; for each paragraph write one sentence on what it says and which specification topics it links to; redraw each figure and describe what it shows in words, with numbers.",
      "Expect calculations from data in the article: percentage change, ratios, rates, magnification and means. Practise them on every table or figure in the article before the exam.",
      "Write your own questions on the article in the style of the paper, with mark schemes, and swap them with a friend. Ask: what would an examiner want me to explain here, and which part of the specification is that?",
      "In the exam you get a clean copy of the article. Your own notes are not allowed in, so the preparation has to be in your head. Answer using the article's evidence plus your own knowledge, and quote figures from it where they help.",
      "Evaluation questions about studies in the article want specific points: sample size and how representative it is, controls and matched groups, how variables were measured, whether results were repeated or statistically tested, and whether a correlation could have another explanation."
    ],
    terms: ["pre-released article", "synoptic", "glossary", "evaluate", "sample size", "control group", "correlation"],
    examiner: ["link to named biology from the specification", "quote data from the article with units", "specific limitation of the study (e.g. small sample, no control)", "correlation does not prove causation"],
    mistake: "Reading the article only once and hoping to work it out in the exam. Students who make a glossary, link each paragraph to the specification and practise their own questions do much better.",
    questions: [
      { q: "Article extract: “Brown adipose tissue (BAT) is specialised for heat production. Its cells contain many mitochondria whose inner membranes contain uncoupling protein 1 (UCP1), a channel that lets protons flow back into the matrix without passing through ATP synthase. Cold exposure increases BAT activity in adults.” Explain how UCP1 allows BAT to produce heat.", marks: 3, n: [1],
        ms: ["protons are pumped into the intermembrane space by the electron transport chain", "UCP1 lets protons return to the matrix without passing through ATP synthase, so less ATP is made", "the energy from the proton gradient is released as heat instead"] },
      { q: "Article extract: “In a study of 24 healthy men, BAT activity was measured by PET scanning after two hours at 16 °C. Men with the most active BAT had a lower mean body mass index (22.1) than men with the least active BAT (25.4).” Evaluate whether this study shows that active BAT prevents obesity.", marks: 4, n: [6],
        ms: ["shows a correlation between BAT activity and lower BMI", "correlation does not prove cause: lower body fat could increase BAT activity, or other factors (exercise, diet, genes) may explain both", "small sample (24) and men only, so not representative", "no statistical test / spread of data given, so the difference may not be significant"] },
      { q: "Suggest how a PET scan can show which tissues are most active, using a tracer of radioactively labelled glucose.", marks: 2, n: [1],
        ms: ["active tissues respire more, so take up more glucose (tracer)", "the scanner detects where most radiation is emitted, showing the most active tissue"] }
    ]
  }

});
/* END: bio-u5 */

/* LESSONS: bio-u6 */
Object.assign(LESSONS, {
  /* ===================== Biology Unit 6: Practical Skills II ===================== */
  "bio-p2.0": {
    title: "The Unit 4 and 5 core practicals (CP10–CP18) at a glance",
    notes: [
      "Unit 6 (WBI16) is a written paper testing practical skills from core practicals 10 to 18, at a higher level than Unit 3: planning, statistics (chi-squared, t-test, correlation coefficients) and deeper evaluation.",
      "Unit 4: CP10 factors affecting the rate of photosynthesis in an aquatic plant; CP11 ecology of a habitat with quadrats, transects and abiotic measurements; CP12 effect of temperature on the development of organisms (e.g. brine shrimp hatching); CP13 growth of microorganisms in liquid culture; CP14 effect of antibiotics on bacterial growth (aseptic technique).",
      "Unit 5: CP15 a redox indicator to investigate respiration in yeast; CP16 a simple respirometer to find the rate of respiration and RQ; CP17 spirometer traces at rest and after exercise; CP18 production of amylase in germinating cereal grains (effect of gibberellin).",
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
        ms: ["IV: temperature, at least five values, e.g. 20–60 °C in 10 °C steps, water bath", "DV: volume of CO₂ / gas produced per minute, gas syringe / respirometer, or rate of methylene blue decolourisation", "control: concentration / volume of glucose solution", "control: mass / concentration of yeast", "control: pH with buffer / time acclimatised", "repeats at each temperature and mean", "control experiment, e.g. boiled yeast", "risk: hot water / glassware"] }
    ]
  },
  "bio-p2.2": {
    title: "Statistical tests",
    notes: [
      "Use a statistical test to decide whether results are significant or could be due to chance. State a null hypothesis: there is no difference / no correlation / no association.",
      "Choosing a test (the specification names three: chi-squared, Student's t-test and a correlation coefficient): a correlation coefficient, usually Spearman's rank, for a relationship between two variables; Student's t-test for a difference between two means; chi-squared for observed vs expected frequencies (e.g. genetic ratios or categories).",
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

