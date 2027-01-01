/* New versions, Physics Units 1 to 3 (v6.49). How versions work: js/variants.js.
   Only ever add to the end of a list: a version is remembered by its place in it. */
(() => {
const { sf, minus, pick, num, add, ctx, plot, curve } = VK;
const T = (head, ...rows) => ({ table: { head, rows } });
// A calculation: mk returns [question, mark lines, answer(s), unit, more for the check, more for the question].
const P = VK.P = (id, k, mk) => add(id, k, 150, r => {
  const a = mk(r); if (!a) return null;
  const [q, ms, v, unit = "", chk, more] = a;
  return { q, ms, marks: ms.length, check: { v: [].concat(v), unit, sf: 2, ...chk }, ...more };
});
const two = (hint) => ({ anyUnit: true, hint });
const g = 9.81, c = 3e8, h = 6.63e-34, e = 1.6e-19, me = 9.11e-31, sin = (d) => Math.sin(d * Math.PI / 180), cos = (d) => Math.cos(d * Math.PI / 180), tan = (d) => Math.tan(d * Math.PI / 180), deg = 180 / Math.PI;

/* ---------- Mechanics ---------- */
P("ph-mech.0", "suvat", r => {
  const u = num(r, 10, 32, 1), t = num(r, 0.5, 0.9, 0.1), a = num(r, 4, 8, 0.5), th = u * t, b = u * u / (2 * a);
  return [`A cyclist's path is blocked and a van driver, moving at ${sf(u)} m s⁻¹, sees it. The driver's reaction time is ${sf(t, 2)} s. The van then slows uniformly at ${sf(a)} m s⁻².\nCalculate the total distance the van travels before it stops.`, [`reaction distance = ${sf(u)} × ${sf(t, 2)} = ${sf(th)} m`, `use of v² = u² + 2as with v = 0`, `braking distance = ${sf(u)}² ÷ (2 × ${sf(a)}) = ${sf(b)} m`, `total = ${sf(th + b)} m`], th + b, "m"];
});
P("ph-mech.0", "up", r => {
  const u = num(r, 6, 18, 0.5), H = num(r, 5, 40, 1), v = Math.sqrt(u * u + 2 * g * H), t = (u + v) / g;
  return [`A stone is thrown vertically upwards at ${sf(u)} m s⁻¹ from the edge of a cliff ${sf(H)} m above the sea. Ignore air resistance.\nCalculate (a) its speed as it hits the sea and (b) the time it takes to get there.`, [`use of v² = u² + 2as, with the displacement ${sf(H)} m downwards`, `v = √(${sf(u)}² + 2 × 9.81 × ${sf(H)}) = ${sf(v)} m s⁻¹`, `taking down as positive, ${sf(v)} = −${sf(u)} + 9.81t`, `t = ${sf(t)} s`], [v, t], "", two("speed, then time, e.g. 20 m/s, 3.0 s")];
});
ctx("ph-mech.0", "think", [
  ["A ball is thrown straight up and caught again. A student says: \"At the top its velocity is zero, so its acceleration is zero too.\"\nExplain why the student is wrong.", ["the resultant force at the top is still the weight", "so the acceleration is still 9.81 m s⁻² downwards", "if it were zero, the velocity would stay zero and the ball would hang in the air"]],
  ["A student uses s = ut + ½at² for a skydiver's whole fall, from the plane to terminal velocity.\nExplain why this gives the wrong distance, and whether it is too big or too small.", ["the equation applies only when the acceleration is constant", "air resistance grows with speed, so the acceleration falls", "so the calculated distance is too big"]]]);
P("ph-mech.1", "vt", r => {
  const v = num(r, 4, 16, 1), t1 = num(r, 2, 5, 1), t2 = num(r, 5, 10, 1), t3 = num(r, 2, 4, 1), s = v * (t1 / 2 + t2 + t3 / 2), tt = t1 + t2 + t3;
  return [`The graph shows the velocity of a tram between two stops.\n(a) Calculate the distance between the stops.\n(b) Calculate the average velocity of the tram.\n(c) Calculate its acceleration in the first ${t1} s.`, [`distance = area under the graph = ½ × ${t1} × ${v} + ${t2} × ${v} + ½ × ${t3} × ${v}`, `= ${sf(s)} m`, `average velocity = ${sf(s)} ÷ ${tt} = ${sf(s / tt)} m s⁻¹`, `acceleration = gradient = ${v} ÷ ${t1} = ${sf(v / t1)} m s⁻²`], [s, s / tt, v / t1], "", two("three values in order, e.g. 80 m, 6.0 m/s, 2.0 m/s²"),
    { svg: plot({ title: `Velocity rises to ${v} metres per second in ${t1} seconds, stays constant for ${t2} seconds and falls to zero in ${t3} seconds`, x: { min: 0, max: 20, step: 2, label: "Time / s" }, y: { min: 0, max: 16, step: 2, label: "Velocity / m s⁻¹" }, lines: [{ p: [[0, 0], [t1, v], [t1 + t2, v], [tt, 0]] }] }) }];
});
ctx("ph-mech.1", "shape", [
  ["A ball is dropped and bounces twice. Take up as positive.\nDescribe the velocity–time graph, and explain the gradient of each sloping section.", ["it starts at zero and goes negative in a straight line", "at each bounce it jumps quickly from negative to positive", "each later speed is smaller, because energy is lost in each bounce", "every sloping section has the same gradient, −9.81 m s⁻², because only the weight acts"]],
  ["The displacement–time graph of a runner is a curve that gets steeper.\n(a) What does this show about the motion?\n(b) Explain how to find the velocity at 3.0 s from the graph.", ["the gradient is rising, so the runner is speeding up", "draw a tangent to the curve at 3.0 s", "use a large triangle to find the gradient of the tangent, which is the velocity"]]]);
P("ph-mech.2", "resultant", r => {
  const a = num(r, 20, 90, 1), b = num(r, 20, 90, 1), R = Math.hypot(a, b), th = Math.atan2(b, a) * deg;
  return [`Two tugs pull a ship. One pulls due east with a force of ${a} kN and the other due north with a force of ${b} kN.\nCalculate the size of the resultant force and its angle to due east.`, [`use of Pythagoras: √(${a}² + ${b}²)`, `resultant = ${sf(R)} kN`, `tan θ = ${b} ÷ ${a}`, `θ = ${sf(th)}° (north of east)`], [R, th], "", two("force, then angle, e.g. 50 kN, 40°")];
});
P("ph-mech.2", "slope", r => {
  const m = num(r, 2, 25, 0.5), a = num(r, 10, 40, 1);
  return [`A box of mass ${sf(m)} kg rests on a ramp at ${a}° to the horizontal.\nCalculate the components of its weight (a) down the slope and (b) at right angles to the slope.`, [`weight = ${sf(m)} × 9.81 = ${sf(m * g)} N`, `down the slope: W sin ${a}° = ${sf(m * g * sin(a))} N`, `at right angles: W cos ${a}° = ${sf(m * g * cos(a))} N`], [m * g * sin(a), m * g * cos(a)], "", two("down the slope, then at right angles, e.g. 20 N, 50 N")];
});
P("ph-mech.3", "horiz", r => {
  const H = num(r, 0.8, 30, 0.2), u = num(r, 3, 25, 0.5), t = Math.sqrt(2 * H / g);
  return [`A ball leaves a ledge horizontally at ${sf(u)} m s⁻¹. The ledge is ${sf(H)} m above level ground. Ignore air resistance.\nCalculate how far from the foot of the ledge the ball lands.`, [`vertical motion: s = ½gt², with zero initial vertical velocity`, `t = √(2 × ${sf(H)} ÷ 9.81) = ${sf(t)} s`, `horizontal distance = ${sf(u)} × ${sf(t)} = ${sf(u * t)} m`], u * t, "m"];
});
P("ph-mech.3", "angled", r => {
  const u = num(r, 12, 40, 1), a = num(r, 20, 65, 1), t = 2 * u * sin(a) / g, H = (u * sin(a)) ** 2 / (2 * g);
  return [`An arrow is fired at ${u} m s⁻¹ at ${a}° above the horizontal over level ground. Ignore air resistance and the height of the archer.\nCalculate (a) its greatest height and (b) its range.`, [`vertical component = ${u} sin ${a}° = ${sf(u * sin(a))} m s⁻¹`, `greatest height = ${sf(u * sin(a))}² ÷ (2 × 9.81) = ${sf(H)} m`, `time in the air = 2 × ${sf(u * sin(a))} ÷ 9.81 = ${sf(t)} s`, `range = ${u} cos ${a}° × ${sf(t)} = ${sf(u * cos(a) * t)} m`], [H, u * cos(a) * t], "", two("height, then range, e.g. 12 m, 60 m")];
});
ctx("ph-mech.3", "air", [
  ["A real golf ball lands closer than the distance calculated without air resistance.\nExplain why, and describe how the shape of its path changes.", ["air resistance acts opposite to the velocity, so the horizontal velocity falls", "the vertical component is also reduced, so it doesn't rise as high", "the path isn't symmetrical: it comes down more steeply than it went up"]]]);
P("ph-mech.4", "lift", r => {
  const m = num(r, 45, 95, 1), a = num(r, 0.5, 2.5, 0.1), up = r() < 0.5, N = m * (g + (up ? a : -a));
  return [`A person of mass ${m} kg stands on scales in a lift. The lift accelerates ${up ? "upwards" : "downwards"} at ${sf(a, 2)} m s⁻².\nCalculate the force from the scales on the person.`, [`weight = ${m} × 9.81 = ${sf(m * g)} N`, up ? `resultant upwards: N − W = ma` : `resultant downwards: W − N = ma`, `N = ${sf(m * g)} ${up ? "+" : "−"} ${m} × ${sf(a, 2)} = ${sf(N)} N`], N, "N"];
});
P("ph-mech.4", "tow", r => {
  const M = num(r, 1000, 1800, 50), m = num(r, 300, 900, 50), F = num(r, 3000, 5500, 100), R1 = num(r, 300, 600, 50), R2 = num(r, 200, 500, 50), a = (F - R1 - R2) / (M + m);
  return [`A car of mass ${M} kg pulls a trailer of mass ${m} kg along a level road. The driving force is ${F} N. Resistive forces of ${R1} N act on the car and ${R2} N on the trailer.\nCalculate (a) the acceleration and (b) the tension in the tow bar.`, [`resultant force = ${F} − ${R1} − ${R2} = ${F - R1 - R2} N`, `a = ${F - R1 - R2} ÷ ${M + m} = ${sf(a)} m s⁻²`, `for the trailer: T − ${R2} = ${m} × ${sf(a)}`, `T = ${sf(R2 + m * a)} N`], [a, R2 + m * a], "", two("acceleration, then tension, e.g. 1.5 m/s², 1200 N")];
});
ctx("ph-mech.4", "terminal", [
  ["A raindrop falls from a cloud.\nExplain why it reaches the ground at a steady speed, and why a larger drop falls faster.", ["air resistance increases as the drop speeds up", "until it equals the weight, so the resultant force and the acceleration are zero", "a larger drop has a greater weight compared with its area", "so it must move faster before the air resistance balances the weight"]]]);
P("ph-mech.5", "planet", r => {
  const [n, G] = pick(r, [["Mars", 3.7], ["the Moon", 1.62], ["Jupiter", 24.8], ["Mercury", 3.7], ["Saturn", 10.4]]), W = num(r, 120, 950, 10), m = W / g;
  return [`A space probe weighs ${W} N on the Earth. Calculate its weight on ${n}, where g = ${G} N kg⁻¹.`, [`mass = ${W} ÷ 9.81 = ${sf(m)} kg, and this doesn't change`, `weight on ${n} = ${sf(m)} × ${G} = ${sf(m * G)} N`], m * G, "N"];
});
P("ph-mech.5", "cp1", r => {
  const G = num(r, 9.5, 10.1, 0.02), h1 = num(r, 0.3, 0.5, 0.05), h2 = num(r, 1, 1.5, 0.05), a = 2 * h1 / G, b = 2 * h2 / G, A = Number(a.toPrecision(3)), B = Number(b.toPrecision(3)), m = (h2 - h1) / (B - A);
  return [`In core practical 1, a student plots the height fallen h against t². The line of best fit goes through (${A.toPrecision(3)} s², ${h1.toFixed(2)} m) and (${B.toPrecision(3)} s², ${h2.toFixed(2)} m).\n(a) Use the points to find g.\n(b) Calculate the percentage difference from 9.81 m s⁻².`, [`gradient = (${h2.toFixed(2)} − ${h1.toFixed(2)}) ÷ (${B.toPrecision(3)} − ${A.toPrecision(3)}) = ${sf(m)} m s⁻²`, `h = ½gt², so g = 2 × gradient = ${sf(2 * m)} m s⁻²`, `percentage difference = ${sf(Math.abs(2 * m - g) / g * 100, 2)}%`], 2 * m, "m s^-2", { hint: "part (a), with its unit" }];
});
ctx("ph-mech.5", "method", [
  ["A student drops a steel ball from an electromagnet onto a trapdoor. An electronic timer starts when the magnet is switched off and stops when the trapdoor opens.\n(a) The measured times are all slightly too long. Suggest why.\n(b) What type of error is this?\n(c) Explain how a graph of h against t² still shows that there is a problem.", ["the magnet keeps some magnetism for a moment after it is switched off, so the ball leaves late", "a systematic error", "the line doesn't pass through the origin (or is slightly curved)"]],
  ["Explain the difference between mass and weight, and explain why two objects of different mass fall with the same acceleration in a vacuum.", ["mass is the amount of matter in kg, and weight is the force of gravity on it, in N", "weight is proportional to mass: W = mg", "a = F ÷ m = mg ÷ m = g, so the mass cancels"]]]);
ctx("ph-mech.6", "pairs", [
  ["A person stands still on the floor.\nA student says that the weight of the person and the push of the floor are a Newton's third law pair.\nGive three reasons why they aren't.", ["both forces act on the same body, and a third law pair acts on two different bodies", "they are different types of force: one is gravitational and the other is a contact force", "they aren't always equal, for example when the person jumps or is in a lift that accelerates"]],
  ["A rocket accelerates in space, where there is no air.\nExplain how this is possible, using Newton's laws.", ["the rocket pushes the exhaust gases backwards", "by the third law, the gases push the rocket forwards with an equal force", "this is a resultant force on the rocket, so by the second law it accelerates"]],
  ["A horse pulls a cart. \"The cart pulls back on the horse with the same force, so nothing can move.\"\nExplain the mistake.", ["the two forces act on different bodies, so they don't cancel", "the cart accelerates if the horse's pull is greater than the friction on the cart", "the horse moves forwards because the ground pushes forwards on its hooves more than the cart pulls back"]],
  ["Two magnets, one of mass 50 g and one of mass 150 g, repel each other on a smooth table.\n(a) Compare the forces on them.\n(b) Compare their accelerations at the start.\n(c) State three things that a third law pair always has in common.", ["the forces are equal in size and opposite in direction", "a = F ÷ m, so the 50 g magnet has three times the acceleration of the other", "the two forces have the same size, are the same type, and act for the same time (along the same line)"]]]);
P("ph-mech.7", "stick", r => {
  const m1 = num(r, 0.5, 3, 0.1), m2 = num(r, 0.5, 3, 0.1), u = num(r, 1, 6, 0.1), v = m1 * u / (m1 + m2), E1 = 0.5 * m1 * u * u, E2 = 0.5 * (m1 + m2) * v * v;
  return [`A trolley of mass ${sf(m1, 2)} kg moves at ${sf(u, 2)} m s⁻¹ and hits a stationary trolley of mass ${sf(m2, 2)} kg. They join together.\nCalculate (a) their velocity afterwards and (b) the kinetic energy lost.`, [`momentum before = ${sf(m1, 2)} × ${sf(u, 2)} = ${sf(m1 * u)} kg m s⁻¹`, `v = ${sf(m1 * u)} ÷ ${sf(m1 + m2)} = ${sf(v)} m s⁻¹`, `kinetic energy before = ${sf(E1)} J and after = ${sf(E2)} J`, `energy lost = ${sf(E1 - E2)} J`], [v, E1 - E2], "", two("velocity, then energy, e.g. 1.2 m/s, 3.0 J")];
});
P("ph-mech.7", "recoil", r => {
  const m = num(r, 4, 20, 1), M = num(r, 2, 6, 0.2), v = num(r, 200, 450, 10), V = m / 1000 * v / M;
  return [`A rifle of mass ${sf(M, 2)} kg fires a bullet of mass ${m} g at ${v} m s⁻¹.\nCalculate the speed at which the rifle recoils.`, [`total momentum is zero before and after`, `${m} × 10⁻³ × ${v} = ${sf(M, 2)} × V`, `V = ${sf(V)} m s⁻¹`], V, "m s^-1"];
});
P("ph-mech.8", "seesaw", r => {
  const W1 = num(r, 250, 600, 10), d = num(r, 0.8, 1.8, 0.1), W2 = num(r, 300, 800, 10), x = W1 * d / W2;
  if (x > 2.2) return null;
  return [`A uniform see-saw is pivoted at its centre. A child of weight ${W1} N sits ${sf(d, 2)} m from the pivot.\nCalculate how far from the pivot a person of weight ${W2} N must sit to balance it, and explain why the weight of the see-saw can be ignored.`, [`moments about the pivot: ${W1} × ${sf(d, 2)} = ${W2} × x`, `x = ${sf(x)} m`, `its weight acts at its centre, which is at the pivot, so it has no moment`], x, "m"];
});
P("ph-mech.8", "bridge", r => {
  const L = num(r, 4, 10, 1), W = num(r, 400, 1200, 50), F = num(r, 300, 900, 50), d = num(r, 0.5, L - 0.5, 0.5), B = (W * L / 2 + F * d) / L;
  return [`A uniform beam ${L}.0 m long weighs ${W} N. It is supported at its two ends, A and B. A person of weight ${F} N stands ${sf(d, 2)} m from A.\nCalculate the upward force from each support.`, [`moments about A: F(B) × ${L} = ${W} × ${L / 2} + ${F} × ${sf(d, 2)}`, `force at B = ${sf(B)} N`, `total upward force = ${W + F} N`, `force at A = ${W + F} − ${sf(B)} = ${sf(W + F - B)} N`], [W + F - B, B], "N", { hint: "A then B, in N" }];
});
ctx("ph-mech.8", "cg", [
  ["Explain why a racing car is low and wide.", ["it has a low centre of gravity and a wide base", "when it tilts, the line of action of its weight stays inside the wheels for longer", "so the moment of the weight turns it back, and it is less likely to roll over"]]]);
P("ph-mech.9", "stop", r => {
  const m = num(r, 900, 2000, 50), v = num(r, 10, 32, 1), F = num(r, 4, 10, 0.5), E = 0.5 * m * v * v;
  return [`A car of mass ${m} kg travels at ${v} m s⁻¹. The brakes give a constant force of ${sf(F, 2)} kN.\nUse energy to calculate the braking distance.`, [`kinetic energy = ½ × ${m} × ${v}² = ${sf(E)} J`, `work done by the brakes: F × s = kinetic energy`, `s = ${sf(E)} ÷ ${sf(F * 1000)} = ${sf(E / F / 1000)} m`], E / F / 1000, "m"];
});
P("ph-mech.9", "angle", r => {
  const F = num(r, 40, 200, 5), a = num(r, 15, 50, 1), s = num(r, 10, 80, 1);
  return [`A suitcase is pulled ${s} m along level ground by a strap at ${a}° to the horizontal. The force in the strap is ${F} N.\nCalculate the work done by the strap, and explain why the vertical part of the force does no work.`, [`component along the motion = ${F} cos ${a}° = ${sf(F * cos(a))} N`, `work done = ${sf(F * cos(a))} × ${s} = ${sf(F * cos(a) * s)} J`, `there is no movement in the vertical direction`], F * cos(a) * s, "J"];
});
P("ph-mech.10", "slide", r => {
  const m = num(r, 20, 60, 1), H = num(r, 2, 6, 0.2), v = Number((Math.sqrt(2 * g * H) * num(r, 0.5, 0.85, 0.05)).toFixed(1)), L = Number((H * num(r, 1.8, 3, 0.1)).toFixed(1)), Ep = m * g * H, Ek = 0.5 * m * v * v;
  return [`A child of mass ${m} kg goes down a slide ${sf(L, 2)} m long, from rest. The top is ${sf(H, 2)} m above the bottom, where the child's speed is ${sf(v, 2)} m s⁻¹.\nCalculate the average frictional force on the child.`, [`potential energy lost = ${m} × 9.81 × ${sf(H, 2)} = ${sf(Ep)} J`, `kinetic energy gained = ½ × ${m} × ${sf(v, 2)}² = ${sf(Ek)} J`, `work done against friction = ${sf(Ep - Ek)} J`, `force = ${sf(Ep - Ek)} ÷ ${sf(L, 2)} = ${sf((Ep - Ek) / L)} N`], (Ep - Ek) / L, "N"];
});
P("ph-mech.10", "pend", r => {
  const L = num(r, 0.6, 2.5, 0.1), a = num(r, 15, 60, 1), H = L * (1 - cos(a)), v = Math.sqrt(2 * g * H);
  return [`A pendulum has a string ${sf(L, 2)} m long. It is released from rest with the string at ${a}° to the vertical.\nCalculate its speed at the lowest point. Ignore air resistance.`, [`height lost = ${sf(L, 2)} − ${sf(L, 2)} cos ${a}° = ${sf(H)} m`, `mgh = ½mv², so the mass cancels`, `v = √(2 × 9.81 × ${sf(H)}) = ${sf(v)} m s⁻¹`], v, "m s^-1"];
});
ctx("ph-mech.10", "where", [
  ["A ball is dropped from 1.5 m and bounces to 1.1 m.\n(a) Calculate the percentage of its energy lost.\n(b) State where this energy goes.\n(c) Explain why this doesn't break the law of conservation of energy.", ["energy is proportional to height: (1.5 − 1.1) ÷ 1.5 = 27%", "to thermal energy in the ball and floor (and some sound)", "the total energy is the same: it has only been transferred to other stores"]]]);
P("ph-mech.11", "motor", r => {
  const m = num(r, 200, 900, 10), H = num(r, 8, 40, 1), t = num(r, 10, 40, 1), ef = num(r, 0.55, 0.9, 0.01), Pu = m * g * H / t, Pin = Math.round(Pu / ef / 100) * 100;
  return [`A crane's motor lifts a load of ${m} kg through ${H} m in ${t} s at a steady speed. The electrical power supplied is ${sf(Pin / 1000)} kW.\nCalculate the efficiency of the motor.`, [`useful energy = ${m} × 9.81 × ${H} = ${sf(m * g * H)} J`, `useful power = ${sf(m * g * H)} ÷ ${t} = ${sf(Pu)} W`, `efficiency = ${sf(Pu)} ÷ ${sf(Number(sf(Pin / 1000)) * 1000)} = ${sf(Pu / Number(sf(Pin / 1000)) / 10)}%`], Pu / Number(sf(Pin / 1000)) / 10, "", { hint: "as a percentage, e.g. 75" }];
});
P("ph-mech.11", "hill", r => {
  const m = num(r, 900, 1800, 50), v = num(r, 10, 25, 1), a = num(r, 3, 9, 1), R = num(r, 300, 900, 50), F = R + m * g * sin(a);
  return [`A car of mass ${m} kg goes up a hill at a steady ${v} m s⁻¹. The road is at ${a}° to the horizontal, and resistive forces total ${R} N.\nCalculate the useful power of the engine.`, [`component of weight down the slope = ${m} × 9.81 × sin ${a}° = ${sf(m * g * sin(a))} N`, `driving force = ${sf(m * g * sin(a))} + ${R} = ${sf(F)} N`, `P = Fv = ${sf(F)} × ${v} = ${sf(F * v)} W`], F * v, "W"];
});

/* ---------- Materials ---------- */
P("ph-mat.0", "float", r => {
  const d = num(r, 250, 900, 10), V = num(r, 1, 9, 0.1);
  return [`A block of wood has a density of ${d} kg m⁻³ and a volume of ${sf(V, 2)} × 10⁻³ m³. It floats in water of density 1000 kg m⁻³.\nCalculate (a) the upthrust on it and (b) the volume of the block that is under water.`, [`weight = ${d} × ${sf(V, 2)} × 10⁻³ × 9.81 = ${sf(d * V * g / 1000)} N`, `it floats, so the upthrust equals the weight: ${sf(d * V * g / 1000)} N`, `volume of water displaced = upthrust ÷ (1000 × 9.81)`, `= ${sf(d * V / 1e6)} m³`], [d * V * g / 1000, d * V / 1e6], "", two("upthrust, then volume, e.g. 20 N, 2.0 × 10^-3 m³")];
});
P("ph-mat.0", "balloon", r => {
  const V = num(r, 2, 12, 0.5), m = num(r, 0.5, 1.5, 0.1), net = V * (1.2 - 0.18) * g - m * g;
  return [`A balloon holds ${sf(V)} m³ of helium of density 0.18 kg m⁻³. The balloon skin has a mass of ${sf(m, 2)} kg. The density of air is 1.2 kg m⁻³.\nCalculate the tension in the string that holds it still.`, [`upthrust = 1.2 × ${sf(V)} × 9.81 = ${sf(1.2 * V * g)} N`, `weight = (0.18 × ${sf(V)} + ${sf(m, 2)}) × 9.81 = ${sf((0.18 * V + m) * g)} N`, `tension = upthrust − weight = ${sf(net)} N`], net, "N", { tol: 0.02 }];
});
P("ph-mat.1", "stokes", r => {
  const R = num(r, 0.5, 2, 0.1), rs = pick(r, [[7800, "steel"], [2700, "aluminium"], [2500, "glass"]]), rf = pick(r, [1260, 920, 880]), eta = num(r, 0.3, 1.6, 0.05), v = 2 * (R / 1000) ** 2 * g * (rs[0] - rf) / (9 * eta);
  return [`${rs[1] === "aluminium" ? "An" : "A"} ${rs[1]} sphere of radius ${sf(R, 2)} mm and density ${rs[0]} kg m⁻³ falls at terminal velocity through a liquid of density ${rf} kg m⁻³ and viscosity ${sf(eta)} Pa s.\nCalculate the terminal velocity.`, [`at terminal velocity: weight = upthrust + 6πηrv`, `weight − upthrust = (4/3)πr³(${rs[0]} − ${rf}) × 9.81 = ${sf(4 / 3 * Math.PI * (R / 1000) ** 3 * (rs[0] - rf) * g)} N`, `v = ${sf(v)} m s⁻¹`], v, "m s^-1"];
});
ctx("ph-mat.1", "practice", [
  ["A student times a ball falling between two marks in a tube of oil. The top mark is just below the surface.\n(a) Explain why this could give a wrong viscosity, and whether the value is too high or too low.\n(b) Explain why a wide tube is used.", ["the ball may still be speeding up, so it hasn't reached terminal velocity", "the average speed is too low, so the calculated viscosity is too high", "in a narrow tube the walls affect the flow round the ball, so Stokes' law doesn't apply"]],
  ["Engine oil flows slowly when a car starts on a cold morning, and more easily after ten minutes.\n(a) Explain why.\n(b) State the three forces on a sphere that falls through the oil at a steady speed, with their directions.\n(c) Write an equation that links them.", ["the viscosity of a liquid falls as its temperature rises", "weight acts downwards, and upthrust and viscous drag act upwards", "weight = upthrust + drag"]]]);
P("ph-mat.2", "springs", r => {
  const k = num(r, 20, 90, 5), F = num(r, 2, 12, 0.5), par = r() < 0.5, x = par ? F / (2 * k) : 2 * F / k;
  return [`Two identical springs each have a stiffness of ${k} N m⁻¹. They are joined ${par ? "side by side (in parallel)" : "end to end (in series)"}, and a load of ${sf(F, 2)} N hangs from them.\nCalculate the extension of the combination and its combined stiffness.`, [par ? `each spring carries half the load: ${sf(F / 2)} N` : `each spring carries the full load and extends by ${sf(F, 2)} ÷ ${k} = ${sf(F / k)} m`, `extension = ${sf(x)} m`, `combined stiffness = ${sf(F, 2)} ÷ ${sf(x)} = ${sf(F / x)} N m⁻¹`], [x, F / x], "", two("extension, then stiffness, e.g. 0.12 m, 40 N/m")];
});
ctx("ph-mat.2", "graph", [
  ["The graph shows force against extension for a metal wire.\n(a) Use the graph to find the stiffness of the wire.\n(b) Describe what happens to the wire if the force is removed at point Q.", ["use the straight part: 80 N ÷ 2.0 × 10⁻³ m", "= 4.0 × 10⁴ N m⁻¹", "it has passed the elastic limit, so it is plastically deformed", "it gets shorter along a line parallel to the straight part, and is left with a permanent extension"],
    { svg: plot({ title: "Force rises in a straight line to 80 newtons at 2 millimetres, then curves over to 100 newtons at 6 millimetres, point Q", x: { min: 0, max: 7, step: 1, label: "Extension / mm" }, y: { min: 0, max: 120, step: 20, label: "Force / N" }, lines: [{ p: [[0, 0], [2, 80], [2.4, 89], [3, 94], [4, 97], [6, 100]] }], notes: [[6, 106, "Q"]] }) }],
  ["Explain the meaning of each term for a metal wire.\n(a) limit of proportionality\n(b) elastic limit\n(c) yield point", ["(a) the point after which force is no longer proportional to extension", "(b) the largest force after which the wire still returns to its original length", "(c) the point where the wire starts to extend a lot for little or no extra force"]]]);
P("ph-mat.3", "young", r => {
  const [n, E] = pick(r, [["steel", 2e11], ["copper", 1.2e11], ["brass", 1e11], ["aluminium", 7e10]]), d = num(r, 0.3, 1, 0.02), L = num(r, 1.2, 3, 0.1), F = num(r, 10, 60, 1), A = Math.PI * (d / 2000) ** 2, s = F / A, x = s * L / E;
  return [`A ${n} wire has a diameter of ${d.toFixed(2)} mm and a length of ${sf(L)} m. The Young modulus of ${n} is ${sf(E, 2)} Pa. A force of ${F} N stretches it elastically.\nCalculate (a) the stress in the wire and (b) its extension.`, [`area = π × (${(d / 2).toFixed(2)} × 10⁻³)² = ${sf(A)} m²`, `stress = ${F} ÷ ${sf(A)} = ${sf(s)} Pa`, `strain = stress ÷ E = ${sf(s / E)}`, `extension = ${sf(s / E)} × ${sf(L)} = ${sf(x)} m`], [s, x], "", two("stress, then extension, e.g. 1.5 × 10^8 Pa, 1.2 × 10^-3 m")];
});
ctx("ph-mat.3", "compare", [
  ["The graph shows stress against strain for materials P and Q, up to the points where they break.\n(a) Which has the greater Young modulus? Explain.\n(b) Which is brittle? Explain.\n(c) Suggest which would be better for a car's crumple zone.", ["P, because its straight part has the steeper gradient", "P, because it breaks with no plastic deformation", "Q, because it can deform a lot and absorb more energy before it breaks (a larger area under the graph)"],
    { svg: plot({ title: "P is a steep straight line ending at stress 400 and strain 0.4 percent; Q is less steep, curves over at stress 200 and breaks at strain 5 percent", x: { min: 0, max: 6, step: 1, label: "Strain / %" }, y: { min: 0, max: 500, step: 100, label: "Stress / MPa" }, lines: [{ p: [[0, 0], [0.4, 400]], name: "P", at: [0.5, 420] }, { p: [[0, 0], [0.4, 180], [0.8, 215], [1.5, 235], [3, 260], [4.2, 265], [5, 245]], name: "Q", at: [4.6, 280] }] }) }],
  ["In core practical 3 a student measures the diameter of the wire once, with a ruler.\nSuggest two improvements. Then explain why the diameter matters so much.", ["use a micrometer, which has a resolution of 0.01 mm", "measure at several places and in directions at right angles, and find the mean", "the diameter is squared in the area, so its percentage uncertainty is doubled in the Young modulus"]]]);
P("ph-mat.4", "catapult", r => {
  const F = num(r, 20, 90, 2), x = num(r, 0.1, 0.4, 0.02), m = num(r, 20, 90, 5), E = 0.5 * F * x, v = Math.sqrt(2 * E * 1000 / m);
  return [`A catapult's rubber obeys Hooke's law. A force of ${F} N stretches it by ${x.toFixed(2)} m. It fires a stone of mass ${m} g.\nCalculate (a) the energy stored and (b) the greatest possible speed of the stone.`, [`energy = ½ × ${F} × ${x.toFixed(2)} = ${sf(E)} J`, `½mv² = ${sf(E)} J`, `v = √(2 × ${sf(E)} ÷ ${sf(m / 1000)}) = ${sf(v)} m s⁻¹`], [E, v], "", two("energy, then speed, e.g. 5.0 J, 12 m/s")];
});
ctx("ph-mat.4", "area", [
  ["The graph shows force against extension for a rubber band when it is loaded (L) and unloaded (U).\n(a) What does the area under line L represent?\n(b) What does the area between the lines represent?\n(c) Explain why car tyres get warm on a long journey.", ["the work done to stretch the band (the energy stored)", "the energy transferred to thermal energy in the rubber", "the rubber is squashed and released with every turn, and some energy is transferred to heat each time"],
    { svg: plot({ title: "Loading curve L lies above unloading curve U; both go from zero to 10 newtons at 30 centimetres", x: { min: 0, max: 30, step: 5, label: "Extension / cm" }, y: { min: 0, max: 10, step: 2, label: "Force / N" }, lines: [{ p: [[0, 0], [3, 2.5], [8, 4.6], [15, 6.2], [22, 7.6], [27, 9], [30, 10]], name: "L", at: [10, 6.1] }, { p: [[0, 0], [3, 1.2], [8, 2.6], [15, 4.1], [22, 5.8], [27, 8], [30, 10]], name: "U", at: [17, 3.5] }] }) }],
  ["A spring with a stiffness of 250 N m⁻¹ is stretched from an extension of 4.0 cm to one of 8.0 cm.\n(a) Calculate the extra energy stored.\n(b) Explain why it isn't the same as stretching it from 0 to 4.0 cm.", ["energy at 8.0 cm = ½ × 250 × 0.080² = 0.80 J", "energy at 4.0 cm = ½ × 250 × 0.040² = 0.20 J, so 0.60 J extra", "the force is larger over the second 4.0 cm, so more work is done (energy ∝ x²)"]]]);

/* ---------- Waves ---------- */
P("ph-wave.0", "vfl", r => {
  const [n, v, f0, f1, u, k] = pick(r, [["sound in air", 340, 200, 900, "Hz", 1], ["ultrasound in water", 1500, 20, 90, "kHz", 1e3], ["a microwave in air", 3e8, 2, 12, "GHz", 1e9]]), f = num(r, f0, f1, k === 1 ? 10 : 1), L = v / (f * k);
  return [`A wave of ${n} travels at ${sf(v)} m s⁻¹ and has a frequency of ${f} ${u}.\nCalculate (a) its wavelength and (b) its period.`, [`λ = v ÷ f = ${sf(v)} ÷ ${sf(f * k)}`, `= ${sf(L)} m`, `T = 1 ÷ f = ${sf(1 / (f * k))} s`], [L, 1 / (f * k)], "", two("wavelength, then period, e.g. 0.50 m, 2.0 × 10^-3 s")];
});
ctx("ph-wave.0", "graphs", [
  ["The graph shows the displacement of one point on a wave. The wave travels at 12 m s⁻¹.\n(a) State the amplitude and the period.\n(b) Calculate the wavelength.", ["amplitude = 3.0 cm", "period = 0.40 s", "f = 1 ÷ 0.40 = 2.5 Hz", "λ = 12 ÷ 2.5 = 4.8 m"],
    { svg: plot({ title: "A sine wave of amplitude 3 centimetres that repeats every 0.4 seconds", x: { min: 0, max: 1, step: 0.1, label: "Time / s" }, y: { min: -4, max: 4, step: 1, label: "Displacement / cm" }, lines: [{ p: curve(t => 3 * Math.sin(2 * Math.PI * t / 0.4), 0, 1, 100) }] }) }],
  ["A loudspeaker makes a sound wave in air.\n(a) Describe how an air particle moves as the wave passes.\n(b) Explain what is meant by a compression.\n(c) What does one wavelength equal in terms of compressions?", ["it vibrates backwards and forwards parallel to the direction in which the wave travels, and doesn't travel with it", "a region where particles are closer together than normal, so the pressure is higher", "the distance between the centres of two neighbouring compressions"]]]);
P("ph-wave.1", "sound", r => {
  const f = num(r, 1500, 5000, 100), n = num(r, 4, 9, 1), v = num(r, 330, 350, 1), d = Number((n * v / f).toFixed(3));
  return [`In core practical 4, two microphones start side by side and their oscilloscope traces are in phase. One microphone is moved ${sf(d * 100)} cm away, and the traces come back into phase ${n} times. The frequency is ${f} Hz.\nCalculate the speed of sound.`, [`${n} wavelengths = ${sf(d)} m, so λ = ${sf(d / n)} m`, `v = fλ = ${f} × ${sf(d / n)}`, `= ${sf(f * d / n)} m s⁻¹`], f * d / n, "m s^-1", { tol: 0.015 }];
});
ctx("ph-wave.1", "scope", [
  ["An oscilloscope trace repeats every 4.0 divisions. The time base is 0.10 ms per division.\n(a) Calculate the frequency of the sound.\n(b) Explain why you should measure several cycles on the screen.", ["period = 4.0 × 0.10 ms = 4.0 × 10⁻⁴ s", "f = 1 ÷ (4.0 × 10⁻⁴) = 2500 Hz", "a longer distance on the screen has a smaller percentage uncertainty"]],
  ["A student does core practical 4 near a wall and finds it hard to tell when the traces are in phase.\n(a) Suggest why the wall matters.\n(b) Suggest one improvement.\n(c) Explain how a graph could be used to find the wavelength from several readings.", ["sound reflects from the wall and superposes with the direct sound", "work away from hard surfaces (or put soft material on them)", "plot distance moved against the number of times the traces are in phase: the gradient is the wavelength"]]]);
P("ph-wave.2", "path", r => {
  const L = num(r, 0.2, 0.8, 0.02), n = pick(r, [1, 1.5, 2, 2.5, 3, 3.5]), a = num(r, 2, 5, 0.1), b = Number((a + n * L).toFixed(2)), loud = n % 1 === 0;
  return [`Two speakers give out sound in phase, with a wavelength of ${L.toFixed(2)} m. A microphone is ${a.toFixed(2)} m from one speaker and ${b.toFixed(2)} m from the other.\n(a) Calculate the path difference as a number of wavelengths.\n(b) Explain whether the sound is loud or quiet there.`, [`path difference = ${b.toFixed(2)} − ${a.toFixed(2)} = ${(n * L).toFixed(2)} m`, `= ${n} wavelengths`, loud ? `a whole number of wavelengths, so the waves arrive in phase` : `an odd number of half wavelengths, so the waves arrive in antiphase`, loud ? `they interfere constructively, and the sound is loud` : `they interfere destructively, and the sound is quiet`], n, "", { hint: "part (a), a number", tol: 0.02 }];
});
ctx("ph-wave.2", "coherent", [
  ["Two identical lamps shine on a wall, and no interference pattern is seen.\nExplain why, and explain how one laser and two slits can produce a pattern.", ["the two lamps aren't coherent: the phase difference between their light changes all the time at random", "so bright and dark places move too fast to be seen", "light from one laser reaches both slits, so the two slits act as coherent sources", "with a constant phase difference, the bright and dark fringes stay in the same place"]],
  ["Two points on a progressive wave of wavelength 0.80 m are 1.0 m apart.\n(a) Calculate their phase difference in radians.\n(b) State the phase difference between two neighbouring crests.", ["1.0 ÷ 0.80 = 1.25 wavelengths", "1.25 × 2π = 7.85 rad (5π/2, the same as π/2)", "2π rad (360°)"]]]);
P("ph-wave.3", "string", r => {
  const L = num(r, 0.5, 1.5, 0.05), mu = num(r, 0.4, 3, 0.1), M = num(r, 0.3, 2, 0.1), Te = M * g, v = Math.sqrt(Te / (mu / 1000)), f = v / (2 * L);
  return [`A string ${L.toFixed(2)} m long is stretched by a hanging mass of ${sf(M, 2)} kg. Its mass per unit length is ${sf(mu, 2)} × 10⁻³ kg m⁻¹.\nCalculate the frequency of its first harmonic.`, [`tension = ${sf(M, 2)} × 9.81 = ${sf(Te)} N`, `v = √(${sf(Te)} ÷ ${sf(mu / 1000, 2)}) = ${sf(v)} m s⁻¹`, `λ = 2 × ${L.toFixed(2)} = ${(2 * L).toFixed(2)} m`, `f = ${sf(v)} ÷ ${(2 * L).toFixed(2)} = ${sf(f)} Hz`], f, "Hz"];
});
ctx("ph-wave.3", "compare", [
  ["Give three differences between a standing wave and a travelling (progressive) wave.", ["a standing wave doesn't transfer energy along it, and a travelling wave does", "the amplitude varies from zero at nodes to a maximum at antinodes, but is the same everywhere on a travelling wave", "all points between two nodes vibrate in phase, but on a travelling wave the phase changes along the wavelength"]],
  ["Microwaves reflect from a metal sheet. A detector moved between the transmitter and the sheet finds minima 1.4 cm apart.\n(a) Explain why there are minima.\n(b) Calculate the frequency of the microwaves.", ["the incident and reflected waves superpose to form a standing wave, and minima are at the nodes", "nodes are half a wavelength apart, so λ = 2.8 cm", "f = 3.00 × 10⁸ ÷ 0.028 = 1.07 × 10¹⁰ Hz"]]]);
P("ph-wave.4", "lamp", r => {
  const Pw = num(r, 5, 100, 5), d = num(r, 0.5, 4, 0.1), I = Pw / (4 * Math.PI * d * d), A = num(r, 2, 20, 1);
  return [`A lamp gives out ${Pw} W of light equally in all directions.\n(a) Calculate the intensity ${sf(d, 2)} m from the lamp.\n(b) Calculate the power falling on a light sensor of area ${A} cm² there.`, [`area of a sphere = 4π × ${sf(d, 2)}² = ${sf(4 * Math.PI * d * d)} m²`, `I = ${Pw} ÷ ${sf(4 * Math.PI * d * d)} = ${sf(I)} W m⁻²`, `P = ${sf(I)} × ${A} × 10⁻⁴ = ${sf(I * A * 1e-4)} W`], [I, I * A * 1e-4], "", two("intensity, then power, e.g. 3.0 W/m², 2.0 × 10^-3 W")];
});
ctx("ph-wave.4", "beam", [
  ["A laser pointer has a power of 1.0 mW, far less than a 10 W lamp, but it is more dangerous to the eye.\nExplain why.", ["the laser beam is very narrow and hardly spreads out", "so its power falls on a very small area and the intensity (P ÷ A) is large", "the lamp's light spreads in all directions, so its intensity at the eye is much lower"]],
  ["The intensity of a wave is proportional to the square of its amplitude.\n(a) By what factor does the intensity change if the amplitude is tripled?\n(b) The intensity from a point source falls to a quarter. By what factor has the distance changed?", ["it becomes 9 times larger", "intensity is proportional to 1 ÷ d²", "the distance has doubled"]]]);
P("ph-wave.5", "refract", r => {
  const n = num(r, 1.3, 1.7, 0.01), a = num(r, 20, 75, 1), b = Math.asin(sin(a) / n) * deg;
  return [`Light in air hits a flat block of refractive index ${n.toFixed(2)} at an angle of incidence of ${a}°.\nCalculate (a) the angle of refraction and (b) the speed of light in the block.`, [`sin ${a}° = ${n.toFixed(2)} × sin r`, `r = ${sf(b)}°`, `v = 3.00 × 10⁸ ÷ ${n.toFixed(2)} = ${sf(c / n)} m s⁻¹`], [b, c / n], "", two("angle, then speed, e.g. 30°, 2.0 × 10^8 m/s")];
});
P("ph-wave.5", "crit", r => {
  const n1 = num(r, 1.48, 1.75, 0.01), n2 = pick(r, [1, 1.33, 1.44]), C = Math.asin(n2 / n1) * deg, i = num(r, 35, 80, 1);
  if (Math.abs(i - C) < 2) return null;
  return [`Light travels in glass of refractive index ${n1.toFixed(2)} and meets ${n2 === 1 ? "air" : n2 === 1.33 ? "water (n = 1.33)" : "a coating of refractive index 1.44"} at an angle of incidence of ${i}°.\n(a) Calculate the critical angle.\n(b) Explain what happens to the light.`, [`sin C = ${n2.toFixed(2)} ÷ ${n1.toFixed(2)}`, `C = ${sf(C)}°`, i > C ? `${i}° is greater than the critical angle, so the light is totally internally reflected` : `${i}° is less than the critical angle, so most of the light refracts out, away from the normal`], C, "°"];
});
ctx("ph-wave.6", "polar", [
  ["Light reflected from a lake is partly polarised in the horizontal plane.\nExplain how polarising sunglasses cut the glare, and what happens if you tilt your head by 90°.", ["the filters let through only vibrations in the vertical plane", "so the horizontally polarised reflected light is absorbed", "with the head tilted by 90° the filters let the glare through"]],
  ["Explain why light can be polarised but sound can't, and what this shows about light.", ["light is a transverse wave: its vibrations are at right angles to its direction of travel, so they can be limited to one plane", "sound is longitudinal: its vibrations are parallel to its direction of travel", "so polarisation is evidence that light is transverse"]],
  ["A microwave transmitter gives out plane-polarised waves. A metal grille is placed in front of the receiver and turned through 180°.\nDescribe and explain the change in the signal.", ["the signal changes from a maximum to zero and back to a maximum (or the reverse)", "the metal bars absorb (and reflect) waves whose electric field is parallel to them", "when the bars are at right angles to the electric field, the waves pass through"]],
  ["Two polarising filters are crossed so that no light gets through. A sugar solution is put between them, and some light gets through.\n(a) Explain what the solution does to the light.\n(b) Suggest how this could be used to measure the concentration of sugar.", ["it rotates the plane of polarisation", "so the light has a component that passes through the second filter", "turn the second filter until it is dark again: the angle depends on the concentration"]]]);
P("ph-wave.7", "grating", r => {
  const N = pick(r, [100, 200, 250, 300, 400, 500, 600]), L = num(r, 420, 690, 5), n = pick(r, [1, 2, 3]), s = n * L * 1e-9 * N * 1000;
  if (s > 0.9) return null;
  const a = Math.asin(s) * deg, mx = Math.floor(1 / (L * 1e-9 * N * 1000));
  return [`Light of wavelength ${L} nm falls at right angles on a grating with ${N} lines per mm.\nCalculate (a) the angle of the order ${n} maximum and (b) the highest order that can be seen.`, [`d = 1 × 10⁻³ ÷ ${N} = ${sf(1e-3 / N)} m`, `sin θ = ${n} × ${L} × 10⁻⁹ ÷ ${sf(1e-3 / N)} = ${sf(s)}`, `θ = ${sf(a)}°`, `with sin θ = 1, n = d ÷ λ = ${sf(1e-3 / N / (L * 1e-9))}, so the highest order is ${mx}`], [a, mx], "", two("angle, then order, e.g. 25°, 3")];
});
ctx("ph-wave.7", "diffract", [
  ["You can hear people round a corner but can't see them.\nExplain why, in terms of diffraction.", ["waves spread out most when the gap or obstacle is about the same size as the wavelength", "sound has a wavelength of about a metre, similar to a doorway, so it spreads out a lot", "the wavelength of light is far smaller than a doorway, so it hardly spreads"]],
  ["White light is shone through a diffraction grating.\n(a) What is seen in the centre?\n(b) Describe the first-order pattern on each side, and say which colour is furthest out.\n(c) Explain why.", ["a white maximum, because all wavelengths have zero path difference there", "a spectrum from violet to red, with red furthest from the centre", "nλ = d sin θ, so a longer wavelength has a larger angle"]]]);
P("ph-wave.8", "debro", r => {
  const V = num(r, 50, 900, 10), v = Math.sqrt(2 * e * V / me), L = h / (me * v);
  return [`Electrons are accelerated from rest through ${V} V.\nCalculate (a) their speed and (b) their de Broglie wavelength.`, [`eV = ½mv²`, `v = √(2 × 1.60 × 10⁻¹⁹ × ${V} ÷ 9.11 × 10⁻³¹) = ${sf(v)} m s⁻¹`, `λ = h ÷ mv = 6.63 × 10⁻³⁴ ÷ (9.11 × 10⁻³¹ × ${sf(v)})`, `= ${sf(L)} m`], [v, L], "", two("speed, then wavelength, e.g. 5.0 × 10^6 m/s, 1.5 × 10^-10 m")];
});
ctx("ph-wave.8", "rings", [
  ["In an electron diffraction tube, the accelerating p.d. is increased.\nDescribe and explain what happens to the rings.", ["the electrons move faster, so they have more momentum", "λ = h ÷ p, so their wavelength is shorter", "they are diffracted through smaller angles, so the rings get smaller (and brighter)"]],
  ["A cricket ball of mass 0.16 kg moves at 30 m s⁻¹.\n(a) Calculate its de Broglie wavelength.\n(b) Explain why the ball isn't seen to diffract.", ["λ = 6.63 × 10⁻³⁴ ÷ (0.16 × 30)", "= 1.4 × 10⁻³⁴ m", "this is far smaller than any gap, so no diffraction can be detected"]]]);
P("ph-wave.9", "echo", r => {
  const [w, v, u, k, lo, hi, st] = pick(r, [["a fishing boat sends a pulse of ultrasound down through the sea", 1500, "ms", 1e-3, 40, 300, 5], ["a scanner sends a pulse of ultrasound into the body", 1540, "μs", 1e-6, 30, 200, 5], ["a bat sends out a click in air", 340, "ms", 1e-3, 5, 40, 1]]), t = num(r, lo, hi, st), d = v * t * k / 2;
  return [`When ${w}, the echo returns after ${t} ${u}. The speed of the sound is ${v} m s⁻¹.\n(a) Calculate the distance to the object that reflected it.\n(b) Explain why the pulse must be short.`, [`total distance = ${v} × ${sf(t * k)} = ${sf(2 * d)} m`, `the sound goes there and back, so the distance is ${sf(d)} m`, `a long pulse would still be leaving when the echo arrives, so they would overlap`], d, "m", { hint: "part (a), with its unit" }];
});
ctx("ph-wave.9", "limits", [
  ["Gel is put on the skin before an ultrasound scan.\n(a) Explain what would happen without it.\n(b) Explain why ultrasound reflects at the edge of a bone.", ["there would be a layer of air between the probe and the skin", "almost all of the ultrasound would be reflected at the boundary between air and skin", "the densities (and speeds of sound) of bone and soft tissue are very different, so a large part is reflected"]],
  ["A dolphin can use clicks with a frequency of 120 kHz, and the sound travels at 1500 m s⁻¹ in water.\n(a) Calculate the wavelength.\n(b) Explain why the dolphin can't detect details much smaller than this.\n(c) Give one disadvantage of a higher frequency.", ["λ = 1500 ÷ 120 000 = 0.0125 m", "waves diffract round objects smaller than about one wavelength, so little is reflected", "higher frequencies are absorbed more, so they don't travel as far"]]]);
P("ph-wave.10", "photon", r => {
  const L = num(r, 350, 700, 5), P0 = num(r, 1, 40, 1), E = h * c / (L * 1e-9), n = P0 / 1000 / E;
  return [`An LED gives out ${P0} mW of light of wavelength ${L} nm.\nCalculate (a) the energy of one photon in eV and (b) the number of photons given out each second.`, [`E = hc ÷ λ = ${sf(E)} J`, `= ${sf(E)} ÷ 1.60 × 10⁻¹⁹ = ${sf(E / e)} eV`, `photons per second = ${P0} × 10⁻³ ÷ ${sf(E)} = ${sf(n)}`], [E / e, n], "", two("energy in eV, then the number, e.g. 2.5 eV, 1.2 × 10^16")];
});
ctx("ph-wave.10", "models", [
  ["Name one effect that shows light behaving as a wave, and one that shows it behaving as particles. Explain each choice.", ["diffraction (or interference): only waves spread out and superpose", "the photoelectric effect", "each photon gives its energy to one electron, and no electrons leave below a threshold frequency"]],
  ["A photon of blue light and a photon of red light travel through a vacuum.\nCompare (a) their speeds, (b) their frequencies and (c) their energies.", ["(a) the same, 3.00 × 10⁸ m s⁻¹", "(b) the blue photon has the higher frequency", "(c) E = hf, so the blue photon has more energy"]]]);
P("ph-wave.11", "photo", r => {
  const W = num(r, 2, 4.5, 0.1), L = num(r, 180, 400, 5), E = h * c / (L * 1e-9) / e, K = E - W;
  if (K < 0.3) return null;
  const v = Math.sqrt(2 * K * e / me);
  return [`Ultraviolet light of wavelength ${L} nm shines on a metal with a work function of ${W.toFixed(1)} eV.\nCalculate (a) the maximum kinetic energy of the photoelectrons, in eV, and (b) their maximum speed.`, [`photon energy = hc ÷ λ = ${sf(E)} eV`, `maximum kinetic energy = ${sf(E)} − ${W.toFixed(1)} = ${sf(K)} eV`, `= ${sf(K * e)} J = ½mv²`, `v = ${sf(v)} m s⁻¹`], [K, v], "", { ...two("energy in eV, then speed, e.g. 1.5 eV, 7.0 × 10^5 m/s"), tol: 0.03 }];
});
ctx("ph-wave.11", "graph", [
  ["The graph shows the maximum kinetic energy of photoelectrons from a metal against the frequency of the light.\n(a) Use the graph to find the threshold frequency.\n(b) Calculate the work function in eV.\n(c) What does the gradient represent, and how would the line for a metal with a larger work function differ?", ["5.5 × 10¹⁴ Hz, where the line meets the axis", "work function = hf₀ = 6.63 × 10⁻³⁴ × 5.5 × 10¹⁴ = 3.6 × 10⁻¹⁹ J", "= 2.3 eV", "the gradient is the Planck constant, so the other line is parallel but starts at a higher frequency"],
    { svg: plot({ title: "A straight line that starts at 5.5 on the frequency axis and rises to 1.9 electronvolts at 10", x: { min: 4, max: 10, step: 1, label: "Frequency / 10¹⁴ Hz" }, y: { min: 0, max: 2, step: 0.5, label: "Maximum kinetic energy / eV" }, lines: [{ p: [[5.5, 0], [10, 4.144 * 0.45]] }] }) }],
  ["Light above the threshold frequency shines on a metal.\nExplain what happens to the photoelectrons when (a) the light is made brighter and (b) the frequency is increased but the number of photons per second stays the same.", ["(a) more photons arrive each second, so more electrons are released each second", "but their maximum kinetic energy doesn't change", "(b) each photon has more energy, so the maximum kinetic energy rises, but the number of electrons per second stays about the same"]]]);
P("ph-wave.12", "levels", r => {
  const a = -num(r, 0.5, 2, 0.1), b = -num(r, 3, 6, 0.1), E = a - b, L = h * c / (E * e);
  return [`An electron in an atom falls from an energy level of ${minus(a.toFixed(1))} eV to one of ${minus(b.toFixed(1))} eV.\n(a) Calculate the wavelength of the photon given out.\n(b) Explain why the energy levels are negative.`, [`photon energy = ${E.toFixed(1)} eV = ${sf(E * e)} J`, `λ = hc ÷ E`, `= ${sf(L)} m`, `energy must be supplied to remove the electron from the atom, where its energy would be zero`], L, "m", { hint: "part (a), with its unit" }];
});
ctx("ph-wave.12", "spectra", [
  ["White light passes through cool sodium gas, and dark lines are seen in the spectrum.\n(a) Explain why.\n(b) Explain how astronomers use lines like these.", ["electrons in the gas absorb photons whose energy exactly matches the gap between two levels", "these are given out again in all directions, so little of that wavelength continues forwards", "each element has its own pattern of lines, so the elements in a star's outer layers can be identified"]],
  ["An atom has three energy levels above its ground state (four levels in all).\n(a) How many different photon energies could be given out as electrons fall?\n(b) Explain why the spectrum has separate lines and not a continuous range.", ["6", "electrons can have only certain energies, so only certain differences are possible", "E = hf, so each difference gives one frequency (or wavelength)"]]]);

/* ---------- Electricity ---------- */
P("ph-elec.0", "charge", r => {
  const I = num(r, 20, 900, 10), t = num(r, 2, 30, 1), V = pick(r, [1.5, 3, 5, 6, 9, 12]), Q = I / 1000 * t * 60;
  return [`A current of ${I} mA flows for ${t} minutes through a component with a p.d. of ${V.toFixed(1)} V across it.\nCalculate (a) the charge that flows, (b) the number of electrons and (c) the energy transferred.`, [`Q = ${sf(I / 1000)} × ${t * 60} = ${sf(Q)} C`, `electrons = ${sf(Q)} ÷ 1.60 × 10⁻¹⁹ = ${sf(Q / e)}`, `W = QV = ${sf(Q)} × ${V.toFixed(1)} = ${sf(Q * V)} J`], [Q, Q / e, Q * V], "", two("charge, number, energy, e.g. 20 C, 1.3 × 10^20, 60 J")];
});
ctx("ph-elec.0", "terms", [
  ["Explain the difference between e.m.f. and potential difference, in terms of energy.", ["e.m.f. is the energy transferred to each coulomb of charge by the supply", "potential difference is the energy transferred from each coulomb by a component", "both are measured in volts (joules per coulomb)"]],
  ["A lightning strike moves 15 C of charge in 2.0 ms across a p.d. of 5.0 × 10⁷ V.\n(a) Calculate the mean current.\n(b) Calculate the energy transferred.", ["I = 15 ÷ 2.0 × 10⁻³ = 7500 A", "W = QV = 15 × 5.0 × 10⁷", "= 7.5 × 10⁸ J"]]]);
ctx("ph-elec.1", "iv", [
  ["The graph shows I against V for components P and Q.\n(a) Which one obeys Ohm's law? Explain.\n(b) Calculate the resistance of Q at 6.0 V.\n(c) Explain why the line for Q bends.", ["P, because its line is straight through the origin, so I is proportional to V", "R = V ÷ I = 6.0 ÷ 2.0 = 3.0 Ω", "as the current rises, Q gets hotter and its metal ions vibrate more", "electrons collide with them more often, so the resistance rises"],
    { svg: plot({ title: "P is a straight line through the origin to 2.4 amps at 6 volts; Q is a curve that flattens, reaching 2 amps at 6 volts", x: { min: 0, max: 6, step: 1, label: "P.d. / V" }, y: { min: 0, max: 2.5, step: 0.5, label: "Current / A" }, lines: [{ p: [[0, 0], [6, 2.4]], name: "P", at: [5.1, 2.25] }, { p: [[0, 0], [0.5, 0.5], [1, 0.85], [2, 1.27], [3, 1.54], [4, 1.74], [5, 1.89], [6, 2]], name: "Q", at: [1.4, 1.35] }] }) }],
  ["Describe the I–V characteristic of a semiconductor diode, and give one use of a diode.", ["in the forward direction almost no current flows until about 0.6 V", "then the current rises very steeply, because the resistance falls", "in the reverse direction there is almost no current (very high resistance)", "used to change a.c. to d.c. (or to protect a circuit from a supply connected the wrong way round)"]],
  ["A student measures the resistance of a lamp with an ohmmeter and gets 12 Ω. When the lamp runs at 12 V, the current is 0.25 A.\n(a) Calculate its resistance when lit.\n(b) Explain the difference.", ["R = 12 ÷ 0.25 = 48 Ω", "the ohmmeter uses a tiny current, so the filament stays cold", "when lit, the filament is very hot, so its ions vibrate more and its resistance is greater"]]]);
P("ph-elec.1", "res", r => {
  const V = num(r, 0.55, 0.8, 0.01), I = num(r, 2, 60, 1);
  return [`At one point on a diode's I–V graph, the p.d. is ${V.toFixed(2)} V and the current is ${I} mA.\n(a) Calculate the resistance of the diode at this point.\n(b) Explain why the gradient of the graph isn't used.`, [`R = V ÷ I = ${V.toFixed(2)} ÷ ${sf(I / 1000)}`, `= ${sf(V / I * 1000)} Ω`, `resistance is the ratio V ÷ I at that point; for a curve, this isn't 1 ÷ gradient`], V / I * 1000, "Ω", { hint: "part (a), with its unit" }];
});
P("ph-elec.2", "network", r => {
  const a = num(r, 10, 60, 2), b = num(r, 20, 120, 10), d = num(r, 20, 120, 10), V = pick(r, [6, 9, 12]), p = b * d / (b + d), R = a + p, I = V / R;
  return [`A ${a} Ω resistor is in series with a pair of resistors, ${b} Ω and ${d} Ω, which are in parallel with each other. The supply is ${V}.0 V with no internal resistance.\nCalculate (a) the total resistance and (b) the current in the ${b} Ω resistor.`, [`parallel pair: 1 ÷ (1/${b} + 1/${d}) = ${sf(p)} Ω`, `total = ${a} + ${sf(p)} = ${sf(R)} Ω`, `supply current = ${V}.0 ÷ ${sf(R)} = ${sf(I)} A, so the p.d. across the pair is ${sf(I * p)} V`, `current in the ${b} Ω resistor = ${sf(I * p)} ÷ ${b} = ${sf(I * p / b)} A`], [R, I * p / b], "", { ...two("resistance, then current, e.g. 60 Ω, 0.080 A"), tol: 0.015 }];
});
ctx("ph-elec.2", "laws", [
  ["State which conservation law is behind each rule for circuits, and explain the link.\n(a) the currents into a junction add up to the currents out of it\n(b) the e.m.f.s round a loop equal the sum of the p.d.s", ["(a) conservation of charge", "charge can't build up at a junction, so what flows in each second must flow out", "(b) conservation of energy", "the energy given to each coulomb by the supply equals the energy it transfers round the loop"]],
  ["Three identical lamps are connected in parallel to a battery. One of them breaks.\nExplain what happens to the brightness of the others and to the current from the battery. Ignore internal resistance.", ["the p.d. across the other lamps is unchanged, so their brightness stays the same", "there are fewer paths, so the total resistance is greater", "the current from the battery falls to two thirds"]]]);
P("ph-elec.3", "heater", r => {
  const V = pick(r, [12, 24, 110, 230]), R = num(r, 8, 90, 1), t = num(r, 2, 20, 1), Pw = V * V / R;
  return [`A heating element of resistance ${R} Ω is connected to a ${V} V supply for ${t} minutes.\nCalculate (a) its power and (b) the energy it transfers.`, [`P = V² ÷ R = ${V}² ÷ ${R}`, `= ${sf(Pw)} W`, `W = Pt = ${sf(Pw)} × ${t * 60} = ${sf(Pw * t * 60)} J`], [Pw, Pw * t * 60], "", two("power, then energy, e.g. 50 W, 1.5 × 10^4 J")];
});
ctx("ph-elec.3", "grid", [
  ["A cable of resistance 4.0 Ω carries 2.0 MW of power.\n(a) Calculate the power lost in the cable when the transmission voltage is 40 kV.\n(b) Explain why power is transmitted at high voltage.", ["I = 2.0 × 10⁶ ÷ 40 × 10³ = 50 A", "power lost = I²R = 50² × 4.0 = 1.0 × 10⁴ W", "for the same power, a higher voltage means a smaller current, and the loss depends on I²"]],
  ["Lamp P is marked 12 V, 24 W and lamp Q is marked 12 V, 6.0 W. They are connected in series to a battery.\nExplain which is brighter.", ["R = V² ÷ P, so P is 6.0 Ω and Q is 24 Ω", "in series, both have the same current", "P = I²R, so lamp Q has the greater power and is brighter"]]]);
P("ph-elec.4", "rho", r => {
  const [n, rho] = pick(r, [["constantan", 4.9e-7], ["nichrome", 1.1e-6], ["copper", 1.7e-8], ["steel", 1.8e-7]]), L = num(r, 0.5, 5, 0.1), d = num(r, 0.2, 0.9, 0.02), A = Math.PI * (d / 2000) ** 2, R = rho * L / A;
  return [`A ${n} wire is ${sf(L, 2)} m long with a diameter of ${d.toFixed(2)} mm. The resistivity of ${n} is ${sf(rho, 2)} Ω m.\nCalculate the resistance of the wire.`, [`A = π × (${(d / 2).toFixed(2)} × 10⁻³)² = ${sf(A)} m²`, `R = ρl ÷ A = ${sf(rho, 2)} × ${sf(L, 2)} ÷ ${sf(A)}`, `= ${sf(R)} Ω`], R, "Ω"];
});
ctx("ph-elec.4", "practice", [
  ["In core practical 7, a student leaves the circuit on all the time with a large current.\nExplain how this affects the resistivity they calculate, and what they should do.", ["the wire gets hot, so its resistance rises", "the calculated resistivity is too high (and isn't the value at room temperature)", "use a small current and switch off between readings"]],
  ["Wire P has twice the length and twice the diameter of wire Q. They are made of the same metal.\nFind the ratio of the resistance of P to that of Q.", ["R = ρl ÷ A, and the area depends on the square of the diameter", "the length is ×2 and the area is ×4", "ratio = 2 ÷ 4 = 0.5"]]]);
P("ph-elec.5", "drift", r => {
  const I = num(r, 0.5, 8, 0.1), d = num(r, 0.5, 2, 0.1), A = Math.PI * (d / 2000) ** 2, v = I / (8.5e28 * e * A);
  return [`A copper wire of diameter ${sf(d, 2)} mm carries a current of ${sf(I, 2)} A. Copper has 8.5 × 10²⁸ free electrons per m³.\nCalculate the drift velocity of the electrons.`, [`A = π × (${sf(d / 2)} × 10⁻³)² = ${sf(A)} m²`, `v = I ÷ nqA = ${sf(I, 2)} ÷ (8.5 × 10²⁸ × 1.60 × 10⁻¹⁹ × ${sf(A)})`, `= ${sf(v)} m s⁻¹`], v, "m s^-1"];
});
ctx("ph-elec.5", "why", [
  ["Electrons in a lamp's wires drift at less than 1 mm per second, but the lamp lights at once.\nExplain why.", ["there are free electrons all along the circuit already", "when the switch closes, an electric field is set up along the wires at close to the speed of light", "so electrons everywhere start to drift at almost the same time, including those in the filament"]],
  ["The table shows the number of charge carriers per m³ in three materials.\n(a) Identify the conductor, the semiconductor and the insulator.\n(b) Explain what happens to the resistivity of Q as it gets hotter.", ["P is a conductor, Q is a semiconductor and R is an insulator", "more electrons gain enough energy to become free, so n rises", "so its resistivity falls, as this effect is larger than that of the extra collisions with vibrating ions"], T(["Material", "Carriers per m³"], ["P", "10²⁹"], ["Q", "10¹⁶"], ["R", "10⁶"])]]);
P("ph-elec.6", "divider", r => {
  const V = pick(r, [5, 6, 9, 12]), a = num(r, 1, 10, 0.5), b = num(r, 1, 10, 0.5), v = V * b / (a + b);
  return [`A ${sf(a, 2)} kΩ resistor and a light-dependent resistor (LDR) are in series across a ${V}.0 V supply. In dim light the LDR has a resistance of ${sf(b, 2)} kΩ.\n(a) Calculate the p.d. across the LDR.\n(b) Explain what happens to this p.d. in brighter light.`, [`V(LDR) = ${V}.0 × ${sf(b, 2)} ÷ (${sf(a, 2)} + ${sf(b, 2)})`, `= ${sf(v)} V`, `in brighter light the resistance of the LDR falls`, `so it takes a smaller share of the supply p.d., and the p.d. across it falls`], v, "V", { hint: "part (a), with its unit" }];
});
ctx("ph-elec.6", "wire", [
  ["A uniform wire 1.00 m long is connected across a 6.0 V supply of negligible internal resistance. A sliding contact touches it 35 cm from the 0 V end.\n(a) Calculate the p.d. between the contact and the 0 V end.\n(b) Explain why the p.d. is proportional to the length.", ["6.0 × 0.35 = 2.1 V", "the wire is uniform, so its resistance is proportional to its length", "and the current is the same all along it, so V = IR is proportional to the length"]],
  ["A potential divider is made from two 10 kΩ resistors across 12 V. A voltmeter of resistance 10 kΩ is connected across one of them.\n(a) What would the p.d. be without the voltmeter?\n(b) Calculate the reading.\n(c) Explain what this shows about a good voltmeter.", ["6.0 V", "the voltmeter and resistor in parallel have 5.0 kΩ", "reading = 12 × 5.0 ÷ 15 = 4.0 V", "its resistance should be much greater than that of the component, so that it takes very little current"]]]);
P("ph-elec.7", "emf", r => {
  const E = pick(r, [1.5, 4.5, 6, 9, 12]), i = num(r, 0.2, 2.5, 0.1), R = num(r, 3, 30, 1), I = E / (R + i);
  return [`A battery of e.m.f. ${E.toFixed(1)} V and internal resistance ${i.toFixed(1)} Ω is connected to a ${R} Ω resistor.\nCalculate (a) the current, (b) the terminal p.d. and (c) the power wasted inside the battery.`, [`I = ${E.toFixed(1)} ÷ (${R} + ${i.toFixed(1)}) = ${sf(I)} A`, `V = IR = ${sf(I)} × ${R} = ${sf(I * R)} V`, `P = I²r = ${sf(I)}² × ${i.toFixed(1)} = ${sf(I * I * i)} W`], [I, I * R, I * I * i], "", { ...two("current, p.d., power, e.g. 0.50 A, 5.5 V, 0.25 W"), tol: 0.015 }];
});
P("ph-elec.7", "graph", r => {
  const E = num(r, 1.3, 1.7, 0.1), i = num(r, 0.3, 1, 0.1), v = (I) => Number((E - i * I).toFixed(3));
  return [`The graph shows terminal p.d. against current for a cell.\nUse it to find the e.m.f. and the internal resistance of the cell.`, [`V = ε − Ir, so the intercept on the V axis is the e.m.f.`, `ε = ${E.toFixed(2)} V`, `gradient = −r`, `r = (${E.toFixed(2)} − ${v(1).toFixed(2)}) ÷ 1.0 = ${i.toFixed(2)} Ω`], [E, i], "", { ...two("e.m.f., then resistance, e.g. 1.5 V, 0.5 Ω"), tol: 0.06 },
    { svg: plot({ title: `A straight line from ${E.toFixed(1)} volts at zero current to ${v(1).toFixed(1)} volts at 1 amp`, x: { min: 0, max: 1, step: 0.2, label: "Current / A" }, y: { min: 0, max: 1.8, step: 0.2, label: "Terminal p.d. / V" }, lines: [{ p: [[0, E], [1, v(1)]] }] }) }];
});
ctx("ph-elec.7", "danger", [
  ["A high-voltage supply for a school experiment has a 50 MΩ resistor built in, in series with its output.\nExplain how this protects users, and why a car battery needs a very low internal resistance.", ["if someone touches the output, the resistor limits the current to a tiny, safe value", "a starter motor needs a very large current", "with a high internal resistance, most of the e.m.f. would be lost inside the battery (lost volts = Ir)"]]]);
ctx("ph-elec.8", "temp", [
  ["The graph shows the resistance of two components, P and Q, as they are warmed.\n(a) Which is a metal wire and which is an NTC thermistor?\n(b) Explain the change in each.", ["P is the metal wire and Q is the thermistor", "in the metal, ions vibrate more, so electrons collide with them more often and resistance rises", "in the thermistor, more electrons are freed to conduct, so n rises a lot", "I = nqvA, so a larger current flows for the same p.d. and the resistance falls"],
    { svg: plot({ title: "P rises slowly in a straight line; Q falls steeply and then levels off", x: { min: 0, max: 100, step: 20, label: "Temperature / °C" }, y: { min: 0, max: 500, step: 100, label: "Resistance / Ω" }, lines: [{ p: [[0, 100], [100, 139]], name: "P", at: [80, 155] }, { p: curve(t => 20 + 450 * Math.exp(-t / 24), 0, 100), name: "Q", at: [24, 220] }] }) }],
  ["A street lamp must come on when it gets dark.\nExplain how an LDR and a fixed resistor can be used to do this.", ["connect the LDR and the resistor in series as a potential divider", "in the dark, the resistance of the LDR rises", "so the p.d. across the LDR rises, and this is used to switch the lamp on"]],
  ["The current in a filament lamp is largest in the first few milliseconds after it is switched on.\n(a) Explain why.\n(b) Suggest why lamps often fail as they are switched on.", ["the filament is cold at first, so its resistance is low", "I = V ÷ R, so the current is large until it warms up", "the large current heats the thinnest part very quickly, and it can melt"]],
  ["An LDR has a resistance of 1.0 MΩ in the dark and 400 Ω in bright light.\nExplain this change using photons and charge carriers.", ["each photon can give its energy to one electron in the semiconductor", "if the photon has enough energy, the electron becomes free to conduct", "brighter light means more photons each second, so n rises and the resistance falls"]]]);

/* ---------- Unit 3: practical skills ---------- */
ctx("ph-p1.0", "plan", [
  ["Plan an experiment to find how the extension of a spring depends on the load. Include the variables, two measuring instruments with their resolution, a graph and a safety point.", ["independent variable: load. Dependent variable: extension. Control: the same spring, kept within its elastic limit", "metre rule (1 mm) for the length, with a set square or pointer, and a balance (0.1 g) for the masses", "plot force against extension: a straight line through the origin shows proportionality, and the gradient is the stiffness", "wear goggles in case the spring snaps (or keep feet away from falling masses)"]],
  ["A student plans to find how the resistance of a wire depends on its length. They choose lengths of 50, 52, 54 and 56 cm.\nGive two faults and suggest better values.", ["the range is too small, so any trend is hidden by the uncertainty", "there are too few readings", "use at least six lengths over a wide range, such as 20 to 100 cm in steps of 15 or 20 cm"]],
  ["Choose the best instrument for each measurement and give its resolution.\n(a) the diameter of a wire of about 0.4 mm\n(b) the internal diameter of a test tube\n(c) the time for a trolley to cross a 10 cm gap", ["(a) micrometer screw gauge, 0.01 mm", "(b) vernier (or digital) calipers, 0.1 mm (or 0.01 mm)", "(c) light gates and a data logger (or electronic timer), 0.001 s"]],
  ["A student plans to investigate how the angle of a ramp affects the acceleration of a trolley.\n(a) Name two control variables and how to control them.\n(b) Describe how to measure the acceleration.\n(c) Give one safety precaution.", ["the mass of the trolley (use the same trolley) and the starting point (release it from the same mark)", "use two light gates a known distance apart to find the velocity at each", "and use v² = u² + 2as (or the time between the gates)", "put a block or foam at the end of the ramp to stop the trolley"]]]);
ctx("ph-p1.1", "technique", [
  ["A micrometer reads 0.03 mm when it is fully closed. It reads 0.47, 0.45 and 0.46 mm at three places on a wire.\n(a) What is the 0.03 mm called?\n(b) Calculate the mean diameter of the wire.\n(c) Explain why the readings were taken at different places.", ["a zero error", "mean reading = 0.46 mm", "0.46 − 0.03 = 0.43 mm", "the wire may not have the same thickness all along it"]],
  ["A student times 20 swings of a pendulum as 31.4 s.\n(a) Calculate the period.\n(b) The uncertainty in starting and stopping the watch is 0.2 s. Calculate the uncertainty in the period.\n(c) Explain why a marker is placed at the centre of the swing.", ["31.4 ÷ 20 = 1.57 s", "0.2 ÷ 20 = 0.01 s", "the pendulum moves fastest there, so the time at which it passes can be judged most exactly"]],
  ["Explain what parallax error is, and describe two ways to avoid it when you read the position of a pointer on a ruler.", ["the reading changes because the eye isn't level with the mark", "keep the eye level with the pointer, at right angles to the scale", "put the pointer close to the scale (or use a mirror behind it, or a set square)"]],
  ["Three students measure g. P gets 9.8, 9.3, 10.2. Q gets 9.21, 9.22, 9.20. R gets 9.79, 9.82, 9.80 (all in m s⁻²).\n(a) Whose results are precise but not accurate?\n(b) Whose are both?\n(c) What type of error does Q probably have?", ["Q: the values are close together but far from 9.81", "R", "a systematic error, because all the results are too low by about the same amount"]]]);
P("ph-p1.2", "percent", r => {
  const L = num(r, 0.6, 2, 0.05), dL = 0.002, d = num(r, 0.25, 0.8, 0.01), dd = 0.01, R = num(r, 2, 20, 0.1), dR = num(r, 0.1, 0.3, 0.1), pL = dL / L * 100, pd = dd / d * 100, pR = dR / R * 100, v = pL + 2 * pd + pR;
  return [`The resistivity of a wire is found from ρ = RA ÷ l. The readings are R = ${R.toFixed(1)} ± ${dR.toFixed(1)} Ω, l = ${L.toFixed(3)} ± 0.002 m and diameter = ${d.toFixed(2)} ± 0.01 mm.\nCalculate the percentage uncertainty in the resistivity.`, [`R: ${sf(pR, 2)}%, and l: ${sf(pL, 2)}%`, `diameter: ${sf(pd, 2)}%, which is doubled for the area: ${sf(2 * pd, 2)}%`, `total = ${sf(v, 2)}%`], v, "", { sf: 1, tol: 0.04, hint: "a percentage, e.g. 5.2" }];
});
P("ph-p1.2", "agree", r => {
  const t = pick(r, [[9.81, "g", "m s⁻²", 2], [340, "the speed of sound", "m s⁻¹", 0], [1.50, "the refractive index of glass", "", 2]]), x = Number((t[0] * num(r, 0.94, 1.06, 0.01)).toFixed(t[3])), u = num(r, 2, 6, 1), D = Math.abs(x - t[0]) / t[0] * 100;
  if (D < 0.3 || Math.abs(D - u) < 0.4) return null;
  return [`A student's value for ${t[1]} is ${x.toFixed(t[3])}${t[2] ? " " + t[2] : ""}, with a percentage uncertainty of ${u}%. The accepted value is ${t[0].toFixed(t[3])}${t[2] ? " " + t[2] : ""}.\nDetermine whether the result agrees with the accepted value.`, [`percentage difference = ${sf(Math.abs(x - t[0]))} ÷ ${t[0].toFixed(t[3])} × 100`, `= ${sf(D, 2)}%`, D < u ? `this is less than ${u}%, so the result agrees within its uncertainty` : `this is more than ${u}%, so the result doesn't agree: there is probably a systematic error`], D, "", { sf: 1, tol: 0.05, hint: "the percentage difference, e.g. 2.5" }];
});
ctx("ph-p1.3", "process", [
  ["State what to plot to get a straight line, and what the gradient equals.\n(a) v² = 2as, for different distances s\n(b) T = 2π√(l ÷ g), for different lengths l\n(c) V = ε − Ir, for different currents I", ["(a) v² against s, with gradient 2a", "(b) T² against l, with gradient 4π² ÷ g", "(c) V against I, with gradient −r (and intercept ε)"]],
  ["Give four faults in this table of results, and explain how to correct each one.", ["the headings have no units: write, for example, l / m and t / s", "the values of l have different numbers of decimal places: use 0.20 and 0.30", "the mean for 0.20 m should be given to 2 decimal places, like the readings: 0.92", "0.95 is far from 1.11 and 1.12, so it is an anomaly: repeat it, or leave it out of the mean"], T(["l", "t₁", "t₂", "t₃", "Mean t"], ["0.2", "0.91", "0.93", "0.92", "0.92000"], ["0.3", "1.11", "0.95", "1.12", "1.06"], ["0.40", "1.27", "1.28", "1.29", "1.28"])],
  ["A graph of T² against l for a pendulum is a straight line that crosses the l axis at −0.02 m and not at the origin.\n(a) Suggest why.\n(b) Explain why the value of g from the gradient can still be right.", ["the length was measured to the top of the bob and not to its centre, so each l is too short by the same amount", "this is a systematic error that shifts every point by the same distance", "so the gradient doesn't change"]]]);
P("ph-p1.3", "grad", r => {
  const G = num(r, 9.5, 10.1, 0.02), m = 4 * Math.PI ** 2 / G, x1 = num(r, 0.2, 0.4, 0.05), x2 = num(r, 0.9, 1.2, 0.05), y1 = Number((m * x1).toFixed(2)), y2 = Number((m * x2).toFixed(2)), M = (y2 - y1) / (x2 - x1);
  return [`A student plots T² against l for a simple pendulum. The line passes through (${x1.toFixed(2)} m, ${y1.toFixed(2)} s²) and (${x2.toFixed(2)} m, ${y2.toFixed(2)} s²).\nUse T = 2π√(l ÷ g) to find g.`, [`gradient = ${(y2 - y1).toFixed(2)} ÷ ${(x2 - x1).toFixed(2)} = ${sf(M)} s² m⁻¹`, `T² = (4π² ÷ g) × l, so the gradient is 4π² ÷ g`, `g = 4π² ÷ ${sf(M)} = ${sf(4 * Math.PI ** 2 / M)} m s⁻²`], 4 * Math.PI ** 2 / M, "m s^-2"];
});
ctx("ph-p1.4", "evaluate", [
  ["Decide whether each error is random or systematic.\n(a) a balance reads 0.2 g with nothing on it\n(b) a stopwatch is started slightly early or late\n(c) a ruler has lost its first 2 mm\n(d) a voltmeter reading flickers between two values", ["(a) systematic", "(b) random", "(c) systematic", "(d) random"]],
  ["A student finds the density of a marble from its mass and its diameter, which they measured once with a ruler as 1.6 cm.\n(a) Estimate the percentage uncertainty in the diameter.\n(b) Work out the percentage uncertainty in the volume.\n(c) Suggest two improvements.", ["0.1 ÷ 1.6 = 6% (or 0.05 ÷ 1.6 = 3%)", "the diameter is cubed, so it is three times larger: about 19% (or 9%)", "use a micrometer or calipers", "measure the diameter in several directions and find the mean (or measure the volume of many marbles in water)"]],
  ["A student concludes that \"the stiffness of a wire is proportional to its area\" from three readings. The line of best fit misses the origin by more than the error bars.\nEvaluate the conclusion, and suggest how to improve the experiment.", ["three readings are too few to be sure of the shape of the graph", "proportional quantities give a straight line through the origin, and this line doesn't pass through it, so the conclusion isn't supported", "use at least six wires with a wider range of areas, and check for a systematic error such as a zero error"]],
  ["Repeating a measurement five times and finding the mean doesn't make it more accurate if the instrument has a zero error.\n(a) Explain why.\n(b) What does repeating help with?\n(c) How can a zero error be dealt with?", ["every reading is wrong by the same amount, so the mean is wrong by that amount too", "it reduces the effect of random errors and shows anomalies", "read the instrument when it should show zero, and subtract this from every reading"]]]);
ctx("ph-p1.5", "cps", [
  ["For core practical 2 (viscosity with a falling ball), state (a) why several balls of the same size are dropped, (b) how you know that terminal velocity has been reached, and (c) one hazard and a precaution.", ["(a) to find a mean time, which lowers the effect of random errors", "(b) the times between equally spaced marks are the same", "(c) spilt oil is slippery: stand the tube in a tray and wipe up spills at once"]],
  ["For core practical 6 (laser and grating), explain how each step makes the result better.\n(a) using a screen far from the grating\n(b) measuring between the two first-order spots, and halving\n(c) Give a safety precaution.", ["(a) the distances between spots are larger, so their percentage uncertainty is smaller", "(b) you don't need to find the exact centre (and it allows for a grating that isn't quite square to the beam)", "(c) never look into the beam, and avoid shiny surfaces that could reflect it"]],
  ["For core practical 3 (Young modulus), describe how the extension of a long wire is measured, and give two safety precautions.", ["fix a marker to the wire next to a scale, and read it before and after each load is added", "the original length is measured from the clamp to the marker", "wear goggles in case the wire snaps", "put a sand tray or foam under the masses"]],
  ["For core practical 5 (vibrating string), describe how to show that the frequency is proportional to √T, where T is the tension.", ["keep the length and the string the same, and change the tension with hanging masses (T = mg)", "for each tension, adjust the signal generator until the string vibrates with one loop, and record the frequency", "plot f against √T: a straight line through the origin shows that they are proportional"]]]);
})();
