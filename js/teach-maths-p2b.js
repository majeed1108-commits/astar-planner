/* TEACH: full teaching lessons for Mathematics P2 (WMA12), part 2: logarithms, trigonometric
   equations, stationary points, optimisation, definite integrals and the trapezium rule.
   See js/teach.js for the format. AI-written for this app, with every worked answer recomputed
   independently. Not copied from Pearson papers and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, tx, ln, zig } = window.TEACH_KIT;
window.TEACH = Object.assign(window.TEACH || {}, {
"ma-p2-exp.0": { mins: 25,
goal: "sketch \\(y = a^x\\), explain what a logarithm is in plain words, and use the three log laws without mixing them up.",
know: ["The index laws: add powers when multiplying, subtract when dividing, multiply for a power of a power.", "\\(a^0 = 1\\) and \\(a^{-n} = \\frac{1}{a^n}\\)."],
parts: [
{ h: "Exponential graphs", b: [
P("In \\(y = 2^x\\) the variable is in the **power**. Each step of 1 to the right doubles the height. Each step to the left halves it. Halving forever never reaches 0, so the curve gets closer and closer to the \\(x\\)-axis without touching it: an **asymptote** at \\(y = 0\\)."),
G("Graphs of y = 2 to the x, increasing, and y = (1/2) to the x, decreasing, both through (0, 1)", "y = 2ˣ grows and y = (½)ˣ shrinks. They are reflections of each other in the y-axis, and both pass through (0, 1).", { x: [-3, 3], y: [-0.8, 7], c: [[x => 2 ** x, "c1"], [x => 2 ** -x, "c2"]], p: [[0, 1, "1", -8, -6]], t: [[2.1, 6.2, "y = 2ˣ", "a1"], [-2.0, 6.2, "y = (½)ˣ", "a2"]] }),
K("y = aˣ, with a > 0 and a ≠ 1", ["Always passes through \\((0, 1)\\), because \\(a^0 = 1\\).", "Always positive, with asymptote \\(y = 0\\).", "Increases if \\(a > 1\\), decreases if \\(0 < a < 1\\)."]),
C("The graph of \\(y = 3^x + 2\\) has which asymptote?", ["\\(y = 0\\)", "\\(y = 3\\)", "\\(y = 2\\)", "\\(x = 2\\)"], 2, "The whole curve moves up by 2, and its asymptote moves with it."),
] },
{ h: "A logarithm is a power", b: [
P("\\(2^3 = 8\\). Ask \"what **power** of 2 gives 8?\" and the answer is 3. That question has a name: \\(\\log_2 8 = 3\\). A logarithm is never anything more mysterious than \"the power I need\"."),
K("The definition", ["\\(\\log_a b = c\\) means exactly the same as \\(a^c = b\\)", "So \\(\\log_a a = 1\\) (because \\(a^1 = a\\)) and \\(\\log_a 1 = 0\\) (because \\(a^0 = 1\\)).", "\\(a^c\\) is always positive, so you can only take the log of a **positive** number."]),
X("Foundation", "Evaluate (a) \\(\\log_5 125\\) (b) \\(\\log_2 \\frac{1}{16}\\) (c) \\(\\log_9 3\\).", ["(a) What power of 5 is 125? \\(5^3\\), so 3.", "(b) What power of 2 is \\(\\frac{1}{16}\\)? \\(2^{-4}\\), so \\(-4\\).", "(c) What power of 9 is 3? A square root is a power of \\(\\frac{1}{2}\\), so \\(\\frac{1}{2}\\)."], "3, \\(-4\\), \\(\\frac{1}{2}\\)"),
N("Solve \\(\\log_3 x = 4\\).", 81, "\\(81\\)", "In power form, \\(x = 3^4 = 81\\)."),
W("\\(\\log_2(-8) = -3\\)", "It has no value.", "\\(2^{-3} = \\frac{1}{8}\\), not \\(-8\\). No power of 2 is ever negative."),
] },
{ h: "Three laws, all from the index laws", b: [
P("Since logs **are** powers, the index laws turn into log laws. Say \\(x = a^p\\) and \\(y = a^q\\), so \\(\\log_a x = p\\) and \\(\\log_a y = q\\). Then \\(xy = a^{p+q}\\), so \\(\\log_a(xy) = p + q = \\log_a x + \\log_a y\\). Multiplying numbers adds their powers."),
K("Log laws (same base throughout)", ["\\(\\log_a x + \\log_a y = \\log_a(xy)\\)", "\\(\\log_a x - \\log_a y = \\log_a\\left(\\dfrac{x}{y}\\right)\\)", "\\(k\\log_a x = \\log_a(x^k)\\)"]),
W("\\(\\log(x + y) = \\log x + \\log y\\)", "There is no law for the log of a sum.", "Test with base 10 and \\(x = y = 10\\): \\(\\log 20 \\approx 1.30\\), but \\(\\log 10 + \\log 10 = 2\\)."),
W("\\(\\dfrac{\\log 8}{\\log 2} = \\log 4\\)", "\\(\\log 8 - \\log 2 = \\log 4\\), but \\(\\dfrac{\\log 8}{\\log 2} = 3\\).", "The law is about **subtracting** logs, not dividing them."),
X("Foundation", "Write \\(3\\log_a 2 + \\log_a 5 - 2\\log_a 4\\) as a single logarithm.", ["Powers first: \\(\\log_a 8 + \\log_a 5 - \\log_a 16\\).", "Combine: \\(\\log_a\\left(\\dfrac{8 \\times 5}{16}\\right) = \\log_a\\frac{5}{2}\\)."], "\\(\\log_a\\frac{5}{2}\\)"),
X("Exam", "Given \\(\\log_a 2 = p\\) and \\(\\log_a 5 = q\\), write in terms of \\(p\\) and \\(q\\): (a) \\(\\log_a 50\\) (b) \\(\\log_a\\frac{8}{5}\\) (c) \\(\\log_a(10a^2)\\).", ["Break each number into 2s and 5s.", "(a) \\(50 = 2 \\times 5^2\\): \\(p + 2q\\).", "(b) \\(\\frac{8}{5} = 2^3 \\div 5\\): \\(3p - q\\).", "(c) \\(\\log_a 2 + \\log_a 5 + 2\\log_a a = p + q + 2\\)."], "\\(p + 2q\\); \\(3p - q\\); \\(p + q + 2\\)"),
C("Which equals \\(2\\log_3 6 - \\log_3 4\\)?", ["\\(2\\)", "\\(\\log_3 8\\)", "\\(\\log_3 3\\)", "\\(\\log_3 32\\)"], 0, "\\(\\log_3 36 - \\log_3 4 = \\log_3 9 = 2\\). Use the power law before you combine."),
] },
{ h: "Solving simple log equations", b: [
P("The plan is always the same: get **one** log on one side, then switch to power form."),
X("A*", "Solve \\(\\log_2(x + 3) + \\log_2(x - 3) = 4\\).", ["Combine: \\(\\log_2[(x + 3)(x - 3)] = 4\\).", "Power form: \\((x + 3)(x - 3) = 2^4 = 16\\).", "\\(x^2 - 9 = 16\\), so \\(x^2 = 25\\) and \\(x = \\pm 5\\).", "Check each log is of a positive number. \\(x = 5\\): \\(\\log_2 8\\) and \\(\\log_2 2\\), fine. \\(x = -5\\): \\(\\log_2(-2)\\) doesn't exist, so reject it.", "\\(x = 5\\). (Check: \\(3 + 1 = 4\\).)"], "\\(x = 5\\) only"),
N("Solve \\(\\log_5(2x + 1) - \\log_5 x = 1\\).", 0.3333333, "\\(\\frac{1}{3}\\)", "\\(\\dfrac{2x + 1}{x} = 5^1\\), so \\(2x + 1 = 5x\\) and \\(x = \\frac{1}{3}\\). Both logs are of positive numbers, so it's valid.", 0.004),
] } ],
sum: ["\\(y = a^x\\) passes through \\((0, 1)\\), is always positive, and has asymptote \\(y = 0\\).", "\\(\\log_a b = c\\) means \\(a^c = b\\): a log is the power you need.", "Add logs → multiply; subtract logs → divide; a number in front → a power.", "No law for \\(\\log(x + y)\\). Use the power law before combining.", "Always reject answers that make you take the log of zero or a negative number."] },

"ma-p2-exp.1": { mins: 25,
goal: "solve any equation with the unknown in a power, including hidden quadratics and different bases, and solve harder log equations.",
know: ["The three log laws, and \\(\\log_a b = c \\Leftrightarrow a^c = b\\).", "Solving quadratics.", "Index laws: \\(3^{2x} = (3^x)^2\\) and \\(3^{x+1} = 3 \\times 3^x\\)."],
parts: [
{ h: "Bringing the power down", b: [
P("\\(5^x = 12\\). You know \\(5^1 = 5\\) and \\(5^2 = 25\\), so \\(x\\) is between 1 and 2, but which number exactly? The power law is the tool: \\(\\log(5^x) = x\\log 5\\). Taking logs moves \\(x\\) from the power down onto the line, where ordinary algebra works."),
K("Solving aˣ = b", ["\\(x\\log a = \\log b\\), so \\(x = \\dfrac{\\log b}{\\log a}\\)", "Any base gives the same answer, as long as it is the same on both sides."]),
P("That also explains the **change of base** rule: \\(\\log_a b = \\dfrac{\\log_c b}{\\log_c a}\\). Both sides are the power of \\(a\\) that makes \\(b\\)."),
X("Foundation", "Solve \\(4^{2x-1} = 30\\), giving your answer to 3 significant figures.", ["\\((2x - 1)\\log 4 = \\log 30\\). Keep the bracket.", "\\(2x - 1 = \\dfrac{\\log 30}{\\log 4} = 2.4534\\ldots\\)", "\\(x = \\dfrac{3.4534\\ldots}{2} = 1.7267\\ldots\\)"], "1.73"),
W("\\(\\dfrac{\\log 30}{\\log 4} = \\log\\dfrac{30}{4}\\)", "Work out the two logs and divide them.", "\\(\\log\\frac{30}{4} = 0.875\\), but the fraction is 2.45. Only subtraction of logs turns into division inside."),
N("Solve \\(7^x = 50\\), to 3 significant figures.", 2.01, "\\(2.01\\)", "\\(x = \\dfrac{\\log 50}{\\log 7} = 2.0103\\ldots\\) It makes sense: \\(7^2 = 49\\).", 0.003),
] },
{ h: "Different bases on each side", b: [
P("When both sides have a power, take logs of both, expand, and treat \\(\\log 3\\) and \\(\\log 5\\) as ordinary numbers. Collect the \\(x\\) terms on one side and factorise."),
X("Exam", "Solve \\(2^{x+3} = 7^x\\), giving your answer (a) as an exact expression in logs (b) to 3 significant figures.", ["\\((x + 3)\\log 2 = x\\log 7\\)", "Expand: \\(x\\log 2 + 3\\log 2 = x\\log 7\\).", "Collect: \\(3\\log 2 = x\\log 7 - x\\log 2 = x(\\log 7 - \\log 2)\\).", "\\(x = \\dfrac{3\\log 2}{\\log 7 - \\log 2} = 1.659\\ldots\\)"], "\\(x = \\dfrac{3\\log 2}{\\log 7 - \\log 2} = 1.66\\)"),
P("Here's another good route: \\(2^{x+3} = 8 \\times 2^x\\), so \\(8 = \\dfrac{7^x}{2^x} = 3.5^x\\) and \\(x = \\dfrac{\\log 8}{\\log 3.5}\\). It is the same number. Use either."),
W("\\(5 \\times 2^x = 10^x\\)", "\\(5 \\times 2^x\\) can't be simplified into a single power.", "The power applies only to the 2. Test \\(x = 2\\): \\(5 \\times 4 = 20\\), not 100."),
C("What is the correct first line after taking logs of \\(3 \\times 5^x = 20\\)?", ["\\(x\\log 15 = \\log 20\\)", "\\(3x\\log 5 = \\log 20\\)", "\\(\\log 3 \\times x\\log 5 = \\log 20\\)", "\\(\\log 3 + x\\log 5 = \\log 20\\)"], 3, "The left side is a product, so its log is a sum. Dividing by 3 first, \\(5^x = \\frac{20}{3}\\), is quicker and equally right."),
] },
{ h: "Hidden quadratics", b: [
P("\\(3^{2x} - 12 \\times 3^x + 27 = 0\\) has two different powers, so logs won't help yet (there's no law for the log of a sum). But \\(3^{2x}\\) is \\((3^x)^2\\). Let \\(y = 3^x\\) and you have \\(y^2 - 12y + 27 = 0\\)."),
K("Spot the quadratic", ["\\(a^{2x} = (a^x)^2\\), and \\(a^{x+1} = a \\times a^x\\)", "Solve for \\(y = a^x\\), then solve each \\(a^x = \\ldots\\)", "Reject \\(a^x = 0\\) and \\(a^x = \\) a negative number, and say why: \\(a^x > 0\\)."]),
X("Exam", "Solve \\(2^{2x+1} - 9 \\times 2^x + 4 = 0\\).", ["\\(2^{2x+1} = 2 \\times (2^x)^2\\). Let \\(y = 2^x\\): \\(2y^2 - 9y + 4 = 0\\).", "\\((2y - 1)(y - 4) = 0\\): \\(y = \\frac{1}{2}\\) or \\(y = 4\\).", "\\(2^x = \\frac{1}{2}\\) gives \\(x = -1\\). \\(2^x = 4\\) gives \\(x = 2\\)."], "\\(x = -1\\) or \\(x = 2\\)"),
W("\\(y = 4\\), so the answer is 4.", "\\(y\\) is \\(2^x\\). Go back and find \\(x\\).", "The question asked for \\(x\\). A negative \\(x\\) is fine; a negative \\(2^x\\) isn't."),
N("Solve \\(5^{2x} - 2 \\times 5^x - 15 = 0\\).", 1, "\\(1\\)", "\\(y = 5^x\\): \\((y - 5)(y + 3) = 0\\). \\(5^x = 5\\) gives \\(x = 1\\); \\(5^x = -3\\) is impossible because \\(5^x > 0\\)."),
] },
{ h: "Harder log equations", b: [
P("Use the same plan as before: powers first, combine to one log, switch to power form, solve, then check every answer in the **original** equation."),
X("A*", "Solve \\(2\\log_3(x - 1) - \\log_3(x + 5) = 1\\).", ["Power law: \\(\\log_3(x - 1)^2 - \\log_3(x + 5) = 1\\).", "Combine: \\(\\log_3\\dfrac{(x - 1)^2}{x + 5} = 1\\).", "Power form: \\(\\dfrac{(x - 1)^2}{x + 5} = 3\\).", "\\(x^2 - 2x + 1 = 3x + 15\\), so \\(x^2 - 5x - 14 = 0\\) and \\((x - 7)(x + 2) = 0\\).", "\\(x = 7\\): \\(x - 1 = 6\\) and \\(x + 5 = 12\\), both positive. Accept.", "\\(x = -2\\): \\(x - 1 = -3\\), so \\(\\log_3(x - 1)\\) doesn't exist. Reject."], "\\(x = 7\\)"),
P("Why does a false answer appear? Squaring \\((x - 1)\\) hid its sign. \\((-3)^2\\) is positive, so the algebra can't see the problem, but the original equation can."),
N("Solve \\(\\log_2 x + \\log_2(x - 6) = 4\\).", 8, "\\(8\\)", "\\(x(x - 6) = 16\\), so \\(x^2 - 6x - 16 = (x - 8)(x + 2) = 0\\). \\(x = -2\\) fails, so \\(x = 8\\)."),
] } ],
sum: ["Unknown in a power: take logs of both sides and bring it down.", "Different bases: expand, collect the \\(x\\) terms, factorise, divide.", "\\(a^{2x}\\) with \\(a^x\\): let \\(y = a^x\\) and solve a quadratic. Reject \\(a^x \\leq 0\\).", "Log equations: one log, then power form, then check each answer in the original.", "Keep exact logs until the last line, then round."] },

"ma-p2-exp.2": { mins: 20,
goal: "explain the two key identities, use them to prove others, and find exact values of one ratio from another.",
know: ["Sine and cosine as height and distance across for a point on a circle of radius 1.", "Adding algebraic fractions.", "The difference of two squares."],
parts: [
{ h: "Two identities from one picture", b: [
P("Take the point \\((\\cos\\theta, \\sin\\theta)\\) on a circle of radius 1. The line from the centre to it is 1 long. Going across is \\(\\cos\\theta\\), going up is \\(\\sin\\theta\\), so Pythagoras says \\(\\cos^2\\theta + \\sin^2\\theta = 1\\). And the gradient of that line is \\(\\dfrac{\\text{up}}{\\text{across}} = \\dfrac{\\sin\\theta}{\\cos\\theta}\\), which is what \\(\\tan\\theta\\) means."),
V(300, 240, "A unit circle with a right-angled triangle: hypotenuse 1, across cos theta, up sin theta", "<circle class=\"asy\" cx=\"130\" cy=\"130\" r=\"95\"/>" + ln(20, 130, 250, 130, "ax") + ln(130, 230, 130, 20, "ax") + ln(130, 130, 206, 73, "c1") + ln(130, 130, 206, 130, "c2") + ln(206, 130, 206, 73, "c3") + tx(160, 92, "1") + tx(168, 148, "cos θ", "a2") + tx(214, 105, "sin θ", "", "start"), "The triangle has sides cos θ, sin θ and 1, so cos²θ + sin²θ = 1."),
K("True for every angle", ["\\(\\sin^2\\theta + \\cos^2\\theta \\equiv 1\\)", "\\(\\tan\\theta \\equiv \\dfrac{\\sin\\theta}{\\cos\\theta}\\)", "\\(\\sin^2\\theta\\) means \\((\\sin\\theta)^2\\). The sign \\(\\equiv\\) means \"equal for **all** values\", not just some."]),
W("\\(\\sin^2\\theta + \\cos^2\\theta = 1\\), so \\(\\sin\\theta + \\cos\\theta = 1\\).", "You can't square-root a sum term by term.", "At \\(\\theta = 45°\\): \\(0.707 + 0.707 = 1.41\\), not 1."),
C("Simplify \\(5 - 5\\cos^2\\theta\\).", ["\\(5\\sin\\theta\\)", "\\(5\\sin^2\\theta\\)", "\\(5\\tan^2\\theta\\)", "\\(0\\)"], 1, "\\(5(1 - \\cos^2\\theta) = 5\\sin^2\\theta\\)."),
] },
{ h: "Exact values, and choosing the sign", b: [
P("If you know one ratio, the identity gives the others. But \\(\\cos^2\\theta = \\frac{5}{9}\\) has two square roots, so you must decide the sign from where the angle is. Cosine is the distance **across**, so for an obtuse angle the point is on the left and cosine is negative."),
X("Exam", "\\(\\theta\\) is obtuse and \\(\\sin\\theta = \\frac{1}{4}\\). Find the exact values of \\(\\cos\\theta\\) and \\(\\tan\\theta\\).", ["\\(\\cos^2\\theta = 1 - \\frac{1}{16} = \\frac{15}{16}\\), so \\(\\cos\\theta = \\pm\\frac{\\sqrt{15}}{4}\\).", "Obtuse, so cosine is negative: \\(\\cos\\theta = -\\frac{\\sqrt{15}}{4}\\).", "\\(\\tan\\theta = \\dfrac{1/4}{-\\sqrt{15}/4} = -\\dfrac{1}{\\sqrt{15}} = -\\dfrac{\\sqrt{15}}{15}\\)."], "\\(\\cos\\theta = -\\frac{\\sqrt{15}}{4}\\), \\(\\tan\\theta = -\\frac{\\sqrt{15}}{15}\\)"),
P("You can also draw a right-angled triangle with opposite 1 and hypotenuse 4, find the third side \\(\\sqrt{15}\\), and then fix the sign. It's the same identity in a different form."),
M("\\(\\theta\\) is acute and \\(\\cos\\theta = \\frac{5}{13}\\). Find \\(\\tan\\theta\\) as a fraction.", 2.4, "\\(\\frac{12}{5}\\)", "\\(\\sin^2\\theta = 1 - \\frac{25}{169} = \\frac{144}{169}\\), so \\(\\sin\\theta = \\frac{12}{13}\\) (acute, so positive). \\(\\tan\\theta = \\frac{12}{13} \\div \\frac{5}{13} = \\frac{12}{5}\\).", "a fraction"),
] },
{ h: "Proving an identity", b: [
P("To prove an identity, start from one side (usually the more complicated one) and change it, one justified step at a time, until it becomes the other side."),
L("Stuck? Write \\(\\tan\\) as \\(\\frac{\\sin}{\\cos}\\).", "See two fractions? Put them over a common denominator.", "See a square? Look for \\(1 - \\sin^2\\theta\\) or \\(1 - \\cos^2\\theta\\).", "See a fourth power? Try the difference of two squares."),
X("Foundation", "Prove that \\((\\sin\\theta + \\cos\\theta)^2 \\equiv 1 + 2\\sin\\theta\\cos\\theta\\).", ["LHS \\(= \\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta\\).", "\\(= (\\sin^2\\theta + \\cos^2\\theta) + 2\\sin\\theta\\cos\\theta\\)", "\\(= 1 + 2\\sin\\theta\\cos\\theta\\) = RHS."], "LHS = RHS"),
X("Exam", "Prove that \\(\\dfrac{1}{1 - \\sin\\theta} + \\dfrac{1}{1 + \\sin\\theta} \\equiv \\dfrac{2}{\\cos^2\\theta}\\).", ["LHS \\(= \\dfrac{(1 + \\sin\\theta) + (1 - \\sin\\theta)}{(1 - \\sin\\theta)(1 + \\sin\\theta)}\\)", "Top: 2. Bottom: \\(1 - \\sin^2\\theta\\) (difference of two squares).", "\\(= \\dfrac{2}{1 - \\sin^2\\theta} = \\dfrac{2}{\\cos^2\\theta}\\), using \\(\\sin^2\\theta + \\cos^2\\theta = 1\\). = RHS."], "LHS = RHS"),
W("Write the identity at the top, then do things to both sides until you reach \\(1 = 1\\).", "Work down from one side only, and finish with the other side.", "Starting with the identity assumes what you're trying to prove. Name the identity when you use it: that line often carries a mark."),
X("A*", "Prove that \\(\\sin^4\\theta - \\cos^4\\theta \\equiv 2\\sin^2\\theta - 1\\), and hence find the exact value of \\(\\sin^4\\theta - \\cos^4\\theta\\) when \\(\\sin\\theta = \\frac{2}{3}\\).", ["Difference of two squares: LHS \\(= (\\sin^2\\theta - \\cos^2\\theta)(\\sin^2\\theta + \\cos^2\\theta)\\).", "The second bracket is 1: \\(= \\sin^2\\theta - \\cos^2\\theta\\).", "\\(= \\sin^2\\theta - (1 - \\sin^2\\theta) = 2\\sin^2\\theta - 1\\) = RHS.", "With \\(\\sin\\theta = \\frac{2}{3}\\): \\(2 \\times \\frac{4}{9} - 1 = -\\frac{1}{9}\\)."], "Proved; value \\(-\\frac{1}{9}\\)"),
C("Which is equal to \\(\\cos\\theta\\tan\\theta\\)?", ["\\(\\dfrac{\\cos^2\\theta}{\\sin\\theta}\\)", "\\(1\\)", "\\(\\sin\\theta\\)", "\\(\\dfrac{1}{\\cos\\theta}\\)"], 2, "\\(\\cos\\theta \\times \\dfrac{\\sin\\theta}{\\cos\\theta} = \\sin\\theta\\) (when \\(\\cos\\theta \ eq 0\\))."),
] } ],
sum: ["\\(\\sin^2\\theta + \\cos^2\\theta \\equiv 1\\) is Pythagoras on a circle of radius 1.", "\\(\\tan\\theta \\equiv \\frac{\\sin\\theta}{\\cos\\theta}\\).", "After square-rooting, choose the sign from the quadrant: cosine and tangent are negative for obtuse angles.", "Prove an identity by working down from one side to the other, naming the identities you use.", "Common denominators and the difference of two squares unlock most proofs."] },

"ma-p2-exp.3": { mins: 30,
goal: "find every solution of a trig equation in an interval, including equations in \\(2x\\) or \\(x + 30°\\), and quadratics in sine or cosine.",
know: ["The sine, cosine and tangent graphs and their symmetries.", "\\(\\sin^2 x + \\cos^2 x = 1\\) and \\(\\tan x = \\frac{\\sin x}{\\cos x}\\).", "Solving quadratics by factorising or the formula."],
parts: [
{ h: "One value from the calculator, the rest from the graph", b: [
P("The calculator gives you **one** angle (the principal value). The graph repeats forever, so there are more. Your job is to find every one in the interval you're given."),
G("The sine curve from 0 to 360 degrees crossed by y = 0.5 at 30 and 150 degrees", "sin x = 0.5 has two solutions between 0° and 360°: 30° and its mirror image in the peak, 150°.", { x: [0, 380], y: [-1.3, 1.3], h: 230, c: [[x => Math.sin(x * Math.PI / 180), "c1", 0, 360], [() => 0.5, "c2 dash", 0, 370]], p: [[30, 0.5, "30°", -4, -12], [150, 0.5, "150°", 8, -8]], tx: [[90, "90°"], [180, "180°"], [270, "270°"], [360, "360°"]] }),
K("If the calculator gives α", ["Sine: \\(\\alpha\\) and \\(180° - \\alpha\\)", "Cosine: \\(\\alpha\\) and \\(360° - \\alpha\\)", "Tangent: \\(\\alpha\\) and \\(\\alpha + 180°\\)", "Then add or subtract 360° (180° for tangent) to reach anything else in the interval."]),
X("Foundation", "Solve \\(\\sin x = -0.4\\) for \\(0 \\leq x < 360°\\), to 1 decimal place.", ["Calculator: \\(x = -23.57\\ldots°\\), which isn't in the interval.", "Add 360°: \\(336.4°\\).", "Mirror image: \\(180° - (-23.57\\ldots°) = 203.57\\ldots°\\), so \\(203.6°\\).", "Sense check: sine is negative between 180° and 360°, and both are there."], "203.6°, 336.4°"),
M("Solve \\(\\cos x = -\\frac{1}{2}\\) for \\(0 \\leq x < 360°\\).", [120, 240], "\\(120, 240\\)", "The calculator gives 120°, and \\(360° - 120° = 240°\\).", "two angles in degrees, separated by a comma"),
] },
{ h: "Equations in 2x or x + 30°", b: [
P("In \\(\\sin 2x = k\\), the wave runs twice as fast, so there are twice as many solutions. The safe method is to change the interval **first**."),
K("Change the interval before you solve", ["For \\(2x\\) with \\(0 \\leq x < 360°\\): find all solutions for \\(2x\\) in \\(0 \\leq 2x < 720°\\), then halve.", "For \\(x + 30°\\) with \\(0 \\leq x < 360°\\): find all solutions for \\(x + 30°\\) between 30° and 390°, then subtract 30°."]),
X("Exam", "Solve \\(\\tan 2x = 1.5\\) for \\(0 \\leq x < 180°\\), to 1 decimal place.", ["New interval: \\(0 \\leq 2x < 360°\\).", "\\(2x = 56.309\\ldots°\\), and adding 180°, \\(236.309\\ldots°\\).", "Halve at the end: \\(x = 28.2°\\) or \\(118.2°\\)."], "28.2°, 118.2°"),
W("Find \\(2x = 56.3°\\), halve to 28.2°, then add 180° to get 208.2°.", "Find all the values of \\(2x\\) first, then halve them.", "Halving too early throws away the 118.2° solution and gives one outside the interval. List first, halve last."),
M("Solve \\(\\cos(x + 40°) = \\frac{1}{2}\\) for \\(0 \\leq x < 360°\\).", [20, 260], "\\(20, 260\\)", "\\(x + 40°\\) runs from 40° to 400°. \\(\\cos = \\frac{1}{2}\\) at 60° and 300° in that range (420° is too big). Subtract 40°: 20° and 260°.", "two angles in degrees, separated by a comma"),
] },
{ h: "Quadratics in sine and cosine", b: [
P("If you see \\(\\sin^2 x\\) and \\(\\sin x\\) together, it's a quadratic with \\(\\sin x\\) playing the part of \\(y\\). If you see \\(\\sin^2 x\\) with \\(\\cos x\\), first use \\(\\sin^2 x = 1 - \\cos^2 x\\) so that only one function is left. Always replace the **squared** one."),
X("Exam", "Solve \\(2\\sin^2 x = 3\\cos x\\) for \\(0 \\leq x < 360°\\).", ["Replace \\(\\sin^2 x\\): \\(2(1 - \\cos^2 x) = 3\\cos x\\).", "\\(2\\cos^2 x + 3\\cos x - 2 = 0\\), so \\((2\\cos x - 1)(\\cos x + 2) = 0\\).", "\\(\\cos x = -2\\) has no solutions, because cosine is never below \\(-1\\). Say so.", "\\(\\cos x = \\frac{1}{2}\\): \\(x = 60°\\) or \\(300°\\)."], "60°, 300°"),
C("What is the best first step for \\(3\\cos^2 x + \\sin x - 1 = 0\\)?", ["Square root everything", "Divide by \\(\\cos x\\)", "Replace \\(\\sin x\\) with \\(1 - \\cos x\\)", "Replace \\(\\cos^2 x\\) with \\(1 - \\sin^2 x\\)"], 3, "That leaves only \\(\\sin x\\): \\(3 - 3\\sin^2 x + \\sin x - 1 = 0\\), a quadratic. (\\(\\sin x = 1 - \\cos x\\) isn't true.)"),
] },
{ h: "Never divide by something that could be zero", b: [
P("\\(\\sin x\\cos x = \\sin x\\) looks as if \\(\\sin x\\) could be cancelled. But cancelling means dividing by \\(\\sin x\\), and \\(\\sin x\\) might be 0. Those solutions would vanish. Move everything to one side and factorise instead: \\(\\sin x(\\cos x - 1) = 0\\)."),
P("The one safe division is turning \\(\\sin x = k\\cos x\\) into \\(\\tan x = k\\). If \\(\\cos x\\) were 0, then \\(\\sin x\\) would be \\(\\pm 1\\), which doesn't fit the equation, so nothing is lost."),
X("A*", "For \\(3\\sin x\\tan x = 8\\sin x\\), explain why you must not cancel \\(\\sin x\\). Then find all the solutions for \\(0 \\leq x < 2\\pi\\), to 3 significant figures where needed.", ["\\(\\sin x\\) could be 0, and dividing by it would lose those solutions. So factorise: \\(\\sin x(3\\tan x - 8) = 0\\).", "**Radians**, because the interval is in terms of \\(\\pi\\).", "\\(\\sin x = 0\\): \\(x = 0\\) or \\(x = \\pi\\). (\\(2\\pi\\) isn't included: the interval has \\( < \\).)", "\\(\\tan x = \\frac{8}{3}\\): \\(x = 1.2120\\ldots\\)", "Add \\(\\pi\\): \\(x = 4.3536\\ldots\\)"], "\\(x = 0, 1.21, \\pi, 4.35\\)"),
W("Give answers in degrees because that's easier to picture.", "Use the units of the interval.", "If the interval is \\(0 \\leq x < 2\\pi\\), an answer in degrees is wrong. Check your calculator's mode as you start each question."),
N("How many solutions does \\(\\sin x\\cos x = \\sin x\\) have for \\(0 \\leq x < 360°\\)?", 2, "\\(2\\)", "\\(\\sin x = 0\\) gives 0° and 180°. \\(\\cos x = 1\\) gives 0° again. So two different solutions."),
] } ],
sum: ["Calculator value first, then the graph: \\(180° - \\alpha\\) for sine, \\(360° - \\alpha\\) for cosine, \\(+180°\\) for tangent.", "For \\(2x\\) or \\(x + 30°\\): change the interval, list every value, then halve or subtract.", "Mixed squares: use \\(\\sin^2 x + \\cos^2 x = 1\\) to leave one function, then solve the quadratic.", "Reject \\(\\sin x\\) or \\(\\cos x\\) outside \\(-1\\) to 1, and say why.", "Factorise instead of cancelling. Match degrees or radians to the interval."] },

"ma-p2-calc.0": { mins: 25,
goal: "find stationary points, decide what kind they are and justify it, and find where a function is increasing or decreasing.",
know: ["Differentiating powers of \\(x\\).", "Solving quadratic equations and inequalities.", "\\(\\frac{d^2y}{dx^2}\\) means differentiate twice."],
parts: [
{ h: "The gradient tells the story", b: [
P("Walk along a curve from left to right. Where \\(\\frac{dy}{dx} > 0\\) you're climbing, so the function is **increasing**. Where \\(\\frac{dy}{dx} < 0\\) you're going down, so it's **decreasing**. At the top of a hill or bottom of a valley you're momentarily level: \\(\\frac{dy}{dx} = 0\\). That is a **stationary point**."),
G("A cubic curve with a maximum at (1, 5) and a minimum at (3, 1)", "y = x³ − 6x² + 9x + 1. Climbing until x = 1, falling between 1 and 3, then climbing again.", { x: [-0.6, 4.6], y: [-1, 7.5], c: [[x => x ** 3 - 6 * x * x + 9 * x + 1]], l: [[0.3, 5, 1.7, 5, "c2 dash"], [2.3, 1, 3.7, 1, "c2 dash"]], p: [[1, 5, "maximum", 0, -10], [3, 1, "minimum", 0, 18]] }),
X("Foundation", "Find the stationary points of \\(y = x^3 - 12x + 5\\).", ["\\(\\dfrac{dy}{dx} = 3x^2 - 12\\).", "Stationary: \\(3x^2 - 12 = 0\\), so \\(x^2 = 4\\) and \\(x = \\pm 2\\).", "Put these in the **original** equation. \\(x = 2\\): \\(8 - 24 + 5 = -11\\). \\(x = -2\\): \\(-8 + 24 + 5 = 21\\).", "Points \\((2, -11)\\) and \\((-2, 21)\\)."], "\\((2, -11)\\) and \\((-2, 21)\\)"),
W("Substitute \\(x = 2\\) into \\(\\frac{dy}{dx}\\) to get the \\(y\\)-coordinate.", "Substitute into \\(y\\).", "At a stationary point \\(\\frac{dy}{dx}\\) is 0 by definition, so you'd always get \\(y = 0\\)."),
N("The curve \\(y = x^2 - 10x + 3\\) has one stationary point. What is its \\(y\\)-coordinate?", -22, "\\(-22\\)", "\\(2x - 10 = 0\\) gives \\(x = 5\\), and \\(y = 25 - 50 + 3 = -22\\)."),
] },
{ h: "Maximum or minimum?", b: [
P("The second derivative tells you how the gradient is **changing**. At the top of a hill the gradient goes from positive, through 0, to negative: it's falling, so \\(\\frac{d^2y}{dx^2} < 0\\). At the bottom of a valley it goes from negative to positive: it's rising, so \\(\\frac{d^2y}{dx^2} > 0\\)."),
K("Nature of a stationary point", ["\\(\\frac{d^2y}{dx^2} > 0\\): minimum", "\\(\\frac{d^2y}{dx^2} < 0\\): maximum", "\\(\\frac{d^2y}{dx^2} = 0\\): no decision. Check the sign of \\(\\frac{dy}{dx}\\) just before and just after."]),
W("Positive means maximum, because positive sounds \"high\".", "Positive second derivative means **minimum**.", "Picture \\(y = x^2\\): its second derivative is 2, and it has a lowest point. Use that example whenever you forget."),
X("Exam", "Find the stationary points of \\(y = 2x^3 + 3x^2 - 36x + 10\\) and determine their nature.", ["\\(\\dfrac{dy}{dx} = 6x^2 + 6x - 36 = 6(x + 3)(x - 2)\\), so \\(x = -3\\) or \\(x = 2\\).", "\\(x = -3\\): \\(y = -54 + 27 + 108 + 10 = 91\\). \\(x = 2\\): \\(y = 16 + 12 - 72 + 10 = -34\\).", "\\(\\dfrac{d^2y}{dx^2} = 12x + 6\\).", "At \\(x = -3\\): \\(-30 < 0\\), so \\((-3, 91)\\) is a maximum.", "At \\(x = 2\\): \\(30 > 0\\), so \\((2, -34)\\) is a minimum."], "Maximum \\((-3, 91)\\), minimum \\((2, -34)\\)"),
P("Show the **value** (\\(-30\\)), its **sign** (\\( < 0\\)) and the **conclusion** (maximum). Any one missing can lose the mark."),
C("For \\(y = x^4\\), \\(\\frac{dy}{dx} = 0\\) and \\(\\frac{d^2y}{dx^2} = 0\\) at \\(x = 0\\). What is the point?", ["A minimum", "A maximum", "Neither: the second derivative is 0, so it can't be either", "Not stationary"], 0, "\\(\\frac{dy}{dx} = 4x^3\\) is negative just before 0 and positive just after: down then up, a minimum. A zero second derivative just means \"use another test\"."),
] },
{ h: "Increasing and decreasing intervals", b: [
P("\"Find the values of \\(x\\) for which \\(f\\) is decreasing\" means: solve \\(f'(x) < 0\\). For a cubic that is a quadratic inequality, so find the critical values and sketch the **derivative's** parabola."),
X("Exam", "Find the set of values of \\(x\\) for which \\(f(x) = x^3 - 3x^2 - 24x + 7\\) is decreasing.", ["\\(f'(x) = 3x^2 - 6x - 24 = 3(x - 4)(x + 2)\\).", "Critical values \\(-2\\) and \\(4\\). The parabola \\(3(x - 4)(x + 2)\\) is U-shaped, so it is below zero **between** them.", "\\(-2 < x < 4\\)."], "\\(-2 < x < 4\\)"),
C("\\(f'(x) = (x - 1)(x - 5)\\). Where is \\(f\\) increasing?", ["\\(1 < x < 5\\)", "\\(x > 5\\) only", "\\(x < 1\\) or \\(x > 5\\)", "\\(x > 3\\)"], 2, "The U-shaped derivative is above zero outside the roots. These are two separate regions, so join them with \"or\"."),
] },
{ h: "Awkward powers, and proofs", b: [
P("The same method works with roots and fractions of \\(x\\). Rewrite as powers first, and when you solve \\(\\frac{dy}{dx} = 0\\), multiply through to clear negative powers."),
X("A*", "The curve \\(y = x^2 + \\dfrac{16}{x}\\) is defined for \\(x \ eq 0\\). (a) Find its stationary point and show it is a minimum. (b) Prove that \\(g(x) = x^3 - 6x^2 + 15x\\) is increasing for all \\(x\\).", ["(a) \\(\\dfrac{dy}{dx} = 2x - 16x^{-2} = 0\\). Multiply by \\(x^2\\): \\(2x^3 = 16\\), so \\(x = 2\\) and \\(y = 4 + 8 = 12\\).", "\\(\\dfrac{d^2y}{dx^2} = 2 + 32x^{-3}\\). At \\(x = 2\\): \\(2 + 4 = 6 > 0\\), a minimum at \\((2, 12)\\).", "(b) \\(g'(x) = 3x^2 - 12x + 15\\). We need this to be positive for every \\(x\\), so complete the square.", "\\(= 3(x^2 - 4x + 5) = 3[(x - 2)^2 + 1]\\).", "\\((x - 2)^2 \\geq 0\\), so \\(g'(x) \\geq 3 > 0\\) for all \\(x\\). So \\(g\\) is increasing for all \\(x\\)."], "(a) minimum \\((2, 12)\\) (b) \\(g'(x) = 3[(x-2)^2 + 1] > 0\\)"),
N("Find the \\(x\\)-coordinate of the stationary point of \\(y = x - 6\\sqrt{x}\\), \\(x > 0\\).", 9, "\\(9\\)", "\\(1 - 3x^{-\\frac{1}{2}} = 0\\), so \\(\\sqrt{x} = 3\\) and \\(x = 9\\)."),
] } ],
sum: ["Increasing: \\(\\frac{dy}{dx} > 0\\). Decreasing: \\(\\frac{dy}{dx} < 0\\). Stationary: \\(\\frac{dy}{dx} = 0\\).", "\\(x\\) goes back into \\(y\\) for the coordinates.", "Second derivative positive: minimum (think of \\(y = x^2\\)). Negative: maximum. Zero: test the gradient each side.", "Show the value, the sign and the conclusion.", "\"For all \\(x\\)\" proofs: complete the square on the derivative."] },

"ma-p2-calc.1": { mins: 25,
goal: "turn a real problem into a function of one variable, find its maximum or minimum with calculus, justify it, and answer the question that was asked.",
know: ["Stationary points and the second derivative test.", "Volumes and surface areas of boxes and cylinders.", "Rearranging formulas."],
parts: [
{ h: "The idea: find the top of the hill", b: [
P("You have 40 m of fencing to make a rectangular pen. A 1 by 19 pen has area 19 m². A 5 by 15 pen has area 75 m². A 10 by 10 pen has 100 m². Somewhere there is a best shape. If you graph area against width you get a hill, and its top is a stationary point. So \"what's the best?\" becomes \"where is the gradient 0?\""),
P("The hard part isn't the calculus. It is writing the quantity in terms of **one** variable."),
K("The method", ["1. Write a formula for what you want to optimise.", "2. Use the fixed fact (the constraint) to get rid of the extra variable.", "3. Differentiate, set equal to 0, solve.", "4. Use the second derivative to show it's a maximum or minimum.", "5. Answer the question: is it asking for \\(x\\), or for the best value?"]),
X("Foundation", "A rectangular pen is built against a long wall, using 60 m of fence for the other three sides. Find the largest possible area.", ["Let the two sides touching the wall be \\(x\\). The side parallel to the wall is \\(60 - 2x\\).", "\\(A = x(60 - 2x) = 60x - 2x^2\\).", "\\(\\dfrac{dA}{dx} = 60 - 4x = 0\\), so \\(x = 15\\).", "\\(\\dfrac{d^2A}{dx^2} = -4 < 0\\), so this is a maximum.", "\\(A = 15 \\times 30 = 450\\) m²."], "450 m²"),
C("For the pen against the wall, what was the constraint?", ["The area is 450", "The length of fence is 60 m", "\\(\\frac{dA}{dx} = 0\\)", "The pen is a square"], 1, "The constraint is the fixed fact. It lets you write one side in terms of the other. Notice that the best pen here is 15 by 30, not a square."),
] },
{ h: "\"Show that\" and using the constraint", b: [
P("Exam questions often give you the formula to reach: \"Show that \\(S = \\ldots\\)\". It's a gift. Even if you can't show it, use it for the rest of the question."),
X("Exam", "An **open-topped** box has a square base of side \\(x\\) cm and volume 500 cm³. Show that its surface area is \\(S = x^2 + \\dfrac{2000}{x}\\), and find the value of \\(x\\) that gives the least surface area.", ["Let the height be \\(h\\). Volume: \\(x^2h = 500\\), so \\(h = \\dfrac{500}{x^2}\\).", "No lid: one base and four sides. \\(S = x^2 + 4xh\\).", "\\(S = x^2 + 4x \\times \\dfrac{500}{x^2} = x^2 + \\dfrac{2000}{x}\\), as required.", "\\(\\dfrac{dS}{dx} = 2x - \\dfrac{2000}{x^2} = 0\\), so \\(2x^3 = 2000\\) and \\(x^3 = 1000\\).", "\\(x = 10\\). \\(\\dfrac{d^2S}{dx^2} = 2 + \\dfrac{4000}{x^3} = 6 > 0\\) at \\(x = 10\\): a minimum."], "\\(x = 10\\)"),
W("The open box has surface area \\(2x^2 + 4xh\\).", "It is \\(x^2 + 4xh\\).", "Open-topped means one square face, not two. List the faces before writing the formula."),
W("\\(x^3 = 1000\\), so \\(x = \\sqrt{1000} = 31.6\\).", "Take the **cube** root: \\(x = 10\\).", "Check by putting it back: \\(10^3 = 1000\\)."),
N("For the box above, what is the minimum surface area in cm²?", 300, "\\(300\\)", "\\(S = 10^2 + \\dfrac{2000}{10} = 100 + 200 = 300\\)."),
] },
{ h: "Cylinders and exact answers", b: [
P("Cylinder problems follow the same path. Facts you need: volume \\(\\pi r^2h\\); curved surface \\(2\\pi rh\\) (unroll it into a rectangle, circumference by height); each end \\(\\pi r^2\\)."),
X("A*", "A closed cylinder has total surface area \\(54\\pi\\) cm². (a) Show that its volume is \\(V = 27\\pi r - \\pi r^3\\). (b) Find the maximum volume, and prove that it is a maximum. (c) State the height at this maximum and comment on the shape.", ["(a) \\(2\\pi r^2 + 2\\pi rh = 54\\pi\\), so \\(r^2 + rh = 27\\) and \\(h = \\dfrac{27 - r^2}{r}\\).", "\\(V = \\pi r^2h = \\pi r(27 - r^2) = 27\\pi r - \\pi r^3\\).", "(b) \\(\\dfrac{dV}{dr} = 27\\pi - 3\\pi r^2 = 0\\), so \\(r^2 = 9\\) and \\(r = 3\\) (a radius is positive).", "\\(\\dfrac{d^2V}{dr^2} = -6\\pi r = -18\\pi < 0\\): a maximum.", "\\(V = 81\\pi - 27\\pi = 54\\pi\\) cm³.", "(c) \\(h = \\dfrac{27 - 9}{3} = 6\\). The height equals the diameter."], "\\(54\\pi\\) cm³, with \\(r = 3\\) and \\(h = 6\\)"),
N("A company's profit is \\(P = 120x - 2x^2 - 500\\) (in £) when it sells \\(x\\) items a day. What is the greatest profit, in pounds?", 1300, "\\(1300\\)", "\\(120 - 4x = 0\\) gives \\(x = 30\\). \\(P = 3600 - 1800 - 500 = 1300\\). The question asked for the profit, not for \\(x\\)."),
C("You find \\(x = 4\\) or \\(x = 12\\) for a box cut from a 20 cm square sheet, where squares of side \\(x\\) are removed from the corners. Which values are possible?", ["Both", "Only 12", "Neither", "Only 4"], 3, "Two squares of side 12 would need 24 cm, more than the 20 cm available. So \\(0 < x < 10\\). Always check against the real object."),
] } ],
sum: ["Write the quantity, use the constraint to leave one variable, then differentiate.", "Draw the object and list its faces: open-topped means one fewer.", "Justify with the second derivative: value, sign, conclusion.", "Reject values that can't happen, and say why.", "Read the last line again: does it want \\(x\\), or the maximum or minimum itself?"] },

"ma-p2-calc.2": { mins: 30,
goal: "evaluate definite integrals, explain why they give area, and find areas below the axis and between a curve and a line.",
know: ["Integrating powers of \\(x\\).", "Finding where curves cross each other and the axes.", "Areas of triangles and trapeziums."],
parts: [
{ h: "Why integration gives area", b: [
P("Let \\(A(x)\\) be the area under a curve from some starting line up to \\(x\\). Move \\(x\\) a tiny step \\(h\\) to the right. The area grows by a thin strip, about \\(y\\) tall and \\(h\\) wide, so the growth is roughly \\(y \\times h\\). So the **rate** of growth of the area is \\(y\\): \\(\\frac{dA}{dx} = y\\). Undo that by integrating, and \\(A = \\int y\\,dx\\)."),
P("To get the area between \\(x = a\\) and \\(x = b\\), take \"area up to \\(b\\)\" minus \"area up to \\(a\\)\":"),
K("Definite integral", ["\\(\\displaystyle\\int_a^b f(x)\\,dx = \\big[F(x)\\big]_a^b = F(b) - F(a)\\)", "No \\(+\\,c\\): it would be added and then subtracted."]),
X("Foundation", "Evaluate \\(\\displaystyle\\int_1^3 (3x^2 - 4x + 1)\\,dx\\).", ["\\(\\big[x^3 - 2x^2 + x\\big]_1^3\\)", "Top limit: \\(27 - 18 + 3 = 12\\).", "Bottom limit: \\(1 - 2 + 1 = 0\\).", "\\(12 - 0 = 12\\)."], "12"),
W("The bottom limit can be ignored when it is 1 or 0.", "Substitute both limits every time: top minus bottom, with brackets.", "In \\(\\int_1^2 x^2\\,dx\\) the bottom limit gives \\(\\frac{1}{3}\\), not 0. The answer is \\(\\frac{8}{3} - \\frac{1}{3} = \\frac{7}{3}\\)."),
M("Evaluate \\(\\displaystyle\\int_1^4 \\frac{2}{\\sqrt{x}}\\,dx\\).", 4, "\\(4\\)", "\\(\\int 2x^{-\\frac{1}{2}}\\,dx = 4x^{\\frac{1}{2}}\\). \\(4 \\times 2 - 4 \\times 1 = 4\\).", "a number"),
] },
{ h: "Below the axis", b: [
P("Where the curve is under the \\(x\\)-axis, \\(y\\) is negative, so each strip \\(y \\times h\\) counts as negative. The integral comes out negative, but an area is never negative: take its size."),
G("The curve y = x(x minus 2)(x minus 4), shaded above the axis from 0 to 2 and below it from 2 to 4", "y = x(x − 2)(x − 4). The two regions are equal in size, so the integral from 0 to 4 is 0, but the total shaded area is not.", { x: [-0.5, 4.5], y: [-4, 4], h: 260, s: [[x => x * (x - 2) * (x - 4), 0, 2], [x => x * (x - 2) * (x - 4), 2, 4, "shade2"]], c: [[x => x * (x - 2) * (x - 4)]], tx: [[2, "2"], [4, "4"]], t: [[0.85, 1.1, "+4"], [3.15, -1.5, "−4"]] }),
K("Area when the curve crosses the axis", ["Find the roots, split the integral there, and add the **sizes** of the pieces."]),
X("Exam", "Find the total area enclosed between \\(y = x^2 - 4x + 3\\), the \\(x\\)-axis, the line \\(x = 0\\) and the line \\(x = 3\\).", ["Roots: \\((x - 1)(x - 3) = 0\\), so \\(x = 1\\) and \\(x = 3\\). The curve is above the axis from 0 to 1 and below from 1 to 3.", "\\(F(x) = \\frac{1}{3}x^3 - 2x^2 + 3x\\). \\(F(0) = 0\\), \\(F(1) = \\frac{4}{3}\\), \\(F(3) = 9 - 18 + 9 = 0\\).", "0 to 1: \\(\\frac{4}{3}\\). 1 to 3: \\(0 - \\frac{4}{3} = -\\frac{4}{3}\\), size \\(\\frac{4}{3}\\).", "Total area: \\(\\frac{4}{3} + \\frac{4}{3} = \\frac{8}{3}\\)."], "\\(\\frac{8}{3}\\)"),
C("In the example above, what is \\(\\displaystyle\\int_0^3 (x^2 - 4x + 3)\\,dx\\)?", ["\\(0\\)", "\\(\\frac{8}{3}\\)", "\\(\\frac{4}{3}\\)", "\\(3\\)"], 0, "\\(F(3) - F(0) = 0\\): the positive and negative parts cancel. \"Evaluate the integral\" and \"find the area\" are different questions."),
] },
{ h: "Between a curve and a line", b: [
P("At each \\(x\\), the height of the region is (top curve) − (bottom curve). So integrate that difference between the \\(x\\)-values where they meet. It doesn't matter if part of the region is below the axis: top minus bottom is still a positive height."),
X("Exam", "Find the area of the region enclosed by \\(y = x^2 - 2x\\) and \\(y = x + 4\\).", ["Meet: \\(x^2 - 2x = x + 4\\), so \\(x^2 - 3x - 4 = 0\\), \\(x = -1\\) or \\(x = 4\\).", "Between them the line is on top (test \\(x = 0\\): 4 against 0).", "Area \\(= \\displaystyle\\int_{-1}^4 (4 + 3x - x^2)\\,dx = \\left[4x + \\tfrac{3}{2}x^2 - \\tfrac{1}{3}x^3\\right]_{-1}^4\\).", "Top: \\(16 + 24 - \\frac{64}{3} = \\frac{56}{3}\\). Bottom: \\(-4 + \\frac{3}{2} + \\frac{1}{3} = -\\frac{13}{6}\\).", "\\(\\frac{56}{3} + \\frac{13}{6} = \\frac{125}{6}\\)."], "\\(\\frac{125}{6}\\)"),
P("When the region sits under a straight line and above the axis, you can use a triangle or trapezium for the line's part and integrate only the curve. Either way is fine. Sketch first and choose."),
N("Find the area enclosed by \\(y = 4x - x^2\\) and the \\(x\\)-axis, to 3 significant figures.", 10.67, "\\(10.7\\)", "Roots 0 and 4. \\(\\left[2x^2 - \\frac{1}{3}x^3\\right]_0^4 = 32 - \\frac{64}{3} = \\frac{32}{3} = 10.7\\).", 0.005),
] },
{ h: "Putting shapes together", b: [
P("Longer questions make a region from several pieces: under a curve up to one point, then under a tangent or normal. Draw it, mark the \\(x\\)-values where the boundary changes, and deal with each piece separately."),
X("A*", "The curve \\(y = 9 - x^2\\) and its tangent at \\(P(1, 8)\\) are drawn for \\(x \\geq 0\\). Find the exact area of the region bounded by the curve, the tangent and the \\(x\\)-axis.", ["Gradient at \\(P\\): \\(-2x = -2\\). Tangent: \\(y - 8 = -2(x - 1)\\), so \\(y = 10 - 2x\\).", "The tangent meets the \\(x\\)-axis at \\(x = 5\\); the curve meets it at \\(x = 3\\).", "The region lies under the tangent from \\(x = 1\\) to \\(x = 5\\), with the part under the curve from 1 to 3 taken away.", "Triangle under the tangent: base \\(5 - 1 = 4\\), height 8, area 16.", "Under the curve: \\(\\displaystyle\\int_1^3 (9 - x^2)\\,dx = \\left[9x - \\tfrac{1}{3}x^3\\right]_1^3 = (27 - 9) - \\left(9 - \\tfrac{1}{3}\\right) = \\tfrac{28}{3}\\).", "Area: \\(16 - \\frac{28}{3} = \\frac{20}{3}\\)."], "\\(\\frac{20}{3}\\)"),
W("The calculator gave the integral, so I can just write the answer.", "Show the integrated expression and both substitutions.", "Most of these marks are for method. A calculator is for checking: the question often says \"using algebraic integration\"."),
N("\\(\\displaystyle\\int_0^k 2x\\,dx = 49\\) with \\(k > 0\\). Find \\(k\\).", 7, "\\(7\\)", "\\([x^2]_0^k = k^2 = 49\\)."),
] } ],
sum: ["\\(\\int_a^b f(x)\\,dx = F(b) - F(a)\\). It works because the area grows at the rate \\(y\\).", "Under the axis the integral is negative. Split at the roots and add sizes for a total area.", "Curve and line: integrate top − bottom between the intersections.", "Sketch first, and mark where the boundary changes.", "Show the integrated expression and both substitutions."] },

"ma-p2-calc.3": { mins: 20,
goal: "use the trapezium rule accurately, say whether it over- or underestimates and why, and reuse an estimate for a related integral.",
know: ["Area of a trapezium: \\(\\frac{1}{2}(a + b)h\\).", "A definite integral is the area under a curve.", "Using the table function on your calculator."],
parts: [
{ h: "When you can't integrate, slice", b: [
P("You can't integrate something like \\(\\sqrt{x^3 + 1}\\) with the methods you know. But you can estimate the area: cut it into thin vertical strips and replace the curved top of each strip with a straight line. Each strip becomes a trapezium, and you know its area."),
G("Area under a curve from 0 to 4 cut into 4 strips with straight tops", "Four strips of width 1. The straight tops join points on the curve, so they are very close to it.", { x: [-0.3, 4.6], y: [-0.6, 6], h: 240, s: [[x => { const i = Math.min(3, Math.floor(x)); const f = t => 1 + t * t / 4; return f(i) + (x - i) * (f(i + 1) - f(i)); }, 0, 4]], c: [[x => 1 + x * x / 4, "c1", -0.2, 4.3]], l: [[0, 0, 0, 1, "c2"], [1, 0, 1, 1.25, "c2"], [2, 0, 2, 2, "c2"], [3, 0, 3, 3.25, "c2"], [4, 0, 4, 5, "c2"], [0, 1, 1, 1.25, "c2"], [1, 1.25, 2, 2, "c2"], [2, 2, 3, 3.25, "c2"], [3, 3.25, 4, 5, "c2"]], tx: [[0, "0"], [1, "1"], [2, "2"], [3, "3"], [4, "4"]] }),
P("Add the trapezia: \\(\\frac{h}{2}(y_0 + y_1) + \\frac{h}{2}(y_1 + y_2) + \\frac{h}{2}(y_2 + y_3) + \\ldots\\) The first and last heights appear once. Every height in between is shared by two strips, so it appears twice. That's where the formula comes from."),
K("Trapezium rule", ["\\(\\displaystyle\\int_a^b y\\,dx \\approx \\frac{h}{2}\\big[y_0 + y_n + 2(y_1 + y_2 + \\ldots + y_{n-1})\\big]\\)", "\\(h = \\dfrac{b - a}{n}\\), where \\(n\\) is the number of **strips**"]),
C("You are asked to use 5 strips. How many \\(y\\)-values do you need?", ["4", "5", "10", "6"], 3, "Think of fence posts: 5 gaps need 6 posts. The \\(y\\)-values (ordinates) are the posts."),
] },
{ h: "Doing it accurately", b: [
P("Make a table. It keeps the numbers straight, and examiners can follow it if something goes wrong."),
X("Exam", "Use the trapezium rule with 4 strips to estimate \\(\\displaystyle\\int_1^3 \\sqrt{x^2 + 3}\\,dx\\), to 3 decimal places.", ["\\(h = \\dfrac{3 - 1}{4} = 0.5\\). So \\(x = 1, 1.5, 2, 2.5, 3\\).", "\\(y = 2,\\ 2.2913,\\ 2.6458,\\ 3.0414,\\ 3.4641\\)", "Middle ones: \\(2.2913 + 2.6458 + 3.0414 = 7.9785\\).", "\\(\\dfrac{0.5}{2}\\big[2 + 3.4641 + 2 \\times 7.9785\\big] = 0.25 \\times 21.4211 = 5.355\\)."], "5.355"),
W("\\(\\frac{h}{2} \\times y_0 + y_n + 2(\\ldots)\\)", "The \\(\\frac{h}{2}\\) multiplies the whole bracket.", "On the calculator, type the outer brackets. Without them only the first number is halved and scaled, and the answer is far too big."),
N("Use 2 strips to estimate \\(\\displaystyle\\int_0^4 2^x\\,dx\\).", 25, "\\(25\\)", "\\(h = 2\\); \\(y = 1, 4, 16\\). \\(\\frac{2}{2}[1 + 16 + 2 \\times 4] = 25\\). (The true value is about 21.6.)"),
] },
{ h: "Too big or too small?", b: [
P("Look at the straight tops. If the curve bends **upwards** like a smile (convex), a straight line joining two points on it lies above the curve, so the trapezia include extra area: an **overestimate**. If it bends **downwards** like a frown (concave), the lines lie below it: an **underestimate**."),
W("The curve is increasing, so it's an overestimate.", "What matters is which way the curve **bends**, not whether it goes up or down.", "\\(y = \\sqrt{x}\\) is increasing, yet the trapezium rule underestimates it, because it bends downwards."),
P("With more strips, the straight tops follow the curve more closely, so the estimate improves."),
C("The trapezium rule is used for \\(y = \\sqrt{x}\\) from 1 to 9. The estimate is:", ["An overestimate, because \\(\\sqrt{x}\\) is increasing", "An underestimate, because the curve bends downwards, so the chords lie below it", "Exact", "An overestimate, because the chords lie above the curve"], 1, "The reason must mention the trapezia (or chords) lying below the curve. A statement without a reason usually scores nothing."),
] },
{ h: "Reusing an estimate", b: [
P("The last part often asks for a related integral \"using your answer to (a)\". Don't start again. Use what you know: constants multiply, and adding a constant \\(k\\) adds a rectangle of area \\(k(b - a)\\)."),
X("A*", "The trapezium rule gives \\(\\displaystyle\\int_0^2 \\log_{10}(x + 3)\\,dx \\approx 1.19\\). Use this to estimate (a) \\(\\displaystyle\\int_0^2 \\log_{10}(x + 3)^4\\,dx\\) (b) \\(\\displaystyle\\int_0^2 \\log_{10}(100x + 300)\\,dx\\).", ["(a) Power law: \\(\\log_{10}(x + 3)^4 = 4\\log_{10}(x + 3)\\).", "So the integral is about \\(4 \\times 1.19 = 4.76\\).", "(b) \\(100x + 300 = 100(x + 3)\\), so \\(\\log_{10}(100x + 300) = 2 + \\log_{10}(x + 3)\\).", "The 2 adds a rectangle: \\(2 \\times (2 - 0) = 4\\).", "Estimate: \\(4 + 1.19 = 5.19\\)."], "(a) 4.76 (b) 5.19"),
N("\\(\\displaystyle\\int_1^5 f(x)\\,dx \\approx 7.2\\). Estimate \\(\\displaystyle\\int_1^5 \\big(3f(x) + 1\\big)\\,dx\\).", 25.6, "\\(25.6\\)", "\\(3 \\times 7.2 + 1 \\times (5 - 1) = 21.6 + 4 = 25.6\\)."),
X("Exam", "Values of \\(y = f(x)\\) at \\(x = 2, 2.5, 3, 3.5, 4\\) are \\(1.2, 1.9, 2.3, 2.5, 2.6\\). Estimate \\(\\displaystyle\\int_2^4 f(x)\\,dx\\), and say how the estimate could be improved without changing the method.", ["There are 5 ordinates, so 4 strips and \\(h = 0.5\\).", "\\(\\dfrac{0.5}{2}\\big[1.2 + 2.6 + 2(1.9 + 2.3 + 2.5)\\big] = 0.25 \\times 17.2 = 4.3\\).", "To improve it, use more strips (a smaller \\(h\\))."], "4.3; use more strips"),
] } ],
sum: ["The trapezium rule replaces a curved top with straight lines. End heights count once, middle heights twice.", "\\(h = \\frac{b - a}{n}\\) where \\(n\\) is strips; you need \\(n + 1\\) ordinates.", "Keep the whole bracket multiplied by \\(\\frac{h}{2}\\).", "Bends upwards: overestimate. Bends downwards: underestimate. Give the reason.", "Related integrals: multiply by constants, and add \\(k(b - a)\\) for an added constant \\(k\\)."] },
});
})();
