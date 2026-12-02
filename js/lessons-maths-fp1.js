/* LESSONS: Mathematics FP1. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "fm-fp1-cx.0": {
  "title": "Complex numbers: arithmetic and equality",
  "notes": [
   "\\(i^2 = -1\\). A complex number is \\(z = a + bi\\): real part \\(\\text{Re}(z) = a\\), imaginary part \\(\\text{Im}(z) = b\\).",
   "Add and subtract real and imaginary parts separately. Multiply out brackets and replace \\(i^2\\) by −1.",
   "The complex conjugate of \\(z = a + bi\\) is \\(z^* = a - bi\\). \\(zz^* = a^2 + b^2\\), a real number.",
   "To divide, multiply the top and bottom by the conjugate of the bottom: \\(\\dfrac{z}{w} = \\dfrac{zw^*}{ww^*}\\).",
   "Two complex numbers are equal only if their real parts are equal and their imaginary parts are equal. Use this to solve equations such as \\((a + bi)^2 = 5 - 12i\\)."
  ],
  "examples": [
   {
    "q": "Simplify \\((2 + 3i)(1 - i)\\).",
    "steps": [
     "\\(2 - 2i + 3i - 3i^2 = 2 + i + 3\\).",
     "\\(= 5 + i\\)."
    ]
   }
  ],
  "terms": [
   "imaginary unit",
   "real part",
   "imaginary part",
   "complex conjugate",
   "equating parts"
  ],
  "examiner": [
   "i² replaced by −1",
   "conjugate of the denominator used",
   "real and imaginary parts equated",
   "answer in a + bi form"
  ],
  "mistake": "Writing \\(i^2 = 1\\), and multiplying only the denominator by the conjugate.",
  "questions": [
   {
    "q": "\\(z = 3 - 2i\\) and \\(w = 1 + 4i\\). Find zw and \\(\\dfrac{z}{w}\\) in the form a + bi.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(3 + 12i - 2i - 8i^2\\)",
     "A1: \\(zw = 11 + 10i\\)",
     "M1: \\(\\frac{(3 - 2i)(1 - 4i)}{(1 + 4i)(1 - 4i)}\\)",
     "A1: \\(-\\frac{5}{17} - \\frac{14}{17}i\\)"
    ],
    "ans": "\\(zw = 11 + 10i\\); \\(\\frac{z}{w} = -\\frac{5}{17} - \\frac{14}{17}i\\)",
    "check": {
     "v": [
      11,
      10,
      -0.29411764705882354,
      -0.8235294117647058
     ],
     "tol": 0.003,
     "complex": true,
     "hint": "zw, then z/w, each as a + bi"
    },
    "worked": [
     "\\(zw = 3 + 12i - 2i - 8i^2 = 11 + 10i\\).",
     "\\(\\frac{z}{w} = \\frac{(3 - 2i)(1 - 4i)}{1 + 16} = \\frac{3 - 12i - 2i + 8i^2}{17}\\).",
     "\\(= \\frac{-5 - 14i}{17}\\)."
    ]
   },
   {
    "q": "Find the two complex numbers z = a + bi, with a and b real, such that \\(z^2 = 5 - 12i\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(a^2 - b^2 + 2abi = 5 - 12i\\)",
     "M1: \\(a^2 - b^2 = 5\\) and \\(ab = -6\\)",
     "A1: \\(a^4 - 5a^2 - 36 = 0\\), so \\(a^2 = 9\\)",
     "A1: \\(z = 3 - 2i\\) or \\(z = -3 + 2i\\)"
    ],
    "ans": "\\(3 - 2i\\) and \\(-3 + 2i\\)",
    "check": {
     "v": [
      3,
      -2,
      -3,
      2
     ],
     "complex": true,
     "hint": "both values of z, as a + bi"
    },
    "worked": [
     "\\((a + bi)^2 = a^2 - b^2 + 2abi\\). Equate: \\(a^2 - b^2 = 5\\), \\(2ab = -12\\).",
     "\\(b = -\\frac{6}{a}\\): \\(a^2 - \\frac{36}{a^2} = 5\\), so \\(a^4 - 5a^2 - 36 = 0\\), \\((a^2 - 9)(a^2 + 4) = 0\\).",
     "a is real, so \\(a = \\pm 3\\), giving \\(b = \\mp 2\\).",
     "\\(z = 3 - 2i\\) or \\(z = -3 + 2i\\)."
    ]
   }
  ]
 },
 "fm-fp1-cx.1": {
  "title": "Modulus, argument and the Argand diagram",
  "notes": [
   "On an Argand diagram, \\(z = x + yi\\) is the point (x, y). Adding complex numbers adds them like vectors.",
   "Modulus \\(|z| = \\sqrt{x^2 + y^2}\\): the distance from the origin. Argument \\(\\arg z\\): the angle from the positive real axis, in radians, with \\(-\\pi < \\arg z \\leq \\pi\\).",
   "Find the argument with a sketch: work out \\(\\arctan\\left|\\frac{y}{x}\\right|\\), then adjust for the quadrant.",
   "Modulus-argument form: \\(z = r(\\cos\\theta + i\\sin\\theta)\\), where r = |z| and θ = arg z.",
   "\\(|zw| = |z||w|\\) and \\(\\left|\\frac{z}{w}\\right| = \\frac{|z|}{|w|}\\)."
  ],
  "examples": [
   {
    "q": "Find |z| and arg z for z = 1 + i.",
    "steps": [
     "\\(|z| = \\sqrt{2}\\).",
     "First quadrant: \\(\\arg z = \\frac{\\pi}{4}\\)."
    ]
   }
  ],
  "terms": [
   "Argand diagram",
   "modulus",
   "argument",
   "principal argument",
   "modulus-argument form"
  ],
  "examiner": [
   "sketch showing the quadrant",
   "argument in radians in (−π, π]",
   "exact values",
   "r(cos θ + i sin θ) form written out"
  ],
  "mistake": "Taking \\(\\arctan\\frac{y}{x}\\) straight from the calculator for points in the second or third quadrant.",
  "questions": [
   {
    "q": "\\(z = -1 + \\sqrt{3}i\\). Find |z| and arg z, and write z in the form \\(r(\\cos\\theta + i\\sin\\theta)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(|z| = 2\\)",
     "M1: \\(\\arctan\\sqrt{3} = \\frac{\\pi}{3}\\), second quadrant",
     "A1: \\(\\arg z = \\frac{2\\pi}{3}\\)",
     "A1: \\(2\\left(\\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3}\\right)\\)"
    ],
    "ans": "\\(|z| = 2\\), \\(\\arg z = \\frac{2\\pi}{3}\\)",
    "check": {
     "v": [
      2,
      2.0943951023931953
     ],
     "tol": 0.003,
     "hint": "|z|, then arg z in radians"
    },
    "worked": [
     "\\(|z| = \\sqrt{1 + 3} = 2\\).",
     "The point (−1, √3) is in the second quadrant; the reference angle is \\(\\arctan\\sqrt{3} = \\frac{\\pi}{3}\\).",
     "\\(\\arg z = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}\\).",
     "\\(z = 2\\left(\\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3}\\right)\\)."
    ]
   },
   {
    "q": "\\(z = \\dfrac{4}{1 - i}\\). Write z in the form a + bi, then find |z|, arg z and \\(|z^2|\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{4(1 + i)}{2}\\)",
     "A1: \\(2 + 2i\\)",
     "A1: \\(|z| = 2\\sqrt{2}\\), \\(\\arg z = \\frac{\\pi}{4}\\)",
     "A1: \\(|z^2| = |z|^2 = 8\\)"
    ],
    "ans": "\\(2 + 2i\\); \\(2\\sqrt{2}\\); \\(\\frac{\\pi}{4}\\); 8",
    "check": {
     "v": [
      2.8284271247461903,
      0.7853981633974483,
      8
     ],
     "tol": 0.003,
     "hint": "|z|, arg z, then |z²|"
    },
    "worked": [
     "\\(z = \\frac{4(1 + i)}{(1 - i)(1 + i)} = \\frac{4 + 4i}{2} = 2 + 2i\\).",
     "\\(|z| = \\sqrt{8} = 2\\sqrt{2}\\); first quadrant, \\(\\arg z = \\frac{\\pi}{4}\\).",
     "\\(|z^2| = |z|^2 = 8\\)."
    ]
   }
  ]
 },
 "fm-fp1-cx.2": {
  "title": "Complex roots of polynomial equations",
  "notes": [
   "A quadratic with a negative discriminant has two complex roots, a conjugate pair: \\(x = \\frac{-b \\pm i\\sqrt{4ac - b^2}}{2a}\\).",
   "Polynomials with real coefficients: if \\(a + bi\\) is a root, so is \\(a - bi\\).",
   "A conjugate pair \\(a \\pm bi\\) gives the real quadratic factor \\(x^2 - 2ax + (a^2 + b^2)\\): the sum of the roots and their product.",
   "Cubic with real coefficients: one real root (often found by the factor theorem) and either two more real roots or a conjugate pair. Quartic: divide by the known quadratic factor or compare coefficients.",
   "On an Argand diagram, conjugate roots are reflections of each other in the real axis."
  ],
  "examples": [
   {
    "q": "Solve \\(x^2 + 4x + 13 = 0\\).",
    "steps": [
     "\\(x = \\frac{-4 \\pm \\sqrt{16 - 52}}{2} = \\frac{-4 \\pm 6i}{2}\\).",
     "\\(x = -2 \\pm 3i\\)."
    ]
   }
  ],
  "terms": [
   "conjugate pair",
   "real coefficients",
   "factor theorem",
   "quadratic factor"
  ],
  "examiner": [
   "conjugate root stated with reason",
   "quadratic factor from sum and product",
   "comparison of coefficients or division",
   "all roots listed"
  ],
  "mistake": "Forgetting that the conjugate is also a root, and sign errors in \\(x^2 - 2ax + (a^2 + b^2)\\).",
  "questions": [
   {
    "q": "Show that x = 1 is a root of \\(x^3 - 5x^2 + 17x - 13 = 0\\), and find the other two roots.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(1 - 5 + 17 - 13 = 0\\)",
     "M1: quadratic factor \\(x^2 - 4x + 13\\)",
     "M1: quadratic formula",
     "A1: \\(x = 2 \\pm 3i\\)"
    ],
    "ans": "\\(x = 1\\), \\(2 + 3i\\), \\(2 - 3i\\)",
    "check": {
     "v": [
      1,
      2,
      3
     ],
     "hint": "the real root, then the real part and positive imaginary part of the complex roots"
    },
    "worked": [
     "f(1) = 1 − 5 + 17 − 13 = 0, so (x − 1) is a factor.",
     "\\(x^3 - 5x^2 + 17x - 13 = (x - 1)(x^2 - 4x + 13)\\).",
     "\\(x = \\frac{4 \\pm \\sqrt{16 - 52}}{2} = 2 \\pm 3i\\)."
    ]
   },
   {
    "q": "\\(f(x) = x^4 - 6x^3 + 18x^2 - 30x + 25\\). Given that 2 + i is a root of f(x) = 0, find a quadratic factor of f(x) and the other roots.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: 2 − i is also a root",
     "M1: factor \\(x^2 - 4x + 5\\)",
     "M1: divides or compares coefficients",
     "A1: other factor \\(x^2 - 2x + 5\\)",
     "A1: roots \\(2 \\pm i\\), \\(1 \\pm 2i\\)"
    ],
    "ans": "\\(x^2 - 4x + 5\\); roots \\(2 \\pm i\\) and \\(1 \\pm 2i\\)",
    "check": {
     "v": [
      -4,
      5,
      1,
      2
     ],
     "hint": "b and c in x² + bx + c, then the real and imaginary parts of 1 + 2i"
    },
    "worked": [
     "Real coefficients, so 2 − i is a root. Sum 4, product 5: factor \\(x^2 - 4x + 5\\).",
     "\\(f(x) = (x^2 - 4x + 5)(x^2 + px + 5)\\). The \\(x^3\\) terms: \\(p - 4 = -6\\), so \\(p = -2\\).",
     "Check the x term: \\(-4(5) + 5p = -20 - 10 = -30\\) ✓.",
     "\\(x^2 - 2x + 5 = 0\\) gives \\(x = 1 \\pm 2i\\)."
    ]
   }
  ]
 },
 "fm-fp1-rts.0": {
  "title": "Sum and product of the roots of a quadratic",
  "notes": [
   "If α and β are the roots of \\(ax^2 + bx + c = 0\\), then \\(\\alpha + \\beta = -\\frac{b}{a}\\) and \\(\\alpha\\beta = \\frac{c}{a}\\).",
   "Write other symmetric expressions in terms of α + β and αβ: \\(\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta\\).",
   "\\(\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)\\). You may be asked to prove this by expanding \\((\\alpha + \\beta)^3\\).",
   "\\(\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta}\\), and \\((\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta\\).",
   "You never need to find α and β themselves."
  ],
  "examples": [
   {
    "q": "For \\(x^2 - 4x + 1 = 0\\), find \\(\\alpha^2 + \\beta^2\\).",
    "steps": [
     "\\(\\alpha + \\beta = 4\\), \\(\\alpha\\beta = 1\\).",
     "\\(\\alpha^2 + \\beta^2 = 16 - 2 = 14\\)."
    ]
   }
  ],
  "terms": [
   "roots",
   "sum of roots",
   "product of roots",
   "symmetric function"
  ],
  "examiner": [
   "sign of −b/a correct",
   "identities quoted or derived",
   "no solving for α and β",
   "exact fractions"
  ],
  "mistake": "Writing \\(\\alpha + \\beta = \\frac{b}{a}\\) (the sign is wrong), and forgetting to divide by a.",
  "questions": [
   {
    "q": "α and β are the roots of \\(2x^2 - 5x + 4 = 0\\). Find α + β, αβ, \\(\\alpha^2 + \\beta^2\\) and \\(\\alpha^3 + \\beta^3\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(\\alpha + \\beta = \\frac{5}{2}\\)",
     "B1: \\(\\alpha\\beta = 2\\)",
     "A1: \\(\\alpha^2 + \\beta^2 = \\frac{25}{4} - 4 = \\frac{9}{4}\\)",
     "M1: \\((\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)\\)",
     "A1: \\(\\frac{125}{8} - 15 = \\frac{5}{8}\\)"
    ],
    "ans": "\\(\\frac{5}{2}\\), 2, \\(\\frac{9}{4}\\), \\(\\frac{5}{8}\\)",
    "check": {
     "v": [
      2.5,
      2,
      2.25,
      0.625
     ],
     "hint": "α + β, αβ, α² + β², then α³ + β³"
    },
    "worked": [
     "\\(\\alpha + \\beta = \\frac{5}{2}\\), \\(\\alpha\\beta = \\frac{4}{2} = 2\\).",
     "\\(\\alpha^2 + \\beta^2 = \\frac{25}{4} - 4 = \\frac{9}{4}\\).",
     "\\(\\alpha^3 + \\beta^3 = \\frac{125}{8} - 3(2)\\left(\\frac{5}{2}\\right) = \\frac{125}{8} - 15 = \\frac{5}{8}\\)."
    ]
   },
   {
    "q": "α and β are the roots of \\(x^2 - 3x + 7 = 0\\). Find α + β, αβ and \\(\\alpha^2 + \\beta^2\\), and explain what the sign of \\(\\alpha^2 + \\beta^2\\) tells you.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(\\alpha + \\beta = 3\\), \\(\\alpha\\beta = 7\\)",
     "M1: \\(9 - 14\\)",
     "A1: −5",
     "B1: real squares can't add to a negative, so the roots are not real"
    ],
    "ans": "3, 7, −5: the roots are complex",
    "check": {
     "v": [
      3,
      7,
      -5
     ],
     "hint": "α + β, αβ, then α² + β²"
    },
    "worked": [
     "\\(\\alpha + \\beta = 3\\), \\(\\alpha\\beta = 7\\).",
     "\\(\\alpha^2 + \\beta^2 = 9 - 14 = -5\\).",
     "If α and β were real, \\(\\alpha^2 + \\beta^2\\) would be ≥ 0. So the roots are a complex conjugate pair (the discriminant \\(9 - 28\\) is negative)."
    ]
   }
  ]
 },
 "fm-fp1-rts.1": {
  "title": "Equations with transformed roots",
  "notes": [
   "A quadratic with roots p and q is \\(x^2 - (p + q)x + pq = 0\\). Multiply through to clear fractions for integer coefficients.",
   "To find an equation whose roots are, say, α² and β², work out the new sum \\(\\alpha^2 + \\beta^2\\) and new product \\(\\alpha^2\\beta^2\\) from α + β and αβ.",
   "Useful new pairs: \\(\\frac{1}{\\alpha}, \\frac{1}{\\beta}\\); \\(\\alpha + k, \\beta + k\\); \\(\\frac{\\alpha}{\\beta}, \\frac{\\beta}{\\alpha}\\); \\(\\alpha^3, \\beta^3\\).",
   "Alternative for simple shifts: substitute. Roots α + 2 means \\(x = \\alpha + 2\\), so \\(\\alpha = x - 2\\): replace x by x − 2 in the original equation.",
   "Questions often say 'integer coefficients': multiply by the common denominator at the end."
  ],
  "examples": [
   {
    "q": "Roots p + q = 3 and pq = −2. Write the equation.",
    "steps": [
     "\\(x^2 - 3x - 2 = 0\\)."
    ]
   }
  ],
  "terms": [
   "transformed roots",
   "new sum",
   "new product",
   "integer coefficients",
   "substitution"
  ],
  "examiner": [
   "new sum and product found first",
   "x² − (sum)x + product",
   "integer coefficients",
   "= 0 included"
  ],
  "mistake": "Writing \\(+(\\text{sum})x\\) instead of \\(-(\\text{sum})x\\), and leaving out '= 0'.",
  "questions": [
   {
    "q": "α and β are the roots of \\(x^2 - 3x + 7 = 0\\). Find a quadratic equation with roots α² and β².",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\alpha^2 + \\beta^2 = 9 - 14 = -5\\)",
     "M1: \\(\\alpha^2\\beta^2 = 49\\)",
     "M1: \\(x^2 - (\\text{sum})x + \\text{product} = 0\\)",
     "A1: \\(x^2 + 5x + 49 = 0\\)"
    ],
    "ans": "\\(x^2 + 5x + 49 = 0\\)",
    "check": {
     "v": [
      5,
      49
     ],
     "form": "quadratic",
     "hint": "the equation, or p and q in x² + px + q = 0"
    },
    "worked": [
     "New sum \\(= (\\alpha + \\beta)^2 - 2\\alpha\\beta = 9 - 14 = -5\\).",
     "New product \\(= (\\alpha\\beta)^2 = 49\\).",
     "\\(x^2 + 5x + 49 = 0\\)."
    ]
   },
   {
    "q": "For the same α and β, find a quadratic equation with integer coefficients whose roots are \\(\\frac{\\alpha}{\\beta}\\) and \\(\\frac{\\beta}{\\alpha}\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: sum \\(= \\frac{\\alpha^2 + \\beta^2}{\\alpha\\beta}\\)",
     "A1: \\(-\\frac{5}{7}\\)",
     "B1: product 1",
     "A1: \\(7x^2 + 5x + 7 = 0\\)"
    ],
    "ans": "\\(7x^2 + 5x + 7 = 0\\)",
    "check": {
     "v": [
      0.7142857142857143,
      1
     ],
     "tol": 0.003,
     "form": "quadratic",
     "hint": "the equation"
    },
    "worked": [
     "Sum \\(= \\frac{\\alpha^2 + \\beta^2}{\\alpha\\beta} = -\\frac{5}{7}\\). Product \\(= 1\\).",
     "\\(x^2 + \\frac{5}{7}x + 1 = 0\\).",
     "Multiply by 7: \\(7x^2 + 5x + 7 = 0\\)."
    ]
   }
  ]
 },
 "fm-fp1-num.0": {
  "title": "Numerical solution of equations",
  "notes": [
   "If f is continuous on [a, b] and f(a), f(b) have opposite signs, there is a root between a and b. State both values and that f is continuous.",
   "Interval bisection: evaluate f at the midpoint and keep the half where the sign changes. Repeat to the accuracy needed.",
   "Linear interpolation: treat the curve as a straight line between (a, f(a)) and (b, f(b)). By similar triangles, \\(\\frac{\\alpha - a}{|f(a)|} = \\frac{b - \\alpha}{|f(b)|}\\).",
   "Newton-Raphson: \\(x_{n + 1} = x_n - \\frac{f(x_n)}{f'(x_n)}\\). It fails or behaves badly if \\(f'(x_n)\\) is 0 or close to 0.",
   "Only functions from P1 and P2 are used, so derivatives of powers, including fractional and negative ones."
  ],
  "examples": [
   {
    "q": "f(1) = −2 and f(2) = 7. Estimate the root by linear interpolation.",
    "steps": [
     "\\(\\frac{\\alpha - 1}{2} = \\frac{2 - \\alpha}{7}\\).",
     "\\(7\\alpha - 7 = 4 - 2\\alpha\\), so \\(\\alpha = \\frac{11}{9} = 1.22\\)."
    ]
   }
  ],
  "terms": [
   "sign change",
   "interval bisection",
   "linear interpolation",
   "Newton-Raphson",
   "continuous"
  ],
  "examiner": [
   "values of f stated, with the sign change and continuity",
   "interpolation by similar triangles",
   "f′(x) correct",
   "accuracy as asked"
  ],
  "mistake": "Forgetting to mention continuity, and using \\(f'(x_n)/f(x_n)\\) the wrong way up.",
  "questions": [
   {
    "q": "\\(f(x) = x^3 + 2x - 5\\). Show that f(x) = 0 has a root in [1, 2], estimate it by linear interpolation on [1, 2], then apply one step of the Newton-Raphson process with \\(x_0 = 1.3\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: f(1) = −2, f(2) = 7, sign change and f continuous",
     "M1: \\(\\frac{\\alpha - 1}{2} = \\frac{2 - \\alpha}{7}\\)",
     "A1: \\(\\alpha = 1.22\\)",
     "B1: \\(f'(x) = 3x^2 + 2\\)",
     "M1: \\(1.3 - \\frac{f(1.3)}{f'(1.3)} = 1.3 - \\frac{-0.203}{7.07}\\)",
     "A1: 1.329"
    ],
    "ans": "1.22; 1.329",
    "check": {
     "v": [
      1.2222222222222223,
      1.3287128712871286
     ],
     "tol": 0.003,
     "hint": "the interpolation estimate, then x₁"
    },
    "worked": [
     "f(1) = −2 < 0 and f(2) = 7 > 0, and f is continuous, so there is a root in [1, 2].",
     "Interpolation: \\(\\alpha = 1 + \\frac{2}{9} = 1.22\\).",
     "\\(f(1.3) = -0.203\\), \\(f'(1.3) = 7.07\\).",
     "\\(x_1 = 1.3 + \\frac{0.203}{7.07} = 1.329\\)."
    ]
   },
   {
    "q": "\\(f(x) = 2^x - 3x\\) has a root in [3, 4]. Use interval bisection three times to find an interval of width 0.125 that contains it.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: f(3) = −1, f(4) = 4",
     "M1: f(3.5) = 0.814 > 0, so [3, 3.5]",
     "M1: f(3.25) = −0.236 < 0, so [3.25, 3.5]",
     "A1: f(3.375) = 0.250 > 0, so [3.25, 3.375]"
    ],
    "ans": "[3.25, 3.375]",
    "check": {
     "v": [
      3.25,
      3.375
     ],
     "hint": "the two ends of the interval"
    },
    "worked": [
     "f(3) = 8 − 9 = −1, f(4) = 16 − 12 = 4.",
     "f(3.5) = 11.314 − 10.5 = 0.814: root in [3, 3.5].",
     "f(3.25) = 9.514 − 9.75 = −0.236: root in [3.25, 3.5].",
     "f(3.375) = 10.375 − 10.125 = 0.250: root in [3.25, 3.375]."
    ]
   }
  ]
 },
 "fm-fp1-crd.0": {
  "title": "The parabola",
  "notes": [
   "The parabola \\(y^2 = 4ax\\) has focus S(a, 0) and directrix \\(x = -a\\).",
   "Focus-directrix property: every point on the parabola is the same distance from the focus as from the directrix. So for P(x, y) on the curve, \\(PS = x + a\\).",
   "Parametric form: \\(x = at^2\\), \\(y = 2at\\). A general point is \\((at^2, 2at)\\).",
   "To find a: compare the equation with \\(y^2 = 4ax\\). For example \\(y^2 = 12x\\) has a = 3.",
   "Distances to the focus are easiest with \\(PS = x + a\\), rather than Pythagoras."
  ],
  "examples": [
   {
    "q": "Find the focus and directrix of \\(y^2 = 20x\\).",
    "steps": [
     "\\(4a = 20\\), so a = 5.",
     "Focus (5, 0); directrix x = −5."
    ]
   }
  ],
  "terms": [
   "parabola",
   "focus",
   "directrix",
   "parameter",
   "focus-directrix property"
  ],
  "examiner": [
   "a found from 4a",
   "focus and directrix as coordinates and an equation",
   "PS = x + a used",
   "both signs of y considered"
  ],
  "mistake": "Taking 4a as a (so y² = 12x gets focus (12, 0)), and missing the second point with negative y.",
  "questions": [
   {
    "q": "The parabola C has equation \\(y^2 = 12x\\). Find its focus S and directrix, show that P(12, 12) lies on C, and find the distance PS.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: a = 3, S(3, 0)",
     "B1: directrix x = −3",
     "B1: \\(12^2 = 144 = 12 \\times 12\\)",
     "A1: PS = 12 + 3 = 15"
    ],
    "ans": "S(3, 0); x = −3; PS = 15",
    "check": {
     "v": [
      3,
      -3,
      15
     ],
     "hint": "the x-coordinate of S, the directrix x = …, then PS"
    },
    "worked": [
     "\\(4a = 12\\), so a = 3: focus (3, 0), directrix x = −3.",
     "\\(12^2 = 144\\) and \\(12 \\times 12 = 144\\), so P is on C.",
     "PS equals the distance from P to the directrix: \\(12 + 3 = 15\\)."
    ]
   },
   {
    "q": "Find the points on the parabola \\(y^2 = 8x\\) that are 10 units from its focus.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: a = 2",
     "M1: x + 2 = 10",
     "A1: (8, 8) and (8, −8)"
    ],
    "ans": "(8, 8) and (8, −8)",
    "check": {
     "v": [
      8,
      8
     ],
     "hint": "x, then the positive y"
    },
    "worked": [
     "\\(4a = 8\\), a = 2: focus (2, 0), directrix x = −2.",
     "Distance to the focus = distance to the directrix = x + 2 = 10, so x = 8.",
     "\\(y^2 = 64\\), y = ±8: the points (8, 8) and (8, −8)."
    ]
   }
  ]
 },
 "fm-fp1-crd.1": {
  "title": "The rectangular hyperbola",
  "notes": [
   "The rectangular hyperbola \\(xy = c^2\\) has the coordinate axes as asymptotes.",
   "Parametric form: \\(x = ct\\), \\(y = \\frac{c}{t}\\). A general point is \\(\\left(ct, \\frac{c}{t}\\right)\\), t ≠ 0.",
   "To find where a line meets the curve, substitute y from the line into xy = c² and solve the quadratic.",
   "Given a point on the curve, find c from \\(c^2 = xy\\) (with c > 0) and the parameter from t = x/c.",
   "The two branches are in the first and third quadrants."
  ],
  "examples": [
   {
    "q": "Which value of c gives the curve xy = 25 in the form xy = c²?",
    "steps": [
     "\\(c^2 = 25\\), c = 5.",
     "General point (5t, 5/t)."
    ]
   }
  ],
  "terms": [
   "rectangular hyperbola",
   "asymptote",
   "parameter",
   "intersection"
  ],
  "examiner": [
   "substitution into xy = c²",
   "quadratic solved",
   "both intersection points",
   "parameter from x = ct"
  ],
  "mistake": "Writing the general point as (ct, ct), and losing the negative solution of the quadratic.",
  "questions": [
   {
    "q": "Find the points where the line \\(y = x - 6\\) meets the rectangular hyperbola \\(xy = 16\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(x(x - 6) = 16\\)",
     "A1: \\(x^2 - 6x - 16 = 0\\)",
     "A1: x = 8 or x = −2",
     "A1: (8, 2) and (−2, −8)"
    ],
    "ans": "(8, 2) and (−2, −8)",
    "check": {
     "v": [
      8,
      2,
      -2,
      -8
     ],
     "hint": "the coordinates of both points"
    },
    "worked": [
     "Substitute: \\(x(x - 6) = 16\\), so \\(x^2 - 6x - 16 = 0\\).",
     "\\((x - 8)(x + 2) = 0\\).",
     "x = 8 gives y = 2; x = −2 gives y = −8."
    ]
   },
   {
    "q": "The point (6, 1.5) lies on the rectangular hyperbola \\(xy = c^2\\), where c > 0. Find c and the value of the parameter t at this point.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(c^2 = 6 \\times 1.5 = 9\\)",
     "A1: c = 3",
     "A1: \\(t = \\frac{6}{3} = 2\\)"
    ],
    "ans": "c = 3, t = 2",
    "check": {
     "v": [
      3,
      2
     ],
     "hint": "c, then t"
    },
    "worked": [
     "\\(c^2 = 9\\), so c = 3.",
     "x = ct gives \\(6 = 3t\\), t = 2. Check: \\(\\frac{c}{t} = 1.5\\) ✓."
    ]
   }
  ]
 },
 "fm-fp1-crd.2": {
  "title": "Tangents and normals to the parabola and hyperbola",
  "notes": [
   "Find the gradient by implicit or direct differentiation (parametric differentiation is not needed in FP1). For \\(y^2 = 4ax\\): \\(2y\\frac{dy}{dx} = 4a\\). For \\(y = \\frac{c^2}{x}\\): \\(\\frac{dy}{dx} = -\\frac{c^2}{x^2}\\).",
   "Tangent: \\(y - y_1 = m(x - x_1)\\). Normal: gradient \\(-\\frac{1}{m}\\).",
   "General results (derived in exams with parameters): tangent to \\(y^2 = 4ax\\) at \\((at^2, 2at)\\) is \\(ty = x + at^2\\); tangent to \\(xy = c^2\\) at \\(\\left(ct, \\frac{c}{t}\\right)\\) is \\(x + t^2y = 2ct\\).",
   "A normal often meets the curve again: substitute and use the known root to factorise.",
   "Questions then ask for intercepts, areas of triangles, or loci."
  ],
  "examples": [
   {
    "q": "Find the gradient of \\(y^2 = 8x\\) at (2, 4).",
    "steps": [
     "\\(2y\\frac{dy}{dx} = 8\\), so \\(\\frac{dy}{dx} = \\frac{4}{y} = 1\\)."
    ]
   }
  ],
  "terms": [
   "tangent",
   "normal",
   "gradient",
   "implicit differentiation",
   "intercept"
  ],
  "examiner": [
   "derivative correct",
   "point substituted",
   "normal gradient −1/m",
   "equation in the form asked"
  ],
  "mistake": "Using the tangent's gradient for the normal, and forgetting the known root when the normal meets the curve again.",
  "questions": [
   {
    "q": "P(18, 12) lies on the parabola \\(y^2 = 8x\\). Find the equations of the tangent and the normal at P, and where each meets the x-axis.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{dy}{dx} = \\frac{4}{y} = \\frac{1}{3}\\)",
     "A1: tangent \\(x - 3y + 18 = 0\\)",
     "M1: normal gradient −3",
     "A1: normal \\(3x + y - 66 = 0\\)",
     "A1: tangent meets the x-axis at (−18, 0)",
     "A1: normal at (22, 0)"
    ],
    "ans": "Tangent \\(x - 3y + 18 = 0\\), normal \\(3x + y - 66 = 0\\); (−18, 0) and (22, 0)",
    "check": {
     "v": [
      -18,
      22
     ],
     "hint": "where the tangent meets the x-axis, then the normal"
    },
    "worked": [
     "\\(2y\\frac{dy}{dx} = 8\\): at y = 12, gradient \\(\\frac{1}{3}\\).",
     "Tangent: \\(y - 12 = \\frac{1}{3}(x - 18)\\), so \\(x - 3y + 18 = 0\\). At y = 0, x = −18.",
     "Normal: \\(y - 12 = -3(x - 18)\\), so \\(3x + y - 66 = 0\\). At y = 0, x = 22."
    ]
   },
   {
    "q": "P(12, 3) lies on \\(xy = 36\\). Find the equation of the normal at P in the form y = mx + c, and the coordinates of the point where the normal meets the curve again.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{dy}{dx} = -\\frac{36}{x^2} = -\\frac{1}{4}\\)",
     "M1: normal gradient 4",
     "A1: \\(y = 4x - 45\\)",
     "M1: \\(x(4x - 45) = 36\\)",
     "M1: \\((x - 12)(4x + 3) = 0\\)",
     "A1: \\(\\left(-\\frac{3}{4}, -48\\right)\\)"
    ],
    "ans": "\\(y = 4x - 45\\); \\(\\left(-\\frac{3}{4}, -48\\right)\\)",
    "check": {
     "v": [
      4,
      -45,
      -0.75,
      -48
     ],
     "hint": "m, c, then the coordinates of the second point"
    },
    "worked": [
     "\\(y = \\frac{36}{x}\\), \\(\\frac{dy}{dx} = -\\frac{36}{144} = -\\frac{1}{4}\\) at P.",
     "Normal gradient 4: \\(y - 3 = 4(x - 12)\\), \\(y = 4x - 45\\).",
     "\\(x(4x - 45) = 36\\): \\(4x^2 - 45x - 36 = 0\\). x = 12 is a root, so \\((x - 12)(4x + 3) = 0\\).",
     "\\(x = -\\frac{3}{4}\\), \\(y = \\frac{36}{-0.75} = -48\\)."
    ]
   }
  ]
 },
 "fm-fp1-mat.0": {
  "title": "Matrix arithmetic and products",
  "notes": [
   "A matrix of order m × n has m rows and n columns. Add or subtract matrices of the same order entry by entry; a scalar multiplies every entry.",
   "Product AB exists if A has as many columns as B has rows. If A is m × n and B is n × p, then AB is m × p.",
   "Entry in row i, column j of AB = row i of A 'times' column j of B (multiply matching entries and add).",
   "In general \\(AB \\neq BA\\): matrix multiplication is not commutative. It is associative: (AB)C = A(BC).",
   "The identity matrix I has 1s on the leading diagonal and 0s elsewhere: AI = IA = A."
  ],
  "examples": [
   {
    "q": "Find \\(\\begin{pmatrix}1 & 2\\\\0 & 3\\end{pmatrix}\\begin{pmatrix}4 & 0\\\\1 & 1\\end{pmatrix}\\).",
    "steps": [
     "Row 1: \\((4 + 2, 0 + 2) = (6, 2)\\). Row 2: \\((0 + 3, 0 + 3) = (3, 3)\\).",
     "\\(\\begin{pmatrix}6 & 2\\\\3 & 3\\end{pmatrix}\\)."
    ]
   }
  ],
  "terms": [
   "matrix",
   "order",
   "product",
   "identity matrix",
   "non-commutative"
  ],
  "examiner": [
   "orders checked before multiplying",
   "row by column",
   "AB and BA distinguished"
  ],
  "mistake": "Multiplying entry by entry, and assuming AB = BA.",
  "questions": [
   {
    "q": "\\(A = \\begin{pmatrix}2 & -1\\\\3 & 4\\end{pmatrix}\\) and \\(B = \\begin{pmatrix}1 & 0\\\\-2 & 5\\end{pmatrix}\\). Find AB and BA.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: row-by-column products",
     "A1: \\(AB = \\begin{pmatrix}4 & -5\\\\-5 & 20\\end{pmatrix}\\)",
     "M1: BA in the right order",
     "A1: \\(BA = \\begin{pmatrix}2 & -1\\\\11 & 22\\end{pmatrix}\\)"
    ],
    "ans": "\\(AB = \\begin{pmatrix}4 & -5\\\\-5 & 20\\end{pmatrix}\\), \\(BA = \\begin{pmatrix}2 & -1\\\\11 & 22\\end{pmatrix}\\)",
    "check": {
     "v": [
      4,
      -5,
      -5,
      20
     ],
     "hint": "the entries of AB, row by row"
    },
    "worked": [
     "AB: row 1 \\((2 + 2, 0 - 5)\\); row 2 \\((3 - 8, 0 + 20)\\).",
     "\\(AB = \\begin{pmatrix}4 & -5\\\\-5 & 20\\end{pmatrix}\\).",
     "BA: row 1 \\((2, -1)\\); row 2 \\((-4 + 15, 2 + 20)\\) = (11, 22). So AB ≠ BA."
    ]
   },
   {
    "q": "\\(A = \\begin{pmatrix}1 & 2 & 0\\\\-1 & 3 & 4\\end{pmatrix}\\) and \\(B = \\begin{pmatrix}2 & 1\\\\0 & -1\\\\3 & 2\\end{pmatrix}\\). State the order of AB and find it.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: 2 × 2",
     "M1: row-by-column",
     "A1: \\(\\begin{pmatrix}2 & -1\\\\10 & 4\\end{pmatrix}\\)"
    ],
    "ans": "2 × 2: \\(\\begin{pmatrix}2 & -1\\\\10 & 4\\end{pmatrix}\\)",
    "check": {
     "v": [
      2,
      -1,
      10,
      4
     ],
     "hint": "the entries of AB, row by row"
    },
    "worked": [
     "(2 × 3)(3 × 2) gives a 2 × 2 matrix.",
     "Row 1: \\((2 + 0 + 0, 1 - 2 + 0) = (2, -1)\\).",
     "Row 2: \\((-2 + 0 + 12, -1 - 3 + 8) = (10, 4)\\)."
    ]
   }
  ]
 },
 "fm-fp1-mat.1": {
  "title": "Determinants and inverses of 2 × 2 matrices",
  "notes": [
   "For \\(A = \\begin{pmatrix}a & b\\\\c & d\\end{pmatrix}\\), \\(\\det A = ad - bc\\).",
   "A is singular if det A = 0 (no inverse); otherwise it is non-singular.",
   "\\(A^{-1} = \\dfrac{1}{ad - bc}\\begin{pmatrix}d & -b\\\\-c & a\\end{pmatrix}\\): swap the leading diagonal, change the signs of the other two, divide by the determinant.",
   "\\(AA^{-1} = A^{-1}A = I\\). \\((AB)^{-1} = B^{-1}A^{-1}\\): reverse the order.",
   "Solving AX = B: \\(X = A^{-1}B\\) (multiply on the left). For XA = B: \\(X = BA^{-1}\\)."
  ],
  "examples": [
   {
    "q": "Find the determinant of \\(\\begin{pmatrix}3 & 1\\\\4 & 2\\end{pmatrix}\\).",
    "steps": [
     "\\(3 \\times 2 - 1 \\times 4 = 2\\)."
    ]
   }
  ],
  "terms": [
   "determinant",
   "singular",
   "non-singular",
   "inverse",
   "identity"
  ],
  "examiner": [
   "determinant shown",
   "correct swaps and signs",
   "multiplication on the correct side",
   "reversal rule"
  ],
  "mistake": "Writing \\((AB)^{-1} = A^{-1}B^{-1}\\), and multiplying on the wrong side when solving matrix equations.",
  "questions": [
   {
    "q": "\\(M = \\begin{pmatrix}k & 3\\\\2 & k - 1\\end{pmatrix}\\). Find the values of k for which M is singular.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(k(k - 1) - 6 = 0\\)",
     "M1: \\(k^2 - k - 6 = 0\\)",
     "A1: k = 3 or k = −2"
    ],
    "ans": "k = 3 or k = −2",
    "check": {
     "v": [
      3,
      -2
     ],
     "hint": "both values of k"
    },
    "worked": [
     "\\(\\det M = k(k - 1) - 6\\).",
     "Singular when \\(k^2 - k - 6 = 0\\), \\((k - 3)(k + 2) = 0\\).",
     "k = 3 or k = −2."
    ]
   },
   {
    "q": "\\(A = \\begin{pmatrix}3 & 2\\\\5 & 4\\end{pmatrix}\\). Find det A and \\(A^{-1}\\), and use it to solve \\(3x + 2y = 8\\), \\(5x + 4y = 14\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: det A = 2",
     "A1: \\(A^{-1} = \\frac{1}{2}\\begin{pmatrix}4 & -2\\\\-5 & 3\\end{pmatrix}\\)",
     "M1: \\(A^{-1}\\begin{pmatrix}8\\\\14\\end{pmatrix}\\)",
     "A1: x = 2, y = 1"
    ],
    "ans": "det A = 2; x = 2, y = 1",
    "check": {
     "v": [
      2,
      2,
      1
     ],
     "hint": "det A, then x and y"
    },
    "worked": [
     "\\(\\det A = 12 - 10 = 2\\).",
     "\\(A^{-1} = \\frac{1}{2}\\begin{pmatrix}4 & -2\\\\-5 & 3\\end{pmatrix} = \\begin{pmatrix}2 & -1\\\\-2.5 & 1.5\\end{pmatrix}\\).",
     "\\(\\begin{pmatrix}x\\\\y\\end{pmatrix} = A^{-1}\\begin{pmatrix}8\\\\14\\end{pmatrix} = \\begin{pmatrix}16 - 14\\\\-20 + 21\\end{pmatrix} = \\begin{pmatrix}2\\\\1\\end{pmatrix}\\)."
    ]
   }
  ]
 },
 "fm-fp1-trf.0": {
  "title": "Transformations and their matrices",
  "notes": [
   "A 2 × 2 matrix maps the point (x, y) to \\(M\\begin{pmatrix}x\\\\y\\end{pmatrix}\\). The columns of M are the images of (1, 0) and (0, 1).",
   "Rotation by θ anticlockwise about O: \\(\\begin{pmatrix}\\cos\\theta & -\\sin\\theta\\\\\\sin\\theta & \\cos\\theta\\end{pmatrix}\\).",
   "Reflections: in the x-axis \\(\\begin{pmatrix}1 & 0\\\\0 & -1\\end{pmatrix}\\); y-axis \\(\\begin{pmatrix}-1 & 0\\\\0 & 1\\end{pmatrix}\\); y = x \\(\\begin{pmatrix}0 & 1\\\\1 & 0\\end{pmatrix}\\); y = −x \\(\\begin{pmatrix}0 & -1\\\\-1 & 0\\end{pmatrix}\\).",
   "Enlargement scale factor k about O: \\(\\begin{pmatrix}k & 0\\\\0 & k\\end{pmatrix}\\). Stretch parallel to the x-axis, factor k: \\(\\begin{pmatrix}k & 0\\\\0 & 1\\end{pmatrix}\\).",
   "To identify a matrix, find the images of (1, 0) and (0, 1) and sketch them."
  ],
  "examples": [
   {
    "q": "Describe the transformation \\(\\begin{pmatrix}0 & -1\\\\1 & 0\\end{pmatrix}\\).",
    "steps": [
     "(1, 0) → (0, 1) and (0, 1) → (−1, 0).",
     "Rotation of 90° anticlockwise about the origin."
    ]
   }
  ],
  "terms": [
   "linear transformation",
   "rotation",
   "reflection",
   "enlargement",
   "stretch",
   "image"
  ],
  "examiner": [
   "full description: type, angle/direction/line, centre",
   "images of unit vectors",
   "exact trigonometric values"
  ],
  "mistake": "Describing a rotation without its centre or direction, and putting the images of the unit vectors in rows instead of columns.",
  "questions": [
   {
    "q": "Write down the matrix for a reflection in the line y = −x, and find the image of the point (2, 5).",
    "marks": 2,
    "kind": "method",
    "ms": [
     "B1: \\(\\begin{pmatrix}0 & -1\\\\-1 & 0\\end{pmatrix}\\)",
     "B1: (−5, −2)"
    ],
    "ans": "\\(\\begin{pmatrix}0 & -1\\\\-1 & 0\\end{pmatrix}\\); (−5, −2)",
    "check": {
     "v": [
      -5,
      -2
     ],
     "hint": "the coordinates of the image"
    },
    "worked": [
     "(1, 0) → (0, −1) and (0, 1) → (−1, 0), so the matrix is \\(\\begin{pmatrix}0 & -1\\\\-1 & 0\\end{pmatrix}\\).",
     "\\(\\begin{pmatrix}0 & -1\\\\-1 & 0\\end{pmatrix}\\begin{pmatrix}2\\\\5\\end{pmatrix} = \\begin{pmatrix}-5\\\\-2\\end{pmatrix}\\)."
    ]
   },
   {
    "q": "Find the matrix for a rotation of 30° anticlockwise about the origin, in exact form, and the image of (4, 0).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\begin{pmatrix}\\cos 30° & -\\sin 30°\\\\\\sin 30° & \\cos 30°\\end{pmatrix}\\)",
     "A1: \\(\\begin{pmatrix}\\frac{\\sqrt{3}}{2} & -\\frac{1}{2}\\\\\\frac{1}{2} & \\frac{\\sqrt{3}}{2}\\end{pmatrix}\\)",
     "A1: \\((2\\sqrt{3}, 2)\\)"
    ],
    "ans": "\\((2\\sqrt{3}, 2)\\)",
    "check": {
     "v": [
      3.4641016151377544,
      2
     ],
     "tol": 0.003,
     "hint": "the coordinates of the image"
    },
    "worked": [
     "\\(\\cos 30° = \\frac{\\sqrt{3}}{2}\\), \\(\\sin 30° = \\frac{1}{2}\\).",
     "Image of (4, 0): the first column times 4: \\((2\\sqrt{3}, 2)\\)."
    ]
   }
  ]
 },
 "fm-fp1-trf.1": {
  "title": "Combined and inverse transformations",
  "notes": [
   "'P followed by Q' has matrix QP: the first transformation goes on the right.",
   "The inverse matrix gives the inverse transformation (undoing it). Use it to find a point from its image.",
   "The determinant is the area scale factor: image area = |det M| × object area. A negative determinant means the orientation is reversed (as in a reflection).",
   "An invariant point satisfies \\(M\\begin{pmatrix}x\\\\y\\end{pmatrix} = \\begin{pmatrix}x\\\\y\\end{pmatrix}\\).",
   "Combinations can be recognised: two reflections in lines through O give a rotation; a rotation by θ twice gives rotation by 2θ."
  ],
  "examples": [
   {
    "q": "A shape of area 3 is transformed by a matrix with determinant −4. Find the image's area.",
    "steps": [
     "Area \\(= |-4| \\times 3 = 12\\)."
    ]
   }
  ],
  "terms": [
   "combined transformation",
   "inverse transformation",
   "area scale factor",
   "invariant point",
   "orientation"
  ],
  "examiner": [
   "order of the product",
   "|det| for area",
   "inverse to find the object",
   "description of the single transformation"
  ],
  "mistake": "Multiplying in the order the transformations are named (PQ instead of QP), and leaving the area negative.",
  "questions": [
   {
    "q": "P is a reflection in the x-axis and Q a rotation of 90° anticlockwise about O. Find the matrix of the transformation P followed by Q, and describe it as a single transformation.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(P = \\begin{pmatrix}1 & 0\\\\0 & -1\\end{pmatrix}\\), \\(Q = \\begin{pmatrix}0 & -1\\\\1 & 0\\end{pmatrix}\\)",
     "M1: QP",
     "A1: \\(\\begin{pmatrix}0 & 1\\\\1 & 0\\end{pmatrix}\\)",
     "A1: reflection in the line y = x"
    ],
    "ans": "\\(\\begin{pmatrix}0 & 1\\\\1 & 0\\end{pmatrix}\\): reflection in y = x",
    "check": {
     "v": [
      0,
      1,
      1,
      0
     ],
     "hint": "the entries, row by row"
    },
    "worked": [
     "P first, then Q: matrix \\(QP\\).",
     "\\(QP = \\begin{pmatrix}0 & -1\\\\1 & 0\\end{pmatrix}\\begin{pmatrix}1 & 0\\\\0 & -1\\end{pmatrix} = \\begin{pmatrix}0 & 1\\\\1 & 0\\end{pmatrix}\\).",
     "This swaps x and y: a reflection in y = x."
    ]
   },
   {
    "q": "A triangle of area 5 is transformed by \\(M = \\begin{pmatrix}3 & 1\\\\-2 & 4\\end{pmatrix}\\). Find det M and the area of the image.",
    "marks": 2,
    "kind": "method",
    "ms": [
     "B1: det M = 12 + 2 = 14",
     "B1: area 70"
    ],
    "ans": "14; 70",
    "check": {
     "v": [
      14,
      70
     ],
     "hint": "det M, then the area"
    },
    "worked": [
     "\\(\\det M = 3 \\times 4 - 1 \\times (-2) = 14\\).",
     "Image area \\(= 14 \\times 5 = 70\\)."
    ]
   }
  ]
 },
 "fm-fp1-ser.0": {
  "title": "Sums of series",
  "notes": [
   "Standard results: \\(\\sum_{r=1}^n 1 = n\\), \\(\\sum_{r=1}^n r = \\frac{1}{2}n(n + 1)\\), \\(\\sum_{r=1}^n r^2 = \\frac{1}{6}n(n + 1)(2n + 1)\\), \\(\\sum_{r=1}^n r^3 = \\frac{1}{4}n^2(n + 1)^2\\).",
   "Split a sum into standard sums: \\(\\sum (ar^2 + br + c) = a\\sum r^2 + b\\sum r + cn\\).",
   "Then factorise fully: take out common factors such as \\(\\frac{1}{6}n(n + 1)\\) first.",
   "Sums that don't start at 1: \\(\\sum_{r=k}^n = \\sum_{r=1}^n - \\sum_{r=1}^{k - 1}\\).",
   "Watch an upper limit like 2n: replace n by 2n in the formula."
  ],
  "examples": [
   {
    "q": "Find \\(\\sum_{r=1}^{10} r^2\\).",
    "steps": [
     "\\(\\frac{1}{6}(10)(11)(21) = 385\\)."
    ]
   }
  ],
  "terms": [
   "sigma notation",
   "standard results",
   "factorise",
   "limits"
  ],
  "examiner": [
   "standard results quoted",
   "fully factorised",
   "lower limit handled by subtraction",
   "n replaced by 2n carefully"
  ],
  "mistake": "Subtracting \\(\\sum_{r=1}^{k}\\) instead of \\(\\sum_{r=1}^{k - 1}\\), and forgetting that \\(\\sum c = cn\\).",
  "questions": [
   {
    "q": "Show that \\(\\sum_{r=1}^n r(r + 2) = \\frac{1}{6}n(n + 1)(2n + 7)\\), and hence find \\(\\sum_{r=1}^{10} r(r + 2)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\sum r^2 + 2\\sum r\\)",
     "M1: \\(\\frac{1}{6}n(n + 1)(2n + 1) + n(n + 1)\\)",
     "A1: \\(\\frac{1}{6}n(n + 1)(2n + 1 + 6)\\)",
     "A1: 495"
    ],
    "ans": "495",
    "check": {
     "v": [
      495
     ],
     "hint": "the sum"
    },
    "worked": [
     "\\(\\sum r(r + 2) = \\sum r^2 + 2\\sum r = \\frac{1}{6}n(n + 1)(2n + 1) + n(n + 1)\\).",
     "\\(= \\frac{1}{6}n(n + 1)[(2n + 1) + 6] = \\frac{1}{6}n(n + 1)(2n + 7)\\).",
     "n = 10: \\(\\frac{1}{6}(10)(11)(27) = 495\\)."
    ]
   },
   {
    "q": "Find \\(\\sum_{r=11}^{30} r^2\\) and \\(\\sum_{r=1}^{20} r^3\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\sum_1^{30} - \\sum_1^{10}\\)",
     "A1: \\(9455 - 385 = 9070\\)",
     "M1: \\(\\frac{1}{4}(20)^2(21)^2\\)",
     "A1: 44100"
    ],
    "ans": "9070; 44100",
    "check": {
     "v": [
      9070,
      44100
     ],
     "hint": "the two sums"
    },
    "worked": [
     "\\(\\sum_{r=1}^{30} r^2 = \\frac{1}{6}(30)(31)(61) = 9455\\); \\(\\sum_{r=1}^{10} r^2 = 385\\).",
     "Difference: 9070.",
     "\\(\\sum_{r=1}^{20} r^3 = \\frac{1}{4}(400)(441) = 44100\\)."
    ]
   }
  ]
 },
 "fm-fp1-prf.0": {
  "title": "Proof by induction: sums of series",
  "notes": [
   "Proof by induction has four parts: basis (show it's true for n = 1), assumption (assume true for n = k), inductive step (show it's then true for n = k + 1), and conclusion.",
   "For a sum: \\(\\sum_{r=1}^{k + 1} = \\sum_{r=1}^{k} + (\\text{the } (k + 1)\\text{th term})\\). Substitute the assumed formula and simplify to the formula with k + 1 in place of n.",
   "Factorise early: take out common factors such as (k + 1) rather than expanding everything.",
   "Write the target form for n = k + 1 before you start the algebra, so you know where you are going.",
   "Standard conclusion: 'If the result is true for n = k, it is true for n = k + 1. It is true for n = 1, so by mathematical induction it is true for all positive integers n.'"
  ],
  "examples": [
   {
    "q": "What is the (k + 1)th term of \\(\\sum r(r + 1)\\)?",
    "steps": [
     "Replace r by k + 1: \\((k + 1)(k + 2)\\)."
    ]
   }
  ],
  "terms": [
   "induction",
   "basis",
   "assumption",
   "inductive step",
   "conclusion"
  ],
  "examiner": [
   "n = 1 checked on both sides",
   "assumption stated",
   "algebra reaching the target form",
   "full conclusion"
  ],
  "mistake": "Writing only 'true for n = k + 1' without the full conclusion sentence, which loses the final mark.",
  "questions": [
   {
    "q": "Prove by induction that \\(\\sum_{r=1}^n r(r + 1) = \\frac{1}{3}n(n + 1)(n + 2)\\) for all positive integers n.",
    "marks": 5,
    "kind": "proof",
    "ms": [
     "B1: n = 1: LHS 2, RHS \\(\\frac{1}{3}(1)(2)(3) = 2\\)",
     "M1: assumes true for n = k and adds \\((k + 1)(k + 2)\\)",
     "M1: takes out \\((k + 1)(k + 2)\\) as a factor",
     "A1: \\(\\frac{1}{3}(k + 1)(k + 2)(k + 3)\\)",
     "A1: complete conclusion"
    ],
    "ans": "Proof by induction",
    "worked": [
     "n = 1: LHS \\(= 1 \\times 2 = 2\\); RHS \\(= \\frac{1}{3}(1)(2)(3) = 2\\). True.",
     "Assume \\(\\sum_{r=1}^k r(r + 1) = \\frac{1}{3}k(k + 1)(k + 2)\\).",
     "Then \\(\\sum_{r=1}^{k + 1} r(r + 1) = \\frac{1}{3}k(k + 1)(k + 2) + (k + 1)(k + 2) = \\frac{1}{3}(k + 1)(k + 2)(k + 3)\\), the formula with n = k + 1.",
     "If true for n = k, it is true for n = k + 1. It is true for n = 1, so by induction it is true for all positive integers n."
    ]
   },
   {
    "q": "Prove by induction that \\(\\sum_{r=1}^n \\frac{1}{r(r + 1)} = \\frac{n}{n + 1}\\) for all positive integers n.",
    "marks": 5,
    "kind": "proof",
    "ms": [
     "B1: n = 1: \\(\\frac{1}{2} = \\frac{1}{2}\\)",
     "M1: \\(\\frac{k}{k + 1} + \\frac{1}{(k + 1)(k + 2)}\\)",
     "M1: common denominator \\((k + 1)(k + 2)\\)",
     "A1: \\(\\frac{(k + 1)^2}{(k + 1)(k + 2)} = \\frac{k + 1}{k + 2}\\)",
     "A1: complete conclusion"
    ],
    "ans": "Proof by induction",
    "worked": [
     "n = 1: LHS \\(= \\frac{1}{2}\\), RHS \\(= \\frac{1}{2}\\).",
     "Assume true for n = k. Then the sum to k + 1 is \\(\\frac{k}{k + 1} + \\frac{1}{(k + 1)(k + 2)} = \\frac{k(k + 2) + 1}{(k + 1)(k + 2)}\\).",
     "\\(k^2 + 2k + 1 = (k + 1)^2\\), so this is \\(\\frac{k + 1}{k + 2}\\): the formula with n = k + 1.",
     "True for n = 1, and true for k + 1 whenever true for k, so true for all positive integers n by induction."
    ]
   }
  ]
 },
 "fm-fp1-prf.1": {
  "title": "Proof by induction: divisibility, sequences and matrices",
  "notes": [
   "Divisibility: let f(n) be the expression. Show f(1) is divisible. Then write f(k + 1) in terms of f(k), for example f(k + 1) − m f(k), and show that what is left is divisible.",
   "Sequences: given a recurrence such as \\(u_{n + 1} = 3u_n + 2\\) and a formula for \\(u_n\\), check the first term, then substitute the assumed formula for \\(u_k\\) into the recurrence.",
   "Matrix powers: \\(M^{k + 1} = M^kM\\) (or \\(MM^k\\)). Multiply the assumed form by M and simplify to the form with k + 1.",
   "Always finish with the full conclusion sentence.",
   "Once proved, the formula can be used: for example to find \\(M^5\\) directly."
  ],
  "examples": [
   {
    "q": "\\(f(n) = 5^n - 1\\). Write f(k + 1) in terms of f(k).",
    "steps": [
     "\\(f(k + 1) = 5 \\times 5^k - 1 = 5(5^k - 1) + 4\\).",
     "\\(= 5f(k) + 4\\)."
    ]
   }
  ],
  "terms": [
   "divisibility",
   "recurrence relation",
   "matrix power",
   "inductive step"
  ],
  "examiner": [
   "f(k + 1) related to f(k)",
   "each part shown divisible",
   "M^(k + 1) = M^k M",
   "complete conclusion"
  ],
  "mistake": "Proving the k + 1 case by checking a few numbers, which isn't a proof.",
  "questions": [
   {
    "q": "Prove by induction that \\(f(n) = 4^n + 6n - 1\\) is divisible by 9 for all positive integers n.",
    "marks": 5,
    "kind": "proof",
    "ms": [
     "B1: f(1) = 9",
     "M1: \\(f(k + 1) - f(k) = 3 \\times 4^k + 6\\)",
     "M1: writes it as \\(3(4^k + 6k - 1) - 18k + 9\\)",
     "A1: \\(f(k + 1) = 4f(k) - 18k + 9\\), divisible by 9",
     "A1: complete conclusion"
    ],
    "ans": "Proof by induction",
    "worked": [
     "f(1) = 4 + 6 − 1 = 9, divisible by 9.",
     "Assume 9 divides f(k). \\(f(k + 1) = 4 \\times 4^k + 6k + 5\\).",
     "\\(f(k + 1) - 4f(k) = 6k + 5 - 24k + 4 = -18k + 9 = 9(1 - 2k)\\).",
     "So \\(f(k + 1) = 4f(k) + 9(1 - 2k)\\), a sum of multiples of 9.",
     "True for n = 1 and for k + 1 whenever for k: by induction, 9 divides f(n) for all positive integers n."
    ]
   },
   {
    "q": "\\(M = \\begin{pmatrix}3 & -4\\\\1 & -1\\end{pmatrix}\\). Prove by induction that \\(M^n = \\begin{pmatrix}1 + 2n & -4n\\\\n & 1 - 2n\\end{pmatrix}\\) for all positive integers n, and hence find \\(M^5\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: n = 1 gives M",
     "M1: \\(M^{k + 1} = M^kM\\)",
     "A1: \\(\\begin{pmatrix}3 + 2k & -4 - 4k\\\\1 + k & -1 - 2k\\end{pmatrix}\\)",
     "A1: equals the form with n = k + 1",
     "B1: conclusion",
     "B1: \\(M^5 = \\begin{pmatrix}11 & -20\\\\5 & -9\\end{pmatrix}\\)"
    ],
    "ans": "\\(M^5 = \\begin{pmatrix}11 & -20\\\\5 & -9\\end{pmatrix}\\)",
    "check": {
     "v": [
      11,
      -20,
      5,
      -9
     ],
     "hint": "the entries of M⁵, row by row"
    },
    "worked": [
     "n = 1: \\(\\begin{pmatrix}3 & -4\\\\1 & -1\\end{pmatrix} = M\\). True.",
     "Assume true for k. \\(M^{k + 1} = \\begin{pmatrix}1 + 2k & -4k\\\\k & 1 - 2k\\end{pmatrix}\\begin{pmatrix}3 & -4\\\\1 & -1\\end{pmatrix}\\).",
     "\\(= \\begin{pmatrix}3 + 6k - 4k & -4 - 8k + 4k\\\\3k + 1 - 2k & -4k - 1 + 2k\\end{pmatrix} = \\begin{pmatrix}1 + 2(k + 1) & -4(k + 1)\\\\k + 1 & 1 - 2(k + 1)\\end{pmatrix}\\).",
     "So true for all positive integers n by induction. With n = 5: \\(\\begin{pmatrix}11 & -20\\\\5 & -9\\end{pmatrix}\\)."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "fm-fp1-cx.0": [
  "What is \\((1 + i)(1 - i)\\)?",
  [
   "2",
   "0",
   "1",
   "2i"
  ],
  0,
  "\\(1 - i\\) is the conjugate of \\(1 + i\\), and \\(zz^* = a^2 + b^2 = 1 + 1 = 2\\). (Or expand: \\(1 - i^2 = 1 + 1\\).)"
 ],
 "fm-fp1-cx.1": [
  "What is the argument of \\(z = -3\\)?",
  [
   "\\(\\pi\\)",
   "0",
   "\\(-\\frac{\\pi}{2}\\)",
   "\\(\\frac{\\pi}{2}\\)"
  ],
  0,
  "−3 lies on the negative real axis, at angle π from the positive real axis."
 ],
 "fm-fp1-cx.2": [
  "A cubic with real coefficients has roots 3 and 1 − 4i. What is the third root?",
  [
   "1 + 4i",
   "−1 + 4i",
   "−3",
   "4i"
  ],
  0,
  "Non-real roots of a real polynomial come in conjugate pairs."
 ],
 "fm-fp1-rts.0": [
  "α and β are the roots of \\(3x^2 + 6x - 2 = 0\\). What is α + β?",
  [
   "−2",
   "2",
   "6",
   "\\(-\\frac{2}{3}\\)"
  ],
  0,
  "\\(\\alpha + \\beta = -\\frac{b}{a} = -\\frac{6}{3} = -2\\)."
 ],
 "fm-fp1-rts.1": [
  "Which equation has roots 2 and −5?",
  [
   "\\(x^2 + 3x - 10 = 0\\)",
   "\\(x^2 - 3x - 10 = 0\\)",
   "\\(x^2 + 3x + 10 = 0\\)",
   "\\(x^2 - 7x + 10 = 0\\)"
  ],
  0,
  "Sum −3, product −10: \\(x^2 - (-3)x + (-10) = x^2 + 3x - 10\\)."
 ],
 "fm-fp1-num.0": [
  "When can the Newton-Raphson process fail?",
  [
   "When \\(f'(x_n)\\) is zero or near zero",
   "When f(x) is a polynomial",
   "When x₀ is positive",
   "When the root is negative"
  ],
  0,
  "Dividing by a tiny \\(f'(x_n)\\) throws the next estimate far away (or is impossible if it is 0)."
 ],
 "fm-fp1-crd.0": [
  "What is the focus of \\(y^2 = 4x\\)?",
  [
   "(1, 0)",
   "(4, 0)",
   "(0, 1)",
   "(−1, 0)"
  ],
  0,
  "\\(4a = 4\\), so a = 1 and the focus is (a, 0) = (1, 0)."
 ],
 "fm-fp1-crd.1": [
  "What is a general point on \\(xy = 49\\)?",
  [
   "\\(\\left(7t, \\frac{7}{t}\\right)\\)",
   "\\(\\left(49t, \\frac{49}{t}\\right)\\)",
   "\\((7t^2, 14t)\\)",
   "\\(\\left(t, \\frac{7}{t}\\right)\\)"
  ],
  0,
  "\\(c^2 = 49\\), so c = 7 and the point is \\(\\left(ct, \\frac{c}{t}\\right)\\)."
 ],
 "fm-fp1-crd.2": [
  "A tangent has gradient \\(\\frac{2}{5}\\). What is the gradient of the normal?",
  [
   "\\(-\\frac{5}{2}\\)",
   "\\(\\frac{5}{2}\\)",
   "\\(-\\frac{2}{5}\\)",
   "\\(\\frac{2}{5}\\)"
  ],
  0,
  "The normal is perpendicular to the tangent, and perpendicular gradients multiply to −1, so the normal's gradient is \\(-\\frac{5}{2}\\)."
 ],
 "fm-fp1-mat.0": [
  "A is 3 × 2 and B is 2 × 4. What is the order of AB?",
  [
   "3 × 4",
   "2 × 2",
   "4 × 3",
   "AB doesn't exist"
  ],
  0,
  "The inner numbers match (2 and 2); the outer ones give the order: 3 × 4."
 ],
 "fm-fp1-mat.1": [
  "What is \\((AB)^{-1}\\)?",
  [
   "\\(B^{-1}A^{-1}\\)",
   "\\(A^{-1}B^{-1}\\)",
   "\\(BA\\)",
   "\\(\\frac{1}{AB}\\)"
  ],
  0,
  "To undo 'B then A' you undo A first, then B: \\((AB)(B^{-1}A^{-1}) = I\\)."
 ],
 "fm-fp1-trf.0": [
  "Which matrix is a reflection in the y-axis?",
  [
   "\\(\\begin{pmatrix}-1 & 0\\\\0 & 1\\end{pmatrix}\\)",
   "\\(\\begin{pmatrix}1 & 0\\\\0 & -1\\end{pmatrix}\\)",
   "\\(\\begin{pmatrix}0 & 1\\\\1 & 0\\end{pmatrix}\\)",
   "\\(\\begin{pmatrix}-1 & 0\\\\0 & -1\\end{pmatrix}\\)"
  ],
  0,
  "Reflecting in the y-axis changes the sign of x only: (x, y) → (−x, y)."
 ],
 "fm-fp1-trf.1": [
  "A is applied first, then B. Which matrix represents this?",
  [
   "BA",
   "AB",
   "\\(A + B\\)",
   "\\(A^{-1}B\\)"
  ],
  0,
  "The point is multiplied by A first (nearest to it), then by B: B(Ax) = (BA)x."
 ],
 "fm-fp1-ser.0": [
  "Which gives \\(\\sum_{r=6}^{20} r\\)?",
  [
   "\\(\\sum_{r=1}^{20} r - \\sum_{r=1}^{5} r\\)",
   "\\(\\sum_{r=1}^{20} r - \\sum_{r=1}^{6} r\\)",
   "\\(\\sum_{r=1}^{14} r\\)",
   "\\(\\sum_{r=1}^{20} r - 6\\)"
  ],
  0,
  "Remove the terms 1 to 5, which aren't in the sum; 6 must stay."
 ],
 "fm-fp1-prf.0": [
  "In an induction proof, what does the basis step show?",
  [
   "The result is true for the first value, n = 1",
   "The result is true for n = k",
   "The result is true for all n",
   "The result is false for n = 0"
  ],
  0,
  "The basis starts the chain; the inductive step then carries it to every later value."
 ],
 "fm-fp1-prf.1": [
  "To prove a formula for \\(M^n\\) by induction, which identity do you use in the inductive step?",
  [
   "\\(M^{k + 1} = M^kM\\)",
   "\\(M^{k + 1} = M^k + M\\)",
   "\\(M^{k + 1} = (k + 1)M\\)",
   "\\(M^{k + 1} = M^{-1}M^k\\)"
  ],
  0,
  "Multiply the assumed \\(M^k\\) by one more M, then simplify."
 ]
});
