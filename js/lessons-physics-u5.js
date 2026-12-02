/* LESSONS: Physics Unit 5 (WPH15, Thermodynamics, Radiation, Oscillations and Cosmology). Written for this app, mapped to the
   2018 Pearson IAL specification (statement numbers in each lesson's spec field); every numerical answer is recomputed when the
   file is built. Not copied from Pearson papers. */
Object.assign(LESSONS, {
 "ph-therm.0": {
  "title": "Specific heat capacity, latent heat and core practical 13",
  "spec": "125, 127",
  "notes": [
   "Specific heat capacity c: the energy needed to raise the temperature of 1 kg of a substance by 1 K. \\(\\Delta E = mc\\Delta\\theta\\), unit of c: J kg⁻¹ K⁻¹.",
   "Specific latent heat L: the energy needed to change the state of 1 kg of a substance without a change of temperature. \\(\\Delta E = L\\Delta m\\), unit J kg⁻¹. Fusion is melting; vaporisation is boiling.",
   "During a change of state the temperature stays constant: the energy supplied breaks bonds (increases potential energy), not the kinetic energy of the molecules.",
   "Multi-stage problems (e.g. ice at −10 °C to steam): add the energies for each stage, warming each phase with its own c and using L at each change of state. A temperature change in °C is the same as in K.",
   "Core practical 13 (latent heat): use an immersion heater (measure its power with a joulemeter, or V and I and time) to boil water in a beaker on a balance, or to melt ice in a funnel. Measure the mass boiled away or melted in a measured time. Use a control funnel with no heater to correct for ice melting from the room's heat.",
   "Energy balance (method of mixtures): energy lost by the hot object = energy gained by the cold one, assuming no heat is lost to the surroundings."
  ],
  "examples": [
   {
    "q": "How much energy is needed to turn 0.20 kg of ice at 0 °C into water at 30 °C? (L_f = 3.34 × 10⁵ J kg⁻¹, c_water = 4180 J kg⁻¹ K⁻¹)",
    "steps": [
     "Melting: 0.20 × 3.34 × 10⁵ = 66 800 J.",
     "Warming: 0.20 × 4180 × 30 = 25 080 J.",
     "Total = 91 880 J, about 9.2 × 10⁴ J."
    ]
   }
  ],
  "terms": [
   "specific heat capacity",
   "specific latent heat",
   "fusion",
   "vaporisation",
   "change of state",
   "internal energy"
  ],
  "examiner": [
   "energy to raise the temperature of 1 kg by 1 K",
   "energy to change the state of 1 kg without a change in temperature",
   "the energy breaks bonds / increases the potential energy",
   "energy lost by the hot object = energy gained by the cold object"
  ],
  "mistake": "Using only one equation when both c and L are needed, adding 273 to a temperature change, mixing up c and L, or forgetting to convert grams to kilograms.",
  "questions": [
   {
    "q": "A 2.0 kW kettle contains 0.80 kg of water at 100 °C. Calculate the mass of water boiled away in 2.0 minutes. (L_v = 2.26 × 10⁶ J kg⁻¹)",
    "marks": 3,
    "ms": [
     "E = Pt = 2000 × 120 (= 2.4 × 10⁵ J) (1)",
     "Δm = E/L (1)",
     "Δm = 0.11 kg (1)"
    ],
    "kind": "calc",
    "ans": "0.11 kg",
    "check": {
     "v": [
      0.106195
     ],
     "unit": "kg",
     "sf": 2
    },
    "worked": [
     "E = Pt = 2000 × 120 = 2.4 × 10⁵ J.",
     "Δm = E/L = 2.4 × 10⁵ ÷ 2.26 × 10⁶ = 0.106 kg, about 0.11 kg (assuming no energy loss)."
    ]
   },
   {
    "q": "A 0.50 kg block of aluminium at 90 °C is placed in 0.30 kg of water at 20 °C in an insulated container. Calculate the final temperature. (c_Al = 900 J kg⁻¹ K⁻¹, c_water = 4180 J kg⁻¹ K⁻¹)",
    "marks": 4,
    "ms": [
     "Energy lost by aluminium = 0.50 × 900 × (90 − T) (1)",
     "Energy gained by water = 0.30 × 4180 × (T − 20) (1)",
     "Equated (1)",
     "T = 38 °C (1)"
    ],
    "kind": "calc",
    "ans": "38 °C",
    "check": {
     "v": [
      38.4859
     ],
     "unit": "°C",
     "sf": 2
    },
    "worked": [
     "Energy lost by the aluminium = 450(90 − T).",
     "Energy gained by the water = 1254(T − 20).",
     "450(90 − T) = 1254(T − 20), so 40 500 + 25 080 = 1704T.",
     "T = 65 580 ÷ 1704 = 38.5 °C, about 38 °C."
    ]
   },
   {
    "q": "Explain why the temperature of water stays at 100 °C while it boils, even though energy is being supplied.",
    "marks": 2,
    "ms": [
     "The energy is used to break the bonds between molecules / increase their potential energy (1)",
     "The mean kinetic energy of the molecules doesn't change, so the temperature is constant (1)"
    ],
    "kind": "explain",
    "ans": "The energy goes into breaking intermolecular bonds (potential energy), not into kinetic energy, so the temperature stays the same.",
    "worked": [
     "During boiling the energy supplied separates the molecules, increasing their potential energy.",
     "The mean kinetic energy of the molecules, which is what temperature measures, stays the same, so the temperature is constant."
    ]
   }
  ]
 },
 "ph-therm.1": {
  "title": "Core practical 12: calibrating a thermistor as a thermostat",
  "spec": "126",
  "notes": [
   "A thermostat switches heating on or off at a set temperature. An NTC thermistor in a potential divider gives an output p.d. that changes with temperature.",
   "Calibration: put the thermistor in a water bath (a beaker of water) with a thermometer. Heat the water (or add ice) through a range, for example 0 °C to 100 °C, stirring, and record the output p.d. (or the thermistor's resistance with an ohmmeter) at regular temperatures. Plot the calibration graph.",
   "Wait for the thermistor to reach the water's temperature before each reading; keep the thermometer bulb next to the thermistor; read at eye level.",
   "Use the graph to choose the fixed resistor value (or the setting of a variable resistor) that gives the switching p.d. at the required temperature.",
   "The output is taken across the fixed resistor if it should rise with temperature (NTC resistance falls as it warms), or across the thermistor if it should fall."
  ],
  "examples": [
   {
    "q": "An NTC thermistor and a fixed resistor are in series across 6.0 V. The output is across the fixed resistor. How does it change as the room warms?",
    "steps": [
     "The thermistor's resistance falls as it warms.",
     "It takes a smaller share of the 6.0 V, so the p.d. across the fixed resistor rises."
    ]
   }
  ],
  "terms": [
   "calibration",
   "thermostat",
   "NTC thermistor",
   "water bath",
   "potential divider",
   "calibration graph"
  ],
  "examiner": [
   "use a water bath and a thermometer to vary and measure the temperature",
   "stir the water and wait for the thermistor to reach the same temperature",
   "plot a calibration graph of p.d. against temperature",
   "the output p.d. is taken across the fixed resistor"
  ],
  "mistake": "Giving a vague method that doesn't say how the temperature is measured or varied, or adding unnecessary components to the circuit.",
  "questions": [
   {
    "q": "Describe how to produce a calibration graph for a thermistor using an ohmmeter.",
    "marks": 4,
    "ms": [
     "Thermistor in a water bath with a thermometer (1)",
     "Vary the temperature (heat, or ice) over a wide range, stirring the water (1)",
     "Wait until the reading is steady, then record resistance and temperature (1)",
     "Plot resistance against temperature (1)"
    ],
    "kind": "practical",
    "ans": "Heat the thermistor in a stirred water bath with a thermometer, record R at many temperatures once steady, and plot R against θ.",
    "worked": [
     "Place the thermistor (in a waterproof sleeve) in a beaker of water with a thermometer beside it; connect it to an ohmmeter.",
     "Start with iced water and heat it gradually to boiling, stirring all the time.",
     "At regular temperature intervals, wait until the ohmmeter reading is steady, then record R and θ.",
     "Plot a graph of R against θ: this is the calibration curve."
    ]
   },
   {
    "q": "A thermistor has a resistance of 2.2 kΩ at 30 °C. It is in series with a fixed resistor across a 5.0 V supply. The heating must switch off when the p.d. across the fixed resistor reaches 3.0 V. Calculate the fixed resistance needed.",
    "marks": 3,
    "ms": [
     "P.d. across thermistor = 2.0 V (1)",
     "Ratio R/2.2 kΩ = 3.0/2.0 (same current) (1)",
     "R = 3.3 kΩ (1)"
    ],
    "kind": "calc",
    "ans": "3.3 kΩ",
    "check": {
     "v": [
      3300.0
     ],
     "unit": "Ω",
     "sf": 2
    },
    "worked": [
     "At 30 °C, the thermistor has 5.0 − 3.0 = 2.0 V across it.",
     "Same current through both, so the resistances are in the ratio of the p.d.s: R/2.2 = 3.0/2.0.",
     "R = 3.3 kΩ."
    ]
   }
  ]
 },
 "ph-therm.2": {
  "title": "Internal energy, temperature and absolute zero",
  "spec": "128, 129",
  "notes": [
   "The internal energy of a body is the sum of the random kinetic energies and potential energies of all its molecules. The energies are randomly distributed among the molecules.",
   "Heating a substance (without changing state) increases the molecules' mean kinetic energy, so its temperature rises. During a change of state the potential energy increases instead.",
   "Absolute zero (0 K, −273 °C) is the temperature at which molecules have the minimum possible kinetic energy. Nothing can be colder.",
   "Kelvin temperature T/K = θ/°C + 273. A change of 1 K is the same as a change of 1 °C.",
   "The mean kinetic energy of the molecules of a gas is proportional to its absolute (kelvin) temperature: double the kelvin temperature, double the mean kinetic energy.",
   "Energy flows by heating from a hotter body to a colder one. Ice in a cool box keeps food cold by absorbing energy from it, not by 'giving out cold'."
  ],
  "examples": [
   {
    "q": "A gas is heated from 27 °C to 327 °C. By what factor does the mean kinetic energy of its molecules increase?",
    "steps": [
     "T₁ = 300 K and T₂ = 600 K.",
     "Mean KE ∝ T, so it doubles (not × 12)."
    ]
   }
  ],
  "terms": [
   "internal energy",
   "random distribution",
   "absolute zero",
   "kelvin",
   "mean kinetic energy"
  ],
  "examiner": [
   "the sum of the random kinetic and potential energies of the molecules",
   "absolute zero is the temperature at which the molecules have minimum kinetic energy",
   "mean kinetic energy is proportional to the absolute temperature",
   "convert °C to K by adding 273"
  ],
  "mistake": "Using °C instead of kelvin in proportional reasoning, or believing ice 'supplies cold' instead of absorbing energy.",
  "questions": [
   {
    "q": "Explain what is meant by the internal energy of a gas.",
    "marks": 2,
    "ms": [
     "The sum of the kinetic and potential energies of the molecules (1)",
     "which are randomly distributed among the molecules (1)"
    ],
    "kind": "recall",
    "ans": "The total of the randomly distributed kinetic and potential energies of all its molecules.",
    "worked": [
     "Internal energy is the total of the kinetic energy and the potential energy of all the molecules.",
     "These energies are randomly distributed among the molecules. (For an ideal gas the potential energy is zero.)"
    ]
   },
   {
    "q": "The temperature of a sample of helium falls from 100 °C to 0 °C. Calculate the ratio of the new mean molecular kinetic energy to the original.",
    "marks": 2,
    "ms": [
     "Temperatures in K: 373 K and 273 K (1)",
     "Ratio = 273/373 = 0.73 (1)"
    ],
    "kind": "calc",
    "ans": "0.73",
    "check": {
     "v": [
      0.731903
     ],
     "unit": "",
     "sf": 2
    },
    "worked": [
     "Mean KE ∝ T in kelvin: 373 K and 273 K.",
     "Ratio = 273 ÷ 373 = 0.73."
    ]
   }
  ]
 },
 "ph-therm.3": {
  "title": "The ideal gas equation and core practical 14",
  "spec": "130, 131",
  "notes": [
   "The ideal gas equation: \\(pV = NkT\\), where N is the number of molecules, k = 1.38 × 10⁻²³ J K⁻¹ (Boltzmann constant) and T is in kelvin.",
   "For a fixed mass of gas: \\(\\dfrac{p_1V_1}{T_1} = \\dfrac{p_2V_2}{T_2}\\). Boyle's law (constant T): pV = constant. Constant volume: p ∝ T. Constant pressure: V ∝ T.",
   "Number of molecules N = number of moles × Avogadro constant (6.02 × 10²³ mol⁻¹), or N = total mass ÷ mass of one molecule.",
   "Always use absolute pressure and temperature in kelvin. Underwater, pressure = atmospheric pressure + pressure of the water (ρgh).",
   "Core practical 14 (Boyle's law): trap air in a sealed tube attached to a pressure gauge and pump (or a syringe connected to a pressure sensor). Change the pressure in steps, wait for the temperature to return to room temperature, and read the volume. Plot p against 1/V: a straight line through the origin shows p ∝ 1/V.",
   "Safety and accuracy: wear goggles with pressurised apparatus, change the pressure slowly, and read the oil level at eye level."
  ],
  "examples": [
   {
    "q": "A 0.025 m³ gas cylinder holds gas at 2.0 × 10⁶ Pa and 20 °C. How many molecules does it contain?",
    "steps": [
     "\\(N = \\dfrac{pV}{kT} = \\dfrac{2.0 \\times 10^6 \\times 0.025}{1.38 \\times 10^{-23} \\times 293}\\).",
     "N = 1.2 × 10²⁵ molecules."
    ]
   }
  ],
  "terms": [
   "ideal gas",
   "Boltzmann constant",
   "absolute temperature",
   "Boyle's law",
   "pressure",
   "number of molecules"
  ],
  "examiner": [
   "temperature must be in kelvin",
   "pV = NkT",
   "p is inversely proportional to V at constant temperature",
   "plot p against 1/V for a straight line through the origin"
  ],
  "mistake": "Leaving the temperature in °C, using pV = nRT and forgetting N = nN_A, or leaving out atmospheric pressure when finding the pressure at depth.",
  "questions": [
   {
    "q": "A balloon contains 3.0 × 10²³ molecules of helium at 1.0 × 10⁵ Pa and 15 °C. Calculate its volume.",
    "marks": 2,
    "ms": [
     "T = 288 K and V = NkT/p (1)",
     "V = 0.012 m³ (1)"
    ],
    "kind": "calc",
    "ans": "0.012 m³",
    "check": {
     "v": [
      0.0119232
     ],
     "unit": "m^3",
     "sf": 2
    },
    "worked": [
     "T = 15 + 273 = 288 K.",
     "\\(V = \\dfrac{NkT}{p} = \\dfrac{3.0 \\times 10^{23} \\times 1.38 \\times 10^{-23} \\times 288}{1.0 \\times 10^5} = 0.0119\\) m³."
    ]
   },
   {
    "q": "A bubble of gas has a volume of 2.0 cm³ at the bottom of a lake, where the pressure is 3.0 × 10⁵ Pa and the temperature 7 °C. It rises to the surface, where the pressure is 1.0 × 10⁵ Pa and the temperature 17 °C. Calculate its new volume.",
    "marks": 3,
    "ms": [
     "Temperatures 280 K and 290 K (1)",
     "Use of p₁V₁/T₁ = p₂V₂/T₂ (1)",
     "V₂ = 6.2 cm³ (1)"
    ],
    "kind": "calc",
    "ans": "6.2 cm³",
    "check": {
     "v": [
      6.21429
     ],
     "unit": "cm^3",
     "sf": 2
    },
    "worked": [
     "T₁ = 280 K, T₂ = 290 K.",
     "\\(V_2 = V_1 \\times \\dfrac{p_1}{p_2} \\times \\dfrac{T_2}{T_1} = 2.0 \\times \\dfrac{3.0}{1.0} \\times \\dfrac{290}{280}\\).",
     "V₂ = 6.2 cm³."
    ]
   },
   {
    "q": "In core practical 14, explain why the student waits before reading the volume after each change in pressure.",
    "marks": 2,
    "ms": [
     "Compressing the gas does work on it, so its temperature rises (1)",
     "Waiting lets it return to room temperature, so T is constant as Boyle's law requires (1)"
    ],
    "kind": "practical",
    "ans": "So the gas returns to room temperature after being compressed, keeping T constant.",
    "worked": [
     "Pumping in or compressing the gas quickly warms it.",
     "Boyle's law needs a constant temperature, so the student waits for the gas to cool back to room temperature before reading the volume."
    ]
   }
  ]
 },
 "ph-therm.4": {
  "title": "Kinetic theory: ½m⟨c²⟩ = 3/2 kT",
  "spec": "132",
  "notes": [
   "Kinetic theory explains gas pressure: molecules collide with the container walls; each collision changes a molecule's momentum, so the wall exerts a force on it and, by Newton's third law, it exerts a force on the wall. Pressure is the total force per unit area.",
   "Combining \\(pV = \\tfrac{1}{3}Nm\\langle c^2\\rangle\\) with pV = NkT gives \\(\\tfrac{1}{2}m\\langle c^2\\rangle = \\tfrac{3}{2}kT\\): the mean kinetic energy of a molecule depends only on the absolute temperature.",
   "⟨c²⟩ is the mean square speed; its square root is the root mean square (r.m.s.) speed.",
   "At the same temperature, all gases have the same mean molecular kinetic energy, so lighter molecules move faster: c_rms ∝ 1/√m.",
   "Assumptions of an ideal gas: a very large number of molecules moving randomly; negligible molecular volume; elastic collisions; no forces between molecules except during collisions; collision time negligible.",
   "The internal energy of an ideal gas is all kinetic: N × (3/2)kT. Don't confuse (3/2)kT (one molecule) with the internal energy of the whole gas."
  ],
  "examples": [
   {
    "q": "Find the r.m.s. speed of nitrogen molecules (m = 4.65 × 10⁻²⁶ kg) at 300 K.",
    "steps": [
     "\\(\\tfrac{1}{2}m\\langle c^2\\rangle = \\tfrac{3}{2}kT\\), so \\(\\langle c^2\\rangle = \\dfrac{3kT}{m} = \\dfrac{3 \\times 1.38 \\times 10^{-23} \\times 300}{4.65 \\times 10^{-26}} = 2.67 \\times 10^5\\).",
     "c_rms = 517 m s⁻¹."
    ]
   }
  ],
  "terms": [
   "kinetic theory",
   "mean square speed",
   "root mean square speed",
   "Boltzmann constant",
   "ideal gas assumptions"
  ],
  "examiner": [
   "mean kinetic energy of a molecule is proportional to the absolute temperature",
   "the molecules collide elastically with the walls",
   "change in momentum, so a force on the wall",
   "negligible forces between molecules"
  ],
  "mistake": "Treating (3/2)kT as the internal energy of the whole gas rather than the mean kinetic energy of one molecule, or using the Coulomb constant k instead of the Boltzmann constant.",
  "questions": [
   {
    "q": "Calculate the mean kinetic energy of a gas molecule at 500 K.",
    "marks": 2,
    "ms": [
     "Use of ½m⟨c²⟩ = (3/2)kT (1)",
     "1.0 × 10⁻²⁰ J (1)"
    ],
    "kind": "calc",
    "ans": "1.0 × 10⁻²⁰ J",
    "check": {
     "v": [
      1.035e-20
     ],
     "unit": "J",
     "sf": 2
    },
    "worked": [
     "Mean KE = (3/2)kT = 1.5 × 1.38 × 10⁻²³ × 500 = 1.04 × 10⁻²⁰ J."
    ]
   },
   {
    "q": "Hydrogen (m = 3.34 × 10⁻²⁷ kg) and oxygen (m = 5.31 × 10⁻²⁶ kg) are at the same temperature. Calculate the ratio of the r.m.s. speed of hydrogen molecules to that of oxygen molecules.",
    "marks": 2,
    "ms": [
     "Same mean KE, so c_rms ∝ 1/√m (1)",
     "Ratio = √(5.31 × 10⁻²⁶ ÷ 3.34 × 10⁻²⁷) = 4.0 (1)"
    ],
    "kind": "calc",
    "ans": "4.0",
    "check": {
     "v": [
      3.98726
     ],
     "unit": "",
     "sf": 2
    },
    "worked": [
     "Same temperature means the same mean molecular kinetic energy, so m⟨c²⟩ is the same for both.",
     "c_H/c_O = √(m_O/m_H) = √(15.9) = 3.99, about 4.0."
    ]
   },
   {
    "q": "Use kinetic theory to explain why a gas exerts a pressure on its container.",
    "marks": 3,
    "ms": [
     "Molecules collide with the walls and rebound (1)",
     "Their momentum changes, so the wall exerts a force on each molecule (F = Δp/Δt) and by Newton's third law each exerts an equal opposite force on the wall (1)",
     "Many collisions per second give a steady total force; pressure = force ÷ area (1)"
    ],
    "kind": "explain",
    "ans": "Molecules bounce off the walls; each collision changes momentum, so there's a force on the wall; billions of collisions give a steady force per unit area.",
    "worked": [
     "Gas molecules move randomly and collide with the walls, rebounding.",
     "Each collision reverses part of a molecule's momentum, so the wall exerts a force on it; by Newton's third law it exerts an equal and opposite force on the wall.",
     "Huge numbers of collisions every second add up to a steady force, and pressure is that force per unit area."
    ]
   }
  ]
 },
 "ph-nuc.0": {
  "title": "Binding energy, mass deficit and the atomic mass unit",
  "spec": "133, 134",
  "notes": [
   "The mass of a nucleus is less than the total mass of its separate protons and neutrons. The difference is the mass deficit (mass defect) Δm.",
   "The binding energy is the energy needed to separate a nucleus completely into its individual nucleons: \\(\\Delta E = c^2\\Delta m\\). Equivalently it is the energy released when the nucleus forms.",
   "The atomic mass unit: 1 u = 1.66 × 10⁻²⁷ kg (one twelfth of the mass of a carbon-12 atom). 1 u is equivalent to about 931 MeV.",
   "Binding energy per nucleon = binding energy ÷ nucleon number A. The higher it is, the more stable the nucleus. Iron-56 has about the highest (about 8.8 MeV per nucleon).",
   "Energy released in a nuclear reaction = (total mass before − total mass after) × c². Use masses of particles, not nucleon numbers. Keep 5 or more significant figures for masses until the subtraction, or the difference is lost."
  ],
  "examples": [
   {
    "q": "A helium-4 nucleus has a mass of 4.00150 u. The proton mass is 1.00728 u and the neutron mass 1.00867 u. Find its binding energy in MeV.",
    "steps": [
     "Mass of nucleons = 2 × 1.00728 + 2 × 1.00867 = 4.03190 u.",
     "Δm = 4.03190 − 4.00150 = 0.03040 u = 0.03040 × 1.66 × 10⁻²⁷ = 5.05 × 10⁻²⁹ kg.",
     "ΔE = c²Δm = 4.54 × 10⁻¹² J = 28.4 MeV (about 7.1 MeV per nucleon)."
    ]
   }
  ],
  "terms": [
   "mass deficit",
   "binding energy",
   "binding energy per nucleon",
   "atomic mass unit",
   "mass–energy equivalence"
  ],
  "examiner": [
   "the energy needed to separate a nucleus into its individual nucleons",
   "the mass of the nucleus is less than the mass of its separate nucleons",
   "ΔE = c²Δm",
   "divide by the nucleon number"
  ],
  "mistake": "Multiplying nucleon masses by mass numbers wrongly, forgetting to divide by A for binding energy per nucleon, or rounding masses too early so the mass deficit disappears.",
  "questions": [
   {
    "q": "A nucleus of lithium-7 (3 protons, 4 neutrons) has a mass of 7.01436 u. Calculate its binding energy per nucleon in MeV. (mass of proton = 1.00728 u, mass of neutron = 1.00867 u, 1 u = 1.66 × 10⁻²⁷ kg)",
    "marks": 4,
    "ms": [
     "Mass of nucleons = 3 × 1.00728 + 4 × 1.00867 (= 7.05652 u) (1)",
     "Δm = 0.04216 u (= 7.00 × 10⁻²⁹ kg) (1)",
     "ΔE = c²Δm (= 6.30 × 10⁻¹² J = 39.4 MeV) (1)",
     "Per nucleon = 5.6 MeV (1)"
    ],
    "kind": "calc",
    "ans": "5.6 MeV",
    "check": {
     "v": [
      5.62384
     ],
     "unit": "MeV",
     "sf": 2
    },
    "worked": [
     "Separate nucleons: 3 × 1.00728 + 4 × 1.00867 = 7.05652 u.",
     "Δm = 7.05652 − 7.01436 = 0.04216 u = 0.04216 × 1.66 × 10⁻²⁷ = 6.999 × 10⁻²⁹ kg.",
     "ΔE = 6.999 × 10⁻²⁹ × (3.00 × 10⁸)² = 6.30 × 10⁻¹² J = 6.30 × 10⁻¹² ÷ 1.60 × 10⁻¹³ = 39.4 MeV.",
     "Per nucleon: 39.4 ÷ 7 = 5.6 MeV."
    ]
   },
   {
    "q": "Define the binding energy of a nucleus.",
    "marks": 2,
    "ms": [
     "The energy needed to separate a nucleus (1)",
     "into its individual (free) protons and neutrons / nucleons (1)"
    ],
    "kind": "recall",
    "ans": "The energy needed to separate a nucleus completely into its individual nucleons.",
    "worked": [
     "Binding energy is the energy required to pull a nucleus apart into separate protons and neutrons, far apart.",
     "It equals c² × the mass deficit."
    ]
   }
  ]
 },
 "ph-nuc.1": {
  "title": "Fission and fusion",
  "spec": "135, 136",
  "notes": [
   "The binding energy per nucleon curve rises steeply for light nuclei, peaks near iron-56, then falls slowly for heavy nuclei.",
   "Fission: a heavy nucleus (e.g. uranium-235, after absorbing a neutron) splits into two medium nuclei and a few neutrons. The products have a higher binding energy per nucleon, so energy is released.",
   "Fusion: light nuclei (e.g. isotopes of hydrogen) join to form a heavier nucleus with a higher binding energy per nucleon, releasing energy. Fusion powers stars.",
   "Both release energy because the total binding energy increases, so the total mass decreases (ΔE = c²Δm).",
   "Fusion needs very high temperatures (about 10⁷ K or more) so nuclei move fast enough to overcome the electrostatic repulsion between them and get close enough for the strong force to act; and very high density so collisions are frequent enough to sustain the reaction."
  ],
  "examples": [
   {
    "q": "Two deuterium nuclei (2.01355 u each) fuse into helium-3 (3.01493 u) and a neutron (1.00867 u). Find the energy released.",
    "steps": [
     "Mass before = 4.02710 u; after = 4.02360 u.",
     "Δm = 0.00350 u = 5.81 × 10⁻³⁰ kg.",
     "ΔE = 5.81 × 10⁻³⁰ × 9.0 × 10¹⁶ = 5.2 × 10⁻¹³ J (3.3 MeV)."
    ]
   }
  ],
  "terms": [
   "fission",
   "fusion",
   "binding energy per nucleon",
   "chain reaction",
   "electrostatic repulsion",
   "strong nuclear force"
  ],
  "examiner": [
   "the products have a greater binding energy per nucleon",
   "high temperature to give nuclei enough kinetic energy to overcome electrostatic repulsion",
   "high density so that collisions are frequent enough",
   "the total mass decreases, so energy is released"
  ],
  "mistake": "Saying high temperature is needed to 'start' fusion without linking it to overcoming the electrostatic repulsion, or using the binding energy per nucleon curve the wrong way round.",
  "questions": [
   {
    "q": "Explain why fusion in the Sun requires both a very high temperature and a very high density.",
    "marks": 4,
    "ms": [
     "Nuclei are positively charged and repel each other (1)",
     "High temperature gives them enough kinetic energy to overcome the repulsion and get close enough for fusion (strong force) (1)",
     "High density means there are many nuclei per unit volume (1)",
     "so collisions are frequent enough for the fusion rate to be sustained (1)"
    ],
    "kind": "explain",
    "ans": "High temperature lets nuclei overcome electrostatic repulsion; high density makes enough collisions happen.",
    "worked": [
     "Nuclei are positive, so they repel electrostatically.",
     "Only at very high temperature do they have enough kinetic energy to get close enough for the strong force to bind them.",
     "Even then a collision rarely leads to fusion, so a high density (many nuclei per m³) is needed for collisions, and so fusion, to be frequent enough to sustain the reaction."
    ]
   },
   {
    "q": "Use the binding energy per nucleon curve to explain why both the fission of uranium and the fusion of hydrogen release energy.",
    "marks": 3,
    "ms": [
     "Iron (A ≈ 56) has the highest binding energy per nucleon (1)",
     "Fission of heavy nuclei and fusion of light nuclei both produce nuclei closer to the peak, with a higher binding energy per nucleon (1)",
     "The total binding energy increases, so mass decreases and energy is released (1)"
    ],
    "kind": "explain",
    "ans": "Both move nuclei towards iron, raising the binding energy per nucleon, so mass is lost as energy.",
    "worked": [
     "The curve peaks near iron-56.",
     "Splitting a heavy nucleus, or joining light ones, both make products nearer the peak, with a higher binding energy per nucleon.",
     "So the total binding energy rises; the products have less mass, and the mass difference is released as energy (ΔE = c²Δm)."
    ]
   },
   {
    "q": "In one fission of uranium-235 the mass decreases by 3.2 × 10⁻²⁸ kg. Calculate the energy released in MeV.",
    "marks": 2,
    "ms": [
     "ΔE = c²Δm (= 2.9 × 10⁻¹¹ J) (1)",
     "180 MeV (1)"
    ],
    "kind": "calc",
    "ans": "180 MeV",
    "check": {
     "v": [
      180.0
     ],
     "unit": "MeV",
     "sf": 2
    },
    "worked": [
     "ΔE = 3.2 × 10⁻²⁸ × (3.00 × 10⁸)² = 2.88 × 10⁻¹¹ J.",
     "In MeV: 2.88 × 10⁻¹¹ ÷ 1.60 × 10⁻¹³ = 180 MeV."
    ]
   }
  ]
 },
 "ph-nuc.2": {
  "title": "Alpha, beta and gamma radiation, background and nuclear equations (core practical 15)",
  "spec": "137, 138, 139, 140",
  "notes": [
   "Alpha (α): a helium nucleus ⁴₂He. Strongly ionising, range a few cm in air, stopped by paper.",
   "Beta-minus (β⁻): a fast electron from the nucleus (a neutron becomes a proton). Moderately ionising, range about a metre in air, stopped by a few mm of aluminium. Beta-plus (β⁺) is a positron.",
   "Gamma (γ): high-energy electromagnetic radiation. Weakly ionising, very penetrating; reduced (not stopped) by several cm of lead, and follows an inverse square law in air.",
   "Nuclear equations: nucleon numbers and proton numbers must balance. α decay: A − 4, Z − 2. β⁻ decay: A unchanged, Z + 1 (the beta particle is ⁰₋₁e). β⁺: Z − 1. γ: no change.",
   "Background radiation comes from rocks, radon gas, cosmic rays, food and medical sources. Measure the background count over a long time and subtract it from every reading (otherwise count rates are overestimated, a systematic error).",
   "Core practical 15: place lead sheets of increasing thickness x between a gamma source and a GM tube; record counts over a fixed time, subtract background. \\(I = I_0e^{-\\mu x}\\); a graph of ln(corrected count rate) against x has gradient −μ. Handle sources with tongs, keep them at arm's length and minimise exposure time."
  ],
  "examples": [
   {
    "q": "Write the equation for the β⁻ decay of strontium-90, ⁹⁰₃₈Sr, which forms yttrium (Y).",
    "steps": [
     "Nucleon number stays 90; proton number rises by 1 to 39.",
     "⁹⁰₃₈Sr → ⁹⁰₃₉Y + ⁰₋₁e + ν̄ₑ."
    ]
   }
  ],
  "terms": [
   "alpha particle",
   "beta particle",
   "gamma ray",
   "ionising",
   "background radiation",
   "attenuation"
  ],
  "examiner": [
   "subtract the background count rate",
   "alpha is highly ionising so it has a short range",
   "the nucleon number and proton number must balance",
   "gradient of ln(count rate) against thickness is −μ"
  ],
  "mistake": "Subtracting 1 from the proton number in β⁻ decay (it rises by 1), confusing nucleon and proton numbers for the beta particle, or not correcting for background.",
  "questions": [
   {
    "q": "Radium-226 (⁸⁸ protons) decays by alpha emission to radon (Rn). Write the nuclear equation.",
    "marks": 2,
    "ms": [
     "²²⁶₈₈Ra → ²²²₈₆Rn (1)",
     "+ ⁴₂He (or ⁴₂α) (1)"
    ],
    "kind": "equation",
    "ans": "²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He",
    "worked": [
     "Alpha emission removes 4 from the nucleon number and 2 from the proton number.",
     "²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He. Check: 226 = 222 + 4 and 88 = 86 + 2."
    ]
   },
   {
    "q": "A GM tube records 412 counts in 2.0 minutes from a source. The background count is 36 counts per minute. Calculate the corrected count rate in counts per second.",
    "marks": 2,
    "ms": [
     "Count rate = 206 per minute, corrected 206 − 36 = 170 per minute (1)",
     "2.8 counts per second (1)"
    ],
    "kind": "calc",
    "ans": "2.8 s⁻¹",
    "check": {
     "v": [
      2.83333
     ],
     "unit": "s^-1",
     "sf": 2
    },
    "worked": [
     "Measured rate = 412 ÷ 2.0 = 206 counts per minute.",
     "Corrected = 206 − 36 = 170 counts per minute = 170 ÷ 60 = 2.8 counts per second."
    ]
   },
   {
    "q": "Describe how to show that a source emits only beta radiation, using a GM tube and absorbers.",
    "marks": 4,
    "ms": [
     "Measure the background count rate first and subtract it (1)",
     "Measure the count rate with no absorber, then with paper: no significant drop shows no alpha (1)",
     "With a few mm of aluminium the count falls to background (1)",
     "So there is no gamma (which would pass through aluminium): only beta (1)"
    ],
    "kind": "practical",
    "ans": "Paper doesn't reduce the count (no α), a few mm of aluminium reduces it to background (no γ), so only β.",
    "worked": [
     "Measure the background count rate and subtract it from every reading.",
     "Place paper between source and tube: if the rate doesn't fall significantly, there is no alpha.",
     "Replace it with about 3–5 mm of aluminium: the rate falls to background.",
     "Gamma would get through aluminium, so the source emits only beta."
    ]
   }
  ]
 },
 "ph-nuc.3": {
  "title": "Radioactive decay and half-life",
  "spec": "141, 142",
  "notes": [
   "Radioactive decay is random (you can't predict which nucleus will decay next, or when) and spontaneous (not affected by temperature, pressure or chemistry). Each nucleus has the same probability of decaying per second, the decay constant λ.",
   "Activity is the number of decays per second: \\(A = \\lambda N\\), unit becquerel (Bq). The rate of decay \\(\\dfrac{dN}{dt} = -\\lambda N\\).",
   "So N, A and count rate all decay exponentially: \\(N = N_0e^{-\\lambda t}\\), \\(A = A_0e^{-\\lambda t}\\).",
   "The half-life is the time for half the nuclei (or the activity) to decay: \\(t_{1/2} = \\dfrac{\\ln 2}{\\lambda}\\). Find it from a graph by reading the time to halve, more than once, and averaging.",
   "Log form: \\(\\ln A = \\ln A_0 - \\lambda t\\). A graph of ln A against t is a straight line with gradient −λ.",
   "Keep units consistent: if λ is in s⁻¹, t must be in seconds. Converting days or years to seconds is a common slip."
  ],
  "examples": [
   {
    "q": "Iodine-131 has a half-life of 8.0 days. A sample has an activity of 6.0 × 10⁵ Bq. Find its activity after 20 days.",
    "steps": [
     "λ = ln 2 ÷ 8.0 = 0.0866 day⁻¹.",
     "\\(A = 6.0 \\times 10^5 \\times e^{-0.0866 \\times 20} = 6.0 \\times 10^5 \\times 0.177 = 1.1 \\times 10^5\\) Bq."
    ]
   }
  ],
  "terms": [
   "random",
   "spontaneous",
   "decay constant",
   "activity",
   "becquerel",
   "half-life"
  ],
  "examiner": [
   "the probability of decay per unit time",
   "A = λN",
   "the time taken for the activity to halve",
   "λ and t must be in consistent units"
  ],
  "mistake": "Mixing hours and days between t and λ, using A instead of A₀ in the equation, or treating a percentage as the wrong fraction (0.75% is 0.0075).",
  "questions": [
   {
    "q": "Cobalt-60 has a half-life of 5.27 years. Calculate its decay constant in s⁻¹.",
    "marks": 2,
    "ms": [
     "t½ = 5.27 × 3.15 × 10⁷ s (= 1.66 × 10⁸ s) (1)",
     "λ = ln 2 / t½ = 4.2 × 10⁻⁹ s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "4.2 × 10⁻⁹ s⁻¹",
    "check": {
     "v": [
      4.17069e-09
     ],
     "unit": "s^-1",
     "sf": 2
    },
    "worked": [
     "t½ = 5.27 × 365 × 24 × 3600 = 1.66 × 10⁸ s.",
     "λ = 0.693 ÷ 1.66 × 10⁸ = 4.2 × 10⁻⁹ s⁻¹."
    ]
   },
   {
    "q": "A sample contains 2.0 × 10¹⁸ nuclei of an isotope with decay constant 3.0 × 10⁻⁹ s⁻¹. Calculate its activity.",
    "marks": 2,
    "ms": [
     "Use of A = λN (1)",
     "A = 6.0 × 10⁹ Bq (1)"
    ],
    "kind": "calc",
    "ans": "6.0 × 10⁹ Bq",
    "check": {
     "v": [
      6000000000.0
     ],
     "unit": "Bq",
     "sf": 2
    },
    "worked": [
     "A = λN = 3.0 × 10⁻⁹ × 2.0 × 10¹⁸ = 6.0 × 10⁹ Bq."
    ]
   },
   {
    "q": "A radioactive tracer has a half-life of 6.0 hours. Calculate the time for its activity to fall to 5.0% of its initial value.",
    "marks": 3,
    "ms": [
     "λ = ln 2 / 6.0 (= 0.116 h⁻¹) (1)",
     "0.050 = e^(−λt) (1)",
     "t = 26 hours (1)"
    ],
    "kind": "calc",
    "ans": "26 h",
    "check": {
     "v": [
      25.9316
     ],
     "unit": "h",
     "sf": 2
    },
    "worked": [
     "λ = 0.693 ÷ 6.0 = 0.1155 h⁻¹.",
     "0.050 = e^(−0.1155t), so t = ln(20) ÷ 0.1155.",
     "t = 2.996 ÷ 0.1155 = 25.9 h, about 26 hours."
    ]
   }
  ]
 },
 "ph-osc.0": {
  "title": "Simple harmonic motion: the conditions and equations",
  "spec": "143, 144",
  "notes": [
   "Simple harmonic motion (SHM): the acceleration is directly proportional to the displacement from the equilibrium position and always directed towards it. The force is a restoring force: F = −kx.",
   "Defining equation: \\(a = -\\omega^2x\\), where ω = 2πf = 2π/T is the angular frequency.",
   "Displacement \\(x = A\\cos\\omega t\\) (starting at maximum displacement) or \\(x = A\\sin\\omega t\\) (starting at equilibrium). Velocity \\(v = -A\\omega\\sin\\omega t\\) for the cosine case.",
   "Maximum speed v_max = Aω (at the equilibrium position). Maximum acceleration a_max = Aω² (at maximum displacement).",
   "The period of SHM does not depend on the amplitude (it is isochronous).",
   "Displacement must be measured from the equilibrium position; examiners don't accept 'from equilibrium' without the word 'position'."
  ],
  "examples": [
   {
    "q": "A mass oscillates with SHM of amplitude 0.040 m and period 0.50 s. Find its maximum speed and maximum acceleration.",
    "steps": [
     "ω = 2π ÷ 0.50 = 12.6 rad s⁻¹.",
     "v_max = Aω = 0.040 × 12.6 = 0.50 m s⁻¹.",
     "a_max = Aω² = 0.040 × 12.6² = 6.3 m s⁻²."
    ]
   }
  ],
  "terms": [
   "simple harmonic motion",
   "restoring force",
   "equilibrium position",
   "amplitude",
   "angular frequency",
   "isochronous"
  ],
  "examiner": [
   "acceleration is proportional to the displacement from the equilibrium position",
   "acceleration is always directed towards the equilibrium position",
   "a = −ω²x",
   "maximum speed at the equilibrium position"
  ],
  "mistake": "Defining SHM with 'equilibrium' instead of 'equilibrium position', leaving out the direction of the acceleration, or not setting sin ωt = 1 to find the maximum speed.",
  "questions": [
   {
    "q": "State the two conditions for an object to move with simple harmonic motion.",
    "marks": 2,
    "ms": [
     "Acceleration (or resultant force) is proportional to the displacement from the equilibrium position (1)",
     "and is always directed towards the equilibrium position (1)"
    ],
    "kind": "recall",
    "ans": "a ∝ −x: proportional to the displacement from the equilibrium position and directed towards it.",
    "worked": [
     "The acceleration (or restoring force) must be directly proportional to the displacement from the equilibrium position.",
     "It must always act towards the equilibrium position (hence the minus sign in a = −ω²x)."
    ]
   },
   {
    "q": "A point on a guitar string vibrates with SHM at 330 Hz and amplitude 1.5 mm. Calculate its maximum acceleration.",
    "marks": 2,
    "ms": [
     "ω = 2π × 330 (1)",
     "a_max = Aω² = 6.4 × 10³ m s⁻² (1)"
    ],
    "kind": "calc",
    "ans": "6.4 × 10³ m s⁻²",
    "check": {
     "v": [
      6448.8
     ],
     "unit": "m s^-2",
     "sf": 2
    },
    "worked": [
     "ω = 2π × 330 = 2073 rad s⁻¹.",
     "a_max = Aω² = 1.5 × 10⁻³ × 2073² = 6.4 × 10³ m s⁻²."
    ]
   },
   {
    "q": "An object moves with SHM given by x = 0.12 cos(5.0t), with x in m and t in s. Calculate its speed when x = 0.060 m.",
    "marks": 3,
    "ms": [
     "A = 0.12 m and ω = 5.0 rad s⁻¹ (1)",
     "Use of v = ω√(A² − x²) or cos ωt = 0.5 then v = Aω sin ωt (1)",
     "v = 0.52 m s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "0.52 m s⁻¹",
    "check": {
     "v": [
      0.519615
     ],
     "unit": "m s^-1",
     "sf": 2
    },
    "worked": [
     "A = 0.12 m, ω = 5.0 rad s⁻¹.",
     "When x = 0.060 m, cos ωt = 0.5, so sin ωt = 0.866.",
     "v = Aω sin ωt = 0.12 × 5.0 × 0.866 = 0.52 m s⁻¹."
    ]
   }
  ]
 },
 "ph-osc.1": {
  "title": "Mass–spring systems and simple pendulums",
  "spec": "145",
  "notes": [
   "Mass on a spring: \\(T = 2\\pi\\sqrt{\\dfrac{m}{k}}\\). The period depends on the mass and the stiffness, not on g or the amplitude.",
   "Simple pendulum (small angles, less than about 10°): \\(T = 2\\pi\\sqrt{\\dfrac{l}{g}}\\). The period depends on the length and g, not on the mass or the amplitude.",
   "To find k: measure T for several masses and plot T² against m; the gradient is 4π²/k. For g: plot T² against l; the gradient is 4π²/g.",
   "Time at least 10 oscillations and divide, start and stop timing at the equilibrium position (where the bob moves fastest, so timing is most precise), and use a fiducial marker.",
   "If extra mass is added to a spring, use the total mass in T = 2π√(m/k)."
  ],
  "examples": [
   {
    "q": "A 0.40 kg mass on a spring of stiffness 25 N m⁻¹ is set oscillating. Find its period.",
    "steps": [
     "\\(T = 2\\pi\\sqrt{\\dfrac{0.40}{25}} = 2\\pi \\times 0.126 = 0.79\\) s."
    ]
   }
  ],
  "terms": [
   "mass–spring system",
   "simple pendulum",
   "period",
   "stiffness",
   "small-angle approximation",
   "fiducial marker"
  ],
  "examiner": [
   "T = 2π√(m/k)",
   "the period is independent of the amplitude",
   "time at least ten oscillations and divide",
   "start timing at the equilibrium position"
  ],
  "mistake": "Using the pendulum equation for a spring, forgetting to add the masses together, or making a square-root error when rearranging for k.",
  "questions": [
   {
    "q": "A mass of 0.25 kg on a spring oscillates with a period of 0.60 s. Calculate the stiffness of the spring.",
    "marks": 2,
    "ms": [
     "k = 4π²m/T² (1)",
     "k = 27 N m⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "27 N m⁻¹",
    "check": {
     "v": [
      27.4156
     ],
     "unit": "N m^-1",
     "sf": 2
    },
    "worked": [
     "\\(T = 2\\pi\\sqrt{m/k}\\), so \\(k = \\dfrac{4\\pi^2 m}{T^2} = \\dfrac{4\\pi^2 \\times 0.25}{0.60^2}\\).",
     "k = 27.4 N m⁻¹, about 27 N m⁻¹."
    ]
   },
   {
    "q": "An extra 0.15 kg is added to this mass. Calculate the new period.",
    "marks": 2,
    "ms": [
     "Total mass 0.40 kg used (1)",
     "T = 0.76 s (1)"
    ],
    "kind": "calc",
    "ans": "0.76 s",
    "check": {
     "v": [
      0.758947
     ],
     "unit": "s",
     "sf": 2
    },
    "worked": [
     "Total mass = 0.25 + 0.15 = 0.40 kg.",
     "\\(T = 2\\pi\\sqrt{\\dfrac{0.40}{27.4}} = 0.76\\) s. (Or T ∝ √m: 0.60 × √(0.40/0.25) = 0.76 s.)"
    ]
   },
   {
    "q": "Calculate the length of a simple pendulum with a period of 2.00 s.",
    "marks": 2,
    "ms": [
     "l = gT²/4π² (1)",
     "l = 0.994 m (0.99 m) (1)"
    ],
    "kind": "calc",
    "ans": "0.994 m",
    "check": {
     "v": [
      0.993961
     ],
     "unit": "m",
     "sf": 3
    },
    "worked": [
     "\\(l = \\dfrac{gT^2}{4\\pi^2} = \\dfrac{9.81 \\times 2.00^2}{4\\pi^2} = 0.994\\) m."
    ]
   }
  ]
 },
 "ph-osc.2": {
  "title": "SHM graphs and energy",
  "spec": "146, 147, 150",
  "notes": [
   "Displacement–time graph: a sine or cosine curve. Its gradient at any point is the velocity, so velocity is greatest where x = 0 and zero at maximum displacement.",
   "Velocity–time graph: also sinusoidal, a quarter cycle (π/2) ahead of displacement. Its gradient is the acceleration.",
   "Acceleration–time graph: the displacement graph inverted (a = −ω²x), half a cycle (π) out of phase with displacement.",
   "Energy in undamped SHM: kinetic and potential energy continually interchange; the total is constant. For a spring, \\(E_{total} = \\tfrac{1}{2}kA^2\\), \\(E_p = \\tfrac{1}{2}kx^2\\), \\(E_k = \\tfrac{1}{2}k(A^2 - x^2)\\).",
   "Graphs of Ek and Ep against displacement are parabolas (an inverted U and a U) that add to a horizontal line. Against time, each varies at twice the oscillation frequency and is never negative.",
   "With damping the total energy falls over time, because work is done against resistive forces and energy is transferred to the surroundings."
  ],
  "examples": [
   {
    "q": "A spring of stiffness 40 N m⁻¹ oscillates with amplitude 0.050 m. Find its total energy and its kinetic energy when x = 0.030 m.",
    "steps": [
     "E_total = ½kA² = ½ × 40 × 0.050² = 0.050 J.",
     "Ep = ½kx² = ½ × 40 × 0.030² = 0.018 J, so Ek = 0.050 − 0.018 = 0.032 J."
    ]
   }
  ],
  "terms": [
   "phase difference",
   "kinetic energy",
   "potential energy",
   "total energy",
   "gradient",
   "damping"
  ],
  "examiner": [
   "the gradient of the displacement–time graph gives the velocity",
   "kinetic energy is maximum at the equilibrium position",
   "the total energy is constant in undamped SHM",
   "energy is transferred to the surroundings"
  ],
  "mistake": "Drawing energy–displacement graphs as sine waves or straight lines, or showing negative energies.",
  "questions": [
   {
    "q": "A 0.20 kg mass oscillates with SHM of amplitude 0.10 m and frequency 2.0 Hz. Calculate its maximum kinetic energy.",
    "marks": 3,
    "ms": [
     "ω = 2π × 2.0 (= 12.6 rad s⁻¹) (1)",
     "v_max = Aω (= 1.26 m s⁻¹) (1)",
     "Ek max = 0.16 J (1)"
    ],
    "kind": "calc",
    "ans": "0.16 J",
    "check": {
     "v": [
      0.157914
     ],
     "unit": "J",
     "sf": 2
    },
    "worked": [
     "ω = 2πf = 12.57 rad s⁻¹.",
     "v_max = Aω = 0.10 × 12.57 = 1.257 m s⁻¹.",
     "Ek max = ½ × 0.20 × 1.257² = 0.158 J, about 0.16 J."
    ]
   },
   {
    "q": "Describe how the kinetic energy and potential energy of an undamped pendulum change during one oscillation, starting from maximum displacement.",
    "marks": 3,
    "ms": [
     "At maximum displacement: Ep maximum, Ek zero (1)",
     "Ep decreases and Ek increases, Ek maximum at the equilibrium position (1)",
     "The total energy stays constant (the cycle repeats twice per oscillation) (1)"
    ],
    "kind": "describe",
    "ans": "Ep max and Ek zero at the extremes; Ek max at equilibrium; the total stays constant.",
    "worked": [
     "At the start the bob is momentarily at rest, so Ek = 0 and Ep is a maximum.",
     "As it swings to the equilibrium position, Ep falls and Ek rises, reaching a maximum there.",
     "Then the reverse happens on the other side. With no damping, Ek + Ep is constant throughout; each energy peaks twice per oscillation."
    ]
   }
  ]
 },
 "ph-osc.3": {
  "title": "Free and forced oscillations, resonance and damping (core practical 16)",
  "spec": "148, 149, 151, 152, 153",
  "notes": [
   "Free oscillation: the system oscillates at its natural frequency with no driving force after it is displaced. Forced oscillation: a periodic driving force makes it oscillate at the driving frequency.",
   "Resonance: when the driving frequency equals the natural frequency, the amplitude of the forced oscillation is a maximum, because energy is transferred from the driver to the oscillator most efficiently.",
   "Damping: resistive forces remove energy from the oscillating system, so the amplitude decreases. Light damping: the amplitude decays slowly; heavy damping: much faster; critical damping: returns to equilibrium in the shortest time without oscillating.",
   "Increasing damping lowers and broadens the resonance peak, and moves it slightly to a lower frequency.",
   "Plastic deformation of ductile materials absorbs energy (it does work that isn't recovered), so it also reduces oscillation amplitude: steel frames in buildings absorb earthquake energy this way. Dampers in buildings and bridges transfer energy away from the structure (often designed to resonate with it to absorb energy efficiently).",
   "Core practical 16: hang known masses on a spring driven by a vibration generator and find the resonant frequency for each. Since \\(f = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{m}}\\), plot 1/f² against m (straight line); read off the unknown mass from its resonant frequency."
  ],
  "examples": [
   {
    "q": "A spring of stiffness 40 N m⁻¹ resonates with an unknown mass at 1.8 Hz. Find the mass.",
    "steps": [
     "\\(f = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{m}}\\), so \\(m = \\dfrac{k}{4\\pi^2f^2} = \\dfrac{40}{4\\pi^2 \\times 1.8^2} = 0.31\\) kg."
    ]
   }
  ],
  "terms": [
   "natural frequency",
   "forced oscillation",
   "driving frequency",
   "resonance",
   "damping",
   "critical damping"
  ],
  "examiner": [
   "the driving frequency equals the natural frequency",
   "maximum transfer of energy from the driver to the oscillator",
   "damping reduces the amplitude because energy is transferred to the surroundings",
   "plastic deformation absorbs energy"
  ],
  "mistake": "Using vague words such as 'large swaying' instead of 'maximum amplitude', mixing up the driver and the driven system, or saying a damper stops resonance happening: damping only reduces the amplitude at resonance and makes the peak broader.",
  "questions": [
   {
    "q": "Explain what is meant by resonance.",
    "marks": 3,
    "ms": [
     "Forced oscillation of a system (1)",
     "when the driving frequency equals the natural frequency (1)",
     "gives a maximum amplitude (maximum energy transfer) (1)"
    ],
    "kind": "recall",
    "ans": "When a system is forced at its natural frequency it oscillates with maximum amplitude.",
    "worked": [
     "A system is made to oscillate by a periodic driving force (forced oscillation).",
     "When the driving frequency equals the system's natural frequency, energy is transferred from the driver most efficiently.",
     "So the amplitude of the oscillation is a maximum."
    ]
   },
   {
    "q": "In core practical 16, a 0.20 kg mass resonates at 2.5 Hz. An unknown mass on the same spring resonates at 1.6 Hz. Calculate the unknown mass.",
    "marks": 3,
    "ms": [
     "f ∝ 1/√m, so m ∝ 1/f² (1)",
     "m = 0.20 × (2.5/1.6)² (1)",
     "m = 0.49 kg (1)"
    ],
    "kind": "calc",
    "ans": "0.49 kg",
    "check": {
     "v": [
      0.488281
     ],
     "unit": "kg",
     "sf": 2
    },
    "worked": [
     "With the same spring, f ∝ 1/√m, so m ∝ 1/f².",
     "m = 0.20 × (2.5 ÷ 1.6)² = 0.20 × 2.44.",
     "m = 0.49 kg."
    ]
   },
   {
    "q": "Describe how the amplitude–frequency graph for a forced oscillator changes when the damping is increased.",
    "marks": 3,
    "ms": [
     "The peak (maximum) amplitude is lower (1)",
     "The peak is broader / less sharp (1)",
     "The peak shifts to a slightly lower frequency (1)"
    ],
    "kind": "describe",
    "ans": "Lower, broader peak, shifted slightly to a lower frequency.",
    "worked": [
     "More damping removes more energy each cycle, so the maximum amplitude at resonance is smaller.",
     "The response is spread over a wider range of frequencies, so the peak is broader.",
     "The resonant frequency also moves slightly below the natural frequency."
    ]
   }
  ]
 },
 "ph-astro.0": {
  "title": "Gravitational fields and Newton's law of gravitation",
  "spec": "154, 155, 156, 157",
  "notes": [
   "A gravitational field is a region where a mass experiences a force. Gravitational field strength is the force per unit mass: g = F/m, unit N kg⁻¹.",
   "Newton's law of universal gravitation: \\(F = \\dfrac{Gm_1m_2}{r^2}\\), always attractive; G = 6.67 × 10⁻¹¹ N m² kg⁻²; r between centres.",
   "Field strength of a point (or spherical) mass: \\(g = \\dfrac{GM}{r^2}\\), a radial field. Above a planet's surface, r = planet radius + height.",
   "g falls with an inverse square law: at twice the distance from the centre, g is a quarter.",
   "Near the Earth's surface the field is almost uniform (g ≈ 9.81 N kg⁻¹), because the heights involved are tiny compared with the Earth's radius."
  ],
  "examples": [
   {
    "q": "Find g at the surface of Mars (mass 6.4 × 10²³ kg, radius 3.4 × 10⁶ m).",
    "steps": [
     "\\(g = \\dfrac{GM}{r^2} = \\dfrac{6.67 \\times 10^{-11} \\times 6.4 \\times 10^{23}}{(3.4 \\times 10^6)^2} = 3.7\\) N kg⁻¹."
    ]
   }
  ],
  "terms": [
   "gravitational field",
   "field strength",
   "universal gravitation",
   "inverse square law",
   "radial field"
  ],
  "examiner": [
   "a region where a mass experiences a force",
   "force per unit mass",
   "r is measured from the centre of the planet",
   "inversely proportional to the square of the distance"
  ],
  "mistake": "Forgetting to square r, using the height above the surface instead of the distance from the centre, or using g = 10 or 9.81 where the question needs GM/r².",
  "questions": [
   {
    "q": "A satellite orbits 400 km above the Earth's surface. Calculate the gravitational field strength there. (Earth's mass = 6.0 × 10²⁴ kg, radius = 6.4 × 10⁶ m)",
    "marks": 3,
    "ms": [
     "r = 6.8 × 10⁶ m (1)",
     "Use of g = GM/r² (1)",
     "g = 8.7 N kg⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "8.7 N kg⁻¹",
    "check": {
     "v": [
      8.65484
     ],
     "unit": "N kg^-1",
     "sf": 2
    },
    "worked": [
     "r = 6.4 × 10⁶ + 0.4 × 10⁶ = 6.8 × 10⁶ m from the centre.",
     "\\(g = \\dfrac{6.67 \\times 10^{-11} \\times 6.0 \\times 10^{24}}{(6.8 \\times 10^6)^2} = 8.65\\) N kg⁻¹, about 8.7 N kg⁻¹."
    ]
   },
   {
    "q": "Calculate the gravitational force between the Earth and the Moon. (Earth 6.0 × 10²⁴ kg, Moon 7.3 × 10²² kg, separation 3.8 × 10⁸ m)",
    "marks": 2,
    "ms": [
     "Use of F = Gm₁m₂/r² (1)",
     "F = 2.0 × 10²⁰ N (1)"
    ],
    "kind": "calc",
    "ans": "2.0 × 10²⁰ N",
    "check": {
     "v": [
      2.02317e+20
     ],
     "unit": "N",
     "sf": 2
    },
    "worked": [
     "\\(F = \\dfrac{6.67 \\times 10^{-11} \\times 6.0 \\times 10^{24} \\times 7.3 \\times 10^{22}}{(3.8 \\times 10^8)^2} = 2.0 \\times 10^{20}\\) N."
    ]
   }
  ]
 },
 "ph-astro.1": {
  "title": "Gravitational potential and comparing fields",
  "spec": "158, 159",
  "notes": [
   "Gravitational potential at a point is the work done per unit mass in bringing a small mass from infinity to that point: \\(V_{grav} = -\\dfrac{GM}{r}\\), unit J kg⁻¹. It is zero at infinity and negative everywhere else, because gravity is attractive.",
   "Work done (energy needed) to move a mass m between two points = m × ΔV. Moving away from a planet, V increases (becomes less negative), so work must be done.",
   "The gradient of a V–r graph is −g (g = −ΔV/Δr). Equipotentials around a planet are concentric spheres, further apart further out for equal steps of V.",
   "Similarities between gravitational and electric fields: both inverse square laws (F ∝ 1/r²), both have radial fields around a point source, both potentials ∝ 1/r, field strength = force per unit mass or charge.",
   "Differences: gravity acts on mass and is always attractive; electric forces act on charge and can attract or repel. Gravitational potential is always negative; electric potential can be positive or negative. Gravity is far weaker."
  ],
  "examples": [
   {
    "q": "Find the gravitational potential at the Earth's surface (M = 6.0 × 10²⁴ kg, R = 6.4 × 10⁶ m).",
    "steps": [
     "\\(V = -\\dfrac{GM}{R} = -\\dfrac{6.67 \\times 10^{-11} \\times 6.0 \\times 10^{24}}{6.4 \\times 10^6} = -6.3 \\times 10^7\\) J kg⁻¹."
    ]
   }
  ],
  "terms": [
   "gravitational potential",
   "equipotential",
   "potential gradient",
   "infinity",
   "inverse square law"
  ],
  "examiner": [
   "work done per unit mass in bringing a mass from infinity",
   "potential is zero at infinity and negative elsewhere",
   "multiply the change in potential by the mass",
   "both obey an inverse square law"
  ],
  "mistake": "Adding the Earth's radius twice (or not at all), not multiplying the potential by the mass to get energy, or confusing potential with field strength.",
  "questions": [
   {
    "q": "Calculate the minimum energy needed to lift a 500 kg satellite from the Earth's surface to an orbit radius of 1.3 × 10⁷ m. (M = 6.0 × 10²⁴ kg, R = 6.4 × 10⁶ m)",
    "marks": 3,
    "ms": [
     "V at surface (−6.25 × 10⁷ J kg⁻¹) and at orbit (−3.08 × 10⁷ J kg⁻¹) (1)",
     "ΔV × m (1)",
     "1.6 × 10¹⁰ J (1)"
    ],
    "kind": "calc",
    "ans": "1.6 × 10¹⁰ J",
    "check": {
     "v": [
      15873300000.0
     ],
     "unit": "J",
     "sf": 2
    },
    "worked": [
     "V(surface) = −GM/R = −6.25 × 10⁷ J kg⁻¹.",
     "V(orbit) = −GM/r = −6.67 × 10⁻¹¹ × 6.0 × 10²⁴ ÷ 1.3 × 10⁷ = −3.08 × 10⁷ J kg⁻¹.",
     "Energy = mΔV = 500 × (6.25 − 3.08) × 10⁷ = 1.6 × 10¹⁰ J (ignoring the kinetic energy needed for orbit)."
    ]
   },
   {
    "q": "State one similarity and two differences between gravitational and electric fields.",
    "marks": 3,
    "ms": [
     "Similarity: both obey an inverse square law / radial fields for point sources / potentials ∝ 1/r (1)",
     "Difference: gravitational force is only attractive; electric can attract or repel (1)",
     "Difference: gravity acts on mass, electric on charge (or gravitational potential is always negative) (1)"
    ],
    "kind": "compare",
    "ans": "Both inverse square laws; gravity is only attractive and acts on mass, electric forces act on charge and can repel.",
    "worked": [
     "Similar: both forces fall off as 1/r² from a point source, giving radial fields, and both potentials vary as 1/r.",
     "Different: gravity always attracts, while electric forces can attract or repel.",
     "Different: gravitational fields act on masses, electric fields on charges; gravitational potential is never positive."
    ]
   }
  ]
 },
 "ph-astro.2": {
  "title": "Orbits",
  "spec": "160",
  "notes": [
   "For a satellite or planet in a circular orbit, gravity provides the centripetal force: \\(\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r} = mr\\omega^2\\).",
   "Orbital speed \\(v = \\sqrt{\\dfrac{GM}{r}}\\): it doesn't depend on the satellite's mass. Larger orbits are slower.",
   "Using ω = 2π/T: \\(T^2 = \\dfrac{4\\pi^2r^3}{GM}\\), so T² ∝ r³ (Kepler's third law).",
   "A geostationary satellite orbits above the equator with a period of 24 hours, in the same direction as the Earth rotates, so it stays above the same point. Its orbital radius is about 4.2 × 10⁷ m.",
   "Measuring a star's orbital speed (by Doppler shift) and radius lets you find the mass M of what it orbits. Stars in the outer parts of galaxies orbit faster than the visible mass allows, which is evidence for dark matter."
  ],
  "examples": [
   {
    "q": "Find the orbital period of a satellite 7.0 × 10⁶ m from the Earth's centre (M = 6.0 × 10²⁴ kg).",
    "steps": [
     "\\(T = 2\\pi\\sqrt{\\dfrac{r^3}{GM}} = 2\\pi\\sqrt{\\dfrac{(7.0 \\times 10^6)^3}{6.67 \\times 10^{-11} \\times 6.0 \\times 10^{24}}}\\).",
     "T = 5.8 × 10³ s (about 97 minutes)."
    ]
   }
  ],
  "terms": [
   "orbit",
   "orbital period",
   "geostationary",
   "Kepler's third law",
   "centripetal force"
  ],
  "examiner": [
   "the gravitational force provides the centripetal force",
   "T² is proportional to r³",
   "the period is 24 hours so it stays above the same point",
   "orbital speed is independent of the satellite's mass"
  ],
  "mistake": "Forgetting to square or cube r, using the height instead of the orbit radius, or not completing the comparison asked for (e.g. with 24 hours).",
  "questions": [
   {
    "q": "Show that a satellite with an orbital period of 24 hours orbits at a radius of about 4.2 × 10⁷ m. (Earth's mass = 6.0 × 10²⁴ kg)",
    "marks": 3,
    "ms": [
     "T = 24 × 3600 = 86 400 s (1)",
     "r³ = GMT²/4π² (1)",
     "r = 4.23 × 10⁷ m (1)"
    ],
    "kind": "calc",
    "ans": "4.23 × 10⁷ m",
    "check": {
     "v": [
      42297500.0
     ],
     "unit": "m",
     "sf": 3
    },
    "worked": [
     "T = 86 400 s.",
     "\\(r^3 = \\dfrac{GMT^2}{4\\pi^2} = \\dfrac{6.67 \\times 10^{-11} \\times 6.0 \\times 10^{24} \\times 86400^2}{4\\pi^2} = 7.57 \\times 10^{22}\\) m³.",
     "r = 4.23 × 10⁷ m (give 3 s.f. in a 'show that')."
    ]
   },
   {
    "q": "A star orbits the centre of its galaxy at a radius of 2.5 × 10²⁰ m with a speed of 2.2 × 10⁵ m s⁻¹. Calculate the mass inside its orbit.",
    "marks": 2,
    "ms": [
     "M = v²r/G (1)",
     "M = 1.8 × 10⁴¹ kg (1)"
    ],
    "kind": "calc",
    "ans": "1.8 × 10⁴¹ kg",
    "check": {
     "v": [
      1.81409e+41
     ],
     "unit": "kg",
     "sf": 2
    },
    "worked": [
     "\\(\\dfrac{GM}{r^2} = \\dfrac{v^2}{r}\\), so \\(M = \\dfrac{v^2r}{G} = \\dfrac{(2.2 \\times 10^5)^2 \\times 2.5 \\times 10^{20}}{6.67 \\times 10^{-11}}\\).",
     "M = 1.8 × 10⁴¹ kg."
    ]
   }
  ]
 },
 "ph-astro.3": {
  "title": "Black bodies, Stefan–Boltzmann law and Wien's law",
  "spec": "161, 162, 163",
  "notes": [
   "A black body is an ideal object that absorbs all the radiation falling on it and emits the maximum possible radiation at every wavelength for its temperature. Stars are close to black bodies.",
   "A black-body radiation curve (intensity against wavelength) has a peak. Hotter bodies emit more at every wavelength, and their peak moves to shorter wavelengths.",
   "Wien's law: \\(\\lambda_{max}T = 2.898 \\times 10^{-3}\\) m K. Use the peak wavelength (not a frequency) and T in kelvin.",
   "Stefan–Boltzmann law: luminosity \\(L = \\sigma AT^4\\), where L is the total power radiated, A the surface area (4πr² for a star) and σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴.",
   "Combine them: Wien's law gives a star's surface temperature from its spectrum; then with its luminosity, Stefan's law gives its radius.",
   "Real objects are not perfect black bodies: they emit less than a black body at the same temperature."
  ],
  "examples": [
   {
    "q": "A star's spectrum peaks at 380 nm. Find its surface temperature.",
    "steps": [
     "\\(T = \\dfrac{2.898 \\times 10^{-3}}{380 \\times 10^{-9}} = 7.6 \\times 10^3\\) K."
    ]
   }
  ],
  "terms": [
   "black body",
   "luminosity",
   "Stefan–Boltzmann law",
   "Wien's law",
   "peak wavelength",
   "surface temperature"
  ],
  "examiner": [
   "absorbs all incident radiation",
   "the peak wavelength is inversely proportional to the temperature",
   "L = σAT⁴ with A = 4πr²",
   "temperature in kelvin"
  ],
  "mistake": "Using πr² or the volume of a sphere instead of 4πr², forgetting the fourth power, not converting nm to m, or putting a frequency into Wien's law.",
  "questions": [
   {
    "q": "The Sun has a surface temperature of 5800 K and a radius of 7.0 × 10⁸ m. Calculate its luminosity.",
    "marks": 3,
    "ms": [
     "A = 4πr² (= 6.2 × 10¹⁸ m²) (1)",
     "L = σAT⁴ (1)",
     "L = 4.0 × 10²⁶ W (1)"
    ],
    "kind": "calc",
    "ans": "4.0 × 10²⁶ W",
    "check": {
     "v": [
      3.95094e+26
     ],
     "unit": "W",
     "sf": 2
    },
    "worked": [
     "A = 4π(7.0 × 10⁸)² = 6.16 × 10¹⁸ m².",
     "L = 5.67 × 10⁻⁸ × 6.16 × 10¹⁸ × 5800⁴.",
     "L = 3.95 × 10²⁶ W, about 4.0 × 10²⁶ W."
    ]
   },
   {
    "q": "A red giant has a luminosity of 3.0 × 10²⁹ W and a peak wavelength of 900 nm. Calculate its radius.",
    "marks": 4,
    "ms": [
     "T = 2.898 × 10⁻³ / 900 × 10⁻⁹ (= 3220 K) (1)",
     "L = σ4πr²T⁴ rearranged (1)",
     "r² = L/(4πσT⁴) (1)",
     "r = 6.3 × 10¹⁰ m (1)"
    ],
    "kind": "calc",
    "ans": "6.3 × 10¹⁰ m",
    "check": {
     "v": [
      62582400000.0
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "Wien: T = 2.898 × 10⁻³ ÷ 9.00 × 10⁻⁷ = 3220 K.",
     "\\(r = \\sqrt{\\dfrac{L}{4\\pi\\sigma T^4}} = \\sqrt{\\dfrac{3.0 \\times 10^{29}}{4\\pi \\times 5.67 \\times 10^{-8} \\times 3220^4}}\\).",
     "r = 6.26 × 10¹⁰ m, about 6.3 × 10¹⁰ m (almost 100 times the Sun's radius)."
    ]
   }
  ]
 },
 "ph-astro.4": {
  "title": "Intensity, luminosity and measuring distances: parallax and standard candles",
  "spec": "164, 165, 166",
  "notes": [
   "The intensity (radiation flux) received at a distance d from a star of luminosity L: \\(I = \\dfrac{L}{4\\pi d^2}\\) (inverse square law). Intensity is what we measure; luminosity is the star's total power.",
   "Trigonometric parallax: as the Earth orbits the Sun, a nearby star appears to move against the distant background. Measure its angular position six months apart; half the total angular shift is the parallax angle θ.",
   "Distance \\(d = \\dfrac{r}{\\tan\\theta} \\approx \\dfrac{r}{\\theta}\\) (θ in radians), where r = 1 AU = 1.50 × 10¹¹ m is the radius of the Earth's orbit. A parsec is the distance at which the parallax angle is 1 arcsecond (1 pc = 3.09 × 10¹⁶ m).",
   "Parallax works only for relatively close stars (up to about a few hundred parsecs from Earth, further with satellites): for distant stars the angle is too small to measure with enough precision (its uncertainty is too large compared with its size).",
   "A standard candle is an object of known luminosity (e.g. Cepheid variable stars, whose period tells you their luminosity, or type Ia supernovae). Measure its intensity on Earth and use I = L/4πd² to find d. If it is in a galaxy or cluster, that gives the distance to the whole group."
  ],
  "examples": [
   {
    "q": "A star has a parallax angle of 0.20 arcseconds. Find its distance in metres. (1 arcsecond = 4.85 × 10⁻⁶ rad)",
    "steps": [
     "θ = 0.20 × 4.85 × 10⁻⁶ = 9.7 × 10⁻⁷ rad.",
     "d = r/θ = 1.50 × 10¹¹ ÷ 9.7 × 10⁻⁷ = 1.5 × 10¹⁷ m (5 pc)."
    ]
   }
  ],
  "terms": [
   "intensity",
   "luminosity",
   "trigonometric parallax",
   "parsec",
   "standard candle",
   "Cepheid variable"
  ],
  "examiner": [
   "a standard candle is an object of known luminosity",
   "I = L/4πd²",
   "the parallax angle is too small to be measured accurately for distant stars",
   "measured six months apart"
  ],
  "mistake": "Defining a standard candle by describing the method, saying the angle is 'hard to measure' rather than that its uncertainty is too large, or using the wrong area in I = L/4πd².",
  "questions": [
   {
    "q": "A Cepheid variable has a luminosity of 1.2 × 10³⁰ W. Its intensity at the Earth is 2.0 × 10⁻¹¹ W m⁻². Calculate its distance.",
    "marks": 2,
    "ms": [
     "d = √(L/4πI) (1)",
     "d = 6.9 × 10¹⁹ m (1)"
    ],
    "kind": "calc",
    "ans": "6.9 × 10¹⁹ m",
    "check": {
     "v": [
      6.90988e+19
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "\\(d = \\sqrt{\\dfrac{L}{4\\pi I}} = \\sqrt{\\dfrac{1.2 \\times 10^{30}}{4\\pi \\times 2.0 \\times 10^{-11}}}\\).",
     "d = 6.9 × 10¹⁹ m (about 2.2 kpc)."
    ]
   },
   {
    "q": "Calculate the intensity of sunlight at Mars, 2.3 × 10¹¹ m from the Sun. (Sun's luminosity = 3.9 × 10²⁶ W)",
    "marks": 2,
    "ms": [
     "Use of I = L/4πd² (1)",
     "I = 590 W m⁻² (1)"
    ],
    "kind": "calc",
    "ans": "590 W m⁻²",
    "check": {
     "v": [
      586.677
     ],
     "unit": "W m^-2",
     "sf": 2
    },
    "worked": [
     "\\(I = \\dfrac{3.9 \\times 10^{26}}{4\\pi (2.3 \\times 10^{11})^2} = 587\\) W m⁻², about 590 W m⁻²."
    ]
   },
   {
    "q": "Explain why trigonometric parallax cannot be used to find the distance to stars in distant galaxies.",
    "marks": 2,
    "ms": [
     "The parallax angle would be very small (1)",
     "smaller than (or comparable to) the uncertainty / resolution of the measurement (1)"
    ],
    "kind": "explain",
    "ans": "The parallax angle would be far smaller than the uncertainty in measuring it.",
    "worked": [
     "The parallax angle gets smaller as distance increases (θ ≈ r/d).",
     "For distant galaxies it would be far smaller than the resolution of telescopes, so the measurement's uncertainty would be larger than the angle itself."
    ]
   }
  ]
 },
 "ph-astro.5": {
  "title": "The Hertzsprung–Russell diagram and the life cycle of stars",
  "spec": "167, 168",
  "notes": [
   "An HR diagram plots luminosity (often relative to the Sun, on a logarithmic scale) against surface temperature, with temperature decreasing to the right (also logarithmic).",
   "Main sequence: a diagonal band from hot, luminous stars (top left) to cool, dim stars (bottom right). Stars spend most of their lives here, fusing hydrogen to helium in their cores. The Sun is in the middle (about 5800 K, L = 1 L☉).",
   "Red giants and supergiants: top right (cool but very luminous, so very large). White dwarfs: bottom left (hot but dim, so very small).",
   "A star like the Sun: when core hydrogen runs out, fusion in the core stops, the core contracts and heats up; hydrogen fusion continues in a shell around it and the outer layers expand and cool: a red giant. The core gets hot enough to fuse helium. Later the outer layers drift away (planetary nebula) and the core becomes a white dwarf.",
   "Massive stars (more than about 8 solar masses) become red supergiants, fuse heavier elements up to iron, then explode as supernovae, leaving a neutron star or a black hole.",
   "More massive main-sequence stars have hotter cores, a much higher fusion rate, and shorter main-sequence lifetimes."
  ],
  "examples": [
   {
    "q": "Where on an HR diagram is a star that is both cooler and 100 times more luminous than the Sun?",
    "steps": [
     "Cooler means to the right of the Sun; more luminous means higher.",
     "Top right: it is a red giant, much larger than the Sun."
    ]
   }
  ],
  "terms": [
   "Hertzsprung–Russell diagram",
   "main sequence",
   "red giant",
   "white dwarf",
   "supernova",
   "neutron star"
  ],
  "examiner": [
   "hydrogen fusion in the core stops",
   "the core contracts and heats up",
   "helium fusion begins",
   "the outer layers expand and cool"
  ],
  "mistake": "Leaving out 'in the core', muddling which part contracts and which expands, drawing the Sun moving down the main sequence before it becomes a red giant, or reversing the temperature axis.",
  "questions": [
   {
    "q": "Describe the evolution of a star like the Sun after it leaves the main sequence.",
    "marks": 5,
    "ms": [
     "Hydrogen in the core runs out and core fusion stops (1)",
     "The core contracts and its temperature rises (1)",
     "Hydrogen fusion continues in a shell and the outer layers expand and cool: red giant (1)",
     "The core becomes hot enough for helium fusion (1)",
     "Outer layers are lost and the core remains as a white dwarf (1)"
    ],
    "kind": "describe",
    "ans": "Core H runs out, core contracts and heats, outer layers expand (red giant), helium fusion, then outer layers lost leaving a white dwarf.",
    "worked": [
     "When the hydrogen in the core is used up, fusion there stops.",
     "The core contracts under gravity and heats up.",
     "Hydrogen fuses in a shell around the core; the outer layers expand and cool, so the star becomes a red giant.",
     "The core reaches about 10⁸ K and helium fusion starts.",
     "Eventually the outer layers drift off and the hot, dense core is left as a white dwarf, which slowly cools."
    ]
   },
   {
    "q": "Explain why a white dwarf has a high surface temperature but a low luminosity, and what this tells you about its size.",
    "marks": 2,
    "ms": [
     "L = σAT⁴: a high T but low L means a very small surface area (1)",
     "So it has a very small radius (about the size of the Earth) (1)"
    ],
    "kind": "explain",
    "ans": "L = σ4πr²T⁴: hot but dim means a tiny radius.",
    "worked": [
     "Each square metre of a hot surface emits a lot of power (σT⁴).",
     "For the total luminosity to be low, the surface area must be very small, so a white dwarf has a tiny radius, roughly Earth-sized."
    ]
   }
  ]
 },
 "ph-astro.6": {
  "title": "The Doppler effect, redshift and Hubble's law",
  "spec": "169, 170",
  "notes": [
   "The Doppler effect: when a source moves away from an observer, the received wavelength is longer (lower frequency); moving towards, it is shorter.",
   "Redshift \\(z = \\dfrac{\\Delta\\lambda}{\\lambda} \\approx \\dfrac{\\Delta f}{f} \\approx \\dfrac{v}{c}\\) for v much less than c. Δλ is the shift in a known spectral line and λ its laboratory (rest) wavelength.",
   "Light from almost all distant galaxies is redshifted, so they are moving away from us. Their spectral absorption lines appear at longer wavelengths than in the lab.",
   "Hubble's law: the recession speed is proportional to distance, \\(v = H_0d\\). H₀ is the Hubble constant (about 70 km s⁻¹ Mpc⁻¹ or 2.3 × 10⁻¹⁸ s⁻¹).",
   "Using redshift and Hubble's law: measure z, so v = zc, then d = v/H₀. This is how distances to the most distant galaxies are estimated.",
   "A rotating star has one edge approaching and the other receding: a line from one edge is blueshifted and from the other redshifted. The full difference between them corresponds to 2v."
  ],
  "examples": [
   {
    "q": "A hydrogen line with rest wavelength 656.3 nm is observed at 669.4 nm in a galaxy's spectrum. Find the galaxy's recession speed.",
    "steps": [
     "Δλ = 669.4 − 656.3 = 13.1 nm, so z = 13.1 ÷ 656.3 = 0.0200.",
     "v = zc = 0.0200 × 3.00 × 10⁸ = 6.0 × 10⁶ m s⁻¹."
    ]
   }
  ],
  "terms": [
   "Doppler effect",
   "redshift",
   "blueshift",
   "recession speed",
   "Hubble's law",
   "Hubble constant"
  ],
  "examiner": [
   "the wavelength is longer so the galaxy is moving away",
   "z = Δλ/λ = v/c",
   "recession velocity is proportional to distance",
   "the universe is expanding"
  ],
  "mistake": "Putting the observed wavelength in the denominator instead of the rest wavelength, misreading the wavelength scale, or forgetting Δλ in the numerator.",
  "questions": [
   {
    "q": "A galaxy is receding at 1.5 × 10⁷ m s⁻¹. The Hubble constant is 2.3 × 10⁻¹⁸ s⁻¹. Calculate its distance.",
    "marks": 2,
    "ms": [
     "d = v/H₀ (1)",
     "d = 6.5 × 10²⁴ m (1)"
    ],
    "kind": "calc",
    "ans": "6.5 × 10²⁴ m",
    "check": {
     "v": [
      6.52174e+24
     ],
     "unit": "m",
     "sf": 2
    },
    "worked": [
     "d = v/H₀ = 1.5 × 10⁷ ÷ 2.3 × 10⁻¹⁸ = 6.5 × 10²⁴ m."
    ]
   },
   {
    "q": "A calcium line has a rest wavelength of 393.4 nm. In a galaxy's spectrum it is at 401.3 nm. Calculate the galaxy's recession speed.",
    "marks": 3,
    "ms": [
     "Δλ = 7.9 nm (1)",
     "v = cΔλ/λ (1)",
     "v = 6.0 × 10⁶ m s⁻¹ (1)"
    ],
    "kind": "calc",
    "ans": "6.0 × 10⁶ m s⁻¹",
    "check": {
     "v": [
      6024400.0
     ],
     "unit": "m s^-1",
     "sf": 2
    },
    "worked": [
     "Δλ = 401.3 − 393.4 = 7.9 nm.",
     "v = c × Δλ/λ = 3.00 × 10⁸ × 7.9 ÷ 393.4.",
     "v = 6.0 × 10⁶ m s⁻¹, away from us."
    ]
   }
  ]
 },
 "ph-astro.7": {
  "title": "The age and fate of the universe, and dark matter",
  "spec": "171",
  "notes": [
   "If galaxies are moving apart with v = H₀d, they were once together. Running the expansion back gives an estimate of the age of the universe: t ≈ 1/H₀ (about 14 billion years), assuming the expansion rate has been constant.",
   "The value of H₀ is uncertain because measuring distances to galaxies is difficult (standard candles must be calibrated, and the methods disagree), so the age of the universe is uncertain too.",
   "The fate of the universe depends on its average density compared with a critical density. Above it, gravity would eventually stop the expansion and the universe would contract (closed); below it, it would expand forever (open); equal to it, the expansion slows towards zero (flat).",
   "The density is hard to determine because much of the matter is dark matter: it doesn't emit or absorb light, so it is detected only by its gravitational effects, for example stars at the edges of galaxies orbiting faster than the visible mass can explain.",
   "Observations also suggest the expansion is accelerating (attributed to 'dark energy'), adding to the uncertainty about the universe's ultimate fate."
  ],
  "examples": [
   {
    "q": "Estimate the age of the universe if H₀ = 2.3 × 10⁻¹⁸ s⁻¹.",
    "steps": [
     "t ≈ 1/H₀ = 1 ÷ 2.3 × 10⁻¹⁸ = 4.3 × 10¹⁷ s.",
     "In years: 4.3 × 10¹⁷ ÷ 3.15 × 10⁷ = 1.4 × 10¹⁰ years."
    ]
   }
  ],
  "terms": [
   "Hubble constant",
   "age of the universe",
   "critical density",
   "dark matter",
   "open and closed universe"
  ],
  "examiner": [
   "t = 1/H₀",
   "the value of H₀ is uncertain because distances to galaxies are hard to measure",
   "the ultimate fate depends on the density of the universe",
   "dark matter can only be detected by its gravitational effects"
  ],
  "mistake": "Confusing solar mass with dark matter, or bringing in Doppler or Hubble details when the question is about the evidence for dark matter from orbital speeds.",
  "questions": [
   {
    "q": "The Hubble constant is measured as 70 km s⁻¹ Mpc⁻¹. Calculate the age of the universe in years. (1 Mpc = 3.09 × 10²² m)",
    "marks": 3,
    "ms": [
     "H₀ = 70 000 ÷ 3.09 × 10²² (= 2.27 × 10⁻¹⁸ s⁻¹) (1)",
     "t = 1/H₀ (= 4.4 × 10¹⁷ s) (1)",
     "t = 1.4 × 10¹⁰ years (1)"
    ],
    "kind": "calc",
    "ans": "1.4 × 10¹⁰ years",
    "check": {
     "v": [
      14013600000.0
     ],
     "unit": "years",
     "sf": 2
    },
    "worked": [
     "H₀ = 70 × 10³ m s⁻¹ ÷ 3.09 × 10²² m = 2.27 × 10⁻¹⁸ s⁻¹.",
     "t = 1/H₀ = 4.41 × 10¹⁷ s.",
     "In years: 4.41 × 10¹⁷ ÷ 3.15 × 10⁷ = 1.4 × 10¹⁰ years."
    ]
   },
   {
    "q": "Explain why the ultimate fate of the universe is uncertain.",
    "marks": 3,
    "ms": [
     "The fate depends on the average density of the universe compared with the critical density (1)",
     "Much of the mass is dark matter, which can't be seen, so the density is uncertain (1)",
     "The Hubble constant / expansion rate is uncertain (and the expansion seems to be accelerating) (1)"
    ],
    "kind": "explain",
    "ans": "It depends on the universe's density, which is uncertain because of dark matter; H₀ and the expansion rate are also uncertain.",
    "worked": [
     "Whether gravity can halt the expansion depends on the average density compared with the critical density.",
     "Dark matter can only be detected by its gravity, so the total density is hard to measure.",
     "The expansion rate (H₀) is itself uncertain, and evidence that the expansion is accelerating adds further uncertainty."
    ]
   }
  ]
 }
});
window.MCQ_PHYS = window.MCQ_PHYS || {};
Object.assign(MCQ_PHYS, {
 "ph-therm.0": [
  "What is the unit of specific latent heat?",
  [
   "J kg⁻¹",
   "J kg⁻¹ K⁻¹",
   "J K⁻¹",
   "W kg⁻¹"
  ],
  0,
  "L = ΔE/Δm: joules per kilogram. There's no temperature in it, because the temperature doesn't change during a change of state."
 ],
 "ph-therm.1": [
  "In calibrating a thermistor, why is the water stirred?",
  [
   "So the water, thermometer and thermistor are all at the same temperature",
   "To cool the thermistor",
   "To increase the thermistor's resistance",
   "To stop the water boiling"
  ],
  0,
  "Stirring removes hot and cold spots, so the thermometer reading is the temperature of the thermistor."
 ],
 "ph-therm.2": [
  "At absolute zero, what is true of the molecules of a substance?",
  [
   "Their kinetic energy is a minimum",
   "Their potential energy is zero",
   "They have the most internal energy",
   "They move at the speed of light"
  ],
  0,
  "Absolute zero, 0 K or −273 °C, is the temperature at which the molecules have the least possible kinetic energy."
 ],
 "ph-therm.3": [
  "A fixed mass of gas is heated at constant volume from 27 °C to 127 °C. Its pressure is multiplied by...",
  [
   "4/3",
   "127/27",
   "100",
   "3/4"
  ],
  0,
  "p ∝ T in kelvin: 400 K ÷ 300 K = 4/3. Using °C would give 127/27, which is wrong."
 ],
 "ph-therm.4": [
  "The absolute temperature of a gas is doubled. What happens to the r.m.s. speed of its molecules?",
  [
   "It increases by a factor of √2",
   "It doubles",
   "It quadruples",
   "It is unchanged"
  ],
  0,
  "Mean KE ∝ T, so ⟨c²⟩ doubles and c_rms = √⟨c²⟩ increases by √2."
 ],
 "ph-nuc.0": [
  "Why is the mass of a nucleus less than the total mass of its separate nucleons?",
  [
   "Energy (and so mass) was released when the nucleons bound together",
   "Electrons were lost",
   "Some nucleons turned into energy",
   "Neutrons have no mass inside a nucleus"
  ],
  0,
  "Forming a nucleus releases the binding energy; by ΔE = c²Δm that energy carries away mass, so the nucleus has a mass deficit."
 ],
 "ph-nuc.1": [
  "Which nucleus has about the highest binding energy per nucleon?",
  [
   "Iron-56",
   "Hydrogen-2",
   "Uranium-235",
   "Helium-3"
  ],
  0,
  "The curve peaks near iron-56, which is why fusion releases energy up to iron and fission releases energy for heavier nuclei."
 ],
 "ph-nuc.2": [
  "In β⁻ decay, what happens to the proton number of the nucleus?",
  [
   "It increases by 1",
   "It decreases by 1",
   "It decreases by 2",
   "It stays the same"
  ],
  0,
  "A neutron changes into a proton, emitting an electron, so Z increases by 1 and A is unchanged."
 ],
 "ph-nuc.3": [
  "What fraction of a radioactive sample remains after three half-lives?",
  [
   "1/8",
   "1/3",
   "1/6",
   "1/9"
  ],
  0,
  "Each half-life halves what is left: ½ × ½ × ½ = 1/8."
 ],
 "ph-osc.0": [
  "Where is the acceleration of an object in SHM greatest?",
  [
   "At maximum displacement",
   "At the equilibrium position",
   "Halfway between",
   "It is constant throughout"
  ],
  0,
  "a = −ω²x, so the acceleration is largest where the displacement is largest. At equilibrium a = 0 and the speed is greatest."
 ],
 "ph-osc.1": [
  "The mass of a pendulum bob is doubled. What happens to its period?",
  [
   "It is unchanged",
   "It doubles",
   "It increases by √2",
   "It halves"
  ],
  0,
  "T = 2π√(l/g) has no mass in it. Doubling a spring's mass, by contrast, would increase its period by √2."
 ],
 "ph-osc.2": [
  "In SHM, what is the phase difference between displacement and acceleration?",
  [
   "π rad (half a cycle)",
   "π/2 rad",
   "0",
   "2π rad"
  ],
  0,
  "a = −ω²x: the acceleration is always opposite in sign to the displacement, so they are half a cycle out of phase."
 ],
 "ph-osc.3": [
  "Soldiers break step when marching over a bridge. Why?",
  [
   "To avoid driving the bridge at its natural frequency, which could cause resonance",
   "To reduce their weight on the bridge",
   "To increase damping",
   "To make the bridge oscillate freely"
  ],
  0,
  "Marching in step is a periodic driving force. If its frequency matched the bridge's natural frequency, the amplitude could become dangerously large."
 ],
 "ph-astro.0": [
  "At a distance of 2R from the centre of a planet of radius R, how does g compare with its surface value g₀?",
  [
   "g₀/4",
   "g₀/2",
   "2g₀",
   "g₀"
  ],
  0,
  "g ∝ 1/r². Doubling the distance from the centre (R to 2R) makes g one quarter."
 ],
 "ph-astro.1": [
  "What is the gravitational potential at an infinite distance from a planet?",
  [
   "Zero",
   "Infinite",
   "−GM",
   "Equal to the surface value"
  ],
  0,
  "Potential is defined as zero at infinity. Closer to the planet it becomes more negative, because work is needed to move a mass away."
 ],
 "ph-astro.2": [
  "A satellite moves to an orbit of larger radius. What happens to its orbital speed?",
  [
   "It decreases",
   "It increases",
   "It stays the same",
   "It depends on the satellite's mass"
  ],
  0,
  "v = √(GM/r), so a larger r means a lower speed. The satellite's own mass cancels out."
 ],
 "ph-astro.3": [
  "Star A has twice the surface temperature of star B and the same radius. How do their luminosities compare?",
  [
   "L_A = 16 L_B",
   "L_A = 2 L_B",
   "L_A = 4 L_B",
   "L_A = 8 L_B"
  ],
  0,
  "L = σAT⁴: with the same A, doubling T multiplies L by 2⁴ = 16."
 ],
 "ph-astro.4": [
  "What is a standard candle?",
  [
   "An astronomical object of known luminosity",
   "A star with a parallax of one arcsecond",
   "A star at a distance of 1 parsec",
   "An object whose temperature is known from Wien's law"
  ],
  0,
  "If the luminosity is known, measuring the intensity received gives the distance from I = L/4πd²."
 ],
 "ph-astro.5": [
  "Where are red giants found on an HR diagram?",
  [
   "Top right: cool and luminous",
   "Bottom left: hot and dim",
   "Top left: hot and luminous",
   "Bottom right: cool and dim"
  ],
  0,
  "Red giants are cool (to the right, since temperature decreases to the right) but very luminous because they are huge."
 ],
 "ph-astro.6": [
  "A spectral line from a star is observed at a shorter wavelength than in the laboratory. What does this show?",
  [
   "The star is moving towards us",
   "The star is moving away from us",
   "The star is hotter than expected",
   "The star is very distant"
  ],
  0,
  "A shorter observed wavelength is a blueshift: the source is approaching. Redshift (longer wavelength) means receding."
 ],
 "ph-astro.7": [
  "What is the main evidence for dark matter?",
  [
   "Stars in the outer parts of galaxies orbit faster than the visible mass can explain",
   "Distant galaxies are redshifted",
   "The cosmic microwave background",
   "Stars have line spectra"
  ],
  0,
  "The orbital speeds of outer stars imply far more mass than we can see, so there must be matter that gives no light: dark matter."
 ]
});
