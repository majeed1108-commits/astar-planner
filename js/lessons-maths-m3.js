/* LESSONS: Mathematics M3. Written for this app, checked against the Pearson IAL specification;
   every numerical answer was recomputed independently before release. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ma-m3-kin.0": {
  "title": "Variable acceleration: acceleration given in terms of t or v",
  "notes": [
   "When acceleration varies, the constant acceleration formulae do not apply. Use \\(a = \\dfrac{dv}{dt}\\) and \\(v = \\dfrac{dx}{dt}\\), integrating and using the starting conditions to find each constant.",
   "If a is given in terms of t, integrate directly: \\(v = \\int a\\,dt\\), then \\(x = \\int v\\,dt\\). Every integration needs its own constant.",
   "If a is given in terms of v (for example a resistance proportional to speed), separate the variables: \\(\\int \\dfrac{dv}{f(v)} = \\int dt\\).",
   "The functions you need are those of P1 to P4: powers, exponentials, \\(\\dfrac{1}{x}\\) giving ln, and simple trigonometric functions.",
   "If the motion changes at some time (for example the force switches off), velocity is continuous: use the speed at the end of one stage to start the next."
  ],
  "examples": [
   {
    "q": "A particle starts from rest with \\(a = 6t\\) m s⁻². Find v when t = 2.",
    "steps": [
     "\\(v = 3t^2 + c\\); at t = 0, v = 0, so c = 0.",
     "\\(v = 3(2)^2 = 12\\) m s⁻¹."
    ]
   }
  ],
  "terms": [
   "variable acceleration",
   "separating variables",
   "constant of integration",
   "initial conditions",
   "continuity of velocity"
  ],
  "examiner": [
   "the differential equation stated first",
   "a constant found for each integration",
   "limits or initial conditions used correctly",
   "continuity of v between stages"
  ],
  "mistake": "Using \\(v = u + at\\) when a depends on t or v: those formulae only hold for constant acceleration.",
  "questions": [
   {
    "q": "A particle P starts from rest at O and moves along a straight line with acceleration \\(4e^{-0.5t}\\) m s⁻² at time t seconds. Find the speed of P when t = 2 and the distance it travels in the first 2 seconds.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: integrate a to get v with a constant",
     "A1: \\(v = 8(1 - e^{-0.5t})\\)",
     "A1: \\(v = 8(1 - e^{-1}) = 5.06\\) m s⁻¹",
     "M1: integrate v, using x = 0 at t = 0",
     "A1: \\(x = 16e^{-1} = 5.89\\) m"
    ],
    "ans": "5.06 m s⁻¹; 5.89 m",
    "check": {
     "v": [
      5.057,
      5.886
     ],
     "tol": 0.003,
     "hint": "the speed, then the distance"
    },
    "worked": [
     "\\(v = \\int 4e^{-0.5t}\\,dt = -8e^{-0.5t} + c\\); v = 0 at t = 0 gives c = 8, so \\(v = 8(1 - e^{-0.5t})\\).",
     "At t = 2: \\(v = 8(1 - e^{-1}) = 5.06\\) m s⁻¹.",
     "\\(x = \\int 8(1 - e^{-0.5t})\\,dt = 8t + 16e^{-0.5t} + k\\); x = 0 at t = 0 gives k = −16.",
     "At t = 2: \\(x = 16 + 16e^{-1} - 16 = 16e^{-1} = 5.89\\) m. v stays positive, so this is the distance travelled."
    ]
   },
   {
    "q": "A particle moves in a straight line against a resistance, so that its acceleration is \\(-0.2(v + 4)\\) m s⁻² when its speed is v m s⁻¹. Its initial speed is 16 m s⁻¹. Find the time it takes to come to rest.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\int \\frac{dv}{v + 4} = -0.2\\int dt\\)",
     "M1: \\(\\ln(v + 4) = -0.2t + c\\)",
     "A1: \\(t = 5\\ln\\frac{20}{v + 4}\\)",
     "A1: \\(t = 5\\ln 5 = 8.05\\) s"
    ],
    "ans": "\\(5\\ln 5\\) s ≈ 8.05 s",
    "check": {
     "v": [
      8.047
     ],
     "tol": 0.003,
     "hint": "the time in seconds"
    },
    "worked": [
     "\\(\\dfrac{dv}{dt} = -0.2(v + 4)\\), so \\(\\displaystyle\\int \\frac{dv}{v + 4} = -0.2\\int dt\\).",
     "\\(\\ln(v + 4) = -0.2t + c\\); at t = 0, v = 16, so \\(c = \\ln 20\\).",
     "\\(t = 5\\ln\\dfrac{20}{v + 4}\\). At rest, v = 0: \\(t = 5\\ln 5 = 8.05\\) s."
    ]
   }
  ]
 },
 "ma-m3-kin.1": {
  "title": "Acceleration in terms of displacement: v dv/dx",
  "notes": [
   "When a is given in terms of x, use \\(a = v\\dfrac{dv}{dx} = \\dfrac{d}{dx}\\left(\\tfrac{1}{2}v^2\\right)\\).",
   "Integrate: \\(\\tfrac{1}{2}v^2 = \\int a\\,dx\\), then use a known speed at a known position for the constant.",
   "To find time as well, write \\(v = \\dfrac{dx}{dt}\\) in terms of x, separate and integrate again.",
   "Watch the direction: if the force acts towards O while P moves away from O, the acceleration is negative.",
   "A 'show that' result needs the differential equation stated, the integration shown, and the constant found."
  ],
  "examples": [
   {
    "q": "\\(a = 2x\\) and v = 1 when x = 0. Find \\(v^2\\) in terms of x.",
    "steps": [
     "\\(\\tfrac{1}{2}v^2 = x^2 + c\\); x = 0, v = 1 gives \\(c = \\tfrac{1}{2}\\).",
     "\\(v^2 = 2x^2 + 1\\)."
    ]
   }
  ],
  "terms": [
   "v dv/dx",
   "displacement",
   "separating variables",
   "initial conditions"
  ],
  "examiner": [
   "\\(v\\frac{dv}{dx}\\) written down",
   "integration of \\(\\tfrac{1}{2}v^2\\) correct",
   "constant from the given conditions",
   "printed answers reached with every line shown"
  ],
  "mistake": "Writing \\(\\int a\\,dx = v\\) instead of \\(\\tfrac{1}{2}v^2\\): integrating with respect to x gives half the square of the speed.",
  "questions": [
   {
    "q": "A particle moves along the positive x-axis with acceleration \\((2x + 3)\\) m s⁻² when its displacement from O is x m. It passes through O with speed 2 m s⁻¹. Find its speed when x = 3.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(v\\frac{dv}{dx} = 2x + 3\\)",
     "M1: \\(\\tfrac{1}{2}v^2 = x^2 + 3x + c\\)",
     "A1: \\(c = 2\\), so \\(v^2 = 2x^2 + 6x + 4\\)",
     "A1: \\(v = \\sqrt{40} = 6.32\\) m s⁻¹"
    ],
    "ans": "\\(2\\sqrt{10}\\) ≈ 6.32 m s⁻¹",
    "check": {
     "v": [
      6.325
     ],
     "tol": 0.003,
     "hint": "the speed in m s⁻¹"
    },
    "worked": [
     "\\(v\\dfrac{dv}{dx} = 2x + 3\\), so \\(\\tfrac{1}{2}v^2 = x^2 + 3x + c\\).",
     "At x = 0, v = 2: \\(2 = c\\). So \\(v^2 = 2x^2 + 6x + 4\\).",
     "At x = 3: \\(v^2 = 18 + 18 + 4 = 40\\), \\(v = 2\\sqrt{10} = 6.32\\) m s⁻¹."
    ]
   },
   {
    "q": "A particle moves away from O along a straight line. When it is x m from O its acceleration is \\(-\\dfrac{v}{x + 2}\\) m s⁻², where v m s⁻¹ is its speed. It leaves O with speed 3 m s⁻¹. Find the distance from O at which it comes to rest.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(v\\frac{dv}{dx} = -\\frac{v}{x + 2}\\), so \\(\\frac{dv}{dx} = -\\frac{1}{x + 2}\\)",
     "M1: \\(v = -\\ln(x + 2) + c\\)",
     "A1: \\(v = 3 - \\ln\\frac{x + 2}{2}\\)",
     "A1: \\(x = 2e^3 - 2 = 38.2\\) m"
    ],
    "ans": "\\(2e^3 - 2\\) ≈ 38.2 m",
    "check": {
     "v": [
      38.17
     ],
     "tol": 0.003,
     "hint": "the distance in metres"
    },
    "worked": [
     "\\(v\\dfrac{dv}{dx} = -\\dfrac{v}{x + 2}\\); dividing by v (v > 0 while moving): \\(\\dfrac{dv}{dx} = -\\dfrac{1}{x + 2}\\).",
     "\\(v = -\\ln(x + 2) + c\\); x = 0, v = 3 gives \\(c = 3 + \\ln 2\\), so \\(v = 3 - \\ln\\dfrac{x + 2}{2}\\).",
     "v = 0 when \\(\\ln\\dfrac{x + 2}{2} = 3\\): \\(x = 2e^3 - 2 = 38.2\\) m."
    ]
   }
  ]
 },
 "ma-m3-ela.0": {
  "title": "Hooke's law for elastic strings and springs",
  "notes": [
   "Hooke's law: the tension in an elastic string or spring stretched by x beyond its natural length l is \\(T = \\dfrac{\\lambda x}{l}\\), where λ is the modulus of elasticity (in newtons).",
   "A spring can also be compressed: the thrust is \\(\\dfrac{\\lambda x}{l}\\) for a compression x. An elastic string cannot push: it goes slack when shorter than l, and then T = 0.",
   "In equilibrium problems, draw the diagram, find each extension from the geometry, then resolve (or take moments) with Hooke's law for each tension.",
   "Symmetry saves work: two identical strings in a symmetrical position have equal tensions.",
   "Extension = stretched length − natural length. Always check the units: λ is a force, x and l are lengths."
  ],
  "examples": [
   {
    "q": "A string of natural length 2 m and modulus 30 N is stretched to 2.5 m. Find the tension.",
    "steps": [
     "x = 0.5 m.",
     "\\(T = \\dfrac{30 \\times 0.5}{2} = 7.5\\) N."
    ]
   }
  ],
  "terms": [
   "Hooke's law",
   "modulus of elasticity",
   "natural length",
   "extension",
   "tension",
   "thrust",
   "slack"
  ],
  "examiner": [
   "extension from the geometry, not the stretched length",
   "resolve with the correct trig ratio",
   "tension the same throughout one string",
   "moments taken where the reaction is unknown"
  ],
  "mistake": "Using the stretched length instead of the extension in \\(T = \\dfrac{\\lambda x}{l}\\).",
  "questions": [
   {
    "q": "A particle of mass 2 kg hangs in equilibrium at the end of a light elastic string of natural length 0.8 m and modulus 49 N, whose other end is fixed. Find the extension of the string.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: T = 2g",
     "M1: \\(2g = \\frac{49x}{0.8}\\)",
     "A1: x = 0.32 m"
    ],
    "ans": "0.32 m",
    "check": {
     "v": [
      0.32
     ],
     "hint": "the extension in metres"
    },
    "worked": [
     "In equilibrium, T = 2g = 19.6 N.",
     "\\(19.6 = \\dfrac{49x}{0.8}\\), so \\(x = \\dfrac{19.6 \\times 0.8}{49} = 0.32\\) m."
    ]
   },
   {
    "q": "A particle of mass 1.5 kg is attached to one end of each of two identical light elastic strings, each of natural length 0.6 m and modulus λ N. The other ends are fixed at points A and B, 1.6 m apart on the same horizontal level. The particle hangs in equilibrium 0.6 m below the midpoint of AB. Find λ.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: each string is 1.0 m long, extension 0.4 m",
     "M1: resolve vertically: \\(2T\\cos\\theta = 1.5g\\) with \\(\\cos\\theta = 0.6\\)",
     "A1: T = 12.25 N",
     "M1: \\(12.25 = \\frac{0.4\\lambda}{0.6}\\)",
     "A1: λ = 18.4 N"
    ],
    "ans": "λ = 18.375 ≈ 18.4 N",
    "check": {
     "v": [
      18.375
     ],
     "tol": 0.003,
     "hint": "the modulus in newtons"
    },
    "worked": [
     "Each string runs from A (or B) to the particle: \\(\\sqrt{0.8^2 + 0.6^2} = 1.0\\) m, so the extension is 0.4 m.",
     "By symmetry the tensions are equal. The angle θ with the vertical has \\(\\cos\\theta = 0.6\\).",
     "Resolving vertically: \\(2T(0.6) = 1.5 \\times 9.8\\), so T = 12.25 N.",
     "Hooke: \\(12.25 = \\dfrac{\\lambda \\times 0.4}{0.6}\\), so λ = 18.375 ≈ 18.4 N."
    ]
   }
  ]
 },
 "ma-m3-ela.1": {
  "title": "Elastic potential energy and work-energy problems",
  "notes": [
   "The elastic potential energy (EPE) stored in a string or spring with extension (or compression) x is \\(\\dfrac{\\lambda x^2}{2l}\\).",
   "The work done stretching from extension a to extension b is the change in EPE: \\(\\dfrac{\\lambda(b^2 - a^2)}{2l}\\). It is not \\(\\dfrac{\\lambda(b - a)^2}{2l}\\).",
   "Energy equations now have three kinds of energy: kinetic, gravitational potential and elastic potential. With no resistances, the total stays the same.",
   "With a resistance or friction, the loss of total energy equals the work done against it.",
   "An elastic string stores no energy while slack, so start counting EPE only once the string is taut."
  ],
  "examples": [
   {
    "q": "Find the EPE in a spring of natural length 0.5 m and modulus 20 N compressed by 0.1 m.",
    "steps": [
     "\\(\\dfrac{20 \\times 0.1^2}{2 \\times 0.5} = 0.2\\) J."
    ]
   }
  ],
  "terms": [
   "elastic potential energy",
   "work done",
   "conservation of energy",
   "work-energy principle"
  ],
  "examiner": [
   "every energy term present: KE, GPE and EPE",
   "EPE uses the extension squared",
   "a clear level for zero GPE",
   "the quadratic solved and the right root chosen"
  ],
  "mistake": "Leaving out one energy term, most often the EPE at the start or the GPE change, which caps the marks.",
  "questions": [
   {
    "q": "A light elastic string has natural length 1.2 m and modulus 30 N. Find the EPE when its length is 1.5 m, and the work done in stretching it from 1.5 m to 1.8 m.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: \\(\\frac{\\lambda x^2}{2l}\\) with x = 0.3",
     "A1: 1.125 J",
     "A1: \\(\\frac{30(0.6^2 - 0.3^2)}{2.4} = 3.375\\) J"
    ],
    "ans": "1.125 J; 3.375 J",
    "check": {
     "v": [
      1.125,
      3.375
     ],
     "hint": "the EPE, then the work done"
    },
    "worked": [
     "At 1.5 m, x = 0.3: EPE \\(= \\dfrac{30 \\times 0.09}{2.4} = 1.125\\) J.",
     "At 1.8 m, x = 0.6: EPE \\(= \\dfrac{30 \\times 0.36}{2.4} = 4.5\\) J.",
     "Work done = 4.5 − 1.125 = 3.375 J."
    ]
   },
   {
    "q": "A particle of mass 0.5 kg is attached to one end of a light elastic string of natural length 1 m and modulus 24.5 N. The other end is fixed at O. The particle is released from rest at O and falls vertically. Find the greatest distance below O that it reaches.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: energy equation at the lowest point, d m below O",
     "A1: GPE lost \\(0.5 \\times 9.8 \\times d\\)",
     "A1: EPE gained \\(\\frac{24.5(d - 1)^2}{2}\\)",
     "M1: solve \\(d^2 - 2.4d + 1 = 0\\)",
     "A1: d = 1.86 m"
    ],
    "ans": "1.86 m",
    "check": {
     "v": [
      1.863
     ],
     "tol": 0.003,
     "hint": "the distance in metres"
    },
    "worked": [
     "At the lowest point the particle is momentarily at rest, d m below O, with extension d − 1.",
     "GPE lost = EPE gained: \\(4.9d = \\dfrac{24.5(d - 1)^2}{2} = 12.25(d - 1)^2\\).",
     "\\(12.25d^2 - 29.4d + 12.25 = 0\\), so \\(d^2 - 2.4d + 1 = 0\\).",
     "\\(d = \\dfrac{2.4 + \\sqrt{1.76}}{2} = 1.86\\) m (the other root, 0.54, is less than the natural length, so it is rejected)."
    ]
   }
  ]
 },
 "ma-m3-dyn.0": {
  "title": "Variable forces and Newton's law of gravitation",
  "notes": [
   "Newton's second law still holds when the force varies: \\(F = ma\\), with a written as \\(\\dfrac{dv}{dt}\\) or \\(v\\dfrac{dv}{dx}\\) to suit the variable F depends on.",
   "Newton's law of gravitation: the force between masses varies inversely as the square of the distance between their centres: \\(F = \\dfrac{k}{x^2}\\).",
   "At the Earth's surface (x = R) the force is mg, so \\(k = mgR^2\\) and the force at distance x from the centre is \\(\\dfrac{mgR^2}{x^2}\\).",
   "For a particle moving away from the Earth: \\(mv\\dfrac{dv}{dx} = -\\dfrac{mgR^2}{x^2}\\). Integrating gives \\(\\tfrac{1}{2}v^2 = \\dfrac{gR^2}{x} + c\\).",
   "If a force tends to zero as x grows, the speed can tend to a limiting value: let x → ∞ in your expression."
  ],
  "examples": [
   {
    "q": "Write the gravitational force on a 3 kg particle 2R from the Earth's centre.",
    "steps": [
     "\\(\\dfrac{3gR^2}{(2R)^2} = \\dfrac{3g}{4}\\) N, towards the centre."
    ]
   }
  ],
  "terms": [
   "variable force",
   "Newton's second law",
   "inverse square law",
   "gravitation",
   "escape speed"
  ],
  "examiner": [
   "the sign of the force matches its direction",
   "\\(k = mgR^2\\) found from the surface",
   "limits or constants used correctly",
   "x measured from the centre, not the surface"
  ],
  "mistake": "Measuring x from the Earth's surface in \\(\\dfrac{mgR^2}{x^2}\\): x is the distance from the centre.",
  "questions": [
   {
    "q": "A particle P of mass 0.5 kg moves along the positive x-axis. The only force on it is directed away from O and has magnitude \\(\\dfrac{2}{x^2}\\) N when OP = x m. P starts from rest at x = 1. Find its speed when x = 4, and show that its speed never exceeds \\(2\\sqrt{2}\\) m s⁻¹.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(0.5v\\frac{dv}{dx} = \\frac{2}{x^2}\\)",
     "A1: \\(\\tfrac{1}{2}v^2 = 4\\left(1 - \\frac{1}{x}\\right)\\)",
     "M1: substitute x = 4",
     "A1: \\(v = \\sqrt{6} = 2.45\\) m s⁻¹",
     "A1: \\(v^2 = 8\\left(1 - \\frac{1}{x}\\right) < 8\\), so \\(v < 2\\sqrt{2}\\)"
    ],
    "ans": "\\(\\sqrt{6}\\) ≈ 2.45 m s⁻¹; the speed tends to \\(2\\sqrt{2}\\) ≈ 2.83 m s⁻¹",
    "check": {
     "v": [
      2.449,
      2.828
     ],
     "tol": 0.003,
     "hint": "the speed at x = 4, then the limit"
    },
    "worked": [
     "\\(0.5v\\dfrac{dv}{dx} = \\dfrac{2}{x^2}\\), so \\(v\\dfrac{dv}{dx} = \\dfrac{4}{x^2}\\) and \\(\\tfrac{1}{2}v^2 = -\\dfrac{4}{x} + c\\).",
     "x = 1, v = 0 gives c = 4, so \\(v^2 = 8\\left(1 - \\dfrac{1}{x}\\right)\\).",
     "At x = 4: \\(v^2 = 6\\), \\(v = 2.45\\) m s⁻¹.",
     "For every x, \\(1 - \\dfrac{1}{x} < 1\\), so \\(v^2 < 8\\): the speed approaches but never reaches \\(2\\sqrt{2} = 2.83\\) m s⁻¹."
    ]
   },
   {
    "q": "A particle is projected vertically upwards from the surface of the Earth with speed u. The Earth is a sphere of radius R = 6.4 × 10⁶ m and the gravitational force at distance x from its centre is \\(\\dfrac{mgR^2}{x^2}\\). Air resistance is ignored. Find u if the particle just reaches a height R above the surface.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(mv\\frac{dv}{dx} = -\\frac{mgR^2}{x^2}\\)",
     "A1: \\(\\tfrac{1}{2}v^2 = \\frac{gR^2}{x} + c\\)",
     "M1: v = u at x = R and v = 0 at x = 2R",
     "A1: \\(u^2 = gR\\)",
     "A1: u = 7920 m s⁻¹"
    ],
    "ans": "\\(u = \\sqrt{gR}\\) ≈ 7920 m s⁻¹",
    "check": {
     "v": [
      7920
     ],
     "tol": 0.003,
     "hint": "u in m s⁻¹"
    },
    "worked": [
     "\\(v\\dfrac{dv}{dx} = -\\dfrac{gR^2}{x^2}\\), so \\(\\tfrac{1}{2}v^2 = \\dfrac{gR^2}{x} + c\\).",
     "At x = R, v = u: \\(c = \\tfrac{1}{2}u^2 - gR\\).",
     "At x = 2R, v = 0: \\(0 = \\dfrac{gR}{2} + \\tfrac{1}{2}u^2 - gR\\), so \\(u^2 = gR\\).",
     "\\(u = \\sqrt{9.8 \\times 6.4 \\times 10^6} = 7920\\) m s⁻¹ (3 s.f.)."
    ]
   }
  ]
 },
 "ma-m3-dyn.1": {
  "title": "Simple harmonic motion",
  "notes": [
   "A particle moves with simple harmonic motion (SHM) about a centre O if its acceleration is towards O and proportional to its distance from O: \\(\\ddot{x} = -\\omega^2 x\\).",
   "To prove SHM, write Newton's second law at a general displacement x, simplify to \\(\\ddot{x} = -\\omega^2 x\\), and state the conclusion.",
   "Standard results (quotable): \\(v^2 = \\omega^2(a^2 - x^2)\\); period \\(T = \\dfrac{2\\pi}{\\omega}\\); maximum speed \\(a\\omega\\) at O; maximum acceleration \\(a\\omega^2\\) at the ends.",
   "\\(x = a\\sin\\omega t\\) if timing starts at O, and \\(x = a\\cos\\omega t\\) if timing starts at an end point. Work in radians.",
   "For time between two points, use one of these forms and symmetry: a quarter period runs from O to an end."
  ],
  "examples": [
   {
    "q": "SHM has amplitude 2 m and ω = 3. Find the maximum speed.",
    "steps": [
     "\\(a\\omega = 2 \\times 3 = 6\\) m s⁻¹."
    ]
   }
  ],
  "terms": [
   "simple harmonic motion",
   "amplitude",
   "period",
   "angular frequency",
   "centre of oscillation"
  ],
  "examiner": [
   "\\(\\ddot{x} = -\\omega^2 x\\) reached and SHM concluded",
   "radians on the calculator",
   "the right form (sin from O, cos from an end)",
   "a single time found, not times combined"
  ],
  "mistake": "Using a for acceleration in SHM work: in the standard formulae a is the amplitude.",
  "questions": [
   {
    "q": "A particle moves with SHM of period π s and amplitude 0.5 m. Find its maximum speed, its maximum acceleration, and its speed when it is 0.3 m from the centre.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: \\(\\omega = \\frac{2\\pi}{\\pi} = 2\\)",
     "B1: maximum speed \\(a\\omega = 1\\) m s⁻¹",
     "B1: maximum acceleration \\(a\\omega^2 = 2\\) m s⁻²",
     "B1: \\(v = 2\\sqrt{0.25 - 0.09} = 0.8\\) m s⁻¹"
    ],
    "ans": "1 m s⁻¹; 2 m s⁻²; 0.8 m s⁻¹",
    "check": {
     "v": [
      1,
      2,
      0.8
     ],
     "hint": "maximum speed, maximum acceleration, then the speed"
    },
    "worked": [
     "\\(\\omega = \\dfrac{2\\pi}{T} = 2\\).",
     "Maximum speed \\(a\\omega = 0.5 \\times 2 = 1\\) m s⁻¹; maximum acceleration \\(a\\omega^2 = 0.5 \\times 4 = 2\\) m s⁻².",
     "\\(v^2 = 4(0.25 - 0.09) = 0.64\\), so v = 0.8 m s⁻¹."
    ]
   },
   {
    "q": "A particle moves with SHM about O with amplitude 3 m and period 4 s. Find the time it takes to move directly from O to a point 2 m from O, and the total time in one complete oscillation for which it is more than 2 m from O.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: \\(\\omega = \\frac{\\pi}{2}\\)",
     "M1: \\(2 = 3\\sin\\left(\\frac{\\pi}{2}t\\right)\\)",
     "A1: t = 0.465 s",
     "M1: time beyond 2 m in one quarter is 1 − 0.465, times 4",
     "A1: 2.14 s"
    ],
    "ans": "0.465 s; 2.14 s",
    "check": {
     "v": [
      0.4646,
      2.1416
     ],
     "tol": 0.003,
     "hint": "the first time, then the total time"
    },
    "worked": [
     "\\(\\omega = \\dfrac{2\\pi}{4} = \\dfrac{\\pi}{2}\\). From O, \\(x = 3\\sin\\left(\\dfrac{\\pi t}{2}\\right)\\).",
     "\\(\\sin\\left(\\dfrac{\\pi t}{2}\\right) = \\dfrac{2}{3}\\): \\(t = \\dfrac{2}{\\pi}\\arcsin\\dfrac{2}{3} = 0.465\\) s.",
     "A quarter period (1 s) runs from O to the end, so in each quarter the particle is beyond 2 m for 1 − 0.465 = 0.535 s.",
     "There are four such quarters in an oscillation: 4 × 0.535 = 2.14 s."
    ]
   }
  ]
 },
 "ma-m3-dyn.2": {
  "title": "Oscillations on elastic strings and springs",
  "notes": [
   "A particle hanging on a spring or string first rests at the equilibrium position, where \\(mg = \\dfrac{\\lambda e}{l}\\) gives the equilibrium extension e.",
   "Measure x from the equilibrium position. Newton's second law at a general point gives \\(m\\ddot{x} = mg - \\dfrac{\\lambda(e + x)}{l} = -\\dfrac{\\lambda x}{l}\\), so \\(\\ddot{x} = -\\dfrac{\\lambda}{ml}x\\): SHM with \\(\\omega^2 = \\dfrac{\\lambda}{ml}\\).",
   "Show the full equation of motion, including the weight, before simplifying. The weight cancels with the equilibrium tension.",
   "A spring can push, so its motion is SHM throughout. A string goes slack if the particle rises more than e above equilibrium; from then on it moves freely under gravity.",
   "Oscillations in the spec are along the line of the string or spring only. On a smooth horizontal surface there is no weight term, and the centre is where the string is at natural length."
  ],
  "examples": [
   {
    "q": "Find ω for a 0.5 kg particle on a spring of natural length 0.4 m and modulus 20 N.",
    "steps": [
     "\\(\\omega^2 = \\dfrac{20}{0.5 \\times 0.4} = 100\\), so ω = 10."
    ]
   }
  ],
  "terms": [
   "equilibrium position",
   "equation of motion",
   "SHM",
   "slack",
   "free motion under gravity"
  ],
  "examiner": [
   "equation of motion at a general point, with the weight",
   "x measured from equilibrium",
   "the amplitude taken from the release point",
   "the change to free motion when the string goes slack"
  ],
  "mistake": "Writing the extension as a fixed number or as \\((e - x)\\) with the wrong sign, so the tension does not vary correctly with x.",
  "questions": [
   {
    "q": "A particle of mass 0.4 kg hangs from a light spring of natural length 0.5 m and modulus 19.6 N. Find the equilibrium extension. The particle is pulled down a further 0.05 m and released. Show that it moves with SHM, and find the period and the maximum speed.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(0.4g = \\frac{19.6e}{0.5}\\)",
     "A1: e = 0.1 m",
     "M1: \\(0.4\\ddot{x} = 0.4g - \\frac{19.6(0.1 + x)}{0.5}\\)",
     "A1: \\(\\ddot{x} = -98x\\), so SHM",
     "A1: period \\(\\frac{2\\pi}{\\sqrt{98}} = 0.635\\) s",
     "A1: maximum speed \\(0.05\\sqrt{98} = 0.495\\) m s⁻¹"
    ],
    "ans": "0.1 m; 0.635 s; 0.495 m s⁻¹",
    "check": {
     "v": [
      0.1,
      0.6347,
      0.495
     ],
     "tol": 0.003,
     "hint": "the extension, the period, then the maximum speed"
    },
    "worked": [
     "Equilibrium: \\(3.92 = \\dfrac{19.6e}{0.5}\\), so e = 0.1 m.",
     "At x below equilibrium: \\(0.4\\ddot{x} = 3.92 - 39.2(0.1 + x) = -39.2x\\), so \\(\\ddot{x} = -98x\\): SHM with \\(\\omega = \\sqrt{98}\\).",
     "Period \\(= \\dfrac{2\\pi}{\\sqrt{98}} = 0.635\\) s.",
     "Amplitude 0.05 m, so maximum speed \\(= 0.05\\sqrt{98} = 0.495\\) m s⁻¹."
    ]
   },
   {
    "q": "A particle of mass 0.2 kg hangs from a light elastic string of natural length 0.8 m and modulus 7.84 N. It is pulled down 0.5 m below its equilibrium position and released. Find its speed when the string becomes slack, and how much higher it then rises.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: e = 0.2 m",
     "B1: \\(\\omega^2 = \\frac{7.84}{0.2 \\times 0.8} = 49\\)",
     "M1: \\(v^2 = 49(0.5^2 - 0.2^2)\\)",
     "A1: v = 3.21 m s⁻¹",
     "A1: further rise \\(\\frac{v^2}{2g} = 0.525\\) m"
    ],
    "ans": "3.21 m s⁻¹; 0.525 m",
    "check": {
     "v": [
      3.208,
      0.525
     ],
     "tol": 0.003,
     "hint": "the speed, then the extra height"
    },
    "worked": [
     "Equilibrium: \\(0.2 \\times 9.8 = \\dfrac{7.84e}{0.8}\\), so e = 0.2 m.",
     "While taut, SHM about equilibrium with \\(\\omega^2 = \\dfrac{7.84}{0.2 \\times 0.8} = 49\\) and amplitude 0.5 m.",
     "The string is slack 0.2 m above equilibrium: \\(v^2 = 49(0.25 - 0.04) = 10.29\\), v = 3.21 m s⁻¹.",
     "Then it moves freely under gravity: rise \\(= \\dfrac{10.29}{2 \\times 9.8} = 0.525\\) m."
    ]
   }
  ]
 },
 "ma-m3-cir.0": {
  "title": "Angular speed and radial acceleration",
  "notes": [
   "A particle moving in a circle of radius r with angular speed ω rad s⁻¹ has speed \\(v = r\\omega\\).",
   "Convert revolutions: 1 revolution = 2π radians, so n rev min⁻¹ = \\(\\dfrac{2\\pi n}{60}\\) rad s⁻¹.",
   "Even at constant speed, the velocity changes direction, so there is an acceleration towards the centre: \\(r\\omega^2 = \\dfrac{v^2}{r}\\).",
   "Newton's second law towards the centre: the resultant force towards the centre is \\(mr\\omega^2\\) (or \\(\\dfrac{mv^2}{r}\\)). Some real force (friction, tension, a reaction) must provide it.",
   "For a particle on a rough turntable, friction provides the force; it is on the point of slipping when \\(F = \\mu R\\)."
  ],
  "examples": [
   {
    "q": "A wheel turns at 30 rev min⁻¹. Find ω.",
    "steps": [
     "\\(\\dfrac{30 \\times 2\\pi}{60} = \\pi\\) rad s⁻¹."
    ]
   }
  ],
  "terms": [
   "angular speed",
   "radian",
   "radial acceleration",
   "centripetal force",
   "limiting friction"
  ],
  "examiner": [
   "revolutions converted to radians",
   "acceleration towards the centre, not outwards",
   "the force that provides it named",
   "\\(F \\leq \\mu R\\) used for the limit"
  ],
  "mistake": "Adding an outward 'centrifugal force' to the force diagram: only real forces appear, and their resultant points to the centre.",
  "questions": [
   {
    "q": "A wheel of radius 0.35 m turns at 120 revolutions per minute. Find the angular speed, the speed of a point on the rim, and the magnitude of its acceleration.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\omega = \\frac{120 \\times 2\\pi}{60}\\)",
     "A1: \\(\\omega = 4\\pi = 12.6\\) rad s⁻¹",
     "A1: \\(v = 0.35 \\times 4\\pi = 4.40\\) m s⁻¹",
     "A1: \\(r\\omega^2 = 55.3\\) m s⁻²"
    ],
    "ans": "4π ≈ 12.6 rad s⁻¹; 4.40 m s⁻¹; 55.3 m s⁻²",
    "check": {
     "v": [
      12.566,
      4.398,
      55.27
     ],
     "tol": 0.003,
     "hint": "ω, v, then the acceleration"
    },
    "worked": [
     "\\(\\omega = \\dfrac{120 \\times 2\\pi}{60} = 4\\pi = 12.6\\) rad s⁻¹.",
     "\\(v = r\\omega = 0.35 \\times 4\\pi = 4.40\\) m s⁻¹.",
     "\\(a = r\\omega^2 = 0.35 \\times 16\\pi^2 = 55.3\\) m s⁻², towards the centre."
    ]
   },
   {
    "q": "A coin rests on a rough horizontal turntable 0.15 m from the centre. The coefficient of friction is 0.4. Find the greatest angular speed at which the turntable can rotate without the coin slipping.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: R = mg",
     "M1: \\(F = m(0.15)\\omega^2\\)",
     "M1: \\(F \\leq 0.4R\\)",
     "A1: ω = 5.11 rad s⁻¹"
    ],
    "ans": "5.11 rad s⁻¹",
    "check": {
     "v": [
      5.112
     ],
     "tol": 0.003,
     "hint": "ω in rad s⁻¹"
    },
    "worked": [
     "Vertically: R = mg. Friction provides the force towards the centre: \\(F = 0.15m\\omega^2\\).",
     "No slipping needs \\(F \\leq \\mu R\\): \\(0.15m\\omega^2 \\leq 0.4mg\\).",
     "\\(\\omega^2 \\leq \\dfrac{0.4 \\times 9.8}{0.15} = 26.13\\), so ω ≤ 5.11 rad s⁻¹."
    ]
   }
  ]
 },
 "ma-m3-cir.1": {
  "title": "Horizontal circles: conical pendulums and banked tracks",
  "notes": [
   "For motion in a horizontal circle, resolve vertically (no vertical acceleration, so forces balance) and horizontally (resultant towards the centre equals \\(mr\\omega^2\\) or \\(\\dfrac{mv^2}{r}\\)).",
   "Conical pendulum: a string of length l at angle θ to the vertical gives radius \\(r = l\\sin\\theta\\). Then \\(T\\cos\\theta = mg\\) and \\(T\\sin\\theta = m(l\\sin\\theta)\\omega^2\\), so \\(T = ml\\omega^2\\).",
   "Banked track at angle θ with no friction: \\(R\\cos\\theta = mg\\) and \\(R\\sin\\theta = \\dfrac{mv^2}{r}\\), so \\(\\tan\\theta = \\dfrac{v^2}{rg}\\).",
   "With friction, it acts down the slope at the greatest speed and up the slope at the least speed. Use \\(F = \\mu R\\) at the limit.",
   "Elastic strings can appear too: find the tension from Hooke's law with the extension from the geometry."
  ],
  "examples": [
   {
    "q": "A conical pendulum of length 1 m has a particle of mass 0.2 kg moving with ω = 4. Find the tension.",
    "steps": [
     "\\(T = ml\\omega^2 = 0.2 \\times 1 \\times 16 = 3.2\\) N."
    ]
   }
  ],
  "terms": [
   "conical pendulum",
   "banked track",
   "resolve",
   "radius of the circle",
   "limiting friction"
  ],
  "examiner": [
   "the radius of the circle, not the string length",
   "vertical equation complete",
   "friction direction for the greatest or least speed",
   "R not taken as mg cos θ on a banked track"
  ],
  "mistake": "Using the string length as the radius: the radius is the horizontal distance to the axis, \\(l\\sin\\theta\\).",
  "questions": [
   {
    "q": "A particle of mass 0.3 kg is attached to one end of a light inextensible string of length 0.8 m, whose other end is fixed. The particle moves in a horizontal circle with angular speed 5 rad s⁻¹. Find the tension in the string and the angle the string makes with the vertical.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(T\\cos\\theta = 0.3g\\)",
     "M1: \\(T\\sin\\theta = 0.3(0.8\\sin\\theta)(25)\\)",
     "A1: T = 6 N",
     "M1: \\(\\cos\\theta = \\frac{0.3 \\times 9.8}{6}\\)",
     "A1: θ = 60.7°"
    ],
    "ans": "6 N; 60.7°",
    "check": {
     "v": [
      6,
      60.66
     ],
     "tol": 0.003,
     "hint": "the tension, then the angle in degrees"
    },
    "worked": [
     "Radius \\(r = 0.8\\sin\\theta\\).",
     "Horizontally: \\(T\\sin\\theta = 0.3 \\times 0.8\\sin\\theta \\times 25\\), so T = 6 N.",
     "Vertically: \\(6\\cos\\theta = 2.94\\), \\(\\cos\\theta = 0.49\\), θ = 60.7°."
    ]
   },
   {
    "q": "A bend on a road is part of a horizontal circle of radius 80 m and is banked at 15° to the horizontal. Find the speed at which a car can go round with no tendency to slip. The coefficient of friction between the tyres and the road is 0.3. Find the greatest speed at which the car can go round without slipping.",
    "marks": 6,
    "kind": "method",
    "ms": [
     "M1: \\(R\\cos 15° = mg\\) and \\(R\\sin 15° = \\frac{mv^2}{80}\\)",
     "M1: \\(v^2 = 80g\\tan 15°\\)",
     "A1: v = 14.5 m s⁻¹",
     "M1: with friction 0.3R down the slope: \\(R\\cos 15° - 0.3R\\sin 15° = mg\\)",
     "M1: \\(R\\sin 15° + 0.3R\\cos 15° = \\frac{mv^2}{80}\\)",
     "A1: v = 22.0 m s⁻¹"
    ],
    "ans": "14.5 m s⁻¹; 22.0 m s⁻¹",
    "check": {
     "v": [
      14.49,
      22.0
     ],
     "tol": 0.003,
     "hint": "the speed with no friction, then the greatest speed"
    },
    "worked": [
     "No friction: \\(\\tan 15° = \\dfrac{v^2}{80 \\times 9.8}\\), so \\(v^2 = 210.1\\), v = 14.5 m s⁻¹.",
     "At the greatest speed, friction acts down the slope and is limiting, F = 0.3R.",
     "Vertically: \\(R(\\cos 15° - 0.3\\sin 15°) = mg\\). Horizontally: \\(R(\\sin 15° + 0.3\\cos 15°) = \\dfrac{mv^2}{80}\\).",
     "Dividing: \\(v^2 = 80 \\times 9.8 \\times \\dfrac{\\sin 15° + 0.3\\cos 15°}{\\cos 15° - 0.3\\sin 15°} = 484.2\\), v = 22.0 m s⁻¹."
    ]
   }
  ]
 },
 "ma-m3-cir.2": {
  "title": "Motion in a vertical circle",
  "notes": [
   "In a vertical circle the speed changes, so use two equations: conservation of energy between two points, and Newton's second law towards the centre at the point of interest.",
   "Towards the centre at angle θ from the lowest point (string): \\(T - mg\\cos\\theta = \\dfrac{mv^2}{r}\\). At the top: \\(T + mg = \\dfrac{mv^2}{r}\\).",
   "A string goes slack (T = 0) or a particle leaves a surface (R = 0) when the force needed drops to zero. A rod can push, so a particle on a rod completes the circle if it reaches the top with v ≥ 0.",
   "A particle on a string completes the circle only if T ≥ 0 at the top, which needs \\(v^2 \\geq gr\\) there.",
   "After the string goes slack or the particle leaves the surface, it moves as a projectile: resolve its velocity at that point."
  ],
  "examples": [
   {
    "q": "A particle on a string of length 0.5 m has speed 3 m s⁻¹ at the top. Is the string taut?",
    "steps": [
     "\\(T = \\dfrac{m(9)}{0.5} - 9.8m = 8.2m > 0\\).",
     "Yes, the string is taut."
    ]
   }
  ],
  "terms": [
   "vertical circle",
   "energy conservation",
   "tension",
   "normal reaction",
   "slack",
   "projectile"
  ],
  "examiner": [
   "energy and the radial equation both used",
   "the weight component in the radial equation",
   "T = 0 or R = 0, not v = 0, for leaving the circle",
   "projectile motion from the right velocity"
  ],
  "mistake": "Setting v = 0 instead of T = 0 for where a string goes slack: the particle still has speed when it leaves the circle.",
  "questions": [
   {
    "q": "A particle of mass 0.5 kg on a light inextensible string of length 0.8 m moves in a vertical circle about a fixed point O. Its speed at the lowest point is 7 m s⁻¹. Find its speed at the highest point, and the tension in the string at the highest and lowest points.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: \\(\\tfrac{1}{2}m(49) = \\tfrac{1}{2}mv^2 + mg(1.6)\\)",
     "A1: v = 4.2 m s⁻¹",
     "M1: \\(T + 0.5g = \\frac{0.5(17.64)}{0.8}\\)",
     "A1: T = 6.125 N at the top",
     "A1: \\(T = 0.5g + \\frac{0.5(49)}{0.8} = 35.5\\) N at the bottom"
    ],
    "ans": "4.2 m s⁻¹; 6.125 N; 35.5 N",
    "check": {
     "v": [
      4.2,
      6.125,
      35.525
     ],
     "tol": 0.003,
     "hint": "the speed at the top, then the tension at the top, then at the bottom"
    },
    "worked": [
     "Energy, rising 1.6 m: \\(v^2 = 49 - 2(9.8)(1.6) = 17.64\\), v = 4.2 m s⁻¹.",
     "At the top: \\(T + 4.9 = \\dfrac{0.5 \\times 17.64}{0.8} = 11.025\\), T = 6.125 N.",
     "At the bottom: \\(T - 4.9 = \\dfrac{0.5 \\times 49}{0.8} = 30.625\\), T = 35.5 N."
    ]
   },
   {
    "q": "A particle is slightly disturbed from rest at the top of a smooth fixed sphere of radius 2 m and slides down its outer surface. Find the angle between the radius to the particle and the upward vertical when it leaves the surface, and its speed then.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: energy: \\(v^2 = 2g(2)(1 - \\cos\\theta)\\)",
     "M1: \\(mg\\cos\\theta - R = \\frac{mv^2}{2}\\)",
     "M1: R = 0",
     "A1: \\(\\cos\\theta = \\frac{2}{3}\\), θ = 48.2°",
     "A1: v = 3.61 m s⁻¹"
    ],
    "ans": "48.2°; 3.61 m s⁻¹",
    "check": {
     "v": [
      48.19,
      3.615
     ],
     "tol": 0.003,
     "hint": "the angle in degrees, then the speed"
    },
    "worked": [
     "Energy: having dropped \\(2(1 - \\cos\\theta)\\), \\(v^2 = 2 \\times 9.8 \\times 2(1 - \\cos\\theta)\\).",
     "Towards the centre: \\(mg\\cos\\theta - R = \\dfrac{mv^2}{2}\\).",
     "It leaves when R = 0: \\(g\\cos\\theta = 2g(1 - \\cos\\theta)\\), so \\(\\cos\\theta = \\dfrac{2}{3}\\), θ = 48.2°.",
     "\\(v^2 = 39.2 \\times \\dfrac{1}{3} = 13.07\\), v = 3.61 m s⁻¹."
    ]
   }
  ]
 },
 "ma-m3-sta.0": {
  "title": "Centres of mass by integration",
  "notes": [
   "Uniform lamina under y = f(x) from x = a to b: \\(\\bar{x} = \\dfrac{\\int xy\\,dx}{\\int y\\,dx}\\) and \\(\\bar{y} = \\dfrac{\\int \\tfrac{1}{2}y^2\\,dx}{\\int y\\,dx}\\).",
   "Uniform solid of revolution about the x-axis: \\(\\bar{x} = \\dfrac{\\int \\pi y^2 x\\,dx}{\\int \\pi y^2\\,dx}\\); by symmetry \\(\\bar{y} = 0\\).",
   "Standard results you may quote unless asked to prove them: solid hemisphere \\(\\tfrac{3}{8}r\\) from the plane face; solid cone \\(\\tfrac{1}{4}h\\) from the base; semicircular lamina \\(\\dfrac{4r}{3\\pi}\\) from the diameter.",
   "If a 'show that' asks you to prove a standard result, integrate fully: for example, a hemisphere from \\(y^2 = r^2 - x^2\\).",
   "Use any volume or area the question gives rather than integrating for it again."
  ],
  "examples": [
   {
    "q": "Where is the centre of mass of a uniform solid cone of height 12 cm?",
    "steps": [
     "On the axis, \\(\\tfrac{1}{4} \\times 12 = 3\\) cm from the base."
    ]
   }
  ],
  "terms": [
   "centre of mass",
   "lamina",
   "solid of revolution",
   "symmetry",
   "standard results"
  ],
  "examiner": [
   "the π kept or cancelled consistently",
   "limits match the variable",
   "given volumes used",
   "integration shown in 'show that' parts"
  ],
  "mistake": "Using \\(\\int xy\\,dx\\) for a solid of revolution: for a solid each slice has volume \\(\\pi y^2\\,dx\\), so the integrand is \\(\\pi y^2 x\\).",
  "questions": [
   {
    "q": "The region bounded by \\(y = \\sqrt{x}\\), the x-axis and the line x = 4 is rotated through 2π about the x-axis to form a uniform solid. Find the distance of its centre of mass from O.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: \\(\\int_0^4 \\pi x\\cdot x\\,dx\\)",
     "M1: \\(\\int_0^4 \\pi x\\,dx\\)",
     "A1: \\(\\frac{64\\pi}{3}\\) and \\(8\\pi\\)",
     "A1: \\(\\bar{x} = \\frac{8}{3}\\)"
    ],
    "ans": "\\(\\frac{8}{3}\\) ≈ 2.67",
    "check": {
     "v": [
      2.667
     ],
     "tol": 0.003,
     "hint": "the distance"
    },
    "worked": [
     "\\(y^2 = x\\). Volume: \\(\\pi\\displaystyle\\int_0^4 x\\,dx = 8\\pi\\).",
     "Moment: \\(\\pi\\displaystyle\\int_0^4 x^2\\,dx = \\dfrac{64\\pi}{3}\\).",
     "\\(\\bar{x} = \\dfrac{64\\pi/3}{8\\pi} = \\dfrac{8}{3}\\)."
    ]
   },
   {
    "q": "A uniform lamina occupies the region bounded by \\(y = x^2\\), the x-axis and the line x = 2. Find the coordinates of its centre of mass.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "M1: area \\(\\int_0^2 x^2\\,dx = \\frac{8}{3}\\)",
     "M1: \\(\\int_0^2 x^3\\,dx = 4\\)",
     "A1: \\(\\bar{x} = 1.5\\)",
     "M1: \\(\\int_0^2 \\tfrac{1}{2}x^4\\,dx = \\frac{16}{5}\\)",
     "A1: \\(\\bar{y} = 1.2\\)"
    ],
    "ans": "(1.5, 1.2)",
    "check": {
     "v": [
      1.5,
      1.2
     ],
     "hint": "x̄, then ȳ"
    },
    "worked": [
     "Area \\(= \\displaystyle\\int_0^2 x^2\\,dx = \\dfrac{8}{3}\\).",
     "\\(\\displaystyle\\int_0^2 x \\cdot x^2\\,dx = 4\\), so \\(\\bar{x} = 4 \\div \\dfrac{8}{3} = 1.5\\).",
     "\\(\\displaystyle\\int_0^2 \\tfrac{1}{2}(x^2)^2\\,dx = \\dfrac{16}{5}\\), so \\(\\bar{y} = \\dfrac{16}{5} \\div \\dfrac{8}{3} = 1.2\\)."
    ]
   }
  ]
 },
 "ma-m3-sta.1": {
  "title": "Centres of mass of composite bodies",
  "notes": [
   "Split the body into simple parts with known masses and centres of mass. For a uniform body, mass is proportional to volume (or area).",
   "Moments about a convenient point or plane: \\(\\left(\\sum m_i\\right)\\bar{x} = \\sum m_i x_i\\). A table of masses and positions keeps this clear.",
   "For a removed part, subtract its mass and its moment.",
   "Measure every distance from the same reference, and say which point or face it is measured from.",
   "Use symmetry first: a body symmetric about an axis has its centre of mass on that axis."
  ],
  "examples": [
   {
    "q": "Masses 2 kg at x = 0 and 3 kg at x = 5. Find x̄.",
    "steps": [
     "\\(\\bar{x} = \\dfrac{2(0) + 3(5)}{5} = 3\\)."
    ]
   }
  ],
  "terms": [
   "composite body",
   "moments",
   "removed part",
   "symmetry",
   "reference point"
  ],
  "examiner": [
   "mass ratios correct (volumes of cone, hemisphere, cylinder)",
   "every distance from the same reference",
   "a removed part subtracted",
   "the answer said from where"
  ],
  "mistake": "Measuring the part centres from different points, for example the cone's from its base and the cylinder's from the other end.",
  "questions": [
   {
    "q": "A toy is a uniform solid hemisphere of radius 3 cm joined at its plane face to a uniform solid cylinder of radius 3 cm and height 6 cm, of the same material. Find the distance of the toy's centre of mass from the joining face and from the lowest point of the hemisphere.",
    "marks": 5,
    "kind": "method",
    "ms": [
     "B1: masses in ratio \\(18\\pi : 54\\pi\\)",
     "B1: hemisphere centre \\(\\frac{9}{8}\\) cm from the join",
     "M1: \\(72\\pi\\bar{x} = 54\\pi(3) - 18\\pi\\left(\\frac{9}{8}\\right)\\)",
     "A1: \\(\\bar{x} = 1.97\\) cm into the cylinder",
     "A1: 4.97 cm from the lowest point"
    ],
    "ans": "1.97 cm from the join (in the cylinder); 4.97 cm from the lowest point",
    "check": {
     "v": [
      1.969,
      4.969
     ],
     "tol": 0.003,
     "hint": "from the join, then from the lowest point"
    },
    "worked": [
     "Hemisphere volume \\(\\tfrac{2}{3}\\pi(27) = 18\\pi\\), centre \\(\\tfrac{3}{8}(3) = \\tfrac{9}{8}\\) cm below the join.",
     "Cylinder volume \\(\\pi(9)(6) = 54\\pi\\), centre 3 cm above the join.",
     "Taking up as positive: \\(72\\pi\\bar{x} = 162\\pi - 20.25\\pi\\), so \\(\\bar{x} = 1.97\\) cm above the join.",
     "From the lowest point: 3 + 1.97 = 4.97 cm."
    ]
   },
   {
    "q": "A uniform solid cylinder has radius 4 cm and height 10 cm. A cone of base radius 4 cm and height 6 cm is removed, its base being one end face of the cylinder. Find the distance of the centre of mass of the remaining solid from that end face.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "B1: volumes \\(160\\pi\\), \\(32\\pi\\), remainder \\(128\\pi\\)",
     "B1: cone centre 1.5 cm from the end",
     "M1: \\(128\\pi\\bar{x} = 160\\pi(5) - 32\\pi(1.5)\\)",
     "A1: \\(\\bar{x} = 5.875\\) cm"
    ],
    "ans": "5.875 cm",
    "check": {
     "v": [
      5.875
     ],
     "hint": "the distance in cm"
    },
    "worked": [
     "Cylinder: \\(160\\pi\\), centre 5 cm from the end. Cone: \\(\\tfrac{1}{3}\\pi(16)(6) = 32\\pi\\), centre \\(\\tfrac{6}{4} = 1.5\\) cm from its base.",
     "Remainder: \\(128\\pi\\bar{x} = 800\\pi - 48\\pi\\).",
     "\\(\\bar{x} = \\dfrac{752}{128} = 5.875\\) cm from the hollowed end."
    ]
   }
  ]
 },
 "ma-m3-sta.2": {
  "title": "Equilibrium of rigid bodies: suspension and toppling",
  "notes": [
   "A body freely suspended from a point hangs with its centre of mass vertically below the point of suspension.",
   "So the angle a line in the body makes with the vertical comes from a right-angled triangle formed by the suspension point, the centre of mass and that line: often \\(\\tan\\theta = \\dfrac{\\text{offset}}{\\text{distance along the axis}}\\).",
   "A body resting on a plane is on the point of toppling when the vertical through its centre of mass passes through the edge of its base (the lowest point of the base on a slope).",
   "On a rough slope a body may slide before it topples: it slides when \\(\\tan\\alpha > \\mu\\) and topples when the vertical through G falls outside the base. Compare the two angles.",
   "With extra forces (a string, a weight added at a point), take moments about the pivot or the edge of tipping."
  ],
  "examples": [
   {
    "q": "A uniform cuboid 2 m wide with its centre of mass 3 m up stands on a slope. At what slope angle does it topple (if it does not slide)?",
    "steps": [
     "\\(\\tan\\alpha = \\dfrac{1}{3}\\), α = 18.4°."
    ]
   }
  ],
  "terms": [
   "suspension",
   "equilibrium",
   "toppling",
   "sliding",
   "point of tipping"
  ],
  "examiner": [
   "G vertically below the suspension point",
   "the right sides of the triangle for tan θ",
   "distance from the correct end",
   "sliding and toppling compared"
  ],
  "mistake": "Writing \\(\\cot\\theta\\) for \\(\\tan\\theta\\): check which side is opposite the angle in your diagram.",
  "questions": [
   {
    "q": "A uniform solid is a cylinder of radius 4 cm with a cone removed from one end; its centre of mass is on the axis, 5.875 cm from that hollowed end face. The solid is freely suspended from a point on the rim of the hollowed end. Find the angle between the axis and the vertical.",
    "marks": 3,
    "kind": "method",
    "ms": [
     "M1: G vertically below the suspension point",
     "M1: \\(\\tan\\theta = \\frac{4}{5.875}\\)",
     "A1: θ = 34.2°"
    ],
    "ans": "34.2°",
    "check": {
     "v": [
      34.25
     ],
     "tol": 0.003,
     "hint": "the angle in degrees"
    },
    "worked": [
     "Hanging, the line from the suspension point to G is vertical.",
     "In the right-angled triangle with sides 4 cm (radius) and 5.875 cm (along the axis): \\(\\tan\\theta = \\dfrac{4}{5.875}\\).",
     "θ = 34.2°."
    ]
   },
   {
    "q": "A uniform solid right circular cone of base radius 3 cm and height 8 cm rests with its base on a rough plane. The plane's angle α to the horizontal is slowly increased. Assuming it does not slide, find α when the cone is about to topple. If instead μ = 1.2, find the angle at which it would slide and say which happens first.",
    "marks": 4,
    "kind": "method",
    "ms": [
     "M1: centre of mass 2 cm above the base",
     "M1: \\(\\tan\\alpha = \\frac{3}{2}\\)",
     "A1: α = 56.3°",
     "B1: slides at \\(\\tan\\alpha = 1.2\\), α = 50.2°, so it slides first"
    ],
    "ans": "56.3°; slides at 50.2°, before toppling",
    "check": {
     "v": [
      56.31,
      50.19
     ],
     "tol": 0.003,
     "hint": "the toppling angle, then the sliding angle"
    },
    "worked": [
     "G is on the axis, \\(\\tfrac{1}{4} \\times 8 = 2\\) cm above the base.",
     "About to topple when G is vertically above the lowest point of the base: \\(\\tan\\alpha = \\dfrac{3}{2}\\), α = 56.3°.",
     "It slides when \\(\\tan\\alpha = \\mu = 1.2\\): α = 50.2°.",
     "50.2° < 56.3°, so it slides first."
    ]
   }
  ]
 }
});
window.MCQ_MATHS = window.MCQ_MATHS || {};
Object.assign(MCQ_MATHS, {
 "ma-m3-kin.0": [
  "A particle has acceleration \\(a = 2t\\) m s⁻² and is at rest when t = 0. Which gives its velocity?",
  [
   "\\(v = t^2\\)",
   "\\(v = 2t^2\\)",
   "\\(v = 2\\)",
   "\\(v = 2t\\)"
  ],
  0,
  "Integrate: \\(v = t^2 + c\\), and v = 0 at t = 0 gives c = 0."
 ],
 "ma-m3-kin.1": [
  "Acceleration is given as a function of x. Which form of a do you use?",
  [
   "\\(v\\dfrac{dv}{dx}\\)",
   "\\(\\dfrac{dv}{dx}\\)",
   "\\(\\dfrac{dx}{dt}\\)",
   "\\(x\\dfrac{dv}{dt}\\)"
  ],
  0,
  "\\(a = \\dfrac{dv}{dt} = \\dfrac{dv}{dx}\\dfrac{dx}{dt} = v\\dfrac{dv}{dx}\\)."
 ],
 "ma-m3-ela.0": [
  "An elastic string has natural length 1.5 m and is stretched to 2 m by a tension of 10 N. What is its modulus?",
  [
   "30 N",
   "7.5 N",
   "40 N",
   "3.3 N"
  ],
  0,
  "\\(10 = \\dfrac{\\lambda \\times 0.5}{1.5}\\), so λ = 30 N."
 ],
 "ma-m3-ela.1": [
  "A string of natural length l and modulus λ is stretched from extension a to extension 2a. What work is done?",
  [
   "\\(\\dfrac{3\\lambda a^2}{2l}\\)",
   "\\(\\dfrac{\\lambda a^2}{2l}\\)",
   "\\(\\dfrac{2\\lambda a^2}{l}\\)",
   "\\(\\dfrac{\\lambda a}{l}\\)"
  ],
  0,
  "\\(\\dfrac{\\lambda(4a^2 - a^2)}{2l} = \\dfrac{3\\lambda a^2}{2l}\\)."
 ],
 "ma-m3-dyn.0": [
  "A particle weighs 40 N at the Earth's surface. What is the gravitational force on it at a height R above the surface?",
  [
   "10 N",
   "20 N",
   "40 N",
   "13.3 N"
  ],
  0,
  "It is 2R from the centre, so the force is \\(\\dfrac{40}{2^2} = 10\\) N."
 ],
 "ma-m3-dyn.1": [
  "In SHM with amplitude a and angular frequency ω, where is the speed greatest?",
  [
   "At the centre, with speed aω",
   "At the ends, with speed aω",
   "At the centre, with speed \\(a\\omega^2\\)",
   "Halfway to an end"
  ],
  0,
  "\\(v^2 = \\omega^2(a^2 - x^2)\\) is largest at x = 0, giving aω."
 ],
 "ma-m3-dyn.2": [
  "A particle of mass m oscillates vertically on a spring of natural length l and modulus λ. What is its period?",
  [
   "\\(2\\pi\\sqrt{\\dfrac{ml}{\\lambda}}\\)",
   "\\(2\\pi\\sqrt{\\dfrac{\\lambda}{ml}}\\)",
   "\\(\\dfrac{2\\pi ml}{\\lambda}\\)",
   "\\(2\\pi\\sqrt{\\dfrac{l}{g}}\\)"
  ],
  0,
  "\\(\\omega^2 = \\dfrac{\\lambda}{ml}\\), and the period is \\(\\dfrac{2\\pi}{\\omega}\\)."
 ],
 "ma-m3-cir.0": [
  "A particle moves at constant speed 6 m s⁻¹ in a circle of radius 3 m. What is its acceleration?",
  [
   "12 m s⁻² towards the centre",
   "0, as the speed is constant",
   "2 m s⁻² towards the centre",
   "12 m s⁻² along the direction of motion"
  ],
  0,
  "\\(\\dfrac{v^2}{r} = \\dfrac{36}{3} = 12\\) m s⁻², directed to the centre."
 ],
 "ma-m3-cir.1": [
  "A car goes round a smooth banked bend of radius r at speed v. What angle θ of banking is needed?",
  [
   "\\(\\tan\\theta = \\dfrac{v^2}{rg}\\)",
   "\\(\\sin\\theta = \\dfrac{v^2}{rg}\\)",
   "\\(\\tan\\theta = \\dfrac{rg}{v^2}\\)",
   "\\(\\cos\\theta = \\dfrac{v^2}{rg}\\)"
  ],
  0,
  "\\(R\\sin\\theta = \\dfrac{mv^2}{r}\\) and \\(R\\cos\\theta = mg\\); dividing gives \\(\\tan\\theta = \\dfrac{v^2}{rg}\\)."
 ],
 "ma-m3-cir.2": [
  "A particle on a light string moves in a vertical circle of radius r. What is the least speed at the top for the string to stay taut?",
  [
   "\\(\\sqrt{gr}\\)",
   "0",
   "\\(\\sqrt{2gr}\\)",
   "\\(\\sqrt{5gr}\\)"
  ],
  0,
  "At the top \\(T + mg = \\dfrac{mv^2}{r}\\); T ≥ 0 needs \\(v^2 \\geq gr\\)."
 ],
 "ma-m3-sta.0": [
  "How far is the centre of mass of a uniform solid hemisphere of radius r from its plane face?",
  [
   "\\(\\tfrac{3}{8}r\\)",
   "\\(\\tfrac{1}{2}r\\)",
   "\\(\\dfrac{4r}{3\\pi}\\)",
   "\\(\\tfrac{1}{4}r\\)"
  ],
  0,
  "Solid hemisphere: \\(\\tfrac{3}{8}r\\). \\(\\dfrac{4r}{3\\pi}\\) is the semicircular lamina."
 ],
 "ma-m3-sta.1": [
  "A uniform solid cone and a uniform solid cylinder have the same base radius and the same height. What is the ratio of their masses?",
  [
   "1 : 3",
   "1 : 2",
   "1 : 1",
   "2 : 3"
  ],
  0,
  "A cone has a third of the volume of the cylinder with the same base and height."
 ],
 "ma-m3-sta.2": [
  "A body hangs freely from a point A. Where is its centre of mass?",
  [
   "Vertically below A",
   "Level with A",
   "At the body's geometric centre",
   "Vertically above A"
  ],
  0,
  "In equilibrium the weight and the tension at A must be in the same vertical line."
 ]
});
