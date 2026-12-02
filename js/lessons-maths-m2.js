/* LESSONS: Mathematics M2. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ma-m2-kin.0": {
  "title": "Projectiles",
  "notes": [
   "A projectile moves freely under gravity: the horizontal velocity stays constant, and the vertical motion has acceleration \\(g = 9.8\\) m s⁻² downwards. Treat the two directions separately, linked by the time t.",
   "Projected at speed U at angle α above the horizontal: horizontal component \\(U\\cos\\alpha\\), vertical component \\(U\\sin\\alpha\\).",
   "Horizontally: \\(x = (U\\cos\\alpha)t\\). Vertically (up positive): \\(y = (U\\sin\\alpha)t - \\frac{1}{2}gt^2\\) and \\(v_y = U\\sin\\alpha - gt\\).",
   "At the highest point the vertical velocity is zero. On level ground the time of flight is \\(\\dfrac{2U\\sin\\alpha}{g}\\).",
   "The speed at any moment is \\(\\sqrt{v_x^2 + v_y^2}\\); the direction is \\(\\arctan\\dfrac{v_y}{v_x}\\) to the horizontal.",
   "Modelling assumptions: the object is a particle and air resistance is ignored."
  ],
  "examples": [
   {
    "q": "A ball is projected at 20 m s⁻¹ at 30° above the horizontal. Find its horizontal and vertical components of velocity.",
    "steps": [
     "Horizontal: \\(20\\cos 30° = 17.3\\) m s⁻¹.",
     "Vertical: \\(20\\sin 30° = 10\\) m s⁻¹."
    ]
   }
  ],
  "terms": [
   "projectile",
   "component",
   "time of flight",
   "range",
   "greatest height",
   "trajectory"
  ],
  "examiner": [
   "horizontal and vertical treated separately",
   "sign convention stated",
   "t found first and used in both directions",
   "speed from both components"
  ],
  "mistake": "Using the full speed U in a vertical equation, and forgetting that the horizontal velocity is constant.",
  "questions": [
   {
    "q": "A ball is projected from level ground with speed 24.5 m s⁻¹ at an angle α above the horizontal, where \\(\\tan\\alpha = \\frac{3}{4}\\). Find the time of flight, the range and the greatest height.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: components 19.6 and 14.7 m s⁻¹",
     "M1: \\(0 = 14.7t - 4.9t^2\\)",
     "A1: \\(t = 3\\) s",
     "A1: range \\(19.6 \\times 3 = 58.8\\) m",
     "A1: greatest height \\(\\frac{14.7^2}{2 \\times 9.8} = 11.0\\) m"
    ],
    "ans": "3 s, 58.8 m, 11.0 m",
    "check": {
     "v": [
      3,
      58.8,
      11.024999999999999
     ],
     "tol": 0.003,
     "hint": "time, range, then greatest height"
    },
    "worked": [
     "\\(\\sin\\alpha = 0.6\\), \\(\\cos\\alpha = 0.8\\): components \\(19.6\\) and \\(14.7\\) m s⁻¹.",
     "Back to the ground: \\(14.7t - 4.9t^2 = 0\\), so \\(t = 3\\) s.",
     "Range \\(= 19.6 \\times 3 = 58.8\\) m.",
     "At the top \\(v_y = 0\\): \\(0 = 14.7^2 - 2(9.8)h\\), so \\(h = 11.025 \\approx 11.0\\) m."
    ]
   },
   {
    "q": "A stone is thrown horizontally at 14 m s⁻¹ from the top of a cliff 40 m above the sea. Find the time it takes to reach the sea, its speed as it hits the sea, and the angle its path makes with the horizontal then.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(40 = \\frac{1}{2}(9.8)t^2\\)",
     "A1: \\(t = 2.86\\) s",
     "M1: \\(v_y = 9.8t = 28\\) m s⁻¹",
     "A1: speed \\(\\sqrt{14^2 + 28^2} = 31.3\\) m s⁻¹",
     "A1: \\(\\arctan 2 = 63.4°\\) below the horizontal"
    ],
    "ans": "2.86 s; 31.3 m s⁻¹ at 63.4° below the horizontal",
    "check": {
     "v": [
      2.857142857142857,
      31.304951684997057,
      63.43494882292201
     ],
     "tol": 0.003,
     "hint": "time, speed, then the angle in degrees"
    },
    "worked": [
     "Vertically from rest: \\(40 = 4.9t^2\\), so \\(t = 2.857\\) s.",
     "\\(v_y = 9.8 \\times 2.857 = 28\\) m s⁻¹ (or \\(v_y^2 = 2 \\times 9.8 \\times 40 = 784\\)).",
     "Speed \\(= \\sqrt{14^2 + 28^2} = 31.3\\) m s⁻¹.",
     "Angle below the horizontal \\(= \\arctan\\frac{28}{14} = 63.4°\\)."
    ]
   }
  ]
 },
 "ma-m2-kin.1": {
  "title": "Variable acceleration in a straight line",
  "notes": [
   "When acceleration isn't constant, suvat doesn't apply. Use calculus: \\(v = \\dfrac{dx}{dt}\\) and \\(a = \\dfrac{dv}{dt} = \\dfrac{d^2x}{dt^2}\\).",
   "Going the other way, integrate: \\(v = \\int a\\,dt\\) and \\(x = \\int v\\,dt\\). Find each constant of integration from a given condition, such as \\(v = 5\\) when \\(t = 0\\).",
   "The particle is at rest when \\(v = 0\\). Its maximum or minimum velocity is where \\(a = 0\\).",
   "Distance travelled is not always the change in displacement: if the particle changes direction (v = 0 in the interval), split the interval there and add the distances.",
   "Questions often use t ≥ 0 and give x in metres, t in seconds."
  ],
  "examples": [
   {
    "q": "\\(x = t^3 - 4t\\). Find v and a when \\(t = 2\\).",
    "steps": [
     "\\(v = 3t^2 - 4 = 8\\) m s⁻¹.",
     "\\(a = 6t = 12\\) m s⁻²."
    ]
   }
  ],
  "terms": [
   "displacement",
   "velocity",
   "acceleration",
   "differentiate",
   "integrate",
   "constant of integration"
  ],
  "examiner": [
   "calculus, not suvat",
   "constant of integration found",
   "interval split at v = 0",
   "units stated"
  ],
  "mistake": "Using suvat when the acceleration depends on t, and giving the displacement when the question asks for the distance travelled.",
  "questions": [
   {
    "q": "A particle moves in a straight line with velocity \\(v = 3t^2 - 12t + 9\\) m s⁻¹ at time t seconds (t ≥ 0). Find the times when it is at rest, its acceleration when \\(t = 4\\), and the total distance it travels from \\(t = 0\\) to \\(t = 3\\).",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(3t^2 - 12t + 9 = 0\\)",
     "A1: \\(t = 1\\) and \\(t = 3\\)",
     "B1: \\(a = 6t - 12 = 12\\) m s⁻²",
     "M1: \\(x = t^3 - 6t^2 + 9t\\) and splits at \\(t = 1\\)",
     "A1: 4 m from 0 to 1 and 4 m back from 1 to 3",
     "A1: 8 m"
    ],
    "ans": "At rest at t = 1 and t = 3; 12 m s⁻²; 8 m",
    "check": {
     "v": [
      1,
      3,
      12,
      8
     ],
     "hint": "the two times, the acceleration, then the distance"
    },
    "worked": [
     "\\(3(t - 1)(t - 3) = 0\\): at rest when \\(t = 1\\) and \\(t = 3\\).",
     "\\(a = 6t - 12\\); at \\(t = 4\\), \\(a = 12\\) m s⁻².",
     "\\(x = t^3 - 6t^2 + 9t\\) (x = 0 at t = 0). \\(x(1) = 4\\), \\(x(3) = 0\\).",
     "It goes 4 m out and 4 m back: total distance 8 m (the displacement is 0)."
    ]
   },
   {
    "q": "A particle has acceleration \\(a = 4 - 2t\\) m s⁻² at time t seconds. When \\(t = 0\\), \\(v = 5\\) m s⁻¹ and \\(x = 0\\). Find its greatest velocity and its displacement when \\(t = 6\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(v = 4t - t^2 + c\\), with \\(c = 5\\)",
     "M1: greatest when \\(a = 0\\), \\(t = 2\\)",
     "A1: \\(v = 9\\) m s⁻¹",
     "M1: \\(x = 5t + 2t^2 - \\frac{t^3}{3}\\)",
     "A1: \\(x = 30\\) m"
    ],
    "ans": "9 m s⁻¹; 30 m",
    "check": {
     "v": [
      9,
      30
     ],
     "hint": "the greatest velocity, then the displacement"
    },
    "worked": [
     "\\(v = 4t - t^2 + 5\\).",
     "\\(a = 0\\) at \\(t = 2\\), so the greatest velocity is \\(8 - 4 + 5 = 9\\) m s⁻¹.",
     "\\(x = 5t + 2t^2 - \\frac{t^3}{3}\\) (x = 0 at t = 0).",
     "\\(x(6) = 30 + 72 - 72 = 30\\) m."
    ]
   }
  ]
 },
 "ma-m2-kin.2": {
  "title": "Vectors: differentiating and integrating position",
  "notes": [
   "For motion in a plane, \\(\\mathbf{r} = x\\mathbf{i} + y\\mathbf{j}\\). Velocity \\(\\mathbf{v} = \\dot{\\mathbf{r}} = \\frac{d\\mathbf{r}}{dt}\\) and acceleration \\(\\mathbf{a} = \\dot{\\mathbf{v}}\\): differentiate each component separately.",
   "To go back, integrate each component and add a constant vector, found from a given condition.",
   "Speed is the magnitude of the velocity: \\(|\\mathbf{v}| = \\sqrt{v_x^2 + v_y^2}\\).",
   "Moving parallel to \\(\\mathbf{j}\\) means the \\(\\mathbf{i}\\) component of velocity is 0 (and the other way round). Moving in the direction of a vector means the components are in the same ratio.",
   "Newton's second law in vector form, \\(\\mathbf{F} = m\\mathbf{a}\\), links a variable force to the motion."
  ],
  "examples": [
   {
    "q": "\\(\\mathbf{r} = t^2\\mathbf{i} + (3t - 1)\\mathbf{j}\\). Find \\(\\mathbf{v}\\) when \\(t = 2\\).",
    "steps": [
     "\\(\\mathbf{v} = 2t\\mathbf{i} + 3\\mathbf{j}\\).",
     "At \\(t = 2\\): \\(\\mathbf{v} = 4\\mathbf{i} + 3\\mathbf{j}\\), speed 5 m s⁻¹."
    ]
   }
  ],
  "terms": [
   "position vector",
   "velocity vector",
   "acceleration vector",
   "speed",
   "constant vector"
  ],
  "examiner": [
   "components handled separately",
   "constant vector found",
   "speed as a magnitude",
   "condition for 'parallel to' used"
  ],
  "mistake": "Forgetting the constant vector when integrating, and giving the velocity vector when the question asks for the speed.",
  "questions": [
   {
    "q": "A particle has position vector \\(\\mathbf{r} = (t^3 - 6t)\\mathbf{i} + (4t^2 - 3t)\\mathbf{j}\\) m at time t seconds. Find its speed when \\(t = 2\\), and the time when it is moving parallel to \\(\\mathbf{j}\\).",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\mathbf{v} = (3t^2 - 6)\\mathbf{i} + (8t - 3)\\mathbf{j}\\)",
     "A1: at \\(t = 2\\), \\(\\mathbf{v} = 6\\mathbf{i} + 13\\mathbf{j}\\)",
     "A1: speed \\(\\sqrt{205} = 14.3\\) m s⁻¹",
     "M1: \\(3t^2 - 6 = 0\\)",
     "A1: \\(t = \\sqrt{2} = 1.41\\) s"
    ],
    "ans": "\\(\\sqrt{205} \\approx 14.3\\) m s⁻¹; \\(t = \\sqrt{2} \\approx 1.41\\) s",
    "check": {
     "v": [
      14.317821063276353,
      1.4142135623730951
     ],
     "tol": 0.003,
     "hint": "the speed, then the time"
    },
    "worked": [
     "\\(\\mathbf{v} = (3t^2 - 6)\\mathbf{i} + (8t - 3)\\mathbf{j}\\).",
     "At \\(t = 2\\): \\(6\\mathbf{i} + 13\\mathbf{j}\\), speed \\(\\sqrt{36 + 169} = \\sqrt{205} = 14.3\\) m s⁻¹.",
     "Parallel to \\(\\mathbf{j}\\): the \\(\\mathbf{i}\\) component is 0, so \\(t^2 = 2\\), \\(t = \\sqrt{2}\\) s (t ≥ 0). Then \\(v_y = 8\\sqrt{2} - 3 \\neq 0\\), so it is moving."
    ]
   },
   {
    "q": "A particle has acceleration \\((6t\\mathbf{i} - 4\\mathbf{j})\\) m s⁻² at time t seconds. When \\(t = 0\\) it is at the origin with velocity \\((2\\mathbf{i} + 8\\mathbf{j})\\) m s⁻¹. Find its velocity when \\(t = 3\\), the time when it moves parallel to \\(\\mathbf{i}\\), and its position vector at that time.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(\\mathbf{v} = (3t^2 + 2)\\mathbf{i} + (8 - 4t)\\mathbf{j}\\)",
     "A1: at \\(t = 3\\), \\(29\\mathbf{i} - 4\\mathbf{j}\\)",
     "M1: \\(8 - 4t = 0\\)",
     "A1: \\(t = 2\\)",
     "M1: \\(\\mathbf{r} = (t^3 + 2t)\\mathbf{i} + (8t - 2t^2)\\mathbf{j}\\)",
     "A1: \\(12\\mathbf{i} + 8\\mathbf{j}\\)"
    ],
    "ans": "\\((29\\mathbf{i} - 4\\mathbf{j})\\) m s⁻¹; t = 2 s; \\((12\\mathbf{i} + 8\\mathbf{j})\\) m",
    "check": {
     "v": [
      29,
      -4,
      2,
      12,
      8
     ],
     "hint": "the velocity components, the time, then the position components"
    },
    "worked": [
     "\\(\\mathbf{v} = 3t^2\\mathbf{i} - 4t\\mathbf{j} + (2\\mathbf{i} + 8\\mathbf{j})\\). At \\(t = 3\\): \\(29\\mathbf{i} - 4\\mathbf{j}\\).",
     "Parallel to \\(\\mathbf{i}\\): \\(8 - 4t = 0\\), \\(t = 2\\).",
     "\\(\\mathbf{r} = (t^3 + 2t)\\mathbf{i} + (8t - 2t^2)\\mathbf{j}\\) (zero at t = 0).",
     "At \\(t = 2\\): \\(12\\mathbf{i} + 8\\mathbf{j}\\) m."
    ]
   }
  ]
 },
 "ma-m2-com.0": {
  "title": "Centre of mass of particles",
  "notes": [
   "The centre of mass is the point where the whole mass can be treated as acting.",
   "Particles on a line: \\(\\bar{x} = \\dfrac{\\sum m_ix_i}{\\sum m_i}\\): take moments about the origin.",
   "In two dimensions, find \\(\\bar{x}\\) and \\(\\bar{y}\\) separately: \\((\\bar{x}, \\bar{y}) = \\dfrac{\\sum m_i(x_i, y_i)}{\\sum m_i}\\).",
   "Particles fixed to a light rod or light frame act just like the particles alone.",
   "For an unknown mass or position, set up the moments equation with the given centre of mass and solve."
  ],
  "examples": [
   {
    "q": "Masses 2 kg at x = 1 and 3 kg at x = 6. Find \\(\\bar{x}\\).",
    "steps": [
     "\\(\\bar{x} = \\frac{2(1) + 3(6)}{5} = \\frac{20}{5} = 4\\)."
    ]
   }
  ],
  "terms": [
   "centre of mass",
   "moments",
   "particle",
   "light rod"
  ],
  "examiner": [
   "table of masses and positions",
   "x and y separately",
   "total mass as the denominator"
  ],
  "mistake": "Dividing by the number of particles instead of the total mass.",
  "questions": [
   {
    "q": "Particles of mass 2 kg, 3 kg and 5 kg are at the points (1, 3), (4, −1) and (6, 2). Find the coordinates of their centre of mass.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{2(1) + 3(4) + 5(6)}{10}\\)",
     "A1: \\(\\bar{x} = 4.4\\)",
     "A1: \\(\\bar{y} = \\frac{6 - 3 + 10}{10} = 1.3\\)"
    ],
    "ans": "(4.4, 1.3)",
    "check": {
     "v": [
      4.4,
      1.3
     ],
     "hint": "x̄, then ȳ"
    },
    "worked": [
     "\\(\\bar{x} = \\frac{2 + 12 + 30}{10} = 4.4\\).",
     "\\(\\bar{y} = \\frac{6 - 3 + 10}{10} = 1.3\\)."
    ]
   },
   {
    "q": "Particles of mass 2m, 3m and km are placed at (0, 0), (6, 0) and (0, 4). Their centre of mass is at \\((2, \\bar{y})\\). Find k and \\(\\bar{y}\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{3m \\times 6}{(5 + k)m} = 2\\)",
     "A1: \\(k = 4\\)",
     "M1: \\(\\bar{y} = \\frac{4m \\times 4}{9m}\\)",
     "A1: \\(\\bar{y} = \\frac{16}{9}\\)"
    ],
    "ans": "\\(k = 4\\), \\(\\bar{y} = \\frac{16}{9} \\approx 1.78\\)",
    "check": {
     "v": [
      4,
      1.7777777777777777
     ],
     "tol": 0.003,
     "hint": "k, then ȳ"
    },
    "worked": [
     "x: \\(18m = 2(5 + k)m\\), so \\(k = 4\\).",
     "y: \\(\\bar{y} = \\frac{4m \\times 4}{9m} = \\frac{16}{9}\\)."
    ]
   }
  ]
 },
 "ma-m2-com.1": {
  "title": "Centres of mass of laminas and composite shapes",
  "notes": [
   "For a uniform lamina, mass is proportional to area, so areas can stand in for masses.",
   "Standard results (from the formulae book): a rectangle's centre of mass is at its centre; a triangle's is at the mean of its vertices, \\(\\frac{2}{3}\\) of the way down each median from the vertex; a semicircle's is \\(\\frac{4r}{3\\pi}\\) from the diameter.",
   "Composite shape: list each part's area and centre of mass in a table, then \\(\\bar{x} = \\frac{\\sum A_ix_i}{\\sum A_i}\\).",
   "A removed part counts as negative area.",
   "Use symmetry: a lamina symmetric about a line has its centre of mass on that line."
  ],
  "examples": [
   {
    "q": "A uniform triangle has vertices (0, 0), (6, 0), (0, 3). Find its centre of mass.",
    "steps": [
     "Mean of the vertices: \\(\\left(\\frac{0 + 6 + 0}{3}, \\frac{0 + 0 + 3}{3}\\right) = (2, 1)\\)."
    ]
   }
  ],
  "terms": [
   "lamina",
   "uniform",
   "composite",
   "symmetry",
   "standard result"
  ],
  "examiner": [
   "table of areas and positions",
   "removed areas subtracted",
   "symmetry stated",
   "standard results quoted correctly"
  ],
  "mistake": "Adding the area of a hole instead of subtracting it, and measuring the semicircle result from the wrong edge.",
  "questions": [
   {
    "q": "A uniform rectangular lamina has corners (0, 0), (12, 0), (12, 8) and (0, 8). The square with corners (8, 4), (12, 4), (12, 8) and (8, 8) is removed. Find the centre of mass of the remaining lamina.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: areas 96, 16 and 80",
     "M1: \\(\\bar{x} = \\frac{96(6) - 16(10)}{80}\\)",
     "A1: \\(\\bar{x} = 5.2\\)",
     "A1: \\(\\bar{y} = \\frac{96(4) - 16(6)}{80} = 3.6\\)"
    ],
    "ans": "(5.2, 3.6)",
    "check": {
     "v": [
      5.2,
      3.6
     ],
     "hint": "x̄, then ȳ"
    },
    "worked": [
     "Rectangle: area 96, centre (6, 4). Square: area 16, centre (10, 6). Remaining area 80.",
     "\\(\\bar{x} = \\frac{576 - 160}{80} = 5.2\\).",
     "\\(\\bar{y} = \\frac{384 - 96}{80} = 3.6\\)."
    ]
   },
   {
    "q": "A uniform lamina is a rectangle with corners (0, 0), (6, 0), (6, 4) and (0, 4), together with the triangle with vertices (0, 4), (6, 4) and (3, 10). Find the distance of its centre of mass from the x-axis.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: by symmetry \\(\\bar{x} = 3\\)",
     "B1: areas 24 and 18; centres at heights 2 and 6",
     "M1: \\(\\bar{y} = \\frac{24(2) + 18(6)}{42}\\)",
     "A1: \\(\\frac{26}{7} \\approx 3.71\\)"
    ],
    "ans": "\\(\\frac{26}{7} \\approx 3.71\\)",
    "check": {
     "v": [
      3.7142857142857144
     ],
     "tol": 0.003,
     "hint": "the distance from the x-axis"
    },
    "worked": [
     "Symmetric about \\(x = 3\\).",
     "Triangle: area \\(\\frac{1}{2}(6)(6) = 18\\), centre of mass at \\(\\frac{4 + 4 + 10}{3} = 6\\).",
     "\\(\\bar{y} = \\frac{48 + 108}{42} = \\frac{26}{7} = 3.71\\)."
    ]
   }
  ]
 },
 "ma-m2-com.2": {
  "title": "Equilibrium of a lamina: hanging and toppling",
  "notes": [
   "A lamina suspended freely from a point hangs with its centre of mass vertically below that point.",
   "To find the angle a side makes with the vertical, draw the line from the point of suspension to the centre of mass: it is vertical. Use the coordinates of G to form a right-angled triangle.",
   "A lamina free to rotate about a horizontal axis is in equilibrium when the moments about the axis balance. Adding a particle can make a chosen edge horizontal or vertical.",
   "A body on an inclined plane is on the point of toppling when the vertical through its centre of mass passes through the lowest corner of its base.",
   "It will slide before it topples if friction can't hold it: compare \\(\\tan\\alpha\\) with μ."
  ],
  "examples": [
   {
    "q": "G is 3 cm from AB and 4 cm from AD. The lamina hangs from A. Find the angle AB makes with the vertical.",
    "steps": [
     "AG is vertical. The angle between AB and AG has \\(\\tan\\theta = \\frac{3}{4}\\).",
     "\\(\\theta = 36.9°\\)."
    ]
   }
  ],
  "terms": [
   "suspended",
   "freely",
   "vertical",
   "toppling",
   "pivot"
  ],
  "examiner": [
   "G vertically below the point of suspension",
   "diagram with the right-angled triangle",
   "correct side for tan",
   "toppling condition stated"
  ],
  "mistake": "Using the wrong pair of distances in the tangent, which gives the complement of the angle.",
  "questions": [
   {
    "q": "The lamina from the previous lesson (rectangle with corners (0, 0), (12, 0), (12, 8), (0, 8), with the top-right 4 by 4 square removed) has centre of mass (5.2, 3.6). It is suspended freely from the corner A at (0, 0). Find the angle the edge AD, from (0, 0) to (0, 8), makes with the vertical.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: AG is vertical",
     "M1: \\(\\tan\\theta = \\frac{5.2}{3.6}\\)",
     "A1: \\(\\theta = 55.3°\\)"
    ],
    "ans": "55.3°",
    "check": {
     "v": [
      55.30484646876604
     ],
     "tol": 0.003,
     "hint": "the angle in degrees"
    },
    "worked": [
     "Hanging from A, the line AG is vertical.",
     "AD lies along the y-axis; G is 5.2 across and 3.6 up from A.",
     "\\(\\tan\\theta = \\frac{5.2}{3.6}\\), so \\(\\theta = 55.3°\\)."
    ]
   },
   {
    "q": "A uniform rectangular block, 4 cm wide and 10 cm tall, stands with its 4 cm side on a rough plane. The plane is tilted slowly. Friction is enough to stop sliding. Find the angle of the plane when the block is about to topple.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: G is 2 cm from the lower edge and 5 cm above the base",
     "M1: topples when the vertical through G passes through the lower corner",
     "A1: \\(\\tan\\alpha = \\frac{2}{5}\\), \\(\\alpha = 21.8°\\)"
    ],
    "ans": "21.8°",
    "check": {
     "v": [
      21.80140948635181
     ],
     "tol": 0.003,
     "hint": "the angle in degrees"
    },
    "worked": [
     "G is at the centre: 2 cm along the base from the lower corner and 5 cm above it.",
     "About to topple when G is directly above the lower corner.",
     "\\(\\tan\\alpha = \\frac{2}{5}\\), so \\(\\alpha = 21.8°\\)."
    ]
   }
  ]
 },
 "ma-m2-wen.0": {
  "title": "Work, kinetic energy and potential energy",
  "notes": [
   "Work done by a constant force = force × distance moved in the direction of the force. A force F at angle θ to the motion does \\(Fd\\cos\\theta\\). Units: joules (J).",
   "Kinetic energy \\(= \\frac{1}{2}mv^2\\). Gravitational potential energy \\(= mgh\\), relative to a chosen level.",
   "Work done against friction = friction × distance. On a rough horizontal surface, friction \\(= \\mu R = \\mu mg\\).",
   "Work done against gravity = mgh, where h is the vertical height gained (not the distance along a slope).",
   "Energy is a scalar: no directions, no components."
  ],
  "examples": [
   {
    "q": "A 3 kg box is lifted 2 m. Find its gain in potential energy.",
    "steps": [
     "\\(mgh = 3 \\times 9.8 \\times 2 = 58.8\\) J."
    ]
   }
  ],
  "terms": [
   "work",
   "joule",
   "kinetic energy",
   "potential energy",
   "work done against friction"
  ],
  "examiner": [
   "distance in the direction of the force",
   "vertical height for PE",
   "μR found from resolving",
   "units J"
  ],
  "mistake": "Using the distance along a slope for the potential energy, and using the whole force when it acts at an angle.",
  "questions": [
   {
    "q": "A 4 kg box is pulled 12 m across a rough horizontal floor by a horizontal force of 30 N. The coefficient of friction is 0.25. Find the work done by the force, the work done against friction, and the speed of the box if it started from rest.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(30 \\times 12 = 360\\) J",
     "M1: \\(F = 0.25 \\times 4g = 9.8\\) N",
     "A1: \\(9.8 \\times 12 = 117.6\\) J",
     "M1: \\(\\frac{1}{2}(4)v^2 = 360 - 117.6\\)",
     "A1: \\(v = 11.0\\) m s⁻¹"
    ],
    "ans": "360 J; 117.6 J; 11.0 m s⁻¹",
    "check": {
     "v": [
      360,
      117.6,
      11.009087155618309
     ],
     "tol": 0.003,
     "hint": "work by the force, work against friction, then the speed"
    },
    "worked": [
     "Work by the force \\(= 360\\) J.",
     "\\(R = 4g\\), so friction \\(= 0.25 \\times 39.2 = 9.8\\) N; work against it \\(= 117.6\\) J.",
     "Gain in KE \\(= 242.4\\) J \\(= 2v^2\\), so \\(v = 11.0\\) m s⁻¹."
    ]
   },
   {
    "q": "A 2 kg ball falls 5 m and its speed increases from 3 m s⁻¹ to 7 m s⁻¹. Find the gain in kinetic energy, the loss in potential energy, and the work done against air resistance.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "B1: \\(\\frac{1}{2}(2)(49 - 9) = 40\\) J",
     "B1: \\(2 \\times 9.8 \\times 5 = 98\\) J",
     "A1: \\(98 - 40 = 58\\) J"
    ],
    "ans": "40 J; 98 J; 58 J",
    "check": {
     "v": [
      40,
      98,
      58
     ],
     "hint": "KE gain, PE loss, then work against resistance"
    },
    "worked": [
     "KE gain \\(= \\frac{1}{2}(2)(7^2 - 3^2) = 40\\) J.",
     "PE loss \\(= 98\\) J.",
     "The difference was used against air resistance: 58 J."
    ]
   }
  ]
 },
 "ma-m2-wen.1": {
  "title": "The work-energy principle",
  "notes": [
   "Work-energy principle: the change in total mechanical energy (KE + PE) equals the work done by forces other than gravity (driving forces add energy; friction and resistances remove it).",
   "Written out: initial KE + initial PE + work done by driving forces = final KE + final PE + work done against resistances.",
   "If no forces other than gravity do work (smooth surfaces, no resistance), mechanical energy is conserved.",
   "On a slope of angle α, the normal reaction is \\(mg\\cos\\alpha\\), so friction is \\(\\mu mg\\cos\\alpha\\); the height gained over a distance d is \\(d\\sin\\alpha\\).",
   "Questions often say 'use the work-energy principle': then suvat working won't earn the method marks."
  ],
  "examples": [
   {
    "q": "A 2 kg particle slides from rest down a smooth slope, dropping 5 m vertically. Find its speed.",
    "steps": [
     "PE lost = KE gained: \\(2(9.8)(5) = \\frac{1}{2}(2)v^2\\).",
     "\\(v^2 = 98\\), \\(v = 9.90\\) m s⁻¹."
    ]
   }
  ],
  "terms": [
   "work-energy principle",
   "conservation of mechanical energy",
   "resistance",
   "inclined plane"
  ],
  "examiner": [
   "every energy term present",
   "friction from R on the slope",
   "height = distance × sin α",
   "named principle used"
  ],
  "mistake": "Leaving out a term (often the PE change on a slope), and using \\(\\mu mg\\) for friction on a slope.",
  "questions": [
   {
    "q": "A 20 kg sledge is projected up a rough slope inclined at α to the horizontal, where \\(\\tan\\alpha = \\frac{3}{4}\\), with speed 10 m s⁻¹. The coefficient of friction is 0.2. Use the work-energy principle to find how far up the slope it travels before coming to rest.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(R = 20g\\cos\\alpha = 156.8\\) N",
     "B1: friction \\(= 31.36\\) N",
     "M1: \\(\\frac{1}{2}(20)(10^2) = 20g(d\\sin\\alpha) + 31.36d\\)",
     "A1: \\(1000 = 148.96d\\)",
     "A1: \\(d = 6.71\\) m"
    ],
    "ans": "6.71 m",
    "check": {
     "v": [
      6.713211600429645
     ],
     "tol": 0.003,
     "hint": "the distance in metres"
    },
    "worked": [
     "\\(\\sin\\alpha = 0.6\\), \\(\\cos\\alpha = 0.8\\). \\(R = 156.8\\) N, so friction \\(= 31.36\\) N.",
     "KE lost = PE gained + work against friction: \\(1000 = 117.6d + 31.36d\\).",
     "\\(d = \\frac{1000}{148.96} = 6.71\\) m."
    ]
   },
   {
    "q": "Explain why the sledge then slides back down, and find its speed when it returns to its starting point.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: component of weight 117.6 N > maximum friction 31.36 N (or \\(\\tan\\alpha > \\mu\\))",
     "M1: \\(\\frac{1}{2}(20)v^2 = 117.6d - 31.36d\\)",
     "A1: \\(10v^2 = 86.24 \\times 6.713\\)",
     "A1: \\(v = 7.61\\) m s⁻¹"
    ],
    "ans": "It slides back (0.75 > 0.2); 7.61 m s⁻¹",
    "check": {
     "v": [
      7.608859102526821
     ],
     "tol": 0.003,
     "hint": "the speed"
    },
    "worked": [
     "Down the slope, the weight component 117.6 N beats the greatest friction 31.36 N, so it can't stay at rest.",
     "PE lost − work against friction = KE gained: \\((117.6 - 31.36) \\times 6.713 = 10v^2\\).",
     "\\(v^2 = 57.9\\), \\(v = 7.61\\) m s⁻¹."
    ]
   }
  ]
 },
 "ma-m2-wen.2": {
  "title": "Power, driving force and maximum speed",
  "notes": [
   "Power is the rate of doing work, in watts (W): \\(P = Fv\\), where F is the driving force and v the speed. 1 kW = 1000 W.",
   "So the driving force at speed v is \\(F = \\dfrac{P}{v}\\). Then use \\(F - \\text{resistances} = ma\\).",
   "Maximum (steady) speed: the acceleration is 0, so the driving force equals the total resistance (including \\(mg\\sin\\alpha\\) up a slope).",
   "Going down a slope, the weight component helps: subtract it from the resistance.",
   "Power can also be found as work done ÷ time."
  ],
  "examples": [
   {
    "q": "An engine works at 12 kW while a car moves at 15 m s⁻¹. Find the driving force.",
    "steps": [
     "\\(F = \\frac{12000}{15} = 800\\) N."
    ]
   }
  ],
  "terms": [
   "power",
   "watt",
   "driving force",
   "tractive force",
   "maximum speed"
  ],
  "examiner": [
   "P = Fv used for the force",
   "kW converted to W",
   "a = 0 at maximum speed",
   "slope component included"
  ],
  "mistake": "Treating the power as a force, and forgetting to convert kW to W.",
  "questions": [
   {
    "q": "A car of mass 1200 kg has an engine working at a constant 30 kW. Resistance to motion is a constant 600 N. On a level road, find the maximum speed and the acceleration when the speed is 20 m s⁻¹.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{30000}{v} = 600\\)",
     "A1: 50 m s⁻¹",
     "M1: \\(\\frac{30000}{20} - 600 = 1200a\\)",
     "A1: \\(a = 0.75\\) m s⁻²"
    ],
    "ans": "50 m s⁻¹; 0.75 m s⁻²",
    "check": {
     "v": [
      50,
      0.75
     ],
     "hint": "the maximum speed, then the acceleration"
    },
    "worked": [
     "At maximum speed the driving force equals the resistance: \\(\\frac{30000}{v} = 600\\), \\(v = 50\\) m s⁻¹.",
     "At 20 m s⁻¹: \\(F = 1500\\) N, so \\(1500 - 600 = 1200a\\), \\(a = 0.75\\) m s⁻²."
    ]
   },
   {
    "q": "The same car now drives up a hill inclined at α, where \\(\\sin\\alpha = \\frac{1}{20}\\), with the same resistance. Find its maximum speed at 30 kW, and the power needed to move at 15 m s⁻¹ while accelerating at 0.5 m s⁻².",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: weight component \\(1200g \\times \\frac{1}{20} = 588\\) N",
     "M1: \\(\\frac{30000}{v} = 600 + 588\\)",
     "A1: 25.3 m s⁻¹",
     "M1: \\(F = 600 + 588 + 1200(0.5) = 1788\\) N",
     "A1: \\(P = 1788 \\times 15 = 26820\\) W, which is 26.8 kW"
    ],
    "ans": "25.3 m s⁻¹; 26.8 kW",
    "check": {
     "v": [
      25.252525252525253,
      26.82
     ],
     "tol": 0.003,
     "hint": "the maximum speed, then the power in kW"
    },
    "worked": [
     "Weight component down the slope \\(= 588\\) N, so the total resistance is 1188 N.",
     "Maximum speed \\(= \\frac{30000}{1188} = 25.3\\) m s⁻¹.",
     "\\(F - 1188 = 1200 \\times 0.5\\), so \\(F = 1788\\) N.",
     "\\(P = 1788 \\times 15 = 26820\\) W \\(= 26.8\\) kW."
    ]
   }
  ]
 },
 "ma-m2-col.0": {
  "title": "Impulse and momentum as vectors",
  "notes": [
   "Momentum is \\(m\\mathbf{v}\\), a vector. Impulse \\(\\mathbf{I} = m\\mathbf{v} - m\\mathbf{u}\\), the change in momentum (N s).",
   "Work with \\(\\mathbf{i}\\) and \\(\\mathbf{j}\\) components separately; the magnitude of an impulse is \\(\\sqrt{I_x^2 + I_y^2}\\).",
   "In a collision, momentum is conserved: the total momentum vector before equals the total after.",
   "Kinetic energy uses the speed: \\(\\frac{1}{2}m|\\mathbf{v}|^2\\). Find the speed from the components first.",
   "The angle between an impulse and a direction comes from its components, with a sketch to check the quadrant."
  ],
  "examples": [
   {
    "q": "A 0.5 kg ball's velocity changes from \\(4\\mathbf{i}\\) to \\((-2\\mathbf{i} + 3\\mathbf{j})\\) m s⁻¹. Find the impulse.",
    "steps": [
     "\\(\\mathbf{I} = 0.5[(-2\\mathbf{i} + 3\\mathbf{j}) - 4\\mathbf{i}] = -3\\mathbf{i} + 1.5\\mathbf{j}\\) N s."
    ]
   }
  ],
  "terms": [
   "momentum",
   "impulse",
   "vector",
   "conservation of momentum",
   "N s"
  ],
  "examiner": [
   "vector subtraction in the right order",
   "components kept separate",
   "KE from speed squared",
   "units N s"
  ],
  "mistake": "Finding the change in speed instead of the change in velocity vector.",
  "questions": [
   {
    "q": "A ball of mass 0.5 kg moving with velocity \\((6\\mathbf{i} - 2\\mathbf{j})\\) m s⁻¹ receives an impulse of \\((-4\\mathbf{i} + 5\\mathbf{j})\\) N s. Find its speed afterwards and the change in its kinetic energy.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(-4\\mathbf{i} + 5\\mathbf{j} = 0.5\\mathbf{v} - 0.5(6\\mathbf{i} - 2\\mathbf{j})\\)",
     "A1: \\(\\mathbf{v} = -2\\mathbf{i} + 8\\mathbf{j}\\)",
     "A1: speed \\(\\sqrt{68} = 8.25\\) m s⁻¹",
     "M1: \\(\\frac{1}{2}(0.5)(68 - 40)\\)",
     "A1: gain of 7 J"
    ],
    "ans": "8.25 m s⁻¹; KE increases by 7 J",
    "check": {
     "v": [
      8.246211251235321,
      7
     ],
     "tol": 0.003,
     "hint": "the speed, then the change in KE"
    },
    "worked": [
     "\\(0.5\\mathbf{v} = (3\\mathbf{i} - \\mathbf{j}) + (-4\\mathbf{i} + 5\\mathbf{j}) = -\\mathbf{i} + 4\\mathbf{j}\\), so \\(\\mathbf{v} = -2\\mathbf{i} + 8\\mathbf{j}\\).",
     "Speed \\(= \\sqrt{4 + 64} = 8.25\\) m s⁻¹.",
     "KE before \\(= \\frac{1}{2}(0.5)(40) = 10\\) J; after \\(= \\frac{1}{2}(0.5)(68) = 17\\) J: a gain of 7 J."
    ]
   },
   {
    "q": "A particle of mass 0.2 kg has its velocity changed from \\((3\\mathbf{i} + 4\\mathbf{j})\\) m s⁻¹ to \\((-\\mathbf{i} + 7\\mathbf{j})\\) m s⁻¹. Find the magnitude of the impulse and the angle it makes with \\(\\mathbf{i}\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(0.2[(-\\mathbf{i} + 7\\mathbf{j}) - (3\\mathbf{i} + 4\\mathbf{j})]\\)",
     "A1: \\(-0.8\\mathbf{i} + 0.6\\mathbf{j}\\)",
     "A1: magnitude 1 N s",
     "A1: \\(180° - 36.9° = 143.1°\\)"
    ],
    "ans": "1 N s at 143.1° to \\(\\mathbf{i}\\)",
    "check": {
     "v": [
      1,
      143.13010235415598
     ],
     "tol": 0.003,
     "hint": "the magnitude, then the angle in degrees"
    },
    "worked": [
     "\\(\\mathbf{I} = 0.2(-4\\mathbf{i} + 3\\mathbf{j}) = -0.8\\mathbf{i} + 0.6\\mathbf{j}\\).",
     "\\(|\\mathbf{I}| = \\sqrt{0.64 + 0.36} = 1\\) N s.",
     "It points up and to the left: angle with \\(\\mathbf{i}\\) \\(= 180° - \\arctan\\frac{0.6}{0.8} = 143.1°\\)."
    ]
   }
  ]
 },
 "ma-m2-col.1": {
  "title": "Newton's law of restitution and loss of energy",
  "notes": [
   "Newton's law of restitution (impact law): speed of separation = e × speed of approach, where \\(0 \\leq e \\leq 1\\) is the coefficient of restitution.",
   "e = 1: perfectly elastic (no KE lost). e = 0: the particles coalesce (move together).",
   "For a direct collision, use two equations: conservation of momentum and the impact law. Draw before and after diagrams with all velocities in the same positive direction.",
   "Kinetic energy is lost in a collision unless e = 1: loss = total KE before − total KE after.",
   "For a particle hitting a fixed wall at right angles: rebound speed = e × approach speed."
  ],
  "examples": [
   {
    "q": "A ball hits a wall at 8 m s⁻¹, e = 0.25. Find its rebound speed.",
    "steps": [
     "Rebound speed \\(= 0.25 \\times 8 = 2\\) m s⁻¹."
    ]
   }
  ],
  "terms": [
   "coefficient of restitution",
   "impact law",
   "speed of approach",
   "speed of separation",
   "elastic",
   "direct collision"
  ],
  "examiner": [
   "before and after diagram",
   "consistent signs",
   "two equations solved",
   "KE loss from totals"
  ],
  "mistake": "Mixing up signs for particles moving in opposite directions, and writing the impact law the wrong way round.",
  "questions": [
   {
    "q": "Particle P (2 kg) moving at 5 m s⁻¹ hits particle Q (3 kg) moving at 1 m s⁻¹ in the same direction. The coefficient of restitution is 0.5. Find their velocities after the collision and the kinetic energy lost.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(2(5) + 3(1) = 2v_P + 3v_Q\\)",
     "M1: \\(v_Q - v_P = 0.5(5 - 1)\\)",
     "A1: \\(v_P = 1.4\\) m s⁻¹",
     "A1: \\(v_Q = 3.4\\) m s⁻¹",
     "M1: KE before 26.5 J, after 19.3 J",
     "A1: 7.2 J lost"
    ],
    "ans": "P 1.4 m s⁻¹, Q 3.4 m s⁻¹; 7.2 J lost",
    "check": {
     "v": [
      1.4,
      3.4,
      7.2
     ],
     "tol": 0.003,
     "hint": "P's velocity, Q's velocity, then the KE lost"
    },
    "worked": [
     "Momentum: \\(13 = 2v_P + 3v_Q\\). Impact law: \\(v_Q - v_P = 2\\).",
     "\\(13 = 2v_P + 3v_P + 6\\), so \\(v_P = 1.4\\) and \\(v_Q = 3.4\\) m s⁻¹.",
     "KE before \\(= 25 + 1.5 = 26.5\\) J; after \\(= 1.96 + 17.34 = 19.3\\) J.",
     "Loss \\(= 7.2\\) J."
    ]
   },
   {
    "q": "Particle A (4 kg) moving at 6 m s⁻¹ and particle B (2 kg) moving at 4 m s⁻¹ approach each other head-on. After the collision A is at rest. Find B's speed after the collision and the coefficient of restitution.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(4(6) - 2(4) = 2v_B\\)",
     "A1: \\(v_B = 8\\) m s⁻¹",
     "M1: \\(8 - 0 = e(6 + 4)\\)",
     "A1: \\(e = 0.8\\)"
    ],
    "ans": "8 m s⁻¹; e = 0.8",
    "check": {
     "v": [
      8,
      0.8
     ],
     "hint": "B's speed, then e"
    },
    "worked": [
     "Take A's direction as positive. Momentum: \\(24 - 8 = 0 + 2v_B\\), so \\(v_B = 8\\) m s⁻¹.",
     "Approach speed \\(= 6 + 4 = 10\\); separation \\(= 8\\).",
     "\\(e = \\frac{8}{10} = 0.8\\)."
    ]
   }
  ]
 },
 "ma-m2-col.2": {
  "title": "Successive impacts",
  "notes": [
   "In a chain of collisions, solve one collision at a time, using the velocities after one as the velocities before the next.",
   "After a collision with a wall, a particle may come back and hit another particle again: check the directions and speeds.",
   "There is a further collision between two particles only if the one behind is moving faster in the same direction (or they move towards each other).",
   "Questions often ask you to show a condition on e for another collision: write the velocities in terms of e and form an inequality.",
   "Keep every velocity signed with one positive direction throughout."
  ],
  "examples": [
   {
    "q": "After collisions, A moves at 2 m s⁻¹ and B at 3 m s⁻¹, both to the right, with A behind B. Will they collide again?",
    "steps": [
     "A is behind and slower than B.",
     "So no further collision between them."
    ]
   }
  ],
  "terms": [
   "successive impacts",
   "further collision",
   "wall",
   "condition on e"
  ],
  "examiner": [
   "each collision set out separately",
   "velocities carried forward",
   "condition for a further collision justified",
   "inequality for e"
  ],
  "mistake": "Losing a sign between collisions, and claiming a further collision without comparing velocities.",
  "questions": [
   {
    "q": "Sphere A (1 kg) moving at 6 m s⁻¹ hits sphere B (2 kg) at rest; e = 0.5. B then hits a wall at right angles to its motion and rebounds; the coefficient of restitution with the wall is 0.4. B then hits A again. Find the speeds of A and B after the first collision, B's speed after the wall, and the speeds of A and B after the second collision.",
    "marks": 7,
    "kind": "method",
    "ms": [
     "M1: \\(6 = v_A + 2v_B\\) and \\(v_B - v_A = 3\\)",
     "A1: \\(v_A = 0\\), \\(v_B = 3\\) m s⁻¹",
     "B1: off the wall at \\(0.4 \\times 3 = 1.2\\) m s⁻¹",
     "M1: second collision: momentum \\(-2.4 = w_A + 2w_B\\)",
     "M1: \\(w_B - w_A = 0.5 \\times 1.2\\)",
     "A1: A moves at 1.2 m s⁻¹",
     "A1: B moves at 0.6 m s⁻¹, both away from the wall"
    ],
    "ans": "A 0, B 3; 1.2 m s⁻¹; A 1.2 m s⁻¹, B 0.6 m s⁻¹",
    "check": {
     "v": [
      0,
      3,
      1.2,
      1.2,
      0.6
     ],
     "hint": "A, B after the first collision, B after the wall, then A and B"
    },
    "worked": [
     "First collision: \\(6 = v_A + 2v_B\\), \\(v_B - v_A = 3\\). So \\(v_A = 0\\), \\(v_B = 3\\) m s⁻¹.",
     "Wall: B rebounds at \\(0.4 \\times 3 = 1.2\\) m s⁻¹ back towards A, which is at rest.",
     "Take 'away from the wall' as positive. Momentum: \\(2(1.2) = w_A + 2w_B\\). Impact law: \\(w_A - w_B = 0.5 \\times 1.2 = 0.6\\).",
     "\\(2.4 = 3w_B + 0.6\\), so \\(w_B = 0.6\\) and \\(w_A = 1.2\\) m s⁻¹, both moving away from the wall."
    ]
   },
   {
    "q": "Three particles A, B and C, of masses 3m, 2m and m, lie in a straight line. A moves at 10 m s⁻¹ towards B, which is at rest; C is at rest beyond B. The coefficient of restitution for every collision is 0.5. Find the velocities after A hits B, and after B hits C, and decide whether there are further collisions.",
    "marks": 7,
    "kind": "method",
    "ms": [
     "M1: \\(30 = 3v_A + 2v_B\\), \\(v_B - v_A = 5\\)",
     "A1: \\(v_A = 4\\), \\(v_B = 9\\) m s⁻¹",
     "M1: \\(18 = 2w_B + w_C\\), \\(w_C - w_B = 4.5\\)",
     "A1: \\(w_B = 4.5\\)",
     "A1: \\(w_C = 9\\) m s⁻¹",
     "M1: compares A (4) with B (4.5), and B with C",
     "A1: no further collisions"
    ],
    "ans": "After A–B: A 4, B 9. After B–C: B 4.5, C 9. No further collisions",
    "check": {
     "v": [
      4,
      9,
      4.5,
      9
     ],
     "hint": "A and B after the first collision, then B and C after the second"
    },
    "worked": [
     "A hits B: \\(3(10) = 3v_A + 2v_B\\) and \\(v_B - v_A = 5\\): \\(30 = 5v_A + 10\\), so \\(v_A = 4\\), \\(v_B = 9\\).",
     "B hits C: \\(2(9) = 2w_B + w_C\\) and \\(w_C - w_B = 4.5\\): \\(18 = 3w_B + 4.5\\), so \\(w_B = 4.5\\), \\(w_C = 9\\).",
     "A (4) is slower than B (4.5), and B (4.5) is slower than C (9), all in the same direction.",
     "So there are no further collisions."
    ]
   }
  ]
 },
 "ma-m2-sta.0": {
  "title": "Moments and equilibrium of rigid bodies",
  "notes": [
   "The moment of a force about a point = force × perpendicular distance from the point to its line of action. For a force at an angle, use the component perpendicular to the rod, or the perpendicular distance.",
   "For a rigid body in equilibrium: the resultant force is zero (resolve in two directions) and the total moment about any point is zero.",
   "Take moments about a point where an unknown force acts (such as a hinge) to remove it from the equation.",
   "A hinge or pivot can exert a force in any direction: give it horizontal and vertical components, then combine them for the magnitude and direction.",
   "A uniform rod's weight acts at its midpoint."
  ],
  "examples": [
   {
    "q": "A 10 N force acts at the end of a 2 m rod, at 30° to the rod. Find its moment about the other end.",
    "steps": [
     "Perpendicular component \\(= 10\\sin 30° = 5\\) N.",
     "Moment \\(= 5 \\times 2 = 10\\) N m."
    ]
   }
  ],
  "terms": [
   "moment",
   "perpendicular distance",
   "rigid body",
   "hinge",
   "reaction",
   "equilibrium"
  ],
  "examiner": [
   "moments about a sensible point",
   "perpendicular components",
   "resolving in two directions",
   "reaction magnitude and direction"
  ],
  "mistake": "Multiplying the whole force by the length of the rod when it isn't perpendicular, and forgetting the hinge can push sideways.",
  "questions": [
   {
    "q": "A uniform rod AB, of length 4 m and mass 6 kg, is hinged at A to a vertical wall. It is held horizontal by a light string joining B to a point C on the wall 3 m above A. Find the tension in the string and the magnitude and direction of the force from the hinge.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: angle between string and rod has \\(\\sin = \\frac{3}{5}\\)",
     "M1: moments about A: \\(T \\times \\frac{3}{5} \\times 4 = 6g \\times 2\\)",
     "A1: \\(T = 49\\) N",
     "M1: hinge components: \\(X = T \\times \\frac{4}{5} = 39.2\\), \\(Y = 6g - T \\times \\frac{3}{5} = 29.4\\)",
     "A1: magnitude 49 N",
     "A1: at 36.9° above the horizontal"
    ],
    "ans": "T = 49 N; hinge force 49 N at 36.9° to the horizontal",
    "check": {
     "v": [
      49,
      49,
      36.86989764584402
     ],
     "tol": 0.003,
     "hint": "the tension, the hinge force, then its angle"
    },
    "worked": [
     "BC is 5 m, so the angle between the string and the rod has \\(\\sin = \\frac{3}{5}\\), \\(\\cos = \\frac{4}{5}\\).",
     "Moments about A: \\(\\frac{3}{5}T \\times 4 = 58.8 \\times 2\\), so \\(T = 49\\) N.",
     "Horizontally: \\(X = 0.8 \\times 49 = 39.2\\) N. Vertically: \\(Y = 58.8 - 0.6 \\times 49 = 29.4\\) N.",
     "Magnitude \\(= \\sqrt{39.2^2 + 29.4^2} = 49\\) N, at \\(\\arctan\\frac{29.4}{39.2} = 36.9°\\) above the horizontal."
    ]
   },
   {
    "q": "A uniform rod AB, of length 3 m and mass 4 kg, rests with A on rough horizontal ground. It is held at 40° to the horizontal by a force P at B, perpendicular to the rod. Find P and the least possible coefficient of friction.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: moments about A: \\(3P = 4g \\times 1.5\\cos 40°\\)",
     "A1: \\(P = 15.0\\) N",
     "M1: horizontally \\(F = P\\sin 40°\\)",
     "M1: vertically \\(R = 4g - P\\cos 40°\\)",
     "M1: \\(\\mu \\geq \\frac{F}{R}\\)",
     "A1: \\(\\mu \\geq 0.348\\)"
    ],
    "ans": "P = 15.0 N; μ ≥ 0.348",
    "check": {
     "v": [
      15.01447108513197,
      0.3484377794832627
     ],
     "tol": 0.003,
     "hint": "P, then the least μ"
    },
    "worked": [
     "Moments about A: \\(P \\times 3 = 39.2 \\times 1.5\\cos 40°\\), so \\(P = 15.0\\) N.",
     "P is perpendicular to the rod: it has horizontal part \\(P\\sin 40° = 9.65\\) N (towards A) and vertical part \\(P\\cos 40° = 11.5\\) N.",
     "\\(F = 9.65\\) N; \\(R = 39.2 - 11.5 = 27.7\\) N.",
     "\\(\\mu \\geq \\frac{9.65}{27.7} = 0.348\\)."
    ]
   }
  ]
 },
 "ma-m2-sta.1": {
  "title": "Ladders and rods against walls",
  "notes": [
   "A ladder against a wall: weight at the midpoint (if uniform), normal reactions from the ground and the wall, and friction where the surface is rough.",
   "Smooth wall: the reaction is horizontal (no friction). Rough ground: friction acts horizontally towards the wall if the foot tends to slip away.",
   "Limiting equilibrium (about to slip): \\(F = \\mu R\\) at every rough contact.",
   "Take moments about the foot: it removes two unknowns (the ground's reaction and friction).",
   "A person climbing increases the moment; find how far up they can go before \\(F = \\mu R\\)."
  ],
  "examples": [
   {
    "q": "A ladder rests against a smooth wall on rough ground. Which way does the friction at the ground act?",
    "steps": [
     "The foot tends to slide away from the wall.",
     "Friction opposes this, so it acts towards the wall."
    ]
   }
  ],
  "terms": [
   "ladder",
   "smooth wall",
   "rough ground",
   "limiting equilibrium",
   "normal reaction",
   "friction"
  ],
  "examiner": [
   "all forces on a clear diagram",
   "moments about the foot",
   "F = μR only when limiting",
   "distances along the ladder resolved"
  ],
  "mistake": "Putting friction on a smooth wall, and using the length along the ladder where the perpendicular distance is needed.",
  "questions": [
   {
    "q": "A uniform ladder, 6 m long with mass 20 kg, rests against a smooth vertical wall with its foot on rough horizontal ground (μ = 0.4). The ladder is about to slip when it makes an angle θ with the ground. Find tan θ.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(R = 20g\\)",
     "B1: \\(F = 0.4R = 8g\\), and \\(S = F\\)",
     "M1: moments about the foot: \\(S \\times 6\\sin\\theta = 20g \\times 3\\cos\\theta\\)",
     "M1: substitutes \\(S = 8g\\)",
     "A1: \\(\\tan\\theta = 1.25\\)"
    ],
    "ans": "\\(\\tan\\theta = 1.25\\) (θ = 51.3°)",
    "check": {
     "v": [
      1.25
     ],
     "hint": "tan θ"
    },
    "worked": [
     "Vertically \\(R = 20g\\). Limiting: \\(F = 0.4 \\times 20g = 8g\\). Horizontally the wall's reaction \\(S = F = 8g\\).",
     "Moments about the foot: \\(S \\times 6\\sin\\theta = 20g \\times 3\\cos\\theta\\).",
     "\\(48g\\sin\\theta = 60g\\cos\\theta\\), so \\(\\tan\\theta = 1.25\\)."
    ]
   },
   {
    "q": "A uniform ladder, 5 m long with mass 15 kg, rests against a smooth vertical wall at an angle θ to rough horizontal ground, where \\(\\tan\\theta = \\frac{4}{3}\\). The coefficient of friction is 0.3. A man of mass 75 kg climbs the ladder. How far up the ladder can he go before it slips?",
    "marks": 6,
    "kind": "method",
    "ms": [
     "B1: \\(R = 90g\\)",
     "B1: \\(F_{\\max} = 27g\\)",
     "M1: moments about the foot: \\(S \\times 5\\sin\\theta = 15g \\times 2.5\\cos\\theta + 75g \\times x\\cos\\theta\\)",
     "M1: \\(S = F = 27g\\) at slipping",
     "A1: \\(108 = 22.5 + 45x\\)",
     "A1: \\(x = 1.9\\) m"
    ],
    "ans": "1.9 m up the ladder",
    "check": {
     "v": [
      1.9
     ],
     "hint": "the distance up the ladder in metres"
    },
    "worked": [
     "\\(\\sin\\theta = 0.8\\), \\(\\cos\\theta = 0.6\\). Vertically \\(R = 90g\\), so the greatest friction is \\(27g\\).",
     "Moments about the foot: \\(S(5)(0.8) = 15g(2.5)(0.6) + 75g(x)(0.6)\\).",
     "About to slip: \\(S = F = 27g\\). So \\(108g = 22.5g + 45gx\\).",
     "\\(x = 1.9\\) m."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "ma-m2-kin.0": [
  "In projectile motion (no air resistance), which stays constant?",
  [
   "The horizontal component of velocity",
   "The vertical component of velocity",
   "The speed",
   "The direction of motion"
  ],
  0,
  "No horizontal force acts, so the horizontal velocity never changes. Gravity changes the vertical part, and so the speed and direction."
 ],
 "ma-m2-kin.1": [
  "\\(a = 6t\\). Which method finds v?",
  [
   "Integrate a with respect to t",
   "Use v = u + at",
   "Differentiate a with respect to t",
   "Multiply a by t"
  ],
  0,
  "The acceleration varies with t, so suvat can't be used: \\(v = \\int a\\,dt = 3t^2 + c\\)."
 ],
 "ma-m2-kin.2": [
  "\\(\\mathbf{v} = (t - 2)\\mathbf{i} + 5\\mathbf{j}\\). When is the particle moving parallel to \\(\\mathbf{j}\\)?",
  [
   "t = 2",
   "t = 0",
   "t = 5",
   "Never"
  ],
  0,
  "Parallel to \\(\\mathbf{j}\\) means no \\(\\mathbf{i}\\) component: \\(t - 2 = 0\\)."
 ],
 "ma-m2-com.0": [
  "Masses m and 3m are at x = 0 and x = 4. Where is the centre of mass?",
  [
   "x = 3",
   "x = 2",
   "x = 1",
   "x = 4/3"
  ],
  0,
  "\\(\\bar{x} = \\frac{3m \\times 4}{4m} = 3\\): nearer the heavier mass."
 ],
 "ma-m2-com.1": [
  "How do you treat a hole cut from a uniform lamina?",
  [
   "As a part with negative area (mass)",
   "Ignore it",
   "As a part with double area",
   "Add it like any other part"
  ],
  0,
  "The remaining lamina is the whole shape minus the hole, so the hole's moment is subtracted."
 ],
 "ma-m2-com.2": [
  "A lamina hangs freely from a point P. Where is its centre of mass?",
  [
   "Vertically below P",
   "Level with P",
   "Vertically above P",
   "Anywhere: it depends on the shape"
  ],
  0,
  "In equilibrium the weight's line of action must pass through P, so G is directly below it."
 ],
 "ma-m2-wen.0": [
  "A 5 kg box is pushed 10 m up a slope that rises 1 m for every 4 m along it. What is its gain in potential energy?",
  [
   "122.5 J",
   "490 J",
   "49 J",
   "1960 J"
  ],
  0,
  "The height gained is \\(10 \\times \\frac{1}{4} = 2.5\\) m, so \\(mgh = 5 \\times 9.8 \\times 2.5 = 122.5\\) J."
 ],
 "ma-m2-wen.1": [
  "A particle slides down a rough slope. Which statement is true?",
  [
   "The loss in PE equals the gain in KE plus the work done against friction",
   "Mechanical energy is conserved",
   "The gain in KE equals the loss in PE",
   "Friction adds energy"
  ],
  0,
  "Friction removes energy, so not all the PE lost becomes KE."
 ],
 "ma-m2-wen.2": [
  "A vehicle moves at its maximum speed on a level road. What is true?",
  [
   "The driving force equals the resistance",
   "The driving force is zero",
   "The power is zero",
   "The acceleration is at its greatest"
  ],
  0,
  "At the maximum speed the acceleration is zero, so the forces balance."
 ],
 "ma-m2-col.0": [
  "What is impulse equal to?",
  [
   "The change in momentum",
   "Mass × velocity after",
   "Force ÷ time",
   "The change in speed"
  ],
  0,
  "\\(\\mathbf{I} = m\\mathbf{v} - m\\mathbf{u}\\), the change in the momentum vector."
 ],
 "ma-m2-col.1": [
  "Two particles coalesce in a collision. What is e?",
  [
   "0",
   "1",
   "0.5",
   "It can't be found"
  ],
  0,
  "They move together afterwards, so the speed of separation is 0, and e = 0."
 ],
 "ma-m2-col.2": [
  "A moves at 3 m s⁻¹ behind B, which moves at 5 m s⁻¹ in the same direction. Will A catch B?",
  [
   "No: A is slower",
   "Yes: A is behind",
   "Yes, if e < 1",
   "Only if their masses are equal"
  ],
  0,
  "A can only reach B if it is moving faster in the same direction."
 ],
 "ma-m2-sta.0": [
  "Why take moments about a hinge?",
  [
   "The unknown hinge force has no moment about it",
   "The hinge force is always zero",
   "It gives the largest moments",
   "The weight acts there"
  ],
  0,
  "A force through a point has zero moment about it, so the unknown hinge reaction drops out."
 ],
 "ma-m2-sta.1": [
  "A ladder rests against a smooth wall. Which force does the wall exert?",
  [
   "A horizontal normal reaction only",
   "A vertical friction force only",
   "A reaction and friction",
   "No force"
  ],
  0,
  "A smooth surface gives no friction, so the wall only pushes at right angles to itself."
 ]
});
