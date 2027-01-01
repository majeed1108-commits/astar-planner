/* TEACH: full teaching lessons for Physics Unit 4 (WPH14), further mechanics and fields. See js/teach.js for the format.
   AI-written for this app, with every worked answer recomputed independently. Not copied from Pearson papers
   and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, ln, zig, arrowHead } = window.TEACH_KIT;
const tx = (x, y, s, cls = "", at = "start") => window.TEACH_KIT.tx(x, y, s, cls, at);
const HEAD = { c1: "pt1", c2: "pt2", c3: "pt3" };
const arr = (x1, y1, x2, y2, cls = "c2") => ln(x1, y1, x2, y2, cls) + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI).replace('class="pt2"', `class="${HEAD[cls] || "pt"}"`);
const ball = (x, y, r = 9, cls = "open") => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/>`;
const PI = Math.PI;
const FIG1 = `${ln(20, 90, 285, 90, "asy")}${arr(30, 90, 108, 90, "c1")}${ball(122, 90)}${arr(138, 84, 222, 34, "c1")}${arr(138, 96, 196, 156, "c2")}${tx(56, 80, "A before", "a1", "middle")}${tx(228, 36, "A after", "a1")}${tx(202, 160, "B after", "a2")}${tx(182, 84, "θ", "i")}${tx(168, 112, "φ", "i")}`;
const FIG2 = `<circle cx="95" cy="95" r="62" class="asy"/>${ball(95, 33)}${ball(95, 157)}${arr(91, 42, 91, 72, "c2")}${arr(99, 42, 99, 62, "c1")}${arr(91, 148, 91, 96, "c1")}${arr(99, 166, 99, 196, "c2")}${tx(165, 42, "top: T + mg = mv²/r", "")}${tx(165, 150, "bottom: T − mg = mv²/r", "")}${tx(165, 96, "blue: tension T", "a1")}${tx(165, 114, "orange: weight mg", "a2")}`;
const FIG3 = `${ln(20, 25, 130, 25, "c2")}${ln(20, 135, 130, 135, "c1")}${[35, 62, 88, 115].map(x => arr(x, 25, x, 132, "ax")).join("")}${[52.5, 80, 107.5].map(y => ln(14, y, 136, y, "c3 dash")).join("")}${tx(4, 22, "+", "a2")}${tx(4, 142, "−", "a1")}${ball(225, 80, 8, "pt2")}${[0, 45, 90, 135, 180, 225, 270, 315].map(a => arr(225 + 9 * Math.cos(a * PI / 180), 80 + 9 * Math.sin(a * PI / 180), 225 + 66 * Math.cos(a * PI / 180), 80 + 66 * Math.sin(a * PI / 180), "ax")).join("")}<circle cx="225" cy="80" r="17" class="c3 dash"/><circle cx="225" cy="80" r="26" class="c3 dash"/><circle cx="225" cy="80" r="55" class="c3 dash"/>${tx(75, 162, "uniform", "", "middle")}${tx(225, 162, "radial", "", "middle")}`;
const FIG4 = `${[30, 60, 90, 120].map(y => arr(20, y, 270, y, "ax")).join("")}${ln(125, 27, 165, 123, "c1")}${arr(145, 75, 208, 48.7, "c2")}${tx(172, 138, "coil", "a1", "middle")}${tx(212, 46, "normal", "a2")}${tx(184, 72, "θ", "i")}${tx(276, 64, "B", "i")}`;
window.TEACH = Object.assign(window.TEACH || {}, {
"ph-fmech.0": { mins: 20,
goal: "use \\(F\\Delta t = \\Delta p\\), including rebounds and force–time graphs, and explain safety features properly.",
know: ["Momentum \\(p = mv\\) as a vector.", "Newton's second and third laws.", "Areas under graphs."],
parts: [
{ h: "Newton's second law, the full version", b: [
P("Catch a cricket ball with stiff hands and it stings. Let your hands move back with the ball and it doesn't. The ball loses the same momentum both times. The difference is **how long** you take to stop it."),
P("Start from \\(F = ma\\) and write \\(a = \\dfrac{\\Delta v}{\\Delta t}\\): \\(F = \\dfrac{m\\Delta v}{\\Delta t} = \\dfrac{\\Delta p}{\\Delta t}\\). **Force is the rate of change of momentum.**"),
K("Impulse", ["\\(F = \\dfrac{\\Delta p}{\\Delta t}\\), so impulse \\(= F\\Delta t = \\Delta p\\).", "Unit: N s, which is the same as kg m s⁻¹.", "Impulse = **area under a force–time graph**."]),
X("Foundation", "A 0.16 kg ball moving at 30 m s⁻¹ is stopped in (a) 0.010 s (b) 0.080 s. Find the average force each time.", ["\\(\\Delta p = 0.16 \\times 30 = 4.8\\) kg m s⁻¹ in both cases.", "(a) \\(F = \\dfrac{4.8}{0.010} = 480\\) N.", "(b) \\(F = \\dfrac{4.8}{0.080} = 60\\) N. Eight times the time, an eighth of the force."], "480 N; 60 N"),
N("A rocket engine pushes with 1200 N for 2.5 s. What impulse does it give, in N s?", 3000, "3000 N s", "\\(1200 \\times 2.5\\)."),
] },
{ h: "Rebounds", b: [
W("A ball hits a wall at 12 m s⁻¹ and bounces back at 10 m s⁻¹, so \\(\\Delta v = 2\\) m s⁻¹.", "\\(\\Delta v = -10 - 12 = -22\\) m s⁻¹", "The velocity changed from \\(+12\\), through zero, to \\(-10\\). That's a change of 22."),
X("Exam", "A 0.058 kg tennis ball arrives at 25 m s⁻¹ and leaves the racket at 35 m s⁻¹ in the opposite direction. They're in contact for 4.0 ms. Find the average force on the ball.", ["Take the final direction as positive: \\(u = -25\\), \\(v = +35\\).", "\\(\\Delta p = 0.058 \\times (35 - (-25)) = 3.48\\) kg m s⁻¹.", "\\(F = \\dfrac{3.48}{4.0 \\times 10^{-3}} = 870\\) N, in the direction it leaves."], "870 N"),
C("Two identical balls hit a wall at the same speed. A sticks; B bounces straight back at the same speed. How do the impulses on them compare?", ["They're equal", "A's is twice B's", "B's is twice A's", "B's is zero"], 2, "A: from \\(mv\\) to 0. B: from \\(mv\\) to \\(-mv\\), a change of \\(2mv\\)."),
] },
{ h: "Force–time graphs, safety and core practical 9", b: [
G("Force time graph of a triangular pulse", "Force on a ball during a kick. The area under the graph is the change in momentum.", { x: [-1.3, 12], y: [0, 2000], h: 200, xl: "t / ms", yl: "F / N", s: [[x => x < 4 ? 400 * x : 1600 - 320 * (x - 4) * 0.8333, 0, 10, "shade"]], l: [[0, 0, 4, 1600, "c1"], [4, 1600, 10, 0, "c1"]], tx: [[4, "4"], [10, "10"]], ty: [[1600, "1600"]] }),
X("Exam", "The graph shows the force on a 0.43 kg ball that was at rest. Find its final speed.", ["Area of the triangle: \\(\\frac{1}{2} \\times 10 \\times 10^{-3} \\times 1600 = 8.0\\) N s.", "\\(\\Delta p = 8.0 = 0.43v\\), so \\(v = 18.6\\) m s⁻¹, about 19 m s⁻¹."], "19 m s⁻¹"),
P("**Explaining a safety feature** (crumple zone, airbag, helmet, knee-bend). Three steps: the change in momentum is **the same**; the feature **increases the time** taken; since \\(F = \\dfrac{\\Delta p}{\\Delta t}\\), the **force is smaller**."),
W("\"An airbag absorbs the force\", or \"reduces the momentum\".", "\"The airbag increases the time over which the **same** change in momentum happens, so the average force is smaller.\"", "You go from 30 m s⁻¹ to 0 with or without an airbag. The momentum change can't be altered."),
P("**Core practical 9**: a falling mass pulls a trolley, and light gates give its velocity at two places and the time between them. Keep the **total** moving mass constant by moving masses from the trolley to the hanger. Plot the change in momentum of the **whole system** against \\(Ft\\): a straight line through the origin with gradient 1."),
X("A*", "Water from a hose hits a wall at 20 m s⁻¹ at a rate of 1.5 kg per second and runs down it without bouncing. (a) Find the force on the wall. (b) Name the law you used to go from the force on the water to the force on the wall. (c) What would the force be if the water bounced straight back at 5.0 m s⁻¹?", ["(a) Each second, 1.5 kg loses 20 m s⁻¹: \\(\\dfrac{\\Delta p}{\\Delta t} = 1.5 \\times 20 = 30\\) N.", "(b) That's the force **on the water**. By Newton's third law, the water pushes the wall with 30 N in the opposite direction.", "(c) \\(\\Delta v = 25\\) m s⁻¹, so \\(1.5 \\times 25 = 37.5\\) N, about 38 N."], "30 N; third law; 38 N"),
] } ],
sum: ["\\(F = \\frac{\\Delta p}{\\Delta t}\\); impulse \\(F\\Delta t = \\Delta p\\).", "Area under \\(F\\)–\\(t\\) is the impulse.", "Rebound: velocities have opposite signs, so the sizes add.", "Safety: same \\(\\Delta p\\), longer time, smaller force.", "Flowing water: use mass per second × change in velocity."] },

"ph-fmech.1": { mins: 20,
goal: "conserve momentum in two perpendicular directions, and describe core practical 10.",
know: ["Resolving vectors.", "Conservation of momentum in one dimension."],
parts: [
{ h: "Two separate sums", b: [
P("Snooker balls rarely collide head-on. They fly apart at angles. Momentum is a vector, so it's conserved in **every** direction separately. Choose two directions at right angles and do the one-dimensional sum twice."),
V(300, 180, "Ball A moving right hits stationary ball B, and they move apart at angles above and below the original line", FIG1, "B was at rest. All the momentum was along the dashed line, so the up and down parts afterwards must cancel."),
K("Method", ["1. Choose \\(x\\) along the original motion and \\(y\\) at right angles to it.", "2. Resolve **every** momentum: \\(mv\\cos\\theta\\) along \\(x\\), \\(mv\\sin\\theta\\) along \\(y\\), with signs.", "3. Total \\(x\\) before = total \\(x\\) after. Total \\(y\\) before = total \\(y\\) after.", "4. Combine the unknown components: Pythagoras, then \\(\\tan\\)."]),
C("A ball moving along \\(x\\) hits a stationary ball. What is the total \\(y\\)-momentum **after** the collision?", ["Zero", "Equal to the \\(x\\)-momentum", "Half the original momentum", "It depends on the angle"], 0, "It was zero before, so it's zero after. One ball's upward part equals the other's downward part."),
] },
{ h: "Working one through", b: [
X("Exam", "A 0.20 kg ball moving at 6.0 m s⁻¹ hits an identical ball at rest. Afterwards the first moves at 4.0 m s⁻¹ at 40° above the original direction. Find the velocity of the second ball.", ["**Along \\(x\\)**: \\(0.20 \\times 6.0 = 0.20 \\times 4.0\\cos 40° + 0.20v_x\\), so \\(v_x = 6.0 - 3.064 = 2.936\\) m s⁻¹.", "**Along \\(y\\)**: \\(0 = 4.0\\sin 40° + v_y\\), so \\(v_y = -2.571\\) m s⁻¹.", "Speed: \\(\\sqrt{2.936^2 + 2.571^2} = 3.9\\) m s⁻¹.", "Direction: \\(\\tan\\phi = \\dfrac{2.571}{2.936}\\), so 41° below the original direction."], "3.9 m s⁻¹ at 41° below"),
W("Adding the speeds: \\(6.0 = 4.0 + v\\).", "Resolve first. Only components in the **same direction** can be added.", "Momentum is a vector. \\(4.0 + 3.9\\) isn't 6.0, and it doesn't need to be."),
N("A 3.0 kg object moves east at 4.0 m s⁻¹ and a 2.0 kg object moves north at 8.0 m s⁻¹. They collide and stick. What is their speed afterwards, in m s⁻¹?", 4, "4.0 m s⁻¹", "East 12, north 16: total \\(\\sqrt{12^2 + 16^2} = 20\\) kg m s⁻¹, divided by 5.0 kg."),
] },
{ h: "Explosions and core practical 10", b: [
P("If something at rest breaks into three pieces, their momenta drawn tip to tail make a **closed triangle**, because the total is zero."),
P("**Core practical 10**: film a collision between two ball bearings from **directly above**, with a ruler in the picture. Play it back frame by frame. Distance between positions ÷ (number of frames × time per frame) gives the speed; measure the angles too. Then check both components."),
T(["Possible problem", "What to do"], ["camera at an angle (parallax)", "mount it directly above"], ["blurred balls", "higher frame rate, good lighting"], ["friction slows the balls", "use positions just before and just after the collision"]),
X("A*", "A stationary nucleus decays and emits an electron with momentum \\(5.0 \\times 10^{-22}\\) kg m s⁻¹ due east and an antineutrino with momentum \\(2.0 \\times 10^{-22}\\) kg m s⁻¹ due north. (a) Find the magnitude and direction of the momentum of the recoiling nucleus. (b) The nucleus has mass \\(2.3 \\times 10^{-26}\\) kg. Find its speed. (c) Explain how such results led physicists to propose the antineutrino.", ["(a) The total must be zero, so the nucleus's momentum balances the other two: \\(5.0\\) west and \\(2.0\\) south.", "\\(\\sqrt{5.0^2 + 2.0^2} \\times 10^{-22} = 5.4 \\times 10^{-22}\\) kg m s⁻¹, at \\(\\tan^{-1}\\left(\\frac{2.0}{5.0}\\right) = 22°\\) south of west.", "(b) \\(v = \\dfrac{5.39 \\times 10^{-22}}{2.3 \\times 10^{-26}} = 2.3 \\times 10^4\\) m s⁻¹.", "(c) If only the electron were emitted, the nucleus would recoil in exactly the opposite direction. It often doesn't, so an unseen particle must carry the missing momentum."], "\\(5.4 \\times 10^{-22}\\) kg m s⁻¹, 22° south of west; \\(2.3 \\times 10^4\\) m s⁻¹"),
C("A firework at rest explodes into three pieces of equal mass. Two move at right angles to each other at the same speed \\(v\\). What is the speed of the third?", ["\\(v\\)", "\\(2v\\)", "\\(\\dfrac{v}{\\sqrt{2}}\\)", "\\(\\sqrt{2}v\\)"], 3, "It balances the resultant of two equal perpendicular momenta: \\(\\sqrt{v^2 + v^2}\\)."),
] } ],
sum: ["Conserve momentum separately along \\(x\\) and \\(y\\).", "Resolve with the right sign, then recombine with Pythagoras and tan.", "Target at rest: total \\(y\\)-momentum is zero.", "From rest: the momenta form a closed polygon.", "Practical: camera directly above, scale in view, frame-by-frame analysis."] },

"ph-fmech.2": { mins: 15,
goal: "decide whether a collision is elastic, and use \\(E_k = \\frac{p^2}{2m}\\).",
know: ["Conservation of momentum.", "Kinetic energy."],
parts: [
{ h: "What's conserved?", b: [
P("Two lumps of clay collide and stop dead. The momentum was zero in total and still is. But the kinetic energy has gone, into heat and squashing the clay. So momentum and kinetic energy are two **different** accounts, and only one of them always balances."),
T(["", "Elastic", "Inelastic"], ["total momentum", "conserved", "conserved"], ["total energy", "conserved", "conserved"], ["kinetic energy", "**conserved**", "**not** conserved"]),
W("\"It's inelastic because momentum wasn't conserved.\"", "\"It's inelastic because **kinetic energy** wasn't conserved.\"", "Momentum is conserved in every collision with no external forces. It can't tell you which kind it is."),
X("Foundation", "A 2.0 kg trolley moving at 3.0 m s⁻¹ hits a stationary 1.0 kg trolley. Afterwards they move at 1.0 and 4.0 m s⁻¹ in the same direction. Is the collision elastic?", ["Momentum check: \\(6.0 = 2.0 \\times 1.0 + 1.0 \\times 4.0 = 6.0\\). Good.", "KE before: \\(\\frac{1}{2} \\times 2.0 \\times 3.0^2 = 9.0\\) J.", "KE after: \\(\\frac{1}{2} \\times 2.0 \\times 1.0^2 + \\frac{1}{2} \\times 1.0 \\times 4.0^2 = 1.0 + 8.0 = 9.0\\) J.", "Kinetic energy is conserved, so it's elastic."], "Elastic (9.0 J before and after)"),
C("Two objects collide and stick together. The collision is", ["elastic", "always inelastic", "elastic if they're heavy", "impossible"], 1, "Sticking together loses the greatest possible amount of kinetic energy."),
] },
{ h: "A shortcut: kinetic energy from momentum", b: [
P("\\(E_k = \\frac{1}{2}mv^2\\). Put \\(v = \\dfrac{p}{m}\\): \\(E_k = \\dfrac{1}{2}m \\times \\dfrac{p^2}{m^2} = \\dfrac{p^2}{2m}\\)."),
K("Kinetic energy and momentum", ["\\(E_k = \\dfrac{p^2}{2m}\\) (for speeds much less than \\(c\\))", "Same momentum: the **lighter** object has **more** kinetic energy."]),
X("Exam", "An electron has momentum \\(2.4 \\times 10^{-24}\\) kg m s⁻¹. Find its kinetic energy in eV.", ["\\(E_k = \\dfrac{(2.4 \\times 10^{-24})^2}{2 \\times 9.11 \\times 10^{-31}} = 3.16 \\times 10^{-18}\\) J.", "\\(\\dfrac{3.16 \\times 10^{-18}}{1.60 \\times 10^{-19}} = 20\\) eV."], "20 eV"),
N("An object's momentum doubles. By what factor does its kinetic energy increase?", 4, "4", "\\(E_k \\propto p^2\\)."),
] },
{ h: "Sharing the energy of a decay", b: [
P("A stationary nucleus emits an alpha particle. Their momenta are equal and opposite, so \\(E_k = \\dfrac{p^2}{2m}\\) says that the energy is shared in the **inverse** ratio of the masses. The light alpha takes nearly all of it."),
W("\"The alpha and the nucleus have equal momenta, so they have equal kinetic energies.\"", "Equal momenta, but very **unequal** kinetic energies.", "Think of a rifle and its bullet: the bullet does the damage."),
X("A*", "A stationary radon-222 nucleus emits an alpha particle (4 u), leaving polonium-218. The total kinetic energy released is 5.59 MeV. (a) Show that the alpha's share is \\(\\dfrac{218}{222}\\). (b) Find the alpha's kinetic energy in J and its speed. (u \\(= 1.66 \\times 10^{-27}\\) kg)", ["(a) Same \\(p\\): \\(\\dfrac{E_\\alpha}{E_{Po}} = \\dfrac{m_{Po}}{m_\\alpha} = \\dfrac{218}{4}\\). So the alpha has 218 parts out of \\(218 + 4 = 222\\).", "(b) \\(E_\\alpha = \\dfrac{218}{222} \\times 5.59 = 5.49\\) MeV \\(= 5.49 \\times 10^6 \\times 1.60 \\times 10^{-19} = 8.78 \\times 10^{-13}\\) J.", "\\(v = \\sqrt{\\dfrac{2 \\times 8.78 \\times 10^{-13}}{4 \\times 1.66 \\times 10^{-27}}} = 1.63 \\times 10^7\\) m s⁻¹."], "\\(8.78 \\times 10^{-13}\\) J; \\(1.63 \\times 10^7\\) m s⁻¹"),
N("Two fragments of masses 1.0 kg and 3.0 kg fly apart from rest, sharing 80 J of kinetic energy. How much does the 1.0 kg one get, in J?", 60, "60 J", "Inverse ratio 3 : 1. \\(\\frac{3}{4} \\times 80\\)."),
] } ],
sum: ["Momentum and total energy are always conserved; kinetic energy only if elastic.", "Compare total KE before and after to decide.", "\\(E_k = \\frac{p^2}{2m}\\).", "Equal momenta: lighter object, more kinetic energy.", "From rest: KE shares are in the inverse ratio of the masses."] },

"ph-fmech.3": { mins: 12,
goal: "convert between degrees and radians and use \\(\\omega = \\frac{2\\pi}{T} = 2\\pi f\\) and \\(v = \\omega r\\).",
know: ["Circumference \\(= 2\\pi r\\).", "Period and frequency."],
parts: [
{ h: "Radians: measuring angle by length", b: [
P("Take a piece of string as long as the radius and lay it along the edge of the circle. The angle it covers is **one radian**. The whole edge is \\(2\\pi r\\) long, so \\(2\\pi\\) radii fit round it: a full turn is \\(2\\pi\\) radians."),
K("Radians", ["\\(\\theta = \\dfrac{s}{r}\\) (arc length ÷ radius), so \\(s = r\\theta\\).", "\\(360° = 2\\pi\\) rad. Degrees → radians: × \\(\\dfrac{\\pi}{180}\\).", "1 rad ≈ 57.3°."]),
X("Foundation", "Convert 75° to radians, and find the length of the arc it cuts off on a circle of radius 0.40 m.", ["\\(75 \\times \\dfrac{\\pi}{180} = 1.31\\) rad.", "\\(s = r\\theta = 0.40 \\times 1.31 = 0.52\\) m."], "1.31 rad; 0.52 m"),
N("How many degrees is 2.0 rad? Give 3 significant figures.", 114.5916, "115°", "\\(2.0 \\times \\dfrac{180}{\\pi}\\).", 0.005),
] },
{ h: "Angular velocity", b: [
P("On a roundabout, a child at the edge and a child near the middle go round together: same angle each second, same **angular velocity**. But the one at the edge covers more ground in that time, so has a bigger **speed**."),
K("Angular velocity", ["\\(\\omega = \\dfrac{\\Delta\\theta}{\\Delta t} = \\dfrac{2\\pi}{T} = 2\\pi f\\), unit rad s⁻¹.", "\\(v = \\omega r\\)", "rpm → rad s⁻¹: divide by 60, then multiply by \\(2\\pi\\)."]),
X("Exam", "A washing machine drum of diameter 0.50 m spins at 1200 rpm. Find its angular velocity and the speed of its edge.", ["\\(f = \\dfrac{1200}{60} = 20\\) Hz.", "\\(\\omega = 2\\pi \\times 20 = 126\\) rad s⁻¹.", "\\(r = 0.25\\) m. \\(v = 126 \\times 0.25 = 31\\) m s⁻¹."], "126 rad s⁻¹; 31 m s⁻¹"),
W("\\(\\omega = 2\\pi \\times 1200\\)", "Convert to revolutions per **second** first.", "rpm means per minute. Also watch for diameter given instead of radius."),
C("Point Q is twice as far from the centre of a spinning disc as point P. Compared with P, Q has", ["twice the angular velocity and the same speed", "half the angular velocity", "the same angular velocity and twice the speed", "the same angular velocity and speed"], 2, "\\(v = \\omega r\\) with \\(\\omega\\) the same for the whole disc."),
] },
{ h: "Around the Earth", b: [
X("A*", "(a) Find the angular velocity of the Earth's rotation. (b) Find the speed of a point on the equator (\\(R = 6.37 \\times 10^6\\) m) and of a point at latitude 51°. (c) Two satellites orbit in the same direction with periods of 90 min and 24 h. Starting in line, how long is it until they are next in line?", ["(a) \\(\\omega = \\dfrac{2\\pi}{24 \\times 3600} = 7.27 \\times 10^{-5}\\) rad s⁻¹.", "(b) Equator: \\(v = \\omega R = 463\\) m s⁻¹. At 51° the circle has radius \\(R\\cos 51°\\): \\(463 \\times 0.629 = 291\\) m s⁻¹.", "(c) The faster must gain one whole turn: \\(\\left(\\dfrac{2\\pi}{1.5} - \\dfrac{2\\pi}{24}\\right)t = 2\\pi\\), with \\(t\\) in hours.", "\\(t = \\dfrac{1}{0.6667 - 0.0417} = 1.6\\) h."], "\\(7.27 \\times 10^{-5}\\) rad s⁻¹; 463 and 291 m s⁻¹; 1.6 h"),
N("A wheel of radius 0.30 m rolls along at 12 m s⁻¹. What is its angular velocity, in rad s⁻¹?", 40, "40 rad s⁻¹", "\\(\\omega = \\frac{v}{r}\\)."),
C("Why is the speed of the Earth's surface zero at the poles?", ["The Earth isn't spinning there", "The angular velocity is zero there", "Gravity is stronger there", "The distance from the axis is zero there"], 3, "\\(v = \\omega r\\) with \\(r = 0\\); \\(\\omega\\) is the same everywhere."),
] } ],
sum: ["\\(\\theta = \\frac{s}{r}\\) in radians; \\(2\\pi\\) rad = 360°.", "\\(\\omega = \\frac{2\\pi}{T} = 2\\pi f\\).", "\\(v = \\omega r\\): same \\(\\omega\\) everywhere on a rigid body, bigger \\(v\\) further out.", "rpm: divide by 60, multiply by \\(2\\pi\\).", "\\(r\\) is the distance from the axis, not always the radius of the object."] },

"ph-fmech.4": { mins: 25,
goal: "explain why circular motion needs a resultant force towards the centre, and solve problems with real forces.",
know: ["Newton's laws.", "Resolving forces.", "\\(v = \\omega r\\)."],
parts: [
{ h: "Turning is accelerating", b: [
P("Swing a ball on a string at a constant speed. Its speed doesn't change but its **direction** does, so its **velocity** does, so it's accelerating. By Newton's first law, left alone it would go straight. Something must keep pulling it round: the string, always pulling **towards the centre**."),
K("Centripetal acceleration and force", ["\\(a = \\dfrac{v^2}{r} = r\\omega^2\\), towards the centre.", "Resultant force towards the centre: \\(F = \\dfrac{mv^2}{r} = mr\\omega^2\\).", "\"Centripetal\" describes the **direction** of the resultant. It isn't an extra force."]),
W("A ball on a string has tension inwards and a \"centrifugal force\" outwards, which balance.", "The only horizontal force is the tension, and it's **unbalanced**.", "If the forces balanced, it would move in a straight line."),
X("Foundation", "A 1200 kg car goes round a flat bend of radius 50 m at 14 m s⁻¹. Find the centripetal force and say what provides it.", ["\\(F = \\dfrac{1200 \\times 14^2}{50} = 4700\\) N.", "It's the **friction** between the tyres and the road."], "4700 N, from friction"),
C("The string breaks. Which way does the ball go?", ["Directly away from the centre", "Along the tangent to the circle", "In a wider circle", "Towards the centre"], 1, "With no force it carries on with the velocity it had at that instant (Newton's first law)."),
] },
{ h: "Vertical circles", b: [
P("Draw the real forces, then write **towards the centre − away from the centre \\(= \\dfrac{mv^2}{r}\\)**. At the **bottom**, up is towards the centre. At the **top**, down is."),
V(350, 205, "Forces at the top and bottom of a vertical circle", FIG2, "At the top both forces point to the centre. At the bottom the tension must beat the weight."),
X("Exam", "A 0.30 kg ball on a 0.80 m string moves in a vertical circle. Find the tension (a) at the bottom, where its speed is 7.0 m s⁻¹ (b) at the top, where its speed is 4.2 m s⁻¹.", ["Weight: \\(0.30 \\times 9.81 = 2.94\\) N.", "(a) \\(T - 2.94 = \\dfrac{0.30 \\times 7.0^2}{0.80} = 18.4\\), so \\(T = 21\\) N.", "(b) \\(T + 2.94 = \\dfrac{0.30 \\times 4.2^2}{0.80} = 6.62\\), so \\(T = 3.7\\) N."], "21 N; 3.7 N"),
N("What is the minimum speed, in m s⁻¹, of a ball at the top of a vertical circle of radius 0.80 m if the string is to stay tight?", 2.80143, "2.8 m s⁻¹", "Just tight: \\(T = 0\\), so \\(mg = \\dfrac{mv^2}{r}\\) and \\(v = \\sqrt{gr}\\).", 0.01),
] },
{ h: "Tilted forces", b: [
P("In a conical pendulum or on a banked track, a single tilted force does two jobs. Its **vertical** component balances the weight, because there's no vertical acceleration. Its **horizontal** component is the centripetal force."),
X("A*", "A 0.25 kg ball on a 1.20 m string moves in a horizontal circle, with the string at 30° to the vertical. (a) Find the tension. (b) Find the speed of the ball and the time for one revolution. (c) The ball is replaced by one of twice the mass at the same angle. What happens to the speed?", ["(a) Vertical: \\(T\\cos 30° = 0.25 \\times 9.81\\), so \\(T = 2.83\\) N.", "(b) Radius: \\(r = 1.20\\sin 30° = 0.600\\) m.", "Horizontal: \\(T\\sin 30° = \\dfrac{mv^2}{r}\\). Divide by the vertical equation: \\(\\tan 30° = \\dfrac{v^2}{gr}\\).", "\\(v = \\sqrt{9.81 \\times 0.600 \\times \\tan 30°} = 1.84\\) m s⁻¹. \\(T = \\dfrac{2\\pi \\times 0.600}{1.84} = 2.0\\) s.", "(c) The mass cancelled, so the speed is the same (the tension doubles)."], "2.83 N; 1.84 m s⁻¹; 2.0 s; unchanged"),
W("Using \\(r = 1.20\\) m, the length of the string.", "\\(r = 1.20\\sin 30°\\)", "\\(r\\) is the radius of the **circle**, measured horizontally."),
C("Why does a passenger feel pushed outwards when a car turns?", ["An outward force acts on them", "Gravity acts sideways", "Their body tends to carry on in a straight line while the car turns", "Friction pushes them outwards"], 2, "The door or seat has to push them **inwards** to make them turn with the car."),
] } ],
sum: ["Changing direction is accelerating: \\(a = \\frac{v^2}{r} = r\\omega^2\\) towards the centre.", "\\(\\frac{mv^2}{r}\\) is the **resultant** of real forces. Never draw it as an extra arrow.", "Top: \\(T + mg\\). Bottom: \\(T - mg\\).", "Just keeping contact at the top: \\(v = \\sqrt{gr}\\).", "Tilted force: vertical part balances weight, horizontal part is \\(\\frac{mv^2}{r}\\)."] },

"ph-field.0": { mins: 20,
goal: "use Coulomb's law and electric field strength for point charges, and add fields as vectors.",
know: ["Charge in coulombs.", "Vectors.", "Gravitational field strength as force per kg."],
parts: [
{ h: "Force at a distance", b: [
P("Rub a balloon on your hair and it picks up bits of paper without touching them. Around every charge there's a region, a **field**, where any other charge feels a force. Like charges repel; opposite charges attract."),
K("Coulomb's law (point charges)", ["\\(F = \\dfrac{Q_1Q_2}{4\\pi\\varepsilon_0r^2} = \\dfrac{kQ_1Q_2}{r^2}\\), with \\(k = 8.99 \\times 10^9\\) N m² C⁻².", "An **inverse square** law: double the distance, a quarter of the force.", "\\(r\\) is measured between **centres**."]),
X("Foundation", "Two small spheres with charges +3.0 nC and −5.0 nC are 4.0 cm apart. Find the force on each.", ["\\(F = \\dfrac{8.99 \\times 10^9 \\times 3.0 \\times 10^{-9} \\times 5.0 \\times 10^{-9}}{(4.0 \\times 10^{-2})^2}\\)", "\\(= 8.4 \\times 10^{-5}\\) N, attractive. The force is the same size on both (Newton's third law)."], "\\(8.4 \\times 10^{-5}\\) N, attraction"),
W("Forgetting to square \\(r\\), or leaving it in cm.", "\\((4.0 \\times 10^{-2})^2 = 1.6 \\times 10^{-3}\\)", "Write \\(r^2\\) out separately if it keeps catching you."),
N("Two charges repel with 36 µN. The distance between them is made 3 times bigger. What is the force now, in µN?", 4, "4.0", "\\(36 \\div 3^2\\)."),
] },
{ h: "Field strength", b: [
P("To describe the field without caring what you'll put in it, give the force on **each coulomb**. It's just like \\(g\\), the force on each kilogram."),
K("Electric field strength", ["**Definition**: force per unit **positive** charge, \\(E = \\dfrac{F}{Q}\\), unit N C⁻¹.", "It's a **vector**: the way a positive charge would be pushed.", "Point charge: \\(E = \\dfrac{Q}{4\\pi\\varepsilon_0r^2}\\)."]),
W("\"An electric field is where there is electricity.\"", "\"A region where a **charged particle** experiences a **force**.\"", "Two marks: the charged particle, and the force."),
X("Exam", "A metal sphere of radius 12 cm has a charge of 0.20 µC. Find the field strength at its surface, and the force on an electron there.", ["The sphere acts as though all its charge were at the centre: \\(r = 0.12\\) m.", "\\(E = \\dfrac{8.99 \\times 10^9 \\times 0.20 \\times 10^{-6}}{0.12^2} = 1.25 \\times 10^5\\) N C⁻¹.", "\\(F = EQ = 1.25 \\times 10^5 \\times 1.60 \\times 10^{-19} = 2.0 \\times 10^{-14}\\) N, towards the sphere."], "\\(1.25 \\times 10^5\\) N C⁻¹; \\(2.0 \\times 10^{-14}\\) N"),
C("An electron is in a field that points north. Which way is the force on it?", ["North", "East", "West", "South"], 3, "The field's direction is for a **positive** charge. A negative one is pushed the other way."),
] },
{ h: "Two charges: add the vectors", b: [
P("Put an imaginary +1 C at the point and ask which way **each** charge pushes it. Same way: add. Opposite ways: subtract. At an angle: resolve."),
X("A*", "Charges of +8.0 nC (A) and +2.0 nC (B) are 30 cm apart. (a) Find the resultant field strength at the midpoint. (b) Find the point between them where the field is zero. (c) B is changed to −2.0 nC. Find the field at the midpoint now.", ["(a) At \\(r = 0.15\\) m: \\(E_A = \\dfrac{8.99 \\times 10^9 \\times 8.0 \\times 10^{-9}}{0.0225} = 3196\\) and \\(E_B = 799\\) N C⁻¹.", "They push in opposite directions: \\(3196 - 799 = 2400\\) N C⁻¹, towards B.", "(b) At distance \\(x\\) from A: \\(\\dfrac{8.0}{x^2} = \\dfrac{2.0}{(0.30 - x)^2}\\). Square root: \\(\\dfrac{x}{0.30 - x} = 2\\), so \\(x = 0.20\\) m from A.", "(c) Now B attracts the test charge, so both push it towards B: \\(3196 + 799 = 4000\\) N C⁻¹."], "2400 N C⁻¹; 20 cm from A; 4000 N C⁻¹"),
C("In which region can the field of two **unequal like** charges be zero?", ["Between them, nearer the smaller charge", "Between them, nearer the larger charge", "Outside them, beyond the larger", "Nowhere"], 0, "You need to be further from the bigger one for the two to cancel."),
] } ],
sum: ["\\(F = \\frac{Q_1Q_2}{4\\pi\\varepsilon_0r^2}\\): inverse square, centre to centre.", "\\(E = \\frac{F}{Q}\\): force per unit positive charge; a vector.", "Point charge or sphere: \\(E = \\frac{Q}{4\\pi\\varepsilon_0r^2}\\).", "Electrons are pushed against the field.", "Two charges: draw each field at the point, then add as vectors."] },

"ph-field.1": { mins: 20,
goal: "use electric potential and uniform fields, and draw field lines and equipotentials correctly.",
know: ["Electric field strength.", "P.d. as energy per coulomb: \\(W = QV\\)."],
parts: [
{ h: "Potential: electrical height", b: [
P("A ball rolls downhill, from high to low. A positive charge \"rolls\" from high **potential** to low. Potential is energy per coulomb, just as height is (roughly) energy per kilogram. It's a **scalar**: no direction, so potentials just add."),
K("Potential", ["**Definition**: the work done **per unit positive charge** in bringing it **from infinity** to that point.", "Point charge: \\(V = \\dfrac{Q}{4\\pi\\varepsilon_0r}\\). Just \\(r\\), **not** \\(r^2\\).", "Work to move \\(Q\\) through \\(\\Delta V\\): \\(W = Q\\Delta V\\)."]),
T(["", "Field strength \\(E\\)", "Potential \\(V\\)"], ["formula", "\\(\\dfrac{kQ}{r^2}\\)", "\\(\\dfrac{kQ}{r}\\)"], ["type", "vector", "scalar"], ["unit", "N C⁻¹ or V m⁻¹", "V"], ["two charges", "add as vectors", "add with signs"]),
X("Foundation", "Find the potential 0.20 m from a +6.0 nC charge, and the work done in moving a +2.0 nC charge there from a long way away.", ["\\(V = \\dfrac{8.99 \\times 10^9 \\times 6.0 \\times 10^{-9}}{0.20} = 270\\) V.", "\\(W = QV = 2.0 \\times 10^{-9} \\times 270 = 5.4 \\times 10^{-7}\\) J."], "270 V; \\(5.4 \\times 10^{-7}\\) J"),
C("Midway between charges of \\(+Q\\) and \\(-Q\\), which is true?", ["\\(E = 0\\) and \\(V = 0\\)", "\\(E\\) is not 0, but \\(V = 0\\)", "\\(E = 0\\), but \\(V\\) is not 0", "Neither is 0"], 1, "The potentials cancel (\\(+\\) and \\(-\\)). The fields point the same way, so they add."),
] },
{ h: "Uniform fields", b: [
P("Two parallel plates with a p.d. between them make the same field everywhere in the gap. The steeper the \"hill\", the stronger the field: \\(E\\) is the **potential gradient**."),
K("Between parallel plates", ["\\(E = \\dfrac{V}{d}\\), in V m⁻¹ (the same as N C⁻¹).", "In general \\(E = -\\dfrac{\\Delta V}{\\Delta r}\\): the field points **down** the potential hill, from high to low."]),
X("Exam", "Plates 8.0 mm apart have a p.d. of 400 V. Find (a) the field strength (b) the force on an electron (c) the kinetic energy and speed it gains crossing from the negative to the positive plate, from rest.", ["(a) \\(E = \\dfrac{400}{8.0 \\times 10^{-3}} = 5.0 \\times 10^4\\) V m⁻¹.", "(b) \\(F = EQ = 8.0 \\times 10^{-15}\\) N.", "(c) \\(W = QV = 1.60 \\times 10^{-19} \\times 400 = 6.4 \\times 10^{-17}\\) J. \\(v = \\sqrt{\\dfrac{2 \\times 6.4 \\times 10^{-17}}{9.11 \\times 10^{-31}}} = 1.2 \\times 10^7\\) m s⁻¹."], "\\(5.0 \\times 10^4\\) V m⁻¹; \\(8.0 \\times 10^{-15}\\) N; \\(6.4 \\times 10^{-17}\\) J, \\(1.2 \\times 10^7\\) m s⁻¹"),
N("A charged oil drop of weight \\(4.8 \\times 10^{-15}\\) N hangs still between plates where \\(E = 1.0 \\times 10^4\\) V m⁻¹. How many extra electrons does it have?", 3, "3", "\\(Q = \\dfrac{W}{E} = 4.8 \\times 10^{-19}\\) C, and \\(\\dfrac{4.8}{1.6} = 3\\)."),
] },
{ h: "Drawing fields", b: [
V(300, 170, "Uniform field between plates with equipotentials, and a radial field with circular equipotentials", FIG3, "Field lines (arrows) and equipotentials (green dashes). They always cross at right angles."),
T(["", "Uniform", "Radial"], ["field lines", "parallel, equally spaced", "straight out from the centre, spreading"], ["equipotentials", "parallel planes, equally spaced", "circles, getting **further apart** outwards"]),
W("Equally spaced circles round a point charge.", "The gaps must get wider.", "The field gets weaker further out, so you must go further to drop by the same number of volts."),
X("A*", "An isolated sphere of radius 5.0 cm is at a potential of 900 V. (a) Find its charge. (b) At what distance from the centre is the potential 300 V? (c) Estimate the field strength halfway between the 300 V and 200 V equipotentials, using the potential gradient, and compare it with the exact value.", ["(a) \\(Q = \\dfrac{Vr}{k} = \\dfrac{900 \\times 0.050}{8.99 \\times 10^9} = 5.0 \\times 10^{-9}\\) C.", "(b) \\(V \\propto \\dfrac{1}{r}\\): a third of the potential at three times the distance, 15 cm.", "(c) 200 V is at 22.5 cm. Gradient: \\(\\dfrac{100}{0.225 - 0.150} = 1330\\) V m⁻¹.", "Exact at 18.75 cm: \\(\\dfrac{kQ}{r^2} = \\dfrac{45}{0.1875^2} = 1280\\) V m⁻¹. Close, since the gradient is an average over the gap."], "5.0 nC; 15 cm; about 1300 V m⁻¹"),
C("How much work is done moving a charge of 3 µC along a 50 V equipotential?", ["150 µJ", "50 J", "None", "It depends on the distance"], 2, "The potential doesn't change, so \\(W = Q\\Delta V = 0\\)."),
] } ],
sum: ["Potential: work per unit positive charge from infinity; scalar; \\(V = \\frac{Q}{4\\pi\\varepsilon_0r}\\).", "Field = potential gradient, from high to low potential.", "Plates: \\(E = \\frac{V}{d}\\).", "\\(W = Q\\Delta V\\); zero along an equipotential.", "Field lines cross equipotentials at 90°. Radial equipotentials spread out."] },

"ph-field.2": { mins: 15,
goal: "use \\(C = \\frac{Q}{V}\\) and the energy formulas, and explain where the ½ comes from.",
know: ["Charge and p.d.", "Energy from the area under a graph."],
parts: [
{ h: "A store for charge", b: [
P("A capacitor is two metal plates with an insulator between. Connect a battery and electrons are pulled off one plate and pushed onto the other, until the p.d. between the plates equals the battery's. One plate has \\(+Q\\), the other \\(-Q\\)."),
K("Capacitance", ["\\(C = \\dfrac{Q}{V}\\): the **charge stored per unit p.d.** Unit: farad, F \\(=\\) C V⁻¹.", "Typical values: µF (\\(10^{-6}\\)), nF (\\(10^{-9}\\)), pF (\\(10^{-12}\\))."]),
X("Foundation", "A 470 µF capacitor is charged to 12 V. Find the charge stored and the number of electrons moved.", ["\\(Q = CV = 470 \\times 10^{-6} \\times 12 = 5.64 \\times 10^{-3}\\) C.", "\\(\\dfrac{5.64 \\times 10^{-3}}{1.60 \\times 10^{-19}} = 3.5 \\times 10^{16}\\) electrons."], "5.6 mC; \\(3.5 \\times 10^{16}\\)"),
W("\"Capacitance is how much charge a capacitor can hold.\"", "It's the charge stored **per volt**.", "The same capacitor holds more charge at a higher p.d. \\(C\\) stays the same."),
N("A capacitor stores 90 µC at 6.0 V. How much does it store at 10 V, in µC?", 150, "150", "\\(C = 15\\) µF, so \\(Q = 15 \\times 10\\)."),
] },
{ h: "Energy, and the half", b: [
P("The first bit of charge is easy to add, because the plates are empty. Each later bit is pushed against the charge already there. The p.d. climbs from 0 to \\(V\\), so on average each coulomb is moved through \\(\\frac{1}{2}V\\)."),
G("P.d. against charge for a capacitor: a straight line with the triangle below it shaded", "P.d. against charge. The shaded triangle is the energy stored: ½QV.", { x: [0, 6.5], y: [0, 14], h: 190, xl: "Q / mC", yl: "V / V", s: [[x => 12 / 5.64 * x, 0, 5.64, "shade"]], l: [[0, 0, 5.64, 12, "c1"], [5.64, 0, 5.64, 12, "asy"]], tx: [[5.64, "5.64"]], ty: [[12, "12"]] }),
K("Energy stored", ["\\(W = \\frac{1}{2}QV = \\frac{1}{2}CV^2 = \\dfrac{Q^2}{2C}\\)"]),
X("Exam", "A 2200 µF capacitor at 16 V is discharged until its p.d. is 9.0 V. Find the energy transferred.", ["\\(\\Delta W = \\frac{1}{2}C(V_1^2 - V_2^2)\\)", "\\(= \\frac{1}{2} \\times 2200 \\times 10^{-6} \\times (256 - 81) = 0.19\\) J."], "0.19 J"),
W("\\(\\Delta W = \\frac{1}{2}C(16 - 9)^2\\)", "\\(\\frac{1}{2}C(16^2 - 9^2)\\)", "Square each p.d. first. \\(7^2 = 49\\), but the right number is 175."),
C("The p.d. across a capacitor is tripled. Its stored energy is multiplied by", ["3", "6", "9", "27"], 2, "\\(W \\propto V^2\\)."),
] },
{ h: "Where does the other half go?", b: [
P("A battery of p.d. \\(V\\) gives every coulomb \\(V\\) joules, so it supplies \\(QV\\). The capacitor stores only \\(\\frac{1}{2}QV\\). The other half heats the wires and resistors, whatever their resistance."),
X("A*", "A camera flash uses a 150 µF capacitor charged to 300 V, and discharges it in 2.0 ms. (a) Find the energy stored and the average power. (b) A similar uncharged capacitor is now connected across a charged one, with no energy supply. Show that half the stored energy is lost.", ["(a) \\(W = \\frac{1}{2} \\times 150 \\times 10^{-6} \\times 300^2 = 6.75\\) J. Power: \\(\\dfrac{6.75}{2.0 \\times 10^{-3}} = 3400\\) W.", "(b) The charge \\(Q\\) is shared equally, \\(\\frac{Q}{2}\\) each (charge is conserved).", "Energy of each: \\(\\dfrac{(Q/2)^2}{2C} = \\dfrac{1}{4} \\times \\dfrac{Q^2}{2C}\\). Two of them: \\(\\dfrac{1}{2} \\times \\dfrac{Q^2}{2C}\\), half the original 6.75 J.", "The rest heats the connecting wires."], "6.75 J, 3.4 kW; half is lost"),
N("How much energy, in mJ, does a battery supply in charging a 100 µF capacitor to 10 V?", 10, "10", "\\(QV = 1.0 \\times 10^{-3} \\times 10 = 10\\) mJ. The capacitor stores 5 mJ of it."),
] } ],
sum: ["\\(C = \\frac{Q}{V}\\): charge per volt.", "\\(W = \\frac{1}{2}QV = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}\\).", "The ½: the p.d. rises from 0 to \\(V\\) as it charges.", "Change in energy: \\(\\frac{1}{2}C(V_1^2 - V_2^2)\\).", "The battery supplies \\(QV\\); half heats the circuit."] },

"ph-field.3": { mins: 25,
goal: "explain and calculate exponential discharge and charging, and get \\(RC\\) from a log graph.",
know: ["\\(Q = CV\\) and \\(V = IR\\).", "\\(e^x\\) and \\(\\ln\\).", "\\(y = mx + c\\)."],
parts: [
{ h: "Why it slows down", b: [
P("Pull the plug from a bath. The water rushes out at first, then slower and slower as the level drops. A capacitor discharging through a resistor is the same: as charge leaves, the p.d. falls, so the current (\\(I = \\frac{V}{R}\\)) falls, so the charge leaves more slowly."),
P("The rate of loss is **proportional to what's left**, and that always gives an **exponential** decay: equal times give equal **fractions**."),
K("Discharge", ["\\(Q = Q_0e^{-\\frac{t}{RC}}\\), and the same for \\(V\\) and \\(I\\).", "**Time constant** \\(\\tau = RC\\), in seconds: the time to fall to \\(\\dfrac{1}{e}\\), about **37%**.", "Time to halve: \\(RC\\ln 2 \\approx 0.69RC\\)."]),
G("Exponential discharge curve with the time constant marked at 37 per cent", "Discharge: after one time constant 37% is left, after two 14%, after five less than 1%.", { x: [-0.45, 6.2], y: [0, 1.15], h: 210, xl: "t / RC", yl: "V / V₀", c: [[x => Math.exp(-x), "c1", 0, 5.1]], l: [[1, 0, 1, 0.3679, "asy"], [0, 0.3679, 1, 0.3679, "asy"]], tx: [[1, "1"], [2, "2"], [3, "3"], [4, "4"], [5, "5"]], ty: [[1, "1"], [0.3679, "0.37"]] }),
W("The time constant is the time to fall to half.", "It's the time to fall to **37%**.", "The half-time is shorter: \\(0.69RC\\)."),
X("Foundation", "A 220 µF capacitor charged to 9.0 V discharges through 47 kΩ. Find the time constant, the initial current, and the p.d. after 15 s.", ["\\(RC = 47 \\times 10^3 \\times 220 \\times 10^{-6} = 10.3\\) s.", "\\(I_0 = \\dfrac{9.0}{47\\,000} = 1.9 \\times 10^{-4}\\) A.", "\\(V = 9.0e^{-\\frac{15}{10.34}} = 2.1\\) V."], "10.3 s; 0.19 mA; 2.1 V"),
] },
{ h: "Logs make it straight", b: [
P("\\(V = V_0e^{-\\frac{t}{RC}}\\). Take ln: \\(\\ln V = \\ln V_0 - \\dfrac{t}{RC}\\). So a graph of \\(\\ln V\\) against \\(t\\) is a **straight line** with gradient \\(-\\dfrac{1}{RC}\\)."),
X("Exam", "How long does a capacitor with \\(RC = 12\\) s take to fall from 10 V to 1.5 V?", ["\\(1.5 = 10e^{-\\frac{t}{12}}\\), so \\(e^{-\\frac{t}{12}} = 0.15\\).", "\\(-\\dfrac{t}{12} = \\ln 0.15 = -1.897\\).", "\\(t = 23\\) s."], "23 s"),
P("**Core practical 11**: charge the capacitor, switch to the resistor, and record \\(V\\) every few seconds (or use a data logger). Plot \\(\\ln V\\) against \\(t\\). Use a large \\(RC\\) with a stopwatch so there's time to read. Check the polarity of an electrolytic capacitor."),
X("A*", "A graph of \\(\\ln(V/\\text{V})\\) against \\(t\\) passes through (0, 2.30) and (40 s, 0.90). \\(R = 100\\) kΩ. (a) Find \\(V_0\\). (b) Find the time constant and \\(C\\). (c) The capacitor is labelled 330 µF ± 20%. Is the result consistent?", ["(a) \\(\\ln V_0 = 2.30\\), so \\(V_0 = e^{2.30} = 10.0\\) V.", "(b) Gradient: \\(\\dfrac{0.90 - 2.30}{40} = -0.0350\\) s⁻¹. \\(RC = \\dfrac{1}{0.0350} = 28.6\\) s.", "\\(C = \\dfrac{28.6}{1.00 \\times 10^5} = 2.86 \\times 10^{-4}\\) F \\(= 286\\) µF.", "(c) 20% of 330 is 66, so the range is 264 to 396 µF. 286 is inside: consistent."], "10.0 V; 28.6 s, 286 µF; yes"),
N("What is the time constant, in s, of a 50 µF capacitor and a 200 kΩ resistor?", 10, "10 s", "\\(200 \\times 10^3 \\times 50 \\times 10^{-6}\\)."),
] },
{ h: "Charging", b: [
P("When charging, the **current** still starts at its largest and dies away exponentially. But \\(Q\\) and \\(V\\) **rise** quickly at first, then level off at the supply p.d."),
G("Charging: p.d. across the capacitor rises and current falls", "Charging: p.d. across the capacitor (blue) rises towards the supply p.d. The current (orange) decays.", { x: [0, 6.2], y: [0, 1.2], h: 190, xl: "t / RC", yl: "V or I", c: [[x => 1 - Math.exp(-x), "c1", 0, 5.1], [x => Math.exp(-x), "c2", 0, 5.1]], l: [[0, 1, 5.1, 1, "asy"]], tx: [[1, "1"], [2, "2"], [3, "3"], [4, "4"], [5, "5"]] }),
K("Charging", ["\\(V_C = V_0\\left(1 - e^{-\\frac{t}{RC}}\\right)\\), and \\(I = I_0e^{-\\frac{t}{RC}}\\).", "At every moment, \\(V_R + V_C = V_0\\)."]),
X("Exam", "Explain why the current decreases while a capacitor charges. (3 marks)", ["As charge builds up on the plates, the p.d. across the capacitor increases.", "The supply p.d. is shared, so the p.d. across the resistor decreases.", "\\(I = \\dfrac{V_R}{R}\\), so the current decreases, reaching zero when \\(V_C\\) equals the supply p.d."], "Three linked points"),
C("A bigger resistor is used when charging a capacitor from the same battery. What changes?", ["The final charge is smaller", "It takes longer, but the final charge is the same", "The final p.d. is smaller", "The initial current is bigger"], 1, "\\(Q = CV\\) doesn't contain \\(R\\). The resistor only changes the speed."),
] } ],
sum: ["Rate of loss ∝ charge left, so the decay is exponential.", "\\(V = V_0e^{-\\frac{t}{RC}}\\); \\(\\tau = RC\\) is the time to reach 37%.", "\\(\\ln V\\) against \\(t\\): gradient \\(-\\frac{1}{RC}\\), intercept \\(\\ln V_0\\).", "Charging: \\(I\\) decays, \\(V_C\\) rises as \\(1 - e^{-\\frac{t}{RC}}\\).", "\\(R\\) changes how fast, not how much."] },

"ph-field.4": { mins: 12,
goal: "define magnetic flux density, flux and flux linkage, and calculate them at any angle.",
know: ["Magnetic field lines go from N to S.", "cos of an angle.", "cm² to m²."],
parts: [
{ h: "Flux density, flux, linkage", b: [
P("Hold a window frame in the rain. How much water goes through depends on how **heavy** the rain is, the **area** of the frame, and how you **tilt** it. Magnetic flux works the same way, with field lines instead of rain."),
T(["Quantity", "Rain version", "Formula and unit"], ["flux density \\(B\\)", "how heavy the rain is", "tesla, T"], ["flux \\(\\Phi\\)", "water through the frame", "\\(\\Phi = BA\\); weber, Wb"], ["flux linkage \\(N\\Phi\\)", "water through \\(N\\) frames", "\\(N\\Phi = NBA\\); Wb (turns)"]),
K("Definition of B", ["Magnetic flux density is the **force per unit current per unit length** on a wire at **right angles** to the field: \\(B = \\dfrac{F}{Il}\\).", "So \\(1\\text{ T} = 1\\text{ N A}^{-1}\\text{ m}^{-1}\\), and \\(1\\text{ T} = 1\\text{ Wb m}^{-2}\\)."]),
X("Foundation", "A coil of 200 turns, each of area 15 cm², is at right angles to a 0.080 T field. Find the flux through one turn and the flux linkage.", ["\\(A = 15 \\times 10^{-4}\\) m².", "\\(\\Phi = 0.080 \\times 15 \\times 10^{-4} = 1.2 \\times 10^{-4}\\) Wb.", "\\(N\\Phi = 200 \\times 1.2 \\times 10^{-4} = 0.024\\) Wb."], "\\(1.2 \\times 10^{-4}\\) Wb; 0.024 Wb"),
C("Which is a unit of magnetic **flux**?", ["T", "T m⁻²", "N A⁻¹", "T m²"], 3, "\\(\\Phi = BA\\): tesla × metre², which is the weber."),
] },
{ h: "Tilting the coil", b: [
P("Face the frame to the rain and you catch the most. Turn it edge-on and you catch nothing. In between, only the component of \\(B\\) at right angles to the area counts."),
V(300, 160, "A coil seen edge-on in a magnetic field with its normal at angle theta to the field", FIG4, "The angle θ is between the field and the normal (the line at right angles to the coil)."),
K("At an angle", ["\\(\\Phi = BA\\cos\\theta\\), where \\(\\theta\\) is between \\(B\\) and the **normal** to the area."]),
W("The coil's **plane** is at 30° to the field, so \\(\\Phi = BA\\cos 30°\\).", "The **normal** is at 60° to the field: \\(\\Phi = BA\\cos 60°\\).", "Check: a plane nearly parallel to the field should catch little flux. \\(\\cos 60° = 0.5\\) is the smaller one."),
X("Exam", "A 50-turn coil of area 0.012 m² is in a field of 0.30 T. Find the flux linkage when the normal is at (a) 0° (b) 60° (c) 90° to the field.", ["(a) \\(50 \\times 0.30 \\times 0.012 = 0.18\\) Wb.", "(b) \\(0.18 \\times \\cos 60° = 0.090\\) Wb.", "(c) 0: the coil is edge-on to the field."], "0.18 Wb; 0.090 Wb; 0"),
] },
{ h: "Changing the linkage", b: [
P("Everything about generators comes from **changes** in flux linkage. You can change \\(B\\), the area in the field, or the angle."),
X("A*", "A coil of 400 turns and radius 3.0 cm lies with its normal along a field of 0.25 T. (a) Find the flux linkage. (b) Find the change in flux linkage when the coil is turned through (i) 90° (ii) 180°. (c) Another coil has twice the radius and a quarter of the turns. Compare its flux linkage.", ["(a) \\(A = \\pi(0.030)^2 = 2.827 \\times 10^{-3}\\) m². \\(N\\Phi = 400 \\times 0.25 \\times 2.827 \\times 10^{-3} = 0.283\\) Wb.", "(b) (i) It falls to 0: a change of 0.283 Wb. (ii) The field goes through the other way: from \\(+0.283\\) to \\(-0.283\\), a change of 0.565 Wb.", "(c) Area × 4, turns ÷ 4: the same."], "0.28 Wb; 0.28 Wb and 0.57 Wb; the same"),
N("A 120-turn coil of area \\(5.0 \\times 10^{-3}\\) m² has a flux linkage of 0.24 Wb when facing the field. What is \\(B\\), in T?", 0.4, "0.40 T", "\\(\\dfrac{0.24}{120 \\times 5.0 \\times 10^{-3}}\\)."),
C("A coil moves sideways **within** a large uniform field, without turning. Its flux linkage", ["increases steadily", "stays the same", "falls to zero", "changes sign"], 1, "\\(B\\), \\(A\\), \\(N\\) and the angle are all the same."),
] } ],
sum: ["\\(B\\): force per unit current per unit length, at right angles to the field (T).", "\\(\\Phi = BA\\cos\\theta\\), with \\(\\theta\\) from the **normal** (Wb).", "Flux linkage \\(N\\Phi\\).", "Convert cm² to m² (\\(\\times 10^{-4}\\)).", "Turning through 180° changes the linkage by \\(2NBA\\)."] },

"ph-field.5": { mins: 20,
goal: "calculate forces on wires and moving charges, and find their directions with Fleming's left-hand rule.",
know: ["Magnetic flux density.", "Conventional current.", "Circular motion."],
parts: [
{ h: "A wire in a field", b: [
P("A wire with a current makes its own magnetic field. Put it between the poles of a magnet and the two fields push on each other, so the wire moves. That's a motor."),
K("Force on a wire", ["\\(F = BIl\\sin\\theta\\), where \\(\\theta\\) is between the wire and the field.", "Maximum at right angles (\\(\\sin 90° = 1\\)). **Zero** when the wire is parallel to the field.", "**Fleming's left hand**: First finger = Field (N to S), seCond finger = conventional Current, thuMb = Motion (force)."]),
X("Foundation", "A 6.0 cm wire carrying 3.5 A is at right angles to a 0.15 T field. Find the force on it. What is it at 30° to the field?", ["\\(F = 0.15 \\times 3.5 \\times 0.060 = 0.032\\) N.", "At 30°: \\(0.0315 \\times \\sin 30° = 0.016\\) N."], "0.032 N; 0.016 N"),
C("The field points into the page and the current flows to the right. Which way is the force?", ["Towards the top of the page", "Towards the bottom of the page", "Into the page", "To the left"], 0, "Left hand: first finger into the page, second finger right, and the thumb points up the page."),
] },
{ h: "A moving charge", b: [
P("A current is just moving charge, so a single moving charge feels a force too. Put \\(I = \\dfrac{Q}{t}\\) and \\(l = vt\\) into \\(BIl\\) and you get \\(Bqv\\)."),
K("Force on a moving charge", ["\\(F = Bqv\\sin\\theta\\)", "The force is always **at right angles to the velocity**, so it does no work: the speed stays the same and only the direction changes. The path is a **circle**.", "For electrons, point the second finger **backwards** along their motion."]),
W("A magnetic field speeds electrons up.", "It changes their **direction** only.", "Work needs a force along the motion. To speed them up you need an electric field."),
X("Exam", "An electron moves at \\(2.5 \\times 10^7\\) m s⁻¹ at right angles to a 3.0 mT field. Find the force on it and the radius of its path.", ["\\(F = 3.0 \\times 10^{-3} \\times 1.60 \\times 10^{-19} \\times 2.5 \\times 10^7 = 1.2 \\times 10^{-14}\\) N.", "This is the centripetal force: \\(r = \\dfrac{mv^2}{F} = \\dfrac{9.11 \\times 10^{-31} \\times (2.5 \\times 10^7)^2}{1.2 \\times 10^{-14}} = 0.047\\) m."], "\\(1.2 \\times 10^{-14}\\) N; 4.7 cm"),
N("A proton is at rest in a 2.0 T magnetic field. What is the magnetic force on it, in N?", 0, "0 N", "\\(v = 0\\), so \\(F = Bqv = 0\\). Magnetic forces act only on moving charges."),
] },
{ h: "Coils, balances and crossed fields", b: [
P("In a motor coil, the current goes up one side and down the other, so the two sides feel **opposite** forces, and the coil turns. With \\(N\\) turns, each side feels \\(N\\) times the force."),
X("Exam", "A wire is clamped between magnets that stand on a top-pan balance. With no current it reads 152.40 g. With 4.0 A in 5.0 cm of wire it reads 154.85 g. Find \\(B\\).", ["Change: 2.45 g \\(= 2.45 \\times 10^{-3}\\) kg.", "Force: \\(2.45 \\times 10^{-3} \\times 9.81 = 0.0240\\) N.", "\\(B = \\dfrac{F}{Il} = \\dfrac{0.0240}{4.0 \\times 0.050} = 0.12\\) T.", "The reading goes **up** because the wire is pushed up by the field and, by the third law, pushes the magnets down."], "0.12 T"),
X("A*", "Ions enter a region with a uniform electric field of \\(6.0 \\times 10^4\\) V m⁻¹ at right angles to a magnetic field of 0.20 T. (a) Show that only ions of one speed go straight through, and find it. (b) Explain why the result doesn't depend on the charge. (c) What happens to faster ions?", ["(a) Straight through: the electric and magnetic forces balance, \\(qE = Bqv\\), so \\(v = \\dfrac{E}{B} = \\dfrac{6.0 \\times 10^4}{0.20} = 3.0 \\times 10^5\\) m s⁻¹.", "(b) Both forces are proportional to \\(q\\), so it cancels.", "(c) The magnetic force \\(Bqv\\) is greater than \\(qE\\), so they curve towards the side the magnetic force acts."], "\\(3.0 \\times 10^5\\) m s⁻¹"),
C("A rectangular coil carries a current in a field that is **parallel** to its plane. What does it do at first?", ["Move sideways", "Nothing", "Start to rotate", "Get shorter"], 2, "Equal and opposite forces act on the two sides, along different lines: a turning effect."),
] } ],
sum: ["\\(F = BIl\\sin\\theta\\); zero if parallel.", "\\(F = Bqv\\sin\\theta\\); always at right angles to the motion, so no work is done.", "Fleming's left hand: field, current, motion. Reverse the current for electrons.", "Coil: opposite forces on opposite sides; multiply by \\(N\\).", "Velocity selector: \\(v = \\frac{E}{B}\\)."] },

"ph-field.6": { mins: 20,
goal: "explain induction with Faraday's and Lenz's laws, and calculate induced e.m.f.s.",
know: ["Flux linkage \\(N\\Phi = NBA\\).", "E.m.f. as energy per coulomb."],
parts: [
{ h: "Only change matters", b: [
P("Push a magnet into a coil connected to a voltmeter: the needle kicks. Hold it still inside: nothing, however strong the magnet. Pull it out: it kicks the other way. What counts is not how much flux there is, but how fast it's **changing**."),
K("Faraday and Lenz", ["**Faraday**: the induced e.m.f. is **equal to the rate of change of flux linkage**. \\(\\varepsilon = \\dfrac{\\Delta(N\\Phi)}{\\Delta t}\\).", "**Lenz**: its direction **opposes the change** that causes it: hence the minus sign, \\(\\varepsilon = -\\dfrac{\\Delta(N\\Phi)}{\\Delta t}\\)."]),
X("Foundation", "The flux through a 300-turn coil falls from \\(4.0 \\times 10^{-4}\\) Wb to zero in 0.050 s. Find the average induced e.m.f.", ["Change in linkage: \\(300 \\times 4.0 \\times 10^{-4} = 0.12\\) Wb.", "\\(\\varepsilon = \\dfrac{0.12}{0.050} = 2.4\\) V."], "2.4 V"),
W("\"An e.m.f. is induced because there is a magnetic field through the coil.\"", "\"… because the magnetic flux linkage through the coil **is changing**.\"", "Without the word \"change\" the mark is lost."),
C("Which would **not** increase the induced e.m.f. when a magnet is pushed into a coil?", ["Pushing it faster", "Using more turns", "Using thicker wire for the coil", "Using a stronger magnet"], 2, "Thicker wire lowers the resistance, so the **current** may rise, but the e.m.f. doesn't."),
] },
{ h: "Why it opposes", b: [
P("Push a north pole towards a coil. The induced current makes the near end of the coil a **north** pole, which repels the magnet: you have to push harder. Pull the magnet out and that end becomes a **south**, which pulls it back."),
P("It has to be that way round. If the coil attracted the approaching magnet, it would speed up by itself and you'd get electrical energy from nothing. **Lenz's law is conservation of energy**: the electrical energy comes from the work you do."),
X("Exam", "A magnet is dropped through a copper tube and takes much longer to fall than an identical unmagnetised piece. Explain why. (4 marks)", ["As the magnet falls, the magnetic flux through each part of the tube changes.", "So an e.m.f. is induced, and because copper conducts, currents flow in the tube.", "By Lenz's law, these currents make magnetic fields that oppose the motion of the magnet.", "So there's an upward force on the magnet, its resultant force is smaller, and it falls more slowly (reaching a terminal velocity)."], "Four linked points"),
] },
{ h: "Graphs and mutual induction", b: [
P("When a magnet **falls right through** a coil, the e.m.f. goes one way as it enters and the other way as it leaves. The second peak is **taller and narrower**, because the magnet is moving faster. On an e.m.f.–time graph, the area is the change in flux linkage, and both areas are equal."),
G("Induced emf against time as a magnet falls through a coil, with a small wide positive peak then a tall narrow negative peak", "E.m.f. against time for a magnet falling through a coil. The second peak is taller and shorter-lasting. The areas are equal.", { x: [0, 10], y: [-3.4, 2.6], h: 210, xl: "t", yl: "e.m.f.", c: [[x => x < 6.05 ? 1.4 * Math.exp(-(((x - 2.7) / 1.25) ** 2)) - 0 : 0, "c1", 0, 5.3], [x => -2.5 * Math.exp(-(((x - 7) / 0.7) ** 2)), "c1", 5.3, 9.8]] }),
P("**Mutual induction.** Two coils sit side by side. A **changing** current in the first makes a changing field, so the flux linkage in the second changes, and an e.m.f. appears there. That's how transformers and wireless chargers work, and why they need **alternating** current."),
X("A*", "A square coil of side 8.0 cm with 60 turns moves at 0.50 m s⁻¹ into a uniform field of 0.35 T, at right angles to the field. (a) Find the e.m.f. while it's entering. (b) What is the e.m.f. once it's completely inside? (c) The coil's resistance is 1.5 Ω. Find the force needed to keep it moving steadily as it enters, and check the energy.", ["(a) Time to enter: \\(\\dfrac{0.080}{0.50} = 0.16\\) s. Linkage gained: \\(60 \\times 0.35 \\times 0.080^2 = 0.1344\\) Wb. \\(\\varepsilon = \\dfrac{0.1344}{0.16} = 0.84\\) V.", "(b) Zero: the flux linkage is no longer changing.", "(c) \\(I = \\dfrac{0.84}{1.5} = 0.56\\) A. Force on the front side: \\(NBIl = 60 \\times 0.35 \\times 0.56 \\times 0.080 = 0.94\\) N.", "Work per second: \\(Fv = 0.941 \\times 0.50 = 0.47\\) W. Electrical power: \\(\\varepsilon I = 0.84 \\times 0.56 = 0.47\\) W. They agree, as Lenz's law requires."], "0.84 V; 0; 0.94 N"),
N("The flux linkage of a coil rises steadily at 0.15 Wb every 0.030 s. What is the size of the e.m.f., in V?", 5, "5.0 V", "\\(\\dfrac{0.15}{0.030}\\)."),
C("Why doesn't a transformer work with a steady direct current?", ["The wires would melt", "The flux linkage in the secondary coil isn't changing", "D.c. can't make a magnetic field", "The coils aren't connected"], 1, "There is a field, but it's constant, so no e.m.f. is induced (except for a moment when switching on or off)."),
] } ],
sum: ["No change in flux linkage, no e.m.f.", "Faraday: \\(\\varepsilon\\) = rate of change of \\(N\\Phi\\).", "Lenz: the induced effect opposes the change, which is conservation of energy.", "Falling magnet: second peak opposite, taller and narrower, equal area.", "Mutual induction needs a changing current in the first coil."] },
});
})();
