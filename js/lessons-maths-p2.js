/* LESSONS: Mathematics P2. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ma-p2-alg.0": {
  "title": "Proof by deduction, exhaustion and counter-example",
  "notes": [
   "A proof starts from what you know (definitions and given facts), moves in clear logical steps, and ends with a sentence stating what has been proved.",
   "Proof by deduction uses general algebra: an even number is \\(2n\\), an odd number is \\(2n + 1\\), consecutive integers are \\(n\\) and \\(n + 1\\), where n is an integer.",
   "Proof by exhaustion splits every possibility into a finite set of cases and proves each one, for example n even and n odd, or checking every value in a short list.",
   "Disproof by counter-example needs just one value that meets the conditions of the statement but makes it false. Show the calculation and say why it disproves the statement.",
   "Testing a few numbers is never a proof that something is always true. Examiners give no credit for 'it works for 1, 2 and 3'."
  ],
  "examples": [
   {
    "q": "Prove that the sum of the squares of two consecutive integers is always odd.",
    "steps": [
     "Let the integers be \\(n\\) and \\(n + 1\\).",
     "\\(n^2 + (n + 1)^2 = 2n^2 + 2n + 1 = 2(n^2 + n) + 1\\).",
     "\\(n^2 + n\\) is an integer, so this is one more than a multiple of 2: it is odd. So the sum of the squares of two consecutive integers is always odd."
    ]
   }
  ],
  "terms": [
   "deduction",
   "exhaustion",
   "counter-example",
   "conclusion",
   "general case"
  ],
  "examiner": [
   "uses general forms such as \\(2n\\) and \\(2n + 1\\)",
   "considers every case",
   "shows the counter-example's value",
   "a concluding statement"
  ],
  "mistake": "Substituting particular numbers instead of using general algebra, and leaving out the final sentence. A proof without a conclusion loses the last mark.",
  "questions": [
   {
    "q": "Prove by exhaustion that \\(n^2 + n\\) is even for every positive integer n.",
    "marks": 4,
    "kind": "proof",
    "ms": [
     "M1: considers n even, \\(n = 2k\\): \\(4k^2 + 2k\\)",
     "A1: \\(= 2(2k^2 + k)\\), which is even",
     "M1: considers n odd, \\(n = 2k + 1\\): \\(4k^2 + 6k + 2\\)",
     "A1: \\(= 2(2k^2 + 3k + 1)\\), even, and a conclusion covering both cases"
    ],
    "ans": "Both cases give a multiple of 2, so \\(n^2 + n\\) is always even.",
    "worked": [
     "Every positive integer is either even or odd.",
     "Even: \\(n = 2k\\), so \\(n^2 + n = 4k^2 + 2k = 2(2k^2 + k)\\), a multiple of 2.",
     "Odd: \\(n = 2k + 1\\), so \\(n^2 + n = 4k^2 + 4k + 1 + 2k + 1 = 4k^2 + 6k + 2 = 2(2k^2 + 3k + 1)\\), a multiple of 2.",
     "In every case \\(n^2 + n\\) is even."
    ]
   },
   {
    "q": "The statement '\\(n^2 - n + 41\\) is prime for every positive integer n' is false. Find the smallest counter-example and show that it disproves the statement.",
    "marks": 2,
    "kind": "proof",
    "ms": [
     "M1: \\(n = 41\\) gives \\(41^2 - 41 + 41 = 41^2 = 1681\\)",
     "A1: 1681 = 41 × 41 is not prime, so the statement is false"
    ],
    "ans": "\\(n = 41\\): \\(41^2 - 41 + 41 = 41^2\\), which is not prime",
    "check": {
     "v": [
      41
     ],
     "hint": "the value of n"
    },
    "worked": [
     "For \\(n \\leq 40\\) every value is prime (you can check this on a spreadsheet, but it is the next value that matters).",
     "\\(n = 41\\): \\(41^2 - 41 + 41 = 41^2 = 1681\\).",
     "1681 has factor 41, so it is not prime. One counter-example is enough to show the statement is false."
    ]
   }
  ]
 },
 "ma-p2-alg.1": {
  "title": "Algebraic division, the factor theorem and the remainder theorem",
  "notes": [
   "Remainder theorem: when \\(f(x)\\) is divided by \\((x - a)\\) the remainder is \\(f(a)\\). Dividing by \\((ax - b)\\) gives remainder \\(f\\left(\\frac{b}{a}\\right)\\).",
   "Factor theorem: \\((x - a)\\) is a factor of \\(f(x)\\) exactly when \\(f(a) = 0\\). Write '\\(f(a) = 0\\), so \\((x - a)\\) is a factor' as a statement.",
   "To factorise a cubic, find one root by trying factors of the constant term, then divide (long division or comparing coefficients) to get the quadratic quotient, and factorise that.",
   "Know the words: in \\(f(x) = (x - a)q(x) + r\\), \\(q(x)\\) is the quotient and r is the remainder.",
   "Unknown constants: each factor or remainder fact gives one equation. Two facts give simultaneous equations.",
   "Show the algebra. A calculator's roots of a cubic don't earn the factorisation marks."
  ],
  "examples": [
   {
    "q": "Factorise \\(f(x) = 2x^3 + 3x^2 - 8x + 3\\) completely.",
    "steps": [
     "\\(f(1) = 2 + 3 - 8 + 3 = 0\\), so \\((x - 1)\\) is a factor.",
     "Divide: \\(f(x) = (x - 1)(2x^2 + 5x - 3)\\).",
     "\\(2x^2 + 5x - 3 = (2x - 1)(x + 3)\\), so \\(f(x) = (x - 1)(2x - 1)(x + 3)\\)."
    ]
   }
  ],
  "terms": [
   "factor theorem",
   "remainder theorem",
   "quotient",
   "remainder",
   "algebraic division"
  ],
  "examiner": [
   "states \\(f(a) = 0\\) to show a factor",
   "uses \\(f(-2)\\) for the factor \\((x + 2)\\)",
   "forms and solves simultaneous equations",
   "fully factorised form written out"
  ],
  "mistake": "Using the wrong sign: the factor \\((x + 2)\\) means \\(f(-2) = 0\\), not \\(f(2)\\). Students also stop at the quadratic quotient without factorising it.",
  "questions": [
   {
    "q": "\\(f(x) = 2x^3 + ax^2 + bx - 6\\). Given that \\((x + 2)\\) is a factor of \\(f(x)\\), and that the remainder is \\(-6\\) when \\(f(x)\\) is divided by \\((x - 1)\\), find the values of a and b.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(f(-2) = 0\\): \\(-16 + 4a - 2b - 6 = 0\\)",
     "M1: \\(f(1) = -6\\): \\(2 + a + b - 6 = -6\\)",
     "A1: both equations correct, e.g. \\(2a - b = 11\\) and \\(a + b = -2\\)",
     "M1: solves simultaneously",
     "A1: \\(a = 3\\), \\(b = -5\\)"
    ],
    "ans": "\\(a = 3\\), \\(b = -5\\)",
    "check": {
     "v": [
      3,
      -5
     ],
     "hint": "a and b"
    },
    "worked": [
     "\\(f(-2) = 2(-8) + 4a - 2b - 6 = 0 \\Rightarrow 4a - 2b = 22 \\Rightarrow 2a - b = 11\\).",
     "\\(f(1) = 2 + a + b - 6 = -6 \\Rightarrow a + b = -2\\).",
     "Add: \\(3a = 9\\), so \\(a = 3\\) and \\(b = -5\\)."
    ]
   },
   {
    "q": "With \\(f(x) = 2x^3 + 3x^2 - 5x - 6\\), factorise \\(f(x)\\) completely and hence solve \\(f(x) = 0\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: divides by \\((x + 2)\\)",
     "A1: quotient \\(2x^2 - x - 3\\)",
     "M1: factorises the quotient",
     "A1: \\((x + 2)(2x - 3)(x + 1)\\), so \\(x = -2, \\frac{3}{2}, -1\\)"
    ],
    "ans": "\\((x + 2)(2x - 3)(x + 1)\\); \\(x = -2, -1, \\frac{3}{2}\\)",
    "check": {
     "v": [
      -2,
      1.5,
      -1
     ],
     "hint": "the three roots"
    },
    "worked": [
     "\\(f(-2) = -16 + 12 + 10 - 6 = 0\\), so \\((x + 2)\\) is a factor.",
     "\\(2x^3 + 3x^2 - 5x - 6 = (x + 2)(2x^2 - x - 3)\\).",
     "\\(2x^2 - x - 3 = (2x - 3)(x + 1)\\).",
     "\\(x = -2\\), \\(x = \\frac{3}{2}\\), \\(x = -1\\)."
    ]
   }
  ]
 },
 "ma-p2-alg.2": {
  "title": "Circles",
  "notes": [
   "A circle with centre \\((a, b)\\) and radius r: \\((x - a)^2 + (y - b)^2 = r^2\\).",
   "From the expanded form, complete the square in x and in y: \\(x^2 + y^2 - 6x + 4y - 12 = 0\\) becomes \\((x - 3)^2 + (y + 2)^2 = 25\\): centre \\((3, -2)\\), radius 5.",
   "Three properties: the angle in a semicircle is a right angle; the perpendicular from the centre to a chord bisects the chord; a tangent is perpendicular to the radius at the point of contact.",
   "Tangent at a point P: find the gradient of the radius from the centre to P, then use the negative reciprocal.",
   "A line meets a circle: substitute and form a quadratic. Two points: \\(b^2 - 4ac > 0\\); tangent: \\(= 0\\); misses: \\(< 0\\).",
   "The centre is the midpoint of any diameter, and the radius is half its length."
  ],
  "examples": [
   {
    "q": "Find the centre and radius of \\(x^2 + y^2 - 6x + 4y - 12 = 0\\).",
    "steps": [
     "\\((x - 3)^2 - 9 + (y + 2)^2 - 4 - 12 = 0\\).",
     "\\((x - 3)^2 + (y + 2)^2 = 25\\).",
     "Centre \\((3, -2)\\), radius 5."
    ]
   }
  ],
  "terms": [
   "centre",
   "radius",
   "tangent",
   "chord",
   "perpendicular bisector",
   "semicircle"
  ],
  "examiner": [
   "completes the square for both x and y",
   "centre \\((-a, -b)\\) sign correct",
   "square roots to get the radius",
   "tangent gradient is the negative reciprocal of the radius gradient"
  ],
  "mistake": "Sign errors in the centre (\\((x + 4)^2\\) means the centre has \\(x = -4\\)), and giving \\(r^2\\) as the radius.",
  "questions": [
   {
    "q": "The circle C has equation \\(x^2 + y^2 + 8x - 10y + 5 = 0\\). Find the centre and the radius of C.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\((x + 4)^2\\) and \\((y - 5)^2\\) seen",
     "A1: centre \\((-4, 5)\\)",
     "M1: \\(r^2 = 16 + 25 - 5\\)",
     "A1: \\(r = 6\\)"
    ],
    "ans": "Centre \\((-4, 5)\\), radius 6",
    "check": {
     "v": [
      -4,
      5,
      6
     ],
     "hint": "x and y of the centre, then the radius"
    },
    "worked": [
     "\\((x + 4)^2 - 16 + (y - 5)^2 - 25 + 5 = 0\\).",
     "\\((x + 4)^2 + (y - 5)^2 = 36\\).",
     "Centre \\((-4, 5)\\), radius \\(\\sqrt{36} = 6\\)."
    ]
   },
   {
    "q": "The point \\(P(3, 4)\\) lies on the circle \\((x - 1)^2 + (y + 2)^2 = 40\\). Find the equation of the tangent to the circle at P, in the form \\(ax + by + c = 0\\), where a, b and c are integers.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: centre \\((1, -2)\\)",
     "M1: gradient of radius \\(= \\frac{4 - (-2)}{3 - 1} = 3\\)",
     "M1: tangent gradient \\(-\\frac{1}{3}\\)",
     "M1: \\(y - 4 = -\\frac{1}{3}(x - 3)\\)",
     "A1: \\(x + 3y - 15 = 0\\)"
    ],
    "ans": "\\(x + 3y - 15 = 0\\)",
    "check": {
     "v": [
      1,
      3,
      -15
     ],
     "hint": "a, b and c, with a positive"
    },
    "worked": [
     "Centre \\((1, -2)\\). Radius gradient \\(= \\frac{6}{2} = 3\\).",
     "The tangent is perpendicular to the radius: gradient \\(-\\frac{1}{3}\\).",
     "\\(y - 4 = -\\frac{1}{3}(x - 3) \\Rightarrow 3y - 12 = -x + 3\\).",
     "\\(x + 3y - 15 = 0\\)."
    ]
   }
  ]
 },
 "ma-p2-seq.0": {
  "title": "Sequences: nth term, recurrence relations and periodic sequences",
  "notes": [
   "A sequence can be given by a formula for the nth term, such as \\(u_n = 3n^2 - 1\\), or by a recurrence relation, \\(u_{n+1} = f(u_n)\\), with a first term.",
   "An increasing sequence has \\(u_{n+1} > u_n\\) for every n; a decreasing one has \\(u_{n+1} < u_n\\).",
   "A periodic sequence repeats: \\(u_{n+k} = u_n\\) for every n. The smallest such k is the order (the period).",
   "To sum many terms of a periodic sequence: work out the sum of one cycle, multiply by the number of complete cycles, then add the terms left over.",
   "With an unknown constant in a recurrence, write each term in terms of it, then use the given value to form an equation."
  ],
  "examples": [
   {
    "q": "\\(u_1 = 1\\) and \\(u_{n+1} = 3 - u_n\\). Describe the sequence.",
    "steps": [
     "\\(u_2 = 3 - 1 = 2\\), \\(u_3 = 3 - 2 = 1\\), \\(u_4 = 2\\), ...",
     "It repeats 1, 2, 1, 2: periodic with order 2."
    ]
   }
  ],
  "terms": [
   "recurrence relation",
   "periodic",
   "order",
   "increasing",
   "decreasing",
   "nth term"
  ],
  "examiner": [
   "generates the first few terms correctly",
   "identifies the order of the periodic sequence",
   "counts the complete cycles correctly",
   "adds the leftover terms"
  ],
  "mistake": "Miscounting the cycles: 100 terms of a period-3 sequence is 33 complete cycles (99 terms) plus one more term, not 33 cycles alone.",
  "questions": [
   {
    "q": "A sequence is defined by \\(u_1 = 2\\) and \\(u_{n+1} = \\dfrac{1}{1 - u_n}\\). Show that the sequence is periodic and find \\(\\displaystyle\\sum_{n=1}^{100} u_n\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(u_2 = -1\\), \\(u_3 = \\frac{1}{2}\\), \\(u_4 = 2\\)",
     "A1: periodic with order 3",
     "M1: \\(33 \\times (2 - 1 + \\frac{1}{2}) + u_{100}\\)",
     "A1: 51.5"
    ],
    "ans": "51.5",
    "check": {
     "v": [
      51.5
     ]
    },
    "worked": [
     "\\(u_2 = \\frac{1}{1 - 2} = -1\\), \\(u_3 = \\frac{1}{1 - (-1)} = \\frac{1}{2}\\), \\(u_4 = \\frac{1}{1 - \\frac{1}{2}} = 2 = u_1\\). So the sequence repeats every 3 terms.",
     "One cycle sums to \\(2 - 1 + 0.5 = 1.5\\).",
     "100 terms = 33 cycles (99 terms) + \\(u_{100} = u_1 = 2\\).",
     "Sum \\(= 33 \\times 1.5 + 2 = 51.5\\)."
    ]
   },
   {
    "q": "A sequence has \\(a_1 = 2\\) and \\(a_{n+1} = ka_n + 3\\), where k is a positive constant. Given that \\(a_3 = 12\\), find the value of k.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(a_2 = 2k + 3\\)",
     "M1: \\(a_3 = k(2k + 3) + 3\\)",
     "A1: \\(2k^2 + 3k - 9 = 0\\)",
     "A1: \\(k = \\frac{3}{2}\\) only (k > 0)"
    ],
    "ans": "\\(k = \\frac{3}{2}\\)",
    "check": {
     "v": [
      1.5
     ]
    },
    "worked": [
     "\\(a_2 = 2k + 3\\).",
     "\\(a_3 = k(2k + 3) + 3 = 2k^2 + 3k + 3 = 12\\).",
     "\\(2k^2 + 3k - 9 = 0 \\Rightarrow (2k - 3)(k + 3) = 0\\).",
     "k is positive, so \\(k = \\frac{3}{2}\\)."
    ]
   }
  ]
 },
 "ma-p2-seq.1": {
  "title": "Arithmetic sequences and series",
  "notes": [
   "An arithmetic sequence adds the same common difference d each time: \\(u_n = a + (n - 1)d\\).",
   "Sum of the first n terms: \\(S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right] = \\frac{n}{2}(a + l)\\), where l is the last term.",
   "Proof of \\(S_n\\): write the sum forwards and backwards, add the two lines (each pair adds to \\(2a + (n - 1)d\\)), so \\(2S_n = n[2a + (n - 1)d]\\).",
   "Σ notation: \\(\\displaystyle\\sum_{r=1}^{n} r = \\frac{n(n + 1)}{2}\\), the sum of the first n natural numbers.",
   "n must be a positive whole number. If solving gives a decimal, interpret it in context, for example rounding up to the first term that exceeds a value."
  ],
  "examples": [
   {
    "q": "For 5, 9, 13, ..., find the 30th term and the sum of the first 30 terms.",
    "steps": [
     "\\(a = 5\\), \\(d = 4\\): \\(u_{30} = 5 + 29 \\times 4 = 121\\).",
     "\\(S_{30} = \\frac{30}{2}(5 + 121) = 15 \\times 126 = 1890\\)."
    ]
   }
  ],
  "terms": [
   "arithmetic sequence",
   "common difference",
   "arithmetic series",
   "sigma notation",
   "last term"
  ],
  "examiner": [
   "\\(a + (n - 1)d\\) used, not \\(a + nd\\)",
   "correct sum formula with their values",
   "n interpreted as a whole number",
   "proof shows both lines added"
  ],
  "mistake": "Using n instead of \\(n - 1\\) in the nth term, and finding the 300th term when the question asks for the sum of 300 terms.",
  "questions": [
   {
    "q": "An arithmetic series has first term 7 and 12th term 51. Find the common difference and the sum of the first 20 terms.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(7 + 11d = 51\\)",
     "A1: \\(d = 4\\)",
     "M1: \\(S_{20} = \\frac{20}{2}[2(7) + 19(4)]\\)",
     "A1: 900"
    ],
    "ans": "\\(d = 4\\); \\(S_{20} = 900\\)",
    "check": {
     "v": [
      4,
      900
     ],
     "hint": "d, then the sum"
    },
    "worked": [
     "\\(u_{12} = a + 11d\\): \\(7 + 11d = 51 \\Rightarrow d = 4\\).",
     "\\(S_{20} = 10[14 + 76] = 10 \\times 90 = 900\\)."
    ]
   },
   {
    "q": "Find the value of \\(\\displaystyle\\sum_{r=1}^{40}(3r - 2)\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: recognises an arithmetic series with \\(a = 1\\), \\(d = 3\\), \\(n = 40\\) (or splits into \\(3\\sum r - \\sum 2\\))",
     "M1: \\(\\frac{40}{2}(1 + 118)\\) or \\(3 \\times \\frac{40 \\times 41}{2} - 80\\)",
     "A1: 2380"
    ],
    "ans": "2380",
    "check": {
     "v": [
      2380
     ]
    },
    "worked": [
     "First term \\(3(1) - 2 = 1\\); last term \\(3(40) - 2 = 118\\).",
     "\\(S = \\frac{40}{2}(1 + 118) = 20 \\times 119 = 2380\\)."
    ]
   },
   {
    "q": "Prove that the sum of the first n terms of an arithmetic series with first term a and common difference d is \\(\\frac{n}{2}\\left[2a + (n - 1)d\\right]\\).",
    "marks": 4,
    "kind": "proof",
    "ms": [
     "B1: \\(S_n = a + (a + d) + \\ldots + [a + (n - 1)d]\\)",
     "M1: writes the series in reverse",
     "M1: adds to get \\(2S_n = n[2a + (n - 1)d]\\)",
     "A1: divides by 2 and concludes"
    ],
    "ans": "\\(S_n = \\frac{n}{2}[2a + (n - 1)d]\\)",
    "worked": [
     "\\(S_n = a + (a + d) + \\ldots + [a + (n - 2)d] + [a + (n - 1)d]\\).",
     "Reversed: \\(S_n = [a + (n - 1)d] + [a + (n - 2)d] + \\ldots + (a + d) + a\\).",
     "Adding term by term, each of the n pairs is \\(2a + (n - 1)d\\): \\(2S_n = n[2a + (n - 1)d]\\).",
     "So \\(S_n = \\frac{n}{2}[2a + (n - 1)d]\\), as required."
    ]
   }
  ]
 },
 "ma-p2-seq.2": {
  "title": "Geometric sequences and series",
  "notes": [
   "A geometric sequence multiplies by the common ratio r each time: \\(u_n = ar^{n-1}\\). Find r by dividing a term by the one before it.",
   "Sum of the first n terms: \\(S_n = \\dfrac{a(1 - r^n)}{1 - r}\\) (or \\(\\dfrac{a(r^n - 1)}{r - 1}\\)), for \\(r \\neq 1\\).",
   "If \\(|r| < 1\\) the series converges and the sum to infinity is \\(S_\\infty = \\dfrac{a}{1 - r}\\).",
   "Proof of \\(S_n\\): write \\(S_n\\), multiply every term by r, subtract, and divide by \\(1 - r\\).",
   "To find n, take logs. Dividing by \\(\\log r\\) when \\(r < 1\\) (a negative number) reverses an inequality.",
   "Keep r exact or to full accuracy. Rounding r early often makes the final answer wrong."
  ],
  "examples": [
   {
    "q": "A geometric sequence has third term 12 and sixth term −96. Find r and a.",
    "steps": [
     "\\(ar^5 \\div ar^2 = r^3 = \\frac{-96}{12} = -8\\), so \\(r = -2\\).",
     "\\(a(-2)^2 = 12\\), so \\(a = 3\\)."
    ]
   }
  ],
  "terms": [
   "common ratio",
   "geometric series",
   "sum to infinity",
   "convergent",
   "logarithms"
  ],
  "examiner": [
   "divides terms to eliminate a",
   "\\(S_\\infty = \\frac{a}{1 - r}\\) with \\(|r| < 1\\)",
   "uses logs to find n",
   "rounds n up to a whole number in context"
  ],
  "mistake": "Dividing the terms the wrong way round (giving \\(r > 1\\) when it should be less than 1), and forgetting to reverse the inequality when dividing by the log of a number less than 1.",
  "questions": [
   {
    "q": "The second term of a geometric series is 24 and the fifth term is 3. Find the common ratio, the first term and the sum to infinity.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(ar = 24\\), \\(ar^4 = 3\\), so \\(r^3 = \\frac{1}{8}\\)",
     "A1: \\(r = \\frac{1}{2}\\)",
     "A1: \\(a = 48\\)",
     "M1: \\(\\frac{48}{1 - \\frac{1}{2}}\\)",
     "A1: 96"
    ],
    "ans": "\\(r = \\frac{1}{2}\\), \\(a = 48\\), \\(S_\\infty = 96\\)",
    "check": {
     "v": [
      0.5,
      48,
      96
     ],
     "hint": "r, a and the sum to infinity"
    },
    "worked": [
     "\\(\\frac{ar^4}{ar} = r^3 = \\frac{3}{24} = \\frac{1}{8}\\), so \\(r = \\frac{1}{2}\\).",
     "\\(a = \\frac{24}{r} = 48\\).",
     "\\(|r| < 1\\), so \\(S_\\infty = \\frac{48}{1 - \\frac{1}{2}} = 96\\)."
    ]
   },
   {
    "q": "Find the smallest number of terms of the series \\(5 + 10 + 20 + \\ldots\\) for which the sum exceeds 1 000 000.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{5(2^n - 1)}{2 - 1} > 1000000\\)",
     "A1: \\(2^n > 200001\\)",
     "M1: \\(n > \\frac{\\log 200001}{\\log 2} = 17.6\\)",
     "A1: \\(n = 18\\)"
    ],
    "ans": "\\(n = 18\\)",
    "check": {
     "v": [
      18
     ]
    },
    "worked": [
     "\\(a = 5\\), \\(r = 2\\): \\(S_n = 5(2^n - 1)\\).",
     "\\(5(2^n - 1) > 1000000 \\Rightarrow 2^n > 200001\\).",
     "\\(n > \\frac{\\ln 200001}{\\ln 2} = 17.61\\).",
     "n is a whole number, so the smallest is \\(n = 18\\)."
    ]
   }
  ]
 },
 "ma-p2-seq.3": {
  "title": "The binomial expansion for positive whole number powers",
  "notes": [
   "\\((a + b)^n = a^n + \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 + \\ldots + b^n\\), where \\(\\binom{n}{r} = {}^nC_r = \\dfrac{n!}{r!(n - r)!}\\).",
   "The coefficients come from Pascal's triangle: for \\(n = 4\\) they are 1, 4, 6, 4, 1.",
   "Put brackets round each part: the term in \\(x^3\\) of \\((2 - 3x)^5\\) is \\(\\binom{5}{3}(2)^2(-3x)^3\\). The power applies to the number and the sign as well as to x.",
   "A general term is \\(\\binom{n}{r}a^{n-r}b^r\\). Use it to find one coefficient without the whole expansion.",
   "To find an unknown, set the given coefficient equal to the expression for it and solve."
  ],
  "examples": [
   {
    "q": "Find the first three terms, in ascending powers of x, of \\((2 - 3x)^4\\).",
    "steps": [
     "\\(2^4 = 16\\).",
     "\\(\\binom{4}{1}(2)^3(-3x) = 4 \\times 8 \\times (-3x) = -96x\\).",
     "\\(\\binom{4}{2}(2)^2(-3x)^2 = 6 \\times 4 \\times 9x^2 = 216x^2\\). So \\(16 - 96x + 216x^2 + \\ldots\\)"
    ]
   }
  ],
  "terms": [
   "binomial expansion",
   "coefficient",
   "Pascal's triangle",
   "ascending powers",
   "general term"
  ],
  "examiner": [
   "correct \\(\\binom{n}{r}\\) values",
   "brackets round \\((kx)^r\\)",
   "correct signs for a negative term",
   "coefficient stated, not the whole term"
  ],
  "mistake": "Losing brackets: writing \\(3x^2\\) instead of \\((3x)^2 = 9x^2\\), and missing the minus sign on odd powers of a negative term.",
  "questions": [
   {
    "q": "In the expansion of \\((1 + kx)^7\\), where k is a positive constant, the coefficient of \\(x^2\\) is 84. Find the value of k, and the coefficient of \\(x^3\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\binom{7}{2}k^2 = 84\\)",
     "A1: \\(k = 2\\)",
     "M1: \\(\\binom{7}{3}k^3\\)",
     "A1: 280"
    ],
    "ans": "\\(k = 2\\); coefficient of \\(x^3\\) is 280",
    "check": {
     "v": [
      2,
      280
     ],
     "hint": "k, then the coefficient"
    },
    "worked": [
     "The \\(x^2\\) term: \\(\\binom{7}{2}(kx)^2 = 21k^2x^2\\), so \\(21k^2 = 84 \\Rightarrow k^2 = 4 \\Rightarrow k = 2\\).",
     "The \\(x^3\\) term: \\(\\binom{7}{3}(2x)^3 = 35 \\times 8x^3 = 280x^3\\)."
    ]
   },
   {
    "q": "Find the coefficient of \\(x^3\\) in the expansion of \\((3 - 2x)^6\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\binom{6}{3}\\) used with \\(3^3\\) and \\((-2x)^3\\)",
     "M1: \\(20 \\times 27 \\times (-8)\\)",
     "A1: −4320"
    ],
    "ans": "−4320",
    "check": {
     "v": [
      -4320
     ]
    },
    "worked": [
     "Term in \\(x^3\\): \\(\\binom{6}{3}(3)^3(-2x)^3\\).",
     "\\(= 20 \\times 27 \\times (-8)x^3 = -4320x^3\\)."
    ]
   }
  ]
 },
 "ma-p2-exp.0": {
  "title": "Exponential graphs and the laws of logarithms",
  "notes": [
   "\\(y = a^x\\) (\\(a > 0\\), \\(a \\neq 1\\)) passes through \\((0, 1)\\), is always positive and has the asymptote \\(y = 0\\). It increases for \\(a > 1\\) and decreases for \\(0 < a < 1\\).",
   "\\(\\log_a b = c\\) means \\(a^c = b\\). So \\(\\log_2 8 = 3\\) because \\(2^3 = 8\\).",
   "Laws: \\(\\log_a x + \\log_a y = \\log_a(xy)\\); \\(\\log_a x - \\log_a y = \\log_a\\left(\\frac{x}{y}\\right)\\); \\(k\\log_a x = \\log_a(x^k)\\).",
   "Also \\(\\log_a a = 1\\), \\(\\log_a 1 = 0\\) and \\(\\log_a\\frac{1}{x} = -\\log_a x\\).",
   "There is no law for \\(\\log_a(x + y)\\). Apply the power law before combining: \\(2\\log 3 = \\log 9\\)."
  ],
  "examples": [
   {
    "q": "Write \\(2\\log_a 3 + \\log_a 4 - \\log_a 6\\) as a single logarithm.",
    "steps": [
     "\\(2\\log_a 3 = \\log_a 9\\).",
     "\\(\\log_a 9 + \\log_a 4 - \\log_a 6 = \\log_a\\left(\\frac{9 \\times 4}{6}\\right)\\).",
     "\\(= \\log_a 6\\)."
    ]
   }
  ],
  "terms": [
   "logarithm",
   "base",
   "exponential",
   "asymptote",
   "power law",
   "product law"
  ],
  "examiner": [
   "applies the power law first",
   "combines into a single logarithm",
   "converts between log and index form",
   "rejects values that make a log undefined"
  ],
  "mistake": "Writing \\(\\log(x + 1) + \\log(x - 1)\\) as \\(\\log(2x)\\), or dropping the coefficient in \\(3\\log b\\). Log equations also lose marks when a value that makes the argument negative isn't rejected.",
  "questions": [
   {
    "q": "Given that \\(\\log_a 2 = p\\) and \\(\\log_a 3 = q\\), write \\(\\log_a 18\\) and \\(\\log_a\\left(\\dfrac{16}{9}\\right)\\) in terms of p and q.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(18 = 2 \\times 3^2\\) used",
     "A1: \\(p + 2q\\)",
     "A1: \\(4p - 2q\\)"
    ],
    "ans": "\\(\\log_a 18 = p + 2q\\); \\(\\log_a\\frac{16}{9} = 4p - 2q\\)",
    "worked": [
     "\\(\\log_a 18 = \\log_a 2 + \\log_a 9 = \\log_a 2 + 2\\log_a 3 = p + 2q\\).",
     "\\(\\log_a\\frac{16}{9} = \\log_a 2^4 - \\log_a 3^2 = 4p - 2q\\)."
    ]
   },
   {
    "q": "Solve \\(\\log_2(x + 1) + \\log_2(x - 1) = 3\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\log_2[(x + 1)(x - 1)] = 3\\)",
     "M1: \\(x^2 - 1 = 2^3\\)",
     "A1: \\(x = 3\\) only (\\(x = -3\\) rejected)"
    ],
    "ans": "\\(x = 3\\)",
    "check": {
     "v": [
      3
     ]
    },
    "worked": [
     "\\(\\log_2[(x + 1)(x - 1)] = 3 \\Rightarrow x^2 - 1 = 8\\).",
     "\\(x^2 = 9\\), so \\(x = 3\\) or \\(x = -3\\).",
     "\\(x = -3\\) makes \\(x - 1\\) negative, so its log is undefined. \\(x = 3\\)."
    ]
   }
  ]
 },
 "ma-p2-exp.1": {
  "title": "Solving exponential and logarithmic equations",
  "notes": [
   "To solve \\(a^x = b\\), take logs of both sides: \\(x\\log a = \\log b\\), so \\(x = \\dfrac{\\log b}{\\log a}\\). Any base works, as long as you use the same one on both sides.",
   "Change of base: \\(\\log_a b = \\dfrac{\\log_c b}{\\log_c a}\\).",
   "With different bases on each side, \\(3^{2x-1} = 5^x\\): take logs, expand, collect the x terms, factorise x out, and divide.",
   "A hidden quadratic in \\(3^x\\): \\(3^{2x} = (3^x)^2\\). Solve for \\(3^x\\) first, then reject any negative value.",
   "For log equations, combine into a single log, then convert to index form. Check every answer makes each log's argument positive."
  ],
  "examples": [
   {
    "q": "Solve \\(5^x = 12\\), giving x to 3 significant figures.",
    "steps": [
     "\\(x\\log 5 = \\log 12\\).",
     "\\(x = \\frac{\\log 12}{\\log 5} = 1.54\\)."
    ]
   }
  ],
  "terms": [
   "logarithm",
   "change of base",
   "index form",
   "argument of a log"
  ],
  "examiner": [
   "takes logs of both sides",
   "collects terms in x",
   "converts to index form correctly",
   "checks solutions are valid"
  ],
  "mistake": "Writing \\(6^{3x}\\) as \\(18^x\\) (it is \\(216^x\\)), and rounding part way through. Keep calculator values until the end.",
  "questions": [
   {
    "q": "Solve \\(3^{2x - 1} = 5^x\\), giving x to 3 significant figures.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\((2x - 1)\\ln 3 = x\\ln 5\\)",
     "M1: \\(x(2\\ln 3 - \\ln 5) = \\ln 3\\)",
     "A1: \\(x = 1.87\\)"
    ],
    "ans": "\\(x = \\dfrac{\\ln 3}{2\\ln 3 - \\ln 5} = 1.87\\)",
    "check": {
     "v": [
      1.869066370961402
     ],
     "tol": 0.003
    },
    "worked": [
     "Take logs: \\((2x - 1)\\ln 3 = x\\ln 5\\).",
     "\\(2x\\ln 3 - \\ln 3 = x\\ln 5 \\Rightarrow x(2\\ln 3 - \\ln 5) = \\ln 3\\).",
     "\\(x = \\frac{\\ln 3}{2\\ln 3 - \\ln 5} = \\frac{1.0986}{0.5878} = 1.87\\)."
    ]
   },
   {
    "q": "Solve \\(2\\log_3 x - \\log_3(x - 2) = 2\\), \\(x > 2\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(2\\log_3 x = \\log_3 x^2\\)",
     "M1: \\(\\log_3\\frac{x^2}{x - 2} = 2\\)",
     "M1: \\(x^2 = 9(x - 2)\\)",
     "A1: \\(x^2 - 9x + 18 = 0\\)",
     "A1: \\(x = 3\\) and \\(x = 6\\)"
    ],
    "ans": "\\(x = 3\\) or \\(x = 6\\)",
    "check": {
     "v": [
      3,
      6
     ]
    },
    "worked": [
     "\\(\\log_3 x^2 - \\log_3(x - 2) = 2 \\Rightarrow \\log_3\\frac{x^2}{x - 2} = 2\\).",
     "\\(\\frac{x^2}{x - 2} = 3^2 = 9 \\Rightarrow x^2 = 9x - 18\\).",
     "\\(x^2 - 9x + 18 = 0 \\Rightarrow (x - 3)(x - 6) = 0\\).",
     "Both are greater than 2, so both are valid: \\(x = 3\\) or \\(x = 6\\)."
    ]
   }
  ]
 },
 "ma-p2-exp.2": {
  "title": "Trigonometric identities",
  "notes": [
   "\\(\\tan\\theta \\equiv \\dfrac{\\sin\\theta}{\\cos\\theta}\\) and \\(\\sin^2\\theta + \\cos^2\\theta \\equiv 1\\).",
   "Rearranged forms are just as useful: \\(\\sin^2\\theta = 1 - \\cos^2\\theta\\) and \\(\\cos^2\\theta = 1 - \\sin^2\\theta\\).",
   "To prove an identity, start from one side (usually the more complicated one) and work line by line to the other. Never treat it as an equation and work on both sides at once.",
   "Exact values from one ratio: given \\(\\sin\\theta\\), find \\(\\cos\\theta = \\pm\\sqrt{1 - \\sin^2\\theta}\\), choosing the sign from the quadrant (cos is negative for obtuse angles).",
   "Use the identities to write an equation in terms of one function before solving it."
  ],
  "examples": [
   {
    "q": "Show that \\(\\dfrac{1 - \\cos^2\\theta}{\\cos\\theta} \\equiv \\sin\\theta\\tan\\theta\\).",
    "steps": [
     "LHS \\(= \\dfrac{\\sin^2\\theta}{\\cos\\theta}\\), using \\(1 - \\cos^2\\theta = \\sin^2\\theta\\).",
     "\\(= \\sin\\theta \\times \\dfrac{\\sin\\theta}{\\cos\\theta} = \\sin\\theta\\tan\\theta\\) = RHS."
    ]
   }
  ],
  "terms": [
   "identity",
   "Pythagorean identity",
   "exact value",
   "quadrant",
   "LHS",
   "RHS"
  ],
  "examiner": [
   "starts from one side only",
   "each identity step shown",
   "correct sign for the quadrant",
   "exact surd form"
  ],
  "mistake": "Starting from the identity you are trying to prove, or skipping lines so the step that uses \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) is not shown.",
  "questions": [
   {
    "q": "Given that \\(\\sin\\theta = \\frac{2}{3}\\) and that θ is obtuse, find the exact values of \\(\\cos\\theta\\) and \\(\\tan\\theta\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\cos^2\\theta = 1 - \\frac{4}{9} = \\frac{5}{9}\\)",
     "A1: \\(\\cos\\theta = -\\frac{\\sqrt{5}}{3}\\)",
     "A1: \\(\\tan\\theta = -\\frac{2}{\\sqrt{5}} = -\\frac{2\\sqrt{5}}{5}\\)"
    ],
    "ans": "\\(\\cos\\theta = -\\frac{\\sqrt{5}}{3}\\), \\(\\tan\\theta = -\\frac{2\\sqrt{5}}{5}\\)",
    "check": {
     "v": [
      -0.7453559924999299,
      -0.8944271909999159
     ],
     "hint": "cos θ, then tan θ"
    },
    "worked": [
     "\\(\\cos^2\\theta = 1 - \\sin^2\\theta = 1 - \\frac{4}{9} = \\frac{5}{9}\\).",
     "θ is obtuse, so cos θ is negative: \\(\\cos\\theta = -\\frac{\\sqrt{5}}{3}\\).",
     "\\(\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{2/3}{-\\sqrt{5}/3} = -\\frac{2}{\\sqrt{5}} = -\\frac{2\\sqrt{5}}{5}\\)."
    ]
   },
   {
    "q": "Prove that \\(\\tan\\theta + \\dfrac{1}{\\tan\\theta} \\equiv \\dfrac{1}{\\sin\\theta\\cos\\theta}\\).",
    "marks": 4,
    "kind": "proof",
    "ms": [
     "M1: writes tan as \\(\\frac{\\sin\\theta}{\\cos\\theta}\\)",
     "M1: combines over a common denominator \\(\\sin\\theta\\cos\\theta\\)",
     "M1: uses \\(\\sin^2\\theta + \\cos^2\\theta = 1\\)",
     "A1: reaches the RHS with every step shown"
    ],
    "ans": "LHS \\(= \\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\frac{1}{\\sin\\theta\\cos\\theta}\\)",
    "worked": [
     "LHS \\(= \\dfrac{\\sin\\theta}{\\cos\\theta} + \\dfrac{\\cos\\theta}{\\sin\\theta}\\).",
     "\\(= \\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta}\\).",
     "\\(= \\dfrac{1}{\\sin\\theta\\cos\\theta}\\) = RHS."
    ]
   }
  ]
 },
 "ma-p2-exp.3": {
  "title": "Solving trigonometric equations",
  "notes": [
   "Find the principal value with your calculator, then the other solutions in the interval. Sine: \\(\\alpha\\) and \\(180° - \\alpha\\). Cosine: \\(\\alpha\\) and \\(360° - \\alpha\\). Tangent: \\(\\alpha\\) and \\(\\alpha + 180°\\). Add or subtract 360° as needed.",
   "In radians, replace 180° with \\(\\pi\\) and 360° with \\(2\\pi\\).",
   "For \\(\\sin 2x = k\\) with \\(0 \\leq x < 360°\\), solve for \\(2x\\) in \\(0 \\leq 2x < 720°\\), then halve. For \\(\\sin(x + 30°) = k\\), solve for \\(x + 30°\\) in the shifted interval, then subtract.",
   "A quadratic in \\(\\sin x\\): factorise, then solve each factor. Reject values outside \\([-1, 1]\\).",
   "Don't divide both sides by \\(\\sin x\\) or \\(\\cos x\\): you lose the solutions where it equals 0. Factorise instead.",
   "Use \\(\\sin^2 x + \\cos^2 x = 1\\) or \\(\\tan x = \\frac{\\sin x}{\\cos x}\\) to write the equation in one function first."
  ],
  "examples": [
   {
    "q": "Solve \\(2\\sin^2 x - \\sin x - 1 = 0\\) for \\(0 \\leq x < 360°\\).",
    "steps": [
     "\\((2\\sin x + 1)(\\sin x - 1) = 0\\).",
     "\\(\\sin x = 1\\): \\(x = 90°\\).",
     "\\(\\sin x = -\\frac{1}{2}\\): \\(x = 210°\\) or \\(330°\\). Solutions: \\(90°, 210°, 330°\\)."
    ]
   }
  ],
  "terms": [
   "principal value",
   "interval",
   "quadratic in sin x",
   "symmetry"
  ],
  "examiner": [
   "uses an identity to get one function",
   "factorises correctly",
   "finds every solution in the interval",
   "no extra solutions outside the interval"
  ],
  "mistake": "Missing a second solution (only the calculator's value), and cancelling \\(\\sin x\\) from both sides, which loses the solutions where \\(\\sin x = 0\\).",
  "questions": [
   {
    "q": "Solve \\(3\\cos^2 x = \\sin x + 1\\) for \\(0 \\leq x < 360°\\), giving answers to 1 decimal place.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: uses \\(\\cos^2 x = 1 - \\sin^2 x\\)",
     "A1: \\(3\\sin^2 x + \\sin x - 2 = 0\\)",
     "M1: \\((3\\sin x - 2)(\\sin x + 1) = 0\\)",
     "A1: 41.8°, 138.2°",
     "A1: 270°"
    ],
    "ans": "\\(x = 41.8°, 138.2°, 270°\\)",
    "check": {
     "v": [
      41.8,
      138.2,
      270
     ],
     "tol": 0.002,
     "hint": "all three angles"
    },
    "worked": [
     "\\(3(1 - \\sin^2 x) = \\sin x + 1 \\Rightarrow 3\\sin^2 x + \\sin x - 2 = 0\\).",
     "\\((3\\sin x - 2)(\\sin x + 1) = 0\\).",
     "\\(\\sin x = \\frac{2}{3}\\): \\(x = 41.8°\\) or \\(180° - 41.8° = 138.2°\\).",
     "\\(\\sin x = -1\\): \\(x = 270°\\)."
    ]
   },
   {
    "q": "Solve \\(\\tan 2x = \\sqrt{3}\\) for \\(0 \\leq x < \\pi\\), giving exact answers.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(2x = \\frac{\\pi}{3}\\)",
     "M1: \\(2x = \\frac{\\pi}{3} + \\pi = \\frac{4\\pi}{3}\\) (interval \\(0 \\leq 2x < 2\\pi\\))",
     "A1: \\(x = \\frac{\\pi}{6}, \\frac{2\\pi}{3}\\)"
    ],
    "ans": "\\(x = \\frac{\\pi}{6}\\) or \\(\\frac{2\\pi}{3}\\)",
    "check": {
     "v": [
      0.5235987755982988,
      2.0943951023931953
     ],
     "hint": "both values, for example pi/6, 2pi/3"
    },
    "worked": [
     "\\(0 \\leq x < \\pi\\) means \\(0 \\leq 2x < 2\\pi\\).",
     "\\(\\tan 2x = \\sqrt{3}\\): \\(2x = \\frac{\\pi}{3}\\) or \\(\\frac{\\pi}{3} + \\pi = \\frac{4\\pi}{3}\\).",
     "\\(x = \\frac{\\pi}{6}\\) or \\(\\frac{2\\pi}{3}\\)."
    ]
   }
  ]
 },
 "ma-p2-calc.0": {
  "title": "Stationary points; increasing and decreasing functions",
  "notes": [
   "At a stationary point \\(\\frac{dy}{dx} = 0\\). Solve this for x, then substitute into y for the coordinates.",
   "Nature: if \\(\\frac{d^2y}{dx^2} > 0\\) it is a minimum; if \\(< 0\\) a maximum. If it is 0, check the sign of the gradient either side.",
   "A function is increasing where \\(f'(x) > 0\\) and decreasing where \\(f'(x) < 0\\). To find the interval, solve the inequality.",
   "Show the second derivative and its sign at each point, and state the conclusion ('so it is a minimum').",
   "Sketching: use the stationary points, the intercepts and the end behaviour together."
  ],
  "examples": [
   {
    "q": "Find the stationary points of \\(y = x^3 - 6x^2 + 9x + 1\\) and their nature.",
    "steps": [
     "\\(\\frac{dy}{dx} = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0\\), so \\(x = 1\\) or \\(x = 3\\).",
     "\\(y(1) = 5\\) and \\(y(3) = 1\\).",
     "\\(\\frac{d^2y}{dx^2} = 6x - 12\\): at \\(x = 1\\) it is \\(-6 < 0\\), a maximum at \\((1, 5)\\); at \\(x = 3\\) it is \\(6 > 0\\), a minimum at \\((3, 1)\\)."
    ]
   }
  ],
  "terms": [
   "stationary point",
   "maximum",
   "minimum",
   "second derivative",
   "increasing",
   "decreasing"
  ],
  "examiner": [
   "sets \\(\\frac{dy}{dx} = 0\\)",
   "solves for both x values",
   "substitutes into the original equation for y",
   "\\(\\frac{d^2y}{dx^2}\\) evaluated with its sign and a conclusion"
  ],
  "mistake": "Substituting into the derivative instead of the curve to find y, and stating 'minimum' without showing the value or sign of the second derivative.",
  "questions": [
   {
    "q": "Find the coordinates of the stationary points of \\(y = 2x^3 - 3x^2 - 12x + 4\\), and determine their nature.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{dy}{dx} = 6x^2 - 6x - 12\\)",
     "M1: sets \\(= 0\\) and solves",
     "A1: \\(x = 2\\) and \\(x = -1\\)",
     "A1: \\((2, -16)\\) and \\((-1, 11)\\)",
     "M1: \\(\\frac{d^2y}{dx^2} = 12x - 6\\) evaluated",
     "A1: \\((2, -16)\\) minimum, \\((-1, 11)\\) maximum"
    ],
    "ans": "Minimum \\((2, -16)\\); maximum \\((-1, 11)\\)",
    "check": {
     "v": [
      2,
      -16,
      -1,
      11
     ],
     "hint": "x and y of both points"
    },
    "worked": [
     "\\(\\frac{dy}{dx} = 6x^2 - 6x - 12 = 6(x - 2)(x + 1) = 0\\), so \\(x = 2\\) or \\(x = -1\\).",
     "\\(y(2) = 16 - 12 - 24 + 4 = -16\\); \\(y(-1) = -2 - 3 + 12 + 4 = 11\\).",
     "\\(\\frac{d^2y}{dx^2} = 12x - 6\\): at \\(x = 2\\), \\(18 > 0\\), minimum; at \\(x = -1\\), \\(-18 < 0\\), maximum."
    ]
   },
   {
    "q": "Find the set of values of x for which \\(f(x) = x^3 - 3x^2 - 9x + 2\\) is increasing.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(f'(x) = 3x^2 - 6x - 9\\)",
     "M1: \\(f'(x) > 0\\) and critical values \\(-1\\) and 3",
     "A1: \\(x < -1\\) or \\(x > 3\\)"
    ],
    "ans": "\\(x < -1\\) or \\(x > 3\\)",
    "check": {
     "v": [
      -1,
      3
     ],
     "hint": "the two critical values"
    },
    "worked": [
     "\\(f'(x) = 3x^2 - 6x - 9 = 3(x - 3)(x + 1)\\).",
     "Increasing where \\(f'(x) > 0\\): outside the roots.",
     "\\(x < -1\\) or \\(x > 3\\)."
    ]
   }
  ]
 },
 "ma-p2-calc.1": {
  "title": "Optimisation problems",
  "notes": [
   "Write the quantity to maximise or minimise in terms of one variable. Use the constraint (a fixed volume, perimeter or area) to eliminate the other variable.",
   "Differentiate, set the derivative equal to 0 and solve. Reject values that make no sense, such as negative lengths.",
   "Justify the nature of the point with the second derivative (or the gradient's sign change).",
   "Substitute back to find the maximum or minimum value, and give units.",
   "Read the shape carefully: an open box has no lid, so its surface area has one fewer face."
  ],
  "examples": [
   {
    "q": "A rectangle has perimeter 40 cm. Find its maximum area.",
    "steps": [
     "Sides x and \\(20 - x\\): \\(A = x(20 - x) = 20x - x^2\\).",
     "\\(\\frac{dA}{dx} = 20 - 2x = 0 \\Rightarrow x = 10\\).",
     "\\(\\frac{d^2A}{dx^2} = -2 < 0\\), a maximum. \\(A = 100\\) cm²."
    ]
   }
  ],
  "terms": [
   "optimisation",
   "constraint",
   "maximum",
   "minimum",
   "second derivative test"
  ],
  "examiner": [
   "expression in one variable",
   "derivative set to 0",
   "cube root, not square root, where needed",
   "nature justified",
   "final value with units"
  ],
  "mistake": "Taking a square root where a cube root is needed, and finding x but never giving the maximum or minimum value the question asks for.",
  "questions": [
   {
    "q": "A closed cylinder has volume 500 cm³. Show that its surface area is \\(S = 2\\pi r^2 + \\dfrac{1000}{r}\\), and find, to 3 significant figures, the value of r that minimises S and the minimum surface area.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\pi r^2h = 500 \\Rightarrow h = \\frac{500}{\\pi r^2}\\), substituted into \\(S = 2\\pi r^2 + 2\\pi rh\\)",
     "A1: \\(S = 2\\pi r^2 + \\frac{1000}{r}\\)",
     "M1: \\(\\frac{dS}{dr} = 4\\pi r - \\frac{1000}{r^2} = 0\\)",
     "A1: \\(r = 4.30\\)",
     "M1: \\(\\frac{d^2S}{dr^2} = 4\\pi + \\frac{2000}{r^3} > 0\\), so a minimum",
     "A1: \\(S = 349\\) cm²"
    ],
    "ans": "\\(r = 4.30\\) cm; minimum \\(S = 349\\) cm²",
    "check": {
     "v": [
      4.3012700691404975,
      348.7342054528878
     ],
     "tol": 0.003,
     "hint": "r, then the minimum S"
    },
    "worked": [
     "\\(h = \\frac{500}{\\pi r^2}\\), so \\(2\\pi rh = \\frac{1000}{r}\\) and \\(S = 2\\pi r^2 + \\frac{1000}{r}\\).",
     "\\(\\frac{dS}{dr} = 4\\pi r - 1000r^{-2} = 0 \\Rightarrow r^3 = \\frac{250}{\\pi}\\), so \\(r = 4.30\\).",
     "\\(\\frac{d^2S}{dr^2} = 4\\pi + 2000r^{-3} > 0\\), so this is a minimum.",
     "\\(S = 2\\pi(4.30)^2 + \\frac{1000}{4.30} = 349\\) cm²."
    ]
   },
   {
    "q": "Squares of side x cm are cut from each corner of a 12 cm by 12 cm sheet, and the sides are folded up to make an open box. Find the value of x that gives the greatest volume, and the greatest volume.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(V = x(12 - 2x)^2\\)",
     "M1: differentiates, e.g. \\(V = 144x - 48x^2 + 4x^3\\), \\(\\frac{dV}{dx} = 144 - 96x + 12x^2\\)",
     "M1: sets \\(= 0\\): \\(x^2 - 8x + 12 = 0\\)",
     "A1: \\(x = 2\\) (\\(x = 6\\) rejected: it gives no box)",
     "A1: \\(V = 128\\) cm³"
    ],
    "ans": "\\(x = 2\\); greatest volume 128 cm³",
    "check": {
     "v": [
      2,
      128
     ],
     "hint": "x, then the volume"
    },
    "worked": [
     "Base \\((12 - 2x)\\) by \\((12 - 2x)\\), height x: \\(V = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x\\).",
     "\\(\\frac{dV}{dx} = 12x^2 - 96x + 144 = 12(x - 2)(x - 6) = 0\\).",
     "\\(x = 6\\) leaves no base, so \\(x = 2\\). \\(\\frac{d^2V}{dx^2} = 24x - 96 = -48 < 0\\): a maximum.",
     "\\(V = 2 \\times 8^2 = 128\\) cm³."
    ]
   }
  ]
 },
 "ma-p2-calc.2": {
  "title": "Definite integrals and areas",
  "notes": [
   "\\(\\displaystyle\\int_a^b f(x)\\,dx = \\big[F(x)\\big]_a^b = F(b) - F(a)\\), where F is any integral of f. No + c is needed.",
   "For a curve above the x-axis, the area between the curve, the axis and the lines \\(x = a\\) and \\(x = b\\) is \\(\\int_a^b y\\,dx\\).",
   "Below the x-axis the integral is negative. The area is its size. If the curve crosses the axis, split the integral at the root.",
   "Area between a curve and a line: integrate (top − bottom) between the x-coordinates of the intersections. Or find the area under the curve and add or subtract a triangle or trapezium.",
   "Give exact answers when asked: fractions and surds, not rounded decimals."
  ],
  "examples": [
   {
    "q": "Evaluate \\(\\displaystyle\\int_1^4 3\\sqrt{x}\\,dx\\).",
    "steps": [
     "\\(\\int 3x^{\\frac{1}{2}}\\,dx = 2x^{\\frac{3}{2}}\\).",
     "\\(\\big[2x^{\\frac{3}{2}}\\big]_1^4 = 2(8) - 2(1) = 14\\)."
    ]
   }
  ],
  "terms": [
   "definite integral",
   "limits",
   "area under a curve",
   "region"
  ],
  "examiner": [
   "integrates correctly before substituting",
   "substitutes the limits and subtracts",
   "finds intersection points for the limits",
   "uses top minus bottom, or subtracts the triangle"
  ],
  "mistake": "Forgetting the shape under the line (a triangle or rectangle) that must be subtracted, and using a calculator's integral without showing the integration.",
  "questions": [
   {
    "q": "Find the exact value of \\(\\displaystyle\\int_1^2\\left(6x^2 - \\frac{4}{x^2}\\right)dx\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: integrates, one power raised",
     "A1: \\(2x^3 + 4x^{-1}\\)",
     "M1: substitutes the limits and subtracts",
     "A1: 12"
    ],
    "ans": "12",
    "check": {
     "v": [
      12
     ]
    },
    "worked": [
     "\\(\\int(6x^2 - 4x^{-2})\\,dx = 2x^3 + 4x^{-1}\\).",
     "At 2: \\(16 + 2 = 18\\). At 1: \\(2 + 4 = 6\\).",
     "\\(18 - 6 = 12\\)."
    ]
   },
   {
    "q": "Find the exact area of the region bounded by the curve \\(y = 6x - x^2\\) and the line \\(y = 2x\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(6x - x^2 = 2x\\)",
     "A1: \\(x = 0\\) and \\(x = 4\\)",
     "M1: \\(\\int_0^4\\left[(6x - x^2) - 2x\\right]dx\\)",
     "M1: integrates: \\(2x^2 - \\frac{x^3}{3}\\)",
     "M1: substitutes the limits",
     "A1: \\(\\frac{32}{3}\\)"
    ],
    "ans": "\\(\\frac{32}{3}\\)",
    "check": {
     "v": [
      10.666666666666666
     ]
    },
    "worked": [
     "\\(6x - x^2 = 2x \\Rightarrow x(4 - x) = 0\\), so \\(x = 0\\) and \\(x = 4\\).",
     "The curve is above the line between them: area \\(= \\int_0^4 (4x - x^2)\\,dx\\).",
     "\\(= \\left[2x^2 - \\frac{x^3}{3}\\right]_0^4 = 32 - \\frac{64}{3} = \\frac{32}{3}\\)."
    ]
   }
  ]
 },
 "ma-p2-calc.3": {
  "title": "The trapezium rule",
  "notes": [
   "\\(\\displaystyle\\int_a^b y\\,dx \\approx \\frac{h}{2}\\left[y_0 + 2(y_1 + y_2 + \\ldots + y_{n-1}) + y_n\\right]\\), where \\(h = \\frac{b - a}{n}\\) for n strips.",
   "n strips need \\(n + 1\\) ordinates (y-values). Strip width uses the number of strips, not the number of ordinates.",
   "More strips (smaller h) give a better approximation.",
   "If the curve bends upwards (convex, \\(\\frac{d^2y}{dx^2} > 0\\)), the trapezia sit above it and the rule overestimates. If it bends downwards (concave), it underestimates.",
   "Related integrals: \\(\\int_a^b (k + y)\\,dx = k(b - a) + \\int_a^b y\\,dx\\), so you can reuse an earlier estimate."
  ],
  "examples": [
   {
    "q": "With 4 strips, \\(h = \\frac{2 - 0}{4} = 0.5\\) for \\(\\int_0^2 y\\,dx\\). Which x-values are needed?",
    "steps": [
     "\\(x = 0, 0.5, 1, 1.5, 2\\): five ordinates for four strips."
    ]
   }
  ],
  "terms": [
   "trapezium rule",
   "strip",
   "ordinate",
   "overestimate",
   "underestimate",
   "convex",
   "concave"
  ],
  "examiner": [
   "correct h",
   "correct bracket structure with 2 × the middle values",
   "values to the accuracy given",
   "reason linked to the shape of the curve"
  ],
  "mistake": "Using the number of ordinates for n (so h is wrong), and missing the outer bracket so only part of the sum is multiplied by \\(\\frac{h}{2}\\).",
  "questions": [
   {
    "q": "Use the trapezium rule with 4 strips to estimate \\(\\displaystyle\\int_0^2\\sqrt{x^3 + 1}\\,dx\\), giving your answer to 3 decimal places.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(h = 0.5\\)",
     "B1: y-values 1, 1.0607, 1.4142, 2.0917, 3",
     "M1: \\(\\frac{0.5}{2}\\left[1 + 3 + 2(1.0607 + 1.4142 + 2.0917)\\right]\\)",
     "A1: 3.283"
    ],
    "ans": "3.283",
    "check": {
     "v": [
      3.2833
     ],
     "tol": 0.0004
    },
    "worked": [
     "\\(h = \\frac{2}{4} = 0.5\\). y-values at \\(x = 0, 0.5, 1, 1.5, 2\\): 1, 1.06066, 1.41421, 2.09165, 3.",
     "\\(\\frac{0.5}{2}\\left[1 + 3 + 2(1.06066 + 1.41421 + 2.09165)\\right] = 0.25 \\times 13.13304\\).",
     "\\(= 3.283\\)."
    ]
   },
   {
    "q": "Using your answer to the previous question, estimate \\(\\displaystyle\\int_0^2\\left(5 + \\sqrt{x^3 + 1}\\right)dx\\).",
    "marks": 2,
    "kind": "method",
    "ms": [
     "M1: \\(\\int_0^2 5\\,dx = 10\\) added to the estimate",
     "A1: 13.283"
    ],
    "ans": "13.283",
    "check": {
     "v": [
      13.2833
     ],
     "tol": 0.0004
    },
    "worked": [
     "\\(\\int_0^2 5\\,dx = 10\\).",
     "\\(10 + 3.283 = 13.283\\)."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "ma-p2-alg.0": [
  "Which value of n is a counter-example to '\\(2^n + 1\\) is prime for every positive integer n'?",
  [
   "n = 3",
   "n = 1",
   "n = 2",
   "n = 4"
  ],
  0,
  "\\(2^3 + 1 = 9 = 3 \\times 3\\), which is not prime. n = 1, 2 and 4 give 3, 5 and 17, which are all prime."
 ],
 "ma-p2-alg.1": [
  "What is the remainder when \\(x^3 - 4x + 5\\) is divided by \\((x - 2)\\)?",
  [
   "5",
   "−3",
   "13",
   "0"
  ],
  0,
  "By the remainder theorem the remainder is \\(f(2) = 8 - 8 + 5 = 5\\). Dividing by \\((x - 2)\\) means substituting \\(x = 2\\)."
 ],
 "ma-p2-alg.2": [
  "What is the centre of the circle \\((x + 3)^2 + (y - 1)^2 = 16\\)?",
  [
   "\\((-3, 1)\\)",
   "\\((3, -1)\\)",
   "\\((-3, -1)\\)",
   "\\((3, 1)\\)"
  ],
  0,
  "\\((x - a)^2 + (y - b)^2 = r^2\\) has centre \\((a, b)\\). \\(x + 3 = x - (-3)\\), so \\(a = -3\\), and \\(b = 1\\)."
 ],
 "ma-p2-seq.0": [
  "\\(u_1 = 5\\) and \\(u_{n+1} = -u_n\\). What is the order of this periodic sequence?",
  [
   "2",
   "1",
   "5",
   "It is not periodic"
  ],
  0,
  "The terms are 5, −5, 5, −5, ... so the pattern repeats every 2 terms."
 ],
 "ma-p2-seq.1": [
  "What is \\(\\displaystyle\\sum_{r=1}^{100} r\\)?",
  [
   "5050",
   "5000",
   "10100",
   "4950"
  ],
  0,
  "\\(\\frac{n(n + 1)}{2} = \\frac{100 \\times 101}{2} = 5050\\). 4950 is \\(\\frac{100 \\times 99}{2}\\), using \\(n - 1\\) by mistake."
 ],
 "ma-p2-seq.2": [
  "Which geometric series has a sum to infinity?",
  [
   "\\(r = -0.6\\)",
   "\\(r = 1.5\\)",
   "\\(r = -2\\)",
   "\\(r = 1\\)"
  ],
  0,
  "A sum to infinity needs \\(|r| < 1\\). Only \\(|-0.6| = 0.6\\) is less than 1. A negative r is fine: the terms alternate in sign but still shrink."
 ],
 "ma-p2-seq.3": [
  "What is the coefficient of \\(x^2\\) in \\((1 + 3x)^5\\)?",
  [
   "90",
   "30",
   "45",
   "10"
  ],
  0,
  "\\(\\binom{5}{2}(3x)^2 = 10 \\times 9x^2 = 90x^2\\). 30 forgets to square the 3."
 ],
 "ma-p2-exp.0": [
  "What is \\(\\log_3 81\\)?",
  [
   "4",
   "27",
   "3",
   "9"
  ],
  0,
  "\\(3^4 = 81\\), so \\(\\log_3 81 = 4\\). 27 is \\(81 \\div 3\\), which isn't what a logarithm measures."
 ],
 "ma-p2-exp.1": [
  "Which is the solution of \\(2^x = 7\\)?",
  [
   "\\(x = \\frac{\\log 7}{\\log 2}\\)",
   "\\(x = \\log\\frac{7}{2}\\)",
   "\\(x = \\frac{7}{2}\\)",
   "\\(x = \\log 7 - \\log 2\\)"
  ],
  0,
  "Taking logs: \\(x\\log 2 = \\log 7\\). Dividing logs is not the same as the log of a quotient, so B and D are wrong."
 ],
 "ma-p2-exp.2": [
  "θ is acute and \\(\\cos\\theta = 0.6\\). What is \\(\\sin\\theta\\)?",
  [
   "0.8",
   "0.4",
   "0.64",
   "−0.8"
  ],
  0,
  "\\(\\sin^2\\theta = 1 - 0.36 = 0.64\\), so \\(\\sin\\theta = 0.8\\) (positive, since θ is acute). 0.4 wrongly uses \\(\\sin\\theta = 1 - \\cos\\theta\\)."
 ],
 "ma-p2-exp.3": [
  "How many solutions does \\(\\sin 2x = 0.5\\) have for \\(0 \\leq x < 360°\\)?",
  [
   "4",
   "2",
   "1",
   "8"
  ],
  0,
  "2x runs from 0° to 720°, two full cycles. Each cycle gives two solutions, so there are 4: \\(x = 15°, 75°, 195°, 255°\\)."
 ],
 "ma-p2-calc.0": [
  "At a stationary point, \\(f''(a) < 0\\). What kind of point is it?",
  [
   "A maximum",
   "A minimum",
   "A point of inflection",
   "It cannot be decided"
  ],
  0,
  "A negative second derivative means the gradient is decreasing through zero: positive then negative, so the curve goes up then down. That is a maximum."
 ],
 "ma-p2-calc.1": [
  "You have found x where \\(\\frac{dV}{dx} = 0\\). What shows it gives the greatest volume?",
  [
   "\\(\\frac{d^2V}{dx^2} < 0\\) at that x",
   "\\(\\frac{d^2V}{dx^2} > 0\\) at that x",
   "V is positive at that x",
   "x is positive"
  ],
  0,
  "A maximum has a negative second derivative. A positive one would mean a minimum; V or x being positive says nothing about the nature."
 ],
 "ma-p2-calc.2": [
  "\\(\\int_1^3 f(x)\\,dx = -\\frac{4}{3}\\), and \\(f(x) < 0\\) for \\(1 < x < 3\\). What is the area between the curve and the x-axis from 1 to 3?",
  [
   "\\(\\frac{4}{3}\\)",
   "\\(-\\frac{4}{3}\\)",
   "0",
   "\\(\\frac{8}{3}\\)"
  ],
  0,
  "An area is never negative. The curve is below the axis, so the integral is negative and the area is its size, \\(\\frac{4}{3}\\)."
 ],
 "ma-p2-calc.3": [
  "A curve has \\(\\frac{d^2y}{dx^2} > 0\\) throughout the interval. What does the trapezium rule give?",
  [
   "An overestimate",
   "An underestimate",
   "The exact value",
   "It depends on the number of strips"
  ],
  0,
  "A convex curve (bending upwards) lies below its chords, so the trapezia include extra area: an overestimate. More strips reduce the error but don't change its direction."
 ]
});
