/* -----------------------------------------------------------------------
   MORE MULTIPLE-CHOICE QUESTIONS: BIOLOGY (v6.0)
   2 to 4 original questions per learning point, more for points that carry
   more marks in recent mark schemes (js/frequency.js). Same format as
   js/mcq-biology.js: [question, [4 options], index of answer, explanation].
   Written for this app, not copied from Pearson papers.
   ----------------------------------------------------------------------- */
var MCQ_MORE = typeof MCQ_MORE !== "undefined" ? MCQ_MORE : {};
(() => {
const M = (id, ...qs) => { (MCQ_MORE[id] = MCQ_MORE[id] || []).push(...qs); };

/* ---------- Topic 1: molecules, transport and health ---------- */
M("bio-t1.0",
  ["Why does water have a high specific heat capacity?",
    ["Its molecules are very small", "Hydrogen bonds between molecules absorb a lot of energy before the temperature rises", "It contains ions", "Its covalent bonds break easily"], 1,
    "Much of the energy supplied goes into breaking hydrogen bonds rather than making molecules move faster, so water's temperature changes slowly. This keeps habitats and body temperatures stable."],
  ["Which part of a water molecule is attracted to a negative ion such as Cl⁻?",
    ["The δ− oxygen atom", "The δ+ hydrogen atoms", "The lone pairs on oxygen", "The covalent O–H bond"], 1,
    "Water is a dipole. Its slightly positive hydrogens face negative ions and its slightly negative oxygen faces positive ions, so ions become surrounded by water and dissolve."]);

M("bio-t1.1",
  ["Which bond joins two α-glucose molecules to form maltose?",
    ["An ester bond", "A peptide bond", "A 1,4 glycosidic bond", "A hydrogen bond"], 2,
    "A condensation reaction between carbon 1 of one glucose and carbon 4 of the other forms a 1,4 glycosidic bond and releases a water molecule."],
  ["Why is amylopectin broken down faster than amylose?",
    ["It has more branches, so there are more ends for enzymes to act on", "It is made of β-glucose", "It has no glycosidic bonds", "It is soluble in water"], 0,
    "Enzymes remove glucose from the ends of chains. Amylopectin's 1,6 branches give many ends, so glucose is released quickly. Amylose is an unbranched coil."]);

M("bio-t1.2",
  ["Which bond forms between glycerol and a fatty acid?",
    ["A glycosidic bond", "An ester bond", "A peptide bond", "A phosphodiester bond"], 1,
    "The OH of glycerol and the COOH of a fatty acid react in a condensation reaction, forming an ester bond and releasing water. A triglyceride has three ester bonds."],
  ["Why are unsaturated fats usually liquid at room temperature?",
    ["They have more hydrogen atoms", "C=C double bonds put kinks in the fatty acid chains, so they cannot pack closely", "They contain no glycerol", "Their ester bonds are weaker"], 1,
    "The kinks stop the chains lying close together, so the forces between molecules are weaker and the melting point is lower. Saturated chains are straight and pack tightly."]);

M("bio-t1.3",
  ["Why can a flatworm rely on diffusion alone, but a mammal cannot?",
    ["The flatworm has a higher metabolic rate", "The flatworm's flat shape gives a large surface area to volume ratio and short diffusion distances", "The flatworm has no cells", "Mammals do not need oxygen"], 1,
    "In a thin, flat body every cell is close to the surface. A large animal has a small surface area to volume ratio and long distances to its inner cells, so it needs mass transport."],
  ["What is meant by a double circulation in mammals?",
    ["Blood flows through two hearts", "Blood passes through the heart twice in each complete circuit of the body", "There are two types of blood vessel", "Blood flows in two directions in each vessel"], 1,
    "One circuit goes to the lungs and back, the other to the body. Returning blood to the heart after the lungs lets it be pumped to the body at high pressure."]);

M("bio-t1.4",
  ["Why do veins contain valves?",
    ["To raise blood pressure", "To prevent backflow of blood, because the pressure in veins is low", "To slow down the blood", "To filter the blood"], 1,
    "Blood in veins is at low pressure, often moving upwards against gravity. Valves close if blood starts to flow backwards, and contracting muscles squeeze it towards the heart."],
  ["Which feature of capillaries makes them suited to exchange?",
    ["A thick layer of smooth muscle", "Walls one cell thick, giving a short diffusion distance", "Valves along their length", "A wide lumen"], 1,
    "The single layer of endothelial cells keeps the diffusion distance short. Capillaries are also numerous and narrow, so they give a large surface area and slow blood flow."]);

M("bio-t1.5",
  ["During the cardiac cycle, when does the semilunar valve in the aorta open?",
    ["When pressure in the atrium exceeds pressure in the ventricle", "When pressure in the left ventricle exceeds pressure in the aorta", "When the ventricles relax", "When the atria contract"], 1,
    "Valves open and close because of pressure differences. As the ventricle contracts, its pressure rises above that in the aorta and the semilunar valve is pushed open."],
  ["Why is the wall of the left ventricle thicker than the wall of the right ventricle?",
    ["It pumps more blood per beat", "It must generate a higher pressure to pump blood around the whole body", "It receives deoxygenated blood", "It contracts first"], 1,
    "The right ventricle pumps only to the nearby lungs, which need a low pressure. Both ventricles pump the same volume of blood per beat."]);

M("bio-t1.6",
  ["Which is the correct order of events in blood clotting?",
    ["Fibrinogen → fibrin; prothrombin → thrombin; thromboplastin released", "Thromboplastin released; prothrombin → thrombin; fibrinogen → fibrin", "Thrombin → prothrombin; fibrin → fibrinogen", "Platelets release fibrin; fibrin forms thrombin"], 1,
    "Damaged tissue and platelets release thromboplastin, which (with calcium ions) converts prothrombin into thrombin. Thrombin then converts soluble fibrinogen into insoluble fibrin threads."],
  ["Which ion is needed for prothrombin to be converted into thrombin?",
    ["Sodium", "Calcium", "Potassium", "Iron"], 1,
    "Calcium ions are a cofactor in the clotting cascade. Removing them, for example with citrate in stored blood, stops the blood clotting."],
  ["What is the first step in the development of atherosclerosis?",
    ["A blood clot forms", "The endothelium lining an artery is damaged", "Calcium salts are laid down", "The artery wall becomes thicker"], 1,
    "Damage to the endothelium, for example by high blood pressure, triggers an inflammatory response. White blood cells and lipids then build up to form an atheroma."],
  ["Why does atherosclerosis increase blood pressure?",
    ["The heart beats more slowly", "The lumen of the artery is narrowed, so the heart must pump harder to push blood through", "Blood becomes thinner", "Veins become narrower"], 1,
    "A narrower, less elastic artery raises resistance to flow. Higher pressure can damage more endothelium, which is a positive feedback that makes atherosclerosis worse."]);

M("bio-t1.7",
  ["A study shows a strong positive correlation between salt intake and blood pressure. What can be concluded?",
    ["High salt intake causes high blood pressure", "The two variables are linked, but this alone does not show that one causes the other", "There is no link", "Low salt intake causes low blood pressure"], 1,
    "Correlation is not causation. Another factor could affect both, and a causal link needs a plausible mechanism and controlled experiments."],
  ["Which feature makes a study of CVD risk more valid?",
    ["A small sample from one family", "A large, random sample with other risk factors controlled", "Asking people what they believe causes heart disease", "Studying one person in great detail"], 1,
    "A large, representative sample reduces the effect of chance, and controlling other variables such as age and smoking means differences are more likely due to the factor studied."],
  ["Which is a risk factor for cardiovascular disease that cannot be changed?",
    ["Smoking", "Genetic inheritance", "Diet", "Inactivity"], 1,
    "Age, sex and genes cannot be changed. Smoking, diet, inactivity and high blood pressure can be changed, which is why public health advice targets them."],
  ["The risk of CVD in group A is 4 per 1000 and in group B is 12 per 1000. What is the relative risk for group B compared with group A?",
    ["3", "8", "0.33", "12"], 0,
    "Relative risk = 12 ÷ 4 = 3, so group B is three times as likely to develop CVD. 8 per 1000 is the absolute difference in risk, not the relative risk."]);

M("bio-t1.8",
  ["A person takes in 10 500 kJ a day and uses 9 000 kJ a day. What is likely to happen if this continues?",
    ["They lose mass", "They gain mass, as the extra energy is stored as fat", "Their mass stays the same", "Their BMI falls"], 1,
    "Energy intake exceeds output by 1500 kJ a day. The surplus is stored, mainly as fat, so body mass increases over time."],
  ["How do high levels of LDL increase the risk of CVD?",
    ["LDLs carry cholesterol to the liver for removal", "LDLs carry cholesterol to the tissues, and high levels lead to deposits in artery walls", "LDLs dissolve atheromas", "LDLs lower blood pressure"], 1,
    "LDLs deliver cholesterol to body cells; excess is deposited in damaged artery walls and forms atheroma. HDLs carry cholesterol back to the liver, so high HDL is protective."],
  ["A person has a waist of 96 cm and a hip measurement of 100 cm. What is their waist-to-hip ratio?",
    ["0.96", "1.04", "4", "196"], 0,
    "Waist-to-hip ratio = waist ÷ hip = 96 ÷ 100 = 0.96. A higher ratio means more fat around the abdomen, which is linked to a higher CVD risk."]);

M("bio-t1.9",
  ["How do anticoagulants such as warfarin reduce the risk of CVD?",
    ["They lower blood cholesterol", "They reduce blood clotting, so fewer clots form in arteries", "They widen the arteries", "They slow the heart rate"], 1,
    "Warfarin reduces the production of clotting factors. The risk is that bleeding becomes harder to stop, so the dose must be monitored carefully."],
  ["What is a risk of taking antihypertensive drugs?",
    ["Very high blood pressure", "Dizziness and fainting caused by blood pressure falling too low", "Increased blood clotting", "Raised cholesterol"], 1,
    "Drugs that lower blood pressure, such as ACE inhibitors and diuretics, can lower it too far, causing dizziness, fainting and falls. Other side effects depend on the drug."]);

M("bio-t1.10",
  ["Which reagent is used to test for starch, and what is a positive result?",
    ["Benedict's reagent; brick red", "Iodine solution; blue-black", "Biuret reagent; purple", "DCPIP; colourless"], 1,
    "Iodine in potassium iodide solution turns from orange-brown to blue-black with starch. Benedict's is for reducing sugars and biuret for proteins."],
  ["In core practical 2, 1.0 cm³ of DCPIP is decolourised by 2.0 cm³ of a 1.0 mg cm⁻³ vitamin C solution and by 4.0 cm³ of fruit juice. What is the vitamin C concentration of the juice?",
    ["0.50 mg cm⁻³", "2.0 mg cm⁻³", "1.0 mg cm⁻³", "4.0 mg cm⁻³"], 0,
    "The same mass of vitamin C, 2.0 mg, decolourises the DCPIP each time. That 2.0 mg is in 4.0 cm³ of juice, so 2.0 ÷ 4.0 = 0.50 mg cm⁻³. More juice needed means less concentrated."],
  ["How can the concentration of reducing sugar in an unknown solution be estimated more precisely than by the colour of the Benedict's test alone?",
    ["Use more Benedict's reagent", "Use a colorimeter and a calibration curve made from known glucose concentrations", "Boil the solution for longer", "Add iodine solution"], 1,
    "A colorimeter gives a number instead of a judgement of colour. Reading the unknown's absorbance (or transmission) off a calibration curve of known standards gives its concentration."]);

M("bio-t1.11",
  ["Why does fetal haemoglobin have a higher affinity for oxygen than adult haemoglobin?",
    ["So it can release oxygen more easily to fetal tissues", "So it can take up oxygen from the mother's blood in the placenta", "Because the fetus does not respire", "Because it has more iron"], 1,
    "At the placenta the partial pressure of oxygen is low. Fetal haemoglobin's curve lies to the left, so it loads oxygen where the mother's haemoglobin is unloading."],
  ["Why is the oxygen dissociation curve of haemoglobin S-shaped?",
    ["Haemoglobin can carry only one oxygen molecule", "Binding of the first oxygen changes the shape of haemoglobin, making it easier for the next ones to bind", "Oxygen is insoluble in plasma", "Carbon dioxide competes with oxygen"], 1,
    "This is cooperative binding. The first oxygen binds with difficulty; the change in shape then makes the second and third easier, so the curve is steep in the middle."],
  ["Why does the oxygen dissociation curve of myoglobin lie to the left of that of haemoglobin?",
    ["Myoglobin carries more oxygen", "Myoglobin has a higher affinity for oxygen, so it holds oxygen as a store and releases it only when the partial pressure is very low", "Myoglobin is found in the blood", "Myoglobin does not bind oxygen"], 1,
    "Myoglobin in muscle stays almost saturated until oxygen runs very low during intense exercise, then releases its store. A curve further left means a higher affinity."],
  ["How many oxygen molecules can one haemoglobin molecule carry?",
    ["1", "2", "4", "8"], 2,
    "Haemoglobin has four polypeptide chains, each with a haem group containing one iron ion. Each haem binds one O2 molecule, so four in total."]);

M("bio-t1.12",
  ["Why is a double-blind trial used to test an antioxidant supplement?",
    ["It is cheaper", "Neither the participants nor the researchers know who has the supplement, so expectations cannot bias the results", "It uses twice as many people", "It removes the need for a placebo"], 1,
    "If either side knew, their beliefs could affect behaviour, reporting or measurement. A placebo group is still needed for comparison."],
  ["People often worry more about rare risks, such as plane crashes, than common ones. What is this an example of?",
    ["Accurate risk assessment", "Perceived risk differing from actual risk", "A placebo effect", "A correlation"], 1,
    "Perceived risk is influenced by how dramatic, unfamiliar or uncontrollable a hazard seems. The actual risk of CVD from lifestyle is far greater than many feared risks."],
  ["How do antioxidants such as vitamin C protect cells?",
    ["They provide energy", "They react with free radicals, preventing damage to molecules such as DNA and lipids", "They increase blood pressure", "They act as enzymes"], 1,
    "Free radicals are reactive molecules that can damage the endothelium, among other things. Antioxidants neutralise them, although trials have not clearly shown that supplements reduce CVD."]);

/* ---------- Topic 2: membranes, proteins, DNA and genetics ---------- */
M("bio-t2.0",
  ["Why does increasing the temperature make a cell membrane more permeable?",
    ["The phospholipids gain kinetic energy and move further apart, and membrane proteins may denature", "Cholesterol is added", "The membrane becomes thicker", "Channel proteins close"], 0,
    "More movement of the phospholipids makes gaps that molecules can pass through. In beetroot experiments this lets more red pigment leak out at high temperatures."],
  ["Why is the model of the membrane described as 'fluid mosaic'?",
    ["It is made only of water", "The phospholipids move freely, and the proteins are scattered through it like tiles in a mosaic", "The membrane is liquid at all temperatures", "It contains many types of lipid only"], 1,
    "The phospholipids and many proteins can move sideways in the bilayer, which is the fluid part. The proteins are dotted about in different positions, giving a mosaic pattern."],
  ["In the beetroot core practical, why are the beetroot discs washed before the experiment?",
    ["To remove pigment released from cells cut during preparation", "To kill the cells", "To make the membranes more permeable", "To add water to the vacuoles"], 0,
    "Cutting breaks some cells open, releasing pigment that has nothing to do with the temperature being tested. Washing removes it, so only pigment leaking from intact cells is measured."],
  ["What is the role of glycoproteins in the cell surface membrane?",
    ["To store energy", "To act as receptors and in cell recognition", "To make the membrane impermeable", "To produce ATP"], 1,
    "The carbohydrate chains on glycoproteins stick out of the membrane, where they act as receptors for hormones and as markers that allow cells to recognise each other."]);

M("bio-t2.1",
  ["Which process moves water across a partially permeable membrane?",
    ["Active transport", "Osmosis", "Endocytosis", "Facilitated diffusion of ions"], 1,
    "Osmosis is the net movement of water from a region of higher water potential (more dilute) to lower water potential, through a partially permeable membrane."],
  ["How do large molecules such as hormones that are proteins leave a secretory cell?",
    ["By simple diffusion", "By exocytosis, when vesicles fuse with the cell surface membrane", "Through channel proteins", "By osmosis"], 1,
    "Proteins are too large to cross the membrane. Vesicles from the Golgi apparatus fuse with the membrane and release their contents, a process that needs ATP."]);

M("bio-t2.2",
  ["Which feature of the alveoli gives a short diffusion distance?",
    ["Their large number", "Their walls are one cell thick, made of squamous epithelium", "A good blood supply", "Ventilation"], 1,
    "Thin, flattened cells in the alveolus walls and capillary walls mean gases cross only two thin cells. A large number of alveoli gives the large surface area instead."],
  ["How does ventilation help maintain a steep concentration gradient in the lungs?",
    ["It brings fresh air in and removes air rich in carbon dioxide", "It increases the thickness of the alveoli", "It slows the blood flow", "It removes oxygen from the alveoli"], 0,
    "Breathing keeps the oxygen concentration in the alveoli high and the CO2 concentration low. Blood flow does the same on the other side, keeping the gradient steep."]);

M("bio-t2.3",
  ["Which bonds form between the R groups of amino acids to hold the tertiary structure of a protein?",
    ["Only peptide bonds", "Hydrogen bonds, ionic bonds and disulfide bridges", "Only glycosidic bonds", "Phosphodiester bonds"], 1,
    "The tertiary structure is the folding of the whole chain, held by bonds between R groups. Disulfide bridges form between the sulfur atoms of cysteines and are the strongest."],
  ["Why is haemoglobin described as a globular protein?",
    ["It is insoluble and forms long fibres", "It is folded into a compact, roughly spherical shape and is soluble in water", "It contains no amino acids", "It has only primary structure"], 1,
    "Globular proteins fold with hydrophilic R groups on the outside, making them soluble, so they can be carried in the blood. Collagen is a fibrous, insoluble protein."],
  ["Which reaction joins two amino acids?",
    ["Hydrolysis, forming a glycosidic bond", "Condensation, forming a peptide bond and releasing water", "Condensation, forming an ester bond", "Hydrolysis, forming a peptide bond"], 1,
    "The carboxyl group of one amino acid reacts with the amino group of the other, forming a peptide bond and releasing a water molecule."]);

M("bio-t2.4",
  ["How does an enzyme speed up a reaction?",
    ["It raises the temperature", "It lowers the activation energy by forming an enzyme–substrate complex", "It increases the energy of the products", "It is used up in the reaction"], 1,
    "Binding at the active site puts strain on bonds or brings reactants together, so less energy is needed. The enzyme is unchanged at the end and can be used again."],
  ["Why does an enzyme stop working at very high temperatures?",
    ["Its molecules stop moving", "Bonds holding its tertiary structure break, so the active site changes shape and the substrate no longer fits", "It runs out of substrate", "Its peptide bonds all break"], 1,
    "This is denaturation. The primary structure is usually intact, but the shape of the active site, which depends on hydrogen and ionic bonds, is lost."],
  ["In an enzyme experiment, the volume of product after 30 s is 12 cm³. What is the mean rate of reaction?",
    ["0.4 cm³ s⁻¹", "2.5 cm³ s⁻¹", "360 cm³ s⁻¹", "42 cm³ s⁻¹"], 0,
    "Rate = amount of product ÷ time = 12 ÷ 30 = 0.4 cm³ s⁻¹. The initial rate, from a tangent at time zero, would usually be higher."]);

M("bio-t2.5",
  ["Why is DNA replication described as semi-conservative?",
    ["Half the bases are replaced", "Each new DNA molecule contains one original strand and one new strand", "Only half the DNA is copied", "Both original strands are broken down"], 1,
    "The strands separate and each acts as a template. Meselson and Stahl showed this using DNA labelled with heavy nitrogen."],
  ["What is the role of DNA polymerase?",
    ["To unwind the double helix", "To join adjacent nucleotides in the new strand by forming phosphodiester bonds", "To break hydrogen bonds between bases", "To make mRNA"], 1,
    "Free nucleotides pair with the template by complementary base pairing; DNA polymerase then links them into a strand. Helicase does the unwinding."],
  ["A DNA molecule contains 30% adenine. What percentage of its bases are guanine?",
    ["30%", "20%", "40%", "70%"], 1,
    "A pairs with T, so T is also 30%, making 60%. The remaining 40% is G and C in equal amounts, so G is 20%."],
  ["Which describes RNA but not DNA?",
    ["It contains deoxyribose", "It contains uracil instead of thymine and is usually single-stranded", "It contains the base adenine", "It has phosphodiester bonds"], 1,
    "RNA has ribose, uracil and usually one strand. Both RNA and DNA contain adenine, guanine and cytosine and are joined by phosphodiester bonds."]);

M("bio-t2.6",
  ["Where does transcription take place in a eukaryotic cell?",
    ["At the ribosomes", "In the nucleus", "In the Golgi apparatus", "In the cytoplasm"], 1,
    "DNA is too large to leave the nucleus, so a copy is made as mRNA in the nucleus. The mRNA then moves out through a nuclear pore to a ribosome for translation."],
  ["A DNA template strand reads TAC GGA. What is the sequence of the mRNA made from it?",
    ["ATG CCT", "AUG CCU", "UAC GGA", "TAC GGA"], 1,
    "mRNA bases are complementary to the template strand, with uracil in place of thymine: T→A, A→U, C→G, G→C. So TAC GGA gives AUG CCU."],
  ["What is the role of tRNA in translation?",
    ["To carry the genetic code from the nucleus", "To bring a specific amino acid to the ribosome, matching its anticodon to the codon on mRNA", "To join amino acids with peptide bonds", "To make the ribosome"], 1,
    "Each tRNA carries one amino acid and has an anticodon of three bases. Complementary pairing with the mRNA codon makes sure amino acids join in the right order."],
  ["The genetic code is non-overlapping. What does this mean?",
    ["Each base is part of only one codon", "Each amino acid has only one codon", "The code is different in every organism", "Codons can be read in either direction"], 0,
    "Bases are read in successive groups of three, with each base belonging to one triplet. That is why one inserted or deleted base shifts every following codon."]);

M("bio-t2.7",
  ["What type of mutation causes the most common form of cystic fibrosis (ΔF508)?",
    ["A substitution of one base", "A deletion of three bases, removing one amino acid", "A duplication of the whole gene", "A change in chromosome number"], 1,
    "Three bases are lost, so one phenylalanine is missing from the CFTR protein. The reading frame is not shifted, but the protein folds wrongly and is destroyed."],
  ["Why does cystic fibrosis cause thick, sticky mucus?",
    ["Too much water moves into the mucus", "Faulty CFTR channels mean chloride ions are not moved out of cells, so less water follows by osmosis", "The mucus contains bacteria", "Cilia beat too fast"], 1,
    "Without chloride ions leaving the epithelial cells, water is not drawn out into the mucus, which stays thick. Cilia cannot move it, causing blocked airways and infections."],
  ["Why might a substitution mutation have no effect on a protein?",
    ["Substitutions never change the DNA", "The genetic code is degenerate, so the new codon may code for the same amino acid", "Substitutions always occur in introns", "The mRNA corrects the error"], 1,
    "Most amino acids have more than one codon, often differing in the third base. This is called a silent mutation."]);

M("bio-t2.8",
  ["A woman who is a carrier of haemophilia (XᴴXʰ) and an unaffected man (XᴴY) have a son. What is the probability that he has haemophilia?",
    ["0.25", "0.5", "0.75", "1"], 1,
    "A son gets his Y from his father and one X from his mother. Half her X chromosomes carry Xʰ, so the probability is 0.5. For any child (son or daughter) it would be 0.25."],
  ["Two heterozygous pea plants (Tt) are crossed. What is the expected ratio of tall to short offspring?",
    ["1 : 1", "3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1"], 1,
    "The offspring are TT, Tt, Tt and tt in a 1 : 2 : 1 ratio of genotypes. Tall is dominant, so three are tall and one is short. 9 : 3 : 3 : 1 is for two genes."],
  ["What does 'homozygous recessive' mean?",
    ["Two different alleles of a gene", "Two copies of the recessive allele, so the recessive characteristic is shown", "One dominant and one recessive allele", "No alleles of that gene"], 1,
    "A recessive characteristic shows only when both alleles are recessive, as in tt. Heterozygous means two different alleles."],
  ["Why is a test cross with a homozygous recessive individual used?",
    ["To produce only dominant offspring", "To find whether an individual with the dominant phenotype is homozygous or heterozygous", "To create new alleles", "To find the sex of the offspring"], 1,
    "If any offspring show the recessive characteristic, the unknown parent must carry a recessive allele and so is heterozygous."]);

M("bio-t2.9",
  ["What is a risk of amniocentesis?",
    ["It cannot detect any genetic disorder", "It slightly increases the risk of miscarriage", "It changes the baby's genes", "It can only be done after birth"], 1,
    "A needle is passed into the amniotic fluid, which carries a small risk of miscarriage, about 1%. It is done at around 15 to 20 weeks."],
  ["Which is an ethical concern about genetic screening of embryos?",
    ["It is too fast", "It could lead to selecting embryos for characteristics that are not medical", "It has no cost", "It always gives wrong results"], 1,
    "Pre-implantation genetic diagnosis can avoid serious disease, but some worry about 'designer babies', the destruction of embryos, and attitudes to people living with the condition."]);

/* ---------- Topic 3: cells, reproduction and development ---------- */
M("bio-t3.0",
  ["Which feature is found in both prokaryotic and eukaryotic cells?",
    ["A nucleus", "Ribosomes", "Mitochondria", "Golgi apparatus"], 1,
    "All cells make proteins, so both have ribosomes, though prokaryotic ribosomes are smaller (70S rather than 80S). Prokaryotes have no membrane-bound organelles."],
  ["How does the DNA of a prokaryotic cell differ from that of a eukaryotic cell?",
    ["It is in a nucleus", "It is a circular molecule free in the cytoplasm, not associated with histones", "It is made of RNA", "It is in linear chromosomes"], 1,
    "Prokaryotic DNA is a single loop in the cytoplasm, often with small plasmids. Eukaryotic DNA is linear, wound round histones and enclosed in a nucleus."],
  ["Which organelle is the site of aerobic respiration?",
    ["Ribosome", "Mitochondrion", "Rough endoplasmic reticulum", "Lysosome"], 1,
    "The link reaction, Krebs cycle and oxidative phosphorylation happen in mitochondria. Glycolysis happens in the cytoplasm."],
  ["What is the function of lysosomes?",
    ["To make proteins", "To contain digestive enzymes that break down worn-out organelles and engulfed material", "To package proteins", "To store DNA"], 1,
    "Lysosomes are vesicles of hydrolytic enzymes made by the Golgi apparatus. They digest bacteria taken in by phagocytes and recycle old organelles."]);

M("bio-t3.1",
  ["What is the role of the Golgi apparatus in protein secretion?",
    ["To make the polypeptide chain", "To modify and package proteins into vesicles", "To transcribe DNA", "To release energy"], 1,
    "Proteins made on the rough ER arrive in vesicles; the Golgi modifies them, for example adding carbohydrate, then packages them into vesicles for secretion."],
  ["Why do cells that secrete a lot of enzymes, such as pancreas cells, have a lot of rough endoplasmic reticulum?",
    ["It stores the enzymes", "Its ribosomes make the protein, and it transports the protein to the Golgi", "It makes lipids", "It produces ATP"], 1,
    "Ribosomes on the rough ER make proteins for export, which pass into the ER for folding and transport. Smooth ER makes lipids."]);

M("bio-t3.2",
  ["Why can an electron microscope see smaller structures than a light microscope?",
    ["It uses brighter light", "Electrons have a much shorter wavelength than light, giving higher resolution", "It magnifies more", "It uses living specimens"], 1,
    "Resolution, the ability to separate two close points, is limited by wavelength. Magnification alone without higher resolution just gives a bigger blurry image."],
  ["An organelle is 2 µm long. In a photo it is 40 mm long. What is the magnification?",
    ["× 20", "× 200", "× 20 000", "× 80"], 2,
    "Convert to the same unit: 40 mm = 40 000 µm. Magnification = image ÷ actual = 40 000 ÷ 2 = × 20 000."],
  ["What is the actual length of a cell that is 25 mm long in a drawing at × 500 magnification?",
    ["50 µm", "12.5 µm", "500 µm", "0.05 µm"], 0,
    "Actual size = image ÷ magnification = 25 mm ÷ 500 = 0.05 mm = 50 µm."]);

M("bio-t3.3",
  ["In which stage of mitosis do chromosomes line up at the equator of the cell?",
    ["Prophase", "Metaphase", "Anaphase", "Telophase"], 1,
    "In metaphase the chromosomes attach by their centromeres to spindle fibres and line up across the middle of the cell."],
  ["What happens during interphase?",
    ["The chromosomes condense", "DNA replicates and the cell grows and makes organelles", "The cytoplasm divides", "Chromatids separate"], 1,
    "Most of the cell cycle is interphase. DNA is copied in the S phase, so each chromosome then has two sister chromatids."],
  ["In a root tip squash, 30 of 600 cells are in mitosis. The cell cycle takes 20 hours. How long does mitosis last?",
    ["1 hour", "30 minutes", "5 hours", "20 minutes"], 0,
    "The fraction of cells in mitosis shows the fraction of the cycle spent in mitosis: 30 ÷ 600 = 0.05. 0.05 × 20 hours = 1 hour."],
  ["Why is the root tip treated with hydrochloric acid in the mitosis core practical?",
    ["To stain the chromosomes", "To break down the middle lamella so the cells separate and can be spread thinly", "To stop the cells dividing", "To kill bacteria"], 1,
    "Acid hydrolysis loosens the cells so they can be squashed into a single layer. A stain such as toluidine blue then shows the chromosomes."]);

M("bio-t3.4",
  ["How does independent assortment produce variation?",
    ["Sections of chromatids are swapped", "Homologous chromosome pairs line up randomly, so gametes get different combinations of maternal and paternal chromosomes", "Mutations occur in every gamete", "DNA replicates twice"], 1,
    "Each pair lines up independently of the others in meiosis I. With 23 pairs in humans, about 8 million combinations are possible, before crossing over adds more."],
  ["How many cells are produced from one cell by meiosis, and how many chromosome sets do they have?",
    ["Two, diploid", "Four, haploid", "Four, diploid", "Two, haploid"], 1,
    "Meiosis has two divisions, giving four cells, each with one set of chromosomes. Fertilisation then restores the diploid number."],
  ["In meiosis, when do homologous chromosomes separate?",
    ["Meiosis I", "Meiosis II", "Interphase", "Mitosis"], 0,
    "Homologous pairs are separated in meiosis I, halving the chromosome number. Sister chromatids are separated in meiosis II."]);

M("bio-t3.5",
  ["What is the acrosome reaction?",
    ["The fusion of two nuclei", "The release of enzymes from the sperm head that digest the zona pellucida", "The hardening of the zona pellucida", "The movement of the sperm tail"], 1,
    "When the sperm meets the zona pellucida, the acrosome releases hydrolytic enzymes, letting the sperm reach the egg's membrane."],
  ["In flowering plants, what does the second male nucleus fuse with?",
    ["The egg cell, forming the zygote", "The two polar nuclei, forming the triploid endosperm nucleus", "The pollen tube nucleus", "The ovary wall"], 1,
    "Double fertilisation: one male nucleus fuses with the egg to form the diploid zygote; the other fuses with the polar nuclei to form the endosperm, a food store."],
  ["What guides the pollen tube to the ovule?",
    ["Gravity", "Chemicals released by the ovule, which the tube grows towards", "Light", "Water flow"], 1,
    "The pollen tube grows down the style by chemotropism, digesting its way with enzymes, and enters the ovule through the micropyle."],
  ["Why does the middle piece of a sperm contain many mitochondria?",
    ["To make the acrosome enzymes", "To release ATP from aerobic respiration for the tail to move", "To store the genetic material", "To digest the zona pellucida"], 1,
    "Swimming to the egg needs a lot of energy. The mitochondria make ATP, which the tail's motor proteins use to beat."]);

M("bio-t3.6",
  ["What are linked genes?",
    ["Genes on different chromosomes", "Genes close together on the same chromosome, usually inherited together", "Genes on the X chromosome", "Two alleles of one gene"], 1,
    "Linked genes do not assort independently. They are separated only when crossing over happens between them, which is less likely the closer they are."],
  ["A dihybrid cross between two heterozygotes gives far fewer recombinant offspring than the expected 9 : 3 : 3 : 1. What is the best explanation?",
    ["The genes are linked", "Both genes are sex-linked", "The alleles are codominant", "A mutation has occurred"], 0,
    "If the two genes are close together on one chromosome, the parental combinations are mostly inherited together, so the recombinant types are rare."]);

M("bio-t3.7",
  ["Which type of stem cell is found in adult bone marrow?",
    ["Totipotent", "Multipotent", "Pluripotent embryonic", "Unipotent only"], 1,
    "Adult stem cells are multipotent: bone marrow stem cells can form several types of blood cell but not every cell type."],
  ["Why is using embryonic stem cells in medicine controversial?",
    ["They cannot divide", "Obtaining them destroys an embryo, which some people believe has a right to life", "They are found only in plants", "They cannot differentiate"], 1,
    "Embryonic stem cells are pluripotent and very useful, but the ethical debate is about the status of the embryo. Induced pluripotent stem cells avoid this."]);

M("bio-t3.8",
  ["All the cells in a person have the same DNA. Why are they different from each other?",
    ["Each cell type has lost different genes", "Different genes are switched on and off in different cells", "They have different numbers of chromosomes", "Mutations happen in every cell"], 1,
    "Differentiation is caused by differential gene expression. Only some genes are transcribed in each cell type, so different proteins are made."],
  ["What happens to a stem cell when it differentiates?",
    ["It becomes able to form any cell type", "It becomes specialised, with a particular structure and function", "It loses all its DNA", "It stops respiring"], 1,
    "As genes are switched on or off, the cell makes particular proteins and develops a particular shape and set of organelles for its job, for example a red blood cell."]);

M("bio-t3.9",
  ["Height in humans shows continuous variation. What does this suggest?",
    ["It is controlled by one gene only", "It is controlled by many genes and is affected by the environment", "It is not inherited", "It is controlled by the environment only"], 1,
    "Polygenic characteristics, affected by many genes, each with small effects, plus the environment, give a range of values with no clear categories."],
  ["Which is an example of discontinuous variation?",
    ["Body mass", "ABO blood group", "Height", "Hand span"], 1,
    "Blood groups fall into distinct categories with no values in between, and are controlled by a single gene with little environmental effect."]);

M("bio-t3.10",
  ["One division of a stage micrometer is 10 µm. 50 eyepiece divisions line up with 20 stage divisions. How long is one eyepiece division?",
    ["4 µm", "25 µm", "2.5 µm", "10 µm"], 0,
    "20 stage divisions = 20 × 10 = 200 µm. 200 µm ÷ 50 eyepiece divisions = 4 µm per eyepiece division."],
  ["Why must the eyepiece graticule be calibrated again when the objective lens is changed?",
    ["The graticule moves", "The size of each eyepiece division on the specimen changes with magnification", "The stage micrometer changes size", "The light intensity changes"], 1,
    "The graticule is in the eyepiece, so its divisions look the same size, but they cover a different length of specimen at each magnification."],
  ["Why is a mean of several measurements of cell length better than one measurement?",
    ["It is quicker", "Cells vary in size, so a mean gives a more representative value", "It removes systematic errors", "It increases the magnification"], 1,
    "A single cell may be unusually large or small. Measuring several cells and taking the mean reduces the effect of this natural variation."]);

M("bio-t3.11",
  ["What are introns?",
    ["Sections of DNA that code for amino acids", "Non-coding sections of a gene that are removed from pre-mRNA", "Start codons", "Proteins that bind DNA"], 1,
    "Introns are transcribed into pre-mRNA but spliced out. The remaining exons are joined to make mature mRNA for translation."],
  ["How does DNA methylation affect gene expression?",
    ["It increases transcription", "It usually silences a gene by preventing transcription", "It changes the base sequence", "It removes introns"], 1,
    "Adding methyl groups to cytosine bases makes the DNA less accessible to transcription factors and RNA polymerase. The base sequence itself is unchanged, which makes this epigenetic."],
  ["How does acetylation of histones affect gene expression?",
    ["It packs the DNA more tightly, switching genes off", "It loosens the chromatin, making genes more accessible for transcription", "It removes the gene", "It causes mutations"], 1,
    "Acetyl groups reduce the attraction between histones and DNA, so the chromatin opens up and transcription factors can bind. Removing them tends to switch genes off."],
  ["Why can epigenetic changes be passed from one generation of cells to the next?",
    ["They change the DNA base sequence", "The pattern of methylation and histone modification can be copied when cells divide", "They are stored in mitochondria", "They are carried by mRNA"], 1,
    "When DNA replicates, enzymes copy the methylation pattern onto the new strand, so daughter cells express the same genes. Some changes are passed to offspring too."]);

/* ---------- Topic 4: plant biology, biodiversity and natural resources ---------- */
M("bio-t4.0",
  ["What is the function of the middle lamella?",
    ["To photosynthesise", "To stick adjacent plant cells together", "To store starch", "To control what enters the cell"], 1,
    "The middle lamella is a layer of pectin between the walls of neighbouring cells that holds them together."],
  ["Which structures are found in plant cells but not in animal cells?",
    ["Ribosomes, mitochondria and a nucleus", "A cellulose cell wall, chloroplasts and a large permanent vacuole", "A cell surface membrane and cytoplasm", "Golgi apparatus and lysosomes"], 1,
    "Both kinds of cell have the organelles in the other options. Amyloplasts and plasmodesmata are other features found only in plant cells."]);

M("bio-t4.1",
  ["Why does cellulose give plant cell walls high tensile strength?",
    ["It is branched", "Its straight chains are linked by many hydrogen bonds into microfibrils", "It is made of α-glucose", "It is soluble"], 1,
    "Alternate β-glucose molecules are inverted, so the chains are straight. Parallel chains form hydrogen bonds to make microfibrils, which form strong fibres."],
  ["Which monomer makes up cellulose?",
    ["α-glucose", "β-glucose", "Fructose", "Galactose"], 1,
    "Cellulose is made of β-glucose joined by 1,4 glycosidic bonds. Starch and glycogen are made of α-glucose."]);

M("bio-t4.2",
  ["How are xylem vessels adapted to carry water?",
    ["They are living cells with many mitochondria", "They are dead, hollow tubes with no end walls, strengthened by lignin", "They have sieve plates", "They contain companion cells"], 1,
    "With no cytoplasm or end walls, water moves in a continuous column. Lignin stops the vessels collapsing under tension."],
  ["What is the function of phloem sieve tubes?",
    ["To transport water and minerals", "To transport sucrose and other organic substances", "To support the plant only", "To carry out photosynthesis"], 1,
    "Phloem carries the products of photosynthesis in solution from sources to sinks. Companion cells provide the ATP for loading."],
  ["In core practical 7, what stain is used to identify lignified tissue such as xylem?",
    ["Iodine solution", "Toluidine blue O", "Methylene blue", "Benedict's reagent"], 1,
    "Toluidine blue O stains lignified walls blue-green and other walls purple, so xylem and sclerenchyma can be picked out in a stem section."]);

M("bio-t4.3",
  ["In core practical 8, why are the plant fibres all cut to the same length?",
    ["To make them stronger", "Length is a control variable that could affect the mass needed to break them", "To save time", "To make them easier to see"], 1,
    "Only the variable being tested, the type of fibre, should change. Length, and ideally thickness, must be kept the same."],
  ["How is the tensile strength of a fibre found in core practical 8?",
    ["By measuring its length", "By adding masses until it breaks and recording the breaking mass", "By counting its cells", "By staining it"], 1,
    "Masses are added one at a time until the fibre snaps. The mass at breaking, or the force it represents, is compared between fibres."],
  ["What safety precaution is needed when testing fibres to breaking point?",
    ["Wear gloves", "Keep feet clear and use a tray or cushion under the masses", "Use a fume cupboard", "Wear a lab coat"], 1,
    "When the fibre breaks the masses fall, so a soft landing and keeping feet away prevent injury. Eye protection is also sensible."]);

M("bio-t4.4",
  ["Why do plants need nitrate ions?",
    ["To make chlorophyll only", "To make amino acids, proteins and nucleic acids", "To make cellulose", "To make starch"], 1,
    "Nitrogen is part of the amino group of amino acids and the bases of DNA and RNA. A shortage stunts growth."],
  ["Why do plants need calcium ions?",
    ["To make chlorophyll", "To form calcium pectate in the middle lamella", "To make ATP", "To make DNA"], 1,
    "Calcium pectate holds cell walls together. Magnesium is for chlorophyll and phosphate is for ATP and nucleic acids."],
  ["What is the role of magnesium ions in plants?",
    ["They are part of the chlorophyll molecule", "They are part of the cell wall", "They make proteins directly", "They form phospholipids"], 0,
    "Each chlorophyll molecule has a magnesium ion at its centre. Without magnesium, leaves turn yellow (chlorosis), starting with older leaves."],
  ["Why do plants need phosphate ions?",
    ["To make cellulose", "To make ATP, DNA and phospholipids", "To make starch", "To make chlorophyll"], 1,
    "Phosphate is part of ATP, nucleotides in DNA and RNA, and the phospholipids of membranes, so a shortage affects growth and energy transfer."]);

M("bio-t4.5",
  ["What is the main purpose of a phase 3 clinical trial?",
    ["To test safety in a few healthy volunteers", "To compare the drug with an existing treatment or placebo in a large number of patients", "To find the best dose in animals", "To check how a drug is made"], 1,
    "Phase 3 involves thousands of patients, usually double-blind and randomised, to test whether the drug works better than current treatment and to find rarer side effects."],
  ["William Withering tested digitalis from foxgloves in the 18th century. How did his approach differ from modern drug testing?",
    ["He used a double-blind trial", "He tested it on patients by trial and error, without controlled trials", "He used computer models", "He used a placebo"], 1,
    "Withering varied the dose on patients and recorded the effects, finding the right dose by trial and error. Modern testing uses lab tests, phased trials and controls."],
  ["Why is a placebo used in drug trials?",
    ["To give everyone the real drug", "So that any effect of believing you are treated can be separated from the effect of the drug", "To make the trial shorter", "To test safety in phase 1"], 1,
    "Patients may feel better simply because they think they are being treated. Comparing with a placebo group shows how much of the improvement is due to the drug itself."]);

M("bio-t4.6",
  ["In core practical 9, why are the plant extracts placed on paper discs of the same size?",
    ["To kill bacteria", "So the same amount of extract is applied each time", "To make the agar set", "To speed up growth"], 1,
    "Disc size controls how much extract is used. The diameter of the clear zone around each disc then shows how well the extract inhibits bacterial growth."],
  ["Why is a disc soaked in the solvent alone, with no plant extract, included?",
    ["To show the solvent itself does not kill the bacteria", "To speed up the experiment", "To feed the bacteria", "To measure temperature"], 0,
    "This is a control. Any clear zone around it would mean the solvent, not the plant extract, was killing the bacteria."],
  ["Why is the lid of the Petri dish taped but not completely sealed?",
    ["To let air in so harmful anaerobic bacteria do not grow", "To let the bacteria escape", "To stop condensation", "To keep it warm"], 0,
    "Sealing all round could create anaerobic conditions that favour dangerous anaerobic pathogens. A couple of strips of tape keep the lid on."]);

M("bio-t4.7",
  ["Which measure of biodiversity counts the number of different species in an area?",
    ["Species evenness", "Species richness", "Genetic diversity", "Heterozygosity index"], 1,
    "Species richness is simply the number of species. It ignores how many individuals of each there are, which an index of diversity includes."],
  ["What does the heterozygosity index measure?",
    ["The number of species", "Genetic diversity within a population", "Population size", "Endemism"], 1,
    "It is the proportion of individuals that are heterozygous at a gene locus. Higher values mean more genetic diversity within the species."],
  ["Using D = N(N − 1) ÷ Σn(n − 1), what is the index of diversity for an area with two species of 3 and 2 individuals?",
    ["2.5", "5", "20", "0.4"], 0,
    "N = 5, so N(N − 1) = 20. Σn(n − 1) = 3 × 2 + 2 × 1 = 8. D = 20 ÷ 8 = 2.5."]);

M("bio-t4.8",
  ["Using the Hardy–Weinberg equation, if q = 0.2, what is the frequency of heterozygotes?",
    ["0.04", "0.32", "0.64", "0.16"], 1,
    "p = 1 − q = 0.8. Heterozygotes = 2pq = 2 × 0.8 × 0.2 = 0.32. 0.64 is p², the homozygous dominant frequency."],
  ["In a population, 9% of individuals show a recessive phenotype. What is the frequency of the recessive allele?",
    ["0.09", "0.3", "0.81", "0.91"], 1,
    "The recessive phenotype is q² = 0.09, so q = √0.09 = 0.3. You can only find q directly from the homozygous recessive group."],
  ["Which condition must be met for the Hardy–Weinberg principle to apply?",
    ["Strong natural selection", "A large population with random mating and no selection, mutation or migration", "A small, isolated population", "Frequent mutations"], 1,
    "If allele frequencies change between generations, one of these conditions is not met, which suggests that evolution is happening."],
  ["What is an anatomical adaptation?",
    ["A change in behaviour", "A physical feature of an organism's body that helps it survive", "A chemical process in cells", "A learned skill"], 1,
    "Examples are thick fur or a streamlined body. Behavioural adaptations are actions, and physiological adaptations are processes inside the body."]);

M("bio-t4.9",
  ["How is new scientific evidence, such as a new classification, accepted by the scientific community?",
    ["It is accepted immediately", "It is published in peer-reviewed journals and discussed at conferences, and others try to repeat the work", "It is voted on by the public", "It is decided by one senior scientist"], 1,
    "Peer review checks the methods and conclusions before publication. Other scientists then test and repeat the findings."],
  ["Which kingdom are mushrooms placed in?",
    ["Plantae", "Fungi", "Protoctista", "Prokaryotae"], 1,
    "Fungi have chitin cell walls and feed by secreting enzymes and absorbing the products. Unlike plants, they do not photosynthesise."],
  ["Which type of evidence is most used today to work out how closely species are related?",
    ["Their appearance only", "Comparisons of DNA base sequences and protein amino acid sequences", "Where they live", "Their behaviour"], 1,
    "The more similar the sequences, the more recently the species shared an ancestor. This molecular evidence led to the three-domain system."]);

M("bio-t4.10",
  ["Why might captive breeding in zoos reduce genetic diversity?",
    ["Animals breed too often", "Populations are small, so inbreeding is more likely", "Zoos keep too many species", "Animals are fed well"], 1,
    "Small populations lose alleles by chance and closely related animals may breed. Zoos use studbooks to choose mates and keep diversity high."],
  ["Why are seeds stored in seed banks kept cold and dry?",
    ["To kill pathogens", "To slow metabolism and keep them viable for longer", "To make them germinate", "To increase genetic diversity"], 1,
    "Low temperature and low moisture slow the chemical reactions that age seeds, so they can stay alive for decades. Samples are tested regularly for germination."],
  ["What is a problem with reintroducing animals bred in captivity into the wild?",
    ["They have too much genetic diversity", "They may lack survival skills, and the habitat may still be unsuitable", "They cannot breed", "They are always diseased"], 1,
    "Captive animals may not know how to hunt or avoid predators. The original threat, such as habitat loss, must also have been dealt with."]);

M("bio-t4.11",
  ["Why are plant fibres such as hemp described as sustainable?",
    ["They are made from oil", "They come from plants that can be regrown, and are biodegradable", "They last forever", "They are produced in factories"], 1,
    "A sustainable resource can be replaced as fast as it is used. Plant fibres can be grown again each year and break down at the end of their life."],
  ["What is a disadvantage of using land to grow crops for bioplastics?",
    ["They are not biodegradable", "The land cannot be used to grow food", "They release toxic gases", "They cannot be made into products"], 1,
    "Growing crops for materials or fuel competes with food production for land, and growing them still uses fertilisers and energy."]);

/* ---------- Unit 3 practical skills ---------- */
M("bio-p1.0",
  ["Which core practical uses an eyepiece graticule and a stage micrometer?",
    ["Measuring the size of cells with a light microscope", "Testing for vitamin C", "Investigating membrane permeability", "Investigating antimicrobial properties of plants"], 0,
    "The graticule is calibrated against the stage micrometer at each magnification, then used to measure cells and organelles."],
  ["Which core practical uses beetroot discs?",
    ["Investigating the effect of temperature on membrane permeability", "Measuring water potential", "Testing antimicrobial properties", "Counting stomata"], 0,
    "Damaged membranes release red betalain pigment from the vacuoles. A colorimeter measures how much has leaked out at each temperature."]);

M("bio-p1.1",
  ["In an investigation of the effect of temperature on enzyme activity, which is the independent variable?",
    ["The rate of reaction", "The temperature", "The volume of enzyme", "The pH"], 1,
    "The independent variable is the one you deliberately change. The rate is the dependent variable you measure, and the others are control variables."],
  ["Why is a buffer added in an enzyme investigation into temperature?",
    ["To change the temperature", "To keep the pH constant, because pH also affects enzyme activity", "To provide substrate", "To stop the reaction"], 1,
    "pH is a control variable. Without a buffer, products could change the pH and alter the rate."]);

M("bio-p1.2",
  ["A potato cylinder changes mass from 2.50 g to 2.20 g. What is the percentage change in mass?",
    ["−12%", "−13.6%", "+12%", "−0.30%"], 0,
    "Percentage change = (final − initial) ÷ initial × 100 = (2.20 − 2.50) ÷ 2.50 × 100 = −12%. Dividing by the final mass gives −13.6%."],
  ["When plotting a graph from an experiment, which variable goes on the x-axis?",
    ["The dependent variable", "The independent variable", "The control variable", "Either"], 1,
    "The variable you change goes on the x-axis and the one you measure goes on the y-axis, so the graph shows how the measured value responds."]);

M("bio-p1.3",
  ["Repeated readings are very close to each other but all far from the true value. How are they described?",
    ["Accurate and precise", "Precise but not accurate", "Accurate but not precise", "Neither precise nor repeatable"], 1,
    "Precise readings agree closely with each other. Accuracy is closeness to the true value. A systematic error can give precise but inaccurate results."],
  ["A thermometer reads to the nearest 1 °C. What is the uncertainty of each reading?",
    ["± 1 °C", "± 0.5 °C", "± 2 °C", "± 0.1 °C"], 1,
    "The uncertainty of a reading is usually half the smallest division. A temperature change from two readings would have an uncertainty of ±1 °C."]);

M("bio-p1.4",
  ["Results show the rate increases with temperature up to 40 °C, then falls. Which conclusion is best supported?",
    ["Enzymes work fastest at 40 °C in all organisms", "The optimum temperature for this enzyme is about 40 °C under these conditions", "The enzyme is destroyed at 41 °C", "Temperature does not affect rate"], 1,
    "A conclusion should state the trend in the data and stay within it. The true optimum could be anywhere between the temperatures tested around 40 °C."],
  ["Why should a conclusion be supported by data from the results?",
    ["So it is longer", "So the evidence for the conclusion is clear, for example quoting values", "So the hypothesis is always proved", "So no evaluation is needed"], 1,
    "Quoting values, such as the highest rate and the temperature it occurred at, shows how the data support the statement."]);

/* ---------- Topic 5: energy flow, ecosystems and the environment ---------- */
M("bio-t5.0",
  ["Where are the light-dependent reactions of photosynthesis?",
    ["In the stroma", "On the thylakoid membranes", "In the cytoplasm", "In the mitochondria"], 1,
    "The thylakoid membranes hold the photosystems, electron carriers and ATP synthase. The Calvin cycle happens in the stroma."],
  ["Why do plants have several photosynthetic pigments?",
    ["To make leaves look green", "Each pigment absorbs different wavelengths, so more of the light spectrum is used", "To store energy", "To absorb water"], 1,
    "Chlorophyll a, chlorophyll b and the carotenoids absorb different wavelengths and pass the energy to the reaction centres, widening the range of light used."],
  ["In thin-layer chromatography of leaf pigments, a pigment moves 3.6 cm and the solvent 8.0 cm. What is its Rf value?",
    ["0.45", "2.2", "4.4", "0.36"], 0,
    "Rf = distance moved by pigment ÷ distance moved by solvent = 3.6 ÷ 8.0 = 0.45. Each pigment has its own Rf value in a given solvent, which helps identify it."],
  ["How is the chloroplast adapted for photosynthesis?",
    ["It has a single smooth membrane", "Stacks of thylakoids (grana) give a large surface area for light absorption", "It contains no DNA", "It contains lysosomes"], 1,
    "Many thylakoid membranes hold lots of pigment and electron carriers. The stroma contains the enzymes of the Calvin cycle, such as RuBisCO."]);

M("bio-t5.1",
  ["What are the products of the light-dependent reactions that are used in the Calvin cycle?",
    ["Glucose and oxygen", "ATP and reduced NADP", "Carbon dioxide and water", "GP and RuBP"], 1,
    "ATP provides energy and reduced NADP provides hydrogen to convert GP into GALP. Oxygen is a waste product."],
  ["How is ATP made in the light-dependent reactions?",
    ["By substrate-level phosphorylation", "By photophosphorylation, as protons flow through ATP synthase", "In glycolysis", "By the Krebs cycle"], 1,
    "Energy from electrons passing along the carrier chain pumps protons into the thylakoid space. They diffuse back through ATP synthase, which makes ATP."]);

M("bio-t5.2",
  ["Which enzyme fixes carbon dioxide in the Calvin cycle?",
    ["ATP synthase", "RuBisCO", "DNA polymerase", "Amylase"], 1,
    "RuBisCO combines CO2 with ribulose bisphosphate (RuBP), forming two molecules of glycerate 3-phosphate (GP)."],
  ["If the carbon dioxide concentration falls, what happens to the levels of RuBP and GP?",
    ["RuBP rises and GP falls", "RuBP falls and GP rises", "Both rise", "Both fall"], 0,
    "Less CO2 means less RuBP is used, so RuBP builds up; less GP is made but GP is still converted to GALP, so GP falls."]);

M("bio-t5.3",
  ["What is a limiting factor?",
    ["A factor that increases the rate whatever its level", "The factor that is in shortest supply and so limits the rate", "A factor that stops photosynthesis", "Always temperature"], 1,
    "Increasing the limiting factor increases the rate. When the rate stops rising, another factor has become limiting."],
  ["At high light intensity, raising the CO2 concentration increases the rate of photosynthesis. What was limiting it?",
    ["Light intensity", "Carbon dioxide concentration", "Chlorophyll", "Water"], 1,
    "If raising CO2 raises the rate, CO2 was the factor in shortest supply. Raising light intensity at that point would have no effect."],
  ["In an experiment, a lamp is moved from 10 cm to 20 cm from a plant. By what factor does the light intensity change?",
    ["It halves", "It falls to a quarter", "It doubles", "It stays the same"], 1,
    "Light intensity is proportional to 1 ÷ d². Doubling the distance gives 1 ÷ 2² = 1/4 of the intensity."]);

M("bio-t5.4",
  ["What is net primary productivity?",
    ["The total energy captured by plants", "The energy in plant biomass after respiration losses, available to consumers", "The energy in the sun's light", "The energy used by herbivores"], 1,
    "NPP = GPP − R. It is the energy stored in new plant biomass that can be passed on to the next trophic level."],
  ["A herbivore eats 2000 kJ of plants. It stores 200 kJ in new biomass. What is the efficiency of energy transfer?",
    ["10%", "1%", "90%", "20%"], 0,
    "Efficiency = energy transferred to next level ÷ energy available × 100 = 200 ÷ 2000 × 100 = 10%. The rest is lost in respiration, faeces and urine."]);

M("bio-t5.5",
  ["What is the niche of a species?",
    ["The place where it lives", "Its role in the ecosystem, including what it eats, its interactions and the conditions it needs", "The number of individuals", "Its genes"], 1,
    "Habitat is the place it lives; niche is how it lives there. Two species cannot occupy exactly the same niche for long because of competition."],
  ["What happens during primary succession?",
    ["A community regrows after a fire", "Pioneer species colonise bare rock, making conditions suitable for other species over time", "Climax species arrive first", "Species diversity decreases"], 1,
    "Pioneers such as lichens break down rock and add organic matter, forming soil. Each stage changes the environment and is replaced, until a climax community forms."],
  ["How is a quadrat used to estimate percentage cover?",
    ["By counting animals", "By estimating the proportion of the quadrat area covered by each species", "By weighing plants", "By measuring height"], 1,
    "Percentage cover is used when individual plants are hard to count, such as grasses. Quadrats are placed randomly or along a transect."],
  ["Why are quadrats placed at random positions in a field?",
    ["To include only the most interesting areas", "To avoid bias, so the sample represents the whole area", "To make sampling faster", "Because random positions have more species"], 1,
    "Choosing positions yourself might favour certain areas. Random coordinates, from a random number generator, avoid this sampling bias."]);

M("bio-t5.6",
  ["How do tree rings provide evidence for past climate?",
    ["Their colour shows temperature", "Wider rings form in years with warmer, wetter conditions", "Rings form only in cold years", "They contain pollen"], 1,
    "Dendrochronology: growth is faster in good conditions, giving wider rings. Counting back gives a year-by-year record."],
  ["How do ice cores provide evidence about past carbon dioxide levels?",
    ["The ice changes colour", "Air bubbles trapped in the ice can be analysed for CO2", "The ice is radioactive", "They contain tree rings"], 1,
    "Each layer of ice formed in a particular year traps air. Analysing the bubbles, and oxygen isotopes for temperature, gives records going back hundreds of thousands of years."]);

M("bio-t5.7",
  ["How does burning fossil fuels affect the carbon cycle?",
    ["It removes CO2 from the atmosphere", "It releases carbon that was locked away for millions of years as CO2", "It increases photosynthesis", "It has no effect"], 1,
    "Fossil fuels formed from organisms that lived long ago. Burning them adds carbon to the atmosphere much faster than it is removed."],
  ["Why is methane a greater concern per molecule than carbon dioxide?",
    ["It is more abundant", "It absorbs much more infrared radiation per molecule", "It is toxic to plants", "It destroys ozone"], 1,
    "Methane is a stronger greenhouse gas per molecule. It comes from cattle, rice paddies, landfill and melting permafrost."],
  ["How do greenhouse gases cause warming?",
    ["They let in more sunlight", "They absorb infrared radiation emitted by the Earth and re-emit some of it back towards the surface", "They destroy the ozone layer", "They reflect sunlight"], 1,
    "Short-wave radiation from the sun passes through. The Earth emits longer-wave infrared, which greenhouse gases absorb, keeping energy in the lower atmosphere."],
  ["How can reforestation help reduce atmospheric carbon dioxide?",
    ["Trees release CO2", "Growing trees take in CO2 for photosynthesis and store the carbon in wood", "Trees reduce rainfall", "Trees increase methane"], 1,
    "Young, growing forests are carbon sinks, storing more carbon than they release in respiration. Mature forests store a lot but take up less extra."]);

M("bio-t5.8",
  ["Why can rising temperatures increase the rate of development of insects?",
    ["Enzyme-controlled reactions go faster up to the optimum temperature", "Insects have more food", "Insects grow larger", "Insects are warm-blooded"], 0,
    "Insects are ectotherms, so their body temperature follows the environment. Warmer conditions speed up their metabolism and development."],
  ["Why might a species' range shift towards the poles as the climate warms?",
    ["It is following the conditions it is adapted to", "It is escaping predators", "It needs more light", "It is attracted by ice"], 0,
    "As temperatures rise, the area with suitable conditions moves. Species that can move follow it; those that cannot may decline."],
  ["What is a likely effect of climate change on the timing of flowering?",
    ["No effect", "Many plants flower earlier in the year", "All plants stop flowering", "Plants flower only at night"], 1,
    "Warmer springs trigger earlier flowering in many species, which can leave them out of step with their pollinators."]);

M("bio-t5.9",
  ["What is sympatric speciation?",
    ["Speciation after geographical separation", "Speciation within the same area, for example through different breeding times or behaviour", "Speciation caused by humans", "Extinction of a species"], 1,
    "Groups living together become reproductively isolated, for example by flowering at different times or choosing mates differently. Allopatric speciation needs a geographical barrier."],
  ["What is the final stage that shows a new species has formed?",
    ["The populations look different", "The populations can no longer interbreed to produce fertile offspring", "The populations live in different places", "One population is larger"], 1,
    "A species is defined by the ability to interbreed and produce fertile offspring. Reproductive isolation stops gene flow between the groups."],
  ["Why might scientists disagree about whether climate change is caused by humans?",
    ["They have no data", "They may interpret data differently, or the data may have been collected with different methods", "Climate never changes", "There is no CO2 data"], 1,
    "Data can be interpreted in different ways, and sources can be biased. Peer review and repeated studies help the scientific community reach a consensus."]);

M("bio-t5.10",
  ["What are the products of ATP hydrolysis?",
    ["AMP and water", "ADP and inorganic phosphate", "Glucose and oxygen", "ADP and water"], 1,
    "ATP + H2O → ADP + Pi, releasing energy. ATP synthase reverses this in a condensation reaction, using energy from respiration or light."],
  ["What does an action spectrum of photosynthesis show?",
    ["The wavelengths each pigment absorbs", "The rate of photosynthesis at different wavelengths of light", "The colour of the leaf", "The amount of chlorophyll"], 1,
    "An absorption spectrum shows how much light each pigment absorbs; the action spectrum shows how much photosynthesis each wavelength drives. They match closely."]);

M("bio-t5.11",
  ["Why are climate models uncertain?",
    ["They use no data", "Future emissions and some feedbacks, such as cloud cover, are hard to predict", "They are made by one person", "They only use temperature data"], 1,
    "Models depend on assumptions about human behaviour and on processes we do not fully understand. Running several models gives a range of possible outcomes."],
  ["Which is an example of a solution to reduce climate change?",
    ["Burning more coal", "Using renewable energy sources such as wind and solar", "Cutting down more forests", "Increasing cattle farming"], 1,
    "Renewable energy releases little CO2 when generating electricity. Other approaches include reforestation and carbon capture."]);

/* ---------- Topic 6: microbiology, immunity and forensics ---------- */
M("bio-t6.0",
  ["A culture has 100 bacteria. They divide every 20 minutes. How many are there after 2 hours with no limits to growth?",
    ["600", "6400", "1200", "3200"], 1,
    "2 hours is 6 divisions, so the number doubles 6 times: 100 × 2⁶ = 100 × 64 = 6400."],
  ["In which phase of bacterial growth does the population increase fastest?",
    ["Lag phase", "Log (exponential) phase", "Stationary phase", "Death phase"], 1,
    "In the log phase nutrients are plentiful and the bacteria divide at their maximum rate, doubling each generation."],
  ["Why is there a lag phase when bacteria are put into a new culture medium?",
    ["The bacteria are dead", "They are making enzymes and adjusting to the new conditions before dividing", "There are no nutrients", "Toxins have built up"], 1,
    "The bacteria must take up water, make the enzymes needed for the new nutrients and grow before they divide rapidly."],
  ["Why is aseptic technique used when culturing bacteria?",
    ["To make the bacteria grow faster", "To prevent contamination of the culture and of the person", "To kill all bacteria", "To keep the plates warm"], 1,
    "Flaming loops and the necks of bottles, working near a flame and keeping lids on stop unwanted microorganisms getting in and the culture getting out."]);

M("bio-t6.1",
  ["What is the role of DNA polymerase in PCR?",
    ["To separate DNA strands", "To build new DNA strands from the primers, using free nucleotides", "To cut DNA", "To stain DNA"], 1,
    "A heat-stable polymerase (from Thermus aquaticus) extends the primers at about 72 °C, copying each strand."],
  ["Why are primers needed in PCR?",
    ["To break hydrogen bonds", "To bind to the start of the target sequence, so DNA polymerase can attach", "To provide energy", "To make RNA"], 1,
    "Primers are short single strands complementary to each end of the target. They mark where copying starts, so only the chosen section is amplified."]);

M("bio-t6.2",
  ["How does body temperature help estimate time of death?",
    ["It stays the same after death", "It falls at a fairly predictable rate after death until it reaches the surroundings' temperature", "It rises after death", "It cannot be measured"], 1,
    "A body cools by about 1.5 °C per hour at first. Clothing, body mass and the surroundings affect the rate, so it is an estimate."],
  ["How can insects on a body be used to estimate time of death?",
    ["By the colour of the insects", "By the species present and the stage of their life cycle", "By counting all the insects", "By the insects' DNA"], 1,
    "Flies arrive within hours and lay eggs; knowing how fast larvae develop at a given temperature lets the time since death be estimated. Different species arrive in succession."]);

M("bio-t6.3",
  ["How does HIV damage the immune system?",
    ["It destroys red blood cells", "It infects and destroys T helper cells", "It kills B cells directly", "It destroys antibodies"], 1,
    "HIV binds to CD4 receptors on T helper cells and replicates inside them. As their numbers fall, the immune response fails, leading to AIDS."],
  ["What enzyme does HIV use to make DNA from its RNA genome?",
    ["DNA polymerase", "Reverse transcriptase", "RNA polymerase", "Ligase"], 1,
    "Reverse transcriptase copies the viral RNA into DNA, which is then inserted into the host cell's DNA by integrase."],
  ["How does Mycobacterium tuberculosis avoid being destroyed by phagocytes?",
    ["It is too large to be engulfed", "It survives inside macrophages after being engulfed, by preventing lysosomes fusing with the vacuole", "It produces antibodies", "It has no cell wall"], 1,
    "Its thick, waxy cell wall and its ability to stop lysosomal digestion let it survive inside the cells meant to kill it, sometimes inside tubercles for years."],
  ["How does a virus differ from a bacterium?",
    ["A virus has a cell wall of peptidoglycan", "A virus has no cell structure and can only replicate inside a host cell", "A virus has ribosomes", "A virus is larger"], 1,
    "Viruses are nucleic acid in a protein coat, sometimes with an envelope. They have no ribosomes or metabolism of their own, which is why antibiotics do not work on them."]);

M("bio-t6.4",
  ["How does inflammation help defend the body?",
    ["It destroys all antibodies", "Histamine causes vasodilation and leaky capillaries, bringing more phagocytes and fluid to the infected area", "It cools the tissue", "It stops blood flow"], 1,
    "Mast cells release histamine. More blood flow and more permeable capillaries let white blood cells and plasma proteins reach the site of infection."],
  ["How does a phagocyte destroy a bacterium?",
    ["By producing antibodies", "By engulfing it in a vacuole, which fuses with lysosomes that release digestive enzymes", "By making it burst with toxins", "By blocking its DNA"], 1,
    "The bacterium is engulfed into a phagosome; lysosomes fuse with it and their enzymes hydrolyse the bacterium."]);

M("bio-t6.5",
  ["What is the role of T helper cells?",
    ["They secrete antibodies", "They release cytokines that activate B cells and T killer cells", "They engulf pathogens", "They destroy infected cells directly"], 1,
    "T helper cells bind to antigens presented by other cells and then stimulate the right B cells to divide into plasma cells, and activate T killer cells."],
  ["What is an antigen-presenting cell?",
    ["A cell that makes antibodies", "A cell that displays parts of a pathogen's antigens on its surface membrane", "A red blood cell", "A memory cell"], 1,
    "Macrophages engulf pathogens and display their antigens. This lets T helper cells with the matching receptors bind and become activated."],
  ["Why is the secondary immune response faster than the primary response?",
    ["The pathogen is weaker", "Memory cells recognise the antigen and quickly divide into plasma cells", "Antibodies from the first infection are still at high levels", "The body temperature is higher"], 1,
    "Memory B and T cells from the first exposure respond quickly, producing more antibodies sooner, so the pathogen is usually destroyed before symptoms appear."],
  ["What do T killer cells do?",
    ["Secrete antibodies", "Destroy body cells that are infected with a virus", "Engulf bacteria", "Release histamine"], 1,
    "T killer cells recognise antigens on infected cells and release perforins, which make holes in the cell membrane and kill the cell."]);

M("bio-t6.6",
  ["What type of immunity does a vaccine give?",
    ["Natural passive", "Artificial active", "Natural active", "Artificial passive"], 1,
    "A vaccine contains antigens that stimulate your own immune system to make antibodies and memory cells. It is artificial because it is given deliberately."],
  ["How does a baby gain natural passive immunity?",
    ["By being vaccinated", "By receiving antibodies across the placenta and in breast milk", "By catching a disease", "By making its own antibodies"], 1,
    "The antibodies are made by the mother, so no memory cells form and protection lasts only weeks to months."],
  ["Why does herd immunity protect unvaccinated people?",
    ["They make antibodies from vaccinated people", "If enough people are immune, the pathogen cannot spread easily, so the unvaccinated are less likely to meet it", "Vaccines spread through the air", "Unvaccinated people have stronger immunity"], 1,
    "With most people immune, chains of transmission are broken. This protects those who cannot be vaccinated, such as newborn babies."]);

M("bio-t6.7",
  ["How do bacteriostatic antibiotics differ from bactericidal antibiotics?",
    ["Bacteriostatic antibiotics kill bacteria", "Bacteriostatic antibiotics stop bacteria growing and dividing; bactericidal ones kill them", "They work on viruses", "There is no difference"], 1,
    "Bacteriostatic drugs, such as those blocking protein synthesis, hold the population in check so the immune system can clear it. Bactericidal ones, such as penicillin, kill the cells."],
  ["How does antibiotic resistance spread through a bacterial population?",
    ["Bacteria learn to resist", "Bacteria with a resistance mutation survive and reproduce, passing the allele on, and can transfer plasmids to other bacteria", "Antibiotics cause the mutation directly", "Resistance is caught from humans"], 1,
    "The antibiotic is the selection pressure. Mutation is random; the antibiotic kills the non-resistant bacteria, so resistant ones become more common."],
  ["Why should a full course of antibiotics be completed?",
    ["To kill the virus", "To kill all the bacteria, including the more resistant ones, so they do not survive and multiply", "Because antibiotics expire", "To build up antibodies"], 1,
    "Stopping early may leave the slightly more resistant bacteria alive. This advice and reducing unnecessary prescriptions both help slow resistance."],
  ["How does penicillin kill bacteria?",
    ["It blocks DNA replication", "It prevents the formation of cross-links in the peptidoglycan cell wall, so the cell bursts by osmosis", "It destroys ribosomes", "It dissolves the cell membrane"], 1,
    "Growing bacteria with weakened walls cannot resist the water that enters by osmosis. Human cells have no cell wall, so they are unaffected."]);

M("bio-t6.8",
  ["How does HIV evade the immune system?",
    ["It has very stable antigens", "It mutates rapidly, changing its antigens, and destroys T helper cells", "It lives only outside cells", "It is coated in antibodies"], 1,
    "Rapid mutation means antibodies and memory cells made against earlier forms no longer recognise it, and killing T helper cells weakens the response."],
  ["What is antigenic variation?",
    ["Pathogens producing antibodies", "Pathogens changing the antigens on their surface, so existing memory cells do not recognise them", "Body cells changing their antigens", "A type of vaccination"], 1,
    "This is how influenza and some parasites keep reinfecting people. It is part of the evolutionary race between pathogens and host immune systems."]);

M("bio-t6.9",
  ["How do decomposers break down dead organisms?",
    ["By photosynthesis", "By secreting enzymes onto the material and absorbing the soluble products (saprotrophic nutrition)", "By engulfing them whole", "By producing oxygen"], 1,
    "Bacteria and fungi release enzymes that digest proteins, carbohydrates and lipids outside their cells, then absorb the products and respire them, releasing CO2."],
  ["Why does decomposition happen more slowly in cold, waterlogged soil?",
    ["There are more decomposers", "Low temperatures slow enzymes, and waterlogging means little oxygen for aerobic respiration", "There is too much light", "Plants grow faster"], 1,
    "This is why peat forms in cold, wet bogs. Carbon stays locked in the dead material instead of returning to the air."],
  ["Which process removes carbon dioxide from the atmosphere in the carbon cycle?",
    ["Respiration", "Photosynthesis", "Combustion", "Decomposition"], 1,
    "Producers fix CO2 into organic compounds by photosynthesis. Respiration, combustion and decomposition all return it to the atmosphere."]);

/* ---------- Topic 7: respiration, muscles and the internal environment ---------- */
M("bio-t7.0",
  ["Where does the Krebs cycle take place?",
    ["In the cytoplasm", "In the mitochondrial matrix", "On the inner mitochondrial membrane", "In the stroma"], 1,
    "Glycolysis is in the cytoplasm; the link reaction and Krebs cycle are in the matrix; oxidative phosphorylation is on the inner membrane (cristae)."],
  ["What is produced in the link reaction from each pyruvate?",
    ["Glucose and oxygen", "Acetyl coenzyme A, carbon dioxide and reduced NAD", "Lactate", "Two ATP"], 1,
    "Pyruvate is decarboxylated and oxidised: CO2 is removed, NAD is reduced, and the acetyl group joins coenzyme A to enter the Krebs cycle."]);

M("bio-t7.1",
  ["Why is the inner mitochondrial membrane folded into cristae?",
    ["To store glucose", "To give a large surface area for electron carriers and ATP synthase", "To make the mitochondrion smaller", "To hold DNA"], 1,
    "More membrane means more electron transport chains and ATP synthase molecules, so more ATP can be made by oxidative phosphorylation."],
  ["What happens to protons in chemiosmosis in mitochondria?",
    ["They are pumped into the matrix", "They are pumped into the intermembrane space and flow back through ATP synthase", "They combine with glucose", "They are released as gas"], 1,
    "Energy from electrons pumps protons out of the matrix. Their diffusion back through ATP synthase drives the phosphorylation of ADP."]);

M("bio-t7.2",
  ["How is lactate removed after exercise?",
    ["It is breathed out", "It is taken to the liver and converted back to pyruvate and glucose", "It is stored in muscle", "It is excreted unchanged"], 1,
    "The oxygen used for this, after exercise, is part of the oxygen debt. Lactate is oxidised to pyruvate, which can be respired or made into glucose."],
  ["What is the respiratory quotient (RQ) when glucose is respired aerobically?",
    ["0.7", "1.0", "0.9", "1.3"], 1,
    "C6H12O6 + 6O2 → 6CO2 + 6H2O. RQ = CO2 given out ÷ O2 taken in = 6 ÷ 6 = 1.0. Lipids give about 0.7."],
  ["In a respirometer, why is soda lime used?",
    ["To provide oxygen", "To absorb carbon dioxide, so the volume change shows oxygen uptake", "To kill the organisms", "To provide food"], 1,
    "Organisms take in O2 and give out CO2. With the CO2 absorbed, the fall in gas volume equals the oxygen used, shown by the movement of the coloured liquid."]);

M("bio-t7.3",
  ["What happens to the sarcomere when a muscle contracts?",
    ["The A band shortens", "The I band and H zone shorten, while the A band stays the same", "The actin filaments shorten", "The Z lines move apart"], 1,
    "Actin slides between the myosin filaments, pulling the Z lines closer. Neither filament changes length, so the A band (length of myosin) is constant."],
  ["What is the role of ATP in muscle contraction?",
    ["It binds to calcium ions", "Its hydrolysis provides energy for the myosin head to detach from actin and re-cock", "It forms actin", "It blocks tropomyosin"], 1,
    "ATP binding releases the myosin head from actin; hydrolysis provides energy to return the head to its original position, ready for the next power stroke."],
  ["What is the role of tropomyosin in resting muscle?",
    ["It releases calcium", "It covers the myosin-binding sites on actin", "It hydrolyses ATP", "It forms the Z line"], 1,
    "In resting muscle, tropomyosin blocks the binding sites. Calcium binds to troponin, which moves the tropomyosin aside so myosin heads can attach."],
  ["How do slow-twitch muscle fibres differ from fast-twitch fibres?",
    ["They have fewer mitochondria", "They have many mitochondria and much myoglobin, and are adapted for long periods of aerobic respiration", "They contract faster", "They rely on anaerobic respiration"], 1,
    "Slow-twitch fibres suit endurance activities. Fast-twitch fibres contract quickly and powerfully but tire fast, relying more on anaerobic respiration."]);

M("bio-t7.4",
  ["Where is the heart's pacemaker?",
    ["Atrioventricular node", "Sinoatrial node", "Bundle of His", "Purkyne fibres"], 1,
    "The sinoatrial node in the right atrium sets the rhythm by sending out waves of excitation. It is myogenic: the heart beats without nerve impulses."],
  ["How does the sympathetic nervous system change heart rate?",
    ["It decreases it", "It increases the rate at which the SAN fires, increasing heart rate", "It stops the SAN", "It has no effect"], 1,
    "The cardiovascular control centre in the medulla sends impulses along sympathetic nerves to speed the heart, or the vagus nerve (parasympathetic) to slow it."],
  ["An ECG shows a heart beat every 0.75 s. What is the heart rate?",
    ["75 beats per minute", "80 beats per minute", "133 beats per minute", "45 beats per minute"], 1,
    "Heart rate = 60 ÷ time for one beat = 60 ÷ 0.75 = 80 beats per minute."],
  ["What does the QRS complex on an ECG show?",
    ["Atrial depolarisation", "Ventricular depolarisation", "Ventricular repolarisation", "The heart at rest"], 1,
    "The P wave is atrial depolarisation, the QRS complex is ventricular depolarisation, and the T wave is ventricular repolarisation."]);

M("bio-t7.5",
  ["A person's tidal volume is 0.45 dm³ and breathing rate is 16 breaths per minute. What is the minute ventilation?",
    ["7.2 dm³ min⁻¹", "16.45 dm³ min⁻¹", "35.6 dm³ min⁻¹", "0.028 dm³ min⁻¹"], 0,
    "Minute ventilation = tidal volume × breathing rate = 0.45 × 16 = 7.2 dm³ min⁻¹."],
  ["What is vital capacity?",
    ["The volume breathed in at rest", "The maximum volume that can be breathed out after the deepest possible breath in", "The air left in the lungs after breathing out", "The volume of air breathed per minute"], 1,
    "Vital capacity measures the largest volume change of the lungs. The air that always remains is the residual volume."],
  ["When using a spirometer, why does the trace slope down over time?",
    ["The person is breathing faster", "Oxygen is being used up while the carbon dioxide breathed out is absorbed by soda lime", "The spirometer is leaking", "The person is holding their breath"], 1,
    "The fall in volume over a minute equals the oxygen consumed, which lets the rate of oxygen consumption be calculated."]);

M("bio-t7.6",
  ["What is negative feedback?",
    ["A change that is made bigger", "A change from the norm that triggers responses to bring it back to the norm", "A response that stops all change", "A random change"], 1,
    "In thermoregulation, a rise in temperature triggers sweating and vasodilation, bringing the temperature down. Positive feedback amplifies a change."],
  ["Which part of the brain detects changes in blood temperature?",
    ["Cerebellum", "Hypothalamus", "Medulla", "Cerebrum"], 1,
    "The hypothalamus contains thermoreceptors that monitor blood temperature and coordinates responses through the autonomic nervous system."],
  ["Which response helps raise body temperature when it is cold?",
    ["Vasodilation", "Shivering", "Sweating", "Hair erector muscles relaxing"], 1,
    "Shivering is rapid muscle contraction that releases heat from respiration. Vasoconstriction and hair erection also help keep heat in."]);

M("bio-t7.7",
  ["Where in the nephron is most glucose reabsorbed?",
    ["Loop of Henle", "Proximal convoluted tubule", "Collecting duct", "Glomerulus"], 1,
    "All glucose is normally reabsorbed in the proximal tubule, by co-transport with sodium ions. Its cells have microvilli and many mitochondria."],
  ["What is the role of ADH?",
    ["It increases urine volume", "It makes the collecting duct walls more permeable to water, so more water is reabsorbed", "It reabsorbs glucose", "It filters blood"], 1,
    "ADH causes aquaporins to be inserted into the membranes of collecting duct cells. Less, more concentrated urine is made."],
  ["What is the function of the loop of Henle?",
    ["To filter blood", "To create a high solute concentration in the medulla, so water can be reabsorbed from the collecting duct", "To reabsorb glucose", "To secrete hormones"], 1,
    "The ascending limb pumps out sodium and chloride ions, lowering the water potential of the medulla. Water then leaves the collecting duct by osmosis."],
  ["Which substance is not usually found in the glomerular filtrate?",
    ["Glucose", "Urea", "Plasma proteins", "Water"], 2,
    "Proteins are too large to pass through the basement membrane during ultrafiltration, so they stay in the blood. Small molecules pass into the filtrate."]);

M("bio-t7.8",
  ["How does adrenaline act on a target cell?",
    ["It enters the nucleus", "It binds to a receptor on the cell surface and activates a second messenger, cAMP, inside the cell", "It changes DNA", "It acts as an enzyme"], 1,
    "Adrenaline is water-soluble and cannot cross the membrane. Binding activates adenylyl cyclase, which makes cAMP, triggering a cascade of enzyme reactions."],
  ["Which change does adrenaline cause?",
    ["Slower heart rate", "Glycogen broken down to glucose in the liver", "Narrower airways", "More blood to the digestive system"], 1,
    "Adrenaline raises blood glucose, heart rate and breathing rate, widens the airways and diverts blood to muscles, preparing the body for action."]);

M("bio-t7.9",
  ["In core practical 15, why is the yeast suspension kept at a constant temperature?",
    ["To kill the yeast", "Temperature affects the rate of respiration, so it is a control variable", "To make the dye work", "To provide oxygen"], 1,
    "Only the variable being investigated, such as the type of sugar, should change. A water bath keeps the temperature the same in every tube."],
  ["Why does methylene blue lose its colour faster when yeast respires faster?",
    ["Oxygen makes it colourless", "It accepts hydrogen from dehydrogenase reactions in respiration and becomes reduced", "It is broken down by yeast", "It reacts with CO2"], 1,
    "Methylene blue is a redox indicator, blue when oxidised and colourless when reduced. The faster dehydrogenation happens, the faster it is reduced."],
  ["Why is the yeast and methylene blue mixture not shaken during the experiment?",
    ["Shaking adds oxygen, which would re-oxidise the methylene blue and turn it blue again", "It would kill the yeast", "It would change the temperature", "It would dilute the yeast"], 0,
    "Oxygen from the air oxidises reduced methylene blue back to blue. Shaking would make the decolourisation time inaccurate."]);

/* ---------- Topic 8: coordination, response and gene technology ---------- */
M("bio-t8.0",
  ["What is the resting potential of a neurone?",
    ["About +40 mV", "About −70 mV", "0 mV", "About −20 mV"], 1,
    "The inside is negative relative to the outside, mainly because of the sodium–potassium pump and the leak of potassium ions out of the cell."],
  ["What causes repolarisation during an action potential?",
    ["Sodium ions diffusing in", "Voltage-gated potassium channels opening, so potassium ions diffuse out", "Calcium ions entering", "The sodium–potassium pump stopping"], 1,
    "At about +40 mV the sodium channels close and the potassium channels open. Potassium leaving makes the inside negative again."],
  ["Why does an impulse travel faster along a myelinated axon?",
    ["The axon is thinner", "Depolarisation occurs only at the nodes of Ranvier, so the impulse jumps between them (saltatory conduction)", "Myelin conducts electricity", "There are more sodium channels everywhere"], 1,
    "Myelin insulates the axon, so ion movement happens only at the gaps. Jumping from node to node is much faster than depolarising every part of the membrane."],
  ["What is the refractory period?",
    ["When the neurone is at rest", "A short time after an action potential when another cannot be produced", "When sodium channels are open", "When the impulse reaches the synapse"], 1,
    "Sodium channels cannot reopen straight away. This makes impulses one-way and separate, and limits how often a neurone can fire."]);

M("bio-t8.1",
  ["How is acetylcholine removed from the synaptic cleft?",
    ["It diffuses back into the presynaptic neurone unchanged", "It is hydrolysed by acetylcholinesterase", "It is absorbed by the blood", "It is converted into calcium"], 1,
    "The enzyme breaks it into choline and ethanoic acid, which are taken back into the presynaptic knob and recycled. This stops continuous stimulation."],
  ["Why do synapses make transmission one-way?",
    ["Neurotransmitter is released only from the presynaptic side, and receptors are only on the postsynaptic side", "Impulses can only travel towards the brain", "The synaptic cleft is too wide", "Calcium is only on one side"], 0,
    "Vesicles are in the presynaptic knob and receptors on the postsynaptic membrane, so the signal can only cross one way."],
  ["How does MDMA (ecstasy) affect synapses?",
    ["It blocks serotonin receptors", "It inhibits the reuptake of serotonin and increases its release, so more serotonin stays in the cleft", "It destroys serotonin", "It stops action potentials"], 1,
    "More serotonin in the cleft keeps stimulating the postsynaptic neurone, causing the mood effects. Over time serotonin stores may be depleted."],
  ["What is summation at a synapse?",
    ["The breakdown of neurotransmitter", "The combined effect of several small depolarisations, from one or several neurones, reaching the threshold", "The release of calcium", "The refractory period"], 1,
    "Temporal summation uses repeated impulses from one neurone; spatial summation uses impulses from several neurones arriving together."]);

M("bio-t8.2",
  ["Why do rod cells give better vision in dim light than cone cells?",
    ["They contain three pigments", "Several rods connect to one neurone, so their small depolarisations can add up to reach the threshold", "They are in the fovea", "They detect colour"], 1,
    "Many rods converge on one bipolar cell, so even weak light can trigger an impulse. This sensitivity comes at the cost of detail."],
  ["What happens to the pupil in bright light?",
    ["It dilates", "It constricts, as the circular muscles of the iris contract", "It stays the same", "The radial muscles contract"], 1,
    "The pupil reflex protects the retina. The parasympathetic nervous system makes the circular muscles contract, making the pupil smaller."]);

M("bio-t8.3",
  ["How does auxin cause a shoot to bend towards light?",
    ["It moves to the lit side and stops growth", "It moves to the shaded side, where it causes cells to elongate more", "It is destroyed in the shade", "It makes cells divide on the lit side"], 1,
    "Auxin moves away from the light, so cells on the shaded side elongate faster, bending the shoot towards the light."],
  ["What converts Pfr back into Pr?",
    ["Red light", "Far-red light or darkness", "Blue light", "Heat"], 1,
    "Red light (660 nm) converts Pr to Pfr. Far-red light (730 nm) converts it back quickly, and in darkness Pfr slowly turns back into Pr."]);

M("bio-t8.4",
  ["Which part of the brain controls heart rate and breathing?",
    ["Cerebrum", "Medulla oblongata", "Cerebellum", "Hypothalamus"], 1,
    "The medulla contains centres that control automatic functions such as heart rate and breathing rate."],
  ["Which imaging technique shows brain activity by detecting changes in blood oxygen?",
    ["CT scan", "fMRI", "X-ray", "Ultrasound"], 1,
    "Active brain areas use more oxygen, and fMRI detects the change in oxygenated blood. CT and standard MRI show structure, not activity."]);

M("bio-t8.5",
  ["In the habituation practical, a snail is touched repeatedly. What happens to the time it stays withdrawn?",
    ["It increases each time", "It decreases as it learns the stimulus is harmless", "It stays the same", "It stops withdrawing at once"], 1,
    "Habituation is a reduced response to a repeated, harmless stimulus. It saves energy for responding to real threats."],
  ["Why should each snail be left to settle for a few minutes before the experiment?",
    ["To feed", "So it is fully emerged and responding normally before the first stimulus", "To warm up", "To mate"], 1,
    "Handling disturbs the snail. Letting it settle makes the starting conditions the same for each snail."]);

M("bio-t8.6",
  ["Why can steroid hormones pass directly into a cell?",
    ["They are large proteins", "They are lipid-soluble, so they diffuse through the phospholipid bilayer", "They use channel proteins", "They are pumped in"], 1,
    "Inside, they bind to a receptor, and the hormone–receptor complex acts as a transcription factor in the nucleus."],
  ["What is a transcription factor?",
    ["An enzyme that makes mRNA", "A protein that binds to DNA and switches transcription of a gene on or off", "A type of mutation", "A ribosome"], 1,
    "Transcription factors bind to promoter regions and help or block RNA polymerase. Oestrogen works by activating a transcription factor."],
  ["How do peptide hormones such as insulin affect target cells?",
    ["They enter the nucleus", "They bind to receptors on the cell surface membrane, triggering responses inside the cell", "They pass through the bilayer", "They change DNA directly"], 1,
    "Peptide hormones are water-soluble and cannot cross the membrane. The binding triggers second messengers or other changes inside."],
  ["What is an epigenetic change?",
    ["A change in the DNA base sequence", "A change in gene expression without a change in the base sequence", "A new mutation", "A change in chromosome number"], 1,
    "Methylation of DNA and modification of histones switch genes on or off. These changes can be caused by the environment."]);

M("bio-t8.7",
  ["What causes the symptoms of Parkinson's disease?",
    ["Too much serotonin", "Loss of neurones that release dopamine", "Too much acetylcholine", "Damage to the cerebellum only"], 1,
    "Less dopamine reaches the parts of the brain that control movement, causing tremors and slow movement. L-dopa is a precursor of dopamine that crosses into the brain."],
  ["How does L-dopa help people with Parkinson's disease?",
    ["It blocks dopamine receptors", "It is converted to dopamine in the brain, raising dopamine levels", "It destroys neurones", "It reduces serotonin"], 1,
    "Dopamine itself cannot cross the blood–brain barrier, but L-dopa can. Dopamine agonists, which mimic dopamine, are another treatment."]);

M("bio-t8.8",
  ["What is the role of DNA ligase in making recombinant DNA?",
    ["To cut DNA", "To join the gene into the plasmid by forming phosphodiester bonds", "To copy DNA", "To make mRNA"], 1,
    "The sticky ends of the gene and plasmid pair up; ligase then seals the sugar-phosphate backbones."],
  ["Why are marker genes, such as antibiotic resistance genes, put into plasmids?",
    ["To kill the bacteria", "To identify which bacteria have taken up the plasmid", "To make the gene work", "To increase growth"], 1,
    "Only bacteria with the plasmid survive on agar containing the antibiotic, so the transformed bacteria can be selected."],
  ["What is a concern about genetically modified crops?",
    ["They always taste better", "Genes could transfer to wild relatives, for example creating herbicide-resistant weeds", "They grow too slowly", "They cannot be eaten"], 1,
    "Other concerns include effects on non-target insects and farmers relying on seed companies. Benefits include higher yields and pest resistance."],
  ["Why is a virus sometimes used as a vector in gene therapy?",
    ["Viruses are large", "Viruses naturally insert their genetic material into host cells", "Viruses make antibodies", "Viruses have no DNA"], 1,
    "Modified, harmless viruses can deliver a working allele into a patient's cells. Liposomes are another way to deliver genes."]);

M("bio-t8.9",
  ["What is the correct order of a reflex arc?",
    ["Receptor, motor neurone, relay neurone, sensory neurone, effector", "Receptor, sensory neurone, relay neurone, motor neurone, effector", "Effector, motor neurone, relay neurone, sensory neurone, receptor", "Receptor, relay neurone, effector"], 1,
    "The impulse goes from the receptor along the sensory neurone to a relay neurone in the spinal cord, then along the motor neurone to the effector."],
  ["Which part of the nervous system controls involuntary actions such as heart rate?",
    ["Somatic nervous system", "Autonomic nervous system", "Cerebrum", "Sensory neurones"], 1,
    "The autonomic system works without conscious thought. It has sympathetic (speeding up) and parasympathetic (slowing down) divisions."]);

M("bio-t8.10",
  ["In core practical 18, why are the cereal grains cut in half before being placed on starch agar?",
    ["To kill the embryo", "To expose the aleurone layer so amylase can diffuse into the agar", "To make them grow", "To remove the starch"], 1,
    "Gibberellin from the embryo triggers the aleurone layer to make amylase. Cut grains let the enzyme reach the agar, where it digests starch."],
  ["How is the amylase activity in core practical 18 shown?",
    ["The agar turns blue-black around the grain", "After flooding with iodine, a clear zone forms where starch has been digested", "The agar turns red", "Bubbles form"], 1,
    "Iodine stains starch blue-black, so the clear area around each grain shows where amylase has broken it down. A wider zone means more amylase."],
  ["Why are grains with the embryo removed used in core practical 18?",
    ["To show that gibberellin, normally from the embryo, is needed to switch on amylase production", "To increase amylase", "To show the effect of temperature", "To provide more starch"], 0,
    "Without the embryo there is no gibberellin, so no amylase is made unless gibberellin is added. This shows the cause of the amylase production."]);

M("bio-t8.11",
  ["What is bioinformatics?",
    ["The study of animal behaviour", "Using computers to store and analyse large amounts of biological data, such as DNA sequences", "The study of fossils", "Growing bacteria"], 1,
    "Databases of genome sequences let scientists compare genes between species and predict protein structures."],
  ["What can a DNA microarray be used for?",
    ["Cutting DNA", "Finding which genes are being expressed in a cell, or which alleles a person has", "Copying DNA", "Making proteins"], 1,
    "Labelled cDNA or DNA binds to complementary probes on the chip. The pattern of fluorescent spots shows which sequences are present."]);

M("bio-t8.12",
  ["In the Unit 5 exam, which skill do questions on the scientific article usually test?",
    ["Memorising the article word for word", "Applying biology from the specification to unfamiliar contexts in the article, and interpreting its data", "Writing an essay on any topic", "Repeating the experiments in the article"], 1,
    "The article is released in advance. Questions ask you to explain the biology behind it and analyse its figures and claims."],
  ["When reading the pre-released article, what is the best way to handle an unfamiliar term?",
    ["Ignore it", "Look it up and link it to the specification content it relates to", "Learn the article by heart", "Skip that section"], 1,
    "Understanding each term and how it connects to what you have learned lets you answer questions that apply that biology."],
  ["A figure in the article shows a correlation between two variables. What should you say about it?",
    ["That one causes the other", "Describe the trend with data, and note that correlation does not prove causation", "Nothing", "That the data are wrong"], 1,
    "Quote values to describe the pattern, then consider other explanations, sample size and whether a mechanism is known."],
  ["How should a claim in the article be evaluated?",
    ["Accept it if it is in print", "Consider the evidence: sample size, controls, repeatability and whether the source is peer-reviewed", "Reject it if you disagree", "Check its word count"], 1,
    "Good evaluation looks at the quality of the evidence and the reliability of the source, not just the conclusion."]);

/* ---------- Unit 6 practical skills ---------- */
M("bio-p2.0",
  ["Which core practical uses serial dilutions and agar plates to count bacteria?",
    ["Investigating the rate of growth of a population of microorganisms", "Measuring the rate of photosynthesis", "Investigating habituation", "Measuring tidal volume"], 0,
    "Diluting the culture gives plates with a countable number of colonies. Multiplying back by the dilution factor gives the number of bacteria in the original sample."],
  ["Which core practical uses a spirometer?",
    ["Investigating the effect of exercise on tidal volume and breathing rate", "Measuring rate of photosynthesis", "Investigating DNA profiling", "Counting bacteria"], 0,
    "A spirometer traces breathing, so tidal volume, breathing rate and oxygen consumption can be measured at rest and after exercise."]);

M("bio-p2.1",
  ["What is a null hypothesis?",
    ["A prediction that there will be a difference", "A statement that there is no difference or no correlation between the groups or variables", "The conclusion of an experiment", "A method"], 1,
    "Statistical tests find the probability that the results happened by chance if the null hypothesis were true. Below 0.05, it is rejected."],
  ["Why is a pilot study carried out before an investigation?",
    ["To get the final results", "To check the method works and to choose suitable ranges and intervals of the independent variable", "To avoid writing a risk assessment", "To publish the results"], 1,
    "A small trial run shows whether the method gives measurable results and lets problems be fixed before the full investigation."]);

M("bio-p2.2",
  ["Which statistical test is used to see whether there is a correlation between two variables in data that may not be normally distributed?",
    ["Student's t-test", "Spearman's rank correlation coefficient", "Chi-squared test", "Standard deviation"], 1,
    "Spearman's rank tests for a correlation using ranked data. The t-test compares two means, and chi-squared compares observed and expected frequencies."],
  ["A chi-squared value is larger than the critical value at p = 0.05. What should be concluded?",
    ["Accept the null hypothesis", "Reject the null hypothesis: the difference between observed and expected results is significant", "The data are wrong", "The test cannot be used"], 1,
    "A value bigger than the critical value means the probability of the difference being due to chance is less than 5%."]);

M("bio-p2.3",
  ["Error bars showing standard deviation do not overlap between two groups. What does this suggest?",
    ["There is no difference", "The difference between the means is likely to be significant", "The data are inaccurate", "The sample is too large"], 1,
    "Non-overlapping error bars suggest a real difference, but a statistical test such as the t-test is needed to confirm it."],
  ["Which suggestion would most improve the reliability of a field investigation?",
    ["Taking fewer samples", "Taking more samples at random and on several occasions", "Changing the method each time", "Only sampling where the species is common"], 1,
    "More random samples reduce the effect of unusual results and of chance. Repeating on different days checks that results are consistent."]);
})();
