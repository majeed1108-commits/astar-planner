/* LESSONS: Mathematics P3. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ma-p3-fun.0": {
  "title": "Rational expressions and algebraic division",
  "notes": [
   "Simplify an algebraic fraction by factorising the numerator and the denominator fully, then cancelling common factors (whole brackets only, never single terms).",
   "To divide by a fraction, multiply by its reciprocal. To add or subtract, use a common denominator (the lowest one, so the algebra stays small).",
   "An improper algebraic fraction (top degree ≥ bottom degree) can be written as a polynomial plus a proper fraction, by algebraic division or by writing \\(f(x) = (x + a)q(x) + r\\) and comparing coefficients.",
   "Example of the form: \\(\\dfrac{3x^2 + 5x - 1}{x + 2} = 3x - 1 + \\dfrac{1}{x + 2}\\), because \\(3x^2 + 5x - 1 = (x + 2)(3x - 1) + 1\\).",
   "Check by recombining, or by substituting a value of x into both forms."
  ],
  "examples": [
   {
    "q": "Simplify \\(\\dfrac{x^2 - 9}{x^2 + x - 6}\\).",
    "steps": [
     "\\(x^2 - 9 = (x - 3)(x + 3)\\) and \\(x^2 + x - 6 = (x + 3)(x - 2)\\).",
     "Cancel \\((x + 3)\\): \\(\\dfrac{x - 3}{x - 2}\\)."
    ]
   }
  ],
  "terms": [
   "algebraic fraction",
   "improper fraction",
   "common denominator",
   "quotient",
   "remainder"
  ],
  "examiner": [
   "factorises fully before cancelling",
   "lowest common denominator",
   "compares coefficients",
   "states A, B and C"
  ],
  "mistake": "Cancelling single terms (\\(\\frac{x^2 + 3}{x}\\) is not \\(x + 3\\)), and losing the factor of 2 when factorising \\(2x^2 - 32 = 2(x - 4)(x + 4)\\).",
  "questions": [
   {
    "q": "Simplify fully \\(\\dfrac{2x^2 - 32}{x^2 + 2x - 8}\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(2(x - 4)(x + 4)\\)",
     "M1: \\((x + 4)(x - 2)\\)",
     "A1: \\(\\dfrac{2(x - 4)}{x - 2}\\)"
    ],
    "ans": "\\(\\dfrac{2(x - 4)}{x - 2}\\)",
    "worked": [
     "Numerator: \\(2(x^2 - 16) = 2(x - 4)(x + 4)\\).",
     "Denominator: \\((x + 4)(x - 2)\\).",
     "Cancel \\((x + 4)\\): \\(\\dfrac{2(x - 4)}{x - 2}\\)."
    ]
   },
   {
    "q": "Write \\(\\dfrac{3x^2 + 5x - 1}{x + 2}\\) in the form \\(Ax + B + \\dfrac{C}{x + 2}\\), where A, B and C are constants.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: divides, or sets \\(3x^2 + 5x - 1 = (Ax + B)(x + 2) + C\\)",
     "A1: \\(A = 3\\)",
     "A1: \\(B = -1\\)",
     "A1: \\(C = 1\\)"
    ],
    "ans": "\\(A = 3\\), \\(B = -1\\), \\(C = 1\\)",
    "check": {
     "v": [
      3,
      -1,
      1
     ],
     "hint": "A, B and C"
    },
    "worked": [
     "\\(3x^2 + 5x - 1 = (Ax + B)(x + 2) + C = Ax^2 + (2A + B)x + 2B + C\\).",
     "\\(x^2\\): \\(A = 3\\). x: \\(2A + B = 5 \\Rightarrow B = -1\\).",
     "Constant: \\(2B + C = -1 \\Rightarrow C = 1\\)."
    ]
   }
  ]
 },
 "ma-p3-fun.1": {
  "title": "Functions: domain, range, composites and inverses",
  "notes": [
   "A function maps each input in its domain to exactly one output. The set of outputs is the range. Write ranges with f: \\(f(x) \\geq -4\\), not x.",
   "\\(fg(x) = f(g(x))\\): apply g first, then f. fg and gf are usually different.",
   "fg is only defined where g's outputs lie in the domain of f. This can rule out solutions.",
   "Only a one-to-one function has an inverse. To find \\(f^{-1}(x)\\): write \\(y = f(x)\\), make x the subject, then swap x and y.",
   "The domain of \\(f^{-1}\\) is the range of f, and the range of \\(f^{-1}\\) is the domain of f. The graph of \\(y = f^{-1}(x)\\) is the reflection of \\(y = f(x)\\) in \\(y = x\\).",
   "\\(ff^{-1}(x) = x\\), which is a quick way to solve \\(f(x) = k\\) or check an inverse."
  ],
  "examples": [
   {
    "q": "\\(f(x) = 2x + 3\\) and \\(g(x) = x^2\\). Find fg(x) and gf(x).",
    "steps": [
     "\\(fg(x) = f(x^2) = 2x^2 + 3\\).",
     "\\(gf(x) = g(2x + 3) = (2x + 3)^2\\)."
    ]
   }
  ],
  "terms": [
   "domain",
   "range",
   "composite function",
   "inverse function",
   "one-to-one",
   "many-to-one"
  ],
  "examiner": [
   "g applied first in fg",
   "inverse written as \\(f^{-1}(x) = \\ldots\\)",
   "domain of the inverse stated",
   "range given in terms of f(x)"
  ],
  "mistake": "Working out gf when the question asks for fg, and leaving out the domain of the inverse (it is the range of f).",
  "questions": [
   {
    "q": "\\(f(x) = \\dfrac{3}{x - 1}\\), \\(x > 1\\). Find \\(f^{-1}(x)\\), state its domain, and find \\(f^{-1}(6)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(y = \\frac{3}{x - 1} \\Rightarrow x - 1 = \\frac{3}{y}\\)",
     "A1: \\(f^{-1}(x) = 1 + \\frac{3}{x}\\)",
     "B1: domain \\(x > 0\\)",
     "A1: \\(f^{-1}(6) = 1.5\\)"
    ],
    "ans": "\\(f^{-1}(x) = 1 + \\frac{3}{x}\\), \\(x > 0\\); \\(f^{-1}(6) = 1.5\\)",
    "check": {
     "v": [
      1.5
     ],
     "hint": "the value of f⁻¹(6)"
    },
    "worked": [
     "\\(y = \\frac{3}{x - 1} \\Rightarrow x - 1 = \\frac{3}{y} \\Rightarrow x = 1 + \\frac{3}{y}\\).",
     "So \\(f^{-1}(x) = 1 + \\frac{3}{x}\\).",
     "For \\(x > 1\\), \\(f(x) > 0\\): the range of f is \\(f(x) > 0\\), so the domain of \\(f^{-1}\\) is \\(x > 0\\).",
     "\\(f^{-1}(6) = 1 + \\frac{1}{2} = 1.5\\)."
    ]
   },
   {
    "q": "\\(f(x) = x^2 - 4x\\), \\(x \\geq 2\\), and \\(g(x) = 2x + 1\\), \\(x \\in \\mathbb{R}\\). Solve \\(fg(x) = 5\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(fg(x) = (2x + 1)^2 - 4(2x + 1)\\)",
     "M1: forms and solves a quadratic, e.g. \\(u^2 - 4u - 5 = 0\\) with \\(u = 2x + 1\\)",
     "A1: \\(2x + 1 = 5\\) or \\(-1\\)",
     "A1: \\(x = 2\\) only, because \\(g(x)\\) must be at least 2"
    ],
    "ans": "\\(x = 2\\)",
    "check": {
     "v": [
      2
     ]
    },
    "worked": [
     "\\(fg(x) = f(2x + 1)\\), which needs \\(2x + 1 \\geq 2\\) (the domain of f).",
     "Let \\(u = 2x + 1\\): \\(u^2 - 4u = 5 \\Rightarrow (u - 5)(u + 1) = 0\\).",
     "\\(u = -1\\) is not in the domain of f, so \\(u = 5\\): \\(2x + 1 = 5 \\Rightarrow x = 2\\)."
    ]
   }
  ]
 },
 "ma-p3-fun.2": {
  "title": "The modulus function",
  "notes": [
   "\\(|x|\\) is the size of x without its sign: \\(|x| = x\\) for \\(x \\geq 0\\) and \\(-x\\) for \\(x < 0\\).",
   "\\(y = |ax + b|\\) is a V shape with its vertex on the x-axis at \\(x = -\\frac{b}{a}\\).",
   "\\(y = |f(x)|\\): reflect the parts of \\(y = f(x)\\) below the x-axis in the x-axis. \\(y = f(|x|)\\): keep the part for \\(x \\geq 0\\) and reflect it in the y-axis.",
   "To solve \\(|ax + b| = cx + d\\), solve \\(ax + b = cx + d\\) and \\(-(ax + b) = cx + d\\), then check each answer in the original (the right side must not be negative). A sketch shows how many solutions to expect.",
   "For inequalities, sketch both graphs, find where they cross, and read off where one is above the other."
  ],
  "examples": [
   {
    "q": "Solve \\(|2x - 3| = x\\).",
    "steps": [
     "\\(2x - 3 = x \\Rightarrow x = 3\\).",
     "\\(-(2x - 3) = x \\Rightarrow 3 = 3x \\Rightarrow x = 1\\).",
     "Both make the right side positive, so \\(x = 1\\) and \\(x = 3\\)."
    ]
   }
  ],
  "terms": [
   "modulus",
   "absolute value",
   "vertex",
   "reflection",
   "critical values"
  ],
  "examiner": [
   "considers both the positive and the negative case",
   "checks and rejects invalid solutions",
   "vertex coordinates given",
   "sketch used to decide the region"
  ],
  "mistake": "Keeping a solution from the 'wrong' branch without checking it, and giving only one coordinate of the vertex.",
  "questions": [
   {
    "q": "Solve \\(|3x - 4| = x + 2\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(3x - 4 = x + 2\\)",
     "A1: \\(x = 3\\)",
     "M1: \\(-(3x - 4) = x + 2\\)",
     "A1: \\(x = \\frac{1}{2}\\)"
    ],
    "ans": "\\(x = 3\\) or \\(x = \\frac{1}{2}\\)",
    "check": {
     "v": [
      3,
      0.5
     ]
    },
    "worked": [
     "Case 1: \\(3x - 4 = x + 2 \\Rightarrow x = 3\\). Check: \\(|5| = 5\\). Valid.",
     "Case 2: \\(-3x + 4 = x + 2 \\Rightarrow x = \\frac{1}{2}\\). Check: \\(|-2.5| = 2.5\\). Valid."
    ]
   },
   {
    "q": "Find the set of values of x for which \\(|x - 3| > 2x\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: considers \\(3 - x = 2x\\) (the branch for \\(x < 3\\))",
     "A1: critical value \\(x = 1\\)",
     "M1: rejects \\(x - 3 = 2x\\), which gives \\(x = -3\\), not on the branch \\(x \\geq 3\\)",
     "A1: \\(x < 1\\)"
    ],
    "ans": "\\(x < 1\\)",
    "check": {
     "v": [
      1
     ],
     "hint": "the critical value"
    },
    "worked": [
     "Sketch \\(y = |x - 3|\\) (V with vertex \\((3, 0)\\)) and \\(y = 2x\\).",
     "For \\(x \\geq 3\\): \\(x - 3 = 2x\\) gives \\(x = -3\\), not in this branch, so no crossing there.",
     "For \\(x < 3\\): \\(3 - x = 2x \\Rightarrow x = 1\\).",
     "The V is above the line to the left of the crossing: \\(x < 1\\)."
    ]
   }
  ]
 },
 "ma-p3-fun.3": {
  "title": "Combining transformations",
  "notes": [
   "Apply transformations to a point one at a time. For \\(y = af(x) + b\\): multiply the y-coordinate by a, then add b.",
   "\\(y = f(x + c) + d\\): subtract c from x, add d to y.",
   "\\(y = -f(x) + k\\): change the sign of y, then add k. \\(y = f(-x)\\) changes the sign of x.",
   "Inside changes (in the brackets with x) affect x-coordinates; outside changes affect y-coordinates. They can be done independently.",
   "Horizontal asymptotes follow the y changes; vertical asymptotes follow the x changes.",
   "The specification excludes \\(y = f(ax + b)\\), but every other combination of the four basic transformations can appear."
  ],
  "examples": [
   {
    "q": "\\(P(3, 4)\\) is on \\(y = f(x)\\). Find its image on \\(y = 2f(x) - 1\\) and on \\(y = f(x + 1) + 2\\).",
    "steps": [
     "\\(2f(x) - 1\\): y becomes \\(2(4) - 1 = 7\\): \\((3, 7)\\).",
     "\\(f(x + 1) + 2\\): x becomes \\(3 - 1 = 2\\), y becomes 6: \\((2, 6)\\)."
    ]
   }
  ],
  "terms": [
   "stretch",
   "translation",
   "reflection",
   "image of a point",
   "asymptote"
  ],
  "examiner": [
   "both coordinates transformed",
   "stretch before translation for af(x) + b",
   "asymptote equations moved",
   "reflection sign correct"
  ],
  "mistake": "Changing the signs of both coordinates for \\(-f(x)\\) (only y changes), and adding before multiplying for \\(af(x) + b\\).",
  "questions": [
   {
    "q": "\\(P(-2, 5)\\) lies on \\(y = f(x)\\). Find the image of P on (a) \\(y = 3f(x) - 4\\), (b) \\(y = -f(x - 1)\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: (a) \\((-2, 11)\\)",
     "B1: (b) x-coordinate \\(-1\\)",
     "B1: (b) y-coordinate \\(-5\\)"
    ],
    "ans": "(a) \\((-2, 11)\\) (b) \\((-1, -5)\\)",
    "check": {
     "v": [
      -2,
      11,
      -1,
      -5
     ],
     "hint": "all four coordinates"
    },
    "worked": [
     "(a) \\(y = 3(5) - 4 = 11\\); x unchanged: \\((-2, 11)\\).",
     "(b) \\(f(x - 1)\\) moves right 1: \\(x = -1\\). The minus sign reflects in the x-axis: \\(y = -5\\)."
    ]
   },
   {
    "q": "The curve \\(y = f(x)\\) has a maximum at \\((2, 6)\\) and the asymptote \\(y = 1\\). For \\(y = \\frac{1}{2}f(x) + 3\\), find the maximum point and the equation of the asymptote.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: maximum x-coordinate 2",
     "B1: maximum y-coordinate \\(\\frac{1}{2}(6) + 3 = 6\\)",
     "B1: asymptote \\(y = 3.5\\)"
    ],
    "ans": "Maximum \\((2, 6)\\); asymptote \\(y = 3.5\\)",
    "check": {
     "v": [
      2,
      6,
      3.5
     ],
     "hint": "x and y of the maximum, then the asymptote's y value"
    },
    "worked": [
     "x is unchanged by outside transformations: \\(x = 2\\).",
     "\\(y = \\frac{1}{2}(6) + 3 = 6\\): maximum \\((2, 6)\\).",
     "Asymptote: \\(\\frac{1}{2}(1) + 3 = 3.5\\), so \\(y = 3.5\\)."
    ]
   }
  ]
 },
 "ma-p3-trig.0": {
  "title": "sec, cosec, cot and the inverse trigonometric functions",
  "notes": [
   "\\(\\sec x = \\dfrac{1}{\\cos x}\\), \\(\\operatorname{cosec} x = \\dfrac{1}{\\sin x}\\), \\(\\cot x = \\dfrac{1}{\\tan x} = \\dfrac{\\cos x}{\\sin x}\\).",
   "\\(y = \\sec x\\) has asymptotes where \\(\\cos x = 0\\) and its values satisfy \\(|y| \\geq 1\\). Likewise cosec, with asymptotes where \\(\\sin x = 0\\).",
   "Solve \\(\\sec x = k\\) by solving \\(\\cos x = \\frac{1}{k}\\); there are no solutions when \\(|k| < 1\\).",
   "\\(\\arcsin x\\): domain \\(-1 \\leq x \\leq 1\\), range \\(-\\frac{\\pi}{2} \\leq y \\leq \\frac{\\pi}{2}\\). \\(\\arccos x\\): domain \\(-1 \\leq x \\leq 1\\), range \\(0 \\leq y \\leq \\pi\\). \\(\\arctan x\\): all x, range \\(-\\frac{\\pi}{2} < y < \\frac{\\pi}{2}\\).",
   "Their graphs are the reflections in \\(y = x\\) of sin, cos and tan restricted to those ranges.",
   "\\(\\arctan x\\) is not \\((\\tan x)^{-1}\\); \\((\\tan x)^{-1} = \\cot x\\)."
  ],
  "examples": [
   {
    "q": "Solve \\(\\operatorname{cosec} x = 2\\) for \\(0 \\leq x < 2\\pi\\).",
    "steps": [
     "\\(\\sin x = \\frac{1}{2}\\).",
     "\\(x = \\frac{\\pi}{6}\\) or \\(\\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}\\)."
    ]
   }
  ],
  "terms": [
   "secant",
   "cosecant",
   "cotangent",
   "arcsin",
   "arccos",
   "arctan",
   "restricted domain"
  ],
  "examiner": [
   "converts to sin, cos or tan",
   "uses the correct principal range",
   "exact values",
   "all solutions in the interval"
  ],
  "mistake": "Using degrees when the question is in radians (or the other way round), and confusing \\(\\arctan x\\) with \\(\\frac{1}{\\tan x}\\).",
  "questions": [
   {
    "q": "Solve \\(\\sec 2\\theta = -2\\) for \\(0 \\leq \\theta < 180°\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\cos 2\\theta = -\\frac{1}{2}\\)",
     "M1: \\(2\\theta = 120°, 240°\\)",
     "A1: \\(\\theta = 60°, 120°\\)"
    ],
    "ans": "\\(\\theta = 60°\\) or \\(120°\\)",
    "check": {
     "v": [
      60,
      120
     ]
    },
    "worked": [
     "\\(\\cos 2\\theta = -\\frac{1}{2}\\), with \\(0 \\leq 2\\theta < 360°\\).",
     "\\(2\\theta = 120°\\) or \\(360° - 120° = 240°\\).",
     "\\(\\theta = 60°\\) or \\(120°\\)."
    ]
   },
   {
    "q": "Find the exact value of \\(\\arcsin\\left(\\frac{\\sqrt{3}}{2}\\right) + \\arccos\\left(-\\frac{1}{2}\\right)\\).",
    "marks": 2,
    "kind": "method",
    "ms": [
     "B1: \\(\\frac{\\pi}{3}\\) and \\(\\frac{2\\pi}{3}\\)",
     "A1: \\(\\pi\\)"
    ],
    "ans": "\\(\\pi\\)",
    "check": {
     "v": [
      3.141592653589793
     ],
     "hint": "an exact value, for example pi"
    },
    "worked": [
     "\\(\\arcsin\\frac{\\sqrt{3}}{2} = \\frac{\\pi}{3}\\) (in \\([-\\frac{\\pi}{2}, \\frac{\\pi}{2}]\\)).",
     "\\(\\arccos\\left(-\\frac{1}{2}\\right) = \\frac{2\\pi}{3}\\) (in \\([0, \\pi]\\)).",
     "Sum \\(= \\pi\\)."
    ]
   }
  ]
 },
 "ma-p3-trig.1": {
  "title": "The identities sec² = 1 + tan² and cosec² = 1 + cot²",
  "notes": [
   "Divide \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) by \\(\\cos^2\\theta\\): \\(\\tan^2\\theta + 1 = \\sec^2\\theta\\).",
   "Divide by \\(\\sin^2\\theta\\): \\(1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta\\).",
   "Use them to turn an equation with two different functions into a quadratic in one, then factorise.",
   "Reject solutions that are impossible: \\(|\\sec\\theta| \\geq 1\\) and \\(|\\operatorname{cosec}\\theta| \\geq 1\\).",
   "In proofs, start from one side, rewrite in sin and cos if stuck, and show each identity you use."
  ],
  "examples": [
   {
    "q": "Solve \\(2\\tan^2 x + \\sec x = 1\\) for \\(0 \\leq x < 360°\\).",
    "steps": [
     "\\(2(\\sec^2 x - 1) + \\sec x - 1 = 0 \\Rightarrow 2\\sec^2 x + \\sec x - 3 = 0\\).",
     "\\((2\\sec x + 3)(\\sec x - 1) = 0\\).",
     "\\(\\sec x = 1\\): \\(\\cos x = 1\\), \\(x = 0°\\). \\(\\sec x = -\\frac{3}{2}\\): \\(\\cos x = -\\frac{2}{3}\\), \\(x = 131.8°, 228.2°\\)."
    ]
   }
  ],
  "terms": [
   "Pythagorean identity",
   "secant",
   "cosecant",
   "quadratic in sec"
  ],
  "examiner": [
   "correct identity with correct sign",
   "three-term quadratic = 0",
   "rejects impossible values",
   "all solutions in range"
  ],
  "mistake": "Sign errors in the identity, such as \\(\\sec^2\\theta = \\tan^2\\theta - 1\\), and keeping \\(\\operatorname{cosec} x = -\\frac{1}{2}\\), which has no solutions.",
  "questions": [
   {
    "q": "Solve \\(2\\cot^2 x - 5\\operatorname{cosec} x - 1 = 0\\) for \\(0 \\leq x < 360°\\), giving answers to 1 decimal place.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\cot^2 x = \\operatorname{cosec}^2 x - 1\\)",
     "A1: \\(2\\operatorname{cosec}^2 x - 5\\operatorname{cosec} x - 3 = 0\\)",
     "M1: \\((2\\operatorname{cosec} x + 1)(\\operatorname{cosec} x - 3) = 0\\)",
     "A1: \\(\\sin x = \\frac{1}{3}\\) (and \\(\\operatorname{cosec} x = -\\frac{1}{2}\\) rejected)",
     "A1: \\(x = 19.5°, 160.5°\\)"
    ],
    "ans": "\\(x = 19.5°, 160.5°\\)",
    "check": {
     "v": [
      19.47,
      160.53
     ],
     "tol": 0.003,
     "hint": "both angles"
    },
    "worked": [
     "\\(2(\\operatorname{cosec}^2 x - 1) - 5\\operatorname{cosec} x - 1 = 0 \\Rightarrow 2\\operatorname{cosec}^2 x - 5\\operatorname{cosec} x - 3 = 0\\).",
     "\\((2\\operatorname{cosec} x + 1)(\\operatorname{cosec} x - 3) = 0\\).",
     "\\(\\operatorname{cosec} x = -\\frac{1}{2}\\) is impossible. \\(\\operatorname{cosec} x = 3 \\Rightarrow \\sin x = \\frac{1}{3}\\).",
     "\\(x = 19.5°\\) or \\(180° - 19.5° = 160.5°\\)."
    ]
   },
   {
    "q": "Prove that \\(\\dfrac{\\sec^2\\theta - 1}{\\sec^2\\theta} \\equiv \\sin^2\\theta\\).",
    "marks": 3,
    "kind": "proof",
    "ms": [
     "M1: \\(\\sec^2\\theta - 1 = \\tan^2\\theta\\)",
     "M1: \\(\\dfrac{\\tan^2\\theta}{\\sec^2\\theta} = \\dfrac{\\sin^2\\theta}{\\cos^2\\theta} \\times \\cos^2\\theta\\)",
     "A1: \\(= \\sin^2\\theta\\), every step shown"
    ],
    "ans": "LHS \\(= \\tan^2\\theta\\cos^2\\theta = \\sin^2\\theta\\)",
    "worked": [
     "LHS \\(= \\dfrac{\\tan^2\\theta}{\\sec^2\\theta}\\).",
     "\\(= \\dfrac{\\sin^2\\theta}{\\cos^2\\theta} \\times \\cos^2\\theta\\).",
     "\\(= \\sin^2\\theta\\) = RHS."
    ]
   }
  ]
 },
 "ma-p3-trig.2": {
  "title": "Compound angle and double angle formulae",
  "notes": [
   "\\(\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B\\) and \\(\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B\\) (note the sign swaps for cos).",
   "\\(\\tan(A \\pm B) = \\dfrac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}\\).",
   "Double angles: \\(\\sin 2A = 2\\sin A\\cos A\\); \\(\\cos 2A = \\cos^2 A - \\sin^2 A = 2\\cos^2 A - 1 = 1 - 2\\sin^2 A\\); \\(\\tan 2A = \\dfrac{2\\tan A}{1 - \\tan^2 A}\\).",
   "Pick the form of cos 2A that leaves one function: with \\(\\sin x\\) elsewhere, use \\(1 - 2\\sin^2 x\\); with \\(\\cos x\\), use \\(2\\cos^2 x - 1\\).",
   "Rearranged: \\(\\cos^2 x = \\frac{1}{2}(1 + \\cos 2x)\\) and \\(\\sin^2 x = \\frac{1}{2}(1 - \\cos 2x)\\), used for integration.",
   "Exact values such as \\(\\sin 75° = \\sin(45° + 30°)\\) come from combining known angles."
  ],
  "examples": [
   {
    "q": "Find the exact value of \\(\\sin 75°\\).",
    "steps": [
     "\\(\\sin(45° + 30°) = \\sin 45°\\cos 30° + \\cos 45°\\sin 30°\\).",
     "\\(= \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2} \\cdot \\frac{1}{2} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}\\)."
    ]
   }
  ],
  "terms": [
   "compound angle",
   "double angle",
   "exact value",
   "identity"
  ],
  "examiner": [
   "correct expansion with correct signs",
   "appropriate cos 2x form chosen",
   "exact values used",
   "brackets kept when substituting"
  ],
  "mistake": "Writing \\(\\cos(A - B) = \\cos A\\cos B - \\sin A\\sin B\\) (the sign should be +), and using the wrong form of cos 2x so two functions remain.",
  "questions": [
   {
    "q": "A and B are acute angles with \\(\\tan A = \\frac{3}{4}\\) and \\(\\cos B = \\frac{5}{13}\\). Find the exact value of \\(\\sin(A + B)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(\\sin A = \\frac{3}{5}\\), \\(\\cos A = \\frac{4}{5}\\)",
     "B1: \\(\\sin B = \\frac{12}{13}\\)",
     "M1: \\(\\sin A\\cos B + \\cos A\\sin B\\)",
     "A1: \\(\\frac{63}{65}\\)"
    ],
    "ans": "\\(\\frac{63}{65}\\)",
    "check": {
     "v": [
      0.9692307692307692
     ]
    },
    "worked": [
     "Right triangles: \\(\\tan A = \\frac{3}{4}\\) gives a 3-4-5 triangle, so \\(\\sin A = \\frac{3}{5}\\), \\(\\cos A = \\frac{4}{5}\\).",
     "\\(\\cos B = \\frac{5}{13}\\) gives a 5-12-13 triangle: \\(\\sin B = \\frac{12}{13}\\).",
     "\\(\\sin(A + B) = \\frac{3}{5} \\cdot \\frac{5}{13} + \\frac{4}{5} \\cdot \\frac{12}{13} = \\frac{15 + 48}{65} = \\frac{63}{65}\\)."
    ]
   },
   {
    "q": "Solve \\(\\cos 2x + 3\\sin x = 2\\) for \\(0 \\leq x < 2\\pi\\), giving exact answers.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\cos 2x = 1 - 2\\sin^2 x\\)",
     "A1: \\(2\\sin^2 x - 3\\sin x + 1 = 0\\)",
     "M1: \\((2\\sin x - 1)(\\sin x - 1) = 0\\)",
     "A1: \\(x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}\\)",
     "A1: \\(x = \\frac{\\pi}{2}\\)"
    ],
    "ans": "\\(x = \\frac{\\pi}{6}, \\frac{\\pi}{2}, \\frac{5\\pi}{6}\\)",
    "check": {
     "v": [
      0.5235987755982988,
      1.5707963267948966,
      2.6179938779914944
     ],
     "hint": "all three values"
    },
    "worked": [
     "\\(1 - 2\\sin^2 x + 3\\sin x = 2 \\Rightarrow 2\\sin^2 x - 3\\sin x + 1 = 0\\).",
     "\\((2\\sin x - 1)(\\sin x - 1) = 0\\).",
     "\\(\\sin x = \\frac{1}{2}\\): \\(x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}\\). \\(\\sin x = 1\\): \\(x = \\frac{\\pi}{2}\\)."
    ]
   }
  ]
 },
 "ma-p3-trig.3": {
  "title": "Writing a cos θ + b sin θ in the form R cos(θ ± α)",
  "notes": [
   "\\(a\\cos\\theta + b\\sin\\theta\\) can be written as a single wave, \\(R\\cos(\\theta - \\alpha)\\) or \\(R\\sin(\\theta + \\alpha)\\), with \\(R > 0\\).",
   "Expand the target form and compare coefficients. For \\(R\\cos(\\theta - \\alpha) = R\\cos\\theta\\cos\\alpha + R\\sin\\theta\\sin\\alpha\\): \\(R\\cos\\alpha = a\\) and \\(R\\sin\\alpha = b\\).",
   "So \\(R = \\sqrt{a^2 + b^2}\\) (give it exactly, as a surd if needed) and \\(\\tan\\alpha = \\frac{b}{a}\\), with α in the range the question gives.",
   "Maximum value R and minimum −R. They occur when the bracket is 0 (or π) for cos, or \\(\\frac{\\pi}{2}\\) (or \\(\\frac{3\\pi}{2}\\)) for sin.",
   "To solve \\(a\\cos\\theta + b\\sin\\theta = c\\): write \\(R\\cos(\\theta - \\alpha) = c\\), solve for the whole bracket in the shifted interval, then undo the shift."
  ],
  "examples": [
   {
    "q": "Write \\(3\\sin x + 4\\cos x\\) in the form \\(R\\sin(x + \\alpha)\\), \\(0 < \\alpha < 90°\\).",
    "steps": [
     "\\(R\\sin x\\cos\\alpha + R\\cos x\\sin\\alpha\\): \\(R\\cos\\alpha = 3\\), \\(R\\sin\\alpha = 4\\).",
     "\\(R = \\sqrt{9 + 16} = 5\\); \\(\\tan\\alpha = \\frac{4}{3}\\), \\(\\alpha = 53.13°\\).",
     "\\(5\\sin(x + 53.13°)\\)."
    ]
   }
  ],
  "terms": [
   "harmonic form",
   "amplitude",
   "phase shift",
   "compare coefficients"
  ],
  "examiner": [
   "\\(R = \\sqrt{a^2 + b^2}\\) exact",
   "\\(\\tan\\alpha = \\frac{b}{a}\\) from the correct pair",
   "solves in the shifted interval",
   "max or min from R"
  ],
  "mistake": "Giving R as a decimal when an exact value is wanted, and finding \\(\\tan\\alpha = \\frac{a}{b}\\) the wrong way up. Students also forget to shift the interval before solving.",
  "questions": [
   {
    "q": "Express \\(2\\cos\\theta - 3\\sin\\theta\\) in the form \\(R\\cos(\\theta + \\alpha)\\), where \\(R > 0\\) and \\(0 < \\alpha < \\frac{\\pi}{2}\\). Give α to 4 decimal places.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: \\(R = \\sqrt{13}\\)",
     "M1: \\(\\tan\\alpha = \\frac{3}{2}\\)",
     "A1: \\(\\alpha = 0.9828\\)"
    ],
    "ans": "\\(\\sqrt{13}\\cos(\\theta + 0.9828)\\)",
    "check": {
     "v": [
      3.605551275463989,
      0.9828
     ],
     "tol": 0.001,
     "hint": "R, then α"
    },
    "worked": [
     "\\(R\\cos(\\theta + \\alpha) = R\\cos\\theta\\cos\\alpha - R\\sin\\theta\\sin\\alpha\\): \\(R\\cos\\alpha = 2\\), \\(R\\sin\\alpha = 3\\).",
     "\\(R = \\sqrt{4 + 9} = \\sqrt{13}\\).",
     "\\(\\tan\\alpha = \\frac{3}{2}\\), so \\(\\alpha = 0.9828\\)."
    ]
   },
   {
    "q": "Hence solve \\(2\\cos\\theta - 3\\sin\\theta = 1\\) for \\(0 \\leq \\theta < 2\\pi\\), giving answers to 3 decimal places.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\cos(\\theta + 0.9828) = \\frac{1}{\\sqrt{13}}\\)",
     "A1: \\(\\theta + 0.9828 = 1.2898\\) or \\(4.9934\\)",
     "M1: subtracts α",
     "A1: \\(\\theta = 0.307, 4.011\\)"
    ],
    "ans": "\\(\\theta = 0.307, 4.011\\)",
    "check": {
     "v": [
      0.30697,
      4.01063
     ],
     "tol": 0.001,
     "hint": "both values"
    },
    "worked": [
     "\\(\\sqrt{13}\\cos(\\theta + \\alpha) = 1 \\Rightarrow \\cos(\\theta + \\alpha) = \\frac{1}{\\sqrt{13}}\\).",
     "\\(\\theta + \\alpha\\) lies in \\([0.9828, 7.2660)\\). \\(\\arccos\\frac{1}{\\sqrt{13}} = 1.2898\\); the other value is \\(2\\pi - 1.2898 = 4.9934\\).",
     "\\(\\theta = 1.2898 - 0.9828 = 0.307\\) and \\(4.9934 - 0.9828 = 4.011\\)."
    ]
   },
   {
    "q": "Find the maximum value of \\(\\dfrac{1}{4 + 2\\cos\\theta - 3\\sin\\theta}\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: the expression is greatest when \\(\\sqrt{13}\\cos(\\theta + \\alpha) = -\\sqrt{13}\\)",
     "M1: \\(\\frac{1}{4 - \\sqrt{13}}\\)",
     "A1: \\(\\frac{4 + \\sqrt{13}}{3}\\), about 2.54"
    ],
    "ans": "\\(\\frac{1}{4 - \\sqrt{13}} = \\frac{4 + \\sqrt{13}}{3} \\approx 2.54\\)",
    "check": {
     "v": [
      2.5351837584879964
     ]
    },
    "worked": [
     "The fraction is largest when the denominator is smallest.",
     "The smallest value of \\(\\sqrt{13}\\cos(\\theta + \\alpha)\\) is \\(-\\sqrt{13}\\), so the smallest denominator is \\(4 - \\sqrt{13} > 0\\).",
     "Maximum \\(= \\frac{1}{4 - \\sqrt{13}} = \\frac{4 + \\sqrt{13}}{16 - 13} = \\frac{4 + \\sqrt{13}}{3}\\)."
    ]
   }
  ]
 },
 "ma-p3-exp.0": {
  "title": "The functions eˣ and ln x",
  "notes": [
   "\\(y = e^x\\) passes through \\((0, 1)\\), is always positive, has the asymptote \\(y = 0\\), and its gradient equals its value.",
   "\\(y = \\ln x\\) is the inverse of \\(e^x\\): it passes through \\((1, 0)\\), has the asymptote \\(x = 0\\), and is only defined for \\(x > 0\\). The two graphs are reflections in \\(y = x\\).",
   "\\(e^{\\ln x} = x\\) and \\(\\ln(e^x) = x\\). The laws of logarithms apply to ln.",
   "Solve \\(e^{ax + b} = p\\) by taking ln: \\(ax + b = \\ln p\\). Solve \\(\\ln(ax + b) = q\\) by exponentiating: \\(ax + b = e^q\\).",
   "\\(y = e^{ax + b} + c\\) has the asymptote \\(y = c\\). An equation in \\(e^{2x}\\) and \\(e^x\\) is a quadratic in \\(e^x\\)."
  ],
  "examples": [
   {
    "q": "Solve \\(e^{2x - 1} = 7\\).",
    "steps": [
     "\\(2x - 1 = \\ln 7\\).",
     "\\(x = \\frac{1 + \\ln 7}{2} = 1.47\\)."
    ]
   }
  ],
  "terms": [
   "exponential function",
   "natural logarithm",
   "inverse",
   "asymptote",
   "exact form"
  ],
  "examiner": [
   "takes ln of both sides (or exponentiates)",
   "exact answers in terms of ln or e",
   "rejects invalid solutions",
   "asymptote stated as an equation"
  ],
  "mistake": "Taking logs before isolating the exponential term, and treating \\(e^0\\) as 0 (it is 1) when finding an initial value or intercept.",
  "questions": [
   {
    "q": "Solve \\(e^{2x} - 5e^x + 6 = 0\\), giving exact answers.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: quadratic in \\(e^x\\): \\((e^x - 2)(e^x - 3) = 0\\)",
     "A1: \\(e^x = 2\\) or \\(3\\)",
     "M1: takes ln",
     "A1: \\(x = \\ln 2\\), \\(x = \\ln 3\\)"
    ],
    "ans": "\\(x = \\ln 2\\) or \\(\\ln 3\\)",
    "check": {
     "v": [
      0.6931471805599453,
      1.0986122886681098
     ],
     "hint": "both values, for example ln2, ln3"
    },
    "worked": [
     "Let \\(u = e^x\\): \\(u^2 - 5u + 6 = 0 \\Rightarrow (u - 2)(u - 3) = 0\\).",
     "\\(e^x = 2 \\Rightarrow x = \\ln 2\\); \\(e^x = 3 \\Rightarrow x = \\ln 3\\)."
    ]
   },
   {
    "q": "Solve \\(\\ln(3x + 2) = 2 + \\ln x\\), giving x in exact form.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\ln\\frac{3x + 2}{x} = 2\\)",
     "M1: \\(3x + 2 = e^2x\\)",
     "A1: \\(x = \\dfrac{2}{e^2 - 3}\\)"
    ],
    "ans": "\\(x = \\dfrac{2}{e^2 - 3}\\)",
    "check": {
     "v": [
      0.4556788418556054
     ]
    },
    "worked": [
     "\\(\\ln(3x + 2) - \\ln x = 2 \\Rightarrow \\ln\\frac{3x + 2}{x} = 2\\).",
     "\\(\\frac{3x + 2}{x} = e^2 \\Rightarrow 3x + 2 = e^2x\\).",
     "\\(x(e^2 - 3) = 2 \\Rightarrow x = \\frac{2}{e^2 - 3}\\), which is positive, so valid."
    ]
   },
   {
    "q": "For the curve \\(y = 3e^{-x} + 2\\), state the equation of the asymptote and the y-intercept.",
    "marks": 2,
    "kind": "sketch",
    "ms": [
     "B1: \\(y = 2\\)",
     "B1: \\((0, 5)\\)"
    ],
    "ans": "Asymptote \\(y = 2\\); y-intercept \\((0, 5)\\)",
    "check": {
     "v": [
      2,
      5
     ],
     "hint": "the asymptote's y value, then the y-intercept"
    },
    "worked": [
     "As \\(x \\to \\infty\\), \\(3e^{-x} \\to 0\\), so \\(y \\to 2\\): asymptote \\(y = 2\\).",
     "At \\(x = 0\\): \\(y = 3(1) + 2 = 5\\)."
    ]
   }
  ]
 },
 "ma-p3-exp.1": {
  "title": "Using logarithmic graphs to find a model",
  "notes": [
   "For \\(y = ax^n\\): \\(\\log y = \\log a + n\\log x\\). Plotting \\(\\log y\\) against \\(\\log x\\) gives a straight line with gradient n and intercept \\(\\log a\\).",
   "For \\(y = kb^x\\): \\(\\log y = \\log k + x\\log b\\). Plotting \\(\\log y\\) against x gives a straight line with gradient \\(\\log b\\) and intercept \\(\\log k\\).",
   "Undo the log at the end: with base 10, \\(a = 10^{\\text{intercept}}\\); with ln, \\(a = e^{\\text{intercept}}\\). Use the same base throughout.",
   "Find the gradient from two points on the line, and the intercept where the horizontal value is 0.",
   "Finish by writing the model with its numbers, for example \\(y = 2.0x^{0.6}\\)."
  ],
  "examples": [
   {
    "q": "A graph of \\(\\log_{10} y\\) against \\(\\log_{10} x\\) is a straight line through \\((0, 0.3)\\) and \\((2, 1.5)\\). Find the model \\(y = ax^n\\).",
    "steps": [
     "Gradient \\(n = \\frac{1.5 - 0.3}{2} = 0.6\\). Intercept \\(\\log_{10} a = 0.3\\).",
     "\\(a = 10^{0.3} = 2.0\\). Model: \\(y = 2.0x^{0.6}\\)."
    ]
   }
  ],
  "terms": [
   "logarithmic graph",
   "linear relationship",
   "gradient",
   "intercept",
   "model"
  ],
  "examiner": [
   "takes logs of the model correctly",
   "gradient and intercept identified",
   "converts the intercept back with the right base",
   "final equation stated"
  ],
  "mistake": "Leaving the answer as the straight-line equation instead of the model, and mixing bases (using \\(e^{c}\\) when the graph used \\(\\log_{10}\\)).",
  "questions": [
   {
    "q": "The population of a colony is modelled by \\(P = kb^t\\). A graph of \\(\\log_{10} P\\) against t is a straight line with intercept 1.2 and gradient 0.05. Find k and b to 3 significant figures.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\log_{10} P = \\log_{10} k + t\\log_{10} b\\)",
     "A1: \\(k = 10^{1.2} = 15.8\\)",
     "M1: \\(\\log_{10} b = 0.05\\)",
     "A1: \\(b = 1.12\\)"
    ],
    "ans": "\\(k = 15.8\\), \\(b = 1.12\\)",
    "check": {
     "v": [
      15.848931924611133,
      1.1220184543019633
     ],
     "tol": 0.004,
     "hint": "k, then b"
    },
    "worked": [
     "\\(\\log_{10} P = \\log_{10} k + t\\log_{10} b\\): a line with intercept \\(\\log_{10} k\\) and gradient \\(\\log_{10} b\\).",
     "\\(k = 10^{1.2} = 15.8\\).",
     "\\(b = 10^{0.05} = 1.12\\)."
    ]
   },
   {
    "q": "A graph of \\(\\ln y\\) against \\(\\ln x\\) is a straight line with gradient −1.5 and intercept 2.4. Find a and n in \\(y = ax^n\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\ln y = \\ln a + n\\ln x\\)",
     "A1: \\(n = -1.5\\)",
     "A1: \\(a = e^{2.4} = 11.0\\)"
    ],
    "ans": "\\(a = e^{2.4} \\approx 11.0\\), \\(n = -1.5\\)",
    "check": {
     "v": [
      11.023176380641601,
      -1.5
     ],
     "tol": 0.004,
     "hint": "a, then n"
    },
    "worked": [
     "\\(\\ln y = \\ln a + n\\ln x\\): the gradient is n and the intercept is \\(\\ln a\\).",
     "\\(n = -1.5\\), and \\(a = e^{2.4} = 11.0\\)."
    ]
   }
  ]
 },
 "ma-p3-calc.0": {
  "title": "Differentiating exponentials, logarithms and trigonometric functions",
  "notes": [
   "\\(\\frac{d}{dx}e^{kx} = ke^{kx}\\) and \\(\\frac{d}{dx}\\ln(kx) = \\frac{1}{x}\\) (the k cancels).",
   "\\(\\frac{d}{dx}\\sin kx = k\\cos kx\\), \\(\\frac{d}{dx}\\cos kx = -k\\sin kx\\) and \\(\\frac{d}{dx}\\tan kx = k\\sec^2 kx\\). These need x in radians.",
   "\\(\\frac{d}{dx}a^x = a^x\\ln a\\), because \\(a^x = e^{x\\ln a}\\).",
   "Differentiate sums term by term, then substitute to find a gradient.",
   "Stationary points of these functions often lead to equations like \\(\\tan x = k\\) or \\(e^{2x} = k\\)."
  ],
  "examples": [
   {
    "q": "Differentiate \\(y = 3e^{2x} - 4\\ln 5x + \\sin 3x\\).",
    "steps": [
     "\\(\\frac{dy}{dx} = 6e^{2x} - \\frac{4}{x} + 3\\cos 3x\\)."
    ]
   }
  ],
  "terms": [
   "exponential",
   "natural logarithm",
   "radians",
   "chain rule"
  ],
  "examiner": [
   "k multiplied in front",
   "minus sign for the derivative of cos",
   "\\(\\frac{1}{x}\\) for ln kx",
   "radians used when substituting"
  ],
  "mistake": "Writing \\(\\frac{d}{dx}\\ln 4x = \\frac{4}{x}\\) (the 4 cancels, giving \\(\\frac{1}{x}\\)), and losing the minus sign when differentiating cos.",
  "questions": [
   {
    "q": "\\(f(x) = 5e^{-2x} + 3\\ln(4x) - 2\\cos 3x\\). Find \\(f'(x)\\) and the value of \\(f'(1)\\) to 3 significant figures.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(-10e^{-2x}\\)",
     "B1: \\(\\frac{3}{x}\\)",
     "B1: \\(+6\\sin 3x\\)",
     "A1: \\(f'(1) = 2.49\\)"
    ],
    "ans": "\\(f'(x) = -10e^{-2x} + \\frac{3}{x} + 6\\sin 3x\\); \\(f'(1) = 2.49\\)",
    "check": {
     "v": [
      2.493367215993076
     ],
     "tol": 0.003,
     "hint": "the value of f′(1)"
    },
    "worked": [
     "\\(f'(x) = -10e^{-2x} + \\frac{3}{x} + 6\\sin 3x\\).",
     "\\(f'(1) = -10e^{-2} + 3 + 6\\sin 3 = -1.353 + 3 + 0.847 = 2.49\\) (radians)."
    ]
   },
   {
    "q": "Find the gradient of \\(y = 2^x\\) at the point where \\(x = 3\\), giving an exact answer and its value to 3 significant figures.",
    "marks": 2,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{dy}{dx} = 2^x\\ln 2\\)",
     "A1: \\(8\\ln 2 = 5.55\\)"
    ],
    "ans": "\\(8\\ln 2 \\approx 5.55\\)",
    "check": {
     "v": [
      5.545177444479562
     ],
     "tol": 0.003
    },
    "worked": [
     "\\(\\frac{d}{dx}a^x = a^x\\ln a\\), so \\(\\frac{dy}{dx} = 2^x\\ln 2\\).",
     "At \\(x = 3\\): \\(8\\ln 2 = 5.55\\)."
    ]
   }
  ]
 },
 "ma-p3-calc.1": {
  "title": "The chain, product and quotient rules",
  "notes": [
   "Chain rule: if \\(y = f(u)\\) and \\(u = g(x)\\), then \\(\\frac{dy}{dx} = \\frac{dy}{du} \\times \\frac{du}{dx}\\). So \\(\\frac{d}{dx}(3x^2 + 1)^5 = 5(3x^2 + 1)^4 \\times 6x\\).",
   "Useful chain results: \\(\\frac{d}{dx}e^{f(x)} = f'(x)e^{f(x)}\\) and \\(\\frac{d}{dx}\\ln f(x) = \\frac{f'(x)}{f(x)}\\).",
   "Product rule: \\(\\frac{d}{dx}(uv) = u\\frac{dv}{dx} + v\\frac{du}{dx}\\).",
   "Quotient rule: \\(\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\dfrac{v\\frac{du}{dx} - u\\frac{dv}{dx}}{v^2}\\). The order of the top matters.",
   "From the formula booklet: \\(\\frac{d}{dx}\\sec x = \\sec x\\tan x\\), \\(\\frac{d}{dx}\\operatorname{cosec} x = -\\operatorname{cosec} x\\cot x\\), \\(\\frac{d}{dx}\\cot x = -\\operatorname{cosec}^2 x\\).",
   "Simplify by taking out common factors, especially before solving \\(\\frac{dy}{dx} = 0\\)."
  ],
  "examples": [
   {
    "q": "Differentiate \\(y = x^2e^{3x}\\).",
    "steps": [
     "\\(u = x^2\\), \\(v = e^{3x}\\): \\(u' = 2x\\), \\(v' = 3e^{3x}\\).",
     "\\(\\frac{dy}{dx} = 2xe^{3x} + 3x^2e^{3x} = xe^{3x}(2 + 3x)\\)."
    ]
   }
  ],
  "terms": [
   "chain rule",
   "product rule",
   "quotient rule",
   "composite function"
  ],
  "examiner": [
   "correct structure of the rule",
   "inner derivative multiplied in",
   "simplified or factorised result",
   "sets the numerator to 0 for stationary points"
  ],
  "mistake": "Forgetting the chain rule on the inside, for example \\(\\frac{d}{dx}\\ln(x^2 + k) = \\frac{1}{x^2 + k}\\) instead of \\(\\frac{2x}{x^2 + k}\\), and reversing the order in the quotient rule.",
  "questions": [
   {
    "q": "Find the x-coordinates of the stationary points of \\(y = \\dfrac{x^2 + 1}{2x - 1}\\), giving exact answers.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: quotient rule structure",
     "A1: \\(\\dfrac{(2x - 1)(2x) - 2(x^2 + 1)}{(2x - 1)^2}\\)",
     "A1: numerator \\(2x^2 - 2x - 2\\)",
     "M1: sets the numerator to 0: \\(x^2 - x - 1 = 0\\)",
     "A1: \\(x = \\dfrac{1 \\pm \\sqrt{5}}{2}\\)"
    ],
    "ans": "\\(x = \\dfrac{1 \\pm \\sqrt{5}}{2}\\)",
    "check": {
     "v": [
      1.618033988749895,
      -0.6180339887498949
     ],
     "hint": "both values"
    },
    "worked": [
     "\\(\\frac{dy}{dx} = \\dfrac{(2x - 1)(2x) - (x^2 + 1)(2)}{(2x - 1)^2} = \\dfrac{2x^2 - 2x - 2}{(2x - 1)^2}\\).",
     "Stationary when \\(2x^2 - 2x - 2 = 0 \\Rightarrow x^2 - x - 1 = 0\\).",
     "\\(x = \\frac{1 \\pm \\sqrt{5}}{2}\\)."
    ]
   },
   {
    "q": "Find the gradient of \\(y = x\\ln(x^2 + 3)\\) at the point where \\(x = 1\\), to 3 significant figures.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: product rule",
     "M1: \\(\\frac{d}{dx}\\ln(x^2 + 3) = \\frac{2x}{x^2 + 3}\\)",
     "A1: \\(\\ln(x^2 + 3) + \\frac{2x^2}{x^2 + 3}\\)",
     "A1: 1.89"
    ],
    "ans": "\\(\\ln 4 + \\frac{1}{2} \\approx 1.89\\)",
    "check": {
     "v": [
      1.8862943611198906
     ],
     "tol": 0.003
    },
    "worked": [
     "\\(\\frac{dy}{dx} = 1 \\times \\ln(x^2 + 3) + x \\times \\frac{2x}{x^2 + 3}\\).",
     "At \\(x = 1\\): \\(\\ln 4 + \\frac{2}{4} = 1.386 + 0.5 = 1.89\\)."
    ]
   }
  ]
 },
 "ma-p3-calc.2": {
  "title": "dy/dx = 1 ÷ dx/dy, and exponential growth and decay",
  "notes": [
   "If x is given in terms of y, differentiate to get \\(\\frac{dx}{dy}\\), then \\(\\frac{dy}{dx} = \\dfrac{1}{dx/dy}\\).",
   "Exponential models: \\(N = Ae^{kt}\\). A is the value when \\(t = 0\\) (because \\(e^0 = 1\\)). \\(k > 0\\) means growth and \\(k < 0\\) decay.",
   "The rate of change is \\(\\frac{dN}{dt} = kAe^{kt} = kN\\): proportional to the amount present.",
   "To find t or k: isolate the exponential first, then take ln of both sides.",
   "Long-term behaviour: for decay \\(e^{-kt} \\to 0\\), so \\(N = Ae^{-kt} + c\\) tends to c.",
   "Questions may ask you to criticise a model, for example that it predicts unlimited growth."
  ],
  "examples": [
   {
    "q": "\\(N = 200e^{0.3t}\\). Find the initial value and when N first doubles.",
    "steps": [
     "\\(t = 0\\): \\(N = 200\\).",
     "\\(200e^{0.3t} = 400 \\Rightarrow e^{0.3t} = 2 \\Rightarrow t = \\frac{\\ln 2}{0.3} = 2.31\\)."
    ]
   }
  ],
  "terms": [
   "exponential growth",
   "exponential decay",
   "rate of change",
   "initial value",
   "long-term value"
  ],
  "examiner": [
   "isolates the exponential before taking ln",
   "differentiates to find the rate",
   "uses the reciprocal for dy/dx",
   "interprets the answer in context with units"
  ],
  "mistake": "Taking ln too early (\\(\\ln(60e^{-0.04t}) \\neq 60(-0.04t)\\)), and giving the value of N when the question asks for its rate of change.",
  "questions": [
   {
    "q": "The mass, m grams, of a substance after t days is \\(m = 60e^{-0.04t}\\). Find when the mass is 15 g, and the rate of change of mass when \\(t = 10\\). Give answers to 3 significant figures.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(e^{-0.04t} = 0.25\\)",
     "M1: \\(-0.04t = \\ln 0.25\\)",
     "A1: \\(t = 34.7\\) days",
     "M1: \\(\\frac{dm}{dt} = -2.4e^{-0.04t}\\)",
     "A1: −1.61 g per day"
    ],
    "ans": "\\(t = 34.7\\) days; \\(\\frac{dm}{dt} = -1.61\\) g/day",
    "check": {
     "v": [
      34.657359027997266,
      -1.6087681104855343
     ],
     "tol": 0.003,
     "hint": "t, then dm/dt"
    },
    "worked": [
     "\\(60e^{-0.04t} = 15 \\Rightarrow e^{-0.04t} = 0.25 \\Rightarrow t = \\frac{\\ln 0.25}{-0.04} = 34.7\\).",
     "\\(\\frac{dm}{dt} = 60 \\times (-0.04)e^{-0.04t} = -2.4e^{-0.04t}\\).",
     "At \\(t = 10\\): \\(-2.4e^{-0.4} = -1.61\\). The mass is falling by about 1.61 g per day."
    ]
   },
   {
    "q": "A curve has equation \\(x = 3\\tan 2y\\). Find the value of \\(\\frac{dy}{dx}\\) at the point where \\(y = \\frac{\\pi}{8}\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{dx}{dy} = 6\\sec^2 2y\\)",
     "M1: \\(\\frac{dy}{dx} = \\frac{1}{6\\sec^2 2y}\\)",
     "A1: \\(\\frac{1}{12}\\)"
    ],
    "ans": "\\(\\frac{1}{12}\\)",
    "check": {
     "v": [
      0.08333333333333333
     ]
    },
    "worked": [
     "\\(\\frac{dx}{dy} = 3 \\times 2\\sec^2 2y = 6\\sec^2 2y\\).",
     "At \\(y = \\frac{\\pi}{8}\\): \\(\\sec^2\\frac{\\pi}{4} = 2\\), so \\(\\frac{dx}{dy} = 12\\).",
     "\\(\\frac{dy}{dx} = \\frac{1}{12}\\)."
    ]
   }
  ]
 },
 "ma-p3-calc.3": {
  "title": "Integrating exponentials, 1/x and trigonometric functions",
  "notes": [
   "\\(\\int e^{kx}\\,dx = \\frac{1}{k}e^{kx} + c\\).",
   "\\(\\int \\frac{1}{x}\\,dx = \\ln|x| + c\\), and \\(\\int \\frac{1}{ax + b}\\,dx = \\frac{1}{a}\\ln|ax + b| + c\\).",
   "\\(\\int \\sin kx\\,dx = -\\frac{1}{k}\\cos kx + c\\), \\(\\int \\cos kx\\,dx = \\frac{1}{k}\\sin kx + c\\), \\(\\int \\sec^2 kx\\,dx = \\frac{1}{k}\\tan kx + c\\).",
   "Integrating divides by k, differentiating multiplies by k. Check your answer by differentiating it.",
   "Definite integrals with ln give exact answers such as \\(\\frac{3}{2}\\ln 3\\). Use the log laws to tidy them."
  ],
  "examples": [
   {
    "q": "Find \\(\\int\\left(e^{2x} + \\frac{3}{x}\\right)dx\\).",
    "steps": [
     "\\(\\frac{1}{2}e^{2x} + 3\\ln|x| + c\\)."
    ]
   }
  ],
  "terms": [
   "natural logarithm",
   "modulus",
   "exact value",
   "reverse chain rule"
  ],
  "examiner": [
   "divides by k",
   "\\(\\frac{1}{a}\\ln|ax + b|\\)",
   "correct signs for sin and cos",
   "exact final answer using log laws"
  ],
  "mistake": "Multiplying by k instead of dividing, and getting the sign wrong: \\(\\int\\sin x\\,dx = -\\cos x\\).",
  "questions": [
   {
    "q": "Find the exact value of \\(\\displaystyle\\int_0^{\\pi/4}(\\sin 2x + \\cos x)\\,dx\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(-\\frac{1}{2}\\cos 2x\\)",
     "A1: \\(-\\frac{1}{2}\\cos 2x + \\sin x\\)",
     "M1: substitutes the limits",
     "A1: \\(\\frac{1}{2} + \\frac{\\sqrt{2}}{2}\\)"
    ],
    "ans": "\\(\\frac{1 + \\sqrt{2}}{2}\\)",
    "check": {
     "v": [
      1.2071067811865475
     ]
    },
    "worked": [
     "\\(\\int(\\sin 2x + \\cos x)\\,dx = -\\frac{1}{2}\\cos 2x + \\sin x\\).",
     "At \\(\\frac{\\pi}{4}\\): \\(-\\frac{1}{2}\\cos\\frac{\\pi}{2} + \\sin\\frac{\\pi}{4} = \\frac{\\sqrt{2}}{2}\\). At 0: \\(-\\frac{1}{2}\\).",
     "\\(\\frac{\\sqrt{2}}{2} + \\frac{1}{2} = \\frac{1 + \\sqrt{2}}{2}\\)."
    ]
   },
   {
    "q": "Find the exact value of \\(\\displaystyle\\int_1^4 \\frac{3}{2x + 1}\\,dx\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(k\\ln(2x + 1)\\)",
     "A1: \\(\\frac{3}{2}\\ln(2x + 1)\\)",
     "A1: \\(\\frac{3}{2}\\ln 3\\)"
    ],
    "ans": "\\(\\frac{3}{2}\\ln 3\\)",
    "check": {
     "v": [
      1.6479184330021646
     ]
    },
    "worked": [
     "\\(\\int\\frac{3}{2x + 1}\\,dx = \\frac{3}{2}\\ln|2x + 1|\\).",
     "\\(\\frac{3}{2}(\\ln 9 - \\ln 3) = \\frac{3}{2}\\ln 3\\)."
    ]
   }
  ]
 },
 "ma-p3-calc.4": {
  "title": "Integration by recognition and with trigonometric identities",
  "notes": [
   "If the top is (a multiple of) the derivative of the bottom: \\(\\int\\frac{f'(x)}{f(x)}\\,dx = \\ln|f(x)| + c\\). So \\(\\int\\frac{6x}{x^2 + 4}\\,dx = 3\\ln(x^2 + 4) + c\\).",
   "Reverse chain rule: \\(\\int f'(x)[f(x)]^n\\,dx = \\frac{[f(x)]^{n+1}}{n + 1} + c\\). Adjust the constant: \\(\\int x(x^2 + 1)^4\\,dx = \\frac{1}{10}(x^2 + 1)^5 + c\\).",
   "\\(\\int\\tan x\\,dx = \\ln|\\sec x| + c\\) and \\(\\int\\sec x\\tan x\\,dx = \\sec x + c\\).",
   "\\(\\sin^2 x\\) and \\(\\cos^2 x\\) can't be integrated directly. Use \\(\\sin^2 x = \\frac{1}{2}(1 - \\cos 2x)\\) and \\(\\cos^2 x = \\frac{1}{2}(1 + \\cos 2x)\\).",
   "\\(\\tan^2 x = \\sec^2 x - 1\\), so \\(\\int\\tan^2 x\\,dx = \\tan x - x + c\\).",
   "Always check by differentiating your answer."
  ],
  "examples": [
   {
    "q": "Find \\(\\int\\cos^2 3x\\,dx\\).",
    "steps": [
     "\\(\\cos^2 3x = \\frac{1}{2}(1 + \\cos 6x)\\).",
     "\\(\\int = \\frac{1}{2}x + \\frac{1}{12}\\sin 6x + c\\)."
    ]
   }
  ],
  "terms": [
   "integration by recognition",
   "reverse chain rule",
   "double angle identity"
  ],
  "examiner": [
   "recognises f′/f",
   "adjusts the constant correctly",
   "uses the correct double angle form",
   "+ c, or limits substituted"
  ],
  "mistake": "Integrating \\(\\sin^2 x\\) as \\(\\frac{\\sin^3 x}{3}\\), and using \\(\\sin^2 x = \\frac{1}{2}(1 + \\cos 2x)\\) with the wrong sign.",
  "questions": [
   {
    "q": "Find the exact value of \\(\\displaystyle\\int_0^{\\pi/4}\\tan^2 x\\,dx\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\tan^2 x = \\sec^2 x - 1\\)",
     "A1: \\(\\tan x - x\\)",
     "M1: substitutes the limits",
     "A1: \\(1 - \\frac{\\pi}{4}\\)"
    ],
    "ans": "\\(1 - \\frac{\\pi}{4}\\)",
    "check": {
     "v": [
      0.21460183660255172
     ]
    },
    "worked": [
     "\\(\\int\\tan^2 x\\,dx = \\int(\\sec^2 x - 1)\\,dx = \\tan x - x\\).",
     "\\(\\left(1 - \\frac{\\pi}{4}\\right) - (0 - 0) = 1 - \\frac{\\pi}{4}\\)."
    ]
   },
   {
    "q": "Evaluate \\(\\displaystyle\\int_0^1 x(x^2 + 1)^4\\,dx\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(k(x^2 + 1)^5\\)",
     "A1: \\(\\frac{1}{10}(x^2 + 1)^5\\)",
     "A1: 3.1"
    ],
    "ans": "3.1",
    "check": {
     "v": [
      3.1
     ]
    },
    "worked": [
     "\\(\\frac{d}{dx}(x^2 + 1)^5 = 10x(x^2 + 1)^4\\), so \\(\\int x(x^2 + 1)^4\\,dx = \\frac{1}{10}(x^2 + 1)^5\\).",
     "\\(\\frac{1}{10}(32 - 1) = 3.1\\)."
    ]
   }
  ]
 },
 "ma-p3-calc.5": {
  "title": "Numerical methods: change of sign and iteration",
  "notes": [
   "If \\(f(x)\\) is continuous on \\([a, b]\\) and \\(f(a)\\) and \\(f(b)\\) have opposite signs, there is a root between a and b. Your answer must mention the sign change, continuity and a conclusion.",
   "Change of sign can fail: an asymptote gives a sign change with no root, and a repeated root (the curve touches the axis) gives no sign change.",
   "Iteration: rearrange \\(f(x) = 0\\) as \\(x = g(x)\\), then use \\(x_{n+1} = g(x_n)\\) from a starting value. Questions give the rearrangement.",
   "Store values in your calculator and don't round between iterations. Give each iterate to the accuracy asked.",
   "To show a root is \\(\\alpha\\) to a given accuracy, test the bounds of the rounding interval, for example \\(f(1.5685)\\) and \\(f(1.5695)\\) for 1.569, and show a sign change.",
   "Use radians for trigonometric functions."
  ],
  "examples": [
   {
    "q": "Show that \\(f(x) = x^3 - 2x - 5\\) has a root between 2 and 2.1.",
    "steps": [
     "\\(f(2) = -1 < 0\\) and \\(f(2.1) = 0.061 > 0\\).",
     "There is a sign change and f is continuous, so there is a root between 2 and 2.1."
    ]
   }
  ],
  "terms": [
   "change of sign",
   "continuous",
   "iteration",
   "convergence",
   "root"
  ],
  "examiner": [
   "both values calculated",
   "states continuity and the sign change",
   "conclusion written",
   "iterates to the stated accuracy"
  ],
  "mistake": "Leaving out the continuity statement or the conclusion, and rounding each iterate before using it, which changes the later values.",
  "questions": [
   {
    "q": "\\(f(x) = x^3 + 2x - 7\\). Using \\(x_{n+1} = (7 - 2x_n)^{\\frac{1}{3}}\\) with \\(x_0 = 1.5\\), find \\(x_1\\), \\(x_2\\) and \\(x_3\\) to 4 decimal places.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(x_1 = 4^{\\frac{1}{3}}\\)",
     "A1: \\(x_1 = 1.5874\\)",
     "A1: \\(x_2 = 1.5639\\), \\(x_3 = 1.5703\\)"
    ],
    "ans": "\\(x_1 = 1.5874\\), \\(x_2 = 1.5639\\), \\(x_3 = 1.5703\\)",
    "check": {
     "v": [
      1.5874,
      1.5639,
      1.5703
     ],
     "tol": 0.0001,
     "hint": "x₁, x₂ and x₃"
    },
    "worked": [
     "\\(x_1 = (7 - 3)^{\\frac{1}{3}} = 1.5874\\).",
     "\\(x_2 = (7 - 2 \\times 1.58740)^{\\frac{1}{3}} = 1.5639\\).",
     "\\(x_3 = (7 - 2 \\times 1.56393)^{\\frac{1}{3}} = 1.5703\\)."
    ]
   },
   {
    "q": "Show that the root of \\(x^3 + 2x - 7 = 0\\) is 1.569 to 3 decimal places.",
    "marks": 2,
    "kind": "proof",
    "ms": [
     "M1: evaluates \\(f(1.5685)\\) and \\(f(1.5695)\\)",
     "A1: \\(f(1.5685) = -0.0042 < 0\\), \\(f(1.5695) = 0.0052 > 0\\); sign change, f continuous, so the root is 1.569 to 3 d.p."
    ],
    "ans": "The root is 1.569 to 3 d.p. (sign change between 1.5685 and 1.5695)",
    "check": {
     "v": [
      1.569
     ],
     "tol": 0.0003,
     "hint": "the root to 3 d.p."
    },
    "worked": [
     "\\(f(1.5685) = -0.0042\\) and \\(f(1.5695) = 0.0052\\).",
     "There is a sign change and f is continuous, so a root lies in \\([1.5685, 1.5695]\\). Every number there rounds to 1.569."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "ma-p3-fun.0": [
  "Which is \\(\\dfrac{x^2 - 4}{x^2 + 2x}\\) simplified fully?",
  [
   "\\(\\dfrac{x - 2}{x}\\)",
   "\\(\\dfrac{-4}{2x}\\)",
   "\\(\\dfrac{x - 2}{x + 2}\\)",
   "\\(\\dfrac{x + 2}{x}\\)"
  ],
  0,
  "\\(\\frac{(x - 2)(x + 2)}{x(x + 2)} = \\frac{x - 2}{x}\\). Option B cancels terms instead of factors."
 ],
 "ma-p3-fun.1": [
  "\\(f(x) = x + 3\\) and \\(g(x) = x^2\\). What is fg(x)?",
  [
   "\\(x^2 + 3\\)",
   "\\((x + 3)^2\\)",
   "\\(x^2 + 3x\\)",
   "\\(x^3 + 3x^2\\)"
  ],
  0,
  "fg means g first: \\(g(x) = x^2\\), then add 3. \\((x + 3)^2\\) is gf(x)."
 ],
 "ma-p3-fun.2": [
  "What is the vertex of \\(y = |2x + 6| - 1\\)?",
  [
   "\\((-3, -1)\\)",
   "\\((3, -1)\\)",
   "\\((-6, -1)\\)",
   "\\((-3, 1)\\)"
  ],
  0,
  "\\(|2x + 6| = 0\\) when \\(x = -3\\). The −1 moves the whole graph down 1, so the vertex is \\((-3, -1)\\)."
 ],
 "ma-p3-fun.3": [
  "\\((1, 3)\\) is on \\(y = f(x)\\). Where is its image on \\(y = -f(x) + 2\\)?",
  [
   "\\((1, -1)\\)",
   "\\((1, -5)\\)",
   "\\((-1, -1)\\)",
   "\\((1, 5)\\)"
  ],
  0,
  "Reflect: \\(y = -3\\). Then add 2: \\(y = -1\\). x is unchanged."
 ],
 "ma-p3-trig.0": [
  "What is the range of \\(y = \\arccos x\\)?",
  [
   "\\(0 \\leq y \\leq \\pi\\)",
   "\\(-\\frac{\\pi}{2} \\leq y \\leq \\frac{\\pi}{2}\\)",
   "\\(-1 \\leq y \\leq 1\\)",
   "\\(-\\pi \\leq y \\leq \\pi\\)"
  ],
  0,
  "arccos is the inverse of cos restricted to \\([0, \\pi]\\). \\([-\\frac{\\pi}{2}, \\frac{\\pi}{2}]\\) is the range of arcsin, and \\([-1, 1]\\) is the domain."
 ],
 "ma-p3-trig.1": [
  "Which identity is correct?",
  [
   "\\(1 + \\cot^2\\theta \\equiv \\operatorname{cosec}^2\\theta\\)",
   "\\(1 + \\tan^2\\theta \\equiv \\operatorname{cosec}^2\\theta\\)",
   "\\(1 - \\tan^2\\theta \\equiv \\sec^2\\theta\\)",
   "\\(\\cot^2\\theta - 1 \\equiv \\operatorname{cosec}^2\\theta\\)"
  ],
  0,
  "Dividing \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) by \\(\\sin^2\\theta\\) gives \\(1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta\\). The tan version pairs with sec, not cosec."
 ],
 "ma-p3-trig.2": [
  "Which is \\(\\cos 2x\\) written in terms of \\(\\sin x\\) only?",
  [
   "\\(1 - 2\\sin^2 x\\)",
   "\\(2\\sin^2 x - 1\\)",
   "\\(1 - \\sin^2 x\\)",
   "\\(2\\sin x\\cos x\\)"
  ],
  0,
  "\\(\\cos 2x = \\cos^2 x - \\sin^2 x = (1 - \\sin^2 x) - \\sin^2 x = 1 - 2\\sin^2 x\\). \\(2\\sin x\\cos x\\) is \\(\\sin 2x\\)."
 ],
 "ma-p3-trig.3": [
  "What is the maximum value of \\(5\\sin(x + 0.6) - 2\\)?",
  [
   "3",
   "5",
   "7",
   "−2"
  ],
  0,
  "The sine part is at most 5, so the maximum is \\(5 - 2 = 3\\)."
 ],
 "ma-p3-exp.0": [
  "What is \\(\\ln(e^{3x})\\)?",
  [
   "\\(3x\\)",
   "\\(e^{3x}\\)",
   "\\(3\\ln x\\)",
   "\\(x^3\\)"
  ],
  0,
  "ln and \\(e^x\\) are inverses, so \\(\\ln(e^{3x}) = 3x\\)."
 ],
 "ma-p3-exp.1": [
  "To test whether data fit \\(y = ax^n\\), which graph should give a straight line?",
  [
   "\\(\\log y\\) against \\(\\log x\\)",
   "\\(\\log y\\) against x",
   "y against \\(\\log x\\)",
   "y against \\(x^n\\)"
  ],
  0,
  "Taking logs: \\(\\log y = \\log a + n\\log x\\), which is linear in \\(\\log x\\). \\(\\log y\\) against x is the test for \\(y = kb^x\\)."
 ],
 "ma-p3-calc.0": [
  "What is \\(\\frac{d}{dx}\\cos 4x\\)?",
  [
   "\\(-4\\sin 4x\\)",
   "\\(4\\sin 4x\\)",
   "\\(-\\sin 4x\\)",
   "\\(-\\frac{1}{4}\\sin 4x\\)"
  ],
  0,
  "The derivative of cos is −sin, and the chain rule multiplies by 4. \\(-\\frac{1}{4}\\sin 4x\\) would come from integrating, not differentiating."
 ],
 "ma-p3-calc.1": [
  "What is \\(\\frac{d}{dx}\\ln(x^2 + 5)\\)?",
  [
   "\\(\\frac{2x}{x^2 + 5}\\)",
   "\\(\\frac{1}{x^2 + 5}\\)",
   "\\(\\frac{2x}{\\ln(x^2 + 5)}\\)",
   "\\(\\frac{1}{2x}\\)"
  ],
  0,
  "\\(\\frac{d}{dx}\\ln f(x) = \\frac{f'(x)}{f(x)}\\), and \\(f'(x) = 2x\\). Option B forgets the chain rule."
 ],
 "ma-p3-calc.2": [
  "\\(\\frac{dx}{dy} = 4\\) at a point. What is \\(\\frac{dy}{dx}\\) there?",
  [
   "\\(\\frac{1}{4}\\)",
   "4",
   "−4",
   "\\(-\\frac{1}{4}\\)"
  ],
  0,
  "\\(\\frac{dy}{dx} = \\frac{1}{dx/dy} = \\frac{1}{4}\\). The negative reciprocal is the normal gradient, which is a different idea."
 ],
 "ma-p3-calc.3": [
  "What is \\(\\int\\frac{1}{3x + 2}\\,dx\\)?",
  [
   "\\(\\frac{1}{3}\\ln|3x + 2| + c\\)",
   "\\(3\\ln|3x + 2| + c\\)",
   "\\(\\ln|3x + 2| + c\\)",
   "\\(\\frac{-3}{(3x + 2)^2} + c\\)"
  ],
  0,
  "Divide by the coefficient of x: \\(\\frac{1}{3}\\ln|3x + 2| + c\\). Differentiate it to check: \\(\\frac{1}{3} \\times \\frac{3}{3x + 2}\\)."
 ],
 "ma-p3-calc.4": [
  "What is \\(\\int\\frac{\\cos x}{\\sin x}\\,dx\\)?",
  [
   "\\(\\ln|\\sin x| + c\\)",
   "\\(\\ln|\\cos x| + c\\)",
   "\\(-\\ln|\\sin x| + c\\)",
   "\\(\\frac{\\sin^2 x}{2} + c\\)"
  ],
  0,
  "The top is the derivative of the bottom, so it is \\(\\ln|\\sin x| + c\\)."
 ],
 "ma-p3-calc.5": [
  "\\(f(x) = \\frac{1}{x - 2}\\) changes sign between \\(x = 1\\) and \\(x = 3\\). Why is there no root there?",
  [
   "f has an asymptote at x = 2, so it isn't continuous on the interval",
   "The interval is too wide",
   "f has a repeated root",
   "f is decreasing"
  ],
  0,
  "The change of sign test needs f to be continuous. \\(\\frac{1}{x - 2}\\) jumps from \\(-\\infty\\) to \\(+\\infty\\) at the asymptote \\(x = 2\\), and never equals 0."
 ]
});
