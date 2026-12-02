/* LESSONS: Mathematics FP3. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "fm-fp3-hyp.0": {
  "title": "Hyperbolic functions: definitions, identities and equations",
  "notes": [
   "\\(\\sinh x = \\dfrac{e^x - e^{-x}}{2}\\), \\(\\cosh x = \\dfrac{e^x + e^{-x}}{2}\\), \\(\\tanh x = \\dfrac{\\sinh x}{\\cosh x} = \\dfrac{e^{2x} - 1}{e^{2x} + 1}\\). Also \\(\\text{sech}\\,x = \\dfrac{1}{\\cosh x}\\), \\(\\text{cosech}\\,x = \\dfrac{1}{\\sinh x}\\), \\(\\coth x = \\dfrac{1}{\\tanh x}\\).",
   "Graphs: sinh is odd and passes through O; cosh is even with minimum (0, 1), so \\(\\cosh x \\geq 1\\); tanh is odd with asymptotes y = ±1.",
   "Identities: \\(\\cosh^2 x - \\sinh^2 x \\equiv 1\\), \\(\\sinh 2x \\equiv 2\\sinh x\\cosh x\\), \\(\\cosh 2x \\equiv \\cosh^2 x + \\sinh^2 x \\equiv 1 + 2\\sinh^2 x\\). Prove them from the exponential definitions.",
   "Osborn's rule turns a trig identity into the hyperbolic one: change sin to sinh and cos to cosh, and change the sign of any product of two sines. So \\(\\cos^2 + \\sin^2 = 1\\) becomes \\(\\cosh^2 - \\sinh^2 = 1\\).",
   "To solve \\(a\\cosh x + b\\sinh x = c\\), write everything with \\(e^x\\), multiply by \\(e^x\\) and solve the quadratic in \\(e^x\\). For equations with \\(\\cosh^2\\) or \\(\\sinh^2\\), use an identity to get a quadratic in one function."
  ],
  "examples": [
   {
    "q": "Find the exact value of \\(\\cosh(\\ln 3)\\).",
    "steps": [
     "\\(\\cosh(\\ln 3) = \\dfrac{3 + \\frac{1}{3}}{2} = \\dfrac{5}{3}\\)."
    ]
   }
  ],
  "terms": [
   "sinh",
   "cosh",
   "tanh",
   "Osborn's rule",
   "exponential form"
  ],
  "examiner": [
   "exponential definitions used correctly",
   "quadratic in eˣ formed",
   "eˣ > 0 used to reject a root",
   "exact logarithmic answers"
  ],
  "mistake": "Keeping a negative value of \\(e^x\\), or of cosh x, which can't happen.",
  "questions": [
   {
    "q": "Solve \\(5\\cosh x - 3\\sinh x = 5\\), giving your answers as exact logarithms where appropriate.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{5}{2}(e^x + e^{-x}) - \\dfrac{3}{2}(e^x - e^{-x}) = 5\\)",
     "A1: \\(e^x + 4e^{-x} = 5\\)",
     "M1: \\(e^{2x} - 5e^x + 4 = 0\\)",
     "A1: \\(e^x = 1\\) or \\(e^x = 4\\)",
     "A1: x = 0 or x = ln 4"
    ],
    "ans": "x = 0 or x = ln 4",
    "check": {
     "v": [
      0,
      1.3862943611198906
     ],
     "tol": 0.003,
     "hint": "both values of x"
    },
    "worked": [
     "\\(\\dfrac{5}{2}e^x + \\dfrac{5}{2}e^{-x} - \\dfrac{3}{2}e^x + \\dfrac{3}{2}e^{-x} = 5\\), so \\(e^x + 4e^{-x} = 5\\).",
     "Multiply by \\(e^x\\): \\(e^{2x} - 5e^x + 4 = 0\\), \\((e^x - 1)(e^x - 4) = 0\\).",
     "\\(e^x = 1\\) gives x = 0; \\(e^x = 4\\) gives x = ln 4."
    ]
   },
   {
    "q": "Solve \\(2\\cosh^2 x - 5\\sinh x = 5\\), giving your answers as exact logarithms.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\cosh^2 x = 1 + \\sinh^2 x\\)",
     "A1: \\(2\\sinh^2 x - 5\\sinh x - 3 = 0\\)",
     "A1: \\(\\sinh x = 3\\) or \\(-\\frac{1}{2}\\)",
     "M1: \\(x = \\ln\\left(s + \\sqrt{s^2 + 1}\\right)\\)",
     "A1: \\(\\ln(3 + \\sqrt{10})\\) and \\(\\ln\\left(\\frac{\\sqrt{5} - 1}{2}\\right)\\)"
    ],
    "ans": "\\(x = \\ln(3 + \\sqrt{10})\\) or \\(x = \\ln\\left(\\dfrac{\\sqrt{5} - 1}{2}\\right)\\)",
    "check": {
     "v": [
      1.8184464592320668,
      -0.48121182505960336
     ],
     "tol": 0.003,
     "hint": "both values of x"
    },
    "worked": [
     "\\(2(1 + \\sinh^2 x) - 5\\sinh x = 5\\), so \\(2\\sinh^2 x - 5\\sinh x - 3 = 0\\).",
     "\\((2\\sinh x + 1)(\\sinh x - 3) = 0\\): \\(\\sinh x = 3\\) or \\(\\sinh x = -\\frac{1}{2}\\).",
     "\\(\\text{arsinh}\\,s = \\ln\\left(s + \\sqrt{s^2 + 1}\\right)\\): \\(x = \\ln(3 + \\sqrt{10})\\) or \\(x = \\ln\\left(-\\frac{1}{2} + \\frac{\\sqrt{5}}{2}\\right)\\)."
    ]
   }
  ]
 },
 "fm-fp3-hyp.1": {
  "title": "Inverse hyperbolic functions and their logarithmic forms",
  "notes": [
   "arsinh x is defined for all x. arcosh x is defined for x ≥ 1 and takes values ≥ 0 (cosh is restricted to x ≥ 0 so it is one-to-one). artanh x is defined for −1 < x < 1.",
   "Logarithmic forms: \\(\\text{arsinh}\\,x = \\ln\\left(x + \\sqrt{x^2 + 1}\\right)\\), \\(\\text{arcosh}\\,x = \\ln\\left(x + \\sqrt{x^2 - 1}\\right)\\), \\(\\text{artanh}\\,x = \\dfrac{1}{2}\\ln\\left(\\dfrac{1 + x}{1 - x}\\right)\\).",
   "To prove one: let y = arsinh x, so \\(x = \\sinh y = \\frac{1}{2}(e^y - e^{-y})\\). Multiply by \\(2e^y\\) to get a quadratic in \\(e^y\\), solve it, and reject the root that is negative (or gives the wrong range).",
   "Graphs are reflections of the restricted hyperbolic graphs in y = x.",
   "Use the logarithmic forms to give exact answers."
  ],
  "examples": [
   {
    "q": "Write artanh\\(\\frac{1}{2}\\) as a logarithm.",
    "steps": [
     "\\(\\dfrac{1}{2}\\ln\\left(\\dfrac{1 + \\frac{1}{2}}{1 - \\frac{1}{2}}\\right) = \\dfrac{1}{2}\\ln 3\\)."
    ]
   }
  ],
  "terms": [
   "arsinh",
   "arcosh",
   "artanh",
   "logarithmic form",
   "domain"
  ],
  "examiner": [
   "quadratic in eʸ formed",
   "correct root chosen with a reason",
   "domains stated",
   "exact answers"
  ],
  "mistake": "Writing \\(\\text{arcosh}\\,x = \\ln\\left(x \\pm \\sqrt{x^2 - 1}\\right)\\) without choosing the + sign for the principal value.",
  "questions": [
   {
    "q": "(a) Prove that \\(\\text{arcosh}\\,x = \\ln\\left(x + \\sqrt{x^2 - 1}\\right)\\), x ≥ 1. (b) Hence find arcosh 3 as an exact logarithm, and give its value to 4 decimal places.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(x = \\cosh y = \\frac{1}{2}(e^y + e^{-y})\\)",
     "M1: \\(e^{2y} - 2xe^y + 1 = 0\\)",
     "A1: \\(e^y = x \\pm \\sqrt{x^2 - 1}\\), + taken since y ≥ 0",
     "B1: \\(\\ln(3 + 2\\sqrt{2})\\)",
     "B1: 1.7627"
    ],
    "ans": "\\(\\ln(3 + 2\\sqrt{2}) \\approx 1.7627\\)",
    "check": {
     "v": [
      1.762747174039086
     ],
     "tol": 0.001,
     "hint": "arcosh 3"
    },
    "worked": [
     "Let y = arcosh x, so y ≥ 0 and \\(x = \\frac{1}{2}(e^y + e^{-y})\\).",
     "\\(e^{2y} - 2xe^y + 1 = 0\\), so \\(e^y = x \\pm \\sqrt{x^2 - 1}\\).",
     "The two roots multiply to 1, so the smaller one is ≤ 1, giving y ≤ 0. For y ≥ 0 take the + sign: \\(y = \\ln\\left(x + \\sqrt{x^2 - 1}\\right)\\).",
     "arcosh 3 \\(= \\ln(3 + \\sqrt{8}) = \\ln(3 + 2\\sqrt{2}) = 1.7627\\)."
    ]
   },
   {
    "q": "(a) Find the exact value of x for which arsinh x = ln 3. (b) Express artanh\\(\\frac{1}{3}\\) as a single exact logarithm.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(x = \\sinh(\\ln 3) = \\frac{1}{2}\\left(3 - \\frac{1}{3}\\right)\\)",
     "A1: \\(\\frac{4}{3}\\)",
     "M1: \\(\\frac{1}{2}\\ln\\left(\\dfrac{1 + \\frac{1}{3}}{1 - \\frac{1}{3}}\\right)\\)",
     "A1: \\(\\frac{1}{2}\\ln 2\\)"
    ],
    "ans": "(a) \\(\\frac{4}{3}\\) (b) \\(\\frac{1}{2}\\ln 2\\)",
    "check": {
     "v": [
      1.3333333333333333,
      0.34657359027997264
     ],
     "tol": 0.003,
     "hint": "x, then artanh ⅓"
    },
    "worked": [
     "\\(x = \\sinh(\\ln 3) = \\dfrac{e^{\\ln 3} - e^{-\\ln 3}}{2} = \\dfrac{3 - \\frac{1}{3}}{2} = \\dfrac{4}{3}\\).",
     "\\(\\text{artanh}\\,\\frac{1}{3} = \\dfrac{1}{2}\\ln\\left(\\dfrac{4/3}{2/3}\\right) = \\dfrac{1}{2}\\ln 2\\)."
    ]
   }
  ]
 },
 "fm-fp3-con.0": {
  "title": "The ellipse and the hyperbola",
  "notes": [
   "Ellipse: \\(\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1\\), meeting the axes at (±a, 0) and (0, ±b). Parametric form: \\(x = a\\cos t\\), \\(y = b\\sin t\\).",
   "Hyperbola: \\(\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1\\), crossing the x-axis at (±a, 0), with asymptotes \\(y = \\pm\\dfrac{b}{a}x\\).",
   "Parametric forms of the hyperbola: \\(x = a\\sec t\\), \\(y = b\\tan t\\) (both branches), or \\(x = a\\cosh t\\), \\(y = b\\sinh t\\) (the right-hand branch only, since cosh t ≥ 1).",
   "Check a parametric form by substituting: \\(\\cos^2 t + \\sin^2 t = 1\\), \\(\\sec^2 t - \\tan^2 t = 1\\), \\(\\cosh^2 t - \\sinh^2 t = 1\\).",
   "The rectangular hyperbola \\(xy = c^2\\) from FP1 is a hyperbola rotated through 45°."
  ],
  "examples": [
   {
    "q": "Show that \\((3\\cosh t, 2\\sinh t)\\) lies on \\(\\dfrac{x^2}{9} - \\dfrac{y^2}{4} = 1\\).",
    "steps": [
     "\\(\\dfrac{9\\cosh^2 t}{9} - \\dfrac{4\\sinh^2 t}{4} = \\cosh^2 t - \\sinh^2 t = 1\\)."
    ]
   }
  ],
  "terms": [
   "ellipse",
   "hyperbola",
   "parametric form",
   "asymptote",
   "semi-axes"
  ],
  "examiner": [
   "correct standard form",
   "parameter values substituted",
   "exact coordinates",
   "branch of the hyperbola considered"
  ],
  "mistake": "Using \\(x = a\\cosh t\\) for points on the left-hand branch of the hyperbola, where x < 0.",
  "questions": [
   {
    "q": "The ellipse E has equation \\(\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1\\). (a) Find the coordinates of the point with parameter \\(t = \\frac{\\pi}{3}\\) in the form \\((5\\cos t, 3\\sin t)\\). (b) Show that \\(\\left(4, \\frac{9}{5}\\right)\\) lies on E and find its parameter t, to 4 decimal places.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "A1: \\(\\left(\\frac{5}{2}, \\frac{3\\sqrt{3}}{2}\\right)\\)",
     "M1: \\(\\frac{16}{25} + \\frac{81}{225} = 1\\)",
     "M1: \\(\\cos t = \\frac{4}{5}\\) and \\(\\sin t = \\frac{3}{5}\\)",
     "A1: t = 0.6435"
    ],
    "ans": "\\(\\left(\\frac{5}{2}, \\frac{3\\sqrt{3}}{2}\\right)\\); t = 0.6435",
    "check": {
     "v": [
      2.5,
      2.598076211353316,
      0.6435011087932844
     ],
     "tol": 0.001,
     "hint": "x and y for part (a), then t"
    },
    "worked": [
     "\\(x = 5\\cos\\frac{\\pi}{3} = \\frac{5}{2}\\), \\(y = 3\\sin\\frac{\\pi}{3} = \\frac{3\\sqrt{3}}{2}\\).",
     "\\(\\frac{16}{25} + \\frac{81/25}{9} = \\frac{16}{25} + \\frac{9}{25} = 1\\), so the point is on E.",
     "\\(5\\cos t = 4\\) and \\(3\\sin t = \\frac{9}{5}\\): \\(\\cos t = \\frac{4}{5}\\), \\(\\sin t = \\frac{3}{5}\\), so t = arctan\\(\\frac{3}{4}\\) = 0.6435."
    ]
   },
   {
    "q": "The hyperbola H has equation \\(\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1\\). Find the point with parameter t = ln 2 in the form \\((4\\cosh t, 3\\sinh t)\\), and the point with parameter \\(\\theta = \\frac{\\pi}{3}\\) in the form \\((4\\sec\\theta, 3\\tan\\theta)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\cosh(\\ln 2) = \\frac{5}{4}\\), \\(\\sinh(\\ln 2) = \\frac{3}{4}\\)",
     "A1: \\(\\left(5, \\frac{9}{4}\\right)\\)",
     "M1: \\(\\sec\\frac{\\pi}{3} = 2\\), \\(\\tan\\frac{\\pi}{3} = \\sqrt{3}\\)",
     "A1: \\((8, 3\\sqrt{3})\\)"
    ],
    "ans": "\\(\\left(5, \\frac{9}{4}\\right)\\) and \\((8, 3\\sqrt{3})\\)",
    "check": {
     "v": [
      5,
      2.25,
      8,
      5.196152422706632
     ],
     "tol": 0.003,
     "hint": "both points, as coordinates"
    },
    "worked": [
     "\\(\\cosh(\\ln 2) = \\frac{2 + \\frac{1}{2}}{2} = \\frac{5}{4}\\) and \\(\\sinh(\\ln 2) = \\frac{2 - \\frac{1}{2}}{2} = \\frac{3}{4}\\).",
     "So the point is \\(\\left(5, \\frac{9}{4}\\right)\\). Check: \\(\\frac{25}{16} - \\frac{81/16}{9} = \\frac{25 - 9}{16} = 1\\).",
     "\\(\\left(4 \\times 2, 3\\sqrt{3}\\right) = (8, 3\\sqrt{3})\\). Check: \\(4 - 3 = 1\\)."
    ]
   }
  ]
 },
 "fm-fp3-con.1": {
  "title": "Focus, directrix and eccentricity",
  "notes": [
   "A conic is the set of points whose distance from a focus S is e times their distance from a directrix: PS = e × PM. The constant e is the eccentricity.",
   "Ellipse (0 < e < 1): \\(b^2 = a^2(1 - e^2)\\), foci (±ae, 0), directrices \\(x = \\pm\\dfrac{a}{e}\\).",
   "Hyperbola (e > 1): \\(b^2 = a^2(e^2 - 1)\\), foci (±ae, 0), directrices \\(x = \\pm\\dfrac{a}{e}\\).",
   "The parabola is the case e = 1 (FP1). A circle is the limit e → 0.",
   "For an ellipse, the sum of the distances from any point to the two foci is 2a. For a hyperbola, the difference is 2a."
  ],
  "examples": [
   {
    "q": "Find the eccentricity of \\(\\dfrac{x^2}{4} - \\dfrac{y^2}{5} = 1\\).",
    "steps": [
     "\\(5 = 4(e^2 - 1)\\), so \\(e^2 = \\frac{9}{4}\\) and \\(e = \\frac{3}{2}\\)."
    ]
   }
  ],
  "terms": [
   "focus",
   "directrix",
   "eccentricity",
   "focus-directrix property",
   "conic"
  ],
  "examiner": [
   "correct formula for ellipse or hyperbola",
   "e found first",
   "foci and directrices with ±",
   "exact values"
  ],
  "mistake": "Using \\(b^2 = a^2(1 - e^2)\\) for a hyperbola, which gives a negative \\(b^2\\).",
  "questions": [
   {
    "q": "For the ellipse \\(\\dfrac{x^2}{25} + \\dfrac{y^2}{16} = 1\\), find the eccentricity, the coordinates of the foci and the equations of the directrices.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(16 = 25(1 - e^2)\\)",
     "A1: \\(e = \\frac{3}{5}\\)",
     "A1: foci (±3, 0)",
     "A1: directrices \\(x = \\pm\\frac{25}{3}\\)"
    ],
    "ans": "\\(e = \\frac{3}{5}\\); (±3, 0); \\(x = \\pm\\frac{25}{3}\\)",
    "check": {
     "v": [
      0.6,
      3,
      8.333333333333334
     ],
     "tol": 0.003,
     "hint": "e, then the positive focus x-value, then the positive directrix"
    },
    "worked": [
     "\\(b^2 = a^2(1 - e^2)\\): \\(16 = 25(1 - e^2)\\), \\(e^2 = \\frac{9}{25}\\), \\(e = \\frac{3}{5}\\).",
     "Foci: \\((\\pm ae, 0) = (\\pm 3, 0)\\).",
     "Directrices: \\(x = \\pm\\frac{a}{e} = \\pm\\frac{5}{3/5} = \\pm\\frac{25}{3}\\)."
    ]
   },
   {
    "q": "A hyperbola with equation \\(\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1\\) has foci (±5, 0) and directrices \\(x = \\pm\\frac{16}{5}\\). Find \\(a^2\\), \\(b^2\\) and the eccentricity.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: ae = 5",
     "B1: \\(\\frac{a}{e} = \\frac{16}{5}\\)",
     "M1: multiplies: \\(a^2 = 16\\)",
     "A1: \\(e = \\frac{5}{4}\\)",
     "A1: \\(b^2 = 16\\left(\\frac{25}{16} - 1\\right) = 9\\)"
    ],
    "ans": "\\(a^2 = 16\\), \\(b^2 = 9\\), \\(e = \\frac{5}{4}\\)",
    "check": {
     "v": [
      16,
      9,
      1.25
     ],
     "hint": "a², b², then e"
    },
    "worked": [
     "ae = 5 and \\(\\frac{a}{e} = \\frac{16}{5}\\). Multiplying: \\(a^2 = 16\\), so a = 4.",
     "\\(e = \\frac{5}{4}\\).",
     "\\(b^2 = a^2(e^2 - 1) = 16 \\times \\frac{9}{16} = 9\\). The hyperbola is \\(\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1\\)."
    ]
   }
  ]
 },
 "fm-fp3-con.2": {
  "title": "Tangents, normals and loci for ellipses and hyperbolas",
  "notes": [
   "Find a gradient by implicit differentiation of the Cartesian equation, or with \\(\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}\\) in parametric form.",
   "Tangent: \\(y - y_1 = m(x - x_1)\\). Normal: gradient \\(-\\dfrac{1}{m}\\). Leave the answer in the form asked, often with \\(\\sin t\\) and \\(\\cos t\\) cleared from denominators.",
   "The line y = mx + c is a tangent to \\(\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1\\) when \\(c^2 = a^2m^2 + b^2\\), and to \\(\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1\\) when \\(c^2 = a^2m^2 - b^2\\). Derive these by substituting and using discriminant = 0.",
   "For a locus, write the coordinates of the moving point in terms of the parameter, then eliminate the parameter.",
   "Where a tangent or normal meets the axes, put y = 0 or x = 0."
  ],
  "examples": [
   {
    "q": "Find the gradient of \\(\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1\\) at \\((3\\cos t, 2\\sin t)\\).",
    "steps": [
     "\\(\\dfrac{dy}{dx} = \\dfrac{2\\cos t}{-3\\sin t} = -\\dfrac{2\\cos t}{3\\sin t}\\)."
    ]
   }
  ],
  "terms": [
   "tangent",
   "normal",
   "parametric differentiation",
   "tangency condition",
   "locus"
  ],
  "examiner": [
   "gradient by parametric or implicit differentiation",
   "normal gradient is the negative reciprocal",
   "equation simplified to the given form",
   "parameter eliminated for a locus"
  ],
  "mistake": "Using the tangent gradient for the normal, or forgetting to change its sign.",
  "questions": [
   {
    "q": "P is the point \\((3\\cos\\theta, 2\\sin\\theta)\\) on the ellipse \\(\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1\\). (a) Show that the normal at P is \\(3x\\sin\\theta - 2y\\cos\\theta = 5\\sin\\theta\\cos\\theta\\). (b) When \\(\\theta = \\frac{\\pi}{3}\\), find where the normal meets the x-axis.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{dy}{dx} = -\\dfrac{2\\cos\\theta}{3\\sin\\theta}\\)",
     "M1: normal gradient \\(\\dfrac{3\\sin\\theta}{2\\cos\\theta}\\)",
     "M1: \\(y - 2\\sin\\theta = \\dfrac{3\\sin\\theta}{2\\cos\\theta}(x - 3\\cos\\theta)\\)",
     "A1: the given equation",
     "M1: y = 0 gives \\(x = \\frac{5}{3}\\cos\\theta\\)",
     "A1: \\(\\left(\\frac{5}{6}, 0\\right)\\)"
    ],
    "ans": "\\(\\left(\\frac{5}{6}, 0\\right)\\)",
    "check": {
     "v": [
      0.8333333333333334
     ],
     "tol": 0.003,
     "hint": "the x-coordinate"
    },
    "worked": [
     "\\(\\dfrac{dy}{dx} = \\dfrac{2\\cos\\theta}{-3\\sin\\theta}\\), so the normal has gradient \\(\\dfrac{3\\sin\\theta}{2\\cos\\theta}\\).",
     "\\(2\\cos\\theta(y - 2\\sin\\theta) = 3\\sin\\theta(x - 3\\cos\\theta)\\): \\(2y\\cos\\theta - 4\\sin\\theta\\cos\\theta = 3x\\sin\\theta - 9\\sin\\theta\\cos\\theta\\).",
     "So \\(3x\\sin\\theta - 2y\\cos\\theta = 5\\sin\\theta\\cos\\theta\\).",
     "y = 0: \\(x = \\frac{5}{3}\\cos\\theta\\). With \\(\\theta = \\frac{\\pi}{3}\\): \\(x = \\frac{5}{6}\\)."
    ]
   },
   {
    "q": "Find the equations of the tangents to the ellipse \\(\\dfrac{x^2}{4} + y^2 = 1\\) that have gradient 2.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: substitutes y = 2x + c: \\(\\frac{x^2}{4} + (2x + c)^2 = 1\\)",
     "M1: discriminant = 0",
     "A1: \\(c^2 = 17\\)",
     "A1: \\(y = 2x \\pm \\sqrt{17}\\)"
    ],
    "ans": "\\(y = 2x + \\sqrt{17}\\) and \\(y = 2x - \\sqrt{17}\\)",
    "check": {
     "v": [
      4.123105625617661,
      -4.123105625617661
     ],
     "tol": 0.003,
     "hint": "both values of c"
    },
    "worked": [
     "\\(\\frac{x^2}{4} + 4x^2 + 4cx + c^2 = 1\\), so \\(17x^2 + 16cx + 4c^2 - 4 = 0\\).",
     "Tangent: \\(256c^2 - 4 \\times 17(4c^2 - 4) = 0\\), so \\(256c^2 - 272c^2 + 272 = 0\\) and \\(c^2 = 17\\).",
     "This agrees with \\(c^2 = a^2m^2 + b^2 = 4 \\times 4 + 1\\). The tangents are \\(y = 2x \\pm \\sqrt{17}\\)."
    ]
   }
  ]
 },
 "fm-fp3-dif.0": {
  "title": "Differentiating hyperbolic functions",
  "notes": [
   "\\(\\dfrac{d}{dx}\\sinh x = \\cosh x\\), \\(\\dfrac{d}{dx}\\cosh x = \\sinh x\\) (no minus sign), \\(\\dfrac{d}{dx}\\tanh x = \\text{sech}^2 x\\).",
   "Also \\(\\dfrac{d}{dx}\\text{sech}\\,x = -\\text{sech}\\,x\\tanh x\\), \\(\\dfrac{d}{dx}\\text{cosech}\\,x = -\\text{cosech}\\,x\\coth x\\), \\(\\dfrac{d}{dx}\\coth x = -\\text{cosech}^2 x\\).",
   "Prove them from the exponential definitions, or with the quotient rule for tanh.",
   "Use the chain, product and quotient rules exactly as for trig functions: \\(\\dfrac{d}{dx}\\tanh 3x = 3\\,\\text{sech}^2 3x\\).",
   "Stationary points: set the derivative to 0, then write it as tanh x = k (with |k| < 1) or as a quadratic in \\(e^x\\)."
  ],
  "examples": [
   {
    "q": "Differentiate \\(\\cosh^2 x\\).",
    "steps": [
     "\\(2\\cosh x\\sinh x = \\sinh 2x\\)."
    ]
   }
  ],
  "terms": [
   "derivative of sinh",
   "derivative of cosh",
   "sech²",
   "chain rule",
   "stationary point"
  ],
  "examiner": [
   "correct standard derivatives",
   "chain or product rule shown",
   "tanh x = k used for stationary points",
   "exact answers"
  ],
  "mistake": "Writing \\(\\dfrac{d}{dx}\\cosh x = -\\sinh x\\) by analogy with cos.",
  "questions": [
   {
    "q": "(a) Write down \\(\\dfrac{d}{dx}\\tanh 3x\\) and its value at x = 0. (b) Differentiate \\(y = x\\sinh^2 x\\) and find the exact gradient at x = ln 2.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(3\\,\\text{sech}^2 3x\\), value 3",
     "M1: product rule",
     "A1: \\(\\sinh^2 x + 2x\\sinh x\\cosh x\\)",
     "M1: \\(\\sinh(\\ln 2) = \\frac{3}{4}\\), \\(\\cosh(\\ln 2) = \\frac{5}{4}\\)",
     "A1: \\(\\frac{9}{16} + \\frac{15}{8}\\ln 2\\)"
    ],
    "ans": "(a) 3 (b) \\(\\dfrac{9}{16} + \\dfrac{15}{8}\\ln 2\\)",
    "check": {
     "v": [
      3,
      1.8621509635498974
     ],
     "tol": 0.003,
     "hint": "the gradient in (a), then in (b)"
    },
    "worked": [
     "(a) \\(\\dfrac{d}{dx}\\tanh 3x = 3\\,\\text{sech}^2 3x\\); at x = 0, sech 0 = 1, so the value is 3.",
     "(b) \\(\\dfrac{dy}{dx} = \\sinh^2 x + x \\times 2\\sinh x\\cosh x\\).",
     "At x = ln 2: \\(\\left(\\frac{3}{4}\\right)^2 + 2 \\times \\frac{3}{4} \\times \\frac{5}{4} \\times \\ln 2 = \\frac{9}{16} + \\frac{15}{8}\\ln 2\\)."
    ]
   },
   {
    "q": "Find the exact coordinates of the stationary point of \\(y = 5\\cosh x - 4\\sinh x\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{dy}{dx} = 5\\sinh x - 4\\cosh x\\)",
     "M1: \\(\\tanh x = \\frac{4}{5}\\)",
     "A1: \\(x = \\frac{1}{2}\\ln 9 = \\ln 3\\)",
     "M1: substitutes \\(\\cosh(\\ln 3) = \\frac{5}{3}\\), \\(\\sinh(\\ln 3) = \\frac{4}{3}\\)",
     "A1: (ln 3, 3)"
    ],
    "ans": "(ln 3, 3)",
    "check": {
     "v": [
      1.0986122886681098,
      3
     ],
     "tol": 0.003,
     "hint": "x, then y"
    },
    "worked": [
     "\\(\\dfrac{dy}{dx} = 5\\sinh x - 4\\cosh x = 0\\), so \\(\\tanh x = \\frac{4}{5}\\).",
     "\\(x = \\text{artanh}\\,\\frac{4}{5} = \\frac{1}{2}\\ln\\left(\\dfrac{9/5}{1/5}\\right) = \\frac{1}{2}\\ln 9 = \\ln 3\\).",
     "\\(\\cosh(\\ln 3) = \\frac{5}{3}\\), \\(\\sinh(\\ln 3) = \\frac{4}{3}\\), so \\(y = \\frac{25}{3} - \\frac{16}{3} = 3\\)."
    ]
   }
  ]
 },
 "fm-fp3-dif.1": {
  "title": "Differentiating inverse trigonometric and hyperbolic functions",
  "notes": [
   "\\(\\dfrac{d}{dx}\\arcsin x = \\dfrac{1}{\\sqrt{1 - x^2}}\\), \\(\\dfrac{d}{dx}\\arccos x = -\\dfrac{1}{\\sqrt{1 - x^2}}\\), \\(\\dfrac{d}{dx}\\arctan x = \\dfrac{1}{1 + x^2}\\).",
   "\\(\\dfrac{d}{dx}\\text{arsinh}\\,x = \\dfrac{1}{\\sqrt{x^2 + 1}}\\), \\(\\dfrac{d}{dx}\\text{arcosh}\\,x = \\dfrac{1}{\\sqrt{x^2 - 1}}\\), \\(\\dfrac{d}{dx}\\text{artanh}\\,x = \\dfrac{1}{1 - x^2}\\).",
   "Prove one: if y = arsinh x then x = sinh y, \\(\\dfrac{dx}{dy} = \\cosh y = \\sqrt{1 + \\sinh^2 y} = \\sqrt{1 + x^2}\\), so \\(\\dfrac{dy}{dx} = \\dfrac{1}{\\sqrt{1 + x^2}}\\).",
   "With the chain rule: \\(\\dfrac{d}{dx}\\arctan(f(x)) = \\dfrac{f'(x)}{1 + f(x)^2}\\), and the same pattern for the others.",
   "These results are in the formula book, but the proofs and the chain rule versions are often asked."
  ],
  "examples": [
   {
    "q": "Differentiate \\(\\text{arsinh}\\,2x\\).",
    "steps": [
     "\\(\\dfrac{2}{\\sqrt{1 + 4x^2}}\\)."
    ]
   }
  ],
  "terms": [
   "arcsin",
   "arctan",
   "arsinh",
   "artanh",
   "implicit differentiation"
  ],
  "examiner": [
   "standard result or proof shown",
   "chain rule factor included",
   "simplified",
   "exact value"
  ],
  "mistake": "Leaving out the derivative of the inside function, such as the 2x in \\(\\text{artanh}(x^2)\\).",
  "questions": [
   {
    "q": "\\(y = x\\arcsin x + \\sqrt{1 - x^2}\\). Show that \\(\\dfrac{dy}{dx} = \\arcsin x\\), and find the exact gradient at \\(x = \\frac{1}{2}\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: product rule on \\(x\\arcsin x\\)",
     "M1: \\(\\dfrac{d}{dx}\\sqrt{1 - x^2} = -\\dfrac{x}{\\sqrt{1 - x^2}}\\)",
     "A1: terms cancel to arcsin x",
     "A1: \\(\\frac{\\pi}{6}\\)"
    ],
    "ans": "\\(\\dfrac{\\pi}{6}\\)",
    "check": {
     "v": [
      0.5235987755982988
     ],
     "tol": 0.003,
     "hint": "the gradient"
    },
    "worked": [
     "\\(\\dfrac{d}{dx}(x\\arcsin x) = \\arcsin x + \\dfrac{x}{\\sqrt{1 - x^2}}\\).",
     "\\(\\dfrac{d}{dx}\\sqrt{1 - x^2} = \\dfrac{-2x}{2\\sqrt{1 - x^2}} = -\\dfrac{x}{\\sqrt{1 - x^2}}\\).",
     "Adding, the fractions cancel: \\(\\dfrac{dy}{dx} = \\arcsin x\\).",
     "At \\(x = \\frac{1}{2}\\): \\(\\arcsin\\frac{1}{2} = \\frac{\\pi}{6}\\)."
    ]
   },
   {
    "q": "\\(y = \\frac{1}{2}\\text{artanh}(x^2)\\), \\(|x| < 1\\). Find \\(\\dfrac{dy}{dx}\\), and its exact value when \\(x = \\frac{1}{2}\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{d}{du}\\text{artanh}\\,u = \\dfrac{1}{1 - u^2}\\) with \\(u = x^2\\)",
     "M1: chain rule factor 2x",
     "A1: \\(\\dfrac{x}{1 - x^4}\\)",
     "A1: \\(\\frac{8}{15}\\)"
    ],
    "ans": "\\(\\dfrac{x}{1 - x^4}\\); \\(\\dfrac{8}{15}\\)",
    "check": {
     "v": [
      0.5333333333333333
     ],
     "tol": 0.003,
     "hint": "the value at x = ½"
    },
    "worked": [
     "\\(\\dfrac{dy}{dx} = \\dfrac{1}{2} \\times \\dfrac{1}{1 - (x^2)^2} \\times 2x = \\dfrac{x}{1 - x^4}\\).",
     "At \\(x = \\frac{1}{2}\\): \\(\\dfrac{1/2}{1 - 1/16} = \\dfrac{1/2}{15/16} = \\dfrac{8}{15}\\)."
    ]
   }
  ]
 },
 "fm-fp3-int.0": {
  "title": "Integrating hyperbolic and inverse functions",
  "notes": [
   "\\(\\int\\sinh x \\, dx = \\cosh x + c\\), \\(\\int\\cosh x \\, dx = \\sinh x + c\\), \\(\\int\\text{sech}^2 x \\, dx = \\tanh x + c\\), \\(\\int\\tanh x \\, dx = \\ln\\cosh x + c\\).",
   "For \\(\\sinh^2 x\\) and \\(\\cosh^2 x\\) use \\(\\cosh 2x = 1 + 2\\sinh^2 x = 2\\cosh^2 x - 1\\). For odd powers, split off one factor and use \\(\\cosh^2 x - \\sinh^2 x = 1\\).",
   "Integrate an inverse function by parts with \\(u = \\) the inverse function and \\(\\dfrac{dv}{dx} = 1\\): \\(\\int\\text{arsinh}\\,x \\, dx = x\\,\\text{arsinh}\\,x - \\int\\dfrac{x}{\\sqrt{1 + x^2}} \\, dx\\).",
   "The same method gives \\(\\int\\arctan x \\, dx = x\\arctan x - \\frac{1}{2}\\ln(1 + x^2) + c\\).",
   "Exponential forms are a fallback: write sinh and cosh with \\(e^x\\) and integrate term by term."
  ],
  "examples": [
   {
    "q": "Find \\(\\int\\cosh 3x \\, dx\\).",
    "steps": [
     "\\(\\frac{1}{3}\\sinh 3x + c\\)."
    ]
   }
  ],
  "terms": [
   "integration by parts",
   "double angle identity",
   "inverse function",
   "exact value",
   "hyperbolic identity"
  ],
  "examiner": [
   "identity used before integrating powers",
   "by parts set up with u = the inverse function",
   "the remaining integral done by inspection",
   "exact limits"
  ],
  "mistake": "Using \\(\\cosh^2 x = \\frac{1}{2}(1 - \\cosh 2x)\\) by copying the trig formula with the wrong sign.",
  "questions": [
   {
    "q": "Find \\(\\int\\text{arsinh}\\,x \\, dx\\), and hence find the exact value of \\(\\displaystyle\\int_0^1 \\text{arsinh}\\,x \\, dx\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: by parts with u = arsinh x, v = x",
     "A1: \\(x\\,\\text{arsinh}\\,x - \\int\\dfrac{x}{\\sqrt{1 + x^2}} \\, dx\\)",
     "A1: \\(x\\,\\text{arsinh}\\,x - \\sqrt{1 + x^2} + c\\)",
     "M1: uses the limits",
     "A1: \\(\\ln(1 + \\sqrt{2}) - \\sqrt{2} + 1\\)"
    ],
    "ans": "\\(\\ln(1 + \\sqrt{2}) - \\sqrt{2} + 1\\)",
    "check": {
     "v": [
      0.4671600246464478
     ],
     "tol": 0.001,
     "hint": "the value of the integral"
    },
    "worked": [
     "\\(\\int\\text{arsinh}\\,x \\, dx = x\\,\\text{arsinh}\\,x - \\int\\dfrac{x}{\\sqrt{1 + x^2}} \\, dx = x\\,\\text{arsinh}\\,x - \\sqrt{1 + x^2} + c\\).",
     "From 0 to 1: \\(\\left(\\text{arsinh}\\,1 - \\sqrt{2}\\right) - (0 - 1)\\).",
     "\\(\\text{arsinh}\\,1 = \\ln(1 + \\sqrt{2})\\), so the value is \\(\\ln(1 + \\sqrt{2}) - \\sqrt{2} + 1\\)."
    ]
   },
   {
    "q": "Find the exact value of \\(\\displaystyle\\int_0^{\\ln 2} \\sinh^2 x \\, dx\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\sinh^2 x = \\frac{1}{2}(\\cosh 2x - 1)\\)",
     "A1: \\(\\frac{1}{4}\\sinh 2x - \\frac{1}{2}x\\)",
     "M1: \\(\\sinh(2\\ln 2) = \\frac{15}{8}\\)",
     "A1: \\(\\frac{15}{32} - \\frac{1}{2}\\ln 2\\)"
    ],
    "ans": "\\(\\dfrac{15}{32} - \\dfrac{1}{2}\\ln 2\\)",
    "check": {
     "v": [
      0.12217640972002736
     ],
     "tol": 0.001,
     "hint": "the value of the integral"
    },
    "worked": [
     "\\(\\int\\sinh^2 x \\, dx = \\frac{1}{2}\\int(\\cosh 2x - 1) \\, dx = \\frac{1}{4}\\sinh 2x - \\frac{1}{2}x\\).",
     "\\(\\sinh(2\\ln 2) = \\sinh(\\ln 4) = \\frac{4 - \\frac{1}{4}}{2} = \\frac{15}{8}\\).",
     "Value: \\(\\frac{1}{4} \\times \\frac{15}{8} - \\frac{1}{2}\\ln 2 = \\frac{15}{32} - \\frac{1}{2}\\ln 2\\)."
    ]
   }
  ]
 },
 "fm-fp3-int.1": {
  "title": "Integration by hyperbolic and trigonometric substitutions",
  "notes": [
   "Standard results (formula book): \\(\\int\\dfrac{1}{\\sqrt{a^2 - x^2}} \\, dx = \\arcsin\\dfrac{x}{a}\\), \\(\\int\\dfrac{1}{\\sqrt{a^2 + x^2}} \\, dx = \\text{arsinh}\\,\\dfrac{x}{a}\\), \\(\\int\\dfrac{1}{\\sqrt{x^2 - a^2}} \\, dx = \\text{arcosh}\\,\\dfrac{x}{a}\\) (x > a), \\(\\int\\dfrac{1}{a^2 + x^2} \\, dx = \\dfrac{1}{a}\\arctan\\dfrac{x}{a}\\), each + c.",
   "They come from the substitutions \\(x = a\\sin u\\), \\(x = a\\sinh u\\), \\(x = a\\cosh u\\), \\(x = a\\tan u\\). Use the same substitutions for \\(\\sqrt{a^2 + x^2}\\) and similar on top.",
   "For a quadratic under a root, complete the square first: \\(x^2 + 4x + 13 = (x + 2)^2 + 9\\), then use the standard result with x + 2.",
   "When substituting, change dx and the limits too, and use identities such as \\(1 + \\sinh^2 u = \\cosh^2 u\\).",
   "Give answers in log form when exact values are wanted: \\(\\text{arsinh}\\,1 = \\ln(1 + \\sqrt{2})\\)."
  ],
  "examples": [
   {
    "q": "Find \\(\\int\\dfrac{1}{\\sqrt{x^2 + 9}} \\, dx\\).",
    "steps": [
     "\\(\\text{arsinh}\\,\\dfrac{x}{3} + c\\)."
    ]
   }
  ],
  "terms": [
   "substitution",
   "completing the square",
   "standard integral",
   "arsinh",
   "change of limits"
  ],
  "examiner": [
   "square completed",
   "standard form recognised",
   "dx and limits changed",
   "exact log form"
  ],
  "mistake": "Forgetting to change the limits after substituting, or forgetting the factor from dx.",
  "questions": [
   {
    "q": "Find the exact value of \\(\\displaystyle\\int_{-2}^{1} \\dfrac{1}{\\sqrt{x^2 + 4x + 13}} \\, dx\\), giving your answer as a logarithm.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\((x + 2)^2 + 9\\)",
     "A1: \\(\\text{arsinh}\\,\\dfrac{x + 2}{3}\\)",
     "M1: limits give arsinh 1 − arsinh 0",
     "A1: \\(\\ln(1 + \\sqrt{2})\\)"
    ],
    "ans": "\\(\\ln(1 + \\sqrt{2})\\)",
    "check": {
     "v": [
      0.8813735870195429
     ],
     "tol": 0.001,
     "hint": "the value of the integral"
    },
    "worked": [
     "\\(x^2 + 4x + 13 = (x + 2)^2 + 9\\).",
     "\\(\\int\\dfrac{1}{\\sqrt{(x + 2)^2 + 9}} \\, dx = \\text{arsinh}\\,\\dfrac{x + 2}{3}\\).",
     "From −2 to 1: \\(\\text{arsinh}\\,1 - \\text{arsinh}\\,0 = \\ln(1 + \\sqrt{2})\\)."
    ]
   },
   {
    "q": "Use the substitution \\(x = 2\\sinh u\\) to find the exact value of \\(\\displaystyle\\int_0^2 \\sqrt{4 + x^2} \\, dx\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(dx = 2\\cosh u \\, du\\) and \\(\\sqrt{4 + x^2} = 2\\cosh u\\)",
     "A1: \\(\\int 4\\cosh^2 u \\, du\\)",
     "M1: \\(\\cosh^2 u = \\frac{1}{2}(1 + \\cosh 2u)\\)",
     "A1: \\(2u + \\sinh 2u\\)",
     "M1: limits 0 and arsinh 1, with \\(\\sinh 2u = 2\\sinh u\\cosh u\\)",
     "A1: \\(2\\sqrt{2} + 2\\ln(1 + \\sqrt{2})\\)"
    ],
    "ans": "\\(2\\sqrt{2} + 2\\ln(1 + \\sqrt{2})\\)",
    "check": {
     "v": [
      4.591174298785276
     ],
     "tol": 0.001,
     "hint": "the value of the integral"
    },
    "worked": [
     "\\(x = 2\\sinh u\\): \\(dx = 2\\cosh u \\, du\\), \\(\\sqrt{4 + 4\\sinh^2 u} = 2\\cosh u\\). Limits: x = 0 gives u = 0; x = 2 gives u = arsinh 1.",
     "\\(\\int 2\\cosh u \\times 2\\cosh u \\, du = 2\\int(1 + \\cosh 2u) \\, du = 2u + \\sinh 2u = 2u + 2\\sinh u\\cosh u\\).",
     "At u = arsinh 1: sinh u = 1, \\(\\cosh u = \\sqrt{2}\\). At u = 0 everything is 0.",
     "Value: \\(2\\ln(1 + \\sqrt{2}) + 2\\sqrt{2}\\)."
    ]
   }
  ]
 },
 "fm-fp3-int.2": {
  "title": "Reduction formulae",
  "notes": [
   "A reduction formula links \\(I_n\\), an integral depending on n, to \\(I_{n - 1}\\) or \\(I_{n - 2}\\). Use it repeatedly to reach an integral you can do directly.",
   "Derive it with integration by parts, choosing the parts so a lower power appears. For \\(\\int x^ne^x \\, dx\\): \\(u = x^n\\), \\(\\dfrac{dv}{dx} = e^x\\).",
   "For \\(\\int\\sin^n x \\, dx\\), write \\(\\sin^n x = \\sin^{n - 1}x \\sin x\\), integrate by parts, then replace \\(\\cos^2 x\\) by \\(1 - \\sin^2 x\\). The original integral appears on both sides: collect it.",
   "For \\(I_n = \\displaystyle\\int_0^{\\pi/2}\\sin^n x \\, dx\\): \\(nI_n = (n - 1)I_{n - 2}\\), with \\(I_0 = \\frac{\\pi}{2}\\) and \\(I_1 = 1\\).",
   "Work out the starting values \\(I_0\\) or \\(I_1\\) carefully, and keep exact values throughout."
  ],
  "examples": [
   {
    "q": "With \\(nI_n = (n - 1)I_{n - 2}\\) and \\(I_1 = 1\\), find \\(I_3\\).",
    "steps": [
     "\\(3I_3 = 2I_1 = 2\\), so \\(I_3 = \\frac{2}{3}\\)."
    ]
   }
  ],
  "terms": [
   "reduction formula",
   "integration by parts",
   "recurrence",
   "starting value",
   "definite integral"
  ],
  "examiner": [
   "parts chosen to lower the power",
   "boundary terms evaluated",
   "formula shown as asked",
   "applied the right number of times"
  ],
  "mistake": "Dropping the boundary term \\([uv]\\) or getting its value at a limit wrong.",
  "questions": [
   {
    "q": "\\(I_n = \\displaystyle\\int_0^1 x^ne^x \\, dx\\). (a) Show that \\(I_n = e - nI_{n - 1}\\) for n ≥ 1. (b) Hence find the exact value of \\(I_3\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: by parts with \\(u = x^n\\), \\(\\dfrac{dv}{dx} = e^x\\)",
     "A1: \\(\\left[x^ne^x\\right]_0^1 - n\\displaystyle\\int_0^1 x^{n - 1}e^x \\, dx\\)",
     "A1: \\(I_n = e - nI_{n - 1}\\)",
     "B1: \\(I_0 = e - 1\\)",
     "M1: applies the formula three times",
     "A1: \\(I_3 = 6 - 2e\\)"
    ],
    "ans": "\\(I_3 = 6 - 2e\\)",
    "check": {
     "v": [
      0.5634363430819098
     ],
     "tol": 0.001,
     "hint": "I₃"
    },
    "worked": [
     "\\(I_n = \\left[x^ne^x\\right]_0^1 - \\displaystyle\\int_0^1 nx^{n - 1}e^x \\, dx = e - nI_{n - 1}\\) (the boundary term is 0 at x = 0 for n ≥ 1).",
     "\\(I_0 = \\displaystyle\\int_0^1 e^x \\, dx = e - 1\\).",
     "\\(I_1 = e - (e - 1) = 1\\), \\(I_2 = e - 2\\), \\(I_3 = e - 3(e - 2) = 6 - 2e\\)."
    ]
   },
   {
    "q": "\\(I_n = \\displaystyle\\int_0^{\\pi/2}\\sin^n x \\, dx\\). (a) Show that \\(nI_n = (n - 1)I_{n - 2}\\) for n ≥ 2. (b) Find \\(I_5\\) and \\(I_6\\).",
    "marks": 7,
    "kind": "method",
    "ms": [
     "M1: \\(\\sin^n x = \\sin^{n - 1}x\\sin x\\), by parts",
     "A1: \\(\\left[-\\sin^{n - 1}x\\cos x\\right] + (n - 1)\\displaystyle\\int\\sin^{n - 2}x\\cos^2 x \\, dx\\)",
     "M1: \\(\\cos^2 x = 1 - \\sin^2 x\\)",
     "A1: \\(I_n = (n - 1)I_{n - 2} - (n - 1)I_n\\), so \\(nI_n = (n - 1)I_{n - 2}\\)",
     "B1: \\(I_1 = 1\\), \\(I_0 = \\frac{\\pi}{2}\\)",
     "A1: \\(I_5 = \\frac{8}{15}\\)",
     "A1: \\(I_6 = \\frac{5\\pi}{32}\\)"
    ],
    "ans": "\\(I_5 = \\dfrac{8}{15}\\), \\(I_6 = \\dfrac{5\\pi}{32}\\)",
    "check": {
     "v": [
      0.5333333333333333,
      0.4908738521234052
     ],
     "tol": 0.003,
     "hint": "I₅, then I₆"
    },
    "worked": [
     "\\(I_n = \\left[-\\sin^{n - 1}x\\cos x\\right]_0^{\\pi/2} + \\displaystyle\\int_0^{\\pi/2}(n - 1)\\sin^{n - 2}x\\cos^2 x \\, dx\\). The bracket is 0 at both limits.",
     "\\(\\cos^2 x = 1 - \\sin^2 x\\): \\(I_n = (n - 1)(I_{n - 2} - I_n)\\), so \\(nI_n = (n - 1)I_{n - 2}\\).",
     "\\(I_5 = \\frac{4}{5} \\times \\frac{2}{3} \\times I_1 = \\frac{8}{15}\\).",
     "\\(I_6 = \\frac{5}{6} \\times \\frac{3}{4} \\times \\frac{1}{2} \\times I_0 = \\frac{15}{48} \\times \\frac{\\pi}{2} = \\frac{5\\pi}{32}\\)."
    ]
   }
  ]
 },
 "fm-fp3-int.3": {
  "title": "Arc length and area of a surface of revolution",
  "notes": [
   "Arc length: \\(s = \\displaystyle\\int_a^b \\sqrt{1 + \\left(\\dfrac{dy}{dx}\\right)^2} \\, dx\\), or in parametric form \\(s = \\displaystyle\\int \\sqrt{\\left(\\dfrac{dx}{dt}\\right)^2 + \\left(\\dfrac{dy}{dt}\\right)^2} \\, dt\\).",
   "Surface area when the arc is rotated through 2π about the x-axis: \\(S = 2\\pi\\displaystyle\\int y \\, ds\\), so \\(2\\pi\\int y\\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2} \\, dx\\), or \\(2\\pi\\int y\\sqrt{\\dot{x}^2 + \\dot{y}^2} \\, dt\\).",
   "The square root usually simplifies to a perfect square: for y = cosh x, \\(1 + \\sinh^2 x = \\cosh^2 x\\).",
   "Polar forms are not set in this unit.",
   "Check the limits are for the variable you integrate with respect to."
  ],
  "examples": [
   {
    "q": "Write down the arc length integral for \\(y = x^2\\) from 0 to 1.",
    "steps": [
     "\\(\\displaystyle\\int_0^1 \\sqrt{1 + 4x^2} \\, dx\\)."
    ]
   }
  ],
  "terms": [
   "arc length",
   "surface area",
   "surface of revolution",
   "parametric",
   "perfect square"
  ],
  "examiner": [
   "correct formula with the square root",
   "derivatives squared correctly",
   "simplified to a perfect square",
   "2π and y in the surface area"
  ],
  "mistake": "Leaving out the factor y (or 2π) in the surface area formula.",
  "questions": [
   {
    "q": "Find the length of the arc of \\(y = \\cosh x\\) from x = 0 to x = ln 2.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\displaystyle\\int\\sqrt{1 + \\sinh^2 x} \\, dx\\)",
     "A1: \\(\\displaystyle\\int\\cosh x \\, dx\\)",
     "M1: \\(\\sinh(\\ln 2)\\)",
     "A1: \\(\\frac{3}{4}\\)"
    ],
    "ans": "\\(\\dfrac{3}{4}\\)",
    "check": {
     "v": [
      0.75
     ],
     "hint": "the arc length"
    },
    "worked": [
     "\\(\\dfrac{dy}{dx} = \\sinh x\\), and \\(1 + \\sinh^2 x = \\cosh^2 x\\).",
     "\\(s = \\displaystyle\\int_0^{\\ln 2}\\cosh x \\, dx = \\sinh(\\ln 2) - 0\\).",
     "\\(\\sinh(\\ln 2) = \\dfrac{2 - \\frac{1}{2}}{2} = \\dfrac{3}{4}\\)."
    ]
   },
   {
    "q": "The curve C has parametric equations \\(x = t^2\\), y = 2t, 0 ≤ t ≤ 1. Find the exact area of the surface formed when C is rotated through 2π radians about the x-axis.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: \\(\\dot{x} = 2t\\), \\(\\dot{y} = 2\\)",
     "M1: \\(S = 2\\pi\\displaystyle\\int 2t\\sqrt{4t^2 + 4} \\, dt\\)",
     "A1: \\(8\\pi\\displaystyle\\int_0^1 t\\sqrt{t^2 + 1} \\, dt\\)",
     "M1: integrates to \\(\\frac{1}{3}(t^2 + 1)^{3/2}\\)",
     "M1: uses the limits",
     "A1: \\(\\frac{8\\pi}{3}(2\\sqrt{2} - 1)\\)"
    ],
    "ans": "\\(\\dfrac{8\\pi}{3}(2\\sqrt{2} - 1)\\)",
    "check": {
     "v": [
      15.317795260605171
     ],
     "tol": 0.001,
     "hint": "the surface area"
    },
    "worked": [
     "\\(\\sqrt{\\dot{x}^2 + \\dot{y}^2} = \\sqrt{4t^2 + 4} = 2\\sqrt{t^2 + 1}\\).",
     "\\(S = 2\\pi\\displaystyle\\int_0^1 2t \\times 2\\sqrt{t^2 + 1} \\, dt = 8\\pi\\int_0^1 t\\sqrt{t^2 + 1} \\, dt\\).",
     "\\(= 8\\pi\\left[\\frac{1}{3}(t^2 + 1)^{3/2}\\right]_0^1 = \\frac{8\\pi}{3}\\left(2\\sqrt{2} - 1\\right)\\)."
    ]
   }
  ]
 },
 "fm-fp3-vec.0": {
  "title": "The vector product and the triple scalar product",
  "notes": [
   "The vector product \\(\\mathbf{a} \\times \\mathbf{b}\\) is perpendicular to both a and b, with magnitude \\(|\\mathbf{a}||\\mathbf{b}|\\sin\\theta\\). Work it out with the determinant pattern: \\(\\mathbf{a} \\times \\mathbf{b} = (a_2b_3 - a_3b_2)\\mathbf{i} - (a_1b_3 - a_3b_1)\\mathbf{j} + (a_1b_2 - a_2b_1)\\mathbf{k}\\).",
   "\\(\\mathbf{b} \\times \\mathbf{a} = -\\mathbf{a} \\times \\mathbf{b}\\), and \\(\\mathbf{a} \\times \\mathbf{a} = \\mathbf{0}\\).",
   "Areas: a parallelogram with sides a and b has area \\(|\\mathbf{a} \\times \\mathbf{b}|\\); the triangle is half of that.",
   "The triple scalar product \\(\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})\\) equals the 3 × 3 determinant of the components. Its size is the volume of the parallelepiped; a tetrahedron has one sixth of it.",
   "If \\(\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = 0\\), the three vectors lie in one plane."
  ],
  "examples": [
   {
    "q": "Find \\(\\mathbf{i} \\times \\mathbf{j}\\).",
    "steps": [
     "\\(\\mathbf{k}\\)."
    ]
   }
  ],
  "terms": [
   "vector product",
   "cross product",
   "triple scalar product",
   "area",
   "volume of a tetrahedron"
  ],
  "examiner": [
   "components in the right order",
   "sign of the middle term",
   "half for a triangle",
   "one sixth for a tetrahedron"
  ],
  "mistake": "Getting the sign of the j component wrong in the vector product.",
  "questions": [
   {
    "q": "\\(\\mathbf{a} = \\mathbf{i} + 2\\mathbf{j} - \\mathbf{k}\\) and \\(\\mathbf{b} = 3\\mathbf{i} + 2\\mathbf{k}\\). Find \\(\\mathbf{a} \\times \\mathbf{b}\\), and the exact area of the triangle OAB, where A and B have position vectors a and b.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: correct method for the vector product",
     "A1: \\(4\\mathbf{i} - 5\\mathbf{j} - 6\\mathbf{k}\\)",
     "M1: \\(\\frac{1}{2}|\\mathbf{a} \\times \\mathbf{b}|\\)",
     "A1: \\(\\frac{\\sqrt{77}}{2}\\)"
    ],
    "ans": "\\(4\\mathbf{i} - 5\\mathbf{j} - 6\\mathbf{k}\\); \\(\\dfrac{\\sqrt{77}}{2}\\)",
    "check": {
     "v": [
      4,
      -5,
      -6,
      4.387482193696061
     ],
     "tol": 0.003,
     "hint": "the three components, then the area"
    },
    "worked": [
     "\\(\\mathbf{a} \\times \\mathbf{b} = (2 \\times 2 - (-1) \\times 0)\\mathbf{i} - (1 \\times 2 - (-1) \\times 3)\\mathbf{j} + (1 \\times 0 - 2 \\times 3)\\mathbf{k}\\).",
     "\\(= 4\\mathbf{i} - 5\\mathbf{j} - 6\\mathbf{k}\\).",
     "\\(|\\mathbf{a} \\times \\mathbf{b}| = \\sqrt{16 + 25 + 36} = \\sqrt{77}\\), so the area is \\(\\frac{\\sqrt{77}}{2}\\)."
    ]
   },
   {
    "q": "Find the volume of the tetrahedron with vertices O, A(1, 2, −1), B(3, 0, 2) and C(2, 1, 4).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\mathbf{b} \\times \\mathbf{c}\\)",
     "A1: \\(-2\\mathbf{i} - 8\\mathbf{j} + 3\\mathbf{k}\\)",
     "M1: \\(\\frac{1}{6}|\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})|\\)",
     "A1: \\(\\frac{7}{2}\\)"
    ],
    "ans": "\\(\\dfrac{7}{2}\\)",
    "check": {
     "v": [
      3.5
     ],
     "hint": "the volume"
    },
    "worked": [
     "\\(\\mathbf{b} \\times \\mathbf{c} = (0 \\times 4 - 2 \\times 1)\\mathbf{i} - (3 \\times 4 - 2 \\times 2)\\mathbf{j} + (3 \\times 1 - 0 \\times 2)\\mathbf{k} = -2\\mathbf{i} - 8\\mathbf{j} + 3\\mathbf{k}\\).",
     "\\(\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = -2 - 16 - 3 = -21\\).",
     "Volume \\(= \\frac{1}{6} \\times 21 = \\frac{7}{2}\\)."
    ]
   }
  ]
 },
 "fm-fp3-vec.1": {
  "title": "Equations of lines and planes",
  "notes": [
   "A line through a with direction b: \\(\\mathbf{r} = \\mathbf{a} + \\lambda\\mathbf{b}\\), or equivalently \\((\\mathbf{r} - \\mathbf{a}) \\times \\mathbf{b} = \\mathbf{0}\\). Cartesian form: \\(\\dfrac{x - a_1}{b_1} = \\dfrac{y - a_2}{b_2} = \\dfrac{z - a_3}{b_3}\\).",
   "A plane through a containing directions b and c: \\(\\mathbf{r} = \\mathbf{a} + s\\mathbf{b} + t\\mathbf{c}\\).",
   "Scalar product form: \\(\\mathbf{r} \\cdot \\mathbf{n} = p\\), where n is a normal vector and \\(p = \\mathbf{a} \\cdot \\mathbf{n}\\). Cartesian form: \\(n_1x + n_2y + n_3z = p\\).",
   "Get a normal from two directions in the plane: \\(\\mathbf{n} = \\mathbf{b} \\times \\mathbf{c}\\). For three points A, B, C use \\(\\overrightarrow{AB} \\times \\overrightarrow{AC}\\).",
   "Where a line meets a plane: substitute the general point of the line into the plane's equation and solve for λ."
  ],
  "examples": [
   {
    "q": "Write \\(\\mathbf{r} \\cdot (2\\mathbf{i} - \\mathbf{j} + 3\\mathbf{k}) = 5\\) in Cartesian form.",
    "steps": [
     "2x − y + 3z = 5."
    ]
   }
  ],
  "terms": [
   "vector equation",
   "Cartesian equation",
   "normal vector",
   "scalar product form",
   "parametric form"
  ],
  "examiner": [
   "normal from a vector product",
   "p from a known point",
   "general point of the line substituted",
   "final coordinates"
  ],
  "mistake": "Using a position vector instead of a direction vector when forming the normal.",
  "questions": [
   {
    "q": "Find a Cartesian equation of the plane through A(1, 0, 2), B(3, 1, 0) and C(2, −1, 1), in the form ax + by + cz = d.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: two direction vectors, \\(\\overrightarrow{AB} = (2, 1, -2)\\) and \\(\\overrightarrow{AC} = (1, -1, -1)\\)",
     "M1: vector product",
     "A1: normal \\((-3, 0, -3)\\), or (1, 0, 1)",
     "M1: d from a point",
     "A1: x + z = 3"
    ],
    "ans": "x + z = 3",
    "check": {
     "v": [
      1,
      0,
      1,
      3
     ],
     "hint": "a, b, c, d in ax + by + cz = d, with a = 1"
    },
    "worked": [
     "\\(\\overrightarrow{AB} = (2, 1, -2)\\), \\(\\overrightarrow{AC} = (1, -1, -1)\\).",
     "\\(\\overrightarrow{AB} \\times \\overrightarrow{AC} = (1 \\times (-1) - (-2)(-1), -[2 \\times (-1) - (-2)(1)], 2 \\times (-1) - 1 \\times 1) = (-3, 0, -3)\\).",
     "Use n = (1, 0, 1). At A: 1 + 2 = 3, so the plane is x + z = 3.",
     "Check: B gives 3 + 0 = 3 and C gives 2 + 1 = 3."
    ]
   },
   {
    "q": "The line l has equation \\((\\mathbf{r} - (\\mathbf{i} + 2\\mathbf{j} + 3\\mathbf{k})) \\times (2\\mathbf{i} - \\mathbf{j} + \\mathbf{k}) = \\mathbf{0}\\). Write l in Cartesian form, and find where it meets the plane x + z = 3.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(\\dfrac{x - 1}{2} = \\dfrac{y - 2}{-1} = \\dfrac{z - 3}{1}\\)",
     "M1: general point \\((1 + 2\\lambda, 2 - \\lambda, 3 + \\lambda)\\)",
     "M1: substitutes into x + z = 3",
     "A1: \\(\\lambda = -\\frac{1}{3}\\)",
     "A1: \\(\\left(\\frac{1}{3}, \\frac{7}{3}, \\frac{8}{3}\\right)\\)"
    ],
    "ans": "\\(\\left(\\frac{1}{3}, \\frac{7}{3}, \\frac{8}{3}\\right)\\)",
    "check": {
     "v": [
      0.3333333333333333,
      2.3333333333333335,
      2.6666666666666665
     ],
     "tol": 0.003,
     "hint": "the coordinates"
    },
    "worked": [
     "The line passes through (1, 2, 3) with direction (2, −1, 1): \\(\\dfrac{x - 1}{2} = \\dfrac{y - 2}{-1} = \\dfrac{z - 3}{1}\\).",
     "General point \\((1 + 2\\lambda, 2 - \\lambda, 3 + \\lambda)\\).",
     "\\(1 + 2\\lambda + 3 + \\lambda = 3\\), so \\(3\\lambda = -1\\) and \\(\\lambda = -\\frac{1}{3}\\).",
     "Point: \\(\\left(\\frac{1}{3}, \\frac{7}{3}, \\frac{8}{3}\\right)\\)."
    ]
   }
  ]
 },
 "fm-fp3-vec.2": {
  "title": "Distances, angles and intersections in three dimensions",
  "notes": [
   "Distance from the point \\((x_1, y_1, z_1)\\) to the plane \\(n_1x + n_2y + n_3z = d\\): \\(\\dfrac{|n_1x_1 + n_2y_1 + n_3z_1 - d|}{\\sqrt{n_1^2 + n_2^2 + n_3^2}}\\).",
   "Angle θ between a line (direction d) and a plane (normal n): \\(\\sin\\theta = \\dfrac{|\\mathbf{d} \\cdot \\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}\\). Between two planes: use the angle between the normals, with cos.",
   "Line of intersection of two planes: its direction is \\(\\mathbf{n}_1 \\times \\mathbf{n}_2\\). Find one point on it by setting one coordinate (for example z = 0) and solving the two plane equations.",
   "Shortest distance between skew lines \\(\\mathbf{r} = \\mathbf{a} + \\lambda\\mathbf{b}\\) and \\(\\mathbf{r} = \\mathbf{c} + \\mu\\mathbf{d}\\): \\(\\dfrac{|(\\mathbf{c} - \\mathbf{a}) \\cdot (\\mathbf{b} \\times \\mathbf{d})|}{|\\mathbf{b} \\times \\mathbf{d}|}\\). If this is 0 the lines meet.",
   "Draw a quick sketch to see which vectors you need."
  ],
  "examples": [
   {
    "q": "Find the distance from O to the plane 2x + y − 2z = 6.",
    "steps": [
     "\\(\\dfrac{|0 - 6|}{\\sqrt{4 + 1 + 4}} = 2\\)."
    ]
   }
  ],
  "terms": [
   "perpendicular distance",
   "skew lines",
   "angle between a line and a plane",
   "line of intersection",
   "common perpendicular"
  ],
  "examiner": [
   "sin for a line and a plane",
   "modulus in distance formulae",
   "normal of the right size",
   "common perpendicular from b × d"
  ],
  "mistake": "Using cos instead of sin for the angle between a line and a plane, which gives the angle with the normal.",
  "questions": [
   {
    "q": "The plane Π has equation 2x − y + 2z = 3. (a) Find the distance from P(2, 1, 5) to Π. (b) Find the acute angle between Π and the line with direction \\(\\mathbf{i} + \\mathbf{j}\\), in degrees to 1 decimal place.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{|4 - 1 + 10 - 3|}{3}\\)",
     "A1: \\(\\frac{10}{3}\\)",
     "M1: \\(\\sin\\theta = \\dfrac{|(1, 1, 0) \\cdot (2, -1, 2)|}{\\sqrt{2} \\times 3}\\)",
     "A1: \\(\\sin\\theta = \\frac{1}{3\\sqrt{2}}\\)",
     "A1: 13.6°"
    ],
    "ans": "(a) \\(\\frac{10}{3}\\) (b) 13.6°",
    "check": {
     "v": [
      3.3333333333333335,
      13.633
     ],
     "tol": 0.003,
     "hint": "the distance, then the angle in degrees"
    },
    "worked": [
     "(a) \\(\\dfrac{|2(2) - 1 + 2(5) - 3|}{\\sqrt{4 + 1 + 4}} = \\dfrac{10}{3}\\).",
     "(b) \\((1, 1, 0) \\cdot (2, -1, 2) = 1\\), \\(|\\mathbf{d}| = \\sqrt{2}\\), \\(|\\mathbf{n}| = 3\\).",
     "\\(\\sin\\theta = \\dfrac{1}{3\\sqrt{2}}\\), so θ = 13.6°."
    ]
   },
   {
    "q": "Find the shortest distance between the lines \\(\\mathbf{r} = \\mathbf{i} + \\lambda(\\mathbf{i} + \\mathbf{j})\\) and \\(\\mathbf{r} = \\mathbf{j} + 3\\mathbf{k} + \\mu(\\mathbf{j} + \\mathbf{k})\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\mathbf{b} \\times \\mathbf{d}\\)",
     "A1: \\(\\mathbf{i} - \\mathbf{j} + \\mathbf{k}\\)",
     "M1: \\(\\mathbf{c} - \\mathbf{a} = -\\mathbf{i} + \\mathbf{j} + 3\\mathbf{k}\\)",
     "M1: \\(\\dfrac{|(\\mathbf{c} - \\mathbf{a}) \\cdot \\mathbf{n}|}{|\\mathbf{n}|}\\)",
     "A1: \\(\\frac{1}{\\sqrt{3}}\\)"
    ],
    "ans": "\\(\\dfrac{1}{\\sqrt{3}} = \\dfrac{\\sqrt{3}}{3}\\)",
    "check": {
     "v": [
      0.5773502691896258
     ],
     "tol": 0.003,
     "hint": "the shortest distance"
    },
    "worked": [
     "\\((1, 1, 0) \\times (0, 1, 1) = (1 \\times 1 - 0 \\times 1, -(1 \\times 1 - 0 \\times 0), 1 \\times 1 - 1 \\times 0) = (1, -1, 1)\\).",
     "\\(\\mathbf{c} - \\mathbf{a} = (0, 1, 3) - (1, 0, 0) = (-1, 1, 3)\\).",
     "\\((-1, 1, 3) \\cdot (1, -1, 1) = -1 - 1 + 3 = 1\\).",
     "Distance \\(= \\dfrac{1}{\\sqrt{3}}\\)."
    ]
   }
  ]
 },
 "fm-fp3-mat.0": {
  "title": "3 × 3 matrices: transformations, transposes, determinants and inverses",
  "notes": [
   "A 3 × 3 matrix represents a linear transformation of space. The columns are the images of i, j and k. AB means B first, then A.",
   "Transpose: swap rows and columns. \\((\\mathbf{AB})^T = \\mathbf{B}^T\\mathbf{A}^T\\).",
   "Determinant by expanding along the top row: \\(\\det\\mathbf{A} = a\\begin{vmatrix} e & f \\\\ h & i\\end{vmatrix} - b\\begin{vmatrix} d & f \\\\ g & i\\end{vmatrix} + c\\begin{vmatrix} d & e \\\\ g & h\\end{vmatrix}\\). The matrix is singular if det A = 0.",
   "Inverse: find the matrix of minors, apply the sign pattern (+ − + ...) to get cofactors, transpose to get the adjugate, then divide by det A. Check that \\(\\mathbf{AA}^{-1} = \\mathbf{I}\\).",
   "\\((\\mathbf{AB})^{-1} = \\mathbf{B}^{-1}\\mathbf{A}^{-1}\\). The inverse of a transformation undoes it."
  ],
  "examples": [
   {
    "q": "What is the determinant of the identity matrix?",
    "steps": [
     "1: it leaves volumes unchanged."
    ]
   }
  ],
  "terms": [
   "determinant",
   "cofactor",
   "adjugate",
   "transpose",
   "singular"
  ],
  "examiner": [
   "determinant expanded with correct signs",
   "cofactors with the sign pattern",
   "transposed before dividing",
   "inverse checked"
  ],
  "mistake": "Forgetting to transpose the matrix of cofactors.",
  "questions": [
   {
    "q": "\\(\\mathbf{A} = \\begin{pmatrix}1 & 2 & 0\\\\0 & 1 & k\\\\2 & 0 & 1\\end{pmatrix}\\). (a) Find det A in terms of k, and the value of k for which A is singular. (b) Find \\(\\mathbf{A}^{-1}\\) when k = 1.",
    "marks": 7,
    "kind": "method",
    "ms": [
     "M1: expands the determinant",
     "A1: \\(\\det\\mathbf{A} = 1 + 4k\\)",
     "A1: \\(k = -\\frac{1}{4}\\)",
     "M1: matrix of minors or cofactors",
     "M1: transposes and divides by det A = 5",
     "A1: at least six correct entries",
     "A1: \\(\\frac{1}{5}\\begin{pmatrix}1 & -2 & 2\\\\2 & 1 & -1\\\\-2 & 4 & 1\\end{pmatrix}\\)"
    ],
    "ans": "\\(1 + 4k\\); \\(k = -\\frac{1}{4}\\); \\(\\mathbf{A}^{-1} = \\frac{1}{5}\\begin{pmatrix}1 & -2 & 2\\\\2 & 1 & -1\\\\-2 & 4 & 1\\end{pmatrix}\\)",
    "check": {
     "v": [
      -0.25,
      5
     ],
     "hint": "k, then det A when k = 1"
    },
    "worked": [
     "\\(\\det\\mathbf{A} = 1(1 - 0) - 2(0 - 2k) + 0 = 1 + 4k\\). Singular when \\(k = -\\frac{1}{4}\\).",
     "With k = 1, det A = 5. Cofactors: \\(\\begin{pmatrix}1 & 2 & -2\\\\-2 & 1 & 4\\\\2 & -1 & 1\\end{pmatrix}\\).",
     "Transpose and divide by 5: \\(\\mathbf{A}^{-1} = \\frac{1}{5}\\begin{pmatrix}1 & -2 & 2\\\\2 & 1 & -1\\\\-2 & 4 & 1\\end{pmatrix}\\).",
     "Check: the first row of A times the first column gives \\(\\frac{1}{5}(1 + 4 + 0) = 1\\)."
    ]
   },
   {
    "q": "T is the rotation through 90° anticlockwise about the z-axis (looking down from positive z). Write down its matrix, find the image of (2, 3, 4), and state det T.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: images of i and j are j and −i; k is fixed",
     "A1: \\(\\begin{pmatrix}0 & -1 & 0\\\\1 & 0 & 0\\\\0 & 0 & 1\\end{pmatrix}\\)",
     "A1: (−3, 2, 4)",
     "B1: det T = 1"
    ],
    "ans": "(−3, 2, 4); det T = 1",
    "check": {
     "v": [
      -3,
      2,
      4,
      1
     ],
     "hint": "the image coordinates, then det T"
    },
    "worked": [
     "i ↦ j, j ↦ −i, k ↦ k, so \\(\\mathbf{T} = \\begin{pmatrix}0 & -1 & 0\\\\1 & 0 & 0\\\\0 & 0 & 1\\end{pmatrix}\\).",
     "\\(\\mathbf{T}\\begin{pmatrix}2\\\\3\\\\4\\end{pmatrix} = \\begin{pmatrix}-3\\\\2\\\\4\\end{pmatrix}\\).",
     "A rotation keeps volumes and orientation: det T = 1."
    ]
   }
  ]
 },
 "fm-fp3-mat.1": {
  "title": "Eigenvalues and eigenvectors",
  "notes": [
   "x is an eigenvector of A with eigenvalue λ if \\(\\mathbf{Ax} = \\lambda\\mathbf{x}\\) and x ≠ 0. The transformation only stretches it along its own line.",
   "Eigenvalues solve the characteristic equation \\(\\det(\\mathbf{A} - \\lambda\\mathbf{I}) = 0\\): a quadratic for 2 × 2, a cubic for 3 × 3.",
   "For each λ, solve \\((\\mathbf{A} - \\lambda\\mathbf{I})\\mathbf{x} = \\mathbf{0}\\). The equations are dependent, so set one component to a convenient value. For 3 × 3, the vector product of two rows of \\(\\mathbf{A} - \\lambda\\mathbf{I}\\) gives the eigenvector quickly.",
   "A normalised eigenvector has length 1: divide by its magnitude.",
   "To verify a given eigenvector, multiply it by A and check you get a multiple of it."
  ],
  "examples": [
   {
    "q": "Is \\(\\begin{pmatrix}1\\\\1\\end{pmatrix}\\) an eigenvector of \\(\\begin{pmatrix}4 & 1\\\\2 & 3\\end{pmatrix}\\)?",
    "steps": [
     "\\(\\begin{pmatrix}4 & 1\\\\2 & 3\\end{pmatrix}\\begin{pmatrix}1\\\\1\\end{pmatrix} = \\begin{pmatrix}5\\\\5\\end{pmatrix}\\): yes, with eigenvalue 5."
    ]
   }
  ],
  "terms": [
   "eigenvalue",
   "eigenvector",
   "characteristic equation",
   "normalised",
   "invariant line"
  ],
  "examiner": [
   "characteristic equation formed correctly",
   "all eigenvalues",
   "eigenvector for each",
   "normalised where asked"
  ],
  "mistake": "Giving the zero vector as an eigenvector, or stopping after one eigenvalue of a cubic.",
  "questions": [
   {
    "q": "Find the eigenvalues of \\(\\mathbf{A} = \\begin{pmatrix}4 & 1\\\\2 & 3\\end{pmatrix}\\) and a corresponding eigenvector for each.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\((4 - \\lambda)(3 - \\lambda) - 2 = 0\\)",
     "A1: \\(\\lambda^2 - 7\\lambda + 10 = 0\\)",
     "A1: λ = 2 and λ = 5",
     "M1: solves \\((\\mathbf{A} - \\lambda\\mathbf{I})\\mathbf{x} = \\mathbf{0}\\)",
     "A1: \\(\\begin{pmatrix}1\\\\-2\\end{pmatrix}\\) for 2 and \\(\\begin{pmatrix}1\\\\1\\end{pmatrix}\\) for 5"
    ],
    "ans": "λ = 2 with \\(\\begin{pmatrix}1\\\\-2\\end{pmatrix}\\); λ = 5 with \\(\\begin{pmatrix}1\\\\1\\end{pmatrix}\\)",
    "check": {
     "v": [
      2,
      5
     ],
     "hint": "both eigenvalues"
    },
    "worked": [
     "\\(\\det(\\mathbf{A} - \\lambda\\mathbf{I}) = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5)\\).",
     "λ = 2: 2x + y = 0, so \\(\\begin{pmatrix}1\\\\-2\\end{pmatrix}\\).",
     "λ = 5: −x + y = 0, so \\(\\begin{pmatrix}1\\\\1\\end{pmatrix}\\)."
    ]
   },
   {
    "q": "\\(\\mathbf{A} = \\begin{pmatrix}4 & 0 & 2\\\\0 & 1 & 0\\\\2 & 0 & 1\\end{pmatrix}\\). (a) Show that 5 is an eigenvalue of A and find a corresponding eigenvector. (b) Find the other two eigenvalues.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\det(\\mathbf{A} - \\lambda\\mathbf{I}) = (1 - \\lambda)\\left[(4 - \\lambda)(1 - \\lambda) - 4\\right]\\)",
     "A1: \\((1 - \\lambda)(\\lambda^2 - 5\\lambda)\\)",
     "A1: λ = 5 is a root",
     "M1: solves \\((\\mathbf{A} - 5\\mathbf{I})\\mathbf{x} = \\mathbf{0}\\)",
     "A1: \\(\\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix}\\)",
     "A1: λ = 0 and λ = 1"
    ],
    "ans": "\\(\\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix}\\); eigenvalues 0, 1 and 5",
    "check": {
     "v": [
      0,
      1,
      5
     ],
     "hint": "all three eigenvalues"
    },
    "worked": [
     "Expanding along the middle row: \\(\\det(\\mathbf{A} - \\lambda\\mathbf{I}) = (1 - \\lambda)\\left[(4 - \\lambda)(1 - \\lambda) - 4\\right] = (1 - \\lambda)(\\lambda^2 - 5\\lambda)\\).",
     "\\(= (1 - \\lambda)\\lambda(\\lambda - 5)\\), which is 0 when λ = 5. The other eigenvalues are 0 and 1.",
     "λ = 5: \\(-x + 2z = 0\\) and \\(-4y = 0\\), so \\(\\mathbf{x} = \\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix}\\).",
     "Check: \\(\\mathbf{A}\\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix} = \\begin{pmatrix}10\\\\0\\\\5\\end{pmatrix} = 5\\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix}\\)."
    ]
   }
  ]
 },
 "fm-fp3-mat.2": {
  "title": "Diagonalising symmetric matrices",
  "notes": [
   "A symmetric matrix (\\(\\mathbf{A}^T = \\mathbf{A}\\)) has real eigenvalues, and eigenvectors for different eigenvalues are perpendicular.",
   "Normalise one eigenvector for each eigenvalue and use them as the columns of P. Then P is orthogonal: \\(\\mathbf{P}^T = \\mathbf{P}^{-1}\\).",
   "\\(\\mathbf{P}^T\\mathbf{AP} = \\mathbf{D}\\), the diagonal matrix of eigenvalues, in the same order as the columns of P.",
   "Check perpendicularity with scalar products: each pair of columns of P should give 0.",
   "The order of the eigenvalues in D must match the order of the eigenvectors in P."
  ],
  "examples": [
   {
    "q": "Normalise \\(\\begin{pmatrix}2\\\\1\\end{pmatrix}\\).",
    "steps": [
     "Length \\(\\sqrt{5}\\): \\(\\dfrac{1}{\\sqrt{5}}\\begin{pmatrix}2\\\\1\\end{pmatrix}\\)."
    ]
   }
  ],
  "terms": [
   "symmetric matrix",
   "orthogonal matrix",
   "diagonal matrix",
   "normalised eigenvector",
   "PᵀAP"
  ],
  "examiner": [
   "eigenvectors normalised",
   "P built from columns in a stated order",
   "D in the matching order",
   "Pᵀ used, not a general inverse"
  ],
  "mistake": "Putting the eigenvalues in D in a different order from the eigenvectors in P.",
  "questions": [
   {
    "q": "\\(\\mathbf{A} = \\begin{pmatrix}2 & 2\\\\2 & -1\\end{pmatrix}\\). Find an orthogonal matrix P and a diagonal matrix D such that \\(\\mathbf{P}^T\\mathbf{AP} = \\mathbf{D}\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\lambda^2 - \\lambda - 6 = 0\\)",
     "A1: λ = 3 and λ = −2",
     "M1: eigenvectors \\(\\begin{pmatrix}2\\\\1\\end{pmatrix}\\) and \\(\\begin{pmatrix}1\\\\-2\\end{pmatrix}\\)",
     "A1: \\(\\mathbf{P} = \\frac{1}{\\sqrt{5}}\\begin{pmatrix}2 & 1\\\\1 & -2\\end{pmatrix}\\)",
     "A1: \\(\\mathbf{D} = \\begin{pmatrix}3 & 0\\\\0 & -2\\end{pmatrix}\\)"
    ],
    "ans": "\\(\\mathbf{P} = \\frac{1}{\\sqrt{5}}\\begin{pmatrix}2 & 1\\\\1 & -2\\end{pmatrix}\\), \\(\\mathbf{D} = \\begin{pmatrix}3 & 0\\\\0 & -2\\end{pmatrix}\\)",
    "check": {
     "v": [
      3,
      -2
     ],
     "hint": "the diagonal entries of D"
    },
    "worked": [
     "\\((2 - \\lambda)(-1 - \\lambda) - 4 = \\lambda^2 - \\lambda - 6 = (\\lambda - 3)(\\lambda + 2)\\).",
     "λ = 3: −x + 2y = 0, so \\(\\begin{pmatrix}2\\\\1\\end{pmatrix}\\). λ = −2: 4x + 2y = 0, so \\(\\begin{pmatrix}1\\\\-2\\end{pmatrix}\\). These are perpendicular.",
     "Normalising: \\(\\mathbf{P} = \\frac{1}{\\sqrt{5}}\\begin{pmatrix}2 & 1\\\\1 & -2\\end{pmatrix}\\), \\(\\mathbf{D} = \\begin{pmatrix}3 & 0\\\\0 & -2\\end{pmatrix}\\)."
    ]
   },
   {
    "q": "\\(\\mathbf{A} = \\begin{pmatrix}4 & 0 & 2\\\\0 & 1 & 0\\\\2 & 0 & 1\\end{pmatrix}\\) has eigenvalues 5, 1 and 0. Find an orthogonal matrix P such that \\(\\mathbf{P}^T\\mathbf{AP} = \\text{diag}(5, 1, 0)\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: eigenvector for 5: \\(\\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix}\\)",
     "M1: eigenvector for 1: \\(\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}\\)",
     "A1: eigenvector for 0: \\(\\begin{pmatrix}1\\\\0\\\\-2\\end{pmatrix}\\)",
     "M1: normalises each",
     "A1: P with columns in the order 5, 1, 0",
     "A1: checks perpendicularity, or \\(\\mathbf{P}^T\\mathbf{AP}\\)"
    ],
    "ans": "\\(\\mathbf{P} = \\begin{pmatrix}\\frac{2}{\\sqrt{5}} & 0 & \\frac{1}{\\sqrt{5}}\\\\0 & 1 & 0\\\\\\frac{1}{\\sqrt{5}} & 0 & -\\frac{2}{\\sqrt{5}}\\end{pmatrix}\\)",
    "worked": [
     "λ = 5: \\(\\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix}\\) (from the previous lesson). λ = 1: \\((\\mathbf{A} - \\mathbf{I})\\mathbf{x} = \\mathbf{0}\\) gives 3x + 2z = 0 and 2x = 0, so \\(\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}\\).",
     "λ = 0: 4x + 2z = 0 and y = 0, so \\(\\begin{pmatrix}1\\\\0\\\\-2\\end{pmatrix}\\).",
     "Each pair has scalar product 0. Lengths \\(\\sqrt{5}\\), 1, \\(\\sqrt{5}\\).",
     "\\(\\mathbf{P} = \\begin{pmatrix}\\frac{2}{\\sqrt{5}} & 0 & \\frac{1}{\\sqrt{5}}\\\\0 & 1 & 0\\\\\\frac{1}{\\sqrt{5}} & 0 & -\\frac{2}{\\sqrt{5}}\\end{pmatrix}\\), and \\(\\mathbf{P}^T\\mathbf{AP} = \\text{diag}(5, 1, 0)\\)."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "fm-fp3-hyp.0": [
  "Which identity is correct?",
  [
   "\\(\\cosh^2 x - \\sinh^2 x \\equiv 1\\)",
   "\\(\\cosh^2 x + \\sinh^2 x \\equiv 1\\)",
   "\\(\\sinh^2 x - \\cosh^2 x \\equiv 1\\)",
   "\\(\\cosh 2x \\equiv 1 - 2\\sinh^2 x\\)"
  ],
  0,
  "From the definitions, \\(\\cosh^2 x - \\sinh^2 x = \\frac{1}{4}\\left[(e^x + e^{-x})^2 - (e^x - e^{-x})^2\\right] = \\frac{1}{4} \\times 4 = 1\\)."
 ],
 "fm-fp3-hyp.1": [
  "For which values of x is artanh x defined?",
  [
   "\\(-1 < x < 1\\)",
   "x ≥ 1",
   "all real x",
   "x > 0"
  ],
  0,
  "tanh x takes every value strictly between −1 and 1 and no others, so its inverse is defined only for −1 < x < 1."
 ],
 "fm-fp3-con.0": [
  "Which parametric form gives only the right-hand branch of \\(\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1\\)?",
  [
   "\\((a\\cosh t, b\\sinh t)\\)",
   "\\((a\\sec t, b\\tan t)\\)",
   "\\((a\\cos t, b\\sin t)\\)",
   "\\((at^2, 2at)\\)"
  ],
  0,
  "cosh t ≥ 1 for every t, so \\(x = a\\cosh t \\geq a\\): only the right-hand branch. The sec form covers both branches."
 ],
 "fm-fp3-con.1": [
  "For an ellipse, which relation links a, b and e?",
  [
   "\\(b^2 = a^2(1 - e^2)\\)",
   "\\(b^2 = a^2(e^2 - 1)\\)",
   "\\(a^2 = b^2(1 - e^2)\\)",
   "\\(b = ae\\)"
  ],
  0,
  "For an ellipse e < 1 and b < a, so \\(b^2 = a^2(1 - e^2)\\). The hyperbola has \\(b^2 = a^2(e^2 - 1)\\)."
 ],
 "fm-fp3-con.2": [
  "y = mx + c is a tangent to \\(\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1\\) when:",
  [
   "\\(c^2 = a^2m^2 + b^2\\)",
   "\\(c^2 = a^2m^2 - b^2\\)",
   "\\(c = am + b\\)",
   "\\(c^2 = a^2 + b^2m^2\\)"
  ],
  0,
  "Substituting the line into the ellipse gives a quadratic in x. Setting its discriminant to zero (one point of contact) gives \\(c^2 = a^2m^2 + b^2\\)."
 ],
 "fm-fp3-dif.0": [
  "What is \\(\\dfrac{d}{dx}\\cosh x\\)?",
  [
   "\\(\\sinh x\\)",
   "\\(-\\sinh x\\)",
   "\\(\\cosh x\\)",
   "\\(\\text{sech}^2 x\\)"
  ],
  0,
  "\\(\\dfrac{d}{dx}\\dfrac{e^x + e^{-x}}{2} = \\dfrac{e^x - e^{-x}}{2} = \\sinh x\\). Unlike cos, there is no minus sign."
 ],
 "fm-fp3-dif.1": [
  "What is \\(\\dfrac{d}{dx}\\text{arsinh}\\,x\\)?",
  [
   "\\(\\dfrac{1}{\\sqrt{x^2 + 1}}\\)",
   "\\(\\dfrac{1}{\\sqrt{x^2 - 1}}\\)",
   "\\(\\dfrac{1}{\\sqrt{1 - x^2}}\\)",
   "\\(\\dfrac{1}{1 + x^2}\\)"
  ],
  0,
  "If x = sinh y then \\(\\dfrac{dx}{dy} = \\cosh y = \\sqrt{1 + x^2}\\), so \\(\\dfrac{dy}{dx} = \\dfrac{1}{\\sqrt{x^2 + 1}}\\)."
 ],
 "fm-fp3-int.0": [
  "What is \\(\\int\\cosh x \\, dx\\)?",
  [
   "\\(\\sinh x + c\\)",
   "\\(-\\sinh x + c\\)",
   "\\(\\cosh x + c\\)",
   "\\(\\tanh x + c\\)"
  ],
  0,
  "\\(\\dfrac{d}{dx}\\sinh x = \\cosh x\\), so \\(\\int\\cosh x \\, dx = \\sinh x + c\\), with no minus sign."
 ],
 "fm-fp3-int.1": [
  "What is \\(\\int\\dfrac{1}{\\sqrt{x^2 + 16}} \\, dx\\)?",
  [
   "\\(\\text{arsinh}\\,\\dfrac{x}{4} + c\\)",
   "\\(\\text{arcosh}\\,\\dfrac{x}{4} + c\\)",
   "\\(\\arcsin\\dfrac{x}{4} + c\\)",
   "\\(\\dfrac{1}{4}\\arctan\\dfrac{x}{4} + c\\)"
  ],
  0,
  "A sum of squares under a square root gives arsinh: \\(\\int\\dfrac{1}{\\sqrt{a^2 + x^2}} \\, dx = \\text{arsinh}\\,\\dfrac{x}{a} + c\\), here with a = 4."
 ],
 "fm-fp3-int.2": [
  "Which technique is usually used to derive a reduction formula?",
  [
   "Integration by parts",
   "Partial fractions",
   "The trapezium rule",
   "Differentiating under the integral"
  ],
  0,
  "Integration by parts turns \\(\\int x^ne^x\\) or \\(\\int\\sin^n x\\) into an expression with a lower power, which is the link between \\(I_n\\) and \\(I_{n - 1}\\) or \\(I_{n - 2}\\)."
 ],
 "fm-fp3-int.3": [
  "Which integral gives the arc length of y = f(x) from a to b?",
  [
   "\\(\\displaystyle\\int_a^b \\sqrt{1 + \\left(\\dfrac{dy}{dx}\\right)^2} \\, dx\\)",
   "\\(\\displaystyle\\int_a^b \\left(1 + \\dfrac{dy}{dx}\\right) dx\\)",
   "\\(\\displaystyle\\int_a^b y \\, dx\\)",
   "\\(\\pi\\displaystyle\\int_a^b y^2 \\, dx\\)"
  ],
  0,
  "A small piece of curve has length \\(\\sqrt{\\delta x^2 + \\delta y^2} = \\sqrt{1 + (\\delta y/\\delta x)^2}\\,\\delta x\\); adding the pieces gives the integral."
 ],
 "fm-fp3-vec.0": [
  "What does \\(|\\mathbf{a} \\times \\mathbf{b}|\\) give?",
  [
   "The area of the parallelogram with sides a and b",
   "The volume of a parallelepiped",
   "\\(|\\mathbf{a}||\\mathbf{b}|\\cos\\theta\\)",
   "The angle between a and b"
  ],
  0,
  "\\(|\\mathbf{a} \\times \\mathbf{b}| = |\\mathbf{a}||\\mathbf{b}|\\sin\\theta\\), which is base × height for the parallelogram on a and b."
 ],
 "fm-fp3-vec.1": [
  "What does \\((\\mathbf{r} - \\mathbf{a}) \\times \\mathbf{b} = \\mathbf{0}\\) describe?",
  [
   "The line through a with direction b",
   "The plane through a with normal b",
   "A sphere centre a",
   "The plane containing a and b"
  ],
  0,
  "The cross product is zero exactly when \\(\\mathbf{r} - \\mathbf{a}\\) is parallel to b, so r lies on the line through a in direction b."
 ],
 "fm-fp3-vec.2": [
  "For the angle θ between a line with direction d and a plane with normal n, which is right?",
  [
   "\\(\\sin\\theta = \\dfrac{|\\mathbf{d} \\cdot \\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}\\)",
   "\\(\\cos\\theta = \\dfrac{|\\mathbf{d} \\cdot \\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}\\)",
   "\\(\\tan\\theta = \\dfrac{|\\mathbf{d} \\cdot \\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}\\)",
   "\\(\\sin\\theta = |\\mathbf{d} \\times \\mathbf{n}|\\)"
  ],
  0,
  "The scalar product gives the angle with the normal, which is 90° minus the angle with the plane, so cos becomes sin."
 ],
 "fm-fp3-mat.0": [
  "Which is equal to \\((\\mathbf{AB})^T\\)?",
  [
   "\\(\\mathbf{B}^T\\mathbf{A}^T\\)",
   "\\(\\mathbf{A}^T\\mathbf{B}^T\\)",
   "\\(\\mathbf{AB}\\)",
   "\\(\\mathbf{BA}\\)"
  ],
  0,
  "Transposing reverses the order of a product, just as inverting does: \\((\\mathbf{AB})^T = \\mathbf{B}^T\\mathbf{A}^T\\)."
 ],
 "fm-fp3-mat.1": [
  "How are the eigenvalues of A found?",
  [
   "Solve \\(\\det(\\mathbf{A} - \\lambda\\mathbf{I}) = 0\\)",
   "Solve \\(\\mathbf{A} - \\lambda = 0\\)",
   "Find \\(\\mathbf{A}^{-1}\\)",
   "Solve \\(\\det\\mathbf{A} = \\lambda\\)"
  ],
  0,
  "\\(\\mathbf{Ax} = \\lambda\\mathbf{x}\\) with x ≠ 0 means \\((\\mathbf{A} - \\lambda\\mathbf{I})\\mathbf{x} = \\mathbf{0}\\) has a non-zero solution, which needs \\(\\det(\\mathbf{A} - \\lambda\\mathbf{I}) = 0\\)."
 ],
 "fm-fp3-mat.2": [
  "If P is an orthogonal matrix, what is \\(\\mathbf{P}^{-1}\\)?",
  [
   "\\(\\mathbf{P}^T\\)",
   "\\(\\mathbf{P}\\)",
   "\\(-\\mathbf{P}\\)",
   "\\(\\dfrac{1}{\\det\\mathbf{P}}\\mathbf{P}\\)"
  ],
  0,
  "The columns of an orthogonal matrix are perpendicular unit vectors, so \\(\\mathbf{P}^T\\mathbf{P} = \\mathbf{I}\\) and \\(\\mathbf{P}^{-1} = \\mathbf{P}^T\\)."
 ]
});
