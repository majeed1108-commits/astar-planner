/* -----------------------------------------------------------------------
   MATHEMATICS AND FURTHER MATHEMATICS: FULL-LENGTH QUESTIONS (v5.8)
   Added after reading 54 Pearson mark schemes: P1 to P4 from six sessions
   each (October 2023 to June 2025) and every applied and Further Pure unit
   from three (June 2024, January 2025, June 2025). A real question is worth
   7 to 11 marks on average, in parts that build on each other ("hence"),
   and most papers have several questions of 10 marks or more. The app's
   questions averaged about 4 marks, and few had linked parts. These
   questions practise that longer, linked style. All are original.

   Each question is APPENDED to its lesson, so saved scores (stored by
   question number) never move. Questions stop at 9 marks, the app's limit;
   real questions can be longer.
   ----------------------------------------------------------------------- */
(function () {
  const add = (id, qs) => {
    const L = LESSONS[id];
    if (!L) throw new Error("exam-maths: no lesson " + id);
    L.questions.push(...qs);
  };

  /* ===================== P1 ===================== */
  add("ma-p1-calc.1", [
    { q: "\\(f(x) = x^3 - 6x^2 + 9x\\). (a) Factorise f(x) completely. (b) Find the equation of the tangent to \\(y = f(x)\\) at the point where \\(x = 4\\). (c) The tangent meets the curve again at P. Find the coordinates of P.", marks: 9, kind: "method",
      ms: ["M1: takes out the factor x: \\(x(x^2 - 6x + 9)\\)", "A1: \\(x(x - 3)^2\\)", "M1: differentiates: \\(f'(x) = 3x^2 - 12x + 9\\)", "A1: \\(f'(4) = 9\\) and \\(f(4) = 4\\)", "M1: uses \\(y - 4 = 9(x - 4)\\)", "A1: \\(y = 9x - 32\\)", "M1: sets \\(x^3 - 6x^2 + 9x = 9x - 32\\), giving \\(x^3 - 6x^2 + 32 = 0\\)", "M1: uses the known double root: \\((x - 4)^2(x + 2) = 0\\)", "A1: \\(P(-2, -50)\\)"],
      ans: "\\(x(x - 3)^2\\); \\(y = 9x - 32\\); \\(P(-2, -50)\\)", check: { v: [-2, -50], hint: "the coordinates of P" },
      worked: ["(a) \\(f(x) = x(x^2 - 6x + 9) = x(x - 3)^2\\).", "(b) \\(f'(x) = 3x^2 - 12x + 9\\), so \\(f'(4) = 48 - 48 + 9 = 9\\). \\(f(4) = 4 \\times 1 = 4\\).", "Tangent: \\(y - 4 = 9(x - 4)\\), so \\(y = 9x - 32\\).", "(c) \\(x^3 - 6x^2 + 9x = 9x - 32\\) gives \\(x^3 - 6x^2 + 32 = 0\\).", "A tangent touches at x = 4, so \\((x - 4)^2\\) is a factor: \\(x^3 - 6x^2 + 32 = (x^2 - 8x + 16)(x + 2)\\).", "So x = −2 and y = 9(−2) − 32 = −50: P(−2, −50)."] }
  ]);

  add("ma-p1-alg.2", [
    { q: "The line \\(y = kx - 1\\) and the curve \\(y = x^2 + 3\\), where k is a constant. (a) Show that the x-coordinates of any points of intersection satisfy \\(x^2 - kx + 4 = 0\\). (b) Find the values of k for which the line is a tangent to the curve. (c) For the positive value of k, find the coordinates of the point of contact. (d) Find the set of values of k for which the line does not meet the curve.", marks: 8, kind: "method",
      ms: ["B1: \\(x^2 + 3 = kx - 1 \\Rightarrow x^2 - kx + 4 = 0\\)", "M1: tangent when \\(b^2 - 4ac = 0\\): \\(k^2 - 16 = 0\\)", "A1: k = 4 or k = −4", "B1: uses k = 4 in \\(x^2 - 4x + 4 = 0\\)", "M1: solves: x = 2", "A1: point (2, 7)", "M1: no intersection when \\(k^2 - 16 < 0\\)", "A1: \\(-4 < k < 4\\)"],
      ans: "k = 4 or k = −4; (2, 7); \\(-4 < k < 4\\)", check: { v: [4, -4, 2, 7, -4, 4], hint: "both k values, the point, then the ends of the interval" },
      worked: ["(a) At an intersection \\(x^2 + 3 = kx - 1\\), so \\(x^2 - kx + 4 = 0\\).", "(b) A tangent meets the curve once: discriminant \\(k^2 - 4 \\times 1 \\times 4 = 0\\), so \\(k = \\pm 4\\).", "(c) k = 4: \\(x^2 - 4x + 4 = (x - 2)^2 = 0\\), x = 2, y = 4(2) − 1 = 7.", "(d) No intersection: \\(k^2 - 16 < 0\\), so \\(-4 < k < 4\\)."] }
  ]);

  /* ===================== P2 ===================== */
  add("ma-p2-alg.1", [
    { q: "\\(f(x) = 2x^3 - 3x^2 - 11x + 6\\). (a) Use the factor theorem to show that \\((x - 3)\\) is a factor of f(x). (b) Factorise f(x) completely. (c) Hence solve \\(2(8^y) - 3(4^y) - 11(2^y) + 6 = 0\\), giving any non-exact answer to 3 decimal places.", marks: 9, kind: "method",
      ms: ["M1: finds f(3)", "A1: f(3) = 54 − 27 − 33 + 6 = 0, so (x − 3) is a factor", "M1: divides or compares coefficients to find \\(2x^2 + 3x - 2\\)", "M1: factorises the quadratic", "A1: \\((x - 3)(2x - 1)(x + 2)\\)", "M1: recognises \\(x = 2^y\\)", "A1: \\(2^y = 3\\) or \\(2^y = \\tfrac{1}{2}\\) (\\(2^y = -2\\) rejected)", "M1: uses logs: \\(y = \\log_2 3\\)", "A1: y = 1.585 or y = −1"],
      ans: "\\((x - 3)(2x - 1)(x + 2)\\); y = 1.585 or y = −1", check: { v: [1.585, -1], hint: "the values of y" },
      worked: ["(a) \\(f(3) = 2(27) - 3(9) - 11(3) + 6 = 0\\), so (x − 3) is a factor.", "(b) \\(f(x) = (x - 3)(2x^2 + 3x - 2) = (x - 3)(2x - 1)(x + 2)\\).", "(c) With \\(x = 2^y\\): \\(8^y = x^3\\) and \\(4^y = x^2\\), so the equation is f(x) = 0.", "x = 3, ½ or −2. \\(2^y\\) is always positive, so reject −2.", "\\(2^y = 3 \\Rightarrow y = \\dfrac{\\ln 3}{\\ln 2} = 1.585\\); \\(2^y = \\tfrac{1}{2} \\Rightarrow y = -1\\)."] }
  ]);

  add("ma-p2-seq.2", [
    { q: "A car costs £18 000 when new. Its value falls by 15% each year. (a) Find its value after 4 years, to the nearest pound. (b) Find the number of complete years after which its value first falls below £5000. Its maintenance cost is £400 in the first year and rises by 10% each year. (c) Find the total maintenance cost over the first 10 years, to the nearest pound.", marks: 8, kind: "method",
      ms: ["M1: uses \\(18000 \\times 0.85^4\\)", "A1: £9396", "M1: sets \\(18000 \\times 0.85^n < 5000\\)", "M1: uses logs: \\(n > \\dfrac{\\ln(5/18)}{\\ln 0.85}\\) (= 7.88)", "A1: 8 years", "M1: geometric series with a = 400, r = 1.1", "M1: \\(S_{10} = \\dfrac{400(1.1^{10} - 1)}{1.1 - 1}\\)", "A1: £6375"],
      ans: "£9396; 8 years; £6375", check: { v: [9396, 8, 6375], hint: "the value, the years, then the total" },
      worked: ["(a) Each year the value is multiplied by 0.85: \\(18000 \\times 0.85^4 = 9396.11\\), so £9396.", "(b) \\(0.85^n < \\dfrac{5000}{18000}\\). Taking logs (and dividing by ln 0.85, which is negative, so the inequality turns): \\(n > 7.88\\). So after 8 years.", "(c) \\(S_{10} = \\dfrac{400(1.1^{10} - 1)}{0.1} = 6374.97\\), so £6375."] }
  ]);

  /* ===================== P3 ===================== */
  add("ma-p3-trig.3", [
    { q: "(a) Express \\(5\\sin x + 12\\cos x\\) in the form \\(R\\sin(x + \\alpha)\\), where \\(R > 0\\) and \\(0 < \\alpha < \\frac{\\pi}{2}\\). Give α to 4 significant figures. (b) Hence solve \\(5\\sin x + 12\\cos x = 6.5\\) for \\(0 \\leq x < 2\\pi\\), giving answers to 3 decimal places. (c) Find the maximum value of \\(\\dfrac{1}{20 - 5\\sin x - 12\\cos x}\\).", marks: 9, kind: "method",
      ms: ["B1: R = 13", "M1: \\(\\tan\\alpha = \\frac{12}{5}\\)", "A1: α = 1.176", "M1: \\(\\sin(x + 1.176) = 0.5\\)", "M1: finds a correct angle for x + α: \\(\\frac{5\\pi}{6}\\) or \\(\\frac{\\pi}{6} + 2\\pi\\)", "A1: x = 1.442", "A1: x = 5.631", "M1: uses the minimum of the denominator, 20 − 13", "A1: \\(\\frac{1}{7}\\)"],
      ans: "\\(13\\sin(x + 1.176)\\); x = 1.442, 5.631; maximum \\(\\frac{1}{7}\\)", check: { v: [1.442, 5.631], hint: "the two solutions" },
      worked: ["(a) \\(R\\sin(x + \\alpha) = R\\sin x\\cos\\alpha + R\\cos x\\sin\\alpha\\), so \\(R\\cos\\alpha = 5\\) and \\(R\\sin\\alpha = 12\\).", "\\(R = \\sqrt{25 + 144} = 13\\), \\(\\tan\\alpha = 2.4\\), α = 1.176.", "(b) \\(\\sin(x + 1.176) = 0.5\\). x + α runs from 1.176 to 7.459, so \\(x + \\alpha = \\frac{5\\pi}{6} = 2.618\\) or \\(\\frac{\\pi}{6} + 2\\pi = 6.807\\).", "x = 1.442 or x = 5.631.", "(c) The denominator is \\(20 - 13\\sin(x + \\alpha)\\), smallest when the sine is 1: 7. So the maximum is \\(\\frac{1}{7}\\)."] }
  ]);

  add("ma-p3-calc.2", [
    { q: "The temperature T °C of a cup of tea t minutes after it is made is modelled by \\(T = 20 + 70e^{-kt}\\). After 5 minutes the temperature is 55 °C. (a) Show that \\(k = \\frac{1}{5}\\ln 2\\). (b) Find the time taken for the tea to cool to 30 °C, to 3 significant figures. (c) Find the rate at which the temperature is falling when t = 5.", marks: 8, kind: "method",
      ms: ["M1: \\(55 = 20 + 70e^{-5k}\\)", "M1: \\(e^{-5k} = \\frac{1}{2}\\), takes logs", "A1*: \\(k = \\frac{1}{5}\\ln 2\\)", "M1: \\(10 = 70e^{-kt}\\)", "M1: \\(t = \\dfrac{\\ln 7}{k}\\)", "A1: t = 14.0 minutes", "M1: \\(\\frac{dT}{dt} = -70ke^{-kt}\\)", "A1: falling at 4.85 °C per minute"],
      ans: "t = 14.0 minutes; falling at 4.85 °C per minute", check: { v: [14.04, 4.85], hint: "the time, then the rate of fall" },
      worked: ["(a) \\(35 = 70e^{-5k}\\), so \\(e^{-5k} = \\frac{1}{2}\\), \\(-5k = -\\ln 2\\), \\(k = \\frac{1}{5}\\ln 2\\).", "(b) \\(10 = 70e^{-kt}\\), so \\(e^{-kt} = \\frac{1}{7}\\) and \\(t = \\dfrac{\\ln 7}{k} = \\dfrac{5\\ln 7}{\\ln 2} = 14.0\\) minutes.", "(c) \\(\\frac{dT}{dt} = -70ke^{-kt}\\). At t = 5, \\(e^{-5k} = \\frac{1}{2}\\): \\(\\frac{dT}{dt} = -35 \\times 0.1386 = -4.85\\), so falling at 4.85 °C per minute."] }
  ]);

  /* ===================== P4 ===================== */
  add("ma-p4-int.3", [
    { q: "(a) Express \\(\\dfrac{5}{(x - 1)(x + 4)}\\) in partial fractions. (b) Given that \\(y = 4\\) when \\(x = 2\\), solve \\(\\dfrac{dy}{dx} = \\dfrac{5y}{(x - 1)(x + 4)}\\), x > 1, giving y in terms of x. (c) Find the value of y when x = 6.", marks: 9, kind: "method",
      ms: ["M1: \\(5 \\equiv A(x + 4) + B(x - 1)\\)", "A1: \\(\\dfrac{1}{x - 1} - \\dfrac{1}{x + 4}\\)", "M1: separates: \\(\\int \\frac{1}{y}\\,dy = \\int \\frac{5}{(x - 1)(x + 4)}\\,dx\\)", "A1: \\(\\ln y = \\ln(x - 1) - \\ln(x + 4) + c\\)", "M1: uses x = 2, y = 4 to find the constant", "M1: combines logs and removes them", "A1: \\(y = \\dfrac{24(x - 1)}{x + 4}\\)", "M1: substitutes x = 6", "A1: y = 12"],
      ans: "\\(y = \\dfrac{24(x - 1)}{x + 4}\\), so y = 12 when x = 6", check: { v: [12], hint: "y when x = 6" },
      worked: ["(a) \\(5 = A(x + 4) + B(x - 1)\\). x = 1: A = 1. x = −4: B = −1.", "(b) \\(\\int \\frac{1}{y}\\,dy = \\int \\left(\\frac{1}{x - 1} - \\frac{1}{x + 4}\\right)dx\\), so \\(\\ln y = \\ln\\dfrac{x - 1}{x + 4} + c\\).", "So \\(y = A\\dfrac{x - 1}{x + 4}\\). At x = 2: \\(4 = A \\times \\frac{1}{6}\\), so A = 24.", "\\(y = \\dfrac{24(x - 1)}{x + 4}\\).", "(c) \\(y = \\dfrac{24 \\times 5}{10} = 12\\)."] }
  ]);

  add("ma-p4-vec.1", [
    { q: "\\(l_1: \\mathbf{r} = (2\\mathbf{i} - \\mathbf{j} + 3\\mathbf{k}) + \\lambda(\\mathbf{i} + 2\\mathbf{j} - \\mathbf{k})\\) and \\(l_2: \\mathbf{r} = (5\\mathbf{i} + 2\\mathbf{j} + 3\\mathbf{k}) + \\mu(\\mathbf{i} - \\mathbf{j} + 2\\mathbf{k})\\). (a) Show that the lines intersect, and find the coordinates of the point of intersection P. (b) Find the acute angle between the lines.", marks: 8, kind: "method",
      ms: ["M1: equates two components, e.g. \\(2 + \\lambda = 5 + \\mu\\) and \\(-1 + 2\\lambda = 2 - \\mu\\)", "M1: solves for λ and μ", "A1: λ = 2, μ = −1", "B1: checks the third component: 3 − 2 = 1 and 3 + 2(−1) = 1, consistent, so the lines intersect", "A1: P(4, 3, 1)", "M1: scalar product of the directions: 1 − 2 − 2 = −3", "M1: \\(\\cos\\theta = \\dfrac{|-3|}{\\sqrt{6}\\sqrt{6}}\\)", "A1: 60°"],
      ans: "P(4, 3, 1); 60°", check: { v: [4, 3, 1, 60], hint: "P's coordinates, then the angle" },
      worked: ["i: 2 + λ = 5 + μ. j: −1 + 2λ = 2 − μ. Adding: 1 + 3λ = 7, so λ = 2 and μ = −1.", "k: \\(l_1\\) gives 3 − 2 = 1 and \\(l_2\\) gives 3 + 2(−1) = 1. They agree, so the lines meet.", "P = (2 + 2, −1 + 4, 3 − 2) = (4, 3, 1).", "(b) \\((1, 2, -1) \\cdot (1, -1, 2) = -3\\); both have length √6. \\(\\cos\\theta = \\frac{3}{6} = 0.5\\) for the acute angle, so θ = 60°."] }
  ]);

  /* ===================== M1 ===================== */
  add("ma-m1-dyn.1", [
    { q: "A particle A of mass 3 kg lies on a rough horizontal table (coefficient of friction 0.2). It is joined by a light inextensible string over a small smooth pulley at the edge of the table to a particle B of mass 2 kg, which hangs 1.5 m above the floor. The system is released from rest. (a) Find the acceleration of the system. (b) Find the speed of B as it hits the floor. B does not rebound, and A does not reach the pulley. (c) Find the further distance A moves before coming to rest.", marks: 9, kind: "method",
      ms: ["M1: friction \\(F = 0.2 \\times 3g = 5.88\\) N", "M1: equation of motion for A or B, e.g. \\(2g - T = 2a\\)", "M1: second equation, e.g. \\(T - 5.88 = 3a\\)", "A1: \\(a = 2.744\\), so 2.74 m s⁻²", "M1: \\(v^2 = 2 \\times 2.744 \\times 1.5\\)", "A1: v = 2.87 m s⁻¹", "M1: deceleration of A after the string goes slack: 0.2g = 1.96 m s⁻²", "M1: \\(0 = 2.87^2 - 2(1.96)s\\)", "A1: s = 2.1 m"],
      ans: "2.74 m s⁻²; 2.87 m s⁻¹; 2.1 m", check: { v: [2.744, 2.869, 2.1], hint: "acceleration, speed, distance" },
      worked: ["(a) Friction on A: μR = 0.2 × 3 × 9.8 = 5.88 N.", "B: \\(2g - T = 2a\\). A: \\(T - 5.88 = 3a\\). Adding: \\(19.6 - 5.88 = 5a\\), so a = 2.744 m s⁻².", "(b) \\(v^2 = 0 + 2(2.744)(1.5) = 8.232\\), v = 2.87 m s⁻¹.", "(c) Once B lands the string is slack; only friction acts on A: deceleration = 5.88 ÷ 3 = 1.96 m s⁻².", "\\(0 = 8.232 - 2(1.96)s\\), so s = 2.1 m."] }
  ]);

  add("ma-m1-mom.1", [
    { q: "A non-uniform rod AB has length 6 m and mass 20 kg. It rests horizontally on two supports, at C and D, where AC = 1 m and DB = 2 m. When a child of mass 15 kg stands at B, the rod is on the point of tilting about D. (a) Find the distance of the centre of mass of the rod from A. (b) The child now stands at the midpoint of AB. Find the reactions at C and at D.", marks: 8, kind: "method",
      ms: ["B1: on the point of tilting, the reaction at C is zero", "M1: moments about D: \\(20g(4 - x) = 15g \\times 2\\)", "A1: correct equation", "A1: x = 2.5 m", "M1: moments about C (or D) with the child 3 m from A", "A1: \\(3R_D = 20g(1.5) + 15g(2)\\), so \\(R_D = 20g = 196\\) N", "M1: resolves vertically: \\(R_C + R_D = 35g\\)", "A1: \\(R_C = 15g = 147\\) N"],
      ans: "2.5 m; \\(R_C = 147\\) N, \\(R_D = 196\\) N", check: { v: [2.5, 147, 196], hint: "the distance, then the two reactions" },
      worked: ["(a) D is 4 m from A. About to tilt about D, so C pushes with zero force.", "Moments about D: the rod's weight acts (4 − x) m on the A side, the child 2 m on the B side: \\(20g(4 - x) = 15g(2)\\), so 4 − x = 1.5 and x = 2.5 m.", "(b) The child is 3 m from A, 2 m from C. The rod's weight is 1.5 m from C.", "Moments about C: \\(R_D \\times 3 = 20g(1.5) + 15g(2) = 60g\\), so \\(R_D = 20g = 196\\) N.", "Vertically: \\(R_C = 35g - 20g = 15g = 147\\) N."] }
  ]);

  /* ===================== S1 ===================== */
  add("ma-s1-nor.1", [
    { q: "The masses of bags of flour, X grams, are normally distributed with mean 500 g. 6.68% of bags weigh less than 490 g. (a) Find the standard deviation of X. (b) Find P(495 < X < 510). (c) Three bags are chosen at random. Find the probability that exactly one of them weighs less than 490 g.", marks: 9, kind: "method",
      ms: ["M1: standardises: \\(\\frac{490 - 500}{\\sigma}\\)", "B1: z = −1.5 (from Φ(1.5) = 0.9332)", "A1: σ = 6.67 (20/3)", "M1: standardises both values: z = −0.75 and z = 1.5", "M1: 0.9332 − (1 − 0.7734)", "A1: 0.7066", "M1: binomial structure \\(3p(1 - p)^2\\)", "M1: p = 0.0668", "A1: 0.175"],
      ans: "σ = 6.67; 0.7066; 0.175", check: { v: [6.667, 0.7066, 0.1745], hint: "σ, then the two probabilities" },
      worked: ["(a) P(X < 490) = 0.0668, so \\(\\frac{490 - 500}{\\sigma} = -1.5\\) and \\(\\sigma = \\frac{20}{3} = 6.67\\).", "(b) z-values: \\(\\frac{495 - 500}{6.67} = -0.75\\) and \\(\\frac{510 - 500}{6.67} = 1.5\\).", "P = Φ(1.5) − Φ(−0.75) = 0.9332 − 0.2266 = 0.7066.", "(c) Each bag is light with probability 0.0668: \\(3 \\times 0.0668 \\times 0.9332^2 = 0.175\\)."] }
  ]);

  add("ma-s1-cor.1", [
    { q: "For 8 pairs of values: \\(\\sum x = 80\\), \\(\\sum y = 164\\), \\(\\sum x^2 = 1000\\), \\(\\sum y^2 = 3610\\), \\(\\sum xy = 1810\\). (a) Find \\(S_{xx}\\), \\(S_{yy}\\) and \\(S_{xy}\\). (b) Find the product moment correlation coefficient. (c) Find the equation of the regression line of y on x.", marks: 8, kind: "method",
      ms: ["B1: \\(S_{xx} = 1000 - \\frac{80^2}{8} = 200\\)", "B1: \\(S_{yy} = 3610 - \\frac{164^2}{8} = 248\\)", "B1: \\(S_{xy} = 1810 - \\frac{80 \\times 164}{8} = 170\\)", "M1: \\(r = \\dfrac{170}{\\sqrt{200 \\times 248}}\\)", "A1: r = 0.763", "M1: \\(b = \\frac{170}{200} = 0.85\\)", "M1: \\(a = \\bar{y} - b\\bar{x} = 20.5 - 0.85 \\times 10\\)", "A1: y = 12 + 0.85x"],
      ans: "200, 248, 170; r = 0.763; y = 12 + 0.85x", check: { v: [200, 248, 170, 0.763, 12, 0.85], hint: "Sxx, Syy, Sxy, r, a, b" },
      worked: ["(a) \\(S_{xx} = 1000 - 800 = 200\\); \\(S_{yy} = 3610 - 3362 = 248\\); \\(S_{xy} = 1810 - 1640 = 170\\).", "(b) \\(r = \\dfrac{170}{\\sqrt{49600}} = 0.763\\).", "(c) \\(b = \\frac{170}{200} = 0.85\\). \\(\\bar{x} = 10\\), \\(\\bar{y} = 20.5\\), so \\(a = 20.5 - 8.5 = 12\\): y = 12 + 0.85x."] }
  ]);

  /* ===================== D1 ===================== */
  add("ma-d1-cpa.1", [
    { q: "A project has activities A (3 days), B (5), C (4, after A), D (6, after A), E (2, after B and C) and F (5, after D and E). (a) Draw the activity network and find the early and late event times. (b) State the critical activities and the minimum completion time. (c) Find the total float on activity B, and a lower bound for the number of workers needed to finish in the minimum time.", marks: 8, kind: "method",
      ms: ["M1: activity network with correct precedences (no dummies needed)", "A1: early event times 0, 3, 7, 9, 14", "M1: backward pass", "A1: late event times 0, 3, 7, 9, 14", "B1: critical activities A, C, D, E, F", "B1: 14 days", "B1: float on B = 7 − 0 − 5 = 2 days", "B1: lower bound \\(\\lceil 25/14 \\rceil = 2\\) workers"],
      ans: "Critical A, C, D, E, F; 14 days; float on B = 2; lower bound 2 workers", check: { v: [14, 2, 2], hint: "the time, B's float, the lower bound" },
      worked: ["Events: start (0); end of A (3); end of B and C (max(5, 3 + 4) = 7); end of D and E (max(3 + 6, 7 + 2) = 9); end of F (9 + 5 = 14).", "Backward pass gives the same late times, 14, 9, 7, 3, 0.", "Activities with zero float: A, C, D, E and F, and the project takes 14 days.", "B: latest finish 7, earliest start 0, duration 5, so float = 2.", "Total work = 3 + 5 + 4 + 6 + 2 + 5 = 25 days; 25 ÷ 14 = 1.8, so at least 2 workers."] }
  ]);

  add("ma-d1-lp.1", [
    { q: "A workshop makes x chairs and y tables each week. A chair needs 2 hours of labour and a table 3 hours; 24 hours are available. Each item uses one unit of wood and 10 units are available. Profit is £30 a chair and £40 a table. (a) Write down the constraints. (b) Write down the objective function. (c) Use the vertex method to find the number of each item that maximises the profit, and the maximum profit.", marks: 8, kind: "method",
      ms: ["B1: \\(2x + 3y \\leq 24\\)", "B1: \\(x + y \\leq 10\\)", "B1: \\(x \\geq 0\\), \\(y \\geq 0\\)", "B1: maximise P = 30x + 40y", "M1: finds the vertices of the feasible region", "A1: (0, 0), (10, 0), (6, 4), (0, 8)", "M1: tests P at each vertex: 300, 340, 320", "A1: 6 chairs and 4 tables, £340"],
      ans: "6 chairs and 4 tables; £340", check: { v: [6, 4, 340], hint: "chairs, tables, profit" },
      worked: ["Labour: 2x + 3y ≤ 24. Wood: x + y ≤ 10. And x, y ≥ 0.", "Maximise P = 30x + 40y.", "The lines meet where 2x + 3y = 24 and x + y = 10: y = 4, x = 6.", "P(10, 0) = 300; P(6, 4) = 340; P(0, 8) = 320. Best: 6 chairs, 4 tables, £340."] }
  ]);

  /* ===================== M2 ===================== */
  add("ma-m2-col.1", [
    { q: "Sphere A, of mass 2m, moves at speed 4u towards sphere B, of mass m, which is at rest. The coefficient of restitution between them is ½. (a) Find the speeds of A and B after the collision. (b) Find the kinetic energy lost in the collision. B then hits a smooth vertical wall at right angles to its motion, with coefficient of restitution f. (c) Find the value of f for which B's speed after hitting the wall equals A's speed.", marks: 9, kind: "method",
      ms: ["M1: momentum: \\(8mu = 2mv_A + mv_B\\)", "M1: restitution: \\(v_B - v_A = \\frac{1}{2}(4u)\\)", "A1: \\(v_A = 2u\\)", "A1: \\(v_B = 4u\\)", "M1: KE before \\(= \\frac{1}{2}(2m)(4u)^2 = 16mu^2\\)", "M1: KE after \\(= \\frac{1}{2}(2m)(2u)^2 + \\frac{1}{2}m(4u)^2 = 12mu^2\\)", "A1: loss \\(= 4mu^2\\)", "M1: B rebounds at \\(4uf\\); sets \\(4uf = 2u\\)", "A1: \\(f = \\frac{1}{2}\\)"],
      ans: "\\(v_A = 2u\\), \\(v_B = 4u\\); loss \\(4mu^2\\); \\(f = \\frac{1}{2}\\)",
      worked: ["(a) Momentum: 2m(4u) = 2m v_A + m v_B, so 8u = 2v_A + v_B.", "Newton's law: v_B − v_A = ½ × 4u = 2u.", "Substituting v_B = v_A + 2u: 8u = 3v_A + 2u, so v_A = 2u and v_B = 4u.", "(b) KE before = 16mu²; after = 4mu² + 8mu² = 12mu². Loss = 4mu².", "(c) B leaves the wall at 4uf. 4uf = 2u gives f = ½."] }
  ]);

  add("ma-m2-wen.2", [
    { q: "A car of mass 1200 kg has a maximum engine power of 24 kW. The resistance to motion is constant at 800 N. (a) Find the maximum speed on a level road. (b) Find the acceleration on a level road when the car moves at 20 m s⁻¹ with the engine at full power. (c) The car climbs a hill inclined at α to the horizontal, where \\(\\sin\\alpha = \\frac{1}{20}\\). Find its maximum speed up the hill.", marks: 8, kind: "method",
      ms: ["M1: at maximum speed, driving force = resistance: \\(\\frac{24000}{v} = 800\\)", "A1: 30 m s⁻¹", "M1: driving force \\(= \\frac{24000}{20} = 1200\\) N", "M1: \\(1200 - 800 = 1200a\\)", "A1: \\(a = \\frac{1}{3}\\) m s⁻²", "M1: resolves: \\(\\frac{24000}{v} = 800 + 1200g \\times \\frac{1}{20}\\)", "A1: 1388 N in total", "A1: 17.3 m s⁻¹"],
      ans: "30 m s⁻¹; 0.333 m s⁻²; 17.3 m s⁻¹", check: { v: [30, 0.3333, 17.29], hint: "speed, acceleration, speed" },
      worked: ["(a) P = Fv, and at top speed F equals the resistance: v = 24000 ÷ 800 = 30 m s⁻¹.", "(b) F = 24000 ÷ 20 = 1200 N; 1200 − 800 = 1200a, a = 0.333 m s⁻².", "(c) Weight component down the slope = 1200 × 9.8 × 1/20 = 588 N. Total opposing force 1388 N.", "v = 24000 ÷ 1388 = 17.3 m s⁻¹."] }
  ]);

  /* ===================== S2 ===================== */
  add("ma-s2-hyp.3", [
    { q: "Calls arrive at a help desk at random, at a mean rate of 4 per hour. (a) Find the probability of exactly 6 calls in an hour. (b) Find the probability of more than 10 calls in a 2-hour period. After a change, 13 calls arrive in a 2-hour period. (c) Test, at the 5% level, whether the rate of calls has increased. State your hypotheses clearly.", marks: 9, kind: "method",
      ms: ["M1: \\(\\frac{e^{-4}4^6}{6!}\\)", "A1: 0.1042", "M1: X ~ Po(8), 1 − P(X ≤ 10)", "A1: 0.1841", "B1: \\(H_0: \\lambda = 8\\), \\(H_1: \\lambda > 8\\) (or in terms of the hourly rate)", "M1: P(X ≥ 13) = 1 − P(X ≤ 12)", "A1: 0.0638", "M1: compares with 0.05: 0.0638 > 0.05, not significant", "A1: there is insufficient evidence that the rate of calls has increased"],
      ans: "0.1042; 0.1841; P(X ≥ 13) = 0.0638 > 0.05, so no evidence the rate has increased", check: { v: [0.1042, 0.1841, 0.0638], hint: "the three probabilities" },
      worked: ["(a) X ~ Po(4): \\(P(X = 6) = \\frac{e^{-4}4^6}{720} = 0.1042\\).", "(b) In 2 hours Y ~ Po(8): P(Y > 10) = 1 − 0.8159 = 0.1841.", "(c) H₀: λ = 8, H₁: λ > 8 (per 2 hours). Under H₀, P(Y ≥ 13) = 1 − 0.9362 = 0.0638.", "0.0638 > 0.05, so do not reject H₀: there is insufficient evidence that the rate has increased."] }
  ]);

  add("ma-s2-crv.2", [
    { q: "The random variable X has probability density function \\(f(x) = k(4x - x^2)\\) for \\(0 \\leq x \\leq 3\\), and 0 otherwise. (a) Show that \\(k = \\frac{1}{9}\\). (b) Find E(X). (c) Write down the mode of X. (d) Show that the median of X lies between 1.7 and 1.8.", marks: 8, kind: "method",
      ms: ["M1: \\(\\int_0^3 k(4x - x^2)\\,dx = 1\\)", "A1*: \\(k(18 - 9) = 1\\), so \\(k = \\frac{1}{9}\\)", "M1: \\(E(X) = \\int_0^3 \\frac{1}{9}(4x^2 - x^3)\\,dx\\)", "M1: integrates: \\(\\frac{1}{9}\\left[\\frac{4x^3}{3} - \\frac{x^4}{4}\\right]_0^3\\)", "A1: E(X) = 1.75", "B1: mode = 2 (where f'(x) = 0)", "M1: \\(F(x) = \\frac{1}{9}\\left(2x^2 - \\frac{x^3}{3}\\right)\\); finds F(1.7) and F(1.8)", "A1: F(1.7) = 0.460 < 0.5 < 0.504 = F(1.8), so the median lies between them"],
      ans: "E(X) = 1.75; mode 2; F(1.7) = 0.460 and F(1.8) = 0.504", check: { v: [1.75, 2], hint: "E(X), then the mode" },
      worked: ["(a) \\(\\int_0^3 (4x - x^2)\\,dx = [2x^2 - \\frac{x^3}{3}]_0^3 = 18 - 9 = 9\\), so 9k = 1.", "(b) \\(E(X) = \\frac{1}{9}[\\frac{4x^3}{3} - \\frac{x^4}{4}]_0^3 = \\frac{1}{9}(36 - 20.25) = 1.75\\).", "(c) f′(x) = k(4 − 2x) = 0 at x = 2, inside the range: mode 2.", "(d) \\(F(x) = \\frac{1}{9}(2x^2 - \\frac{x^3}{3})\\). F(1.7) = 0.460 and F(1.8) = 0.504, so F crosses 0.5 between them."] }
  ]);

  /* ===================== M3 ===================== */
  add("ma-m3-dyn.1", [
    { q: "A particle P of mass 0.5 kg moves with simple harmonic motion about a fixed point O, with amplitude 0.3 m and period \\(\\frac{\\pi}{2}\\) s. (a) Find the maximum speed of P. (b) Find the speed of P when it is 0.18 m from O. (c) Find the time P takes to move directly from O to a point 0.15 m from O. (d) Find the maximum resultant force on P.", marks: 9, kind: "method",
      ms: ["B1: \\(\\omega = \\frac{2\\pi}{T} = 4\\)", "A1: \\(v_{max} = a\\omega = 1.2\\) m s⁻¹", "M1: \\(v^2 = \\omega^2(a^2 - x^2)\\)", "M1: \\(v^2 = 16(0.09 - 0.0324)\\)", "A1: v = 0.96 m s⁻¹", "M1: \\(x = a\\sin\\omega t\\): \\(0.15 = 0.3\\sin 4t\\)", "A1: \\(t = \\frac{\\pi}{24} = 0.131\\) s", "M1: maximum force at maximum displacement: \\(m\\omega^2 a\\)", "A1: 2.4 N"],
      ans: "1.2 m s⁻¹; 0.96 m s⁻¹; 0.131 s; 2.4 N", check: { v: [1.2, 0.96, 0.1309, 2.4], hint: "two speeds, the time, the force" },
      worked: ["ω = 2π ÷ (π/2) = 4 rad s⁻¹.", "(a) v_max = aω = 0.3 × 4 = 1.2 m s⁻¹.", "(b) \\(v = 4\\sqrt{0.09 - 0.0324} = 4 \\times 0.24 = 0.96\\) m s⁻¹.", "(c) From O, x = 0.3 sin 4t. sin 4t = 0.5 gives 4t = π/6, t = π/24 = 0.131 s.", "(d) F_max = mω²a = 0.5 × 16 × 0.3 = 2.4 N."] }
  ]);

  add("ma-m3-cir.2", [
    { q: "A particle of mass 0.3 kg is attached to a light inextensible string of length 0.8 m. The other end is fixed at O. The particle moves in a vertical circle about O, with speed 7 m s⁻¹ at its lowest point. (a) Find its speed at the highest point. (b) Find the tension in the string at the highest point. (c) Find the least speed at the lowest point for the particle to complete vertical circles.", marks: 8, kind: "method",
      ms: ["M1: energy: \\(\\frac{1}{2}m(7^2) = \\frac{1}{2}mv^2 + mg(1.6)\\)", "A1: correct equation", "A1: v = 4.2 m s⁻¹", "M1: at the top: \\(T + mg = \\frac{mv^2}{r}\\)", "A1: correct substitution", "A1: T = 3.675 N (3.68 N)", "M1: at the top \\(T \\geq 0\\), so \\(v^2 \\geq gr\\), and \\(u^2 = v^2 + 4gr \\geq 5gr\\)", "A1: \\(u = \\sqrt{39.2} = 6.26\\) m s⁻¹"],
      ans: "4.2 m s⁻¹; 3.68 N; 6.26 m s⁻¹", check: { v: [4.2, 3.675, 6.261], hint: "speed, tension, least speed" },
      worked: ["(a) The top is 1.6 m above the bottom. \\(v^2 = 49 - 2(9.8)(1.6) = 17.64\\), v = 4.2 m s⁻¹.", "(b) At the top both T and the weight point to the centre: \\(T = \\frac{0.3 \\times 17.64}{0.8} - 0.3 \\times 9.8 = 6.615 - 2.94 = 3.675\\) N.", "(c) The string must stay taut at the top: v² ≥ gr. With \\(u^2 = v^2 + 4gr\\), \\(u^2 \\geq 5gr = 39.2\\), so u ≥ 6.26 m s⁻¹."] }
  ]);

  /* ===================== S3 ===================== */
  add("ma-s3-est.3", [
    { q: "A random sample of 50 bolts has mean length 12.4 mm, and an unbiased estimate of the population variance of 4.8 mm². (a) Find a 95% confidence interval for the mean length of all bolts. (b) Test, at the 5% level, whether the mean length is less than 13 mm. State your hypotheses and conclusion clearly.", marks: 9, kind: "method",
      ms: ["M1: standard error \\(\\sqrt{\\frac{4.8}{50}} = 0.3098\\)", "B1: z = 1.96", "M1: \\(12.4 \\pm 1.96 \\times 0.3098\\)", "A1: (11.79, 13.01)", "B1: \\(H_0: \\mu = 13\\), \\(H_1: \\mu < 13\\)", "M1: \\(z = \\frac{12.4 - 13}{0.3098}\\)", "A1: z = −1.94", "M1: compares with the critical value −1.6449 (or p = 0.026 < 0.05)", "A1: reject H₀: there is evidence that the mean length is less than 13 mm"],
      ans: "(11.79, 13.01); z = −1.94 < −1.6449, so reject H₀", check: { v: [11.79, 13.01, -1.94], hint: "the interval ends, then z" },
      worked: ["(a) The sample is large, so the Central Limit Theorem applies: \\(\\bar{X} \\approx N(\\mu, \\frac{4.8}{50})\\). SE = 0.3098.", "Interval: 12.4 ± 1.96 × 0.3098 = 12.4 ± 0.607 = (11.79, 13.01).", "(b) H₀: μ = 13, H₁: μ < 13. z = −0.6 ÷ 0.3098 = −1.94.", "One-tailed 5% critical value −1.6449; −1.94 is in the critical region, so reject H₀.", "Notice: 13 is inside the two-sided 95% interval, but the one-tailed test still rejects. They answer different questions."] }
  ]);

  add("ma-s3-cmb.0", [
    { q: "X ~ N(50, 9) and Y ~ N(30, 4) are independent. (a) Find P(X + Y > 85). (b) Find P(X > 2Y). (c) Find the mean and variance of 3X − 2Y.", marks: 8, kind: "method",
      ms: ["M1: X + Y ~ N(80, 13)", "M1: standardises: \\(\\frac{85 - 80}{\\sqrt{13}} = 1.387\\)", "A1: 0.0828 (accept 0.0823 from tables)", "M1: X − 2Y with mean 50 − 60 = −10", "M1: variance 9 + 4 × 4 = 25", "A1: P(X − 2Y > 0) = P(Z > 2) = 0.0228", "B1: E(3X − 2Y) = 90", "B1: Var(3X − 2Y) = 9 × 9 + 4 × 4 = 97"],
      ans: "0.0828; 0.0228; mean 90, variance 97", check: { v: [0.0828, 0.0228, 90, 97], hint: "two probabilities, mean, variance" },
      worked: ["(a) X + Y ~ N(80, 13). z = 5 ÷ 3.606 = 1.387, so P = 1 − 0.9172 = 0.0828. (Rounding z to 1.39 and using tables gives 0.0823, which also earns the mark.)", "(b) X − 2Y: mean 50 − 60 = −10; variance 9 + 2² × 4 = 25. P(X − 2Y > 0) = P(Z > 2) = 0.0228.", "(c) E = 3 × 50 − 2 × 30 = 90. Var = 3² × 9 + 2² × 4 = 97. Variances always add."] }
  ]);

  /* ===================== FP1 ===================== */
  add("fm-fp1-cx.2", [
    { q: "\\(f(z) = z^3 - 4z^2 + 9z - 10\\). Given that \\(z = 1 + 2i\\) is a root of f(z) = 0: (a) find the other two roots; (b) find the modulus and argument of \\(1 + 2i\\), giving the argument in radians to 3 decimal places; (c) show the three roots on an Argand diagram and find the area of the triangle they form.", marks: 9, kind: "method",
      ms: ["B1: 1 − 2i is also a root (real coefficients)", "M1: forms the quadratic factor: \\(z^2 - 2z + 5\\)", "M1: divides or compares coefficients to find the linear factor", "A1: z = 2", "B1: \\(|1 + 2i| = \\sqrt{5}\\)", "M1: \\(\\arg = \\arctan 2\\)", "A1: 1.107", "M1: vertices (1, 2), (1, −2), (2, 0); base 4, height 1", "A1: area 2"],
      ans: "z = 1 − 2i and z = 2; modulus √5, argument 1.107; area 2", check: { v: [2.236, 1.107, 2], hint: "modulus, argument, area" },
      worked: ["(a) Real coefficients, so the conjugate 1 − 2i is a root.", "\\((z - 1 - 2i)(z - 1 + 2i) = (z - 1)^2 + 4 = z^2 - 2z + 5\\).", "\\(z^3 - 4z^2 + 9z - 10 = (z^2 - 2z + 5)(z - 2)\\), so the third root is 2.", "(b) \\(|1 + 2i| = \\sqrt{5} = 2.236\\); arg = arctan 2 = 1.107 (first quadrant).", "(c) The points (1, 2), (1, −2) and (2, 0): base 4 on the line x = 1, height 1, area ½ × 4 × 1 = 2."] }
  ]);

  add("fm-fp1-ser.0", [
    { q: "(a) Use the standard results for \\(\\sum r\\) and \\(\\sum r^2\\) to show that \\(\\displaystyle\\sum_{r=1}^{n} r(r + 3) = \\frac{1}{3}n(n + 1)(n + 5)\\). (b) Hence find \\(\\displaystyle\\sum_{r=11}^{20} r(r + 3)\\). (c) Find the value of n for which \\(\\displaystyle\\sum_{r=1}^{n} r(r + 3) = 4n(n + 1)\\).", marks: 8, kind: "proof",
      ms: ["M1: splits into \\(\\sum r^2 + 3\\sum r\\)", "M1: uses both standard formulae", "M1: takes out the factor \\(\\frac{1}{6}n(n + 1)\\)", "A1*: \\(\\frac{1}{6}n(n + 1)(2n + 10) = \\frac{1}{3}n(n + 1)(n + 5)\\)", "M1: \\(S_{20} - S_{10}\\)", "A1: 3500 − 550 = 2950", "M1: \\(\\frac{1}{3}(n + 5) = 4\\)", "A1: n = 7"],
      ans: "2950; n = 7", check: { v: [2950, 7], hint: "the sum, then n" },
      worked: ["(a) \\(\\sum r(r + 3) = \\frac{1}{6}n(n + 1)(2n + 1) + \\frac{3}{2}n(n + 1) = \\frac{1}{6}n(n + 1)(2n + 1 + 9)\\).", "\\(= \\frac{1}{6}n(n + 1)(2n + 10) = \\frac{1}{3}n(n + 1)(n + 5)\\).", "(b) \\(S_{20} = \\frac{1}{3}(20)(21)(25) = 3500\\); \\(S_{10} = \\frac{1}{3}(10)(11)(15) = 550\\). Sum from 11 to 20 = 2950 (subtract \\(S_{10}\\), not \\(S_{11}\\)).", "(c) \\(\\frac{1}{3}n(n + 1)(n + 5) = 4n(n + 1)\\). n ≥ 1, so divide by n(n + 1): n + 5 = 12, n = 7."] }
  ]);

  /* ===================== FP2 ===================== */
  add("fm-fp2-de2.1", [
    { q: "(a) Find the general solution of \\(\\dfrac{d^2y}{dx^2} + 4\\dfrac{dy}{dx} + 4y = 8e^{2x}\\). (b) Given that y = 1 and \\(\\dfrac{dy}{dx} = 0\\) when x = 0, find the particular solution.", marks: 9, kind: "method",
      ms: ["M1: auxiliary equation \\(m^2 + 4m + 4 = 0\\)", "A1: m = −2 (repeated)", "A1: CF \\(y = (A + Bx)e^{-2x}\\)", "M1: tries \\(y = ke^{2x}\\) and substitutes", "A1: 16k = 8, so \\(k = \\frac{1}{2}\\)", "A1ft: \\(y = (A + Bx)e^{-2x} + \\frac{1}{2}e^{2x}\\)", "M1: uses y(0) = 1: \\(A = \\frac{1}{2}\\)", "M1: differentiates and uses y′(0) = 0: \\(B - 2A + 1 = 0\\)", "A1: B = 0, so \\(y = \\frac{1}{2}e^{-2x} + \\frac{1}{2}e^{2x}\\) (= cosh 2x)"],
      ans: "\\(y = (A + Bx)e^{-2x} + \\frac{1}{2}e^{2x}\\); \\(y = \\frac{1}{2}e^{-2x} + \\frac{1}{2}e^{2x}\\)", check: { v: [0.5, 0, 0.5], hint: "A, B and k (the coefficient of e^(2x))" },
      worked: ["(a) \\(m^2 + 4m + 4 = (m + 2)^2 = 0\\): repeated root −2, so CF \\((A + Bx)e^{-2x}\\).", "Try \\(y = ke^{2x}\\): \\(4k + 8k + 4k = 16k = 8\\), so \\(k = \\frac{1}{2}\\).", "General solution: \\(y = (A + Bx)e^{-2x} + \\frac{1}{2}e^{2x}\\).", "(b) x = 0: A + ½ = 1, so A = ½.", "\\(y' = (B - 2A - 2Bx)e^{-2x} + e^{2x}\\); at x = 0: B − 1 + 1 = 0, so B = 0.", "\\(y = \\frac{1}{2}(e^{2x} + e^{-2x}) = \\cosh 2x\\)."] }
  ]);

  add("fm-fp2-pol.1", [
    { q: "The curve C has polar equation \\(r = 2 + \\cos\\theta\\), \\(0 \\leq \\theta < 2\\pi\\). (a) Find the exact area enclosed by C. (b) Find the polar coordinates of the point on C, with \\(0 < \\theta < \\frac{\\pi}{2}\\), where the tangent is parallel to the initial line. Give θ to 3 decimal places.", marks: 8, kind: "method",
      ms: ["M1: \\(\\frac{1}{2}\\int_0^{2\\pi}(2 + \\cos\\theta)^2\\,d\\theta\\)", "M1: expands and uses \\(\\cos^2\\theta = \\frac{1}{2}(1 + \\cos 2\\theta)\\)", "A1: \\(\\frac{1}{2}\\int_0^{2\\pi}\\left(\\frac{9}{2} + 4\\cos\\theta + \\frac{1}{2}\\cos 2\\theta\\right)d\\theta\\)", "A1: \\(\\frac{9\\pi}{2}\\)", "M1: \\(\\frac{d}{d\\theta}(r\\sin\\theta) = 0\\)", "A1: \\(2\\cos\\theta + \\cos 2\\theta = 0\\), so \\(2\\cos^2\\theta + 2\\cos\\theta - 1 = 0\\)", "M1: \\(\\cos\\theta = \\frac{-1 + \\sqrt{3}}{2}\\)", "A1: θ = 1.196, \\(r = \\frac{3 + \\sqrt{3}}{2}\\) (2.366)"],
      ans: "\\(\\frac{9\\pi}{2}\\); θ = 1.196, r = 2.366", check: { v: [14.137, 1.196, 2.366], hint: "the area (as a decimal), θ, r" },
      worked: ["(a) \\((2 + \\cos\\theta)^2 = 4 + 4\\cos\\theta + \\cos^2\\theta = \\frac{9}{2} + 4\\cos\\theta + \\frac{1}{2}\\cos 2\\theta\\).", "Over a full turn the cosine terms integrate to 0: area = \\(\\frac{1}{2} \\times \\frac{9}{2} \\times 2\\pi = \\frac{9\\pi}{2}\\).", "(b) \\(y = r\\sin\\theta = 2\\sin\\theta + \\sin\\theta\\cos\\theta\\); \\(\\frac{dy}{d\\theta} = 2\\cos\\theta + \\cos 2\\theta = 0\\).", "\\(2\\cos^2\\theta + 2\\cos\\theta - 1 = 0\\), so \\(\\cos\\theta = \\frac{-1 + \\sqrt{3}}{2} = 0.366\\) (the other root is below −1).", "θ = 1.196, r = 2 + 0.366 = 2.366."] }
  ]);

  /* ===================== FP3 ===================== */
  add("fm-fp3-hyp.1", [
    { q: "(a) Starting from the definition of sinh x in exponentials, show that \\(\\operatorname{arsinh} x = \\ln\\left(x + \\sqrt{x^2 + 1}\\right)\\). (b) Hence find the exact value of \\(\\displaystyle\\int_0^2 \\frac{1}{\\sqrt{x^2 + 4}}\\,dx\\). (c) Solve \\(3\\cosh x - \\sinh x = 3\\), giving exact answers.", marks: 9, kind: "proof",
      ms: ["M1: \\(x = \\frac{1}{2}(e^y - e^{-y})\\), so \\(e^{2y} - 2xe^y - 1 = 0\\)", "M1: solves the quadratic in \\(e^y\\)", "A1*: rejects the negative root: \\(y = \\ln(x + \\sqrt{x^2 + 1})\\)", "M1: \\(\\left[\\operatorname{arsinh}\\frac{x}{2}\\right]_0^2\\)", "A1: arsinh 1", "A1: \\(\\ln(1 + \\sqrt{2})\\)", "M1: writes in exponentials: \\(e^x + 2e^{-x} = 3\\)", "M1: \\(e^{2x} - 3e^x + 2 = 0\\), so \\(e^x = 1\\) or 2", "A1: x = 0 or x = ln 2"],
      ans: "\\(\\ln(1 + \\sqrt{2})\\); x = 0 or x = ln 2", check: { v: [0.8814, 0, 0.6931], hint: "the integral, then both solutions" },
      worked: ["(a) Let y = arsinh x, so \\(x = \\frac{1}{2}(e^y - e^{-y})\\). Multiply by \\(2e^y\\): \\(e^{2y} - 2xe^y - 1 = 0\\).", "\\(e^y = x \\pm \\sqrt{x^2 + 1}\\). \\(e^y > 0\\), so take +: \\(y = \\ln(x + \\sqrt{x^2 + 1})\\).", "(b) \\(\\int \\frac{1}{\\sqrt{x^2 + 4}}dx = \\operatorname{arsinh}\\frac{x}{2}\\). From 0 to 2: arsinh 1 = \\(\\ln(1 + \\sqrt{2})\\).", "(c) \\(\\frac{3}{2}(e^x + e^{-x}) - \\frac{1}{2}(e^x - e^{-x}) = e^x + 2e^{-x} = 3\\).", "Multiply by \\(e^x\\): \\(e^{2x} - 3e^x + 2 = 0\\), so \\(e^x = 1\\) or 2: x = 0 or ln 2."] }
  ]);

  add("fm-fp3-mat.1", [
    { q: "\\(\\mathbf{A} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}\\). (a) Find the eigenvalues of A. (b) Find a normalised eigenvector for each eigenvalue. (c) Write down an orthogonal matrix P and a diagonal matrix D such that \\(\\mathbf{P}^T\\mathbf{A}\\mathbf{P} = \\mathbf{D}\\).", marks: 8, kind: "method",
      ms: ["M1: \\(\\det(\\mathbf{A} - \\lambda\\mathbf{I}) = (2 - \\lambda)^2 - 1 = 0\\)", "A1: λ = 1", "A1: λ = 3", "M1: solves \\((\\mathbf{A} - \\lambda\\mathbf{I})\\mathbf{x} = \\mathbf{0}\\) for one eigenvalue", "A1: λ = 1: \\(\\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}\\)", "A1: λ = 3: \\(\\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}\\)", "B1: P has the normalised eigenvectors as columns", "B1: D = diag(1, 3) in the matching order"],
      ans: "λ = 1, 3; \\(\\mathbf{P} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ -1 & 1 \\end{pmatrix}\\), \\(\\mathbf{D} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 3 \\end{pmatrix}\\)", check: { v: [1, 3], hint: "the two eigenvalues" },
      worked: ["(a) \\((2 - \\lambda)^2 - 1 = 0\\), so \\(2 - \\lambda = \\pm 1\\): λ = 1 or 3.", "(b) λ = 1: x + y = 0, so (1, −1), normalised \\(\\frac{1}{\\sqrt{2}}(1, -1)\\).", "λ = 3: −x + y = 0, so (1, 1), normalised \\(\\frac{1}{\\sqrt{2}}(1, 1)\\).", "(c) A is symmetric, so its eigenvectors are perpendicular and P (columns = normalised eigenvectors) is orthogonal: \\(\\mathbf{P}^{-1} = \\mathbf{P}^T\\).", "\\(\\mathbf{D} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 3 \\end{pmatrix}\\), with the eigenvalues in the same order as the columns of P."] }
  ]);
})();
