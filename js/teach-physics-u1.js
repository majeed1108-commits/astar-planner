/* TEACH: full teaching lessons for Physics Unit 1 (WPH11), mechanics. See js/teach.js for the format.
   AI-written for this app, with every worked answer recomputed independently. Not copied from Pearson papers
   and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, ln, zig, arrowHead } = window.TEACH_KIT;
const tx = (x, y, s, cls = "", at = "start") => window.TEACH_KIT.tx(x, y, s, cls, at);
const HEAD = { c1: "pt1", c2: "pt2", c3: "pt3" };
const arr = (x1, y1, x2, y2, cls = "c2") => ln(x1, y1, x2, y2, cls) + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI).replace('class="pt2"', `class="${HEAD[cls] || "pt"}"`);
const FIG1 = `${arr(40, 140, 220, 50, "c1")}${arr(40, 140, 220, 140, "c2")}${arr(220, 140, 220, 50, "c3")}${tx(112, 84, "F", "i a1")}${tx(130, 160, "F cos θ", "a2", "middle")}${tx(228, 100, "F sin θ", "a3")}${tx(78, 134, "θ", "i")}`;
const FIG2 = `<rect x="105" y="75" width="60" height="44" class="ax shade"/>${arr(135, 97, 135, 20, "c3")}${arr(135, 97, 135, 174, "c2")}${arr(165, 97, 250, 97, "c1")}${arr(105, 97, 50, 97, "ax")}${tx(143, 26, "normal contact force", "")}${tx(143, 172, "weight", "a2")}${tx(250, 88, "tension", "a1", "end")}${tx(48, 88, "friction", "")}`;
const FIG3 = `<rect x="115" y="80" width="70" height="20" class="ax shade"/>${ln(70, 101, 230, 101, "ax")}${arr(140, 90, 140, 25, "c3")}${arr(160, 90, 160, 150, "c2")}${tx(134, 34, "push of table", "", "end")}${tx(168, 148, "pull of Earth", "a2")}${tx(150, 192, "both act on the book: NOT a pair", "", "middle")}`;
const FIG4 = `<rect x="30" y="70" width="240" height="8" class="ax shade"/>${arr(40, 128, 40, 80, "c3")}${arr(260, 128, 260, 80, "c3")}${arr(150, 78, 150, 124, "c2")}${arr(205, 25, 205, 68, "c1")}${tx(40, 144, "A", "", "middle")}${tx(260, 144, "B", "", "middle")}${tx(150, 140, "200 N", "a2", "middle")}${tx(212, 36, "600 N", "a1")}`;
window.TEACH = Object.assign(window.TEACH || {}, {
"ph-mech.0": { mins: 25,
goal: "choose and use the equations of motion, with the right signs, for anything that accelerates steadily.",
know: ["Speed is distance ÷ time.", "Rearranging formulas.", "Velocity has a direction; speed doesn't."],
parts: [
{ h: "What acceleration really means", b: [
P("An acceleration of \\(3\\text{ m s}^{-2}\\) means the velocity changes by 3 m s⁻¹ **every second**. Start at 5 m s⁻¹: after one second it's 8, then 11, then 14. That sentence is already the first equation: \\(v = u + at\\)."),
P("While it speeds up **steadily**, its average velocity is exactly halfway between the start and the end: \\(\\frac{u + v}{2}\\). Distance is average velocity × time, and that's the second equation. The other two are just these two combined, to get rid of a letter you don't know."),
K("The equations of motion (constant acceleration only)", ["\\(v = u + at\\)", "\\(s = \\dfrac{(u + v)}{2}t\\)", "\\(s = ut + \\dfrac{1}{2}at^2\\)", "\\(v^2 = u^2 + 2as\\)", "\\(s\\) displacement, \\(u\\) initial velocity, \\(v\\) final velocity, \\(a\\) acceleration, \\(t\\) time."]),
P("**How to choose**: list the three you know and the one you want. One letter is left over. Use the equation that doesn't have that letter in it."),
X("Foundation", "A train accelerates from 8.0 m s⁻¹ at 0.50 m s⁻² for 12 s. How far does it travel?", ["Know: \\(u = 8.0\\), \\(a = 0.50\\), \\(t = 12\\). Want \\(s\\). Not involved: \\(v\\).", "\\(s = ut + \\frac{1}{2}at^2 = 8.0 \\times 12 + \\frac{1}{2} \\times 0.50 \\times 12^2\\)", "\\(= 96 + 36 = 132\\) m, or 130 m to 2 significant figures."], "130 m"),
C("You know \\(u\\), \\(v\\) and \\(s\\), and want \\(a\\). Which equation?", ["\\(v = u + at\\)", "\\(s = ut + \\frac{1}{2}at^2\\)", "\\(v^2 = u^2 + 2as\\)", "\\(s = \\frac{(u + v)}{2}t\\)"], 2, "The letter that isn't involved is \\(t\\), and only this equation has no \\(t\\)."),
] },
{ h: "Signs: choose a positive direction", b: [
P("Displacement, velocity and acceleration are vectors. On a straight line, direction is just a **sign**. Choose which way is positive, write it down, and give every quantity the right sign."),
P("For a ball thrown upwards with up as positive, \\(a = -9.81\\text{ m s}^{-2}\\) for the **whole** flight. Going up it loses 9.81 m s⁻¹ each second. At the top its velocity is zero for an instant, but it's still accelerating: if it weren't, it would hang there for ever."),
W("At the highest point, \\(a = 0\\).", "At the highest point \\(v = 0\\), but \\(a\\) is still 9.81 m s⁻² downwards.", "Gravity doesn't switch off. Zero velocity isn't the same as zero acceleration."),
X("Exam", "A ball is thrown vertically upwards at 14 m s⁻¹ from a balcony 9.0 m above the ground. Calculate the speed at which it hits the ground.", ["Take up as positive. The ground is **below** the start, so \\(s = -9.0\\) m.", "\\(u = +14\\), \\(a = -9.81\\). Not involved: \\(t\\).", "\\(v^2 = 14^2 + 2(-9.81)(-9.0) = 196 + 176.6 = 372.6\\).", "\\(v = 19.3\\) m s⁻¹, so the speed is 19 m s⁻¹.", "One calculation covers the whole flight. There's no need to split it into up and down."], "19 m s⁻¹"),
N("A car braking steadily stops from 20 m s⁻¹ in 40 m. What is the size of its deceleration, in m s⁻²?", 5, "5.0 m s⁻²", "\\(0 = 20^2 + 2a \\times 40\\), so \\(a = -5.0\\)."),
] },
{ h: "Two stages, and two objects", b: [
P("If the acceleration changes, the equations stop working across the change. Split the journey into stages. The **final** velocity of one stage is the **initial** velocity of the next."),
W("A car accelerates at 2 m s⁻² then brakes at 4 m s⁻², so use the average acceleration.", "Treat each stage separately and link them with the velocity between.", "The equations are built on one constant acceleration."),
X("A*", "A lift starts from rest, accelerates at 1.2 m s⁻² for 3.0 s, moves at constant velocity for 8.0 s, then decelerates uniformly to rest over 4.5 m. Calculate (a) the total distance (b) the total time.", ["**Stage 1**: \\(v = 0 + 1.2 \\times 3.0 = 3.6\\) m s⁻¹. \\(s = \\frac{1}{2} \\times 1.2 \\times 3.0^2 = 5.4\\) m.", "**Stage 2**: \\(s = 3.6 \\times 8.0 = 28.8\\) m.", "**Stage 3**: \\(u = 3.6\\), \\(v = 0\\), \\(s = 4.5\\): \\(t = \\dfrac{2s}{u + v} = \\dfrac{9.0}{3.6} = 2.5\\) s.", "(a) \\(5.4 + 28.8 + 4.5 = 38.7\\) m, which is 39 m.", "(b) \\(3.0 + 8.0 + 2.5 = 13.5\\) s, which is 14 s to 2 significant figures."], "(a) 39 m (b) 14 s (13.5 s)"),
N("A stone is dropped from rest. How far does it fall in 1.5 s, in metres?", 11.03625, "11 m", "\\(\\frac{1}{2} \\times 9.81 \\times 1.5^2 = 11.0\\) m.", 0.01),
] } ],
sum: ["Acceleration is the change of velocity each second.", "List what you know and want; use the equation without the unused letter.", "Choose a positive direction. Displacement below the start is negative if up is positive.", "At the top: \\(v = 0\\) but \\(a = g\\) downwards.", "Different acceleration means a new stage. The equations need constant acceleration."] },

"ph-mech.1": { mins: 20,
goal: "read velocity, acceleration and displacement from motion graphs, including curved ones.",
know: ["Gradient = change in \\(y\\) ÷ change in \\(x\\).", "Areas of triangles, rectangles and trapeziums."],
parts: [
{ h: "Let the units tell you", b: [
P("You don't need to memorise what gradients and areas mean. Look at the units. On a displacement–time graph, the gradient is metres ÷ seconds: m s⁻¹, so it's **velocity**. On a velocity–time graph, the gradient is m s⁻¹ ÷ s = m s⁻²: **acceleration**. The area is m s⁻¹ × s = m: **displacement**."),
T(["Graph", "Gradient", "Area under it"], ["displacement–time", "velocity", "nothing useful"], ["velocity–time", "acceleration", "displacement"], ["acceleration–time", "nothing at this level", "change in velocity"]),
G("Velocity time graph: rises from 0 to 12 in 4 seconds, level until 10 seconds, falls to 0 at 13 seconds", "A velocity–time graph. Steep line: large acceleration. Flat line: constant velocity. The shaded area is the displacement.", { x: [0, 14], y: [0, 14], xl: "t / s", yl: "v / m s⁻¹", s: [[x => x < 4 ? 3 * x : x < 10 ? 12 : 12 - 4 * (x - 10), 0, 13, "shade"]], l: [[0, 0, 4, 12, "c1"], [4, 12, 10, 12, "c1"], [10, 12, 13, 0, "c1"]], tx: [[4, "4"], [10, "10"], [13, "13"]], ty: [[12, "12"]] }),
X("Foundation", "For this graph, find (a) the acceleration in the first 4 s (b) the deceleration at the end (c) the total displacement.", ["(a) \\(\\dfrac{12 - 0}{4} = 3.0\\) m s⁻².", "(b) \\(\\dfrac{0 - 12}{13 - 10} = -4.0\\): a deceleration of 4.0 m s⁻².", "(c) Trapezium: \\(\\frac{1}{2}(13 + 6) \\times 12 = 114\\) m."], "3.0 m s⁻²; 4.0 m s⁻²; 114 m"),
C("A displacement–time graph is a horizontal line at 20 m. What is the object doing?", ["Moving at 20 m s⁻¹", "Moving at constant velocity", "Accelerating steadily", "Staying still, 20 m from the start"], 3, "Zero gradient means zero velocity. On a velocity–time graph the same line would mean constant velocity. Always read the axes first."),
] },
{ h: "Curves: use a tangent", b: [
P("When the graph is curved, the gradient changes from moment to moment. To find it **at one instant**, draw a tangent: a straight line that just touches the curve there and has the same steepness. Make it **long**, and use a big triangle, so that reading errors matter less."),
W("Acceleration at 5 s = velocity at 5 s ÷ 5 s.", "Draw the tangent at 5 s and find **its** gradient.", "\\(v \\div t\\) is the gradient of a line from the origin to the point. That's the average acceleration since the start, not the value at 5 s."),
G("Curved velocity time graph with a tangent drawn at t = 4", "A falling object with air resistance. The tangent at t = 4 s goes through (0, 12) and (9, 30). The gradient gets smaller as drag grows.", { x: [0, 10], y: [0, 34], xl: "t / s", yl: "v / m s⁻¹", c: [[x => 28 * (1 - Math.exp(-0.3125 * x)) + 0.0 * x, "c1", 0, 10]], l: [[0, 12, 9, 29.95, "c2"]], p: [[4, 20, "", 0, 0]], tx: [[4, "4"], [9, "9"]], ty: [[12, "12"], [30, "30"]] }),
X("Exam", "Use the tangent to find the acceleration at \\(t = 4\\) s, and explain why the curve gets less steep.", ["Two far-apart points on the **tangent**: \\((0, 12)\\) and \\((9, 30)\\).", "\\(a = \\dfrac{30 - 12}{9 - 0} = 2.0\\) m s⁻².", "As the speed rises the drag increases, so the resultant force (weight − drag) decreases, and so does the acceleration."], "2.0 m s⁻²"),
] },
{ h: "Areas below the axis, and averages", b: [
P("Area **below** the time axis is displacement in the negative direction. For **displacement**, subtract it. For total **distance**, add the sizes."),
X("A*", "A trolley moves at \\(+4.0\\) m s⁻¹ and slows uniformly, reaching \\(-2.0\\) m s⁻¹ after 6.0 s. (a) Find its acceleration. (b) When is it momentarily at rest? (c) Find its displacement and the distance travelled after 6.0 s. (d) Find its average velocity and average speed.", ["(a) \\(a = \\dfrac{-2.0 - 4.0}{6.0} = -1.0\\) m s⁻².", "(b) \\(0 = 4.0 - 1.0t\\), so \\(t = 4.0\\) s.", "(c) Above the axis: \\(\\frac{1}{2} \\times 4.0 \\times 4.0 = 8.0\\) m. Below: \\(\\frac{1}{2} \\times 2.0 \\times 2.0 = 2.0\\) m.", "Displacement \\(8.0 - 2.0 = 6.0\\) m. Distance \\(8.0 + 2.0 = 10.0\\) m.", "(d) Average velocity \\(\\dfrac{6.0}{6.0} = 1.0\\) m s⁻¹. Average speed \\(\\dfrac{10.0}{6.0} = 1.7\\) m s⁻¹."], "(a) \\(-1.0\\) m s⁻² (b) 4.0 s (c) 6.0 m, 10 m (d) 1.0 m s⁻¹, 1.7 m s⁻¹"),
N("An acceleration–time graph shows a constant 2.5 m s⁻² for 4.0 s. By how much does the velocity change, in m s⁻¹?", 10, "10 m s⁻¹", "Area \\(= 2.5 \\times 4.0 = 10\\)."),
C("A ball bounces. On its velocity–time graph, what does the instant of the bounce look like?", ["A horizontal line at zero", "A nearly vertical line, from negative to positive velocity", "A smooth curve through a maximum", "A gap in the graph"], 1, "With up as positive, its velocity changes very quickly from downwards to upwards: a huge acceleration for a short time."),
] } ],
sum: ["Read the axes first; the units tell you what gradient and area mean.", "Velocity–time: gradient is acceleration, area is displacement.", "Curved graph: long tangent, big triangle.", "Area below the axis is negative displacement, but counts as positive distance.", "Average velocity uses displacement; average speed uses distance."] },

"ph-mech.2": { mins: 20,
goal: "resolve vectors into components and add vectors by calculation and by scale drawing.",
know: ["sin, cos and tan in right-angled triangles.", "Pythagoras."],
parts: [
{ h: "Direction matters", b: [
P("Walk 3 m east then 4 m north. You've walked 7 m, but you're only 5 m from where you started. Distances add like ordinary numbers; displacements don't, because they have **direction**."),
T(["Scalars (size only)", "Vectors (size and direction)"], ["distance, speed", "displacement, velocity"], ["mass, energy, time", "weight, force, acceleration"], ["temperature, power", "momentum"]),
C("Which list contains only vectors?", ["Force, mass, velocity", "Energy, momentum, weight", "Displacement, acceleration, weight", "Speed, force, momentum"], 2, "Mass, energy and speed are all scalars."),
] },
{ h: "Splitting a vector in two", b: [
P("Pull a suitcase by a strap that slopes upwards. Part of your pull drags it along and part lifts it. **Resolving** means finding those two parts. Together they have exactly the same effect as the original force."),
V(290, 170, "Force F at angle theta split into horizontal and vertical components", FIG1, "The component next to the angle uses cos; the one opposite it uses sin."),
K("Components", ["Next to the angle (you turn through the angle to reach it): \\(F\\cos\\theta\\).", "The other one: \\(F\\sin\\theta\\).", "Check: a small angle from the horizontal should give a big horizontal part."]),
W("The horizontal component is always \\(F\\cos\\theta\\).", "It's \\(F\\cos\\theta\\) only if \\(\\theta\\) is measured **from the horizontal**.", "If the angle is measured from the vertical, the horizontal part is \\(F\\sin\\theta\\). Look at where the angle is, not at the words."),
X("Foundation", "A 50 N force acts at 30° above the horizontal. Find its horizontal and vertical components.", ["Horizontal (next to the angle): \\(50\\cos 30° = 43\\) N.", "Vertical: \\(50\\sin 30° = 25\\) N.", "Check: \\(\\sqrt{43.3^2 + 25^2} = 50\\). Correct."], "43 N and 25 N"),
N("A wire pulls with 80 N at 25° to the **vertical**. What is its horizontal component, in N?", 33.8095, "34 N", "The angle is from the vertical, so the horizontal part is \\(80\\sin 25° = 34\\) N.", 0.02),
] },
{ h: "Adding vectors", b: [
P("**At right angles**: Pythagoras gives the size and \\(\\tan\\) gives the direction. **At other angles**: either resolve both into components and add those, or draw to scale. Always finish with a direction as well as a size."),
X("Exam", "A boat heads due north at 4.0 m s⁻¹ across a river flowing due east at 1.5 m s⁻¹. Find its resultant velocity.", ["Size: \\(\\sqrt{4.0^2 + 1.5^2} = \\sqrt{18.25} = 4.27\\) m s⁻¹.", "Direction: \\(\\tan\\theta = \\dfrac{1.5}{4.0}\\), so \\(\\theta = 20.6°\\) east of north.", "4.3 m s⁻¹ at 21° east of north."], "4.3 m s⁻¹, 21° east of north"),
K("Scale drawing", ["1. State a scale, such as 1 cm to 5 N.", "2. Draw the first vector. Start the second where the first **ends** (tip to tail).", "3. The resultant goes from the very start to the very end. Measure its length and its angle."]),
X("A*", "Two tugs pull a ship with forces of 30 kN and 20 kN, with an angle of 50° between the ropes. Calculate the size of the resultant force and its angle to the 30 kN rope.", ["Take the 30 kN force along the \\(x\\)-axis.", "\\(x\\): \\(30 + 20\\cos 50° = 42.86\\) kN. \\(y\\): \\(20\\sin 50° = 15.32\\) kN.", "Size: \\(\\sqrt{42.86^2 + 15.32^2} = 45.5\\) kN, which is 46 kN.", "Angle: \\(\\tan\\theta = \\dfrac{15.32}{42.86}\\), so \\(\\theta = 19.7°\\), about 20°.", "Sense check: the resultant must lie between 10 kN (opposite) and 50 kN (same direction), and it leans towards the bigger force. Good."], "46 kN at 20° to the 30 kN rope"),
C("Three forces act on an object in equilibrium. Drawn tip to tail, what do they make?", ["A straight line", "A closed triangle", "An open triangle with a gap", "Three parallel lines"], 1, "You end up where you started, so the resultant is zero."),
] } ],
sum: ["Vectors have size and direction; scalars only size.", "Component next to the angle: cos. Other: sin. Check where the angle is measured from.", "Right angles: Pythagoras and tan. Otherwise: components or scale drawing, tip to tail.", "Give a direction with every resultant.", "Equilibrium: a closed polygon of forces."] },

"ph-mech.3": { mins: 20,
goal: "solve projectile problems by treating the horizontal and vertical motions separately.",
know: ["The equations of motion.", "Resolving a velocity."],
parts: [
{ h: "Two motions at once", b: [
P("Drop one ball and, at the same instant, throw another horizontally from the same height. They land **together**. That surprises most people. Gravity only pulls downwards, so the sideways motion makes no difference to the fall, and nothing pushes or pulls sideways, so the sideways speed stays the same."),
G("Path of a ball thrown horizontally beside a ball dropped, at equal time intervals", "Positions every 0.2 s. At each moment both balls are at the same height; the thrown one (orange) also moves equal steps sideways.", { x: [-0.3, 3.9], y: [0, 3.6], h: 230, xl: "x / m", yl: "y / m", c: [[x => 3.2 - 4.905 * (x / 4) ** 2, "c2", 0, 3.2]], p: [0, .2, .4, .6, .8].flatMap(t => [[0, 3.2 - 4.905 * t * t, "", 0, 0], [4 * t, 3.2 - 4.905 * t * t, "", 0, 0]]), tx: [[0.8, "0.8"], [1.6, "1.6"], [2.4, "2.4"], [3.2, "3.2"]] }),
K("Keep two columns", ["**Horizontal**: constant velocity, so distance = \\(u_x t\\). That's the only equation you need.", "**Vertical**: acceleration \\(g\\) downwards. Use the equations of motion with \\(u_y\\).", "**Time** is the same in both. Find it in one column and use it in the other."]),
X("Foundation", "A ball rolls off a table 0.80 m high at 2.5 m s⁻¹. How far from the table does it land?", ["Vertical: \\(u_y = 0\\) (it was moving horizontally). \\(0.80 = \\frac{1}{2} \\times 9.81t^2\\), so \\(t = 0.404\\) s.", "Horizontal: \\(2.5 \\times 0.404 = 1.0\\) m."], "1.0 m"),
W("\\(0.80 = 2.5t + \\frac{1}{2} \\times 9.81t^2\\)", "\\(0.80 = 0 + \\frac{1}{2} \\times 9.81t^2\\)", "2.5 m s⁻¹ is horizontal. The initial **vertical** velocity is zero."),
C("The same ball rolls off at 5.0 m s⁻¹ instead. What happens to the time it takes to fall?", ["It halves", "It doubles", "It's multiplied by \\(\\sqrt{2}\\)", "It stays the same"], 3, "The time depends only on the height. It lands twice as far away."),
] },
{ h: "Launched at an angle", b: [
P("First step, always: resolve the launch velocity. \\(u_x = u\\cos\\theta\\) and \\(u_y = u\\sin\\theta\\) (angle from the horizontal). After that it's two columns again."),
X("Exam", "A football is kicked from level ground at 18 m s⁻¹ at 35° to the horizontal. Ignoring air resistance, find (a) the time of flight (b) the range (c) the maximum height.", ["\\(u_x = 18\\cos 35° = 14.74\\) and \\(u_y = 18\\sin 35° = 10.32\\) m s⁻¹.", "(a) Vertical, back to the ground: \\(s = 0\\), so \\(0 = 10.32t - \\frac{1}{2} \\times 9.81t^2\\) and \\(t = \\dfrac{2 \\times 10.32}{9.81} = 2.10\\) s.", "(b) \\(14.74 \\times 2.10 = 31\\) m.", "(c) At the top \\(v_y = 0\\): \\(0 = 10.32^2 - 2 \\times 9.81h\\), so \\(h = 5.4\\) m."], "2.1 s; 31 m; 5.4 m"),
W("At the top of the path the ball isn't moving.", "Only its **vertical** velocity is zero. It's still moving at \\(u_x\\).", "If it weren't moving at all at the top, it would fall straight down."),
N("A ball is launched at 20 m s⁻¹ at 60° to the horizontal. What is its speed at the highest point, in m s⁻¹?", 10, "10 m s⁻¹", "\\(u_x = 20\\cos 60° = 10\\), and that's all it has at the top."),
] },
{ h: "Landing at a different height", b: [
X("A*", "A stone is thrown from a cliff 25 m above the sea at 15 m s⁻¹, at 40° above the horizontal. Find (a) the time before it hits the sea (b) the horizontal distance (c) the speed and direction at which it hits the water.", ["Up is positive. \\(u_x = 11.49\\), \\(u_y = 9.642\\) m s⁻¹, \\(s_y = -25\\) m.", "(a) \\(v_y^2 = 9.642^2 + 2(-9.81)(-25) = 583.5\\), so \\(v_y = -24.15\\) m s⁻¹ (downwards).", "\\(t = \\dfrac{v_y - u_y}{a} = \\dfrac{-24.15 - 9.642}{-9.81} = 3.445\\) s, which is 3.4 s. (This avoids a quadratic.)", "(b) \\(11.49 \\times 3.445 = 40\\) m.", "(c) Speed \\(= \\sqrt{11.49^2 + 24.15^2} = 27\\) m s⁻¹. Angle: \\(\\tan\\theta = \\dfrac{24.15}{11.49}\\), so 65° below the horizontal."], "3.4 s; 40 m; 27 m s⁻¹ at 65° below the horizontal"),
P("**With air resistance**, a real ball doesn't go as high or as far, and the path isn't symmetrical: it comes down more steeply than it went up, because its horizontal velocity keeps falling."),
] } ],
sum: ["Horizontal and vertical motions are independent, linked only by time.", "Horizontal: constant velocity. Vertical: acceleration \\(g\\).", "Thrown horizontally: \\(u_y = 0\\).", "At an angle: resolve first. At the top, \\(v_y = 0\\) but \\(v_x\\) is unchanged.", "Final speed: combine \\(v_x\\) and \\(v_y\\) with Pythagoras."] },

"ph-mech.4": { mins: 25,
goal: "draw free-body diagrams, apply \\(\\Sigma F = ma\\), and explain terminal velocity in exam language.",
know: ["Resolving forces.", "Acceleration."],
parts: [
{ h: "Motion doesn't need a force", b: [
P("Push a book and it stops when you let go. So it's natural to think that moving things need a push to keep going. But the book stops **because of** a force: friction. Slide a puck on ice and it goes on and on. In space it would never stop."),
K("Newton's first and second laws", ["**First**: an object stays at rest or moves at constant velocity **unless a resultant force acts** on it.", "**Second**: \\(\\Sigma F = ma\\). The resultant force causes an acceleration in the same direction."]),
W("A car travelling at a constant 30 m s⁻¹ needs a driving force bigger than the resistive forces.", "The forces are **equal**. The resultant is zero.", "If the driving force were bigger, the car would be speeding up."),
C("A parachutist falls at a constant speed. What is the resultant force on them?", ["Zero", "Equal to their weight", "Slightly greater than their weight", "Downwards, but less than their weight"], 0, "Constant velocity means no acceleration, so no resultant force. Weight down equals drag up."),
] },
{ h: "Free-body diagrams", b: [
P("A free-body diagram shows **one** object on its own and every force acting **on** it. Ask: what is touching it? (Contact force, friction, tension, drag, upthrust.) Then add weight, which acts without touching."),
V(280, 190, "Free-body diagram of a box being pulled along rough ground", FIG2, "Box pulled to the right by a rope. Four forces, each labelled with its proper name. The lengths show the sizes."),
W("Labelling weight as \"gravity\", or adding an arrow for the \"resultant force\".", "Write \"weight\" or \"mg\", and draw only real forces.", "The resultant is what the real forces add up to. It isn't another one."),
X("Foundation", "A box of mass 12 kg is pulled along rough horizontal ground by a 45 N horizontal force. Friction is 21 N. Find its acceleration.", ["Resultant: \\(45 - 21 = 24\\) N.", "\\(a = \\dfrac{24}{12} = 2.0\\) m s⁻²."], "2.0 m s⁻²"),
X("Exam", "A lift of total mass 650 kg accelerates upwards at 1.4 m s⁻². Calculate the tension in the cable.", ["Weight: \\(650 \\times 9.81 = 6377\\) N.", "Accelerating upwards, so the tension is bigger: \\(T - 6377 = 650 \\times 1.4 = 910\\).", "\\(T = 7287\\) N, which is 7300 N."], "7300 N"),
N("The same lift moves **downwards** at a constant 3.0 m s⁻¹. What is the tension now, in N?", 6376.5, "6400 N", "Constant velocity: no resultant force, so \\(T = mg\\). Direction and speed don't matter.", 0.01),
] },
{ h: "Terminal velocity: a full explanation", b: [
P("This is one of the most common \"explain\" questions. Link each step to the one before with \"so\"."),
G("Velocity time graph for a falling object approaching terminal velocity", "The gradient starts at 9.81 m s⁻² and falls to zero as the object reaches its terminal velocity.", { x: [0, 11], y: [0, 36], xl: "t / s", yl: "v / m s⁻¹", c: [[x => 30 * (1 - Math.exp(-x * 9.81 / 30)), "c1", 0, 10.5]], l: [[0, 30, 10.5, 30, "asy"]], t: [[5, 33, "terminal velocity", ""]] }),
X("Exam", "Explain why a skydiver reaches a terminal velocity. (4 marks)", ["At first the only significant force is weight, **so** the skydiver accelerates at \\(g\\).", "As the speed increases, the drag increases.", "**So** the resultant force (weight − drag) decreases, and the acceleration decreases.", "Eventually drag = weight, **so** the resultant force is zero, the acceleration is zero, and the velocity is constant."], "Four linked steps"),
W("\"At terminal velocity the forces are balanced so the skydiver stops accelerating and slows down.\"", "The velocity is constant: no speeding up **and** no slowing down.", "Zero acceleration doesn't mean zero velocity."),
X("A*", "A car of mass 1400 kg has a maximum driving force of 4200 N. The total resistive force is \\(F = 1.6v^2\\) (N, with \\(v\\) in m s⁻¹). Find (a) its initial acceleration (b) its acceleration at 30 m s⁻¹ (c) its top speed.", ["(a) At \\(v = 0\\) there's no resistive force: \\(a = \\dfrac{4200}{1400} = 3.0\\) m s⁻².", "(b) \\(F = 1.6 \\times 900 = 1440\\) N. \\(a = \\dfrac{4200 - 1440}{1400} = 1.97 = 2.0\\) m s⁻².", "(c) Top speed: zero resultant, \\(1.6v^2 = 4200\\), so \\(v = \\sqrt{2625} = 51\\) m s⁻¹."], "3.0 m s⁻²; 2.0 m s⁻²; 51 m s⁻¹"),
C("A skydiver at terminal velocity opens a parachute. What is the direction of their acceleration just afterwards?", ["Downwards", "Upwards", "There's no acceleration", "Sideways"], 1, "Drag is suddenly greater than weight, so the resultant is upwards. They're still **moving** downwards, but slowing. They don't go up."),
] } ],
sum: ["No resultant force: constant velocity (which may be zero).", "\\(\\Sigma F = ma\\) uses the **resultant** force.", "Free-body diagram: one object, only the forces on it, properly named.", "Lift accelerating up: \\(T - mg = ma\\).", "Terminal velocity: speed up, drag up, resultant down, until drag = weight."] },

"ph-mech.5": { mins: 20,
goal: "use \\(W = mg\\), and plan, analyse and evaluate the free-fall experiment to find \\(g\\).",
know: ["\\(s = ut + \\frac{1}{2}at^2\\).", "Straight-line graphs: \\(y = mx + c\\)."],
parts: [
{ h: "Mass, weight and field strength", b: [
P("**Mass** tells you how much matter there is, and how hard something is to accelerate. It's the same everywhere. **Weight** is the gravitational pull on that mass, so it depends on where you are. On the Moon you'd have the same mass but about a sixth of the weight."),
K("Gravitational field strength", ["\\(g = \\dfrac{F}{m}\\): the force on each kilogram, in N kg⁻¹.", "\\(W = mg\\).", "Near the Earth's surface \\(g = 9.81\\) N kg⁻¹. Free-fall acceleration is the same number: 9.81 m s⁻²."]),
P("**Why do heavy and light objects fall together** (without air)? A 10 kg rock has 10 times the weight of a 1 kg rock, but it's also 10 times harder to accelerate. The two effects cancel: \\(a = \\dfrac{mg}{m} = g\\)."),
X("Foundation", "An astronaut's suit has a weight of 1180 N on Earth. Find its weight on Mars, where \\(g = 3.71\\) N kg⁻¹.", ["Mass: \\(\\dfrac{1180}{9.81} = 120.3\\) kg, the same on Mars.", "Weight: \\(120.3 \\times 3.71 = 446\\) N."], "446 N"),
C("Why are N kg⁻¹ and m s⁻² both correct units for \\(g\\)?", ["They're unrelated units with the same value", "Only one is correct", "kg cancels with m", "1 N = 1 kg m s⁻², so N kg⁻¹ = m s⁻²"], 3, "From \\(F = ma\\). Divide by kg and you get m s⁻²."),
] },
{ h: "Core practical 1: finding g", b: [
P("Drop a small steel ball from rest through a measured height \\(h\\) and time it. An **electromagnet** releases the ball and starts the timer; the ball hits a **trapdoor** or breaks a light gate to stop it. Change \\(h\\), repeat each time and average."),
P("With \\(u = 0\\), \\(h = \\frac{1}{2}gt^2\\). Plot \\(h\\) (up) against \\(t^2\\) (across). Compare with \\(y = mx\\): it's a straight line through the origin with gradient \\(\\frac{1}{2}g\\). So \\(g = 2 \\times\\) gradient."),
W("The gradient of \\(h\\) against \\(t^2\\) is \\(g\\).", "The gradient is \\(\\frac{1}{2}g\\). Double it.", "If you get 4.9, you've forgotten the ½."),
X("Exam", "A line of best fit on a graph of \\(h\\) against \\(t^2\\) passes through \\((0.050\\text{ s}^2, 0.24\\text{ m})\\) and \\((0.250\\text{ s}^2, 1.21\\text{ m})\\). Find \\(g\\) and the percentage difference from 9.81 m s⁻².", ["Gradient \\(= \\dfrac{1.21 - 0.24}{0.250 - 0.050} = \\dfrac{0.97}{0.200} = 4.85\\) m s⁻².", "\\(g = 2 \\times 4.85 = 9.70\\) m s⁻².", "Percentage difference: \\(\\dfrac{9.81 - 9.70}{9.81} \\times 100 = 1.1\\%\\)."], "9.70 m s⁻²; 1.1%"),
N("In the experiment a ball falls 1.00 m from rest in 0.450 s. What value of \\(g\\) does this give, in m s⁻²?", 9.8765, "9.88 m s⁻²", "\\(g = \\dfrac{2h}{t^2} = \\dfrac{2.00}{0.2025}\\).", 0.004),
] },
{ h: "Thinking about errors", b: [
P("**Random** errors scatter the points: reduce them by repeating and averaging. **Systematic** errors shift every reading the same way, so repeating doesn't help. But a graph can reveal them."),
T(["Problem", "Effect", "What to do"], ["Ball released late (magnetism lingers)", "Every time is too long by the same amount", "Use a smaller current, or put paper between the ball and the magnet"], ["Air resistance", "Falls more slowly, so \\(g\\) comes out too small", "Use a small, dense ball and smaller heights"], ["Stopwatch and reaction time", "Uncertainty of about 0.2 s", "Use electronic timing"]),
X("A*", "A student's ball is released 0.020 s after the timer starts. They measure \\(t = 0.420\\) s for \\(h = 0.785\\) m. (a) Calculate their value of \\(g\\). (b) Calculate the corrected value. (c) Explain why using larger heights would reduce the percentage effect of this error.", ["(a) \\(g = \\dfrac{2 \\times 0.785}{0.420^2} = 8.90\\) m s⁻².", "(b) True time \\(0.420 - 0.020 = 0.400\\) s: \\(g = \\dfrac{1.570}{0.1600} = 9.81\\) m s⁻².", "(c) The delay stays at 0.020 s, but the fall time is longer, so the delay is a smaller percentage of it. (Air resistance would matter more, though, so there's a limit.)"], "8.90; 9.81 m s⁻²; same error, longer time"),
C("Repeating the measurement and averaging reduces the effect of which error?", ["Random scatter in the timing", "The release delay", "Air resistance", "A ruler with a worn end"], 0, "The other three affect every reading in the same way."),
] } ],
sum: ["Mass is fixed; weight \\(W = mg\\) depends on the field.", "\\(g\\) in N kg⁻¹ and m s⁻² is the same quantity.", "Plot \\(h\\) against \\(t^2\\): gradient \\(\\frac{1}{2}g\\), so double it.", "Small dense ball, electronic timing, wide range of heights, repeats.", "Random errors average out; systematic ones don't."] },

"ph-mech.6": { mins: 15,
goal: "identify Newton's third law pairs and avoid the classic book-on-a-table trap.",
know: ["Free-body diagrams.", "Newton's first law."],
parts: [
{ h: "Forces come in pairs", b: [
P("Push a wall, and it pushes you back just as hard: that's what squashes your hand. You can't touch without being touched. Forces are **interactions** between two bodies, so there are always two of them."),
K("Newton's third law", ["If A exerts a force on B, then B exerts an **equal and opposite** force on A.", "The pair: same size, opposite directions, same **type** of force, same line, same length of time.", "Crucially, they act on **different bodies**."]),
P("**How to find the partner**: say it as a sentence and swap the names. \"The **Earth** pulls the **book** down with gravity.\" Partner: \"The **book** pulls the **Earth** up with gravity.\""),
X("Foundation", "State the third-law partner of each: (a) a foot pushes the ground backwards (b) the Earth attracts the Moon (c) a rocket pushes gas downwards.", ["(a) The ground pushes the foot forwards (friction). That's what makes you walk.", "(b) The Moon attracts the Earth with an equal gravitational force.", "(c) The gas pushes the rocket upwards. It doesn't need air to push against."], "Swap the two bodies each time"),
C("A lorry hits a small car. During the collision, which is true?", ["The lorry exerts the bigger force", "The car exerts the bigger force", "The forces are equal, but the car accelerates more", "The forces are equal, and so are the accelerations"], 2, "Equal forces act on different masses. \\(a = \\frac{F}{m}\\), so the smaller mass has the bigger acceleration."),
] },
{ h: "The book on the table", b: [
P("A book rests on a table. Its weight pulls it down and the normal contact force pushes it up. They're equal and opposite. Are they a third-law pair? **No.** Both act on the **book**."),
V(300, 210, "Book on a table showing the two forces on the book and their partners", FIG3, "These two forces are equal because the book is in equilibrium (first law), not because of the third law."),
T(["", "Third-law pair", "Balanced forces"], ["Act on", "two different bodies", "one body"], ["Type", "the same", "may be different"], ["Always equal?", "yes, always", "only in equilibrium"]),
W("The weight of the book and the normal contact force are a third-law pair.", "The partner of the weight is the book's gravitational pull on the **Earth**. The partner of the contact force is the book's push on the **table**.", "They're different types of force and act on the same body: two reasons why they can't be a pair."),
X("Exam", "Explain why the normal contact force and the weight of a book on a table are not a Newton's third law pair. (2 marks)", ["They act on the **same body** (the book); third-law forces act on different bodies.", "They're **different types** of force: one is a contact (electrostatic) force and the other is gravitational. Third-law forces are of the same type."], "Same body; different types"),
N("A book of weight 15 N is at rest on a table. With what force, in N, does the book pull the Earth upwards?", 15, "15 N", "The third-law partner of the book's weight."),
] },
{ h: "Why don't they cancel?", b: [
P("\"If the cart pulls the horse back as hard as the horse pulls the cart, how can anything move?\" Because the two forces act on **different bodies**. To decide whether the cart moves, look only at the forces **on the cart**."),
X("A*", "A person of mass 60 kg stands on scales in a lift. (a) The lift accelerates upwards at 1.5 m s⁻². Calculate the reading in newtons. (b) Identify the force that the scales actually measure, and its third-law partner. (c) Is the partner equal to the person's weight here? Explain.", ["(a) On the person: \\(R - 60 \\times 9.81 = 60 \\times 1.5\\), so \\(R = 588.6 + 90 = 679\\) N, about 680 N.", "(b) The scales respond to the push of the **person on the scales**. Its partner is the push of the **scales on the person**, \\(R\\). They're equal by the third law.", "(c) No. \\(R\\) is 680 N but the weight is 590 N. They'd only be equal in equilibrium. The third law still holds exactly, because it's about the two contact forces."], "680 N; contact forces equal; not equal to weight"),
C("A skater pushes a wall and moves backwards. Which force accelerates the skater?", ["The skater's push on the wall", "The wall's push on the skater", "The resultant of the two forces", "The skater's weight"], 1, "Only a force **on** the skater can accelerate the skater."),
] } ],
sum: ["A on B and B on A: equal, opposite, same type, different bodies.", "Find the partner by swapping the names in the sentence.", "Weight and normal contact force aren't a pair: same body, different types.", "A pair never cancels, because the forces act on different bodies.", "Third-law forces are equal even when things accelerate."] },

"ph-mech.7": { mins: 20,
goal: "use conservation of momentum, with signs, for collisions, explosions and recoil, and explain why it works.",
know: ["Velocity as a vector with a sign.", "Newton's second and third laws."],
parts: [
{ h: "How hard is it to stop?", b: [
P("A slow lorry and a fast cricket ball are both hard to stop: one because of its mass, one because of its velocity. **Momentum** combines them: \\(p = mv\\), in kg m s⁻¹. It has direction, so on a line it has a **sign**."),
K("Conservation of momentum", ["In a closed system (no external resultant force), **total momentum before = total momentum after**.", "\\(m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2\\)"]),
P("**Why?** During a collision A pushes B and B pushes A, equally and oppositely (third law), for the same time. So whatever momentum one gains, the other loses. The total can't change."),
X("Foundation", "A 1200 kg car moving at 15 m s⁻¹ hits a stationary 800 kg car and they stick together. Find their common velocity.", ["Before: \\(1200 \\times 15 + 0 = 18\\,000\\) kg m s⁻¹.", "After: \\((1200 + 800)v = 2000v\\).", "\\(v = 9.0\\) m s⁻¹, in the original direction."], "9.0 m s⁻¹"),
N("What is the size of the momentum of a 0.16 kg ball moving at 35 m s⁻¹, in kg m s⁻¹?", 5.6, "5.6 kg m s⁻¹", "\\(0.16 \\times 35\\)."),
] },
{ h: "Signs, signs, signs", b: [
W("Two trolleys head towards each other. Total momentum = \\(2 \\times 3 + 1 \\times 4 = 10\\).", "\\(2 \\times 3 + 1 \\times (-4) = 2\\) kg m s⁻¹", "They move in opposite directions, so one momentum is negative."),
X("Exam", "Trolley A (2.0 kg) moves right at 3.0 m s⁻¹. Trolley B (1.0 kg) moves left at 4.0 m s⁻¹. After they collide, B moves right at 2.0 m s⁻¹. Find the velocity of A.", ["Right is positive. Before: \\(2.0 \\times 3.0 + 1.0 \\times (-4.0) = 2.0\\).", "After: \\(2.0v + 1.0 \\times 2.0\\).", "\\(2.0 = 2.0v + 2.0\\), so \\(v = 0\\): A stops."], "A is at rest"),
C("A ball of momentum \\(+4\\) kg m s⁻¹ hits a wall and bounces back with momentum \\(-3\\) kg m s⁻¹. What is its **change** in momentum?", ["\\(+1\\) kg m s⁻¹", "\\(-1\\) kg m s⁻¹", "\\(+7\\) kg m s⁻¹", "\\(-7\\) kg m s⁻¹"], 3, "Final − initial \\(= -3 - 4 = -7\\). Bouncing changes momentum more than stopping does."),
W("Momentum isn't conserved when a ball bounces off a wall, because the ball's momentum changes.", "The **total** momentum of the ball and the wall (with the Earth) is conserved.", "The ball alone isn't a closed system. The Earth gains \\(+7\\) kg m s⁻¹, but it's so massive that you'd never notice."),
] },
{ h: "Explosions and recoil", b: [
P("If everything starts at rest, the total is zero, and it must **stay** zero. So the pieces fly apart with equal and opposite momenta. The lighter piece goes faster."),
X("Exam", "A 3.5 kg rifle fires a 0.010 kg bullet at 420 m s⁻¹. Find the recoil speed of the rifle.", ["Before: 0.", "After: \\(0.010 \\times 420 + 3.5v = 0\\).", "\\(v = -\\dfrac{4.2}{3.5} = -1.2\\) m s⁻¹.", "1.2 m s⁻¹, opposite to the bullet."], "1.2 m s⁻¹ backwards"),
X("A*", "A 5.0 kg firework shell moves horizontally at 12 m s⁻¹ when it explodes into two pieces. A 2.0 kg piece carries on in the same direction at 30 m s⁻¹. (a) Find the velocity of the other piece. (b) Show that kinetic energy has increased, and say where it came from. (c) Explain why momentum is conserved even though energy was released.", ["(a) Before: \\(5.0 \\times 12 = 60\\). After: \\(2.0 \\times 30 + 3.0v\\). So \\(3.0v = 0\\): the 3.0 kg piece is momentarily at rest.", "(b) Before: \\(\\frac{1}{2} \\times 5.0 \\times 12^2 = 360\\) J. After: \\(\\frac{1}{2} \\times 2.0 \\times 30^2 = 900\\) J. An increase of 540 J, from the chemical energy of the explosive.", "(c) The forces of the explosion are **internal**: equal and opposite on the two pieces for the same time. They can't change the total momentum."], "(a) 0 (b) 360 J to 900 J (c) internal forces"),
N("A 60 kg skater and a 40 kg skater, both at rest, push apart. The 60 kg one moves at 1.8 m s⁻¹. What is the speed of the other, in m s⁻¹?", 2.7, "2.7 m s⁻¹", "\\(60 \\times 1.8 = 40v\\)."),
] } ],
sum: ["\\(p = mv\\) is a vector: give it a sign.", "Total momentum is conserved if there's no external resultant force.", "It follows from the third law: equal, opposite forces for the same time.", "Stuck together: use the combined mass.", "From rest: equal and opposite momenta, and the lighter piece is faster."] },

"ph-mech.8": { mins: 20,
goal: "calculate moments, including angled forces, and solve equilibrium problems with beams.",
know: ["Force and weight.", "Resolving."],
parts: [
{ h: "Turning effect", b: [
P("Try to close a door by pushing near the hinge. It's hard. Push at the handle and it's easy. A force's turning effect depends on **how far** from the pivot it acts."),
K("Moment of a force", ["moment = force × **perpendicular** distance from the point to the line of action of the force", "Unit: N m. Say whether it's clockwise or anticlockwise."]),
P("\"Perpendicular\" matters. Push a door straight towards its hinge and nothing turns, no matter how hard you push. At angle \\(\\theta\\) to the door only \\(F\\sin\\theta\\) turns it, so the moment is \\(Fd\\sin\\theta\\)."),
X("Foundation", "A 25 N force acts on the end of a 0.30 m spanner. Find its moment when the force is (a) at 90° to the spanner (b) at 60° to the spanner.", ["(a) \\(25 \\times 0.30 = 7.5\\) N m.", "(b) \\(25 \\times 0.30 \\times \\sin 60° = 6.5\\) N m."], "7.5 N m; 6.5 N m"),
W("Moment = force × the length of the lever, whatever the angle.", "Use the perpendicular distance, or the perpendicular component.", "The full length only works when the force is at 90°."),
C("The unit N m is also equal to a joule. Why do we give moments in N m, not J?", ["Because moments are always small", "A moment isn't an energy: its distance is perpendicular to the force, not along it", "The joule is only for heat", "There's no reason"], 1, "Work uses the distance moved **along** the force. Keep N m for moments."),
] },
{ h: "The principle of moments", b: [
K("Equilibrium needs two things", ["1. **No resultant force**: up = down, left = right.", "2. **No resultant moment**: the **sum of** the clockwise moments about **any point** = the **sum of** the anticlockwise moments about the **same point**."]),
P("**Centre of gravity**: the single point where you can imagine the whole weight acting. For a uniform beam it's the middle."),
V(300, 150, "Uniform plank resting on two supports A and B with a person standing on it", FIG4, "A uniform 4.0 m plank of weight 200 N, supported at its ends A and B. A 600 N person stands 1.0 m from B."),
X("Exam", "Find the force from each support.", ["Take moments about A, so the unknown force at A drops out.", "Clockwise: \\(200 \\times 2.0 + 600 \\times 3.0 = 2200\\) N m.", "Anticlockwise: \\(F_B \\times 4.0\\). So \\(F_B = 550\\) N.", "Up = down: \\(F_A + 550 = 800\\), so \\(F_A = 250\\) N.", "Sense check: the person is nearer B, so B pushes harder. Good."], "A: 250 N, B: 550 N"),
W("Leaving out the plank's own weight.", "Include it, acting at the centre of gravity.", "\"Uniform\" in the question is telling you where to put the weight. \"Light\" would mean ignore it."),
N("A uniform 2.0 m ruler balances on a pivot 0.80 m from one end, with a 3.0 N weight hung at that end. What is the weight of the ruler, in N?", 12, "12 N", "Its centre is 1.0 m along, so 0.20 m from the pivot. \\(3.0 \\times 0.80 = W \\times 0.20\\)."),
] },
{ h: "Angled forces", b: [
X("A*", "A uniform horizontal shop sign of length 1.6 m and weight 90 N is hinged to a wall at one end. A wire from the other end goes up to the wall at 35° to the sign. Find (a) the tension in the wire (b) the horizontal and vertical forces from the hinge.", ["(a) Moments about the hinge (the hinge forces drop out): clockwise \\(90 \\times 0.80 = 72\\) N m.", "Anticlockwise: \\(T\\sin 35° \\times 1.6\\).", "\\(T = \\dfrac{72}{1.6\\sin 35°} = 78.5\\) N, about 78 N.", "(b) Horizontal: the wire pulls towards the wall with \\(78.5\\cos 35° = 64\\) N, so the hinge pushes outwards with 64 N.", "Vertical: \\(78.5\\sin 35° = 45\\) N up from the wire, so the hinge supplies \\(90 - 45 = 45\\) N up."], "(a) 78 N (b) 64 N away from the wall, 45 N upwards"),
C("To find an unknown force at one end of a beam, about which point is it best to take moments?", ["The centre of gravity", "The point where that force acts", "The point where the **other** unknown force acts", "Any point: it makes no difference to the work"], 2, "Any point gives a correct equation, but this one removes the other unknown."),
] } ],
sum: ["Moment = force × perpendicular distance; at an angle, \\(Fd\\sin\\theta\\).", "State the principle with \"sum of\" and \"about the same point\".", "Equilibrium: no resultant force and no resultant moment.", "Uniform: weight acts at the middle. Don't leave it out.", "Take moments about an unknown force to remove it."] },

"ph-mech.9": { mins: 20,
goal: "calculate work done, kinetic energy and gravitational potential energy, and say what each really measures.",
know: ["\\(F = ma\\) and the equations of motion.", "Resolving forces."],
parts: [
{ h: "Work: force that gets somewhere", b: [
P("In physics, **work** is done when a force moves something, and it measures the energy transferred. Hold a heavy bag still for an hour: you get tired, but you do no work on the bag, because it doesn't move."),
K("Work done", ["\\(\\Delta W = F\\Delta s\\), with \\(\\Delta s\\) the distance moved **in the direction of the force**.", "At an angle: \\(\\Delta W = F\\Delta s\\cos\\theta\\).", "1 J = 1 N m."]),
X("Foundation", "A child pulls a sledge 40 m with a force of 30 N at 25° to the horizontal. Find the work done by the pull.", ["Only the part of the force along the ground counts: \\(30\\cos 25° = 27.2\\) N.", "\\(27.2 \\times 40 = 1090\\) J, about 1100 J."], "1100 J"),
W("The normal contact force from the ground does work on the sledge, because the sledge moves.", "It does **no** work.", "The force is vertical and the movement is horizontal: \\(\\cos 90° = 0\\)."),
P("If the force varies, find the **area** under a force–displacement graph."),
N("The force on a cart falls uniformly from 60 N to 0 over 5.0 m. How much work is done, in J?", 150, "150 J", "Triangle: \\(\\frac{1}{2} \\times 60 \\times 5.0\\)."),
] },
{ h: "Kinetic energy: where the half comes from", b: [
P("Push an object of mass \\(m\\) from rest to speed \\(v\\). Work \\(= Fs = mas\\). From \\(v^2 = 2as\\), \\(as = \\frac{v^2}{2}\\). So the work done is \\(\\frac{1}{2}mv^2\\). That's the energy it now has because it's moving."),
W("Doubling the speed doubles the kinetic energy.", "It makes it **four** times bigger.", "\\(v\\) is squared. That's why the braking distance at 60 mph is four times that at 30 mph, for the same braking force."),
X("Exam", "A 1500 kg car brakes from 28 m s⁻¹ to 12 m s⁻¹ over 64 m. Calculate the average braking force.", ["Loss of KE: \\(\\frac{1}{2} \\times 1500 \\times (28^2 - 12^2) = 750 \\times 640 = 480\\,000\\) J.", "Work done by the brakes = loss of KE: \\(F \\times 64 = 480\\,000\\).", "\\(F = 7500\\) N."], "7500 N"),
W("Change in KE \\(= \\frac{1}{2}m(28 - 12)^2\\)", "\\(\\frac{1}{2}m(28^2 - 12^2)\\)", "Square each speed first, then subtract. \\(16^2 = 256\\), but the correct figure is 640."),
C("A car and a van have the same kinetic energy. The van has four times the mass. How do their speeds compare?", ["The van's is a quarter of the car's", "They're equal", "The van's is twice the car's", "The van's is half the car's"], 3, "\\(\\frac{1}{2}mv^2\\) is the same, so 4 times the mass needs \\(\\frac{1}{4}\\) of \\(v^2\\): half of \\(v\\)."),
] },
{ h: "Gravitational potential energy", b: [
P("To lift something steadily you push with a force equal to its weight, \\(mg\\), through a height \\(\\Delta h\\). The work done, \\(mg\\Delta h\\), is stored as gravitational potential energy. Only the **vertical** height counts: a gentle slope needs less force but over a longer distance."),
X("Foundation", "A 70 kg walker climbs 250 m along a path that slopes at 12° to the horizontal. Find the gain in GPE.", ["Height gained: \\(250\\sin 12° = 52.0\\) m.", "\\(70 \\times 9.81 \\times 52.0 = 3.6 \\times 10^4\\) J."], "\\(3.6 \\times 10^4\\) J"),
X("A*", "A 20 kg crate is pushed 6.0 m up a slope at 30° to the horizontal, by a force of 160 N parallel to the slope. It starts from rest and reaches 2.5 m s⁻¹. Find (a) the work done by the push (b) the gain in GPE and in KE (c) the frictional force.", ["(a) \\(160 \\times 6.0 = 960\\) J.", "(b) GPE: \\(20 \\times 9.81 \\times 6.0\\sin 30° = 588.6\\) J. KE: \\(\\frac{1}{2} \\times 20 \\times 2.5^2 = 62.5\\) J.", "(c) The rest is work against friction: \\(960 - 588.6 - 62.5 = 308.9\\) J.", "\\(F = \\dfrac{308.9}{6.0} = 51\\) N."], "960 J; 590 J and 63 J; 51 N"),
N("How much GPE, in J, does a 0.50 kg ball lose when it falls 8.0 m?", 39.24, "39 J", "\\(0.50 \\times 9.81 \\times 8.0\\).", 0.01),
] } ],
sum: ["Work \\(= F\\Delta s\\cos\\theta\\): energy transferred by a force.", "A force at right angles to the motion does no work.", "\\(E_k = \\frac{1}{2}mv^2\\). Square the speeds before subtracting.", "\\(\\Delta E_{grav} = mg\\Delta h\\) uses vertical height.", "Area under force–displacement = work done."] },

"ph-mech.10": { mins: 15,
goal: "use energy conservation with and without friction, and know when it beats the equations of motion.",
know: ["Kinetic and gravitational potential energy.", "Work done = force × distance."],
parts: [
{ h: "Energy accounting", b: [
P("Energy is like money in a closed shop: it can move between tills, but the total never changes. If one store goes down by 50 J, others go up by exactly 50 J."),
K("Conservation of energy", ["Energy can't be created or destroyed, only transferred from one store to another.", "No friction: loss of GPE = gain in KE.", "With friction: loss of GPE = gain in KE **+ work done against resistive forces**."]),
P("**When should you use it?** When you know heights and speeds and don't care about time. And you **must** use it for curved paths, where the acceleration keeps changing, so the equations of motion don't apply."),
X("Foundation", "A roller coaster car starts from rest and drops 30 m along a curved track. Ignoring friction, find its speed at the bottom.", ["\\(mg\\Delta h = \\frac{1}{2}mv^2\\). The mass cancels.", "\\(v = \\sqrt{2 \\times 9.81 \\times 30} = 24\\) m s⁻¹.", "The shape of the track makes no difference."], "24 m s⁻¹"),
C("Two children, 20 kg and 40 kg, slide from rest down the same frictionless slide. How do their speeds at the bottom compare?", ["They're the same", "The heavier child is twice as fast", "The heavier child is \\(\\sqrt{2}\\) times as fast", "The lighter child is faster"], 0, "Mass cancels. The heavier child has twice the energy, but twice the mass to move."),
] },
{ h: "Starting speeds and friction", b: [
W("A skier already moving at 5 m s⁻¹ drops 20 m, so \\(\\frac{1}{2}mv^2 = mg \\times 20\\).", "\\(\\frac{1}{2}mv^2 - \\frac{1}{2}m \\times 5^2 = mg \\times 20\\)", "GPE lost equals the **gain** in KE. Don't forget what it had already."),
X("Exam", "A 65 kg skier moving at 5.0 m s⁻¹ goes down a slope, dropping 20 m vertically over a distance of 85 m. At the bottom the speed is 16 m s⁻¹. Find the average resistive force.", ["GPE lost: \\(65 \\times 9.81 \\times 20 = 12\\,753\\) J.", "KE gained: \\(\\frac{1}{2} \\times 65 \\times (16^2 - 5.0^2) = 7507.5\\) J.", "Work against resistance: \\(12\\,753 - 7507.5 = 5245.5\\) J.", "\\(F = \\dfrac{5245.5}{85} = 62\\) N. Use the distance **along the slope** here."], "62 N"),
N("A ball is thrown upwards at 12 m s⁻¹. Use energy to find how high it goes, in metres.", 7.3394, "7.3 m", "\\(h = \\dfrac{v^2}{2g} = \\dfrac{144}{19.62}\\).", 0.01),
] },
{ h: "Chains of transfers", b: [
P("In harder questions, some stages conserve mechanical energy and others don't. During a collision, some kinetic energy is usually transferred to heat and sound, so use **momentum** for the collision and **energy** before or after it."),
X("A*", "A 0.020 kg pellet moving at 180 m s⁻¹ embeds in a 1.18 kg block hanging at rest on long strings. (a) Find the speed just after impact. (b) Find the height to which the block rises. (c) Find the percentage of the pellet's kinetic energy transferred to other stores in the impact.", ["(a) **Momentum** (kinetic energy isn't conserved here): \\(0.020 \\times 180 = 1.20v\\), so \\(v = 3.0\\) m s⁻¹.", "(b) **Energy** from then on: \\(h = \\dfrac{v^2}{2g} = \\dfrac{9.0}{19.62} = 0.46\\) m.", "(c) Before: \\(\\frac{1}{2} \\times 0.020 \\times 180^2 = 324\\) J. After: \\(\\frac{1}{2} \\times 1.20 \\times 3.0^2 = 5.4\\) J.", "Transferred: \\(\\dfrac{324 - 5.4}{324} \\times 100 = 98\\%\\), mostly to thermal energy."], "3.0 m s⁻¹; 0.46 m; 98%"),
W("Setting the pellet's 324 J equal to \\(mgh\\) for the block.", "Find the speed just after impact first, using momentum.", "That would give a height of 27.5 m. Almost all the energy heats the block and pellet instead."),
C("A pendulum swings, and each swing is slightly lower than the last. Where has the energy gone?", ["It has been destroyed", "To the thermal energy of the air and the pivot", "To the gravitational field", "It has turned into momentum"], 1, "Work is done against air resistance and friction, so the surroundings become very slightly warmer. The total is unchanged."),
] } ],
sum: ["Total energy of a closed system is constant.", "Loss of GPE = gain in KE + work against resistance.", "Include any kinetic energy it starts with.", "Use energy for curved paths. Height is vertical; resistive work uses distance along the path.", "Collisions: momentum first, then energy."] },

"ph-mech.11": { mins: 15,
goal: "calculate power and efficiency, and use \\(P = Fv\\) for vehicles and motors.",
know: ["Work and energy.", "Percentages."],
parts: [
{ h: "How quickly?", b: [
P("Two people carry identical boxes upstairs. One runs, the other walks. They do the same **work**, but the runner does it in less time, so has more **power**. Power is the rate of transferring energy: 1 W is 1 J every second."),
K("Power", ["\\(P = \\dfrac{E}{t} = \\dfrac{W}{t}\\)", "For a force moving something at velocity \\(v\\): \\(P = Fv\\), because \\(\\dfrac{Fs}{t} = F \\times \\dfrac{s}{t}\\)."]),
X("Foundation", "A crane lifts a 400 kg load 15 m in 24 s at a steady speed. Find its useful power.", ["Energy: \\(400 \\times 9.81 \\times 15 = 58\\,860\\) J.", "\\(P = \\dfrac{58\\,860}{24} = 2450\\) W, or 2.5 kW."], "2.5 kW"),
W("A more powerful motor does more work.", "It does work **more quickly**.", "A weak motor can do just as much work. It just takes longer."),
N("A car moves at a steady 25 m s⁻¹ against resistive forces of 800 N. What is its useful power, in kW?", 20, "20 kW", "\\(800 \\times 25 = 20\\,000\\) W. At a steady speed the driving force equals the resistance."),
] },
{ h: "Efficiency", b: [
K("Efficiency", ["efficiency \\(= \\dfrac{\\text{useful output energy}}{\\text{total input energy}} = \\dfrac{\\text{useful output power}}{\\text{total input power}}\\)", "Multiply by 100 for a percentage. It can never be more than 100%."]),
P("Total input = useful output + wasted. If you know two of them you know the third. Ask \"what was it **for**?\" That's the useful part."),
X("Exam", "An electric motor with an input power of 650 W lifts a 75 kg load at a steady 0.55 m s⁻¹. Calculate its efficiency and the power wasted.", ["Useful: \\(P = Fv = 75 \\times 9.81 \\times 0.55 = 404.7\\) W.", "Efficiency: \\(\\dfrac{404.7}{650} = 0.62\\), or 62%.", "Wasted: \\(650 - 405 = 245\\) W, mostly as heat."], "62%; about 245 W"),
W("Efficiency \\(= \\dfrac{650}{405} = 1.6\\)", "\\(\\dfrac{405}{650} = 0.62\\)", "An efficiency bigger than 1 means you've created energy. Turn it over."),
C("A lamp takes in 12 J and gives out 9 J of light. Which is its efficiency?", ["25%", "33%", "75%", "133%"], 2, "\\(\\frac{9}{12} = 0.75\\). The other 3 J is wasted."),
] },
{ h: "Vehicles at top speed", b: [
P("At a fixed power, \\(F = \\dfrac{P}{v}\\): the faster you go, the **smaller** the driving force. Meanwhile resistance grows. When they're equal, that's top speed."),
X("A*", "A 1300 kg car has a useful output power of 65 kW. (a) Find the driving force and the acceleration at 20 m s⁻¹, where resistive forces are 650 N. (b) The car climbs a hill at 5.0° to the horizontal at a steady 20 m s⁻¹ with the same resistive forces. What power is needed? (c) Explain why its acceleration falls as it goes faster, at constant power on a level road.", ["(a) \\(F = \\dfrac{65\\,000}{20} = 3250\\) N. \\(a = \\dfrac{3250 - 650}{1300} = 2.0\\) m s⁻².", "(b) Force needed: resistance + the component of weight down the slope \\(= 650 + 1300 \\times 9.81\\sin 5.0° = 650 + 1111 = 1761\\) N.", "\\(P = 1761 \\times 20 = 3.5 \\times 10^4\\) W.", "(c) Since \\(F = \\dfrac{P}{v}\\), the driving force decreases as \\(v\\) increases, while the drag increases. So the resultant force, and the acceleration, decrease."], "(a) 3250 N, 2.0 m s⁻² (b) 35 kW"),
N("A cyclist with a useful power of 240 W rides at a steady 8.0 m s⁻¹. What is the total resistive force, in N?", 30, "30 N", "\\(F = \\frac{P}{v} = \\frac{240}{8.0}\\)."),
] } ],
sum: ["Power is energy transferred per second; 1 W = 1 J s⁻¹.", "\\(P = Fv\\) for a force moving something at velocity \\(v\\).", "Efficiency = useful output ÷ total input, never above 1.", "Input = useful + wasted.", "At constant power, driving force falls as speed rises."] },
});
})();
