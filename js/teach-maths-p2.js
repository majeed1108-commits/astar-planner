/* TEACH: full teaching lessons for Mathematics P2 (WMA12), part 1: proof, polynomials, circles,
   sequences and the binomial expansion. See js/teach.js for the format.
   AI-written for this app, with every worked answer recomputed independently.
   Not copied from Pearson papers and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, tx, ln, zig } = window.TEACH_KIT;
window.TEACH = Object.assign(window.TEACH || {}, {
"ma-p2-alg.0": { mins: 25,
goal: "prove a statement with algebra, prove one by checking every case, and disprove one with a single counter-example.",
know: ["Expanding and factorising quadratics.", "An **integer** is a whole number: positive, negative or zero.", "A **prime** number has exactly two factors, 1 and itself (so 1 is not prime)."],
parts: [
{ h: "What counts as a proof?", b: [
P("Take the claim \"the sum of two odd numbers is even\". \\(3 + 5 = 8\\), \\(7 + 9 = 16\\), \\(11 + 1 = 12\\). It looks true. But there are infinitely many odd numbers and we tried three pairs. The next pair might break it. A **proof** shows it must work for every case, including the ones nobody has tried."),
P("This isn't fussiness. \\(n^2 + n + 11\\) is prime for \\(n = 1, 2, 3, \\ldots, 9\\). Nine successes in a row. Then \\(n = 10\\) gives \\(121 = 11^2\\), which is not prime. Patterns can break."),
K("Three tools", ["**Deduction**: use algebra that stands for every case at once.", "**Exhaustion**: split into a short, complete list of cases and prove each one.", "**Counter-example**: to show a claim is **false**, one example that breaks it is enough."]),
W("I tested it for \\(n = 1\\) to 5 and it works, so it's proved.", "Testing some values never proves something for all values.", "It gives you a reason to believe it, and nothing more. Examiners give no marks for it."),
C("\"All prime numbers are odd.\" What is the quickest way to deal with this claim?", ["Prove it with \\(2n + 1\\)", "Check every prime up to 100", "Give the counter-example 2, which is prime and even", "It is true, so nothing is needed"], 2, "One counter-example finishes it. Say why it breaks the claim: 2 is prime, and it is not odd."),
] },
{ h: "Deduction: letting algebra stand for everything", b: [
P("The trick is to write numbers in a way that builds in the property you need. An even number is 2 times something, so call it \\(2n\\). An odd number is one more than an even number: \\(2n + 1\\). Here \\(n\\) can be any integer, so you have described **all** of them."),
T(["Words", "Algebra (\\(n\\), \\(m\\) integers)"], ["Even number", "\\(2n\\)"], ["Odd number", "\\(2n + 1\\)"], ["Two consecutive integers", "\\(n\\), \\(n + 1\\)"], ["Two consecutive odd numbers", "\\(2n - 1\\), \\(2n + 1\\)"], ["Any two odd numbers", "\\(2n + 1\\), \\(2m + 1\\)"], ["Multiple of 5", "\\(5n\\)"]),
P("Then aim for the **target form**. To prove something is even, finish with \\(2 \\times (\\text{integer})\\). To prove it's a multiple of 8, finish with \\(8 \\times (\\text{integer})\\)."),
X("Foundation", "Prove that the sum of any two odd numbers is even.", ["Let the numbers be \\(2n + 1\\) and \\(2m + 1\\), where \\(n\\) and \\(m\\) are integers.", "Sum: \\(2n + 1 + 2m + 1 = 2n + 2m + 2 = 2(n + m + 1)\\).", "\\(n + m + 1\\) is an integer, so the sum is a multiple of 2.", "Therefore the sum of any two odd numbers is even."], "The sum is \\(2(n + m + 1)\\), which is even"),
W("Call two odd numbers \\(2n + 1\\) and \\(2n + 1\\).", "Use different letters: \\(2n + 1\\) and \\(2m + 1\\).", "With the same letter you've only proved it when the two numbers are **equal**."),
X("Exam", "Prove that the difference between the squares of two consecutive odd numbers is always a multiple of 8.", ["Let them be \\(2n - 1\\) and \\(2n + 1\\), where \\(n\\) is an integer.", "\\((2n + 1)^2 - (2n - 1)^2 = (4n^2 + 4n + 1) - (4n^2 - 4n + 1)\\)", "\\(= 8n\\). (Brackets matter: the minus changes every sign in the second one.)", "\\(n\\) is an integer, so \\(8n\\) is a multiple of 8, as required."], "The difference is \\(8n\\)"),
C("You reach \\(4k^2 + 4k + 1\\) at the end of a proof, where \\(k\\) is an integer. What have you shown?", ["The number is even", "The number is odd", "The number is a multiple of 4", "The number is prime"], 1, "It is \\(2(2k^2 + 2k) + 1\\), one more than a multiple of 2. Write that line: don't leave the marker to spot it."),
] },
{ h: "Exhaustion: cover every case", b: [
P("Sometimes one piece of algebra can't cover everything, but a few cases can. Every integer is even or odd: two cases, nothing missed. Every integer is \\(3k\\), \\(3k + 1\\) or \\(3k + 2\\): three cases, nothing missed."),
X("Exam", "Prove that \\(n^2 + 3n\\) is even for every integer \\(n\\).", ["**Case 1, \\(n\\) even:** \\(n = 2k\\). \\(n^2 + 3n = 4k^2 + 6k = 2(2k^2 + 3k)\\), which is even.", "**Case 2, \\(n\\) odd:** \\(n = 2k + 1\\). \\(n^2 + 3n = (4k^2 + 4k + 1) + (6k + 3) = 4k^2 + 10k + 4 = 2(2k^2 + 5k + 2)\\), which is even.", "Every integer is even or odd, so \\(n^2 + 3n\\) is even for every integer \\(n\\)."], "True in both cases, so always true"),
P("There is another valid route: \\(n^2 + 3n = n(n + 3)\\). The numbers \\(n\\) and \\(n + 3\\) differ by 3, so one is even and the other is odd, and even × anything is even. Either proof gets full marks if every step is explained."),
W("I showed it for even \\(n\\) and for odd \\(n\\), so I'm finished.", "Add the sentence \"every integer is either even or odd, so it is true for all integers\".", "The last mark is for saying that your cases cover everything and what has been proved."),
] },
{ h: "Counter-examples", b: [
P("To break a claim, hunt where it is weakest: 0, 1, negative numbers, fractions, 2 (the only even prime). Then show the working and say what it means."),
X("Foundation", "Show that the statement \"if \\(a > b\\) then \\(a^2 > b^2\\)\" is false.", ["Squaring hides minus signs, so try a negative \\(b\\).", "\\(a = 1\\), \\(b = -3\\): \\(a > b\\) is true.", "But \\(a^2 = 1\\) and \\(b^2 = 9\\), so \\(a^2 > b^2\\) is false.", "So the statement is not true for all \\(a\\) and \\(b\\)."], "For example \\(a = 1\\), \\(b = -3\\)"),
N("\"\\(2^n + 1\\) is prime for every positive integer \\(n\\).\" What is the smallest \\(n\\) that is a counter-example?", 3, "\\(3\\)", "\\(n = 1\\) gives 3 and \\(n = 2\\) gives 5, both prime. \\(n = 3\\) gives \\(9 = 3 \\times 3\\), which is not."),
X("A*", "(a) Prove that for any real numbers \\(x\\) and \\(y\\), \\(x^2 + y^2 \\geq 2xy\\). (b) Hence show that \\(x + \\dfrac{1}{x} \\geq 2\\) for all \\(x > 0\\). (c) Give a counter-example to show that (b) is not true for all \\(x \ eq 0\\).", ["(a) Start from something that is certainly true: a square is never negative, so \\((x - y)^2 \\geq 0\\).", "Expand: \\(x^2 - 2xy + y^2 \\geq 0\\), so \\(x^2 + y^2 \\geq 2xy\\).", "(b) \"Hence\": put \\(y = 1\\) in (a): \\(x^2 + 1 \\geq 2x\\). Since \\(x > 0\\), dividing by \\(x\\) keeps the inequality the same way round: \\(x + \\frac{1}{x} \\geq 2\\).", "(c) \\(x = -1\\) gives \\(-1 + (-1) = -2\\), which is less than 2."], "(a) from \\((x - y)^2 \\geq 0\\) (b) \\(y = 1\\) then divide by \\(x\\) (c) \\(x = -1\\)"),
W("Start the proof of (a) by writing \\(x^2 + y^2 \\geq 2xy\\) and working until you get something true.", "Start from \\((x - y)^2 \\geq 0\\) and finish at the result.", "Beginning with what you want to prove assumes it's true. Use that as rough work to find the start, then write it out forwards."),
] } ],
sum: ["Examples can never prove a general statement, but one counter-example disproves it.", "Even \\(2n\\), odd \\(2n + 1\\), and different letters for different numbers.", "Aim for the target form, such as \\(2(\\ldots)\\) or \\(8(\\ldots)\\), and say the bracket is an integer.", "In exhaustion, say why your cases cover everything.", "Always finish with a sentence saying what has been proved."] },

"ma-p2-alg.1": { mins: 25,
goal: "divide polynomials, explain why the factor and remainder theorems work, factorise any cubic that has a simple root, and find unknown constants.",
know: ["Factorising quadratics.", "Solving simultaneous equations.", "Function notation: \\(f(2)\\) means put \\(x = 2\\)."],
parts: [
{ h: "Division with a remainder", b: [
P("You know that \\(17 \\div 5\\) is 3 remainder 2, which means \\(17 = 5 \\times 3 + 2\\). Polynomials work in exactly the same way: \\(f(x) = (\\text{divisor}) \\times (\\text{quotient}) + (\\text{remainder})\\)."),
P("One way to divide is to **compare coefficients**. To divide \\(x^3 + 4x^2 + x - 6\\) by \\((x - 1)\\), the quotient must be a quadratic, and its first term must be \\(x^2\\) to make \\(x^3\\). So write \\((x - 1)(x^2 + px + q)\\) and find what fits."),
X("Foundation", "Divide \\(x^3 + 4x^2 + x - 6\\) by \\((x - 1)\\).", ["Write \\(x^3 + 4x^2 + x - 6 = (x - 1)(x^2 + px + q) + r\\).", "\\(x^2\\) terms: \\(p - 1 = 4\\), so \\(p = 5\\).", "\\(x\\) terms: \\(q - p = 1\\), so \\(q = 6\\).", "Constants: \\(-q + r = -6\\), so \\(r = 0\\).", "So \\(x^3 + 4x^2 + x - 6 = (x - 1)(x^2 + 5x + 6)\\)."], "\\(x^2 + 5x + 6\\), remainder 0"),
P("Long division gives the same answer, and so does the grid method. Use whichever you find most reliable. The marks are for a correct quotient, not for the layout."),
N("\\(x^3 + 2x^2 - 5x + 1 = (x - 2)(x^2 + 4x + 3) + r\\). Find \\(r\\).", 7, "\\(7\\)", "Constants: \\(-2 \\times 3 + r = 1\\), so \\(r = 7\\). Check with \\(x = 2\\): \\(8 + 8 - 10 + 1 = 7\\)."),
] },
{ h: "The remainder theorem: a shortcut with a reason", b: [
P("Look again at \\(f(x) = (x - a)q(x) + r\\). It is true for every \\(x\\). So choose the value that wipes out the first part: \\(x = a\\). Then \\(f(a) = 0 \\times q(a) + r = r\\). So the remainder is simply \\(f(a)\\), with no division at all."),
K("Remainder and factor theorems", ["Dividing \\(f(x)\\) by \\((x - a)\\) leaves remainder \\(f(a)\\).", "Dividing by \\((ax - b)\\) leaves remainder \\(f\\left(\\dfrac{b}{a}\\right)\\).", "If \\(f(a) = 0\\) there is no remainder, so \\((x - a)\\) is a **factor**. And if \\((x - a)\\) is a factor, \\(f(a) = 0\\)."]),
P("The value to use is always the one that makes the divisor zero. For \\((x + 3)\\), that's \\(-3\\). For \\((2x - 1)\\), it's \\(\\frac{1}{2}\\)."),
W("To test whether \\((x + 2)\\) is a factor, work out \\(f(2)\\).", "Work out \\(f(-2)\\).", "\\(x + 2 = 0\\) when \\(x = -2\\). That is the value that removes the \\((x + 2)q(x)\\) part."),
X("Foundation", "Find the remainder when \\(f(x) = 4x^3 - 2x^2 + 3x + 1\\) is divided by \\((2x - 1)\\).", ["\\(2x - 1 = 0\\) when \\(x = \\frac{1}{2}\\).", "\\(f\\left(\\frac{1}{2}\\right) = 4 \\times \\frac{1}{8} - 2 \\times \\frac{1}{4} + \\frac{3}{2} + 1\\)", "\\(= \\frac{1}{2} - \\frac{1}{2} + \\frac{3}{2} + 1 = \\frac{5}{2}\\)."], "\\(\\frac{5}{2}\\)"),
C("\\(f(-3) = 0\\) for a cubic \\(f(x)\\). Which statement must be true?", ["\\((x + 3)\\) is a factor of \\(f(x)\\)", "\\((x - 3)\\) is a factor of \\(f(x)\\)", "\\(f(x)\\) divided by \\((x + 3)\\) leaves remainder 3", "\\(f(3) = 0\\)"], 0, "\\(-3\\) makes the remainder on dividing by \\((x - (-3)) = (x + 3)\\) equal to zero."),
] },
{ h: "Factorising a cubic", b: [
P("A cubic is hard to factorise directly, but if you find **one** factor, dividing leaves a quadratic, and you can handle those. To find the first root, try factors of the constant term: if \\((x - a)\\) is a factor with \\(a\\) an integer and the coefficients are integers, \\(a\\) must divide the constant."),
X("Exam", "\\(f(x) = 2x^3 - x^2 - 13x - 6\\). (a) Show that \\((x - 3)\\) is a factor. (b) Factorise \\(f(x)\\) completely. (c) Solve \\(f(x) = 0\\).", ["(a) \\(f(3) = 54 - 9 - 39 - 6 = 0\\), so by the factor theorem \\((x - 3)\\) is a factor. (The words score the mark.)", "(b) \\(f(x) = (x - 3)(2x^2 + px + 2)\\): the constant must be 2, because \\(-3 \\times 2 = -6\\).", "\\(x^2\\) terms: \\(p - 6 = -1\\), so \\(p = 5\\). Check the \\(x\\) terms: \\(2 - 15 = -13\\). Correct.", "\\(2x^2 + 5x + 2 = (2x + 1)(x + 2)\\), so \\(f(x) = (x - 3)(2x + 1)(x + 2)\\).", "(c) \\(x = 3\\), \\(x = -\\frac{1}{2}\\) or \\(x = -2\\)."], "\\((x - 3)(2x + 1)(x + 2)\\); \\(x = 3, -\\frac{1}{2}, -2\\)"),
W("The question says \"factorise completely\", and I've got \\((x - 3)(2x^2 + 5x + 2)\\).", "Keep going: the quadratic factorises too.", "If the quadratic has \\(b^2 - 4ac < 0\\) it can't be factorised, and then you **say** so. Here it can."),
M("Solve \\(x^3 - 7x + 6 = 0\\).", [1, 2, -3], "\\(1, 2, -3\\)", "\\(f(1) = 1 - 7 + 6 = 0\\). Dividing by \\((x - 1)\\): \\(x^2 + x - 6 = (x + 3)(x - 2)\\). Notice there's no \\(x^2\\) term: treat it as \\(0x^2\\).", "three values, separated by commas"),
] },
{ h: "Finding unknown constants", b: [
P("Each fact about a factor or remainder gives you one equation. Two unknowns need two facts. Turn each sentence into \"\\(f(\\text{something}) = \\text{something}\\)\" before doing any arithmetic."),
X("A*", "\\(f(x) = 2x^3 + ax^2 + bx + 10\\). When \\(f(x)\\) is divided by \\((x - 1)\\) the remainder is 6, and \\((x + 2)\\) is a factor. (a) Find \\(a\\) and \\(b\\). (b) Show that \\(f(x) = 0\\) has only one real root.", ["(a) \\(f(1) = 6\\): \\(2 + a + b + 10 = 6\\), so \\(a + b = -6\\).", "\\(f(-2) = 0\\): \\(-16 + 4a - 2b + 10 = 0\\), so \\(4a - 2b = 6\\), or \\(2a - b = 3\\).", "Add: \\(3a = -3\\), so \\(a = -1\\) and \\(b = -5\\).", "(b) Divide \\(2x^3 - x^2 - 5x + 10\\) by \\((x + 2)\\): \\(f(x) = (x + 2)(2x^2 - 5x + 5)\\).", "Discriminant of the quadratic: \\((-5)^2 - 4 \\times 2 \\times 5 = 25 - 40 = -15 < 0\\).", "So the quadratic has no real roots, and the only real root of \\(f(x) = 0\\) is \\(x = -2\\)."], "\\(a = -1\\), \\(b = -5\\); only root \\(x = -2\\)"),
P("To explain \"only one real root\", always use the discriminant of the quadratic that's left. It shows why no more roots exist."),
N("\\((x - 2)\\) is a factor of \\(x^3 + kx^2 - 4x - 12\\). Find \\(k\\).", 3, "\\(3\\)", "\\(f(2) = 8 + 4k - 8 - 12 = 0\\), so \\(4k = 12\\) and \\(k = 3\\)."),
] } ],
sum: ["\\(f(x) = (x - a)q(x) + r\\). Putting \\(x = a\\) gives \\(r = f(a)\\).", "Use the value that makes the divisor zero: \\((x + 2)\\) means \\(f(-2)\\), \\((2x - 1)\\) means \\(f(\\frac{1}{2})\\).", "\\(f(a) = 0\\) means \\((x - a)\\) is a factor. Say so in words.", "Cubic: find one factor, divide, then factorise the quadratic.", "One real root only: show the remaining quadratic has a negative discriminant."] },

"ma-p2-alg.2": { mins: 30,
goal: "write and read the equation of a circle, explain it with Pythagoras, and use the three circle facts to solve tangent, chord and diameter problems.",
know: ["Distance between two points: \\(\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\).", "Completing the square: \\(x^2 - 6x = (x - 3)^2 - 9\\).", "Perpendicular gradients: \\(-\\frac{1}{m}\\)."],
parts: [
{ h: "The equation is just Pythagoras", b: [
P("A circle is every point that is exactly \\(r\\) away from the centre. Take the centre \\((a, b)\\) and any point \\((x, y)\\) on the circle. Going across is \\(x - a\\), going up is \\(y - b\\), and the distance between them is \\(r\\). So Pythagoras says \\((x - a)^2 + (y - b)^2 = r^2\\)."),
G("A circle with centre (3, 2) and radius 5, with a 3, 4, 5 triangle drawn inside it", "Centre (3, 2), radius 5. From the centre to (6, 6) is 3 across and 4 up, and 3² + 4² = 5².", { x: [-3, 9], y: [-4, 8], w: 330, eq: 1, c: [[x => 2 + Math.sqrt(Math.max(0, 25 - (x - 3) ** 2)), "c1", -2, 8], [x => 2 - Math.sqrt(Math.max(0, 25 - (x - 3) ** 2)), "c1", -2, 8]], l: [[3, 2, 6, 2, "c2 dash"], [6, 2, 6, 6, "c2 dash"], [3, 2, 6, 6, "c2"]], p: [[3, 2, "(3, 2)", -6, 16], [6, 6, "(6, 6)", 8, -4]], t: [[4.6, 1.2, "3", "a2"], [6.5, 3.9, "4", "a2"], [4, 4.4, "5", "a2"]] }),
K("Circle", ["Centre \\((a, b)\\), radius \\(r\\): \\((x - a)^2 + (y - b)^2 = r^2\\)"]),
W("\\((x + 4)^2 + (y - 1)^2 = 9\\) has centre \\((4, 1)\\) and radius 9.", "Centre \\((-4, 1)\\), radius 3.", "\\(x + 4 = x - (-4)\\), and the number on the right is \\(r^2\\), not \\(r\\)."),
M("Write down the centre of \\((x - 5)^2 + (y + 2)^2 = 49\\).", [5, -2], "\\((5, -2)\\)", "The signs are opposite to those in the brackets. The radius is \\(\\sqrt{49} = 7\\).", "coordinates, for example (1, 4)"),
] },
{ h: "Expanded form: complete the square twice", b: [
P("Expand the brackets and the circle hides: \\(x^2 + y^2 - 10x + 4y + 13 = 0\\). To find the centre, undo the expansion by completing the square in \\(x\\) and in \\(y\\) separately."),
X("Foundation", "Find the centre and radius of \\(x^2 + y^2 - 10x + 4y + 13 = 0\\).", ["Group: \\((x^2 - 10x) + (y^2 + 4y) + 13 = 0\\).", "\\(x^2 - 10x = (x - 5)^2 - 25\\) and \\(y^2 + 4y = (y + 2)^2 - 4\\).", "\\((x - 5)^2 - 25 + (y + 2)^2 - 4 + 13 = 0\\), so \\((x - 5)^2 + (y + 2)^2 = 16\\).", "Centre \\((5, -2)\\), radius 4."], "Centre \\((5, -2)\\), radius 4"),
N("What is the radius of \\(x^2 + y^2 + 6x - 2y - 26 = 0\\)?", 6, "\\(6\\)", "\\((x + 3)^2 - 9 + (y - 1)^2 - 1 - 26 = 0\\), so \\((x + 3)^2 + (y - 1)^2 = 36\\) and \\(r = 6\\)."),
C("For which value of \\(k\\) does \\(x^2 + y^2 - 4x + k = 0\\) **not** represent a circle?", ["\\(k = 0\\)", "\\(k = 3\\)", "\\(k = -5\\)", "\\(k = 6\\)"], 3, "\\((x - 2)^2 + y^2 = 4 - k\\). A circle needs \\(r^2 > 0\\), so \\(k < 4\\). With \\(k = 6\\) you'd need \\(r^2 = -2\\)."),
] },
{ h: "Three facts that solve most problems", b: [
L("**A tangent is perpendicular to the radius** where it touches. The point of contact is the closest point of the tangent line to the centre, and the shortest route to a line is at 90°.", "**The perpendicular from the centre to a chord cuts the chord in half.** The two radii to the ends make an isosceles triangle, and its line of symmetry does both jobs.", "**The angle in a semicircle is 90°.** So if angle \\(APB = 90°\\), then \\(AB\\) is a diameter."),
X("Exam", "The point \\(P(7, 5)\\) lies on the circle with centre \\((3, -1)\\). Find the equation of the tangent at \\(P\\), in the form \\(ax + by + c = 0\\) with integer coefficients.", ["Gradient of the radius: \\(\\dfrac{5 - (-1)}{7 - 3} = \\dfrac{6}{4} = \\frac{3}{2}\\).", "The tangent is perpendicular: gradient \\(-\\frac{2}{3}\\).", "\\(y - 5 = -\\frac{2}{3}(x - 7)\\), so \\(3y - 15 = -2x + 14\\).", "\\(2x + 3y - 29 = 0\\)."], "\\(2x + 3y - 29 = 0\\)"),
W("The tangent passes through the centre.", "It passes through \\(P\\). Only the **radius** passes through both.", "Use the centre once, to get the radius's gradient. After that, use \\(P\\)."),
C("\\(A(1, 2)\\), \\(B(9, 8)\\) are the ends of a diameter. What is the equation of the circle?", ["\\((x - 5)^2 + (y - 5)^2 = 100\\)", "\\((x - 5)^2 + (y - 5)^2 = 25\\)", "\\((x - 4)^2 + (y - 3)^2 = 25\\)", "\\((x + 5)^2 + (y + 5)^2 = 25\\)"], 1, "The centre is the midpoint \\((5, 5)\\). \\(AB = \\sqrt{64 + 36} = 10\\), so the radius is 5 and \\(r^2 = 25\\)."),
] },
{ h: "Lines and circles", b: [
P("Where does a line meet a circle? Substitute the line into the circle. You get a quadratic, and its number of solutions is the number of meeting points: two (a chord), one repeated (a tangent) or none (a miss). So the discriminant decides."),
X("Exam", "Find the coordinates of the points where \\(y = x + 1\\) meets the circle \\((x - 2)^2 + (y - 1)^2 = 10\\).", ["Substitute \\(y = x + 1\\): \\((x - 2)^2 + x^2 = 10\\).", "\\(2x^2 - 4x + 4 = 10\\), so \\(x^2 - 2x - 3 = 0\\).", "\\((x - 3)(x + 1) = 0\\): \\(x = 3\\) or \\(x = -1\\).", "Use the line for \\(y\\): \\((3, 4)\\) and \\((-1, 0)\\)."], "\\((3, 4)\\) and \\((-1, 0)\\)"),
N("A chord of a circle of radius 13 is 24 long. How far is the chord from the centre?", 5, "\\(5\\)", "The perpendicular from the centre halves the chord: 12. Then \\(\\sqrt{13^2 - 12^2} = 5\\)."),
X("A*", "The line \\(y = 2x + k\\) is a tangent to the circle \\(x^2 + y^2 - 6x + 4 = 0\\). Find the two possible values of \\(k\\).", ["Substitute: \\(x^2 + (2x + k)^2 - 6x + 4 = 0\\).", "\\(5x^2 + (4k - 6)x + (k^2 + 4) = 0\\).", "Tangent means one repeated root: \\((4k - 6)^2 - 4 \\times 5 \\times (k^2 + 4) = 0\\).", "\\(16k^2 - 48k + 36 - 20k^2 - 80 = 0\\), so \\(-4k^2 - 48k - 44 = 0\\) and \\(k^2 + 12k + 11 = 0\\).", "\\((k + 1)(k + 11) = 0\\): \\(k = -1\\) or \\(k = -11\\)."], "\\(k = -1\\) or \\(k = -11\\)"),
P("You could instead find the two points on the circle where the radius has gradient \\(-\\frac{1}{2}\\), then put each into \\(y = 2x + k\\). Both methods are fine. The discriminant one needs no extra geometry."),
] } ],
sum: ["\\((x - a)^2 + (y - b)^2 = r^2\\) is Pythagoras from the centre to a point on the circle.", "Expanded form: complete the square in \\(x\\) and \\(y\\). Square root the right-hand side for the radius.", "Tangent ⟂ radius. Perpendicular from the centre halves a chord. Angle in a semicircle is 90°.", "Tangent at \\(P\\): radius gradient, negative reciprocal, then the line through \\(P\\).", "Line and circle: substitute and use the discriminant."] },

"ma-p2-seq.0": { mins: 20,
goal: "generate sequences from either kind of rule, describe them as increasing, decreasing or periodic, and add up long periodic sequences without listing them.",
know: ["Substituting into formulas.", "Solving linear and quadratic equations.", "Division with a remainder: \\(100 = 33 \\times 3 + 1\\)."],
parts: [
{ h: "Two ways to describe a sequence", b: [
P("A sequence is a list in order. We write its terms \\(u_1, u_2, u_3, \\ldots\\), so \\(u_n\\) means \"the term in position \\(n\\)\". The small number is a **position**, not a multiplier."),
L("**Position rule** (nth term): \\(u_n = 3n^2 - 1\\). Want the 50th term? Put \\(n = 50\\) and jump straight there.", "**Recurrence relation**: \\(u_1 = 4\\), \\(u_{n+1} = 2u_n - 3\\). Each term is made from the one before. To reach the 50th you have to go through the others."),
P("Read \\(u_{n+1} = 2u_n - 3\\) as \"**next** = 2 × **this one** − 3\". A recurrence always needs a starting term."),
X("Foundation", "\\(u_1 = 4\\) and \\(u_{n+1} = 2u_n - 3\\). Find \\(u_2\\), \\(u_3\\) and \\(u_4\\), and \\(\\displaystyle\\sum_{r=1}^{4} u_r\\).", ["\\(u_2 = 2 \\times 4 - 3 = 5\\)", "\\(u_3 = 2 \\times 5 - 3 = 7\\)", "\\(u_4 = 2 \\times 7 - 3 = 11\\)", "\\(\\sum\\) means \"add up\", with \\(r\\) running from 1 to 4: \\(4 + 5 + 7 + 11 = 27\\)."], "5, 7, 11; sum 27"),
W("\\(u_{n+1}\\) means \\(u_n + 1\\).", "It means the term in the next position.", "The \\(+1\\) is on the position, not on the value."),
N("\\(u_1 = 3\\) and \\(u_{n+1} = (u_n)^2 - 5\\). Find \\(u_3\\).", 11, "\\(11\\)", "\\(u_2 = 9 - 5 = 4\\), \\(u_3 = 16 - 5 = 11\\)."),
] },
{ h: "Increasing, decreasing, periodic", b: [
L("**Increasing**: every term is bigger than the one before, \\(u_{n+1} > u_n\\) for all \\(n\\).", "**Decreasing**: every term is smaller, \\(u_{n+1} < u_n\\) for all \\(n\\).", "**Periodic**: the terms repeat in a cycle. The length of the smallest cycle is the **order**."),
P("Some sequences are none of these. \\(1, -2, 4, -8, \\ldots\\) goes up and down without repeating."),
P("For a recurrence where each term depends only on the one before, as soon as an earlier value comes back, everything after it must repeat, because the same input always gives the same output. That's the proof that it's periodic."),
X("Foundation", "\\(u_1 = 3\\) and \\(u_{n+1} = \\dfrac{6}{u_n}\\). Show that the sequence is periodic and state its order.", ["\\(u_2 = \\frac{6}{3} = 2\\)", "\\(u_3 = \\frac{6}{2} = 3 = u_1\\)", "\\(u_3 = u_1\\), so from here the terms repeat: 3, 2, 3, 2, …", "The sequence is periodic with order 2."], "Periodic, order 2"),
X("Exam", "Show that \\(u_n = \\dfrac{n}{n + 1}\\) is an increasing sequence.", ["Look at the difference between neighbours: \\(u_{n+1} - u_n = \\dfrac{n + 1}{n + 2} - \\dfrac{n}{n + 1}\\).", "Common denominator: \\(\\dfrac{(n + 1)^2 - n(n + 2)}{(n + 1)(n + 2)} = \\dfrac{1}{(n + 1)(n + 2)}\\).", "\\(n\\) is positive, so this is always positive, so \\(u_{n+1} > u_n\\) for every \\(n\\): the sequence is increasing."], "The difference \\(\\frac{1}{(n+1)(n+2)}\\) is always positive"),
C("A sequence goes \\(5, 1, -4, 5, 1, -4, \\ldots\\) What is its order?", ["2", "6", "5", "3"], 3, "The block \"5, 1, −4\" is three terms long, and it is the smallest block that repeats."),
] },
{ h: "Long sums of periodic sequences", b: [
P("To add 100 terms of a repeating sequence, don't add terms: add **cycles**. Find the sum of one cycle, count the whole cycles, then deal with the leftover terms."),
X("Exam", "\\(u_1 = 2\\) and \\(u_{n+1} = 1 - \\dfrac{1}{u_n}\\). Find \\(\\displaystyle\\sum_{n=1}^{80} u_n\\).", ["\\(u_2 = 1 - \\frac{1}{2} = \\frac{1}{2}\\), \\(u_3 = 1 - 2 = -1\\), \\(u_4 = 1 + 1 = 2 = u_1\\). Order 3.", "One cycle: \\(2 + \\frac{1}{2} - 1 = \\frac{3}{2}\\).", "\\(80 = 26 \\times 3 + 2\\): 26 whole cycles and 2 extra terms.", "The extra terms start a new cycle: \\(2 + \\frac{1}{2} = \\frac{5}{2}\\).", "Total: \\(26 \\times \\frac{3}{2} + \\frac{5}{2} = 39 + \\frac{5}{2} = \\frac{83}{2}\\)."], "\\(\\frac{83}{2}\\)"),
W("80 terms of an order-3 sequence is \\(80 \\div 3 \\approx 27\\) cycles, so multiply by 27.", "It's 26 whole cycles and 2 terms left over.", "Rounding adds a term that isn't there. Use the remainder instead."),
N("A periodic sequence repeats \\(4, -1, 2, 3\\). Find the sum of its first 50 terms.", 99, "\\(99\\)", "One cycle adds to 8. \\(50 = 12 \\times 4 + 2\\), so the total is \\(12 \\times 8 + 4 - 1 = 99\\)."),
] },
{ h: "Recurrences with an unknown constant", b: [
P("Write each term in terms of the unknown, one at a time, keeping brackets. Then use the fact you're given to make an equation."),
X("A*", "\\(a_1 = 3\\) and \\(a_{n+1} = ka_n - 4\\), where \\(k\\) is a constant. Given that \\(\\displaystyle\\sum_{r=1}^{3} a_r = 7\\), find the two possible values of \\(k\\).", ["\\(a_2 = 3k - 4\\).", "\\(a_3 = k(3k - 4) - 4 = 3k^2 - 4k - 4\\).", "Sum: \\(3 + (3k - 4) + (3k^2 - 4k - 4) = 3k^2 - k - 5\\).", "\\(3k^2 - k - 5 = 7\\), so \\(3k^2 - k - 12 = 0\\).", "This doesn't factorise, so use the formula: \\(k = \\dfrac{1 \\pm \\sqrt{1 + 144}}{6} = \\dfrac{1 \\pm \\sqrt{145}}{6}\\)."], "\\(k = \\dfrac{1 \\pm \\sqrt{145}}{6}\\)"),
C("\\(a_1 = 5\\) and \\(a_{n+1} = ka_n + 1\\). Which is \\(a_3\\)?", ["\\(5k^2 + 1\\)", "\\(5k^2 + k + 1\\)", "\\(5k + 2\\)", "\\(25k + 1\\)"], 1, "\\(a_2 = 5k + 1\\), and \\(a_3 = k(5k + 1) + 1 = 5k^2 + k + 1\\). Multiply the **whole** of \\(a_2\\) by \\(k\\)."),
] } ],
sum: ["\\(u_n\\) is the term in position \\(n\\). A recurrence makes each term from the one before.", "Increasing: show \\(u_{n+1} - u_n > 0\\) for every \\(n\\).", "Periodic: once a value comes back, the whole cycle repeats. Order = length of the smallest cycle.", "Long sums: whole cycles × cycle sum, plus the leftover terms.", "Unknown constant: write the terms one at a time with brackets, then form an equation."] },

"ma-p2-seq.1": { mins: 25,
goal: "find any term and any sum of an arithmetic series, prove the sum formula, and turn a word problem into one.",
know: ["Solving simultaneous equations.", "Solving quadratics.", "\\(\\sum\\) means \"add up these terms\"."],
parts: [
{ h: "Steps of equal size", b: [
P("An **arithmetic** sequence goes up (or down) by the same amount \\(d\\) each time: 7, 10, 13, 16, … has \\(a = 7\\) and \\(d = 3\\)."),
P("To reach the 5th term you start at the 1st and take **4** steps. To reach the \\(n\\)th you take \\(n - 1\\) steps. That's the whole reason for the \\(n - 1\\)."),
K("nth term", ["\\(u_n = a + (n - 1)d\\)"]),
W("The 20th term of 7, 10, 13, … is \\(7 + 20 \\times 3\\).", "It is \\(7 + 19 \\times 3 = 64\\).", "You're already at the first term before taking any steps."),
X("Foundation", "The 4th term of an arithmetic sequence is 11 and the 10th term is 35. Find \\(a\\) and \\(d\\).", ["\\(a + 3d = 11\\) and \\(a + 9d = 35\\).", "Subtract: \\(6d = 24\\), so \\(d = 4\\).", "\\(a = 11 - 12 = -1\\).", "In plain words: from the 4th to the 10th is 6 steps, and they cover 24."], "\\(a = -1\\), \\(d = 4\\)"),
N("Which term of 5, 12, 19, 26, … is equal to 250?", 36, "\\(36\\)", "\\(5 + 7(n - 1) = 250\\), so \\(n - 1 = 35\\) and \\(n = 36\\)."),
] },
{ h: "The sum, and why the formula works", b: [
P("Add 1 to 100. Write the sum forwards, and backwards underneath. Each pair, \\(1 + 100\\), \\(2 + 99\\), \\(3 + 98\\), …, makes 101. There are 100 pairs, so twice the sum is \\(100 \\times 101\\), and the sum is 5050. The same trick works for every arithmetic series, because stepping up by \\(d\\) on the top line is cancelled by stepping down by \\(d\\) on the bottom."),
K("Sum of n terms", ["\\(S_n = \\dfrac{n}{2}\\left[2a + (n - 1)d\\right]\\)", "If you know the last term \\(l\\): \\(S_n = \\dfrac{n}{2}(a + l)\\). That is \"number of terms × average of first and last\"."]),
X("Exam", "Prove that the sum of the first \\(n\\) terms of an arithmetic series is \\(\\dfrac{n}{2}\\left[2a + (n - 1)d\\right]\\).", ["\\(S_n = a + (a + d) + \\ldots + [a + (n - 2)d] + [a + (n - 1)d]\\)", "Backwards: \\(S_n = [a + (n - 1)d] + [a + (n - 2)d] + \\ldots + (a + d) + a\\)", "Add the lines. Every vertical pair makes \\(2a + (n - 1)d\\), and there are \\(n\\) pairs: \\(2S_n = n[2a + (n - 1)d]\\).", "Divide by 2: \\(S_n = \\dfrac{n}{2}[2a + (n - 1)d]\\)."], "As required. Show at least two pairs and the last one"),
N("Find the sum of the first 30 terms of 4, 9, 14, 19, …", 2295, "\\(2295\\)", "\\(S_{30} = \\frac{30}{2}[8 + 29 \\times 5] = 15 \\times 153 = 2295\\)."),
C("A question says \"find the amount saved **in** the 12th month\" and then \"the total saved in the first 12 months\". What do you need?", ["\\(S_{12}\\) for both", "\\(u_{12}\\) for both", "\\(u_{12}\\), then \\(S_{12}\\)", "\\(S_{12}\\), then \\(u_{12}\\)"], 2, "\"In the 12th month\" is one term. \"Total\" or \"altogether\" is a sum. Underline these words before you choose."),
] },
{ h: "Sigma notation", b: [
P("\\(\\displaystyle\\sum_{r=1}^{25}(4r - 1)\\) is an arithmetic series in disguise. Write out the first few terms and it appears: \\(3 + 7 + 11 + \\ldots + 99\\)."),
X("Foundation", "Find \\(\\displaystyle\\sum_{r=1}^{25}(4r - 1)\\).", ["First term: \\(4 - 1 = 3\\). Last term: \\(100 - 1 = 99\\).", "Number of terms: 25.", "\\(S = \\frac{25}{2}(3 + 99) = 25 \\times 51 = 1275\\)."], "1275"),
W("\\(\\displaystyle\\sum_{r=5}^{20}\\) has 15 terms.", "It has 16.", "Count both ends: \\(20 - 5 + 1 = 16\\). Check with a small one: from \\(r = 5\\) to \\(r = 6\\) is 2 terms, not 1."),
N("Find \\(\\displaystyle\\sum_{r=5}^{20}(2r + 3)\\).", 448, "\\(448\\)", "First term 13, last term 43, 16 terms: \\(\\frac{16}{2}(13 + 43) = 8 \\times 56 = 448\\)."),
] },
{ h: "Finding n, and exam problems", b: [
P("When you know the sum and want the number of terms, you get a quadratic in \\(n\\). Only positive whole numbers make sense."),
X("Exam", "An athlete runs 3 km on day 1 and increases this by 0.4 km each day. (a) On which day does the athlete first run more than 10 km? (b) Find the total distance run in the first 21 days.", ["(a) \\(3 + 0.4(n - 1) > 10\\), so \\(n - 1 > 17.5\\) and \\(n > 18.5\\).", "The first whole number is 19: day 19. (Check: day 18 is 9.8 km, day 19 is 10.2 km.)", "(b) \\(S_{21} = \\frac{21}{2}[6 + 20 \\times 0.4] = \\frac{21}{2} \\times 14 = 147\\) km."], "(a) day 19 (b) 147 km"),
X("A*", "The sum of the first \\(n\\) terms of an arithmetic series is \\(S_n = 3n^2 + 5n\\). (a) Find the first term and the common difference. (b) Find the smallest \\(n\\) for which \\(S_n > 1000\\).", ["(a) The sum of one term is the first term: \\(a = S_1 = 8\\).", "\\(S_2 = 12 + 10 = 22\\), so \\(u_2 = 22 - 8 = 14\\) and \\(d = 6\\).", "(In general \\(u_n = S_n - S_{n-1}\\): the sum up to \\(n\\) take away the sum before it.)", "(b) \\(3n^2 + 5n - 1000 > 0\\). The positive root is \\(n = \\dfrac{-5 + \\sqrt{25 + 12000}}{6} = 17.44\\ldots\\)", "So \\(n = 18\\). Check: \\(S_{17} = 952\\) and \\(S_{18} = 1062\\)."], "\\(a = 8\\), \\(d = 6\\); \\(n = 18\\)"),
N("An arithmetic series has \\(a = 50\\) and \\(d = -3\\). For how many terms is the **term** still positive?", 17, "\\(17\\)", "\\(50 - 3(n - 1) > 0\\) gives \\(n - 1 < 16.67\\), so \\(n \\leq 17\\). The sum is largest here, because after this you'd be adding negative terms."),
] } ],
sum: ["\\(u_n = a + (n - 1)d\\): \\(n - 1\\) steps from the first term.", "\\(S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)\\), proved by adding the series to itself backwards.", "Read carefully: \"in the nth\" is \\(u_n\\); \"total\" is \\(S_n\\).", "From \\(r = p\\) to \\(r = q\\) there are \\(q - p + 1\\) terms.", "\\(u_n = S_n - S_{n-1}\\), and \\(u_1 = S_1\\)."] },

"ma-p2-seq.2": { mins: 30,
goal: "find terms and sums of geometric series, prove the sum formula, explain when an infinite sum has a value, and find n using logs.",
know: ["Index laws.", "Percentage multipliers: a 5% rise is \\(\\times 1.05\\).", "Logs: if \\(a^x = b\\) then \\(x = \\dfrac{\\log b}{\\log a}\\) (the exponentials lessons cover this)."],
parts: [
{ h: "Multiplying each time", b: [
P("A **geometric** sequence multiplies by the same number each time: 3, 6, 12, 24, … has first term \\(a = 3\\) and **common ratio** \\(r = 2\\). To find \\(r\\), divide any term by the one before."),
P("As with arithmetic sequences, the \\(n\\)th term is \\(n - 1\\) steps from the first, but each step is now \"times \\(r\\)\": \\(u_n = ar^{n-1}\\)."),
K("nth term", ["\\(u_n = ar^{n-1}\\)", "\\(r > 1\\): grows faster and faster. \\(0 < r < 1\\): shrinks towards 0. \\(r < 0\\): signs alternate."]),
X("Foundation", "The 2nd term of a geometric sequence is 20 and the 5th term is 67.5. Find \\(r\\) and \\(a\\).", ["\\(ar = 20\\) and \\(ar^4 = 67.5\\).", "**Divide**, so that \\(a\\) cancels: \\(r^3 = \\dfrac{67.5}{20} = 3.375\\).", "\\(r = \\sqrt[3]{3.375} = 1.5\\), and \\(a = \\dfrac{20}{1.5} = \\frac{40}{3}\\)."], "\\(r = 1.5\\), \\(a = \\frac{40}{3}\\)"),
W("Subtract the equations, as you do for arithmetic sequences.", "Divide them.", "Subtracting \\(ar^4 - ar\\) leaves both unknowns. Arithmetic steps are undone by subtracting, geometric ones by dividing."),
N("A geometric sequence has first term 48 and common ratio \\(-\\frac{1}{2}\\). Find the 5th term.", 3, "\\(3\\)", "\\(48 \\times \\left(-\\frac{1}{2}\\right)^4 = 48 \\times \\frac{1}{16} = 3\\). An even power makes it positive."),
] },
{ h: "The sum, and its proof", b: [
P("Write out the sum, then multiply every term by \\(r\\). Each term turns into the next one, so the two lines are nearly identical. Subtract, and everything cancels except the two ends."),
X("Exam", "Prove that the sum of the first \\(n\\) terms of a geometric series is \\(\\dfrac{a(1 - r^n)}{1 - r}\\).", ["\\(S_n = a + ar + ar^2 + \\ldots + ar^{n-1}\\)", "\\(rS_n = \\phantom{a + {}} ar + ar^2 + \\ldots + ar^{n-1} + ar^n\\)", "Subtract: \\(S_n - rS_n = a - ar^n\\).", "Factorise: \\(S_n(1 - r) = a(1 - r^n)\\).", "Divide by \\(1 - r\\) (so \\(r \ eq 1\\)): \\(S_n = \\dfrac{a(1 - r^n)}{1 - r}\\)."], "As required"),
K("Sum of n terms", ["\\(S_n = \\dfrac{a(1 - r^n)}{1 - r} = \\dfrac{a(r^n - 1)}{r - 1}\\), \\(r \ eq 1\\)", "The two forms are equal. The second avoids minus signs when \\(r > 1\\)."]),
W("\\(S_n\\) uses \\(r^{n-1}\\), like the \\(n\\)th term.", "The **term** uses \\(n - 1\\); the **sum** uses \\(n\\).", "In the proof, the last thing left over is \\(ar^n\\), the term after the final one."),
N("Find the sum of the first 8 terms of 5, 10, 20, 40, …", 1275, "\\(1275\\)", "\\(\\dfrac{5(2^8 - 1)}{2 - 1} = 5 \\times 255 = 1275\\)."),
] },
{ h: "Adding forever: the sum to infinity", b: [
P("Walk half of a 2-metre path, then half of what's left, and so on: \\(1 + \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\ldots\\) You'll never pass the end, however many steps you take, and you get as close as you like to 2 metres. So the infinite sum is 2."),
P("In the formula, if \\(r\\) is between \\(-1\\) and 1, \\(r^n\\) shrinks towards 0 as \\(n\\) grows. So \\(S_n = \\dfrac{a(1 - r^n)}{1 - r}\\) gets closer and closer to \\(\\dfrac{a}{1 - r}\\)."),
K("Sum to infinity", ["\\(S_\\infty = \\dfrac{a}{1 - r}\\), only when \\(|r| < 1\\)", "If \\(|r| \\geq 1\\) the terms don't shrink, so there's no sum to infinity."]),
X("Foundation", "A geometric series has second term 12 and sum to infinity 54, with terms that get smaller. Find the possible values of \\(r\\).", ["\\(ar = 12\\), so \\(a = \\dfrac{12}{r}\\). And \\(\\dfrac{a}{1 - r} = 54\\), so \\(a = 54(1 - r)\\).", "\\(\\dfrac{12}{r} = 54(1 - r)\\), so \\(12 = 54r - 54r^2\\).", "\\(54r^2 - 54r + 12 = 0\\); divide by 6: \\(9r^2 - 9r + 2 = 0\\).", "\\((3r - 1)(3r - 2) = 0\\): \\(r = \\frac{1}{3}\\) or \\(r = \\frac{2}{3}\\). Both satisfy \\(|r| < 1\\)."], "\\(r = \\frac{1}{3}\\) or \\(\\frac{2}{3}\\)"),
C("Which series has a sum to infinity?", ["\\(2 - 3 + 4.5 - \\ldots\\)", "\\(9 - 6 + 4 - \\ldots\\)", "\\(1 + 1.1 + 1.21 + \\ldots\\)", "\\(5 + 5 + 5 + \\ldots\\)"], 1, "\\(r = -\\frac{2}{3}\\), which is between \\(-1\\) and 1. The others have \\(r = -1.5\\), \\(1.1\\) and \\(1\\)."),
] },
{ h: "Finding n with logs, and money problems", b: [
P("When \\(n\\) is in the power, take logs to bring it down. One trap: if the base is less than 1, its log is **negative**, and dividing an inequality by a negative number turns it round."),
X("Exam", "A car worth £18 000 loses 15% of its value each year. After how many complete years is it first worth less than £5000?", ["Each year the value is multiplied by 0.85: after \\(n\\) years it is \\(18000 \\times 0.85^n\\). (Here \"after 1 year\" is already one multiplication, so the power is \\(n\\).)", "\\(0.85^n < \\dfrac{5000}{18000} = \\dfrac{5}{18}\\)", "\\(n\\log 0.85 < \\log\\dfrac{5}{18}\\)", "\\(\\log 0.85\\) is negative, so dividing turns the sign round: \\(n > \\dfrac{\\log\\frac{5}{18}}{\\log 0.85} = 7.88\\ldots\\)", "\\(n = 8\\)."], "8 years"),
P("If inequalities feel risky, solve the **equation** \\(0.85^n = \\frac{5}{18}\\) to get 7.88, then decide which side you need by testing 7 and 8. That's equally valid."),
X("A*", "A geometric series has first term 40 and common ratio 0.9. Find the smallest \\(n\\) for which the sum of the first \\(n\\) terms is within 1 of the sum to infinity.", ["\\(S_\\infty = \\dfrac{40}{0.1} = 400\\).", "\\(S_\\infty - S_n = 400 - 400(1 - 0.9^n) = 400 \\times 0.9^n\\).", "We need \\(400 \\times 0.9^n < 1\\), so \\(0.9^n < 0.0025\\).", "\\(n > \\dfrac{\\log 0.0025}{\\log 0.9} = 56.86\\ldots\\)", "\\(n = 57\\)."], "\\(n = 57\\)"),
N("£2000 is invested at 3% a year, compound. What is it worth after 10 years, to the nearest pound?", 2688, "\\(2688\\)", "\\(2000 \\times 1.03^{10} = 2687.83\\). Ten years means ten multiplications.", 0.0003),
] } ],
sum: ["\\(u_n = ar^{n-1}\\). Divide two terms to find \\(r\\).", "\\(S_n = \\frac{a(1 - r^n)}{1 - r}\\), proved by multiplying by \\(r\\) and subtracting.", "\\(S_\\infty = \\frac{a}{1 - r}\\), only if \\(|r| < 1\\), because then \\(r^n\\) shrinks to 0.", "To find \\(n\\), take logs, and remember that the log of a number below 1 is negative.", "Decide whether the wording means \\(n\\) or \\(n - 1\\) multiplications, and check with a small case."] },

"ma-p2-seq.3": { mins: 25,
goal: "expand \\((a + bx)^n\\) quickly and accurately, explain where the coefficients come from, pick out a single term, and use an expansion to estimate a number.",
know: ["Index laws, including \\((3x)^2 = 9x^2\\).", "Expanding brackets.", "The \\({}^nC_r\\) key on your calculator."],
parts: [
{ h: "Where the coefficients come from", b: [
P("Expand \\((a + b)^3 = (a + b)(a + b)(a + b)\\). Each term of the answer comes from choosing either \\(a\\) or \\(b\\) from every bracket. To get \\(a^2b\\) you choose \\(b\\) from just one of the three brackets, and there are 3 ways to pick which. So the coefficient is 3."),
P("In general, to get \\(a^{n-r}b^r\\) you choose which \\(r\\) of the \\(n\\) brackets give a \\(b\\). The number of ways of doing that is \\(\\displaystyle\\binom{n}{r} = {}^nC_r = \\frac{n!}{r!(n - r)!}\\), said \"\\(n\\) choose \\(r\\)\". The expansion is a counting problem."),
T(["\\(n\\)", "Coefficients (Pascal's triangle)"], ["2", "1  2  1"], ["3", "1  3  3  1"], ["4", "1  4  6  4  1"], ["5", "1  5  10  10  5  1"]),
K("Binomial expansion", ["\\((a + b)^n = a^n + \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 + \\ldots + b^n\\)", "In every term the two powers add up to \\(n\\), and the power of \\(b\\) matches the bottom number."]),
N("In how many ways can you choose 2 brackets out of 6? (This is \\(\\binom{6}{2}\\).)", 15, "\\(15\\)", "\\(\\dfrac{6 \\times 5}{2 \\times 1} = 15\\). Choosing A then B is the same as B then A, which is why you divide by 2."),
] },
{ h: "Expanding with care", b: [
P("Nearly all lost marks here are lost brackets. If the second part is \\(-3x\\), then everything in \\(-3x\\) gets the power: the minus, the 3 and the \\(x\\)."),
X("Foundation", "Find the first four terms, in ascending powers of \\(x\\), of \\((2 - 3x)^5\\).", ["\\(2^5 = 32\\)", "\\(\\binom{5}{1}(2)^4(-3x) = 5 \\times 16 \\times (-3x) = -240x\\)", "\\(\\binom{5}{2}(2)^3(-3x)^2 = 10 \\times 8 \\times 9x^2 = 720x^2\\)", "\\(\\binom{5}{3}(2)^2(-3x)^3 = 10 \\times 4 \\times (-27x^3) = -1080x^3\\)", "The signs alternate, as they should when the second part is negative."], "\\(32 - 240x + 720x^2 - 1080x^3 + \\ldots\\)"),
W("\\(\\binom{5}{2}(2)^3(-3x)^2 = 10 \\times 8 \\times (-3x^2)\\)", "\\((-3x)^2 = 9x^2\\), so the term is \\(720x^2\\).", "The square applies to all of \\(-3x\\). Write the bracket every time, even when you can see the answer."),
C("What is the third term of \\((1 + 2x)^6\\) in ascending powers of \\(x\\)?", ["\\(30x^2\\)", "\\(12x\\)", "\\(15x^2\\)", "\\(60x^2\\)"], 3, "Third term means \\(r = 2\\) (the first has \\(r = 0\\)). \\(\\binom{6}{2}(2x)^2 = 15 \\times 4x^2 = 60x^2\\)."),
] },
{ h: "One term, and unknown constants", b: [
P("If you only want one coefficient, go straight to it with the general term \\(\\binom{n}{r}a^{n-r}b^r\\). Choose \\(r\\) so that the power of \\(x\\) is right."),
X("Foundation", "Find the coefficient of \\(x^4\\) in the expansion of \\(\\left(3 + \\dfrac{x}{2}\\right)^7\\).", ["\\(r = 4\\): the term is \\(\\binom{7}{4}(3)^3\\left(\\dfrac{x}{2}\\right)^4\\).", "\\(= 35 \\times 27 \\times \\dfrac{x^4}{16}\\)", "Coefficient: \\(\\dfrac{945}{16}\\). The \"coefficient\" is the number only, without \\(x^4\\)."], "\\(\\frac{945}{16}\\)"),
X("Exam", "In the expansion of \\((1 + kx)^8\\), where \\(k\\) is a non-zero constant, the coefficient of \\(x^3\\) is 4 times the coefficient of \\(x^2\\). Find \\(k\\).", ["\\(x^2\\): \\(\\binom{8}{2}k^2 = 28k^2\\). \\(x^3\\): \\(\\binom{8}{3}k^3 = 56k^3\\).", "\\(56k^3 = 4 \\times 28k^2 = 112k^2\\).", "\\(k \ eq 0\\), so divide by \\(56k^2\\): \\(k = 2\\)."], "\\(k = 2\\)"),
N("The coefficient of \\(x\\) in \\((2 + px)^4\\) is 96. Find \\(p\\).", 3, "\\(3\\)", "\\(\\binom{4}{1}(2)^3p = 32p = 96\\), so \\(p = 3\\)."),
] },
{ h: "Multiplying expansions, and estimating", b: [
P("To find a term in a product such as \\((1 + 4x)(2 - x)^6\\), expand the second bracket as far as you need, then ask: **which pairs multiply to give this power?**"),
P("Expansions also give quick estimates. If \\(x\\) is small, \\(x^3\\) and beyond are tiny, so the first few terms are nearly the whole value."),
X("A*", "(a) Find the first three terms, in ascending powers of \\(x\\), of \\((2 - x)^6\\). (b) Hence find the coefficient of \\(x^2\\) in \\((1 + 4x)(2 - x)^6\\). (c) Use your answer to (a) to estimate \\(1.99^6\\).", ["(a) \\(2^6 = 64\\); \\(\\binom{6}{1}(2)^5(-x) = -192x\\); \\(\\binom{6}{2}(2)^4(-x)^2 = 240x^2\\). So \\(64 - 192x + 240x^2\\).", "(b) \\(x^2\\) comes from \\(1 \\times 240x^2\\) and \\(4x \\times (-192x)\\): \\(240 - 768 = -528\\).", "(c) \\(2 - x = 1.99\\) means \\(x = 0.01\\).", "\\(64 - 1.92 + 0.024 = 62.104\\).", "The true value is \\(62.1038\\ldots\\), so the estimate is very good. The next term, \\(-160x^3\\), is only \\(-0.00016\\)."], "(a) \\(64 - 192x + 240x^2\\) (b) \\(-528\\) (c) 62.104"),
W("For \\(1.99^6\\), use \\(x = 1.99\\).", "Match the bracket: \\(2 - x = 1.99\\), so \\(x = 0.01\\).", "The expansion is in powers of \\(x\\), and only a **small** \\(x\\) makes the later terms negligible."),
N("Find the coefficient of \\(x^2\\) in \\((1 - x)(1 + 3x)^5\\).", 75, "\\(75\\)", "\\((1 + 3x)^5 = 1 + 15x + 90x^2 + \\ldots\\) Then \\(1 \\times 90 + (-1) \\times 15 = 75\\)."),
] } ],
sum: ["\\(\\binom{n}{r}\\) counts the ways of choosing which \\(r\\) brackets give the second part.", "General term: \\(\\binom{n}{r}a^{n-r}b^r\\), starting from \\(r = 0\\).", "Put the whole second part in a bracket: \\((-3x)^2 = 9x^2\\).", "In a product, find every pair that gives the power you want.", "Estimates: match the bracket to the number to find a small \\(x\\)."] },
});
})();
