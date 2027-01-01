/* TEACH: full teaching lessons for Physics Unit 2 (WPH12), electric circuits. See js/teach.js for the format.
   AI-written for this app, with every worked answer recomputed independently. Not copied from Pearson papers
   and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, ln, zig, arrowHead } = window.TEACH_KIT;
const tx = (x, y, s, cls = "", at = "start") => window.TEACH_KIT.tx(x, y, s, cls, at);
const HEAD = { c1: "pt1", c2: "pt2", c3: "pt3" };
const arr = (x1, y1, x2, y2, cls = "c2") => ln(x1, y1, x2, y2, cls) + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI).replace('class="pt2"', `class="${HEAD[cls] || "pt"}"`);
// circuit pieces: a horizontal (w × 14) or vertical (14 × h) resistor box, a cell, and a meter
const resH = (x, y, w = 44) => `<rect x="${x - w / 2}" y="${y - 7}" width="${w}" height="14" class="open"/>`;
const resV = (x, y, h = 44) => `<rect x="${x - 7}" y="${y - h / 2}" width="14" height="${h}" class="open"/>`;
const cellH = (x, y) => `<rect x="${x - 4}" y="${y - 3}" width="8" height="6" style="fill:var(--surface-2)"/>` + ln(x - 4, y - 13, x - 4, y + 13, "ax") + ln(x + 4, y - 7, x + 4, y + 7, "ax");
const meter = (x, y, s) => `<circle cx="${x}" cy="${y}" r="12" class="open"/>` + tx(x, y + 5, s, "", "middle");
const FIG1 = `${ln(40, 30, 260, 30, "ax")}${ln(40, 30, 40, 120, "ax")}${ln(260, 30, 260, 120, "ax")}${ln(40, 120, 150, 120, "ax")}${ln(150, 120, 150, 90, "ax")}${ln(150, 120, 150, 150, "ax")}${ln(150, 90, 250, 90, "ax")}${ln(150, 150, 250, 150, "ax")}${ln(250, 90, 250, 150, "ax")}${ln(250, 120, 260, 120, "ax")}${cellH(150, 30)}${resH(95, 120)}${resH(200, 90)}${resH(200, 150)}${tx(150, 60, "9.0 V", "", "middle")}${tx(95, 105, "6.0 Ω", "", "middle")}${tx(200, 78, "12 Ω", "", "middle")}${tx(200, 174, "4.0 Ω", "", "middle")}`;
const FIG2 = `${ln(90, 20, 90, 180, "ax")}${ln(40, 20, 90, 20, "ax")}${ln(40, 180, 90, 180, "ax")}${ln(90, 100, 180, 100, "ax")}${ln(90, 180, 180, 180, "ax")}${resV(90, 60)}${resV(90, 140)}${arr(170, 140, 170, 104, "c2")}${arr(170, 140, 170, 176, "c2")}${arr(40, 100, 40, 24, "c1")}${arr(40, 100, 40, 176, "c1")}${tx(106, 64, "R₁", "")}${tx(106, 144, "R₂", "")}${tx(180, 145, "V out", "a2")}${tx(32, 105, "V in", "a1", "end")}`;
const FIG3 = `<rect x="60" y="14" width="180" height="44" class="asy"/>${ln(30, 36, 270, 36, "ax")}${ln(30, 36, 30, 130, "ax")}${ln(270, 36, 270, 130, "ax")}${ln(30, 130, 270, 130, "ax")}${ln(50, 36, 50, 84, "ax")}${ln(250, 36, 250, 84, "ax")}${ln(50, 84, 250, 84, "ax")}${cellH(110, 36)}${resH(190, 36, 40)}${resH(150, 130)}${meter(150, 84, "V")}${tx(126, 29, "ε", "i")}${tx(190, 27, "r", "i", "middle")}${tx(150, 156, "R", "i", "middle")}`;
window.TEACH = Object.assign(window.TEACH || {}, {
"ph-elec.0": { mins: 15,
goal: "say exactly what current and potential difference are, and calculate charge, energy and numbers of electrons.",
know: ["Energy is measured in joules.", "Converting minutes, mA and µC."],
parts: [
{ h: "Current: how much charge per second", b: [
P("Think of a busy road. \"Traffic flow\" is the number of cars passing a point each second. Electric **current** is the same idea: the amount of **charge** passing a point each second. Charge is measured in coulombs, C."),
K("Current", ["\\(I = \\dfrac{\\Delta Q}{\\Delta t}\\): 1 ampere is 1 coulomb per second.", "In metals the moving charges are **free (delocalised) electrons**; in solutions they're **ions**.", "**Conventional current** goes from + to −. Electrons actually move the other way, from − to +."]),
X("Foundation", "A phone charges at 1.8 A for 45 minutes. Find the charge that flows and the number of electrons.", ["\\(t = 45 \\times 60 = 2700\\) s.", "\\(Q = It = 1.8 \\times 2700 = 4860\\) C.", "Number: \\(\\dfrac{4860}{1.60 \\times 10^{-19}} = 3.0 \\times 10^{22}\\)."], "4900 C; \\(3.0 \\times 10^{22}\\)"),
W("\\(Q = 1.8 \\times 45 = 81\\) C", "Change minutes to seconds first.", "An ampere is a coulomb per **second**."),
C("Does current get used up as it goes round a circuit?", ["Yes, in the lamps", "Yes, in the battery", "Only in parallel circuits", "No: charge isn't used up, only energy is transferred"], 3, "The same number of electrons leave a lamp each second as enter it."),
] },
{ h: "Potential difference: how much energy per coulomb", b: [
P("Think of delivery vans. The current is how many vans pass each second. The potential difference (p.d.) is how much each van **delivers** between two points. A 12 V lamp receives 12 joules from every coulomb that passes through."),
K("Potential difference", ["\\(V = \\dfrac{W}{Q}\\): the **energy transferred per unit charge** between two points.", "1 volt is 1 joule per coulomb. So \\(W = QV\\)."]),
W("\"6 V is the force that pushes electrons\", or \"6 V means the work done\".", "\"6 joules of energy are transferred by **each coulomb** passing between the two points.\"", "If you're asked what a number of volts means, use the number, joules and coulomb."),
X("Exam", "A 9.0 V battery drives 0.25 A through a lamp for 2.0 minutes. Find (a) the charge that flows (b) the energy transferred (c) the energy transferred by each electron.", ["(a) \\(Q = 0.25 \\times 120 = 30\\) C.", "(b) \\(W = QV = 30 \\times 9.0 = 270\\) J.", "(c) \\(W = eV = 1.60 \\times 10^{-19} \\times 9.0 = 1.4 \\times 10^{-18}\\) J."], "30 C; 270 J; \\(1.4 \\times 10^{-18}\\) J"),
N("40 C of charge transfers 480 J in a heater. What is the p.d. across it, in V?", 12, "12 V", "\\(\\dfrac{480}{40}\\)."),
] },
{ h: "Graphs, and lumps of charge", b: [
P("Since \\(Q = It\\), the **area under a current–time graph** is the charge. And charge comes in lumps: every charge is a whole number of \\(e = 1.60 \\times 10^{-19}\\) C. We say it's **quantised**."),
X("A*", "The current from a cell falls uniformly from 0.80 A to 0.20 A in 5.0 minutes. The p.d. stays at 1.5 V. (a) Find the charge that flows. (b) Find the energy transferred and the average power. (c) Could a small oil drop have a charge of \\(4.0 \\times 10^{-19}\\) C?", ["(a) Area of a trapezium: \\(\\frac{1}{2}(0.80 + 0.20) \\times 300 = 150\\) C.", "(b) \\(W = 150 \\times 1.5 = 225\\) J, about 230 J. Average power: \\(\\dfrac{225}{300} = 0.75\\) W.", "(c) \\(\\dfrac{4.0}{1.60} = 2.5\\) electrons. Not a whole number, so no."], "150 C; 230 J; 0.75 W; no"),
N("What current, in A, flows when \\(2.5 \\times 10^{19}\\) electrons pass a point in 8.0 s?", 0.5, "0.50 A", "\\(Q = 2.5 \\times 10^{19} \\times 1.60 \\times 10^{-19} = 4.0\\) C."),
] } ],
sum: ["\\(I = \\frac{\\Delta Q}{\\Delta t}\\): coulombs per second.", "\\(V = \\frac{W}{Q}\\): joules per coulomb.", "Electrons move opposite to conventional current.", "Current isn't used up; energy is transferred.", "Area under \\(I\\)–\\(t\\) is charge. Charge comes in multiples of \\(e\\)."] },

"ph-elec.1": { mins: 20,
goal: "use \\(R = \\frac{V}{I}\\), and recognise and explain the I–V graphs of a resistor, lamp, diode and thermistor.",
know: ["Current and p.d.", "Reading points from a graph."],
parts: [
{ h: "Resistance", b: [
P("Put the same p.d. across two components. The one that lets less current through has more **resistance**. Resistance tells you how many volts you need for each amp."),
K("Resistance and Ohm's law", ["**Definition**: \\(R = \\dfrac{V}{I}\\), in ohms. This works for **everything**.", "**Ohm's law**: for a metal conductor at **constant temperature**, current is **directly proportional** to p.d. This is true only for some components."]),
W("Ohm's law is \\(V = IR\\).", "Ohm's law says \\(I \\propto V\\) **at constant temperature**.", "\\(V = IR\\) just defines \\(R\\), and it's true even for a lamp, which doesn't obey Ohm's law."),
X("Foundation", "A resistor carries 24 mA with 6.0 V across it. Find its resistance, and the current at 9.0 V if it's ohmic.", ["\\(R = \\dfrac{6.0}{24 \\times 10^{-3}} = 250\\) Ω.", "\\(I = \\dfrac{9.0}{250} = 0.036\\) A \\(= 36\\) mA."], "250 Ω; 36 mA"),
] },
{ h: "Four shapes and their stories", b: [
G("Current against p.d. for an ohmic resistor and a filament lamp", "Resistor (blue): a straight line through the origin. Filament lamp (orange): the curve flattens as the filament heats up.", { x: [-6, 6], y: [-3.4, 3.6], h: 220, xl: "V", yl: "I", c: [[x => 0.5 * x, "c1", -5.6, 5.6], [x => 2.4 * Math.tanh(x / 2.4), "c2", -5.6, 5.6]] }),
T(["Component", "I–V graph", "Why"], ["resistor at constant temperature", "straight, through the origin", "constant resistance"], ["filament lamp", "gets less steep", "more current, hotter; ions vibrate more; more collisions; \\(R\\) rises"], ["NTC thermistor", "gets steeper", "hotter; more charge carriers released; \\(R\\) falls"], ["diode", "almost zero until about 0.6 V, then steep; zero in reverse", "conducts one way only"]),
X("Exam", "Explain the shape of the I–V graph of a filament lamp. (4 marks)", ["As the p.d. increases, the current increases, and the filament gets hotter.", "The metal ions vibrate with greater amplitude, so the electrons collide with them more often.", "So the resistance increases.", "So equal increases in p.d. give smaller and smaller increases in current, and the graph gets less steep."], "Four linked points"),
C("Which graph shows a component with **zero** current for all negative p.d.s?", ["Filament lamp", "Diode", "Resistor", "Thermistor"], 1, "The others behave the same way in both directions."),
] },
{ h: "Reading resistance from a curve", b: [
W("Resistance at a point = 1 ÷ gradient of the I–V curve there.", "\\(R = \\dfrac{V}{I}\\) using the **coordinates** of the point.", "The definition isn't about gradients. They agree only for a straight line through the origin."),
X("Foundation", "A lamp's graph passes through (2.0 V, 0.80 A) and (12 V, 2.0 A). Find its resistance at each point.", ["\\(\\dfrac{2.0}{0.80} = 2.5\\) Ω.", "\\(\\dfrac{12}{2.0} = 6.0\\) Ω. It's hotter, so the resistance is higher."], "2.5 Ω; 6.0 Ω"),
P("**Plotting a characteristic.** Ammeter in series, voltmeter across the component, and a **potential divider** to supply it, so the p.d. can start from **zero**. (A variable resistor in series can't bring it down to zero.) Swap the connections to get negative values."),
X("A*", "A lamp (2.0 V, 0.80 A; 12 V, 2.0 A, as above) and a 6.0 Ω resistor are in series. The current is 2.0 A. (a) Find the supply p.d. (b) The supply is reduced until the current is 0.80 A. Find the new supply p.d. (c) Explain why the supply p.d. and current haven't fallen in proportion.", ["(a) Lamp 12 V; resistor \\(2.0 \\times 6.0 = 12\\) V. Total 24 V.", "(b) Lamp 2.0 V; resistor \\(0.80 \\times 6.0 = 4.8\\) V. Total 6.8 V.", "(c) \\(\\dfrac{24}{2.0} = 12\\) Ω but \\(\\dfrac{6.8}{0.80} = 8.5\\) Ω. The cooler lamp has less resistance, so the total isn't constant."], "24 V; 6.8 V"),
N("A diode carries 15 mA with 0.75 V across it. What is its resistance then, in Ω?", 50, "50", "\\(\\dfrac{0.75}{0.015}\\)."),
] } ],
sum: ["\\(R = \\frac{V}{I}\\) always. Ohm's law: \\(I \\propto V\\) at constant temperature.", "On a curve, use the coordinates, not the gradient.", "Lamp: hotter, ions vibrate more, more collisions, \\(R\\) up.", "Thermistor: hotter, more charge carriers, \\(R\\) down.", "Use a potential divider to start from 0 V."] },

"ph-elec.2": { mins: 20,
goal: "use the current and p.d. rules, and work out combined resistances in mixed circuits.",
know: ["\\(V = IR\\).", "Adding fractions."],
parts: [
{ h: "Two rules from two conservation laws", b: [
P("**Charge** can't vanish, so at any junction, what flows in flows out. **Energy** can't vanish, so each coulomb hands over, going round a loop, exactly what the battery gave it."),
K("Circuit rules", ["At a junction: total current in = total current out (**charge** is conserved).", "Round a closed loop: sum of e.m.f.s = sum of p.d.s (**energy** is conserved).", "Series: same current everywhere; p.d.s add.", "Parallel: same p.d. across each branch; currents add."]),
X("Foundation", "A 12 V battery is connected to a 4.0 Ω and an 8.0 Ω resistor in series. Find the current and the p.d. across each.", ["Total 12 Ω, so \\(I = \\dfrac{12}{12} = 1.0\\) A.", "\\(1.0 \\times 4.0 = 4.0\\) V and \\(1.0 \\times 8.0 = 8.0\\) V.", "Check: \\(4.0 + 8.0 = 12\\) V."], "1.0 A; 4.0 V; 8.0 V"),
C("At a junction, 3.0 A flows in along one wire. 1.2 A flows out along a second. What flows in the third?", ["4.2 A out", "1.8 A in", "1.8 A out", "3.0 A out"], 2, "In = out: \\(3.0 = 1.2 + 1.8\\)."),
] },
{ h: "Combining resistors", b: [
P("Adding a resistor in **series** makes the path longer: more resistance. Adding one in **parallel** opens another lane on the road: **less** resistance. So two in parallel always have less resistance than the smaller one alone."),
K("Combinations", ["Series: \\(R = R_1 + R_2 + \\ldots\\)", "Parallel: \\(\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\ldots\\)", "Shortcut for \\(n\\) equal resistors in parallel: \\(\\dfrac{R}{n}\\)."]),
W("\\(\\dfrac{1}{R} = \\dfrac{1}{6} + \\dfrac{1}{3} = 0.5\\), so \\(R = 0.5\\) Ω.", "\\(R = \\dfrac{1}{0.5} = 2.0\\) Ω", "Turn it over at the end. Then check that it's smaller than the smallest (3 Ω)."),
N("A 20 Ω and a 30 Ω resistor are in parallel. What is their combined resistance, in Ω?", 12, "12", "\\(\\dfrac{1}{20} + \\dfrac{1}{30} = \\dfrac{5}{60}\\)."),
] },
{ h: "Mixed circuits: shrink, then expand", b: [
V(300, 180, "Six ohm resistor in series with a 12 ohm and 4 ohm in parallel, across a 9 volt battery", FIG1, "6.0 Ω in series with a parallel pair (12 Ω and 4.0 Ω), across 9.0 V."),
K("Method", ["1. Replace each parallel group with one resistor.", "2. Add up the series total. Find the **total current**.", "3. Work back: p.d.s first, then the branch currents."]),
X("Exam", "For this circuit find (a) the total resistance (b) the battery current (c) the current in the 4.0 Ω resistor.", ["(a) Pair: \\(\\dfrac{1}{12} + \\dfrac{1}{4.0} = \\dfrac{4}{12}\\), so 3.0 Ω. Total: \\(6.0 + 3.0 = 9.0\\) Ω.", "(b) \\(I = \\dfrac{9.0}{9.0} = 1.0\\) A.", "(c) P.d. across the pair: \\(1.0 \\times 3.0 = 3.0\\) V. Current in the 4.0 Ω: \\(\\dfrac{3.0}{4.0} = 0.75\\) A. (The other 0.25 A goes through the 12 Ω.)"], "9.0 Ω; 1.0 A; 0.75 A"),
W("Current in the 4.0 Ω \\(= \\dfrac{9.0}{4.0}\\)", "Use the p.d. **across it**, 3.0 V.", "The other 6.0 V is across the 6.0 Ω resistor."),
X("A*", "In the same circuit the 4.0 Ω resistor breaks (infinite resistance). (a) Find the new battery current. (b) Find the new p.d. across the 12 Ω resistor. (c) Explain in words why the p.d. across the 12 Ω increases.", ["(a) Total \\(6.0 + 12 = 18\\) Ω. \\(I = \\dfrac{9.0}{18} = 0.50\\) A.", "(b) \\(0.50 \\times 12 = 6.0\\) V (it was 3.0 V).", "(c) With one branch gone, that section has a greater resistance. So it's a bigger fraction of the total and takes a bigger share of the 9.0 V. (Equally: the current falls, so less p.d. is used across the 6.0 Ω.)"], "0.50 A; 6.0 V"),
C("Another lamp is added in parallel with one that's already lit, across an ideal battery. What happens to the first lamp?", ["It stays just as bright", "It gets dimmer", "It gets brighter", "It goes out"], 0, "The p.d. across it hasn't changed, so neither has its current. The battery supplies more current in total."),
] } ],
sum: ["Junction rule: charge is conserved. Loop rule: energy is conserved.", "Series: same \\(I\\). Parallel: same \\(V\\).", "Parallel: \\(\\frac{1}{R}\\)s add; turn over at the end; less than the smallest.", "Mixed: shrink to one resistor, find \\(I\\), work back.", "Always use the p.d. across **that** component."] },

"ph-elec.3": { mins: 15,
goal: "choose the right power formula, calculate energy, and explain why electricity is transmitted at high voltage.",
know: ["\\(V = \\frac{W}{Q}\\), \\(I = \\frac{Q}{t}\\) and \\(R = \\frac{V}{I}\\)."],
parts: [
{ h: "Where P = VI comes from", b: [
P("Volts are joules per coulomb. Amps are coulombs per second. Multiply: joules per second. That's power. So \\(P = VI\\). Put in \\(V = IR\\) and you get two more versions."),
K("Power and energy", ["\\(P = VI = I^2R = \\dfrac{V^2}{R}\\)", "\\(W = Pt = VIt\\), with \\(t\\) in seconds for joules.", "1 kWh \\(= 1000 \\times 3600 = 3.6 \\times 10^6\\) J: an **energy**, not a power."]),
X("Foundation", "A 230 V kettle has a power of 2.2 kW. Find its current, its resistance, and the energy it transfers in 3.0 minutes.", ["\\(I = \\dfrac{P}{V} = \\dfrac{2200}{230} = 9.57\\) A, about 9.6 A.", "\\(R = \\dfrac{V^2}{P} = \\dfrac{230^2}{2200} = 24\\) Ω.", "\\(W = 2200 \\times 180 = 4.0 \\times 10^5\\) J."], "9.6 A; 24 Ω; 400 kJ"),
N("A 12 Ω resistor carries 0.50 A. What power does it dissipate, in W?", 3, "3.0 W", "\\(I^2R = 0.25 \\times 12\\)."),
] },
{ h: "Which version?", b: [
P("**In series**, components share the same current, so compare with \\(P = I^2R\\): the **bigger** resistance gets more power. **In parallel**, they share the same p.d., so compare with \\(P = \\dfrac{V^2}{R}\\): the **smaller** resistance gets more power."),
W("\"\\(P = I^2R\\) says power increases with \\(R\\), but \\(P = \\frac{V^2}{R}\\) says it decreases, so one must be wrong.\"", "Both are right. One assumes \\(I\\) is fixed, the other that \\(V\\) is fixed.", "Ask which quantity stays the same when \\(R\\) changes."),
X("Exam", "A 3.0 Ω and a 6.0 Ω resistor are connected to a 9.0 V supply. Find the power in each when they're (a) in series (b) in parallel.", ["(a) \\(I = \\dfrac{9.0}{9.0} = 1.0\\) A. \\(I^2R\\): 3.0 W and 6.0 W.", "(b) 9.0 V across each. \\(\\dfrac{V^2}{R}\\): \\(\\dfrac{81}{3.0} = 27\\) W and \\(\\dfrac{81}{6.0} = 13.5\\) W."], "3.0 W, 6.0 W; 27 W, 13.5 W"),
C("The p.d. across a fixed resistor is doubled. Its power", ["stays the same", "doubles", "halves", "is four times as big"], 3, "\\(P = \\frac{V^2}{R}\\). The current doubles as well."),
] },
{ h: "Why pylons carry high voltages", b: [
P("A power station must deliver a certain power, \\(P = VI\\). Use a high voltage and the current is small. The cables waste \\(I^2R\\), so a small current means **much** less waste: ten times the voltage gives a hundredth of the loss."),
X("A*", "A town needs 20 MW through cables with a total resistance of 4.0 Ω. (a) Find the power lost in the cables if it's sent at 25 kV. (b) Find it for 400 kV. (c) Explain why \\(\\dfrac{V^2}{R}\\) with \\(V = 25\\) kV gives a wrong answer for the loss.", ["(a) \\(I = \\dfrac{20 \\times 10^6}{25 \\times 10^3} = 800\\) A. Loss \\(= 800^2 \\times 4.0 = 2.56 \\times 10^6\\) W: 13% of the power.", "(b) \\(I = 50\\) A. Loss \\(= 50^2 \\times 4.0 = 1.0 \\times 10^4\\) W: 0.05%.", "(c) 25 kV is the p.d. across the supply, not the p.d. **along the cables**. Along the cables it's only \\(IR = 3200\\) V, and \\(\\dfrac{3200^2}{4.0} = 2.56 \\times 10^6\\) W agrees."], "2.6 MW; 10 kW"),
N("A 60 W lamp is on for 5.0 hours. How much energy does it transfer, in kWh?", 0.3, "0.30 kWh", "\\(0.060\\text{ kW} \\times 5.0\\text{ h}\\)."),
] } ],
sum: ["\\(P = VI = I^2R = \\frac{V^2}{R}\\).", "Series: same \\(I\\), use \\(I^2R\\). Parallel: same \\(V\\), use \\(\\frac{V^2}{R}\\).", "\\(W = Pt\\), in seconds. 1 kWh = 3.6 MJ.", "High-voltage transmission: small current, tiny \\(I^2R\\) loss.", "Use the p.d. across the component itself."] },

"ph-elec.4": { mins: 20,
goal: "use \\(R = \\frac{\\rho l}{A}\\), tell resistivity from resistance, and describe core practical 7.",
know: ["Resistance.", "Area of a circle.", "\\(y = mx + c\\)."],
parts: [
{ h: "Long and thin is hard", b: [
P("Drinking a milkshake through a long thin straw is hard work; a short fat one is easy. Electrons face the same problem. Twice the length, twice the resistance. Twice the **area**, half the resistance. What's left over depends on the material: its **resistivity**, \\(\\rho\\)."),
K("Resistivity", ["\\(R = \\dfrac{\\rho l}{A}\\), so \\(\\rho = \\dfrac{RA}{l}\\), unit **Ω m**.", "Resistance belongs to an **object**. Resistivity belongs to a **material** (at a given temperature)."]),
T(["Material", "Resistivity / Ω m"], ["copper", "\\(1.7 \\times 10^{-8}\\)"], ["constantan (an alloy)", "\\(4.9 \\times 10^{-7}\\)"], ["silicon (semiconductor)", "hundreds"], ["glass (insulator)", "\\(10^{10}\\) or more"]),
X("Foundation", "Find the resistance of 15 m of copper wire of diameter 0.80 mm.", ["\\(A = \\dfrac{\\pi(0.80 \\times 10^{-3})^2}{4} = 5.03 \\times 10^{-7}\\) m².", "\\(R = \\dfrac{1.7 \\times 10^{-8} \\times 15}{5.03 \\times 10^{-7}} = 0.51\\) Ω."], "0.51 Ω"),
W("The unit of resistivity is Ω m⁻¹, \"ohms per metre\".", "It's Ω **m** (ohm metre).", "\\(\\rho = \\dfrac{RA}{l}\\): \\(\\dfrac{\\Omega \\times \\text{m}^2}{\\text{m}} = \\Omega\\text{ m}\\)."),
] },
{ h: "Comparing wires", b: [
P("Work with ratios. If the diameter doubles, the area is **four** times as big, so the resistance is a quarter."),
C("A wire is cut in half and the two halves are laid side by side as one thicker conductor. Its resistance was \\(R\\). What is it now?", ["\\(R\\)", "\\(\\dfrac{R}{4}\\)", "\\(\\dfrac{R}{2}\\)", "\\(2R\\)"], 1, "Half the length and twice the area: \\(\\frac{1}{2} \\times \\frac{1}{2}\\)."),
N("Wire B has 3 times the length and 2 times the diameter of wire A (same material). If A is 8.0 Ω, what is B, in Ω?", 6, "6.0", "\\(8.0 \\times \\dfrac{3}{4}\\)."),
X("Exam", "A heating element must have a resistance of 26 Ω. It's made from ribbon of resistivity \\(1.1 \\times 10^{-6}\\) Ω m, 1.5 mm wide and 0.10 mm thick. Find the length needed.", ["\\(A = 1.5 \\times 10^{-3} \\times 0.10 \\times 10^{-3} = 1.5 \\times 10^{-7}\\) m².", "\\(l = \\dfrac{RA}{\\rho} = \\dfrac{26 \\times 1.5 \\times 10^{-7}}{1.1 \\times 10^{-6}} = 3.5\\) m."], "3.5 m"),
] },
{ h: "Core practical 7", b: [
K("Method in brief", ["Measure the diameter with a **micrometer** in several places and directions; average.", "Stretch the wire along a metre ruler. Connect different lengths with a crocodile clip; measure \\(V\\) and \\(I\\) for each and find \\(R\\).", "Plot \\(R\\) against \\(l\\): gradient \\(= \\dfrac{\\rho}{A}\\), so \\(\\rho = \\text{gradient} \\times A\\).", "Keep the **current small** and switch off between readings, so the wire doesn't warm up."]),
W("The line doesn't go through the origin, so the experiment has failed.", "The intercept is the **contact resistance**. The gradient isn't affected.", "Every reading is too big by the same amount, which moves the line up but doesn't tilt it. That's the advantage of a graph."),
X("A*", "A wire of diameter \\(0.38 \\pm 0.01\\) mm gives a graph of \\(R\\) against \\(l\\) that passes through (0.20 m, 0.95 Ω) and (0.90 m, 3.96 Ω). (a) Find the resistivity. (b) Find the contact resistance. (c) Find the percentage uncertainty in \\(A\\).", ["(a) Gradient: \\(\\dfrac{3.96 - 0.95}{0.90 - 0.20} = \\dfrac{3.01}{0.70} = 4.30\\) Ω m⁻¹. \\(A = \\dfrac{\\pi(0.38 \\times 10^{-3})^2}{4} = 1.134 \\times 10^{-7}\\) m².", "\\(\\rho = 4.30 \\times 1.134 \\times 10^{-7} = 4.9 \\times 10^{-7}\\) Ω m.", "(b) Intercept: \\(0.95 - 4.30 \\times 0.20 = 0.09\\) Ω.", "(c) \\(2 \\times \\dfrac{0.01}{0.38} \\times 100 = 5.3\\%\\)."], "\\(4.9 \\times 10^{-7}\\) Ω m; 0.09 Ω; 5.3%"),
C("A large current is left on for the whole experiment with a metal wire. What's the effect?", ["The wire gets hotter and its resistance increases", "The wire gets longer, so its resistance falls", "The resistivity stays constant", "The ammeter reads zero"], 0, "Resistivity depends on temperature, so temperature must be controlled."),
] } ],
sum: ["\\(R = \\frac{\\rho l}{A}\\); \\(\\rho\\) is in Ω m.", "Resistivity belongs to the material, resistance to the object.", "Double the diameter: a quarter of the resistance.", "\\(R\\) against \\(l\\): gradient \\(\\frac{\\rho}{A}\\); the intercept is contact resistance.", "Micrometer in several places; small current; % uncertainty in \\(d\\) doubles in \\(A\\)."] },

"ph-elec.5": { mins: 15,
goal: "use \\(I = nqvA\\) and explain the differences between metals, semiconductors and insulators.",
know: ["Current is charge per second.", "Volume = area × length."],
parts: [
{ h: "Counting what goes past", b: [
P("Electrons in a metal dash about randomly at high speed, in all directions. Connect a battery and a slow overall **drift** is added, like a swarm of bees in a light breeze. In one second, all the carriers within a length \\(v\\) of a point drift past it. They fill a volume \\(vA\\), so there are \\(nvA\\) of them, each carrying charge \\(q\\)."),
K("The transport equation", ["\\(I = nqvA\\)", "\\(n\\): number of charge carriers **per unit volume** (m⁻³). \\(v\\): **drift velocity**. \\(A\\): cross-sectional area. \\(q = e\\) for electrons."]),
X("Foundation", "A copper wire of cross-sectional area 1.0 mm² carries 5.0 A. \\(n = 8.5 \\times 10^{28}\\) m⁻³. Find the drift velocity.", ["\\(v = \\dfrac{I}{nqA} = \\dfrac{5.0}{8.5 \\times 10^{28} \\times 1.60 \\times 10^{-19} \\times 1.0 \\times 10^{-6}}\\)", "\\(= 3.7 \\times 10^{-4}\\) m s⁻¹: about a third of a millimetre per second."], "\\(3.7 \\times 10^{-4}\\) m s⁻¹"),
W("If electrons drift at 0.4 mm s⁻¹, a lamp should take an hour to light.", "It lights at once, because **all** the electrons in the circuit start to drift almost at the same moment.", "It's like a bicycle chain: push one link and the far side moves too."),
C("In \\(I = nqvA\\), what does \\(n\\) stand for?", ["The number of electrons in the wire", "The number of electrons passing each second", "The number of charge carriers per cubic metre", "The number of atoms"], 2, "\"Per unit volume\" is the part that earns the mark."),
] },
{ h: "Thin sections", b: [
P("Water speeds up in the narrow part of a river. Current does the same. In series the current is the same everywhere, so where \\(A\\) is smaller, \\(v\\) must be larger."),
X("Exam", "A wire narrows so that its diameter halves. The drift velocity in the wide part is 0.20 mm s⁻¹. Find it in the narrow part.", ["The current is the same, and \\(n\\) and \\(q\\) are the same (one material). So \\(vA\\) is constant.", "Half the diameter: a quarter of the area.", "\\(v\\) is 4 times bigger: 0.80 mm s⁻¹."], "0.80 mm s⁻¹"),
N("Two wires of the same metal and thickness carry 2.0 A and 6.0 A. By what factor is the drift velocity greater in the second?", 3, "3", "\\(v \\propto I\\) when \\(n\\), \\(q\\) and \\(A\\) are fixed."),
] },
{ h: "Why materials differ so much", b: [
T(["Material", "\\(n\\) / m⁻³", "Result"], ["metal", "about \\(10^{28}\\) to \\(10^{29}\\)", "large current from tiny drift; low resistivity"], ["semiconductor", "about \\(10^{16}\\) to \\(10^{25}\\)", "far fewer carriers; higher resistivity"], ["insulator", "almost zero", "practically no current"]),
X("Exam", "Use \\(I = nqvA\\) to explain why the resistance of a semiconductor is greater than that of a metal sample of the same size. (3 marks)", ["The semiconductor has far fewer charge carriers per unit volume: smaller \\(n\\).", "\\(A\\) and \\(q\\) are the same. So for the same p.d. (similar drift velocity), the current is much smaller.", "\\(R = \\dfrac{V}{I}\\), so the resistance is greater."], "Smaller \\(n\\), so smaller \\(I\\), so larger \\(R\\)"),
X("A*", "A silicon strip 2.0 mm wide and 0.50 mm thick has \\(n = 6.0 \\times 10^{21}\\) m⁻³. It's in series with a copper wire of area 1.0 mm² (\\(n = 8.5 \\times 10^{28}\\) m⁻³). The current is 12 mA. (a) Find the drift velocity in each. (b) The silicon is warmed and \\(n\\) doubles, while the current is kept at 12 mA. What happens to its drift velocity?", ["(a) Both have \\(A = 1.0 \\times 10^{-6}\\) m². Silicon: \\(nqA = 6.0 \\times 10^{21} \\times 1.60 \\times 10^{-19} \\times 1.0 \\times 10^{-6} = 9.6 \\times 10^{-4}\\) C m⁻¹, so \\(v = \\dfrac{0.012}{9.6 \\times 10^{-4}} = 12.5\\) m s⁻¹.", "Copper: \\(nqA = 1.36 \\times 10^4\\) C m⁻¹, so \\(v = 8.8 \\times 10^{-7}\\) m s⁻¹. Far fewer carriers must move far faster to carry the same current.", "(b) \\(v = \\dfrac{I}{nqA}\\): doubling \\(n\\) halves \\(v\\), to 6.3 m s⁻¹."], "12.5 m s⁻¹; \\(8.8 \\times 10^{-7}\\) m s⁻¹; halves"),
C("Shining light on a semiconductor lowers its resistance because", ["the light pushes the electrons along", "the atoms vibrate less", "the area increases", "\\(n\\) increases, as more charge carriers are released"], 3, "That's how an LDR works."),
] } ],
sum: ["\\(I = nqvA\\), with \\(n\\) per **unit volume**.", "Drift is slow (fractions of a mm per second in metals), but it starts everywhere at once.", "Series: same \\(I\\), so a thinner section has a faster drift.", "Metals have huge \\(n\\); semiconductors far less; insulators almost none.", "Heat or light raises \\(n\\) in a semiconductor."] },

"ph-elec.6": { mins: 20,
goal: "calculate potential divider outputs and explain sensor circuits step by step.",
know: ["Series circuits: same current, p.d.s add.", "Parallel resistances."],
parts: [
{ h: "Sharing out the volts", b: [
P("Two people sharing a £12 bill in the ratio of what they ate: the one who ate twice as much pays twice as much. In series, resistors share the supply p.d. the same way: in the ratio of their **resistances**, because the same current goes through both."),
K("Potential divider", ["\\(V_{out} = \\dfrac{R_2}{R_1 + R_2} \\times V_{in}\\), where \\(V_{out}\\) is across \\(R_2\\).", "Or: \\(\\dfrac{V_1}{V_2} = \\dfrac{R_1}{R_2}\\). The bigger resistor gets the bigger share."]),
V(260, 200, "Potential divider with two resistors in series and the output taken across the lower one", FIG2, "The output is the p.d. across R₂."),
X("Foundation", "\\(R_1 = 2.0\\) kΩ and \\(R_2 = 4.0\\) kΩ are connected across 9.0 V. Find the p.d. across \\(R_2\\).", ["\\(R_2\\) is 4.0 out of a total of 6.0.", "\\(V_{out} = \\dfrac{4.0}{6.0} \\times 9.0 = 6.0\\) V."], "6.0 V"),
W("\\(V_{out} = \\dfrac{R_1}{R_1 + R_2}V_{in}\\), whichever resistor the output is across.", "The resistor on **top** of the fraction is the one the output is **across**.", "Look where the output is connected before you write anything."),
N("A 1.0 kΩ and a 5.0 kΩ resistor are in series across 12 V. What is the p.d. across the 1.0 kΩ, in V?", 2, "2.0 V", "\\(\\dfrac{1.0}{6.0} \\times 12\\)."),
] },
{ h: "Sensors: one resistor that changes", b: [
P("Replace one resistor with a **thermistor** (hotter → less resistance) or an **LDR** (brighter → less resistance), and the output changes with temperature or light. Explain it in a chain, every time."),
X("Exam", "An LDR is in series with a fixed 10 kΩ resistor across a 6.0 V supply. A voltmeter is connected across the **fixed resistor**. Explain what happens to the reading as it gets dark. (4 marks)", ["In the dark, the resistance of the LDR **increases**.", "So the total resistance increases and the current decreases.", "The LDR takes a **larger share** of the 6.0 V.", "So the p.d. across the fixed resistor, \\(V = IR\\), **decreases**: the voltmeter reading falls."], "It falls"),
W("\"The LDR's resistance increases so the voltmeter reading increases.\"", "That's only true if the voltmeter is across the **LDR**.", "The two p.d.s always add to 6.0 V: if one goes up the other goes down."),
C("You want a p.d. that **rises** as the temperature rises, using an NTC thermistor and a fixed resistor. Where do you take the output?", ["Across the thermistor", "Across the fixed resistor", "Across both", "Across the battery"], 1, "Hotter means the thermistor has less resistance and a smaller share, so the fixed resistor gets more."),
] },
{ h: "Variable supplies and loads", b: [
P("A sliding contact on a resistor turns it into a divider you can adjust: the output can be anything **from 0 V** up to the full supply. On a uniform wire the p.d. is proportional to the length."),
P("**Loading.** Connect something across \\(R_2\\) and you've put a resistor in **parallel** with it. That section's resistance falls, so its share, \\(V_{out}\\), falls too. The effect is small only if the load's resistance is much bigger than \\(R_2\\). That's why good voltmeters have very high resistance."),
X("A*", "Two 10 kΩ resistors are in series across 12 V. (a) What is the p.d. across the lower one? (b) A voltmeter of resistance 40 kΩ is connected across it. What does it read? (c) An LDR replaces the **upper** resistor, and an ideal voltmeter across the lower one reads 9.0 V. Find the LDR's resistance.", ["(a) Equal resistors: 6.0 V.", "(b) 10 kΩ and 40 kΩ in parallel: \\(\\dfrac{10 \\times 40}{50} = 8.0\\) kΩ. \\(V = \\dfrac{8.0}{18} \\times 12 = 5.3\\) V.", "(c) 3.0 V across the LDR, 9.0 V across 10 kΩ. Same ratio: \\(\\dfrac{R}{10} = \\dfrac{3.0}{9.0}\\), so \\(R = 3.3\\) kΩ."], "6.0 V; 5.3 V; 3.3 kΩ"),
N("A uniform wire 1.20 m long has 6.0 V across it. What is the p.d. across 0.45 m of it, in V?", 2.25, "2.25 V", "\\(\\dfrac{0.45}{1.20} \\times 6.0\\)."),
] } ],
sum: ["\\(V_{out} = \\frac{R_2}{R_1 + R_2}V_{in}\\): the output resistor goes on top.", "Bigger resistance, bigger share.", "Sensor chain: condition → resistance → current/share → output p.d.", "LDR: brighter, less \\(R\\). NTC thermistor: hotter, less \\(R\\).", "A load in parallel lowers the output, unless its resistance is very large."] },

"ph-elec.7": { mins: 20,
goal: "use \\(\\varepsilon = I(R + r)\\), explain lost volts, and find e.m.f. and internal resistance from a graph.",
know: ["P.d. as energy per coulomb.", "Series circuits.", "\\(y = mx + c\\)."],
parts: [
{ h: "Batteries get warm", b: [
P("A torch battery gives 1.5 J to each coulomb. But the charge has to push through the battery's own chemicals, which have resistance too. Some energy is lost there, and the battery warms up. So the lamp receives a bit less than 1.5 J from each coulomb."),
K("The terms", ["**E.m.f.** \\(\\varepsilon\\): the energy transferred to electrical energy **per unit charge** by the source.", "**Internal resistance** \\(r\\): the resistance inside the source.", "**Terminal p.d.** \\(V\\): what the external circuit gets. **Lost volts**: \\(Ir\\).", "\\(\\varepsilon = V + Ir = I(R + r)\\)"]),
V(300, 170, "Cell with internal resistance r connected to an external resistor R with a voltmeter across the terminals", FIG3, "The dashed box is the real battery: an ideal e.m.f. in series with r. The voltmeter reads the terminal p.d."),
X("Foundation", "A battery of e.m.f. 9.0 V and internal resistance 1.5 Ω is connected to a 7.5 Ω lamp. Find the current, the terminal p.d. and the lost volts.", ["\\(I = \\dfrac{\\varepsilon}{R + r} = \\dfrac{9.0}{9.0} = 1.0\\) A.", "\\(V = IR = 7.5\\) V.", "Lost volts: \\(Ir = 1.5\\) V. Check: \\(7.5 + 1.5 = 9.0\\)."], "1.0 A; 7.5 V; 1.5 V"),
C("When is the terminal p.d. equal to the e.m.f.?", ["When the current is very large", "When \\(R = r\\)", "Always", "When no current flows"], 3, "\\(Ir = 0\\). That's why a high-resistance voltmeter on its own reads (almost exactly) the e.m.f."),
] },
{ h: "More current, less volts", b: [
P("\\(V = \\varepsilon - Ir\\). The e.m.f. stays the same, but as you draw more current, more volts are lost inside and the terminal p.d. falls. That's why a car's headlights dim while the starter motor is running."),
W("\"The e.m.f. of the battery drops when the starter motor is used.\"", "The **terminal p.d.** drops, because the **lost volts** increase.", "The e.m.f. is set by the chemistry and doesn't depend on the current."),
X("Exam", "A car battery of e.m.f. 12.0 V and internal resistance 0.020 Ω has headlights of total resistance 1.50 Ω connected. (a) Find the p.d. across them. (b) The starter motor draws another 180 A or so, making the total current 190 A. Find the new p.d.", ["(a) \\(I = \\dfrac{12.0}{1.52} = 7.89\\) A. \\(V = 12.0 - 7.89 \\times 0.020 = 11.8\\) V.", "(b) \\(V = 12.0 - 190 \\times 0.020 = 8.2\\) V.", "The headlights get dimmer."], "11.8 V; 8.2 V"),
N("A cell of e.m.f. 1.50 V has a terminal p.d. of 1.38 V when the current is 0.40 A. What is its internal resistance, in Ω?", 0.3, "0.30", "\\(\\dfrac{1.50 - 1.38}{0.40}\\)."),
] },
{ h: "Core practical 8", b: [
G("Terminal p.d. against current: a straight line falling from the e.m.f.", "Terminal p.d. against current. The intercept on the V axis is the e.m.f., and the gradient is −r.", { x: [0, 1.3], y: [0, 1.9], h: 200, xl: "I / A", yl: "V / V", l: [[0, 1.56, 1.15, 0.64, "c1"]], p: [[0, 1.56, "ε = 1.56 V", 10, -4]], tx: [[0.5, "0.50"], [1, "1.00"]], ty: [[1, "1.0"]] }),
P("Connect a variable resistor to the cell, with an ammeter in series and a voltmeter across the **cell**. Take pairs of \\(V\\) and \\(I\\) for many settings. Compare \\(V = -rI + \\varepsilon\\) with \\(y = mx + c\\): gradient \\(-r\\), intercept \\(\\varepsilon\\). Keep the currents small and switch off between readings, or the cell warms up and runs down."),
X("A*", "The line on the graph passes through (0, 1.56 V) and (1.00 A, 0.76 V). (a) State \\(\\varepsilon\\) and find \\(r\\). (b) Find the greatest current this cell could supply. (c) Find the power delivered to a 1.20 Ω resistor, and the efficiency of the circuit.", ["(a) \\(\\varepsilon = 1.56\\) V. Gradient \\(= \\dfrac{0.76 - 1.56}{1.00} = -0.80\\), so \\(r = 0.80\\) Ω.", "(b) Short circuit, \\(R = 0\\): \\(I = \\dfrac{1.56}{0.80} = 1.95\\) A.", "(c) \\(I = \\dfrac{1.56}{2.00} = 0.78\\) A. \\(P = I^2R = 0.78^2 \\times 1.20 = 0.73\\) W.", "Total: \\(\\varepsilon I = 1.56 \\times 0.78 = 1.217\\) W. Efficiency \\(= \\dfrac{0.730}{1.217} = 60\\%\\). (Or just \\(\\dfrac{R}{R + r} = \\dfrac{1.20}{2.00}\\).)"], "1.56 V, 0.80 Ω; 1.95 A; 0.73 W, 60%"),
C("The graph's line has a steeper negative gradient for cell X than for cell Y. What does this show?", ["X has a larger internal resistance", "X has a larger e.m.f.", "Y is flat", "X has a smaller internal resistance"], 0, "The size of the gradient is \\(r\\)."),
] } ],
sum: ["\\(\\varepsilon = V + Ir = I(R + r)\\).", "E.m.f. and p.d. are both energy **per unit charge**.", "More current: more lost volts, lower terminal p.d. The e.m.f. doesn't change.", "\\(V\\) against \\(I\\): intercept \\(\\varepsilon\\), gradient \\(-r\\).", "No current: terminal p.d. = e.m.f."] },

"ph-elec.8": { mins: 12,
goal: "explain how temperature and light change resistance, for metals, thermistors and LDRs.",
know: ["\\(I = nqvA\\).", "\\(R = \\frac{V}{I}\\)."],
parts: [
{ h: "Metals: a crowded corridor", b: [
P("Imagine running down a corridor full of people. If they stand still you get through. If they all start swaying about, you keep bumping into them. In a hot metal the ions **vibrate more**, and the drifting electrons collide with them more often."),
K("Metal, temperature rising", ["\\(n\\) stays **the same** (the free electrons are already free).", "The lattice ions vibrate with **greater amplitude**, so there are **more frequent collisions** with electrons.", "For the same p.d., drift velocity \\(v\\) falls; \\(I = nqvA\\) falls; **resistance rises**."]),
W("\"When a metal gets hotter, the electrons have more energy so they move faster and the current increases.\"", "More collisions make the **drift** velocity smaller, and the current decreases.", "The random motion does speed up slightly, but it's the overall drift that makes a current."),
X("Foundation", "A tungsten filament has a resistance of 18 Ω cold and 240 Ω at its working temperature. It's connected to 230 V. Find the current at the moment of switching on, and when hot. Why do lamps usually fail when switched on?", ["Cold: \\(\\dfrac{230}{18} = 12.8\\) A. Hot: \\(\\dfrac{230}{240} = 0.96\\) A.", "At switch-on the current is over 13 times bigger, so there's a surge of heating that can melt a thin spot."], "13 A; 0.96 A"),
C("A metal wire gets hotter. Which quantity in \\(I = nqvA\\) changes most, for a fixed p.d.?", ["\\(n\\)", "\\(q\\)", "\\(v\\)", "\\(A\\)"], 2, "\\(n\\) and \\(q\\) stay the same, and \\(A\\) hardly changes."),
] },
{ h: "Semiconductors: new runners appear", b: [
P("In a semiconductor most electrons are held in place, and only a few are free. Warm it, and many more gain enough energy to break free. The ions vibrate more too, but the flood of **new carriers** matters far more."),
K("NTC thermistor, temperature rising", ["More electrons gain enough energy to become free: **\\(n\\) increases** greatly.", "This outweighs the extra collisions, so \\(I\\) increases: **resistance falls**.", "**LDR**: absorbed photons release charge carriers, \\(n\\) increases, resistance falls."]),
G("Resistance against temperature for a metal and an NTC thermistor", "Resistance against temperature. Metal (orange) rises gently. NTC thermistor (blue) falls steeply, then levels off.", { x: [0, 10], y: [0, 10], h: 200, xl: "temperature", yl: "resistance", c: [[x => 9 * Math.exp(-0.45 * x) + 0.4, "c1", 0, 9.5], [x => 3 + 0.25 * x, "c2", 0, 9.5]], t: [[7.8, 5.9, "metal", "a2"], [3.4, 1.1, "thermistor", "a1"]] }),
T(["", "Metal", "NTC thermistor"], ["\\(n\\)", "constant", "increases a lot"], ["ion vibration", "increases", "increases"], ["which wins?", "collisions", "extra carriers"], ["resistance", "**rises**", "**falls**"]),
W("Writing about \"more free electrons\" for a **metal**.", "That's the thermistor explanation.", "Before you write a word, underline what the component is made of."),
] },
{ h: "Exam explanations", b: [
X("Exam", "Explain, with reference to \\(I = nqvA\\), why the resistance of a thermistor falls as its temperature rises. (4 marks)", ["More electrons gain enough energy to escape from atoms, so \\(n\\), the number of charge carriers per unit volume, increases.", "The lattice also vibrates more, which tends to reduce \\(v\\), but the increase in \\(n\\) is much greater.", "So for the same p.d. the current increases.", "\\(R = \\dfrac{V}{I}\\), so the resistance decreases."], "Four linked points"),
X("A*", "A thermistor is connected directly to a 12 V supply of negligible internal resistance. At 20 °C its resistance is 600 Ω. (a) Find its power at 20 °C. (b) Explain why its temperature might go on rising until it's damaged. (c) Explain how a 400 Ω resistor in series protects it, and find the greatest current possible.", ["(a) \\(P = \\dfrac{V^2}{R} = \\dfrac{144}{600} = 0.24\\) W.", "(b) The current heats it, so its resistance falls. At a fixed p.d., \\(P = \\dfrac{V^2}{R}\\) then increases, heating it more. This repeats: **thermal runaway**.", "(c) As the thermistor's resistance falls, it takes a smaller share of the 12 V, which limits its power. Even if its resistance fell to zero, the current would be at most \\(\\dfrac{12}{400} = 0.030\\) A."], "0.24 W; 30 mA"),
N("An LDR has a resistance of 1.2 MΩ in the dark and 400 Ω in bright light. By what factor does its current increase, at the same p.d.?", 3000, "3000", "\\(\\dfrac{1.2 \\times 10^6}{400}\\)."),
C("Near absolute zero, what would you expect of a pure semiconductor's resistance?", ["Very high, because almost no electrons are free", "Zero", "The same as at room temperature", "Slightly lower than at room temperature"], 0, "With little thermal energy, \\(n\\) is tiny."),
] } ],
sum: ["Metal: \\(n\\) constant, more collisions, \\(v\\) falls, \\(R\\) rises.", "NTC thermistor: \\(n\\) rises greatly, \\(R\\) falls.", "LDR: photons release carriers, \\(n\\) rises, \\(R\\) falls.", "Say which of \\(n\\) and \\(v\\) changes, and why.", "Finish the chain: current changes, then \\(R = \\frac{V}{I}\\)."] },
});
})();
