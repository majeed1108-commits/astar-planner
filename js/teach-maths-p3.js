/* TEACH: full teaching lessons for Mathematics P3 (WMA13): functions, trigonometry, exponentials,
   calculus and numerical methods. See js/teach.js for the format. AI-written for this app, with every
   worked answer recomputed independently. Not copied from Pearson papers and not reviewed by a teacher. */
(() => {
const { P, K, L, X, C, N, M, W, T, G, V, tx, ln, zig } = window.TEACH_KIT;
const PI = Math.PI;
window.TEACH = Object.assign(window.TEACH || {}, {
"ma-p3-fun.0": { mins: 20,
goal: "simplify, multiply, divide and add algebraic fractions, and split a top-heavy fraction into a polynomial plus a remainder.",
know: ["Factorising quadratics, including the difference of two squares.", "Adding, multiplying and dividing number fractions.", "Dividing polynomials (from P2)."],
parts: [
{ h: "Cancelling: what's allowed and why", b: [
P("\\(\\frac{15}{20} = \\frac{5 \\times 3}{5 \\times 4} = \\frac{3}{4}\\). You can cancel the 5 because it **multiplies** the whole top and the whole bottom. Algebra works the same way: you may cancel a **factor**, never a term that's being added."),
W("\\(\\dfrac{x^2 + 6}{x + 3}\\): cancel an \\(x\\) and a 3 to get \\(x + 2\\).", "Nothing cancels: the top doesn't factorise to give an \\((x + 3)\\).", "Test \\(x = 1\\): \\(\\frac{7}{4} = 1.75\\), but \\(x + 2 = 3\\). One number is enough to catch an illegal cancel."),
K("Before you cancel", ["Factorise the top and the bottom **completely**, including any number factor. Then cancel whole brackets."]),
X("Foundation", "Simplify \\(\\dfrac{3x^2 - 27}{x^2 - x - 12}\\).", ["Top: \\(3(x^2 - 9) = 3(x - 3)(x + 3)\\).", "Bottom: \\((x - 4)(x + 3)\\).", "Cancel \\((x + 3)\\): \\(\\dfrac{3(x - 3)}{x - 4}\\)."], "\\(\\dfrac{3(x - 3)}{x - 4}\\)"),
C("Simplify \\(\\dfrac{5 - x}{x - 5}\\).", ["\\(1\\)", "\\(0\\)", "\\(-1\\)", "It doesn't simplify"], 2, "\\(5 - x = -(x - 5)\\), so the fraction is \\(-1\\). Look out for brackets that are the same but reversed."),
] },
{ h: "The four operations", b: [
P("**Multiply**: factorise everything and cancel across, before multiplying. **Divide**: turn the second fraction upside down, then multiply. **Add or subtract**: you need a common denominator. Use the **lowest** one: factorise first, and include each different factor once."),
X("Exam", "Express \\(\\dfrac{4}{x - 1} - \\dfrac{3x + 9}{x^2 + 2x - 3}\\) as a single fraction in its simplest form.", ["Factorise first: \\(x^2 + 2x - 3 = (x + 3)(x - 1)\\) and \\(3x + 9 = 3(x + 3)\\).", "The second fraction is \\(\\dfrac{3(x + 3)}{(x + 3)(x - 1)} = \\dfrac{3}{x - 1}\\).", "\\(\\dfrac{4}{x - 1} - \\dfrac{3}{x - 1} = \\dfrac{1}{x - 1}\\).", "Simplifying first made the common denominator free."], "\\(\\dfrac{1}{x - 1}\\)"),
W("\\(\\dfrac{2}{x} - \\dfrac{x - 3}{x + 1} = \\dfrac{2(x + 1) - x^2 - 3x}{x(x + 1)}\\)", "The second top is \\(x(x - 3) = x^2 - 3x\\), and subtracting gives \\(-x^2 + 3x\\).", "The minus sign applies to the whole numerator. Keep it in a bracket until the next line."),
X("Foundation", "Simplify \\(\\dfrac{x^2 - 4}{6x} \\div \\dfrac{x + 2}{3x^2}\\).", ["Turn the second upside down: \\(\\dfrac{(x - 2)(x + 2)}{6x} \\times \\dfrac{3x^2}{x + 2}\\).", "Cancel \\((x + 2)\\), and \\(\\dfrac{3x^2}{6x} = \\dfrac{x}{2}\\).", "\\(\\dfrac{x(x - 2)}{2}\\)."], "\\(\\dfrac{x(x - 2)}{2}\\)"),
] },
{ h: "Top-heavy fractions", b: [
P("\\(\\frac{17}{5} = 3 + \\frac{2}{5}\\). A fraction whose top is at least as \"big\" as its bottom can be split into a whole part and a proper part. In algebra \"big\" means **degree**: if the top's highest power is equal to or greater than the bottom's, it's improper. Splitting it makes it easier to differentiate, integrate and sketch."),
X("Exam", "Write \\(\\dfrac{2x^2 + 7x - 1}{x + 4}\\) in the form \\(Ax + B + \\dfrac{C}{x + 4}\\).", ["So \\(2x^2 + 7x - 1 = (Ax + B)(x + 4) + C\\).", "\\(x^2\\): \\(A = 2\\).", "\\(x\\): \\(4A + B = 7\\), so \\(B = -1\\).", "Constant: \\(4B + C = -1\\), so \\(C = 3\\).", "Check with \\(x = 0\\): left \\(-\\frac{1}{4}\\), right \\(-1 + \\frac{3}{4} = -\\frac{1}{4}\\). Correct."], "\\(2x - 1 + \\dfrac{3}{x + 4}\\)"),
P("Long division gives the same result. With a divisor of degree 2, the remainder can have an \\(x\\) term as well: its degree is always **less** than the divisor's."),
X("A*", "\\(f(x) = \\dfrac{x^4 + 2x^3 - 3x^2 + 3x + 9}{x^2 + x - 6}\\), \\(x > 2\\). Show that \\(f(x) = x^2 + x + A + \\dfrac{B}{x - 2}\\), where \\(A\\) and \\(B\\) are constants to be found.", ["Divide: write the top as \\((x^2 + x - 6)(x^2 + x + A) + (Cx + D)\\).", "\\(x^2\\) terms: \\(A + 1 - 6 = -3\\), so \\(A = 2\\).", "\\(x\\) terms: \\(A - 6 + C = 3\\), so \\(C = 7\\). Constants: \\(-6A + D = 9\\), so \\(D = 21\\).", "\\(f(x) = x^2 + x + 2 + \\dfrac{7x + 21}{x^2 + x - 6}\\).", "Factorise: \\(\\dfrac{7(x + 3)}{(x + 3)(x - 2)} = \\dfrac{7}{x - 2}\\). So \\(B = 7\\)."], "\\(A = 2\\), \\(B = 7\\)"),
N("\\(\\dfrac{3x + 11}{x + 2} = 3 + \\dfrac{k}{x + 2}\\). Find \\(k\\).", 5, "\\(5\\)", "\\(3(x + 2) = 3x + 6\\), and \\(11 - 6 = 5\\)."),
] } ],
sum: ["Cancel factors (whole brackets), never terms. Test with a number if unsure.", "Factorise everything first, including numerical factors.", "Add and subtract with the lowest common denominator, keeping numerators in brackets.", "Divide by multiplying by the reciprocal.", "Improper fraction: write top = (divisor)(quotient) + remainder and compare coefficients."] },

"ma-p3-fun.1": { mins: 30,
goal: "find domains and ranges, build composite functions in the right order, and find inverses with their domains.",
know: ["Sketching lines, quadratics and reciprocal graphs.", "Completing the square.", "Rearranging formulas."],
parts: [
{ h: "A function is a machine", b: [
P("Put a number in, get **one** number out. The set of numbers you're allowed to put in is the **domain**. The set of numbers that come out is the **range**. \\(f(x) = \\sqrt{x}\\) can't accept negatives, so its domain is \\(x \\geq 0\\), and it never gives negatives, so its range is \\(f(x) \\geq 0\\)."),
P("The best way to find a range is to **sketch the graph** for the given domain and see which heights are used. Don't just put in the end values: the highest or lowest point may be in the middle."),
K("Range", ["Sketch, using only the domain you're given. Read off the \\(y\\)-values.", "Write it using \\(f(x)\\) or \\(y\\): \\(f(x) \\geq -9\\). Never \\(x \\geq -9\\)."]),
X("Foundation", "\\(f(x) = x^2 - 6x\\), \\(x \\in \\mathbb{R}\\), \\(0 \\leq x \\leq 5\\). Find its range.", ["Complete the square: \\((x - 3)^2 - 9\\). The lowest point is \\((3, -9)\\), and 3 is inside the domain.", "Ends: \\(f(0) = 0\\) and \\(f(5) = -5\\).", "So heights go from \\(-9\\) up to 0: \\(-9 \\leq f(x) \\leq 0\\)."], "\\(-9 \\leq f(x) \\leq 0\\)"),
W("\\(f(0) = 0\\) and \\(f(5) = -5\\), so the range is \\(-5 \\leq f(x) \\leq 0\\).", "The curve dips to \\(-9\\) in between.", "End values only give the range if the graph goes steadily up or steadily down."),
] },
{ h: "Composite functions: inside first", b: [
P("\\(fg(x)\\) means \\(f(g(x))\\): the output of \\(g\\) goes into \\(f\\). The function **nearest to \\(x\\)** acts first. Order matters. Socks then shoes isn't the same as shoes then socks."),
X("Foundation", "\\(f(x) = 3x - 1\\), \\(g(x) = x^2 + 2\\). Find \\(fg(x)\\), \\(gf(x)\\) and \\(fg(2)\\).", ["\\(fg(x) = f(x^2 + 2) = 3(x^2 + 2) - 1 = 3x^2 + 5\\).", "\\(gf(x) = g(3x - 1) = (3x - 1)^2 + 2 = 9x^2 - 6x + 3\\).", "\\(fg(2) = 3 \\times 4 + 5 = 17\\). Or in two steps: \\(g(2) = 6\\), \\(f(6) = 17\\)."], "\\(3x^2 + 5\\); \\(9x^2 - 6x + 3\\); 17"),
W("\\(fg(x) = f(x) \\times g(x)\\)", "It means \\(f(g(x))\\).", "With the functions above, \\(fg(2) = 17\\), but \\(f(2) \\times g(2) = 5 \\times 6 = 30\\)."),
N("\\(f(x) = \\dfrac{12}{x + 1}\\), \\(x \ eq -1\\). Find \\(ff(2)\\).", 2.4, "\\(\\frac{12}{5}\\)", "\\(f(2) = 4\\), then \\(f(4) = \\frac{12}{5}\\). \\(ff\\) means apply it twice, not square it."),
C("\\(g(x) = x - 5\\) for \\(x \\geq 0\\), and \\(f(x) = \\sqrt{x}\\) for \\(x \\geq 0\\). Why does \\(fg(3)\\) not exist?", ["3 is not in the domain of \\(g\\)", "\\(g(3) = -2\\), which is not in the domain of \\(f\\)", "\\(f(3)\\) isn't a whole number", "\\(fg\\) is never defined"], 1, "The output of \\(g\\) has to be something \\(f\\) can accept."),
] },
{ h: "Inverses: running the machine backwards", b: [
P("The inverse \\(f^{-1}\\) takes an output and gives back the input. That only works if each output came from **one** input, so \\(f\\) must be **one-to-one**. \\(x^2\\) sends both 3 and \\(-3\\) to 9, so it has no inverse, unless you restrict the domain to, say, \\(x \\geq 0\\)."),
K("Inverse functions", ["To find \\(f^{-1}(x)\\): write \\(y = f(x)\\), make \\(x\\) the subject, then swap the letters.", "Domain of \\(f^{-1}\\) = range of \\(f\\). Range of \\(f^{-1}\\) = domain of \\(f\\).", "The graph of \\(f^{-1}\\) is the reflection of the graph of \\(f\\) in the line \\(y = x\\), because reflecting swaps \\(x\\) and \\(y\\)."]),
W("\\(f^{-1}(x) = \\dfrac{1}{f(x)}\\)", "The \\(-1\\) here means \"inverse function\", not a power.", "If \\(f(x) = x + 3\\), then \\(f^{-1}(x) = x - 3\\), not \\(\\frac{1}{x + 3}\\)."),
X("Exam", "\\(f(x) = \\dfrac{2x + 5}{x - 3}\\), \\(x > 3\\). Find \\(f^{-1}(x)\\) and state its domain.", ["\\(y(x - 3) = 2x + 5\\), so \\(xy - 3y = 2x + 5\\).", "Collect the \\(x\\) terms: \\(xy - 2x = 3y + 5\\), so \\(x(y - 2) = 3y + 5\\).", "\\(x = \\dfrac{3y + 5}{y - 2}\\), so \\(f^{-1}(x) = \\dfrac{3x + 5}{x - 2}\\).", "Range of \\(f\\): \\(f(x) = 2 + \\dfrac{11}{x - 3}\\), and for \\(x > 3\\) the fraction is positive, so \\(f(x) > 2\\).", "Domain of \\(f^{-1}\\): \\(x > 2\\)."], "\\(f^{-1}(x) = \\dfrac{3x + 5}{x - 2}\\), \\(x > 2\\)"),
N("\\(f(x) = 2x^3 - 1\\). Find \\(f^{-1}(53)\\).", 3, "\\(3\\)", "Solve \\(f(x) = 53\\): \\(2x^3 = 54\\), so \\(x = 3\\). You don't need a formula for the inverse."),
] },
{ h: "Putting it together", b: [
P("Full questions chain these ideas: range, then inverse, then an equation that uses the symmetry."),
X("A*", "\\(f(x) = x^2 - 4x + 6\\), \\(x \\geq 2\\). (a) Find the range of \\(f\\). (b) Find \\(f^{-1}(x)\\) and its domain. (c) Solve \\(f(x) = f^{-1}(x)\\). (d) \\(g(x) = 10 - x\\). For which values of \\(x\\) is \\(fg(x)\\) defined?", ["(a) \\(f(x) = (x - 2)^2 + 2\\). From the vertex \\((2, 2)\\) it climbs, so \\(f(x) \\geq 2\\).", "(b) \\(y - 2 = (x - 2)^2\\), so \\(x - 2 = +\\sqrt{y - 2}\\). Take the **positive** root, because \\(x \\geq 2\\). \\(f^{-1}(x) = 2 + \\sqrt{x - 2}\\), \\(x \\geq 2\\).", "(c) \\(f\\) is increasing, so the graphs meet on \\(y = x\\). Solve \\(x^2 - 4x + 6 = x\\): \\(x^2 - 5x + 6 = 0\\), so \\(x = 2\\) or \\(x = 3\\).", "(d) \\(g\\)'s output must be in the domain of \\(f\\): \\(10 - x \\geq 2\\), so \\(x \\leq 8\\)."], "(a) \\(f(x) \\geq 2\\) (b) \\(2 + \\sqrt{x - 2}\\), \\(x \\geq 2\\) (c) 2, 3 (d) \\(x \\leq 8\\)"),
C("The graphs of \\(y = f(x)\\) and \\(y = f^{-1}(x)\\), where \\(f\\) is an increasing function, meet at a point. On which line does it lie?", ["\\(y = 0\\)", "\\(y = -x\\)", "\\(x = 0\\)", "\\(y = x\\)"], 3, "The graphs are mirror images in \\(y = x\\), so an increasing function meets its inverse on the mirror line. So you can solve \\(f(x) = x\\) instead of \\(f(x) = f^{-1}(x)\\), which is usually much easier."),
] } ],
sum: ["Domain: what goes in. Range: what comes out, found from a sketch and written with \\(f(x)\\).", "\\(fg(x) = f(g(x))\\): the function next to \\(x\\) acts first.", "Only one-to-one functions have inverses.", "Find \\(f^{-1}\\) by making \\(x\\) the subject. Its domain is the range of \\(f\\).", "\\(f\\) and \\(f^{-1}\\) are reflections of each other in \\(y = x\\)."] },

"ma-p3-fun.2": { mins: 25,
goal: "sketch modulus graphs and solve modulus equations and inequalities, without keeping false solutions.",
know: ["Sketching straight lines.", "Transformations of graphs.", "Solving linear inequalities."],
parts: [
{ h: "Distance from zero", b: [
P("\\(|x|\\) is the **size** of a number, ignoring its sign: \\(|5| = 5\\) and \\(|-5| = 5\\). Think of it as the distance from 0, and distances are never negative."),
P("For a graph, \\(y = |f(x)|\\) takes every negative height and makes it positive. So any part below the \\(x\\)-axis is **reflected up**. A line becomes a V with its point on the axis."),
G("The V-shaped graph of y = |2x minus 3| with the line y = x crossing it twice", "y = |2x − 3| with y = x. The V touches the axis at x = 1.5. The line cuts each arm of the V once, at x = 1 and x = 3.", { x: [-1, 5], y: [-0.8, 5.5], c: [[x => Math.abs(2 * x - 3)], [x => x, "c2"]], p: [[1, 1, "1", -8, -6], [3, 3, "3", -8, -6]], tx: [[1.5, "1.5"]] }),
K("Two different graphs", ["\\(y = |f(x)|\\): reflect what's **below the \\(x\\)-axis** upwards.", "\\(y = f(|x|)\\): keep the part for \\(x \\geq 0\\) and reflect it in the **\\(y\\)-axis** (because \\(-3\\) gives the same as 3)."]),
C("\\(f(x) = x - 2\\). What is \\(f(|x|)\\) at \\(x = -5\\)?", ["\\(7\\)", "\\(-7\\)", "\\(3\\)", "\\(-3\\)"], 2, "\\(|-5| = 5\\) first, then \\(5 - 2 = 3\\). By contrast \\(|f(-5)| = |-7| = 7\\)."),
] },
{ h: "Solving equations", b: [
P("\\(|2x - 3| = x\\) means \"the size of \\(2x - 3\\) is \\(x\\)\", so \\(2x - 3\\) itself is either \\(x\\) or \\(-x\\). Two cases. But the right-hand side must not be negative, so each answer needs checking in the original."),
X("Foundation", "Solve \\(|3x + 1| = 10\\).", ["\\(3x + 1 = 10\\) gives \\(x = 3\\).", "\\(3x + 1 = -10\\) gives \\(x = -\\frac{11}{3}\\).", "Both work, because 10 is positive."], "\\(x = 3\\) or \\(x = -\\frac{11}{3}\\)"),
X("Exam", "Solve \\(|2x + 5| = 3x - 1\\).", ["Case 1: \\(2x + 5 = 3x - 1\\), so \\(x = 6\\). Check: \\(17 = 17\\). Yes.", "Case 2: \\(2x + 5 = -(3x - 1)\\), so \\(5x = -4\\) and \\(x = -0.8\\). Check: \\(|3.4| = 3.4\\), but \\(3(-0.8) - 1 = -3.4\\). **No.**", "Only \\(x = 6\\). A sketch shows the same thing: the line meets the V once."], "\\(x = 6\\) only"),
W("Both cases gave an answer, so there are two solutions.", "Check each one in the original equation.", "The second case happily finds where the line meets the part of \\(y = 2x + 5\\) that isn't on the V graph any more."),
M("Solve \\(|x - 4| = 2x + 1\\).", 1, "\\(1\\)", "\\(x - 4 = 2x + 1\\) gives \\(-5\\): the right side is \\(-9\\), so reject it. \\(-(x - 4) = 2x + 1\\) gives \\(x = 1\\): \\(3 = 3\\). Accept.", "every solution that works"),
] },
{ h: "Inequalities, and two moduli", b: [
P("For an inequality, sketch both graphs, find where they cross, and then **read off** where one is above the other. It's much safer than juggling signs."),
X("Exam", "Solve \\(|2x - 3| > x\\).", ["From the graph above, the crossings are at \\(x = 1\\) and \\(x = 3\\).", "The V is **above** the line to the left of 1 and to the right of 3.", "\\(x < 1\\) or \\(x > 3\\)."], "\\(x < 1\\) or \\(x > 3\\)"),
P("When **both** sides are moduli, \\(|a| = |b|\\) means \\(a = b\\) or \\(a = -b\\). Squaring both sides is another good way, because both sides are already positive, so no false answers appear."),
X("A*", "The graph of \\(y = a - |x - b|\\), where \\(a\\) and \\(b\\) are constants, has its vertex at \\((3, 8)\\). (a) State \\(a\\) and \\(b\\). (b) Find where the graph meets \\(y = \\frac{1}{2}x + 2\\). (c) Find the range of values of \\(k\\) for which \\(y = k\\) meets the graph twice.", ["(a) \\(|x - b|\\) is smallest (0) at \\(x = b\\), so the highest point is \\((b, a)\\): \\(b = 3\\), \\(a = 8\\).", "(b) \\(8 - |x - 3| = \\frac{1}{2}x + 2\\), so \\(|x - 3| = 6 - \\frac{1}{2}x\\).", "Case 1: \\(x - 3 = 6 - \\frac{1}{2}x\\), so \\(x = 6\\). Case 2: \\(x - 3 = -6 + \\frac{1}{2}x\\), so \\(x = -6\\).", "Both make \\(6 - \\frac{1}{2}x\\) positive (3 and 9). Points: \\((6, 5)\\) and \\((-6, -1)\\).", "(c) It's an upside-down V with its top at height 8, so any height below 8: \\(k < 8\\)."], "(a) \\(a = 8\\), \\(b = 3\\) (b) \\((6, 5)\\), \\((-6, -1)\\) (c) \\(k < 8\\)"),
N("How many solutions does \\(|2x + 1| = -3\\) have?", 0, "\\(0\\)", "A modulus is never negative, so it can't equal \\(-3\\). Spot this before you start."),
] } ],
sum: ["\\(|x|\\) is a size: never negative.", "\\(y = |f(x)|\\): flip up what's below the axis. \\(y = f(|x|)\\): mirror the right-hand side in the \\(y\\)-axis.", "Equations: two cases, then check each answer in the original.", "Inequalities: sketch, find crossings, read off.", "\\(y = a|x - b| + c\\) has its vertex at \\((b, c)\\)."] },

"ma-p3-fun.3": { mins: 20,
goal: "apply several transformations in the right order to points, curves and asymptotes, and describe them in words.",
know: ["The four basic transformations from P1.", "Asymptotes."],
parts: [
{ h: "Inside and outside", b: [
P("Everything **outside** \\(f\\) acts on the output, so it changes heights (\\(y\\)), and does exactly what it says. Everything **inside** the bracket acts on the input, so it changes \\(x\\), and does the **opposite** of what it seems to say."),
T(["Change", "What happens to a point"], ["\\(f(x) + a\\)", "\\(y\\) goes up by \\(a\\)"], ["\\(af(x)\\)", "\\(y\\) is multiplied by \\(a\\)"], ["\\(-f(x)\\)", "\\(y\\) changes sign (reflect in the \\(x\\)-axis)"], ["\\(f(x + a)\\)", "\\(x\\) goes **down** by \\(a\\) (move left)"], ["\\(f(ax)\\)", "\\(x\\) is **divided** by \\(a\\)"], ["\\(f(-x)\\)", "\\(x\\) changes sign (reflect in the \\(y\\)-axis)"]),
P("Why the opposite? To get the same output as before, \\(x + a\\) must equal the old \\(x\\). So the new \\(x\\) is \\(a\\) less."),
X("Foundation", "\\(P(4, -6)\\) lies on \\(y = f(x)\\). Find the image of \\(P\\) on (a) \\(y = f(x + 1)\\) (b) \\(y = \\frac{1}{2}f(x)\\) (c) \\(y = f(2x)\\).", ["(a) \\(x\\) goes down by 1: \\((3, -6)\\).", "(b) \\(y\\) is halved: \\((4, -3)\\).", "(c) \\(x\\) is halved: \\((2, -6)\\)."], "\\((3, -6)\\), \\((4, -3)\\), \\((2, -6)\\)"),
C("\\((2, 5)\\) lies on \\(y = f(x)\\). Which point lies on \\(y = -f(x)\\)?", ["\\((-2, -5)\\)", "\\((2, -5)\\)", "\\((-2, 5)\\)", "\\((5, 2)\\)"], 1, "The minus is outside, so only the height changes."),
] },
{ h: "Order matters for heights", b: [
P("For \\(y = 3f(x) - 4\\), follow the normal order of calculation: first multiply \\(f(x)\\) by 3, then subtract 4. Doing it the other way round gives \\(3(f(x) - 4) = 3f(x) - 12\\), which is a different curve."),
P("An \\(x\\)-change and a \\(y\\)-change don't affect each other, so you can do those two in either order."),
W("For \\(y = 2f(x) + 5\\), add 5, then double.", "Double, then add 5.", "Use one point to check: if \\(f(x) = 1\\), then \\(2 \\times 1 + 5 = 7\\), not 12."),
X("Exam", "The curve \\(y = f(x)\\) has a minimum at \\((3, -2)\\) and a horizontal asymptote \\(y = 4\\). For \\(y = 5 - 2f(x - 1)\\), find the corresponding turning point, say whether it is a maximum or minimum, and find the asymptote.", ["Inside: \\(x - 1\\) moves right by 1, so \\(x = 4\\).", "Outside: multiply by \\(-2\\), then add 5. \\(-2 \\times (-2) + 5 = 9\\).", "The point is \\((4, 9)\\). Multiplying by a negative turns the curve upside down, so it is a **maximum**.", "Asymptote: \\(y = -2 \\times 4 + 5 = -3\\)."], "Maximum \\((4, 9)\\); asymptote \\(y = -3\\)"),
N("\\((6, 10)\\) is on \\(y = f(x)\\). What is the \\(y\\)-coordinate of its image on \\(y = \\frac{1}{2}f(x) - 8\\)?", -3, "\\(-3\\)", "\\(\\frac{1}{2} \\times 10 - 8 = -3\\)."),
] },
{ h: "Describing and building", b: [
P("When you describe a transformation, use the proper words and give full detail: **translation** by a vector, **stretch** with its scale factor and direction, **reflection** in a named line."),
X("Foundation", "Describe the transformations that take \\(y = x^2\\) to \\(y = 3(x + 2)^2 - 7\\).", ["\\(x + 2\\): translation 2 to the left, by \\(\\begin{pmatrix} -2 \\\\ 0 \\end{pmatrix}\\).", "\\(\\times 3\\): stretch parallel to the \\(y\\)-axis, scale factor 3.", "\\(-7\\): translation down 7, by \\(\\begin{pmatrix} 0 \\\\ -7 \\end{pmatrix}\\). This must come after the stretch."], "Left 2, stretch × 3 in the y-direction, then down 7"),
X("A*", "\\(y = f(x)\\) has a maximum at \\((2, 7)\\) and crosses the \\(x\\)-axis at \\((-1, 0)\\) and \\((6, 0)\\). (a) Find the coordinates of the maximum points of \\(y = f(|x|)\\). (b) \\(y = af(x + b)\\) has its maximum at \\((-3, 21)\\). Find \\(a\\) and \\(b\\). (c) State the number of solutions of \\(f(|x|) = 0\\).", ["(a) Keep \\(x \\geq 0\\), including \\((2, 7)\\), and reflect it in the \\(y\\)-axis: maxima at \\((2, 7)\\) and \\((-2, 7)\\).", "(b) \\(x\\) moves from 2 to \\(-3\\), which is 5 to the left: \\(b = 5\\). \\(y\\) goes from 7 to 21: \\(a = 3\\).", "(c) For \\(x \\geq 0\\) the only root is 6. Reflecting gives \\(-6\\). So 2 solutions. (The old root \\(-1\\) has disappeared.)"], "(a) \\((\\pm 2, 7)\\) (b) \\(a = 3\\), \\(b = 5\\) (c) 2"),
C("\\(y = f(x)\\) has a vertical asymptote \\(x = 3\\). What is the vertical asymptote of \\(y = 4f(x + 2) - 1\\)?", ["\\(x = 1\\)", "\\(x = 5\\)", "\\(x = 3\\)", "\\(x = 11\\)"], 0, "Only the inside change affects \\(x\\): left by 2. The 4 and \\(-1\\) affect heights."),
] } ],
sum: ["Outside \\(f\\): changes \\(y\\), as written. Inside \\(f\\): changes \\(x\\), the opposite way.", "For \\(af(x) + b\\): multiply, then add.", "Move the turning points and the asymptotes one at a time.", "Multiplying by a negative swaps maximum and minimum.", "Describe with translation (vector), stretch (factor and direction) or reflection (line)."] },

"ma-p3-trig.0": { mins: 25,
goal: "use sec, cosec and cot, sketch their graphs, and work with arcsin, arccos and arctan.",
know: ["The graphs of sine, cosine and tangent.", "Solving \\(\\cos x = k\\) in an interval.", "Inverse functions: domain and range swap."],
parts: [
{ h: "Three new names for old things", b: [
P("These are just \"one over\". Having a name for \\(\\dfrac{1}{\\cos x}\\) makes some formulas shorter, especially in calculus."),
K("Definitions", ["\\(\\sec x = \\dfrac{1}{\\cos x}\\), \\(\\quad\\operatorname{cosec} x = \\dfrac{1}{\\sin x}\\), \\(\\quad\\cot x = \\dfrac{1}{\\tan x} = \\dfrac{\\cos x}{\\sin x}\\)", "Memory hook: look at the **third** letter. se**c** goes with cos, co**s**ec with sin, co**t** with tan."]),
W("\\(\\sec x\\) goes with sine because both start with s.", "\\(\\sec x = \\dfrac{1}{\\cos x}\\)", "Use the third letter: se**c** → **c**os."),
X("Foundation", "Solve \\(\\operatorname{cosec} x = 2.5\\) for \\(0 \\leq x < 360°\\), to 1 decimal place.", ["Turn it over: \\(\\sin x = \\dfrac{1}{2.5} = 0.4\\).", "\\(x = 23.6°\\) or \\(180° - 23.6° = 156.4°\\)."], "23.6°, 156.4°"),
C("How many solutions does \\(\\sec x = 0.5\\) have?", ["0", "1", "2 in every 360°", "4 in every 360°"], 0, "It means \\(\\cos x = 2\\), which is impossible. \\(\\sec x\\) is never between \\(-1\\) and 1."),
] },
{ h: "The graphs", b: [
P("To sketch \\(y = \\sec x\\), start from \\(y = \\cos x\\) and take \"one over\" each height. Where cosine is 1, sec is 1. Where cosine is small, sec is huge. Where cosine is 0, sec has an **asymptote**. Where cosine is negative, so is sec."),
G("Graph of sec x from 0 to 2 pi with cos x shown dashed", "y = sec x sits on top of the cosine curve (dashed) at its peaks and troughs, and shoots off to infinity where cos x = 0.", { x: [0, 6.5], y: [-4, 4], h: 260, c: [[x => Math.cos(x), "c2 dash", 0, 6.283], [x => 1 / Math.cos(x), "c1", 0, 1.56], [x => 1 / Math.cos(x), "c1", 1.58, 4.7], [x => 1 / Math.cos(x), "c1", 4.72, 6.283]], l: [[PI / 2, -4, PI / 2, 4], [3 * PI / 2, -4, 3 * PI / 2, 4]], tx: [[PI / 2, "π/2"], [PI, "π"], [3 * PI / 2, "3π/2"], [2 * PI, "2π"]], ty: [[1, "1"], [-1, "−1"]] }),
P("\\(y = \\operatorname{cosec} x\\) is the same shape moved right by \\(\\frac{\\pi}{2}\\), with asymptotes where \\(\\sin x = 0\\). \\(y = \\cot x\\) has asymptotes where \\(\\sin x = 0\\) and zeros where \\(\\cos x = 0\\), and it always goes **downhill**."),
X("Exam", "State the range of \\(y = 3 + 2\\sec x\\).", ["\\(\\sec x \\geq 1\\) or \\(\\sec x \\leq -1\\).", "Multiply by 2 and add 3: \\(y \\geq 5\\) or \\(y \\leq 1\\)."], "\\(y \\leq 1\\) or \\(y \\geq 5\\)"),
N("Find the exact value of \\(\\sec^2 60°\\).", 4, "\\(4\\)", "\\(\\cos 60° = \\frac{1}{2}\\), so \\(\\sec 60° = 2\\) and \\(\\sec^2 60° = 4\\)."),
] },
{ h: "Inverse trig functions", b: [
P("\\(\\arcsin 0.5\\) asks \"which angle has sine 0.5?\" There are infinitely many: 30°, 150°, 390°, … A function must give **one** answer. So we restrict sine to a stretch where it is one-to-one, from \\(-\\frac{\\pi}{2}\\) to \\(\\frac{\\pi}{2}\\). That's why your calculator always answers in that range."),
T(["Function", "Domain (in)", "Range (out)"], ["\\(\\arcsin x\\)", "\\(-1 \\leq x \\leq 1\\)", "\\(-\\frac{\\pi}{2}\\) to \\(\\frac{\\pi}{2}\\)"], ["\\(\\arccos x\\)", "\\(-1 \\leq x \\leq 1\\)", "\\(0\\) to \\(\\pi\\)"], ["\\(\\arctan x\\)", "all \\(x\\)", "between \\(-\\frac{\\pi}{2}\\) and \\(\\frac{\\pi}{2}\\)"]),
W("\\(\\arctan x = \\dfrac{1}{\\tan x}\\)", "\\(\\arctan\\) is the **inverse function**. \\(\\dfrac{1}{\\tan x}\\) is \\(\\cot x\\).", "One undoes tangent; the other divides 1 by it. \\(\\arctan 1 = \\frac{\\pi}{4}\\), but \\(\\frac{1}{\\tan 1} = 0.642\\)."),
M("Find the exact value of \\(\\arccos\\left(-\\frac{1}{2}\\right)\\) in radians.", 2.0943951024, "\\(\\frac{2\\pi}{3}\\)", "\\(\\cos\\frac{\\pi}{3} = \\frac{1}{2}\\), and for the negative, in the range 0 to \\(\\pi\\), take \\(\\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}\\).", "for example 3π/4"),
X("A*", "(a) Solve \\(3\\arcsin(2x - 1) = \\pi\\). (b) Given \\(\\arccos x = \\theta\\), where \\(0 < x < 1\\), show that \\(\\arcsin x = \\frac{\\pi}{2} - \\theta\\).", ["(a) \\(\\arcsin(2x - 1) = \\frac{\\pi}{3}\\), which is in the range of arcsin.", "Take sine of both sides: \\(2x - 1 = \\frac{\\sqrt{3}}{2}\\).", "\\(x = \\dfrac{2 + \\sqrt{3}}{4}\\).", "(b) \\(\\arccos x = \\theta\\) means \\(x = \\cos\\theta\\), with \\(0 < \\theta < \\frac{\\pi}{2}\\).", "\\(\\cos\\theta = \\sin\\left(\\frac{\\pi}{2} - \\theta\\right)\\), so \\(x = \\sin\\left(\\frac{\\pi}{2} - \\theta\\right)\\).", "\\(\\frac{\\pi}{2} - \\theta\\) lies between 0 and \\(\\frac{\\pi}{2}\\), inside the range of arcsin, so \\(\\arcsin x = \\frac{\\pi}{2} - \\theta\\)."], "(a) \\(x = \\frac{2 + \\sqrt{3}}{4}\\) (b) as shown"),
] } ],
sum: ["\\(\\sec = \\frac{1}{\\cos}\\), \\(\\operatorname{cosec} = \\frac{1}{\\sin}\\), \\(\\cot = \\frac{1}{\\tan} = \\frac{\\cos}{\\sin}\\). Use the third letter.", "Solve by turning over: \\(\\sec x = k\\) becomes \\(\\cos x = \\frac{1}{k}\\).", "\\(\\sec\\) and \\(\\operatorname{cosec}\\) are never between \\(-1\\) and 1, and have asymptotes where the original is 0.", "arcsin and arctan give angles from \\(-\\frac{\\pi}{2}\\) to \\(\\frac{\\pi}{2}\\); arccos gives 0 to \\(\\pi\\).", "\\(\\arctan x\\) is not \\(\\cot x\\)."] },

"ma-p3-trig.1": { mins: 20,
goal: "derive and use \\(\\sec^2\\theta = 1 + \\tan^2\\theta\\) and \\(\\operatorname{cosec}^2\\theta = 1 + \\cot^2\\theta\\) to solve equations and prove identities.",
know: ["\\(\\sin^2\\theta + \\cos^2\\theta = 1\\).", "The definitions of sec, cosec and cot.", "Solving quadratics in a trig function."],
parts: [
{ h: "Two identities for free", b: [
P("You don't need to memorise these if you can do one line of algebra. Start from \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) and divide everything by \\(\\cos^2\\theta\\):"),
P("\\(\\dfrac{\\sin^2\\theta}{\\cos^2\\theta} + \\dfrac{\\cos^2\\theta}{\\cos^2\\theta} = \\dfrac{1}{\\cos^2\\theta}\\), which is \\(\\tan^2\\theta + 1 = \\sec^2\\theta\\)."),
P("Divide by \\(\\sin^2\\theta\\) instead and you get \\(1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta\\)."),
K("Pythagorean identities", ["\\(\\sec^2\\theta \\equiv 1 + \\tan^2\\theta\\)", "\\(\\operatorname{cosec}^2\\theta \\equiv 1 + \\cot^2\\theta\\)", "Pairs that belong together: tan with sec, cot with cosec."]),
W("\\(\\tan^2\\theta = 1 + \\sec^2\\theta\\)", "\\(\\tan^2\\theta = \\sec^2\\theta - 1\\)", "Test \\(\\theta = 0\\): \\(\\tan 0 = 0\\) and \\(\\sec 0 = 1\\). \\(0 = 1 - 1\\) works; \\(0 = 1 + 1\\) doesn't."),
M("\\(\\theta\\) is acute and \\(\\tan\\theta = 2\\). Find the exact value of \\(\\sec\\theta\\).", 2.2360679775, "\\(\\sqrt{5}\\)", "\\(\\sec^2\\theta = 1 + 4 = 5\\), and it's positive because the angle is acute.", "a surd, for example 2√3"),
] },
{ h: "Solving equations", b: [
P("The aim is one function. If you see \\(\\tan^2\\) and \\(\\sec\\), replace the **squared** one so that only sec is left. Then it's a quadratic."),
X("Exam", "Solve \\(3\\tan^2 x - 7\\sec x + 5 = 0\\) for \\(0 \\leq x < 360°\\), to 1 decimal place.", ["Replace \\(\\tan^2 x\\) with \\(\\sec^2 x - 1\\): \\(3\\sec^2 x - 3 - 7\\sec x + 5 = 0\\).", "\\(3\\sec^2 x - 7\\sec x + 2 = 0\\), so \\((3\\sec x - 1)(\\sec x - 2) = 0\\).", "\\(\\sec x = \\frac{1}{3}\\) is impossible, since \\(|\\sec x| \\geq 1\\).", "\\(\\sec x = 2\\): \\(\\cos x = \\frac{1}{2}\\), \\(x = 60°\\) or \\(300°\\)."], "60.0°, 300.0°"),
C("Which is the best first step for \\(2\\operatorname{cosec}^2 x + 3\\cot x = 4\\)?", ["Replace \\(\\cot x\\) with \\(\\operatorname{cosec} x - 1\\)", "Divide by \\(\\cot x\\)", "Replace \\(\\operatorname{cosec}^2 x\\) with \\(1 + \\cot^2 x\\)", "Square root both sides"], 2, "This leaves only \\(\\cot x\\): \\(2\\cot^2 x + 3\\cot x - 2 = 0\\)."),
X("Foundation", "Finish that equation: solve \\(2\\cot^2 x + 3\\cot x - 2 = 0\\) for \\(0 \\leq x < 180°\\).", ["\\((2\\cot x - 1)(\\cot x + 2) = 0\\).", "\\(\\cot x = \\frac{1}{2}\\): \\(\\tan x = 2\\), \\(x = 63.4°\\).", "\\(\\cot x = -2\\): \\(\\tan x = -\\frac{1}{2}\\), \\(x = -26.6° + 180° = 153.4°\\)."], "63.4°, 153.4°"),
] },
{ h: "Proving identities", b: [
P("Same rules as in P2: work down one side only. If nothing springs to mind, turn everything into sine and cosine. It may take more lines but it always gets there."),
X("Exam", "Prove that \\(\\sec^2\\theta + \\operatorname{cosec}^2\\theta \\equiv \\sec^2\\theta\\operatorname{cosec}^2\\theta\\).", ["LHS \\(= \\dfrac{1}{\\cos^2\\theta} + \\dfrac{1}{\\sin^2\\theta}\\)", "\\(= \\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin^2\\theta\\cos^2\\theta}\\)", "\\(= \\dfrac{1}{\\sin^2\\theta\\cos^2\\theta}\\), using \\(\\sin^2\\theta + \\cos^2\\theta = 1\\)", "\\(= \\sec^2\\theta\\operatorname{cosec}^2\\theta\\) = RHS."], "LHS = RHS"),
X("A*", "(a) Prove that \\(\\sec^4\\theta - \\tan^4\\theta \\equiv 1 + 2\\tan^2\\theta\\). (b) Hence solve \\(\\sec^4\\theta - \\tan^4\\theta = 4 + \\tan\\theta\\) for \\(0 \\leq \\theta < 180°\\), to 1 decimal place.", ["(a) Difference of two squares: \\((\\sec^2\\theta - \\tan^2\\theta)(\\sec^2\\theta + \\tan^2\\theta)\\).", "The first bracket is 1, so LHS \\(= \\sec^2\\theta + \\tan^2\\theta = (1 + \\tan^2\\theta) + \\tan^2\\theta = 1 + 2\\tan^2\\theta\\) = RHS.", "(b) \\(1 + 2\\tan^2\\theta = 4 + \\tan\\theta\\), so \\(2\\tan^2\\theta - \\tan\\theta - 3 = 0\\).", "\\((2\\tan\\theta - 3)(\\tan\\theta + 1) = 0\\).", "\\(\\tan\\theta = 1.5\\): \\(56.3°\\). \\(\\tan\\theta = -1\\): \\(135°\\)."], "(b) 56.3°, 135.0°"),
N("Without a calculator, find \\(\\sec^2 50° - \\tan^2 50°\\).", 1, "\\(1\\)", "It's the identity, whatever the angle: \\(\\sec^2\\theta - \\tan^2\\theta = 1\\)."),
] } ],
sum: ["Divide \\(\\sin^2 + \\cos^2 = 1\\) by \\(\\cos^2\\) or \\(\\sin^2\\) to get the two new identities.", "tan goes with sec; cot goes with cosec.", "In equations, replace the squared function so only one is left, then factorise.", "Reject sec or cosec between \\(-1\\) and 1.", "Stuck in a proof? Change everything to sine and cosine."] },

"ma-p3-trig.2": { mins: 30,
goal: "use the addition and double angle formulae to find exact values, solve equations and prove identities.",
know: ["Exact values for 30°, 45°, 60°.", "Solving trig equations in an interval.", "Right-angled triangles such as 3, 4, 5 and 5, 12, 13."],
parts: [
{ h: "Sine doesn't distribute", b: [
P("It's tempting to write \\(\\sin(A + B) = \\sin A + \\sin B\\). Try 30° and 60°: \\(\\sin 90° = 1\\), but \\(\\sin 30° + \\sin 60° = 1.37\\). Sine isn't a number that multiplies a bracket. Turning by \\(A\\) and then by \\(B\\) mixes the heights and distances across, and the correct formula shows that mixing."),
K("Addition formulae", ["\\(\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B\\)", "\\(\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B\\)", "\\(\\tan(A \\pm B) = \\dfrac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}\\)"]),
P("These are in your formula booklet, but not what to do with them. Sine: mixed products, same sign. Cosine: matching products, **opposite** sign. The opposite sign makes sense: \\(\\cos(A + B)\\) should be smaller than \\(\\cos A\\cos B\\), because turning further brings you lower \"across\"."),
X("Foundation", "Find the exact value of \\(\\cos 15°\\).", ["\\(15° = 45° - 30°\\).", "\\(\\cos 45°\\cos 30° + \\sin 45°\\sin 30°\\) (minus inside, so plus outside)", "\\(= \\frac{\\sqrt{2}}{2} \\times \\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2} \\times \\frac{1}{2} = \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}\\).", "Sense check: 0.966, close to 1 as it should be for a small angle."], "\\(\\dfrac{\\sqrt{6} + \\sqrt{2}}{4}\\)"),
X("Exam", "\\(A\\) is acute with \\(\\sin A = \\frac{3}{5}\\), and \\(B\\) is **obtuse** with \\(\\sin B = \\frac{5}{13}\\). Find the exact value of \\(\\cos(A + B)\\).", ["\\(\\cos A = \\frac{4}{5}\\). \\(B\\) is obtuse, so \\(\\cos B = -\\frac{12}{13}\\).", "\\(\\cos(A + B) = \\frac{4}{5} \\times \\left(-\\frac{12}{13}\\right) - \\frac{3}{5} \\times \\frac{5}{13}\\)", "\\(= -\\frac{48}{65} - \\frac{15}{65} = -\\frac{63}{65}\\)."], "\\(-\\frac{63}{65}\\)"),
N("\\(\\tan A = \\frac{1}{2}\\) and \\(\\tan B = \\frac{1}{3}\\). Find \\(\\tan(A + B)\\).", 1, "\\(1\\)", "\\(\\dfrac{\\frac{5}{6}}{1 - \\frac{1}{6}} = 1\\). So \\(A + B = 45°\\), if both are acute."),
] },
{ h: "Double angles", b: [
P("Put \\(B = A\\) into the addition formulae and you get double angle formulae straight away. \\(\\cos 2A\\) comes out as \\(\\cos^2 A - \\sin^2 A\\), and using \\(\\sin^2 A + \\cos^2 A = 1\\) gives two more versions."),
K("Double angle formulae", ["\\(\\sin 2A = 2\\sin A\\cos A\\)", "\\(\\cos 2A = \\cos^2 A - \\sin^2 A = 2\\cos^2 A - 1 = 1 - 2\\sin^2 A\\)", "\\(\\tan 2A = \\dfrac{2\\tan A}{1 - \\tan^2 A}\\)"]),
W("\\(\\sin 2x = 2\\sin x\\)", "\\(\\sin 2x = 2\\sin x\\cos x\\)", "At \\(x = 90°\\): \\(\\sin 180° = 0\\), but \\(2\\sin 90° = 2\\)."),
P("**Which version of \\(\\cos 2A\\)?** The one that leaves a single function. If the rest of the equation has \\(\\sin x\\), use \\(1 - 2\\sin^2 x\\). If it has \\(\\cos x\\), use \\(2\\cos^2 x - 1\\)."),
X("Exam", "Solve \\(3\\cos 2x = 7\\sin x\\) for \\(0 \\leq x < 360°\\), to 1 decimal place.", ["There's a \\(\\sin x\\), so use \\(\\cos 2x = 1 - 2\\sin^2 x\\): \\(3 - 6\\sin^2 x = 7\\sin x\\).", "\\(6\\sin^2 x + 7\\sin x - 3 = 0\\), so \\((3\\sin x - 1)(2\\sin x + 3) = 0\\).", "\\(\\sin x = -\\frac{3}{2}\\) is impossible.", "\\(\\sin x = \\frac{1}{3}\\): \\(x = 19.5°\\) or \\(160.5°\\)."], "19.5°, 160.5°"),
C("Which rewriting is best for \\(\\cos 2x + 5\\cos x = 2\\)?", ["\\(1 - 2\\sin^2 x\\)", "\\(\\cos^2 x - \\sin^2 x\\)", "\\(2\\cos x\\)", "\\(2\\cos^2 x - 1\\)"], 3, "The other term has \\(\\cos x\\), so choose the version with only cosine: \\(2\\cos^2 x + 5\\cos x - 3 = 0\\)."),
] },
{ h: "Equations and proofs that mix them", b: [
P("If an equation has \\(\\sin 2x\\) with \\(\\sin x\\) or \\(\\cos x\\), expand \\(\\sin 2x\\) and **factorise**. Don't cancel a trig function."),
X("Foundation", "Solve \\(\\sin 2x = \\cos x\\) for \\(0 \\leq x < 360°\\).", ["\\(2\\sin x\\cos x - \\cos x = 0\\), so \\(\\cos x(2\\sin x - 1) = 0\\).", "\\(\\cos x = 0\\): 90°, 270°. \\(\\sin x = \\frac{1}{2}\\): 30°, 150°."], "30°, 90°, 150°, 270°"),
X("A*", "(a) Prove that \\(\\dfrac{\\sin 2\\theta}{1 + \\cos 2\\theta} \\equiv \\tan\\theta\\). (b) Hence find the exact value of \\(\\tan 22.5°\\).", ["(a) Choose the version of \\(\\cos 2\\theta\\) that removes the 1: \\(1 + \\cos 2\\theta = 2\\cos^2\\theta\\).", "LHS \\(= \\dfrac{2\\sin\\theta\\cos\\theta}{2\\cos^2\\theta} = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta\\) = RHS.", "(b) Put \\(\\theta = 22.5°\\), so \\(2\\theta = 45°\\): \\(\\tan 22.5° = \\dfrac{\\frac{\\sqrt{2}}{2}}{1 + \\frac{\\sqrt{2}}{2}} = \\dfrac{\\sqrt{2}}{2 + \\sqrt{2}}\\).", "Rationalise: \\(\\dfrac{\\sqrt{2}(2 - \\sqrt{2})}{4 - 2} = \\dfrac{2\\sqrt{2} - 2}{2} = \\sqrt{2} - 1\\)."], "(b) \\(\\sqrt{2} - 1\\)"),
N("\\(\\sin x = \\frac{1}{3}\\). Find the exact value of \\(\\cos 2x\\) as a fraction.", 0.7777778, "\\(\\frac{7}{9}\\)", "\\(1 - 2\\sin^2 x = 1 - \\frac{2}{9} = \\frac{7}{9}\\). You don't need to know \\(\\cos x\\).", 0.002),
] } ],
sum: ["\\(\\sin(A + B) \ eq \\sin A + \\sin B\\). Use the addition formulae.", "Cosine's formula has the opposite sign.", "Double angles come from putting \\(B = A\\).", "Choose the version of \\(\\cos 2A\\) that leaves one function.", "Expand \\(\\sin 2x\\) and factorise; never cancel a trig function. Watch the signs for obtuse angles."] },

"ma-p3-trig.3": { mins: 25,
goal: "combine \\(a\\cos\\theta + b\\sin\\theta\\) into one wave, and use it to solve equations and find maximum and minimum values.",
know: ["The addition formulae.", "Solving \\(\\cos(x - \\alpha) = k\\) with a changed interval.", "Pythagoras."],
parts: [
{ h: "Two waves make one", b: [
P("Add a sine wave and a cosine wave with the same period and something lovely happens: you get a single wave, taller and shifted. \\(3\\cos\\theta + 4\\sin\\theta\\) is exactly \\(5\\cos(\\theta - 53.1°)\\)."),
G("Graphs of 3 cos x, 4 sin x and their sum, a single wave of height 5", "3 cos θ and 4 sin θ (dashed) add up to one wave with maximum 5, reached at about 53° (0.927 radians).", { x: [0, 6.5], y: [-5.6, 5.6], h: 250, xl: "θ", c: [[x => 3 * Math.cos(x), "c3 dash", 0, 6.283], [x => 4 * Math.sin(x), "c2 dash", 0, 6.283], [x => 3 * Math.cos(x) + 4 * Math.sin(x), "c1", 0, 6.283]], p: [[0.9273, 5, "5", 8, 0]] }),
P("Why does it help? \\(3\\cos\\theta + 4\\sin\\theta = 2\\) has two different functions and is hard to solve. \\(5\\cos(\\theta - 53.1°) = 2\\) has one and is easy."),
K("Method for R cos(θ − α)", ["Expand: \\(R\\cos\\theta\\cos\\alpha + R\\sin\\theta\\sin\\alpha\\).", "Match: \\(R\\cos\\alpha = a\\) and \\(R\\sin\\alpha = b\\).", "Square and add: \\(R = \\sqrt{a^2 + b^2}\\). Divide: \\(\\tan\\alpha = \\dfrac{R\\sin\\alpha}{R\\cos\\alpha}\\)."]),
X("Foundation", "Write \\(5\\cos\\theta + 12\\sin\\theta\\) in the form \\(R\\cos(\\theta - \\alpha)\\), \\(R > 0\\), \\(0 < \\alpha < 90°\\).", ["\\(R\\cos\\alpha = 5\\) and \\(R\\sin\\alpha = 12\\).", "\\(R = \\sqrt{25 + 144} = 13\\).", "\\(\\tan\\alpha = \\frac{12}{5}\\), \\(\\alpha = 67.4°\\).", "\\(13\\cos(\\theta - 67.4°)\\). Check \\(\\theta = 0\\): \\(13\\cos(-67.4°) = 5\\). Correct."], "\\(13\\cos(\\theta - 67.4°)\\)"),
W("\\(\\tan\\alpha = \\dfrac{a}{b}\\) always.", "Write out the two matching equations, then divide the sine one by the cosine one.", "Which number goes on top depends on the form in the question. Two short lines remove all doubt."),
N("What is \\(R\\) when \\(8\\sin x - 15\\cos x\\) is written as \\(R\\sin(x - \\alpha)\\)?", 17, "\\(17\\)", "\\(\\sqrt{64 + 225} = 17\\). \\(R\\) is always positive, whatever the signs."),
] },
{ h: "Solving equations", b: [
P("Once it's a single wave, it's the kind of equation you solved in P2. Change the interval to fit the bracket, list all solutions, then undo the shift."),
X("Exam", "Given \\(5\\cos\\theta + 12\\sin\\theta = 13\\cos(\\theta - 67.38°)\\), solve \\(5\\cos\\theta + 12\\sin\\theta = 6.5\\) for \\(0 \\leq \\theta < 360°\\).", ["\\(\\cos(\\theta - 67.38°) = 0.5\\).", "The bracket runs from \\(-67.38°\\) to \\(292.62°\\).", "\\(\\cos = 0.5\\) at \\(60°\\) and at \\(-60°\\), which is also in the interval. (\\(300°\\) is just too big.)", "\\(\\theta = 127.4°\\) or \\(7.4°\\)."], "7.4°, 127.4°"),
W("Solutions of \\(\\cos(\\ldots) = 0.5\\) are 60° and 300°, so add 67.38° to each.", "\\(300° + 67.38° = 367.38°\\) is outside the interval. Use \\(-60°\\).", "List the solutions in the **bracket's** interval, which here starts below zero."),
C("Why does \\(5\\cos\\theta + 12\\sin\\theta = 14\\) have no solutions?", ["The angles are not exact", "The maximum value of the left side is 13", "14 is even", "\\(\\tan\\alpha\\) is greater than 1"], 1, "\\(13\\cos(\\ldots)\\) can't be more than 13."),
] },
{ h: "Maximum, minimum and models", b: [
P("The single wave shows its greatest and least values at a glance: \\(R\\) and \\(-R\\). To find **where**, set the bracket: for \\(\\cos\\), the maximum is when the bracket is 0 (or 360°), and the minimum is when it's 180°."),
X("Foundation", "Find the greatest value of \\(20 - (5\\cos\\theta + 12\\sin\\theta)\\) and the smallest positive \\(\\theta\\) at which it occurs.", ["It's greatest when the bracket is as **small** as possible: \\(-13\\).", "\\(20 + 13 = 33\\).", "\\(\\cos(\\theta - 67.4°) = -1\\) when \\(\\theta - 67.4° = 180°\\), so \\(\\theta = 247.4°\\)."], "33, at \\(\\theta = 247.4°\\)"),
X("A*", "The depth of water in a harbour, \\(D\\) metres, \\(t\\) hours after midnight is \\(D = 9 + 3\\cos\\left(\\frac{\\pi t}{6}\\right) + 4\\sin\\left(\\frac{\\pi t}{6}\\right)\\). (a) Find the greatest depth and the first time it occurs. (b) Find the minimum of \\(\\dfrac{28}{D}\\).", ["\\(3\\cos x + 4\\sin x = 5\\cos(x - 0.9273)\\), with \\(x = \\frac{\\pi t}{6}\\) in **radians**.", "(a) Greatest: \\(9 + 5 = 14\\) m.", "When \\(\\frac{\\pi t}{6} = 0.9273\\): \\(t = \\dfrac{6 \\times 0.9273}{\\pi} = 1.771\\) hours, about 01:46.", "(b) A fraction is smallest when its bottom is biggest: \\(\\dfrac{28}{14} = 2\\)."], "(a) 14 m at about 01:46 (b) 2"),
N("What is the maximum value of \\(\\dfrac{30}{7 + 3\\cos x - 4\\sin x}\\)?", 15, "\\(15\\)", "The bottom ranges from \\(7 - 5 = 2\\) to \\(7 + 5 = 12\\). Biggest fraction: \\(\\frac{30}{2} = 15\\)."),
] } ],
sum: ["\\(a\\cos\\theta + b\\sin\\theta\\) is a single wave of height \\(R = \\sqrt{a^2 + b^2}\\).", "Expand the form you're given and match coefficients; then \\(\\tan\\alpha\\) is the sine line ÷ the cosine line.", "To solve: one wave, changed interval, list, undo the shift.", "Maximum \\(R\\), minimum \\(-R\\). Set the bracket to find where.", "For a fraction, the biggest value comes from the smallest (positive) bottom."] },

"ma-p3-exp.0": { mins: 25,
goal: "explain what is special about \\(e\\), sketch \\(e^x\\) and \\(\\ln x\\) and their transformations, and solve equations with them.",
know: ["Exponential graphs \\(y = a^x\\).", "The laws of logs, and solving hidden quadratics.", "Inverse functions as reflections in \\(y = x\\)."],
parts: [
{ h: "Why e?", b: [
P("Every curve \\(y = a^x\\) has a gradient that is **proportional to its height**: the more there is, the faster it grows. For \\(2^x\\) the gradient is about 0.69 times the height; for \\(3^x\\) about 1.10 times. Somewhere between 2 and 3 there's a base where the gradient **equals** the height. That base is \\(e = 2.718\\ldots\\)"),
P("So \\(e^x\\) is the function that is its own gradient. Anything that grows or shrinks at a rate proportional to its size (bacteria, money, radioactive atoms, cooling tea) is described by \\(e\\)."),
K("Two inverse functions", ["\\(y = e^x\\): through \\((0, 1)\\), always positive, asymptote \\(y = 0\\).", "\\(\\ln x\\) means \\(\\log_e x\\), the inverse of \\(e^x\\): through \\((1, 0)\\), only for \\(x > 0\\), asymptote \\(x = 0\\).", "\\(e^{\\ln x} = x\\) and \\(\\ln(e^x) = x\\): each undoes the other."]),
G("Graphs of y = e to the x and y = ln x, reflections in y = x", "y = eˣ and y = ln x are mirror images in the line y = x.", { x: [-3, 4], y: [-3, 4], w: 340, eq: 1, c: [[Math.exp, "c1"], [Math.log, "c2", 0.04, 4], [x => x, "c3 dash"]], p: [[0, 1, "1", -8, -4], [1, 0, "1", 4, 18]], t: [[0.5, 3.3, "y = eˣ", "a1"], [3.2, 0.65, "y = ln x", "a2"]] }),
N("Simplify \\(e^{2\\ln 3}\\).", 9, "\\(9\\)", "\\(2\\ln 3 = \\ln 9\\), and \\(e^{\\ln 9} = 9\\). It isn't \\(2 \\times 3\\)."),
] },
{ h: "Transformed curves", b: [
P("For \\(y = Ae^{kx} + c\\), find three things: the asymptote (\\(y = c\\), because the exponential part shrinks to 0 at one end), the \\(y\\)-intercept (put \\(x = 0\\); remember \\(e^0 = 1\\)), and any \\(x\\)-intercept (put \\(y = 0\\))."),
X("Exam", "For \\(y = 4 - e^{2x}\\), find the asymptote and the exact coordinates of the points where it crosses the axes.", ["As \\(x \\to -\\infty\\), \\(e^{2x} \\to 0\\), so the asymptote is \\(y = 4\\).", "\\(x = 0\\): \\(y = 4 - 1 = 3\\), so \\((0, 3)\\).", "\\(y = 0\\): \\(e^{2x} = 4\\), so \\(2x = \\ln 4 = 2\\ln 2\\) and \\(x = \\ln 2\\): \\((\\ln 2, 0)\\)."], "\\(y = 4\\); \\((0, 3)\\); \\((\\ln 2, 0)\\)"),
W("\\(e^0 = 0\\), so the \\(y\\)-intercept of \\(3e^{-x} + 2\\) is 2.", "\\(e^0 = 1\\), so it is 5.", "Anything (except 0) to the power 0 is 1."),
C("What is the domain of \\(y = \\ln(5 - 2x)\\)?", ["\\(x > 0\\)", "\\(x > 2.5\\)", "\\(x < 2.5\\)", "All \\(x\\)"], 2, "You can only take ln of a positive number: \\(5 - 2x > 0\\)."),
] },
{ h: "Solving equations", b: [
P("Get the \\(e\\) or the \\(\\ln\\) **on its own** first. Then apply the inverse to the whole of each side."),
X("Foundation", "Solve (a) \\(3e^{2x} - 5 = 16\\) (b) \\(\\ln(4x - 1) = 2\\), giving exact answers.", ["(a) \\(3e^{2x} = 21\\), \\(e^{2x} = 7\\), \\(2x = \\ln 7\\), \\(x = \\frac{1}{2}\\ln 7\\).", "(b) \\(4x - 1 = e^2\\), so \\(x = \\dfrac{e^2 + 1}{4}\\)."], "(a) \\(\\frac{1}{2}\\ln 7\\) (b) \\(\\frac{e^2 + 1}{4}\\)"),
W("\\(e^{2x} - 5e^x = -6\\), so take ln: \\(2x - 5x = \\ln(-6)\\).", "There's no rule for the ln of a sum. Treat it as a quadratic in \\(e^x\\).", "Only take logs when each side is a **single** term."),
X("Exam", "Solve \\(e^x + 10e^{-x} = 7\\), giving exact answers.", ["Multiply by \\(e^x\\) to clear the negative power: \\(e^{2x} + 10 = 7e^x\\).", "\\((e^x)^2 - 7e^x + 10 = 0\\), so \\((e^x - 2)(e^x - 5) = 0\\).", "\\(x = \\ln 2\\) or \\(x = \\ln 5\\)."], "\\(\\ln 2\\), \\(\\ln 5\\)"),
X("A*", "Solve \\(2\\ln x - \\ln(x + 4) = \\ln 2\\), giving your answer in exact form.", ["Combine: \\(\\ln\\dfrac{x^2}{x + 4} = \\ln 2\\).", "So \\(\\dfrac{x^2}{x + 4} = 2\\), which gives \\(x^2 - 2x - 8 = 0\\).", "\\((x - 4)(x + 2) = 0\\): \\(x = 4\\) or \\(x = -2\\).", "\\(\\ln x\\) needs \\(x > 0\\), so reject \\(-2\\).", "\\(x = 4\\). (Check: \\(\\frac{16}{8} = 2\\).)"], "\\(x = 4\\)"),
N("Solve \\(\\ln x + \\ln 3 = \\ln 24\\).", 8, "\\(8\\)", "\\(\\ln 3x = \\ln 24\\), so \\(3x = 24\\)."),
] } ],
sum: ["\\(e^x\\) is the function whose gradient equals its value.", "\\(\\ln x\\) is its inverse: \\(e^{\\ln x} = x\\), \\(\\ln e^x = x\\), and \\(\\ln x\\) needs \\(x > 0\\).", "\\(y = Ae^{kx} + c\\) has asymptote \\(y = c\\) and \\(y\\)-intercept \\(A + c\\).", "Isolate the exponential or the ln, then undo it.", "Several exponentials added: look for a quadratic in \\(e^x\\). Reject \\(e^x \\leq 0\\)."] },

"ma-p3-exp.1": { mins: 20,
goal: "turn a curve into a straight line with logs, and read the constants of a model from its gradient and intercept.",
know: ["The laws of logs.", "\\(y = mx + c\\).", "\\(\\log_{10} a = p\\) means \\(a = 10^p\\)."],
parts: [
{ h: "Why straighten a curve?", b: [
P("You have experimental data and think it follows \\(y = ax^n\\) or \\(y = kb^x\\). On ordinary axes both are curves, and it's hard to tell one curve from another by eye. But everyone can recognise a **straight line**. Logs turn these curves into lines, and the gradient and intercept then give you the constants."),
P("Take logs of \\(y = ax^n\\): \\(\\log y = \\log a + \\log x^n = \\log a + n\\log x\\). Compare with \\(Y = c + mX\\): plot \\(\\log y\\) against \\(\\log x\\), and the gradient is \\(n\\)."),
P("Take logs of \\(y = kb^x\\): \\(\\log y = \\log k + x\\log b\\). This time plot \\(\\log y\\) against \\(x\\) **itself**, and the gradient is \\(\\log b\\)."),
T(["", "\\(y = ax^n\\)", "\\(y = kb^x\\)"], ["Plot \\(\\log y\\) against", "\\(\\log x\\)", "\\(x\\)"], ["Gradient", "\\(n\\)", "\\(\\log b\\)"], ["Intercept", "\\(\\log a\\)", "\\(\\log k\\)"]),
C("A graph of \\(\\log y\\) against \\(x\\) is a straight line. Which model fits?", ["\\(y = ax^n\\)", "\\(y = a + bx\\)", "\\(y = a\\log x\\)", "\\(y = kb^x\\)"], 3, "Here \\(x\\) isn't logged, so \\(x\\) must have come down from a power: the exponential model."),
] },
{ h: "From the line to the model", b: [
P("The constants are hiding inside logs. Undo them at the end with the same base: \\(10^{\\ldots}\\) if the graph used \\(\\log_{10}\\), \\(e^{\\ldots}\\) if it used \\(\\ln\\)."),
X("Foundation", "A graph of \\(\\log_{10} y\\) against \\(\\log_{10} x\\) is a line through \\((1, 2.6)\\) and \\((3, 7.2)\\). Find \\(a\\) and \\(n\\) in \\(y = ax^n\\).", ["Gradient: \\(\\dfrac{7.2 - 2.6}{3 - 1} = 2.3\\), so \\(n = 2.3\\).", "Intercept: \\(2.6 = 2.3 \\times 1 + c\\), so \\(c = 0.3\\).", "\\(\\log_{10} a = 0.3\\), so \\(a = 10^{0.3} = 2.00\\).", "\\(y = 2.00x^{2.3}\\)."], "\\(a = 2.00\\), \\(n = 2.3\\)"),
W("The intercept is 0.3, so \\(a = 0.3\\).", "\\(\\log_{10} a = 0.3\\), so \\(a = 10^{0.3}\\).", "The vertical axis shows \\(\\log y\\), not \\(y\\). Everything you read from it is a log."),
X("Exam", "The value \\(V\\) (£) of a machine after \\(t\\) years is modelled by \\(V = ab^t\\). The graph of \\(\\log_{10} V\\) against \\(t\\) has gradient \\(-0.09\\) and intercept 4.2. Find \\(a\\) and \\(b\\) to 3 significant figures, interpret them, and find \\(V\\) when \\(t = 5\\).", ["\\(\\log_{10} V = \\log_{10} a + t\\log_{10} b\\).", "\\(a = 10^{4.2} = 15\\,848.9\\ldots = 15\\,800\\): the value when new, in pounds.", "\\(b = 10^{-0.09} = 0.8128\\ldots = 0.813\\): each year it keeps about 81.3% of its value, so it loses about 18.7%.", "\\(t = 5\\): \\(\\log_{10} V = 4.2 - 0.45 = 3.75\\), so \\(V = 10^{3.75} = £5620\\)."], "\\(a = 15\\,800\\), \\(b = 0.813\\); about £5620"),
N("\\(\\ln y = 1.2 + 0.5x\\) and \\(y = ke^{px}\\). Find \\(k\\), to 3 significant figures.", 3.3201, "\\(3.32\\)", "\\(k = e^{1.2} = 3.32\\). Natural log, so use \\(e\\).", 0.004),
] },
{ h: "Testing and using a model", b: [
P("A model is only as good as the data behind it. Inside the range of the data it's reasonable. Beyond it, be careful: real populations run out of food, and real machines still have scrap value."),
X("A*", "A graph of \\(\\ln P\\) against \\(t\\) is a line through \\((0, 3.4)\\) and \\((10, 4.9)\\), where \\(P\\) is the number of rabbits after \\(t\\) months. (a) Write \\(P\\) in the form \\(Ae^{kt}\\). (b) Find the rate of increase when \\(t = 10\\). (c) Explain why the model fails for large \\(t\\).", ["(a) Gradient \\(k = \\dfrac{4.9 - 3.4}{10} = 0.15\\). \\(A = e^{3.4} = 29.96\\ldots\\), about 30.0. \\(P = 30.0e^{0.15t}\\).", "(b) At \\(t = 10\\), \\(P = e^{4.9} = 134.3\\). The rate is \\(k \\times P = 0.15 \\times 134.3 = 20.1\\) rabbits per month.", "(c) It predicts unlimited growth, but food and space are limited."], "(a) \\(P = 30.0e^{0.15t}\\) (b) 20.1 per month (c) unlimited growth is impossible"),
C("\\(y = ax^n\\) and the line of \\(\\log y\\) against \\(\\log x\\) has a **negative** gradient. What does that tell you?", ["\\(a\\) is negative", "\\(n\\) is negative, so \\(y\\) falls as \\(x\\) increases", "\\(y\\) is negative", "The model is wrong"], 1, "The gradient is \\(n\\). \\(a\\) must be positive, since \\(\\log a\\) exists."),
] } ],
sum: ["\\(y = ax^n\\): plot \\(\\log y\\) against \\(\\log x\\); gradient \\(n\\), intercept \\(\\log a\\).", "\\(y = kb^x\\): plot \\(\\log y\\) against \\(x\\); gradient \\(\\log b\\), intercept \\(\\log k\\).", "Undo the log with the same base to get the constants.", "Finish by writing the model itself.", "Interpret constants in context, and be wary of predictions far beyond the data."] },

"ma-p3-calc.0": { mins: 20,
goal: "differentiate \\(e^{kx}\\), \\(a^x\\), \\(\\ln x\\), sine, cosine and tangent, and explain where the rules come from.",
know: ["Differentiating powers, tangents and normals.", "\\(e^x\\) is its own gradient.", "Radians."],
parts: [
{ h: "Exponentials and logs", b: [
P("\\(e^x\\) differentiates to itself. What about \\(e^{3x}\\)? It does everything three times as quickly, so it is three times as steep: \\(3e^{3x}\\)."),
P("For \\(a^x\\), write it with base \\(e\\): \\(a = e^{\\ln a}\\), so \\(a^x = e^{x\\ln a}\\), which differentiates to \\(\\ln a \\times a^x\\). That explains the \"0.69 times the height\" for \\(2^x\\): \\(\\ln 2 = 0.693\\)."),
P("For \\(y = \\ln x\\): turn it round, \\(x = e^y\\), so \\(\\frac{dx}{dy} = e^y = x\\). The gradient the other way up is \\(\\frac{dy}{dx} = \\frac{1}{x}\\)."),
K("Exponentials and logs", ["\\(e^{kx} \\to ke^{kx}\\)", "\\(a^{x} \\to a^x\\ln a\\), and \\(a^{kx} \\to ka^{kx}\\ln a\\)", "\\(\\ln x \\to \\dfrac{1}{x}\\), and \\(\\ln kx \\to \\dfrac{1}{x}\\) too"]),
W("\\(\\ln 5x\\) differentiates to \\(\\dfrac{5}{x}\\) or \\(\\dfrac{1}{5x}\\).", "\\(\\dfrac{1}{x}\\)", "\\(\\ln 5x = \\ln 5 + \\ln x\\), and \\(\\ln 5\\) is just a constant."),
W("\\(e^{3x}\\) differentiates to \\(3xe^{3x - 1}\\).", "\\(3e^{3x}\\)", "The power rule is for \\(x\\) to a **number**. Here \\(x\\) is in the power."),
N("Find the gradient of \\(y = 4e^{0.5x} + \\ln x\\) at \\(x = 2\\), to 3 significant figures.", 5.9366, "\\(5.94\\)", "\\(\\frac{dy}{dx} = 2e^{0.5x} + \\frac{1}{x}\\). At 2: \\(2e + 0.5 = 5.94\\).", 0.003),
] },
{ h: "Sine, cosine and tangent", b: [
P("Look at the sine graph. At \\(x = 0\\) it climbs with gradient 1. At the top the gradient is 0. Halfway down it falls with gradient \\(-1\\). Plot those gradients and you get 1, 0, \\(-1\\): the **cosine** curve. Cosine starts flat and heads down, so its gradient starts at 0 and goes negative: \\(-\\sin x\\)."),
K("Trig (x in radians)", ["\\(\\sin kx \\to k\\cos kx\\)", "\\(\\cos kx \\to -k\\sin kx\\)", "\\(\\tan kx \\to k\\sec^2 kx\\)"]),
P("Radians are essential. The gradient of \\(\\sin x\\) at 0 is 1 only if \\(x\\) is measured in radians. In degrees the curve is stretched out and the gradient there is about 0.017."),
X("Foundation", "Differentiate \\(y = 2\\sin 3x - 5\\cos 2x + \\tan x\\).", ["\\(2\\sin 3x \\to 6\\cos 3x\\).", "\\(-5\\cos 2x \\to -5 \\times (-2\\sin 2x) = +10\\sin 2x\\).", "\\(\\tan x \\to \\sec^2 x\\)."], "\\(6\\cos 3x + 10\\sin 2x + \\sec^2 x\\)"),
C("What is the derivative of \\(\\cos 4x\\)?", ["\\(-4\\sin 4x\\)", "\\(4\\sin 4x\\)", "\\(-\\sin 4x\\)", "\\(-4\\sin x\\)"], 0, "Bring down the 4, change to sine, and include the minus sign. The angle inside stays \\(4x\\)."),
] },
{ h: "Using them", b: [
P("Tangents, normals and stationary points work exactly as before. The new part is solving the equations: \\(e^{kx} = \\ldots\\) needs ln, and \\(a\\sin x = b\\cos x\\) becomes \\(\\tan x = \\ldots\\)"),
X("Exam", "Find the exact coordinates of the stationary point of \\(y = e^{2x} - 8x\\) and determine its nature.", ["\\(\\dfrac{dy}{dx} = 2e^{2x} - 8 = 0\\), so \\(e^{2x} = 4\\) and \\(x = \\frac{1}{2}\\ln 4 = \\ln 2\\).", "\\(y = e^{2\\ln 2} - 8\\ln 2 = 4 - 8\\ln 2\\).", "\\(\\dfrac{d^2y}{dx^2} = 4e^{2x} = 16 > 0\\): a minimum."], "Minimum \\((\\ln 2, 4 - 8\\ln 2)\\)"),
X("A*", "The curve \\(y = 3\\sin x + 4\\cos x\\) is defined for \\(0 \\leq x \\leq \\frac{\\pi}{2}\\). (a) Find the \\(x\\)-coordinate of its stationary point, to 3 significant figures. (b) Find the exact value of \\(y\\) there. (c) Find the equation of the normal at \\(x = 0\\).", ["(a) \\(\\dfrac{dy}{dx} = 3\\cos x - 4\\sin x = 0\\), so \\(\\tan x = \\frac{3}{4}\\) and \\(x = 0.644\\).", "(b) \\(\\tan x = \\frac{3}{4}\\) with \\(x\\) acute: \\(\\sin x = \\frac{3}{5}\\), \\(\\cos x = \\frac{4}{5}\\). \\(y = \\frac{9}{5} + \\frac{16}{5} = 5\\).", "(c) At \\(x = 0\\): \\(y = 4\\) and the gradient is 3, so the normal has gradient \\(-\\frac{1}{3}\\): \\(y = -\\frac{1}{3}x + 4\\)."], "(a) 0.644 (b) 5 (c) \\(y = 4 - \\frac{1}{3}x\\)"),
M("Find the exact gradient of \\(y = 3^x\\) at \\(x = 2\\), in terms of \\(\\ln 3\\).", 9.887510598, "\\(9\\ln(3)\\)", "\\(3^x\\ln 3\\) at \\(x = 2\\) is \\(9\\ln 3 = 9.89\\).", "for example 5ln(2)"),
] } ],
sum: ["\\(e^{kx} \\to ke^{kx}\\), \\(a^x \\to a^x\\ln a\\), \\(\\ln kx \\to \\frac{1}{x}\\).", "\\(\\sin \\to \\cos\\), \\(\\cos \\to -\\sin\\), \\(\\tan \\to \\sec^2\\), each multiplied by \\(k\\) for \\(kx\\).", "Trig calculus only works in radians.", "The power rule is for \\(x^n\\), not for \\(e^x\\).", "\\(a\\sin x = b\\cos x\\) gives \\(\\tan x = \\frac{b}{a}\\)."] },

"ma-p3-calc.1": { mins: 30,
goal: "choose between the chain, product and quotient rules, use them accurately, and combine them in one question.",
know: ["Derivatives of powers, \\(e^{kx}\\), \\(\\ln x\\) and trig functions.", "Factorising expressions."],
parts: [
{ h: "Chain rule: a function inside a function", b: [
P("Cog A turns 3 times for every turn of cog B, and B turns 5 times for each turn of C. So A turns \\(3 \\times 5 = 15\\) times for each turn of C. Rates **multiply** along a chain. That's the chain rule: \\(\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\times \\dfrac{du}{dx}\\)."),
P("In practice: differentiate the **outside**, leaving the inside alone, then multiply by the derivative of the **inside**."),
X("Foundation", "Differentiate (a) \\((2x^3 - 1)^5\\) (b) \\(e^{x^2}\\) (c) \\(\\ln(x^2 + 3x)\\).", ["(a) Outside \\((\\ldots)^5\\), inside \\(2x^3 - 1\\): \\(5(2x^3 - 1)^4 \\times 6x^2 = 30x^2(2x^3 - 1)^4\\).", "(b) Outside \\(e^{(\\ldots)}\\): \\(e^{x^2} \\times 2x = 2xe^{x^2}\\).", "(c) Outside \\(\\ln(\\ldots)\\): \\(\\dfrac{1}{x^2 + 3x} \\times (2x + 3) = \\dfrac{2x + 3}{x^2 + 3x}\\)."], "\\(30x^2(2x^3 - 1)^4\\); \\(2xe^{x^2}\\); \\(\\dfrac{2x + 3}{x^2 + 3x}\\)"),
K("Useful chain rule results", ["\\([f(x)]^n \\to n[f(x)]^{n-1}f'(x)\\)", "\\(e^{f(x)} \\to f'(x)e^{f(x)}\\)", "\\(\\ln f(x) \\to \\dfrac{f'(x)}{f(x)}\\)", "\\(\\sin^n x\\) means \\((\\sin x)^n\\), so it gives \\(n\\sin^{n-1}x\\cos x\\)"]),
W("\\(\\sin^2 x\\) and \\(\\sin x^2\\) differentiate in the same way.", "\\(\\sin^2 x \\to 2\\sin x\\cos x\\), but \\(\\sin(x^2) \\to 2x\\cos(x^2)\\).", "Ask \"what's the last thing I'd do on a calculator?\" That's the outside. For \\(\\sin^2 x\\) it's squaring; for \\(\\sin(x^2)\\) it's the sine."),
N("Find the gradient of \\(y = (x^2 - 3)^4\\) at \\(x = 2\\).", 16, "\\(16\\)", "\\(4(x^2 - 3)^3 \\times 2x = 4 \\times 1 \\times 4 = 16\\)."),
] },
{ h: "Product rule", b: [
P("A rectangle has sides \\(u\\) and \\(v\\). If both grow a little, the area grows by a strip along one side (\\(u \\times\\) change in \\(v\\)) plus a strip along the other (\\(v \\times\\) change in \\(u\\)). The tiny corner is negligible. So \\((uv)' = uv' + vu'\\)."),
K("Product rule", ["\\(\\dfrac{d}{dx}(uv) = u\\dfrac{dv}{dx} + v\\dfrac{du}{dx}\\)"]),
W("\\((x^2e^x)' = 2x \\times e^x\\)", "\\(x^2e^x + 2xe^x\\)", "You can't just multiply the derivatives. Test with \\(x \\times x = x^2\\): the right answer is \\(2x\\), but \\(1 \\times 1 = 1\\)."),
X("Exam", "\\(y = x^2e^{-3x}\\). Find \\(\\dfrac{dy}{dx}\\) in factorised form, and the \\(x\\)-coordinates of the stationary points.", ["\\(u = x^2\\), \\(u' = 2x\\); \\(v = e^{-3x}\\), \\(v' = -3e^{-3x}\\).", "\\(\\dfrac{dy}{dx} = x^2(-3e^{-3x}) + 2xe^{-3x}\\)", "\\(= xe^{-3x}(2 - 3x)\\).", "\\(e^{-3x}\\) is never 0, so \\(x = 0\\) or \\(x = \\frac{2}{3}\\)."], "\\(xe^{-3x}(2 - 3x)\\); \\(x = 0, \\frac{2}{3}\\)"),
] },
{ h: "Quotient rule", b: [
K("Quotient rule", ["\\(\\dfrac{d}{dx}\\left(\\dfrac{u}{v}\\right) = \\dfrac{v\\dfrac{du}{dx} - u\\dfrac{dv}{dx}}{v^2}\\)", "The **bottom** goes first on top: \\(v\\) times \\(u'\\). The order matters because of the minus."]),
P("It's the product rule applied to \\(u \\times v^{-1}\\), tidied up. If you forget it, write the fraction as a product and use the product and chain rules instead: that's completely acceptable."),
X("Exam", "Find \\(\\dfrac{dy}{dx}\\) for \\(y = \\dfrac{3x + 1}{x^2 + 2}\\), and the exact \\(x\\)-coordinates of the stationary points.", ["\\(u = 3x + 1\\), \\(u' = 3\\); \\(v = x^2 + 2\\), \\(v' = 2x\\).", "\\(\\dfrac{dy}{dx} = \\dfrac{3(x^2 + 2) - 2x(3x + 1)}{(x^2 + 2)^2} = \\dfrac{6 - 2x - 3x^2}{(x^2 + 2)^2}\\).", "A fraction is 0 when its **top** is 0: \\(3x^2 + 2x - 6 = 0\\).", "\\(x = \\dfrac{-2 \\pm \\sqrt{4 + 72}}{6} = \\dfrac{-1 \\pm \\sqrt{19}}{3}\\)."], "\\(\\dfrac{6 - 2x - 3x^2}{(x^2 + 2)^2}\\); \\(x = \\dfrac{-1 \\pm \\sqrt{19}}{3}\\)"),
C("Which rule would you use first for \\(y = \\sqrt{x^2 + 9}\\)?", ["Product rule", "Quotient rule", "Chain rule", "The power rule on each term"], 2, "It's \\((x^2 + 9)^{\\frac{1}{2}}\\): a function inside a function. You can't take the root of each term."),
] },
{ h: "Rules inside rules", b: [
P("Decide on the outermost structure first. \"Is this, as a whole, a product, a quotient, or a function of something?\" Then use the other rules for the pieces."),
X("A*", "\\(f(x) = x\\sqrt{5 - 2x}\\), \\(x < \\frac{5}{2}\\). (a) Show that \\(f'(x) = \\dfrac{5 - 3x}{\\sqrt{5 - 2x}}\\). (b) Find the exact maximum value of \\(f(x)\\).", ["(a) A product overall: \\(u = x\\), \\(v = (5 - 2x)^{\\frac{1}{2}}\\).", "\\(v' = \\frac{1}{2}(5 - 2x)^{-\\frac{1}{2}} \\times (-2) = -(5 - 2x)^{-\\frac{1}{2}}\\) (chain rule).", "\\(f'(x) = (5 - 2x)^{\\frac{1}{2}} - x(5 - 2x)^{-\\frac{1}{2}}\\)", "Common denominator: \\(\\dfrac{(5 - 2x) - x}{\\sqrt{5 - 2x}} = \\dfrac{5 - 3x}{\\sqrt{5 - 2x}}\\).", "(b) \\(f'(x) = 0\\) at \\(x = \\frac{5}{3}\\). \\(f = \\frac{5}{3}\\sqrt{5 - \\frac{10}{3}} = \\frac{5}{3}\\sqrt{\\frac{5}{3}} = \\dfrac{5\\sqrt{15}}{9}\\).", "It's a maximum because \\(f'\\) is positive just before \\(\\frac{5}{3}\\) and negative just after."], "(b) \\(\\dfrac{5\\sqrt{15}}{9}\\)"),
N("\\(y = x\\ln x\\). Find \\(\\dfrac{dy}{dx}\\) at \\(x = 1\\).", 1, "\\(1\\)", "\\(x \\times \\frac{1}{x} + \\ln x = 1 + \\ln x\\), which is 1 at \\(x = 1\\)."),
] } ],
sum: ["Chain: derivative of the outside (inside left alone) × derivative of the inside.", "Product: \\(uv' + vu'\\). Quotient: \\(\\frac{vu' - uv'}{v^2}\\), bottom first.", "Write \\(u, u', v, v'\\) down before substituting.", "Factorise before solving \\(\\frac{dy}{dx} = 0\\); a fraction is 0 when its top is 0.", "Choose the rule for the outermost structure first."] },

"ma-p3-calc.2": { mins: 20,
goal: "differentiate when \\(x\\) is given in terms of \\(y\\), and use exponential models of growth and decay, including rates.",
know: ["The chain rule.", "Solving equations with \\(e\\) and \\(\\ln\\).", "\\(1 + \\tan^2\\theta = \\sec^2\\theta\\)."],
parts: [
{ h: "Turning the gradient over", b: [
P("If \\(y\\) goes up 3 for each 1 in \\(x\\), then \\(x\\) goes up \\(\\frac{1}{3}\\) for each 1 in \\(y\\). So \\(\\dfrac{dy}{dx} = \\dfrac{1}{dx/dy}\\). That lets you differentiate functions you only know backwards."),
X("Foundation", "\\(x = y^3 + 2y\\). Find \\(\\dfrac{dy}{dx}\\) at the point where \\(y = 1\\).", ["Differentiate with respect to \\(y\\): \\(\\dfrac{dx}{dy} = 3y^2 + 2\\).", "\\(\\dfrac{dy}{dx} = \\dfrac{1}{3y^2 + 2}\\). At \\(y = 1\\): \\(\\frac{1}{5}\\)."], "\\(\\frac{1}{5}\\)"),
X("Exam", "\\(x = \\tan y\\). Show that \\(\\dfrac{dy}{dx} = \\dfrac{1}{1 + x^2}\\).", ["\\(\\dfrac{dx}{dy} = \\sec^2 y\\).", "\\(\\dfrac{dy}{dx} = \\dfrac{1}{\\sec^2 y} = \\dfrac{1}{1 + \\tan^2 y}\\).", "But \\(\\tan y = x\\), so \\(\\dfrac{dy}{dx} = \\dfrac{1}{1 + x^2}\\).", "You've just found the derivative of \\(\\arctan x\\)."], "As required"),
W("\\(\\dfrac{dy}{dx} = \\dfrac{1}{3y^2} + \\dfrac{1}{2}\\)", "Turn over the **whole** expression: \\(\\dfrac{1}{3y^2 + 2}\\).", "\\(\\frac{1}{3 + 2}\\) isn't \\(\\frac{1}{3} + \\frac{1}{2}\\)."),
N("\\(x = e^{2y}\\). Find \\(\\dfrac{dy}{dx}\\) when \\(x = 5\\).", 0.1, "\\(0.1\\)", "\\(\\frac{dx}{dy} = 2e^{2y} = 2x\\), so \\(\\frac{dy}{dx} = \\frac{1}{2x} = 0.1\\).", 0.001),
] },
{ h: "Growth and decay", b: [
P("In \\(N = Ae^{kt}\\), \\(A\\) is the amount at the start, because \\(e^0 = 1\\). If \\(k > 0\\) it grows, if \\(k < 0\\) it decays. The rate of change is \\(\\dfrac{dN}{dt} = kAe^{kt} = kN\\): **proportional to the amount that's there**. That's why this model turns up everywhere."),
K("Reading the question", ["\"How many / how much\" → the value of \\(N\\).", "\"At what rate\", \"how fast\" → \\(\\dfrac{dN}{dt}\\).", "\"Decreasing at a rate of 5\" → \\(\\dfrac{dN}{dt} = -5\\)."]),
X("Exam", "The mass of a radioactive sample is \\(m = 80e^{-0.05t}\\) grams after \\(t\\) years. Find (a) the half-life (b) the rate at which the mass is decreasing when \\(t = 20\\).", ["(a) Half of 80: \\(40 = 80e^{-0.05t}\\), so \\(e^{-0.05t} = \\frac{1}{2}\\).", "\\(-0.05t = \\ln\\frac{1}{2} = -\\ln 2\\), so \\(t = \\dfrac{\\ln 2}{0.05} = 13.9\\) years.", "(b) \\(\\dfrac{dm}{dt} = -4e^{-0.05t}\\). At \\(t = 20\\): \\(-4e^{-1} = -1.47\\).", "The mass is **decreasing at 1.47 g per year**. (The word \"decreasing\" replaces the minus sign.)"], "13.9 years; 1.47 g per year"),
W("\\(\\ln(80e^{-0.05t}) = 80 \\times (-0.05t)\\)", "Divide by 80 first. Or \\(\\ln 80 - 0.05t\\).", "The log of a product is a sum. Isolating the exponential avoids the problem."),
C("\\(N = 500e^{0.2t}\\). What is the rate of growth when \\(N = 1000\\)?", ["\\(1000\\)", "\\(100\\)", "\\(500\\)", "\\(200\\)"], 3, "\\(\\frac{dN}{dt} = 0.2N = 200\\). You don't need to find \\(t\\)."),
] },
{ h: "Models that level off", b: [
P("Hot tea doesn't cool to 0 °C; it cools to room temperature. Add a constant: \\(T = 20 + 65e^{-0.1t}\\). As \\(t\\) grows the exponential part dies away and \\(T\\) approaches 20."),
X("A*", "The temperature of an oven, \\(T\\) °C, \\(t\\) minutes after it is switched on, is \\(T = 230 - Be^{-kt}\\). It starts at 20 °C and reaches 125 °C after 6 minutes. (a) Find \\(B\\) and \\(k\\) exactly. (b) Find how long it takes to reach 200 °C. (c) Show that \\(\\dfrac{dT}{dt} = k(230 - T)\\), and explain what this says.", ["(a) \\(t = 0\\): \\(20 = 230 - B\\), so \\(B = 210\\).", "\\(125 = 230 - 210e^{-6k}\\), so \\(e^{-6k} = \\frac{105}{210} = \\frac{1}{2}\\) and \\(k = \\frac{1}{6}\\ln 2\\).", "(b) \\(200 = 230 - 210e^{-kt}\\): \\(e^{-kt} = \\frac{1}{7}\\), so \\(t = \\dfrac{\\ln 7}{k} = \\dfrac{6\\ln 7}{\\ln 2} = 16.8\\) minutes.", "(c) \\(\\dfrac{dT}{dt} = kBe^{-kt}\\), and \\(Be^{-kt} = 230 - T\\), so \\(\\dfrac{dT}{dt} = k(230 - T)\\).", "The oven heats quickly when it's far below 230 °C and more and more slowly as it gets close."], "(a) \\(B = 210\\), \\(k = \\frac{1}{6}\\ln 2\\) (b) 16.8 minutes"),
N("\\(P = 400 - 150e^{-0.3t}\\). What value does \\(P\\) approach in the long run?", 400, "\\(400\\)", "\\(e^{-0.3t} \\to 0\\) as \\(t\\) increases, so \\(P \\to 400\\)."),
] } ],
sum: ["\\(\\frac{dy}{dx} = \\frac{1}{dx/dy}\\): turn over the whole expression.", "\\(N = Ae^{kt}\\): \\(A\\) is the starting value, and \\(\\frac{dN}{dt} = kN\\).", "Isolate the exponential before taking ln.", "Value or rate? Read the question again.", "\\(T = c + Be^{-kt}\\) approaches \\(c\\) in the long run."] },

"ma-p3-calc.3": { mins: 20,
goal: "integrate \\(e^{kx}\\), \\(\\frac{1}{x}\\), \\(\\frac{1}{ax + b}\\) and trig functions, and give exact values for definite integrals.",
know: ["Their derivatives.", "Definite integrals.", "Log laws."],
parts: [
{ h: "Reverse each derivative", b: [
P("Since \\(e^{3x}\\) differentiates to \\(3e^{3x}\\), integrating \\(e^{3x}\\) must give a third of itself: \\(\\frac{1}{3}e^{3x}\\). Differentiating multiplies by \\(k\\); integrating **divides** by \\(k\\)."),
P("\\(\\displaystyle\\int\\frac{1}{x}\\,dx\\) was the gap in the power rule. Now you can fill it: \\(\\ln x\\) differentiates to \\(\\frac{1}{x}\\). We write \\(\\ln|x|\\) so that it also works for negative \\(x\\)."),
K("Standard integrals (add c)", ["\\(e^{kx} \\to \\dfrac{1}{k}e^{kx}\\)", "\\(\\dfrac{1}{x} \\to \\ln|x|\\)", "\\(\\sin kx \\to -\\dfrac{1}{k}\\cos kx\\), \\(\\quad\\cos kx \\to \\dfrac{1}{k}\\sin kx\\), \\(\\quad\\sec^2 kx \\to \\dfrac{1}{k}\\tan kx\\)"]),
W("\\(\\displaystyle\\int\\sin 2x\\,dx = 2\\cos 2x\\)", "\\(-\\frac{1}{2}\\cos 2x + c\\)", "Check by differentiating: \\(-\\frac{1}{2}\\cos 2x \\to +\\sin 2x\\). Correct. It takes five seconds."),
X("Foundation", "Find \\(\\displaystyle\\int\\left(6e^{-2x} + \\frac{4}{x} - 3\\cos 6x\\right)dx\\).", ["\\(6e^{-2x} \\to \\dfrac{6}{-2}e^{-2x} = -3e^{-2x}\\).", "\\(\\dfrac{4}{x} \\to 4\\ln|x|\\).", "\\(-3\\cos 6x \\to -\\frac{3}{6}\\sin 6x = -\\frac{1}{2}\\sin 6x\\)."], "\\(-3e^{-2x} + 4\\ln|x| - \\frac{1}{2}\\sin 6x + c\\)"),
C("Which is \\(\\displaystyle\\int\\frac{1}{x^2}\\,dx\\)?", ["\\(-\\dfrac{1}{x} + c\\)", "\\(\\ln x^2 + c\\)", "\\(\\dfrac{1}{2x} + c\\)", "\\(2\\ln|x| + c\\)"], 0, "It's \\(x^{-2}\\), so the ordinary power rule works: \\(\\frac{x^{-1}}{-1}\\). Only \\(x^{-1}\\) itself gives a log."),
] },
{ h: "When the inside is ax + b", b: [
P("The same idea works for **linear** insides. Integrate as usual and divide by the number in front of \\(x\\)."),
K("Linear inside", ["\\(\\displaystyle\\int\\frac{1}{ax + b}\\,dx = \\frac{1}{a}\\ln|ax + b| + c\\)", "\\(\\displaystyle\\int(ax + b)^n\\,dx = \\frac{(ax + b)^{n+1}}{a(n + 1)} + c\\)", "\\(\\displaystyle\\int e^{ax+b}\\,dx = \\frac{1}{a}e^{ax+b} + c\\)"]),
X("Exam", "Find the exact value of \\(\\displaystyle\\int_1^5 \\frac{6}{3x + 1}\\,dx\\), giving your answer in the form \\(a\\ln b\\).", ["\\(\\left[\\frac{6}{3}\\ln|3x + 1|\\right]_1^5 = \\big[2\\ln|3x + 1|\\big]_1^5\\)", "\\(= 2\\ln 16 - 2\\ln 4\\)", "\\(= 2\\ln\\frac{16}{4} = 2\\ln 4\\). (\\(= 4\\ln 2\\) is the same.)"], "\\(2\\ln 4\\) (or \\(4\\ln 2\\))"),
W("\\(2\\ln 16 - 2\\ln 4 = 2\\ln 12\\)", "\\(2\\ln\\frac{16}{4} = 2\\ln 4\\)", "Subtracting logs divides."),
N("Evaluate \\(\\displaystyle\\int_0^1 (2x + 1)^3\\,dx\\).", 10, "\\(10\\)", "\\(\\left[\\frac{(2x + 1)^4}{8}\\right]_0^1 = \\frac{81 - 1}{8} = 10\\)."),
] },
{ h: "Exact definite integrals", b: [
P("Keep everything exact: \\(e^0 = 1\\), \\(\\ln 1 = 0\\), and trig values from the special angles in radians. The commonest slip is to ignore a bottom limit of 0: \\(e^0\\) and \\(\\cos 0\\) are both 1, not 0."),
X("Exam", "Find the exact value of \\(\\displaystyle\\int_0^{\\frac{\\pi}{6}}(\\sin 3x + 4\\sec^2 2x)\\,dx\\).", ["\\(\\left[-\\frac{1}{3}\\cos 3x + 2\\tan 2x\\right]_0^{\\frac{\\pi}{6}}\\)", "Top: \\(-\\frac{1}{3}\\cos\\frac{\\pi}{2} + 2\\tan\\frac{\\pi}{3} = 0 + 2\\sqrt{3}\\).", "Bottom: \\(-\\frac{1}{3}\\cos 0 + 0 = -\\frac{1}{3}\\).", "\\(2\\sqrt{3} + \\frac{1}{3}\\)."], "\\(2\\sqrt{3} + \\frac{1}{3}\\)"),
X("A*", "The curve \\(y = \\dfrac{6}{x}\\) and the line \\(y = 7 - x\\) enclose a region. Find its exact area.", ["They meet where \\(\\frac{6}{x} = 7 - x\\): \\(x^2 - 7x + 6 = 0\\), so \\(x = 1\\) and \\(x = 6\\).", "Between them the line is on top (at \\(x = 2\\): 5 against 3).", "Area \\(= \\displaystyle\\int_1^6\\left(7 - x - \\frac{6}{x}\\right)dx = \\left[7x - \\tfrac{1}{2}x^2 - 6\\ln x\\right]_1^6\\).", "Top: \\(42 - 18 - 6\\ln 6\\). Bottom: \\(7 - \\frac{1}{2} - 0 = \\frac{13}{2}\\).", "Area \\(= \\frac{35}{2} - 6\\ln 6\\)."], "\\(\\frac{35}{2} - 6\\ln 6\\)"),
M("Find the exact value of \\(\\displaystyle\\int_0^{\\ln 3} e^{2x}\\,dx\\).", 4, "\\(4\\)", "\\(\\left[\\frac{1}{2}e^{2x}\\right]_0^{\\ln 3} = \\frac{1}{2}(9 - 1) = 4\\), because \\(e^{2\\ln 3} = 9\\) and \\(e^0 = 1\\).", "a number"),
] } ],
sum: ["Differentiating multiplies by \\(k\\); integrating divides by \\(k\\).", "\\(\\int\\frac{1}{x}\\,dx = \\ln|x| + c\\), but \\(\\int\\frac{1}{x^2}\\,dx = -\\frac{1}{x} + c\\).", "\\(\\int\\sin = -\\cos\\); \\(\\int\\cos = \\sin\\); \\(\\int\\sec^2 = \\tan\\).", "Linear inside: divide by the coefficient of \\(x\\).", "Bottom limit 0: \\(e^0 = 1\\) and \\(\\cos 0 = 1\\). Check by differentiating."] },

"ma-p3-calc.4": { mins: 25,
goal: "spot integrals that come from the chain rule, and use identities to integrate \\(\\sin^2 x\\), \\(\\cos^2 x\\) and \\(\\tan^2 x\\).",
know: ["The chain rule for \\([f(x)]^n\\), \\(e^{f(x)}\\) and \\(\\ln f(x)\\).", "Double angle formulae.", "\\(1 + \\tan^2 x = \\sec^2 x\\)."],
parts: [
{ h: "Is the top the derivative of the bottom?", b: [
P("The chain rule says \\(\\ln(x^2 + 4)\\) differentiates to \\(\\dfrac{2x}{x^2 + 4}\\). So whenever you meet a fraction whose top is the derivative of its bottom, the integral is the **ln of the bottom**. If the top is only a multiple of it, adjust by a constant."),
K("Recognise these", ["\\(\\displaystyle\\int\\frac{f'(x)}{f(x)}\\,dx = \\ln|f(x)| + c\\)", "\\(\\displaystyle\\int f'(x)[f(x)]^n\\,dx = \\frac{[f(x)]^{n+1}}{n + 1} + c\\)", "\\(\\displaystyle\\int f'(x)e^{f(x)}\\,dx = e^{f(x)} + c\\)"]),
X("Foundation", "Find \\(\\displaystyle\\int\\frac{5x}{x^2 + 7}\\,dx\\).", ["Derivative of the bottom: \\(2x\\). The top is \\(5x = \\frac{5}{2} \\times 2x\\).", "So the integral is \\(\\frac{5}{2}\\ln(x^2 + 7) + c\\).", "(No modulus needed: \\(x^2 + 7\\) is always positive.)"], "\\(\\frac{5}{2}\\ln(x^2 + 7) + c\\)"),
W("\\(\\displaystyle\\int\\frac{1}{x^2 + 7}\\,dx = \\ln(x^2 + 7) + c\\), or \\(\\dfrac{1}{2x}\\ln(x^2 + 7)\\)", "Neither. There's no \\(x\\) on top, so this method doesn't work here.", "You can only adjust by a **number**, never by something containing \\(x\\). Differentiate the suggestions to see them fail."),
C("Which of these is ready for the ln method?", ["\\(\\dfrac{x^2}{x^2 + 1}\\)", "\\(\\dfrac{1}{(x + 1)^2}\\)", "\\(\\dfrac{x}{\\sqrt{x^2 + 1}}\\)", "\\(\\dfrac{x^2}{x^3 + 1}\\)"], 3, "The derivative of \\(x^3 + 1\\) is \\(3x^2\\), a multiple of the top: \\(\\frac{1}{3}\\ln|x^3 + 1|\\). The third is a power, \\(x(x^2 + 1)^{-\\frac{1}{2}}\\)."),
] },
{ h: "The reverse chain rule", b: [
P("For a power or an exponential, **guess** something one step up, differentiate the guess, and compare. Then fix the constant."),
X("Exam", "Find (a) \\(\\displaystyle\\int x(3x^2 + 1)^5\\,dx\\) (b) \\(\\displaystyle\\int\\sin^4 x\\cos x\\,dx\\).", ["(a) Try \\((3x^2 + 1)^6\\). It differentiates to \\(6(3x^2 + 1)^5 \\times 6x = 36x(3x^2 + 1)^5\\).", "That's 36 times too big, so the answer is \\(\\frac{1}{36}(3x^2 + 1)^6 + c\\).", "(b) Try \\(\\sin^5 x\\): it differentiates to \\(5\\sin^4 x\\cos x\\). So \\(\\frac{1}{5}\\sin^5 x + c\\)."], "(a) \\(\\frac{1}{36}(3x^2 + 1)^6 + c\\) (b) \\(\\frac{1}{5}\\sin^5 x + c\\)"),
N("Evaluate \\(\\displaystyle\\int_0^1 2xe^{x^2}\\,dx\\), to 3 significant figures.", 1.71828, "\\(1.72\\)", "\\(\\left[e^{x^2}\\right]_0^1 = e - 1 = 1.72\\).", 0.003),
P("\\(\\displaystyle\\int\\tan x\\,dx\\) is one of these in disguise: \\(\\dfrac{\\sin x}{\\cos x}\\) has (minus) the derivative of the bottom on top, so it is \\(-\\ln|\\cos x| + c = \\ln|\\sec x| + c\\)."),
] },
{ h: "Squares of trig functions", b: [
P("\\(\\sin^2 x\\) has no \\(\\cos x\\) beside it, so the reverse chain rule doesn't work. Rewrite it with no squares, using \\(\\cos 2x\\)."),
K("Rewrite, then integrate", ["\\(\\sin^2 x = \\frac{1}{2}(1 - \\cos 2x)\\)", "\\(\\cos^2 x = \\frac{1}{2}(1 + \\cos 2x)\\)", "\\(\\tan^2 x = \\sec^2 x - 1\\)", "\\(\\sin x\\cos x = \\frac{1}{2}\\sin 2x\\)"]),
W("\\(\\displaystyle\\int\\sin^2 x\\,dx = \\frac{1}{3}\\sin^3 x + c\\)", "\\(\\frac{1}{2}x - \\frac{1}{4}\\sin 2x + c\\)", "Differentiate \\(\\frac{1}{3}\\sin^3 x\\): the chain rule gives an extra \\(\\cos x\\)."),
X("Exam", "Find the exact value of \\(\\displaystyle\\int_0^{\\frac{\\pi}{4}}\\cos^2 x\\,dx\\).", ["\\(\\displaystyle\\int_0^{\\frac{\\pi}{4}}\\frac{1}{2}(1 + \\cos 2x)\\,dx = \\left[\\frac{1}{2}x + \\frac{1}{4}\\sin 2x\\right]_0^{\\frac{\\pi}{4}}\\)", "Top: \\(\\frac{\\pi}{8} + \\frac{1}{4}\\sin\\frac{\\pi}{2} = \\frac{\\pi}{8} + \\frac{1}{4}\\). Bottom: 0.", "\\(\\dfrac{\\pi + 2}{8}\\)."], "\\(\\dfrac{\\pi + 2}{8}\\)"),
X("A*", "Find the exact value of \\(\\displaystyle\\int_0^{\\frac{\\pi}{6}}(2\\cos x + \\sec x)^2\\,dx\\).", ["Expand: \\(4\\cos^2 x + 4\\cos x\\sec x + \\sec^2 x\\), and \\(\\cos x\\sec x = 1\\).", "\\(4\\cos^2 x = 2(1 + \\cos 2x)\\), so the integrand is \\(6 + 2\\cos 2x + \\sec^2 x\\).", "\\(\\big[6x + \\sin 2x + \\tan x\\big]_0^{\\frac{\\pi}{6}}\\)", "\\(= \\pi + \\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{3}}{3} = \\pi + \\dfrac{5\\sqrt{3}}{6}\\)."], "\\(\\pi + \\dfrac{5\\sqrt{3}}{6}\\)"),
C("How would you start \\(\\displaystyle\\int\\tan^2 5x\\,dx\\)?", ["\\(\\frac{1}{3}\\tan^3 5x\\)", "Write it as \\(\\sec^2 5x - 1\\)", "Write it as \\(1 - \\sec^2 5x\\)", "\\(\\ln|\\sec 5x|\\)"], 1, "Then it's \\(\\frac{1}{5}\\tan 5x - x + c\\)."),
] } ],
sum: ["Top is a multiple of the derivative of the bottom: ln of the bottom.", "Reverse chain: guess, differentiate, adjust by a **number**.", "\\(\\sin^2 x\\) and \\(\\cos^2 x\\): use \\(\\cos 2x\\). \\(\\tan^2 x = \\sec^2 x - 1\\).", "\\(\\int\\tan x\\,dx = \\ln|\\sec x| + c\\).", "Differentiate your answer to check."] },

"ma-p3-calc.5": { mins: 20,
goal: "show that an equation has a root in an interval, use an iteration formula accurately, and prove a root to a given accuracy.",
know: ["Substituting into functions.", "Using the ANS key on your calculator.", "Rearranging equations."],
parts: [
{ h: "Trapping a root", b: [
P("Most equations, such as \\(x^3 + x = 5\\), have no neat solution. But we can trap one. If a **continuous** (unbroken) curve is below the axis at \\(x = 1\\) and above it at \\(x = 2\\), it must cross somewhere between."),
K("Change of sign: three things to write", ["1. The **values** at both ends, with their signs.", "2. \"There is a change of sign **and** the function is continuous …\"", "3. \"… so there is a root in the interval.\""]),
X("Foundation", "Show that \\(x^3 + x - 5 = 0\\) has a root between 1.5 and 1.6.", ["Let \\(f(x) = x^3 + x - 5\\).", "\\(f(1.5) = -0.125 < 0\\) and \\(f(1.6) = 0.696 > 0\\).", "There is a change of sign and \\(f\\) is continuous, so there is a root between 1.5 and 1.6."], "Sign change + continuous = root"),
W("A change of sign always means there's a root.", "Only if the function is **continuous** there.", "\\(\\frac{1}{x}\\) is \\(-1\\) at \\(x = -1\\) and 1 at \\(x = 1\\), but it's never 0. The sign flips across the asymptote."),
C("\\(f(2) > 0\\) and \\(f(3) > 0\\). Which is true?", ["There's no root between 2 and 3", "There's exactly one root", "\\(f\\) isn't continuous", "There might still be roots between 2 and 3"], 3, "The curve could dip below and come back (two roots) or just touch the axis. No sign change proves nothing."),
] },
{ h: "Iteration: homing in", b: [
P("Rearrange \\(f(x) = 0\\) into \\(x = g(x)\\). Start with a guess, put it into \\(g\\), and feed the answer back in again and again: \\(x_{n+1} = g(x_n)\\). If the values settle down, they have settled on a number that \\(g\\) doesn't change, so \\(x = g(x)\\): a root."),
X("Exam", "(a) Show that \\(x^3 + x - 5 = 0\\) can be written as \\(x = \\sqrt[3]{5 - x}\\). (b) Use \\(x_{n+1} = \\sqrt[3]{5 - x_n}\\) with \\(x_0 = 1.5\\) to find \\(x_1\\), \\(x_2\\), \\(x_3\\) to 4 decimal places.", ["(a) \\(x^3 = 5 - x\\), then take the cube root of both sides.", "(b) \\(x_1 = \\sqrt[3]{3.5} = 1.5183\\)", "\\(x_2 = \\sqrt[3]{5 - x_1} = 1.5156\\) (use the full value of \\(x_1\\) from ANS)", "\\(x_3 = 1.5160\\)"], "1.5183, 1.5156, 1.5160"),
P("On the calculator: type 1.5 and press =. Then type the formula with ANS in place of \\(x\\), and keep pressing =."),
W("Use the rounded 1.5183 for the next step.", "Keep the full value in ANS and round only what you write down.", "Rounding errors feed into every later step."),
N("\\(x_{n+1} = \\ln(x_n + 4)\\) with \\(x_0 = 2\\). Find \\(x_2\\), to 3 decimal places.", 1.7564, "\\(1.756\\)", "\\(x_1 = \\ln 6 = 1.7918\\), \\(x_2 = \\ln 5.7918 = 1.756\\).", 0.0005),
] },
{ h: "Proving the accuracy", b: [
P("Two iterates that agree to 3 decimal places don't **prove** the root to 3 decimal places. To prove \"\\(\\alpha = 1.516\\) to 3 decimal places\", show that it lies between 1.5155 and 1.5165, the numbers that round to 1.516, using a change of sign."),
X("A*", "\\(f(x) = x^3 + x - 5\\). (a) Show that the root \\(\\alpha\\) is 1.516, correct to 3 decimal places. (b) The iteration \\(x_{n+1} = 5 - x_n^3\\) comes from the same equation. Use \\(x_0 = 1.5\\) to show what happens, and comment.", ["(a) \\(f(1.5155) = -0.0037\\ldots < 0\\) and \\(f(1.5165) = 0.0040\\ldots > 0\\).", "Change of sign and \\(f\\) is continuous, so \\(1.5155 < \\alpha < 1.5165\\), which means \\(\\alpha = 1.516\\) to 3 decimal places.", "(b) \\(x_1 = 1.625\\), \\(x_2 = 0.709\\), \\(x_3 = 4.64\\), \\(x_4 = -95.1\\).", "The values move further and further away: this rearrangement **diverges**. Not every rearrangement works, which is why the question gives you one."], "(a) sign change between 1.5155 and 1.5165 (b) it diverges"),
C("To prove that a root is 0.74 to 2 decimal places, which interval should you test?", ["0.73 to 0.75", "0.735 to 0.745", "0.7 to 0.8", "0.739 to 0.741"], 1, "Those are the boundaries of what rounds to 0.74. 0.73 to 0.75 is too wide to prove it."),
N("An iteration settles to \\(x = \\sqrt{2x + 3}\\). Solve this exactly to find the limit.", 3, "\\(3\\)", "At the limit, \\(x^2 = 2x + 3\\), so \\((x - 3)(x + 1) = 0\\). The square root is positive, so \\(x = 3\\)."),
] } ],
sum: ["Root in an interval: show values, say \"change of sign\" and \"continuous\", conclude.", "A sign change across an asymptote isn't a root; no sign change doesn't mean no root.", "Iteration: \\(x_{n+1} = g(x_n)\\), using full values with ANS.", "To prove accuracy, test the rounding boundaries.", "Use radians if the function has trig in it. Some rearrangements diverge."] },
});
})();
