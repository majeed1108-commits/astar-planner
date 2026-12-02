/* LESSONS: Mathematics P1. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ma-p1-alg.0": {
  "title": "Laws of indices",
  "notes": [
   "Multiply: add the powers, \\(a^m \\times a^n = a^{m+n}\\). Divide: subtract them, \\(a^m \\div a^n = a^{m-n}\\). Power of a power: multiply, \\((a^m)^n = a^{mn}\\).",
   "\\(a^0 = 1\\) and a negative power means a reciprocal: \\(a^{-n} = \\frac{1}{a^n}\\).",
   "A fractional power is a root: \\(a^{\\frac{1}{n}} = \\sqrt[n]{a}\\) and \\(a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m\\). Take the root first to keep the numbers small: \\(8^{\\frac{2}{3}} = 2^2 = 4\\).",
   "To solve an equation with powers, write both sides as powers of the same base (\\(8 = 2^3\\), \\(\\sqrt{2} = 2^{\\frac{1}{2}}\\)) and then equate the powers.",
   "A hidden quadratic: \\(2^{2x} = (2^x)^2\\), so an equation in \\(2^{2x}\\) and \\(2^x\\) becomes a quadratic in \\(y = 2^x\\). Every valid root must be checked: \\(2^x\\) can never be negative.",
   "Before differentiating or integrating, rewrite roots and fractions as single powers of x: \\(\\frac{3}{\\sqrt{x}} = 3x^{-\\frac{1}{2}}\\)."
  ],
  "examples": [
   {
    "q": "Simplify \\(\\dfrac{(2x^3)^2}{4\\sqrt{x}}\\), giving your answer as a single power of x.",
    "steps": [
     "\\((2x^3)^2 = 4x^6\\): square the 2 as well as the power.",
     "\\(4\\sqrt{x} = 4x^{\\frac{1}{2}}\\).",
     "\\(\\dfrac{4x^6}{4x^{\\frac{1}{2}}} = x^{6-\\frac{1}{2}} = x^{\\frac{11}{2}}\\)."
    ]
   }
  ],
  "terms": [
   "index",
   "power",
   "reciprocal",
   "root",
   "base",
   "hidden quadratic"
  ],
  "examiner": [
   "write both sides as powers of the same base",
   "equate the powers",
   "let \\(y = 2^x\\)",
   "\\(2^x > 0\\), so reject the negative value",
   "show each step when the paper says 'show all your working'"
  ],
  "mistake": "Forgetting to apply the outside power to the number as well: \\((2x^3)^2\\) is \\(4x^6\\), not \\(2x^6\\). Examiners also see 16 written as a power of 4 when the question works in powers of 2.",
  "questions": [
   {
    "q": "Find the exact value of \\(27^{-\\frac{2}{3}}\\).",
    "marks": 2,
    "kind": "method",
    "ms": [
     "M1: \\(27^{\\frac{1}{3}} = 3\\) or \\(27^{\\frac{2}{3}} = 9\\), or the reciprocal used correctly",
     "A1: \\(\\frac{1}{9}\\)"
    ],
    "ans": "\\(\\frac{1}{9}\\)",
    "check": {
     "v": [
      0.1111111111111111
     ]
    },
    "worked": [
     "The negative power means a reciprocal: \\(27^{-\\frac{2}{3}} = \\dfrac{1}{27^{\\frac{2}{3}}}\\).",
     "Root first: \\(27^{\\frac{1}{3}} = 3\\), then square: \\(3^2 = 9\\).",
     "So the value is \\(\\frac{1}{9}\\)."
    ]
   },
   {
    "q": "Solve \\(4^{x+1} = 8^{x}\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: writes \\(4^{x+1} = 2^{2x+2}\\) or \\(8^x = 2^{3x}\\)",
     "M1: equates the powers of 2, \\(2x + 2 = 3x\\)",
     "A1: \\(x = 2\\)"
    ],
    "ans": "\\(x = 2\\)",
    "check": {
     "v": [
      2
     ]
    },
    "worked": [
     "\\(4 = 2^2\\) and \\(8 = 2^3\\), so \\(4^{x+1} = 2^{2(x+1)} = 2^{2x+2}\\) and \\(8^x = 2^{3x}\\).",
     "Same base, so the powers are equal: \\(2x + 2 = 3x\\).",
     "\\(x = 2\\). Check: \\(4^3 = 64 = 8^2\\)."
    ]
   },
   {
    "q": "Solve \\(2^{2x} - 6 \\times 2^{x} + 8 = 0\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: uses \\(y = 2^x\\) to get \\(y^2 - 6y + 8 = 0\\)",
     "M1: solves the quadratic, \\((y - 2)(y - 4) = 0\\)",
     "A1: \\(2^x = 2\\) or \\(2^x = 4\\)",
     "A1: \\(x = 1\\) and \\(x = 2\\)"
    ],
    "ans": "\\(x = 1\\) or \\(x = 2\\)",
    "check": {
     "v": [
      1,
      2
     ]
    },
    "worked": [
     "\\(2^{2x} = (2^x)^2\\). Let \\(y = 2^x\\): \\(y^2 - 6y + 8 = 0\\).",
     "\\((y - 2)(y - 4) = 0\\), so \\(y = 2\\) or \\(y = 4\\).",
     "\\(2^x = 2 \\Rightarrow x = 1\\) and \\(2^x = 4 \\Rightarrow x = 2\\)."
    ]
   }
  ]
 },
 "ma-p1-alg.1": {
  "title": "Surds and rationalising",
  "notes": [
   "A surd is an irrational root such as \\(\\sqrt{2}\\). Use \\(\\sqrt{ab} = \\sqrt{a}\\sqrt{b}\\) and \\(\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}\\). There is no rule for \\(\\sqrt{a + b}\\).",
   "Simplify by taking out the largest square factor: \\(\\sqrt{48} = \\sqrt{16 \\times 3} = 4\\sqrt{3}\\).",
   "Rationalise \\(\\frac{k}{\\sqrt{a}}\\) by multiplying top and bottom by \\(\\sqrt{a}\\): \\(\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}\\).",
   "Rationalise \\(\\frac{k}{a + \\sqrt{b}}\\) by multiplying top and bottom by the conjugate \\(a - \\sqrt{b}\\). The denominator becomes \\(a^2 - b\\), a whole number.",
   "P1 is a non-calculator paper for these questions: the method (the multiplied-out numerator and denominator) must be seen, or the accuracy mark is lost."
  ],
  "examples": [
   {
    "q": "Write \\(\\dfrac{6}{3 - \\sqrt{3}}\\) in the form \\(a + b\\sqrt{3}\\).",
    "steps": [
     "Multiply top and bottom by the conjugate \\(3 + \\sqrt{3}\\): \\(\\dfrac{6(3 + \\sqrt{3})}{(3 - \\sqrt{3})(3 + \\sqrt{3})}\\).",
     "Denominator: \\(9 - 3 = 6\\). Numerator: \\(18 + 6\\sqrt{3}\\).",
     "\\(\\dfrac{18 + 6\\sqrt{3}}{6} = 3 + \\sqrt{3}\\), so \\(a = 3\\), \\(b = 1\\)."
    ]
   }
  ],
  "terms": [
   "surd",
   "rationalise",
   "conjugate",
   "square factor",
   "exact"
  ],
  "examiner": [
   "multiply numerator and denominator by \\(3 + \\sqrt{2}\\)",
   "denominator becomes a whole number",
   "expand the numerator fully",
   "give the answer in the form asked for"
  ],
  "mistake": "Writing down a calculator answer for a 'show all working' surd question. The rationalising step and the expanded numerator must be seen, or the final mark is lost.",
  "questions": [
   {
    "q": "Simplify \\(\\sqrt{75} - \\sqrt{12}\\), giving your answer in the form \\(k\\sqrt{3}\\).",
    "marks": 2,
    "kind": "method",
    "ms": [
     "M1: \\(\\sqrt{75} = 5\\sqrt{3}\\) or \\(\\sqrt{12} = 2\\sqrt{3}\\)",
     "A1: \\(3\\sqrt{3}\\)"
    ],
    "ans": "\\(3\\sqrt{3}\\)",
    "check": {
     "v": [
      5.196152422706632
     ],
     "hint": "the surd, for example 3√3"
    },
    "worked": [
     "\\(\\sqrt{75} = \\sqrt{25 \\times 3} = 5\\sqrt{3}\\) and \\(\\sqrt{12} = \\sqrt{4 \\times 3} = 2\\sqrt{3}\\).",
     "\\(5\\sqrt{3} - 2\\sqrt{3} = 3\\sqrt{3}\\)."
    ]
   },
   {
    "q": "Write \\(\\dfrac{4 + \\sqrt{2}}{3 - \\sqrt{2}}\\) in the form \\(a + b\\sqrt{2}\\), where a and b are integers.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: multiplies top and bottom by \\(3 + \\sqrt{2}\\)",
     "A1: denominator \\(9 - 2 = 7\\)",
     "M1: expands the numerator to 4 terms, \\(12 + 4\\sqrt{2} + 3\\sqrt{2} + 2\\)",
     "A1: \\(2 + \\sqrt{2}\\)"
    ],
    "ans": "\\(2 + \\sqrt{2}\\), so \\(a = 2\\), \\(b = 1\\)",
    "check": {
     "v": [
      2,
      1
     ],
     "hint": "a and b, separated by a comma"
    },
    "worked": [
     "Multiply by \\(\\frac{3 + \\sqrt{2}}{3 + \\sqrt{2}}\\).",
     "Denominator: \\((3 - \\sqrt{2})(3 + \\sqrt{2}) = 9 - 2 = 7\\).",
     "Numerator: \\((4 + \\sqrt{2})(3 + \\sqrt{2}) = 12 + 4\\sqrt{2} + 3\\sqrt{2} + 2 = 14 + 7\\sqrt{2}\\).",
     "\\(\\frac{14 + 7\\sqrt{2}}{7} = 2 + \\sqrt{2}\\)."
    ]
   }
  ]
 },
 "ma-p1-alg.2": {
  "title": "Quadratic graphs and the discriminant",
  "notes": [
   "\\(y = ax^2 + bx + c\\) is U-shaped when \\(a > 0\\) and ∩-shaped when \\(a < 0\\). It crosses the y-axis at \\((0, c)\\) and the x-axis at the roots of \\(ax^2 + bx + c = 0\\).",
   "The discriminant is \\(b^2 - 4ac\\). If \\(b^2 - 4ac > 0\\) there are two distinct real roots; if \\(b^2 - 4ac = 0\\) there is one repeated (equal) root and the graph touches the x-axis; if \\(b^2 - 4ac < 0\\) there are no real roots.",
   "'Real roots' (at least one) means \\(b^2 - 4ac \\geq 0\\). 'Two distinct real roots' means \\(> 0\\).",
   "For a line and a curve: substitute, rearrange to a quadratic equal to 0, then use the discriminant. Two points of intersection: \\(> 0\\). A tangent: \\(= 0\\). No intersection: \\(< 0\\).",
   "To finish a condition such as \\(k^2 - 36 < 0\\): find the critical values (\\(k = \\pm 6\\)), sketch the quadratic in k, then choose the region. Less than 0 gives the region between them; greater than 0 gives the two outside regions."
  ],
  "examples": [
   {
    "q": "Find the values of k for which \\(x^2 + kx + 9 = 0\\) has no real roots.",
    "steps": [
     "No real roots: \\(b^2 - 4ac < 0\\), so \\(k^2 - 4(1)(9) < 0\\).",
     "\\(k^2 < 36\\). Critical values \\(k = -6\\) and \\(k = 6\\).",
     "The quadratic \\(k^2 - 36\\) is negative between its roots: \\(-6 < k < 6\\)."
    ]
   }
  ],
  "terms": [
   "discriminant",
   "real roots",
   "repeated root",
   "distinct",
   "critical values",
   "tangent"
  ],
  "examiner": [
   "\\(b^2 - 4ac\\) seen with the correct a, b and c",
   "sets up the quadratic \\(= 0\\) before using the discriminant",
   "finds the critical values",
   "chooses the inside or outside region correctly",
   "gives the final answer in terms of k"
  ],
  "mistake": "Using the wrong a, b or c, often by forgetting to collect every term on one side and write '= 0' first. Many students also give only one critical value, or choose the inside region when the inequality needs the outside one.",
  "questions": [
   {
    "q": "The equation \\(kx^2 + 4x + (k - 3) = 0\\), where k is a non-zero constant, has equal roots. Find the possible values of k.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: uses \\(b^2 - 4ac = 0\\) with \\(a = k\\), \\(b = 4\\), \\(c = k - 3\\)",
     "A1: \\(16 - 4k(k - 3) = 0\\), giving \\(k^2 - 3k - 4 = 0\\)",
     "M1: solves the quadratic in k",
     "A1: \\(k = 4\\) and \\(k = -1\\)"
    ],
    "ans": "\\(k = 4\\) or \\(k = -1\\)",
    "check": {
     "v": [
      4,
      -1
     ]
    },
    "worked": [
     "Equal roots: \\(b^2 - 4ac = 0\\).",
     "\\(4^2 - 4 \\times k \\times (k - 3) = 0 \\Rightarrow 16 - 4k^2 + 12k = 0\\).",
     "Divide by −4: \\(k^2 - 3k - 4 = 0\\), so \\((k - 4)(k + 1) = 0\\).",
     "\\(k = 4\\) or \\(k = -1\\). Both are non-zero, so both are valid."
    ]
   },
   {
    "q": "The line \\(y = x + k\\) meets the curve \\(y = x^2 - 3x + 5\\) at two distinct points. Find the set of possible values of k.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: sets \\(x^2 - 3x + 5 = x + k\\)",
     "A1: \\(x^2 - 4x + (5 - k) = 0\\)",
     "M1: uses \\(b^2 - 4ac > 0\\)",
     "A1: \\(16 - 4(5 - k) > 0\\)",
     "A1: \\(k > 1\\)"
    ],
    "ans": "\\(k > 1\\)",
    "check": {
     "v": [
      1
     ],
     "hint": "the critical value of k"
    },
    "worked": [
     "At the intersections \\(x^2 - 3x + 5 = x + k\\), so \\(x^2 - 4x + (5 - k) = 0\\).",
     "Two distinct points: \\(b^2 - 4ac > 0\\): \\((-4)^2 - 4(1)(5 - k) > 0\\).",
     "\\(16 - 20 + 4k > 0 \\Rightarrow 4k > 4 \\Rightarrow k > 1\\)."
    ]
   }
  ]
 },
 "ma-p1-alg.3": {
  "title": "Completing the square and solving quadratics",
  "notes": [
   "\\(x^2 + bx + c = \\left(x + \\frac{b}{2}\\right)^2 - \\left(\\frac{b}{2}\\right)^2 + c\\). Halve the x coefficient, then subtract its square.",
   "When \\(a \\neq 1\\), take a out of the \\(x^2\\) and x terms first: \\(2x^2 - 12x + 23 = 2(x^2 - 6x) + 23\\). Remember to multiply the subtracted square by a.",
   "From \\(a(x + p)^2 + q\\) with \\(a > 0\\): the minimum value is q, at \\(x = -p\\), so the turning point is \\((-p, q)\\).",
   "Three ways to solve \\(ax^2 + bx + c = 0\\): factorise, complete the square, or use \\(x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\). Exact answers keep the surd.",
   "Hidden quadratics: \\(x^4 - 5x^2 + 4 = 0\\) is a quadratic in \\(x^2\\); \\(x^{\\frac{2}{3}} - 5x^{\\frac{1}{3}} + 4 = 0\\) is a quadratic in \\(x^{\\frac{1}{3}}\\). Substitute, solve, then go back to x."
  ],
  "examples": [
   {
    "q": "Write \\(2x^2 - 12x + 23\\) in the form \\(a(x + b)^2 + c\\) and state the minimum point of \\(y = 2x^2 - 12x + 23\\).",
    "steps": [
     "\\(2(x^2 - 6x) + 23\\).",
     "\\(x^2 - 6x = (x - 3)^2 - 9\\), so \\(2[(x - 3)^2 - 9] + 23 = 2(x - 3)^2 - 18 + 23\\).",
     "\\(= 2(x - 3)^2 + 5\\). Minimum point \\((3, 5)\\)."
    ]
   }
  ],
  "terms": [
   "completing the square",
   "turning point",
   "minimum",
   "quadratic formula",
   "exact",
   "hidden quadratic"
  ],
  "examiner": [
   "\\((x \\pm \\frac{b}{2})^2\\) seen",
   "multiplies the subtracted square by a",
   "minimum point read from the completed square",
   "substitute back to find x"
  ],
  "mistake": "With \\(a \\neq 1\\), forgetting to multiply the subtracted square by a. Examiners also see students differentiate to find a minimum when the completed square already gives it.",
  "questions": [
   {
    "q": "Write \\(x^2 + 10x + 7\\) in the form \\((x + p)^2 + q\\), and state the coordinates of the minimum point of \\(y = x^2 + 10x + 7\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\((x + 5)^2\\) seen",
     "A1: \\((x + 5)^2 - 18\\)",
     "B1ft: minimum point \\((-5, -18)\\)"
    ],
    "ans": "\\((x + 5)^2 - 18\\); minimum point \\((-5, -18)\\)",
    "check": {
     "v": [
      5,
      -18
     ],
     "hint": "p and q, separated by a comma"
    },
    "worked": [
     "Half of 10 is 5: \\(x^2 + 10x = (x + 5)^2 - 25\\).",
     "\\(x^2 + 10x + 7 = (x + 5)^2 - 25 + 7 = (x + 5)^2 - 18\\).",
     "The minimum is when \\(x + 5 = 0\\): the point \\((-5, -18)\\)."
    ]
   },
   {
    "q": "Solve \\(x^{\\frac{2}{3}} - 5x^{\\frac{1}{3}} + 4 = 0\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: uses \\(y = x^{\\frac{1}{3}}\\) to get \\(y^2 - 5y + 4 = 0\\)",
     "A1: \\(y = 1\\) or \\(y = 4\\)",
     "M1: cubes to find x",
     "A1: \\(x = 1\\) and \\(x = 64\\)"
    ],
    "ans": "\\(x = 1\\) or \\(x = 64\\)",
    "check": {
     "v": [
      1,
      64
     ]
    },
    "worked": [
     "Let \\(y = x^{\\frac{1}{3}}\\), so \\(x^{\\frac{2}{3}} = y^2\\): \\(y^2 - 5y + 4 = 0\\).",
     "\\((y - 1)(y - 4) = 0\\), so \\(y = 1\\) or \\(y = 4\\).",
     "\\(x = y^3\\): \\(x = 1\\) or \\(x = 64\\)."
    ]
   },
   {
    "q": "Solve \\(3x^2 - 7x - 2 = 0\\), giving your answers in exact form.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: uses the formula with \\(a = 3\\), \\(b = -7\\), \\(c = -2\\)",
     "M1: \\(b^2 - 4ac = 49 + 24 = 73\\)",
     "A1: \\(x = \\dfrac{7 \\pm \\sqrt{73}}{6}\\)"
    ],
    "ans": "\\(x = \\dfrac{7 \\pm \\sqrt{73}}{6}\\)",
    "check": {
     "v": [
      2.590667290886255,
      -0.2573339575529217
     ],
     "hint": "both roots, for example (7+√73)/6, (7−√73)/6"
    },
    "worked": [
     "\\(x = \\dfrac{7 \\pm \\sqrt{(-7)^2 - 4(3)(-2)}}{2 \\times 3}\\).",
     "\\((-7)^2 - 4(3)(-2) = 49 + 24 = 73\\).",
     "\\(x = \\dfrac{7 \\pm \\sqrt{73}}{6}\\), which is about 2.59 or −0.257."
    ]
   }
  ]
 },
 "ma-p1-alg.4": {
  "title": "Simultaneous equations: one linear, one quadratic",
  "notes": [
   "Rearrange the linear equation for one variable (pick the one that avoids fractions), then substitute it into the quadratic.",
   "Expand carefully, collect every term on one side and write the quadratic '= 0', then solve it.",
   "Substitute each solution back into the linear equation to find the other variable. Give the answers as pairs: \\(x = 3, y = 4\\) and \\(x = -4, y = -3\\).",
   "Geometrically, two solutions mean the line crosses the curve twice; one repeated solution means the line is a tangent; no real solutions mean the line misses the curve."
  ],
  "examples": [
   {
    "q": "Solve \\(y = x + 1\\) and \\(x^2 + y^2 = 25\\).",
    "steps": [
     "Substitute: \\(x^2 + (x + 1)^2 = 25 \\Rightarrow 2x^2 + 2x + 1 = 25\\).",
     "\\(2x^2 + 2x - 24 = 0 \\Rightarrow x^2 + x - 12 = 0 \\Rightarrow (x + 4)(x - 3) = 0\\).",
     "\\(x = 3, y = 4\\) and \\(x = -4, y = -3\\)."
    ]
   }
  ],
  "terms": [
   "substitute",
   "simultaneous",
   "pairs of solutions",
   "intersection"
  ],
  "examiner": [
   "substitutes the linear equation into the quadratic",
   "three-term quadratic = 0",
   "solves for both values",
   "finds the matching value of the other variable for each"
  ],
  "mistake": "Squaring a bracket wrongly: \\((7 - 2y)^2\\) is \\(49 - 28y + 4y^2\\), not \\(49 + 4y^2\\). Also, stopping after finding x and never finding y.",
  "questions": [
   {
    "q": "Solve the simultaneous equations \\(x + 2y = 7\\) and \\(x^2 + y^2 = 10\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: substitutes \\(x = 7 - 2y\\) into \\(x^2 + y^2 = 10\\)",
     "A1: \\(5y^2 - 28y + 39 = 0\\)",
     "M1: solves the quadratic",
     "A1: \\(y = 3\\) and \\(y = 2.6\\)",
     "M1: substitutes back into \\(x = 7 - 2y\\)",
     "A1: \\(x = 1, y = 3\\) and \\(x = 1.8, y = 2.6\\)"
    ],
    "ans": "\\(x = 1, y = 3\\) or \\(x = 1.8, y = 2.6\\)",
    "check": {
     "v": [
      1,
      3,
      1.8,
      2.6
     ],
     "hint": "all four values: x and y for each solution"
    },
    "worked": [
     "\\(x = 7 - 2y\\), so \\((7 - 2y)^2 + y^2 = 10\\).",
     "\\(49 - 28y + 4y^2 + y^2 = 10 \\Rightarrow 5y^2 - 28y + 39 = 0\\).",
     "\\((5y - 13)(y - 3) = 0\\), so \\(y = 3\\) or \\(y = \\frac{13}{5} = 2.6\\).",
     "\\(y = 3 \\Rightarrow x = 1\\); \\(y = 2.6 \\Rightarrow x = 1.8\\)."
    ]
   },
   {
    "q": "Find the coordinates of the points where the line \\(y = 3x - 2\\) meets the curve \\(y = x^2 + x - 5\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(x^2 + x - 5 = 3x - 2\\)",
     "A1: \\(x^2 - 2x - 3 = 0\\)",
     "M1: solves to get \\(x = 3\\) and \\(x = -1\\)",
     "M1: substitutes to find y",
     "A1: \\((3, 7)\\) and \\((-1, -5)\\)"
    ],
    "ans": "\\((3, 7)\\) and \\((-1, -5)\\)",
    "check": {
     "v": [
      3,
      7,
      -1,
      -5
     ],
     "hint": "all four coordinates"
    },
    "worked": [
     "\\(x^2 + x - 5 = 3x - 2 \\Rightarrow x^2 - 2x - 3 = 0\\).",
     "\\((x - 3)(x + 1) = 0\\), so \\(x = 3\\) or \\(x = -1\\).",
     "\\(y = 3(3) - 2 = 7\\) and \\(y = 3(-1) - 2 = -5\\)."
    ]
   }
  ]
 },
 "ma-p1-alg.5": {
  "title": "Linear and quadratic inequalities",
  "notes": [
   "Solve a linear inequality like an equation, except that multiplying or dividing by a negative number reverses the sign: \\(-2x < 6 \\Rightarrow x > -3\\).",
   "For a quadratic inequality: find the critical values by solving the equation, sketch the graph, then read off the region. For \\((x - a)(x - b) > 0\\) with \\(a < b\\): \\(x < a\\) or \\(x > b\\). For \\(< 0\\): \\(a < x < b\\).",
   "Never multiply both sides by an expression that could be negative, such as x. Multiply by \\(x^2\\) (always positive) or move everything to one side.",
   "Set notation is accepted: \\(\\{x : x < -3\\} \\cup \\{x : x > 4\\}\\) for 'or', and \\(\\{x : -3 < x < 4\\}\\) for the region between.",
   "Regions on a graph: a strict inequality (\\(<\\), \\(>\\)) uses a dotted boundary line; \\(\\leq\\) and \\(\\geq\\) use a solid line. Describe a region with every inequality that bounds it, including limits such as \\(x > 0\\) if the region needs them."
  ],
  "examples": [
   {
    "q": "Solve \\(x^2 - x - 12 > 0\\).",
    "steps": [
     "Critical values: \\(x^2 - x - 12 = 0 \\Rightarrow (x - 4)(x + 3) = 0\\), so \\(x = 4\\) or \\(x = -3\\).",
     "The U-shaped graph is above the x-axis outside the roots.",
     "\\(x < -3\\) or \\(x > 4\\)."
    ]
   }
  ],
  "terms": [
   "critical values",
   "strict inequality",
   "region",
   "set notation",
   "dotted line"
  ],
  "examiner": [
   "finds both critical values",
   "chooses the outside region for > 0 (inside for < 0)",
   "consistent use of strict or non-strict signs",
   "combines two inequalities correctly"
  ],
  "mistake": "Choosing the inside region when the answer needs the outside one, or writing it as one joined statement like \\(-3 > x > 4\\), which is impossible.",
  "questions": [
   {
    "q": "Find the set of values of x for which \\(2x^2 - 5x - 3 \\leq 0\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: solves \\(2x^2 - 5x - 3 = 0\\), \\((2x + 1)(x - 3) = 0\\)",
     "A1: critical values \\(-\\frac{1}{2}\\) and 3",
     "A1: \\(-\\frac{1}{2} \\leq x \\leq 3\\)"
    ],
    "ans": "\\(-\\frac{1}{2} \\leq x \\leq 3\\)",
    "check": {
     "v": [
      -0.5,
      3
     ],
     "hint": "the two critical values"
    },
    "worked": [
     "\\(2x^2 - 5x - 3 = (2x + 1)(x - 3)\\), so the critical values are \\(x = -\\frac{1}{2}\\) and \\(x = 3\\).",
     "The graph is U-shaped, so it is at or below 0 between the roots.",
     "\\(-\\frac{1}{2} \\leq x \\leq 3\\)."
    ]
   },
   {
    "q": "Find the set of values of x for which both \\(3x - 5 > 7\\) and \\(x^2 - 9x + 18 < 0\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(x > 4\\)",
     "M1: critical values from \\((x - 3)(x - 6) = 0\\)",
     "A1: 3 and 6",
     "A1: \\(3 < x < 6\\)",
     "A1: combined: \\(4 < x < 6\\)"
    ],
    "ans": "\\(4 < x < 6\\)",
    "check": {
     "v": [
      4,
      6
     ],
     "hint": "the two end values of the combined range"
    },
    "worked": [
     "\\(3x - 5 > 7 \\Rightarrow 3x > 12 \\Rightarrow x > 4\\).",
     "\\(x^2 - 9x + 18 = (x - 3)(x - 6) < 0 \\Rightarrow 3 < x < 6\\).",
     "Both are true when \\(4 < x < 6\\)."
    ]
   }
  ]
 },
 "ma-p1-alg.6": {
  "title": "Expanding and factorising polynomials",
  "notes": [
   "Expand three brackets two at a time: \\((x + 2)(x - 1) = x^2 + x - 2\\), then multiply every term by the third bracket and collect like terms.",
   "Factorise fully: take out any common factor first, then factorise what is left. \\(2x^3 - 8x^2 - 10x = 2x(x^2 - 4x - 5) = 2x(x - 5)(x + 1)\\).",
   "Look for the difference of two squares: \\(a^2 - b^2 = (a - b)(a + b)\\), so \\(x^3 - 4x = x(x - 2)(x + 2)\\).",
   "'Factorise completely' means no bracket can be factorised further. \\(x(x^2 - 16)\\) is not complete.",
   "The factorised form shows where a curve crosses the x-axis, which is what most sketching questions need next."
  ],
  "examples": [
   {
    "q": "Factorise completely \\(2x^3 - 8x^2 - 10x\\).",
    "steps": [
     "Common factor 2x: \\(2x(x^2 - 4x - 5)\\).",
     "Two numbers that multiply to −5 and add to −4: −5 and 1.",
     "\\(2x(x - 5)(x + 1)\\)."
    ]
   }
  ],
  "terms": [
   "expand",
   "factorise completely",
   "common factor",
   "difference of two squares",
   "like terms"
  ],
  "examiner": [
   "takes out the common factor first",
   "difference of two squares used",
   "fully factorised form stated",
   "collects like terms correctly"
  ],
  "mistake": "Stopping too early, for example at \\(x(x^2 - 4)\\) when \\(x^2 - 4 = (x - 2)(x + 2)\\) can still be factorised.",
  "questions": [
   {
    "q": "Expand and simplify \\((2x - 3)(x + 4)(x - 1)\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: expands two of the brackets, e.g. \\((x + 4)(x - 1) = x^2 + 3x - 4\\)",
     "M1: multiplies by the third bracket",
     "A1: \\(2x^3 + 3x^2 - 17x + 12\\)"
    ],
    "ans": "\\(2x^3 + 3x^2 - 17x + 12\\)",
    "check": {
     "v": [
      2,
      3,
      -17,
      12
     ],
     "hint": "the coefficients of x³, x², x and the constant"
    },
    "worked": [
     "\\((x + 4)(x - 1) = x^2 + 3x - 4\\).",
     "\\((2x - 3)(x^2 + 3x - 4) = 2x^3 + 6x^2 - 8x - 3x^2 - 9x + 12\\).",
     "\\(= 2x^3 + 3x^2 - 17x + 12\\)."
    ]
   },
   {
    "q": "Factorise completely \\(9x - x^3\\).",
    "marks": 2,
    "kind": "method",
    "ms": [
     "M1: \\(x(9 - x^2)\\)",
     "A1: \\(x(3 - x)(3 + x)\\)"
    ],
    "ans": "\\(x(3 - x)(3 + x)\\), or equivalently \\(-x(x - 3)(x + 3)\\)",
    "worked": [
     "Common factor x: \\(x(9 - x^2)\\).",
     "\\(9 - x^2\\) is a difference of two squares: \\((3 - x)(3 + x)\\).",
     "\\(x(3 - x)(3 + x)\\)."
    ]
   }
  ]
 },
 "ma-p1-alg.7": {
  "title": "Sketching curves and using intersections",
  "notes": [
   "A cubic \\(y = a(x - p)(x - q)(x - r)\\) with \\(a > 0\\) starts bottom left and ends top right; with \\(a < 0\\) it is the other way round. A quartic with \\(a > 0\\) starts and ends at the top.",
   "A squared factor \\((x - p)^2\\) gives a repeated root: the curve touches the x-axis at \\(x = p\\) and turns there. Find the y-intercept by putting \\(x = 0\\).",
   "\\(y = \\frac{k}{x}\\) has two branches, with asymptotes \\(x = 0\\) and \\(y = 0\\). For \\(k > 0\\) the branches are in the first and third quadrants. \\(y = \\frac{k}{x^2}\\) with \\(k > 0\\) has both branches above the x-axis.",
   "Draw asymptotes as dashed lines and write them as equations, such as \\(x = 2\\) and \\(y = 0\\), not as points.",
   "The solutions of \\(f(x) = g(x)\\) are the x-coordinates where the graphs cross. The number of crossings is the number of real solutions."
  ],
  "examples": [
   {
    "q": "Sketch \\(y = x^2(x - 3)\\).",
    "steps": [
     "Positive cubic: bottom left to top right.",
     "\\(x^2\\) gives a repeated root at \\(x = 0\\): the curve touches the origin and turns. \\((x - 3)\\) gives a crossing at \\((3, 0)\\).",
     "The y-intercept is \\((0, 0)\\). Label \\((0, 0)\\) and \\((3, 0)\\) on the sketch."
    ]
   }
  ],
  "terms": [
   "repeated root",
   "asymptote",
   "intercept",
   "reciprocal graph",
   "cubic",
   "quartic"
  ],
  "examiner": [
   "correct shape and orientation",
   "touches the axis at a repeated root",
   "intercepts labelled with coordinates",
   "asymptotes given as equations",
   "number of intersections justified from the sketch"
  ],
  "mistake": "Drawing a repeated root as a crossing point, and giving asymptotes as points or values ('y = 2' must be written as an equation, and drawn dashed).",
  "questions": [
   {
    "q": "The curve C has equation \\(y = (x + 1)(x - 2)^2\\). Find the coordinates of the points where C meets the coordinate axes.",
    "marks": 3,
    "kind": "sketch",
    "ms": [
     "B1: \\((-1, 0)\\)",
     "B1: \\((2, 0)\\), where C touches the x-axis",
     "B1: \\((0, 4)\\)"
    ],
    "ans": "\\((-1, 0)\\), \\((2, 0)\\) and \\((0, 4)\\)",
    "check": {
     "v": [
      -1,
      2,
      4
     ],
     "hint": "the two x-intercepts, then the y-intercept"
    },
    "worked": [
     "\\(y = 0\\) when \\(x = -1\\) or \\(x = 2\\). The squared factor means C touches the axis at \\((2, 0)\\).",
     "At \\(x = 0\\): \\(y = (1)(-2)^2 = 4\\), so \\((0, 4)\\)."
    ]
   },
   {
    "q": "The curve \\(y = (x + 1)(x - 2)^2\\) has a maximum at \\((0, 4)\\) and a minimum at \\((2, 0)\\). State the number of real solutions of \\((x + 1)(x - 2)^2 = 3\\), giving a reason.",
    "marks": 2,
    "kind": "sketch",
    "ms": [
     "M1: considers the line \\(y = 3\\) against the turning points",
     "A1: 3 solutions, because \\(0 < 3 < 4\\), so the line crosses the curve three times"
    ],
    "ans": "3 real solutions",
    "check": {
     "v": [
      3
     ],
     "hint": "the number of solutions"
    },
    "worked": [
     "The solutions are where \\(y = 3\\) meets the curve.",
     "3 lies between the minimum value 0 and the maximum value 4, so the horizontal line crosses all three sections of the cubic.",
     "So there are 3 real solutions."
    ]
   }
  ]
 },
 "ma-p1-alg.8": {
  "title": "Transformations of graphs",
  "notes": [
   "\\(y = f(x) + a\\): translation by \\(\\begin{pmatrix} 0 \\\\ a \\end{pmatrix}\\), up by a. Add a to every y-coordinate.",
   "\\(y = f(x + a)\\): translation by \\(\\begin{pmatrix} -a \\\\ 0 \\end{pmatrix}\\), left by a. Subtract a from every x-coordinate. \\(f(x - 3)\\) moves right 3.",
   "\\(y = af(x)\\): stretch parallel to the y-axis, scale factor a. Multiply every y-coordinate by a; x-intercepts stay where they are.",
   "\\(y = f(ax)\\): stretch parallel to the x-axis, scale factor \\(\\frac{1}{a}\\). Divide every x-coordinate by a; the y-intercept stays.",
   "\\(y = -f(x)\\) reflects in the x-axis; \\(y = f(-x)\\) reflects in the y-axis. Asymptotes move with the graph.",
   "Describe a transformation fully: its type, direction and size, for example 'a stretch parallel to the x-axis with scale factor \\(\\frac{1}{2}\\)'."
  ],
  "examples": [
   {
    "q": "The curve \\(y = f(x)\\) has a maximum at \\((2, 5)\\). Find the maximum on \\(y = f(x - 3)\\), \\(y = 3f(x)\\) and \\(y = f(2x)\\).",
    "steps": [
     "\\(f(x - 3)\\): right 3, so \\((5, 5)\\).",
     "\\(3f(x)\\): y-coordinates × 3, so \\((2, 15)\\).",
     "\\(f(2x)\\): x-coordinates ÷ 2, so \\((1, 5)\\)."
    ]
   }
  ],
  "terms": [
   "translation",
   "stretch",
   "scale factor",
   "reflection",
   "asymptote"
  ],
  "examiner": [
   "translation in the correct direction",
   "stretch scale factor \\(\\frac{1}{a}\\) for \\(f(ax)\\)",
   "intercepts and turning points labelled after the transformation",
   "transformation described fully"
  ],
  "mistake": "Moving the wrong way: \\(f(x + 2)\\) moves the graph left, not right. The other classic error is multiplying x by a for \\(f(ax)\\) instead of dividing.",
  "questions": [
   {
    "q": "The point \\(P(4, -6)\\) lies on \\(y = f(x)\\). Write down the coordinates of the image of P on (a) \\(y = f(x + 2)\\), (b) \\(y = \\frac{1}{2}f(x)\\), (c) \\(y = f(4x)\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: \\((2, -6)\\)",
     "B1: \\((4, -3)\\)",
     "B1: \\((1, -6)\\)"
    ],
    "ans": "(a) \\((2, -6)\\) (b) \\((4, -3)\\) (c) \\((1, -6)\\)",
    "check": {
     "v": [
      2,
      -6,
      4,
      -3,
      1,
      -6
     ],
     "hint": "all six coordinates, in order"
    },
    "worked": [
     "(a) Left 2: \\(x = 4 - 2 = 2\\), so \\((2, -6)\\).",
     "(b) Halve y: \\((4, -3)\\).",
     "(c) Divide x by 4: \\((1, -6)\\)."
    ]
   },
   {
    "q": "The curve \\(y = \\frac{3}{x}\\) is translated to give \\(y = \\frac{3}{x - 2}\\). State the equations of the asymptotes of the new curve.",
    "marks": 2,
    "kind": "sketch",
    "ms": [
     "B1: \\(x = 2\\)",
     "B1: \\(y = 0\\)"
    ],
    "ans": "\\(x = 2\\) and \\(y = 0\\)",
    "check": {
     "v": [
      2,
      0
     ],
     "hint": "the x = value, then the y = value"
    },
    "worked": [
     "\\(\\frac{3}{x - 2}\\) is \\(f(x - 2)\\): a translation 2 to the right.",
     "The vertical asymptote \\(x = 0\\) moves to \\(x = 2\\). The horizontal asymptote \\(y = 0\\) is unchanged."
    ]
   }
  ]
 },
 "ma-p1-geo.0": {
  "title": "Straight lines",
  "notes": [
   "Gradient \\(m = \\dfrac{y_2 - y_1}{x_2 - x_1}\\): change in y over change in x.",
   "Equation through \\((x_1, y_1)\\) with gradient m: \\(y - y_1 = m(x - x_1)\\). Other forms: \\(y = mx + c\\), and \\(ax + by + c = 0\\) where a, b and c are integers.",
   "Parallel lines have equal gradients. Perpendicular gradients multiply to −1: the perpendicular gradient is the negative reciprocal, \\(-\\frac{1}{m}\\).",
   "Midpoint of AB: \\(\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)\\). Length of AB: \\(\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\).",
   "Two lines meet where both equations are true: solve them simultaneously.",
   "The perpendicular bisector of AB passes through the midpoint of AB and is perpendicular to AB."
  ],
  "examples": [
   {
    "q": "Find the line through \\(A(2, -1)\\) perpendicular to \\(3x - 4y + 5 = 0\\), in the form \\(ax + by + c = 0\\).",
    "steps": [
     "\\(3x - 4y + 5 = 0 \\Rightarrow y = \\frac{3}{4}x + \\frac{5}{4}\\), gradient \\(\\frac{3}{4}\\).",
     "Perpendicular gradient \\(-\\frac{4}{3}\\): \\(y + 1 = -\\frac{4}{3}(x - 2)\\).",
     "\\(3y + 3 = -4x + 8 \\Rightarrow 4x + 3y - 5 = 0\\)."
    ]
   }
  ],
  "terms": [
   "gradient",
   "perpendicular",
   "parallel",
   "negative reciprocal",
   "midpoint",
   "perpendicular bisector"
  ],
  "examiner": [
   "correct gradient from two points",
   "uses \\(-\\frac{1}{m}\\) for the perpendicular",
   "\\(y - y_1 = m(x - x_1)\\) with their point",
   "integer coefficients with '= 0'"
  ],
  "mistake": "Working out the gradient as change in x over change in y. And when the form \\(ax + by + c = 0\\) is asked for, leaving fractions in or missing '= 0' loses the final mark.",
  "questions": [
   {
    "q": "The points A and B have coordinates \\((-2, 5)\\) and \\((4, 1)\\). Find the equation of the perpendicular bisector of AB, in the form \\(ax + by + c = 0\\) where a, b and c are integers.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: midpoint \\((1, 3)\\)",
     "M1: gradient of AB \\(= \\frac{1 - 5}{4 - (-2)} = -\\frac{2}{3}\\)",
     "M1: perpendicular gradient \\(\\frac{3}{2}\\)",
     "M1: \\(y - 3 = \\frac{3}{2}(x - 1)\\)",
     "A1: \\(3x - 2y + 3 = 0\\)"
    ],
    "ans": "\\(3x - 2y + 3 = 0\\)",
    "check": {
     "v": [
      3,
      -2,
      3
     ],
     "hint": "a, b and c, with a positive and no common factor"
    },
    "worked": [
     "Midpoint \\(\\left(\\frac{-2 + 4}{2}, \\frac{5 + 1}{2}\\right) = (1, 3)\\).",
     "Gradient of AB: \\(\\frac{-4}{6} = -\\frac{2}{3}\\). Perpendicular gradient: \\(\\frac{3}{2}\\).",
     "\\(y - 3 = \\frac{3}{2}(x - 1) \\Rightarrow 2y - 6 = 3x - 3\\).",
     "\\(3x - 2y + 3 = 0\\)."
    ]
   },
   {
    "q": "The line \\(y = 2x - 3\\) meets the line \\(4x + y = 9\\) at P. Find the coordinates of P.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: substitutes, \\(4x + 2x - 3 = 9\\)",
     "A1: \\(x = 2\\)",
     "A1: \\(y = 1\\)"
    ],
    "ans": "\\(P(2, 1)\\)",
    "check": {
     "v": [
      2,
      1
     ],
     "hint": "x and y"
    },
    "worked": [
     "\\(4x + (2x - 3) = 9 \\Rightarrow 6x = 12 \\Rightarrow x = 2\\).",
     "\\(y = 2(2) - 3 = 1\\), so \\(P(2, 1)\\)."
    ]
   }
  ]
 },
 "ma-p1-geo.1": {
  "title": "Sine rule, cosine rule and the area of a triangle",
  "notes": [
   "Sine rule: \\(\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}\\). Use it with an angle and its opposite side.",
   "Cosine rule: \\(a^2 = b^2 + c^2 - 2bc\\cos A\\), or \\(\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}\\). Use it with three sides, or two sides and the angle between them.",
   "Area of a triangle \\(= \\frac{1}{2}ab\\sin C\\), where C is the angle between sides a and b.",
   "The ambiguous case: if the sine rule gives \\(\\sin\\theta = k\\), then θ could be \\(\\sin^{-1}k\\) or \\(180° - \\sin^{-1}k\\) (or \\(\\pi - \\sin^{-1}k\\) in radians). Check whether each one fits with the other angles. If the question says the angle is obtuse, use the second one.",
   "Keep full calculator accuracy until the end. Rounding a length early often loses the final accuracy mark."
  ],
  "examples": [
   {
    "q": "A triangle has sides 7, 5 and 8. Find the angle opposite the side of length 7, and the area.",
    "steps": [
     "\\(\\cos A = \\dfrac{5^2 + 8^2 - 7^2}{2 \\times 5 \\times 8} = \\dfrac{40}{80} = \\frac{1}{2}\\), so \\(A = 60°\\).",
     "Area \\(= \\frac{1}{2} \\times 5 \\times 8 \\times \\sin 60° = 20 \\times \\frac{\\sqrt{3}}{2} = 10\\sqrt{3} \\approx 17.3\\)."
    ]
   }
  ],
  "terms": [
   "sine rule",
   "cosine rule",
   "included angle",
   "ambiguous case",
   "obtuse"
  ],
  "examiner": [
   "correct rule chosen for the information given",
   "\\(180° - \\theta\\) for the obtuse case",
   "full accuracy kept until the final answer",
   "answer given to the accuracy asked"
  ],
  "mistake": "Giving only the acute angle from the sine rule when the triangle needs the obtuse one, and sign slips in the cosine rule such as \\(b^2 + c^2 + 2bc\\cos A\\).",
  "questions": [
   {
    "q": "In triangle ABC, \\(AB = 8\\) cm, \\(AC = 11\\) cm and angle \\(BAC = 50°\\). Find the length of BC, to 3 significant figures.",
    "marks": 2,
    "kind": "method",
    "ms": [
     "M1: \\(BC^2 = 8^2 + 11^2 - 2 \\times 8 \\times 11\\cos 50°\\)",
     "A1: \\(BC = 8.48\\) cm"
    ],
    "ans": "\\(BC = 8.48\\) cm (3 s.f.)",
    "check": {
     "v": [
      8.48
     ],
     "tol": 0.002
    },
    "worked": [
     "Two sides and the included angle: cosine rule.",
     "\\(BC^2 = 64 + 121 - 176\\cos 50° = 185 - 113.13 = 71.87\\).",
     "\\(BC = \\sqrt{71.87} = 8.48\\) cm."
    ]
   },
   {
    "q": "In triangle PQR, \\(PQ = 10\\) cm, \\(QR = 7\\) cm and angle \\(QPR = 40°\\). Find the two possible sizes of angle PRQ, to 1 decimal place.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\dfrac{\\sin R}{10} = \\dfrac{\\sin 40°}{7}\\)",
     "A1: \\(\\sin R = 0.918...\\)",
     "A1: \\(R = 66.7°\\)",
     "A1: \\(R = 113.3°\\)"
    ],
    "ans": "\\(66.7°\\) or \\(113.3°\\)",
    "check": {
     "v": [
      66.7,
      113.3
     ],
     "tol": 0.002
    },
    "worked": [
     "Angle PRQ is opposite PQ, and angle QPR is opposite QR: \\(\\dfrac{\\sin R}{10} = \\dfrac{\\sin 40°}{7}\\).",
     "\\(\\sin R = \\dfrac{10\\sin 40°}{7} = 0.9183\\), so \\(R = 66.7°\\).",
     "Or \\(R = 180° - 66.7° = 113.3°\\). Both fit, because \\(40° + 113.3° < 180°\\)."
    ]
   }
  ]
 },
 "ma-p1-geo.2": {
  "title": "Radians, arc length and sector area",
  "notes": [
   "\\(\\pi\\) radians \\(= 180°\\). So \\(1\\) radian \\(\\approx 57.3°\\), and \\(90° = \\frac{\\pi}{2}\\), \\(60° = \\frac{\\pi}{3}\\), \\(45° = \\frac{\\pi}{4}\\), \\(30° = \\frac{\\pi}{6}\\).",
   "With θ in radians: arc length \\(s = r\\theta\\) and sector area \\(A = \\frac{1}{2}r^2\\theta\\).",
   "Perimeter of a sector \\(= 2r + r\\theta\\): two radii plus the arc.",
   "Area of a segment \\(= \\frac{1}{2}r^2\\theta - \\frac{1}{2}r^2\\sin\\theta = \\frac{1}{2}r^2(\\theta - \\sin\\theta)\\): the sector minus the triangle.",
   "For a major sector use the reflex angle \\(2\\pi - \\theta\\).",
   "Set your calculator to radians for these questions. Exact values you should know: \\(\\sin\\frac{\\pi}{6} = \\frac{1}{2}\\), \\(\\cos\\frac{\\pi}{3} = \\frac{1}{2}\\), \\(\\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2}\\), \\(\\tan\\frac{\\pi}{4} = 1\\)."
  ],
  "examples": [
   {
    "q": "A sector has radius 6 cm and angle 1.2 radians. Find its arc length, area and perimeter.",
    "steps": [
     "Arc \\(= 6 \\times 1.2 = 7.2\\) cm.",
     "Area \\(= \\frac{1}{2} \\times 36 \\times 1.2 = 21.6\\) cm².",
     "Perimeter \\(= 6 + 6 + 7.2 = 19.2\\) cm."
    ]
   }
  ],
  "terms": [
   "radian",
   "arc length",
   "sector",
   "segment",
   "major sector",
   "reflex angle"
  ],
  "examiner": [
   "\\(\\frac{1}{2}r^2\\theta\\) with θ in radians",
   "\\(s = r\\theta\\)",
   "uses \\(2\\pi - \\theta\\) for the major sector",
   "units given with the final answer"
  ],
  "mistake": "Using degrees in \\(s = r\\theta\\) or \\(\\frac{1}{2}r^2\\theta\\), or using a wrong formula such as \\(\\pi r\\theta\\). For perimeters, students forget the two radii or include radii that are inside the shape.",
  "questions": [
   {
    "q": "The sector OAB has radius 5 cm and area 20 cm². Find the angle AOB in radians, and the perimeter of the sector.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{1}{2} \\times 5^2 \\times \\theta = 20\\)",
     "A1: \\(\\theta = 1.6\\)",
     "M1: arc \\(= 5 \\times 1.6 = 8\\)",
     "A1: perimeter \\(= 18\\) cm"
    ],
    "ans": "\\(\\theta = 1.6\\) radians; perimeter 18 cm",
    "check": {
     "v": [
      1.6,
      18
     ],
     "hint": "θ, then the perimeter"
    },
    "worked": [
     "\\(\\frac{1}{2}(25)\\theta = 20 \\Rightarrow \\theta = \\frac{40}{25} = 1.6\\).",
     "Arc \\(= r\\theta = 5 \\times 1.6 = 8\\) cm.",
     "Perimeter \\(= 5 + 5 + 8 = 18\\) cm."
    ]
   },
   {
    "q": "A chord AB cuts off a segment of a circle with centre O and radius 8 cm. Angle \\(AOB = \\frac{2\\pi}{3}\\). Find the area of the minor segment, to 3 significant figures.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: sector area \\(\\frac{1}{2} \\times 64 \\times \\frac{2\\pi}{3}\\)",
     "M1: subtracts the triangle \\(\\frac{1}{2} \\times 64 \\times \\sin\\frac{2\\pi}{3}\\)",
     "A1: 39.3 cm²"
    ],
    "ans": "\\(\\frac{64\\pi}{3} - 16\\sqrt{3} \\approx 39.3\\) cm²",
    "check": {
     "v": [
      39.30783035548021
     ],
     "tol": 0.002
    },
    "worked": [
     "Sector: \\(\\frac{1}{2}(8^2)\\left(\\frac{2\\pi}{3}\\right) = \\frac{64\\pi}{3} = 67.02\\).",
     "Triangle: \\(\\frac{1}{2}(8^2)\\sin\\frac{2\\pi}{3} = 32 \\times \\frac{\\sqrt{3}}{2} = 16\\sqrt{3} = 27.71\\).",
     "Segment \\(= 67.02 - 27.71 = 39.3\\) cm²."
    ]
   }
  ]
 },
 "ma-p1-geo.3": {
  "title": "Graphs of sine, cosine and tangent",
  "notes": [
   "\\(y = \\sin x\\) and \\(y = \\cos x\\) have period \\(2\\pi\\) (360°) and range \\(-1 \\leq y \\leq 1\\). \\(y = \\tan x\\) has period \\(\\pi\\) (180°) and vertical asymptotes at \\(x = \\frac{\\pi}{2} + n\\pi\\).",
   "Useful symmetries: \\(\\sin(\\pi - x) = \\sin x\\), \\(\\cos(-x) = \\cos x\\), \\(\\cos(2\\pi - x) = \\cos x\\), \\(\\tan(x + \\pi) = \\tan x\\).",
   "\\(y = a\\sin x\\) stretches vertically, so the maximum becomes a. \\(y = \\sin kx\\) has period \\(\\frac{2\\pi}{k}\\). \\(y = \\sin(x + c)\\) is \\(\\sin x\\) translated left by c.",
   "To find where a transformed curve meets the x-axis, solve the inside: \\(\\sin(x - \\frac{\\pi}{4}) = 0\\) when \\(x - \\frac{\\pi}{4} = 0, \\pi, 2\\pi, \\ldots\\)",
   "The number of solutions of \\(\\sin x = k\\) in an interval is the number of times the line \\(y = k\\) crosses the curve there. Use radians unless the question gives degrees."
  ],
  "examples": [
   {
    "q": "Sketch \\(y = \\sin\\left(x + \\frac{\\pi}{3}\\right)\\) for \\(0 \\leq x \\leq 2\\pi\\), giving the coordinates of the intersections with the axes.",
    "steps": [
     "It is \\(\\sin x\\) translated left by \\(\\frac{\\pi}{3}\\).",
     "x-axis: \\(x + \\frac{\\pi}{3} = \\pi\\) or \\(2\\pi\\), so \\(x = \\frac{2\\pi}{3}\\) and \\(x = \\frac{5\\pi}{3}\\).",
     "y-axis: \\(y = \\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2}\\), so \\(\\left(0, \\frac{\\sqrt{3}}{2}\\right)\\)."
    ]
   }
  ],
  "terms": [
   "period",
   "amplitude",
   "asymptote",
   "symmetry",
   "translation",
   "radians"
  ],
  "examiner": [
   "correct period and amplitude",
   "coordinates given in radians when the domain is in radians",
   "translation applied in the correct direction",
   "number of solutions justified from the graph"
  ],
  "mistake": "Giving coordinates in degrees when the question uses radians, swapping x and y in coordinates, and translating \\(\\sin(x + c)\\) to the right instead of the left.",
  "questions": [
   {
    "q": "For the curve \\(y = 3\\cos 4x\\), state the period, and find the coordinates of the first maximum point with \\(x > 0\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: period \\(\\frac{\\pi}{2}\\)",
     "M1: maximum when \\(4x = 2\\pi\\)",
     "A1: \\(\\left(\\frac{\\pi}{2}, 3\\right)\\)"
    ],
    "ans": "Period \\(\\frac{\\pi}{2}\\); maximum \\(\\left(\\frac{\\pi}{2}, 3\\right)\\)",
    "check": {
     "v": [
      1.5707963267948966,
      1.5707963267948966,
      3
     ],
     "hint": "the period, then x and y of the maximum"
    },
    "worked": [
     "Period of \\(\\cos kx\\) is \\(\\frac{2\\pi}{k} = \\frac{2\\pi}{4} = \\frac{\\pi}{2}\\).",
     "\\(\\cos 4x = 1\\) when \\(4x = 0, 2\\pi, \\ldots\\). The first with \\(x > 0\\) is \\(4x = 2\\pi\\), so \\(x = \\frac{\\pi}{2}\\).",
     "\\(y = 3 \\times 1 = 3\\): the point \\(\\left(\\frac{\\pi}{2}, 3\\right)\\)."
    ]
   },
   {
    "q": "Find the x-coordinates of the points where \\(y = \\sin\\left(x - \\frac{\\pi}{4}\\right)\\) meets the x-axis for \\(0 \\leq x \\leq 2\\pi\\).",
    "marks": 2,
    "kind": "method",
    "ms": [
     "M1: \\(x - \\frac{\\pi}{4} = 0\\) or \\(\\pi\\)",
     "A1: \\(x = \\frac{\\pi}{4}\\) and \\(x = \\frac{5\\pi}{4}\\)"
    ],
    "ans": "\\(x = \\frac{\\pi}{4}\\) and \\(x = \\frac{5\\pi}{4}\\)",
    "check": {
     "v": [
      0.7853981633974483,
      3.9269908169872414
     ],
     "hint": "both values, for example pi/4, 5pi/4"
    },
    "worked": [
     "\\(\\sin\\theta = 0\\) when \\(\\theta = 0, \\pi, 2\\pi\\).",
     "\\(x - \\frac{\\pi}{4}\\) runs from \\(-\\frac{\\pi}{4}\\) to \\(\\frac{7\\pi}{4}\\), so it can equal 0 or \\(\\pi\\).",
     "\\(x = \\frac{\\pi}{4}\\) or \\(x = \\frac{5\\pi}{4}\\)."
    ]
   }
  ]
 },
 "ma-p1-calc.0": {
  "title": "Differentiation from first principles and second derivatives",
  "notes": [
   "The gradient of the chord from \\((x, f(x))\\) to \\((x + h, f(x + h))\\) is \\(\\dfrac{f(x + h) - f(x)}{h}\\).",
   "As h gets smaller the chord approaches the tangent. The derivative is the limit: \\(f'(x) = \\displaystyle\\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}\\).",
   "In a first-principles proof, write the chord gradient, expand, cancel the h, and only then let \\(h \\to 0\\). Say so explicitly, and end with a conclusion.",
   "\\(f'(x)\\) and \\(\\frac{dy}{dx}\\) both mean the gradient function, the rate of change of y with x.",
   "The second derivative, \\(f''(x)\\) or \\(\\frac{d^2y}{dx^2}\\), is the derivative of the derivative. It measures how the gradient is changing."
  ],
  "examples": [
   {
    "q": "Differentiate \\(f(x) = x^2\\) from first principles.",
    "steps": [
     "\\(\\dfrac{f(x + h) - f(x)}{h} = \\dfrac{(x + h)^2 - x^2}{h} = \\dfrac{2xh + h^2}{h}\\).",
     "\\(= 2x + h\\).",
     "As \\(h \\to 0\\), \\(2x + h \\to 2x\\), so \\(f'(x) = 2x\\)."
    ]
   }
  ],
  "terms": [
   "first principles",
   "chord",
   "limit",
   "derivative",
   "second derivative",
   "rate of change"
  ],
  "examiner": [
   "\\(\\frac{f(x + h) - f(x)}{h}\\) written with the correct function",
   "expands and cancels h",
   "states 'as \\(h \\to 0\\)'",
   "concludes with the result"
  ],
  "mistake": "Letting \\(h \\to 0\\) before dividing by h (which gives \\(\\frac{0}{0}\\)), or skipping the limit statement. In a proof every line must be shown.",
  "questions": [
   {
    "q": "Prove, from first principles, that the derivative of \\(3x^2\\) is \\(6x\\).",
    "marks": 4,
    "kind": "proof",
    "ms": [
     "B1: \\(\\dfrac{3(x + h)^2 - 3x^2}{h}\\)",
     "M1: expands to \\(\\dfrac{6xh + 3h^2}{h}\\)",
     "A1: simplifies to \\(6x + 3h\\)",
     "A1: as \\(h \\to 0\\), the gradient \\(\\to 6x\\), so \\(\\frac{d}{dx}(3x^2) = 6x\\)"
    ],
    "ans": "\\(\\lim_{h \\to 0}(6x + 3h) = 6x\\)",
    "worked": [
     "Chord gradient: \\(\\dfrac{3(x + h)^2 - 3x^2}{h}\\).",
     "\\(= \\dfrac{3x^2 + 6xh + 3h^2 - 3x^2}{h} = \\dfrac{6xh + 3h^2}{h} = 6x + 3h\\).",
     "As \\(h \\to 0\\), \\(6x + 3h \\to 6x\\). So the derivative of \\(3x^2\\) is \\(6x\\)."
    ]
   },
   {
    "q": "Given \\(f(x) = 4x^3 - 5x + \\dfrac{2}{x}\\), find the value of \\(f''(2)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(\\frac{2}{x} = 2x^{-1}\\)",
     "M1: \\(f'(x) = 12x^2 - 5 - 2x^{-2}\\)",
     "M1: \\(f''(x) = 24x + 4x^{-3}\\)",
     "A1: \\(f''(2) = 48.5\\)"
    ],
    "ans": "\\(f''(2) = 48.5\\)",
    "check": {
     "v": [
      48.5
     ]
    },
    "worked": [
     "\\(f(x) = 4x^3 - 5x + 2x^{-1}\\).",
     "\\(f'(x) = 12x^2 - 5 - 2x^{-2}\\).",
     "\\(f''(x) = 24x + 4x^{-3}\\).",
     "\\(f''(2) = 48 + \\frac{4}{8} = 48.5\\)."
    ]
   }
  ]
 },
 "ma-p1-calc.1": {
  "title": "Differentiating powers; tangents and normals",
  "notes": [
   "\\(\\frac{d}{dx}(ax^n) = anx^{n-1}\\). A constant differentiates to 0. Differentiate a sum term by term.",
   "Rewrite first: roots and fractions as powers (\\(\\frac{4}{x^2} = 4x^{-2}\\), \\(\\sqrt{x} = x^{\\frac{1}{2}}\\)); expand brackets; split a fraction over a single power: \\(\\frac{2x^2 + 3}{\\sqrt{x}} = 2x^{\\frac{3}{2}} + 3x^{-\\frac{1}{2}}\\).",
   "Gradient of the tangent at \\(x = a\\) is \\(f'(a)\\). Equation: \\(y - f(a) = f'(a)(x - a)\\).",
   "The normal is perpendicular to the tangent, so its gradient is \\(-\\dfrac{1}{f'(a)}\\).",
   "Substitute x into the derivative for the gradient, and into the original equation for the y-coordinate."
  ],
  "examples": [
   {
    "q": "Differentiate \\(y = 2x^3 - 4\\sqrt{x} + \\dfrac{3}{x}\\).",
    "steps": [
     "\\(y = 2x^3 - 4x^{\\frac{1}{2}} + 3x^{-1}\\).",
     "\\(\\frac{dy}{dx} = 6x^2 - 2x^{-\\frac{1}{2}} - 3x^{-2}\\)."
    ]
   }
  ],
  "terms": [
   "derivative",
   "gradient function",
   "tangent",
   "normal",
   "negative reciprocal"
  ],
  "examiner": [
   "index reduced by one: \\(x^n \\to x^{n-1}\\)",
   "substitutes x into the derivative for the gradient",
   "normal gradient \\(-\\frac{1}{m}\\)",
   "equation of a line using their point and gradient"
  ],
  "mistake": "Finding the tangent when the question asks for the normal, and slips with negative powers: \\(\\frac{2}{x^3} = 2x^{-3}\\) differentiates to \\(-6x^{-4}\\), not \\(-6x^{-2}\\).",
  "questions": [
   {
    "q": "The curve C has equation \\(y = x^3 - 4x^2 + 5\\). Find the equation of the normal to C at the point where \\(x = 2\\), in the form \\(ax + by + c = 0\\), where a, b and c are integers.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{dy}{dx} = 3x^2 - 8x\\)",
     "A1: gradient at \\(x = 2\\) is \\(-4\\)",
     "B1: \\(y = -3\\) at \\(x = 2\\)",
     "M1: normal gradient \\(\\frac{1}{4}\\)",
     "M1: \\(y + 3 = \\frac{1}{4}(x - 2)\\)",
     "A1: \\(x - 4y - 14 = 0\\)"
    ],
    "ans": "\\(x - 4y - 14 = 0\\)",
    "check": {
     "v": [
      1,
      -4,
      -14
     ],
     "hint": "a, b and c, with a positive"
    },
    "worked": [
     "\\(y(2) = 8 - 16 + 5 = -3\\).",
     "\\(\\frac{dy}{dx} = 3x^2 - 8x\\), which is \\(12 - 16 = -4\\) at \\(x = 2\\).",
     "Normal gradient \\(= -\\frac{1}{-4} = \\frac{1}{4}\\): \\(y + 3 = \\frac{1}{4}(x - 2)\\).",
     "\\(4y + 12 = x - 2 \\Rightarrow x - 4y - 14 = 0\\)."
    ]
   },
   {
    "q": "Given \\(y = \\dfrac{2x^2 + 3}{\\sqrt{x}}\\), \\(x > 0\\), find the value of \\(\\frac{dy}{dx}\\) when \\(x = 4\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: writes y as \\(2x^{\\frac{3}{2}} + 3x^{-\\frac{1}{2}}\\)",
     "M1: differentiates, one power reduced correctly",
     "A1: \\(3x^{\\frac{1}{2}} - \\frac{3}{2}x^{-\\frac{3}{2}}\\)",
     "A1: \\(5.8125\\) (\\(\\frac{93}{16}\\))"
    ],
    "ans": "\\(\\frac{93}{16} = 5.8125\\)",
    "check": {
     "v": [
      5.8125
     ]
    },
    "worked": [
     "\\(y = \\frac{2x^2}{x^{1/2}} + \\frac{3}{x^{1/2}} = 2x^{\\frac{3}{2}} + 3x^{-\\frac{1}{2}}\\).",
     "\\(\\frac{dy}{dx} = 3x^{\\frac{1}{2}} - \\frac{3}{2}x^{-\\frac{3}{2}}\\).",
     "At \\(x = 4\\): \\(3(2) - \\frac{3}{2} \\times \\frac{1}{8} = 6 - \\frac{3}{16} = \\frac{93}{16}\\)."
    ]
   }
  ]
 },
 "ma-p1-calc.2": {
  "title": "Integrating powers of x",
  "notes": [
   "\\(\\displaystyle\\int x^n\\,dx = \\frac{x^{n+1}}{n + 1} + c\\) for \\(n \\neq -1\\): add one to the power, then divide by the new power.",
   "Rewrite before integrating, exactly as for differentiating: \\(\\frac{3}{x^2} = 3x^{-2}\\), \\(\\sqrt{x} = x^{\\frac{1}{2}}\\), and expand brackets.",
   "Always add the constant of integration, + c, to an indefinite integral.",
   "If you know \\(f'(x)\\) and one point on the curve, integrate to get \\(f(x)\\) with + c, then substitute the point to find c.",
   "Dividing by a fraction: \\(\\int x^{\\frac{1}{2}}\\,dx = \\frac{x^{\\frac{3}{2}}}{\\frac{3}{2}} = \\frac{2}{3}x^{\\frac{3}{2}}\\). The final answer should not contain an integral sign or dx."
  ],
  "examples": [
   {
    "q": "Given \\(f'(x) = 6x^2 - \\dfrac{4}{x^3}\\) and that the curve passes through \\((1, 5)\\), find \\(f(x)\\).",
    "steps": [
     "\\(f'(x) = 6x^2 - 4x^{-3}\\).",
     "\\(f(x) = 2x^3 - \\frac{4x^{-2}}{-2} + c = 2x^3 + 2x^{-2} + c\\).",
     "At \\((1, 5)\\): \\(2 + 2 + c = 5\\), so \\(c = 1\\) and \\(f(x) = 2x^3 + 2x^{-2} + 1\\)."
    ]
   }
  ],
  "terms": [
   "integrate",
   "indefinite integral",
   "constant of integration",
   "reverse of differentiation"
  ],
  "examiner": [
   "\\(x^n \\to x^{n+1}\\) for one term",
   "divides by the new power",
   "+ c included",
   "substitutes the point to find c"
  ],
  "mistake": "Forgetting + c, and not rewriting first: \\(\\frac{2}{\\sqrt{x}}\\) must become \\(2x^{-\\frac{1}{2}}\\) before it can be integrated.",
  "questions": [
   {
    "q": "Find \\(\\displaystyle\\int \\left(3x^2 - \\frac{2}{\\sqrt{x}} + 5\\right)dx\\), simplifying each term.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(\\frac{2}{\\sqrt{x}} = 2x^{-\\frac{1}{2}}\\)",
     "M1: one power raised by one",
     "A1: two terms correct",
     "A1: \\(x^3 - 4x^{\\frac{1}{2}} + 5x + c\\)"
    ],
    "ans": "\\(x^3 - 4x^{\\frac{1}{2}} + 5x + c\\)",
    "worked": [
     "\\(\\int 3x^2\\,dx = x^3\\).",
     "\\(\\int -2x^{-\\frac{1}{2}}\\,dx = -2 \\times \\frac{x^{\\frac{1}{2}}}{\\frac{1}{2}} = -4x^{\\frac{1}{2}}\\).",
     "\\(\\int 5\\,dx = 5x\\). Answer: \\(x^3 - 4x^{\\frac{1}{2}} + 5x + c\\)."
    ]
   },
   {
    "q": "A curve has \\(\\dfrac{dy}{dx} = 4x - 3x^{\\frac{1}{2}}\\) and passes through \\((4, 10)\\). Find the equation of the curve.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: integrates, one power raised",
     "A1: \\(2x^2\\)",
     "A1: \\(-2x^{\\frac{3}{2}}\\)",
     "M1: substitutes \\((4, 10)\\) to find c",
     "A1: \\(y = 2x^2 - 2x^{\\frac{3}{2}} - 6\\)"
    ],
    "ans": "\\(y = 2x^2 - 2x^{\\frac{3}{2}} - 6\\)",
    "check": {
     "v": [
      -6
     ],
     "hint": "the constant c"
    },
    "worked": [
     "\\(y = \\frac{4x^2}{2} - \\frac{3x^{\\frac{3}{2}}}{\\frac{3}{2}} + c = 2x^2 - 2x^{\\frac{3}{2}} + c\\).",
     "At \\((4, 10)\\): \\(2(16) - 2(8) + c = 10 \\Rightarrow 32 - 16 + c = 10\\).",
     "\\(c = -6\\), so \\(y = 2x^2 - 2x^{\\frac{3}{2}} - 6\\)."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "ma-p1-alg.0": [
  "What is the value of \\(16^{\\frac{3}{4}}\\)?",
  [
   "8",
   "12",
   "64",
   "\\(\\frac{1}{8}\\)"
  ],
  0,
  "Take the fourth root first: \\(16^{\\frac{1}{4}} = 2\\), then cube it: \\(2^3 = 8\\). 12 multiplies 16 by ¾, and \\(\\frac{1}{8}\\) treats the power as negative."
 ],
 "ma-p1-alg.1": [
  "Which is equal to \\(\\sqrt{50} + \\sqrt{18}\\)?",
  [
   "\\(8\\sqrt{2}\\)",
   "\\(\\sqrt{68}\\)",
   "\\(15\\sqrt{2}\\)",
   "\\(4\\sqrt{2}\\)"
  ],
  0,
  "\\(\\sqrt{50} = 5\\sqrt{2}\\) and \\(\\sqrt{18} = 3\\sqrt{2}\\), so the sum is \\(8\\sqrt{2}\\). \\(\\sqrt{68}\\) wrongly adds under one root, and \\(15\\sqrt{2}\\) multiplies 5 by 3."
 ],
 "ma-p1-alg.2": [
  "How many real roots does \\(x^2 - 6x + 9 = 0\\) have?",
  [
   "Two distinct real roots",
   "One repeated real root",
   "No real roots",
   "Three real roots"
  ],
  1,
  "\\(b^2 - 4ac = 36 - 36 = 0\\), so there is one repeated root: \\((x - 3)^2 = 0\\). The graph touches the x-axis at \\(x = 3\\)."
 ],
 "ma-p1-alg.3": [
  "Which is \\(x^2 - 8x + 3\\) written by completing the square?",
  [
   "\\((x - 4)^2 - 13\\)",
   "\\((x - 4)^2 + 3\\)",
   "\\((x - 8)^2 - 61\\)",
   "\\((x + 4)^2 - 13\\)"
  ],
  0,
  "Half of −8 is −4: \\(x^2 - 8x = (x - 4)^2 - 16\\), and \\(-16 + 3 = -13\\). Leaving out the −16 gives \\((x - 4)^2 + 3\\), a common slip."
 ],
 "ma-p1-alg.4": [
  "At how many points does the line \\(y = 2x + 1\\) meet the curve \\(y = x^2 + 2\\)?",
  [
   "0",
   "1",
   "2",
   "3"
  ],
  1,
  "\\(x^2 + 2 = 2x + 1 \\Rightarrow x^2 - 2x + 1 = 0 \\Rightarrow (x - 1)^2 = 0\\). One repeated root, so the line is a tangent and meets the curve once."
 ],
 "ma-p1-alg.5": [
  "Solve \\(5 - 2x < 11\\).",
  [
   "\\(x > -3\\)",
   "\\(x < -3\\)",
   "\\(x > 3\\)",
   "\\(x < 3\\)"
  ],
  0,
  "\\(-2x < 6\\). Dividing by −2 reverses the sign: \\(x > -3\\). Forgetting to reverse gives \\(x < -3\\)."
 ],
 "ma-p1-alg.6": [
  "Which is \\(x^3 - 16x\\) factorised completely?",
  [
   "\\(x(x - 4)(x + 4)\\)",
   "\\(x(x^2 - 16)\\)",
   "\\(x(x - 4)^2\\)",
   "\\((x - 4)(x^2 + 4x)\\)"
  ],
  0,
  "Take out x, then \\(x^2 - 16 = (x - 4)(x + 4)\\). \\(x(x^2 - 16)\\) is correct but not complete, and \\((x - 4)^2\\) is not the difference of two squares."
 ],
 "ma-p1-alg.7": [
  "Which are the asymptotes of \\(y = \\frac{2}{x - 1}\\)?",
  [
   "\\(x = 1\\) and \\(y = 0\\)",
   "\\(x = 0\\) and \\(y = 1\\)",
   "\\(x = -1\\) and \\(y = 0\\)",
   "\\(x = 2\\) and \\(y = 1\\)"
  ],
  0,
  "This is \\(y = \\frac{2}{x}\\) translated 1 to the right, so the vertical asymptote moves to \\(x = 1\\). The horizontal asymptote stays at \\(y = 0\\)."
 ],
 "ma-p1-alg.8": [
  "Which describes the transformation from \\(y = f(x)\\) to \\(y = f(x) - 4\\)?",
  [
   "Translation by \\(\\begin{pmatrix} 0 \\\\ -4 \\end{pmatrix}\\)",
   "Translation by \\(\\begin{pmatrix} -4 \\\\ 0 \\end{pmatrix}\\)",
   "Translation by \\(\\begin{pmatrix} 4 \\\\ 0 \\end{pmatrix}\\)",
   "Stretch parallel to the y-axis, scale factor −4"
  ],
  0,
  "Subtracting 4 outside the function lowers every y-coordinate by 4: a translation down by 4."
 ],
 "ma-p1-geo.0": [
  "What is the gradient of a line perpendicular to \\(2x + 5y = 7\\)?",
  [
   "\\(\\frac{5}{2}\\)",
   "\\(-\\frac{2}{5}\\)",
   "\\(-\\frac{5}{2}\\)",
   "\\(\\frac{2}{5}\\)"
  ],
  0,
  "\\(y = -\\frac{2}{5}x + \\frac{7}{5}\\), so the gradient is \\(-\\frac{2}{5}\\). The perpendicular gradient is the negative reciprocal, \\(\\frac{5}{2}\\)."
 ],
 "ma-p1-geo.1": [
  "You know all three sides of a triangle and want one of its angles. Which do you use?",
  [
   "The cosine rule",
   "The sine rule",
   "Area \\(= \\frac{1}{2}ab\\sin C\\)",
   "Pythagoras' theorem"
  ],
  0,
  "With three sides and no angle, the sine rule has no complete pair to start from, so rearrange the cosine rule: \\(\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}\\). Pythagoras only works for right-angled triangles."
 ],
 "ma-p1-geo.2": [
  "What is 135° in radians?",
  [
   "\\(\\frac{3\\pi}{4}\\)",
   "\\(\\frac{2\\pi}{3}\\)",
   "\\(\\frac{5\\pi}{6}\\)",
   "\\(\\frac{4\\pi}{3}\\)"
  ],
  0,
  "\\(135 \\times \\frac{\\pi}{180} = \\frac{3\\pi}{4}\\). \\(\\frac{2\\pi}{3}\\) is 120° and \\(\\frac{5\\pi}{6}\\) is 150°."
 ],
 "ma-p1-geo.3": [
  "How many solutions does \\(\\sin x = 0.3\\) have for \\(0 \\leq x \\leq 4\\pi\\)?",
  [
   "2",
   "3",
   "4",
   "8"
  ],
  2,
  "In each full period of \\(2\\pi\\) the line \\(y = 0.3\\) crosses \\(\\sin x\\) twice. \\(0\\) to \\(4\\pi\\) is two periods, so there are 4 solutions."
 ],
 "ma-p1-calc.0": [
  "If \\(y = x^4\\), what is \\(\\frac{d^2y}{dx^2}\\)?",
  [
   "\\(12x^2\\)",
   "\\(4x^3\\)",
   "\\(16x^2\\)",
   "\\(12x^3\\)"
  ],
  0,
  "\\(\\frac{dy}{dx} = 4x^3\\), then differentiate again: \\(\\frac{d^2y}{dx^2} = 12x^2\\). \\(4x^3\\) is only the first derivative."
 ],
 "ma-p1-calc.1": [
  "What is \\(\\frac{d}{dx}\\left(\\frac{6}{x^2}\\right)\\)?",
  [
   "\\(-12x^{-3}\\)",
   "\\(12x^{-1}\\)",
   "\\(-6x^{-3}\\)",
   "\\(3x\\)"
  ],
  0,
  "\\(\\frac{6}{x^2} = 6x^{-2}\\). Bring down −2 and reduce the power by one: \\(-12x^{-3}\\)."
 ],
 "ma-p1-calc.2": [
  "What is \\(\\int x^{-\\frac{1}{2}}\\,dx\\)?",
  [
   "\\(2x^{\\frac{1}{2}} + c\\)",
   "\\(-\\frac{1}{2}x^{-\\frac{3}{2}} + c\\)",
   "\\(\\frac{1}{2}x^{\\frac{1}{2}} + c\\)",
   "\\(-2x^{\\frac{1}{2}} + c\\)"
  ],
  0,
  "Add one to the power (\\(-\\frac{1}{2} + 1 = \\frac{1}{2}\\)) and divide by it: \\(\\frac{x^{\\frac{1}{2}}}{\\frac{1}{2}} = 2x^{\\frac{1}{2}}\\). Option B is the derivative, not the integral."
 ]
});
