/* -----------------------------------------------------------------------
   PHYSICS: EXAM-DEMAND ADDITIONS (v5.7 teacher review)
   Added after reading 24 full Pearson mark schemes for WPH11, WPH12,
   WPH14 and WPH15 (October 2023 to June 2025). In those papers 11 to 13%
   of marks are multiple choice, 37% (AS) to 61% (A2) are calculations,
   many of them 4 to 6 marks with several steps, and every paper has at
   least one 6-mark answer marked for indicative content and for a
   coherent, linked answer. The AS papers give 16 to 22% of their marks
   to these long answers. The app had one Physics question above 4 marks.
   These questions fill that gap. All are original, written for this app.

   Each question is APPENDED to its lesson, so saved scores (stored by
   question number) never move. Extra fields:
     levels : "physics" marks the 6-mark answers; the mark scheme lists
              the indicative content and says how Pearson marks it
     n      : the lesson notes that explain the question
     check  : the final answer, read by the physics answer checker
   ----------------------------------------------------------------------- */
(function () {
  const add = (id, qs, examples) => {
    const L = LESSONS["ph-" + id];
    if (!L) throw new Error("exam-physics: no lesson ph-" + id);
    // A 6-mark answer's model solution is its indicative content, written as linked steps.
    for (const q of qs) if (q.levels && !q.worked) {
      q.ans = q.ans || "A linked answer covering the six points in the mark scheme.";
      q.worked = ["A full-mark answer makes these points in a logical order, linking each to the next:", ...q.ms];
    }
    L.questions.push(...qs);
    if (examples) L.examples = (L.examples || []).concat(examples);
  };
  const IC = "physics";

  /* ===================== Unit 1: Mechanics and materials ===================== */
  add("mech.0", [
    { q: "A driver travelling at 27 m s⁻¹ sees a fallen tree 90 m ahead. Her reaction time is 0.70 s and the car then decelerates uniformly at 6.5 m s⁻². Determine whether the car stops before it reaches the tree.", marks: 5, kind: "calc", n: [0, 2],
      ms: ["Thinking distance = 27 × 0.70 = 18.9 m (1)", "Use of v² = u² + 2as with v = 0 (1)", "Braking distance = 27² ÷ (2 × 6.5) = 56.1 m (1)", "Total stopping distance = 75 m (1)", "75 m < 90 m, so the car stops about 15 m before the tree (1)"],
      ans: "75 m (stops 15 m short)", check: { v: [74.9769], unit: "m", sf: 2 },
      worked: ["During the reaction time the speed is constant: 27 × 0.70 = 18.9 m.", "Braking: \\(0 = 27^2 - 2(6.5)s\\), so \\(s = \\dfrac{729}{13} = 56.1\\) m.", "Total = 18.9 + 56.1 = 75.0 m, which is less than 90 m, so the car stops about 15 m short of the tree."] }
  ]);

  add("mech.1", [
    { q: "A train starts from rest and accelerates uniformly at 0.40 m s⁻² for 50 s. It then travels at constant speed for 120 s and finally decelerates uniformly to rest in 40 s. Sketch the velocity–time graph and use it to calculate the average speed for the whole journey.", marks: 4, kind: "calc", n: [1, 4],
      ms: ["Top speed = 0.40 × 50 = 20 m s⁻¹ (1)", "Distance = area under graph: 500 + 2400 + 400 (1)", "= 3300 m (1)", "Average speed = 3300 ÷ 210 = 16 m s⁻¹ (1)"],
      ans: "16 m s⁻¹ (15.7)", check: { v: [15.7143], unit: "m s^-1", sf: 2 },
      worked: ["v = u + at = 0 + 0.40 × 50 = 20 m s⁻¹.", "Areas: triangle ½ × 50 × 20 = 500 m; rectangle 120 × 20 = 2400 m; triangle ½ × 40 × 20 = 400 m. Total 3300 m.", "Total time = 50 + 120 + 40 = 210 s, so average speed = 3300 ÷ 210 = 15.7 m s⁻¹, about 16 m s⁻¹."] }
  ]);

  add("mech.2", [
    { q: "A sign of mass 12 kg hangs at rest from two cables. Cable A makes an angle of 30° with the horizontal and cable B makes an angle of 50° with the horizontal, on the other side. Calculate the tension in each cable.", marks: 5, kind: "calc", n: [1, 4],
      ms: ["Weight = 12 × 9.81 = 118 N (1)", "Horizontal: T_A cos 30° = T_B cos 50° (1)", "Vertical: T_A sin 30° + T_B sin 50° = 118 N (1)", "T_B = 104 N (1)", "T_A = 77 N (1)"],
      ans: "T_A = 77 N, T_B = 104 N", check: { v: [76.8363, 103.521], unit: "", sf: 2, hint: "T_A then T_B, e.g. 50 N, 60 N", anyUnit: true },
      worked: ["The sign is in equilibrium, so the horizontal components cancel and the vertical components add up to the weight, 117.7 N.", "Horizontal: \\(T_A\\cos 30° = T_B\\cos 50°\\), so \\(T_A = 0.742\\,T_B\\).", "Vertical: \\(0.742T_B \\times 0.5 + 0.766T_B = 117.7\\), so \\(1.137T_B = 117.7\\) and \\(T_B = 104\\) N.", "\\(T_A = 0.742 \\times 104 = 77\\) N. The steeper cable takes more of the weight."] }
  ]);

  add("mech.3", [
    { q: "A footballer kicks a ball from the ground at 18 m s⁻¹ at 40° above the horizontal towards a wall 25 m away. Show that the ball takes about 1.8 s to reach the wall, and calculate how high above the ground it hits the wall. Ignore air resistance.", marks: 5, kind: "calc", n: [1, 2],
      ms: ["Horizontal component = 18 cos 40° = 13.8 m s⁻¹ (1)", "t = 25 ÷ 13.8 = 1.81 s (1)", "Vertical component = 18 sin 40° = 11.6 m s⁻¹ (1)", "Use of s = ut + ½at² with a = −9.81 m s⁻² (1)", "Height = 4.9 m (1)"],
      ans: "4.9 m", check: { v: [4.85374], unit: "m", sf: 2 },
      worked: ["\\(u_x = 18\\cos 40° = 13.79\\) m s⁻¹, constant, so \\(t = 25 \\div 13.79 = 1.81\\) s.", "\\(u_y = 18\\sin 40° = 11.57\\) m s⁻¹.", "\\(s = 11.57 \\times 1.81 - \\tfrac{1}{2} \\times 9.81 \\times 1.81^2 = 20.98 - 16.12 = 4.9\\) m."] }
  ]);

  add("mech.4", [
    { q: "A skydiver jumps from a stationary balloon. Some time later she opens her parachute and she lands soon after. Explain how her velocity changes from the moment she jumps until just before she lands. Refer to the forces acting on her.", marks: 6, kind: "explain", levels: IC, n: [3, 4],
      ms: ["At the start the only force is her weight, so she accelerates at g (9.81 m s⁻²)", "As her speed increases, air resistance (drag) increases", "The resultant force (weight − drag) decreases, so her acceleration decreases", "When drag equals weight the resultant force is zero, so she falls at terminal velocity", "Opening the parachute increases the drag, so the resultant force is upwards and she decelerates", "Drag falls as she slows until it again equals her weight: a new, lower terminal velocity"] },
    { q: "A 3.0 kg block on a horizontal table is joined by a light string over a smooth pulley to a 2.0 kg mass hanging freely. A constant frictional force of 4.0 N acts on the block. The system is released from rest. Calculate the acceleration of the system and the tension in the string.", marks: 4, kind: "calc", n: [0, 3],
      ms: ["Resultant force on the system = 2.0 × 9.81 − 4.0 = 15.6 N (1)", "a = 15.6 ÷ 5.0 = 3.1 m s⁻² (1)", "For the hanging mass: 2.0 × 9.81 − T = 2.0 × a (1)", "T = 13 N (1)"],
      ans: "a = 3.1 m s⁻², T = 13 N", check: { v: [3.124, 13.372], unit: "", sf: 2, hint: "a then T, e.g. 2.0 m/s², 15 N", anyUnit: true },
      worked: ["Treat both masses together (5.0 kg). Driving force = weight of hanging mass = 19.62 N; friction opposes with 4.0 N.", "\\(a = \\dfrac{19.62 - 4.0}{5.0} = 3.12\\) m s⁻².", "Free-body diagram for the hanging mass alone: \\(mg - T = ma\\), so \\(T = 2.0(9.81 - 3.12) = 13.4\\) N, about 13 N."] }
  ]);

  add("mech.7", [
    { q: "A bullet of mass 12 g is fired horizontally at 350 m s⁻¹ into a wooden block of mass 2.0 kg hanging at rest on long strings. The bullet stays in the block. Calculate the maximum height the block rises, and explain why kinetic energy is not conserved in the collision.", marks: 5, kind: "calc", n: [1, 3],
      ms: ["Momentum before = 0.012 × 350 = 4.2 kg m s⁻¹ (1)", "Velocity after = 4.2 ÷ 2.012 = 2.09 m s⁻¹ (1)", "Use of ½mv² = mgh (1)", "h = 0.22 m (1)", "Most of the kinetic energy is transferred to thermal energy (and sound) as the bullet deforms the wood, so the collision is inelastic (1)"],
      ans: "0.22 m", check: { v: [0.222097], unit: "m", sf: 2 },
      worked: ["Momentum is conserved in the collision: 0.012 × 350 = 2.012 × v, so v = 2.09 m s⁻¹.", "After the collision, energy is conserved as the block swings up: \\(h = \\dfrac{v^2}{2g} = \\dfrac{2.09^2}{19.62} = 0.22\\) m.", "Kinetic energy before = 735 J, after = 4.4 J. The rest is transferred to thermal energy and sound."] }
  ]);

  add("mech.8", [
    { q: "A uniform plank is 4.0 m long and weighs 300 N. It rests on two trestles, one 0.50 m from the left end and one 3.0 m from the left end. A painter of weight 700 N walks along the plank from the left. Calculate how far from the left end she can walk before the plank starts to tip.", marks: 5, kind: "calc", n: [2, 4, 5],
      ms: ["The plank's weight acts at its centre, 2.0 m from the left end (1)", "On the point of tipping the force from the left trestle is zero, so take moments about the right trestle (1)", "Anticlockwise moment of plank = 300 × 1.0 = 300 N m (1)", "700 × x = 300, so x = 0.43 m beyond the right trestle (1)", "Distance from the left end = 3.4 m (1)"],
      ans: "3.4 m", check: { v: [3.42857], unit: "m", sf: 2 },
      worked: ["When the plank is about to tip it pivots on the right trestle and the left trestle pushes with zero force.", "Moments about the right trestle: the plank's weight acts 1.0 m to its left, giving 300 × 1.0 = 300 N m.", "The painter, x beyond the trestle, gives 700x. Balance: 700x = 300, so x = 0.43 m.", "She can reach 3.0 + 0.43 = 3.4 m from the left end."] }
  ], [
    { q: "A uniform beam 6.0 m long weighing 400 N is supported at its two ends. A 900 N load sits 1.5 m from the left end. Find the force from each support.", steps: ["Take moments about the left end, so the unknown left force has no moment.", "Clockwise: 900 × 1.5 + 400 × 3.0 = 1350 + 1200 = 2550 N m. Anticlockwise: R × 6.0.", "R = 2550 ÷ 6.0 = 425 N at the right end.", "Vertical forces balance: left support = 900 + 400 − 425 = 875 N."] }
  ]);

  add("mech.11", [
    { q: "A child pulls a sledge 50 m across level snow in 40 s at a steady speed, using a rope at 30° to the horizontal. The tension in the rope is 80 N. Calculate the work done by the child and her useful power output.", marks: 4, kind: "calc", n: [0, 1],
      ms: ["Horizontal component = 80 cos 30° = 69.3 N (1)", "Work done = 69.3 × 50 = 3500 J (1)", "Power = work ÷ time (1)", "= 87 W (1)"],
      ans: "3500 J, 87 W", check: { v: [3464.1, 86.6025], unit: "", sf: 2, hint: "work then power, e.g. 1200 J, 30 W", anyUnit: true },
      worked: ["Only the component of the force along the motion does work: 80 cos 30° = 69.3 N.", "W = Fs = 69.3 × 50 = 3460 J, about 3500 J.", "P = W ÷ t = 3460 ÷ 40 = 87 W."] }
  ]);

  add("mat.0", [
    { q: "A metal object weighs 5.0 N in air. When it hangs fully submerged in water from a newton meter, the reading is 3.2 N. Calculate the density of the metal. (Density of water = 1000 kg m⁻³)", marks: 4, kind: "calc", n: [0, 2],
      ms: ["Upthrust = 5.0 − 3.2 = 1.8 N (1)", "Upthrust = weight of water displaced, so volume = 1.8 ÷ (1000 × 9.81) = 1.83 × 10⁻⁴ m³ (1)", "Mass = 5.0 ÷ 9.81 = 0.51 kg (1)", "ρ = 2800 kg m⁻³ (1)"],
      ans: "2800 kg m⁻³", check: { v: [2777.78], unit: "kg m^-3", sf: 2 },
      worked: ["The newton meter reading falls by the upthrust: 1.8 N.", "Upthrust = ρ_water V g, so \\(V = \\dfrac{1.8}{1000 \\times 9.81} = 1.83 \\times 10^{-4}\\) m³.", "Mass = 5.0 ÷ 9.81 = 0.510 kg, so ρ = 0.510 ÷ 1.83 × 10⁻⁴ = 2780 kg m⁻³, about 2800 kg m⁻³ (the g's cancel: ρ = 1000 × 5.0 ÷ 1.8)."] }
  ]);

  add("mat.1", [
    { q: "Describe how to determine the viscosity of a liquid using the falling-ball method (core practical 2). Your answer should include the measurements needed and how the result is calculated.", marks: 6, kind: "practical", levels: IC, n: [3, 4, 5],
      ms: ["Measure the diameter of the ball with a micrometer (several readings, average) to find r", "Drop the ball into a tall tube of the liquid; time it between two marks (light gates, or a video with a scale) well below the surface", "Check terminal velocity: time it over two equal intervals and check the times are equal", "Terminal velocity v = distance between the marks ÷ time; repeat and take a mean", "Find the densities of the ball and liquid (mass and volume) so weight and upthrust can be calculated", "At terminal velocity weight = upthrust + 6πηrv, so η = (W − U) ÷ 6πrv; keep the temperature constant"] },
    { q: "A steel ball of radius 1.0 mm falls through glycerol. Density of steel = 7800 kg m⁻³, density of glycerol = 1260 kg m⁻³, viscosity of glycerol = 1.4 Pa s. Calculate the terminal velocity of the ball.", marks: 5, kind: "calc", n: [0, 3],
      ms: ["Volume = 4/3 π r³ = 4.19 × 10⁻⁹ m³ (1)", "Weight = 3.21 × 10⁻⁴ N and upthrust = 5.18 × 10⁻⁵ N (1)", "Weight = upthrust + 6πηrv at terminal velocity (1)", "v = (W − U) ÷ 6πηr (1)", "v = 0.010 m s⁻¹ (1)"],
      ans: "0.010 m s⁻¹", check: { v: [0.0101837], unit: "m s^-1", sf: 2 },
      worked: ["\\(V = \\tfrac{4}{3}\\pi(1.0\\times10^{-3})^3 = 4.19 \\times 10^{-9}\\) m³.", "W = 7800 × 4.19 × 10⁻⁹ × 9.81 = 3.21 × 10⁻⁴ N; U = 1260 × 4.19 × 10⁻⁹ × 9.81 = 5.18 × 10⁻⁵ N.", "\\(v = \\dfrac{W - U}{6\\pi\\eta r} = \\dfrac{2.69 \\times 10^{-4}}{6\\pi \\times 1.4 \\times 1.0\\times10^{-3}} = 0.010\\) m s⁻¹."] }
  ]);

  add("mat.3", [
    { q: "Describe how to determine the Young modulus of a metal in the form of a wire (core practical 3). Include how you would make your result as accurate as possible.", marks: 6, kind: "practical", levels: IC, n: [5],
      ms: ["Use a long, thin wire (about 2 m) clamped at one end, passing over a pulley, with a marker against a fixed scale (or a Searle's apparatus with a vernier)", "Measure the original length to the marker with a metre rule / tape", "Measure the diameter with a micrometer at several points and orientations; average and find A = πd²/4", "Add masses in equal steps and record the extension each time (also on unloading)", "Plot force against extension; use the straight-line (elastic) region: gradient = F/Δx", "E = gradient × L ÷ A; wear goggles in case the wire snaps"] },
    { q: "A student carries out core practical 3 with a wire of length 2.50 m and diameter 0.38 mm. Use the results to calculate the Young modulus of the metal.", table: { cap: "Results", head: ["Load / N", "0", "10", "20", "30", "40"], rows: [["Extension / mm", "0", "1.10", "2.20", "3.31", "4.41"]] }, marks: 5, kind: "calc", n: [0, 1, 2],
      ms: ["A = π(0.19 × 10⁻³)² = 1.13 × 10⁻⁷ m² (1)", "Gradient of F against Δx (or use of a pair of values) = 40 ÷ 4.41 × 10⁻³ (1)", "= 9.1 × 10³ N m⁻¹ (1)", "Use of E = FL ÷ AΔx (1)", "E = 2.0 × 10¹¹ Pa (1)"],
      ans: "2.0 × 10¹¹ Pa", check: { v: [1.99942e11], unit: "Pa", sf: 2 },
      worked: ["The extension is proportional to the load, so the wire is still elastic.", "\\(A = \\pi r^2 = \\pi (0.19 \\times 10^{-3})^2 = 1.13 \\times 10^{-7}\\) m².", "Gradient = 40 ÷ 4.41 × 10⁻³ = 9070 N m⁻¹.", "\\(E = \\dfrac{FL}{A\\Delta x} = \\dfrac{9070 \\times 2.50}{1.13 \\times 10^{-7}} = 2.0 \\times 10^{11}\\) Pa (a typical value for steel)."] }
  ], [
    { q: "A brass wire 1.80 m long with a cross-sectional area of 2.0 × 10⁻⁷ m² stretches by 1.5 mm under a load of 18 N. Find the Young modulus.", steps: ["Stress = F ÷ A = 18 ÷ 2.0 × 10⁻⁷ = 9.0 × 10⁷ Pa.", "Strain = Δx ÷ L = 1.5 × 10⁻³ ÷ 1.80 = 8.33 × 10⁻⁴ (no unit).", "E = stress ÷ strain = 9.0 × 10⁷ ÷ 8.33 × 10⁻⁴ = 1.1 × 10¹¹ Pa."] }
  ]);

  add("wave.2", [
    { q: "Two loudspeakers connected to the same signal generator emit sound of frequency 680 Hz in phase. A student stands 4.25 m from one speaker and 5.00 m from the other. The speed of sound is 340 m s⁻¹. Determine whether the student hears a loud or a quiet sound, and explain why the sound is not completely silent in practice.", marks: 4, kind: "calc", n: [1, 3],
      ms: ["λ = 340 ÷ 680 = 0.50 m (1)", "Path difference = 0.75 m = 1.5λ (1)", "Waves arrive in antiphase, so destructive interference: a quiet sound (1)", "Not silent because the amplitudes are not equal (one wave travels further) / reflections from walls (1)"],
      ans: "Quiet: path difference = 1.5λ, so destructive interference" ,
      worked: ["λ = v ÷ f = 340 ÷ 680 = 0.50 m.", "Path difference = 5.00 − 4.25 = 0.75 m = 1.5 wavelengths.", "A half-wavelength odd multiple means the waves arrive in antiphase, so they interfere destructively: a minimum.", "The further wave has a smaller amplitude, so the cancellation is not complete; reflections also add sound."] }
  ]);

  add("wave.3", [
    { q: "Explain how a stationary wave is formed on a string fixed at both ends, and describe how core practical 5 can be used to investigate how the frequency of the fundamental mode depends on the tension.", marks: 6, kind: "practical", levels: IC, n: [0, 1, 4, 5],
      ms: ["Waves travel along the string and reflect at the fixed ends", "Two waves of the same frequency (and amplitude) travel in opposite directions and superpose", "Nodes form where they always cancel (including the fixed ends); antinodes where they reinforce", "Vibration generator near one end driven by a signal generator; string over a pulley with hanging masses to set the tension T = mg", "Keep the length (and the string) constant; adjust the frequency until the largest single loop is seen and record f", "Repeat for different masses; plot f against √T, which should be a straight line through the origin"] },
    { q: "A guitar string 0.80 m long vibrates in its fundamental mode at 196 Hz. Its mass per unit length is 1.2 × 10⁻³ kg m⁻¹. Calculate the tension in the string.", marks: 4, kind: "calc", n: [3, 4],
      ms: ["In the fundamental mode λ = 2L = 1.60 m (1)", "v = fλ = 196 × 1.60 = 314 m s⁻¹ (1)", "Use of v = √(T/μ) (1)", "T = 120 N (118 N) (1)"],
      ans: "120 N (118 N)", check: { v: [118.014], unit: "N", sf: 2 },
      worked: ["The fundamental has a node at each end and one antinode, so λ = 2L = 1.60 m.", "v = fλ = 196 × 1.60 = 313.6 m s⁻¹.", "\\(T = \\mu v^2 = 1.2 \\times 10^{-3} \\times 313.6^2 = 118\\) N."] }
  ]);

  add("wave.5", [
    { q: "An optical fibre has a core of refractive index 1.52 and a cladding of refractive index 1.46. Calculate the critical angle at the core–cladding boundary, and the largest angle of incidence at which light entering the flat end of the fibre from air will be totally internally reflected inside it. State one reason the cladding is used.", marks: 5, kind: "calc", n: [1, 3, 4],
      ms: ["sin C = 1.46 ÷ 1.52 (1)", "C = 74° (73.8°) (1)", "Angle of refraction at the end = 90° − 73.8° = 16.2° (1)", "1.00 × sin θ = 1.52 × sin 16.2°, so θ = 25° (1)", "Cladding protects the core from scratches / stops light crossing between touching fibres (1)"],
      ans: "25° (C = 74°)", check: { v: [25.0145], unit: "°", sf: 2 },
      worked: ["At the core–cladding boundary, \\(\\sin C = \\dfrac{n_2}{n_1} = \\dfrac{1.46}{1.52}\\), so C = 73.8°.", "For the ray to meet the side at C or more, the angle of refraction at the end must be at most 90° − 73.8° = 16.2°.", "Snell's law at the end: \\(\\sin\\theta = 1.52\\sin 16.2° = 0.422\\), so θ = 25°."] }
  ], [
    { q: "Light passes from glass (n = 1.50) into water (n = 1.33). Find the critical angle.", steps: ["Total internal reflection is only possible going from the higher to the lower refractive index, which is the case here.", "\\(n_1 \\sin C = n_2 \\sin 90°\\), so \\(\\sin C = \\dfrac{1.33}{1.50} = 0.887\\).", "C = 62°."] }
  ]);

  add("wave.7", [
    { q: "White light (wavelengths 400 nm to 700 nm) falls normally on a diffraction grating. Show that the second-order and third-order spectra overlap.", marks: 3, kind: "calc", n: [2, 4],
      ms: ["d sin θ = nλ, so sin θ is proportional to nλ for a given grating (1)", "2nd-order red: nλ = 2 × 700 = 1400 nm; 3rd-order violet: 3 × 400 = 1200 nm (1)", "1200 < 1400, so the 3rd-order violet is at a smaller angle than the 2nd-order red: the spectra overlap (1)"],
      ans: "3rd-order violet (nλ = 1200 nm) lies inside the 2nd-order spectrum (red edge 1400 nm)",
      worked: ["For one grating, the angle depends only on nλ.", "The second-order spectrum ends (red) at nλ = 1400 nm; the third-order spectrum starts (violet) at nλ = 1200 nm.", "Since 1200 nm < 1400 nm, the third order starts before the second order has ended: they overlap."] }
  ]);

  add("wave.8", [
    { q: "In an electron diffraction tube, rings are seen when the electrons have a de Broglie wavelength of 1.5 × 10⁻¹⁰ m. Calculate the speed of the electrons and the accelerating potential difference.", marks: 4, kind: "calc", n: [1, 2],
      ms: ["Use of λ = h/mv (1)", "v = 4.9 × 10⁶ m s⁻¹ (1)", "Use of eV = ½mv² (1)", "V = 67 V (1)"],
      ans: "67 V (v = 4.9 × 10⁶ m s⁻¹)", check: { v: [67.0156], unit: "V", sf: 2 },
      worked: ["\\(v = \\dfrac{h}{m\\lambda} = \\dfrac{6.63 \\times 10^{-34}}{9.11 \\times 10^{-31} \\times 1.5 \\times 10^{-10}} = 4.85 \\times 10^6\\) m s⁻¹.", "Kinetic energy = ½mv² = 1.07 × 10⁻¹⁷ J.", "V = E ÷ e = 1.07 × 10⁻¹⁷ ÷ 1.60 × 10⁻¹⁹ = 67 V."] }
  ]);

  add("wave.11", [
    { q: "Explain how the photoelectric effect provides evidence for the particle nature of light, and why a wave model cannot explain the observations.", marks: 6, kind: "explain", levels: IC, n: [0, 1, 3, 4],
      ms: ["Light is made of photons, each with energy E = hf", "One photon is absorbed by one electron", "An electron is emitted only if hf ≥ the work function φ, so there is a threshold frequency", "Wave model: energy depends on intensity, so any frequency should eventually release electrons, but below the threshold none are released at any intensity", "Wave model predicts a delay while energy builds up, but emission is instantaneous", "Maximum kinetic energy = hf − φ depends on frequency, not intensity; intensity only changes the number of photons, so the rate of emission"] },
    { q: "Ultraviolet light of wavelength 250 nm shines on a metal with a work function of 4.3 eV. Calculate the maximum speed of the photoelectrons.", marks: 5, kind: "calc", n: [2],
      ms: ["E = hc/λ = 7.96 × 10⁻¹⁹ J (1)", "Conversion: = 4.97 eV, or φ = 6.88 × 10⁻¹⁹ J (1)", "Ek max = hf − φ = 0.67 eV = 1.08 × 10⁻¹⁹ J (1)", "Use of Ek = ½mv² (1)", "v = 4.9 × 10⁵ m s⁻¹ (1)"],
      ans: "4.9 × 10⁵ m s⁻¹", check: { v: [486029], unit: "m s^-1", sf: 2 },
      worked: ["\\(E = \\dfrac{hc}{\\lambda} = \\dfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{250 \\times 10^{-9}} = 7.96 \\times 10^{-19}\\) J = 4.97 eV.", "Ek max = 4.97 − 4.3 = 0.67 eV = 0.67 × 1.60 × 10⁻¹⁹ = 1.08 × 10⁻¹⁹ J.", "\\(v = \\sqrt{\\dfrac{2E_k}{m}} = \\sqrt{\\dfrac{2 \\times 1.08 \\times 10^{-19}}{9.11 \\times 10^{-31}}} = 4.9 \\times 10^5\\) m s⁻¹."] }
  ], [
    { q: "Photons of energy 3.5 eV release photoelectrons with a maximum kinetic energy of 1.2 eV. Find the work function and the threshold frequency.", steps: ["hf = φ + Ek max, so φ = 3.5 − 1.2 = 2.3 eV.", "In joules: 2.3 × 1.60 × 10⁻¹⁹ = 3.68 × 10⁻¹⁹ J.", "Threshold frequency f₀ = φ ÷ h = 3.68 × 10⁻¹⁹ ÷ 6.63 × 10⁻³⁴ = 5.6 × 10¹⁴ Hz."] }
  ]);

  /* ===================== Unit 2: Waves and electricity ===================== */
  add("elec.4", [
    { q: "Describe how to determine the resistivity of a metal in the form of a wire (core practical 7). Include how you would make your result accurate.", marks: 6, kind: "practical", levels: IC, n: [3, 4],
      ms: ["Measure the diameter with a micrometer at several points along the wire and in different orientations; average and calculate A = πd²/4", "Connect the wire in a circuit with an ammeter in series and a voltmeter across a measured length (or use an ohmmeter)", "Measure the length between the contacts with a metre rule", "Find R = V/I for several different lengths", "Plot R against l: the gradient = ρ/A, so ρ = gradient × A", "Use a small current / switch off between readings so the wire does not heat up and change its resistance"] }
  ]);

  add("elec.7", [
    { q: "A battery of e.m.f. 12.0 V and internal resistance 0.50 Ω is connected to two 6.0 Ω resistors in parallel. Calculate the terminal p.d. and the power dissipated in each 6.0 Ω resistor.", marks: 5, kind: "calc", n: [1, 2],
      ms: ["External resistance = 3.0 Ω (1)", "I = ε ÷ (R + r) = 12.0 ÷ 3.5 = 3.43 A (1)", "Terminal p.d. = 12.0 − 3.43 × 0.50 = 10.3 V (1)", "Use of P = V²/R (or I²R with 1.71 A) (1)", "P = 18 W in each (1)"],
      ans: "10.3 V, 18 W", check: { v: [10.2857, 17.6327], unit: "", sf: 2, hint: "terminal p.d. then power, e.g. 9.0 V, 12 W", anyUnit: true },
      worked: ["Two 6.0 Ω in parallel: 1/R = 1/6 + 1/6, so R = 3.0 Ω.", "\\(I = \\dfrac{\\varepsilon}{R + r} = \\dfrac{12.0}{3.5} = 3.43\\) A.", "V = ε − Ir = 12.0 − 1.71 = 10.3 V.", "Each resistor has 10.3 V across it: P = V² ÷ R = 10.3² ÷ 6.0 = 17.6 W, about 18 W."] },
    { q: "Describe how to determine the e.m.f. and internal resistance of a cell (core practical 8). Explain how the results are used.", marks: 6, kind: "practical", levels: IC, n: [3, 4],
      ms: ["Connect the cell in series with an ammeter and a variable resistor; connect a voltmeter across the cell's terminals", "Change the variable resistance and record pairs of V and I", "Take a wide range of readings (at least 6) and repeat", "Plot V (y-axis) against I (x-axis), which gives a straight line because V = ε − Ir", "The y-intercept is the e.m.f.", "The gradient is −r; switch off between readings so the cell does not warm up and r stays constant"] }
  ]);

  add("elec.8", [
    { q: "The resistance of a metal wire increases as its temperature rises, but the resistance of an NTC thermistor decreases. Use the equation I = nqvA to explain both observations.", marks: 6, kind: "explain", levels: IC, n: [0, 1, 3],
      ms: ["In a metal, n (charge carrier density) is very large and stays about the same as the temperature rises", "The lattice ions vibrate with greater amplitude, so electrons collide with them more often", "The drift velocity v falls, so for the same p.d. the current falls and the resistance increases", "In a thermistor (semiconductor) n is small at room temperature", "As the temperature rises, energy releases many more charge carriers, so n increases greatly", "The increase in n outweighs the decrease in v, so the current rises and the resistance falls"] }
  ]);

  /* ===================== Unit 4: Further mechanics, fields and particles ===================== */
  add("fmech.0", [
    { q: "A footballer kicks a stationary ball of mass 0.45 kg. The force on the ball rises steadily from zero to 1200 N and then falls steadily back to zero; the contact lasts 0.040 s. Calculate the speed of the ball as it leaves the foot.", marks: 4, kind: "calc", n: [1],
      ms: ["Impulse = area under the force–time graph (1)", "= ½ × 1200 × 0.040 = 24 N s (1)", "Impulse = change in momentum = mv (1)", "v = 24 ÷ 0.45 = 53 m s⁻¹ (1)"],
      ans: "53 m s⁻¹", check: { v: [53.3333], unit: "m s^-1", sf: 2 },
      worked: ["The force–time graph is a triangle. Its area is the impulse: ½ × 1200 × 0.040 = 24 N s.", "The ball starts at rest, so its final momentum is 24 kg m s⁻¹.", "v = 24 ÷ 0.45 = 53 m s⁻¹."] }
  ]);

  add("fmech.1", [
    { q: "A snooker ball moving at 2.0 m s⁻¹ hits an identical stationary ball. After the collision the first ball moves at 30° to its original direction and the second ball moves at 60° to the original direction, on the other side. Calculate the speed of each ball after the collision, and determine whether the collision is elastic.", marks: 6, kind: "calc", n: [0, 1, 2],
      ms: ["Perpendicular to the original direction: m v₁ sin 30° = m v₂ sin 60° (1)", "Along the original direction: m × 2.0 = m v₁ cos 30° + m v₂ cos 60° (1)", "Solving: v₁ = 1.7 m s⁻¹ (1.73) (1)", "v₂ = 1.0 m s⁻¹ (1)", "Kinetic energy before = ½m(2.0)² = 2.0m; after = ½m(1.73² + 1.0²) = 2.0m (1)", "Kinetic energy is conserved, so the collision is elastic (1)"],
      ans: "v₁ = 1.7 m s⁻¹, v₂ = 1.0 m s⁻¹ (elastic)", check: { v: [1.73205, 1], unit: "", sf: 2, hint: "v₁ then v₂, e.g. 1.2 m/s, 0.80 m/s", anyUnit: true },
      worked: ["The masses are equal, so they cancel from every momentum equation.", "Perpendicular: \\(v_1 \\sin 30° = v_2 \\sin 60°\\), so \\(v_1 = 1.732\\,v_2\\).", "Along: \\(2.0 = v_1 \\cos 30° + v_2 \\cos 60° = 1.5v_2 + 0.5v_2 = 2.0v_2\\), so v₂ = 1.0 m s⁻¹ and v₁ = 1.73 m s⁻¹.", "Kinetic energy ∝ v²: before 4.0, after 3.0 + 1.0 = 4.0. Equal, so the collision is elastic (which is why the balls separate at 90°)."] }
  ], [
    { q: "A 2.0 kg trolley moving east at 3.0 m s⁻¹ collides with a 1.0 kg trolley moving north at 4.0 m s⁻¹. They stick together. Find their velocity.", steps: ["East momentum = 2.0 × 3.0 = 6.0 kg m s⁻¹. North momentum = 1.0 × 4.0 = 4.0 kg m s⁻¹.", "Total momentum = √(6.0² + 4.0²) = 7.2 kg m s⁻¹ at tan⁻¹(4.0 ÷ 6.0) = 34° north of east.", "v = 7.2 ÷ 3.0 = 2.4 m s⁻¹ at 34° north of east."] }
  ]);

  add("fmech.4", [
    { q: "A small mass of 0.20 kg on a string 0.80 m long moves in a horizontal circle as a conical pendulum, with the string at 25° to the vertical. Calculate the tension in the string, the speed of the mass and the time for one revolution.", marks: 6, kind: "calc", n: [1, 2],
      ms: ["Vertical: T cos 25° = mg, so T = 2.2 N (1)", "Radius r = 0.80 sin 25° = 0.34 m (1)", "Horizontal component T sin 25° provides the centripetal force (1)", "T sin 25° = mv²/r, giving v² = g r tan 25° (1)", "v = 1.2 m s⁻¹ (1)", "Period = 2πr ÷ v = 1.7 s (1)"],
      ans: "T = 2.2 N, v = 1.2 m s⁻¹, period = 1.7 s", check: { v: [2.16483, 1.24363, 1.70816], unit: "", sf: 2, hint: "tension, speed, period, e.g. 3.0 N, 2.0 m/s, 1.5 s", anyUnit: true },
      worked: ["There are only two forces: weight and tension. The vertical component of tension balances the weight: T = mg ÷ cos 25° = 1.962 ÷ 0.906 = 2.16 N.", "r = 0.80 sin 25° = 0.338 m.", "The horizontal component is the resultant, towards the centre: \\(T\\sin 25° = \\dfrac{mv^2}{r}\\). Dividing by the vertical equation: \\(v^2 = gr\\tan 25° = 9.81 \\times 0.338 \\times 0.466 = 1.55\\), so v = 1.24 m s⁻¹.", "Period = 2πr ÷ v = 2π × 0.338 ÷ 1.24 = 1.71 s."] },
    { q: "A car drives over a hump-back bridge whose top is part of a vertical circle of radius 30 m. Explain why the car may lose contact with the road at the top, and calculate the maximum speed at which it can cross without doing so.", marks: 4, kind: "calc", n: [4],
      ms: ["At the top, weight − normal force = mv²/r (resultant towards the centre) (1)", "As v increases the normal force decreases; contact is lost when it would be zero (1)", "Then mg = mv²/r, so v = √(gr) (1)", "v = 17 m s⁻¹ (1)"],
      ans: "17 m s⁻¹", check: { v: [17.1552], unit: "m s^-1", sf: 2 },
      worked: ["At the top the centre of the circle is below the car, so the resultant force must be downward: mg − R = mv²/r.", "R = mg − mv²/r falls as v rises. At the limit R = 0, so the weight alone provides the centripetal force.", "v = √(gr) = √(9.81 × 30) = 17 m s⁻¹."] }
  ]);

  add("field.0", [
    { q: "Two small charged spheres, A (+4.0 nC) and B (+9.0 nC), are 0.50 m apart. Calculate the distance from A of the point on the line between them where the electric field strength is zero.", marks: 4, kind: "calc", n: [3, 4],
      ms: ["Fields from A and B are opposite in direction between them, so set kQ_A/x² = kQ_B/(0.50 − x)² (1)", "(0.50 − x)/x = √(9.0/4.0) = 1.5 (1)", "Correct algebra: 0.50 = 2.5x (1)", "x = 0.20 m (1)"],
      ans: "0.20 m", check: { v: [0.2], unit: "m", sf: 2 },
      worked: ["Between two positive charges the fields point in opposite directions, so they can cancel.", "\\(\\dfrac{4.0}{x^2} = \\dfrac{9.0}{(0.50 - x)^2}\\), so \\(\\dfrac{0.50 - x}{x} = \\sqrt{\\dfrac{9.0}{4.0}} = 1.5\\).", "0.50 − x = 1.5x, so x = 0.20 m from A, nearer the smaller charge, as expected."] },
    { q: "A small charged sphere of mass 0.40 g hangs from an insulating thread in a uniform horizontal electric field of 2.0 × 10⁵ N C⁻¹. The thread makes an angle of 12° with the vertical. Draw a free-body diagram and calculate the charge on the sphere.", marks: 4, kind: "calc", n: [1],
      ms: ["Three forces: weight (down), tension (along thread), electric force (horizontal) (1)", "Horizontally T sin 12° = EQ; vertically T cos 12° = mg, so EQ = mg tan 12° (1)", "Q = (0.40 × 10⁻³ × 9.81 × tan 12°) ÷ 2.0 × 10⁵ (1)", "Q = 4.2 × 10⁻⁹ C (1)"],
      ans: "4.2 × 10⁻⁹ C", check: { v: [4.17036e-9], unit: "C", sf: 2 },
      worked: ["The sphere is in equilibrium under weight, tension and the electric force F = EQ.", "Dividing the horizontal equation by the vertical one: \\(\\tan 12° = \\dfrac{EQ}{mg}\\).", "\\(Q = \\dfrac{mg\\tan 12°}{E} = \\dfrac{3.92 \\times 10^{-3} \\times 0.213}{2.0 \\times 10^5} = 4.2 \\times 10^{-9}\\) C."] }
  ], [
    { q: "Find the electric field strength 0.30 m from a point charge of +6.0 nC, and the force on an electron placed there.", steps: ["\\(E = \\dfrac{kQ}{r^2} = \\dfrac{8.99 \\times 10^9 \\times 6.0 \\times 10^{-9}}{0.30^2} = 600\\) N C⁻¹, directed away from the charge.", "F = Ee = 600 × 1.60 × 10⁻¹⁹ = 9.6 × 10⁻¹⁷ N, towards the charge (the electron is negative)."] }
  ]);

  add("field.1", [
    { q: "An electron travelling horizontally at 3.0 × 10⁷ m s⁻¹ enters the uniform field between two horizontal parallel plates 2.0 cm apart with a p.d. of 150 V across them. The plates are 5.0 cm long. Calculate the vertical deflection of the electron as it leaves the plates, and describe the shape of its path.", marks: 6, kind: "calc", n: [2],
      ms: ["E = V/d = 150 ÷ 0.020 = 7500 V m⁻¹ (1)", "a = eE/m = 1.3 × 10¹⁵ m s⁻² (1)", "Time between the plates = 0.050 ÷ 3.0 × 10⁷ = 1.67 × 10⁻⁹ s (1)", "Use of s = ½at² (1)", "Deflection = 1.8 × 10⁻³ m (1)", "Parabolic path (constant horizontal velocity, constant vertical acceleration) towards the positive plate (1)"],
      ans: "1.8 × 10⁻³ m (1.8 mm)", check: { v: [0.00182949], unit: "m", sf: 2 },
      worked: ["Uniform field: \\(E = \\dfrac{V}{d} = \\dfrac{150}{0.020} = 7500\\) V m⁻¹.", "\\(a = \\dfrac{eE}{m} = \\dfrac{1.60 \\times 10^{-19} \\times 7500}{9.11 \\times 10^{-31}} = 1.32 \\times 10^{15}\\) m s⁻².", "Horizontal velocity is unchanged, so t = 0.050 ÷ 3.0 × 10⁷ = 1.67 × 10⁻⁹ s.", "\\(s = \\tfrac{1}{2}at^2 = 0.5 \\times 1.32 \\times 10^{15} \\times (1.67 \\times 10^{-9})^2 = 1.8 \\times 10^{-3}\\) m: a parabola, like a projectile."] }
  ], [
    { q: "A proton is accelerated from rest through 2.0 kV. Find its final speed.", steps: ["Energy gained = QV = 1.60 × 10⁻¹⁹ × 2000 = 3.2 × 10⁻¹⁶ J.", "½mv² = 3.2 × 10⁻¹⁶, so \\(v = \\sqrt{\\dfrac{2 \\times 3.2 \\times 10^{-16}}{1.67 \\times 10^{-27}}} = 6.2 \\times 10^5\\) m s⁻¹."] }
  ]);

  add("field.3", [
    { q: "A 470 μF capacitor is charged to 12 V and then discharged through a 10 kΩ resistor. Calculate the initial discharge current, the time for the p.d. to fall to 3.0 V, and the energy transferred from the capacitor in that time.", marks: 6, kind: "calc", n: [0, 1],
      ms: ["I₀ = 12 ÷ 10 000 = 1.2 × 10⁻³ A (1)", "RC = 4.7 s (1)", "Use of V = V₀e^(−t/RC): 3.0 = 12e^(−t/4.7) (1)", "t = 4.7 ln 4 = 6.5 s (1)", "Use of W = ½CV² (1)", "Energy transferred = ½ × 470 × 10⁻⁶ × (12² − 3.0²) = 0.032 J (1)"],
      ans: "6.5 s (I₀ = 1.2 mA, energy 0.032 J)", check: { v: [6.51558], unit: "s", sf: 2, hint: "the time" },
      worked: ["At the start all 12 V is across the resistor: I₀ = 12 ÷ 10 000 = 1.2 mA.", "RC = 470 × 10⁻⁶ × 10 000 = 4.7 s.", "\\(3.0 = 12e^{-t/4.7}\\), so \\(t = 4.7\\ln 4 = 6.5\\) s (two half-lives: 12 → 6 → 3 V).", "\\(W = \\tfrac{1}{2}C(V_0^2 - V^2) = 0.5 \\times 470 \\times 10^{-6} \\times 135 = 0.032\\) J."] },
    { q: "Describe how core practical 11 can be used to determine the capacitance of a capacitor by discharging it through a resistor of known resistance. Explain how the data are analysed.", marks: 6, kind: "practical", levels: IC, n: [2, 5],
      ms: ["Charge the capacitor from a d.c. supply, then switch it to discharge through the known resistor", "Record the p.d. across the capacitor (or the current) at regular time intervals, using a data logger or a voltmeter and stopwatch", "Choose R so that RC is long enough to take many readings (if using a stopwatch)", "Plot ln V against t", "This gives a straight line, as ln V = ln V₀ − t/RC", "Gradient = −1/RC, so C = −1 ÷ (gradient × R)"] }
  ], [
    { q: "A 220 μF capacitor discharges through a 47 kΩ resistor. How long does it take for the charge to halve?", steps: ["RC = 220 × 10⁻⁶ × 47 000 = 10.3 s.", "Halving: \\(\\tfrac{1}{2} = e^{-t/RC}\\), so \\(t = RC\\ln 2 = 10.3 \\times 0.693 = 7.2\\) s."] }
  ]);

  add("field.5", [
    { q: "In a mass spectrometer, singly charged sodium ions (mass 3.82 × 10⁻²⁶ kg) pass undeflected through a velocity selector with an electric field of 4.0 × 10⁴ V m⁻¹ and a magnetic field of 0.20 T. They then enter a region with only the 0.20 T magnetic field. Calculate the speed of the ions and the radius of their path.", marks: 5, kind: "calc", n: [0, 3],
      ms: ["Undeflected: electric force = magnetic force, so EQ = BQv (1)", "v = E/B = 2.0 × 10⁵ m s⁻¹ (1)", "Bqv = mv²/r (1)", "r = mv/BQ (1)", "r = 0.24 m (1)"],
      ans: "0.24 m (v = 2.0 × 10⁵ m s⁻¹)", check: { v: [0.23875], unit: "m", sf: 2 },
      worked: ["Ions pass straight through only if the forces balance: EQ = BQv, so v = E/B = 4.0 × 10⁴ ÷ 0.20 = 2.0 × 10⁵ m s⁻¹.", "In the magnetic field alone, the force is centripetal: \\(Bqv = \\dfrac{mv^2}{r}\\).", "\\(r = \\dfrac{mv}{BQ} = \\dfrac{3.82 \\times 10^{-26} \\times 2.0 \\times 10^5}{0.20 \\times 1.60 \\times 10^{-19}} = 0.24\\) m."] }
  ]);

  add("field.6", [
    { q: "A bar magnet is dropped through a coil connected to a data logger. Explain why an e.m.f. is induced, and why the graph of e.m.f. against time shows a positive peak followed by a larger negative peak of shorter duration.", marks: 6, kind: "explain", levels: IC, n: [1, 2, 5],
      ms: ["As the magnet falls, the flux linking the coil changes, so an e.m.f. is induced (Faraday's law)", "The e.m.f. is proportional to the rate of change of flux linkage", "As the magnet enters, flux linkage increases; as it leaves, flux linkage decreases, so the e.m.f. reverses direction", "Lenz's law: the induced current opposes the change that causes it", "The magnet accelerates, so it is moving faster as it leaves: the rate of change of flux is greater, giving a larger peak", "It also spends less time leaving, so the second peak is narrower (the areas under both peaks are equal)"] },
    { q: "A square coil of 50 turns and side 4.0 cm is in a uniform magnetic field of 0.60 T perpendicular to its plane. It is pulled out of the field in 0.12 s. The coil has a resistance of 2.5 Ω. Calculate the average induced e.m.f. and the average current, and explain why a force is needed to pull the coil out.", marks: 5, kind: "calc", n: [1, 2],
      ms: ["Change in flux linkage = NBA = 50 × 0.60 × (0.040)² = 0.048 Wb (1)", "ε = 0.048 ÷ 0.12 (1)", "ε = 0.40 V (1)", "I = 0.40 ÷ 2.5 = 0.16 A (1)", "The induced current in the field experiences a force opposing the motion (Lenz's law), so work must be done (1)"],
      ans: "0.40 V (I = 0.16 A)", check: { v: [0.4], unit: "V", sf: 2 },
      worked: ["Flux linkage at the start = NBA = 50 × 0.60 × 0.0016 = 0.048 Wb; at the end it is zero.", "\\(\\varepsilon = \\dfrac{\\Delta(N\\Phi)}{\\Delta t} = \\dfrac{0.048}{0.12} = 0.40\\) V.", "I = ε ÷ R = 0.40 ÷ 2.5 = 0.16 A.", "The current in the side still in the field feels a force BIl that opposes the motion, so you must do work, which becomes electrical energy."] }
  ], [
    { q: "A coil of 400 turns and area 5.0 × 10⁻⁴ m² sits in a field that falls steadily from 0.30 T to zero in 0.020 s. Find the induced e.m.f.", steps: ["Change in flux linkage = NΔB A = 400 × 0.30 × 5.0 × 10⁻⁴ = 0.060 Wb turns.", "ε = 0.060 ÷ 0.020 = 3.0 V."] }
  ]);

  add("part.1", [
    { q: "Describe how a cyclotron accelerates protons. Explain why the time for each half-circle stays the same even though the protons speed up.", marks: 6, kind: "explain", levels: IC, n: [3],
      ms: ["Two hollow D-shaped electrodes (dees) with a gap between them, in a uniform magnetic field perpendicular to the dees", "An alternating p.d. across the gap accelerates the protons each time they cross it", "Inside a dee there is no electric field, so the speed is constant; the magnetic force makes them move in a semicircle", "The p.d. reverses each half-turn, so the protons are accelerated at every crossing and spiral outwards", "r = p/BQ, so the radius increases in proportion to the speed", "Time for a half-circle = πr/v = πm/BQ, which does not depend on speed, so a constant-frequency supply works (until speeds become relativistic)"] }
  ]);

  add("part.2", [
    { q: "A cyclotron has a magnetic field of 1.5 T and a maximum radius of 0.50 m. Calculate the maximum kinetic energy of the protons, in MeV, and the frequency of the alternating p.d.", marks: 5, kind: "calc", n: [0],
      ms: ["Use of r = p/BQ: p = 1.5 × 1.60 × 10⁻¹⁹ × 0.50 = 1.2 × 10⁻¹⁹ kg m s⁻¹ (1)", "Ek = p²/2m = 4.3 × 10⁻¹² J (1)", "Ek = 27 MeV (1)", "Period T = 2πm/BQ, f = BQ/2πm (1)", "f = 2.3 × 10⁷ Hz (1)"],
      ans: "27 MeV (f = 2.3 × 10⁷ Hz)", check: { v: [26.9461], unit: "MeV", sf: 2 },
      worked: ["At the edge, p = BQr = 1.5 × 1.60 × 10⁻¹⁹ × 0.50 = 1.2 × 10⁻¹⁹ kg m s⁻¹.", "\\(E_k = \\dfrac{p^2}{2m} = \\dfrac{(1.2 \\times 10^{-19})^2}{2 \\times 1.67 \\times 10^{-27}} = 4.31 \\times 10^{-12}\\) J = 4.31 × 10⁻¹² ÷ 1.60 × 10⁻¹³ = 27 MeV.", "\\(f = \\dfrac{BQ}{2\\pi m} = \\dfrac{1.5 \\times 1.60 \\times 10^{-19}}{2\\pi \\times 1.67 \\times 10^{-27}} = 2.3 \\times 10^7\\) Hz."] }
  ]);

  add("part.3", [
    { q: "A gamma-ray photon passing near a nucleus produces an electron–positron pair. Calculate the minimum photon energy in MeV and the corresponding maximum wavelength. (Rest mass of the electron = 0.511 MeV/c²) Explain why a nucleus must be nearby.", marks: 4, kind: "calc", n: [1, 2, 3],
      ms: ["Minimum energy = 2 × 0.511 = 1.02 MeV (1)", "E = 1.02 × 1.60 × 10⁻¹³ = 1.64 × 10⁻¹³ J (1)", "λ = hc/E = 1.2 × 10⁻¹² m (1)", "The nucleus takes some momentum, so momentum and energy can both be conserved (1)"],
      ans: "1.2 × 10⁻¹² m (E = 1.02 MeV)", check: { v: [1.21636e-12], unit: "m", sf: 2 },
      worked: ["The photon must supply at least the rest energy of both particles: 2 × 0.511 = 1.022 MeV = 1.64 × 10⁻¹³ J.", "\\(\\lambda = \\dfrac{hc}{E} = \\dfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{1.64 \\times 10^{-13}} = 1.2 \\times 10^{-12}\\) m.", "A lone photon cannot turn into a pair and conserve momentum too; the nucleus recoils and takes the spare momentum."] }
  ]);

  add("part.5", [
    { q: "In the interaction p + p → p + n + X, particle X is a meson. Use conservation laws to deduce the charge, baryon number and quark composition of X.", marks: 4, kind: "explain", n: [0, 1],
      ms: ["Charge: +2 = +1 + 0 + Q_X, so X has charge +1 (1)", "Baryon number: 2 = 1 + 1 + B_X, so B_X = 0, consistent with a meson (1)", "A meson is a quark–antiquark pair (1)", "Charge +1 from up (+⅔) and anti-down (+⅓): X is u d̄ (a π⁺) (1)"],
      ans: "Charge +1, baryon number 0, quarks u d̄ (π⁺)",
      worked: ["Charge before = +2e; after = +1 + 0 + Q, so Q = +1e.", "Baryon number before = 2; after = 1 + 1 + B, so B = 0, which a meson has.", "A meson is one quark and one antiquark. u (+⅔) and d̄ (+⅓) give +1: X is a π⁺ (u d̄)."] }
  ]);

  /* ===================== Unit 5: Thermodynamics, radiation, oscillations and cosmology ===================== */
  add("therm.0", [
    { q: "An ice cube of mass 25 g at 0 °C is dropped into 0.30 kg of water at 24 °C in an insulated cup. Calculate the final temperature once all the ice has melted. (Specific latent heat of fusion of ice = 3.34 × 10⁵ J kg⁻¹; specific heat capacity of water = 4180 J kg⁻¹ K⁻¹)", marks: 5, kind: "calc", n: [0, 1, 3, 5],
      ms: ["Energy to melt the ice = 0.025 × 3.34 × 10⁵ = 8350 J (1)", "Energy to warm the melted ice = 0.025 × 4180 × (T − 0) (1)", "Energy lost by the water = 0.30 × 4180 × (24 − T) (1)", "Energy lost = energy gained (1)", "T = 16 °C (1)"],
      ans: "16 °C", check: { v: [16.0074], unit: "°C", sf: 2 },
      worked: ["Energy lost by warm water = energy to melt the ice + energy to warm the meltwater.", "\\(0.30 \\times 4180(24 - T) = 8350 + 0.025 \\times 4180\\,T\\)", "30 096 − 1254T = 8350 + 104.5T, so 21 746 = 1358.5T.", "T = 16.0 °C."] },
    { q: "Describe how to determine the specific latent heat of fusion of ice using an electrical heater (core practical 13). Explain how you would allow for energy gained from the surroundings.", marks: 6, kind: "practical", levels: IC, n: [4],
      ms: ["Put an immersion heater in crushed ice in a funnel, with a beaker underneath to collect the meltwater", "Record the energy supplied with a joulemeter, or from VIt (voltmeter, ammeter, stopclock)", "Collect and weigh the water melted in a measured time", "Set up an identical control funnel with no heater (or switched off) for the same time", "Mass melted by the heater = mass collected − mass from the control, which allows for energy from the surroundings", "L = E ÷ m; use crushed ice at 0 °C (melting) and make sure the heater is fully covered"] }
  ], [
    { q: "How much energy turns 0.20 kg of ice at −10 °C into water at 20 °C? (c_ice = 2100, c_water = 4180 J kg⁻¹ K⁻¹, L = 3.34 × 10⁵ J kg⁻¹)", steps: ["Warm the ice to 0 °C: 0.20 × 2100 × 10 = 4200 J.", "Melt it: 0.20 × 3.34 × 10⁵ = 66 800 J.", "Warm the water to 20 °C: 0.20 × 4180 × 20 = 16 720 J.", "Total = 87 720 J, about 8.8 × 10⁴ J. Melting takes most of the energy."] }
  ]);

  add("therm.1", [
    { q: "Describe how to calibrate a thermistor and then use it in a potential divider to switch a heater off at 30 °C (core practical 12).", marks: 6, kind: "practical", levels: IC, n: [1, 2, 3, 4],
      ms: ["Put the thermistor and a thermometer in a water bath (beaker of water heated, or ice added); stir", "Measure the thermistor's resistance with an ohmmeter (or V and I) at a range of temperatures", "Wait at each temperature so the thermistor reaches the water's temperature before reading", "Plot a calibration graph of resistance against temperature and read off R at 30 °C", "Connect the thermistor in series with a fixed resistor across the supply; take the output across the fixed resistor (rises as temperature rises for an NTC)", "Choose the fixed resistor so the output reaches the switching p.d. at 30 °C (R_fixed = R_th × V_out ÷ (V_supply − V_out))"] }
  ]);

  add("therm.3", [
    { q: "A car tyre contains air at a pressure of 2.2 × 10⁵ Pa and a temperature of 12 °C. Its volume is 0.025 m³. After a long drive the temperature of the air is 45 °C and the volume is unchanged. Calculate the new pressure and the number of air molecules in the tyre.", marks: 5, kind: "calc", n: [0, 1, 3],
      ms: ["Temperatures in kelvin: 285 K and 318 K (1)", "p₁/T₁ = p₂/T₂ at constant volume (1)", "p₂ = 2.5 × 10⁵ Pa (1)", "Use of pV = NkT (1)", "N = 1.4 × 10²⁴ (1)"],
      ans: "2.5 × 10⁵ Pa (N = 1.4 × 10²⁴)", check: { v: [245474], unit: "Pa", sf: 2 },
      worked: ["Convert: 12 °C = 285 K, 45 °C = 318 K.", "\\(p_2 = p_1 \\times \\dfrac{T_2}{T_1} = 2.2 \\times 10^5 \\times \\dfrac{318}{285} = 2.45 \\times 10^5\\) Pa.", "\\(N = \\dfrac{pV}{kT} = \\dfrac{2.2 \\times 10^5 \\times 0.025}{1.38 \\times 10^{-23} \\times 285} = 1.4 \\times 10^{24}\\)."] }
  ]);

  add("therm.4", [
    { q: "Nitrogen molecules have a mass of 4.65 × 10⁻²⁶ kg. Calculate the r.m.s. speed of nitrogen molecules at 300 K, and explain why it is reasonable to call this a typical speed rather than the speed of every molecule.", marks: 4, kind: "calc", n: [1, 2],
      ms: ["Use of ½m⟨c²⟩ = 3/2 kT (1)", "⟨c²⟩ = 3 × 1.38 × 10⁻²³ × 300 ÷ 4.65 × 10⁻²⁶ = 2.67 × 10⁵ m² s⁻² (1)", "c_rms = 520 m s⁻¹ (1)", "Molecules have a range (distribution) of speeds because of random collisions; c_rms is a kind of average (1)"],
      ans: "520 m s⁻¹", check: { v: [516.814], unit: "m s^-1", sf: 2 },
      worked: ["\\(\\langle c^2 \\rangle = \\dfrac{3kT}{m} = \\dfrac{3 \\times 1.38 \\times 10^{-23} \\times 300}{4.65 \\times 10^{-26}} = 2.67 \\times 10^5\\) m² s⁻².", "c_rms = √(2.67 × 10⁵) = 517 m s⁻¹, about 520 m s⁻¹.", "Collisions constantly change individual speeds, so there is a spread; the r.m.s. value is a representative average."] }
  ]);

  add("nuc.0", [
    { q: "In a fusion reaction, deuterium and tritium fuse: ²₁H + ³₁H → ⁴₂He + ¹₀n. Calculate the energy released, in MeV. (Masses: ²H 2.01410 u, ³H 3.01605 u, ⁴He 4.00260 u, n 1.00867 u; 1 u = 1.66 × 10⁻²⁷ kg)", marks: 4, kind: "calc", n: [2, 4],
      ms: ["Mass before = 5.03015 u, mass after = 5.01127 u (1)", "Δm = 0.01888 u = 3.13 × 10⁻²⁹ kg (1)", "Use of ΔE = c²Δm: 2.8 × 10⁻¹² J (1)", "= 18 MeV (17.6 MeV) (1)"],
      ans: "18 MeV (17.6)", check: { v: [17.6292], unit: "MeV", sf: 2 },
      worked: ["Mass defect = (2.01410 + 3.01605) − (4.00260 + 1.00867) = 0.01888 u.", "In kg: 0.01888 × 1.66 × 10⁻²⁷ = 3.13 × 10⁻²⁹ kg.", "ΔE = c²Δm = (3.00 × 10⁸)² × 3.13 × 10⁻²⁹ = 2.82 × 10⁻¹² J = 2.82 × 10⁻¹² ÷ 1.60 × 10⁻¹³ = 17.6 MeV."] }
  ], [
    { q: "Find the binding energy per nucleon of helium-4 (mass 4.00151 u for the nucleus; proton 1.00728 u, neutron 1.00867 u).", steps: ["Mass of separate nucleons = 2 × 1.00728 + 2 × 1.00867 = 4.03190 u.", "Mass defect = 4.03190 − 4.00151 = 0.03039 u = 0.03039 × 1.66 × 10⁻²⁷ = 5.04 × 10⁻²⁹ kg.", "Binding energy = c²Δm = 4.54 × 10⁻¹² J = 28.4 MeV.", "Per nucleon: 28.4 ÷ 4 = 7.1 MeV."] }
  ]);

  add("nuc.1", [
    { q: "Both nuclear fission and nuclear fusion release energy. Use the graph of binding energy per nucleon against nucleon number to explain why, and explain why fusion is much harder to achieve on Earth than fission.", marks: 6, kind: "explain", levels: IC, n: [0, 1, 2, 3, 4],
      ms: ["Binding energy per nucleon rises steeply for light nuclei to a peak near iron-56, then falls slowly for heavy nuclei", "Fission splits a heavy nucleus into two medium nuclei with a higher binding energy per nucleon", "Fusion joins light nuclei into a heavier nucleus with a higher binding energy per nucleon", "In both, total binding energy increases, so mass decreases and energy is released (ΔE = c²Δm)", "Fusing nuclei are both positive, so they repel; very high temperatures (about 10⁷ K or more) are needed to give them enough kinetic energy to get close enough for the strong force", "High density is also needed for enough collisions, and such hot plasma is very hard to contain; fission needs only slow neutrons, which are not repelled"] }
  ]);

  add("nuc.2", [
    { q: "Describe how to investigate the absorption of gamma radiation by lead (core practical 15). Include how you would make the experiment safe and how you would process the results.", marks: 6, kind: "practical", levels: IC, n: [4, 5],
      ms: ["Measure the background count rate with no source present (over several minutes)", "Fix the source and GM tube a set distance apart; place lead sheets of increasing thickness between them", "Measure thickness with a micrometer; record counts over a fixed long time for each thickness and subtract background", "Plot ln(corrected count rate) against thickness: a straight line of gradient −μ", "Handle the source with tongs (long-handled), keep it at arm's length and in its lead-lined box when not in use", "Keep the distance constant (inverse square) and repeat readings because decay is random"] },
    { q: "Uranium-238 (²³⁸₉₂U) decays by emitting an alpha particle, then two beta-minus particles in succession. Write the nuclear equation for each step and identify the final nucleus.", marks: 4, kind: "equation", n: [0, 1, 3],
      ms: ["²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂α (1)", "²³⁴₉₀Th → ²³⁴₉₁Pa + ⁰₋₁β + ν̄ (1)", "²³⁴₉₁Pa → ²³⁴₉₂U + ⁰₋₁β + ν̄ (1)", "Final nucleus is uranium-234 (²³⁴₉₂U), an isotope of the original element (1)"],
      ans: "²³⁴₉₂U",
      worked: ["Alpha: nucleon number falls by 4 and proton number by 2: ²³⁴₉₀Th.", "Each beta-minus: a neutron becomes a proton, so the proton number rises by 1 and the nucleon number is unchanged: ²³⁴₉₁Pa, then ²³⁴₉₂U.", "Proton number 92 again, so the product is uranium-234."] }
  ]);

  add("nuc.3", [
    { q: "Carbon-14 has a half-life of 5730 years. A sample of wood from an ancient boat gives a corrected count rate of 9.2 counts per minute. The same mass of living wood gives 15.3 counts per minute. Calculate the age of the boat, and give one reason why the result is uncertain.", marks: 5, kind: "calc", n: [1, 2, 3],
      ms: ["λ = ln 2 ÷ 5730 = 1.21 × 10⁻⁴ year⁻¹ (1)", "Use of A = A₀e^(−λt) (1)", "ln(15.3/9.2) = λt (1)", "t = 4200 years (1)", "Low count rate, so random fluctuations give a large uncertainty / the C-14 level in the atmosphere may have changed (1)"],
      ans: "4200 years", check: { v: [4204.82], unit: "years", sf: 2 },
      worked: ["\\(\\lambda = \\dfrac{\\ln 2}{5730} = 1.21 \\times 10^{-4}\\) per year.", "\\(9.2 = 15.3e^{-\\lambda t}\\), so \\(t = \\dfrac{\\ln(15.3/9.2)}{\\lambda} = \\dfrac{0.509}{1.21 \\times 10^{-4}} = 4200\\) years.", "Count rates this low fluctuate a lot, so a long counting time is needed."] },
    { q: "A strontium-90 source has an activity of 4.0 × 10⁵ Bq. The half-life of strontium-90 is 28.8 years. Calculate the mass of strontium-90 in the source. (Mass of one atom ≈ 90 u, 1 u = 1.66 × 10⁻²⁷ kg)", marks: 4, kind: "calc", n: [1, 5],
      ms: ["λ = ln 2 ÷ (28.8 × 3.15 × 10⁷ s) = 7.6 × 10⁻¹⁰ s⁻¹ (1)", "N = A/λ = 5.2 × 10¹⁴ (1)", "Mass = N × 90 × 1.66 × 10⁻²⁷ (1)", "= 7.8 × 10⁻¹¹ kg (1)"],
      ans: "7.8 × 10⁻¹¹ kg", check: { v: [7.8304e-11], unit: "kg", sf: 2 },
      worked: ["Half-life in seconds: 28.8 × 365 × 24 × 3600 = 9.08 × 10⁸ s, so λ = 0.693 ÷ 9.08 × 10⁸ = 7.63 × 10⁻¹⁰ s⁻¹.", "N = A ÷ λ = 4.0 × 10⁵ ÷ 7.63 × 10⁻¹⁰ = 5.24 × 10¹⁴ atoms.", "Mass = 5.24 × 10¹⁴ × 90 × 1.66 × 10⁻²⁷ = 7.8 × 10⁻¹¹ kg: a tiny mass gives a large activity."] }
  ], [
    { q: "A source's count rate (background subtracted) falls from 640 to 80 counts per minute in 45 minutes. Find the half-life.", steps: ["640 → 320 → 160 → 80 is three halvings.", "Three half-lives = 45 minutes, so the half-life is 15 minutes.", "Check: λ = ln 2 ÷ 15 = 0.0462 min⁻¹ and 640e^(−0.0462 × 45) = 80. ✓"] }
  ]);

  add("osc.0", [
    { q: "A mass on a spring oscillates with SHM of amplitude 5.0 cm and frequency 2.5 Hz. It is released from its maximum displacement at t = 0. Calculate its distance from the equilibrium position and its speed at t = 0.15 s.", marks: 4, kind: "calc", n: [1, 2],
      ms: ["ω = 2πf = 15.7 rad s⁻¹ (1)", "x = A cos ωt = 0.050 cos(2.36 rad) = −0.035 m, so 0.035 m from equilibrium (1)", "v = Aω sin ωt (or v = ω√(A² − x²)) (1)", "v = 0.56 m s⁻¹ (1)"],
      ans: "0.035 m, 0.56 m s⁻¹", check: { v: [0.0353553, 0.55536], unit: "", sf: 2, hint: "distance then speed, e.g. 0.020 m, 0.30 m/s", anyUnit: true },
      worked: ["ω = 2π × 2.5 = 15.7 rad s⁻¹, so ωt = 2.36 rad (use radians on the calculator).", "x = 0.050 cos 2.36 = −0.035 m: 0.035 m on the other side of equilibrium.", "\\(v = \\omega\\sqrt{A^2 - x^2} = 15.7\\sqrt{0.050^2 - 0.035^2} = 0.56\\) m s⁻¹."] }
  ]);

  add("osc.1", [
    { q: "A car of mass 1000 kg rests on four identical springs, each of stiffness 2.5 × 10⁴ N m⁻¹. Calculate the natural frequency of vertical oscillation, and the speed at which the car would resonate when driving over bumps 8.0 m apart.", marks: 5, kind: "calc", n: [0],
      ms: ["Total stiffness = 4 × 2.5 × 10⁴ = 1.0 × 10⁵ N m⁻¹ (springs in parallel) (1)", "Use of T = 2π√(m/k) (1)", "f = 1.6 Hz (T = 0.63 s) (1)", "Resonance when the time between bumps equals the period: v = 8.0 × f (1)", "v = 13 m s⁻¹ (1)"],
      ans: "13 m s⁻¹ (f = 1.6 Hz)", check: { v: [12.7324], unit: "m s^-1", sf: 2 },
      worked: ["The four springs share the load, so k = 1.0 × 10⁵ N m⁻¹.", "\\(T = 2\\pi\\sqrt{\\dfrac{1000}{1.0 \\times 10^5}} = 0.628\\) s, so f = 1.59 Hz.", "The bumps drive the car at its natural frequency if it meets one every 0.628 s: v = 8.0 ÷ 0.628 = 12.7 m s⁻¹, about 13 m s⁻¹."] }
  ]);

  add("osc.3", [
    { q: "Tall buildings in earthquake zones are designed to avoid damage from resonance. Explain what resonance is, why it could damage a building, and how damping reduces the risk.", marks: 6, kind: "explain", levels: IC, n: [0, 1, 2, 3],
      ms: ["A building has a natural frequency at which it oscillates freely", "An earthquake applies a periodic driving force (forced oscillation)", "Resonance: when the driving frequency equals the natural frequency, energy transfer is most efficient and the amplitude becomes very large", "Large amplitudes mean large stresses, which can cause the structure to fail", "Damping (e.g. shock absorbers, tuned mass dampers) removes energy from the oscillation, transferring it to thermal energy", "Damping reduces the maximum amplitude and broadens the peak; designers may also change the stiffness or mass to move the natural frequency away from earthquake frequencies"] }
  ]);

  add("astro.0", [
    { q: "The Earth (mass 6.0 × 10²⁴ kg) and the Moon (mass 7.3 × 10²² kg) are 3.8 × 10⁸ m apart. Calculate the distance from the centre of the Earth to the point between them where the resultant gravitational field strength is zero.", marks: 4, kind: "calc", n: [2],
      ms: ["GM_E/x² = GM_M/(d − x)² (1)", "x/(d − x) = √(M_E/M_M) = 9.07 (1)", "Correct rearrangement: x = 9.07d ÷ 10.07 (1)", "x = 3.4 × 10⁸ m (1)"],
      ans: "3.4 × 10⁸ m", check: { v: [3.42249e8], unit: "m", sf: 2 },
      worked: ["The fields from the Earth and the Moon point in opposite directions between them.", "\\(\\dfrac{M_E}{x^2} = \\dfrac{M_M}{(d-x)^2}\\), so \\(\\dfrac{x}{d - x} = \\sqrt{\\dfrac{6.0 \\times 10^{24}}{7.3 \\times 10^{22}}} = 9.07\\).", "x = 9.07(3.8 × 10⁸ − x), so x = 3.4 × 10⁸ m, about nine tenths of the way to the Moon."] }
  ]);

  add("astro.2", [
    { q: "Io, a moon of Jupiter, has a circular orbit of radius 4.22 × 10⁸ m and an orbital period of 1.77 days. Derive an expression for the mass of Jupiter in terms of r and T, and calculate it.", marks: 5, kind: "calc", n: [0, 2],
      ms: ["Gravitational force provides the centripetal force: GMm/r² = mω²r (or mv²/r) (1)", "ω = 2π/T, giving M = 4π²r³/GT² (1)", "T = 1.77 × 86 400 = 1.53 × 10⁵ s (1)", "Substitution into M = 4π²r³/GT² (1)", "M = 1.9 × 10²⁷ kg (1)"],
      ans: "1.9 × 10²⁷ kg", check: { v: [1.90194e27], unit: "kg", sf: 2 },
      worked: ["\\(\\dfrac{GMm}{r^2} = mr\\left(\\dfrac{2\\pi}{T}\\right)^2\\), so \\(M = \\dfrac{4\\pi^2 r^3}{GT^2}\\). Io's own mass cancels.", "T = 1.77 × 24 × 3600 = 1.529 × 10⁵ s.", "\\(M = \\dfrac{4\\pi^2 (4.22 \\times 10^8)^3}{6.67 \\times 10^{-11} \\times (1.529 \\times 10^5)^2} = 1.9 \\times 10^{27}\\) kg."] }
  ]);

  add("astro.3", [
    { q: "The star Sirius A has a peak emission wavelength of 290 nm and a luminosity of 9.9 × 10²⁷ W. Calculate its surface temperature and its radius.", marks: 5, kind: "calc", n: [2, 3, 4],
      ms: ["Use of λ_max T = 2.898 × 10⁻³ m K (1)", "T = 1.0 × 10⁴ K (9990 K) (1)", "Use of L = σ4πr²T⁴ (1)", "Rearranged: r = √(L ÷ 4πσT⁴) (1)", "r = 1.2 × 10⁹ m (1)"],
      ans: "1.2 × 10⁹ m (T = 9990 K)", check: { v: [1.18e9], unit: "m", sf: 2 },
      worked: ["\\(T = \\dfrac{2.898 \\times 10^{-3}}{290 \\times 10^{-9}} = 9990\\) K.", "\\(r = \\sqrt{\\dfrac{L}{4\\pi\\sigma T^4}} = \\sqrt{\\dfrac{9.9 \\times 10^{27}}{4\\pi \\times 5.67 \\times 10^{-8} \\times 9990^4}} = 1.2 \\times 10^9\\) m, about 1.7 times the Sun's radius."] }
  ], [
    { q: "A star has a surface temperature of 3500 K. Find its peak wavelength and say what colour it looks.", steps: ["\\(\\lambda_{max} = \\dfrac{2.898 \\times 10^{-3}}{3500} = 8.3 \\times 10^{-7}\\) m = 830 nm.", "The peak is in the infrared; of the visible light, red is strongest, so the star looks red."] }
  ]);

  add("astro.4", [
    { q: "The parallax angle of a star is measured as 1.84 × 10⁻⁶ rad, using the radius of the Earth's orbit, 1.50 × 10¹¹ m. The intensity of its radiation at the Earth is 1.2 × 10⁻⁷ W m⁻². Calculate its distance and its luminosity, and explain why this method cannot be used for stars in other galaxies.", marks: 5, kind: "calc", n: [0, 2, 3],
      ms: ["d = r ÷ tan θ (≈ r/θ) (1)", "d = 8.2 × 10¹⁶ m (1)", "Use of I = L/4πd² (1)", "L = 1.0 × 10²⁸ W (1)", "In other galaxies the parallax angle is far too small to measure (smaller than its uncertainty) (1)"],
      ans: "1.0 × 10²⁸ W (d = 8.2 × 10¹⁶ m)", check: { v: [1.00216e28], unit: "W", sf: 2 },
      worked: ["d = 1.50 × 10¹¹ ÷ 1.84 × 10⁻⁶ = 8.15 × 10¹⁶ m (about 8.6 light years).", "L = 4πd²I = 4π × (8.15 × 10¹⁶)² × 1.2 × 10⁻⁷ = 1.0 × 10²⁸ W.", "Further away the angle becomes much smaller than the uncertainty in measuring it; standard candles are used instead."] }
  ]);

  add("astro.5", [
    { q: "Describe the evolution of a star with a mass much greater than that of the Sun (more than about 8 solar masses), from the main sequence to the end of its life. Refer to the HR diagram.", marks: 6, kind: "describe", levels: IC, n: [1, 2, 4],
      ms: ["On the main sequence it fuses hydrogen to helium in its core; it lies at the top left (hot and luminous)", "When core hydrogen runs out, the core contracts and heats, and the outer layers expand and cool", "It becomes a red supergiant, moving to the top right of the HR diagram", "Fusion of heavier elements continues in shells up to iron, which cannot release energy by fusion", "The core collapses and the outer layers are blown off in a supernova", "The remnant core becomes a neutron star or, for the most massive stars, a black hole"] }
  ]);

  add("astro.6", [
    { q: "The hydrogen-alpha line has a laboratory wavelength of 656.3 nm. In the spectrum of a distant galaxy it is observed at 689.1 nm. Calculate the recession speed of the galaxy and its distance. (Hubble constant = 2.2 × 10⁻¹⁸ s⁻¹)", marks: 4, kind: "calc", n: [1, 3, 4],
      ms: ["z = Δλ/λ = 32.8 ÷ 656.3 = 0.050 (1)", "v = zc = 1.5 × 10⁷ m s⁻¹ (1)", "Use of v = H₀d (1)", "d = 6.8 × 10²⁴ m (1)"],
      ans: "6.8 × 10²⁴ m (v = 1.5 × 10⁷ m s⁻¹)", check: { v: [6.81507e24], unit: "m", sf: 2 },
      worked: ["Δλ = 689.1 − 656.3 = 32.8 nm, so z = 32.8 ÷ 656.3 = 0.0500.", "v = zc = 0.0500 × 3.00 × 10⁸ = 1.50 × 10⁷ m s⁻¹ (v ≪ c, so z ≈ v/c is valid).", "d = v ÷ H₀ = 1.50 × 10⁷ ÷ 2.2 × 10⁻¹⁸ = 6.8 × 10²⁴ m."] }
  ]);

  /* ===================== Practical skills (units 3 and 6) ===================== */
  add("p1.2", [
    { q: "In a Young modulus experiment the measurements are: load 40.0 N (± 0.5%), original length 2.500 m ± 0.002 m, extension 4.41 mm ± 0.05 mm and diameter 0.38 mm ± 0.01 mm. Calculate the percentage uncertainty in the Young modulus, and identify which measurement should be improved first.", marks: 5, kind: "calc", n: [1],
      ms: ["% uncertainties: L 0.08%, extension 1.1% (1)", "Diameter 2.6% (1)", "Area depends on d², so its uncertainty is 2 × 2.6 = 5.3% (1)", "Total = 0.5 + 0.08 + 1.1 + 5.3 = 7% (1)", "The diameter contributes most, so measure it more precisely / at more points (1)"],
      ans: "7% (diameter)", check: { v: [7.0], unit: "%", sf: 1, hint: "the percentage uncertainty" },
      worked: ["L: 0.002 ÷ 2.500 = 0.08%. Extension: 0.05 ÷ 4.41 = 1.13%. Diameter: 0.01 ÷ 0.38 = 2.63%.", "E = FL ÷ (AΔx) and A ∝ d², so the diameter counts twice: 5.26%.", "Add the percentages: 0.5 + 0.08 + 1.13 + 5.26 = 6.97%, about 7%.", "The diameter is by far the largest contribution, so improve that first."] }
  ]);

  add("p2.1", [
    { q: "A student measures the period T of a mass–spring system for different masses m and suspects that T = amⁿ, where a and n are constants. Explain which graph to plot, and use the results to find n and a.", table: { cap: "Results", head: ["m / kg", "0.10", "0.20", "0.40", "0.80"], rows: [["T / s", "0.44", "0.63", "0.89", "1.26"]] }, marks: 4, kind: "calc", n: [1, 3],
      ms: ["Take logs: log T = n log m + log a, so plot log T against log m (1)", "Gradient: (log 1.26 − log 0.44) ÷ (log 0.80 − log 0.10) (1)", "n = 0.51, about 0.5 (1)", "log a = intercept (log T at log m = 0), giving a = 1.4 s kg^(−0.5) (1)"],
      ans: "n = 0.5 (0.51)", check: { v: [0.506], unit: "", sf: 1, hint: "the power n" },
      worked: ["\\(\\log T = n\\log m + \\log a\\): a straight line of gradient n and intercept log a.", "Using the end points: \\(n = \\dfrac{\\log 1.26 - \\log 0.44}{\\log 0.80 - \\log 0.10} = \\dfrac{0.457}{0.903} = 0.51\\), so T ∝ √m.", "At m = 1 kg, log m = 0: extending the line gives log T ≈ 0.15, so a ≈ 1.4 s kg⁻⁰·⁵ (theory: 2π/√k)."] }
  ]);

  add("p2.3", [
    { q: "Plan an experiment to test whether the period T of a simple pendulum is proportional to the square root of its length l, and to use the results to find g.", marks: 6, kind: "practical", levels: IC, n: [1, 2],
      ms: ["Independent variable: length l, measured with a metre rule from the point of suspension to the centre of the bob", "Dependent variable: period, found by timing 20 oscillations with a stopwatch and dividing by 20; repeat and average", "Control: small angle of release (less than about 10°), same bob", "Use a fiducial marker at the centre of the swing to start and stop timing (reduces reaction-time error)", "Plot T² against l (or T against √l): a straight line through the origin confirms T ∝ √l", "Gradient of T² against l = 4π²/g, so g = 4π² ÷ gradient"] }
  ]);
})();
