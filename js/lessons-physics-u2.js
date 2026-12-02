/* LESSONS: Physics Unit 2 (WPH12, Waves and Electricity). Written for this app, mapped to the 2018 Pearson IAL
   specification (statement numbers in each lesson's spec field); every numerical answer is recomputed when the file is built.
   Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ph-wave.0": {
  "title": "Wave properties, the wave equation and wave types",
  "spec": "33, 34, 35, 36, 37",
  "notes": [
   "A progressive wave transfers energy from one place to another without transferring matter.",
   "Amplitude: maximum displacement from the equilibrium position. Wavelength λ: distance between two adjacent points in phase (e.g. crest to crest). Period T: time for one complete oscillation. Frequency f = 1/T: oscillations per second (Hz).",
   "The wave equation: \\(v = f\\lambda\\). It applies to every wave.",
   "Transverse waves: the particles (or fields) oscillate perpendicular to the direction of energy transfer (light, waves on a string, S-waves). Longitudinal waves: the oscillations are parallel to the direction of energy transfer, giving compressions and rarefactions (sound, P-waves).",
   "In a sound wave, the pressure is highest at a compression and lowest at a rarefaction. Displacement–distance and pressure–distance graphs are a quarter of a wavelength out of step.",
   "A displacement–distance graph shows the shape of the whole wave at one instant (read λ). A displacement–time graph shows one point over time (read T)."
  ],
  "examples": [
   {
    "q": "A sound wave has frequency 440 Hz and travels at 340 m s⁻¹. Find its wavelength and period.",
    "steps": [
     "\\(\\lambda = \\dfrac{v}{f} = \\dfrac{340}{440} = 0.77\\) m.",
     "T = 1/f = 1/440 = 2.3 × 10⁻³ s."
    ]
   }
  ],
  "terms": [
   "amplitude",
   "wavelength",
   "frequency",
   "period",
   "transverse",
   "longitudinal",
   "compression",
   "rarefaction"
  ],
  "examiner": [
   "transfers energy without transferring matter",
   "oscillations perpendicular to the direction of energy transfer",
   "oscillations parallel to the direction of energy transfer",
   "v = fλ"
  ],
  "mistake": "Defining a transverse wave without mentioning oscillations (just 'the direction of the wave'), or saying a wave transfers particles.",
  "questions": [
   {
    "q": "Radio waves of frequency 98.5 MHz travel at 3.00 × 10⁸ m s⁻¹. Calculate their wavelength.",
    "marks": 2,
    "ms": [
     "Use of v = fλ with f in Hz (1)",
     "λ = 3.05 m (1)"
    ],
    "kind": "calc",
    "ans": "3.05 m",
    "check": {
     "v": [
      3.04569
     ],
     "unit": "m",
     "sf": 3
    },
    "worked": [
     "\\(\\lambda = \\dfrac{v}{f} = \\dfrac{3.00 \\times 10^8}{98.5 \\times 10^6} = 3.05\\) m."
    ]
   },
   {
    "q": "Explain the difference between a transverse and a longitudinal wave, giving an example of each.",
    "marks": 3,
    "ms": [
     "Transverse: oscillations perpendicular to the direction of energy transfer (1)",
     "Longitudinal: oscillations parallel to the direction of energy transfer (1)",
     "Correct examples, e.g. light (transverse) and sound (longitudinal) (1)"
    ],
    "kind": "compare",
    "ans": "Transverse: oscillations perpendicular to energy transfer (light). Longitudinal: parallel (sound).",
    "worked": [
     "Both kinds transfer energy. The difference is the direction of the oscillations.",
     "Transverse: perpendicular to the direction of energy transfer, e.g. light or a wave on a rope.",
     "Longitudinal: parallel to it, giving compressions and rarefactions, e.g. sound."
    ]
   }
  ]
 },
 "ph-wave.1": {
  "title": "Core practical 4: the speed of sound with an oscilloscope",
  "spec": "38",
  "notes": [
   "A signal generator drives a loudspeaker. Two microphones in a line in front of it feed the two channels of a dual-beam oscilloscope, so both traces show the same sound wave.",
   "Start with the microphones together so the traces are in phase. Move one microphone away until the traces are back in phase: the separation is one wavelength. Continue to several wavelengths and divide, to reduce the uncertainty.",
   "Read the frequency from the signal generator, or measure the period on the oscilloscope: period = number of divisions for one cycle × time-base setting (s/div). Measure several cycles and divide.",
   "Speed of sound \\(v = f\\lambda\\). Plotting λ against 1/f for several frequencies gives a straight line through the origin with gradient v.",
   "An alternative: a single microphone and a pulse, measuring the time delay on the oscilloscope for a measured distance (v = distance ÷ time)."
  ],
  "examples": [
   {
    "q": "On an oscilloscope set to 0.5 ms/div, three complete cycles span 6.0 divisions. Find the frequency.",
    "steps": [
     "Three cycles take 6.0 × 0.5 ms = 3.0 ms, so T = 1.0 ms.",
     "f = 1/T = 1000 Hz."
    ]
   }
  ],
  "terms": [
   "signal generator",
   "oscilloscope",
   "time-base",
   "in phase",
   "wavelength",
   "speed of sound"
  ],
  "examiner": [
   "measure across several cycles and divide to find the period",
   "move the microphone until the traces are in phase again",
   "measure over several wavelengths to reduce uncertainty",
   "gradient of λ against 1/f is v"
  ],
  "mistake": "Reading the period from one cycle (large uncertainty), confusing large and small divisions on the screen, or not multiplying by the time-base setting.",
  "questions": [
   {
    "q": "A student moves a microphone 1.72 m, during which the two oscilloscope traces come back into phase five times. The frequency is 1000 Hz. Calculate the speed of sound.",
    "marks": 3,
    "ms": [
     "λ = 1.72 ÷ 5 (= 0.344 m) (1)",
     "Use of v = fλ (1)",
     "v = 344 m s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "344 m s⁻¹",
    "check": {
     "v": [
      344.0
     ],
     "unit": "m s^-1",
     "sf": 3
    },
    "worked": [
     "Each return to being in phase is one wavelength, so λ = 1.72 ÷ 5 = 0.344 m.",
     "v = fλ = 1000 × 0.344 = 344 m s⁻¹."
    ]
   },
   {
    "q": "Explain why the student measures the distance for five wavelengths rather than one.",
    "marks": 2,
    "ms": [
     "The total distance is larger, so its percentage uncertainty is smaller (1)",
     "Dividing by 5 gives a wavelength with a smaller (percentage) uncertainty (1)"
    ],
    "kind": "practical",
    "ans": "A longer measured distance has a smaller percentage uncertainty, which is kept when dividing by 5.",
    "worked": [
     "The ruler's uncertainty is the same whatever distance is measured.",
     "Over five wavelengths the distance is five times bigger, so the percentage uncertainty is five times smaller, and dividing by 5 keeps that smaller percentage."
    ]
   }
  ]
 },
 "ph-wave.2": {
  "title": "Superposition, coherence, path difference and phase",
  "spec": "39, 40",
  "notes": [
   "The principle of superposition: where two waves meet, the resultant displacement is the sum of their individual displacements.",
   "Coherent sources have the same frequency and a constant phase difference. Only coherent sources give a stable interference pattern.",
   "A wavefront is a line joining points on a wave that are in phase.",
   "Path difference is the difference in distance travelled by two waves from their sources to a point. Constructive interference (a maximum) when the path difference is nλ; destructive interference (a minimum) when it is (n + ½)λ, where n is an integer.",
   "Phase difference = \\(\\dfrac{2\\pi \\times \\text{path difference}}{\\lambda}\\) radians (or × 360°). In phase: 0, 2π, 4π... Antiphase: π, 3π..."
  ],
  "examples": [
   {
    "q": "Two coherent speakers emit sound of wavelength 0.40 m in phase. At point P the path difference is 1.0 m. What happens at P?",
    "steps": [
     "Path difference ÷ λ = 1.0 ÷ 0.40 = 2.5, so the path difference is (2 + ½)λ.",
     "The waves arrive in antiphase: destructive interference, a quiet point."
    ]
   }
  ],
  "terms": [
   "superposition",
   "coherent",
   "path difference",
   "phase difference",
   "constructive interference",
   "destructive interference",
   "wavefront"
  ],
  "examiner": [
   "the resultant displacement is the sum of the individual displacements",
   "same frequency and constant phase difference",
   "path difference = nλ where n is an integer",
   "waves arrive in antiphase"
  ],
  "mistake": "Writing 'path difference = nλ' without saying n is a whole number, or saying coherent means 'in phase' (it means a constant phase difference).",
  "questions": [
   {
    "q": "Two points on a wave of wavelength 0.60 m are 0.15 m apart along the direction of travel. Calculate their phase difference in radians.",
    "marks": 2,
    "ms": [
     "Use of phase difference = 2π × (Δx ÷ λ) (1)",
     "π/2 rad (1.57 rad) (1)"
    ],
    "kind": "calc",
    "ans": "π/2 rad (1.57 rad)",
    "check": {
     "v": [
      1.5708
     ],
     "unit": "rad",
     "sf": 2
    },
    "worked": [
     "\\(\\phi = \\dfrac{2\\pi \\times 0.15}{0.60} = \\dfrac{\\pi}{2}\\) rad, about 1.57 rad (90°)."
    ]
   },
   {
    "q": "State what is meant by coherent sources and explain why they are needed to observe interference.",
    "marks": 3,
    "ms": [
     "Same frequency (1)",
     "Constant phase difference (1)",
     "So the positions of maxima and minima stay fixed / the pattern is stable (1)"
    ],
    "kind": "explain",
    "ans": "Same frequency and a constant phase difference, so the maxima and minima stay in fixed places.",
    "worked": [
     "Coherent sources have the same frequency and a constant phase difference.",
     "Then the phase difference at each point stays the same, so maxima and minima stay in fixed positions and can be observed. With non-coherent sources the pattern changes too quickly to see."
    ]
   }
  ]
 },
 "ph-wave.3": {
  "title": "Standing waves, waves on strings and core practical 5",
  "spec": "41, 42, 43",
  "notes": [
   "A standing (stationary) wave forms when two waves of the same frequency and amplitude travel in opposite directions and superpose, usually a wave and its reflection.",
   "Nodes are points of zero amplitude (destructive interference); antinodes are points of maximum amplitude (constructive interference). Adjacent nodes are λ/2 apart. Energy is not transferred along a standing wave.",
   "All points between adjacent nodes oscillate in phase; points either side of a node are in antiphase. Amplitude varies along the wave, unlike a progressive wave.",
   "Speed of a transverse wave on a string: \\(v = \\sqrt{\\dfrac{T}{\\mu}}\\), where T is the tension and μ the mass per unit length (kg m⁻¹).",
   "A string fixed at both ends has nodes at the ends. The fundamental (first harmonic) has λ = 2L, so \\(f = \\dfrac{1}{2L}\\sqrt{\\dfrac{T}{\\mu}}\\). A pipe open at both ends has antinodes at the ends (λ = 2L); a pipe closed at one end has a node at the closed end (λ = 4L).",
   "Core practical 5: a string over a pulley with hanging masses (T = mg) is driven by a vibration generator. Vary the frequency to find the fundamental, then change one of length, tension or μ while controlling the others."
  ],
  "examples": [
   {
    "q": "A guitar string 0.65 m long has a tension of 70 N and a mass per unit length of 4.0 × 10⁻⁴ kg m⁻¹. Find its fundamental frequency.",
    "steps": [
     "\\(v = \\sqrt{\\dfrac{70}{4.0 \\times 10^{-4}}} = 418\\) m s⁻¹.",
     "λ = 2L = 1.30 m.",
     "f = v/λ = 418 ÷ 1.30 = 320 Hz."
    ]
   }
  ],
  "terms": [
   "standing wave",
   "node",
   "antinode",
   "fundamental",
   "harmonic",
   "mass per unit length",
   "tension"
  ],
  "examiner": [
   "the wave reflects at the end and superposes with the incident wave",
   "same frequency travelling in opposite directions",
   "nodes where there is destructive interference",
   "for the fundamental λ = 2L"
  ],
  "mistake": "Putting the hanging mass into v = √(T/μ) instead of the tension mg, using λ = L for the fundamental, or confusing amplitude with displacement at a given instant.",
  "questions": [
   {
    "q": "A string of length 1.20 m and mass per unit length 6.0 × 10⁻⁴ kg m⁻¹ passes over a pulley and supports a 0.50 kg mass. Calculate the frequency of its fundamental mode.",
    "marks": 4,
    "ms": [
     "T = 0.50 × 9.81 (= 4.9 N) (1)",
     "v = √(T/μ) (= 90 m s⁻¹) (1)",
     "λ = 2 × 1.20 = 2.40 m (1)",
     "f = 38 Hz (1)"
    ],
    "kind": "calc",
    "ans": "38 Hz",
    "check": {
     "v": [
      37.6732
     ],
     "unit": "Hz",
     "sf": 2
    },
    "worked": [
     "Tension = weight of the mass = 0.50 × 9.81 = 4.905 N.",
     "\\(v = \\sqrt{\\dfrac{4.905}{6.0 \\times 10^{-4}}} = 90.4\\) m s⁻¹.",
     "Fundamental: λ = 2L = 2.40 m.",
     "f = 90.4 ÷ 2.40 = 37.7 Hz, about 38 Hz."
    ]
   },
   {
    "q": "Explain how a standing wave forms on a string fixed at both ends.",
    "marks": 4,
    "ms": [
     "The wave reflects at the fixed end (1)",
     "The incident and reflected waves have the same frequency (and amplitude) and travel in opposite directions (1)",
     "They superpose / interfere (1)",
     "Nodes where they always interfere destructively and antinodes where they interfere constructively (1)"
    ],
    "kind": "explain",
    "ans": "Reflected and incident waves of the same frequency travel in opposite directions and superpose, giving fixed nodes and antinodes.",
    "worked": [
     "The vibrator sends a wave along the string, and it reflects at the fixed end.",
     "The reflected wave has the same frequency and amplitude as the incident wave but travels the other way.",
     "The two waves superpose. At nodes they are always in antiphase (destructive interference) and at antinodes in phase (constructive interference)."
    ]
   },
   {
    "q": "A pipe closed at one end is 0.25 m long. The speed of sound is 340 m s⁻¹. Calculate the frequency of its fundamental note.",
    "marks": 2,
    "ms": [
     "λ = 4L = 1.0 m (1)",
     "f = 340 Hz (1)"
    ],
    "kind": "calc",
    "ans": "340 Hz",
    "check": {
     "v": [
      340.0
     ],
     "unit": "Hz",
     "sf": 2
    },
    "worked": [
     "A closed pipe has a node at the closed end and an antinode at the open end, so L = λ/4 and λ = 1.0 m.",
     "f = v/λ = 340 ÷ 1.0 = 340 Hz."
    ]
   }
  ]
 },
 "ph-wave.4": {
  "title": "Intensity",
  "spec": "44",
  "notes": [
   "Intensity is the power per unit area at right angles to the direction of travel: \\(I = \\dfrac{P}{A}\\), unit W m⁻².",
   "For a point source radiating equally in all directions, the power spreads over a sphere: \\(I = \\dfrac{P}{4\\pi r^2}\\). Doubling the distance quarters the intensity (inverse square law).",
   "Intensity is proportional to amplitude squared.",
   "For light, a higher intensity means more photons per second per unit area (for the same frequency). Convert areas carefully: 1 cm² = 1 × 10⁻⁴ m²."
  ],
  "examples": [
   {
    "q": "A 60 W lamp radiates evenly in all directions. Find the intensity 2.0 m away.",
    "steps": [
     "\\(I = \\dfrac{P}{4\\pi r^2} = \\dfrac{60}{4\\pi \\times 2.0^2}\\).",
     "I = 1.2 W m⁻²."
    ]
   }
  ],
  "terms": [
   "intensity",
   "power",
   "inverse square law",
   "amplitude",
   "W m⁻²"
  ],
  "examiner": [
   "power per unit area",
   "the area of a sphere is 4πr²",
   "intensity is proportional to amplitude squared",
   "convert cm² to m²"
  ],
  "mistake": "Not converting cm² to m² (giving 48 W instead of 0.48 W), or using πr² or the volume of a sphere for a point source.",
  "questions": [
   {
    "q": "Sunlight of intensity 1.2 kW m⁻² falls on a solar panel of area 4.0 cm². Calculate the power incident on it.",
    "marks": 2,
    "ms": [
     "Area = 4.0 × 10⁻⁴ m² (1)",
     "P = 0.48 W (1)"
    ],
    "kind": "calc",
    "ans": "0.48 W",
    "check": {
     "v": [
      0.48
     ],
     "unit": "W",
     "sf": 2
    },
    "worked": [
     "A = 4.0 cm² = 4.0 × 10⁻⁴ m².",
     "P = IA = 1200 × 4.0 × 10⁻⁴ = 0.48 W."
    ]
   },
   {
    "q": "The intensity of sound 3.0 m from a small speaker is 2.0 × 10⁻³ W m⁻². Calculate the intensity 9.0 m from the speaker, assuming it radiates equally in all directions.",
    "marks": 2,
    "ms": [
     "Inverse square law: distance × 3 so intensity ÷ 9 (1)",
     "I = 2.2 × 10⁻⁴ W m⁻² (1)"
    ],
    "kind": "calc",
    "ans": "2.2 × 10⁻⁴ W m⁻²",
    "check": {
     "v": [
      0.000222222
     ],
     "unit": "W m^-2",
     "sf": 2
    },
    "worked": [
     "I ∝ 1/r². The distance is 3 times larger, so the intensity is 9 times smaller.",
     "I = 2.0 × 10⁻³ ÷ 9 = 2.2 × 10⁻⁴ W m⁻²."
    ]
   }
  ]
 },
 "ph-wave.5": {
  "title": "Refraction, refractive index and total internal reflection",
  "spec": "45, 46, 47, 48",
  "notes": [
   "Refractive index \\(n = \\dfrac{c}{v}\\), where v is the speed of light in the material. n is never less than 1 (air ≈ 1.00).",
   "Snell's law: \\(n_1\\sin\\theta_1 = n_2\\sin\\theta_2\\). Angles are measured from the normal.",
   "Light entering an optically denser material (higher n) slows down and bends towards the normal. The frequency doesn't change, so the wavelength gets shorter.",
   "Critical angle C: the angle of incidence in the denser material at which the refracted ray travels along the boundary (angle of refraction 90°). For a boundary with air, \\(\\sin C = \\dfrac{1}{n}\\); in general \\(\\sin C = \\dfrac{n_2}{n_1}\\).",
   "Total internal reflection happens when light travels from a higher to a lower refractive index and the angle of incidence is greater than the critical angle. Optical fibres use it, with cladding of lower n than the core.",
   "Measuring n for a glass block: trace a ray through the block with a ray box, measure angles of incidence and refraction at several angles, and plot sin i against sin r: the gradient is n."
  ],
  "examples": [
   {
    "q": "Light passes from air into glass (n = 1.50) at an angle of incidence of 40°. Find the angle of refraction.",
    "steps": [
     "\\(1.00\\sin 40° = 1.50\\sin r\\).",
     "\\(\\sin r = 0.643 \\div 1.50 = 0.429\\), so r = 25°."
    ]
   }
  ],
  "terms": [
   "refractive index",
   "Snell's law",
   "normal",
   "critical angle",
   "total internal reflection",
   "cladding"
  ],
  "examiner": [
   "measured from the normal",
   "from a more dense to a less dense medium",
   "angle of incidence greater than the critical angle",
   "cladding has a lower refractive index than the core"
  ],
  "mistake": "Measuring the angle from the surface instead of the normal, using the angle of incidence as the critical angle, or giving a value of n below 1 for a material.",
  "questions": [
   {
    "q": "The speed of light in water is 2.25 × 10⁸ m s⁻¹. Calculate the refractive index of water.",
    "marks": 2,
    "ms": [
     "Use of n = c/v (1)",
     "n = 1.33 (1)"
    ],
    "kind": "calc",
    "ans": "1.33",
    "check": {
     "v": [
      1.33333
     ],
     "unit": "",
     "sf": 3
    },
    "worked": [
     "\\(n = \\dfrac{c}{v} = \\dfrac{3.00 \\times 10^8}{2.25 \\times 10^8} = 1.33\\)."
    ]
   },
   {
    "q": "A ray in glass (n = 1.52) hits the glass–air boundary at 45°. Determine whether it is totally internally reflected.",
    "marks": 3,
    "ms": [
     "sin C = 1/1.52 (1)",
     "C = 41° (1)",
     "45° > C so total internal reflection occurs (1)"
    ],
    "kind": "calc",
    "ans": "41° (45° is greater than C, so total internal reflection occurs)",
    "check": {
     "v": [
      41.1395
     ],
     "unit": "°",
     "sf": 2
    },
    "worked": [
     "\\(\\sin C = \\dfrac{1}{1.52} = 0.658\\), so C = 41.1°.",
     "The angle of incidence (45°) is greater than the critical angle, and the light is going from glass into air (higher n to lower n), so it is totally internally reflected."
    ]
   },
   {
    "q": "Explain why the wavelength of light decreases when it enters glass from air.",
    "marks": 2,
    "ms": [
     "The speed decreases (because n of glass is greater) (1)",
     "The frequency stays the same, so λ = v/f decreases (1)"
    ],
    "kind": "explain",
    "ans": "Its speed falls but its frequency is unchanged, so λ = v/f falls.",
    "worked": [
     "Glass has a higher refractive index, so light travels more slowly in it (v = c/n).",
     "The frequency is set by the source and doesn't change at the boundary, so λ = v/f must decrease."
    ]
   }
  ]
 },
 "ph-wave.6": {
  "title": "Polarisation",
  "spec": "49",
  "notes": [
   "Plane polarised waves oscillate in one plane only (containing the direction of travel). Unpolarised light, such as light from a lamp, has oscillations in all planes perpendicular to its direction of travel.",
   "Only transverse waves can be polarised. Sound can't, which is evidence that it is longitudinal; light can, which shows it is transverse.",
   "A polarising filter transmits only the oscillations in one plane. Unpolarised light through one filter: the intensity halves and the light becomes plane polarised.",
   "Rotate a second filter (the analyser): the transmitted intensity is greatest when its axis is parallel to the first filter's and falls to a minimum (zero) when it is at 90°. It changes from maximum to minimum every 90° of rotation.",
   "Uses: polarising sunglasses cut glare, because light reflected from water or roads is partly polarised; LCD screens emit polarised light, which is why they can look dark through rotated sunglasses."
  ],
  "examples": [
   {
    "q": "Polarised light from a laptop screen is viewed through a polarising filter that is slowly rotated through 180°. Describe what is seen.",
    "steps": [
     "The screen is brightest when the filter's axis is parallel to the plane of polarisation.",
     "It dims to a minimum (almost dark) after 90°, then brightens to a maximum again at 180°."
    ]
   }
  ],
  "terms": [
   "plane polarised",
   "unpolarised",
   "polarising filter",
   "analyser",
   "transverse"
  ],
  "examiner": [
   "oscillations in one plane only",
   "only transverse waves can be polarised",
   "maximum when the filters are aligned, minimum at 90°",
   "oscillations perpendicular to the direction of travel"
  ],
  "mistake": "Mixing 'planes' and 'directions' when defining polarisation, leaving out the word 'oscillations', or describing intensity instead of the plane of oscillation.",
  "questions": [
   {
    "q": "Explain the difference between unpolarised and plane polarised light.",
    "marks": 2,
    "ms": [
     "Unpolarised: oscillations in all planes (perpendicular to the direction of travel) (1)",
     "Polarised: oscillations in one plane only (1)"
    ],
    "kind": "compare",
    "ans": "Unpolarised light oscillates in many planes; plane polarised light in one plane only.",
    "worked": [
     "In unpolarised light the electric field oscillates in every plane at right angles to the direction of travel.",
     "In plane polarised light the oscillations are confined to a single plane."
    ]
   },
   {
    "q": "Unpolarised light passes through two polarising filters. The second is rotated through 360°. Describe and explain how the intensity of the light leaving it changes.",
    "marks": 3,
    "ms": [
     "The first filter polarises the light (1)",
     "Maximum intensity when the filters' axes are parallel, minimum (zero) when they are perpendicular (1)",
     "Two maxima and two minima in 360° / maximum to minimum every 90° (1)"
    ],
    "kind": "describe",
    "ans": "Two maxima (aligned) and two minima (crossed at 90°) per full turn.",
    "worked": [
     "After the first filter the light oscillates in one plane.",
     "The second filter transmits it fully when its axis is parallel to that plane and blocks it when perpendicular.",
     "So the intensity goes maximum, minimum, maximum, minimum, every 90°, during one full turn."
    ]
   }
  ]
 },
 "ph-wave.7": {
  "title": "Diffraction and the diffraction grating (core practical 6)",
  "spec": "50, 51, 52",
  "notes": [
   "Diffraction is the spreading out of waves when they pass through a gap or around an obstacle. It is greatest when the gap is about the same size as the wavelength. The wavelength and speed don't change.",
   "Huygens' construction: every point on a wavefront acts as a source of secondary wavelets; the new wavefront is the line tangent to them. This explains why waves spread out past an edge.",
   "A diffraction grating has many equally spaced slits. Maxima occur where \\(n\\lambda = d\\sin\\theta\\), with d the slit spacing (d = 1/N for N lines per metre) and n the order.",
   "The highest order visible has sin θ ≤ 1, so n_max is the whole-number part of d/λ (θ can't reach 90°).",
   "White light through a grating: the central maximum is white, and each order is a spectrum with violet (shortest λ) diffracted least and red most.",
   "Core practical 6: shine a laser through a grating onto a distant screen. Measure the distance D to the screen and the distance x between the central and nth-order maxima; tan θ = x/D, then λ = d sin θ / n. Never look into the beam; wear laser safety goggles where provided."
  ],
  "examples": [
   {
    "q": "A grating has 300 lines per mm. Light of wavelength 600 nm falls on it. Find the angle of the first-order maximum.",
    "steps": [
     "d = 1 ÷ 300 000 = 3.33 × 10⁻⁶ m.",
     "\\(\\sin\\theta = \\dfrac{\\lambda}{d} = \\dfrac{600 \\times 10^{-9}}{3.33 \\times 10^{-6}} = 0.180\\).",
     "θ = 10.4°."
    ]
   }
  ],
  "terms": [
   "diffraction",
   "Huygens' construction",
   "secondary wavelets",
   "diffraction grating",
   "order",
   "slit spacing"
  ],
  "examiner": [
   "waves spread out as they pass through a gap",
   "greatest when the gap is similar to the wavelength",
   "nλ = d sin θ",
   "d = 1 ÷ number of lines per metre"
  ],
  "mistake": "Taking the number of lines per mm as d instead of its reciprocal, forgetting to convert mm to m and nm to m, or describing diffraction as waves 'bending'.",
  "questions": [
   {
    "q": "A grating with 500 lines per mm is used with a laser. The second-order maxima are at 38.0° to the straight-through direction. Calculate the wavelength of the light.",
    "marks": 3,
    "ms": [
     "d = 1/(500 × 10³) = 2.0 × 10⁻⁶ m (1)",
     "Use of nλ = d sin θ with n = 2 (1)",
     "λ = 6.2 × 10⁻⁷ m (616 nm) (1)"
    ],
    "kind": "calc",
    "ans": "6.16 × 10⁻⁷ m (616 nm)",
    "check": {
     "v": [
      6.15661e-07
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "d = 1 ÷ 500 000 = 2.00 × 10⁻⁶ m.",
     "\\(\\lambda = \\dfrac{d\\sin\\theta}{n} = \\dfrac{2.00 \\times 10^{-6} \\times \\sin 38.0°}{2}\\).",
     "λ = 6.16 × 10⁻⁷ m = 616 nm."
    ]
   },
   {
    "q": "Calculate the highest order of maximum that this grating can produce with this light.",
    "marks": 2,
    "ms": [
     "d/λ = 3.2 (1)",
     "Highest order = 3 (1)"
    ],
    "kind": "calc",
    "ans": "3",
    "check": {
     "v": [
      3.0
     ],
     "unit": "",
     "hint": "a whole number"
    },
    "worked": [
     "sin θ cannot be more than 1, so n ≤ d/λ = 2.00 × 10⁻⁶ ÷ 6.16 × 10⁻⁷ = 3.2.",
     "The highest whole-number order is 3."
    ]
   },
   {
    "q": "Use Huygens' construction to explain why waves spread out after passing through a narrow gap.",
    "marks": 2,
    "ms": [
     "Each point on the wavefront in the gap acts as a source of secondary wavelets (1)",
     "The wavelets near the edges spread into the region behind the barrier, so the new wavefront is curved (1)"
    ],
    "kind": "explain",
    "ans": "Points in the gap emit secondary wavelets; at the edges these spread sideways, curving the wavefront.",
    "worked": [
     "Each point on the wavefront that reaches the gap acts as a source of circular secondary wavelets.",
     "The new wavefront is the tangent to the wavelets. Near the edges of the gap there are no neighbouring wavelets to cancel the sideways parts, so the wavefront curves round into the shadow region."
    ]
   }
  ]
 },
 "ph-wave.8": {
  "title": "Electron diffraction and the de Broglie wavelength",
  "spec": "53, 54",
  "notes": [
   "Electrons fired through a thin layer of graphite produce a pattern of rings on a fluorescent screen. Rings are a diffraction pattern, and diffraction is a wave property, so this is evidence that electrons behave as waves.",
   "The de Broglie equation gives the wavelength of any particle: \\(\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}\\).",
   "An electron accelerated from rest through a p.d. V gains kinetic energy eV, so \\(\\tfrac{1}{2}mv^2 = eV\\) and \\(p = \\sqrt{2meV}\\).",
   "Diffraction is noticeable only when the wavelength is similar to the gap or atomic spacing (about 10⁻¹⁰ m in graphite). Increasing the accelerating voltage increases the speed, shortens the wavelength, and makes the rings smaller.",
   "Say electrons 'show wave behaviour' or 'behave as waves', not that they 'are waves'."
  ],
  "examples": [
   {
    "q": "Find the de Broglie wavelength of an electron moving at 4.0 × 10⁶ m s⁻¹.",
    "steps": [
     "\\(\\lambda = \\dfrac{h}{mv} = \\dfrac{6.63 \\times 10^{-34}}{9.11 \\times 10^{-31} \\times 4.0 \\times 10^6}\\).",
     "λ = 1.8 × 10⁻¹⁰ m."
    ]
   }
  ],
  "terms": [
   "electron diffraction",
   "de Broglie wavelength",
   "wave–particle duality",
   "momentum",
   "accelerating potential difference"
  ],
  "examiner": [
   "diffraction is a property of waves",
   "the wavelength is similar to the spacing between atoms",
   "λ = h/p",
   "electrons behave as waves"
  ],
  "mistake": "Dividing h by the speed instead of the momentum, using the electron charge in place of its mass, or leaving out the unit.",
  "questions": [
   {
    "q": "An electron is accelerated from rest through a potential difference of 150 V. Calculate its de Broglie wavelength.",
    "marks": 4,
    "ms": [
     "KE = eV = 2.4 × 10⁻¹⁷ J (1)",
     "v from ½mv² = eV (= 7.3 × 10⁶ m s⁻¹) or p = √(2meV) (1)",
     "Use of λ = h/p (1)",
     "λ = 1.0 × 10⁻¹⁰ m (1)"
    ],
    "kind": "calc",
    "ans": "1.0 × 10⁻¹⁰ m",
    "check": {
     "v": [
      1.00261e-10
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "KE = eV = 1.60 × 10⁻¹⁹ × 150 = 2.40 × 10⁻¹⁷ J.",
     "\\(p = \\sqrt{2mE_k} = \\sqrt{2 \\times 9.11 \\times 10^{-31} \\times 2.40 \\times 10^{-17}} = 6.61 \\times 10^{-24}\\) kg m s⁻¹.",
     "\\(\\lambda = \\dfrac{h}{p} = \\dfrac{6.63 \\times 10^{-34}}{6.61 \\times 10^{-24}} = 1.0 \\times 10^{-10}\\) m."
    ]
   },
   {
    "q": "Explain how the electron diffraction experiment shows that electrons have wave properties, and why graphite is used.",
    "marks": 3,
    "ms": [
     "Rings / a diffraction pattern is seen on the screen (1)",
     "Diffraction is a wave property (1)",
     "The spacing of atoms in graphite is similar to the electrons' de Broglie wavelength (1)"
    ],
    "kind": "explain",
    "ans": "A ring diffraction pattern forms, and only waves diffract; graphite's atomic spacing matches the electron wavelength.",
    "worked": [
     "The electrons form bright and dark rings on the screen.",
     "This is a diffraction pattern, and diffraction is a property of waves, so the electrons are behaving as waves.",
     "Diffraction is only significant when the gap is similar to the wavelength; the atomic spacing in graphite (about 10⁻¹⁰ m) is similar to the electrons' wavelength."
    ]
   }
  ]
 },
 "ph-wave.9": {
  "title": "Pulse-echo techniques",
  "spec": "55, 56",
  "notes": [
   "When a wave meets a boundary between two media, some of it is transmitted and some is reflected. The bigger the difference between the media, the more is reflected.",
   "Pulse-echo: a short pulse is sent out and the time t for the reflection to return is measured. Distance to the reflector \\(d = \\dfrac{vt}{2}\\), because the pulse travels there and back.",
   "Used in ultrasound scanning, sonar, radar and seismic surveys.",
   "The pulse must be shorter than the time for the echo to return, or the outgoing pulse and the echo overlap. Shorter pulses also let close reflectors be told apart.",
   "Resolution: detail smaller than about one wavelength can't be detected, because waves diffract round it. Higher frequency means shorter wavelength, so finer detail is resolved, but high frequencies are absorbed more, so they don't penetrate as far."
  ],
  "examples": [
   {
    "q": "A sonar pulse returns from the seabed 0.24 s after it was sent. Sound travels at 1500 m s⁻¹ in seawater. How deep is the water?",
    "steps": [
     "Total distance = vt = 1500 × 0.24 = 360 m.",
     "Depth = 360 ÷ 2 = 180 m."
    ]
   }
  ],
  "terms": [
   "pulse-echo",
   "reflection",
   "transmission",
   "pulse duration",
   "resolution",
   "ultrasound"
  ],
  "examiner": [
   "the pulse travels there and back so divide by 2",
   "a shorter wavelength gives greater resolution",
   "the pulse must end before the echo returns",
   "higher frequency waves are absorbed more"
  ],
  "mistake": "Forgetting the factor of 2, not converting milliseconds to seconds, or saying 'large' and 'small' where examiners want comparisons ('larger', 'shorter').",
  "questions": [
   {
    "q": "An ultrasound pulse travels through tissue at 1540 m s⁻¹. The echo from an organ boundary arrives 65 μs after the pulse was sent. Calculate the depth of the boundary.",
    "marks": 3,
    "ms": [
     "Time in seconds: 65 × 10⁻⁶ s (1)",
     "Use of d = vt/2 (1)",
     "d = 0.050 m (5.0 cm) (1)"
    ],
    "kind": "calc",
    "ans": "0.050 m (5.0 cm)",
    "check": {
     "v": [
      0.05005
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "t = 65 × 10⁻⁶ s.",
     "Distance there and back = 1540 × 65 × 10⁻⁶ = 0.100 m.",
     "Depth = 0.100 ÷ 2 = 0.050 m."
    ]
   },
   {
    "q": "Explain why increasing the frequency of the ultrasound improves the resolution of the image.",
    "marks": 2,
    "ms": [
     "Higher frequency means shorter wavelength (v constant) (1)",
     "Less diffraction, so smaller details/objects can be detected (1)"
    ],
    "kind": "explain",
    "ans": "Higher frequency gives a shorter wavelength, which diffracts less round small objects, so smaller details are seen.",
    "worked": [
     "The speed of sound in the tissue is fixed, so λ = v/f gets shorter as f increases.",
     "Objects smaller than about a wavelength aren't detected because the waves diffract round them; a shorter wavelength reveals smaller detail."
    ]
   }
  ]
 },
 "ph-wave.10": {
  "title": "Photons, E = hf and the electronvolt",
  "spec": "57, 58, 61",
  "notes": [
   "Light can be described by a wave model (it diffracts, interferes and can be polarised) and by a particle model (photons, needed to explain the photoelectric effect and line spectra). Newton favoured particles, Huygens and Young waves; Einstein's photon model (1905) explained the photoelectric effect.",
   "A photon is a quantum (packet) of electromagnetic energy: \\(E = hf = \\dfrac{hc}{\\lambda}\\), where h = 6.63 × 10⁻³⁴ J s.",
   "The electronvolt is the energy transferred when an electron moves through a p.d. of 1 V: 1 eV = 1.60 × 10⁻¹⁹ J. Convert eV to J by multiplying by 1.60 × 10⁻¹⁹.",
   "Number of photons per second from a source = power ÷ energy of one photon: \\(N = \\dfrac{P}{hf}\\).",
   "For the same power, red light delivers more photons per second than blue, because each red photon carries less energy."
  ],
  "examples": [
   {
    "q": "Find the energy of a photon of green light of wavelength 530 nm, in joules and in eV.",
    "steps": [
     "\\(E = \\dfrac{hc}{\\lambda} = \\dfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{530 \\times 10^{-9}} = 3.75 \\times 10^{-19}\\) J.",
     "In eV: 3.75 × 10⁻¹⁹ ÷ 1.60 × 10⁻¹⁹ = 2.3 eV."
    ]
   }
  ],
  "terms": [
   "photon",
   "quantum",
   "Planck constant",
   "electronvolt",
   "wave–particle duality"
  ],
  "examiner": [
   "a photon is a quantum of electromagnetic radiation",
   "E = hf",
   "1 eV = 1.60 × 10⁻¹⁹ J",
   "number of photons per second = power ÷ photon energy"
  ],
  "mistake": "Mixing joules and electronvolts in the same equation, or not converting nm to m.",
  "questions": [
   {
    "q": "A 5.0 mW laser emits light of wavelength 650 nm. Calculate the number of photons it emits each second.",
    "marks": 3,
    "ms": [
     "E = hc/λ (= 3.06 × 10⁻¹⁹ J) (1)",
     "N = P/E (1)",
     "N = 1.6 × 10¹⁶ s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "1.6 × 10¹⁶ per second",
    "check": {
     "v": [
      1.63399e+16
     ],
     "unit": "s^-1",
     "sf": 2
    },
    "worked": [
     "Photon energy \\(E = \\dfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{650 \\times 10^{-9}} = 3.06 \\times 10^{-19}\\) J.",
     "N = P/E = 5.0 × 10⁻³ ÷ 3.06 × 10⁻¹⁹ = 1.6 × 10¹⁶ photons per second."
    ]
   },
   {
    "q": "A photon has an energy of 2.8 eV. Calculate its frequency.",
    "marks": 2,
    "ms": [
     "E = 2.8 × 1.60 × 10⁻¹⁹ J (= 4.48 × 10⁻¹⁹ J) (1)",
     "f = E/h = 6.8 × 10¹⁴ Hz (1)"
    ],
    "kind": "calc",
    "ans": "6.8 × 10¹⁴ Hz",
    "check": {
     "v": [
      675716000000000.0
     ],
     "unit": "Hz",
     "sf": 2
    },
    "worked": [
     "E = 2.8 × 1.60 × 10⁻¹⁹ = 4.48 × 10⁻¹⁹ J.",
     "f = E/h = 4.48 × 10⁻¹⁹ ÷ 6.63 × 10⁻³⁴ = 6.8 × 10¹⁴ Hz."
    ]
   }
  ]
 },
 "ph-wave.11": {
  "title": "The photoelectric effect",
  "spec": "59, 60, 62",
  "notes": [
   "When light of high enough frequency shines on a metal surface, electrons (photoelectrons) are emitted. One photon is absorbed by one electron, giving it all of its energy.",
   "The work function φ is the minimum energy needed for an electron to escape from the surface. The threshold frequency f₀ is the minimum frequency of light that releases electrons: hf₀ = φ.",
   "Einstein's photoelectric equation: \\(hf = \\phi + \\tfrac{1}{2}mv_{max}^2\\). Electrons deeper in the metal lose more energy escaping, so there is a range of kinetic energies up to the maximum.",
   "Below the threshold frequency no electrons are emitted, however intense the light. Above it, emission is instant, and a more intense light gives more electrons per second but not more kinetic energy.",
   "Why this needs photons: a wave model predicts that any frequency would eventually release electrons if intense enough, and that more intense light would give faster electrons. Neither happens. A photon model explains both, because energy arrives in packets of hf, one per electron."
  ],
  "examples": [
   {
    "q": "Light of frequency 7.5 × 10¹⁴ Hz falls on a metal of work function 2.3 eV. Find the maximum kinetic energy of the photoelectrons.",
    "steps": [
     "hf = 6.63 × 10⁻³⁴ × 7.5 × 10¹⁴ = 4.97 × 10⁻¹⁹ J.",
     "φ = 2.3 × 1.60 × 10⁻¹⁹ = 3.68 × 10⁻¹⁹ J.",
     "KE max = 4.97 × 10⁻¹⁹ − 3.68 × 10⁻¹⁹ = 1.3 × 10⁻¹⁹ J."
    ]
   }
  ],
  "terms": [
   "photoelectric effect",
   "photoelectron",
   "work function",
   "threshold frequency",
   "maximum kinetic energy"
  ],
  "examiner": [
   "one photon is absorbed by one electron",
   "photon energy must be greater than the work function",
   "intensity increases the number of photons per second, not their energy",
   "hf = φ + ½mv²max"
  ],
  "mistake": "Saying 'light' collides with the metal instead of a photon being absorbed by an electron, or claiming different electrons have different work functions.",
  "questions": [
   {
    "q": "The work function of sodium is 2.28 eV. Calculate the threshold wavelength.",
    "marks": 3,
    "ms": [
     "φ = 2.28 × 1.60 × 10⁻¹⁹ J (1)",
     "λ₀ = hc/φ (1)",
     "λ₀ = 5.45 × 10⁻⁷ m (545 nm) (1)"
    ],
    "kind": "calc",
    "ans": "5.45 × 10⁻⁷ m (545 nm)",
    "check": {
     "v": [
      5.4523e-07
     ],
     "unit": "m",
     "sf": 3
    },
    "worked": [
     "φ = 2.28 × 1.60 × 10⁻¹⁹ = 3.648 × 10⁻¹⁹ J.",
     "At threshold \\(\\dfrac{hc}{\\lambda_0} = \\phi\\), so \\(\\lambda_0 = \\dfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{3.648 \\times 10^{-19}}\\).",
     "λ₀ = 5.45 × 10⁻⁷ m."
    ]
   },
   {
    "q": "Explain why increasing the intensity of light below the threshold frequency does not cause photoelectrons to be emitted.",
    "marks": 3,
    "ms": [
     "Each electron absorbs one photon (1)",
     "Photon energy E = hf depends only on frequency, and is less than the work function (1)",
     "Greater intensity only means more photons per second, each still with too little energy (1)"
    ],
    "kind": "explain",
    "ans": "Each electron absorbs one photon, whose energy hf is still below the work function; more intensity just means more such photons.",
    "worked": [
     "An electron can only absorb one photon, with energy hf.",
     "Below the threshold frequency, hf is less than the work function, so no single photon can release an electron.",
     "Higher intensity gives more photons per second, but each still has the same too-small energy, so no electrons are emitted."
    ]
   }
  ]
 },
 "ph-wave.12": {
  "title": "Atomic line spectra and energy levels",
  "spec": "63",
  "notes": [
   "Electrons in atoms can only have certain discrete energies (energy levels). The lowest is the ground state. Levels are often given as negative values in eV, with 0 eV meaning the electron has just escaped (ionisation).",
   "When an electron moves down from a higher level E₁ to a lower level E₂, it emits one photon of energy \\(hf = E_1 - E_2\\). Only certain energy differences exist, so only certain frequencies are emitted: a line emission spectrum.",
   "Electrons are excited to higher levels by absorbing a photon of exactly the right energy, or by collisions (for example with electrons in a discharge tube).",
   "Absorption spectrum: white light passing through a cool gas has dark lines at the frequencies the gas atoms absorb, the same frequencies as its emission lines.",
   "Each element has its own set of energy levels, so its own line spectrum. This is how the elements in stars are identified."
  ],
  "examples": [
   {
    "q": "An electron in hydrogen drops from the −1.51 eV level to the −3.40 eV level. Find the wavelength of the photon emitted.",
    "steps": [
     "ΔE = 3.40 − 1.51 = 1.89 eV = 1.89 × 1.60 × 10⁻¹⁹ = 3.02 × 10⁻¹⁹ J.",
     "\\(\\lambda = \\dfrac{hc}{\\Delta E} = \\dfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{3.02 \\times 10^{-19}} = 6.58 \\times 10^{-7}\\) m (red light, 658 nm)."
    ]
   }
  ],
  "terms": [
   "energy level",
   "ground state",
   "excitation",
   "de-excitation",
   "emission spectrum",
   "absorption spectrum"
  ],
  "examiner": [
   "electrons can only occupy discrete energy levels",
   "photon energy equals the difference between the energy levels",
   "electron moves to a lower energy level and emits a photon",
   "only specific frequencies are emitted"
  ],
  "mistake": "Bringing in the work function (that's the photoelectric effect), or describing excitation without saying the electron then returns to a lower level, emitting a photon.",
  "questions": [
   {
    "q": "Mercury atoms have energy levels at −10.4 eV (ground state), −5.5 eV and −3.7 eV. Calculate the shortest wavelength emitted by transitions between these three levels.",
    "marks": 3,
    "ms": [
     "Largest energy gap = 10.4 − 3.7 = 6.7 eV (1)",
     "Converted to J and λ = hc/E used (1)",
     "λ = 1.9 × 10⁻⁷ m (1)"
    ],
    "kind": "calc",
    "ans": "1.9 × 10⁻⁷ m (186 nm)",
    "check": {
     "v": [
      1.85541e-07
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "The shortest wavelength comes from the largest energy drop: −3.7 eV to −10.4 eV, ΔE = 6.7 eV.",
     "ΔE = 6.7 × 1.60 × 10⁻¹⁹ = 1.072 × 10⁻¹⁸ J.",
     "λ = hc/ΔE = 6.63 × 10⁻³⁴ × 3.00 × 10⁸ ÷ 1.072 × 10⁻¹⁸ = 1.86 × 10⁻⁷ m (ultraviolet)."
    ]
   },
   {
    "q": "Explain how a gas discharge lamp produces a line spectrum rather than a continuous spectrum.",
    "marks": 4,
    "ms": [
     "Electrons in atoms are excited (by collisions) to higher energy levels (1)",
     "They fall back to lower levels, emitting a photon (1)",
     "Energy levels are discrete, so only certain energy differences are possible (1)",
     "E = hf, so only certain frequencies/wavelengths are emitted (1)"
    ],
    "kind": "explain",
    "ans": "Excited electrons drop between discrete levels; each drop emits a photon of a fixed energy, so only certain frequencies appear.",
    "worked": [
     "Collisions with fast electrons excite atomic electrons to higher energy levels.",
     "The electrons then drop to lower levels, each emitting one photon.",
     "Because the levels are discrete, only certain energy differences exist.",
     "Each photon's frequency is f = ΔE/h, so only certain frequencies, seen as separate lines, are emitted."
    ]
   }
  ]
 },
 "ph-elec.0": {
  "title": "Current, charge and potential difference",
  "spec": "64, 65",
  "notes": [
   "Electric current is the rate of flow of charge: \\(I = \\dfrac{\\Delta Q}{\\Delta t}\\). 1 ampere = 1 coulomb per second.",
   "In metals the charge carriers are free (delocalised) electrons; in electrolytes they are ions. Conventional current flows from + to −, opposite to the electron flow.",
   "Potential difference is the energy transferred per unit charge between two points: \\(V = \\dfrac{W}{Q}\\), so \\(W = QV\\). 1 volt = 1 joule per coulomb.",
   "A 6 V battery transfers 6 J of energy to each coulomb of charge that passes through it.",
   "Charge is quantised: any charge is a whole-number multiple of e = 1.60 × 10⁻¹⁹ C."
  ],
  "examples": [
   {
    "q": "A current of 0.25 A flows for 2.0 minutes through a lamp with 12 V across it. Find the charge and the energy transferred.",
    "steps": [
     "Q = IΔt = 0.25 × 120 = 30 C.",
     "W = QV = 30 × 12 = 360 J."
    ]
   }
  ],
  "terms": [
   "current",
   "charge",
   "coulomb",
   "potential difference",
   "volt",
   "charge carrier"
  ],
  "examiner": [
   "current is the rate of flow of charge",
   "potential difference is the energy transferred per unit charge",
   "6 J of energy per coulomb",
   "convert minutes to seconds"
  ],
  "mistake": "Defining the volt as 'work per coulomb' without the numbers (examiners want '6 J per coulomb' for a 6 V supply), or forgetting to convert minutes to seconds.",
  "questions": [
   {
    "q": "A phone battery delivers 0.50 A for 3.0 hours. Calculate the charge that flows and the number of electrons this represents.",
    "marks": 3,
    "ms": [
     "Q = 0.50 × 3.0 × 3600 (= 5400 C) (1)",
     "Number = Q/e (1)",
     "3.4 × 10²² electrons (1)"
    ],
    "kind": "calc",
    "ans": "3.4 × 10²² electrons (Q = 5400 C)",
    "check": {
     "v": [
      3.375e+22
     ],
     "unit": "",
     "sf": 2,
     "hint": "number of electrons"
    },
    "worked": [
     "t = 3.0 × 3600 = 10 800 s, so Q = It = 0.50 × 10 800 = 5400 C.",
     "Number of electrons = Q/e = 5400 ÷ 1.60 × 10⁻¹⁹ = 3.4 × 10²²."
    ]
   },
   {
    "q": "Explain what is meant by a potential difference of 9.0 V across a component.",
    "marks": 2,
    "ms": [
     "9.0 J of energy (1)",
     "is transferred per coulomb of charge passing through it (1)"
    ],
    "kind": "recall",
    "ans": "9.0 J of energy is transferred for each coulomb that passes through it.",
    "worked": [
     "Potential difference = energy transferred ÷ charge.",
     "So 9.0 V means 9.0 J of electrical energy is transferred to other forms for every coulomb of charge passing through the component."
    ]
   }
  ]
 },
 "ph-elec.1": {
  "title": "Resistance, Ohm's law and I–V characteristics",
  "spec": "66, 70",
  "notes": [
   "Resistance is defined by \\(R = \\dfrac{V}{I}\\), unit ohm (Ω). It always uses the p.d. across and the current through the same component.",
   "Ohm's law: for a metallic conductor at constant temperature, the current is directly proportional to the p.d. An ohmic conductor has a straight-line I–V graph through the origin.",
   "Filament lamp: the I–V graph curves, getting less steep at higher p.d. As current rises the filament heats up, its resistance increases.",
   "NTC thermistor: resistance falls as temperature rises, so the I–V graph gets steeper at higher p.d.",
   "Diode: almost no current in reverse bias; in forward bias, current flows only above about 0.6 V (for silicon), then rises steeply. An LED behaves similarly with a higher switch-on p.d.",
   "To plot an I–V characteristic, use a potential divider (not a series variable resistor) so the p.d. can be varied from zero; ammeter in series, voltmeter in parallel. Reverse the supply for negative values."
  ],
  "examples": [
   {
    "q": "A lamp has 6.0 V across it and 0.40 A through it. Find its resistance.",
    "steps": [
     "R = V/I = 6.0 ÷ 0.40 = 15 Ω. (This is its resistance at this current only, since the lamp is not ohmic.)"
    ]
   }
  ],
  "terms": [
   "resistance",
   "ohm",
   "Ohm's law",
   "I–V characteristic",
   "thermistor",
   "diode"
  ],
  "examiner": [
   "current is directly proportional to p.d. at constant temperature",
   "as the filament gets hotter its resistance increases",
   "potential divider so the p.d. can be varied from zero",
   "R = V/I at that point, not the gradient"
  ],
  "mistake": "Finding resistance from the gradient of an I–V curve (R = V/I uses the coordinates of a point), or drawing a variable resistor in series when the p.d. must start at zero.",
  "questions": [
   {
    "q": "Sketch and explain the shape of the I–V graph for a filament lamp.",
    "marks": 4,
    "ms": [
     "Curve through the origin, symmetric for negative values (1)",
     "Gradient decreases as p.d. increases (1)",
     "Current heats the filament, so its temperature rises (1)",
     "Resistance increases (more lattice vibrations / collisions), so I rises less than proportionally (1)"
    ],
    "kind": "explain",
    "ans": "An S-shaped curve through the origin that flattens at higher p.d., because heating raises the resistance.",
    "worked": [
     "The graph passes through the origin and is the same shape in both directions.",
     "At low p.d. it is almost straight; at higher p.d. it gets less steep.",
     "A bigger current heats the filament, and the ions vibrate more, so the electrons collide more often: the resistance rises, so the current increases less for each extra volt."
    ]
   },
   {
    "q": "A diode has a current of 15 mA through it when the p.d. across it is 0.70 V. Calculate its resistance at this point.",
    "marks": 2,
    "ms": [
     "Use of R = V/I with I in amperes (1)",
     "R = 47 Ω (1)"
    ],
    "kind": "calc",
    "ans": "47 Ω",
    "check": {
     "v": [
      46.6667
     ],
     "unit": "Ω",
     "sf": 2
    },
    "worked": [
     "I = 15 mA = 0.015 A.",
     "R = 0.70 ÷ 0.015 = 46.7 Ω, about 47 Ω."
    ]
   }
  ]
 },
 "ph-elec.2": {
  "title": "Series and parallel circuits",
  "spec": "67, 68",
  "notes": [
   "Current: at a junction, the total current in equals the total current out. This follows from conservation of charge. In a series circuit the current is the same everywhere.",
   "P.d.: around any closed loop, the sum of the e.m.f.s equals the sum of the p.d.s. This follows from conservation of energy. Components in parallel have the same p.d. across them.",
   "Series: \\(R = R_1 + R_2 + \\dots\\) Parallel: \\(\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dots\\)",
   "The total resistance of a parallel combination is always less than the smallest single resistor. Adding another branch in parallel lowers the total resistance.",
   "For two in parallel, R = R₁R₂ ÷ (R₁ + R₂). Don't forget to take the reciprocal at the end."
  ],
  "examples": [
   {
    "q": "A 6.0 Ω resistor is in series with a parallel pair of 4.0 Ω and 12 Ω, across a 12 V supply. Find the current from the supply.",
    "steps": [
     "Parallel pair: 1/R = 1/4.0 + 1/12 = 4/12, so R = 3.0 Ω.",
     "Total = 6.0 + 3.0 = 9.0 Ω.",
     "I = 12 ÷ 9.0 = 1.3 A."
    ]
   }
  ],
  "terms": [
   "series",
   "parallel",
   "junction",
   "conservation of charge",
   "conservation of energy",
   "combined resistance"
  ],
  "examiner": [
   "current into a junction equals current out",
   "conservation of charge",
   "the sum of the p.d.s equals the e.m.f. (conservation of energy)",
   "components in parallel have the same p.d."
  ],
  "mistake": "Forgetting to invert 1/R at the end of a parallel calculation, or using the supply e.m.f. instead of the p.d. across the part being calculated.",
  "questions": [
   {
    "q": "Three resistors, 10 Ω, 20 Ω and 20 Ω, are connected in parallel. Calculate the combined resistance.",
    "marks": 2,
    "ms": [
     "1/R = 1/10 + 1/20 + 1/20 (1)",
     "R = 5.0 Ω (1)"
    ],
    "kind": "calc",
    "ans": "5.0 Ω",
    "check": {
     "v": [
      5.0
     ],
     "unit": "Ω",
     "sf": 2
    },
    "worked": [
     "1/R = 0.10 + 0.05 + 0.05 = 0.20 Ω⁻¹.",
     "R = 1 ÷ 0.20 = 5.0 Ω."
    ]
   },
   {
    "q": "A 200 Ω resistor and an unknown resistor R are in parallel. The combination is in series with a 100 Ω resistor across a 6.0 V battery of negligible internal resistance. The p.d. across the 100 Ω resistor is 4.0 V. Calculate R.",
    "marks": 4,
    "ms": [
     "Current = 4.0 ÷ 100 = 0.040 A (1)",
     "P.d. across the parallel part = 2.0 V (1)",
     "Current in 200 Ω = 0.010 A, so current in R = 0.030 A (1)",
     "R = 67 Ω (1)"
    ],
    "kind": "calc",
    "ans": "67 Ω",
    "check": {
     "v": [
      66.6667
     ],
     "unit": "Ω",
     "sf": 2
    },
    "worked": [
     "Series current = 4.0 ÷ 100 = 0.040 A.",
     "P.d. across the parallel pair = 6.0 − 4.0 = 2.0 V.",
     "Current in the 200 Ω resistor = 2.0 ÷ 200 = 0.010 A, so the current in R = 0.040 − 0.010 = 0.030 A.",
     "R = 2.0 ÷ 0.030 = 66.7 Ω, about 67 Ω."
    ]
   }
  ]
 },
 "ph-elec.3": {
  "title": "Electrical power and energy",
  "spec": "69",
  "notes": [
   "Power \\(P = VI\\). Combined with V = IR: \\(P = I^2R = \\dfrac{V^2}{R}\\).",
   "Energy transferred \\(W = VIt = Pt\\).",
   "Choose the form that uses the quantities you know for that component. P = I²R is useful in series (same current); P = V²/R in parallel (same p.d.).",
   "The kilowatt-hour (kWh) is an energy unit: 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.",
   "Heating in cables: for a fixed power delivered, a higher transmission voltage means a lower current and much less I²R loss."
  ],
  "examples": [
   {
    "q": "A 2.0 kW kettle runs on 230 V. Find the current and the resistance of its element.",
    "steps": [
     "I = P/V = 2000 ÷ 230 = 8.7 A.",
     "R = V²/P = 230² ÷ 2000 = 26 Ω."
    ]
   }
  ],
  "terms": [
   "power",
   "watt",
   "energy",
   "kilowatt-hour",
   "heating effect"
  ],
  "examiner": [
   "P = VI",
   "P = I²R since the current is the same",
   "P = V²/R since the p.d. is the same",
   "energy = power × time"
  ],
  "mistake": "Substituting the supply voltage when the question needs the p.d. across one component, or forgetting to convert minutes to seconds.",
  "questions": [
   {
    "q": "A 12 Ω heater is connected to a 24 V supply for 5.0 minutes. Calculate the energy transferred.",
    "marks": 3,
    "ms": [
     "P = V²/R (= 48 W) (1)",
     "t = 300 s (1)",
     "W = 1.4 × 10⁴ J (1)"
    ],
    "kind": "calc",
    "ans": "1.4 × 10⁴ J",
    "check": {
     "v": [
      14400.0
     ],
     "unit": "J",
     "sf": 2
    },
    "worked": [
     "P = V²/R = 24² ÷ 12 = 48 W.",
     "t = 5.0 × 60 = 300 s.",
     "W = Pt = 48 × 300 = 14 400 J, about 1.4 × 10⁴ J."
    ]
   },
   {
    "q": "Two identical resistors are connected first in series and then in parallel across the same supply. Calculate the ratio of the total power in parallel to the total power in series.",
    "marks": 2,
    "ms": [
     "Series R = 2R, parallel R = R/2 (1)",
     "P = V²/R gives a ratio of 4 (1)"
    ],
    "kind": "calc",
    "ans": "4",
    "check": {
     "v": [
      4.0
     ],
     "unit": "",
     "hint": "a ratio"
    },
    "worked": [
     "In series the total resistance is 2R; in parallel it is R/2.",
     "P = V²/R with the same V, so P(parallel) ÷ P(series) = (2R) ÷ (R/2) = 4."
    ]
   }
  ]
 },
 "ph-elec.4": {
  "title": "Resistivity and core practical 7",
  "spec": "71, 72",
  "notes": [
   "Resistance of a uniform conductor: \\(R = \\dfrac{\\rho l}{A}\\), where ρ is the resistivity (unit Ω m), l the length and A the cross-sectional area.",
   "Resistivity is a property of the material (at a given temperature): the resistance of a 1 m length with a 1 m² cross-section. Resistance depends on the sample's shape too.",
   "Doubling the length doubles R; doubling the diameter quarters R (A depends on d²).",
   "Core practical 7: measure the diameter of a wire with a micrometer at several places and in different orientations, and find the mean. Clamp the wire along a metre rule. Use a crocodile clip to connect different lengths l; measure V and I (or use an ohmmeter) for each.",
   "Plot R against l: a straight line with gradient ρ/A, so ρ = gradient × A. A non-zero intercept shows contact resistance, which the gradient method removes. Keep the current small so the wire doesn't heat up."
  ],
  "examples": [
   {
    "q": "A 2.0 m nichrome wire of diameter 0.30 mm has resistance 30 Ω. Find the resistivity of nichrome.",
    "steps": [
     "\\(A = \\pi(0.15 \\times 10^{-3})^2 = 7.07 \\times 10^{-8}\\) m².",
     "\\(\\rho = \\dfrac{RA}{l} = \\dfrac{30 \\times 7.07 \\times 10^{-8}}{2.0} = 1.1 \\times 10^{-6}\\) Ω m."
    ]
   }
  ],
  "terms": [
   "resistivity",
   "cross-sectional area",
   "micrometer",
   "Ω m",
   "contact resistance"
  ],
  "examiner": [
   "resistivity is a property of the material",
   "measure the diameter at several points and find a mean",
   "gradient of R against l is ρ/A",
   "keep the current low to avoid heating"
  ],
  "mistake": "Confusing resistance with resistivity, giving the unit as Ω or Ω m⁻¹, or using the diameter in πr².",
  "questions": [
   {
    "q": "A copper wire has length 15 m and resistance 0.40 Ω. The resistivity of copper is 1.7 × 10⁻⁸ Ω m. Calculate the diameter of the wire.",
    "marks": 3,
    "ms": [
     "A = ρl/R (= 6.4 × 10⁻⁷ m²) (1)",
     "Use of A = πd²/4 or πr² (1)",
     "d = 9.0 × 10⁻⁴ m (0.90 mm) (1)"
    ],
    "kind": "calc",
    "ans": "9.0 × 10⁻⁴ m (0.90 mm)",
    "check": {
     "v": [
      0.000900939
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "A = ρl/R = 1.7 × 10⁻⁸ × 15 ÷ 0.40 = 6.375 × 10⁻⁷ m².",
     "\\(r = \\sqrt{A/\\pi} = 4.50 \\times 10^{-4}\\) m.",
     "d = 2r = 9.0 × 10⁻⁴ m (0.90 mm)."
    ]
   },
   {
    "q": "In core practical 7 a student plots R against l. The gradient is 15.6 Ω m⁻¹ and the wire's cross-sectional area is 7.1 × 10⁻⁸ m². Calculate the resistivity.",
    "marks": 2,
    "ms": [
     "ρ = gradient × A (1)",
     "ρ = 1.1 × 10⁻⁶ Ω m (1)"
    ],
    "kind": "calc",
    "ans": "1.1 × 10⁻⁶ Ω m",
    "check": {
     "v": [
      1.1076e-06
     ],
     "unit": "Ω m",
     "sf": 2
    },
    "worked": [
     "R = (ρ/A) l, so the gradient is ρ/A.",
     "ρ = 15.6 × 7.1 × 10⁻⁸ = 1.1 × 10⁻⁶ Ω m."
    ]
   },
   {
    "q": "A wire is stretched to twice its length without changing its volume. Explain what happens to its resistance.",
    "marks": 3,
    "ms": [
     "Volume constant, so the area halves (1)",
     "R = ρl/A: l doubles and A halves (1)",
     "R becomes 4 times bigger (1)"
    ],
    "kind": "explain",
    "ans": "It increases by a factor of 4.",
    "worked": [
     "Volume = A × l stays constant, so doubling l halves A.",
     "R = ρl/A: doubling l doubles R, and halving A doubles it again.",
     "So R becomes 4 times larger (R ∝ l² at constant volume)."
    ]
   }
  ]
 },
 "ph-elec.5": {
  "title": "Charge carriers: I = nqvA",
  "spec": "73",
  "notes": [
   "The current in a conductor is \\(I = nqvA\\): n is the number of charge carriers per unit volume (m⁻³), q the charge on each carrier, v their average drift velocity and A the cross-sectional area.",
   "Metals have a very large n (about 10²⁸ to 10²⁹ m⁻³), so the drift velocity is tiny (fractions of a mm per second) even for large currents.",
   "Semiconductors have far fewer charge carriers (much smaller n), so they have a much higher resistivity. Insulators have almost none.",
   "In a semiconductor, warming or illuminating it releases more charge carriers, so n increases and the resistance falls.",
   "In series, the same current flows through a thin and a thick section of wire; the drift velocity is larger in the thinner section (smaller A)."
  ],
  "examples": [
   {
    "q": "A copper wire of area 1.0 × 10⁻⁶ m² carries 2.0 A. For copper n = 8.5 × 10²⁸ m⁻³. Find the drift velocity.",
    "steps": [
     "\\(v = \\dfrac{I}{nqA} = \\dfrac{2.0}{8.5 \\times 10^{28} \\times 1.60 \\times 10^{-19} \\times 1.0 \\times 10^{-6}}\\).",
     "v = 1.5 × 10⁻⁴ m s⁻¹."
    ]
   }
  ],
  "terms": [
   "drift velocity",
   "charge carrier",
   "number density",
   "semiconductor",
   "conductor"
  ],
  "examiner": [
   "number of charge carriers per unit volume",
   "semiconductors have a much smaller n",
   "drift velocity is larger in the thinner wire",
   "the current is the same in series"
  ],
  "mistake": "Explaining the range of resistivities using n alone without saying that, for the same current, fewer carriers must drift faster (or linking n and drift velocity in an unclear way).",
  "questions": [
   {
    "q": "A semiconductor strip has a cross-section of 2.0 mm × 0.50 mm and carries a current of 4.0 mA. The number of charge carriers per m³ is 1.2 × 10²² and each carries 1.60 × 10⁻¹⁹ C. Calculate the drift velocity.",
    "marks": 3,
    "ms": [
     "A = 1.0 × 10⁻⁶ m² (1)",
     "Use of v = I/(nqA) (1)",
     "v = 2.1 m s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "2.1 m s⁻¹",
    "check": {
     "v": [
      2.08333
     ],
     "unit": "m s^-1",
     "sf": 2
    },
    "worked": [
     "A = 2.0 × 10⁻³ × 0.50 × 10⁻³ = 1.0 × 10⁻⁶ m².",
     "\\(v = \\dfrac{4.0 \\times 10^{-3}}{1.2 \\times 10^{22} \\times 1.60 \\times 10^{-19} \\times 1.0 \\times 10^{-6}}\\).",
     "v = 2.1 m s⁻¹, far faster than in a metal."
    ]
   },
   {
    "q": "A thick and a thin copper wire are joined in series. Explain in which wire the drift velocity is greater.",
    "marks": 2,
    "ms": [
     "The current is the same in both (series), and n and q are the same (copper) (1)",
     "v = I/(nqA), so v is greater in the thinner wire (smaller A) (1)"
    ],
    "kind": "explain",
    "ans": "The thinner wire: same I, n and q, so v ∝ 1/A.",
    "worked": [
     "In series the current is the same through both wires, and both are copper, so n and q are the same.",
     "v = I/(nqA), so a smaller cross-sectional area means a larger drift velocity."
    ]
   }
  ]
 },
 "ph-elec.6": {
  "title": "Potential dividers and sensors",
  "spec": "74, 75, 76",
  "notes": [
   "Along a uniform wire carrying a current, the potential falls steadily (linearly) with distance, so the p.d. between two points is proportional to the length between them.",
   "A potential divider shares the supply p.d. between resistors in series in the ratio of their resistances: \\(V_{out} = \\dfrac{R_2}{R_1 + R_2}V_{in}\\), where V_out is taken across R₂.",
   "The larger resistor gets the larger share of the p.d.",
   "Replace one resistor with a thermistor or an LDR to make a sensor. For an LDR: more light, lower resistance, smaller share of the p.d. For an NTC thermistor: hotter, lower resistance, smaller share.",
   "A variable resistor (or a potentiometer) used as a potential divider gives an output that can be varied smoothly from 0 to the full supply p.d.",
   "Connecting a load (such as a voltmeter of finite resistance) in parallel with part of the divider lowers that part's resistance, and so its share of the p.d."
  ],
  "examples": [
   {
    "q": "A 9.0 V supply is connected across a 2.0 kΩ resistor in series with a 1.0 kΩ resistor. Find the p.d. across the 1.0 kΩ resistor.",
    "steps": [
     "\\(V_{out} = \\dfrac{1.0}{2.0 + 1.0} \\times 9.0 = 3.0\\) V."
    ]
   }
  ],
  "terms": [
   "potential divider",
   "potentiometer",
   "thermistor",
   "light-dependent resistor",
   "share of the p.d."
  ],
  "examiner": [
   "the p.d. is shared in the ratio of the resistances",
   "the resistance of the LDR decreases so its share of the p.d. decreases",
   "a greater share of the p.d.",
   "the current is the same through both resistors"
  ],
  "mistake": "Saying only that 'the voltmeter reading increases' without explaining it in terms of the change in resistance and the share of the p.d. Examiners also expect the fixed resistor to be mentioned.",
  "questions": [
   {
    "q": "An NTC thermistor and a 4.7 kΩ resistor form a potential divider across a 5.0 V supply. At 20 °C the thermistor's resistance is 10 kΩ. Calculate the p.d. across the fixed resistor.",
    "marks": 2,
    "ms": [
     "V = 4.7/(4.7 + 10) × 5.0 (1)",
     "V = 1.6 V (1)"
    ],
    "kind": "calc",
    "ans": "1.6 V",
    "check": {
     "v": [
      1.59864
     ],
     "unit": "V",
     "sf": 2
    },
    "worked": [
     "\\(V = \\dfrac{4.7}{4.7 + 10} \\times 5.0 = 1.60\\) V."
    ]
   },
   {
    "q": "The thermistor is warmed. Explain what happens to the p.d. across the fixed resistor.",
    "marks": 3,
    "ms": [
     "The thermistor's resistance decreases (1)",
     "Its share of the total resistance (and of the p.d.) decreases / the current increases (1)",
     "So the p.d. across the fixed resistor increases (1)"
    ],
    "kind": "explain",
    "ans": "It increases, because the thermistor's resistance falls and so does its share of the p.d.",
    "worked": [
     "Warming an NTC thermistor lowers its resistance.",
     "The supply p.d. is shared in the ratio of the resistances, so the thermistor's share falls.",
     "The p.d. across the fixed resistor = 5.0 V − thermistor p.d., so it rises (equivalently, the current rises and V = IR rises)."
    ]
   }
  ]
 },
 "ph-elec.7": {
  "title": "E.m.f., internal resistance and core practical 8",
  "spec": "77, 78",
  "notes": [
   "The e.m.f. ε of a source is the energy transferred to electrical energy per unit charge passing through it (J C⁻¹ = V). The terminal p.d. is the energy per unit charge delivered to the external circuit.",
   "Real sources have internal resistance r. Some energy is dissipated inside the source: \\(\\varepsilon = I(R + r)\\), or \\(V = \\varepsilon - Ir\\), where V is the terminal p.d.",
   "The 'lost volts' Ir rise as the current rises, so the terminal p.d. falls when more current is drawn. The internal resistance also heats the battery.",
   "Core practical 8: connect the cell to a variable resistor with an ammeter in series and a voltmeter across the cell's terminals. Record V and I for a range of resistances, keeping the current small and switching off between readings so the cell doesn't heat up.",
   "Plot V against I: a straight line. The y-intercept is the e.m.f. and the gradient is −r."
  ],
  "examples": [
   {
    "q": "A cell of e.m.f. 1.5 V and internal resistance 0.50 Ω is connected to a 2.5 Ω resistor. Find the current and the terminal p.d.",
    "steps": [
     "I = ε/(R + r) = 1.5 ÷ 3.0 = 0.50 A.",
     "V = ε − Ir = 1.5 − 0.50 × 0.50 = 1.25 V."
    ]
   }
  ],
  "terms": [
   "e.m.f.",
   "internal resistance",
   "terminal potential difference",
   "lost volts"
  ],
  "examiner": [
   "e.m.f. is the energy transferred per unit charge from chemical to electrical",
   "some energy is dissipated in the internal resistance",
   "intercept on the V axis is the e.m.f.",
   "gradient = −r"
  ],
  "mistake": "Defining e.m.f. in terms of 'voltage', confusing the e.m.f. with the terminal p.d., or claiming the e.m.f. falls when more current is drawn.",
  "questions": [
   {
    "q": "A battery of e.m.f. 9.0 V gives a terminal p.d. of 7.8 V when it supplies a current of 0.60 A. Calculate its internal resistance.",
    "marks": 2,
    "ms": [
     "Lost volts = 9.0 − 7.8 = 1.2 V (1)",
     "r = 2.0 Ω (1)"
    ],
    "kind": "calc",
    "ans": "2.0 Ω",
    "check": {
     "v": [
      2.0
     ],
     "unit": "Ω",
     "sf": 2
    },
    "worked": [
     "Lost volts = ε − V = 9.0 − 7.8 = 1.2 V.",
     "r = 1.2 ÷ 0.60 = 2.0 Ω."
    ]
   },
   {
    "q": "In core practical 8 a student's graph of V against I has an intercept of 1.58 V and passes through (0.80 A, 1.10 V). Determine the e.m.f. and internal resistance of the cell.",
    "marks": 3,
    "ms": [
     "e.m.f. = intercept = 1.58 V (1)",
     "gradient = (1.10 − 1.58) ÷ 0.80 (1)",
     "r = 0.60 Ω (1)"
    ],
    "kind": "calc",
    "ans": "e.m.f. = 1.58 V, r = 0.60 Ω",
    "check": {
     "v": [
      1.58,
      0.6
     ],
     "unit": "",
     "hint": "e.m.f. and r, e.g. 1.50 V, 0.40 Ω",
     "anyUnit": true
    },
    "worked": [
     "V = ε − Ir, so the intercept (I = 0) is ε = 1.58 V.",
     "Gradient = (1.10 − 1.58) ÷ (0.80 − 0) = −0.60 Ω.",
     "r = −gradient = 0.60 Ω."
    ]
   },
   {
    "q": "Explain why the brightness of a car's headlamps dips when the starter motor is switched on.",
    "marks": 3,
    "ms": [
     "The starter motor draws a very large current from the battery (1)",
     "So the p.d. across the internal resistance (lost volts, Ir) is large (1)",
     "The terminal p.d. falls, so the p.d. across the lamps and their power fall (1)"
    ],
    "kind": "explain",
    "ans": "The huge current increases the lost volts, so the terminal p.d. across the lamps drops.",
    "worked": [
     "The starter motor needs a very large current.",
     "The lost volts Ir across the battery's internal resistance become large.",
     "The terminal p.d. V = ε − Ir falls, so the lamps, in parallel with the motor, get a smaller p.d. and dim."
    ]
   }
  ]
 },
 "ph-elec.8": {
  "title": "Resistance, temperature and light",
  "spec": "79, 80",
  "notes": [
   "Metals: the number of charge carriers stays (almost) the same as temperature rises. The lattice ions vibrate with larger amplitude, so the electrons collide with them more often, their drift velocity falls for a given p.d., and the resistance increases.",
   "NTC thermistors (semiconductors): as temperature rises, more electrons gain enough energy to become free charge carriers, so n increases a lot. This outweighs the extra lattice vibration, so the resistance decreases.",
   "LDRs: photons absorbed by the semiconductor release more charge carriers (n increases), so the resistance decreases as light intensity increases.",
   "Use I = nqvA in explanations: say which quantity changes (n or v) and why."
  ],
  "examples": [
   {
    "q": "Why does the resistance of a copper wire increase when it is heated?",
    "steps": [
     "Heating makes the lattice ions vibrate more.",
     "Electrons collide with the ions more often, so their drift velocity (for a given p.d.) falls.",
     "n is unchanged, so from I = nqvA the current falls: the resistance has increased."
    ]
   }
  ],
  "terms": [
   "lattice vibrations",
   "charge carriers",
   "NTC thermistor",
   "LDR",
   "number density",
   "drift velocity"
  ],
  "examiner": [
   "ions vibrate with greater amplitude",
   "more frequent collisions between electrons and ions",
   "more charge carriers are released",
   "the increase in n outweighs the increase in lattice vibrations"
  ],
  "mistake": "Describing a thermistor when the question is about a metal (so the answer is backwards), or saying 'more electrons' for a metal.",
  "questions": [
   {
    "q": "Explain why the resistance of an NTC thermistor decreases as its temperature increases.",
    "marks": 3,
    "ms": [
     "More (conduction) electrons are released / the number of charge carriers per unit volume increases (1)",
     "Lattice vibrations also increase, but the effect of more charge carriers is greater (1)",
     "From I = nqvA, more current flows for the same p.d., so R decreases (1)"
    ],
    "kind": "explain",
    "ans": "Many more charge carriers are released, which outweighs the extra lattice vibrations, so more current flows for the same p.d.",
    "worked": [
     "As the semiconductor warms, more electrons gain enough energy to become free charge carriers: n rises sharply.",
     "The ions do vibrate more, which on its own would raise R, but the rise in n has the bigger effect.",
     "From I = nqvA, more current flows for a given p.d., so the resistance falls."
    ]
   },
   {
    "q": "Explain why the resistance of an LDR decreases when the light intensity increases.",
    "marks": 2,
    "ms": [
     "More photons are absorbed, releasing more (conduction) electrons / charge carriers (1)",
     "n increases so the current for a given p.d. increases (I = nqvA) and R falls (1)"
    ],
    "kind": "explain",
    "ans": "More photons free more charge carriers, so n and the current rise for the same p.d.",
    "worked": [
     "Brighter light means more photons per second are absorbed by the semiconductor.",
     "Each can free an electron, so the number of charge carriers per unit volume rises.",
     "From I = nqvA, the current for a given p.d. rises, so the resistance falls."
    ]
   }
  ]
 }
});
window.MCQ_PHYS = window.MCQ_PHYS || {};
Object.assign(MCQ_PHYS, {
 "ph-wave.0": [
  "A wave has a period of 0.020 s and a wavelength of 3.0 m. What is its speed?",
  [
   "150 m s⁻¹",
   "0.060 m s⁻¹",
   "6.7 × 10⁻³ m s⁻¹",
   "50 m s⁻¹"
  ],
  0,
  "f = 1/T = 1/0.020 = 50 Hz, then v = fλ = 50 × 3.0 = 150 m s⁻¹. 50 m s⁻¹ is the frequency, not the speed."
 ],
 "ph-wave.1": [
  "An oscilloscope trace shows one cycle across 4.0 divisions at 2 ms/div. What is the frequency?",
  [
   "125 Hz",
   "250 Hz",
   "8.0 Hz",
   "500 Hz"
  ],
  0,
  "T = 4.0 × 2 ms = 8.0 ms, so f = 1/0.0080 = 125 Hz."
 ],
 "ph-wave.2": [
  "Two coherent sources are in phase. At a point the path difference is 1.5λ. What is observed?",
  [
   "Destructive interference",
   "Constructive interference",
   "No interference",
   "A maximum of double amplitude"
  ],
  0,
  "1.5λ = (1 + ½)λ, so the waves arrive half a cycle out of step (antiphase) and cancel."
 ],
 "ph-wave.3": [
  "What is the distance between two adjacent nodes on a standing wave of wavelength λ?",
  [
   "λ/2",
   "λ",
   "λ/4",
   "2λ"
  ],
  0,
  "Nodes are half a wavelength apart. A node and the next antinode are λ/4 apart."
 ],
 "ph-wave.4": [
  "A point source of light is moved from 1.0 m to 2.0 m from a detector. The intensity at the detector...",
  [
   "falls to a quarter",
   "halves",
   "stays the same",
   "doubles"
  ],
  0,
  "I = P/4πr², so doubling r divides the intensity by 2² = 4."
 ],
 "ph-wave.5": [
  "What is the critical angle for a material of refractive index 2.0 surrounded by air?",
  [
   "30°",
   "60°",
   "27°",
   "45°"
  ],
  0,
  "sin C = 1/n = 1/2.0 = 0.50, so C = 30°. 60° would be the angle the ray makes with the surface, not the normal."
 ],
 "ph-wave.6": [
  "Why can sound waves not be polarised?",
  [
   "They are longitudinal",
   "They are too slow",
   "Their wavelength is too long",
   "They need a medium"
  ],
  0,
  "Polarisation restricts oscillations to one plane perpendicular to the direction of travel. Sound oscillates along its direction of travel, so there is nothing to restrict."
 ],
 "ph-wave.7": [
  "A grating has 600 lines per mm. What is the slit spacing d?",
  [
   "1.7 × 10⁻⁶ m",
   "6.0 × 10⁵ m",
   "1.7 × 10⁻³ m",
   "6.0 × 10⁻⁴ m"
  ],
  0,
  "d = 1 ÷ (600 × 1000 lines per metre) = 1.67 × 10⁻⁶ m. 1.7 × 10⁻³ m forgets that the lines are per mm."
 ],
 "ph-wave.8": [
  "The accelerating voltage in an electron diffraction tube is increased. What happens to the rings?",
  [
   "They get smaller, because the electrons' wavelength decreases",
   "They get larger, because the electrons' wavelength increases",
   "They are unchanged, because the graphite is the same",
   "They disappear, because the electrons are too fast to diffract"
  ],
  0,
  "More voltage means more speed and momentum, so λ = h/p is shorter and the electrons diffract through smaller angles."
 ],
 "ph-wave.9": [
  "A radar pulse returns after 2.0 × 10⁻⁴ s. How far away is the aircraft? (c = 3.0 × 10⁸ m s⁻¹)",
  [
   "30 km",
   "60 km",
   "15 km",
   "3.0 km"
  ],
  0,
  "d = ct/2 = 3.0 × 10⁸ × 2.0 × 10⁻⁴ ÷ 2 = 3.0 × 10⁴ m = 30 km. 60 km forgets the return trip."
 ],
 "ph-wave.10": [
  "What is 1 eV in joules?",
  [
   "1.60 × 10⁻¹⁹ J",
   "6.63 × 10⁻³⁴ J",
   "9.11 × 10⁻³¹ J",
   "1.60 × 10¹⁹ J"
  ],
  0,
  "1 eV is the energy gained by an electron (charge 1.60 × 10⁻¹⁹ C) moving through 1 V: W = QV = 1.60 × 10⁻¹⁹ J."
 ],
 "ph-wave.11": [
  "Light above the threshold frequency is made more intense. What happens?",
  [
   "More photoelectrons are emitted per second, with the same maximum kinetic energy",
   "The photoelectrons have more kinetic energy",
   "The work function decreases",
   "The threshold frequency increases"
  ],
  0,
  "More intense light means more photons per second, so more electrons per second. Each photon's energy hf is unchanged, so the maximum kinetic energy is unchanged."
 ],
 "ph-wave.12": [
  "An atom's energy levels are −13.6, −3.4 and −1.5 eV. How many different photon energies can be emitted by transitions between them?",
  [
   "3",
   "2",
   "4",
   "6"
  ],
  0,
  "The possible drops are −1.5→−3.4, −1.5→−13.6 and −3.4→−13.6: three different energies, so three lines."
 ],
 "ph-elec.0": [
  "2.0 C of charge passes a point in 4.0 s. What is the current?",
  [
   "0.50 A",
   "8.0 A",
   "2.0 A",
   "0.25 A"
  ],
  0,
  "I = Q/t = 2.0 ÷ 4.0 = 0.50 A. 8.0 A comes from multiplying instead of dividing."
 ],
 "ph-elec.1": [
  "Which component's resistance increases as the current through it increases?",
  [
   "A filament lamp",
   "An NTC thermistor",
   "An ohmic resistor at constant temperature",
   "A light-dependent resistor in constant light"
  ],
  0,
  "The lamp's filament heats up as current increases, and its resistance rises. A thermistor's resistance falls as it warms."
 ],
 "ph-elec.2": [
  "A 6 Ω and a 3 Ω resistor are connected in parallel. What is their combined resistance?",
  [
   "2 Ω",
   "9 Ω",
   "4.5 Ω",
   "0.5 Ω"
  ],
  0,
  "1/R = 1/6 + 1/3 = 3/6, so R = 2 Ω. 0.5 Ω is 1/R before inverting."
 ],
 "ph-elec.3": [
  "A 4.0 Ω resistor carries a current of 3.0 A. What power is dissipated?",
  [
   "36 W",
   "12 W",
   "48 W",
   "0.75 W"
  ],
  0,
  "P = I²R = 3.0² × 4.0 = 36 W. 12 W would be I × R, which is the p.d., not the power."
 ],
 "ph-elec.4": [
  "What is the unit of resistivity?",
  [
   "Ω m",
   "Ω",
   "Ω m⁻¹",
   "Ω m²"
  ],
  0,
  "ρ = RA/l, so the unit is Ω × m² ÷ m = Ω m. Resistance alone is measured in Ω."
 ],
 "ph-elec.5": [
  "Why does a semiconductor have a much higher resistivity than a metal?",
  [
   "It has far fewer charge carriers per unit volume",
   "Its electrons carry less charge",
   "Its drift velocity is smaller",
   "Its atoms are further apart"
  ],
  0,
  "I = nqvA: with a far smaller n, a semiconductor passes much less current for the same conditions, so its resistivity is much higher."
 ],
 "ph-elec.6": [
  "A potential divider has resistors of 3 kΩ (top) and 1 kΩ (bottom) across 8 V. What is the p.d. across the bottom resistor?",
  [
   "2 V",
   "6 V",
   "4 V",
   "2.7 V"
  ],
  0,
  "V = 1/(3 + 1) × 8 = 2 V. The larger 3 kΩ resistor takes the larger share, 6 V."
 ],
 "ph-elec.7": [
  "On a graph of terminal p.d. (y) against current (x) for a cell, what does the y-intercept give?",
  [
   "The e.m.f.",
   "The internal resistance",
   "The short-circuit current",
   "The external resistance"
  ],
  0,
  "V = ε − Ir. When I = 0, V = ε, so the intercept on the V axis is the e.m.f. The gradient is −r."
 ],
 "ph-elec.8": [
  "A metal wire is heated. What happens inside it?",
  [
   "The ions vibrate more, electrons collide more often and the resistance rises",
   "More free electrons are released and the resistance falls",
   "The electrons' charge increases",
   "The number of free electrons falls sharply"
  ],
  0,
  "In a metal n is almost constant. Greater lattice vibration makes collisions more frequent, reducing the drift velocity for a given p.d., so R rises."
 ]
});
