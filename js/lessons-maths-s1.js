/* LESSONS: Mathematics S1. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ma-s1-mod.0": {
  "title": "Statistical models",
  "notes": [
   "A statistical model describes a real situation with a probability distribution or an equation, so you can make predictions.",
   "The modelling cycle: observe a real situation, design a model, use it to predict, collect data to test the predictions, then refine the model if they don't match.",
   "Models simplify: they are quick and cheap to use, but they won't describe every case, and they rest on assumptions.",
   "A good criticism of a model refers to the context: for example, a Normal model allows negative values, which can't happen for a mass.",
   "Data can be qualitative (categories) or quantitative; quantitative data are discrete (counts) or continuous (measurements)."
  ],
  "examples": [
   {
    "q": "Give one advantage and one disadvantage of using a statistical model to predict the masses of apples from an orchard.",
    "steps": [
     "Advantage: it is quick and cheap, and lets you predict without weighing every apple.",
     "Disadvantage: it is a simplification, so its predictions may not match the real masses exactly."
    ]
   }
  ],
  "terms": [
   "statistical model",
   "refine",
   "assumption",
   "discrete",
   "continuous"
  ],
  "examiner": [
   "answers in context",
   "refers to the modelling cycle",
   "names a real limitation",
   "distinguishes discrete and continuous"
  ],
  "mistake": "Giving generic answers ('it is not accurate') without linking them to the situation in the question.",
  "questions": [
   {
    "q": "Describe the stages in which a statistical model is developed and refined.",
    "marks": 3,
    "kind": "proof",
    "ms": [
     "B1: observe the real situation and design a model",
     "B1: use the model to make predictions; collect experimental data",
     "B1: compare predictions with the data and refine the model if needed"
    ],
    "ans": "Design, predict, collect data, compare, refine",
    "worked": [
     "A real-world situation is observed and a statistical model is designed.",
     "The model is used to make predictions, and experimental data are collected.",
     "The data are compared with the predictions, and the model is refined and tested again if needed."
    ]
   },
   {
    "q": "The times taken by students to run 100 m are modelled by a Normal distribution. Give one reason why the model might be suitable and one limitation.",
    "marks": 2,
    "kind": "proof",
    "ms": [
     "B1: suitable: time is continuous, and most times cluster around a middle value with fewer far away, roughly symmetrically",
     "B1: limitation: the Normal distribution allows impossible values (such as negative or very small times)"
    ],
    "ans": "Continuous and roughly symmetric; but it allows impossible times",
    "worked": [
     "Time is a continuous variable, and the times are likely to bunch around an average with a roughly symmetrical spread.",
     "However, the Normal model gives a small probability to impossible times (below the world record, or negative)."
    ]
   }
  ]
 },
 "ma-s1-data.0": {
  "title": "Histograms and stem and leaf diagrams",
  "notes": [
   "In a histogram, the area of each bar is proportional to the frequency. Frequency density \\(= \\dfrac{\\text{frequency}}{\\text{class width}}\\) goes on the vertical axis.",
   "Classes can have different widths, and there are no gaps between bars for continuous data. Check the class boundaries (for example 10 ≤ t < 15 has width 5).",
   "If a question gives the size of one bar, work out the scale: cm per unit of width, and cm per unit of frequency density.",
   "To estimate a frequency in part of a class, assume values are spread evenly through the class and take the right fraction.",
   "A stem and leaf diagram keeps the raw data and needs a key (for example 3 | 4 means 34). Back-to-back diagrams compare two sets."
  ],
  "examples": [
   {
    "q": "A class 10 ≤ t < 15 has frequency 20. Find its frequency density.",
    "steps": [
     "Width \\(= 15 - 10 = 5\\).",
     "Frequency density \\(= \\frac{20}{5} = 4\\)."
    ]
   }
  ],
  "terms": [
   "histogram",
   "frequency density",
   "class width",
   "class boundary",
   "stem and leaf",
   "key"
  ],
  "examiner": [
   "frequency density, not frequency",
   "scale worked out from the given bar",
   "even spread assumed",
   "key included"
  ],
  "mistake": "Plotting frequency instead of frequency density, and using the wrong class width.",
  "questions": [
   {
    "q": "The table shows the times 60 students took to finish a puzzle.\\[\\begin{array}{c|c} \\text{Time, } t \\text{ (min)} & \\text{Frequency} \\\\ \\hline 0 \\le t < 10 & 8 \\\\ 10 \\le t < 15 & 15 \\\\ 15 \\le t < 20 & 21 \\\\ 20 \\le t < 30 & 12 \\\\ 30 \\le t < 50 & 4 \\end{array}\\]On a histogram, the bar for 10 ≤ t < 15 is 3 cm wide and 9 cm tall. Find the width and the height of the bar for 20 ≤ t < 30.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: width scale: 5 minutes ↔ 3 cm, so 0.6 cm per minute",
     "A1: width 6 cm",
     "M1: height scale: frequency density \\(\\frac{15}{5} = 3\\) ↔ 9 cm, so 3 cm per unit",
     "A1: height \\(3 \\times 1.2 = 3.6\\) cm"
    ],
    "ans": "6 cm wide, 3.6 cm tall",
    "check": {
     "v": [
      6,
      3.6
     ],
     "hint": "the width, then the height in cm"
    },
    "worked": [
     "Width: 5 minutes is 3 cm, so 10 minutes is 6 cm.",
     "The 10–15 bar has frequency density 3 and is 9 cm tall: 3 cm per unit.",
     "The 20–30 bar has frequency density \\(\\frac{12}{10} = 1.2\\), so it is 3.6 cm tall."
    ]
   },
   {
    "q": "Using the same table, estimate the number of students who took between 12 and 25 minutes.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{3}{5} \\times 15 = 9\\) from 10–15",
     "M1: \\(\\frac{5}{10} \\times 12 = 6\\) from 20–30",
     "A1: \\(9 + 21 + 6 = 36\\)"
    ],
    "ans": "36",
    "check": {
     "v": [
      36
     ]
    },
    "worked": [
     "12 to 15 is \\(\\frac{3}{5}\\) of the 10–15 class: \\(\\frac{3}{5} \\times 15 = 9\\).",
     "All 21 in 15–20.",
     "20 to 25 is half of the 20–30 class: 6.",
     "Total \\(9 + 21 + 6 = 36\\)."
    ]
   }
  ]
 },
 "ma-s1-data.1": {
  "title": "Median, quartiles, box plots and outliers",
  "notes": [
   "For n raw data values: the median is the \\(\\frac{n + 1}{2}\\)th value. For quartiles, Pearson's method: work out \\(\\frac{n}{4}\\) (for \\(Q_1\\)) or \\(\\frac{3n}{4}\\) (for \\(Q_3\\)). If it isn't a whole number, round up and take that value; if it is, average that value and the next.",
   "For grouped data, use interpolation: the median is the \\(\\frac{n}{2}\\)th value, \\(Q_1\\) the \\(\\frac{n}{4}\\)th, \\(Q_3\\) the \\(\\frac{3n}{4}\\)th. Within a class, value \\(= \\text{lower boundary} + \\frac{\\text{values needed}}{\\text{class frequency}} \\times \\text{width}\\).",
   "Interquartile range \\(\\text{IQR} = Q_3 - Q_1\\). A common outlier rule: below \\(Q_1 - 1.5 \\times \\text{IQR}\\) or above \\(Q_3 + 1.5 \\times \\text{IQR}\\). Use the rule the question gives.",
   "A box plot shows the lowest value, \\(Q_1\\), median, \\(Q_3\\) and highest value. Plot outliers as crosses and end the whisker at the largest value that isn't an outlier.",
   "Interpolation assumes the data are spread evenly within each class."
  ],
  "examples": [
   {
    "q": "Find the median of 3, 8, 9, 12, 15, 20, 21.",
    "steps": [
     "\\(n = 7\\): the median is the 4th value.",
     "Median \\(= 12\\)."
    ]
   }
  ],
  "terms": [
   "median",
   "quartile",
   "interquartile range",
   "interpolation",
   "outlier",
   "box plot"
  ],
  "examiner": [
   "position worked out first",
   "interpolation set up from the boundary",
   "outlier limits calculated",
   "whisker to the last non-outlier"
  ],
  "mistake": "Using \\(\\frac{n + 1}{4}\\) for grouped data (Pearson uses \\(\\frac{n}{4}\\)), and drawing the whisker to the outlier.",
  "questions": [
   {
    "q": "For the puzzle times in the table, estimate the median, the lower quartile and the upper quartile.\\[\\begin{array}{c|c} \\text{Time, } t \\text{ (min)} & \\text{Frequency} \\\\ \\hline 0 \\le t < 10 & 8 \\\\ 10 \\le t < 15 & 15 \\\\ 15 \\le t < 20 & 21 \\\\ 20 \\le t < 30 & 12 \\\\ 30 \\le t < 50 & 4 \\end{array}\\]",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: median is the 30th value, in 15–20",
     "A1: \\(15 + \\frac{7}{21} \\times 5 = 16.7\\)",
     "M1: \\(Q_1\\): 15th value, in 10–15; \\(Q_3\\): 45th value, in 20–30",
     "A1: \\(Q_1 = 10 + \\frac{7}{15} \\times 5 = 12.3\\)",
     "A1: \\(Q_3 = 20 + \\frac{1}{12} \\times 10 = 20.8\\)"
    ],
    "ans": "Median 16.7, \\(Q_1 = 12.3\\), \\(Q_3 = 20.8\\)",
    "check": {
     "v": [
      16.666666666666668,
      12.333333333333334,
      20.833333333333332
     ],
     "tol": 0.003,
     "hint": "the median, Q₁ and Q₃"
    },
    "worked": [
     "Cumulative frequencies: 8, 23, 44, 56, 60.",
     "Median (30th): \\(15 + \\frac{30 - 23}{21} \\times 5 = 16.67\\).",
     "\\(Q_1\\) (15th): \\(10 + \\frac{15 - 8}{15} \\times 5 = 12.33\\).",
     "\\(Q_3\\) (45th): \\(20 + \\frac{45 - 44}{12} \\times 10 = 20.83\\)."
    ]
   },
   {
    "q": "Fifteen values are: 3, 5, 7, 8, 12, 13, 13, 15, 16, 18, 19, 21, 22, 24, 41. Find \\(Q_1\\), the median and \\(Q_3\\). An outlier is a value more than \\(1.5 \\times \\text{IQR}\\) above \\(Q_3\\) or below \\(Q_1\\). Find the upper limit and decide whether 41 is an outlier.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(Q_1 = 8\\) (\\(\\frac{15}{4} = 3.75\\), so the 4th value)",
     "B1: median 15 (8th value)",
     "B1: \\(Q_3 = 21\\) (\\(\\frac{45}{4} = 11.25\\), so the 12th value)",
     "M1: \\(21 + 1.5 \\times 13\\)",
     "A1: 40.5, so 41 is an outlier"
    ],
    "ans": "\\(Q_1 = 8\\), median 15, \\(Q_3 = 21\\); limit 40.5, so 41 is an outlier",
    "check": {
     "v": [
      8,
      15,
      21,
      40.5
     ],
     "hint": "Q₁, median, Q₃, then the upper limit"
    },
    "worked": [
     "\\(Q_1\\): \\(\\frac{15}{4} = 3.75\\), round up: 4th value, 8. Median: 8th value, 15. \\(Q_3\\): \\(11.25\\), round up: 12th value, 21.",
     "IQR \\(= 21 - 8 = 13\\). Upper limit \\(= 21 + 19.5 = 40.5\\).",
     "41 > 40.5, so 41 is an outlier."
    ]
   }
  ]
 },
 "ma-s1-data.2": {
  "title": "Mean, variance, standard deviation and coding",
  "notes": [
   "Mean \\(\\bar{x} = \\dfrac{\\sum x}{n}\\), or \\(\\dfrac{\\sum fx}{\\sum f}\\) for a frequency table (use mid-points for grouped data).",
   "Variance \\(= \\dfrac{\\sum x^2}{n} - \\bar{x}^2\\) (or \\(\\dfrac{\\sum fx^2}{\\sum f} - \\bar{x}^2\\)). Standard deviation is its square root. S1 uses n, not n − 1.",
   "\\(S_{xx} = \\sum x^2 - \\dfrac{(\\sum x)^2}{n}\\), so variance \\(= \\dfrac{S_{xx}}{n}\\).",
   "Coding \\(y = \\dfrac{x - a}{b}\\): \\(\\bar{y} = \\dfrac{\\bar{x} - a}{b}\\) and \\(\\sigma_y = \\dfrac{\\sigma_x}{b}\\). Adding or subtracting a constant changes the mean but not the spread.",
   "To decode, rearrange: \\(\\bar{x} = a + b\\bar{y}\\) and \\(\\sigma_x = b\\sigma_y\\).",
   "Keep full calculator values until the end; rounded means give wrong variances."
  ],
  "examples": [
   {
    "q": "For 10 values, \\(\\sum x = 120\\) and \\(\\sum x^2 = 1580\\). Find the mean and the variance.",
    "steps": [
     "\\(\\bar{x} = 12\\).",
     "Variance \\(= \\frac{1580}{10} - 12^2 = 158 - 144 = 14\\)."
    ]
   }
  ],
  "terms": [
   "mean",
   "variance",
   "standard deviation",
   "coding",
   "Sxx",
   "mid-point"
  ],
  "examiner": [
   "formula written before substituting",
   "square root for standard deviation",
   "decoding the right way round",
   "no early rounding"
  ],
  "mistake": "Forgetting to subtract \\(\\bar{x}^2\\), and thinking that subtracting a constant changes the standard deviation.",
  "questions": [
   {
    "q": "For 20 values, \\(\\sum x = 364\\) and \\(\\sum x^2 = 6898\\). Find the mean and the standard deviation.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: \\(\\bar{x} = 18.2\\)",
     "M1: \\(\\frac{6898}{20} - 18.2^2\\)",
     "A1: \\(\\sigma = 3.70\\)"
    ],
    "ans": "Mean 18.2, standard deviation 3.70",
    "check": {
     "v": [
      18.2,
      3.695943722515269
     ],
     "tol": 0.003,
     "hint": "the mean, then the standard deviation"
    },
    "worked": [
     "\\(\\bar{x} = \\frac{364}{20} = 18.2\\).",
     "Variance \\(= 344.9 - 331.24 = 13.66\\).",
     "\\(\\sigma = \\sqrt{13.66} = 3.70\\)."
    ]
   },
   {
    "q": "Data x are coded with \\(y = \\dfrac{x - 50}{10}\\). For 16 values, \\(\\sum y = 24\\) and \\(\\sum y^2 = 92\\). Find the mean and the standard deviation of x.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(\\bar{y} = 1.5\\)",
     "M1: \\(\\sigma_y^2 = \\frac{92}{16} - 1.5^2 = 3.5\\)",
     "A1: \\(\\bar{x} = 50 + 10(1.5) = 65\\)",
     "A1: \\(\\sigma_x = 10\\sqrt{3.5} = 18.7\\)"
    ],
    "ans": "Mean 65, standard deviation 18.7",
    "check": {
     "v": [
      65,
      18.708286933869708
     ],
     "tol": 0.003,
     "hint": "the mean, then the standard deviation of x"
    },
    "worked": [
     "\\(\\bar{y} = \\frac{24}{16} = 1.5\\) and \\(\\sigma_y^2 = 5.75 - 2.25 = 3.5\\).",
     "\\(x = 10y + 50\\), so \\(\\bar{x} = 65\\).",
     "\\(\\sigma_x = 10\\sigma_y = 10\\sqrt{3.5} = 18.7\\)."
    ]
   }
  ]
 },
 "ma-s1-data.3": {
  "title": "Skewness and comparing distributions",
  "notes": [
   "Positive skew: the tail is on the right. Then \\(Q_3 - Q_2 > Q_2 - Q_1\\), and usually mean > median.",
   "Negative skew: the tail is on the left. \\(Q_3 - Q_2 < Q_2 - Q_1\\), and usually mean < median. Symmetrical: these are about equal.",
   "Questions may give a measure of skewness, such as \\(\\dfrac{3(\\text{mean} - \\text{median})}{\\text{standard deviation}}\\) or \\(\\dfrac{Q_3 - 2Q_2 + Q_1}{Q_3 - Q_1}\\). Its sign gives the direction of skew.",
   "To compare two distributions, compare a measure of location (median or mean) and a measure of spread (IQR or standard deviation), in context.",
   "Use the median and IQR when the data are skewed or have outliers; use the mean and standard deviation for roughly symmetrical data."
  ],
  "examples": [
   {
    "q": "\\(Q_1 = 12\\), \\(Q_2 = 15\\), \\(Q_3 = 22\\). Describe the skewness.",
    "steps": [
     "\\(Q_3 - Q_2 = 7\\) and \\(Q_2 - Q_1 = 3\\).",
     "\\(Q_3 - Q_2 > Q_2 - Q_1\\), so the data are positively skewed."
    ]
   }
  ],
  "terms": [
   "skewness",
   "positive skew",
   "negative skew",
   "symmetrical",
   "location",
   "spread"
  ],
  "examiner": [
   "calculation supports the conclusion",
   "location and spread both compared",
   "comments in context",
   "suitable measures for skewed data"
  ],
  "mistake": "Stating a skew with no figures to back it up, and comparing only averages without spread.",
  "questions": [
   {
    "q": "A data set has mean 26.4, median 24 and standard deviation 6. Evaluate \\(\\dfrac{3(\\text{mean} - \\text{median})}{\\text{standard deviation}}\\) and describe the skewness.",
    "marks": 2,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{3(26.4 - 24)}{6}\\)",
     "A1: 1.2, positive skew"
    ],
    "ans": "1.2: positive skew",
    "check": {
     "v": [
      1.2
     ]
    },
    "worked": [
     "\\(\\frac{3 \\times 2.4}{6} = 1.2\\).",
     "It is positive, so the data are positively skewed."
    ]
   },
   {
    "q": "For the puzzle times, \\(Q_1 = \\frac{37}{3}\\), \\(Q_2 = \\frac{50}{3}\\) and \\(Q_3 = \\frac{125}{6}\\). Evaluate \\(\\dfrac{Q_3 - 2Q_2 + Q_1}{Q_3 - Q_1}\\) to 2 significant figures, and describe the skewness.",
    "marks": 2,
    "kind": "method",
    "ms": [
     "M1: substitutes correctly",
     "A1: −0.020: very slight negative skew (close to symmetrical)"
    ],
    "ans": "−0.020: almost symmetrical, very slightly negatively skewed",
    "check": {
     "v": [
      -0.0196078431372549
     ],
     "tol": 0.003,
     "hint": "the value to 2 s.f."
    },
    "worked": [
     "\\(Q_3 - 2Q_2 + Q_1 = \\frac{125}{6} - \\frac{200}{6} + \\frac{74}{6} = -\\frac{1}{6}\\).",
     "\\(Q_3 - Q_1 = \\frac{51}{6}\\), so the value is \\(-\\frac{1}{51} = -0.020\\).",
     "Very close to 0: the middle half of the data is almost symmetrical."
    ]
   }
  ]
 },
 "ma-s1-prob.0": {
  "title": "Venn diagrams and the addition rule",
  "notes": [
   "\\(A \\cap B\\) is A and B; \\(A \\cup B\\) is A or B (or both); \\(A'\\) is not A. Probabilities in a Venn diagram add to 1.",
   "Addition rule: \\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\).",
   "\\(P(A') = 1 - P(A)\\). \\(P(A \\cap B') = P(A) - P(A \\cap B)\\).",
   "Fill a Venn diagram from the middle outwards: the overlap of all sets first, then each pair, then each set alone, then outside.",
   "With three sets, check that all eight regions add to the total."
  ],
  "examples": [
   {
    "q": "\\(P(A) = 0.4\\), \\(P(B) = 0.5\\) and \\(P(A \\cap B) = 0.2\\). Find \\(P(A \\cup B)\\).",
    "steps": [
     "\\(P(A \\cup B) = 0.4 + 0.5 - 0.2 = 0.7\\)."
    ]
   }
  ],
  "terms": [
   "intersection",
   "union",
   "complement",
   "Venn diagram",
   "sample space"
  ],
  "examiner": [
   "regions filled from the centre",
   "probabilities total 1",
   "set notation read correctly",
   "the region asked for identified"
  ],
  "mistake": "Putting \\(P(A)\\) in the 'A only' region instead of \\(P(A) - P(A \\cap B)\\).",
  "questions": [
   {
    "q": "\\(P(A) = 0.45\\), \\(P(B) = 0.3\\) and \\(P(A \\cup B) = 0.6\\). Find \\(P(A \\cap B)\\), \\(P(A' \\cap B)\\) and \\(P(A' \\cap B')\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: \\(P(A \\cap B) = 0.15\\)",
     "B1: \\(P(A' \\cap B) = 0.15\\)",
     "B1: \\(P(A' \\cap B') = 0.4\\)"
    ],
    "ans": "0.15, 0.15 and 0.4",
    "check": {
     "v": [
      0.15,
      0.15,
      0.4
     ],
     "hint": "the three probabilities"
    },
    "worked": [
     "\\(0.6 = 0.45 + 0.3 - P(A \\cap B)\\), so \\(P(A \\cap B) = 0.15\\).",
     "\\(P(A' \\cap B) = 0.3 - 0.15 = 0.15\\).",
     "\\(P(A' \\cap B') = 1 - 0.6 = 0.4\\)."
    ]
   },
   {
    "q": "Of 50 students, 22 study French, 18 German and 15 Spanish. 6 study French and German, 5 French and Spanish, 4 German and Spanish, and 2 study all three. How many study none of these, and what is the probability that a random student studies exactly one?",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: Venn diagram from the centre (2 in all three)",
     "A1: pairs only: 4, 3, 2",
     "A1: one only: French 13, German 10, Spanish 8",
     "A1: none: 8",
     "A1: \\(\\frac{31}{50} = 0.62\\)"
    ],
    "ans": "8 study none; 0.62",
    "check": {
     "v": [
      8,
      0.62
     ],
     "hint": "the number studying none, then P(exactly one)"
    },
    "worked": [
     "All three: 2. French and German only: 4; French and Spanish only: 3; German and Spanish only: 2.",
     "French only \\(22 - 4 - 3 - 2 = 13\\); German only \\(18 - 4 - 2 - 2 = 10\\); Spanish only \\(15 - 3 - 2 - 2 = 8\\).",
     "In at least one: \\(13 + 10 + 8 + 4 + 3 + 2 + 2 = 42\\), so 8 study none.",
     "Exactly one: \\(\\frac{31}{50} = 0.62\\)."
    ]
   }
  ]
 },
 "ma-s1-prob.1": {
  "title": "Tree diagrams and conditional probability",
  "notes": [
   "On a tree diagram, multiply along the branches for 'and', and add the end results for 'or'. Branches from one point add to 1.",
   "Without replacement, the probabilities on the second set of branches change (one fewer item in total).",
   "Conditional probability: \\(P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}\\), the probability of A given that B has happened.",
   "For 'given' questions from a tree, the denominator is the total of every path where the given event happens.",
   "'At least one' is usually easiest as \\(1 - P(\\text{none})\\)."
  ],
  "examples": [
   {
    "q": "A bag has 5 red and 3 blue counters. Two are taken without replacement. Find P(both red).",
    "steps": [
     "\\(\\frac{5}{8} \\times \\frac{4}{7} = \\frac{20}{56} = \\frac{5}{14}\\)."
    ]
   }
  ],
  "terms": [
   "tree diagram",
   "conditional probability",
   "without replacement",
   "at least one",
   "given that"
  ],
  "examiner": [
   "probabilities on every branch",
   "multiplied along, added across",
   "correct denominator for 'given'",
   "exact fractions or 3 s.f."
  ],
  "mistake": "Using \\(P(A \\cap B)\\) as the answer to \\(P(A \\mid B)\\), and keeping the same denominators when sampling without replacement.",
  "questions": [
   {
    "q": "On any day, the probability of rain is 0.3. If it rains, the probability Amira is late is 0.2; if it doesn't, it is 0.05. Find the probability she is late, and the probability it rained given that she was late.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(0.3 \\times 0.2 + 0.7 \\times 0.05\\)",
     "A1: 0.095",
     "M1: \\(\\frac{0.06}{0.095}\\)",
     "A1: 0.632",
     "B1: tree diagram with all branches"
    ],
    "ans": "0.095; 0.632",
    "check": {
     "v": [
      0.095,
      0.631578947368421
     ],
     "tol": 0.003,
     "hint": "P(late), then P(rain | late)"
    },
    "worked": [
     "\\(P(\\text{late}) = 0.06 + 0.035 = 0.095\\).",
     "\\(P(\\text{rain} \\mid \\text{late}) = \\frac{0.06}{0.095} = \\frac{12}{19} = 0.632\\)."
    ]
   },
   {
    "q": "A bag holds 4 red and 6 green counters. Three are taken at random without replacement. Find the probability that exactly one is red, and the probability that at least one is red.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{4}{10} \\times \\frac{6}{9} \\times \\frac{5}{8}\\)",
     "M1: times 3 for the orders",
     "A1: \\(\\frac{1}{2}\\)",
     "A1: \\(1 - \\frac{6}{10} \\times \\frac{5}{9} \\times \\frac{4}{8} = \\frac{5}{6}\\)"
    ],
    "ans": "\\(\\frac{1}{2}\\); \\(\\frac{5}{6}\\)",
    "check": {
     "v": [
      0.5,
      0.8333333333333334
     ],
     "hint": "P(exactly one red), then P(at least one red)"
    },
    "worked": [
     "RGG: \\(\\frac{4}{10} \\times \\frac{6}{9} \\times \\frac{5}{8} = \\frac{1}{6}\\). There are 3 orders, so P(exactly one) \\(= \\frac{1}{2}\\).",
     "P(no red) \\(= \\frac{6}{10} \\times \\frac{5}{9} \\times \\frac{4}{8} = \\frac{1}{6}\\), so P(at least one) \\(= \\frac{5}{6}\\)."
    ]
   }
  ]
 },
 "ma-s1-prob.2": {
  "title": "Independent and mutually exclusive events",
  "notes": [
   "Mutually exclusive: A and B can't both happen. \\(P(A \\cap B) = 0\\), so \\(P(A \\cup B) = P(A) + P(B)\\).",
   "Independent: one happening doesn't change the probability of the other. \\(P(A \\cap B) = P(A) \\times P(B)\\), equivalently \\(P(A \\mid B) = P(A)\\).",
   "To test independence, calculate both sides of \\(P(A \\cap B) = P(A)P(B)\\) and compare, then state a conclusion.",
   "If A and B are independent, so are A and B′: \\(P(A \\cap B') = P(A)P(B')\\).",
   "Don't assume independence or exclusivity: use it only when the question says so or you have shown it."
  ],
  "examples": [
   {
    "q": "A and B are independent with \\(P(A) = 0.3\\) and \\(P(B) = 0.5\\). Find \\(P(A \\cap B)\\).",
    "steps": [
     "\\(P(A \\cap B) = 0.3 \\times 0.5 = 0.15\\)."
    ]
   }
  ],
  "terms": [
   "independent",
   "mutually exclusive",
   "multiplication rule",
   "test"
  ],
  "examiner": [
   "both sides calculated",
   "conclusion stated",
   "correct rule for each",
   "no unjustified assumption"
  ],
  "mistake": "Confusing the two ideas: mutually exclusive events with nonzero probabilities can't be independent.",
  "questions": [
   {
    "q": "\\(P(A) = 0.4\\), \\(P(B) = 0.25\\) and \\(P(A \\cup B) = 0.55\\). Find \\(P(A \\cap B)\\), show that A and B are independent, and find \\(P(A \\mid B')\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(P(A \\cap B) = 0.1\\)",
     "M1: \\(P(A)P(B) = 0.4 \\times 0.25 = 0.1\\)",
     "A1: equal, so independent",
     "M1: \\(\\frac{P(A \\cap B')}{P(B')} = \\frac{0.3}{0.75}\\)",
     "A1: 0.4"
    ],
    "ans": "0.1; independent; 0.4",
    "check": {
     "v": [
      0.1,
      0.4
     ],
     "hint": "P(A ∩ B), then P(A | B′)"
    },
    "worked": [
     "\\(P(A \\cap B) = 0.4 + 0.25 - 0.55 = 0.1\\).",
     "\\(P(A)P(B) = 0.1\\), equal to \\(P(A \\cap B)\\), so A and B are independent.",
     "\\(P(A \\mid B') = \\frac{0.4 - 0.1}{0.75} = 0.4\\), which equals \\(P(A)\\), as independence predicts."
    ]
   },
   {
    "q": "\\(P(A) = 0.3\\), \\(P(B) = x\\) and \\(P(A \\cup B) = 0.58\\). Find x if (a) A and B are independent, (b) A and B are mutually exclusive.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(0.3 + x - 0.3x = 0.58\\)",
     "A1: \\(x = 0.4\\)",
     "M1: \\(0.3 + x = 0.58\\)",
     "A1: \\(x = 0.28\\)"
    ],
    "ans": "(a) 0.4 (b) 0.28",
    "check": {
     "v": [
      0.4,
      0.28
     ],
     "hint": "x for (a), then for (b)"
    },
    "worked": [
     "(a) \\(0.3 + x - 0.3x = 0.58 \\Rightarrow 0.7x = 0.28 \\Rightarrow x = 0.4\\).",
     "(b) \\(0.3 + x = 0.58 \\Rightarrow x = 0.28\\)."
    ]
   }
  ]
 },
 "ma-s1-cor.0": {
  "title": "Correlation and the product moment correlation coefficient",
  "notes": [
   "A scatter diagram shows bivariate data. Positive correlation: y tends to increase as x increases; negative: y tends to decrease.",
   "\\(S_{xx} = \\sum x^2 - \\dfrac{(\\sum x)^2}{n}\\), \\(S_{yy} = \\sum y^2 - \\dfrac{(\\sum y)^2}{n}\\), \\(S_{xy} = \\sum xy - \\dfrac{\\sum x \\sum y}{n}\\).",
   "Product moment correlation coefficient: \\(r = \\dfrac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}\\), between −1 and 1. Close to ±1 means strong linear correlation; close to 0, little linear correlation.",
   "Interpret r in context: 'there is strong positive correlation, so students who revise longer tend to score higher'. Correlation does not show cause.",
   "Coding x or y by adding constants or multiplying by positive numbers does not change r."
  ],
  "examples": [
   {
    "q": "\\(S_{xx} = 40\\), \\(S_{yy} = 90\\) and \\(S_{xy} = 54\\). Find r.",
    "steps": [
     "\\(r = \\frac{54}{\\sqrt{40 \\times 90}} = \\frac{54}{60} = 0.9\\)."
    ]
   }
  ],
  "terms": [
   "bivariate",
   "scatter diagram",
   "correlation",
   "product moment correlation coefficient",
   "Sxy"
  ],
  "examiner": [
   "summary formulas written out",
   "r to 3 s.f.",
   "interpretation in context",
   "coding leaves r unchanged"
  ],
  "mistake": "Describing r ('strong positive') without saying what it means in the context, and claiming correlation proves cause.",
  "questions": [
   {
    "q": "For 8 pairs of data: \\(\\sum x = 48\\), \\(\\sum y = 160\\), \\(\\sum x^2 = 330\\), \\(\\sum y^2 = 3426\\), \\(\\sum xy = 1020\\). Find \\(S_{xx}\\), \\(S_{yy}\\), \\(S_{xy}\\) and the product moment correlation coefficient.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(S_{xx} = 42\\)",
     "B1: \\(S_{yy} = 226\\)",
     "B1: \\(S_{xy} = 60\\)",
     "M1: \\(r = \\frac{60}{\\sqrt{42 \\times 226}}\\)",
     "A1: \\(r = 0.616\\)"
    ],
    "ans": "\\(S_{xx} = 42\\), \\(S_{yy} = 226\\), \\(S_{xy} = 60\\), \\(r = 0.616\\)",
    "check": {
     "v": [
      42,
      226,
      60,
      0.6158463695989178
     ],
     "tol": 0.003,
     "hint": "Sxx, Syy, Sxy and r"
    },
    "worked": [
     "\\(S_{xx} = 330 - \\frac{48^2}{8} = 42\\). \\(S_{yy} = 3426 - \\frac{160^2}{8} = 226\\).",
     "\\(S_{xy} = 1020 - \\frac{48 \\times 160}{8} = 60\\).",
     "\\(r = \\frac{60}{\\sqrt{9492}} = 0.616\\)."
    ]
   },
   {
    "q": "Each x value in the previous question is multiplied by 3 and then 2 is added. Find the new value of r and the new \\(S_{xx}\\).",
    "marks": 2,
    "kind": "method",
    "ms": [
     "B1: r unchanged, 0.616",
     "B1: \\(S_{xx}\\) becomes \\(9 \\times 42 = 378\\)"
    ],
    "ans": "\\(r = 0.616\\); \\(S_{xx} = 378\\)",
    "check": {
     "v": [
      0.6158463695989178,
      378
     ],
     "tol": 0.003,
     "hint": "r, then the new Sxx"
    },
    "worked": [
     "Coding with a positive scale doesn't change r: still 0.616.",
     "Multiplying by 3 multiplies every deviation by 3 and \\(S_{xx}\\) by 9: 378. Adding 2 has no effect on it."
    ]
   }
  ]
 },
 "ma-s1-cor.1": {
  "title": "Least squares regression",
  "notes": [
   "The regression line of y on x is \\(y = a + bx\\), with \\(b = \\dfrac{S_{xy}}{S_{xx}}\\) and \\(a = \\bar{y} - b\\bar{x}\\). It passes through \\((\\bar{x}, \\bar{y})\\).",
   "x is the explanatory (independent) variable and y the response (dependent) variable.",
   "Interpret b in context: 'each extra hour of revision adds about 1.4 marks'. Interpret a only if \\(x = 0\\) makes sense.",
   "Predictions inside the range of the data (interpolation) are reasonable; outside it (extrapolation) they may be unreliable.",
   "With coded data, find the coded line, then substitute the coding formulas and rearrange to get y in terms of x."
  ],
  "examples": [
   {
    "q": "\\(S_{xy} = 60\\), \\(S_{xx} = 42\\), \\(\\bar{x} = 6\\) and \\(\\bar{y} = 20\\). Find the regression line of y on x.",
    "steps": [
     "\\(b = \\frac{60}{42} = 1.43\\).",
     "\\(a = 20 - 1.43 \\times 6 = 11.4\\), so \\(y = 11.4 + 1.43x\\)."
    ]
   }
  ],
  "terms": [
   "regression line",
   "explanatory variable",
   "response variable",
   "interpolation",
   "extrapolation",
   "least squares"
  ],
  "examiner": [
   "b before a",
   "a from the means",
   "gradient interpreted in context",
   "extrapolation flagged"
  ],
  "mistake": "Finding a with rounded b (lose accuracy), and making predictions far outside the data without a warning.",
  "questions": [
   {
    "q": "Using the data from the previous lesson (\\(n = 8\\), \\(\\sum x = 48\\), \\(\\sum y = 160\\), \\(S_{xx} = 42\\), \\(S_{xy} = 60\\)), find the regression line of y on x and use it to estimate y when \\(x = 7\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(b = \\frac{60}{42}\\)",
     "M1: \\(a = 20 - b(6)\\)",
     "A1: \\(y = 11.4 + 1.43x\\)",
     "A1: 21.4"
    ],
    "ans": "\\(y = 11.4 + 1.43x\\); about 21.4",
    "check": {
     "v": [
      11.428571428571429,
      1.4285714285714286,
      21.428571428571427
     ],
     "tol": 0.003,
     "hint": "a, b, then the estimate"
    },
    "worked": [
     "\\(b = \\frac{60}{42} = 1.4286\\); \\(\\bar{x} = 6\\), \\(\\bar{y} = 20\\).",
     "\\(a = 20 - 1.4286 \\times 6 = 11.43\\).",
     "At \\(x = 7\\): \\(11.43 + 10.0 = 21.4\\)."
    ]
   },
   {
    "q": "Coded data give the regression line \\(q = 2.4 + 0.8p\\), where \\(p = \\dfrac{x - 20}{5}\\) and \\(q = \\dfrac{y}{10}\\). Find the regression line of y on x in the form \\(y = a + bx\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{y}{10} = 2.4 + 0.8 \\times \\frac{x - 20}{5}\\)",
     "M1: multiplies out",
     "A1: \\(y = -8 + 1.6x\\)"
    ],
    "ans": "\\(y = 1.6x - 8\\)",
    "check": {
     "v": [
      -8,
      1.6
     ],
     "hint": "a, then b"
    },
    "worked": [
     "\\(\\frac{y}{10} = 2.4 + 0.16(x - 20)\\).",
     "\\(y = 24 + 1.6(x - 20) = 1.6x - 8\\)."
    ]
   }
  ]
 },
 "ma-s1-drv.0": {
  "title": "Discrete random variables and their distributions",
  "notes": [
   "A discrete random variable X takes particular values with given probabilities. The probabilities add to 1: \\(\\sum P(X = x) = 1\\).",
   "A probability function can be a table or a formula, such as \\(P(X = x) = kx\\) for \\(x = 1, 2, 3, 4\\). Use the total of 1 to find k.",
   "The cumulative distribution function is \\(F(x) = P(X \\leq x)\\). It increases to 1. \\(P(X = x) = F(x) - F(x - 1)\\) for whole-number values.",
   "For a value between those X can take, \\(F(1.5) = P(X \\leq 1.5) = P(X \\leq 1)\\).",
   "Be careful with inequalities: \\(P(X < 3) = P(X \\leq 2)\\) for whole numbers, and \\(P(X \\geq 2) = 1 - P(X \\leq 1)\\)."
  ],
  "examples": [
   {
    "q": "\\(P(X = x) = kx\\) for \\(x = 1, 2, 3, 4\\). Find k.",
    "steps": [
     "\\(k(1 + 2 + 3 + 4) = 1\\).",
     "\\(10k = 1\\), so \\(k = 0.1\\)."
    ]
   }
  ],
  "terms": [
   "random variable",
   "probability function",
   "cumulative distribution function",
   "discrete"
  ],
  "examiner": [
   "sum of probabilities equals 1",
   "F(x) read as P(X ≤ x)",
   "strict and non-strict inequalities handled",
   "exact values"
  ],
  "mistake": "Treating \\(F(x)\\) as \\(P(X = x)\\), and mixing up \\(P(X < 3)\\) with \\(P(X \\leq 3)\\).",
  "questions": [
   {
    "q": "X has probability function \\(P(X = x) = k(x + 1)\\) for \\(x = 0, 1, 2, 3\\). Find k, \\(P(X \\geq 2)\\) and \\(F(1.5)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(k(1 + 2 + 3 + 4) = 1\\)",
     "A1: \\(k = 0.1\\)",
     "A1: \\(P(X \\geq 2) = 0.3 + 0.4 = 0.7\\)",
     "A1: \\(F(1.5) = P(X \\leq 1) = 0.3\\)"
    ],
    "ans": "\\(k = 0.1\\); 0.7; 0.3",
    "check": {
     "v": [
      0.1,
      0.7,
      0.3
     ],
     "hint": "k, P(X ≥ 2), then F(1.5)"
    },
    "worked": [
     "\\(10k = 1\\), so \\(k = 0.1\\). Probabilities: 0.1, 0.2, 0.3, 0.4.",
     "\\(P(X \\geq 2) = 0.3 + 0.4 = 0.7\\).",
     "\\(F(1.5) = P(X \\leq 1) = 0.1 + 0.2 = 0.3\\)."
    ]
   },
   {
    "q": "X takes the values 1, 2 and 3, with cumulative distribution function \\(F(x) = \\dfrac{(x + k)^2}{16}\\). Find k and \\(P(X = 2)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(F(3) = 1\\)",
     "A1: \\(k = 1\\) (k = −7 gives negative probabilities, so reject)",
     "M1: \\(F(2) - F(1)\\)",
     "A1: \\(\\frac{5}{16}\\)"
    ],
    "ans": "\\(k = 1\\); \\(P(X = 2) = \\frac{5}{16}\\)",
    "check": {
     "v": [
      1,
      0.3125
     ],
     "hint": "k, then P(X = 2)"
    },
    "worked": [
     "\\((3 + k)^2 = 16\\), so \\(k = 1\\) or \\(k = -7\\). With \\(k = -7\\), \\(F(2) = \\frac{25}{16} > 1\\), impossible, so \\(k = 1\\).",
     "\\(P(X = 2) = \\frac{9}{16} - \\frac{4}{16} = \\frac{5}{16}\\)."
    ]
   }
  ]
 },
 "ma-s1-drv.1": {
  "title": "Mean and variance of a discrete random variable",
  "notes": [
   "\\(E(X) = \\sum xP(X = x)\\), the mean in the long run.",
   "\\(E(X^2) = \\sum x^2P(X = x)\\), and \\(\\text{Var}(X) = E(X^2) - [E(X)]^2\\).",
   "For constants a and b: \\(E(aX + b) = aE(X) + b\\) and \\(\\text{Var}(aX + b) = a^2\\text{Var}(X)\\). Adding b doesn't change the variance; a negative a still gives \\(+a^2\\).",
   "\\(E(g(X)) = \\sum g(x)P(X = x)\\) for any function g, such as \\(E\\left(\\frac{1}{X}\\right)\\).",
   "If a distribution is symmetrical, E(X) is the middle value."
  ],
  "examples": [
   {
    "q": "X takes the values 1, 2, 3 with probabilities 0.2, 0.5, 0.3. Find E(X) and Var(X).",
    "steps": [
     "\\(E(X) = 0.2 + 1.0 + 0.9 = 2.1\\).",
     "\\(E(X^2) = 0.2 + 2.0 + 2.7 = 4.9\\), so \\(\\text{Var}(X) = 4.9 - 4.41 = 0.49\\)."
    ]
   }
  ],
  "terms": [
   "expectation",
   "variance",
   "linear transformation",
   "E(X²)"
  ],
  "examiner": [
   "E(X²) before the variance",
   "squares the a in Var(aX + b)",
   "b ignored for variance",
   "working shown for 'show that'"
  ],
  "mistake": "Writing \\(\\text{Var}(3 - 2X) = -2\\text{Var}(X)\\) or \\(4\\text{Var}(X) + 3\\), and using \\(E(X)^2\\) for \\(E(X^2)\\).",
  "questions": [
   {
    "q": "X takes the values 0, 1, 2, 3 with probabilities 0.1, 0.2, 0.3, 0.4. Find E(X) and Var(X). Hence find E(Y) and Var(Y), where \\(Y = 3 - 2X\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(E(X) = 2\\)",
     "M1: \\(E(X^2) = 0.2 + 1.2 + 3.6 = 5\\)",
     "A1: \\(\\text{Var}(X) = 1\\)",
     "B1: \\(E(Y) = 3 - 4 = -1\\)",
     "B1: \\(\\text{Var}(Y) = 4 \\times 1 = 4\\)"
    ],
    "ans": "\\(E(X) = 2\\), \\(\\text{Var}(X) = 1\\), \\(E(Y) = -1\\), \\(\\text{Var}(Y) = 4\\)",
    "check": {
     "v": [
      2,
      1,
      -1,
      4
     ],
     "hint": "E(X), Var(X), E(Y), Var(Y)"
    },
    "worked": [
     "\\(E(X) = 0 + 0.2 + 0.6 + 1.2 = 2\\).",
     "\\(E(X^2) = 0 + 0.2 + 1.2 + 3.6 = 5\\), so \\(\\text{Var}(X) = 5 - 4 = 1\\).",
     "\\(E(Y) = 3 - 2(2) = -1\\) and \\(\\text{Var}(Y) = (-2)^2 \\times 1 = 4\\)."
    ]
   },
   {
    "q": "\\(E(X) = 4\\) and \\(\\text{Var}(X) = 2.5\\). Find \\(E(X^2)\\) and \\(\\text{Var}(5 - 3X)\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(E(X^2) = \\text{Var}(X) + [E(X)]^2\\)",
     "A1: 18.5",
     "B1: \\(9 \\times 2.5 = 22.5\\)"
    ],
    "ans": "18.5; 22.5",
    "check": {
     "v": [
      18.5,
      22.5
     ],
     "hint": "E(X²), then the variance"
    },
    "worked": [
     "\\(E(X^2) = 2.5 + 16 = 18.5\\).",
     "\\(\\text{Var}(5 - 3X) = 9\\text{Var}(X) = 22.5\\)."
    ]
   }
  ]
 },
 "ma-s1-drv.2": {
  "title": "The discrete uniform distribution",
  "notes": [
   "A discrete uniform distribution gives every value the same probability. If X takes the values 1, 2, …, n: \\(P(X = x) = \\frac{1}{n}\\).",
   "For values 1 to n: \\(E(X) = \\dfrac{n + 1}{2}\\) and \\(\\text{Var}(X) = \\dfrac{n^2 - 1}{12}\\).",
   "For other equally spaced values, use a linear transformation, or work from the definitions \\(E(X) = \\sum xP(X = x)\\) directly.",
   "A fair die, a fair spinner or picking a numbered ticket at random are uniform models.",
   "For two independent spins, list the outcomes in a sample-space table and count."
  ],
  "examples": [
   {
    "q": "Find the mean and variance of the score on a fair six-sided die.",
    "steps": [
     "\\(E(X) = \\frac{6 + 1}{2} = 3.5\\).",
     "\\(\\text{Var}(X) = \\frac{36 - 1}{12} = \\frac{35}{12} \\approx 2.92\\)."
    ]
   }
  ],
  "terms": [
   "discrete uniform",
   "equally likely",
   "sample space"
  ],
  "examiner": [
   "formulas used for values 1 to n only",
   "sample-space table for two trials",
   "exact fractions"
  ],
  "mistake": "Using \\(\\frac{n + 1}{2}\\) for values that don't start at 1 or aren't 1 apart.",
  "questions": [
   {
    "q": "X has a discrete uniform distribution on 1, 2, …, n, and \\(E(X) = 8\\). Find n and Var(X).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{n + 1}{2} = 8\\)",
     "A1: \\(n = 15\\)",
     "A1: \\(\\text{Var}(X) = \\frac{224}{12} = 18.7\\)"
    ],
    "ans": "\\(n = 15\\); \\(\\frac{56}{3} \\approx 18.7\\)",
    "check": {
     "v": [
      15,
      18.666666666666668
     ],
     "tol": 0.003,
     "hint": "n, then the variance"
    },
    "worked": [
     "\\(n + 1 = 16\\), so \\(n = 15\\).",
     "\\(\\text{Var}(X) = \\frac{15^2 - 1}{12} = \\frac{224}{12} = 18.7\\)."
    ]
   },
   {
    "q": "A fair spinner shows 1, 2, 3, 4 or 5. It is spun twice. Find the probability that the total is 6, and the probability that the product is even.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: 25 equally likely outcomes",
     "A1: total 6: 5 outcomes, \\(\\frac{5}{25} = 0.2\\)",
     "M1: product odd only if both odd: \\(\\left(\\frac{3}{5}\\right)^2\\)",
     "A1: \\(1 - 0.36 = 0.64\\)"
    ],
    "ans": "0.2; 0.64",
    "check": {
     "v": [
      0.2,
      0.64
     ],
     "hint": "P(total 6), then P(product even)"
    },
    "worked": [
     "Total 6: (1,5), (2,4), (3,3), (4,2), (5,1): 5 of 25, so 0.2.",
     "The product is odd only if both scores are odd: \\(\\frac{3}{5} \\times \\frac{3}{5} = 0.36\\).",
     "P(even product) \\(= 1 - 0.36 = 0.64\\)."
    ]
   }
  ]
 },
 "ma-s1-nor.0": {
  "title": "Normal distribution probabilities",
  "notes": [
   "\\(X \\sim N(\\mu, \\sigma^2)\\) is a continuous, symmetrical, bell-shaped distribution centred on μ. About 68% of values lie within 1σ of the mean and 95% within 2σ.",
   "Standardise: \\(Z = \\dfrac{X - \\mu}{\\sigma}\\), where \\(Z \\sim N(0, 1)\\). Then use the tables: \\(P(Z < z) = \\Phi(z)\\).",
   "Use symmetry: \\(P(Z > z) = 1 - \\Phi(z)\\) and \\(\\Phi(-z) = 1 - \\Phi(z)\\).",
   "For a range, \\(P(a < X < b) = \\Phi(z_b) - \\Phi(z_a)\\). A sketch with the shaded area stops most sign mistakes.",
   "For a continuous distribution, \\(P(X < a) = P(X \\leq a)\\).",
   "The variance is \\(\\sigma^2\\): in \\(N(30, 25)\\), \\(\\sigma = 5\\)."
  ],
  "examples": [
   {
    "q": "\\(X \\sim N(50, 4^2)\\). Find \\(P(X < 56)\\).",
    "steps": [
     "\\(z = \\frac{56 - 50}{4} = 1.5\\).",
     "\\(P(X < 56) = \\Phi(1.5) = 0.9332\\)."
    ]
   }
  ],
  "terms": [
   "Normal distribution",
   "standardise",
   "z-value",
   "Φ",
   "symmetry"
  ],
  "examiner": [
   "standardising shown",
   "sketch with the shaded area",
   "symmetry used correctly",
   "4 d.p. from tables or 3 s.f."
  ],
  "mistake": "Dividing by the variance instead of the standard deviation, and forgetting \\(1 - \\Phi(z)\\) for 'greater than'.",
  "questions": [
   {
    "q": "\\(X \\sim N(30, 5^2)\\). Find \\(P(X > 38)\\) and \\(P(25 < X < 35)\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(z = \\frac{38 - 30}{5} = 1.6\\)",
     "A1: \\(1 - 0.9452 = 0.0548\\)",
     "M1: \\(\\Phi(1) - \\Phi(-1)\\)",
     "A1: 0.6826"
    ],
    "ans": "0.0548; 0.6826",
    "check": {
     "v": [
      0.0548,
      0.6826
     ],
     "tol": 0.003,
     "hint": "the two probabilities"
    },
    "worked": [
     "\\(P(X > 38) = P(Z > 1.6) = 1 - 0.9452 = 0.0548\\).",
     "\\(P(25 < X < 35) = P(-1 < Z < 1) = 2(0.8413) - 1 = 0.6826\\)."
    ]
   },
   {
    "q": "The masses of bags of flour are \\(N(500, 8^2)\\) grams. Find the probability that a bag weighs less than 490 g, and the probability that it weighs between 490 g and 510 g.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(z = -1.25\\)",
     "A1: \\(1 - 0.8944 = 0.1056\\)",
     "M1: \\(\\Phi(1.25) - \\Phi(-1.25)\\)",
     "A1: 0.7888"
    ],
    "ans": "0.1056; 0.789",
    "check": {
     "v": [
      0.1056,
      0.7887
     ],
     "tol": 0.003,
     "hint": "the two probabilities"
    },
    "worked": [
     "\\(P(X < 490) = P(Z < -1.25) = 1 - \\Phi(1.25) = 1 - 0.8944 = 0.1056\\).",
     "By symmetry, \\(P(490 < X < 510) = 1 - 2(0.1056) = 0.7888\\)."
    ]
   }
  ]
 },
 "ma-s1-nor.1": {
  "title": "Working backwards with the Normal distribution",
  "notes": [
   "To find a value from a probability, find z from the percentage points table (or the tables backwards), then \\(x = \\mu + z\\sigma\\).",
   "Draw a sketch: if the area to the left is less than 0.5, z is negative.",
   "Useful z-values: \\(P(Z < 1.2816) = 0.9\\), \\(P(Z < 1.6449) = 0.95\\), \\(P(Z < 1.9600) = 0.975\\), \\(P(Z < 0.8416) = 0.8\\).",
   "Unknown σ: write \\(\\frac{x - \\mu}{\\sigma} = z\\) and solve. Unknown μ and σ: write two such equations and solve them simultaneously.",
   "Use the 4 d.p. z-values from the percentage points table, not rounded ones."
  ],
  "examples": [
   {
    "q": "\\(X \\sim N(100, 15^2)\\). Find a such that \\(P(X < a) = 0.9\\).",
    "steps": [
     "\\(z = 1.2816\\).",
     "\\(a = 100 + 1.2816 \\times 15 = 119.2\\)."
    ]
   }
  ],
  "terms": [
   "percentage points",
   "inverse Normal",
   "simultaneous equations",
   "z-value"
  ],
  "examiner": [
   "z from the percentage points table",
   "sign of z matches the sketch",
   "two equations for μ and σ",
   "answers to 3 s.f."
  ],
  "mistake": "Using a positive z when the value is below the mean, and putting a probability into the standardising equation instead of a z-value.",
  "questions": [
   {
    "q": "\\(X \\sim N(\\mu, \\sigma^2)\\). \\(P(X > 52) = 0.2\\) and \\(P(X < 40) = 0.1\\). Find μ and σ.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{52 - \\mu}{\\sigma} = 0.8416\\)",
     "M1: \\(\\frac{40 - \\mu}{\\sigma} = -1.2816\\)",
     "M1: solves simultaneously",
     "A1: \\(\\sigma = 5.65\\)",
     "A1: \\(\\mu = 47.2\\)"
    ],
    "ans": "\\(\\mu = 47.2\\), \\(\\sigma = 5.65\\)",
    "check": {
     "v": [
      47.24,
      5.652
     ],
     "tol": 0.003,
     "hint": "μ, then σ"
    },
    "worked": [
     "\\(52 - \\mu = 0.8416\\sigma\\) and \\(40 - \\mu = -1.2816\\sigma\\).",
     "Subtracting: \\(12 = 2.1232\\sigma\\), so \\(\\sigma = 5.65\\).",
     "\\(\\mu = 52 - 0.8416 \\times 5.652 = 47.2\\)."
    ]
   },
   {
    "q": "Heights of adults are modelled as \\(N(165, \\sigma^2)\\) cm. 15% of adults are taller than 175 cm. Find σ.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(P(Z < z) = 0.85\\), so \\(z = 1.0364\\)",
     "M1: \\(\\frac{175 - 165}{\\sigma} = 1.0364\\)",
     "A1: \\(\\sigma = 9.65\\)"
    ],
    "ans": "9.65 cm",
    "check": {
     "v": [
      9.649
     ],
     "tol": 0.003,
     "hint": "σ"
    },
    "worked": [
     "\\(P(X > 175) = 0.15\\), so \\(P(Z < z) = 0.85\\) and \\(z = 1.0364\\).",
     "\\(\\frac{10}{\\sigma} = 1.0364\\), so \\(\\sigma = 9.65\\) cm."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "ma-s1-mod.0": [
  "Which is continuous data?",
  [
   "The masses of parcels",
   "The number of goals scored",
   "Shoe sizes",
   "Favourite colours"
  ],
  0,
  "Mass is measured and can take any value in a range. Goals and shoe sizes are discrete; colours are qualitative."
 ],
 "ma-s1-data.0": [
  "In a histogram, what is proportional to the frequency?",
  [
   "The area of the bar",
   "The height of the bar",
   "The width of the bar",
   "The frequency density"
  ],
  0,
  "Area = width × frequency density = frequency (or proportional to it)."
 ],
 "ma-s1-data.1": [
  "\\(Q_1 = 20\\) and \\(Q_3 = 30\\). Using \\(1.5 \\times \\text{IQR}\\), which value is an outlier?",
  [
   "46",
   "44",
   "6",
   "10"
  ],
  0,
  "IQR = 10. Limits: \\(20 - 15 = 5\\) and \\(30 + 15 = 45\\). Only 46 is outside them."
 ],
 "ma-s1-data.2": [
  "Every value in a data set is increased by 5. What happens to the standard deviation?",
  [
   "It stays the same",
   "It increases by 5",
   "It is multiplied by 5",
   "It increases by 25"
  ],
  0,
  "Adding a constant moves every value equally, so the spread doesn't change."
 ],
 "ma-s1-data.3": [
  "For a positively skewed distribution, which is usually true?",
  [
   "Mean > median",
   "Mean < median",
   "Mean = median",
   "\\(Q_2 - Q_1 > Q_3 - Q_2\\)"
  ],
  0,
  "The long right-hand tail pulls the mean up above the median."
 ],
 "ma-s1-prob.0": [
  "Which is \\(P(A \\cup B)\\)?",
  [
   "\\(P(A) + P(B) - P(A \\cap B)\\)",
   "\\(P(A) + P(B)\\)",
   "\\(P(A) \\times P(B)\\)",
   "\\(1 - P(A \\cap B)\\)"
  ],
  0,
  "Adding \\(P(A)\\) and \\(P(B)\\) counts the overlap twice, so subtract it once."
 ],
 "ma-s1-prob.1": [
  "What is \\(P(A \\mid B)\\)?",
  [
   "\\(\\frac{P(A \\cap B)}{P(B)}\\)",
   "\\(\\frac{P(A \\cap B)}{P(A)}\\)",
   "\\(P(A) \\times P(B)\\)",
   "\\(P(A \\cap B)\\)"
  ],
  0,
  "Given B, the sample space shrinks to B, so divide by \\(P(B)\\)."
 ],
 "ma-s1-prob.2": [
  "A and B are mutually exclusive. What is \\(P(A \\cap B)\\)?",
  [
   "0",
   "\\(P(A)P(B)\\)",
   "1",
   "\\(P(A) + P(B)\\)"
  ],
  0,
  "They can't happen together, so the probability of both is 0."
 ],
 "ma-s1-cor.0": [
  "Data are coded by \\(u = \\frac{x - 100}{5}\\). What happens to r?",
  [
   "It is unchanged",
   "It is divided by 5",
   "It decreases by 100",
   "It changes sign"
  ],
  0,
  "r measures how closely the points fit a line. Shifting and scaling by a positive number doesn't change that."
 ],
 "ma-s1-cor.1": [
  "A regression line is fitted for x between 10 and 50. Which prediction is least reliable?",
  [
   "At \\(x = 90\\)",
   "At \\(x = 30\\)",
   "At \\(x = 12\\)",
   "At \\(x = 48\\)"
  ],
  0,
  "90 is far outside the data range: extrapolation assumes the pattern continues, which may not be true."
 ],
 "ma-s1-drv.0": [
  "What does \\(F(3)\\) mean for a discrete random variable X?",
  [
   "\\(P(X \\leq 3)\\)",
   "\\(P(X = 3)\\)",
   "\\(P(X < 3)\\)",
   "\\(P(X \\geq 3)\\)"
  ],
  0,
  "The cumulative distribution function adds up the probabilities up to and including 3."
 ],
 "ma-s1-drv.1": [
  "What is \\(\\text{Var}(X + 5)\\)?",
  [
   "\\(\\text{Var}(X)\\)",
   "\\(\\text{Var}(X) + 5\\)",
   "\\(\\text{Var}(X) + 25\\)",
   "\\(5\\text{Var}(X)\\)"
  ],
  0,
  "Adding a constant shifts every value but doesn't change the spread."
 ],
 "ma-s1-drv.2": [
  "X is uniform on 1, 2, …, 10. What is E(X)?",
  [
   "5.5",
   "5",
   "10",
   "1"
  ],
  0,
  "\\(E(X) = \\frac{n + 1}{2} = \\frac{11}{2} = 5.5\\)."
 ],
 "ma-s1-nor.0": [
  "\\(Z \\sim N(0, 1)\\). Which equals \\(P(Z < -1)\\)?",
  [
   "\\(1 - \\Phi(1)\\)",
   "\\(\\Phi(1)\\)",
   "\\(-\\Phi(1)\\)",
   "\\(\\Phi(1) - 1\\)"
  ],
  0,
  "By symmetry, the area left of −1 equals the area right of 1, which is \\(1 - \\Phi(1)\\)."
 ],
 "ma-s1-nor.1": [
  "\\(P(Z < z) = 0.95\\). What is z?",
  [
   "1.6449",
   "1.9600",
   "0.8289",
   "−1.6449"
  ],
  0,
  "From the percentage points table, 5% in the upper tail is \\(z = 1.6449\\). 1.96 is for 2.5%."
 ]
});
