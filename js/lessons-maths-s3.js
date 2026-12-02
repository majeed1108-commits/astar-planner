/* LESSONS: Mathematics S3. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ma-s3-cmb.0": {
  "title": "Linear combinations of independent normal variables",
  "notes": [
   "If X and Y are independent normal variables, any linear combination is normal: \\(aX \\pm bY \\sim N(a\\mu_X \\pm b\\mu_Y,\\ a^2\\sigma_X^2 + b^2\\sigma_Y^2)\\).",
   "Variances always add, even for a difference: \\(\\text{Var}(X - Y) = \\text{Var}(X) + \\text{Var}(Y)\\).",
   "Distinguish the sum of n independent copies from n times one value: \\(X_1 + X_2 + \\dots + X_n \\sim N(n\\mu, n\\sigma^2)\\), but \\(nX \\sim N(n\\mu, n^2\\sigma^2)\\).",
   "To compare two quantities, form their difference: P(X > Y) = P(X − Y > 0).",
   "Standardise with the standard deviation (the square root of the variance), and keep z to at least 2 d.p. for the tables."
  ],
  "examples": [
   {
    "q": "\\(X \\sim N(10, 4)\\), \\(Y \\sim N(6, 5)\\), independent. Find the distribution of X − Y.",
    "steps": [
     "Mean 10 − 6 = 4; variance 4 + 5 = 9.",
     "\\(X - Y \\sim N(4, 9)\\)."
    ]
   }
  ],
  "terms": [
   "linear combination",
   "independent",
   "normal distribution",
   "variance",
   "standardise"
  ],
  "examiner": [
   "variances added, with coefficients squared",
   "sum of copies told apart from a multiple",
   "square root taken before standardising",
   "the difference used for a comparison"
  ],
  "mistake": "Writing \\(\\text{Var}(3X) = 3\\sigma^2\\): a multiple of one value scales the variance by the square, \\(9\\sigma^2\\).",
  "questions": [
   {
    "q": "\\(X \\sim N(30, 4^2)\\) and \\(Y \\sim N(20, 3^2)\\) are independent. Find \\(P(X > Y + 5)\\). Three independent observations of X are added to give T. Find \\(P(T > 100)\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(X - Y\\) with mean 10 and variance 16 + 9",
     "A1: \\(X - Y \\sim N(10, 25)\\)",
     "A1: \\(P(X - Y > 5) = P(Z > -1) = 0.8413\\)",
     "M1: \\(T \\sim N(90, 48)\\)",
     "A1: \\(P(Z > 1.44) = 0.0745\\)"
    ],
    "ans": "0.8413; 0.0745",
    "check": {
     "v": [
      0.8413,
      0.0745
     ],
     "tol": 0.01,
     "hint": "the two probabilities"
    },
    "worked": [
     "\\(D = X - Y \\sim N(10, 25)\\).",
     "\\(P(D > 5) = P\\left(Z > \\dfrac{5 - 10}{5}\\right) = P(Z > -1) = 0.8413\\).",
     "\\(T = X_1 + X_2 + X_3 \\sim N(90, 3 \\times 16) = N(90, 48)\\).",
     "\\(P(T > 100) = P\\left(Z > \\dfrac{10}{\\sqrt{48}}\\right) = P(Z > 1.44) = 0.0745\\) (0.0749 from tables with z = 1.44)."
    ]
   },
   {
    "q": "Apples have masses \\(A \\sim N(150, 12^2)\\) grams and empty boxes have masses \\(B \\sim N(400, 20^2)\\) grams, all independent. A box holds 10 apples. Find the probability that a full box weighs less than 1850 g.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: mean \\(400 + 10 \\times 150 = 1900\\)",
     "M1: variance \\(400 + 10 \\times 144\\)",
     "A1: \\(N(1900, 1840)\\)",
     "A1: \\(P(Z < -1.17) = 0.122\\)"
    ],
    "ans": "0.122",
    "check": {
     "v": [
      0.1219
     ],
     "tol": 0.01,
     "hint": "the probability"
    },
    "worked": [
     "Full box \\(F = B + A_1 + \\dots + A_{10}\\).",
     "Mean 1900 g; variance \\(20^2 + 10 \\times 12^2 = 1840\\).",
     "\\(P(F < 1850) = P\\left(Z < \\dfrac{-50}{\\sqrt{1840}}\\right) = P(Z < -1.17) = 0.122\\)."
    ]
   }
  ]
 },
 "ma-s3-smp.0": {
  "title": "Simple random sampling and random numbers",
  "notes": [
   "A simple random sample of size n is one in which every possible sample of size n has the same chance of being chosen.",
   "To take one: list the population (the sampling frame), number the members, then use random numbers (a table, calculator or computer) to pick n different numbers, ignoring repeats and numbers out of range.",
   "Advantages: free of bias, easy to carry out for a small population, and each member has a known equal chance.",
   "Disadvantages: needs a full sampling frame, which may not exist or be up to date; awkward for large populations.",
   "In answers, say what is numbered, the range of numbers, and what you do with repeats and out-of-range numbers."
  ],
  "examples": [
   {
    "q": "How would you number 250 members for a random sample?",
    "steps": [
     "Number them 001 to 250.",
     "Take three-digit random numbers, ignoring 000, numbers above 250 and repeats."
    ]
   }
  ],
  "terms": [
   "simple random sample",
   "sampling frame",
   "random numbers",
   "bias"
  ],
  "examiner": [
   "the frame named in context",
   "numbering and range given",
   "repeats and out-of-range numbers ignored",
   "advantages tied to the situation"
  ],
  "mistake": "Calling a sample random just because members were picked 'without a pattern': it must come from random numbers applied to a full numbered list.",
  "questions": [
   {
    "q": "A firm wants a simple random sample of 20 of its 450 employees. Describe how to choose it using random numbers, and give one disadvantage of this method here.",
    "marks": 4,
    "kind": "proof",
    "ms": [
     "B1: a list of all 450 employees (sampling frame)",
     "B1: number them 001 to 450",
     "B1: choose three-digit random numbers, ignoring repeats and numbers above 450 or 000, until there are 20",
     "B1: disadvantage: needs a complete, up-to-date list of all employees, or it may by chance under-represent a group"
    ],
    "ans": "Number a full list 001 to 450 and select 20 different random numbers in range",
    "worked": [
     "Obtain a list of all 450 employees and number them 001 to 450.",
     "Use a random number table or generator to get three-digit numbers; ignore 000, anything above 450 and repeats.",
     "Continue until 20 different employees are chosen.",
     "A disadvantage: it needs an up-to-date list, and by chance it may leave out a whole department."
    ]
   },
   {
    "q": "A population is numbered 01 to 60. Reading the random numbers 73 05 61 05 29 48 92 17 in order, two digits at a time, list the members chosen for a sample of 4.",
    "marks": 2,
    "kind": "method",
    "ms": [
     "M1: ignore 73, 61, 92 (out of range) and the repeated 05",
     "A1: 05, 29, 48, 17"
    ],
    "ans": "05, 29, 48, 17",
    "check": {
     "v": [
      5,
      29,
      48,
      17
     ],
     "hint": "the four numbers chosen"
    },
    "worked": [
     "73: out of range, ignore. 05: choose. 61: out of range. 05: repeat, ignore.",
     "29, 48: choose. 92: out of range. 17: choose.",
     "Sample: 05, 29, 48, 17."
    ]
   }
  ]
 },
 "ma-s3-smp.1": {
  "title": "Stratified, systematic and quota sampling",
  "notes": [
   "Stratified: split the population into groups (strata) such as year groups, then take a simple random sample from each, in proportion to its size. Gives a representative sample when the strata differ; needs a full list of each stratum.",
   "Systematic: from an ordered list of N, take every kth member where \\(k = \\dfrac{N}{n}\\), starting from a random number between 1 and k. Simple and quick for a large list, but biased if the list has a pattern with period k.",
   "Quota: an interviewer fills a quota for each group (for example 20 men aged under 30), choosing anyone who fits. No sampling frame needed and no non-response, but it is not random, so it can be biased by who the interviewer picks.",
   "Sample sizes in stratified sampling: \\(\\dfrac{\\text{stratum size}}{N} \\times n\\), rounded so the total is n.",
   "Examiners do not accept 'quicker' or 'cheaper' alone as advantages: link the reason to the situation."
  ],
  "examples": [
   {
    "q": "Sample 10 from 200 by systematic sampling.",
    "steps": [
     "k = 20; pick a random start between 1 and 20, say 7.",
     "Take 7, 27, 47, …, 187."
    ]
   }
  ],
  "terms": [
   "stratified sampling",
   "strata",
   "systematic sampling",
   "quota sampling",
   "representative"
  ],
  "examiner": [
   "the random start in systematic sampling",
   "stratum sizes in proportion and whole numbers",
   "quota sampling described as non-random",
   "advantages linked to the context"
  ],
  "mistake": "Describing systematic sampling as splitting the list into groups and taking the same position in each, without a random start.",
  "questions": [
   {
    "q": "A college has 480 students in Year 1, 420 in Year 2 and 300 in Year 3. A stratified sample of 40 is to be taken. Find how many to choose from each year.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{480}{1200} \\times 40\\)",
     "A1: 16 and 14",
     "A1: 10"
    ],
    "ans": "16, 14, 10",
    "check": {
     "v": [
      16,
      14,
      10
     ],
     "hint": "the numbers for Years 1, 2 and 3"
    },
    "worked": [
     "Total 1200, so each year gets \\(\\dfrac{\\text{size}}{1200} \\times 40\\).",
     "Year 1: 16; Year 2: 14; Year 3: 10, totalling 40."
    ]
   },
   {
    "q": "A systematic sample of 30 is to be taken from a numbered list of 600 customers. Find the sampling interval and describe how to choose the sample. Give one advantage and one disadvantage of quota sampling for a survey of shoppers in a street.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: k = 20",
     "B1: random start from 1 to 20, then every 20th",
     "B1: quota advantage: no sampling frame needed (none exists for shoppers in a street)",
     "B1: quota disadvantage: not random, so the interviewer's choice may bias it"
    ],
    "ans": "k = 20; random start 1–20 then every 20th",
    "check": {
     "v": [
      20
     ],
     "hint": "the sampling interval"
    },
    "worked": [
     "\\(k = \\dfrac{600}{30} = 20\\).",
     "Choose a random number r from 1 to 20; take customers r, r + 20, r + 40, …, r + 580.",
     "Quota sampling needs no list, which suits shoppers passing in a street.",
     "But it is not random: interviewers may approach only people who look approachable, which can bias results."
    ]
   }
  ]
 },
 "ma-s3-est.0": {
  "title": "Estimators, bias and standard error",
  "notes": [
   "An estimator is a statistic used to estimate a population parameter. It is unbiased if its expected value equals the parameter; otherwise its bias is E(estimator) − parameter.",
   "Unbiased estimates: the sample mean \\(\\bar{x}\\) for μ, and \\(s^2 = \\dfrac{1}{n - 1}\\left(\\sum x^2 - n\\bar{x}^2\\right)\\) for σ².",
   "The standard error of the sample mean is \\(\\dfrac{\\sigma}{\\sqrt{n}}\\), estimated by \\(\\dfrac{s}{\\sqrt{n}}\\) when σ is unknown.",
   "For estimators built from \\(X_1, X_2, \\dots\\): use \\(E(aX + bY) = aE(X) + bE(Y)\\) and, if independent, \\(\\text{Var}(aX + bY) = a^2\\text{Var}(X) + b^2\\text{Var}(Y)\\).",
   "Of two unbiased estimators, the better one has the smaller variance."
  ],
  "examples": [
   {
    "q": "For \\(X_1, X_2\\) from a population with mean μ, is \\(\\tfrac{1}{3}X_1 + \\tfrac{2}{3}X_2\\) unbiased?",
    "steps": [
     "\\(E = \\tfrac{1}{3}\\mu + \\tfrac{2}{3}\\mu = \\mu\\).",
     "Yes."
    ]
   }
  ],
  "terms": [
   "estimator",
   "unbiased",
   "bias",
   "standard error",
   "sample variance"
  ],
  "examiner": [
   "\\(n - 1\\) in the variance estimate",
   "expectation notation written",
   "bias includes the parameter",
   "the smaller-variance estimator chosen with a reason"
  ],
  "mistake": "Dividing by n instead of n − 1 for the unbiased variance estimate.",
  "questions": [
   {
    "q": "A sample of 12 gives \\(\\sum x = 186\\) and \\(\\sum x^2 = 2994\\). Find unbiased estimates of the population mean and variance, and estimate the standard error of the sample mean.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(\\bar{x} = 15.5\\)",
     "M1: \\(s^2 = \\frac{2994 - 12(15.5)^2}{11}\\)",
     "A1: \\(s^2 = 10.09\\)",
     "A1: standard error \\(\\sqrt{\\frac{10.09}{12}} = 0.917\\)"
    ],
    "ans": "15.5; 10.09; 0.917",
    "check": {
     "v": [
      15.5,
      10.09,
      0.917
     ],
     "tol": 0.003,
     "hint": "mean, variance, then standard error"
    },
    "worked": [
     "\\(\\bar{x} = \\dfrac{186}{12} = 15.5\\).",
     "\\(s^2 = \\dfrac{2994 - 12 \\times 240.25}{11} = \\dfrac{111}{11} = 10.09\\).",
     "Standard error \\(= \\sqrt{\\dfrac{10.09}{12}} = 0.917\\)."
    ]
   },
   {
    "q": "\\(X_1, X_2, X_3\\) is a random sample from a population with mean μ and variance σ². Show that \\(T = \\dfrac{X_1 + 2X_2 + 3X_3}{6}\\) is unbiased for μ, find Var(T) in terms of σ², and say whether T or \\(\\bar{X}\\) is the better estimator. Find the bias of \\(U = \\dfrac{X_1 + X_2 + X_3}{4}\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(E(T) = \\frac{\\mu + 2\\mu + 3\\mu}{6} = \\mu\\), so unbiased",
     "M1: \\(\\text{Var}(T) = \\frac{1 + 4 + 9}{36}\\sigma^2\\)",
     "A1: \\(\\frac{7}{18}\\sigma^2\\)",
     "B1: \\(\\bar{X}\\) has variance \\(\\frac{\\sigma^2}{3} < \\frac{7}{18}\\sigma^2\\), so \\(\\bar{X}\\) is better",
     "B1: bias of U is \\(\\frac{3}{4}\\mu - \\mu = -\\frac{1}{4}\\mu\\)"
    ],
    "ans": "Var(T) = 7σ²/18; \\(\\bar{X}\\) is better; bias −μ/4",
    "check": {
     "v": [
      0.3889
     ],
     "tol": 0.003,
     "hint": "Var(T) as a multiple of σ²"
    },
    "worked": [
     "\\(E(T) = \\dfrac{\\mu + 2\\mu + 3\\mu}{6} = \\mu\\): unbiased.",
     "\\(\\text{Var}(T) = \\dfrac{\\sigma^2 + 4\\sigma^2 + 9\\sigma^2}{36} = \\dfrac{7}{18}\\sigma^2\\).",
     "\\(\\text{Var}(\\bar{X}) = \\dfrac{\\sigma^2}{3} = \\dfrac{6}{18}\\sigma^2\\), smaller, so \\(\\bar{X}\\) is the better estimator.",
     "\\(E(U) = \\dfrac{3\\mu}{4}\\), so the bias is \\(-\\dfrac{\\mu}{4}\\)."
    ]
   }
  ]
 },
 "ma-s3-est.1": {
  "title": "The distribution of the sample mean and the Central Limit Theorem",
  "notes": [
   "For a random sample of size n from a population with mean μ and variance σ², \\(E(\\bar{X}) = \\mu\\) and \\(\\text{Var}(\\bar{X}) = \\dfrac{\\sigma^2}{n}\\).",
   "If the population is normal, \\(\\bar{X} \\sim N\\left(\\mu, \\dfrac{\\sigma^2}{n}\\right)\\) exactly, for any n.",
   "Central Limit Theorem: for a large sample from any population, \\(\\bar{X}\\) is approximately \\(N\\left(\\mu, \\dfrac{\\sigma^2}{n}\\right)\\).",
   "So you can use normal methods for the mean of, say, a Poisson or uniform population once n is large. State that you are using the CLT.",
   "To find a sample size, write the condition with \\(\\dfrac{\\sigma}{\\sqrt{n}}\\), solve for n and round up."
  ],
  "examples": [
   {
    "q": "X has mean 20 and variance 9. For n = 36, give the approximate distribution of \\(\\bar{X}\\).",
    "steps": [
     "\\(\\bar{X} \\approx N\\left(20, \\dfrac{9}{36}\\right) = N(20, 0.25)\\), by the CLT."
    ]
   }
  ],
  "terms": [
   "sample mean",
   "standard error",
   "Central Limit Theorem",
   "sampling distribution"
  ],
  "examiner": [
   "n used in the standard error",
   "the CLT named when the population is not normal",
   "n rounded up",
   "z values from the tables, not rounded early"
  ],
  "mistake": "Standardising \\(\\bar{X}\\) with σ instead of \\(\\dfrac{\\sigma}{\\sqrt{n}}\\).",
  "questions": [
   {
    "q": "\\(X \\sim N(50, 8^2)\\). A random sample of 16 is taken. Find \\(P(\\bar{X} > 52)\\). Find the smallest sample size n for which \\(P(|\\bar{X} - 50| < 1) \\geq 0.95\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\bar{X} \\sim N(50, 4)\\)",
     "A1: \\(P(Z > 1) = 0.1587\\)",
     "M1: \\(\\frac{1}{8/\\sqrt{n}} \\geq 1.96\\)",
     "M1: \\(\\sqrt{n} \\geq 15.68\\)",
     "A1: n = 246"
    ],
    "ans": "0.1587; 246",
    "check": {
     "v": [
      0.1587,
      246
     ],
     "tol": 0.003,
     "hint": "the probability, then n"
    },
    "worked": [
     "\\(\\bar{X} \\sim N\\left(50, \\dfrac{64}{16}\\right) = N(50, 4)\\).",
     "\\(P(\\bar{X} > 52) = P(Z > 1) = 0.1587\\).",
     "Need \\(\\dfrac{1}{8/\\sqrt{n}} \\geq 1.96\\): \\(\\sqrt{n} \\geq 15.68\\), \\(n \\geq 245.9\\).",
     "So n = 246."
    ]
   },
   {
    "q": "The number of faults per metre of cable has a Poisson distribution with mean 4. A random sample of 50 one-metre lengths is taken. Use a suitable approximation to find the probability that the mean number of faults per metre exceeds 4.5.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: CLT: \\(\\bar{X} \\approx N\\left(4, \\frac{4}{50}\\right)\\)",
     "M1: standardise: \\(\\frac{4.5 - 4}{\\sqrt{0.08}}\\)",
     "A1: z = 1.77",
     "A1: 0.0385"
    ],
    "ans": "0.0385",
    "check": {
     "v": [
      0.0385
     ],
     "tol": 0.02,
     "hint": "the probability"
    },
    "worked": [
     "Mean 4, variance 4 (Poisson). By the CLT, \\(\\bar{X} \\approx N(4, 0.08)\\).",
     "\\(z = \\dfrac{0.5}{\\sqrt{0.08}} = 1.77\\).",
     "\\(P(\\bar{X} > 4.5) = P(Z > 1.77) = 0.0385\\) (0.0384 from tables)."
    ]
   }
  ]
 },
 "ma-s3-est.2": {
  "title": "Confidence intervals for a mean",
  "notes": [
   "A confidence interval for μ, with σ known: \\(\\bar{x} \\pm z\\dfrac{\\sigma}{\\sqrt{n}}\\), where z = 1.6449 (90%), 1.9600 (95%) or 2.5758 (99%).",
   "For a large sample with σ unknown, use s in place of σ (by the CLT).",
   "Meaning: if many such intervals were made from repeated samples, 95% of them would contain μ. A single interval either contains μ or not.",
   "Width of the interval: \\(2z\\dfrac{\\sigma}{\\sqrt{n}}\\). Larger samples give narrower intervals.",
   "Link to tests: a two-tailed test at 5% rejects \\(H_0: \\mu = \\mu_0\\) exactly when \\(\\mu_0\\) lies outside the 95% interval."
  ],
  "examples": [
   {
    "q": "\\(\\bar{x} = 20\\), σ = 3, n = 9. Find the 95% interval.",
    "steps": [
     "\\(20 \\pm 1.96 \\times 1 = (18.04, 21.96)\\)."
    ]
   }
  ],
  "terms": [
   "confidence interval",
   "confidence level",
   "standard error",
   "width"
  ],
  "examiner": [
   "z to 4 d.p. (1.9600, 2.5758)",
   "interval given as two limits",
   "interpretation in terms of repeated intervals",
   "n rounded up"
  ],
  "mistake": "Saying 'there is a 95% probability that μ lies in this interval': μ is fixed; the 95% refers to the method.",
  "questions": [
   {
    "q": "A machine fills bags with σ = 2.4 g. A random sample of 36 bags has mean 18.3 g. Find a 95% confidence interval for the mean mass.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(18.3 \\pm z \\times \\frac{2.4}{6}\\)",
     "B1: z = 1.96",
     "A1: 17.5",
     "A1: 19.1"
    ],
    "ans": "(17.5, 19.1) g",
    "check": {
     "v": [
      17.516,
      19.084
     ],
     "tol": 0.003,
     "hint": "the two limits"
    },
    "worked": [
     "Standard error \\(\\dfrac{2.4}{\\sqrt{36}} = 0.4\\).",
     "\\(18.3 \\pm 1.96 \\times 0.4 = 18.3 \\pm 0.784\\).",
     "(17.5, 19.1) g."
    ]
   },
   {
    "q": "With σ = 2.4 g, find the least sample size for a 99% confidence interval of width at most 1 g. Three independent 95% intervals are found. Find the probability that exactly two of them contain μ.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(2 \\times 2.5758 \\times \\frac{2.4}{\\sqrt{n}} \\leq 1\\)",
     "M1: \\(\\sqrt{n} \\geq 12.36\\)",
     "A1: n = 153",
     "M1: B(3, 0.95)",
     "A1: \\(3(0.95)^2(0.05) = 0.135\\)"
    ],
    "ans": "153; 0.135",
    "check": {
     "v": [
      153,
      0.1354
     ],
     "tol": 0.003,
     "hint": "n, then the probability"
    },
    "worked": [
     "Width \\(= 2 \\times 2.5758 \\times \\dfrac{2.4}{\\sqrt{n}} \\leq 1\\), so \\(\\sqrt{n} \\geq 12.36\\), \\(n \\geq 152.9\\).",
     "n = 153.",
     "Each interval contains μ with probability 0.95, independently: \\(Y \\sim B(3, 0.95)\\).",
     "\\(P(Y = 2) = 3(0.95)^2(0.05) = 0.135\\)."
    ]
   }
  ]
 },
 "ma-s3-est.3": {
  "title": "Hypothesis tests for a population mean",
  "notes": [
   "Hypotheses are about μ: \\(H_0: \\mu = \\mu_0\\) and \\(H_1: \\mu < \\mu_0\\), \\(\\mu > \\mu_0\\) or \\(\\mu \\neq \\mu_0\\).",
   "Test statistic: \\(z = \\dfrac{\\bar{x} - \\mu_0}{\\sigma/\\sqrt{n}}\\), which is N(0, 1) under \\(H_0\\) if the population is normal with known σ.",
   "For a large sample with σ unknown, use s (by the CLT); the t-distribution is not needed in S3.",
   "Compare z with the critical value (for example 1.6449 for a one-tailed 5% test, 1.9600 for two-tailed 5%), or compare the p-value with the significance level.",
   "Conclude in context, in non-assertive language: 'there is evidence that the mean mass is less than 500 g'."
  ],
  "examples": [
   {
    "q": "Critical value for a two-tailed test at 1%?",
    "steps": [
     "0.5% in each tail: z = 2.5758."
    ]
   }
  ],
  "terms": [
   "null hypothesis",
   "alternative hypothesis",
   "test statistic",
   "critical value",
   "significance level"
  ],
  "examiner": [
   "hypotheses in terms of μ",
   "standard error with n",
   "critical values to 4 d.p.",
   "conclusion in context, not 'H₀ is true'"
  ],
  "mistake": "Writing hypotheses with \\(\\bar{x}\\) instead of μ: hypotheses are about the population.",
  "questions": [
   {
    "q": "Packets are claimed to have mean mass 500 g, with σ = 12 g. A random sample of 25 has mean 495.2 g. Test at the 5% level whether the mean mass is less than claimed.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(H_0: \\mu = 500\\), \\(H_1: \\mu < 500\\)",
     "M1: \\(z = \\frac{495.2 - 500}{12/5}\\)",
     "A1: z = −2",
     "M1: compare with −1.6449",
     "A1: reject H₀: evidence the mean mass is less than 500 g"
    ],
    "ans": "z = −2 < −1.6449, so there is evidence the mean is less than 500 g",
    "check": {
     "v": [
      -2
     ],
     "hint": "the test statistic z"
    },
    "worked": [
     "\\(H_0: \\mu = 500\\), \\(H_1: \\mu < 500\\).",
     "\\(z = \\dfrac{-4.8}{2.4} = -2\\).",
     "Critical value −1.6449; −2 < −1.6449, so reject H₀.",
     "There is evidence that the mean mass is less than 500 g."
    ]
   },
   {
    "q": "A sample of 80 waiting times (minutes) gives \\(\\sum x = 1328\\) and \\(\\sum x^2 = 22870\\). Test at the 5% level whether the mean waiting time differs from 16 minutes.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: \\(\\bar{x} = 16.6\\)",
     "B1: \\(s^2 = 10.45\\)",
     "B1: \\(H_0: \\mu = 16\\), \\(H_1: \\mu \\neq 16\\)",
     "M1: \\(z = \\frac{0.6}{\\sqrt{10.45/80}}\\)",
     "A1: z = 1.66",
     "A1: 1.66 < 1.96: no evidence the mean differs from 16"
    ],
    "ans": "z = 1.66; not significant",
    "check": {
     "v": [
      16.6,
      10.45,
      1.66
     ],
     "tol": 0.003,
     "hint": "mean, variance, then z"
    },
    "worked": [
     "\\(\\bar{x} = \\dfrac{1328}{80} = 16.6\\); \\(s^2 = \\dfrac{22870 - 80(16.6)^2}{79} = \\dfrac{825.2}{79} = 10.45\\).",
     "Large sample, so by the CLT \\(z = \\dfrac{16.6 - 16}{\\sqrt{10.45/80}} = 1.66\\).",
     "Two-tailed at 5%: critical values ±1.96.",
     "1.66 < 1.96: do not reject H₀. There is no evidence that the mean waiting time differs from 16 minutes."
    ]
   }
  ]
 },
 "ma-s3-est.4": {
  "title": "Comparing two means",
  "notes": [
   "For independent samples from populations with means \\(\\mu_X\\), \\(\\mu_Y\\): \\(\\bar{X} - \\bar{Y} \\sim N\\left(\\mu_X - \\mu_Y,\\ \\dfrac{\\sigma_X^2}{n_X} + \\dfrac{\\sigma_Y^2}{n_Y}\\right)\\) if both populations are normal (approximately, by the CLT, for large samples).",
   "Test statistic: \\(z = \\dfrac{(\\bar{x} - \\bar{y}) - (\\mu_X - \\mu_Y)}{\\sqrt{\\dfrac{\\sigma_X^2}{n_X} + \\dfrac{\\sigma_Y^2}{n_Y}}}\\), usually with \\(\\mu_X - \\mu_Y = 0\\) under \\(H_0\\).",
   "With variances unknown, use \\(s_X^2\\) and \\(s_Y^2\\) from large samples. The assumption is then \\(\\sigma^2 \\approx s^2\\) for each group, justified by the large samples.",
   "Define your letters (for example \\(\\mu_A\\) = mean score of group A) and keep the subtraction in the same order throughout.",
   "The CLT is needed for both samples when the populations are not known to be normal."
  ],
  "examples": [
   {
    "q": "Standard error for samples of 25 (σ = 5) and 16 (σ = 4)?",
    "steps": [
     "\\(\\sqrt{\\dfrac{25}{25} + \\dfrac{16}{16}} = \\sqrt{2} = 1.41\\)."
    ]
   }
  ],
  "terms": [
   "difference of means",
   "independent samples",
   "pooled standard error",
   "Central Limit Theorem"
  ],
  "examiner": [
   "letters defined in the hypotheses",
   "both variance terms divided by their own n",
   "the order of subtraction kept",
   "the assumption \\(\\sigma^2 = s^2\\) stated for large samples"
  ],
  "mistake": "Using \\(\\sqrt{\\dfrac{\\sigma_X^2 + \\sigma_Y^2}{n_X + n_Y}}\\): each variance is divided by its own sample size.",
  "questions": [
   {
    "q": "Group A (40 students, σ = 6) has mean score 52.3; group B (50 students, σ = 7) has mean 49.1. Test at the 1% level whether group A's mean is higher.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(H_0: \\mu_A = \\mu_B\\), \\(H_1: \\mu_A > \\mu_B\\)",
     "M1: \\(\\sqrt{\\frac{36}{40} + \\frac{49}{50}}\\)",
     "A1: z = 2.334",
     "M1: compare with 2.3263",
     "A1: reject H₀: evidence A's mean is higher"
    ],
    "ans": "z = 2.334 > 2.3263; evidence that group A's mean is higher",
    "check": {
     "v": [
      2.334
     ],
     "tol": 0.002,
     "hint": "the test statistic z"
    },
    "worked": [
     "\\(H_0: \\mu_A = \\mu_B\\), \\(H_1: \\mu_A > \\mu_B\\).",
     "Standard error \\(= \\sqrt{0.9 + 0.98} = 1.3711\\).",
     "\\(z = \\dfrac{3.2}{1.3711} = 2.334\\).",
     "2.334 > 2.3263 (1% one-tailed): reject H₀. There is evidence that group A's mean score is higher. (So close a call shows why z values need 4 d.p.)"
    ]
   },
   {
    "q": "Two large samples: A has n = 60, \\(\\bar{x} = 12.4\\), \\(s^2 = 9.2\\); B has n = 75, \\(\\bar{y} = 11.5\\), \\(s^2 = 10.5\\). Test at the 5% level whether the population means differ, and state the assumption you need.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(H_0: \\mu_A = \\mu_B\\), \\(H_1: \\mu_A \\neq \\mu_B\\)",
     "M1: \\(\\frac{0.9}{\\sqrt{\\frac{9.2}{60} + \\frac{10.5}{75}}}\\)",
     "A1: z = 1.66",
     "A1: 1.66 < 1.96: no evidence the means differ",
     "B1: assume \\(\\sigma^2 = s^2\\) for each population (large samples, CLT)"
    ],
    "ans": "z = 1.66; not significant",
    "check": {
     "v": [
      1.662
     ],
     "tol": 0.003,
     "hint": "the test statistic z"
    },
    "worked": [
     "\\(H_0: \\mu_A = \\mu_B\\), \\(H_1: \\mu_A \\neq \\mu_B\\).",
     "Standard error \\(= \\sqrt{0.15333 + 0.14} = 0.5416\\); \\(z = \\dfrac{0.9}{0.5416} = 1.66\\).",
     "1.66 < 1.96: do not reject H₀; no evidence that the means differ.",
     "The samples are large, so by the CLT the means are approximately normal, and we take \\(\\sigma^2 = s^2\\) for each population."
    ]
   }
  ]
 },
 "ma-s3-gof.0": {
  "title": "Chi-squared goodness of fit: discrete distributions",
  "notes": [
   "\\(H_0\\): the data can be modelled by the named distribution (for example 'a Poisson distribution'); \\(H_1\\): it cannot.",
   "Expected frequencies: \\(E = N \\times P(X = x)\\). Test statistic \\(\\sum \\dfrac{(O - E)^2}{E}\\), approximately \\(\\chi^2\\).",
   "Combine neighbouring cells until every E is at least 5, before counting cells.",
   "Degrees of freedom = number of cells (after combining) − 1 − number of parameters estimated from the data.",
   "Reject \\(H_0\\) if the statistic exceeds the critical value from the \\(\\chi^2\\) tables. This is always a one-tailed (upper tail) test."
  ],
  "examples": [
   {
    "q": "6 cells after combining; a Poisson mean was estimated from the data. Degrees of freedom?",
    "steps": [
     "6 − 1 − 1 = 4."
    ]
   }
  ],
  "terms": [
   "goodness of fit",
   "expected frequency",
   "chi-squared",
   "degrees of freedom",
   "combining cells"
  ],
  "examiner": [
   "the distribution named in H₀",
   "cells combined where E < 5",
   "one extra degree of freedom lost per estimated parameter",
   "conclusion in context"
  ],
  "mistake": "Forgetting to subtract a degree of freedom for a parameter (such as p or λ) estimated from the data.",
  "questions": [
   {
    "q": "A die is rolled 120 times with these results: 1: 15, 2: 22, 3: 18, 4: 25, 5: 16, 6: 24. Test at the 5% level whether the die is fair.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(H_0\\): discrete uniform (fair die); E = 20 each",
     "M1: \\(\\sum\\frac{(O - E)^2}{E}\\)",
     "A1: 4.5",
     "A1: 5 d.f., critical value 11.070; not significant: no evidence the die is unfair"
    ],
    "ans": "χ² = 4.5 < 11.070: no evidence the die is biased",
    "check": {
     "v": [
      4.5
     ],
     "hint": "the test statistic"
    },
    "worked": [
     "\\(H_0\\): each score has probability \\(\\tfrac{1}{6}\\); E = 20 for each.",
     "\\(\\sum\\dfrac{(O - E)^2}{E} = \\dfrac{25 + 4 + 4 + 25 + 16 + 16}{20} = 4.5\\).",
     "6 cells, no parameters estimated: 5 d.f.; critical value 11.070.",
     "4.5 < 11.070: do not reject H₀; no evidence the die is not fair."
    ]
   },
   {
    "q": "On 100 days the numbers of calls were: 0 calls: 14 days, 1: 30, 2: 28, 3: 16, 4 or more: 12. Test at the 5% level whether a Poisson distribution with mean 1.8 fits. How would the degrees of freedom change if the mean had been estimated from the data?",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: \\(H_0\\): Po(1.8) is a suitable model",
     "M1: E = 100P(X = x)",
     "A1: 16.53, 29.75, 26.78, 16.07, 10.87",
     "A1: χ² = 0.56",
     "A1: 4 d.f., critical value 9.488; not significant: Po(1.8) is a suitable model",
     "B1: one fewer: 3 d.f."
    ],
    "ans": "χ² = 0.56 < 9.488: Po(1.8) fits; 3 d.f. if λ were estimated",
    "check": {
     "v": [
      0.5625,
      3
     ],
     "tol": 0.02,
     "hint": "the test statistic, then the new degrees of freedom"
    },
    "worked": [
     "Expected: \\(100e^{-1.8} = 16.53\\); then 29.75, 26.78, 16.07, and 100 − (sum) = 10.87 for 4 or more. All are at least 5.",
     "\\(\\chi^2 = \\dfrac{2.53^2}{16.53} + \\dfrac{0.25^2}{29.75} + \\dfrac{1.22^2}{26.78} + \\dfrac{0.07^2}{16.07} + \\dfrac{1.13^2}{10.87} = 0.56\\).",
     "5 cells, λ given: 4 d.f., critical value 9.488. 0.56 < 9.488: do not reject H₀. A Poisson distribution with mean 1.8 is a suitable model.",
     "If λ were estimated from the data, one more degree of freedom is lost: 3 d.f."
    ]
   }
  ]
 },
 "ma-s3-gof.1": {
  "title": "Goodness of fit: continuous distributions",
  "notes": [
   "For continuous data in classes, the expected frequency of a class is N × P(X in that class), using the model's distribution.",
   "Continuous uniform on [a, b]: each class's probability is its width divided by b − a.",
   "Normal \\(N(\\mu, \\sigma^2)\\): standardise the class boundaries and use the tables. The end classes run to −∞ and +∞ so the probabilities total 1.",
   "Degrees of freedom: cells − 1 − parameters estimated. Estimating both μ and σ costs two degrees of freedom.",
   "Combine classes where E < 5, then count the cells."
  ],
  "examples": [
   {
    "q": "Expected frequency for 0 ≤ x < 2 out of 60, if X ~ U[0, 10]?",
    "steps": [
     "\\(60 \\times \\dfrac{2}{10} = 12\\)."
    ]
   }
  ],
  "terms": [
   "continuous uniform",
   "normal distribution",
   "class boundaries",
   "expected frequency",
   "degrees of freedom"
  ],
  "examiner": [
   "end classes extended to cover the whole range",
   "probabilities from standardised boundaries",
   "two degrees of freedom lost if μ and σ estimated",
   "conclusion naming the model"
  ],
  "mistake": "Using the probability only between the lowest and highest boundaries, so the expected frequencies do not add to N.",
  "questions": [
   {
    "q": "200 values are grouped as 0 ≤ x < 5: 38, 5 ≤ x < 10: 55, 10 ≤ x < 15: 47, 15 ≤ x ≤ 20: 60. Test at the 5% level whether a continuous uniform distribution on [0, 20] fits.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: E = 50 for each class",
     "M1: \\(\\sum\\frac{(O - E)^2}{E}\\)",
     "A1: 5.56",
     "A1: 3 d.f., 7.815; not significant: the uniform model fits"
    ],
    "ans": "χ² = 5.56 < 7.815: the uniform model is suitable",
    "check": {
     "v": [
      5.56
     ],
     "hint": "the test statistic"
    },
    "worked": [
     "Each class has probability \\(\\tfrac{5}{20}\\), so E = 50.",
     "\\(\\chi^2 = \\dfrac{144 + 25 + 9 + 100}{50} = 5.56\\).",
     "4 cells, no parameters estimated: 3 d.f., critical value 7.815.",
     "5.56 < 7.815: do not reject H₀; a continuous uniform distribution on [0, 20] is a suitable model."
    ]
   },
   {
    "q": "100 measurements are grouped as x < 16: 10, 16 ≤ x < 20: 40, 20 ≤ x < 24: 38, x ≥ 24: 12. Test at the 5% level whether N(20, 4²) fits. Explain how the conclusion would change if μ and σ had been estimated from these data.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: probabilities 0.1587, 0.3413, 0.3413, 0.1587",
     "A1: E = 15.87, 34.13, 34.13, 15.87",
     "M1: \\(\\sum\\frac{(O - E)^2}{E}\\)",
     "A1: 4.56",
     "A1: 3 d.f., 7.815: not significant, N(20, 16) fits",
     "B1: 1 d.f., critical value 3.841: 4.56 > 3.841, so a normal model would be rejected"
    ],
    "ans": "χ² = 4.56 < 7.815: fits; with 1 d.f. (3.841) it would be rejected",
    "check": {
     "v": [
      4.56
     ],
     "tol": 0.005,
     "hint": "the test statistic"
    },
    "worked": [
     "Boundaries 16, 20, 24 standardise to −1, 0, 1: probabilities 0.1587, 0.3413, 0.3413, 0.1587.",
     "E = 15.87, 34.13, 34.13, 15.87. \\(\\chi^2 = \\dfrac{5.87^2}{15.87} + \\dfrac{5.87^2}{34.13} + \\dfrac{3.87^2}{34.13} + \\dfrac{3.87^2}{15.87} = 4.56\\).",
     "μ and σ given: 4 − 1 = 3 d.f., critical value 7.815. 4.56 < 7.815: N(20, 4²) is a suitable model.",
     "If μ and σ were estimated, d.f. = 4 − 1 − 2 = 1, critical value 3.841. Then 4.56 > 3.841 and the normal model would be rejected."
    ]
   }
  ]
 },
 "ma-s3-gof.2": {
  "title": "Contingency tables: testing for independence",
  "notes": [
   "\\(H_0\\): the two factors are independent (there is no association between them); \\(H_1\\): they are not independent.",
   "Expected frequency for a cell: \\(E = \\dfrac{\\text{row total} \\times \\text{column total}}{\\text{grand total}}\\).",
   "Test statistic \\(\\sum\\dfrac{(O - E)^2}{E}\\); degrees of freedom \\((r - 1)(c - 1)\\) for r rows and c columns, after any combining.",
   "If some E < 5, combine a row or column with a neighbouring one that makes sense, then recount r and c.",
   "Conclude in context: 'there is evidence of an association between gender and preferred subject'. Yates' correction is not required."
  ],
  "examples": [
   {
    "q": "Degrees of freedom for a 3 × 4 table?",
    "steps": [
     "(3 − 1)(4 − 1) = 6."
    ]
   }
  ],
  "terms": [
   "contingency table",
   "independence",
   "association",
   "expected frequency",
   "degrees of freedom"
  ],
  "examiner": [
   "hypotheses in context",
   "correct cell contributions",
   "(r − 1)(c − 1) degrees of freedom",
   "conclusion about association in context"
  ],
  "mistake": "Using cells − 1 for the degrees of freedom (as in goodness of fit) instead of \\((r - 1)(c - 1)\\).",
  "questions": [
   {
    "q": "150 people chose a favourite of three options. Men: A 30, B 25, C 15. Women: A 20, B 35, C 25. Test at the 5% level whether choice is independent of gender. Would the conclusion change at the 10% level?",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: \\(H_0\\): choice and gender are independent",
     "M1: E = row total × column total ÷ 150",
     "A1: 23.33, 28, 18.67, 26.67, 32, 21.33",
     "A1: χ² = 5.52",
     "A1: 2 d.f., 5.991: not significant at 5%",
     "B1: at 10%, critical value 4.605: significant, evidence of association"
    ],
    "ans": "χ² = 5.52 with 2 d.f.: not significant at 5%, significant at 10%",
    "check": {
     "v": [
      5.52,
      2
     ],
     "tol": 0.003,
     "hint": "the test statistic, then the degrees of freedom"
    },
    "worked": [
     "Totals: men 70, women 80; A 50, B 60, C 40.",
     "E: men 23.33, 28, 18.67; women 26.67, 32, 21.33.",
     "\\(\\chi^2 = 1.905 + 0.321 + 0.720 + 1.667 + 0.281 + 0.630 = 5.52\\).",
     "(2 − 1)(3 − 1) = 2 d.f.: 5% critical value 5.991, so no evidence of association at 5%. At 10% (4.605) there would be evidence of an association."
    ]
   },
   {
    "q": "In a 3 × 4 contingency table with grand total 200, a cell's row total is 60 and its column total is 45. Find its expected frequency. One column has expected frequencies below 5 and is combined with the next column. How many degrees of freedom does the test have?",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{60 \\times 45}{200}\\)",
     "A1: 13.5",
     "B1: (3 − 1)(3 − 1) = 4"
    ],
    "ans": "13.5; 4",
    "check": {
     "v": [
      13.5,
      4
     ],
     "hint": "the expected frequency, then the degrees of freedom"
    },
    "worked": [
     "\\(E = \\dfrac{60 \\times 45}{200} = 13.5\\).",
     "After combining two columns there are 3 rows and 3 columns: (3 − 1)(3 − 1) = 4 d.f."
    ]
   }
  ]
 },
 "ma-s3-cor.0": {
  "title": "Spearman's rank correlation coefficient",
  "notes": [
   "Spearman's coefficient measures how closely two rankings agree: \\(r_s = 1 - \\dfrac{6\\sum d^2}{n(n^2 - 1)}\\), where d is the difference in ranks for each item.",
   "Rank each variable separately (both from highest or both from lowest), then find d for each pair.",
   "\\(r_s\\) lies from −1 (perfect disagreement) to 1 (perfect agreement). It measures any monotonic relationship, not just a linear one.",
   "Use it when data are ranks, when the relationship looks non-linear, or when the data are not from a bivariate normal distribution.",
   "Tied values share the mean of the ranks they would take (two values tied for 2nd and 3rd both get 2.5). With ties the formula is only approximate; numerical questions with ties will not be set."
  ],
  "examples": [
   {
    "q": "\\(\\sum d^2 = 10\\) with n = 5. Find \\(r_s\\).",
    "steps": [
     "\\(1 - \\dfrac{60}{5 \\times 24} = 0.5\\)."
    ]
   }
  ],
  "terms": [
   "Spearman's rank correlation coefficient",
   "rank",
   "tied ranks",
   "monotonic"
  ],
  "examiner": [
   "ranks in the same direction for both variables",
   "\\(1 -\\) not forgotten",
   "ties given the mean rank",
   "a reason for choosing Spearman's over the PMCC"
  ],
  "mistake": "Forgetting the '1 −' in the formula, which gives a value far from the right one.",
  "questions": [
   {
    "q": "Two judges rank 8 entries. Judge A ranks them 1, 2, 3, 4, 5, 6, 7, 8. Judge B ranks the same entries 3, 1, 2, 5, 4, 8, 6, 7. Find Spearman's rank correlation coefficient.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: d values and \\(\\sum d^2 = 14\\)",
     "M1: \\(1 - \\frac{6 \\times 14}{8 \\times 63}\\)",
     "A1: 0.833"
    ],
    "ans": "\\(\\frac{5}{6}\\) ≈ 0.833",
    "check": {
     "v": [
      0.8333
     ],
     "tol": 0.003,
     "hint": "the coefficient"
    },
    "worked": [
     "d: −2, 1, 1, −1, 1, −2, 1, 1. \\(\\sum d^2 = 14\\).",
     "\\(r_s = 1 - \\dfrac{84}{504} = 0.833\\)."
    ]
   },
   {
    "q": "Six students scored x = 56, 72, 48, 81, 65, 90 in test 1 and y = 60, 68, 52, 75, 70, 71 in test 2 (in the same order). Find Spearman's rank correlation coefficient. Give one reason why it might be preferred to the product moment correlation coefficient here.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: rank both sets in the same direction",
     "M1: \\(\\sum d^2 = 4\\)",
     "A1: \\(r_s = 0.886\\)",
     "B1: e.g. the scores may not be from a bivariate normal distribution, or the relationship may not be linear"
    ],
    "ans": "0.886",
    "check": {
     "v": [
      0.8857
     ],
     "tol": 0.003,
     "hint": "the coefficient"
    },
    "worked": [
     "Ranks from lowest: x: 2, 4, 1, 5, 3, 6; y: 2, 3, 1, 6, 4, 5.",
     "d: 0, 1, 0, −1, −1, 1; \\(\\sum d^2 = 4\\).",
     "\\(r_s = 1 - \\dfrac{24}{210} = 0.886\\).",
     "Spearman's needs no assumption of a bivariate normal distribution and measures any monotonic link."
    ]
   }
  ]
 },
 "ma-s3-cor.1": {
  "title": "Testing for zero correlation",
  "notes": [
   "Hypotheses are about the population coefficient ρ: \\(H_0: \\rho = 0\\) and \\(H_1: \\rho > 0\\), \\(\\rho < 0\\) or \\(\\rho \\neq 0\\). Write them with ρ, not in words.",
   "Compare the sample coefficient with the critical value from the right table: Spearman's table for \\(r_s\\), the product moment table for r. Use n, the number of pairs.",
   "Reject \\(H_0\\) if the coefficient is beyond the critical value in the direction of \\(H_1\\). For a two-tailed test, use the column for half the significance level.",
   "The product moment test assumes a bivariate normal population; Spearman's does not.",
   "Conclude in context: 'there is evidence of positive correlation between the judges' rankings'."
  ],
  "examples": [
   {
    "q": "Two-tailed 5% test of r with n = 10. Which column?",
    "steps": [
     "The 0.025 (2.5%) column: critical value 0.6319."
    ]
   }
  ],
  "terms": [
   "population correlation coefficient",
   "critical value",
   "one-tailed",
   "two-tailed",
   "bivariate normal"
  ],
  "examiner": [
   "hypotheses in terms of ρ",
   "the right table and column",
   "the tail matching H₁",
   "context and direction ('positive') in the conclusion"
  ],
  "mistake": "Using the one-tailed column for a two-tailed test, which doubles the real significance level.",
  "questions": [
   {
    "q": "For 8 pairs, Spearman's \\(r_s = 0.833\\). Test at the 2.5% level whether there is positive correlation. The critical value for n = 8 at 2.5% one-tailed is 0.7381.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: \\(H_0: \\rho = 0\\), \\(H_1: \\rho > 0\\)",
     "M1: compare 0.833 with 0.7381",
     "A1: reject H₀: evidence of positive correlation between the rankings"
    ],
    "ans": "0.833 > 0.7381: evidence of positive correlation",
    "check": {
     "v": [
      0.7381
     ],
     "hint": "the critical value used"
    },
    "worked": [
     "\\(H_0: \\rho = 0\\), \\(H_1: \\rho > 0\\).",
     "The critical value for n = 8 at 2.5% (one-tailed) is 0.7381.",
     "0.833 > 0.7381: reject H₀. There is evidence that the judges' rankings are positively correlated."
    ]
   },
   {
    "q": "For 10 pairs from a bivariate normal population, r = 0.58. Using critical values 0.5494 (5% one-tailed) and 0.6319 (2.5% one-tailed), test \\(H_1: \\rho \\neq 0\\) at the 5% level, and then \\(H_1: \\rho > 0\\) at the 5% level.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: two-tailed test uses 0.6319",
     "A1: 0.58 < 0.6319: no evidence of correlation",
     "B1: one-tailed test uses 0.5494",
     "A1: 0.58 > 0.5494: evidence of positive correlation"
    ],
    "ans": "Two-tailed: not significant; one-tailed: significant",
    "check": {
     "v": [
      0.6319,
      0.5494
     ],
     "hint": "the two critical values, in order"
    },
    "worked": [
     "Two-tailed at 5%: 2.5% in each tail, so the critical value is 0.6319. 0.58 < 0.6319: no evidence that ρ ≠ 0.",
     "One-tailed at 5%: critical value 0.5494. 0.58 > 0.5494: evidence of positive correlation.",
     "The direction must be decided before seeing the data; choosing a one-tailed test after seeing r would be unfair."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "ma-s3-cmb.0": [
  "X ~ N(5, 4). What is the distribution of 3X?",
  [
   "N(15, 36)",
   "N(15, 12)",
   "N(5, 36)",
   "N(15, 4)"
  ],
  0,
  "Mean 3 × 5 = 15; variance \\(3^2 \\times 4 = 36\\)."
 ],
 "ma-s3-smp.0": [
  "What makes a sample of size n a simple random sample?",
  [
   "Every possible sample of size n is equally likely",
   "It is chosen without a pattern",
   "Every subgroup is represented",
   "It is chosen at regular intervals"
  ],
  0,
  "That is the definition; the other descriptions fit other methods or none."
 ],
 "ma-s3-smp.1": [
  "Which sampling method needs no sampling frame?",
  [
   "Quota sampling",
   "Simple random sampling",
   "Systematic sampling",
   "Stratified sampling"
  ],
  0,
  "Quota sampling picks anyone who fits a group; the others need a list."
 ],
 "ma-s3-est.0": [
  "A sample of 5 has \\(\\sum (x - \\bar{x})^2 = 20\\). What is the unbiased estimate of σ²?",
  [
   "5",
   "4",
   "20",
   "2"
  ],
  0,
  "Divide by n − 1, not n: \\(s^2 = \\dfrac{20}{5 - 1} = 5\\)."
 ],
 "ma-s3-est.1": [
  "A population has variance 36. What is the standard error of the mean of a sample of 9?",
  [
   "2",
   "4",
   "6",
   "12"
  ],
  0,
  "\\(\\dfrac{\\sigma}{\\sqrt{n}} = \\dfrac{6}{3} = 2\\)."
 ],
 "ma-s3-est.2": [
  "How does the width of a confidence interval change if the sample size is multiplied by 4?",
  [
   "It halves",
   "It quarters",
   "It doubles",
   "It stays the same"
  ],
  0,
  "Width is proportional to \\(\\dfrac{1}{\\sqrt{n}}\\), and \\(\\sqrt{4} = 2\\)."
 ],
 "ma-s3-est.3": [
  "In a one-tailed test at 5% for \\(H_1: \\mu > \\mu_0\\), which z leads to rejecting H₀?",
  [
   "1.70",
   "1.60",
   "−1.70",
   "1.20"
  ],
  0,
  "Reject when z > 1.6449; only 1.70 is beyond it in the upper tail."
 ],
 "ma-s3-est.4": [
  "Independent samples: \\(n_X = 20\\), \\(\\sigma_X^2 = 40\\); \\(n_Y = 10\\), \\(\\sigma_Y^2 = 30\\). What is \\(\\text{Var}(\\bar{X} - \\bar{Y})\\)?",
  [
   "5",
   "1",
   "2.33",
   "70"
  ],
  0,
  "\\(\\dfrac{40}{20} + \\dfrac{30}{10} = 2 + 3 = 5\\)."
 ],
 "ma-s3-gof.0": [
  "A binomial model with p estimated from the data is tested using 7 cells after combining. How many degrees of freedom?",
  [
   "5",
   "6",
   "7",
   "4"
  ],
  0,
  "Cells − 1 − parameters estimated: 7 − 1 − 1 (for p) = 5."
 ],
 "ma-s3-gof.1": [
  "A normal model, with mean and variance both estimated from the data, is tested with 6 classes. How many degrees of freedom?",
  [
   "3",
   "5",
   "4",
   "6"
  ],
  0,
  "Estimating μ and σ costs two: 6 − 1 − 2 = 3 degrees of freedom."
 ],
 "ma-s3-gof.2": [
  "Row total 40, column total 30, grand total 120. What is the expected frequency?",
  [
   "10",
   "12",
   "70",
   "40"
  ],
  0,
  "Row total × column total ÷ grand total: \\(\\dfrac{40 \\times 30}{120} = 10\\)."
 ],
 "ma-s3-cor.0": [
  "Two values are tied for 4th and 5th place. What rank does each get?",
  [
   "4.5",
   "4",
   "5",
   "4 and 5"
  ],
  0,
  "Tied values share the mean of the ranks they occupy."
 ],
 "ma-s3-cor.1": [
  "How should the hypotheses for a test of correlation be written?",
  [
   "\\(H_0: \\rho = 0,\\ H_1: \\rho > 0\\)",
   "\\(H_0: r = 0,\\ H_1: r > 0\\)",
   "H₀: no correlation in the sample",
   "\\(H_0: \\rho > 0,\\ H_1: \\rho = 0\\)"
  ],
  0,
  "Hypotheses are about the population coefficient ρ, with equality in H₀."
 ]
});
