/* LESSONS: Physics Unit 4 (WPH14, Further Mechanics, Fields and Particles). Written for this app, mapped to the 2018 Pearson IAL
   specification (statement numbers in each lesson's spec field); every numerical answer is recomputed when the file is built.
   Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ph-fmech.0": {
  "title": "Impulse, force and change in momentum (core practical 9)",
  "spec": "81, 82",
  "notes": [
   "Newton's second law in its general form: the resultant force equals the rate of change of momentum, \\(F = \\dfrac{\\Delta p}{\\Delta t}\\).",
   "Impulse = \\(F\\Delta t = \\Delta p\\), unit N s (= kg m s⁻¹). The area under a force–time graph is the impulse, the change in momentum.",
   "For a given change in momentum, a longer contact time means a smaller average force. This is why crumple zones, airbags, padded gloves and bending your knees on landing reduce injury.",
   "When an object rebounds, the change in momentum includes the reversal: a ball hitting a wall at +v and bouncing back at −v has Δp = −2mv.",
   "Core practical 9: a trolley is pulled by a constant force (from a newtonmeter or a falling mass) and light gates measure the velocity before and after, or the time of the push. Compare FΔt with mΔv; a graph of Δp against FΔt (or Ft) should be a straight line through the origin with gradient 1. A force sensor and data logger can record the force–time graph during a collision."
  ],
  "examples": [
   {
    "q": "A 0.15 kg ball hits a wall at 20 m s⁻¹ and rebounds at 15 m s⁻¹. Contact lasts 0.010 s. Find the average force on the ball.",
    "steps": [
     "Take the rebound direction as positive: Δp = 0.15 × 15 − 0.15 × (−20) = 5.25 kg m s⁻¹.",
     "F = Δp ÷ Δt = 5.25 ÷ 0.010 = 525 N, about 530 N (away from the wall)."
    ]
   }
  ],
  "terms": [
   "impulse",
   "rate of change of momentum",
   "force–time graph",
   "contact time",
   "N s"
  ],
  "examiner": [
   "force equals the rate of change of momentum",
   "increases the time of the collision so the force is smaller for the same change in momentum",
   "area under the force–time graph is the change in momentum",
   "the change in velocity includes the change in direction"
  ],
  "mistake": "Forgetting the direction change when a ball rebounds (subtracting speeds instead of adding them), or explaining safety features with 'friction' and not mentioning that the change in momentum is the same.",
  "questions": [
   {
    "q": "A 70 kg gymnast lands on a mat at 6.0 m s⁻¹ and is brought to rest in 0.35 s. Calculate the average resultant force on her.",
    "marks": 2,
    "ms": [
     "Δp = 70 × 6.0 (= 420 kg m s⁻¹) (1)",
     "F = 1200 N (1)"
    ],
    "kind": "calc",
    "ans": "1200 N",
    "check": {
     "v": [
      1200.0
     ],
     "unit": "N",
     "sf": 2
    },
    "worked": [
     "Δp = mΔv = 70 × 6.0 = 420 kg m s⁻¹.",
     "F = Δp ÷ Δt = 420 ÷ 0.35 = 1200 N."
    ]
   },
   {
    "q": "A tennis ball of mass 0.058 kg arrives at a racket at 25 m s⁻¹ and leaves in the opposite direction at 35 m s⁻¹. Calculate the impulse on the ball.",
    "marks": 2,
    "ms": [
     "Δv = 60 m s⁻¹ (directions taken into account) (1)",
     "Impulse = 3.5 N s (1)"
    ],
    "kind": "calc",
    "ans": "3.5 N s",
    "check": {
     "v": [
      3.48
     ],
     "unit": "N s",
     "sf": 2
    },
    "worked": [
     "Taking the outgoing direction as positive: Δv = 35 − (−25) = 60 m s⁻¹.",
     "Impulse = mΔv = 0.058 × 60 = 3.48 N s, about 3.5 N s."
    ]
   },
   {
    "q": "Explain how an airbag reduces the force on a driver in a crash.",
    "marks": 3,
    "ms": [
     "The driver's change in momentum is the same (from the same speed to rest) (1)",
     "The airbag increases the time taken to stop (1)",
     "F = Δp/Δt so the force is smaller (1)"
    ],
    "kind": "explain",
    "ans": "Same change in momentum over a longer time, so a smaller force.",
    "worked": [
     "The driver goes from the same speed to rest either way, so the change in momentum is fixed.",
     "The airbag compresses, making the stopping time longer.",
     "F = Δp ÷ Δt, so a longer Δt gives a smaller force."
    ]
   }
  ]
 },
 "ph-fmech.1": {
  "title": "Momentum in two dimensions (core practical 10)",
  "spec": "83, 84",
  "notes": [
   "Momentum is a vector, so in two dimensions it is conserved separately in each of two perpendicular directions.",
   "Method: choose x and y axes (usually along and perpendicular to the original motion). Resolve every momentum into components. Total x-momentum before = total x-momentum after; the same for y.",
   "Then combine the components of the unknown momentum with Pythagoras, and find its direction with \\(\\tan\\theta\\).",
   "If one object is initially at rest and the other initially moves along x, the total y-momentum is zero both before and after: the y-components of the two objects afterwards are equal and opposite.",
   "Core practical 10: roll ball bearings (or pucks) across a table and film the collision from above with a scale in view. Use video analysis software (ICT) to find each ball's velocity before and after from its position frame by frame, then check momentum is conserved in both directions."
  ],
  "examples": [
   {
    "q": "A 2.0 kg puck moving at 3.0 m s⁻¹ along x hits a stationary 1.0 kg puck. Afterwards the 2.0 kg puck moves at 2.0 m s⁻¹ at 30° above the x-axis. Find the velocity of the 1.0 kg puck.",
    "steps": [
     "x: 2.0 × 3.0 = 2.0 × 2.0 cos 30° + 1.0vₓ, so vₓ = 6.0 − 3.46 = 2.54 m s⁻¹.",
     "y: 0 = 2.0 × 2.0 sin 30° + 1.0v_y, so v_y = −2.0 m s⁻¹.",
     "\\(v = \\sqrt{2.54^2 + 2.0^2} = 3.2\\) m s⁻¹ at \\(\\tan^{-1}(2.0 \\div 2.54) = 38°\\) below the x-axis."
    ]
   }
  ],
  "terms": [
   "components",
   "conservation of momentum",
   "vector",
   "resolve",
   "video analysis"
  ],
  "examiner": [
   "momentum is conserved in each direction separately",
   "resolve the momentum into components",
   "the y-components are equal and opposite",
   "give the magnitude and the direction"
  ],
  "mistake": "Assuming velocity rather than momentum is conserved, resolving with sin and cos swapped, or giving only the magnitude when a direction is also needed.",
  "questions": [
   {
    "q": "A 0.20 kg ball moving at 4.0 m s⁻¹ collides with a stationary 0.20 kg ball. Afterwards the first ball moves at 2.0 m s⁻¹ at 60° to its original direction. Calculate the speed of the second ball.",
    "marks": 4,
    "ms": [
     "x: 0.80 = 0.20 × 2.0 cos 60° + 0.20vₓ, so vₓ = 3.0 m s⁻¹ (1)",
     "y: 0 = 0.20 × 2.0 sin 60° + 0.20v_y, so v_y = 1.73 m s⁻¹ (in size) (1)",
     "Pythagoras used (1)",
     "v = 3.5 m s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "3.5 m s⁻¹",
    "check": {
     "v": [
      3.4641
     ],
     "unit": "m s^-1",
     "sf": 2
    },
    "worked": [
     "Initial momentum along x = 0.20 × 4.0 = 0.80 kg m s⁻¹, and zero along y.",
     "x: 0.80 = 0.20 × 2.0 × cos 60° + 0.20vₓ = 0.20 + 0.20vₓ, so vₓ = 3.0 m s⁻¹.",
     "y: 0 = 0.20 × 2.0 × sin 60° + 0.20v_y, so v_y = −1.73 m s⁻¹.",
     "\\(v = \\sqrt{3.0^2 + 1.73^2} = 3.46\\) m s⁻¹, about 3.5 m s⁻¹ (at 30° on the other side)."
    ]
   },
   {
    "q": "Describe how video analysis can be used to test conservation of momentum for two colliding ball bearings on a table.",
    "marks": 4,
    "ms": [
     "Film the collision from above with a ruler / scale in the frame (1)",
     "Measure the masses of the balls with a balance (1)",
     "Use frame-by-frame positions and the frame rate to find velocity components before and after (1)",
     "Compare total momentum in two perpendicular directions before and after (1)"
    ],
    "kind": "practical",
    "ans": "Film from above with a scale, find velocities frame by frame, and compare total momentum in x and y before and after.",
    "worked": [
     "Weigh both balls on a balance.",
     "Film from directly above, with a metre rule in view for scale.",
     "Step through the frames: distance moved ÷ (number of frames ÷ frame rate) gives each velocity component, before and after.",
     "Calculate the total momentum along x and along y before and after; they should be equal."
    ]
   }
  ]
 },
 "ph-fmech.2": {
  "title": "Elastic and inelastic collisions",
  "spec": "85, 86",
  "notes": [
   "Momentum is conserved in every collision (with no external forces). Kinetic energy is conserved only in an elastic collision.",
   "In an inelastic collision some kinetic energy is transferred to other stores (heat, sound, deformation). Total energy is still conserved.",
   "To decide which kind it is, calculate the total kinetic energy before and after. Equal (within experimental uncertainty) means elastic.",
   "For a non-relativistic particle, \\(E_k = \\dfrac{p^2}{2m}\\), since \\(E_k = \\tfrac{1}{2}mv^2\\) and p = mv. It's useful when momentum is known, e.g. after an explosion or a nuclear decay.",
   "In a decay into two fragments from rest, the momenta are equal in size, so the lighter fragment gets the larger share of the kinetic energy (Ek ∝ 1/m)."
  ],
  "examples": [
   {
    "q": "A 1.0 kg trolley at 4.0 m s⁻¹ collides with a stationary 1.0 kg trolley and they stick together. Is it elastic?",
    "steps": [
     "Momentum: 4.0 = 2.0v, so v = 2.0 m s⁻¹.",
     "Ek before = ½ × 1.0 × 4.0² = 8.0 J. Ek after = ½ × 2.0 × 2.0² = 4.0 J.",
     "Kinetic energy decreases, so the collision is inelastic."
    ]
   }
  ],
  "terms": [
   "elastic collision",
   "inelastic collision",
   "kinetic energy",
   "p² = 2mEk",
   "conservation of energy"
  ],
  "examiner": [
   "kinetic energy is conserved in an elastic collision",
   "calculate the total kinetic energy before and after",
   "momentum is conserved in all collisions",
   "Ek = p²/2m"
  ],
  "mistake": "Leaving the unit J off the kinetic energies, or using momentum to argue whether a collision is elastic.",
  "questions": [
   {
    "q": "A 2.0 kg ball moving at 3.0 m s⁻¹ hits a stationary 1.0 kg ball. Afterwards the 2.0 kg ball moves at 1.0 m s⁻¹ and the 1.0 kg ball at 4.0 m s⁻¹, both in the original direction. Determine whether the collision is elastic.",
    "marks": 3,
    "ms": [
     "Ek before = 9.0 J (1)",
     "Ek after = 1.0 + 8.0 = 9.0 J (1)",
     "Ek before = Ek after, so elastic (1)"
    ],
    "kind": "calc",
    "ans": "Elastic (9.0 J before and 9.0 J after)",
    "worked": [
     "Before: ½ × 2.0 × 3.0² = 9.0 J.",
     "After: ½ × 2.0 × 1.0² + ½ × 1.0 × 4.0² = 1.0 + 8.0 = 9.0 J.",
     "(Momentum check: 6.0 = 2.0 + 4.0 kg m s⁻¹.) Kinetic energy is conserved, so the collision is elastic."
    ]
   },
   {
    "q": "An alpha particle (mass 6.64 × 10⁻²⁷ kg) has momentum 1.0 × 10⁻¹⁹ kg m s⁻¹. Calculate its kinetic energy.",
    "marks": 2,
    "ms": [
     "Use of Ek = p²/2m (1)",
     "Ek = 7.5 × 10⁻¹³ J (1)"
    ],
    "kind": "calc",
    "ans": "7.5 × 10⁻¹³ J",
    "check": {
     "v": [
      7.53012e-13
     ],
     "unit": "J",
     "sf": 2
    },
    "worked": [
     "\\(E_k = \\dfrac{p^2}{2m} = \\dfrac{(1.0 \\times 10^{-19})^2}{2 \\times 6.64 \\times 10^{-27}}\\).",
     "Ek = 7.5 × 10⁻¹³ J (about 4.7 MeV)."
    ]
   }
  ]
 },
 "ph-fmech.3": {
  "title": "Radians and angular velocity",
  "spec": "87, 88",
  "notes": [
   "An angle in radians is arc length ÷ radius: \\(\\theta = \\dfrac{s}{r}\\). A full turn is 2π rad = 360°, so 1 rad ≈ 57.3°. To convert degrees to radians multiply by π/180.",
   "Angular velocity ω is the angle turned per second: \\(\\omega = \\dfrac{\\Delta\\theta}{\\Delta t}\\), unit rad s⁻¹. For one revolution \\(\\omega = \\dfrac{2\\pi}{T} = 2\\pi f\\).",
   "Linear (tangential) speed \\(v = \\omega r\\). Every point on a rotating rigid body has the same ω, but points further from the axis move faster.",
   "Revolutions per minute: divide by 60 to get revolutions per second (f), then multiply by 2π for ω.",
   "Set your calculator to radians when using radian angles in sin and cos."
  ],
  "examples": [
   {
    "q": "A wheel of radius 0.30 m turns at 120 revolutions per minute. Find its angular velocity and the speed of a point on its rim.",
    "steps": [
     "f = 120 ÷ 60 = 2.0 Hz, so ω = 2πf = 12.6 rad s⁻¹.",
     "v = ωr = 12.6 × 0.30 = 3.8 m s⁻¹."
    ]
   }
  ],
  "terms": [
   "radian",
   "angular displacement",
   "angular velocity",
   "period",
   "frequency",
   "tangential speed"
  ],
  "examiner": [
   "ω = 2π/T",
   "v = ωr",
   "the same angular velocity because every point turns through the same angle in the same time",
   "convert revolutions per minute to revolutions per second"
  ],
  "mistake": "Writing ω = vr instead of v = ωr, inverting 60/45 when converting rpm, or saying angular velocity is constant 'because it turns through the same angle' without adding 'in the same time'.",
  "questions": [
   {
    "q": "A satellite completes one orbit every 95 minutes. Calculate its angular velocity.",
    "marks": 2,
    "ms": [
     "T = 95 × 60 = 5700 s (1)",
     "ω = 2π/T = 1.1 × 10⁻³ rad s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "1.1 × 10⁻³ rad s⁻¹",
    "check": {
     "v": [
      0.00110231
     ],
     "unit": "rad s^-1",
     "sf": 2
    },
    "worked": [
     "T = 95 × 60 = 5700 s.",
     "ω = 2π ÷ 5700 = 1.10 × 10⁻³ rad s⁻¹."
    ]
   },
   {
    "q": "A turntable rotates at 45 revolutions per minute. A coin sits 0.12 m from the centre. Calculate the coin's speed.",
    "marks": 3,
    "ms": [
     "f = 45/60 = 0.75 Hz (1)",
     "ω = 2πf (= 4.7 rad s⁻¹) (1)",
     "v = ωr = 0.57 m s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "0.57 m s⁻¹",
    "check": {
     "v": [
      0.565487
     ],
     "unit": "m s^-1",
     "sf": 2
    },
    "worked": [
     "f = 45 ÷ 60 = 0.75 revolutions per second.",
     "ω = 2π × 0.75 = 4.71 rad s⁻¹.",
     "v = ωr = 4.71 × 0.12 = 0.57 m s⁻¹."
    ]
   },
   {
    "q": "Convert an angle of 35° into radians.",
    "marks": 1,
    "ms": [
     "0.61 rad (1)"
    ],
    "kind": "calc",
    "ans": "0.61 rad",
    "check": {
     "v": [
      0.610865
     ],
     "unit": "rad",
     "sf": 2
    },
    "worked": [
     "A full turn is 360° = 2π rad, so multiply degrees by π/180.",
     "35 × π/180 = 0.611 rad."
    ]
   }
  ]
 },
 "ph-fmech.4": {
  "title": "Centripetal acceleration and force",
  "spec": "89, 90, 91",
  "notes": [
   "An object moving in a circle at constant speed is accelerating, because its velocity's direction is changing. The acceleration (centripetal) points towards the centre.",
   "Centripetal acceleration \\(a = \\dfrac{v^2}{r} = r\\omega^2\\). From the vector diagram: in a short time the change in velocity Δv points towards the centre, with size vΔθ, so a = vω = v²/r.",
   "A resultant force towards the centre is needed: \\(F = \\dfrac{mv^2}{r} = mr\\omega^2\\). This is not a new force; it is provided by tension, friction, gravity, the normal force or a combination.",
   "Never draw 'centripetal force' as an extra arrow on a free-body diagram. Draw the real forces; their resultant points to the centre.",
   "Vertical circles: at the top the weight helps provide the centripetal force; at the bottom the support force must exceed the weight. On a banked track or conical pendulum, resolve: the vertical components balance the weight and the horizontal component provides mv²/r.",
   "If the centripetal force disappears, the object moves off at a tangent (Newton's first law), not outwards."
  ],
  "examples": [
   {
    "q": "A 0.50 kg ball on a 0.80 m string is whirled in a horizontal circle at 4.0 m s⁻¹ on a smooth table. Find the tension.",
    "steps": [
     "\\(T = \\dfrac{mv^2}{r} = \\dfrac{0.50 \\times 4.0^2}{0.80} = 10\\) N."
    ]
   }
  ],
  "terms": [
   "centripetal acceleration",
   "centripetal force",
   "resultant force",
   "tangent",
   "banked track",
   "conical pendulum"
  ],
  "examiner": [
   "the velocity is changing because its direction is changing",
   "a resultant force towards the centre of the circle",
   "the friction provides the centripetal force",
   "moves off at a tangent"
  ],
  "mistake": "Adding a separate 'centripetal force' arrow to a force diagram, using the diameter as r, or saying the object is 'thrown outwards' when the force is removed.",
  "questions": [
   {
    "q": "A 1200 kg car drives round a flat bend of radius 50 m at 15 m s⁻¹. Calculate the friction force needed between the tyres and the road.",
    "marks": 2,
    "ms": [
     "Use of F = mv²/r (1)",
     "F = 5400 N (1)"
    ],
    "kind": "calc",
    "ans": "5400 N",
    "check": {
     "v": [
      5400.0
     ],
     "unit": "N",
     "sf": 2
    },
    "worked": [
     "Friction provides the centripetal force: \\(F = \\dfrac{1200 \\times 15^2}{50} = 5400\\) N."
    ]
   },
   {
    "q": "A coin of mass 5.0 g sits 8.0 cm from the centre of a turntable. The maximum friction force on it is 0.020 N. Calculate the maximum angular velocity before the coin slides.",
    "marks": 3,
    "ms": [
     "F = mrω² (1)",
     "ω² = 0.020 ÷ (0.0050 × 0.080) (= 50) (1)",
     "ω = 7.1 rad s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "7.1 rad s⁻¹",
    "check": {
     "v": [
      7.07107
     ],
     "unit": "rad s^-1",
     "sf": 2
    },
    "worked": [
     "The friction must provide mrω².",
     "ω² = F ÷ (mr) = 0.020 ÷ (0.0050 × 0.080) = 50 rad² s⁻².",
     "ω = 7.1 rad s⁻¹."
    ]
   },
   {
    "q": "A bucket of water is swung in a vertical circle. Explain why the water stays in the bucket at the top of the circle if the bucket moves fast enough.",
    "marks": 3,
    "ms": [
     "At the top, the resultant downward force must equal mv²/r (1)",
     "Weight (plus the normal force from the bucket) provides this centripetal force (1)",
     "If mv²/r > mg, weight alone is not enough, so the bucket base must also push down on the water and it stays in contact; the minimum speed is when mv²/r = mg (1)"
    ],
    "kind": "explain",
    "ans": "At the top the water needs a downward resultant of mv²/r. If that is more than its weight, the bucket base must push on it, so it stays in.",
    "worked": [
     "At the top of the circle the centripetal force acts downwards, towards the centre.",
     "It is provided by the water's weight plus the push of the bucket base.",
     "If v is large enough that mv²/r is at least mg, gravity alone can't supply the force, so the base must push down on the water, meaning the water stays pressed into the bucket."
    ]
   }
  ]
 },
 "ph-field.0": {
  "title": "Electric fields, field strength and Coulomb's law",
  "spec": "92, 93, 94, 95",
  "notes": [
   "An electric field is a region where a charged particle experiences a force.",
   "Electric field strength is the force per unit positive charge: \\(E = \\dfrac{F}{Q}\\), unit N C⁻¹ (= V m⁻¹). It is a vector, pointing the way a positive charge would be pushed.",
   "Coulomb's law: the force between two point charges is \\(F = \\dfrac{Q_1Q_2}{4\\pi\\varepsilon_0 r^2}\\) (k = 1/4πε₀ = 8.99 × 10⁹ N m² C⁻²). Like charges repel, unlike attract. Inverse square law: double r and F falls to a quarter.",
   "Field strength of a point charge: \\(E = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2}\\), a radial field. Charged spheres behave as if all their charge were at the centre; measure r from the centre.",
   "To find the field from two charges at a point, add the two field vectors. Between two like charges the fields partly cancel; between unlike charges they add.",
   "Charge is quantised in units of e, which is how an experiment balancing charged oil drops in a field can show charge comes in multiples of 1.60 × 10⁻¹⁹ C."
  ],
  "examples": [
   {
    "q": "Find the electric field strength 0.20 m from a +5.0 nC point charge.",
    "steps": [
     "\\(E = \\dfrac{8.99 \\times 10^9 \\times 5.0 \\times 10^{-9}}{0.20^2}\\).",
     "E = 1.1 × 10³ N C⁻¹, pointing away from the charge."
    ]
   }
  ],
  "terms": [
   "electric field",
   "field strength",
   "Coulomb's law",
   "point charge",
   "radial field",
   "inverse square law"
  ],
  "examiner": [
   "a region where a charged particle experiences a force",
   "force per unit positive charge",
   "the force is inversely proportional to the square of the distance",
   "measured from the centre of the sphere"
  ],
  "mistake": "Leaving out 'charged particle' or 'force' in the definition of a field, forgetting to square r, or subtracting field strengths that should be added.",
  "questions": [
   {
    "q": "Two small spheres carry charges of +3.0 × 10⁻⁸ C and −2.0 × 10⁻⁸ C, with centres 5.0 cm apart. Calculate the force between them.",
    "marks": 2,
    "ms": [
     "Use of Coulomb's law with r = 0.050 m (1)",
     "F = 2.2 × 10⁻³ N (attractive) (1)"
    ],
    "kind": "calc",
    "ans": "2.2 × 10⁻³ N",
    "check": {
     "v": [
      0.0021576
     ],
     "unit": "N",
     "sf": 2
    },
    "worked": [
     "\\(F = \\dfrac{8.99 \\times 10^9 \\times 3.0 \\times 10^{-8} \\times 2.0 \\times 10^{-8}}{0.050^2}\\).",
     "F = 2.16 × 10⁻³ N, about 2.2 × 10⁻³ N, attractive."
    ]
   },
   {
    "q": "An oil drop of mass 4.9 × 10⁻¹⁵ kg is held stationary between two horizontal plates where the electric field strength is 1.5 × 10⁵ N C⁻¹. Calculate the charge on the drop and the number of electrons this represents.",
    "marks": 3,
    "ms": [
     "EQ = mg (1)",
     "Q = 3.2 × 10⁻¹⁹ C (1)",
     "2 electrons (1)"
    ],
    "kind": "calc",
    "ans": "3.2 × 10⁻¹⁹ C (2 electrons)",
    "check": {
     "v": [
      3.2046e-19
     ],
     "unit": "C",
     "sf": 2
    },
    "worked": [
     "Stationary: electric force = weight, so EQ = mg.",
     "Q = mg/E = 4.9 × 10⁻¹⁵ × 9.81 ÷ 1.5 × 10⁵ = 3.2 × 10⁻¹⁹ C.",
     "Q/e = 3.2 × 10⁻¹⁹ ÷ 1.60 × 10⁻¹⁹ = 2, so the drop has 2 extra electrons."
    ]
   },
   {
    "q": "Define electric field strength.",
    "marks": 2,
    "ms": [
     "Force per unit charge (1)",
     "on a (small) positive (test) charge (1)"
    ],
    "kind": "recall",
    "ans": "The force per unit positive charge acting on a small test charge.",
    "worked": [
     "Electric field strength at a point is the force per unit charge (E = F/Q).",
     "The charge is a small positive test charge placed at that point."
    ]
   }
  ]
 },
 "ph-field.1": {
  "title": "Electric potential, uniform fields and equipotentials",
  "spec": "96, 97, 98, 99",
  "notes": [
   "The electric potential at a point is the work done per unit positive charge in bringing it from infinity to that point. For a point charge \\(V = \\dfrac{Q}{4\\pi\\varepsilon_0 r}\\). It is a scalar, so potentials from several charges simply add.",
   "Field strength is the negative potential gradient: \\(E = -\\dfrac{\\Delta V}{\\Delta r}\\). The field points from high to low potential. The area under an E–r graph is the potential difference.",
   "Between parallel plates the field is uniform (except near the edges): \\(E = \\dfrac{V}{d}\\), where V is the p.d. between the plates and d their separation.",
   "Work done moving a charge Q through a p.d. ΔV is W = QΔV. No work is done moving along an equipotential.",
   "Field lines show the direction of the force on a positive charge; closer lines mean a stronger field. Equipotentials are always perpendicular to field lines. Uniform field: parallel, equally spaced field lines and equally spaced equipotentials. Radial field: equipotentials are concentric circles getting further apart moving outwards (for equal steps of V).",
   "Draw field lines with a ruler, evenly spaced, with arrows; they start and end on charges at right angles to conducting surfaces."
  ],
  "examples": [
   {
    "q": "Two parallel plates 4.0 mm apart have a p.d. of 600 V. Find the field strength and the force on an electron between them.",
    "steps": [
     "E = V/d = 600 ÷ 4.0 × 10⁻³ = 1.5 × 10⁵ V m⁻¹.",
     "F = eE = 1.60 × 10⁻¹⁹ × 1.5 × 10⁵ = 2.4 × 10⁻¹⁴ N, towards the positive plate."
    ]
   }
  ],
  "terms": [
   "electric potential",
   "potential gradient",
   "uniform field",
   "equipotential",
   "field line",
   "radial field"
  ],
  "examiner": [
   "equipotentials are perpendicular to field lines",
   "field lines are parallel and equally spaced in a uniform field",
   "E = V/d",
   "no work is done moving along an equipotential"
  ],
  "mistake": "Drawing unevenly spaced or crossing field lines without a ruler, forgetting to convert mm to m in E = V/d, or putting r² in the potential equation.",
  "questions": [
   {
    "q": "Calculate the potential 0.050 m from the centre of a sphere carrying a charge of +2.0 × 10⁻⁹ C.",
    "marks": 2,
    "ms": [
     "Use of V = Q/(4πε₀r) (1)",
     "V = 360 V (1)"
    ],
    "kind": "calc",
    "ans": "360 V",
    "check": {
     "v": [
      359.6
     ],
     "unit": "V",
     "sf": 2
    },
    "worked": [
     "\\(V = \\dfrac{8.99 \\times 10^9 \\times 2.0 \\times 10^{-9}}{0.050} = 360\\) V."
    ]
   },
   {
    "q": "An electron is accelerated from rest between two plates with a p.d. of 2.5 kV. Calculate its final speed.",
    "marks": 3,
    "ms": [
     "KE = eV (= 4.0 × 10⁻¹⁶ J) (1)",
     "½mv² = eV (1)",
     "v = 3.0 × 10⁷ m s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "3.0 × 10⁷ m s⁻¹",
    "check": {
     "v": [
      29633700.0
     ],
     "unit": "m s^-1",
     "sf": 2
    },
    "worked": [
     "Work done on the electron = eV = 1.60 × 10⁻¹⁹ × 2500 = 4.0 × 10⁻¹⁶ J = its kinetic energy.",
     "\\(v = \\sqrt{\\dfrac{2 \\times 4.0 \\times 10^{-16}}{9.11 \\times 10^{-31}}} = 2.96 \\times 10^7\\) m s⁻¹, about 3.0 × 10⁷ m s⁻¹."
    ]
   },
   {
    "q": "Describe the pattern of field lines and equipotentials between two parallel plates connected to a d.c. supply.",
    "marks": 3,
    "ms": [
     "Field lines parallel, equally spaced, perpendicular to the plates (between them) (1)",
     "Arrows from the positive to the negative plate (1)",
     "Equipotentials parallel to the plates and equally spaced (perpendicular to field lines) (1)"
    ],
    "kind": "describe",
    "ans": "Parallel, evenly spaced field lines from + to −, and evenly spaced equipotentials parallel to the plates.",
    "worked": [
     "Between the plates the field is uniform: straight, parallel, equally spaced field lines at right angles to the plates, pointing from + to −.",
     "Equipotentials are straight lines parallel to the plates, at equal spacing for equal steps of potential, crossing the field lines at 90°. (Near the edges the field bulges outwards.)"
    ]
   }
  ]
 },
 "ph-field.2": {
  "title": "Capacitance and the energy stored",
  "spec": "100, 101",
  "notes": [
   "A capacitor stores charge: +Q on one plate and −Q on the other. Capacitance is the charge stored per unit p.d.: \\(C = \\dfrac{Q}{V}\\), unit farad (F) = C V⁻¹.",
   "Q is proportional to V, so a graph of V against Q is a straight line through the origin.",
   "The energy stored is the area under the V–Q graph: \\(W = \\tfrac{1}{2}QV = \\tfrac{1}{2}CV^2 = \\dfrac{Q^2}{2C}\\).",
   "Why ½: as charge is added the p.d. rises from 0 to V, so each bit of charge is moved through the average p.d. ½V. A battery that charges a capacitor supplies QV of energy; half is stored and half is dissipated in the resistance.",
   "Capacitors in series share the same charge; the p.d.s add up to the supply p.d. (larger p.d. across the smaller capacitance)."
  ],
  "examples": [
   {
    "q": "A 470 μF capacitor is charged to 12 V. Find the charge and the energy stored.",
    "steps": [
     "Q = CV = 470 × 10⁻⁶ × 12 = 5.6 × 10⁻³ C.",
     "W = ½CV² = ½ × 470 × 10⁻⁶ × 12² = 0.034 J."
    ]
   }
  ],
  "terms": [
   "capacitor",
   "capacitance",
   "farad",
   "energy stored",
   "area under the V–Q graph"
  ],
  "examiner": [
   "capacitance is charge stored per unit potential difference",
   "energy stored is the area under the V–Q graph",
   "W = ½CV²",
   "the p.d. increases as charge is added"
  ],
  "mistake": "Forgetting to square V or dropping the ½ in W = ½CV², or finding the change in energy by squaring the change in p.d. (it is ½C(V₁² − V₂²)).",
  "questions": [
   {
    "q": "A 2200 μF capacitor discharges from 9.0 V to 3.0 V. Calculate the energy released.",
    "marks": 3,
    "ms": [
     "Use of W = ½CV² (1)",
     "Energies 0.089 J and 0.0099 J or ½C(9.0² − 3.0²) (1)",
     "Energy released = 0.079 J (1)"
    ],
    "kind": "calc",
    "ans": "0.079 J",
    "check": {
     "v": [
      0.0792
     ],
     "unit": "J",
     "sf": 2
    },
    "worked": [
     "At 9.0 V: ½ × 2200 × 10⁻⁶ × 81 = 0.0891 J.",
     "At 3.0 V: ½ × 2200 × 10⁻⁶ × 9 = 0.0099 J.",
     "Energy released = 0.0891 − 0.0099 = 0.0792 J. (Not ½C(9.0 − 3.0)², which gives 0.040 J.)"
    ]
   },
   {
    "q": "Explain why the energy stored in a charged capacitor is ½QV and not QV.",
    "marks": 2,
    "ms": [
     "The p.d. across the capacitor increases (from 0 to V) as charge is added (1)",
     "Energy = area under the V–Q graph, a triangle, so ½QV (1)"
    ],
    "kind": "explain",
    "ans": "The p.d. rises from 0 to V as it charges, so the work done is the area of a triangle under the V–Q graph, ½QV.",
    "worked": [
     "At the start there is no p.d., so the first charge needs no work; the p.d. rises steadily to V as charge builds up.",
     "The work done is the area under the V–Q graph, which is a triangle: ½ × Q × V."
    ]
   }
  ]
 },
 "ph-field.3": {
  "title": "Charging and discharging capacitors (core practical 11)",
  "spec": "102, 103, 104",
  "notes": [
   "A capacitor discharging through a resistor: the current is largest at first and falls exponentially, as do Q and V. \\(Q = Q_0e^{-t/RC}\\), \\(I = I_0e^{-t/RC}\\), \\(V = V_0e^{-t/RC}\\).",
   "The time constant τ = RC (seconds). After one time constant the quantity falls to 1/e, about 37%, of its starting value. After about 5RC the capacitor is effectively fully discharged.",
   "Log form: \\(\\ln V = \\ln V_0 - \\dfrac{t}{RC}\\). A graph of ln V against t is a straight line with gradient −1/RC.",
   "Charging through a resistor: the charge and p.d. rise towards a maximum, V = V₀(1 − e^(−t/RC)), while the current falls exponentially. As charge builds up, the capacitor's p.d. opposes the supply, so the p.d. across the resistor, and the current, fall.",
   "Time to halve: t½ = RC ln 2 ≈ 0.69RC.",
   "Core practical 11: charge a capacitor, then discharge it through a known resistor. Record V against time with a data logger or oscilloscope (or a voltmeter and stopwatch for a large RC). Plot ln V against t; the gradient gives −1/RC."
  ],
  "examples": [
   {
    "q": "A 100 μF capacitor charged to 12 V discharges through a 50 kΩ resistor. Find the p.d. after 8.0 s.",
    "steps": [
     "RC = 100 × 10⁻⁶ × 50 × 10³ = 5.0 s.",
     "\\(V = 12e^{-8.0/5.0} = 12 \\times 0.202 = 2.4\\) V."
    ]
   }
  ],
  "terms": [
   "time constant",
   "exponential decay",
   "discharge",
   "charging",
   "log-linear graph"
  ],
  "examiner": [
   "the time constant is the time for the charge to fall to 37% (1/e) of its initial value",
   "the current decreases as the p.d. across the capacitor increases",
   "gradient of ln V against t is −1/RC",
   "the rate of discharge is proportional to the charge remaining"
  ],
  "mistake": "Saying the time constant is the time to halve, using the current at some later time instead of the maximum current, or drawing a charging current curve that touches the time axis.",
  "questions": [
   {
    "q": "A 470 μF capacitor discharges through a 22 kΩ resistor from 6.0 V. Calculate the time for the p.d. to fall to 1.5 V.",
    "marks": 3,
    "ms": [
     "RC = 10.3 s (1)",
     "ln(1.5/6.0) = −t/RC (1)",
     "t = 14 s (1)"
    ],
    "kind": "calc",
    "ans": "14 s",
    "check": {
     "v": [
      14.3343
     ],
     "unit": "s",
     "sf": 2
    },
    "worked": [
     "RC = 470 × 10⁻⁶ × 22 × 10³ = 10.34 s.",
     "\\(1.5 = 6.0e^{-t/10.34}\\), so \\(t = 10.34 \\times \\ln 4 = 14.3\\) s, about 14 s."
    ]
   },
   {
    "q": "A capacitor discharges for a time equal to 2RC. Calculate the percentage of its initial charge remaining.",
    "marks": 2,
    "ms": [
     "Q/Q₀ = e⁻² (1)",
     "13.5% (14%) (1)"
    ],
    "kind": "calc",
    "ans": "13.5%",
    "check": {
     "v": [
      13.5335
     ],
     "unit": "%",
     "sf": 2
    },
    "worked": [
     "Q/Q₀ = e^(−2RC/RC) = e⁻² = 0.135.",
     "So 13.5% of the charge remains."
    ]
   },
   {
    "q": "Explain why the current in a circuit charging a capacitor through a resistor decreases with time.",
    "marks": 3,
    "ms": [
     "As charge builds up on the plates, the p.d. across the capacitor increases (1)",
     "So the p.d. across the resistor (supply p.d. − capacitor p.d.) decreases (1)",
     "I = V_R/R, so the current decreases (1)"
    ],
    "kind": "explain",
    "ans": "The capacitor's p.d. rises as it charges, leaving less p.d. across the resistor, so less current flows.",
    "worked": [
     "Charge collects on the plates, so the capacitor's p.d. rises.",
     "The supply p.d. is shared, so the p.d. across the resistor falls.",
     "Current = p.d. across the resistor ÷ R, so it falls, exponentially, towards zero."
    ]
   }
  ]
 },
 "ph-field.4": {
  "title": "Magnetic flux density, flux and flux linkage",
  "spec": "105",
  "notes": [
   "A magnetic field is a region where a magnetic material, a moving charge or a current-carrying conductor experiences a force.",
   "Magnetic flux density B is the force per unit current per unit length on a conductor at right angles to the field, unit tesla (T). It is a measure of field strength (how closely packed the field lines are).",
   "Magnetic flux through an area A perpendicular to the field: \\(\\Phi = BA\\), unit weber (Wb). If the area is at an angle, use the component of B perpendicular to it: Φ = BA cos θ, where θ is the angle between B and the normal to the area.",
   "Flux linkage for a coil of N turns: \\(N\\Phi = NBA\\), unit Wb (or Wb-turns).",
   "Flux linkage changes if B changes, if the area in the field changes, or if the coil rotates relative to the field."
  ],
  "examples": [
   {
    "q": "A coil of 200 turns, each of area 4.0 cm², sits at right angles to a 0.15 T field. Find the flux linkage.",
    "steps": [
     "A = 4.0 × 10⁻⁴ m².",
     "NΦ = NBA = 200 × 0.15 × 4.0 × 10⁻⁴ = 0.012 Wb."
    ]
   }
  ],
  "terms": [
   "magnetic flux density",
   "tesla",
   "magnetic flux",
   "weber",
   "flux linkage"
  ],
  "examiner": [
   "flux = flux density × area perpendicular to the field",
   "flux linkage = number of turns × flux",
   "the flux linkage changes",
   "B is perpendicular to the area"
  ],
  "mistake": "Talking about a 'change in flux' when the mark needs 'change in flux linkage', or forgetting to convert cm² to m².",
  "questions": [
   {
    "q": "A square coil of side 3.0 cm and 150 turns is placed with its plane perpendicular to a uniform field of 0.40 T. Calculate the flux linkage.",
    "marks": 2,
    "ms": [
     "A = 9.0 × 10⁻⁴ m² (1)",
     "NΦ = 0.054 Wb (1)"
    ],
    "kind": "calc",
    "ans": "0.054 Wb",
    "check": {
     "v": [
      0.054
     ],
     "unit": "Wb",
     "sf": 2
    },
    "worked": [
     "A = 0.030² = 9.0 × 10⁻⁴ m².",
     "NΦ = 150 × 0.40 × 9.0 × 10⁻⁴ = 0.054 Wb."
    ]
   },
   {
    "q": "The coil is rotated through 90° so that its plane is parallel to the field. State the new flux linkage and explain.",
    "marks": 2,
    "ms": [
     "Zero (1)",
     "No field lines pass through the coil / the component of B perpendicular to the coil's area is zero (1)"
    ],
    "kind": "calc",
    "ans": "0 Wb",
    "check": {
     "v": [
      0.0
     ],
     "unit": "Wb",
     "tol": 0.001
    },
    "worked": [
     "With its plane parallel to the field, no field lines pass through the coil.",
     "The perpendicular component of B is zero (cos 90° = 0), so the flux linkage is zero."
    ]
   }
  ]
 },
 "ph-field.5": {
  "title": "Forces on moving charges and currents in magnetic fields",
  "spec": "106, 107",
  "notes": [
   "A charge moving through a magnetic field experiences a force \\(F = Bqv\\sin\\theta\\), where θ is the angle between v and B. No force if it moves parallel to the field.",
   "A current-carrying conductor in a magnetic field experiences a force \\(F = BIl\\sin\\theta\\). Maximum when the wire is perpendicular to the field.",
   "Fleming's left-hand rule: First finger = Field (N to S), seCond finger = Current (conventional, + to −), thuMb = Motion (force). For a moving electron, the current is opposite to its velocity.",
   "The force on a moving charge is always perpendicular to its velocity, so it changes direction but not speed: it does no work, and the charge moves in a circle.",
   "In a coil (as in a motor), the two long sides carry current in opposite directions, so the forces on them are opposite. For N turns, multiply the force on one wire by N."
  ],
  "examples": [
   {
    "q": "A 0.25 m wire carrying 3.0 A lies at 90° to a 0.080 T field. Find the force on it.",
    "steps": [
     "F = BIl = 0.080 × 3.0 × 0.25 = 0.060 N."
    ]
   }
  ],
  "terms": [
   "magnetic force",
   "Fleming's left-hand rule",
   "conventional current",
   "flux density",
   "perpendicular"
  ],
  "examiner": [
   "the force is perpendicular to the velocity so the speed is constant",
   "F = BIl when the wire is perpendicular to the field",
   "use Fleming's left-hand rule",
   "current direction is opposite to the electron's motion"
  ],
  "mistake": "Not converting grams to kilograms when balancing a magnetic force against weight, using q = 1 instead of e, or giving the force on only one side of a coil.",
  "questions": [
   {
    "q": "A proton moves at 2.0 × 10⁶ m s⁻¹ at right angles to a magnetic field of 0.35 T. Calculate the force on it.",
    "marks": 2,
    "ms": [
     "Use of F = Bqv (1)",
     "F = 1.1 × 10⁻¹³ N (1)"
    ],
    "kind": "calc",
    "ans": "1.1 × 10⁻¹³ N",
    "check": {
     "v": [
      1.12e-13
     ],
     "unit": "N",
     "sf": 2
    },
    "worked": [
     "F = Bqv = 0.35 × 1.60 × 10⁻¹⁹ × 2.0 × 10⁶ = 1.12 × 10⁻¹³ N."
    ]
   },
   {
    "q": "A horizontal wire 5.0 cm long with a mass of 2.4 g sits at right angles to a horizontal magnetic field of 0.12 T. Calculate the current needed for the magnetic force to support the wire's weight.",
    "marks": 3,
    "ms": [
     "Weight = 2.4 × 10⁻³ × 9.81 (= 0.0235 N) (1)",
     "BIl = mg (1)",
     "I = 3.9 A (1)"
    ],
    "kind": "calc",
    "ans": "3.9 A",
    "check": {
     "v": [
      3.924
     ],
     "unit": "A",
     "sf": 2
    },
    "worked": [
     "Weight = 2.4 × 10⁻³ × 9.81 = 0.02354 N.",
     "BIl = mg, so I = 0.02354 ÷ (0.12 × 0.050).",
     "I = 3.9 A."
    ]
   },
   {
    "q": "Explain why a charged particle moving at right angles to a uniform magnetic field moves in a circle at constant speed.",
    "marks": 3,
    "ms": [
     "The force is always perpendicular to the velocity (1)",
     "So no work is done / the kinetic energy and speed are constant (1)",
     "The force is constant in size and acts towards a fixed centre, providing the centripetal force (1)"
    ],
    "kind": "explain",
    "ans": "The force is always at right angles to the velocity, so it changes only the direction, with constant size: a centripetal force.",
    "worked": [
     "F = Bqv acts at 90° to the velocity at every instant (Fleming's left-hand rule).",
     "A force perpendicular to the motion does no work, so the speed stays constant.",
     "With constant speed, F = Bqv is constant in size and always points to the same centre, so it acts as a centripetal force and the path is a circle."
    ]
   }
  ]
 },
 "ph-field.6": {
  "title": "Electromagnetic induction: Faraday's and Lenz's laws",
  "spec": "108, 109, 110",
  "notes": [
   "An e.m.f. is induced in a conductor whenever the magnetic flux linkage through it changes: a magnet moving relative to a coil, a coil rotating in a field, or a changing current in a nearby coil (mutual induction, as in transformers and wireless chargers).",
   "Faraday's law: the induced e.m.f. equals the rate of change of flux linkage, \\(\\varepsilon = \\dfrac{d(N\\Phi)}{dt}\\).",
   "Lenz's law: the induced e.m.f. (and any current) acts in a direction that opposes the change that produces it. Together: \\(\\varepsilon = -\\dfrac{d(N\\Phi)}{dt}\\). This is conservation of energy: work must be done to push a magnet into a coil.",
   "The e.m.f. is bigger with a faster change (faster movement, higher frequency), a stronger magnet, more turns, or a larger area.",
   "Mutual induction: an alternating (or switched) current in the primary coil produces a changing field, so the flux linking the secondary coil changes and an e.m.f. is induced in it. A steady d.c. induces nothing once the current is constant.",
   "When a magnet falls through a coil, the e.m.f. reverses as it leaves, and the second peak is larger (and shorter) because the magnet is moving faster."
  ],
  "examples": [
   {
    "q": "The flux through a 500-turn coil falls from 3.0 mWb to zero in 0.20 s. Find the average induced e.m.f.",
    "steps": [
     "Change in flux linkage = 500 × 3.0 × 10⁻³ = 1.5 Wb.",
     "ε = 1.5 ÷ 0.20 = 7.5 V."
    ]
   }
  ],
  "terms": [
   "electromagnetic induction",
   "Faraday's law",
   "Lenz's law",
   "mutual induction",
   "rate of change of flux linkage"
  ],
  "examiner": [
   "the flux linkage changes so an e.m.f. is induced",
   "the induced e.m.f. is proportional to the rate of change of flux linkage",
   "the induced current opposes the change that caused it",
   "an alternating current produces a changing magnetic field"
  ],
  "mistake": "Explaining induction without the step 'the flux linkage changes', or saying the field 'cuts' a coil without saying it changes. Also missing factors in calculations, such as the number of turns.",
  "questions": [
   {
    "q": "A coil of 250 turns and area 2.0 × 10⁻³ m² is perpendicular to a field. The field increases steadily from 0 to 0.60 T in 0.050 s. Calculate the induced e.m.f.",
    "marks": 3,
    "ms": [
     "Δ(NΦ) = 250 × 0.60 × 2.0 × 10⁻³ (= 0.30 Wb) (1)",
     "ε = Δ(NΦ)/Δt (1)",
     "ε = 6.0 V (1)"
    ],
    "kind": "calc",
    "ans": "6.0 V",
    "check": {
     "v": [
      6.0
     ],
     "unit": "V",
     "sf": 2
    },
    "worked": [
     "Change in flux linkage = NΔBA = 250 × 0.60 × 2.0 × 10⁻³ = 0.30 Wb.",
     "ε = 0.30 ÷ 0.050 = 6.0 V."
    ]
   },
   {
    "q": "A wireless phone charger has a coil in the base carrying an alternating current and a coil in the phone. Explain how a current is induced in the phone's coil.",
    "marks": 4,
    "ms": [
     "Alternating current in the base coil produces a (changing) magnetic field (1)",
     "The field / flux links the phone's coil (1)",
     "The flux linkage in the phone's coil changes (continuously) (1)",
     "So an e.m.f. is induced (Faraday's law), which drives a current (1)"
    ],
    "kind": "explain",
    "ans": "The a.c. makes a changing field; the flux linking the phone's coil changes, which induces an e.m.f. and so a current.",
    "worked": [
     "The alternating current in the base coil produces a magnetic field that keeps changing in size and direction.",
     "Some of this flux passes through (links) the phone's coil.",
     "So the flux linkage in the phone's coil keeps changing.",
     "By Faraday's law an e.m.f. is induced in it, driving a current through the charging circuit."
    ]
   },
   {
    "q": "A magnet is pushed into a coil connected to a meter. Use Lenz's law to explain why work must be done to push it in.",
    "marks": 3,
    "ms": [
     "The induced current produces a magnetic field (1)",
     "which opposes the change / the coil's end nearest the magnet becomes a like pole and repels it (1)",
     "So a force must be applied over a distance: the work done becomes electrical energy (conservation of energy) (1)"
    ],
    "kind": "explain",
    "ans": "The induced current makes the coil repel the approaching magnet, so you must push, and that work becomes electrical energy.",
    "worked": [
     "As the magnet approaches, the flux linkage increases and a current is induced.",
     "By Lenz's law it opposes the change: the coil's near end becomes the same pole as the approaching pole, so it repels the magnet.",
     "You must push against this force, doing work, which is transferred to electrical energy, as conservation of energy requires."
    ]
   }
  ]
 },
 "ph-part.0": {
  "title": "The nucleus and alpha-particle scattering",
  "spec": "111, 112",
  "notes": [
   "A nucleus is described by its nucleon (mass) number A, the number of protons plus neutrons, and its proton (atomic) number Z. Isotopes have the same Z but different A.",
   "Rutherford's alpha-particle scattering (Geiger and Marsden): alpha particles fired at thin gold foil. Most passed straight through, so the atom is mostly empty space. A few were deflected through large angles, and a very small fraction (about 1 in 8000) bounced back.",
   "Large-angle deflections need a strong repulsive force from a tiny region: the positive charge and most of the mass are concentrated in a very small, dense nucleus. The deflection is electrostatic (Coulomb) repulsion.",
   "Models of the atom developed with evidence: Dalton's solid spheres, Thomson's 'plum pudding' (positive sphere with embedded electrons, which couldn't explain the large deflections), Rutherford's nuclear model, Bohr's electrons in fixed energy levels.",
   "The nucleus is about 10⁻¹⁵ m across; the atom about 10⁻¹⁰ m."
  ],
  "examples": [
   {
    "q": "How many protons and neutrons are in a nucleus of uranium-238, ²³⁸₉₂U?",
    "steps": [
     "Protons = Z = 92.",
     "Neutrons = A − Z = 238 − 92 = 146."
    ]
   }
  ],
  "terms": [
   "nucleon number",
   "proton number",
   "isotope",
   "alpha scattering",
   "nuclear model",
   "plum pudding model"
  ],
  "examiner": [
   "most alpha particles passed straight through so the atom is mostly empty space",
   "a few were deflected through large angles",
   "the positive charge is concentrated in a small nucleus",
   "most of the mass is in the nucleus"
  ],
  "mistake": "Linking 'most went straight through' to the nucleus being small but forgetting it shows the atom is mostly empty space, or attributing deflection to collisions rather than electrostatic repulsion.",
  "questions": [
   {
    "q": "Describe the results of the alpha-particle scattering experiment and what each shows about the atom.",
    "marks": 4,
    "ms": [
     "Most alpha particles passed straight through (1)",
     "so the atom is mostly empty space (1)",
     "A few were deflected through large angles / some came back (1)",
     "so there is a small, dense, positively charged nucleus (1)"
    ],
    "kind": "describe",
    "ans": "Most went straight through (mostly empty space); a few deflected through large angles (tiny, dense, positive nucleus).",
    "worked": [
     "Most alpha particles passed through the foil with little or no deflection, so most of the atom is empty space.",
     "A very small number were deflected through large angles, some more than 90°.",
     "That needs a large repulsive force from a tiny region, so the positive charge and most of the mass are concentrated in a very small nucleus."
    ]
   },
   {
    "q": "Carbon-14 has 6 protons. State its nucleon number and number of neutrons.",
    "marks": 2,
    "ms": [
     "Nucleon number 14 (1)",
     "8 neutrons (1)"
    ],
    "kind": "recall",
    "ans": "A = 14, 8 neutrons",
    "worked": [
     "The nucleon number is the 14 in carbon-14.",
     "Neutrons = 14 − 6 = 8."
    ]
   }
  ]
 },
 "ph-part.1": {
  "title": "Accelerating particles: thermionic emission, linacs, cyclotrons and detectors",
  "spec": "113, 114",
  "notes": [
   "Thermionic emission: a heated metal filament gives some electrons enough energy to escape from the surface. They are then accelerated by a p.d. between the filament (cathode) and an anode, gaining kinetic energy eV.",
   "Electric fields accelerate charged particles (change their speed); magnetic fields only change their direction.",
   "Linear accelerator (linac): a line of drift tubes connected alternately to an a.c. supply. Particles accelerate across the gaps (where the electric field is) and drift inside the tubes (no field). The a.c. reverses while the particle is inside a tube, so it is always attracted forwards at the next gap. The tubes get longer because the particle travels faster but spends the same time (half a period) in each tube.",
   "Cyclotron: two D-shaped hollow electrodes ('dees') in a uniform magnetic field. The magnetic field bends the particle into a semicircle; an alternating p.d. across the gap accelerates it each time it crosses. Its radius increases with speed (r = p/BQ), so it spirals outwards. The time for each semicircle is the same, so a fixed a.c. frequency works (at non-relativistic speeds).",
   "Detectors: charged particles ionise atoms along their path, leaving tracks (cloud and bubble chambers, wire chambers). A magnetic field curves the tracks: the direction of curvature gives the sign of the charge, and the radius gives the momentum. Neutral particles leave no tracks."
  ],
  "examples": [
   {
    "q": "In a cyclotron, why must the p.d. across the gap reverse every half revolution?",
    "steps": [
     "After crossing the gap the particle travels a semicircle and arrives back at the gap moving the opposite way.",
     "The field across the gap must now point the other way to accelerate it again, so the p.d. must have reversed."
    ]
   }
  ],
  "terms": [
   "thermionic emission",
   "linear accelerator",
   "drift tube",
   "cyclotron",
   "dee",
   "ionisation",
   "bubble chamber"
  ],
  "examiner": [
   "the electric field accelerates the particles",
   "the magnetic field makes the particles move in a circular path",
   "the alternating p.d. reverses while the particle is inside the tube",
   "the tubes get longer because the particles are travelling faster"
  ],
  "mistake": "Saying the magnetic field accelerates the particles (it only changes direction), or not explaining that the time spent in each drift tube is constant.",
  "questions": [
   {
    "q": "Explain why the drift tubes in a linear accelerator get progressively longer.",
    "marks": 3,
    "ms": [
     "The particle is accelerated at each gap, so its speed increases (1)",
     "The a.c. supply has a fixed frequency, so the time spent in each tube must be the same (half a period) (1)",
     "A faster particle travels further in the same time, so the tubes must be longer (1)"
    ],
    "kind": "explain",
    "ans": "The particles speed up but must spend the same half-period in each tube, so each tube must be longer.",
    "worked": [
     "Each gap gives the particle more kinetic energy, so it moves faster through each tube in turn.",
     "The supply frequency is fixed, so the particle must spend exactly half a period in each tube for the polarity to reverse at the right moment.",
     "Distance = speed × time, so for a constant time and rising speed the tubes must get longer."
    ]
   },
   {
    "q": "Explain the roles of the electric and magnetic fields in a cyclotron.",
    "marks": 4,
    "ms": [
     "The magnetic field (perpendicular to the dees) makes the particles move in a circular path / semicircles (1)",
     "The electric field is in the gap between the dees (1)",
     "It accelerates the particles each time they cross the gap (1)",
     "Its direction (the p.d.) reverses every half revolution so they are always accelerated (1)"
    ],
    "kind": "explain",
    "ans": "The magnetic field bends the particles round; the alternating electric field in the gap speeds them up each crossing.",
    "worked": [
     "A uniform magnetic field at right angles to the dees exerts a force perpendicular to the velocity, so each particle moves in a semicircle inside a dee.",
     "The only electric field is in the gap between the dees; there the particle is accelerated.",
     "Because the particle crosses the gap in opposite directions each half turn, the p.d. alternates so the field always accelerates it."
    ]
   }
  ]
 },
 "ph-part.2": {
  "title": "Charged particles in magnetic fields: r = p/BQ and particle tracks",
  "spec": "115, 116",
  "notes": [
   "For a particle moving perpendicular to a magnetic field, the magnetic force provides the centripetal force: \\(BQv = \\dfrac{mv^2}{r}\\), so \\(r = \\dfrac{mv}{BQ} = \\dfrac{p}{BQ}\\).",
   "Faster or heavier particles (more momentum) curve less; a stronger field or a larger charge curves them more tightly. Opposite charges curve in opposite directions.",
   "A track that spirals inwards shows a particle losing momentum (energy) as it ionises the material.",
   "In particle interactions, charge, momentum and mass–energy are always conserved. If tracks suddenly appear from nowhere, an uncharged particle (which leaves no track) must have decayed or interacted there.",
   "When a neutral particle at rest decays into two oppositely charged particles, the tracks start at the same point and curve in opposite directions; their momenta must add to the original momentum."
  ],
  "examples": [
   {
    "q": "A proton moves at 3.0 × 10⁶ m s⁻¹ perpendicular to a 0.50 T field. Find the radius of its path.",
    "steps": [
     "\\(r = \\dfrac{mv}{BQ} = \\dfrac{1.67 \\times 10^{-27} \\times 3.0 \\times 10^6}{0.50 \\times 1.60 \\times 10^{-19}}\\).",
     "r = 0.063 m."
    ]
   }
  ],
  "terms": [
   "radius of curvature",
   "momentum",
   "particle track",
   "bubble chamber",
   "conservation laws"
  ],
  "examiner": [
   "the magnetic force provides the centripetal force",
   "r = p/BQ",
   "the radius decreases as the particle loses momentum",
   "neutral particles leave no tracks"
  ],
  "mistake": "Drawing a track for a neutral particle, or not linking the opposite curvature of two tracks to opposite charges and their momenta.",
  "questions": [
   {
    "q": "An electron moves in a circle of radius 4.0 cm in a magnetic field of 2.0 mT. Calculate its speed.",
    "marks": 3,
    "ms": [
     "r = mv/(Be) (1)",
     "v = Ber/m (1)",
     "v = 1.4 × 10⁷ m s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "1.4 × 10⁷ m s⁻¹",
    "check": {
     "v": [
      14050500.0
     ],
     "unit": "m s^-1",
     "sf": 2
    },
    "worked": [
     "Bev = mv²/r, so v = Ber/m.",
     "v = 2.0 × 10⁻³ × 1.60 × 10⁻¹⁹ × 0.040 ÷ 9.11 × 10⁻³¹.",
     "v = 1.4 × 10⁷ m s⁻¹."
    ]
   },
   {
    "q": "In a bubble chamber photograph, two curved tracks start at the same point, with no track leading to it. They curve in opposite directions. Explain what this shows.",
    "marks": 3,
    "ms": [
     "A neutral particle (no track) must have entered and decayed / interacted at that point (1)",
     "Opposite curvature shows the two particles have opposite charges (1)",
     "Charge is conserved: the total charge is zero, matching the neutral parent (1)"
    ],
    "kind": "explain",
    "ans": "A neutral particle decayed there into a positive and a negative particle (charge conserved).",
    "worked": [
     "Neutral particles don't ionise, so they leave no track; something uncharged must have arrived and decayed at that point.",
     "The two new tracks curve in opposite directions in the magnetic field, so the particles have opposite charges.",
     "Their charges add to zero, which agrees with conservation of charge for a neutral parent."
    ]
   }
  ]
 },
 "ph-part.3": {
  "title": "High energies, E = c²Δm, particle physics units and relativistic lifetimes",
  "spec": "117, 118, 119, 120",
  "notes": [
   "To probe the structure inside nucleons, the probing particles need a de Broglie wavelength smaller than a nucleon (about 10⁻¹⁵ m), so they need very high momentum and energy. High energies are also needed to create new, massive particles.",
   "Mass and energy are equivalent: \\(\\Delta E = c^2\\Delta m\\). In pair production a photon (or collision energy) creates a particle and its antiparticle; in annihilation they meet and become photons. Total energy, momentum and charge are conserved.",
   "Particle physics units: 1 MeV = 1.60 × 10⁻¹³ J, 1 GeV = 1.60 × 10⁻¹⁰ J. Masses are given in MeV/c² or GeV/c²: divide the energy in joules by c² to get kg. A proton's mass is 938 MeV/c².",
   "In annihilation of a particle and its antiparticle at rest, two photons are produced (to conserve momentum), each with energy mc².",
   "Unstable particles moving close to the speed of light live longer, as measured in the lab, than they do at rest: their lifetime is extended (time dilation), so they travel much further before decaying. You need to recognise when this is significant (speeds near c), not calculate it."
  ],
  "examples": [
   {
    "q": "Express the mass of an electron (9.11 × 10⁻³¹ kg) in MeV/c².",
    "steps": [
     "E = mc² = 9.11 × 10⁻³¹ × (3.00 × 10⁸)² = 8.20 × 10⁻¹⁴ J.",
     "In MeV: 8.20 × 10⁻¹⁴ ÷ 1.60 × 10⁻¹³ = 0.51 MeV, so m = 0.51 MeV/c²."
    ]
   }
  ],
  "terms": [
   "mass–energy equivalence",
   "pair production",
   "annihilation",
   "MeV",
   "GeV/c²",
   "time dilation"
  ],
  "examiner": [
   "the de Broglie wavelength must be smaller than the nucleon",
   "ΔE = c²Δm",
   "two photons to conserve momentum",
   "the lifetime is increased because the particle travels close to the speed of light"
  ],
  "mistake": "Using the wrong power of ten for GeV, forgetting to square c, or describing relativistic effects without saying the particle travels further before decaying.",
  "questions": [
   {
    "q": "A proton and an antiproton, both at rest, annihilate. Calculate the energy of each of the two photons produced. (mass of proton = 1.67 × 10⁻²⁷ kg)",
    "marks": 3,
    "ms": [
     "Total mass = 2 × 1.67 × 10⁻²⁷ kg (1)",
     "E = mc² (1)",
     "Each photon = 1.5 × 10⁻¹⁰ J (1)"
    ],
    "kind": "calc",
    "ans": "1.5 × 10⁻¹⁰ J each",
    "check": {
     "v": [
      1.503e-10
     ],
     "unit": "J",
     "sf": 2
    },
    "worked": [
     "Total mass converted = 2 × 1.67 × 10⁻²⁷ = 3.34 × 10⁻²⁷ kg.",
     "Total energy = 3.34 × 10⁻²⁷ × (3.00 × 10⁸)² = 3.01 × 10⁻¹⁰ J.",
     "Two photons share it equally: 1.5 × 10⁻¹⁰ J each (about 940 MeV)."
    ]
   },
   {
    "q": "A particle has a mass of 125 GeV/c². Calculate its mass in kg.",
    "marks": 2,
    "ms": [
     "E = 125 × 1.60 × 10⁻¹⁰ J (= 2.0 × 10⁻⁸ J) (1)",
     "m = E/c² = 2.2 × 10⁻²⁵ kg (1)"
    ],
    "kind": "calc",
    "ans": "2.2 × 10⁻²⁵ kg",
    "check": {
     "v": [
      2.22222e-25
     ],
     "unit": "kg",
     "sf": 2
    },
    "worked": [
     "125 GeV = 125 × 10⁹ × 1.60 × 10⁻¹⁹ J = 2.0 × 10⁻⁸ J.",
     "m = E/c² = 2.0 × 10⁻⁸ ÷ (3.00 × 10⁸)² = 2.2 × 10⁻²⁵ kg."
    ]
   },
   {
    "q": "Explain why particle accelerators need very high energies to investigate the structure of nucleons.",
    "marks": 2,
    "ms": [
     "The de Broglie wavelength must be similar to or smaller than the size of a nucleon (about 10⁻¹⁵ m) (1)",
     "λ = h/p, so a very large momentum (energy) is needed (1)"
    ],
    "kind": "explain",
    "ans": "To resolve detail inside a nucleon the probe's wavelength must be below about 10⁻¹⁵ m, which needs a huge momentum (λ = h/p).",
    "worked": [
     "To 'see' structure the probing particle's wavelength must be about the size of the detail or smaller, around 10⁻¹⁵ m for a nucleon.",
     "λ = h/p, so a tiny wavelength needs a very large momentum, which means a very high energy."
    ]
   }
  ]
 },
 "ph-part.4": {
  "title": "The standard model: quarks, leptons, hadrons and antiparticles",
  "spec": "121, 122",
  "notes": [
   "Fundamental particles in the standard model: six quarks (up, down, strange, charm, bottom, top) and six leptons (electron, muon, tau and their three neutrinos), plus force-carrying particles such as the photon. The model predicted the top quark before it was found.",
   "Quark charges: up, charm, top +⅔e; down, strange, bottom −⅓e. Each quark has baryon number +⅓.",
   "Hadrons are made of quarks. Baryons have three quarks (proton uud, neutron udd), baryon number +1. Mesons are a quark and an antiquark (e.g. π⁺ = u d̄), baryon number 0.",
   "Leptons (electron, muon, tau, neutrinos) are fundamental, not made of quarks. Each has lepton number +1; their antiparticles −1.",
   "Every particle has an antiparticle with the same mass but opposite charge, baryon number and lepton number (e.g. the positron e⁺). Some neutral particles, such as the photon, are their own antiparticle."
  ],
  "examples": [
   {
    "q": "Show that the quark combination uud has the charge of a proton.",
    "steps": [
     "Charge = +⅔ + ⅔ − ⅓ = +1, in units of e.",
     "Baryon number = ⅓ + ⅓ + ⅓ = 1."
    ]
   }
  ],
  "terms": [
   "quark",
   "lepton",
   "hadron",
   "baryon",
   "meson",
   "antiparticle",
   "standard model"
  ],
  "examiner": [
   "baryons are made of three quarks",
   "mesons are made of a quark and an antiquark",
   "leptons are fundamental particles",
   "same mass but opposite charge"
  ],
  "mistake": "Writing 'quarks or antiquarks' ambiguously for a meson (it is one quark and one antiquark), or giving a single quark a baryon number of 0.",
  "questions": [
   {
    "q": "A particle has the quark structure u s̄. State its charge and baryon number, and classify it.",
    "marks": 3,
    "ms": [
     "Charge = +⅔ + ⅓ = +1 (e) (1)",
     "Baryon number = ⅓ − ⅓ = 0 (1)",
     "It is a meson (1)"
    ],
    "kind": "recall",
    "ans": "Charge +1e, baryon number 0: a meson (K⁺)",
    "worked": [
     "u has charge +⅔; s̄ has charge +⅓ (opposite of s). Total +1e.",
     "Baryon numbers: +⅓ for u and −⅓ for s̄, total 0.",
     "A quark–antiquark pair is a meson (this is the K⁺ kaon)."
    ]
   },
   {
    "q": "State two similarities and one difference between a particle and its antiparticle.",
    "marks": 3,
    "ms": [
     "Same mass / rest energy (1)",
     "Same lifetime or spin (other properties not reversed) (1)",
     "Opposite charge (and opposite baryon / lepton number) (1)"
    ],
    "kind": "compare",
    "ans": "Same mass and same spin/lifetime; opposite charge (and opposite baryon and lepton numbers).",
    "worked": [
     "A particle and its antiparticle have exactly the same mass (rest energy).",
     "They also have the same spin and, if unstable, the same lifetime.",
     "But their charge, baryon number and lepton number are opposite."
    ]
   }
  ]
 },
 "ph-part.5": {
  "title": "Conservation laws and particle equations",
  "spec": "123, 124",
  "notes": [
   "In every particle interaction, charge, baryon number and lepton number are conserved (as well as energy and momentum). If any one is not, the interaction cannot happen.",
   "Check by adding up each quantity on both sides of the equation. Antiparticles have the opposite values: the positron has charge +1 and lepton number −1; an antineutrino has lepton number −1.",
   "Beta-minus decay: n → p + e⁻ + ν̄ₑ. At quark level, d → u + e⁻ + ν̄ₑ. Charge 0 = +1 − 1 + 0; baryon number 1 = 1; lepton number 0 = +1 − 1.",
   "Beta-plus decay: p → n + e⁺ + νₑ (inside a nucleus). Lepton number 0 = −1 + 1.",
   "Write particle equations with standard symbols: p, n, e⁻, e⁺, νₑ, ν̄ₑ, μ⁻, π⁺, π⁰, γ; for nuclei, include nucleon and proton numbers."
  ],
  "examples": [
   {
    "q": "Is p + p → p + n + π⁺ possible?",
    "steps": [
     "Charge: +1 + 1 = +2; +1 + 0 + 1 = +2. Conserved.",
     "Baryon number: 1 + 1 = 2; 1 + 1 + 0 = 2. Conserved.",
     "Lepton number: 0 = 0. Conserved, so it is possible (given enough energy)."
    ]
   }
  ],
  "terms": [
   "conservation of charge",
   "baryon number",
   "lepton number",
   "beta decay",
   "neutrino",
   "antineutrino"
  ],
  "examiner": [
   "charge, baryon number and lepton number are conserved",
   "show the total before equals the total after",
   "the antineutrino has lepton number −1",
   "a down quark changes to an up quark"
  ],
  "mistake": "Giving the positron or antineutrino a lepton number of +1, or stating that a quantity is conserved without showing the totals on both sides.",
  "questions": [
   {
    "q": "Use conservation laws to show that the decay π⁺ → μ⁺ + νμ is possible. (π⁺ is a meson; μ⁺ is an antimuon)",
    "marks": 3,
    "ms": [
     "Charge: +1 → +1 + 0 (1)",
     "Baryon number: 0 → 0 + 0 (1)",
     "(Muon) lepton number: 0 → −1 + 1 (1)"
    ],
    "kind": "explain",
    "ans": "Charge, baryon number and lepton number are all conserved.",
    "worked": [
     "Charge: π⁺ is +1; μ⁺ is +1 and the neutrino 0. Total +1 on both sides.",
     "Baryon number: a meson has 0; leptons have 0. Total 0 on both sides.",
     "Lepton number: π⁺ has 0; the antimuon has −1 and the muon neutrino +1, total 0. All conserved, so the decay is possible."
    ]
   },
   {
    "q": "Explain why the interaction p → n + e⁺ cannot occur as written, and what must be added.",
    "marks": 2,
    "ms": [
     "Lepton number is not conserved: 0 before, −1 after (1)",
     "An electron neutrino (lepton number +1) must also be produced (1)"
    ],
    "kind": "explain",
    "ans": "Lepton number changes from 0 to −1; a neutrino νₑ must be added.",
    "worked": [
     "Charge (+1 = 0 + 1) and baryon number (1 = 1) are conserved.",
     "Lepton number: 0 before, but the positron has −1 after. Adding an electron neutrino (+1) makes the total 0: p → n + e⁺ + νₑ.",
     "This only happens inside a nucleus: a free proton cannot decay this way because the neutron has more mass than the proton."
    ]
   }
  ]
 }
});
window.MCQ_PHYS = window.MCQ_PHYS || {};
Object.assign(MCQ_PHYS, {
 "ph-fmech.0": [
  "What does the area under a force–time graph represent?",
  [
   "The change in momentum",
   "The work done",
   "The acceleration",
   "The kinetic energy gained"
  ],
  0,
  "Area = F × Δt = impulse = change in momentum. The area under a force–displacement graph is work done."
 ],
 "ph-fmech.1": [
  "A stationary nucleus splits into two fragments. What can you say about their momenta?",
  [
   "Equal in size and opposite in direction",
   "Equal in size and at right angles",
   "Their sum equals the nucleus's mass × c",
   "Both are zero"
  ],
  0,
  "Total momentum before was zero, so afterwards the two momentum vectors must add to zero: equal and opposite."
 ],
 "ph-fmech.2": [
  "Which quantity is always conserved in a collision between two isolated objects?",
  [
   "Total momentum",
   "Total kinetic energy",
   "The speed of each object",
   "The momentum of each object"
  ],
  0,
  "With no external forces total momentum is always conserved. Kinetic energy is conserved only in elastic collisions."
 ],
 "ph-fmech.3": [
  "Two points are on a rotating disc, one at the rim and one halfway to the centre. Which statement is correct?",
  [
   "They have the same angular velocity but different linear speeds",
   "They have the same linear speed but different angular velocities",
   "Both quantities are the same",
   "The inner point has the greater angular velocity"
  ],
  0,
  "Both turn through the same angle in the same time, so ω is the same; v = ωr, so the rim point moves twice as fast."
 ],
 "ph-fmech.4": [
  "A car goes round a roundabout at a steady speed. Which statement is true?",
  [
   "It is accelerating towards the centre",
   "Its acceleration is zero because its speed is constant",
   "There is an outward centrifugal force on it",
   "The resultant force on it is zero"
  ],
  0,
  "Its direction is changing, so its velocity changes: it accelerates towards the centre, which needs a resultant force (friction) towards the centre."
 ],
 "ph-field.0": [
  "The distance between two point charges is tripled. What happens to the force between them?",
  [
   "It falls to one ninth",
   "It falls to one third",
   "It triples",
   "It is unchanged"
  ],
  0,
  "Coulomb's law is an inverse square law: F ∝ 1/r², so 3 times the distance gives 1/9 of the force."
 ],
 "ph-field.1": [
  "What is the work done moving a 2.0 μC charge 3.0 cm along an equipotential?",
  [
   "0 J",
   "6.0 × 10⁻⁸ J",
   "6.0 × 10⁻⁶ J",
   "It depends on the field strength"
  ],
  0,
  "Along an equipotential ΔV = 0, so W = QΔV = 0. The field does no work because the motion is perpendicular to the force."
 ],
 "ph-field.2": [
  "The p.d. across a capacitor is doubled. What happens to the energy it stores?",
  [
   "It is multiplied by 4",
   "It doubles",
   "It halves",
   "It is unchanged"
  ],
  0,
  "W = ½CV², so doubling V multiplies the energy by 4. The charge Q = CV only doubles."
 ],
 "ph-field.3": [
  "A capacitor discharges through a resistor. After one time constant, what fraction of the initial p.d. remains?",
  [
   "About 37%",
   "50%",
   "About 63%",
   "0%"
  ],
  0,
  "V = V₀e⁻¹ = 0.37V₀ after t = RC. 63% is the fraction lost (or the fraction reached when charging); 50% happens at 0.69RC."
 ],
 "ph-field.4": [
  "What is the unit of magnetic flux?",
  [
   "Wb",
   "T",
   "Wb m⁻²",
   "T m⁻²"
  ],
  0,
  "Φ = BA: tesla × m² = weber (Wb). Flux density B is in T, which equals Wb m⁻²."
 ],
 "ph-field.5": [
  "A wire carrying a current lies parallel to a magnetic field. What is the force on it?",
  [
   "Zero",
   "Maximum",
   "BIl",
   "It depends on the direction of the current"
  ],
  0,
  "F = BIl sin θ and θ = 0 when the wire is parallel to the field, so sin θ = 0 and there is no force."
 ],
 "ph-field.6": [
  "A steady direct current flows in a primary coil wound on an iron core with a secondary coil. What is the e.m.f. in the secondary?",
  [
   "Zero",
   "Constant and non-zero",
   "Alternating",
   "Equal to the primary p.d."
  ],
  0,
  "A steady current gives a constant flux, so the flux linkage of the secondary doesn't change and no e.m.f. is induced (except at the moment of switching)."
 ],
 "ph-part.0": [
  "Why did a few alpha particles bounce back from the gold foil?",
  [
   "They were repelled by a small, dense, positive nucleus",
   "They hit electrons",
   "They were attracted by the nucleus",
   "The foil was too thick"
  ],
  0,
  "Only a tiny, concentrated positive charge could produce a repulsive force large enough to turn an alpha particle round. Electrons are far too light to do this."
 ],
 "ph-part.1": [
  "What does the magnetic field in a cyclotron do to a proton?",
  [
   "Changes its direction but not its speed",
   "Increases its speed",
   "Increases its kinetic energy each turn",
   "Slows it down"
  ],
  0,
  "The magnetic force is always perpendicular to the velocity, so it does no work: it bends the path. The electric field in the gap increases the speed."
 ],
 "ph-part.2": [
  "A charged particle's momentum is doubled in the same magnetic field. What happens to the radius of its path?",
  [
   "It doubles",
   "It halves",
   "It quadruples",
   "It is unchanged"
  ],
  0,
  "r = p/BQ, so r is directly proportional to the momentum."
 ],
 "ph-part.3": [
  "Why are two photons, not one, produced when an electron and a positron annihilate at rest?",
  [
   "To conserve momentum",
   "To conserve charge",
   "To conserve lepton number",
   "Because each particle produces one photon"
  ],
  0,
  "The total momentum before is zero. One photon would carry momentum in some direction, so two photons moving in opposite directions are needed."
 ],
 "ph-part.4": [
  "Which particle is a lepton?",
  [
   "Muon",
   "Proton",
   "Pion",
   "Neutron"
  ],
  0,
  "Muons, like electrons and neutrinos, are fundamental leptons. Protons and neutrons are baryons and the pion is a meson: all are hadrons made of quarks."
 ],
 "ph-part.5": [
  "In β⁻ decay, which particle is emitted with the electron?",
  [
   "An electron antineutrino",
   "An electron neutrino",
   "A positron",
   "A proton"
  ],
  0,
  "Lepton number must stay 0: the electron is +1, so an antineutrino (−1) must also be emitted."
 ]
});
