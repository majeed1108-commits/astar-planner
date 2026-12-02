/* TEACH: full teaching lessons for Biology Unit 1 (WBI11).
   Generated from the lesson sources by build.py; see js/teach.js for the format.
   AI-written for this app, checked against the Pearson IAL specification and the WBI11
   mark schemes, with every calculation recomputed independently (verify_bio.py) and every fact read against the specification and mark schemes.
   Not copied from Pearson papers and not reviewed by a teacher. */
window.TEACH = Object.assign(window.TEACH || {}, {
 "bio-t1.0": {
  "mins": 15,
  "goal": "explain, in exam language, why water is a dipole, how hydrogen bonds form between molecules, and why that makes water a good solvent and transport medium in the blood.",
  "know": [
   "Atoms share electrons in covalent bonds (GCSE chemistry).",
   "Opposite charges attract."
  ],
  "parts": [
   {
    "h": "Why water is polar",
    "b": [
     {
      "t": "p",
      "x": "A water molecule is one oxygen atom covalently bonded to two hydrogen atoms. The bonds share electrons, but **not equally**. Oxygen is more electronegative: it pulls the shared electrons towards itself."
     },
     {
      "t": "p",
      "x": "So the oxygen end carries a slight negative charge, written **δ−** (delta minus), and each hydrogen a slight positive charge, **δ+**. A molecule with uneven charge like this is **polar**, or a **dipole**. The charges are slight because no electron is fully transferred, unlike in an ionic bond."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 450 202\" role=\"img\" aria-label=\"Two water molecules, each with a slightly negative oxygen and slightly positive hydrogens, joined by a dashed hydrogen bond from a hydrogen of one to the oxygen of the other; a sodium ion surrounded by water molecules with their oxygens facing it\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"c1\" x1=\"70.0\" y1=\"120.0\" x2=\"89.7\" y2=\"94.8\"/><circle class=\"open\" cx=\"89.7\" cy=\"94.8\" r=\"10\"/><text class=\"\" x=\"89.7\" y=\"98.8\" text-anchor=\"middle\" style=\"font-size:12px\">H</text><text class=\"a2\" x=\"100.8\" y=\"84.6\" text-anchor=\"middle\" style=\"font-size:12px\">δ+</text><line class=\"c1\" x1=\"70.0\" y1=\"120.0\" x2=\"89.7\" y2=\"145.2\"/><circle class=\"open\" cx=\"89.7\" cy=\"145.2\" r=\"10\"/><text class=\"\" x=\"89.7\" y=\"149.2\" text-anchor=\"middle\" style=\"font-size:12px\">H</text><text class=\"a2\" x=\"100.8\" y=\"163.4\" text-anchor=\"middle\" style=\"font-size:12px\">δ+</text><circle cx=\"70\" cy=\"120\" r=\"16\" class=\"shade\"/><circle cx=\"70\" cy=\"120\" r=\"16\" class=\"c1\" style=\"fill:none\"/><text class=\"\" x=\"70.0\" y=\"125.0\" text-anchor=\"middle\">O</text><text class=\"a1\" x=\"40.0\" y=\"124.0\" text-anchor=\"middle\" style=\"font-size:12px\">δ−</text><line class=\"c1\" x1=\"200.0\" y1=\"62.0\" x2=\"209.9\" y2=\"31.6\"/><circle class=\"open\" cx=\"209.9\" cy=\"31.6\" r=\"10\"/><text class=\"\" x=\"209.9\" y=\"35.6\" text-anchor=\"middle\" style=\"font-size:12px\">H</text><text class=\"a2\" x=\"215.5\" y=\"18.4\" text-anchor=\"middle\" style=\"font-size:12px\">δ+</text><line class=\"c1\" x1=\"200.0\" y1=\"62.0\" x2=\"227.1\" y2=\"79.0\"/><circle class=\"open\" cx=\"227.1\" cy=\"79.0\" r=\"10\"/><text class=\"\" x=\"227.1\" y=\"83.0\" text-anchor=\"middle\" style=\"font-size:12px\">H</text><text class=\"a2\" x=\"242.4\" y=\"92.5\" text-anchor=\"middle\" style=\"font-size:12px\">δ+</text><circle cx=\"200\" cy=\"62\" r=\"16\" class=\"shade\"/><circle cx=\"200\" cy=\"62\" r=\"16\" class=\"c1\" style=\"fill:none\"/><text class=\"\" x=\"200.0\" y=\"67.0\" text-anchor=\"middle\">O</text><text class=\"a1\" x=\"171.8\" y=\"76.3\" text-anchor=\"middle\" style=\"font-size:12px\">δ−</text><line class=\"asy\" x1=\"98.7\" y1=\"89.8\" x2=\"186.0\" y2=\"66.0\"/><text class=\"m\" x=\"140.0\" y=\"120.0\" text-anchor=\"start\">hydrogen bond</text><circle class=\"shade2\" cx=\"360.0\" cy=\"100.0\" r=\"16\"/><text class=\"\" x=\"360.0\" y=\"105.0\" text-anchor=\"middle\">Na⁺</text><circle cx=\"402.0\" cy=\"100.0\" r=\"9\" class=\"c1\" style=\"fill:none\"/><text class=\"\" x=\"402.0\" y=\"104.0\" text-anchor=\"middle\" style=\"font-size:10px\">O</text><circle cx=\"381.0\" cy=\"136.4\" r=\"9\" class=\"c1\" style=\"fill:none\"/><text class=\"\" x=\"381.0\" y=\"140.4\" text-anchor=\"middle\" style=\"font-size:10px\">O</text><circle cx=\"339.0\" cy=\"136.4\" r=\"9\" class=\"c1\" style=\"fill:none\"/><text class=\"\" x=\"339.0\" y=\"140.4\" text-anchor=\"middle\" style=\"font-size:10px\">O</text><circle cx=\"318.0\" cy=\"100.0\" r=\"9\" class=\"c1\" style=\"fill:none\"/><text class=\"\" x=\"318.0\" y=\"104.0\" text-anchor=\"middle\" style=\"font-size:10px\">O</text><circle cx=\"339.0\" cy=\"63.6\" r=\"9\" class=\"c1\" style=\"fill:none\"/><text class=\"\" x=\"339.0\" y=\"67.6\" text-anchor=\"middle\" style=\"font-size:10px\">O</text><circle cx=\"381.0\" cy=\"63.6\" r=\"9\" class=\"c1\" style=\"fill:none\"/><text class=\"\" x=\"381.0\" y=\"67.6\" text-anchor=\"middle\" style=\"font-size:10px\">O</text><text class=\"m\" x=\"12.0\" y=\"192.0\" text-anchor=\"start\">O–H bonds inside a molecule are covalent</text><text class=\"m\" x=\"360.0\" y=\"172.0\" text-anchor=\"middle\">δ− oxygens face</text><text class=\"m\" x=\"360.0\" y=\"188.0\" text-anchor=\"middle\">a positive ion</text></svg>",
      "cap": "Left: two water molecules held together by a hydrogen bond (dashed). Right: water molecules around a positive ion, oxygen side inwards."
     },
     {
      "t": "key",
      "x": "Hydrogen bonds form **between** water molecules: the δ+ hydrogen of one is attracted to the δ− oxygen of another. Each is weak, but there are huge numbers of them.",
      "h": "Hydrogen bonds"
     },
     {
      "t": "mis",
      "w": "A water molecule contains hydrogen bonds.",
      "r": "The bonds inside a water molecule are covalent. Hydrogen bonds are between molecules.",
      "why": "This slip costs a mark every year. Write 'hydrogen bonds between water molecules'."
     }
    ]
   },
   {
    "h": "Why that makes water a good solvent",
    "b": [
     {
      "t": "p",
      "x": "When an ionic or polar substance goes into water, the water molecules turn to face it. Their δ− oxygens point towards positive ions (such as Na⁺) and their δ+ hydrogens towards negative ions (such as Cl⁻). Each ion becomes surrounded by water molecules, which separates the ions and keeps them spread through the water: it **dissolves**."
     },
     {
      "t": "p",
      "x": "Polar molecules such as glucose and amino acids dissolve the same way, because they have δ+ and δ− regions that form hydrogen bonds with water."
     },
     {
      "t": "p",
      "x": "Why biologists care: once a substance is dissolved, it can **react** (metabolic reactions happen in solution) and it can be **transported**. Blood plasma is mostly water, so it carries glucose, amino acids, ions, urea and hormones around the body dissolved in it."
     },
     {
      "t": "chk",
      "q": "Why does glucose dissolve in blood plasma?",
      "o": [
       "Glucose is polar and forms hydrogen bonds with water molecules",
       "Glucose is ionic and splits into ions",
       "Water molecules have no overall charge",
       "Glucose is a lipid"
      ],
      "c": 0,
      "why": "Glucose has many OH groups, which are polar. Water molecules form hydrogen bonds with them. Glucose is not ionic: it doesn't split into ions."
     }
    ]
   },
   {
    "h": "Answering exam questions on water",
    "b": [
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Explain why water is important as a transport medium in mammals. [3]",
      "s": [
       "Marking point 1: water is a **polar** molecule (a dipole), with δ− oxygen and δ+ hydrogens.",
       "Marking point 2: so ions and polar molecules **dissolve** in it: water molecules surround them and form hydrogen bonds with or attract them.",
       "Marking point 3: dissolved substances such as glucose, amino acids, ions and urea can then be **carried in the blood plasma** to where they are needed or removed."
      ],
      "a": "Polar → dissolves ions and polar molecules → transported in solution in the plasma"
     },
     {
      "t": "p",
      "x": "The pattern 'property → so → biological use' is exactly what 'explain' questions reward. A list of properties without the 'so' scores less."
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Water has a high specific heat capacity. Suggest why this is useful for a mammal, and relate it to the structure of water. [3]",
      "s": [
       "Hydrogen bonds between water molecules must be broken before the molecules can move faster, so a lot of energy is needed to raise the temperature of water.",
       "So blood (mostly water) can absorb or carry a lot of heat with only a small rise in temperature.",
       "This keeps body temperature stable and lets blood carry heat from warm active organs to the skin."
      ],
      "a": "Hydrogen bonds absorb energy → temperature changes little → stable conditions for enzymes, and heat carried by the blood"
     },
     {
      "t": "chk",
      "q": "Which statement about hydrogen bonds in water is correct?",
      "o": [
       "They form between a δ+ hydrogen and a δ− oxygen on different molecules",
       "They hold the two hydrogen atoms to the oxygen",
       "They form between two δ+ hydrogens",
       "They are stronger than covalent bonds"
      ],
      "c": 0,
      "why": "Hydrogen bonds are attractions between opposite slight charges on neighbouring molecules. They are much weaker than covalent bonds."
     }
    ]
   }
  ],
  "sum": [
   "Oxygen pulls the shared electrons, so water is a dipole: δ− oxygen, δ+ hydrogens.",
   "Hydrogen bonds form between water molecules: weak individually, strong in number.",
   "Ions and polar molecules dissolve because water molecules surround them; dissolved substances can react and be transported in the plasma.",
   "In 'explain' answers, link the property to the biological use with 'so'."
  ],
  "exam": "In the real papers: tested in 3 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 3 marks a paper when it comes up, often inside a longer question."
 },
 "bio-t1.1": {
  "mins": 25,
  "goal": "describe the monosaccharides, disaccharides and polysaccharides in the spec, show how glycosidic bonds form and break, and explain how the structures of starch and glycogen suit them for energy storage.",
  "know": [
   "Water is polar, and what 'insoluble' means (previous lesson).",
   "Glucose is used in respiration to release energy (GCSE)."
  ],
  "parts": [
   {
    "h": "Monosaccharides: the building blocks",
    "b": [
     {
      "t": "p",
      "x": "Carbohydrates contain carbon, hydrogen and oxygen. The simplest are **monosaccharides**, single sugar units. The three in your spec all have the formula C₆H₁₂O₆: **glucose**, **fructose** and **galactose**. Same atoms, different arrangements."
     },
     {
      "t": "p",
      "x": "Glucose comes in two forms that differ only in where the OH group on **carbon 1** points. That tiny difference decides what polymers glucose can build."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 440 190\" role=\"img\" aria-label=\"Simplified alpha-glucose and beta-glucose rings: the OH group on carbon 1 points down in alpha-glucose and up in beta-glucose\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"c1\" d=\"M144.0,95.0 L127.0,113.3 L93.0,113.3 L76.0,95.0 L93.0,76.7 L127.0,76.7 Z\"/><circle class=\"open\" cx=\"127.0\" cy=\"76.7\" r=\"9\"/><text class=\"\" x=\"127.0\" y=\"80.7\" text-anchor=\"middle\" style=\"font-size:11px\">O</text><text class=\"m\" x=\"154.0\" y=\"99.0\" text-anchor=\"start\" style=\"font-size:11px\">C1</text><line class=\"c2\" x1=\"144.0\" y1=\"95.0\" x2=\"144.0\" y2=\"125.0\"/><text class=\"a2\" x=\"144.0\" y=\"141.0\" text-anchor=\"middle\">OH</text><line class=\"c1\" x1=\"76.0\" y1=\"95.0\" x2=\"76.0\" y2=\"121.0\"/><text class=\"\" x=\"76.0\" y=\"137.0\" text-anchor=\"middle\">OH</text><text class=\"m\" x=\"68.0\" y=\"99.0\" text-anchor=\"end\" style=\"font-size:11px\">C4</text><text class=\"a1\" x=\"110.0\" y=\"178.0\" text-anchor=\"middle\">α-glucose</text><path class=\"c1\" d=\"M364.0,95.0 L347.0,113.3 L313.0,113.3 L296.0,95.0 L313.0,76.7 L347.0,76.7 Z\"/><circle class=\"open\" cx=\"347.0\" cy=\"76.7\" r=\"9\"/><text class=\"\" x=\"347.0\" y=\"80.7\" text-anchor=\"middle\" style=\"font-size:11px\">O</text><text class=\"m\" x=\"374.0\" y=\"99.0\" text-anchor=\"start\" style=\"font-size:11px\">C1</text><line class=\"c2\" x1=\"364.0\" y1=\"95.0\" x2=\"364.0\" y2=\"65.0\"/><text class=\"a2\" x=\"364.0\" y=\"59.0\" text-anchor=\"middle\">OH</text><line class=\"c1\" x1=\"296.0\" y1=\"95.0\" x2=\"296.0\" y2=\"121.0\"/><text class=\"\" x=\"296.0\" y=\"137.0\" text-anchor=\"middle\">OH</text><text class=\"m\" x=\"288.0\" y=\"99.0\" text-anchor=\"end\" style=\"font-size:11px\">C4</text><text class=\"a1\" x=\"330.0\" y=\"178.0\" text-anchor=\"middle\">β-glucose</text><text class=\"m\" x=\"220.0\" y=\"24.0\" text-anchor=\"middle\">Only the OH on carbon 1 differs: below the ring in α, above it in β</text></svg>",
      "cap": "Simplified rings. α-glucose has the carbon 1 OH below the ring; β-glucose has it above."
     },
     {
      "t": "chk",
      "q": "What is the difference between α-glucose and β-glucose?",
      "o": [
       "The position of the OH group on carbon 1",
       "The number of carbon atoms",
       "α-glucose is a monosaccharide and β-glucose a disaccharide",
       "The position of the oxygen in the ring"
      ],
      "c": 0,
      "why": "Both are C₆H₁₂O₆ with the same ring. Only the carbon 1 OH is flipped."
     }
    ]
   },
   {
    "h": "Joining sugars: condensation and hydrolysis",
    "b": [
     {
      "t": "p",
      "x": "Two monosaccharides join in a **condensation** reaction: an OH from each reacts, a molecule of **water is removed**, and a **glycosidic bond** forms between them (C–O–C). Between carbon 1 of one glucose and carbon 4 of the next it's a **1,4-glycosidic bond**."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 440 182\" role=\"img\" aria-label=\"Two glucose rings joined between carbon 1 and carbon 4 through an oxygen: a 1,4-glycosidic bond formed by condensation (water removed) and broken by hydrolysis (water added)\" xmlns=\"http://www.w3.org/2000/svg\"><path class=\"c1\" d=\"M124.0,80.0 L107.0,98.3 L73.0,98.3 L56.0,80.0 L73.0,61.7 L107.0,61.7 Z\"/><circle class=\"open\" cx=\"107.0\" cy=\"61.7\" r=\"8\"/><text class=\"\" x=\"107.0\" y=\"65.7\" text-anchor=\"middle\" style=\"font-size:10px\">O</text><path class=\"c1\" d=\"M284.0,80.0 L267.0,98.3 L233.0,98.3 L216.0,80.0 L233.0,61.7 L267.0,61.7 Z\"/><circle class=\"open\" cx=\"267.0\" cy=\"61.7\" r=\"8\"/><text class=\"\" x=\"267.0\" y=\"65.7\" text-anchor=\"middle\" style=\"font-size:10px\">O</text><line class=\"c2\" x1=\"124.0\" y1=\"80.0\" x2=\"170.0\" y2=\"102.0\"/><line class=\"c2\" x1=\"170.0\" y1=\"102.0\" x2=\"216.0\" y2=\"80.0\"/><circle class=\"open\" cx=\"170.0\" cy=\"102.0\" r=\"8\"/><text class=\"\" x=\"170.0\" y=\"106.0\" text-anchor=\"middle\" style=\"font-size:10px\">O</text><text class=\"a2\" x=\"170.0\" y=\"130.0\" text-anchor=\"middle\">1,4-glycosidic bond</text><text class=\"m\" x=\"170.0\" y=\"150.0\" text-anchor=\"middle\">condensation: H₂O removed  →</text><text class=\"m\" x=\"170.0\" y=\"168.0\" text-anchor=\"middle\">←  hydrolysis: H₂O added</text><text class=\"m\" x=\"90.0\" y=\"30.0\" text-anchor=\"middle\">glucose</text><text class=\"m\" x=\"250.0\" y=\"30.0\" text-anchor=\"middle\">glucose</text><text class=\"a1\" x=\"370.0\" y=\"84.0\" text-anchor=\"middle\">= maltose</text></svg>",
      "cap": "Condensation joins two glucose molecules into maltose and releases water. Hydrolysis uses water to break the bond."
     },
     {
      "t": "table",
      "head": [
       "Disaccharide",
       "Made from"
      ],
      "rows": [
       [
        "maltose",
        "glucose + glucose"
       ],
       [
        "sucrose",
        "glucose + fructose"
       ],
       [
        "lactose",
        "glucose + galactose"
       ]
      ]
     },
     {
      "t": "p",
      "x": "**Hydrolysis** is the reverse: adding a water molecule breaks the glycosidic bond. Digestion is hydrolysis, catalysed by enzymes."
     },
     {
      "t": "mis",
      "w": "Hydrolysis removes water.",
      "r": "Hydrolysis **uses** water to break a bond ('hydro' = water, 'lysis' = splitting). Condensation **releases** water."
     },
     {
      "t": "chk",
      "q": "A polysaccharide is made from 500 glucose molecules in one unbranched chain. How many water molecules were released when it was made?",
      "v": [
       499
      ],
      "a": "499",
      "why": "Each glycosidic bond releases one water, and a chain of 500 units has 499 bonds between them.",
      "hint": "a whole number"
     }
    ]
   },
   {
    "h": "Polysaccharides: starch and glycogen",
    "b": [
     {
      "t": "p",
      "x": "Thousands of α-glucose units joined by condensation make a **polysaccharide**. Plants store glucose as **starch**, which is a mixture of two polymers. Animals store it as **glycogen**."
     },
     {
      "t": "table",
      "head": [
       "",
       "Amylose (starch)",
       "Amylopectin (starch)",
       "Glycogen (animals)"
      ],
      "rows": [
       [
        "Bonds",
        "α-1,4 only",
        "α-1,4 and α-1,6",
        "α-1,4 and α-1,6"
       ],
       [
        "Shape",
        "unbranched, coils into a helix",
        "branched",
        "very highly branched"
       ],
       [
        "Why useful",
        "compact",
        "branches give ends for enzymes",
        "many ends: glucose released fast"
       ]
      ]
     },
     {
      "t": "p",
      "x": "A 1,6 bond starts a **branch**. Enzymes remove glucose from the **ends** of chains, so more branches means more ends and faster release. Animals are more active than plants and need glucose quickly, which is why glycogen is the most branched."
     },
     {
      "t": "key",
      "x": "Starch and glycogen are good stores because they are: **compact** (lots of glucose in a small space); **insoluble** (so they don't lower the water potential of the cell or move out of it); **large** (can't cross the membrane); and **easily hydrolysed** to glucose when needed."
     },
     {
      "t": "mis",
      "w": "Glycogen is soluble so it can be transported to where it's needed.",
      "r": "Glycogen is insoluble, and that's the point: it stays inside the cell and doesn't draw water in by osmosis.",
      "why": "Glucose is what's transported, after glycogen is hydrolysed."
     }
    ]
   },
   {
    "h": "Exam-style questions",
    "b": [
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Explain how the structure of glycogen makes it suitable as an energy store in animals. [4]",
      "s": [
       "Glycogen is made of α-glucose, which can be hydrolysed to glucose for respiration.",
       "It is highly branched (many 1,6 bonds), so there are many ends where enzymes can hydrolyse glucose off quickly, which suits the high energy demand of animals.",
       "It is compact/coiled, so a lot of glucose is stored in a small space.",
       "It is insoluble, so it doesn't affect the water potential of the cell or diffuse out."
      ],
      "a": "α-glucose · highly branched so rapid release · compact · insoluble so no osmotic effect"
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Amylose and amylopectin both store glucose. Compare their structures and suggest why amylopectin can release glucose faster. [4]",
      "s": [
       "Similarity: both are polymers of α-glucose joined by α-1,4 glycosidic bonds formed by condensation.",
       "Difference: amylopectin also has α-1,6 glycosidic bonds, so it is branched; amylose is unbranched and coils into a helix.",
       "Branches create many more chain ends in amylopectin.",
       "Enzymes hydrolyse glucose from the ends, so more ends means more enzyme molecules can work at once: faster release."
      ],
      "a": "Both α-glucose with 1,4 bonds; amylopectin also 1,6 so branched; more ends; more enzymes act at once"
     },
     {
      "t": "chk",
      "q": "Which bond is hydrolysed when glucose is released from a branch point in glycogen?",
      "o": [
       "α-1,6 glycosidic",
       "α-1,4 glycosidic",
       "ester",
       "peptide"
      ],
      "c": 0,
      "why": "Branch points are where an α-1,6 glycosidic bond joins a side chain. Ester bonds are in lipids; peptide bonds are in proteins."
     }
    ]
   }
  ],
  "sum": [
   "Monosaccharides: glucose, fructose, galactose (C₆H₁₂O₆). α- and β-glucose differ only at the carbon 1 OH.",
   "Condensation forms a glycosidic bond and releases water; hydrolysis adds water to break it.",
   "Maltose = glucose + glucose; sucrose = glucose + fructose; lactose = glucose + galactose.",
   "Amylose: 1,4, helix. Amylopectin and glycogen: 1,4 and 1,6, branched (glycogen most). Stores are compact, insoluble and quickly hydrolysed."
  ],
  "exam": "In the real papers: tested in 4 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 4 marks a paper when it comes up, often inside a longer question."
 },
 "bio-t1.2": {
  "mins": 15,
  "goal": "describe how a triglyceride forms from glycerol and three fatty acids, name the ester bond, and explain the difference between saturated and unsaturated fats and why it matters for health.",
  "know": [
   "Condensation and hydrolysis (carbohydrates lesson)."
  ],
  "parts": [
   {
    "h": "Building a triglyceride",
    "b": [
     {
      "t": "p",
      "x": "A **triglyceride** is one **glycerol** molecule joined to **three fatty acids**. Each fatty acid joins by a **condensation** reaction that forms an **ester bond** and releases one water molecule. So making one triglyceride releases **three** waters, and hydrolysing it uses three."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 440 215\" role=\"img\" aria-label=\"A triglyceride: one glycerol joined by three ester bonds to three fatty acid chains; two straight saturated chains and one kinked unsaturated chain with a carbon-carbon double bond\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"shade\" x=\"30.0\" y=\"30.0\" width=\"60.0\" height=\"150.0\" rx=\"8\"/><text class=\"a1\" x=\"60.0\" y=\"112.0\" text-anchor=\"middle\">glycerol</text><circle class=\"open\" cx=\"108.0\" cy=\"55.0\" r=\"9\"/><text class=\"\" x=\"108.0\" y=\"59.0\" text-anchor=\"middle\" style=\"font-size:10px\">O</text><text class=\"a2\" x=\"108.0\" y=\"41.0\" text-anchor=\"middle\" style=\"font-size:11px\">ester</text><path class=\"c1\" d=\"M120.0,47.0 L138.0,63.0 L156.0,47.0 L174.0,63.0 L192.0,47.0 L210.0,63.0 L228.0,47.0 L246.0,63.0 L264.0,47.0 L282.0,63.0 L300.0,47.0 L318.0,63.0 L336.0,47.0 L354.0,63.0\"/><circle class=\"open\" cx=\"108.0\" cy=\"105.0\" r=\"9\"/><text class=\"\" x=\"108.0\" y=\"109.0\" text-anchor=\"middle\" style=\"font-size:10px\">O</text><path class=\"c2\" d=\"M120.0,97.0 L138.0,113.0 L156.0,97.0 L174.0,113.0 L192.0,97.0 L210.0,113.0 L228.0,97.0 L244.0,109.0 L260.0,100.0 L276.0,119.0 L292.0,110.0 L308.0,129.0 L324.0,120.0\"/><text class=\"a2\" x=\"232.0\" y=\"83.0\" text-anchor=\"start\" style=\"font-size:12px\">C=C kink</text><circle class=\"open\" cx=\"108.0\" cy=\"155.0\" r=\"9\"/><text class=\"\" x=\"108.0\" y=\"159.0\" text-anchor=\"middle\" style=\"font-size:10px\">O</text><path class=\"c1\" d=\"M120.0,147.0 L138.0,163.0 L156.0,147.0 L174.0,163.0 L192.0,147.0 L210.0,163.0 L228.0,147.0 L246.0,163.0 L264.0,147.0 L282.0,163.0 L300.0,147.0 L318.0,163.0 L336.0,147.0 L354.0,163.0\"/><text class=\"m\" x=\"250.0\" y=\"205.0\" text-anchor=\"middle\">3 fatty acids, each joined by an ester bond (3 H₂O released)</text><text class=\"a1\" x=\"420.0\" y=\"34.0\" text-anchor=\"end\" style=\"font-size:12px\">saturated: straight chains</text></svg>",
      "cap": "Glycerol plus three fatty acids. The two straight chains are saturated; the kinked one is unsaturated."
     },
     {
      "t": "mis",
      "w": "The bonds in a triglyceride are glycosidic bonds.",
      "r": "They are **ester** bonds.",
      "why": "Glycosidic: sugars. Ester: lipids. Peptide: proteins. Learn the three together."
     },
     {
      "t": "chk",
      "q": "How many water molecules are released when 4 triglyceride molecules are made?",
      "v": [
       12
      ],
      "a": "12",
      "why": "Each triglyceride needs 3 condensation reactions (3 ester bonds), so 4 × 3 = 12 water molecules.",
      "hint": "a whole number"
     }
    ]
   },
   {
    "h": "Saturated and unsaturated",
    "b": [
     {
      "t": "p",
      "x": "A fatty acid is a long hydrocarbon chain. If every carbon–carbon bond is single, the chain holds as many hydrogens as possible: it's **saturated**. If there are one or more **C=C double bonds**, it's **unsaturated** (mono- or polyunsaturated)."
     },
     {
      "t": "p",
      "x": "A double bond puts a **kink** in the chain. Kinked chains can't pack closely, so the attractions between molecules are weaker and the fat melts at a lower temperature. That's why unsaturated fats are usually **oils** (liquid at room temperature), and saturated fats such as butter are **solid**."
     },
     {
      "t": "key",
      "x": "Saturated: no C=C, straight chains, pack closely, solid. Unsaturated: one or more C=C, kinked chains, can't pack, liquid."
     },
     {
      "t": "chk",
      "q": "Olive oil is liquid at room temperature. What best explains this?",
      "o": [
       "Its fatty acids have C=C double bonds, so the chains are kinked and cannot pack closely",
       "It contains no ester bonds",
       "Its fatty acids are saturated",
       "It is a carbohydrate"
      ],
      "c": 0,
      "why": "Kinks from double bonds stop the molecules packing tightly, lowering the melting point."
     }
    ]
   },
   {
    "h": "Why it matters for health",
    "b": [
     {
      "t": "p",
      "x": "Diets high in **saturated fat** are linked with higher blood **LDL cholesterol**, which is linked with atheroma and cardiovascular disease (you'll meet LDL properly in the energy budgets lesson). Replacing saturated fats with unsaturated fats tends to lower LDL."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Compare the structure of a saturated fatty acid with an unsaturated fatty acid. [2]",
      "s": [
       "A saturated fatty acid has only single C–C bonds; an unsaturated one has at least one C=C double bond.",
       "So the saturated chain is straight, while the unsaturated chain is kinked (and holds fewer hydrogen atoms)."
      ],
      "a": "Single bonds only vs at least one double bond; straight vs kinked chain"
     },
     {
      "t": "p",
      "x": "'Compare' questions need **both** sides in each point, using comparative words. 'Saturated has single bonds' alone is only half a comparison."
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Explain why a triglyceride is a better energy store than glycogen for an animal that must carry its store around, such as a migrating bird. [3]",
      "s": [
       "Triglycerides release about twice as much energy per gram as carbohydrates when respired, because they contain more C–H bonds and little oxygen.",
       "So the same energy is stored in a smaller mass, which matters when the store must be carried in flight.",
       "Triglycerides are also insoluble, so (like glycogen) they don't affect water potential, and they're stored without the water that glycogen holds."
      ],
      "a": "More energy per gram → lighter store for the same energy; insoluble"
     }
    ]
   }
  ],
  "sum": [
   "Triglyceride = glycerol + 3 fatty acids, joined by 3 ester bonds in condensation reactions (3 H₂O released).",
   "Saturated: no C=C, straight chains, solid fats. Unsaturated: C=C, kinked chains, oils.",
   "High saturated fat intake is linked with raised LDL and CVD risk.",
   "Compare questions: give both sides of each point."
  ],
  "exam": "In the real papers: tested in 2 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 6 marks a paper when it comes up, often inside a longer question."
 },
 "bio-t1.3": {
  "mins": 20,
  "goal": "calculate surface area to volume ratios, explain why large organisms need a mass transport system, and explain why a double circulation is an advantage over a single one.",
  "know": [
   "Diffusion: net movement from high to low concentration.",
   "Area and volume of a cube."
  ],
  "parts": [
   {
    "h": "Why diffusion isn't enough for big organisms",
    "b": [
     {
      "t": "p",
      "x": "Every cell needs oxygen and nutrients and must get rid of waste. A single-celled organism gets these by **diffusion** across its surface. Two things decide whether diffusion is enough: how much **surface** there is for substances to cross, compared with how much **volume** needs supplying; and how far substances must travel."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 430 186\" role=\"img\" aria-label=\"Cubes of side 1, 2 and 4 cm: surface area 6, 24 and 96 square cm, volume 1, 8 and 64 cubic cm, so the surface area to volume ratio falls from 6:1 to 3:1 to 1.5:1 as size increases\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"shade\" x=\"49.0\" y=\"98.0\" width=\"22.0\" height=\"22.0\" rx=\"2\"/><rect x=\"49.0\" y=\"98.0\" width=\"22\" height=\"22\" class=\"c1\" style=\"fill:none\" rx=\"2\"/><text class=\"a1\" x=\"60.0\" y=\"140.0\" text-anchor=\"middle\">1 cm cube</text><text class=\"m\" x=\"60.0\" y=\"158.0\" text-anchor=\"middle\">SA 6 · V 1</text><text class=\"m\" x=\"60.0\" y=\"174.0\" text-anchor=\"middle\">SA:V = 6 : 1</text><rect class=\"shade\" x=\"148.0\" y=\"76.0\" width=\"44.0\" height=\"44.0\" rx=\"2\"/><rect x=\"148.0\" y=\"76.0\" width=\"44\" height=\"44\" class=\"c1\" style=\"fill:none\" rx=\"2\"/><text class=\"a1\" x=\"170.0\" y=\"140.0\" text-anchor=\"middle\">2 cm cube</text><text class=\"m\" x=\"170.0\" y=\"158.0\" text-anchor=\"middle\">SA 24 · V 8</text><text class=\"m\" x=\"170.0\" y=\"174.0\" text-anchor=\"middle\">SA:V = 3 : 1</text><rect class=\"shade\" x=\"276.0\" y=\"32.0\" width=\"88.0\" height=\"88.0\" rx=\"2\"/><rect x=\"276.0\" y=\"32.0\" width=\"88\" height=\"88\" class=\"c1\" style=\"fill:none\" rx=\"2\"/><text class=\"a1\" x=\"320.0\" y=\"140.0\" text-anchor=\"middle\">4 cm cube</text><text class=\"m\" x=\"320.0\" y=\"158.0\" text-anchor=\"middle\">SA 96 · V 64</text><text class=\"m\" x=\"320.0\" y=\"174.0\" text-anchor=\"middle\">SA:V = 1.5 : 1</text></svg>",
      "cap": "As a cube gets bigger, its volume grows faster than its surface area, so the surface area to volume ratio falls."
     },
     {
      "t": "p",
      "x": "Volume grows with the cube of the side, area only with the square. So as an organism gets bigger, it has less surface per unit volume, and the middle of its body is further from the surface. Diffusion is fast over short distances but very slow over long ones."
     },
     {
      "t": "chk",
      "q": "Calculate the surface area to volume ratio of a cube of side 3 cm. Give your answer as a number to 1.",
      "v": [
       2
      ],
      "a": "2",
      "why": "That is a ratio of 2 : 1. Surface area = 6 × 3² = 54 cm². Volume = 3³ = 27 cm³. 54 ÷ 27 = 2, so 2 : 1.",
      "hint": "for example 6 for 6 : 1"
     }
    ]
   },
   {
    "h": "Mass transport",
    "b": [
     {
      "t": "p",
      "x": "Large animals solve this with a **mass transport system**: blood is pumped by a heart through vessels, moving substances **in bulk** over long distances quickly. Diffusion then only has to work over the tiny final distance between a capillary and a cell."
     },
     {
      "t": "key",
      "x": "Large organisms need mass transport because they have a **small surface area to volume ratio**, **long diffusion distances** to inner cells, and often a **high metabolic rate** (they need oxygen fast)."
     },
     {
      "t": "mis",
      "w": "Large organisms need a circulatory system because diffusion stops working.",
      "r": "Diffusion still works, but it is far too slow over long distances to supply cells fast enough."
     },
     {
      "t": "chk",
      "q": "Which change would make a mass transport system more necessary?",
      "o": [
       "A larger body size with a higher metabolic rate",
       "A flatter, thinner body",
       "A lower metabolic rate",
       "A larger surface area to volume ratio"
      ],
      "c": 0,
      "why": "Bigger size lowers SA:V and lengthens diffusion distances, and a high metabolic rate increases demand. The other options make diffusion more adequate."
     }
    ]
   },
   {
    "h": "Single and double circulation",
    "b": [
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 430 272\" role=\"img\" aria-label=\"Single circulation in a fish: heart to gills to body and back to the heart, with low pressure after the gills. Double circulation in a mammal: heart to lungs to heart (pulmonary) and heart to body to heart (systemic)\" xmlns=\"http://www.w3.org/2000/svg\"><text class=\"a1\" x=\"95.0\" y=\"20.0\" text-anchor=\"middle\">Single (fish)</text><rect class=\"shade\" x=\"55.0\" y=\"120.0\" width=\"80.0\" height=\"40.0\" rx=\"8\"/><text class=\"\" x=\"95.0\" y=\"145.0\" text-anchor=\"middle\">heart</text><rect class=\"shade2\" x=\"50.0\" y=\"40.0\" width=\"90.0\" height=\"30.0\" rx=\"8\"/><text class=\"\" x=\"95.0\" y=\"60.0\" text-anchor=\"middle\">gills</text><rect class=\"shade2\" x=\"50.0\" y=\"210.0\" width=\"90.0\" height=\"30.0\" rx=\"8\"/><text class=\"\" x=\"95.0\" y=\"230.0\" text-anchor=\"middle\">body</text><line class=\"c2\" x1=\"70.0\" y1=\"120.0\" x2=\"70.0\" y2=\"72.0\"/><path class=\"c2\" d=\"M73.5,79.2 L70.0,72.0 L66.5,79.2\"/><line class=\"c1\" x1=\"145.0\" y1=\"55.0\" x2=\"145.0\" y2=\"223.0\"/><path class=\"c1\" d=\"M141.5,215.8 L145.0,223.0 L148.5,215.8\"/><line class=\"c1\" x1=\"140.0\" y1=\"55.0\" x2=\"145.0\" y2=\"55.0\"/><line class=\"c1\" x1=\"145.0\" y1=\"225.0\" x2=\"141.0\" y2=\"225.0\"/><path class=\"c1\" d=\"M148.2,221.5 L141.0,225.0 L148.2,228.5\"/><line class=\"c2\" x1=\"70.0\" y1=\"208.0\" x2=\"70.0\" y2=\"162.0\"/><path class=\"c2\" d=\"M73.5,169.2 L70.0,162.0 L66.5,169.2\"/><text class=\"m\" x=\"153.0\" y=\"140.0\" text-anchor=\"start\">low pressure</text><text class=\"a1\" x=\"305.0\" y=\"20.0\" text-anchor=\"middle\">Double (mammal)</text><rect class=\"shade\" x=\"265.0\" y=\"120.0\" width=\"80.0\" height=\"40.0\" rx=\"8\"/><text class=\"\" x=\"305.0\" y=\"145.0\" text-anchor=\"middle\">heart</text><rect class=\"shade2\" x=\"260.0\" y=\"40.0\" width=\"90.0\" height=\"30.0\" rx=\"8\"/><text class=\"\" x=\"305.0\" y=\"60.0\" text-anchor=\"middle\">lungs</text><rect class=\"shade2\" x=\"260.0\" y=\"210.0\" width=\"90.0\" height=\"30.0\" rx=\"8\"/><text class=\"\" x=\"305.0\" y=\"230.0\" text-anchor=\"middle\">body</text><line class=\"c2\" x1=\"280.0\" y1=\"120.0\" x2=\"280.0\" y2=\"72.0\"/><path class=\"c2\" d=\"M283.5,79.2 L280.0,72.0 L276.5,79.2\"/><line class=\"c1\" x1=\"330.0\" y1=\"72.0\" x2=\"330.0\" y2=\"118.0\"/><path class=\"c1\" d=\"M326.5,110.8 L330.0,118.0 L333.5,110.8\"/><line class=\"c1\" x1=\"330.0\" y1=\"162.0\" x2=\"330.0\" y2=\"208.0\"/><path class=\"c1\" d=\"M326.5,200.8 L330.0,208.0 L333.5,200.8\"/><line class=\"c2\" x1=\"280.0\" y1=\"208.0\" x2=\"280.0\" y2=\"162.0\"/><path class=\"c2\" d=\"M283.5,169.2 L280.0,162.0 L276.5,169.2\"/><text class=\"m\" x=\"365.0\" y=\"100.0\" text-anchor=\"start\">pulmonary</text><text class=\"m\" x=\"365.0\" y=\"190.0\" text-anchor=\"start\">systemic</text><text class=\"m\" x=\"210.0\" y=\"262.0\" text-anchor=\"middle\">orange: deoxygenated · blue: oxygenated</text></svg>",
      "cap": "Fish: blood goes through the heart once per circuit. Mammals: twice, through the lungs circuit and the body circuit."
     },
     {
      "t": "p",
      "x": "In a fish, the heart pumps blood to the gills, where it passes through narrow capillaries and **loses most of its pressure**. It then flows on to the body slowly."
     },
     {
      "t": "p",
      "x": "In a mammal, blood returns to the heart after the lungs and is **pumped again**. So oxygenated blood reaches the body at **high pressure** and quickly, which supports a high metabolic rate (and keeping warm). The lungs get blood at **lower pressure** from the right side, which protects their delicate capillaries and gives more time for gas exchange."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Explain the advantage to a mammal of having a double circulation. [3]",
      "s": [
       "Blood passes through the heart twice in one complete circuit: once for the lungs, once for the body.",
       "After the lungs, blood is pumped again, so it reaches the body tissues at high pressure and flows quickly.",
       "So oxygen and glucose are delivered rapidly to respiring cells, supporting a high metabolic rate; and the lungs can receive blood at lower pressure, avoiding damage."
      ],
      "a": "Pumped twice → high pressure to the body → fast delivery for a high metabolic rate; low pressure to the lungs"
     },
     {
      "t": "mis",
      "w": "A double circulation carries more oxygen.",
      "r": "Each unit of blood carries the same oxygen. The advantage is pressure and speed of delivery."
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "A small flatworm is 0.1 mm thick and has no circulatory system. A mouse is about 20 mm thick. Use the idea of surface area to volume ratio to explain why the mouse needs a heart but the flatworm does not. [3]",
      "s": [
       "The flatworm is so thin that every cell is very close to the surface: diffusion distances are tiny and its SA:V ratio is large.",
       "The mouse has a much smaller SA:V ratio and its inner cells are far from the surface, so diffusion alone would be far too slow.",
       "The mouse also has a high metabolic rate (it keeps warm), so it needs oxygen delivered quickly by mass transport (heart and blood vessels)."
      ],
      "a": "Flatworm: large SA:V and short distance; mouse: small SA:V, long distance and high metabolic rate → mass transport"
     }
    ]
   }
  ],
  "sum": [
   "SA:V falls as size increases; diffusion distances get longer.",
   "Large organisms with high metabolic rates need mass transport: bulk flow, then diffusion over short distances.",
   "Single circulation: once through the heart, low pressure after the gills. Double: pumped twice, high pressure to the body, low to the lungs."
  ],
  "exam": "In the real papers: tested in 5 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 2 marks a paper when it comes up, often inside a longer question."
 },
 "bio-t1.4": {
  "mins": 15,
  "goal": "describe the structure of arteries, veins and capillaries and explain each feature by the job it does, the way mark schemes want it.",
  "know": [
   "Double circulation: arteries carry blood away from the heart at high pressure (previous lesson)."
  ],
  "parts": [
   {
    "h": "Structure follows pressure",
    "b": [
     {
      "t": "p",
      "x": "The key to this topic is one idea: **blood pressure falls** as blood moves from arteries to capillaries to veins. Each vessel is built for the pressure it handles and the job it does."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 450 200\" role=\"img\" aria-label=\"Cross-sections: an artery with a thick wall and narrow lumen, a vein with a thin wall and wide lumen, and a capillary with a wall one cell thick just wide enough for a red blood cell\" xmlns=\"http://www.w3.org/2000/svg\"><circle class=\"shade2\" cx=\"80.0\" cy=\"80.0\" r=\"52\"/><circle cx=\"80\" cy=\"80\" r=\"52\" class=\"c2\" style=\"fill:none\"/><circle class=\"open\" cx=\"80.0\" cy=\"80.0\" r=\"20\"/><text class=\"a1\" x=\"80.0\" y=\"158.0\" text-anchor=\"middle\">artery</text><text class=\"m\" x=\"80.0\" y=\"176.0\" text-anchor=\"middle\" style=\"font-size:12px\">thick elastic and</text><text class=\"m\" x=\"80.0\" y=\"191.0\" text-anchor=\"middle\" style=\"font-size:12px\">muscle wall</text><ellipse cx=\"235\" cy=\"80\" rx=\"56\" ry=\"44\" class=\"shade2\"/><ellipse cx=\"235\" cy=\"80\" rx=\"56\" ry=\"44\" class=\"c2\" style=\"fill:none\"/><ellipse cx=\"235\" cy=\"80\" rx=\"47\" ry=\"35\" class=\"open\"/><text class=\"a1\" x=\"235.0\" y=\"158.0\" text-anchor=\"middle\">vein</text><text class=\"m\" x=\"235.0\" y=\"176.0\" text-anchor=\"middle\" style=\"font-size:12px\">thin wall, wide</text><text class=\"m\" x=\"235.0\" y=\"191.0\" text-anchor=\"middle\" style=\"font-size:12px\">lumen, valves</text><circle class=\"open\" cx=\"385.0\" cy=\"80.0\" r=\"16\"/><circle cx=\"385\" cy=\"80\" r=\"16\" class=\"c2\" style=\"fill:none;stroke-width:2\"/><circle class=\"shade2\" cx=\"385.0\" cy=\"80.0\" r=\"9\"/><text class=\"a1\" x=\"385.0\" y=\"158.0\" text-anchor=\"middle\">capillary</text><text class=\"m\" x=\"385.0\" y=\"176.0\" text-anchor=\"middle\" style=\"font-size:12px\">wall one cell</text><text class=\"m\" x=\"385.0\" y=\"191.0\" text-anchor=\"middle\" style=\"font-size:12px\">thick (not to scale)</text></svg>",
      "cap": "Typical cross-sections. Arteries keep a round shape because of their thick wall; veins often look squashed."
     },
     {
      "t": "table",
      "head": [
       "Feature",
       "Artery",
       "Vein",
       "Capillary"
      ],
      "rows": [
       [
        "Wall",
        "thick: elastic fibres, smooth muscle, collagen",
        "thin, little muscle or elastic tissue",
        "one cell thick (endothelium)"
       ],
       [
        "Lumen",
        "narrow",
        "wide",
        "just wide enough for one red cell"
       ],
       [
        "Valves",
        "no (except at the heart)",
        "yes",
        "no"
       ],
       [
        "Pressure",
        "high, surging",
        "low",
        "falling"
       ]
      ]
     }
    ]
   },
   {
    "h": "Explaining each feature",
    "b": [
     {
      "t": "list",
      "x": [
       "**Elastic fibres (artery)**: stretch as the ventricle pushes blood in, then **recoil**, which smooths the surges into a steadier flow and maintains pressure.",
       "**Smooth muscle (artery)**: contracts or relaxes to change the lumen diameter, controlling blood flow to organs.",
       "**Collagen (artery and vein)**: strength, so the wall withstands pressure without bursting.",
       "**Wide lumen (vein)**: less resistance to flow, important because the pressure is low.",
       "**Valves (vein)**: stop blood flowing backwards. Skeletal muscles squeeze veins as you move, pushing blood towards the heart.",
       "**One-cell-thick wall (capillary)**: short diffusion distance. Huge numbers give a large surface area, and a narrow lumen slows red cells and brings them close to the wall."
      ]
     },
     {
      "t": "mis",
      "w": "Arteries pump blood using their muscle.",
      "r": "The heart pumps. Artery muscle changes the lumen size; elastic recoil smooths and maintains flow.",
      "why": "Writing 'the artery contracts to pump blood' is marked wrong."
     },
     {
      "t": "chk",
      "q": "Which feature of a vein is most closely linked to the low blood pressure in it?",
      "o": [
       "Valves that prevent backflow",
       "Elastic fibres that recoil",
       "A wall one cell thick",
       "Smooth muscle to resist bursting"
      ],
      "c": 0,
      "why": "At low pressure blood could flow backwards, so valves keep it moving towards the heart. Elastic recoil is a feature of arteries."
     }
    ]
   },
   {
    "h": "Exam practice",
    "b": [
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Explain how the structure of an artery is related to its function. [4]",
      "s": [
       "Thick wall with collagen: withstands the high pressure of blood from the heart.",
       "Elastic fibres: stretch when blood is pumped in and recoil, smoothing the flow and maintaining pressure.",
       "Smooth muscle: contracts to narrow the lumen, controlling blood flow.",
       "Smooth endothelium lining: reduces friction."
      ],
      "a": "Each feature + its function: collagen/thick wall, elastic recoil, smooth muscle, smooth endothelium"
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Capillaries have a very large total cross-sectional area, so blood flows through them slowly. Suggest why this is an advantage. [2]",
      "s": [
       "Slow flow gives more time for exchange (oxygen and glucose out to cells, carbon dioxide and waste in).",
       "Together with the one-cell-thick wall and closeness to cells, this maximises diffusion between blood and tissue."
      ],
      "a": "More time for diffusion between blood and cells"
     },
     {
      "t": "chk",
      "q": "Why does an artery wall contain elastic fibres?",
      "o": [
       "They stretch and recoil to smooth out pressure surges and maintain blood flow",
       "They contract to pump blood",
       "They stop blood flowing backwards",
       "They allow diffusion of oxygen"
      ],
      "c": 0,
      "why": "Elastic recoil evens out the pulse of pressure from each heartbeat. Valves (in veins) stop backflow; the heart pumps."
     }
    ]
   }
  ],
  "sum": [
   "Arteries: thick elastic and muscular walls, narrow lumen, high pressure. Elastic recoil smooths flow; muscle controls flow.",
   "Veins: thin walls, wide lumen, valves, low pressure.",
   "Capillaries: one cell thick, narrow, numerous: short diffusion distance and large surface area.",
   "Always pair each feature with its function."
  ],
  "exam": "In the real papers: tested in 4 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 4 marks a paper when it comes up, often inside a longer question."
 },
 "bio-t1.5": {
  "mins": 30,
  "goal": "label the heart, explain the cardiac cycle in terms of pressure changes and valves, read a pressure graph to say when each valve opens and closes, and calculate cardiac output and heart rate.",
  "know": [
   "Arteries and veins (previous lesson).",
   "Double circulation."
  ],
  "parts": [
   {
    "h": "The heart's layout",
    "b": [
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 440 310\" role=\"img\" aria-label=\"Schematic heart as seen from the front: right atrium and right ventricle on the viewer's left, left atrium and the thicker-walled left ventricle on the right, separated by the septum, with atrioventricular valves between atria and ventricles\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"shade2\" x=\"40.0\" y=\"40.0\" width=\"150.0\" height=\"70.0\" rx=\"10\"/><text class=\"\" x=\"115.0\" y=\"80.0\" text-anchor=\"middle\">right atrium</text><rect class=\"shade\" x=\"210.0\" y=\"40.0\" width=\"150.0\" height=\"70.0\" rx=\"10\"/><text class=\"\" x=\"285.0\" y=\"80.0\" text-anchor=\"middle\">left atrium</text><rect class=\"shade2\" x=\"40.0\" y=\"130.0\" width=\"150.0\" height=\"110.0\" rx=\"10\"/><text class=\"\" x=\"115.0\" y=\"190.0\" text-anchor=\"middle\">right ventricle</text><rect class=\"shade\" x=\"210.0\" y=\"130.0\" width=\"150.0\" height=\"130.0\" rx=\"10\"/><text class=\"\" x=\"285.0\" y=\"200.0\" text-anchor=\"middle\">left ventricle</text><rect x=\"196\" y=\"40\" width=\"8\" height=\"220\" class=\"pt\" rx=\"3\"/><text class=\"m\" x=\"200.0\" y=\"280.0\" text-anchor=\"middle\">septum</text><line class=\"c2\" x1=\"70.0\" y1=\"120.0\" x2=\"110.0\" y2=\"120.0\"/><line class=\"c2\" x1=\"120.0\" y1=\"120.0\" x2=\"160.0\" y2=\"120.0\"/><text class=\"m\" x=\"115.0\" y=\"136.0\" text-anchor=\"middle\" style=\"font-size:11px\">AV valve</text><line class=\"c1\" x1=\"240.0\" y1=\"120.0\" x2=\"280.0\" y2=\"120.0\"/><line class=\"c1\" x1=\"290.0\" y1=\"120.0\" x2=\"330.0\" y2=\"120.0\"/><text class=\"m\" x=\"285.0\" y=\"136.0\" text-anchor=\"middle\" style=\"font-size:11px\">AV valve</text><text class=\"a1\" x=\"285.0\" y=\"252.0\" text-anchor=\"middle\" style=\"font-size:12px\">thicker muscle wall</text><line class=\"c2\" x1=\"130.0\" y1=\"40.0\" x2=\"130.0\" y2=\"12.0\"/><path class=\"c2\" d=\"M133.5,19.2 L130.0,12.0 L126.5,19.2\"/><text class=\"m\" x=\"150.0\" y=\"14.0\" text-anchor=\"start\" style=\"font-size:11px\">to lungs (pulmonary artery)</text><line class=\"c1\" x1=\"320.0\" y1=\"40.0\" x2=\"320.0\" y2=\"12.0\"/><path class=\"c1\" d=\"M323.5,19.2 L320.0,12.0 L316.5,19.2\"/><text class=\"m\" x=\"335.0\" y=\"24.0\" text-anchor=\"start\" style=\"font-size:11px\">to body (aorta)</text><text class=\"m\" x=\"200.0\" y=\"300.0\" text-anchor=\"middle\" style=\"font-size:11px\">Drawn as if you are facing the person: their right is on your left</text></svg>",
      "cap": "Schematic front view. Right side: deoxygenated blood to the lungs. Left side: oxygenated blood to the body."
     },
     {
      "t": "p",
      "x": "Blood enters the **atria**, passes through the **atrioventricular (AV) valves** into the **ventricles**, and leaves through **semilunar valves** into the **pulmonary artery** (right side, to the lungs) or **aorta** (left side, to the body). The **septum** keeps oxygenated and deoxygenated blood apart."
     },
     {
      "t": "p",
      "x": "The **left ventricle wall is thicker** because it must generate a higher pressure to push blood round the whole body. The right ventricle only pumps to the nearby lungs, at lower pressure, which also protects the lung capillaries."
     },
     {
      "t": "mis",
      "w": "The left ventricle is thicker so it can pump more blood.",
      "r": "Both ventricles pump the same volume per beat. The left is thicker to generate higher **pressure**."
     }
    ]
   },
   {
    "h": "The rule that explains every valve",
    "b": [
     {
      "t": "key",
      "x": "Valves open and close **only because of pressure differences**. A valve opens when the pressure behind it is higher than in front of it, and closes when blood tries to flow back. On a pressure graph, **wherever two lines cross, a valve opens or closes**.",
      "h": "One rule"
     },
     {
      "t": "list",
      "x": [
       "**Atrial systole**: atria contract; atrial pressure rises above ventricular pressure; blood is pushed through the open AV valves into the ventricles.",
       "**Ventricular systole**: ventricles contract. As soon as ventricular pressure exceeds atrial pressure, the **AV valves close** (the first heart sound). When ventricular pressure exceeds aortic pressure, the **semilunar valves open** and blood is ejected.",
       "**Diastole**: the heart relaxes. Ventricular pressure falls below aortic pressure, so the **semilunar valves close** (second heart sound). When it falls below atrial pressure, the **AV valves open** and the ventricles fill passively from the atria and veins."
      ]
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 440 364\" role=\"img\" aria-label=\"Schematic pressure graph for one cardiac cycle on the left side of the heart: ventricle pressure rises above atrium (AV valve closes), then above aorta (semilunar valve opens), then falls below aorta (semilunar closes) and below atrium (AV opens)\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"254.0\" x2=\"424\" y2=\"254.0\"/><path class=\"ax\" d=\"M424,254.0 l-7,-4 M424,254.0 l-7,4\"/><line class=\"ax\" x1=\"26.0\" y1=\"262\" x2=\"26.0\" y2=\"16\"/><path class=\"ax\" d=\"M26.0,16 l-4,7 M26.0,16 l4,7\"/><text class=\"m\" x=\"424\" y=\"288.0\" text-anchor=\"end\">time / s</text><text class=\"m\" x=\"33.0\" y=\"22\">pressure / kPa</text><line class=\"ax\" x1=\"123.0\" y1=\"250.0\" x2=\"123.0\" y2=\"258.0\"/><text class=\"m\" x=\"123.0\" y=\"271.0\" text-anchor=\"middle\">0.2</text><line class=\"ax\" x1=\"220.0\" y1=\"250.0\" x2=\"220.0\" y2=\"258.0\"/><text class=\"m\" x=\"220.0\" y=\"271.0\" text-anchor=\"middle\">0.4</text><line class=\"ax\" x1=\"317.0\" y1=\"250.0\" x2=\"317.0\" y2=\"258.0\"/><text class=\"m\" x=\"317.0\" y=\"271.0\" text-anchor=\"middle\">0.6</text><line class=\"ax\" x1=\"414.0\" y1=\"250.0\" x2=\"414.0\" y2=\"258.0\"/><text class=\"m\" x=\"414.0\" y=\"271.0\" text-anchor=\"middle\">0.8</text><line class=\"ax\" x1=\"22.0\" y1=\"190.7\" x2=\"30.0\" y2=\"190.7\"/><text class=\"m\" x=\"19.0\" y=\"194.7\" text-anchor=\"end\">5</text><line class=\"ax\" x1=\"22.0\" y1=\"127.3\" x2=\"30.0\" y2=\"127.3\"/><text class=\"m\" x=\"19.0\" y=\"131.3\" text-anchor=\"end\">10</text><line class=\"ax\" x1=\"22.0\" y1=\"64.0\" x2=\"30.0\" y2=\"64.0\"/><text class=\"m\" x=\"19.0\" y=\"68.0\" text-anchor=\"end\">15</text><path class=\"c2\" d=\"M26.0,117.2 L28.4,117.2 L30.9,117.3 L33.3,117.5 L35.7,117.8 L38.1,118.1 L40.6,118.4 L43.0,118.8 L45.4,119.2 L47.8,119.6 L50.2,120.1 L52.7,120.5 L55.1,121.0 L57.5,121.5 L60.0,121.9 L62.4,122.4 L64.8,122.8 L67.2,123.2 L69.7,123.6 L72.1,123.9 L74.5,124.2 L76.9,124.5 L79.3,124.7 L81.8,124.8 L84.2,124.8 L86.6,124.3 L89.1,122.8 L91.5,120.8 L93.9,118.5 L96.3,116.1 L98.7,114.1 L101.2,112.7 L103.6,112.1 L106.0,111.7 L108.5,110.4 L110.9,108.4 L113.3,105.8 L115.7,102.6 L118.1,99.0 L120.6,95.0 L123.0,90.7 L125.4,86.3 L127.9,81.7 L130.3,77.2 L132.7,72.7 L135.1,68.5 L137.6,64.5 L140.0,60.8 L142.4,57.7 L144.8,55.0 L147.2,53.0 L149.7,51.8 L152.1,51.3 L154.5,51.5 L157.0,51.9 L159.4,52.5 L161.8,53.4 L164.2,54.5 L166.7,55.8 L169.1,57.3 L171.5,58.9 L173.9,60.6 L176.3,62.4 L178.8,64.3 L181.2,66.3 L183.6,68.3 L186.0,70.3 L188.5,72.4 L190.9,74.4 L193.3,76.3 L195.7,78.3 L198.2,80.1 L200.6,81.8 L203.0,83.4 L205.4,84.8 L207.9,86.1 L210.3,87.2 L212.7,88.1 L215.2,88.8 L217.6,89.2 L220.0,89.3 L222.4,90.9 L224.8,94.4 L227.3,97.9 L229.7,99.5 L232.1,98.3 L234.5,95.7 L237.0,93.1 L239.4,91.9 L241.8,91.9 L244.2,91.9 L246.7,92.0 L249.1,92.1 L251.5,92.2 L254.0,92.4 L256.4,92.5 L258.8,92.7 L261.2,93.0 L263.6,93.2 L266.1,93.5 L268.5,93.7 L270.9,94.0 L273.4,94.4 L275.8,94.7 L278.2,95.1 L280.6,95.4 L283.1,95.8 L285.5,96.2 L287.9,96.6 L290.3,97.1 L292.8,97.5 L295.2,98.0 L297.6,98.4 L300.0,98.9 L302.4,99.4 L304.9,99.9 L307.3,100.4 L309.7,100.9 L312.2,101.4 L314.6,101.9 L317.0,102.4 L319.4,103.0 L321.9,103.5 L324.3,104.0 L326.7,104.5 L329.1,105.1 L331.6,105.6 L334.0,106.1 L336.4,106.6 L338.8,107.2 L341.2,107.7 L343.7,108.2 L346.1,108.7 L348.5,109.2 L350.9,109.7 L353.4,110.2 L355.8,110.6 L358.2,111.1 L360.7,111.5 L363.1,112.0 L365.5,112.4 L367.9,112.8 L370.4,113.2 L372.8,113.6 L375.2,114.0 L377.6,114.4 L380.1,114.7 L382.5,115.0 L384.9,115.3 L387.3,115.6 L389.8,115.9 L392.2,116.1 L394.6,116.3 L397.0,116.5 L399.4,116.7 L401.9,116.9 L404.3,117.0 L406.7,117.1 L409.2,117.1 L411.6,117.2 L414.0,117.2\"/><path class=\"c1\" d=\"M26.0,246.4 L28.4,246.2 L30.9,245.6 L33.3,244.8 L35.7,243.8 L38.1,242.6 L40.6,241.3 L43.0,240.1 L45.4,238.9 L47.8,237.8 L50.2,237.0 L52.7,236.5 L55.1,236.3 L57.5,236.4 L60.0,236.9 L62.4,237.5 L64.8,238.2 L67.2,238.9 L69.7,239.5 L72.1,239.9 L74.5,240.1 L76.9,234.9 L79.3,221.3 L81.8,202.0 L84.2,179.9 L86.6,157.8 L89.1,138.5 L91.5,124.9 L93.9,119.7 L96.3,119.4 L98.7,118.3 L101.2,116.6 L103.6,114.3 L106.0,111.5 L108.5,108.3 L110.9,104.6 L113.3,100.7 L115.7,96.5 L118.1,92.1 L120.6,87.6 L123.0,83.0 L125.4,78.4 L127.9,73.9 L130.3,69.5 L132.7,65.3 L135.1,61.4 L137.6,57.7 L140.0,54.5 L142.4,51.7 L144.8,49.4 L147.2,47.7 L149.7,46.6 L152.1,46.3 L154.5,46.5 L157.0,47.0 L159.4,48.0 L161.8,49.2 L164.2,50.8 L166.7,52.5 L169.1,54.6 L171.5,56.8 L173.9,59.2 L176.3,61.8 L178.8,64.4 L181.2,67.2 L183.6,70.0 L186.0,72.9 L188.5,75.7 L190.9,78.5 L193.3,81.3 L195.7,84.0 L198.2,86.5 L200.6,88.9 L203.0,91.2 L205.4,93.2 L207.9,95.0 L210.3,96.5 L212.7,97.8 L215.2,98.7 L217.6,99.3 L220.0,99.5 L222.4,101.1 L224.8,105.6 L227.3,112.7 L229.7,121.8 L232.1,132.7 L234.5,144.8 L237.0,157.7 L239.4,171.0 L241.8,184.4 L244.2,197.3 L246.7,209.4 L249.1,220.2 L251.5,229.4 L254.0,236.4 L256.4,241.0 L258.8,242.6 L261.2,242.6 L263.6,242.6 L266.1,242.6 L268.5,242.6 L270.9,242.7 L273.4,242.7 L275.8,242.7 L278.2,242.8 L280.6,242.8 L283.1,242.8 L285.5,242.9 L287.9,243.0 L290.3,243.0 L292.8,243.1 L295.2,243.1 L297.6,243.2 L300.0,243.3 L302.4,243.3 L304.9,243.4 L307.3,243.5 L309.7,243.6 L312.2,243.6 L314.6,243.7 L317.0,243.8 L319.4,243.9 L321.9,244.0 L324.3,244.1 L326.7,244.1 L329.1,244.2 L331.6,244.3 L334.0,244.4 L336.4,244.5 L338.8,244.6 L341.2,244.7 L343.7,244.8 L346.1,244.9 L348.5,244.9 L350.9,245.0 L353.4,245.1 L355.8,245.2 L358.2,245.3 L360.7,245.4 L363.1,245.4 L365.5,245.5 L367.9,245.6 L370.4,245.7 L372.8,245.7 L375.2,245.8 L377.6,245.9 L380.1,245.9 L382.5,246.0 L384.9,246.0 L387.3,246.1 L389.8,246.2 L392.2,246.2 L394.6,246.2 L397.0,246.3 L399.4,246.3 L401.9,246.3 L404.3,246.4 L406.7,246.4 L409.2,246.4 L411.6,246.4 L414.0,246.4\"/><path class=\"c3\" d=\"M26.0,243.9 L28.4,243.6 L30.9,242.9 L33.3,241.9 L35.7,240.6 L38.1,239.1 L40.6,237.5 L43.0,236.0 L45.4,234.5 L47.8,233.2 L50.2,232.1 L52.7,231.4 L55.1,231.2 L57.5,231.5 L60.0,232.4 L62.4,233.6 L64.8,235.0 L67.2,236.4 L69.7,237.6 L72.1,238.5 L74.5,238.8 L76.9,239.2 L79.3,240.2 L81.8,241.6 L84.2,243.2 L86.6,244.9 L89.1,246.3 L91.5,247.3 L93.9,247.7 L96.3,247.6 L98.7,247.6 L101.2,247.5 L103.6,247.4 L106.0,247.3 L108.5,247.1 L110.9,246.9 L113.3,246.7 L115.7,246.4 L118.1,246.2 L120.6,245.9 L123.0,245.7 L125.4,245.4 L127.9,245.1 L130.3,244.8 L132.7,244.5 L135.1,244.2 L137.6,243.9 L140.0,243.6 L142.4,243.3 L144.8,243.1 L147.2,242.8 L149.7,242.6 L152.1,242.3 L154.5,242.1 L157.0,241.9 L159.4,241.7 L161.8,241.6 L164.2,241.5 L166.7,241.4 L169.1,241.4 L171.5,241.3 L173.9,241.3 L176.3,241.3 L178.8,241.2 L181.2,241.1 L183.6,241.0 L186.0,240.9 L188.5,240.7 L190.9,240.5 L193.3,240.4 L195.7,240.2 L198.2,239.9 L200.6,239.7 L203.0,239.5 L205.4,239.3 L207.9,239.0 L210.3,238.8 L212.7,238.6 L215.2,238.3 L217.6,238.1 L220.0,237.9 L222.4,237.7 L224.8,237.4 L227.3,237.2 L229.7,237.1 L232.1,236.9 L234.5,236.7 L237.0,236.6 L239.4,236.5 L241.8,236.4 L244.2,236.3 L246.7,236.3 L249.1,236.3 L251.5,236.4 L254.0,236.6 L256.4,237.1 L258.8,237.6 L261.2,238.2 L263.6,238.8 L266.1,239.4 L268.5,240.0 L270.9,240.5 L273.4,241.0 L275.8,241.2 L278.2,241.3 L280.6,241.3 L283.1,241.3 L285.5,241.4 L287.9,241.4 L290.3,241.4 L292.8,241.4 L295.2,241.4 L297.6,241.5 L300.0,241.5 L302.4,241.5 L304.9,241.6 L307.3,241.6 L309.7,241.7 L312.2,241.7 L314.6,241.8 L317.0,241.8 L319.4,241.9 L321.9,242.0 L324.3,242.0 L326.7,242.1 L329.1,242.1 L331.6,242.2 L334.0,242.3 L336.4,242.3 L338.8,242.4 L341.2,242.5 L343.7,242.5 L346.1,242.6 L348.5,242.7 L350.9,242.7 L353.4,242.8 L355.8,242.9 L358.2,242.9 L360.7,243.0 L363.1,243.1 L365.5,243.1 L367.9,243.2 L370.4,243.2 L372.8,243.3 L375.2,243.4 L377.6,243.4 L380.1,243.5 L382.5,243.5 L384.9,243.6 L387.3,243.6 L389.8,243.7 L392.2,243.7 L394.6,243.7 L397.0,243.8 L399.4,243.8 L401.9,243.8 L404.3,243.8 L406.7,243.8 L409.2,243.9 L411.6,243.9 L414.0,243.9\"/><circle class=\"pt\" cx=\"105.8\" cy=\"111.7\" r=\"4\"/><circle class=\"pt\" cx=\"178.4\" cy=\"64.0\" r=\"4\"/><circle class=\"pt\" cx=\"75.7\" cy=\"238.8\" r=\"4\"/><circle class=\"pt\" cx=\"254.0\" cy=\"236.7\" r=\"4\"/><text class=\"m\" x=\"99.8\" y=\"107.7\" text-anchor=\"end\">semilunar opens</text><text class=\"m\" x=\"184.4\" y=\"58.0\" text-anchor=\"start\">semilunar closes</text><text class=\"m\" x=\"81.7\" y=\"224.8\" text-anchor=\"start\">AV closes</text><text class=\"m\" x=\"260.0\" y=\"226.7\" text-anchor=\"start\">AV opens</text><line class=\"c2\" x1=\"26\" y1=\"302\" x2=\"48\" y2=\"302\"/><text x=\"54\" y=\"307\">aorta</text><line class=\"c1\" x1=\"26\" y1=\"322\" x2=\"48\" y2=\"322\"/><text x=\"54\" y=\"327\">left ventricle</text><line class=\"c3\" x1=\"26\" y1=\"342\" x2=\"48\" y2=\"342\"/><text x=\"54\" y=\"347\">left atrium</text></svg>",
      "cap": "Schematic pressures on the left side over one beat of 0.8 s. Each dot is a crossing, so a valve event."
     },
     {
      "t": "chk",
      "q": "On the graph, ventricular pressure has just risen above aortic pressure. What happens?",
      "o": [
       "The semilunar valve opens",
       "The AV valve opens",
       "The semilunar valve closes",
       "The atria contract"
      ],
      "c": 0,
      "why": "Pressure behind the semilunar valve (in the ventricle) is now higher than in front (in the aorta), so it is pushed open and blood is ejected."
     }
    ]
   },
   {
    "h": "Calculations",
    "b": [
     {
      "t": "key",
      "x": "**Cardiac output = stroke volume × heart rate.** Stroke volume is the volume pumped by one ventricle per beat; heart rate is beats per minute. Heart rate = 60 ÷ (time for one cycle in seconds)."
     },
     {
      "t": "ex",
      "lvl": "Foundation",
      "q": "One cardiac cycle takes 0.8 s and the stroke volume is 70 cm³. Calculate the cardiac output in dm³ min⁻¹.",
      "s": [
       "Heart rate = 60 ÷ 0.8 = 75 beats per minute.",
       "Cardiac output = 70 cm³ × 75 min⁻¹ = 5250 cm³ min⁻¹.",
       "Convert: 1 dm³ = 1000 cm³, so 5250 ÷ 1000 = 5.25 dm³ min⁻¹."
      ],
      "a": "5.25 dm³ min⁻¹"
     },
     {
      "t": "chk",
      "q": "During exercise, cardiac output is 18 dm³ min⁻¹ and heart rate is 150 beats per minute. Calculate the stroke volume in cm³.",
      "v": [
       120
      ],
      "a": "120 cm³",
      "why": "Stroke volume = cardiac output ÷ heart rate = 18 000 cm³ min⁻¹ ÷ 150 min⁻¹ = 120 cm³. Convert dm³ to cm³ first.",
      "hint": "a number in cm³"
     },
     {
      "t": "mis",
      "w": "Leave cardiac output in mixed units.",
      "r": "Convert so units match, and write the unit in the answer.",
      "why": "Examiners often give one mark for the working and one for the correct unit or conversion."
     }
    ]
   },
   {
    "h": "Exam-level explanation",
    "b": [
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Describe how the heart valves make sure blood flows in one direction during ventricular systole. [3]",
      "s": [
       "The ventricles contract, so ventricular pressure rises above atrial pressure.",
       "This closes the AV valves, preventing backflow into the atria.",
       "When ventricular pressure exceeds pressure in the aorta and pulmonary artery, the semilunar valves open, so blood leaves only into the arteries."
      ],
      "a": "Ventricular pressure > atrial → AV valves shut; > arterial → semilunar valves open"
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Using the graph, explain why the pressure in the aorta never falls to zero, even during diastole. [2]",
      "s": [
       "When the semilunar valve closes, blood can't flow back into the ventricle, so it stays in the aorta.",
       "The elastic aorta wall, stretched during systole, recoils and keeps squeezing the blood, maintaining pressure between beats."
      ],
      "a": "Semilunar valve closed + elastic recoil of the aorta wall maintains pressure"
     },
     {
      "t": "chk",
      "q": "Which phase includes the closing of the semilunar valves?",
      "o": [
       "The start of diastole",
       "Atrial systole",
       "The start of ventricular systole",
       "The middle of atrial systole"
      ],
      "c": 0,
      "why": "As the ventricles relax, their pressure falls below aortic pressure and the semilunar valves close: the start of diastole."
     }
    ]
   }
  ],
  "sum": [
   "Right side to the lungs, left side to the body; left ventricle wall is thicker for higher pressure.",
   "Valves move only because of pressure differences; on a graph, every crossing is a valve opening or closing.",
   "Systole: AV valves close, then semilunar valves open. Diastole: semilunar valves close, then AV valves open.",
   "Cardiac output = stroke volume × heart rate; heart rate = 60 ÷ cycle time. Watch the units."
  ],
  "exam": "In the real papers: tested in 4 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 3 marks a paper when it comes up, often inside a longer question."
 },
 "bio-t1.6": {
  "mins": 20,
  "goal": "describe the clotting cascade in order with the right names, explain step by step how an atheroma forms, and link atherosclerosis to heart attacks and strokes.",
  "know": [
   "Artery structure (vessels lesson).",
   "Enzymes catalyse reactions."
  ],
  "parts": [
   {
    "h": "The clotting cascade",
    "b": [
     {
      "t": "p",
      "x": "When a blood vessel is damaged, a clot plugs the hole. It's a **cascade**: each step produces a catalyst for the next, so a small trigger leads quickly to a large response."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 470 290\" role=\"img\" aria-label=\"Clotting cascade: damaged vessel exposes collagen; platelets release thromboplastin; prothrombin is converted to thrombin with calcium ions and vitamin K; thrombin converts soluble fibrinogen to insoluble fibrin; the fibrin mesh traps platelets and red blood cells to form a clot\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"shade2\" x=\"40.0\" y=\"16.0\" width=\"360.0\" height=\"36.0\" rx=\"10\"/><text class=\"\" x=\"220.0\" y=\"39.0\" text-anchor=\"middle\">damaged vessel wall exposes collagen</text><line class=\"ax\" x1=\"220.0\" y1=\"52.0\" x2=\"220.0\" y2=\"68.0\"/><path class=\"ax\" d=\"M216.5,60.8 L220.0,68.0 L223.5,60.8\"/><rect class=\"shade2\" x=\"40.0\" y=\"70.0\" width=\"360.0\" height=\"36.0\" rx=\"10\"/><text class=\"\" x=\"220.0\" y=\"93.0\" text-anchor=\"middle\">platelets stick and release thromboplastin</text><line class=\"ax\" x1=\"220.0\" y1=\"106.0\" x2=\"220.0\" y2=\"122.0\"/><path class=\"ax\" d=\"M216.5,114.8 L220.0,122.0 L223.5,114.8\"/><rect class=\"shade\" x=\"40.0\" y=\"124.0\" width=\"360.0\" height=\"36.0\" rx=\"10\"/><text class=\"\" x=\"220.0\" y=\"147.0\" text-anchor=\"middle\">prothrombin → thrombin</text><line class=\"ax\" x1=\"220.0\" y1=\"160.0\" x2=\"220.0\" y2=\"176.0\"/><path class=\"ax\" d=\"M216.5,168.8 L220.0,176.0 L223.5,168.8\"/><rect class=\"shade\" x=\"40.0\" y=\"178.0\" width=\"360.0\" height=\"36.0\" rx=\"10\"/><text class=\"\" x=\"220.0\" y=\"201.0\" text-anchor=\"middle\">fibrinogen (soluble) → fibrin (insoluble)</text><line class=\"ax\" x1=\"220.0\" y1=\"214.0\" x2=\"220.0\" y2=\"230.0\"/><path class=\"ax\" d=\"M216.5,222.8 L220.0,230.0 L223.5,222.8\"/><rect class=\"shade2\" x=\"40.0\" y=\"232.0\" width=\"360.0\" height=\"36.0\" rx=\"10\"/><text class=\"\" x=\"220.0\" y=\"255.0\" text-anchor=\"middle\">fibrin mesh traps platelets and red cells: clot</text><text class=\"m\" x=\"408.0\" y=\"147.0\" text-anchor=\"start\" style=\"font-size:11px\">Ca²⁺,</text><text class=\"m\" x=\"408.0\" y=\"162.0\" text-anchor=\"start\" style=\"font-size:11px\">vitamin K</text><text class=\"m\" x=\"408.0\" y=\"201.0\" text-anchor=\"start\" style=\"font-size:11px\">thrombin</text><text class=\"m\" x=\"408.0\" y=\"216.0\" text-anchor=\"start\" style=\"font-size:11px\">catalyses</text></svg>",
      "cap": "Read it top to bottom. Each arrow is a conversion catalysed by the product of the step before."
     },
     {
      "t": "key",
      "x": "Thromboplastin → converts **prothrombin → thrombin** (needs Ca²⁺ and vitamin K) → thrombin converts **fibrinogen → fibrin**. Soluble fibrinogen becomes insoluble fibrin, a mesh of fibres that traps platelets and red blood cells.",
      "h": "Learn the chain"
     },
     {
      "t": "chk",
      "q": "What does thrombin do?",
      "o": [
       "Converts soluble fibrinogen into insoluble fibrin",
       "Converts prothrombin into thromboplastin",
       "Releases calcium ions from platelets",
       "Breaks down fibrin"
      ],
      "c": 0,
      "why": "Thrombin is the enzyme that turns fibrinogen into fibrin. Thrombin itself was made from prothrombin."
     }
    ]
   },
   {
    "h": "How an atheroma builds up",
    "b": [
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 470 270\" role=\"img\" aria-label=\"Atherosclerosis as a chain: endothelial damage, inflammatory response, build-up of cholesterol and calcium salts, atheroma narrowing the lumen, raised blood pressure causing more damage in a positive feedback loop, and rupture leading to a clot\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"shade\" x=\"20.0\" y=\"14.0\" width=\"400.0\" height=\"30.0\" rx=\"8\"/><text class=\"\" x=\"30.0\" y=\"34.0\" text-anchor=\"start\">1. endothelium damaged (high blood pressure, smoking)</text><line class=\"ax\" x1=\"220.0\" y1=\"44.0\" x2=\"220.0\" y2=\"55.0\"/><path class=\"ax\" d=\"M216.5,47.8 L220.0,55.0 L223.5,47.8\"/><rect class=\"shade\" x=\"20.0\" y=\"56.0\" width=\"400.0\" height=\"30.0\" rx=\"8\"/><text class=\"\" x=\"30.0\" y=\"76.0\" text-anchor=\"start\">2. inflammatory response: white blood cells enter the wall</text><line class=\"ax\" x1=\"220.0\" y1=\"86.0\" x2=\"220.0\" y2=\"97.0\"/><path class=\"ax\" d=\"M216.5,89.8 L220.0,97.0 L223.5,89.8\"/><rect class=\"shade\" x=\"20.0\" y=\"98.0\" width=\"400.0\" height=\"30.0\" rx=\"8\"/><text class=\"\" x=\"30.0\" y=\"118.0\" text-anchor=\"start\">3. LDL cholesterol, calcium salts and fibres build up</text><line class=\"ax\" x1=\"220.0\" y1=\"128.0\" x2=\"220.0\" y2=\"139.0\"/><path class=\"ax\" d=\"M216.5,131.8 L220.0,139.0 L223.5,131.8\"/><rect class=\"shade\" x=\"20.0\" y=\"140.0\" width=\"400.0\" height=\"30.0\" rx=\"8\"/><text class=\"\" x=\"30.0\" y=\"160.0\" text-anchor=\"start\">4. atheroma (plaque) narrows the lumen</text><line class=\"ax\" x1=\"220.0\" y1=\"170.0\" x2=\"220.0\" y2=\"181.0\"/><path class=\"ax\" d=\"M216.5,173.8 L220.0,181.0 L223.5,173.8\"/><rect class=\"shade2\" x=\"20.0\" y=\"182.0\" width=\"400.0\" height=\"30.0\" rx=\"8\"/><text class=\"\" x=\"30.0\" y=\"202.0\" text-anchor=\"start\">5. higher blood pressure → more damage</text><line class=\"ax\" x1=\"220.0\" y1=\"212.0\" x2=\"220.0\" y2=\"223.0\"/><path class=\"ax\" d=\"M216.5,215.8 L220.0,223.0 L223.5,215.8\"/><rect class=\"shade2\" x=\"20.0\" y=\"224.0\" width=\"400.0\" height=\"30.0\" rx=\"8\"/><text class=\"\" x=\"30.0\" y=\"244.0\" text-anchor=\"start\">6. plaque ruptures → clot → heart attack or stroke</text><path class=\"c2 dash\" d=\"M424,197 C460,182 460,29 424,29\"/><text class=\"a2\" x=\"462.0\" y=\"118.0\" text-anchor=\"end\" style=\"font-size:11px\">positive</text><text class=\"a2\" x=\"462.0\" y=\"132.0\" text-anchor=\"end\" style=\"font-size:11px\">feedback</text></svg>",
      "cap": "Atherosclerosis as a chain of causes. Steps 4 and 5 feed each other."
     },
     {
      "t": "p",
      "x": "It starts with damage to the **endothelium** (the inner lining) of an artery, for example from high blood pressure or chemicals in cigarette smoke. White blood cells move in (an **inflammatory response**), and **LDL cholesterol** accumulates in the wall. Over time, calcium salts and fibrous tissue build up into a hard **atheroma** (plaque)."
     },
     {
      "t": "p",
      "x": "The atheroma narrows the **lumen** and makes the artery wall less elastic. Blood pressure rises, which damages more endothelium: **positive feedback**."
     },
     {
      "t": "p",
      "x": "If an atheroma breaks through the endothelium, the rough surface triggers the clotting cascade. A clot (**thrombus**) can block the artery. In a **coronary artery**, heart muscle beyond it is starved of oxygen and dies: a **heart attack** (myocardial infarction). In an artery to the brain, it causes a **stroke**."
     },
     {
      "t": "mis",
      "w": "An atheroma forms in the lumen of the artery, like a blockage in a pipe.",
      "r": "It forms **inside the artery wall**, under the endothelium, and bulges into the lumen."
     }
    ]
   },
   {
    "h": "Exam practice",
    "b": [
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Describe how an atheroma forms. [4]",
      "s": [
       "The endothelium of an artery is damaged (e.g. by high blood pressure or smoking).",
       "An inflammatory response: white blood cells move into the artery wall.",
       "Cholesterol (from LDL) builds up in the wall, along with calcium salts and fibrous tissue.",
       "This forms a hard plaque (atheroma) that narrows the lumen."
      ],
      "a": "Endothelial damage → inflammatory response → cholesterol, calcium salts and fibres build up → plaque narrows lumen"
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Explain how atherosclerosis in a coronary artery could lead to a myocardial infarction. [5]",
      "s": [
       "Atheroma narrows the lumen of the coronary artery, reducing blood flow to the heart muscle.",
       "If the atheroma ruptures the endothelium, platelets stick to the exposed surface and release thromboplastin.",
       "This triggers the cascade: prothrombin → thrombin, fibrinogen → fibrin, forming a clot (thrombus).",
       "The clot blocks the coronary artery, so heart muscle cells beyond it receive no oxygen (or glucose).",
       "Without oxygen they cannot respire aerobically and die: a myocardial infarction."
      ],
      "a": "Narrowing → rupture → clotting cascade → blockage → no oxygen to heart muscle → cells die"
     },
     {
      "t": "chk",
      "q": "Why does atherosclerosis tend to get worse over time?",
      "o": [
       "Narrowed arteries raise blood pressure, which damages more endothelium",
       "Fibrin dissolves the atheroma",
       "Veins develop atheromas too",
       "LDL removes cholesterol from the wall"
      ],
      "c": 0,
      "why": "Higher pressure causes more endothelial damage, so more atheroma: positive feedback."
     }
    ]
   }
  ],
  "sum": [
   "Clotting: damaged wall → platelets release thromboplastin → prothrombin → thrombin (Ca²⁺, vitamin K) → fibrinogen → fibrin mesh traps cells.",
   "Atheroma: endothelial damage → inflammation → LDL cholesterol, calcium salts and fibres in the wall → narrowed lumen.",
   "Positive feedback through raised blood pressure; rupture causes a clot.",
   "Blocked coronary artery → heart muscle starved of oxygen → myocardial infarction. Brain artery → stroke."
  ],
  "exam": "In the real papers: tested in 6 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 5 marks a paper when it comes up, often inside a longer question."
 },
 "bio-t1.7": {
  "mins": 20,
  "goal": "name the risk factors for cardiovascular disease and explain how each acts, tell correlation from causation, and evaluate a study the way examiners want.",
  "know": [
   "How an atheroma forms (previous lesson)."
  ],
  "parts": [
   {
    "h": "Risk factors, and how they act",
    "b": [
     {
      "t": "p",
      "x": "A **risk factor** is anything that increases the **probability** of developing a disease. It doesn't guarantee it."
     },
     {
      "t": "table",
      "head": [
       "Risk factor",
       "How it increases CVD risk"
      ],
      "rows": [
       [
        "High blood pressure",
        "damages the endothelium, starting atheroma formation"
       ],
       [
        "Smoking",
        "chemicals damage the endothelium; carbon monoxide reduces oxygen carried; nicotine raises blood pressure"
       ],
       [
        "High LDL cholesterol / diet high in saturated fat",
        "more cholesterol deposited in artery walls"
       ],
       [
        "Obesity and inactivity",
        "linked with high blood pressure, high LDL and type 2 diabetes"
       ],
       [
        "High salt intake",
        "raises blood pressure"
       ],
       [
        "Age, sex, genetics",
        "can't be changed: risk rises with age; men are at higher risk younger; some inherit high cholesterol"
       ]
      ]
     },
     {
      "t": "chk",
      "q": "Which pair are both risk factors that cannot be changed?",
      "o": [
       "Age and genetic inheritance",
       "Smoking and age",
       "Diet and sex",
       "Blood pressure and genetic inheritance"
      ],
      "c": 0,
      "why": "Age, sex and genes are fixed. Smoking, diet and (often) blood pressure can be changed."
     }
    ]
   },
   {
    "h": "Correlation is not causation",
    "b": [
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 260\" role=\"img\" aria-label=\"Scatter graph with a positive correlation: as cigarettes smoked per day increase, cases of cardiovascular disease increase, with a dashed line of best fit\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"234.0\" x2=\"404\" y2=\"234.0\"/><path class=\"ax\" d=\"M404,234.0 l-7,-4 M404,234.0 l-7,4\"/><line class=\"ax\" x1=\"26.0\" y1=\"242\" x2=\"26.0\" y2=\"16\"/><path class=\"ax\" d=\"M26.0,16 l-4,7 M26.0,16 l4,7\"/><text class=\"m\" x=\"404\" y=\"268.0\" text-anchor=\"end\">cigarettes per day (×5)</text><text class=\"m\" x=\"33.0\" y=\"22\">CVD cases (relative)</text><path class=\"c2 dash\" d=\"M37.0,204.4 L39.2,203.4 L41.4,202.5 L43.5,201.6 L45.7,200.7 L47.8,199.8 L50.0,198.9 L52.2,197.9 L54.3,197.0 L56.5,196.1 L58.7,195.2 L60.8,194.3 L63.0,193.4 L65.1,192.4 L67.3,191.5 L69.5,190.6 L71.6,189.7 L73.8,188.8 L76.0,187.9 L78.1,186.9 L80.3,186.0 L82.4,185.1 L84.6,184.2 L86.8,183.3 L88.9,182.4 L91.1,181.4 L93.3,180.5 L95.4,179.6 L97.6,178.7 L99.7,177.8 L101.9,176.9 L104.1,175.9 L106.2,175.0 L108.4,174.1 L110.5,173.2 L112.7,172.3 L114.9,171.4 L117.0,170.4 L119.2,169.5 L121.4,168.6 L123.5,167.7 L125.7,166.8 L127.8,165.9 L130.0,165.0 L132.2,164.0 L134.3,163.1 L136.5,162.2 L138.7,161.3 L140.8,160.4 L143.0,159.5 L145.1,158.5 L147.3,157.6 L149.5,156.7 L151.6,155.8 L153.8,154.9 L155.9,154.0 L158.1,153.0 L160.3,152.1 L162.4,151.2 L164.6,150.3 L166.8,149.4 L168.9,148.5 L171.1,147.5 L173.2,146.6 L175.4,145.7 L177.6,144.8 L179.7,143.9 L181.9,143.0 L184.1,142.0 L186.2,141.1 L188.4,140.2 L190.5,139.3 L192.7,138.4 L194.9,137.5 L197.0,136.5 L199.2,135.6 L201.4,134.7 L203.5,133.8 L205.7,132.9 L207.8,132.0 L210.0,131.0 L212.2,130.1 L214.3,129.2 L216.5,128.3 L218.6,127.4 L220.8,126.5 L223.0,125.5 L225.1,124.6 L227.3,123.7 L229.5,122.8 L231.6,121.9 L233.8,121.0 L235.9,120.0 L238.1,119.1 L240.3,118.2 L242.4,117.3 L244.6,116.4 L246.8,115.5 L248.9,114.5 L251.1,113.6 L253.2,112.7 L255.4,111.8 L257.6,110.9 L259.7,110.0 L261.9,109.0 L264.0,108.1 L266.2,107.2 L268.4,106.3 L270.5,105.4 L272.7,104.5 L274.9,103.5 L277.0,102.6 L279.2,101.7 L281.3,100.8 L283.5,99.9 L285.7,99.0 L287.8,98.0 L290.0,97.1 L292.2,96.2 L294.3,95.3 L296.5,94.4 L298.6,93.5 L300.8,92.5 L303.0,91.6 L305.1,90.7 L307.3,89.8 L309.5,88.9 L311.6,88.0 L313.8,87.0 L315.9,86.1 L318.1,85.2 L320.3,84.3 L322.4,83.4 L324.6,82.5 L326.7,81.5 L328.9,80.6 L331.1,79.7 L333.2,78.8 L335.4,77.9 L337.6,77.0 L339.7,76.1 L341.9,75.1 L344.0,74.2 L346.2,73.3 L348.4,72.4 L350.5,71.5 L352.7,70.6 L354.9,69.6 L357.0,68.7 L359.2,67.8 L361.3,66.9 L363.5,66.0 L365.7,65.1 L367.8,64.1 L370.0,63.2 L372.2,62.3 L374.3,61.4 L376.5,60.5 L378.6,59.6 L380.8,58.6 L383.0,57.7\"/><circle class=\"pt1\" cx=\"122.6\" cy=\"153.1\" r=\"4\"/><circle class=\"pt1\" cx=\"95.7\" cy=\"168.1\" r=\"4\"/><circle class=\"pt1\" cx=\"66.4\" cy=\"226.0\" r=\"4\"/><circle class=\"pt1\" cx=\"309.5\" cy=\"64.6\" r=\"4\"/><circle class=\"pt1\" cx=\"297.8\" cy=\"89.7\" r=\"4\"/><circle class=\"pt1\" cx=\"136.0\" cy=\"139.5\" r=\"4\"/><circle class=\"pt1\" cx=\"101.6\" cy=\"166.8\" r=\"4\"/><circle class=\"pt1\" cx=\"351.6\" cy=\"63.0\" r=\"4\"/><circle class=\"pt1\" cx=\"318.9\" cy=\"73.1\" r=\"4\"/><circle class=\"pt1\" cx=\"108.5\" cy=\"205.6\" r=\"4\"/><circle class=\"pt1\" cx=\"147.0\" cy=\"178.9\" r=\"4\"/><circle class=\"pt1\" cx=\"327.5\" cy=\"103.0\" r=\"4\"/><circle class=\"pt1\" cx=\"335.9\" cy=\"55.8\" r=\"4\"/><circle class=\"pt1\" cx=\"266.9\" cy=\"93.7\" r=\"4\"/><circle class=\"pt1\" cx=\"212.0\" cy=\"120.9\" r=\"4\"/><circle class=\"pt1\" cx=\"74.0\" cy=\"169.6\" r=\"4\"/><circle class=\"pt1\" cx=\"353.9\" cy=\"54.4\" r=\"4\"/><circle class=\"pt1\" cx=\"143.8\" cy=\"176.7\" r=\"4\"/><circle class=\"pt1\" cx=\"345.4\" cy=\"108.4\" r=\"4\"/><circle class=\"pt1\" cx=\"325.3\" cy=\"99.2\" r=\"4\"/><circle class=\"pt1\" cx=\"212.8\" cy=\"151.6\" r=\"4\"/><circle class=\"pt1\" cx=\"187.2\" cy=\"127.7\" r=\"4\"/><circle class=\"pt1\" cx=\"97.8\" cy=\"190.2\" r=\"4\"/><circle class=\"pt1\" cx=\"58.7\" cy=\"162.9\" r=\"4\"/><circle class=\"pt1\" cx=\"59.7\" cy=\"205.4\" r=\"4\"/><circle class=\"pt1\" cx=\"221.5\" cy=\"137.0\" r=\"4\"/></svg>",
      "cap": "An illustrative positive correlation. It shows that the two change together, not why."
     },
     {
      "t": "p",
      "x": "A **correlation** means two variables change together. It doesn't show that one **causes** the other. A third, **confounding variable** might cause both: people who smoke more might also exercise less."
     },
     {
      "t": "key",
      "x": "To argue causation you need: a **plausible mechanism** (e.g. chemicals in smoke damage the endothelium) **and** evidence from well-controlled studies where other variables are controlled, ideally with experiments."
     },
     {
      "t": "mis",
      "w": "The graph proves smoking causes CVD.",
      "r": "The graph shows a positive correlation. Causation needs a mechanism and controlled evidence.",
      "why": "Use the word 'correlation' when you describe a graph, and only claim cause when the question gives you the evidence for it."
     }
    ]
   },
   {
    "h": "Evaluating a study",
    "b": [
     {
      "t": "list",
      "x": [
       "**Sample size**: large samples reduce the effect of chance and outliers.",
       "**Representative sample**: matches the population you want to draw conclusions about (age, sex, ethnicity).",
       "**Control of other variables**: age, smoking, diet and so on matched or accounted for.",
       "**Control group** and, for drugs, **placebo** and **double-blind** design.",
       "**Repeatability and peer review**: has it been replicated, and checked by other scientists?",
       "**Funding**: could the funder bias the work?"
      ]
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "A study of 200 men aged 50 to 60 found that those who drank more coffee had higher rates of CVD. Give two reasons why this study does not show that coffee causes CVD. [2]",
      "s": [
       "It shows a correlation only; a confounding variable (e.g. coffee drinkers smoke more) may explain it.",
       "The sample is small and only men aged 50 to 60, so it is not representative of the whole population."
      ],
      "a": "Correlation with possible confounding variables; small, unrepresentative sample"
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Evaluate the claim that 'high blood pressure causes CVD', given that large studies show a strong positive correlation between blood pressure and CVD. [4]",
      "s": [
       "Support: the correlation is strong and comes from large studies, so it's unlikely to be chance.",
       "Support: there is a plausible mechanism: high pressure damages the endothelium, which starts atheroma formation.",
       "Against: correlation alone doesn't prove causation; confounding variables (obesity, smoking, diet) are linked to both.",
       "Judgement: with a mechanism and consistent large studies (and drug trials showing lowering blood pressure reduces CVD), a causal link is well supported, but it's one of several interacting risk factors."
      ],
      "a": "For: strong correlation, large samples, mechanism. Against: confounders. Conclude with a judgement."
     },
     {
      "t": "mis",
      "w": "'The study is unreliable.'",
      "r": "Say **why**: 'the sample of 20 is too small' or 'smoking was not controlled'.",
      "why": "Vague evaluation scores nothing."
     },
     {
      "t": "chk",
      "q": "A study finds that people who eat more oily fish have less CVD. Which is the best explanation of why this does not prove fish prevents CVD?",
      "o": [
       "People who eat more fish may also differ in other ways, such as exercising more or smoking less",
       "Fish contains unsaturated fat",
       "The correlation is positive",
       "CVD has only genetic causes"
      ],
      "c": 0,
      "why": "That's a confounding variable. The correlation here is negative (more fish, less CVD), and it still doesn't prove cause."
     }
    ]
   }
  ],
  "sum": [
   "Risk factors raise the probability of CVD; know how each one acts (most damage the endothelium or raise LDL or blood pressure).",
   "Correlation ≠ causation: look for confounding variables and a mechanism.",
   "Evaluate studies on sample size, representativeness, controlled variables, control groups, repeats, peer review and funding."
  ],
  "exam": "In the real papers: tested in 5 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 7 marks a paper when it comes up, often inside a longer question."
 },
 "bio-t1.8": {
  "mins": 20,
  "goal": "calculate energy budgets, BMI and waist-to-hip ratio and interpret them, and explain what LDL and HDL do and why their levels matter.",
  "know": [
   "Triglycerides and saturated fats (lipids lesson).",
   "Atheroma formation."
  ],
  "parts": [
   {
    "h": "Energy budgets",
    "b": [
     {
      "t": "p",
      "x": "Your **energy budget** compares energy in (food) with energy out (your **basal metabolic rate**, the energy to stay alive at rest, plus physical activity)."
     },
     {
      "t": "key",
      "x": "Energy in > energy out: the extra is stored, mostly as fat, and mass increases. Energy in < energy out: stores are used and mass decreases."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "A person takes in 10 500 kJ a day. Their basal metabolic rate uses 7 200 kJ a day and their activity uses 2 600 kJ a day. Each gram of stored fat represents 37 kJ. Calculate the mass of fat they would store in 30 days, to the nearest gram.",
      "s": [
       "Energy out per day = 7 200 + 2 600 = 9 800 kJ.",
       "Surplus per day = 10 500 − 9 800 = 700 kJ.",
       "Over 30 days: 700 × 30 = 21 000 kJ.",
       "Mass of fat = 21 000 ÷ 37 = 567.6 g, so 568 g."
      ],
      "a": "568 g"
     }
    ]
   },
   {
    "h": "BMI and waist-to-hip ratio",
    "b": [
     {
      "t": "key",
      "x": "**BMI = mass (kg) ÷ height² (m²)**. Roughly: under 18.5 underweight; 18.5 to 24.9 healthy; 25 to 29.9 overweight; 30 or more obese. **Waist-to-hip ratio = waist ÷ hip** (same units)."
     },
     {
      "t": "chk",
      "q": "A man has a mass of 85 kg and a height of 1.75 m. Calculate his BMI to 1 decimal place.",
      "v": [
       27.8
      ],
      "a": "27.8",
      "why": "BMI = 85 ÷ 1.75² = 85 ÷ 3.0625 = 27.76, so 27.8 (overweight). Square the height first.",
      "hint": "a number to 1 decimal place",
      "tol": 0.0005
     },
     {
      "t": "p",
      "x": "BMI doesn't distinguish muscle from fat: a muscular athlete can have a high BMI. **Waist-to-hip ratio** measures where fat is stored. Fat around the abdomen (a high ratio) is more strongly linked to CVD than fat on the hips."
     },
     {
      "t": "chk",
      "q": "Calculate the waist-to-hip ratio for a waist of 94 cm and hips of 102 cm, to 2 decimal places.",
      "v": [
       0.92
      ],
      "a": "0.92",
      "why": "94 ÷ 102 = 0.9216, so 0.92. It has no units, because they cancel.",
      "hint": "a number to 2 decimal places",
      "tol": 0.0005
     },
     {
      "t": "mis",
      "w": "BMI is a perfect measure of body fat.",
      "r": "BMI uses mass and height only, so it can't tell muscle from fat or show where fat is."
     }
    ]
   },
   {
    "h": "Cholesterol, LDL and HDL",
    "b": [
     {
      "t": "p",
      "x": "Cholesterol is insoluble in water, so it's carried in the blood inside **lipoproteins**: combinations of lipid and protein."
     },
     {
      "t": "table",
      "head": [
       "",
       "LDL (low-density lipoprotein)",
       "HDL (high-density lipoprotein)"
      ],
      "rows": [
       [
        "Composition",
        "more lipid, less protein",
        "more protein, less lipid"
       ],
       [
        "Job",
        "carries cholesterol **from the liver to body cells**",
        "carries cholesterol **from body tissues to the liver** for removal or recycling"
       ],
       [
        "High levels",
        "linked to atheroma and higher CVD risk",
        "linked to lower CVD risk"
       ]
      ]
     },
     {
      "t": "p",
      "x": "Diets high in saturated fat tend to raise LDL; unsaturated fats tend to lower LDL and may raise HDL. A high ratio of LDL to HDL is the warning sign."
     },
     {
      "t": "mis",
      "w": "HDL is 'good cholesterol'.",
      "r": "HDL carries cholesterol away from tissues to the liver, where it is removed.",
      "why": "Examiners want what it **does**, not a label."
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Explain why a high ratio of LDL to HDL in the blood is linked to an increased risk of CVD. [3]",
      "s": [
       "LDL carries cholesterol to body cells; when there is a lot of it, more cholesterol is deposited in artery walls, forming atheroma.",
       "HDL removes cholesterol from tissues and takes it to the liver.",
       "So high LDL with low HDL means more cholesterol is deposited and less removed, increasing atheroma formation and CVD risk."
      ],
      "a": "More deposited by LDL, less removed by HDL → more atheroma"
     }
    ]
   }
  ],
  "sum": [
   "Energy in > energy out → mass gain (stored as fat); calculate surplus × days, then convert.",
   "BMI = mass ÷ height²; waist-to-hip ratio = waist ÷ hip. BMI ignores where fat is and muscle.",
   "LDL: more lipid, cholesterol to cells, high levels linked to atheroma. HDL: more protein, cholesterol to the liver, protective."
  ],
  "exam": "In the real papers: tested in 6 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 4 marks a paper when it comes up, often inside a longer question."
 },
 "bio-t1.9": {
  "mins": 15,
  "goal": "explain how antihypertensives, statins, anticoagulants and platelet inhibitors reduce CVD risk, give a risk of each, and write a balanced 'evaluate' answer.",
  "know": [
   "Atheroma formation and the clotting cascade.",
   "LDL and HDL."
  ],
  "parts": [
   {
    "h": "Four kinds of treatment",
    "b": [
     {
      "t": "table",
      "head": [
       "Drug",
       "How it helps",
       "Risks"
      ],
      "rows": [
       [
        "Antihypertensives (diuretics, beta blockers, ACE inhibitors, calcium channel blockers)",
        "lower blood pressure, so less endothelial damage and less atheroma",
        "dizziness, fainting (pressure too low), tiredness, other side effects"
       ],
       [
        "Statins",
        "inhibit an enzyme the liver uses to make cholesterol, lowering LDL, so less atheroma",
        "muscle pain, digestive problems, rarely liver damage"
       ],
       [
        "Anticoagulants (e.g. warfarin, heparin)",
        "reduce clotting, so fewer clots blocking arteries",
        "excessive bleeding, e.g. after an injury"
       ],
       [
        "Platelet inhibitors (e.g. aspirin, clopidogrel)",
        "stop platelets sticking, so fewer clots",
        "bleeding; aspirin can irritate the stomach"
       ]
      ]
     }
    ]
   },
   {
    "h": "Matching the drug to the problem",
    "b": [
     {
      "t": "p",
      "x": "Link each drug to the **step** it targets: antihypertensives and statins act on atheroma formation; anticoagulants and platelet inhibitors act on clotting. None of them removes existing atheroma or cures CVD: they **reduce risk**."
     },
     {
      "t": "chk",
      "q": "A patient has a high blood LDL concentration. Which drug targets this most directly?",
      "o": [
       "A statin",
       "An anticoagulant",
       "A platelet inhibitor",
       "A beta blocker"
      ],
      "c": 0,
      "why": "Statins lower LDL by reducing cholesterol synthesis in the liver."
     }
    ]
   },
   {
    "h": "Writing an 'evaluate' answer",
    "b": [
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Evaluate the use of statins to reduce the risk of CVD. [4]",
      "s": [
       "Benefit: statins lower blood LDL cholesterol, so less cholesterol is deposited in artery walls and fewer atheromas form.",
       "Benefit: large trials show lower rates of heart attack and stroke in people taking them.",
       "Risk: side effects such as muscle pain or, rarely, liver damage; they must be taken long term.",
       "Judgement: for people at high risk the benefits usually outweigh the risks, but statins should be combined with diet and lifestyle changes, as they don't cure CVD."
      ],
      "a": "Benefits, risks, then a judgement"
     },
     {
      "t": "mis",
      "w": "An evaluate answer can list only the benefits.",
      "r": "You need benefits **and** risks **and** a conclusion.",
      "why": "Without the judgement, the top mark is out of reach."
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Suggest why a doctor might not prescribe an anticoagulant to a patient who plays rugby. [2]",
      "s": [
       "Anticoagulants reduce the blood's ability to clot.",
       "Rugby involves frequent knocks and injuries, so the patient would be at risk of excessive bleeding, including internal bleeding."
      ],
      "a": "Reduced clotting + high injury risk → dangerous bleeding"
     },
     {
      "t": "chk",
      "q": "How do platelet inhibitors such as aspirin reduce the risk of a heart attack?",
      "o": [
       "They stop platelets sticking together, so clots are less likely to form",
       "They lower LDL cholesterol",
       "They lower blood pressure by removing water",
       "They dissolve atheromas"
      ],
      "c": 0,
      "why": "Fewer platelets clumping means less thromboplastin released and fewer clots. They don't remove atheroma."
     }
    ]
   }
  ],
  "sum": [
   "Antihypertensives lower blood pressure; statins lower LDL: both reduce atheroma.",
   "Anticoagulants and platelet inhibitors reduce clotting: risk of bleeding.",
   "Drugs reduce risk but don't cure; evaluate = benefits + risks + judgement."
  ],
  "exam": "In the real papers: tested in 5 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 2 marks a paper when it comes up, often inside a longer question."
 },
 "bio-t1.12": {
  "mins": 15,
  "goal": "explain how antioxidants might reduce CVD risk, judge dietary studies, calculate relative risk, and explain why people misjudge risks.",
  "know": [
   "Evaluating studies and correlation (risk factors lesson)."
  ],
  "parts": [
   {
    "h": "Antioxidants",
    "b": [
     {
      "t": "p",
      "x": "**Free radicals** are reactive molecules that can damage cells, including the endothelium of arteries. **Antioxidants** (vitamins C and E, and polyphenols in fruit and vegetables) react with free radicals and make them harmless, so they **may** reduce endothelial damage and therefore atheroma."
     },
     {
      "t": "p",
      "x": "The word 'may' matters. Evidence from **observational studies** (people who eat more fruit have less CVD) is correlation. Some **randomised controlled trials** of antioxidant supplements have not shown the same benefit, which suggests confounding variables: people who eat more fruit often exercise more and smoke less."
     },
     {
      "t": "mis",
      "w": "Antioxidants have been proven to prevent CVD.",
      "r": "They may reduce the risk; the evidence is mixed and much of it is correlation.",
      "why": "Use cautious words: 'may', 'is linked to', 'suggests'."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Describe how you would design a trial to test whether a vitamin C supplement reduces the risk of CVD. [4]",
      "s": [
       "Use a large sample, randomly split into two groups matched for age, sex, smoking, diet and existing health.",
       "One group takes the vitamin C supplement; the other takes an identical-looking placebo.",
       "Make it double-blind: neither participants nor researchers know who has which.",
       "Follow both groups for several years and compare the number of CVD cases, using a statistical test to see if any difference is significant."
      ],
      "a": "Large, matched, randomised; placebo; double-blind; long follow-up; compare incidence statistically"
     }
    ]
   },
   {
    "h": "Relative risk and risk perception",
    "b": [
     {
      "t": "key",
      "x": "**Relative risk** = risk in the exposed group ÷ risk in the unexposed group. A relative risk of 2 means twice as likely."
     },
     {
      "t": "chk",
      "q": "In a study, 30 in every 1000 smokers and 12 in every 1000 non-smokers developed CVD. Calculate the relative risk for smokers.",
      "v": [
       2.5
      ],
      "a": "2.5",
      "why": "Risk for smokers = 30 ÷ 1000 = 0.030; for non-smokers = 12 ÷ 1000 = 0.012. 0.030 ÷ 0.012 = 2.5, so smokers are 2.5 times as likely to develop CVD.",
      "hint": "a number"
     },
     {
      "t": "p",
      "x": "People often **misjudge** risk. They overestimate risks that are rare, dramatic, new or out of their control (a plane crash) and underestimate common, familiar risks they choose (smoking, poor diet, inactivity). Optimism ('it won't happen to me') and media coverage add to this."
     },
     {
      "t": "chk",
      "q": "Why might a smoker think their risk of CVD is lower than it really is?",
      "o": [
       "Familiar, voluntary risks tend to be underestimated",
       "Smoking has no effect on blood pressure",
       "Relative risk only applies to non-smokers",
       "Rare risks are always underestimated"
      ],
      "c": 0,
      "why": "People underestimate risks they are used to and choose to take."
     }
    ]
   },
   {
    "h": "Exam practice",
    "b": [
     {
      "t": "ex",
      "lvl": "A*",
      "q": "A newspaper reports: 'Vitamin E pills prevent heart disease', based on a study that found people with higher vitamin E intake had less CVD. Evaluate this claim. [4]",
      "s": [
       "There is a plausible mechanism: vitamin E is an antioxidant that could reduce free-radical damage to the endothelium.",
       "But the study shows only a correlation; people with higher vitamin E intake may also have healthier lifestyles (confounding variables).",
       "The study measured dietary intake, not pills; a supplement may not have the same effect.",
       "A large randomised, double-blind, placebo-controlled trial of the pills would be needed before the claim is justified."
      ],
      "a": "Mechanism is plausible, but correlation + confounders + diet ≠ pills → needs a controlled trial"
     }
    ]
   }
  ],
  "sum": [
   "Antioxidants neutralise free radicals and may reduce endothelial damage; evidence is mixed.",
   "Relative risk = risk in exposed ÷ risk in unexposed.",
   "People underestimate familiar, voluntary risks and overestimate rare, dramatic ones."
  ],
  "exam": "In the real papers: tested in 4 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 6 marks a paper when it comes up, often inside a longer question."
 },
 "bio-t1.10": {
  "mins": 20,
  "goal": "describe core practicals 1 and 2 well enough to plan them, explain how colour standards make the sugar and starch tests semi-quantitative, and calculate vitamin C content from DCPIP results.",
  "know": [
   "Reducing sugars include glucose and maltose (carbohydrates lesson).",
   "Independent, dependent and control variables."
  ],
  "parts": [
   {
    "h": "Core practical 1: sugars and starch with colour standards",
    "b": [
     {
      "t": "p",
      "x": "**Benedict's test** for reducing sugars: add an equal volume of Benedict's reagent to the sample and heat in a water bath (about 80 to 90 °C) for a fixed time. Copper(II) ions are reduced to a brick-red precipitate of copper(I) oxide. The colour goes from **blue → green → yellow → orange → brick red** as the sugar concentration rises."
     },
     {
      "t": "p",
      "x": "**Iodine test** for starch: add iodine in potassium iodide solution. Orange-brown turns **blue-black** if starch is present; a deeper colour means more starch."
     },
     {
      "t": "p",
      "x": "On their own these tests are **qualitative** (is it there?). To make them **semi-quantitative** (roughly how much?), make **colour standards**: a dilution series of known concentrations (e.g. 0, 0.1, 0.25, 0.5, 1.0% glucose), test each in exactly the same way, then match the unknown to the nearest standard."
     },
     {
      "t": "key",
      "x": "Control: same volumes of sample and reagent, same temperature and heating time, same lighting and the same observer, or use a **colorimeter** for an objective reading (after filtering off the precipitate, less blue remaining means more sugar)."
     },
     {
      "t": "chk",
      "q": "Why must the unknown and the standards be heated for the same time?",
      "o": [
       "The colour keeps developing with heating time, so a fair comparison needs equal times",
       "Benedict's reagent only works after exactly 5 minutes",
       "Heating destroys the starch",
       "To stop the iodine evaporating"
      ],
      "c": 0,
      "why": "The amount of precipitate depends on heating time as well as concentration, so time must be controlled."
     }
    ]
   },
   {
    "h": "Core practical 2: vitamin C with DCPIP",
    "b": [
     {
      "t": "p",
      "x": "**DCPIP** is a blue dye decolourised by vitamin C. Put a fixed volume (e.g. 1 cm³) of DCPIP in a tube and add vitamin C solution drop by drop from a burette or syringe, swirling, until the blue **just disappears**. Do it first with a **standard** of known vitamin C concentration, then with the food or drink."
     },
     {
      "t": "key",
      "x": "A fixed amount of DCPIP needs a fixed **amount** of vitamin C. So: **concentration in sample = (volume of standard ÷ volume of sample) × concentration of standard**. The more sample you need, the less vitamin C it contains."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "1 cm³ of DCPIP was decolourised by 2.5 cm³ of a 1.0 mg cm⁻³ vitamin C standard, and by 10.0 cm³ of orange juice. Calculate the vitamin C concentration of the juice.",
      "s": [
       "Amount of vitamin C needed to decolourise 1 cm³ DCPIP = 2.5 cm³ × 1.0 mg cm⁻³ = 2.5 mg.",
       "The juice supplied this 2.5 mg in 10.0 cm³.",
       "Concentration = 2.5 mg ÷ 10.0 cm³ = 0.25 mg cm⁻³."
      ],
      "a": "0.25 mg cm⁻³"
     },
     {
      "t": "chk",
      "q": "1 cm³ of DCPIP needed 4.0 cm³ of a 0.50 mg cm⁻³ standard, and 1.6 cm³ of a fruit drink. Calculate the vitamin C concentration of the drink in mg cm⁻³.",
      "v": [
       1.25
      ],
      "a": "1.25 mg cm⁻³",
      "why": "Vitamin C needed = 4.0 × 0.50 = 2.0 mg. Drink: 2.0 mg ÷ 1.6 cm³ = 1.25 mg cm⁻³. Less drink was needed than standard, so it is more concentrated, which fits.",
      "hint": "a number in mg cm⁻³"
     },
     {
      "t": "mis",
      "w": "Needing more juice means the juice has more vitamin C.",
      "r": "It's the opposite: needing more juice means each cm³ has less vitamin C.",
      "why": "Check your answer makes sense this way round."
     }
    ]
   },
   {
    "h": "Planning and evaluating",
    "b": [
     {
      "t": "ex",
      "lvl": "A*",
      "q": "A student found that fresh orange juice needed 8.2 cm³ but juice left open overnight needed 11.4 cm³ to decolourise 1 cm³ of DCPIP. Explain this result and suggest two improvements to make the comparison valid. [4]",
      "s": [
       "The overnight juice needed more volume, so it had a lower vitamin C concentration.",
       "Vitamin C is oxidised over time when exposed to air (and by heat or light), so some was destroyed overnight.",
       "Improvement: repeat each titration at least three times and calculate a mean, discarding anomalies.",
       "Improvement: keep other variables constant: same DCPIP volume and concentration, same temperature, judge the end point against a white tile (or use a colorimeter)."
      ],
      "a": "Less vitamin C (oxidised overnight); repeats with a mean; control DCPIP, temperature and end-point judging"
     },
     {
      "t": "chk",
      "q": "Why is the end point judged against a white background?",
      "o": [
       "It makes the disappearance of the blue colour easier to see consistently",
       "White light reacts with DCPIP",
       "It keeps the temperature constant",
       "It stops vitamin C oxidising"
      ],
      "c": 0,
      "why": "A consistent background reduces error in deciding when the blue has just gone."
     }
    ]
   }
  ],
  "sum": [
   "Benedict's (heat, blue → brick red) and iodine (orange-brown → blue-black) become semi-quantitative with colour standards of known concentration.",
   "Control volumes, temperature, time and observation; a colorimeter is more objective.",
   "DCPIP: concentration = (standard volume ÷ sample volume) × standard concentration. More sample needed = less vitamin C."
  ],
  "exam": "In the real papers: tested in 2 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 5 marks a paper when it comes up, often inside a longer question."
 },
 "bio-t1.11": {
  "mins": 25,
  "goal": "explain the shape of the oxygen dissociation curve, use it to explain loading in the lungs and unloading in tissues, and explain the Bohr effect and fetal haemoglobin, including calculations of oxygen released.",
  "know": [
   "Protein quaternary structure (Topic 2 covers it in depth; here, just: four chains).",
   "Partial pressure means how much of a gas is present (kPa)."
  ],
  "parts": [
   {
    "h": "Haemoglobin and cooperative binding",
    "b": [
     {
      "t": "p",
      "x": "**Haemoglobin** is a globular protein with **four polypeptide chains**, each holding a **haem group** with an iron(II) ion. Each haem binds one O₂, so one haemoglobin carries up to **four** oxygen molecules."
     },
     {
      "t": "p",
      "x": "Binding is **cooperative**: once the first O₂ binds, the shape of the molecule changes, making it **easier** for the next ones to bind. That's why the curve below is S-shaped (sigmoid) rather than a smooth bend."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 440 324\" role=\"img\" aria-label=\"Oxygen dissociation curves: S-shaped curve of haemoglobin saturation against partial pressure of oxygen, almost fully saturated at lung pO2 and much less saturated at tissue pO2\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"254.0\" x2=\"424\" y2=\"254.0\"/><path class=\"ax\" d=\"M424,254.0 l-7,-4 M424,254.0 l-7,4\"/><line class=\"ax\" x1=\"26.0\" y1=\"262\" x2=\"26.0\" y2=\"16\"/><path class=\"ax\" d=\"M26.0,16 l-4,7 M26.0,16 l4,7\"/><text class=\"m\" x=\"424\" y=\"288.0\" text-anchor=\"end\">pO₂ / kPa</text><text class=\"m\" x=\"33.0\" y=\"22\">% saturation</text><line class=\"ax\" x1=\"81.4\" y1=\"250.0\" x2=\"81.4\" y2=\"258.0\"/><text class=\"m\" x=\"81.4\" y=\"271.0\" text-anchor=\"middle\">2</text><line class=\"ax\" x1=\"136.9\" y1=\"250.0\" x2=\"136.9\" y2=\"258.0\"/><text class=\"m\" x=\"136.9\" y=\"271.0\" text-anchor=\"middle\">4</text><line class=\"ax\" x1=\"192.3\" y1=\"250.0\" x2=\"192.3\" y2=\"258.0\"/><text class=\"m\" x=\"192.3\" y=\"271.0\" text-anchor=\"middle\">6</text><line class=\"ax\" x1=\"247.7\" y1=\"250.0\" x2=\"247.7\" y2=\"258.0\"/><text class=\"m\" x=\"247.7\" y=\"271.0\" text-anchor=\"middle\">8</text><line class=\"ax\" x1=\"303.1\" y1=\"250.0\" x2=\"303.1\" y2=\"258.0\"/><text class=\"m\" x=\"303.1\" y=\"271.0\" text-anchor=\"middle\">10</text><line class=\"ax\" x1=\"358.6\" y1=\"250.0\" x2=\"358.6\" y2=\"258.0\"/><text class=\"m\" x=\"358.6\" y=\"271.0\" text-anchor=\"middle\">12</text><line class=\"ax\" x1=\"22.0\" y1=\"199.7\" x2=\"30.0\" y2=\"199.7\"/><text class=\"m\" x=\"19.0\" y=\"203.7\" text-anchor=\"end\">25</text><line class=\"ax\" x1=\"22.0\" y1=\"145.4\" x2=\"30.0\" y2=\"145.4\"/><text class=\"m\" x=\"19.0\" y=\"149.4\" text-anchor=\"end\">50</text><line class=\"ax\" x1=\"22.0\" y1=\"91.1\" x2=\"30.0\" y2=\"91.1\"/><text class=\"m\" x=\"19.0\" y=\"95.1\" text-anchor=\"end\">75</text><line class=\"ax\" x1=\"22.0\" y1=\"36.9\" x2=\"30.0\" y2=\"36.9\"/><text class=\"m\" x=\"19.0\" y=\"40.9\" text-anchor=\"end\">100</text><path class=\"c1\" d=\"M26.0,254.0 L28.4,254.0 L30.9,253.9 L33.3,253.8 L35.7,253.6 L38.1,253.2 L40.5,252.7 L43.0,252.1 L45.4,251.2 L47.8,250.2 L50.2,249.0 L52.7,247.5 L55.1,245.9 L57.5,244.0 L60.0,242.0 L62.4,239.6 L64.8,237.1 L67.2,234.4 L69.7,231.5 L72.1,228.3 L74.5,225.0 L76.9,221.6 L79.3,218.0 L81.8,214.2 L84.2,210.3 L86.6,206.4 L89.1,202.3 L91.5,198.2 L93.9,194.0 L96.3,189.8 L98.8,185.6 L101.2,181.4 L103.6,177.2 L106.0,173.0 L108.5,168.9 L110.9,164.8 L113.3,160.8 L115.7,156.8 L118.2,152.9 L120.6,149.1 L123.0,145.4 L125.4,141.8 L127.9,138.3 L130.3,134.9 L132.7,131.5 L135.1,128.3 L137.6,125.2 L140.0,122.2 L142.4,119.2 L144.8,116.4 L147.2,113.7 L149.7,111.0 L152.1,108.5 L154.5,106.1 L156.9,103.7 L159.4,101.4 L161.8,99.2 L164.2,97.1 L166.7,95.1 L169.1,93.2 L171.5,91.3 L173.9,89.5 L176.3,87.8 L178.8,86.1 L181.2,84.5 L183.6,83.0 L186.1,81.5 L188.5,80.1 L190.9,78.7 L193.3,77.4 L195.8,76.1 L198.2,74.9 L200.6,73.7 L203.0,72.6 L205.4,71.5 L207.9,70.5 L210.3,69.5 L212.7,68.5 L215.2,67.6 L217.6,66.7 L220.0,65.8 L222.4,65.0 L224.8,64.2 L227.3,63.4 L229.7,62.7 L232.1,61.9 L234.5,61.3 L237.0,60.6 L239.4,59.9 L241.8,59.3 L244.2,58.7 L246.7,58.1 L249.1,57.6 L251.5,57.0 L254.0,56.5 L256.4,56.0 L258.8,55.5 L261.2,55.1 L263.6,54.6 L266.1,54.2 L268.5,53.7 L270.9,53.3 L273.4,52.9 L275.8,52.5 L278.2,52.2 L280.6,51.8 L283.1,51.4 L285.5,51.1 L287.9,50.8 L290.3,50.4 L292.8,50.1 L295.2,49.8 L297.6,49.5 L300.0,49.3 L302.4,49.0 L304.9,48.7 L307.3,48.5 L309.7,48.2 L312.1,48.0 L314.6,47.7 L317.0,47.5 L319.4,47.3 L321.9,47.0 L324.3,46.8 L326.7,46.6 L329.1,46.4 L331.6,46.2 L334.0,46.0 L336.4,45.9 L338.8,45.7 L341.2,45.5 L343.7,45.3 L346.1,45.2 L348.5,45.0 L350.9,44.9 L353.4,44.7 L355.8,44.5 L358.2,44.4 L360.6,44.3 L363.1,44.1 L365.5,44.0 L367.9,43.9 L370.4,43.7 L372.8,43.6 L375.2,43.5 L377.6,43.4 L380.1,43.2 L382.5,43.1 L384.9,43.0 L387.3,42.9 L389.8,42.8 L392.2,42.7 L394.6,42.6 L397.0,42.5 L399.4,42.4 L401.9,42.3 L404.3,42.2 L406.7,42.1 L409.1,42.1 L411.6,42.0 L414.0,41.9\"/><line class=\"asy\" x1=\"386.3\" y1=\"20\" x2=\"386.3\" y2=\"260\"/><line class=\"asy\" x1=\"98.1\" y1=\"20\" x2=\"98.1\" y2=\"260\"/><text class=\"m\" x=\"382.3\" y=\"28.2\" text-anchor=\"end\">lungs</text><text class=\"m\" x=\"104.1\" y=\"241.0\" text-anchor=\"start\">respiring tissue</text><line class=\"c1\" x1=\"26\" y1=\"302\" x2=\"48\" y2=\"302\"/><text x=\"54\" y=\"307\">adult haemoglobin</text></svg>",
      "cap": "A schematic dissociation curve. Near the lungs' pO₂ haemoglobin is almost fully saturated; at tissue pO₂ it is much less saturated, so oxygen has been released."
     },
     {
      "t": "key",
      "x": "High pO₂ (lungs): haemoglobin **loads** oxygen and becomes nearly saturated. Low pO₂ (respiring tissue): oxyhaemoglobin **unloads** (dissociates). The **steep middle** of the curve means a small drop in pO₂ releases a lot of oxygen."
     }
    ]
   },
   {
    "h": "The Bohr effect",
    "b": [
     {
      "t": "p",
      "x": "Actively respiring tissue produces more **CO₂**. More CO₂ **lowers haemoglobin's affinity** for oxygen, which shifts the curve **to the right**. At the same pO₂, haemoglobin is less saturated, so **more oxygen is unloaded** exactly where it's needed."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 440 364\" role=\"img\" aria-label=\"Oxygen dissociation curves: S-shaped curve of haemoglobin saturation against partial pressure of oxygen, almost fully saturated at lung pO2 and much less saturated at tissue pO2; with more carbon dioxide the curve shifts right; fetal haemoglobin's curve is to the left\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"254.0\" x2=\"424\" y2=\"254.0\"/><path class=\"ax\" d=\"M424,254.0 l-7,-4 M424,254.0 l-7,4\"/><line class=\"ax\" x1=\"26.0\" y1=\"262\" x2=\"26.0\" y2=\"16\"/><path class=\"ax\" d=\"M26.0,16 l-4,7 M26.0,16 l4,7\"/><text class=\"m\" x=\"424\" y=\"288.0\" text-anchor=\"end\">pO₂ / kPa</text><text class=\"m\" x=\"33.0\" y=\"22\">% saturation</text><line class=\"ax\" x1=\"81.4\" y1=\"250.0\" x2=\"81.4\" y2=\"258.0\"/><text class=\"m\" x=\"81.4\" y=\"271.0\" text-anchor=\"middle\">2</text><line class=\"ax\" x1=\"136.9\" y1=\"250.0\" x2=\"136.9\" y2=\"258.0\"/><text class=\"m\" x=\"136.9\" y=\"271.0\" text-anchor=\"middle\">4</text><line class=\"ax\" x1=\"192.3\" y1=\"250.0\" x2=\"192.3\" y2=\"258.0\"/><text class=\"m\" x=\"192.3\" y=\"271.0\" text-anchor=\"middle\">6</text><line class=\"ax\" x1=\"247.7\" y1=\"250.0\" x2=\"247.7\" y2=\"258.0\"/><text class=\"m\" x=\"247.7\" y=\"271.0\" text-anchor=\"middle\">8</text><line class=\"ax\" x1=\"303.1\" y1=\"250.0\" x2=\"303.1\" y2=\"258.0\"/><text class=\"m\" x=\"303.1\" y=\"271.0\" text-anchor=\"middle\">10</text><line class=\"ax\" x1=\"358.6\" y1=\"250.0\" x2=\"358.6\" y2=\"258.0\"/><text class=\"m\" x=\"358.6\" y=\"271.0\" text-anchor=\"middle\">12</text><line class=\"ax\" x1=\"22.0\" y1=\"199.7\" x2=\"30.0\" y2=\"199.7\"/><text class=\"m\" x=\"19.0\" y=\"203.7\" text-anchor=\"end\">25</text><line class=\"ax\" x1=\"22.0\" y1=\"145.4\" x2=\"30.0\" y2=\"145.4\"/><text class=\"m\" x=\"19.0\" y=\"149.4\" text-anchor=\"end\">50</text><line class=\"ax\" x1=\"22.0\" y1=\"91.1\" x2=\"30.0\" y2=\"91.1\"/><text class=\"m\" x=\"19.0\" y=\"95.1\" text-anchor=\"end\">75</text><line class=\"ax\" x1=\"22.0\" y1=\"36.9\" x2=\"30.0\" y2=\"36.9\"/><text class=\"m\" x=\"19.0\" y=\"40.9\" text-anchor=\"end\">100</text><path class=\"c1\" d=\"M26.0,254.0 L28.4,254.0 L30.9,253.9 L33.3,253.8 L35.7,253.6 L38.1,253.2 L40.5,252.7 L43.0,252.1 L45.4,251.2 L47.8,250.2 L50.2,249.0 L52.7,247.5 L55.1,245.9 L57.5,244.0 L60.0,242.0 L62.4,239.6 L64.8,237.1 L67.2,234.4 L69.7,231.5 L72.1,228.3 L74.5,225.0 L76.9,221.6 L79.3,218.0 L81.8,214.2 L84.2,210.3 L86.6,206.4 L89.1,202.3 L91.5,198.2 L93.9,194.0 L96.3,189.8 L98.8,185.6 L101.2,181.4 L103.6,177.2 L106.0,173.0 L108.5,168.9 L110.9,164.8 L113.3,160.8 L115.7,156.8 L118.2,152.9 L120.6,149.1 L123.0,145.4 L125.4,141.8 L127.9,138.3 L130.3,134.9 L132.7,131.5 L135.1,128.3 L137.6,125.2 L140.0,122.2 L142.4,119.2 L144.8,116.4 L147.2,113.7 L149.7,111.0 L152.1,108.5 L154.5,106.1 L156.9,103.7 L159.4,101.4 L161.8,99.2 L164.2,97.1 L166.7,95.1 L169.1,93.2 L171.5,91.3 L173.9,89.5 L176.3,87.8 L178.8,86.1 L181.2,84.5 L183.6,83.0 L186.1,81.5 L188.5,80.1 L190.9,78.7 L193.3,77.4 L195.8,76.1 L198.2,74.9 L200.6,73.7 L203.0,72.6 L205.4,71.5 L207.9,70.5 L210.3,69.5 L212.7,68.5 L215.2,67.6 L217.6,66.7 L220.0,65.8 L222.4,65.0 L224.8,64.2 L227.3,63.4 L229.7,62.7 L232.1,61.9 L234.5,61.3 L237.0,60.6 L239.4,59.9 L241.8,59.3 L244.2,58.7 L246.7,58.1 L249.1,57.6 L251.5,57.0 L254.0,56.5 L256.4,56.0 L258.8,55.5 L261.2,55.1 L263.6,54.6 L266.1,54.2 L268.5,53.7 L270.9,53.3 L273.4,52.9 L275.8,52.5 L278.2,52.2 L280.6,51.8 L283.1,51.4 L285.5,51.1 L287.9,50.8 L290.3,50.4 L292.8,50.1 L295.2,49.8 L297.6,49.5 L300.0,49.3 L302.4,49.0 L304.9,48.7 L307.3,48.5 L309.7,48.2 L312.1,48.0 L314.6,47.7 L317.0,47.5 L319.4,47.3 L321.9,47.0 L324.3,46.8 L326.7,46.6 L329.1,46.4 L331.6,46.2 L334.0,46.0 L336.4,45.9 L338.8,45.7 L341.2,45.5 L343.7,45.3 L346.1,45.2 L348.5,45.0 L350.9,44.9 L353.4,44.7 L355.8,44.5 L358.2,44.4 L360.6,44.3 L363.1,44.1 L365.5,44.0 L367.9,43.9 L370.4,43.7 L372.8,43.6 L375.2,43.5 L377.6,43.4 L380.1,43.2 L382.5,43.1 L384.9,43.0 L387.3,42.9 L389.8,42.8 L392.2,42.7 L394.6,42.6 L397.0,42.5 L399.4,42.4 L401.9,42.3 L404.3,42.2 L406.7,42.1 L409.1,42.1 L411.6,42.0 L414.0,41.9\"/><path class=\"c2\" d=\"M26.0,254.0 L28.4,254.0 L30.9,254.0 L33.3,253.9 L35.7,253.8 L38.1,253.6 L40.5,253.4 L43.0,253.1 L45.4,252.7 L47.8,252.2 L50.2,251.6 L52.7,250.9 L55.1,250.1 L57.5,249.1 L60.0,248.1 L62.4,246.9 L64.8,245.6 L67.2,244.2 L69.7,242.6 L72.1,240.9 L74.5,239.1 L76.9,237.2 L79.3,235.1 L81.8,233.0 L84.2,230.7 L86.6,228.3 L89.1,225.8 L91.5,223.2 L93.9,220.5 L96.3,217.7 L98.8,214.9 L101.2,211.9 L103.6,209.0 L106.0,205.9 L108.5,202.8 L110.9,199.7 L113.3,196.6 L115.7,193.4 L118.2,190.2 L120.6,187.0 L123.0,183.8 L125.4,180.6 L127.9,177.4 L130.3,174.2 L132.7,171.0 L135.1,167.9 L137.6,164.8 L140.0,161.7 L142.4,158.7 L144.8,155.7 L147.2,152.8 L149.7,149.9 L152.1,147.0 L154.5,144.2 L156.9,141.5 L159.4,138.8 L161.8,136.2 L164.2,133.6 L166.7,131.1 L169.1,128.7 L171.5,126.3 L173.9,123.9 L176.3,121.6 L178.8,119.4 L181.2,117.3 L183.6,115.1 L186.1,113.1 L188.5,111.1 L190.9,109.2 L193.3,107.3 L195.8,105.4 L198.2,103.7 L200.6,101.9 L203.0,100.2 L205.4,98.6 L207.9,97.0 L210.3,95.5 L212.7,94.0 L215.2,92.5 L217.6,91.1 L220.0,89.7 L222.4,88.4 L224.8,87.1 L227.3,85.9 L229.7,84.6 L232.1,83.5 L234.5,82.3 L237.0,81.2 L239.4,80.1 L241.8,79.1 L244.2,78.1 L246.7,77.1 L249.1,76.1 L251.5,75.2 L254.0,74.3 L256.4,73.4 L258.8,72.6 L261.2,71.7 L263.6,70.9 L266.1,70.1 L268.5,69.4 L270.9,68.7 L273.4,67.9 L275.8,67.2 L278.2,66.6 L280.6,65.9 L283.1,65.3 L285.5,64.7 L287.9,64.0 L290.3,63.5 L292.8,62.9 L295.2,62.3 L297.6,61.8 L300.0,61.3 L302.4,60.8 L304.9,60.3 L307.3,59.8 L309.7,59.3 L312.1,58.9 L314.6,58.4 L317.0,58.0 L319.4,57.5 L321.9,57.1 L324.3,56.7 L326.7,56.3 L329.1,56.0 L331.6,55.6 L334.0,55.2 L336.4,54.9 L338.8,54.5 L341.2,54.2 L343.7,53.9 L346.1,53.5 L348.5,53.2 L350.9,52.9 L353.4,52.6 L355.8,52.3 L358.2,52.1 L360.6,51.8 L363.1,51.5 L365.5,51.3 L367.9,51.0 L370.4,50.8 L372.8,50.5 L375.2,50.3 L377.6,50.0 L380.1,49.8 L382.5,49.6 L384.9,49.4 L387.3,49.2 L389.8,48.9 L392.2,48.7 L394.6,48.5 L397.0,48.4 L399.4,48.2 L401.9,48.0 L404.3,47.8 L406.7,47.6 L409.1,47.4 L411.6,47.3 L414.0,47.1\"/><path class=\"c3\" d=\"M26.0,254.0 L28.4,254.0 L30.9,253.8 L33.3,253.5 L35.7,252.9 L38.1,252.1 L40.5,250.8 L43.0,249.2 L45.4,247.2 L47.8,244.8 L50.2,242.0 L52.7,238.7 L55.1,235.0 L57.5,230.9 L60.0,226.4 L62.4,221.6 L64.8,216.5 L67.2,211.1 L69.7,205.5 L72.1,199.8 L74.5,194.0 L76.9,188.1 L79.3,182.2 L81.8,176.3 L84.2,170.5 L86.6,164.8 L89.1,159.2 L91.5,153.7 L93.9,148.4 L96.3,143.2 L98.8,138.3 L101.2,133.5 L103.6,128.9 L106.0,124.6 L108.5,120.4 L110.9,116.4 L113.3,112.6 L115.7,109.0 L118.2,105.6 L120.6,102.3 L123.0,99.2 L125.4,96.3 L127.9,93.6 L130.3,90.9 L132.7,88.5 L135.1,86.1 L137.6,83.9 L140.0,81.8 L142.4,79.8 L144.8,77.9 L147.2,76.1 L149.7,74.4 L152.1,72.8 L154.5,71.3 L156.9,69.9 L159.4,68.5 L161.8,67.2 L164.2,66.0 L166.7,64.8 L169.1,63.7 L171.5,62.7 L173.9,61.7 L176.3,60.7 L178.8,59.8 L181.2,59.0 L183.6,58.1 L186.1,57.4 L188.5,56.6 L190.9,55.9 L193.3,55.2 L195.8,54.6 L198.2,54.0 L200.6,53.4 L203.0,52.8 L205.4,52.3 L207.9,51.8 L210.3,51.3 L212.7,50.8 L215.2,50.4 L217.6,50.0 L220.0,49.5 L222.4,49.1 L224.8,48.8 L227.3,48.4 L229.7,48.1 L232.1,47.7 L234.5,47.4 L237.0,47.1 L239.4,46.8 L241.8,46.5 L244.2,46.2 L246.7,46.0 L249.1,45.7 L251.5,45.5 L254.0,45.2 L256.4,45.0 L258.8,44.8 L261.2,44.6 L263.6,44.4 L266.1,44.2 L268.5,44.0 L270.9,43.8 L273.4,43.6 L275.8,43.5 L278.2,43.3 L280.6,43.1 L283.1,43.0 L285.5,42.8 L287.9,42.7 L290.3,42.5 L292.8,42.4 L295.2,42.3 L297.6,42.2 L300.0,42.0 L302.4,41.9 L304.9,41.8 L307.3,41.7 L309.7,41.6 L312.1,41.5 L314.6,41.4 L317.0,41.3 L319.4,41.2 L321.9,41.1 L324.3,41.0 L326.7,40.9 L329.1,40.8 L331.6,40.7 L334.0,40.7 L336.4,40.6 L338.8,40.5 L341.2,40.4 L343.7,40.4 L346.1,40.3 L348.5,40.2 L350.9,40.2 L353.4,40.1 L355.8,40.0 L358.2,40.0 L360.6,39.9 L363.1,39.8 L365.5,39.8 L367.9,39.7 L370.4,39.7 L372.8,39.6 L375.2,39.6 L377.6,39.5 L380.1,39.5 L382.5,39.4 L384.9,39.4 L387.3,39.3 L389.8,39.3 L392.2,39.3 L394.6,39.2 L397.0,39.2 L399.4,39.1 L401.9,39.1 L404.3,39.1 L406.7,39.0 L409.1,39.0 L411.6,38.9 L414.0,38.9\"/><line class=\"asy\" x1=\"386.3\" y1=\"20\" x2=\"386.3\" y2=\"260\"/><line class=\"asy\" x1=\"98.1\" y1=\"20\" x2=\"98.1\" y2=\"260\"/><text class=\"m\" x=\"382.3\" y=\"28.2\" text-anchor=\"end\">lungs</text><text class=\"m\" x=\"104.1\" y=\"241.0\" text-anchor=\"start\">respiring tissue</text><line class=\"c1\" x1=\"26\" y1=\"302\" x2=\"48\" y2=\"302\"/><text x=\"54\" y=\"307\">adult haemoglobin</text><line class=\"c2\" x1=\"26\" y1=\"322\" x2=\"48\" y2=\"322\"/><text x=\"54\" y=\"327\">more CO₂ (Bohr effect): curve shifts right</text><line class=\"c3\" x1=\"26\" y1=\"342\" x2=\"48\" y2=\"342\"/><text x=\"54\" y=\"347\">fetal haemoglobin: curve to the left</text></svg>",
      "cap": "Right shift with more CO₂ (Bohr effect); fetal haemoglobin lies to the left."
     },
     {
      "t": "mis",
      "w": "The Bohr effect makes haemoglobin take up more oxygen.",
      "r": "More CO₂ **lowers** affinity, so more oxygen is **released**.",
      "why": "'Shift to the right = lower affinity = more unloading'. Learn it as one phrase."
     },
     {
      "t": "chk",
      "q": "During exercise, muscle CO₂ concentration rises. What happens to haemoglobin in the muscle capillaries?",
      "o": [
       "Its affinity for oxygen falls, so it unloads more oxygen",
       "Its affinity rises, so it holds oxygen more tightly",
       "It stops binding oxygen in the lungs",
       "Its curve shifts to the left"
      ],
      "c": 0,
      "why": "That's the Bohr effect: higher CO₂ shifts the curve right, increasing unloading."
     }
    ]
   },
   {
    "h": "Fetal haemoglobin",
    "b": [
     {
      "t": "p",
      "x": "A fetus gets oxygen from its mother's blood across the placenta, where pO₂ is quite low. **Fetal haemoglobin** has a **higher affinity** for oxygen than adult haemoglobin, so its curve is **to the left**. At the placenta's pO₂, the mother's haemoglobin unloads oxygen and the fetal haemoglobin loads it."
     },
     {
      "t": "chk",
      "q": "Why must fetal haemoglobin have a higher affinity for oxygen than adult haemoglobin?",
      "o": [
       "So it can load oxygen at the low pO₂ where maternal haemoglobin unloads it",
       "So it releases oxygen in the placenta",
       "Because the fetus doesn't respire",
       "So it carries more CO₂"
      ],
      "c": 0,
      "why": "If affinities were equal, oxygen wouldn't move from mother to fetus at the placenta."
     }
    ]
   },
   {
    "h": "Calculations and exam practice",
    "b": [
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "In the lungs haemoglobin is 97% saturated; in a muscle it is 25% saturated. Fully saturated blood carries 20 cm³ of oxygen per 100 cm³. Calculate the volume of oxygen released to the muscle from each 100 cm³ of blood.",
      "s": [
       "Fall in saturation = 97 − 25 = 72 percentage points.",
       "Oxygen released = 72% of 20 cm³ = 0.72 × 20 = 14.4 cm³ per 100 cm³ of blood."
      ],
      "a": "14.4 cm³ per 100 cm³ of blood"
     },
     {
      "t": "chk",
      "q": "With a higher CO₂ concentration, saturation in the muscle falls to 15% (lungs still 97%). How much more oxygen is released per 100 cm³ of blood than in the example above, in cm³?",
      "v": [
       2.0
      ],
      "a": "2.0 cm³",
      "why": "Now (97 − 15)% of 20 = 0.82 × 20 = 16.4 cm³. 16.4 − 14.4 = 2.0 cm³ more: the Bohr effect at work.",
      "hint": "a number in cm³"
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Explain how the shape of the oxygen dissociation curve and the Bohr effect together make oxygen delivery efficient during exercise. [5]",
      "s": [
       "In the lungs, pO₂ is high, so haemoglobin is nearly saturated (top, flat part of the curve): it loads oxygen fully even if lung pO₂ varies a little.",
       "Binding is cooperative, so the curve is steep at the pO₂ found in tissues.",
       "During exercise, muscle pO₂ falls; on the steep part, a small fall in pO₂ causes a large fall in saturation, releasing a lot of oxygen.",
       "Exercising muscle also produces more CO₂, which lowers haemoglobin's affinity (Bohr effect), shifting the curve right.",
       "So at the muscle's pO₂ even more oxygen is unloaded, matching supply to the higher rate of respiration."
      ],
      "a": "Flat top: full loading; steep middle: big release for small pO₂ fall; Bohr shift: even more unloading where CO₂ is high"
     }
    ]
   }
  ],
  "sum": [
   "Haemoglobin: four chains, four haem groups, up to four O₂; cooperative binding gives an S-shaped curve.",
   "Loads at high pO₂ (lungs), unloads at low pO₂ (tissues); the steep part gives big release for small pO₂ changes.",
   "Bohr effect: more CO₂ → lower affinity → curve right → more unloading.",
   "Fetal haemoglobin: higher affinity, curve left, loads oxygen at the placenta."
  ],
  "exam": "In the real papers: tested in 4 of the 6 WBI11 sessions from Oct 2023 to Jun 2025, about 8 marks a paper when it comes up, often inside a longer question."
 }
});
