/* LESSONS: Mathematics FP2. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "fm-fp2-ineq.0": {
  "title": "Inequalities, including the modulus",
  "notes": [
   "Never multiply both sides of an inequality by an expression unless you know its sign. Either multiply by its square, which is never negative, or move everything to one side.",
   "One-side method: rearrange to \\(\\dfrac{f(x)}{g(x)} > 0\\) (or <, ≥, ≤) as a single fraction. The critical values are where the numerator is zero and where the denominator is zero.",
   "Decide the sign of the fraction between the critical values, with a sign table or a sketch. Values that make the denominator zero are never included, even with ≥ or ≤.",
   "With a modulus, sketch both sides. Find where the graphs meet by solving each case: \\(f(x) = g(x)\\) and \\(-f(x) = g(x)\\). Keep only the solutions that lie on the right branch of the graph.",
   "Read the answer from the sketch: where is one graph above the other? Give the final answer as a set of intervals."
  ],
  "examples": [
   {
    "q": "Solve \\(\\dfrac{x}{x - 2} < 3\\).",
    "steps": [
     "\\(\\dfrac{x}{x - 2} - 3 < 0\\), so \\(\\dfrac{x - 3x + 6}{x - 2} = \\dfrac{6 - 2x}{x - 2} < 0\\).",
     "Critical values: x = 2 and x = 3.",
     "Testing each interval: negative for x < 2 and for x > 3.",
     "\\(x < 2\\) or \\(x > 3\\)."
    ]
   }
  ],
  "terms": [
   "critical value",
   "sign table",
   "single fraction",
   "modulus",
   "interval"
  ],
  "examiner": [
   "no multiplying by an expression of unknown sign",
   "all critical values found",
   "correct strict and non-strict inequalities",
   "values making the denominator zero excluded"
  ],
  "mistake": "Multiplying both sides by x − 2 straight away, which reverses the inequality whenever x − 2 is negative and loses part of the answer.",
  "questions": [
   {
    "q": "Solve the inequality \\(\\dfrac{3}{x + 1} \\leq x - 1\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: rearranges to \\(\\dfrac{3}{x + 1} - (x - 1) \\leq 0\\)",
     "M1: single fraction \\(\\dfrac{4 - x^2}{x + 1} \\leq 0\\)",
     "B1: critical values −2, −1 and 2",
     "M1: sign table or sketch to choose the intervals",
     "A1: \\(-2 \\leq x < -1\\) or \\(x \\geq 2\\)"
    ],
    "ans": "\\(-2 \\leq x < -1\\) or \\(x \\geq 2\\)",
    "check": {
     "v": [
      -2,
      -1,
      2
     ],
     "hint": "the critical values"
    },
    "worked": [
     "\\(\\dfrac{3}{x + 1} - (x - 1) \\leq 0\\), so \\(\\dfrac{3 - (x - 1)(x + 1)}{x + 1} = \\dfrac{4 - x^2}{x + 1} \\leq 0\\).",
     "Critical values: \\(x = \\pm 2\\) (numerator) and \\(x = -1\\) (denominator).",
     "Signs: positive for x < −2, negative for −2 < x < −1, positive for −1 < x < 2, negative for x > 2.",
     "So \\(-2 \\leq x < -1\\) or \\(x \\geq 2\\). x = −1 is excluded because the fraction is undefined there."
    ]
   },
   {
    "q": "Solve the inequality \\(|x^2 - 4| < 3x\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: solves \\(x^2 - 4 = 3x\\), giving x = 4 (x = −1 rejected)",
     "M1: solves \\(4 - x^2 = 3x\\), giving x = 1 (x = −4 rejected)",
     "A1: critical values 1 and 4 only",
     "A1: \\(1 < x < 4\\)"
    ],
    "ans": "\\(1 < x < 4\\)",
    "check": {
     "v": [
      1,
      4
     ],
     "hint": "the two ends of the interval"
    },
    "worked": [
     "The right-hand side 3x must be positive, so only x > 0 can work.",
     "For x ≥ 2: \\(x^2 - 4 = 3x\\), \\((x - 4)(x + 1) = 0\\), so x = 4.",
     "For 0 < x < 2: \\(4 - x^2 = 3x\\), \\((x + 4)(x - 1) = 0\\), so x = 1.",
     "Sketching \\(y = |x^2 - 4|\\) and y = 3x, the line is above the curve between these points: \\(1 < x < 4\\)."
    ]
   }
  ]
 },
 "fm-fp2-ser.0": {
  "title": "Summing series by the method of differences",
  "notes": [
   "If each term can be written as a difference \\(u_r = f(r) - f(r + 1)\\), the terms cancel in pairs when you add them: \\(\\sum_{r=1}^{n} u_r = f(1) - f(n + 1)\\).",
   "Partial fractions usually give the difference, for example \\(\\dfrac{1}{r(r + 1)} = \\dfrac{1}{r} - \\dfrac{1}{r + 1}\\).",
   "Write out the first three terms and the last two terms in a column, so you can see exactly which parts cancel and which are left.",
   "When the two parts are two apart, such as \\(\\dfrac{1}{r} - \\dfrac{1}{r + 2}\\), two terms are left at the start and two at the end.",
   "To sum from r = m to r = n, use \\(S_n - S_{m - 1}\\). As n → ∞, terms such as \\(\\dfrac{1}{n + 1}\\) tend to 0, which gives the sum to infinity."
  ],
  "examples": [
   {
    "q": "Find \\(\\sum_{r=1}^{n} \\dfrac{1}{r(r + 1)}\\).",
    "steps": [
     "\\(\\dfrac{1}{r(r + 1)} = \\dfrac{1}{r} - \\dfrac{1}{r + 1}\\).",
     "\\(\\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\dots + \\left(\\frac{1}{n} - \\frac{1}{n + 1}\\right)\\).",
     "Everything cancels except \\(1 - \\dfrac{1}{n + 1} = \\dfrac{n}{n + 1}\\)."
    ]
   }
  ],
  "terms": [
   "method of differences",
   "partial fractions",
   "telescoping",
   "cancelling terms",
   "sum to infinity"
  ],
  "examiner": [
   "partial fractions correct",
   "enough terms written to show the cancelling",
   "terms left at both ends",
   "final algebra to the given form"
  ],
  "mistake": "Writing only the first and last terms, so it is unclear which terms cancel, and missing one of the terms left at each end.",
  "questions": [
   {
    "q": "(a) Express \\(\\dfrac{2}{(r + 1)(r + 3)}\\) in partial fractions. (b) Hence show that \\(\\sum_{r=1}^{n} \\dfrac{2}{(r + 1)(r + 3)} = \\dfrac{n(5n + 13)}{6(n + 2)(n + 3)}\\). (c) Find the exact value of \\(\\sum_{r=3}^{8} \\dfrac{2}{(r + 1)(r + 3)}\\).",
    "marks": 7,
    "kind": "method",
    "ms": [
     "B1: \\(\\dfrac{1}{r + 1} - \\dfrac{1}{r + 3}\\)",
     "M1: lists terms from r = 1 and up to r = n",
     "M1: identifies the terms that do not cancel",
     "A1: \\(\\dfrac{1}{2} + \\dfrac{1}{3} - \\dfrac{1}{n + 2} - \\dfrac{1}{n + 3}\\)",
     "A1: combines to the given answer",
     "M1: \\(S_8 - S_2\\)",
     "A1: \\(\\dfrac{57}{220}\\)"
    ],
    "ans": "\\(\\dfrac{57}{220}\\)",
    "check": {
     "v": [
      0.2590909090909091
     ],
     "tol": 0.001,
     "hint": "the exact sum, as a fraction"
    },
    "worked": [
     "\\(\\dfrac{2}{(r + 1)(r + 3)} = \\dfrac{1}{r + 1} - \\dfrac{1}{r + 3}\\).",
     "The terms are \\(\\left(\\frac{1}{2} - \\frac{1}{4}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\left(\\frac{1}{4} - \\frac{1}{6}\\right) + \\dots + \\left(\\frac{1}{n + 1} - \\frac{1}{n + 3}\\right)\\).",
     "Left over: \\(\\dfrac{1}{2} + \\dfrac{1}{3} - \\dfrac{1}{n + 2} - \\dfrac{1}{n + 3} = \\dfrac{5(n + 2)(n + 3) - 6(n + 3) - 6(n + 2)}{6(n + 2)(n + 3)} = \\dfrac{5n^2 + 13n}{6(n + 2)(n + 3)}\\).",
     "\\(S_8 = \\dfrac{8 \\times 53}{6 \\times 10 \\times 11} = \\dfrac{106}{165}\\) and \\(S_2 = \\dfrac{2 \\times 23}{6 \\times 4 \\times 5} = \\dfrac{23}{60}\\).",
     "\\(\\sum_{r=3}^{8} = S_8 - S_2 = \\dfrac{424 - 253}{660} = \\dfrac{57}{220}\\)."
    ]
   },
   {
    "q": "(a) Show that \\(\\sum_{r=1}^{n} \\dfrac{1}{4r^2 - 1} = \\dfrac{n}{2n + 1}\\). (b) Hence find \\(\\sum_{r=1}^{50} \\dfrac{1}{4r^2 - 1}\\), and the limit of the sum as n → ∞.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{1}{(2r - 1)(2r + 1)} = \\dfrac{1}{2}\\left(\\dfrac{1}{2r - 1} - \\dfrac{1}{2r + 1}\\right)\\)",
     "M1: lists terms and cancels",
     "A1: \\(\\dfrac{1}{2}\\left(1 - \\dfrac{1}{2n + 1}\\right)\\)",
     "A1: \\(\\dfrac{n}{2n + 1}\\)",
     "B1: \\(\\dfrac{50}{101}\\)",
     "B1: limit \\(\\dfrac{1}{2}\\)"
    ],
    "ans": "\\(\\dfrac{50}{101}\\); \\(\\dfrac{1}{2}\\)",
    "check": {
     "v": [
      0.49504950495049505,
      0.5
     ],
     "hint": "the sum to 50 terms, then the limit"
    },
    "worked": [
     "\\(4r^2 - 1 = (2r - 1)(2r + 1)\\), and \\(\\dfrac{1}{(2r - 1)(2r + 1)} = \\dfrac{1}{2}\\left(\\dfrac{1}{2r - 1} - \\dfrac{1}{2r + 1}\\right)\\).",
     "The sum is \\(\\dfrac{1}{2}\\left[\\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\dots + \\left(\\frac{1}{2n - 1} - \\frac{1}{2n + 1}\\right)\\right] = \\dfrac{1}{2}\\left(1 - \\dfrac{1}{2n + 1}\\right)\\).",
     "\\(= \\dfrac{1}{2} \\times \\dfrac{2n}{2n + 1} = \\dfrac{n}{2n + 1}\\).",
     "n = 50: \\(\\dfrac{50}{101}\\). As n → ∞, \\(\\dfrac{n}{2n + 1} \\to \\dfrac{1}{2}\\)."
    ]
   }
  ]
 },
 "fm-fp2-cx.0": {
  "title": "Euler's relation and the exponential form",
  "notes": [
   "Euler's relation: \\(e^{i\\theta} = \\cos\\theta + i\\sin\\theta\\). So a complex number with modulus r and argument θ is \\(z = re^{i\\theta}\\).",
   "Multiplying: \\(r_1e^{i\\theta_1} \\times r_2e^{i\\theta_2} = r_1r_2e^{i(\\theta_1 + \\theta_2)}\\). Multiply the moduli and add the arguments. Dividing: divide the moduli and subtract the arguments.",
   "Adjust an argument by adding or subtracting 2π to bring it into the principal range \\(-\\pi < \\theta \\leq \\pi\\).",
   "From Euler's relation: \\(\\cos\\theta = \\dfrac{e^{i\\theta} + e^{-i\\theta}}{2}\\) and \\(\\sin\\theta = \\dfrac{e^{i\\theta} - e^{-i\\theta}}{2i}\\).",
   "If \\(z = e^{i\\theta}\\), then \\(z^n + \\dfrac{1}{z^n} = 2\\cos n\\theta\\) and \\(z^n - \\dfrac{1}{z^n} = 2i\\sin n\\theta\\)."
  ],
  "examples": [
   {
    "q": "Write \\(z = 1 + i\\) in exponential form.",
    "steps": [
     "\\(|z| = \\sqrt{2}\\), \\(\\arg z = \\frac{\\pi}{4}\\).",
     "\\(z = \\sqrt{2}e^{i\\pi/4}\\)."
    ]
   }
  ],
  "terms": [
   "Euler's relation",
   "exponential form",
   "modulus",
   "principal argument",
   "conjugate"
  ],
  "examiner": [
   "modulus and argument both found",
   "argument in the principal range",
   "exact values",
   "final form as asked"
  ],
  "mistake": "Leaving an argument such as \\(\\frac{17\\pi}{12}\\) outside the range \\(-\\pi < \\theta \\leq \\pi\\) when the question asks for the principal argument.",
  "questions": [
   {
    "q": "\\(z = 2e^{i\\pi/3}\\) and \\(w = 3e^{-i\\pi/4}\\). Find zw and \\(\\dfrac{z}{w}\\) in the form \\(re^{i\\theta}\\), where \\(-\\pi < \\theta \\leq \\pi\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: multiplies moduli and adds arguments",
     "A1: \\(zw = 6e^{i\\pi/12}\\)",
     "M1: divides moduli and subtracts arguments",
     "A1: \\(\\dfrac{z}{w} = \\dfrac{2}{3}e^{7\\pi i/12}\\)"
    ],
    "ans": "\\(zw = 6e^{i\\pi/12}\\); \\(\\dfrac{z}{w} = \\dfrac{2}{3}e^{7\\pi i/12}\\)",
    "check": {
     "v": [
      6,
      0.2617993877991494,
      0.6666666666666666,
      1.832595714594046
     ],
     "tol": 0.003,
     "hint": "r and θ for zw, then for z/w"
    },
    "worked": [
     "\\(zw = 2 \\times 3 \\times e^{i(\\pi/3 - \\pi/4)} = 6e^{i\\pi/12}\\).",
     "\\(\\dfrac{z}{w} = \\dfrac{2}{3}e^{i(\\pi/3 + \\pi/4)} = \\dfrac{2}{3}e^{7\\pi i/12}\\).",
     "Both arguments are already between −π and π."
    ]
   },
   {
    "q": "\\(z = -2 - 2i\\). Write z in the form \\(re^{i\\theta}\\), where \\(-\\pi < \\theta \\leq \\pi\\). Hence find \\(z^5\\) in the form a + bi.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(r = 2\\sqrt{2}\\)",
     "B1: \\(\\theta = -\\dfrac{3\\pi}{4}\\)",
     "M1: \\(z^5 = (2\\sqrt{2})^5e^{-15\\pi i/4}\\)",
     "M1: \\(e^{-15\\pi i/4} = e^{i\\pi/4}\\) and \\((2\\sqrt{2})^5 = 128\\sqrt{2}\\)",
     "A1: \\(128 + 128i\\)"
    ],
    "ans": "\\(z = 2\\sqrt{2}e^{-3\\pi i/4}\\); \\(z^5 = 128 + 128i\\)",
    "check": {
     "v": [
      2.8284271247461903,
      -2.356194490192345,
      128,
      128
     ],
     "tol": 0.003,
     "complex": true,
     "hint": "r, θ, then z⁵ as a + bi"
    },
    "worked": [
     "\\(|z| = \\sqrt{4 + 4} = 2\\sqrt{2}\\). The point (−2, −2) is in the third quadrant, so \\(\\arg z = -\\pi + \\frac{\\pi}{4} = -\\frac{3\\pi}{4}\\).",
     "\\(z^5 = (2\\sqrt{2})^5e^{-15\\pi i/4}\\), and \\((2\\sqrt{2})^5 = 32 \\times 4\\sqrt{2} = 128\\sqrt{2}\\).",
     "\\(-\\frac{15\\pi}{4} + 4\\pi = \\frac{\\pi}{4}\\), so \\(z^5 = 128\\sqrt{2}\\left(\\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{2}}{2}i\\right) = 128 + 128i\\)."
    ]
   }
  ]
 },
 "fm-fp2-cx.1": {
  "title": "De Moivre's theorem: multiple angles and powers",
  "notes": [
   "De Moivre's theorem: \\((\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta\\) for any integer n. You may be asked to prove it by induction for positive integers.",
   "To write \\(\\cos n\\theta\\) or \\(\\sin n\\theta\\) in powers of \\(\\cos\\theta\\) and \\(\\sin\\theta\\): expand \\((c + is)^n\\) with the binomial theorem, then equate real parts (for cos) or imaginary parts (for sin). Use \\(s^2 = 1 - c^2\\) if needed.",
   "To write a power such as \\(\\cos^n\\theta\\) in multiple angles: let \\(z = e^{i\\theta}\\), so \\(2\\cos\\theta = z + \\frac{1}{z}\\). Expand \\(\\left(z + \\frac{1}{z}\\right)^n\\) and pair terms using \\(z^k + z^{-k} = 2\\cos k\\theta\\).",
   "For \\(\\sin^n\\theta\\) use \\(2i\\sin\\theta = z - \\frac{1}{z}\\) and \\(z^k - z^{-k} = 2i\\sin k\\theta\\).",
   "Multiple-angle forms make integrals of powers of sin and cos straightforward."
  ],
  "examples": [
   {
    "q": "Show that \\(\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta\\).",
    "steps": [
     "\\((c + is)^3 = c^3 + 3ic^2s - 3cs^2 - is^3\\).",
     "Real part: \\(\\cos 3\\theta = c^3 - 3cs^2 = c^3 - 3c(1 - c^2) = 4c^3 - 3c\\)."
    ]
   }
  ],
  "terms": [
   "De Moivre's theorem",
   "binomial expansion",
   "equating real parts",
   "multiple angles",
   "z + 1/z"
  ],
  "examiner": [
   "binomial expansion with powers of i correct",
   "real or imaginary part chosen correctly",
   "z + 1/z = 2 cos θ used",
   "terms paired into 2 cos kθ"
  ],
  "mistake": "Getting signs wrong in the powers of i: \\(i^2 = -1\\), \\(i^3 = -i\\), \\(i^4 = 1\\).",
  "questions": [
   {
    "q": "Prove by induction that \\((\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta\\) for all positive integers n.",
    "marks": 5,
    "kind": "proof",
    "ms": [
     "B1: n = 1: both sides are \\(\\cos\\theta + i\\sin\\theta\\)",
     "M1: assumes true for n = k and multiplies by \\(\\cos\\theta + i\\sin\\theta\\)",
     "M1: expands and collects real and imaginary parts",
     "A1: uses the compound angle formulae to reach \\(\\cos(k + 1)\\theta + i\\sin(k + 1)\\theta\\)",
     "A1: complete conclusion"
    ],
    "ans": "Proof by induction",
    "worked": [
     "n = 1: \\((\\cos\\theta + i\\sin\\theta)^1 = \\cos\\theta + i\\sin\\theta\\). True.",
     "Assume \\((\\cos\\theta + i\\sin\\theta)^k = \\cos k\\theta + i\\sin k\\theta\\).",
     "Then \\((\\cos\\theta + i\\sin\\theta)^{k + 1} = (\\cos k\\theta + i\\sin k\\theta)(\\cos\\theta + i\\sin\\theta) = (\\cos k\\theta\\cos\\theta - \\sin k\\theta\\sin\\theta) + i(\\sin k\\theta\\cos\\theta + \\cos k\\theta\\sin\\theta)\\).",
     "\\(= \\cos(k + 1)\\theta + i\\sin(k + 1)\\theta\\), the result for n = k + 1.",
     "True for n = 1, and true for n = k + 1 whenever true for n = k, so by induction it is true for all positive integers n."
    ]
   },
   {
    "q": "(a) Use \\(z = e^{i\\theta}\\) to show that \\(\\cos^4\\theta = a\\cos 4\\theta + b\\cos 2\\theta + c\\), stating the values of a, b and c. (b) Hence find the exact value of \\(\\displaystyle\\int_0^{\\pi/2} \\cos^4\\theta \\, d\\theta\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(16\\cos^4\\theta = \\left(z + \\frac{1}{z}\\right)^4\\)",
     "M1: \\(z^4 + 4z^2 + 6 + 4z^{-2} + z^{-4}\\)",
     "M1: pairs terms as \\(2\\cos 4\\theta + 8\\cos 2\\theta + 6\\)",
     "A1: \\(a = \\frac{1}{8}\\), \\(b = \\frac{1}{2}\\), \\(c = \\frac{3}{8}\\)",
     "M1: integrates term by term",
     "A1: \\(\\dfrac{3\\pi}{16}\\)"
    ],
    "ans": "\\(a = \\frac{1}{8}\\), \\(b = \\frac{1}{2}\\), \\(c = \\frac{3}{8}\\); \\(\\dfrac{3\\pi}{16}\\)",
    "check": {
     "v": [
      0.125,
      0.5,
      0.375,
      0.5890486225480862
     ],
     "tol": 0.003,
     "hint": "a, b, c, then the integral"
    },
    "worked": [
     "\\(\\left(z + \\frac{1}{z}\\right)^4 = z^4 + 4z^2 + 6 + \\frac{4}{z^2} + \\frac{1}{z^4} = 2\\cos 4\\theta + 8\\cos 2\\theta + 6\\).",
     "\\(\\left(z + \\frac{1}{z}\\right)^4 = (2\\cos\\theta)^4 = 16\\cos^4\\theta\\), so \\(\\cos^4\\theta = \\frac{1}{8}\\cos 4\\theta + \\frac{1}{2}\\cos 2\\theta + \\frac{3}{8}\\).",
     "\\(\\int_0^{\\pi/2} \\cos^4\\theta \\, d\\theta = \\left[\\frac{1}{32}\\sin 4\\theta + \\frac{1}{4}\\sin 2\\theta + \\frac{3}{8}\\theta\\right]_0^{\\pi/2}\\).",
     "Both sine terms are 0 at each limit, so the integral is \\(\\frac{3}{8} \\times \\frac{\\pi}{2} = \\frac{3\\pi}{16}\\)."
    ]
   }
  ]
 },
 "fm-fp2-cx.2": {
  "title": "Roots of complex numbers",
  "notes": [
   "To solve \\(z^n = w\\), write w in exponential form \\(Re^{i\\phi}\\). Adding multiples of 2π to the argument doesn't change w: \\(w = Re^{i(\\phi + 2k\\pi)}\\).",
   "The n roots are \\(z = R^{1/n}e^{i(\\phi + 2k\\pi)/n}\\) for k = 0, 1, ..., n − 1 (or any n consecutive values of k). Choose the values of k that give arguments in the principal range.",
   "All n roots have the same modulus \\(R^{1/n}\\), so they lie on a circle. Their arguments are \\(\\frac{2\\pi}{n}\\) apart, so they form a regular n-sided polygon.",
   "The nth roots of unity are \\(e^{2k\\pi i/n}\\). They add up to zero.",
   "Convert each root to a + bi form if asked, using exact values of cos and sin."
  ],
  "examples": [
   {
    "q": "Solve \\(z^2 = 4i\\).",
    "steps": [
     "\\(4i = 4e^{i\\pi/2}\\), so \\(z = 2e^{i\\pi/4}\\) or \\(z = 2e^{i(\\pi/4 + \\pi)} = 2e^{-3\\pi i/4}\\).",
     "\\(z = \\sqrt{2} + \\sqrt{2}i\\) or \\(z = -\\sqrt{2} - \\sqrt{2}i\\)."
    ]
   }
  ],
  "terms": [
   "nth roots",
   "roots of unity",
   "regular polygon",
   "2kπ",
   "exponential form"
  ],
  "examiner": [
   "w in modulus-argument form",
   "2kπ added before dividing by n",
   "all n roots found",
   "arguments in the stated range"
  ],
  "mistake": "Dividing only the principal argument by n and finding one root, instead of adding 2kπ first to get all n roots.",
  "questions": [
   {
    "q": "Solve \\(z^3 = 8i\\), giving your answers in the form a + bi.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(8i = 8e^{i\\pi/2}\\)",
     "M1: \\(z = 2e^{i(\\pi/2 + 2k\\pi)/3}\\)",
     "A1: arguments \\(\\frac{\\pi}{6}, \\frac{5\\pi}{6}, -\\frac{\\pi}{2}\\)",
     "M1: converts to a + bi",
     "A1: \\(\\sqrt{3} + i\\), \\(-\\sqrt{3} + i\\), \\(-2i\\)"
    ],
    "ans": "\\(\\sqrt{3} + i\\), \\(-\\sqrt{3} + i\\), \\(-2i\\)",
    "check": {
     "v": [
      1.7320508075688772,
      1,
      -1.7320508075688772,
      1,
      0,
      -2
     ],
     "tol": 0.003,
     "complex": true,
     "hint": "the three roots, as a + bi"
    },
    "worked": [
     "\\(8i = 8e^{i(\\pi/2 + 2k\\pi)}\\), so \\(z = 2e^{i(\\pi/6 + 2k\\pi/3)}\\).",
     "k = 0, 1, −1 give arguments \\(\\frac{\\pi}{6}\\), \\(\\frac{5\\pi}{6}\\) and \\(-\\frac{\\pi}{2}\\).",
     "\\(2e^{i\\pi/6} = \\sqrt{3} + i\\), \\(2e^{5\\pi i/6} = -\\sqrt{3} + i\\), \\(2e^{-i\\pi/2} = -2i\\)."
    ]
   },
   {
    "q": "Solve \\(z^4 = -8 + 8\\sqrt{3}i\\), giving your answers in the form \\(re^{i\\theta}\\), where \\(-\\pi < \\theta \\leq \\pi\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: modulus 16",
     "B1: argument \\(\\dfrac{2\\pi}{3}\\)",
     "M1: \\(z = 2e^{i(2\\pi/3 + 2k\\pi)/4}\\)",
     "A1: two correct roots",
     "A1: all four: \\(2e^{i\\pi/6}, 2e^{2\\pi i/3}, 2e^{-5\\pi i/6}, 2e^{-i\\pi/3}\\)"
    ],
    "ans": "\\(2e^{i\\pi/6}\\), \\(2e^{2\\pi i/3}\\), \\(2e^{-5\\pi i/6}\\), \\(2e^{-i\\pi/3}\\)",
    "check": {
     "v": [
      0.5235987755982988,
      2.0943951023931953,
      -2.6179938779914944,
      -1.0471975511965976
     ],
     "tol": 0.003,
     "hint": "the four arguments, in radians"
    },
    "worked": [
     "\\(|-8 + 8\\sqrt{3}i| = \\sqrt{64 + 192} = 16\\). Second quadrant: \\(\\arg = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}\\).",
     "\\(z = 16^{1/4}e^{i(2\\pi/3 + 2k\\pi)/4} = 2e^{i(\\pi/6 + k\\pi/2)}\\).",
     "k = 0, 1, −1, −2: arguments \\(\\frac{\\pi}{6}\\), \\(\\frac{2\\pi}{3}\\), \\(-\\frac{\\pi}{3}\\), \\(-\\frac{5\\pi}{6}\\)."
    ]
   }
  ]
 },
 "fm-fp2-cx.3": {
  "title": "Loci and regions in the Argand diagram",
  "notes": [
   "\\(|z - a| = r\\): a circle with centre a and radius r. \\(|z - a| = |z - b|\\): the perpendicular bisector of the line joining a and b.",
   "\\(|z - a| = k|z - b|\\) with k ≠ 1 is a circle. Find it by writing z = x + iy, squaring both sides and completing the square.",
   "\\(\\arg(z - a) = \\beta\\): a half-line from the point a at angle β to the positive real direction. The point a itself is not included.",
   "\\(\\arg\\left(\\dfrac{z - a}{z - b}\\right) = \\beta\\): an arc of a circle through a and b (a and b not included). The angle at z between the lines to b and to a is β. For \\(\\beta = \\frac{\\pi}{2}\\) it is a semicircle on ab as diameter.",
   "For regions, sketch the boundary first. Use a solid line where the boundary is included (≤, ≥) and a dashed line where it isn't, then test one point to see which side to shade."
  ],
  "examples": [
   {
    "q": "Describe the locus \\(|z - 1 - i| = 2\\).",
    "steps": [
     "\\(|z - (1 + i)| = 2\\): a circle with centre (1, 1) and radius 2."
    ]
   }
  ],
  "terms": [
   "locus",
   "perpendicular bisector",
   "half-line",
   "arc",
   "region"
  ],
  "examiner": [
   "correct shape and position",
   "Cartesian equation by squaring and completing the square",
   "excluded end points marked",
   "correct region shaded"
  ],
  "mistake": "Drawing \\(\\arg(z - a) = \\beta\\) as a full line through a, instead of a half-line starting at a.",
  "questions": [
   {
    "q": "The point P represents z, where \\(|z - 3| = 2|z + 3i|\\). Show that the locus of P is a circle, and find its centre and radius.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\((x - 3)^2 + y^2 = 4\\left[x^2 + (y + 3)^2\\right]\\)",
     "A1: \\(3x^2 + 3y^2 + 6x + 24y + 27 = 0\\)",
     "M1: completes the square on \\(x^2 + y^2 + 2x + 8y + 9 = 0\\)",
     "A1: centre (−1, −4)",
     "A1: radius \\(2\\sqrt{2}\\)"
    ],
    "ans": "Centre (−1, −4), radius \\(2\\sqrt{2}\\)",
    "check": {
     "v": [
      -1,
      -4,
      2.8284271247461903
     ],
     "tol": 0.003,
     "hint": "the centre (x, y), then the radius"
    },
    "worked": [
     "With z = x + iy: \\((x - 3)^2 + y^2 = 4\\left[x^2 + (y + 3)^2\\right]\\).",
     "\\(x^2 - 6x + 9 + y^2 = 4x^2 + 4y^2 + 24y + 36\\), so \\(3x^2 + 3y^2 + 6x + 24y + 27 = 0\\).",
     "Divide by 3: \\(x^2 + 2x + y^2 + 8y + 9 = 0\\), so \\((x + 1)^2 + (y + 4)^2 = 8\\).",
     "A circle with centre (−1, −4) and radius \\(\\sqrt{8} = 2\\sqrt{2}\\)."
    ]
   },
   {
    "q": "The point P represents z, where \\(\\arg\\left(\\dfrac{z - 2}{z + 2}\\right) = \\dfrac{\\pi}{2}\\). Describe the locus of P, and find the least value of \\(|z - 5i|\\) for points on it.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: the angle at P subtended by −2 and 2 is a right angle",
     "A1: semicircle centre O, radius 2, above the real axis (end points excluded)",
     "M1: least distance along the line from 5i through the centre",
     "A1: 3"
    ],
    "ans": "The upper semicircle \\(|z| = 2\\), y > 0; least value 3",
    "check": {
     "v": [
      2,
      3
     ],
     "hint": "the radius of the semicircle, then the least value"
    },
    "worked": [
     "\\(\\arg(z - 2) - \\arg(z + 2) = \\frac{\\pi}{2}\\): the lines from P to −2 and to 2 are at right angles, so P lies on the circle with diameter from −2 to 2.",
     "Testing z = 2i: \\(\\frac{2i - 2}{2i + 2} = i\\), whose argument is \\(\\frac{\\pi}{2}\\). So the locus is the upper semicircle of \\(|z| = 2\\), without the points ±2.",
     "5i is on the imaginary axis above the semicircle. The closest point is 2i, so the least value of \\(|z - 5i|\\) is 5 − 2 = 3."
    ]
   }
  ]
 },
 "fm-fp2-cx.4": {
  "title": "Transformations from the z-plane to the w-plane",
  "notes": [
   "A transformation w = f(z) maps each point z = x + iy to a point w = u + iv. To find the image of a locus, find a condition on w.",
   "Method 1: make z the subject, \\(z = g(w)\\), and substitute into the equation of the locus in z. For example \\(|z| = 2\\) becomes \\(|g(w)| = 2\\).",
   "Method 2: write z = x + iy, find u and v in terms of x and y, then eliminate using the locus. This works well for \\(w = z^2\\) and for lines.",
   "Under \\(w = \\dfrac{az + b}{cz + d}\\), circles and lines map to circles or lines. A condition such as \\(|w - p| = k|w - q|\\) is a line if k = 1 and a circle otherwise.",
   "Under \\(w = z^2\\) moduli are squared and arguments doubled, so the half-line \\(\\arg z = \\alpha\\) maps to \\(\\arg w = 2\\alpha\\)."
  ],
  "examples": [
   {
    "q": "Find the image of \\(|z| = 4\\) under \\(w = \\dfrac{1}{z}\\).",
    "steps": [
     "\\(z = \\dfrac{1}{w}\\), so \\(\\left|\\dfrac{1}{w}\\right| = 4\\).",
     "\\(|w| = \\dfrac{1}{4}\\): a circle with centre O and radius \\(\\frac{1}{4}\\)."
    ]
   }
  ],
  "terms": [
   "transformation",
   "image",
   "z-plane",
   "w-plane",
   "u + iv"
  ],
  "examiner": [
   "z made the subject correctly",
   "w = u + iv substituted",
   "squared and simplified to a circle or line",
   "centre and radius stated"
  ],
  "mistake": "Substituting w = u + iv before making z the subject, which leads to much harder algebra.",
  "questions": [
   {
    "q": "The transformation T is given by \\(w = \\dfrac{z + 1}{z - 1}\\), z ≠ 1. Show that T maps the circle \\(|z| = 2\\) to a circle in the w-plane, and find its centre and radius.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(z = \\dfrac{w + 1}{w - 1}\\)",
     "M1: \\(|w + 1| = 2|w - 1|\\)",
     "M1: \\((u + 1)^2 + v^2 = 4\\left[(u - 1)^2 + v^2\\right]\\)",
     "A1: \\(3u^2 + 3v^2 - 10u + 3 = 0\\)",
     "M1: completes the square",
     "A1: centre \\(\\left(\\frac{5}{3}, 0\\right)\\), radius \\(\\frac{4}{3}\\)"
    ],
    "ans": "Centre \\(\\left(\\frac{5}{3}, 0\\right)\\), radius \\(\\frac{4}{3}\\)",
    "check": {
     "v": [
      1.6666666666666667,
      0,
      1.3333333333333333
     ],
     "tol": 0.003,
     "hint": "the centre (u, v), then the radius"
    },
    "worked": [
     "\\(w(z - 1) = z + 1\\), so \\(z(w - 1) = w + 1\\) and \\(z = \\dfrac{w + 1}{w - 1}\\).",
     "\\(|z| = 2\\) gives \\(|w + 1| = 2|w - 1|\\). With w = u + iv: \\((u + 1)^2 + v^2 = 4\\left[(u - 1)^2 + v^2\\right]\\).",
     "\\(u^2 + 2u + 1 + v^2 = 4u^2 - 8u + 4 + 4v^2\\), so \\(3u^2 + 3v^2 - 10u + 3 = 0\\).",
     "\\(u^2 - \\frac{10}{3}u + v^2 + 1 = 0\\), so \\(\\left(u - \\frac{5}{3}\\right)^2 + v^2 = \\frac{25}{9} - 1 = \\frac{16}{9}\\).",
     "A circle with centre \\(\\left(\\frac{5}{3}, 0\\right)\\) and radius \\(\\frac{4}{3}\\)."
    ]
   },
   {
    "q": "The transformation T is given by \\(w = z^2\\). Find the image of the point \\(1 + 2i\\), and show that T maps the line Re(z) = 1 to the curve \\(v^2 = 4(1 - u)\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\((1 + 2i)^2 = -3 + 4i\\)",
     "M1: z = 1 + iy, so \\(w = 1 - y^2 + 2iy\\)",
     "A1: \\(u = 1 - y^2\\), \\(v = 2y\\)",
     "M1: eliminates y using \\(y = \\frac{v}{2}\\)",
     "A1: \\(v^2 = 4(1 - u)\\)"
    ],
    "ans": "\\(-3 + 4i\\); \\(v^2 = 4(1 - u)\\)",
    "check": {
     "v": [
      -3,
      4
     ],
     "complex": true,
     "hint": "the image of 1 + 2i, as a + bi"
    },
    "worked": [
     "\\((1 + 2i)^2 = 1 + 4i + 4i^2 = -3 + 4i\\).",
     "On Re(z) = 1, z = 1 + iy, so \\(w = (1 + iy)^2 = 1 - y^2 + 2iy\\).",
     "So \\(u = 1 - y^2\\) and \\(v = 2y\\). Then \\(y = \\frac{v}{2}\\) and \\(u = 1 - \\frac{v^2}{4}\\).",
     "\\(v^2 = 4(1 - u)\\), a parabola. Check: −3 + 4i gives \\(16 = 4 \\times 4\\)."
    ]
   }
  ]
 },
 "fm-fp2-de1.0": {
  "title": "First order differential equations: the integrating factor",
  "notes": [
   "Separable equations \\(\\dfrac{dy}{dx} = f(x)g(y)\\): separate and integrate. The general solution has an arbitrary constant, so it describes a family of curves; a condition picks out one particular solution.",
   "A linear first order equation can be written \\(\\dfrac{dy}{dx} + P(x)y = Q(x)\\). Divide through by the coefficient of \\(\\dfrac{dy}{dx}\\) first if it isn't 1.",
   "The integrating factor is \\(e^{\\int P \\, dx}\\). You can quote it without proof. Simplify it: \\(e^{2\\ln x} = x^2\\), \\(e^{-\\ln\\cos x} = \\sec x\\).",
   "Multiplying by the integrating factor I makes the left side \\(\\dfrac{d}{dx}(Iy)\\). So \\(Iy = \\int IQ \\, dx\\). Include + c here, before you divide by I.",
   "Use a given condition to find c, then the particular solution."
  ],
  "examples": [
   {
    "q": "Find the integrating factor for \\(\\dfrac{dy}{dx} + \\dfrac{3y}{x} = x\\).",
    "steps": [
     "\\(P = \\dfrac{3}{x}\\), \\(\\int P \\, dx = 3\\ln x\\).",
     "\\(I = e^{3\\ln x} = x^3\\)."
    ]
   }
  ],
  "terms": [
   "integrating factor",
   "linear equation",
   "general solution",
   "particular solution",
   "family of curves"
  ],
  "examiner": [
   "standard form before finding P",
   "integrating factor simplified",
   "+ c before dividing",
   "condition used to find c"
  ],
  "mistake": "Adding the constant after dividing by the integrating factor, so it appears as + c instead of \\(+ \\dfrac{c}{I}\\).",
  "questions": [
   {
    "q": "Solve \\(x\\dfrac{dy}{dx} + 2y = x^2\\), x > 0, given that y = 1 when x = 1. Hence find the value of y when x = 2.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{dy}{dx} + \\dfrac{2}{x}y = x\\)",
     "A1: integrating factor \\(x^2\\)",
     "M1: \\(\\dfrac{d}{dx}(x^2y) = x^3\\), integrated",
     "A1: \\(x^2y = \\dfrac{x^4}{4} + c\\)",
     "M1: uses y = 1 when x = 1: \\(c = \\frac{3}{4}\\)",
     "A1: \\(y = \\dfrac{x^2}{4} + \\dfrac{3}{4x^2}\\); at x = 2, \\(y = \\dfrac{19}{16}\\)"
    ],
    "ans": "\\(y = \\dfrac{x^2}{4} + \\dfrac{3}{4x^2}\\); \\(\\dfrac{19}{16}\\)",
    "check": {
     "v": [
      1.1875
     ],
     "hint": "y when x = 2"
    },
    "worked": [
     "Divide by x: \\(\\dfrac{dy}{dx} + \\dfrac{2}{x}y = x\\). \\(I = e^{\\int 2/x \\, dx} = e^{2\\ln x} = x^2\\).",
     "\\(\\dfrac{d}{dx}(x^2y) = x^3\\), so \\(x^2y = \\dfrac{x^4}{4} + c\\).",
     "x = 1, y = 1: \\(1 = \\frac{1}{4} + c\\), \\(c = \\frac{3}{4}\\). So \\(y = \\dfrac{x^2}{4} + \\dfrac{3}{4x^2}\\).",
     "x = 2: \\(y = 1 + \\dfrac{3}{16} = \\dfrac{19}{16}\\)."
    ]
   },
   {
    "q": "Solve \\(\\dfrac{dy}{dx} - y\\tan x = 2\\sec x\\), \\(0 \\leq x < \\frac{\\pi}{2}\\), given that y = 1 when x = 0. Find the exact value of y when \\(x = \\frac{\\pi}{3}\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(I = e^{-\\int\\tan x \\, dx} = e^{\\ln\\cos x}\\)",
     "A1: \\(I = \\cos x\\)",
     "M1: \\(\\dfrac{d}{dx}(y\\cos x) = 2\\)",
     "A1: \\(y\\cos x = 2x + c\\)",
     "M1: c = 1",
     "A1: \\(y = (2x + 1)\\sec x\\); at \\(\\frac{\\pi}{3}\\), \\(y = \\dfrac{4\\pi}{3} + 2\\)"
    ],
    "ans": "\\(y = (2x + 1)\\sec x\\); \\(\\dfrac{4\\pi}{3} + 2\\)",
    "check": {
     "v": [
      6.1887902047863905
     ],
     "hint": "y when x = π/3"
    },
    "worked": [
     "\\(P = -\\tan x\\), \\(\\int P \\, dx = \\ln\\cos x\\), so \\(I = \\cos x\\).",
     "\\(\\dfrac{d}{dx}(y\\cos x) = 2\\sec x\\cos x = 2\\), so \\(y\\cos x = 2x + c\\).",
     "x = 0, y = 1: c = 1. So \\(y = \\dfrac{2x + 1}{\\cos x}\\).",
     "\\(x = \\frac{\\pi}{3}\\): \\(y = \\left(\\frac{2\\pi}{3} + 1\\right) \\times 2 = \\dfrac{4\\pi}{3} + 2\\)."
    ]
   }
  ]
 },
 "fm-fp2-de1.1": {
  "title": "First order equations reduced by a substitution",
  "notes": [
   "Some equations become separable or linear after a substitution, which the question gives you.",
   "Differentiate the substitution to replace \\(\\dfrac{dy}{dx}\\). For y = vx: \\(\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}\\). For \\(z = \\dfrac{1}{y}\\): \\(\\dfrac{dz}{dx} = -\\dfrac{1}{y^2}\\dfrac{dy}{dx}\\).",
   "Substitute everything, so the equation contains only the new variable and x. Simplify until it is separable or in the form \\(\\dfrac{dz}{dx} + Pz = Q\\).",
   "Solve it, then substitute back to get y in terms of x.",
   "Use the given condition at the end, or convert it to the new variable first."
  ],
  "examples": [
   {
    "q": "Use y = vx to rewrite \\(\\dfrac{dy}{dx} = \\dfrac{x + y}{x}\\).",
    "steps": [
     "\\(v + x\\dfrac{dv}{dx} = 1 + v\\).",
     "\\(x\\dfrac{dv}{dx} = 1\\): separable, \\(v = \\ln x + c\\), so \\(y = x\\ln x + cx\\)."
    ]
   }
  ],
  "terms": [
   "substitution",
   "homogeneous",
   "chain rule",
   "separable",
   "back substitution"
  ],
  "examiner": [
   "derivative of the substitution correct",
   "equation fully in the new variable",
   "solved correctly",
   "answer in terms of x and y"
  ],
  "mistake": "Replacing y by vx but leaving \\(\\dfrac{dy}{dx}\\) as \\(\\dfrac{dv}{dx}\\), forgetting the product rule.",
  "questions": [
   {
    "q": "(a) Show that the substitution \\(z = \\dfrac{1}{y}\\) transforms \\(\\dfrac{dy}{dx} + \\dfrac{y}{x} = xy^2\\) into \\(\\dfrac{dz}{dx} - \\dfrac{z}{x} = -x\\). (b) Solve this, and hence find y in terms of x given that y = 1 when x = 1. (c) Find y when x = 1.5.",
    "marks": 7,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{dy}{dx} = -\\dfrac{1}{z^2}\\dfrac{dz}{dx}\\)",
     "A1: obtains \\(\\dfrac{dz}{dx} - \\dfrac{z}{x} = -x\\)",
     "M1: integrating factor \\(\\dfrac{1}{x}\\)",
     "A1: \\(\\dfrac{z}{x} = -x + c\\)",
     "M1: \\(y = \\dfrac{1}{cx - x^2}\\) and uses the condition",
     "A1: \\(y = \\dfrac{1}{2x - x^2}\\)",
     "A1: \\(\\dfrac{4}{3}\\)"
    ],
    "ans": "\\(y = \\dfrac{1}{2x - x^2}\\); \\(\\dfrac{4}{3}\\)",
    "check": {
     "v": [
      1.3333333333333333
     ],
     "hint": "y when x = 1.5"
    },
    "worked": [
     "\\(y = \\frac{1}{z}\\), so \\(\\dfrac{dy}{dx} = -\\dfrac{1}{z^2}\\dfrac{dz}{dx}\\). Substituting: \\(-\\dfrac{1}{z^2}\\dfrac{dz}{dx} + \\dfrac{1}{xz} = \\dfrac{x}{z^2}\\).",
     "Multiply by \\(-z^2\\): \\(\\dfrac{dz}{dx} - \\dfrac{z}{x} = -x\\).",
     "\\(I = e^{-\\ln x} = \\frac{1}{x}\\): \\(\\dfrac{d}{dx}\\left(\\dfrac{z}{x}\\right) = -1\\), so \\(\\dfrac{z}{x} = -x + c\\) and \\(z = cx - x^2\\).",
     "\\(y = \\dfrac{1}{cx - x^2}\\). x = 1, y = 1: \\(c - 1 = 1\\), c = 2. So \\(y = \\dfrac{1}{2x - x^2}\\).",
     "x = 1.5: \\(y = \\dfrac{1}{3 - 2.25} = \\dfrac{4}{3}\\)."
    ]
   },
   {
    "q": "Use the substitution y = vx to solve \\(\\dfrac{dy}{dx} = \\dfrac{x^2 + y^2}{xy}\\), x > 0, given that y = 2 when x = 1. Find the exact value of y when x = e.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}\\)",
     "A1: \\(x\\dfrac{dv}{dx} = \\dfrac{1}{v}\\)",
     "M1: separates and integrates: \\(\\dfrac{v^2}{2} = \\ln x + c\\)",
     "M1: uses the condition (v = 2 at x = 1)",
     "A1: \\(y^2 = x^2(2\\ln x + 4)\\)",
     "A1: \\(y = e\\sqrt{6}\\)"
    ],
    "ans": "\\(y^2 = x^2(2\\ln x + 4)\\); \\(y = e\\sqrt{6}\\)",
    "check": {
     "v": [
      6.658403456804333
     ],
     "hint": "y when x = e"
    },
    "worked": [
     "\\(\\dfrac{x^2 + v^2x^2}{vx^2} = \\dfrac{1 + v^2}{v}\\), so \\(v + x\\dfrac{dv}{dx} = \\dfrac{1}{v} + v\\) and \\(x\\dfrac{dv}{dx} = \\dfrac{1}{v}\\).",
     "\\(\\int v \\, dv = \\int \\dfrac{1}{x} \\, dx\\): \\(\\dfrac{v^2}{2} = \\ln x + c\\).",
     "x = 1, v = 2: c = 2. So \\(v^2 = 2\\ln x + 4\\) and \\(y^2 = x^2(2\\ln x + 4)\\).",
     "x = e: \\(y^2 = 6e^2\\), and y > 0 near the given point, so \\(y = e\\sqrt{6}\\)."
    ]
   }
  ]
 },
 "fm-fp2-de2.0": {
  "title": "Second order equations: the auxiliary equation",
  "notes": [
   "For \\(a\\dfrac{d^2y}{dx^2} + b\\dfrac{dy}{dx} + cy = 0\\), try \\(y = e^{mx}\\). This gives the auxiliary equation \\(am^2 + bm + c = 0\\).",
   "Two real roots α and β: \\(y = Ae^{\\alpha x} + Be^{\\beta x}\\).",
   "A repeated root α: \\(y = (A + Bx)e^{\\alpha x}\\).",
   "Complex roots p ± qi: \\(y = e^{px}(A\\cos qx + B\\sin qx)\\). If p = 0 this is \\(A\\cos qx + B\\sin qx\\), simple harmonic motion.",
   "This solution of the equation with right-hand side zero is called the complementary function. Two conditions, such as y and \\(\\dfrac{dy}{dx}\\) at x = 0, fix A and B."
  ],
  "examples": [
   {
    "q": "Find the general solution of \\(y'' - 6y' + 9y = 0\\).",
    "steps": [
     "\\(m^2 - 6m + 9 = 0\\), \\((m - 3)^2 = 0\\): repeated root 3.",
     "\\(y = (A + Bx)e^{3x}\\)."
    ]
   }
  ],
  "terms": [
   "auxiliary equation",
   "complementary function",
   "repeated root",
   "complex roots",
   "general solution"
  ],
  "examiner": [
   "auxiliary equation correct",
   "correct form for the type of roots",
   "derivative found before using the second condition",
   "constants found"
  ],
  "mistake": "Writing \\(Ae^{3x} + Be^{3x}\\) for a repeated root, which is really only one arbitrary constant.",
  "questions": [
   {
    "q": "Solve \\(\\dfrac{d^2y}{dx^2} - \\dfrac{dy}{dx} - 6y = 0\\), given that y = 3 and \\(\\dfrac{dy}{dx} = -1\\) when x = 0.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(m^2 - m - 6 = 0\\)",
     "A1: \\(y = Ae^{3x} + Be^{-2x}\\)",
     "M1: differentiates and uses both conditions",
     "A1: A + B = 3 and 3A − 2B = −1",
     "A1: \\(y = e^{3x} + 2e^{-2x}\\)"
    ],
    "ans": "\\(y = e^{3x} + 2e^{-2x}\\)",
    "check": {
     "v": [
      1,
      2
     ],
     "hint": "A, then B, in y = Ae^{3x} + Be^{−2x}"
    },
    "worked": [
     "\\(m^2 - m - 6 = (m - 3)(m + 2) = 0\\), so m = 3 or −2: \\(y = Ae^{3x} + Be^{-2x}\\).",
     "\\(y' = 3Ae^{3x} - 2Be^{-2x}\\).",
     "x = 0: A + B = 3 and 3A − 2B = −1. So 3A − 2(3 − A) = −1, 5A = 5, A = 1 and B = 2.",
     "\\(y = e^{3x} + 2e^{-2x}\\)."
    ]
   },
   {
    "q": "Solve \\(\\dfrac{d^2y}{dx^2} + 4\\dfrac{dy}{dx} + 13y = 0\\), given that y = 2 and \\(\\dfrac{dy}{dx} = 0\\) when x = 0.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(m = \\dfrac{-4 \\pm \\sqrt{16 - 52}}{2}\\)",
     "A1: \\(m = -2 \\pm 3i\\)",
     "A1: \\(y = e^{-2x}(A\\cos 3x + B\\sin 3x)\\)",
     "M1: uses both conditions with the product rule",
     "A1: A = 2, \\(B = \\frac{4}{3}\\)"
    ],
    "ans": "\\(y = e^{-2x}\\left(2\\cos 3x + \\frac{4}{3}\\sin 3x\\right)\\)",
    "check": {
     "v": [
      2,
      1.3333333333333333
     ],
     "tol": 0.003,
     "hint": "A, then B"
    },
    "worked": [
     "\\(m^2 + 4m + 13 = 0\\): \\(m = \\dfrac{-4 \\pm \\sqrt{-36}}{2} = -2 \\pm 3i\\).",
     "\\(y = e^{-2x}(A\\cos 3x + B\\sin 3x)\\). x = 0: A = 2.",
     "\\(y' = -2e^{-2x}(A\\cos 3x + B\\sin 3x) + e^{-2x}(-3A\\sin 3x + 3B\\cos 3x)\\). x = 0: −2A + 3B = 0.",
     "So \\(B = \\frac{4}{3}\\): \\(y = e^{-2x}\\left(2\\cos 3x + \\frac{4}{3}\\sin 3x\\right)\\)."
    ]
   }
  ]
 },
 "fm-fp2-de2.1": {
  "title": "Particular integrals and the full solution",
  "notes": [
   "For \\(ay'' + by' + cy = f(x)\\): general solution = complementary function (CF) + particular integral (PI). The PI is any one solution of the full equation.",
   "Trial forms: f(x) = \\(ke^{px}\\), try \\(\\lambda e^{px}\\). f(x) a polynomial of degree n, try a general polynomial of degree n (for example ax + b). f(x) = \\(m\\cos\\omega x + n\\sin\\omega x\\), try \\(\\lambda\\cos\\omega x + \\mu\\sin\\omega x\\), with both terms even if f has only one.",
   "If the trial form is already part of the CF, multiply it by x.",
   "Substitute the trial function and its derivatives into the equation and compare coefficients to find the constants.",
   "Only after adding CF + PI do you use the conditions to find A and B."
  ],
  "examples": [
   {
    "q": "Find a PI for \\(y'' + y' - 2y = 3e^{2x}\\).",
    "steps": [
     "The CF has \\(e^{x}\\) and \\(e^{-2x}\\), so try \\(\\lambda e^{2x}\\).",
     "\\(4\\lambda + 2\\lambda - 2\\lambda = 3\\), \\(\\lambda = \\frac{3}{4}\\): PI \\(= \\frac{3}{4}e^{2x}\\)."
    ]
   }
  ],
  "terms": [
   "particular integral",
   "complementary function",
   "trial function",
   "comparing coefficients",
   "general solution"
  ],
  "examiner": [
   "CF correct",
   "suitable trial form",
   "coefficients compared correctly",
   "conditions applied to CF + PI"
  ],
  "mistake": "Using the conditions on the CF alone before adding the PI, which gives the wrong A and B.",
  "questions": [
   {
    "q": "(a) Find the general solution of \\(\\dfrac{d^2y}{dx^2} - 3\\dfrac{dy}{dx} + 2y = 4x + 2\\). (b) Find the particular solution with y = 5 and \\(\\dfrac{dy}{dx} = 4\\) when x = 0.",
    "marks": 7,
    "kind": "method",
    "ms": [
     "M1: \\(m^2 - 3m + 2 = 0\\)",
     "A1: CF \\(Ae^{x} + Be^{2x}\\)",
     "M1: tries y = ax + b",
     "A1: a = 2, b = 4",
     "M1: uses both conditions on CF + PI",
     "A1: A + B = 1 and A + 2B = 2",
     "A1: \\(y = e^{2x} + 2x + 4\\)"
    ],
    "ans": "\\(y = Ae^{x} + Be^{2x} + 2x + 4\\); \\(y = e^{2x} + 2x + 4\\)",
    "check": {
     "v": [
      2,
      4,
      0,
      1
     ],
     "hint": "a and b in the PI ax + b, then A and B"
    },
    "worked": [
     "\\(m^2 - 3m + 2 = (m - 1)(m - 2)\\): CF \\(= Ae^{x} + Be^{2x}\\).",
     "Try y = ax + b: y' = a, y'' = 0. \\(-3a + 2ax + 2b = 4x + 2\\), so 2a = 4 and 2b − 3a = 2: a = 2, b = 4.",
     "\\(y = Ae^{x} + Be^{2x} + 2x + 4\\), \\(y' = Ae^{x} + 2Be^{2x} + 2\\).",
     "x = 0: A + B + 4 = 5 and A + 2B + 2 = 4. So A + B = 1, A + 2B = 2: B = 1, A = 0.",
     "\\(y = e^{2x} + 2x + 4\\)."
    ]
   },
   {
    "q": "Solve \\(\\dfrac{d^2y}{dx^2} + 9y = 10\\sin 2x\\), given that y = 0 and \\(\\dfrac{dy}{dx} = 1\\) when x = 0.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: CF \\(A\\cos 3x + B\\sin 3x\\)",
     "M1: tries \\(\\lambda\\cos 2x + \\mu\\sin 2x\\)",
     "A1: PI \\(2\\sin 2x\\)",
     "M1: uses y = 0 at x = 0: A = 0",
     "M1: differentiates and uses \\(y' = 1\\)",
     "A1: \\(y = 2\\sin 2x - \\sin 3x\\)"
    ],
    "ans": "\\(y = 2\\sin 2x - \\sin 3x\\)",
    "check": {
     "v": [
      2,
      0,
      -1
     ],
     "hint": "μ in the PI μ sin 2x, then A and B"
    },
    "worked": [
     "\\(m^2 + 9 = 0\\), \\(m = \\pm 3i\\): CF \\(= A\\cos 3x + B\\sin 3x\\).",
     "Try \\(y = \\lambda\\cos 2x + \\mu\\sin 2x\\): \\(y'' = -4y\\), so \\(5\\lambda\\cos 2x + 5\\mu\\sin 2x = 10\\sin 2x\\): \\(\\lambda = 0\\), \\(\\mu = 2\\).",
     "\\(y = A\\cos 3x + B\\sin 3x + 2\\sin 2x\\). x = 0: A = 0.",
     "\\(y' = 3B\\cos 3x + 4\\cos 2x\\) (with A = 0). x = 0: 3B + 4 = 1, B = −1.",
     "\\(y = 2\\sin 2x - \\sin 3x\\)."
    ]
   }
  ]
 },
 "fm-fp2-de2.2": {
  "title": "Second order equations reduced by a substitution",
  "notes": [
   "Equations such as \\(x^2\\dfrac{d^2y}{dx^2} + ax\\dfrac{dy}{dx} + by = f(x)\\) become equations with constant coefficients under the substitution \\(x = e^u\\).",
   "With \\(x = e^u\\): \\(\\dfrac{dy}{dx} = \\dfrac{1}{x}\\dfrac{dy}{du}\\), so \\(x\\dfrac{dy}{dx} = \\dfrac{dy}{du}\\).",
   "Differentiating again: \\(\\dfrac{d^2y}{dx^2} = \\dfrac{1}{x^2}\\left(\\dfrac{d^2y}{du^2} - \\dfrac{dy}{du}\\right)\\), so \\(x^2\\dfrac{d^2y}{dx^2} = \\dfrac{d^2y}{du^2} - \\dfrac{dy}{du}\\).",
   "Solve the new equation in u with the auxiliary equation, then replace u by ln x. Remember \\(e^{ku} = x^k\\).",
   "Other substitutions are given in the question. Differentiate them carefully with the chain and product rules."
  ],
  "examples": [
   {
    "q": "With \\(x = e^u\\), what does \\(e^{2u}\\) become?",
    "steps": [
     "\\(e^{2u} = (e^u)^2 = x^2\\)."
    ]
   }
  ],
  "terms": [
   "substitution",
   "chain rule",
   "constant coefficients",
   "auxiliary equation",
   "u = ln x"
  ],
  "examiner": [
   "first derivative in terms of u",
   "second derivative with the product rule",
   "transformed equation shown",
   "answer back in x"
  ],
  "mistake": "Writing \\(\\dfrac{d^2y}{dx^2} = \\dfrac{1}{x^2}\\dfrac{d^2y}{du^2}\\), missing the \\(-\\dfrac{dy}{du}\\) term from the product rule.",
  "questions": [
   {
    "q": "(a) Show that the substitution \\(x = e^u\\) transforms \\(x^2\\dfrac{d^2y}{dx^2} - 2x\\dfrac{dy}{dx} + 2y = 0\\) into \\(\\dfrac{d^2y}{du^2} - 3\\dfrac{dy}{du} + 2y = 0\\). (b) Hence find y in terms of x, given that y = 1 and \\(\\dfrac{dy}{dx} = 4\\) when x = 1.",
    "marks": 7,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{dy}{dx} = \\dfrac{1}{x}\\dfrac{dy}{du}\\)",
     "M1: \\(\\dfrac{d^2y}{dx^2} = \\dfrac{1}{x^2}\\left(\\dfrac{d^2y}{du^2} - \\dfrac{dy}{du}\\right)\\)",
     "A1: obtains the given equation",
     "M1: \\(m^2 - 3m + 2 = 0\\)",
     "A1: \\(y = Ae^u + Be^{2u} = Ax + Bx^2\\)",
     "M1: uses both conditions",
     "A1: \\(y = 3x^2 - 2x\\)"
    ],
    "ans": "\\(y = 3x^2 - 2x\\)",
    "check": {
     "v": [
      -2,
      3
     ],
     "hint": "A, then B, in y = Ax + Bx²"
    },
    "worked": [
     "\\(\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\times \\dfrac{du}{dx} = \\dfrac{1}{x}\\dfrac{dy}{du}\\).",
     "\\(\\dfrac{d^2y}{dx^2} = -\\dfrac{1}{x^2}\\dfrac{dy}{du} + \\dfrac{1}{x} \\times \\dfrac{1}{x}\\dfrac{d^2y}{du^2}\\).",
     "Substituting: \\(\\left(\\dfrac{d^2y}{du^2} - \\dfrac{dy}{du}\\right) - 2\\dfrac{dy}{du} + 2y = 0\\), which is \\(\\dfrac{d^2y}{du^2} - 3\\dfrac{dy}{du} + 2y = 0\\).",
     "Roots 1 and 2: \\(y = Ae^u + Be^{2u} = Ax + Bx^2\\).",
     "x = 1: A + B = 1; \\(y' = A + 2Bx\\), so A + 2B = 4. B = 3, A = −2: \\(y = 3x^2 - 2x\\)."
    ]
   },
   {
    "q": "Use the substitution \\(x = e^u\\) to solve \\(x^2\\dfrac{d^2y}{dx^2} + x\\dfrac{dy}{dx} + 4y = 0\\), x > 0, given that y = 3 and \\(\\dfrac{dy}{dx} = 2\\) when x = 1.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: transforms to \\(\\dfrac{d^2y}{du^2} + 4y = 0\\)",
     "A1: \\(y = A\\cos 2u + B\\sin 2u\\)",
     "A1: \\(y = A\\cos(2\\ln x) + B\\sin(2\\ln x)\\)",
     "M1: uses both conditions",
     "A1: \\(y = 3\\cos(2\\ln x) + \\sin(2\\ln x)\\)"
    ],
    "ans": "\\(y = 3\\cos(2\\ln x) + \\sin(2\\ln x)\\)",
    "check": {
     "v": [
      3,
      1
     ],
     "hint": "A, then B"
    },
    "worked": [
     "\\(x^2y'' = \\dfrac{d^2y}{du^2} - \\dfrac{dy}{du}\\) and \\(xy' = \\dfrac{dy}{du}\\), so the equation becomes \\(\\dfrac{d^2y}{du^2} + 4y = 0\\).",
     "\\(m = \\pm 2i\\): \\(y = A\\cos 2u + B\\sin 2u = A\\cos(2\\ln x) + B\\sin(2\\ln x)\\).",
     "x = 1 (u = 0): y = A = 3.",
     "\\(\\dfrac{dy}{dx} = \\dfrac{1}{x}\\left(-2A\\sin(2\\ln x) + 2B\\cos(2\\ln x)\\right)\\). At x = 1: 2B = 2, B = 1."
    ]
   }
  ]
 },
 "fm-fp2-mac.0": {
  "title": "Maclaurin series",
  "notes": [
   "The Maclaurin series of f(x) is \\(f(0) + f'(0)x + \\dfrac{f''(0)}{2!}x^2 + \\dfrac{f'''(0)}{3!}x^3 + \\dots + \\dfrac{f^{(r)}(0)}{r!}x^r + \\dots\\)",
   "To derive one, find f(0), f'(0), f''(0), ... using third and higher derivatives, then substitute.",
   "Standard series (in the formula book): \\(e^x = 1 + x + \\frac{x^2}{2!} + \\dots\\), \\(\\sin x = x - \\frac{x^3}{3!} + \\dots\\), \\(\\cos x = 1 - \\frac{x^2}{2!} + \\dots\\), \\(\\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots\\) for \\(-1 < x \\leq 1\\).",
   "Build new series by substituting (\\(e^{2x}\\): replace x by 2x), multiplying two series, or composing them. Keep only terms up to the power you need.",
   "A series is only valid where it converges, for example \\(\\ln(1 + x)\\) needs \\(-1 < x \\leq 1\\)."
  ],
  "examples": [
   {
    "q": "Find the series for \\(e^{-x^2}\\) up to \\(x^4\\).",
    "steps": [
     "Replace x by \\(-x^2\\) in \\(e^x\\): \\(1 - x^2 + \\dfrac{x^4}{2}\\)."
    ]
   }
  ],
  "terms": [
   "Maclaurin series",
   "higher derivatives",
   "factorial",
   "validity",
   "standard series"
  ],
  "examiner": [
   "derivatives correct",
   "values at x = 0",
   "factorials in the denominators",
   "terms up to the power asked"
  ],
  "mistake": "Forgetting to divide by r! for the \\(x^r\\) term.",
  "questions": [
   {
    "q": "\\(f(x) = \\ln(1 + \\sin x)\\). Find f'(x), f''(x) and f'''(x), and hence find the Maclaurin series of f(x) up to and including the term in \\(x^3\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: \\(f'(x) = \\dfrac{\\cos x}{1 + \\sin x}\\)",
     "M1: quotient rule for f''(x)",
     "A1: \\(f''(x) = -\\dfrac{1}{1 + \\sin x}\\)",
     "A1: \\(f'''(x) = \\dfrac{\\cos x}{(1 + \\sin x)^2}\\)",
     "M1: f(0) = 0, f'(0) = 1, f''(0) = −1, f'''(0) = 1 substituted",
     "A1: \\(x - \\dfrac{x^2}{2} + \\dfrac{x^3}{6}\\)"
    ],
    "ans": "\\(x - \\dfrac{1}{2}x^2 + \\dfrac{1}{6}x^3\\)",
    "check": {
     "v": [
      1,
      -0.5,
      0.16666666666666666
     ],
     "tol": 0.003,
     "hint": "the coefficients of x, x² and x³"
    },
    "worked": [
     "\\(f'(x) = \\dfrac{\\cos x}{1 + \\sin x}\\).",
     "\\(f''(x) = \\dfrac{-\\sin x(1 + \\sin x) - \\cos^2 x}{(1 + \\sin x)^2} = \\dfrac{-(1 + \\sin x)}{(1 + \\sin x)^2} = -\\dfrac{1}{1 + \\sin x}\\).",
     "\\(f'''(x) = \\dfrac{\\cos x}{(1 + \\sin x)^2}\\).",
     "f(0) = 0, f'(0) = 1, f''(0) = −1, f'''(0) = 1.",
     "\\(f(x) = x - \\dfrac{x^2}{2!} + \\dfrac{x^3}{3!} = x - \\dfrac{x^2}{2} + \\dfrac{x^3}{6}\\)."
    ]
   },
   {
    "q": "Using standard series, find the Maclaurin series of \\(e^{2x}\\cos x\\) up to and including the term in \\(x^3\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(e^{2x} = 1 + 2x + 2x^2 + \\frac{4}{3}x^3\\)",
     "M1: multiplies by \\(1 - \\frac{x^2}{2}\\)",
     "A1: two correct terms after the constant",
     "A1: \\(1 + 2x + \\frac{3}{2}x^2 + \\frac{1}{3}x^3\\)"
    ],
    "ans": "\\(1 + 2x + \\dfrac{3}{2}x^2 + \\dfrac{1}{3}x^3\\)",
    "check": {
     "v": [
      1,
      2,
      1.5,
      0.3333333333333333
     ],
     "tol": 0.003,
     "hint": "the constant, then the coefficients of x, x², x³"
    },
    "worked": [
     "\\(e^{2x} = 1 + 2x + \\dfrac{(2x)^2}{2} + \\dfrac{(2x)^3}{6} = 1 + 2x + 2x^2 + \\dfrac{4}{3}x^3\\).",
     "\\(\\cos x = 1 - \\dfrac{x^2}{2} + \\dots\\)",
     "Product: \\(1 + 2x + \\left(2 - \\frac{1}{2}\\right)x^2 + \\left(\\frac{4}{3} - 1\\right)x^3\\).",
     "\\(= 1 + 2x + \\dfrac{3}{2}x^2 + \\dfrac{1}{3}x^3\\)."
    ]
   }
  ]
 },
 "fm-fp2-mac.1": {
  "title": "Taylor series",
  "notes": [
   "A Taylor series expands f(x) about x = a: \\(f(x) = f(a) + f'(a)(x - a) + \\dfrac{f''(a)}{2!}(x - a)^2 + \\dfrac{f'''(a)}{3!}(x - a)^3 + \\dots\\)",
   "Equivalently \\(f(a + h) = f(a) + hf'(a) + \\dfrac{h^2}{2!}f''(a) + \\dots\\). The Maclaurin series is the case a = 0.",
   "Use a Taylor series when the function or its derivatives are not defined at 0 (such as ln x), or to approximate values near a.",
   "Work out the derivatives at a, using exact values, and keep the powers as \\((x - a)^r\\) unless told to expand.",
   "The approximation is best for x close to a, where the higher powers of (x − a) are small."
  ],
  "examples": [
   {
    "q": "Write the first two terms of the Taylor series of \\(\\sqrt{x}\\) about x = 4.",
    "steps": [
     "f(4) = 2, \\(f'(x) = \\frac{1}{2\\sqrt{x}}\\), f'(4) = \\(\\frac{1}{4}\\).",
     "\\(\\sqrt{x} \\approx 2 + \\frac{1}{4}(x - 4)\\)."
    ]
   }
  ],
  "terms": [
   "Taylor series",
   "expansion about a point",
   "powers of (x − a)",
   "approximation",
   "higher derivatives"
  ],
  "examiner": [
   "derivatives at the right point",
   "exact values",
   "factorials",
   "powers of (x − a) kept"
  ],
  "mistake": "Substituting x = 0 into the derivatives instead of x = a.",
  "questions": [
   {
    "q": "Find the Taylor series of sin x in ascending powers of \\((x - \\pi)\\), up to and including the term in \\((x - \\pi)^3\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: derivatives cos x, −sin x, −cos x",
     "A1: values at π: 0, −1, 0, 1",
     "M1: Taylor series formula used",
     "A1: \\(-(x - \\pi) + \\dfrac{1}{6}(x - \\pi)^3\\)"
    ],
    "ans": "\\(-(x - \\pi) + \\dfrac{1}{6}(x - \\pi)^3\\)",
    "check": {
     "v": [
      -1,
      0,
      0.16666666666666666
     ],
     "tol": 0.003,
     "hint": "the coefficients of (x − π), (x − π)² and (x − π)³"
    },
    "worked": [
     "\\(f(\\pi) = \\sin\\pi = 0\\), \\(f'(\\pi) = \\cos\\pi = -1\\), \\(f''(\\pi) = -\\sin\\pi = 0\\), \\(f'''(\\pi) = -\\cos\\pi = 1\\).",
     "\\(\\sin x = 0 - (x - \\pi) + 0 + \\dfrac{1}{3!}(x - \\pi)^3\\).",
     "\\(= -(x - \\pi) + \\dfrac{1}{6}(x - \\pi)^3\\)."
    ]
   },
   {
    "q": "(a) Find the Taylor series of ln x about x = 2, up to and including the term in \\((x - 2)^3\\). (b) Use it to estimate ln 2.1, taking ln 2 = 0.693147, to 6 decimal places.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: derivatives \\(\\frac{1}{x}, -\\frac{1}{x^2}, \\frac{2}{x^3}\\)",
     "A1: values at 2: \\(\\frac{1}{2}, -\\frac{1}{4}, \\frac{1}{4}\\)",
     "M1: divides by factorials",
     "A1: \\(\\ln 2 + \\frac{1}{2}(x - 2) - \\frac{1}{8}(x - 2)^2 + \\frac{1}{24}(x - 2)^3\\)",
     "M1: substitutes x = 2.1",
     "A1: 0.741939"
    ],
    "ans": "\\(\\ln 2 + \\frac{1}{2}(x - 2) - \\frac{1}{8}(x - 2)^2 + \\frac{1}{24}(x - 2)^3\\); 0.741939",
    "check": {
     "v": [
      0.5,
      -0.125,
      0.041666666666666664,
      0.741939
     ],
     "tol": 0.0005,
     "hint": "the coefficients of (x − 2), (x − 2)², (x − 2)³, then the estimate"
    },
    "worked": [
     "\\(f'(x) = \\frac{1}{x}\\), \\(f''(x) = -\\frac{1}{x^2}\\), \\(f'''(x) = \\frac{2}{x^3}\\). At x = 2: \\(\\frac{1}{2}\\), \\(-\\frac{1}{4}\\), \\(\\frac{1}{4}\\).",
     "\\(\\ln x = \\ln 2 + \\frac{1}{2}(x - 2) - \\frac{1}{4 \\times 2}(x - 2)^2 + \\frac{1}{4 \\times 6}(x - 2)^3\\).",
     "\\(= \\ln 2 + \\frac{1}{2}(x - 2) - \\frac{1}{8}(x - 2)^2 + \\frac{1}{24}(x - 2)^3\\).",
     "x = 2.1: \\(0.693147 + 0.05 - 0.00125 + 0.0000417 = 0.741939\\) to 6 d.p."
    ]
   }
  ]
 },
 "fm-fp2-mac.2": {
  "title": "Series solutions of differential equations",
  "notes": [
   "When a differential equation is hard to solve exactly, a Taylor series gives an approximate solution near a known point.",
   "Use the equation itself to find the second derivative at the point, from the given values of y and \\(\\dfrac{dy}{dx}\\).",
   "Differentiate the whole equation with respect to x (product and chain rules, remembering y is a function of x) to get the third derivative, then again for the fourth.",
   "Substitute the values into \\(y = y_0 + y_0'(x - a) + \\dfrac{y_0''}{2!}(x - a)^2 + \\dots\\)",
   "Use the series to estimate y at a value of x close to a."
  ],
  "examples": [
   {
    "q": "\\(\\dfrac{dy}{dx} = x + y\\), y = 1 at x = 0. Find \\(\\dfrac{d^2y}{dx^2}\\) at x = 0.",
    "steps": [
     "\\(\\dfrac{d^2y}{dx^2} = 1 + \\dfrac{dy}{dx}\\).",
     "At x = 0: \\(\\dfrac{dy}{dx} = 1\\), so \\(\\dfrac{d^2y}{dx^2} = 2\\)."
    ]
   }
  ],
  "terms": [
   "series solution",
   "implicit differentiation",
   "Taylor series",
   "initial conditions",
   "approximation"
  ],
  "examiner": [
   "differentiates the equation correctly, including products",
   "values at the point found in order",
   "factorials",
   "series and estimate"
  ],
  "mistake": "Differentiating \\(y^2\\) as 2y instead of \\(2y\\dfrac{dy}{dx}\\).",
  "questions": [
   {
    "q": "y satisfies \\(\\dfrac{d^2y}{dx^2} + 2x\\dfrac{dy}{dx} + y = 0\\), with y = 1 and \\(\\dfrac{dy}{dx} = 2\\) at x = 0. Find a series solution for y in ascending powers of x, up to and including the term in \\(x^4\\).",
    "marks": 7,
    "kind": "method",
    "ms": [
     "B1: \\(y''(0) = -1\\)",
     "M1: differentiates: \\(y''' + 2xy'' + 3y' = 0\\)",
     "A1: \\(y'''(0) = -6\\)",
     "M1: differentiates again: \\(y'''' + 2xy''' + 5y'' = 0\\)",
     "A1: \\(y''''(0) = 5\\)",
     "M1: uses the series with factorials",
     "A1: \\(1 + 2x - \\frac{1}{2}x^2 - x^3 + \\frac{5}{24}x^4\\)"
    ],
    "ans": "\\(y = 1 + 2x - \\dfrac{1}{2}x^2 - x^3 + \\dfrac{5}{24}x^4\\)",
    "check": {
     "v": [
      2,
      -0.5,
      -1,
      0.20833333333333334
     ],
     "tol": 0.003,
     "hint": "the coefficients of x, x², x³ and x⁴"
    },
    "worked": [
     "At x = 0: \\(y'' = -0 - 1 = -1\\).",
     "Differentiate: \\(y''' + 2y' + 2xy'' + y' = 0\\), so \\(y''' + 2xy'' + 3y' = 0\\). At 0: \\(y''' = -6\\).",
     "Again: \\(y'''' + 2y'' + 2xy''' + 3y'' = 0\\), so \\(y'''' + 2xy''' + 5y'' = 0\\). At 0: \\(y'''' = 5\\).",
     "\\(y = 1 + 2x - \\dfrac{1}{2!}x^2 - \\dfrac{6}{3!}x^3 + \\dfrac{5}{4!}x^4 = 1 + 2x - \\dfrac{1}{2}x^2 - x^3 + \\dfrac{5}{24}x^4\\)."
    ]
   },
   {
    "q": "\\(\\dfrac{dy}{dx} = x + y^2\\), with y = 1 at x = 0. Find the series for y up to and including the term in \\(x^3\\), and use it to estimate y at x = 0.1.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: y'(0) = 1",
     "M1: \\(y'' = 1 + 2yy'\\)",
     "A1: y''(0) = 3",
     "M1: \\(y''' = 2(y')^2 + 2yy''\\), y'''(0) = 8",
     "A1: \\(1 + x + \\frac{3}{2}x^2 + \\frac{4}{3}x^3\\)",
     "A1: 1.1163"
    ],
    "ans": "\\(y = 1 + x + \\dfrac{3}{2}x^2 + \\dfrac{4}{3}x^3\\); 1.1163",
    "check": {
     "v": [
      1.5,
      1.3333333333333333,
      1.116333
     ],
     "tol": 0.0005,
     "hint": "the coefficients of x² and x³, then the estimate"
    },
    "worked": [
     "y'(0) = 0 + 1 = 1.",
     "\\(y'' = 1 + 2y\\dfrac{dy}{dx}\\). At 0: 1 + 2 = 3.",
     "\\(y''' = 2\\left(\\dfrac{dy}{dx}\\right)^2 + 2y\\dfrac{d^2y}{dx^2}\\). At 0: 2 + 6 = 8.",
     "\\(y = 1 + x + \\dfrac{3}{2}x^2 + \\dfrac{8}{6}x^3 = 1 + x + \\dfrac{3}{2}x^2 + \\dfrac{4}{3}x^3\\).",
     "x = 0.1: \\(1 + 0.1 + 0.015 + 0.00133 = 1.1163\\) (4 d.p.)."
    ]
   }
  ]
 },
 "fm-fp2-pol.0": {
  "title": "Polar coordinates and polar curves",
  "notes": [
   "A point has polar coordinates (r, θ): distance r from the pole O and angle θ from the initial line. In this unit r ≥ 0, so only the parts of a curve with r ≥ 0 are drawn.",
   "Converting: \\(x = r\\cos\\theta\\), \\(y = r\\sin\\theta\\), \\(r^2 = x^2 + y^2\\).",
   "Standard curves: r = a is a circle about O; \\(r = 2a\\cos\\theta\\) is a circle through O with centre (a, 0); θ = α is a half-line; \\(r = p\\sec(\\alpha - \\theta)\\) is a straight line; \\(r = k\\theta\\) is a spiral.",
   "\\(r = a(1 + \\cos\\theta)\\) is a cardioid with a cusp at O. \\(r = a(p + q\\cos\\theta)\\) with p > q is a limaçon: dimpled if \\(p < 2q\\), egg-shaped if \\(p \\geq 2q\\). \\(r = a\\cos 2\\theta\\) and \\(r^2 = a^2\\cos 2\\theta\\) have loops.",
   "To sketch, tabulate r for key values of θ (0, \\(\\frac{\\pi}{2}\\), π, ...), find the maximum r, and check where r = 0."
  ],
  "examples": [
   {
    "q": "Write \\(r = 2\\sec\\theta\\) in Cartesian form.",
    "steps": [
     "\\(r\\cos\\theta = 2\\), so x = 2: a vertical line."
    ]
   }
  ],
  "terms": [
   "pole",
   "initial line",
   "cardioid",
   "limaçon",
   "Cartesian form"
  ],
  "examiner": [
   "correct shape and orientation",
   "key points labelled",
   "r ≥ 0 respected",
   "conversion formulae used correctly"
  ],
  "mistake": "Plotting negative values of r, which this specification does not use.",
  "questions": [
   {
    "q": "Show that the curve with polar equation \\(r = 4\\cos\\theta\\) is a circle, and find its centre and radius.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: multiplies by r: \\(r^2 = 4r\\cos\\theta\\)",
     "M1: \\(x^2 + y^2 = 4x\\)",
     "A1: \\((x - 2)^2 + y^2 = 4\\): centre (2, 0), radius 2"
    ],
    "ans": "Centre (2, 0), radius 2",
    "check": {
     "v": [
      2,
      0,
      2
     ],
     "hint": "the centre (x, y), then the radius"
    },
    "worked": [
     "\\(r^2 = 4r\\cos\\theta\\), so \\(x^2 + y^2 = 4x\\).",
     "\\((x - 2)^2 + y^2 = 4\\): a circle with centre (2, 0) and radius 2."
    ]
   },
   {
    "q": "Find the polar coordinates of the points where the cardioid \\(r = 3(1 + \\cos\\theta)\\), \\(-\\pi < \\theta \\leq \\pi\\), meets the circle \\(r = \\frac{9}{2}\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(3(1 + \\cos\\theta) = \\frac{9}{2}\\)",
     "A1: \\(\\cos\\theta = \\frac{1}{2}\\)",
     "A1: \\(\\theta = \\pm\\frac{\\pi}{3}\\)",
     "A1: \\(\\left(\\frac{9}{2}, \\frac{\\pi}{3}\\right)\\) and \\(\\left(\\frac{9}{2}, -\\frac{\\pi}{3}\\right)\\)"
    ],
    "ans": "\\(\\left(\\frac{9}{2}, \\frac{\\pi}{3}\\right)\\) and \\(\\left(\\frac{9}{2}, -\\frac{\\pi}{3}\\right)\\)",
    "check": {
     "v": [
      4.5,
      1.0471975511965976,
      -1.0471975511965976
     ],
     "tol": 0.003,
     "hint": "r, then the two values of θ"
    },
    "worked": [
     "At the intersections \\(3(1 + \\cos\\theta) = \\frac{9}{2}\\), so \\(1 + \\cos\\theta = \\frac{3}{2}\\) and \\(\\cos\\theta = \\frac{1}{2}\\).",
     "\\(\\theta = \\frac{\\pi}{3}\\) or \\(-\\frac{\\pi}{3}\\).",
     "Points: \\(\\left(\\frac{9}{2}, \\frac{\\pi}{3}\\right)\\) and \\(\\left(\\frac{9}{2}, -\\frac{\\pi}{3}\\right)\\)."
    ]
   }
  ]
 },
 "fm-fp2-pol.1": {
  "title": "Areas enclosed by polar curves",
  "notes": [
   "The area swept out by a polar curve between θ = α and θ = β is \\(\\dfrac{1}{2}\\displaystyle\\int_\\alpha^\\beta r^2 \\, d\\theta\\).",
   "Square r first, then use double angle identities: \\(\\cos^2\\theta = \\frac{1}{2}(1 + \\cos 2\\theta)\\) and \\(\\sin^2\\theta = \\frac{1}{2}(1 - \\cos 2\\theta)\\).",
   "Use symmetry: for a curve symmetric about the initial line, find the area for \\(0 \\leq \\theta \\leq \\pi\\) and double it.",
   "For a region between two curves, find where they meet, then subtract one area from the other, or add pieces from each curve. Some regions need a triangle as well.",
   "Choose limits so that r ≥ 0 throughout the range."
  ],
  "examples": [
   {
    "q": "Find the area enclosed by the circle r = 3 using the formula.",
    "steps": [
     "\\(\\dfrac{1}{2}\\displaystyle\\int_0^{2\\pi} 9 \\, d\\theta = 9\\pi\\), as expected."
    ]
   }
  ],
  "terms": [
   "polar area",
   "limits of θ",
   "double angle identity",
   "symmetry",
   "region between curves"
  ],
  "examiner": [
   "½∫r² dθ with r squared correctly",
   "identity used before integrating",
   "correct limits",
   "exact answer"
  ],
  "mistake": "Forgetting the \\(\\frac{1}{2}\\), or squaring \\(1 + \\cos\\theta\\) as \\(1 + \\cos^2\\theta\\).",
  "questions": [
   {
    "q": "Find the exact area enclosed by the cardioid \\(r = 2(1 + \\cos\\theta)\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{1}{2}\\displaystyle\\int r^2 \\, d\\theta\\) with \\(r^2 = 4(1 + 2\\cos\\theta + \\cos^2\\theta)\\)",
     "M1: \\(\\cos^2\\theta = \\frac{1}{2}(1 + \\cos 2\\theta)\\)",
     "A1: \\(2\\left[\\frac{3}{2}\\theta + 2\\sin\\theta + \\frac{1}{4}\\sin 2\\theta\\right]\\)",
     "M1: limits 0 to 2π (or twice 0 to π)",
     "A1: 6π"
    ],
    "ans": "6π",
    "check": {
     "v": [
      18.84955592153876
     ],
     "hint": "the area"
    },
    "worked": [
     "\\(A = \\dfrac{1}{2}\\displaystyle\\int_0^{2\\pi} 4(1 + \\cos\\theta)^2 \\, d\\theta = 2\\int_0^{2\\pi} \\left(1 + 2\\cos\\theta + \\cos^2\\theta\\right) d\\theta\\).",
     "\\(= 2\\displaystyle\\int_0^{2\\pi} \\left(\\frac{3}{2} + 2\\cos\\theta + \\frac{1}{2}\\cos 2\\theta\\right) d\\theta\\).",
     "\\(= 2\\left[\\frac{3}{2}\\theta + 2\\sin\\theta + \\frac{1}{4}\\sin 2\\theta\\right]_0^{2\\pi} = 2 \\times 3\\pi = 6\\pi\\)."
    ]
   },
   {
    "q": "The curve C has equation \\(r = 4\\sin 2\\theta\\), \\(0 \\leq \\theta \\leq \\frac{\\pi}{2}\\), which is one loop. (a) Find the area of the loop. (b) Find the area of the part of the loop between the initial line and the half-line \\(\\theta = \\frac{\\pi}{8}\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{1}{2}\\displaystyle\\int 16\\sin^2 2\\theta \\, d\\theta\\)",
     "M1: \\(\\sin^2 2\\theta = \\frac{1}{2}(1 - \\cos 4\\theta)\\)",
     "A1: \\(4\\theta - \\sin 4\\theta\\)",
     "A1: (a) 2π",
     "M1: limits 0 and \\(\\frac{\\pi}{8}\\)",
     "A1: (b) \\(\\frac{\\pi}{2} - 1\\)"
    ],
    "ans": "(a) 2π (b) \\(\\dfrac{\\pi}{2} - 1\\)",
    "check": {
     "v": [
      6.283185307179586,
      0.5707963267948966
     ],
     "tol": 0.003,
     "hint": "the area of the loop, then the smaller area"
    },
    "worked": [
     "\\(\\dfrac{1}{2}\\displaystyle\\int 16\\sin^2 2\\theta \\, d\\theta = 4\\int (1 - \\cos 4\\theta) \\, d\\theta = 4\\theta - \\sin 4\\theta\\).",
     "(a) From 0 to \\(\\frac{\\pi}{2}\\): \\(2\\pi - \\sin 2\\pi = 2\\pi\\).",
     "(b) From 0 to \\(\\frac{\\pi}{8}\\): \\(\\frac{\\pi}{2} - \\sin\\frac{\\pi}{2} = \\frac{\\pi}{2} - 1\\)."
    ]
   }
  ]
 },
 "fm-fp2-pol.2": {
  "title": "Tangents parallel or perpendicular to the initial line",
  "notes": [
   "Write the curve in parametric form with θ as the parameter: \\(x = r\\cos\\theta\\) and \\(y = r\\sin\\theta\\), with r replaced by its formula in θ.",
   "A tangent is parallel to the initial line where \\(\\dfrac{dy}{d\\theta} = 0\\) (and \\(\\dfrac{dx}{d\\theta} \\neq 0\\)).",
   "A tangent is perpendicular to the initial line where \\(\\dfrac{dx}{d\\theta} = 0\\) (and \\(\\dfrac{dy}{d\\theta} \\neq 0\\)).",
   "Differentiate with the product rule, then use identities (for example \\(\\cos 2\\theta = 2\\cos^2\\theta - 1\\)) to get an equation in one trig function.",
   "Find r at each solution and give the points in polar form, or the equation of the tangent, such as \\(r\\sin\\theta = k\\) (y = k) or \\(r\\cos\\theta = k\\) (x = k). Reject the pole if r = 0 there."
  ],
  "examples": [
   {
    "q": "Write y in terms of θ for \\(r = 1 + \\cos\\theta\\).",
    "steps": [
     "\\(y = r\\sin\\theta = \\sin\\theta + \\sin\\theta\\cos\\theta = \\sin\\theta + \\frac{1}{2}\\sin 2\\theta\\)."
    ]
   }
  ],
  "terms": [
   "tangent",
   "initial line",
   "parallel",
   "perpendicular",
   "product rule"
  ],
  "examiner": [
   "y = r sin θ or x = r cos θ formed",
   "differentiated correctly",
   "quadratic in cos θ solved",
   "r found and points given"
  ],
  "mistake": "Setting \\(\\dfrac{dr}{d\\theta} = 0\\), which finds the largest r, not a horizontal tangent.",
  "questions": [
   {
    "q": "Find the polar coordinates of the points on \\(r = 4(1 + \\cos\\theta)\\), \\(-\\pi < \\theta \\leq \\pi\\), where the tangent is parallel to the initial line, other than the pole.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(y = 4(\\sin\\theta + \\sin\\theta\\cos\\theta)\\)",
     "M1: \\(\\dfrac{dy}{d\\theta} = 4(\\cos\\theta + \\cos 2\\theta)\\)",
     "A1: \\(2\\cos^2\\theta + \\cos\\theta - 1 = 0\\)",
     "A1: \\(\\cos\\theta = \\frac{1}{2}\\) (cos θ = −1 gives the pole)",
     "M1: finds r",
     "A1: \\(\\left(6, \\frac{\\pi}{3}\\right)\\) and \\(\\left(6, -\\frac{\\pi}{3}\\right)\\)"
    ],
    "ans": "\\(\\left(6, \\frac{\\pi}{3}\\right)\\) and \\(\\left(6, -\\frac{\\pi}{3}\\right)\\)",
    "check": {
     "v": [
      6,
      1.0471975511965976,
      -1.0471975511965976
     ],
     "tol": 0.003,
     "hint": "r, then the two values of θ"
    },
    "worked": [
     "\\(y = r\\sin\\theta = 4\\sin\\theta + 4\\sin\\theta\\cos\\theta = 4\\sin\\theta + 2\\sin 2\\theta\\).",
     "\\(\\dfrac{dy}{d\\theta} = 4\\cos\\theta + 4\\cos 2\\theta = 0\\), so \\(2\\cos^2\\theta + \\cos\\theta - 1 = 0\\).",
     "\\((2\\cos\\theta - 1)(\\cos\\theta + 1) = 0\\): \\(\\cos\\theta = \\frac{1}{2}\\) or −1. cos θ = −1 gives θ = π and r = 0, the pole.",
     "\\(\\cos\\theta = \\frac{1}{2}\\): \\(\\theta = \\pm\\frac{\\pi}{3}\\), \\(r = 4 \\times \\frac{3}{2} = 6\\)."
    ]
   },
   {
    "q": "Find the equations, in Cartesian form, of the tangents to \\(r = 2 + \\cos\\theta\\) that are perpendicular to the initial line.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(x = 2\\cos\\theta + \\cos^2\\theta\\)",
     "M1: \\(\\dfrac{dx}{d\\theta} = -2\\sin\\theta(1 + \\cos\\theta)\\)",
     "A1: θ = 0 or θ = π",
     "M1: finds r and x at each",
     "A1: x = 3 and x = −1"
    ],
    "ans": "x = 3 and x = −1",
    "check": {
     "v": [
      3,
      -1
     ],
     "hint": "the two values of c in x = c"
    },
    "worked": [
     "\\(x = r\\cos\\theta = 2\\cos\\theta + \\cos^2\\theta\\).",
     "\\(\\dfrac{dx}{d\\theta} = -2\\sin\\theta - 2\\sin\\theta\\cos\\theta = -2\\sin\\theta(1 + \\cos\\theta) = 0\\).",
     "So sin θ = 0 or cos θ = −1: θ = 0 or θ = π.",
     "θ = 0: r = 3, x = 3. θ = π: r = 1, x = −1. The tangents are x = 3 and x = −1."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "fm-fp2-ineq.0": [
  "Which is a safe first step for solving \\(\\dfrac{1}{x - 1} > 2\\)?",
  [
   "Multiply both sides by \\((x - 1)^2\\)",
   "Multiply both sides by \\(x - 1\\)",
   "Take reciprocals of both sides",
   "Square both sides"
  ],
  0,
  "\\((x - 1)^2\\) is never negative, so multiplying by it keeps the inequality the right way round. Multiplying by x − 1 would reverse it whenever x < 1."
 ],
 "fm-fp2-ser.0": [
  "What is \\(\\sum_{r=1}^{n} \\big(f(r) - f(r + 1)\\big)\\)?",
  [
   "\\(f(1) - f(n + 1)\\)",
   "\\(f(n + 1) - f(1)\\)",
   "\\(f(1) - f(n)\\)",
   "\\(f(0) - f(n)\\)"
  ],
  0,
  "Each \\(-f(r + 1)\\) cancels the \\(+f(r + 1)\\) in the next term, so only the first part of the first term and the second part of the last term are left."
 ],
 "fm-fp2-cx.0": [
  "What is \\(e^{i\\pi}\\)?",
  [
   "−1",
   "1",
   "i",
   "0"
  ],
  0,
  "By Euler's relation, \\(e^{i\\pi} = \\cos\\pi + i\\sin\\pi = -1 + 0i = -1\\)."
 ],
 "fm-fp2-cx.1": [
  "By De Moivre's theorem, what is \\((\\cos\\theta + i\\sin\\theta)^{-2}\\)?",
  [
   "\\(\\cos 2\\theta - i\\sin 2\\theta\\)",
   "\\(\\cos 2\\theta + i\\sin 2\\theta\\)",
   "\\(-\\cos 2\\theta - i\\sin 2\\theta\\)",
   "\\(\\cos\\theta^2 + i\\sin\\theta^2\\)"
  ],
  0,
  "With n = −2 it is \\(\\cos(-2\\theta) + i\\sin(-2\\theta)\\), and since cos is even and sin is odd that is \\(\\cos 2\\theta - i\\sin 2\\theta\\)."
 ],
 "fm-fp2-cx.2": [
  "How many distinct solutions does \\(z^5 = 1\\) have?",
  [
   "5",
   "1",
   "2",
   "10"
  ],
  0,
  "An equation \\(z^n = w\\) with w ≠ 0 has exactly n distinct roots, equally spaced around a circle. Here they are the five fifth roots of unity."
 ],
 "fm-fp2-cx.3": [
  "What is the locus \\(|z - 2| = |z + 4i|\\)?",
  [
   "The perpendicular bisector of the points 2 and −4i",
   "A circle with centre 2",
   "A half-line from 2",
   "A circle through 2 and −4i"
  ],
  0,
  "Points equally far from 2 and from −4i lie on the perpendicular bisector of the line joining them."
 ],
 "fm-fp2-cx.4": [
  "Under \\(w = \\dfrac{1}{z}\\), what is the image of the circle \\(|z| = 4\\)?",
  [
   "\\(|w| = \\frac{1}{4}\\)",
   "\\(|w| = 4\\)",
   "\\(|w| = 16\\)",
   "The line \\(u = \\frac{1}{4}\\)"
  ],
  0,
  "\\(z = \\frac{1}{w}\\), so \\(|z| = 4\\) becomes \\(\\frac{1}{|w|} = 4\\), which is \\(|w| = \\frac{1}{4}\\): a circle of radius \\(\\frac{1}{4}\\) about the origin."
 ],
 "fm-fp2-de1.0": [
  "What is the integrating factor for \\(\\dfrac{dy}{dx} + \\dfrac{3y}{x} = x\\)?",
  [
   "\\(x^3\\)",
   "\\(3x\\)",
   "\\(e^{3x}\\)",
   "\\(\\dfrac{1}{x^3}\\)"
  ],
  0,
  "\\(e^{\\int 3/x \\, dx} = e^{3\\ln x} = x^3\\). Multiplying by \\(x^3\\) makes the left side \\(\\dfrac{d}{dx}(x^3y)\\)."
 ],
 "fm-fp2-de1.1": [
  "With the substitution y = vx, what does \\(\\dfrac{dy}{dx}\\) become?",
  [
   "\\(v + x\\dfrac{dv}{dx}\\)",
   "\\(x\\dfrac{dv}{dx}\\)",
   "\\(\\dfrac{dv}{dx}\\)",
   "\\(v\\dfrac{dv}{dx}\\)"
  ],
  0,
  "y = vx is a product of two functions of x, so by the product rule \\(\\dfrac{dy}{dx} = v \\times 1 + x\\dfrac{dv}{dx}\\)."
 ],
 "fm-fp2-de2.0": [
  "The auxiliary equation has a repeated root 3. What is the complementary function?",
  [
   "\\((A + Bx)e^{3x}\\)",
   "\\(Ae^{3x} + Be^{3x}\\)",
   "\\(A\\cos 3x + B\\sin 3x\\)",
   "\\(Ae^{3x} + Be^{-3x}\\)"
  ],
  0,
  "A repeated root needs a second independent solution, \\(xe^{3x}\\), so the complementary function is \\((A + Bx)e^{3x}\\)."
 ],
 "fm-fp2-de2.1": [
  "Which trial function suits a particular integral of \\(y'' + y' - 2y = 3e^{2x}\\)?",
  [
   "\\(\\lambda e^{2x}\\)",
   "\\(\\lambda xe^{2x}\\)",
   "\\(\\lambda x^2e^{2x}\\)",
   "\\(\\lambda e^{x}\\)"
  ],
  0,
  "The auxiliary equation \\(m^2 + m - 2 = 0\\) has roots 1 and −2, so \\(e^{2x}\\) is not in the CF and \\(\\lambda e^{2x}\\) works."
 ],
 "fm-fp2-de2.2": [
  "With \\(x = e^u\\), what does \\(x\\dfrac{dy}{dx}\\) become?",
  [
   "\\(\\dfrac{dy}{du}\\)",
   "\\(\\dfrac{d^2y}{du^2}\\)",
   "\\(x^2\\dfrac{dy}{du}\\)",
   "\\(e^{-u}\\dfrac{dy}{du}\\)"
  ],
  0,
  "\\(\\dfrac{du}{dx} = \\dfrac{1}{x}\\), so \\(\\dfrac{dy}{dx} = \\dfrac{1}{x}\\dfrac{dy}{du}\\), and multiplying by x leaves \\(\\dfrac{dy}{du}\\)."
 ],
 "fm-fp2-mac.0": [
  "What is the coefficient of \\(x^3\\) in the Maclaurin series of sin x?",
  [
   "\\(-\\dfrac{1}{6}\\)",
   "\\(\\dfrac{1}{6}\\)",
   "\\(-\\dfrac{1}{3}\\)",
   "0"
  ],
  0,
  "\\(\\sin x = x - \\dfrac{x^3}{3!} + \\dots\\), and 3! = 6, so the coefficient is \\(-\\dfrac{1}{6}\\)."
 ],
 "fm-fp2-mac.1": [
  "A Taylor series about x = a is written in powers of which expression?",
  [
   "\\(x - a\\)",
   "x",
   "\\(x + a\\)",
   "\\(\\dfrac{x}{a}\\)"
  ],
  0,
  "Each term has \\(f^{(r)}(a)\\) multiplied by \\((x - a)^r\\), so the series is in powers of x − a. With a = 0 it is the Maclaurin series."
 ],
 "fm-fp2-mac.2": [
  "y'' is given by a differential equation. How do you find y'''(0)?",
  [
   "Differentiate the equation with respect to x, then substitute x = 0",
   "Integrate the equation",
   "Differentiate y''(0)",
   "Divide y''(0) by 3"
  ],
  0,
  "y''(0) is a number, so differentiating it gives 0. Differentiate the whole equation first, then put in the known values at x = 0."
 ],
 "fm-fp2-pol.0": [
  "What is the curve \\(r = 2a\\cos\\theta\\)?",
  [
   "A circle through the pole with centre (a, 0)",
   "A circle about the pole with radius 2a",
   "A cardioid",
   "A vertical straight line"
  ],
  0,
  "\\(r^2 = 2ar\\cos\\theta\\) gives \\(x^2 + y^2 = 2ax\\), that is \\((x - a)^2 + y^2 = a^2\\): a circle of radius a through O."
 ],
 "fm-fp2-pol.1": [
  "Which formula gives the area swept out by a polar curve?",
  [
   "\\(\\dfrac{1}{2}\\displaystyle\\int r^2 \\, d\\theta\\)",
   "\\(\\displaystyle\\int r \\, d\\theta\\)",
   "\\(\\displaystyle\\int r^2 \\, d\\theta\\)",
   "\\(\\dfrac{1}{2}\\displaystyle\\int r \\, d\\theta\\)"
  ],
  0,
  "A thin sector with angle δθ has area about \\(\\frac{1}{2}r^2\\delta\\theta\\), so adding them up gives \\(\\frac{1}{2}\\int r^2 \\, d\\theta\\)."
 ],
 "fm-fp2-pol.2": [
  "For a tangent perpendicular to the initial line, which derivative is zero?",
  [
   "\\(\\dfrac{dx}{d\\theta}\\)",
   "\\(\\dfrac{dy}{d\\theta}\\)",
   "\\(\\dfrac{dr}{d\\theta}\\)",
   "\\(\\dfrac{dy}{dx}\\)"
  ],
  0,
  "A tangent perpendicular to the initial line is vertical, where x stops changing: \\(\\dfrac{dx}{d\\theta} = 0\\) while \\(\\dfrac{dy}{d\\theta} \\neq 0\\)."
 ]
});
