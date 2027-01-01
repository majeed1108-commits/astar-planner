/* TEACH: full teaching lessons for Physics Unit 4 (WPH14), nuclear and particle physics. See js/teach.js for the format.
   AI-written for this app, with every worked answer recomputed independently. Not copied from Pearson papers
   and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, ln, zig, arrowHead } = window.TEACH_KIT;
const tx = (x, y, s, cls = "", at = "start") => window.TEACH_KIT.tx(x, y, s, cls, at);
const HEAD = { c1: "pt1", c2: "pt2", c3: "pt3" };
const arr = (x1, y1, x2, y2, cls = "c2") => ln(x1, y1, x2, y2, cls) + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI).replace('class="pt2"', `class="${HEAD[cls] || "pt"}"`);
const PI = Math.PI;
const FIG1 = `<circle cx="160" cy="95" r="6" class="pt2"/>${arr(20, 20, 280, 20, "c1")}<path d="M20 55 Q140 55 275 30" class="c1"/>${arr(262, 32.6, 276, 29.8, "c1")}<path d="M20 84 Q138 84 195 14" class="c1"/>${arr(188, 23, 196, 12.6, "c1")}<path d="M20 95 L140 95" class="c3"/>${arr(140, 101, 60, 104, "c3")}<path d="M20 138 Q140 138 275 160" class="c1"/>${arr(262, 157.8, 276, 160.2, "c1")}${arr(20, 178, 280, 178, "c1")}${tx(172, 100, "nucleus", "a2")}${tx(30, 120, "comes back", "a3")}`;
const FIG2 = `${ln(6, 60, 294, 60, "asy")}<rect x="18" y="46" width="22" height="28" class="open"/><rect x="54" y="46" width="38" height="28" class="open"/><rect x="106" y="46" width="58" height="28" class="open"/><rect x="178" y="46" width="84" height="28" class="open"/>${arr(4, 60, 16, 60, "c2")}${arr(264, 60, 292, 60, "c2")}<path d="M29 46 L29 22 L135 22 L135 46 M73 74 L73 98 L220 98 L220 74" class="ax"/>${tx(146, 27, "a.c. supply, one side", "m")}${tx(6, 116, "a.c. supply, other side", "m")}`;
const FIG3 = `${ln(20, 85, 110, 85, "asy")}<path d="${Array.from({ length: 90 }, (_, i) => { const t = i / 89 * 9, r = 46 * Math.exp(-t / 9); const a = PI / 2 - t; return (i ? "L" : "M") + (110 + [...Array(i)].reduce((s, _, j) => { const u = j / 89 * 9; return s + 46 * Math.exp(-u / 7) * Math.cos(u) * 9 / 89; }, 0)).toFixed(1) + " " + (85 - [...Array(i)].reduce((s, _, j) => { const u = j / 89 * 9; return s + 46 * Math.exp(-u / 7) * Math.sin(u) * 9 / 89; }, 0)).toFixed(1); }).join(" ")}" class="c1"/><path d="${Array.from({ length: 90 }, (_, i) => (i ? "L" : "M") + (110 + [...Array(i)].reduce((s, _, j) => { const u = j / 89 * 9; return s + 46 * Math.exp(-u / 7) * Math.cos(u) * 9 / 89; }, 0)).toFixed(1) + " " + (85 + [...Array(i)].reduce((s, _, j) => { const u = j / 89 * 9; return s + 46 * Math.exp(-u / 7) * Math.sin(u) * 9 / 89; }, 0)).toFixed(1)).join(" ")}" class="c2"/>${tx(24, 76, "no track", "m")}${tx(168, 34, "one charge", "a1")}${tx(168, 146, "opposite charge", "a2")}`;
window.TEACH = Object.assign(window.TEACH || {}, {
"ph-part.0": { mins: 15,
goal: "use nuclear notation, and link each alpha-scattering result to what it tells us about the atom.",
know: ["Protons, neutrons and electrons.", "Like charges repel.", "Coulomb's law."],
parts: [
{ h: "Counting what's inside", b: [
P("An atom of carbon-14 is written \\(^{14}_{6}\\text{C}\\). The bottom number counts **protons**, which decides the element. The top number counts protons **and** neutrons together."),
K("Notation", ["\\(^{A}_{Z}\\text{X}\\): **nucleon number** \\(A\\) (protons + neutrons) on top, **proton number** \\(Z\\) below.", "Neutrons \\(= A - Z\\). In a neutral atom, electrons \\(= Z\\).", "**Isotopes**: same \\(Z\\), different \\(A\\)."]),
X("Foundation", "How many protons, neutrons and electrons are in a neutral atom of \\(^{197}_{79}\\text{Au}\\)? What is the charge of its nucleus in coulombs?", ["79 protons, \\(197 - 79 = 118\\) neutrons, 79 electrons.", "Charge \\(= 79 \\times 1.60 \\times 10^{-19} = 1.26 \\times 10^{-17}\\) C."], "79, 118, 79; \\(1.26 \\times 10^{-17}\\) C"),
N("How many neutrons are there in a nucleus of \\(^{238}_{92}\\text{U}\\)?", 146, "146", "\\(238 - 92\\)."),
] },
{ h: "A shell bouncing off tissue paper", b: [
P("Around 1910 most people thought the atom was a soft ball of positive charge with electrons dotted in it: the \"plum pudding\". Rutherford's team fired fast **alpha particles** at very thin **gold foil**, expecting them all to go nearly straight through. Nearly all did. But about 1 in 8000 came **back**. Rutherford said it was as if you'd fired a shell at tissue paper and it came back and hit you."),
V(300, 190, "Alpha particles passing a nucleus: most go straight on, a few bend, one turns back", FIG1, "The closer an alpha particle passes to the nucleus, the more it is deflected. A head-on one comes straight back."),
T(["Observation", "Conclusion"], ["**most** passed straight through", "the atom is **mostly empty space**"], ["a **few** were deflected through large angles", "there's a concentrated **positive charge** that repels them"], ["a **very few** came back", "the charge and **most of the mass** are in a **tiny**, dense nucleus"]),
W("\"Some alpha particles hit the nucleus and bounced off.\"", "They were **repelled by the electrostatic force** and turned round before reaching it.", "Both are positive. Say \"electrostatic repulsion\"."),
C("Which result shows that the nucleus is **very small**?", ["Most alpha particles lost no energy", "Gold is a dense metal", "Only a tiny fraction were deflected through large angles", "Alpha particles are positive"], 2, "Few came close enough to be strongly repelled, so the target is small."),
] },
{ h: "How close do they get?", b: [
P("An alpha particle heading straight for a nucleus slows down as it's repelled. Its kinetic energy turns into electrical potential energy. At the closest point, all of it has: \\(E_k = \\dfrac{Q_1Q_2}{4\\pi\\varepsilon_0r}\\). So \\(r\\) gives an **upper limit** for the size of the nucleus."),
X("A*", "A 5.0 MeV alpha particle (charge \\(+2e\\)) heads straight for a gold nucleus (\\(+79e\\)). (a) Find the distance of closest approach. (b) Compare it with the size of an atom, \\(10^{-10}\\) m. (c) Explain why thin foil was needed, and why the experiment was done in a vacuum.", ["(a) \\(E_k = 5.0 \\times 10^6 \\times 1.60 \\times 10^{-19} = 8.0 \\times 10^{-13}\\) J.", "\\(kQ_1Q_2 = 8.99 \\times 10^9 \\times 2 \\times 79 \\times (1.60 \\times 10^{-19})^2 = 3.64 \\times 10^{-26}\\) J m.", "\\(r = \\dfrac{kQ_1Q_2}{E_k} = \\dfrac{3.64 \\times 10^{-26}}{8.0 \\times 10^{-13}} = 4.5 \\times 10^{-14}\\) m.", "(b) About 2000 times smaller than the atom, and the nucleus is smaller still.", "(c) Thin foil: each alpha particle meets at most one nucleus closely, and isn't absorbed. Vacuum: air would stop or scatter the alpha particles."], "\\(4.5 \\times 10^{-14}\\) m; about 1/2000 of the atom"),
X("Exam", "Describe how the scattering results led to the replacement of the plum pudding model. (3 marks)", ["In the plum pudding model, the positive charge is spread out through the atom, so its field is weak everywhere and only tiny deflections are possible.", "Some alpha particles were deflected by more than 90°, which needs a very strong repulsive force.", "So the positive charge and mass must be concentrated in a tiny nucleus, with the electrons outside it."], "Three linked points"),
C("Alpha particles with **more** energy are used. The distance of closest approach", ["is smaller", "is larger", "is the same", "becomes zero"], 0, "They have more kinetic energy to spend climbing the electrical \"hill\"."),
] } ],
sum: ["\\(A\\) on top (nucleons), \\(Z\\) below (protons); neutrons \\(= A - Z\\).", "Most straight through: mostly empty space.", "Few through large angles, very few back: tiny, dense, positive nucleus.", "The deflection is electrostatic repulsion.", "Closest approach: \\(E_k = \\frac{kQ_1Q_2}{r}\\)."] },

"ph-part.1": { mins: 20,
goal: "explain how particles are released, accelerated in linacs and cyclotrons, and detected.",
know: ["\\(W = QV\\).", "Force on a charge in electric and magnetic fields."],
parts: [
{ h: "Boil them off, then push", b: [
P("Heat water and the fastest molecules escape. Heat a metal filament and some electrons gain enough energy to escape from its surface: **thermionic emission**. A positive anode then pulls them away, and they gain kinetic energy \\(eV\\)."),
K("Who does what", ["**Electric** field: changes a particle's **speed** (and energy).", "**Magnetic** field: changes its **direction** only."]),
X("Foundation", "Electrons leave a hot filament and are accelerated through 5.0 kV. Find their kinetic energy in J and their speed.", ["\\(E_k = eV = 1.60 \\times 10^{-19} \\times 5000 = 8.0 \\times 10^{-16}\\) J.", "\\(v = \\sqrt{\\dfrac{2 \\times 8.0 \\times 10^{-16}}{9.11 \\times 10^{-31}}} = 4.2 \\times 10^7\\) m s⁻¹."], "\\(8.0 \\times 10^{-16}\\) J; \\(4.2 \\times 10^7\\) m s⁻¹"),
W("Thermionic emission happens when light hits the metal.", "That's the **photoelectric** effect. Thermionic means by **heating**.", "\"Therm-\" = heat, \"photo-\" = light."),
] },
{ h: "The linac: many small pushes", b: [
P("It's hard to make a p.d. of 100 million volts. So instead, push the particle many times with a smaller p.d. In a **linac** the beam passes along a row of metal tubes joined alternately to the two sides of an **a.c.** supply."),
V(300, 130, "Linear accelerator with four drift tubes of increasing length", FIG2, "Tubes get longer along the linac. The particle speeds up in the gaps and drifts at constant speed inside the tubes."),
K("Linac: points to make", ["The particle is accelerated by the electric field in the **gaps**. There's **no field inside** a tube, so it moves at constant speed there.", "While it's inside, the a.c. **reverses**, so the next gap accelerates it too.", "It spends the **same time** in each tube (half a period), and it's going faster each time, so the tubes get **longer**."]),
N("A linac has 20 gaps, each with a p.d. of 150 kV as the proton crosses. What is the energy gained, in MeV?", 3, "3.0 MeV", "\\(20 \\times 150\\) keV."),
C("Near the end of a long electron linac the tubes are all about the same length. Why?", ["The a.c. frequency falls", "The electrons are already moving at very nearly the speed of light", "The electrons stop accelerating and lose energy", "The tubes are made of a different metal"], 1, "Their energy keeps growing, but the speed can't go above \\(c\\)."),
] },
{ h: "The cyclotron, and detectors", b: [
P("A linac is long. Bend the path into a spiral and you can use the same gap again and again. In a **cyclotron**, a magnetic field at right angles to two hollow \"dees\" bends the particle into semicircles, and an alternating p.d. across the gap speeds it up at each crossing."),
K("Why one fixed frequency works", ["\\(BQv = \\dfrac{mv^2}{r}\\) gives \\(r = \\dfrac{mv}{BQ}\\): faster means a bigger circle.", "Time for a semicircle \\(= \\dfrac{\\pi r}{v} = \\dfrac{\\pi m}{BQ}\\): **no \\(v\\) in it**. So every semicircle takes the same time.", "So \\(f = \\dfrac{BQ}{2\\pi m}\\)."]),
W("\"The magnetic field accelerates the particles to a high speed.\"", "The **electric** field in the gap increases the speed. The magnetic field only bends the path.", "One sentence about each field gets both marks."),
X("A*", "Protons (\\(m = 1.67 \\times 10^{-27}\\) kg) are accelerated in a cyclotron with \\(B = 1.2\\) T and a maximum radius of 0.45 m. (a) Find the frequency of the a.c. (b) Find their maximum speed and kinetic energy in MeV. (c) The p.d. across the gap is 40 kV. How many times do they cross it?", ["(a) \\(f = \\dfrac{1.2 \\times 1.60 \\times 10^{-19}}{2\\pi \\times 1.67 \\times 10^{-27}} = 1.83 \\times 10^7\\) Hz.", "(b) \\(v = \\dfrac{BQr}{m} = \\dfrac{1.2 \\times 1.60 \\times 10^{-19} \\times 0.45}{1.67 \\times 10^{-27}} = 5.17 \\times 10^7\\) m s⁻¹.", "\\(E_k = \\frac{1}{2}mv^2 = 2.23 \\times 10^{-12}\\) J \\(= 14\\) MeV.", "(c) \\(\\dfrac{14 \\times 10^6}{40 \\times 10^3} \\approx 350\\) crossings."], "18.3 MHz; \\(5.2 \\times 10^7\\) m s⁻¹, 14 MeV; about 350"),
P("**Detectors**: a fast charged particle **ionises** atoms as it passes, and the trail of ions shows up as droplets (cloud chamber), bubbles (bubble chamber) or electrical signals (wire chambers). **Neutral particles leave no track.**"),
C("In a cyclotron the speed of a particle doubles. What happens to the time for each semicircle (ignoring relativity)?", ["It doubles", "It halves", "It's four times as long", "It stays the same"], 3, "The radius doubles too, so it travels twice as far at twice the speed."),
] } ],
sum: ["Thermionic emission: heated metal releases electrons.", "Electric fields change speed; magnetic fields change direction.", "Linac: accelerated in gaps, same time in each tube, so tubes lengthen.", "Cyclotron: semicircle time is independent of speed, \\(f = \\frac{BQ}{2\\pi m}\\).", "Detectors show ionisation; neutral particles leave no tracks."] },

"ph-part.2": { mins: 15,
goal: "use \\(r = \\frac{p}{BQ}\\), and read charge, momentum and hidden particles from tracks.",
know: ["Force \\(Bqv\\).", "Centripetal force.", "Conservation of momentum and charge."],
parts: [
{ h: "Radius tells you momentum", b: [
P("A charged particle in a magnetic field moves in a circle, because the force is always at right angles to its motion. A fast, heavy particle is hard to turn: wide circle. A slow, light one turns tightly."),
K("Derive it, then use it", ["\\(BQv = \\dfrac{mv^2}{r}\\), so \\(r = \\dfrac{mv}{BQ} = \\dfrac{p}{BQ}\\).", "Bigger momentum: bigger radius. Stronger field or bigger charge: smaller radius."]),
X("Foundation", "A particle of charge \\(1.60 \\times 10^{-19}\\) C moves in a circle of radius 0.25 m in a 0.80 T field. Find its momentum.", ["\\(p = BQr = 0.80 \\times 1.60 \\times 10^{-19} \\times 0.25\\)", "\\(= 3.2 \\times 10^{-20}\\) kg m s⁻¹."], "\\(3.2 \\times 10^{-20}\\) kg m s⁻¹"),
W("A bigger circle means a bigger magnetic force.", "It means a bigger **momentum**.", "At the same \\(B\\) and \\(Q\\), the larger momentum is harder to bend."),
N("A proton and an alpha particle (\\(Q = 2e\\)) have the same momentum in the same field. The proton's radius is 12 cm. What is the alpha's, in cm?", 6, "6.0 cm", "\\(r \\propto \\frac{1}{Q}\\)."),
] },
{ h: "Reading tracks", b: [
V(300, 170, "Particle tracks: a pair of spirals curling in opposite directions from a point", FIG3, "An unseen photon comes in from the left (dashed) and makes an electron and a positron. They curl in opposite directions."),
T(["What you see", "What it means"], ["curves opposite ways", "opposite charges"], ["larger radius", "greater momentum (if the charge is the same)"], ["spirals inwards", "losing energy by ionising atoms, so \\(p\\) and \\(r\\) fall"], ["tracks start from nowhere", "a **neutral** particle was there, which left no track"]),
C("A track spirals inwards clockwise. Which way was the particle moving along it?", ["From the outside towards the centre", "From the centre outwards", "It can't be decided", "It was stationary"], 0, "It loses energy as it goes, so the radius gets smaller with time."),
X("Exam", "In the diagram the electron and positron tracks have the same starting radius. What can you conclude about (a) their momenta (b) the incoming particle? (4 marks)", ["(a) \\(r = \\dfrac{p}{BQ}\\) with equal \\(B\\) and \\(Q\\) (size), so their momenta are equal in size.", "(b) It left no track, so it has no charge (a photon).", "The total charge is zero before and after, so charge is conserved.", "Its momentum was to the right: the sum of the momenta of the pair."], "Equal momenta; neutral, moving to the right"),
] },
{ h: "Finding the missing particle", b: [
X("A*", "A track of radius 0.60 m made by a pion (\\(\\pi^-\\), charge \\(-e\\)) in a 1.5 T field suddenly ends. At that point a muon track (\\(\\mu^-\\)) begins, with radius 0.48 m, at 30° to the pion's direction. (a) Find the momentum of each. (b) Show that a third particle must be produced and find its momentum. (c) What can you say about its charge?", ["(a) \\(p_\\pi = 1.5 \\times 1.60 \\times 10^{-19} \\times 0.60 = 1.44 \\times 10^{-19}\\); \\(p_\\mu = 1.5 \\times 1.60 \\times 10^{-19} \\times 0.48 = 1.152 \\times 10^{-19}\\) kg m s⁻¹.", "(b) Along: \\(1.44 - 1.152\\cos 30° = 0.442\\). Across: \\(1.152\\sin 30° = 0.576\\) (all \\(\\times 10^{-19}\\)).", "The muon's momentum alone doesn't equal the pion's, so something else carries \\(\\sqrt{0.442^2 + 0.576^2} = 0.73 \\times 10^{-19}\\) kg m s⁻¹, at \\(\\tan^{-1}\\left(\\frac{0.576}{0.442}\\right) = 52°\\) on the other side.", "(c) Charge: \\(-1 = -1 + 0\\). It's neutral, so it leaves no track. (It's an antineutrino.)"], "\\(1.44\\) and \\(1.15 \\times 10^{-19}\\); \\(7.3 \\times 10^{-20}\\) kg m s⁻¹ at 52°; neutral"),
N("The field is doubled and the particle's momentum is tripled. By what factor does the radius change?", 1.5, "1.5", "\\(r = \\frac{p}{BQ}\\): \\(\\frac{3}{2}\\)."),
C("Why does a fast electron's track look straighter than a slow one's?", ["It has less charge", "It has more momentum, so a larger radius", "It feels no force", "The field is weaker for fast particles"], 1, "The force \\(Bqv\\) is actually bigger, but the momentum it has to turn is bigger too."),
] } ],
sum: ["\\(r = \\frac{p}{BQ}\\), from \\(BQv = \\frac{mv^2}{r}\\).", "Opposite curves: opposite charges.", "Inward spiral: losing energy; tells you the direction of travel.", "No track: neutral particle.", "Missing momentum or charge reveals unseen particles."] },

"ph-part.3": { mins: 20,
goal: "convert particle units, use \\(\\Delta E = c^2\\Delta m\\) for creation and annihilation, and explain why high energies are needed.",
know: ["De Broglie wavelength.", "1 eV \\(= 1.60 \\times 10^{-19}\\) J.", "Conservation of momentum."],
parts: [
{ h: "Mass is energy", b: [
P("Mass and energy are two forms of the same thing. Energy can become mass: new particles can be **made**. Mass can become energy. The exchange rate is enormous: \\(c^2 = 9 \\times 10^{16}\\) J for each kilogram."),
K("Mass–energy", ["\\(\\Delta E = c^2\\Delta m\\)", "**Pair production**: a photon becomes a particle **and its antiparticle**.", "**Annihilation**: a particle meets its antiparticle; they disappear and become (usually two) photons."]),
X("Foundation", "An electron and a positron, both nearly at rest, annihilate to form two photons. Find the energy and wavelength of each.", ["Each photon gets the rest energy of one particle: \\(E = mc^2 = 9.11 \\times 10^{-31} \\times (3.00 \\times 10^8)^2 = 8.20 \\times 10^{-14}\\) J.", "\\(\\lambda = \\dfrac{hc}{E} = \\dfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{8.20 \\times 10^{-14}} = 2.43 \\times 10^{-12}\\) m."], "\\(8.20 \\times 10^{-14}\\) J; \\(2.43 \\times 10^{-12}\\) m"),
C("Why are **two** photons produced, not one?", ["To conserve charge", "To conserve energy", "To conserve momentum: the total was zero, so they go in opposite directions", "Because there were two particles"], 2, "A single photon always has momentum, so it couldn't add up to zero."),
] },
{ h: "Units for tiny things", b: [
P("A proton's mass is \\(1.67 \\times 10^{-27}\\) kg: not a handy number. Particle physicists use energy units instead. Since \\(m = \\dfrac{E}{c^2}\\), a mass can be given in **MeV/c²** or **GeV/c²**."),
K("Converting to kg", ["1. MeV → J: \\(\\times 10^6 \\times 1.60 \\times 10^{-19}\\). GeV → J: \\(\\times 10^9 \\times 1.60 \\times 10^{-19}\\).", "2. Divide by \\(c^2\\).", "Handy: the electron is 0.511 MeV/c² and the proton 938 MeV/c²."]),
X("Exam", "A pion has a mass of 140 MeV/c². Find its mass in kg, and the minimum energy of a photon that could create a \\(\\pi^+\\) and \\(\\pi^-\\) pair.", ["\\(E = 140 \\times 10^6 \\times 1.60 \\times 10^{-19} = 2.24 \\times 10^{-11}\\) J.", "\\(m = \\dfrac{2.24 \\times 10^{-11}}{9.00 \\times 10^{16}} = 2.49 \\times 10^{-28}\\) kg.", "The pair needs \\(2 \\times 140 = 280\\) MeV. (The units do the work: there's no need for kg.)"], "\\(2.49 \\times 10^{-28}\\) kg; 280 MeV"),
W("140 MeV/c² means divide 140 by \\(c^2\\) and that's the mass in kg.", "Convert MeV to **joules** first, then divide by \\(c^2\\).", "\\(c^2\\) in SI units goes with joules."),
N("A particle has a mass of 1.50 GeV/c². What is its rest energy, in MeV?", 1500, "1500", "1 GeV = 1000 MeV. The rest energy has the same number, without the c²."),
] },
{ h: "Why smash things so hard?", b: [
K("Two reasons for high energy", ["**To see small things**: high momentum gives a short de Broglie wavelength \\(\\lambda = \\dfrac{h}{p}\\). It must be no bigger than the size of what you're probing (\\(10^{-15}\\) m for a nucleon).", "**To make heavy things**: \\(\\Delta E = c^2\\Delta m\\). More energy allows particles of greater mass to be created."]),
P("**Colliding beams** are better than a fixed target. If a fast particle hits a stationary one, the products must carry on moving (momentum), so much of the energy is tied up as kinetic energy. Head-on, the total momentum is zero, so **all** the energy can go into new mass."),
P("**Relativistic lifetimes**: muons made high in the atmosphere live about 2 µs at rest, which would allow about 660 m at the speed of light. But many reach the ground, over 10 km below. At speeds close to \\(c\\), their lifetime **as measured by us** is much longer, so they travel much further before they decay."),
X("A*", "(a) Find the momentum needed for a de Broglie wavelength of \\(1.0 \\times 10^{-15}\\) m. (b) At this energy an electron has \\(E \\approx pc\\). Find its energy in GeV. (c) Two beams of 6.5 TeV protons collide head-on. How many proton–antiproton pairs could the energy make, at most? (938 MeV each.) Why is the real number far smaller?", ["(a) \\(p = \\dfrac{h}{\\lambda} = 6.63 \\times 10^{-19}\\) kg m s⁻¹.", "(b) \\(E = 6.63 \\times 10^{-19} \\times 3.00 \\times 10^8 = 1.99 \\times 10^{-10}\\) J \\(= 1.2\\) GeV.", "(c) Total 13 TeV \\(= 1.3 \\times 10^7\\) MeV. One pair needs 1876 MeV: \\(\\dfrac{1.3 \\times 10^7}{1876} \\approx 6900\\).", "In reality much of the energy goes into the kinetic energy of the products and into other kinds of particle."], "\\(6.63 \\times 10^{-19}\\) kg m s⁻¹; 1.2 GeV; about 6900"),
C("Muons reach the ground because, measured by us, their lifetime is", ["shorter than at rest", "exactly 2 µs", "longer than at rest, because they move close to the speed of light", "infinite"], 2, "So they travel further than expected before decaying. That's the complete explanation at this level."),
] } ],
sum: ["\\(\\Delta E = c^2\\Delta m\\); pairs are created and annihilated.", "Two photons from annihilation, to conserve momentum.", "MeV/c² → kg: to joules, then ÷ \\(c^2\\).", "High energy: short wavelength to see detail, and enough energy to create massive particles.", "Near \\(c\\), particles live longer as measured in the lab, so they travel further."] },

"ph-part.4": { mins: 15,
goal: "sort particles into quarks, leptons, baryons and mesons, and work out quark combinations.",
know: ["Charge in units of \\(e\\).", "Protons, neutrons and electrons."],
parts: [
{ h: "The building blocks", b: [
P("Molecules are made of atoms, atoms of nuclei and electrons, nuclei of protons and neutrons, and protons and neutrons of **quarks**. As far as anyone knows, quarks and **leptons** aren't made of anything smaller. They're **fundamental**."),
T(["Charge", "Quarks", "Leptons"], ["\\(+\\frac{2}{3}\\)", "up, charm, top", ""], ["\\(-\\frac{1}{3}\\)", "down, strange, bottom", ""], ["\\(-1\\)", "", "electron, muon, tau"], ["\\(0\\)", "", "their three neutrinos"]),
P("The pattern is **symmetrical**: three pairs of quarks and three pairs of leptons. When only five quarks were known, the gap predicted the top quark, which was found in 1995."),
C("Which of these is fundamental?", ["Proton", "Muon", "Neutron", "Pion"], 1, "It's a lepton. The others are made of quarks."),
] },
{ h: "Hadrons: made of quarks", b: [
K("Two families", ["**Baryon**: **three quarks**. Proton \\(uud\\), neutron \\(udd\\). Baryon number \\(+1\\).", "**Meson**: **one quark and one antiquark**. For example \\(\\pi^+ = u\\bar{d}\\). Baryon number 0.", "Antibaryon: three antiquarks, baryon number \\(-1\\).", "Hadron = baryon or meson. Leptons aren't hadrons."]),
X("Foundation", "Show that the quark combinations give the right charges for a proton, a neutron and a \\(\\pi^+\\).", ["Proton \\(uud\\): \\(\\frac{2}{3} + \\frac{2}{3} - \\frac{1}{3} = +1\\).", "Neutron \\(udd\\): \\(\\frac{2}{3} - \\frac{1}{3} - \\frac{1}{3} = 0\\).", "\\(\\pi^+ = u\\bar{d}\\): \\(\\frac{2}{3} + \\frac{1}{3} = +1\\). The antidown has charge \\(+\\frac{1}{3}\\)."], "+1, 0, +1"),
W("\"A meson is two quarks\", or \"quarks and antiquarks\".", "\"**One quark and one antiquark**.\"", "Two quarks would have a charge of \\(+\\frac{4}{3}\\), \\(+\\frac{1}{3}\\) or \\(-\\frac{2}{3}\\): never a whole number."),
N("What is the charge, in units of \\(e\\), of a baryon made of \\(uuu\\)?", 2, "2", "\\(3 \\times \\frac{2}{3}\\)."),
] },
{ h: "Antiparticles", b: [
P("Every particle has an antiparticle with the **same mass** but **opposite** charge, baryon number and lepton number. To write the antiparticle of a hadron, swap every quark for its antiquark."),
X("Exam", "(a) State the quark content and charge of an antiproton. (b) A \\(K^+\\) meson contains a strange **antiquark** and one other quark. Identify the quark. (c) State one similarity and one difference between an electron and a positron.", ["(a) \\(\\bar{u}\\bar{u}\\bar{d}\\): \\(-\\frac{2}{3} - \\frac{2}{3} + \\frac{1}{3} = -1\\).", "(b) \\(\\bar{s}\\) has charge \\(+\\frac{1}{3}\\). The total must be \\(+1\\), so the other has \\(+\\frac{2}{3}\\): an up quark, \\(u\\bar{s}\\).", "(c) Same mass; opposite charge (or opposite lepton number)."], "\\(\\bar{u}\\bar{u}\\bar{d}\\), −1; up; same mass, opposite charge"),
X("A*", "Using only up and down quarks and their antiquarks, (a) list the possible charges of mesons and name the pions they match (b) list all the possible charges of baryons (c) explain why a particle of charge \\(+\\frac{1}{3}\\) made of these quarks has never been seen in a detector.", ["(a) \\(u\\bar{d}\\): \\(+1\\) (\\(\\pi^+\\)). \\(d\\bar{u}\\): \\(-1\\) (\\(\\pi^-\\)). \\(u\\bar{u}\\) and \\(d\\bar{d}\\): 0 (\\(\\pi^0\\)).", "(b) \\(uuu\\): \\(+2\\); \\(uud\\): \\(+1\\); \\(udd\\): 0; \\(ddd\\): \\(-1\\).", "(c) It would have to be a lone antidown quark (or two quarks), but quarks are found only in baryons and mesons. Those always have whole-number charges."], "+1, 0, −1; +2, +1, 0, −1"),
C("Which row describes an antineutron?", ["Charge 0, baryon number \\(+1\\)", "Charge \\(+1\\), baryon number 0", "Charge \\(-1\\), baryon number \\(-1\\)", "Charge 0, baryon number \\(-1\\)"], 3, "Its charge is 0 like the neutron's, but its baryon number shows that it's antimatter. Its quarks are \\(\\bar{u}\\bar{d}\\bar{d}\\)."),
] } ],
sum: ["6 quarks and 6 leptons are fundamental, each with antiparticles.", "Quark charges: \\(+\\frac{2}{3}\\) (u, c, t) and \\(-\\frac{1}{3}\\) (d, s, b).", "Baryon: 3 quarks. Meson: 1 quark + 1 antiquark.", "Antiparticle: same mass, opposite charge, baryon and lepton number.", "Symmetry of the model predicted the top quark."] },

"ph-part.5": { mins: 15,
goal: "use conservation of charge, baryon number and lepton number to decide which reactions can happen and to find missing particles.",
know: ["Quarks, baryons, mesons and leptons.", "Antiparticles."],
parts: [
{ h: "Three totals that never change", b: [
P("Bookkeeping again. Before any reaction, add up three numbers. After it, add them up again. If even **one** has changed, the reaction can't happen."),
T(["Particle", "Charge / baryon / lepton", "Anti-version"], ["proton \\(p\\)", "+1 / +1 / 0", "−1 / −1 / 0"], ["neutron \\(n\\)", "0 / +1 / 0", "0 / −1 / 0"], ["electron \\(e^-\\)", "−1 / 0 / +1", "+1 / 0 / −1"], ["neutrino \\(\ u\\)", "0 / 0 / +1", "0 / 0 / −1"], ["pion \\(\\pi^+\\)", "+1 / 0 / 0", "−1 / 0 / 0"], ["photon \\(\\gamma\\)", "0 / 0 / 0", "itself"]),
X("Foundation", "Show that \\(n \\to p + e^- + \\bar{\ u}_e\\) is allowed.", ["Charge: \\(0 \\to +1 - 1 + 0 = 0\\). Conserved.", "Baryon number: \\(1 \\to 1 + 0 + 0 = 1\\). Conserved.", "Lepton number: \\(0 \\to 0 + 1 - 1 = 0\\). Conserved.", "All three balance, so it's allowed."], "Allowed"),
W("The positron is a lepton, so its lepton number is \\(+1\\).", "It's an **anti**lepton: \\(-1\\).", "Anything \"anti\" has the opposite sign. That includes the antineutrino."),
C("Why must beta-minus decay produce an **anti**neutrino, rather than a neutrino?", ["To conserve lepton number", "To conserve charge", "To conserve baryon number", "To conserve mass"], 0, "The electron has \\(+1\\), so something with \\(-1\\) is needed to keep the total at 0."),
] },
{ h: "Can it happen?", b: [
X("Exam", "Decide whether each can happen: (a) \\(p + p \\to p + p + \\pi^0\\) (b) \\(p \\to e^+ + \\gamma\\) (c) \\(\\pi^- + p \\to n + \\pi^0\\).", ["(a) Charge 2 → 2. Baryon 2 → 2. Lepton 0 → 0. Yes, if the protons have enough kinetic energy to make the pion's mass.", "(b) Charge 1 → 1, but baryon number 1 → 0 and lepton number 0 → \\(-1\\). No.", "(c) Charge \\(-1 + 1 = 0\\) → 0. Baryon 1 → 1. Lepton 0 → 0. Yes."], "(a) yes (b) no (c) yes"),
W("\"Baryon number is conserved.\"", "\"Baryon number: \\(1 + 1 = 1 + 1 + 0\\), so it's conserved.\"", "The marks are for showing the numbers."),
N("In \\(p + \\bar{p} \\to \\pi^+ + \\pi^- + X\\), what is the charge of \\(X\\)?", 0, "0", "Before: \\(1 - 1 = 0\\). After: \\(1 - 1 + Q_X\\)."),
] },
{ h: "Inside the decay, and missing particles", b: [
P("In beta-minus decay, one **down quark turns into an up quark**: \\(d \\to u + e^- + \\bar{\ u}_e\\). That turns \\(udd\\) into \\(uud\\), a neutron into a proton. In beta-plus decay it's the other way: \\(u \\to d + e^+ + \ u_e\\)."),
X("A*", "(a) Identify X: \\(\ u_e + n \\to p + X\\). (b) Identify Y, a single particle: \\(K^- + p \\to \\pi^- + Y\\), where \\(K^- = s\\bar{u}\\) and no quarks are created, destroyed or changed in type. Give its quark content and charge. (c) Why can't a free proton decay into a neutron, a positron and a neutrino, although this happens inside some nuclei?", ["(a) Charge: \\(0 = 1 + Q\\), so \\(-1\\). Baryon: \\(1 = 1 + 0\\). Lepton: \\(1 = 0 + 1\\). X is an electron, \\(e^-\\).", "(b) Before: \\(s\\bar{u} + uud\\). Take away \\(\\pi^- = d\\bar{u}\\). What's left: \\(s, u, u\\). Y \\(= uus\\), a baryon of charge \\(\\frac{2}{3} + \\frac{2}{3} - \\frac{1}{3} = +1\\).", "Check the charge: \\(-1 + 1 = 0\\) and \\(-1 + 1 = 0\\). Good.", "(c) A neutron has more mass than a proton, so a free proton doesn't have enough mass–energy. Inside a nucleus, the energy can come from the change in the binding energy of the nucleus."], "\\(e^-\\); \\(uus\\), +1; not enough mass–energy"),
C("In beta-plus decay, what happens at the quark level?", ["\\(d \\to u\\)", "\\(s \\to u\\)", "A quark is destroyed", "\\(u \\to d\\)"], 3, "A proton \\(uud\\) becomes a neutron \\(udd\\). Charge: \\(\\frac{2}{3} = -\\frac{1}{3} + 1 + 0\\)."),
] } ],
sum: ["Check charge, baryon number and lepton number on both sides, showing the numbers.", "One failure means it can't happen.", "Antiparticles have opposite values: \\(e^+\\) and \\(\\bar{\ u}\\) have lepton number \\(-1\\).", "\\(\\beta^-\\): \\(d \\to u + e^- + \\bar{\ u}_e\\). \\(\\beta^+\\): \\(u \\to d + e^+ + \ u_e\\).", "Energy must be available too, to make the products' mass."] },
});
})();
