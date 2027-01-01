/* TEACH: full teaching lessons for Physics Unit 5 (WPH15), oscillations, gravity and astrophysics. See js/teach.js for the format.
   AI-written for this app, with every worked answer recomputed independently. Not copied from Pearson papers
   and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, ln, zig, arrowHead } = window.TEACH_KIT;
const tx = (x, y, s, cls = "", at = "start") => window.TEACH_KIT.tx(x, y, s, cls, at);
const HEAD = { c1: "pt1", c2: "pt2", c3: "pt3" };
const arr = (x1, y1, x2, y2, cls = "c2") => ln(x1, y1, x2, y2, cls) + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI).replace('class="pt2"', `class="${HEAD[cls] || "pt"}"`);
const PI = Math.PI;
const FIG1 = `${[["x", "c1", "a1", 44, t => Math.cos(t)], ["v", "c2", "a2", 120, t => -Math.sin(t)], ["a", "c3", "a3", 196, t => -Math.cos(t)]].map(([n, c, a, y, f]) => `${ln(34, y, 318, y, "ax")}${tx(12, y + 4, n, a)}<path d="${Array.from({ length: 101 }, (_, i) => (i ? "L" : "M") + (34 + i * 2.7).toFixed(1) + " " + (y - 27 * f(i / 100 * 4 * PI)).toFixed(1)).join(" ")}" class="${c}"/>`).join("")}${[67.75, 101.5, 169, 236.5].map(x => ln(x, 12, x, 226, "asy")).join("")}`;
const FIG2 = `<circle cx="40" cy="85" r="8" class="pt2"/>${ln(40, 30, 40, 140, "ax")}<circle cx="40" cy="30" r="5" class="pt1"/><circle cx="40" cy="140" r="5" class="pt1"/><path d="M40 30 L300 138 M40 140 L300 32" class="c1"/>${ln(48, 85, 300, 85, "asy")}<circle cx="172" cy="85" r="5" class="pt"/>${tx(160, 72, "star", "m")}${tx(52, 30, "January", "m")}${tx(52, 158, "July", "m")}${tx(46, 62, "r", "i")}${tx(122, 81, "θ", "i")}${tx(94, 99, "d", "i")}`;
const FIG3 = `<path d="M60 20 L60 210 L315 210" class="ax"/><path d="M82 50 C130 64 190 100 239 128 S282 160 296 188" class="c1" style="stroke-width:14;opacity:.3"/><path d="M82 50 C130 64 190 100 239 128 S282 160 296 188" class="c1"/><ellipse cx="271" cy="88" rx="24" ry="12" class="c2"/><ellipse cx="226" cy="54" rx="62" ry="10" class="c2"/><ellipse cx="160" cy="172" rx="48" ry="13" class="c3"/><circle cx="239" cy="128" r="5" class="pt2"/>${tx(252, 130, "Sun", "a2")}${tx(301, 92, "red giants", "m")}${tx(296, 58, "supergiants", "m")}${tx(160, 176, "white dwarfs", "m", "middle")}${tx(72, 104, "main", "a1")}${tx(72, 119, "sequence", "a1")}${tx(66, 18, "L / L☉", "i")}${[["10⁶", 48], ["10³", 90], ["1", 132], ["10⁻³", 174]].map(([t, y]) => tx(52, y, t, "m", "end")).join("")}${[["40 000", 82], ["10 000", 194], ["5800", 239], ["3000", 292]].map(([t, x]) => tx(x, 227, t, "m", "middle")).join("")}${tx(340, 244, "T / K", "i", "end")}`;
const FIG4 = `<rect x="62" y="18" width="250" height="32" class="open"/><rect x="62" y="70" width="250" height="32" class="open"/>${[96, 140, 210].map(x => ln(x, 18, x, 50, "c1") + ln(x + (x - 30) * 0.16, 70, x + (x - 30) * 0.16, 102, "c2") + ln(x, 50, x + (x - 30) * 0.16, 70, "asy")).join("")}${tx(8, 39, "lab", "a1")}${tx(8, 91, "galaxy", "a2")}${tx(312, 122, "longer wavelength →", "m", "end")}`;
window.TEACH = Object.assign(window.TEACH || {}, {
"ph-osc.0": { mins: 15,
goal: "define simple harmonic motion, and find displacement, speed and acceleration at any time.",
know: ["Sine and cosine in **radians**.", "\\(\\omega = 2\\pi f = \\frac{2\\pi}{T}\\).", "Force and acceleration."],
parts: [
{ h: "Always pulled back to the middle", b: [
P("Pull a mass on a spring down and let go. The further it is from the middle, the harder it's pulled back. In the middle there's no pull at all, but it's moving fast, so it overshoots. Then it's pulled back the other way. Round and round it goes."),
K("Definition to learn", ["**Simple harmonic motion**: the acceleration is **directly proportional** to the displacement from the **equilibrium position**, and is always directed **towards** it (in the opposite direction to the displacement).", "\\(a = -\\omega^2x\\), with \\(\\omega = 2\\pi f = \\dfrac{2\\pi}{T}\\)."]),
G("Acceleration against displacement in SHM: straight line through the origin with negative gradient", "a against x for SHM: a straight line through the origin. Gradient = −ω².", { x: [-1.5, 1.6], y: [-1.5, 1.5], h: 200, xl: "x", yl: "a", l: [[-1.1, 1.1, 1.1, -1.1, "c1"]], tx: [[-1.1, "−A"]], t: [[1.15, 0.2, "A", "m"]] }),
W("\"The acceleration is proportional to the distance from equilibrium.\"", "\"...proportional to the **displacement** from the **equilibrium position**, and directed towards it.\"", "Each of the bold words can carry a mark."),
X("Foundation", "An object in SHM has a frequency of 2.0 Hz. Find its acceleration when it's 0.020 m above the equilibrium position.", ["\\(\\omega = 2\\pi \\times 2.0 = 12.6\\) rad s⁻¹.", "\\(a = -12.57^2 \\times 0.020 = -3.2\\) m s⁻².", "The minus sign means downwards, towards the middle."], "3.2 m s⁻² downwards"),
C("A ball bounces up and down on hard ground again and again. Is that SHM?", ["Yes, because it repeats", "No, because its acceleration in the air is constant, not proportional to displacement", "Yes, because gravity restores it", "No, because it has no amplitude"], 1, "Repeating isn't enough. Test it against \\(a \\propto -x\\)."),
] },
{ h: "Where is it, and how fast?", b: [
K("Equations", ["Released from maximum displacement: \\(x = A\\cos\\omega t\\). Then \\(v = -A\\omega\\sin\\omega t\\).", "Started from the middle: \\(x = A\\sin\\omega t\\).", "\\(v_\\text{max} = A\\omega\\), at the **equilibrium position**.", "\\(a_\\text{max} = A\\omega^2\\), at **maximum displacement**.", "**Calculator in radians.**"]),
X("Exam", "A mass is pulled down 0.050 m and released. It oscillates at 2.0 Hz. Find its maximum speed, its maximum acceleration, and its displacement 0.10 s after release.", ["\\(\\omega = 12.57\\) rad s⁻¹.", "\\(v_\\text{max} = 0.050 \\times 12.57 = 0.63\\) m s⁻¹.", "\\(a_\\text{max} = 0.050 \\times 12.57^2 = 7.9\\) m s⁻².", "\\(x = 0.050\\cos(12.57 \\times 0.10) = 0.050\\cos(1.257) = 0.015\\) m, still on the side it was released from."], "0.63 m s⁻¹; 7.9 m s⁻²; 0.015 m"),
W("\\(0.050\\cos(1.257)\\) with the calculator in degrees gives 0.050 m.", "In radians: 0.015 m.", "If the answer hardly changes from \\(A\\), check the mode."),
N("An oscillator has amplitude 0.12 m and period 3.14 s. Find its maximum speed in m s⁻¹.", 0.24, "0.24 m s⁻¹", "\\(\\omega = \\frac{2\\pi}{3.14} = 2.0\\).", 0.002),
] },
{ h: "Tougher timing", b: [
X("A*", "The depth of water in a harbour follows SHM about a mean of 5.0 m, with amplitude 3.0 m and period 12.4 h. A boat needs 6.5 m. For how long in each cycle can it use the harbour?", ["Measured from the mean, it needs \\(x \\geq 1.5\\) m. Measure time from high tide: \\(x = 3.0\\cos\\omega t\\).", "\\(\\cos\\omega t = 0.5\\), so \\(\\omega t = \\dfrac{\\pi}{3}\\).", "\\(t = \\dfrac{\\pi/3}{2\\pi} \\times 12.4 = \\dfrac{12.4}{6} = 2.07\\) h after high tide.", "The same before high tide, so \\(2 \\times 2.07 = 4.1\\) h."], "4.1 h"),
C("The amplitude of an SHM oscillation doubles. What happens to the period?", ["It doubles", "It halves", "It's four times as long", "It doesn't change"], 3, "Twice as far to go, but everything is twice as fast. That's why pendulum clocks keep time."),
N("Sand lies on a plate that vibrates vertically in SHM with amplitude 2.0 mm. The sand just loses contact when the maximum acceleration is 9.81 m s⁻². Find the frequency in Hz.", 11.1, "11.1 Hz", "\\(A\\omega^2 = g\\), so \\(\\omega = 70.0\\).", 0.1),
] } ],
sum: ["\\(a = -\\omega^2x\\): proportional to displacement from the equilibrium position, directed towards it.", "\\(x = A\\cos\\omega t\\) from maximum displacement; \\(A\\sin\\omega t\\) from the middle.", "\\(v_\\text{max} = A\\omega\\) (middle); \\(a_\\text{max} = A\\omega^2\\) (ends).", "Period doesn't depend on amplitude.", "Use radians."] },

"ph-osc.1": { mins: 15,
goal: "use the period equations for springs and pendulums, and turn them into straight-line graphs.",
know: ["SHM: \\(a = -\\omega^2x\\).", "Hooke's law.", "Gradient of a line."],
parts: [
{ h: "Mass on a spring", b: [
P("Heavier mass: sluggish, slow oscillation. Stiffer spring: stronger pull, quick oscillation. The equation says exactly that, with a square root."),
K("Where it comes from", ["The resultant force at displacement \\(x\\) is \\(F = -kx\\), so \\(a = -\\dfrac{k}{m}x\\).", "Compare with \\(a = -\\omega^2x\\): \\(\\omega^2 = \\dfrac{k}{m}\\).", "So \\(T = \\dfrac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\dfrac{m}{k}}\\)."]),
X("Foundation", "A 0.40 kg mass hangs on a spring of stiffness 25 N m⁻¹. Find the period. What would it be on the Moon?", ["\\(T = 2\\pi\\sqrt{\\dfrac{0.40}{25}} = 0.79\\) s.", "The same. There's no \\(g\\) in the equation: the Moon changes where the mass hangs, not how it oscillates."], "0.79 s; the same"),
W("Four times the mass gives four times the period.", "**Twice** the period.", "\\(T \\propto \\sqrt{m}\\)."),
N("A mass on a spring has a period of 0.60 s. The mass is made 9 times as large. Find the new period, in s.", 1.8, "1.8 s", "\\(\\sqrt{9} = 3\\)."),
] },
{ h: "The simple pendulum", b: [
K("For small angles (under about 10°)", ["\\(T = 2\\pi\\sqrt{\\dfrac{l}{g}}\\)", "\\(l\\) is measured from the pivot to the **centre** of the bob.", "The mass doesn't matter: more mass has more weight, but is harder to move."]),
X("Exam", "(a) Find the length of a pendulum with a period of 2.00 s on Earth. (b) It's taken to the Moon (\\(g = 1.62\\) N kg⁻¹). Find its period there.", ["(a) \\(l = \\dfrac{gT^2}{4\\pi^2} = \\dfrac{9.81 \\times 4.00}{39.48} = 0.994\\) m.", "(b) \\(T = 2.00 \\times \\sqrt{\\dfrac{9.81}{1.62}} = 4.92\\) s."], "0.994 m; 4.92 s"),
C("Which change would make a pendulum clock that runs slow keep better time?", ["A heavier bob", "A bigger swing", "A shorter pendulum", "A lighter bob"], 2, "Running slow means the period is too long. Only the length (or \\(g\\)) changes it."),
] },
{ h: "Measuring \\(k\\) and \\(g\\)", b: [
K("Good timing", ["Time at least 10 oscillations and divide. Repeat and average.", "Start and stop as it passes the **equilibrium position**: it's fastest there, so you can judge the moment best. Use a **fiducial marker**.", "Square the equation to get a line: \\(T^2 = \\dfrac{4\\pi^2}{k}m\\) and \\(T^2 = \\dfrac{4\\pi^2}{g}l\\)."]),
X("A*", "(a) A graph of \\(T^2\\) against \\(m\\) for a spring is a straight line of gradient 1.58 s² kg⁻¹, with a small positive intercept. Find \\(k\\) and explain the intercept. (b) An unknown mass on another spring has a period of 0.80 s. With 0.15 kg added, it's 1.00 s. Find the unknown mass.", ["(a) \\(k = \\dfrac{4\\pi^2}{1.58} = 25\\) N m⁻¹.", "The spring has mass too, and part of it oscillates. So the real mass is a little more than \\(m\\), and \\(T\\) isn't zero when \\(m = 0\\).", "(b) \\(\\dfrac{T_2^2}{T_1^2} = \\dfrac{m + 0.15}{m}\\), so \\(\\dfrac{1.00}{0.64} = 1 + \\dfrac{0.15}{m}\\).", "\\(\\dfrac{0.15}{m} = 0.5625\\), so \\(m = 0.27\\) kg."], "25 N m⁻¹; spring's own mass; 0.27 kg"),
N("A graph of \\(T^2\\) against \\(l\\) for a pendulum has a gradient of 4.05 s² m⁻¹. Find \\(g\\), in m s⁻².", 9.75, "9.75 m s⁻²", "\\(g = \\frac{4\\pi^2}{4.05}\\).", 0.02),
C("Why time 20 swings rather than 1?", ["The percentage uncertainty from reaction time is 20 times smaller", "The pendulum speeds up", "It makes the stopwatch more precise", "It removes air resistance"], 0, "The same 0.2 s is shared among 20 periods."),
] } ],
sum: ["Spring: \\(T = 2\\pi\\sqrt{\\frac{m}{k}}\\); no \\(g\\).", "Pendulum: \\(T = 2\\pi\\sqrt{\\frac{l}{g}}\\); no mass. Small angles only.", "Plot \\(T^2\\) against \\(m\\) (gradient \\(\\frac{4\\pi^2}{k}\\)) or \\(l\\) (gradient \\(\\frac{4\\pi^2}{g}\\)).", "Time many swings from the equilibrium position with a fiducial marker."] },

"ph-osc.2": { mins: 15,
goal: "link the \\(x\\), \\(v\\) and \\(a\\) graphs, and use the energy of an oscillator.",
know: ["Gradient of \\(x\\)–\\(t\\) is \\(v\\); gradient of \\(v\\)–\\(t\\) is \\(a\\).", "Spring energy \\(\\frac{1}{2}kx^2\\)."],
parts: [
{ h: "Three graphs, one motion", b: [
V(330, 240, "Displacement, velocity and acceleration against time, stacked", FIG1, "Released from maximum displacement. Each graph is the gradient of the one above."),
K("Read across the dashed lines", ["\\(x = 0\\): the \\(x\\) graph is steepest, so the **speed is greatest**. The acceleration is zero.", "\\(x\\) at a maximum: \\(v = 0\\), and \\(a\\) is greatest and in the **opposite** direction.", "\\(v\\) is a quarter of a cycle (\\(\\frac{\\pi}{2}\\)) ahead of \\(x\\). \\(a\\) is half a cycle (\\(\\pi\\)) from \\(x\\)."]),
W("At the top of the motion the object stops, so its acceleration is zero.", "\\(v = 0\\) there, but \\(a\\) is at its **maximum**.", "If \\(a\\) were zero too, it would stay there for ever."),
C("In SHM, when the displacement is zero and increasing, the velocity is", ["zero", "maximum and negative", "half its maximum", "maximum and positive"], 3, "The gradient of the \\(x\\) graph is steepest and upwards."),
] },
{ h: "Energy: passing it back and forth", b: [
P("At the ends it's all potential. In the middle it's all kinetic. With no friction the **total never changes**."),
K("For a spring", ["Total \\(= \\frac{1}{2}kA^2\\)", "\\(E_p = \\frac{1}{2}kx^2\\)", "\\(E_k = \\frac{1}{2}k(A^2 - x^2)\\)", "Total energy \\(\\propto A^2\\)."]),
G("Kinetic and potential energy against displacement, two parabolas adding to a constant", "Against displacement: potential energy (orange) and kinetic energy (blue) are parabolas. The total (dashed) is constant.", { x: [-1.35, 1.4], y: [0, 1.3], h: 210, xl: "x", yl: "energy", c: [[x => x * x, "c2", -1, 1], [x => 1 - x * x, "c1", -1, 1]], l: [[-1, 1, 1, 1, "asy"], [-1, 0, -1, 1, "asy"], [1, 0, 1, 1, "asy"]], tx: [[-1, "−A"], [1, "A"]] }),
X("Foundation", "A 0.40 kg mass on a horizontal spring (\\(k = 25\\) N m⁻¹) has amplitude 0.050 m. Find the total energy and the maximum speed.", ["\\(\\frac{1}{2}kA^2 = 0.5 \\times 25 \\times 0.050^2 = 0.031\\) J.", "At the middle it's all kinetic: \\(v = \\sqrt{\\dfrac{2 \\times 0.03125}{0.40}} = 0.40\\) m s⁻¹.", "Check: \\(A\\omega = 0.050 \\times \\sqrt{\\dfrac{25}{0.40}} = 0.40\\) m s⁻¹. Good."], "0.031 J; 0.40 m s⁻¹"),
X("Exam", "For the same mass, find the kinetic energy and speed when \\(x = 0.030\\) m.", ["\\(E_k = \\frac{1}{2} \\times 25 \\times (0.050^2 - 0.030^2) = 0.020\\) J.", "\\(v = \\sqrt{\\dfrac{2 \\times 0.020}{0.40}} = 0.32\\) m s⁻¹."], "0.020 J; 0.32 m s⁻¹"),
N("The amplitude of an oscillator is tripled. By what factor does its total energy increase?", 9, "9", "Energy \\(\\propto A^2\\)."),
] },
{ h: "Against time, and with damping", b: [
P("Plot the energies against **time** instead and you get waves, always **positive**, that go up and down **twice** in each oscillation: the mass passes through the middle twice per cycle."),
W("Drawing energy–displacement graphs as sine waves.", "Against **displacement**: parabolas. Against **time**: waves above the axis, at twice the frequency.", "Read the label on the horizontal axis first."),
X("A*", "(a) At what fraction of the amplitude are kinetic and potential energy equal? (b) Damping reduces the amplitude by 10% in each cycle. What percentage of the energy is lost per cycle? (c) After how many cycles has the energy fallen below half?", ["(a) \\(\\frac{1}{2}kx^2 = \\frac{1}{2} \\times \\frac{1}{2}kA^2\\), so \\(x = \\dfrac{A}{\\sqrt{2}} = 0.71A\\).", "(b) Energy \\(\\propto A^2\\): \\(0.90^2 = 0.81\\) remains, so 19% is lost.", "(c) \\(0.81^n < 0.5\\) gives \\(n > \\dfrac{\\ln 0.5}{\\ln 0.81} = 3.3\\). After 4 cycles."], "\\(0.71A\\); 19%; 4"),
C("An oscillator has frequency 3 Hz. Its kinetic energy varies with a frequency of", ["6 Hz", "3 Hz", "1.5 Hz", "9 Hz"], 0, "Kinetic energy peaks each time it passes the middle: twice per cycle."),
] } ],
sum: ["\\(v\\) is the gradient of \\(x\\); \\(a\\) is the gradient of \\(v\\).", "Middle: fastest, \\(a = 0\\). Ends: \\(v = 0\\), \\(a\\) greatest.", "Total energy \\(\\frac{1}{2}kA^2\\) is constant without damping.", "Against \\(x\\): parabolas. Against \\(t\\): waves at double frequency, never negative.", "Energy \\(\\propto A^2\\)."] },

"ph-osc.3": { mins: 15,
goal: "explain resonance and damping in full-mark language, and describe core practical 16.",
know: ["Natural period of a mass on a spring.", "Energy of an oscillator."],
parts: [
{ h: "Pushing a swing", b: [
P("Push a child on a swing at random and not much happens. Push **once per swing**, at the right moment, and small pushes build up a big motion. Each push adds energy. That's **resonance**."),
K("Definitions", ["**Free** oscillation: no driving force after the start. It oscillates at its **natural frequency**.", "**Forced** oscillation: a periodic driving force makes it oscillate at the **driving frequency**.", "**Resonance**: the driving frequency equals the natural frequency, there is **maximum transfer of energy**, and the **amplitude is a maximum**."]),
W("\"At resonance it shakes a lot.\"", "\"The driving frequency equals the natural frequency, so energy is transferred most efficiently and the amplitude is a maximum.\"", "Two frequencies, energy, amplitude: that's the full answer."),
X("Foundation", "A bus's mirror vibrates violently when the engine runs at 1800 revolutions per minute, but hardly at all at other speeds. Find the mirror's natural frequency and explain.", ["\\(\\dfrac{1800}{60} = 30\\) revolutions per second, so the engine drives it at 30 Hz.", "The amplitude is greatest when the driving frequency equals the natural frequency, so the mirror's natural frequency is about 30 Hz."], "30 Hz"),
C("A mass with natural frequency 2 Hz is driven at 5 Hz. Once it's settled, it oscillates at", ["2 Hz", "5 Hz", "3.5 Hz", "7 Hz"], 1, "A forced oscillation has the driver's frequency. Its amplitude is small because 5 Hz is far from 2 Hz."),
] },
{ h: "Damping", b: [
P("**Damping** is any resistive force that takes energy out of the oscillation. Light damping: the amplitude dies away slowly. **Critical** damping: it returns to the middle in the shortest time without oscillating, as car suspension nearly does. Heavier still: it creeps back."),
G("Resonance curves for light and heavier damping", "Amplitude against driving frequency. Blue: light damping. Orange: heavier damping gives a lower, broader peak, slightly to the left.", { x: [0, 2.2], y: [0, 5.6], h: 220, xl: "driving frequency", yl: "amplitude", c: [[x => 1 / Math.sqrt((1 - x * x) ** 2 + (0.2 * x) ** 2), "c1", 0, 2], [x => 1 / Math.sqrt((1 - x * x) ** 2 + (0.5 * x) ** 2), "c2", 0, 2]], l: [[1, 0, 1, 5.2, "asy"]], tx: [[1, "f₀"]] }),
K("More damping", ["The peak is **lower** and **broader**.", "It moves slightly to a **lower** frequency."]),
W("\"Damping stops resonance from happening.\"", "It **reduces the amplitude** at resonance.", "There's still a peak."),
X("Exam", "A tall building has a tank of water near the top that sloshes at the building's own natural frequency. Explain how this protects it in an earthquake. (4 marks)", ["The ground shaking is a driving force. If its frequency is close to the building's natural frequency, the building resonates with a large amplitude.", "The water has the same natural frequency, so it's driven into large oscillations: energy is transferred efficiently **from the building to the water**.", "The water's motion dissipates this energy by resistive forces (as heating).", "So the building's amplitude is reduced."], "Energy moved to the water and dissipated"),
] },
{ h: "Core practical 16: an unknown mass", b: [
K("Method", ["Hang a spring from a vibration generator connected to a signal generator. Add a known mass.", "Slowly raise the frequency until the amplitude is greatest: that's the resonant frequency \\(f\\). Approach it from both sides and average.", "Repeat for several known masses. \\(f = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{m}}\\) gives \\(\\dfrac{1}{f^2} = \\dfrac{4\\pi^2}{k}m\\).", "Plot \\(\\dfrac{1}{f^2}\\) against \\(m\\): a straight line. Find \\(f\\) for the unknown and read off its mass."]),
N("A spring of stiffness 30 N m⁻¹ is used. What is the gradient of \\(\\frac{1}{f^2}\\) against \\(m\\), in s² kg⁻¹?", 1.32, "1.32", "\\(\\frac{4\\pi^2}{30}\\).", 0.005),
X("A*", "(a) With that spring, an unknown mass resonates at 3.1 Hz. Find the mass. (b) A 60 kg washing machine drum vibrates strongly when it spins at 300 revolutions per minute. Find the stiffness of its mounting. (c) Should the mounting be stiffer or softer if it's to spin at 1200 revolutions per minute without passing through resonance?", ["(a) \\(\\dfrac{1}{3.1^2} = 0.104\\) s², so \\(m = \\dfrac{0.104}{1.316} = 0.079\\) kg.", "(b) \\(f = 5.0\\) Hz and \\(\\omega = 31.4\\) rad s⁻¹. \\(k = m\\omega^2 = 60 \\times 31.4^2 = 5.9 \\times 10^4\\) N m⁻¹.", "(c) On its way from 0 to 20 Hz it passes every frequency below 20 Hz. To avoid resonance altogether, the natural frequency must be **above** 20 Hz, so **stiffer** (at least 16 times). Another valid approach is a soft mounting with good damping, passing quickly through resonance at a low speed."], "0.079 kg; \\(5.9 \\times 10^4\\) N m⁻¹; stiffer"),
C("Why approach resonance from both below and above?", ["To stop the spring stretching", "To warm up the generator", "The peak is hard to judge, so averaging two values reduces the uncertainty", "To change the mass"], 2, "Near the peak the amplitude changes only slowly with frequency."),
] } ],
sum: ["Resonance: driving frequency = natural frequency, maximum energy transfer, maximum amplitude.", "Forced oscillations have the driver's frequency.", "Damping: lower, broader peak, slightly lower frequency. It doesn't abolish resonance.", "CP16: \\(\\frac{1}{f^2}\\) against \\(m\\), gradient \\(\\frac{4\\pi^2}{k}\\)."] },

"ph-astro.0": { mins: 15,
goal: "use Newton's law of gravitation and \\(g = \\frac{GM}{r^2}\\) with the right distance.",
know: ["Weight \\(= mg\\).", "Standard form.", "Coulomb's law (for comparison)."],
parts: [
{ h: "Everything pulls on everything", b: [
P("You pull on the Earth exactly as hard as it pulls on you. You even attract the person next to you, but so weakly you'd never notice. It takes a planet's worth of mass to make a noticeable pull."),
K("Newton's law", ["\\(F = \\dfrac{Gm_1m_2}{r^2}\\), with \\(G = 6.67 \\times 10^{-11}\\) N m² kg⁻².", "\\(r\\) is the distance between **centres**.", "Always **attractive**. The forces on the two masses are equal and opposite."]),
X("Foundation", "Find the gravitational force between two 70 kg people whose centres are 1.0 m apart. Compare it with the weight of one.", ["\\(F = \\dfrac{6.67 \\times 10^{-11} \\times 70 \\times 70}{1.0^2} = 3.3 \\times 10^{-7}\\) N.", "Weight: \\(70 \\times 9.81 = 690\\) N, about two billion times bigger."], "\\(3.3 \\times 10^{-7}\\) N"),
W("\\(F = \\dfrac{Gm_1m_2}{r}\\)", "\\(F = \\dfrac{Gm_1m_2}{r^2}\\)", "The force has a square. Potential doesn't. Forgetting to square is the most common slip here."),
C("The distance between two stars is tripled. The force between them becomes", ["\\(\\frac{1}{3}\\) of what it was", "\\(\\frac{1}{6}\\)", "\\(\\frac{1}{9}\\)", "3 times what it was"], 2, "Inverse **square**."),
] },
{ h: "Field strength", b: [
K("\\(g\\) two ways", ["Definition: force per unit mass, \\(g = \\dfrac{F}{m}\\). Unit N kg⁻¹.", "Outside a sphere of mass \\(M\\): \\(g = \\dfrac{GM}{r^2}\\), a **radial** field.", "At height \\(h\\): \\(r = R + h\\), where \\(R\\) is the planet's radius."]),
X("Exam", "(a) Mars has mass \\(6.42 \\times 10^{23}\\) kg and radius \\(3.39 \\times 10^6\\) m. Find \\(g\\) at its surface. (b) The International Space Station is 400 km up. Find \\(g\\) there, given \\(g = 9.81\\) N kg⁻¹ at the Earth's surface and \\(R = 6.37 \\times 10^6\\) m.", ["(a) \\(g = \\dfrac{6.67 \\times 10^{-11} \\times 6.42 \\times 10^{23}}{(3.39 \\times 10^6)^2} = 3.7\\) N kg⁻¹.", "(b) \\(g \\propto \\dfrac{1}{r^2}\\), so \\(g = 9.81 \\times \\left(\\dfrac{6.37}{6.77}\\right)^2 = 8.7\\) N kg⁻¹."], "3.7 N kg⁻¹; 8.7 N kg⁻¹"),
W("Astronauts float because there's no gravity up there.", "\\(g\\) is still about 90% of its value on the ground. They float because they and the station are **falling together**.", "No contact force, so they feel weightless."),
N("At the surface \\(g = 9.8\\) N kg⁻¹. What is \\(g\\) at a height of one Earth radius above the surface, in N kg⁻¹?", 2.45, "2.45 N kg⁻¹", "\\(r = 2R\\), so it's a quarter, not infinite and not a half."),
] },
{ h: "Two bodies at once", b: [
X("A*", "The Earth has 81 times the mass of the Moon, and their centres are \\(3.84 \\times 10^8\\) m apart. (a) Find the point between them where the resultant field is zero. (b) What is the direction of the resultant field halfway between them?", ["(a) Let it be \\(x\\) from the Earth and \\(d - x\\) from the Moon: \\(\\dfrac{G \\times 81M}{x^2} = \\dfrac{GM}{(d - x)^2}\\).", "Square root both sides: \\(\\dfrac{9}{x} = \\dfrac{1}{d - x}\\).", "\\(9d - 9x = x\\), so \\(x = 0.9d = 3.46 \\times 10^8\\) m from the Earth's centre.", "(b) Halfway is closer to the Earth than the zero point is, so the Earth's pull wins: towards the Earth."], "\\(3.46 \\times 10^8\\) m from the Earth; towards the Earth"),
C("Why is \\(g\\) taken as constant in a laboratory?", ["Heights in a lab are tiny compared with the Earth's radius", "There's no gravity indoors", "Air pressure cancels the change", "The Earth is flat"], 0, "The field lines are almost parallel over such a small region: a uniform field."),
N("A planet has twice the Earth's mass and twice its radius. Find \\(g\\) at its surface, in N kg⁻¹. (Earth: 9.8.)", 4.9, "4.9 N kg⁻¹", "\\(\\frac{2}{2^2} = \\frac{1}{2}\\)."),
] } ],
sum: ["\\(F = \\frac{Gm_1m_2}{r^2}\\), always attractive, centre to centre.", "\\(g = \\frac{GM}{r^2}\\): an inverse square law.", "Above the surface use \\(r = R + h\\).", "Ratios save time: \\(\\frac{g_2}{g_1} = \\left(\\frac{r_1}{r_2}\\right)^2\\).", "Floating in orbit isn't zero gravity."] },

"ph-astro.1": { mins: 15,
goal: "use gravitational potential to find energy changes, and compare gravitational and electric fields.",
know: ["\\(g = \\frac{GM}{r^2}\\).", "Electric potential \\(\\frac{kQ}{r}\\).", "Conservation of energy."],
parts: [
{ h: "Why is it negative?", b: [
P("Picture a deep well with you at the bottom. Ground level, far away from everything, is called zero. You're **below** zero, and it takes energy to climb out. Gravitational potential is exactly that: zero at infinity and negative everywhere else."),
K("Definition", ["**Gravitational potential**: the work done **per unit mass** in bringing a small mass from **infinity** to that point.", "\\(V_\\text{grav} = -\\dfrac{GM}{r}\\). Unit J kg⁻¹.", "Energy to move a mass \\(m\\): \\(m\\Delta V\\)."]),
G("Gravitational potential against distance from a planet's centre, a negative curve rising towards zero", "Potential outside a planet of radius R. It rises towards zero. The gradient is −g.", { x: [0, 7], y: [-1.15, 0.2], h: 200, xl: "r", yl: "V", c: [[x => -1 / x, "c1", 1, 6.6]], l: [[1, 0, 1, -1, "asy"]], t: [[1, 0.06, "R", "m"]] }),
X("Foundation", "Find the gravitational potential at the Earth's surface. (\\(M = 5.97 \\times 10^{24}\\) kg, \\(R = 6.37 \\times 10^6\\) m.) How much energy would 1 kg need to escape completely?", ["\\(V = -\\dfrac{6.67 \\times 10^{-11} \\times 5.97 \\times 10^{24}}{6.37 \\times 10^6} = -6.25 \\times 10^7\\) J kg⁻¹.", "To reach infinity (\\(V = 0\\)) each kilogram needs \\(+6.25 \\times 10^7\\) J."], "\\(-6.25 \\times 10^7\\) J kg⁻¹; \\(6.25 \\times 10^7\\) J"),
C("A satellite moves to a higher orbit. Its gravitational potential", ["decreases", "stays the same", "becomes positive", "increases: it becomes less negative"], 3, "Closer to zero is higher. Up the well."),
] },
{ h: "Energy for real journeys", b: [
W("\\(\\Delta E = mgh\\) for a journey of thousands of kilometres.", "\\(\\Delta E = m\\Delta V = GMm\\left(\\dfrac{1}{r_1} - \\dfrac{1}{r_2}\\right)\\)", "\\(mgh\\) needs constant \\(g\\). Use it only near the surface."),
X("Exam", "Find the energy needed to lift a 500 kg probe from the Earth's surface to a height of \\(2R\\) above it. (Ignore the kinetic energy needed for orbit.)", ["From \\(r_1 = R\\) to \\(r_2 = R + 2R = 3R\\).", "\\(\\Delta V = \\dfrac{GM}{R}\\left(1 - \\dfrac{1}{3}\\right) = 6.25 \\times 10^7 \\times \\dfrac{2}{3} = 4.17 \\times 10^7\\) J kg⁻¹.", "\\(\\Delta E = 500 \\times 4.17 \\times 10^7 = 2.1 \\times 10^{10}\\) J.", "(\\(mgh\\) would give three times too much.)"], "\\(2.1 \\times 10^{10}\\) J"),
N("The potential at A is −60 MJ kg⁻¹ and at B is −45 MJ kg⁻¹. How much energy, in MJ, does a 200 kg satellite need to go from A to B?", 3000, "3000 MJ", "\\(200 \\times 15\\)."),
X("A*", "(a) Show that the escape speed from a planet is \\(\\sqrt{\\dfrac{2GM}{R}}\\) and find it for the Earth. (b) A meteorite starts almost at rest from very far away and falls to the Earth. Find its impact speed, ignoring air.", ["(a) To just reach infinity, kinetic energy = energy needed: \\(\\frac{1}{2}mv^2 = \\dfrac{GMm}{R}\\).", "\\(m\\) cancels: \\(v = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2 \\times 6.25 \\times 10^7} = 1.12 \\times 10^4\\) m s⁻¹.", "(b) The journey in reverse: the same energy becomes kinetic, so it's also 11.2 km s⁻¹."], "11.2 km s⁻¹ for both"),
] },
{ h: "Gravity and electricity: twins with differences", b: [
T(["", "Gravitational", "Electric"], ["acts on", "mass", "charge"], ["force", "\\(\\frac{Gm_1m_2}{r^2}\\), attraction only", "\\(\\frac{kQ_1Q_2}{r^2}\\), attraction or repulsion"], ["field strength", "force per unit mass", "force per unit charge"], ["potential", "always negative", "positive or negative"]),
K("Similar", ["Both are inverse square laws for force and field strength.", "Both have radial fields round a point or sphere, and potential \\(\\propto \\dfrac{1}{r}\\).", "In both, field strength is the size of the potential gradient."]),
C("Which is a **difference**?", ["Force varies as \\(\\frac{1}{r^2}\\)", "The electric force can repel", "Potential varies as \\(\\frac{1}{r}\\)", "Fields are radial round a point"], 1, "There's no negative mass."),
] } ],
sum: ["\\(V = -\\frac{GM}{r}\\): zero at infinity, negative elsewhere.", "Energy \\(= m\\Delta V\\). Use \\(r\\) from the centre.", "\\(mgh\\) works only where \\(g\\) is constant.", "Escape speed: \\(\\sqrt{\\frac{2GM}{R}}\\).", "Compare with electric fields: both inverse square; gravity only attracts."] },

"ph-astro.2": { mins: 15,
goal: "derive orbital speed and period, and find the mass of a planet, star or galaxy.",
know: ["Centripetal force.", "\\(F = \\frac{GMm}{r^2}\\).", "\\(v = \\frac{2\\pi r}{T}\\)."],
parts: [
{ h: "Falling round the world", b: [
P("Throw a ball and it curves to the ground. Throw it fast enough and the ground curves away just as quickly: it falls for ever and never lands. That's an orbit. The only force is gravity, and it's the centripetal force."),
K("One starting line for everything", ["\\(\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}\\)", "\\(m\\) cancels: \\(v = \\sqrt{\\dfrac{GM}{r}}\\). **Bigger orbit, slower.**", "With \\(v = \\dfrac{2\\pi r}{T}\\): \\(T^2 = \\dfrac{4\\pi^2r^3}{GM}\\), so \\(T^2 \\propto r^3\\).", "\\(M\\) is the mass of the thing in the **middle**."]),
X("Foundation", "The International Space Station orbits 400 km above the Earth (\\(M = 5.97 \\times 10^{24}\\) kg, \\(R = 6.37 \\times 10^6\\) m). Find its speed and period.", ["\\(r = 6.37 \\times 10^6 + 0.40 \\times 10^6 = 6.77 \\times 10^6\\) m.", "\\(v = \\sqrt{\\dfrac{6.67 \\times 10^{-11} \\times 5.97 \\times 10^{24}}{6.77 \\times 10^6}} = 7.67 \\times 10^3\\) m s⁻¹.", "\\(T = \\dfrac{2\\pi r}{v} = 5550\\) s, about 92 minutes."], "\\(7.67 \\times 10^3\\) m s⁻¹; 5550 s"),
W("\\(r = 400\\) km.", "\\(r = R + h = 6770\\) km.", "Orbit radius is measured from the **centre** of the Earth."),
C("A satellite of twice the mass is put in the same orbit. Its speed is", ["twice as great", "half as great", "the same", "\\(\\sqrt{2}\\) times as great"], 2, "The satellite's mass cancels."),
] },
{ h: "Geostationary satellites", b: [
K("Always above the same spot", ["Period **24 hours**.", "Above the **equator**.", "Same direction as the Earth's rotation (west to east)."]),
X("Exam", "Find the height of a geostationary satellite above the Earth's surface.", ["\\(T = 24 \\times 3600 = 86\\,400\\) s.", "\\(r^3 = \\dfrac{GMT^2}{4\\pi^2}  = \\dfrac{3.98 \\times 10^{14} \\times 86\\,400^2}{39.48} = 7.53 \\times 10^{22}\\) m³, using \\(GM = 3.98 \\times 10^{14}\\).", "Cube root: \\(r = 4.22 \\times 10^7\\) m.", "Height \\(= 4.22 \\times 10^7 - 0.637 \\times 10^7 = 3.6 \\times 10^7\\) m."], "\\(3.6 \\times 10^7\\) m"),
N("A planet orbits a star at 4 times the distance of another planet, whose year is 50 days. Find its year, in days.", 400, "400 days", "\\(T \\propto r^{3/2}\\) and \\(4^{3/2} = 8\\)."),
] },
{ h: "Weighing things you can't reach", b: [
P("Watch something in orbit, measure \\(r\\) and \\(T\\) (or \\(v\\)), and you can find the mass of whatever it goes round. That's how we know the mass of the Sun, and how dark matter was found."),
X("A*", "(a) Jupiter's moon Io orbits at \\(4.22 \\times 10^8\\) m with a period of \\(1.53 \\times 10^5\\) s. Find Jupiter's mass. (b) A star orbits near the edge of a galaxy at \\(5.0 \\times 10^{20}\\) m with a speed of \\(2.2 \\times 10^5\\) m s⁻¹. Find the mass inside its orbit. (c) The visible mass is \\(9.0 \\times 10^{40}\\) kg. What does this suggest?", ["(a) \\(M = \\dfrac{4\\pi^2r^3}{GT^2} = \\dfrac{39.48 \\times (4.22 \\times 10^8)^3}{6.67 \\times 10^{-11} \\times (1.53 \\times 10^5)^2} = 1.90 \\times 10^{27}\\) kg.", "(b) \\(M = \\dfrac{v^2r}{G} = \\dfrac{(2.2 \\times 10^5)^2 \\times 5.0 \\times 10^{20}}{6.67 \\times 10^{-11}} = 3.6 \\times 10^{41}\\) kg.", "(c) Only about 25% of the mass is visible. The rest must be matter that doesn't emit or absorb light: **dark matter**."], "\\(1.90 \\times 10^{27}\\) kg; \\(3.6 \\times 10^{41}\\) kg; most is dark matter"),
C("Atmospheric drag slowly lowers a satellite's orbit. What happens to its speed?", ["It increases, because orbits closer in are faster", "It decreases because of the drag", "It stays the same", "It falls to zero"], 0, "\\(v = \\sqrt{\\frac{GM}{r}}\\): a smaller \\(r\\) means faster. Gravitational potential energy is turned into kinetic energy and heating."),
] } ],
sum: ["Start from \\(\\frac{GMm}{r^2} = \\frac{mv^2}{r}\\).", "\\(v = \\sqrt{\\frac{GM}{r}}\\): larger orbits are slower; satellite mass cancels.", "\\(T^2 = \\frac{4\\pi^2r^3}{GM}\\), so \\(T^2 \\propto r^3\\).", "Geostationary: 24 h, equatorial, same direction as the Earth's spin.", "Orbits tell you the central mass, including dark matter."] },

"ph-astro.3": { mins: 15,
goal: "find a star's temperature from its colour and its radius from its luminosity.",
know: ["Wavelength and colour.", "Surface area of a sphere \\(4\\pi r^2\\).", "Fourth powers and roots."],
parts: [
{ h: "The colour of hot", b: [
P("A poker in a fire glows red, then orange, then yellow-white. Hotter things give out more light and **bluer** light. So a star's colour is a thermometer."),
K("Black body", ["A **black body** absorbs all the radiation falling on it, and emits the most possible at every wavelength for its temperature. Stars are close to this.", "**Wien's law**: \\(\\lambda_\\text{max}T = 2.898 \\times 10^{-3}\\) m K."]),
G("Black body curves for 4000 K, 5000 K and 6000 K", "Radiation from black bodies at 6000 K (blue), 5000 K (orange) and 4000 K (green). Hotter: higher everywhere, with the peak at a shorter wavelength.", { x: [0, 2150], y: [0, 1.12], h: 230, xl: "λ / nm", yl: "intensity", c: [[6000, "c1"], [5000, "c2"], [4000, "c3"]].map(([T, c]) => [x => x < 90 ? 0 : 1240 / (Math.exp(14388000 / (x * T)) - 1) * Math.pow(483 / x, 5) / 11.3 , c, 90, 2000]), tx: [[500, "500"], [1000, "1000"], [1500, "1500"]] }),
X("Foundation", "The Sun's spectrum peaks at 500 nm. Find its surface temperature. At what wavelength would a star at 3000 K peak?", ["\\(T = \\dfrac{2.898 \\times 10^{-3}}{500 \\times 10^{-9}} = 5800\\) K.", "\\(\\lambda_\\text{max} = \\dfrac{2.898 \\times 10^{-3}}{3000} = 9.7 \\times 10^{-7}\\) m, in the infrared. It looks red because more red than blue light is emitted."], "5800 K; 970 nm"),
W("\\(\\lambda_\\text{max}\\) is the longest wavelength emitted.", "It's the wavelength **at the peak**, where the intensity is greatest.", "\"Max\" refers to the intensity."),
N("A star's spectrum peaks at 290 nm. Find its temperature in kelvin, to 2 significant figures.", 10000, "10000 K", "\\(\\frac{2.898 \\times 10^{-3}}{290 \\times 10^{-9}}\\).", 100),
] },
{ h: "Total power", b: [
K("Stefan–Boltzmann law", ["\\(L = \\sigma AT^4\\), with \\(A = 4\\pi r^2\\) for a star.", "\\(L\\): **luminosity**, the total power radiated, in W. \\(\\sigma = 5.67 \\times 10^{-8}\\) W m⁻² K⁻⁴.", "Double the temperature: \\(2^4 = 16\\) times the power from each square metre."]),
X("Exam", "The Sun's luminosity is \\(3.83 \\times 10^{26}\\) W and its surface is at 5800 K. Find its radius.", ["\\(4\\pi r^2 = \\dfrac{L}{\\sigma T^4} = \\dfrac{3.83 \\times 10^{26}}{5.67 \\times 10^{-8} \\times 5800^4} = 5.97 \\times 10^{18}\\) m².", "\\(r = \\sqrt{\\dfrac{5.97 \\times 10^{18}}{4\\pi}} = 6.9 \\times 10^8\\) m."], "\\(6.9 \\times 10^8\\) m"),
W("\\(A = \\pi r^2\\)", "\\(A = 4\\pi r^2\\)", "A star radiates from its whole **spherical surface**, not from a disc."),
C("Two stars have the same temperature. One has 3 times the radius. Its luminosity is", ["3 times as great", "81 times as great", "the same", "9 times as great"], 3, "\\(L \\propto r^2T^4\\), with \\(T\\) equal."),
] },
{ h: "Ratios beat big numbers", b: [
P("In the form \\(\\dfrac{L_1}{L_2} = \\left(\\dfrac{r_1}{r_2}\\right)^2\\left(\\dfrac{T_1}{T_2}\\right)^4\\) the constants vanish."),
X("A*", "(a) A red giant has \\(10\\,000\\) times the Sun's luminosity and half its surface temperature. Find its radius in Sun radii. (b) A white dwarf has 0.0025 of the Sun's luminosity and twice its temperature. Find its radius. (c) What does this tell you about the names?", ["(a) \\(10\\,000 = R^2 \\times \\left(\\frac{1}{2}\\right)^4\\), so \\(R^2 = 160\\,000\\) and \\(R = 400\\).", "(b) \\(0.0025 = R^2 \\times 2^4\\), so \\(R^2 = 1.56 \\times 10^{-4}\\) and \\(R = 0.0125\\), a little larger than the Earth.", "(c) The giant is cool but very luminous, so it must be enormous. The dwarf is hot but dim, so it must be tiny."], "400; 0.0125; giants are huge, dwarfs tiny"),
N("Star A has the same radius as star B but 3 times its temperature. How many times greater is its luminosity?", 81, "81", "\\(3^4\\)."),
C("A hotter black body emits", ["more at short wavelengths but less at long ones", "more at every wavelength", "the same total, at shorter wavelengths", "only blue light"], 1, "The hotter curve is above the cooler one everywhere. They never cross."),
] } ],
sum: ["Wien: \\(\\lambda_\\text{max}T = 2.898 \\times 10^{-3}\\) m K. Hotter means bluer.", "Stefan–Boltzmann: \\(L = \\sigma 4\\pi r^2T^4\\).", "Spectrum → \\(T\\); then \\(L\\) → \\(r\\).", "Hotter curves are higher at every wavelength.", "Use ratios to compare stars."] },

"ph-astro.4": { mins: 15,
goal: "use the inverse square law, parallax and standard candles to find distances.",
know: ["Surface area of a sphere.", "Radians and small angles.", "Luminosity."],
parts: [
{ h: "Bright or just close?", b: [
P("A torch beside you can look brighter than a lighthouse on the horizon. What you see is **intensity**. What it gives out is **luminosity**. The light spreads over a bigger and bigger sphere, so it gets weaker with distance."),
K("Inverse square law", ["\\(I = \\dfrac{L}{4\\pi d^2}\\)", "\\(I\\): power per square metre arriving here (W m⁻²), which we **measure**.", "\\(L\\): total power of the star (W)."]),
X("Foundation", "The Sun's luminosity is \\(3.83 \\times 10^{26}\\) W and it's \\(1.50 \\times 10^{11}\\) m away. Find the intensity at the Earth (above the atmosphere).", ["\\(4\\pi d^2 = 4\\pi \\times (1.50 \\times 10^{11})^2 = 2.83 \\times 10^{23}\\) m².", "\\(I = \\dfrac{3.83 \\times 10^{26}}{2.83 \\times 10^{23}} = 1350\\) W m⁻²."], "1350 W m⁻²"),
W("\\(I = \\dfrac{L}{4\\pi r^2}\\) with \\(r\\) = the **star's** radius.", "Use \\(d\\), the distance from the star **to us**.", "The star's radius belongs in \\(L = \\sigma 4\\pi r^2T^4\\). They look alike. Keep different letters."),
N("Two identical stars. One looks 400 times fainter. How many times further away is it?", 20, "20", "\\(\\sqrt{400}\\)."),
] },
{ h: "Parallax: for near stars", b: [
P("Hold up a finger and look with one eye, then the other. It jumps against the background. The Earth does this with its whole orbit: photograph a near star in January and July, and it shifts against the distant ones."),
V(330, 170, "Parallax: the Earth in two positions six months apart, lines to a nearby star", FIG2, "r is the radius of the Earth's orbit. The parallax angle θ is half of the total shift in six months."),
K("Distance", ["\\(\\tan\\theta = \\dfrac{r}{d}\\), and for tiny angles in **radians**, \\(d = \\dfrac{r}{\\theta}\\), with \\(r = 1.50 \\times 10^{11}\\) m.", "1 arcsecond \\(= \\dfrac{1}{3600}\\) of a degree.", "**Limit**: distant stars have angles so small that the **percentage uncertainty** is too large."]),
X("Exam", "Over six months a star shifts by 1.50 arcseconds in total. Find its distance.", ["Parallax angle \\(= 0.75\\) arcseconds (half the shift).", "In radians: \\(\\dfrac{0.75}{3600} \\times \\dfrac{\\pi}{180} = 3.64 \\times 10^{-6}\\).", "\\(d = \\dfrac{1.50 \\times 10^{11}}{3.64 \\times 10^{-6}} = 4.1 \\times 10^{16}\\) m."], "\\(4.1 \\times 10^{16}\\) m"),
W("\"Parallax doesn't work for distant stars because the angle is hard to measure.\"", "\"...because the angle is so small that its percentage uncertainty is too large.\"", "\"Hard\" isn't physics. Mention uncertainty."),
C("Why are the two measurements taken six months apart?", ["To let the star move", "To avoid clouds", "The Earth is then on opposite sides of its orbit, giving the longest baseline", "To allow for the Earth's spin"], 2, "A bigger baseline gives a bigger shift."),
] },
{ h: "Standard candles: for far galaxies", b: [
K("Say what it is, then how it's used", ["A **standard candle** is an object of **known luminosity**, such as a Cepheid variable star or a type Ia supernova.", "1. Identify one in the distant galaxy. (For a Cepheid: measure its period, which gives its luminosity.)", "2. Measure its **intensity** at the Earth.", "3. \\(d = \\sqrt{\\dfrac{L}{4\\pi I}}\\). That's the distance to its whole galaxy."]),
X("A*", "(a) A Cepheid in a galaxy has a luminosity of \\(1.9 \\times 10^{30}\\) W, found from its period. Its intensity here is \\(1.3 \\times 10^{-15}\\) W m⁻². Find its distance. (b) Dust between us and the galaxy absorbs some of the light. How does that affect the answer? (c) The uncertainty in \\(I\\) is 6%. What does it contribute to the uncertainty in \\(d\\)?", ["(a) \\(d = \\sqrt{\\dfrac{1.9 \\times 10^{30}}{4\\pi \\times 1.3 \\times 10^{-15}}} = 1.1 \\times 10^{22}\\) m.", "(b) The measured intensity is too small, so the calculated distance is too **large**.", "(c) \\(d \\propto I^{-1/2}\\), so half: 3%."], "\\(1.1 \\times 10^{22}\\) m; too large; 3%"),
C("The best definition of a standard candle is", ["an object of known luminosity", "a star whose distance is known", "a very bright star", "a star of known temperature"], 0, "Keep to those words. The method is a separate mark."),
] } ],
sum: ["\\(I = \\frac{L}{4\\pi d^2}\\): luminosity is given out, intensity is received.", "Parallax: half the six-month shift; \\(d = \\frac{r}{\\theta}\\) in radians.", "It fails for distant stars: percentage uncertainty too large.", "Standard candle: known luminosity. Measure \\(I\\), calculate \\(d\\)."] },

"ph-astro.5": { mins: 15,
goal: "read an HR diagram and tell the life story of a star in exam language.",
know: ["\\(L = \\sigma 4\\pi r^2T^4\\).", "Fusion.", "Log scales."],
parts: [
{ h: "A map of the stars", b: [
P("Plot every star by how hot it is and how much power it gives out. They don't scatter at random. They fall into groups, and each group is a stage of life."),
V(385, 250, "Hertzsprung-Russell diagram with main sequence, giants and white dwarfs", FIG3, "Hertzsprung–Russell diagram. Temperature runs backwards: hot on the left. Both scales are logarithmic."),
K("Where and why", ["**Main sequence**: fusing **hydrogen to helium in the core**. Stars spend most of their lives here.", "**Red giants, supergiants**: cool but very luminous, so **huge**.", "**White dwarfs**: hot but dim, so **tiny**."]),
W("Drawing temperature increasing to the right.", "It increases to the **left**.", "Hot blue stars are at the top left. Check the axis before you place anything."),
C("A star is at the top right of the diagram. It must be", ["hot and small", "cool and very large", "hot and large", "cool and small"], 1, "Each square metre of a cool star emits little. To be so luminous it needs an enormous area."),
X("Foundation", "A supergiant has a temperature of 3500 K and \\(1.0 \\times 10^5\\) times the Sun's luminosity. Find its radius in Sun radii. (Sun: 5800 K.)", ["\\(R = \\sqrt{\\dfrac{L}{L_\\odot}} \\times \\left(\\dfrac{T_\\odot}{T}\\right)^2 = \\sqrt{1.0 \\times 10^5} \\times \\left(\\dfrac{5800}{3500}\\right)^2\\)", "\\(= 316 \\times 2.75 = 870\\)."], "About 870"),
] },
{ h: "The life of a star like the Sun", b: [
K("In order, with reasons", ["1. **Main sequence**: hydrogen fuses to helium in the core. Outward pressure balances gravity.", "2. Hydrogen **in the core** runs out. Fusion there stops, so the **core contracts** under gravity and heats up.", "3. Hydrogen fuses in a **shell** round the core. The **outer layers expand and cool**: a **red giant**.", "4. The core gets hot enough for **helium** to fuse.", "5. The outer layers drift away. The hot core that's left is a **white dwarf**, with no fusion. It slowly cools."]),
W("\"The star runs out of hydrogen and expands.\"", "\"Hydrogen in the **core** runs out. The **core contracts** and heats; the **outer layers** expand and cool.\"", "Say which part does what."),
X("Exam", "Describe the Sun's path on the HR diagram after the main sequence. (3 marks)", ["It moves **up and to the right**, as it becomes more luminous and its surface cools: a red giant.", "Then it crosses to the **left** as the outer layers are lost and the hot core is exposed.", "It ends at the **bottom left** as a white dwarf, then drifts down and right as it cools."], "Up and right; across left; down to the bottom left"),
C("A white dwarf shines because", ["it fuses helium", "it reflects light", "it fuses carbon", "it's still hot, and it's slowly cooling"], 3, "There's no fusion in it."),
] },
{ h: "Massive stars live fast", b: [
P("A star with 10 times the Sun's mass has 10 times the fuel, but burns it thousands of times faster. Its core is hotter and denser, so nuclei fuse at a far higher rate. It becomes a **red supergiant**, fuses heavier elements up to **iron**, then collapses and explodes as a **supernova**, leaving a **neutron star** or a **black hole**."),
X("A*", "(a) A star has 10 times the Sun's mass and \\(10^4\\) times its luminosity. The Sun's main-sequence life is \\(1.0 \\times 10^{10}\\) years. Estimate the star's. (b) In a star cluster, all the stars formed together. The top-left part of the main sequence is missing. Explain. (c) How does this give the cluster's age?", ["(a) Life \\(\\propto \\dfrac{\\text{fuel}}{\\text{rate of use}} = \\dfrac{10}{10^4} = \\dfrac{1}{1000}\\) of the Sun's: \\(1.0 \\times 10^7\\) years.", "(b) Top-left stars are the most massive, with the shortest lives. They've already left the main sequence.", "(c) The most massive stars still on the main sequence are just about to leave. So the cluster's age equals their main-sequence lifetime."], "\\(10^7\\) years; massive stars have gone; age = lifetime of the brightest left"),
N("A star has 2 times the Sun's mass and 16 times its luminosity. Estimate its main-sequence life in billions of years. (Sun: 10 billion.)", 1.25, "1.25", "\\(\\frac{2}{16} \\times 10\\)."),
C("Why does fusion in a massive star stop releasing energy at iron?", ["Iron has the highest binding energy per nucleon", "Iron is too heavy to move", "Iron is magnetic", "The star has no more protons"], 0, "Fusing it further would take energy in."),
] } ],
sum: ["HR diagram: luminosity up, temperature **decreasing** to the right, both log scales.", "Main sequence: hydrogen fusing in the core.", "Top right: big and cool. Bottom left: small and hot.", "Sun: core contracts, outer layers expand → red giant → white dwarf.", "Massive: shorter life → supergiant → supernova → neutron star or black hole."] },

"ph-astro.6": { mins: 15,
goal: "use redshift to find speeds, and Hubble's law to find distances.",
know: ["Wavelength and frequency.", "Spectral lines.", "Standard form."],
parts: [
{ h: "Stretched light", b: [
P("An ambulance's siren drops in pitch as it passes. Moving away, each wave is sent from a little further back, so the waves arrive **stretched**. Light does the same: moving away means longer wavelength, towards the red. That's **redshift**."),
K("Redshift", ["\\(z = \\dfrac{\\Delta\\lambda}{\\lambda} \\approx \\dfrac{\\Delta f}{f} \\approx \\dfrac{v}{c}\\) (for \\(v\\) much less than \\(c\\)).", "\\(\\lambda\\) on the bottom is the **laboratory** wavelength. \\(\\Delta\\lambda\\) = observed − laboratory.", "Away: longer wavelength. Towards: shorter (blueshift)."]),
V(330, 130, "Spectral lines in the lab and from a galaxy shifted to longer wavelength", FIG4, "The same pattern of lines, all moved to longer wavelengths."),
X("Foundation", "A hydrogen line is at 656.3 nm in the lab and 672.7 nm in a galaxy's spectrum. Find the redshift and the galaxy's speed. Which way is it moving?", ["\\(\\Delta\\lambda = 672.7 - 656.3 = 16.4\\) nm.", "\\(z = \\dfrac{16.4}{656.3} = 0.0250\\).", "\\(v = zc = 0.0250 \\times 3.00 \\times 10^8 = 7.5 \\times 10^6\\) m s⁻¹, **away** from us, because the wavelength is longer."], "0.0250; \\(7.5 \\times 10^6\\) m s⁻¹ away"),
W("\\(z = \\dfrac{16.4}{672.7}\\)", "\\(z = \\dfrac{16.4}{656.3}\\)", "Divide by the **original** wavelength."),
C("How do we know a line is the 656.3 nm hydrogen line if it's been shifted?", ["All stars are at the same distance", "It has a label", "The whole pattern of lines is recognisable", "Hydrogen is the only element in stars"], 2, "The ratios of the wavelengths in the pattern stay the same."),
] },
{ h: "Hubble's law", b: [
P("Nearly every distant galaxy is redshifted. And the further away it is, the faster it's going. It isn't that we're at the centre: think of raisins in rising dough. Each one sees all the others move away, and the far ones fastest."),
K("Hubble's law", ["\\(v = H_0d\\): recession speed is **proportional** to distance.", "\\(H_0\\) is the **Hubble constant**, about \\(2.3 \\times 10^{-18}\\) s⁻¹ (70 km s⁻¹ Mpc⁻¹).", "Measure \\(z\\), find \\(v = zc\\), then \\(d = \\dfrac{v}{H_0}\\)."]),
X("Exam", "Find the distance to the galaxy above, using \\(H_0 = 2.3 \\times 10^{-18}\\) s⁻¹.", ["\\(d = \\dfrac{v}{H_0} = \\dfrac{7.5 \\times 10^6}{2.3 \\times 10^{-18}}\\)", "\\(= 3.3 \\times 10^{24}\\) m."], "\\(3.3 \\times 10^{24}\\) m"),
N("With \\(H_0 = 70\\) km s⁻¹ Mpc⁻¹, how fast is a galaxy 200 Mpc away receding, in km s⁻¹?", 14000, "14000", "\\(70 \\times 200\\)."),
C("A graph of recession speed against distance for galaxies is a straight line through the origin. Its gradient is", ["\\(H_0\\)", "the age of the universe", "\\(c\\)", "\\(z\\)"], 0, "\\(v = H_0d\\) has the form \\(y = mx\\). The age is about \\(\\frac{1}{\\text{gradient}}\\)."),
] },
{ h: "Spinning stars", b: [
P("If a star or galaxy spins, one edge comes towards us while the other goes away. So a line from one edge is blueshifted and the same line from the other edge redshifted. The **difference between the edges** corresponds to \\(2v\\)."),
X("A*", "Light of 656.3 nm from opposite edges of the Sun's equator differs in wavelength by 0.0088 nm. The Sun's radius is \\(6.96 \\times 10^8\\) m. Find the speed of the equator and the Sun's period of rotation in days.", ["Each edge is shifted by half: \\(\\Delta\\lambda = 0.0044\\) nm.", "\\(v = \\dfrac{0.0044}{656.3} \\times 3.00 \\times 10^8 = 2.0 \\times 10^3\\) m s⁻¹.", "\\(T = \\dfrac{2\\pi r}{v} = \\dfrac{2\\pi \\times 6.96 \\times 10^8}{2011} = 2.17 \\times 10^6\\) s \\(= 25\\) days."], "\\(2.0 \\times 10^3\\) m s⁻¹; 25 days"),
C("The Andromeda galaxy's light is blueshifted. This means", ["Hubble's law is wrong", "it's very hot", "it's very distant", "it's moving towards us"], 3, "It's close, so gravity between our galaxies beats the expansion. Hubble's law describes distant galaxies."),
] } ],
sum: ["\\(z = \\frac{\\Delta\\lambda}{\\lambda_\\text{lab}} \\approx \\frac{v}{c}\\).", "Longer wavelength: moving away.", "Hubble: \\(v = H_0d\\), so distant galaxies recede faster.", "\\(z \\to v \\to d\\) gives the distance to far galaxies.", "Opposite edges of a spinning object differ by \\(2v\\)."] },

"ph-astro.7": { mins: 15,
goal: "estimate the age of the universe, and explain why its fate and its dark matter are uncertain.",
know: ["Hubble's law.", "Orbital speed \\(v = \\sqrt{\\frac{GM}{r}}\\).", "Density."],
parts: [
{ h: "Run the film backwards", b: [
P("If everything is flying apart now, it was closer together before. Play it backwards and there's a moment when it was all in one place: the **Big Bang**. How long ago? Distance ÷ speed."),
K("Age of the universe", ["\\(t = \\dfrac{d}{v} = \\dfrac{d}{H_0d} = \\dfrac{1}{H_0}\\)", "The distance cancels, so **every** galaxy gives the same answer.", "It assumes that the expansion rate has been **constant**."]),
X("Foundation", "Estimate the age of the universe in years with \\(H_0 = 2.3 \\times 10^{-18}\\) s⁻¹. (1 year \\(= 3.16 \\times 10^7\\) s.)", ["\\(t = \\dfrac{1}{2.3 \\times 10^{-18}} = 4.3 \\times 10^{17}\\) s.", "\\(\\dfrac{4.35 \\times 10^{17}}{3.16 \\times 10^7} = 1.4 \\times 10^{10}\\) years."], "\\(1.4 \\times 10^{10}\\) years"),
N("If \\(H_0\\) turned out to be 10% larger, by what percentage would the estimated age fall? Give a number to 2 significant figures.", 9.1, "9.1", "\\(\\frac{1}{1.10} = 0.909\\).", 0.1),
C("Why is there an uncertainty in \\(H_0\\)?", ["Redshift can't be measured", "Distances to far galaxies are hard to measure accurately", "The speed of light is uncertain", "Galaxies all move at the same speed"], 1, "Redshifts are precise. Distances depend on standard candles and their calibration."),
] },
{ h: "The missing mass", b: [
P("Stars near the edge of a galaxy should orbit slowly, as the outer planets of the Solar System do. They don't. They go far too fast for the mass we can see. Without more mass pulling them in, they'd fly off."),
K("Dark matter", ["It **doesn't emit or absorb** electromagnetic radiation.", "We know it's there from its **gravitational** effect: outer stars orbit faster than the visible mass can explain."]),
X("Exam", "A galaxy has \\(9.0 \\times 10^{40}\\) kg of visible mass. A star orbits at \\(5.0 \\times 10^{20}\\) m with a speed of \\(2.2 \\times 10^5\\) m s⁻¹. Show that the visible mass can't explain this.", ["Expected: \\(v = \\sqrt{\\dfrac{GM}{r}} = \\sqrt{\\dfrac{6.67 \\times 10^{-11} \\times 9.0 \\times 10^{40}}{5.0 \\times 10^{20}}} = 1.1 \\times 10^5\\) m s⁻¹.", "The measured speed is twice this. Since \\(M \\propto v^2\\), about four times the visible mass is needed.", "So about three quarters of the mass is dark matter."], "Expected \\(1.1 \\times 10^5\\) m s⁻¹, half the measured speed"),
W("\"Dark matter is matter that we can't see because it's too dark or far away.\"", "\"Matter that doesn't emit or absorb electromagnetic radiation, detected by its gravitational effect.\"", "It isn't just unlit rock."),
C("In this evidence, the **speed** of the star is found from", ["its colour", "its brightness", "the Doppler shift of its spectral lines", "parallax"], 2, "But if the question is about dark matter, spend your words on orbits and mass."),
] },
{ h: "How does it end?", b: [
P("Gravity pulls the galaxies back, like a ball thrown upwards. Whether it wins depends on how much mass there is: the **average density** compared with a **critical density**."),
T(["Density", "Fate", "Name"], ["above critical", "expansion stops, then the universe contracts", "closed"], ["equal to critical", "expansion slows towards zero but never reverses", "flat"], ["below critical", "expands for ever", "open"]),
K("Why nobody is sure", ["The density is uncertain, because the amount of **dark matter** is uncertain.", "Observations of distant supernovae suggest the expansion is **speeding up**. The unknown cause is called **dark energy**."]),
X("A*", "(a) Explain how finding more dark matter would change predictions for the universe's fate. (b) Theory gives a critical density \\(\\rho = \\dfrac{3H_0^2}{8\\pi G}\\). Calculate it, and express it as hydrogen atoms (\\(1.67 \\times 10^{-27}\\) kg) per cubic metre. (c) If gravity has been slowing the expansion, is \\(\\dfrac{1}{H_0}\\) too large or too small for the age?", ["(a) More mass means a greater average density. If it's above the critical value, gravity would halt and reverse the expansion.", "(b) \\(\\rho = \\dfrac{3 \\times (2.3 \\times 10^{-18})^2}{8\\pi \\times 6.67 \\times 10^{-11}} = 9.5 \\times 10^{-27}\\) kg m⁻³: about 6 atoms per cubic metre.", "(c) Galaxies moved faster in the past, so they needed less time to get here. The real age would be less than \\(\\dfrac{1}{H_0}\\): it's too large."], "Closed if above critical; \\(9.5 \\times 10^{-27}\\) kg m⁻³, about 6; too large"),
C("If the average density is less than the critical density, the universe will", ["expand for ever", "contract", "stop at a fixed size", "start to rotate"], 0, "There isn't enough gravity to stop the expansion."),
] } ],
sum: ["Age \\(\\approx \\frac{1}{H_0} \\approx 14\\) billion years, assuming a constant rate.", "\\(H_0\\) is uncertain because distances are.", "Dark matter: no emission or absorption; detected by gravity (fast outer stars).", "Density above critical: closed. Below: open. Equal: flat.", "The fate is uncertain because of dark matter and dark energy."] },
});
})();
