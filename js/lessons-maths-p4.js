/* LESSONS: Mathematics P4. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ma-p4-alg.0": {
  "title": "Proof by contradiction",
  "notes": [
   "To prove a statement by contradiction, assume it is false, then reason correctly until you reach something impossible. The assumption must have been wrong, so the statement is true.",
   "Write the assumption out in full as your first line, for example 'Assume that \\(\\sqrt{2}\\) is rational' or 'Assume there are integers a and b such that ...'. Examiners give the first mark for this line.",
   "Classic results you should be able to reproduce: \\(\\sqrt{2}\\) is irrational; there are infinitely many primes; if \\(n^2\\) is even then n is even.",
   "Useful facts: a rational number can be written as \\(\\frac{a}{b}\\) with a and b integers, \\(b \\neq 0\\), and no common factors. An even number is \\(2k\\) and an odd number is \\(2k + 1\\).",
   "Finish with a sentence that names the contradiction and states the conclusion, for example 'This contradicts a and b having no common factor, so \\(\\sqrt{2}\\) is irrational.'",
   "Checking examples is not a proof, and neither is calculator output."
  ],
  "examples": [
   {
    "q": "Prove by contradiction that \\(\\sqrt{2}\\) is irrational.",
    "steps": [
     "Assume \\(\\sqrt{2}\\) is rational, so \\(\\sqrt{2} = \\frac{a}{b}\\) where a and b are integers with no common factors.",
     "Squaring: \\(a^2 = 2b^2\\), so \\(a^2\\) is even, which means a is even. Write \\(a = 2k\\).",
     "Then \\(4k^2 = 2b^2\\), so \\(b^2 = 2k^2\\) and b is even too.",
     "So a and b share the factor 2, which contradicts them having no common factors. Hence \\(\\sqrt{2}\\) is irrational."
    ]
   }
  ],
  "terms": [
   "contradiction",
   "rational",
   "irrational",
   "assumption",
   "integer"
  ],
  "examiner": [
   "assumption stated as the first line",
   "every step follows logically",
   "the contradiction is named",
   "a conclusion sentence"
  ],
  "mistake": "Starting with the statement you are trying to prove instead of its opposite, and stopping at the contradiction without writing the conclusion.",
  "questions": [
   {
    "q": "Prove by contradiction that there are no integers a and b for which \\(21a + 14b = 1\\).",
    "marks": 3,
    "kind": "proof",
    "ms": [
     "B1: assumes there are integers a and b with \\(21a + 14b = 1\\)",
     "M1: \\(7(3a + 2b) = 1\\), so \\(3a + 2b = \\frac{1}{7}\\)",
     "A1: \\(3a + 2b\\) is an integer but \\(\\frac{1}{7}\\) isn't: contradiction, so no such integers exist"
    ],
    "ans": "\\(7(3a + 2b) = 1\\) forces an integer to equal \\(\\frac{1}{7}\\), which is impossible",
    "worked": [
     "Assume there are integers a and b with \\(21a + 14b = 1\\).",
     "Then \\(7(3a + 2b) = 1\\), so \\(3a + 2b = \\frac{1}{7}\\).",
     "a and b are integers, so \\(3a + 2b\\) is an integer, but \\(\\frac{1}{7}\\) is not. This is a contradiction, so there are no such integers."
    ]
   },
   {
    "q": "Prove by contradiction that if \\(n^2\\) is even, where n is an integer, then n is even.",
    "marks": 4,
    "kind": "proof",
    "ms": [
     "B1: assumes \\(n^2\\) is even and n is odd",
     "M1: writes \\(n = 2k + 1\\)",
     "A1: \\(n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1\\), which is odd",
     "A1: contradiction with \\(n^2\\) even, so n is even"
    ],
    "ans": "An odd n gives an odd \\(n^2\\), contradicting \\(n^2\\) even",
    "worked": [
     "Assume \\(n^2\\) is even but n is odd, so \\(n = 2k + 1\\) for some integer k.",
     "\\(n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1\\), which is odd.",
     "This contradicts \\(n^2\\) being even, so n must be even."
    ]
   }
  ]
 },
 "ma-p4-alg.1": {
  "title": "Partial fractions",
  "notes": [
   "Partial fractions split one fraction into a sum of simpler ones, which makes integration and binomial expansion possible.",
   "Distinct linear factors: \\(\\dfrac{px + q}{(x - a)(x - b)} \\equiv \\dfrac{A}{x - a} + \\dfrac{B}{x - b}\\).",
   "Repeated factor: \\(\\dfrac{\\ldots}{(x - a)(x - b)^2} \\equiv \\dfrac{A}{x - a} + \\dfrac{B}{x - b} + \\dfrac{C}{(x - b)^2}\\). You need all three terms.",
   "Find the constants by multiplying through, then substituting values that make a bracket zero. Compare coefficients (for example of \\(x^2\\)) for any constant you still need.",
   "Improper fractions (top degree ≥ bottom degree) need a polynomial part first: divide, or write the identity with a constant or linear term in front.",
   "Check by substituting a convenient value of x, such as \\(x = 0\\), into both sides."
  ],
  "examples": [
   {
    "q": "Express \\(\\dfrac{5x + 1}{(x - 1)(x + 2)}\\) in partial fractions.",
    "steps": [
     "\\(5x + 1 \\equiv A(x + 2) + B(x - 1)\\).",
     "\\(x = 1\\): \\(6 = 3A\\), so \\(A = 2\\).",
     "\\(x = -2\\): \\(-9 = -3B\\), so \\(B = 3\\).",
     "\\(\\dfrac{2}{x - 1} + \\dfrac{3}{x + 2}\\)."
    ]
   }
  ],
  "terms": [
   "partial fractions",
   "identity",
   "repeated factor",
   "improper fraction",
   "compare coefficients"
  ],
  "examiner": [
   "correct form including the repeated term",
   "values substituted into the identity",
   "coefficients compared",
   "answer written as partial fractions"
  ],
  "mistake": "Leaving out the \\(\\frac{B}{x - b}\\) term when there is a repeated factor, and forgetting the polynomial part of an improper fraction.",
  "questions": [
   {
    "q": "Express \\(\\dfrac{2x^2 + 13x + 2}{(2x - 1)(x + 1)^2}\\) in the form \\(\\dfrac{A}{2x - 1} + \\dfrac{B}{x + 1} + \\dfrac{C}{(x + 1)^2}\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(2x^2 + 13x + 2 \\equiv A(x + 1)^2 + B(2x - 1)(x + 1) + C(2x - 1)\\)",
     "A1: \\(C = 3\\) (from \\(x = -1\\))",
     "A1: \\(A = 4\\) (from \\(x = \\frac{1}{2}\\))",
     "A1: \\(B = -1\\) (comparing \\(x^2\\): \\(2 = A + 2B\\))"
    ],
    "ans": "\\(\\dfrac{4}{2x - 1} - \\dfrac{1}{x + 1} + \\dfrac{3}{(x + 1)^2}\\)",
    "check": {
     "v": [
      4,
      -1,
      3
     ],
     "hint": "A, B and C"
    },
    "worked": [
     "\\(2x^2 + 13x + 2 \\equiv A(x + 1)^2 + B(2x - 1)(x + 1) + C(2x - 1)\\).",
     "\\(x = -1\\): \\(2 - 13 + 2 = -3C\\), so \\(-9 = -3C\\) and \\(C = 3\\).",
     "\\(x = \\frac{1}{2}\\): \\(\\frac{1}{2} + \\frac{13}{2} + 2 = \\frac{9}{4}A\\), so \\(9 = \\frac{9}{4}A\\) and \\(A = 4\\).",
     "\\(x^2\\) terms: \\(2 = A + 2B = 4 + 2B\\), so \\(B = -1\\)."
    ]
   },
   {
    "q": "Express \\(\\dfrac{2x^2 + 2x - 3}{(x + 1)(x - 2)}\\) in the form \\(A + \\dfrac{B}{x + 1} + \\dfrac{C}{x - 2}\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(A = 2\\)",
     "M1: \\(2x^2 + 2x - 3 \\equiv A(x + 1)(x - 2) + B(x - 2) + C(x + 1)\\)",
     "A1: \\(B = 1\\)",
     "A1: \\(C = 3\\)"
    ],
    "ans": "\\(2 + \\dfrac{1}{x + 1} + \\dfrac{3}{x - 2}\\)",
    "check": {
     "v": [
      2,
      1,
      3
     ],
     "hint": "A, B and C"
    },
    "worked": [
     "The degrees are equal, so there is a constant term. Comparing \\(x^2\\) coefficients gives \\(A = 2\\).",
     "\\(2x^2 + 2x - 3 \\equiv 2(x + 1)(x - 2) + B(x - 2) + C(x + 1)\\).",
     "\\(x = -1\\): \\(2 - 2 - 3 = -3B\\), so \\(B = 1\\).",
     "\\(x = 2\\): \\(8 + 4 - 3 = 3C\\), so \\(C = 3\\)."
    ]
   }
  ]
 },
 "ma-p4-alg.2": {
  "title": "Parametric equations",
  "notes": [
   "A parametric curve gives x and y separately in terms of a parameter, usually t or θ: \\(x = f(t)\\), \\(y = g(t)\\).",
   "To find a Cartesian equation, eliminate the parameter: make t the subject of one equation and substitute, or use an identity such as \\(\\sin^2 t + \\cos^2 t = 1\\) or \\(\\cos 2t = 1 - 2\\sin^2 t\\).",
   "The domain of the Cartesian equation comes from the range of x over the given values of t. State it when the question asks.",
   "To find where a curve meets a line, substitute the parametric forms into the line's equation, solve for t, then find x and y.",
   "To find the value of t at a point, solve the easier of the two equations and check it in the other one."
  ],
  "examples": [
   {
    "q": "Find a Cartesian equation for \\(x = t + 2\\), \\(y = t^2\\).",
    "steps": [
     "\\(t = x - 2\\).",
     "\\(y = (x - 2)^2\\)."
    ]
   }
  ],
  "terms": [
   "parameter",
   "parametric equations",
   "Cartesian equation",
   "eliminate",
   "domain"
  ],
  "examiner": [
   "identity used to eliminate t",
   "Cartesian equation in the form asked",
   "domain from the range of x",
   "t found before the coordinates"
  ],
  "mistake": "Giving only values of t when the question asks for coordinates, and leaving out the domain of the Cartesian equation.",
  "questions": [
   {
    "q": "A curve has parametric equations \\(x = 3\\sin t\\), \\(y = \\cos 2t\\), \\(-\\frac{\\pi}{2} \\leq t \\leq \\frac{\\pi}{2}\\). Find a Cartesian equation in the form \\(y = f(x)\\), state its domain, and find the x-coordinates where the curve meets the x-axis.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: uses \\(\\cos 2t = 1 - 2\\sin^2 t\\)",
     "A1: \\(y = 1 - \\frac{2x^2}{9}\\)",
     "B1: \\(-3 \\leq x \\leq 3\\)",
     "M1: sets \\(1 - \\frac{2x^2}{9} = 0\\)",
     "A1: \\(x = \\pm\\frac{3}{\\sqrt{2}} = \\pm\\frac{3\\sqrt{2}}{2}\\)"
    ],
    "ans": "\\(y = 1 - \\frac{2x^2}{9}\\), \\(-3 \\leq x \\leq 3\\); \\(x = \\pm\\frac{3\\sqrt{2}}{2}\\)",
    "check": {
     "v": [
      2.1213203435596424,
      -2.1213203435596424
     ],
     "hint": "both x values"
    },
    "worked": [
     "\\(\\sin t = \\frac{x}{3}\\), so \\(y = 1 - 2\\sin^2 t = 1 - \\frac{2x^2}{9}\\).",
     "For \\(-\\frac{\\pi}{2} \\leq t \\leq \\frac{\\pi}{2}\\), \\(\\sin t\\) takes every value from −1 to 1, so \\(-3 \\leq x \\leq 3\\).",
     "\\(y = 0\\): \\(x^2 = \\frac{9}{2}\\), so \\(x = \\pm\\frac{3\\sqrt{2}}{2} \\approx \\pm 2.12\\)."
    ]
   },
   {
    "q": "A curve has parametric equations \\(x = t - 2\\), \\(y = t^2 + 1\\). Find the coordinates of the points where it meets the line \\(y = 3x + 11\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(t^2 + 1 = 3(t - 2) + 11\\)",
     "A1: \\(t^2 - 3t - 4 = 0\\), so \\(t = 4\\) or \\(t = -1\\)",
     "M1: substitutes a value of t into both equations",
     "A1: \\((2, 17)\\) and \\((-3, 2)\\)"
    ],
    "ans": "\\((2, 17)\\) and \\((-3, 2)\\)",
    "check": {
     "v": [
      2,
      17,
      -3,
      2
     ],
     "hint": "both points' coordinates"
    },
    "worked": [
     "\\(t^2 + 1 = 3t - 6 + 11 \\Rightarrow t^2 - 3t - 4 = 0 \\Rightarrow (t - 4)(t + 1) = 0\\).",
     "\\(t = 4\\): \\((2, 17)\\). \\(t = -1\\): \\((-3, 2)\\)."
    ]
   }
  ]
 },
 "ma-p4-alg.3": {
  "title": "The binomial series for any rational n",
  "notes": [
   "For any rational n, \\((1 + x)^n = 1 + nx + \\dfrac{n(n - 1)}{2!}x^2 + \\dfrac{n(n - 1)(n - 2)}{3!}x^3 + \\ldots\\), valid for \\(|x| < 1\\).",
   "When n is negative or a fraction, the series never ends, so you give the first few terms and the validity.",
   "For \\((a + bx)^n\\), take out \\(a^n\\) first: \\((a + bx)^n = a^n\\left(1 + \\frac{b}{a}x\\right)^n\\), valid for \\(\\left|\\frac{bx}{a}\\right| < 1\\), that is \\(|x| < \\frac{|a|}{|b|}\\).",
   "Put the whole term in brackets before squaring or cubing: \\(\\left(-\\frac{3x}{4}\\right)^2 = \\frac{9x^2}{16}\\), which is positive.",
   "To approximate a value, choose x so that the bracket matches and x is small, then substitute into the expansion. Show the working; a calculator value alone gets no credit.",
   "Combine with partial fractions to expand harder rational functions: expand each fraction, then add."
  ],
  "examples": [
   {
    "q": "Expand \\((1 + x)^{-1}\\) up to the term in \\(x^3\\), and state the validity.",
    "steps": [
     "\\(n = -1\\): \\(1 + (-1)x + \\frac{(-1)(-2)}{2}x^2 + \\frac{(-1)(-2)(-3)}{6}x^3\\).",
     "\\(= 1 - x + x^2 - x^3\\), valid for \\(|x| < 1\\)."
    ]
   }
  ],
  "terms": [
   "binomial series",
   "rational index",
   "validity",
   "convergence",
   "approximation"
  ],
  "examiner": [
   "\\(a^n\\) taken out correctly",
   "brackets round each power",
   "validity given with a modulus",
   "approximation working shown"
  ],
  "mistake": "Taking out the wrong factor, for example writing \\((4 + x)^{-\\frac{1}{2}} = 4(1 + \\ldots)\\) instead of \\(\\frac{1}{2}(1 + \\ldots)\\), and losing the minus signs when cubing.",
  "questions": [
   {
    "q": "Find the binomial expansion of \\(\\sqrt{4 - 3x}\\), in ascending powers of x, up to and including the term in \\(x^3\\). State the values of x for which it is valid.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(2\\left(1 - \\frac{3x}{4}\\right)^{\\frac{1}{2}}\\)",
     "M1: correct binomial structure for \\(n = \\frac{1}{2}\\)",
     "A1: \\(2 - \\frac{3}{4}x\\)",
     "A1: \\(-\\frac{9}{64}x^2 - \\frac{27}{512}x^3\\)",
     "B1: \\(|x| < \\frac{4}{3}\\)"
    ],
    "ans": "\\(2 - \\frac{3}{4}x - \\frac{9}{64}x^2 - \\frac{27}{512}x^3\\), valid for \\(|x| < \\frac{4}{3}\\)",
    "check": {
     "v": [
      2,
      -0.75,
      -0.140625,
      -0.052734375
     ],
     "hint": "the four coefficients, constant term first"
    },
    "worked": [
     "\\(\\sqrt{4 - 3x} = 2\\left(1 - \\frac{3x}{4}\\right)^{\\frac{1}{2}}\\).",
     "\\(\\left(1 + u\\right)^{\\frac{1}{2}} = 1 + \\frac{1}{2}u - \\frac{1}{8}u^2 + \\frac{1}{16}u^3\\) with \\(u = -\\frac{3x}{4}\\).",
     "\\(= 1 - \\frac{3}{8}x - \\frac{9}{128}x^2 - \\frac{27}{1024}x^3\\).",
     "Times 2: \\(2 - \\frac{3}{4}x - \\frac{9}{64}x^2 - \\frac{27}{512}x^3\\). Valid for \\(\\left|\\frac{3x}{4}\\right| < 1\\), so \\(|x| < \\frac{4}{3}\\)."
    ]
   },
   {
    "q": "Use your expansion of \\(\\sqrt{4 - 3x}\\) with a suitable value of x to estimate \\(\\sqrt{3.88}\\), giving your answer to 6 decimal places.",
    "marks": 2,
    "kind": "method",
    "ms": [
     "M1: \\(x = 0.04\\) substituted into the expansion",
     "A1: 1.969772"
    ],
    "ans": "1.969772",
    "check": {
     "v": [
      1.969772
     ],
     "tol": 1e-06,
     "hint": "your estimate"
    },
    "worked": [
     "\\(4 - 3x = 3.88\\) when \\(x = 0.04\\), which is small and inside the validity.",
     "\\(2 - 0.03 - 0.000225 - 0.000003375 = 1.969771625 \\approx 1.969772\\)."
    ]
   },
   {
    "q": "Expand \\(\\dfrac{1 + x}{(1 - 2x)^2}\\) in ascending powers of x up to the term in \\(x^2\\), and state the validity.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\((1 - 2x)^{-2} = 1 + (-2)(-2x) + \\frac{(-2)(-3)}{2}(-2x)^2\\)",
     "A1: \\(1 + 4x + 12x^2\\)",
     "A1: \\(1 + 5x + 16x^2\\)",
     "B1: \\(|x| < \\frac{1}{2}\\)"
    ],
    "ans": "\\(1 + 5x + 16x^2\\), valid for \\(|x| < \\frac{1}{2}\\)",
    "check": {
     "v": [
      1,
      5,
      16
     ],
     "hint": "the three coefficients"
    },
    "worked": [
     "\\((1 - 2x)^{-2} = 1 + 4x + 12x^2 + \\ldots\\)",
     "\\((1 + x)(1 + 4x + 12x^2) = 1 + 4x + 12x^2 + x + 4x^2 + \\ldots = 1 + 5x + 16x^2\\).",
     "Valid for \\(|2x| < 1\\), so \\(|x| < \\frac{1}{2}\\)."
    ]
   }
  ]
 },
 "ma-p4-diff.0": {
  "title": "Implicit differentiation",
  "notes": [
   "When y is not the subject, differentiate every term with respect to x. A term in y picks up a factor \\(\\frac{dy}{dx}\\) by the chain rule: \\(\\frac{d}{dx}(y^2) = 2y\\frac{dy}{dx}\\).",
   "Terms with both x and y need the product rule: \\(\\frac{d}{dx}(xy) = y + x\\frac{dy}{dx}\\).",
   "Constants differentiate to 0, including the number on the right-hand side.",
   "Collect the \\(\\frac{dy}{dx}\\) terms on one side, factorise, and divide.",
   "Stationary points: set \\(\\frac{dy}{dx} = 0\\), which usually gives a relation between x and y. Substitute it back into the curve's equation.",
   "Exponentials: \\(\\frac{d}{dx}(a^x) = a^x \\ln a\\), which you can prove by writing \\(y = a^x\\) and differentiating \\(\\ln y = x\\ln a\\)."
  ],
  "examples": [
   {
    "q": "Find \\(\\frac{dy}{dx}\\) for \\(x^2 + y^2 = 25\\).",
    "steps": [
     "\\(2x + 2y\\frac{dy}{dx} = 0\\).",
     "\\(\\frac{dy}{dx} = -\\frac{x}{y}\\)."
    ]
   }
  ],
  "terms": [
   "implicit",
   "chain rule",
   "product rule",
   "stationary point",
   "tangent",
   "normal"
  ],
  "examiner": [
   "\\(\\frac{dy}{dx}\\) attached to every y term",
   "product rule on xy terms",
   "\\(\\frac{dy}{dx}\\) made the subject",
   "normal gradient is the negative reciprocal"
  ],
  "mistake": "Differentiating \\(3xy\\) as \\(3\\frac{dy}{dx}\\), and leaving the constant on the right as a nonzero number after differentiating.",
  "questions": [
   {
    "q": "A curve has equation \\(x^2 + 2xy - y^2 = 7\\). Find \\(\\frac{dy}{dx}\\) in terms of x and y, and find the equation of the normal at \\((2, 1)\\) in the form \\(ax + by + c = 0\\), where a, b and c are integers.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(2x + 2y + 2x\\frac{dy}{dx} - 2y\\frac{dy}{dx} = 0\\) (product rule and chain rule)",
     "A1: \\(\\frac{dy}{dx} = \\frac{x + y}{y - x}\\)",
     "M1: substitutes \\((2, 1)\\): \\(\\frac{dy}{dx} = -3\\)",
     "M1: normal gradient \\(\\frac{1}{3}\\)",
     "M1: \\(y - 1 = \\frac{1}{3}(x - 2)\\)",
     "A1: \\(x - 3y + 1 = 0\\)"
    ],
    "ans": "\\(\\frac{dy}{dx} = \\frac{x + y}{y - x}\\); normal \\(x - 3y + 1 = 0\\)",
    "check": {
     "v": [
      1,
      -3,
      1
     ],
     "hint": "a, b and c, with a = 1"
    },
    "worked": [
     "\\(2x + \\left(2y + 2x\\frac{dy}{dx}\\right) - 2y\\frac{dy}{dx} = 0\\).",
     "\\(\\frac{dy}{dx}(2x - 2y) = -(2x + 2y)\\), so \\(\\frac{dy}{dx} = \\frac{x + y}{y - x}\\).",
     "At \\((2, 1)\\): \\(\\frac{3}{-1} = -3\\), so the normal gradient is \\(\\frac{1}{3}\\).",
     "\\(y - 1 = \\frac{1}{3}(x - 2) \\Rightarrow 3y - 3 = x - 2 \\Rightarrow x - 3y + 1 = 0\\)."
    ]
   },
   {
    "q": "Find the coordinates of the stationary points on the curve \\(x^2 + xy + y^2 = 12\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(2x + y + x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0\\)",
     "M1: sets \\(\\frac{dy}{dx} = 0\\): \\(y = -2x\\)",
     "M1: substitutes into the curve: \\(3x^2 = 12\\)",
     "A1: \\(x = \\pm 2\\)",
     "A1: \\((2, -4)\\) and \\((-2, 4)\\)"
    ],
    "ans": "\\((2, -4)\\) and \\((-2, 4)\\)",
    "check": {
     "v": [
      2,
      -4,
      -2,
      4
     ],
     "hint": "both points' coordinates"
    },
    "worked": [
     "\\(\\frac{dy}{dx} = -\\frac{2x + y}{x + 2y}\\).",
     "\\(\\frac{dy}{dx} = 0 \\Rightarrow y = -2x\\).",
     "\\(x^2 - 2x^2 + 4x^2 = 12 \\Rightarrow x^2 = 4\\).",
     "\\(x = 2, y = -4\\) and \\(x = -2, y = 4\\)."
    ]
   }
  ]
 },
 "ma-p4-diff.1": {
  "title": "Parametric differentiation",
  "notes": [
   "For \\(x = f(t)\\), \\(y = g(t)\\): \\(\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}\\).",
   "Find the value of t at the point first, then the gradient and the coordinates from t.",
   "Tangent: \\(y - y_1 = m(x - x_1)\\). Normal: gradient \\(-\\frac{1}{m}\\).",
   "Stationary points: \\(\\frac{dy}{dt} = 0\\) (with \\(\\frac{dx}{dt} \\neq 0\\)). Vertical tangents: \\(\\frac{dx}{dt} = 0\\).",
   "Give exact gradients when the question asks, for example \\(-\\frac{2\\sqrt{3}}{9}\\)."
  ],
  "examples": [
   {
    "q": "Find \\(\\frac{dy}{dx}\\) for \\(x = t^2\\), \\(y = 2t\\).",
    "steps": [
     "\\(\\frac{dx}{dt} = 2t\\) and \\(\\frac{dy}{dt} = 2\\).",
     "\\(\\frac{dy}{dx} = \\frac{2}{2t} = \\frac{1}{t}\\)."
    ]
   }
  ],
  "terms": [
   "parameter",
   "chain rule",
   "tangent",
   "normal",
   "gradient"
  ],
  "examiner": [
   "\\(\\frac{dy}{dt} \\div \\frac{dx}{dt}\\) the right way up",
   "t value used for the point",
   "normal gradient is the negative reciprocal",
   "integer form when asked"
  ],
  "mistake": "Dividing \\(\\frac{dx}{dt}\\) by \\(\\frac{dy}{dt}\\), and substituting t into the line equation instead of x and y.",
  "questions": [
   {
    "q": "A curve has parametric equations \\(x = 2t + 1\\), \\(y = t^3 - 3t\\). Find the equation of the normal at the point where \\(t = 2\\), in the form \\(ax + by + c = 0\\), where a, b and c are integers.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{dy}{dx} = \\frac{3t^2 - 3}{2}\\)",
     "A1: gradient \\(\\frac{9}{2}\\) at \\(t = 2\\)",
     "B1: point \\((5, 2)\\)",
     "M1: \\(y - 2 = -\\frac{2}{9}(x - 5)\\)",
     "A1: \\(2x + 9y - 28 = 0\\)"
    ],
    "ans": "\\(2x + 9y - 28 = 0\\)",
    "check": {
     "v": [
      2,
      9,
      -28
     ],
     "hint": "a, b and c"
    },
    "worked": [
     "\\(\\frac{dy}{dx} = \\frac{3t^2 - 3}{2}\\), which is \\(\\frac{9}{2}\\) at \\(t = 2\\).",
     "At \\(t = 2\\): \\(x = 5\\), \\(y = 8 - 6 = 2\\).",
     "Normal gradient \\(-\\frac{2}{9}\\): \\(9(y - 2) = -2(x - 5)\\).",
     "\\(2x + 9y - 28 = 0\\)."
    ]
   },
   {
    "q": "A curve has parametric equations \\(x = 3\\sin t\\), \\(y = 2\\cos t\\). Find the exact gradient of the curve at the point where \\(t = \\frac{\\pi}{6}\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{dy}{dx} = \\frac{-2\\sin t}{3\\cos t}\\)",
     "M1: substitutes \\(t = \\frac{\\pi}{6}\\)",
     "A1: \\(-\\frac{2\\sqrt{3}}{9}\\)"
    ],
    "ans": "\\(-\\frac{2\\sqrt{3}}{9}\\)",
    "check": {
     "v": [
      -0.38490017945975047
     ]
    },
    "worked": [
     "\\(\\frac{dy}{dx} = \\frac{-2\\sin t}{3\\cos t} = -\\frac{2}{3}\\tan t\\).",
     "\\(\\tan\\frac{\\pi}{6} = \\frac{1}{\\sqrt{3}}\\), so \\(\\frac{dy}{dx} = -\\frac{2}{3\\sqrt{3}} = -\\frac{2\\sqrt{3}}{9}\\)."
    ]
   }
  ]
 },
 "ma-p4-diff.2": {
  "title": "Connected rates of change and forming differential equations",
  "notes": [
   "Link rates with the chain rule, for example \\(\\dfrac{dV}{dt} = \\dfrac{dV}{dr} \\times \\dfrac{dr}{dt}\\).",
   "Write down the formula linking the two quantities (volume and radius, area and side), differentiate it, then substitute values at the end.",
   "'Increasing at a rate of 5' means \\(\\frac{dV}{dt} = 5\\). Decreasing means the rate is negative.",
   "'The rate of change of P is proportional to P' means \\(\\frac{dP}{dt} = kP\\). Decide the sign of k from the context, or write \\(-k\\) with \\(k > 0\\) for a decrease.",
   "Use given information (an initial rate, for example) to find the constant of proportionality.",
   "Keep units consistent and give units in the answer."
  ],
  "examples": [
   {
    "q": "The radius of a sphere increases at 0.2 cm s⁻¹. Find the rate of increase of the volume when \\(r = 5\\) cm.",
    "steps": [
     "\\(V = \\frac{4}{3}\\pi r^3\\), so \\(\\frac{dV}{dr} = 4\\pi r^2\\).",
     "\\(\\frac{dV}{dt} = 4\\pi(25)(0.2) = 20\\pi \\approx 62.8\\) cm³ s⁻¹."
    ]
   }
  ],
  "terms": [
   "rate of change",
   "chain rule",
   "proportional",
   "differential equation",
   "constant of proportionality"
  ],
  "examiner": [
   "chain rule written out",
   "correct formula differentiated",
   "values substituted at the end",
   "sign of the rate matches the context"
  ],
  "mistake": "Substituting the value of r before differentiating, and using \\(+k\\) for a quantity that decreases.",
  "questions": [
   {
    "q": "The volume of a cube increases at a constant rate of 6 cm³ s⁻¹. Find the rate at which the side length increases, and the rate at which the surface area increases, when the side length is 4 cm.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(\\frac{dV}{dx} = 3x^2\\)",
     "M1: \\(\\frac{dx}{dt} = \\frac{dV}{dt} \\div \\frac{dV}{dx}\\)",
     "A1: \\(\\frac{dx}{dt} = 0.125\\) cm s⁻¹",
     "M1: \\(\\frac{dA}{dt} = 12x\\frac{dx}{dt}\\)",
     "A1: 6 cm² s⁻¹"
    ],
    "ans": "\\(0.125\\) cm s⁻¹ and 6 cm² s⁻¹",
    "check": {
     "v": [
      0.125,
      6
     ],
     "hint": "dx/dt, then dA/dt"
    },
    "worked": [
     "\\(V = x^3\\), so \\(\\frac{dV}{dx} = 3x^2 = 48\\) at \\(x = 4\\).",
     "\\(\\frac{dx}{dt} = \\frac{6}{48} = 0.125\\) cm s⁻¹.",
     "\\(A = 6x^2\\), so \\(\\frac{dA}{dt} = 12x\\frac{dx}{dt} = 48 \\times 0.125 = 6\\) cm² s⁻¹."
    ]
   },
   {
    "q": "The rate at which a population P decreases is proportional to \\(\\sqrt{P}\\). Write down a differential equation for P. Initially \\(P = 400\\) and P is decreasing at 10 per year. Find the constant of proportionality.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: \\(\\frac{dP}{dt} = -k\\sqrt{P}\\)",
     "M1: \\(-10 = -k\\sqrt{400}\\)",
     "A1: \\(k = 0.5\\)"
    ],
    "ans": "\\(\\frac{dP}{dt} = -k\\sqrt{P}\\), \\(k = 0.5\\)",
    "check": {
     "v": [
      0.5
     ],
     "hint": "the value of k"
    },
    "worked": [
     "Decreasing and proportional to \\(\\sqrt{P}\\): \\(\\frac{dP}{dt} = -k\\sqrt{P}\\), \\(k > 0\\).",
     "\\(-10 = -k \\times 20\\), so \\(k = 0.5\\)."
    ]
   }
  ]
 },
 "ma-p4-int.0": {
  "title": "Integration by substitution",
  "notes": [
   "Substitution turns an integral in x into a simpler one in u. Choose u so that its derivative appears (up to a constant), or so that an awkward bracket or root becomes simple.",
   "Replace everything: write x and dx in terms of u and du, for example \\(u = 2x - 1 \\Rightarrow x = \\frac{u + 1}{2}\\), \\(dx = \\frac{1}{2}du\\).",
   "For a definite integral, change the limits to u values. Then you never need to go back to x.",
   "For an indefinite integral, write the answer in terms of x and add c.",
   "Common patterns: \\(\\int f'(x)[f(x)]^n\\,dx = \\frac{[f(x)]^{n + 1}}{n + 1} + c\\) and \\(\\int\\frac{f'(x)}{f(x)}\\,dx = \\ln|f(x)| + c\\).",
   "Questions usually give the substitution. Use the one given."
  ],
  "examples": [
   {
    "q": "Use \\(u = x^2 + 1\\) to find \\(\\int 2x(x^2 + 1)^3\\,dx\\).",
    "steps": [
     "\\(\\frac{du}{dx} = 2x\\), so \\(2x\\,dx = du\\).",
     "\\(\\int u^3\\,du = \\frac{u^4}{4} + c = \\frac{(x^2 + 1)^4}{4} + c\\)."
    ]
   }
  ],
  "terms": [
   "substitution",
   "limits",
   "du",
   "reverse chain rule",
   "definite integral"
  ],
  "examiner": [
   "dx replaced correctly",
   "limits changed to u",
   "integrand fully in u",
   "exact answer"
  ],
  "mistake": "Changing the integrand to u but leaving the x limits in place, or forgetting the factor from \\(dx = \\frac{1}{2}du\\).",
  "questions": [
   {
    "q": "Use the substitution \\(u = 2x - 1\\) to find the exact value of \\(\\displaystyle\\int_1^5 x\\sqrt{2x - 1}\\,dx\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: \\(dx = \\frac{1}{2}du\\) and \\(x = \\frac{u + 1}{2}\\)",
     "M1: \\(\\frac{1}{4}\\int(u^{\\frac{3}{2}} + u^{\\frac{1}{2}})\\,du\\)",
     "B1: limits 1 and 9",
     "M1: integrates to \\(\\frac{2}{5}u^{\\frac{5}{2}}\\) and \\(\\frac{2}{3}u^{\\frac{3}{2}}\\)",
     "M1: substitutes the u limits",
     "A1: \\(\\frac{428}{15}\\)"
    ],
    "ans": "\\(\\frac{428}{15}\\)",
    "check": {
     "v": [
      28.533333333333335
     ]
    },
    "worked": [
     "\\(u = 2x - 1\\): \\(x = \\frac{u + 1}{2}\\), \\(dx = \\frac{1}{2}du\\); \\(x = 1 \\to u = 1\\), \\(x = 5 \\to u = 9\\).",
     "\\(\\int_1^9 \\frac{u + 1}{2}u^{\\frac{1}{2}} \\cdot \\frac{1}{2}\\,du = \\frac{1}{4}\\int_1^9(u^{\\frac{3}{2}} + u^{\\frac{1}{2}})\\,du\\).",
     "\\(= \\frac{1}{4}\\left[\\frac{2}{5}u^{\\frac{5}{2}} + \\frac{2}{3}u^{\\frac{3}{2}}\\right]_1^9 = \\frac{1}{4}\\left[\\left(\\frac{486}{5} + 18\\right) - \\left(\\frac{2}{5} + \\frac{2}{3}\\right)\\right]\\).",
     "\\(= \\frac{1}{4} \\times \\frac{1712}{15} = \\frac{428}{15}\\)."
    ]
   },
   {
    "q": "Use the substitution \\(u = \\cos x\\) to find the exact value of \\(\\displaystyle\\int_0^{\\pi/3}\\sin x\\cos^3 x\\,dx\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(du = -\\sin x\\,dx\\)",
     "B1: limits 1 and \\(\\frac{1}{2}\\)",
     "M1: \\(-\\int_1^{1/2}u^3\\,du\\)",
     "A1: \\(\\frac{15}{64}\\)"
    ],
    "ans": "\\(\\frac{15}{64}\\)",
    "check": {
     "v": [
      0.234375
     ]
    },
    "worked": [
     "\\(du = -\\sin x\\,dx\\); \\(x = 0 \\to u = 1\\), \\(x = \\frac{\\pi}{3} \\to u = \\frac{1}{2}\\).",
     "\\(-\\int_1^{1/2}u^3\\,du = \\int_{1/2}^1 u^3\\,du = \\left[\\frac{u^4}{4}\\right]_{1/2}^1\\).",
     "\\(= \\frac{1}{4} - \\frac{1}{64} = \\frac{15}{64}\\)."
    ]
   }
  ]
 },
 "ma-p4-int.1": {
  "title": "Integration by parts",
  "notes": [
   "\\(\\displaystyle\\int u\\frac{dv}{dx}\\,dx = uv - \\int v\\frac{du}{dx}\\,dx\\).",
   "Choose u to be the part that gets simpler when differentiated: a power of x, or \\(\\ln x\\) (which you can't integrate directly).",
   "With \\(\\ln x\\), always let \\(u = \\ln x\\). This is also how to integrate \\(\\ln x\\) on its own: write it as \\(1 \\times \\ln x\\).",
   "Some integrals need parts twice, for example \\(\\int x^2e^x\\,dx\\). Keep the signs carefully on the second application.",
   "For definite integrals, apply the limits to the uv term as well as the remaining integral."
  ],
  "examples": [
   {
    "q": "Find \\(\\int xe^x\\,dx\\).",
    "steps": [
     "\\(u = x\\), \\(\\frac{dv}{dx} = e^x\\), so \\(\\frac{du}{dx} = 1\\), \\(v = e^x\\).",
     "\\(xe^x - \\int e^x\\,dx = xe^x - e^x + c\\)."
    ]
   }
  ],
  "terms": [
   "integration by parts",
   "u and dv/dx",
   "definite integral",
   "ln x"
  ],
  "examiner": [
   "sensible choice of u",
   "formula applied with the right sign",
   "limits applied to every term",
   "exact form"
  ],
  "mistake": "Choosing \\(u = e^x\\) or \\(\\frac{dv}{dx} = \\ln x\\), which makes the integral harder, and losing a minus sign on the second application.",
  "questions": [
   {
    "q": "Find the exact value of \\(\\displaystyle\\int_1^e x^2\\ln x\\,dx\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(u = \\ln x\\), \\(\\frac{dv}{dx} = x^2\\)",
     "A1: \\(\\frac{x^3}{3}\\ln x - \\int\\frac{x^2}{3}\\,dx\\)",
     "A1: \\(\\frac{x^3}{3}\\ln x - \\frac{x^3}{9}\\)",
     "M1: substitutes the limits",
     "A1: \\(\\frac{2e^3 + 1}{9}\\)"
    ],
    "ans": "\\(\\frac{2e^3 + 1}{9}\\)",
    "check": {
     "v": [
      4.57456376070837
     ]
    },
    "worked": [
     "\\(u = \\ln x\\), \\(v = \\frac{x^3}{3}\\): \\(\\int x^2\\ln x\\,dx = \\frac{x^3}{3}\\ln x - \\int\\frac{x^3}{3} \\cdot \\frac{1}{x}\\,dx = \\frac{x^3}{3}\\ln x - \\frac{x^3}{9}\\).",
     "At e: \\(\\frac{e^3}{3} - \\frac{e^3}{9} = \\frac{2e^3}{9}\\). At 1: \\(0 - \\frac{1}{9}\\).",
     "Answer: \\(\\frac{2e^3}{9} + \\frac{1}{9} = \\frac{2e^3 + 1}{9}\\)."
    ]
   },
   {
    "q": "Find the exact value of \\(\\displaystyle\\int_0^1 x^2e^x\\,dx\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: first application: \\(x^2e^x - \\int 2xe^x\\,dx\\)",
     "M1: second application on \\(\\int 2xe^x\\,dx\\)",
     "A1: \\(e^x(x^2 - 2x + 2)\\)",
     "M1: substitutes the limits",
     "A1: \\(e - 2\\)"
    ],
    "ans": "\\(e - 2\\)",
    "check": {
     "v": [
      0.7182818284590451
     ]
    },
    "worked": [
     "\\(\\int x^2e^x\\,dx = x^2e^x - \\int 2xe^x\\,dx\\).",
     "\\(\\int 2xe^x\\,dx = 2xe^x - 2e^x\\).",
     "So \\(\\int x^2e^x\\,dx = e^x(x^2 - 2x + 2)\\).",
     "\\([e(1) ] - [2] = e - 2\\)."
    ]
   },
   {
    "q": "Find the exact value of \\(\\displaystyle\\int_0^{\\pi/2} x\\cos 2x\\,dx\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(u = x\\), \\(v = \\frac{1}{2}\\sin 2x\\)",
     "A1: \\(\\frac{x}{2}\\sin 2x + \\frac{1}{4}\\cos 2x\\)",
     "M1: substitutes the limits",
     "A1: \\(-\\frac{1}{2}\\)"
    ],
    "ans": "\\(-\\frac{1}{2}\\)",
    "check": {
     "v": [
      -0.5
     ]
    },
    "worked": [
     "\\(\\int x\\cos 2x\\,dx = \\frac{x}{2}\\sin 2x - \\int\\frac{1}{2}\\sin 2x\\,dx = \\frac{x}{2}\\sin 2x + \\frac{1}{4}\\cos 2x\\).",
     "At \\(\\frac{\\pi}{2}\\): \\(0 + \\frac{1}{4}(-1) = -\\frac{1}{4}\\). At 0: \\(\\frac{1}{4}\\).",
     "\\(-\\frac{1}{4} - \\frac{1}{4} = -\\frac{1}{2}\\)."
    ]
   }
  ]
 },
 "ma-p4-int.2": {
  "title": "Integration using partial fractions",
  "notes": [
   "Split the fraction into partial fractions first, then integrate each term.",
   "\\(\\int\\frac{A}{ax + b}\\,dx = \\frac{A}{a}\\ln|ax + b| + c\\). Don't forget the \\(\\frac{1}{a}\\).",
   "A repeated term integrates to a power, not a log: \\(\\int\\frac{C}{(x + b)^2}\\,dx = -\\frac{C}{x + b} + c\\).",
   "Combine logs with the laws of logarithms to reach the form asked, for example \\(\\ln k\\) or \\(a + \\ln b\\).",
   "Improper fractions: divide first, so the polynomial part integrates separately."
  ],
  "examples": [
   {
    "q": "Find \\(\\displaystyle\\int\\frac{1}{x(x + 1)}\\,dx\\).",
    "steps": [
     "\\(\\frac{1}{x(x + 1)} = \\frac{1}{x} - \\frac{1}{x + 1}\\).",
     "\\(\\ln|x| - \\ln|x + 1| + c = \\ln\\left|\\frac{x}{x + 1}\\right| + c\\)."
    ]
   }
  ],
  "terms": [
   "partial fractions",
   "natural logarithm",
   "laws of logarithms",
   "repeated factor"
  ],
  "examiner": [
   "partial fractions correct first",
   "\\(\\frac{1}{a}\\) factor on each log",
   "repeated term integrated as a power",
   "logs combined to the form asked"
  ],
  "mistake": "Writing \\(\\int\\frac{4}{2x - 1}\\,dx = 4\\ln|2x - 1|\\) (it is \\(2\\ln|2x - 1|\\)), and integrating \\(\\frac{1}{(x + 1)^2}\\) as a log.",
  "questions": [
   {
    "q": "Given that \\(\\dfrac{5x + 1}{(x - 1)(x + 2)} \\equiv \\dfrac{2}{x - 1} + \\dfrac{3}{x + 2}\\), find \\(\\displaystyle\\int_2^4\\frac{5x + 1}{(x - 1)(x + 2)}\\,dx\\), giving your answer in the form \\(\\ln k\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(2\\ln|x - 1| + 3\\ln|x + 2|\\)",
     "M1: substitutes the limits",
     "M1: combines logs correctly",
     "A1: \\(\\ln\\frac{243}{8}\\)"
    ],
    "ans": "\\(\\ln\\frac{243}{8}\\)",
    "check": {
     "v": [
      3.4136199016607125
     ],
     "hint": "the exact value, for example ln(…)"
    },
    "worked": [
     "\\(\\left[2\\ln|x - 1| + 3\\ln|x + 2|\\right]_2^4 = (2\\ln 3 + 3\\ln 6) - (0 + 3\\ln 4)\\).",
     "\\(= 2\\ln 3 + 3\\ln\\frac{3}{2} = \\ln 9 + \\ln\\frac{27}{8} = \\ln\\frac{243}{8}\\)."
    ]
   },
   {
    "q": "Given that \\(\\dfrac{2x^2 + 13x + 2}{(2x - 1)(x + 1)^2} \\equiv \\dfrac{4}{2x - 1} - \\dfrac{1}{x + 1} + \\dfrac{3}{(x + 1)^2}\\), find the exact value of \\(\\displaystyle\\int_1^2\\frac{2x^2 + 13x + 2}{(2x - 1)(x + 1)^2}\\,dx\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(2\\ln|2x - 1|\\)",
     "M1: \\(-\\ln|x + 1|\\)",
     "M1: \\(-\\frac{3}{x + 1}\\)",
     "M1: substitutes the limits",
     "A1: \\(\\ln 6 + \\frac{1}{2}\\)"
    ],
    "ans": "\\(\\ln 6 + \\frac{1}{2}\\)",
    "check": {
     "v": [
      2.291759469228055
     ]
    },
    "worked": [
     "\\(\\int = 2\\ln|2x - 1| - \\ln|x + 1| - \\frac{3}{x + 1}\\).",
     "At 2: \\(2\\ln 3 - \\ln 3 - 1 = \\ln 3 - 1\\). At 1: \\(0 - \\ln 2 - \\frac{3}{2}\\).",
     "\\(\\ln 3 - 1 + \\ln 2 + \\frac{3}{2} = \\ln 6 + \\frac{1}{2}\\)."
    ]
   }
  ]
 },
 "ma-p4-int.3": {
  "title": "Separable differential equations",
  "notes": [
   "A first-order separable equation has the form \\(\\frac{dy}{dx} = f(x)g(y)\\). Separate: \\(\\int\\frac{1}{g(y)}\\,dy = \\int f(x)\\,dx\\).",
   "Add the constant c straight after integrating, on one side only. This is the general solution.",
   "Use the given condition to find c, giving the particular solution.",
   "For \\(\\frac{dP}{dt} = kP\\): \\(\\ln P = kt + c\\), so \\(P = Ae^{kt}\\). Similar forms come up for cooling and decay, for example \\(\\theta - 20 = Ae^{-kt}\\).",
   "Long-term behaviour: let \\(t \\to \\infty\\) and see what the exponential tends to.",
   "Read units carefully (thousands, minutes or hours), and answer in context."
  ],
  "examples": [
   {
    "q": "Solve \\(\\frac{dy}{dx} = xy\\), given \\(y = 2\\) when \\(x = 0\\).",
    "steps": [
     "\\(\\int\\frac{1}{y}\\,dy = \\int x\\,dx \\Rightarrow \\ln y = \\frac{x^2}{2} + c\\).",
     "\\(x = 0, y = 2\\): \\(c = \\ln 2\\).",
     "\\(y = 2e^{\\frac{x^2}{2}}\\)."
    ]
   }
  ],
  "terms": [
   "separable",
   "general solution",
   "particular solution",
   "constant of integration",
   "exponential model"
  ],
  "examiner": [
   "variables separated correctly",
   "+c added at the integration step",
   "c found from the condition",
   "answer in the form asked, in context"
  ],
  "mistake": "Adding c only after rearranging (so \\(y = e^{x^2/2} + c\\) instead of \\(Ae^{x^2/2}\\)), and leaving the answer as \\(\\ln y = \\ldots\\) when y is asked for.",
  "questions": [
   {
    "q": "Given that \\(y = 2\\) when \\(x = 0\\), solve \\((y + 1)\\frac{dy}{dx} = 3x^2\\), giving your answer in the form \\(y^2 + 2y = f(x)\\). Hence find the value of y when \\(x = 2\\), given that y is positive.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\int(y + 1)\\,dy = \\int 3x^2\\,dx\\)",
     "A1: \\(\\frac{y^2}{2} + y = x^3 + c\\)",
     "M1: uses \\(x = 0, y = 2\\): \\(c = 4\\)",
     "A1: \\(y^2 + 2y = 2x^3 + 8\\)",
     "A1: \\(y = 4\\)"
    ],
    "ans": "\\(y^2 + 2y = 2x^3 + 8\\); \\(y = 4\\)",
    "check": {
     "v": [
      4
     ],
     "hint": "y when x = 2"
    },
    "worked": [
     "\\(\\frac{y^2}{2} + y = x^3 + c\\). At \\(x = 0, y = 2\\): \\(2 + 2 = c\\), so \\(c = 4\\).",
     "\\(y^2 + 2y = 2x^3 + 8\\).",
     "\\(x = 2\\): \\(y^2 + 2y - 24 = 0 \\Rightarrow (y + 6)(y - 4) = 0\\). y is positive, so \\(y = 4\\)."
    ]
   },
   {
    "q": "The temperature θ °C of a drink t minutes after it is made satisfies \\(\\frac{d\\theta}{dt} = -k(\\theta - 20)\\). Initially \\(\\theta = 90\\), and after 10 minutes \\(\\theta = 60\\). Find k to 3 significant figures, and find how long the drink takes to cool to 30 °C.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\int\\frac{1}{\\theta - 20}\\,d\\theta = -\\int k\\,dt\\)",
     "A1: \\(\\ln(\\theta - 20) = -kt + c\\)",
     "M1: \\(\\theta - 20 = 70e^{-kt}\\)",
     "A1: \\(k = \\frac{1}{10}\\ln\\frac{7}{4} = 0.0560\\)",
     "M1: \\(10 = 70e^{-kt}\\)",
     "A1: \\(t = 34.8\\) minutes"
    ],
    "ans": "\\(k = 0.0560\\); 34.8 minutes",
    "check": {
     "v": [
      0.055961578793542265,
      34.772252516933335
     ],
     "tol": 0.003,
     "hint": "k, then the time"
    },
    "worked": [
     "\\(\\ln(\\theta - 20) = -kt + c\\), so \\(\\theta - 20 = Ae^{-kt}\\). At \\(t = 0\\): \\(A = 70\\).",
     "\\(t = 10\\): \\(40 = 70e^{-10k}\\), so \\(k = \\frac{1}{10}\\ln\\frac{7}{4} = 0.0560\\).",
     "\\(\\theta = 30\\): \\(e^{-kt} = \\frac{1}{7}\\), so \\(t = \\frac{\\ln 7}{k} = 34.8\\) minutes."
    ]
   }
  ]
 },
 "ma-p4-int.4": {
  "title": "Volumes of revolution",
  "notes": [
   "Rotating the region under \\(y = f(x)\\) between \\(x = a\\) and \\(x = b\\) through 360° about the x-axis gives volume \\(V = \\pi\\displaystyle\\int_a^b y^2\\,dx\\).",
   "Square the whole of y before integrating, expanding brackets first: \\((1 + \\frac{1}{x})^2 = 1 + \\frac{2}{x} + \\frac{1}{x^2}\\).",
   "For a parametric curve: \\(V = \\pi\\displaystyle\\int y^2\\frac{dx}{dt}\\,dt\\), with t limits.",
   "For a shape with a hole or between two curves, subtract the smaller volume from the larger.",
   "Give an exact answer (in terms of π) unless the question asks for a decimal."
  ],
  "examples": [
   {
    "q": "Find the volume formed when the region under \\(y = \\sqrt{x}\\) from \\(x = 0\\) to \\(x = 4\\) is rotated 360° about the x-axis.",
    "steps": [
     "\\(V = \\pi\\int_0^4 x\\,dx\\).",
     "\\(= \\pi\\left[\\frac{x^2}{2}\\right]_0^4 = 8\\pi\\)."
    ]
   }
  ],
  "terms": [
   "volume of revolution",
   "x-axis",
   "parametric",
   "exact form"
  ],
  "examiner": [
   "\\(\\pi\\int y^2\\) with the whole of y squared",
   "correct limits",
   "\\(\\frac{dx}{dt}\\) included for parametric curves",
   "exact answer"
  ],
  "mistake": "Squaring each term separately (\\(1 + \\frac{1}{x^2}\\) instead of \\(1 + \\frac{2}{x} + \\frac{1}{x^2}\\)), and forgetting π.",
  "questions": [
   {
    "q": "The region R is bounded by \\(y = 1 + \\frac{1}{x}\\), the x-axis and the lines \\(x = 1\\) and \\(x = 2\\). Find the exact volume formed when R is rotated through 360° about the x-axis.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\pi\\int y^2\\,dx\\)",
     "M1: \\(y^2 = 1 + \\frac{2}{x} + \\frac{1}{x^2}\\)",
     "A1: \\(x + 2\\ln x - \\frac{1}{x}\\)",
     "M1: substitutes the limits",
     "A1: \\(\\pi\\left(\\frac{3}{2} + 2\\ln 2\\right)\\)"
    ],
    "ans": "\\(\\pi\\left(\\frac{3}{2} + 2\\ln 2\\right)\\)",
    "check": {
     "v": [
      9.067561160991895
     ]
    },
    "worked": [
     "\\(V = \\pi\\int_1^2\\left(1 + \\frac{2}{x} + \\frac{1}{x^2}\\right)dx = \\pi\\left[x + 2\\ln x - \\frac{1}{x}\\right]_1^2\\).",
     "\\(= \\pi\\left[\\left(2 + 2\\ln 2 - \\frac{1}{2}\\right) - (1 + 0 - 1)\\right] = \\pi\\left(\\frac{3}{2} + 2\\ln 2\\right)\\)."
    ]
   },
   {
    "q": "A curve has parametric equations \\(x = t^2\\), \\(y = 2t\\), \\(t \\geq 0\\). The region between the curve, the x-axis and the line \\(x = 4\\) is rotated through 360° about the x-axis. Find the exact volume.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\pi\\int y^2\\frac{dx}{dt}\\,dt = \\pi\\int 4t^2 \\cdot 2t\\,dt\\)",
     "B1: t limits 0 and 2",
     "A1: \\(2\\pi t^4\\)",
     "A1: \\(32\\pi\\)"
    ],
    "ans": "\\(32\\pi\\)",
    "check": {
     "v": [
      100.53096491487338
     ]
    },
    "worked": [
     "\\(x = 4 \\Rightarrow t = 2\\); \\(x = 0 \\Rightarrow t = 0\\).",
     "\\(V = \\pi\\int_0^2 (2t)^2(2t)\\,dt = 8\\pi\\int_0^2 t^3\\,dt = 2\\pi[t^4]_0^2 = 32\\pi\\).",
     "Check: \\(y^2 = 4x\\), and \\(\\pi\\int_0^4 4x\\,dx = 32\\pi\\)."
    ]
   }
  ]
 },
 "ma-p4-int.5": {
  "title": "Areas under parametric curves",
  "notes": [
   "The area under a parametric curve is \\(\\displaystyle\\int y\\,dx = \\int y\\frac{dx}{dt}\\,dt\\).",
   "Change the limits to values of t: find the t that gives each x limit.",
   "Simplify \\(y\\frac{dx}{dt}\\) before integrating, often with an identity such as \\(\\cos^2 t = \\frac{1}{2}(1 + \\cos 2t)\\).",
   "If the area comes out negative, the curve may run right to left as t increases. Check the direction and take the size.",
   "A Cartesian check is a good way to confirm your answer when the curve is simple."
  ],
  "examples": [
   {
    "q": "Find the area under \\(x = t^2\\), \\(y = t^3\\) between \\(t = 0\\) and \\(t = 1\\).",
    "steps": [
     "\\(\\frac{dx}{dt} = 2t\\), so the area is \\(\\int_0^1 t^3 \\cdot 2t\\,dt\\).",
     "\\(= \\left[\\frac{2t^5}{5}\\right]_0^1 = \\frac{2}{5}\\)."
    ]
   }
  ],
  "terms": [
   "parametric",
   "area",
   "limits in t",
   "double angle identity"
  ],
  "examiner": [
   "\\(y\\frac{dx}{dt}\\) formed",
   "limits changed to t",
   "identity used to integrate",
   "exact answer"
  ],
  "mistake": "Using the x limits in a t integral, and forgetting the \\(\\frac{dx}{dt}\\) factor.",
  "questions": [
   {
    "q": "A curve has parametric equations \\(x = 4\\sin t\\), \\(y = 3\\cos t\\), \\(0 \\leq t \\leq \\frac{\\pi}{2}\\). Find the exact area of the region bounded by the curve and the coordinate axes.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\int y\\frac{dx}{dt}\\,dt = \\int 3\\cos t \\cdot 4\\cos t\\,dt\\)",
     "B1: limits 0 and \\(\\frac{\\pi}{2}\\)",
     "M1: \\(\\cos^2 t = \\frac{1}{2}(1 + \\cos 2t)\\)",
     "A1: \\(6\\left[t + \\frac{1}{2}\\sin 2t\\right]\\)",
     "A1: \\(3\\pi\\)"
    ],
    "ans": "\\(3\\pi\\)",
    "check": {
     "v": [
      9.42477796076938
     ]
    },
    "worked": [
     "\\(x\\) runs from 0 (\\(t = 0\\)) to 4 (\\(t = \\frac{\\pi}{2}\\)).",
     "Area \\(= \\int_0^{\\pi/2}12\\cos^2 t\\,dt = 6\\int_0^{\\pi/2}(1 + \\cos 2t)\\,dt\\).",
     "\\(= 6\\left[t + \\frac{1}{2}\\sin 2t\\right]_0^{\\pi/2} = 6 \\times \\frac{\\pi}{2} = 3\\pi\\)."
    ]
   },
   {
    "q": "A curve has parametric equations \\(x = e^t\\), \\(y = t\\). Find the exact area under the curve between \\(x = 1\\) and \\(x = e^2\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: t limits 0 and 2",
     "M1: \\(\\int_0^2 te^t\\,dt\\)",
     "M1: integration by parts",
     "A1: \\(e^t(t - 1)\\)",
     "A1: \\(e^2 + 1\\)"
    ],
    "ans": "\\(e^2 + 1\\)",
    "check": {
     "v": [
      8.389056098930649
     ]
    },
    "worked": [
     "\\(x = 1 \\Rightarrow t = 0\\), \\(x = e^2 \\Rightarrow t = 2\\). \\(\\frac{dx}{dt} = e^t\\).",
     "Area \\(= \\int_0^2 te^t\\,dt = \\left[te^t - e^t\\right]_0^2\\).",
     "\\(= (2e^2 - e^2) - (0 - 1) = e^2 + 1\\)."
    ]
   }
  ]
 },
 "ma-p4-vec.0": {
  "title": "Vectors in two and three dimensions",
  "notes": [
   "A vector can be written as \\(a\\mathbf{i} + b\\mathbf{j} + c\\mathbf{k}\\) or as a column vector \\(\\begin{pmatrix}a\\\\b\\\\c\\end{pmatrix}\\).",
   "Magnitude: \\(\\left|\\begin{pmatrix}a\\\\b\\\\c\\end{pmatrix}\\right| = \\sqrt{a^2 + b^2 + c^2}\\). A unit vector in the same direction is the vector divided by its magnitude.",
   "The position vector of A is \\(\\overrightarrow{OA}\\). Then \\(\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}\\).",
   "The distance AB is \\(|\\overrightarrow{AB}|\\).",
   "The point dividing AB in the ratio \\(m : n\\) has position vector \\(\\overrightarrow{OA} + \\frac{m}{m + n}\\overrightarrow{AB}\\).",
   "Two vectors are parallel if one is a scalar multiple of the other."
  ],
  "examples": [
   {
    "q": "Find the magnitude of \\(\\mathbf{a} = 2\\mathbf{i} - \\mathbf{j} + 2\\mathbf{k}\\), and a unit vector parallel to \\(\\mathbf{a}\\).",
    "steps": [
     "\\(|\\mathbf{a}| = \\sqrt{4 + 1 + 4} = 3\\).",
     "Unit vector: \\(\\frac{1}{3}(2\\mathbf{i} - \\mathbf{j} + 2\\mathbf{k})\\)."
    ]
   }
  ],
  "terms": [
   "vector",
   "magnitude",
   "unit vector",
   "position vector",
   "parallel"
  ],
  "examiner": [
   "\\(\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}\\), not \\(\\mathbf{a} - \\mathbf{b}\\)",
   "magnitude with every component squared",
   "exact surd form",
   "ratio applied from the right end"
  ],
  "mistake": "Working out \\(\\overrightarrow{AB}\\) as \\(\\mathbf{a} - \\mathbf{b}\\), and forgetting to square a negative component.",
  "questions": [
   {
    "q": "A is the point \\((1, 2, -1)\\) and B is the point \\((4, -2, 11)\\). Find \\(\\overrightarrow{AB}\\), the distance AB, and a unit vector in the direction of \\(\\overrightarrow{AB}\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}\\)",
     "A1: \\(3\\mathbf{i} - 4\\mathbf{j} + 12\\mathbf{k}\\)",
     "A1: \\(AB = 13\\)",
     "A1: \\(\\frac{1}{13}(3\\mathbf{i} - 4\\mathbf{j} + 12\\mathbf{k})\\)"
    ],
    "ans": "\\(\\overrightarrow{AB} = 3\\mathbf{i} - 4\\mathbf{j} + 12\\mathbf{k}\\), \\(AB = 13\\), unit vector \\(\\frac{1}{13}(3\\mathbf{i} - 4\\mathbf{j} + 12\\mathbf{k})\\)",
    "check": {
     "v": [
      13
     ],
     "hint": "the distance AB"
    },
    "worked": [
     "\\(\\overrightarrow{AB} = (4 - 1)\\mathbf{i} + (-2 - 2)\\mathbf{j} + (11 + 1)\\mathbf{k} = 3\\mathbf{i} - 4\\mathbf{j} + 12\\mathbf{k}\\).",
     "\\(AB = \\sqrt{9 + 16 + 144} = \\sqrt{169} = 13\\).",
     "Unit vector \\(\\frac{1}{13}(3\\mathbf{i} - 4\\mathbf{j} + 12\\mathbf{k})\\)."
    ]
   },
   {
    "q": "\\(\\overrightarrow{OA} = 2\\mathbf{i} + \\mathbf{j} - 3\\mathbf{k}\\) and \\(\\overrightarrow{OB} = 8\\mathbf{i} - 5\\mathbf{j} + 3\\mathbf{k}\\). P lies on AB with \\(AP : PB = 1 : 2\\). Find the coordinates of P and the exact length AB.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\overrightarrow{AB} = 6\\mathbf{i} - 6\\mathbf{j} + 6\\mathbf{k}\\)",
     "M1: \\(\\overrightarrow{OP} = \\overrightarrow{OA} + \\frac{1}{3}\\overrightarrow{AB}\\)",
     "A1: \\(P(4, -1, -1)\\)",
     "A1: \\(AB = 6\\sqrt{3}\\)"
    ],
    "ans": "\\(P(4, -1, -1)\\), \\(AB = 6\\sqrt{3}\\)",
    "check": {
     "v": [
      4,
      -1,
      -1
     ],
     "hint": "P's coordinates"
    },
    "worked": [
     "\\(\\overrightarrow{AB} = 6\\mathbf{i} - 6\\mathbf{j} + 6\\mathbf{k}\\).",
     "\\(\\overrightarrow{OP} = (2, 1, -3) + \\frac{1}{3}(6, -6, 6) = (4, -1, -1)\\).",
     "\\(AB = \\sqrt{36 \\times 3} = 6\\sqrt{3}\\)."
    ]
   }
  ]
 },
 "ma-p4-vec.1": {
  "title": "Vector equations of lines",
  "notes": [
   "A line through the point with position vector \\(\\mathbf{a}\\), in direction \\(\\mathbf{b}\\), has equation \\(\\mathbf{r} = \\mathbf{a} + \\lambda\\mathbf{b}\\). Write \\(\\mathbf{r} =\\), not \\(l =\\).",
   "Through two points A and B: \\(\\mathbf{r} = \\mathbf{a} + \\lambda(\\mathbf{b} - \\mathbf{a})\\).",
   "Two lines in 3D are parallel (directions are multiples), intersecting (one common point) or skew (neither).",
   "To test for intersection, set the lines equal, use two components to find λ and μ, then check the third. If it works, they meet; if not, and they aren't parallel, they are skew.",
   "To check a point lies on a line, find the λ that fits one component and check the others."
  ],
  "examples": [
   {
    "q": "Find a vector equation of the line through \\(A(1, 0, 2)\\) and \\(B(3, 1, -1)\\).",
    "steps": [
     "\\(\\overrightarrow{AB} = (2, 1, -3)\\).",
     "\\(\\mathbf{r} = \\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix} + \\lambda\\begin{pmatrix}2\\\\1\\\\-3\\end{pmatrix}\\)."
    ]
   }
  ],
  "terms": [
   "vector equation",
   "direction vector",
   "parameter",
   "intersect",
   "skew",
   "parallel"
  ],
  "examiner": [
   "\\(\\mathbf{r} =\\) on the left",
   "different parameters for the two lines",
   "third component checked",
   "conclusion stated"
  ],
  "mistake": "Using the same parameter for both lines, and stopping after two components without checking the third.",
  "questions": [
   {
    "q": "\\(l_1: \\mathbf{r} = \\begin{pmatrix}1\\\\2\\\\-1\\end{pmatrix} + \\lambda\\begin{pmatrix}1\\\\-1\\\\2\\end{pmatrix}\\) and \\(l_2: \\mathbf{r} = \\begin{pmatrix}5\\\\1\\\\1\\end{pmatrix} + \\mu\\begin{pmatrix}2\\\\1\\\\-2\\end{pmatrix}\\). Show that the lines intersect and find the coordinates of the point of intersection.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: sets up \\(1 + \\lambda = 5 + 2\\mu\\), \\(2 - \\lambda = 1 + \\mu\\), \\(-1 + 2\\lambda = 1 - 2\\mu\\)",
     "M1: solves two of them",
     "A1: \\(\\lambda = 2\\), \\(\\mu = -1\\)",
     "B1: checks the third equation",
     "A1: \\((3, 0, 3)\\)"
    ],
    "ans": "\\((3, 0, 3)\\)",
    "check": {
     "v": [
      3,
      0,
      3
     ],
     "hint": "the point's coordinates"
    },
    "worked": [
     "i: \\(1 + \\lambda = 5 + 2\\mu\\). j: \\(2 - \\lambda = 1 + \\mu\\).",
     "Adding: \\(3 = 6 + 3\\mu\\), so \\(\\mu = -1\\) and \\(\\lambda = 2\\).",
     "k: \\(-1 + 4 = 3\\) and \\(1 + 2 = 3\\). They agree, so the lines intersect.",
     "Point: \\((1 + 2, 2 - 2, -1 + 4) = (3, 0, 3)\\)."
    ]
   },
   {
    "q": "Show that \\(l_1: \\mathbf{r} = \\begin{pmatrix}1\\\\2\\\\-1\\end{pmatrix} + \\lambda\\begin{pmatrix}1\\\\-1\\\\2\\end{pmatrix}\\) and \\(l_3: \\mathbf{r} = \\begin{pmatrix}0\\\\1\\\\2\\end{pmatrix} + \\mu\\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix}\\) are skew.",
    "marks": 4,
    "kind": "proof",
    "ms": [
     "B1: directions are not multiples, so the lines aren't parallel",
     "M1: sets up the component equations",
     "M1: solves two: \\(\\lambda = \\frac{3}{2}\\), \\(\\mu = \\frac{5}{2}\\)",
     "A1: third gives \\(\\frac{1}{2} \\neq \\frac{7}{2}\\), so no intersection: skew"
    ],
    "ans": "Not parallel, and the equations are inconsistent, so the lines are skew",
    "worked": [
     "\\((1, -1, 2)\\) is not a multiple of \\((1, 1, 0)\\), so the lines aren't parallel.",
     "k: \\(-1 + 2\\lambda = 2\\), so \\(\\lambda = \\frac{3}{2}\\). i: \\(1 + \\lambda = \\mu\\), so \\(\\mu = \\frac{5}{2}\\).",
     "j: \\(2 - \\lambda = \\frac{1}{2}\\) but \\(1 + \\mu = \\frac{7}{2}\\). These differ, so the lines don't meet.",
     "Not parallel and not intersecting, so they are skew."
    ]
   }
  ]
 },
 "ma-p4-vec.2": {
  "title": "The scalar product and angles",
  "notes": [
   "\\(\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3 = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta\\).",
   "So \\(\\cos\\theta = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}\\). For the angle between two lines, use their direction vectors.",
   "If \\(\\cos\\theta\\) is negative, the angle is obtuse. The acute angle between lines is \\(180° - \\theta\\).",
   "Perpendicular vectors have \\(\\mathbf{a} \\cdot \\mathbf{b} = 0\\). Use this to find the foot of a perpendicular: the point P on a line where \\(\\overrightarrow{XP}\\) is perpendicular to the direction.",
   "The shortest distance from a point to a line is the length of that perpendicular.",
   "Area of triangle with sides \\(\\mathbf{a}\\) and \\(\\mathbf{b}\\) from one vertex: \\(\\frac{1}{2}|\\mathbf{a}||\\mathbf{b}|\\sin\\theta\\)."
  ],
  "examples": [
   {
    "q": "Find the angle between \\(\\mathbf{a} = \\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix}\\) and \\(\\mathbf{b} = \\begin{pmatrix}2\\\\-1\\\\2\\end{pmatrix}\\).",
    "steps": [
     "\\(\\mathbf{a} \\cdot \\mathbf{b} = 2 - 2 + 4 = 4\\), and \\(|\\mathbf{a}| = |\\mathbf{b}| = 3\\).",
     "\\(\\cos\\theta = \\frac{4}{9}\\), so \\(\\theta = 63.6°\\)."
    ]
   }
  ],
  "terms": [
   "scalar product",
   "dot product",
   "perpendicular",
   "acute angle",
   "foot of the perpendicular"
  ],
  "examiner": [
   "direction vectors used for the angle between lines",
   "acute angle given when asked",
   "\\(\\overrightarrow{XP} \\cdot \\mathbf{d} = 0\\) with the right vectors",
   "exact distance"
  ],
  "mistake": "Using position vectors instead of direction vectors for the angle between lines, and using \\(\\overrightarrow{OP}\\) where the question needs \\(\\overrightarrow{XP}\\).",
  "questions": [
   {
    "q": "Find the acute angle between the lines \\(\\mathbf{r} = \\begin{pmatrix}1\\\\2\\\\-1\\end{pmatrix} + \\lambda\\begin{pmatrix}1\\\\-1\\\\2\\end{pmatrix}\\) and \\(\\mathbf{r} = \\begin{pmatrix}5\\\\1\\\\1\\end{pmatrix} + \\mu\\begin{pmatrix}2\\\\1\\\\-2\\end{pmatrix}\\), to 1 decimal place.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: scalar product of the directions: \\(2 - 1 - 4 = -3\\)",
     "M1: \\(\\cos\\theta = \\frac{-3}{\\sqrt{6} \\times 3}\\)",
     "A1: \\(\\theta = 114.1°\\)",
     "A1: acute angle \\(65.9°\\)"
    ],
    "ans": "\\(65.9°\\)",
    "check": {
     "v": [
      65.9
     ],
     "tol": 0.002,
     "hint": "the acute angle in degrees"
    },
    "worked": [
     "Directions \\((1, -1, 2)\\) and \\((2, 1, -2)\\): dot product \\(-3\\), magnitudes \\(\\sqrt{6}\\) and 3.",
     "\\(\\cos\\theta = -\\frac{1}{\\sqrt{6}}\\), so \\(\\theta = 114.1°\\).",
     "The acute angle is \\(180° - 114.1° = 65.9°\\)."
    ]
   },
   {
    "q": "P is the point on \\(\\mathbf{r} = \\begin{pmatrix}1\\\\2\\\\-1\\end{pmatrix} + \\lambda\\begin{pmatrix}1\\\\-1\\\\2\\end{pmatrix}\\) for which \\(\\overrightarrow{OP}\\) is perpendicular to the line. Find the coordinates of P and the exact shortest distance from O to the line.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\overrightarrow{OP} = (1 + \\lambda, 2 - \\lambda, -1 + 2\\lambda)\\)",
     "M1: \\(\\overrightarrow{OP} \\cdot (1, -1, 2) = 0\\)",
     "A1: \\(6\\lambda - 3 = 0\\), \\(\\lambda = \\frac{1}{2}\\)",
     "A1: \\(P(1.5, 1.5, 0)\\)",
     "A1: \\(\\frac{3\\sqrt{2}}{2}\\)"
    ],
    "ans": "\\(P(1.5, 1.5, 0)\\); distance \\(\\frac{3\\sqrt{2}}{2}\\)",
    "check": {
     "v": [
      1.5,
      1.5,
      0,
      2.121320343559643
     ],
     "hint": "P's coordinates, then the distance"
    },
    "worked": [
     "\\((1 + \\lambda) - (2 - \\lambda) + 2(-1 + 2\\lambda) = 6\\lambda - 3 = 0\\), so \\(\\lambda = \\frac{1}{2}\\).",
     "\\(P = (1.5, 1.5, 0)\\).",
     "\\(OP = \\sqrt{2.25 + 2.25} = \\sqrt{4.5} = \\frac{3\\sqrt{2}}{2}\\)."
    ]
   },
   {
    "q": "A is \\((1, 2, 2)\\) and B is \\((2, -1, 2)\\). Find the exact area of triangle OAB.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\cos\\angle AOB = \\frac{4}{9}\\)",
     "M1: \\(\\sin\\angle AOB = \\frac{\\sqrt{65}}{9}\\)",
     "M1: \\(\\frac{1}{2} \\times 3 \\times 3 \\times \\sin\\angle AOB\\)",
     "A1: \\(\\frac{\\sqrt{65}}{2}\\)"
    ],
    "ans": "\\(\\frac{\\sqrt{65}}{2}\\)",
    "check": {
     "v": [
      4.031128874149275
     ]
    },
    "worked": [
     "\\(\\overrightarrow{OA} \\cdot \\overrightarrow{OB} = 4\\), \\(OA = OB = 3\\), so \\(\\cos\\angle AOB = \\frac{4}{9}\\).",
     "\\(\\sin\\angle AOB = \\sqrt{1 - \\frac{16}{81}} = \\frac{\\sqrt{65}}{9}\\).",
     "Area \\(= \\frac{1}{2} \\times 9 \\times \\frac{\\sqrt{65}}{9} = \\frac{\\sqrt{65}}{2}\\)."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "ma-p4-alg.0": [
  "What is the correct first line of a proof by contradiction that \\(\\sqrt{3}\\) is irrational?",
  [
   "Assume \\(\\sqrt{3}\\) is rational, so \\(\\sqrt{3} = \\frac{a}{b}\\) with a, b integers and no common factors",
   "Assume \\(\\sqrt{3}\\) is irrational",
   "\\(\\sqrt{3} = 1.732\\ldots\\), which does not end",
   "Assume \\(\\sqrt{3} = 3\\)"
  ],
  0,
  "You assume the opposite of what you want to prove, and write it in a form you can work with. A decimal expansion is not a proof."
 ],
 "ma-p4-alg.1": [
  "Which is the correct form for \\(\\dfrac{x + 5}{(x - 1)(x + 3)^2}\\)?",
  [
   "\\(\\dfrac{A}{x - 1} + \\dfrac{B}{x + 3} + \\dfrac{C}{(x + 3)^2}\\)",
   "\\(\\dfrac{A}{x - 1} + \\dfrac{B}{(x + 3)^2}\\)",
   "\\(\\dfrac{A}{x - 1} + \\dfrac{Bx + C}{x + 3}\\)",
   "\\(A + \\dfrac{B}{x - 1} + \\dfrac{C}{x + 3}\\)"
  ],
  0,
  "A repeated factor \\((x + 3)^2\\) needs a term for \\(x + 3\\) and a term for \\((x + 3)^2\\). The fraction is proper, so there is no constant term."
 ],
 "ma-p4-alg.2": [
  "What is a Cartesian equation of \\(x = 2t\\), \\(y = t^2 - 1\\)?",
  [
   "\\(y = \\frac{x^2}{4} - 1\\)",
   "\\(y = 2x^2 - 1\\)",
   "\\(y = \\frac{x^2}{2} - 1\\)",
   "\\(y = x^2 - 1\\)"
  ],
  0,
  "\\(t = \\frac{x}{2}\\), so \\(y = \\left(\\frac{x}{2}\\right)^2 - 1 = \\frac{x^2}{4} - 1\\)."
 ],
 "ma-p4-alg.3": [
  "For which values of x is the expansion of \\((3 + 2x)^{-1}\\) valid?",
  [
   "\\(|x| < \\frac{3}{2}\\)",
   "\\(|x| < \\frac{2}{3}\\)",
   "\\(|x| < 1\\)",
   "\\(|x| < 3\\)"
  ],
  0,
  "\\((3 + 2x)^{-1} = \\frac{1}{3}\\left(1 + \\frac{2x}{3}\\right)^{-1}\\), valid for \\(\\left|\\frac{2x}{3}\\right| < 1\\), so \\(|x| < \\frac{3}{2}\\)."
 ],
 "ma-p4-diff.0": [
  "What is \\(\\frac{d}{dx}(y^3)\\)?",
  [
   "\\(3y^2\\frac{dy}{dx}\\)",
   "\\(3y^2\\)",
   "\\(3x^2\\)",
   "\\(y^3\\frac{dy}{dx}\\)"
  ],
  0,
  "Chain rule: differentiate with respect to y, then multiply by \\(\\frac{dy}{dx}\\)."
 ],
 "ma-p4-diff.1": [
  "For \\(x = t^2\\), \\(y = t^3\\), what is \\(\\frac{dy}{dx}\\)?",
  [
   "\\(\\frac{3t}{2}\\)",
   "\\(\\frac{2}{3t}\\)",
   "\\(6t^5\\)",
   "\\(\\frac{3t^2}{2}\\)"
  ],
  0,
  "\\(\\frac{dy}{dx} = \\frac{3t^2}{2t} = \\frac{3t}{2}\\)."
 ],
 "ma-p4-diff.2": [
  "The radius r of a circle changes with time. Which gives the rate of change of its area A?",
  [
   "\\(\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt}\\)",
   "\\(\\frac{dA}{dt} = \\pi r^2\\frac{dr}{dt}\\)",
   "\\(\\frac{dA}{dt} = 2\\pi r\\)",
   "\\(\\frac{dA}{dt} = \\frac{2\\pi r}{dr/dt}\\)"
  ],
  0,
  "\\(A = \\pi r^2\\), so \\(\\frac{dA}{dr} = 2\\pi r\\), and the chain rule multiplies by \\(\\frac{dr}{dt}\\)."
 ],
 "ma-p4-int.0": [
  "With the substitution \\(u = x^2 + 1\\), what replaces dx?",
  [
   "\\(\\frac{du}{2x}\\)",
   "\\(2x\\,du\\)",
   "\\(du\\)",
   "\\(\\frac{du}{x^2 + 1}\\)"
  ],
  0,
  "\\(\\frac{du}{dx} = 2x\\), so \\(dx = \\frac{du}{2x}\\). The x usually cancels with an x in the integrand."
 ],
 "ma-p4-int.1": [
  "To find \\(\\int x\\ln x\\,dx\\) by parts, which should u be?",
  [
   "\\(\\ln x\\)",
   "x",
   "\\(x\\ln x\\)",
   "1"
  ],
  0,
  "You can differentiate \\(\\ln x\\) easily but not integrate it directly, so \\(u = \\ln x\\) and \\(\\frac{dv}{dx} = x\\)."
 ],
 "ma-p4-int.2": [
  "What is \\(\\int\\frac{2}{(x - 1)^2}\\,dx\\)?",
  [
   "\\(-\\frac{2}{x - 1} + c\\)",
   "\\(2\\ln|x - 1| + c\\)",
   "\\(2\\ln(x - 1)^2 + c\\)",
   "\\(\\frac{2}{x - 1} + c\\)"
  ],
  0,
  "\\(\\int 2(x - 1)^{-2}\\,dx = -2(x - 1)^{-1} + c\\). A squared bracket gives a power, not a log."
 ],
 "ma-p4-int.3": [
  "How do you separate \\(\\frac{dy}{dx} = \\frac{y}{x}\\)?",
  [
   "\\(\\int\\frac{1}{y}\\,dy = \\int\\frac{1}{x}\\,dx\\)",
   "\\(\\int y\\,dy = \\int x\\,dx\\)",
   "\\(\\int\\frac{1}{x}\\,dy = \\int y\\,dx\\)",
   "\\(\\int dy = \\int\\frac{y}{x}\\,dx\\)"
  ],
  0,
  "Put every y (with dy) on one side and every x (with dx) on the other."
 ],
 "ma-p4-int.4": [
  "Which gives the volume when the region under \\(y = f(x)\\) from a to b is rotated 360° about the x-axis?",
  [
   "\\(\\pi\\int_a^b y^2\\,dx\\)",
   "\\(\\int_a^b \\pi y\\,dx\\)",
   "\\(2\\pi\\int_a^b y\\,dx\\)",
   "\\(\\pi\\left(\\int_a^b y\\,dx\\right)^2\\)"
  ],
  0,
  "Each slice is a disc of radius y and thickness \\(\\delta x\\), with volume \\(\\pi y^2\\delta x\\)."
 ],
 "ma-p4-int.5": [
  "For \\(x = t^2\\), \\(y = t\\), what must the limits be to find the area between \\(x = 1\\) and \\(x = 9\\) (with \\(t > 0\\))?",
  [
   "\\(t = 1\\) to \\(t = 3\\)",
   "\\(t = 1\\) to \\(t = 9\\)",
   "\\(t = 1\\) to \\(t = 81\\)",
   "\\(t = 0\\) to \\(t = 9\\)"
  ],
  0,
  "The integral is in t, so use the t values: \\(t^2 = 1\\) gives \\(t = 1\\), and \\(t^2 = 9\\) gives \\(t = 3\\)."
 ],
 "ma-p4-vec.0": [
  "What is the magnitude of \\(\\mathbf{i} + 2\\mathbf{j} - 2\\mathbf{k}\\)?",
  [
   "3",
   "\\(\\sqrt{5}\\)",
   "1",
   "9"
  ],
  0,
  "\\(\\sqrt{1 + 4 + 4} = 3\\). Square the negative component too."
 ],
 "ma-p4-vec.1": [
  "Lines with directions \\(\\begin{pmatrix}2\\\\-1\\\\4\\end{pmatrix}\\) and \\(\\begin{pmatrix}-4\\\\2\\\\-8\\end{pmatrix}\\) are...",
  [
   "parallel",
   "perpendicular",
   "certainly skew",
   "certainly intersecting"
  ],
  0,
  "The second direction is −2 times the first, so the lines are parallel (or the same line)."
 ],
 "ma-p4-vec.2": [
  "\\(\\mathbf{a} \\cdot \\mathbf{b} = 0\\) for two nonzero vectors. What does this tell you?",
  [
   "They are perpendicular",
   "They are parallel",
   "They have equal magnitude",
   "One is the zero vector"
  ],
  0,
  "\\(|\\mathbf{a}||\\mathbf{b}|\\cos\\theta = 0\\) with nonzero magnitudes means \\(\\cos\\theta = 0\\), so \\(\\theta = 90°\\)."
 ]
});
