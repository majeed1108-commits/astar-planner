/* -----------------------------------------------------------------------
   BIOLOGY: EXAM-DEMAND ADDITIONS (v5.5 teacher review)
   Added after reading 24 full Pearson mark schemes for WBI11, WBI12,
   WBI14 and WBI15 (October 2023 to June 2025) and the practical papers.
   The real papers give about 14% of their marks to 5 to 6 mark written
   answers, about 10% to calculations and about 10% to data analysis, and
   Unit 5 gives about 20 marks to the pre-released scientific article.
   These questions fill those gaps. All are original, written for this app.

   Each question is APPENDED to its lesson, so saved scores (stored by
   question number) never move. Extra fields:
     table  : a data table shown with the question
     levels : the real exam marks this answer in levels (indicative content)
     n      : the lesson notes that explain the question (for "why marks were lost")
     ans / worked : final answer and full working for calculations
   ----------------------------------------------------------------------- */
(function () {
  const add = (id, qs, examples) => {
    const L = LESSONS[id];
    if (!L) throw new Error("exam-biology: no lesson " + id);
    L.questions.push(...qs);
    if (examples) L.examples = (L.examples || []).concat(examples);
  };

  /* ===================== Unit 1, Topic 1 ===================== */
  add("bio-t1.0", [
    { q: "Describe how water molecules arrange themselves around a sodium ion and a chloride ion, and explain why this allows sodium chloride to dissolve.", marks: 3, n: [0, 2],
      ms: ["the δ− oxygen of water molecules faces / is attracted to the positive sodium ion", "the δ+ hydrogens of water molecules face / are attracted to the negative chloride ion", "the ions become surrounded by water molecules / separated from each other, so they dissolve"] }
  ]);

  add("bio-t1.1", [
    { q: "Describe how two α-glucose molecules join to form maltose. In your answer name the reaction, the bond formed and the carbon atoms involved.", marks: 3, n: [1, 3],
      ms: ["condensation reaction, releasing a molecule of water", "between carbon 1 of one glucose and carbon 4 of the other", "forming an α-1,4 glycosidic bond"] }
  ]);

  add("bio-t1.2", [
    { q: "In a study, 800 adults were split into two groups of 400. One group ate a diet high in saturated fat and the other a diet in which most fat was polyunsaturated. They were followed for five years. Calculate the percentage decrease in CVD events in the polyunsaturated group compared with the saturated group.", marks: 2, n: [5],
      table: { cap: "Results after five years", head: ["Diet", "Mean LDL / mmol dm⁻³", "Mean HDL / mmol dm⁻³", "CVD events per 1000 people"], rows: [["High saturated fat", "3.9", "1.1", "21"], ["Mostly polyunsaturated fat", "3.1", "1.3", "15"]] },
      ms: ["(21 − 15) ÷ 21 × 100", "= 28.6% (accept 29%)"], ans: "28.6% decrease",
      worked: ["Percentage decrease = (original − new) ÷ original × 100.", "(21 − 15) ÷ 21 × 100 = 6 ÷ 21 × 100 = 28.6%."] },
    { q: "Using the data in the table and your own knowledge, evaluate the claim that replacing saturated fat with polyunsaturated fat reduces the risk of CVD.", marks: 6, levels: true, n: [5, 3],
      table: { cap: "Results after five years", head: ["Diet", "Mean LDL / mmol dm⁻³", "Mean HDL / mmol dm⁻³", "CVD events per 1000 people"], rows: [["High saturated fat", "3.9", "1.1", "21"], ["Mostly polyunsaturated fat", "3.1", "1.3", "15"]] },
      ms: ["supports: LDL lower in the polyunsaturated group (3.1 vs 3.9 mmol dm⁻³, about 20% lower)", "supports: HDL higher (1.3 vs 1.1 mmol dm⁻³)", "supports: fewer CVD events (15 vs 21 per 1000, about 29% fewer)", "mechanism: less LDL means less cholesterol deposited in artery walls, so less atheroma; HDL carries cholesterol to the liver", "against: no standard deviations / statistical test, so the difference may not be significant", "against: other risk factors (smoking, exercise, body mass, total energy intake) not stated as controlled / diet may be self-reported", "against: one study, five years only, 400 per group; needs repeating", "a judgement, e.g. the data support the claim but do not prove it"] }
  ]);

  add("bio-t1.3", [
    { q: "Calculate the surface area to volume ratio of a cube with sides of 2 mm and of a cube with sides of 4 mm. Use your answers to explain why a large organism needs a mass transport system.", marks: 3, n: [0, 1],
      ms: ["2 mm cube: 24 ÷ 8 = 3 : 1", "4 mm cube: 96 ÷ 64 = 1.5 : 1", "larger organism has a smaller SA:V ratio, so diffusion across its surface cannot supply all cells / distances too great, so mass transport is needed"],
      ans: "3 : 1 and 1.5 : 1",
      worked: ["2 mm cube: surface area = 6 × 2² = 24 mm², volume = 2³ = 8 mm³, ratio 24 ÷ 8 = 3 : 1.", "4 mm cube: surface area = 6 × 4² = 96 mm², volume = 4³ = 64 mm³, ratio 96 ÷ 64 = 1.5 : 1.", "Doubling the side halves the ratio: there is less surface per unit volume to supply the cells."] }
  ]);

  add("bio-t1.4", [
    { q: "An artery has a wall thickness of 1.2 mm and a lumen diameter of 4.0 mm. Calculate the ratio of wall thickness to lumen diameter, and the cross-sectional area of the lumen. Use π = 3.14.", marks: 3, n: [0],
      ms: ["ratio = 1.2 ÷ 4.0 = 0.30 / 1 : 3.3", "radius = 2.0 mm", "area = 3.14 × 2.0² = 12.6 mm²"], ans: "0.30 (1 : 3.3); 12.6 mm²",
      worked: ["Ratio = wall thickness ÷ lumen diameter = 1.2 ÷ 4.0 = 0.30, which is 1 : 3.3.", "The lumen is a circle: radius = 4.0 ÷ 2 = 2.0 mm.", "Area = πr² = 3.14 × 2.0² = 12.6 mm²."] }
  ]);

  add("bio-t1.5", [
    { q: "The table shows pressures in the left side of the heart during one cardiac cycle. Give one time when (i) the atrioventricular valve is closed and the semilunar valve is open, and (ii) both valves are closed. Explain each answer using the pressures.", marks: 4, n: [3, 4, 5, 6],
      table: { cap: "Pressure / kPa", head: ["Time / s", "Left atrium", "Left ventricle", "Aorta"], rows: [["0.0", "1.0", "0.5", "10.5"], ["0.1", "1.5", "1.0", "10.0"], ["0.2", "0.5", "8.0", "9.8"], ["0.3", "0.6", "16.0", "15.0"], ["0.4", "0.8", "12.0", "13.5"], ["0.5", "1.0", "0.8", "11.0"]] },
      ms: ["(i) 0.3 s", "ventricle pressure (16.0) above atrium (0.6) so AV valve closed, and above aorta (15.0) so semilunar valve open", "(ii) 0.2 s (or 0.4 s)", "ventricle pressure above atrium so AV valve closed, but below aorta so semilunar valve closed"] }
  ]);

  add("bio-t1.6", [
    { q: "Explain how damage to the endothelium of a coronary artery can lead to a myocardial infarction.", marks: 6, n: [3, 4, 5, 6, 0],
      ms: ["endothelium damaged, e.g. by high blood pressure / chemicals from smoking", "inflammatory response: white blood cells move into the artery wall", "LDL / cholesterol builds up in the wall, with calcium salts and fibrous tissue, forming an atheroma", "lumen narrows / artery less elastic, raising blood pressure and causing more damage", "atheroma ruptures, exposing collagen; platelets release thromboplastin", "prothrombin → thrombin; fibrinogen → fibrin mesh traps cells: a clot (thrombus) forms", "clot blocks the coronary artery, so heart muscle gets less oxygen / glucose", "heart muscle cannot respire aerobically and dies"] }
  ]);

  add("bio-t1.7", [
    { q: "In a population of 2.4 million adults, 31% have high blood pressure. Doctors estimate that 18% of people with high blood pressure will develop CVD within 10 years. Calculate how many people with high blood pressure are expected to develop CVD in that time.", marks: 2, n: [2],
      ms: ["2.4 × 10⁶ × 0.31 = 744 000 with high blood pressure", "744 000 × 0.18 = 133 920 (about 134 000)"], ans: "about 134 000 (133 920)",
      worked: ["People with high blood pressure: 2 400 000 × 0.31 = 744 000.", "Expected to develop CVD: 744 000 × 0.18 = 133 920, about 134 000."] },
    { q: "Describe what the data show about the effects of blood pressure and age on the death rate from CVD. Use figures from the table.", marks: 4, n: [1, 2, 3],
      table: { cap: "CVD deaths per 10 000 people per year", head: ["Systolic blood pressure / mmHg", "Aged 40–49", "Aged 60–69"], rows: [["below 120", "5", "20"], ["120–139", "8", "33"], ["140–159", "15", "60"], ["160 or above", "28", "110"]] },
      ms: ["death rate increases as blood pressure increases, in both age groups", "manipulated figure, e.g. 5 to 28 per 10 000 (about 5.6 times) in 40–49 year olds", "death rate is higher in the older group at every blood pressure", "manipulated figure, e.g. about 4 times higher (20 vs 5; 110 vs 28)", "highest risk when high blood pressure and older age combine (110 per 10 000)"] }
  ]);

  add("bio-t1.8", [
    { q: "A student's basal metabolic rate uses 7 200 kJ a day and activity uses a further 3 100 kJ. They take in 11 500 kJ a day. 1 kg of body fat stores about 37 000 kJ. Calculate the change in their body mass after 30 days, assuming all extra energy is stored as fat.", marks: 3, n: [0],
      ms: ["energy out = 7 200 + 3 100 = 10 300 kJ; surplus = 11 500 − 10 300 = 1 200 kJ a day", "30 × 1 200 = 36 000 kJ", "36 000 ÷ 37 000 = 0.97 kg gained"], ans: "gain of about 0.97 kg",
      worked: ["Energy used per day = 7 200 + 3 100 = 10 300 kJ.", "Surplus per day = 11 500 − 10 300 = 1 200 kJ.", "Over 30 days: 30 × 1 200 = 36 000 kJ.", "Fat stored = 36 000 ÷ 37 000 = 0.97 kg, so mass increases by about 1 kg."] }
  ], [
    { q: "Worked example: a person has a waist of 94 cm and hips of 100 cm, a mass of 92 kg and a height of 1.80 m. Find their waist-to-hip ratio and BMI.",
      steps: ["Waist-to-hip ratio = waist ÷ hip = 94 ÷ 100 = 0.94. Above about 0.90 in men (0.85 in women) suggests fat stored around the abdomen.", "BMI = mass ÷ height² = 92 ÷ 1.80² = 92 ÷ 3.24 = 28.4.", "28.4 is between 25 and 29.9, so the person is overweight.", "Exam tip: square the height first, keep units (kg m⁻²) and give the category if asked."] }
  ]);

  add("bio-t1.9", [
    { q: "A 60-year-old with high blood cholesterol and a family history of CVD is offered a statin and an anticoagulant. Discuss the benefits and risks of this treatment.", marks: 6, levels: true, n: [1, 2, 4],
      ms: ["statin inhibits cholesterol synthesis in the liver, lowering LDL", "so less atheroma forms / lower risk of heart attack and stroke", "anticoagulant reduces clot formation, so lower risk of thrombosis blocking an artery", "risk: anticoagulant can cause excessive bleeding / bleeding after injury / needs monitoring", "risk: statin side effects such as muscle pain, digestive problems, rarely liver damage", "drugs reduce risk but do not cure CVD / must be taken long term / may lead to neglecting diet and exercise", "side effects vary between individuals / lifestyle change gives some benefit without these risks", "a reasoned judgement, e.g. benefits likely outweigh risks for a high-risk patient if monitored"] }
  ]);

  add("bio-t1.10", [
    { q: "A student used DCPIP to compare fresh orange juice with juice stored for 3 days. The table shows the volume of each solution needed to decolourise 1 cm³ of DCPIP. Calculate the vitamin C concentration of each juice and explain the difference.", marks: 4, n: [6, 7],
      table: { cap: "Volume needed to decolourise 1 cm³ DCPIP / cm³", head: ["Solution", "Trial 1", "Trial 2", "Trial 3"], rows: [["Vitamin C standard, 1.0 mg cm⁻³", "2.4", "2.6", "2.5"], ["Fresh juice", "4.9", "5.1", "5.0"], ["Juice stored 3 days", "7.4", "7.8", "7.6"]] },
      ms: ["means: standard 2.5 cm³, fresh 5.0 cm³, stored 7.6 cm³", "fresh = 2.5 ÷ 5.0 × 1.0 = 0.50 mg cm⁻³", "stored = 2.5 ÷ 7.6 × 1.0 = 0.33 mg cm⁻³", "vitamin C is oxidised / broken down during storage, so less is present"],
      ans: "fresh 0.50 mg cm⁻³; stored 0.33 mg cm⁻³",
      worked: ["Mean volumes: standard (2.4 + 2.6 + 2.5) ÷ 3 = 2.5 cm³; fresh 5.0 cm³; stored 7.6 cm³.", "2.5 cm³ of standard holds 2.5 mg of vitamin C, which decolourises 1 cm³ DCPIP. The juice volume that does the same job holds the same 2.5 mg.", "Fresh: 2.5 mg ÷ 5.0 cm³ = 0.50 mg cm⁻³. Stored: 2.5 ÷ 7.6 = 0.33 mg cm⁻³.", "More stored juice is needed, so it contains less vitamin C: it has been oxidised over time."] }
  ]);

  add("bio-t1.11", [
    { q: "Explain how the structure and properties of haemoglobin allow it to load oxygen in the lungs and unload it in respiring tissues.", marks: 6, n: [0, 1, 2, 3],
      ms: ["four polypeptide chains (quaternary structure), each with a haem group containing iron(II)", "each haem binds one O2, so one molecule carries four O2", "high partial pressure of oxygen in the lungs, so haemoglobin has a high affinity and becomes (almost) saturated", "binding of the first O2 changes the shape so further O2 binds more easily (cooperative binding), giving the S-shaped curve", "low partial pressure of oxygen in respiring tissues, so oxygen dissociates / is unloaded", "steep part of the curve: a small fall in pO2 releases a lot of oxygen", "high CO2 in active tissue lowers the affinity (Bohr effect), shifting the curve right, so more oxygen is unloaded"] },
    { q: "Haemoglobin is 97% saturated in the lungs and 25% saturated in an exercising muscle. Fully saturated haemoglobin carries 1.34 cm³ of oxygen per gram, and blood contains 150 g of haemoglobin per dm³. Calculate the volume of oxygen released to the muscle from each dm³ of blood.", marks: 3, n: [1, 3],
      ms: ["150 × 1.34 = 201 cm³ per dm³ when fully saturated", "fall in saturation = 97 − 25 = 72%", "0.72 × 201 = 145 cm³ (144.7)"], ans: "145 cm³ per dm³ (144.7)",
      worked: ["Oxygen capacity = 150 g × 1.34 cm³ g⁻¹ = 201 cm³ per dm³.", "Saturation falls from 97% to 25%, a fall of 72%.", "Released = 0.72 × 201 = 144.7 cm³, about 145 cm³ per dm³ of blood."] }
  ]);

  add("bio-t1.12", [
    { q: "In a randomised, double-blind trial, adults over 55 took either 400 mg of vitamin E or a placebo every day for six years. Calculate the percentage of each group that had a CVD event.", marks: 2, n: [1],
      table: { cap: "Results", head: ["Group", "Number of people", "CVD events in six years"], rows: [["Vitamin E", "7 230", "402"], ["Placebo", "7 250", "412"]] },
      ms: ["vitamin E: 402 ÷ 7 230 × 100 = 5.56%", "placebo: 412 ÷ 7 250 × 100 = 5.68%"], ans: "5.56% and 5.68%",
      worked: ["Vitamin E group: 402 ÷ 7 230 × 100 = 5.56%.", "Placebo group: 412 ÷ 7 250 × 100 = 5.68%."] },
    { q: "Using the results in the table, evaluate whether this trial shows that vitamin E supplements reduce the risk of CVD.", marks: 6, levels: true, n: [0, 1, 2],
      table: { cap: "Results", head: ["Group", "Number of people", "CVD events in six years"], rows: [["Vitamin E", "7 230", "402"], ["Placebo", "7 250", "412"]] },
      ms: ["strength: very large sample (over 14 000), so results are reliable / representative", "strength: randomised, placebo and double-blind, so bias and the placebo effect are removed", "strength: six years is long enough for CVD events to occur", "the difference is tiny (5.56% vs 5.68%) / only 10 fewer events", "no statistical test given, so the difference is probably not significant / could be due to chance", "a supplement may not act like antioxidants in food / one dose only / only people over 55", "conclusion: the trial gives no good evidence that vitamin E supplements reduce CVD risk"] }
  ]);

  /* ===================== Unit 1, Topic 2 ===================== */
  add("bio-t2.0", [
    { q: "Calculate the ratio of protein to lipid in the inner mitochondrial membrane, and explain why its composition differs from that of myelin and the red blood cell membrane.", marks: 4, n: [0],
      table: { cap: "Composition of three membranes / % by mass", head: ["Membrane", "Protein", "Lipid", "Carbohydrate"], rows: [["Myelin", "18", "79", "3"], ["Red blood cell surface membrane", "49", "43", "8"], ["Inner mitochondrial membrane", "76", "24", "0"]] },
      ms: ["76 ÷ 24 = 3.2 : 1", "inner mitochondrial membrane holds many proteins: electron carriers and ATP synthase for oxidative phosphorylation", "myelin is mostly lipid, which insulates the axon / ions cannot pass through lipid", "red blood cell membrane has more carbohydrate: glycoproteins / glycolipids act as antigens / for cell recognition"],
      ans: "3.2 : 1", worked: ["Ratio = protein ÷ lipid = 76 ÷ 24 = 3.17, so about 3.2 : 1."] },
    { q: "Pieces of beetroot were kept in water at different temperatures for 30 minutes, then the absorbance of the water was measured. Describe and explain the results.", marks: 4, n: [4, 5, 6],
      table: { cap: "Core practical 3 results", head: ["Temperature / °C", "20", "30", "40", "50", "60", "70"], rows: [["Absorbance", "0.05", "0.07", "0.12", "0.45", "0.82", "0.90"]] },
      ms: ["little change from 20 to 40 °C (0.05 to 0.12)", "large increase from 40 to 60 °C (0.12 to 0.82), then levels off", "above about 40 °C membrane proteins denature, leaving gaps in the membrane", "phospholipids gain kinetic energy / membrane more fluid", "so more red pigment (betalain) leaks out of the vacuole and cells, increasing absorbance"] }
  ]);

  add("bio-t2.1", [
    { q: "Potato cylinders were placed in sucrose solutions for 24 hours. Explain the results and estimate the concentration of sucrose solution with the same water potential as the potato cells.", marks: 4, n: [2, 3],
      table: { cap: "Percentage change in mass", head: ["Sucrose / mol dm⁻³", "0.0", "0.2", "0.4", "0.6", "0.8"], rows: [["Change in mass / %", "+18.0", "+7.5", "−2.0", "−11.0", "−16.5"]] },
      ms: ["at 0.0 and 0.2 mol dm⁻³ the solution has a higher water potential than the cells, so water enters by osmosis and mass increases", "at 0.4 mol dm⁻³ and above the solution has a lower water potential, so water leaves by osmosis and mass decreases", "no change in mass where water potentials are equal", "about 0.36 mol dm⁻³ (accept 0.34–0.38) read from where the line crosses 0%"],
      ans: "about 0.36 mol dm⁻³", worked: ["The change in mass goes from +7.5% at 0.2 to −2.0% at 0.4 mol dm⁻³, a fall of 9.5% over 0.2 mol dm⁻³.", "Zero is reached 7.5 ÷ 9.5 of the way: 0.2 + 0.2 × 7.5 ÷ 9.5 = 0.36 mol dm⁻³.", "In the exam you would plot a graph and read off where the line crosses 0%."] }
  ]);

  add("bio-t2.2", [
    { q: "Emphysema can halve the surface area of the alveoli and increase the thickness of the exchange surface from 0.5 µm to 1.5 µm. Use Fick's law to calculate by what factor the rate of diffusion falls, if the concentration gradient stays the same.", marks: 2, n: [0],
      ms: ["rate ∝ surface area ÷ thickness, so new rate = 0.5 × (0.5 ÷ 1.5) of the original", "= 1/6, so the rate falls by a factor of 6"], ans: "falls to one sixth (factor of 6)",
      worked: ["Fick's law: rate ∝ (surface area × concentration difference) ÷ thickness.", "Surface area × 0.5 and thickness × 3 (0.5 → 1.5 µm).", "New rate = 0.5 ÷ 3 = 1/6 of the original, a fall by a factor of 6."] }
  ]);

  add("bio-t2.3", [
    { q: "A polypeptide has a relative molecular mass of 33 000. The mean mass of an amino acid in a polypeptide is 110. Estimate the number of amino acids, and the minimum number of DNA bases in the part of the gene that codes for them.", marks: 2, n: [0, 1],
      ms: ["33 000 ÷ 110 = 300 amino acids", "300 × 3 = 900 bases (accept 903 including a stop codon)"], ans: "300 amino acids; 900 bases",
      worked: ["Number of amino acids = 33 000 ÷ 110 = 300.", "Each amino acid needs a triplet of bases: 300 × 3 = 900 bases (903 with the stop codon)."] }
  ]);

  add("bio-t2.4", [
    { q: "Catalase was added to hydrogen peroxide and the oxygen collected. Calculate the initial rate of reaction from the first 10 seconds, and explain why the rate then falls.", marks: 3, n: [5, 3],
      table: { cap: "Volume of oxygen collected", head: ["Time / s", "0", "10", "20", "30", "40", "60", "80"], rows: [["Volume / cm³", "0", "4.0", "7.5", "10.2", "12.0", "13.8", "14.2"]] },
      ms: ["4.0 ÷ 10 = 0.40 cm³ s⁻¹", "substrate (hydrogen peroxide) is used up / concentration falls", "so fewer collisions / fewer enzyme-substrate complexes form per second"],
      ans: "0.40 cm³ s⁻¹", worked: ["Over the first 10 s the volume rises from 0 to 4.0 cm³.", "Initial rate = 4.0 ÷ 10 = 0.40 cm³ s⁻¹. (With a curve, draw a tangent at t = 0.)"] },
    { q: "Describe how you would investigate the effect of pH on the initial rate of reaction of trypsin with milk protein (core practical 4).", marks: 6, n: [6, 5],
      ms: ["buffer solutions at a range of pH, at least five values (e.g. pH 4 to 10)", "same volume and concentration of trypsin and of milk (casein) suspension", "equilibrate tubes in a water bath at a set temperature (e.g. 35 °C) before mixing", "mix and start the timer; measure absorbance with a colorimeter at regular intervals / time until the milk clears", "initial rate from the gradient of a tangent at time zero / 1 ÷ time", "repeat at least three times at each pH and calculate a mean", "control with boiled trypsin / water in place of enzyme", "safety: trypsin is an irritant, wear eye protection"] }
  ]);

  add("bio-t2.5", [
    { q: "Describe Meselson and Stahl's experiment and explain how their results supported semi-conservative replication rather than the conservative or dispersive models.", marks: 6, n: [4, 3],
      ms: ["bacteria grown for many generations in a medium with heavy nitrogen (¹⁵N), so all DNA was heavy", "then transferred to light nitrogen (¹⁴N) and allowed to divide", "DNA extracted after each generation and centrifuged in a density gradient", "after one generation all DNA was of intermediate density (one band)", "this rules out conservative replication, which would give one heavy and one light band", "after two generations half intermediate and half light", "this rules out dispersive replication, which would give one band getting lighter", "so each new molecule has one original strand and one new strand"] },
    { q: "A sample of double-stranded DNA contains 22% adenine. Calculate the percentage of cytosine.", marks: 2, n: [1],
      ms: ["thymine = 22%, so A + T = 44%", "C + G = 56%, so cytosine = 28%"], ans: "28%",
      worked: ["A pairs with T, so T = 22% and A + T = 44%.", "C + G = 100 − 44 = 56%. C pairs with G, so C = 56 ÷ 2 = 28%."] }
  ]);

  add("bio-t2.6", [
    { q: "Describe how the base sequence of a gene is used to produce a polypeptide.", marks: 6, n: [2, 3, 4],
      ms: ["DNA unwinds and hydrogen bonds between bases break; one strand is the template", "free RNA nucleotides pair with complementary bases (U with A)", "RNA polymerase joins them to form mRNA, which leaves the nucleus through a nuclear pore", "mRNA attaches to a ribosome", "tRNA with a complementary anticodon brings a specific amino acid to each codon", "peptide bonds form between adjacent amino acids", "ribosome moves along the mRNA one codon at a time until a stop codon"] },
    { q: "An mRNA sequence is AUGGCUUGGGCCUAA. Using the table, give the sequence of amino acids coded for, and explain what this sequence shows about the genetic code.", marks: 3, n: [1],
      table: { cap: "Part of the genetic code", head: ["Codon", "AUG", "GCU", "GCC", "UGG", "UAA"], rows: [["Meaning", "Met (start)", "Ala", "Ala", "Trp", "stop"]] },
      ms: ["Met – Ala – Trp – Ala (four amino acids)", "UAA is a stop codon, so it codes for no amino acid / ends translation", "GCU and GCC both code for alanine, so the code is degenerate"] }
  ]);

  add("bio-t2.7", [
    { q: "In sickle cell anaemia a base substitution changes the mRNA codon GAG to GUG, so glutamic acid (a charged, polar R group) is replaced by valine (a non-polar R group) in the β chain of haemoglobin. Explain how this could change the function of haemoglobin.", marks: 4, n: [1, 3],
      ms: ["the primary structure / amino acid sequence changes", "different R group forms different bonds / interactions (hydrophobic instead of ionic or hydrogen bonds)", "so the tertiary / quaternary structure changes", "haemoglobin molecules stick together at low oxygen, red blood cells become sickle-shaped / carry less oxygen"] },
    { q: "A new drug is claimed to improve the function of faulty CFTR protein. Devise a clinical trial to test whether the drug improves lung function in people with cystic fibrosis.", marks: 6, n: [4, 5],
      ms: ["first test safety / dose in a small group (phase 1, healthy volunteers)", "large sample of people with CF (ideally with the same CFTR mutation)", "randomly allocated to drug or placebo groups", "double-blind", "groups matched for age, sex, severity of disease / other treatment", "measure lung function (e.g. FEV1, peak flow) or sweat chloride before and after a set period", "same dose and duration for all; compare means with a statistical test", "informed consent; record and monitor side effects"] }
  ]);

  add("bio-t2.8", [
    { q: "A woman whose father had haemophilia has children with a man who does not have haemophilia. Use a genetic diagram to find the probability that their first child is a boy with haemophilia.", marks: 3, n: [8, 9],
      ms: ["woman must be a carrier, XᴴXʰ (her father gave her Xʰ); man XᴴY", "gametes Xᴴ, Xʰ and Xᴴ, Y; offspring XᴴXᴴ, XᴴXʰ, XᴴY, XʰY", "probability of an affected boy (XʰY) = 0.25 / 1 in 4"] }
  ]);

  add("bio-t2.9", [
    { q: "A couple who are both carriers of the cystic fibrosis allele are offered either pre-implantation genetic diagnosis (PGD) or chorionic villus sampling (CVS) for their next pregnancy. Discuss the issues they should consider.", marks: 6, levels: true, n: [1, 2, 4],
      ms: ["each child has a 1 in 4 chance of having CF, so testing gives information / an informed choice", "PGD: only embryos without CF are implanted, so no termination decision", "PGD: needs IVF, which is expensive, invasive and has a low success rate; unused embryos destroyed", "CVS: done at 10–13 weeks, earlier than amniocentesis", "CVS: small risk of miscarriage / possible false results", "a positive CVS result means deciding whether to terminate, which some find unacceptable", "concerns: designer babies / devaluing people with CF / religious or personal beliefs", "a balanced conclusion: the choice depends on the couple's beliefs and the risks they accept"] }
  ]);

  /* ===================== Unit 2, Topic 3 ===================== */
  add("bio-t3.0", [
    { q: "Pancreatic cells that secrete digestive enzymes have a large nucleolus, many ribosomes, a lot of rough endoplasmic reticulum and many mitochondria. Explain why.", marks: 4, n: [1, 2, 3, 2],
      ms: ["nucleolus makes ribosomes / rRNA", "many ribosomes for synthesis of the enzymes (proteins)", "RER transports / folds the proteins and sends them in vesicles to the Golgi", "mitochondria provide ATP for protein synthesis / exocytosis"] }
  ]);

  add("bio-t3.1", [
    { q: "Pancreatic cells were given radioactive amino acids for a short time. Explain the order in which radioactivity appeared in the cell.", marks: 4, n: [1, 2, 3, 4],
      table: { cap: "First time radioactivity was detected", head: ["Location", "RER", "Golgi apparatus", "Secretory vesicles", "Outside the cell"], rows: [["Time / min", "3", "20", "40", "90"]] },
      ms: ["amino acids used to make protein on ribosomes on the RER first", "protein transported in vesicles from the RER to the Golgi", "Golgi modifies and packages it into secretory vesicles", "vesicles fuse with the cell surface membrane, releasing the protein by exocytosis"] }
  ]);

  add("bio-t3.2", [
    { q: "An electron micrograph has a magnification of × 8 000. A mitochondrion in it is 24 mm long. Calculate its actual length in µm.", marks: 2, n: [0],
      ms: ["24 ÷ 8 000 = 0.003 mm", "= 3 µm"], ans: "3 µm",
      worked: ["Actual size = image size ÷ magnification = 24 mm ÷ 8 000 = 0.003 mm.", "0.003 mm × 1000 = 3 µm."] }
  ], [
    { q: "Worked example: a scale bar on a micrograph is 20 mm long and labelled 5 µm. A cell in the image is 60 mm across. Find the magnification and the cell's actual width.",
      steps: ["Convert to the same units: 20 mm = 20 000 µm.", "Magnification = image size ÷ actual size = 20 000 µm ÷ 5 µm = × 4 000.", "Actual width = image size ÷ magnification = 60 mm ÷ 4 000 = 0.015 mm = 15 µm.", "Exam tip: write the formula, convert first, and give magnification with a × and no units."] }
  ]);

  add("bio-t3.3", [
    { q: "The table shows the number of cells in mitosis at different distances from the tip of a root. Calculate the mitotic index at 1.0 mm, and describe and explain the trend.", marks: 4, n: [6, 5],
      table: { cap: "300 cells counted at each distance", head: ["Distance from tip / mm", "0.5", "1.0", "2.0", "4.0"], rows: [["Cells in mitosis", "42", "36", "15", "3"]] },
      ms: ["36 ÷ 300 = 0.12", "mitotic index falls as distance from the tip increases", "cells near the tip are in the meristem, where cells divide", "further back, cells are elongating / differentiating and no longer divide"], ans: "0.12" },
    { q: "In a root tip the cell cycle takes 18 hours and 15% of the cells are in mitosis at any one time. Estimate how long mitosis lasts, in minutes.", marks: 2, n: [6],
      ms: ["0.15 × 18 = 2.7 hours", "= 162 minutes"], ans: "162 minutes",
      worked: ["The fraction of cells in a stage equals the fraction of the cycle spent in it.", "0.15 × 18 h = 2.7 h; 2.7 × 60 = 162 minutes."] }
  ]);

  add("bio-t3.4", [
    { q: "Human cells have 23 pairs of chromosomes. Calculate the number of different combinations of chromosomes that independent assortment alone can produce in a gamete, and explain why the real number of genetically different gametes is far larger.", marks: 3, n: [3, 2],
      ms: ["2²³", "= 8 388 608", "crossing over in prophase I creates new combinations of alleles within each chromosome"], ans: "2²³ = 8 388 608" }
  ]);

  add("bio-t3.5", [
    { q: "Describe the events in a flowering plant from a pollen grain landing on the stigma to the formation of a seed.", marks: 6, n: [4, 5],
      ms: ["pollen grain absorbs water / sugars and germinates on the stigma", "pollen tube grows down through the style, controlled by the tube nucleus", "enzymes (hydrolases) digest a path through the style", "two male nuclei travel down the tube and it enters the ovule through the micropyle", "one male nucleus fuses with the egg nucleus to form a diploid zygote", "the other fuses with the two polar nuclei to form a triploid endosperm nucleus (double fertilisation)", "zygote develops into the embryo, endosperm into the food store, and the ovule into the seed"] },
    { q: "Pollen grains were germinated in sucrose solutions of different concentrations. Describe the results and suggest explanations.", marks: 3, n: [6],
      table: { cap: "Mean pollen tube length after 2 hours", head: ["Sucrose / %", "0", "5", "10", "15", "20"], rows: [["Length / µm", "50", "210", "380", "330", "120"]] },
      ms: ["tube length increases up to 10% sucrose (380 µm) then decreases", "sucrose is a respiratory substrate, providing energy / ATP for growth", "at high concentration the water potential is lower outside, so water leaves the pollen by osmosis and growth slows"] }
  ]);

  add("bio-t3.6", [
    { q: "Two genes are on the same chromosome. In a test cross, 412 + 398 offspring had the parental combinations and 96 + 94 had new (recombinant) combinations. Calculate the percentage of recombinant offspring and explain how they arose.", marks: 3, n: [0],
      ms: ["(96 + 94) ÷ 1000 × 100 = 19%", "crossing over between non-sister chromatids in prophase I / at chiasmata", "separated the linked alleles, giving new combinations"], ans: "19%" }
  ]);

  add("bio-t3.7", [
    { q: "Suggest why induced pluripotent stem cells (iPS cells) made from a patient's own skin might be preferred to embryonic stem cells for treating that patient.", marks: 3, n: [2, 4],
      ms: ["no embryo is destroyed, so fewer ethical objections", "cells are genetically identical to the patient / have the patient's antigens", "so less risk of rejection / no need for immunosuppressant drugs"] }
  ]);

  add("bio-t3.8", [
    { q: "Describe how a pluripotent stem cell becomes a specialised cell. Include the role of transcription factors and epigenetic modification.", marks: 5, n: [0, 1, 2, 4],
      ms: ["stimulus / signal causes some genes to be switched on and others off", "transcription factors bind to the promoter / DNA near a gene and start (or block) transcription", "epigenetic changes: methylation of DNA silences genes; histone acetylation allows transcription", "only active genes are transcribed into mRNA and translated", "the proteins made change the cell's structure and function, so it becomes specialised", "the cell keeps all its genes; the changes are in which are expressed"] }
  ]);

  add("bio-t3.10", [
    { q: "At × 100 one eyepiece graticule division equals 10 µm. A cell is 7 divisions long. Calculate its length, and the value of one division if the × 40 objective (× 400 total) is used instead.", marks: 2, n: [2, 4],
      ms: ["7 × 10 = 70 µm", "magnification 4 times greater, so one division = 10 ÷ 4 = 2.5 µm"], ans: "70 µm; 2.5 µm" }
  ]);

  add("bio-t3.11", [
    { q: "People conceived during a severe famine had, 60 years later, less methylation of a growth-related gene (IGF2) than their brothers and sisters conceived before or after the famine. They also had higher rates of obesity. Evaluate whether this evidence shows that the environment can affect phenotype through epigenetic changes.", marks: 6, levels: true, n: [2, 3, 4],
      ms: ["comparing with brothers and sisters controls for genetic and family differences", "the difference in methylation lasted 60 years, so epigenetic marks were kept through many cell divisions", "less methylation means more transcription / expression of the gene, a plausible link to growth and obesity", "it is a correlation; other factors (later diet, lifestyle) may explain obesity", "sample size and the size of the difference are not given / only one gene studied", "methylation measured in blood cells may not match other tissues", "a conclusion, e.g. the evidence supports an epigenetic effect but does not prove cause"] },
    { q: "A gene has four exons. The first and last exons are always kept, and each of the two middle exons can be kept or removed. How many different mature mRNAs can alternative splicing produce? Explain your answer.", marks: 2, n: [0, 1],
      ms: ["each middle exon has two options (in or out), so 2 × 2", "= 4 different mRNAs (so up to 4 polypeptides)"], ans: "4" }
  ]);

  /* ===================== Unit 2, Topic 4 ===================== */
  add("bio-t4.2", [
    { q: "Explain how sieve tube elements and companion cells are adapted for translocation.", marks: 4, n: [1, 6],
      ms: ["sieve tube elements have little cytoplasm and no nucleus, so less resistance to flow", "sieve plates with pores let solution pass between cells", "companion cells have many mitochondria, providing ATP for active loading of sucrose", "plasmodesmata link companion cells to sieve tube elements", "transport in both directions, from sources to sinks"] }
  ]);

  add("bio-t4.3", [
    { q: "Fibres from two plants were tested. Calculate the mean breaking mass per mm² of cross-sectional area for each fibre, and state which fibre has the greater tensile strength. Use π = 3.14.", marks: 4, n: [0, 3],
      table: { cap: "Mass at which each fibre broke", head: ["Fibre", "Diameter / mm", "Test 1 / g", "Test 2 / g", "Test 3 / g"], rows: [["A", "0.20", "250", "270", "265"], ["B", "0.30", "340", "330", "350"]] },
      ms: ["means: A = 261.7 g, B = 340 g", "areas: A = 3.14 × 0.10² = 0.0314 mm²; B = 3.14 × 0.15² = 0.0707 mm²", "A = 8 300 g mm⁻², B = 4 800 g mm⁻²", "A is stronger per unit area, although B held more mass"],
      ans: "A ≈ 8 300 g mm⁻², B ≈ 4 800 g mm⁻²; A stronger",
      worked: ["Mean A = (250 + 270 + 265) ÷ 3 = 261.7 g; mean B = (340 + 330 + 350) ÷ 3 = 340 g.", "Radius A = 0.10 mm, area = 3.14 × 0.10² = 0.0314 mm². Radius B = 0.15 mm, area = 0.0707 mm².", "A: 261.7 ÷ 0.0314 = 8 330 g mm⁻². B: 340 ÷ 0.0707 = 4 810 g mm⁻².", "B broke at a higher mass only because it is thicker; per unit area A is stronger."] }
  ]);

  add("bio-t4.4", [
    { q: "Describe how you would investigate the effect of magnesium ion deficiency on the growth of seedlings. Include how you would make your results valid.", marks: 6, n: [1, 4],
      ms: ["two sets of seedlings: one in a complete nutrient solution (control), one in solution lacking only magnesium", "same species / age / size of seedlings, several (e.g. 10) in each group", "same volume of solution, topped up / replaced regularly", "same light intensity, temperature and duration (e.g. 3 weeks); containers covered to stop algae growing", "measure growth: height / number of leaves / dry mass at the end; record leaf colour", "calculate means and compare with a statistical test (t-test)", "aerate the solution / support seedlings so only mineral supply differs"] },
    { q: "Explain the results shown in the table.", marks: 4, n: [0, 1, 2],
      table: { cap: "Mean dry mass of seedlings after 4 weeks", head: ["Solution", "Complete", "No nitrate", "No magnesium", "No calcium"], rows: [["Dry mass / g", "2.4", "0.9", "1.3", "1.1"]] },
      ms: ["all deficient solutions gave less growth than the complete solution (2.4 g)", "no nitrate: cannot make amino acids / proteins / nucleic acids, so least growth (0.9 g)", "no magnesium: less chlorophyll, so less photosynthesis / less glucose for growth", "no calcium: cannot make calcium pectate for the middle lamella / new cell walls, so growth is poor"] }
  ]);

  add("bio-t4.5", [
    { q: "In a phase 3 trial, 400 patients received a new drug and 400 received a placebo. 248 in the drug group and 132 in the placebo group improved. Calculate the percentage that improved in each group, and explain why so many in the placebo group improved and why the trial was double-blind.", marks: 4, n: [4, 5],
      ms: ["drug 248 ÷ 400 = 62%; placebo 132 ÷ 400 = 33%", "placebo effect: belief in treatment can improve symptoms / some patients improve anyway", "so the drug's real effect is the difference between the groups", "double-blind: neither patients nor doctors know who has the drug, so their expectations cannot bias the results"], ans: "62% and 33%" }
  ]);

  add("bio-t4.6", [
    { q: "Discs soaked in plant extracts were placed on a lawn of bacteria. Calculate the mean area of the clear zone around the garlic discs, and evaluate the conclusion that garlic has stronger antimicrobial properties than mint.", marks: 4, n: [3, 1],
      table: { cap: "Diameter of clear zone / mm", head: ["Disc", "Plate 1", "Plate 2", "Plate 3"], rows: [["Garlic extract", "14", "16", "15"], ["Mint extract", "8", "9", "7"], ["Ethanol only (control)", "0", "0", "0"]] },
      ms: ["mean diameter 15 mm, radius 7.5 mm, area = π × 7.5² = 177 mm²", "garlic zones larger in every plate (mean 15 mm vs 8 mm), results consistent", "control shows ethanol had no effect, so zones caused by the extracts", "but extracts may differ in concentration / mass of plant used, only one bacterium and three repeats, no statistical test"],
      ans: "177 mm² (176.7)" }
  ]);

  add("bio-t4.7", [
    { q: "Calculate the index of diversity for each site using D = N(N − 1) ÷ Σn(n − 1), and explain why the sites have the same species richness but different diversity.", marks: 3, n: [1, 2],
      table: { cap: "Number of individuals of each species", head: ["Species", "1", "2", "3", "4"], rows: [["Site A", "20", "15", "10", "5"], ["Site B", "5", "2", "1", "42"]] },
      ms: ["Site A: 2450 ÷ 700 = 3.5", "Site B: 2450 ÷ 1744 = 1.4", "both have 4 species, but Site B is dominated by one species (42 of 50), so it is less diverse"],
      ans: "A = 3.5, B = 1.4",
      worked: ["Both sites: N = 50, so N(N − 1) = 50 × 49 = 2450.", "Site A: Σn(n − 1) = 20×19 + 15×14 + 10×9 + 5×4 = 380 + 210 + 90 + 20 = 700, so D = 2450 ÷ 700 = 3.5.", "Site B: 5×4 + 2×1 + 1×0 + 42×41 = 20 + 2 + 0 + 1722 = 1744, so D = 2450 ÷ 1744 = 1.4."] },
    { q: "In a sample of 80 birds, 18 were heterozygous at a particular gene locus. Calculate the heterozygosity index.", marks: 1, n: [3],
      ms: ["18 ÷ 80 = 0.225"], ans: "0.225" }
  ], [
    { q: "Worked example: a pond sample contains 12 water boatmen, 6 mayfly nymphs and 2 leeches. Find the index of diversity.",
      steps: ["N = 12 + 6 + 2 = 20, so N(N − 1) = 20 × 19 = 380.", "Σn(n − 1) = 12 × 11 + 6 × 5 + 2 × 1 = 132 + 30 + 2 = 164.", "D = 380 ÷ 164 = 2.32.", "Exam tip: set out a column of n(n − 1) for each species, then add them. A higher D means a more diverse community."] }
  ]);

  add("bio-t4.8", [
    { q: "In a population of 2 000 plants, 180 show the recessive phenotype. Assuming the population is in Hardy-Weinberg equilibrium, calculate the number of heterozygous plants.", marks: 3, n: [3, 4],
      ms: ["q² = 180 ÷ 2000 = 0.09, so q = 0.3", "p = 0.7; 2pq = 2 × 0.7 × 0.3 = 0.42", "0.42 × 2000 = 840 plants"], ans: "840",
      worked: ["q² = 180 ÷ 2000 = 0.09, so q = √0.09 = 0.3.", "So the dominant allele frequency is p = 1 − 0.3 = 0.7.", "Heterozygotes: 2pq = 2 × 0.7 × 0.3 = 0.42, and 0.42 × 2000 = 840 plants."] },
    { q: "Many species on remote islands are endemic. Explain how endemic species can arise on an isolated island.", marks: 6, n: [2, 5],
      ms: ["a small number of individuals reaches the island (founders) and is isolated from the mainland population", "no gene flow between the island and mainland populations", "different selection pressures on the island, e.g. food, predators, climate", "mutations give variation; individuals with advantageous alleles survive and reproduce", "allele frequencies change over many generations", "eventually they cannot interbreed with the mainland species to produce fertile offspring: a new species", "found only on that island, so it is endemic"] }
  ], [
    { q: "Worked example: 4% of a population have a recessive condition. Find the frequency of carriers.",
      steps: ["The affected people are homozygous recessive, so q² = 0.04.", "q = √0.04 = 0.2, and p = 1 − 0.2 = 0.8.", "Carriers are heterozygous: 2pq = 2 × 0.8 × 0.2 = 0.32, so 32% of people are carriers.", "Exam tip: always start from q² (the recessive phenotype), never from p²."] }
  ]);

  add("bio-t4.10", [
    { q: "Evaluate the role of zoos in conserving endangered animal species.", marks: 6, levels: true, n: [0, 1],
      ms: ["captive breeding increases numbers of endangered species", "studbooks / exchange of animals between zoos avoid inbreeding and keep genetic diversity", "reintroduction programmes return animals to the wild", "research (e.g. reproduction, diet) and education raise awareness and funds", "but some animals breed poorly in captivity / small captive populations lose genetic diversity", "animals may lose natural behaviours, so reintroduced animals may not survive", "reintroduction fails if the habitat or threat (e.g. poaching) is still there; very costly", "a judgement, e.g. zoos help most when linked to protecting the habitat"] }
  ]);

  /* ===================== Unit 4, Topic 5 ===================== */
  add("bio-t5.0", [
    { q: "A chromatogram of leaf pigments was run until the solvent front was 8.5 cm from the start line. Four spots moved 8.1 cm, 6.0 cm, 5.5 cm and 3.8 cm. Calculate the Rf value of each spot and use the table to identify the pigments.", marks: 3, n: [3, 4],
      table: { cap: "Known Rf values in this solvent", head: ["Pigment", "Carotene", "Xanthophyll", "Chlorophyll a", "Chlorophyll b"], rows: [["Rf", "0.95", "0.71", "0.65", "0.45"]] },
      ms: ["Rf = distance moved by spot ÷ distance moved by solvent front", "8.1 ÷ 8.5 = 0.95, 6.0 ÷ 8.5 = 0.71, 5.5 ÷ 8.5 = 0.65, 3.8 ÷ 8.5 = 0.45", "carotene, xanthophyll, chlorophyll a, chlorophyll b (in that order)"] }
  ]);

  add("bio-t5.1", [
    { q: "The herbicide DCMU stops electrons passing from photosystem II along the electron transport chain. Explain why plants treated with DCMU die.", marks: 4, n: [1, 2, 3],
      ms: ["electrons cannot flow along the carriers, so no ATP made by photophosphorylation", "NADP is not reduced", "so GP cannot be reduced to GALP in the Calvin cycle / RuBP not regenerated", "no glucose / sugars made for respiration and growth"] }
  ]);

  add("bio-t5.2", [
    { q: "How many molecules of CO2 are fixed, and how many molecules of GP, ATP and reduced NADP are used, to make one molecule of glucose (six turns of the Calvin cycle)?", marks: 3, n: [1, 2, 3],
      ms: ["6 CO2 fixed, forming 12 GP", "12 ATP and 12 reduced NADP used to reduce 12 GP to 12 GALP", "6 more ATP used to regenerate RuBP, so 18 ATP in total"] }
  ]);

  add("bio-t5.3", [
    { q: "In core practical 10 a lamp was placed at different distances from pondweed. Light intensity is proportional to 1/d². Use the data to explain whether light intensity was the only limiting factor between 20 cm and 10 cm.", marks: 3, n: [6, 7, 0],
      table: { cap: "Rate of oxygen release", head: ["Distance / cm", "10", "15", "20", "30", "40"], rows: [["Bubbles per minute", "48", "30", "17", "8", "4"]] },
      ms: ["halving the distance from 20 to 10 cm increases light intensity 4 times (1/100 ÷ 1/400)", "rate increased only 2.8 times (48 ÷ 17)", "so at higher light intensity another factor (CO2 / temperature) was also limiting"] }
  ]);

  add("bio-t5.5", [
    { q: "Describe how you would compare the abundance of a plant species in two fields.", marks: 6, n: [4, 5],
      ms: ["lay out tape measures to make a grid in each field", "use a random number generator to give coordinates, so sampling is random / unbiased", "place a quadrat (e.g. 0.25 m²) at each coordinate", "count the plants / estimate percentage cover in each quadrat", "large number of quadrats (e.g. at least 10–20) in each field", "same size quadrat and same time of year in both fields", "calculate the mean and standard deviation and compare with a t-test", "measure abiotic factors to help explain differences"] },
    { q: "In 20 random quadrats, each 0.25 m², a student counted 64 daisies in total. The field is 40 m by 25 m. Estimate the number of daisies in the field.", marks: 2, n: [4],
      ms: ["64 ÷ (20 × 0.25) = 12.8 daisies per m²", "12.8 × 1000 m² = 12 800 daisies"], ans: "12 800",
      worked: ["Area sampled = 20 × 0.25 = 5 m², so density = 64 ÷ 5 = 12.8 per m².", "Field area = 40 × 25 = 1000 m², so population ≈ 12.8 × 1000 = 12 800."] }
  ]);

  add("bio-t5.7", [
    { q: "Calculate the percentage increase in atmospheric CO2 between 1960 and 2020.", marks: 2, n: [3],
      table: { cap: "Atmospheric CO2 and global temperature anomaly", head: ["Year", "1960", "1980", "2000", "2020"], rows: [["CO2 / ppm", "317", "339", "370", "414"], ["Temperature anomaly / °C", "0.03", "0.26", "0.39", "1.01"]] },
      ms: ["(414 − 317) ÷ 317 × 100", "= 30.6%"], ans: "30.6%",
      worked: ["Increase = 414 − 317 = 97 ppm.", "97 ÷ 317 × 100 = 30.6%."] },
    { q: "Using the data in the table and your own knowledge, evaluate whether these data show that increasing carbon dioxide causes global warming.", marks: 6, levels: true, n: [2, 3],
      table: { cap: "Atmospheric CO2 and global temperature anomaly", head: ["Year", "1960", "1980", "2000", "2020"], rows: [["CO2 / ppm", "317", "339", "370", "414"], ["Temperature anomaly / °C", "0.03", "0.26", "0.39", "1.01"]] },
      ms: ["positive correlation: both CO2 and temperature rise", "CO2 up about 31% while temperature rose about 1 °C", "a mechanism exists: CO2 absorbs and re-radiates infrared, so it is a greenhouse gas", "correlation does not prove causation", "other factors may contribute: methane, water vapour, solar activity, volcanic activity", "only four data points / averages; temperature rise is not steady (largest 2000–2020)", "other evidence (ice cores, models) supports the link", "a judgement: consistent with CO2 causing warming but these data alone cannot prove it"] }
  ]);

  add("bio-t5.8", [
    { q: "Describe how you would investigate the effect of temperature on the time taken for brine shrimp eggs to hatch (core practical 12).", marks: 6, n: [4],
      ms: ["at least five temperatures (e.g. 15–35 °C) in thermostatically controlled water baths / incubators", "same mass / number of eggs in each container", "same volume and concentration of salt water", "same light, oxygenation / aeration, and pH", "count hatched larvae at regular intervals / record time for 50% to hatch", "repeat at each temperature (at least three) and calculate means", "calculate rate as 1 ÷ time and Q10", "ethics / safety: dispose of shrimp humanely, take care with electrical equipment and water"] }
  ]);

  add("bio-t5.9", [
    { q: "One population of fruit flies was kept on starch-based food and another on maltose-based food for many generations. Later, flies preferred to mate with flies from their own food population. Explain how this could lead to speciation and how scientists could check that new species had formed.", marks: 6, n: [1, 2, 4],
      ms: ["the two populations face different selection pressures (different food)", "different alleles are advantageous, e.g. for digestive enzymes", "allele frequencies change in each population", "mating preference reduces gene flow: behavioural reproductive isolation", "further genetic differences build up without gene flow", "check: cross flies from the two populations to see if they produce fertile offspring", "compare DNA base sequences; publish for peer review and repeat"] }
  ]);

  /* ===================== Unit 4, Topic 6 ===================== */
  add("bio-t6.0", [
    { q: "The table shows a bacterial culture. Name the phase between 0 and 1 hour, calculate the growth rate constant k between 2 and 4 hours, and use it to find the mean generation time in minutes.", marks: 4, n: [4, 7],
      table: { cap: "Growth of a bacterial culture", head: ["Time / h", "0", "1", "2", "3", "4", "5", "6"], rows: [["log10 N", "3.0", "3.0", "3.6", "4.2", "4.8", "5.2", "5.3"]] },
      ms: ["lag phase", "k = (4.8 − 3.6) ÷ (0.301 × 2)", "k = 2.0 h⁻¹ (1.99)", "generation time = 1 ÷ k = 0.50 h = 30 minutes"], ans: "k ≈ 2.0 h⁻¹; generation time 30 min",
      worked: ["0 to 1 h: no increase, so it is the lag phase (cells are making enzymes).", "k = (log10 N − log10 N0) ÷ (0.301 × t) = (4.8 − 3.6) ÷ (0.301 × 2) = 1.2 ÷ 0.602 = 1.99 h⁻¹.", "k is generations per hour, so one generation takes 1 ÷ 1.99 = 0.50 h = 30 minutes."] },
    { q: "Describe how serial dilution and plating are used to find the number of living bacteria in a culture.", marks: 6, n: [1, 2, 0],
      ms: ["aseptic technique throughout (flame, disinfected bench, sterile pipettes)", "transfer 1 cm³ of culture into 9 cm³ sterile water and mix: a 10⁻¹ dilution", "repeat to make a series (10⁻², 10⁻³ …), using a new sterile pipette each time", "spread a known volume (e.g. 0.1 cm³) of each dilution on nutrient agar", "incubate at 25 °C for a set time, lids taped not sealed", "count colonies on a plate with 30–300 separate colonies", "each colony grew from one living cell; multiply by the dilution factor and divide by the volume plated"] }
  ], [
    { q: "Worked example: a culture is diluted to 10⁻⁶, and 0.1 cm³ is spread on a plate. 85 colonies grow. How many living bacteria were in 1 cm³ of the original culture?",
      steps: ["Colonies per cm³ of the diluted sample = 85 ÷ 0.1 = 850.", "Undo the dilution: 850 × 10⁶ = 8.5 × 10⁸ bacteria per cm³.", "Exam tip: two separate corrections are needed, one for the volume plated and one for the dilution."] }
  ]);

  add("bio-t6.1", [
    { q: "DNA profiles were made for a child, the mother and two men. Use the band positions to decide which man could be the father, and explain your answer.", marks: 3, n: [3, 4],
      table: { cap: "Band positions (fragment size / kilobases)", head: ["Person", "Bands"], rows: [["Child", "2.1, 3.4, 5.0, 6.2"], ["Mother", "2.1, 4.0, 5.0, 7.1"], ["Man A", "2.8, 3.4, 4.4, 6.2"], ["Man B", "1.9, 3.0, 5.5, 6.2"]] },
      ms: ["the child's bands not from the mother are 3.4 and 6.2", "man A has both 3.4 and 6.2", "man B lacks 3.4, so man A could be the father (man B is excluded)"] }
  ]);

  add("bio-t6.2", [
    { q: "A body was found at 30.6 °C. Normal body temperature is 37.0 °C and in these conditions bodies cool by about 0.8 °C per hour. Estimate the time since death, and give two reasons why the estimate may be inaccurate.", marks: 3, n: [0],
      ms: ["(37.0 − 30.6) ÷ 0.8 = 8 hours", "cooling rate depends on air temperature / clothing / body mass / air movement", "body temperature before death may not have been 37.0 °C (fever, hypothermia) / cooling is not linear"], ans: "about 8 hours" }
  ]);

  add("bio-t6.3", [
    { q: "Explain how infection with HIV leads to AIDS.", marks: 6, n: [3, 4],
      ms: ["HIV attaches to (CD4) receptors on T helper cells and its RNA enters", "reverse transcriptase makes DNA from the viral RNA", "the DNA is inserted into the host's DNA, where it can stay latent", "new viruses are made and leave, destroying T helper cells", "over years the number of T helper cells falls", "fewer B cells activated / fewer antibodies and fewer cytotoxic T cells", "the immune system fails: opportunistic infections such as TB develop (AIDS)"] },
    { q: "Compare the structure of tobacco mosaic virus (TMV) and λ (lambda) phage.", marks: 3, n: [5],
      ms: ["both have nucleic acid inside a protein capsid and no envelope", "TMV contains RNA, λ phage contains DNA", "TMV is rod-shaped and infects plants; λ phage has a head and tail and infects bacteria"] }
  ]);

  add("bio-t6.5", [
    { q: "Describe how B cells and T cells respond when a pathogen enters the body for the first time.", marks: 6, n: [1, 2, 3, 5, 6],
      ms: ["macrophage engulfs the pathogen and presents its antigens (antigen-presenting cell)", "T helper cell with a complementary receptor binds and is activated", "it divides by mitosis (clonal expansion) and releases cytokines", "cytokines activate B cells with complementary antibodies on their surface (clonal selection)", "B cells divide into plasma cells, which secrete antibodies, and memory cells", "cytokines also activate cytotoxic T cells, which kill infected body cells (e.g. with perforin)", "T and B memory cells remain for a faster secondary response"] },
    { q: "Compare the antibody responses after the first and second exposure to the same antigen, and explain the difference.", marks: 4, n: [6, 4],
      table: { cap: "Antibody concentration / arbitrary units", head: ["Days after exposure", "0", "5", "10", "15", "20"], rows: [["First exposure", "0", "2", "15", "25", "12"], ["Second exposure", "0", "40", "300", "450", "420"]] },
      ms: ["secondary response is faster: 40 vs 2 units by day 5", "secondary response is much larger: peak 450 vs 25 (18 times higher)", "secondary response lasts longer / stays high at day 20", "memory cells from the first exposure divide rapidly into plasma cells"] }
  ]);

  add("bio-t6.6", [
    { q: "Explain how a high level of vaccination in a population can protect people who have not been vaccinated.", marks: 4, n: [2, 3],
      ms: ["vaccinated people have memory cells and destroy the pathogen quickly", "so they are unlikely to become infected or pass it on", "the pathogen cannot spread, because most contacts are immune", "so unvaccinated people (e.g. babies, people with weak immune systems) are unlikely to meet it: herd immunity"] }
  ]);

  add("bio-t6.7", [
    { q: "Paper discs (6 mm diameter) soaked in antibiotics were placed on a lawn of bacteria. The clear zone around antibiotic A was 24 mm across; antibiotic C had no clear zone. Calculate the area of the clear zone around A, not including the disc, and suggest why C had no effect.", marks: 3, n: [5],
      ms: ["outer radius 12 mm, disc radius 3 mm", "π × (12² − 3²) = 424 mm²", "bacteria resistant to C / C does not affect a target these bacteria have"], ans: "424 mm²",
      worked: ["Area of whole circle = π × 12² = 452.4 mm². Area of disc = π × 3² = 28.3 mm².", "Clear zone = 452.4 − 28.3 = 424 mm² (that is, π × (12² − 3²))."] },
    { q: "Explain how hospital codes of practice reduce the incidence of hospital-acquired infections such as MRSA.", marks: 6, n: [2, 3, 4, 6],
      ms: ["antibiotics prescribed only when needed / narrow-spectrum antibiotics used", "reduces selection pressure, so resistant strains are less likely to increase", "patients complete the course, so all bacteria are killed", "hand washing / alcohol gel by staff and visitors reduces transfer between patients", "infected patients isolated", "screening patients on admission and treating carriers", "cleaning wards and equipment / disposable equipment"] }
  ]);

  add("bio-t6.9", [
    { q: "Describe how carbon in a dead leaf can become part of a growing tree.", marks: 5, n: [0, 1],
      ms: ["decomposers (bacteria and fungi) secrete enzymes onto the leaf (extracellular digestion)", "they absorb the soluble products", "and respire them, releasing carbon dioxide", "the tree takes in CO2 through stomata and fixes it in photosynthesis (Calvin cycle)", "making glucose, which is used to make cellulose / other organic molecules for growth"] }
  ]);

  /* ===================== Unit 5, Topic 7 ===================== */
  add("bio-t7.0", [
    { q: "For one molecule of glucose respired aerobically, give the number of molecules of reduced NAD made in glycolysis, in the link reaction and in the Krebs cycle, and the total number of CO2 molecules released.", marks: 3, n: [0, 1, 3],
      ms: ["glycolysis 2 and link reaction 2", "Krebs cycle 6 (3 per turn, two turns)", "6 CO2 (2 in the link reaction, 4 in the Krebs cycle)"] }
  ]);

  add("bio-t7.1", [
    { q: "A drug makes the inner mitochondrial membrane permeable to protons. Explain why cells make less ATP and body temperature rises.", marks: 4, n: [2, 3],
      ms: ["protons leak back into the matrix without passing through ATP synthase", "so the proton gradient is lost / less chemiosmosis", "less ATP is made from ADP and Pi", "the energy from electron transport is released as heat instead"] }
  ]);

  add("bio-t7.2", [
    { q: "Explain why the concentration of lactate in the blood rises during intense exercise and how lactate is removed afterwards.", marks: 6, n: [0, 1],
      ms: ["muscles need more ATP than aerobic respiration can supply / not enough oxygen", "oxidative phosphorylation is limited, so reduced NAD builds up", "pyruvate is reduced to lactate, regenerating NAD", "so glycolysis continues, making 2 ATP per glucose", "lactate diffuses into the blood", "afterwards lactate is carried to the liver and oxidised back to pyruvate / converted to glucose (or glycogen)", "extra oxygen needed for this: the oxygen debt (EPOC)"] }
  ], [
    { q: "Worked example: in a respirometer with soda lime, germinating peas took in 0.84 cm³ of oxygen in 10 minutes. Without soda lime the gas volume fell by 0.21 cm³ in 10 minutes. Find the RQ and suggest the substrate.",
      steps: ["With soda lime all CO2 is absorbed, so the fall (0.84 cm³) is the oxygen taken in.", "Without soda lime the fall is O2 taken in − CO2 given out, so CO2 = 0.84 − 0.21 = 0.63 cm³.", "RQ = CO2 produced ÷ O2 used = 0.63 ÷ 0.84 = 0.75.", "0.75 is close to 0.7, so the peas are mainly respiring lipid (carbohydrate gives 1.0)."] }
  ]);

  add("bio-t7.3", [
    { q: "A sarcomere is 2.4 µm long when relaxed and 1.9 µm when contracted. The A band is 1.6 µm. Calculate the total length of the I band in each state and the percentage shortening of the sarcomere.", marks: 3, n: [5],
      ms: ["relaxed I band = 2.4 − 1.6 = 0.8 µm", "contracted I band = 1.9 − 1.6 = 0.3 µm", "shortening = 0.5 ÷ 2.4 × 100 = 20.8%"], ans: "0.8 µm, 0.3 µm; 20.8%",
      worked: ["The A band (myosin) does not change, so I band = sarcomere − A band.", "Relaxed: 2.4 − 1.6 = 0.8 µm. Contracted: 1.9 − 1.6 = 0.3 µm.", "Shortening = (2.4 − 1.9) ÷ 2.4 × 100 = 20.8%."] },
    { q: "Describe the events from the arrival of an action potential at a neuromuscular junction to the shortening of a sarcomere.", marks: 6, n: [1, 2, 3, 4],
      ms: ["acetylcholine released, diffuses across and binds to receptors on the sarcolemma, depolarising it", "depolarisation spreads along the T-tubules", "calcium ions are released from the sarcoplasmic reticulum", "calcium binds to troponin, moving tropomyosin and exposing binding sites on actin", "myosin heads bind to actin, forming cross-bridges, and tilt (power stroke), releasing ADP and Pi", "ATP binds and the head detaches; ATP hydrolysis re-cocks the head", "actin filaments pulled towards the centre, so the sarcomere shortens"] }
  ]);

  add("bio-t7.4", [
    { q: "On an ECG the time between two R peaks is 0.80 s. The stroke volume is 70 cm³. Calculate the heart rate and the cardiac output in dm³ per minute.", marks: 3, n: [5],
      ms: ["heart rate = 60 ÷ 0.80 = 75 beats per minute", "cardiac output = 70 × 75 = 5 250 cm³ per minute", "= 5.25 dm³ per minute"], ans: "75 bpm; 5.25 dm³ min⁻¹" },
    { q: "Explain how heart rate increases at the start of exercise.", marks: 6, n: [4, 3],
      ms: ["more respiration raises CO2 / lowers blood pH", "detected by chemoreceptors in the carotid arteries, aorta and medulla", "impulses sent to the cardiovascular centre in the medulla", "more impulses along sympathetic nerves to the SAN (fewer along the vagus nerve)", "SAN sends waves of excitation more often, so heart rate increases", "adrenaline also increases SAN rate", "more oxygen and glucose delivered to muscles, CO2 removed faster"] }
  ]);

  add("bio-t7.6", [
    { q: "Explain how the body responds to a fall in core body temperature.", marks: 4, n: [2, 4, 1],
      ms: ["detected by thermoreceptors in the hypothalamus (and skin)", "vasoconstriction of arterioles supplying skin capillaries, so less heat lost by radiation", "shivering: muscle contraction releases heat from respiration", "hair erector muscles contract, trapping air / higher metabolic rate (thyroxine, adrenaline)", "negative feedback returns temperature to the set point"] }
  ]);

  add("bio-t7.7", [
    { q: "Use the table to calculate how many times more concentrated urea is in urine than in the filtrate, and explain why there is no glucose in the urine.", marks: 3, n: [3, 2],
      table: { cap: "Concentration / g dm⁻³", head: ["Substance", "Blood plasma", "Glomerular filtrate", "Urine"], rows: [["Glucose", "1.0", "1.0", "0.0"], ["Urea", "0.3", "0.3", "20.0"], ["Protein", "80", "0.05", "0.0"]] },
      ms: ["20.0 ÷ 0.3 = 67 times", "all glucose is reabsorbed in the proximal convoluted tubule", "by active transport / co-transport with sodium ions"], ans: "67 times" },
    { q: "About 125 cm³ of filtrate forms each minute and 1.0 cm³ of urine is produced each minute. Calculate the percentage of the filtrate that is reabsorbed.", marks: 2, n: [2],
      ms: ["reabsorbed = 125 − 1.0 = 124 cm³ per minute", "124 ÷ 125 × 100 = 99.2%"], ans: "99.2%" },
    { q: "Explain how the loop of Henle enables the kidney to produce urine that is more concentrated than the blood.", marks: 6, n: [3, 6, 4],
      ms: ["ascending limb actively transports Na⁺ and Cl⁻ out into the medulla", "ascending limb is impermeable to water", "this lowers the water potential of the medulla tissue fluid", "water leaves the descending limb by osmosis", "countercurrent flow builds up the lowest water potential deep in the medulla", "water leaves the collecting duct by osmosis as it passes through the medulla", "ADH increases collecting duct permeability (aquaporins), so more water is reabsorbed"] }
  ]);

  /* ===================== Unit 5, Topic 8 ===================== */
  add("bio-t8.0", [
    { q: "An impulse travels 0.15 m along a motor neurone in 2.5 ms. Calculate the conduction velocity in m s⁻¹.", marks: 2, n: [5],
      ms: ["2.5 ms = 0.0025 s", "0.15 ÷ 0.0025 = 60 m s⁻¹"], ans: "60 m s⁻¹" },
    { q: "The table shows the potential difference across an axon membrane during an action potential. Explain the changes between 0.5 and 1.0 ms, between 1.0 and 2.0 ms, and between 2.0 and 3.0 ms.", marks: 5, n: [2, 3, 1],
      table: { cap: "Potential difference across the membrane", head: ["Time / ms", "0.0", "0.5", "1.0", "1.5", "2.0", "3.0"], rows: [["p.d. / mV", "−70", "−55", "+40", "−20", "−80", "−70"]] },
      ms: ["0.5–1.0 ms: threshold reached, voltage-gated sodium channels open", "Na⁺ diffuses in, so the inside becomes positive (depolarisation to +40 mV)", "1.0–2.0 ms: sodium channels close and voltage-gated potassium channels open", "K⁺ diffuses out (repolarisation), overshooting to −80 mV (hyperpolarisation)", "2.0–3.0 ms: potassium channels close; sodium-potassium pump / resting permeability restores −70 mV"] }
  ]);

  add("bio-t8.1", [
    { q: "Explain the effect of each of these on transmission at a synapse that uses acetylcholine: nicotine, cobra venom (α-toxin) and an organophosphate insecticide that inhibits acetylcholinesterase.", marks: 6, n: [5, 3],
      ms: ["nicotine has a similar shape to acetylcholine and binds to (nicotinic) receptors", "so it opens sodium channels / stimulates the postsynaptic neurone", "α-toxin binds to acetylcholine receptors and blocks them", "so acetylcholine cannot bind: no depolarisation / paralysis", "organophosphate stops acetylcholine being broken down", "so acetylcholine stays bound: continuous depolarisation / impulses / muscle contraction"] }
  ]);

  add("bio-t8.3", [
    { q: "Light was shone on one side of a shoot tip. Afterwards 65% of the auxin (IAA) was on the shaded side and 35% on the lit side. Explain how this causes the shoot to bend.", marks: 3, n: [3, 4],
      ms: ["auxin moves to / accumulates on the shaded side", "auxin causes cell elongation (loosens cell walls / H⁺ pumped out)", "shaded side grows longer than the lit side, so the shoot bends towards the light (phototropism)"] }
  ]);

  add("bio-t8.6", [
    { q: "Compare how adrenaline and oestrogen affect their target cells.", marks: 4, n: [1, 2],
      ms: ["adrenaline is not lipid-soluble and binds to receptors on the cell surface membrane; oestrogen is lipid-soluble and diffuses through the membrane", "adrenaline works through a second messenger (cyclic AMP) that activates enzymes", "oestrogen binds a receptor inside the cell; the complex acts as a transcription factor", "adrenaline's effect is faster; oestrogen's changes gene expression / protein synthesis"] },
    { q: "Describe and explain the relationship shown in the table.", marks: 3, n: [3],
      table: { cap: "Methylation of a gene promoter and expression of the gene", head: ["Methylation of promoter / %", "10", "35", "60", "85"], rows: [["Relative amount of mRNA", "100", "62", "28", "7"]] },
      ms: ["as methylation increases, the amount of mRNA decreases (100 to 7)", "methyl groups on DNA (cytosine) stop transcription factors / RNA polymerase binding to the promoter", "so the gene is transcribed less"] }
  ]);

  add("bio-t8.7", [
    { q: "Explain how a lack of dopamine leads to the symptoms of Parkinson's disease, and how treatments aim to relieve them.", marks: 6, n: [0, 1],
      ms: ["dopamine-secreting neurones in the brain die", "less dopamine released, so fewer impulses in the neurones that control movement", "symptoms: tremor, stiffness, slow movement", "L-dopa crosses the blood-brain barrier and is converted to dopamine in the brain", "dopamine agonists mimic dopamine at receptors", "drugs that stop dopamine being broken down keep more in the synapse", "gene therapy / stem cell transplants aim to replace dopamine-secreting cells"] }
  ]);

  add("bio-t8.8", [
    { q: "Golden Rice has been genetically modified to produce β-carotene, which the body converts to vitamin A. Evaluate the use of Golden Rice to reduce vitamin A deficiency.", marks: 6, levels: true, n: [3, 4],
      ms: ["vitamin A deficiency causes blindness / deaths in places where rice is the main food", "Golden Rice provides β-carotene in a food people already eat", "cheap to grow once developed / seed can be saved", "concern: genes may transfer to wild relatives / other rice varieties", "concern: reduced genetic diversity if one variety dominates / unknown long-term effects", "concern: may not provide enough β-carotene / people need fat in the diet to absorb it", "alternatives: supplements, a more varied diet; cost and consumer acceptance", "a reasoned judgement"] },
    { q: "Explain why marker genes are used when inserting a gene into bacteria.", marks: 3, n: [1],
      ms: ["only a small proportion of bacteria take up the plasmid", "the marker gene (e.g. antibiotic resistance, fluorescence) is in the plasmid with the target gene", "so transformed bacteria can be identified / selected (they grow on antibiotic / glow)"] }
  ]);

  add("bio-t8.10", [
    { q: "Barley grains with their embryos removed were soaked in gibberellin solutions and placed on starch agar. After 48 hours the plate was flooded with iodine. Calculate the area of the clear zone for 10 µg cm⁻³ gibberellin, and describe the trend.", marks: 3, n: [3, 2],
      table: { cap: "Mean diameter of clear zone", head: ["Gibberellin / µg cm⁻³", "0", "1", "10", "100"], rows: [["Diameter / mm", "4", "10", "18", "21"]] },
      ms: ["radius 9 mm, area = π × 9² = 254 mm²", "area increases as gibberellin concentration increases", "increases most between 0 and 10 µg cm⁻³ then levels off"], ans: "254 mm²" }
  ]);

  /* ===================== Practical skills ===================== */
  add("bio-p1.0", [
    { q: "Describe how you would use beetroot to investigate the effect of ethanol concentration on membrane permeability. Justify the key steps.", marks: 5, n: [1, 3],
      ms: ["cut equal-sized pieces with a cork borer and ruler, so surface area is the same", "wash pieces in water until no more pigment leaks, to remove pigment from cut cells", "place in the same volume of each ethanol concentration (at least five) for the same time at the same temperature", "measure the absorbance of the liquid with a colorimeter (e.g. blue-green filter), zeroed with water", "repeat for each concentration and calculate a mean"] }
  ]);

  add("bio-p1.2", [
    { q: "Give three features of a correctly drawn table of raw results for an experiment with repeats.", marks: 3, n: [0],
      ms: ["independent variable in the first column", "column headings with quantity and unit (unit only in the heading)", "repeats and mean in separate columns", "readings to a consistent number of decimal places (matching the instrument)"] }
  ]);

  add("bio-p1.3", [
    { q: "A student used a 10 cm³ measuring cylinder with 0.2 cm³ divisions to measure 2.0 cm³ of enzyme. Calculate the percentage uncertainty and suggest an improvement.", marks: 2, n: [3, 4],
      ms: ["uncertainty ±0.1 cm³, so 0.1 ÷ 2.0 × 100 = 5%", "use a graduated pipette / syringe with finer divisions"], ans: "5%" }
  ]);

  add("bio-p2.1", [
    { q: "Plan an investigation to find out whether physical fitness affects the time taken for breathing rate to return to normal after exercise.", marks: 9, n: [1, 2, 3, 4],
      ms: ["hypothesis: fitter people recover faster, because they have a larger stroke volume / more efficient gas exchange", "two groups, e.g. people who train regularly and people who do not (define fitness, e.g. resting heart rate)", "large samples (e.g. 15+ per group), same sex / age range / no health conditions", "exercise standardised: same intensity and time, e.g. step test at a fixed rate for 3 minutes", "measure resting breathing rate first (breaths per minute), e.g. with a spirometer or by counting", "record breathing rate every 30 s after exercise until it returns to the resting value", "control: same temperature, time of day, no food / caffeine beforehand", "repeat / calculate mean recovery time for each group", "compare means with a t-test against a null hypothesis of no difference", "risk / ethics: informed consent, warm up, stop if dizzy, disinfect mouthpiece"] }
  ]);

  add("bio-p2.2", [
    { q: "In a cross expected to give a 3 : 1 ratio, 290 round and 110 wrinkled seeds were produced. Calculate χ² and say whether the results fit a 3 : 1 ratio. The critical value at p = 0.05 with 1 degree of freedom is 3.84.", marks: 3, n: [3, 4],
      ms: ["expected: 300 round and 100 wrinkled", "χ² = (290 − 300)²/300 + (110 − 100)²/100 = 0.33 + 1.00 = 1.33", "1.33 < 3.84, so accept the null hypothesis: no significant difference from 3 : 1"], ans: "χ² = 1.33; fits 3 : 1",
      worked: ["Total = 400, so expected = 300 round (¾) and 100 wrinkled (¼).", "χ² = Σ(O − E)² ÷ E = (−10)² ÷ 300 + 10² ÷ 100 = 0.333 + 1.000 = 1.33.", "Degrees of freedom = number of classes − 1 = 1; critical value 3.84.", "1.33 is less than 3.84, so the difference is not significant: the results fit a 3 : 1 ratio."] },
    { q: "Light intensity and the number of daisies were measured in 8 quadrats. Calculate Spearman's rank correlation coefficient, rs = 1 − 6Σd² ÷ (n(n² − 1)), and say whether the correlation is significant. The critical value for n = 8 at p = 0.05 is 0.738.", marks: 4, n: [2, 3],
      table: { cap: "Results", head: ["Quadrat", "1", "2", "3", "4", "5", "6", "7", "8"], rows: [["Light intensity / lux × 100", "12", "25", "31", "40", "48", "55", "63", "71"], ["Number of daisies", "3", "7", "5", "10", "12", "9", "15", "14"]] },
      ms: ["ranks of daisies: 1, 3, 2, 5, 6, 4, 8, 7 (light ranks 1 to 8)", "Σd² = 0 + 1 + 1 + 1 + 1 + 4 + 1 + 1 = 10", "rs = 1 − (6 × 10) ÷ (8 × 63) = 0.88", "0.88 > 0.738, so reject the null hypothesis: a significant positive correlation"], ans: "rs = 0.88; significant",
      worked: ["Rank each variable separately, smallest = 1. Light is already in order: 1 to 8. Daisies: 3→1, 5→2, 7→3, 9→4, 10→5, 12→6, 14→7, 15→8, giving 1, 3, 2, 5, 6, 4, 8, 7.", "Differences d: 0, −1, 1, −1, −1, 2, −1, 1; d²: 0, 1, 1, 1, 1, 4, 1, 1; Σd² = 10.", "rs = 1 − 6 × 10 ÷ (8 × (64 − 1)) = 1 − 60 ÷ 504 = 0.88.", "0.88 is greater than 0.738, so the positive correlation is significant at p = 0.05."] },
    { q: "Leaf length was measured for plants in sun and in shade: sun mean 24.0 mm, standard deviation 3.0 mm, n = 10; shade mean 20.0 mm, standard deviation 4.0 mm, n = 10. Calculate t = (x̄₁ − x̄₂) ÷ √(s₁²/n₁ + s₂²/n₂) and state your conclusion. The critical value for 18 degrees of freedom at p = 0.05 is 2.10.", marks: 3, n: [3, 4],
      ms: ["√(9/10 + 16/10) = √2.5 = 1.58", "t = 4.0 ÷ 1.58 = 2.53", "2.53 > 2.10, so reject the null hypothesis: the difference in means is significant"], ans: "t = 2.53; significant",
      worked: ["s₁²/n₁ = 3.0² ÷ 10 = 0.9 and s₂²/n₂ = 4.0² ÷ 10 = 1.6; their sum is 2.5 and √2.5 = 1.58.", "t = (24.0 − 20.0) ÷ 1.58 = 2.53.", "Degrees of freedom = 10 + 10 − 2 = 18; critical value 2.10.", "2.53 > 2.10, so there is less than a 5% probability the difference is due to chance."] },
    { q: "Calculate the standard deviation of these five measurements, using s = √(Σ(x − x̄)² ÷ (n − 1)): 24, 26, 21, 27, 22 mm.", marks: 2, n: [4],
      ms: ["mean = 24.0; Σ(x − x̄)² = 0 + 4 + 9 + 9 + 4 = 26", "s = √(26 ÷ 4) = 2.55 mm"], ans: "2.55 mm",
      worked: ["Mean = (24 + 26 + 21 + 27 + 22) ÷ 5 = 120 ÷ 5 = 24.0 mm.", "Deviations: 0, 2, −3, 3, −2; squares: 0, 4, 9, 9, 4; sum = 26.", "s = √(26 ÷ 4) = √6.5 = 2.55 mm."] }
  ], [
    { q: "Worked example: choosing the right statistical test.",
      steps: ["Looking for a relationship between two measured variables (e.g. light and number of plants)? Use a correlation coefficient (Spearman's rank). Null hypothesis: there is no correlation.", "Comparing the means of two groups (e.g. leaf length in sun and shade)? Use Student's t-test. Null hypothesis: there is no difference between the means.", "Comparing counts in categories with what is expected (e.g. a 3 : 1 ratio, or species found with or without a factor)? Use chi-squared. Null hypothesis: there is no difference between observed and expected.", "Then compare the calculated value with the critical value at p = 0.05. Greater: reject the null hypothesis (significant). Smaller: accept it. Always state the null hypothesis in words that fit the question."] }
  ]);
})();
