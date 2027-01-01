/* TEACH: full teaching lessons for Physics Unit 1 (WPH11), materials. See js/teach.js for the format.
   AI-written for this app, with every worked answer recomputed independently. Not copied from Pearson papers
   and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, ln, zig, arrowHead } = window.TEACH_KIT;
const tx = (x, y, s, cls = "", at = "start") => window.TEACH_KIT.tx(x, y, s, cls, at);
const HEAD = { c1: "pt1", c2: "pt2", c3: "pt3" };
const arr = (x1, y1, x2, y2, cls = "c2") => ln(x1, y1, x2, y2, cls) + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI).replace('class="pt2"', `class="${HEAD[cls] || "pt"}"`);
const FIG1 = `<circle cx="140" cy="100" r="24" class="ax shade"/>${arr(140, 100, 140, 186, "c2")}${arr(132, 100, 132, 50, "c3")}${arr(148, 100, 148, 30, "c1")}${tx(150, 182, "weight mg", "a2")}${tx(124, 56, "upthrust U", "a3", "end")}${tx(156, 38, "viscous drag", "a1")}`;
const FIG2 = `${ln(30, 12, 110, 12, "ax")}${ln(160, 12, 260, 12, "ax")}<path d="M70 12 L70 18 L62 22 L78 28 L62 34 L78 40 L62 46 L70 50 L70 58 L62 62 L78 68 L62 74 L78 80 L62 86 L70 90 L70 100" class="c1"/><path d="M185 12 L185 18 L177 22 L193 28 L177 34 L193 40 L177 46 L185 50 L185 62" class="c1"/><path d="M235 12 L235 18 L227 22 L243 28 L227 34 L243 40 L227 46 L235 50 L235 62" class="c1"/>${ln(180, 62, 240, 62, "ax")}<rect x="52" y="100" width="36" height="24" class="shade2"/><rect x="192" y="63" width="36" height="24" class="shade2"/>${tx(70, 117, "F", "i", "middle")}${tx(210, 80, "F", "i", "middle")}${tx(70, 148, "series", "", "middle")}${tx(210, 148, "parallel", "", "middle")}`;
window.TEACH = Object.assign(window.TEACH || {}, {
"ph-mat.0": { mins: 20,
goal: "calculate density, explain where upthrust comes from, and decide whether things float or sink.",
know: ["Volumes of cuboids, cylinders and spheres.", "Weight \\(= mg\\).", "Standard form and unit conversions."],
parts: [
{ h: "Density: how tightly packed", b: [
P("A kilogram of feathers fills a pillow; a kilogram of lead fits in your hand. Density compares them fairly by asking how much mass there is in each **cubic metre**."),
K("Density", ["\\(\\rho = \\dfrac{m}{V}\\), unit kg m⁻³.", "Volumes: cylinder \\(\\pi r^2l\\), sphere \\(\\frac{4}{3}\\pi r^3\\).", "\\(1\\text{ cm}^3 = 10^{-6}\\text{ m}^3\\), \\(1\\text{ mm}^3 = 10^{-9}\\text{ m}^3\\), \\(1\\text{ g cm}^{-3} = 1000\\text{ kg m}^{-3}\\)."]),
W("\\(1\\text{ cm}^3 = 10^{-2}\\text{ m}^3\\), because 1 cm = 10⁻² m.", "\\(1\\text{ cm}^3 = (10^{-2})^3 = 10^{-6}\\text{ m}^3\\)", "A cubic metre is 100 cm along **each** of three sides: a million cm³."),
X("Foundation", "A steel ball of diameter 12.0 mm has a mass of 7.06 g. Find its density.", ["Radius \\(= 6.00 \\times 10^{-3}\\) m. Halve the diameter first.", "\\(V = \\frac{4}{3}\\pi(6.00 \\times 10^{-3})^3 = 9.05 \\times 10^{-7}\\) m³.", "\\(\\rho = \\dfrac{7.06 \\times 10^{-3}}{9.05 \\times 10^{-7}} = 7800\\) kg m⁻³."], "\\(7.80 \\times 10^3\\) kg m⁻³"),
N("A cylinder of radius 2.0 cm and length 10 cm has density 2700 kg m⁻³. Find its mass in kg.", 0.339292, "0.34 kg", "\\(V = \\pi(0.020)^2(0.10) = 1.257 \\times 10^{-4}\\) m³.", 0.02),
] },
{ h: "Upthrust: pressure from below wins", b: [
P("Push a ball under water and it pushes back. Why? Water pressure increases with depth. So the water pushes **up** on the bottom of the ball harder than it pushes **down** on the top. The difference is the upthrust."),
P("How big is it? Imagine the space the ball takes up filled with water instead. That water would just stay there, so the water around it must be holding up exactly its weight. The surroundings can't tell the difference between water and ball, so the ball gets the same upward push."),
K("Archimedes' principle", ["Upthrust = weight of the fluid **displaced** \\(= \\rho_{\\text{fluid}}V_{\\text{displaced}}\\,g\\)"]),
W("Using the density of the **object** to find the upthrust.", "Use the density of the **fluid**.", "The upthrust depends only on how much fluid is pushed aside. The object's density gives its weight."),
X("Exam", "A 0.0020 m³ stone of density 2600 kg m⁻³ hangs on a string, completely under water (density 1000 kg m⁻³). Find the tension in the string.", ["Weight: \\(2600 \\times 0.0020 \\times 9.81 = 51.0\\) N.", "Upthrust: \\(1000 \\times 0.0020 \\times 9.81 = 19.6\\) N.", "Equilibrium: \\(T + U = W\\), so \\(T = 51.0 - 19.6 = 31\\) N."], "31 N"),
C("Two solid balls of the same size, one iron and one aluminium, are both fully under water. Which has the bigger upthrust?", ["Iron, because it's heavier", "Aluminium, because it's lighter", "They're equal", "It depends on the depth"], 2, "Same volume, same water displaced. The iron one still sinks faster because its weight is greater."),
] },
{ h: "Floating", b: [
P("A boat sinks into the water until it has displaced **its own weight** of water. Then upthrust = weight and it floats. That's how a steel ship floats: its shape lets it push aside a huge volume."),
P("For a floating object, \\(\\rho_{\\text{object}}V = \\rho_{\\text{fluid}}V_{\\text{under}}\\). So the fraction under the surface is the ratio of densities."),
N("Ice has density 920 kg m⁻³ and sea water 1030 kg m⁻³. What percentage of an iceberg is under water?", 89.3204, "89", "\\(\\frac{920}{1030} = 0.893\\).", 0.01),
X("A*", "A helium balloon has a volume of 0.015 m³. The empty rubber has a mass of 4.0 g. Air has density 1.20 kg m⁻³ and helium 0.17 kg m⁻³. (a) Find the initial acceleration when it's released. (b) Explain why it eventually reaches a constant velocity.", ["(a) Upthrust: \\(1.20 \\times 0.015 \\times 9.81 = 0.1766\\) N.", "Mass: \\(0.0040 + 0.17 \\times 0.015 = 0.00655\\) kg, so the weight is \\(0.0643\\) N.", "Resultant \\(0.1766 - 0.0643 = 0.1123\\) N upwards. \\(a = \\dfrac{0.1123}{0.00655} = 17\\) m s⁻².", "(b) As it speeds up, the drag (downwards) increases until upthrust = weight + drag. Then the resultant is zero and the velocity is constant."], "17 m s⁻² upwards"),
] } ],
sum: ["\\(\\rho = \\frac{m}{V}\\), with \\(r\\) (not \\(d\\)) in metres, cubed for a sphere.", "1 cm³ = 10⁻⁶ m³.", "Upthrust = weight of fluid displaced. Use the **fluid's** density.", "It comes from higher pressure on the bottom than the top.", "Floating: upthrust = weight."] },

"ph-mat.1": { mins: 25,
goal: "use Stokes' law at terminal velocity, and plan and analyse the falling-ball measurement of viscosity.",
know: ["Density and upthrust.", "Terminal velocity."],
parts: [
{ h: "Thick liquids and smooth flow", b: [
P("Honey pours slowly and water quickly. **Viscosity**, \\(\\eta\\), measures a fluid's resistance to flowing: its internal friction. The unit is the pascal second, Pa s. Water is about 0.001 Pa s, and honey is thousands of times more."),
P("Warm honey pours more easily: for **liquids**, viscosity falls as temperature rises. That's why temperature must be controlled (and stated) in any experiment."),
T(["Laminar flow", "Turbulent flow"], ["Smooth layers that don't mix", "Layers mix, with swirls (eddies)"], ["Slow speeds, small objects", "High speeds, big or rough objects"], ["Stokes' law works", "Stokes' law does **not** work"]),
K("Stokes' law", ["\\(F = 6\\pi\\eta rv\\): the viscous drag on a **small sphere** moving **slowly** with **laminar** flow.", "\\(r\\) is the radius in m, \\(v\\) the speed in m s⁻¹."]),
X("Foundation", "Find the drag on a ball of radius 2.0 mm moving at 0.030 m s⁻¹ through oil of viscosity 0.85 Pa s.", ["Radius in metres: \\(r = 2.0 \\times 10^{-3}\\) m.", "\\(6\\pi \\times 0.85 \\times 2.0 \\times 10^{-3} \\times 0.030 = 9.6 \\times 10^{-4}\\) N."], "\\(9.6 \\times 10^{-4}\\) N"),
C("When does Stokes' law give the wrong answer?", ["When the liquid is cold", "When the ball is made of steel", "When the ball moves slowly", "When the flow is turbulent"], 3, "The drag is then larger than the law predicts."),
] },
{ h: "Three forces in balance", b: [
V(280, 200, "Ball falling in oil with weight down and upthrust and drag up", FIG1, "At terminal velocity: weight = upthrust + viscous drag."),
P("At terminal velocity, \\(mg = U + 6\\pi\\eta rv\\). Put in the densities, with \\(V = \\frac{4}{3}\\pi r^3\\): \\(\\frac{4}{3}\\pi r^3(\\rho_s - \\rho_f)g = 6\\pi\\eta rv\\)."),
P("Tidy up and you get \\(v = \\dfrac{2r^2(\\rho_s - \\rho_f)g}{9\\eta}\\). You don't have to memorise it, but you may be asked to derive it. Notice the \\(r^2\\): a ball with **twice** the radius falls **four** times as fast."),
W("At terminal velocity, weight = drag.", "Weight = **upthrust** + drag.", "In air the upthrust on a steel ball is tiny, so we leave it out. In oil it's significant."),
X("Exam", "A steel ball (radius 1.50 mm, density 7800 kg m⁻³) falls through oil (density 920 kg m⁻³) at a terminal velocity of 0.0320 m s⁻¹. Calculate the viscosity of the oil.", ["\\(V = \\frac{4}{3}\\pi(1.50 \\times 10^{-3})^3 = 1.414 \\times 10^{-8}\\) m³.", "Weight − upthrust: \\(1.414 \\times 10^{-8} \\times (7800 - 920) \\times 9.81 = 9.54 \\times 10^{-4}\\) N.", "\\(\\eta = \\dfrac{9.54 \\times 10^{-4}}{6\\pi \\times 1.50 \\times 10^{-3} \\times 0.0320} = 1.05\\) Pa s."], "1.05 Pa s"),
N("A ball falls at 0.020 m s⁻¹ in an oil. At what terminal speed, in m s⁻¹, does a ball of the same material with 3 times the radius fall? (Stokes' law still applies.)", 0.18, "0.18 m s⁻¹", "\\(v \\propto r^2\\), so 9 times faster."),
] },
{ h: "Core practical 2", b: [
K("Method in brief", ["Measure the ball's diameter with a **micrometer**, several times in different directions; halve it.", "Put **two bands** round a tall, wide tube of oil, the first one well below the surface, so that the ball has reached terminal velocity.", "Time the ball between the bands; repeat and average. \\(v\\) = distance ÷ time.", "Record the temperature."]),
P("**How do you know it's at terminal velocity?** Use three equally spaced bands. If the two times are the same, the speed is constant."),
W("Start the timer when the ball enters the oil.", "Start at a band well below the surface.", "It's still accelerating at the surface, so the average speed would be too low and the calculated viscosity too **high**."),
X("A*", "A student plots terminal velocity \\(v\\) (vertical axis) against \\(r^2\\) for steel balls in an oil. The line through the origin has a gradient of \\(1.25 \\times 10^4\\) m⁻¹ s⁻¹. (\\(\\rho_s = 7800\\), \\(\\rho_f = 900\\) kg m⁻³.) (a) Find the viscosity. (b) The largest balls give points below the line. Suggest why.", ["(a) \\(v = \\dfrac{2(\\rho_s - \\rho_f)g}{9\\eta}r^2\\), so the gradient is \\(\\dfrac{2(\\rho_s - \\rho_f)g}{9\\eta}\\).", "\\(\\eta = \\dfrac{2 \\times 6900 \\times 9.81}{9 \\times 1.25 \\times 10^4} = 1.20\\) Pa s.", "(b) They move faster, so the flow may become turbulent and the drag is greater than Stokes' law predicts. Also, the walls of the tube slow bigger balls more, and they may not have reached terminal velocity."], "1.20 Pa s"),
C("The oil is warmer than the student thinks. How does this affect the measurement?", ["The ball falls more slowly", "The ball falls faster, and the measured viscosity is lower than at the stated temperature", "There's no effect", "The ball's density changes a lot"], 1, "Liquids get less viscous as they warm up."),
] } ],
sum: ["Viscosity (Pa s) measures resistance to flow; liquids get runnier as they warm up.", "\\(F = 6\\pi\\eta rv\\): small sphere, slow, laminar.", "Terminal velocity: \\(mg = U + 6\\pi\\eta rv\\). Don't forget the upthrust.", "\\(v \\propto r^2\\).", "Practical: micrometer, bands well below the surface, wide tube, steady temperature."] },

"ph-mat.2": { mins: 20,
goal: "use Hooke's law, combine springs, and describe elastic and plastic behaviour with the right words.",
know: ["Forces in equilibrium.", "Gradients of graphs."],
parts: [
{ h: "Stretch in proportion", b: [
P("Hang 1 N on a spring and it stretches 4 cm. Hang 2 N and it stretches 8 cm. Equal extra forces give equal extra extensions, until you go too far."),
K("Hooke's law", ["\\(\\Delta F = k\\Delta x\\), up to the **limit of proportionality**.", "\\(\\Delta x\\) is the **extension**: new length − original length.", "\\(k\\) is the **stiffness**, in N m⁻¹: the force needed for each metre of extension. A big \\(k\\) means a stiff spring."]),
X("Foundation", "A spring of original length 12.0 cm is 15.5 cm long with a 7.0 N load. Find its stiffness, and its length with a 10 N load (within the limit).", ["Extension: \\(15.5 - 12.0 = 3.5\\) cm \\(= 0.035\\) m.", "\\(k = \\dfrac{7.0}{0.035} = 200\\) N m⁻¹.", "With 10 N: \\(\\Delta x = \\dfrac{10}{200} = 0.050\\) m, so the length is \\(12.0 + 5.0 = 17.0\\) cm."], "200 N m⁻¹; 17.0 cm"),
W("\\(k = \\dfrac{7.0}{0.155}\\)", "\\(k = \\dfrac{7.0}{0.035}\\)", "Use the extension, not the total length."),
N("How far, in cm, does a spring of stiffness 250 N m⁻¹ stretch when a 0.50 kg mass hangs from it?", 1.962, "2.0 cm", "\\(\\dfrac{0.50 \\times 9.81}{250} = 0.0196\\) m.", 0.02),
] },
{ h: "Springs together", b: [
P("**In series** (one below the other), each spring feels the **whole** load, so each stretches fully and the extensions add: the combination is **less** stiff. **In parallel** (side by side), the springs **share** the load, so each stretches less: **stiffer**."),
V(280, 170, "Two springs in series and two in parallel, each with a load", FIG2, "Series: each spring carries F. Parallel: each carries half of F."),
X("Exam", "Two identical springs, each of stiffness 60 N m⁻¹, support a 12 N load. Find the total extension when they're (a) in series (b) in parallel, and the stiffness of each combination.", ["(a) Each carries 12 N and stretches \\(\\dfrac{12}{60} = 0.20\\) m. Total 0.40 m. Stiffness \\(\\dfrac{12}{0.40} = 30\\) N m⁻¹.", "(b) Each carries 6 N and stretches 0.10 m. So the extension is 0.10 m. Stiffness \\(\\dfrac{12}{0.10} = 120\\) N m⁻¹."], "(a) 0.40 m, 30 N m⁻¹ (b) 0.10 m, 120 N m⁻¹"),
C("A spring of stiffness \\(k\\) is cut in half. What is the stiffness of each half?", ["\\(\\frac{1}{2}k\\)", "\\(k\\)", "\\(2k\\)", "\\(4k\\)"], 2, "For the same force, half the coils stretch half as far. Two halves in series make \\(k\\) again."),
] },
{ h: "Going too far", b: [
G("Force extension graph, straight to the limit of proportionality then curving", "Straight up to the limit of proportionality (P), then curved. Beyond the elastic limit (E), unloading follows the dashed line and leaves a permanent extension.", { x: [0, 10], y: [0, 10], xl: "extension", yl: "force", noax: false, l: [[0, 0, 4, 6, "c1"], [7.5, 8.2, 2.03, 0, "asy"]], c: [[x => 6 + 1.5 * (x - 4) - 0.25 * (x - 4) ** 2, "c1", 4, 7]], p: [[4, 6, "P", -14, -6], [4.8, 7.04, "E", -14, -6]] }),
T(["Word", "Exact meaning"], ["limit of proportionality", "the point beyond which force is no longer proportional to extension"], ["elastic limit", "the largest force with no permanent deformation **when the force is removed**"], ["elastic deformation", "returns to its original shape when the force is removed"], ["plastic deformation", "permanently deformed after the force is removed"], ["yield point", "where there's a large extension for little or no extra force"]),
W("\"Elastic means it stretches easily\", or \"elastic means it obeys Hooke's law\".", "Elastic means it **returns to its original length when the force is removed**.", "Rubber is elastic but its graph is curved. Always mention removing the force."),
X("A*", "A spring has stiffness 80 N m⁻¹ and a limit of proportionality of 20 N. A load of 15 N is hung from it, and then the spring and load are lowered so that the load is half under water, giving an upthrust of 3.0 N. (a) Find the change in the extension. (b) A second identical spring is added in series and the load is taken out of the water. Show that the limit isn't exceeded, and find the total extension.", ["(a) The force in the spring falls by 3.0 N: change \\(= \\dfrac{3.0}{80} = 0.0375\\) m, so it's 3.8 cm shorter.", "(b) In series each spring carries the full 15 N, which is less than 20 N. So Hooke's law still applies.", "Each: \\(\\dfrac{15}{80} = 0.1875\\) m. Total: \\(0.375\\) m, about 0.38 m."], "(a) 3.8 cm less (b) 0.38 m"),
C("A wire is loaded beyond its elastic limit, then unloaded. What does the unloading line look like?", ["It follows the loading line back to the origin", "It's horizontal", "It's vertical", "It's parallel to the straight part, and meets the axis at a permanent extension"], 3, "The bonds still spring back by the same amount, but the layers that slipped stay where they are."),
] } ],
sum: ["\\(\\Delta F = k\\Delta x\\) with \\(\\Delta x\\) the extension, up to the limit of proportionality.", "Series: same force, extensions add, less stiff. Parallel: share the force, stiffer.", "Elastic: returns to its original length when the force is removed.", "Plastic: permanent deformation.", "After plastic deformation, unloading is parallel to the straight part."] },

"ph-mat.3": { mins: 25,
goal: "calculate stress, strain and the Young modulus, interpret stress–strain graphs, and describe core practical 3.",
know: ["Hooke's law.", "Area of a circle.", "Prefixes: M is \\(10^6\\), G is \\(10^9\\)."],
parts: [
{ h: "Comparing materials, not samples", b: [
P("A thick steel rod is harder to stretch than a thin steel wire, and a long wire stretches more than a short one. So stiffness \\(k\\) describes the **sample**. To compare steel with copper, we need to take out the effects of thickness and length."),
P("Divide the force by the area: that's **stress**. Divide the extension by the original length: that's **strain**. Their ratio is the same for every piece of the material."),
K("Three definitions", ["Stress \\(\\sigma = \\dfrac{F}{A}\\), unit Pa.", "Strain \\(\\varepsilon = \\dfrac{\\Delta x}{x}\\), no unit.", "Young modulus \\(E = \\dfrac{\\sigma}{\\varepsilon} = \\dfrac{Fx}{A\\Delta x}\\), unit Pa. It applies to the straight part of the graph.", "Area of a wire: \\(A = \\pi r^2 = \\dfrac{\\pi d^2}{4}\\)."]),
X("Foundation", "A 2.50 m steel wire of diameter 0.560 mm stretches 1.20 mm under a 24.0 N load. Find the stress, the strain and the Young modulus.", ["\\(A = \\dfrac{\\pi(0.560 \\times 10^{-3})^2}{4} = 2.463 \\times 10^{-7}\\) m².", "\\(\\sigma = \\dfrac{24.0}{2.463 \\times 10^{-7}} = 9.74 \\times 10^7\\) Pa.", "\\(\\varepsilon = \\dfrac{1.20 \\times 10^{-3}}{2.50} = 4.80 \\times 10^{-4}\\).", "\\(E = \\dfrac{9.74 \\times 10^7}{4.80 \\times 10^{-4}} = 2.03 \\times 10^{11}\\) Pa."], "97.4 MPa; \\(4.80 \\times 10^{-4}\\); \\(2.03 \\times 10^{11}\\) Pa"),
W("\\(A = \\pi d^2\\)", "\\(A = \\pi r^2 = \\dfrac{\\pi d^2}{4}\\)", "Using the diameter as the radius makes the area 4 times too big and \\(E\\) 4 times too small."),
C("Wire X has twice the length and twice the diameter of wire Y. Same material, same load. How does X's extension compare with Y's?", ["Half", "The same", "Twice", "Four times"], 0, "\\(\\Delta x = \\dfrac{Fx}{AE}\\): length × 2, area × 4. \\(\\frac{2}{4} = \\frac{1}{2}\\)."),
] },
{ h: "Reading stress–strain graphs", b: [
G("Stress strain graphs for a brittle and a ductile material", "Glass (brittle) is straight, then snaps. Copper (ductile) has a long plastic region before it breaks. × marks breaking.", { x: [0, 10], y: [0, 10], xl: "strain", yl: "stress", l: [[0, 0, 1.6, 8.5, "c2"], [0, 0, 1.2, 4, "c1"]], c: [[x => 4 + 2.6 * (1 - Math.exp(-(x - 1.2) * 1.28)), "c1", 1.2, 8.8]], t: [[1.6, 8.9, "×", "a2"], [3.4, 8.6, "glass: brittle", "a2"], [8.9, 6.9, "×", "a1"], [6.3, 5.6, "copper: ductile", "a1"]] }),
T(["Feature", "What it tells you"], ["gradient of the straight part", "Young modulus (how stiff)"], ["highest stress", "strength: breaking stress"], ["long plastic region", "ductile: can be drawn into wires"], ["no plastic region", "brittle: breaks suddenly"]),
W("Strong means the same as stiff.", "**Stiff**: a steep gradient. **Strong**: a high breaking stress.", "Nylon fishing line is strong but not stiff; a biscuit is stiff but not strong."),
X("Exam", "A cable of Young modulus \\(2.0 \\times 10^{11}\\) Pa and breaking stress \\(4.5 \\times 10^8\\) Pa has a diameter of 8.0 mm. (a) Find the greatest load it can hold. (b) Find the extension of a 30 m length under an 8.0 kN load.", ["\\(A = \\dfrac{\\pi(8.0 \\times 10^{-3})^2}{4} = 5.03 \\times 10^{-5}\\) m².", "(a) \\(F = \\sigma A = 4.5 \\times 10^8 \\times 5.03 \\times 10^{-5} = 2.3 \\times 10^4\\) N.", "(b) \\(\\Delta x = \\dfrac{Fx}{AE} = \\dfrac{8000 \\times 30}{5.03 \\times 10^{-5} \\times 2.0 \\times 10^{11}} = 0.024\\) m."], "23 kN; 24 mm"),
N("A stress of 150 MPa produces a strain of 0.0020. What is the Young modulus in GPa?", 75, "75 GPa", "\\(\\dfrac{150 \\times 10^6}{0.0020} = 7.5 \\times 10^{10}\\) Pa."),
] },
{ h: "Core practical 3: Young modulus of a wire", b: [
P("Steel hardly stretches, so the challenge is making the extension **big enough to measure**. Use a **long, thin** wire: length gives more extension, and a small area gives a large stress."),
T(["Measure", "With", "Good practice"], ["original length", "metre ruler or tape", "from the clamp to the marker, under a small starting load to remove kinks"], ["diameter", "micrometer", "several places, and at right angles; check for zero error"], ["extension", "ruler with marker, or vernier", "read at eye level; also measure while unloading"]),
P("Plot force against extension. From \\(F = \\dfrac{EA}{x}\\Delta x\\), the gradient is \\(\\dfrac{EA}{x}\\), so \\(E = \\text{gradient} \\times \\dfrac{x}{A}\\)."),
X("A*", "A 3.00 m wire of diameter \\(0.40 \\pm 0.01\\) mm gives a force–extension graph with a gradient of \\(5.3 \\times 10^3\\) N m⁻¹. (a) Find the Young modulus. (b) Find the percentage uncertainty in the area. (c) Explain why the diameter is the most important measurement, and say how unloading the wire can show that the elastic limit wasn't passed.", ["(a) \\(A = \\dfrac{\\pi(0.40 \\times 10^{-3})^2}{4} = 1.257 \\times 10^{-7}\\) m². \\(E = \\dfrac{5.3 \\times 10^3 \\times 3.00}{1.257 \\times 10^{-7}} = 1.3 \\times 10^{11}\\) Pa.", "(b) Diameter: \\(\\dfrac{0.01}{0.40} = 2.5\\%\\). The area uses \\(d^2\\), so double it: 5%.", "(c) \\(d\\) is small, so its percentage uncertainty is large, and squaring doubles it. If the marker returns to its starting position when unloaded, the deformation was elastic."], "\\(1.3 \\times 10^{11}\\) Pa; 5%"),
C("Why should you wear safety goggles?", ["The wire becomes hot", "The wire may snap and whip back, because it stores energy", "The micrometer could break", "To see the scale better"], 1, "A stretched wire stores elastic strain energy, which is released suddenly. Put a box of sand under the load too."),
] } ],
sum: ["Stress \\(\\frac{F}{A}\\), strain \\(\\frac{\\Delta x}{x}\\), Young modulus = stress ÷ strain.", "\\(A = \\frac{\\pi d^2}{4}\\): halve the diameter and use metres.", "Stiff = steep; strong = high breaking stress; ductile = long plastic region; brittle = none.", "Practical: long thin wire, micrometer in several places; gradient of \\(F\\) against \\(\\Delta x\\) is \\(\\frac{EA}{x}\\).", "The % uncertainty in \\(d\\) doubles in the area."] },

"ph-mat.4": { mins: 15,
goal: "calculate the energy stored in a stretched object from formulas and graphs.",
know: ["Hooke's law.", "Work = area under a force–displacement graph.", "Conservation of energy."],
parts: [
{ h: "Why there's a half", b: [
P("Stretch a spring and the force you need starts at zero and grows to \\(F\\). So on average you pulled with \\(\\frac{1}{2}F\\). Work = average force × distance \\(= \\frac{1}{2}F\\Delta x\\). On a graph, it's the area of a **triangle**."),
K("Elastic strain energy", ["\\(\\Delta E_{el} = \\frac{1}{2}F\\Delta x = \\frac{1}{2}k(\\Delta x)^2\\) (if Hooke's law is obeyed)", "In general: the **area under the force–extension graph**."]),
X("Foundation", "A spring of stiffness 320 N m⁻¹ is stretched by 5.0 cm. Find the energy stored. What if it's stretched by 10 cm?", ["\\(\\frac{1}{2} \\times 320 \\times 0.050^2 = 0.40\\) J.", "At 10 cm: \\(\\frac{1}{2} \\times 320 \\times 0.10^2 = 1.6\\) J. Twice the extension, **four** times the energy."], "0.40 J; 1.6 J"),
W("Energy \\(= F\\Delta x\\), because work is force × distance.", "\\(\\frac{1}{2}F\\Delta x\\)", "The force wasn't \\(F\\) all the way. That formula is for a constant force."),
N("A wire stretches 2.0 mm under a 90 N load, obeying Hooke's law. Find the energy stored, in J.", 0.09, "0.090 J", "\\(\\frac{1}{2} \\times 90 \\times 0.0020\\)."),
] },
{ h: "Curved graphs, and energy lost", b: [
P("If the graph is curved, count squares or split it into shapes. Work out what **one square** is worth first: its height in N × its width in m."),
G("Loading and unloading curves for rubber enclosing an area", "Rubber: the loading curve (blue) is above the unloading curve (orange). The shaded loop is the energy transferred to heat in each cycle.", { x: [0, 10], y: [0, 10], xl: "extension", yl: "force", s: [[x => 9 * Math.pow(x / 9, 0.62), 0, 9, "shade", x => 9 * Math.pow(x / 9, 1.9)]], c: [[x => 9 * Math.pow(x / 9, 0.62), "c1", 0, 9], [x => 9 * Math.pow(x / 9, 1.9), "c2", 0, 9]] }),
P("The area under the loading curve is the work you do. The area under the unloading curve is what you get back. The **difference** warms the rubber: bend a rubber band quickly many times and touch it to your lip. It's also why car tyres warm up."),
C("The area under a stress–strain graph represents", ["the total energy stored", "the Young modulus", "the energy stored per unit volume", "the force needed to break it"], 2, "\\(\\dfrac{F}{A} \\times \\dfrac{\\Delta x}{x} = \\dfrac{F\\Delta x}{\\text{volume}}\\). Multiply by the volume for the energy."),
X("Exam", "A material obeys Hooke's law up to a stress of \\(3.0 \\times 10^8\\) Pa, where the strain is 0.0015. Calculate the energy stored in a \\(4.0 \\times 10^{-6}\\) m³ sample at this point.", ["Energy per m³: \\(\\frac{1}{2} \\times 3.0 \\times 10^8 \\times 0.0015 = 2.25 \\times 10^5\\) J m⁻³.", "Energy: \\(2.25 \\times 10^5 \\times 4.0 \\times 10^{-6} = 0.90\\) J."], "0.90 J"),
] },
{ h: "Springs that launch things", b: [
P("When a stretched or squashed spring is released, its elastic energy is transferred to kinetic energy (and perhaps gravitational potential energy). So it's an energy conservation question with one more store."),
X("A*", "A toy uses a spring of stiffness 450 N m⁻¹, compressed by 6.0 cm, to launch a 0.025 kg ball vertically. (a) Find the energy stored. (b) Find the greatest possible height above the compressed position. (c) The ball in fact reaches 2.7 m. Find the percentage of the energy transferred to GPE, and suggest where the rest went.", ["(a) \\(\\frac{1}{2} \\times 450 \\times 0.060^2 = 0.81\\) J.", "(b) \\(mgh = 0.81\\): \\(h = \\dfrac{0.81}{0.025 \\times 9.81} = 3.3\\) m.", "(c) \\(0.025 \\times 9.81 \\times 2.7 = 0.662\\) J, which is 82%. The rest went to kinetic and thermal energy of the spring, and to heating the air through drag."], "0.81 J; 3.3 m; 82%"),
C("A catapult's rubber is stretched twice as far (Hooke's law obeyed). How does the launch speed change, if all the energy goes to the stone?", ["It stays the same", "It's multiplied by \\(\\sqrt{2}\\)", "It doubles", "It's multiplied by 4"], 2, "Energy is 4 times bigger, and \\(\\frac{1}{2}mv^2\\) is 4 times bigger when \\(v\\) doubles."),
] } ],
sum: ["\\(\\frac{1}{2}F\\Delta x = \\frac{1}{2}k(\\Delta x)^2\\): the half is there because the force builds up from zero.", "In general: area under the force–extension graph.", "Twice the extension, four times the energy.", "Area under stress–strain: energy per unit **volume**.", "Rubber's loop: energy transferred to heat in each cycle."] },
});
})();
