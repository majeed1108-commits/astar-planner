/* LESSONS: Mathematics M1. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ma-m1-mod.0": {
  "title": "Modelling in mechanics",
  "notes": [
   "Mechanics replaces a real situation with a simpler model, solves the model, then checks the answer against reality. Every model rests on assumptions, and exam questions ask you to state or criticise them.",
   "Particle: the object's size is ignored, so it doesn't rotate and all forces act at one point. Rod: a long thin object that does not bend. Lamina: a flat object with no thickness.",
   "Light (string, rod, pulley): its mass is ignored, so the tension is the same all the way along. Inextensible string: it doesn't stretch, so connected particles have the same speed and acceleration.",
   "Smooth surface or pulley: no friction. Rough: friction acts. Air resistance is often ignored; say what effect ignoring it has.",
   "Use \\(g = 9.8\\) m s⁻² unless told otherwise. Because 9.8 is given to 2 significant figures, answers that use it should be given to 2 or 3 significant figures.",
   "Weight is a force: \\(W = mg\\) newtons. Mass is in kilograms."
  ],
  "examples": [
   {
    "q": "A child on a sledge is pulled across snow by a rope. State two modelling assumptions and what each means.",
    "steps": [
     "Child and sledge as a particle: their size is ignored, so all forces act at one point.",
     "The rope is light and inextensible: its mass is ignored and it doesn't stretch, so the tension is the same throughout and the sledge moves with the rope."
    ]
   }
  ],
  "terms": [
   "particle",
   "light",
   "inextensible",
   "smooth",
   "rough",
   "rod",
   "model"
  ],
  "examiner": [
   "assumption stated in context",
   "effect of the assumption explained",
   "g = 9.8 used",
   "answers to 2 or 3 s.f."
  ],
  "mistake": "Listing assumptions without saying what they mean for this problem, and giving answers to 4 or more significant figures after using \\(g = 9.8\\).",
  "questions": [
   {
    "q": "A box is pulled along a floor by a string that passes over a fixed pulley. Explain what is meant by modelling (a) the box as a particle, (b) the string as light and inextensible, and (c) the pulley as smooth.",
    "marks": 3,
    "kind": "proof",
    "ms": [
     "B1: particle: the box's dimensions are ignored and all forces act at a single point",
     "B1: light and inextensible: the string has no mass so the tension is the same throughout, and it does not stretch so everything connected has the same acceleration",
     "B1: smooth pulley: no friction, so the tension is the same on both sides"
    ],
    "ans": "Size ignored; no mass and no stretch, so same tension and acceleration; no friction at the pulley",
    "worked": [
     "(a) The box is treated as a point: its size is ignored and all the forces act at one point, so it cannot rotate.",
     "(b) Light: the string's mass is ignored, so the tension is the same along it. Inextensible: it doesn't stretch, so the box and anything on the other end have the same acceleration.",
     "(c) Smooth: there is no friction at the pulley, so the tension is the same either side of it."
    ]
   },
   {
    "q": "A ball of mass 0.5 kg, modelled as a particle, is dropped from rest 20 m above the ground. Ignoring air resistance, find the speed at which it hits the ground, and say how a more realistic model would change this answer.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(v^2 = u^2 + 2as\\) with \\(u = 0\\), \\(a = 9.8\\), \\(s = 20\\)",
     "A1: \\(v = 19.8\\) m s⁻¹ (or 20)",
     "B1: with air resistance, the speed would be less"
    ],
    "ans": "19.8 m s⁻¹; less with air resistance",
    "check": {
     "v": [
      19.79898987322333
     ],
     "tol": 0.003,
     "hint": "the speed in m/s"
    },
    "worked": [
     "\\(v^2 = 0 + 2 \\times 9.8 \\times 20 = 392\\), so \\(v = 19.8\\) m s⁻¹.",
     "The mass doesn't matter in this model. In reality, air resistance acts upwards, so the ball would land more slowly."
    ]
   }
  ]
 },
 "ma-m1-vec.0": {
  "title": "Vectors: magnitude, direction and resultants",
  "notes": [
   "A vector has size and direction. In mechanics, \\(\\mathbf{i}\\) is usually east (or horizontal) and \\(\\mathbf{j}\\) north (or vertical).",
   "Magnitude of \\(a\\mathbf{i} + b\\mathbf{j}\\) is \\(\\sqrt{a^2 + b^2}\\). For a velocity this is the speed.",
   "Direction: the angle with \\(\\mathbf{i}\\) is \\(\\arctan\\frac{b}{a}\\), adjusted for the quadrant. Draw a sketch to see which angle the question wants.",
   "A bearing is measured clockwise from north, as three figures. For \\(a\\mathbf{i} + b\\mathbf{j}\\) with \\(\\mathbf{j}\\) north, the bearing comes from the angle with \\(\\mathbf{j}\\).",
   "The resultant of several forces is their vector sum: add the \\(\\mathbf{i}\\) parts and the \\(\\mathbf{j}\\) parts separately.",
   "Two vectors are parallel if one is a multiple of the other: \\(\\mathbf{F}\\) is parallel to \\(2\\mathbf{i} - \\mathbf{j}\\) if \\(\\mathbf{F} = k(2\\mathbf{i} - \\mathbf{j})\\)."
  ],
  "examples": [
   {
    "q": "A particle moves with velocity \\((3\\mathbf{i} + 4\\mathbf{j})\\) m s⁻¹. Find its speed and the angle its direction makes with \\(\\mathbf{i}\\).",
    "steps": [
     "Speed \\(= \\sqrt{3^2 + 4^2} = 5\\) m s⁻¹.",
     "Angle \\(= \\arctan\\frac{4}{3} = 53.1°\\) above \\(\\mathbf{i}\\)."
    ]
   }
  ],
  "terms": [
   "vector",
   "magnitude",
   "resultant",
   "bearing",
   "parallel",
   "component"
  ],
  "examiner": [
   "components added separately",
   "magnitude by Pythagoras",
   "sketch to choose the angle",
   "bearing as a three-figure angle from north"
  ],
  "mistake": "Giving the angle with the wrong axis (or the wrong quadrant) because there was no sketch, and adding magnitudes instead of components.",
  "questions": [
   {
    "q": "Two forces \\((2\\mathbf{i} - 5\\mathbf{j})\\) N and \\((4\\mathbf{i} + 13\\mathbf{j})\\) N act on a particle. Find the magnitude of the resultant force and the angle it makes with \\(\\mathbf{i}\\).",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: adds the forces",
     "A1: \\(6\\mathbf{i} + 8\\mathbf{j}\\)",
     "A1: magnitude 10 N",
     "A1: \\(53.1°\\)"
    ],
    "ans": "10 N at \\(53.1°\\) to \\(\\mathbf{i}\\)",
    "check": {
     "v": [
      10,
      53.13010235415598
     ],
     "tol": 0.002,
     "hint": "the magnitude, then the angle in degrees"
    },
    "worked": [
     "Resultant \\(= (2 + 4)\\mathbf{i} + (-5 + 13)\\mathbf{j} = 6\\mathbf{i} + 8\\mathbf{j}\\).",
     "Magnitude \\(= \\sqrt{36 + 64} = 10\\) N.",
     "Angle \\(= \\arctan\\frac{8}{6} = 53.1°\\) with \\(\\mathbf{i}\\)."
    ]
   },
   {
    "q": "A ship's velocity is \\((-5\\mathbf{i} + 12\\mathbf{j})\\) km h⁻¹, where \\(\\mathbf{i}\\) is east and \\(\\mathbf{j}\\) is north. Find its speed and the bearing on which it is moving.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: speed 13 km h⁻¹",
     "M1: \\(\\arctan\\frac{5}{12}\\) (angle west of north)",
     "A1: \\(22.6°\\)",
     "A1: bearing \\(337°\\)"
    ],
    "ans": "13 km h⁻¹ on a bearing of \\(337°\\)",
    "check": {
     "v": [
      13,
      337.38013505195954
     ],
     "tol": 0.002,
     "hint": "the speed, then the bearing in degrees"
    },
    "worked": [
     "Speed \\(= \\sqrt{25 + 144} = 13\\) km h⁻¹.",
     "The ship goes north and slightly west. The angle west of north is \\(\\arctan\\frac{5}{12} = 22.6°\\).",
     "Bearing \\(= 360° - 22.6° = 337.4° \\approx 337°\\)."
    ]
   }
  ]
 },
 "ma-m1-vec.1": {
  "title": "Position and velocity vectors",
  "notes": [
   "For constant velocity \\(\\mathbf{v}\\), the position at time t is \\(\\mathbf{r} = \\mathbf{r}_0 + \\mathbf{v}t\\), where \\(\\mathbf{r}_0\\) is the position at \\(t = 0\\).",
   "Velocity from two positions: \\(\\mathbf{v} = \\dfrac{\\mathbf{r}_2 - \\mathbf{r}_1}{\\text{time taken}}\\).",
   "Two particles collide if their position vectors are equal at the same time: set the \\(\\mathbf{i}\\) parts equal and the \\(\\mathbf{j}\\) parts equal, and check both give the same t.",
   "The vector from P to Q is \\(\\mathbf{r}_Q - \\mathbf{r}_P\\). Its magnitude is the distance between them.",
   "To find when a particle is due north (or east) of a point, make the \\(\\mathbf{i}\\) (or \\(\\mathbf{j}\\)) part of the vector between them zero."
  ],
  "examples": [
   {
    "q": "A particle starts at \\((2\\mathbf{i} + 3\\mathbf{j})\\) m and moves with constant velocity \\((4\\mathbf{i} - \\mathbf{j})\\) m s⁻¹. Find its position after 3 s.",
    "steps": [
     "\\(\\mathbf{r} = (2\\mathbf{i} + 3\\mathbf{j}) + 3(4\\mathbf{i} - \\mathbf{j})\\).",
     "\\(= 14\\mathbf{i}\\) m."
    ]
   }
  ],
  "terms": [
   "position vector",
   "velocity",
   "displacement",
   "constant velocity",
   "collision"
  ],
  "examiner": [
   "\\(\\mathbf{r} = \\mathbf{r}_0 + \\mathbf{v}t\\) written in full",
   "both components used for a collision",
   "vector between particles in the right order",
   "distance as a magnitude"
  ],
  "mistake": "Showing only one component is equal when testing for a collision, and subtracting position vectors the wrong way round.",
  "questions": [
   {
    "q": "At time \\(t = 0\\), particle P is at \\((3\\mathbf{i} - 2\\mathbf{j})\\) m and moves with constant velocity \\((2\\mathbf{i} + 5\\mathbf{j})\\) m s⁻¹. Particle Q is at \\((11\\mathbf{i} + 8\\mathbf{j})\\) m and moves with constant velocity \\(-2\\mathbf{i}\\) m s⁻¹. Show that P and Q collide, and find the time and the position vector of the collision.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\mathbf{r}_P = (3 + 2t)\\mathbf{i} + (-2 + 5t)\\mathbf{j}\\)",
     "M1: \\(\\mathbf{r}_Q = (11 - 2t)\\mathbf{i} + 8\\mathbf{j}\\)",
     "M1: equates \\(\\mathbf{i}\\) components: \\(t = 2\\)",
     "A1: \\(\\mathbf{j}\\) components at \\(t = 2\\): both 8, so they collide",
     "A1: \\((7\\mathbf{i} + 8\\mathbf{j})\\) m"
    ],
    "ans": "\\(t = 2\\) s at \\((7\\mathbf{i} + 8\\mathbf{j})\\) m",
    "check": {
     "v": [
      2,
      7,
      8
     ],
     "hint": "t, then the i and j components of the position"
    },
    "worked": [
     "\\(\\mathbf{i}\\): \\(3 + 2t = 11 - 2t\\), so \\(t = 2\\).",
     "\\(\\mathbf{j}\\) at \\(t = 2\\): P has \\(-2 + 10 = 8\\) and Q has 8. Both match, so they collide.",
     "Position: \\((3 + 4)\\mathbf{i} + 8\\mathbf{j} = 7\\mathbf{i} + 8\\mathbf{j}\\)."
    ]
   },
   {
    "q": "A particle moves with constant velocity from A, position vector \\((2\\mathbf{i} + \\mathbf{j})\\) m, to B, position vector \\((14\\mathbf{i} - 4\\mathbf{j})\\) m, in 2.5 s. Find its velocity and its speed.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\overrightarrow{AB} = 12\\mathbf{i} - 5\\mathbf{j}\\)",
     "A1: \\(\\mathbf{v} = (4.8\\mathbf{i} - 2\\mathbf{j})\\) m s⁻¹",
     "A1: speed 5.2 m s⁻¹"
    ],
    "ans": "\\((4.8\\mathbf{i} - 2\\mathbf{j})\\) m s⁻¹; 5.2 m s⁻¹",
    "check": {
     "v": [
      5.2
     ],
     "hint": "the speed"
    },
    "worked": [
     "Displacement \\(= (14 - 2)\\mathbf{i} + (-4 - 1)\\mathbf{j} = 12\\mathbf{i} - 5\\mathbf{j}\\), length 13 m.",
     "\\(\\mathbf{v} = \\frac{1}{2.5}(12\\mathbf{i} - 5\\mathbf{j}) = 4.8\\mathbf{i} - 2\\mathbf{j}\\).",
     "Speed \\(= \\frac{13}{2.5} = 5.2\\) m s⁻¹."
    ]
   }
  ]
 },
 "ma-m1-vec.2": {
  "title": "Forces and acceleration as vectors",
  "notes": [
   "Newton's second law works with vectors: \\(\\mathbf{F} = m\\mathbf{a}\\), where \\(\\mathbf{F}\\) is the resultant force.",
   "The acceleration is in the same direction as the resultant force.",
   "With constant acceleration, the vector suvat equations hold: \\(\\mathbf{v} = \\mathbf{u} + \\mathbf{a}t\\) and \\(\\mathbf{r} = \\mathbf{r}_0 + \\mathbf{u}t + \\frac{1}{2}\\mathbf{a}t^2\\).",
   "From a change of velocity: \\(\\mathbf{a} = \\dfrac{\\mathbf{v} - \\mathbf{u}}{t}\\), then \\(\\mathbf{F} = m\\mathbf{a}\\).",
   "If a force is parallel to a given vector, write it as a multiple of that vector and compare components."
  ],
  "examples": [
   {
    "q": "A force \\((6\\mathbf{i} - 8\\mathbf{j})\\) N acts on a particle of mass 2 kg. Find the acceleration and its magnitude.",
    "steps": [
     "\\(\\mathbf{a} = \\frac{1}{2}(6\\mathbf{i} - 8\\mathbf{j}) = 3\\mathbf{i} - 4\\mathbf{j}\\) m s⁻².",
     "\\(|\\mathbf{a}| = \\sqrt{9 + 16} = 5\\) m s⁻²."
    ]
   }
  ],
  "terms": [
   "resultant force",
   "acceleration",
   "Newton's second law",
   "vector equation"
  ],
  "examiner": [
   "resultant found first",
   "\\(\\mathbf{F} = m\\mathbf{a}\\) with vectors",
   "vector suvat used",
   "magnitude when speed is asked"
  ],
  "mistake": "Giving a vector when the question asks for speed (a magnitude), or using one force instead of the resultant.",
  "questions": [
   {
    "q": "Two forces \\((4\\mathbf{i} + 3\\mathbf{j})\\) N and \\((2\\mathbf{i} - 11\\mathbf{j})\\) N act on a particle of mass 2 kg, which starts from rest. Find the magnitude of its acceleration and its speed after 3 s.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: resultant \\(6\\mathbf{i} - 8\\mathbf{j}\\)",
     "M1: \\(\\mathbf{a} = \\frac{1}{2}\\mathbf{F}\\)",
     "A1: \\(|\\mathbf{a}| = 5\\) m s⁻²",
     "M1: \\(\\mathbf{v} = 3\\mathbf{a} = 9\\mathbf{i} - 12\\mathbf{j}\\)",
     "A1: speed 15 m s⁻¹"
    ],
    "ans": "5 m s⁻²; 15 m s⁻¹",
    "check": {
     "v": [
      5,
      15
     ],
     "hint": "|a|, then the speed after 3 s"
    },
    "worked": [
     "\\(\\mathbf{F} = 6\\mathbf{i} - 8\\mathbf{j}\\), so \\(\\mathbf{a} = 3\\mathbf{i} - 4\\mathbf{j}\\) and \\(|\\mathbf{a}| = 5\\) m s⁻².",
     "\\(\\mathbf{v} = \\mathbf{0} + 3(3\\mathbf{i} - 4\\mathbf{j}) = 9\\mathbf{i} - 12\\mathbf{j}\\).",
     "Speed \\(= \\sqrt{81 + 144} = 15\\) m s⁻¹."
    ]
   },
   {
    "q": "A particle of mass 0.5 kg moves under a constant force \\(\\mathbf{F}\\). Its velocity changes from \\((2\\mathbf{i} + 3\\mathbf{j})\\) m s⁻¹ to \\((8\\mathbf{i} - 5\\mathbf{j})\\) m s⁻¹ in 4 s. Find \\(\\mathbf{F}\\) and its magnitude.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\mathbf{a} = \\frac{(8\\mathbf{i} - 5\\mathbf{j}) - (2\\mathbf{i} + 3\\mathbf{j})}{4}\\)",
     "A1: \\(\\mathbf{a} = 1.5\\mathbf{i} - 2\\mathbf{j}\\)",
     "A1: \\(\\mathbf{F} = (0.75\\mathbf{i} - \\mathbf{j})\\) N",
     "A1: 1.25 N"
    ],
    "ans": "\\(\\mathbf{F} = (0.75\\mathbf{i} - \\mathbf{j})\\) N, magnitude 1.25 N",
    "check": {
     "v": [
      1.25
     ],
     "hint": "the magnitude of F"
    },
    "worked": [
     "\\(\\mathbf{a} = \\frac{6\\mathbf{i} - 8\\mathbf{j}}{4} = 1.5\\mathbf{i} - 2\\mathbf{j}\\).",
     "\\(\\mathbf{F} = 0.5\\mathbf{a} = 0.75\\mathbf{i} - \\mathbf{j}\\).",
     "\\(|\\mathbf{F}| = \\sqrt{0.5625 + 1} = 1.25\\) N."
    ]
   }
  ]
 },
 "ma-m1-kin.0": {
  "title": "Constant acceleration: the suvat equations",
  "notes": [
   "For motion in a straight line with constant acceleration: \\(v = u + at\\), \\(s = ut + \\frac{1}{2}at^2\\), \\(s = vt - \\frac{1}{2}at^2\\), \\(v^2 = u^2 + 2as\\) and \\(s = \\frac{1}{2}(u + v)t\\).",
   "List s, u, v, a and t, mark the three you know and the one you want, and pick the equation without the fifth.",
   "Choose a positive direction and stick to it. A deceleration is a negative acceleration.",
   "For a journey in stages, the final velocity of one stage is the initial velocity of the next. Work each stage separately.",
   "Units: metres, seconds, m s⁻¹ and m s⁻². Convert km h⁻¹ by dividing by 3.6."
  ],
  "examples": [
   {
    "q": "A car moving at 12 m s⁻¹ accelerates at 2 m s⁻² for 5 s. Find its final speed and the distance travelled.",
    "steps": [
     "\\(v = 12 + 2 \\times 5 = 22\\) m s⁻¹.",
     "\\(s = 12 \\times 5 + \\frac{1}{2} \\times 2 \\times 25 = 85\\) m."
    ]
   }
  ],
  "terms": [
   "displacement",
   "velocity",
   "acceleration",
   "deceleration",
   "uniform"
  ],
  "examiner": [
   "suvat values listed",
   "correct equation chosen",
   "sign convention stated",
   "units given"
  ],
  "mistake": "Using the speed from one stage as the acceleration in the next, and forgetting that deceleration means a is negative.",
  "questions": [
   {
    "q": "A cyclist passes point A at 4 m s⁻¹ and accelerates uniformly, passing point B 120 m further on at 14 m s⁻¹. Find the acceleration and the time taken from A to B.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(14^2 = 4^2 + 2a(120)\\)",
     "A1: \\(a = 0.75\\) m s⁻²",
     "M1: \\(14 = 4 + 0.75t\\) or \\(120 = \\frac{1}{2}(4 + 14)t\\)",
     "A1: \\(t = 13.3\\) s"
    ],
    "ans": "\\(0.75\\) m s⁻²; 13.3 s",
    "check": {
     "v": [
      0.75,
      13.333333333333334
     ],
     "tol": 0.003,
     "hint": "a, then t"
    },
    "worked": [
     "\\(196 = 16 + 240a\\), so \\(a = 0.75\\) m s⁻².",
     "\\(120 = \\frac{1}{2}(4 + 14)t = 9t\\), so \\(t = 13.3\\) s."
    ]
   },
   {
    "q": "A train starts from rest and accelerates uniformly at 0.5 m s⁻² for 40 s. It then travels at constant speed. Find the distance it travels in the first 60 s.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: speed after 40 s: \\(v = 0.5 \\times 40 = 20\\)",
     "M1: first stage \\(s = \\frac{1}{2} \\times 0.5 \\times 40^2 = 400\\)",
     "M1: second stage \\(20 \\times 20 = 400\\)",
     "A1: 800 m"
    ],
    "ans": "800 m",
    "check": {
     "v": [
      800
     ]
    },
    "worked": [
     "After 40 s: \\(v = 20\\) m s⁻¹ and \\(s = 400\\) m.",
     "The next 20 s at 20 m s⁻¹: 400 m.",
     "Total: 800 m."
    ]
   }
  ]
 },
 "ma-m1-kin.1": {
  "title": "Vertical motion under gravity",
  "notes": [
   "A particle moving freely under gravity has constant acceleration \\(g = 9.8\\) m s⁻² downwards.",
   "Choose up as positive (then \\(a = -9.8\\)) or down as positive (then \\(a = 9.8\\)), and keep it for the whole motion.",
   "At the highest point, the velocity is 0. The acceleration is still 9.8 m s⁻² downwards.",
   "If the particle is projected from above the ground, the displacement when it lands is negative (with up positive). Solve the quadratic for t and reject the negative root.",
   "For the time spent above a given height, find both times it is at that height and subtract."
  ],
  "examples": [
   {
    "q": "A ball is thrown vertically upwards at 14.7 m s⁻¹. Find its greatest height and the time to reach it.",
    "steps": [
     "At the top \\(v = 0\\): \\(0 = 14.7^2 - 2(9.8)s\\), so \\(s = 11.0\\) m (11.025).",
     "\\(0 = 14.7 - 9.8t\\), so \\(t = 1.5\\) s."
    ]
   }
  ],
  "terms": [
   "free fall",
   "projected vertically",
   "greatest height",
   "acceleration due to gravity"
  ],
  "examiner": [
   "consistent sign convention",
   "v = 0 at the top",
   "negative displacement below the start",
   "answers to 2 or 3 s.f."
  ],
  "mistake": "Using \\(s = +24.5\\) for a point 24.5 m below the start when up is positive, and saying the acceleration is 0 at the top.",
  "questions": [
   {
    "q": "A stone is projected vertically upwards at 19.6 m s⁻¹ from a point 24.5 m above the ground. Find the time it takes to reach the ground, and its speed as it hits the ground.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(-24.5 = 19.6t - 4.9t^2\\)",
     "M1: solves \\(t^2 - 4t - 5 = 0\\)",
     "A1: \\(t = 5\\) s",
     "M1: \\(v = 19.6 - 9.8 \\times 5\\)",
     "A1: 29.4 m s⁻¹"
    ],
    "ans": "5 s; 29.4 m s⁻¹",
    "check": {
     "v": [
      5,
      29.4
     ],
     "hint": "t, then the speed"
    },
    "worked": [
     "Up positive: \\(s = -24.5\\), \\(u = 19.6\\), \\(a = -9.8\\).",
     "\\(-24.5 = 19.6t - 4.9t^2 \\Rightarrow t^2 - 4t - 5 = 0 \\Rightarrow (t - 5)(t + 1) = 0\\), so \\(t = 5\\) s.",
     "\\(v = 19.6 - 49 = -29.4\\): speed 29.4 m s⁻¹."
    ]
   },
   {
    "q": "For the stone in the previous question, find the length of time for which it is at least 34.3 m above the ground.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: 9.8 m above the start: \\(9.8 = 19.6t - 4.9t^2\\)",
     "M1: \\(t^2 - 4t + 2 = 0\\)",
     "A1: \\(t = 2 \\pm \\sqrt{2}\\)",
     "A1: \\(2\\sqrt{2} = 2.83\\) s"
    ],
    "ans": "\\(2\\sqrt{2} \\approx 2.83\\) s",
    "check": {
     "v": [
      2.8284271247461903
     ],
     "tol": 0.003,
     "hint": "the length of time in seconds"
    },
    "worked": [
     "34.3 m above the ground is 9.8 m above the start.",
     "\\(9.8 = 19.6t - 4.9t^2 \\Rightarrow t^2 - 4t + 2 = 0 \\Rightarrow t = 2 \\pm \\sqrt{2}\\).",
     "Time between: \\(2\\sqrt{2} = 2.83\\) s."
    ]
   }
  ]
 },
 "ma-m1-kin.2": {
  "title": "Speed-time and velocity-time graphs",
  "notes": [
   "On a velocity-time graph, the gradient is the acceleration and the area under the graph is the displacement.",
   "Straight sections mean constant acceleration. A horizontal section means constant velocity.",
   "Split the area into rectangles, triangles and trapezia. A trapezium has area \\(\\frac{1}{2}(a + b)h\\).",
   "Questions often give the total distance and ask for an unknown speed or time: write the area in terms of the unknown and solve.",
   "Sketches need labelled axes and key values (speeds and times) marked."
  ],
  "examples": [
   {
    "q": "A car accelerates from rest to 12 m s⁻¹ in 4 s, travels at that speed for 10 s, then slows uniformly to rest in 6 s. Find the total distance.",
    "steps": [
     "Area \\(= \\frac{1}{2}(4)(12) + 10(12) + \\frac{1}{2}(6)(12)\\).",
     "\\(= 24 + 120 + 36 = 180\\) m."
    ]
   }
  ],
  "terms": [
   "gradient",
   "area under the graph",
   "trapezium",
   "uniform",
   "displacement"
  ],
  "examiner": [
   "graph shape and values labelled",
   "area found as a sum of shapes",
   "equation formed with the unknown",
   "gradient for acceleration"
  ],
  "mistake": "Using the gradient for distance (or area for acceleration), and leaving key values off a sketch.",
  "questions": [
   {
    "q": "A car accelerates uniformly from rest to V m s⁻¹ in 10 s, travels at V m s⁻¹ for 30 s, then decelerates uniformly to rest in 8 s. The total distance is 1170 m. Find V and the deceleration.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: area in terms of V: \\(5V + 30V + 4V\\)",
     "A1: \\(39V = 1170\\)",
     "A1: \\(V = 30\\)",
     "A1: deceleration 3.75 m s⁻²"
    ],
    "ans": "\\(V = 30\\); 3.75 m s⁻²",
    "check": {
     "v": [
      30,
      3.75
     ],
     "hint": "V, then the deceleration"
    },
    "worked": [
     "Area \\(= \\frac{1}{2}(10)V + 30V + \\frac{1}{2}(8)V = 39V\\).",
     "\\(39V = 1170\\), so \\(V = 30\\).",
     "Deceleration \\(= \\frac{30}{8} = 3.75\\) m s⁻²."
    ]
   },
   {
    "q": "A particle accelerates uniformly from 2 m s⁻¹ to 10 m s⁻¹ in T seconds, covering 48 m. Find T and the acceleration.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{1}{2}(2 + 10)T = 48\\)",
     "A1: \\(T = 8\\)",
     "A1: \\(a = 1\\) m s⁻²"
    ],
    "ans": "\\(T = 8\\); 1 m s⁻²",
    "check": {
     "v": [
      8,
      1
     ],
     "hint": "T, then a"
    },
    "worked": [
     "Trapezium area: \\(6T = 48\\), so \\(T = 8\\).",
     "\\(a = \\frac{10 - 2}{8} = 1\\) m s⁻²."
    ]
   }
  ]
 },
 "ma-m1-dyn.0": {
  "title": "Newton's laws of motion",
  "notes": [
   "First law: an object stays at rest or moves at constant velocity unless a resultant force acts. Second law: resultant force \\(= ma\\). Third law: if A pushes B, B pushes A with an equal and opposite force.",
   "Draw a force diagram: weight \\(mg\\) down, normal reaction R from a surface, tension T in a string, driving force, resistance.",
   "Resolve in the direction of the acceleration: (forces forward) − (forces back) \\(= ma\\). Perpendicular to the motion, the forces balance.",
   "In a lift accelerating upwards at a: \\(R - mg = ma\\), so the floor pushes harder than the weight.",
   "Combine with suvat to find speeds, distances and times."
  ],
  "examples": [
   {
    "q": "A box of mass 5 kg on a smooth horizontal floor is pulled by a horizontal force of 30 N. Find its acceleration.",
    "steps": [
     "Resultant force 30 N (no friction).",
     "\\(a = \\frac{30}{5} = 6\\) m s⁻²."
    ]
   }
  ],
  "terms": [
   "resultant force",
   "weight",
   "normal reaction",
   "tension",
   "driving force",
   "resistance"
  ],
  "examiner": [
   "force diagram with every force",
   "equation of motion in the direction of a",
   "all forces included",
   "units"
  ],
  "mistake": "Leaving the weight out of a vertical equation, or including a force in the wrong direction.",
  "questions": [
   {
    "q": "A lift of mass 500 kg carries a man of mass 75 kg. The lift accelerates upwards at 0.8 m s⁻². Find the tension in the lift cable and the force the floor exerts on the man.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(T - 575g = 575 \\times 0.8\\)",
     "A1: \\(T = 6100\\) N (6095)",
     "M1: \\(R - 75g = 75 \\times 0.8\\)",
     "A1: \\(R = 795\\) N"
    ],
    "ans": "6100 N; 795 N",
    "check": {
     "v": [
      6095.000000000001,
      795.0000000000001
     ],
     "tol": 0.003,
     "hint": "T, then R"
    },
    "worked": [
     "Lift and man together: \\(T - 575(9.8) = 575(0.8)\\), so \\(T = 575 \\times 10.6 = 6095 \\approx 6100\\) N.",
     "Man alone: \\(R - 75(9.8) = 75(0.8)\\), so \\(R = 75 \\times 10.6 = 795\\) N."
    ]
   },
   {
    "q": "A car of mass 1200 kg has a driving force of 3000 N and meets a constant resistance of 600 N on a straight level road. Find its acceleration, and the distance it takes to increase its speed from 10 m s⁻¹ to 20 m s⁻¹.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(3000 - 600 = 1200a\\)",
     "A1: \\(a = 2\\) m s⁻²",
     "M1: \\(20^2 = 10^2 + 2(2)s\\)",
     "A1: 75 m"
    ],
    "ans": "2 m s⁻²; 75 m",
    "check": {
     "v": [
      2,
      75
     ],
     "hint": "a, then the distance"
    },
    "worked": [
     "\\(2400 = 1200a\\), so \\(a = 2\\) m s⁻².",
     "\\(400 = 100 + 4s\\), so \\(s = 75\\) m."
    ]
   }
  ]
 },
 "ma-m1-dyn.1": {
  "title": "Connected particles",
  "notes": [
   "Particles joined by a light inextensible string or a rigid towbar have the same acceleration, and the tension (or thrust) is the same throughout.",
   "Write an equation of motion for each particle separately, then solve them together. Or treat the whole system as one body to find a, then use one particle to find T.",
   "Over a smooth pulley, the tension is the same on both sides. The force on the pulley is the resultant of the two tensions (2T if the string's two parts are parallel).",
   "If the string breaks or goes slack, each particle then moves on its own: find the speed at that moment and start a new stage.",
   "A towbar can push as well as pull: a negative tension means it is in thrust."
  ],
  "examples": [
   {
    "q": "A particle A of mass 3 kg on a smooth table is joined by a string over a smooth pulley at the edge to B of mass 2 kg, hanging freely. Find the acceleration and the tension.",
    "steps": [
     "A: \\(T = 3a\\). B: \\(2g - T = 2a\\).",
     "Adding: \\(2g = 5a\\), so \\(a = 3.92\\) m s⁻² and \\(T = 11.8\\) N."
    ]
   }
  ],
  "terms": [
   "connected particles",
   "tension",
   "thrust",
   "towbar",
   "smooth pulley"
  ],
  "examiner": [
   "an equation for each particle",
   "same a and T used",
   "force on the pulley",
   "string slack: new stage"
  ],
  "mistake": "Using the whole system's mass with the tension included, and forgetting the weight of the hanging particle.",
  "questions": [
   {
    "q": "Particles A (mass 5 kg) and B (mass 3 kg) are attached to the ends of a light inextensible string which passes over a smooth fixed pulley. They hang vertically and are released from rest. Find the acceleration, the tension, and the force the string exerts on the pulley.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: A: \\(5g - T = 5a\\)",
     "M1: B: \\(T - 3g = 3a\\)",
     "A1: \\(a = 2.45\\) m s⁻²",
     "A1: \\(T = 36.75 \\approx 36.8\\) N",
     "M1: force on pulley \\(2T\\)",
     "A1: 73.5 N"
    ],
    "ans": "2.45 m s⁻²; 36.8 N; 73.5 N",
    "check": {
     "v": [
      2.45,
      36.75,
      73.5
     ],
     "tol": 0.003,
     "hint": "a, T, then the force on the pulley"
    },
    "worked": [
     "Adding the equations: \\(2g = 8a\\), so \\(a = \\frac{g}{4} = 2.45\\) m s⁻².",
     "\\(T = 3(9.8 + 2.45) = 36.75\\) N.",
     "Both parts of the string pull down on the pulley: \\(2T = 73.5\\) N."
    ]
   },
   {
    "q": "A car of mass 1000 kg tows a trailer of mass 400 kg with a light rigid towbar along a straight level road. The driving force is 2500 N, and the resistances are 300 N on the car and 100 N on the trailer. Find the acceleration and the tension in the towbar.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: whole system: \\(2500 - 400 = 1400a\\)",
     "A1: \\(a = 1.5\\) m s⁻²",
     "M1: trailer: \\(T - 100 = 400a\\)",
     "A1: \\(T = 700\\) N"
    ],
    "ans": "1.5 m s⁻²; 700 N",
    "check": {
     "v": [
      1.5,
      700
     ],
     "hint": "a, then T"
    },
    "worked": [
     "System: \\(2100 = 1400a\\), so \\(a = 1.5\\) m s⁻².",
     "Trailer: \\(T - 100 = 600\\), so \\(T = 700\\) N."
    ]
   }
  ]
 },
 "ma-m1-dyn.2": {
  "title": "Friction in motion",
  "notes": [
   "Friction opposes the motion (or the tendency to move). When sliding, \\(F = \\mu R\\), where μ is the coefficient of friction and R the normal reaction.",
   "Find R first by resolving perpendicular to the surface. On a slope of angle θ with no other forces, \\(R = mg\\cos\\theta\\).",
   "Down a slope, the weight component along the slope is \\(mg\\sin\\theta\\).",
   "A pull at an angle changes R: pulling upwards at α reduces R to \\(mg - P\\sin\\alpha\\).",
   "Moving up a rough slope, friction acts down the slope. When it stops, compare \\(mg\\sin\\theta\\) with \\(\\mu mg\\cos\\theta\\) to see if it slides back.",
   "If \\(\\tan\\alpha = \\frac{3}{4}\\), then \\(\\sin\\alpha = \\frac{3}{5}\\) and \\(\\cos\\alpha = \\frac{4}{5}\\). Use exact values when given."
  ],
  "examples": [
   {
    "q": "A block of mass 4 kg on a rough horizontal surface, \\(\\mu = 0.25\\), is pulled by a horizontal force of 20 N. Find its acceleration.",
    "steps": [
     "\\(R = 4g = 39.2\\) N, so \\(F = 0.25 \\times 39.2 = 9.8\\) N.",
     "\\(20 - 9.8 = 4a\\), so \\(a = 2.55\\) m s⁻²."
    ]
   }
  ],
  "terms": [
   "coefficient of friction",
   "normal reaction",
   "limiting friction",
   "inclined plane",
   "rough"
  ],
  "examiner": [
   "R found by resolving perpendicular",
   "\\(F = \\mu R\\) used",
   "friction in the right direction",
   "slides back test"
  ],
  "mistake": "Using \\(R = mg\\) on a slope or when a force pulls at an angle, and putting friction in the same direction as the motion.",
  "questions": [
   {
    "q": "A box of mass 6 kg is released from rest on a rough plane inclined at 30° to the horizontal. The coefficient of friction is 0.2. Find its acceleration, and its speed after sliding 4 m.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(R = 6g\\cos 30°\\)",
     "M1: \\(6g\\sin 30° - 0.2R = 6a\\)",
     "A1: \\(a = 3.20\\) m s⁻²",
     "M1: \\(v^2 = 2(3.20)(4)\\)",
     "A1: 5.06 m s⁻¹"
    ],
    "ans": "3.20 m s⁻²; 5.06 m s⁻¹",
    "check": {
     "v": [
      3.2025902085825,
      5.061691581740239
     ],
     "tol": 0.003,
     "hint": "a, then the speed"
    },
    "worked": [
     "\\(R = 6(9.8)\\cos 30° = 50.92\\) N, so \\(F = 10.18\\) N.",
     "\\(6(9.8)(0.5) - 10.18 = 6a\\), so \\(a = 3.20\\) m s⁻².",
     "\\(v^2 = 0 + 2(3.20)(4) = 25.6\\), so \\(v = 5.06\\) m s⁻¹."
    ]
   },
   {
    "q": "A particle is projected up a line of greatest slope of a rough plane inclined at α, where \\(\\tan\\alpha = \\frac{3}{4}\\), with speed 8 m s⁻¹. The coefficient of friction is 0.5. Find its deceleration and the distance it travels up the plane before it stops.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(\\sin\\alpha = 0.6\\), \\(\\cos\\alpha = 0.8\\)",
     "M1: \\(R = 0.8mg\\), friction \\(0.4mg\\) down the slope",
     "A1: deceleration \\(g(0.6 + 0.4) = 9.8\\) m s⁻²",
     "M1: \\(0 = 64 - 2(9.8)s\\)",
     "A1: 3.27 m"
    ],
    "ans": "9.8 m s⁻²; 3.27 m",
    "check": {
     "v": [
      9.8,
      3.265306122448979
     ],
     "tol": 0.003,
     "hint": "the deceleration, then the distance"
    },
    "worked": [
     "Up the slope, both \\(mg\\sin\\alpha\\) and friction act down it.",
     "\\(ma = 0.6mg + 0.5(0.8mg) = mg\\), so the deceleration is 9.8 m s⁻² (the mass cancels).",
     "\\(0 = 8^2 - 2(9.8)s\\), so \\(s = 3.27\\) m."
    ]
   }
  ]
 },
 "ma-m1-dyn.3": {
  "title": "Momentum, impulse and collisions",
  "notes": [
   "Momentum \\(= mv\\), in N s (or kg m s⁻¹). It has a direction, so choose a positive direction.",
   "Impulse \\(= Ft\\) = change in momentum \\(= mv - mu\\). An impulse on a particle has the same direction as its change in velocity.",
   "In a collision, momentum is conserved: total momentum before = total momentum after.",
   "In a collision, the impulse on A is equal and opposite to the impulse on B.",
   "If particles coalesce, they move with one common velocity afterwards. If a string jerks tight, the particles then move with the same speed.",
   "Give the direction of motion after a collision: a negative velocity means the opposite direction."
  ],
  "examples": [
   {
    "q": "A particle of mass 2 kg moving at 5 m s⁻¹ hits a particle of mass 3 kg at rest. They coalesce. Find their common speed.",
    "steps": [
     "Before: \\(2 \\times 5 = 10\\) N s.",
     "After: \\(5v = 10\\), so \\(v = 2\\) m s⁻¹."
    ]
   }
  ],
  "terms": [
   "momentum",
   "impulse",
   "conservation of momentum",
   "coalesce",
   "direction"
  ],
  "examiner": [
   "positive direction shown",
   "signs on velocities",
   "impulse = change in momentum",
   "direction stated in the answer"
  ],
  "mistake": "Writing the velocity of a particle moving the other way as positive, and finding impulse from speeds rather than velocities (a rebound changes sign).",
  "questions": [
   {
    "q": "Particle P (mass 3 kg) moving at 4 m s⁻¹ collides directly with particle Q (mass 2 kg) moving in the opposite direction at 3 m s⁻¹. After the collision P moves at 0.4 m s⁻¹ in its original direction. Find the speed of Q after the collision and the magnitude of the impulse on Q.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(3(4) + 2(-3) = 3(0.4) + 2v\\)",
     "A1: \\(v = 2.4\\) m s⁻¹",
     "B1: Q's direction reversed (now P's original direction)",
     "M1: \\(I = 2(2.4 - (-3))\\)",
     "A1: 10.8 N s"
    ],
    "ans": "2.4 m s⁻¹; 10.8 N s",
    "check": {
     "v": [
      2.4,
      10.8
     ],
     "hint": "Q's speed, then the impulse"
    },
    "worked": [
     "P's direction positive: \\(12 - 6 = 1.2 + 2v\\), so \\(v = 2.4\\) m s⁻¹ in P's original direction.",
     "Impulse on Q \\(= 2(2.4) - 2(-3) = 10.8\\) N s."
    ]
   },
   {
    "q": "A ball of mass 0.2 kg hits a wall at right angles at 15 m s⁻¹ and rebounds at 10 m s⁻¹. Find the magnitude of the impulse on the ball. The contact lasts 0.04 s: find the average force.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(I = 0.2(10 - (-15))\\)",
     "A1: 5 N s",
     "A1: \\(\\frac{5}{0.04} = 125\\) N"
    ],
    "ans": "5 N s; 125 N",
    "check": {
     "v": [
      5,
      125
     ],
     "hint": "the impulse, then the force"
    },
    "worked": [
     "Away from the wall positive: before \\(-15\\), after \\(+10\\).",
     "\\(I = 0.2(10 + 15) = 5\\) N s.",
     "\\(F = \\frac{5}{0.04} = 125\\) N."
    ]
   }
  ]
 },
 "ma-m1-sta.0": {
  "title": "Resolving forces and finding a resultant",
  "notes": [
   "A force P at angle θ to the horizontal has components \\(P\\cos\\theta\\) horizontally and \\(P\\sin\\theta\\) vertically.",
   "On a slope of angle θ, resolve along and perpendicular to the slope: the weight has components \\(mg\\sin\\theta\\) down the slope and \\(mg\\cos\\theta\\) into it.",
   "To find a resultant, add all the components in each of two perpendicular directions, then use Pythagoras for the size and arctan for the direction.",
   "Choose the directions that make the working simplest (usually along the slope or along the unknown force).",
   "Check each component: the angle you use is between the force and the direction you are resolving in."
  ],
  "examples": [
   {
    "q": "Find the horizontal and vertical components of a 10 N force acting at 30° above the horizontal.",
    "steps": [
     "Horizontal: \\(10\\cos 30° = 8.66\\) N.",
     "Vertical: \\(10\\sin 30° = 5\\) N."
    ]
   }
  ],
  "terms": [
   "resolve",
   "component",
   "resultant",
   "perpendicular",
   "line of greatest slope"
  ],
  "examiner": [
   "components with correct sin and cos",
   "every force resolved",
   "Pythagoras and arctan",
   "angle described clearly"
  ],
  "mistake": "Swapping sin and cos, usually on a slope, and leaving a force out of one direction.",
  "questions": [
   {
    "q": "Two forces act on a particle: 8 N along the positive x-axis and 5 N at 60° above the positive x-axis. Find the magnitude of the resultant and the angle it makes with the x-axis.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(x\\): \\(8 + 5\\cos 60° = 10.5\\)",
     "M1: \\(y\\): \\(5\\sin 60° = 4.33\\)",
     "A1: magnitude \\(\\sqrt{129} = 11.4\\) N",
     "A1: \\(22.4°\\)"
    ],
    "ans": "11.4 N at \\(22.4°\\) to the x-axis",
    "check": {
     "v": [
      11.357816691600547,
      22.410910531025053
     ],
     "tol": 0.003,
     "hint": "the magnitude, then the angle in degrees"
    },
    "worked": [
     "\\(x\\): \\(8 + 2.5 = 10.5\\). \\(y\\): \\(5 \\times \\frac{\\sqrt{3}}{2} = 4.33\\).",
     "Magnitude \\(= \\sqrt{10.5^2 + 4.33^2} = \\sqrt{129} = 11.4\\) N.",
     "Angle \\(= \\arctan\\frac{4.33}{10.5} = 22.4°\\)."
    ]
   },
   {
    "q": "A force of magnitude 20 N acts at 40° below the horizontal. Find its horizontal and vertical components, taking upwards as positive.",
    "marks": 2,
    "kind": "method",
    "ms": [
     "M1: \\(20\\cos 40°\\) and \\(20\\sin 40°\\)",
     "A1: 15.3 N and −12.9 N"
    ],
    "ans": "15.3 N horizontally and −12.9 N vertically",
    "check": {
     "v": [
      15.32088886237956,
      -12.855752193730785
     ],
     "tol": 0.003,
     "hint": "horizontal, then vertical"
    },
    "worked": [
     "Horizontal: \\(20\\cos 40° = 15.3\\) N.",
     "Vertical: \\(-20\\sin 40° = -12.9\\) N (downwards)."
    ]
   }
  ]
 },
 "ma-m1-sta.1": {
  "title": "Equilibrium of a particle",
  "notes": [
   "A particle is in equilibrium when the resultant force is zero: the forces balance in every direction.",
   "Resolve in two perpendicular directions and set each total to zero. That gives two equations, so you can find two unknowns.",
   "Choosing a direction perpendicular to an unknown force removes it from that equation.",
   "With three forces, a triangle of forces with the sine rule is an alternative to resolving.",
   "On a smooth slope, the reaction is perpendicular to the slope. A horizontal force on a slope has components along and into it."
  ],
  "examples": [
   {
    "q": "A particle of weight 12 N hangs from a string. A horizontal force of 5 N holds the string at an angle. Find the tension.",
    "steps": [
     "Vertically: \\(T\\cos\\theta = 12\\). Horizontally: \\(T\\sin\\theta = 5\\).",
     "\\(T = \\sqrt{12^2 + 5^2} = 13\\) N."
    ]
   }
  ],
  "terms": [
   "equilibrium",
   "resolve",
   "triangle of forces",
   "tension",
   "smooth"
  ],
  "examiner": [
   "two resolving equations",
   "all forces included",
   "solved simultaneously",
   "answers to 2 or 3 s.f."
  ],
  "mistake": "Writing \\(R = mg\\) on a slope when another force has a component into the slope.",
  "questions": [
   {
    "q": "A particle of weight 40 N hangs in equilibrium from two light strings, which make angles of 30° and 60° with the horizontal. Find the tension in each string.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: horizontally \\(T_1\\cos 30° = T_2\\cos 60°\\)",
     "M1: vertically \\(T_1\\sin 30° + T_2\\sin 60° = 40\\)",
     "A1: \\(T_1 = 20\\) N",
     "A1: \\(T_2 = 20\\sqrt{3} = 34.6\\) N"
    ],
    "ans": "20 N and 34.6 N",
    "check": {
     "v": [
      20,
      34.64101615137754
     ],
     "tol": 0.003,
     "hint": "the two tensions"
    },
    "worked": [
     "Horizontal: \\(T_2 = T_1\\frac{\\cos 30°}{\\cos 60°} = \\sqrt{3}T_1\\).",
     "Vertical: \\(\\frac{1}{2}T_1 + \\frac{\\sqrt{3}}{2}(\\sqrt{3}T_1) = 2T_1 = 40\\), so \\(T_1 = 20\\) N.",
     "\\(T_2 = 20\\sqrt{3} = 34.6\\) N."
    ]
   },
   {
    "q": "A particle of mass 2 kg rests on a smooth plane inclined at 30°, held in equilibrium by a horizontal force P. Find P and the normal reaction.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: along the slope: \\(P\\cos 30° = 2g\\sin 30°\\)",
     "A1: \\(P = 11.3\\) N",
     "M1: perpendicular: \\(R = 2g\\cos 30° + P\\sin 30°\\)",
     "A1: \\(R = 22.6\\) N"
    ],
    "ans": "\\(P = 11.3\\) N, \\(R = 22.6\\) N",
    "check": {
     "v": [
      11.316065276116666,
      22.63213055223333
     ],
     "tol": 0.003,
     "hint": "P, then R"
    },
    "worked": [
     "Along: \\(P\\cos 30° = 19.6\\sin 30°\\), so \\(P = 19.6\\tan 30° = 11.3\\) N.",
     "Perpendicular: \\(R = 19.6\\cos 30° + 11.3\\sin 30° = 16.97 + 5.66 = 22.6\\) N."
    ]
   }
  ]
 },
 "ma-m1-sta.2": {
  "title": "Limiting friction in equilibrium",
  "notes": [
   "When an object is at rest, friction is whatever is needed to stop it moving, up to a maximum: \\(F \\leq \\mu R\\).",
   "'About to slip', 'on the point of moving' or 'limiting equilibrium' all mean \\(F = \\mu R\\).",
   "Friction acts against the way the object would move. If it is about to slide up a slope, friction acts down the slope, and the other way round.",
   "To test whether a particle stays at rest, compare the friction needed with the maximum \\(\\mu R\\).",
   "A pull at an angle α above the horizontal reduces R: \\(R = mg - P\\sin\\alpha\\)."
  ],
  "examples": [
   {
    "q": "A block of mass 5 kg rests on a rough horizontal floor, \\(\\mu = 0.4\\). Find the horizontal force needed to make it about to move.",
    "steps": [
     "\\(R = 5g = 49\\) N.",
     "\\(P = \\mu R = 0.4 \\times 49 = 19.6\\) N."
    ]
   }
  ],
  "terms": [
   "limiting equilibrium",
   "about to slip",
   "coefficient of friction",
   "maximum friction"
  ],
  "examiner": [
   "\\(F = \\mu R\\) only when limiting",
   "friction direction justified",
   "R includes every perpendicular component",
   "comparison to test equilibrium"
  ],
  "mistake": "Using \\(F = \\mu R\\) when the object isn't about to move, and taking \\(R = mg\\) when a force pulls at an angle.",
  "questions": [
   {
    "q": "A box of mass 10 kg rests on a rough horizontal floor, with \\(\\mu = 0.3\\). It is pulled by a rope at 20° above the horizontal and is about to slide. Find the tension in the rope.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: vertically \\(R + T\\sin 20° = 10g\\)",
     "M1: horizontally \\(T\\cos 20° = F\\)",
     "M1: \\(F = 0.3R\\)",
     "M1: \\(T(\\cos 20° + 0.3\\sin 20°) = 0.3 \\times 98\\)",
     "A1: \\(T = 28.2\\) N"
    ],
    "ans": "28.2 N",
    "check": {
     "v": [
      28.20688639595504
     ],
     "tol": 0.003,
     "hint": "the tension in N"
    },
    "worked": [
     "\\(R = 98 - T\\sin 20°\\) and \\(T\\cos 20° = 0.3R\\).",
     "\\(T\\cos 20° = 29.4 - 0.3T\\sin 20°\\).",
     "\\(T = \\frac{29.4}{\\cos 20° + 0.3\\sin 20°} = 28.2\\) N."
    ]
   },
   {
    "q": "A particle of mass 3 kg is on a rough plane inclined at 25°, with \\(\\mu = 0.6\\). Show that it stays at rest, and find the least force, acting up the line of greatest slope, that would make it about to move up the plane.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(R = 3g\\cos 25°\\), maximum friction \\(0.6R = 16.0\\) N",
     "M1: weight component \\(3g\\sin 25° = 12.4\\) N",
     "A1: \\(12.4 < 16.0\\), so it stays at rest",
     "M1: \\(P = 3g\\sin 25° + 0.6R\\)",
     "A1: 28.4 N"
    ],
    "ans": "Stays at rest; 28.4 N",
    "check": {
     "v": [
      28.41224625850307
     ],
     "tol": 0.003,
     "hint": "the force in N"
    },
    "worked": [
     "\\(R = 29.4\\cos 25° = 26.6\\) N, so friction can be up to \\(0.6 \\times 26.6 = 16.0\\) N.",
     "The weight's component down the slope is \\(29.4\\sin 25° = 12.4\\) N, less than 16.0, so it stays at rest.",
     "About to move up: friction acts down, so \\(P = 12.4 + 16.0 = 28.4\\) N."
    ]
   }
  ]
 },
 "ma-m1-mom.0": {
  "title": "Moments and uniform rods",
  "notes": [
   "The moment of a force about a point is force × perpendicular distance from the point to the line of the force, in N m. Say whether it is clockwise or anticlockwise.",
   "A rigid body is in equilibrium when the resultant force is zero and the total moment about any point is zero.",
   "The weight of a uniform rod acts at its midpoint.",
   "Take moments about a point where an unknown force acts, so that force drops out. Then resolve vertically for the rest.",
   "'About to tip' about a support means the reaction at the other support is zero."
  ],
  "examples": [
   {
    "q": "A uniform rod AB of length 4 m and mass 10 kg rests horizontally on supports at A and B. Find the reactions.",
    "steps": [
     "By symmetry, or moments about A: \\(4R_B = 10g \\times 2\\), so \\(R_B = 5g = 49\\) N.",
     "\\(R_A = 10g - 49 = 49\\) N."
    ]
   }
  ],
  "terms": [
   "moment",
   "perpendicular distance",
   "uniform",
   "equilibrium",
   "about to tip",
   "reaction"
  ],
  "examiner": [
   "moments about a sensible point",
   "distances measured from that point",
   "resolving as a second equation",
   "zero reaction for tipping"
  ],
  "mistake": "Measuring distances from the end of the rod instead of from the point you take moments about.",
  "questions": [
   {
    "q": "A uniform beam AB of length 6 m and mass 20 kg rests horizontally on supports at C and D, where \\(AC = 1\\) m and \\(DB = 1.5\\) m. A man of mass 70 kg stands on the beam 2 m from A. Find the reactions at C and D.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: moments about C",
     "A1: \\(3.5R_D = 20g(2) + 70g(1)\\)",
     "A1: \\(R_D = 308\\) N",
     "M1: resolving \\(R_C + R_D = 90g\\)",
     "A1: \\(R_C = 574\\) N"
    ],
    "ans": "\\(R_C = 574\\) N, \\(R_D = 308\\) N",
    "check": {
     "v": [
      574.0000000000001,
      308.0
     ],
     "tol": 0.003,
     "hint": "R_C, then R_D"
    },
    "worked": [
     "From A: C at 1 m, man at 2 m, centre at 3 m, D at 4.5 m.",
     "About C: \\(3.5R_D = 20g \\times 2 + 70g \\times 1 = 110g\\), so \\(R_D = 308\\) N.",
     "\\(R_C = 90g - 308 = 574\\) N."
    ]
   },
   {
    "q": "For the beam in the previous question, the man walks towards B. How far from A is he when the beam is about to tip about D?",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: about to tip: \\(R_C = 0\\)",
     "M1: moments about D",
     "A1: \\(70g(x - 4.5) = 20g(1.5)\\)",
     "A1: \\(x = 4.93\\) m"
    ],
    "ans": "4.93 m from A",
    "check": {
     "v": [
      4.928571428571429
     ],
     "tol": 0.003,
     "hint": "the distance from A"
    },
    "worked": [
     "About to tip about D: \\(R_C = 0\\).",
     "About D: \\(70g(x - 4.5) = 20g(4.5 - 3)\\).",
     "\\(x - 4.5 = \\frac{30}{70} = 0.429\\), so \\(x = 4.93\\) m."
    ]
   }
  ]
 },
 "ma-m1-mom.1": {
  "title": "Non-uniform rods",
  "notes": [
   "A non-uniform rod's weight acts at its centre of mass, which is not the midpoint. Call its distance from one end d (or x).",
   "Take moments to find d from the given reactions, or use a known d to find unknown forces.",
   "When the reactions are linked (for example \\(R_A = 2R_B\\), or the tensions are equal), write that relation and use it with resolving.",
   "Each new load changes the moments, so redo the moment equation for each situation in the question.",
   "A rod held by vertical strings works like one on supports: the tensions replace the reactions."
  ],
  "examples": [
   {
    "q": "A non-uniform rod AB of length 5 m and weight 60 N rests on supports at A and B. The reaction at B is 40 N. Find the distance of the centre of mass from A.",
    "steps": [
     "Moments about A: \\(40 \\times 5 = 60d\\).",
     "\\(d = \\frac{10}{3} = 3.33\\) m."
    ]
   }
  ],
  "terms": [
   "non-uniform",
   "centre of mass",
   "moments",
   "reaction",
   "tension"
  ],
  "examiner": [
   "unknown centre of mass named",
   "relation between reactions used",
   "moments about one point",
   "units"
  ],
  "mistake": "Putting the weight of a non-uniform rod at the midpoint, and mixing up which reaction is twice the other.",
  "questions": [
   {
    "q": "A non-uniform plank AB of length 4 m and mass 15 kg rests horizontally on supports at A and B. A block of mass 5 kg is placed at the midpoint. The reaction at A is twice the reaction at B. Find the distance of the plank's centre of mass from A.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(R_A + R_B = 20g\\) with \\(R_A = 2R_B\\)",
     "A1: \\(R_B = \\frac{20g}{3}\\)",
     "M1: moments about A: \\(4R_B = 15g\\,d + 5g(2)\\)",
     "A1: \\(15d = \\frac{50}{3}\\)",
     "A1: \\(d = 1.11\\) m"
    ],
    "ans": "\\(\\frac{10}{9} \\approx 1.11\\) m from A",
    "check": {
     "v": [
      1.1111111111111112
     ],
     "tol": 0.003,
     "hint": "the distance from A"
    },
    "worked": [
     "\\(3R_B = 20g\\), so \\(R_B = \\frac{20g}{3}\\).",
     "About A: \\(4 \\times \\frac{20g}{3} = 15gd + 10g\\), so \\(15d = \\frac{80}{3} - 10 = \\frac{50}{3}\\).",
     "\\(d = \\frac{10}{9} = 1.11\\) m."
    ]
   },
   {
    "q": "A rod AB of length 3 m and mass 4 kg has its centre of mass 1.2 m from A. It hangs horizontally from two vertical strings at A and B. A particle of mass m kg is attached at B, and the tensions in the strings are then equal. Find m and the tension.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(2T = (4 + m)g\\)",
     "M1: moments about A: \\(3T = 4g(1.2) + 3mg\\)",
     "M1: eliminates T",
     "A1: \\(m = 0.8\\)",
     "A1: \\(T = 23.5\\) N"
    ],
    "ans": "\\(m = 0.8\\); 23.5 N",
    "check": {
     "v": [
      0.8,
      23.52
     ],
     "tol": 0.003,
     "hint": "m, then T"
    },
    "worked": [
     "\\(T = \\frac{(4 + m)g}{2}\\).",
     "About A: \\(3 \\times \\frac{(4 + m)g}{2} = 4.8g + 3mg\\), so \\(6 + 1.5m = 4.8 + 3m\\).",
     "\\(m = 0.8\\), and \\(T = \\frac{4.8 \\times 9.8}{2} = 23.5\\) N."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "ma-m1-mod.0": [
  "A string is modelled as inextensible. What does this tell you?",
  [
   "Particles joined by it have the same acceleration",
   "It has no mass",
   "It is frictionless",
   "Its tension is zero"
  ],
  0,
  "Inextensible means it doesn't stretch, so whatever is on each end moves with the same speed and acceleration. Having no mass is what light means."
 ],
 "ma-m1-vec.0": [
  "With \\(\\mathbf{i}\\) east and \\(\\mathbf{j}\\) north, what is the bearing of the direction \\(\\mathbf{i} - \\mathbf{j}\\)?",
  [
   "135°",
   "045°",
   "315°",
   "225°"
  ],
  0,
  "\\(\\mathbf{i} - \\mathbf{j}\\) points east and south equally: south-east, which is a bearing of 135°."
 ],
 "ma-m1-vec.1": [
  "A particle starts at \\(\\mathbf{r}_0\\) and moves with constant velocity \\(\\mathbf{v}\\). Where is it at time t?",
  [
   "\\(\\mathbf{r}_0 + \\mathbf{v}t\\)",
   "\\(\\mathbf{v} + \\mathbf{r}_0t\\)",
   "\\(\\mathbf{r}_0\\mathbf{v}t\\)",
   "\\(\\mathbf{r}_0 + \\frac{1}{2}\\mathbf{v}t^2\\)"
  ],
  0,
  "Displacement is velocity × time, added to the starting position."
 ],
 "ma-m1-vec.2": [
  "In which direction does a particle accelerate?",
  [
   "The direction of the resultant force",
   "The direction it is moving",
   "The direction of the largest force",
   "Always along i"
  ],
  0,
  "\\(\\mathbf{F} = m\\mathbf{a}\\): the acceleration is a positive multiple of the resultant force, so it points the same way."
 ],
 "ma-m1-kin.0": [
  "You know u, a and s and want v. Which equation?",
  [
   "\\(v^2 = u^2 + 2as\\)",
   "\\(v = u + at\\)",
   "\\(s = ut + \\frac{1}{2}at^2\\)",
   "\\(s = \\frac{1}{2}(u + v)t\\)"
  ],
  0,
  "t is unknown and not wanted, so use the equation without t."
 ],
 "ma-m1-kin.1": [
  "A ball thrown upwards reaches its highest point. What are its velocity and acceleration there?",
  [
   "Velocity 0, acceleration 9.8 m s⁻² downwards",
   "Both 0",
   "Velocity 0, acceleration 9.8 m s⁻² upwards",
   "Velocity 9.8 m s⁻¹, acceleration 0"
  ],
  0,
  "It stops for an instant, but gravity still acts, so the acceleration is still \\(g\\) downwards."
 ],
 "ma-m1-kin.2": [
  "What does the area under a velocity-time graph give?",
  [
   "The displacement",
   "The acceleration",
   "The average speed",
   "The time taken"
  ],
  0,
  "Area = velocity × time = displacement. The gradient gives the acceleration."
 ],
 "ma-m1-dyn.0": [
  "A book rests on a table. Which force pairs with the book's weight under Newton's third law?",
  [
   "The book's gravitational pull on the Earth",
   "The table's normal reaction on the book",
   "The table's weight",
   "Friction on the book"
  ],
  0,
  "Third-law pairs act on different objects and are the same type of force. The Earth pulls the book; the book pulls the Earth. The normal reaction balances the weight, but it isn't its third-law pair."
 ],
 "ma-m1-dyn.1": [
  "A light string passes over a smooth pulley. How do the tensions on the two sides compare?",
  [
   "They are equal",
   "The heavier side has more tension",
   "They add up to the total weight",
   "The tension is zero"
  ],
  0,
  "A light string over a smooth pulley has the same tension throughout: nothing takes any force away."
 ],
 "ma-m1-dyn.2": [
  "A block slides on a rough horizontal floor. Which is true?",
  [
   "\\(F = \\mu R\\), opposing the motion",
   "\\(F < \\mu R\\)",
   "\\(F = \\mu mg\\) whatever other forces act",
   "Friction acts in the direction of motion"
  ],
  0,
  "While sliding, friction takes its limiting value \\(\\mu R\\) and acts against the motion. R isn't always \\(mg\\)."
 ],
 "ma-m1-dyn.3": [
  "What is impulse equal to?",
  [
   "Change in momentum",
   "Mass × acceleration",
   "Force ÷ time",
   "Momentum after a collision"
  ],
  0,
  "Impulse is force × time, which equals the change in momentum: \\(I = Ft = mv - mu\\), measured in N s."
 ],
 "ma-m1-sta.0": [
  "A particle of mass m is on a slope at angle θ. What is the component of its weight down the slope?",
  [
   "\\(mg\\sin\\theta\\)",
   "\\(mg\\cos\\theta\\)",
   "\\(mg\\tan\\theta\\)",
   "\\(mg\\)"
  ],
  0,
  "The angle between the weight (vertical) and the normal to the slope is θ, so the part along the slope is \\(mg\\sin\\theta\\) and the part into it is \\(mg\\cos\\theta\\)."
 ],
 "ma-m1-sta.1": [
  "A particle is in equilibrium. What do you know?",
  [
   "The resultant force is zero",
   "No forces act on it",
   "It must be at rest",
   "Its weight is zero"
  ],
  0,
  "Equilibrium means the forces balance. It can be at rest or moving at constant velocity."
 ],
 "ma-m1-sta.2": [
  "A block rests on a rough surface and is NOT about to slip. What is the friction?",
  [
   "Less than or equal to \\(\\mu R\\), just enough to stop it moving",
   "Exactly \\(\\mu R\\)",
   "Zero",
   "Greater than \\(\\mu R\\)"
  ],
  0,
  "Friction only reaches \\(\\mu R\\) when the block is about to move. Before that it is just what's needed for equilibrium."
 ],
 "ma-m1-mom.0": [
  "A beam on two supports is about to tip about one of them. What is the reaction at the other support?",
  [
   "Zero",
   "Equal to the other reaction",
   "The beam's weight",
   "Half the beam's weight"
  ],
  0,
  "On the point of tipping, the beam is just lifting off the other support, so that reaction is zero."
 ],
 "ma-m1-mom.1": [
  "What is the moment of a 10 N force about a point 3 m from its line of action (measured perpendicularly)?",
  [
   "30 N m",
   "3.3 N m",
   "13 N m",
   "10 N m"
  ],
  0,
  "Moment = force × perpendicular distance = 10 × 3 = 30 N m."
 ]
});
