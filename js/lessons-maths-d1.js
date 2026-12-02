/* LESSONS: Mathematics D1. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ma-d1-alg.0": {
  "title": "Algorithms, flow charts and trace tables",
  "notes": [
   "An algorithm is a finite list of precise instructions that solves a problem. It can be written as numbered steps or drawn as a flow chart.",
   "Flow chart shapes: rounded boxes for start and stop, rectangles for instructions, diamonds for decisions (with a yes and a no exit).",
   "To trace an algorithm, make a table with a column for every variable (and for decisions and output). Fill in a new row each time a value changes, and follow the steps exactly as written.",
   "Watch for the stopping condition: check it at the moment the algorithm says, not one step early or late.",
   "Exam questions often ask what an algorithm does. Look at the output for several inputs and describe it in general terms (for example 'finds the highest common factor of a and b')."
  ],
  "examples": [
   {
    "q": "Step 1: input a and b. Step 2: let r be the remainder when a is divided by b. Step 3: if r = 0, output b and stop. Step 4: let a = b and b = r, then go to step 2. Trace it with a = 84, b = 36.",
    "steps": [
     "84 ÷ 36 leaves r = 12, which isn't 0. Now a = 36, b = 12.",
     "36 ÷ 12 leaves r = 0, so the output is 12."
    ]
   }
  ],
  "terms": [
   "algorithm",
   "flow chart",
   "trace table",
   "decision box",
   "output",
   "stopping condition"
  ],
  "examiner": [
   "every step followed in order",
   "a new row when a value changes",
   "stopping condition checked at the right moment",
   "purpose stated in general terms"
  ],
  "mistake": "Skipping steps or stopping one pass too early, and describing what the algorithm did for one input rather than what it does in general.",
  "questions": [
   {
    "q": "Use the algorithm from the example with a = 252 and b = 105. Give the output and the number of times step 2 is carried out, and state what the algorithm finds.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: r = 42, then a = 105, b = 42",
     "M1: r = 21, then a = 42, b = 21; r = 0",
     "A1: output 21, step 2 used 3 times",
     "B1: it finds the highest common factor of a and b"
    ],
    "ans": "Output 21; step 2 is used 3 times; it finds the highest common factor",
    "check": {
     "v": [
      21,
      3
     ],
     "hint": "the output, then how many times step 2 runs"
    },
    "worked": [
     "252 ÷ 105 leaves 42. Now a = 105, b = 42.",
     "105 ÷ 42 leaves 21. Now a = 42, b = 21.",
     "42 ÷ 21 leaves 0, so the output is 21. Step 2 ran 3 times.",
     "This is Euclid's algorithm: it finds the highest common factor of a and b."
    ]
   },
   {
    "q": "Step 1: let n = 1 and S = 0. Step 2: let S = S + n². Step 3: if S > 50, go to step 5. Step 4: let n = n + 1 and go to step 2. Step 5: output n and S. Trace the algorithm and give the output.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: S takes the values 1, 5, 14, 30",
     "M1: stopping condition checked after each addition",
     "A1: output n = 5, S = 55"
    ],
    "ans": "n = 5, S = 55",
    "check": {
     "v": [
      5,
      55
     ],
     "hint": "n, then S"
    },
    "worked": [
     "n = 1: S = 1. n = 2: S = 5. n = 3: S = 14. n = 4: S = 30. None of these is over 50.",
     "n = 5: S = 55 > 50, so go to step 5.",
     "Output n = 5 and S = 55."
    ]
   }
  ]
 },
 "ma-d1-alg.1": {
  "title": "Bubble sort and quick sort",
  "notes": [
   "Bubble sort (ascending): compare the 1st and 2nd items and swap if they are in the wrong order, then the 2nd and 3rd, and so on to the end. That is one pass: the largest item is now last.",
   "Each later pass can stop one place earlier. With n items the first pass makes n − 1 comparisons. Stop when a pass makes no swaps.",
   "Quick sort: choose the middle item of each list as the pivot (for an even number of items, the one just right of the middle). Write the items that belong before the pivot in their original order, then the pivot, then the rest in their original order.",
   "Each pass of quick sort splits every unsorted sublist about its own pivot. A pivot is then fixed in its final place. Stop when every sublist has one item.",
   "Read the question for the direction: descending order means the larger items go before the pivot.",
   "Show the list after every pass, and mark the pivots you used."
  ],
  "examples": [
   {
    "q": "Carry out the first pass of a bubble sort into ascending order on 5, 2, 8, 1.",
    "steps": [
     "5, 2: swap → 2, 5, 8, 1.",
     "5, 8: no swap.",
     "8, 1: swap → 2, 5, 1, 8. Three comparisons, two swaps."
    ]
   }
  ],
  "terms": [
   "bubble sort",
   "pass",
   "comparison",
   "swap",
   "quick sort",
   "pivot"
  ],
  "examiner": [
   "list shown after each pass",
   "pivots identified",
   "order kept within each sublist",
   "final pass with no swaps shown"
  ],
  "mistake": "Changing the order of items within a sublist in quick sort, and choosing the left-middle item as the pivot for an even-length list.",
  "questions": [
   {
    "q": "Use a bubble sort to put 23, 17, 31, 12, 25, 19 into ascending order. Give the list after each pass. State the number of comparisons and swaps in the first pass, and the number of passes the algorithm makes.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: first pass correct: 17, 23, 12, 25, 19, 31",
     "A1: 5 comparisons and 4 swaps in the first pass",
     "A1: second and third passes: 17, 12, 23, 19, 25, 31 then 12, 17, 19, 23, 25, 31",
     "A1: a fourth pass with no swaps, so 4 passes"
    ],
    "ans": "5 comparisons and 4 swaps; 4 passes (the last makes no swaps)",
    "check": {
     "v": [
      5,
      4,
      4
     ],
     "hint": "comparisons, swaps, then passes"
    },
    "worked": [
     "Pass 1: 17, 23, 12, 25, 19, 31 (5 comparisons, 4 swaps).",
     "Pass 2: 17, 12, 23, 19, 25, 31.",
     "Pass 3: 12, 17, 19, 23, 25, 31.",
     "Pass 4 makes no swaps, so the algorithm stops after 4 passes."
    ]
   },
   {
    "q": "Use a quick sort to put 32, 18, 45, 27, 51, 39, 14, 26 into descending order. Show the list after each pass and state the pivots used in the first three passes.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: first pivot 51 (right of the middle): 51, 32, 18, 45, 27, 39, 14, 26",
     "A1: second pass, pivot 27: 51, 32, 45, 39, 27, 18, 14, 26",
     "A1: third pass, pivots 45 and 14: 51, 45, 32, 39, 27, 18, 26, 14",
     "A1: fourth pass, pivots 39 and 26: 51, 45, 39, 32, 27, 26, 18, 14"
    ],
    "ans": "Pivots 51; 27; 45 and 14. Sorted: 51, 45, 39, 32, 27, 26, 18, 14",
    "check": {
     "v": [
      51,
      27,
      45,
      14
     ],
     "hint": "the pivots, in order"
    },
    "worked": [
     "8 items: the pivot is the 5th, 51. Nothing is larger, so: 51 | 32, 18, 45, 27, 39, 14, 26.",
     "7 items: pivot 27 (the 4th). Larger first: 51 | 32, 45, 39 | 27 | 18, 14, 26.",
     "Pivots 45 (of 32, 45, 39) and 14 (of 18, 14, 26): 51, 45, 32, 39, 27, 18, 26, 14.",
     "Pivots 39 and 26: 51, 45, 39, 32, 27, 26, 18, 14. Every sublist now has one item."
    ]
   }
  ]
 },
 "ma-d1-alg.2": {
  "title": "Binary search",
  "notes": [
   "Binary search finds an item in an ordered list by repeatedly halving the part still to be searched.",
   "With the items in positions first to last, the pivot is at position \\(\\left\\lceil \\frac{\\text{first} + \\text{last}}{2} \\right\\rceil\\) (round up if the result isn't whole).",
   "If the pivot is the target, stop. If the target comes before it, the new last position is pivot − 1; if after, the new first position is pivot + 1.",
   "If first becomes greater than last, the list is used up: the item is not in the list.",
   "The maximum number of iterations for n items is the smallest k with \\(2^k > n\\). For example, 100 items need at most 7.",
   "For names, use alphabetical order, comparing letter by letter."
  ],
  "examples": [
   {
    "q": "In a list of 20 ordered items, find the position of the first pivot.",
    "steps": [
     "\\(\\frac{1 + 20}{2} = 10.5\\), so round up.",
     "The first pivot is item 11."
    ]
   }
  ],
  "terms": [
   "binary search",
   "pivot",
   "ordered list",
   "iteration"
  ],
  "examiner": [
   "pivot position worked out each time",
   "rounded up",
   "half of the list discarded",
   "conclusion that the item is not found"
  ],
  "mistake": "Rounding down instead of up, and keeping the pivot in the part that is still searched.",
  "questions": [
   {
    "q": "The list 3, 8, 11, 15, 19, 24, 28, 33, 37, 42, 46 is in ascending order. Use a binary search to locate 15. State the pivot used in each iteration.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: first pivot at position 6: 24",
     "A1: then position 3: 11",
     "A1: then position 5: 19",
     "A1: then position 4: 15, found"
    ],
    "ans": "Pivots 24, 11, 19, 15: found in 4 iterations",
    "check": {
     "v": [
      24,
      11,
      19,
      15
     ],
     "hint": "the pivots, in order"
    },
    "worked": [
     "Positions 1 to 11: pivot 6, which is 24. 15 < 24, so last = 5.",
     "Positions 1 to 5: pivot 3, which is 11. 15 > 11, so first = 4.",
     "Positions 4 to 5: \\(\\lceil 4.5 \\rceil = 5\\), which is 19. 15 < 19, so last = 4.",
     "Position 4 is 15: found."
    ]
   },
   {
    "q": "Use a binary search on the same list to search for 30, stating each pivot. Then find the maximum number of iterations a binary search needs for a list of 200 items.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: pivots 24 then 37",
     "A1: then 33 then 28",
     "A1: first > last, so 30 is not in the list",
     "B1: 8 iterations (\\(2^7 = 128 < 200 < 256 = 2^8\\))"
    ],
    "ans": "Pivots 24, 37, 33, 28: not found. At most 8 iterations",
    "check": {
     "v": [
      24,
      37,
      33,
      28,
      8
     ],
     "hint": "the four pivots, then the maximum iterations"
    },
    "worked": [
     "Positions 1–11: 24. 30 > 24, so first = 7.",
     "Positions 7–11: position 9, 37. 30 < 37, so last = 8.",
     "Positions 7–8: position 8, 33. 30 < 33, so last = 7.",
     "Position 7: 28. 30 > 28, so first = 8 > last = 7: 30 is not in the list.",
     "For 200 items: \\(2^7 = 128 \\leq 200 < 256 = 2^8\\), so at most 8 iterations."
    ]
   }
  ]
 },
 "ma-d1-alg.3": {
  "title": "Bin packing",
  "notes": [
   "Bin packing puts items into bins of a fixed capacity, using as few bins as possible.",
   "Lower bound: \\(\\left\\lceil \\frac{\\text{total of the items}}{\\text{bin capacity}} \\right\\rceil\\), rounded up. No packing can use fewer bins.",
   "First fit: take the items in the order given; put each in the first bin it fits into.",
   "First fit decreasing: sort the items into descending order first (by a named sort if asked), then use first fit. It usually does better.",
   "Full bins: look for groups of items that fill a bin exactly, then pack the rest by first fit. It can give a good answer but is not an algorithm, since it depends on spotting combinations.",
   "If a packing uses as many bins as the lower bound, it is optimal. If not, it may or may not be."
  ],
  "examples": [
   {
    "q": "Items 6, 9, 4, 7, 5 are packed into bins of size 15. Find the lower bound.",
    "steps": [
     "Total \\(= 31\\). \\(\\frac{31}{15} = 2.07\\).",
     "Round up: at least 3 bins."
    ]
   }
  ],
  "terms": [
   "bin packing",
   "lower bound",
   "first fit",
   "first fit decreasing",
   "full bins",
   "optimal"
  ],
  "examiner": [
   "lower bound rounded up",
   "items taken in the order given",
   "bins and their contents listed",
   "optimality argued from the bound"
  ],
  "mistake": "Rounding the lower bound down, and putting an item in the bin with the most space instead of the first one it fits into.",
  "questions": [
   {
    "q": "Items of size 8, 7, 14, 9, 6, 9, 5, 15, 6, 7, 8 are packed into bins of size 20. Find the lower bound, then pack them using first fit and using first fit decreasing. State the number of bins each uses.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: total 94, lower bound 5",
     "M1: first fit in the given order",
     "A1: first fit: [8, 7, 5], [14, 6], [9, 9], [15], [6, 7], [8]: 6 bins",
     "M1: sorts into descending order first",
     "A1: first fit decreasing: [15, 5], [14, 6], [9, 9], [8, 8], [7, 7, 6]: 5 bins, optimal"
    ],
    "ans": "Lower bound 5; first fit 6 bins; first fit decreasing 5 bins (optimal)",
    "check": {
     "v": [
      5,
      6,
      5
     ],
     "hint": "the lower bound, first fit, then first fit decreasing"
    },
    "worked": [
     "Total \\(= 94\\); \\(\\frac{94}{20} = 4.7\\), so the lower bound is 5.",
     "First fit: 8, 7 and 5 share bin 1; 14 and 6 bin 2; 9 and 9 bin 3; 15 bin 4; 6 and 7 bin 5; 8 bin 6.",
     "Descending: 15, 14, 9, 9, 8, 8, 7, 7, 6, 6, 5.",
     "First fit decreasing: [15, 5], [14, 6], [9, 9], [8, 8], [7, 7, 6]. 5 bins equals the lower bound, so it is optimal."
    ]
   },
   {
    "q": "Items of size 12, 9, 7, 13, 6, 8, 11, 4 are packed into bins of size 25. Find the lower bound, use first fit, and find a solution with full bins.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: total 70, lower bound 3",
     "M1: first fit: [12, 9, 4], [7, 13], [6, 8, 11]",
     "A1: first fit uses 3 bins",
     "B1: full bins: 13 + 12 = 25 fills a bin; then 11 + 9 + 4 and 8 + 7 + 6 (3 bins)"
    ],
    "ans": "Lower bound 3; first fit uses 3 bins; full bins: [13, 12], then [11, 9, 4] and [8, 7, 6]",
    "check": {
     "v": [
      3,
      3
     ],
     "hint": "the lower bound, then the bins first fit uses"
    },
    "worked": [
     "Total \\(= 70\\); \\(\\frac{70}{25} = 2.8\\), so at least 3 bins.",
     "First fit: 12, 9 → bin 1 (21); 7 → bin 2; 13 → bin 2 (20); 6 → bin 3; 8 → bin 3 (14); 11 → bin 3 (25); 4 → bin 1 (25). 3 bins.",
     "Full bins: 13 + 12 = 25 fills one bin. The rest total 45, so they need two more bins: 11 + 9 + 4 = 24 and 8 + 7 + 6 = 21.",
     "3 bins equals the lower bound, so both packings are optimal."
    ]
   }
  ]
 },
 "ma-d1-gra.0": {
  "title": "Graphs and networks: the language",
  "notes": [
   "A graph is a set of vertices (nodes) joined by edges (arcs). A network is a graph with a number (weight) on each edge.",
   "The degree (valency) of a vertex is the number of edges meeting it. The sum of the degrees is twice the number of edges, so there is always an even number of odd vertices.",
   "A path doesn't repeat any vertex; a walk may. A cycle is a closed path. A graph is connected if there is a path between every pair of vertices.",
   "A tree is a connected graph with no cycles: with n vertices it has n − 1 edges. A spanning tree includes every vertex of a graph.",
   "In a complete graph \\(K_n\\), every vertex is joined to every other: \\(\\frac{n(n - 1)}{2}\\) edges. A digraph has directed edges.",
   "Eulerian (a closed route using each edge once): every vertex even. Semi-Eulerian (an open route): exactly two odd vertices, where it starts and finishes."
  ],
  "examples": [
   {
    "q": "A graph has vertex degrees 2, 3, 3, 4. How many edges does it have?",
    "steps": [
     "Sum of degrees \\(= 12\\).",
     "Edges \\(= \\frac{12}{2} = 6\\)."
    ]
   }
  ],
  "terms": [
   "vertex",
   "edge",
   "degree",
   "path",
   "cycle",
   "tree",
   "spanning tree",
   "complete graph",
   "Eulerian"
  ],
  "examiner": [
   "handshaking result used",
   "precise definitions",
   "odd vertices counted",
   "n − 1 edges in a tree"
  ],
  "mistake": "Confusing a path with a walk or a cycle, and forgetting that a tree must be connected.",
  "questions": [
   {
    "q": "A connected graph has vertices of degrees 3, 4, 2, 5, 2, 4 and 2. Find the number of edges and the number of odd vertices, and decide whether the graph is Eulerian, semi-Eulerian or neither.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: sum of degrees \\(= 22\\)",
     "A1: 11 edges",
     "A1: 2 odd vertices, so semi-Eulerian"
    ],
    "ans": "11 edges; 2 odd vertices; semi-Eulerian",
    "check": {
     "v": [
      11,
      2
     ],
     "hint": "the number of edges, then the number of odd vertices"
    },
    "worked": [
     "\\(3 + 4 + 2 + 5 + 2 + 4 + 2 = 22\\), so there are 11 edges.",
     "The odd degrees are 3 and 5: two odd vertices.",
     "Connected with exactly two odd vertices: semi-Eulerian. A route using every edge once must start at one odd vertex and end at the other."
    ]
   },
   {
    "q": "Find the number of edges in (a) a spanning tree of a graph with 9 vertices, (b) the complete graph \\(K_6\\), (c) the complete graph \\(K_5\\).",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: 8",
     "B1: 15",
     "B1: 10"
    ],
    "ans": "(a) 8 (b) 15 (c) 10",
    "check": {
     "v": [
      8,
      15,
      10
     ],
     "hint": "(a), (b), then (c)"
    },
    "worked": [
     "A tree on n vertices has n − 1 edges: 8.",
     "\\(K_6\\): \\(\\frac{6 \\times 5}{2} = 15\\).",
     "\\(K_5\\): \\(\\frac{5 \\times 4}{2} = 10\\)."
    ]
   }
  ]
 },
 "ma-d1-gra.1": {
  "title": "Minimum spanning trees: Kruskal and Prim",
  "notes": [
   "A minimum spanning tree (MST) connects every vertex with the least total weight.",
   "Kruskal: list the edges in order of weight. Take each in turn and add it unless it makes a cycle. Stop when you have n − 1 edges. State the order you add (and reject) edges.",
   "Prim: start at any vertex. Repeatedly add the least-weight edge joining a vertex in the tree to one outside it. No cycle check is needed.",
   "Prim on a matrix: label the start column 1 and delete its row. Circle the smallest entry in the labelled columns, not yet deleted; its row gives the next vertex. Label that vertex's column, delete its row, and repeat.",
   "Kruskal needs the edges sorted, so it suits a list; Prim suits a matrix. Both give the same total weight.",
   "With equal weights there may be more than one MST, but the total weight is the same."
  ],
  "examples": [
   {
    "q": "Edges: AB 4, AC 6, BC 3, BD 7, CD 5. Find the MST with Kruskal's algorithm.",
    "steps": [
     "BC 3 add; AB 4 add; CD 5 add.",
     "Three edges join four vertices. Weight \\(= 12\\)."
    ]
   }
  ],
  "terms": [
   "minimum spanning tree",
   "Kruskal's algorithm",
   "Prim's algorithm",
   "cycle",
   "distance matrix"
  ],
  "examiner": [
   "order of edges stated",
   "rejected edges named in Kruskal",
   "matrix method shown for Prim",
   "total weight given"
  ],
  "mistake": "Listing the edges of the tree without the order in which they were chosen, which is what the marks are for.",
  "questions": [
   {
    "q": "A network on vertices A to G has edges AB 12, AC 9, AD 15, BC 8, BE 14, CD 11, CE 13, CF 17, DF 10, EF 16, EG 18, FG 7. Use Kruskal's algorithm to find a minimum spanning tree. State the order in which edges are considered and its total weight.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: edges considered in order of weight: FG, BC, AC, DF",
     "A1: CD 11 added; AB 12 rejected (it makes the cycle ABC)",
     "A1: CE 13 added; six edges, so stop",
     "A1: weight 58"
    ],
    "ans": "FG, BC, AC, DF, CD added, AB rejected, CE added; weight 58",
    "check": {
     "v": [
      58
     ],
     "hint": "the total weight"
    },
    "worked": [
     "FG 7 add; BC 8 add; AC 9 add; DF 10 add; CD 11 add (joins {A, B, C} to {D, F, G}).",
     "AB 12 reject: A and B are already joined through C, so it would make a cycle.",
     "CE 13 add. That is 6 edges for 7 vertices, so stop.",
     "Total weight \\(= 7 + 8 + 9 + 10 + 11 + 13 = 58\\)."
    ]
   },
   {
    "q": "Use Prim's algorithm, starting at A, on the distance matrix below. State the order in which vertices join the tree and the total weight.\\[\\begin{array}{c|cccccc} & A & B & C & D & E & F \\\\ \\hline A & - & 14 & 9 & - & 22 & - \\\\ B & 14 & - & 11 & 16 & - & 25 \\\\ C & 9 & 11 & - & 13 & 18 & - \\\\ D & - & 16 & 13 & - & 12 & 15 \\\\ E & 22 & - & 18 & 12 & - & 20 \\\\ F & - & 25 & - & 15 & 20 & - \\end{array}\\]",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: A, then C (9)",
     "M1: then B (11), then D (13)",
     "A1: then E (12), then F (15)",
     "A1: weight 60"
    ],
    "ans": "A, C, B, D, E, F; weight 60",
    "check": {
     "v": [
      60
     ],
     "hint": "the total weight"
    },
    "worked": [
     "From A the smallest entry is AC 9: add C.",
     "From {A, C}: CB 11. From {A, B, C}: CD 13.",
     "From {A, B, C, D}: DE 12. From {A, B, C, D, E}: DF 15.",
     "Edges AC, CB, CD, DE, DF; weight \\(= 9 + 11 + 13 + 12 + 15 = 60\\)."
    ]
   }
  ]
 },
 "ma-d1-gra.2": {
  "title": "Dijkstra's algorithm",
  "notes": [
   "Dijkstra's algorithm finds the shortest route from a start vertex to every other vertex.",
   "Give the start vertex final label 0. From the vertex just given a final label, write a working value at each neighbour: its final value plus the edge weight, if smaller than the working value already there.",
   "Then give a final label to the vertex with the smallest working value, anywhere in the network. Record the order of labelling.",
   "Continue until the destination has a final label. Each box shows the vertex, its order of labelling, its final value and its working values in order.",
   "To find the route, trace back from the end: an edge XY is on the route if final(Y) − final(X) = weight of XY.",
   "Working values must be written in the order they were found, and must decrease: don't cross out a value and replace it with a larger one."
  ],
  "examples": [
   {
    "q": "Edges: SA 5, SB 2, BA 2, AT 4, BT 8. Find the shortest route from S to T.",
    "steps": [
     "S = 0. Working: A 5, B 2. B final (2): A becomes 4, T 10.",
     "A final (4): T becomes 8. T final 8. Route S–B–A–T."
    ]
   }
  ],
  "terms": [
   "Dijkstra's algorithm",
   "working value",
   "final label",
   "order of labelling",
   "shortest path"
  ],
  "examiner": [
   "all working values shown in order",
   "order of labelling correct",
   "route traced back",
   "length stated"
  ],
  "mistake": "Giving a final label to a neighbour of the last vertex instead of the smallest working value anywhere, and leaving out working values that were later improved.",
  "questions": [
   {
    "q": "A network has edges AB 7, AC 4, AD 9, BC 2, BE 6, CD 3, CF 10, DF 5, DG 12, EF 3, EH 11, FG 4, FH 9, GH 2. Use Dijkstra's algorithm to find the shortest route from A to H and its length.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: A 0; working B 7, C 4, D 9",
     "M1: C final 4; B 6, D 7, F 14",
     "A1: order: A, C, B, D, E and F (12), G (16), H (18)",
     "A1: route A–C–D–F–G–H",
     "A1: length 18"
    ],
    "ans": "A–C–D–F–G–H, length 18",
    "check": {
     "v": [
      18
     ],
     "hint": "the length of the route"
    },
    "worked": [
     "A = 0. Working values: B 7, C 4, D 9. C is smallest: final 4.",
     "From C: B 6, D 7, F 14. B final 6; from B, E 12. D final 7; from D, F 12, G 19.",
     "E and F both 12. F: G 16, H 21. E: H stays 21 (23 is larger). G final 16: H 18. H final 18.",
     "Trace back: H–G (18 − 16 = 2), G–F (4), F–D (5), D–C (3), C–A (4). Route A–C–D–F–G–H, length 18."
    ]
   },
   {
    "q": "In the same network, the road DF is closed. Find the new shortest distance from A to H, and how much longer it is than before.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: F is now reached by C–F: 14 (A–C–B–E–F gives 15)",
     "A1: A–C–F–G–H = 20",
     "A1: 2 longer"
    ],
    "ans": "20, which is 2 longer",
    "check": {
     "v": [
      20,
      2
     ],
     "hint": "the new distance, then the increase"
    },
    "worked": [
     "Without DF, the shortest way to F is A–C–F: \\(4 + 10 = 14\\). A–C–B–E–F is 15.",
     "Then G 18 and H 20 (via E it would be 23; via D–G, 21).",
     "New route A–C–F–G–H, 20: 2 longer than 18."
    ]
   }
  ]
 },
 "ma-d1-rte.0": {
  "title": "Route inspection (the Chinese postman problem)",
  "notes": [
   "Route inspection finds the shortest closed route that travels along every edge at least once.",
   "If every vertex is even, the graph is Eulerian: the shortest route is the total weight of the network.",
   "Otherwise, list the odd vertices. With two odd vertices, repeat the shortest path between them. With four (say P, Q, R, S), consider all three pairings, PQ + RS, PR + QS and PS + QR, and repeat the pairing with the least total.",
   "Length of the route = total weight + the weight of the repeated paths.",
   "If the route may start and finish at different vertices, start and finish at two of the odd vertices and repeat the shortest path between the other two. Choose the pair to leave out so the repeated path is as short as possible.",
   "To count how often a vertex is passed through, use half its degree after the repeated edges are added."
  ],
  "examples": [
   {
    "q": "A network has total weight 50 and two odd vertices, B and E, whose shortest path is 7. Find the length of the shortest inspection route.",
    "steps": [
     "Repeat the path from B to E.",
     "Length \\(= 50 + 7 = 57\\)."
    ]
   }
  ],
  "terms": [
   "route inspection",
   "Chinese postman",
   "odd vertex",
   "pairing",
   "Eulerian",
   "traversable"
  ],
  "examiner": [
   "odd vertices listed",
   "all three pairings considered",
   "shortest paths used, not just direct edges",
   "route length stated"
  ],
  "mistake": "Considering only one pairing, and using the direct edge between two odd vertices when a shorter indirect path exists.",
  "questions": [
   {
    "q": "A network has edges AB 8, AC 5, AF 10, BC 4, BD 7, CD 6, CE 9, DE 3, DF 5, EF 6. Find the total weight, list the odd vertices, consider every pairing, and find the length of the shortest inspection route that starts and finishes at A.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: total weight 63; odd vertices A, B, E, F",
     "M1: three pairings considered",
     "A1: AB + EF = 8 + 6 = 14; AE + BF = 14 + 12 = 26; AF + BE = 10 + 10 = 20",
     "A1: repeat AB and EF",
     "A1: length \\(63 + 14 = 77\\)"
    ],
    "ans": "Total 63; odd vertices A, B, E, F; repeat AB and EF; length 77",
    "check": {
     "v": [
      63,
      14,
      77
     ],
     "hint": "the total weight, the extra, then the route length"
    },
    "worked": [
     "Total weight \\(= 63\\). Degrees: A 3, B 3, C 4, D 4, E 3, F 3, so A, B, E and F are odd.",
     "Shortest paths: AB 8, EF 6, AE 14 (A–C–E), BF 12 (B–D–F), AF 10, BE 10 (B–D–E).",
     "Pairings: AB + EF = 14, AE + BF = 26, AF + BE = 20. The least is 14.",
     "Repeat AB and EF: route length \\(63 + 14 = 77\\)."
    ]
   },
   {
    "q": "For the same network, the route must start at A but can finish at any vertex. State where it should finish, the edges to repeat, and the length of the route.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: start at A, finish at another odd vertex, repeat the path between the other two",
     "A1: options: finish B, repeat EF (6); finish E, repeat BF (12); finish F, repeat BE (10)",
     "A1: finish at B, length \\(63 + 6 = 69\\)"
    ],
    "ans": "Finish at B, repeat EF: length 69",
    "check": {
     "v": [
      6,
      69
     ],
     "hint": "the repeated length, then the route length"
    },
    "worked": [
     "A is odd, so the route can finish at another odd vertex: B, E or F.",
     "The other two odd vertices then need their shortest path repeated: finish B → EF 6; finish E → BF 12; finish F → BE 10.",
     "Best: finish at B and repeat EF. Length \\(63 + 6 = 69\\)."
    ]
   }
  ]
 },
 "ma-d1-rte.1": {
  "title": "Travelling salesman: upper and lower bounds",
  "notes": [
   "The travelling salesman problem asks for the shortest closed route visiting every vertex. In the practical problem, vertices can be revisited; in the classical problem, each is visited exactly once.",
   "Make a table of least distances first (the shortest path between each pair). It turns the practical problem into a classical one.",
   "Upper bound: find a minimum spanning tree and double its weight. Improve it with shortcuts: replace a repeated section by a direct edge that is shorter.",
   "Lower bound: delete a vertex. Find the MST of what is left, then add the two shortest edges from the deleted vertex. Try several vertices: the highest lower bound is the best.",
   "The optimal length L satisfies lower bound ≤ L ≤ upper bound. If they are equal, the tour is optimal.",
   "A tour that gives a lower bound only counts as optimal if the edges form a cycle (a Hamiltonian cycle)."
  ],
  "examples": [
   {
    "q": "An MST of a network has weight 30. Give an upper bound for the travelling salesman problem.",
    "steps": [
     "Double the MST: \\(2 \\times 30 = 60\\).",
     "Shortcuts may reduce this further."
    ]
   }
  ],
  "terms": [
   "travelling salesman",
   "table of least distances",
   "classical",
   "practical",
   "upper bound",
   "lower bound",
   "Hamiltonian cycle"
  ],
  "examiner": [
   "residual MST shown",
   "two least edges from the deleted vertex",
   "bounds written as an interval",
   "shortcut explained"
  ],
  "mistake": "Adding the two shortest edges of the whole network instead of the two shortest from the deleted vertex.",
  "questions": [
   {
    "q": "The table gives the least distances between five towns.\\[\\begin{array}{c|ccccc} & A & B & C & D & E \\\\ \\hline A & - & 12 & 15 & 20 & 9 \\\\ B & 12 & - & 8 & 14 & 11 \\\\ C & 15 & 8 & - & 10 & 13 \\\\ D & 20 & 14 & 10 & - & 16 \\\\ E & 9 & 11 & 13 & 16 & - \\end{array}\\]By deleting A, find a lower bound for the length of the shortest tour.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: MST of B, C, D, E: BC 8, CD 10, BE 11",
     "A1: residual weight 29",
     "M1: two least from A: AE 9, AB 12",
     "A1: lower bound \\(29 + 21 = 50\\)"
    ],
    "ans": "Lower bound 50",
    "check": {
     "v": [
      29,
      50
     ],
     "hint": "the residual MST weight, then the lower bound"
    },
    "worked": [
     "Delete A. MST of the rest: BC 8, CD 10, BE 11: weight 29.",
     "The two shortest edges from A are AE 9 and AB 12.",
     "Lower bound \\(= 29 + 9 + 12 = 50\\)."
    ]
   },
   {
    "q": "Using the same table, find a minimum spanning tree starting from A, and hence an upper bound for the length of the shortest tour.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: Prim: AE 9, EB 11, BC 8, CD 10",
     "A1: MST weight 38",
     "A1: upper bound 76"
    ],
    "ans": "MST 38; upper bound 76",
    "check": {
     "v": [
      38,
      76
     ],
     "hint": "the MST weight, then the upper bound"
    },
    "worked": [
     "From A: AE 9. Then EB 11, BC 8, CD 10.",
     "MST weight \\(= 38\\).",
     "Upper bound \\(= 2 \\times 38 = 76\\). Shortcuts would lower this: for example, the next lesson's tours are 55 and 58."
    ]
   }
  ]
 },
 "ma-d1-rte.2": {
  "title": "The nearest neighbour algorithm",
  "notes": [
   "The nearest neighbour algorithm gives an upper bound (a tour) for the travelling salesman problem.",
   "Start at a vertex. Move to the nearest vertex not yet visited. Repeat until every vertex is visited, then return to the start.",
   "Use a table of least distances, so every pair of vertices is joined directly.",
   "Different starting vertices can give different tours. Each is an upper bound: the smallest is the best upper bound.",
   "In the practical problem, write out the real route: an edge of the table may stand for a path through other vertices.",
   "If the best upper bound equals the best lower bound, that tour is optimal."
  ],
  "examples": [
   {
    "q": "From the table in the previous lesson, which town is nearest to D?",
    "steps": [
     "Row D: 20, 14, 10, 16.",
     "The smallest is 10, to C."
    ]
   }
  ],
  "terms": [
   "nearest neighbour algorithm",
   "tour",
   "upper bound",
   "starting vertex"
  ],
  "examiner": [
   "tour written in full, back to the start",
   "length stated",
   "best (smallest) upper bound chosen",
   "interval with the lower bound"
  ],
  "mistake": "Forgetting to return to the start vertex, and choosing the largest upper bound as the best.",
  "questions": [
   {
    "q": "Using the table of least distances, apply the nearest neighbour algorithm starting at A. Give the tour and its length.\\[\\begin{array}{c|ccccc} & A & B & C & D & E \\\\ \\hline A & - & 12 & 15 & 20 & 9 \\\\ B & 12 & - & 8 & 14 & 11 \\\\ C & 15 & 8 & - & 10 & 13 \\\\ D & 20 & 14 & 10 & - & 16 \\\\ E & 9 & 11 & 13 & 16 & - \\end{array}\\]",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: A → E (9) → B (11) → C (8) → D (10)",
     "M1: back to A (20)",
     "A1: tour AEBCDA, length 58"
    ],
    "ans": "A–E–B–C–D–A, length 58",
    "check": {
     "v": [
      58
     ],
     "hint": "the length of the tour"
    },
    "worked": [
     "From A the nearest is E (9). From E: B (11). From B: C (8). From C: D (10).",
     "Every town is visited; return D → A (20).",
     "Length \\(= 9 + 11 + 8 + 10 + 20 = 58\\)."
    ]
   },
   {
    "q": "Apply the nearest neighbour algorithm from C and from B. State the best upper bound, and use the lower bound of 50 from the previous lesson to write an interval for the optimal length L.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "A1: from C: C–B–E–A–D–C, 58",
     "A1: from B: B–C–D–E–A–B, 55",
     "M1: best upper bound is the smaller: 55",
     "A1: \\(50 \\leq L \\leq 55\\)"
    ],
    "ans": "From C 58; from B 55; \\(50 \\leq L \\leq 55\\)",
    "check": {
     "v": [
      58,
      55
     ],
     "hint": "the tour from C, then the tour from B"
    },
    "worked": [
     "From C: B (8), E (11), A (9), D (20), back to C (10): 58.",
     "From B: C (8), D (10), E (16), A (9), back to B (12): 55.",
     "The best upper bound is 55, so \\(50 \\leq L \\leq 55\\)."
    ]
   }
  ]
 },
 "ma-d1-cpa.0": {
  "title": "Activity networks and dummies",
  "notes": [
   "In an activity network, each activity is an arc (arrow) and each event is a node: the start or end of activities. Events are numbered.",
   "A precedence (dependence) table lists the activities each one depends on: those that must finish before it can start.",
   "Every activity must start from the event where all of its prerequisites are complete, and no others.",
   "A dummy (dashed arrow, zero duration) shows a dependency that would otherwise be impossible to draw: when activities share some, but not all, of their prerequisites.",
   "A dummy is also needed when two activities would have the same start and end events: each activity must be uniquely described by its pair of events.",
   "There must be one start event and one finish event. Use as few dummies as possible."
  ],
  "examples": [
   {
    "q": "Activities P and Q both start at the beginning; R depends on P; S depends on P and Q. Why is a dummy needed?",
    "steps": [
     "R depends on P only, but S depends on P and Q.",
     "Draw P and Q to different events, then a dummy from the end of P to the end of Q. S starts after Q's event; R starts after P's."
    ]
   }
  ],
  "terms": [
   "activity network",
   "event",
   "precedence table",
   "dummy",
   "source",
   "sink"
  ],
  "examiner": [
   "arrows on every activity",
   "dummies dashed and directed",
   "one start and one finish event",
   "each activity uniquely defined"
  ],
  "mistake": "Drawing a dummy the wrong way, which reverses the dependency, and adding unnecessary dummies.",
  "questions": [
   {
    "q": "Activities A and B start at the beginning of a project. C depends on A; D depends on A and B. Draw an activity network and state how many dummies it needs.",
    "marks": 3,
    "kind": "sketch",
    "ms": [
     "M1: A and B end at different events",
     "A1: one dummy from the end of A to the end of B, with D after the end of B",
     "A1: C starts at the end of A; 1 dummy"
    ],
    "ans": "1 dummy, from the end of A to the event where D starts",
    "worked": [
     "C needs only A, so A must end at an event where only A is complete. C starts there.",
     "D needs A and B. B ends at another event; a dummy from A's end event to B's end event makes D wait for both.",
     "One dummy, directed from the end of A to the end of B. Nothing else starts at B's event, so no wrong dependency is created."
    ]
   },
   {
    "q": "A and B start at the beginning. C depends on A; D depends on A and B; E depends on B. Explain why two dummies are needed.",
    "marks": 3,
    "kind": "proof",
    "ms": [
     "B1: C needs an event with A only, and E an event with B only",
     "B1: D needs both A and B, so its start event must be different from both",
     "B1: dummies from A's end event and from B's end event into D's start event"
    ],
    "ans": "2 dummies: A's and B's end events each send a dummy into the event where D starts",
    "worked": [
     "C must start where only A is complete, and E where only B is complete, so A and B end at two different events.",
     "D's start event needs both A and B. If D started at A's end event, B would have to end there too, and then C would wait for B. In the same way, D can't start at B's end event without making E wait for A.",
     "So D starts from a third event, with a dummy from A's end event and a dummy from B's end event: 2 dummies."
    ]
   }
  ]
 },
 "ma-d1-cpa.1": {
  "title": "Early and late event times and the critical path",
  "notes": [
   "Forward pass: the early event time of the start is 0. Each event's early time is the largest of (early time of the activity's start event + duration) over the activities ending there.",
   "Backward pass: the late time of the finish event equals its early time. Each event's late time is the smallest of (late time of the activity's end event − duration) over the activities starting there.",
   "The minimum project completion time is the early time of the finish event.",
   "A critical activity has no spare time: early time at its start = late time at its start, late time at its end = early time at its end, and the difference equals the duration.",
   "The critical path is the path of critical activities from start to finish. Any delay on it delays the whole project.",
   "Dummies take zero time but still pass on early and late times."
  ],
  "examples": [
   {
    "q": "Activities P (3) and Q (5) both end at event 4, starting from events with early times 6 and 2. Find the early time of event 4.",
    "steps": [
     "Via P: \\(6 + 3 = 9\\). Via Q: \\(2 + 5 = 7\\).",
     "Early time \\(= \\max(9, 7) = 9\\)."
    ]
   }
  ],
  "terms": [
   "early event time",
   "late event time",
   "forward pass",
   "backward pass",
   "critical activity",
   "critical path"
  ],
  "examiner": [
   "maximum on the forward pass",
   "minimum on the backward pass",
   "times through dummies",
   "critical path listed in order"
  ],
  "mistake": "Taking the minimum on the forward pass or the maximum on the backward pass, and ignoring dummies.",
  "questions": [
   {
    "q": "A project has the activities below.\\[\\begin{array}{c|c|c} \\text{Activity} & \\text{Days} & \\text{Preceded by} \\\\ \\hline A & 4 & - \\\\ B & 6 & - \\\\ C & 3 & A \\\\ D & 5 & A \\\\ E & 7 & B, C \\\\ F & 4 & B, C \\\\ G & 6 & D, E \\\\ H & 3 & F \\\\ I & 5 & D \\end{array}\\]Find the minimum completion time and the critical path, and the earliest start times of G and H.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: forward pass: C and D can start at 4; E and F at \\(\\max(6, 7) = 7\\)",
     "A1: G at \\(\\max(9, 14) = 14\\); H at 11; I at 9",
     "A1: minimum completion time 20",
     "A1: critical path A–C–E–G",
     "B1: earliest starts G 14 and H 11"
    ],
    "ans": "20 days; critical path A–C–E–G; G can start at 14, H at 11",
    "check": {
     "v": [
      20,
      14,
      11
     ],
     "hint": "the completion time, then the earliest starts of G and H"
    },
    "worked": [
     "A and B start at 0. C and D: 4. E and F need B (ends 6) and C (ends 7): 7.",
     "G needs D (ends 9) and E (ends 14): 14. H needs F (ends 11): 11. I needs D: 9.",
     "Finishes: G 20, H 14, I 14. Minimum completion time 20 days.",
     "Critical: A (0–4), C (4–7), E (7–14), G (14–20)."
    ]
   },
   {
    "q": "For the same project, find the latest finish times of activities D, B and F.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: backward pass from 20: G must start by 14, H by 17, I by 15",
     "A1: D must finish by \\(\\min(14, 15) = 14\\)",
     "A1: B by \\(\\min(7, 13) = 7\\); F by 17"
    ],
    "ans": "D 14, B 7, F 17",
    "check": {
     "v": [
      14,
      7,
      17
     ],
     "hint": "D, B, then F"
    },
    "worked": [
     "Latest starts: G \\(20 - 6 = 14\\), H \\(20 - 3 = 17\\), I \\(20 - 5 = 15\\).",
     "D comes before G and I: latest finish \\(\\min(14, 15) = 14\\).",
     "E's latest start is \\(14 - 7 = 7\\) and F's is \\(17 - 4 = 13\\), so B must finish by 7. F must finish by 17."
    ]
   }
  ]
 },
 "ma-d1-cpa.2": {
  "title": "Float, cascade charts and the lower bound for workers",
  "notes": [
   "Total float of an activity = latest finish − earliest start − duration (or late time at its end − early time at its start − duration). Critical activities have zero float.",
   "A cascade (Gantt) chart shows each activity as a bar starting at its earliest time, with its float as a dotted extension. Critical activities are drawn along one row.",
   "From a cascade chart, you can read which activities must be happening at a given time: those whose float doesn't let them move away from it.",
   "Lower bound for the number of workers: \\(\\left\\lceil \\frac{\\text{sum of all activity durations}}{\\text{critical path length}} \\right\\rceil\\).",
   "The lower bound is not always achievable: precedences may force more workers, or a longer time."
  ],
  "examples": [
   {
    "q": "An activity has earliest start 5, latest finish 16 and duration 6. Find its total float.",
    "steps": [
     "Float \\(= 16 - 5 - 6 = 5\\)."
    ]
   }
  ],
  "terms": [
   "total float",
   "cascade chart",
   "Gantt chart",
   "lower bound",
   "worker"
  ],
  "examiner": [
   "float from latest finish − earliest start − duration",
   "cascade chart with floats",
   "lower bound rounded up",
   "context of 'must be happening'"
  ],
  "mistake": "Rounding the worker lower bound down, and drawing activities at their latest times on a cascade chart.",
  "questions": [
   {
    "q": "For the project in the previous lesson (minimum completion time 20 days), find the total float of activities D, F and I.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: D: \\(14 - 4 - 5 = 5\\)",
     "B1: F: \\(17 - 7 - 4 = 6\\)",
     "B1: I: \\(20 - 9 - 5 = 6\\)"
    ],
    "ans": "D 5, F 6, I 6",
    "check": {
     "v": [
      5,
      6,
      6
     ],
     "hint": "D, F, then I"
    },
    "worked": [
     "D: earliest start 4, latest finish 14: \\(14 - 4 - 5 = 5\\).",
     "F: earliest start 7, latest finish 17: \\(17 - 7 - 4 = 6\\).",
     "I: earliest start 9, latest finish 20: \\(20 - 9 - 5 = 6\\)."
    ]
   },
   {
    "q": "For the same project, find the total float of activities H and B, and state which activity must be happening at time 6.5.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: H: \\(20 - 11 - 3 = 6\\)",
     "B1: B: \\(7 - 0 - 6 = 1\\)",
     "B1: C (critical, 4 to 7) must be happening; B could have finished at 6"
    ],
    "ans": "H 6, B 1; C must be happening at 6.5",
    "check": {
     "v": [
      6,
      1
     ],
     "hint": "H, then B"
    },
    "worked": [
     "H: earliest start 11, latest finish 20: \\(20 - 11 - 3 = 6\\).",
     "B: earliest start 0, latest finish 7: \\(7 - 0 - 6 = 1\\).",
     "At 6.5: C runs from 4 to 7 with no float, so it must be happening. B can run 0–6 or 1–7, so it might not be; D can be moved later."
    ]
   }
  ]
 },
 "ma-d1-cpa.3": {
  "title": "Scheduling",
  "notes": [
   "A schedule assigns each activity to a worker, so that every activity starts only after its prerequisites are complete. Each worker does one activity at a time, and an activity isn't split.",
   "Rule of thumb: when a worker becomes free, give them the available activity with the smallest latest finish time (the most urgent).",
   "Draw the schedule as a chart with a row for each worker and times along the bottom. Check every precedence.",
   "With fewer workers than needed, the project may take longer than the critical path. The lower bound for the time is \\(\\frac{\\text{total work}}{\\text{number of workers}}\\), rounded up for whole numbers of time units, and it can't be less than the critical path.",
   "Sometimes leaving a worker idle for a moment, so an urgent activity can start first, gives a better schedule than a greedy rule."
  ],
  "examples": [
   {
    "q": "Total work is 43 days and two workers are available. Find a lower bound for the completion time.",
    "steps": [
     "\\(\\frac{43}{2} = 21.5\\).",
     "With whole-day durations the project can't finish before 22 days."
    ]
   }
  ],
  "terms": [
   "scheduling",
   "Gantt chart",
   "worker",
   "precedence",
   "idle time"
  ],
  "examiner": [
   "precedences checked",
   "no activity split",
   "completion time stated",
   "lower bound argument"
  ],
  "mistake": "Starting an activity before all its prerequisites are finished, and splitting an activity between workers.",
  "questions": [
   {
    "q": "For the project from the previous lessons (total work 43 days, critical path 20 days), find the lower bound for the number of workers, and show that this many workers can complete the project in 20 days.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{43}{20} = 2.15\\)",
     "A1: lower bound 3",
     "M1: valid schedule, for example worker 1: A, C, E, G; worker 2: B, F, H; worker 3: D, I",
     "A1: finishes at 20"
    ],
    "ans": "Lower bound 3; for example A C E G / B F H / D I finishes in 20 days",
    "check": {
     "v": [
      3,
      20
     ],
     "hint": "the number of workers, then the completion time"
    },
    "worked": [
     "\\(\\frac{43}{20} = 2.15\\), so at least 3 workers.",
     "Worker 1: A 0–4, C 4–7, E 7–14, G 14–20 (the critical path).",
     "Worker 2: B 0–6, F 7–11, H 11–14. Worker 3: D 4–9, I 9–14.",
     "Every precedence holds, and the project finishes at 20."
    ]
   },
   {
    "q": "Only two workers are available for the same project. Find the lower bound for the completion time, and show that it can be achieved.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{43}{2} = 21.5\\), so at least 22 days",
     "M1: a schedule that respects every precedence",
     "A1: for example worker 1: A 0–4, C 4–7, D 7–12, F 12–16, G 16–22; worker 2: B 0–6, E 7–14, I 14–19, H 19–22",
     "A1: completion time 22 days, equal to the bound, so optimal"
    ],
    "ans": "22 days: A C D F G / B E I H",
    "check": {
     "v": [
      22
     ],
     "hint": "the completion time"
    },
    "worked": [
     "\\(\\frac{43}{2} = 21.5\\), so at least 22 days.",
     "Worker 1: A 0–4, C 4–7, D 7–12, F 12–16, G 16–22.",
     "Worker 2: B 0–6, idle 6–7, E 7–14, I 14–19, H 19–22.",
     "Checks: E and F after B and C (7); G after D and E (14); I after D (12); H after F (16). Finishes at 22, equal to the bound.",
     "The 'most urgent first' rule gives 23 here: it starts D at 6 instead of E at 7. Being idle for a day is better."
    ]
   }
  ]
 },
 "ma-d1-lp.0": {
  "title": "Formulating linear programming problems",
  "notes": [
   "Define the decision variables in words with units: 'let x be the number of chairs made each week'.",
   "Write the objective: maximise or minimise an expression such as \\(P = 20x + 30y\\), saying what P measures.",
   "Write each constraint as an inequality, then simplify (divide through by common factors).",
   "Non-negativity: \\(x \\geq 0\\), \\(y \\geq 0\\). Use 'integer' if only whole numbers make sense.",
   "Ratio and proportion constraints: 'at least twice as many chairs as tables' is \\(x \\geq 2y\\). 'Tables are at most 40% of the total' is \\(y \\leq 0.4(x + y)\\), which simplifies to \\(3y \\leq 2x\\).",
   "Read 'at least' as ≥ and 'at most' or 'no more than' as ≤."
  ],
  "examples": [
   {
    "q": "A chair needs 3 kg of wood and a table 5 kg. 60 kg of wood is available. Write the constraint.",
    "steps": [
     "Let x be the number of chairs and y the number of tables.",
     "\\(3x + 5y \\leq 60\\)."
    ]
   }
  ],
  "terms": [
   "decision variable",
   "objective function",
   "constraint",
   "non-negativity",
   "integer"
  ],
  "examiner": [
   "variables defined in context",
   "objective stated with max or min",
   "constraints simplified",
   "ratio inequality the right way round"
  ],
  "mistake": "Writing 'x = chairs' without saying 'the number of', and reversing ratio inequalities.",
  "questions": [
   {
    "q": "A workshop makes chairs and tables. A chair uses 3 kg of wood and 2 hours of labour; a table uses 5 kg of wood and 1 hour. Each week 60 kg of wood and 26 hours of labour are available. At least twice as many chairs as tables must be made. The profit is £20 per chair and £30 per table. Formulate this as a linear programming problem.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: x = number of chairs, y = number of tables made each week",
     "B1: maximise \\(P = 20x + 30y\\)",
     "B1: \\(3x + 5y \\leq 60\\)",
     "B1: \\(2x + y \\leq 26\\)",
     "B1: \\(x \\geq 2y\\), \\(x, y \\geq 0\\)"
    ],
    "ans": "Maximise \\(P = 20x + 30y\\) subject to \\(3x + 5y \\leq 60\\), \\(2x + y \\leq 26\\), \\(x \\geq 2y\\), \\(x, y \\geq 0\\)",
    "worked": [
     "Let x be the number of chairs and y the number of tables made each week.",
     "Maximise \\(P = 20x + 30y\\) (profit in £).",
     "Wood: \\(3x + 5y \\leq 60\\). Labour: \\(2x + y \\leq 26\\).",
     "Ratio: \\(x \\geq 2y\\). Also \\(x \\geq 0\\), \\(y \\geq 0\\), and x and y are integers."
    ]
   },
   {
    "q": "A diet uses two foods, X and Y. Each unit of X gives 2 g of protein and 1 g of fibre; each unit of Y gives 1 g of protein and 3 g of fibre. At least 8 g of protein and 9 g of fibre are needed. Food Y must be no more than 60% of the total units. X costs 40p and Y 25p a unit. Formulate this to minimise the cost.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: x and y the numbers of units of X and Y",
     "B1: minimise \\(C = 40x + 25y\\)",
     "B1: \\(2x + y \\geq 8\\)",
     "B1: \\(x + 3y \\geq 9\\)",
     "B1: \\(y \\leq 0.6(x + y)\\), so \\(2y \\leq 3x\\); \\(x, y \\geq 0\\)"
    ],
    "ans": "Minimise \\(C = 40x + 25y\\) subject to \\(2x + y \\geq 8\\), \\(x + 3y \\geq 9\\), \\(2y \\leq 3x\\), \\(x, y \\geq 0\\)",
    "worked": [
     "Let x and y be the numbers of units of X and Y.",
     "Minimise \\(C = 40x + 25y\\) (pence).",
     "Protein: \\(2x + y \\geq 8\\). Fibre: \\(x + 3y \\geq 9\\).",
     "\\(y \\leq 0.6(x + y) \\Rightarrow 0.4y \\leq 0.6x \\Rightarrow 2y \\leq 3x\\). And \\(x, y \\geq 0\\)."
    ]
   }
  ]
 },
 "ma-d1-lp.1": {
  "title": "Graphical solution of linear programming problems",
  "notes": [
   "Draw each constraint as a line and shade the region that is not wanted (the usual IAL convention), leaving the feasible region R unshaded. Label R.",
   "Objective line method: draw a line where the objective has a constant value (for \\(P = 5x + 4y\\), try \\(5x + 4y = 20\\)). Slide it parallel; the last point of R it touches is the optimum (the furthest for maximum, nearest for minimum).",
   "Vertex method: find every vertex of R by solving pairs of equations, and evaluate the objective at each. The best value is the optimum.",
   "State the optimal values of x and y and the optimal value of the objective, in context.",
   "For a minimisation the feasible region may be unbounded; the optimum is still at a vertex."
  ],
  "examples": [
   {
    "q": "Find where \\(x + y = 10\\) and \\(3x + y = 24\\) meet.",
    "steps": [
     "Subtract: \\(2x = 14\\), so \\(x = 7\\).",
     "\\(y = 3\\): the vertex is (7, 3)."
    ]
   }
  ],
  "terms": [
   "feasible region",
   "objective line",
   "vertex method",
   "optimal",
   "unbounded"
  ],
  "examiner": [
   "feasible region labelled",
   "objective line drawn and its direction shown",
   "vertices solved exactly",
   "optimal values stated"
  ],
  "mistake": "Shading the wrong side of a line, and reading vertex coordinates off a rough sketch instead of solving the equations.",
  "questions": [
   {
    "q": "Maximise \\(P = 5x + 4y\\) subject to \\(x + y \\leq 10\\), \\(3x + y \\leq 24\\), \\(x + 3y \\leq 24\\), \\(x, y \\geq 0\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: draws the three lines and identifies R",
     "M1: vertices (0, 0), (8, 0), (7, 3), (3, 7), (0, 8)",
     "M1: evaluates P at each, or uses an objective line",
     "A1: optimum at (7, 3)",
     "A1: \\(P = 47\\)"
    ],
    "ans": "\\(x = 7\\), \\(y = 3\\), \\(P = 47\\)",
    "check": {
     "v": [
      7,
      3,
      47
     ],
     "hint": "x, y, then P"
    },
    "worked": [
     "Vertices: (0, 0), (8, 0), (7, 3) from \\(x + y = 10\\) and \\(3x + y = 24\\), (3, 7) from \\(x + y = 10\\) and \\(x + 3y = 24\\), and (0, 8).",
     "P: 0, 40, 47, 43, 32.",
     "Maximum \\(P = 47\\) at \\(x = 7\\), \\(y = 3\\)."
    ]
   },
   {
    "q": "Minimise \\(C = 2x + 3y\\) subject to \\(x + y \\geq 8\\), \\(x + 3y \\geq 12\\), \\(x \\leq 10\\), \\(y \\geq 1\\), \\(x \\geq 0\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: the feasible region is above both lines, with \\(x \\leq 10\\) and \\(y \\geq 1\\)",
     "M1: vertices (0, 8), (6, 2), (9, 1), (10, 1)",
     "M1: C at each: 24, 18, 21, 23",
     "A1: optimum (6, 2)",
     "A1: \\(C = 18\\)"
    ],
    "ans": "\\(x = 6\\), \\(y = 2\\), \\(C = 18\\)",
    "check": {
     "v": [
      6,
      2,
      18
     ],
     "hint": "x, y, then C"
    },
    "worked": [
     "\\(x + y = 8\\) meets \\(x + 3y = 12\\) where \\(2y = 4\\): (6, 2).",
     "\\(x + 3y = 12\\) meets \\(y = 1\\) at (9, 1); \\(y = 1\\) meets \\(x = 10\\) at (10, 1); \\(x + y = 8\\) meets \\(x = 0\\) at (0, 8).",
     "C: (0, 8) 24; (6, 2) 18; (9, 1) 21; (10, 1) 23. The region is unbounded above, but C only grows that way.",
     "Minimum \\(C = 18\\) at (6, 2)."
    ]
   }
  ]
 },
 "ma-d1-lp.2": {
  "title": "Integer solutions",
  "notes": [
   "If the variables must be whole numbers and the optimal vertex is not, search the integer points near it.",
   "Check that each integer point you try satisfies every constraint, then evaluate the objective at it.",
   "Rounding the vertex's coordinates is not enough: the rounded point may be outside the region, and the best integer point may not be the nearest one.",
   "With the objective line, slide it back from the optimal vertex until it first meets a point with integer coordinates inside R.",
   "Show your search: list the points tested, whether each is feasible, and its value."
  ],
  "examples": [
   {
    "q": "The optimal vertex is (3.4, 5.8). Name the four nearest integer points to test.",
    "steps": [
     "(3, 5), (3, 6), (4, 5), (4, 6).",
     "Each must be checked against every constraint before it is compared."
    ]
   }
  ],
  "terms": [
   "integer solution",
   "integer point",
   "feasible",
   "lattice point"
  ],
  "examiner": [
   "feasibility of each point checked",
   "objective evaluated",
   "systematic search",
   "conclusion in context"
  ],
  "mistake": "Rounding the optimal vertex to the nearest whole numbers without checking the constraints or the other nearby points.",
  "questions": [
   {
    "q": "Maximise \\(P = 3x + 5y\\) subject to \\(2x + 3y \\leq 19\\), \\(x + 4y \\leq 16\\), \\(x, y \\geq 0\\). Find the optimal vertex and the value of P there.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: vertices (0, 0), (9.5, 0), (0, 4) and the intersection of the two lines",
     "A1: intersection \\((5.6, 2.6)\\)",
     "M1: evaluates P at each vertex",
     "A1: \\(P = 29.8\\) at (5.6, 2.6)"
    ],
    "ans": "(5.6, 2.6), P = 29.8",
    "check": {
     "v": [
      5.6,
      2.6,
      29.8
     ],
     "hint": "x, y, then P"
    },
    "worked": [
     "Solve \\(2x + 3y = 19\\) and \\(x + 4y = 16\\): from the second, \\(x = 16 - 4y\\), so \\(32 - 8y + 3y = 19\\) and \\(y = 2.6\\), \\(x = 5.6\\).",
     "P: (0, 0) 0; (9.5, 0) 28.5; (0, 4) 20; (5.6, 2.6) 29.8.",
     "The optimal vertex is (5.6, 2.6) with \\(P = 29.8\\)."
    ]
   },
   {
    "q": "Now x and y must be integers. Find the optimal integer solution.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: tests integer points near the optimum, checking both constraints",
     "A1: (5, 3) and (6, 3) are infeasible; (6, 2) gives 28",
     "M1: searches along the edge \\(2x + 3y = 19\\) towards (9.5, 0)",
     "A1: (8, 1) gives \\(P = 29\\); 29.8 is the most possible, so 29 is optimal"
    ],
    "ans": "\\(x = 8\\), \\(y = 1\\), \\(P = 29\\)",
    "check": {
     "v": [
      8,
      1,
      29
     ],
     "hint": "x, y, then P"
    },
    "worked": [
     "Near (5.6, 2.6): (5, 3) fails \\(x + 4y \\leq 16\\) (17); (6, 3) fails both; (6, 2): \\(P = 28\\); (5, 2): 25.",
     "Along the edge \\(2x + 3y \\leq 19\\): (7, 1) gives 26 and (8, 1) uses \\(16 + 3 = 19\\) and \\(8 + 4 = 12\\): feasible, \\(P = 29\\). (9, 0) gives 27; (9, 1) uses 21 > 19.",
     "The best P over the whole region is 29.8, so no integer point can give more than 29.",
     "So the optimum is \\(x = 8\\), \\(y = 1\\), \\(P = 29\\): not next to the rounded vertex."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "ma-d1-alg.0": [
  "In a flow chart, which shape is used for a question with a yes or no answer?",
  [
   "A diamond",
   "A rectangle",
   "A rounded box",
   "A circle"
  ],
  0,
  "Decisions use a diamond, with one exit for yes and one for no. Instructions are rectangles; start and stop are rounded boxes."
 ],
 "ma-d1-alg.1": [
  "A list has 10 items. How many comparisons does the first pass of a bubble sort make?",
  [
   "9",
   "10",
   "5",
   "45"
  ],
  0,
  "Each comparison is between neighbours, and 10 items have 9 neighbouring pairs."
 ],
 "ma-d1-alg.2": [
  "A binary search is used on items in positions 7 to 12. Which position is the pivot?",
  [
   "10",
   "9",
   "9.5",
   "12"
  ],
  0,
  "\\(\\frac{7 + 12}{2} = 9.5\\), and the rule rounds up, giving 10."
 ],
 "ma-d1-alg.3": [
  "Items total 61 and bins hold 20. What is the lower bound for the number of bins?",
  [
   "4",
   "3",
   "3.05",
   "61"
  ],
  0,
  "\\(\\frac{61}{20} = 3.05\\). Three bins hold only 60, so round up to 4."
 ],
 "ma-d1-gra.0": [
  "Which statement about any graph is true?",
  [
   "It has an even number of odd vertices",
   "It has an odd number of odd vertices",
   "Every vertex has even degree",
   "It has more vertices than edges"
  ],
  0,
  "The degrees add up to twice the number of edges, an even number, so the odd degrees must come in pairs."
 ],
 "ma-d1-gra.1": [
  "Which is true of Prim's algorithm but not Kruskal's?",
  [
   "The tree stays connected at every stage",
   "Edges are sorted by weight first",
   "Each new edge must be checked for a cycle",
   "It may give a different total weight"
  ],
  0,
  "Prim grows one tree from a vertex, so it is always connected. Kruskal can build separate pieces that join up later."
 ],
 "ma-d1-gra.2": [
  "In Dijkstra's algorithm, which vertex gets the next final label?",
  [
   "The one with the smallest working value of all unlabelled vertices",
   "The nearest neighbour of the last labelled vertex",
   "The vertex with the most edges",
   "The destination"
  ],
  0,
  "The smallest working value anywhere can't be beaten by a later route, so it becomes final."
 ],
 "ma-d1-rte.0": [
  "A network has six odd vertices. Why does route inspection never need to deal with an odd number of odd vertices?",
  [
   "The number of odd vertices is always even",
   "Odd vertices always come in threes",
   "Every network is Eulerian",
   "Route inspection ignores odd vertices"
  ],
  0,
  "The sum of the degrees is even (twice the edges), so there is always an even number of odd vertices to pair."
 ],
 "ma-d1-rte.1": [
  "Lower bounds of 48, 52 and 50 are found by deleting different vertices. Which is the best lower bound?",
  [
   "52",
   "48",
   "50",
   "150"
  ],
  0,
  "Every lower bound is valid, so the highest gives the most information about the optimal tour."
 ],
 "ma-d1-rte.2": [
  "Nearest neighbour tours from different starts have lengths 61, 58 and 64. What is the best upper bound?",
  [
   "58",
   "64",
   "61",
   "183"
  ],
  0,
  "Each tour is a real route, so the optimum is at most the shortest one found."
 ],
 "ma-d1-cpa.0": [
  "What is the duration of a dummy activity?",
  [
   "0",
   "1",
   "The same as the activity before it",
   "It depends on the project"
  ],
  0,
  "A dummy only shows a dependency; it takes no time."
 ],
 "ma-d1-cpa.1": [
  "On the backward pass, an event starts activities whose ends have late times 15 and 12, with durations 4 and 3. What is its late time?",
  [
   "9",
   "11",
   "8",
   "12"
  ],
  0,
  "\\(15 - 4 = 11\\) and \\(12 - 3 = 9\\). Take the smaller: 9."
 ],
 "ma-d1-cpa.2": [
  "Activities total 75 hours and the critical path is 20 hours. What is the lower bound for the number of workers?",
  [
   "4",
   "3",
   "3.75",
   "5"
  ],
  0,
  "\\(\\frac{75}{20} = 3.75\\). Three workers can only do 60 hours of work in 20 hours, so round up."
 ],
 "ma-d1-cpa.3": [
  "When a worker becomes free, which available activity does the usual rule choose?",
  [
   "The one with the smallest latest finish time",
   "The longest one",
   "The one with the most float",
   "The one listed first in the table"
  ],
  0,
  "The smallest latest finish time is the most urgent: delaying it is most likely to delay the project."
 ],
 "ma-d1-lp.0": [
  "'There must be at least three times as many x as y.' Which inequality is this?",
  [
   "\\(x \\geq 3y\\)",
   "\\(3x \\geq y\\)",
   "\\(y \\geq 3x\\)",
   "\\(x + y \\geq 3\\)"
  ],
  0,
  "Test it: with y = 1, x must be at least 3, which is \\(x \\geq 3y\\)."
 ],
 "ma-d1-lp.1": [
  "For a maximisation, how do you use the objective line?",
  [
   "Slide it parallel until it last touches the feasible region",
   "Draw it through the origin and read off the answer",
   "Find where it crosses the x-axis",
   "Rotate it until it touches a vertex"
  ],
  0,
  "Moving the line parallel away from the origin increases P; the last point of R it touches gives the maximum."
 ],
 "ma-d1-lp.2": [
  "The optimal vertex is (4.7, 2.2). Why can't you simply give (5, 2) as the integer answer?",
  [
   "It might break a constraint, and another point might be better",
   "Integer answers must always be rounded down",
   "The answer must be a vertex",
   "(5, 2) is always the best"
  ],
  0,
  "Rounding can push the point outside the feasible region, and the best integer point may be some distance away."
 ]
});
