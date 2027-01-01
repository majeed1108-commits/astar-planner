/* TEACH: full teaching lessons for Physics Unit 2 (WPH12), waves and the particle nature of light. See js/teach.js for the format.
   AI-written for this app, with every worked answer recomputed independently. Not copied from Pearson papers
   and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, ln, zig, arrowHead } = window.TEACH_KIT;
const tx = (x, y, s, cls = "", at = "start") => window.TEACH_KIT.tx(x, y, s, cls, at);
const HEAD = { c1: "pt1", c2: "pt2", c3: "pt3" };
const arr = (x1, y1, x2, y2, cls = "c2") => ln(x1, y1, x2, y2, cls) + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI).replace('class="pt2"', `class="${HEAD[cls] || "pt"}"`);
const PI = Math.PI;
const FIG1 = `<rect x="20" y="95" width="240" height="85" class="shade"/>${ln(20, 95, 260, 95, "ax")}${ln(140, 15, 140, 175, "asy")}${arr(65, 20, 140, 95, "c2")}${arr(140, 95, 184, 172, "c1")}${tx(114, 52, "θ₁", "", "middle")}${tx(153, 146, "θ₂", "", "middle")}${tx(205, 84, "air, n₁", "")}${tx(205, 116, "glass, n₂", "")}${tx(146, 24, "normal", "m")}`;
const FIG2 = `${ln(50, 10, 50, 50, "c1")}${ln(50, 62, 50, 118, "c1")}${ln(50, 130, 50, 172, "c1")}${arr(50, 56, 180, 4, "c2")}${arr(50, 124, 180, 72, "c2")}${ln(50, 56, 73.4, 114.6, "asy")}${ln(50, 124, 73.4, 114.6, "c3")}${tx(40, 95, "d", "i", "end")}${tx(92, 128, "path difference", "")}${tx(92, 146, "= d sin θ (green)", "a3")}${tx(200, 72, "to the maximum", "m")}${tx(54, 84, "θ", "i")}`;
const FIG3 = `${ln(60, 20, 220, 20, "asy")}${ln(60, 40, 220, 40, "c1")}${ln(60, 70, 220, 70, "c1")}${ln(60, 180, 220, 180, "c1")}${arr(110, 40, 110, 68, "c2")}${arr(170, 70, 170, 178, "c3")}${tx(226, 25, "0 (escaped)", "")}${tx(226, 45, "−1.5 eV", "")}${tx(226, 75, "−3.4 eV", "")}${tx(226, 185, "−13.6 eV", "")}${tx(54, 185, "ground", "m", "end")}${tx(104, 60, "small", "a2", "end")}${tx(162, 130, "big", "a3", "end")}`;
window.TEACH = Object.assign(window.TEACH || {}, {
"ph-wave.0": { mins: 20,
goal: "describe waves with the right words, read both kinds of wave graph, and use \\(v = f\\lambda\\).",
know: ["Speed = distance ÷ time.", "Standard form and prefixes (k, M, m, µ, n)."],
parts: [
{ h: "Energy travels, stuff stays put", b: [
P("Flick one end of a rope and a hump runs along it. The hump reaches the far end, but no piece of rope does: each bit just moves up and down and comes back to where it was. A **progressive wave** transfers **energy** without transferring matter."),
P("In a **transverse** wave the oscillations are at right angles to the direction of energy transfer: rope, water surface, light, S-waves. In a **longitudinal** wave they are parallel to it: sound, P-waves. Longitudinal waves have squashed regions (**compressions**) and stretched ones (**rarefactions**)."),
W("\"In a transverse wave, the wave moves up and down.\"", "\"The **oscillations** of the particles are **perpendicular to the direction of energy transfer**.\"", "The mark needs both halves: what oscillates, and compared with what direction."),
C("Sound travels from a speaker to your ear. What happens to the air next to the speaker?", ["It travels to your ear", "It moves up and down", "It moves backwards and forwards about a fixed position", "It stays completely still"], 2, "Sound is longitudinal: the air oscillates along the direction of travel, but doesn't go anywhere overall."),
] },
{ h: "Two graphs that look the same", b: [
T(["Word", "Meaning"], ["amplitude \\(A\\)", "maximum displacement from the **equilibrium position**"], ["wavelength \\(\\lambda\\)", "distance between two neighbouring points in phase, e.g. crest to crest"], ["period \\(T\\)", "time for one complete oscillation"], ["frequency \\(f\\)", "number of oscillations per second: \\(f = \\frac{1}{T}\\), in Hz"]),
P("A **displacement–distance** graph is a photo of the whole wave at one instant: one repeat is a **wavelength**. A **displacement–time** graph follows one particle: one repeat is a **period**. They look identical, so read the axis label first."),
G("Displacement distance graph of a wave with amplitude and wavelength marked", "A snapshot of a wave. From crest to crest is one wavelength, 0.40 m. The amplitude is 3.0 cm, measured from the middle line, not from trough to crest.", { x: [0, 0.95], y: [-4.6, 5.4], h: 210, xl: "distance / m", yl: "displacement / cm", c: [[x => 3 * Math.sin(2 * PI * x / 0.4), "c1", 0, 0.9]], l: [[0.1, 4, 0.5, 4, "c2"], [0.7, 0, 0.7, -3, "c3"]], t: [[0.3, 4.4, "λ", "a2"], [0.74, -1.7, "A", "a3"]], tx: [[0.4, "0.4"]], ty: [[3, "3"], [-3, "−3"]] }),
W("The amplitude is the distance from trough to crest.", "It's **half** of that: from the middle to a crest.", "On the graph it's 3.0 cm, not 6.0 cm."),
] },
{ h: "The wave equation", b: [
P("In one period, the wave moves forward by exactly one wavelength. So its speed is \\(\\dfrac{\\lambda}{T}\\), which is \\(f\\lambda\\)."),
K("Wave equation", ["\\(v = f\\lambda\\), for every type of wave.", "The **source** sets the frequency. The **medium** sets the speed. The wavelength adjusts to fit."]),
X("Foundation", "A wave has the shape in the graph above and a frequency of 850 Hz. Find its speed.", ["From the graph \\(\\lambda = 0.40\\) m.", "\\(v = 850 \\times 0.40 = 340\\) m s⁻¹."], "340 m s⁻¹"),
X("Exam", "A radio station broadcasts at 98.4 MHz. Find the wavelength and period of the waves. (\\(c = 3.00 \\times 10^8\\) m s⁻¹)", ["\\(\\lambda = \\dfrac{3.00 \\times 10^8}{98.4 \\times 10^6} = 3.05\\) m.", "\\(T = \\dfrac{1}{98.4 \\times 10^6} = 1.02 \\times 10^{-8}\\) s."], "3.05 m; 10.2 ns"),
N("A wave travels at 1500 m s⁻¹ with a wavelength of 3.0 cm. What is its frequency, in kHz?", 50, "50 kHz", "\\(\\dfrac{1500}{0.030} = 50\\,000\\) Hz."),
X("A*", "An earthquake sends out P-waves at 7.2 km s⁻¹ and S-waves at 4.0 km s⁻¹. A station detects the S-waves 55 s after the P-waves. (a) Find the distance to the earthquake. (b) The P-waves have a period of 0.80 s. Find their wavelength. (c) State one difference between the two types of wave.", ["(a) Same distance \\(d\\): \\(\\dfrac{d}{4.0} - \\dfrac{d}{7.2} = 55\\).", "\\(d(0.2500 - 0.1389) = 55\\), so \\(d = 495\\) km, about 500 km.", "(b) \\(\\lambda = vT = 7200 \\times 0.80 = 5760\\) m, about 5.8 km.", "(c) P-waves are longitudinal (oscillations parallel to energy transfer); S-waves are transverse (perpendicular)."], "About 500 km; 5.8 km"),
] } ],
sum: ["Waves transfer energy, not matter.", "Transverse: oscillations perpendicular to energy transfer. Longitudinal: parallel.", "Distance axis: read off \\(\\lambda\\). Time axis: read off \\(T\\).", "Amplitude is from the middle to a crest.", "\\(v = f\\lambda\\); \\(f = \\frac{1}{T}\\). The source fixes \\(f\\)."] },

"ph-wave.1": { mins: 15,
goal: "describe and analyse core practical 4: measuring the speed of sound with an oscilloscope.",
know: ["\\(v = f\\lambda\\) and \\(f = \\frac{1}{T}\\).", "What \"in phase\" means."],
parts: [
{ h: "Reading an oscilloscope", b: [
P("An oscilloscope draws a graph of voltage against **time**. The **time-base** tells you how much time each division across the screen stands for. A microphone turns sound into a voltage, so the screen shows the sound's displacement (really its pressure) against time."),
K("Period from a trace", ["Period = divisions for one cycle × time-base setting.", "Measure **several** cycles and divide: the reading error is shared between them.", "Then \\(f = \\dfrac{1}{T}\\)."]),
X("Foundation", "Four complete cycles take up 8.0 divisions. The time-base is 0.20 ms per division. Find the frequency.", ["One cycle: 2.0 divisions.", "\\(T = 2.0 \\times 0.20 = 0.40\\) ms \\(= 4.0 \\times 10^{-4}\\) s.", "\\(f = \\dfrac{1}{4.0 \\times 10^{-4}} = 2500\\) Hz."], "2500 Hz"),
W("\\(f = \\dfrac{1}{2.0} = 0.5\\) Hz, because one cycle is 2 divisions.", "Multiply by the time-base first.", "A division isn't a second. Look for ms or µs on the dial, too."),
N("One cycle is 5.0 divisions and the time-base is 50 µs per division. What is the frequency, in Hz?", 4000, "4000 Hz", "\\(T = 250\\) µs \\(= 2.5 \\times 10^{-4}\\) s."),
] },
{ h: "Finding the wavelength", b: [
P("Two microphones face a loudspeaker and feed the two traces. Side by side, the traces line up: **in phase**. Slide one microphone away and its trace slips along, because the sound takes longer to reach it. When the traces line up **again**, you've moved it exactly **one wavelength**."),
P("One wavelength is only about 10 cm, so a 2 mm error matters. Move the microphone through several wavelengths, say 8, and divide."),
T(["Improve", "Why it helps"], ["Measure across many wavelengths", "smaller percentage uncertainty in \\(\\lambda\\)"], ["Use a set square against the ruler", "avoids parallax"], ["Repeat at several frequencies and plot \\(\\lambda\\) against \\(\\frac{1}{f}\\)", "gradient \\(= v\\); the line shows up mistakes"], ["Keep away from walls and benches", "reflections would interfere"]),
X("Exam", "The traces are in phase with the microphones together. One is moved until they're in phase for the **fifth** time after that, when the separation is 0.680 m. The period is \\(4.00 \\times 10^{-4}\\) s. Calculate the speed of sound.", ["Five wavelengths \\(= 0.680\\) m, so \\(\\lambda = 0.136\\) m.", "\\(f = \\dfrac{1}{4.00 \\times 10^{-4}} = 2500\\) Hz.", "\\(v = 2500 \\times 0.136 = 340\\) m s⁻¹."], "340 m s⁻¹"),
C("The traces go from in phase to **antiphase** as one microphone moves 7.0 cm. What is the wavelength?", ["3.5 cm", "7.0 cm", "10.5 cm", "14.0 cm"], 3, "In phase to antiphase is half a wavelength."),
] },
{ h: "Graph and uncertainty", b: [
X("A*", "A graph of \\(\\lambda\\) against \\(\\frac{1}{f}\\) is a straight line through the origin and the point \\((5.0 \\times 10^{-4}\\text{ s}, 0.172\\text{ m})\\). (a) Find the speed of sound. (b) Each wavelength was found from a distance of 10 wavelengths, measured to ±4 mm. Find the percentage uncertainty in a wavelength of 0.085 m. (c) Explain why a graph is better than one calculation.", ["(a) \\(\\lambda = v \\times \\dfrac{1}{f}\\), so the gradient is \\(v = \\dfrac{0.172}{5.0 \\times 10^{-4}} = 344\\) m s⁻¹.", "(b) 10 wavelengths are 0.85 m \\(= 850\\) mm: \\(\\dfrac{4}{850} \\times 100 = 0.47\\%\\). Dividing by 10 doesn't change the percentage.", "(c) It averages all the readings, shows anomalous points, and an intercept would reveal a systematic error."], "344 m s⁻¹; 0.47%"),
C("Why must the microphones be connected to the **same** oscilloscope with the same time-base?", ["So that the phase of the two signals can be compared at the same moments", "To make the sound louder", "To halve the frequency", "So that the speed of sound doesn't change"], 0, "You're comparing when each microphone receives the same crest."),
] } ],
sum: ["Period = divisions per cycle × time-base; \\(f = \\frac{1}{T}\\).", "In phase to in phase again = one wavelength.", "Measure many cycles and many wavelengths, then divide.", "\\(\\lambda\\) against \\(\\frac{1}{f}\\): gradient is the speed.", "In phase to antiphase is half a wavelength."] },

"ph-wave.2": { mins: 20,
goal: "explain interference using superposition, path difference, phase difference and coherence.",
know: ["Wavelength, frequency and amplitude.", "Radians: \\(2\\pi\\) is a full cycle."],
parts: [
{ h: "When waves meet", b: [
P("Two people who walk into each other stop. Two waves that meet pass straight through, and while they overlap their displacements simply **add**. Crest on crest gives a bigger crest. Crest on trough gives nothing."),
K("Superposition", ["When two or more waves meet at a point, the **resultant displacement** is the **sum of the individual displacements**."]),
W("\"The amplitudes add.\"", "\"The **displacements** add.\"", "Displacements can be positive or negative, and amplitudes can't. That's how two waves can cancel out."),
N("At one instant, two waves have displacements of \\(+3.0\\) mm and \\(-5.0\\) mm at the same point. What is the resultant displacement, in mm?", -2, "−2.0 mm", "\\(3.0 + (-5.0)\\)."),
] },
{ h: "Phase: where in the cycle?", b: [
P("Two swings moving exactly together are **in phase**. If one is always at the front when the other is at the back, they're in **antiphase**. Phase difference is an angle: a whole cycle is 360° or \\(2\\pi\\) radians, so half a cycle is \\(\\pi\\)."),
P("If two waves set out in step but one travels further, it arrives late. The extra distance is the **path difference**. An extra whole wavelength puts it exactly back in step."),
K("Two sources in phase", ["Path difference \\(= n\\lambda\\) (\\(n = 0, 1, 2, \\ldots\\)): arrive **in phase**, **constructive**, maximum.", "Path difference \\(= (n + \\frac{1}{2})\\lambda\\): arrive in **antiphase**, **destructive**, minimum.", "Phase difference \\(= \\dfrac{2\\pi \\times \\text{path difference}}{\\lambda}\\)."]),
X("Foundation", "Two speakers in phase emit sound of wavelength 0.40 m. Point P is 3.0 m from one and 3.6 m from the other. Is it loud or quiet at P?", ["Path difference: \\(3.6 - 3.0 = 0.60\\) m.", "\\(\\dfrac{0.60}{0.40} = 1.5\\) wavelengths, which is \\((n + \\frac{1}{2})\\lambda\\) with \\(n = 1\\).", "The waves arrive in antiphase, so there's destructive interference: quiet."], "Quiet"),
C("The path difference is \\(\\dfrac{\\lambda}{4}\\). What is the phase difference?", ["\\(\\dfrac{\\pi}{4}\\)", "\\(\\dfrac{\\pi}{2}\\)", "\\(\\pi\\)", "\\(2\\pi\\)"], 1, "A quarter of \\(2\\pi\\)."),
] },
{ h: "Why you don't see it every day", b: [
P("Two lamps never make interference patterns on your wall. Each one sends out light in short random bursts, so the phase difference between them jumps about billions of times a second, and the bright and dark places move too quickly to see. For a steady pattern the sources must be **coherent**."),
K("Coherent", ["Same frequency **and** a **constant phase difference**."]),
W("Coherent means in phase.", "The phase difference must be **constant**, but it needn't be zero.", "If two coherent sources are in antiphase there's still a steady pattern, but the maxima and minima swap places."),
X("Exam", "Explain why there's a series of loud and quiet places as you walk in front of two speakers connected to the same signal generator. (4 marks)", ["The speakers are coherent, because they're driven by the same signal.", "The waves **superpose** where they meet. The path difference changes as you walk.", "Where it's \\(n\\lambda\\) the waves are in phase: constructive interference, loud.", "Where it's \\((n + \\frac{1}{2})\\lambda\\) they're in antiphase: destructive interference, quiet."], "Four linked points"),
X("A*", "Two coherent microwave sources, in phase, are 12.0 cm apart. A detector is opposite one of them (at right angles to the line joining them), 16.0 cm away from it. (a) Show that the path difference is 4.0 cm. (b) The detector shows a minimum, and it's the second minimum out from the centre line. Find the wavelength and the frequency. (c) The sources are changed to be in antiphase. What does the detector show?", ["(a) The distance to the other source is \\(\\sqrt{12.0^2 + 16.0^2} = 20.0\\) cm. Path difference \\(20.0 - 16.0 = 4.0\\) cm.", "(b) Minima are at \\(\\frac{1}{2}\\lambda\\), \\(\\frac{3}{2}\\lambda\\), … The second is \\(\\frac{3}{2}\\lambda = 4.0\\) cm, so \\(\\lambda = 2.67\\) cm.", "\\(f = \\dfrac{3.00 \\times 10^8}{0.0267} = 1.1 \\times 10^{10}\\) Hz.", "(c) A maximum: the extra half cycle brings the waves back in phase."], "2.7 cm; 11 GHz; a maximum"),
] } ],
sum: ["Superposition: displacements add.", "Path difference \\(n\\lambda\\): constructive. \\((n + \\frac{1}{2})\\lambda\\): destructive. Say that \\(n\\) is a whole number.", "Phase difference \\(= 2\\pi \\times\\) path difference \\(\\div \\lambda\\).", "Coherent: same frequency and constant phase difference (not necessarily zero).", "Explain in order: superpose, path difference, phase, result."] },

"ph-wave.3": { mins: 25,
goal: "explain how standing waves form, find harmonics on strings and in pipes, and use \\(v = \\sqrt{T/\\mu}\\).",
know: ["Superposition.", "\\(v = f\\lambda\\).", "Weight \\(= mg\\)."],
parts: [
{ h: "A wave that goes nowhere", b: [
P("Shake one end of a rope tied to a wall. The wave reflects and comes back through itself. At most frequencies you get a mess. At certain frequencies the rope settles into steady loops: a **standing wave**."),
K("How a standing wave forms", ["1. A wave is **reflected** at the end.", "2. Two waves of the **same frequency and (similar) amplitude** travel in **opposite directions** and **superpose**.", "3. Where they always meet in antiphase, they cancel: a **node** (zero amplitude).", "4. Where they always meet in phase, they add: an **antinode** (maximum amplitude)."]),
G("Third harmonic on a string: three loops between fixed ends", "The third harmonic on a string: three loops, four nodes, three antinodes. Each loop is half a wavelength.", { x: [0, 1], y: [-1.5, 1.6], h: 190, noax: true, c: [[x => Math.sin(3 * PI * x), "c1", 0, 1], [x => -Math.sin(3 * PI * x), "c1 dash", 0, 1]], l: [[0, 0, 1, 0, "asy"]], p: [[0, 0, "N", -2, 22], [1 / 3, 0, "N", -4, 22], [2 / 3, 0, "N", -4, 22], [1, 0, "N", -8, 22]], t: [[1 / 6, 1.2, "A", "a2"], [0.5, 1.2, "A", "a2"], [5 / 6, 1.2, "A", "a2"]] }),
T(["", "Progressive", "Standing"], ["Energy", "transferred along", "stored, not transferred"], ["Amplitude", "the same everywhere", "varies: 0 at nodes, maximum at antinodes"], ["Phase", "changes gradually along the wave", "same within a loop; opposite in the next loop"]),
W("The distance between neighbouring nodes is one wavelength.", "It's **half** a wavelength.", "A full wave has a crest **and** a trough: two loops."),
C("Two points are in the **same** loop of a standing wave. What is their phase difference?", ["It depends on how far apart they are", "\\(\\frac{\\pi}{2}\\)", "\\(\\pi\\)", "Zero"], 3, "Every point in a loop goes up together and comes down together. Only their amplitudes differ."),
] },
{ h: "Strings", b: [
P("A string fixed at both ends must have a node at each end, so a whole number of loops has to fit. The longest wave that fits has one loop: \\(L = \\frac{1}{2}\\lambda\\). That's the **fundamental**."),
K("Strings", ["Fundamental: \\(\\lambda = 2L\\). With \\(n\\) loops, \\(\\lambda = \\dfrac{2L}{n}\\) and the frequency is \\(n\\) times the fundamental.", "Wave speed: \\(v = \\sqrt{\\dfrac{T}{\\mu}}\\): \\(T\\) is the **tension** in N, \\(\\mu\\) the **mass per unit length** in kg m⁻¹."]),
P("It makes sense: a tighter string snaps back faster (higher \\(v\\)), and a heavier one is more sluggish (lower \\(v\\)). That's why a guitar's low strings are thick, and why tightening a string raises its note."),
W("A 0.20 kg mass hangs from the string, so \\(T = 0.20\\).", "\\(T = mg = 0.20 \\times 9.81 = 1.96\\) N", "\\(T\\) is a force."),
X("Exam", "A 0.650 m guitar string of mass 2.40 g has a tension of 68.0 N. Find its fundamental frequency.", ["\\(\\mu = \\dfrac{2.40 \\times 10^{-3}}{0.650} = 3.692 \\times 10^{-3}\\) kg m⁻¹.", "\\(v = \\sqrt{\\dfrac{68.0}{3.692 \\times 10^{-3}}} = 135.7\\) m s⁻¹.", "\\(\\lambda = 2 \\times 0.650 = 1.30\\) m. \\(f = \\dfrac{135.7}{1.30} = 104\\) Hz."], "104 Hz"),
N("A string vibrates at 120 Hz with one loop. The tension is made 4 times bigger. What is the new fundamental frequency, in Hz?", 240, "240 Hz", "\\(v \\propto \\sqrt{T}\\), so \\(v\\) doubles; \\(\\lambda\\) is fixed by the length."),
] },
{ h: "Pipes, and core practical 5", b: [
P("Air can't move at a closed end: **node**. It moves freely at an open end: **antinode**. So a pipe open at both ends fits half a wavelength (\\(\\lambda = 2L\\)), but a pipe closed at one end fits only a **quarter** (\\(\\lambda = 4L\\)). A closed pipe therefore plays a much lower note."),
X("Foundation", "Find the lowest frequency of a 0.25 m pipe closed at one end. Speed of sound 340 m s⁻¹.", ["Node to antinode is \\(\\frac{1}{4}\\lambda\\): \\(\\lambda = 4 \\times 0.25 = 1.00\\) m.", "\\(f = \\dfrac{340}{1.00} = 340\\) Hz."], "340 Hz"),
P("**Core practical 5**: a vibration generator drives a string that goes over a pulley to hanging masses. Adjust the frequency until one big loop appears. Then change **one** of length, tension or \\(\\mu\\) and keep the other two fixed. Since \\(f = \\dfrac{1}{2L}\\sqrt{\\dfrac{T}{\\mu}}\\), plotting \\(f\\) against \\(\\dfrac{1}{L}\\), or \\(f\\) against \\(\\sqrt{T}\\), gives a straight line through the origin."),
X("A*", "In core practical 5, \\(L = 1.20\\) m. A graph of \\(f^2\\) against the hanging mass \\(m\\) is a straight line through the origin with gradient 2130 Hz² kg⁻¹. (a) Show that the gradient is \\(\\dfrac{g}{4L^2\\mu}\\). (b) Find \\(\\mu\\). (c) Find the frequency of the third harmonic when \\(m = 0.50\\) kg.", ["(a) \\(f = \\dfrac{1}{2L}\\sqrt{\\dfrac{mg}{\\mu}}\\). Square: \\(f^2 = \\dfrac{g}{4L^2\\mu}m\\). Compare with \\(y = (\\text{gradient})x\\).", "(b) \\(\\mu = \\dfrac{9.81}{4 \\times 1.20^2 \\times 2130} = 8.0 \\times 10^{-4}\\) kg m⁻¹.", "(c) Fundamental: \\(f = \\sqrt{2130 \\times 0.50} = 32.6\\) Hz. Third harmonic: \\(3 \\times 32.6 = 98\\) Hz."], "\\(8.0 \\times 10^{-4}\\) kg m⁻¹; 98 Hz"),
C("A pipe closed at one end sounds its fundamental. What is at the open end?", ["An antinode of displacement", "A node of displacement", "Halfway between a node and an antinode", "Nothing vibrates there"], 0, "The air is free to move there."),
] } ],
sum: ["Standing wave: reflection, same frequency, opposite directions, superposition.", "Node to node is \\(\\frac{\\lambda}{2}\\); node to antinode is \\(\\frac{\\lambda}{4}\\).", "String fundamental: \\(\\lambda = 2L\\). Closed pipe: \\(\\lambda = 4L\\).", "\\(v = \\sqrt{\\frac{T}{\\mu}}\\) with \\(T = mg\\) for hanging masses.", "Same loop: in phase. Next loop: antiphase."] },

"ph-wave.4": { mins: 12,
goal: "calculate intensity, and use the inverse square law for point sources.",
know: ["Power = energy ÷ time.", "Area of a circle and surface area of a sphere.", "Converting cm² and mm² to m²."],
parts: [
{ h: "Power spread over an area", b: [
P("Hold your hand near a lamp, then step back. The lamp's power hasn't changed, but less of it lands on each cm² of your hand. **Intensity** is the power arriving on each square metre, held at right angles to the wave."),
K("Intensity", ["\\(I = \\dfrac{P}{A}\\), unit W m⁻².", "\\(1\\text{ cm}^2 = 10^{-4}\\text{ m}^2\\); \\(1\\text{ mm}^2 = 10^{-6}\\text{ m}^2\\)."]),
X("Foundation", "Sunlight of intensity 950 W m⁻² falls at right angles on a 24 cm² solar cell. Find the power it receives.", ["\\(A = 24 \\times 10^{-4} = 2.4 \\times 10^{-3}\\) m².", "\\(P = IA = 950 \\times 2.4 \\times 10^{-3} = 2.3\\) W."], "2.3 W"),
W("\\(24\\text{ cm}^2 = 0.24\\text{ m}^2\\)", "\\(24\\text{ cm}^2 = 24 \\times 10^{-4}\\text{ m}^2 = 0.0024\\text{ m}^2\\)", "There are \\(100 \\times 100 = 10\\,000\\) cm² in a square metre."),
N("A 5.0 mW laser beam covers 2.0 mm². What is its intensity, in W m⁻²?", 2500, "2500 W m⁻²", "\\(\\dfrac{5.0 \\times 10^{-3}}{2.0 \\times 10^{-6}}\\)."),
] },
{ h: "Point sources: the inverse square law", b: [
P("A small source sends power out equally in all directions. At distance \\(r\\) it has spread over a sphere of area \\(4\\pi r^2\\). Go twice as far away and the sphere's area is four times as big, so each m² gets a **quarter**."),
K("Point source", ["\\(I = \\dfrac{P}{4\\pi r^2}\\)", "\\(I \\propto \\dfrac{1}{r^2}\\), so \\(I_1r_1^2 = I_2r_2^2\\)."]),
X("Exam", "The intensity 2.0 m from a point source is 0.90 W m⁻². Find (a) the intensity at 6.0 m (b) the power of the source.", ["(a) Three times as far, so nine times less: \\(\\dfrac{0.90}{9} = 0.10\\) W m⁻².", "(b) \\(P = 4\\pi r^2I = 4\\pi \\times 2.0^2 \\times 0.90 = 45\\) W."], "0.10 W m⁻²; 45 W"),
W("Using \\(\\pi r^2\\) or \\(\\frac{4}{3}\\pi r^3\\).", "Use the **surface area** of a sphere: \\(4\\pi r^2\\).", "The power passes through the sphere's skin. It isn't collected on a flat disc or spread through the volume."),
C("You move from 1 m to 4 m from a small lamp. The intensity becomes", ["\\(\\frac{1}{4}\\) as big", "\\(\\frac{1}{8}\\) as big", "\\(\\frac{1}{16}\\) as big", "4 times as big"], 2, "\\(4^2 = 16\\)."),
] },
{ h: "Intensity and amplitude", b: [
P("The energy carried by a wave depends on the **square** of its amplitude: \\(I \\propto A^2\\). Double the amplitude and you get four times the intensity."),
X("A*", "A siren acts as a point source of 15 W of sound. (a) Find the intensity 20 m away. (b) The quietest sound a person can hear has an intensity of \\(1.0 \\times 10^{-12}\\) W m⁻². How far away could it be heard in theory, and why is this unrealistic? (c) Compare the amplitude of the sound at 40 m with that at 20 m.", ["(a) \\(I = \\dfrac{15}{4\\pi \\times 20^2} = 3.0 \\times 10^{-3}\\) W m⁻².", "(b) \\(r = \\sqrt{\\dfrac{15}{4\\pi \\times 1.0 \\times 10^{-12}}} = 1.1 \\times 10^6\\) m: over 1000 km. In reality air absorbs sound, the ground and buildings block it, and background noise hides it.", "(c) Twice as far: \\(\\frac{1}{4}\\) of the intensity. Since \\(I \\propto A^2\\), the amplitude is \\(\\sqrt{\\frac{1}{4}} = \\frac{1}{2}\\)."], "\\(3.0 \\times 10^{-3}\\) W m⁻²; \\(1.1 \\times 10^6\\) m; half"),
N("The amplitude of a wave is multiplied by 3. By what factor does its intensity increase?", 9, "9", "\\(3^2\\)."),
] } ],
sum: ["\\(I = \\frac{P}{A}\\), W m⁻², area at right angles to the wave.", "1 cm² = 10⁻⁴ m²; 1 mm² = 10⁻⁶ m².", "Point source: \\(I = \\frac{P}{4\\pi r^2}\\). Double the distance, quarter the intensity.", "\\(I \\propto A^2\\).", "The law assumes no absorption and equal spreading."] },

"ph-wave.5": { mins: 20,
goal: "use refractive index, Snell's law and the critical angle, and explain total internal reflection.",
know: ["\\(v = f\\lambda\\).", "Sine and inverse sine on a calculator (in degrees)."],
parts: [
{ h: "Why light bends", b: [
P("Picture a shopping trolley rolling at an angle from smooth tarmac onto grass. The wheel that reaches the grass first slows down while the other keeps going, so the trolley swings round. Light does the same: one side of the wavefront slows down first, so its direction changes."),
K("Refractive index", ["\\(n = \\dfrac{c}{v}\\): how many times slower light is in the material than in a vacuum. Always 1 or more.", "Snell's law: \\(n_1\\sin\\theta_1 = n_2\\sin\\theta_2\\), with angles measured **from the normal**.", "Into a higher \\(n\\): slower, bends **towards** the normal. Into a lower \\(n\\): faster, bends away."]),
V(280, 190, "Ray of light refracting from air into glass, bending towards the normal", FIG1, "Angles are measured from the normal (dashed), not from the surface."),
X("Foundation", "Light in air meets glass (\\(n = 1.52\\)) at 40.0° to the normal. Find the angle of refraction and the speed of light in the glass.", ["\\(1.00 \\times \\sin 40.0° = 1.52\\sin\\theta_2\\), so \\(\\sin\\theta_2 = 0.4229\\) and \\(\\theta_2 = 25.0°\\).", "\\(v = \\dfrac{3.00 \\times 10^8}{1.52} = 1.97 \\times 10^8\\) m s⁻¹."], "25.0°; \\(1.97 \\times 10^8\\) m s⁻¹"),
W("The light makes an angle of 30° with the **surface**, so \\(\\theta_1 = 30°\\).", "\\(\\theta_1 = 90° - 30° = 60°\\)", "Draw the normal first, every time."),
C("Light passes from air into water. What happens to its frequency and wavelength?", ["Both decrease", "The frequency stays the same, the wavelength decreases", "The frequency decreases, the wavelength stays the same", "Both stay the same"], 1, "The waves can't pile up at the surface, so the same number leave each second as arrive. \\(v\\) falls, so \\(\\lambda = \\frac{v}{f}\\) falls."),
] },
{ h: "Trapped light", b: [
P("Going **out** of glass into air, light bends **away** from the normal. Increase the angle inside and the ray outside leans further and further, until it skims along the surface at 90°. The angle inside is then the **critical angle**. Go beyond it and no light can get out at all: it's all reflected."),
K("Critical angle and TIR", ["\\(\\sin C = \\dfrac{1}{n}\\) for a boundary with air; in general \\(\\sin C = \\dfrac{n_2}{n_1}\\) (smaller ÷ larger).", "Total internal reflection needs **both**: light travelling from **higher to lower** \\(n\\), **and** an angle of incidence **greater than** \\(C\\)."]),
X("Exam", "An optical fibre has a core with \\(n = 1.50\\) and cladding with \\(n = 1.45\\). Find the critical angle at the boundary, and explain what happens to a ray that hits it at 80° to the normal.", ["\\(\\sin C = \\dfrac{1.45}{1.50} = 0.9667\\), so \\(C = 75.2°\\).", "80° is greater than 75.2°, and the light is going from higher to lower \\(n\\), so it's totally internally reflected and stays in the core."], "75.2°; total internal reflection"),
W("Total internal reflection can happen when light goes from air into glass at a large angle.", "Never. It needs to go from higher to lower refractive index.", "Going into glass, the ray bends towards the normal, so it can always get in."),
N("The critical angle for a plastic–air boundary is 42.0°. What is the refractive index of the plastic?", 1.49448, "1.49", "\\(n = \\dfrac{1}{\\sin 42.0°}\\).", 0.004),
] },
{ h: "Measuring n, and prisms", b: [
P("Shine a narrow ray into a rectangular block, mark where it goes in and out, and join the marks. Measure \\(i\\) and \\(r\\) for five or more angles. From Snell's law, \\(\\sin i = n\\sin r\\), so a graph of \\(\\sin i\\) against \\(\\sin r\\) has **gradient** \\(n\\)."),
C("In the refractive index experiment, why use large angles of incidence?", ["A protractor's ±1° is a smaller percentage of a larger angle", "The light is brighter", "To get total internal reflection", "\\(n\\) is bigger at large angles"], 0, "Combine it with a graph of several readings for the best value."),
X("A*", "A ray enters one face of an equilateral glass prism (\\(n = 1.60\\)) at right angles to the face. (a) Show that it meets the next face at 60° to the normal. (b) Explain what happens there. (c) The prism is put in water (\\(n = 1.33\\)). What happens now?", ["(a) At right angles to the first face, it goes straight in. It meets the second face, which is tilted by 60° to the first. So the angle between the ray and the second normal equals the angle between the faces: 60°.", "(b) \\(\\sin C = \\dfrac{1}{1.60}\\), so \\(C = 38.7°\\). \\(60° > 38.7°\\) and it's going from higher to lower \\(n\\): total internal reflection.", "(c) \\(\\sin C = \\dfrac{1.33}{1.60}\\), so \\(C = 56.2°\\). \\(60°\\) is still greater, so it's still totally internally reflected, but only just."], "TIR in both cases (38.7°, 56.2°)"),
] } ],
sum: ["\\(n = \\frac{c}{v}\\), never less than 1.", "\\(n_1\\sin\\theta_1 = n_2\\sin\\theta_2\\), with angles from the **normal**.", "Frequency never changes at a boundary; speed and wavelength do.", "\\(\\sin C = \\frac{n_2}{n_1}\\), smaller over larger.", "TIR: higher to lower \\(n\\), **and** angle greater than \\(C\\)."] },

"ph-wave.6": { mins: 12,
goal: "explain what polarisation is, what it proves, and what happens when filters are rotated.",
know: ["Transverse and longitudinal waves.", "Intensity."],
parts: [
{ h: "A wave in one plane", b: [
P("Pass a rope through a fence with vertical gaps and shake it. Vertical shakes get through. Sideways shakes are stopped. What comes out the other side oscillates in only **one plane**: it's **plane polarised**."),
K("Definitions", ["**Unpolarised**: oscillations in **many planes**, all perpendicular to the direction of energy transfer.", "**Plane polarised**: oscillations in **one plane only**, which includes the direction of energy transfer."]),
W("\"Polarised light travels in one direction.\"", "\"Its **oscillations** are in **one plane**.\"", "All the beams travel in one direction. It's the oscillations that are restricted."),
P("Try the fence with a slinky spring: push–pull waves pass through whichever way the gaps run. A longitudinal wave has no sideways oscillations to block. So **only transverse waves can be polarised**."),
C("What does the polarisation of light prove?", ["Light is made of particles", "Light is a longitudinal wave", "Light needs a medium", "Light is a transverse wave"], 3, "Longitudinal waves can't be polarised."),
] },
{ h: "Two filters", b: [
P("The first filter polarises the light (and halves the intensity of unpolarised light). Turn the second filter and watch the light that gets through. Parallel: bright. At 90° (\"crossed\"): dark. Another 90°: bright again."),
G("Transmitted intensity against angle between two polarising filters", "Intensity through the second filter as it turns. Maximum at 0° and 180°, zero at 90° and 270°.", { x: [0, 430], y: [0, 1.25], h: 200, xl: "angle / °", yl: "intensity", c: [[x => Math.cos(x * PI / 180) ** 2, "c1", 0, 360]], tx: [[90, "90"], [180, "180"], [270, "270"], [360, "360"]] }),
X("Exam", "Describe and explain what is seen when light from a lamp passes through two polarising filters and the second is rotated through 360°. (4 marks)", ["The first filter transmits only oscillations in one plane, so the light becomes plane polarised.", "When the filters' planes are parallel, the intensity is a maximum.", "As the second turns, the intensity falls to zero at 90°, when its plane is perpendicular to the oscillations.", "It rises to a maximum at 180°, zero at 270° and a maximum at 360°: two maxima and two minima in a full turn (after the start)."], "Maximum every 180°, zero in between"),
N("Filters are parallel. Through how many degrees must one be turned to go from maximum to the **next** maximum?", 180, "180°", "Maximum to minimum is 90°, and back to maximum is another 90°."),
] },
{ h: "Where it's used", b: [
P("Light reflected from a lake or a wet road is **partly polarised, horizontally**. Sunglasses with a vertical polarising filter block that glare but let through half of the other light. Radio aerials and microwave transmitters send polarised waves too, so the receiver must line up with them."),
X("Foundation", "A microwave transmitter and receiver face each other, and the signal is strong. The receiver is turned by 90° about the line joining them, and the signal falls to zero. Explain why.", ["The transmitter emits plane polarised microwaves.", "After a 90° turn, the receiver detects only oscillations in the perpendicular plane, and there are none."], "The waves are plane polarised"),
X("A*", "Unpolarised light of intensity 80 W m⁻² meets a polarising filter, then a second one at 90° to it. (a) State the intensity after each. (b) A third filter is put **between** them at 45°. Some light now emerges. Explain how this is possible.", ["(a) After the first: 40 W m⁻². After the second: 0.", "(b) Light from the first filter has a component in the 45° plane, so the middle filter transmits some, and what comes out is polarised **at 45°**.", "This has a component in the plane of the last filter, so some gets through. A filter doesn't just block light: it changes the plane of polarisation of what it transmits."], "40, then 0; the middle filter re-polarises the light"),
C("Why can't sound waves be polarised?", ["They travel too slowly", "Their oscillations are parallel to the direction of energy transfer", "Their wavelength is too long", "They need a medium"], 1, "There's no plane of sideways oscillation to select."),
] } ],
sum: ["Plane polarised: oscillations in one plane only.", "Only transverse waves can be polarised, so light is transverse.", "One filter halves unpolarised light.", "Rotating a second filter: maximum to zero every 90°.", "Glare is partly polarised; sunglasses filter it out."] },

"ph-wave.7": { mins: 25,
goal: "explain diffraction with Huygens' idea, use \\(n\\lambda = d\\sin\\theta\\), and describe core practical 6.",
know: ["Superposition and path difference.", "tan and sin.", "nm and mm to m."],
parts: [
{ h: "Waves spread out", b: [
P("You can hear someone round a corner but you can't see them. Sound has a wavelength of about a metre, similar to a doorway, so it spreads round. Light's wavelength is half a millionth of a metre, so a doorway hardly affects it. Spreading at gaps and edges is **diffraction**."),
K("Diffraction", ["Most spreading when the gap is **about the same size as the wavelength**.", "Wavelength, frequency and speed don't change.", "**Huygens**: every point on a wavefront is a source of new circular wavelets. The next wavefront is the line that touches them all. At a narrow gap only a few wavelets get through, so the wave comes out curved."]),
C("Which change gives **more** diffraction of water waves at a harbour entrance?", ["A wider entrance", "A higher frequency", "A longer wavelength", "A bigger amplitude"], 2, "The wavelength moves closer to the width of the gap."),
] },
{ h: "The diffraction grating", b: [
P("A grating has thousands of parallel slits. Light spreads out from each one. In most directions the waves from the many slits cancel out. Only where neighbouring slits have a path difference of a **whole number of wavelengths** do they all reinforce. That gives a few sharp, bright lines."),
V(330, 190, "Two neighbouring slits with the path difference d sin theta marked", FIG2, "Light from the lower slit travels d sin θ further. If that's a whole number of wavelengths, the waves arrive in phase."),
K("Grating equation", ["\\(n\\lambda = d\\sin\\theta\\), with \\(n = 0, 1, 2, \\ldots\\) the order.", "\\(d\\) is the distance between slits: \\(d = \\dfrac{1}{\\text{lines per metre}}\\)."]),
W("300 lines per mm, so \\(d = 300\\).", "300 lines per mm is \\(3.00 \\times 10^5\\) per metre, so \\(d = \\dfrac{1}{3.00 \\times 10^5} = 3.33 \\times 10^{-6}\\) m.", "\\(d\\) is a **distance**. It should be a few millionths of a metre."),
X("Foundation", "Light of wavelength 589 nm passes through a grating with 300 lines per mm. Find the angle of the second-order maximum.", ["\\(d = 3.333 \\times 10^{-6}\\) m.", "\\(\\sin\\theta = \\dfrac{2 \\times 589 \\times 10^{-9}}{3.333 \\times 10^{-6}} = 0.3534\\).", "\\(\\theta = 20.7°\\)."], "20.7°"),
X("Exam", "For the same grating and light, how many maxima are seen altogether?", ["\\(\\sin\\theta\\) can't be more than 1, so \\(n \\leq \\dfrac{d}{\\lambda} = \\dfrac{3.333 \\times 10^{-6}}{589 \\times 10^{-9}} = 5.66\\).", "Round **down**: the highest order is 5.", "Five on each side plus the central one: 11."], "11"),
C("White light is used instead. What does the first order look like?", ["A white line", "A spectrum, with violet nearest the centre", "A spectrum, with red nearest the centre", "Darkness"], 1, "\\(\\sin\\theta = \\frac{\\lambda}{d}\\): a smaller wavelength gives a smaller angle. The central maximum stays white, because the path difference is zero for every colour."),
] },
{ h: "Core practical 6", b: [
P("Shine a laser through a grating onto a screen several metres away. Measure the distance \\(D\\) from the grating to the screen, and the distance between the two \\(n\\)th-order spots; halve it to get \\(x\\). Then \\(\\tan\\theta = \\dfrac{x}{D}\\), and \\(\\lambda = \\dfrac{d\\sin\\theta}{n}\\)."),
W("\\(\\sin\\theta = \\dfrac{x}{D}\\)", "\\(\\tan\\theta = \\dfrac{x}{D}\\)", "\\(D\\) is next to the angle and \\(x\\) is opposite it. The small-angle shortcut isn't accurate for a grating's large angles."),
T(["Do this", "Because"], ["large \\(D\\)", "\\(x\\) is larger, so its % uncertainty is smaller"], ["measure between the two \\(n\\)th-order spots and halve", "no need to judge the centre; cancels a small tilt"], ["use higher orders", "bigger angle, smaller % uncertainty"], ["never look into the beam; avoid reflections", "a laser can damage your retina"]),
X("A*", "A laser shines through a grating with 500 lines per mm onto a screen 1.50 m away. The two second-order spots are 2.44 m apart. (a) Find the wavelength. (b) The uncertainty in the 2.44 m is ±1 cm. Find the percentage uncertainty in it. (c) Is a third order possible?", ["(a) \\(x = 1.22\\) m. \\(\\tan\\theta = \\dfrac{1.22}{1.50}\\), so \\(\\theta = 39.12°\\).", "\\(d = 2.00 \\times 10^{-6}\\) m. \\(\\lambda = \\dfrac{2.00 \\times 10^{-6}\\sin 39.12°}{2} = 6.31 \\times 10^{-7}\\) m.", "(b) \\(\\dfrac{0.01}{2.44} \\times 100 = 0.41\\%\\).", "(c) \\(\\dfrac{d}{\\lambda} = \\dfrac{2.00}{0.631} = 3.17\\), so yes: order 3 is the highest."], "631 nm; 0.41%; yes"),
N("What is \\(d\\), in µm, for a grating with 250 lines per mm?", 4, "4.0", "\\(\\dfrac{1}{250}\\) mm \\(= 0.0040\\) mm."),
] } ],
sum: ["Diffraction is strongest when gap ≈ wavelength. Speed, \\(f\\) and \\(\\lambda\\) don't change.", "Huygens: every point on a wavefront is a source of wavelets.", "\\(n\\lambda = d\\sin\\theta\\), with \\(d\\) = 1 ÷ (lines per metre).", "Highest order: round \\(\\frac{d}{\\lambda}\\) **down**. Total maxima \\(= 2n + 1\\).", "Practical: \\(\\tan\\theta = \\frac{x}{D}\\), large \\(D\\), laser safety."] },

"ph-wave.8": { mins: 15,
goal: "calculate de Broglie wavelengths, and explain what electron diffraction shows.",
know: ["Momentum \\(p = mv\\) and kinetic energy.", "Diffraction: gap ≈ wavelength.", "\\(W = QV\\)."],
parts: [
{ h: "Particles that make rings", b: [
P("Fire electrons at a thin piece of graphite in a vacuum tube. If they were just tiny balls, you'd see one fuzzy spot on the screen. Instead you see **rings**, just like a diffraction pattern. Diffraction is something only waves do. So electrons can behave as waves."),
K("De Broglie", ["\\(\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}\\)", "\\(h = 6.63 \\times 10^{-34}\\) J s. Electron mass \\(9.11 \\times 10^{-31}\\) kg.", "The link between a **wave** property (\\(\\lambda\\)) and a **particle** property (\\(p\\))."]),
X("Foundation", "Find the de Broglie wavelength of (a) an electron at \\(2.0 \\times 10^7\\) m s⁻¹ (b) a 0.060 kg tennis ball at 50 m s⁻¹.", ["(a) \\(\\dfrac{6.63 \\times 10^{-34}}{9.11 \\times 10^{-31} \\times 2.0 \\times 10^7} = 3.6 \\times 10^{-11}\\) m: a bit smaller than an atom.", "(b) \\(\\dfrac{6.63 \\times 10^{-34}}{3.0} = 2.2 \\times 10^{-34}\\) m: far smaller than anything that exists.", "That's why you never see a tennis ball diffract: no gap is small enough."], "\\(3.6 \\times 10^{-11}\\) m; \\(2.2 \\times 10^{-34}\\) m"),
W("\"The rings show that electrons are waves.\"", "\"The rings show that electrons **behave as waves** (have wave properties).\"", "They still behave as particles too: they have mass and charge, and hit the screen one at a time. Neither model is complete."),
C("Why is graphite used?", ["It conducts electricity", "It's black, so the rings show up", "It glows when electrons hit it", "The spacing of its atoms is similar to the electrons' wavelength"], 3, "About \\(10^{-10}\\) m. The layers of atoms act like a diffraction grating."),
] },
{ h: "From voltage to wavelength", b: [
P("The electrons are accelerated by a potential difference \\(V\\). Each gains kinetic energy \\(eV\\). So \\(\\frac{1}{2}mv^2 = eV\\). Find \\(v\\), then \\(p\\), then \\(\\lambda\\)."),
X("Exam", "Electrons are accelerated from rest through 2500 V. Calculate their de Broglie wavelength.", ["\\(\\frac{1}{2}mv^2 = 1.60 \\times 10^{-19} \\times 2500 = 4.00 \\times 10^{-16}\\) J.", "\\(v = \\sqrt{\\dfrac{2 \\times 4.00 \\times 10^{-16}}{9.11 \\times 10^{-31}}} = 2.96 \\times 10^7\\) m s⁻¹.", "\\(\\lambda = \\dfrac{6.63 \\times 10^{-34}}{9.11 \\times 10^{-31} \\times 2.96 \\times 10^7} = 2.46 \\times 10^{-11}\\) m."], "\\(2.46 \\times 10^{-11}\\) m"),
P("**Shortcut**: \\(p = \\sqrt{2mE_k} = \\sqrt{2meV}\\), so \\(\\lambda = \\dfrac{h}{\\sqrt{2meV}}\\). So \\(\\lambda \\propto \\dfrac{1}{\\sqrt{V}}\\)."),
W("\\(\\lambda = \\dfrac{h}{v}\\), or using \\(1.60 \\times 10^{-19}\\) as the electron's mass.", "\\(\\lambda = \\dfrac{h}{mv}\\) with \\(m = 9.11 \\times 10^{-31}\\) kg.", "\\(1.60 \\times 10^{-19}\\) is its charge, in coulombs. Both are on the data sheet, so check the units."),
N("The accelerating voltage is made 4 times bigger. By what factor is the wavelength multiplied?", 0.5, "0.5", "\\(\\lambda \\propto \\frac{1}{\\sqrt{V}}\\)."),
] },
{ h: "What happens to the rings?", b: [
X("Exam", "Explain what happens to the rings when the accelerating voltage is increased. (3 marks)", ["The electrons gain more kinetic energy, so their speed and momentum are greater.", "\\(\\lambda = \\dfrac{h}{p}\\), so the wavelength is shorter.", "Shorter wavelengths diffract through smaller angles, so the rings have **smaller** diameters (and are brighter)."], "Smaller rings"),
X("A*", "An electron and a proton have the same de Broglie wavelength of \\(1.0 \\times 10^{-10}\\) m. (a) Compare their momenta. (b) Calculate each one's kinetic energy in eV. (Proton mass \\(1.67 \\times 10^{-27}\\) kg.) (c) Why are electrons usually chosen to study crystals?", ["(a) Equal: \\(p = \\dfrac{h}{\\lambda} = 6.63 \\times 10^{-24}\\) kg m s⁻¹.", "(b) \\(E_k = \\dfrac{p^2}{2m}\\). Electron: \\(\\dfrac{(6.63 \\times 10^{-24})^2}{2 \\times 9.11 \\times 10^{-31}} = 2.41 \\times 10^{-17}\\) J \\(= 150\\) eV.", "Proton: \\(\\dfrac{(6.63 \\times 10^{-24})^2}{2 \\times 1.67 \\times 10^{-27}} = 1.32 \\times 10^{-20}\\) J \\(= 0.082\\) eV.", "(c) A suitable wavelength is reached with an easily produced accelerating voltage of a hundred volts or more, while a proton would need to be extremely slow."], "Equal; 150 eV and 0.082 eV"),
C("Which of these is evidence for the **particle** behaviour of electrons?", ["They are deflected by an electric field, as charged particles with mass", "They make a ring pattern with graphite", "They have a wavelength", "They show interference"], 0, "The other three are wave behaviour."),
] } ],
sum: ["Rings = diffraction = wave behaviour.", "\\(\\lambda = \\frac{h}{mv}\\): momentum, not speed.", "\\(eV = \\frac{1}{2}mv^2\\) gives the speed from the voltage; \\(\\lambda = \\frac{h}{\\sqrt{2meV}}\\).", "Higher voltage: shorter wavelength, smaller rings.", "Diffraction needs a gap similar to \\(\\lambda\\); atoms in graphite are right for electrons."] },

"ph-wave.9": { mins: 12,
goal: "calculate distances from echoes, and explain how pulse length and frequency affect a scan.",
know: ["Speed = distance ÷ time.", "\\(v = f\\lambda\\).", "Diffraction."],
parts: [
{ h: "There and back", b: [
P("Shout at a cliff and the echo returns 2 seconds later. Sound did two journeys: there **and** back. So the cliff is only 1 second of sound away. That's all pulse-echo is, whether it's a bat, a ship's sonar or a hospital scan."),
K("Pulse-echo", ["At a boundary between different materials, part of the wave is **reflected** and part is **transmitted**. The bigger the difference between them, the more is reflected.", "Distance \\(d = \\dfrac{vt}{2}\\)"]),
X("Foundation", "A ship's sonar pulse returns after 0.36 s. Sound travels at 1500 m s⁻¹ in sea water. How deep is the sea?", ["Total path: \\(1500 \\times 0.36 = 540\\) m.", "Depth: \\(\\dfrac{540}{2} = 270\\) m."], "270 m"),
W("Depth = speed × time = 540 m.", "Halve it: 270 m.", "Ask whether the time is for one way or for the round trip. An echo is always the round trip."),
N("An ultrasound echo returns after 52 µs. The speed in tissue is 1540 m s⁻¹. How deep is the boundary, in cm?", 4.004, "4.0 cm", "\\(\\dfrac{1540 \\times 52 \\times 10^{-6}}{2} = 0.040\\) m.", 0.01),
] },
{ h: "Why short pulses?", b: [
P("If you're still shouting when the echo comes back, you won't hear it. The pulse must **end** before the first echo arrives. And if two boundaries are close together, a long pulse makes their echoes overlap. So use **short pulses**, with a long enough gap between them for all the echoes to return before the next one."),
X("Exam", "An ultrasound pulse lasts 1.5 µs. Calculate the depth of the nearest boundary it can detect clearly. (Speed 1540 m s⁻¹.)", ["The echo mustn't arrive before the pulse has finished: \\(t \\geq 1.5\\) µs.", "\\(d = \\dfrac{1540 \\times 1.5 \\times 10^{-6}}{2} = 1.2 \\times 10^{-3}\\) m: about 1.2 mm."], "1.2 mm"),
C("Why is a gel put between an ultrasound probe and the skin?", ["To cool the skin", "To slow the ultrasound down", "To remove the air, which would reflect almost all of the ultrasound", "To make the pulse longer"], 2, "Air and skin are so different that nearly everything is reflected. Gel is similar to skin."),
] },
{ h: "Choosing the frequency", b: [
P("Waves diffract round things smaller than about one wavelength, so such details can't be seen. A **higher frequency** has a **shorter wavelength**, so there's less diffraction and finer detail (better **resolution**). But higher frequencies are **absorbed more**, so they don't reach as deep. It's a compromise."),
W("\"High frequency gives a better picture because the waves are stronger.\"", "\"**Higher** frequency means **shorter** wavelength, so **less** diffraction and **better** resolution.\"", "Strength has nothing to do with it. Use comparing words: higher, shorter, less."),
X("A*", "A scanner can use 3.0 MHz or 12 MHz. The speed in tissue is 1540 m s⁻¹. (a) Calculate both wavelengths. (b) Recommend a frequency for (i) an eye (ii) a baby deep in the womb, with reasons. (c) Echoes from the front and back of an organ arrive 48 µs and 76 µs after the pulse. Find its thickness.", ["(a) \\(\\dfrac{1540}{3.0 \\times 10^6} = 0.51\\) mm and \\(\\dfrac{1540}{12 \\times 10^6} = 0.13\\) mm.", "(b) (i) 12 MHz: the eye is small and near the surface, so penetration doesn't matter and fine detail does. (ii) 3.0 MHz: less absorbed, so it reaches deep enough, though with less detail.", "(c) The extra time is 28 µs, there and back across the organ: \\(\\dfrac{1540 \\times 28 \\times 10^{-6}}{2} = 2.2 \\times 10^{-2}\\) m."], "0.51 mm, 0.13 mm; 2.2 cm"),
C("Why is ultrasound preferred to X-rays for scanning a baby?", ["It travels faster", "It has a shorter wavelength", "It passes through bone more easily", "It isn't ionising, so it doesn't damage cells in this way"], 3, "X-rays are ionising and could damage DNA."),
] } ],
sum: ["\\(d = \\frac{vt}{2}\\): there and back.", "Bigger difference at a boundary: more reflection. Gel removes air.", "Pulse short enough to end before the echo returns.", "Higher frequency: shorter wavelength, better resolution, but less depth.", "Thickness: use the time **difference** between two echoes, halved."] },

"ph-wave.10": { mins: 15,
goal: "calculate photon energies in joules and electronvolts, and count photons from a source.",
know: ["\\(v = f\\lambda\\) with \\(v = c\\).", "Power is energy per second.", "Standard form."],
parts: [
{ h: "Light in packets", b: [
P("A tap looks as if it delivers water smoothly, but water is made of molecules. Light looks smooth too, but it arrives in packets of energy called **photons**. You can't have half a photon. A brighter light of the same colour has **more** photons, not bigger ones."),
K("Photon energy", ["\\(E = hf = \\dfrac{hc}{\\lambda}\\)", "\\(h = 6.63 \\times 10^{-34}\\) J s, \\(c = 3.00 \\times 10^8\\) m s⁻¹.", "Higher frequency (shorter wavelength): more energy in each photon."]),
X("Foundation", "Find the energy of a photon of green light of wavelength 530 nm.", ["\\(\\lambda = 530 \\times 10^{-9}\\) m.", "\\(E = \\dfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{530 \\times 10^{-9}} = 3.75 \\times 10^{-19}\\) J."], "\\(3.75 \\times 10^{-19}\\) J"),
T(["Evidence for waves", "Evidence for particles"], ["diffraction and interference", "photoelectric effect"], ["polarisation (transverse)", "line spectra"]),
C("Which photon has the most energy?", ["Ultraviolet", "Red", "Infrared", "Radio"], 0, "It has the highest frequency of the four."),
] },
{ h: "The electronvolt", b: [
P("\\(3.75 \\times 10^{-19}\\) J is an awkward number. An **electronvolt** is the energy an electron gains when it moves through a potential difference of 1 V: \\(W = QV = 1.60 \\times 10^{-19} \\times 1\\). It's a small unit for small energies."),
K("Converting", ["\\(1\\text{ eV} = 1.60 \\times 10^{-19}\\text{ J}\\)", "eV → J: **multiply** by \\(1.60 \\times 10^{-19}\\). J → eV: **divide**.", "Check: a number in eV is always much bigger than the same energy in J."]),
X("Exam", "An X-ray photon has an energy of 62 keV. Find its wavelength.", ["\\(E = 62 \\times 10^3 \\times 1.60 \\times 10^{-19} = 9.92 \\times 10^{-15}\\) J.", "\\(\\lambda = \\dfrac{hc}{E} = \\dfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{9.92 \\times 10^{-15}} = 2.0 \\times 10^{-11}\\) m."], "\\(2.0 \\times 10^{-11}\\) m"),
W("Putting 62 000 into \\(E = \\dfrac{hc}{\\lambda}\\).", "Convert to joules first.", "\\(h\\) is in **J** s, so the energy has to be in J."),
N("Convert \\(3.75 \\times 10^{-19}\\) J to eV, to 3 significant figures.", 2.34375, "2.34 eV", "\\(\\dfrac{3.75 \\times 10^{-19}}{1.60 \\times 10^{-19}}\\).", 0.005),
] },
{ h: "Counting photons", b: [
P("If a lamp gives out 2 J of light every second, and each photon carries \\(4 \\times 10^{-19}\\) J, just divide to see how many photons leave per second."),
K("Photons per second", ["\\(N = \\dfrac{P}{hf}\\) = power ÷ energy of one photon"]),
X("A*", "A red laser (650 nm) and a blue laser (450 nm) each emit 3.0 mW. (a) Find the number of photons per second from each. (b) Find the ratio of these numbers and explain it without a calculator. (c) The eye can detect about 90 photons of green light (507 nm) arriving at once. Find the total energy.", ["(a) Red: \\(E = \\dfrac{hc}{\\lambda} = 3.06 \\times 10^{-19}\\) J, so \\(N = \\dfrac{3.0 \\times 10^{-3}}{3.06 \\times 10^{-19}} = 9.8 \\times 10^{15}\\) s⁻¹.", "Blue: \\(E = 4.42 \\times 10^{-19}\\) J, so \\(N = 6.8 \\times 10^{15}\\) s⁻¹.", "(b) \\(\\dfrac{650}{450} = 1.44\\). At equal power, \\(N \\propto \\lambda\\): each red photon has less energy, so you need more of them.", "(c) \\(90 \\times \\dfrac{hc}{507 \\times 10^{-9}} = 90 \\times 3.92 \\times 10^{-19} = 3.5 \\times 10^{-17}\\) J."], "\\(9.8 \\times 10^{15}\\) and \\(6.8 \\times 10^{15}\\) s⁻¹; 1.44; \\(3.5 \\times 10^{-17}\\) J"),
C("The intensity of a beam is doubled without changing its colour. What changes?", ["The energy of each photon doubles", "The frequency doubles", "The number of photons per second doubles", "The speed of the photons doubles"], 2, "Same colour means same \\(f\\), so the same energy per photon."),
] } ],
sum: ["\\(E = hf = \\frac{hc}{\\lambda}\\): one photon's energy.", "1 eV = 1.60 × 10⁻¹⁹ J. Use joules in every equation with \\(h\\).", "Photons per second = power ÷ photon energy.", "Brighter means more photons; bluer means more energy each.", "Interference and polarisation: waves. Photoelectric effect and line spectra: particles."] },

"ph-wave.11": { mins: 20,
goal: "explain the photoelectric effect with photons, use Einstein's equation, and say why waves can't explain it.",
know: ["\\(E = hf\\) and electronvolts.", "Kinetic energy."],
parts: [
{ h: "One photon, one electron", b: [
P("Shine ultraviolet on a clean zinc plate and electrons fly off. Shine red light on it, however bright, and nothing happens. That's odd: a bright red lamp delivers far more energy. The explanation won Einstein a Nobel prize."),
P("Think of a vending machine that takes only one coin at a time and costs £2. No number of £1 coins will work. Each **photon** is one coin, given to **one electron**. Either it's enough or it isn't. Electrons can't save up."),
K("The words you need", ["**Work function** \\(\\phi\\): the **minimum** energy needed for an electron to escape from the surface of the metal.", "**Threshold frequency** \\(f_0\\): the **minimum** frequency of radiation that releases electrons. \\(hf_0 = \\phi\\).", "**Photoelectron**: an electron released this way."]),
X("Foundation", "Zinc has a work function of 4.3 eV. Find its threshold frequency, and say whether light of wavelength 400 nm releases electrons.", ["\\(\\phi = 4.3 \\times 1.60 \\times 10^{-19} = 6.88 \\times 10^{-19}\\) J.", "\\(f_0 = \\dfrac{6.88 \\times 10^{-19}}{6.63 \\times 10^{-34}} = 1.04 \\times 10^{15}\\) Hz.", "400 nm: \\(f = \\dfrac{3.00 \\times 10^8}{400 \\times 10^{-9}} = 7.5 \\times 10^{14}\\) Hz, which is below \\(f_0\\). No electrons."], "\\(1.04 \\times 10^{15}\\) Hz; no"),
C("Light just below the threshold frequency is made 100 times brighter. What happens?", ["Electrons are released after a while", "A few fast electrons are released", "Electrons are released immediately", "Nothing: no electrons are released"], 3, "There are more photons, but each still has too little energy."),
] },
{ h: "Einstein's equation", b: [
P("The photon's energy pays the \"exit fee\" first, and the electron keeps the change as kinetic energy. Electrons deeper in the metal lose some energy on the way out, so \\(\\phi\\) gives the **maximum** kinetic energy."),
K("Photoelectric equation", ["\\(hf = \\phi + \\frac{1}{2}mv_{max}^2\\)", "photon energy = work function + maximum kinetic energy"]),
X("Exam", "Light of wavelength 250 nm falls on a metal with a work function of 2.3 eV. Calculate the maximum speed of the photoelectrons.", ["\\(hf = \\dfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{250 \\times 10^{-9}} = 7.96 \\times 10^{-19}\\) J.", "\\(\\phi = 2.3 \\times 1.60 \\times 10^{-19} = 3.68 \\times 10^{-19}\\) J.", "\\(\\frac{1}{2}mv^2 = 4.28 \\times 10^{-19}\\) J.", "\\(v = \\sqrt{\\dfrac{2 \\times 4.28 \\times 10^{-19}}{9.11 \\times 10^{-31}}} = 9.7 \\times 10^5\\) m s⁻¹."], "\\(9.7 \\times 10^5\\) m s⁻¹"),
W("\\(hf\\) in joules minus \\(\\phi\\) in eV.", "Put both in joules.", "Mixed units are the commonest lost mark here."),
N("Photons of 5.0 eV hit a metal with a work function of 3.2 eV. What is the maximum kinetic energy of the electrons, in eV?", 1.8, "1.8 eV", "\\(5.0 - 3.2\\)."),
] },
{ h: "The graph, and why waves fail", b: [
G("Maximum kinetic energy against frequency, a straight line starting at the threshold frequency", "Maximum kinetic energy against frequency. The gradient is h. The line meets the frequency axis at f₀, and would meet the energy axis at −φ.", { x: [0, 10], y: [-4.5, 5.5], h: 230, xl: "f", yl: "max KE", l: [[4, 0, 9.5, 5.5, "c1"], [0, -4, 4, 0, "asy"]], p: [[4, 0, "f₀", 2, 18], [0, -4, "−φ", 10, 6]] }),
P("Rearrange: \\(E_{k,max} = hf - \\phi\\). That's \\(y = mx + c\\): gradient \\(h\\) for **every** metal, and a different intercept \\(-\\phi\\) for each."),
T(["What we see", "Wave model predicts", "Photon model"], ["a threshold frequency", "any frequency works if it's bright enough", "one photon needs \\(hf \\geq \\phi\\)"], ["instant emission", "a delay while energy builds up", "one photon gives all its energy at once"], ["brighter light: more electrons, same max KE", "faster electrons", "more photons, same energy each"]),
W("Brighter light gives faster electrons.", "It gives **more electrons per second**, with the same maximum kinetic energy.", "Only a higher **frequency** (or a smaller work function) gives faster ones."),
X("A*", "With light of frequency \\(8.0 \\times 10^{14}\\) Hz, electrons leave a metal with maximum kinetic energy \\(1.6 \\times 10^{-19}\\) J. With \\(1.1 \\times 10^{15}\\) Hz it is \\(3.6 \\times 10^{-19}\\) J. (a) Use these results to find a value for \\(h\\). (b) Find the work function in eV. (c) UV of intensity 2.0 W m⁻² and photon energy \\(7.3 \\times 10^{-19}\\) J falls on 1.5 cm² of the metal, and 1 photon in 1000 releases an electron. Find the current.", ["(a) Gradient: \\(\\dfrac{(3.6 - 1.6) \\times 10^{-19}}{(11 - 8.0) \\times 10^{14}} = 6.7 \\times 10^{-34}\\) J s.", "(b) \\(\\phi = hf - E_k = 6.67 \\times 10^{-34} \\times 8.0 \\times 10^{14} - 1.6 \\times 10^{-19} = 3.73 \\times 10^{-19}\\) J \\(= 2.3\\) eV.", "(c) Power: \\(2.0 \\times 1.5 \\times 10^{-4} = 3.0 \\times 10^{-4}\\) W. Photons per second: \\(\\dfrac{3.0 \\times 10^{-4}}{7.3 \\times 10^{-19}} = 4.11 \\times 10^{14}\\).", "Electrons per second: \\(4.11 \\times 10^{11}\\). Current: \\(4.11 \\times 10^{11} \\times 1.60 \\times 10^{-19} = 6.6 \\times 10^{-8}\\) A."], "\\(6.7 \\times 10^{-34}\\) J s; 2.3 eV; 66 nA"),
C("Two metals are tested, and max KE is plotted against \\(f\\) for each. How do the lines compare?", ["Different gradients, same intercept", "Parallel, with different intercepts", "The same line", "They cross at the origin"], 1, "The gradient is \\(h\\) for both. The work functions differ."),
] } ],
sum: ["One photon gives all its energy to one electron.", "Work function: **minimum** energy to escape. \\(hf_0 = \\phi\\).", "\\(hf = \\phi + \\frac{1}{2}mv_{max}^2\\), all in joules.", "Brighter: more electrons. Higher frequency: more kinetic energy.", "Threshold, instant emission and KE independent of intensity all contradict the wave model."] },

"ph-wave.12": { mins: 15,
goal: "use energy levels to explain line spectra and calculate photon wavelengths.",
know: ["Photons: \\(E = hf = \\frac{hc}{\\lambda}\\).", "Electronvolts."],
parts: [
{ h: "A ladder inside the atom", b: [
P("On a ramp you can stand at any height. On a ladder you can stand only on the rungs. An electron in an atom is on a ladder: it can have only certain **discrete energy levels**. The bottom rung is the **ground state**."),
P("Energies are **negative** because zero means the electron has only just escaped. An electron at −13.6 eV needs to be given 13.6 eV to get free: that's **ionisation**."),
V(330, 200, "Energy level diagram with levels at 0, minus 1.5, minus 3.4 and minus 13.6 electronvolts", FIG3, "Energy levels of hydrogen (not to scale). A small drop gives a low-energy photon; a big drop gives a high-energy one."),
C("An electron moves from −3.4 eV to −1.5 eV. What happened to the atom?", ["It absorbed 1.9 eV", "It emitted 1.9 eV", "It absorbed 4.9 eV", "It was ionised"], 0, "−1.5 is **higher** than −3.4. Going up needs energy: \\(-1.5 - (-3.4) = 1.9\\) eV."),
] },
{ h: "Falling down makes light", b: [
K("Emission", ["An electron is **excited** to a higher level, then falls back to a lower one and emits **one photon**.", "Photon energy = difference between levels: \\(hf = E_1 - E_2\\).", "Only certain differences exist, so only certain frequencies appear: a **line spectrum**."]),
X("Foundation", "Find the wavelength of the photon emitted when an electron in hydrogen falls from −1.5 eV to −3.4 eV.", ["\\(\\Delta E = -1.5 - (-3.4) = 1.9\\) eV \\(= 3.04 \\times 10^{-19}\\) J.", "\\(\\lambda = \\dfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{3.04 \\times 10^{-19}} = 6.5 \\times 10^{-7}\\) m: red light."], "650 nm"),
W("\\(\\Delta E = 1.5 + 3.4 = 4.9\\) eV", "\\(3.4 - 1.5 = 1.9\\) eV", "You want the **gap** between the levels. Think of two floors below ground level."),
X("Exam", "Explain how a line emission spectrum is produced by a hot gas. (4 marks)", ["Electrons in atoms can only have certain discrete energy levels.", "Electrons gain energy (from collisions, for example) and move to higher levels.", "They fall to lower levels, emitting a photon for each fall.", "The photon's energy equals the difference between the levels, and \\(E = hf\\), so only certain frequencies are emitted."], "Four linked points"),
N("An atom has 3 levels. How many different photon energies can be emitted, if all the gaps are different?", 3, "3", "3→2, 3→1 and 2→1."),
] },
{ h: "Dark lines and fingerprints", b: [
P("Send white light through a **cool** gas. Photons with exactly the right energy are absorbed and lift electrons up. When the electrons fall back, the light is sent out in **all directions**, so very little goes the original way. You see dark lines at the same wavelengths as the bright lines of the hot gas."),
W("A photon with a bit more energy than the gap is absorbed, and the extra is left over.", "A photon is absorbed only if its energy **exactly** matches a gap.", "(Unless it has enough to ionise the atom. An **electron** colliding with the atom is different: it can give up part of its energy.)"),
X("A*", "An atom has levels at −10.4 eV (ground), −5.5 eV and −3.7 eV. (a) Can it absorb a 5.5 eV photon in its ground state? (b) Atoms in the ground state are hit by electrons of kinetic energy 7.0 eV. Find the shortest wavelength that can then be emitted. (c) Why does every element have its own spectrum, and how does this help astronomers?", ["(a) The gaps from the ground state are 4.9 eV and 6.7 eV. 5.5 eV matches neither, and it's less than 10.4 eV. So no.", "(b) 7.0 eV is enough to reach −3.7 eV (needs 6.7 eV). The biggest drop is then 6.7 eV \\(= 1.072 \\times 10^{-18}\\) J.", "\\(\\lambda = \\dfrac{1.989 \\times 10^{-25}}{1.072 \\times 10^{-18}} = 1.86 \\times 10^{-7}\\) m.", "(c) Each element has its own set of levels, so its own set of gaps. Matching the dark lines in starlight to known elements shows what the star's outer layers contain."], "(a) no (b) 186 nm"),
C("Which model is needed to explain line spectra?", ["Light as a wave with any energy", "Electrons with any energy", "Discrete energy levels and photons", "The work function"], 2, "The work function belongs to the photoelectric effect in metals. Don't mix them up."),
] } ],
sum: ["Electrons in atoms have discrete energy levels; 0 means escaped.", "Fall: emit one photon with \\(hf = E_1 - E_2\\).", "Find the **gap**, convert eV to J, then \\(\\lambda = \\frac{hc}{\\Delta E}\\).", "Absorption: exactly the right photon energy; dark lines match the emission lines.", "Every element has its own spectrum."] },
});
})();
