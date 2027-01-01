/* TEACH: full teaching lessons for Physics Unit 5 (WPH15), thermodynamics and nuclear decay. See js/teach.js for the format.
   AI-written for this app, with every worked answer recomputed independently. Not copied from Pearson papers
   and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, ln, zig, arrowHead } = window.TEACH_KIT;
const tx = (x, y, s, cls = "", at = "start") => window.TEACH_KIT.tx(x, y, s, cls, at);
const HEAD = { c1: "pt1", c2: "pt2", c3: "pt3" };
const arr = (x1, y1, x2, y2, cls = "c2") => ln(x1, y1, x2, y2, cls) + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI).replace('class="pt2"', `class="${HEAD[cls] || "pt"}"`);
const PI = Math.PI;
const FIG1 = `<path d="M60 20 L160 20 L160 38 M160 82 L160 112 M160 156 L160 174 L60 174" class="ax"/><rect x="150" y="38" width="20" height="44" class="open"/><path d="M138 88 L150 88 L182 34" class="c1"/><rect x="150" y="112" width="20" height="44" class="open"/><path d="M160 97 L240 97 M160 174 L240 174" class="c2"/>${tx(20, 102, "6.0 V", "m")}<path d="M60 20 L60 84 M60 110 L60 174" class="asy"/>${tx(78, 64, "thermistor", "m")}${tx(70, 138, "resistor R", "m")}${tx(196, 140, "output V", "a2")}`;
window.TEACH = Object.assign(window.TEACH || {}, {
"ph-therm.0": { mins: 15,
goal: "choose between \\(mc\\Delta\\theta\\) and \\(L\\Delta m\\), add up stages, and describe core practical 13.",
know: ["Energy = power × time.", "1000 g = 1 kg.", "Melting and boiling."],
parts: [
{ h: "Warming up, or changing state?", b: [
P("Heat a pan of water. The temperature climbs, then sticks at 100 °C although the gas is still on. Two different things are happening. First the energy makes the molecules move **faster**. Then it pulls them **apart**."),
K("Two equations", ["**Temperature changing**: \\(\\Delta E = mc\\Delta\\theta\\). Specific heat capacity \\(c\\): energy to raise 1 kg by 1 K. Unit J kg⁻¹ K⁻¹.", "**State changing**: \\(\\Delta E = L\\Delta m\\). Specific latent heat \\(L\\): energy to change the state of 1 kg **without a change of temperature**. Unit J kg⁻¹."]),
G("Temperature against time for ice heated to steam: three slopes with two flat parts", "Ice heated steadily until it's steam. Slopes: mcΔθ. Flat parts: melting, then boiling.", { x: [-0.9, 11], y: [-30, 145], h: 210, xl: "time", yl: "θ / °C", l: [[0, -20, 0.8, 0, "c1"], [0.8, 0, 2.6, 0, "c2"], [2.6, 0, 5, 100, "c1"], [5, 100, 9.4, 100, "c2"], [9.4, 100, 10.2, 130, "c1"]], ty: [[100, "100"]], t: [[1.9, 12, "melting", "a2"], [7.2, 112, "boiling", "a2"]] }),
X("Foundation", "A 2200 W kettle heats 1.2 kg of water from 18 °C to 100 °C. (\\(c = 4190\\) J kg⁻¹ K⁻¹.) Find the energy needed and the shortest possible time.", ["\\(\\Delta\\theta = 82\\) K (a change of 82 °C is a change of 82 K: don't add 273).", "\\(\\Delta E = 1.2 \\times 4190 \\times 82 = 4.1 \\times 10^5\\) J.", "\\(t = \\dfrac{4.12 \\times 10^5}{2200} = 190\\) s. In practice it's longer, because energy is lost to the kettle and the air."], "\\(4.1 \\times 10^5\\) J; 190 s"),
C("During boiling, what happens to the energy supplied?", ["It increases the potential energy of the molecules as they separate", "It increases their mean kinetic energy", "It disappears", "It raises the temperature slowly"], 0, "Constant temperature means constant mean kinetic energy."),
] },
{ h: "Problems with stages", b: [
X("Exam", "How much energy turns 50 g of ice at −10 °C into steam at 100 °C? (\\(c_\\text{ice} = 2100\\), \\(c_\\text{water} = 4190\\) J kg⁻¹ K⁻¹; \\(L_\\text{fusion} = 3.34 \\times 10^5\\), \\(L_\\text{vap} = 2.26 \\times 10^6\\) J kg⁻¹.)", ["Warm the ice: \\(0.050 \\times 2100 \\times 10 = 1050\\) J.", "Melt it: \\(0.050 \\times 3.34 \\times 10^5 = 16\\,700\\) J.", "Warm the water: \\(0.050 \\times 4190 \\times 100 = 20\\,950\\) J.", "Boil it: \\(0.050 \\times 2.26 \\times 10^6 = 113\\,000\\) J.", "Total \\(= 1.5 \\times 10^5\\) J. Boiling takes most of it."], "\\(1.5 \\times 10^5\\) J"),
W("Water at 0 °C to steam at 100 °C: \\(\\Delta E = mc \\times 100\\).", "\\(\\Delta E = mc \\times 100 + mL_\\text{vap}\\).", "Look for a change of state in the question, and add a term for it."),
P("When hot meets cold: **energy lost by the hot thing = energy gained by the cold thing** (if none escapes). Write one equation with each side in the form \\(mc\\Delta\\theta\\)."),
N("0.20 kg of metal at 100.0 °C is dropped into 0.30 kg of water at 18.0 °C. Both end at 22.5 °C. Find the specific heat capacity of the metal, in J kg⁻¹ K⁻¹.", 365, "365", "\\(0.30 \\times 4190 \\times 4.5 = 0.20 \\times c \\times 77.5\\).", 3),
] },
{ h: "Core practical 13: measuring \\(L\\)", b: [
K("Method for ice", ["Put crushed, melting ice in two funnels over beakers. Put an immersion heater in each, but switch on only one.", "Measure the energy with a joulemeter (or \\(VIt\\)). Collect the water from each for the same time and find the masses.", "The unheated one is the **control**: it shows how much ice was melted by the warm room.", "\\(L = \\dfrac{\\text{energy}}{\\text{extra mass melted}}\\)"]),
X("A*", "A 50 W heater runs for 300 s. 54 g of ice melts in its funnel and 10 g in the control. (a) Find \\(L\\). (b) What would be found without the control? (c) The accepted value is \\(3.34 \\times 10^5\\) J kg⁻¹. Suggest why (a) is a little high.", ["(a) \\(E = 50 \\times 300 = 15\\,000\\) J and \\(\\Delta m = 54 - 10 = 44\\) g.", "\\(L = \\dfrac{15\\,000}{0.044} = 3.4 \\times 10^5\\) J kg⁻¹.", "(b) \\(\\dfrac{15\\,000}{0.054} = 2.8 \\times 10^5\\): too low, because the room's energy wasn't counted.", "(c) Some of the heater's energy didn't go into ice, for example if part of it wasn't covered or if it warmed the melted water."], "\\(3.4 \\times 10^5\\) J kg⁻¹; \\(2.8 \\times 10^5\\); energy not all used in melting"),
C("Why must the ice be at 0 °C at the start?", ["So that it melts more slowly", "So that the control isn't needed", "So that no energy is used in warming it up first", "So that it doesn't float"], 2, "Otherwise some of the energy goes into \\(mc\\Delta\\theta\\), and \\(L\\) comes out too big."),
] } ],
sum: ["Temperature changes: \\(mc\\Delta\\theta\\). State changes: \\(L\\Delta m\\).", "Add one term per stage. Use kg.", "Mixtures: energy lost = energy gained.", "At constant temperature, energy raises the molecules' potential energy.", "CP13: subtract the control's mass."] },

"ph-therm.1": { mins: 15,
goal: "calibrate a thermistor and design a potential divider that switches at a chosen temperature.",
know: ["Potential dividers.", "An NTC thermistor's resistance falls as it warms."],
parts: [
{ h: "Turning temperature into a voltage", b: [
P("A thermostat has to \"know\" the temperature. A circuit can only sense voltage, so we need something that turns one into the other. Put an NTC thermistor in series with a fixed resistor: as it warms, its resistance falls, and its **share** of the p.d. falls with it."),
V(300, 190, "Potential divider: thermistor above a fixed resistor, output across the fixed resistor", FIG1, "Output across the fixed resistor: it rises as the thermistor warms."),
K("Where to take the output", ["Across the **fixed resistor**: output **rises** with temperature.", "Across the **thermistor**: output **falls** with temperature.", "\\(V_\\text{out} = V \\times \\dfrac{R_\\text{out}}{R_\\text{total}}\\)"]),
X("Foundation", "In the circuit, \\(R = 2.0\\) kΩ and at 25 °C the thermistor is 3.0 kΩ. Find the output. What happens to it as the temperature rises?", ["\\(V = 6.0 \\times \\dfrac{2.0}{2.0 + 3.0} = 2.4\\) V.", "As it warms, the thermistor's resistance falls, so its share of the 6.0 V falls. The fixed resistor's share rises."], "2.4 V; it rises"),
C("A frost alarm needs an output that **rises** when it gets **colder**. Take the output across", ["the fixed resistor", "the supply", "both components", "the thermistor"], 3, "Colder means a larger thermistor resistance, so a larger share of the p.d."),
] },
{ h: "Core practical 12: calibration", b: [
P("You can't calculate the output at each temperature from theory, because each thermistor is slightly different. So you **measure** it: that's what calibration means."),
K("Method", ["Put the thermistor and a thermometer **next to each other** in a beaker of water and ice. Connect the thermistor in the potential divider with a voltmeter across the output.", "Heat gently and **stir**. At about every 10 °C, stop heating, **wait** for the thermistor to reach the same temperature as the water, and record temperature and output p.d.", "Plot output p.d. against temperature and draw a smooth curve: the **calibration curve**.", "To use it: read off the p.d. at the temperature wanted."]),
W("\"Heat the thermistor and record the results.\"", "\"Place it in a water bath, measure the temperature with a thermometer beside it, and record the voltmeter reading every 10 °C from 0 to 100 °C.\"", "Say what's measured, with what, over what range."),
X("Exam", "State two precautions that reduce the uncertainty in the temperature, and explain each. (4 marks)", ["Stir the water, so that it's all at the same temperature and the thermometer and thermistor are at the same one.", "Wait at each reading with the heating off, so the thermistor has time to reach the water's temperature.", "(Also fine: read the thermometer at eye level to avoid parallax, or use a digital probe with a finer resolution.)"], "Any two, with reasons"),
] },
{ h: "Choosing the resistor", b: [
X("A*", "A fan should switch on at 40 °C. The switch works when its input **rises** to 4.0 V, and the supply is 6.0 V. At 40 °C the thermistor is 1.2 kΩ. (a) Where should the output be taken? (b) Find the fixed resistance needed. (c) The user wants it to switch on at a higher temperature. Should the fixed resistance be larger or smaller?", ["(a) Across the fixed resistor, since the output must rise as it warms.", "(b) The thermistor must have \\(6.0 - 4.0 = 2.0\\) V. Same current, so \\(\\dfrac{R}{1.2} = \\dfrac{4.0}{2.0}\\) and \\(R = 2.4\\) kΩ.", "(c) At a higher temperature the thermistor's resistance is smaller. To keep the same 2 : 1 ratio, \\(R\\) must be **smaller**. (Use a variable resistor.)"], "Across the fixed resistor; 2.4 kΩ; smaller"),
N("A 9.0 V supply has a 1.5 kΩ fixed resistor in series with a thermistor of 3.0 kΩ. Find the p.d. across the thermistor, in V.", 6, "6.0 V", "\\(9.0 \\times \\frac{3.0}{4.5}\\)."),
C("Too large a current through the thermistor during calibration would cause", ["a zero error in the thermometer", "the thermistor to heat itself above the water's temperature", "the water to conduct", "no effect"], 1, "Its resistance would then belong to a higher temperature than the one you recorded: a systematic error."),
] } ],
sum: ["NTC: hotter means smaller resistance and a smaller share of the p.d.", "Output across the fixed resistor rises with temperature.", "Calibrate: water bath, thermometer alongside, stir, wait, many temperatures, smooth curve.", "Read the switching p.d. from the curve, and choose \\(R\\) by ratio."] },

"ph-therm.2": { mins: 10,
goal: "explain internal energy and absolute zero, and reason with kelvin temperatures.",
know: ["Kinetic and potential energy.", "Solids, liquids and gases."],
parts: [
{ h: "Energy hidden inside", b: [
P("A cup of tea on a table isn't going anywhere, yet its molecules are racing about and tugging on each other. All of that energy is its **internal energy**."),
K("Definition to learn", ["**Internal energy** is the sum of the **random** kinetic energies and potential energies of **all** the molecules.", "Kinetic part: how fast they move. That's what **temperature** measures (on average).", "Potential part: how far apart they are against their attraction. That's what changes when the **state** changes."]),
C("1 kg of water at 100 °C becomes 1 kg of steam at 100 °C. Which is right?", ["Mean kinetic energy rises, potential energy constant", "Both rise", "Mean kinetic energy constant, potential energy rises", "Internal energy is unchanged"], 2, "The temperature is the same, so the mean kinetic energy is too. Energy went into separating the molecules."),
W("\"Internal energy is the kinetic energy of the molecules.\"", "\"The sum of the random kinetic **and potential** energies of the molecules.\"", "Only for an **ideal gas** is the potential part zero."),
] },
{ h: "A scale that starts at nothing", b: [
P("0 °C is just where water freezes. Molecules there are still moving fast. Keep cooling and they slow down, until at \\(-273\\) °C they have the **least energy possible**. That's **absolute zero**, 0 K."),
K("Kelvin", ["\\(T/\\text{K} = \\theta/°\\text{C} + 273\\)", "A **change** of 1 K = a change of 1 °C.", "For a gas, mean kinetic energy of a molecule \\(\\propto T\\) **in kelvin**."]),
X("Foundation", "A gas is at 20 °C. To what Celsius temperature must it be heated to double the mean kinetic energy of its molecules?", ["\\(T = 20 + 273 = 293\\) K.", "Double: 586 K.", "\\(586 - 273 = 313\\) °C."], "313 °C"),
W("20 °C to 40 °C doubles the kinetic energy.", "It's 293 K to 313 K: an increase of only 7%.", "Ratios only work on a scale that starts at zero energy."),
N("Convert −196 °C (liquid nitrogen) to kelvin.", 77, "77 K", "\\(-196 + 273\\)."),
] },
{ h: "Which way does the energy go?", b: [
P("Energy flows by heating from **hotter to colder**, until the temperatures are equal. There's no such thing as \"cold\" flowing."),
X("Exam", "Explain how an ice pack at 0 °C keeps food cold for a long time. (3 marks)", ["The food is warmer than the ice, so energy is transferred **from the food to the ice**.", "The ice uses it to melt: bonds are broken and potential energy increases, so its temperature stays at 0 °C.", "Because the latent heat of fusion is large, a lot of energy is absorbed before it has all melted."], "Three linked points"),
X("A*", "A cup of water at 80 °C and a swimming pool at 25 °C. (a) Which has the greater mean molecular kinetic energy? (b) Which has the greater internal energy? (c) Find the ratio of their mean molecular kinetic energies, assuming it's proportional to \\(T\\).", ["(a) The cup: it's at a higher temperature.", "(b) The pool: it has vastly more molecules, and internal energy is the total.", "(c) \\(\\dfrac{353}{298} = 1.18\\)."], "Cup; pool; 1.18"),
C("A gas's mean molecular kinetic energy falls to \\(\\frac{1}{3}\\). Its temperature was 627 °C. It is now", ["27 °C", "209 °C", "300 °C", "−64 °C"], 0, "\\(627 + 273 = 900\\) K. A third is 300 K, which is 27 °C."),
] } ],
sum: ["Internal energy: sum of random kinetic and potential energies of all the molecules.", "Temperature goes with mean kinetic energy; state changes alter potential energy.", "Absolute zero, 0 K = −273 °C: minimum energy.", "Use kelvin for ratios.", "Energy flows from hot to cold."] },

"ph-therm.3": { mins: 15,
goal: "use \\(pV = NkT\\) and \\(\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}\\), and describe core practical 14.",
know: ["Pressure = force ÷ area.", "Kelvin temperature.", "\\(p = \\rho gh\\) for a liquid."],
parts: [
{ h: "Three things that hang together", b: [
P("Squash a bicycle pump with your thumb over the end: smaller volume, higher pressure. Leave a sealed bottle in the sun: higher temperature, higher pressure. One equation covers it all."),
K("Ideal gas equation", ["\\(pV = NkT\\), where \\(N\\) = number of molecules, \\(k = 1.38 \\times 10^{-23}\\) J K⁻¹, \\(T\\) in **kelvin**.", "Same gas before and after: \\(\\dfrac{p_1V_1}{T_1} = \\dfrac{p_2V_2}{T_2}\\).", "\\(N\\) = moles × \\(6.02 \\times 10^{23}\\), or total mass ÷ mass of one molecule."]),
X("Foundation", "A 0.012 m³ cylinder holds gas at \\(2.5 \\times 10^6\\) Pa and 17 °C. How many molecules are in it?", ["\\(T = 17 + 273 = 290\\) K.", "\\(N = \\dfrac{pV}{kT} = \\dfrac{2.5 \\times 10^6 \\times 0.012}{1.38 \\times 10^{-23} \\times 290} = 7.5 \\times 10^{24}\\)."], "\\(7.5 \\times 10^{24}\\)"),
W("\\(\\dfrac{p_1}{20} = \\dfrac{p_2}{40}\\), so the pressure doubles.", "\\(\\dfrac{p_1}{293} = \\dfrac{p_2}{313}\\): it rises by 7%.", "Convert to kelvin before anything else."),
N("A tyre is at 290 kPa (absolute) and 290 K. After a drive it's at 319 K with the same volume. Find the new pressure in kPa.", 319, "319 kPa", "\\(p \\propto T\\) at constant volume."),
] },
{ h: "Harder situations", b: [
X("Exam", "A bubble of volume 2.0 cm³ is released 25 m down in a lake where the temperature is 7 °C. At the surface it's 17 °C. Find its volume just below the surface. (Atmospheric pressure \\(1.01 \\times 10^5\\) Pa; water 1000 kg m⁻³.)", ["Pressure at depth = atmospheric **plus** \\(\\rho gh\\): \\(1.01 \\times 10^5 + 1000 \\times 9.81 \\times 25 = 3.46 \\times 10^5\\) Pa.", "\\(V_2 = V_1 \\times \\dfrac{p_1}{p_2} \\times \\dfrac{T_2}{T_1} = 2.0 \\times \\dfrac{3.46}{1.01} \\times \\dfrac{290}{280}\\)", "\\(= 7.1\\) cm³."], "7.1 cm³"),
C("In \\(\\dfrac{p_1V_1}{T_1} = \\dfrac{p_2V_2}{T_2}\\), can the volumes be in cm³?", ["No, always m³", "Yes, if both are, because the conversion cancels", "Only if the temperature is in °C", "Only at constant pressure"], 1, "But in \\(pV = NkT\\) you must use m³ and Pa. And the temperature is always in kelvin."),
X("A*", "A 0.030 m³ gas cylinder at \\(1.5 \\times 10^7\\) Pa and 290 K fills balloons of volume 0.015 m³ at \\(1.1 \\times 10^5\\) Pa and the same temperature. How many balloons can it fill?", ["At constant temperature, \\(pV\\) is proportional to the number of molecules.", "Start: \\(1.5 \\times 10^7 \\times 0.030 = 4.5 \\times 10^5\\) J.", "Gas stops flowing when the cylinder falls to \\(1.1 \\times 10^5\\) Pa, so \\(1.1 \\times 10^5 \\times 0.030 = 3300\\) J stays behind.", "Each balloon: \\(1.1 \\times 10^5 \\times 0.015 = 1650\\) J. So \\(\\dfrac{450\\,000 - 3300}{1650} = 270.7\\): 270 full balloons."], "270"),
] },
{ h: "Core practical 14: Boyle's law", b: [
K("Method", ["Trap a fixed mass of air in a tube (or syringe) connected to a pressure gauge. Read its volume from the scale.", "Change the pressure in steps, **slowly**. **Wait** after each change for the air to return to room temperature. Record \\(p\\) and \\(V\\).", "Plot \\(p\\) against \\(\\dfrac{1}{V}\\). A **straight line through the origin** shows \\(p \\propto \\dfrac{1}{V}\\).", "The gradient is \\(NkT\\)."]),
G("Pressure against one over volume: straight line through the origin", "p against 1/V. The gradient is NkT.", { x: [0, 11], y: [0, 3.2], h: 190, xl: "1/V", yl: "p", l: [[0, 0, 10, 2.8, "c1"]], p: [[2, 0.57, ""], [4, 1.1, ""], [6, 1.7, ""], [8, 2.22, ""], [9.5, 2.67, ""]] }),
C("Why wait before each reading?", ["The gauge has a long reaction time", "To let gas escape", "To reduce parallax", "Compressing the gas warms it, and the law needs constant temperature"], 3, "Work is done on the gas when you squash it. Wait for it to cool back to room temperature."),
N("In this practical the gradient of \\(p\\) against \\(\\frac{1}{V}\\) is 2.02 Pa m³ at 293 K. How many molecules are trapped? Give your answer in units of \\(10^{20}\\).", 5.0, "5.0", "\\(N = \\frac{\\text{gradient}}{kT}\\).", 0.05),
] } ],
sum: ["\\(pV = NkT\\) with Pa, m³ and K.", "Same gas: \\(\\frac{pV}{T}\\) is constant.", "Underwater: add atmospheric pressure to \\(\\rho gh\\).", "Gas left in a cylinder can't come out.", "CP14: \\(p\\) against \\(\\frac{1}{V}\\), straight through the origin; wait for the temperature to settle."] },

"ph-therm.4": { mins: 15,
goal: "explain pressure with molecules, and use \\(\\frac{1}{2}m\\langle c^2\\rangle = \\frac{3}{2}kT\\).",
know: ["\\(pV = NkT\\).", "Force = rate of change of momentum.", "Newton's third law."],
parts: [
{ h: "Why does a gas push?", b: [
P("Hail on a roof makes a steady roar although each stone is a single tap. Gas pressure is the same: countless tiny collisions that add up to a steady push."),
K("The pressure story, in order", ["1. Molecules collide with the walls and bounce back, so their **momentum changes**.", "2. A change of momentum needs a **force**: the wall pushes on the molecule.", "3. By **Newton's third law**, the molecule pushes on the wall with an equal and opposite force.", "4. Pressure is the total force ÷ the area."]),
X("Foundation", "Use this to explain why the pressure rises when a gas is heated at constant volume. (3 marks)", ["The mean kinetic energy rises, so the molecules move faster.", "They hit the walls **more often**, and each collision has a **greater change of momentum**.", "So the rate of change of momentum, which is the force, is greater, on the same area."], "Faster: more frequent and harder collisions"),
W("\"The pressure rises because the molecules collide with each other more.\"", "They must collide with the **walls** more.", "Collisions between molecules don't push on the container."),
C("At constant temperature the volume is halved and the pressure doubles. Why?", ["The molecules move faster", "Each collision is harder", "The molecules hit the walls twice as often for each unit of area", "The molecules expand"], 2, "Same temperature means the same speeds."),
] },
{ h: "Temperature is kinetic energy", b: [
P("Theory gives \\(pV = \\frac{1}{3}Nm\\langle c^2\\rangle\\). Experiment gives \\(pV = NkT\\). Put them equal and out drops something beautiful: temperature is just a measure of molecular kinetic energy."),
K("The link", ["\\(\\frac{1}{2}m\\langle c^2\\rangle = \\frac{3}{2}kT\\): mean kinetic energy of **one molecule**.", "\\(\\langle c^2\\rangle\\): square the speeds, then average. Its square root is the **r.m.s. speed**.", "For all \\(N\\) molecules of an ideal gas: internal energy \\(= \\frac{3}{2}NkT\\) (no potential energy)."]),
X("Exam", "Find the mean kinetic energy and r.m.s. speed of nitrogen molecules (\\(m = 4.65 \\times 10^{-26}\\) kg) at 20 °C.", ["\\(\\frac{3}{2}kT = 1.5 \\times 1.38 \\times 10^{-23} \\times 293 = 6.07 \\times 10^{-21}\\) J.", "\\(\\langle c^2\\rangle = \\dfrac{2 \\times 6.07 \\times 10^{-21}}{4.65 \\times 10^{-26}} = 2.61 \\times 10^5\\) m² s⁻².", "\\(c_\\text{rms} = 510\\) m s⁻¹."], "\\(6.07 \\times 10^{-21}\\) J; 510 m s⁻¹"),
N("Three molecules have speeds 300, 400 and 500 m s⁻¹. Find their r.m.s. speed, in m s⁻¹.", 408, "408", "\\(\\sqrt{\\frac{9 + 16 + 25}{3}} \\times 100\\). It isn't 400.", 1),
C("Helium and argon are at the same temperature. Which is true?", ["The same mean kinetic energy; helium is faster", "The same r.m.s. speed", "Argon has more kinetic energy because it's heavier", "Helium has more kinetic energy because it's faster"], 0, "Equal \\(T\\) means equal \\(\\frac{1}{2}m\\langle c^2\\rangle\\). The lighter molecule must be faster."),
] },
{ h: "Assumptions, and putting it together", b: [
K("Ideal gas assumptions", ["A very large number of molecules in **random** motion.", "The molecules' own volume is negligible compared with the container's.", "Collisions are **elastic**, and last a negligible time.", "No forces between molecules except during collisions."]),
X("A*", "A container holds 0.50 mol of an ideal gas at 300 K. (a) Find its internal energy. (b) Its temperature is raised so that \\(c_\\text{rms}\\) doubles. Find the new temperature and the energy supplied at constant volume. (c) Helium (\\(m = 4\\) u) and argon (\\(m = 40\\) u) are mixed at the same temperature. Find the ratio of their r.m.s. speeds.", ["(a) \\(N = 0.50 \\times 6.02 \\times 10^{23} = 3.01 \\times 10^{23}\\). Internal energy \\(= 1.5 \\times 3.01 \\times 10^{23} \\times 1.38 \\times 10^{-23} \\times 300 = 1870\\) J.", "(b) \\(\\langle c^2\\rangle \\propto T\\). Double the speed means four times \\(\\langle c^2\\rangle\\): 1200 K.", "Internal energy becomes \\(4 \\times 1870\\), so \\(3 \\times 1870 = 5610\\) J is supplied.", "(c) \\(c_\\text{rms} \\propto \\dfrac{1}{\\sqrt{m}}\\), so the ratio is \\(\\sqrt{10} = 3.2\\)."], "1870 J; 1200 K, 5610 J; 3.2 : 1"),
N("Air at \\(1.0 \\times 10^5\\) Pa has a density of 1.2 kg m⁻³. Using \\(p = \\frac{1}{3}\\rho\\langle c^2\\rangle\\), find the r.m.s. speed in m s⁻¹.", 500, "500", "\\(\\langle c^2\\rangle = \\frac{3 \\times 10^5}{1.2} = 2.5 \\times 10^5\\).", 2),
] } ],
sum: ["Pressure: momentum change at the walls → force → Newton 3 → force ÷ area.", "\\(\\frac{1}{2}m\\langle c^2\\rangle = \\frac{3}{2}kT\\) for one molecule.", "Internal energy of an ideal gas: \\(\\frac{3}{2}NkT\\).", "\\(c_\\text{rms} \\propto \\sqrt{T}\\) and \\(\\propto \\frac{1}{\\sqrt{m}}\\).", "Learn the assumptions."] },

"ph-nuc.0": { mins: 15,
goal: "calculate mass deficit, binding energy and binding energy per nucleon.",
know: ["\\(\\Delta E = c^2\\Delta m\\).", "Nucleon and proton numbers.", "MeV and joules."],
parts: [
{ h: "A nucleus weighs less than its parts", b: [
P("Weigh two protons and two neutrons separately, then weigh the helium nucleus they make. It's **lighter**, by nearly 1%. Nothing was lost: when they joined, energy was released, and that energy had mass."),
K("Words", ["**Mass deficit** \\(\\Delta m\\): total mass of the separate nucleons − mass of the nucleus.", "**Binding energy**: the energy needed to separate the nucleus completely into its nucleons, \\(\\Delta E = c^2\\Delta m\\).", "**Atomic mass unit**: 1 u \\(= 1.66 \\times 10^{-27}\\) kg, equivalent to about 931 MeV."]),
W("\"Binding energy is the energy stored in the nucleus that holds it together.\"", "It's the energy you'd have to **put in** to pull it apart.", "A strongly bound nucleus is in a deep well: it has **less** energy than the separate parts."),
X("Foundation", "Helium-4: nucleus 4.001506 u, proton 1.007276 u, neutron 1.008665 u. Find the mass deficit in u and the binding energy in MeV.", ["Parts: \\(2 \\times 1.007276 + 2 \\times 1.008665 = 4.031882\\) u.", "\\(\\Delta m = 4.031882 - 4.001506 = 0.030376\\) u.", "\\(0.030376 \\times 931 = 28.3\\) MeV."], "0.030376 u; 28.3 MeV"),
C("Why must you keep all the decimal places until after the subtraction?", ["Calculators need them", "To make the units right", "The difference is tiny, so rounding first would destroy it", "Because u is a small unit"], 2, "4.03 − 4.00 = 0.03 has only one significant figure left."),
] },
{ h: "Per nucleon: the fair comparison", b: [
P("A uranium nucleus has a huge total binding energy simply because it's big. To see how tightly each nucleon is held, **divide by the number of nucleons**."),
K("Stability", ["Binding energy per nucleon \\(= \\dfrac{\\text{binding energy}}{A}\\)", "The higher it is, the more stable the nucleus.", "The peak is near **iron-56**, at about 8.8 MeV per nucleon."]),
N("Helium-4 has a binding energy of 28.3 MeV. Find it per nucleon, in MeV.", 7.08, "7.08", "Divide by 4, not by 2.", 0.02),
X("Exam", "An iron-56 nucleus (\\(Z = 26\\)) has a mass of 55.9207 u. Find its binding energy per nucleon, in MeV.", ["Neutrons: \\(56 - 26 = 30\\).", "Parts: \\(26 \\times 1.007276 + 30 \\times 1.008665 = 56.449126\\) u.", "\\(\\Delta m = 0.528426\\) u, so the binding energy is \\(0.528426 \\times 931 = 492\\) MeV.", "Per nucleon: \\(\\dfrac{492}{56} = 8.79\\) MeV."], "8.79 MeV"),
] },
{ h: "Energy from a reaction", b: [
K("Two routes, same answer", ["**From masses**: \\(\\Delta E = (\\text{mass before} - \\text{mass after}) \\times c^2\\).", "**From binding energies**: \\(\\Delta E\\) = total binding energy after − total before.", "Energy released means the mass goes **down** and the binding energy goes **up**."]),
X("A*", "Deuterium (2.013553 u) and tritium (3.015501 u) fuse to give helium-4 (4.001506 u) and a neutron (1.008665 u). (a) Find the energy released in MeV and joules. (b) Binding energies: deuterium 2.22 MeV, tritium 8.48 MeV, helium 28.3 MeV. Check your answer. (c) Why doesn't the neutron appear in (b)?", ["(a) Before 5.029054 u, after 5.010171 u, \\(\\Delta m = 0.018883\\) u.", "\\(0.018883 \\times 931 = 17.6\\) MeV \\(= 17.6 \\times 10^6 \\times 1.60 \\times 10^{-19} = 2.8 \\times 10^{-12}\\) J.", "(b) \\(28.3 - (2.22 + 8.48) = 17.6\\) MeV. It agrees.", "(c) A single neutron isn't bound to anything, so its binding energy is zero."], "17.6 MeV \\(= 2.8 \\times 10^{-12}\\) J"),
N("A reaction has a mass loss of 0.0060 u. Find the energy released in MeV.", 5.6, "5.6 MeV", "\\(0.0060 \\times 931\\).", 0.05),
C("In a reaction that releases energy, compared with the starting nuclei the products have", ["more mass and more binding energy", "less mass and more binding energy", "less mass and less binding energy", "the same mass"], 1, "They've dropped deeper into the well, and the energy has come out."),
] } ],
sum: ["Mass deficit = separate nucleons − nucleus.", "Binding energy \\(= c^2\\Delta m\\): the energy to take it apart. 1 u ≈ 931 MeV.", "Divide by \\(A\\) to compare stability. The peak is near iron-56.", "Energy released: mass falls, binding energy rises.", "Don't round masses before subtracting."] },

"ph-nuc.1": { mins: 15,
goal: "use the binding energy curve to explain fission and fusion, and say why fusion is so hard.",
know: ["Binding energy per nucleon.", "Electrostatic repulsion.", "\\(\\frac{1}{2}m\\langle c^2\\rangle = \\frac{3}{2}kT\\)."],
parts: [
{ h: "Two ways to climb one hill", b: [
G("Binding energy per nucleon against nucleon number: steep rise, peak near 56, slow fall", "Binding energy per nucleon. Both fission and fusion move nuclei towards the peak at iron-56.", { x: [-22, 255], y: [0, 10.4], h: 250, xl: "A", yl: "MeV per nucleon", l: [[1, 0], [2, 1.1], [3, 2.7], [4, 7.07], [6, 5.33], [12, 7.68], [16, 7.98], [28, 8.45], [56, 8.79], [90, 8.71], [140, 8.39], [180, 8.05], [235, 7.59]].map((p, i, a) => i ? [...a[i - 1], ...p, "c1"] : [1, 0, 1, 0, "c1"]), p: [[56, 8.79, "Fe-56", 0, -10], [4, 7.07, "He-4", 14, 26], [235, 7.59, "U-235", 0, 20]], tx: [[50, "50"], [100, "100"], [150, "150"], [200, "200"]], ty: [[4, "4"], [8, "8"]], t: [[46, 3.2, "fusion →", "a2"], [185, 5, "← fission", "a3"]] }),
K("Say it in this order", ["**Fission**: a heavy nucleus splits into two medium ones.", "**Fusion**: light nuclei join to make a heavier one.", "In both, the products have a **higher binding energy per nucleon**, so the total binding energy increases, the mass decreases, and the energy \\(c^2\\Delta m\\) is released."]),
W("\"Binding energy per nucleon goes down, and that's the energy released.\"", "It goes **up**. More energy would be needed to take the products apart, because energy has already come out.", "Up the curve = energy released."),
C("Why does fusing two iron-56 nuclei **not** release energy?", ["Iron is a metal", "They have no neutrons", "Iron can't be ionised", "The product would have a lower binding energy per nucleon"], 3, "Iron is at the peak, so every move is downhill. That's why stars stop at iron."),
] },
{ h: "Fission: numbers", b: [
P("A slow neutron is absorbed by uranium-235. The nucleus becomes unstable, wobbles and splits, giving two fragments and two or three neutrons. Those can go on to split more: a **chain reaction**."),
X("Foundation", "Complete the equation: \\(^{1}_{0}\\text{n} + ^{235}_{92}\\text{U} \\to ^{141}_{56}\\text{Ba} + ^{92}_{\\ x}\\text{Kr} + y\\,^{1}_{0}\\text{n}\\).", ["Bottom: \\(92 = 56 + x\\), so \\(x = 36\\).", "Top: \\(236 = 141 + 92 + y\\), so \\(y = 3\\)."], "\\(x = 36\\), \\(y = 3\\)"),
X("Exam", "Binding energies per nucleon: U-235 7.59 MeV, Ba-141 8.33 MeV, Kr-92 8.51 MeV. Find the energy released in this fission, in MeV, and the energy from 1.0 kg of U-235, in joules.", ["Before: \\(235 \\times 7.59 = 1784\\) MeV.", "After: \\(141 \\times 8.33 + 92 \\times 8.51 = 1957\\) MeV. (Free neutrons: 0.)", "Released: about 174 MeV \\(= 2.8 \\times 10^{-11}\\) J.", "Nuclei in 1.0 kg: \\(\\dfrac{1.0}{235 \\times 1.66 \\times 10^{-27}} = 2.56 \\times 10^{24}\\). Energy \\(= 7.1 \\times 10^{13}\\) J, about two million times the energy from burning a kilogram of coal."], "174 MeV; \\(7.1 \\times 10^{13}\\) J"),
N("Two nuclei with a total binding energy of 15 MeV fuse to form one of 28 MeV. Find the energy released, in MeV.", 13, "13 MeV", "The increase in total binding energy."),
] },
{ h: "Fusion: why it needs a star", b: [
K("Conditions, with reasons", ["**Very high temperature**: nuclei are positive and **repel**. They need a large kinetic energy to get close enough for the **strong nuclear force** to act.", "**Very high density** (pressure): so that collisions are **frequent enough** to keep the reaction going."]),
W("\"It needs a high temperature to start the reaction.\"", "\"A high temperature gives the nuclei enough **kinetic energy** to overcome the **electrostatic repulsion** between them.\"", "The marks are in the repulsion and the kinetic energy."),
X("A*", "Two protons must get within about \\(3.0 \\times 10^{-15}\\) m to fuse. (a) Find the electrical potential energy at this distance. (b) If each proton has half of this as its mean kinetic energy, estimate the temperature. (c) The Sun's core is at \\(1.5 \\times 10^7\\) K. Comment.", ["(a) \\(E = \\dfrac{8.99 \\times 10^9 \\times (1.60 \\times 10^{-19})^2}{3.0 \\times 10^{-15}} = 7.7 \\times 10^{-14}\\) J.", "(b) \\(\\frac{3}{2}kT = 3.84 \\times 10^{-14}\\), so \\(T = \\dfrac{2 \\times 3.84 \\times 10^{-14}}{3 \\times 1.38 \\times 10^{-23}} = 1.9 \\times 10^9\\) K.", "(c) It's about 100 times cooler than that. \\(\\frac{3}{2}kT\\) is only a **mean**: a few protons are much faster. The high density gives a huge number of collisions, so enough of them succeed."], "\\(7.7 \\times 10^{-14}\\) J; \\(1.9 \\times 10^9\\) K; only the fastest few fuse"),
C("Why is it hard to keep fusion going on Earth?", ["The fuel is radioactive waste", "The plasma is so hot that it mustn't touch the walls, so it's hard to contain at high density", "Hydrogen is rare", "It releases no energy"], 1, "Strong magnetic fields are used to hold it. Touching the walls would cool it."),
] } ],
sum: ["Fission splits heavy nuclei; fusion joins light ones. Both climb towards iron-56.", "Higher binding energy per nucleon → less mass → energy released.", "Energy = binding energy after − before. Free neutrons count as zero.", "High temperature: kinetic energy to overcome electrostatic repulsion.", "High density: frequent enough collisions."] },

"ph-nuc.2": { mins: 15,
goal: "balance decay equations, correct for background, and analyse gamma absorption (core practical 15).",
know: ["Nucleon and proton numbers.", "Logs and exponentials.", "Inverse square law."],
parts: [
{ h: "Three kinds of radiation", b: [
T(["Type", "What it is", "Stopped by"], ["alpha α", "helium nucleus, very ionising", "paper, or a few cm of air"], ["beta β", "fast electron (β⁻) or positron (β⁺)", "a few mm of aluminium"], ["gamma γ", "high-energy photon, weakly ionising", "reduced by several cm of lead"]),
P("There's a trade-off. Alpha ionises so strongly that it spends its energy in a few centimetres. Gamma hardly interacts at all, so it goes a long way."),
K("Balancing", ["The top numbers add up to the same on both sides. So do the bottom numbers.", "**α**: \\(A - 4\\), \\(Z - 2\\).", "**β⁻**: \\(A\\) unchanged, \\(Z + 1\\) (a neutron became a proton).", "**β⁺**: \\(A\\) unchanged, \\(Z - 1\\). **γ**: no change."]),
X("Foundation", "Write equations for (a) the alpha decay of \\(^{226}_{88}\\text{Ra}\\) to radon (b) the beta-minus decay of \\(^{14}_{6}\\text{C}\\) to nitrogen.", ["(a) \\(^{226}_{88}\\text{Ra} \\to ^{222}_{86}\\text{Rn} + ^{4}_{2}\\text{He}\\).", "(b) \\(^{14}_{6}\\text{C} \\to ^{14}_{7}\\text{N} + ^{\\ 0}_{-1}\\text{e} + \\bar{\ u}_e\\).", "Check (b): \\(14 = 14 + 0\\) and \\(6 = 7 - 1\\)."], "Rn-222 (86); N-14 (7)"),
W("In β⁻ decay the nucleus loses an electron, so \\(Z\\) falls by 1.", "\\(Z\\) **rises** by 1.", "The electron's bottom number is \\(-1\\), so the nucleus must go up to balance."),
N("\\(^{238}_{92}\\text{U}\\) decays by one alpha and then two beta-minus decays. What is the final proton number?", 92, "92", "\\(92 - 2 + 1 + 1\\): it's uranium again, with \\(A = 234\\)."),
] },
{ h: "Background comes first", b: [
P("A Geiger counter clicks even with no source near it: rocks, radon gas, cosmic rays, food, hospitals. If you don't remove this **background**, every reading is too high by the same amount: a **systematic** error."),
X("Exam", "With no source, a counter records 135 counts in 5.0 minutes. With a source it records 1830 counts in 3.0 minutes. Find the corrected count rate per minute, and explain why the background was measured for a long time.", ["Background: \\(\\dfrac{135}{5.0} = 27\\) per minute.", "With source: \\(\\dfrac{1830}{3.0} = 610\\) per minute. Corrected: \\(610 - 27 = 583\\) per minute.", "Decay is random, so a small count varies a lot. Counting for longer gives a bigger count with a smaller percentage uncertainty."], "583 per minute"),
C("A gamma source in air gives a corrected count rate of 800 per minute at 10 cm. At 20 cm you'd expect about", ["200", "400", "800", "100"], 0, "Inverse square law: twice the distance, a quarter of the rate."),
] },
{ h: "Core practical 15: lead and gamma", b: [
K("Method", ["Fix a gamma source and a GM tube a set distance apart. Measure the background first.", "Put lead sheets of increasing total thickness \\(x\\) between them, measuring \\(x\\) with a micrometer or vernier calipers. Record counts over a fixed time.", "Subtract the background. \\(I = I_0e^{-\\mu x}\\), so \\(\\ln I = \\ln I_0 - \\mu x\\).", "Plot \\(\\ln I\\) against \\(x\\): a straight line with gradient \\(-\\mu\\).", "Safety: tongs, arm's length, short time, back in the lead-lined box."]),
G("Log of corrected count rate against lead thickness: a straight line sloping down", "ln(count rate) against thickness of lead. The gradient is −μ.", { x: [-0.5, 5], y: [3.4, 7], h: 200, xl: "x / cm", yl: "ln(I / min⁻¹)", l: [[0, 6.46, 4.4, 4.0, "c1"]], p: [[0.5, 6.2, ""], [1, 5.88, ""], [2, 5.35, ""], [3, 4.8, ""], [4, 4.2, ""]], tx: [[1, "1"], [2, "2"], [3, "3"], [4, "4"]], ty: [[4, "4"], [5, "5"], [6, "6"]] }),
X("A*", "The corrected count rate is 640 per minute with no lead and 210 per minute through 2.0 cm. (a) Find \\(\\mu\\). (b) Find the thickness that halves the rate. (c) What thickness would cut it to 1%? (d) How would forgetting the background affect the graph?", ["(a) \\(\\mu = \\dfrac{\\ln(640/210)}{2.0} = \\dfrac{1.114}{2.0} = 0.557\\) cm⁻¹.", "(b) \\(x = \\dfrac{\\ln 2}{0.557} = 1.24\\) cm.", "(c) \\(x = \\dfrac{\\ln 100}{0.557} = 8.3\\) cm.", "(d) At large thickness the reading would level off at the background, not fall to zero, so the line would curve and become less steep. \\(\\mu\\) would come out too small."], "0.557 cm⁻¹; 1.24 cm; 8.3 cm; \\(\\mu\\) too small"),
C("Why is gamma radiation \"reduced\", not \"stopped\", by lead?", ["Lead is radioactive", "The gamma rays speed up in lead", "Each thickness absorbs the same **fraction**, so the intensity never quite reaches zero", "Lead has no electrons"], 2, "It's exponential, like capacitor discharge."),
] } ],
sum: ["α: \\(A-4\\), \\(Z-2\\). β⁻: \\(Z+1\\). β⁺: \\(Z-1\\). γ: no change.", "Subtract background from every reading.", "Count for longer because decay is random.", "\\(I = I_0e^{-\\mu x}\\): \\(\\ln I\\) against \\(x\\) has gradient \\(-\\mu\\).", "Gamma in air: inverse square law."] },

"ph-nuc.3": { mins: 20,
goal: "use \\(A = \\lambda N\\), the exponential decay equations and half-life, including dating.",
know: ["\\(e^{-kt}\\) and \\(\\ln\\).", "Background correction."],
parts: [
{ h: "Dice that never get tired", b: [
P("Roll 1000 dice and take out every six. About a sixth go each time. You can't say **which** will go, but you can predict **how many**. Nuclei are like that, and however long one has survived, its chance in the next second is the same."),
K("Words", ["**Random**: you can't predict which nucleus will decay, or when.", "**Spontaneous**: not affected by temperature, pressure or chemical state.", "**Decay constant** \\(\\lambda\\): the probability that a nucleus decays per unit time. Unit s⁻¹.", "**Activity** \\(A\\): decays per second, in becquerel (Bq). \\(A = \\lambda N\\)."]),
X("Foundation", "A source has \\(4.0 \\times 10^{15}\\) nuclei and a decay constant of \\(2.5 \\times 10^{-9}\\) s⁻¹. Find its activity. What will it be when half the nuclei have decayed?", ["\\(A = \\lambda N = 2.5 \\times 10^{-9} \\times 4.0 \\times 10^{15} = 1.0 \\times 10^7\\) Bq.", "Half the nuclei, so half the activity: \\(5.0 \\times 10^6\\) Bq."], "\\(1.0 \\times 10^7\\) Bq; \\(5.0 \\times 10^6\\) Bq"),
C("\"Spontaneous\" means that the decay", ["is fast", "can't be predicted", "happens all at once", "isn't affected by outside conditions"], 3, "\"Can't be predicted\" is **random**. Examiners test the difference."),
] },
{ h: "The exponential equations", b: [
P("The rate of decay is proportional to what's left: \\(\\dfrac{dN}{dt} = -\\lambda N\\). That always gives an exponential."),
K("Use these", ["\\(N = N_0e^{-\\lambda t}\\) and \\(A = A_0e^{-\\lambda t}\\) (count rate too, once corrected).", "Half-life: \\(t_{1/2} = \\dfrac{\\ln 2}{\\lambda}\\).", "After \\(n\\) half-lives the fraction left is \\(\\left(\\frac{1}{2}\\right)^n\\). \\(n\\) doesn't have to be whole.", "\\(\\ln A = \\ln A_0 - \\lambda t\\): gradient \\(-\\lambda\\)."]),
G("Decay curve with half-lives marked", "Activity against time. Every half-life (8 days here) halves it.", { x: [-3.2, 36], y: [0, 112], h: 210, xl: "t / days", yl: "A / %", c: [[x => 100 * Math.pow(0.5, x / 8), "c1", 0, 33]], l: [[0, 50, 8, 50, "asy"], [8, 0, 8, 50, "asy"], [0, 25, 16, 25, "asy"], [16, 0, 16, 25, "asy"]], tx: [[8, "8"], [16, "16"], [24, "24"]], ty: [[100, "100"], [50, "50"], [25, "25"]] }),
X("Exam", "Iodine-131 has a half-life of 8.0 days. A sample has an activity of \\(4.0 \\times 10^5\\) Bq. Find (a) \\(\\lambda\\) in s⁻¹ (b) the number of iodine-131 nuclei (c) the activity after 20 days.", ["(a) \\(8.0\\) days \\(= 6.91 \\times 10^5\\) s. \\(\\lambda = \\dfrac{0.693}{6.91 \\times 10^5} = 1.00 \\times 10^{-6}\\) s⁻¹.", "(b) \\(N = \\dfrac{A}{\\lambda} = \\dfrac{4.0 \\times 10^5}{1.00 \\times 10^{-6}} = 4.0 \\times 10^{11}\\).", "(c) \\(\\dfrac{20}{8.0} = 2.5\\) half-lives: \\(4.0 \\times 10^5 \\times 0.5^{2.5} = 7.1 \\times 10^4\\) Bq."], "\\(1.00 \\times 10^{-6}\\) s⁻¹; \\(4.0 \\times 10^{11}\\); \\(7.1 \\times 10^4\\) Bq"),
W("\\(\\lambda\\) in s⁻¹ with \\(t\\) in days: \\(e^{-1.0 \\times 10^{-6} \\times 20}\\).", "Match them: \\(t = 20 \\times 86\\,400\\) s, or find \\(\\lambda\\) in day⁻¹.", "For \\(A = \\lambda N\\) in becquerel, \\(\\lambda\\) **must** be in s⁻¹."),
N("What percentage of a sample is left after 3 half-lives? Give the number only.", 12.5, "12.5", "\\(\\left(\\frac{1}{2}\\right)^3\\)."),
] },
{ h: "Working backwards: dating", b: [
P("Living things keep topping up their carbon-14. When they die, it only decays. So the fraction left tells you how long ago they died."),
K("To find a time", ["1. \\(\\dfrac{A}{A_0} = e^{-\\lambda t}\\).", "2. Take logs: \\(\\ln\\left(\\dfrac{A}{A_0}\\right) = -\\lambda t\\).", "3. \\(t = \\dfrac{1}{\\lambda}\\ln\\left(\\dfrac{A_0}{A}\\right)\\)."]),
X("A*", "(a) Wood from a boat has 35% of the carbon-14 activity of living wood (half-life 5730 years). Find its age. (b) A smoke detector's americium-241 (half-life 432 years) has an activity of 33 kBq. Find the mass of americium. (1 year \\(= 3.16 \\times 10^7\\) s.) (c) Why is carbon dating no use for a dinosaur bone 70 million years old?", ["(a) \\(t = \\dfrac{5730}{\\ln 2}\\ln\\left(\\dfrac{1}{0.35}\\right) = 8267 \\times 1.050 = 8700\\) years.", "(b) \\(\\lambda = \\dfrac{0.693}{432 \\times 3.16 \\times 10^7} = 5.08 \\times 10^{-11}\\) s⁻¹.", "\\(N = \\dfrac{33\\,000}{5.08 \\times 10^{-11}} = 6.5 \\times 10^{14}\\). Mass \\(= 6.5 \\times 10^{14} \\times 241 \\times 1.66 \\times 10^{-27} = 2.6 \\times 10^{-10}\\) kg.", "(c) That's over 12 000 half-lives. No measurable carbon-14 is left."], "8700 years; \\(2.6 \\times 10^{-10}\\) kg; none left"),
N("An activity falls from 800 Bq to 100 Bq in 15 hours. Find the half-life in hours.", 5, "5.0 hours", "\\(\\frac{1}{8}\\) is 3 half-lives."),
C("If some modern carbon got into the wood sample, its calculated age would be", ["too great", "too small", "unaffected", "exactly half"], 1, "More carbon-14 makes it look younger."),
] } ],
sum: ["Random: can't predict which or when. Spontaneous: not affected by conditions.", "\\(A = \\lambda N\\) with \\(\\lambda\\) in s⁻¹.", "\\(N = N_0e^{-\\lambda t}\\); \\(t_{1/2} = \\frac{\\ln 2}{\\lambda}\\).", "Fraction left after \\(n\\) half-lives: \\(0.5^n\\).", "Find a time with logs. Keep the units matched."] },
});
})();
