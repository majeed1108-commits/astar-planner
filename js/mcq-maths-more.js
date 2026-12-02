/* ==========================================================================
   MORE MULTIPLE-CHOICE QUESTIONS: MATHS AND FURTHER MATHS (v6.4)
   One more question per lesson. The IAL Maths papers have no multiple choice,
   so these are quick checks of a method or a common slip, not exam practice.
   Every answer was recomputed independently (verify/maths_mcq_calcs_more.py).
   AI-written; not checked by a teacher.
   ========================================================================== */
var MCQ_MORE = typeof MCQ_MORE !== "undefined" ? MCQ_MORE : {};
(() => {
const M = (id, ...qs) => { (MCQ_MORE[id] = MCQ_MORE[id] || []).push(...qs); };

M("ma-p1-alg.0",
  ["Which is \\(\\left(\\frac{8}{27}\\right)^{-\\frac{2}{3}}\\)?",
    ["\\(-\\dfrac{4}{9}\\)", "\\(\\dfrac{4}{9}\\)", "\\(\\dfrac{9}{4}\\)", "\\(\\dfrac{3}{2}\\)"], 2,
    "The negative power flips the fraction: \\(\\left(\\frac{27}{8}\\right)^{\\frac{2}{3}}\\). The cube root is \\(\\frac{3}{2}\\), and squaring gives \\(\\frac{9}{4}\\). \\(\\frac{4}{9}\\) ignores the minus sign, and a negative power never makes the answer negative."]);

M("ma-p1-alg.1",
  ["Which is \\(\\dfrac{6}{\\sqrt{3} - 1}\\) with a rational denominator?",
    ["\\(6\\sqrt{3} + 6\\)", "\\(3\\sqrt{3} - 3\\)", "\\(\\dfrac{6\\sqrt{3} + 6}{4}\\)", "\\(3\\sqrt{3} + 3\\)"], 3,
    "Multiply top and bottom by \\(\\sqrt{3} + 1\\): the denominator becomes \\(3 - 1 = 2\\), so the answer is \\(\\frac{6(\\sqrt{3} + 1)}{2} = 3\\sqrt{3} + 3\\). Forgetting to divide by 2 gives \\(6\\sqrt{3} + 6\\)."]);

M("ma-p1-alg.2",
  ["\\(x^2 + kx + 9 = 0\\) has no real roots. Which describes k?",
    ["\\(-3 < k < 3\\)", "\\(-6 < k < 6\\)", "\\(k < 6\\)", "\\(k < -6\\) or \\(k > 6\\)"], 1,
    "No real roots means \\(b^2 - 4ac < 0\\): \\(k^2 - 36 < 0\\), so \\(-6 < k < 6\\). \\(k < -6\\) or \\(k > 6\\) is the condition for two distinct real roots."]);

M("ma-p1-alg.3",
  ["\\(y = 2x^2 + 12x + 5\\). What are the coordinates of the turning point?",
    ["\\((-6, 5)\\)", "\\((-3, 5)\\)", "\\((3, -13)\\)", "\\((-3, -13)\\)"], 3,
    "\\(2(x^2 + 6x) + 5 = 2(x + 3)^2 - 18 + 5 = 2(x + 3)^2 - 13\\), so the minimum is at \\((-3, -13)\\). The sign of the x-coordinate is the opposite of the number in the bracket."]);

M("ma-p1-alg.4",
  ["The line \\(y = x + k\\) is a tangent to \\(y = x^2 + 3x\\). What is k?",
    ["\\(0\\)", "\\(-1\\)", "\\(-4\\)", "\\(1\\)"], 1,
    "\\(x^2 + 3x = x + k \\Rightarrow x^2 + 2x - k = 0\\). A tangent gives a repeated root, so \\(4 + 4k = 0\\) and \\(k = -1\\). Setting the discriminant > 0 instead finds lines that cut the curve twice."]);

M("ma-p1-alg.5",
  ["Solve \\(x^2 - x - 12 > 0\\).",
    ["\\(x < -4\\) or \\(x > 3\\)", "\\(x > 4\\)", "\\(-3 < x < 4\\)", "\\(x < -3\\) or \\(x > 4\\)"], 3,
    "\\((x - 4)(x + 3) > 0\\). The parabola is above the x-axis outside its roots, so \\(x < -3\\) or \\(x > 4\\). \\(-3 < x < 4\\) is where it is below the axis."]);

M("ma-p1-alg.6",
  ["\\((x + 2)(x - 3)(x + 1)\\) is expanded. What is the coefficient of x?",
    ["\\(-6\\)", "\\(-5\\)", "\\(1\\)", "\\(-7\\)"], 3,
    "\\((x + 2)(x - 3) = x^2 - x - 6\\). Multiplying by \\((x + 1)\\): \\(x^3 + x^2 - x^2 - x - 6x - 6 = x^3 - 7x - 6\\). The x-coefficient is −7; −6 is the constant term."]);

M("ma-p1-alg.7",
  ["Where does \\(y = (x - 2)^2(x + 1)\\) meet the x-axis?",
    ["It crosses at \\(x = 2\\) only", "It crosses at \\(x = 2\\) and touches at \\(x = -1\\)", "It crosses at \\(x = -2\\) and \\(x = 1\\)", "It touches at \\(x = 2\\) and crosses at \\(x = -1\\)"], 3,
    "A squared factor gives a repeated root, so the curve touches the axis at \\(x = 2\\). The single factor \\((x + 1)\\) gives a crossing at \\(x = -1\\). The signs in the brackets are the opposite of the roots."]);

M("ma-p1-alg.8",
  ["Which transformation maps \\(y = f(x)\\) to \\(y = f(2x)\\)?",
    ["A translation of 2 to the left", "A stretch parallel to the x-axis, scale factor \\(\\dfrac{1}{2}\\)", "A stretch parallel to the y-axis, scale factor 2", "A stretch parallel to the x-axis, scale factor 2"], 1,
    "A change inside the bracket acts on x and does the opposite of what it looks like: \\(f(2x)\\) squashes the graph towards the y-axis by a factor of \\(\\frac{1}{2}\\). \\(2f(x)\\) would be the y-stretch, scale factor 2."]);

M("ma-p1-geo.0",
  ["What is the equation of the line through \\((2, -1)\\) with gradient 3?",
    ["\\(y = 3x + 5\\)", "\\(y = 3x - 1\\)", "\\(y = 3x - 5\\)", "\\(y = 3x - 7\\)"], 3,
    "\\(y + 1 = 3(x - 2)\\), so \\(y = 3x - 7\\). Check: at \\(x = 2\\), \\(y = 6 - 7 = -1\\). Using \\(y - 1\\) instead of \\(y + 1\\) gives \\(y = 3x - 5\\)."]);

M("ma-p1-geo.1",
  ["A triangle has sides 7 cm and 10 cm with an included angle of 30°. What is its area?",
    ["30.3 cm²", "35 cm²", "17.5 cm²", "8.75 cm²"], 2,
    "Area = \\(\\frac{1}{2}ab\\sin C = \\frac{1}{2} \\times 7 \\times 10 \\times \\sin 30° = 17.5\\) cm². 35 cm² forgets the half, and 30.3 cm² uses cos instead of sin."]);

M("ma-p1-geo.2",
  ["A sector has radius 6 cm and angle 1.2 radians. What is its area?",
    ["21.6 cm²", "3.6 cm²", "43.2 cm²", "7.2 cm²"], 0,
    "Area = \\(\\frac{1}{2}r^2\\theta = \\frac{1}{2} \\times 36 \\times 1.2 = 21.6\\) cm². 7.2 cm is the arc length \\(r\\theta\\), and 43.2 forgets the half."]);

M("ma-p1-geo.3",
  ["What is the period of \\(y = \\tan 3x\\), in degrees?",
    ["60°", "120°", "540°", "180°"], 0,
    "tan x repeats every 180°, and multiplying x by 3 divides the period by 3: \\(180° \\div 3 = 60°\\). 120° wrongly starts from a period of 360°, which is the period of sin and cos."]);

M("ma-p1-calc.0",
  ["Differentiating from first principles, which limit gives the derivative of \\(x^2\\)?",
    ["\\(\\displaystyle\\lim_{h \\to 0} \\dfrac{(x + h)^2 - x^2}{h}\\)", "\\(\\displaystyle\\lim_{h \\to 0} \\dfrac{(x + h)^2 - x^2}{x}\\)", "\\(\\displaystyle\\lim_{h \\to 0} (x + h)^2\\)", "\\(\\displaystyle\\lim_{h \\to 0} \\dfrac{x^2 - h^2}{h}\\)"], 0,
    "The gradient of the chord from x to x + h is the change in y divided by the change in x, h. Expanding gives \\(\\frac{2xh + h^2}{h} = 2x + h \\to 2x\\). Dividing by x is a common slip."]);

M("ma-p1-calc.1",
  ["What is the gradient of the normal to \\(y = x^3 - 2x\\) at \\(x = 1\\)?",
    ["\\(3\\)", "\\(-\\dfrac{1}{3}\\)", "\\(-1\\)", "\\(1\\)"], 2,
    "\\(\\frac{dy}{dx} = 3x^2 - 2 = 1\\) at \\(x = 1\\). The normal is perpendicular, so its gradient is \\(-\\frac{1}{1} = -1\\). 1 is the tangent's gradient, not the normal's."]);

M("ma-p1-calc.2",
  ["\\(\\frac{dy}{dx} = 6x^2 - 4\\) and the curve passes through \\((1, 5)\\). What is y?",
    ["\\(y = 12x + 5\\)", "\\(y = 2x^3 - 4x + 7\\)", "\\(y = 2x^3 - 4x\\)", "\\(y = 2x^3 - 4x + 5\\)"], 1,
    "Integrate: \\(y = 2x^3 - 4x + c\\). At (1, 5): \\(5 = 2 - 4 + c\\), so \\(c = 7\\). Leaving out c, or setting it equal to the y-value 5, gives a curve that misses the point."]);

M("ma-p2-alg.0",
  ["Which is a counter-example to 'if \\(n^2\\) is greater than 4, then n is greater than 2'?",
    ["\\(n = 0\\)", "\\(n = 2\\)", "\\(n = -3\\)", "\\(n = 3\\)"], 2,
    "A counter-example must make the 'if' part true and the 'then' part false. \\(n = -3\\) gives \\(n^2 = 9 > 4\\) but \\(-3 < 2\\). \\(n = 3\\) agrees with the statement, and \\(n = 2\\) and \\(n = 0\\) do not satisfy \\(n^2 > 4\\)."]);

M("ma-p2-alg.1",
  ["\\((x + 2)\\) is a factor of \\(x^3 + ax - 6\\). What is a?",
    ["\\(-1\\)", "\\(7\\)", "\\(-7\\)", "\\(1\\)"], 2,
    "By the factor theorem, \\(f(-2) = 0\\): \\(-8 - 2a - 6 = 0\\), so \\(a = -7\\). Substituting \\(x = 2\\) instead of \\(x = -2\\) is the usual slip, and it gives \\(a = -1\\)."]);

M("ma-p2-alg.2",
  ["What is the radius of the circle \\(x^2 + y^2 - 6x + 4y - 12 = 0\\)?",
    ["\\(\\sqrt{13}\\)", "\\(\\sqrt{12}\\)", "25", "5"], 3,
    "Complete the square: \\((x - 3)^2 + (y + 2)^2 = 12 + 9 + 4 = 25\\), so the radius is 5. 25 is r², and \\(\\sqrt{12}\\) forgets to add the 9 and 4."]);

M("ma-p2-seq.0",
  ["\\(u_1 = 2\\) and \\(u_{n+1} = 3u_n - 1\\). What is \\(u_3\\)?",
    ["17", "5", "41", "14"], 3,
    "\\(u_2 = 3 \\times 2 - 1 = 5\\) and \\(u_3 = 3 \\times 5 - 1 = 14\\). 5 is \\(u_2\\), and 41 is \\(u_4\\)."]);

M("ma-p2-seq.1",
  ["An arithmetic series has first term 3 and common difference 4. What is the sum of the first 20 terms?",
    ["860", "820", "1640", "79"], 1,
    "\\(S_n = \\frac{n}{2}(2a + (n - 1)d) = 10(6 + 76) = 820\\). 79 is the 20th term, and 1640 forgets to halve."]);

M("ma-p2-seq.2",
  ["A geometric series has first term 12 and sum to infinity 18. What is the common ratio?",
    ["\\(\\dfrac{3}{2}\\)", "\\(-\\dfrac{1}{3}\\)", "\\(\\dfrac{1}{3}\\)", "\\(\\dfrac{2}{3}\\)"], 2,
    "\\(S_\\infty = \\frac{a}{1 - r}\\), so \\(18 = \\frac{12}{1 - r}\\), \\(1 - r = \\frac{2}{3}\\) and \\(r = \\frac{1}{3}\\). \\(\\frac{2}{3}\\) is \\(1 - r\\), not r."]);

M("ma-p2-seq.3",
  ["What is the term independent of x in \\(\\left(x + \\frac{2}{x}\\right)^4\\)?",
    ["24", "16", "6", "12"], 0,
    "The constant term has two x's and two \\(\\frac{2}{x}\\)'s: \\(\\binom{4}{2}x^2\\left(\\frac{2}{x}\\right)^2 = 6 \\times 4 = 24\\). 6 forgets to square the 2."]);

M("ma-p2-exp.0",
  ["Which is \\(2\\log 5 + \\log 4\\) written as a single logarithm?",
    ["\\(\\log 29\\)", "\\(\\log 40\\)", "\\(\\log 100\\)", "\\(\\log 14\\)"], 2,
    "\\(2\\log 5 = \\log 25\\), and adding logs multiplies: \\(\\log(25 \\times 4) = \\log 100\\). \\(\\log 40\\) multiplies 10 by 4, and \\(\\log 14\\) adds instead of multiplying."]);

M("ma-p2-exp.1",
  ["Solve \\(\\log_2 x + \\log_2(x + 2) = 3\\).",
    ["\\(x = 4\\)", "\\(x = \\dfrac{1}{2}\\)", "\\(x = 2\\)", "\\(x = 2\\) or \\(x = -4\\)"], 2,
    "\\(\\log_2(x(x + 2)) = 3\\), so \\(x^2 + 2x = 8\\), giving \\(x = 2\\) or \\(x = -4\\). Reject −4 because you can't take the log of a negative number."]);

M("ma-p2-exp.2",
  ["Which is \\(\\dfrac{\\sin^2\\theta}{1 - \\cos\\theta}\\) simplified?",
    ["\\(1 - \\cos\\theta\\)", "\\(\\sin\\theta\\)", "\\(\\cos\\theta\\)", "\\(1 + \\cos\\theta\\)"], 3,
    "\\(\\sin^2\\theta = 1 - \\cos^2\\theta = (1 - \\cos\\theta)(1 + \\cos\\theta)\\). Cancelling leaves \\(1 + \\cos\\theta\\). It is a difference of two squares."]);

M("ma-p2-exp.3",
  ["Solve \\(\\tan x = -1\\) for \\(0 \\leq x < 360°\\).",
    ["45° and 225°", "135° only", "−45° and 135°", "135° and 315°"], 3,
    "The principal value is −45°, which is outside the range. tan repeats every 180°, so the solutions are 135° and 315°. 45° and 225° solve \\(\\tan x = 1\\)."]);

M("ma-p2-calc.0",
  ["For which values of x is \\(f(x) = x^3 - 12x\\) decreasing?",
    ["\\(-2 < x < 2\\)", "\\(x < 2\\)", "\\(-\\sqrt{12} < x < \\sqrt{12}\\)", "\\(x < -2\\) or \\(x > 2\\)"], 0,
    "\\(f'(x) = 3x^2 - 12 < 0\\) when \\(x^2 < 4\\), so \\(-2 < x < 2\\). \\(\\pm\\sqrt{12}\\) are the roots of f(x) itself, not of f'(x)."]);

M("ma-p2-calc.1",
  ["A rectangle has perimeter 40 cm. What is its greatest possible area?",
    ["96 cm²", "100 cm²", "400 cm²", "200 cm²"], 1,
    "With sides x and \\(20 - x\\), \\(A = 20x - x^2\\). \\(\\frac{dA}{dx} = 20 - 2x = 0\\) gives \\(x = 10\\), and \\(\\frac{d^2A}{dx^2} = -2 < 0\\) confirms a maximum: 100 cm² for a square."]);

M("ma-p2-calc.2",
  ["What is \\(\\displaystyle\\int_1^2 (3x^2 + 2)\\,dx\\)?",
    ["10", "9", "7", "16"], 1,
    "\\([x^3 + 2x]_1^2 = (8 + 4) - (1 + 2) = 9\\). Dropping the 2x term gives 7, and forgetting the + 2 at the lower limit gives 10."]);

M("ma-p2-calc.3",
  ["The trapezium rule with strips of width 0.5 uses y-values 1, 3, 4 and 2. What is the estimate?",
    ["2.5", "8.5", "5", "4.25"], 3,
    "\\(\\frac{h}{2}[y_0 + 2(y_1 + y_2) + y_3] = 0.25 \\times (1 + 14 + 2) = 4.25\\). 8.5 uses h instead of \\(\\frac{h}{2}\\), and 5 doubles every y-value."]);

M("ma-p3-fun.0",
  ["Which is \\(\\dfrac{2}{x + 1} - \\dfrac{1}{x - 1}\\) as a single fraction?",
    ["\\(\\dfrac{3x - 1}{x^2 - 1}\\)", "\\(\\dfrac{x - 3}{x^2 - 1}\\)", "\\(\\dfrac{x - 1}{x^2 - 1}\\)", "\\(\\dfrac{1}{x^2 - 1}\\)"], 1,
    "\\(\\frac{2(x - 1) - (x + 1)}{(x + 1)(x - 1)} = \\frac{2x - 2 - x - 1}{x^2 - 1} = \\frac{x - 3}{x^2 - 1}\\). Subtracting only the x and not the 1 gives \\(x - 1\\) on top, a common sign slip, and \\(\\frac{3x - 1}{x^2 - 1}\\) adds the fractions instead of subtracting."]);

M("ma-p3-fun.1",
  ["\\(f(x) = \\dfrac{x + 1}{2}\\). What is \\(f^{-1}(x)\\)?",
    ["\\(2x + 1\\)", "\\(2x - 1\\)", "\\(\\dfrac{2}{x + 1}\\)", "\\(\\dfrac{x - 1}{2}\\)"], 1,
    "Write \\(y = \\frac{x + 1}{2}\\), swap and rearrange: \\(x = 2y - 1\\), so \\(f^{-1}(x) = 2x - 1\\). \\(\\frac{2}{x + 1}\\) is the reciprocal, which is not the inverse function."]);

M("ma-p3-fun.2",
  ["Solve \\(|x - 3| = 5\\).",
    ["\\(x = 8\\) or \\(x = -2\\)", "\\(x = 8\\) or \\(x = 2\\)", "\\(x = 8\\) only", "\\(x = -8\\) or \\(x = 2\\)"], 0,
    "\\(x - 3 = 5\\) gives \\(x = 8\\), and \\(x - 3 = -5\\) gives \\(x = -2\\). Only taking the positive case loses a solution."]);

M("ma-p3-fun.3",
  ["\\((4, 6)\\) is on \\(y = f(x)\\). Where is its image on \\(y = 3f(x + 2)\\)?",
    ["\\((2, 18)\\)", "\\((2, 6)\\)", "\\((6, 2)\\)", "\\((6, 18)\\)"], 0,
    "\\(f(x + 2)\\) moves the graph 2 to the left, so x becomes 2. Multiplying f by 3 stretches vertically, so y becomes 18. Moving right instead of left gives (6, 18)."]);

M("ma-p3-trig.0",
  ["What is \\(\\sec 60°\\)?",
    ["\\(\\dfrac{1}{2}\\)", "\\(\\sqrt{3}\\)", "\\(\\dfrac{2}{\\sqrt{3}}\\)", "2"], 3,
    "\\(\\sec\\theta = \\frac{1}{\\cos\\theta}\\), and \\(\\cos 60° = \\frac{1}{2}\\), so \\(\\sec 60° = 2\\). \\(\\frac{2}{\\sqrt{3}}\\) is cosec 60°, from mixing up sec with sin."]);

M("ma-p3-trig.1",
  ["θ is acute and \\(\\tan\\theta = \\frac{3}{4}\\). What is \\(\\sec\\theta\\)?",
    ["\\(\\dfrac{4}{5}\\)", "\\(\\dfrac{5}{4}\\)", "\\(\\dfrac{25}{16}\\)", "\\(\\dfrac{5}{3}\\)"], 1,
    "\\(\\sec^2\\theta = 1 + \\tan^2\\theta = 1 + \\frac{9}{16} = \\frac{25}{16}\\), so \\(\\sec\\theta = \\frac{5}{4}\\) (positive, as θ is acute). \\(\\frac{25}{16}\\) is sec²θ, and \\(\\frac{4}{5}\\) is cos θ."]);

M("ma-p3-trig.2",
  ["What is the exact value of \\(\\sin 75°\\)?",
    ["\\(\\dfrac{\\sqrt{6} - \\sqrt{2}}{4}\\)", "\\(\\dfrac{\\sqrt{3} + 1}{2}\\)", "\\(\\dfrac{\\sqrt{6} + \\sqrt{2}}{4}\\)", "\\(\\dfrac{1 + \\sqrt{2}}{2}\\)"], 2,
    "\\(\\sin(45° + 30°) = \\sin 45°\\cos 30° + \\cos 45°\\sin 30° = \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2} \\cdot \\frac{1}{2} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}\\). The minus version is sin 15°."]);

M("ma-p3-trig.3",
  ["\\(3\\cos\\theta + 4\\sin\\theta = R\\cos(\\theta - \\alpha)\\). What is R?",
    ["5", "25", "7", "1"], 0,
    "\\(R = \\sqrt{3^2 + 4^2} = 5\\). Adding the coefficients gives 7, and 25 is R² before taking the square root."]);

M("ma-p3-exp.0",
  ["Solve \\(e^{2x} = 5\\).",
    ["\\(x = \\dfrac{5}{2}\\)", "\\(x = 2\\ln 5\\)", "\\(x = \\ln\\dfrac{5}{2}\\)", "\\(x = \\dfrac{1}{2}\\ln 5\\)"], 3,
    "Take ln of both sides: \\(2x = \\ln 5\\), so \\(x = \\frac{1}{2}\\ln 5 \\approx 0.805\\). \\(\\ln\\frac{5}{2}\\) divides inside the log, which is not the same thing."]);

M("ma-p3-exp.1",
  ["\\(y = ab^x\\) gives a straight line when \\(\\log y\\) is plotted against x. What is the gradient of that line?",
    ["a", "\\(\\log a\\)", "\\(\\log b\\)", "b"], 2,
    "\\(\\log y = \\log a + x\\log b\\), which is \\(Y = c + mx\\) with gradient \\(\\log b\\) and intercept \\(\\log a\\). The gradient is not b itself; you must raise 10 (or e) to it."]);

M("ma-p3-calc.0",
  ["What is \\(\\frac{d}{dx}\\left(e^{3x} + \\ln 2x\\right)\\)?",
    ["\\(3e^{3x} + \\dfrac{2}{x}\\)", "\\(3e^{3x} + \\dfrac{1}{x}\\)", "\\(3e^{3x} + \\dfrac{1}{2x}\\)", "\\(e^{3x} + \\dfrac{1}{2x}\\)"], 1,
    "\\(\\frac{d}{dx}e^{3x} = 3e^{3x}\\). \\(\\ln 2x = \\ln 2 + \\ln x\\), so its derivative is \\(\\frac{1}{x}\\) (the chain rule gives \\(\\frac{2}{2x}\\), the same). \\(\\frac{2}{x}\\) forgets to divide by 2x."]);

M("ma-p3-calc.1",
  ["What is \\(\\frac{d}{dx}\\left(x^2\\sin x\\right)\\)?",
    ["\\(x^2\\cos x\\)", "\\(2x\\sin x - x^2\\cos x\\)", "\\(2x\\cos x\\)", "\\(2x\\sin x + x^2\\cos x\\)"], 3,
    "Product rule: \\(u'v + uv'\\) with \\(u = x^2\\) and \\(v = \\sin x\\) gives \\(2x\\sin x + x^2\\cos x\\). Multiplying the two derivatives, \\(2x\\cos x\\), is the classic mistake."]);

M("ma-p3-calc.2",
  ["A population is modelled by \\(P = 200e^{0.05t}\\). What is \\(\\frac{dP}{dt}\\) when \\(P = 300\\)?",
    ["10", "300", "15", "6000"], 2,
    "\\(\\frac{dP}{dt} = 0.05 \\times 200e^{0.05t} = 0.05P\\). When \\(P = 300\\), the rate is 15. 10 uses the starting value 200 instead of the current P."]);

M("ma-p3-calc.3",
  ["What is \\(\\displaystyle\\int e^{4x}\\,dx\\)?",
    ["\\(4e^{4x} + c\\)", "\\(e^{4x} + c\\)", "\\(\\dfrac{e^{4x + 1}}{4x + 1} + c\\)", "\\(\\dfrac{1}{4}e^{4x} + c\\)"], 3,
    "Integrating reverses the chain rule, so divide by 4: \\(\\frac{1}{4}e^{4x} + c\\). Check by differentiating. \\(4e^{4x}\\) is the derivative, and treating \\(e^{4x}\\) like a power of x is wrong."]);

M("ma-p3-calc.4",
  ["Which identity helps you integrate \\(\\sin^2 x\\)?",
    ["\\(\\sin^2 x = 1 + \\cos^2 x\\)", "\\(\\sin^2 x = \\dfrac{1}{2}(1 - \\cos 2x)\\)", "\\(\\sin^2 x = \\dfrac{1}{2}(1 + \\cos 2x)\\)", "\\(\\sin^2 x = 2\\sin x\\cos x\\)"], 1,
    "From \\(\\cos 2x = 1 - 2\\sin^2 x\\), \\(\\sin^2 x = \\frac{1}{2}(1 - \\cos 2x)\\), so \\(\\int\\sin^2 x\\,dx = \\frac{x}{2} - \\frac{\\sin 2x}{4} + c\\). The plus version is for \\(\\cos^2 x\\)."]);

M("ma-p3-calc.5",
  ["Using \\(x_{n+1} = \\sqrt{2x_n + 3}\\) with \\(x_1 = 2\\), what is \\(x_2\\) to 3 decimal places?",
    ["2.236", "7.000", "2.646", "2.828"], 2,
    "\\(x_2 = \\sqrt{2 \\times 2 + 3} = \\sqrt{7} = 2.646\\). 7.000 forgets the square root. The iteration converges to 3, the positive root of \\(x^2 - 2x - 3 = 0\\)."]);

M("ma-p4-alg.0",
  ["To prove by contradiction that there are infinitely many primes, what do you assume first?",
    ["The largest prime is even", "There is a finite number of primes, \\(p_1, p_2, \\ldots, p_n\\)", "There are infinitely many primes", "Every number is prime"], 1,
    "A proof by contradiction assumes the opposite of what you want to prove. Then \\(p_1p_2\\ldots p_n + 1\\) has no prime factor in the list, which contradicts the assumption."]);

M("ma-p4-alg.1",
  ["\\(\\dfrac{5x + 1}{(x - 1)(x + 2)} = \\dfrac{A}{x - 1} + \\dfrac{B}{x + 2}\\). What is A?",
    ["6", "2", "\\(\\dfrac{1}{3}\\)", "3"], 1,
    "\\(5x + 1 = A(x + 2) + B(x - 1)\\). Put \\(x = 1\\): \\(6 = 3A\\), so \\(A = 2\\). Then \\(x = -2\\) gives \\(-9 = -3B\\), so \\(B = 3\\)."]);

M("ma-p4-alg.2",
  ["What is a Cartesian equation of \\(x = 3\\cos t\\), \\(y = 3\\sin t\\)?",
    ["\\(x^2 + y^2 = 3\\)", "\\(y = \\tan x\\)", "\\(x^2 + y^2 = 9\\)", "\\(x + y = 3\\)"], 2,
    "\\(x^2 + y^2 = 9\\cos^2 t + 9\\sin^2 t = 9(\\cos^2 t + \\sin^2 t) = 9\\), a circle of radius 3. \\(x^2 + y^2 = 3\\) forgets to square the 3."]);

M("ma-p4-alg.3",
  ["What is the coefficient of \\(x^2\\) in the expansion of \\((1 + x)^{\\frac{1}{2}}\\)?",
    ["\\(\\dfrac{1}{8}\\)", "\\(-\\dfrac{1}{4}\\)", "\\(-\\dfrac{1}{8}\\)", "\\(\\dfrac{1}{2}\\)"], 2,
    "\\(\\frac{n(n - 1)}{2!} = \\frac{\\frac{1}{2} \\times \\left(-\\frac{1}{2}\\right)}{2} = -\\frac{1}{8}\\). Forgetting the 2! gives \\(-\\frac{1}{4}\\), and losing the sign gives \\(\\frac{1}{8}\\)."]);

M("ma-p4-diff.0",
  ["For \\(x^2 + y^2 = 25\\), what is \\(\\frac{dy}{dx}\\) at \\((3, 4)\\)?",
    ["\\(\\dfrac{3}{4}\\)", "\\(-\\dfrac{4}{3}\\)", "\\(-\\dfrac{3}{4}\\)", "\\(\\dfrac{4}{3}\\)"], 2,
    "\\(2x + 2y\\frac{dy}{dx} = 0\\), so \\(\\frac{dy}{dx} = -\\frac{x}{y} = -\\frac{3}{4}\\). This fits a circle: the tangent is perpendicular to the radius, whose gradient is \\(\\frac{4}{3}\\)."]);

M("ma-p4-diff.1",
  ["For \\(x = 2t + 1\\), \\(y = t^2 - 3t\\), what is the gradient when \\(t = 2\\)?",
    ["\\(\\dfrac{1}{2}\\)", "\\(-\\dfrac{1}{2}\\)", "2", "1"], 0,
    "\\(\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{2t - 3}{2}\\). At \\(t = 2\\), this is \\(\\frac{1}{2}\\). Dividing the other way round gives 2."]);

M("ma-p4-diff.2",
  ["The volume of a cube increases at 12 cm³ s⁻¹. How fast is the edge growing when the edge is 2 cm?",
    ["0.5 cm s⁻¹", "1 cm s⁻¹", "12 cm s⁻¹", "2 cm s⁻¹"], 1,
    "\\(V = x^3\\), so \\(\\frac{dV}{dt} = 3x^2\\frac{dx}{dt}\\). \\(12 = 3 \\times 4 \\times \\frac{dx}{dt}\\), so \\(\\frac{dx}{dt} = 1\\) cm s⁻¹. Using \\(3x\\) instead of \\(3x^2\\) gives 2, and forgetting the chain rule gives 12."]);

M("ma-p4-int.0",
  ["What is \\(\\displaystyle\\int 2x(x^2 + 1)^3\\,dx\\)?",
    ["\\(\\dfrac{1}{4}(x^2 + 1)^4 + c\\)", "\\(\\dfrac{1}{2}(x^2 + 1)^4 + c\\)", "\\(3(x^2 + 1)^2 + c\\)", "\\(x^2(x^2 + 1)^4 + c\\)"], 0,
    "With \\(u = x^2 + 1\\), \\(du = 2x\\,dx\\), so the integral is \\(\\int u^3\\,du = \\frac{u^4}{4} + c\\). Differentiating \\(\\frac{1}{4}(x^2 + 1)^4\\) gives back \\(2x(x^2 + 1)^3\\)."]);

M("ma-p4-int.1",
  ["What is \\(\\displaystyle\\int xe^x\\,dx\\)?",
    ["\\(xe^x - e^x + c\\)", "\\(xe^x + e^x + c\\)", "\\(\\dfrac{1}{2}x^2e^x + c\\)", "\\(e^x + c\\)"], 0,
    "By parts with \\(u = x\\), \\(v' = e^x\\): \\(xe^x - \\int e^x\\,dx = xe^x - e^x + c\\). Differentiating checks it. Integrating each factor separately gives \\(\\frac{1}{2}x^2e^x\\), which is wrong."]);

M("ma-p4-int.2",
  ["What is \\(\\displaystyle\\int \\frac{1}{x(x + 1)}\\,dx\\)?",
    ["\\(\\ln|x(x + 1)| + c\\)", "\\(\\dfrac{1}{x^2 + x} + c\\)", "\\(\\ln\\left|\\dfrac{x}{x + 1}\\right| + c\\)", "\\(\\ln\\left|\\dfrac{x + 1}{x}\\right| + c\\)"], 2,
    "\\(\\frac{1}{x(x + 1)} = \\frac{1}{x} - \\frac{1}{x + 1}\\), which integrates to \\(\\ln|x| - \\ln|x + 1| = \\ln\\left|\\frac{x}{x + 1}\\right| + c\\). Swapping the signs gives the reciprocal inside the log."]);

M("ma-p4-int.3",
  ["Solve \\(\\frac{dy}{dx} = 2xy\\), with \\(y = 3\\) when \\(x = 0\\).",
    ["\\(y = 3e^{x^2}\\)", "\\(y = 3e^{2x}\\)", "\\(y = x^2 + 3\\)", "\\(y = e^{x^2} + 2\\)"], 0,
    "\\(\\int\\frac{1}{y}\\,dy = \\int 2x\\,dx\\) gives \\(\\ln y = x^2 + c\\), so \\(y = Ae^{x^2}\\). At \\(x = 0\\), \\(A = 3\\). Adding the constant after taking the exponential gives \\(e^{x^2} + 2\\)."]);

M("ma-p4-int.4",
  ["The region under \\(y = \\sqrt{x}\\) from \\(x = 0\\) to \\(x = 4\\) is rotated 360° about the x-axis. What is the volume?",
    ["\\(16\\pi\\)", "\\(8\\pi\\)", "\\(4\\pi\\)", "\\(\\dfrac{16\\pi}{3}\\)"], 1,
    "\\(V = \\pi\\int_0^4 y^2\\,dx = \\pi\\int_0^4 x\\,dx = \\pi\\left[\\frac{x^2}{2}\\right]_0^4 = 8\\pi\\). \\(\\frac{16\\pi}{3}\\) is \\(\\pi\\) times the area under the curve: it forgets to square y."]);

M("ma-p4-int.5",
  ["For \\(x = t^2\\), \\(y = 2t\\), which integral gives the area under the curve from \\(t = 1\\) to \\(t = 2\\)?",
    ["\\(\\displaystyle\\int_1^4 2t\\,dt\\)", "\\(\\displaystyle\\int_1^2 2t^3\\,dt\\)", "\\(\\displaystyle\\int_1^2 4t^2\\,dt\\)", "\\(\\displaystyle\\int_1^2 2t\\,dt\\)"], 2,
    "Area = \\(\\int y\\frac{dx}{dt}\\,dt = \\int_1^2 2t \\times 2t\\,dt = \\int_1^2 4t^2\\,dt\\). Leaving out \\(\\frac{dx}{dt}\\) gives \\(\\int 2t\\,dt\\), and the limits must be values of t, not x."]);

M("ma-p4-vec.0",
  ["A is \\((1, 2, 3)\\) and B is \\((4, -2, 3)\\). What is the distance AB?",
    ["7", "5", "\\(\\sqrt{7}\\)", "25"], 1,
    "\\(\\overrightarrow{AB} = (3, -4, 0)\\), so \\(|AB| = \\sqrt{9 + 16 + 0} = 5\\). Adding the components gives 7, and 25 is the distance squared."]);

M("ma-p4-vec.1",
  ["Is the point \\((5, 1, 7)\\) on the line \\(\\mathbf{r} = \\begin{pmatrix}1\\\\3\\\\-1\\end{pmatrix} + \\lambda\\begin{pmatrix}2\\\\-1\\\\4\\end{pmatrix}\\)?",
    ["Yes, with \\(\\lambda = 2\\)", "No, the y-component does not fit", "Yes, with \\(\\lambda = 3\\)", "No, the z-component does not fit"], 0,
    "x: \\(1 + 2\\lambda = 5\\) gives \\(\\lambda = 2\\). Check y: \\(3 - 2 = 1\\) ✓ and z: \\(-1 + 8 = 7\\) ✓. All three components must give the same λ."]);

M("ma-p4-vec.2",
  ["What is the angle between \\(\\mathbf{a} = \\mathbf{i} + \\mathbf{j}\\) and \\(\\mathbf{b} = \\mathbf{j} + \\mathbf{k}\\)?",
    ["60°", "90°", "45°", "30°"], 0,
    "\\(\\cos\\theta = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|} = \\frac{0 + 1 + 0}{\\sqrt{2}\\sqrt{2}} = \\frac{1}{2}\\), so θ = 60°. Forgetting to divide by the magnitudes gives cos θ = 1."]);

M("ma-m1-mod.0",
  ["A ball is modelled as a particle. What does this let you ignore?",
    ["Its velocity", "Its mass", "Gravity", "Its size and rotation"], 3,
    "A particle has mass but no size, so rotation and the ball's dimensions are ignored. The mass still matters, because it appears in F = ma and in weight."]);

M("ma-m1-vec.0",
  ["What is the magnitude of the force \\((5\\mathbf{i} - 12\\mathbf{j})\\) N?",
    ["13 N", "169 N", "17 N", "7 N"], 0,
    "\\(\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\) N. Adding or subtracting the components (17 N, 7 N) ignores the right angle between them, and 169 is the magnitude squared."]);

M("ma-m1-vec.1",
  ["A boat starts at \\((2\\mathbf{i} + \\mathbf{j})\\) km with velocity \\((3\\mathbf{i} - 4\\mathbf{j})\\) km h⁻¹. Where is it after 2 hours?",
    ["\\((5\\mathbf{i} - 3\\mathbf{j})\\) km", "\\((6\\mathbf{i} - 8\\mathbf{j})\\) km", "\\((10\\mathbf{i} - 6\\mathbf{j})\\) km", "\\((8\\mathbf{i} - 7\\mathbf{j})\\) km"], 3,
    "\\(\\mathbf{r} = \\mathbf{r}_0 + \\mathbf{v}t = (2\\mathbf{i} + \\mathbf{j}) + 2(3\\mathbf{i} - 4\\mathbf{j}) = 8\\mathbf{i} - 7\\mathbf{j}\\). \\(6\\mathbf{i} - 8\\mathbf{j}\\) is only the displacement, without the starting position."]);

M("ma-m1-vec.2",
  ["A resultant force \\((6\\mathbf{i} + 8\\mathbf{j})\\) N acts on a 2 kg particle. What is the magnitude of its acceleration?",
    ["5 m s⁻²", "7 m s⁻²", "10 m s⁻²", "20 m s⁻²"], 0,
    "\\(\\mathbf{a} = \\frac{\\mathbf{F}}{m} = 3\\mathbf{i} + 4\\mathbf{j}\\), so \\(|\\mathbf{a}| = 5\\) m s⁻². 10 is the size of the force, not the acceleration, and 7 adds the components."]);

M("ma-m1-kin.0",
  ["A car accelerates uniformly from 4 m s⁻¹ to 16 m s⁻¹ in 6 s. How far does it travel?",
    ["72 m", "12 m", "96 m", "60 m"], 3,
    "\\(s = \\frac{(u + v)}{2}t = \\frac{4 + 16}{2} \\times 6 = 60\\) m. 96 m uses the final speed for the whole time, and 12 m is the change in speed."]);

M("ma-m1-kin.1",
  ["A stone is dropped from rest and hits the ground 2 s later. How far did it fall? (g = 9.8 m s⁻²)",
    ["39.2 m", "9.8 m", "19.6 m", "4.9 m"], 2,
    "\\(s = ut + \\frac{1}{2}at^2 = 0 + \\frac{1}{2} \\times 9.8 \\times 4 = 19.6\\) m. 39.2 m forgets the half, and 9.8 m forgets to square the time."]);

M("ma-m1-kin.2",
  ["On a velocity-time graph, the line falls from 12 m s⁻¹ to 0 in 4 s. What is the acceleration?",
    ["3 m s⁻²", "−48 m s⁻²", "−3 m s⁻²", "24 m s⁻²"], 2,
    "Acceleration is the gradient: \\(\\frac{0 - 12}{4} = -3\\) m s⁻². The negative sign shows it is slowing down. 24 is the area, which is the distance travelled."]);

M("ma-m1-dyn.0",
  ["A lift of mass 500 kg accelerates upwards at 0.4 m s⁻². What is the tension in the cable? (g = 9.8 m s⁻²)",
    ["5100 N", "4900 N", "4700 N", "200 N"], 0,
    "Resolving upwards: \\(T - 500g = 500 \\times 0.4\\), so \\(T = 4900 + 200 = 5100\\) N. 4700 N subtracts the 200 N, which would be right for a downward acceleration."]);

M("ma-m1-dyn.1",
  ["Particles of 3 kg and 2 kg hang on either side of a smooth pulley. What is their acceleration? (g = 9.8 m s⁻²)",
    ["4.9 m s⁻²", "1.96 m s⁻²", "9.8 m s⁻²", "3.27 m s⁻²"], 1,
    "For the whole system: \\((3 - 2)g = (3 + 2)a\\), so \\(a = \\frac{9.8}{5} = 1.96\\) m s⁻². 4.9 divides by 2 kg only, and 3.27 divides by 3 kg only."]);

M("ma-m1-dyn.2",
  ["A 4 kg block is pushed along a rough horizontal floor (μ = 0.25) by a horizontal force of 20 N. What is its acceleration? (g = 9.8 m s⁻²)",
    ["2.55 m s⁻²", "0 m s⁻²", "5 m s⁻²", "7.45 m s⁻²"], 0,
    "R = 4g = 39.2 N, so friction = 0.25 × 39.2 = 9.8 N. \\(20 - 9.8 = 4a\\) gives \\(a = 2.55\\) m s⁻². 5 m s⁻² ignores friction, and 7.45 adds it."]);

M("ma-m1-dyn.3",
  ["A 2 kg ball moving at 5 m s⁻¹ hits a wall and rebounds at 3 m s⁻¹. What is the magnitude of the impulse?",
    ["4 N s", "10 N s", "6 N s", "16 N s"], 3,
    "Taking the rebound direction as positive: \\(I = 2 \\times 3 - 2 \\times (-5) = 16\\) N s. 4 N s forgets that the velocity reverses direction."]);

M("ma-m1-sta.0",
  ["Forces of 5 N east and 12 N north act on a particle. What angle does the resultant make with east?",
    ["45°", "67.4°", "71.6°", "22.6°"], 1,
    "\\(\\tan\\theta = \\frac{12}{5}\\), so θ = 67.4° from east. 22.6° is the angle measured from north, from using \\(\\frac{5}{12}\\)."]);

M("ma-m1-sta.1",
  ["A 10 kg mass hangs from two strings, each at 30° to the vertical. What is the tension in each? (g = 9.8 m s⁻²)",
    ["49 N", "56.6 N", "98 N", "113 N"], 1,
    "Resolving vertically: \\(2T\\cos 30° = 98\\), so \\(T = \\frac{98}{2 \\times 0.866} = 56.6\\) N. 49 N shares the weight without allowing for the angle, and 98 N uses sin 30°."]);

M("ma-m1-sta.2",
  ["A block rests on a rough plane inclined at 20° and is on the point of slipping. What is μ?",
    ["0.342", "0.940", "0.364", "2.75"], 2,
    "In limiting equilibrium \\(mg\\sin\\theta = \\mu mg\\cos\\theta\\), so \\(\\mu = \\tan 20° = 0.364\\). 0.342 is sin 20°, and 2.75 is \\(\\frac{1}{\\tan 20°}\\)."]);

M("ma-m1-mom.0",
  ["A uniform 6 m plank of weight 120 N rests on supports at A (one end) and B, 4 m from A. An 80 N child walks along the plank beyond B. How far beyond B can the child go before the plank tips?",
    ["1 m", "1.5 m", "0.67 m", "2 m"], 1,
    "At the point of tipping, the reaction at A is zero. The plank's weight acts at its centre, 3 m from A, so 1 m on the A side of B. Moments about B: \\(120 \\times 1 = 80x\\), so x = 1.5 m. 0.67 m swaps the two weights."]);

M("ma-m1-mom.1",
  ["A non-uniform 5 m rod of weight 80 N balances on a pivot 2 m from end A. Where is its centre of mass?",
    ["2 m from A", "3 m from A", "It cannot be found", "2.5 m from A"], 0,
    "A rod balanced on a single pivot with no other forces must have its centre of mass directly over the pivot, so it is 2 m from A. 2.5 m assumes the rod is uniform."]);

M("ma-s1-mod.0",
  ["Why are models refined after being tested against real data?",
    ["So their predictions match the observed data more closely", "To make the calculations simpler", "So the data fits the model exactly", "So they use fewer assumptions"], 0,
    "The modelling cycle compares predictions with observations; if they disagree, assumptions are changed and the model is tested again. The data is fixed: you change the model, not the data."]);

M("ma-s1-data.0",
  ["A histogram bar covers 10 ≤ x < 25 and has frequency density 4. What is its frequency?",
    ["100", "60", "40", "4"], 1,
    "Frequency = frequency density × class width = 4 × 15 = 60. 100 uses the upper boundary, and 40 uses a width of 10."]);

M("ma-s1-data.1",
  ["The data 3, 5, 7, 8, 12, 15, 20 are ordered. What is the interquartile range?",
    ["17", "7", "10", "8"], 2,
    "With 7 values, \\(Q_1\\) is the 2nd value (5) and \\(Q_3\\) is the 6th (15), so IQR = 10. 17 is the range, and 8 is the median."]);

M("ma-s1-data.2",
  ["\\(n = 10\\), \\(\\sum x = 50\\) and \\(\\sum x^2 = 290\\). What is the standard deviation?",
    ["2", "29", "4", "\\(\\sqrt{29}\\)"], 0,
    "Variance = \\(\\frac{\\sum x^2}{n} - \\bar{x}^2 = 29 - 25 = 4\\), so the standard deviation is 2. 4 is the variance, and 29 forgets to subtract the mean squared."]);

M("ma-s1-data.3",
  ["\\(Q_1 = 12\\), \\(Q_2 = 15\\) and \\(Q_3 = 24\\). What is the skew?",
    ["It can't be found without the mean", "Negative, because \\(Q_3 - Q_2 > Q_2 - Q_1\\)", "Positive, because \\(Q_3 - Q_2 > Q_2 - Q_1\\)", "Symmetrical"], 2,
    "\\(Q_3 - Q_2 = 9\\) and \\(Q_2 - Q_1 = 3\\). The upper half is more spread out, so the data has a longer tail to the right: positive skew."]);

M("ma-s1-prob.0",
  ["\\(P(A) = 0.5\\), \\(P(B) = 0.4\\) and \\(P(A \\cup B) = 0.7\\). What is \\(P(A \\cap B)\\)?",
    ["0.2", "0.1", "0.9", "0.3"], 0,
    "\\(P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.5 + 0.4 - 0.7 = 0.2\\). 0.9 is \\(P(A) + P(B)\\), which counts the overlap twice."]);

M("ma-s1-prob.1",
  ["A bag has 4 red and 6 blue balls. Two are taken without replacement. What is the probability both are red?",
    ["\\(\\dfrac{1}{5}\\)", "\\(\\dfrac{2}{15}\\)", "\\(\\dfrac{4}{25}\\)", "\\(\\dfrac{4}{15}\\)"], 1,
    "\\(\\frac{4}{10} \\times \\frac{3}{9} = \\frac{12}{90} = \\frac{2}{15}\\). \\(\\frac{4}{25}\\) is the answer with replacement, which forgets that the first ball is not returned."]);

M("ma-s1-prob.2",
  ["A and B are independent with \\(P(A) = 0.3\\) and \\(P(B) = 0.6\\). What is \\(P(A \\cup B)\\)?",
    ["0.72", "0.9", "0.82", "0.18"], 0,
    "\\(P(A \\cap B) = 0.3 \\times 0.6 = 0.18\\), so \\(P(A \\cup B) = 0.3 + 0.6 - 0.18 = 0.72\\). 0.9 treats them as mutually exclusive, which independent events are not."]);

M("ma-s1-cor.0",
  ["The PMCC between x and y is −0.92. What does this show?",
    ["x causes y to decrease", "Weak negative correlation", "Strong negative linear correlation", "No correlation"], 2,
    "A value close to −1 shows a strong negative linear relationship: as x increases, y tends to decrease. Correlation never proves that one variable causes the other."]);

M("ma-s1-cor.1",
  ["\\(S_{xy} = 120\\) and \\(S_{xx} = 40\\). What is the gradient b of the regression line of y on x?",
    ["\\(\\dfrac{1}{3}\\)", "4800", "3", "80"], 2,
    "\\(b = \\frac{S_{xy}}{S_{xx}} = \\frac{120}{40} = 3\\). \\(\\frac{1}{3}\\) divides the other way round. Then \\(a = \\bar{y} - b\\bar{x}\\)."]);

M("ma-s1-drv.0",
  ["\\(P(X = x) = kx\\) for x = 1, 2, 3, 4. What is k?",
    ["\\(\\dfrac{1}{4}\\)", "\\(\\dfrac{1}{30}\\)", "10", "\\(\\dfrac{1}{10}\\)"], 3,
    "The probabilities must add to 1: \\(k(1 + 2 + 3 + 4) = 10k = 1\\), so \\(k = \\frac{1}{10}\\). \\(\\frac{1}{4}\\) assumes each value is equally likely."]);

M("ma-s1-drv.1",
  ["\\(E(X) = 4\\) and \\(\\text{Var}(X) = 3\\). What is \\(\\text{Var}(2X - 1)\\)?",
    ["11", "6", "5", "12"], 3,
    "\\(\\text{Var}(aX + b) = a^2\\text{Var}(X) = 4 \\times 3 = 12\\). Adding or subtracting a constant does not change the spread. 6 forgets to square the 2, and 5 subtracts the 1."]);

M("ma-s1-drv.2",
  ["X is uniform on 1, 2, …, 6. What is \\(P(X > 4)\\)?",
    ["\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{1}{3}\\)", "\\(\\dfrac{2}{3}\\)", "\\(\\dfrac{1}{6}\\)"], 1,
    "X > 4 means X = 5 or 6, so the probability is \\(\\frac{2}{6} = \\frac{1}{3}\\). \\(\\frac{1}{2}\\) includes 4, which is \\(P(X \\geq 4)\\)."]);

M("ma-s1-nor.0",
  ["\\(X \\sim N(50, 4^2)\\). Which is \\(P(X > 56)\\)?",
    ["\\(1 - \\Phi(0.375)\\)", "\\(\\Phi(1.5)\\)", "\\(1 - \\Phi(6)\\)", "\\(1 - \\Phi(1.5)\\)"], 3,
    "Standardise: \\(z = \\frac{56 - 50}{4} = 1.5\\), and \\(P(Z > 1.5) = 1 - \\Phi(1.5) = 0.0668\\). Dividing by the variance 16 instead of the standard deviation 4 gives 0.375."]);

M("ma-s1-nor.1",
  ["\\(X \\sim N(\\mu, 5^2)\\) and \\(P(X < 60) = 0.9\\). What is μ? (\\(\\Phi(1.2816) = 0.9\\))",
    ["66.4", "58.7", "53.6", "61.3"], 2,
    "\\(\\frac{60 - \\mu}{5} = 1.2816\\), so \\(\\mu = 60 - 6.408 = 53.6\\). 60 is above the mean because 90% of values lie below it. 66.4 adds instead of subtracting."]);

M("ma-d1-alg.0",
  ["A trace table runs this algorithm: start with n = 1 and s = 0; repeat s = s + n, n = n + 2 while n ≤ 7. What is the final value of s?",
    ["28", "16", "25", "9"], 1,
    "s adds n = 1, 3, 5, 7: \\(1 + 3 + 5 + 7 = 16\\). The loop stops when n becomes 9. 9 stops one step early, and 25 includes n = 9."]);

M("ma-d1-alg.1",
  ["In quick sort, what happens to the pivot after the first pass?",
    ["It is removed from the list", "It is in its correct final position", "It swaps with the last item", "It moves to the start of the list"], 1,
    "Every item smaller than the pivot goes before it and every larger item after it, so the pivot is fixed in place. Each sub-list is then sorted with a new pivot."]);

M("ma-d1-alg.2",
  ["What is the greatest number of passes a binary search needs for a list of 100 items?",
    ["10", "50", "6", "7"], 3,
    "Each pass halves the list, so you need the smallest n with \\(2^n \\geq 100\\): \\(2^7 = 128\\), so 7 passes. 50 is half the list, which would be a linear search's halfway point."]);

M("ma-d1-alg.3",
  ["What does the first-fit decreasing algorithm do first?",
    ["Calculates a lower bound", "Places items in the bin with most space", "Puts the largest item in the last bin", "Sorts the items into decreasing order"], 3,
    "First-fit decreasing sorts the items from largest to smallest, then puts each in the first bin it fits. It usually gives a better solution than first-fit on the unsorted list."]);

M("ma-d1-gra.0",
  ["A simple connected graph has 6 vertices. How many arcs does a spanning tree of it have?",
    ["6", "5", "15", "7"], 1,
    "A tree with n vertices always has n − 1 arcs: 6 − 1 = 5. One more arc would create a cycle. 15 is the number of arcs in the complete graph \\(K_6\\)."]);

M("ma-d1-gra.1",
  ["In Kruskal's algorithm, why might an arc be rejected?",
    ["It joins two odd vertices", "It is not connected to the tree so far", "It would create a cycle", "It is the longest arc"], 2,
    "Kruskal's adds arcs in order of weight and rejects any that would form a cycle. Unlike Prim's, it can add an arc that isn't connected to the arcs already chosen."]);

M("ma-d1-gra.2",
  ["How is the shortest route traced back at the end of Dijkstra's algorithm?",
    ["Follow the arcs with the smallest weights", "Follow the order of labelling", "Include arc AB if B's label − A's label equals the weight of AB", "Use the working values in each box"], 2,
    "Starting at the destination, go back along an arc whenever the difference between the final labels equals its weight. The order of labelling is not the route."]);

M("ma-d1-rte.0",
  ["A network has odd vertices A, B, C and D. AB + CD = 14, AC + BD = 11 and AD + BC = 16. The total weight is 80. What is the length of the shortest inspection route?",
    ["96", "94", "91", "80"], 2,
    "Repeat the pairing with the smallest total, AC + BD = 11, so the route is 80 + 11 = 91. 80 is only enough if every vertex is even."]);

M("ma-d1-rte.1",
  ["For a travelling salesman problem, the best upper bound is 72 and the best lower bound is 65. Which is true of the optimal tour length L?",
    ["\\(L = 68.5\\)", "\\(65 \\leq L \\leq 72\\)", "\\(L \\geq 72\\)", "\\(L = 72\\)"], 1,
    "The optimum lies between the best lower bound and the best upper bound. It equals one of them only if a tour of that length is found. The midpoint means nothing."]);

M("ma-d1-rte.2",
  ["Why might the nearest neighbour algorithm not give a valid tour in a network that is not complete?",
    ["It can get stuck at a vertex with no unvisited neighbours", "It always gives the optimal tour", "It never returns to the start", "It only works with even vertices"], 0,
    "The algorithm only moves to an unvisited vertex joined by an arc. In an incomplete network it may reach a vertex with none left. Using the table of shortest distances fixes this."]);

M("ma-d1-cpa.0",
  ["Activity D depends on A and B, and activity E depends on A only. Why is a dummy needed?",
    ["Every network needs at least one dummy", "To show E depends on A without making it depend on B", "Because D has the longest duration", "To show B depends on A"], 1,
    "A and B both lead into D, but only A leads into E. A dummy from the end of A to the start of D shows the dependence without linking B to E."]);

M("ma-d1-cpa.1",
  ["On the forward pass, an event has incoming activities from events with early times 6 and 9, of durations 5 and 3. What is its early time?",
    ["9", "14", "12", "11"], 2,
    "Early time = the largest of (start time + duration): 6 + 5 = 11 and 9 + 3 = 12, so it is 12. Taking the smallest (11) belongs to the backward pass."]);

M("ma-d1-cpa.2",
  ["An activity has duration 4, the early time of its start event is 5, and the late time of its end event is 15. What is its total float?",
    ["10", "4", "6", "14"], 2,
    "Total float = late time at end − early time at start − duration = 15 − 5 − 4 = 6. 10 forgets to subtract the duration."]);

M("ma-d1-cpa.3",
  ["On a Gantt (cascade) chart, how are critical activities usually shown?",
    ["As dotted lines", "Along the top row with no float", "With the longest float boxes", "At the bottom of the chart"], 1,
    "Critical activities have zero float, so they are drawn across the top with no float shown. Non-critical activities are drawn below, starting as early as possible, with their float."]);

M("ma-d1-lp.0",
  ["A factory makes x chairs and y tables. A chair takes 2 hours and a table 5 hours, with 40 hours available. Which constraint is correct?",
    ["\\(2x + 5y \\geq 40\\)", "\\(x + y \\leq 40\\)", "\\(2x + 5y \\leq 40\\)", "\\(5x + 2y \\leq 40\\)"], 2,
    "Total hours used, \\(2x + 5y\\), cannot exceed the 40 available. Swapping the times attaches them to the wrong product, and \\(\\geq\\) would force at least 40 hours."]);

M("ma-d1-lp.1",
  ["The feasible region has vertices (0, 0), (0, 6), (4, 5) and (7, 0). Which maximises \\(P = 3x + 4y\\)?",
    ["(0, 0)", "(4, 5)", "(0, 6)", "(7, 0)"], 1,
    "Test each vertex: (0, 6) gives 24, (4, 5) gives 32 and (7, 0) gives 21. The maximum is 32 at (4, 5)."]);

M("ma-d1-lp.2",
  ["The optimal point is (2.6, 3.4) and the objective is to maximise. How should integer solutions be checked?",
    ["Use the vertex (0, 0)", "Always round both values down", "Always round to the nearest integer", "Test the integer points near the optimum that lie in the feasible region"], 3,
    "The best integer point is not always the rounded optimum. List the nearby integer points, check each one meets every constraint, and compare their objective values."]);

M("ma-m2-kin.0",
  ["A ball is kicked at 20 m s⁻¹ at 30° above horizontal ground. How long is it in the air? (g = 9.8 m s⁻²)",
    ["2.04 s", "3.53 s", "4.08 s", "1.02 s"], 0,
    "Vertically: \\(0 = 20\\sin 30° \\times t - 4.9t^2\\), so \\(t = \\frac{10}{4.9} = 2.04\\) s. 1.02 s is the time to the highest point, and 3.53 s uses cos 30° instead of sin 30°."]);

M("ma-m2-kin.1",
  ["\\(v = 3t^2 - 4t\\) m s⁻¹. How far does the particle move between \\(t = 2\\) and \\(t = 3\\)?",
    ["27 m", "14 m", "11 m", "9 m"], 3,
    "v > 0 for t > \\(\\frac{4}{3}\\), so the distance is \\(\\int_2^3 (3t^2 - 4t)\\,dt = [t^3 - 2t^2]_2^3 = 9 - 0 = 9\\) m. 11 m is the change in velocity, v(3) − v(2), not the distance."]);

M("ma-m2-kin.2",
  ["\\(\\mathbf{r} = t^2\\mathbf{i} + (4t - 1)\\mathbf{j}\\). What is the speed when \\(t = 1.5\\)?",
    ["3 m s⁻¹", "7 m s⁻¹", "5 m s⁻¹", "25 m s⁻¹"], 2,
    "\\(\\mathbf{v} = \\frac{d\\mathbf{r}}{dt} = 2t\\mathbf{i} + 4\\mathbf{j} = 3\\mathbf{i} + 4\\mathbf{j}\\) at t = 1.5, so the speed is 5 m s⁻¹. 7 adds the components."]);

M("ma-m2-com.0",
  ["Masses of 2 kg at (1, 3), 3 kg at (4, 0) and 5 kg at (2, 2) are fixed in a plane. What is the x-coordinate of their centre of mass?",
    ["2.4", "3", "7", "2.33"], 0,
    "\\(\\bar{x} = \\frac{2 \\times 1 + 3 \\times 4 + 5 \\times 2}{10} = \\frac{24}{10} = 2.4\\). 2.33 averages the coordinates without weighting them by mass."]);

M("ma-m2-com.1",
  ["How far from its base is the centre of mass of a uniform triangular lamina of height 9 cm?",
    ["4.5 cm", "6 cm", "2 cm", "3 cm"], 3,
    "The centre of mass of a triangle is at the centroid, \\(\\frac{1}{3}\\) of the height from the base: 3 cm. 6 cm is \\(\\frac{2}{3}\\) of the height, measured from the vertex."]);

M("ma-m2-com.2",
  ["A uniform rectangular lamina 8 cm by 6 cm hangs freely from a corner. What angle does the 8 cm side make with the vertical?",
    ["45°", "53.1°", "36.9°", "30°"], 2,
    "The diagonal from the corner to the centre hangs vertically. The angle between the 8 cm side and the diagonal has \\(\\tan\\theta = \\frac{3}{4}\\), giving 36.9°. 53.1° is the angle with the 6 cm side."]);

M("ma-m2-wen.0",
  ["A 0.5 kg ball is thrown down at 4 m s⁻¹ from 10 m above the ground. Ignoring air resistance, what is its speed when it lands? (g = 9.8 m s⁻²)",
    ["10.2 m s⁻¹", "14.6 m s⁻¹", "18.0 m s⁻¹", "14.0 m s⁻¹"], 1,
    "Energy: \\(\\frac{1}{2}v^2 = \\frac{1}{2} \\times 16 + 9.8 \\times 10 = 106\\), so \\(v = \\sqrt{212} = 14.6\\) m s⁻¹. 14.0 m s⁻¹ ignores the starting speed, and 18.0 adds the 4 to it."]);

M("ma-m2-wen.1",
  ["A 3 kg block slides 5 m along a rough horizontal surface, slowing from 6 m s⁻¹ to 4 m s⁻¹. What is the friction force?",
    ["6 N", "12 N", "30 N", "0.6 N"], 0,
    "Loss of KE = \\(\\frac{1}{2} \\times 3 \\times (36 - 16) = 30\\) J = work against friction = F × 5, so F = 6 N. 30 N is the energy lost, not the force."]);

M("ma-m2-wen.2",
  ["A car's engine works at 24 kW. The resistance is 800 N. What is its maximum speed on a level road?",
    ["0.03 m s⁻¹", "30 m s⁻¹", "19.2 m s⁻¹", "33.3 m s⁻¹"], 1,
    "At maximum speed the driving force equals the resistance, and P = Fv: \\(v = \\frac{24\\,000}{800} = 30\\) m s⁻¹. 0.03 forgets to change kW to W, and 33.3 divides 800 by 24."]);

M("ma-m2-col.0",
  ["A 0.2 kg ball moving at \\((3\\mathbf{i} + 4\\mathbf{j})\\) m s⁻¹ receives an impulse of \\((\\mathbf{i} - 2\\mathbf{j})\\) N s. What is its new velocity?",
    ["\\((8\\mathbf{i} - 6\\mathbf{j})\\) m s⁻¹", "\\((4\\mathbf{i} + 2\\mathbf{j})\\) m s⁻¹", "\\((5\\mathbf{i} - 10\\mathbf{j})\\) m s⁻¹", "\\((3.2\\mathbf{i} + 3.6\\mathbf{j})\\) m s⁻¹"], 0,
    "\\(m\\mathbf{v} = m\\mathbf{u} + \\mathbf{I}\\), so \\(\\mathbf{v} = (3\\mathbf{i} + 4\\mathbf{j}) + \\frac{(\\mathbf{i} - 2\\mathbf{j})}{0.2} = 8\\mathbf{i} - 6\\mathbf{j}\\). Adding the impulse straight to the velocity forgets to divide by the mass."]);

M("ma-m2-col.1",
  ["A ball hits a smooth wall at right angles at 6 m s⁻¹ and rebounds at 4 m s⁻¹. What is e?",
    ["\\(\\dfrac{1}{3}\\)", "\\(\\dfrac{4}{9}\\)", "\\(\\dfrac{3}{2}\\)", "\\(\\dfrac{2}{3}\\)"], 3,
    "\\(e = \\frac{\\text{speed of separation}}{\\text{speed of approach}} = \\frac{4}{6} = \\frac{2}{3}\\). e is always between 0 and 1, so \\(\\frac{3}{2}\\) cannot be right."]);

M("ma-m2-col.2",
  ["After the first collision, A moves at 1 m s⁻¹ and B at 3 m s⁻¹ in the same direction. B then hits a wall and rebounds with e = 0.5. Will there be a second collision with A?",
    ["No, because e < 1", "Only if A is at rest", "No, because B is faster than A", "Yes, because B returns at 1.5 m s⁻¹ towards A"], 3,
    "After the wall, B moves back at 0.5 × 3 = 1.5 m s⁻¹, towards A, which is still moving towards the wall. They are approaching each other, so they collide again."]);

M("ma-m2-sta.0",
  ["A uniform 4 m rod of weight 60 N is hinged at one end and held horizontal by a vertical string at the other end. What is the tension?",
    ["120 N", "15 N", "30 N", "60 N"], 2,
    "Moments about the hinge: \\(T \\times 4 = 60 \\times 2\\), so T = 30 N. The weight acts at the centre of a uniform rod, 2 m from the hinge."]);

M("ma-m2-sta.1",
  ["A ladder rests against a smooth wall on rough ground and is about to slip. Which way does friction at the ground act?",
    ["Vertically upwards", "Towards the wall", "Away from the wall", "Down the ladder"], 1,
    "The foot of the ladder tends to slide away from the wall, so friction acts towards the wall to oppose this. It balances the horizontal reaction from the wall."]);

M("ma-s2-bp.0",
  ["\\(X \\sim B(10, 0.3)\\). What is \\(P(X = 2)\\) to 3 decimal places?",
    ["0.233", "0.090", "0.441", "0.383"], 0,
    "\\(P(X = 2) = \\binom{10}{2}(0.3)^2(0.7)^8 = 45 \\times 0.09 \\times 0.05765 = 0.233\\). 0.090 is just \\(0.3^2\\), and 0.383 is \\(P(X \\leq 2)\\)."]);

M("ma-s2-bp.1",
  ["\\(X \\sim \\text{Po}(3)\\). What is \\(P(X = 0)\\) to 3 decimal places?",
    ["0.050", "0.149", "0.224", "0.000"], 0,
    "\\(P(X = 0) = e^{-3}\\frac{3^0}{0!} = e^{-3} = 0.050\\). 0.149 is \\(P(X = 1)\\) and 0.224 is \\(P(X = 2)\\) or \\(P(X = 3)\\)."]);

M("ma-s2-bp.2",
  ["\\(X \\sim B(n, p)\\) has mean 12 and variance 3. What is p?",
    ["0.5", "0.75", "0.25", "4"], 1,
    "\\(np = 12\\) and \\(np(1 - p) = 3\\), so \\(1 - p = \\frac{3}{12} = 0.25\\) and p = 0.75. 0.25 is 1 − p, and n = 16."]);

M("ma-s2-bp.3",
  ["\\(X \\sim B(200, 0.02)\\). Which Poisson distribution approximates it?",
    ["Po(3.92)", "Po(4)", "Po(0.02)", "Po(200)"], 1,
    "The Poisson mean is np = 200 × 0.02 = 4. n is large and p is small, so the approximation is good. 3.92 is the binomial variance, np(1 − p)."]);

M("ma-s2-crv.0",
  ["\\(f(x) = kx\\) for \\(0 \\leq x \\leq 2\\), and 0 otherwise, is a pdf. What is k?",
    ["\\(\\dfrac{1}{2}\\)", "1", "\\(\\dfrac{1}{4}\\)", "2"], 0,
    "The total area must be 1: \\(\\int_0^2 kx\\,dx = 2k = 1\\), so \\(k = \\frac{1}{2}\\). k = 1 assumes f(2) must equal 1, but a pdf's value can be more than 1."]);

M("ma-s2-crv.1",
  ["\\(F(x) = \\frac{x^2}{9}\\) for \\(0 \\leq x \\leq 3\\). What is \\(P(1 < X < 2)\\)?",
    ["\\(\\dfrac{1}{9}\\)", "\\(\\dfrac{1}{3}\\)", "\\(\\dfrac{5}{9}\\)", "\\(\\dfrac{4}{9}\\)"], 1,
    "\\(P(1 < X < 2) = F(2) - F(1) = \\frac{4}{9} - \\frac{1}{9} = \\frac{3}{9} = \\frac{1}{3}\\). \\(\\frac{4}{9}\\) is \\(P(X < 2)\\), and \\(\\frac{5}{9}\\) adds instead of subtracting."]);

M("ma-s2-crv.2",
  ["\\(f(x) = \\frac{3}{8}x^2\\) for \\(0 \\leq x \\leq 2\\). What is E(X)?",
    ["2", "1.5", "1", "0.75"], 1,
    "\\(E(X) = \\int_0^2 x \\cdot \\frac{3}{8}x^2\\,dx = \\frac{3}{8}\\left[\\frac{x^4}{4}\\right]_0^2 = \\frac{3}{8} \\times 4 = 1.5\\). 1 is the midpoint of the range, which is only the mean for a symmetrical pdf."]);

M("ma-s2-cd.0",
  ["X is uniform on [2, 10]. What is \\(P(X > 7)\\)?",
    ["\\(\\dfrac{3}{10}\\)", "\\(\\dfrac{7}{10}\\)", "\\(\\dfrac{5}{8}\\)", "\\(\\dfrac{3}{8}\\)"], 3,
    "The pdf is \\(\\frac{1}{8}\\) on [2, 10], so \\(P(X > 7) = \\frac{10 - 7}{8} = \\frac{3}{8}\\). \\(\\frac{3}{10}\\) divides by 10 instead of the width of the interval, 8."]);

M("ma-s2-cd.1",
  ["\\(X \\sim B(100, 0.4)\\) is approximated by a normal distribution. Which is right?",
    ["\\(N(40, 60)\\)", "\\(N(0.4, 24)\\)", "\\(N(40, 40)\\)", "\\(N(40, 24)\\)"], 3,
    "Mean = np = 40 and variance = np(1 − p) = 24. \\(N(40, 40)\\) uses the Poisson variance, which is wrong when p is not small."]);

M("ma-s2-hyp.0",
  ["What is the sampling distribution of a statistic?",
    ["The population's distribution", "The list of values in one sample", "The distribution of the critical region", "The probability distribution of the statistic over all possible samples"], 3,
    "A statistic changes from sample to sample. Its sampling distribution gives every value it can take, with the probability of each, across all possible samples of that size."]);

M("ma-s2-hyp.1",
  ["What is the actual significance level of a test?",
    ["The probability that H₀ is true", "The p-value of the observed result", "Always exactly 5%", "The probability of the test statistic falling in the critical region when H₀ is true"], 3,
    "For a discrete distribution, the critical region rarely has exactly the nominal probability. The actual significance level is \\(P(\\text{in critical region} \\mid H_0)\\), the chance of a Type I error."]);

M("ma-s2-hyp.2",
  ["\\(X \\sim B(20, 0.3)\\) under H₀ and \\(H_1: p > 0.3\\). The value 10 is observed, and \\(P(X \\geq 10) = 0.048\\). What is the conclusion at the 5% level?",
    ["There is not enough evidence because 0.048 < 0.05", "Accept H₀", "Reject H₀ because 10 > 6", "Reject H₀: there is evidence that p > 0.3"], 3,
    "The p-value 0.048 is below 0.05, so the result is significant: reject H₀. Comparing 10 with the mean 6 is not a test, and you never 'accept' H₀."]);

M("ma-s2-hyp.3",
  ["Under H₀, \\(X \\sim \\text{Po}(5)\\). The test is \\(H_1: \\lambda < 5\\) at 5%. \\(P(X \\leq 1) = 0.0404\\) and \\(P(X \\leq 2) = 0.1247\\). What is the critical region?",
    ["\\(X \\leq 1\\)", "\\(X \\geq 9\\)", "\\(X = 0\\)", "\\(X \\leq 2\\)"], 0,
    "The critical region is the largest set of low values with probability ≤ 5%. \\(P(X \\leq 1) = 0.0404\\) fits, but \\(P(X \\leq 2) = 0.1247\\) is too big. \\(X \\geq 9\\) is the wrong tail."]);

M("fm-fp1-cx.0",
  ["What is \\(\\dfrac{5}{2 - i}\\) in the form a + bi?",
    ["\\(2 + i\\)", "\\(2 - i\\)", "\\(\\dfrac{10}{3} + \\dfrac{5}{3}i\\)", "\\(\\dfrac{5}{2} + 5i\\)"], 0,
    "Multiply top and bottom by the conjugate \\(2 + i\\): \\(\\frac{5(2 + i)}{4 + 1} = 2 + i\\). Using \\(4 - 1 = 3\\) in the denominator forgets that \\(i^2 = -1\\), giving \\(\\frac{10}{3} + \\frac{5}{3}i\\)."]);

M("fm-fp1-cx.1",
  ["What is the modulus of \\(z = -5 + 12i\\)?",
    ["\\(\\sqrt{119}\\)", "13", "7", "17"], 1,
    "\\(|z| = \\sqrt{(-5)^2 + 12^2} = \\sqrt{169} = 13\\). The modulus is always positive, and \\(\\sqrt{119}\\) comes from subtracting the squares."]);

M("fm-fp1-cx.2",
  ["\\(z^2 + 4z + 13 = 0\\). What are the roots?",
    ["\\(-2 \\pm 9i\\)", "\\(-4 \\pm 6i\\)", "\\(2 \\pm 3i\\)", "\\(-2 \\pm 3i\\)"], 3,
    "\\(z = \\frac{-4 \\pm \\sqrt{16 - 52}}{2} = \\frac{-4 \\pm 6i}{2} = -2 \\pm 3i\\). Forgetting to divide by 2 gives \\(-4 \\pm 6i\\). Real-coefficient roots come in conjugate pairs."]);

M("fm-fp1-rts.0",
  ["α and β are the roots of \\(x^2 - 5x + 3 = 0\\). What is \\(\\alpha^2 + \\beta^2\\)?",
    ["22", "25", "19", "31"], 2,
    "\\(\\alpha + \\beta = 5\\) and \\(\\alpha\\beta = 3\\), so \\(\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = 25 - 6 = 19\\). 25 is just \\((\\alpha + \\beta)^2\\), and 22 subtracts only αβ."]);

M("fm-fp1-rts.1",
  ["α and β are the roots of \\(x^2 - 3x + 1 = 0\\). Which equation has roots 2α and 2β?",
    ["\\(x^2 - 6x + 4 = 0\\)", "\\(2x^2 - 6x + 2 = 0\\)", "\\(x^2 - 3x + 4 = 0\\)", "\\(x^2 - 6x + 2 = 0\\)"], 0,
    "New sum = 2(α + β) = 6 and new product = 4αβ = 4, so \\(x^2 - 6x + 4 = 0\\). Doubling the product instead of multiplying it by 4 gives \\(x^2 - 6x + 2 = 0\\)."]);

M("fm-fp1-num.0",
  ["Newton-Raphson is applied to \\(f(x) = x^2 - 5\\) with \\(x_0 = 2\\). What is \\(x_1\\)?",
    ["1.75", "2.25", "2.5", "2.236"], 1,
    "\\(x_1 = x_0 - \\frac{f(x_0)}{f'(x_0)} = 2 - \\frac{-1}{4} = 2.25\\). 1.75 subtracts the wrong sign, and 2.236 is \\(\\sqrt{5}\\) itself, which the method approaches."]);

M("fm-fp1-crd.0",
  ["What is the equation of the directrix of \\(y^2 = 12x\\)?",
    ["\\(x = 3\\)", "\\(x = -3\\)", "\\(x = -12\\)", "\\(y = -3\\)"], 1,
    "\\(y^2 = 4ax\\) with a = 3. The focus is (3, 0) and the directrix is \\(x = -a = -3\\). \\(x = 3\\) is the vertical line through the focus."]);

M("fm-fp1-crd.1",
  ["The point \\((ct, \\frac{c}{t})\\) lies on which curve?",
    ["\\(y^2 = 4cx\\)", "\\(x^2 + y^2 = c^2\\)", "\\(xy = c^2\\)", "\\(xy = c\\)"], 2,
    "Multiplying the coordinates: \\(ct \\times \\frac{c}{t} = c^2\\), so the curve is \\(xy = c^2\\), a rectangular hyperbola. \\(xy = c\\) forgets that both coordinates contain c."]);

M("fm-fp1-crd.2",
  ["What is the gradient of the tangent to \\(y^2 = 4ax\\) at the point \\((at^2, 2at)\\)?",
    ["\\(\\dfrac{1}{t}\\)", "\\(-t\\)", "t", "\\(2t\\)"], 0,
    "\\(\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{2a}{2at} = \\frac{1}{t}\\). \\(-t\\) is the gradient of the normal."]);

M("fm-fp1-mat.0",
  ["\\(\\mathbf{A} = \\begin{pmatrix}1 & 2\\\\3 & 4\\end{pmatrix}\\) and \\(\\mathbf{B} = \\begin{pmatrix}0 & 1\\\\1 & 0\\end{pmatrix}\\). What is AB?",
    ["\\(\\begin{pmatrix}2 & 1\\\\4 & 3\\end{pmatrix}\\)", "\\(\\begin{pmatrix}1 & 3\\\\2 & 4\\end{pmatrix}\\)", "\\(\\begin{pmatrix}0 & 2\\\\3 & 0\\end{pmatrix}\\)", "\\(\\begin{pmatrix}3 & 4\\\\1 & 2\\end{pmatrix}\\)"], 0,
    "Row by column: the first row of A with each column of B gives (2, 1), and the second row gives (4, 3). Multiplying on the right by B swaps the columns of A; BA would swap the rows."]);

M("fm-fp1-mat.1",
  ["For which value of k is \\(\\begin{pmatrix}k & 4\\\\3 & 6\\end{pmatrix}\\) singular?",
    ["2", "8", "4.5", "−2"], 0,
    "A singular matrix has determinant 0: \\(6k - 12 = 0\\), so k = 2. The determinant is ad − bc, so k multiplies 6; pairing it with 3 or 4 gives 8 or 4.5."]);

M("fm-fp1-trf.0",
  ["Which matrix gives an anticlockwise rotation of 90° about the origin?",
    ["\\(\\begin{pmatrix}0 & 1\\\\-1 & 0\\end{pmatrix}\\)", "\\(\\begin{pmatrix}-1 & 0\\\\0 & -1\\end{pmatrix}\\)", "\\(\\begin{pmatrix}0 & 1\\\\1 & 0\\end{pmatrix}\\)", "\\(\\begin{pmatrix}0 & -1\\\\1 & 0\\end{pmatrix}\\)"], 3,
    "The columns are the images of (1, 0) and (0, 1). Rotating 90° anticlockwise sends (1, 0) to (0, 1) and (0, 1) to (−1, 0). The second option is the clockwise rotation, and the last is a reflection in y = x."]);

M("fm-fp1-trf.1",
  ["A transformation has determinant −3. A shape of area 5 is transformed. What is the area of the image?",
    ["−15", "\\(\\dfrac{5}{3}\\)", "15", "5"], 2,
    "Area is multiplied by the size of the determinant, |−3| = 3, so the image has area 15. The negative sign means the shape has been reflected; an area cannot be negative."]);

M("fm-fp1-ser.0",
  ["What is \\(\\displaystyle\\sum_{r=1}^{n} (2r + 1)\\)?",
    ["\\(n(n + 1) + 1\\)", "\\(2n + 1\\)", "\\(n(n + 2)\\)", "\\(n^2 + 1\\)"], 2,
    "\\(2\\sum r + \\sum 1 = n(n + 1) + n = n^2 + 2n = n(n + 2)\\). \\(\\sum_{r=1}^{n} 1 = n\\), not 1, which is the slip in \\(n(n + 1) + 1\\)."]);

M("fm-fp1-prf.0",
  ["In the inductive step for \\(\\sum_{r=1}^{n} r = \\frac{1}{2}n(n + 1)\\), what do you add to \\(\\frac{1}{2}k(k + 1)\\)?",
    ["\\(\\dfrac{1}{2}(k + 1)(k + 2)\\)", "1", "\\(k + 1\\)", "k"], 2,
    "The sum to k + 1 is the sum to k plus the (k + 1)th term, which is k + 1. Then \\(\\frac{1}{2}k(k + 1) + (k + 1) = \\frac{1}{2}(k + 1)(k + 2)\\), the formula with n = k + 1."]);

M("fm-fp1-prf.1",
  ["To prove that \\(5^n - 1\\) is divisible by 4 for all positive integers n, which expression helps in the inductive step?",
    ["\\(5^{k + 1} - 1 = (5^k - 1)^2\\)", "\\(5^{k + 1} - 1 = 5(5^k - 1) + 4\\)", "\\(5^{k + 1} - 1 = 5^k + 4\\)", "\\(5^{k + 1} - 1 = 5^k - 1 + 5\\)"], 1,
    "\\(5(5^k - 1) + 4 = 5^{k + 1} - 5 + 4 = 5^{k + 1} - 1\\). The first part is divisible by 4 by the assumption, and 4 is divisible by 4, so the whole is."]);

M("fm-fp2-ineq.0",
  ["Solve \\(\\dfrac{x}{x - 2} < 3\\).",
    ["\\(x > 3\\)", "\\(x < 2\\) or \\(x > 3\\)", "\\(2 < x < 3\\)", "\\(x < 3\\)"], 1,
    "Multiply by \\((x - 2)^2\\): \\(x(x - 2) < 3(x - 2)^2\\), so \\(0 < 2(x - 2)(x - 3)\\). This holds for x < 2 or x > 3. Multiplying by \\((x - 2)\\) alone loses the solutions where it is negative."]);

M("fm-fp2-ser.0",
  ["Using \\(\\frac{1}{r(r + 1)} = \\frac{1}{r} - \\frac{1}{r + 1}\\), what is \\(\\displaystyle\\sum_{r=1}^{n}\\frac{1}{r(r + 1)}\\)?",
    ["\\(1 + \\dfrac{1}{n + 1}\\)", "\\(\\dfrac{n}{n + 1}\\)", "\\(\\dfrac{1}{n + 1}\\)", "\\(\\dfrac{n + 1}{n}\\)"], 1,
    "The terms cancel in pairs, leaving \\(1 - \\frac{1}{n + 1} = \\frac{n}{n + 1}\\). As n → ∞ the sum tends to 1. \\(\\frac{1}{n + 1}\\) keeps only the last term."]);

M("fm-fp2-cx.0",
  ["What is \\(2e^{\\frac{i\\pi}{3}}\\) in the form a + bi?",
    ["\\(\\sqrt{3} + i\\)", "\\(2 + \\sqrt{3}i\\)", "\\(1 + \\sqrt{3}i\\)", "\\(1 + \\dfrac{\\sqrt{3}}{2}i\\)"], 2,
    "\\(2\\left(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\right) = 2\\left(\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i\\right) = 1 + \\sqrt{3}i\\). \\(\\sqrt{3} + i\\) swaps cos and sin, which is the value for \\(\\frac{\\pi}{6}\\)."]);

M("fm-fp2-cx.1",
  ["What is \\((1 + i)^8\\)?",
    ["−16", "256", "16", "16i"], 2,
    "\\(1 + i = \\sqrt{2}e^{\\frac{i\\pi}{4}}\\), so \\((1 + i)^8 = (\\sqrt{2})^8e^{2\\pi i} = 16\\). 256 raises 2, not \\(\\sqrt{2}\\), to the 8th power."]);

M("fm-fp2-cx.2",
  ["The cube roots of 8 are drawn on an Argand diagram. What shape do they form?",
    ["An equilateral triangle centred on the origin", "A square", "A right-angled triangle", "A straight line"], 0,
    "The roots are \\(2e^{\\frac{2k\\pi i}{3}}\\) for k = 0, 1, 2: all on the circle of radius 2, spaced \\(\\frac{2\\pi}{3}\\) apart. Equally spaced points on a circle form a regular polygon, here an equilateral triangle."]);

M("fm-fp2-cx.3",
  ["What is the locus \\(\\arg(z - 1) = \\frac{\\pi}{4}\\)?",
    ["The whole line y = x − 1", "A half-line from the origin at 45°", "A circle centre 1", "A half-line from 1 at 45° to the positive real axis, not including 1"], 3,
    "\\(\\arg(z - 1)\\) is the direction from the point 1 to z, so the locus is a half-line starting at 1 (which is excluded, as its argument is undefined). It is not a full line, because the opposite direction has argument \\(-\\frac{3\\pi}{4}\\)."]);

M("fm-fp2-cx.4",
  ["Under \\(w = z + 3 - 2i\\), what is the image of the circle \\(|z| = 2\\)?",
    ["\\(|w| = 2\\)", "\\(|w + 3 - 2i| = 2\\)", "\\(|w - 3 + 2i| = 2\\)", "\\(|w - 3 + 2i| = 4\\)"], 2,
    "\\(z = w - 3 + 2i\\), so \\(|w - 3 + 2i| = 2\\): a circle of radius 2 centred on 3 − 2i. Adding a constant translates the circle without changing its radius."]);

M("fm-fp2-de1.0",
  ["What is the general solution of \\(\\frac{dy}{dx} + 2y = 4\\)?",
    ["\\(y = 2 + Ae^{-2x}\\)", "\\(y = 2 + Ae^{2x}\\)", "\\(y = Ae^{-2x}\\)", "\\(y = 4 + Ae^{-2x}\\)"], 0,
    "The integrating factor is \\(e^{2x}\\): \\((ye^{2x})' = 4e^{2x}\\), so \\(ye^{2x} = 2e^{2x} + A\\) and \\(y = 2 + Ae^{-2x}\\). Check: y → 2 as x → ∞, where \\(2y = 4\\)."]);

M("fm-fp2-de1.1",
  ["With the substitution \\(z = y^{-1}\\), what does \\(\\frac{dy}{dx}\\) become?",
    ["\\(-\\dfrac{1}{z}\\dfrac{dz}{dx}\\)", "\\(-\\dfrac{1}{z^2}\\dfrac{dz}{dx}\\)", "\\(-z^2\\dfrac{dz}{dx}\\)", "\\(\\dfrac{1}{z^2}\\dfrac{dz}{dx}\\)"], 1,
    "\\(y = z^{-1}\\), so by the chain rule \\(\\frac{dy}{dx} = -z^{-2}\\frac{dz}{dx}\\). This substitution turns a Bernoulli equation into a linear one that an integrating factor can solve."]);

M("fm-fp2-de2.0",
  ["What is the complementary function of \\(y'' + 4y = 0\\)?",
    ["\\(Ae^{2x} + Be^{-2x}\\)", "\\((A + Bx)e^{2x}\\)", "\\(A\\cos 2x + B\\sin 2x\\)", "\\(A\\cos 4x + B\\sin 4x\\)"], 2,
    "The auxiliary equation \\(m^2 + 4 = 0\\) gives \\(m = \\pm 2i\\), so the solution is \\(A\\cos 2x + B\\sin 2x\\). Real roots ±2 would give the exponentials, which solve \\(y'' - 4y = 0\\)."]);

M("fm-fp2-de2.1",
  ["The complementary function is \\(Ae^{x} + Be^{3x}\\). Which trial function suits a particular integral for a right-hand side of \\(5e^{3x}\\)?",
    ["\\(\\lambda e^{x}\\)", "\\(\\lambda e^{3x}\\)", "\\(\\lambda x^2e^{3x}\\)", "\\(\\lambda xe^{3x}\\)"], 3,
    "\\(e^{3x}\\) already appears in the complementary function, so \\(\\lambda e^{3x}\\) would give 0 on substitution. Multiply by x: \\(\\lambda xe^{3x}\\). \\(x^2\\) is needed only for a repeated root."]);

M("fm-fp2-de2.2",
  ["With \\(x = e^u\\), what does \\(x^2\\frac{d^2y}{dx^2}\\) become?",
    ["\\(e^{2u}\\dfrac{d^2y}{du^2}\\)", "\\(\\dfrac{d^2y}{du^2} - \\dfrac{dy}{du}\\)", "\\(\\dfrac{d^2y}{du^2}\\)", "\\(\\dfrac{d^2y}{du^2} + \\dfrac{dy}{du}\\)"], 1,
    "Since \\(x\\frac{dy}{dx} = \\frac{dy}{du}\\), differentiating again gives \\(x^2\\frac{d^2y}{dx^2} = \\frac{d^2y}{du^2} - \\frac{dy}{du}\\). This turns an Euler equation into one with constant coefficients."]);

M("fm-fp2-mac.0",
  ["What is the Maclaurin series of \\(e^{2x}\\) up to the \\(x^2\\) term?",
    ["\\(1 + 2x + 2x^2\\)", "\\(1 + 2x + 4x^2\\)", "\\(1 + 2x + x^2\\)", "\\(2 + 2x + 2x^2\\)"], 0,
    "Replace x by 2x in \\(1 + x + \\frac{x^2}{2}\\): \\(1 + 2x + \\frac{4x^2}{2} = 1 + 2x + 2x^2\\). \\(4x^2\\) forgets to divide by 2!."]);

M("fm-fp2-mac.1",
  ["What is the first term of the Taylor series of ln x about x = 1?",
    ["x", "\\(\\ln 1 + x\\)", "\\((x - 1)\\)", "1"], 2,
    "\\(f(1) = \\ln 1 = 0\\) and \\(f'(1) = 1\\), so the series starts \\(0 + (x - 1) - \\frac{(x - 1)^2}{2} + \\ldots\\). The constant term is 0, not 1."]);

M("fm-fp2-mac.2",
  ["\\(\\frac{dy}{dx} = x + y^2\\), with y = 1 when x = 0. What is \\(\\frac{d^2y}{dx^2}\\) at x = 0?",
    ["3", "0", "1", "2"], 0,
    "Differentiate: \\(\\frac{d^2y}{dx^2} = 1 + 2y\\frac{dy}{dx}\\). At x = 0, \\(\\frac{dy}{dx} = 0 + 1 = 1\\), so \\(\\frac{d^2y}{dx^2} = 1 + 2 \\times 1 \\times 1 = 3\\). Forgetting the chain rule on \\(y^2\\) gives 1."]);

M("fm-fp2-pol.0",
  ["What is the Cartesian equation of the polar curve \\(r = 4\\)?",
    ["\\(y = 4\\)", "\\(x^2 + y^2 = 4\\)", "\\(x^2 + y^2 = 16\\)", "\\(x = 4\\)"], 2,
    "\\(r^2 = x^2 + y^2\\), so r = 4 is the circle \\(x^2 + y^2 = 16\\). \\(x = 4\\) is \\(r\\cos\\theta = 4\\), a vertical line."]);

M("fm-fp2-pol.1",
  ["What is the area enclosed by \\(r = 3\\) for \\(0 \\leq \\theta \\leq \\frac{\\pi}{2}\\)?",
    ["\\(\\dfrac{3\\pi}{2}\\)", "\\(\\dfrac{9\\pi}{2}\\)", "\\(\\dfrac{9\\pi}{4}\\)", "\\(9\\pi\\)"], 2,
    "\\(\\frac{1}{2}\\int_0^{\\frac{\\pi}{2}} 9\\,d\\theta = \\frac{9\\pi}{4}\\), a quarter of a circle of radius 3. \\(\\frac{9\\pi}{2}\\) forgets the half, and \\(\\frac{3\\pi}{2}\\) uses r instead of r²."]);

M("fm-fp2-pol.2",
  ["For a tangent parallel to the initial line, which condition do you use?",
    ["\\(r = 0\\)", "\\(\\dfrac{d}{d\\theta}(r\\cos\\theta) = 0\\)", "\\(\\dfrac{d}{d\\theta}(r\\sin\\theta) = 0\\)", "\\(\\dfrac{dr}{d\\theta} = 0\\)"], 2,
    "A tangent parallel to the initial line is horizontal, so \\(\\frac{dy}{d\\theta} = 0\\) with \\(y = r\\sin\\theta\\). Using \\(r\\cos\\theta\\) finds tangents perpendicular to the line, and \\(\\frac{dr}{d\\theta} = 0\\) finds the greatest r."]);

M("fm-fp3-hyp.0",
  ["What is \\(\\cosh(\\ln 3)\\)?",
    ["\\(\\dfrac{10}{3}\\)", "3", "\\(\\dfrac{5}{3}\\)", "\\(\\dfrac{4}{3}\\)"], 2,
    "\\(\\cosh x = \\frac{e^x + e^{-x}}{2}\\), so \\(\\cosh(\\ln 3) = \\frac{3 + \\frac{1}{3}}{2} = \\frac{5}{3}\\). \\(\\frac{4}{3}\\) is \\(\\sinh(\\ln 3)\\), and \\(\\frac{10}{3}\\) forgets to halve."]);

M("fm-fp3-hyp.1",
  ["Which is the logarithmic form of arcosh x?",
    ["\\(\\ln\\left(x + \\sqrt{x^2 + 1}\\right)\\)", "\\(\\ln\\left(x + \\sqrt{x^2 - 1}\\right)\\)", "\\(\\dfrac{1}{2}\\ln\\dfrac{1 + x}{1 - x}\\)", "\\(\\ln\\left(x - \\sqrt{x^2 - 1}\\right)\\)"], 1,
    "arcosh x is defined for x ≥ 1 and gives the non-negative value, \\(\\ln\\left(x + \\sqrt{x^2 - 1}\\right)\\). The \\(+1\\) version is arsinh x, and the half-log is artanh x."]);

M("fm-fp3-con.0",
  ["What are the foci of the ellipse \\(\\frac{x^2}{25} + \\frac{y^2}{16} = 1\\)?",
    ["\\((\\pm 3, 0)\\)", "\\((0, \\pm 3)\\)", "\\((\\pm 5, 0)\\)", "\\((\\pm 4, 0)\\)"], 0,
    "\\(b^2 = a^2(1 - e^2)\\): \\(16 = 25(1 - e^2)\\), so \\(e = \\frac{3}{5}\\) and the foci are \\((\\pm ae, 0) = (\\pm 3, 0)\\). (±5, 0) are the ends of the major axis."]);

M("fm-fp3-con.1",
  ["What is the eccentricity of the hyperbola \\(\\frac{x^2}{9} - \\frac{y^2}{16} = 1\\)?",
    ["\\(\\dfrac{5}{3}\\)", "\\(\\dfrac{4}{3}\\)", "\\(\\dfrac{\\sqrt{7}}{3}\\)", "\\(\\dfrac{3}{5}\\)"], 0,
    "For a hyperbola \\(b^2 = a^2(e^2 - 1)\\): \\(16 = 9(e^2 - 1)\\), so \\(e^2 = \\frac{25}{9}\\) and \\(e = \\frac{5}{3}\\). A hyperbola always has e > 1; \\(\\frac{\\sqrt{7}}{3}\\) uses the ellipse formula."]);

M("fm-fp3-con.2",
  ["What is the equation of the tangent to \\(\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1\\) at \\((a\\cos\\theta, b\\sin\\theta)\\)?",
    ["\\(\\dfrac{x}{a\\cos\\theta} + \\dfrac{y}{b\\sin\\theta} = 1\\)", "\\(\\dfrac{x\\cos\\theta}{a} + \\dfrac{y\\sin\\theta}{b} = 1\\)", "\\(x\\cos\\theta + y\\sin\\theta = ab\\)", "\\(\\dfrac{x\\cos\\theta}{b} + \\dfrac{y\\sin\\theta}{a} = 1\\)"], 1,
    "Replace \\(x^2\\) by \\(x \\cdot a\\cos\\theta\\) and \\(y^2\\) by \\(y \\cdot b\\sin\\theta\\) in the ellipse's equation, then simplify: \\(\\frac{x\\cos\\theta}{a} + \\frac{y\\sin\\theta}{b} = 1\\). Check that the point itself satisfies it."]);

M("fm-fp3-dif.0",
  ["What is \\(\\frac{d}{dx}\\tanh 3x\\)?",
    ["\\(\\text{sech}^2\\,3x\\)", "\\(3\\,\\text{sech}^2\\,3x\\)", "\\(3\\cosh 3x\\)", "\\(-3\\,\\text{sech}^2\\,3x\\)"], 1,
    "\\(\\frac{d}{dx}\\tanh x = \\text{sech}^2 x\\), and the chain rule multiplies by 3. Unlike \\(\\frac{d}{dx}\\cos x\\), there is no minus sign."]);

M("fm-fp3-dif.1",
  ["What is \\(\\frac{d}{dx}\\arctan 2x\\)?",
    ["\\(\\dfrac{2}{\\sqrt{1 - 4x^2}}\\)", "\\(\\dfrac{2}{1 + 2x^2}\\)", "\\(\\dfrac{1}{1 + 4x^2}\\)", "\\(\\dfrac{2}{1 + 4x^2}\\)"], 3,
    "\\(\\frac{d}{dx}\\arctan u = \\frac{1}{1 + u^2}\\frac{du}{dx}\\). With u = 2x: \\(\\frac{2}{1 + 4x^2}\\). Forgetting to square the 2 gives \\(1 + 2x^2\\), and the square root belongs to arcsin."]);

M("fm-fp3-int.0",
  ["What is \\(\\displaystyle\\int \\sinh 2x\\,dx\\)?",
    ["\\(\\dfrac{1}{2}\\cosh 2x + c\\)", "\\(\\dfrac{1}{2}\\sinh 2x + c\\)", "\\(2\\cosh 2x + c\\)", "\\(-\\dfrac{1}{2}\\cosh 2x + c\\)"], 0,
    "\\(\\frac{d}{dx}\\cosh 2x = 2\\sinh 2x\\), so the integral is \\(\\frac{1}{2}\\cosh 2x + c\\). There is no minus sign: that only happens with the trigonometric \\(\\int\\sin x\\,dx = -\\cos x\\)."]);

M("fm-fp3-int.1",
  ["What is \\(\\displaystyle\\int \\frac{1}{\\sqrt{9 - x^2}}\\,dx\\)?",
    ["\\(\\dfrac{1}{3}\\arctan\\dfrac{x}{3} + c\\)", "\\(\\text{arsinh}\\dfrac{x}{3} + c\\)", "\\(\\dfrac{1}{3}\\arcsin\\dfrac{x}{3} + c\\)", "\\(\\arcsin\\dfrac{x}{3} + c\\)"], 3,
    "The substitution \\(x = 3\\sin\\theta\\) gives \\(\\int d\\theta = \\arcsin\\frac{x}{3} + c\\). Unlike the arctan integral, there is no \\(\\frac{1}{3}\\) in front. arsinh is for \\(\\sqrt{x^2 + 9}\\)."]);

M("fm-fp3-int.2",
  ["\\(I_n = \\int_0^1 x^ne^x\\,dx\\) and \\(I_n = e - nI_{n-1}\\). \\(I_0 = e - 1\\). What is \\(I_1\\)?",
    ["2 − e", "e − 1", "e", "1"], 3,
    "\\(I_1 = e - 1 \\times I_0 = e - (e - 1) = 1\\). Check directly: \\(\\int_0^1 xe^x\\,dx = [xe^x - e^x]_0^1 = 0 - (-1) = 1\\)."]);

M("fm-fp3-int.3",
  ["Which integral gives the arc length of the parametric curve x(t), y(t) from t = a to t = b?",
    ["\\(\\displaystyle\\int_a^b \\sqrt{\\dot{x}^2 + \\dot{y}^2}\\,dt\\)", "\\(\\displaystyle\\int_a^b \\sqrt{1 + \\dot{y}^2}\\,dt\\)", "\\(\\displaystyle\\int_a^b y\\dot{x}\\,dt\\)", "\\(\\displaystyle\\int_a^b (\\dot{x} + \\dot{y})\\,dt\\)"], 0,
    "A small piece of the curve has length \\(\\sqrt{\\delta x^2 + \\delta y^2}\\), which gives \\(\\int\\sqrt{\\dot{x}^2 + \\dot{y}^2}\\,dt\\). \\(\\int y\\dot{x}\\,dt\\) is the area under the curve."]);

M("fm-fp3-vec.0",
  ["What is \\(\\mathbf{i} \\times \\mathbf{j}\\)?",
    ["\\(\\mathbf{k}\\)", "0", "\\(-\\mathbf{k}\\)", "1"], 0,
    "The vector product of two vectors is a vector perpendicular to both. By the right-hand rule, \\(\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}\\), and \\(\\mathbf{j} \\times \\mathbf{i} = -\\mathbf{k}\\). The scalar product \\(\\mathbf{i} \\cdot \\mathbf{j}\\) is 0."]);

M("fm-fp3-vec.1",
  ["A plane contains the point (1, 2, 0) and has normal \\(\\begin{pmatrix}2\\\\-1\\\\3\\end{pmatrix}\\). What is its Cartesian equation?",
    ["\\(2x - y + 3z = 4\\)", "\\(x + 2y = 5\\)", "\\(2x - y + 3z = 1\\)", "\\(2x - y + 3z = 0\\)"], 3,
    "\\(\\mathbf{r} \\cdot \\mathbf{n} = \\mathbf{a} \\cdot \\mathbf{n}\\): \\(2x - y + 3z = 2 - 2 + 0 = 0\\). The plane passes through the origin. \\(x + 2y = 5\\) mixes up the point and the normal."]);

M("fm-fp3-vec.2",
  ["What is the distance from the origin to the plane \\(2x + y - 2z = 9\\)?",
    ["9", "1", "3", "\\(\\dfrac{9}{5}\\)"], 2,
    "Distance = \\(\\frac{|9|}{|\\mathbf{n}|} = \\frac{9}{\\sqrt{4 + 1 + 4}} = \\frac{9}{3} = 3\\). 9 forgets to divide by the size of the normal vector."]);

M("fm-fp3-mat.0",
  ["What is \\(\\det\\begin{pmatrix}2 & 0 & 1\\\\1 & 3 & 0\\\\0 & 1 & 4\\end{pmatrix}\\)?",
    ["24", "21", "25", "23"], 2,
    "Expanding along the top row: \\(2(12 - 0) - 0 + 1(1 - 0) = 24 + 1 = 25\\). The signs go + − + along the top row; 23 subtracts the last term and 24 leaves it out."]);

M("fm-fp3-mat.1",
  ["\\(\\mathbf{A} = \\begin{pmatrix}3 & 1\\\\0 & 2\\end{pmatrix}\\). What are its eigenvalues?",
    ["3 and 1", "3 and 2", "5 and 0", "1 and 2"], 1,
    "For a triangular matrix, the eigenvalues are the diagonal entries: \\(\\det(\\mathbf{A} - \\lambda\\mathbf{I}) = (3 - \\lambda)(2 - \\lambda) = 0\\). Their sum, 5, equals the trace, and their product, 6, the determinant."]);

M("fm-fp3-mat.2",
  ["A symmetric matrix is diagonalised as \\(\\mathbf{P}^T\\mathbf{A}\\mathbf{P} = \\mathbf{D}\\). What are the columns of P?",
    ["The rows of A", "The eigenvalues of A", "Normalised eigenvectors of A", "Any unit vectors"], 2,
    "P is made of orthonormal eigenvectors, each of length 1, which makes P orthogonal so that \\(\\mathbf{P}^{-1} = \\mathbf{P}^T\\). The eigenvalues go on the diagonal of D, in the same order."]);

M("ma-m3-kin.0",
  ["\\(v = \\frac{1}{t + 1}\\) m s⁻¹. How far does the particle travel from t = 0 to t = 3?",
    ["\\(\\ln 3\\) m", "\\(\\ln 4\\) m", "\\(\\dfrac{3}{4}\\) m", "\\(-\\dfrac{15}{16}\\) m"], 1,
    "\\(s = \\int_0^3 \\frac{1}{t + 1}\\,dt = [\\ln(t + 1)]_0^3 = \\ln 4 - \\ln 1 = \\ln 4\\) m. \\(-\\frac{15}{16}\\) is the change in v, from differentiating instead of integrating."]);

M("ma-m3-kin.1",
  ["\\(a = -4x\\) and v = 6 when x = 0. What is v when x = 1?",
    ["\\(\\sqrt{40}\\)", "4", "2", "\\(\\sqrt{32}\\)"], 3,
    "\\(v\\frac{dv}{dx} = -4x\\), so \\(\\frac{1}{2}v^2 = -2x^2 + c\\). At x = 0, c = 18, so \\(v^2 = 36 - 4 = 32\\). Losing the minus sign gives \\(\\sqrt{40}\\)."]);

M("ma-m3-ela.0",
  ["A spring of natural length 0.8 m and modulus 40 N is compressed to 0.6 m. What is the thrust in it?",
    ["8 N", "30 N", "13.3 N", "10 N"], 3,
    "\\(T = \\frac{\\lambda x}{l} = \\frac{40 \\times 0.2}{0.8} = 10\\) N. 30 N uses the new length 0.6 m as x, and 13.3 N divides by 0.6 instead of the natural length."]);

M("ma-m3-ela.1",
  ["An elastic string of natural length 2 m and modulus 50 N is stretched by 0.4 m. How much elastic energy does it store?",
    ["4 J", "10 J", "5 J", "2 J"], 3,
    "\\(E = \\frac{\\lambda x^2}{2l} = \\frac{50 \\times 0.16}{4} = 2\\) J. 4 J forgets the 2 in the denominator, and 10 J is the tension, \\(\\frac{\\lambda x}{l}\\)."]);

M("ma-m3-dyn.0",
  ["A particle moves in SHM between points 6 m apart with a period of π s. What is its maximum speed?",
    ["\\(\\dfrac{6}{\\pi}\\) m s⁻¹", "6 m s⁻¹", "12 m s⁻¹", "3 m s⁻¹"], 1,
    "The amplitude is half the distance, a = 3 m, and \\(\\omega = \\frac{2\\pi}{T} = 2\\). Max speed \\(= a\\omega = 6\\) m s⁻¹. Using 6 m as the amplitude gives 12."]);

M("ma-m3-dyn.1",
  ["In SHM with ω = 2 rad s⁻¹ and amplitude 5 m, what is the speed when the particle is 3 m from the centre?",
    ["4 m s⁻¹", "6 m s⁻¹", "10 m s⁻¹", "8 m s⁻¹"], 3,
    "\\(v^2 = \\omega^2(a^2 - x^2) = 4(25 - 9) = 64\\), so v = 8 m s⁻¹. 4 forgets to multiply by ω, and 10 is the maximum speed at the centre."]);

M("ma-m3-dyn.2",
  ["A 2 kg particle hangs at rest on a spring of modulus 49 N and natural length 0.5 m. What is the extension? (g = 9.8 m s⁻²)",
    ["0.4 m", "0.2 m", "0.1 m", "0.25 m"], 1,
    "In equilibrium \\(T = mg\\): \\(\\frac{49x}{0.5} = 19.6\\), so x = 0.2 m. 0.1 m forgets the mass is 2 kg. The particle oscillates about this equilibrium point, not the natural length."]);

M("ma-m3-cir.0",
  ["A particle moves in a circle of radius 0.5 m at 120 revolutions per minute. What is its angular speed?",
    ["\\(240\\pi\\) rad s⁻¹", "\\(2\\pi\\) rad s⁻¹", "2 rad s⁻¹", "\\(4\\pi\\) rad s⁻¹"], 3,
    "120 rev/min = 2 rev/s, and each revolution is 2π rad, so ω = 4π rad s⁻¹. \\(240\\pi\\) forgets to convert minutes to seconds, and 2 forgets the 2π."]);

M("ma-m3-cir.1",
  ["A conical pendulum has a string at 60° to the vertical. A particle of mass m is attached. What is the tension?",
    ["\\(\\dfrac{2mg}{\\sqrt{3}}\\)", "2mg", "mg", "\\(\\dfrac{mg}{2}\\)"], 1,
    "Vertically: \\(T\\cos 60° = mg\\), so \\(T = 2mg\\). The vertical part of the tension holds up the weight; the horizontal part gives the circular motion. \\(\\frac{mg}{2}\\) multiplies by cos 60° instead of dividing."]);

M("ma-m3-cir.2",
  ["A particle on a light rod moves in a vertical circle of radius r. What is the least speed at the bottom for it to complete the circle?",
    ["\\(2\\sqrt{gr}\\)", "\\(\\sqrt{gr}\\)", "0", "\\(\\sqrt{5gr}\\)"], 0,
    "A rod can push as well as pull, so the particle only needs to reach the top with speed just above 0. Energy: \\(\\frac{1}{2}u^2 = 2gr\\), so \\(u = 2\\sqrt{gr}\\). \\(\\sqrt{5gr}\\) is the answer for a string."]);

M("ma-m3-sta.0",
  ["Where is the centre of mass of a uniform solid cone of height h?",
    ["\\(\\dfrac{h}{2}\\) above the base", "\\(\\dfrac{h}{3}\\) above the base", "\\(\\dfrac{h}{4}\\) above the base", "\\(\\dfrac{3h}{4}\\) above the base"], 2,
    "By integration, the centre of mass of a solid cone is \\(\\frac{h}{4}\\) from the base (\\(\\frac{3h}{4}\\) from the vertex). \\(\\frac{h}{3}\\) is right for a triangular lamina or a hollow cone, not a solid one."]);

M("ma-m3-sta.1",
  ["A uniform hemisphere of radius 4 cm is joined, plane face down, on top of a uniform cylinder of the same material, radius 4 cm and height 6 cm. What is the ratio of the hemisphere's mass to the cylinder's?",
    ["8 : 9", "2 : 3", "1 : 1", "4 : 9"], 3,
    "Hemisphere volume \\(= \\frac{2}{3}\\pi(4)^3 = \\frac{128\\pi}{3}\\); cylinder volume \\(= \\pi(4)^2 \\times 6 = 96\\pi\\). The ratio is \\(\\frac{128}{3} : 96 = 4 : 9\\). 8 : 9 forgets the hemisphere is half a sphere."]);

M("ma-m3-sta.2",
  ["A solid stands on a plane inclined at θ. When does it topple (assuming it doesn't slide)?",
    ["When the normal reaction is zero", "When friction is limiting", "When θ is greater than 45°", "When the vertical through its centre of mass falls outside its base"], 3,
    "A body topples when the line of action of its weight passes outside the edge of its base, so the weight has a turning moment about that edge. Limiting friction is about sliding, not toppling."]);

M("ma-s3-cmb.0",
  ["\\(X \\sim N(10, 4)\\) and \\(Y \\sim N(6, 9)\\) are independent. What is the distribution of X − Y?",
    ["N(16, 13)", "N(4, 5)", "N(4, −5)", "N(4, 13)"], 3,
    "Means subtract: 10 − 6 = 4. Variances always add for independent variables: 4 + 9 = 13. Subtracting the variances is the classic error, and a variance can never be negative."]);

M("ma-s3-smp.0",
  ["A list of 500 students is numbered 000 to 499. Random three-digit numbers 312, 687, 045, 312 and 129 are read. Which are used?",
    ["312, 687, 045, 312 and 129", "312, 045 and 129", "687 only", "312, 045, 312 and 129"], 1,
    "Ignore 687, which is outside the range 000 to 499, and ignore the repeat of 312, since a student can only be chosen once. That leaves 312, 045 and 129."]);

M("ma-s3-smp.1",
  ["A school has 600 boys and 400 girls. A stratified sample of 50 is taken. How many girls are chosen?",
    ["20", "40", "30", "25"], 0,
    "The sample keeps the proportions of the population: \\(\\frac{400}{1000} \\times 50 = 20\\) girls and 30 boys. 25 splits the sample equally, which ignores the strata sizes."]);

M("ma-s3-est.0",
  ["Which estimator of σ² is unbiased?",
    ["\\(\\dfrac{1}{n}\\sum x^2\\)", "\\(\\dfrac{1}{n - 1}\\sum(x - \\bar{x})^2\\)", "\\(\\dfrac{1}{n}\\sum(x - \\bar{x})^2\\)", "\\(\\sum(x - \\bar{x})^2\\)"], 1,
    "Dividing by n tends to underestimate σ², because the deviations are measured from \\(\\bar{x}\\), not μ. Dividing by n − 1 corrects this, so its expected value is σ²."]);

M("ma-s3-est.1",
  ["A population has mean 50 and standard deviation 12. For samples of 36, what is the distribution of \\(\\bar{X}\\), approximately?",
    ["N(50, 4)", "N(50, 12)", "N(50, 144)", "N(50, 2)"], 0,
    "By the Central Limit Theorem, \\(\\bar{X} \\approx N\\left(\\mu, \\frac{\\sigma^2}{n}\\right) = N\\left(50, \\frac{144}{36}\\right) = N(50, 4)\\). N(50, 2) uses \\(\\frac{\\sigma}{\\sqrt{n}} = 2\\) as the variance, but 2 is the standard error."]);

M("ma-s3-est.2",
  ["A sample of 25 has mean 40. σ = 10. What is the 95% confidence interval for μ?",
    ["(39.22, 40.78)", "(36.08, 43.92)", "(20.4, 59.6)", "(36.71, 43.29)"], 1,
    "\\(\\bar{x} \\pm 1.96\\frac{\\sigma}{\\sqrt{n}} = 40 \\pm 1.96 \\times 2 = 40 \\pm 3.92\\). (20.4, 59.6) forgets to divide by √n, and (36.71, 43.29) uses 1.6449, the 90% value."]);

M("ma-s3-est.3",
  ["For \\(H_0: \\mu = 20\\), \\(H_1: \\mu \\neq 20\\), with σ = 5, n = 16 and \\(\\bar{x} = 22.5\\), what is the test statistic?",
    ["0.125", "0.5", "8", "2"], 3,
    "\\(z = \\frac{\\bar{x} - \\mu}{\\sigma/\\sqrt{n}} = \\frac{2.5}{5/4} = 2\\). Since 2 > 1.96, the result is significant at 5% (two-tailed). 0.5 forgets to divide σ by √n."]);

M("ma-s3-est.4",
  ["Large samples give \\(\\bar{x} = 52\\), \\(s_x^2 = 40\\), \\(n_x = 40\\) and \\(\\bar{y} = 50\\), \\(s_y^2 = 30\\), \\(n_y = 30\\). What is the test statistic for \\(H_0: \\mu_x = \\mu_y\\)?",
    ["0.24", "2", "1.41", "0.17"], 2,
    "\\(z = \\frac{52 - 50}{\\sqrt{\\frac{40}{40} + \\frac{30}{30}}} = \\frac{2}{\\sqrt{2}} = 1.41\\). 0.24 uses the sum of the variances without dividing by the sample sizes."]);

M("ma-s3-gof.0",
  ["An expected frequency is 3.2 in a goodness of fit test. What should you do?",
    ["Combine it with an adjacent class", "Round it up to 5", "Remove that class from the data", "Leave it as it is"], 0,
    "Expected frequencies should be at least 5 for the \\(\\chi^2\\) approximation to be valid. Combine the class with a neighbour, and lose one degree of freedom for each class removed this way."]);

M("ma-s3-gof.1",
  ["Observed 30, expected 25. What does this cell contribute to \\(\\chi^2\\)?",
    ["5", "0.2", "0.83", "1"], 3,
    "\\(\\frac{(O - E)^2}{E} = \\frac{25}{25} = 1\\). 0.83 divides by O instead of E, and 5 forgets to square and divide."]);

M("ma-s3-gof.2",
  ["A 3 × 4 contingency table is tested for independence. How many degrees of freedom are there?",
    ["12", "11", "7", "6"], 3,
    "\\(\\nu = (r - 1)(c - 1) = 2 \\times 3 = 6\\). 11 subtracts 1 from the number of cells, which is the rule for a goodness of fit test with no estimated parameters."]);

M("ma-s3-cor.0",
  ["For 6 pairs, \\(\\sum d^2 = 10\\). What is Spearman's rank correlation coefficient?",
    ["0.714", "0.286", "0.943", "−0.714"], 0,
    "\\(r_s = 1 - \\frac{6\\sum d^2}{n(n^2 - 1)} = 1 - \\frac{60}{210} = 0.714\\). 0.286 forgets to subtract from 1."]);

M("ma-s3-cor.1",
  ["A sample of 10 gives PMCC r = 0.62. The critical value for a one-tailed test at 5% is 0.5494. What is the conclusion?",
    ["The correlation is 62%", "Do not reject H₀", "There is a causal link", "Reject H₀: there is evidence of positive correlation"], 3,
    "0.62 > 0.5494, so the result is in the critical region: reject \\(H_0: \\rho = 0\\) in favour of \\(H_1: \\rho > 0\\). Correlation is not causation, and r is not a percentage."]);

})();
