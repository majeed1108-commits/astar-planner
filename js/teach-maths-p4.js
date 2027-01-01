/* TEACH: full teaching lessons for Mathematics P4 (WMA14): proof, partial fractions, parametric curves,
   binomial series, further calculus and vectors. See js/teach.js for the format. AI-written for this app, with every
   worked answer recomputed independently. Not copied from Pearson papers and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, tx, ln, zig, arrowHead } = window.TEACH_KIT;
const PI = Math.PI;
const FIG1 = `${ln(40, 30, 220, 30, "ax")}${ln(40, 30, 130, 180, "ax")}${ln(220, 30, 130, 180, "ax")}${ln(82, 100, 178, 100, "c1")}${ln(130, 30, 130, 180, "asy")}<polygon points="82,100 178,100 130,180" class="shade"/>${tx(175, 22, "10 cm", "")}${tx(154, 94, "r", "i a1")}${tx(138, 146, "h", "i a1")}${tx(106, 64, "20 cm", "", "end")}`;
window.TEACH = Object.assign(window.TEACH || {}, {
"ma-p4-alg.0": { mins: 20,
goal: "write a complete proof by contradiction, and prove that \\(\\sqrt{2}\\) is irrational and that there are infinitely many primes.",
know: ["Proof by exhaustion and deduction (P2).", "Even numbers are \\(2k\\) and odd numbers are \\(2k + 1\\), with \\(k\\) an integer."],
parts: [
{ h: "Prove it by supposing it's false", b: [
P("Did a friend take the bus? \"If they'd taken the bus they'd have a ticket. They have no ticket. So they didn't take the bus.\" You supposed something, followed it honestly, hit an impossibility, and concluded that the supposition was wrong. That's proof by contradiction."),
K("The structure", ["1. **Assume the opposite** of what you want to prove. Write it out in full.", "2. Reason step by step, using only correct logic.", "3. Reach something **impossible**, and say what it contradicts.", "4. Conclude: the assumption is false, so the original statement is true."]),
X("Foundation", "Prove by contradiction that there is no largest even integer.", ["Assume there **is** a largest even integer, \\(N\\).", "\\(N = 2k\\) for some integer \\(k\\). Consider \\(N + 2 = 2(k + 1)\\).", "This is also even, and it's larger than \\(N\\).", "That contradicts \\(N\\) being the largest. So there is no largest even integer."], "Proved"),
P("The hardest part is often stating the opposite correctly. The opposite of \"**all** are …\" is \"**at least one** is not …\", not \"none are …\"."),
C("What should you assume to prove \"for every integer \\(n\\), if \\(n^2\\) is odd then \\(n\\) is odd\" by contradiction?", ["\\(n^2\\) is even for every \\(n\\)", "There's an integer \\(n\\) with \\(n^2\\) odd and \\(n\\) even", "If \\(n\\) is odd then \\(n^2\\) is odd", "There's an integer \\(n\\) with \\(n^2\\) even and \\(n\\) odd"], 1, "To break \"if A then B\" you need one case where A is true but B is false."),
] },
{ h: "The two famous proofs", b: [
P("**\\(\\sqrt{2}\\) is irrational.** The key idea: a fraction in its lowest terms can't have an even top and an even bottom. We'll show that \\(\\sqrt{2}\\) would force both to be even."),
X("Exam", "Prove that \\(\\sqrt{2}\\) is irrational.", ["Assume \\(\\sqrt{2}\\) is rational: \\(\\sqrt{2} = \\frac{a}{b}\\), where \\(a\\) and \\(b\\) are integers with **no common factors**.", "Square: \\(a^2 = 2b^2\\), so \\(a^2\\) is even. Therefore \\(a\\) is even. Let \\(a = 2k\\).", "Then \\(4k^2 = 2b^2\\), so \\(b^2 = 2k^2\\). So \\(b^2\\) is even, and \\(b\\) is even.", "Both are even, so they share the factor 2. This contradicts \"no common factors\".", "So \\(\\sqrt{2}\\) is irrational."], "Proved"),
W("Leaving out \"with no common factors\", then saying \"both even, contradiction\".", "State it in the first line.", "Without it there's nothing to contradict: \\(\\frac{6}{4}\\) has an even top and bottom and is a perfectly good fraction."),
P("**There are infinitely many primes.** The key idea: if you had a complete list, you could build a number that none of them divides."),
X("Exam", "Prove that there are infinitely many prime numbers.", ["Assume there are finitely many, and list them **all**: \\(p_1, p_2, \\ldots, p_n\\).", "Let \\(N = p_1p_2\\cdots p_n + 1\\).", "Dividing \\(N\\) by any prime in the list leaves remainder 1, so none of them divides \\(N\\).", "But every integer greater than 1 has a prime factor. So \\(N\\) has a prime factor that isn't in the list (possibly \\(N\\) itself).", "This contradicts the list being complete. So there are infinitely many primes."], "Proved"),
W("\\(N = p_1p_2\\cdots p_n + 1\\) is always prime.", "It may not be. It just has a prime factor that's **missing from the list**.", "\\(2 \\times 3 \\times 5 \\times 7 \\times 11 \\times 13 + 1 = 30031 = 59 \\times 509\\)."),
] },
{ h: "Other contradictions", b: [
P("In other questions the impossibility might be an integer equal to a fraction, a square that's negative, or a number that's both odd and even. Work towards one of those."),
N("Assume \\(12a + 20b = 6\\) for integers \\(a\\) and \\(b\\). Divide by 4. The left side is an integer. What does the right side equal?", 1.5, "\\(1.5\\)", "An integer can't equal 1.5: contradiction. So there are no such integers."),
X("A*", "(a) Prove by contradiction that if \\(n^2\\) is a multiple of 3, then \\(n\\) is a multiple of 3. (b) Prove by contradiction that for positive real \\(x\\), \\(x + \\dfrac{9}{x} \\geq 6\\).", ["(a) Assume there's an integer \\(n\\) with \\(n^2\\) a multiple of 3 but \\(n\\) not. Then \\(n = 3k + 1\\) or \\(n = 3k + 2\\).", "\\((3k + 1)^2 = 3(3k^2 + 2k) + 1\\) and \\((3k + 2)^2 = 3(3k^2 + 4k + 1) + 1\\).", "Each is 1 more than a multiple of 3, which contradicts \\(n^2\\) being a multiple of 3. So \\(n\\) is a multiple of 3.", "(b) Assume there's a positive \\(x\\) with \\(x + \\dfrac{9}{x} < 6\\).", "\\(x\\) is positive, so multiply by it: \\(x^2 + 9 < 6x\\), so \\((x - 3)^2 < 0\\).", "A real square is never negative: contradiction. So \\(x + \\dfrac{9}{x} \\geq 6\\) for all positive \\(x\\)."], "Both proved"),
C("A student shows that a statement is true for \\(n = 1\\) to \\(n = 1000\\). What have they proved?", ["It's true for all \\(n\\)", "It's true for all even \\(n\\)", "Nothing at all about any \\(n\\)", "It's true for those 1000 values only"], 3, "Examples can suggest a result, but the next one might fail. A proof has to cover every case."),
] } ],
sum: ["Line 1: assume the opposite, in full.", "The opposite of \"if A then B\" is \"A true but B false\" for some case.", "\\(\\sqrt{2}\\): lowest terms, then both even.", "Primes: multiply them all and add 1. \\(N\\) has a prime factor not in the list; it needn't be prime.", "Last lines: say what is contradicted, then conclude."] },

"ma-p4-alg.1": { mins: 20,
goal: "split fractions with distinct, repeated and improper forms into partial fractions.",
know: ["Adding algebraic fractions.", "Identities: true for all values of \\(x\\).", "Dividing polynomials."],
parts: [
{ h: "Adding fractions, backwards", b: [
P("You can add \\(\\dfrac{2}{x - 1} + \\dfrac{3}{x + 2}\\) to get \\(\\dfrac{5x + 1}{(x - 1)(x + 2)}\\). Partial fractions go the other way. Why would you want to? Because the separate pieces are easy to integrate and to expand, and the single fraction isn't."),
P("Write the split with unknown tops, multiply through by the whole bottom, and choose clever values of \\(x\\) that make brackets vanish. That's allowed because it's an **identity**: true for every \\(x\\)."),
X("Foundation", "Express \\(\\dfrac{7x - 1}{(x + 1)(x - 3)}\\) in partial fractions.", ["\\(\\dfrac{A}{x + 1} + \\dfrac{B}{x - 3}\\), so \\(7x - 1 \\equiv A(x - 3) + B(x + 1)\\).", "\\(x = 3\\): \\(20 = 4B\\), so \\(B = 5\\).", "\\(x = -1\\): \\(-8 = -4A\\), so \\(A = 2\\).", "Check with \\(x = 0\\): left \\(\\frac{-1}{-3} = \\frac{1}{3}\\); right \\(2 - \\frac{5}{3} = \\frac{1}{3}\\). Correct."], "\\(\\dfrac{2}{x + 1} + \\dfrac{5}{x - 3}\\)"),
N("\\(\\dfrac{11 - x}{(2x - 1)(x + 3)} \\equiv \\dfrac{A}{2x - 1} + \\dfrac{B}{x + 3}\\). Find \\(A\\).", 3, "\\(3\\)", "\\(11 - x \\equiv A(x + 3) + B(2x - 1)\\). Put \\(x = \\frac{1}{2}\\): \\(10.5 = 3.5A\\)."),
] },
{ h: "Repeated factors", b: [
P("If a bracket is squared, you need a term for the bracket **and** a term for its square. Three unknowns need three pieces of information: two clever values, and a third from comparing coefficients."),
K("Forms to learn", ["\\(\\dfrac{\\ldots}{(x - a)(x - b)} \\equiv \\dfrac{A}{x - a} + \\dfrac{B}{x - b}\\)", "\\(\\dfrac{\\ldots}{(x - a)(x - b)^2} \\equiv \\dfrac{A}{x - a} + \\dfrac{B}{x - b} + \\dfrac{C}{(x - b)^2}\\)"]),
W("\\(\\dfrac{A}{x - 1} + \\dfrac{C}{(x + 2)^2}\\) for a bottom of \\((x - 1)(x + 2)^2\\).", "Include \\(\\dfrac{B}{x + 2}\\) as well.", "With only two unknowns you usually can't match \\(x^2\\), \\(x\\) and the constant."),
W("Multiplying \\(\\dfrac{B}{x + 2}\\) by \\((x - 1)(x + 2)^2\\) to get \\(B(x + 2)^2\\).", "\\(B(x - 1)(x + 2)\\)", "One \\((x + 2)\\) cancels; everything else stays."),
X("Exam", "Express \\(\\dfrac{4x^2 + 7x + 7}{(x - 1)(x + 2)^2}\\) in partial fractions.", ["\\(4x^2 + 7x + 7 \\equiv A(x + 2)^2 + B(x - 1)(x + 2) + C(x - 1)\\).", "\\(x = 1\\): \\(18 = 9A\\), so \\(A = 2\\).", "\\(x = -2\\): \\(16 - 14 + 7 = 9 = -3C\\), so \\(C = -3\\).", "\\(x^2\\) terms: \\(4 = A + B\\), so \\(B = 2\\).", "Check \\(x = 0\\): \\(4A - 2B - C = 8 - 4 + 3 = 7\\). Correct."], "\\(\\dfrac{2}{x - 1} + \\dfrac{2}{x + 2} - \\dfrac{3}{(x + 2)^2}\\)"),
] },
{ h: "Improper fractions first", b: [
P("If the top's degree is **equal to or more than** the bottom's, take out the polynomial part first, as you'd write \\(\\frac{17}{5} = 3 + \\frac{2}{5}\\). If the degrees are equal, that part is a constant."),
C("Which needs a polynomial part before the partial fractions?", ["\\(\\dfrac{5}{(x - 1)(x + 2)}\\)", "\\(\\dfrac{x}{(x - 1)(x + 2)}\\)", "\\(\\dfrac{x^2}{(x - 1)(x + 2)^2}\\)", "\\(\\dfrac{x^2 + 1}{(x - 1)(x + 2)}\\)"], 3, "Top and bottom both have degree 2. In the third, the bottom has degree 3."),
X("A*", "Express \\(\\dfrac{2x^3 - 3x^2 - 2x + 4}{x(x - 2)}\\) in the form \\(Ax + B + \\dfrac{C}{x} + \\dfrac{D}{x - 2}\\).", ["Multiply through: \\(2x^3 - 3x^2 - 2x + 4 \\equiv (Ax + B)x(x - 2) + C(x - 2) + Dx\\).", "\\(x = 0\\): \\(4 = -2C\\), so \\(C = -2\\).", "\\(x = 2\\): \\(16 - 12 - 4 + 4 = 4 = 2D\\), so \\(D = 2\\).", "\\(x^3\\): \\(A = 2\\). \\(x^2\\): \\(-3 = B - 2A\\), so \\(B = 1\\).", "Check with \\(x = 1\\): left \\(\\frac{1}{-1} = -1\\); right \\(2 + 1 - 2 - 2 = -1\\). Correct."], "\\(2x + 1 - \\dfrac{2}{x} + \\dfrac{2}{x - 2}\\)"),
] } ],
sum: ["Partial fractions undo the adding of fractions.", "Multiply through, then choose values that make a bracket 0.", "Repeated factor: include both \\((x - b)\\) and \\((x - b)^2\\).", "Compare \\(x^2\\) coefficients for the last constant.", "Top-heavy or equal degree: polynomial part first. Check with an easy value of \\(x\\)."] },

"ma-p4-alg.2": { mins: 20,
goal: "sketch and interpret parametric curves, turn them into Cartesian form with a domain, and find intersections.",
know: ["\\(\\sin^2 t + \\cos^2 t = 1\\) and the double angle formulae.", "Functions: domain and range."],
parts: [
{ h: "Where am I at time t?", b: [
P("Imagine an ant walking on graph paper. At time \\(t\\) its position is \\(x = t^2 - 4\\), \\(y = t\\). Each value of \\(t\\) gives one point, and the path of all of them is the curve. \\(t\\) is the **parameter**. It doesn't appear on the graph: it's the clock in the ant's pocket."),
G("The sideways parabola x = t squared minus 4, y = t with points marked at each value of t", "x = t² − 4, y = t. Each dot is labelled with its value of t.", { x: [-5, 6], y: [-3.6, 3.6], c: [[x => Math.sqrt(x + 4), "c1", -4, 6], [x => -Math.sqrt(x + 4), "c1", -4, 6]], p: [[0, 2, "t = 2", 8, 18], [-3, 1, "t = 1", 6, 16], [-4, 0, "t = 0", 6, -6], [-3, -1, "t = −1", 8, 0], [0, -2, "t = −2", 8, 0], [5, 3, "t = 3", -14, -8]] }),
P("The same curve could cross itself or go backwards: things \\(y = f(x)\\) can't do. That's why parametric form is useful for circles, orbits and projectiles."),
N("\\(x = 2t + 1\\), \\(y = t^2 - 3\\). Find the \\(y\\)-coordinate of the point where \\(x = 9\\).", 13, "\\(13\\)", "\\(2t + 1 = 9\\) gives \\(t = 4\\), so \\(y = 16 - 3 = 13\\)."),
] },
{ h: "Getting rid of the parameter", b: [
P("A Cartesian equation has only \\(x\\) and \\(y\\). There are two main ways to get there."),
K("Eliminating t", ["**Algebra**: make \\(t\\) the subject of the easier equation and substitute.", "**Trig**: make \\(\\sin t\\) and \\(\\cos t\\) the subjects and use an identity. Don't use arcsin."]),
X("Foundation", "Find Cartesian equations for (a) \\(x = t - 3\\), \\(y = t^2 + 2t\\) (b) \\(x = 4\\cos t\\), \\(y = 3\\sin t\\).", ["(a) \\(t = x + 3\\), so \\(y = (x + 3)^2 + 2(x + 3) = x^2 + 8x + 15\\).", "(b) \\(\\cos t = \\frac{x}{4}\\), \\(\\sin t = \\frac{y}{3}\\), and \\(\\cos^2 t + \\sin^2 t = 1\\): \\(\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1\\)."], "(a) \\(y = x^2 + 8x + 15\\) (b) \\(\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1\\)"),
P("**Domain.** The Cartesian equation may describe more curve than the parametric one. The \\(x\\)-values you're allowed are the ones that \\(x = f(t)\\) can actually give."),
X("Exam", "\\(x = 2\\cos t\\), \\(y = \\cos 2t\\), \\(0 \\leq t \\leq \\pi\\). Find \\(y = f(x)\\) and state its domain and range.", ["\\(\\cos 2t = 2\\cos^2 t - 1\\) and \\(\\cos t = \\frac{x}{2}\\).", "\\(y = 2 \\times \\dfrac{x^2}{4} - 1 = \\dfrac{x^2}{2} - 1\\).", "\\(\\cos t\\) goes from 1 to \\(-1\\), so the domain is \\(-2 \\leq x \\leq 2\\).", "Range: \\(-1 \\leq y \\leq 1\\). So it's only a piece of the parabola."], "\\(y = \\dfrac{x^2}{2} - 1\\), \\(-2 \\leq x \\leq 2\\), \\(-1 \\leq y \\leq 1\\)"),
W("The domain is \\(0 \\leq x \\leq \\pi\\).", "That's the interval for \\(t\\). Work out which values of \\(x\\) it produces.", "\\(x = 2\\cos t\\) can't be more than 2."),
C("\\(x = \\sqrt{t}\\), \\(y = t + 1\\), \\(t \\geq 0\\). Which is the Cartesian equation with its domain?", ["\\(y = x^2 + 1\\), \\(x \\geq 0\\)", "\\(y = x^2 + 1\\), all \\(x\\)", "\\(y = \\sqrt{x} + 1\\), \\(x \\geq 0\\)", "\\(y = x + 1\\), \\(x \\geq 1\\)"], 0, "\\(t = x^2\\), and a square root is never negative."),
] },
{ h: "Meeting lines and axes", b: [
P("To see where the curve meets a line, substitute **both** parametric expressions into the line's equation. You get an equation in \\(t\\). Solve it, then go back for \\(x\\) and \\(y\\)."),
X("Exam", "The curve \\(x = t^2 - 4\\), \\(y = t\\) meets the line \\(x + 2y = 4\\) at \\(A\\) and \\(B\\). Find their coordinates.", ["\\((t^2 - 4) + 2t = 4\\), so \\(t^2 + 2t - 8 = 0\\).", "\\((t + 4)(t - 2) = 0\\), so \\(t = -4\\) or \\(t = 2\\).", "\\(t = -4\\): \\((12, -4)\\). \\(t = 2\\): \\((0, 2)\\)."], "\\((12, -4)\\) and \\((0, 2)\\)"),
W("The answer is \\(t = -4\\) and \\(t = 2\\).", "Turn them into coordinates.", "\\(t\\) isn't a position; it only tells you which point."),
X("A*", "A curve has equations \\(x = 3 + 2\\sin t\\), \\(y = 4\\cos^2 t\\), \\(-\\frac{\\pi}{2} \\leq t \\leq \\frac{\\pi}{2}\\). (a) Show that \\(y = 4 - (x - 3)^2\\) and state the domain. (b) Find the values of \\(k\\) for which the line \\(y = 2x + k\\) meets the curve at two distinct points.", ["(a) \\(\\sin t = \\dfrac{x - 3}{2}\\), and \\(y = 4(1 - \\sin^2 t) = 4 - (x - 3)^2\\). Domain: \\(1 \\leq x \\leq 5\\).", "(b) \\(2x + k = 4 - (x - 3)^2\\) gives \\(x^2 - 4x + 5 + k = 0\\).", "Two distinct roots: \\(16 - 4(5 + k) > 0\\), so \\(k < -1\\).", "But both roots must lie in \\(1 \\leq x \\leq 5\\). The roots are \\(2 \\pm \\sqrt{-1 - k}\\), so the smaller one needs \\(\\sqrt{-1 - k} \\leq 1\\), which gives \\(k \\geq -2\\). (The larger is then at most 3, which is fine.)", "\\(-2 \\leq k < -1\\)."], "(a) \\(1 \\leq x \\leq 5\\) (b) \\(-2 \\leq k < -1\\)"),
] } ],
sum: ["The parameter tells you which point; the curve is the set of points.", "Eliminate \\(t\\) with algebra, or with a trig identity.", "The domain comes from the values \\(x = f(t)\\) can take, not from the interval for \\(t\\).", "Intersections: substitute both expressions, solve for \\(t\\), then find coordinates.", "A restricted curve may miss a solution: check it lies in the domain."] },

"ma-p4-alg.3": { mins: 25,
goal: "expand \\((a + bx)^n\\) for any rational \\(n\\), state when it's valid, and use it to approximate.",
know: ["The binomial expansion for whole numbers.", "Indices: \\(\\frac{1}{\\sqrt{x}} = x^{-\\frac{1}{2}}\\).", "Partial fractions."],
parts: [
{ h: "A series that never stops", b: [
P("For \\((1 + x)^4\\) the coefficients \\(4\\), \\(\\frac{4 \\times 3}{2}\\), \\(\\frac{4 \\times 3 \\times 2}{6}\\), … eventually hit a zero and the expansion stops. With \\(n = \\frac{1}{2}\\) or \\(n = -3\\), the numbers \\(n, n - 1, n - 2, \\ldots\\) never reach 0. So the series goes on for ever."),
K("Binomial series", ["\\((1 + x)^n = 1 + nx + \\dfrac{n(n - 1)}{2!}x^2 + \\dfrac{n(n - 1)(n - 2)}{3!}x^3 + \\ldots\\)", "Only valid for \\(|x| < 1\\), if \\(n\\) isn't a positive whole number (or 0)."]),
P("Why the condition? Look at \\((1 - x)^{-1} = 1 + x + x^2 + x^3 + \\ldots\\), which is just the geometric series. At \\(x = 0.1\\) it gives \\(1.111\\ldots = \\frac{1}{0.9}\\). At \\(x = 2\\) it gives \\(1 + 2 + 4 + 8 + \\ldots\\), which explodes, although \\(\\frac{1}{1 - 2} = -1\\). The terms must shrink."),
X("Foundation", "Expand \\((1 + 2x)^{-3}\\) up to the \\(x^3\\) term and state when it's valid.", ["Here \\(n = -3\\), and \"\\(x\\)\" is \\((2x)\\). Keep it in brackets.", "\\(1 + (-3)(2x) + \\dfrac{(-3)(-4)}{2}(2x)^2 + \\dfrac{(-3)(-4)(-5)}{6}(2x)^3\\)", "\\(= 1 - 6x + 6 \\times 4x^2 - 10 \\times 8x^3\\)", "\\(= 1 - 6x + 24x^2 - 80x^3\\).", "\\(|2x| < 1\\), so \\(|x| < \\frac{1}{2}\\)."], "\\(1 - 6x + 24x^2 - 80x^3\\), \\(|x| < \\frac{1}{2}\\)"),
W("\\(\\dfrac{(-3)(-4)}{2} \\times 2x^2 = 12x^2\\)", "\\(6 \\times (2x)^2 = 6 \\times 4x^2 = 24x^2\\)", "The square acts on the 2 as well."),
N("Find the coefficient of \\(x^2\\) in the expansion of \\((1 - 4x)^{\\frac{1}{2}}\\).", -2, "\\(-2\\)", "\\(\\dfrac{\\frac{1}{2} \\times \\left(-\\frac{1}{2}\\right)}{2}(-4x)^2 = -\\frac{1}{8} \\times 16x^2 = -2x^2\\)."),
] },
{ h: "When the first number isn't 1", b: [
P("The formula needs a 1 at the front. So take out a factor, and remember that the factor is raised to the power too."),
X("Exam", "Expand \\(\\dfrac{1}{\\sqrt{9 + 4x}}\\) up to the \\(x^2\\) term and state when it's valid.", ["\\((9 + 4x)^{-\\frac{1}{2}} = 9^{-\\frac{1}{2}}\\left(1 + \\frac{4x}{9}\\right)^{-\\frac{1}{2}} = \\frac{1}{3}\\left(1 + \\frac{4x}{9}\\right)^{-\\frac{1}{2}}\\).", "\\(\\frac{1}{3}\\left[1 - \\frac{1}{2}\\left(\\frac{4x}{9}\\right) + \\dfrac{\\left(-\\frac{1}{2}\\right)\\left(-\\frac{3}{2}\\right)}{2}\\left(\\frac{4x}{9}\\right)^2\\right]\\)", "\\(= \\frac{1}{3}\\left[1 - \\frac{2x}{9} + \\frac{3}{8} \\times \\frac{16x^2}{81}\\right] = \\frac{1}{3}\\left[1 - \\frac{2x}{9} + \\frac{2x^2}{27}\\right]\\)", "\\(= \\dfrac{1}{3} - \\dfrac{2x}{27} + \\dfrac{2x^2}{81}\\).", "\\(\\left|\\frac{4x}{9}\\right| < 1\\), so \\(|x| < \\frac{9}{4}\\)."], "\\(\\dfrac{1}{3} - \\dfrac{2x}{27} + \\dfrac{2x^2}{81}\\), \\(|x| < \\frac{9}{4}\\)"),
W("\\((9 + 4x)^{-\\frac{1}{2}} = 9\\left(1 + \\frac{4x}{9}\\right)^{-\\frac{1}{2}}\\)", "\\(\\frac{1}{3}(\\ldots)\\)", "The 9 was inside the bracket, so it has the power \\(-\\frac{1}{2}\\) as well. Check with \\(x = 0\\): \\(\\frac{1}{\\sqrt{9}} = \\frac{1}{3}\\)."),
C("For which values of \\(x\\) is the expansion of \\((4 - 3x)^{-2}\\) valid?", ["\\(|x| < 1\\)", "\\(|x| < \\frac{3}{4}\\)", "\\(|x| < \\frac{4}{3}\\)", "\\(|x| < 4\\)"], 2, "\\(\\left|\\frac{3x}{4}\\right| < 1\\) gives \\(|x| < \\frac{4}{3}\\)."),
] },
{ h: "Using the series", b: [
P("**Approximating.** Choose \\(x\\) so that the bracket becomes the number you want. The smaller \\(x\\) is, the better the approximation, because the terms you've ignored shrink quickly."),
X("Exam", "\\(\\sqrt{1 - 4x} \\approx 1 - 2x - 2x^2 - 4x^3\\). Use \\(x = \\frac{1}{100}\\) to find an approximation to \\(\\sqrt{6}\\), to 5 decimal places.", ["\\(\\sqrt{1 - 0.04} = \\sqrt{0.96} = \\sqrt{\\dfrac{96}{100}} = \\dfrac{4\\sqrt{6}}{10}\\).", "Series: \\(1 - 0.02 - 0.0002 - 0.000004 = 0.979796\\).", "\\(\\sqrt{6} \\approx \\dfrac{10 \\times 0.979796}{4} = 2.44949\\)."], "2.44949"),
P("**Combining.** For a product such as \\((3 + x)(1 - 2x)^{-1}\\), expand the series and then multiply, collecting each power. For a complicated fraction, use partial fractions first."),
X("A*", "\\(f(x) = \\dfrac{7x - 1}{(x + 1)(x - 3)} = \\dfrac{2}{1 + x} + \\dfrac{5}{x - 3}\\). Expand \\(f(x)\\) in ascending powers of \\(x\\) up to \\(x^2\\), and state the values of \\(x\\) for which it's valid.", ["\\(2(1 + x)^{-1} = 2 - 2x + 2x^2\\), valid for \\(|x| < 1\\).", "\\(\\dfrac{5}{x - 3} = \\dfrac{-5}{3 - x} = -\\dfrac{5}{3}\\left(1 - \\dfrac{x}{3}\\right)^{-1}\\)", "\\(= -\\dfrac{5}{3}\\left(1 + \\dfrac{x}{3} + \\dfrac{x^2}{9}\\right) = -\\dfrac{5}{3} - \\dfrac{5x}{9} - \\dfrac{5x^2}{27}\\), valid for \\(|x| < 3\\).", "Add: \\(\\dfrac{1}{3} - \\dfrac{23}{9}x + \\dfrac{49}{27}x^2\\).", "**Both** must be valid, so take the stricter condition: \\(|x| < 1\\)."], "\\(\\dfrac{1}{3} - \\dfrac{23}{9}x + \\dfrac{49}{27}x^2\\), \\(|x| < 1\\)"),
] } ],
sum: ["\\(n\\) negative or fractional: the series never ends and needs \\(|x| < 1\\).", "Bracket the whole \"\\(x\\)\" term, sign included.", "\\((a + bx)^n = a^n\\left(1 + \\frac{b}{a}x\\right)^n\\): the factor has the power too. Valid for \\(|x| < \\left|\\frac{a}{b}\\right|\\).", "To approximate, match the bracket to the number, using a small \\(x\\).", "Sum of series: use the stricter condition."] },

"ma-p4-diff.0": { mins: 20,
goal: "differentiate equations where \\(y\\) isn't the subject, and find tangents, normals and stationary points.",
know: ["The chain and product rules.", "Tangents and normals."],
parts: [
{ h: "Why y picks up dy/dx", b: [
P("The circle \\(x^2 + y^2 = 25\\) has gradients everywhere, but it isn't of the form \\(y = \\ldots\\). We can still differentiate it, term by term."),
P("The only new idea: \\(y\\) **depends on \\(x\\)**. So \\(y^2\\) is a function inside a function, like \\((\\sin x)^2\\). The chain rule gives \\(2y \\times \\dfrac{dy}{dx}\\). There's no mystery: it's \"derivative of the outside times derivative of the inside\", and the inside is \\(y\\)."),
K("Implicit differentiation", ["\\(\\dfrac{d}{dx}[f(y)] = f'(y)\\dfrac{dy}{dx}\\)", "\\(\\dfrac{d}{dx}(xy) = x\\dfrac{dy}{dx} + y\\) (product rule)", "Constants become 0, on both sides."]),
X("Foundation", "Find the gradient of \\(x^2 + y^2 = 25\\) at \\((3, 4)\\).", ["\\(2x + 2y\\dfrac{dy}{dx} = 0\\).", "\\(\\dfrac{dy}{dx} = -\\dfrac{x}{y} = -\\dfrac{3}{4}\\).", "Sense check: the radius to \\((3, 4)\\) has gradient \\(\\frac{4}{3}\\), and the tangent is perpendicular to it. Correct."], "\\(-\\frac{3}{4}\\)"),
C("What is \\(\\dfrac{d}{dx}(y^3)\\)?", ["\\(3y^2\\)", "\\(3y^2\\dfrac{dy}{dx}\\)", "\\(3x^2\\)", "\\(y^3\\dfrac{dy}{dx}\\)"], 1, "Differentiate as usual, then multiply by \\(\\frac{dy}{dx}\\) because \\(y\\) depends on \\(x\\)."),
] },
{ h: "Terms with both x and y", b: [
W("\\(\\dfrac{d}{dx}(5xy) = 5\\dfrac{dy}{dx}\\)", "\\(5y + 5x\\dfrac{dy}{dx}\\)", "\\(5x\\) and \\(y\\) both change as \\(x\\) changes. It's a product, so there are two terms."),
X("Exam", "A curve has equation \\(x^3 + y^3 - 6xy + 5 = 0\\). Show that \\(\\dfrac{dy}{dx} = \\dfrac{2y - x^2}{y^2 - 2x}\\).", ["Differentiate each term: \\(3x^2 + 3y^2\\dfrac{dy}{dx} - \\left(6y + 6x\\dfrac{dy}{dx}\\right) = 0\\).", "The bracket protects the minus sign.", "Collect: \\(\\dfrac{dy}{dx}(3y^2 - 6x) = 6y - 3x^2\\).", "Divide, and cancel 3: \\(\\dfrac{dy}{dx} = \\dfrac{2y - x^2}{y^2 - 2x}\\)."], "As required"),
N("For \\(x^2 + 3xy + y^2 = 11\\), find \\(\\dfrac{dy}{dx}\\) at the point \\((1, 2)\\), as a fraction.", -1.142857143, "\\(-\\frac{8}{7}\\)", "\\(2x + 3y + 3x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0\\). At \\((1, 2)\\): \\(8 + 7\\frac{dy}{dx} = 0\\).", 0.003),
P("If you only want the gradient at a point, substitute the numbers as soon as you've differentiated, as in that check. Rearranging first isn't necessary."),
] },
{ h: "Stationary points and other functions", b: [
P("For stationary points, a fraction is 0 when its **top** is 0. That gives a link between \\(x\\) and \\(y\\), not an answer. Put the link back into the **original curve** to find actual points."),
X("Exam", "Find the stationary points of \\(x^2 - 2xy + 3y^2 = 24\\).", ["\\(2x - 2y - 2x\\dfrac{dy}{dx} + 6y\\dfrac{dy}{dx} = 0\\).", "Put \\(\\dfrac{dy}{dx} = 0\\): \\(2x - 2y = 0\\), so \\(y = x\\).", "In the curve: \\(x^2 - 2x^2 + 3x^2 = 24\\), so \\(x^2 = 12\\) and \\(x = \\pm 2\\sqrt{3}\\).", "\\((2\\sqrt{3}, 2\\sqrt{3})\\) and \\((-2\\sqrt{3}, -2\\sqrt{3})\\)."], "\\((2\\sqrt{3}, 2\\sqrt{3})\\), \\((-2\\sqrt{3}, -2\\sqrt{3})\\)"),
P("The same idea proves the rule for \\(a^x\\). Write \\(\\ln y = x\\ln a\\); then \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = \\ln a\\), so \\(\\dfrac{dy}{dx} = y\\ln a = a^x\\ln a\\)."),
X("A*", "The curve \\(e^{2y} + xy = x^2\\) passes through \\(A(1, 0)\\). Find the equation of the normal at \\(A\\), and find the area of the triangle it makes with the axes.", ["Check: \\(e^0 + 0 = 1 = 1^2\\). Yes, \\(A\\) is on the curve.", "\\(2e^{2y}\\dfrac{dy}{dx} + x\\dfrac{dy}{dx} + y = 2x\\).", "At \\((1, 0)\\): \\(2\\dfrac{dy}{dx} + \\dfrac{dy}{dx} + 0 = 2\\), so \\(\\dfrac{dy}{dx} = \\dfrac{2}{3}\\).", "Normal gradient \\(-\\dfrac{3}{2}\\): \\(y = -\\frac{3}{2}(x - 1)\\), or \\(3x + 2y - 3 = 0\\).", "It crosses the axes at \\((1, 0)\\) and \\(\\left(0, \\frac{3}{2}\\right)\\). Area \\(= \\frac{1}{2} \\times 1 \\times \\frac{3}{2} = \\frac{3}{4}\\)."], "\\(3x + 2y - 3 = 0\\); area \\(\\frac{3}{4}\\)"),
C("For the curve with \\(\\dfrac{dy}{dx} = \\dfrac{2y - x^2}{y^2 - 2x}\\), where is the tangent vertical?", ["Where \\(2y = x^2\\)", "Where \\(x = 0\\)", "Where \\(y = 0\\)", "Where \\(y^2 = 2x\\)"], 3, "A vertical tangent has an infinite gradient: the bottom is 0 (and the top isn't)."),
] } ],
sum: ["Every \\(y\\) term gets \\(\\frac{dy}{dx}\\), because \\(y\\) depends on \\(x\\).", "\\(xy\\) terms need the product rule, in a bracket if there's a minus.", "Gradient at a point: substitute straight after differentiating.", "Stationary: top = 0, then back into the curve. Vertical tangent: bottom = 0.", "Constants differentiate to 0."] },

"ma-p4-diff.1": { mins: 20,
goal: "find gradients, tangents, normals and stationary points for parametric curves.",
know: ["The chain rule.", "Parametric equations."],
parts: [
{ h: "Speed up divided by speed across", b: [
P("The ant again: if at some moment it's moving up at 6 cm/s and across at 2 cm/s, it's climbing with gradient \\(\\frac{6}{2} = 3\\). The gradient is how fast \\(y\\) changes divided by how fast \\(x\\) changes."),
K("Parametric gradient", ["\\(\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}\\)", "\\(y\\) on top, just as it is in \\(\\frac{dy}{dx}\\)."]),
X("Foundation", "\\(x = t^2 + 1\\), \\(y = t^3 - 12t\\). Find \\(\\dfrac{dy}{dx}\\) in terms of \\(t\\), and the gradient where \\(t = 3\\).", ["\\(\\dfrac{dx}{dt} = 2t\\) and \\(\\dfrac{dy}{dt} = 3t^2 - 12\\).", "\\(\\dfrac{dy}{dx} = \\dfrac{3t^2 - 12}{2t}\\). At \\(t = 3\\): \\(\\dfrac{15}{6} = 2.5\\)."], "\\(\\dfrac{3t^2 - 12}{2t}\\); 2.5"),
W("\\(\\dfrac{dy}{dx} = \\dfrac{2t}{3t^2 - 12}\\)", "The \\(y\\) part goes on **top**.", "Write \\(\\frac{dy}{dt}\\) and \\(\\frac{dx}{dt}\\) with labels before dividing, and this won't happen."),
N("\\(x = 4\\sin t\\), \\(y = 3\\cos t\\). Find the gradient where \\(t = \\dfrac{\\pi}{4}\\).", -0.75, "\\(-\\frac{3}{4}\\)", "\\(\\frac{-3\\sin t}{4\\cos t} = -\\frac{3}{4}\\tan t\\), and \\(\\tan\\frac{\\pi}{4} = 1\\)."),
] },
{ h: "Tangents and normals", b: [
P("You need a gradient and a point. Both come from \\(t\\). If the question gives you the coordinates, find \\(t\\) first and make sure it fits **both** equations."),
X("Exam", "\\(x = t^2 + 1\\), \\(y = t^3 - 12t\\). Find the equation of the tangent at the point \\((5, -16)\\).", ["\\(t^2 + 1 = 5\\) gives \\(t = \\pm 2\\).", "\\(t = 2\\): \\(y = 8 - 24 = -16\\). Correct. (\\(t = -2\\) gives \\(+16\\).)", "\\(\\dfrac{dy}{dx} = \\dfrac{12 - 12}{4} = 0\\).", "So the tangent is horizontal: \\(y = -16\\)."], "\\(y = -16\\)"),
C("For \\(x = t^2 + 1\\), \\(y = t^3 - 12t\\), where is the tangent **vertical**?", ["Where \\(t = 0\\)", "Where \\(t = 2\\)", "Where \\(t = -2\\)", "Nowhere"], 0, "\\(\\frac{dx}{dt} = 2t = 0\\) at \\(t = 0\\), and \\(\\frac{dy}{dt} = -12 \ eq 0\\). At that moment it's moving straight down."),
W("Writing the tangent as \\(y - y_1 = \\dfrac{3t^2 - 12}{2t}(x - x_1)\\) and leaving it.", "Put the value of \\(t\\) into the gradient first.", "A straight line has a **number** for its gradient. (The exception is when you're asked for the tangent at a general point \\(t = p\\).)"),
] },
{ h: "Harder curves", b: [
X("Exam", "\\(x = 2\\cos\\theta\\), \\(y = \\sin 2\\theta\\), \\(0 \\leq \\theta \\leq \\frac{\\pi}{2}\\). Find the exact coordinates of the stationary point.", ["\\(\\dfrac{dy}{d\\theta} = 2\\cos 2\\theta\\) and \\(\\dfrac{dx}{d\\theta} = -2\\sin\\theta\\).", "Stationary: \\(\\cos 2\\theta = 0\\), so \\(2\\theta = \\frac{\\pi}{2}\\) and \\(\\theta = \\frac{\\pi}{4}\\).", "There \\(\\frac{dx}{d\\theta} = -\\sqrt{2} \ eq 0\\), so it really is stationary.", "\\(x = 2\\cos\\frac{\\pi}{4} = \\sqrt{2}\\), \\(y = \\sin\\frac{\\pi}{2} = 1\\): \\((\\sqrt{2}, 1)\\)."], "\\((\\sqrt{2}, 1)\\)"),
P("To see whether a tangent or normal meets the curve **again**, substitute the parametric equations into the line. You already know one root: the value of \\(t\\) at the point you started from. Use it to factorise."),
X("A*", "A curve has equations \\(x = 3t^2\\), \\(y = 6t\\). The normal at the point where \\(t = 2\\) meets the curve again at \\(Q\\). Find the coordinates of \\(Q\\).", ["\\(\\dfrac{dy}{dx} = \\dfrac{6}{6t} = \\dfrac{1}{t} = \\dfrac{1}{2}\\), so the normal has gradient \\(-2\\).", "The point is \\((12, 12)\\): \\(y - 12 = -2(x - 12)\\), so \\(y = 36 - 2x\\).", "Substitute the curve: \\(6t = 36 - 6t^2\\), so \\(t^2 + t - 6 = 0\\).", "\\(t = 2\\) must be a root: \\((t - 2)(t + 3) = 0\\). So at \\(Q\\), \\(t = -3\\).", "\\(Q\\) is \\((27, -18)\\)."], "\\((27, -18)\\)"),
N("\\(x = e^{2t}\\), \\(y = 4t\\). Find \\(\\dfrac{dy}{dx}\\) where \\(t = 0\\).", 2, "\\(2\\)", "\\(\\frac{4}{2e^{2t}} = 2e^{-2t}\\), which is 2 at \\(t = 0\\)."),
] } ],
sum: ["\\(\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}\\), with \\(y\\) on top.", "Find \\(t\\) first, and check it in both equations.", "Stationary: \\(\\frac{dy}{dt} = 0\\) and \\(\\frac{dx}{dt} \ eq 0\\). Vertical: the other way round.", "Put numbers into the gradient before writing the line.", "Line meets curve again: substitute, and use the root you know to factorise."] },

"ma-p4-diff.2": { mins: 20,
goal: "link rates with the chain rule, and turn a description in words into a differential equation.",
know: ["The chain rule.", "Volumes of a sphere, a cylinder and a cone.", "Proportionality: \\(y = kx\\)."],
parts: [
{ h: "Two things changing together", b: [
P("Pump air into a balloon at a steady rate. At first the radius grows quickly, later slowly, because the same amount of air is spread over a bigger surface. The rates are linked by the chain rule, and the link changes as the balloon grows."),
K("Method", ["1. Write the rate you're **given** and the rate you **want**, in symbols.", "2. Write the chain rule so that the extra letters cancel: \\(\\dfrac{dr}{dt} = \\dfrac{dr}{dV} \\times \\dfrac{dV}{dt}\\).", "3. Get the missing link from a **formula** and differentiate it. Turn it over if you need to.", "4. Put the numbers in **last**."]),
X("Foundation", "Air is pumped into a spherical balloon at 90 cm³ s⁻¹. How fast is the radius increasing when it is 6 cm?", ["Given \\(\\dfrac{dV}{dt} = 90\\). Want \\(\\dfrac{dr}{dt}\\).", "\\(V = \\frac{4}{3}\\pi r^3\\), so \\(\\dfrac{dV}{dr} = 4\\pi r^2\\) and \\(\\dfrac{dr}{dV} = \\dfrac{1}{4\\pi r^2}\\).", "\\(\\dfrac{dr}{dt} = \\dfrac{90}{4\\pi \\times 36} = \\dfrac{5}{8\\pi} = 0.199\\) cm s⁻¹."], "\\(\\dfrac{5}{8\\pi} \\approx 0.199\\) cm s⁻¹"),
W("\\(r = 6\\), so \\(V = 288\\pi\\), and \\(\\dfrac{dV}{dr} = 0\\).", "Differentiate first, with \\(r\\) still a letter. Then put in 6.", "Once you put the number in, \\(V\\) looks like a constant, and constants don't change."),
N("The side of a square grows at 0.5 cm s⁻¹. How fast is its area growing when the side is 8 cm (in cm² s⁻¹)?", 8, "8 cm² s⁻¹", "\\(A = x^2\\), \\(\\frac{dA}{dt} = 2x\\frac{dx}{dt} = 16 \\times 0.5 = 8\\)."),
] },
{ h: "Shapes where you must link two lengths", b: [
P("A cone has both a radius and a height, and both change as it fills. Use **similar triangles** to write one in terms of the other, so that the volume depends on one letter."),
V(260, 200, "Cone filled with water to depth h with surface radius r", FIG1, "An upside-down cone, radius 10 cm and height 20 cm, filled to depth h. The water forms a smaller cone with the same shape."),
X("Exam", "Water is poured into this cone (radius 10 cm, height 20 cm, point down) at 30 cm³ s⁻¹. Find the rate at which the depth is rising when \\(h = 6\\) cm.", ["Similar triangles: \\(\\dfrac{r}{h} = \\dfrac{10}{20}\\), so \\(r = \\dfrac{h}{2}\\).", "\\(V = \\frac{1}{3}\\pi r^2h = \\frac{1}{3}\\pi \\times \\dfrac{h^2}{4} \\times h = \\dfrac{\\pi h^3}{12}\\).", "\\(\\dfrac{dV}{dh} = \\dfrac{\\pi h^2}{4}\\), which is \\(9\\pi\\) at \\(h = 6\\).", "\\(\\dfrac{dh}{dt} = \\dfrac{30}{9\\pi} = \\dfrac{10}{3\\pi} = 1.06\\) cm s⁻¹."], "\\(\\dfrac{10}{3\\pi} \\approx 1.06\\) cm s⁻¹"),
C("As this cone fills at a constant rate, what happens to the rate at which the depth rises?", ["It stays constant", "It increases", "It increases, then decreases", "It decreases"], 3, "The surface gets wider, so each extra cm³ raises the level less. \\(\\frac{dh}{dt} = \\frac{120}{\\pi h^2}\\)."),
] },
{ h: "From words to an equation", b: [
P("\"Rate of change of …\" becomes \\(\\dfrac{d\\ldots}{dt}\\). \"Is proportional to\" becomes \\(= k \\times\\). If something decreases, write \\(-k\\) with \\(k > 0\\), so that the sign is visible."),
T(["Words", "Equation"], ["\\(P\\) grows at a rate proportional to \\(P\\)", "\\(\\dfrac{dP}{dt} = kP\\)"], ["A liquid cools at a rate proportional to the difference between its temperature \\(\\theta\\) and the room's 20 °C", "\\(\\dfrac{d\\theta}{dt} = -k(\\theta - 20)\\)"], ["Water flows in at 50 cm³/s and leaks out at \\(4h\\) cm³/s", "\\(\\dfrac{dV}{dt} = 50 - 4h\\)"]),
C("The area \\(A\\) of an oil patch increases at a rate inversely proportional to \\(A\\). Which equation is right?", ["\\(\\dfrac{dA}{dt} = kA\\)", "\\(\\dfrac{dA}{dt} = \\dfrac{k}{A}\\)", "\\(\\dfrac{dA}{dt} = -\\dfrac{k}{A}\\)", "\\(A = \\dfrac{k}{t}\\)"], 1, "Inversely proportional means \\(\\frac{k}{A}\\), and it's increasing, so positive."),
X("A*", "A tank has a constant horizontal cross-section of 200 cm². Water flows in at 500 cm³ min⁻¹ and leaks out at a rate proportional to the depth \\(h\\) cm. When \\(h = 10\\), the water leaks out at 100 cm³ min⁻¹. (a) Show that \\(\\dfrac{dh}{dt} = \\dfrac{50 - h}{20}\\). (b) Find the depth that the water approaches.", ["(a) Leak rate \\(= ch\\), and \\(100 = 10c\\), so \\(c = 10\\).", "\\(\\dfrac{dV}{dt} = 500 - 10h\\).", "\\(V = 200h\\), so \\(\\dfrac{dV}{dh} = 200\\).", "\\(\\dfrac{dh}{dt} = \\dfrac{dV}{dt} \\div \\dfrac{dV}{dh} = \\dfrac{500 - 10h}{200} = \\dfrac{50 - h}{20}\\).", "(b) The depth stops rising when \\(\\dfrac{dh}{dt} = 0\\), at \\(h = 50\\). So it approaches 50 cm (flow in = leak out)."], "(b) 50 cm"),
] } ],
sum: ["Write the given and wanted rates, then a chain rule in which the letters cancel.", "Differentiate the formula first; numbers last.", "Cones: use similar triangles to get one variable.", "\"Proportional to\" means \\(= k \\times\\); decreasing means a minus sign.", "In minus out: \\(\\frac{dV}{dt}\\) = flow in − flow out."] },
});
})();
