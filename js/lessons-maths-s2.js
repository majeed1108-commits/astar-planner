/* LESSONS: Mathematics S2. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ma-s2-bp.0": {
  "title": "The binomial distribution",
  "notes": [
   "\\(X \\sim B(n, p)\\) counts the successes in n trials when: there is a fixed number of trials, each trial has two outcomes, trials are independent, and the probability of success p is the same each time.",
   "\\(P(X = r) = \\binom{n}{r}p^r(1 - p)^{n - r}\\).",
   "The tables give cumulative probabilities \\(P(X \\leq x)\\). Convert other forms: \\(P(X = r) = P(X \\leq r) - P(X \\leq r - 1)\\); \\(P(X \\geq r) = 1 - P(X \\leq r - 1)\\); \\(P(a \\leq X \\leq b) = P(X \\leq b) - P(X \\leq a - 1)\\).",
   "For p > 0.5, count failures instead: if \\(X \\sim B(n, p)\\), then \\(n - X \\sim B(n, 1 - p)\\).",
   "In context, criticise the model by questioning independence or a constant p."
  ],
  "examples": [
   {
    "q": "\\(X \\sim B(10, 0.2)\\). Find \\(P(X = 2)\\).",
    "steps": [
     "\\(\\binom{10}{2}(0.2)^2(0.8)^8 = 45 \\times 0.04 \\times 0.1678\\).",
     "\\(= 0.302\\)."
    ]
   }
  ],
  "terms": [
   "binomial distribution",
   "trial",
   "success",
   "independent",
   "cumulative probability"
  ],
  "examiner": [
   "conditions stated in context",
   "inequalities converted correctly",
   "table values to 4 d.p.",
   "n − X used for p > 0.5"
  ],
  "mistake": "Reading \\(P(X \\geq 3)\\) as \\(1 - P(X \\leq 3)\\), which drops the value 3 from the event.",
  "questions": [
   {
    "q": "\\(X \\sim B(20, 0.3)\\). Find \\(P(X = 6)\\), \\(P(X \\leq 4)\\) and \\(P(3 \\leq X \\leq 8)\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\binom{20}{6}(0.3)^6(0.7)^{14}\\) or \\(P(X \\leq 6) - P(X \\leq 5)\\)",
     "A1: 0.1916",
     "B1: \\(P(X \\leq 4) = 0.2375\\)",
     "M1: \\(P(X \\leq 8) - P(X \\leq 2)\\)",
     "A1: \\(0.8867 - 0.0355 = 0.8512\\)"
    ],
    "ans": "0.1916; 0.2375; 0.8512",
    "check": {
     "v": [
      0.1916,
      0.2375,
      0.8512
     ],
     "tol": 0.003,
     "hint": "the three probabilities"
    },
    "worked": [
     "\\(P(X = 6) = 0.6080 - 0.4164 = 0.1916\\).",
     "\\(P(X \\leq 4) = 0.2375\\) from the tables.",
     "\\(P(3 \\leq X \\leq 8) = P(X \\leq 8) - P(X \\leq 2) = 0.8867 - 0.0355 = 0.8512\\)."
    ]
   },
   {
    "q": "Each bulb from a factory is faulty with probability 0.1, independently. Find the smallest number of bulbs that must be tested for the probability of finding at least one faulty bulb to exceed 0.95.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(1 - 0.9^n > 0.95\\)",
     "M1: \\(n > \\frac{\\ln 0.05}{\\ln 0.9} = 28.4\\)",
     "A1: \\(n = 29\\)"
    ],
    "ans": "29",
    "check": {
     "v": [
      29
     ],
     "hint": "the number of bulbs"
    },
    "worked": [
     "P(at least one faulty) \\(= 1 - 0.9^n > 0.95\\), so \\(0.9^n < 0.05\\).",
     "\\(n\\ln 0.9 < \\ln 0.05\\); dividing by the negative \\(\\ln 0.9\\) reverses the inequality: \\(n > 28.4\\).",
     "So \\(n = 29\\)."
    ]
   }
  ]
 },
 "ma-s2-bp.1": {
  "title": "The Poisson distribution",
  "notes": [
   "\\(X \\sim \\text{Po}(\\lambda)\\) models the number of events in a fixed interval when events occur singly, independently and at a constant average rate λ.",
   "\\(P(X = r) = \\dfrac{e^{-\\lambda}\\lambda^r}{r!}\\) for r = 0, 1, 2, …",
   "Scale λ with the interval: 3 per 10 minutes is Po(6) per 20 minutes. Independent Poisson counts add: Po(a) + Po(b) = Po(a + b).",
   "Cumulative tables give \\(P(X \\leq x)\\); use the same conversions as for the binomial.",
   "Combined questions: find a probability p for one interval, then use B(n, p) for several intervals."
  ],
  "examples": [
   {
    "q": "\\(X \\sim \\text{Po}(2)\\). Find \\(P(X = 0)\\).",
    "steps": [
     "\\(e^{-2} = 0.1353\\)."
    ]
   }
  ],
  "terms": [
   "Poisson distribution",
   "rate",
   "interval",
   "independent",
   "singly"
  ],
  "examiner": [
   "λ scaled to the interval",
   "conditions in context",
   "tables used correctly",
   "binomial for repeated intervals"
  ],
  "mistake": "Forgetting to scale λ when the interval changes.",
  "questions": [
   {
    "q": "Calls to a helpline arrive at random at an average rate of 3 every 10 minutes. Find the probability of exactly 2 calls in a 10-minute period, and of more than 5 calls in a 20-minute period.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{e^{-3}3^2}{2!}\\)",
     "A1: 0.2240",
     "M1: Po(6) and \\(1 - P(X \\leq 5)\\)",
     "A1: \\(1 - 0.4457 = 0.5543\\)"
    ],
    "ans": "0.2240; 0.5543",
    "check": {
     "v": [
      0.224,
      0.5543
     ],
     "tol": 0.003,
     "hint": "the two probabilities"
    },
    "worked": [
     "\\(X \\sim \\text{Po}(3)\\): \\(P(X = 2) = \\frac{9e^{-3}}{2} = 0.2240\\).",
     "In 20 minutes, \\(Y \\sim \\text{Po}(6)\\).",
     "\\(P(Y > 5) = 1 - P(Y \\leq 5) = 1 - 0.4457 = 0.5543\\)."
    ]
   },
   {
    "q": "Calls arrive at 3 every 10 minutes. Find the probability of at least 2 calls in a 5-minute period. Four separate 5-minute periods are chosen. Find the probability that exactly 3 of them have at least 2 calls.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: Po(1.5)",
     "M1: \\(1 - P(X \\leq 1)\\)",
     "A1: \\(1 - 0.5578 = 0.4422\\)",
     "M1: \\(\\binom{4}{3}p^3(1 - p)\\)",
     "A1: 0.193"
    ],
    "ans": "0.4422; 0.193",
    "check": {
     "v": [
      0.4422,
      0.1929
     ],
     "tol": 0.003,
     "hint": "the first probability, then the second"
    },
    "worked": [
     "5 minutes: \\(X \\sim \\text{Po}(1.5)\\).",
     "\\(P(X \\geq 2) = 1 - P(X \\leq 1) = 1 - 0.5578 = 0.4422\\).",
     "Each period succeeds with \\(p = 0.4422\\), independently: \\(Y \\sim B(4, 0.4422)\\).",
     "\\(P(Y = 3) = 4(0.4422)^3(0.5578) = 0.193\\)."
    ]
   }
  ]
 },
 "ma-s2-bp.2": {
  "title": "Mean and variance of the binomial and Poisson",
  "notes": [
   "\\(X \\sim B(n, p)\\): \\(E(X) = np\\), \\(\\text{Var}(X) = np(1 - p)\\).",
   "\\(X \\sim \\text{Po}(\\lambda)\\): \\(E(X) = \\text{Var}(X) = \\lambda\\). If a sample's mean and variance are close, a Poisson model may fit.",
   "Given the mean and variance of a binomial: \\(1 - p = \\frac{\\text{Var}}{\\text{mean}}\\), then \\(n = \\frac{\\text{mean}}{p}\\).",
   "For an unknown λ, use a probability statement: for example \\(P(X = 0) = e^{-\\lambda}\\).",
   "These results are quoted; no derivations are needed in S2."
  ],
  "examples": [
   {
    "q": "\\(X \\sim B(50, 0.2)\\). Find E(X) and Var(X).",
    "steps": [
     "\\(E(X) = 10\\).",
     "\\(\\text{Var}(X) = 50 \\times 0.2 \\times 0.8 = 8\\)."
    ]
   }
  ],
  "terms": [
   "mean",
   "variance",
   "binomial",
   "Poisson",
   "parameter"
  ],
  "examiner": [
   "formulas quoted",
   "simultaneous equations for n and p",
   "logs for λ",
   "mean ≈ variance comment"
  ],
  "mistake": "Using np for the variance of a binomial, and forgetting that n must be a whole number.",
  "questions": [
   {
    "q": "\\(X \\sim B(n, p)\\) has mean 6 and variance 4.2. Find n and p, and then \\(P(X = 6)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(1 - p = \\frac{4.2}{6} = 0.7\\)",
     "A1: \\(p = 0.3\\)",
     "A1: \\(n = 20\\)",
     "A1: \\(P(X = 6) = 0.1916\\)"
    ],
    "ans": "n = 20, p = 0.3; 0.1916",
    "check": {
     "v": [
      20,
      0.3,
      0.1916
     ],
     "tol": 0.003,
     "hint": "n, p, then the probability"
    },
    "worked": [
     "\\(np(1 - p) = 4.2\\) and \\(np = 6\\), so \\(1 - p = 0.7\\), \\(p = 0.3\\).",
     "\\(n = \\frac{6}{0.3} = 20\\).",
     "\\(P(X = 6) = \\binom{20}{6}(0.3)^6(0.7)^{14} = 0.1916\\)."
    ]
   },
   {
    "q": "\\(X \\sim \\text{Po}(\\lambda)\\) and \\(P(X = 0) = 0.1\\). Find λ and \\(P(X \\geq 2)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(e^{-\\lambda} = 0.1\\)",
     "A1: \\(\\lambda = \\ln 10 = 2.303\\)",
     "M1: \\(1 - e^{-\\lambda}(1 + \\lambda)\\)",
     "A1: 0.670"
    ],
    "ans": "\\(\\lambda = \\ln 10 \\approx 2.30\\); 0.670",
    "check": {
     "v": [
      2.302585092994046,
      0.6697
     ],
     "tol": 0.003,
     "hint": "λ, then the probability"
    },
    "worked": [
     "\\(e^{-\\lambda} = 0.1\\), so \\(\\lambda = \\ln 10 = 2.303\\).",
     "\\(P(X \\geq 2) = 1 - P(0) - P(1) = 1 - 0.1(1 + 2.303)\\).",
     "\\(= 0.670\\)."
    ]
   }
  ]
 },
 "ma-s2-bp.3": {
  "title": "The Poisson approximation to the binomial",
  "notes": [
   "If \\(X \\sim B(n, p)\\) with n large and p small, then X is approximately \\(\\text{Po}(np)\\).",
   "Rule of thumb: n > 50 and np < 5 (the exact conditions vary; say 'n large, p small').",
   "It helps when n is too big for the binomial tables.",
   "Percentage error = \\(\\frac{|\\text{approximate} - \\text{exact}|}{\\text{exact}} \\times 100\\%\\).",
   "If p is close to 1, count the failures, which then have a small probability."
  ],
  "examples": [
   {
    "q": "\\(X \\sim B(100, 0.03)\\). Which Poisson distribution approximates X?",
    "steps": [
     "\\(\\lambda = np = 3\\): Po(3)."
    ]
   }
  ],
  "terms": [
   "approximation",
   "n large",
   "p small",
   "percentage error"
  ],
  "examiner": [
   "conditions stated",
   "λ = np",
   "tables of Po(λ) used",
   "error calculated from the exact value"
  ],
  "mistake": "Using the approximation when p is not small, and quoting conditions in terms of λ only.",
  "questions": [
   {
    "q": "A machine makes bolts, 2% of which are faulty, independently. In a batch of 200, find \\(P(X \\leq 3)\\) using a suitable approximation, and the percentage error compared with the exact binomial value 0.4315.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: Po(4), since n is large and p small",
     "M1: \\(P(X \\leq 3)\\) from Po(4) tables",
     "A1: 0.4335",
     "A1: error \\(\\frac{0.0020}{0.4315} \\times 100 = 0.46\\%\\)"
    ],
    "ans": "0.4335; error about 0.46%",
    "check": {
     "v": [
      0.4335,
      0.4635
     ],
     "tol": 0.01,
     "hint": "the approximate probability, then the % error"
    },
    "worked": [
     "\\(X \\sim B(200, 0.02) \\approx \\text{Po}(4)\\).",
     "\\(P(X \\leq 3) \\approx 0.4335\\).",
     "Error \\(= \\frac{0.4335 - 0.4315}{0.4315} \\times 100 = 0.46\\%\\)."
    ]
   },
   {
    "q": "For the same batch, use the approximation to find the probability that more than 5 bolts are faulty, and state two conditions that make the approximation suitable.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(1 - P(X \\leq 5)\\)",
     "A1: \\(1 - 0.7851 = 0.2149\\)",
     "B1: n large (200) and p small (0.02)"
    ],
    "ans": "0.2149; n large, p small",
    "check": {
     "v": [
      0.2149
     ],
     "tol": 0.003,
     "hint": "the probability"
    },
    "worked": [
     "\\(P(X > 5) \\approx 1 - P(X \\leq 5) = 1 - 0.7851 = 0.2149\\).",
     "The approximation works because n = 200 is large and p = 0.02 is small (np = 4)."
    ]
   }
  ]
 },
 "ma-s2-crv.0": {
  "title": "Probability density functions",
  "notes": [
   "A continuous random variable takes any value in a range. Its probability density function f(x) satisfies \\(f(x) \\geq 0\\) and \\(\\int f(x)\\,dx = 1\\) over the whole range.",
   "Probabilities are areas: \\(P(a < X < b) = \\int_a^b f(x)\\,dx\\). For a continuous variable, \\(P(X = a) = 0\\), so < and ≤ give the same probability.",
   "Piecewise pdfs: integrate each piece over its own interval and add.",
   "Sketching: draw each piece, including the parts where f(x) = 0. Areas of simple shapes (triangles, rectangles) can replace integration.",
   "Find an unknown constant k from the total area being 1."
  ],
  "examples": [
   {
    "q": "\\(f(x) = kx\\) for \\(0 \\leq x \\leq 2\\). Find k.",
    "steps": [
     "\\(\\int_0^2 kx\\,dx = 2k = 1\\).",
     "\\(k = \\frac{1}{2}\\)."
    ]
   }
  ],
  "terms": [
   "continuous random variable",
   "probability density function",
   "area",
   "piecewise"
  ],
  "examiner": [
   "total area set equal to 1",
   "limits of each piece",
   "sketch with labels",
   "exact fractions"
  ],
  "mistake": "Treating f(x) as a probability, and integrating across a boundary with the wrong piece.",
  "questions": [
   {
    "q": "X has pdf \\(f(x) = k(x^2 + 1)\\) for \\(0 \\leq x \\leq 3\\), and 0 otherwise. Find k and \\(P(1 < X < 2)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(k\\left[\\frac{x^3}{3} + x\\right]_0^3 = 1\\)",
     "A1: \\(k = \\frac{1}{12}\\)",
     "M1: \\(\\frac{1}{12}\\left[\\frac{x^3}{3} + x\\right]_1^2\\)",
     "A1: \\(\\frac{5}{18}\\)"
    ],
    "ans": "\\(k = \\frac{1}{12}\\); \\(\\frac{5}{18}\\)",
    "check": {
     "v": [
      0.08333333333333333,
      0.2777777777777778
     ],
     "tol": 0.003,
     "hint": "k, then the probability"
    },
    "worked": [
     "\\(k(9 + 3) = 1\\), so \\(k = \\frac{1}{12}\\).",
     "\\(\\frac{1}{12}\\left[\\left(\\frac{8}{3} + 2\\right) - \\left(\\frac{1}{3} + 1\\right)\\right] = \\frac{1}{12} \\times \\frac{10}{3} = \\frac{5}{18}\\)."
    ]
   },
   {
    "q": "X has pdf \\(f(x) = kx\\) for \\(0 \\leq x \\leq 2\\), \\(f(x) = k(4 - x)\\) for \\(2 < x \\leq 4\\), and 0 otherwise. Find k and \\(P(X > 3)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: triangle area \\(\\frac{1}{2} \\times 4 \\times 2k = 1\\)",
     "A1: \\(k = \\frac{1}{4}\\)",
     "M1: \\(\\int_3^4 \\frac{4 - x}{4}\\,dx\\)",
     "A1: \\(\\frac{1}{8}\\)"
    ],
    "ans": "\\(k = \\frac{1}{4}\\); \\(\\frac{1}{8}\\)",
    "check": {
     "v": [
      0.25,
      0.125
     ],
     "hint": "k, then the probability"
    },
    "worked": [
     "The graph is a triangle with base 4 and height 2k: area \\(4k = 1\\), so \\(k = \\frac{1}{4}\\).",
     "\\(P(X > 3)\\) is the small triangle from 3 to 4: base 1, height \\(f(3) = \\frac{1}{4}\\).",
     "Area \\(= \\frac{1}{2} \\times 1 \\times \\frac{1}{4} = \\frac{1}{8}\\)."
    ]
   }
  ]
 },
 "ma-s2-crv.1": {
  "title": "Cumulative distribution functions",
  "notes": [
   "The cumulative distribution function is \\(F(x) = P(X \\leq x) = \\int_{-\\infty}^x f(t)\\,dt\\). It rises from 0 to 1.",
   "\\(f(x) = F'(x)\\): differentiate F to get f, and integrate f to get F.",
   "Write F in full, piece by piece, including F(x) = 0 below the range and 1 above it. For a piecewise pdf, each piece of F starts from the value F reached at the previous boundary.",
   "\\(P(a < X \\leq b) = F(b) - F(a)\\).",
   "The median m satisfies F(m) = 0.5; the quartiles F(q) = 0.25 and 0.75."
  ],
  "examples": [
   {
    "q": "\\(F(x) = \\frac{x^2}{9}\\) for \\(0 \\leq x \\leq 3\\). Find f(x).",
    "steps": [
     "\\(f(x) = F'(x) = \\frac{2x}{9}\\) for \\(0 \\leq x \\leq 3\\), and 0 otherwise."
    ]
   }
  ],
  "terms": [
   "cumulative distribution function",
   "F(x)",
   "median",
   "quartile",
   "differentiate"
  ],
  "examiner": [
   "F written for all real x",
   "continuity at the joins",
   "F(b) − F(a) used",
   "solution in range chosen"
  ],
  "mistake": "Leaving out the 0 and 1 parts of F, and using f instead of F for a probability.",
  "questions": [
   {
    "q": "X has pdf \\(f(x) = \\frac{3x^2}{8}\\) for \\(0 \\leq x \\leq 2\\). Find F(x), \\(P(X > 1.5)\\) and the median.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(F(x) = \\int_0^x \\frac{3t^2}{8}\\,dt\\)",
     "A1: \\(F(x) = \\frac{x^3}{8}\\) for \\(0 \\leq x \\leq 2\\) (0 below, 1 above)",
     "A1: \\(1 - \\frac{3.375}{8} = 0.578\\)",
     "M1: \\(\\frac{m^3}{8} = 0.5\\)",
     "A1: \\(m = \\sqrt[3]{4} = 1.59\\)"
    ],
    "ans": "\\(F(x) = \\frac{x^3}{8}\\); 0.578; median 1.59",
    "check": {
     "v": [
      0.578125,
      1.5874010519681994
     ],
     "tol": 0.003,
     "hint": "the probability, then the median"
    },
    "worked": [
     "\\(F(x) = 0\\) for x < 0; \\(\\frac{x^3}{8}\\) for \\(0 \\leq x \\leq 2\\); 1 for x > 2.",
     "\\(P(X > 1.5) = 1 - F(1.5) = 1 - 0.421875 = 0.578\\).",
     "\\(\\frac{m^3}{8} = \\frac{1}{2}\\), \\(m^3 = 4\\), \\(m = 1.59\\)."
    ]
   },
   {
    "q": "X has cumulative distribution function \\(F(x) = \\frac{x^2 - 2x}{8}\\) for \\(2 \\leq x \\leq 4\\) (0 below 2, 1 above 4). Find the pdf, \\(P(2.5 < X < 3.5)\\), and the lower quartile.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(f(x) = \\frac{x - 1}{4}\\) for \\(2 \\leq x \\leq 4\\)",
     "M1: \\(F(3.5) - F(2.5)\\)",
     "A1: \\(0.65625 - 0.15625 = 0.5\\)",
     "M1: \\(x^2 - 2x = 2\\)",
     "A1: \\(q_1 = 1 + \\sqrt{3} = 2.73\\)"
    ],
    "ans": "\\(f(x) = \\frac{x - 1}{4}\\); 0.5; \\(1 + \\sqrt{3} \\approx 2.73\\)",
    "check": {
     "v": [
      0.5,
      2.732050807568877
     ],
     "tol": 0.003,
     "hint": "the probability, then the lower quartile"
    },
    "worked": [
     "\\(f(x) = F'(x) = \\frac{2x - 2}{8} = \\frac{x - 1}{4}\\).",
     "\\(F(3.5) = \\frac{5.25}{8}\\), \\(F(2.5) = \\frac{1.25}{8}\\): difference \\(\\frac{4}{8} = 0.5\\).",
     "\\(\\frac{x^2 - 2x}{8} = \\frac{1}{4}\\): \\(x^2 - 2x - 2 = 0\\), \\(x = 1 \\pm \\sqrt{3}\\).",
     "Only \\(1 + \\sqrt{3} = 2.73\\) is in [2, 4]."
    ]
   }
  ]
 },
 "ma-s2-crv.2": {
  "title": "Mean, variance, mode, median and quartiles",
  "notes": [
   "\\(E(X) = \\int xf(x)\\,dx\\) and \\(E(X^2) = \\int x^2f(x)\\,dx\\), over the range of X. \\(\\text{Var}(X) = E(X^2) - [E(X)]^2\\).",
   "Linear results still hold: \\(E(aX + b) = aE(X) + b\\), \\(\\text{Var}(aX + b) = a^2\\text{Var}(X)\\).",
   "The mode is where f(x) is greatest: solve \\(f'(x) = 0\\) inside the range, or check the endpoints if f is increasing or decreasing.",
   "The median solves F(m) = 0.5; a numerical method may be needed.",
   "Skewness: mean < median < mode suggests negative skew; mode < median < mean suggests positive skew."
  ],
  "examples": [
   {
    "q": "\\(f(x) = \\frac{x}{2}\\) for \\(0 \\leq x \\leq 2\\). Find E(X).",
    "steps": [
     "\\(\\int_0^2 \\frac{x^2}{2}\\,dx = \\frac{8}{6} = \\frac{4}{3}\\)."
    ]
   }
  ],
  "terms": [
   "expectation",
   "variance",
   "mode",
   "median",
   "skewness"
  ],
  "examiner": [
   "integral of x f(x) set up",
   "E(X²) before the variance",
   "f′(x) = 0 for the mode",
   "skew justified with values"
  ],
  "mistake": "Writing \\(\\text{Var}(X) = E(X^2) - E(X)\\), and taking the mode as the x where F is largest.",
  "questions": [
   {
    "q": "X has pdf \\(f(x) = \\frac{3}{64}x^2(4 - x)\\) for \\(0 \\leq x \\leq 4\\). Find E(X), Var(X) and the mode.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{3}{64}\\int_0^4 (4x^3 - x^4)\\,dx\\)",
     "A1: \\(E(X) = 2.4\\)",
     "M1: \\(E(X^2) = \\frac{3}{64}\\int_0^4 (4x^4 - x^5)\\,dx = 6.4\\)",
     "A1: \\(\\text{Var}(X) = 6.4 - 5.76 = 0.64\\)",
     "M1: \\(\\frac{d}{dx}(4x^2 - x^3) = 8x - 3x^2 = 0\\)",
     "A1: mode \\(\\frac{8}{3}\\)"
    ],
    "ans": "E(X) = 2.4; Var(X) = 0.64; mode \\(\\frac{8}{3}\\)",
    "check": {
     "v": [
      2.4,
      0.64,
      2.6666666666666665
     ],
     "tol": 0.003,
     "hint": "E(X), Var(X), then the mode"
    },
    "worked": [
     "\\(E(X) = \\frac{3}{64}\\left[x^4 - \\frac{x^5}{5}\\right]_0^4 = \\frac{3}{64}(256 - 204.8) = 2.4\\).",
     "\\(E(X^2) = \\frac{3}{64}\\left[\\frac{4x^5}{5} - \\frac{x^6}{6}\\right]_0^4 = \\frac{3}{64}(819.2 - 682.67) = 6.4\\).",
     "\\(\\text{Var}(X) = 6.4 - 2.4^2 = 0.64\\).",
     "\\(f'(x) \\propto 8x - 3x^2 = 0\\) gives \\(x = \\frac{8}{3}\\) (a maximum)."
    ]
   },
   {
    "q": "For the same X, \\(F(x) = \\frac{x^3}{16} - \\frac{3x^4}{256}\\) for \\(0 \\leq x \\leq 4\\). Show that the median lies between 2.4 and 2.5, find it to 3 s.f., and describe the skewness.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(F(2.4) = 0.475\\) and \\(F(2.5) = 0.519\\)",
     "A1: they lie either side of 0.5",
     "M1: solves \\(F(m) = 0.5\\) numerically",
     "A1: \\(m = 2.46\\)",
     "B1: mean 2.4 < median 2.46 < mode 2.67: negative skew"
    ],
    "ans": "Median 2.46; negative skew",
    "check": {
     "v": [
      2.4571
     ],
     "tol": 0.003,
     "hint": "the median"
    },
    "worked": [
     "\\(F(2.4) = 0.864 - 0.389 = 0.475\\); \\(F(2.5) = 0.977 - 0.458 = 0.519\\).",
     "0.5 is between them, and F is continuous, so the median is between 2.4 and 2.5.",
     "Solving \\(F(m) = 0.5\\) gives \\(m = 2.457 \\approx 2.46\\).",
     "mean < median < mode, so the distribution is negatively skewed."
    ]
   }
  ]
 },
 "ma-s2-cd.0": {
  "title": "The continuous uniform distribution",
  "notes": [
   "\\(X \\sim U[a, b]\\) (rectangular distribution): \\(f(x) = \\frac{1}{b - a}\\) for \\(a \\leq x \\leq b\\).",
   "\\(E(X) = \\frac{a + b}{2}\\), \\(\\text{Var}(X) = \\frac{(b - a)^2}{12}\\), and \\(F(x) = \\frac{x - a}{b - a}\\) on [a, b]. You may be asked to derive these by integration.",
   "Probabilities are rectangle areas: \\(P(c < X < d) = \\frac{d - c}{b - a}\\) for c, d in the range.",
   "Typical models: rounding errors, the position of a random cut, a random arrival time within an interval.",
   "For a function of X, such as the shorter piece of a cut rod, turn the event into an interval of X."
  ],
  "examples": [
   {
    "q": "\\(X \\sim U[0, 10]\\). Find \\(P(X > 7)\\).",
    "steps": [
     "\\(\\frac{10 - 7}{10} = 0.3\\)."
    ]
   }
  ],
  "terms": [
   "continuous uniform",
   "rectangular distribution",
   "rounding error",
   "random point"
  ],
  "examiner": [
   "pdf height 1/(b − a)",
   "formulas quoted or derived",
   "event turned into an interval",
   "context"
  ],
  "mistake": "Using \\(\\frac{(b - a)^2}{2}\\) for the variance, and forgetting both ends of a two-sided event.",
  "questions": [
   {
    "q": "\\(X \\sim U[2, 8]\\). Find \\(P(X > 6.5)\\), E(X) and Var(X).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: \\(\\frac{1.5}{6} = 0.25\\)",
     "B1: E(X) = 5",
     "B1: \\(\\text{Var}(X) = \\frac{36}{12} = 3\\)"
    ],
    "ans": "0.25; 5; 3",
    "check": {
     "v": [
      0.25,
      5,
      3
     ],
     "hint": "the probability, E(X), then Var(X)"
    },
    "worked": [
     "\\(P(X > 6.5) = \\frac{8 - 6.5}{6} = 0.25\\).",
     "\\(E(X) = \\frac{2 + 8}{2} = 5\\).",
     "\\(\\text{Var}(X) = \\frac{6^2}{12} = 3\\)."
    ]
   },
   {
    "q": "A rod of length 30 cm is cut at a point chosen at random along its length. Find the probability that the shorter piece is less than 6 cm long, and the expected length of the shorter piece.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: cut point \\(X \\sim U[0, 30]\\)",
     "M1: shorter piece < 6 if X < 6 or X > 24",
     "A1: \\(\\frac{12}{30} = 0.4\\)",
     "A1: shorter piece is U[0, 15], so the mean is 7.5 cm"
    ],
    "ans": "0.4; 7.5 cm",
    "check": {
     "v": [
      0.4,
      7.5
     ],
     "hint": "the probability, then the expected length"
    },
    "worked": [
     "Let X be the distance of the cut from one end: \\(X \\sim U[0, 30]\\).",
     "The shorter piece is under 6 cm if \\(X < 6\\) or \\(X > 24\\): probability \\(\\frac{6 + 6}{30} = 0.4\\).",
     "The shorter piece, \\(\\min(X, 30 - X)\\), is uniform on [0, 15], so its expected length is 7.5 cm."
    ]
   }
  ]
 },
 "ma-s2-cd.1": {
  "title": "Normal approximations with a continuity correction",
  "notes": [
   "\\(B(n, p) \\approx N(np, np(1 - p))\\) when n is large and p is close to 0.5 (np and n(1 − p) both above about 5).",
   "\\(\\text{Po}(\\lambda) \\approx N(\\lambda, \\lambda)\\) when λ is large (say above 10).",
   "Continuity correction: a discrete value r becomes the interval from r − 0.5 to r + 0.5. So \\(P(X \\leq 28)\\) becomes \\(P(Y < 28.5)\\), and \\(P(X < 28)\\) becomes \\(P(Y < 27.5)\\).",
   "Then standardise with the approximating mean and standard deviation (the square root of the variance).",
   "State the approximation and its parameters before using it."
  ],
  "examples": [
   {
    "q": "Apply a continuity correction to \\(P(X \\geq 40)\\).",
    "steps": [
     "40 or more starts at 39.5.",
     "\\(P(Y > 39.5)\\)."
    ]
   }
  ],
  "terms": [
   "normal approximation",
   "continuity correction",
   "standardise",
   "large λ"
  ],
  "examiner": [
   "conditions stated",
   "parameters correct, including σ = √variance",
   "continuity correction the right way",
   "4 d.p. table use"
  ],
  "mistake": "Forgetting the continuity correction, or applying it in the wrong direction for strict inequalities.",
  "questions": [
   {
    "q": "\\(X \\sim B(80, 0.4)\\). Use a normal approximation to find \\(P(X \\leq 28)\\) and \\(P(30 \\leq X < 36)\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(N(32, 19.2)\\)",
     "M1: \\(P(Y < 28.5)\\), standardised with \\(\\sqrt{19.2}\\)",
     "A1: 0.212",
     "M1: \\(P(29.5 < Y < 35.5)\\)",
     "A1: 0.504"
    ],
    "ans": "0.212; 0.504",
    "check": {
     "v": [
      0.2122,
      0.5036
     ],
     "tol": 0.003,
     "hint": "the two probabilities"
    },
    "worked": [
     "\\(np = 32\\), \\(np(1 - p) = 19.2\\): \\(Y \\sim N(32, 19.2)\\), \\(\\sigma = 4.382\\).",
     "\\(P(X \\leq 28) \\approx P\\left(Z < \\frac{28.5 - 32}{4.382}\\right) = P(Z < -0.799) = 0.212\\).",
     "\\(P(30 \\leq X \\leq 35) \\approx P(29.5 < Y < 35.5) = P(-0.571 < Z < 0.799) = 0.504\\)."
    ]
   },
   {
    "q": "The number of emails a shop receives in a day is Po(45). Use a suitable approximation to find the probability that it receives more than 50 emails in a day.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(N(45, 45)\\) since λ is large",
     "M1: \\(P(Y > 50.5)\\)",
     "M1: \\(z = \\frac{5.5}{\\sqrt{45}} = 0.820\\)",
     "A1: 0.206"
    ],
    "ans": "0.206",
    "check": {
     "v": [
      0.2061
     ],
     "tol": 0.003,
     "hint": "the probability"
    },
    "worked": [
     "λ = 45 is large, so \\(Y \\sim N(45, 45)\\).",
     "More than 50 means 51 or more: \\(P(Y > 50.5)\\).",
     "\\(z = \\frac{50.5 - 45}{6.708} = 0.820\\), so the probability is \\(1 - 0.7939 = 0.206\\)."
    ]
   }
  ]
 },
 "ma-s2-hyp.0": {
  "title": "Populations, samples and sampling distributions",
  "notes": [
   "A population is the whole set of items of interest. A census observes every member; a sample observes some of them.",
   "Census: accurate (unbiased) but slow, costly, and impossible if testing destroys the item. Sample: cheaper and quicker, but subject to sampling variation and possible bias.",
   "A sampling unit is one item that can be sampled; a sampling frame is the list of all sampling units (for example a register of members).",
   "A statistic is a quantity calculated only from the sample (no unknown parameters), such as the sample mean.",
   "The sampling distribution of a statistic lists every value it can take with its probability, found by listing all possible samples."
  ],
  "examples": [
   {
    "q": "Why might a factory testing the breaking strength of cables use a sample, not a census?",
    "steps": [
     "Testing breaks the cables.",
     "A census would destroy the whole batch."
    ]
   }
  ],
  "terms": [
   "population",
   "census",
   "sample",
   "sampling unit",
   "sampling frame",
   "statistic",
   "sampling distribution"
  ],
  "examiner": [
   "definitions in context",
   "advantage and disadvantage matched to the situation",
   "all samples listed",
   "probabilities total 1"
  ],
  "mistake": "Calling a quantity that involves an unknown parameter (such as \\(\\bar{X} - \\mu\\)) a statistic.",
  "questions": [
   {
    "q": "A college wants students' views on a new timetable. Suggest a suitable sampling frame, state one advantage and one disadvantage of a census, and explain what a sampling unit is here.",
    "marks": 4,
    "kind": "proof",
    "ms": [
     "B1: frame: a list of all students at the college",
     "B1: census advantage: every student's view, so no sampling error",
     "B1: census disadvantage: time-consuming or costly to process every reply",
     "B1: sampling unit: an individual student"
    ],
    "ans": "A list of all students; census is complete but slow and costly; the unit is one student",
    "worked": [
     "Sampling frame: the college's register of all its students.",
     "A census gives every student's view (no sampling error), but collecting and analysing every reply is slow and costly.",
     "A sampling unit is a single student."
    ]
   },
   {
    "q": "A bag holds many coins: 75% are 10p and 25% are 50p. A random sample of 3 coins is taken. Find the sampling distribution of the median value M.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: M = 10 if at least two coins are 10p",
     "A1: \\(P(M = 10) = 0.75^3 + 3(0.75)^2(0.25) = 0.84375\\)",
     "M1: M = 50 if at least two are 50p",
     "A1: \\(P(M = 50) = 0.15625\\)"
    ],
    "ans": "P(M = 10) = 0.84375, P(M = 50) = 0.15625",
    "check": {
     "v": [
      0.84375,
      0.15625
     ],
     "hint": "P(M = 10), then P(M = 50)"
    },
    "worked": [
     "The median of three coins is 10p when at least two are 10p.",
     "\\(P(M = 10) = 0.421875 + 0.421875 = 0.84375\\).",
     "\\(P(M = 50) = 0.25^3 + 3(0.25)^2(0.75) = 0.15625\\), and the two total 1."
    ]
   }
  ]
 },
 "ma-s2-hyp.1": {
  "title": "Hypothesis tests: hypotheses and critical regions",
  "notes": [
   "A hypothesis test checks a claim about a parameter. The null hypothesis \\(H_0\\) states the claimed value (for example \\(p = 0.25\\)); the alternative \\(H_1\\) says how it might differ (p < 0.25, p > 0.25, or p ≠ 0.25).",
   "One-tailed test: \\(H_1\\) has < or >. Two-tailed test: \\(H_1\\) has ≠, and the significance level is split equally between the two tails.",
   "The critical region is the set of values of the test statistic that lead to rejecting \\(H_0\\). Its boundary is the critical value.",
   "Choose the critical region so its probability (under \\(H_0\\)) is as close as possible to the significance level without exceeding it. That probability is the actual significance level.",
   "Hypotheses are always about the population parameter, never the sample value."
  ],
  "examples": [
   {
    "q": "A coin is thought to be biased towards heads. Write hypotheses.",
    "steps": [
     "\\(H_0: p = 0.5\\), \\(H_1: p > 0.5\\), where p is the probability of heads."
    ]
   }
  ],
  "terms": [
   "null hypothesis",
   "alternative hypothesis",
   "significance level",
   "critical region",
   "critical value",
   "actual significance level",
   "one-tailed",
   "two-tailed"
  ],
  "examiner": [
   "hypotheses in terms of p or λ",
   "each tail ≤ half the level for two-tailed",
   "both neighbouring probabilities shown",
   "actual significance stated"
  ],
  "mistake": "Picking a critical value whose tail probability is just over the level, and writing hypotheses with the sample proportion.",
  "questions": [
   {
    "q": "\\(X \\sim B(20, p)\\). Find the critical region for a two-tailed test of \\(H_0: p = 0.25\\) against \\(H_1: p \\neq 0.25\\) at the 5% level (about 2.5% in each tail), and its actual significance level.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(P(X \\leq 1) = 0.0243\\), \\(P(X \\leq 2) = 0.0913\\)",
     "A1: lower tail \\(X \\leq 1\\)",
     "M1: \\(P(X \\geq 10) = 0.0139\\), \\(P(X \\geq 9) = 0.0409\\)",
     "A1: upper tail \\(X \\geq 10\\)",
     "A1: actual significance \\(0.0243 + 0.0139 = 0.0382\\)"
    ],
    "ans": "\\(X \\leq 1\\) or \\(X \\geq 10\\); 0.0382",
    "check": {
     "v": [
      1,
      10,
      0.0382
     ],
     "tol": 0.003,
     "hint": "the lower critical value, the upper one, then the actual significance level"
    },
    "worked": [
     "Lower: \\(P(X \\leq 1) = 0.0243 \\leq 0.025\\) but \\(P(X \\leq 2) = 0.0913\\). So \\(X \\leq 1\\).",
     "Upper: \\(P(X \\geq 10) = 1 - 0.9861 = 0.0139\\); \\(P(X \\geq 9) = 0.0409 > 0.025\\). So \\(X \\geq 10\\).",
     "Actual significance level \\(= 0.0243 + 0.0139 = 0.0382\\)."
    ]
   },
   {
    "q": "\\(X \\sim \\text{Po}(\\lambda)\\). Find the critical region for a test of \\(H_0: \\lambda = 8\\) against \\(H_1: \\lambda < 8\\) at the 5% level, and its actual significance level.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(P(X \\leq 3) = 0.0424\\) and \\(P(X \\leq 4) = 0.0996\\)",
     "A1: \\(X \\leq 3\\)",
     "A1: 0.0424"
    ],
    "ans": "\\(X \\leq 3\\); 0.0424",
    "check": {
     "v": [
      3,
      0.0424
     ],
     "tol": 0.003,
     "hint": "the critical value, then the actual significance level"
    },
    "worked": [
     "From Po(8) tables: \\(P(X \\leq 3) = 0.0424\\), \\(P(X \\leq 4) = 0.0996\\).",
     "The largest region with probability under 0.05 is \\(X \\leq 3\\).",
     "Actual significance level 0.0424 (4.24%)."
    ]
   }
  ]
 },
 "ma-s2-hyp.2": {
  "title": "Hypothesis tests for a binomial proportion",
  "notes": [
   "Set up: define p, write \\(H_0\\) and \\(H_1\\), and state \\(X \\sim B(n, p_0)\\) under \\(H_0\\).",
   "Method 1: find the probability of a result at least as extreme as the one observed (the p-value) and compare with the significance level.",
   "Method 2: find the critical region and see whether the observed value is in it.",
   "Conclude in context: 'There is (in)sufficient evidence at the 5% level that the proportion of … has decreased.' Never 'proves'.",
   "For large n, use \\(N(np, np(1 - p))\\) with a continuity correction."
  ],
  "examples": [
   {
    "q": "Observed x = 2 from B(15, 0.3) under \\(H_0\\), testing p < 0.3. What probability do you find?",
    "steps": [
     "\\(P(X \\leq 2)\\), the chance of a result this low or lower."
    ]
   }
  ],
  "terms": [
   "test statistic",
   "p-value",
   "binomial test",
   "conclusion in context"
  ],
  "examiner": [
   "hypotheses with p defined",
   "probability of 'as or more extreme'",
   "comparison with the level",
   "non-assertive conclusion in context"
  ],
  "mistake": "Finding \\(P(X = x)\\) instead of \\(P(X \\leq x)\\) or \\(P(X \\geq x)\\), and concluding that \\(H_0\\) is true.",
  "questions": [
   {
    "q": "A company claims 30% of customers use its app. In a random sample of 25 customers, 3 use it. Test at the 5% level whether the proportion is lower than claimed.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(H_0: p = 0.3\\), \\(H_1: p < 0.3\\)",
     "B1: \\(X \\sim B(25, 0.3)\\)",
     "M1: \\(P(X \\leq 3)\\)",
     "A1: 0.0332 < 0.05, so reject \\(H_0\\)",
     "A1: evidence that fewer than 30% use the app"
    ],
    "ans": "P(X ≤ 3) = 0.0332 < 0.05: reject H₀",
    "check": {
     "v": [
      0.0332
     ],
     "tol": 0.003,
     "hint": "P(X ≤ 3)"
    },
    "worked": [
     "p is the proportion who use the app. \\(H_0: p = 0.3\\), \\(H_1: p < 0.3\\).",
     "Under \\(H_0\\), \\(X \\sim B(25, 0.3)\\): \\(P(X \\leq 3) = 0.0332\\).",
     "0.0332 < 0.05: significant, so reject \\(H_0\\).",
     "There is evidence at the 5% level that fewer than 30% of customers use the app."
    ]
   },
   {
    "q": "A seed company claims 40% of its seeds give red flowers. A gardener suspects more do. Of 150 seeds, 72 give red flowers. Use a normal approximation to test the claim at the 5% level.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: \\(H_0: p = 0.4\\), \\(H_1: p > 0.4\\)",
     "B1: \\(N(60, 36)\\)",
     "M1: \\(P(Y \\geq 71.5)\\)",
     "M1: \\(z = \\frac{11.5}{6} = 1.917\\)",
     "A1: 0.0276 < 0.05",
     "A1: reject \\(H_0\\): evidence that more than 40% give red flowers"
    ],
    "ans": "0.0276 < 0.05: reject the claim",
    "check": {
     "v": [
      60,
      6,
      0.0276
     ],
     "tol": 0.003,
     "hint": "the mean, the standard deviation, then the probability"
    },
    "worked": [
     "\\(H_0: p = 0.4\\), \\(H_1: p > 0.4\\). Under \\(H_0\\), \\(X \\sim B(150, 0.4) \\approx N(60, 36)\\), \\(\\sigma = 6\\).",
     "\\(P(X \\geq 72) \\approx P(Y > 71.5) = P(Z > 1.917) = 0.0276\\).",
     "0.0276 < 0.05, so reject \\(H_0\\): there is evidence that more than 40% of the seeds give red flowers."
    ]
   }
  ]
 },
 "ma-s2-hyp.3": {
  "title": "Hypothesis tests for a Poisson mean",
  "notes": [
   "Set up with \\(H_0: \\lambda = \\lambda_0\\) and \\(H_1\\) one- or two-tailed. Scale λ to the period observed.",
   "Use Po tables for \\(P(X \\geq x)\\) or \\(P(X \\leq x)\\) and compare with the level, or find a critical region.",
   "For a large λ, use \\(N(\\lambda, \\lambda)\\) with a continuity correction.",
   "Conclude in context, without claiming proof.",
   "Questions often combine a probability part and a test about the same rate."
  ],
  "examples": [
   {
    "q": "A rate of 2 per day is tested over 5 days. Which distribution is used under \\(H_0\\)?",
    "steps": [
     "\\(\\lambda = 2 \\times 5 = 10\\): Po(10)."
    ]
   }
  ],
  "terms": [
   "Poisson test",
   "rate",
   "critical region",
   "normal approximation"
  ],
  "examiner": [
   "λ for the right period",
   "tail probability, not a single value",
   "approximation justified",
   "conclusion in context"
  ],
  "mistake": "Testing with the rate per day when the data cover a longer period.",
  "questions": [
   {
    "q": "Accidents on a stretch of road happen at an average of 4 per week. After a junction is changed, there are 9 accidents in one week. Test at the 5% level whether the rate has increased.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(H_0: \\lambda = 4\\), \\(H_1: \\lambda > 4\\)",
     "M1: \\(P(X \\geq 9) = 1 - P(X \\leq 8)\\)",
     "A1: \\(1 - 0.9786 = 0.0214\\)",
     "M1: 0.0214 < 0.05, so reject \\(H_0\\)",
     "A1: evidence that the accident rate has increased"
    ],
    "ans": "P(X ≥ 9) = 0.0214 < 0.05: evidence of an increase",
    "check": {
     "v": [
      0.0214
     ],
     "tol": 0.003,
     "hint": "P(X ≥ 9)"
    },
    "worked": [
     "\\(H_0: \\lambda = 4\\), \\(H_1: \\lambda > 4\\); \\(X \\sim \\text{Po}(4)\\) under \\(H_0\\).",
     "\\(P(X \\geq 9) = 1 - 0.9786 = 0.0214\\).",
     "0.0214 < 0.05: reject \\(H_0\\). There is evidence at the 5% level that the weekly accident rate has increased."
    ]
   },
   {
    "q": "A shop sells an average of 2.5 umbrellas a week. Over the next 10 weeks it sells 16. Using a normal approximation, test at the 5% level whether the rate has decreased.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: \\(H_0: \\lambda = 25\\), \\(H_1: \\lambda < 25\\) (10 weeks)",
     "B1: \\(N(25, 25)\\)",
     "M1: \\(P(Y < 16.5)\\)",
     "M1: \\(z = \\frac{16.5 - 25}{5} = -1.7\\)",
     "A1: 0.0446 < 0.05",
     "A1: reject \\(H_0\\): evidence that sales have fallen"
    ],
    "ans": "0.0446 < 0.05: evidence that sales have fallen",
    "check": {
     "v": [
      0.0446
     ],
     "tol": 0.003,
     "hint": "the probability"
    },
    "worked": [
     "Over 10 weeks, \\(H_0: \\lambda = 25\\), \\(H_1: \\lambda < 25\\). λ is large: \\(X \\approx N(25, 25)\\).",
     "\\(P(X \\leq 16) \\approx P(Y < 16.5) = P(Z < -1.7) = 0.0446\\).",
     "0.0446 < 0.05, so reject \\(H_0\\): evidence at 5% that the weekly rate of umbrella sales has decreased."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "ma-s2-bp.0": [
  "\\(X \\sim B(12, 0.4)\\). Which equals \\(P(X > 5)\\)?",
  [
   "\\(1 - P(X \\leq 5)\\)",
   "\\(1 - P(X \\leq 6)\\)",
   "\\(P(X \\leq 5)\\)",
   "\\(1 - P(X \\leq 4)\\)"
  ],
  0,
  "\\(X > 5\\) means 6 or more, the complement of \\(X \\leq 5\\)."
 ],
 "ma-s2-bp.1": [
  "Emails arrive at 4 per hour. Which distribution models the number in 30 minutes?",
  [
   "Po(2)",
   "Po(4)",
   "Po(8)",
   "B(30, 4)"
  ],
  0,
  "Half the interval, so half the rate: λ = 2."
 ],
 "ma-s2-bp.2": [
  "\\(X \\sim \\text{Po}(5)\\). What is the standard deviation of X?",
  [
   "\\(\\sqrt{5}\\)",
   "5",
   "25",
   "2.5"
  ],
  0,
  "For a Poisson distribution the variance equals λ = 5, so the standard deviation is \\(\\sqrt{5}\\)."
 ],
 "ma-s2-bp.3": [
  "Which binomial is best approximated by a Poisson distribution?",
  [
   "B(400, 0.01)",
   "B(10, 0.5)",
   "B(40, 0.4)",
   "B(400, 0.6)"
  ],
  0,
  "Large n and small p: B(400, 0.01) ≈ Po(4)."
 ],
 "ma-s2-crv.0": [
  "X is continuous. What is \\(P(X = 2)\\)?",
  [
   "0",
   "f(2)",
   "F(2)",
   "It depends on the pdf"
  ],
  0,
  "A single value has zero width, so zero area under the pdf."
 ],
 "ma-s2-crv.1": [
  "How do you get the pdf from the cdf?",
  [
   "Differentiate F(x)",
   "Integrate F(x)",
   "Use 1 − F(x)",
   "Square F(x)"
  ],
  0,
  "\\(f(x) = \\frac{d}{dx}F(x)\\), since F is the integral of f."
 ],
 "ma-s2-crv.2": [
  "For a continuous variable, how is the mode found?",
  [
   "Where the pdf f(x) is greatest",
   "Where F(x) = 0.5",
   "As E(X)",
   "Where F(x) is greatest"
  ],
  0,
  "The mode is the most likely region: the peak of the density function."
 ],
 "ma-s2-cd.0": [
  "What is the variance of U[0, 6]?",
  [
   "3",
   "36",
   "6",
   "12"
  ],
  0,
  "For U[a, b] the variance is \\(\\frac{(b - a)^2}{12}\\), so here it is \\(\\frac{(6 - 0)^2}{12} = 3\\)."
 ],
 "ma-s2-cd.1": [
  "With a continuity correction, what does \\(P(X < 20)\\) become?",
  [
   "\\(P(Y < 19.5)\\)",
   "\\(P(Y < 20.5)\\)",
   "\\(P(Y < 20)\\)",
   "\\(P(Y > 19.5)\\)"
  ],
  0,
  "X < 20 means 19 or less, which ends at 19.5."
 ],
 "ma-s2-hyp.0": [
  "μ is unknown. Which is a statistic?",
  [
   "\\(\\frac{X_1 + X_2 + X_3}{3}\\)",
   "\\(\\bar{X} - \\mu\\)",
   "\\(\\mu + 2\\)",
   "\\(\\frac{X_1}{\\mu}\\)"
  ],
  0,
  "A statistic uses only the sample values, with no unknown parameters."
 ],
 "ma-s2-hyp.1": [
  "In a two-tailed test at 10%, what probability goes in each tail?",
  [
   "About 5%",
   "10%",
   "20%",
   "2.5%"
  ],
  0,
  "The significance level is shared equally between the two tails."
 ],
 "ma-s2-hyp.2": [
  "A test gives a p-value of 0.08 at the 5% level. What do you conclude?",
  [
   "Insufficient evidence to reject H₀",
   "H₀ is proved true",
   "Reject H₀",
   "H₁ is proved true"
  ],
  0,
  "0.08 > 0.05, so the result isn't significant; that is not proof that H₀ is true."
 ],
 "ma-s2-hyp.3": [
  "A Poisson rate is 3 per hour. A test uses 4 hours of data. What is λ under H₀?",
  [
   "12",
   "3",
   "0.75",
   "7"
  ],
  0,
  "Scale the rate to the period: 3 × 4 = 12."
 ]
});
