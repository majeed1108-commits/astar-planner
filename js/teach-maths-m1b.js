/* TEACH: full teaching lessons for Mechanics 1 (WME01), part 2: forces, friction, momentum, statics
   and moments. See js/teach.js for the format. AI-written for this app, with every worked answer
   recomputed independently. Not copied from Pearson papers and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, tx, ln, zig, arrowHead } = window.TEACH_KIT;
const arr = (x1, y1, x2, y2, cls = "c2") => ln(x1, y1, x2, y2, cls) + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI);
const dot = (x, y, r = 5) => `<circle class="pt" cx="${x}" cy="${y}" r="${r}"/>`;
// Slope at angle a (degrees) with a block part-way up; f = [[length, direction in degrees (0 = up the slope, 90 = away from it), label, label dx, dy]]
const slope = (label, cap, a, f, name = "θ") => {
  const r = a * Math.PI / 180, L0 = 330, bx = 40, by = 220, ex = bx + L0 * Math.cos(r), ey = by - L0 * Math.sin(r);
  const cx = bx + 0.55 * L0 * Math.cos(r), cy = by - 0.55 * L0 * Math.sin(r);
  let s = zig([[bx, by], [ex, by], [ex, ey], [bx, by]], "ax") + ln(bx, by, ex, ey, "c1") + tx(bx + 52, by - 9, name, "i") + dot(cx, cy, 6);
  f.forEach(([len, dir, lab, dx = 0, dy = 0, vert]) => { const q = vert ? -Math.PI / 2 : r + dir * Math.PI / 180; const x = cx + len * Math.cos(q), y = cy - len * Math.sin(q); s += arr(cx, cy, +x.toFixed(1), +y.toFixed(1)) + tx(+(x + dx).toFixed(1), +(y + dy).toFixed(1), lab); });
  return V(400, 250, label, s, cap);
};
window.TEACH = Object.assign(window.TEACH || {}, {
"ma-m1-dyn.0": { mins: 25,
goal: "explain Newton's three laws, draw a correct force diagram, and turn it into an equation of motion for cars, lifts and hanging loads.",
know: ["Weight \\(= mg\\), with \\(g = 9.8\\) m s⁻².", "The constant acceleration equations.", "Choosing a positive direction."],
parts: [
{ h: "Forces change motion; they don't keep it going", b: [
P("Push a book across a table and let go: it stops. So it feels as if motion needs a force. But on ice the same book glides much further. What stops the book is a force too, friction. Take every force away and it would glide forever in a straight line."),
P("That's Newton's **first law**: with no **resultant** force, an object stays at rest or keeps moving at constant velocity. So \"moving at constant speed in a straight line\" is a hint that the forces **balance**."),
P("The **second law** says what an unbalanced force does: resultant force \\(= ma\\). Twice the force, twice the acceleration. Twice the mass, half the acceleration."),
K("Newton's laws", ["1. No resultant force: constant velocity (or at rest).", "2. Resultant force \\(= ma\\).", "3. If \\(A\\) pushes \\(B\\), then \\(B\\) pushes \\(A\\) just as hard in the opposite direction."]),
W("A car moving at a steady 30 m s⁻¹ must have a resultant force forwards.", "The resultant is zero: the driving force equals the resistance.", "A resultant force would make it speed up. Steady speed in a straight line means balanced forces."),
C("A parachutist falls at a constant 5 m s⁻¹. Their weight is 800 N. What is the upward force on them?", ["0 N", "800 N", "Less than 800 N", "More than 800 N"], 1, "Constant velocity means no resultant force, so the upward force balances the weight exactly."),
] },
{ h: "The force diagram and the equation", b: [
P("Draw the object as a dot, and every force as an arrow **on it**. Ask two questions: what does gravity do (weight \\(mg\\) down), and what is **touching** it (a surface gives a normal reaction \\(R\\); a string gives a tension \\(T\\); an engine, a push; resistance)?"),
P("Then pick the direction of the acceleration and write **(forces that way) − (forces against) = ma**. At right angles to the motion, the forces balance."),
X("Foundation", "A car of mass 1100 kg has a driving force of 2900 N and faces a resistance of 700 N. Find its acceleration, and the distance it takes to go from 12 m s⁻¹ to 20 m s⁻¹.", ["Forwards: \\(2900 - 700 = 1100a\\), so \\(a = 2\\) m s⁻².", "Acceleration is the bridge between forces and motion. Now use it: \\(20^2 = 12^2 + 2 \\times 2 \\times s\\).", "\\(400 - 144 = 4s\\), so \\(s = 64\\) m."], "2 m s⁻², 64 m"),
N("A 0.6 kg toy is pulled along a smooth floor by a horizontal force of 1.5 N. Find its acceleration in m s⁻².", 2.5, "\\(2.5\\)", "\\(1.5 = 0.6a\\). The weight and the reaction are vertical and cancel, so they don't appear."),
] },
{ h: "Vertical motion: lifts and cables", b: [
P("When something moves vertically, its weight is always in the equation. Stand in a lift as it starts going up: you feel heavier. To accelerate you upwards, the floor must push harder than your weight. As the lift slows near the top, you feel lighter."),
V(300, 220, "Force diagram: reaction R up, weight mg down, acceleration a upwards", dot(130, 115, 6) + arr(130, 115, 130, 25) + arr(130, 115, 130, 195) + tx(146, 40, "R", "i") + tx(152, 190, "mg", "i") + arr(220, 150, 220, 80, "c3") + tx(238, 112, "a", "i"), "A person in a lift accelerating upwards: R is bigger than mg, and R − mg = ma."),
X("Exam", "A lift of mass 600 kg carries a crate of mass 90 kg. It moves upwards and **decelerates** at 1.2 m s⁻². Find the tension in the cable, and the force of the lift floor on the crate.", ["Up positive. Decelerating while going up means \\(a = -1.2\\).", "Lift and crate together (mass 690 kg): \\(T - 690g = 690 \\times (-1.2)\\).", "\\(T = 690(9.8 - 1.2) = 5934\\) N, which is 5930 N (3 s.f.).", "Crate alone: \\(R - 90g = 90 \\times (-1.2)\\), so \\(R = 90 \\times 8.6 = 774\\) N."], "5930 N; 774 N"),
W("For the force on the crate, use the cable's tension.", "The cable doesn't touch the crate. Only the floor and gravity act on it.", "Use one object at a time, and only the forces acting on **that** object."),
X("A*", "A load of mass 40 kg is raised from rest by a rope. The rope breaks if its tension exceeds 500 N. Find the least time in which the load can be raised 12 m, if it may still be moving at the top.", ["Greatest acceleration comes from the greatest tension: \\(500 - 40g = 40a\\).", "\\(500 - 392 = 108\\), so \\(a = 2.7\\) m s⁻².", "\\(s = ut + \\frac{1}{2}at^2\\): \\(12 = \\frac{1}{2} \\times 2.7t^2\\), so \\(t^2 = 8.888\\ldots\\)", "\\(t = 2.98\\) s."], "2.98 s"),
N("A 5 kg bucket is lowered on a rope with downward acceleration 1.8 m s⁻². Find the tension in N.", 40, "\\(40\\)", "Down positive: \\(5g - T = 5 \\times 1.8\\), so \\(T = 49 - 9 = 40\\) N."),
] } ],
sum: ["No resultant force means constant velocity, not \"no motion\".", "Draw the forces **on** the object: gravity, plus whatever touches it.", "(Forces with the acceleration) − (forces against) \\(= ma\\).", "Vertical equations always include \\(mg\\). Lift going up faster: \\(R > mg\\). Slowing on the way up: \\(R < mg\\).", "Acceleration links the force equation to the motion equations."] },

"ma-m1-dyn.1": { mins: 30,
goal: "write an equation for each connected object, find accelerations and tensions, and deal with pulleys, towbars and strings that break or go slack.",
know: ["Resultant force \\(= ma\\) for a single object.", "Simultaneous equations.", "What \"light\", \"inextensible\" and \"smooth\" allow you to assume."],
parts: [
{ h: "Two objects, one acceleration", b: [
P("A car pulls a trailer. They're joined, so they speed up together: same \\(a\\). The towbar pulls the trailer **forwards** with a tension \\(T\\), and by the third law pulls the car **backwards** with the same \\(T\\)."),
P("You have a choice of three equations: the car, the trailer, or both together. In the \"both together\" one, the tension disappears, because the two pulls are equal and opposite and inside the system."),
K("Connected objects", ["Whole system: find \\(a\\) (no \\(T\\)).", "Then one object on its own: find \\(T\\). Choose the one with fewer forces."]),
X("Foundation", "A car of mass 1200 kg tows a trailer of mass 600 kg. The driving force is 3100 N. Resistances are 250 N on the car and 150 N on the trailer. Find the acceleration and the tension in the towbar.", ["Whole system: \\(3100 - 250 - 150 = 1800a\\), so \\(a = 1.5\\) m s⁻².", "Trailer: \\(T - 150 = 600 \\times 1.5\\), so \\(T = 1050\\) N.", "Check with the car: \\(3100 - 250 - 1050 = 1800 = 1200 \\times 1.5\\). Correct."], "1.5 m s⁻², 1050 N"),
W("Whole system: \\(3100 - 400 - T = 1800a\\).", "Leave \\(T\\) out when you treat both as one object.", "The towbar pulls the trailer forwards and the car backwards equally, so its overall effect on the pair is nothing."),
C("The driver brakes. Which way might the towbar force act on the trailer?", ["Always forwards", "There is no force", "Backwards: the towbar is in thrust", "Upwards"], 2, "The car slows and the trailer pushes into it, so the bar is squashed and pushes the trailer back. A negative answer for \\(T\\) means thrust. A string couldn't do this: it would go slack."),
] },
{ h: "Over a pulley", b: [
P("A smooth pulley just changes the direction of the string. The tension is the same on both sides, and if one particle goes down 1 m the other goes up 1 m, so they have the same **size** of acceleration."),
V(320, 240, "Two particles hanging over a pulley: T up on each, 5g down on A and 3g down on B", "<circle class=\"c1\" cx=\"160\" cy=\"45\" r=\"28\"/>" + ln(132, 45, 132, 160, "ax") + ln(188, 45, 188, 130, "ax") + dot(132, 165, 7) + dot(188, 135, 7) + arr(132, 165, 132, 110) + arr(188, 135, 188, 85) + arr(132, 165, 132, 222) + arr(188, 135, 188, 185) + tx(118, 118, "T", "i") + tx(204, 92, "T", "i") + tx(112, 218, "5g", "i") + tx(208, 186, "3g", "i") + tx(108, 169, "A") + tx(212, 139, "B") + arr(60, 130, 60, 180, "c3") + tx(46, 158, "a", "i") + arr(262, 180, 262, 130, "c3") + tx(276, 158, "a", "i"), "A is heavier, so it goes down and B goes up. Write one equation for each, in its own direction of motion."),
X("Exam", "Particles \\(A\\) (5 kg) and \\(B\\) (3 kg) hang from the ends of a light inextensible string over a smooth fixed pulley, and are released from rest. Find the acceleration, the tension, and the force on the pulley.", ["\\(A\\) (down): \\(5g - T = 5a\\).", "\\(B\\) (up): \\(T - 3g = 3a\\).", "Add: \\(2g = 8a\\), so \\(a = \\dfrac{g}{4} = 2.45\\) m s⁻².", "\\(T = 3g + 3 \\times 2.45 = 36.75\\), so 36.8 N.", "Both strings pull down on the pulley: \\(2T = 73.5\\) N."], "2.45 m s⁻², 36.8 N, 73.5 N"),
W("The tension in the string holding \\(A\\) is \\(5g\\), its weight.", "If \\(T = 5g\\) there'd be no resultant on \\(A\\), so it wouldn't accelerate.", "\\(T\\) must come out **between** \\(3g\\) (29.4) and \\(5g\\) (49). Use that as a check."),
N("\\(A\\) (2 kg) on a smooth table is joined by a string over a pulley at the edge to \\(B\\) (0.8 kg), which hangs. Find the acceleration in m s⁻² when released.", 2.8, "\\(2.8\\)", "\\(A\\): \\(T = 2a\\). \\(B\\): \\(0.8g - T = 0.8a\\). Add: \\(7.84 = 2.8a\\), so \\(a = 2.8\\) m s⁻²."),
] },
{ h: "When the string breaks or a particle lands", b: [
P("At that moment the forces change, so the acceleration changes. That means a **new stage**. What carries over is the speed: the particle that's still moving keeps the speed it had."),
X("A*", "In the 5 kg and 3 kg system above, \\(A\\) starts 1.6 m above the floor. It hits the floor and stays there. \\(B\\) doesn't reach the pulley. Find the greatest height that \\(B\\) rises above its starting point.", ["**Stage 1** (string taut): \\(B\\) rises 1.6 m with \\(a = 2.45\\). \\(v^2 = 2 \\times 2.45 \\times 1.6 = 7.84\\), so \\(v = 2.8\\) m s⁻¹.", "**Stage 2** (\\(A\\) has landed, so the string goes slack): only gravity acts on \\(B\\). Up positive: \\(a = -9.8\\).", "\\(0 = 7.84 - 2 \\times 9.8 \\times s\\), so \\(s = 0.4\\) m.", "Total: \\(1.6 + 0.4 = 2.0\\) m."], "2.0 m"),
W("After \\(A\\) lands, \\(B\\) stops straight away.", "\\(B\\) carries on rising, slowing at 9.8 m s⁻².", "Nothing pulls \\(B\\) to a stop instantly. The string is slack, so it can't push or pull. Only its weight acts."),
C("A car (moving) has its tow rope snap. What happens to the trailer, if it still has a resistance force on it?", ["It stops instantly", "It keeps the same acceleration", "It moves at constant velocity", "It slows down, starting from the speed it had"], 3, "The only horizontal force left is the resistance, backwards. Use \\(-\\text{resistance} = ma\\) to find its deceleration."),
] } ],
sum: ["Joined objects share one acceleration. Tension acts on both, in opposite directions.", "Whole system for \\(a\\); one object for \\(T\\).", "Pulley: each particle gets an equation in its own direction of motion; add to remove \\(T\\).", "Check that \\(T\\) lies between the two weights.", "String slack or broken: a new stage, starting with the speed already reached."] },

"ma-m1-dyn.2": { mins: 30,
goal: "find friction correctly on level ground and on slopes, including when a force pulls at an angle, and decide whether an object slides back.",
know: ["Resolving: a force \\(P\\) at angle \\(\\theta\\) has parts \\(P\\cos\\theta\\) along and \\(P\\sin\\theta\\) across.", "Resultant force \\(= ma\\).", "If \\(\\tan\\alpha = \\frac{3}{4}\\), a 3, 4, 5 triangle gives \\(\\sin\\alpha = \\frac{3}{5}\\) and \\(\\cos\\alpha = \\frac{4}{5}\\)."],
parts: [
{ h: "What friction depends on", b: [
P("Press your hand on a desk and slide it. Press harder and it's harder to slide. Friction is proportional to how hard the surfaces are pressed together, which is the normal reaction \\(R\\). The constant, \\(\\mu\\), says how rough the pair of surfaces is."),
K("Sliding friction", ["\\(F = \\mu R\\), acting **against** the motion", "Find \\(R\\) first, by balancing the forces at right angles to the surface."]),
X("Foundation", "A 6 kg crate on a rough horizontal floor, with \\(\\mu = 0.3\\), is pulled by a horizontal force of 30 N. Find its acceleration.", ["Vertical: \\(R = 6g = 58.8\\) N.", "Friction: \\(0.3 \\times 58.8 = 17.64\\) N.", "Horizontal: \\(30 - 17.64 = 6a\\), so \\(a = 2.06\\) m s⁻²."], "2.06 m s⁻²"),
N("A 2 kg puck slides on a rough floor with \\(\\mu = 0.1\\) and nothing pulling it. What is its deceleration in m s⁻²?", 0.98, "\\(0.98\\)", "\\(F = 0.1 \\times 2g\\), so \\(0.2g = 2a\\) and \\(a = 0.1g = 0.98\\). The mass cancels."),
] },
{ h: "Pulling at an angle changes R", b: [
P("If you pull a sledge with the rope sloping **upwards**, part of your pull lifts it. It presses less hard on the ground, so \\(R\\) is **less** than the weight and friction is smaller. Push downwards on it and \\(R\\) is **more** than the weight."),
W("\\(R = mg\\) on level ground.", "Only if no other force has a vertical part. Always balance: up forces = down forces.", "This is the most common error in the topic. Write the vertical equation before you touch friction."),
X("Exam", "A box of mass 8 kg is pulled along a rough horizontal floor by a force of 40 N at 25° above the horizontal. \\(\\mu = 0.35\\). Find its acceleration.", ["Vertical: \\(R + 40\\sin 25° = 8g\\), so \\(R = 78.4 - 16.904\\ldots = 61.495\\ldots\\) N.", "Friction: \\(0.35 \\times 61.495\\ldots = 21.523\\ldots\\) N.", "Horizontal: \\(40\\cos 25° - 21.523\\ldots = 8a\\).", "\\(36.252\\ldots - 21.523\\ldots = 14.729\\ldots\\), so \\(a = 1.84\\) m s⁻²."], "1.84 m s⁻²"),
C("A box is **pushed** along by a force \\(P\\) directed at 20° **below** the horizontal. Which is right?", ["\\(R = mg + P\\sin 20°\\)", "\\(R = mg - P\\sin 20°\\)", "\\(R = mg\\)", "\\(R = mg + P\\cos 20°\\)"], 0, "The push has a downward part \\(P\\sin 20°\\) which presses the box into the floor, so \\(R\\) has to support that as well."),
] },
{ h: "On a slope", b: [
P("On a slope, don't resolve horizontally and vertically. Use directions **along** the slope (the way it moves) and **perpendicular** to it. Only the weight then needs splitting."),
slope("A block on a slope with its weight, the normal reaction and friction up the slope", "Sliding down: friction F acts up the slope. The weight splits into mg sin θ down the slope and mg cos θ into it.", 25, [[70, 90, "R", -12, 0], [62, 0, "F", 4, -8], [75, 0, "mg", 20, 2, true]]),
P("Which part is \\(\\sin\\) and which is \\(\\cos\\)? Imagine the slope becoming flat (\\(\\theta = 0\\)). Nothing should pull the block along it, and \\(\\sin 0 = 0\\), so **along** is \\(mg\\sin\\theta\\). All the weight should press into it, and \\(\\cos 0 = 1\\), so **into** is \\(mg\\cos\\theta\\)."),
K("Slope with no other forces", ["\\(R = mg\\cos\\theta\\)", "Weight down the slope: \\(mg\\sin\\theta\\)"]),
X("Exam", "A particle slides from rest down a rough plane inclined at 35°, with \\(\\mu = 0.4\\). Find its acceleration, and its speed after 3 m.", ["Perpendicular: \\(R = mg\\cos 35°\\). Friction \\(= 0.4mg\\cos 35°\\), up the slope.", "Along: \\(mg\\sin 35° - 0.4mg\\cos 35° = ma\\). The \\(m\\) cancels.", "\\(a = 9.8(\\sin 35° - 0.4\\cos 35°) = 2.409\\ldots\\) m s⁻².", "\\(v^2 = 2 \\times 2.409\\ldots \\times 3 = 14.45\\ldots\\), so \\(v = 3.80\\) m s⁻¹."], "2.41 m s⁻², 3.80 m s⁻¹"),
N("A 5 kg block is on a plane inclined at 40°. Nothing else pushes or pulls it except the plane and gravity. Find \\(R\\) in N (3 significant figures).", 37.54, "\\(37.5\\)", "\\(R = 5g\\cos 40° = 49 \\times 0.7660 = 37.5\\) N."),
] },
{ h: "Going up, and coming back", b: [
P("Friction opposes the **motion**. So for a particle moving **up**, friction acts **down** the slope and helps gravity slow it. When it stops and slides back, friction switches to act **up**. That's why the acceleration is different in the two directions, and you need two stages."),
P("Will it slide back at all? At rest, gravity pulls it down with \\(mg\\sin\\theta\\) and friction can resist with up to \\(\\mu mg\\cos\\theta\\). It slides if \\(mg\\sin\\theta > \\mu mg\\cos\\theta\\)."),
X("A*", "A particle is projected up a rough plane inclined at \\(\\alpha\\), where \\(\\tan\\alpha = \\frac{3}{4}\\), with speed 9.8 m s⁻¹. \\(\\mu = 0.5\\). (a) Find how far up the plane it goes. (b) Show that it slides back, and find its speed when it returns to the start.", ["\\(\\sin\\alpha = 0.6\\), \\(\\cos\\alpha = 0.8\\), so \\(R = 0.8mg\\) and friction \\(= 0.4mg\\).", "(a) Going up, both forces act down the slope: deceleration \\(= 0.6g + 0.4g = g = 9.8\\).", "\\(0 = 9.8^2 - 2 \\times 9.8 \\times s\\), so \\(s = 4.9\\) m.", "(b) At rest: \\(0.6mg > 0.4mg\\), so the weight's pull beats the greatest friction and it slides back.", "Coming down, friction acts up: \\(a = 0.6g - 0.4g = 0.2g = 1.96\\) m s⁻².", "\\(v^2 = 2 \\times 1.96 \\times 4.9 = 19.208\\), so \\(v = 4.38\\) m s⁻¹."], "(a) 4.9 m (b) 4.38 m s⁻¹"),
W("It returns with the same speed it started with.", "That's only true on a smooth slope. Here it returns more slowly.", "Friction takes energy away on the way up **and** on the way down."),
] } ],
sum: ["Sliding: \\(F = \\mu R\\) against the motion.", "Find \\(R\\) first from the perpendicular direction. Don't assume \\(R = mg\\).", "Slope: \\(mg\\sin\\theta\\) along, \\(mg\\cos\\theta\\) into it. Test with \\(\\theta = 0\\).", "Moving up: friction down the slope. Moving down: friction up the slope.", "It slides back if \\(mg\\sin\\theta > \\mu mg\\cos\\theta\\)."] },

"ma-m1-dyn.3": { mins: 25,
goal: "explain why momentum is conserved, solve collisions with correct signs, and find impulses and average forces.",
know: ["Velocity has a direction, shown by its sign.", "\\(F = ma\\) and \\(a = \\dfrac{v - u}{t}\\).", "Newton's third law."],
parts: [
{ h: "Momentum and impulse", b: [
P("Which is harder to stop: a lorry or a bike at the same speed? The lorry. A slow bullet or a fast one? The fast one. \"Hard to stop\" depends on mass **and** velocity: **momentum** \\(= mv\\)."),
P("Put \\(a = \\dfrac{v - u}{t}\\) into \\(F = ma\\) and multiply by \\(t\\): \\(Ft = mv - mu\\). So a force acting for a time changes the momentum. \\(Ft\\) is called the **impulse**. The same change can come from a big force for a short time or a small force for a long time, which is why you bend your knees when you land."),
K("Impulse", ["\\(I = Ft = mv - mu\\), in N s", "\\(u\\) and \\(v\\) are velocities: signs matter."]),
X("Foundation", "A ball of mass 0.3 kg moving at 12 m s⁻¹ hits a wall at right angles and rebounds at 8 m s⁻¹. The contact lasts 0.05 s. Find the impulse on the ball and the average force.", ["Away from the wall positive: \\(u = -12\\), \\(v = 8\\).", "\\(I = 0.3 \\times 8 - 0.3 \\times (-12) = 2.4 + 3.6 = 6\\) N s.", "\\(F = \\dfrac{6}{0.05} = 120\\) N."], "6 N s away from the wall; 120 N"),
W("The speed changed by 4, so the impulse is \\(0.3 \\times 4 = 1.2\\) N s.", "The **velocity** changed by 20.", "The wall first stopped the ball (a change of 12) and then threw it back (another 8)."),
N("A 1500 kg car slows from 20 m s⁻¹ to 8 m s⁻¹. Find the size of the impulse in N s.", 18000, "\\(18000\\)", "\\(1500 \\times (20 - 8) = 18\\,000\\) N s. It's moving the same way throughout, so this time you do subtract the speeds."),
] },
{ h: "Collisions: why the total stays the same", b: [
P("When \\(A\\) hits \\(B\\), \\(A\\) pushes \\(B\\) and \\(B\\) pushes \\(A\\) just as hard, in opposite directions (third law), for exactly the same time. So their impulses are equal and opposite. Whatever momentum \\(B\\) gains, \\(A\\) loses. The total can't change."),
K("Conservation of momentum", ["\\(m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2\\)", "Draw \"before\" and \"after\" diagrams with arrows, choose a positive direction, and give anything going the other way a minus sign."]),
X("Exam", "\\(P\\) (4 kg) moving at 5 m s⁻¹ collides with \\(Q\\) (3 kg) moving towards it at 2 m s⁻¹. Afterwards \\(Q\\) moves at 4 m s⁻¹ in the direction \\(P\\) was going. Find the velocity of \\(P\\) after the collision, and the magnitude of the impulse on \\(Q\\).", ["\\(P\\)'s original direction positive: \\(u_P = 5\\), \\(u_Q = -2\\), \\(v_Q = 4\\).", "\\(4 \\times 5 + 3 \\times (-2) = 4v + 3 \\times 4\\).", "\\(14 = 4v + 12\\), so \\(v = 0.5\\) m s⁻¹, in its original direction.", "Impulse on \\(Q\\): \\(3 \\times 4 - 3 \\times (-2) = 18\\) N s.", "Check with \\(P\\): \\(4 \\times 0.5 - 4 \\times 5 = -18\\). Equal and opposite, as it must be."], "0.5 m s⁻¹ in its original direction; 18 N s"),
C("Your answer for \\(v_P\\) comes out as \\(-1.5\\). What does it mean?", ["You made a mistake", "\\(P\\) has slowed down but moves the same way", "\\(P\\) has stopped", "\\(P\\) has reversed direction and moves at 1.5 m s⁻¹"], 3, "A negative velocity means motion in the negative direction. State both the speed and the direction in your answer."),
] },
{ h: "Sticking together, and jerking strings", b: [
P("If the objects **coalesce** (stick), they share one velocity afterwards: one unknown instead of two. The same is true when a slack string between two particles suddenly goes tight: just after the jerk they move with the same speed, and momentum along the string is conserved."),
X("Foundation", "A 900 kg truck moving at 6 m s⁻¹ hits a stationary 300 kg truck, and they couple together. Find their common speed.", ["Before: \\(900 \\times 6 + 0 = 5400\\).", "After: \\(1200v\\).", "\\(v = 4.5\\) m s⁻¹."], "4.5 m s⁻¹"),
X("A*", "Particles \\(A\\) (mass \\(3m\\)) and \\(B\\) (mass \\(m\\)) move towards each other on a smooth table, each with speed \\(u\\). After they collide, \\(B\\) has reversed direction and its speed is twice the speed of \\(A\\). Show that \\(A\\) must keep its original direction, and find its speed in terms of \\(u\\) and the size of the impulse on \\(B\\).", ["\\(A\\)'s direction positive. Before: \\(3mu - mu = 2mu\\).", "Let \\(A\\)'s speed after be \\(v\\); \\(B\\)'s velocity is \\(+2v\\).", "**\\(A\\) keeps its direction:** \\(3mv + m(2v) = 2mu\\), so \\(v = \\frac{2}{5}u\\).", "**\\(A\\) reverses:** \\(-3mv + 2mv = 2mu\\), so \\(v = -2u\\). A speed can't be negative, so this case is impossible.", "So \\(A\\) keeps its direction and its speed is \\(\\frac{2}{5}u\\).", "Impulse on \\(B\\): \\(m \\times \\frac{4}{5}u - m(-u) = \\frac{9}{5}mu\\)."], "Speed \\(\\frac{2}{5}u\\); impulse \\(\\frac{9}{5}mu\\)"),
N("A 2 kg particle moving at 7 m s⁻¹ hits a 5 kg particle at rest. The 2 kg one rebounds at 0.5 m s⁻¹. Find the speed of the 5 kg one in m s⁻¹.", 3, "\\(3\\)", "\\(14 = 2 \\times (-0.5) + 5v\\), so \\(5v = 15\\) and \\(v = 3\\)."),
] } ],
sum: ["Momentum \\(= mv\\). Impulse \\(= Ft = mv - mu\\).", "Velocities have signs: a rebound **adds** the two speeds.", "Total momentum is conserved because the two impulses are equal and opposite.", "Draw before and after, choose a positive direction, then write one equation.", "Coalesce or string tightens: one common velocity afterwards."] },

"ma-m1-sta.0": { mins: 20,
goal: "split any force into two perpendicular parts without mixing up sine and cosine, and find the resultant of several forces.",
know: ["SOHCAHTOA.", "Pythagoras.", "Weight \\(= mg\\)."],
parts: [
{ h: "One force doing two jobs", b: [
P("Pull a suitcase by a sloping handle. Part of your pull drags it along, and part lifts it slightly. **Resolving** a force means finding how much of it acts in each of two perpendicular directions. Together the two parts do exactly what the original force did, so you can replace one with the other."),
V(340, 220, "A force P at angle theta to the horizontal split into P cos theta along and P sin theta up", arr(60, 180, 240, 60) + ln(60, 180, 240, 180, "c1 dash") + ln(240, 180, 240, 60, "c3 dash") + tx(138, 108, "P", "i") + tx(150, 200, "P cos θ") + tx(252, 125, "P sin θ", "", "start") + tx(100, 174, "θ", "i") + dot(60, 180), "The force is the hypotenuse. The side next to the angle is P cos θ and the side opposite is P sin θ."),
K("Components", ["Turning **through** the angle to reach the direction you want: \\(\\cos\\)", "The direction at right angles to that: \\(\\sin\\)", "Force at angle \\(\\theta\\) to a direction has component \\(P\\cos\\theta\\) in that direction."]),
X("Foundation", "A force of 50 N acts at 65° to the **vertical**, upwards and to the right. Find its horizontal and vertical components.", ["The 65° is measured from the vertical, so the vertical part gets cosine: \\(50\\cos 65° = 21.1\\) N.", "Horizontal: \\(50\\sin 65° = 45.3\\) N.", "Sense check: it's tilted well away from the vertical, so the horizontal part should be bigger. It is."], "45.3 N horizontally, 21.1 N vertically"),
W("Horizontal is always cosine, vertical is always sine.", "It depends which direction the angle is measured from.", "Sine and cosine go with the **angle**, not with the page. Mark the angle on your diagram each time."),
N("A 30 N force acts at 20° above the horizontal. Find its vertical component in N (3 significant figures).", 10.26, "\\(10.3\\)", "\\(30\\sin 20° = 10.26\\) N."),
] },
{ h: "The weight on a slope", b: [
P("On a slope of angle \\(\\theta\\), it's easiest to work along the slope and perpendicular to it. Weight acts straight down, and the angle between \"straight down\" and \"into the slope\" is also \\(\\theta\\): tip the slope up by \\(\\theta\\) and its perpendicular tips by \\(\\theta\\) too. So the part into the slope is \\(mg\\cos\\theta\\), and the part down the slope is \\(mg\\sin\\theta\\)."),
C("A 10 N weight rests on a slope of 30°. What is the component of its weight **down the slope**?", ["\\(10\\cos 30°\\)", "\\(10\\sin 30°\\)", "\\(10\\tan 30°\\)", "\\(10\\)"], 1, "\\(10\\sin 30° = 5\\) N. Check with an extreme: on a flat floor (\\(0°\\)) this must be 0, and \\(\\sin 0 = 0\\)."),
] },
{ h: "Adding several forces", b: [
P("To combine forces, resolve every one in the same two directions, add up each column (with signs), then use Pythagoras for the size and \\(\\tan\\) for the angle. It is the same as adding \\(\\mathbf{i}\\) and \\(\\mathbf{j}\\) parts."),
X("Exam", "Forces of 9 N along the positive \\(x\\)-axis and 6 N at 120° anticlockwise from it act on a particle. Find the magnitude of the resultant and its direction.", ["The 6 N force is 60° above the **negative** \\(x\\)-axis.", "\\(x\\): \\(9 - 6\\cos 60° = 9 - 3 = 6\\).", "\\(y\\): \\(6\\sin 60° = 5.196\\ldots\\)", "Size: \\(\\sqrt{36 + 27} = \\sqrt{63} = 7.94\\) N.", "Angle: \\(\\tan^{-1}\\left(\\dfrac{5.196\\ldots}{6}\\right) = 40.9°\\) above the positive \\(x\\)-axis."], "7.94 N at 40.9° to the positive x-axis"),
P("With only two forces you can also draw them nose to tail and use the cosine rule. The angle inside that triangle is \\(180° - 120° = 60°\\): \\(81 + 36 - 2 \\times 9 \\times 6\\cos 60° = 63\\). Same answer."),
X("A*", "Two forces of magnitude 8 N and \\(P\\) N act at right angles to each other. Their resultant makes an angle of 30° with the 8 N force. (a) Find \\(P\\) and the size of the resultant. (b) A third force is added so that the overall resultant is zero. Describe it.", ["(a) \\(\\tan 30° = \\dfrac{P}{8}\\), so \\(P = 8\\tan 30° = \\dfrac{8\\sqrt{3}}{3} = 4.62\\).", "Resultant: \\(\\dfrac{8}{\\cos 30°} = \\dfrac{16\\sqrt{3}}{3} = 9.24\\) N.", "(b) It must cancel the resultant exactly: 9.24 N in the opposite direction, which is 150° from the 8 N force (on the side away from \\(P\\))."], "\\(P = 4.62\\), resultant 9.24 N; third force 9.24 N at 150° to the 8 N force"),
N("Forces of 12 N east, 7 N west and 12 N north act on a particle. Find the size of the resultant in N.", 13, "\\(13\\)", "5 N east and 12 N north: \\(\\sqrt{25 + 144} = 13\\) N."),
] } ],
sum: ["Resolving replaces one force with two perpendicular parts.", "Component next to the angle: \\(P\\cos\\theta\\). The other: \\(P\\sin\\theta\\).", "Slope: \\(mg\\sin\\theta\\) down it, \\(mg\\cos\\theta\\) into it. Check with \\(\\theta = 0\\).", "Resultant: add each direction with signs, then Pythagoras and \\(\\tan\\).", "A force that balances a resultant is equal in size and opposite in direction."] },

"ma-m1-sta.1": { mins: 20,
goal: "solve problems about particles held in balance, choosing directions that make the algebra easy.",
know: ["Resolving forces.", "Equilibrium means no resultant force.", "The sine rule."],
parts: [
{ h: "Balanced in every direction", b: [
P("If a particle stays at rest, the forces on it must cancel. Not just overall, but in **every direction** you care to check: left against right, up against down, along a slope and across it. Each direction gives an equation. Two perpendicular directions give all the information there is, so you can find **two** unknowns."),
K("Equilibrium of a particle", ["Draw every force with its angle.", "Resolve in two perpendicular directions. In each: total one way = total the other way.", "Solve the two equations."]),
X("Foundation", "A lamp of weight 30 N hangs from a cord. A horizontal string pulls it aside so that the cord makes 25° with the vertical. Find the tension in the cord and in the string.", ["Three forces: weight 30 down, cord \\(T\\) up at 25° to the vertical, string \\(H\\) horizontal.", "Vertical: \\(T\\cos 25° = 30\\), so \\(T = 33.1\\) N.", "Horizontal: \\(H = T\\sin 25° = 30\\tan 25° = 14.0\\) N."], "33.1 N and 14.0 N"),
W("The cord holds the lamp up, so its tension is 30 N.", "Only the **vertical part** of the tension holds up the lamp, so \\(T\\) must be more than 30 N.", "The cord is also pulling sideways against the string. It's doing two jobs."),
N("A particle is in equilibrium under forces 9 N west, 12 N south and a single force \\(F\\). Find the size of \\(F\\) in N.", 15, "\\(15\\)", "\\(F\\) must cancel both: 9 N east and 12 N north, so \\(\\sqrt{81 + 144} = 15\\) N."),
] },
{ h: "Two strings", b: [
V(400, 210, "A weight hanging from two strings at different angles, with tensions S and T", ln(30, 30, 370, 30, "ax") + ln(60, 30, 200, 130, "c1") + ln(330, 30, 200, 130, "c1") + dot(200, 130, 6) + arr(200, 130, 135, 83.6) + arr(200, 130, 258, 85.4) + arr(200, 130, 200, 195) + tx(128, 106, "S", "i") + tx(270, 104, "T", "i") + tx(216, 190, "W", "i"), "Horizontal parts of S and T must cancel. Their vertical parts together hold up W."),
X("Exam", "A particle of weight 50 N hangs from two light strings, which make angles of 40° and 50° with the horizontal. Find the tension in each.", ["Let \\(S\\) be the tension at 40° and \\(T\\) at 50°.", "Horizontal: \\(S\\cos 40° = T\\cos 50°\\).", "Vertical: \\(S\\sin 40° + T\\sin 50° = 50\\).", "The strings are at right angles to each other (\\(180° - 40° - 50° = 90°\\)), so there's a shortcut: resolve **along** each string, and the other tension disappears.", "Along \\(S\\)'s string: \\(S = 50\\cos 50° = 32.1\\) N. Along \\(T\\)'s string: \\(T = 50\\cos 40° = 38.3\\) N.", "Check: \\(32.1\\sin 40° + 38.3\\sin 50° = 20.7 + 29.3 = 50\\). Correct."], "32.1 N (at 40°) and 38.3 N (at 50°)"),
P("The steeper string carries more. That's a useful check. If the strings aren't perpendicular, solve the two equations as simultaneous equations, or draw a triangle of forces and use the sine rule. All are accepted."),
C("Why is it clever to resolve at right angles to an unknown force?", ["The angles are easier", "It makes the force bigger", "The unknown force has no component in that direction, so it drops out", "It isn't allowed to resolve along it"], 2, "\\(P\\cos 90° = 0\\). Then you have one equation with one unknown."),
] },
{ h: "On a smooth slope", b: [
P("A smooth slope can only push at right angles to itself. So there's no friction, and something else must stop the particle sliding."),
X("A*", "A particle of mass 4 kg is held in equilibrium on a smooth plane inclined at 20° by a **horizontal** force \\(H\\). Find \\(H\\) and the normal reaction \\(R\\).", ["Along the slope: \\(H\\) has a component \\(H\\cos 20°\\) up it, and the weight has \\(4g\\sin 20°\\) down it.", "\\(H\\cos 20° = 4g\\sin 20°\\), so \\(H = 39.2\\tan 20° = 14.3\\) N.", "Perpendicular: \\(H\\) also presses **into** the slope with \\(H\\sin 20°\\).", "\\(R = 4g\\cos 20° + H\\sin 20° = 36.836\\ldots + 4.879\\ldots = 41.7\\) N.", "Faster: resolve vertically, where \\(H\\) has no part: \\(R\\cos 20° = 4g\\), so \\(R = 41.7\\) N."], "\\(H = 14.3\\) N, \\(R = 41.7\\) N"),
W("\\(R = mg\\cos\\theta\\) on any slope.", "Only if nothing else pushes into or pulls away from the slope.", "Here \\(H\\) presses the particle into the slope, so \\(R\\) is bigger than \\(mg\\cos 20°\\)."),
N("A 2 kg particle is held on a smooth 30° slope by a string parallel to the slope. Find the tension in N.", 9.8, "\\(9.8\\)", "Along the slope: \\(T = 2g\\sin 30° = 9.8\\) N. The string is along the slope, so it doesn't change \\(R\\)."),
] } ],
sum: ["Equilibrium: the forces balance in every direction. Two directions, two equations, two unknowns.", "Draw all the forces with angles before writing anything.", "Resolve at right angles to a force you don't want.", "The steeper of two strings carries the larger tension.", "On a smooth slope, \\(R = mg\\cos\\theta\\) only if no other force has a part perpendicular to the slope."] },

"ma-m1-sta.2": { mins: 25,
goal: "decide how much friction acts when nothing moves, use \"about to slip\" correctly, and find the range of forces that keep an object at rest.",
know: ["Resolving on level ground and on slopes.", "Sliding friction \\(F = \\mu R\\).", "Equilibrium: the forces balance."],
parts: [
{ h: "Friction only gives what's needed", b: [
P("Push gently on a heavy wardrobe. It doesn't move, so friction must be exactly cancelling your push. Push harder: still nothing, so friction has grown to match. Friction adjusts itself, until you push harder than it can manage. Then the wardrobe slides."),
G("Friction against pushing force: a line rising equally, up to the limit mu R, then level", "Friction matches the push exactly, until it reaches its greatest value μR. After that, the object slides.", { x: [0, 10], y: [0, 8], h: 210, xl: "push", yl: "friction", c: [[x => Math.min(x, 5), "c1", 0, 9]], l: [[0, 5, 9, 5], [5, 0, 5, 5]], ty: [[5, ""]], t: [[2.2, 5.6, "μR", "a2"], [3.1, 1.6, "at rest", "m"], [7.2, 3.9, "sliding", "m"]] }),
K("Friction on something at rest", ["\\(F \\leq \\mu R\\)", "\\(F = \\mu R\\) **only** when it is sliding, or on the point of sliding (\"limiting equilibrium\")"]),
X("Foundation", "A 10 kg box rests on a rough horizontal floor with \\(\\mu = 0.5\\). Find the friction when it is pushed horizontally with (a) 20 N (b) 60 N.", ["Greatest possible friction: \\(0.5 \\times 10g = 49\\) N.", "(a) 20 N is less than 49 N, so the box stays still and friction is **20 N**.", "(b) 60 N is more than 49 N, so it slides and friction is 49 N."], "(a) 20 N (b) 49 N"),
W("\\(F = \\mu R\\), so friction is 49 N in both cases.", "49 N is the **maximum**. Friction only matches the push.", "If friction were 49 N against a 20 N push, the box would accelerate **backwards**."),
] },
{ h: "On the point of moving", b: [
P("\"About to slip\", \"on the point of moving\", \"limiting equilibrium\" and \"the least force that will move it\" all mean two things at once: the forces still balance, **and** \\(F = \\mu R\\)."),
X("Exam", "A box of mass 15 kg on a rough horizontal floor is pulled by a rope at 30° **above** the horizontal. \\(\\mu = 0.4\\). It is about to slide. Find the tension \\(T\\).", ["Vertical: \\(R + T\\sin 30° = 15g\\), so \\(R = 147 - 0.5T\\).", "Horizontal: \\(T\\cos 30° = 0.4R\\).", "Substitute: \\(T\\cos 30° = 0.4(147 - 0.5T) = 58.8 - 0.2T\\).", "\\(T(\\cos 30° + 0.2) = 58.8\\), so \\(T = 55.2\\) N."], "55.2 N"),
N("A 4 kg book is on the point of slipping when pushed horizontally with 14.7 N. Find \\(\\mu\\).", 0.375, "\\(0.375\\)", "\\(\\mu = \\dfrac{F}{R} = \\dfrac{14.7}{39.2} = 0.375\\)."),
C("In which situation can you write \\(F = \\mu R\\)?", ["A book resting on a level table", "A parked car on a gentle hill", "A box that is being pushed but won't move", "A ladder on the point of slipping"], 3, "Only the last one has reached the limit. In the others, friction is whatever is needed to balance the forces."),
] },
{ h: "Slopes: which way would it go?", b: [
P("Friction opposes the way the object **would** move. On a slope, that depends on the other forces. If it's about to slide down, friction acts up. If someone is pulling it and it's about to move up, friction acts down."),
P("So a question like \"find the range of values of \\(P\\) for which it stays at rest\" has two limits: one where it's about to slide down and one where it's about to slide up."),
X("A*", "A 5 kg block is on a rough plane inclined at 30°, with \\(\\mu = 0.25\\). A force \\(P\\) acts up the slope, parallel to it. (a) Show that the block would slide without \\(P\\). (b) Find the range of values of \\(P\\) for which it stays at rest.", ["\\(R = 5g\\cos 30° = 42.435\\ldots\\) N, so the greatest friction is \\(0.25R = 10.608\\ldots\\) N.", "Weight down the slope: \\(5g\\sin 30° = 24.5\\) N.", "(a) \\(24.5 > 10.6\\), so friction can't hold it and it slides.", "(b) **About to slide down** (smallest \\(P\\)): friction acts up. \\(P + 10.608\\ldots = 24.5\\), so \\(P = 13.9\\).", "**About to slide up** (largest \\(P\\)): friction acts down. \\(P = 24.5 + 10.608\\ldots = 35.1\\).", "So \\(13.9 \\leq P \\leq 35.1\\) (N)."], "\\(13.9 \\leq P \\leq 35.1\\)"),
W("Friction always acts up a slope.", "It acts against the way the block would move.", "When \\(P\\) is large the block is trying to go up, so friction acts down. Ask \"which way would it go without friction?\" first."),
N("A block is on the point of sliding down a rough slope inclined at angle \\(\\theta\\) where \\(\\tan\\theta = 0.7\\), with no other forces. Find \\(\\mu\\).", 0.7, "\\(0.7\\)", "\\(mg\\sin\\theta = \\mu mg\\cos\\theta\\), so \\(\\mu = \\tan\\theta = 0.7\\). Mass doesn't matter."),
] } ],
sum: ["At rest, friction equals whatever is needed, up to a maximum of \\(\\mu R\\).", "\\(F = \\mu R\\) only when sliding or about to slide.", "To test for slipping: compare the friction needed with \\(\\mu R\\).", "Friction's direction: against the way it **would** move.", "A range of forces: work out \"about to go down\" and \"about to go up\" separately."] },

"ma-m1-mom.0": { mins: 25,
goal: "find the turning effect of forces, solve problems about rods on supports or strings, and use the idea of \"about to tip\".",
know: ["Weight \\(= mg\\).", "Equilibrium: up forces = down forces.", "Solving linear equations."],
parts: [
{ h: "The turning effect of a force", b: [
P("Push a door near its hinge, then near its handle. The same push works much better at the handle. What matters is the force **and** how far it acts from the pivot. Their product is the **moment**."),
K("Moment", ["Moment about a point = force × **perpendicular** distance from the point to the line of the force (N m)", "Each moment is clockwise or anticlockwise."]),
P("A child of 300 N sitting 2 m from the pivot of a see-saw balances one of 400 N sitting 1.5 m from it: \\(300 \\times 2 = 400 \\times 1.5\\)."),
N("A 25 N force acts at right angles to a spanner, 0.2 m from the nut. Find its moment in N m.", 5, "\\(5\\)", "\\(25 \\times 0.2 = 5\\) N m."),
P("For a rod to stay still, two things must balance: the **forces** (so it doesn't rise or fall) and the **moments about any point** (so it doesn't turn)."),
C("A force acts exactly through the point you're taking moments about. What is its moment?", ["Zero", "The size of the force", "It can't be found", "It depends on the length of the rod"], 0, "Its distance from the point is 0. That's the key trick of this topic: take moments about a point where an unknown force acts, and it vanishes."),
] },
{ h: "Rods on supports", b: [
P("The weight of a **uniform** rod acts at its midpoint. Draw the rod, mark every force and every distance, then choose your pivot."),
V(420, 190, "A 6 metre beam AB on supports at C, 1 m from A, and D, 1 m from B. Weight 20g at the middle, load 30g 2 m from A", ln(30, 100, 390, 100, "c1") + arr(90, 160, 90, 104) + arr(330, 160, 330, 104) + arr(210, 100, 210, 165) + arr(150, 100, 150, 165) + tx(30, 88, "A") + tx(390, 88, "B") + tx(90, 178, "R", "i") + tx(330, 178, "S", "i") + tx(216, 182, "20g", "i") + tx(146, 182, "30g", "i") + tx(90, 88, "C") + tx(330, 88, "D") + ln(30, 50, 90, 50, "ax") + ln(90, 50, 150, 50, "ax") + ln(150, 50, 210, 50, "ax") + ln(210, 50, 330, 50, "ax") + ln(330, 50, 390, 50, "ax") + tx(60, 42, "1 m", "m") + tx(120, 42, "1 m", "m") + tx(180, 42, "1 m", "m") + tx(270, 42, "2 m", "m") + tx(360, 42, "1 m", "m") + [30, 90, 150, 210, 330, 390].map((x) => ln(x, 45, x, 55, "ax")).join(""), "Mark every force and every distance before choosing a point to take moments about."),
X("Exam", "A uniform beam \\(AB\\), 6 m long with mass 20 kg, rests on supports at \\(C\\) and \\(D\\), where \\(AC = 1\\) m and \\(DB = 1\\) m. A 30 kg load is placed 2 m from \\(A\\). Find the reactions \\(R\\) at \\(C\\) and \\(S\\) at \\(D\\).", ["Moments about \\(C\\), so that \\(R\\) drops out. Distances **from C**: load 1 m, weight 2 m, \\(D\\) 4 m.", "\\(4S = 30g \\times 1 + 20g \\times 2 = 70g\\), so \\(S = 17.5g = 171.5\\) N.", "Vertical: \\(R + S = 50g\\), so \\(R = 32.5g = 318.5\\) N.", "To 3 significant figures, 319 N and 172 N. The load is nearer \\(C\\), so \\(R\\) should be bigger. It is."], "\\(R = 319\\) N, \\(S = 172\\) N"),
W("The load is 2 m from \\(A\\), so its moment about \\(C\\) is \\(30g \\times 2\\).", "Use its distance from \\(C\\): 1 m.", "Every distance must be measured from the point you're taking moments about. Write the point's name at the start of the line: \"M(C):\"."),
N("A uniform 4 m rod of weight 60 N hangs from vertical strings at its two ends. A 20 N weight is hung 1 m from the left end. Find the tension in the right-hand string in N.", 35, "\\(35\\)", "Moments about the left end: \\(4T = 20 \\times 1 + 60 \\times 2 = 140\\), so \\(T = 35\\) N."),
] },
{ h: "About to tip", b: [
P("Walk along a plank past its end support and it starts to lift at the far end. At the moment it's **about to** tip about \\(D\\), it is only just touching the other support \\(C\\), so the reaction at \\(C\\) is **zero**."),
K("About to tilt about D", ["The reaction at the other support is 0.", "Take moments about \\(D\\)."]),
X("A*", "The same beam (\\(AB = 6\\) m, 20 kg, supports at \\(C\\) and \\(D\\), each 1 m from an end) has no load on it. (a) A child of mass 35 kg walks from \\(D\\) towards \\(B\\). Can the child reach \\(B\\) safely? (b) Find the largest mass that could stand at \\(B\\).", ["(a) About to tip about \\(D\\): \\(R_C = 0\\). Let the child be \\(x\\) m beyond \\(D\\).", "The beam's weight acts 2 m on the other side of \\(D\\): \\(35g \\times x = 20g \\times 2\\), so \\(x = \\frac{40}{35} = 1.14\\) m.", "\\(B\\) is only 1 m beyond \\(D\\), which is less than 1.14 m, so the child reaches \\(B\\) safely.", "(b) With mass \\(M\\) at \\(B\\): \\(Mg \\times 1 = 20g \\times 2\\), so \\(M = 40\\) kg."], "(a) yes, it would tip only at 1.14 m (b) 40 kg"),
P("Notice that \\(g\\) cancels in every term, so leave it as \\(g\\) until the end."),
C("A plank on supports \\(C\\) and \\(D\\) is about to tip about \\(C\\). Which equation is true?", ["\\(R_C = R_D\\)", "\\(R_C = 0\\)", "\\(R_D = 0\\)", "\\(R_C + R_D = 0\\)"], 2, "It pivots on \\(C\\) and is just leaving \\(D\\). All the weight is now carried at \\(C\\)."),
] } ],
sum: ["Moment = force × perpendicular distance from the pivot.", "Equilibrium of a rod: forces balance and moments balance about any point.", "Take moments about a point where an unknown force acts, and measure every distance from that point.", "Uniform: the weight acts at the midpoint.", "About to tip about one support: the reaction at the other is zero."] },

"ma-m1-mom.1": { mins: 20,
goal: "find the centre of mass of a non-uniform rod, and solve problems where two reactions or tensions are related.",
know: ["Taking moments about a point.", "Resolving vertically.", "\"About to tip\" means the other reaction is zero."],
parts: [
{ h: "Where does the weight act?", b: [
P("A cricket bat doesn't balance at its middle: one end is heavier. For a **non-uniform** rod, the weight still acts at one point, the **centre of mass**, but you don't know where. So it becomes an unknown. Call its distance from one end \\(x\\)."),
P("Everything else is exactly as before: balance the forces, balance the moments. You just have \\(x\\) to find instead of a reaction."),
X("Foundation", "A non-uniform rod \\(AB\\), 5 m long and weighing 80 N, rests on supports at \\(A\\) and \\(B\\). The reaction at \\(A\\) is 48 N. Find the distance of its centre of mass from \\(A\\).", ["Vertical: \\(48 + R_B = 80\\), so \\(R_B = 32\\) N.", "Moments about \\(A\\): \\(80x = 32 \\times 5\\), so \\(x = 2\\) m.", "Sense check: \\(A\\) carries more, so the centre of mass should be nearer \\(A\\). 2 m is less than 2.5 m. Good."], "2 m from \\(A\\)"),
W("Put the weight at the midpoint, 2.5 m.", "\"Non-uniform\" tells you it is **not** there.", "If it were at the midpoint the two reactions would be equal, and they aren't."),
N("A 3 m non-uniform rod of weight 90 N is held by vertical strings at its ends \\(A\\) and \\(B\\). The tension at \\(B\\) is 60 N. How far is the centre of mass from \\(A\\), in metres?", 2, "\\(2\\)", "Moments about \\(A\\): \\(90x = 60 \\times 3\\), so \\(x = 2\\) m."),
] },
{ h: "When reactions are linked", b: [
P("Questions often give a relation: \"the reaction at \\(A\\) is three times the reaction at \\(B\\)\". Turn it into symbols straight away. Use the **smaller** one as your letter: call \\(R_B = R\\), then \\(R_A = 3R\\). Now resolving gives \\(R\\) at once."),
W("\"The reaction at \\(A\\) is three times the reaction at \\(B\\)\" means \\(3R_A = R_B\\).", "\\(R_A = 3R_B\\)", "Say it with numbers: if \\(B\\) is 10, \\(A\\) is 30. Then check which equation fits."),
X("Exam", "A non-uniform plank \\(AB\\), 6 m long with mass 20 kg, rests on supports at \\(A\\) and \\(B\\). A 10 kg box is placed 2 m from \\(A\\). The reaction at \\(A\\) is then twice the reaction at \\(B\\). Find the distance of the plank's centre of mass from \\(A\\).", ["Let \\(R_B = R\\), \\(R_A = 2R\\). Vertical: \\(3R = 30g\\), so \\(R = 10g\\).", "Moments about \\(A\\): \\(20g \\times x + 10g \\times 2 = 10g \\times 6\\).", "Divide by \\(g\\): \\(20x + 20 = 60\\), so \\(x = 2\\) m."], "2 m from \\(A\\)"),
C("The tensions in two vertical strings holding a rod of weight \\(W\\) are **equal**. What do you know at once?", ["The rod is uniform", "Each tension is \\(W\\)", "The strings are at the ends", "Each tension is \\(\\frac{1}{2}W\\)"], 3, "Resolving: \\(2T = W\\). The rod need not be uniform: the centre of mass is just midway between the strings."),
] },
{ h: "Two situations, two equations", b: [
P("Harder questions have two unknowns, such as the mass and the centre of mass, and describe **two** situations. Write a moments equation for each, and solve them together. Start afresh each time, because the reactions change when a load moves."),
X("A*", "A non-uniform rod \\(AB\\) of length 8 m and weight \\(W\\) N rests horizontally on supports at \\(C\\) and \\(D\\), where \\(AC = 2\\) m and \\(AD = 6\\) m. When a 30 N weight hangs from \\(A\\), the rod is about to tilt about \\(C\\). When instead a 90 N weight hangs from \\(B\\), it is about to tilt about \\(D\\). Find \\(W\\) and the distance of the centre of mass from \\(A\\).", ["Let the centre of mass be \\(x\\) m from \\(A\\).", "**First:** \\(R_D = 0\\). Moments about \\(C\\): \\(30 \\times 2 = W(x - 2)\\).", "**Second:** \\(R_C = 0\\). Moments about \\(D\\): \\(90 \\times 2 = W(6 - x)\\).", "Add the two equations, and \\(x\\) cancels: \\(60 + 180 = 4W\\), so \\(W = 60\\).", "\\(60 = 60(x - 2)\\), so \\(x = 3\\) m.", "Check: \\(60 \\times (6 - 3) = 180\\). Correct."], "\\(W = 60\\), 3 m from \\(A\\)"),
P("You could also divide one equation by the other to remove \\(W\\). Adding is quicker here, because \\((x - 2) + (6 - x) = 4\\)."),
N("A 4 m rod of weight 50 N has its centre of mass 1.5 m from \\(A\\). It balances on a single support when a 25 N weight hangs from \\(B\\). How far is the support from \\(A\\), in metres?", 2.33, "\\(2.33\\)", "Moments about the support at distance \\(d\\): \\(50(d - 1.5) = 25(4 - d)\\), so \\(75d = 175\\) and \\(d = 2.33\\) m."),
] } ],
sum: ["Non-uniform: the weight acts at an unknown point, distance \\(x\\) from one end.", "Forces balance and moments balance, exactly as for a uniform rod.", "Turn \"A is twice B\" into \\(R_A = 2R_B\\) and use the smaller as the letter.", "Two unknowns: one moments equation for each situation.", "Check: the centre of mass is nearer the support that carries more."] },
});
})();
