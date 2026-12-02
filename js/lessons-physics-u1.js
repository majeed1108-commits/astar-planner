/* LESSONS: Physics Unit 1 (WPH11, Mechanics and Materials). Written for this app, mapped to the 2018 Pearson IAL
   specification (statement numbers in each lesson's spec field); every numerical answer is recomputed when the file is built.
   Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ph-mech.0": {
  "title": "Equations of uniformly accelerated motion",
  "spec": "1",
  "notes": [
   "The suvat equations apply only when acceleration is constant: \\(v = u + at\\), \\(s = ut + \\tfrac{1}{2}at^2\\), \\(v^2 = u^2 + 2as\\) and \\(s = \\tfrac{(u + v)}{2}t\\).",
   "s is displacement, u initial velocity, v final velocity, a acceleration and t time. Write down the three you know and the one you want, then pick the equation without the fifth.",
   "They are vector equations: choose a positive direction first. For an object thrown upwards with up positive, a = −9.81 m s⁻² all the way up and all the way down.",
   "At the top of its flight a ball thrown vertically has v = 0 but a is still −g. 'Starts from rest' means u = 0; 'comes to rest' means v = 0.",
   "For free fall from rest, \\(s = \\tfrac{1}{2}gt^2\\), so a graph of s against t² is a straight line through the origin with gradient g/2. This linearisation is how core practical 1 finds g."
  ],
  "examples": [
   {
    "q": "A car travelling at 24 m s⁻¹ brakes with a constant deceleration of 3.0 m s⁻². How far does it travel before stopping?",
    "steps": [
     "Known: u = 24 m s⁻¹, v = 0, a = −3.0 m s⁻². Wanted: s. Time is not needed, so use \\(v^2 = u^2 + 2as\\).",
     "\\(0 = 24^2 + 2(-3.0)s\\), so \\(s = \\dfrac{576}{6.0} = 96\\) m."
    ]
   }
  ],
  "terms": [
   "displacement",
   "velocity",
   "acceleration",
   "uniform acceleration",
   "deceleration"
  ],
  "examiner": [
   "acceleration is constant so the equations of motion apply",
   "taking upwards as positive, a = −9.81 m s⁻²",
   "v = 0 at maximum height",
   "s against t² gives a straight line of gradient g/2"
  ],
  "mistake": "Using the suvat equations when acceleration is not constant (for example once air resistance matters), or mixing signs so that g is positive while the upward velocity is also positive.",
  "questions": [
   {
    "q": "A ball is thrown vertically upwards at 12.0 m s⁻¹. Calculate the maximum height it reaches above the point of release. Ignore air resistance.",
    "marks": 2,
    "ms": [
     "Use of v² = u² + 2as with v = 0 (1)",
     "s = 7.3 m (1)"
    ],
    "kind": "calc",
    "ans": "7.3 m",
    "check": {
     "v": [
      7.33945
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "At the top v = 0. Take up as positive so a = −9.81 m s⁻².",
     "\\(0 = 12.0^2 + 2(-9.81)s\\), so \\(s = \\dfrac{144}{19.62} = 7.34\\) m, about 7.3 m."
    ]
   },
   {
    "q": "A stone is dropped from rest down a well and hits the water 2.4 s later. Calculate the speed at which it hits the water and the depth of the well. Ignore air resistance.",
    "marks": 3,
    "ms": [
     "Use of v = u + at (1)",
     "v = 24 m s⁻¹ (1)",
     "s = ½gt² = 28 m (1)"
    ],
    "kind": "calc",
    "ans": "v = 24 m s⁻¹, depth = 28 m",
    "check": {
     "v": [
      23.544,
      28.2528
     ],
     "unit": "",
     "sf": 2,
     "hint": "speed and depth, e.g. 12 m/s, 15 m",
     "anyUnit": true
    },
    "worked": [
     "u = 0, a = 9.81 m s⁻² (down positive), t = 2.4 s.",
     "\\(v = 0 + 9.81 \\times 2.4 = 23.5\\) m s⁻¹, about 24 m s⁻¹.",
     "\\(s = \\tfrac{1}{2} \\times 9.81 \\times 2.4^2 = 28.3\\) m, about 28 m."
    ]
   },
   {
    "q": "A student drops a ball through several heights h and times each fall. Explain why a graph of h against t² can be used to find g.",
    "marks": 2,
    "ms": [
     "h = ½gt² because u = 0 (so it has the form y = mx) (1)",
     "the gradient is g/2, so g = 2 × gradient (1)"
    ],
    "kind": "explain",
    "ans": "The gradient of h against t² is g/2, so g = 2 × gradient.",
    "worked": [
     "From \\(s = ut + \\tfrac{1}{2}at^2\\) with u = 0: \\(h = \\tfrac{g}{2}t^2\\).",
     "This matches y = mx with y = h and x = t², so the line passes through the origin and its gradient is g/2. Double the gradient to get g."
    ]
   }
  ]
 },
 "ph-mech.1": {
  "title": "Motion graphs: gradients and areas",
  "spec": "2, 3",
  "notes": [
   "On a displacement–time graph the gradient is velocity. A curve means the velocity is changing; draw a tangent to find the velocity at an instant.",
   "On a velocity–time graph the gradient is acceleration and the area under the line is displacement. Areas below the time axis are negative displacements.",
   "On an acceleration–time graph the area under the line is the change in velocity.",
   "For non-uniform acceleration, find the gradient at a point by drawing a long, straight tangent and using a large triangle; find the area by counting squares or splitting into shapes.",
   "Average velocity = total displacement ÷ total time. Average speed = total distance ÷ total time. They differ when the object changes direction."
  ],
  "examples": [
   {
    "q": "A cyclist accelerates uniformly from 2.0 m s⁻¹ to 8.0 m s⁻¹ in 4.0 s, then travels at 8.0 m s⁻¹ for 6.0 s. Find the total distance travelled.",
    "steps": [
     "Area of the first section (a trapezium): ½ × (2.0 + 8.0) × 4.0 = 20 m.",
     "Area of the second section (a rectangle): 8.0 × 6.0 = 48 m.",
     "Total distance = 20 + 48 = 68 m."
    ]
   }
  ],
  "terms": [
   "gradient",
   "tangent",
   "area under the graph",
   "instantaneous velocity",
   "average velocity"
  ],
  "examiner": [
   "draw a tangent at that time",
   "gradient = change in velocity ÷ change in time",
   "area under a velocity–time graph = displacement",
   "use a large triangle to find the gradient"
  ],
  "mistake": "Reading a single point from a curved graph and dividing (for example v ÷ t at 70 s) instead of drawing a tangent. Examiners also see wrong scale readings, especially on time axes in milliseconds.",
  "questions": [
   {
    "q": "A velocity–time graph for a lift is a straight line from 0 at t = 0 to 3.0 m s⁻¹ at t = 2.0 s, then horizontal at 3.0 m s⁻¹ until t = 10.0 s, then a straight line back to 0 at t = 12.0 s. Calculate the total distance the lift travels.",
    "marks": 3,
    "ms": [
     "Area method used for at least one section (1)",
     "Areas 3.0 m, 24 m and 3.0 m (1)",
     "Total = 30 m (1)"
    ],
    "kind": "calc",
    "ans": "30 m",
    "check": {
     "v": [
      30.0
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "Accelerating: ½ × 2.0 × 3.0 = 3.0 m.",
     "Constant speed: 3.0 × 8.0 = 24 m.",
     "Decelerating: ½ × 2.0 × 3.0 = 3.0 m.",
     "Total = 30 m."
    ]
   },
   {
    "q": "Sketch, then describe, the velocity–time graph for a skydiver from leaving the plane until reaching terminal velocity.",
    "marks": 3,
    "ms": [
     "Line starts at the origin with gradient (about) 9.81 m s⁻² (1)",
     "Gradient decreases as time increases (curve) (1)",
     "Graph levels off to a constant velocity (terminal velocity) (1)"
    ],
    "kind": "describe",
    "ans": "A curve from the origin, steep at first (gradient g), getting less steep, levelling off at terminal velocity.",
    "worked": [
     "At the start only weight acts, so the acceleration (gradient) is g.",
     "As speed rises, air resistance rises, so the resultant force and the gradient fall.",
     "When air resistance equals weight the gradient is zero: the line is horizontal at terminal velocity."
    ]
   },
   {
    "q": "A ball is thrown upwards and caught at the same height 1.6 s later. State its average velocity over the flight and explain your answer.",
    "marks": 2,
    "ms": [
     "Average velocity = 0 (1)",
     "Because displacement is zero (it returns to its starting point) (1)"
    ],
    "kind": "explain",
    "ans": "0 m s⁻¹",
    "worked": [
     "Average velocity = total displacement ÷ total time.",
     "The ball ends where it started, so its displacement is zero and so is its average velocity (its average speed is not zero)."
    ]
   }
  ]
 },
 "ph-mech.2": {
  "title": "Scalars, vectors, resolving and resultants",
  "spec": "4, 5, 6",
  "notes": [
   "A scalar has magnitude only (mass, distance, speed, energy, time, temperature). A vector has magnitude and direction (displacement, velocity, acceleration, force, momentum, weight).",
   "Resolve a vector F at angle θ to the horizontal into components \\(F\\cos\\theta\\) (horizontal) and \\(F\\sin\\theta\\) (vertical). The component adjacent to the angle uses cos.",
   "Two perpendicular vectors combine by Pythagoras: magnitude \\(\\sqrt{F_x^2 + F_y^2}\\), direction \\(\\tan\\theta = \\dfrac{F_y}{F_x}\\). Always give the direction as an angle from a named line.",
   "For vectors at any angle, draw a scale diagram: place them tip to tail, draw the resultant from the start of the first to the end of the last, then measure. State the scale.",
   "An object is in equilibrium when the vectors form a closed triangle (or polygon): the resultant force is zero."
  ],
  "examples": [
   {
    "q": "A sledge is pulled with a force of 60 N along a rope at 25° above the horizontal. Find the horizontal and vertical components of the pull.",
    "steps": [
     "Horizontal: \\(60\\cos 25° = 54\\) N.",
     "Vertical: \\(60\\sin 25° = 25\\) N."
    ]
   }
  ],
  "terms": [
   "scalar",
   "vector",
   "component",
   "resultant",
   "scale diagram",
   "equilibrium"
  ],
  "examiner": [
   "resolve the force into horizontal and vertical components",
   "the components are perpendicular, so use Pythagoras",
   "angle measured from the horizontal",
   "vectors drawn tip to tail to a stated scale"
  ],
  "mistake": "Drawing a free-body diagram when a scaled vector diagram is asked for, using sin and cos the wrong way round, or leaving the calculator in radians.",
  "questions": [
   {
    "q": "A boat heads due north at 4.0 m s⁻¹ through water flowing due east at 1.5 m s⁻¹. Calculate the magnitude of the boat's resultant velocity.",
    "marks": 2,
    "ms": [
     "Use of Pythagoras (1)",
     "v = 4.3 m s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "4.3 m s⁻¹",
    "check": {
     "v": [
      4.272
     ],
     "unit": "m s^-1",
     "sf": 2
    },
    "worked": [
     "The velocities are perpendicular: \\(v = \\sqrt{4.0^2 + 1.5^2} = \\sqrt{18.25} = 4.27\\) m s⁻¹, about 4.3 m s⁻¹."
    ]
   },
   {
    "q": "For the boat above, calculate the angle between the resultant velocity and due north.",
    "marks": 2,
    "ms": [
     "Use of tan θ = 1.5 / 4.0 (1)",
     "θ = 21° (east of north) (1)"
    ],
    "kind": "calc",
    "ans": "21°",
    "check": {
     "v": [
      20.556
     ],
     "unit": "°",
     "sf": 2
    },
    "worked": [
     "\\(\\tan\\theta = \\dfrac{1.5}{4.0} = 0.375\\), so \\(\\theta = 20.6°\\), about 21° east of north."
    ]
   },
   {
    "q": "A lamp of weight 30 N hangs from two cables, each at 40° to the horizontal. Calculate the tension in each cable.",
    "marks": 3,
    "ms": [
     "Vertical components: 2T sin 40° (1)",
     "2T sin 40° = 30 (1)",
     "T = 23 N (1)"
    ],
    "kind": "calc",
    "ans": "23 N",
    "check": {
     "v": [
      23.3359
     ],
     "unit": "N",
     "sf": 2
    },
    "worked": [
     "The lamp is in equilibrium, so the upward components balance the weight.",
     "Each cable gives \\(T\\sin 40°\\) upwards: \\(2T\\sin 40° = 30\\).",
     "\\(T = \\dfrac{30}{2 \\times 0.643} = 23.3\\) N, about 23 N."
    ]
   }
  ]
 },
 "ph-mech.3": {
  "title": "Projectile motion",
  "spec": "7",
  "notes": [
   "Horizontal and vertical motion are independent. Ignoring air resistance, the horizontal velocity is constant (no horizontal force) and the vertical motion has acceleration g downwards.",
   "Resolve the launch velocity first: \\(u_x = u\\cos\\theta\\), \\(u_y = u\\sin\\theta\\).",
   "Time is the link between the two directions. Find it from the vertical motion, then use horizontal distance = uₓ × t.",
   "For a horizontal launch, the vertical motion starts from rest: the time to fall depends only on the height, not on the horizontal speed.",
   "At the highest point the vertical velocity is zero but the horizontal velocity is unchanged, so the speed there is uₓ, not zero."
  ],
  "examples": [
   {
    "q": "A ball is kicked horizontally at 8.0 m s⁻¹ off a cliff 20 m high. How far from the foot of the cliff does it land?",
    "steps": [
     "Vertical: u = 0, s = 20 m, a = 9.81 m s⁻². \\(20 = \\tfrac{1}{2}(9.81)t^2\\), so \\(t = 2.02\\) s.",
     "Horizontal: distance = 8.0 × 2.02 = 16 m."
    ]
   }
  ],
  "terms": [
   "projectile",
   "horizontal component",
   "vertical component",
   "independent",
   "time of flight",
   "range"
  ],
  "examiner": [
   "horizontal velocity is constant because there is no horizontal force",
   "vertical acceleration is g",
   "find the time from the vertical motion",
   "horizontal and vertical motions are independent"
  ],
  "mistake": "Taking the horizontal acceleration as g, or using the full launch speed in the vertical equations without resolving it.",
  "questions": [
   {
    "q": "A ball is launched at 15 m s⁻¹ at 35° above the horizontal from level ground. Calculate the time it spends in the air. Ignore air resistance.",
    "marks": 3,
    "ms": [
     "Vertical component 15 sin 35° (= 8.6 m s⁻¹) (1)",
     "Use of an equation of motion with s = 0 or v = 0 at the top (1)",
     "t = 1.8 s (1)"
    ],
    "kind": "calc",
    "ans": "1.8 s",
    "check": {
     "v": [
      1.75406
     ],
     "unit": "s",
     "sf": 2
    },
    "worked": [
     "\\(u_y = 15\\sin 35° = 8.60\\) m s⁻¹.",
     "Back to the same height, s = 0: \\(0 = 8.60t - 4.905t^2\\), so \\(t = \\dfrac{8.60}{4.905} = 1.75\\) s, about 1.8 s."
    ]
   },
   {
    "q": "For the same ball, calculate its horizontal range.",
    "marks": 2,
    "ms": [
     "Horizontal component 15 cos 35° (= 12.3 m s⁻¹) (1)",
     "range = 22 m (1)"
    ],
    "kind": "calc",
    "ans": "22 m",
    "check": {
     "v": [
      21.5526
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "\\(u_x = 15\\cos 35° = 12.29\\) m s⁻¹, which stays constant.",
     "Range = 12.29 × 1.754 = 21.6 m, about 22 m."
    ]
   },
   {
    "q": "Two identical balls leave a table top at the same time. One is dropped and one is pushed off horizontally. Explain why they hit the floor at the same time.",
    "marks": 2,
    "ms": [
     "Both have zero initial vertical velocity and the same vertical acceleration g (1)",
     "Vertical motion is independent of horizontal motion, so the time to fall the same height is the same (1)"
    ],
    "kind": "explain",
    "ans": "Their vertical motions are identical (u = 0, a = g, same height), and horizontal motion doesn't affect vertical motion.",
    "worked": [
     "Neither ball has any vertical velocity at the start, and both accelerate downwards at g.",
     "The horizontal velocity of the second ball has no effect on its vertical motion, so both fall the same height in the same time."
    ]
   }
  ]
 },
 "ph-mech.4": {
  "title": "Free-body diagrams, Newton's first and second laws",
  "spec": "8, 9",
  "notes": [
   "A free-body diagram shows one object and every force acting on it, as labelled arrows starting from the object (weight acts from the centre of gravity). It never shows the forces the object exerts on other things.",
   "Label forces by name: weight (W or mg), normal contact force (reaction), tension, friction, drag, upthrust. Examiners don't accept 'G' for weight or a separate 'resultant force' arrow.",
   "Newton's first law: an object stays at rest or moves at constant velocity unless a resultant force acts on it. Constant velocity means zero resultant force.",
   "Newton's second law: \\(\\Sigma F = ma\\). Use the resultant force, and the acceleration is in the direction of the resultant.",
   "Terminal velocity: as an object speeds up, drag increases until it equals the driving force (or weight). The resultant force is then zero, so acceleration is zero and the velocity is constant."
  ],
  "examples": [
   {
    "q": "A 1200 kg car has a driving force of 3000 N and total resistive forces of 600 N. Find its acceleration.",
    "steps": [
     "Resultant force = 3000 − 600 = 2400 N.",
     "\\(a = \\dfrac{F}{m} = \\dfrac{2400}{1200} = 2.0\\) m s⁻²."
    ]
   }
  ],
  "terms": [
   "free-body diagram",
   "resultant force",
   "Newton's first law",
   "Newton's second law",
   "terminal velocity",
   "drag"
  ],
  "examiner": [
   "resultant force is zero so the velocity is constant",
   "drag increases as speed increases",
   "the resultant force decreases so the acceleration decreases",
   "weight equals drag plus upthrust at terminal velocity"
  ],
  "mistake": "Writing F = ma with one force instead of the resultant force, and putting a 'resultant' or 'centripetal force' arrow on a free-body diagram as if it were an extra force.",
  "questions": [
   {
    "q": "A skydiver of mass 75 kg falls with an air resistance force of 450 N acting on her. Calculate her acceleration.",
    "marks": 3,
    "ms": [
     "Weight = 75 × 9.81 (= 736 N) (1)",
     "Resultant force = 736 − 450 (= 286 N) (1)",
     "a = 3.8 m s⁻² (1)"
    ],
    "kind": "calc",
    "ans": "3.8 m s⁻²",
    "check": {
     "v": [
      3.81
     ],
     "unit": "m s^-2",
     "sf": 2
    },
    "worked": [
     "Weight = mg = 75 × 9.81 = 735.75 N.",
     "Resultant downward force = 735.75 − 450 = 285.75 N.",
     "\\(a = \\dfrac{285.75}{75} = 3.81\\) m s⁻², about 3.8 m s⁻² downwards."
    ]
   },
   {
    "q": "Explain why the skydiver reaches a terminal velocity.",
    "marks": 3,
    "ms": [
     "As her speed increases, air resistance increases (1)",
     "The resultant force (and so the acceleration) decreases (1)",
     "When air resistance equals weight the resultant force is zero, so the velocity is constant (1)"
    ],
    "kind": "explain",
    "ans": "Air resistance rises with speed until it equals her weight; then the resultant force and acceleration are zero.",
    "worked": [
     "At first weight is much larger than air resistance, so she accelerates.",
     "Air resistance increases with speed, so the resultant force falls and so does her acceleration.",
     "Eventually air resistance = weight. With no resultant force there is no acceleration (Newton's first law), so her velocity stays constant: terminal velocity."
    ]
   },
   {
    "q": "A box of mass 5.0 kg is pulled along a rough floor by a horizontal force of 20 N. It accelerates at 1.5 m s⁻². Calculate the frictional force on the box.",
    "marks": 2,
    "ms": [
     "Resultant force = ma = 7.5 N (1)",
     "Friction = 20 − 7.5 = 12.5 N (13 N) (1)"
    ],
    "kind": "calc",
    "ans": "13 N (12.5 N)",
    "check": {
     "v": [
      12.5
     ],
     "unit": "N",
     "sf": 2
    },
    "worked": [
     "Resultant force = \\(ma = 5.0 \\times 1.5 = 7.5\\) N.",
     "20 − F = 7.5, so the friction F = 12.5 N."
    ]
   }
  ]
 },
 "ph-mech.5": {
  "title": "Weight, gravitational field strength and core practical 1",
  "spec": "10, 11",
  "notes": [
   "Gravitational field strength is the force per unit mass: \\(g = \\dfrac{F}{m}\\), unit N kg⁻¹. Near the Earth's surface g = 9.81 N kg⁻¹, which is the same as the free-fall acceleration 9.81 m s⁻².",
   "Weight is the gravitational force on a mass: \\(W = mg\\). Mass (kg) is the same everywhere; weight (N) depends on g.",
   "Core practical 1 (free-fall acceleration): drop an object from rest through measured heights h and time each fall, for example with light gates, an electromagnet release and timer, or a video with a scale.",
   "Plot h against t². From \\(h = \\tfrac{1}{2}gt^2\\) the line is straight through the origin with gradient g/2, so g = 2 × gradient. A light gate can instead give the speed at two heights and \\(v^2 = u^2 + 2as\\).",
   "Improve accuracy: use a small dense ball (air resistance negligible), repeat and average, use electronic timing (human reaction time is about 0.2 s), and use a large range of heights. A non-zero intercept suggests a systematic error such as a delay in release."
  ],
  "examples": [
   {
    "q": "A student drops a ball through 1.20 m and an electronic timer records 0.497 s. Find g from this one reading.",
    "steps": [
     "\\(h = \\tfrac{1}{2}gt^2\\), so \\(g = \\dfrac{2h}{t^2}\\).",
     "\\(g = \\dfrac{2 \\times 1.20}{0.497^2} = 9.72\\) m s⁻²."
    ]
   }
  ],
  "terms": [
   "weight",
   "mass",
   "gravitational field strength",
   "free fall",
   "light gate",
   "systematic error"
  ],
  "examiner": [
   "plot h against t² and the gradient is g/2",
   "use a dense ball so that air resistance is negligible",
   "electronic timing removes reaction time",
   "repeat and calculate a mean"
  ],
  "mistake": "Giving 9.81 m s⁻² from memory instead of from the data, or forgetting to double the gradient of the h–t² graph.",
  "questions": [
   {
    "q": "An astronaut has a mass of 82 kg. Calculate her weight on the Moon, where g = 1.62 N kg⁻¹.",
    "marks": 2,
    "ms": [
     "Use of W = mg (1)",
     "W = 130 N (1)"
    ],
    "kind": "calc",
    "ans": "130 N (133 N)",
    "check": {
     "v": [
      132.84
     ],
     "unit": "N",
     "sf": 2
    },
    "worked": [
     "W = mg = 82 × 1.62 = 132.8 N, about 130 N. Her mass is still 82 kg."
    ]
   },
   {
    "q": "In core practical 1 a student plots h on the y-axis against t² on the x-axis. The gradient of the best-fit line is 4.85 m s⁻². Calculate g.",
    "marks": 2,
    "ms": [
     "g = 2 × gradient (1)",
     "g = 9.7 m s⁻² (1)"
    ],
    "kind": "calc",
    "ans": "9.7 m s⁻²",
    "check": {
     "v": [
      9.7
     ],
     "unit": "m s^-2",
     "sf": 2
    },
    "worked": [
     "\\(h = \\tfrac{g}{2}t^2\\), so gradient = g/2.",
     "g = 2 × 4.85 = 9.70 m s⁻²."
    ]
   },
   {
    "q": "Describe how a student could find the acceleration of free fall using a light gate. Include how the data would be used.",
    "marks": 4,
    "ms": [
     "Drop an object (e.g. a card or ball) from rest through a light gate from a measured height h (1)",
     "Light gate and data logger measure the time for a known length to pass, giving the speed v (1)",
     "Repeat for several heights (1)",
     "Plot v² against h: the gradient is 2g (1)"
    ],
    "kind": "practical",
    "ans": "Measure the speed at the light gate for several drop heights, then plot v² against h; gradient = 2g.",
    "worked": [
     "Release the object from rest at a measured height h above the light gate (measure with a metre rule, at eye level).",
     "The data logger gives the speed v from the length of the card (or ball diameter) divided by the time it blocks the beam.",
     "Repeat for at least five heights, with repeats at each.",
     "Since \\(v^2 = 2gh\\), a graph of v² against h is a straight line with gradient 2g."
    ]
   }
  ]
 },
 "ph-mech.6": {
  "title": "Newton's third law",
  "spec": "12",
  "notes": [
   "Newton's third law: if body A exerts a force on body B, then B exerts a force on A that is equal in size and opposite in direction.",
   "The two forces in a third-law pair act on different bodies, are the same type of force (both gravitational, both contact, both electrostatic) and act along the same line.",
   "Because they act on different bodies, a third-law pair never cancels out. Two equal and opposite forces on the same body (such as weight and the normal reaction on a book on a table) are not a third-law pair.",
   "Example: the Earth pulls a book down (its weight); the book pulls the Earth up with an equal gravitational force. The table pushes the book up; the book pushes the table down."
  ],
  "examples": [
   {
    "q": "A swimmer pushes backwards on the water with a force of 120 N. What is the third-law partner force?",
    "steps": [
     "The water pushes forwards on the swimmer with a force of 120 N.",
     "It is the same type of force (contact), equal in size, opposite in direction, and acts on the other body (the swimmer)."
    ]
   }
  ],
  "terms": [
   "Newton's third law",
   "interaction",
   "force pair",
   "same type of force",
   "equal and opposite"
  ],
  "examiner": [
   "acts on a different body",
   "same type of force",
   "equal in magnitude and opposite in direction",
   "by Newton's third law the ground pushes forwards on the athlete"
  ],
  "mistake": "Naming weight and the normal contact force on the same object as a third-law pair. They are different types of force acting on the same body.",
  "questions": [
   {
    "q": "A book rests on a table. Its weight is the gravitational pull of the Earth on the book. State the Newton's third law partner of this force, giving its size, direction and the body it acts on.",
    "marks": 3,
    "ms": [
     "Gravitational force (1)",
     "of the book on the Earth (1)",
     "equal in size (to the weight) and upwards (1)"
    ],
    "kind": "recall",
    "ans": "The gravitational pull of the book on the Earth, equal to the book's weight, acting upwards.",
    "worked": [
     "A third-law pair is the same type of force, acting on the other body.",
     "So the partner is the gravitational force that the book exerts on the Earth: the same size as the weight, but upwards."
    ]
   },
   {
    "q": "An athlete pushes backwards on the starting blocks. Use Newton's third law to explain how this makes her accelerate forwards.",
    "marks": 2,
    "ms": [
     "The blocks exert an equal and opposite (forward) force on the athlete (Newton's third law) (1)",
     "This gives a resultant forward force on the athlete, so she accelerates (Newton's second law) (1)"
    ],
    "kind": "explain",
    "ans": "The blocks push forward on her with an equal force (N3), giving a forward resultant force, so she accelerates (N2).",
    "worked": [
     "Her foot pushes backwards on the blocks.",
     "By Newton's third law the blocks push forwards on her foot with an equal force.",
     "That is a forward resultant force on her, so she accelerates forwards (F = ma)."
    ]
   }
  ]
 },
 "ph-mech.7": {
  "title": "Momentum and its conservation in one dimension",
  "spec": "13, 14",
  "notes": [
   "Momentum is mass × velocity: \\(p = mv\\), unit kg m s⁻¹ (or N s). It is a vector, so give it a sign or a direction.",
   "The principle of conservation of linear momentum: in a closed system (no external resultant force), the total momentum before an interaction equals the total momentum after it.",
   "It follows from Newton's second and third laws: during a collision the two bodies push on each other with equal and opposite forces for the same time, so their changes in momentum are equal and opposite.",
   "Choose a positive direction and give velocities in the other direction a minus sign. If objects stick together, use their combined mass afterwards.",
   "Explosions and recoil: if everything starts at rest, the total momentum afterwards is still zero, so the parts move off in opposite directions with equal-sized momenta."
  ],
  "examples": [
   {
    "q": "A 0.20 kg trolley moving at 3.0 m s⁻¹ hits a stationary 0.30 kg trolley and they stick together. Find their speed afterwards.",
    "steps": [
     "Momentum before = 0.20 × 3.0 + 0.30 × 0 = 0.60 kg m s⁻¹.",
     "After: \\((0.20 + 0.30)v = 0.60\\), so \\(v = 1.2\\) m s⁻¹."
    ]
   }
  ],
  "terms": [
   "momentum",
   "conservation of momentum",
   "closed system",
   "collision",
   "recoil"
  ],
  "examiner": [
   "total momentum before = total momentum after",
   "no external forces act (closed system)",
   "momentum is a vector so take one direction as positive",
   "the forces are equal and opposite and act for the same time"
  ],
  "mistake": "Making both momenta positive when the bodies move in opposite directions, or saying 'momentum is conserved' without saying it is the total momentum of the system.",
  "questions": [
   {
    "q": "A 0.40 kg glider moving right at 0.50 m s⁻¹ collides with a 0.60 kg glider moving left at 0.30 m s⁻¹. They stick together. Calculate their velocity after the collision.",
    "marks": 3,
    "ms": [
     "Momentum before = 0.40 × 0.50 − 0.60 × 0.30 (= 0.020 kg m s⁻¹) (1)",
     "Combined mass 1.00 kg used (1)",
     "v = 0.020 m s⁻¹ to the right (1)"
    ],
    "kind": "calc",
    "ans": "0.020 m s⁻¹ to the right",
    "check": {
     "v": [
      0.02
     ],
     "unit": "m s^-1",
     "sf": 2
    },
    "worked": [
     "Take right as positive. Momentum before = 0.40 × 0.50 + 0.60 × (−0.30) = 0.20 − 0.18 = 0.020 kg m s⁻¹.",
     "After, the combined mass is 1.00 kg: 1.00v = 0.020.",
     "v = 0.020 m s⁻¹, positive, so to the right."
    ]
   },
   {
    "q": "A 60 kg skater at rest pushes a 40 kg skater, who moves off at 1.5 m s⁻¹. Calculate the recoil speed of the first skater.",
    "marks": 2,
    "ms": [
     "Total momentum before = 0, so 60v = 40 × 1.5 (1)",
     "v = 1.0 m s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "1.0 m s⁻¹",
    "check": {
     "v": [
      1.0
     ],
     "unit": "m s^-1",
     "sf": 2
    },
    "worked": [
     "Total momentum before = 0, so total momentum after = 0.",
     "60v = 40 × 1.5 = 60, so v = 1.0 m s⁻¹, in the opposite direction."
    ]
   },
   {
    "q": "Use Newton's laws to explain why momentum is conserved when two trolleys collide.",
    "marks": 3,
    "ms": [
     "By Newton's third law the forces on the two trolleys are equal and opposite (1)",
     "They act for the same time (1)",
     "So the changes in momentum (FΔt) are equal and opposite, and the total momentum is unchanged (1)"
    ],
    "kind": "explain",
    "ans": "Equal and opposite forces (N3) for the same time give equal and opposite changes in momentum.",
    "worked": [
     "During the collision trolley A pushes on B and B pushes on A with an equal and opposite force (third law).",
     "The contact lasts the same time for both.",
     "Change in momentum = FΔt (second law), so the changes are equal and opposite and add to zero: total momentum is conserved."
    ]
   }
  ]
 },
 "ph-mech.8": {
  "title": "Moments, centre of gravity and equilibrium",
  "spec": "15, 16",
  "notes": [
   "The moment of a force about a point is force × perpendicular distance from the point to the line of action of the force: \\(\\text{moment} = Fx\\), unit N m.",
   "If the force is at an angle, use the component perpendicular to the lever, or the perpendicular distance: moment = F × d sin θ, where θ is the angle between the force and the lever.",
   "The principle of moments: for a body in equilibrium, the sum of the clockwise moments about any point equals the sum of the anticlockwise moments about that point.",
   "For equilibrium there must also be no resultant force: upward forces = downward forces.",
   "The centre of gravity is the point where the whole weight of a body appears to act. For a uniform beam it is at the middle.",
   "Take moments about the point where an unknown force acts: that force then has no moment and drops out."
  ],
  "examples": [
   {
    "q": "A uniform 4.0 m plank of weight 200 N rests on supports at each end. A 600 N person stands 1.0 m from the left end. Find the force from the right support.",
    "steps": [
     "Take moments about the left support (that force has no moment).",
     "Clockwise: 600 × 1.0 + 200 × 2.0 = 1000 N m. Anticlockwise: R × 4.0.",
     "R = 1000 ÷ 4.0 = 250 N."
    ]
   }
  ],
  "terms": [
   "moment",
   "perpendicular distance",
   "principle of moments",
   "centre of gravity",
   "equilibrium",
   "pivot"
  ],
  "examiner": [
   "sum of clockwise moments = sum of anticlockwise moments",
   "about the same point",
   "no resultant force and no resultant moment",
   "perpendicular distance from the pivot to the line of action"
  ],
  "mistake": "Stating the principle of moments without the words 'sum of' and 'about the same point', or using the whole length of a door instead of the distance to its centre of gravity.",
  "questions": [
   {
    "q": "A uniform metre rule of weight 1.2 N is pivoted at its 30 cm mark. Where must a 2.0 N weight be hung to balance it?",
    "marks": 3,
    "ms": [
     "The rule's weight acts at 50 cm, 20 cm from the pivot (1)",
     "Moments: 2.0 × d = 1.2 × 0.20 (1)",
     "d = 0.12 m, so at the 18 cm mark (1)"
    ],
    "kind": "calc",
    "ans": "18 cm (the 18 cm mark, 12 cm from the pivot)",
    "check": {
     "v": [
      18.0
     ],
     "unit": "cm",
     "sf": 2,
     "hint": "the mark on the rule, in cm"
    },
    "worked": [
     "The rule's weight acts at its centre, the 50 cm mark, 0.20 m to the right of the pivot (clockwise).",
     "The 2.0 N weight must be on the left: 2.0 × d = 1.2 × 0.20 = 0.24 N m.",
     "d = 0.12 m, so hang it at 30 − 12 = 18 cm."
    ]
   },
   {
    "q": "A spanner 0.25 m long is pushed with a force of 80 N at 60° to the spanner. Calculate the moment about the nut.",
    "marks": 2,
    "ms": [
     "Perpendicular component 80 sin 60° or perpendicular distance 0.25 sin 60° (1)",
     "Moment = 17 N m (1)"
    ],
    "kind": "calc",
    "ans": "17 N m",
    "check": {
     "v": [
      17.3205
     ],
     "unit": "N m",
     "sf": 2
    },
    "worked": [
     "Moment = \\(F \\times d\\sin\\theta = 80 \\times 0.25 \\times \\sin 60° = 17.3\\) N m, about 17 N m."
    ]
   },
   {
    "q": "State the two conditions for a body to be in equilibrium.",
    "marks": 2,
    "ms": [
     "The resultant force is zero (in every direction) (1)",
     "The resultant moment about any point is zero (sum of clockwise moments = sum of anticlockwise moments) (1)"
    ],
    "kind": "recall",
    "ans": "No resultant force, and no resultant moment about any point.",
    "worked": [
     "Forces: the vector sum of all the forces is zero, so there is no acceleration.",
     "Moments: about any point, the total clockwise moment equals the total anticlockwise moment, so there is no turning."
    ]
   }
  ]
 },
 "ph-mech.9": {
  "title": "Work, kinetic energy and gravitational potential energy",
  "spec": "17, 18, 19",
  "notes": [
   "Work done is force × distance moved in the direction of the force: \\(\\Delta W = F\\Delta s\\). If the force is at θ to the motion, \\(\\Delta W = F\\Delta s\\cos\\theta\\). Unit: joule (J) = N m.",
   "Work done = energy transferred. A force perpendicular to the motion (such as the normal force on a car on a level road) does no work.",
   "Kinetic energy: \\(E_k = \\tfrac{1}{2}mv^2\\). Doubling the speed quadruples the kinetic energy.",
   "Change in gravitational potential energy near the Earth's surface: \\(\\Delta E_{grav} = mg\\Delta h\\), where Δh is the change in vertical height (not the distance along a slope).",
   "The area under a force–displacement graph is the work done."
  ],
  "examples": [
   {
    "q": "A box is dragged 12 m along the floor by a rope at 30° to the horizontal with a tension of 50 N. How much work does the rope do?",
    "steps": [
     "Only the horizontal component does work: \\(W = 50 \\times 12 \\times \\cos 30°\\).",
     "W = 520 J (519.6 J)."
    ]
   }
  ],
  "terms": [
   "work done",
   "joule",
   "kinetic energy",
   "gravitational potential energy",
   "energy transfer"
  ],
  "examiner": [
   "work done = force × distance moved in the direction of the force",
   "use the vertical height for the change in GPE",
   "the component of the force in the direction of motion",
   "work done is equal to the energy transferred"
  ],
  "mistake": "Using the distance along a slope in mgΔh, or squaring the mass instead of the speed in ½mv².",
  "questions": [
   {
    "q": "A 1500 kg car accelerates from 12 m s⁻¹ to 20 m s⁻¹. Calculate the increase in its kinetic energy.",
    "marks": 2,
    "ms": [
     "Use of Ek = ½mv² for both speeds (1)",
     "Increase = 1.9 × 10⁵ J (1)"
    ],
    "kind": "calc",
    "ans": "1.9 × 10⁵ J",
    "check": {
     "v": [
      192000.0
     ],
     "unit": "J",
     "sf": 2
    },
    "worked": [
     "Ek at 20 m s⁻¹ = ½ × 1500 × 20² = 300 000 J.",
     "Ek at 12 m s⁻¹ = ½ × 1500 × 12² = 108 000 J.",
     "Increase = 192 000 J, about 1.9 × 10⁵ J. (Don't square the change in speed.)"
    ]
   },
   {
    "q": "A 65 kg walker climbs a path 2.4 km long that rises 350 m vertically. Calculate the gain in her gravitational potential energy.",
    "marks": 2,
    "ms": [
     "Use of ΔE = mgΔh with Δh = 350 m (1)",
     "ΔE = 2.2 × 10⁵ J (1)"
    ],
    "kind": "calc",
    "ans": "2.2 × 10⁵ J",
    "check": {
     "v": [
      223178.0
     ],
     "unit": "J",
     "sf": 2
    },
    "worked": [
     "Only the vertical rise matters: ΔE = mgΔh = 65 × 9.81 × 350.",
     "ΔE = 223 000 J, about 2.2 × 10⁵ J."
    ]
   },
   {
    "q": "Explain why the normal contact force from the ground does no work on a car driving along a level road.",
    "marks": 2,
    "ms": [
     "The normal force is perpendicular (at 90°) to the direction of motion (1)",
     "There is no displacement in the direction of the force (cos 90° = 0), so W = 0 (1)"
    ],
    "kind": "explain",
    "ans": "It acts at 90° to the motion, so there is no movement in its direction.",
    "worked": [
     "Work = F s cos θ, where θ is the angle between the force and the displacement.",
     "The normal force is vertical and the car moves horizontally, so θ = 90° and cos 90° = 0: no work is done."
    ]
   }
  ]
 },
 "ph-mech.10": {
  "title": "Conservation of energy",
  "spec": "20",
  "notes": [
   "The principle of conservation of energy: energy cannot be created or destroyed, only transferred from one store to another. The total energy of a closed system is constant.",
   "Without resistive forces, the loss of gravitational potential energy equals the gain in kinetic energy: \\(mg\\Delta h = \\tfrac{1}{2}mv^2 - \\tfrac{1}{2}mu^2\\). The mass cancels.",
   "With resistive forces: loss of GPE = gain in KE + work done against resistive forces (energy dissipated as heat).",
   "Energy methods work for curved paths (slides, pendulums, roller coasters) where the acceleration is not constant, so the suvat equations can't be used.",
   "Work done against a resistive force = force × distance, so a resistive force can be found from the energy 'lost'."
  ],
  "examples": [
   {
    "q": "A child slides from rest down a slide with a vertical drop of 3.2 m. Ignoring friction, find her speed at the bottom.",
    "steps": [
     "\\(mg\\Delta h = \\tfrac{1}{2}mv^2\\), so \\(v = \\sqrt{2g\\Delta h}\\).",
     "\\(v = \\sqrt{2 \\times 9.81 \\times 3.2} = 7.9\\) m s⁻¹."
    ]
   }
  ],
  "terms": [
   "conservation of energy",
   "energy store",
   "dissipated",
   "resistive force",
   "closed system"
  ],
  "examiner": [
   "loss in gravitational potential energy = gain in kinetic energy",
   "the mass cancels",
   "work done against friction is transferred to thermal energy",
   "the acceleration is not constant so the equations of motion cannot be used"
  ],
  "mistake": "Using the equations of motion on a curved slide, where acceleration is not constant (this scored zero in a recent paper), or forgetting the initial kinetic energy.",
  "questions": [
   {
    "q": "A roller-coaster car passes the top of a hill 18 m high at 4.0 m s⁻¹. Ignoring friction, calculate its speed at the bottom (0 m).",
    "marks": 3,
    "ms": [
     "Use of mgΔh and ½mv² (1)",
     "½v² = ½(4.0)² + 9.81 × 18 (1)",
     "v = 19 m s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "19 m s⁻¹",
    "check": {
     "v": [
      19.2135
     ],
     "unit": "m s^-1",
     "sf": 2
    },
    "worked": [
     "Energy at the top = energy at the bottom (per kg, as m cancels).",
     "½v² = ½ × 4.0² + 9.81 × 18 = 8.0 + 176.6 = 184.6.",
     "\\(v = \\sqrt{369.2} = 19.2\\) m s⁻¹, about 19 m s⁻¹."
    ]
   },
   {
    "q": "A 70 kg cyclist freewheels from rest down a hill with a vertical drop of 25 m. At the bottom her speed is 15 m s⁻¹. The road is 300 m long. Calculate the average resistive force.",
    "marks": 4,
    "ms": [
     "Loss of GPE = 70 × 9.81 × 25 (= 17 200 J) (1)",
     "Gain in KE = ½ × 70 × 15² (= 7880 J) (1)",
     "Work against resistance = difference (= 9300 J) (1)",
     "F = 9300 ÷ 300 = 31 N (1)"
    ],
    "kind": "calc",
    "ans": "31 N",
    "check": {
     "v": [
      30.975
     ],
     "unit": "N",
     "sf": 2
    },
    "worked": [
     "Loss of GPE = 70 × 9.81 × 25 = 17 168 J.",
     "Gain in KE = ½ × 70 × 15² = 7875 J.",
     "Energy dissipated = 17 168 − 7875 = 9293 J.",
     "Work = force × distance, so F = 9293 ÷ 300 = 31 N."
    ]
   }
  ]
 },
 "ph-mech.11": {
  "title": "Power and efficiency",
  "spec": "21, 22",
  "notes": [
   "Power is the rate of doing work or transferring energy: \\(P = \\dfrac{E}{t} = \\dfrac{W}{t}\\). Unit: watt (W) = J s⁻¹.",
   "For a force moving an object at constant velocity, \\(P = Fv\\) (since W = Fs and s/t = v).",
   "Efficiency = useful energy output ÷ total energy input = useful power output ÷ total power input. Multiply by 100 for a percentage. It can never exceed 1 (100%).",
   "Total input = useful output + wasted output. Don't add the wasted energy to the input.",
   "When a motor lifts a load at a steady speed, its useful output power is the rate of gain of GPE: mgΔh ÷ t."
  ],
  "examples": [
   {
    "q": "A motor lifts a 40 kg load through 6.0 m in 12 s. The motor's input power is 300 W. Find its efficiency.",
    "steps": [
     "Useful output power = mgΔh ÷ t = 40 × 9.81 × 6.0 ÷ 12 = 196 W.",
     "Efficiency = 196 ÷ 300 = 0.65 (65%)."
    ]
   }
  ],
  "terms": [
   "power",
   "watt",
   "efficiency",
   "useful output",
   "total input",
   "wasted energy"
  ],
  "examiner": [
   "efficiency = useful output ÷ total input",
   "power = work done ÷ time",
   "rate of energy transfer",
   "P = Fv at constant velocity"
  ],
  "mistake": "Using wasted power as the useful output, or adding the wasted power to the input (examiners saw both in recent papers).",
  "questions": [
   {
    "q": "A car's engine provides a driving force of 2.4 kN while the car travels at a constant 25 m s⁻¹. Calculate the useful power output.",
    "marks": 2,
    "ms": [
     "Use of P = Fv (1)",
     "P = 6.0 × 10⁴ W (60 kW) (1)"
    ],
    "kind": "calc",
    "ans": "6.0 × 10⁴ W",
    "check": {
     "v": [
      60000.0
     ],
     "unit": "W",
     "sf": 2
    },
    "worked": [
     "At constant velocity the work done per second is force × distance per second, so P = Fv.",
     "P = 2400 × 25 = 60 000 W = 60 kW."
    ]
   },
   {
    "q": "A hydroelectric station has water falling 120 m through its turbines at 80 m³ s⁻¹. Its electrical output is 75 MW. Density of water = 1000 kg m⁻³. Calculate its efficiency.",
    "marks": 3,
    "ms": [
     "Mass per second = 80 000 kg (1)",
     "Input power = 80 000 × 9.81 × 120 (= 94 MW) (1)",
     "Efficiency = 0.80 or 80% (1)"
    ],
    "kind": "calc",
    "ans": "80% (0.80)",
    "check": {
     "v": [
      79.6381
     ],
     "unit": "%",
     "sf": 2
    },
    "worked": [
     "Mass of water per second = 80 × 1000 = 80 000 kg s⁻¹.",
     "Input power = rate of loss of GPE = 80 000 × 9.81 × 120 = 9.42 × 10⁷ W.",
     "Efficiency = 75 × 10⁶ ÷ 9.42 × 10⁷ = 0.80, or 80%."
    ]
   }
  ]
 },
 "ph-mat.0": {
  "title": "Density and upthrust",
  "spec": "23, 24",
  "notes": [
   "Density is mass per unit volume: \\(\\rho = \\dfrac{m}{V}\\), unit kg m⁻³. 1 g cm⁻³ = 1000 kg m⁻³.",
   "Volumes: cuboid = l × w × h; cylinder = \\(\\pi r^2 l\\); sphere = \\(\\tfrac{4}{3}\\pi r^3\\). Use the radius, and convert cm³ to m³ by × 10⁻⁶.",
   "Upthrust is the upward force a fluid exerts on an object in it. Upthrust = weight of fluid displaced (Archimedes' principle): U = ρ_fluid × V_displaced × g.",
   "A floating object is in equilibrium: upthrust = weight. It sinks until it displaces its own weight of fluid.",
   "Upthrust exists because fluid pressure increases with depth, so the push upwards on the bottom of the object is greater than the push down on its top."
  ],
  "examples": [
   {
    "q": "A steel ball of radius 1.0 cm is fully submerged in water. Find the upthrust on it. (Density of water = 1000 kg m⁻³)",
    "steps": [
     "Volume = \\(\\tfrac{4}{3}\\pi (0.010)^3 = 4.19 \\times 10^{-6}\\) m³.",
     "Mass of water displaced = 1000 × 4.19 × 10⁻⁶ = 4.19 × 10⁻³ kg.",
     "Upthrust = weight of water displaced = 4.19 × 10⁻³ × 9.81 = 0.041 N."
    ]
   }
  ],
  "terms": [
   "density",
   "upthrust",
   "displaced fluid",
   "Archimedes' principle",
   "floating",
   "equilibrium"
  ],
  "examiner": [
   "upthrust equals the weight of fluid displaced",
   "upthrust equals weight when floating",
   "pressure increases with depth",
   "convert cm³ to m³"
  ],
  "mistake": "Using the diameter as the radius, squaring instead of cubing r for a sphere, or writing that the object 'replaces' the fluid instead of displacing it.",
  "questions": [
   {
    "q": "A block of wood 0.20 m × 0.10 m × 0.050 m has a mass of 0.60 kg. Calculate its density.",
    "marks": 2,
    "ms": [
     "V = 1.0 × 10⁻³ m³ (1)",
     "ρ = 600 kg m⁻³ (1)"
    ],
    "kind": "calc",
    "ans": "600 kg m⁻³",
    "check": {
     "v": [
      600.0
     ],
     "unit": "kg m^-3",
     "sf": 2
    },
    "worked": [
     "V = 0.20 × 0.10 × 0.050 = 1.0 × 10⁻³ m³.",
     "ρ = m ÷ V = 0.60 ÷ 1.0 × 10⁻³ = 600 kg m⁻³."
    ]
   },
   {
    "q": "This block floats in water of density 1000 kg m⁻³. Calculate the volume of the block below the surface.",
    "marks": 2,
    "ms": [
     "Upthrust = weight, so mass of water displaced = 0.60 kg (1)",
     "V = 6.0 × 10⁻⁴ m³ (1)"
    ],
    "kind": "calc",
    "ans": "6.0 × 10⁻⁴ m³",
    "check": {
     "v": [
      0.0006
     ],
     "unit": "m^3",
     "sf": 2
    },
    "worked": [
     "Floating: upthrust = weight, so the block displaces 0.60 kg of water.",
     "V = 0.60 ÷ 1000 = 6.0 × 10⁻⁴ m³ (60% of the block)."
    ]
   },
   {
    "q": "Explain why a submerged object experiences an upthrust.",
    "marks": 2,
    "ms": [
     "Pressure in a fluid increases with depth (1)",
     "So the force on the bottom surface (upwards) is greater than the force on the top surface (downwards) (1)"
    ],
    "kind": "explain",
    "ans": "The fluid pressure at the bottom of the object is greater than at the top, so the upward force is greater.",
    "worked": [
     "Fluid pressure increases with depth.",
     "The bottom of the object is deeper than its top, so the fluid pushes up on it harder than it pushes down on the top. The difference is the upthrust."
    ]
   }
  ]
 },
 "ph-mat.1": {
  "title": "Viscosity, Stokes' law and core practical 2",
  "spec": "25, 26",
  "notes": [
   "Stokes' law gives the viscous drag on a small sphere moving through a fluid: \\(F = 6\\pi\\eta rv\\), where η is the viscosity (unit Pa s), r the radius and v the speed.",
   "It applies only to small spheres moving slowly, with laminar (streamlined) flow. At higher speeds the flow becomes turbulent and the drag is larger.",
   "Viscosity depends strongly on temperature: for liquids, viscosity decreases as temperature increases (warm oil flows more easily).",
   "At terminal velocity a falling ball has weight = upthrust + viscous drag: \\(mg = U + 6\\pi\\eta rv\\). Rearranged: \\(\\eta = \\dfrac{mg - U}{6\\pi rv}\\).",
   "Core practical 2 (falling-ball method): drop ball bearings into a tall tube of oil. Mark two bands well below the surface, so the ball has reached terminal velocity, and time the fall between them (or use a video). Measure the ball's diameter with a micrometer.",
   "Check terminal velocity has been reached by timing two equal sections: the times should be equal. Keep the temperature constant, and use a wide tube so the walls don't affect the flow."
  ],
  "examples": [
   {
    "q": "A sphere of radius 2.0 mm moves at 0.050 m s⁻¹ through oil of viscosity 0.80 Pa s. Find the viscous drag.",
    "steps": [
     "\\(F = 6\\pi\\eta rv = 6\\pi \\times 0.80 \\times 2.0 \\times 10^{-3} \\times 0.050\\).",
     "F = 1.5 × 10⁻³ N."
    ]
   }
  ],
  "terms": [
   "viscosity",
   "viscous drag",
   "Stokes' law",
   "laminar flow",
   "turbulent flow",
   "terminal velocity"
  ],
  "examiner": [
   "small sphere, low speed, laminar flow",
   "viscosity decreases as temperature increases",
   "weight = upthrust + viscous drag at terminal velocity",
   "start timing well below the surface so terminal velocity has been reached"
  ],
  "mistake": "Using the diameter for r (which doubles the answer), using the sphere's area instead of its volume when finding its weight, or forgetting the upthrust.",
  "questions": [
   {
    "q": "A steel ball of radius 1.5 mm falls at a terminal velocity of 0.12 m s⁻¹ through glycerol. The weight of the ball is 1.09 × 10⁻³ N and the upthrust is 1.75 × 10⁻⁴ N. Calculate the viscosity of the glycerol.",
    "marks": 3,
    "ms": [
     "Drag = weight − upthrust (= 9.15 × 10⁻⁴ N) (1)",
     "Use of F = 6πηrv (1)",
     "η = 0.27 Pa s (1)"
    ],
    "kind": "calc",
    "ans": "0.27 Pa s",
    "check": {
     "v": [
      0.269679
     ],
     "unit": "Pa s",
     "sf": 2
    },
    "worked": [
     "At terminal velocity: drag = 1.09 × 10⁻³ − 1.75 × 10⁻⁴ = 9.15 × 10⁻⁴ N.",
     "\\(\\eta = \\dfrac{F}{6\\pi rv} = \\dfrac{9.15 \\times 10^{-4}}{6\\pi \\times 1.5 \\times 10^{-3} \\times 0.12}\\).",
     "η = 0.27 Pa s."
    ]
   },
   {
    "q": "State two conditions for Stokes' law to apply.",
    "marks": 2,
    "ms": [
     "Small sphere / spherical object (1)",
     "Laminar (non-turbulent) flow, i.e. low speed (1)"
    ],
    "kind": "recall",
    "ans": "A small sphere moving slowly with laminar flow.",
    "worked": [
     "Stokes' law is derived for a sphere, so the object must be small and spherical.",
     "The flow around it must be laminar, which needs a low speed."
    ]
   },
   {
    "q": "A student repeats the falling-ball experiment with the oil warmer. Explain how the time taken to fall between the markers changes.",
    "marks": 3,
    "ms": [
     "Viscosity of the oil decreases as temperature increases (1)",
     "So the viscous drag at a given speed is less (1)",
     "Terminal velocity is greater, so the time decreases (1)"
    ],
    "kind": "explain",
    "ans": "The time decreases.",
    "worked": [
     "Warmer oil has a lower viscosity.",
     "Drag = 6πηrv, so for the same speed the drag is smaller.",
     "The ball must reach a higher speed before drag balances weight − upthrust, so the terminal velocity is higher and the fall takes less time."
    ]
   }
  ]
 },
 "ph-mat.2": {
  "title": "Hooke's law and force–extension graphs",
  "spec": "27, 29",
  "notes": [
   "Hooke's law: the extension of a spring or wire is proportional to the force applied, up to the limit of proportionality: \\(\\Delta F = k\\Delta x\\). k is the stiffness (spring constant), unit N m⁻¹.",
   "On a force–extension graph, the gradient of the straight section is k. Beyond the limit of proportionality the line curves.",
   "Elastic deformation: the object returns to its original shape when the force is removed. Plastic deformation: it is permanently deformed, even after the force is removed.",
   "The elastic limit is the largest force that can be applied without permanent deformation. For a metal wire, the yield point is where it suddenly extends a lot for little extra force.",
   "Springs in series: the extensions add, so the combination is less stiff. Springs side by side (parallel) share the load, so the combination is stiffer."
  ],
  "examples": [
   {
    "q": "A spring of natural length 12.0 cm has k = 40 N m⁻¹. How long is it when a 2.0 N weight hangs from it?",
    "steps": [
     "\\(\\Delta x = \\dfrac{\\Delta F}{k} = \\dfrac{2.0}{40} = 0.050\\) m = 5.0 cm.",
     "New length = 12.0 + 5.0 = 17.0 cm."
    ]
   }
  ],
  "terms": [
   "Hooke's law",
   "stiffness",
   "extension",
   "limit of proportionality",
   "elastic limit",
   "plastic deformation"
  ],
  "examiner": [
   "extension is proportional to force up to the limit of proportionality",
   "returns to its original length when the force is removed",
   "permanent deformation",
   "the gradient of the force–extension graph is the stiffness"
  ],
  "mistake": "Giving the extension when the question asks for the new length (add the original length), or defining elastic deformation without saying 'when the force is removed'.",
  "questions": [
   {
    "q": "A spring extends by 3.0 cm when a 6.0 N load hangs from it. Calculate its stiffness.",
    "marks": 2,
    "ms": [
     "Use of ΔF = kΔx with Δx in metres (1)",
     "k = 200 N m⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "200 N m⁻¹",
    "check": {
     "v": [
      200.0
     ],
     "unit": "N m^-1",
     "sf": 2
    },
    "worked": [
     "Δx = 3.0 cm = 0.030 m.",
     "k = 6.0 ÷ 0.030 = 200 N m⁻¹."
    ]
   },
   {
    "q": "Two of these springs are joined end to end (in series) and a 6.0 N load is hung from the bottom. Calculate the total extension.",
    "marks": 2,
    "ms": [
     "Each spring carries 6.0 N and extends 3.0 cm (1)",
     "Total extension = 6.0 cm (1)"
    ],
    "kind": "calc",
    "ans": "6.0 cm (0.060 m)",
    "check": {
     "v": [
      0.06
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "In series each spring carries the full 6.0 N load.",
     "Each extends 3.0 cm, so the total is 6.0 cm: the pair has half the stiffness (100 N m⁻¹)."
    ]
   },
   {
    "q": "Explain the difference between elastic and plastic deformation.",
    "marks": 2,
    "ms": [
     "Elastic: the material returns to its original shape/length when the force is removed (1)",
     "Plastic: the material is permanently deformed / does not return to its original shape when the force is removed (1)"
    ],
    "kind": "compare",
    "ans": "Elastic: back to original length when the force is removed. Plastic: permanently deformed.",
    "worked": [
     "In elastic deformation the object goes back to its original shape and size once the force is removed.",
     "In plastic deformation it stays permanently stretched or bent after the force is removed."
    ]
   }
  ]
 },
 "ph-mat.3": {
  "title": "Stress, strain, the Young modulus and core practical 3",
  "spec": "28, 30, 31",
  "notes": [
   "Tensile stress \\(\\sigma = \\dfrac{F}{A}\\) (unit Pa = N m⁻²), where A is the cross-sectional area: \\(A = \\dfrac{\\pi d^2}{4}\\) for a wire of diameter d.",
   "Tensile strain \\(\\varepsilon = \\dfrac{\\Delta x}{x}\\), extension ÷ original length. It has no unit.",
   "Young modulus \\(E = \\dfrac{\\sigma}{\\varepsilon} = \\dfrac{Fx}{A\\Delta x}\\), unit Pa. It is the gradient of the straight part of a stress–strain graph and is a property of the material, not the sample.",
   "On a stress–strain graph: the limit of proportionality ends the straight part; the yield point is where plastic flow begins; the breaking stress (ultimate tensile stress) is the highest stress the material can take.",
   "Brittle materials (glass) break with little or no plastic deformation. Ductile materials (copper) can be drawn into wires: they show large plastic deformation.",
   "Core practical 3: a long thin wire is clamped at one end and loaded over a pulley. Measure the original length with a metre rule, the diameter with a micrometer at several points and orientations, and the extension with a marker against a scale (or a vernier). Wear goggles in case the wire snaps."
  ],
  "examples": [
   {
    "q": "A steel wire 2.00 m long and 0.50 mm in diameter stretches 1.2 mm under a 40 N load. Find the Young modulus.",
    "steps": [
     "\\(A = \\dfrac{\\pi (0.50 \\times 10^{-3})^2}{4} = 1.96 \\times 10^{-7}\\) m².",
     "Stress = 40 ÷ 1.96 × 10⁻⁷ = 2.04 × 10⁸ Pa.",
     "Strain = 1.2 × 10⁻³ ÷ 2.00 = 6.0 × 10⁻⁴.",
     "E = 2.04 × 10⁸ ÷ 6.0 × 10⁻⁴ = 3.4 × 10¹¹ Pa."
    ]
   }
  ],
  "terms": [
   "stress",
   "strain",
   "Young modulus",
   "breaking stress",
   "brittle",
   "ductile"
  ],
  "examiner": [
   "Young modulus = stress ÷ strain",
   "the gradient of the linear region of the stress–strain graph",
   "measure the diameter in several places with a micrometer",
   "a long, thin wire gives a larger extension"
  ],
  "mistake": "Using the radius as the diameter (or the reverse), not squaring it, multiplying stress by strain, or converting MPa to Pa wrongly.",
  "questions": [
   {
    "q": "A copper wire of diameter 0.40 mm and length 1.50 m carries a tension of 25 N. The Young modulus of copper is 1.2 × 10¹¹ Pa. Calculate the extension of the wire.",
    "marks": 3,
    "ms": [
     "A = π(0.20 × 10⁻³)² (= 1.26 × 10⁻⁷ m²) (1)",
     "Use of E = Fx ÷ AΔx (1)",
     "Δx = 2.5 × 10⁻³ m (2.5 mm) (1)"
    ],
    "kind": "calc",
    "ans": "2.5 × 10⁻³ m",
    "check": {
     "v": [
      0.0024868
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "\\(A = \\pi r^2 = \\pi (0.20 \\times 10^{-3})^2 = 1.257 \\times 10^{-7}\\) m².",
     "\\(\\Delta x = \\dfrac{Fx}{AE} = \\dfrac{25 \\times 1.50}{1.257 \\times 10^{-7} \\times 1.2 \\times 10^{11}}\\).",
     "Δx = 2.49 × 10⁻³ m, about 2.5 mm."
    ]
   },
   {
    "q": "Explain why the wire in core practical 3 is long and thin.",
    "marks": 2,
    "ms": [
     "A large original length and small area give a larger extension for the same load (1)",
     "So the percentage uncertainty in the extension is smaller (1)"
    ],
    "kind": "practical",
    "ans": "To make the extension large, so its percentage uncertainty is small.",
    "worked": [
     "Extension Δx = Fx ÷ AE, so a long wire (large x) with a small area A stretches more.",
     "A larger extension measured with the same ruler has a smaller percentage uncertainty."
    ]
   },
   {
    "q": "A thread breaks at a stress of 450 MPa. Its diameter is 0.12 mm. Calculate the force needed to break it.",
    "marks": 2,
    "ms": [
     "A = π(0.06 × 10⁻³)² and use of F = σA (1)",
     "F = 5.1 N (1)"
    ],
    "kind": "calc",
    "ans": "5.1 N",
    "check": {
     "v": [
      5.08938
     ],
     "unit": "N",
     "sf": 2
    },
    "worked": [
     "\\(A = \\pi (0.060 \\times 10^{-3})^2 = 1.131 \\times 10^{-8}\\) m².",
     "F = σA = 450 × 10⁶ × 1.131 × 10⁻⁸ = 5.09 N, about 5.1 N."
    ]
   }
  ]
 },
 "ph-mat.4": {
  "title": "Elastic strain energy",
  "spec": "32",
  "notes": [
   "When a material is stretched elastically, the work done is stored as elastic strain energy. For a material obeying Hooke's law: \\(\\Delta E_{el} = \\tfrac{1}{2}F\\Delta x = \\tfrac{1}{2}k(\\Delta x)^2\\).",
   "In general the elastic strain energy is the area under the force–extension graph, up to the extension reached. For a curved graph, count squares or split into shapes.",
   "The area under a stress–strain graph is the energy stored per unit volume (J m⁻³), not the energy itself: multiply by the volume of the sample.",
   "If loading and unloading graphs differ (as for rubber), the area between them is the energy transferred to thermal energy in one cycle. If the material is deformed plastically, some work is not recovered."
  ],
  "examples": [
   {
    "q": "A spring of stiffness 250 N m⁻¹ is stretched by 8.0 cm. How much elastic strain energy does it store?",
    "steps": [
     "\\(E = \\tfrac{1}{2}k(\\Delta x)^2 = \\tfrac{1}{2} \\times 250 \\times 0.080^2\\).",
     "E = 0.80 J."
    ]
   }
  ],
  "terms": [
   "elastic strain energy",
   "area under the graph",
   "work done",
   "hysteresis",
   "energy per unit volume"
  ],
  "examiner": [
   "the area under the force–extension graph",
   "only up to the limit of proportionality for ½FΔx",
   "energy per unit volume is the area under the stress–strain graph",
   "convert cm to m"
  ],
  "mistake": "Using the full force–extension rectangle (FΔx) instead of the triangle (½FΔx), forgetting to convert cm or mm to m, or saying the area under a stress–strain graph is the energy (it is energy per unit volume).",
  "questions": [
   {
    "q": "A wire obeys Hooke's law up to a force of 80 N, when its extension is 1.6 mm. Calculate the elastic strain energy stored at this point.",
    "marks": 2,
    "ms": [
     "Use of E = ½FΔx with Δx in m (1)",
     "E = 0.064 J (1)"
    ],
    "kind": "calc",
    "ans": "0.064 J",
    "check": {
     "v": [
      0.064
     ],
     "unit": "J",
     "sf": 2
    },
    "worked": [
     "\\(E = \\tfrac{1}{2}F\\Delta x = \\tfrac{1}{2} \\times 80 \\times 1.6 \\times 10^{-3}\\).",
     "E = 0.064 J."
    ]
   },
   {
    "q": "The stress–strain graph of a rubber cord is a straight line up to a stress of 2.0 MPa at a strain of 0.40. The cord has a volume of 5.0 × 10⁻⁵ m³. Calculate the energy stored in the cord at this stress.",
    "marks": 3,
    "ms": [
     "Energy per unit volume = ½ × 2.0 × 10⁶ × 0.40 (= 4.0 × 10⁵ J m⁻³) (1)",
     "Multiply by the volume (1)",
     "E = 20 J (1)"
    ],
    "kind": "calc",
    "ans": "20 J",
    "check": {
     "v": [
      20.0
     ],
     "unit": "J",
     "sf": 2
    },
    "worked": [
     "Energy per unit volume = area under the stress–strain line = ½ × 2.0 × 10⁶ × 0.40 = 4.0 × 10⁵ J m⁻³.",
     "Energy = 4.0 × 10⁵ × 5.0 × 10⁻⁵ = 20 J."
    ]
   }
  ]
 }
});
window.MCQ_PHYS = window.MCQ_PHYS || {};
Object.assign(MCQ_PHYS, {
 "ph-mech.0": [
  "A car accelerates uniformly from rest at 2.0 m s⁻² for 5.0 s. How far does it travel?",
  [
   "25 m",
   "10 m",
   "50 m",
   "20 m"
  ],
  0,
  "s = ut + ½at² = 0 + ½ × 2.0 × 5.0² = 25 m. 50 m forgets the ½, and 10 m is the final velocity in m s⁻¹."
 ],
 "ph-mech.1": [
  "What does the area under an acceleration–time graph represent?",
  [
   "Change in velocity",
   "Displacement",
   "Change in acceleration",
   "Distance travelled"
  ],
  0,
  "Area = acceleration × time, and a × t = change in velocity. The area under a velocity–time graph is displacement."
 ],
 "ph-mech.2": [
  "Which list contains only vector quantities?",
  [
   "weight, momentum, acceleration",
   "mass, velocity, force",
   "speed, displacement, energy",
   "work, power, weight"
  ],
  0,
  "Weight (a force), momentum and acceleration all have direction. Mass, speed, energy, work and power are scalars."
 ],
 "ph-mech.3": [
  "A projectile is at the top of its path. Ignoring air resistance, which statement is correct?",
  [
   "Its vertical velocity is zero and its acceleration is g downwards",
   "Its velocity is zero and its acceleration is zero",
   "Its acceleration is zero and its speed is a minimum",
   "Its horizontal velocity is zero"
  ],
  0,
  "At the top only the vertical velocity is zero. Gravity still acts, so the acceleration is g downwards, and the horizontal velocity is unchanged."
 ],
 "ph-mech.4": [
  "A lorry moves along a straight level road at constant velocity. Which statement is true?",
  [
   "The resultant force on the lorry is zero",
   "The driving force is greater than the resistive forces",
   "There are no forces acting on the lorry",
   "The lorry is accelerating slowly"
  ],
  0,
  "Constant velocity means zero acceleration, so by Newton's first law the forces balance: driving force equals resistive force."
 ],
 "ph-mech.5": [
  "A student plots h against t² for a falling ball. What is the gradient?",
  [
   "g/2",
   "g",
   "2g",
   "√g"
  ],
  0,
  "h = ½gt² has the form y = mx with x = t², so the gradient is ½g. Double it to find g."
 ],
 "ph-mech.6": [
  "A ball hangs at rest from a string. Which pair of forces is a Newton's third law pair?",
  [
   "The pull of the Earth on the ball and the pull of the ball on the Earth",
   "The weight of the ball and the tension in the string",
   "The tension in the string and the pull of the ball on the Earth",
   "The weight of the ball and the normal force from the ceiling"
  ],
  0,
  "A third-law pair is the same type of force on two different bodies. Weight and tension both act on the ball, so they are balanced forces, not a third-law pair."
 ],
 "ph-mech.7": [
  "A gun fires a bullet. Which statement about the gun and bullet is correct?",
  [
   "Their momenta are equal in size and opposite in direction",
   "Their velocities are equal and opposite",
   "Their kinetic energies are equal",
   "The total momentum after firing is the bullet's momentum"
  ],
  0,
  "The total momentum before was zero, so afterwards the gun's momentum is equal and opposite to the bullet's. The lighter bullet has far more kinetic energy."
 ],
 "ph-mech.8": [
  "Why is the moment of a force zero when you take moments about the point where it acts?",
  [
   "The perpendicular distance to its line of action is zero",
   "The force is balanced by another force",
   "Forces at a pivot are always zero",
   "Moments are only taken for weights"
  ],
  0,
  "Moment = force × perpendicular distance. A force acting through the chosen point has zero distance, so it drops out of the equation."
 ],
 "ph-mech.9": [
  "The speed of a ball doubles. What happens to its kinetic energy?",
  [
   "It is multiplied by 4",
   "It doubles",
   "It is multiplied by √2",
   "It stays the same"
  ],
  0,
  "Ek = ½mv² depends on v², so doubling v multiplies Ek by 2² = 4."
 ],
 "ph-mech.10": [
  "A ball is dropped from 5.0 m. Ignoring air resistance, which is its speed just before landing?",
  [
   "9.9 m s⁻¹",
   "49 m s⁻¹",
   "98 m s⁻¹",
   "7.0 m s⁻¹"
  ],
  0,
  "mgh = ½mv², so v = √(2gh) = √(2 × 9.81 × 5.0) = 9.9 m s⁻¹. 98 forgets the square root."
 ],
 "ph-mech.11": [
  "A lamp transfers 60 J of energy each second, of which 9 J is light. What is its efficiency?",
  [
   "15%",
   "85%",
   "6.7%",
   "51%"
  ],
  0,
  "Efficiency = useful output ÷ total input = 9 ÷ 60 = 0.15 = 15%."
 ],
 "ph-mat.0": [
  "A 2.0 N object is fully submerged and displaces 0.50 N of water. What happens?",
  [
   "It sinks, because its weight is greater than the upthrust",
   "It floats, because upthrust always balances weight",
   "It rises, because upthrust is upwards",
   "It stays still at any depth"
  ],
  0,
  "Upthrust = weight of fluid displaced = 0.50 N, less than the 2.0 N weight, so there is a resultant downward force of 1.5 N and it sinks."
 ],
 "ph-mat.1": [
  "Why are the timing marks in the falling-ball experiment placed well below the oil surface?",
  [
   "So the ball has reached terminal velocity before timing starts",
   "So the oil there is less viscous",
   "So that upthrust is larger lower down",
   "So that Stokes' law no longer applies"
  ],
  0,
  "The ball accelerates at first. The method needs the terminal velocity, so timing starts only once the speed is constant (check with two equal sections)."
 ],
 "ph-mat.2": [
  "What does the gradient of the straight part of a force–extension graph give?",
  [
   "The stiffness k",
   "The Young modulus",
   "The elastic strain energy",
   "The breaking stress"
  ],
  0,
  "ΔF = kΔx, so force ÷ extension (the gradient) is k. The Young modulus is the gradient of a stress–strain graph."
 ],
 "ph-mat.3": [
  "What is the unit of the Young modulus?",
  [
   "Pa",
   "N m⁻¹",
   "No unit",
   "J m⁻³"
  ],
  0,
  "Young modulus = stress ÷ strain. Stress is in Pa and strain has no unit, so E is in Pa (N m⁻²). N m⁻¹ is the unit of stiffness."
 ],
 "ph-mat.4": [
  "A rubber band's loading and unloading curves enclose an area. What does this area represent?",
  [
   "Energy transferred to thermal energy in one cycle",
   "Elastic strain energy stored at the maximum extension",
   "The work done to break the band",
   "The stiffness of the band"
  ],
  0,
  "More work is done stretching rubber than it gives back on unloading. The difference, the area between the curves, is dissipated as thermal energy (hysteresis)."
 ]
});
