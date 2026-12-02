/* LESSONS: Physics Units 3 and 6 (WPH13 and WPH16, Practical Skills I and II). Written for this app from the 2018 Pearson IAL
   specification's practical requirements and core practicals; every numerical answer is recomputed when the file is built.
   Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ph-p1.0": {
  "title": "Planning an experiment: variables, apparatus and safety",
  "spec": "Unit 3: planning",
  "notes": [
   "Identify the independent variable (what you change), the dependent variable (what you measure) and the control variables (what you keep the same), and say how each control is kept constant.",
   "Choose apparatus and give its resolution: metre rule (1 mm), vernier calipers (0.1 mm), micrometer (0.01 mm), stopwatch (0.01 s, but human reaction time about 0.2 s), light gates and data loggers for short times.",
   "Plan a sensible range and number of readings: at least 5 (ideally 6 to 8) values spread over a wide range, with repeats to find a mean and spot anomalies.",
   "Describe how to process the results: which graph to plot so the expected relationship gives a straight line, and how the gradient or intercept gives the quantity wanted.",
   "Identify real hazards and a precaution for each: goggles where wires may snap or under tension, a sand tray under hanging masses, clamping apparatus to the bench, not looking into a laser, keeping currents low so wires don't overheat.",
   "In Unit 3 you plan but don't carry out the experiment, critique an inexperienced student's method, and process a more experienced student's results."
  ],
  "examples": [
   {
    "q": "Plan how to find the spring constant of a spring.",
    "steps": [
     "Independent variable: the load (add 100 g masses); dependent: the extension; control: the same spring, not overloaded beyond its limit of proportionality.",
     "Measure the original length and each new length with a metre rule held vertically, reading at eye level with a pointer fixed to the spring.",
     "Take 6 or more loads, repeat (loading and unloading) and average.",
     "Plot force against extension; the gradient of the straight section is k. Safety: sand tray or cushion under the masses; goggles in case the spring flies off."
    ]
   }
  ],
  "terms": [
   "independent variable",
   "dependent variable",
   "control variable",
   "resolution",
   "range",
   "repeat readings"
  ],
  "examiner": [
   "keep the control variables constant",
   "repeat and calculate a mean",
   "plot a graph and use the gradient",
   "a hazard and a matching precaution"
  ],
  "mistake": "Giving generic safety precautions (lab coats, 'be careful', helmets) instead of a hazard specific to the experiment, or listing apparatus without saying what each measures.",
  "questions": [
   {
    "q": "A student investigates how the period of a pendulum depends on its length. State the independent, dependent and one control variable, and how the control variable is kept constant.",
    "marks": 3,
    "ms": [
     "Independent: length of the pendulum; dependent: period (1)",
     "Control: amplitude/angle of release, or mass of the bob (1)",
     "kept constant by releasing from the same angle measured with a protractor (or using the same bob) (1)"
    ],
    "kind": "practical",
    "ans": "IV length, DV period; control the release angle (same small angle measured with a protractor).",
    "worked": [
     "The student changes the length (independent) and measures the period (dependent).",
     "A control variable is the angle of release (or the bob's mass).",
     "Keep it constant by releasing from the same small angle each time, measured with a protractor fixed at the pivot."
    ]
   },
   {
    "q": "Explain why a student measuring a 0.5 s fall with a hand-held stopwatch would get an unreliable result, and suggest an improvement.",
    "marks": 2,
    "ms": [
     "Human reaction time (about 0.2 s) is a large fraction of the time measured (large percentage uncertainty) (1)",
     "Use light gates / an electronic timer / a data logger (or video) (1)"
    ],
    "kind": "practical",
    "ans": "Reaction time (~0.2 s) is large compared with 0.5 s; use light gates and a timer.",
    "worked": [
     "Reaction time at the start and stop is around 0.2 s, about 40% of 0.5 s, so the uncertainty is huge.",
     "Use light gates or a trapdoor and electronic timer, or film with a frame counter, to remove reaction time."
    ]
   }
  ]
 },
 "ph-p1.1": {
  "title": "Measurement techniques",
  "spec": "Unit 3: measurement",
  "notes": [
   "Read scales at eye level (perpendicular to the scale) to avoid parallax error. Use a set square to check a rule is vertical, or a fiducial (reference) marker.",
   "Check for zero errors (micrometer, vernier, meters) before measuring and correct every reading for them.",
   "Measure the diameter of a wire or ball in several places and in different orientations, then average; this also checks the sample is uniform.",
   "For short times, time many oscillations or intervals and divide (e.g. 20 swings of a pendulum). For an oscilloscope, measure across several cycles.",
   "Repeat readings and calculate a mean; identify and discard anomalous values (and say why). Record readings to the resolution of the instrument, and all to the same number of decimal places.",
   "Allow time for conditions to settle: wait for a thermometer to stabilise, for a gas to return to room temperature, for a ball to reach terminal velocity."
  ],
  "examples": [
   {
    "q": "A student times 20 oscillations of a pendulum as 31.6 s. Why is this better than timing one?",
    "steps": [
     "The reaction-time uncertainty (about 0.2 s) is the same whatever is timed.",
     "Over 20 oscillations it is 0.2 ÷ 31.6 = 0.6% instead of about 13% for one 1.58 s swing, and T = 31.6 ÷ 20 = 1.58 s keeps that small percentage."
    ]
   }
  ],
  "terms": [
   "parallax error",
   "zero error",
   "resolution",
   "fiducial marker",
   "anomalous result",
   "mean"
  ],
  "examiner": [
   "read the scale at eye level to avoid parallax",
   "check and correct for zero error",
   "measure in several places and orientations and take a mean",
   "time several oscillations and divide"
  ],
  "mistake": "Saying 'repeat to make it accurate' without explaining that a mean reduces the effect of random errors, or not knowing the difference between resolution, precision and accuracy.",
  "questions": [
   {
    "q": "Describe how to measure the diameter of a wire accurately with a micrometer.",
    "marks": 3,
    "ms": [
     "Check for (and correct) zero error (1)",
     "Measure at several points along the wire and in different orientations / at right angles (1)",
     "Calculate a mean (1)"
    ],
    "kind": "practical",
    "ans": "Correct for zero error, measure at several places and orientations, then average.",
    "worked": [
     "Close the micrometer with nothing in it to check for zero error, and correct each reading.",
     "Take readings at several points along the wire and, at each, two at right angles (the wire may not be perfectly round).",
     "Calculate the mean diameter."
    ]
   },
   {
    "q": "Explain the difference between the precision and the accuracy of a set of measurements.",
    "marks": 2,
    "ms": [
     "Precision: how close repeated measurements are to each other (small spread) (1)",
     "Accuracy: how close the measurement (mean) is to the true value (1)"
    ],
    "kind": "compare",
    "ans": "Precise: readings close together. Accurate: close to the true value.",
    "worked": [
     "Precise measurements agree closely with each other: a small spread of repeated readings.",
     "Accurate measurements are close to the true value. Readings can be precise but inaccurate if there is a systematic error."
    ]
   }
  ]
 },
 "ph-p1.2": {
  "title": "Uncertainties",
  "spec": "Unit 3: uncertainties",
  "notes": [
   "The uncertainty of a single reading is usually half the resolution of the instrument (or the resolution if both ends of a length are read). For repeated readings, uncertainty = half the range.",
   "Percentage uncertainty = (uncertainty ÷ value) × 100%.",
   "Adding or subtracting quantities: add the absolute uncertainties. Multiplying or dividing: add the percentage uncertainties. Raising to a power: multiply the percentage uncertainty by the power (r² doubles it, √ halves it).",
   "To compare a result with an accepted value: percentage difference = |experimental − accepted| ÷ accepted × 100%. If this is less than the percentage uncertainty, the result agrees with the accepted value within the uncertainty.",
   "Reduce the percentage uncertainty by measuring larger quantities (longer lengths, more oscillations) or using instruments with a finer resolution."
  ],
  "examples": [
   {
    "q": "A wire's diameter is 0.50 ± 0.01 mm. What is the percentage uncertainty in its cross-sectional area?",
    "steps": [
     "Percentage uncertainty in d = 0.01 ÷ 0.50 × 100 = 2%.",
     "A ∝ d², so the percentage uncertainty in A = 2 × 2% = 4%."
    ]
   }
  ],
  "terms": [
   "absolute uncertainty",
   "percentage uncertainty",
   "half the range",
   "percentage difference",
   "resolution"
  ],
  "examiner": [
   "uncertainty = half the range",
   "add the percentage uncertainties when multiplying or dividing",
   "double the percentage uncertainty when squaring",
   "the percentage difference is less than the percentage uncertainty so the results agree"
  ],
  "mistake": "Using the full range instead of half the range, adding absolute uncertainties when quantities are multiplied, or comparing values without calculating a percentage difference.",
  "questions": [
   {
    "q": "Repeat readings of a length are 25.3 cm, 25.7 cm and 25.5 cm. Calculate the mean and its percentage uncertainty.",
    "marks": 3,
    "ms": [
     "Mean = 25.5 cm (1)",
     "Uncertainty = half the range = 0.2 cm (1)",
     "Percentage uncertainty = 0.8% (1)"
    ],
    "kind": "calc",
    "ans": "0.8% (mean 25.5 cm ± 0.2 cm)",
    "check": {
     "v": [
      0.784314
     ],
     "unit": "%",
     "sf": 1,
     "hint": "the percentage uncertainty"
    },
    "worked": [
     "Mean = (25.3 + 25.7 + 25.5) ÷ 3 = 25.5 cm.",
     "Uncertainty = half the range = (25.7 − 25.3) ÷ 2 = 0.2 cm.",
     "Percentage uncertainty = 0.2 ÷ 25.5 × 100 = 0.78%, about 0.8%."
    ]
   },
   {
    "q": "A student finds g = 9.62 m s⁻² with a percentage uncertainty of 3%. Determine whether this agrees with the accepted value of 9.81 m s⁻².",
    "marks": 3,
    "ms": [
     "Percentage difference = (9.81 − 9.62) ÷ 9.81 × 100 (1)",
     "= 1.9% (1)",
     "1.9% < 3%, so it agrees within the uncertainty (1)"
    ],
    "kind": "calc",
    "ans": "1.9% (less than 3%, so it agrees)",
    "check": {
     "v": [
      1.9368
     ],
     "unit": "%",
     "sf": 2,
     "hint": "the percentage difference"
    },
    "worked": [
     "Percentage difference = (9.81 − 9.62) ÷ 9.81 × 100 = 1.9%.",
     "This is smaller than the 3% uncertainty, so the result agrees with the accepted value within experimental uncertainty."
    ]
   },
   {
    "q": "The resistivity of a wire is found from ρ = RA/l. The percentage uncertainties are R 2%, d 1.5% and l 0.5%. Calculate the percentage uncertainty in ρ.",
    "marks": 2,
    "ms": [
     "Uncertainty in A = 2 × 1.5% = 3% (1)",
     "Total = 2 + 3 + 0.5 = 5.5% (1)"
    ],
    "kind": "calc",
    "ans": "5.5%",
    "check": {
     "v": [
      5.5
     ],
     "unit": "%",
     "sf": 2
    },
    "worked": [
     "A = πd²/4, so its percentage uncertainty is 2 × 1.5% = 3%.",
     "ρ = RA/l: add the percentages, 2% + 3% + 0.5% = 5.5%."
    ]
   }
  ]
 },
 "ph-p1.3": {
  "title": "Processing results: tables, significant figures, graphs and gradients",
  "spec": "Unit 3: processing",
  "notes": [
   "Results tables: a column for each quantity, with the quantity and unit in the heading (e.g. l / m); readings to the same number of decimal places, matching the instrument's resolution.",
   "Calculated values should have the same number of significant figures as the least precise data (or one more). In a 'show that' answer give one more significant figure than the value shown.",
   "Graphs: label axes with quantity and unit, choose scales so the points fill more than half the grid (no awkward scales such as 3s), plot points accurately, and draw a single best-fit line (or smooth curve) with points spread evenly either side.",
   "Gradient: use a large triangle (at least half the line) and points read from the line, not data points.",
   "Linearise relationships to compare with y = mx + c: for T = 2π√(l/g), plot T² against l (gradient 4π²/g); for s = ½gt², plot s against t²; for V = V₀e^(−t/RC), plot ln V against t.",
   "A straight line through the origin shows direct proportionality."
  ],
  "examples": [
   {
    "q": "For a pendulum, how would you plot a graph to find g, and how is g obtained from it?",
    "steps": [
     "\\(T^2 = \\dfrac{4\\pi^2}{g}l\\), which is y = mx with y = T² and x = l.",
     "Plot T² against l; the gradient is 4π²/g, so g = 4π² ÷ gradient."
    ]
   }
  ],
  "terms": [
   "significant figures",
   "best-fit line",
   "gradient",
   "intercept",
   "linearise",
   "y = mx + c"
  ],
  "examiner": [
   "compare with y = mx + c",
   "use a large triangle to find the gradient",
   "the line passes through the origin so the quantities are proportional",
   "quantity and unit in the column heading"
  ],
  "mistake": "Giving the gradient as Δx/Δy, using two data points close together, joining the dots instead of drawing a best-fit line, or not explaining a linearisation by comparing with y = mx + c.",
  "questions": [
   {
    "q": "A student plots T² against l for a pendulum and gets a gradient of 4.05 s² m⁻¹. Calculate g.",
    "marks": 2,
    "ms": [
     "g = 4π² ÷ gradient (1)",
     "g = 9.75 m s⁻² (1)"
    ],
    "kind": "calc",
    "ans": "9.75 m s⁻²",
    "check": {
     "v": [
      9.74776
     ],
     "unit": "m s^-2",
     "sf": 3
    },
    "worked": [
     "T² = (4π²/g)l, so the gradient = 4π²/g.",
     "g = 4π² ÷ 4.05 = 9.75 m s⁻²."
    ]
   },
   {
    "q": "The frequency f of a vibrating string depends on its length L by f = k/L, where k is a constant. Explain which graph should be plotted to test this relationship and what it should look like.",
    "marks": 3,
    "ms": [
     "Plot f against 1/L (1)",
     "Compare with y = mx (+ c): gradient k, intercept 0 (1)",
     "A straight line through the origin confirms the relationship (1)"
    ],
    "kind": "explain",
    "ans": "Plot f against 1/L: it should be a straight line through the origin with gradient k.",
    "worked": [
     "f = k × (1/L) has the form y = mx with y = f and x = 1/L.",
     "So plot f against 1/L.",
     "If the relationship holds, the graph is a straight line through the origin, and its gradient is k."
    ]
   }
  ]
 },
 "ph-p1.4": {
  "title": "Evaluating results: errors, improvements and conclusions",
  "spec": "Unit 3: evaluating",
  "notes": [
   "Random errors cause readings to scatter unpredictably either side of the true value (e.g. reaction time, fluctuating readings). Reduce their effect by repeating and averaging, or by plotting a graph.",
   "Systematic errors shift all readings the same way (zero error, parallax from a fixed position, a delay in release, uncorrected background radiation). Repeating doesn't remove them; they show up as an unexpected intercept on a graph.",
   "Improvements must be specific and explained: 'use a micrometer instead of a ruler to measure the diameter, because its resolution is 0.01 mm, which reduces the percentage uncertainty', not 'use better equipment'.",
   "Evaluate a conclusion by comparing the percentage difference from the accepted value with the percentage uncertainty, and by checking whether the graph is a straight line through the origin within uncertainty.",
   "Suggest modifications: a wider range, more values, controlling an uncontrolled variable (temperature), using electronic timing or data logging."
  ],
  "examples": [
   {
    "q": "A graph of extension against load is a straight line but crosses the extension axis at 2 mm. What does this suggest?",
    "steps": [
     "A straight line with a non-zero intercept suggests a systematic error, for example a zero error in the scale or the pointer.",
     "The gradient is unaffected, so k (from the gradient) is still valid."
    ]
   }
  ],
  "terms": [
   "random error",
   "systematic error",
   "zero error",
   "anomaly",
   "improvement",
   "valid conclusion"
  ],
  "examiner": [
   "repeat and take a mean to reduce the effect of random errors",
   "a systematic error shifts all readings by the same amount",
   "the gradient is unaffected by a systematic error",
   "compare the percentage difference with the percentage uncertainty"
  ],
  "mistake": "Suggesting vague improvements ('more accurate equipment', 'be more careful') or saying repeating readings removes systematic errors.",
  "questions": [
   {
    "q": "Explain the difference between random and systematic errors, giving an example of each.",
    "marks": 4,
    "ms": [
     "Random errors cause readings to vary unpredictably about the true value (1)",
     "Example: reaction time when using a stopwatch (or other valid) (1)",
     "Systematic errors shift every reading by the same amount (or proportion) in the same direction (1)",
     "Example: zero error on a micrometer (or other valid) (1)"
    ],
    "kind": "compare",
    "ans": "Random: unpredictable scatter (e.g. reaction time). Systematic: consistent shift (e.g. zero error).",
    "worked": [
     "Random errors make repeated readings scatter unpredictably either side of the true value; reaction time in stopwatch timing is an example.",
     "Systematic errors shift every reading in the same direction by the same amount; a micrometer with a zero error is an example.",
     "Averaging reduces random errors but not systematic ones."
    ]
   },
   {
    "q": "A student measures the resistance of a wire using a 30 cm ruler for the length and a micrometer for the diameter. The lengths are about 20 cm. Suggest one improvement and explain how it improves the result.",
    "marks": 2,
    "ms": [
     "Use longer lengths of wire (e.g. up to 1 m) with a metre rule (1)",
     "The percentage uncertainty in length (and resistance) is smaller (1)"
    ],
    "kind": "practical",
    "ans": "Use longer lengths (up to 1 m) so the percentage uncertainty in length is smaller.",
    "worked": [
     "Use a metre rule and lengths up to 1 m, over a wider range.",
     "The same absolute uncertainty is a smaller percentage of a longer length, and the resistances measured are larger, so their percentage uncertainty is smaller too."
    ]
   }
  ]
 },
 "ph-p1.5": {
  "title": "Core practicals 1 to 8: summary of methods",
  "spec": "11, 26, 31, 38, 43, 52, 72, 78",
  "notes": [
   "CP1 g by free fall: drop from rest through measured heights, time electronically; plot h against t², g = 2 × gradient.",
   "CP2 viscosity: time a ball bearing between two marks below the surface (terminal velocity); diameter by micrometer; η = (mg − U) ÷ 6πrv.",
   "CP3 Young modulus: long thin wire, diameter by micrometer, extension with a marker and scale against load; E = gradient of stress–strain (or Fl/AΔl). Goggles.",
   "CP4 speed of sound: two microphones, dual-beam oscilloscope; move one by several wavelengths between in-phase positions; v = fλ.",
   "CP5 string: vibration generator, string over a pulley with masses; find the fundamental; vary l, T (= mg) or μ; f = (1/2l)√(T/μ).",
   "CP6 grating: laser through grating to a distant screen; measure x and D; sin θ from tan θ = x/D; λ = d sin θ / n. Never look into the beam.",
   "CP7 resistivity: micrometer diameter in several places; R for several lengths; gradient of R against l = ρ/A.",
   "CP8 e.m.f. and internal resistance: vary the external resistance, record V and I; plot V against I: intercept = e.m.f., gradient = −r."
  ],
  "examples": [
   {
    "q": "In CP6, the second-order maximum is 0.42 m from the centre on a screen 1.50 m from a grating with d = 3.3 × 10⁻⁶ m. Find λ.",
    "steps": [
     "tan θ = 0.42 ÷ 1.50, so θ = 15.6°.",
     "λ = d sin θ / n = 3.3 × 10⁻⁶ × sin 15.6° ÷ 2 = 4.4 × 10⁻⁷ m."
    ]
   }
  ],
  "terms": [
   "core practical",
   "light gate",
   "terminal velocity",
   "micrometer",
   "oscilloscope",
   "diffraction grating"
  ],
  "examiner": [
   "plot a graph and use the gradient",
   "measure the diameter in several places",
   "wait until the ball has reached terminal velocity",
   "measure over several wavelengths"
  ],
  "mistake": "Not knowing the method well enough to describe how a measurement is actually taken, for example how the gradient of a graph is used or why timing marks are below the surface.",
  "questions": [
   {
    "q": "In CP8 a student records V and I as the external resistance is changed. State how the e.m.f. and internal resistance are found from the graph, and one precaution.",
    "marks": 3,
    "ms": [
     "Plot V against I: e.m.f. = y-intercept (1)",
     "internal resistance = −gradient (1)",
     "Precaution: keep the current low / switch off between readings so the cell doesn't heat up (1)"
    ],
    "kind": "practical",
    "ans": "V against I: intercept = e.m.f., gradient = −r; keep currents low and switch off between readings.",
    "worked": [
     "Since V = ε − Ir, plotting V against I gives a straight line.",
     "Its intercept on the V axis is ε and its gradient is −r.",
     "Switch off between readings (and keep currents small) so the cell doesn't warm up, which would change r."
    ]
   },
   {
    "q": "In CP6, the first-order maxima are 0.18 m either side of the centre on a screen 1.20 m from a grating of 300 lines per mm. Calculate the wavelength.",
    "marks": 3,
    "ms": [
     "θ from tan θ = 0.18/1.20 (= 8.5°) (1)",
     "d = 3.3 × 10⁻⁶ m and nλ = d sin θ (1)",
     "λ = 4.9 × 10⁻⁷ m (1)"
    ],
    "kind": "calc",
    "ans": "4.9 × 10⁻⁷ m",
    "check": {
     "v": [
      4.94468e-07
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "tan θ = 0.18 ÷ 1.20 = 0.15, so θ = 8.53°.",
     "d = 1 ÷ (300 × 1000) = 3.33 × 10⁻⁶ m.",
     "λ = d sin θ = 3.33 × 10⁻⁶ × 0.148 = 4.94 × 10⁻⁷ m (494 nm, visible blue-green light)."
    ]
   }
  ]
 },
 "ph-p2.0": {
  "title": "Core practicals 9 to 16: summary of methods",
  "spec": "82, 84, 103, 126, 127, 131, 140, 149",
  "notes": [
   "CP9 force and momentum: trolley pulled by a constant force; light gates give velocities; compare FΔt with mΔv.",
   "CP10 collisions: film ball bearings from above with a scale; video analysis gives velocities; check momentum in two directions.",
   "CP11 capacitor: charge then discharge through a resistor; data logger records V against t; ln V against t has gradient −1/RC.",
   "CP12 thermistor: water bath with a thermometer, record output p.d. (or R) at many temperatures; calibration graph.",
   "CP13 latent heat: immersion heater (energy from a joulemeter or VIt) melts ice or boils water; measure the mass changed; L = E/Δm, with a control for ice melting from the surroundings.",
   "CP14 Boyle's law: trapped air, pressure gauge; wait for temperature to settle; p against 1/V is a straight line through the origin.",
   "CP15 gamma absorption: lead sheets of increasing thickness between a gamma source and GM tube; subtract background; ln(count rate) against x has gradient −μ. Tongs, short exposure, distance.",
   "CP16 unknown mass by resonance: vibration generator drives masses on a spring; find each resonant frequency; plot 1/f² against m; read off the unknown mass."
  ],
  "examples": [
   {
    "q": "In CP15 the corrected count rate falls from 80 s⁻¹ with no lead to 40 s⁻¹ with 12 mm of lead. Find μ.",
    "steps": [
     "I = I₀e^(−μx), so 40 = 80e^(−μ × 0.012).",
     "μ = ln 2 ÷ 0.012 = 58 m⁻¹."
    ]
   }
  ],
  "terms": [
   "data logger",
   "GM tube",
   "calibration",
   "time constant",
   "absorption coefficient",
   "resonant frequency"
  ],
  "examiner": [
   "subtract the background count",
   "plot ln against t (or x) and use the gradient",
   "wait for the temperature to return to room temperature",
   "use a data logger for rapid changes"
  ],
  "mistake": "Writing a vague method that doesn't say what is measured, with which instrument, and how the result is obtained from a graph.",
  "questions": [
   {
    "q": "In CP15 a student finds the count rate halves for every 11 mm of lead. Calculate the absorption coefficient μ.",
    "marks": 2,
    "ms": [
     "μ = ln 2 / x½ (1)",
     "μ = 63 m⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "63 m⁻¹",
    "check": {
     "v": [
      63.0134
     ],
     "unit": "m^-1",
     "sf": 2
    },
    "worked": [
     "I = I₀e^(−μx); halving means e^(−μ × 0.011) = 0.5.",
     "μ = ln 2 ÷ 0.011 = 63 m⁻¹."
    ]
   },
   {
    "q": "Describe how a data logger could be used in CP11 to find the time constant of an RC circuit.",
    "marks": 4,
    "ms": [
     "Charge the capacitor, then switch to discharge through the resistor (1)",
     "Data logger (voltage sensor) across the capacitor records V at regular, short intervals (1)",
     "Plot ln V against t (1)",
     "Gradient = −1/RC, so RC = −1/gradient (1)"
    ],
    "kind": "practical",
    "ans": "Log V during discharge, plot ln V against t, and RC = −1/gradient.",
    "worked": [
     "Charge the capacitor fully from the supply, then switch so it discharges through the resistor.",
     "A voltage sensor connected to a data logger records V many times a second.",
     "Plot ln V against t: a straight line.",
     "Its gradient is −1/RC, so the time constant RC = −1 ÷ gradient."
    ]
   }
  ]
 },
 "ph-p2.1": {
  "title": "Logarithmic graphs for exponential and power laws",
  "spec": "Unit 6: data analysis",
  "notes": [
   "Exponential: \\(y = y_0e^{-kx}\\). Take natural logs: \\(\\ln y = \\ln y_0 - kx\\). Plot ln y against x: gradient −k, intercept ln y₀. Used for capacitor discharge, radioactive decay and gamma absorption.",
   "Power law: \\(y = ax^n\\). Take logs: \\(\\log y = \\log a + n\\log x\\). Plot log y against log x: gradient n, intercept log a. Used to find an unknown power (e.g. T against l for a pendulum gives n = ½).",
   "Logarithms have no units, but label the axis with the quantity and its unit inside the log, e.g. ln(V / V), meaning the log of the voltage measured in volts.",
   "When reading an intercept on a log graph, the axis must start at x = 0 (or log x = 0); otherwise calculate it from the line's equation.",
   "Calculate log values to the same number of decimal places as the data has significant figures."
  ],
  "examples": [
   {
    "q": "A plot of lg T against lg l for a pendulum has gradient 0.50. What does this show?",
    "steps": [
     "T = alⁿ gives lg T = lg a + n lg l, so n = gradient = 0.50.",
     "T ∝ l^0.5 = √l, as T = 2π√(l/g) predicts."
    ]
   }
  ],
  "terms": [
   "natural logarithm",
   "power law",
   "exponential",
   "log–log graph",
   "gradient",
   "intercept"
  ],
  "examiner": [
   "take logs of both sides and compare with y = mx + c",
   "the gradient of ln y against x is −k",
   "the gradient of log y against log x is n",
   "the intercept is ln y₀"
  ],
  "mistake": "Not comparing with y = mx + c when explaining the linearisation, or reading an 'intercept' from an axis that doesn't start at zero.",
  "questions": [
   {
    "q": "A capacitor discharges with V = V₀e^(−t/RC). A graph of ln V (with V in volts) against t (in s) has a gradient of −0.025 s⁻¹. The resistance is 100 kΩ. Calculate the capacitance.",
    "marks": 3,
    "ms": [
     "Gradient = −1/RC (1)",
     "RC = 40 s (1)",
     "C = 4.0 × 10⁻⁴ F (400 μF) (1)"
    ],
    "kind": "calc",
    "ans": "4.0 × 10⁻⁴ F",
    "check": {
     "v": [
      0.0004
     ],
     "unit": "F",
     "sf": 2
    },
    "worked": [
     "ln V = ln V₀ − t/RC, so the gradient is −1/RC.",
     "RC = 1 ÷ 0.025 = 40 s.",
     "C = 40 ÷ 100 × 10³ = 4.0 × 10⁻⁴ F = 400 μF."
    ]
   },
   {
    "q": "A student suspects that y = axⁿ. Explain how to find n and a using a graph.",
    "marks": 3,
    "ms": [
     "Take logs: log y = log a + n log x (1)",
     "Plot log y against log x; compare with y = mx + c (1)",
     "Gradient = n; intercept = log a, so a = 10^intercept (1)"
    ],
    "kind": "explain",
    "ans": "Plot log y against log x: gradient n, intercept log a.",
    "worked": [
     "Taking logs of both sides: log y = n log x + log a.",
     "This is y = mx + c with y = log y and x = log x, so plot log y against log x.",
     "The gradient is n and the intercept (at log x = 0) is log a, so a = 10^intercept."
    ]
   }
  ]
 },
 "ph-p2.2": {
  "title": "Uncertainties from graphs: error bars and worst-fit lines",
  "spec": "Unit 6: uncertainties",
  "notes": [
   "Error bars show the uncertainty in each plotted point (half the range of repeats, or the instrument uncertainty), drawn above and below (and, if needed, either side of) the point.",
   "A best-fit line should pass through all (or almost all) the error bars if the relationship holds.",
   "The worst acceptable line is the steepest (or shallowest) line that still passes through all the error bars.",
   "Percentage uncertainty in the gradient = |best gradient − worst gradient| ÷ best gradient × 100%. The intercept's uncertainty is found in the same way.",
   "For a log graph, the uncertainty in ln y is approximately the fractional uncertainty in y (Δy/y).",
   "Combine with other uncertainties (e.g. in a measured diameter) by adding percentages to get the uncertainty in the final result."
  ],
  "examples": [
   {
    "q": "A best-fit line has gradient 2.40 and the worst line has gradient 2.58. Find the percentage uncertainty in the gradient.",
    "steps": [
     "Difference = 2.58 − 2.40 = 0.18.",
     "Percentage uncertainty = 0.18 ÷ 2.40 × 100 = 7.5%."
    ]
   }
  ],
  "terms": [
   "error bar",
   "best-fit line",
   "worst-fit line",
   "percentage uncertainty in the gradient",
   "intercept"
  ],
  "examiner": [
   "the worst line is the steepest or shallowest line through all the error bars",
   "percentage uncertainty = (worst − best) ÷ best × 100",
   "the line passes through all the error bars",
   "combine percentage uncertainties"
  ],
  "mistake": "Drawing the worst line through the data points rather than the extremes of the error bars, or using the difference between the steepest and shallowest lines without halving it when both are drawn.",
  "questions": [
   {
    "q": "The best-fit gradient of a graph is 0.0412 and the worst-fit gradient is 0.0445. The quantity found is k = 1 ÷ gradient. Calculate k and its percentage uncertainty.",
    "marks": 3,
    "ms": [
     "k = 1/0.0412 = 24.3 (1)",
     "% uncertainty in gradient = (0.0445 − 0.0412)/0.0412 × 100 (1)",
     "8.0% (same percentage for k) (1)"
    ],
    "kind": "calc",
    "ans": "k = 24.3, 8.0% (k, then its percentage uncertainty)",
    "check": {
     "v": [
      24.2718,
      8.00971
     ],
     "unit": "",
     "hint": "k, then the % uncertainty",
     "anyUnit": true
    },
    "worked": [
     "k = 1 ÷ 0.0412 = 24.3.",
     "Percentage uncertainty in the gradient = 0.0033 ÷ 0.0412 × 100 = 8.0%.",
     "Taking the reciprocal doesn't change the percentage uncertainty (power −1), so k = 24.3 ± 8.0%."
    ]
   },
   {
    "q": "Explain how error bars on a graph help to decide whether two quantities are directly proportional.",
    "marks": 2,
    "ms": [
     "If a straight line through the origin can be drawn through all the error bars (1)",
     "then the data are consistent with proportionality (within the uncertainty) (1)"
    ],
    "kind": "explain",
    "ans": "If a straight line through the origin passes through every error bar, the data are consistent with proportionality.",
    "worked": [
     "Error bars show the range within which each true value probably lies.",
     "If any straight line through the origin passes through all of them, the data are consistent with direct proportionality within the uncertainties; if not, they aren't."
    ]
   }
  ]
 },
 "ph-p2.3": {
  "title": "Planning and evaluating A2 experiments",
  "spec": "Unit 6: planning and evaluating",
  "notes": [
   "A2 planning questions often involve fields, capacitors, oscillations, thermal physics or radioactivity. Name the measuring instruments with their resolution: data logger with a sensor for rapid changes, GM tube and counter (counts over a fixed time), thermometer (0.5 °C), digital meters, light gates.",
   "Explain how the relationship will be tested: which graph, what the gradient or intercept represents, and what shape (straight through the origin) confirms it.",
   "Identify sources of uncertainty specific to the experiment and how to reduce them: random nature of decay (count for longer), heat losses (insulate, use a lid), temperature changes in a gas (wait for it to settle), timing of oscillations (time many, use a fiducial marker).",
   "Safety for radioactive sources (tongs, keep at a distance, short exposure, store in a lead-lined box), high voltages (insulated leads, switch off before changing connections), hot water (heatproof gloves, stable beaker).",
   "Evaluate a conclusion: is the percentage difference from the accepted value within the percentage uncertainty? Are there systematic errors (background not subtracted, heat losses always making c too large)?"
  ],
  "examples": [
   {
    "q": "In finding the specific heat capacity of a metal block with an immersion heater, why might the result be too high, and how could this be reduced?",
    "steps": [
     "Energy is lost to the surroundings, so more energy is supplied than goes into the block: c = E/(mΔθ) is overestimated (a systematic error).",
     "Insulate the block with lagging, and start below room temperature and finish the same amount above it so gains and losses partly cancel."
    ]
   }
  ],
  "terms": [
   "data logger",
   "systematic error",
   "heat loss",
   "count rate",
   "insulation",
   "evaluation"
  ],
  "examiner": [
   "count for a longer time to reduce the uncertainty from the random nature of decay",
   "insulate to reduce energy losses to the surroundings",
   "use a data logger because the changes are rapid",
   "the gradient of the graph gives"
  ],
  "mistake": "Listing generic improvements without linking them to a specific source of error, or forgetting that the random nature of radioactive decay needs long count times.",
  "questions": [
   {
    "q": "A student measures the specific heat capacity of water using a 50 W heater for 300 s. 0.40 kg of water warms by 8.5 K. Calculate c, and explain whether the true value is likely to be higher or lower.",
    "marks": 3,
    "ms": [
     "E = 50 × 300 (= 15 000 J) (1)",
     "c = 15 000 / (0.40 × 8.5) = 4400 J kg⁻¹ K⁻¹ (1)",
     "True value lower: some energy is lost to the surroundings so less heated the water (1)"
    ],
    "kind": "calc",
    "ans": "4400 J kg⁻¹ K⁻¹ (true value lower)",
    "check": {
     "v": [
      4411.76
     ],
     "unit": "J kg^-1 K^-1",
     "sf": 2
    },
    "worked": [
     "E = Pt = 50 × 300 = 15 000 J.",
     "c = E/(mΔθ) = 15 000 ÷ (0.40 × 8.5) = 4410 J kg⁻¹ K⁻¹.",
     "Some of the 15 000 J was lost to the surroundings, so the energy that actually heated the water was less: the true c is lower (it's 4180 J kg⁻¹ K⁻¹)."
    ]
   },
   {
    "q": "Explain why the count in a radioactivity experiment should be measured over a long time.",
    "marks": 2,
    "ms": [
     "Radioactive decay is random, so the count varies (1)",
     "A larger total count has a smaller percentage uncertainty (about 1/√N) (1)"
    ],
    "kind": "practical",
    "ans": "Decay is random; a larger count has a smaller percentage uncertainty.",
    "worked": [
     "Decay is random, so the number of counts in equal intervals fluctuates.",
     "The uncertainty in a count N is about √N, so the percentage uncertainty 1/√N falls as N rises: counting for longer gives a more reliable rate."
    ]
   }
  ]
 },
 "ph-p2.4": {
  "title": "Using spreadsheets, sensors and video in practical work",
  "spec": "Unit 6: ICT and data",
  "notes": [
   "Data loggers with sensors (voltage, current, light gates, position, temperature, pressure) record many readings rapidly and at precise times, which is essential for fast changes such as a capacitor discharging or a collision.",
   "Video analysis: film against a scale with a known frame rate. Time between frames = 1 ÷ frame rate. Use a high frame rate for fast motion and film perpendicular to the motion to avoid parallax.",
   "Spreadsheets: calculate derived columns (t², ln V, 1/f²), plot graphs and fit trend lines. You still have to choose what to plot and interpret the gradient.",
   "Sensors and loggers remove human reaction time, but their own resolution and sample rate set the uncertainty: a sample rate that is too low misses peaks.",
   "When comparing methods, say which gives the smaller uncertainty and why."
  ],
  "examples": [
   {
    "q": "A video at 60 frames per second shows a ball moving 0.120 m in 6 frames. Find its speed.",
    "steps": [
     "Time = 6 ÷ 60 = 0.10 s.",
     "v = 0.120 ÷ 0.10 = 1.2 m s⁻¹."
    ]
   }
  ],
  "terms": [
   "data logger",
   "sensor",
   "sample rate",
   "frame rate",
   "video analysis",
   "spreadsheet"
  ],
  "examiner": [
   "a data logger records many readings in a short time",
   "removes reaction time",
   "film with a scale in the same plane as the motion",
   "a high sample rate captures rapid changes"
  ],
  "mistake": "Saying a data logger is 'more accurate' without explaining why (no reaction time, many readings per second, precise timing).",
  "questions": [
   {
    "q": "A video of a falling ball is filmed at 240 frames per second. Between two frames 12 apart, the ball falls 0.155 m. Calculate its average speed over this interval.",
    "marks": 2,
    "ms": [
     "t = 12/240 = 0.050 s (1)",
     "v = 3.1 m s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "3.1 m s⁻¹",
    "check": {
     "v": [
      3.1
     ],
     "unit": "m s^-1",
     "sf": 2
    },
    "worked": [
     "Time = 12 ÷ 240 = 0.050 s.",
     "v = 0.155 ÷ 0.050 = 3.1 m s⁻¹."
    ]
   },
   {
    "q": "Give two advantages of using a data logger rather than a voltmeter and stopwatch to record the discharge of a capacitor with a time constant of 0.5 s.",
    "marks": 2,
    "ms": [
     "Records many readings in a very short time (the discharge is too fast to read by hand) (1)",
     "Readings are taken at precise times / no reaction time error (1)"
    ],
    "kind": "practical",
    "ans": "It can take many readings quickly and at precise times, with no reaction-time error.",
    "worked": [
     "The capacitor discharges almost completely in a few seconds, far too fast to read a meter by hand; a logger samples many times a second.",
     "Each reading is taken at a precisely known time, with no human reaction time."
    ]
   }
  ]
 }
});
window.MCQ_PHYS = window.MCQ_PHYS || {};
Object.assign(MCQ_PHYS, {
 "ph-p1.0": [
  "Which instrument is most suitable for measuring the diameter of a wire of about 0.3 mm?",
  [
   "A micrometer screw gauge",
   "A metre rule",
   "A 30 cm ruler",
   "Vernier calipers"
  ],
  0,
  "A micrometer reads to 0.01 mm, giving a small percentage uncertainty for a 0.3 mm wire. Vernier calipers (0.1 mm) would give about 30%."
 ],
 "ph-p1.1": [
  "A student always reads a meniscus from above. What type of error is this?",
  [
   "A systematic error (parallax)",
   "A random error",
   "A zero error",
   "No error"
  ],
  0,
  "Reading from the same wrong angle shifts every reading the same way: a systematic parallax error. Read at eye level to remove it."
 ],
 "ph-p1.2": [
  "A quantity is calculated as x³. If x has a 2% uncertainty, what is the percentage uncertainty in x³?",
  [
   "6%",
   "2%",
   "8%",
   "0.67%"
  ],
  0,
  "When raising to a power, multiply the percentage uncertainty by the power: 3 × 2% = 6%."
 ],
 "ph-p1.3": [
  "Why should the gradient be found using a large triangle?",
  [
   "It reduces the percentage uncertainty in reading the coordinates",
   "It makes the line straighter",
   "It increases the value of the gradient",
   "It avoids anomalous points"
  ],
  0,
  "Reading errors are about the same size whatever the triangle, so a larger Δx and Δy give a smaller percentage uncertainty in the gradient."
 ],
 "ph-p1.4": [
  "Repeating readings and taking a mean reduces the effect of which type of error?",
  [
   "Random errors",
   "Systematic errors",
   "Zero errors",
   "Parallax errors from a fixed position"
  ],
  0,
  "Random errors scatter either side of the true value, so they partly cancel in a mean. Systematic errors shift every reading the same way and don't cancel."
 ],
 "ph-p1.5": [
  "In core practical 3 (Young modulus), why are goggles worn?",
  [
   "The wire may snap and whip back under tension",
   "The wire becomes hot",
   "The masses are heavy",
   "The laser beam is bright"
  ],
  0,
  "A wire under large tension stores elastic energy; if it snaps, the ends can whip back towards the eyes."
 ],
 "ph-p2.0": [
  "In CP14, why is a graph of p against 1/V plotted?",
  [
   "Boyle's law predicts it is a straight line through the origin",
   "It makes the gradient equal to the temperature",
   "Pressure is easier to read this way",
   "It removes the need to wait for the temperature to settle"
  ],
  0,
  "p = constant/V, so p against 1/V is y = mx: a straight line through the origin confirms p ∝ 1/V."
 ],
 "ph-p2.1": [
  "For N = N₀e^(−λt), which graph gives a straight line?",
  [
   "ln N against t",
   "N against t",
   "ln N against ln t",
   "N against 1/t"
  ],
  0,
  "ln N = ln N₀ − λt is a straight line with gradient −λ when ln N is plotted against t."
 ],
 "ph-p2.2": [
  "How is the worst acceptable line drawn on a graph with error bars?",
  [
   "The steepest or shallowest line that passes through all the error bars",
   "Through the first and last data points",
   "Through the origin and the furthest point",
   "Parallel to the best-fit line"
  ],
  0,
  "The worst line is as steep (or shallow) as possible while still passing through every error bar. Its gradient gives the uncertainty in the gradient."
 ],
 "ph-p2.3": [
  "A thermal experiment always gives a specific heat capacity higher than the accepted value. What is the most likely cause?",
  [
   "Energy lost to the surroundings, a systematic error",
   "Random errors in reading the thermometer",
   "Too many readings",
   "Using a digital balance"
  ],
  0,
  "Heat losses mean more energy is supplied than heats the sample, so c = E/(mΔθ) is always too large: a systematic error, not a random one."
 ],
 "ph-p2.4": [
  "Why should a scale be placed in the same plane as a moving object being filmed for video analysis?",
  [
   "To avoid parallax errors in distance measurements",
   "To increase the frame rate",
   "To reduce motion blur",
   "To calibrate the time axis"
  ],
  0,
  "If the scale is nearer or further than the object, perspective makes distances read wrongly: a parallax error."
 ]
});
