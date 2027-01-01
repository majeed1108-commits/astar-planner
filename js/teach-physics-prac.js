/* TEACH: full teaching lessons for Physics Units 3 and 6 (WPH13 and WPH16), practical skills. See js/teach.js for the format.
   AI-written for this app, with every worked answer recomputed independently. Not copied from Pearson papers
   and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, ln, zig, arrowHead } = window.TEACH_KIT;
const tx = (x, y, s, cls = "", at = "start") => window.TEACH_KIT.tx(x, y, s, cls, at);
const HEAD = { c1: "pt1", c2: "pt2", c3: "pt3" };
const arr = (x1, y1, x2, y2, cls = "c2") => ln(x1, y1, x2, y2, cls) + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI).replace('class="pt2"', `class="${HEAD[cls] || "pt"}"`);
const PI = Math.PI;
const FIG1 = `<path d="M40 15 L40 185 L318 185" class="ax"/>${[[80, 150], [130, 126], [180, 100], [230, 73], [280, 50]].map(([x, y]) => ln(x, y - 13, x, y + 13, "ax") + ln(x - 5, y - 13, x + 5, y - 13, "ax") + ln(x - 5, y + 13, x + 5, y + 13, "ax") + `<circle cx="${x}" cy="${y}" r="3.5" class="pt"/>`).join("")}${ln(55, 163.2, 300, 39, "c1")}${ln(62, 171.2, 300, 27.2, "c2")}${tx(190, 128, "best fit", "a1")}${tx(196, 44, "steepest", "a2")}${tx(310, 203, "x", "i")}${tx(24, 22, "y", "i")}`;
window.TEACH = Object.assign(window.TEACH || {}, {
"ph-p1.0": { mins: 15,
goal: "write a plan that says what you change, measure and control, with what, and why.",
know: ["The core practicals you've met so far.", "\\(y = mx + c\\)."],
parts: [
{ h: "One cause at a time", b: [
P("Change the length **and** the mass of a pendulum together, and if the period changes, you won't know which did it. A fair experiment changes **one** thing, measures **one** thing, and holds the rest still."),
K("Three kinds of variable", ["**Independent**: what you choose to change.", "**Dependent**: what you measure as a result.", "**Control**: what you keep the same. Say **how** you keep it the same."]),
X("Foundation", "A student investigates how the resistance of a wire depends on its length. Name each type of variable, and say how each control is kept constant.", ["Independent: length. Dependent: resistance (from \\(V\\) and \\(I\\)).", "Control: diameter and material. Use the same piece of wire throughout.", "Control: temperature. Use a small current, and switch off between readings so that the wire doesn't heat up."], "Length; resistance; diameter, material, temperature"),
W("\"Control variable: temperature.\"", "\"Temperature: use a small current and switch off between readings.\"", "Naming it gets half the credit at most. The **how** is the point."),
C("In an experiment on how spring extension depends on load, the extension is the", ["independent variable", "dependent variable", "control variable", "constant"], 1, "You choose the load. The extension is the result."),
] },
{ h: "Choosing instruments", b: [
T(["Instrument", "Resolution", "Good for"], ["metre rule", "1 mm", "lengths over about 10 cm"], ["vernier calipers", "0.1 mm", "1 mm to 15 cm"], ["micrometer", "0.01 mm", "wire diameter"], ["stopwatch", "0.01 s, but reaction time is about 0.2 s", "times over about 10 s"], ["light gate and timer", "0.001 s or finer", "short times"]),
K("Choose, then justify", ["Name the instrument, its **resolution**, and the **percentage uncertainty** it gives for your value.", "Take at least **5 or 6 different values** over a **wide range**. Repeat each and average."]),
X("Exam", "Explain why a micrometer, not a metre rule, should be used for a wire about 0.40 mm in diameter.", ["Metre rule: 1 mm resolution, which is more than the diameter itself, so it can't measure it at all.", "Micrometer: 0.01 mm. Uncertainty about \\(\\pm 0.005\\) mm, so \\(\\dfrac{0.005}{0.40} \\times 100 = 1.3\\)%.", "It matters all the more because the diameter is **squared** to find the area, which doubles the percentage uncertainty."], "0.01 mm resolution gives about 1%"),
N("A stopwatch reading has an uncertainty of 0.2 s from reaction time. What is the percentage uncertainty in a time of 0.50 s? Give the number only.", 40, "40", "\\(\\frac{0.2}{0.50} \\times 100\\). That's why a short drop needs electronic timing."),
] },
{ h: "A full plan", b: [
K("Six sentences that cover the marks", ["1. What I change, over what range, and how I measure it.", "2. What I measure, and with what (resolution).", "3. What I keep constant, and how.", "4. Repeats and averaging.", "5. What graph I plot, and what its gradient gives.", "6. One **specific** hazard with its precaution."]),
W("\"Wear a lab coat and be careful.\"", "\"The stretched wire may snap and hit an eye, so wear safety goggles.\"", "Hazard → harm → precaution, for **this** experiment."),
X("A*", "Plan an experiment to find \\(g\\) with a simple pendulum. (6 marks)", ["Vary the length \\(l\\) from the pivot to the centre of the bob, from about 0.30 m to 1.20 m in at least 6 steps, measured with a metre rule (1 mm).", "Time 20 oscillations with a stopwatch, starting and stopping as it passes a fiducial marker at the equilibrium position. Divide by 20 for \\(T\\). Repeat and average.", "Keep the swing below 10° so that the equation is valid. Use the same small dense bob.", "\\(T^2 = \\dfrac{4\\pi^2}{g}l\\), so plot \\(T^2\\) against \\(l\\). It should be a straight line through the origin with \\(g = \\dfrac{4\\pi^2}{\\text{gradient}}\\).", "Hazard: the stand could topple onto someone, so clamp it to the bench."], "All six sentences"),
C("Which is the best reason for plotting a graph instead of averaging six calculated values of \\(g\\)?", ["It's quicker", "It needs no units", "It removes all errors", "It shows anomalies and systematic errors, and the line averages the random ones"], 3, "An intercept that isn't zero reveals a systematic error. An average would hide it."),
] } ],
sum: ["Independent: changed. Dependent: measured. Control: kept constant, and say how.", "Name the instrument and its resolution.", "At least 5 or 6 values, wide range, repeats.", "Say which graph, and what the gradient means.", "One specific hazard with a precaution."] },

"ph-p1.1": { mins: 15,
goal: "describe how to take each measurement well, and say what error each technique reduces.",
know: ["Resolution of common instruments.", "Mean."],
parts: [
{ h: "Three words people mix up", b: [
P("Four darts close together, but far from the bullseye: **precise**, not accurate. Four darts scattered evenly round the bullseye: on average **accurate**, but not precise."),
K("Learn the difference", ["**Accurate**: close to the **true value**.", "**Precise**: repeated readings are close to **each other**.", "**Resolution**: the smallest change the instrument can show."]),
C("Readings of \\(g\\) are 9.31, 9.32, 9.31 and 9.32 m s⁻². They are", ["precise but not accurate", "accurate but not precise", "both", "neither"], 0, "They agree closely, but they're all about 5% too low: a systematic error."),
W("\"Repeat to make it more accurate.\"", "\"Repeat and calculate a mean, to reduce the effect of **random** errors, and to spot anomalies.\"", "Repeating can't fix a zero error."),
] },
{ h: "Techniques and their reasons", b: [
T(["Do this", "It reduces", "Used for"], ["eye level with the scale", "parallax error", "rules, liquid levels"], ["check and subtract the zero error", "systematic error", "micrometers, meters"], ["measure at several places and directions", "effect of non-uniform shape", "wires, balls"], ["time many cycles and divide", "percentage uncertainty", "pendulums, springs"], ["fiducial marker", "uncertainty about where to start and stop", "oscillations"], ["set square", "rule not vertical", "extension, height"]),
X("Foundation", "A micrometer reads 0.03 mm when closed. On a wire it reads 0.41, 0.42, 0.40 and 0.41 mm. Find the diameter.", ["Mean reading: \\(\\dfrac{0.41 + 0.42 + 0.40 + 0.41}{4} = 0.41\\) mm.", "Subtract the zero error: \\(0.41 - 0.03 = 0.38\\) mm."], "0.38 mm"),
W("Adding a positive zero error.", "**Subtract** it. It reads 0.03 with nothing there, so every reading is 0.03 too big.", "If it read −0.02 when closed, you'd add 0.02."),
N("A student times 20 oscillations of a spring as 15.8 s. Find the period in s.", 0.79, "0.79 s", "\\(\\frac{15.8}{20}\\)."),
] },
{ h: "Anomalies and waiting", b: [
K("Good habits", ["**Anomaly**: a value well away from the pattern. Check it, repeat it, and leave it out of the mean. Say that you did.", "**Wait** for things to settle: a thermometer, a gas after compression, a ball reaching terminal velocity.", "Record every reading to the instrument's resolution: 0.50 m, not 0.5 m, if the rule reads to a centimetre."]),
X("Exam", "Times for a ball to fall are 0.64, 0.65, 0.63, 0.81 and 0.64 s. Find the best value.", ["0.81 s is far from the others, so it's an anomaly: leave it out.", "Mean: \\(\\dfrac{0.64 + 0.65 + 0.63 + 0.64}{4} = 0.64\\) s."], "0.64 s"),
X("A*", "A student measures the period of a mass on a spring by timing one oscillation from the lowest point, and gets values from 0.6 s to 1.0 s. Suggest two improvements and explain each in terms of uncertainty. (4 marks)", ["Time at least 20 oscillations and divide. The reaction-time uncertainty is shared among 20, so the percentage uncertainty is 20 times smaller.", "Start and stop at the **equilibrium position**, with a fiducial marker. The mass moves fastest there, so it passes the marker in a very short time.", "At the lowest point it's nearly still for a while, so the moment is hard to judge."], "Many oscillations; equilibrium position with a marker"),
C("Why is the diameter of a wire measured in two directions at right angles at each place?", ["To find its length", "To remove the zero error", "The wire may not be perfectly circular", "To stretch it evenly"], 2, "An average of the two is a better value for the area."),
] } ],
sum: ["Accurate: near the true value. Precise: readings close together.", "Subtract the zero error.", "Eye level, set square, fiducial marker: say which error each reduces.", "Time many oscillations from the equilibrium position.", "Leave anomalies out of the mean, and say so."] },

"ph-p1.2": { mins: 20,
goal: "find, combine and use uncertainties.",
know: ["Percentages.", "Mean.", "Formulas with powers."],
parts: [
{ h: "How sure are you?", b: [
P("\"About 20 minutes, give or take 5\" tells you far more than \"20 minutes\". Every measurement needs its give-or-take. That's the **uncertainty**."),
K("Finding it", ["**Single reading**: half the resolution. (If you read both ends of a length, use the full resolution.)", "**Repeated readings**: **half the range**, \\(\\dfrac{\\text{max} - \\text{min}}{2}\\).", "**Percentage uncertainty** \\(= \\dfrac{\\text{uncertainty}}{\\text{value}} \\times 100\\)%."]),
X("Foundation", "Diameters of a wire: 0.38, 0.39, 0.37, 0.38, 0.40 mm. Find the mean, its uncertainty and its percentage uncertainty.", ["Mean \\(= \\dfrac{1.92}{5} = 0.384\\), so 0.38 mm.", "Half the range: \\(\\dfrac{0.40 - 0.37}{2} = 0.015\\) mm.", "\\(\\dfrac{0.015}{0.384} \\times 100 = 3.9\\)%."], "0.38 mm ± 0.015 mm (3.9%)"),
W("Uncertainty = the range, 0.03 mm.", "**Half** the range, 0.015 mm.", "The true value could be above or below the mean."),
N("Repeated times are 4.2, 4.5, 4.3 and 4.6 s. Find the uncertainty in the mean, in s.", 0.2, "0.2 s", "\\(\\frac{4.6 - 4.2}{2}\\)."),
] },
{ h: "Combining", b: [
K("Three rules", ["**Add or subtract** quantities: add the **absolute** uncertainties.", "**Multiply or divide**: add the **percentage** uncertainties.", "**Power** \\(n\\): multiply the percentage by \\(n\\). Squared: double it. Square root: halve it."]),
X("Exam", "A cube of metal has side \\(20.0 \\pm 0.1\\) mm and mass \\(56.2 \\pm 0.1\\) g. Find its density and the percentage and absolute uncertainty.", ["\\(\\rho = \\dfrac{0.0562}{(0.0200)^3} = 7025\\) kg m⁻³.", "Side: \\(\\dfrac{0.1}{20.0} = 0.5\\)%, cubed: 1.5%. Mass: \\(\\dfrac{0.1}{56.2} = 0.18\\)%.", "Total: 1.7%.", "\\(1.7\\% \\times 7025 = 118\\), so \\(\\rho = 7030 \\pm 120\\) kg m⁻³."], "\\(7030 \\pm 120\\) kg m⁻³"),
N("A diameter has a percentage uncertainty of 2.5%. What is the percentage uncertainty in the cross-sectional area? Give the number only.", 5, "5", "\\(A \\propto d^2\\), so double it. The \\(\\frac{\\pi}{4}\\) is exact."),
C("\\(l_1 = 52.0 \\pm 0.1\\) cm and \\(l_2 = 50.0 \\pm 0.1\\) cm. The extension \\(l_1 - l_2\\) has a percentage uncertainty of", ["0.2%", "0.4%", "5%", "10%"], 3, "\\(2.0 \\pm 0.2\\) cm. Small differences between big numbers have big percentage uncertainties."),
] },
{ h: "Does it agree?", b: [
K("Compare two percentages", ["**Percentage difference** \\(= \\dfrac{|\\text{experiment} - \\text{accepted}|}{\\text{accepted}} \\times 100\\)%.", "If it's **less** than the percentage uncertainty, the result agrees with the accepted value.", "If it's more, suspect a systematic error, or a different material."]),
X("A*", "A pendulum has length \\(0.500 \\pm 0.002\\) m. 20 oscillations take \\(28.4 \\pm 0.2\\) s. Find \\(g\\), its percentage uncertainty, and decide whether it agrees with 9.81 m s⁻².", ["\\(T = 1.42\\) s and \\(g = \\dfrac{4\\pi^2 \\times 0.500}{1.42^2} = 9.79\\) m s⁻².", "Length: \\(\\dfrac{0.002}{0.500} = 0.4\\)%. Time: \\(\\dfrac{0.2}{28.4} = 0.70\\)% (dividing by 20 doesn't change the percentage). Squared: 1.4%.", "Total: 1.8%.", "Difference: \\(\\dfrac{9.81 - 9.79}{9.81} = 0.2\\)%, which is less than 1.8%, so they agree."], "\\(9.79\\) m s⁻² ± 1.8%; yes"),
C("In that experiment, what would reduce the uncertainty most?", ["A more precise ruler", "Timing more oscillations", "A heavier bob", "Using \\(g = 9.8\\)"], 1, "The time contributes 1.4% of the 1.8%. Attack the largest contribution first."),
W("\"My result is close to 9.81, so it's accurate.\"", "\"The percentage difference (0.2%) is less than the percentage uncertainty (1.8%), so it agrees.\"", "\"Close\" needs a number."),
] } ],
sum: ["Uncertainty: half the resolution, or half the range of repeats.", "Add or subtract: add absolute. Multiply or divide: add percentages. Powers: multiply.", "Percentage difference less than percentage uncertainty: agrees.", "Reduce the largest percentage first."] },

"ph-p1.3": { mins: 15,
goal: "make tables and graphs that earn every mark, and turn an equation into a straight line.",
know: ["\\(y = mx + c\\).", "Significant figures."],
parts: [
{ h: "Tables and figures", b: [
K("Table rules", ["Heading = **quantity / unit**, such as \\(l\\) / m.", "Raw readings: all to the same number of **decimal places**, matching the instrument.", "Calculated values: the same number of **significant figures** as the data (one more is fine)."]),
C("Which set of metre-rule readings is recorded properly?", ["0.2, 0.35, 0.5 m", "0.2000, 0.3500, 0.5000 m", "0.200, 0.350, 0.500 m", "20, 35.0, 50 cm"], 2, "A metre rule reads to 1 mm, which is 0.001 m."),
X("Foundation", "A time of 1.42 s is used to calculate \\(T^2\\). How should it be recorded? What would the column heading be?", ["\\(1.42^2 = 2.0164\\). The data has 3 significant figures, so 2.02 (or 2.016).", "Heading: \\(T^2\\) / s²."], "2.02; \\(T^2\\) / s²"),
W("\"Show that the answer is about 9.8\" and you write 9.8.", "Write one more figure: 9.79.", "That proves that you calculated it."),
] },
{ h: "Drawing and reading a graph", b: [
K("Graph checklist", ["Axes labelled with quantity and unit.", "Sensible scales (1, 2, 5; never 3), with the points filling **more than half** the grid. The axes needn't start at zero.", "Points plotted to half a small square.", "One thin best-fit line, points balanced either side. Ignore anomalies.", "Gradient: **large triangle**, more than half the line, with points read **from the line**."]),
G("T squared against length with a best-fit line and a large gradient triangle", "T² against l. The dashed triangle uses points on the line, far apart.", { x: [-0.14, 1.25], y: [0, 5], h: 230, xl: "l / m", yl: "T² / s²", l: [[0, 0, 1.15, 4.63, "c1"], [0.2, 0.8, 1, 0.8, "asy"], [1, 0.8, 1, 4.02, "asy"]], p: [[0.3, 1.26, ""], [0.45, 1.75, ""], [0.6, 2.47, ""], [0.75, 2.95, ""], [0.9, 3.67, ""], [1.05, 4.2, ""]], tx: [[0.2, "0.20"], [0.6, "0.60"], [1, "1.00"]], ty: [[2, "2"], [4, "4"]] }),
X("Exam", "The line in the graph passes through (0.20, 0.80) and (1.00, 4.02). Find the gradient with its unit, and \\(g\\).", ["Gradient \\(= \\dfrac{4.02 - 0.80}{1.00 - 0.20} = \\dfrac{3.22}{0.80} = 4.03\\) s² m⁻¹.", "\\(T^2 = \\dfrac{4\\pi^2}{g}l\\), so \\(g = \\dfrac{4\\pi^2}{4.025} = 9.81\\) m s⁻²."], "4.03 s² m⁻¹; 9.81 m s⁻²"),
W("Gradient from two points in the table.", "Two points **on the line**, far apart.", "The line averages all your data. Two single readings don't."),
C("Joining the points dot to dot is wrong because", ["the real relationship is smooth, and the jumps are random errors", "it uses too much ink", "it makes the gradient negative", "graphs must go through the origin"], 0, "The best-fit line is your best estimate of the truth behind the scatter."),
] },
{ h: "Making a line from a curve", b: [
P("The eye can judge a straight line but not a curve. So rearrange the equation into \\(y = mx + c\\), and plot those."),
T(["Equation", "Plot", "Gradient"], ["\\(s = \\frac{1}{2}gt^2\\)", "\\(s\\) against \\(t^2\\)", "\\(\\frac{1}{2}g\\)"], ["\\(T = 2\\pi\\sqrt{\\frac{l}{g}}\\)", "\\(T^2\\) against \\(l\\)", "\\(\\frac{4\\pi^2}{g}\\)"], ["\\(pV = NkT\\)", "\\(p\\) against \\(\\frac{1}{V}\\)", "\\(NkT\\)"], ["\\(V = \\varepsilon - Ir\\)", "\\(V\\) against \\(I\\)", "\\(-r\\)"], ["\\(V = V_0e^{-t/RC}\\)", "\\(\\ln V\\) against \\(t\\)", "\\(-\\frac{1}{RC}\\)"]),
X("A*", "The speed \\(v\\) of a trolley after travelling \\(s\\) from an initial speed \\(u\\) obeys \\(v^2 = u^2 + 2as\\). (a) What should be plotted to find both \\(a\\) and \\(u\\)? (b) The line passes through (0.20, 1.06) and (1.00, 2.50), in SI units. Find \\(a\\) and \\(u\\).", ["(a) Compare with \\(y = mx + c\\): plot \\(v^2\\) against \\(s\\). Gradient \\(= 2a\\) and intercept \\(= u^2\\).", "(b) Gradient \\(= \\dfrac{2.50 - 1.06}{0.80} = 1.80\\), so \\(a = 0.90\\) m s⁻².", "Intercept: \\(1.06 - 1.80 \\times 0.20 = 0.70\\), so \\(u = \\sqrt{0.70} = 0.84\\) m s⁻¹."], "0.90 m s⁻²; 0.84 m s⁻¹"),
N("A graph of \\(s\\) against \\(t^2\\) for a falling ball has a gradient of 4.88 m s⁻². Find \\(g\\), in m s⁻².", 9.76, "9.76 m s⁻²", "Gradient \\(= \\frac{1}{2}g\\)."),
C("\"\\(y\\) is directly proportional to \\(x\\)\" is shown by", ["any straight line", "a curve through the origin", "a horizontal line", "a straight line through the origin"], 3, "A straight line with an intercept is **linear**, not proportional."),
] } ],
sum: ["Headings: quantity / unit. Consistent decimal places.", "Points fill over half the grid; one best-fit line.", "Gradient from a large triangle on the line, with units.", "Compare with \\(y = mx + c\\) to choose axes.", "Proportional means straight **and** through the origin."] },

"ph-p1.4": { mins: 15,
goal: "tell random from systematic errors, suggest specific improvements and justify a conclusion.",
know: ["Percentage uncertainty and difference.", "Straight-line graphs."],
parts: [
{ h: "Scatter or shift?", b: [
P("A wobbly hand makes your darts scatter: **random**. A bent sight sends them all to the left: **systematic**. Throwing more darts helps with the first and does nothing for the second."),
T(["", "Random", "Systematic"], ["effect", "scatter both ways", "all shifted the same way"], ["example", "reaction time, fluctuating meter", "zero error, background count, heat loss"], ["on a graph", "points scattered about the line", "line shifted: unexpected intercept"], ["cure", "repeat and average; plot a graph", "find the cause and correct it"]),
C("A newton meter reads 0.3 N with nothing on it. This causes", ["a random error", "an anomaly", "a systematic error", "no error"], 2, "Every reading is 0.3 N too large."),
W("\"Repeat the readings to remove the zero error.\"", "\"Subtract the zero error from every reading.\"", "Repeats all have the same error."),
] },
{ h: "Improvements that score", b: [
K("Change → because → effect", ["**What** you'd change, in detail.", "**Why**: which error it deals with.", "**Effect**: what happens to the uncertainty."]),
X("Foundation", "Rewrite \"use better equipment to measure the wire\" so that it scores.", ["\"Use a micrometer instead of a ruler to measure the diameter,", "because its resolution is 0.01 mm rather than 1 mm,", "which reduces the percentage uncertainty in the area.\""], "Instrument, reason, effect"),
X("Exam", "A student drops a ball 1.00 m and times it with a stopwatch to find \\(g\\). Suggest two improvements. (4 marks)", ["Release it with an electromagnet and time it electronically with a trapdoor switch. This removes reaction time, which is nearly half of the 0.45 s fall.", "Use several heights and plot \\(h\\) against \\(t^2\\). The gradient averages the random errors, and a constant delay in release would show up in the graph instead of spoiling \\(g\\)."], "Electronic timing; vary the height and plot a graph"),
C("Which improvement is **specific** enough?", ["Use more accurate apparatus", "Insulate the beaker and use a lid, to reduce energy lost to the room", "Be more careful", "Do it again"], 1, "It names the change, the reason and the effect."),
] },
{ h: "Reading the evidence", b: [
P("When you're asked whether results **support** a relationship, don't just say yes. Use the numbers."),
X("A*", "Theory says \\(V \\propto l\\) for a wire carrying a constant current. A student's graph of \\(V\\) against \\(l\\) is a good straight line, but it cuts the \\(V\\) axis at \\(+0.05\\) V. The percentage uncertainty in the gradient is 2%, and the value of resistivity from it differs from the accepted one by 1.5%. Evaluate. (4 marks)", ["The line is straight, so \\(V\\) increases linearly with \\(l\\). But it doesn't pass through the origin, so as measured \\(V\\) isn't directly proportional to \\(l\\).", "The intercept suggests a systematic error: extra resistance at the contacts, or a zero error on the voltmeter or the ruler.", "A constant offset doesn't change the **gradient**, so the resistivity is still reliable.", "1.5% is less than 2%, so the value agrees with the accepted one."], "Linear; systematic offset; gradient unaffected; agrees"),
N("A student's result is 4.9 × 10⁻⁷ and the accepted value is 5.0 × 10⁻⁷. What is the percentage difference? Give the number only.", 2, "2", "\\(\\frac{0.1}{5.0} \\times 100\\)."),
C("A result differs from the accepted value by 8%, and its percentage uncertainty is 3%. The best conclusion is that", ["there's probably a systematic error", "the accepted value is wrong", "the result agrees", "more repeats would fix it"], 0, "Random error alone is unlikely to explain it. Look for something that shifts every reading."),
] } ],
sum: ["Random: scatter; average it. Systematic: shift; find the cause.", "A systematic error often shows as an intercept.", "Improvement: what, why, effect.", "Conclusion: shape of graph, origin or not, percentage difference against uncertainty."] },

"ph-p1.5": { mins: 20,
goal: "recall core practicals 1 to 8: what's measured, which graph, and what trips people up.",
know: ["The Unit 1 and Unit 2 lessons on each practical."],
parts: [
{ h: "Mechanics and materials: CP1 to CP3", b: [
T(["Practical", "Measure", "Result from"], ["**CP1** \\(g\\) by free fall", "height \\(h\\), time \\(t\\) electronically", "\\(h\\) against \\(t^2\\): \\(g = 2 \\times\\) gradient"], ["**CP2** viscosity", "ball diameter, time between marks at terminal velocity", "\\(\\eta = \\frac{2r^2g(\\rho_s - \\rho_f)}{9v}\\)"], ["**CP3** Young modulus", "load, extension, length, diameter", "gradient of stress–strain"]),
K("The sentence that scores", ["CP1: an electromagnet releases the ball, and there may be a small delay, which is a systematic error.", "CP2: put the first mark **well below the surface**, so the ball has reached terminal velocity. Check by timing two equal sections.", "CP3: use a **long thin** wire, for a large measurable extension. Goggles."]),
X("Foundation", "In CP1 the graph of \\(h\\) against \\(t^2\\) has a gradient of 4.88 m s⁻². Find \\(g\\) and its percentage difference from 9.81.", ["\\(h = \\frac{1}{2}gt^2\\), so \\(g = 2 \\times 4.88 = 9.76\\) m s⁻².", "\\(\\dfrac{9.81 - 9.76}{9.81} \\times 100 = 0.5\\)%."], "9.76 m s⁻²; 0.5%"),
N("In CP2 a steel ball of radius 1.50 mm (7800 kg m⁻³) falls through glycerol (1260 kg m⁻³) at a steady 0.032 m s⁻¹. Find the viscosity, in Pa s.", 1.0, "1.0 Pa s", "\\(\\frac{2 \\times (1.50 \\times 10^{-3})^2 \\times 9.81 \\times 6540}{9 \\times 0.032}\\).", 0.01),
C("In CP3, why does a longer wire reduce the percentage uncertainty?", ["It's stronger", "It has a smaller area", "The stress is greater", "It gives a larger extension for the same load"], 3, "The uncertainty in the extension stays the same while the extension grows."),
] },
{ h: "Waves: CP4 to CP6", b: [
T(["Practical", "Measure", "Result from"], ["**CP4** speed of sound", "distance a microphone moves between in-phase positions; \\(f\\)", "\\(v = f\\lambda\\)"], ["**CP5** waves on a string", "\\(f\\) of the fundamental as \\(l\\), \\(T\\) or \\(\\mu\\) changes", "\\(f = \\frac{1}{2l}\\sqrt{\\frac{T}{\\mu}}\\)"], ["**CP6** diffraction grating", "distance to screen \\(D\\), distance to spot \\(x\\)", "\\(\\tan\\theta = \\frac{x}{D}\\), \\(\\lambda = \\frac{d\\sin\\theta}{n}\\)"]),
K("The sentence that scores", ["CP4: move it through **several** wavelengths and divide.", "CP5: change **one** variable at a time. \\(T = mg\\) from the hanging masses.", "CP6: put the screen **far away**, and measure between the spots on **both sides** and halve it. Never look into the laser."]),
X("Exam", "A laser shines through a grating with 300 lines per mm onto a screen 2.00 m away. The two first-order spots are 0.776 m apart. Find the wavelength.", ["\\(d = \\dfrac{10^{-3}}{300} = 3.33 \\times 10^{-6}\\) m. \\(x = \\dfrac{0.776}{2} = 0.388\\) m.", "\\(\\theta = \\tan^{-1}\\left(\\dfrac{0.388}{2.00}\\right) = 10.98°\\).", "\\(\\lambda = 3.33 \\times 10^{-6} \\times \\sin 10.98° = 6.35 \\times 10^{-7}\\) m."], "\\(6.35 \\times 10^{-7}\\) m"),
W("Using \\(\\sin\\theta = \\dfrac{x}{D}\\).", "\\(\\tan\\theta = \\dfrac{x}{D}\\), then find \\(\\sin\\theta\\).", "\\(D\\) is the adjacent side, not the hypotenuse."),
N("In CP4, \\(f = 2.00\\) kHz and the microphone moves 0.860 m through 5 wavelengths. Find the speed of sound, in m s⁻¹.", 344, "344 m s⁻¹", "\\(\\lambda = \\frac{0.860}{5} = 0.172\\) m."),
] },
{ h: "Electricity: CP7 and CP8", b: [
T(["Practical", "Measure", "Result from"], ["**CP7** resistivity", "\\(R\\) for several lengths; diameter", "\\(R\\) against \\(l\\): \\(\\rho\\) = gradient × \\(A\\)"], ["**CP8** e.m.f. and \\(r\\)", "\\(V\\) across the cell and \\(I\\), as the load changes", "\\(V\\) against \\(I\\): intercept \\(\\varepsilon\\), gradient \\(-r\\)"]),
K("The sentence that scores", ["CP7: small current, switched off between readings, because heating raises the resistance. Micrometer at several places.", "CP8: don't leave it connected at a large current, or the cell runs down and \\(\\varepsilon\\) and \\(r\\) change."]),
X("A*", "(a) In CP7, the gradient of \\(R\\) against \\(l\\) is 6.9 Ω m⁻¹ and the diameter is 0.30 mm. Find \\(\\rho\\). (b) In CP8, the line passes through (0.20 A, 1.42 V) and (1.00 A, 1.02 V). Find \\(\\varepsilon\\) and \\(r\\). (c) Contact resistance adds 0.1 Ω to every reading in CP7. How does it affect \\(\\rho\\)?", ["(a) \\(A = \\pi(0.15 \\times 10^{-3})^2 = 7.07 \\times 10^{-8}\\) m². \\(\\rho = 6.9 \\times 7.07 \\times 10^{-8} = 4.9 \\times 10^{-7}\\) Ω m.", "(b) Gradient \\(= \\dfrac{1.02 - 1.42}{0.80} = -0.50\\), so \\(r = 0.50\\) Ω.", "\\(\\varepsilon = 1.42 + 0.20 \\times 0.50 = 1.52\\) V.", "(c) Not at all. It shifts the line up, so the intercept is 0.1 Ω, but the gradient is the same. That's why you plot a graph."], "\\(4.9 \\times 10^{-7}\\) Ω m; 1.52 V, 0.50 Ω; no effect"),
C("In CP8, the voltmeter goes", ["in series with the cell", "across the terminals of the cell", "across the switch only", "across the ammeter"], 1, "It reads the terminal p.d., \\(\\varepsilon - Ir\\)."),
] } ],
sum: ["CP1: \\(h\\) against \\(t^2\\). CP2: marks well below the surface. CP3: long thin wire, goggles.", "CP4: several wavelengths. CP5: one variable at a time. CP6: \\(\\tan\\theta\\) first, then \\(\\sin\\theta\\).", "CP7: gradient × area, keep it cool. CP8: intercept and gradient.", "For each, know the graph and what its gradient gives."] },

"ph-p2.0": { mins: 20,
goal: "recall core practicals 9 to 16: what's measured, which graph, and what trips people up.",
know: ["The Unit 4 and Unit 5 lessons on each practical."],
parts: [
{ h: "Motion and charge: CP9 to CP11", b: [
T(["Practical", "Measure", "Result from"], ["**CP9** force and momentum", "velocities at two light gates, time between them", "compare \\(F\\Delta t\\) with \\(\\Delta(mv)\\)"], ["**CP10** collisions", "video of two ball bearings from above", "momentum in two directions"], ["**CP11** capacitor", "\\(V\\) against \\(t\\) on a data logger", "\\(\\ln V\\) against \\(t\\): gradient \\(-\\frac{1}{RC}\\)"]),
K("The sentence that scores", ["CP9: the falling mass accelerates too, so \\(m\\) is the **total** mass. Tilt the track to compensate for friction.", "CP10: put a **scale** in the plane of the motion, film from directly above, and use the **frame rate** for time.", "CP11: use a large \\(RC\\) if timing by hand."]),
X("Foundation", "In CP9 a 50 g mass pulls a 0.800 kg trolley. Its speed rises from 0.20 to 0.54 m s⁻¹ in 0.60 s. Compare the impulse with the momentum change.", ["\\(F = 0.050 \\times 9.81 = 0.491\\) N. Impulse \\(= 0.491 \\times 0.60 = 0.294\\) N s.", "Total mass 0.850 kg: \\(\\Delta(mv) = 0.850 \\times 0.34 = 0.289\\) kg m s⁻¹.", "They differ by about 2%, perhaps because of friction."], "0.294 and 0.289 N s: agree within 2%"),
N("In CP11 the gradient of \\(\\ln V\\) against \\(t\\) is \\(-0.0213\\) s⁻¹ with \\(R = 100\\) kΩ. Find \\(C\\) in microfarads.", 469, "469", "\\(C = \\frac{1}{0.0213 \\times 10^5} = 4.69 \\times 10^{-4}\\) F.", 3),
W("CP9: using only the trolley's mass.", "Trolley + hanging mass.", "The weight of the hanging mass accelerates both."),
] },
{ h: "Heat and gases: CP12 to CP14", b: [
T(["Practical", "Measure", "Result from"], ["**CP12** thermistor", "output p.d. at many temperatures in a water bath", "smooth calibration curve"], ["**CP13** latent heat", "energy supplied, extra mass melted", "\\(L = \\frac{E}{\\Delta m}\\) with a control"], ["**CP14** Boyle's law", "\\(p\\) and \\(V\\) of trapped air", "\\(p\\) against \\(\\frac{1}{V}\\): straight, through the origin"]),
K("The sentence that scores", ["CP12: stir, and wait for the thermistor to reach the water's temperature.", "CP13: the unheated funnel shows how much ice the **room** melts. Subtract it.", "CP14: wait after each change, because squashing warms the gas and \\(T\\) must be constant."]),
C("In CP14, air leaks out slowly during the experiment. The graph of \\(p\\) against \\(\\frac{1}{V}\\) would", ["still be perfectly straight", "curve, because \\(N\\) isn't constant", "become horizontal at once", "pass above the origin in a straight line"], 1, "Gradient \\(= NkT\\), and \\(N\\) is falling."),
X("Exam", "State why each of these is done: (a) the control funnel in CP13 (b) stirring in CP12 (c) changing the pressure slowly in CP14.", ["(a) To find the mass of ice melted by energy from the surroundings, so it can be subtracted.", "(b) So that the water, thermistor and thermometer are all at the same temperature.", "(c) So that the temperature of the gas hardly changes, since the law needs constant temperature."], "One reason each"),
] },
{ h: "Nuclear and oscillations: CP15 and CP16", b: [
T(["Practical", "Measure", "Result from"], ["**CP15** gamma and lead", "counts for each thickness; background", "\\(\\ln(\\text{corrected rate})\\) against \\(x\\): gradient \\(-\\mu\\)"], ["**CP16** unknown mass", "resonant frequency for known masses", "\\(\\frac{1}{f^2}\\) against \\(m\\): read off the unknown"]),
X("A*", "In CP15 the background is 24 per minute. Readings: 524 per minute with no lead, 224 per minute with 1.50 cm. (a) Find \\(\\mu\\). (b) What would be found without subtracting the background? (c) State two safety precautions with reasons.", ["(a) Corrected: 500 and 200. \\(\\mu = \\dfrac{\\ln(500/200)}{1.50} = \\dfrac{0.916}{1.50} = 0.61\\) cm⁻¹.", "(b) \\(\\dfrac{\\ln(524/224)}{1.50} = 0.57\\) cm⁻¹: too small.", "(c) Hold the source with long tongs, because intensity falls with distance. Return it to its lead-lined box as soon as you've finished, to limit the exposure time."], "0.61 cm⁻¹; 0.57 cm⁻¹; tongs, short time"),
C("CP16: why plot \\(\\frac{1}{f^2}\\) rather than \\(f\\) against \\(m\\)?", ["It has simpler units", "\\(f\\) can't be measured", "It gives a straight line, which is easy to draw and read from", "It makes the mass smaller"], 2, "\\(\\frac{1}{f^2} = \\frac{4\\pi^2}{k}m\\) has the form \\(y = mx\\)."),
W("\"Take the source out and place it on the bench with your hand.\"", "\"Use tongs, keep it at arm's length, and point it away from people.\"", "Radioactive sources never touch fingers."),
] } ],
sum: ["CP9: total mass. CP10: scale, frame rate, two directions. CP11: \\(\\ln V\\) against \\(t\\).", "CP12: stir and wait. CP13: subtract the control. CP14: constant temperature.", "CP15: subtract the background; \\(\\ln\\) rate against \\(x\\). CP16: \\(\\frac{1}{f^2}\\) against \\(m\\).", "Give a reason with every precaution."] },

"ph-p2.1": { mins: 15,
goal: "use ln and log graphs to test exponential and power laws and find their constants.",
know: ["Laws of logs.", "\\(y = mx + c\\)."],
parts: [
{ h: "Two shapes, two straighteners", b: [
P("A curve on graph paper could be almost anything. Take logs, and the right kind of curve snaps into a straight line. **Which** log graph is straight tells you which law you have."),
T(["Law", "Take logs", "Plot"], ["exponential \\(y = y_0e^{-kx}\\)", "\\(\\ln y = \\ln y_0 - kx\\)", "\\(\\ln y\\) against \\(x\\): gradient \\(-k\\)"], ["power \\(y = ax^n\\)", "\\(\\log y = \\log a + n\\log x\\)", "\\(\\log y\\) against \\(\\log x\\): gradient \\(n\\)"]),
C("You suspect that \\(T = al^n\\). What should you plot?", ["\\(T\\) against \\(l\\)", "\\(\\log T\\) against \\(l\\)", "\\(T\\) against \\(\\log l\\)", "\\(\\log T\\) against \\(\\log l\\)"], 3, "For a power law, log **both**."),
W("\"Plot \\(\\ln V\\) against \\(t\\) because it's a straight line.\"", "\"\\(\\ln V = \\ln V_0 - \\dfrac{t}{RC}\\). Comparing with \\(y = mx + c\\): gradient \\(= -\\dfrac{1}{RC}\\), intercept \\(= \\ln V_0\\).\"", "Write the comparison. It's usually two marks."),
] },
{ h: "Exponential example", b: [
X("Foundation", "A graph of \\(\\ln(V/\\text{V})\\) against \\(t\\) for a discharging capacitor is a straight line from (0, 2.20) to (45 s, 0.70). Find the time constant and the starting p.d.", ["Gradient \\(= \\dfrac{0.70 - 2.20}{45} = -0.0333\\) s⁻¹.", "\\(RC = \\dfrac{1}{0.0333} = 30\\) s.", "\\(V_0 = e^{2.20} = 9.0\\) V."], "30 s; 9.0 V"),
K("Details that examiners check", ["Logs have no units, so label the axis \\(\\ln(V/\\text{V})\\): the unit goes **inside**.", "Give log values to as many **decimal places** as the data has significant figures: \\(\\ln 4.27 = 1.452\\).", "If the \\(x\\) axis doesn't start at 0, you can't read the intercept. **Calculate** it from a point on the line."]),
X("Exam", "A graph of \\(\\ln(A/\\text{Bq})\\) against \\(t\\) has axes that start at \\(t = 10\\) h. The line passes through (10, 7.40) and (50, 5.80). Find the half-life and the activity at \\(t = 0\\).", ["Gradient \\(= \\dfrac{5.80 - 7.40}{40} = -0.0400\\) h⁻¹, so \\(\\lambda = 0.0400\\) h⁻¹.", "\\(t_{1/2} = \\dfrac{\\ln 2}{0.0400} = 17.3\\) h.", "Intercept: \\(7.40 + 0.0400 \\times 10 = 7.80\\). \\(A_0 = e^{7.80} = 2440\\) Bq."], "17.3 h; 2440 Bq"),
W("Reading 7.40 as the intercept, because that's where the line meets the axis.", "That axis is at \\(t = 10\\), so the intercept is 7.80.", "Always look at where the axis starts."),
N("The gradient of \\(\\ln(\\text{count rate})\\) against \\(x\\) / cm is \\(-0.50\\). Find the thickness that halves the count rate, in cm.", 1.39, "1.39 cm", "\\(\\frac{\\ln 2}{0.50}\\).", 0.01),
] },
{ h: "Power-law example", b: [
X("A*", "The power of a lamp is thought to obey \\(P = kV^n\\). Two points on the best-fit line of \\(\\log P\\) against \\(\\log V\\) correspond to \\(V = 3.0\\) V, \\(P = 2.40\\) W and \\(V = 12.0\\) V, \\(P = 21.2\\) W. (a) Find \\(n\\). (b) Find \\(k\\). (c) For a fixed resistor, what would \\(n\\) be? Explain the difference.", ["(a) \\(n = \\dfrac{\\log 21.2 - \\log 2.40}{\\log 12.0 - \\log 3.0} = \\dfrac{0.946}{0.602} = 1.57\\).", "(b) \\(k = \\dfrac{2.40}{3.0^{1.57}} = 0.43\\) (SI units).", "(c) \\(P = \\dfrac{V^2}{R}\\), so \\(n = 2\\). The lamp's filament gets hotter at higher \\(V\\), its resistance rises, and the power grows more slowly than \\(V^2\\)."], "1.57; 0.43; 2, because the lamp's resistance rises"),
N("A graph of \\(\\log T\\) against \\(\\log l\\) passes through (−0.60, 0.00) and (0.00, 0.30). Find the power \\(n\\).", 0.5, "0.50", "\\(\\frac{0.30 - 0.00}{0.60}\\). It's the pendulum's square root."),
C("\\(\\log y\\) against \\(\\log x\\) is a straight line with intercept 0.48 (base 10). The constant \\(a\\) is", ["3.0", "0.48", "1.6", "−0.32"], 0, "\\(a = 10^{0.48} = 3.0\\). If you'd used ln, it would be \\(e^{\\text{intercept}}\\)."),
] } ],
sum: ["Exponential: ln \\(y\\) against \\(x\\). Power: log \\(y\\) against log \\(x\\).", "Always show the comparison with \\(y = mx + c\\).", "Undo the log on the intercept: \\(e^c\\) or \\(10^c\\).", "Check whether the axis starts at zero.", "Label axes like ln(V / V)."] },

"ph-p2.2": { mins: 15,
goal: "use error bars and worst-fit lines to find the uncertainty in a gradient and the final result.",
know: ["Best-fit lines.", "Combining percentage uncertainties."],
parts: [
{ h: "Points with whiskers", b: [
P("A dot claims to be exact. An **error bar** is honest: \"the true value is somewhere along here\". Its length each way is the uncertainty in that value."),
K("Drawing", ["Each bar goes from value − uncertainty to value + uncertainty.", "**Best-fit** line: passes through all (or nearly all) of the bars.", "**Worst acceptable** line: the steepest, or the shallowest, that still passes through **all** the bars."]),
V(330, 210, "Graph with error bars, a best-fit line and a steepest acceptable line", FIG1, "Error bars, best-fit line (blue) and the steepest line that still passes through every bar (orange)."),
W("Drawing the worst line through the first and last **points**.", "From the **bottom** of the first bar to the **top** of the last (or the other way), still crossing all the others.", "Use the extremes of the bars."),
C("A point's repeats were 2.31, 2.37, 2.35 and 2.33 s. How long is its error bar in each direction from the mean?", ["0.06 s", "0.01 s", "0.03 s", "0.12 s"], 2, "Half the range."),
] },
{ h: "Uncertainty in the gradient", b: [
K("Formulas", ["One worst line: % uncertainty \\(= \\dfrac{|\\text{best} - \\text{worst}|}{\\text{best}} \\times 100\\)%.", "Both extremes drawn: \\(\\dfrac{\\text{steepest} - \\text{shallowest}}{2 \\times \\text{best}} \\times 100\\)%.", "The intercept works in the same way."]),
X("Foundation", "The best gradient of \\(T^2\\) against \\(l\\) is 4.05 s² m⁻¹ and the steepest acceptable one is 4.21. Find \\(g\\) with its uncertainty. Does it agree with 9.81?", ["% uncertainty \\(= \\dfrac{4.21 - 4.05}{4.05} \\times 100 = 4.0\\)%.", "\\(g = \\dfrac{4\\pi^2}{4.05} = 9.75\\) m s⁻², also uncertain by 4.0%: \\(\\pm 0.39\\).", "The range is 9.36 to 10.14, which includes 9.81. They agree."], "\\(9.75 \\pm 0.39\\) m s⁻²; yes"),
N("The steepest line has gradient 5.3, the shallowest 4.7 and the best 5.0. Find the percentage uncertainty in the gradient. Give the number only.", 6, "6", "\\(\\frac{5.3 - 4.7}{2 \\times 5.0} \\times 100\\)."),
W("Steepest − shallowest, without halving.", "Halve it: the best line sits between them.", "It's the \"half the range\" rule again."),
] },
{ h: "Log graphs, and the final answer", b: [
K("Error bars on ln", ["Uncertainty in \\(\\ln y \\approx \\dfrac{\\Delta y}{y}\\): the **fractional** uncertainty.", "Or find \\(\\ln(y + \\Delta y) - \\ln y\\)."]),
X("Exam", "A p.d. is \\(4.0 \\pm 0.1\\) V. Find \\(\\ln V\\) and its error bar. At a later time \\(V = 1.0 \\pm 0.1\\) V. What happens to the error bar?", ["\\(\\ln 4.0 = 1.39\\), and \\(\\dfrac{0.1}{4.0} = 0.025\\): \\(1.39 \\pm 0.025\\).", "Later: \\(\\ln 1.0 = 0\\) and \\(\\dfrac{0.1}{1.0} = 0.1\\): \\(0.0 \\pm 0.1\\). The bars get longer as \\(V\\) falls."], "\\(1.39 \\pm 0.025\\); \\(0.0 \\pm 0.1\\)"),
X("A*", "For a discharge through \\(R = 47\\) kΩ ± 1%, the best gradient of \\(\\ln V\\) against \\(t\\) is \\(-0.0333\\) s⁻¹ and the worst is \\(-0.0349\\) s⁻¹. (a) Find \\(C\\) and its uncertainty. (b) The capacitor is labelled 680 µF ± 20%. Comment.", ["(a) \\(C = \\dfrac{1}{47\\,000 \\times 0.0333} = 6.39 \\times 10^{-4}\\) F.", "Gradient: \\(\\dfrac{0.0016}{0.0333} = 4.8\\)%. Add \\(R\\)'s 1%: 5.8%. So \\(C = 640 \\pm 40\\) µF.", "(b) Difference from 680: \\(\\dfrac{41}{680} = 6.0\\)%, slightly more than our 5.8%.", "But the label itself allows 544 to 816 µF, and 640 µF is well inside that. So it's consistent with the label."], "\\(640 \\pm 40\\) µF; consistent with the 20% tolerance"),
C("The best line misses the error bars of three points out of seven, in a curved pattern. The best conclusion is that", ["the relationship is probably not linear", "the gradient is zero", "the error bars should be removed", "the line should be steeper"], 0, "If the model were right, the line would pass through nearly all the bars."),
] } ],
sum: ["Error bar: ± the uncertainty of each point.", "Worst line: steepest or shallowest through all the bars.", "% uncertainty in gradient: |best − worst| ÷ best.", "On ln graphs the bar is \\(\\frac{\\Delta y}{y}\\).", "Add the other percentages for the final answer."] },

"ph-p2.3": { mins: 15,
goal: "plan and evaluate A2 experiments with specific instruments, graphs and error sources.",
know: ["Planning in six sentences.", "Log graphs.", "Core practicals 9 to 16."],
parts: [
{ h: "From equation to experiment", b: [
P("An A2 planning question gives you an unfamiliar equation and asks you to test it. Don't panic: the equation tells you what to measure, and \\(y = mx + c\\) tells you what to plot."),
K("Routine", ["1. Circle what varies and what stays constant in the equation.", "2. Name an instrument for each quantity, with its resolution.", "3. Rearrange to \\(y = mx + c\\). Say what the gradient and intercept mean.", "4. Say what would **confirm** it: straight, through the origin or with a stated intercept."]),
X("Foundation", "The period of a mass \\(m\\) oscillating on a platform is \\(T = 2\\pi\\sqrt{\\dfrac{M + m}{k}}\\), where \\(M\\) is the platform's unknown mass. What would you plot to find \\(k\\) and \\(M\\)?", ["Square it: \\(T^2 = \\dfrac{4\\pi^2}{k}m + \\dfrac{4\\pi^2M}{k}\\).", "Plot \\(T^2\\) against \\(m\\). Gradient \\(= \\dfrac{4\\pi^2}{k}\\).", "Intercept \\(= \\dfrac{4\\pi^2M}{k}\\), so \\(M = \\dfrac{\\text{intercept}}{\\text{gradient}}\\)."], "\\(T^2\\) against \\(m\\); \\(M\\) = intercept ÷ gradient"),
N("That graph has a gradient of 2.0 s² kg⁻¹ and an intercept of 0.30 s². Find \\(M\\), in kg.", 0.15, "0.15 kg", "Intercept ÷ gradient."),
] },
{ h: "Errors that belong to this experiment", b: [
T(["Topic", "Main problem", "What to do"], ["radioactivity", "decay is random; background", "count for longer; subtract background"], ["heating", "energy lost to the room", "insulate, lid, start below room temperature"], ["gases", "compression warms the gas", "change slowly and wait"], ["oscillations", "reaction time", "time many; fiducial marker"], ["capacitors", "fast change", "data logger, or larger \\(RC\\)"]),
W("\"Repeat it and take an average\" as the answer to everything.", "Name the **largest** source of uncertainty in this experiment and deal with that.", "Repeats do nothing for heat loss or background."),
X("Exam", "A 48 W heater warms a 1.00 kg aluminium block by 15.0 K in 300 s. (a) Find \\(c\\). (b) The uncertainties are 2% in power and ±0.5 K in the temperature rise. The accepted value is 900 J kg⁻¹ K⁻¹. Evaluate the result. (5 marks)", ["(a) \\(c = \\dfrac{48 \\times 300}{1.00 \\times 15.0} = 960\\) J kg⁻¹ K⁻¹.", "(b) Uncertainty: \\(2 + \\dfrac{0.5}{15.0} \\times 100 = 2 + 3.3 = 5.3\\)%.", "Difference: \\(\\dfrac{60}{900} = 6.7\\)%, more than 5.3%, so a systematic error is likely.", "Energy was lost to the surroundings, so the temperature rise was too small and \\(c\\) came out too **large**. Insulate the block."], "960; 6.7% > 5.3%; heat loss, so insulate"),
C("Counting radioactive decays for 10 minutes instead of 1 minute", ["removes the background", "makes the source safer", "changes the half-life", "reduces the percentage uncertainty due to random decay"], 3, "A bigger count has a smaller percentage variation. Background must still be subtracted."),
] },
{ h: "An unfamiliar one", b: [
X("A*", "The corrected count rate \\(C\\) from a gamma source should obey \\(C = \\dfrac{k}{(d + x)^2}\\), where \\(d\\) is the distance measured from the front of the holder, and \\(x\\) is the unknown depth of the source inside it. (a) What straight-line graph tests this and gives \\(x\\)? (b) The line passes through (0.10 m, 0.060) and (0.40 m, 0.210). Find \\(x\\). (c) Give one safety precaution and one way to reduce uncertainty.", ["(a) Square root and turn over: \\(\\dfrac{1}{\\sqrt{C}} = \\dfrac{d}{\\sqrt{k}} + \\dfrac{x}{\\sqrt{k}}\\). Plot \\(\\dfrac{1}{\\sqrt{C}}\\) against \\(d\\).", "Then \\(x = \\dfrac{\\text{intercept}}{\\text{gradient}}\\).", "(b) Gradient \\(= \\dfrac{0.150}{0.30} = 0.50\\). Intercept \\(= 0.060 - 0.50 \\times 0.10 = 0.010\\). \\(x = 0.020\\) m.", "(c) Handle the source with tongs and return it to its box promptly. Count for longer at large distances, where the rate is low."], "\\(\\frac{1}{\\sqrt{C}}\\) against \\(d\\); 0.020 m"),
C("Plotting \\(C\\) against \\(\\frac{1}{d^2}\\) instead, and ignoring \\(x\\), would give", ["a perfect line through the origin", "a curve, because \\(d\\) isn't the true distance", "a horizontal line", "no points"], 1, "The true distance is \\(d + x\\). The error matters most at small \\(d\\)."),
C("Which safety point fits an experiment with hot water?", ["Wear gloves and keep the beaker away from the edge, to prevent scalds", "Be careful", "Use tongs for the thermometer", "Keep a long distance from the GM tube"], 0, "A hazard, a harm and a precaution for this experiment."),
] } ],
sum: ["Equation → variables → instruments → \\(y = mx + c\\).", "Intercept ÷ gradient often gives the hidden constant.", "Match the improvement to the main source of error.", "Heat loss makes \\(c\\) and \\(L\\) too large.", "Evaluate with percentage difference against percentage uncertainty."] },

"ph-p2.4": { mins: 10,
goal: "say when and why data loggers, video and spreadsheets improve an experiment.",
know: ["Resolution and uncertainty.", "Straight-line graphs."],
parts: [
{ h: "What a data logger really gives you", b: [
P("A capacitor that discharges in 10 ms is over long before you've read the voltmeter. A data logger reads thousands of times a second and never blinks."),
K("Advantages to quote", ["**Many readings in a short time** (high sample rate).", "**No reaction time**: \\(V\\) and \\(t\\) are recorded at the same instant.", "The graph can be plotted as it happens."]),
W("\"A data logger is more accurate.\"", "\"It takes readings at precisely known times with no reaction time, and many per second, so a fast change can be followed.\"", "Accuracy still depends on the sensor and its calibration."),
N("A sensor samples at 500 Hz for 0.40 s. How many readings does it take?", 200, "200", "\\(500 \\times 0.40\\)."),
X("Foundation", "A bat and ball are in contact for about 5 ms. Would a force sensor sampling at 100 Hz be suitable? What about 10 kHz?", ["100 Hz: one reading every 10 ms. It could miss the whole impact.", "10 kHz: one every 0.1 ms, so about 50 readings during contact. That's enough to draw the peak."], "No; yes, about 50 readings"),
] },
{ h: "Video", b: [
K("Measuring from video", ["Time between frames \\(= \\dfrac{1}{\\text{frame rate}}\\).", "Put a **ruler in the plane of the motion**, to give the scale.", "Hold the camera still, **perpendicular** to the motion, to avoid parallax.", "Fast motion needs a high frame rate, or it blurs."]),
X("Exam", "A ball filmed at 240 frames per second moves 0.36 m in 24 frames. Find its speed. Give one source of uncertainty and how to reduce it.", ["Time \\(= \\dfrac{24}{240} = 0.10\\) s.", "\\(v = \\dfrac{0.36}{0.10} = 3.6\\) m s⁻¹.", "The ball is blurred, so its position is uncertain: measure over more frames, or use a higher frame rate."], "3.6 m s⁻¹"),
C("A ruler is placed 1 m **behind** the moving ball. The measured distances will be", ["correct", "too small", "too large", "zero"], 2, "The nearer ball appears to sweep across more of the distant ruler than it really moves."),
] },
{ h: "Spreadsheets, and choosing a method", b: [
P("A spreadsheet can work out \\(t^2\\), \\(\\ln V\\) or \\(\\dfrac{1}{f^2}\\) for a hundred rows at once, plot them and fit a line. It can't decide **what** to plot, or say what the gradient means. That's your job."),
X("A*", "A trolley's speed is measured in two ways. A: a 5.0 cm card (±0.1 cm) blocks a light gate for 0.0250 s (±0.0001 s). B: a stopwatch times it over 2.00 m (±0.01 m) as 1.0 s (±0.1 s). Find the percentage uncertainty in each speed. Which is better? How could the better one be improved?", ["A: \\(\\dfrac{0.1}{5.0} = 2\\)% and \\(\\dfrac{0.0001}{0.0250} = 0.4\\)%. Total 2.4%.", "B: \\(\\dfrac{0.01}{2.00} = 0.5\\)% and \\(\\dfrac{0.1}{1.0} = 10\\)%. Total 10.5%.", "A is better. It also gives the speed at nearly one instant, not an average over 2 m.", "Most of A's uncertainty is the card: use a longer one, or measure it with vernier calipers."], "A 2.4%, B 10.5%; improve the card's measurement"),
C("Light gates remove which uncertainty?", ["Zero error of the ruler", "Friction", "The mass of the trolley", "Human reaction time"], 3, "The beam starts and stops the timer."),
N("A camera takes 50 frames per second. What is the time between frames, in s?", 0.02, "0.02 s", "\\(\\frac{1}{50}\\)."),
] } ],
sum: ["Data logger: many readings, precisely timed, no reaction time.", "Sample rate must suit the speed of the event.", "Video: scale in the plane of motion, camera perpendicular, time = frames ÷ frame rate.", "Spreadsheets calculate; you choose and interpret.", "Compare methods by percentage uncertainty."] },
});
})();
