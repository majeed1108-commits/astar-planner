/* TEACH: full teaching lessons for Mathematics P1 (WMA11), Algebra and functions.
   Generated from the lesson sources by build.py; see js/teach.js for the format.
   AI-written for this app, checked against the Pearson IAL specification and the WMA11
   mark schemes, with every worked answer recomputed independently (verify.py).
   Not copied from Pearson papers and not reviewed by a teacher. */
window.TEACH = Object.assign(window.TEACH || {}, {
 "ma-p1-alg.0": {
  "mins": 25,
  "goal": "simplify any expression with powers, including negative and fractional ones, rewrite roots and fractions as single powers of \\(x\\) (you'll need this for calculus), and solve equations where the unknown is in the power.",
  "know": [
   "Times tables, and the squares and cubes of small numbers: \\(2^3 = 8\\), \\(3^3 = 27\\), \\(4^3 = 64\\), \\(5^3 = 125\\).",
   "How to multiply and divide fractions.",
   "How to factorise a simple quadratic such as \\(y^2 - 6y + 8\\) (only for Part 5)."
  ],
  "parts": [
   {
    "h": "What a power really means",
    "b": [
     {
      "t": "p",
      "x": "A power is shorthand for repeated multiplication. \\(2^5\\) means five 2s multiplied together: \\(2 \\times 2 \\times 2 \\times 2 \\times 2 = 32\\). The 2 is the **base** and the 5 is the **index** (or power)."
     },
     {
      "t": "p",
      "x": "Every law of indices comes from one idea: **count the factors**. Look at \\(a^3 \\times a^2\\). That is \\((a \\times a \\times a) \\times (a \\times a)\\), which is five \\(a\\)s multiplied together, so it is \\(a^5\\). You added the powers because you were counting how many \\(a\\)s there are."
     },
     {
      "t": "p",
      "x": "Dividing cancels factors: \\(\\dfrac{a^5}{a^2} = \\dfrac{a \\times a \\times a \\times a \\times a}{a \\times a} = a^3\\). Two \\(a\\)s cancel, so you subtract the powers. And \\((a^2)^3\\) is \\(a^2 \\times a^2 \\times a^2\\): three lots of two \\(a\\)s, so \\(a^6\\). You multiply the powers."
     },
     {
      "t": "key",
      "x": [
       "Multiply, add the powers: \\(a^m \\times a^n = a^{m+n}\\)",
       "Divide, subtract the powers: \\(a^m \\div a^n = a^{m-n}\\)",
       "Power of a power, multiply: \\((a^m)^n = a^{mn}\\)",
       "A power applies to everything in the bracket: \\((ab)^n = a^n b^n\\)"
      ],
      "h": "The three laws (plus one)"
     },
     {
      "t": "p",
      "x": "The last law says a power applies to **everything** inside the bracket, numbers included. \\((2x^3)^2 = 2^2 \\times (x^3)^2 = 4x^6\\)."
     },
     {
      "t": "mis",
      "w": "\\((2x^3)^2 = 2x^6\\)",
      "r": "\\((2x^3)^2 = 4x^6\\)",
      "why": "The square applies to the 2 as well. Write the bracket out twice if you're unsure: \\(2x^3 \\times 2x^3 = 4x^6\\)."
     },
     {
      "t": "chk",
      "q": "Simplify \\(\\dfrac{6x^7}{2x^3}\\).",
      "o": [
       "\\(3x^4\\)",
       "\\(4x^4\\)",
       "\\(3x^{10}\\)",
       "\\(3x^{\\frac{7}{3}}\\)"
      ],
      "c": 0,
      "why": "Numbers and powers are handled separately: \\(6 \\div 2 = 3\\), and \\(x^7 \\div x^3 = x^{7-3} = x^4\\). Option B subtracted the numbers; option C added the powers."
     }
    ]
   },
   {
    "h": "Zero and negative powers",
    "b": [
     {
      "t": "p",
      "x": "What could \\(2^0\\) or \\(2^{-1}\\) mean? You can't multiply 2 by itself \\(-1\\) times. Instead, follow the pattern. Each time the power goes down by 1, you divide by 2:"
     },
     {
      "t": "table",
      "head": [
       "\\(2^3\\)",
       "\\(2^2\\)",
       "\\(2^1\\)",
       "\\(2^0\\)",
       "\\(2^{-1}\\)",
       "\\(2^{-2}\\)",
       "\\(2^{-3}\\)"
      ],
      "rows": [
       [
        "8",
        "4",
        "2",
        "1",
        "\\(\\frac{1}{2}\\)",
        "\\(\\frac{1}{4}\\)",
        "\\(\\frac{1}{8}\\)"
       ]
      ]
     },
     {
      "t": "p",
      "x": "So \\(2^0 = 1\\), and a negative power is a reciprocal (one over the number). The division law agrees: \\(\\dfrac{a^3}{a^3} = a^{3-3} = a^0\\), and anything divided by itself is 1."
     },
     {
      "t": "key",
      "x": "\\(a^0 = 1\\) and \\(a^{-n} = \\dfrac{1}{a^n}\\). A negative power means **one over**, not a negative answer."
     },
     {
      "t": "mis",
      "w": "\\(2^{-3} = -8\\)",
      "r": "\\(2^{-3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}\\)",
      "why": "The minus sign in a power never makes the answer negative. It flips the number into a fraction."
     },
     {
      "t": "chk",
      "q": "Find the exact value of \\(5^{-2}\\).",
      "v": [
       0.04
      ],
      "a": "\\(\\frac{1}{25}\\)",
      "why": "\\(5^{-2} = \\dfrac{1}{5^2} = \\dfrac{1}{25}\\).",
      "hint": "a fraction or decimal",
      "tol": 0.0001
     },
     {
      "t": "p",
      "x": "Watch where the negative power sits. In \\(3x^{-2}\\) only the \\(x\\) is raised to \\(-2\\), so \\(3x^{-2} = \\dfrac{3}{x^2}\\). Going the other way, \\(\\dfrac{1}{2x^3} = \\dfrac{1}{2} x^{-3}\\), not \\(2x^{-3}\\)."
     }
    ]
   },
   {
    "h": "Fractional powers are roots",
    "b": [
     {
      "t": "p",
      "x": "What should \\(9^{\\frac{1}{2}}\\) be? Use the multiplication law: \\(9^{\\frac{1}{2}} \\times 9^{\\frac{1}{2}} = 9^{\\frac{1}{2} + \\frac{1}{2}} = 9^1 = 9\\). So \\(9^{\\frac{1}{2}}\\) is the number that multiplies by itself to give 9. That's the square root: \\(9^{\\frac{1}{2}} = 3\\). In the same way \\(8^{\\frac{1}{3}}\\) is the cube root of 8, which is 2."
     },
     {
      "t": "p",
      "x": "A power such as \\(\\frac{2}{3}\\) does two jobs. The bottom (3) is a root and the top (2) is a power: \\(a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m\\)."
     },
     {
      "t": "key",
      "x": "\\(a^{\\frac{1}{n}} = \\sqrt[n]{a}\\) and \\(a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m\\). Take the **root first**, so the numbers stay small."
     },
     {
      "t": "ex",
      "lvl": "Foundation",
      "q": "Evaluate \\(16^{\\frac{3}{4}}\\) and \\(8^{-\\frac{2}{3}}\\).",
      "s": [
       "\\(16^{\\frac{3}{4}}\\): the 4 means fourth root. \\(\\sqrt[4]{16} = 2\\), because \\(2^4 = 16\\).",
       "Then the 3 means cube it: \\(2^3 = 8\\). So \\(16^{\\frac{3}{4}} = 8\\).",
       "\\(8^{-\\frac{2}{3}}\\): deal with the minus sign last. Cube root first: \\(\\sqrt[3]{8} = 2\\). Square it: \\(2^2 = 4\\).",
       "The negative power means one over: \\(8^{-\\frac{2}{3}} = \\dfrac{1}{4}\\)."
      ],
      "a": "\\(16^{\\frac{3}{4}} = 8\\) and \\(8^{-\\frac{2}{3}} = \\frac{1}{4}\\)"
     },
     {
      "t": "chk",
      "q": "What is \\(9^{-\\frac{1}{2}}\\)?",
      "o": [
       "\\(-3\\)",
       "\\(\\frac{1}{3}\\)",
       "\\(-\\frac{1}{3}\\)",
       "\\(\\frac{1}{81}\\)"
      ],
      "c": 1,
      "why": "Square root of 9 is 3, and the negative power makes it one over: \\(\\frac{1}{3}\\). Option A treats the minus as a negative answer; option D squares instead of rooting."
     },
     {
      "t": "chk",
      "q": "Find the exact value of \\(\\left(\\dfrac{27}{8}\\right)^{\\frac{2}{3}}\\).",
      "v": [
       2.25
      ],
      "a": "\\(\\frac{9}{4}\\)",
      "why": "Apply the power to top and bottom: \\(\\sqrt[3]{27} = 3\\) and \\(\\sqrt[3]{8} = 2\\), so the cube root is \\(\\frac{3}{2}\\). Squared: \\(\\frac{9}{4}\\)."
     }
    ]
   },
   {
    "h": "Rewriting as a single power of x",
    "b": [
     {
      "t": "p",
      "x": "In calculus (later in P1) you can only differentiate or integrate terms written as \\(kx^n\\). So you must be fluent at turning roots and fractions into powers. Two facts do almost all the work: \\(\\sqrt{x} = x^{\\frac{1}{2}}\\) and \\(\\dfrac{1}{x^n} = x^{-n}\\)."
     },
     {
      "t": "table",
      "head": [
       "Written as",
       "Single power"
      ],
      "rows": [
       [
        "\\(\\dfrac{3}{\\sqrt{x}}\\)",
        "\\(3x^{-\\frac{1}{2}}\\)"
       ],
       [
        "\\(x\\sqrt{x}\\)",
        "\\(x^{\\frac{3}{2}}\\)"
       ],
       [
        "\\(\\dfrac{1}{4x^2}\\)",
        "\\(\\frac{1}{4}x^{-2}\\)"
       ],
       [
        "\\(\\sqrt[3]{x^2}\\)",
        "\\(x^{\\frac{2}{3}}\\)"
       ]
      ]
     },
     {
      "t": "p",
      "x": "A fraction with several terms on top splits into separate fractions, one per term. A fraction with several terms on the **bottom** does not split."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Write \\(\\dfrac{4x^3 - 3\\sqrt{x}}{2x}\\) in the form \\(ax^p + bx^q\\), where \\(a\\), \\(b\\), \\(p\\) and \\(q\\) are constants.",
      "s": [
       "Split the fraction, one term on top at a time: \\(\\dfrac{4x^3}{2x} - \\dfrac{3\\sqrt{x}}{2x}\\).",
       "First term: \\(\\dfrac{4}{2} = 2\\) and \\(x^{3-1} = x^2\\), so \\(2x^2\\).",
       "Second term: write \\(\\sqrt{x} = x^{\\frac{1}{2}}\\). Then \\(\\dfrac{3x^{\\frac{1}{2}}}{2x} = \\dfrac{3}{2}x^{\\frac{1}{2} - 1} = \\dfrac{3}{2}x^{-\\frac{1}{2}}\\).",
       "So the expression is \\(2x^2 - \\dfrac{3}{2}x^{-\\frac{1}{2}}\\)."
      ],
      "a": "\\(2x^2 - \\frac{3}{2}x^{-\\frac{1}{2}}\\), so \\(a = 2,\\ p = 2,\\ b = -\\frac{3}{2},\\ q = -\\frac{1}{2}\\)"
     },
     {
      "t": "mis",
      "w": "\\(\\dfrac{1}{2x^3} = 2x^{-3}\\)",
      "r": "\\(\\dfrac{1}{2x^3} = \\dfrac{1}{2}x^{-3}\\)",
      "why": "Only the \\(x^3\\) moves up as a negative power. The 2 stays on the bottom as \\(\\frac{1}{2}\\). This slip costs marks in almost every integration question."
     },
     {
      "t": "chk",
      "q": "Write \\(\\dfrac{5}{x^2\\sqrt{x}}\\) as a single power of \\(x\\).",
      "o": [
       "\\(5x^{-\\frac{5}{2}}\\)",
       "\\(5x^{-\\frac{3}{2}}\\)",
       "\\(\\frac{1}{5}x^{-\\frac{5}{2}}\\)",
       "\\(5x^{\\frac{5}{2}}\\)"
      ],
      "c": 0,
      "why": "\\(x^2\\sqrt{x} = x^{2 + \\frac{1}{2}} = x^{\\frac{5}{2}}\\). It's on the bottom, so the power is negative: \\(5x^{-\\frac{5}{2}}\\). The 5 stays on top."
     }
    ]
   },
   {
    "h": "Solving equations with the unknown in the power",
    "b": [
     {
      "t": "p",
      "x": "If \\(2^x = 2^5\\), then \\(x = 5\\): same base, so the powers must be equal. The skill is to write **both sides as powers of the same base**. Pick the smallest base that works: 4, 8, 16 and 32 are all powers of 2; 9, 27 and 81 are powers of 3."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Solve \\(\\dfrac{8^{x}}{\\sqrt{2}} = 4^{x+1}\\).",
      "s": [
       "Write everything as a power of 2: \\(8^x = (2^3)^x = 2^{3x}\\), \\(\\sqrt{2} = 2^{\\frac{1}{2}}\\) and \\(4^{x+1} = (2^2)^{x+1} = 2^{2x+2}\\).",
       "Left side: \\(\\dfrac{2^{3x}}{2^{\\frac{1}{2}}} = 2^{3x - \\frac{1}{2}}\\).",
       "Same base, so equate the powers: \\(3x - \\frac{1}{2} = 2x + 2\\).",
       "\\(x = \\frac{5}{2}\\)."
      ],
      "a": "\\(x = \\frac{5}{2}\\)"
     },
     {
      "t": "chk",
      "q": "Solve \\(2^{x} \\times 4^{x-1} = 32\\).",
      "v": [
       2.3333333333333335
      ],
      "a": "\\(x = \\frac{7}{3}\\)",
      "why": "\\(4^{x-1} = 2^{2x-2}\\), so the left side is \\(2^{x + 2x - 2} = 2^{3x-2}\\), and \\(32 = 2^5\\). So \\(3x - 2 = 5\\) and \\(x = \\frac{7}{3}\\)."
     },
     {
      "t": "p",
      "x": "The hardest version is a **hidden quadratic**. Notice that \\(3^{2x} = (3^x)^2\\). If an equation contains \\(3^{2x}\\) and \\(3^x\\), let \\(y = 3^x\\) and it becomes a quadratic in \\(y\\)."
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Solve \\(3^{2x+1} - 28 \\times 3^{x} + 9 = 0\\).",
      "s": [
       "The trap is the \\(+1\\). Split it off with the multiplication law: \\(3^{2x+1} = 3^{2x} \\times 3^1 = 3(3^x)^2\\).",
       "Let \\(y = 3^x\\): \\(3y^2 - 28y + 9 = 0\\).",
       "Factorise: \\((3y - 1)(y - 9) = 0\\), so \\(y = \\frac{1}{3}\\) or \\(y = 9\\).",
       "Go back to \\(x\\): \\(3^x = \\frac{1}{3} = 3^{-1}\\) gives \\(x = -1\\), and \\(3^x = 9 = 3^2\\) gives \\(x = 2\\).",
       "Check for impossible values: \\(3^x\\) is always positive, and both \\(y\\) values are positive, so both answers stand."
      ],
      "a": "\\(x = -1\\) or \\(x = 2\\)"
     },
     {
      "t": "mis",
      "w": "If \\(y = 2^x\\), then \\(2^{2x} = 2y\\).",
      "r": "\\(2^{2x} = (2^x)^2 = y^2\\).",
      "why": "Doubling the power squares the number, it doesn't double it: \\(2^{2 \\times 3} = 64 = 8^2\\), not \\(2 \\times 8\\)."
     },
     {
      "t": "chk",
      "q": "Solving \\(2^{2x} - 2^{x} - 12 = 0\\) with \\(y = 2^x\\) gives \\(y = 4\\) or \\(y = -3\\). What is the full solution?",
      "o": [
       "\\(x = 2\\) only",
       "\\(x = 2\\) or \\(x = -3\\)",
       "\\(x = 4\\) or \\(x = -3\\)",
       "\\(x = 2\\) or \\(x = \\log_2 3\\)"
      ],
      "c": 0,
      "why": "\\(2^x = 4\\) gives \\(x = 2\\). \\(2^x = -3\\) has no solution, because a power of a positive number is never negative. Say so in the exam: 'reject \\(2^x = -3\\) as \\(2^x > 0\\)'."
     }
    ]
   }
  ],
  "sum": [
   "The laws come from counting factors: multiply, add the powers; divide, subtract; power of a power, multiply.",
   "\\(a^0 = 1\\), a negative power means one over, and a fractional power is a root (bottom) then a power (top). Root first.",
   "Before calculus, rewrite every term as \\(kx^n\\): split fractions term by term, and keep numbers where they belong.",
   "For equations, write both sides with the same base and equate the powers. Spot hidden quadratics (\\(a^{2x} = (a^x)^2\\)) and reject impossible values such as \\(2^x < 0\\)."
  ],
  "exam": "In the real papers: tested in 6 of the 6 WMA11 sessions from Oct 2023 to Jun 2025, about 8 marks a paper when it comes up, often inside a longer question."
 },
 "ma-p1-alg.1": {
  "mins": 25,
  "goal": "simplify surds, expand brackets that contain them, rationalise any denominator (including ones like \\(2 - \\sqrt{3}\\)), and solve equations whose answers are surds.",
  "know": [
   "Square numbers up to \\(12^2 = 144\\).",
   "Expanding two brackets: \\((a + b)(c + d) = ac + ad + bc + bd\\).",
   "That \\(\\sqrt{x} = x^{\\frac{1}{2}}\\) (from the indices lesson)."
  ],
  "parts": [
   {
    "h": "What a surd is, and why exam questions want them",
    "b": [
     {
      "t": "p",
      "x": "Some square roots are whole numbers: \\(\\sqrt{49} = 7\\). Most aren't. \\(\\sqrt{2} = 1.41421356\\ldots\\) goes on forever with no repeating pattern, so any decimal you write is rounded. A root like this is called a **surd**."
     },
     {
      "t": "p",
      "x": "When a question says **exact value** or 'in the form \\(a + b\\sqrt{3}\\)', a decimal scores nothing. Keeping the surd keeps the answer exact, the same way \\(\\frac{1}{3}\\) is exact and 0.333 is not."
     },
     {
      "t": "key",
      "x": "A surd is a root that can't be simplified to a whole number or fraction. \\(\\sqrt{5}\\) and \\(\\sqrt[3]{2}\\) are surds; \\(\\sqrt{9}\\) and \\(\\sqrt{\\frac{4}{25}}\\) are not."
     }
    ]
   },
   {
    "h": "The two rules, and simplifying",
    "b": [
     {
      "t": "p",
      "x": "\\(\\sqrt{a} \\times \\sqrt{b} = \\sqrt{ab}\\) and \\(\\dfrac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\dfrac{a}{b}}\\). Why? Square the left side: \\((\\sqrt{a}\\sqrt{b})^2 = \\sqrt{a}\\sqrt{a}\\sqrt{b}\\sqrt{b} = ab\\). So \\(\\sqrt{a}\\sqrt{b}\\) is the positive number whose square is \\(ab\\), which is exactly \\(\\sqrt{ab}\\)."
     },
     {
      "t": "p",
      "x": "To simplify a surd, split off the **largest square factor**: \\(\\sqrt{72} = \\sqrt{36 \\times 2} = \\sqrt{36}\\sqrt{2} = 6\\sqrt{2}\\). If you use a smaller square (\\(\\sqrt{4 \\times 18} = 2\\sqrt{18}\\)) you're not finished, because 18 still has a square factor."
     },
     {
      "t": "p",
      "x": "Once simplified, surds behave like algebra: \\(5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}\\), just as \\(5x + 3x = 8x\\). You can only add **like** surds."
     },
     {
      "t": "mis",
      "w": "\\(\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}\\)",
      "r": "There is no rule for adding inside a root.",
      "why": "Test it: \\(\\sqrt{9 + 16} = \\sqrt{25} = 5\\), but \\(\\sqrt{9} + \\sqrt{16} = 7\\). The rules only work for multiplying and dividing."
     },
     {
      "t": "chk",
      "q": "Simplify \\(\\sqrt{50} + \\sqrt{18}\\).",
      "v": [
       11.313708498984761
      ],
      "a": "\\(8\\sqrt{2}\\)",
      "why": "\\(\\sqrt{50} = \\sqrt{25}\\sqrt{2} = 5\\sqrt{2}\\) and \\(\\sqrt{18} = \\sqrt{9}\\sqrt{2} = 3\\sqrt{2}\\). Like surds add: \\(8\\sqrt{2}\\).",
      "hint": "a surd, for example 4√3"
     }
    ]
   },
   {
    "h": "Expanding brackets with surds",
    "b": [
     {
      "t": "p",
      "x": "Expand exactly as with algebra, remembering \\(\\sqrt{a} \\times \\sqrt{a} = a\\)."
     },
     {
      "t": "ex",
      "lvl": "Foundation",
      "q": "Expand and simplify \\((3 + \\sqrt{2})(4 - \\sqrt{2})\\).",
      "s": [
       "Multiply each term by each term: \\(3 \\times 4 = 12\\), \\(3 \\times (-\\sqrt{2}) = -3\\sqrt{2}\\), \\(\\sqrt{2} \\times 4 = 4\\sqrt{2}\\), \\(\\sqrt{2} \\times (-\\sqrt{2}) = -2\\).",
       "Collect: \\(12 - 2 = 10\\) and \\(-3\\sqrt{2} + 4\\sqrt{2} = \\sqrt{2}\\).",
       "Answer: \\(10 + \\sqrt{2}\\)."
      ],
      "a": "\\(10 + \\sqrt{2}\\)"
     },
     {
      "t": "p",
      "x": "One pattern matters more than any other. Multiply \\(a + \\sqrt{b}\\) by \\(a - \\sqrt{b}\\): the middle terms \\(-a\\sqrt{b}\\) and \\(+a\\sqrt{b}\\) cancel, leaving \\(a^2 - b\\), a **whole number**. This is the difference of two squares, and it's the key to the next part."
     },
     {
      "t": "key",
      "x": "\\((a + \\sqrt{b})(a - \\sqrt{b}) = a^2 - b\\). The surds disappear. \\(a - \\sqrt{b}\\) is called the **conjugate** of \\(a + \\sqrt{b}\\)."
     },
     {
      "t": "chk",
      "q": "What is \\((2\\sqrt{3})^2\\)?",
      "o": [
       "6",
       "12",
       "36",
       "\\(4\\sqrt{3}\\)"
      ],
      "c": 1,
      "why": "Square both parts: \\(2^2 \\times (\\sqrt{3})^2 = 4 \\times 3 = 12\\). Forgetting to square the 2 gives 6."
     }
    ]
   },
   {
    "h": "Rationalising the denominator",
    "b": [
     {
      "t": "p",
      "x": "'Rationalise the denominator' means rewrite a fraction so there's no surd on the bottom. It's the standard form for an answer, and it makes fractions easy to compare and add. The trick is to multiply top and bottom by the same thing, which is just multiplying by 1, so the value doesn't change."
     },
     {
      "t": "list",
      "x": [
       "Bottom is \\(\\sqrt{a}\\): multiply top and bottom by \\(\\sqrt{a}\\). \\(\\dfrac{10}{\\sqrt{5}} = \\dfrac{10\\sqrt{5}}{5} = 2\\sqrt{5}\\).",
       "Bottom is \\(a + \\sqrt{b}\\) or \\(a - \\sqrt{b}\\): multiply top and bottom by the **conjugate** (flip the sign). The bottom becomes \\(a^2 - b\\)."
      ]
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Write \\(\\dfrac{5 + \\sqrt{3}}{2 - \\sqrt{3}}\\) in the form \\(p + q\\sqrt{3}\\), where \\(p\\) and \\(q\\) are integers.",
      "s": [
       "The conjugate of \\(2 - \\sqrt{3}\\) is \\(2 + \\sqrt{3}\\). Multiply top and bottom by it.",
       "Bottom: \\((2 - \\sqrt{3})(2 + \\sqrt{3}) = 4 - 3 = 1\\).",
       "Top: \\((5 + \\sqrt{3})(2 + \\sqrt{3}) = 10 + 5\\sqrt{3} + 2\\sqrt{3} + 3 = 13 + 7\\sqrt{3}\\).",
       "Divide by the bottom (1): \\(13 + 7\\sqrt{3}\\)."
      ],
      "a": "\\(13 + 7\\sqrt{3}\\), so \\(p = 13\\), \\(q = 7\\)"
     },
     {
      "t": "p",
      "x": "Examiners give a method mark for multiplying by the conjugate and another for a correct expanded top, so write both lines out even if you can do it in your head. Many P1 questions also say 'solutions relying on calculator technology are not acceptable'."
     },
     {
      "t": "chk",
      "q": "Write \\(\\dfrac{\\sqrt{2} + 1}{\\sqrt{2} - 1}\\) in the form \\(a + b\\sqrt{2}\\).",
      "v": [
       5.82842712474619
      ],
      "a": "\\(3 + 2\\sqrt{2}\\)",
      "why": "Multiply by \\(\\sqrt{2} + 1\\): the bottom is \\(2 - 1 = 1\\), and the top is \\((\\sqrt{2} + 1)^2 = 2 + 2\\sqrt{2} + 1 = 3 + 2\\sqrt{2}\\).",
      "hint": "in the form a + b√2"
     }
    ]
   },
   {
    "h": "Exam-level problems",
    "b": [
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Show that \\(\\dfrac{2}{\\sqrt{12} - \\sqrt{8}}\\) can be written as \\(\\sqrt{a} + \\sqrt{b}\\), where \\(a\\) and \\(b\\) are integers to be found.",
      "s": [
       "Multiply top and bottom by the conjugate \\(\\sqrt{12} + \\sqrt{8}\\).",
       "Bottom: \\((\\sqrt{12})^2 - (\\sqrt{8})^2 = 12 - 8 = 4\\).",
       "So the fraction is \\(\\dfrac{2(\\sqrt{12} + \\sqrt{8})}{4} = \\dfrac{\\sqrt{12} + \\sqrt{8}}{2}\\).",
       "Simplify: \\(\\sqrt{12} = 2\\sqrt{3}\\) and \\(\\sqrt{8} = 2\\sqrt{2}\\), so this is \\(\\dfrac{2\\sqrt{3} + 2\\sqrt{2}}{2} = \\sqrt{3} + \\sqrt{2}\\)."
      ],
      "a": "\\(\\sqrt{3} + \\sqrt{2}\\): \\(a = 3\\), \\(b = 2\\)"
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Solve \\(x\\sqrt{3} - 2 = x + \\sqrt{3}\\), giving your answer in the form \\(p + q\\sqrt{3}\\), where \\(p\\) and \\(q\\) are rational.",
      "s": [
       "Get the \\(x\\) terms together: \\(x\\sqrt{3} - x = 2 + \\sqrt{3}\\).",
       "Factorise: \\(x(\\sqrt{3} - 1) = 2 + \\sqrt{3}\\), so \\(x = \\dfrac{2 + \\sqrt{3}}{\\sqrt{3} - 1}\\).",
       "Rationalise with the conjugate \\(\\sqrt{3} + 1\\). Bottom: \\(3 - 1 = 2\\).",
       "Top: \\((2 + \\sqrt{3})(\\sqrt{3} + 1) = 2\\sqrt{3} + 2 + 3 + \\sqrt{3} = 5 + 3\\sqrt{3}\\).",
       "\\(x = \\dfrac{5 + 3\\sqrt{3}}{2} = \\dfrac{5}{2} + \\dfrac{3}{2}\\sqrt{3}\\)."
      ],
      "a": "\\(x = \\frac{5}{2} + \\frac{3}{2}\\sqrt{3}\\)"
     },
     {
      "t": "p",
      "x": "Notice the A* move in the last example: you treat \\(\\sqrt{3}\\) as a number, factorise out \\(x\\), and only then rationalise. Exam questions often hide a surd question inside a geometry or area problem in exactly this way."
     },
     {
      "t": "chk",
      "q": "A rectangle has area \\(\\sqrt{48}\\ \\text{cm}^2\\) and width \\(\\sqrt{3}\\ \\text{cm}\\). What is its length?",
      "o": [
       "\\(4\\ \\text{cm}\\)",
       "\\(16\\ \\text{cm}\\)",
       "\\(\\sqrt{45}\\ \\text{cm}\\)",
       "\\(4\\sqrt{3}\\ \\text{cm}\\)"
      ],
      "c": 0,
      "why": "Length = area ÷ width \\(= \\dfrac{\\sqrt{48}}{\\sqrt{3}} = \\sqrt{16} = 4\\). Option C subtracts instead of dividing."
     }
    ]
   }
  ],
  "sum": [
   "A surd is an exact irrational root. 'Exact' in a question means keep surds, never decimals.",
   "\\(\\sqrt{ab} = \\sqrt{a}\\sqrt{b}\\) and \\(\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}\\); there is no rule for \\(\\sqrt{a + b}\\). Simplify by taking out the largest square factor.",
   "\\((a + \\sqrt{b})(a - \\sqrt{b}) = a^2 - b\\): the conjugate clears surds from a denominator.",
   "Show the conjugate step and the expanded numerator: they carry method marks."
  ],
  "exam": "In the real papers: tested in 5 of the 6 WMA11 sessions from Oct 2023 to Jun 2025, about 4 marks a paper when it comes up, often inside a longer question."
 },
 "ma-p1-alg.2": {
  "mins": 25,
  "goal": "sketch any quadratic with its key points, use the discriminant \\(b^2 - 4ac\\) to say how many roots it has, and solve 'find the values of \\(k\\)' questions, including the A* traps.",
  "know": [
   "Factorising quadratics such as \\(x^2 - 2x - 3 = (x + 1)(x - 3)\\).",
   "Solving \\(ax^2 + bx + c = 0\\) with the quadratic formula.",
   "Plotting points on a graph."
  ],
  "parts": [
   {
    "h": "The shape of a quadratic",
    "b": [
     {
      "t": "p",
      "x": "Any graph \\(y = ax^2 + bx + c\\) (with \\(a \\neq 0\\)) is a **parabola**: a symmetric U-shaped curve. If \\(a > 0\\) it opens upwards (a minimum point, like a smile). If \\(a < 0\\) it opens downwards (a maximum point)."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 300\" role=\"img\" aria-label=\"Graph of y = x squared minus 2x minus 3: a U-shaped parabola crossing the x-axis at -1 and 3, the y-axis at -3, with vertex at (1, -4) and line of symmetry x = 1\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"161.3\" x2=\"404\" y2=\"161.3\"/><path class=\"ax\" d=\"M404,161.3 l-7,-4 M404,161.3 l-7,4\"/><line class=\"ax\" x1=\"158.9\" y1=\"282\" x2=\"158.9\" y2=\"16\"/><path class=\"ax\" d=\"M158.9,16 l-4,7 M158.9,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"179.3\">x</text><text class=\"i\" x=\"165.9\" y=\"22\">y</text><line class=\"asy\" x1=\"210.0\" y1=\"20\" x2=\"210.0\" y2=\"280\"/><path class=\"c1\" d=\"M44.4,21.0 L46.7,21.3 L49.0,27.7 L51.3,34.1 L53.6,40.3 L55.9,46.5 L58.2,52.6 L60.5,58.6 L62.8,64.5 L65.1,70.3 L67.4,76.0 L69.7,81.6 L72.0,87.1 L74.3,92.5 L76.6,97.9 L78.9,103.1 L81.2,108.3 L83.5,113.3 L85.8,118.3 L88.1,123.2 L90.4,128.0 L92.7,132.7 L95.0,137.3 L97.3,141.8 L99.6,146.3 L101.9,150.6 L104.2,154.8 L106.5,159.0 L108.8,163.1 L111.1,167.0 L113.4,170.9 L115.7,174.7 L118.0,178.4 L120.3,182.0 L122.6,185.5 L124.9,189.0 L127.2,192.3 L129.5,195.5 L131.8,198.7 L134.1,201.7 L136.4,204.7 L138.7,207.6 L141.0,210.4 L143.3,213.1 L145.6,215.7 L147.9,218.2 L150.2,220.6 L152.5,222.9 L154.8,225.2 L157.1,227.3 L159.4,229.4 L161.7,231.3 L164.0,233.2 L166.3,235.0 L168.6,236.7 L170.9,238.3 L173.2,239.8 L175.5,241.2 L177.8,242.5 L180.1,243.7 L182.4,244.9 L184.7,245.9 L187.0,246.9 L189.3,247.8 L191.6,248.5 L193.9,249.2 L196.2,249.8 L198.5,250.3 L200.8,250.7 L203.1,251.0 L205.4,251.3 L207.7,251.4 L210.0,251.5 L212.3,251.4 L214.6,251.3 L216.9,251.0 L219.2,250.7 L221.5,250.3 L223.8,249.8 L226.1,249.2 L228.4,248.5 L230.7,247.8 L233.0,246.9 L235.3,245.9 L237.6,244.9 L239.9,243.7 L242.2,242.5 L244.5,241.2 L246.8,239.8 L249.1,238.3 L251.4,236.7 L253.7,235.0 L256.0,233.2 L258.3,231.3 L260.6,229.4 L262.9,227.3 L265.2,225.2 L267.5,222.9 L269.8,220.6 L272.1,218.2 L274.4,215.7 L276.7,213.1 L279.0,210.4 L281.3,207.6 L283.6,204.7 L285.9,201.7 L288.2,198.7 L290.5,195.5 L292.8,192.3 L295.1,189.0 L297.4,185.5 L299.7,182.0 L302.0,178.4 L304.3,174.7 L306.6,170.9 L308.9,167.0 L311.2,163.1 L313.5,159.0 L315.8,154.8 L318.1,150.6 L320.4,146.3 L322.7,141.8 L325.0,137.3 L327.3,132.7 L329.6,128.0 L331.9,123.2 L334.2,118.3 L336.5,113.3 L338.8,108.3 L341.1,103.1 L343.4,97.9 L345.7,92.5 L348.0,87.1 L350.3,81.6 L352.6,76.0 L354.9,70.3 L357.2,64.5 L359.5,58.6 L361.8,52.6 L364.1,46.5 L366.4,40.3 L368.7,34.1 L371.0,27.7 L373.3,21.3 L375.6,21.0\"/><circle class=\"pt\" cx=\"107.8\" cy=\"161.3\" r=\"4\"/><circle class=\"pt\" cx=\"312.2\" cy=\"161.3\" r=\"4\"/><circle class=\"pt\" cx=\"158.9\" cy=\"228.9\" r=\"4\"/><circle class=\"pt1\" cx=\"210.0\" cy=\"251.5\" r=\"4\"/><text class=\"\" x=\"99.8\" y=\"151.3\" text-anchor=\"end\">(−1, 0)</text><text class=\"\" x=\"322.2\" y=\"151.3\" text-anchor=\"start\">(3, 0)</text><text class=\"\" x=\"149.9\" y=\"232.9\" text-anchor=\"end\">(0, −3)</text><text class=\"a1\" x=\"210.0\" y=\"273.5\" text-anchor=\"middle\">vertex (1, −4)</text><text class=\"m\" x=\"218.0\" y=\"41.8\" text-anchor=\"start\">line of symmetry x = 1</text></svg>",
      "cap": "\\(y = x^2 - 2x - 3 = (x + 1)(x - 3)\\). Everything you need for a sketch: shape, roots, \\(y\\)-intercept and vertex."
     },
     {
      "t": "list",
      "x": [
       "**Roots** (where it crosses the \\(x\\)-axis) are the solutions of \\(ax^2 + bx + c = 0\\). Here \\(x = -1\\) and \\(x = 3\\).",
       "**\\(y\\)-intercept**: put \\(x = 0\\), so \\(y = c\\). Here \\(-3\\).",
       "**Line of symmetry**: halfway between the roots, here \\(x = 1\\). The **vertex** (turning point) sits on it: \\(y = 1 - 2 - 3 = -4\\)."
      ]
     },
     {
      "t": "chk",
      "q": "Which describes \\(y = 5 - 2x - 3x^2\\)?",
      "o": [
       "U-shaped, crosses the \\(y\\)-axis at 5",
       "∩-shaped, crosses the \\(y\\)-axis at 5",
       "∩-shaped, crosses the \\(y\\)-axis at \\(-3\\)",
       "U-shaped, crosses the \\(y\\)-axis at \\(-3\\)"
      ],
      "c": 1,
      "why": "The \\(x^2\\) coefficient is \\(-3\\), which is negative, so it's ∩-shaped. The \\(y\\)-intercept is the constant term, 5. The order the terms are written in doesn't matter."
     }
    ]
   },
   {
    "h": "Sketching a quadratic, step by step",
    "b": [
     {
      "t": "p",
      "x": "A 'sketch' in an exam isn't a plotted graph. It's the right shape with the key points **labelled with their coordinates**. Every sketch mark is for a feature, so label each one."
     },
     {
      "t": "ex",
      "lvl": "Foundation",
      "q": "Sketch \\(y = 6 + x - x^2\\), showing the coordinates of the points where it meets the axes and of its turning point.",
      "s": [
       "Shape: the \\(x^2\\) coefficient is \\(-1\\), so ∩-shaped.",
       "Roots: \\(6 + x - x^2 = 0\\). Multiply by \\(-1\\): \\(x^2 - x - 6 = 0\\), so \\((x - 3)(x + 2) = 0\\). Roots at \\((-2, 0)\\) and \\((3, 0)\\).",
       "\\(y\\)-intercept: \\(x = 0\\) gives \\(y = 6\\), so \\((0, 6)\\).",
       "Turning point: halfway between the roots, \\(x = \\frac{-2 + 3}{2} = \\frac{1}{2}\\). Then \\(y = 6 + \\frac{1}{2} - \\frac{1}{4} = \\frac{25}{4}\\). Maximum at \\(\\left(\\frac{1}{2}, \\frac{25}{4}\\right)\\).",
       "Draw a smooth ∩ through these points and label all four."
      ],
      "a": "∩-shaped through \\((-2, 0)\\), \\((3, 0)\\) and \\((0, 6)\\), maximum at \\(\\left(\\frac{1}{2}, \\frac{25}{4}\\right)\\)"
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 300\" role=\"img\" aria-label=\"Sketch of y = 6 + x minus x squared: an upside-down parabola crossing the x-axis at -2 and 3, the y-axis at 6, with maximum point (1/2, 25/4)\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"191.3\" x2=\"404\" y2=\"191.3\"/><path class=\"ax\" d=\"M404,191.3 l-7,-4 M404,191.3 l-7,4\"/><line class=\"ax\" x1=\"185.1\" y1=\"282\" x2=\"185.1\" y2=\"16\"/><path class=\"ax\" d=\"M185.1,16 l-4,7 M185.1,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"209.3\">x</text><text class=\"i\" x=\"192.1\" y=\"22\">y</text><path class=\"c1\" d=\"M46.7,279.0 L49.0,278.8 L51.3,272.6 L53.6,266.6 L55.9,260.6 L58.2,254.7 L60.5,248.9 L62.8,243.2 L65.1,237.6 L67.4,232.1 L69.7,226.7 L72.0,221.3 L74.3,216.1 L76.6,210.9 L78.9,205.8 L81.2,200.8 L83.5,195.9 L85.8,191.1 L88.1,186.3 L90.4,181.7 L92.7,177.1 L95.0,172.7 L97.3,168.3 L99.6,164.0 L101.9,159.8 L104.2,155.7 L106.5,151.7 L108.8,147.8 L111.1,143.9 L113.4,140.1 L115.7,136.5 L118.0,132.9 L120.3,129.4 L122.6,126.0 L124.9,122.7 L127.2,119.5 L129.5,116.3 L131.8,113.3 L134.1,110.3 L136.4,107.4 L138.7,104.6 L141.0,102.0 L143.3,99.3 L145.6,96.8 L147.9,94.4 L150.2,92.1 L152.5,89.8 L154.8,87.6 L157.1,85.6 L159.4,83.6 L161.7,81.7 L164.0,79.8 L166.3,78.1 L168.6,76.5 L170.9,74.9 L173.2,73.5 L175.5,72.1 L177.8,70.8 L180.1,69.6 L182.4,68.5 L184.7,67.5 L187.0,66.6 L189.3,65.7 L191.6,65.0 L193.9,64.3 L196.2,63.8 L198.5,63.3 L200.8,62.9 L203.1,62.6 L205.4,62.3 L207.7,62.2 L210.0,62.2 L212.3,62.2 L214.6,62.3 L216.9,62.6 L219.2,62.9 L221.5,63.3 L223.8,63.8 L226.1,64.3 L228.4,65.0 L230.7,65.7 L233.0,66.6 L235.3,67.5 L237.6,68.5 L239.9,69.6 L242.2,70.8 L244.5,72.1 L246.8,73.5 L249.1,74.9 L251.4,76.5 L253.7,78.1 L256.0,79.8 L258.3,81.7 L260.6,83.6 L262.9,85.6 L265.2,87.6 L267.5,89.8 L269.8,92.1 L272.1,94.4 L274.4,96.8 L276.7,99.3 L279.0,102.0 L281.3,104.6 L283.6,107.4 L285.9,110.3 L288.2,113.3 L290.5,116.3 L292.8,119.5 L295.1,122.7 L297.4,126.0 L299.7,129.4 L302.0,132.9 L304.3,136.5 L306.6,140.1 L308.9,143.9 L311.2,147.8 L313.5,151.7 L315.8,155.7 L318.1,159.8 L320.4,164.0 L322.7,168.3 L325.0,172.7 L327.3,177.1 L329.6,181.7 L331.9,186.3 L334.2,191.1 L336.5,195.9 L338.8,200.8 L341.1,205.8 L343.4,210.9 L345.7,216.1 L348.0,221.3 L350.3,226.7 L352.6,232.1 L354.9,237.6 L357.2,243.2 L359.5,248.9 L361.8,254.7 L364.1,260.6 L366.4,266.6 L368.7,272.6 L371.0,278.8 L373.3,279.0\"/><circle class=\"pt\" cx=\"85.7\" cy=\"191.3\" r=\"4\"/><circle class=\"pt\" cx=\"334.3\" cy=\"191.3\" r=\"4\"/><circle class=\"pt\" cx=\"185.1\" cy=\"67.3\" r=\"4\"/><circle class=\"pt1\" cx=\"210.0\" cy=\"62.2\" r=\"4\"/><text class=\"\" x=\"77.7\" y=\"181.3\" text-anchor=\"end\">(−2, 0)</text><text class=\"\" x=\"344.3\" y=\"181.3\" text-anchor=\"start\">(3, 0)</text><text class=\"\" x=\"177.1\" y=\"59.3\" text-anchor=\"end\">(0, 6)</text><text class=\"a1\" x=\"220.0\" y=\"52.2\" text-anchor=\"start\">max (½, 25/4)</text></svg>",
      "cap": "The finished sketch of \\(y = 6 + x - x^2\\)."
     },
     {
      "t": "mis",
      "w": "The vertex is always on the \\(y\\)-axis.",
      "r": "The vertex is on the line of symmetry, halfway between the roots.",
      "why": "It's only on the \\(y\\)-axis when there is no \\(x\\) term (\\(b = 0\\))."
     }
    ]
   },
   {
    "h": "The discriminant: how many roots?",
    "b": [
     {
      "t": "p",
      "x": "The quadratic formula is \\(x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\). Everything depends on the part under the square root, \\(b^2 - 4ac\\), called the **discriminant**:"
     },
     {
      "t": "list",
      "x": [
       "If it's **positive**, \\(\\pm\\sqrt{\\ }\\) gives two different values: **two distinct real roots**. The graph crosses the \\(x\\)-axis twice.",
       "If it's **zero**, \\(\\pm 0\\) gives the same value twice: **one repeated (equal) root**. The graph just touches the axis.",
       "If it's **negative**, you can't square-root a negative number: **no real roots**. The graph misses the axis."
      ]
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 366\" role=\"img\" aria-label=\"Three parabolas: y = x^2 - 4x + 3 crosses the x-axis twice, y = x^2 - 4x + 4 touches it once at x = 2, and y = x^2 - 4x + 6 never meets it\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"238.3\" x2=\"404\" y2=\"238.3\"/><path class=\"ax\" d=\"M404,238.3 l-7,-4 M404,238.3 l-7,4\"/><line class=\"ax\" x1=\"66.9\" y1=\"282\" x2=\"66.9\" y2=\"16\"/><path class=\"ax\" d=\"M66.9,16 l-4,7 M66.9,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"256.3\">x</text><text class=\"i\" x=\"73.9\" y=\"22\">y</text><path class=\"c2\" d=\"M26.0,109.6 L28.3,113.5 L30.6,117.3 L32.9,121.1 L35.2,124.8 L37.5,128.5 L39.8,132.2 L42.1,135.8 L44.4,139.3 L46.7,142.8 L49.0,146.2 L51.3,149.6 L53.6,152.9 L55.9,156.2 L58.2,159.5 L60.5,162.7 L62.8,165.8 L65.1,168.9 L67.4,171.9 L69.7,174.9 L72.0,177.8 L74.3,180.7 L76.6,183.5 L78.9,186.3 L81.2,189.0 L83.5,191.7 L85.8,194.3 L88.1,196.9 L90.4,199.4 L92.7,201.9 L95.0,204.3 L97.3,206.7 L99.6,209.0 L101.9,211.2 L104.2,213.5 L106.5,215.6 L108.8,217.7 L111.1,219.8 L113.4,221.8 L115.7,223.8 L118.0,225.7 L120.3,227.5 L122.6,229.4 L124.9,231.1 L127.2,232.8 L129.5,234.5 L131.8,236.1 L134.1,237.6 L136.4,239.1 L138.7,240.6 L141.0,242.0 L143.3,243.3 L145.6,244.6 L147.9,245.9 L150.2,247.1 L152.5,248.2 L154.8,249.3 L157.1,250.4 L159.4,251.4 L161.7,252.3 L164.0,253.2 L166.3,254.0 L168.6,254.8 L170.9,255.6 L173.2,256.3 L175.5,256.9 L177.8,257.5 L180.1,258.0 L182.4,258.5 L184.7,259.0 L187.0,259.3 L189.3,259.7 L191.6,259.9 L193.9,260.2 L196.2,260.4 L198.5,260.5 L200.8,260.6 L203.1,260.6 L205.4,260.6 L207.7,260.5 L210.0,260.4 L212.3,260.2 L214.6,260.0 L216.9,259.7 L219.2,259.4 L221.5,259.0 L223.8,258.6 L226.1,258.1 L228.4,257.5 L230.7,257.0 L233.0,256.3 L235.3,255.6 L237.6,254.9 L239.9,254.1 L242.2,253.3 L244.5,252.4 L246.8,251.4 L249.1,250.5 L251.4,249.4 L253.7,248.3 L256.0,247.2 L258.3,246.0 L260.6,244.7 L262.9,243.4 L265.2,242.1 L267.5,240.7 L269.8,239.2 L272.1,237.7 L274.4,236.2 L276.7,234.6 L279.0,232.9 L281.3,231.2 L283.6,229.5 L285.9,227.7 L288.2,225.8 L290.5,223.9 L292.8,222.0 L295.1,220.0 L297.4,217.9 L299.7,215.8 L302.0,213.6 L304.3,211.4 L306.6,209.1 L308.9,206.8 L311.2,204.5 L313.5,202.0 L315.8,199.6 L318.1,197.1 L320.4,194.5 L322.7,191.9 L325.0,189.2 L327.3,186.5 L329.6,183.7 L331.9,180.9 L334.2,178.0 L336.5,175.1 L338.8,172.1 L341.1,169.1 L343.4,166.0 L345.7,162.9 L348.0,159.7 L350.3,156.5 L352.6,153.2 L354.9,149.9 L357.2,146.5 L359.5,143.0 L361.8,139.6 L364.1,136.0 L366.4,132.4 L368.7,128.8 L371.0,125.1 L373.3,121.4 L375.6,117.6 L377.9,113.7 L380.2,109.9 L382.5,105.9 L384.8,101.9 L387.1,97.9 L389.4,93.8 L391.7,89.6 L394.0,85.4\"/><path class=\"c1\" d=\"M26.0,87.2 L28.3,91.1 L30.6,95.0 L32.9,98.8 L35.2,102.5 L37.5,106.2 L39.8,109.8 L42.1,113.4 L44.4,117.0 L46.7,120.4 L49.0,123.9 L51.3,127.3 L53.6,130.6 L55.9,133.9 L58.2,137.1 L60.5,140.3 L62.8,143.4 L65.1,146.5 L67.4,149.6 L69.7,152.5 L72.0,155.5 L74.3,158.3 L76.6,161.2 L78.9,163.9 L81.2,166.7 L83.5,169.3 L85.8,172.0 L88.1,174.5 L90.4,177.1 L92.7,179.5 L95.0,181.9 L97.3,184.3 L99.6,186.6 L101.9,188.9 L104.2,191.1 L106.5,193.3 L108.8,195.4 L111.1,197.5 L113.4,199.5 L115.7,201.4 L118.0,203.3 L120.3,205.2 L122.6,207.0 L124.9,208.8 L127.2,210.5 L129.5,212.1 L131.8,213.7 L134.1,215.3 L136.4,216.8 L138.7,218.2 L141.0,219.6 L143.3,221.0 L145.6,222.3 L147.9,223.5 L150.2,224.7 L152.5,225.9 L154.8,227.0 L157.1,228.0 L159.4,229.0 L161.7,230.0 L164.0,230.9 L166.3,231.7 L168.6,232.5 L170.9,233.2 L173.2,233.9 L175.5,234.6 L177.8,235.2 L180.1,235.7 L182.4,236.2 L184.7,236.6 L187.0,237.0 L189.3,237.3 L191.6,237.6 L193.9,237.8 L196.2,238.0 L198.5,238.1 L200.8,238.2 L203.1,238.3 L205.4,238.2 L207.7,238.2 L210.0,238.0 L212.3,237.9 L214.6,237.6 L216.9,237.3 L219.2,237.0 L221.5,236.6 L223.8,236.2 L226.1,235.7 L228.4,235.2 L230.7,234.6 L233.0,234.0 L235.3,233.3 L237.6,232.6 L239.9,231.8 L242.2,230.9 L244.5,230.0 L246.8,229.1 L249.1,228.1 L251.4,227.1 L253.7,226.0 L256.0,224.8 L258.3,223.6 L260.6,222.4 L262.9,221.1 L265.2,219.8 L267.5,218.4 L269.8,216.9 L272.1,215.4 L274.4,213.9 L276.7,212.3 L279.0,210.6 L281.3,208.9 L283.6,207.1 L285.9,205.3 L288.2,203.5 L290.5,201.6 L292.8,199.6 L295.1,197.6 L297.4,195.5 L299.7,193.4 L302.0,191.3 L304.3,189.1 L306.6,186.8 L308.9,184.5 L311.2,182.1 L313.5,179.7 L315.8,177.2 L318.1,174.7 L320.4,172.2 L322.7,169.5 L325.0,166.9 L327.3,164.1 L329.6,161.4 L331.9,158.5 L334.2,155.7 L336.5,152.8 L338.8,149.8 L341.1,146.7 L343.4,143.7 L345.7,140.5 L348.0,137.4 L350.3,134.1 L352.6,130.9 L354.9,127.5 L357.2,124.1 L359.5,120.7 L361.8,117.2 L364.1,113.7 L366.4,110.1 L368.7,106.5 L371.0,102.8 L373.3,99.0 L375.6,95.2 L377.9,91.4 L380.2,87.5 L382.5,83.6 L384.8,79.6 L387.1,75.5 L389.4,71.4 L391.7,67.3 L394.0,63.1\"/><path class=\"c3\" d=\"M26.0,42.5 L28.3,46.4 L30.6,50.3 L32.9,54.1 L35.2,57.8 L37.5,61.5 L39.8,65.1 L42.1,68.7 L44.4,72.3 L46.7,75.8 L49.0,79.2 L51.3,82.6 L53.6,85.9 L55.9,89.2 L58.2,92.4 L60.5,95.6 L62.8,98.8 L65.1,101.8 L67.4,104.9 L69.7,107.8 L72.0,110.8 L74.3,113.7 L76.6,116.5 L78.9,119.3 L81.2,122.0 L83.5,124.7 L85.8,127.3 L88.1,129.8 L90.4,132.4 L92.7,134.8 L95.0,137.3 L97.3,139.6 L99.6,141.9 L101.9,144.2 L104.2,146.4 L106.5,148.6 L108.8,150.7 L111.1,152.8 L113.4,154.8 L115.7,156.7 L118.0,158.7 L120.3,160.5 L122.6,162.3 L124.9,164.1 L127.2,165.8 L129.5,167.4 L131.8,169.1 L134.1,170.6 L136.4,172.1 L138.7,173.6 L141.0,175.0 L143.3,176.3 L145.6,177.6 L147.9,178.9 L150.2,180.1 L152.5,181.2 L154.8,182.3 L157.1,183.4 L159.4,184.3 L161.7,185.3 L164.0,186.2 L166.3,187.0 L168.6,187.8 L170.9,188.6 L173.2,189.2 L175.5,189.9 L177.8,190.5 L180.1,191.0 L182.4,191.5 L184.7,191.9 L187.0,192.3 L189.3,192.6 L191.6,192.9 L193.9,193.2 L196.2,193.3 L198.5,193.5 L200.8,193.5 L203.1,193.6 L205.4,193.5 L207.7,193.5 L210.0,193.3 L212.3,193.2 L214.6,192.9 L216.9,192.7 L219.2,192.3 L221.5,192.0 L223.8,191.5 L226.1,191.0 L228.4,190.5 L230.7,189.9 L233.0,189.3 L235.3,188.6 L237.6,187.9 L239.9,187.1 L242.2,186.2 L244.5,185.4 L246.8,184.4 L249.1,183.4 L251.4,182.4 L253.7,181.3 L256.0,180.1 L258.3,179.0 L260.6,177.7 L262.9,176.4 L265.2,175.1 L267.5,173.7 L269.8,172.2 L272.1,170.7 L274.4,169.2 L276.7,167.6 L279.0,165.9 L281.3,164.2 L283.6,162.5 L285.9,160.7 L288.2,158.8 L290.5,156.9 L292.8,154.9 L295.1,152.9 L297.4,150.9 L299.7,148.8 L302.0,146.6 L304.3,144.4 L306.6,142.1 L308.9,139.8 L311.2,137.4 L313.5,135.0 L315.8,132.6 L318.1,130.0 L320.4,127.5 L322.7,124.9 L325.0,122.2 L327.3,119.5 L329.6,116.7 L331.9,113.9 L334.2,111.0 L336.5,108.1 L338.8,105.1 L341.1,102.1 L343.4,99.0 L345.7,95.9 L348.0,92.7 L350.3,89.4 L352.6,86.2 L354.9,82.8 L357.2,79.5 L359.5,76.0 L361.8,72.5 L364.1,69.0 L366.4,65.4 L368.7,61.8 L371.0,58.1 L373.3,54.3 L375.6,50.6 L377.9,46.7 L380.2,42.8 L382.5,38.9 L384.8,34.9 L387.1,30.8 L389.4,26.7 L391.7,22.6 L394.0,21.0\"/><circle class=\"pt2\" cx=\"135.0\" cy=\"238.3\" r=\"4\"/><circle class=\"pt2\" cx=\"271.3\" cy=\"238.3\" r=\"4\"/><circle class=\"pt1\" cx=\"203.2\" cy=\"238.3\" r=\"4\"/><text class=\"m\" x=\"135.0\" y=\"256.3\" text-anchor=\"middle\">1</text><text class=\"m\" x=\"271.3\" y=\"256.3\" text-anchor=\"middle\">3</text><text class=\"m\" x=\"203.2\" y=\"256.3\" text-anchor=\"middle\">2</text><line class=\"c2\" x1=\"150\" y1=\"304\" x2=\"172\" y2=\"304\"/><text x=\"178\" y=\"309\">x² − 4x + 3: two roots</text><line class=\"c1\" x1=\"150\" y1=\"324\" x2=\"172\" y2=\"324\"/><text x=\"178\" y=\"329\">x² − 4x + 4: one repeated root</text><line class=\"c3\" x1=\"150\" y1=\"344\" x2=\"172\" y2=\"344\"/><text x=\"178\" y=\"349\">x² − 4x + 6: no real roots</text></svg>",
      "cap": "Three quadratics with the same \\(a\\) and \\(b\\) (\\(x^2 - 4x + c\\)) and different \\(c\\). Their discriminants are \\(4\\), \\(0\\) and \\(-8\\)."
     },
     {
      "t": "key",
      "x": [
       "\\(b^2 - 4ac > 0\\): two distinct real roots",
       "\\(b^2 - 4ac = 0\\): equal (repeated) roots",
       "\\(b^2 - 4ac < 0\\): no real roots",
       "'Real roots' without 'distinct' means \\(b^2 - 4ac \\geq 0\\)"
      ],
      "h": "The discriminant"
     },
     {
      "t": "chk",
      "q": "How many real roots does \\(2x^2 - 3x + 5 = 0\\) have?",
      "o": [
       "Two",
       "One",
       "None",
       "You can't tell without a calculator"
      ],
      "c": 2,
      "why": "\\(b^2 - 4ac = (-3)^2 - 4(2)(5) = 9 - 40 = -31 < 0\\), so no real roots. Note \\((-3)^2 = +9\\)."
     }
    ]
   },
   {
    "h": "Finding an unknown constant",
    "b": [
     {
      "t": "p",
      "x": "The most common exam use: the quadratic contains a letter like \\(k\\) or \\(p\\), and you're told how many roots it has. Write \\(a\\), \\(b\\) and \\(c\\) in terms of the letter, set up the right condition, and solve."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "The equation \\(x^2 + px + p + 3 = 0\\) has equal roots. Find the possible values of \\(p\\).",
      "s": [
       "Identify: \\(a = 1\\), \\(b = p\\), \\(c = p + 3\\). Notice \\(c\\) is everything without an \\(x\\).",
       "Equal roots, so \\(b^2 - 4ac = 0\\): \\(p^2 - 4(1)(p + 3) = 0\\).",
       "Expand: \\(p^2 - 4p - 12 = 0\\), so \\((p - 6)(p + 2) = 0\\).",
       "\\(p = 6\\) or \\(p = -2\\)."
      ],
      "a": "\\(p = 6\\) or \\(p = -2\\)"
     },
     {
      "t": "chk",
      "q": "Find the values of \\(k\\) for which \\(kx^2 + 8x + k = 0\\) has equal roots.",
      "v": [
       4,
       -4
      ],
      "a": "\\(k = 4\\) or \\(k = -4\\)",
      "why": "\\(b^2 - 4ac = 64 - 4k^2 = 0\\), so \\(k^2 = 16\\) and \\(k = \\pm 4\\). Both are allowed because neither makes \\(a = 0\\)."
     },
     {
      "t": "mis",
      "w": "In \\(2x^2 + 3x = 5\\), \\(c = 0\\).",
      "r": "First rearrange to \\(2x^2 + 3x - 5 = 0\\), so \\(c = -5\\).",
      "why": "\\(a\\), \\(b\\) and \\(c\\) only make sense when one side is 0. Forgetting this is the most common lost mark on discriminant questions."
     }
    ]
   },
   {
    "h": "The A* version: inequalities and hidden conditions",
    "b": [
     {
      "t": "ex",
      "lvl": "A*",
      "q": "The equation \\((k + 3)x^2 + 6x + k = 5\\) has two distinct real roots. (a) Show that \\(k^2 - 2k - 24 < 0\\). (b) Hence find the set of possible values of \\(k\\).",
      "s": [
       "Rearrange to '= 0' first: \\((k + 3)x^2 + 6x + (k - 5) = 0\\). So \\(a = k + 3\\), \\(b = 6\\), \\(c = k - 5\\).",
       "Two distinct real roots: \\(b^2 - 4ac > 0\\), so \\(36 - 4(k + 3)(k - 5) > 0\\).",
       "Expand: \\((k + 3)(k - 5) = k^2 - 2k - 15\\), so \\(36 - 4k^2 + 8k + 60 > 0\\), which is \\(96 + 8k - 4k^2 > 0\\).",
       "Divide by \\(-4\\) and **flip the inequality**: \\(k^2 - 2k - 24 < 0\\), as required.",
       "(b) Factorise: \\((k - 6)(k + 4) < 0\\). A U-shaped graph in \\(k\\) is below zero between its roots: \\(-4 < k < 6\\).",
       "The trap: if \\(k = -3\\) then \\(a = 0\\) and the equation isn't a quadratic (it has only one root). So exclude it: \\(-4 < k < 6\\), \\(k \\neq -3\\)."
      ],
      "a": "\\(-4 < k < 6\\) and \\(k \\neq -3\\)"
     },
     {
      "t": "p",
      "x": "Two habits separate A* answers here: state the condition (\\(b^2 - 4ac > 0\\)) in words or symbols **before** substituting, because it earns a method mark on its own; and check whether the coefficient of \\(x^2\\) could be zero. The next lesson on inequalities shows why 'between the roots' is right in part (b)."
     },
     {
      "t": "chk",
      "q": "\\(x^2 - 2kx + 9 = 0\\) has no real roots. Which inequality must \\(k\\) satisfy?",
      "o": [
       "\\(-3 < k < 3\\)",
       "\\(k < -3\\) or \\(k > 3\\)",
       "\\(-9 < k < 9\\)",
       "\\(k < 3\\)"
      ],
      "c": 0,
      "why": "No real roots: \\(4k^2 - 36 < 0\\), so \\(k^2 < 9\\), giving \\(-3 < k < 3\\). \\(k^2 < 9\\) does not mean just \\(k < 3\\): \\(k = -5\\) gives \\(k^2 = 25\\)."
     }
    ]
   }
  ],
  "sum": [
   "\\(y = ax^2 + bx + c\\) is U-shaped if \\(a > 0\\) and ∩-shaped if \\(a < 0\\); it crosses the \\(y\\)-axis at \\(c\\); the vertex is halfway between the roots.",
   "A sketch earns marks for shape and for each labelled point: roots, \\(y\\)-intercept, turning point.",
   "Discriminant \\(b^2 - 4ac\\): \\(> 0\\) two distinct roots, \\(= 0\\) equal roots, \\(< 0\\) none. Rearrange to '= 0' before reading off \\(a\\), \\(b\\), \\(c\\).",
   "With an unknown \\(k\\): state the condition, substitute, solve; dividing by a negative flips an inequality; exclude any value that makes \\(a = 0\\)."
  ],
  "exam": "In the real papers: tested in 6 of the 6 WMA11 sessions from Oct 2023 to Jun 2025, about 5 marks a paper when it comes up, often inside a longer question."
 },
 "ma-p1-alg.3": {
  "mins": 30,
  "goal": "complete the square for any quadratic (including when the \\(x^2\\) coefficient isn't 1), read off the turning point and the minimum or maximum value, and solve quadratics by the best method, including hidden quadratics in \\(x^4\\), \\(\\sqrt{x}\\) or \\(x^{\\frac{1}{3}}\\).",
  "know": [
   "Expanding \\((x + p)^2 = x^2 + 2px + p^2\\).",
   "Factorising quadratics and using the quadratic formula.",
   "The discriminant and quadratic graphs (previous lesson), and fractional powers (indices lesson)."
  ],
  "parts": [
   {
    "h": "The idea: build a perfect square",
    "b": [
     {
      "t": "p",
      "x": "Expand \\((x + 3)^2\\): you get \\(x^2 + 6x + 9\\). The number in the bracket (3) is **half** the coefficient of \\(x\\) (6), and the constant (9) is that half, squared."
     },
     {
      "t": "p",
      "x": "So if you have \\(x^2 + 6x\\), you can almost write it as \\((x + 3)^2\\). It's just 9 short. The picture shows why:"
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 380 250\" role=\"img\" aria-label=\"Area model: a square of side x plus two strips of 3 by x make x squared plus 6x, which is a square of side x plus 3 with a 3 by 3 corner missing\" xmlns=\"http://www.w3.org/2000/svg\"><rect class=\"shade\" x=\"70\" y=\"30\" width=\"150\" height=\"150\"/><rect x=\"70\" y=\"30\" width=\"150\" height=\"150\" class=\"c1\" style=\"stroke-width:2\"/><rect class=\"shade2\" x=\"220\" y=\"30\" width=\"60\" height=\"150\"/><rect x=\"220\" y=\"30\" width=\"60\" height=\"150\" class=\"c2\" style=\"stroke-width:2\"/><rect class=\"shade2\" x=\"70\" y=\"180\" width=\"150\" height=\"60\"/><rect x=\"70\" y=\"180\" width=\"150\" height=\"60\" class=\"c2\" style=\"stroke-width:2\"/><rect x=\"220\" y=\"180\" width=\"60\" height=\"60\" class=\"asy\"/><text x=\"145.0\" y=\"110.0\" text-anchor=\"middle\" class=\"i\">x²</text><text x=\"250.0\" y=\"110.0\" text-anchor=\"middle\">3x</text><text x=\"145.0\" y=\"215.0\" text-anchor=\"middle\">3x</text><text x=\"250.0\" y=\"215.0\" text-anchor=\"middle\" class=\"m\">9</text><text x=\"145.0\" y=\"22\" text-anchor=\"middle\" class=\"i\">x</text><text x=\"250.0\" y=\"22\" text-anchor=\"middle\">3</text><text x=\"60\" y=\"110.0\" text-anchor=\"end\" class=\"i\">x</text><text x=\"60\" y=\"215.0\" text-anchor=\"end\">3</text><text x=\"292\" y=\"206.0\" class=\"m\">missing</text><text x=\"292\" y=\"223.0\" class=\"m\">corner</text></svg>",
      "cap": "\\(x^2 + 6x\\) is a square of side \\(x\\) plus two strips of area \\(3x\\). Arrange them and you have a square of side \\(x + 3\\) with a \\(3 \\times 3\\) corner missing. So \\(x^2 + 6x = (x + 3)^2 - 9\\)."
     },
     {
      "t": "key",
      "x": "\\(x^2 + bx = \\left(x + \\dfrac{b}{2}\\right)^2 - \\left(\\dfrac{b}{2}\\right)^2\\). Halve the \\(x\\) coefficient, put it in the bracket, subtract its square."
     },
     {
      "t": "ex",
      "lvl": "Foundation",
      "q": "Write \\(x^2 - 10x + 7\\) in the form \\((x + p)^2 + q\\).",
      "s": [
       "Half of \\(-10\\) is \\(-5\\), so the bracket is \\((x - 5)^2\\), which expands to \\(x^2 - 10x + 25\\).",
       "That's 25 too much compared with \\(x^2 - 10x\\), so \\(x^2 - 10x = (x - 5)^2 - 25\\).",
       "Add the 7: \\((x - 5)^2 - 25 + 7 = (x - 5)^2 - 18\\)."
      ],
      "a": "\\((x - 5)^2 - 18\\), so \\(p = -5\\), \\(q = -18\\)"
     },
     {
      "t": "chk",
      "q": "Which is \\(x^2 - 8x + 3\\) in completed square form?",
      "o": [
       "\\((x - 4)^2 - 13\\)",
       "\\((x - 4)^2 + 3\\)",
       "\\((x - 8)^2 - 61\\)",
       "\\((x + 4)^2 - 13\\)"
      ],
      "c": 0,
      "why": "Half of \\(-8\\) is \\(-4\\): \\((x - 4)^2 = x^2 - 8x + 16\\). Subtract 16 and add 3: \\((x - 4)^2 - 13\\). Option D has the wrong sign inside the bracket."
     }
    ]
   },
   {
    "h": "When the x² coefficient isn't 1",
    "b": [
     {
      "t": "p",
      "x": "Take the coefficient of \\(x^2\\) out of the \\(x\\) terms **only**, complete the square inside, then multiply back out carefully."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Write \\(2x^2 + 12x + 5\\) in the form \\(a(x + b)^2 + c\\).",
      "s": [
       "Factor 2 out of the \\(x\\) terms only: \\(2(x^2 + 6x) + 5\\).",
       "Complete the square inside: \\(x^2 + 6x = (x + 3)^2 - 9\\). So we have \\(2[(x + 3)^2 - 9] + 5\\).",
       "Multiply the 2 into **both** parts of the square bracket: \\(2(x + 3)^2 - 18 + 5\\).",
       "\\(2(x + 3)^2 - 13\\)."
      ],
      "a": "\\(2(x + 3)^2 - 13\\): \\(a = 2\\), \\(b = 3\\), \\(c = -13\\)"
     },
     {
      "t": "mis",
      "w": "\\(2[(x + 3)^2 - 9] + 5 = 2(x + 3)^2 - 9 + 5\\)",
      "r": "The 2 multiplies the \\(-9\\) too: \\(2(x + 3)^2 - 18 + 5\\).",
      "why": "This is the most common error in completing the square. Keep the square bracket until you've multiplied out."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Write \\(3 - 8x - 2x^2\\) in the form \\(p - q(x + r)^2\\).",
      "s": [
       "The \\(x^2\\) coefficient is \\(-2\\). Take \\(-2\\) out of the \\(x\\) terms: \\(3 - 2(x^2 + 4x)\\). (Check: \\(-2 \\times 4x = -8x\\).)",
       "Complete the square: \\(x^2 + 4x = (x + 2)^2 - 4\\). So \\(3 - 2[(x + 2)^2 - 4]\\).",
       "Multiply out: \\(3 - 2(x + 2)^2 + 8 = 11 - 2(x + 2)^2\\)."
      ],
      "a": "\\(11 - 2(x + 2)^2\\): \\(p = 11\\), \\(q = 2\\), \\(r = 2\\)"
     }
    ]
   },
   {
    "h": "What the completed square tells you",
    "b": [
     {
      "t": "p",
      "x": "A square is never negative: \\((x - 2)^2 \\geq 0\\), and it equals 0 only when \\(x = 2\\). So \\(y = (x - 2)^2 - 3\\) is smallest when \\(x = 2\\), and that smallest value is \\(-3\\). The turning point is \\((2, -3)\\)."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 300\" role=\"img\" aria-label=\"Graph of y = (x - 2)^2 - 3, a U-shaped parabola with turning point (2, -3), line of symmetry x = 2, crossing the y-axis at 1\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"172.5\" x2=\"404\" y2=\"172.5\"/><path class=\"ax\" d=\"M404,172.5 l-7,-4 M404,172.5 l-7,4\"/><line class=\"ax\" x1=\"95.0\" y1=\"282\" x2=\"95.0\" y2=\"16\"/><path class=\"ax\" d=\"M95.0,16 l-4,7 M95.0,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"190.5\">x</text><text class=\"i\" x=\"102.0\" y=\"22\">y</text><path class=\"c1\" d=\"M30.6,21.0 L32.9,26.3 L35.2,31.8 L37.5,37.3 L39.8,42.6 L42.1,48.0 L44.4,53.2 L46.7,58.3 L49.0,63.4 L51.3,68.4 L53.6,73.4 L55.9,78.3 L58.2,83.0 L60.5,87.8 L62.8,92.4 L65.1,97.0 L67.4,101.5 L69.7,106.0 L72.0,110.3 L74.3,114.6 L76.6,118.8 L78.9,123.0 L81.2,127.1 L83.5,131.1 L85.8,135.0 L88.1,138.9 L90.4,142.6 L92.7,146.4 L95.0,150.0 L97.3,153.6 L99.6,157.1 L101.9,160.5 L104.2,163.9 L106.5,167.1 L108.8,170.3 L111.1,173.5 L113.4,176.5 L115.7,179.5 L118.0,182.5 L120.3,185.3 L122.6,188.1 L124.9,190.8 L127.2,193.4 L129.5,196.0 L131.8,198.5 L134.1,200.9 L136.4,203.2 L138.7,205.5 L141.0,207.7 L143.3,209.8 L145.6,211.9 L147.9,213.9 L150.2,215.8 L152.5,217.6 L154.8,219.4 L157.1,221.1 L159.4,222.7 L161.7,224.3 L164.0,225.8 L166.3,227.2 L168.6,228.5 L170.9,229.8 L173.2,230.9 L175.5,232.1 L177.8,233.1 L180.1,234.1 L182.4,235.0 L184.7,235.8 L187.0,236.6 L189.3,237.3 L191.6,237.9 L193.9,238.4 L196.2,238.9 L198.5,239.3 L200.8,239.6 L203.1,239.9 L205.4,240.0 L207.7,240.1 L210.0,240.2 L212.3,240.1 L214.6,240.0 L216.9,239.9 L219.2,239.6 L221.5,239.3 L223.8,238.9 L226.1,238.4 L228.4,237.9 L230.7,237.3 L233.0,236.6 L235.3,235.8 L237.6,235.0 L239.9,234.1 L242.2,233.1 L244.5,232.1 L246.8,230.9 L249.1,229.8 L251.4,228.5 L253.7,227.2 L256.0,225.8 L258.3,224.3 L260.6,222.7 L262.9,221.1 L265.2,219.4 L267.5,217.6 L269.8,215.8 L272.1,213.9 L274.4,211.9 L276.7,209.8 L279.0,207.7 L281.3,205.5 L283.6,203.2 L285.9,200.9 L288.2,198.5 L290.5,196.0 L292.8,193.4 L295.1,190.8 L297.4,188.1 L299.7,185.3 L302.0,182.5 L304.3,179.5 L306.6,176.5 L308.9,173.5 L311.2,170.3 L313.5,167.1 L315.8,163.9 L318.1,160.5 L320.4,157.1 L322.7,153.6 L325.0,150.0 L327.3,146.4 L329.6,142.6 L331.9,138.9 L334.2,135.0 L336.5,131.1 L338.8,127.1 L341.1,123.0 L343.4,118.8 L345.7,114.6 L348.0,110.3 L350.3,106.0 L352.6,101.5 L354.9,97.0 L357.2,92.4 L359.5,87.8 L361.8,83.0 L364.1,78.3 L366.4,73.4 L368.7,68.4 L371.0,63.4 L373.3,58.3 L375.6,53.2 L377.9,48.0 L380.2,42.6 L382.5,37.3 L384.8,31.8 L387.1,26.3 L389.4,21.0\"/><line class=\"asy\" x1=\"210.0\" y1=\"20\" x2=\"210.0\" y2=\"280\"/><circle class=\"pt1\" cx=\"210.0\" cy=\"240.2\" r=\"4\"/><circle class=\"pt\" cx=\"95.0\" cy=\"150.0\" r=\"4\"/><text class=\"a1\" x=\"210.0\" y=\"262.2\" text-anchor=\"middle\">turning point (2, −3)</text><text class=\"\" x=\"87.0\" y=\"144.0\" text-anchor=\"end\">(0, 1)</text><text class=\"m\" x=\"218.0\" y=\"46.3\" text-anchor=\"start\">x = 2</text></svg>",
      "cap": "\\(y = (x - 2)^2 - 3\\). The completed square gives the turning point straight away."
     },
     {
      "t": "key",
      "x": "\\(y = a(x + p)^2 + q\\) has its turning point at \\((-p,\\ q)\\). If \\(a > 0\\), \\(q\\) is the minimum value; if \\(a < 0\\), \\(q\\) is the maximum. Watch the sign: \\((x + p)\\) means \\(x = -p\\)."
     },
     {
      "t": "chk",
      "q": "Find the coordinates of the turning point of \\(y = x^2 + 6x + 11\\).",
      "v": [
       -3,
       2
      ],
      "a": "\\((-3, 2)\\)",
      "why": "\\(x^2 + 6x + 11 = (x + 3)^2 - 9 + 11 = (x + 3)^2 + 2\\). The bracket is 0 when \\(x = -3\\), so the minimum point is \\((-3, 2)\\).",
      "hint": "coordinates, for example (1, 4)"
     },
     {
      "t": "p",
      "x": "It also explains the discriminant. \\(x^2 + 6x + 11 = (x + 3)^2 + 2\\) is always at least 2, so it can never be 0: no real roots. Check: \\(b^2 - 4ac = 36 - 44 = -8 < 0\\). Both methods agree, and exam questions often ask you to show it either way."
     }
    ]
   },
   {
    "h": "Solving quadratics: pick the right tool",
    "b": [
     {
      "t": "list",
      "x": [
       "**Factorise** when the numbers are friendly: \\(x^2 - x - 12 = (x - 4)(x + 3)\\).",
       "**Quadratic formula** \\(x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\) always works; use it when it won't factorise, and simplify the surd.",
       "**Completing the square** when the question has just asked you to complete it (it says 'hence'), or for exact answers with \\(a = 1\\) and even \\(b\\)."
      ]
     },
     {
      "t": "p",
      "x": "The formula is completing the square done once in general: complete the square on \\(ax^2 + bx + c = 0\\) and you get exactly \\(x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\). So these are the same method underneath."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Solve \\(2x^2 - 4x - 3 = 0\\), giving your answers in the form \\(p \\pm q\\sqrt{10}\\).",
      "s": [
       "It doesn't factorise, so use the formula with \\(a = 2\\), \\(b = -4\\), \\(c = -3\\).",
       "\\(b^2 - 4ac = 16 + 24 = 40\\), so \\(x = \\dfrac{4 \\pm \\sqrt{40}}{4}\\).",
       "Simplify the surd: \\(\\sqrt{40} = \\sqrt{4}\\sqrt{10} = 2\\sqrt{10}\\).",
       "\\(x = \\dfrac{4 \\pm 2\\sqrt{10}}{4} = 1 \\pm \\dfrac{1}{2}\\sqrt{10}\\)."
      ],
      "a": "\\(x = 1 \\pm \\frac{1}{2}\\sqrt{10}\\)"
     },
     {
      "t": "chk",
      "q": "Solve \\(x^2 + 4x - 1 = 0\\) by completing the square. Give exact answers.",
      "v": [
       0.2360679774997898,
       -4.23606797749979
      ],
      "a": "\\(x = -2 \\pm \\sqrt{5}\\)",
      "why": "\\((x + 2)^2 - 4 - 1 = 0\\), so \\((x + 2)^2 = 5\\), \\(x + 2 = \\pm\\sqrt{5}\\) and \\(x = -2 \\pm \\sqrt{5}\\). Don't forget the \\(\\pm\\).",
      "hint": "two values, for example -2+√5, -2-√5"
     }
    ]
   },
   {
    "h": "Hidden quadratics",
    "b": [
     {
      "t": "p",
      "x": "Some equations are quadratics in disguise. If one power is **double** another, substitute for the smaller one:"
     },
     {
      "t": "table",
      "head": [
       "Equation contains",
       "Substitute",
       "Because"
      ],
      "rows": [
       [
        "\\(x^4\\) and \\(x^2\\)",
        "\\(y = x^2\\)",
        "\\(x^4 = (x^2)^2\\)"
       ],
       [
        "\\(x\\) and \\(\\sqrt{x}\\)",
        "\\(y = \\sqrt{x}\\)",
        "\\(x = (\\sqrt{x})^2\\)"
       ],
       [
        "\\(x^{\\frac{2}{3}}\\) and \\(x^{\\frac{1}{3}}\\)",
        "\\(y = x^{\\frac{1}{3}}\\)",
        "\\(x^{\\frac{2}{3}} = (x^{\\frac{1}{3}})^2\\)"
       ],
       [
        "\\(2^{2x}\\) and \\(2^x\\)",
        "\\(y = 2^x\\)",
        "\\(2^{2x} = (2^x)^2\\)"
       ]
      ]
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Solve \\(x^4 - 5x^2 + 4 = 0\\).",
      "s": [
       "Let \\(y = x^2\\): \\(y^2 - 5y + 4 = 0\\), so \\((y - 1)(y - 4) = 0\\).",
       "\\(y = 1\\) or \\(y = 4\\).",
       "Back to \\(x\\): \\(x^2 = 1\\) gives \\(x = \\pm 1\\); \\(x^2 = 4\\) gives \\(x = \\pm 2\\). Four solutions."
      ],
      "a": "\\(x = -2, -1, 1, 2\\)"
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Solve \\(2x^{\\frac{2}{3}} - 7x^{\\frac{1}{3}} - 4 = 0\\).",
      "s": [
       "Let \\(y = x^{\\frac{1}{3}}\\), so \\(x^{\\frac{2}{3}} = y^2\\): \\(2y^2 - 7y - 4 = 0\\).",
       "Factorise: \\((2y + 1)(y - 4) = 0\\), so \\(y = -\\frac{1}{2}\\) or \\(y = 4\\).",
       "Is \\(y = -\\frac{1}{2}\\) allowed? \\(y\\) is a **cube** root, and cube roots of negative numbers exist, so yes.",
       "Cube to get \\(x\\): \\(x = \\left(-\\frac{1}{2}\\right)^3 = -\\frac{1}{8}\\), and \\(x = 4^3 = 64\\)."
      ],
      "a": "\\(x = -\\frac{1}{8}\\) or \\(x = 64\\)"
     },
     {
      "t": "mis",
      "w": "Always reject a negative value of \\(y\\).",
      "r": "Reject it only when your substitution can't be negative.",
      "why": "\\(y = x^2\\), \\(y = \\sqrt{x}\\) and \\(y = 2^x\\) are never negative, so a negative \\(y\\) gives no solution. \\(y = x^{\\frac{1}{3}}\\) can be negative, so keep it. Ask the question every time."
     },
     {
      "t": "chk",
      "q": "Solve \\(x - 3\\sqrt{x} - 10 = 0\\).",
      "v": [
       25
      ],
      "a": "\\(x = 25\\)",
      "why": "Let \\(y = \\sqrt{x}\\): \\(y^2 - 3y - 10 = 0\\), \\((y - 5)(y + 2) = 0\\). \\(\\sqrt{x} = -2\\) is impossible, so \\(\\sqrt{x} = 5\\) and \\(x = 25\\)."
     }
    ]
   }
  ],
  "sum": [
   "\\(x^2 + bx = \\left(x + \\frac{b}{2}\\right)^2 - \\left(\\frac{b}{2}\\right)^2\\): halve, bracket, subtract the square.",
   "With \\(ax^2\\): factor \\(a\\) out of the \\(x\\) terms only, complete the square, then multiply \\(a\\) into both parts.",
   "\\(a(x + p)^2 + q\\) has turning point \\((-p, q)\\); \\(q\\) is the min (if \\(a > 0\\)) or max (if \\(a < 0\\)).",
   "Hidden quadratic: substitute for the smaller power, solve, convert back, and reject only the values your substitution can't take."
  ],
  "exam": "In the real papers: tested in 6 of the 6 WMA11 sessions from Oct 2023 to Jun 2025, about 6 marks a paper when it comes up, often inside a longer question."
 },
 "ma-p1-alg.4": {
  "mins": 25,
  "goal": "solve a linear and a quadratic equation simultaneously, give the solutions as matching pairs, see them as intersection points, and use the discriminant to decide whether a line crosses, touches or misses a curve.",
  "know": [
   "Solving two linear simultaneous equations.",
   "Expanding brackets such as \\((5 - x)^2\\), and solving quadratics.",
   "The discriminant (quadratic graphs lesson)."
  ],
  "parts": [
   {
    "h": "What the solutions mean",
    "b": [
     {
      "t": "p",
      "x": "Each equation is a graph. A pair \\((x, y)\\) that satisfies **both** is a point on **both** graphs: an intersection. A line and a parabola can meet in 2 points, 1 point or none, so you expect up to two pairs of answers."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 346\" role=\"img\" aria-label=\"The parabola y = x^2 - 1 and the line y = x + 1 cross at (-1, 0) and (2, 3)\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"212.0\" x2=\"404\" y2=\"212.0\"/><path class=\"ax\" d=\"M404,212.0 l-7,-4 M404,212.0 l-7,4\"/><line class=\"ax\" x1=\"192.2\" y1=\"282\" x2=\"192.2\" y2=\"16\"/><path class=\"ax\" d=\"M192.2,16 l-4,7 M192.2,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"230.0\">x</text><text class=\"i\" x=\"199.2\" y=\"22\">y</text><path class=\"c1\" d=\"M32.9,21.0 L35.2,26.1 L37.5,32.4 L39.8,38.6 L42.1,44.8 L44.4,50.8 L46.7,56.7 L49.0,62.6 L51.3,68.3 L53.6,74.0 L55.9,79.5 L58.2,85.0 L60.5,90.4 L62.8,95.7 L65.1,100.9 L67.4,106.0 L69.7,111.0 L72.0,115.9 L74.3,120.7 L76.6,125.4 L78.9,130.1 L81.2,134.6 L83.5,139.0 L85.8,143.4 L88.1,147.7 L90.4,151.8 L92.7,155.9 L95.0,159.9 L97.3,163.8 L99.6,167.6 L101.9,171.3 L104.2,174.9 L106.5,178.4 L108.8,181.8 L111.1,185.1 L113.4,188.4 L115.7,191.5 L118.0,194.6 L120.3,197.5 L122.6,200.4 L124.9,203.2 L127.2,205.8 L129.5,208.4 L131.8,210.9 L134.1,213.3 L136.4,215.6 L138.7,217.8 L141.0,219.9 L143.3,222.0 L145.6,223.9 L147.9,225.7 L150.2,227.5 L152.5,229.1 L154.8,230.7 L157.1,232.2 L159.4,233.5 L161.7,234.8 L164.0,236.0 L166.3,237.1 L168.6,238.1 L170.9,239.0 L173.2,239.8 L175.5,240.5 L177.8,241.2 L180.1,241.7 L182.4,242.2 L184.7,242.5 L187.0,242.8 L189.3,242.9 L191.6,243.0 L193.9,243.0 L196.2,242.9 L198.5,242.7 L200.8,242.3 L203.1,242.0 L205.4,241.5 L207.7,240.9 L210.0,240.2 L212.3,239.4 L214.6,238.6 L216.9,237.6 L219.2,236.6 L221.5,235.4 L223.8,234.2 L226.1,232.9 L228.4,231.5 L230.7,230.0 L233.0,228.3 L235.3,226.6 L237.6,224.9 L239.9,223.0 L242.2,221.0 L244.5,218.9 L246.8,216.8 L249.1,214.5 L251.4,212.2 L253.7,209.7 L256.0,207.2 L258.3,204.5 L260.6,201.8 L262.9,199.0 L265.2,196.1 L267.5,193.1 L269.8,190.0 L272.1,186.8 L274.4,183.5 L276.7,180.2 L279.0,176.7 L281.3,173.1 L283.6,169.5 L285.9,165.7 L288.2,161.9 L290.5,158.0 L292.8,153.9 L295.1,149.8 L297.4,145.6 L299.7,141.3 L302.0,136.9 L304.3,132.4 L306.6,127.8 L308.9,123.1 L311.2,118.4 L313.5,113.5 L315.8,108.6 L318.1,103.5 L320.4,98.4 L322.7,93.1 L325.0,87.8 L327.3,82.4 L329.6,76.9 L331.9,71.3 L334.2,65.6 L336.5,59.8 L338.8,53.9 L341.1,47.9 L343.4,41.8 L345.7,35.7 L348.0,29.4 L350.3,23.0 L352.6,21.0\"/><path class=\"c2\" d=\"M26.0,267.8 L28.3,266.6 L30.6,265.4 L32.9,264.2 L35.2,263.0 L37.5,261.8 L39.8,260.6 L42.1,259.4 L44.4,258.2 L46.7,257.0 L49.0,255.8 L51.3,254.6 L53.6,253.4 L55.9,252.2 L58.2,251.0 L60.5,249.8 L62.8,248.6 L65.1,247.4 L67.4,246.2 L69.7,245.0 L72.0,243.8 L74.3,242.6 L76.6,241.4 L78.9,240.2 L81.2,239.0 L83.5,237.8 L85.8,236.6 L88.1,235.4 L90.4,234.2 L92.7,233.0 L95.0,231.8 L97.3,230.6 L99.6,229.4 L101.9,228.2 L104.2,227.0 L106.5,225.8 L108.8,224.6 L111.1,223.4 L113.4,222.2 L115.7,221.0 L118.0,219.8 L120.3,218.5 L122.6,217.3 L124.9,216.1 L127.2,214.9 L129.5,213.7 L131.8,212.5 L134.1,211.3 L136.4,210.1 L138.7,208.9 L141.0,207.7 L143.3,206.5 L145.6,205.3 L147.9,204.1 L150.2,202.9 L152.5,201.7 L154.8,200.5 L157.1,199.3 L159.4,198.1 L161.7,196.9 L164.0,195.7 L166.3,194.5 L168.6,193.3 L170.9,192.1 L173.2,190.9 L175.5,189.7 L177.8,188.5 L180.1,187.3 L182.4,186.1 L184.7,184.9 L187.0,183.7 L189.3,182.5 L191.6,181.3 L193.9,180.1 L196.2,178.9 L198.5,177.7 L200.8,176.5 L203.1,175.3 L205.4,174.1 L207.7,172.9 L210.0,171.7 L212.3,170.5 L214.6,169.3 L216.9,168.1 L219.2,166.9 L221.5,165.7 L223.8,164.5 L226.1,163.3 L228.4,162.1 L230.7,160.9 L233.0,159.7 L235.3,158.5 L237.6,157.3 L239.9,156.1 L242.2,154.9 L244.5,153.7 L246.8,152.5 L249.1,151.3 L251.4,150.1 L253.7,148.9 L256.0,147.7 L258.3,146.5 L260.6,145.3 L262.9,144.1 L265.2,142.9 L267.5,141.7 L269.8,140.5 L272.1,139.3 L274.4,138.1 L276.7,136.9 L279.0,135.7 L281.3,134.5 L283.6,133.3 L285.9,132.1 L288.2,130.9 L290.5,129.7 L292.8,128.5 L295.1,127.3 L297.4,126.1 L299.7,124.9 L302.0,123.7 L304.3,122.4 L306.6,121.2 L308.9,120.0 L311.2,118.8 L313.5,117.6 L315.8,116.4 L318.1,115.2 L320.4,114.0 L322.7,112.8 L325.0,111.6 L327.3,110.4 L329.6,109.2 L331.9,108.0 L334.2,106.8 L336.5,105.6 L338.8,104.4 L341.1,103.2 L343.4,102.0 L345.7,100.8 L348.0,99.6 L350.3,98.4 L352.6,97.2 L354.9,96.0 L357.2,94.8 L359.5,93.6 L361.8,92.4 L364.1,91.2 L366.4,90.0 L368.7,88.8 L371.0,87.6 L373.3,86.4 L375.6,85.2 L377.9,84.0 L380.2,82.8 L382.5,81.6 L384.8,80.4 L387.1,79.2 L389.4,78.0 L391.7,76.8 L394.0,75.6\"/><circle class=\"pt\" cx=\"132.8\" cy=\"212.0\" r=\"4\"/><circle class=\"pt\" cx=\"310.9\" cy=\"119.0\" r=\"4\"/><text class=\"\" x=\"122.8\" y=\"202.0\" text-anchor=\"end\">(−1, 0)</text><text class=\"\" x=\"322.9\" y=\"123.0\" text-anchor=\"start\">(2, 3)</text><line class=\"c1\" x1=\"40\" y1=\"304\" x2=\"62\" y2=\"304\"/><text x=\"68\" y=\"309\">y = x² − 1</text><line class=\"c2\" x1=\"40\" y1=\"324\" x2=\"62\" y2=\"324\"/><text x=\"68\" y=\"329\">y = x + 1</text></svg>",
      "cap": "Solving \\(y = x^2 - 1\\) and \\(y = x + 1\\) together finds the two crossing points."
     },
     {
      "t": "p",
      "x": "Check: set the two \\(y\\)s equal, \\(x^2 - 1 = x + 1\\), so \\(x^2 - x - 2 = 0\\), \\((x - 2)(x + 1) = 0\\). \\(x = 2\\) gives \\(y = 3\\); \\(x = -1\\) gives \\(y = 0\\). These are the points on the graph."
     }
    ]
   },
   {
    "h": "The method: substitute the linear into the quadratic",
    "b": [
     {
      "t": "list",
      "x": [
       "Rearrange the **linear** equation to make \\(x\\) or \\(y\\) the subject (choose whichever avoids fractions).",
       "Substitute into the quadratic equation. Expand and simplify to \\(ax^2 + bx + c = 0\\).",
       "Solve the quadratic.",
       "Substitute each value back into the **linear** equation to find its partner. Write the answers as pairs."
      ]
     },
     {
      "t": "ex",
      "lvl": "Foundation",
      "q": "Solve the simultaneous equations \\(x + y = 5\\) and \\(x^2 + y^2 = 13\\).",
      "s": [
       "From the linear equation: \\(y = 5 - x\\).",
       "Substitute: \\(x^2 + (5 - x)^2 = 13\\). Expand: \\(x^2 + 25 - 10x + x^2 = 13\\).",
       "Simplify: \\(2x^2 - 10x + 12 = 0\\), so \\(x^2 - 5x + 6 = 0\\), \\((x - 2)(x - 3) = 0\\).",
       "\\(x = 2\\): \\(y = 5 - 2 = 3\\). \\(x = 3\\): \\(y = 2\\)."
      ],
      "a": "\\(x = 2, y = 3\\) or \\(x = 3, y = 2\\)"
     },
     {
      "t": "mis",
      "w": "Substitute back into the quadratic to find \\(y\\).",
      "r": "Always substitute back into the **linear** equation.",
      "why": "The quadratic can give two \\(y\\) values for one \\(x\\) (here \\(y^2 = 9\\) gives \\(y = \\pm 3\\)), which creates wrong pairs. The linear equation gives exactly one partner."
     },
     {
      "t": "mis",
      "w": "\\((5 - x)^2 = 25 - x^2\\)",
      "r": "\\((5 - x)^2 = 25 - 10x + x^2\\)",
      "why": "Write the bracket out twice and expand all four terms. The middle term is where most marks are lost."
     }
    ]
   },
   {
    "h": "Exam-style practice",
    "b": [
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Solve the simultaneous equations \\(2x + y = 1\\) and \\(x^2 + xy + y^2 = 7\\).",
      "s": [
       "Make \\(y\\) the subject (no fractions): \\(y = 1 - 2x\\).",
       "Substitute: \\(x^2 + x(1 - 2x) + (1 - 2x)^2 = 7\\).",
       "Expand each part: \\(x^2 + x - 2x^2 + 1 - 4x + 4x^2 = 7\\).",
       "Collect: \\(3x^2 - 3x + 1 = 7\\), so \\(3x^2 - 3x - 6 = 0\\), which is \\(x^2 - x - 2 = 0\\).",
       "\\((x - 2)(x + 1) = 0\\): \\(x = 2\\) or \\(x = -1\\).",
       "Partners from \\(y = 1 - 2x\\): \\(x = 2\\) gives \\(y = -3\\); \\(x = -1\\) gives \\(y = 3\\)."
      ],
      "a": "\\(x = 2, y = -3\\) or \\(x = -1, y = 3\\)"
     },
     {
      "t": "chk",
      "q": "Solve \\(x - 2y = 1\\) and \\(x^2 + 4y^2 = 25\\). Type both pairs, for example (1, 2), (3, 4).",
      "v": [
       -3,
       -2,
       4,
       1.5
      ],
      "a": "\\((-3, -2)\\) and \\(\\left(4, \\frac{3}{2}\\right)\\)",
      "why": "\\(x = 1 + 2y\\). Then \\((1 + 2y)^2 + 4y^2 = 25\\) gives \\(8y^2 + 4y - 24 = 0\\), so \\(2y^2 + y - 6 = 0\\), \\((2y - 3)(y + 2) = 0\\). \\(y = \\frac{3}{2}\\) gives \\(x = 4\\); \\(y = -2\\) gives \\(x = -3\\).",
      "hint": "two pairs of coordinates"
     }
    ]
   },
   {
    "h": "Crossing, touching or missing: the discriminant again",
    "b": [
     {
      "t": "p",
      "x": "After substituting, you get a quadratic. Its number of roots is the number of meeting points. So the discriminant of that quadratic tells you how the line and curve meet, without solving anything."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 386\" role=\"img\" aria-label=\"The curve y = x^2 + 3 with three parallel lines: y = 2x + 5 crosses it twice, y = 2x + 2 touches it at (1, 4), and y = 2x misses it\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"240.2\" x2=\"404\" y2=\"240.2\"/><path class=\"ax\" d=\"M404,240.2 l-7,-4 M404,240.2 l-7,4\"/><line class=\"ax\" x1=\"170.6\" y1=\"282\" x2=\"170.6\" y2=\"16\"/><path class=\"ax\" d=\"M170.6,16 l-4,7 M170.6,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"258.2\">x</text><text class=\"i\" x=\"177.6\" y=\"22\">y</text><path class=\"c1\" d=\"M26.0,63.4 L28.3,66.9 L30.6,70.3 L32.9,73.6 L35.2,76.9 L37.5,80.1 L39.8,83.3 L42.1,86.4 L44.4,89.4 L46.7,92.4 L49.0,95.4 L51.3,98.3 L53.6,101.1 L55.9,103.9 L58.2,106.6 L60.5,109.3 L62.8,111.9 L65.1,114.5 L67.4,117.0 L69.7,119.4 L72.0,121.8 L74.3,124.2 L76.6,126.4 L78.9,128.7 L81.2,130.8 L83.5,133.0 L85.8,135.0 L88.1,137.0 L90.4,139.0 L92.7,140.9 L95.0,142.7 L97.3,144.5 L99.6,146.2 L101.9,147.9 L104.2,149.5 L106.5,151.1 L108.8,152.6 L111.1,154.1 L113.4,155.5 L115.7,156.8 L118.0,158.1 L120.3,159.4 L122.6,160.5 L124.9,161.7 L127.2,162.7 L129.5,163.7 L131.8,164.7 L134.1,165.6 L136.4,166.4 L138.7,167.2 L141.0,168.0 L143.3,168.7 L145.6,169.3 L147.9,169.9 L150.2,170.4 L152.5,170.8 L154.8,171.2 L157.1,171.6 L159.4,171.9 L161.7,172.1 L164.0,172.3 L166.3,172.5 L168.6,172.5 L170.9,172.5 L173.2,172.5 L175.5,172.4 L177.8,172.3 L180.1,172.1 L182.4,171.8 L184.7,171.5 L187.0,171.1 L189.3,170.7 L191.6,170.2 L193.9,169.7 L196.2,169.1 L198.5,168.5 L200.8,167.8 L203.1,167.0 L205.4,166.2 L207.7,165.3 L210.0,164.4 L212.3,163.5 L214.6,162.4 L216.9,161.3 L219.2,160.2 L221.5,159.0 L223.8,157.8 L226.1,156.4 L228.4,155.1 L230.7,153.7 L233.0,152.2 L235.3,150.7 L237.6,149.1 L239.9,147.5 L242.2,145.8 L244.5,144.0 L246.8,142.2 L249.1,140.3 L251.4,138.4 L253.7,136.5 L256.0,134.4 L258.3,132.4 L260.6,130.2 L262.9,128.0 L265.2,125.8 L267.5,123.5 L269.8,121.1 L272.1,118.7 L274.4,116.3 L276.7,113.7 L279.0,111.2 L281.3,108.5 L283.6,105.8 L285.9,103.1 L288.2,100.3 L290.5,97.5 L292.8,94.5 L295.1,91.6 L297.4,88.6 L299.7,85.5 L302.0,82.4 L304.3,79.2 L306.6,75.9 L308.9,72.6 L311.2,69.3 L313.5,65.9 L315.8,62.4 L318.1,58.9 L320.4,55.3 L322.7,51.7 L325.0,48.0 L327.3,44.3 L329.6,40.5 L331.9,36.7 L334.2,32.8 L336.5,28.8 L338.8,24.8 L341.1,21.0\"/><path class=\"c3\" d=\"M46.7,279.0 L49.0,278.5 L51.3,276.9 L53.6,275.4 L55.9,273.8 L58.2,272.2 L60.5,270.6 L62.8,269.0 L65.1,267.5 L67.4,265.9 L69.7,264.3 L72.0,262.7 L74.3,261.1 L76.6,259.6 L78.9,258.0 L81.2,256.4 L83.5,254.8 L85.8,253.3 L88.1,251.7 L90.4,250.1 L92.7,248.5 L95.0,246.9 L97.3,245.4 L99.6,243.8 L101.9,242.2 L104.2,240.6 L106.5,239.1 L108.8,237.5 L111.1,235.9 L113.4,234.3 L115.7,232.7 L118.0,231.2 L120.3,229.6 L122.6,228.0 L124.9,226.4 L127.2,224.9 L129.5,223.3 L131.8,221.7 L134.1,220.1 L136.4,218.5 L138.7,217.0 L141.0,215.4 L143.3,213.8 L145.6,212.2 L147.9,210.6 L150.2,209.1 L152.5,207.5 L154.8,205.9 L157.1,204.3 L159.4,202.8 L161.7,201.2 L164.0,199.6 L166.3,198.0 L168.6,196.4 L170.9,194.9 L173.2,193.3 L175.5,191.7 L177.8,190.1 L180.1,188.6 L182.4,187.0 L184.7,185.4 L187.0,183.8 L189.3,182.2 L191.6,180.7 L193.9,179.1 L196.2,177.5 L198.5,175.9 L200.8,174.3 L203.1,172.8 L205.4,171.2 L207.7,169.6 L210.0,168.0 L212.3,166.5 L214.6,164.9 L216.9,163.3 L219.2,161.7 L221.5,160.1 L223.8,158.6 L226.1,157.0 L228.4,155.4 L230.7,153.8 L233.0,152.3 L235.3,150.7 L237.6,149.1 L239.9,147.5 L242.2,145.9 L244.5,144.4 L246.8,142.8 L249.1,141.2 L251.4,139.6 L253.7,138.1 L256.0,136.5 L258.3,134.9 L260.6,133.3 L262.9,131.7 L265.2,130.2 L267.5,128.6 L269.8,127.0 L272.1,125.4 L274.4,123.8 L276.7,122.3 L279.0,120.7 L281.3,119.1 L283.6,117.5 L285.9,116.0 L288.2,114.4 L290.5,112.8 L292.8,111.2 L295.1,109.6 L297.4,108.1 L299.7,106.5 L302.0,104.9 L304.3,103.3 L306.6,101.8 L308.9,100.2 L311.2,98.6 L313.5,97.0 L315.8,95.4 L318.1,93.9 L320.4,92.3 L322.7,90.7 L325.0,89.1 L327.3,87.5 L329.6,86.0 L331.9,84.4 L334.2,82.8 L336.5,81.2 L338.8,79.7 L341.1,78.1 L343.4,76.5 L345.7,74.9 L348.0,73.3 L350.3,71.8 L352.6,70.2 L354.9,68.6 L357.2,67.0 L359.5,65.5 L361.8,63.9 L364.1,62.3 L366.4,60.7 L368.7,59.1 L371.0,57.6 L373.3,56.0 L375.6,54.4 L377.9,52.8 L380.2,51.3 L382.5,49.7 L384.8,48.1 L387.1,46.5 L389.4,44.9 L391.7,43.4 L394.0,41.8\"/><path class=\"c2\" d=\"M26.0,226.7 L28.3,225.1 L30.6,223.5 L32.9,221.9 L35.2,220.3 L37.5,218.8 L39.8,217.2 L42.1,215.6 L44.4,214.0 L46.7,212.5 L49.0,210.9 L51.3,209.3 L53.6,207.7 L55.9,206.1 L58.2,204.6 L60.5,203.0 L62.8,201.4 L65.1,199.8 L67.4,198.2 L69.7,196.7 L72.0,195.1 L74.3,193.5 L76.6,191.9 L78.9,190.4 L81.2,188.8 L83.5,187.2 L85.8,185.6 L88.1,184.0 L90.4,182.5 L92.7,180.9 L95.0,179.3 L97.3,177.7 L99.6,176.2 L101.9,174.6 L104.2,173.0 L106.5,171.4 L108.8,169.8 L111.1,168.3 L113.4,166.7 L115.7,165.1 L118.0,163.5 L120.3,161.9 L122.6,160.4 L124.9,158.8 L127.2,157.2 L129.5,155.6 L131.8,154.1 L134.1,152.5 L136.4,150.9 L138.7,149.3 L141.0,147.7 L143.3,146.2 L145.6,144.6 L147.9,143.0 L150.2,141.4 L152.5,139.9 L154.8,138.3 L157.1,136.7 L159.4,135.1 L161.7,133.5 L164.0,132.0 L166.3,130.4 L168.6,128.8 L170.9,127.2 L173.2,125.7 L175.5,124.1 L177.8,122.5 L180.1,120.9 L182.4,119.3 L184.7,117.8 L187.0,116.2 L189.3,114.6 L191.6,113.0 L193.9,111.4 L196.2,109.9 L198.5,108.3 L200.8,106.7 L203.1,105.1 L205.4,103.6 L207.7,102.0 L210.0,100.4 L212.3,98.8 L214.6,97.2 L216.9,95.7 L219.2,94.1 L221.5,92.5 L223.8,90.9 L226.1,89.4 L228.4,87.8 L230.7,86.2 L233.0,84.6 L235.3,83.0 L237.6,81.5 L239.9,79.9 L242.2,78.3 L244.5,76.7 L246.8,75.1 L249.1,73.6 L251.4,72.0 L253.7,70.4 L256.0,68.8 L258.3,67.3 L260.6,65.7 L262.9,64.1 L265.2,62.5 L267.5,60.9 L269.8,59.4 L272.1,57.8 L274.4,56.2 L276.7,54.6 L279.0,53.1 L281.3,51.5 L283.6,49.9 L285.9,48.3 L288.2,46.7 L290.5,45.2 L292.8,43.6 L295.1,42.0 L297.4,40.4 L299.7,38.9 L302.0,37.3 L304.3,35.7 L306.6,34.1 L308.9,32.5 L311.2,31.0 L313.5,29.4 L315.8,27.8 L318.1,26.2 L320.4,24.6 L322.7,23.1 L325.0,21.5 L327.3,21.0\"/><path class=\"c2 dash\" d=\"M113.4,279.0 L115.7,277.8 L118.0,276.3 L120.3,274.7 L122.6,273.1 L124.9,271.5 L127.2,269.9 L129.5,268.4 L131.8,266.8 L134.1,265.2 L136.4,263.6 L138.7,262.1 L141.0,260.5 L143.3,258.9 L145.6,257.3 L147.9,255.7 L150.2,254.2 L152.5,252.6 L154.8,251.0 L157.1,249.4 L159.4,247.8 L161.7,246.3 L164.0,244.7 L166.3,243.1 L168.6,241.5 L170.9,240.0 L173.2,238.4 L175.5,236.8 L177.8,235.2 L180.1,233.6 L182.4,232.1 L184.7,230.5 L187.0,228.9 L189.3,227.3 L191.6,225.8 L193.9,224.2 L196.2,222.6 L198.5,221.0 L200.8,219.4 L203.1,217.9 L205.4,216.3 L207.7,214.7 L210.0,213.1 L212.3,211.5 L214.6,210.0 L216.9,208.4 L219.2,206.8 L221.5,205.2 L223.8,203.7 L226.1,202.1 L228.4,200.5 L230.7,198.9 L233.0,197.3 L235.3,195.8 L237.6,194.2 L239.9,192.6 L242.2,191.0 L244.5,189.5 L246.8,187.9 L249.1,186.3 L251.4,184.7 L253.7,183.1 L256.0,181.6 L258.3,180.0 L260.6,178.4 L262.9,176.8 L265.2,175.3 L267.5,173.7 L269.8,172.1 L272.1,170.5 L274.4,168.9 L276.7,167.4 L279.0,165.8 L281.3,164.2 L283.6,162.6 L285.9,161.0 L288.2,159.5 L290.5,157.9 L292.8,156.3 L295.1,154.7 L297.4,153.2 L299.7,151.6 L302.0,150.0 L304.3,148.4 L306.6,146.8 L308.9,145.3 L311.2,143.7 L313.5,142.1 L315.8,140.5 L318.1,139.0 L320.4,137.4 L322.7,135.8 L325.0,134.2 L327.3,132.6 L329.6,131.1 L331.9,129.5 L334.2,127.9 L336.5,126.3 L338.8,124.7 L341.1,123.2 L343.4,121.6 L345.7,120.0 L348.0,118.4 L350.3,116.9 L352.6,115.3 L354.9,113.7 L357.2,112.1 L359.5,110.5 L361.8,109.0 L364.1,107.4 L366.4,105.8 L368.7,104.2 L371.0,102.7 L373.3,101.1 L375.6,99.5 L377.9,97.9 L380.2,96.3 L382.5,94.8 L384.8,93.2 L387.1,91.6 L389.4,90.0 L391.7,88.5 L394.0,86.9\"/><circle class=\"pt1\" cx=\"236.3\" cy=\"150.0\" r=\"4\"/><text class=\"a1\" x=\"248.3\" y=\"164.0\" text-anchor=\"start\">touches at (1, 4)</text><line class=\"c1\" x1=\"40\" y1=\"304\" x2=\"62\" y2=\"304\"/><text x=\"68\" y=\"309\">y = x² + 3</text><line class=\"c2\" x1=\"40\" y1=\"324\" x2=\"62\" y2=\"324\"/><text x=\"68\" y=\"329\">y = 2x + 5: meets twice</text><line class=\"c3\" x1=\"40\" y1=\"344\" x2=\"62\" y2=\"344\"/><text x=\"68\" y=\"349\">y = 2x + 2: tangent</text><line class=\"c2 dash\" x1=\"40\" y1=\"364\" x2=\"62\" y2=\"364\"/><text x=\"68\" y=\"369\">y = 2x: misses</text></svg>",
      "cap": "Three parallel lines and \\(y = x^2 + 3\\). Setting \\(x^2 + 3 = 2x + k\\) gives \\(x^2 - 2x + (3 - k) = 0\\), with discriminant \\(4 - 4(3 - k) = 4k - 8\\)."
     },
     {
      "t": "key",
      "x": "After substituting: \\(b^2 - 4ac > 0\\), the line crosses the curve twice; \\(= 0\\), the line is a **tangent** (touches once); \\(< 0\\), the line misses."
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "The line \\(y = mx - 2\\) is a tangent to the curve \\(y = x^2 + 2x + 2\\). Find the possible values of \\(m\\), and the point where each tangent touches the curve.",
      "s": [
       "Set equal: \\(x^2 + 2x + 2 = mx - 2\\), so \\(x^2 + (2 - m)x + 4 = 0\\).",
       "Tangent means one repeated root: \\(b^2 - 4ac = 0\\). Here \\(a = 1\\), \\(b = 2 - m\\), \\(c = 4\\): \\((2 - m)^2 - 16 = 0\\).",
       "\\((2 - m)^2 = 16\\), so \\(2 - m = 4\\) or \\(2 - m = -4\\): \\(m = -2\\) or \\(m = 6\\).",
       "\\(m = 6\\): \\(x^2 - 4x + 4 = 0\\), \\((x - 2)^2 = 0\\), \\(x = 2\\), \\(y = 6(2) - 2 = 10\\). Point \\((2, 10)\\).",
       "\\(m = -2\\): \\(x^2 + 4x + 4 = 0\\), \\((x + 2)^2 = 0\\), \\(x = -2\\), \\(y = -2(-2) - 2 = 2\\). Point \\((-2, 2)\\)."
      ],
      "a": "\\(m = 6\\), touching at \\((2, 10)\\); \\(m = -2\\), touching at \\((-2, 2)\\)"
     },
     {
      "t": "chk",
      "q": "Find the value of \\(k\\) for which the line \\(y = x + k\\) is a tangent to \\(y = x^2 - 3x + 2\\).",
      "v": [
       -2
      ],
      "a": "\\(k = -2\\)",
      "why": "\\(x^2 - 3x + 2 = x + k\\) gives \\(x^2 - 4x + (2 - k) = 0\\). Tangent: \\(16 - 4(2 - k) = 0\\), so \\(8 + 4k = 0\\) and \\(k = -2\\)."
     },
     {
      "t": "chk",
      "q": "Substituting a line into a curve gives \\(3x^2 - 5x + 4 = 0\\). What does this tell you?",
      "o": [
       "The line crosses the curve twice",
       "The line is a tangent",
       "The line doesn't meet the curve",
       "The line meets the curve at x = 4/3"
      ],
      "c": 2,
      "why": "\\(b^2 - 4ac = 25 - 48 = -23 < 0\\): no real solutions, so no meeting points."
     }
    ]
   }
  ],
  "sum": [
   "Solutions of simultaneous equations are the intersection points of their graphs.",
   "Make \\(x\\) or \\(y\\) the subject of the linear equation, substitute into the quadratic, solve, then find partners from the linear equation. Give answers as pairs.",
   "Expand brackets like \\((1 - 2x)^2\\) fully: the middle term is the usual slip.",
   "The discriminant of the substituted quadratic: \\(> 0\\) crosses twice, \\(= 0\\) tangent, \\(< 0\\) misses."
  ],
  "exam": "In the real papers: tested in 5 of the 6 WMA11 sessions from Oct 2023 to Jun 2025, about 4 marks a paper when it comes up, often inside a longer question."
 },
 "ma-p1-alg.5": {
  "mins": 25,
  "goal": "solve linear and quadratic inequalities correctly every time by sketching, combine two inequalities, write answers in set notation, and describe a shaded region on a graph with inequalities.",
  "know": [
   "Solving linear equations, and factorising quadratics.",
   "Sketching a quadratic (quadratic graphs lesson).",
   "The discriminant, for the last part."
  ],
  "parts": [
   {
    "h": "Linear inequalities: one rule to remember",
    "b": [
     {
      "t": "p",
      "x": "Solve an inequality like an equation: add, subtract, multiply or divide both sides. There's one exception. Multiplying or dividing by a **negative** number reverses the inequality. Why? \\(2 < 5\\), but multiply both by \\(-1\\) and \\(-2 > -5\\): the order flips on the number line."
     },
     {
      "t": "ex",
      "lvl": "Foundation",
      "q": "Solve \\(3 - 2x > 7\\).",
      "s": [
       "Subtract 3: \\(-2x > 4\\).",
       "Divide by \\(-2\\) and **flip** the sign: \\(x < -2\\)."
      ],
      "a": "\\(x < -2\\)"
     },
     {
      "t": "chk",
      "q": "Solve \\(5 - 3x \\leq 11\\).",
      "o": [
       "\\(x \\geq -2\\)",
       "\\(x \\leq -2\\)",
       "\\(x \\geq 2\\)",
       "\\(x \\leq 2\\)"
      ],
      "c": 0,
      "why": "\\(-3x \\leq 6\\). Dividing by \\(-3\\) flips the sign: \\(x \\geq -2\\). Check with \\(x = 0\\): \\(5 \\leq 11\\) is true, and 0 is in \\(x \\geq -2\\)."
     }
    ]
   },
   {
    "h": "Quadratic inequalities: always sketch",
    "b": [
     {
      "t": "p",
      "x": "For \\(x^2 - x - 6 < 0\\), don't try to 'solve for \\(x\\)' like an equation. Instead ask: **where is the graph \\(y = x^2 - x - 6\\) below the \\(x\\)-axis?**"
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 300\" role=\"img\" aria-label=\"Graph of y = x^2 - x - 6, crossing the x-axis at -2 and 3. The curve is below the axis between -2 and 3, and above it for x < -2 and x > 3\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"141.1\" x2=\"404\" y2=\"141.1\"/><path class=\"ax\" d=\"M404,141.1 l-7,-4 M404,141.1 l-7,4\"/><line class=\"ax\" x1=\"187.6\" y1=\"282\" x2=\"187.6\" y2=\"16\"/><path class=\"ax\" d=\"M187.6,16 l-4,7 M187.6,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"159.1\">x</text><text class=\"i\" x=\"194.6\" y=\"22\">y</text><path class=\"c1\" d=\"M48.0,21.0 L48.4,22.3 L48.9,23.6 L49.3,24.8 L49.8,26.1 L50.2,27.4 L50.7,28.6 L51.1,29.9 L51.6,31.1 L52.0,32.4 L52.5,33.6 L52.9,34.9 L53.4,36.1 L53.8,37.3 L54.3,38.6 L54.7,39.8 L55.2,41.0 L55.6,42.2 L56.1,43.5 L56.5,44.7 L57.0,45.9 L57.4,47.1 L57.9,48.3 L58.3,49.5 L58.8,50.7 L59.2,51.9 L59.7,53.1 L60.1,54.2 L60.6,55.4 L61.0,56.6 L61.5,57.8 L61.9,58.9 L62.4,60.1 L62.8,61.3 L63.2,62.4 L63.7,63.6 L64.1,64.8 L64.6,65.9 L65.0,67.0 L65.5,68.2 L65.9,69.3 L66.4,70.5 L66.8,71.6 L67.3,72.7 L67.7,73.8 L68.2,75.0 L68.6,76.1 L69.1,77.2 L69.5,78.3 L70.0,79.4 L70.4,80.5 L70.9,81.6 L71.3,82.7 L71.8,83.8 L72.2,84.9 L72.7,86.0 L73.1,87.1 L73.6,88.1 L74.0,89.2 L74.5,90.3 L74.9,91.4 L75.4,92.4 L75.8,93.5 L76.3,94.5 L76.7,95.6 L77.2,96.7 L77.6,97.7 L78.1,98.7 L78.5,99.8 L79.0,100.8 L79.4,101.9 L79.9,102.9 L80.3,103.9 L80.8,104.9 L81.2,105.9 L81.6,107.0 L82.1,108.0 L82.5,109.0 L83.0,110.0 L83.4,111.0 L83.9,112.0 L84.3,113.0 L84.8,114.0 L85.2,115.0 L85.7,115.9 L86.1,116.9 L86.6,117.9 L87.0,118.9 L87.5,119.8 L87.9,120.8 L88.4,121.8 L88.8,122.7 L89.3,123.7 L89.7,124.6 L90.2,125.6 L90.6,126.5 L91.1,127.5 L91.5,128.4 L92.0,129.3 L92.4,130.3 L92.9,131.2 L93.3,132.1 L93.8,133.0 L94.2,133.9 L94.7,134.9 L95.1,135.8 L95.6,136.7 L96.0,137.6 L96.5,138.5 L96.9,139.4 L97.4,140.3 L97.8,141.1\"/><path class=\"c2\" d=\"M97.8,141.1 L99.2,143.9 L100.6,146.6 L102.0,149.3 L103.4,151.9 L104.8,154.5 L106.2,157.1 L107.6,159.7 L109.0,162.2 L110.4,164.7 L111.8,167.1 L113.2,169.5 L114.6,171.9 L116.0,174.2 L117.4,176.5 L118.8,178.8 L120.2,181.0 L121.6,183.2 L123.0,185.4 L124.5,187.5 L125.9,189.6 L127.3,191.6 L128.7,193.7 L130.1,195.7 L131.5,197.6 L132.9,199.5 L134.3,201.4 L135.7,203.3 L137.1,205.1 L138.5,206.9 L139.9,208.6 L141.3,210.3 L142.7,212.0 L144.1,213.6 L145.5,215.3 L146.9,216.8 L148.3,218.4 L149.7,219.9 L151.1,221.3 L152.5,222.8 L153.9,224.2 L155.3,225.5 L156.7,226.9 L158.1,228.2 L159.5,229.4 L160.9,230.7 L162.3,231.9 L163.7,233.0 L165.1,234.1 L166.5,235.2 L167.9,236.3 L169.3,237.3 L170.7,238.3 L172.1,239.2 L173.5,240.2 L174.9,241.0 L176.3,241.9 L177.7,242.7 L179.1,243.5 L180.5,244.2 L182.0,244.9 L183.4,245.6 L184.8,246.3 L186.2,246.9 L187.6,247.4 L189.0,248.0 L190.4,248.5 L191.8,248.9 L193.2,249.4 L194.6,249.8 L196.0,250.1 L197.4,250.5 L198.8,250.8 L200.2,251.0 L201.6,251.2 L203.0,251.4 L204.4,251.6 L205.8,251.7 L207.2,251.8 L208.6,251.8 L210.0,251.9 L211.4,251.8 L212.8,251.8 L214.2,251.7 L215.6,251.6 L217.0,251.4 L218.4,251.2 L219.8,251.0 L221.2,250.8 L222.6,250.5 L224.0,250.1 L225.4,249.8 L226.8,249.4 L228.2,248.9 L229.6,248.5 L231.0,248.0 L232.4,247.4 L233.8,246.9 L235.2,246.3 L236.6,245.6 L238.0,244.9 L239.5,244.2 L240.9,243.5 L242.3,242.7 L243.7,241.9 L245.1,241.0 L246.5,240.2 L247.9,239.2 L249.3,238.3 L250.7,237.3 L252.1,236.3 L253.5,235.2 L254.9,234.1 L256.3,233.0 L257.7,231.9 L259.1,230.7 L260.5,229.4 L261.9,228.2 L263.3,226.9 L264.7,225.5 L266.1,224.2 L267.5,222.8 L268.9,221.3 L270.3,219.9 L271.7,218.4 L273.1,216.8 L274.5,215.3 L275.9,213.6 L277.3,212.0 L278.7,210.3 L280.1,208.6 L281.5,206.9 L282.9,205.1 L284.3,203.3 L285.7,201.4 L287.1,199.5 L288.5,197.6 L289.9,195.7 L291.3,193.7 L292.7,191.6 L294.1,189.6 L295.5,187.5 L297.0,185.4 L298.4,183.2 L299.8,181.0 L301.2,178.8 L302.6,176.5 L304.0,174.2 L305.4,171.9 L306.8,169.5 L308.2,167.1 L309.6,164.7 L311.0,162.2 L312.4,159.7 L313.8,157.1 L315.2,154.5 L316.6,151.9 L318.0,149.3 L319.4,146.6 L320.8,143.9 L322.2,141.1\"/><path class=\"c1\" d=\"M322.2,141.1 L322.6,140.3 L323.1,139.4 L323.5,138.5 L324.0,137.6 L324.4,136.7 L324.9,135.8 L325.3,134.9 L325.8,133.9 L326.2,133.0 L326.7,132.1 L327.1,131.2 L327.6,130.3 L328.0,129.3 L328.5,128.4 L328.9,127.5 L329.4,126.5 L329.8,125.6 L330.3,124.6 L330.7,123.7 L331.2,122.7 L331.6,121.8 L332.1,120.8 L332.5,119.8 L333.0,118.9 L333.4,117.9 L333.9,116.9 L334.3,115.9 L334.8,115.0 L335.2,114.0 L335.7,113.0 L336.1,112.0 L336.6,111.0 L337.0,110.0 L337.5,109.0 L337.9,108.0 L338.4,107.0 L338.8,105.9 L339.2,104.9 L339.7,103.9 L340.1,102.9 L340.6,101.9 L341.0,100.8 L341.5,99.8 L341.9,98.7 L342.4,97.7 L342.8,96.7 L343.3,95.6 L343.7,94.5 L344.2,93.5 L344.6,92.4 L345.1,91.4 L345.5,90.3 L346.0,89.2 L346.4,88.1 L346.9,87.1 L347.3,86.0 L347.8,84.9 L348.2,83.8 L348.7,82.7 L349.1,81.6 L349.6,80.5 L350.0,79.4 L350.5,78.3 L350.9,77.2 L351.4,76.1 L351.8,75.0 L352.3,73.8 L352.7,72.7 L353.2,71.6 L353.6,70.5 L354.1,69.3 L354.5,68.2 L355.0,67.0 L355.4,65.9 L355.9,64.8 L356.3,63.6 L356.8,62.4 L357.2,61.3 L357.6,60.1 L358.1,58.9 L358.5,57.8 L359.0,56.6 L359.4,55.4 L359.9,54.2 L360.3,53.1 L360.8,51.9 L361.2,50.7 L361.7,49.5 L362.1,48.3 L362.6,47.1 L363.0,45.9 L363.5,44.7 L363.9,43.5 L364.4,42.2 L364.8,41.0 L365.3,39.8 L365.7,38.6 L366.2,37.3 L366.6,36.1 L367.1,34.9 L367.5,33.6 L368.0,32.4 L368.4,31.1 L368.9,29.9 L369.3,28.6 L369.8,27.4 L370.2,26.1 L370.7,24.8 L371.1,23.6 L371.6,22.3 L372.0,21.0\"/><path class=\"c2\" style=\"stroke-width:6;opacity:.55\" d=\"M97.8,141.1 L322.2,141.1\"/><circle class=\"open\" cx=\"97.8\" cy=\"141.1\" r=\"4\"/><circle class=\"open\" cx=\"322.2\" cy=\"141.1\" r=\"4\"/><text class=\"\" x=\"91.8\" y=\"159.1\" text-anchor=\"end\">−2</text><text class=\"\" x=\"328.2\" y=\"159.1\" text-anchor=\"start\">3</text><text class=\"a2\" x=\"210.0\" y=\"273.9\" text-anchor=\"middle\">below the axis: −2 &lt; x &lt; 3</text><text class=\"a1\" x=\"35.0\" y=\"41.9\" text-anchor=\"start\">above: x &lt; −2</text><text class=\"a1\" x=\"385.0\" y=\"41.9\" text-anchor=\"end\">above: x &gt; 3</text></svg>",
      "cap": "\\(y = x^2 - x - 6 = (x + 2)(x - 3)\\). Below the axis between the roots; above it outside them."
     },
     {
      "t": "list",
      "x": [
       "Find the **critical values**: solve \\(x^2 - x - 6 = 0\\), so \\(x = -2\\) or \\(x = 3\\).",
       "Sketch: U-shaped, crossing at \\(-2\\) and \\(3\\).",
       "\\(< 0\\) means below the axis: \\(-2 < x < 3\\). \\(> 0\\) would mean above: \\(x < -2\\) or \\(x > 3\\)."
      ]
     },
     {
      "t": "key",
      "x": "For a U-shaped quadratic: **\\(< 0\\) is between the roots** (one inequality, \\(a < x < b\\)); **\\(> 0\\) is outside** (two pieces, \\(x < a\\) or \\(x > b\\)). If unsure, sketch it."
     },
     {
      "t": "mis",
      "w": "\\(x^2 > 9\\) means \\(x > 3\\).",
      "r": "\\(x^2 > 9\\) means \\(x < -3\\) or \\(x > 3\\).",
      "why": "Square-rooting loses the negative side. \\(x = -4\\) gives \\(x^2 = 16 > 9\\). Rearrange to \\(x^2 - 9 > 0\\) and sketch."
     },
     {
      "t": "mis",
      "w": "Write the outside answer as \\(3 < x < -2\\) or '\\(x < -2\\) and \\(x > 3\\)'.",
      "r": "Write \\(x < -2\\) or \\(x > 3\\), or in set notation \\(\\{x : x < -2\\} \\cup \\{x : x > 3\\}\\).",
      "why": "No number is both less than \\(-2\\) and greater than 3, so 'and' is wrong. \\(\\cup\\) means 'or' (union); \\(\\cap\\) means 'and' (intersection)."
     },
     {
      "t": "chk",
      "q": "Solve \\(x^2 - 4x - 12 > 0\\). Type the two critical values.",
      "v": [
       -2,
       6
      ],
      "a": "\\(x < -2\\) or \\(x > 6\\)",
      "why": "\\((x - 6)(x + 2) > 0\\). Critical values \\(-2\\) and \\(6\\). \\(> 0\\) on a U-shape is outside: \\(x < -2\\) or \\(x > 6\\).",
      "hint": "for example x < -2 or x > 6"
     }
    ]
   },
   {
    "h": "Exam-style questions",
    "b": [
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Find the set of values of \\(x\\) for which \\(2x^2 + 5x \\leq 3\\).",
      "s": [
       "Get 0 on one side: \\(2x^2 + 5x - 3 \\leq 0\\).",
       "Critical values: \\((2x - 1)(x + 3) = 0\\), so \\(x = \\frac{1}{2}\\) or \\(x = -3\\).",
       "U-shaped, and we want \\(\\leq 0\\) (on or below the axis): between the roots, including them.",
       "\\(-3 \\leq x \\leq \\frac{1}{2}\\)."
      ],
      "a": "\\(-3 \\leq x \\leq \\frac{1}{2}\\)"
     },
     {
      "t": "p",
      "x": "'Find the set of values' questions often have **two** conditions. Solve each, then find where both are true. A number line helps."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Find the set of values of \\(x\\) for which both \\(4x - 3 > 2x + 4\\) and \\(x^2 - 7x + 10 < 0\\).",
      "s": [
       "First: \\(2x > 7\\), so \\(x > \\frac{7}{2}\\).",
       "Second: \\((x - 2)(x - 5) < 0\\), between the roots: \\(2 < x < 5\\).",
       "Both true: \\(x\\) must be bigger than \\(\\frac{7}{2}\\) and between 2 and 5. The overlap is \\(\\frac{7}{2} < x < 5\\).",
       "In set notation: \\(\\{x : \\frac{7}{2} < x < 5\\}\\)."
      ],
      "a": "\\(\\frac{7}{2} < x < 5\\)"
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Find the set of values of \\(k\\) for which \\(x^2 + kx + 2k - 3 = 0\\) has no real roots.",
      "s": [
       "No real roots: \\(b^2 - 4ac < 0\\). With \\(a = 1\\), \\(b = k\\), \\(c = 2k - 3\\): \\(k^2 - 4(2k - 3) < 0\\).",
       "\\(k^2 - 8k + 12 < 0\\).",
       "Critical values: \\((k - 2)(k - 6) = 0\\), so \\(k = 2\\) or \\(k = 6\\).",
       "U-shaped in \\(k\\), \\(< 0\\): between. \\(2 < k < 6\\)."
      ],
      "a": "\\(2 < k < 6\\)"
     },
     {
      "t": "p",
      "x": "That A* example is the discriminant lesson and this lesson together. It appears in some form on almost every WMA11 paper, so it's worth doing until it's automatic."
     }
    ]
   },
   {
    "h": "Regions on a graph",
    "b": [
     {
      "t": "p",
      "x": "An inequality in \\(x\\) and \\(y\\) describes a **region**. \\(y > x + 1\\) is every point above the line \\(y = x + 1\\); \\(y < x^2 - 2x - 3\\) is every point below the curve. A strict inequality (\\(<\\), \\(>\\)) uses a **dashed** boundary (points on it don't count); \\(\\leq\\) or \\(\\geq\\) uses a solid one."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 346\" role=\"img\" aria-label=\"Region R between the line y = x + 1 (above) and the curve y = x^2 - 2x - 3 (below), from x = -1 to x = 4, with dashed boundaries\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"173.1\" x2=\"404\" y2=\"173.1\"/><path class=\"ax\" d=\"M404,173.1 l-7,-4 M404,173.1 l-7,4\"/><line class=\"ax\" x1=\"142.2\" y1=\"282\" x2=\"142.2\" y2=\"16\"/><path class=\"ax\" d=\"M142.2,16 l-4,7 M142.2,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"191.1\">x</text><text class=\"i\" x=\"149.2\" y=\"22\">y</text><path class=\"shade\" d=\"M93.8,173.1 L95.0,172.6 L96.2,172.1 L97.4,171.5 L98.6,171.0 L99.8,170.5 L101.1,170.0 L102.3,169.4 L103.5,168.9 L104.7,168.4 L105.9,167.9 L107.1,167.3 L108.3,166.8 L109.5,166.3 L110.7,165.8 L111.9,165.2 L113.2,164.7 L114.4,164.2 L115.6,163.7 L116.8,163.1 L118.0,162.6 L119.2,162.1 L120.4,161.6 L121.6,161.0 L122.8,160.5 L124.1,160.0 L125.3,159.5 L126.5,158.9 L127.7,158.4 L128.9,157.9 L130.1,157.4 L131.3,156.8 L132.5,156.3 L133.7,155.8 L134.9,155.3 L136.2,154.7 L137.4,154.2 L138.6,153.7 L139.8,153.2 L141.0,152.6 L142.2,152.1 L143.4,151.6 L144.6,151.1 L145.8,150.5 L147.1,150.0 L148.3,149.5 L149.5,148.9 L150.7,148.4 L151.9,147.9 L153.1,147.4 L154.3,146.8 L155.5,146.3 L156.7,145.8 L157.9,145.3 L159.2,144.7 L160.4,144.2 L161.6,143.7 L162.8,143.2 L164.0,142.6 L165.2,142.1 L166.4,141.6 L167.6,141.1 L168.8,140.5 L170.1,140.0 L171.3,139.5 L172.5,139.0 L173.7,138.4 L174.9,137.9 L176.1,137.4 L177.3,136.9 L178.5,136.3 L179.7,135.8 L180.9,135.3 L182.2,134.8 L183.4,134.2 L184.6,133.7 L185.8,133.2 L187.0,132.7 L188.2,132.1 L189.4,131.6 L190.6,131.1 L191.8,130.6 L193.1,130.0 L194.3,129.5 L195.5,129.0 L196.7,128.5 L197.9,127.9 L199.1,127.4 L200.3,126.9 L201.5,126.4 L202.7,125.8 L203.9,125.3 L205.2,124.8 L206.4,124.3 L207.6,123.7 L208.8,123.2 L210.0,122.7 L211.2,122.2 L212.4,121.6 L213.6,121.1 L214.8,120.6 L216.1,120.1 L217.3,119.5 L218.5,119.0 L219.7,118.5 L220.9,117.9 L222.1,117.4 L223.3,116.9 L224.5,116.4 L225.7,115.8 L226.9,115.3 L228.2,114.8 L229.4,114.3 L230.6,113.7 L231.8,113.2 L233.0,112.7 L234.2,112.2 L235.4,111.6 L236.6,111.1 L237.8,110.6 L239.1,110.1 L240.3,109.5 L241.5,109.0 L242.7,108.5 L243.9,108.0 L245.1,107.4 L246.3,106.9 L247.5,106.4 L248.7,105.9 L249.9,105.3 L251.2,104.8 L252.4,104.3 L253.6,103.8 L254.8,103.2 L256.0,102.7 L257.2,102.2 L258.4,101.7 L259.6,101.1 L260.8,100.6 L262.1,100.1 L263.3,99.6 L264.5,99.0 L265.7,98.5 L266.9,98.0 L268.1,97.5 L269.3,96.9 L270.5,96.4 L271.7,95.9 L272.9,95.4 L274.2,94.8 L275.4,94.3 L276.6,93.8 L277.8,93.3 L279.0,92.7 L280.2,92.2 L281.4,91.7 L282.6,91.2 L283.8,90.6 L285.1,90.1 L286.3,89.6 L287.5,89.1 L288.7,88.5 L289.9,88.0 L291.1,87.5 L292.3,86.9 L293.5,86.4 L294.7,85.9 L295.9,85.4 L297.2,84.8 L298.4,84.3 L299.6,83.8 L300.8,83.3 L302.0,82.7 L303.2,82.2 L304.4,81.7 L305.6,81.2 L306.8,80.6 L308.1,80.1 L309.3,79.6 L310.5,79.1 L311.7,78.5 L312.9,78.0 L314.1,77.5 L315.3,77.0 L316.5,76.4 L317.7,75.9 L318.9,75.4 L320.2,74.9 L321.4,74.3 L322.6,73.8 L323.8,73.3 L325.0,72.8 L326.2,72.2 L327.4,71.7 L328.6,71.2 L329.8,70.7 L331.1,70.1 L332.3,69.6 L333.5,69.1 L334.7,68.6 L335.9,68.0 L335.9,68.0 L334.7,71.2 L333.5,74.3 L332.3,77.4 L331.1,80.4 L329.8,83.5 L328.6,86.5 L327.4,89.5 L326.2,92.4 L325.0,95.3 L323.8,98.2 L322.6,101.1 L321.4,104.0 L320.2,106.8 L318.9,109.6 L317.7,112.4 L316.5,115.1 L315.3,117.8 L314.1,120.5 L312.9,123.2 L311.7,125.8 L310.5,128.4 L309.3,131.0 L308.1,133.6 L306.8,136.1 L305.6,138.6 L304.4,141.1 L303.2,143.6 L302.0,146.0 L300.8,148.4 L299.6,150.8 L298.4,153.1 L297.2,155.5 L295.9,157.8 L294.7,160.0 L293.5,162.3 L292.3,164.5 L291.1,166.7 L289.9,168.9 L288.7,171.0 L287.5,173.1 L286.3,175.2 L285.1,177.3 L283.8,179.3 L282.6,181.3 L281.4,183.3 L280.2,185.3 L279.0,187.2 L277.8,189.1 L276.6,191.0 L275.4,192.8 L274.2,194.6 L272.9,196.4 L271.7,198.2 L270.5,200.0 L269.3,201.7 L268.1,203.4 L266.9,205.1 L265.7,206.7 L264.5,208.3 L263.3,209.9 L262.1,211.5 L260.8,213.0 L259.6,214.5 L258.4,216.0 L257.2,217.5 L256.0,218.9 L254.8,220.3 L253.6,221.7 L252.4,223.0 L251.2,224.3 L249.9,225.6 L248.7,226.9 L247.5,228.2 L246.3,229.4 L245.1,230.6 L243.9,231.8 L242.7,232.9 L241.5,234.0 L240.3,235.1 L239.1,236.2 L237.8,237.2 L236.6,238.2 L235.4,239.2 L234.2,240.2 L233.0,241.1 L231.8,242.0 L230.6,242.9 L229.4,243.7 L228.2,244.6 L226.9,245.4 L225.7,246.1 L224.5,246.9 L223.3,247.6 L222.1,248.3 L220.9,249.0 L219.7,249.6 L218.5,250.2 L217.3,250.8 L216.1,251.4 L214.8,251.9 L213.6,252.4 L212.4,252.9 L211.2,253.4 L210.0,253.8 L208.8,254.2 L207.6,254.6 L206.4,255.0 L205.2,255.3 L203.9,255.6 L202.7,255.9 L201.5,256.1 L200.3,256.3 L199.1,256.5 L197.9,256.7 L196.7,256.9 L195.5,257.0 L194.3,257.1 L193.1,257.1 L191.8,257.2 L190.6,257.2 L189.4,257.2 L188.2,257.1 L187.0,257.1 L185.8,257.0 L184.6,256.9 L183.4,256.7 L182.2,256.5 L180.9,256.3 L179.7,256.1 L178.5,255.9 L177.3,255.6 L176.1,255.3 L174.9,255.0 L173.7,254.6 L172.5,254.2 L171.3,253.8 L170.1,253.4 L168.8,252.9 L167.6,252.4 L166.4,251.9 L165.2,251.4 L164.0,250.8 L162.8,250.2 L161.6,249.6 L160.4,249.0 L159.2,248.3 L157.9,247.6 L156.7,246.9 L155.5,246.1 L154.3,245.4 L153.1,244.6 L151.9,243.7 L150.7,242.9 L149.5,242.0 L148.3,241.1 L147.1,240.2 L145.8,239.2 L144.6,238.2 L143.4,237.2 L142.2,236.2 L141.0,235.1 L139.8,234.0 L138.6,232.9 L137.4,231.8 L136.2,230.6 L134.9,229.4 L133.7,228.2 L132.5,226.9 L131.3,225.6 L130.1,224.3 L128.9,223.0 L127.7,221.7 L126.5,220.3 L125.3,218.9 L124.1,217.5 L122.8,216.0 L121.6,214.5 L120.4,213.0 L119.2,211.5 L118.0,209.9 L116.8,208.3 L115.6,206.7 L114.4,205.1 L113.2,203.4 L111.9,201.7 L110.7,200.0 L109.5,198.2 L108.3,196.4 L107.1,194.6 L105.9,192.8 L104.7,191.0 L103.5,189.1 L102.3,187.2 L101.1,185.3 L99.8,183.3 L98.6,181.3 L97.4,179.3 L96.2,177.3 L95.0,175.2 L93.8,173.1 Z\"/><path class=\"c1 dash\" d=\"M28.3,21.0 L30.6,27.6 L32.9,34.2 L35.2,40.6 L37.5,47.0 L39.8,53.3 L42.1,59.4 L44.4,65.5 L46.7,71.5 L49.0,77.4 L51.3,83.2 L53.6,88.9 L55.9,94.5 L58.2,100.0 L60.5,105.4 L62.8,110.7 L65.1,115.9 L67.4,121.1 L69.7,126.1 L72.0,131.0 L74.3,135.9 L76.6,140.6 L78.9,145.3 L81.2,149.8 L83.5,154.3 L85.8,158.7 L88.1,163.0 L90.4,167.1 L92.7,171.2 L95.0,175.2 L97.3,179.1 L99.6,182.9 L101.9,186.6 L104.2,190.2 L106.5,193.7 L108.8,197.2 L111.1,200.5 L113.4,203.7 L115.7,206.9 L118.0,209.9 L120.3,212.8 L122.6,215.7 L124.9,218.5 L127.2,221.1 L129.5,223.7 L131.8,226.2 L134.1,228.5 L136.4,230.8 L138.7,233.0 L141.0,235.1 L143.3,237.1 L145.6,239.0 L147.9,240.8 L150.2,242.5 L152.5,244.2 L154.8,245.7 L157.1,247.1 L159.4,248.4 L161.7,249.7 L164.0,250.8 L166.3,251.9 L168.6,252.8 L170.9,253.7 L173.2,254.5 L175.5,255.1 L177.8,255.7 L180.1,256.2 L182.4,256.6 L184.7,256.9 L187.0,257.1 L189.3,257.2 L191.6,257.2 L193.9,257.1 L196.2,256.9 L198.5,256.6 L200.8,256.3 L203.1,255.8 L205.4,255.2 L207.7,254.6 L210.0,253.8 L212.3,253.0 L214.6,252.0 L216.9,251.0 L219.2,249.9 L221.5,248.6 L223.8,247.3 L226.1,245.9 L228.4,244.4 L230.7,242.8 L233.0,241.1 L235.3,239.3 L237.6,237.4 L239.9,235.4 L242.2,233.3 L244.5,231.2 L246.8,228.9 L249.1,226.5 L251.4,224.1 L253.7,221.5 L256.0,218.9 L258.3,216.1 L260.6,213.3 L262.9,210.4 L265.2,207.3 L267.5,204.2 L269.8,201.0 L272.1,197.7 L274.4,194.3 L276.7,190.8 L279.0,187.2 L281.3,183.5 L283.6,179.7 L285.9,175.8 L288.2,171.9 L290.5,167.8 L292.8,163.6 L295.1,159.4 L297.4,155.0 L299.7,150.6 L302.0,146.0 L304.3,141.4 L306.6,136.6 L308.9,131.8 L311.2,126.9 L313.5,121.9 L315.8,116.7 L318.1,111.5 L320.4,106.2 L322.7,100.8 L325.0,95.3 L327.3,89.8 L329.6,84.1 L331.9,78.3 L334.2,72.4 L336.5,66.5 L338.8,60.4 L341.1,54.2 L343.4,48.0 L345.7,41.6 L348.0,35.2 L350.3,28.7 L352.6,22.0 L354.9,21.0\"/><path class=\"c2 dash\" d=\"M26.0,202.5 L28.3,201.5 L30.6,200.5 L32.9,199.5 L35.2,198.5 L37.5,197.6 L39.8,196.6 L42.1,195.6 L44.4,194.6 L46.7,193.6 L49.0,192.6 L51.3,191.6 L53.6,190.6 L55.9,189.6 L58.2,188.6 L60.5,187.6 L62.8,186.6 L65.1,185.6 L67.4,184.6 L69.7,183.6 L72.0,182.6 L74.3,181.6 L76.6,180.6 L78.9,179.6 L81.2,178.6 L83.5,177.6 L85.8,176.6 L88.1,175.6 L90.4,174.6 L92.7,173.6 L95.0,172.6 L97.3,171.6 L99.6,170.6 L101.9,169.6 L104.2,168.6 L106.5,167.6 L108.8,166.6 L111.1,165.6 L113.4,164.6 L115.7,163.6 L118.0,162.6 L120.3,161.6 L122.6,160.6 L124.9,159.6 L127.2,158.6 L129.5,157.6 L131.8,156.6 L134.1,155.6 L136.4,154.6 L138.7,153.6 L141.0,152.6 L143.3,151.6 L145.6,150.6 L147.9,149.6 L150.2,148.6 L152.5,147.6 L154.8,146.6 L157.1,145.6 L159.4,144.6 L161.7,143.6 L164.0,142.6 L166.3,141.6 L168.6,140.6 L170.9,139.6 L173.2,138.7 L175.5,137.7 L177.8,136.7 L180.1,135.7 L182.4,134.7 L184.7,133.7 L187.0,132.7 L189.3,131.7 L191.6,130.7 L193.9,129.7 L196.2,128.7 L198.5,127.7 L200.8,126.7 L203.1,125.7 L205.4,124.7 L207.7,123.7 L210.0,122.7 L212.3,121.7 L214.6,120.7 L216.9,119.7 L219.2,118.7 L221.5,117.7 L223.8,116.7 L226.1,115.7 L228.4,114.7 L230.7,113.7 L233.0,112.7 L235.3,111.7 L237.6,110.7 L239.9,109.7 L242.2,108.7 L244.5,107.7 L246.8,106.7 L249.1,105.7 L251.4,104.7 L253.7,103.7 L256.0,102.7 L258.3,101.7 L260.6,100.7 L262.9,99.7 L265.2,98.7 L267.5,97.7 L269.8,96.7 L272.1,95.7 L274.4,94.7 L276.7,93.7 L279.0,92.7 L281.3,91.7 L283.6,90.7 L285.9,89.7 L288.2,88.7 L290.5,87.7 L292.8,86.7 L295.1,85.7 L297.4,84.7 L299.7,83.7 L302.0,82.7 L304.3,81.7 L306.6,80.7 L308.9,79.8 L311.2,78.8 L313.5,77.8 L315.8,76.8 L318.1,75.8 L320.4,74.8 L322.7,73.8 L325.0,72.8 L327.3,71.8 L329.6,70.8 L331.9,69.8 L334.2,68.8 L336.5,67.8 L338.8,66.8 L341.1,65.8 L343.4,64.8 L345.7,63.8 L348.0,62.8 L350.3,61.8 L352.6,60.8 L354.9,59.8 L357.2,58.8 L359.5,57.8 L361.8,56.8 L364.1,55.8 L366.4,54.8 L368.7,53.8 L371.0,52.8 L373.3,51.8 L375.6,50.8 L377.9,49.8 L380.2,48.8 L382.5,47.8 L384.8,46.8 L387.1,45.8 L389.4,44.8 L391.7,43.8 L394.0,42.8\"/><circle class=\"pt\" cx=\"93.8\" cy=\"173.1\" r=\"4\"/><circle class=\"pt\" cx=\"335.9\" cy=\"68.0\" r=\"4\"/><text class=\"\" x=\"83.8\" y=\"165.1\" text-anchor=\"end\">(−1, 0)</text><text class=\"\" x=\"345.9\" y=\"72.0\" text-anchor=\"start\">(4, 5)</text><text class=\"a1\" x=\"214.8\" y=\"164.7\" text-anchor=\"middle\">R</text><line class=\"c1 dash\" x1=\"40\" y1=\"304\" x2=\"62\" y2=\"304\"/><text x=\"68\" y=\"309\">y = x² − 2x − 3</text><line class=\"c2 dash\" x1=\"40\" y1=\"324\" x2=\"62\" y2=\"324\"/><text x=\"68\" y=\"329\">y = x + 1</text></svg>",
      "cap": "Region \\(R\\): above the curve and below the line. Both boundaries are dashed, so they're not included."
     },
     {
      "t": "p",
      "x": "To describe \\(R\\): it's below the line, so \\(y < x + 1\\); and above the curve, so \\(y > x^2 - 2x - 3\\). Those two inequalities together define \\(R\\). The crossing points come from solving \\(x^2 - 2x - 3 = x + 1\\), which gives \\(x = -1\\) and \\(x = 4\\)."
     },
     {
      "t": "chk",
      "q": "Test the point \\((1, 0)\\). Is it inside \\(R\\)?",
      "o": [
       "Yes: \\(0 < 1 + 1\\) and \\(0 > 1 - 2 - 3\\)",
       "No: it's on the \\(x\\)-axis",
       "No: \\(0 > 1 + 1\\) is false",
       "Only if the boundaries are solid"
      ],
      "c": 0,
      "why": "Substitute \\(x = 1, y = 0\\) into both: \\(0 < 2\\) ✓ and \\(0 > -4\\) ✓. Testing a point is the quickest way to check which side of a boundary you mean."
     }
    ]
   }
  ],
  "sum": [
   "Multiplying or dividing an inequality by a negative number flips the sign.",
   "Quadratic inequality: rearrange to '\\(\\ldots\\) 0', find the critical values, sketch. U-shape: \\(< 0\\) between the roots, \\(> 0\\) outside.",
   "Outside answers are two pieces joined by 'or' (\\(\\cup\\)); never write \\(3 < x < -2\\).",
   "Regions: strict inequalities have dashed boundaries; test a point to check which side you mean."
  ],
  "exam": "In the real papers: tested in 5 of the 6 WMA11 sessions from Oct 2023 to Jun 2025, about 3 marks a paper when it comes up, often inside a longer question."
 },
 "ma-p1-alg.6": {
  "mins": 20,
  "goal": "expand any product of brackets without losing terms, factorise expressions fully (common factors, difference of two squares, quadratics with \\(a \\neq 1\\)), and rewrite algebraic fractions as sums of powers ready for calculus.",
  "know": [
   "Expanding two brackets and factorising simple quadratics.",
   "The laws of indices (first lesson in this topic)."
  ],
  "parts": [
   {
    "h": "Polynomials, and expanding without losing terms",
    "b": [
     {
      "t": "p",
      "x": "A **polynomial** is a sum of terms \\(ax^n\\) where each power \\(n\\) is a whole number 0, 1, 2, .... The highest power is the **degree**: \\(2x^3 - x + 7\\) has degree 3 (a cubic). \\(x^{\\frac{1}{2}}\\) or \\(\\frac{1}{x}\\) terms mean it isn't a polynomial."
     },
     {
      "t": "p",
      "x": "To expand, multiply **every term in one bracket by every term in the other**. With 2 terms times 3 terms that's 6 products, so count them. A grid keeps you organised:"
     },
     {
      "t": "table",
      "head": [
       "×",
       "\\(x^2\\)",
       "\\(-3x\\)",
       "\\(+4\\)"
      ],
      "rows": [
       [
        "\\(x\\)",
        "\\(x^3\\)",
        "\\(-3x^2\\)",
        "\\(4x\\)"
       ],
       [
        "\\(+2\\)",
        "\\(2x^2\\)",
        "\\(-6x\\)",
        "\\(8\\)"
       ]
      ]
     },
     {
      "t": "p",
      "x": "So \\((x + 2)(x^2 - 3x + 4) = x^3 - 3x^2 + 2x^2 + 4x - 6x + 8 = x^3 - x^2 - 2x + 8\\). Like terms sit on diagonals of the grid."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "Expand and simplify \\((x + 1)(x - 2)(2x + 3)\\).",
      "s": [
       "Two brackets first: \\((x + 1)(x - 2) = x^2 - 2x + x - 2 = x^2 - x - 2\\).",
       "Multiply by \\((2x + 3)\\): \\(2x(x^2 - x - 2) = 2x^3 - 2x^2 - 4x\\) and \\(3(x^2 - x - 2) = 3x^2 - 3x - 6\\).",
       "Add: \\(2x^3 + x^2 - 7x - 6\\).",
       "Quick check with \\(x = 1\\): \\((2)(-1)(5) = -10\\), and \\(2 + 1 - 7 - 6 = -10\\). ✓"
      ],
      "a": "\\(2x^3 + x^2 - 7x - 6\\)"
     },
     {
      "t": "p",
      "x": "That last step is worth copying: substitute a simple number into the original and your answer. If they disagree, you've made a slip. It takes ten seconds."
     },
     {
      "t": "chk",
      "q": "Find the coefficient of \\(x\\) in the expansion of \\((x - 3)(x + 2)(x + 4)\\).",
      "v": [
       -10
      ],
      "a": "\\(-10\\)",
      "why": "\\((x - 3)(x + 2) = x^2 - x - 6\\). Times \\((x + 4)\\): the \\(x\\) terms are \\(-x \\times 4 = -4x\\) and \\(-6 \\times x = -6x\\), total \\(-10x\\)."
     }
    ]
   },
   {
    "h": "Factorising fully",
    "b": [
     {
      "t": "p",
      "x": "Factorising is expanding in reverse. Work in this order, and keep going until nothing more factorises:"
     },
     {
      "t": "list",
      "x": [
       "**Common factor** first: \\(2x^3 - 8x = 2x(x^2 - 4)\\).",
       "**Difference of two squares**: \\(a^2 - b^2 = (a - b)(a + b)\\). So \\(x^2 - 4 = (x - 2)(x + 2)\\).",
       "**Quadratic** that factorises: \\(x^2 + 5x + 6 = (x + 2)(x + 3)\\)."
      ]
     },
     {
      "t": "p",
      "x": "So \\(2x^3 - 8x = 2x(x - 2)(x + 2)\\). 'Factorise **completely**' in a question is a signal there's more than one step."
     },
     {
      "t": "mis",
      "w": "\\(x^3 - 9x = x(x^2 - 9)\\) is fully factorised.",
      "r": "\\(x^3 - 9x = x(x - 3)(x + 3)\\).",
      "why": "\\(x^2 - 9\\) is a difference of two squares, so it factorises again. The first version would lose the final mark."
     },
     {
      "t": "p",
      "x": "For \\(ax^2 + bx + c\\) with \\(a \\neq 1\\), find two numbers that multiply to \\(ac\\) and add to \\(b\\), split the middle term, and factorise in pairs."
     },
     {
      "t": "ex",
      "lvl": "Foundation",
      "q": "Factorise \\(6x^2 - x - 15\\).",
      "s": [
       "\\(ac = 6 \\times (-15) = -90\\). Two numbers that multiply to \\(-90\\) and add to \\(-1\\): \\(9\\) and \\(-10\\).",
       "Split the middle: \\(6x^2 + 9x - 10x - 15\\).",
       "Pairs: \\(3x(2x + 3) - 5(2x + 3)\\).",
       "Common bracket: \\((3x - 5)(2x + 3)\\)."
      ],
      "a": "\\((3x - 5)(2x + 3)\\)"
     },
     {
      "t": "chk",
      "q": "Factorise completely \\(9x - x^3\\).",
      "o": [
       "\\(x(3 - x)(3 + x)\\)",
       "\\(x(9 - x^2)\\)",
       "\\(x(x - 3)(x + 3)\\)",
       "\\(-x(x - 3)^2\\)"
      ],
      "c": 0,
      "why": "Common factor \\(x\\): \\(x(9 - x^2)\\), then difference of two squares: \\(x(3 - x)(3 + x)\\). Option C has the wrong sign: it expands to \\(x^3 - 9x\\)."
     }
    ]
   },
   {
    "h": "Preparing expressions for calculus",
    "b": [
     {
      "t": "p",
      "x": "P1 exam questions often start: 'Write \\(\\ldots\\) in the form \\(ax^p + bx^q + c\\)'. This is expanding plus the laws of indices, and it's worth 2 or 3 marks before the calculus begins."
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Write \\(\\dfrac{(2\\sqrt{x} - 3)^2}{x}\\) in the form \\(A + Bx^{-\\frac{1}{2}} + Cx^{-1}\\).",
      "s": [
       "Expand the top: \\((2\\sqrt{x} - 3)^2 = 4x - 12\\sqrt{x} + 9\\). (\\(2\\sqrt{x} \\times 2\\sqrt{x} = 4x\\), and the middle term is \\(2 \\times 2\\sqrt{x} \\times (-3)\\).)",
       "Divide each term by \\(x\\): \\(\\dfrac{4x}{x} - \\dfrac{12x^{\\frac{1}{2}}}{x} + \\dfrac{9}{x}\\).",
       "Simplify the powers: \\(4 - 12x^{-\\frac{1}{2}} + 9x^{-1}\\)."
      ],
      "a": "\\(4 - 12x^{-\\frac{1}{2}} + 9x^{-1}\\): \\(A = 4\\), \\(B = -12\\), \\(C = 9\\)"
     },
     {
      "t": "chk",
      "q": "\\(\\dfrac{(x + 3)(x - 5)}{\\sqrt{x}}\\) is written as \\(x^{\\frac{3}{2}} + Px^{\\frac{1}{2}} + Qx^{-\\frac{1}{2}}\\). Find \\(P\\) and \\(Q\\).",
      "v": [
       -2,
       -15
      ],
      "a": "\\(P = -2\\), \\(Q = -15\\)",
      "why": "The top is \\(x^2 - 2x - 15\\). Dividing by \\(x^{\\frac{1}{2}}\\): \\(x^{\\frac{3}{2}} - 2x^{\\frac{1}{2}} - 15x^{-\\frac{1}{2}}\\).",
      "hint": "P then Q, separated by a comma"
     },
     {
      "t": "mis",
      "w": "\\(\\dfrac{x^2 - 2x - 15}{\\sqrt{x}}\\) can be simplified by cancelling a factor.",
      "r": "It splits term by term: each term on top is divided by \\(\\sqrt{x}\\).",
      "why": "Only cancel a factor that multiplies the **whole** top. Splitting term by term is always safe when the bottom is a single term."
     }
    ]
   }
  ],
  "sum": [
   "Expand by multiplying every term by every term; count the products, collect like terms, and check by substituting a number.",
   "Factorise in order: common factor, difference of two squares, quadratic. 'Completely' means keep going.",
   "For \\(ax^2 + bx + c\\): two numbers multiplying to \\(ac\\) and adding to \\(b\\), split, factorise in pairs.",
   "Before calculus: expand, then divide term by term and use index laws to get \\(ax^p + bx^q + \\ldots\\)."
  ],
  "exam": "In the real papers: tested in 4 of the 6 WMA11 sessions from Oct 2023 to Jun 2025, about 6 marks a paper when it comes up, often inside a longer question."
 },
 "ma-p1-alg.7": {
  "mins": 30,
  "goal": "sketch cubics, quartics and the reciprocal graphs \\(y = \\frac{k}{x}\\) and \\(y = \\frac{k}{x^2}\\) from their equations, with intercepts and asymptotes, and use where two curves cross to count and find solutions of an equation.",
  "know": [
   "Sketching quadratics and factorising (earlier lessons in this topic).",
   "Expanding three brackets, for the last part."
  ],
  "parts": [
   {
    "h": "Cubics: read the shape from the equation",
    "b": [
     {
      "t": "p",
      "x": "For a factorised cubic \\(y = a(x - p)(x - q)(x - r)\\), three things fix the sketch:"
     },
     {
      "t": "list",
      "x": [
       "**Shape** from the sign of the \\(x^3\\) term. Positive: starts bottom-left, ends top-right. Negative: starts top-left, ends bottom-right. (For large \\(x\\), the \\(x^3\\) term dominates everything else.)",
       "**Roots** from the brackets: \\(x = p, q, r\\). A **squared** bracket is a repeated root, and the curve **touches** the axis there instead of crossing.",
       "**\\(y\\)-intercept**: put \\(x = 0\\)."
      ]
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 346\" role=\"img\" aria-label=\"Two cubics: y = (x+2)(x-1)(x-3) rises from bottom left to top right crossing at -2, 1 and 3; y = -(x+1)(x-2)^2 falls from top left to bottom right, crossing at -1 and touching the axis at 2\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"162.4\" x2=\"404\" y2=\"162.4\"/><path class=\"ax\" d=\"M404,162.4 l-7,-4 M404,162.4 l-7,4\"/><line class=\"ax\" x1=\"190.6\" y1=\"282\" x2=\"190.6\" y2=\"16\"/><path class=\"ax\" d=\"M190.6,16 l-4,7 M190.6,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"180.4\">x</text><text class=\"i\" x=\"197.6\" y=\"22\">y</text><path class=\"c1\" d=\"M69.7,279.0 L72.0,267.3 L74.3,254.1 L76.6,241.5 L78.9,229.3 L81.2,217.7 L83.5,206.5 L85.8,195.8 L88.1,185.6 L90.4,175.9 L92.7,166.6 L95.0,157.8 L97.3,149.4 L99.6,141.5 L101.9,134.0 L104.2,126.9 L106.5,120.2 L108.8,113.9 L111.1,108.0 L113.4,102.5 L115.7,97.4 L118.0,92.7 L120.3,88.3 L122.6,84.2 L124.9,80.6 L127.2,77.2 L129.5,74.2 L131.8,71.5 L134.1,69.2 L136.4,67.1 L138.7,65.3 L141.0,63.9 L143.3,62.7 L145.6,61.8 L147.9,61.1 L150.2,60.7 L152.5,60.6 L154.8,60.7 L157.1,61.1 L159.4,61.7 L161.7,62.5 L164.0,63.5 L166.3,64.7 L168.6,66.1 L170.9,67.7 L173.2,69.5 L175.5,71.4 L177.8,73.5 L180.1,75.8 L182.4,78.2 L184.7,80.8 L187.0,83.5 L189.3,86.3 L191.6,89.2 L193.9,92.3 L196.2,95.4 L198.5,98.7 L200.8,102.0 L203.1,105.4 L205.4,108.9 L207.7,112.4 L210.0,116.0 L212.3,119.6 L214.6,123.3 L216.9,127.0 L219.2,130.7 L221.5,134.4 L223.8,138.1 L226.1,141.8 L228.4,145.6 L230.7,149.3 L233.0,152.9 L235.3,156.6 L237.6,160.2 L239.9,163.7 L242.2,167.2 L244.5,170.6 L246.8,173.9 L249.1,177.2 L251.4,180.4 L253.7,183.4 L256.0,186.4 L258.3,189.2 L260.6,192.0 L262.9,194.6 L265.2,197.0 L267.5,199.3 L269.8,201.5 L272.1,203.5 L274.4,205.3 L276.7,206.9 L279.0,208.4 L281.3,209.6 L283.6,210.7 L285.9,211.5 L288.2,212.2 L290.5,212.6 L292.8,212.7 L295.1,212.7 L297.4,212.4 L299.7,211.8 L302.0,210.9 L304.3,209.8 L306.6,208.4 L308.9,206.7 L311.2,204.7 L313.5,202.4 L315.8,199.8 L318.1,196.9 L320.4,193.6 L322.7,190.0 L325.0,186.0 L327.3,181.7 L329.6,177.1 L331.9,172.0 L334.2,166.6 L336.5,160.8 L338.8,154.6 L341.1,148.1 L343.4,141.0 L345.7,133.6 L348.0,125.8 L350.3,117.5 L352.6,108.8 L354.9,99.6 L357.2,90.0 L359.5,79.9 L361.8,69.3 L364.1,58.3 L366.4,46.7 L368.7,34.7 L371.0,22.2 L373.3,21.0\"/><path class=\"c2\" d=\"M101.9,21.0 L104.2,22.9 L106.5,34.7 L108.8,45.9 L111.1,56.7 L113.4,67.0 L115.7,77.0 L118.0,86.5 L120.3,95.5 L122.6,104.2 L124.9,112.4 L127.2,120.3 L129.5,127.8 L131.8,134.8 L134.1,141.6 L136.4,147.9 L138.7,153.9 L141.0,159.6 L143.3,164.9 L145.6,169.9 L147.9,174.5 L150.2,178.8 L152.5,182.9 L154.8,186.6 L157.1,190.0 L159.4,193.2 L161.7,196.1 L164.0,198.7 L166.3,201.0 L168.6,203.1 L170.9,205.0 L173.2,206.6 L175.5,208.0 L177.8,209.2 L180.1,210.1 L182.4,210.9 L184.7,211.4 L187.0,211.8 L189.3,212.0 L191.6,212.0 L193.9,211.8 L196.2,211.5 L198.5,211.1 L200.8,210.5 L203.1,209.7 L205.4,208.9 L207.7,207.9 L210.0,206.8 L212.3,205.7 L214.6,204.4 L216.9,203.0 L219.2,201.6 L221.5,200.1 L223.8,198.5 L226.1,196.9 L228.4,195.3 L230.7,193.6 L233.0,191.8 L235.3,190.1 L237.6,188.3 L239.9,186.5 L242.2,184.8 L244.5,183.0 L246.8,181.3 L249.1,179.6 L251.4,177.9 L253.7,176.3 L256.0,174.7 L258.3,173.2 L260.6,171.7 L262.9,170.4 L265.2,169.1 L267.5,167.9 L269.8,166.8 L272.1,165.8 L274.4,164.9 L276.7,164.1 L279.0,163.5 L281.3,163.0 L283.6,162.6 L285.9,162.4 L288.2,162.4 L290.5,162.5 L292.8,162.9 L295.1,163.4 L297.4,164.1 L299.7,165.0 L302.0,166.1 L304.3,167.4 L306.6,169.0 L308.9,170.8 L311.2,172.8 L313.5,175.1 L315.8,177.6 L318.1,180.4 L320.4,183.5 L322.7,186.9 L325.0,190.5 L327.3,194.5 L329.6,198.7 L331.9,203.3 L334.2,208.2 L336.5,213.4 L338.8,219.0 L341.1,224.9 L343.4,231.1 L345.7,237.8 L348.0,244.7 L350.3,252.1 L352.6,259.9 L354.9,268.0 L357.2,276.6 L359.5,279.0\"/><circle class=\"pt1\" cx=\"93.8\" cy=\"162.4\" r=\"4\"/><circle class=\"pt1\" cx=\"239.1\" cy=\"162.4\" r=\"4\"/><circle class=\"pt1\" cx=\"335.9\" cy=\"162.4\" r=\"4\"/><circle class=\"pt2\" cx=\"142.2\" cy=\"162.4\" r=\"4\"/><circle class=\"pt2\" cx=\"287.5\" cy=\"162.4\" r=\"4\"/><line class=\"c1\" x1=\"26\" y1=\"304\" x2=\"48\" y2=\"304\"/><text x=\"54\" y=\"309\">y = (x + 2)(x − 1)(x − 3): crosses at −2, 1, 3</text><line class=\"c2\" x1=\"26\" y1=\"324\" x2=\"48\" y2=\"324\"/><text x=\"54\" y=\"329\">y = −(x + 1)(x − 2)²: crosses at −1, touches at 2</text></svg>",
      "cap": "A positive cubic with three roots, and a negative cubic with a repeated root at 2."
     },
     {
      "t": "ex",
      "lvl": "Foundation",
      "q": "Sketch \\(y = (x - 1)^2(x + 3)\\), showing where it meets the axes.",
      "s": [
       "Shape: expanding would give \\(+x^3\\), so it rises from bottom-left to top-right.",
       "Roots: \\(x = -3\\) (crosses), and \\(x = 1\\) is repeated, so it touches the axis there.",
       "\\(y\\)-intercept: \\((0 - 1)^2(0 + 3) = 3\\), so \\((0, 3)\\).",
       "Draw: up from the bottom-left, cross at \\(-3\\), over a hump through \\((0, 3)\\), down to touch at 1, then up."
      ],
      "a": "Positive cubic through \\((-3, 0)\\) and \\((0, 3)\\), touching the \\(x\\)-axis at \\((1, 0)\\)"
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 300\" role=\"img\" aria-label=\"Sketch of y = (x-1)^2 (x+3): a positive cubic crossing the x-axis at -3, crossing the y-axis at 3 and touching the x-axis at 1\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"199.6\" x2=\"404\" y2=\"199.6\"/><path class=\"ax\" d=\"M404,199.6 l-7,-4 M404,199.6 l-7,4\"/><line class=\"ax\" x1=\"246.8\" y1=\"282\" x2=\"246.8\" y2=\"16\"/><path class=\"ax\" d=\"M246.8,16 l-4,7 M246.8,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"217.6\">x</text><text class=\"i\" x=\"253.8\" y=\"22\">y</text><path class=\"c1\" d=\"M69.7,279.0 L72.0,275.0 L74.3,263.5 L76.6,252.5 L78.9,241.9 L81.2,231.6 L83.5,221.8 L85.8,212.4 L88.1,203.4 L90.4,194.7 L92.7,186.4 L95.0,178.5 L97.3,171.0 L99.6,163.8 L101.9,157.0 L104.2,150.5 L106.5,144.3 L108.8,138.5 L111.1,133.0 L113.4,127.8 L115.7,123.0 L118.0,118.4 L120.3,114.2 L122.6,110.2 L124.9,106.6 L127.2,103.2 L129.5,100.1 L131.8,97.2 L134.1,94.7 L136.4,92.4 L138.7,90.3 L141.0,88.5 L143.3,86.9 L145.6,85.6 L147.9,84.4 L150.2,83.5 L152.5,82.9 L154.8,82.4 L157.1,82.1 L159.4,82.0 L161.7,82.1 L164.0,82.4 L166.3,82.9 L168.6,83.6 L170.9,84.4 L173.2,85.3 L175.5,86.4 L177.8,87.7 L180.1,89.1 L182.4,90.6 L184.7,92.3 L187.0,94.1 L189.3,96.0 L191.6,98.0 L193.9,100.1 L196.2,102.3 L198.5,104.6 L200.8,107.0 L203.1,109.4 L205.4,111.9 L207.7,114.5 L210.0,117.2 L212.3,119.9 L214.6,122.6 L216.9,125.4 L219.2,128.2 L221.5,131.1 L223.8,133.9 L226.1,136.8 L228.4,139.7 L230.7,142.6 L233.0,145.5 L235.3,148.4 L237.6,151.2 L239.9,154.1 L242.2,156.9 L244.5,159.7 L246.8,162.4 L249.1,165.1 L251.4,167.7 L253.7,170.3 L256.0,172.8 L258.3,175.2 L260.6,177.6 L262.9,179.9 L265.2,182.0 L267.5,184.1 L269.8,186.1 L272.1,188.0 L274.4,189.7 L276.7,191.4 L279.0,192.9 L281.3,194.2 L283.6,195.5 L285.9,196.6 L288.2,197.5 L290.5,198.2 L292.8,198.8 L295.1,199.3 L297.4,199.5 L299.7,199.6 L302.0,199.5 L304.3,199.2 L306.6,198.6 L308.9,197.9 L311.2,196.9 L313.5,195.8 L315.8,194.4 L318.1,192.7 L320.4,190.9 L322.7,188.7 L325.0,186.4 L327.3,183.7 L329.6,180.8 L331.9,177.7 L334.2,174.2 L336.5,170.5 L338.8,166.5 L341.1,162.1 L343.4,157.5 L345.7,152.6 L348.0,147.3 L350.3,141.8 L352.6,135.9 L354.9,129.7 L357.2,123.1 L359.5,116.2 L361.8,108.9 L364.1,101.3 L366.4,93.3 L368.7,84.9 L371.0,76.2 L373.3,67.0 L375.6,57.5 L377.9,47.6 L380.2,37.3 L382.5,26.6 L384.8,21.0\"/><circle class=\"pt\" cx=\"89.1\" cy=\"199.6\" r=\"4\"/><circle class=\"pt\" cx=\"299.4\" cy=\"199.6\" r=\"4\"/><circle class=\"pt\" cx=\"246.8\" cy=\"162.4\" r=\"4\"/><text class=\"\" x=\"81.1\" y=\"189.6\" text-anchor=\"end\">(−3, 0)</text><text class=\"\" x=\"303.4\" y=\"219.6\" text-anchor=\"start\">(1, 0)</text><text class=\"\" x=\"238.8\" y=\"156.4\" text-anchor=\"end\">(0, 3)</text></svg>",
      "cap": "The sketch of \\(y = (x - 1)^2(x + 3)\\)."
     },
     {
      "t": "chk",
      "q": "Where does \\(y = x(x - 4)^2\\) meet the \\(x\\)-axis, and how?",
      "o": [
       "Crosses at 0, touches at 4",
       "Touches at 0, crosses at 4",
       "Crosses at 0 and 4",
       "Crosses at 0, \\(4\\) and \\(-4\\)"
      ],
      "c": 0,
      "why": "\\(x\\) is a single root (crosses); \\((x - 4)^2\\) is a repeated root (touches). Option D comes from thinking \\((x - 4)^2\\) gives \\(\\pm 4\\)."
     }
    ]
   },
   {
    "h": "Quartics",
    "b": [
     {
      "t": "p",
      "x": "Quartics (degree 4) follow the same rules. A positive \\(x^4\\) term means both ends point **up** (a W or U shape); negative means both ends **down** (an M or ∩). Single roots cross; squared roots touch."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 346\" role=\"img\" aria-label=\"Two quartics: a W-shaped positive quartic crossing at -2, -1, 1, 2 and an M-shaped negative quartic crossing at -2 and 2 and touching the origin\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"174.8\" x2=\"404\" y2=\"174.8\"/><path class=\"ax\" d=\"M404,174.8 l-7,-4 M404,174.8 l-7,4\"/><line class=\"ax\" x1=\"210.0\" y1=\"282\" x2=\"210.0\" y2=\"16\"/><path class=\"ax\" d=\"M210.0,16 l-4,7 M210.0,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"192.8\">x</text><text class=\"i\" x=\"217.0\" y=\"22\">y</text><path class=\"c1\" d=\"M69.7,21.0 L72.0,36.3 L74.3,56.2 L76.6,74.6 L78.9,91.6 L81.2,107.2 L83.5,121.5 L85.8,134.5 L88.1,146.2 L90.4,156.8 L92.7,166.4 L95.0,174.8 L97.3,182.2 L99.6,188.7 L101.9,194.3 L104.2,199.0 L106.5,202.9 L108.8,206.1 L111.1,208.5 L113.4,210.3 L115.7,211.4 L118.0,211.9 L120.3,211.9 L122.6,211.4 L124.9,210.4 L127.2,209.0 L129.5,207.2 L131.8,205.0 L134.1,202.5 L136.4,199.7 L138.7,196.7 L141.0,193.4 L143.3,190.0 L145.6,186.3 L147.9,182.6 L150.2,178.7 L152.5,174.8 L154.8,170.8 L157.1,166.8 L159.4,162.8 L161.7,158.8 L164.0,154.8 L166.3,150.9 L168.6,147.1 L170.9,143.4 L173.2,139.8 L175.5,136.3 L177.8,133.0 L180.1,129.8 L182.4,126.8 L184.7,124.1 L187.0,121.5 L189.3,119.1 L191.6,117.0 L193.9,115.0 L196.2,113.4 L198.5,111.9 L200.8,110.8 L203.1,109.9 L205.4,109.2 L207.7,108.8 L210.0,108.7 L212.3,108.8 L214.6,109.2 L216.9,109.9 L219.2,110.8 L221.5,111.9 L223.8,113.4 L226.1,115.0 L228.4,117.0 L230.7,119.1 L233.0,121.5 L235.3,124.1 L237.6,126.8 L239.9,129.8 L242.2,133.0 L244.5,136.3 L246.8,139.8 L249.1,143.4 L251.4,147.1 L253.7,150.9 L256.0,154.8 L258.3,158.8 L260.6,162.8 L262.9,166.8 L265.2,170.8 L267.5,174.8 L269.8,178.7 L272.1,182.6 L274.4,186.3 L276.7,190.0 L279.0,193.4 L281.3,196.7 L283.6,199.7 L285.9,202.5 L288.2,205.0 L290.5,207.2 L292.8,209.0 L295.1,210.4 L297.4,211.4 L299.7,211.9 L302.0,211.9 L304.3,211.4 L306.6,210.3 L308.9,208.5 L311.2,206.1 L313.5,202.9 L315.8,199.0 L318.1,194.3 L320.4,188.7 L322.7,182.2 L325.0,174.8 L327.3,166.4 L329.6,156.8 L331.9,146.2 L334.2,134.5 L336.5,121.5 L338.8,107.2 L341.1,91.6 L343.4,74.6 L345.7,56.2 L348.0,36.3 L350.3,21.0\"/><path class=\"c2\" d=\"M76.6,279.0 L78.9,277.8 L81.2,259.2 L83.5,242.0 L85.8,226.1 L88.1,211.5 L90.4,198.1 L92.7,185.9 L95.0,174.8 L97.3,164.7 L99.6,155.7 L101.9,147.6 L104.2,140.4 L106.5,134.1 L108.8,128.6 L111.1,123.9 L113.4,119.8 L115.7,116.5 L118.0,113.9 L120.3,111.8 L122.6,110.3 L124.9,109.3 L127.2,108.8 L129.5,108.7 L131.8,109.0 L134.1,109.8 L136.4,110.8 L138.7,112.2 L141.0,113.9 L143.3,115.7 L145.6,117.9 L147.9,120.2 L150.2,122.6 L152.5,125.2 L154.8,127.9 L157.1,130.7 L159.4,133.5 L161.7,136.4 L164.0,139.2 L166.3,142.1 L168.6,145.0 L170.9,147.8 L173.2,150.5 L175.5,153.1 L177.8,155.7 L180.1,158.1 L182.4,160.4 L184.7,162.6 L187.0,164.6 L189.3,166.5 L191.6,168.2 L193.9,169.7 L196.2,171.0 L198.5,172.2 L200.8,173.1 L203.1,173.9 L205.4,174.4 L207.7,174.7 L210.0,174.8 L212.3,174.7 L214.6,174.4 L216.9,173.9 L219.2,173.1 L221.5,172.2 L223.8,171.0 L226.1,169.7 L228.4,168.2 L230.7,166.5 L233.0,164.6 L235.3,162.6 L237.6,160.4 L239.9,158.1 L242.2,155.7 L244.5,153.1 L246.8,150.5 L249.1,147.8 L251.4,145.0 L253.7,142.1 L256.0,139.2 L258.3,136.4 L260.6,133.5 L262.9,130.7 L265.2,127.9 L267.5,125.2 L269.8,122.6 L272.1,120.2 L274.4,117.9 L276.7,115.7 L279.0,113.9 L281.3,112.2 L283.6,110.8 L285.9,109.8 L288.2,109.0 L290.5,108.7 L292.8,108.8 L295.1,109.3 L297.4,110.3 L299.7,111.8 L302.0,113.9 L304.3,116.5 L306.6,119.8 L308.9,123.9 L311.2,128.6 L313.5,134.1 L315.8,140.4 L318.1,147.6 L320.4,155.7 L322.7,164.7 L325.0,174.8 L327.3,185.9 L329.6,198.1 L331.9,211.5 L334.2,226.1 L336.5,242.0 L338.8,259.2 L341.1,277.8 L343.4,279.0\"/><line class=\"c1\" x1=\"26\" y1=\"304\" x2=\"48\" y2=\"304\"/><text x=\"54\" y=\"309\">y = (x + 2)(x + 1)(x − 1)(x − 2): W shape</text><line class=\"c2\" x1=\"26\" y1=\"324\" x2=\"48\" y2=\"324\"/><text x=\"54\" y=\"329\">y = −x²(x − 2)(x + 2): M shape, touches at 0</text></svg>",
      "cap": "A positive quartic with four single roots, and a negative quartic with a repeated root at 0."
     },
     {
      "t": "mis",
      "w": "A repeated root makes the curve flatten out and cross.",
      "r": "A squared factor means the curve touches the axis and turns back.",
      "why": "Near \\(x = 2\\), \\((x - 2)^2\\) is positive on both sides, so \\(y\\) has the same sign on both sides: the curve can't cross. (A cubed factor would cross with a flat point, but that's beyond P1 sketches.)"
     }
    ]
   },
   {
    "h": "Reciprocal graphs and asymptotes",
    "b": [
     {
      "t": "p",
      "x": "\\(y = \\dfrac{k}{x}\\) has no value at \\(x = 0\\) (you can't divide by 0). As \\(x\\) gets close to 0, \\(y\\) gets huge; as \\(x\\) gets large, \\(y\\) gets close to 0 but never reaches it. Lines the curve approaches but never meets are **asymptotes**. Here they're the axes, \\(x = 0\\) and \\(y = 0\\)."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 346\" role=\"img\" aria-label=\"y = 2/x has branches in the top-right and bottom-left quadrants; y = 2/x^2 has both branches above the x-axis. Both approach the axes without touching them\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"150.0\" x2=\"404\" y2=\"150.0\"/><path class=\"ax\" d=\"M404,150.0 l-7,-4 M404,150.0 l-7,4\"/><line class=\"ax\" x1=\"210.0\" y1=\"282\" x2=\"210.0\" y2=\"16\"/><path class=\"ax\" d=\"M210.0,16 l-4,7 M210.0,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"168.0\">x</text><text class=\"i\" x=\"217.0\" y=\"22\">y</text><path class=\"c1\" d=\"M26.0,164.1 L27.2,164.1 L28.3,164.2 L29.5,164.3 L30.6,164.4 L31.7,164.5 L32.9,164.6 L34.0,164.7 L35.2,164.8 L36.4,164.9 L37.5,165.0 L38.6,165.1 L39.8,165.2 L41.0,165.3 L42.1,165.4 L43.2,165.5 L44.4,165.6 L45.5,165.7 L46.7,165.8 L47.8,166.0 L49.0,166.1 L50.2,166.2 L51.3,166.3 L52.4,166.4 L53.6,166.5 L54.8,166.7 L55.9,166.8 L57.1,166.9 L58.2,167.0 L59.4,167.2 L60.5,167.3 L61.7,167.4 L62.8,167.6 L63.9,167.7 L65.1,167.9 L66.2,168.0 L67.4,168.1 L68.5,168.3 L69.7,168.4 L70.8,168.6 L72.0,168.7 L73.2,168.9 L74.3,169.1 L75.5,169.2 L76.6,169.4 L77.8,169.6 L78.9,169.7 L80.1,169.9 L81.2,170.1 L82.3,170.3 L83.5,170.4 L84.7,170.6 L85.8,170.8 L87.0,171.0 L88.1,171.2 L89.2,171.4 L90.4,171.6 L91.5,171.8 L92.7,172.1 L93.9,172.3 L95.0,172.5 L96.1,172.7 L97.3,173.0 L98.5,173.2 L99.6,173.4 L100.7,173.7 L101.9,173.9 L103.0,174.2 L104.2,174.5 L105.4,174.7 L106.5,175.0 L107.6,175.3 L108.8,175.6 L110.0,175.9 L111.1,176.2 L112.2,176.5 L113.4,176.8 L114.5,177.1 L115.7,177.4 L116.8,177.8 L118.0,178.1 L119.1,178.5 L120.3,178.8 L121.4,179.2 L122.6,179.6 L123.8,180.0 L124.9,180.4 L126.1,180.8 L127.2,181.2 L128.4,181.7 L129.5,182.1 L130.6,182.6 L131.8,183.1 L132.9,183.6 L134.1,184.1 L135.2,184.6 L136.4,185.1 L137.6,185.7 L138.7,186.3 L139.8,186.9 L141.0,187.5 L142.1,188.1 L143.3,188.8 L144.4,189.5 L145.6,190.2 L146.8,190.9 L147.9,191.7 L149.1,192.4 L150.2,193.3 L151.4,194.1 L152.5,195.0 L153.7,195.9 L154.8,196.9 L155.9,197.9 L157.1,198.9 L158.2,200.0 L159.4,201.1 L160.5,202.3 L161.7,203.6 L162.8,204.9 L164.0,206.2 L165.2,207.7 L166.3,209.2 L167.5,210.8 L168.6,212.5 L169.8,214.3 L170.9,216.2 L172.0,218.2 L173.2,220.3 L174.3,222.6 L175.5,225.0 L176.7,227.6 L177.8,230.3 L178.9,233.3 L180.1,236.5 L181.2,240.0 L182.4,243.7 L183.5,247.8 L184.7,252.2 L185.9,257.1 L187.0,262.5 L188.2,268.4 L189.3,275.0 L190.5,279.0 M229.5,21.0 L230.7,25.0 L231.9,31.6 L233.0,37.5 L234.2,42.9 L235.3,47.8 L236.5,52.2 L237.6,56.3 L238.8,60.0 L239.9,63.5 L241.0,66.7 L242.2,69.7 L243.4,72.4 L244.5,75.0 L245.6,77.4 L246.8,79.7 L248.0,81.8 L249.1,83.8 L250.2,85.7 L251.4,87.5 L252.6,89.2 L253.7,90.8 L254.9,92.3 L256.0,93.8 L257.1,95.1 L258.3,96.4 L259.5,97.7 L260.6,98.9 L261.8,100.0 L262.9,101.1 L264.1,102.1 L265.2,103.1 L266.4,104.1 L267.5,105.0 L268.6,105.9 L269.8,106.7 L271.0,107.6 L272.1,108.3 L273.2,109.1 L274.4,109.8 L275.6,110.5 L276.7,111.2 L277.9,111.9 L279.0,112.5 L280.1,113.1 L281.3,113.7 L282.4,114.3 L283.6,114.9 L284.8,115.4 L285.9,115.9 L287.1,116.4 L288.2,116.9 L289.4,117.4 L290.5,117.9 L291.7,118.3 L292.8,118.8 L293.9,119.2 L295.1,119.6 L296.2,120.0 L297.4,120.4 L298.6,120.8 L299.7,121.2 L300.9,121.5 L302.0,121.9 L303.1,122.2 L304.3,122.6 L305.4,122.9 L306.6,123.2 L307.8,123.5 L308.9,123.8 L310.1,124.1 L311.2,124.4 L312.3,124.7 L313.5,125.0 L314.6,125.3 L315.8,125.5 L317.0,125.8 L318.1,126.1 L319.2,126.3 L320.4,126.6 L321.6,126.8 L322.7,127.0 L323.8,127.3 L325.0,127.5 L326.2,127.7 L327.3,127.9 L328.4,128.2 L329.6,128.4 L330.7,128.6 L331.9,128.8 L333.1,129.0 L334.2,129.2 L335.3,129.4 L336.5,129.6 L337.7,129.7 L338.8,129.9 L339.9,130.1 L341.1,130.3 L342.2,130.4 L343.4,130.6 L344.6,130.8 L345.7,130.9 L346.8,131.1 L348.0,131.3 L349.2,131.4 L350.3,131.6 L351.4,131.7 L352.6,131.9 L353.8,132.0 L354.9,132.1 L356.1,132.3 L357.2,132.4 L358.3,132.6 L359.5,132.7 L360.6,132.8 L361.8,133.0 L363.0,133.1 L364.1,133.2 L365.2,133.3 L366.4,133.5 L367.6,133.6 L368.7,133.7 L369.8,133.8 L371.0,133.9 L372.1,134.0 L373.3,134.2 L374.5,134.3 L375.6,134.4 L376.7,134.5 L377.9,134.6 L379.1,134.7 L380.2,134.8 L381.3,134.9 L382.5,135.0 L383.7,135.1 L384.8,135.2 L385.9,135.3 L387.1,135.4 L388.2,135.5 L389.4,135.6 L390.6,135.7 L391.7,135.8 L392.8,135.9 L394.0,135.9\"/><path class=\"c2\" d=\"M26.0,146.7 L27.2,146.6 L28.3,146.6 L29.5,146.5 L30.6,146.5 L31.7,146.4 L32.9,146.4 L34.0,146.3 L35.2,146.3 L36.4,146.2 L37.5,146.2 L38.6,146.1 L39.8,146.1 L41.0,146.0 L42.1,146.0 L43.2,145.9 L44.4,145.9 L45.5,145.8 L46.7,145.8 L47.8,145.7 L49.0,145.6 L50.2,145.6 L51.3,145.5 L52.4,145.4 L53.6,145.4 L54.8,145.3 L55.9,145.2 L57.1,145.2 L58.2,145.1 L59.4,145.0 L60.5,144.9 L61.7,144.9 L62.8,144.8 L63.9,144.7 L65.1,144.6 L66.2,144.5 L67.4,144.4 L68.5,144.3 L69.7,144.2 L70.8,144.1 L72.0,144.0 L73.2,143.9 L74.3,143.8 L75.5,143.7 L76.6,143.6 L77.8,143.5 L78.9,143.4 L80.1,143.3 L81.2,143.2 L82.3,143.0 L83.5,142.9 L84.7,142.8 L85.8,142.7 L87.0,142.5 L88.1,142.4 L89.2,142.2 L90.4,142.1 L91.5,141.9 L92.7,141.8 L93.9,141.6 L95.0,141.4 L96.1,141.3 L97.3,141.1 L98.5,140.9 L99.6,140.7 L100.7,140.5 L101.9,140.3 L103.0,140.1 L104.2,139.9 L105.4,139.7 L106.5,139.4 L107.6,139.2 L108.8,138.9 L110.0,138.7 L111.1,138.4 L112.2,138.1 L113.4,137.9 L114.5,137.6 L115.7,137.3 L116.8,136.9 L118.0,136.6 L119.1,136.3 L120.3,135.9 L121.4,135.5 L122.6,135.2 L123.8,134.8 L124.9,134.4 L126.1,133.9 L127.2,133.5 L128.4,133.0 L129.5,132.5 L130.6,132.0 L131.8,131.5 L132.9,130.9 L134.1,130.3 L135.2,129.7 L136.4,129.1 L137.6,128.4 L138.7,127.7 L139.8,127.0 L141.0,126.2 L142.1,125.4 L143.3,124.5 L144.4,123.6 L145.6,122.7 L146.8,121.7 L147.9,120.6 L149.1,119.5 L150.2,118.3 L151.4,117.1 L152.5,115.7 L153.7,114.3 L154.8,112.8 L155.9,111.2 L157.1,109.5 L158.2,107.7 L159.4,105.7 L160.5,103.7 L161.7,101.4 L162.8,99.0 L164.0,96.4 L165.2,93.7 L166.3,90.7 L167.5,87.4 L168.6,83.9 L169.8,80.0 L170.9,75.9 L172.0,71.3 L173.2,66.3 L174.3,60.8 L175.5,54.8 L176.7,48.1 L177.8,40.7 L178.9,32.5 L180.1,23.2 L181.2,21.0 M238.8,21.0 L239.9,23.2 L241.0,32.5 L242.2,40.7 L243.4,48.1 L244.5,54.8 L245.6,60.8 L246.8,66.3 L248.0,71.3 L249.1,75.9 L250.2,80.0 L251.4,83.9 L252.6,87.4 L253.7,90.7 L254.9,93.7 L256.0,96.4 L257.1,99.0 L258.3,101.4 L259.5,103.7 L260.6,105.7 L261.8,107.7 L262.9,109.5 L264.1,111.2 L265.2,112.8 L266.4,114.3 L267.5,115.7 L268.6,117.1 L269.8,118.3 L271.0,119.5 L272.1,120.6 L273.2,121.7 L274.4,122.7 L275.6,123.6 L276.7,124.5 L277.9,125.4 L279.0,126.2 L280.1,127.0 L281.3,127.7 L282.4,128.4 L283.6,129.1 L284.8,129.7 L285.9,130.3 L287.1,130.9 L288.2,131.5 L289.4,132.0 L290.5,132.5 L291.7,133.0 L292.8,133.5 L293.9,133.9 L295.1,134.4 L296.2,134.8 L297.4,135.2 L298.6,135.5 L299.7,135.9 L300.9,136.3 L302.0,136.6 L303.1,136.9 L304.3,137.3 L305.4,137.6 L306.6,137.9 L307.8,138.1 L308.9,138.4 L310.1,138.7 L311.2,138.9 L312.3,139.2 L313.5,139.4 L314.6,139.7 L315.8,139.9 L317.0,140.1 L318.1,140.3 L319.2,140.5 L320.4,140.7 L321.6,140.9 L322.7,141.1 L323.8,141.3 L325.0,141.4 L326.2,141.6 L327.3,141.8 L328.4,141.9 L329.6,142.1 L330.7,142.2 L331.9,142.4 L333.1,142.5 L334.2,142.7 L335.3,142.8 L336.5,142.9 L337.7,143.0 L338.8,143.2 L339.9,143.3 L341.1,143.4 L342.2,143.5 L343.4,143.6 L344.6,143.7 L345.7,143.8 L346.8,143.9 L348.0,144.0 L349.2,144.1 L350.3,144.2 L351.4,144.3 L352.6,144.4 L353.8,144.5 L354.9,144.6 L356.1,144.7 L357.2,144.8 L358.3,144.9 L359.5,144.9 L360.6,145.0 L361.8,145.1 L363.0,145.2 L364.1,145.2 L365.2,145.3 L366.4,145.4 L367.6,145.4 L368.7,145.5 L369.8,145.6 L371.0,145.6 L372.1,145.7 L373.3,145.8 L374.5,145.8 L375.6,145.9 L376.7,145.9 L377.9,146.0 L379.1,146.0 L380.2,146.1 L381.3,146.1 L382.5,146.2 L383.7,146.2 L384.8,146.3 L385.9,146.3 L387.1,146.4 L388.2,146.4 L389.4,146.5 L390.6,146.5 L391.7,146.6 L392.8,146.6 L394.0,146.7\"/><line class=\"c1\" x1=\"26\" y1=\"304\" x2=\"48\" y2=\"304\"/><text x=\"54\" y=\"309\">y = 2/x: opposite quadrants</text><line class=\"c2\" x1=\"26\" y1=\"324\" x2=\"48\" y2=\"324\"/><text x=\"54\" y=\"329\">y = 2/x²: both branches above the x-axis</text></svg>",
      "cap": "\\(y = \\frac{2}{x}\\) and \\(y = \\frac{2}{x^2}\\). Both have asymptotes \\(x = 0\\) and \\(y = 0\\)."
     },
     {
      "t": "list",
      "x": [
       "\\(y = \\dfrac{k}{x}\\), \\(k > 0\\): branches in the top-right and bottom-left. \\(k < 0\\): top-left and bottom-right.",
       "\\(y = \\dfrac{k}{x^2}\\), \\(k > 0\\): both branches above the \\(x\\)-axis, because \\(x^2\\) is always positive. \\(k < 0\\): both below."
      ]
     },
     {
      "t": "mis",
      "w": "The curve eventually touches or crosses the axes.",
      "r": "It gets ever closer but never meets them.",
      "why": "In a sketch, draw the branches bending towards the axes without touching. A curve that hits an axis loses the shape mark."
     },
     {
      "t": "chk",
      "q": "Which describes \\(y = -\\dfrac{3}{x^2}\\)?",
      "o": [
       "Both branches below the x-axis",
       "Branches top-left and bottom-right",
       "Both branches above the x-axis",
       "It crosses the y-axis at −3"
      ],
      "c": 0,
      "why": "\\(x^2 > 0\\) for every \\(x \\neq 0\\), so \\(-\\frac{3}{x^2}\\) is always negative. It never meets the \\(y\\)-axis because \\(x = 0\\) is not allowed."
     }
    ]
   },
   {
    "h": "Using intersections to solve equations",
    "b": [
     {
      "t": "p",
      "x": "If you sketch \\(y = f(x)\\) and \\(y = g(x)\\) on the same axes, every crossing point is a solution of \\(f(x) = g(x)\\). So the **number of crossings is the number of real solutions**. Exam questions say: 'Hence state the number of real solutions of \\(\\ldots\\)'. The word 'hence' tells you to use your sketch."
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "(a) On the same axes sketch \\(y = x(4 - x)\\) and \\(y = \\dfrac{3}{x}\\). (b) Hence state the number of real solutions of \\(x^2(4 - x) = 3\\). (c) Show that \\(x = 1\\) is a solution and find the others exactly.",
      "s": [
       "(a) \\(y = x(4 - x)\\) is ∩-shaped through \\((0, 0)\\) and \\((4, 0)\\), maximum \\((2, 4)\\). \\(y = \\frac{3}{x}\\) has branches top-right and bottom-left.",
       "(b) Dividing \\(x^2(4 - x) = 3\\) by \\(x\\) gives \\(x(4 - x) = \\frac{3}{x}\\) (fine, as \\(x = 0\\) isn't a solution). The graphs cross twice for \\(x > 0\\) and once for \\(x < 0\\), where both are negative. So **3** real solutions.",
       "(c) \\(x = 1\\): \\(1^2(4 - 1) = 3\\). ✓ Rearrange: \\(x^3 - 4x^2 + 3 = 0\\). Since \\(x = 1\\) is a root, \\((x - 1)\\) is a factor: \\(x^3 - 4x^2 + 3 = (x - 1)(x^2 + bx + c)\\).",
       "Compare coefficients: the constant gives \\(-c = 3\\), so \\(c = -3\\); the \\(x^2\\) term gives \\(b - 1 = -4\\), so \\(b = -3\\). So \\((x - 1)(x^2 - 3x - 3) = 0\\).",
       "Quadratic formula: \\(x = \\dfrac{3 \\pm \\sqrt{9 + 12}}{2} = \\dfrac{3 \\pm \\sqrt{21}}{2}\\)."
      ],
      "a": "3 solutions: \\(x = 1\\) and \\(x = \\frac{3 \\pm \\sqrt{21}}{2}\\) (about 3.79 and −0.79)"
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 346\" role=\"img\" aria-label=\"The parabola y = x(4 - x) and the curve y = 3/x meet three times: at x = 1, about x = 3.79, and about x = -0.79\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"160.3\" x2=\"404\" y2=\"160.3\"/><path class=\"ax\" d=\"M404,160.3 l-7,-4 M404,160.3 l-7,4\"/><line class=\"ax\" x1=\"135.4\" y1=\"282\" x2=\"135.4\" y2=\"16\"/><path class=\"ax\" d=\"M135.4,16 l-4,7 M135.4,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"178.3\">x</text><text class=\"i\" x=\"142.4\" y=\"22\">y</text><path class=\"c1\" d=\"M78.9,279.0 L81.2,275.0 L83.5,269.1 L85.8,263.4 L88.1,257.7 L90.4,252.1 L92.7,246.6 L95.0,241.1 L97.3,235.8 L99.6,230.6 L101.9,225.4 L104.2,220.3 L106.5,215.4 L108.8,210.5 L111.1,205.7 L113.4,201.0 L115.7,196.3 L118.0,191.8 L120.3,187.4 L122.6,183.0 L124.9,178.7 L127.2,174.5 L129.5,170.4 L131.8,166.4 L134.1,162.5 L136.4,158.7 L138.7,154.9 L141.0,151.3 L143.3,147.7 L145.6,144.3 L147.9,140.9 L150.2,137.6 L152.5,134.4 L154.8,131.2 L157.1,128.2 L159.4,125.3 L161.7,122.4 L164.0,119.6 L166.3,117.0 L168.6,114.4 L170.9,111.9 L173.2,109.4 L175.5,107.1 L177.8,104.9 L180.1,102.7 L182.4,100.7 L184.7,98.7 L187.0,96.8 L189.3,95.0 L191.6,93.3 L193.9,91.7 L196.2,90.2 L198.5,88.7 L200.8,87.4 L203.1,86.1 L205.4,84.9 L207.7,83.8 L210.0,82.8 L212.3,81.9 L214.6,81.1 L216.9,80.4 L219.2,79.7 L221.5,79.2 L223.8,78.7 L226.1,78.3 L228.4,78.0 L230.7,77.8 L233.0,77.7 L235.3,77.7 L237.6,77.7 L239.9,77.9 L242.2,78.1 L244.5,78.4 L246.8,78.9 L249.1,79.4 L251.4,80.0 L253.7,80.6 L256.0,81.4 L258.3,82.3 L260.6,83.2 L262.9,84.2 L265.2,85.4 L267.5,86.6 L269.8,87.9 L272.1,89.3 L274.4,90.7 L276.7,92.3 L279.0,93.9 L281.3,95.7 L283.6,97.5 L285.9,99.4 L288.2,101.4 L290.5,103.5 L292.8,105.7 L295.1,108.0 L297.4,110.3 L299.7,112.8 L302.0,115.3 L304.3,118.0 L306.6,120.7 L308.9,123.5 L311.2,126.4 L313.5,129.3 L315.8,132.4 L318.1,135.6 L320.4,138.8 L322.7,142.1 L325.0,145.6 L327.3,149.1 L329.6,152.7 L331.9,156.4 L334.2,160.1 L336.5,164.0 L338.8,167.9 L341.1,172.0 L343.4,176.1 L345.7,180.3 L348.0,184.6 L350.3,189.0 L352.6,193.5 L354.9,198.1 L357.2,202.7 L359.5,207.5 L361.8,212.3 L364.1,217.2 L366.4,222.3 L368.7,227.4 L371.0,232.5 L373.3,237.8 L375.6,243.2 L377.9,248.6 L380.2,254.2 L382.5,259.8 L384.8,265.5 L387.1,271.3 L389.4,277.2 L391.7,279.0\"/><path class=\"c2\" d=\"M26.0,188.5 L27.1,188.8 L28.3,189.1 L29.4,189.4 L30.6,189.8 L31.8,190.1 L32.9,190.4 L34.1,190.8 L35.2,191.1 L36.4,191.5 L37.5,191.8 L38.6,192.2 L39.8,192.6 L41.0,193.0 L42.1,193.4 L43.2,193.8 L44.4,194.2 L45.5,194.6 L46.7,195.1 L47.9,195.5 L49.0,196.0 L50.1,196.5 L51.3,197.0 L52.5,197.5 L53.6,198.0 L54.8,198.6 L55.9,199.1 L57.1,199.7 L58.2,200.3 L59.4,200.9 L60.5,201.5 L61.6,202.1 L62.8,202.8 L64.0,203.5 L65.1,204.2 L66.2,204.9 L67.4,205.7 L68.6,206.5 L69.7,207.3 L70.8,208.1 L72.0,209.0 L73.2,209.9 L74.3,210.8 L75.4,211.8 L76.6,212.8 L77.8,213.8 L78.9,214.9 L80.1,216.0 L81.2,217.2 L82.3,218.4 L83.5,219.7 L84.7,221.1 L85.8,222.5 L87.0,224.0 L88.1,225.5 L89.2,227.1 L90.4,228.8 L91.5,230.6 L92.7,232.5 L93.9,234.5 L95.0,236.6 L96.1,238.9 L97.3,241.2 L98.5,243.8 L99.6,246.4 L100.8,249.3 L101.9,252.4 L103.0,255.6 L104.2,259.1 L105.4,262.9 L106.5,267.0 L107.6,271.4 L108.8,276.2 L110.0,279.0 M157.1,21.0 L158.2,25.4 L159.4,31.8 L160.6,37.7 L161.7,43.1 L162.8,48.0 L164.0,52.5 L165.2,56.7 L166.3,60.5 L167.5,64.1 L168.6,67.4 L169.8,70.6 L170.9,73.5 L172.0,76.2 L173.2,78.8 L174.3,81.2 L175.5,83.4 L176.7,85.6 L177.8,87.6 L178.9,89.5 L180.1,91.3 L181.2,93.1 L182.4,94.7 L183.6,96.3 L184.7,97.8 L185.8,99.2 L187.0,100.6 L188.2,101.9 L189.3,103.1 L190.5,104.3 L191.6,105.5 L192.7,106.6 L193.9,107.6 L195.0,108.6 L196.2,109.6 L197.4,110.6 L198.5,111.5 L199.7,112.3 L200.8,113.2 L201.9,114.0 L203.1,114.8 L204.2,115.5 L205.4,116.3 L206.5,117.0 L207.7,117.7 L208.8,118.4 L210.0,119.0 L211.2,119.6 L212.3,120.2 L213.5,120.8 L214.6,121.4 L215.8,122.0 L216.9,122.5 L218.0,123.0 L219.2,123.5 L220.4,124.0 L221.5,124.5 L222.7,125.0 L223.8,125.5 L225.0,125.9 L226.1,126.3 L227.2,126.8 L228.4,127.2 L229.5,127.6 L230.7,128.0 L231.8,128.4 L233.0,128.7 L234.1,129.1 L235.3,129.5 L236.5,129.8 L237.6,130.2 L238.8,130.5 L239.9,130.8 L241.0,131.1 L242.2,131.5 L243.4,131.8 L244.5,132.1 L245.6,132.4 L246.8,132.7 L247.9,132.9 L249.1,133.2 L250.2,133.5 L251.4,133.8 L252.6,134.0 L253.7,134.3 L254.9,134.5 L256.0,134.8 L257.1,135.0 L258.3,135.2 L259.4,135.5 L260.6,135.7 L261.8,135.9 L262.9,136.2 L264.0,136.4 L265.2,136.6 L266.4,136.8 L267.5,137.0 L268.6,137.2 L269.8,137.4 L271.0,137.6 L272.1,137.8 L273.2,138.0 L274.4,138.2 L275.5,138.3 L276.7,138.5 L277.9,138.7 L279.0,138.9 L280.1,139.0 L281.3,139.2 L282.4,139.4 L283.6,139.5 L284.8,139.7 L285.9,139.8 L287.1,140.0 L288.2,140.2 L289.3,140.3 L290.5,140.5 L291.6,140.6 L292.8,140.7 L293.9,140.9 L295.1,141.0 L296.2,141.2 L297.4,141.3 L298.6,141.4 L299.7,141.6 L300.9,141.7 L302.0,141.8 L303.1,142.0 L304.3,142.1 L305.4,142.2 L306.6,142.3 L307.8,142.4 L308.9,142.6 L310.1,142.7 L311.2,142.8 L312.4,142.9 L313.5,143.0 L314.7,143.1 L315.8,143.2 L316.9,143.3 L318.1,143.5 L319.2,143.6 L320.4,143.7 L321.6,143.8 L322.7,143.9 L323.9,144.0 L325.0,144.1 L326.2,144.2 L327.3,144.3 L328.4,144.4 L329.6,144.5 L330.7,144.5 L331.9,144.6 L333.1,144.7 L334.2,144.8 L335.3,144.9 L336.5,145.0 L337.7,145.1 L338.8,145.2 L339.9,145.3 L341.1,145.3 L342.2,145.4 L343.4,145.5 L344.6,145.6 L345.7,145.7 L346.8,145.8 L348.0,145.8 L349.1,145.9 L350.3,146.0 L351.4,146.1 L352.6,146.1 L353.8,146.2 L354.9,146.3 L356.1,146.4 L357.2,146.4 L358.3,146.5 L359.5,146.6 L360.6,146.6 L361.8,146.7 L362.9,146.8 L364.1,146.9 L365.2,146.9 L366.4,147.0 L367.6,147.1 L368.7,147.1 L369.8,147.2 L371.0,147.2 L372.2,147.3 L373.3,147.4 L374.4,147.4 L375.6,147.5 L376.7,147.6 L377.9,147.6 L379.1,147.7 L380.2,147.7 L381.3,147.8 L382.5,147.9 L383.7,147.9 L384.8,148.0 L386.0,148.0 L387.1,148.1 L388.2,148.1 L389.4,148.2 L390.6,148.2 L391.7,148.3 L392.8,148.4 L394.0,148.4\"/><circle class=\"pt\" cx=\"185.1\" cy=\"98.3\" r=\"4\"/><circle class=\"pt\" cx=\"323.9\" cy=\"144.0\" r=\"4\"/><circle class=\"pt\" cx=\"96.1\" cy=\"238.7\" r=\"4\"/><text class=\"\" x=\"88.1\" y=\"230.7\" text-anchor=\"end\">x ≈ −0.79</text><text class=\"\" x=\"177.1\" y=\"88.3\" text-anchor=\"end\">x = 1</text><text class=\"\" x=\"331.9\" y=\"136.0\" text-anchor=\"start\">x ≈ 3.79</text><line class=\"c1\" x1=\"26\" y1=\"304\" x2=\"48\" y2=\"304\"/><text x=\"54\" y=\"309\">y = x(4 − x)</text><line class=\"c2\" x1=\"26\" y1=\"324\" x2=\"48\" y2=\"324\"/><text x=\"54\" y=\"329\">y = 3/x</text></svg>",
      "cap": "The three crossings match the three solutions found in (c)."
     },
     {
      "t": "chk",
      "q": "How many real solutions does \\(\\dfrac{1}{x^2} = x + 3\\) have? (Sketch \\(y = \\frac{1}{x^2}\\) and the line \\(y = x + 3\\).)",
      "v": [
       3
      ],
      "a": "3",
      "why": "The line crosses the \\(y\\)-axis at 3 and the \\(x\\)-axis at \\(-3\\). For \\(x > 0\\) it meets the falling right branch once. For \\(x < 0\\) the line drops from 3 to 0 as \\(x\\) goes to \\(-3\\), while \\(\\frac{1}{x^2}\\) rises from near 0 to infinity as \\(x\\) approaches 0: they cross twice on the left. Total 3.",
      "hint": "a whole number"
     }
    ]
   }
  ],
  "sum": [
   "Shape from the leading term's sign; roots from the factors; \\(y\\)-intercept from \\(x = 0\\). Label every point.",
   "A single root crosses the axis; a squared root touches and turns back.",
   "\\(y = \\frac{k}{x}\\) and \\(y = \\frac{k}{x^2}\\) have asymptotes \\(x = 0\\) and \\(y = 0\\); \\(\\frac{k}{x^2}\\) keeps the sign of \\(k\\) on both sides.",
   "The number of crossings of two sketched curves is the number of real solutions: 'hence' means use the sketch."
  ],
  "exam": "In the real papers: tested in 6 of the 6 WMA11 sessions from Oct 2023 to Jun 2025, about 4 marks a paper when it comes up, often inside a longer question."
 },
 "ma-p1-alg.8": {
  "mins": 25,
  "goal": "apply the four transformations \\(f(x) + a\\), \\(f(x + a)\\), \\(af(x)\\) and \\(f(ax)\\) (and reflections) to any sketch, track exactly where points and asymptotes move, and work backwards from a transformed graph to find a constant.",
  "know": [
   "Function notation: \\(f(x) = x^2\\) means \\(f(3) = 9\\) and \\(f(x + 1) = (x + 1)^2\\).",
   "Sketching curves and asymptotes (previous lesson)."
  ],
  "parts": [
   {
    "h": "Translations: up-down and left-right",
    "b": [
     {
      "t": "p",
      "x": "\\(y = f(x) + a\\) adds \\(a\\) to every \\(y\\)-value, so the whole graph moves **up** by \\(a\\) (down if \\(a < 0\\))."
     },
     {
      "t": "p",
      "x": "\\(y = f(x + a)\\) is the surprising one: it moves the graph **left** by \\(a\\). Why? Take \\(f(x) = x^2\\), whose vertex is where the inside equals 0. For \\(f(x - 3) = (x - 3)^2\\), the inside is 0 when \\(x = 3\\). The vertex has moved to \\(x = 3\\): **right** 3, even though the sign is minus."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 366\" role=\"img\" aria-label=\"y = x^2 in blue, y = x^2 + 2 shifted up by 2, and y = (x - 3)^2 shifted right by 3\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"244.8\" x2=\"404\" y2=\"244.8\"/><path class=\"ax\" d=\"M404,244.8 l-7,-4 M404,244.8 l-7,4\"/><line class=\"ax\" x1=\"166.2\" y1=\"282\" x2=\"166.2\" y2=\"16\"/><path class=\"ax\" d=\"M166.2,16 l-4,7 M166.2,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"262.8\">x</text><text class=\"i\" x=\"173.2\" y=\"22\">y</text><path class=\"c1\" d=\"M44.4,21.0 L46.7,27.8 L49.0,36.0 L51.3,44.2 L53.6,52.1 L55.9,59.9 L58.2,67.5 L60.5,75.0 L62.8,82.3 L65.1,89.5 L67.4,96.5 L69.7,103.3 L72.0,110.0 L74.3,116.5 L76.6,122.8 L78.9,129.0 L81.2,135.0 L83.5,140.9 L85.8,146.6 L88.1,152.1 L90.4,157.5 L92.7,162.7 L95.0,167.8 L97.3,172.7 L99.6,177.4 L101.9,182.0 L104.2,186.4 L106.5,190.7 L108.8,194.8 L111.1,198.7 L113.4,202.5 L115.7,206.1 L118.0,209.5 L120.3,212.8 L122.6,215.9 L124.9,218.9 L127.2,221.7 L129.5,224.4 L131.8,226.8 L134.1,229.2 L136.4,231.3 L138.7,233.3 L141.0,235.2 L143.3,236.9 L145.6,238.4 L147.9,239.7 L150.2,240.9 L152.5,242.0 L154.8,242.9 L157.1,243.6 L159.4,244.1 L161.7,244.5 L164.0,244.8 L166.3,244.8 L168.6,244.7 L170.9,244.5 L173.2,244.1 L175.5,243.5 L177.8,242.8 L180.1,241.9 L182.4,240.8 L184.7,239.6 L187.0,238.2 L189.3,236.7 L191.6,235.0 L193.9,233.2 L196.2,231.1 L198.5,229.0 L200.8,226.6 L203.1,224.1 L205.4,221.5 L207.7,218.6 L210.0,215.6 L212.3,212.5 L214.6,209.2 L216.9,205.7 L219.2,202.1 L221.5,198.3 L223.8,194.4 L226.1,190.3 L228.4,186.0 L230.7,181.6 L233.0,177.0 L235.3,172.2 L237.6,167.3 L239.9,162.2 L242.2,157.0 L244.5,151.6 L246.8,146.0 L249.1,140.3 L251.4,134.4 L253.7,128.4 L256.0,122.2 L258.3,115.8 L260.6,109.3 L262.9,102.6 L265.2,95.8 L267.5,88.8 L269.8,81.6 L272.1,74.3 L274.4,66.8 L276.7,59.2 L279.0,51.4 L281.3,43.4 L283.6,35.3 L285.9,27.0 L288.2,21.0\"/><path class=\"c2\" d=\"M60.5,21.0 L62.8,24.0 L65.1,31.1 L67.4,38.1 L69.7,44.9 L72.0,51.6 L74.3,58.1 L76.6,64.5 L78.9,70.6 L81.2,76.7 L83.5,82.5 L85.8,88.2 L88.1,93.8 L90.4,99.1 L92.7,104.4 L95.0,109.4 L97.3,114.3 L99.6,119.1 L101.9,123.6 L104.2,128.1 L106.5,132.3 L108.8,136.4 L111.1,140.3 L113.4,144.1 L115.7,147.7 L118.0,151.2 L120.3,154.5 L122.6,157.6 L124.9,160.6 L127.2,163.4 L129.5,166.0 L131.8,168.5 L134.1,170.8 L136.4,173.0 L138.7,175.0 L141.0,176.8 L143.3,178.5 L145.6,180.0 L147.9,181.4 L150.2,182.6 L152.5,183.6 L154.8,184.5 L157.1,185.2 L159.4,185.8 L161.7,186.2 L164.0,186.4 L166.3,186.5 L168.6,186.4 L170.9,186.1 L173.2,185.7 L175.5,185.2 L177.8,184.4 L180.1,183.5 L182.4,182.5 L184.7,181.3 L187.0,179.9 L189.3,178.4 L191.6,176.7 L193.9,174.8 L196.2,172.8 L198.5,170.6 L200.8,168.3 L203.1,165.8 L205.4,163.1 L207.7,160.3 L210.0,157.3 L212.3,154.2 L214.6,150.8 L216.9,147.4 L219.2,143.8 L221.5,140.0 L223.8,136.0 L226.1,131.9 L228.4,127.6 L230.7,123.2 L233.0,118.6 L235.3,113.9 L237.6,109.0 L239.9,103.9 L242.2,98.6 L244.5,93.2 L246.8,87.7 L249.1,82.0 L251.4,76.1 L253.7,70.1 L256.0,63.9 L258.3,57.5 L260.6,51.0 L262.9,44.3 L265.2,37.4 L267.5,30.4 L269.8,23.3 L272.1,21.0\"/><path class=\"c3\" d=\"M175.5,21.0 L177.8,26.6 L180.1,34.9 L182.4,43.0 L184.7,51.0 L187.0,58.8 L189.3,66.5 L191.6,74.0 L193.9,81.3 L196.2,88.5 L198.5,95.5 L200.8,102.3 L203.1,109.0 L205.4,115.5 L207.7,121.9 L210.0,128.1 L212.3,134.2 L214.6,140.1 L216.9,145.8 L219.2,151.3 L221.5,156.7 L223.8,162.0 L226.1,167.1 L228.4,172.0 L230.7,176.7 L233.0,181.3 L235.3,185.8 L237.6,190.1 L239.9,194.2 L242.2,198.1 L244.5,201.9 L246.8,205.6 L249.1,209.0 L251.4,212.3 L253.7,215.5 L256.0,218.5 L258.3,221.3 L260.6,224.0 L262.9,226.5 L265.2,228.8 L267.5,231.0 L269.8,233.1 L272.1,234.9 L274.4,236.6 L276.7,238.2 L279.0,239.6 L281.3,240.8 L283.6,241.8 L285.9,242.7 L288.2,243.5 L290.5,244.1 L292.8,244.5 L295.1,244.7 L297.4,244.8 L299.7,244.8 L302.0,244.5 L304.3,244.1 L306.6,243.6 L308.9,242.9 L311.2,242.0 L313.5,241.0 L315.8,239.8 L318.1,238.4 L320.4,236.9 L322.7,235.3 L325.0,233.4 L327.3,231.4 L329.6,229.3 L331.9,227.0 L334.2,224.5 L336.5,221.8 L338.8,219.0 L341.1,216.1 L343.4,213.0 L345.7,209.7 L348.0,206.2 L350.3,202.6 L352.6,198.9 L354.9,194.9 L357.2,190.9 L359.5,186.6 L361.8,182.2 L364.1,177.6 L366.4,172.9 L368.7,168.0 L371.0,163.0 L373.3,157.8 L375.6,152.4 L377.9,146.8 L380.2,141.2 L382.5,135.3 L384.8,129.3 L387.1,123.1 L389.4,116.8 L391.7,110.3 L394.0,103.6\"/><circle class=\"pt1\" cx=\"166.2\" cy=\"244.8\" r=\"4\"/><circle class=\"pt2\" cx=\"166.2\" cy=\"186.5\" r=\"4\"/><circle class=\"pt\" cx=\"297.6\" cy=\"244.8\" r=\"4\"/><line class=\"c1\" x1=\"26\" y1=\"304\" x2=\"48\" y2=\"304\"/><text x=\"54\" y=\"309\">y = f(x) = x²: vertex (0, 0)</text><line class=\"c2\" x1=\"26\" y1=\"324\" x2=\"48\" y2=\"324\"/><text x=\"54\" y=\"329\">y = f(x) + 2: up 2, vertex (0, 2)</text><line class=\"c3\" x1=\"26\" y1=\"344\" x2=\"48\" y2=\"344\"/><text x=\"54\" y=\"349\">y = f(x − 3): right 3, vertex (3, 0)</text></svg>",
      "cap": "Outside the bracket moves the graph vertically, the way the sign says. Inside the bracket moves it horizontally, the opposite way."
     },
     {
      "t": "key",
      "x": "\\(f(x) + a\\): translation by \\(\\begin{pmatrix} 0 \\\\ a \\end{pmatrix}\\) (up \\(a\\)).   \\(f(x + a)\\): translation by \\(\\begin{pmatrix} -a \\\\ 0 \\end{pmatrix}\\) (left \\(a\\))."
     },
     {
      "t": "mis",
      "w": "\\(y = f(x + 3)\\) moves the graph right 3.",
      "r": "It moves the graph left 3.",
      "why": "Ask 'what \\(x\\) makes the inside equal what it used to be?' The old point at \\(x = 0\\) now happens when \\(x + 3 = 0\\), at \\(x = -3\\)."
     }
    ]
   },
   {
    "h": "Stretches and reflections",
    "b": [
     {
      "t": "p",
      "x": "\\(y = af(x)\\) multiplies every \\(y\\)-value by \\(a\\): a **vertical stretch**, scale factor \\(a\\). Points on the \\(x\\)-axis (\\(y = 0\\)) stay put."
     },
     {
      "t": "p",
      "x": "\\(y = f(ax)\\) is a **horizontal stretch** with scale factor \\(\\frac{1}{a}\\). So \\(f(2x)\\) squashes the graph towards the \\(y\\)-axis by a factor of 2: every \\(x\\)-coordinate is **halved**. Points on the \\(y\\)-axis stay put."
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 346\" role=\"img\" aria-label=\"A cubic y = f(x) with roots -2, 0 and 2, and y = f(2x), squashed towards the y-axis with roots -1, 0 and 1\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"150.0\" x2=\"404\" y2=\"150.0\"/><path class=\"ax\" d=\"M404,150.0 l-7,-4 M404,150.0 l-7,4\"/><line class=\"ax\" x1=\"210.0\" y1=\"282\" x2=\"210.0\" y2=\"16\"/><path class=\"ax\" d=\"M210.0,16 l-4,7 M210.0,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"168.0\">x</text><text class=\"i\" x=\"217.0\" y=\"22\">y</text><path class=\"c1\" d=\"M53.6,279.0 L55.9,275.9 L58.2,265.7 L60.5,255.9 L62.8,246.5 L65.1,237.4 L67.4,228.7 L69.7,220.4 L72.0,212.4 L74.3,204.7 L76.6,197.3 L78.9,190.3 L81.2,183.6 L83.5,177.3 L85.8,171.2 L88.1,165.5 L90.4,160.0 L92.7,154.9 L95.0,150.0 L97.3,145.4 L99.6,141.1 L101.9,137.1 L104.2,133.3 L106.5,129.8 L108.8,126.6 L111.1,123.6 L113.4,120.8 L115.7,118.3 L118.0,116.0 L120.3,113.9 L122.6,112.1 L124.9,110.5 L127.2,109.1 L129.5,107.8 L131.8,106.8 L134.1,106.0 L136.4,105.4 L138.7,104.9 L141.0,104.7 L143.3,104.5 L145.6,104.6 L147.9,104.8 L150.2,105.2 L152.5,105.7 L154.8,106.4 L157.1,107.2 L159.4,108.1 L161.7,109.1 L164.0,110.3 L166.3,111.6 L168.6,113.0 L170.9,114.5 L173.2,116.1 L175.5,117.8 L177.8,119.5 L180.1,121.4 L182.4,123.3 L184.7,125.3 L187.0,127.3 L189.3,129.4 L191.6,131.6 L193.9,133.8 L196.2,136.0 L198.5,138.3 L200.8,140.6 L203.1,142.9 L205.4,145.3 L207.7,147.6 L210.0,150.0 L212.3,152.4 L214.6,154.7 L216.9,157.1 L219.2,159.4 L221.5,161.7 L223.8,164.0 L226.1,166.2 L228.4,168.4 L230.7,170.6 L233.0,172.7 L235.3,174.7 L237.6,176.7 L239.9,178.6 L242.2,180.5 L244.5,182.2 L246.8,183.9 L249.1,185.5 L251.4,187.0 L253.7,188.4 L256.0,189.7 L258.3,190.9 L260.6,191.9 L262.9,192.8 L265.2,193.6 L267.5,194.3 L269.8,194.8 L272.1,195.2 L274.4,195.4 L276.7,195.5 L279.0,195.3 L281.3,195.1 L283.6,194.6 L285.9,194.0 L288.2,193.2 L290.5,192.2 L292.8,190.9 L295.1,189.5 L297.4,187.9 L299.7,186.1 L302.0,184.0 L304.3,181.7 L306.6,179.2 L308.9,176.4 L311.2,173.4 L313.5,170.2 L315.8,166.7 L318.1,162.9 L320.4,158.9 L322.7,154.6 L325.0,150.0 L327.3,145.1 L329.6,140.0 L331.9,134.5 L334.2,128.8 L336.5,122.7 L338.8,116.4 L341.1,109.7 L343.4,102.7 L345.7,95.3 L348.0,87.6 L350.3,79.6 L352.6,71.3 L354.9,62.6 L357.2,53.5 L359.5,44.1 L361.8,34.3 L364.1,24.1 L366.4,21.0\"/><path class=\"c2\" d=\"M131.8,279.0 L134.1,265.7 L136.4,246.5 L138.7,228.7 L141.0,212.4 L143.3,197.3 L145.6,183.6 L147.9,171.2 L150.2,160.0 L152.5,150.0 L154.8,141.1 L157.1,133.3 L159.4,126.6 L161.7,120.8 L164.0,116.0 L166.3,112.1 L168.6,109.1 L170.9,106.8 L173.2,105.4 L175.5,104.7 L177.8,104.6 L180.1,105.2 L182.4,106.4 L184.7,108.1 L187.0,110.3 L189.3,113.0 L191.6,116.1 L193.9,119.5 L196.2,123.3 L198.5,127.3 L200.8,131.6 L203.1,136.0 L205.4,140.6 L207.7,145.3 L210.0,150.0 L212.3,154.7 L214.6,159.4 L216.9,164.0 L219.2,168.4 L221.5,172.7 L223.8,176.7 L226.1,180.5 L228.4,183.9 L230.7,187.0 L233.0,189.7 L235.3,191.9 L237.6,193.6 L239.9,194.8 L242.2,195.4 L244.5,195.3 L246.8,194.6 L249.1,193.2 L251.4,190.9 L253.7,187.9 L256.0,184.0 L258.3,179.2 L260.6,173.4 L262.9,166.7 L265.2,158.9 L267.5,150.0 L269.8,140.0 L272.1,128.8 L274.4,116.4 L276.7,102.7 L279.0,87.6 L281.3,71.3 L283.6,53.5 L285.9,34.3 L288.2,21.0\"/><circle class=\"pt1\" cx=\"95.0\" cy=\"150.0\" r=\"4\"/><circle class=\"pt1\" cx=\"210.0\" cy=\"150.0\" r=\"4\"/><circle class=\"pt1\" cx=\"325.0\" cy=\"150.0\" r=\"4\"/><circle class=\"pt2\" cx=\"152.5\" cy=\"150.0\" r=\"4\"/><circle class=\"pt2\" cx=\"267.5\" cy=\"150.0\" r=\"4\"/><line class=\"c1\" x1=\"26\" y1=\"304\" x2=\"48\" y2=\"304\"/><text x=\"54\" y=\"309\">y = f(x): roots −2, 0, 2</text><line class=\"c2\" x1=\"26\" y1=\"324\" x2=\"48\" y2=\"324\"/><text x=\"54\" y=\"329\">y = f(2x): squashed, roots −1, 0, 1</text></svg>",
      "cap": "\\(y = f(2x)\\): the roots \\(-2, 0, 2\\) become \\(-1, 0, 1\\), and heights are unchanged."
     },
     {
      "t": "p",
      "x": "With \\(a = -1\\) these are reflections: \\(y = -f(x)\\) reflects in the \\(x\\)-axis; \\(y = f(-x)\\) reflects in the \\(y\\)-axis."
     },
     {
      "t": "table",
      "head": [
       "Equation",
       "What happens",
       "Point \\((p, q)\\) goes to"
      ],
      "rows": [
       [
        "\\(f(x) + a\\)",
        "up \\(a\\)",
        "\\((p,\\ q + a)\\)"
       ],
       [
        "\\(f(x + a)\\)",
        "left \\(a\\)",
        "\\((p - a,\\ q)\\)"
       ],
       [
        "\\(af(x)\\)",
        "vertical stretch, s.f. \\(a\\)",
        "\\((p,\\ aq)\\)"
       ],
       [
        "\\(f(ax)\\)",
        "horizontal stretch, s.f. \\(\\frac{1}{a}\\)",
        "\\(\\left(\\frac{p}{a},\\ q\\right)\\)"
       ],
       [
        "\\(-f(x)\\)",
        "reflect in \\(x\\)-axis",
        "\\((p,\\ -q)\\)"
       ],
       [
        "\\(f(-x)\\)",
        "reflect in \\(y\\)-axis",
        "\\((-p,\\ q)\\)"
       ]
      ]
     },
     {
      "t": "key",
      "x": "**Outside** the function affects \\(y\\) and does what it looks like. **Inside** affects \\(x\\) and does the opposite (add means left, multiply by 2 means halve)."
     }
    ]
   },
   {
    "h": "Tracking points: the exam skill",
    "b": [
     {
      "t": "p",
      "x": "Transformation questions are marked on the **coordinates** of key points, so transform each labelled point with the table, then redraw the shape through them."
     },
     {
      "t": "ex",
      "lvl": "Exam",
      "q": "The curve \\(y = f(x)\\) passes through \\((0, 0)\\) and \\((4, 0)\\) and has a maximum at \\((2, 5)\\). Give the coordinates of the maximum and the \\(x\\)-axis crossings of (a) \\(y = f(x + 2)\\), (b) \\(y = 3f(x)\\), (c) \\(y = f(2x)\\).",
      "s": [
       "(a) Left 2: subtract 2 from each \\(x\\). Crossings \\((-2, 0)\\) and \\((2, 0)\\); maximum \\((0, 5)\\).",
       "(b) Multiply each \\(y\\) by 3. Crossings stay at \\((0, 0)\\) and \\((4, 0)\\); maximum \\((2, 15)\\).",
       "(c) Halve each \\(x\\). Crossings \\((0, 0)\\) and \\((2, 0)\\); maximum \\((1, 5)\\)."
      ],
      "a": "(a) max \\((0, 5)\\), crosses at \\(-2\\) and 2; (b) max \\((2, 15)\\), crosses at 0 and 4; (c) max \\((1, 5)\\), crosses at 0 and 2"
     },
     {
      "t": "chk",
      "q": "\\(y = f(x)\\) has a minimum at \\((-1, -4)\\). Find the minimum point of \\(y = f(2x)\\).",
      "v": [
       -0.5,
       -4
      ],
      "a": "\\(\\left(-\\frac{1}{2}, -4\\right)\\)",
      "why": "\\(f(2x)\\) halves every \\(x\\)-coordinate and leaves \\(y\\) alone: \\(\\left(-\\frac{1}{2}, -4\\right)\\).",
      "hint": "coordinates, for example (1, 4)"
     },
     {
      "t": "chk",
      "q": "\\(y = f(x)\\) has a maximum at \\((3, 2)\\). Where is the maximum of \\(y = f(x) - 5\\)?",
      "o": [
       "\\((3, -3)\\)",
       "\\((-2, 2)\\)",
       "\\((8, 2)\\)",
       "\\((3, 7)\\)"
      ],
      "c": 0,
      "why": "Outside, so it moves \\(y\\) the way it says: down 5. \\((3, 2 - 5) = (3, -3)\\)."
     }
    ]
   },
   {
    "h": "Asymptotes move too, and working backwards",
    "b": [
     {
      "t": "p",
      "x": "Transform asymptotes exactly like points. \\(y = \\frac{1}{x}\\) has asymptotes \\(x = 0\\) and \\(y = 0\\). So \\(y = \\frac{1}{x - 2} + 3\\), which is right 2 and up 3, has asymptotes \\(x = 2\\) and \\(y = 3\\)."
     },
     {
      "t": "ex",
      "lvl": "A*",
      "q": "Sketch \\(y = \\dfrac{1}{x - 2} + 3\\), giving the equations of the asymptotes and the coordinates of any points where the curve crosses the axes.",
      "s": [
       "Start from \\(y = \\frac{1}{x}\\): translate right 2 and up 3. Asymptotes \\(x = 2\\) and \\(y = 3\\).",
       "\\(y\\)-axis: \\(x = 0\\) gives \\(y = \\frac{1}{-2} + 3 = \\frac{5}{2}\\). Point \\(\\left(0, \\frac{5}{2}\\right)\\).",
       "\\(x\\)-axis: \\(0 = \\frac{1}{x - 2} + 3\\), so \\(\\frac{1}{x - 2} = -3\\), \\(x - 2 = -\\frac{1}{3}\\), \\(x = \\frac{5}{3}\\). Point \\(\\left(\\frac{5}{3}, 0\\right)\\).",
       "Sketch the two branches in the shape of \\(\\frac{1}{x}\\), relative to the new asymptotes, through these points."
      ],
      "a": "Asymptotes \\(x = 2\\), \\(y = 3\\); crosses at \\(\\left(0, \\frac{5}{2}\\right)\\) and \\(\\left(\\frac{5}{3}, 0\\right)\\)"
     },
     {
      "t": "svg",
      "svg": "<svg viewBox=\"0 0 420 300\" role=\"img\" aria-label=\"y = 1/(x - 2) + 3 with asymptotes x = 2 and y = 3, crossing the y-axis at 5/2 and the x-axis at 5/3\" xmlns=\"http://www.w3.org/2000/svg\"><line class=\"ax\" x1=\"18\" y1=\"215.0\" x2=\"404\" y2=\"215.0\"/><path class=\"ax\" d=\"M404,215.0 l-7,-4 M404,215.0 l-7,4\"/><line class=\"ax\" x1=\"122.4\" y1=\"282\" x2=\"122.4\" y2=\"16\"/><path class=\"ax\" d=\"M122.4,16 l-4,7 M122.4,16 l4,7\"/><text class=\"i\" x=\"398\" y=\"233.0\">x</text><text class=\"i\" x=\"129.4\" y=\"22\">y</text><path class=\"c1\" d=\"M26.0,149.7 L27.2,149.8 L28.3,149.8 L29.4,149.8 L30.6,149.9 L31.8,149.9 L32.9,149.9 L34.0,150.0 L35.2,150.0 L36.4,150.1 L37.5,150.1 L38.6,150.1 L39.8,150.2 L41.0,150.2 L42.1,150.3 L43.2,150.3 L44.4,150.3 L45.5,150.4 L46.7,150.4 L47.8,150.5 L49.0,150.5 L50.2,150.6 L51.3,150.6 L52.5,150.7 L53.6,150.7 L54.8,150.8 L55.9,150.8 L57.0,150.9 L58.2,150.9 L59.4,151.0 L60.5,151.0 L61.7,151.1 L62.8,151.1 L63.9,151.2 L65.1,151.2 L66.2,151.3 L67.4,151.4 L68.5,151.4 L69.7,151.5 L70.8,151.5 L72.0,151.6 L73.2,151.7 L74.3,151.7 L75.4,151.8 L76.6,151.9 L77.8,151.9 L78.9,152.0 L80.1,152.1 L81.2,152.1 L82.3,152.2 L83.5,152.3 L84.7,152.4 L85.8,152.4 L86.9,152.5 L88.1,152.6 L89.2,152.7 L90.4,152.7 L91.5,152.8 L92.7,152.9 L93.9,153.0 L95.0,153.1 L96.1,153.2 L97.3,153.3 L98.5,153.4 L99.6,153.5 L100.8,153.6 L101.9,153.7 L103.1,153.8 L104.2,153.9 L105.3,154.0 L106.5,154.1 L107.6,154.2 L108.8,154.3 L110.0,154.4 L111.1,154.6 L112.2,154.7 L113.4,154.8 L114.5,154.9 L115.7,155.1 L116.8,155.2 L118.0,155.3 L119.1,155.5 L120.3,155.6 L121.4,155.8 L122.6,155.9 L123.8,156.1 L124.9,156.3 L126.1,156.4 L127.2,156.6 L128.4,156.8 L129.5,156.9 L130.6,157.1 L131.8,157.3 L132.9,157.5 L134.1,157.7 L135.2,157.9 L136.4,158.2 L137.6,158.4 L138.7,158.6 L139.8,158.8 L141.0,159.1 L142.1,159.3 L143.3,159.6 L144.4,159.9 L145.6,160.2 L146.8,160.5 L147.9,160.8 L149.1,161.1 L150.2,161.4 L151.4,161.7 L152.5,162.1 L153.7,162.5 L154.8,162.8 L155.9,163.2 L157.1,163.7 L158.2,164.1 L159.4,164.5 L160.5,165.0 L161.7,165.5 L162.8,166.0 L164.0,166.6 L165.2,167.2 L166.3,167.8 L167.5,168.4 L168.6,169.1 L169.8,169.8 L170.9,170.6 L172.0,171.4 L173.2,172.2 L174.3,173.1 L175.5,174.1 L176.7,175.1 L177.8,176.2 L178.9,177.4 L180.1,178.7 L181.2,180.1 L182.4,181.6 L183.5,183.2 L184.7,185.0 L185.9,186.9 L187.0,189.1 L188.2,191.5 L189.3,194.1 L190.5,197.0 L191.6,200.3 L192.7,204.1 L193.9,208.4 L195.0,213.3 L196.2,219.1 L197.3,225.9 L198.5,234.1 L199.7,244.1 L200.8,256.6 L202.0,272.6 L203.1,279.0 M218.0,21.0 L219.2,31.6 L220.3,44.1 L221.5,54.1 L222.7,62.3 L223.8,69.1 L224.9,74.9 L226.1,79.8 L227.2,84.1 L228.4,87.9 L229.5,91.2 L230.7,94.1 L231.9,96.7 L233.0,99.1 L234.2,101.2 L235.3,103.2 L236.5,105.0 L237.6,106.6 L238.8,108.1 L239.9,109.5 L241.0,110.8 L242.2,112.0 L243.4,113.1 L244.5,114.1 L245.6,115.1 L246.8,116.0 L248.0,116.8 L249.1,117.6 L250.2,118.4 L251.4,119.1 L252.6,119.8 L253.7,120.4 L254.9,121.0 L256.0,121.6 L257.1,122.1 L258.3,122.7 L259.5,123.2 L260.6,123.6 L261.8,124.1 L262.9,124.5 L264.1,125.0 L265.2,125.3 L266.4,125.7 L267.5,126.1 L268.6,126.5 L269.8,126.8 L271.0,127.1 L272.1,127.4 L273.2,127.7 L274.4,128.0 L275.6,128.3 L276.7,128.6 L277.9,128.8 L279.0,129.1 L280.1,129.3 L281.3,129.6 L282.4,129.8 L283.6,130.0 L284.8,130.3 L285.9,130.5 L287.1,130.7 L288.2,130.9 L289.4,131.1 L290.5,131.2 L291.7,131.4 L292.8,131.6 L293.9,131.8 L295.1,131.9 L296.2,132.1 L297.4,132.3 L298.6,132.4 L299.7,132.6 L300.9,132.7 L302.0,132.8 L303.1,133.0 L304.3,133.1 L305.4,133.3 L306.6,133.4 L307.8,133.5 L308.9,133.6 L310.1,133.8 L311.2,133.9 L312.3,134.0 L313.5,134.1 L314.6,134.2 L315.8,134.3 L317.0,134.4 L318.1,134.5 L319.2,134.6 L320.4,134.7 L321.6,134.8 L322.7,134.9 L323.8,135.0 L325.0,135.1 L326.2,135.2 L327.3,135.3 L328.4,135.4 L329.6,135.4 L330.7,135.5 L331.9,135.6 L333.1,135.7 L334.2,135.8 L335.3,135.8 L336.5,135.9 L337.7,136.0 L338.8,136.1 L339.9,136.1 L341.1,136.2 L342.2,136.3 L343.4,136.3 L344.6,136.4 L345.7,136.5 L346.8,136.5 L348.0,136.6 L349.2,136.7 L350.3,136.7 L351.4,136.8 L352.6,136.8 L353.8,136.9 L354.9,137.0 L356.1,137.0 L357.2,137.1 L358.3,137.1 L359.5,137.2 L360.6,137.2 L361.8,137.3 L363.0,137.3 L364.1,137.4 L365.2,137.4 L366.4,137.5 L367.6,137.5 L368.7,137.6 L369.8,137.6 L371.0,137.7 L372.1,137.7 L373.3,137.8 L374.5,137.8 L375.6,137.8 L376.7,137.9 L377.9,137.9 L379.1,138.0 L380.2,138.0 L381.3,138.1 L382.5,138.1 L383.7,138.1 L384.8,138.2 L385.9,138.2 L387.1,138.3 L388.2,138.3 L389.4,138.3 L390.6,138.4 L391.7,138.4 L392.8,138.4 L394.0,138.5\"/><line class=\"asy\" x1=\"210.0\" y1=\"20\" x2=\"210.0\" y2=\"280\"/><line class=\"asy\" x1=\"20\" y1=\"144.1\" x2=\"400\" y2=\"144.1\"/><circle class=\"pt\" cx=\"122.4\" cy=\"155.9\" r=\"4\"/><circle class=\"pt\" cx=\"195.4\" cy=\"215.0\" r=\"4\"/><text class=\"\" x=\"114.4\" y=\"175.9\" text-anchor=\"end\">(0, 5/2)</text><text class=\"\" x=\"189.4\" y=\"235.0\" text-anchor=\"end\">(5/3, 0)</text><text class=\"m\" x=\"204.0\" y=\"35.4\" text-anchor=\"end\">x = 2</text><text class=\"m\" x=\"385.2\" y=\"162.1\" text-anchor=\"end\">y = 3</text></svg>",
      "cap": "\\(y = \\frac{1}{x - 2} + 3\\): the graph of \\(\\frac{1}{x}\\) moved so its asymptotes cross at \\((2, 3)\\)."
     },
     {
      "t": "p",
      "x": "Working backwards: if you know where a transformed graph goes, write that as an equation. For example, if \\(y = f(x + a)\\) passes through the origin, then \\(f(0 + a) = 0\\), so \\(a\\) is a root of \\(f\\)."
     },
     {
      "t": "chk",
      "q": "\\(f(x) = (x - 1)(x - 4)\\). The curve \\(y = f(x + a)\\) passes through the origin. Find the possible values of \\(a\\).",
      "v": [
       1,
       4
      ],
      "a": "\\(a = 1\\) or \\(a = 4\\)",
      "why": "At the origin, \\(x = 0\\) and \\(y = 0\\): \\(f(a) = (a - 1)(a - 4) = 0\\), so \\(a = 1\\) or \\(a = 4\\). Check \\(a = 1\\): \\(f(x + 1) = x(x - 3)\\), which passes through \\((0, 0)\\). ✓"
     }
    ]
   }
  ],
  "sum": [
   "Outside the function: vertical, as it looks. \\(f(x) + a\\) up \\(a\\); \\(af(x)\\) stretch by \\(a\\) (\\(x\\)-intercepts fixed).",
   "Inside: horizontal, the opposite way. \\(f(x + a)\\) left \\(a\\); \\(f(ax)\\) divides \\(x\\)-coordinates by \\(a\\) (\\(y\\)-intercept fixed).",
   "\\(-f(x)\\) reflects in the \\(x\\)-axis; \\(f(-x)\\) in the \\(y\\)-axis.",
   "Transform every labelled point and asymptote, then redraw the shape through them."
  ],
  "exam": "In the real papers: tested in 4 of the 6 WMA11 sessions from Oct 2023 to Jun 2025, about 5 marks a paper when it comes up, often inside a longer question."
 }
});
