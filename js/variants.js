/* =======================================================================
   NEW VERSIONS (v6.43): a question you haven't seen, every time it matters.

   Why: answering the same question again shows you remember that question, not
   the idea. So a review asks, in order: a lesson question you haven't met; a new
   version made here; then the one you saw longest ago. Only a right answer to an
   unseen question can push the next review beyond 3 weeks (core.js updateSrs).

   Three kinds, for Biology and Chemistry:
   - calculations with new numbers (worked out in code from the data)
   - graphs, diagrams and results tables to read
   - "explain" questions set in a new situation
   The questions are original, written for this app, and not reviewed by a teacher.

   A version is stored on LESSONS[id].questions under a text key, "v.<name>.<seed>",
   so everything that looks a question up by number finds it too. The same seed
   always gives the same question, so old answers can be shown again later.
   ======================================================================= */
const VARIANTS = {};   // { pointId: [{ k, n: how many different versions, mk(rng) }] }
const VK = {};         // the helpers below, for the other js/variants-*.js files
function rngFrom(seed) { let t = (seed + 1) * 0x6D2B79F5 | 0; return () => { t = t + 0x6D2B79F5 | 0; let r = Math.imul(t ^ t >>> 15, 1 | t); r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r; return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }
(() => {
const SUPS = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
const sup = (n) => String(n).split("").map(c => SUPS[c]).join("");
function sf(x, n = 3) {
  x = Number((x * (1 + 1e-12)).toPrecision(n)); if (!x) return "0";
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e >= 5 || e < -3) return `${(x / 10 ** e).toFixed(n - 1)} × 10${sup(e)}`;
  return e >= n ? String(Math.round(x)) : x.toFixed(Math.max(0, n - 1 - e));
}
const minus = (x) => String(x).replace("-", "−"), signed = (x, d = 0) => (x > 0 ? "+" : "") + minus(x.toFixed(d));
const pick = (r, a) => a[Math.floor(r() * a.length)];
const num = (r, lo, hi, step) => Number((lo + Math.floor(r() * (Math.round((hi - lo) / step) + 1)) * step).toFixed(6));
const fix = (x, d) => Number(x).toFixed(d);
// The final answer, checked by the app: tol is a share of the answer.
const ans = (v, hint, tol = 0.012) => ({ check: { v: [v], tol: Math.abs(v) < 1 ? tol * Math.abs(v) : tol, hint } });
const add = (ids, k, n, mk) => [].concat(ids).forEach(id => (VARIANTS[id] ||= []).push({ k, n, mk }));
// Questions in words: a list of situations, one per version.
const ctx = (id, k, list) => add(id, k, list.length, (r, seed) => { const [q, ms, more] = list[seed % list.length]; return { q, ms, marks: ms.length, ...more }; });

/* ---------- Graphs ---------- */
function plot({ x, y, w = 320, h = 210, lines = [], notes = [], title }) {
  const L = 48, R = 16, T = 12, B = 40, X = (v) => L + (v - x.min) / (x.max - x.min) * (w - L - R), Y = (v) => h - B - (v - y.min) / (y.max - y.min) * (h - T - B);
  const ticks = (a) => { const o = []; for (let v = a.min; v <= a.max + 1e-9; v += a.step) o.push(Number(v.toFixed(6))); return o; };
  const D = ["", "6 4", "2 3"];
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg" class="qplot">
    ${ticks(x).map(v => `<line class="g" x1="${X(v)}" y1="${T}" x2="${X(v)}" y2="${h - B}"/><text x="${X(v)}" y="${h - B + 14}" text-anchor="middle">${x.fmt ? x.fmt(v) : minus(v)}</text>`).join("")}
    ${ticks(y).map(v => `<line class="g" x1="${L}" y1="${Y(v)}" x2="${w - R}" y2="${Y(v)}"/><text x="${L - 5}" y="${Y(v) + 4}" text-anchor="end">${y.fmt ? y.fmt(v) : minus(v)}</text>`).join("")}
    <path class="ax" d="M${L} ${T}V${h - B}H${w - R}"/>
    ${lines.map((l, i) => `<path class="ln l${i}" stroke-dasharray="${D[i] || ""}" d="M${l.p.map(([a, b]) => `${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join("L")}"/>${l.dots ? l.p.map(([a, b]) => `<circle class="dt" cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="3"/>`).join("") : ""}${l.name ? `<text class="nm" x="${X(l.at[0])}" y="${Y(l.at[1])}">${l.name}</text>` : ""}`).join("")}
    ${notes.map(([a, b, t]) => `<text class="nm" x="${X(a)}" y="${Y(b)}">${t}</text>`).join("")}
    <text x="${(L + w - R) / 2}" y="${h - 6}" text-anchor="middle" class="lb">${x.label}</text><text transform="translate(12 ${(T + h - B) / 2}) rotate(-90)" text-anchor="middle" class="lb">${y.label}</text></svg>`;
}
const curve = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; });

/* ===================== Chemistry ===================== */
const NA = 6.02e23, R = 8.31;
add("chem-amounts.0", "particles", 200, r => {
  const [f, name, M, per, what] = pick(r, [["CO₂", "carbon dioxide", 44, 3, "atoms"], ["H₂O", "water", 18, 3, "atoms"], ["NH₃", "ammonia", 17, 4, "atoms"], ["CH₄", "methane", 16, 5, "atoms"], ["MgCl₂", "magnesium chloride", 95.3, 2, "chloride ions"], ["Na₂CO₃", "sodium carbonate", 106, 2, "sodium ions"], ["AlCl₃", "aluminium chloride", 133.5, 3, "chlorine atoms"]]);
  const m = num(r, 0.5, 9.5, 0.05), n = m / M, v = n * per * NA;
  return { q: `Calculate the number of ${what} in ${fix(m, 2)} g of ${name}, ${f}.\n(Molar mass of ${f} = ${M} g mol⁻¹. Avogadro constant = 6.02 × 10²³ mol⁻¹)`, marks: 3,
    ms: [`moles of ${f} = ${fix(m, 2)} ÷ ${M} = ${sf(n)}`, `moles of ${what} = ${sf(n)} × ${per} = ${sf(n * per)}`, `number = ${sf(n * per)} × 6.02 × 10²³ = ${sf(v)}`], ...ans(v, "a number in standard form, like 1.2e23", 0.015) };
});
add("chem-amounts.1", "formula", 60, r => {
  const [emp, mol, name, c, h, o, k] = pick(r, [["CH₂O", "C₂H₄O₂", "ethanoic acid", 1, 2, 1, 2], ["C₂H₄O", "C₄H₈O₂", "ethyl ethanoate", 2, 4, 1, 2], ["CH₂O", "C₃H₆O₃", "lactic acid", 1, 2, 1, 3], ["C₃H₆O", "C₆H₁₂O₂", "a six-carbon ester", 3, 6, 1, 2], ["C₂H₃O₂", "C₄H₆O₄", "butanedioic acid", 2, 3, 2, 2], ["C₃H₄O₃", "C₆H₈O₆", "vitamin C", 3, 4, 3, 2], ["C₂H₅O", "C₄H₁₀O₂", "a diol", 2, 5, 1, 2]]);
  const M = 12 * c + h + 16 * o, C = 1200 * c / M, H = 100 * h / M, O = 100 - Number(fix(C, 1)) - Number(fix(H, 1)), d = Math.min(C / 12, H, O / 16);
  return { q: `A compound contains ${fix(C, 1)}% carbon, ${fix(H, 1)}% hydrogen and ${fix(O, 1)}% oxygen by mass. Its molar mass is ${M * k} g mol⁻¹.\nFind its empirical formula and its molecular formula.`, marks: 3,
    ms: [`divide by Ar: C ${fix(C / 12, 2)}, H ${fix(H, 2)}, O ${fix(O / 16, 2)}`, `divide by the smallest (${fix(d, 2)}) to get the empirical formula ${emp}`, `${M * k} ÷ ${M} = ${k}, so the molecular formula is ${mol}`] };
});
add("chem-amounts.3", "yield", 300, r => {
  const [q, a, Ma, b, Mb, ra, rb] = pick(r, [["CaCO₃ → CaO + CO₂", "CaCO₃", 100.1, "CaO", 56.1, 1, 1], ["2Mg + O₂ → 2MgO", "Mg", 24.3, "MgO", 40.3, 2, 2], ["Fe₂O₃ + 3CO → 2Fe + 3CO₂", "Fe₂O₃", 159.6, "Fe", 55.8, 1, 2], ["4Al + 3O₂ → 2Al₂O₃", "Al", 27, "Al₂O₃", 102, 4, 2], ["C₂H₅OH + CH₃COOH → CH₃COOC₂H₅ + H₂O", "C₂H₅OH", 46, "CH₃COOC₂H₅", 88, 1, 1]]);
  const m = num(r, 2, 12, 0.1), y = num(r, 45, 92, 1), n = m / Ma, nb = n * rb / ra, th = nb * Mb, got = Number(sf(th * y / 100)), v = got / th * 100;
  return { q: `${q}\n${fix(m, 1)} g of ${a} gave ${got} g of ${b}. The other reactant was in excess.\nCalculate the percentage yield. (Molar masses: ${a} = ${Ma}, ${b} = ${Mb} g mol⁻¹)`, marks: 3,
    ms: [`moles of ${a} = ${fix(m, 1)} ÷ ${Ma} = ${sf(n)}`, `theoretical mass of ${b} = ${sf(nb)} × ${Mb} = ${sf(th)} g`, `percentage yield = ${got} ÷ ${sf(th)} × 100 = ${sf(v)}%`], ...ans(v, "a percentage") };
});
add("chem-amounts.4", "ppm", 300, r => {
  const [ion, M] = pick(r, [["nitrate ions, NO₃⁻", 62], ["fluoride ions, F⁻", 19], ["calcium ions, Ca²⁺", 40.1], ["chloride ions, Cl⁻", 35.5], ["iron(II) ions, Fe²⁺", 55.8]]), vol = pick(r, [200, 250, 400, 500, 750]), mg = num(r, 2, 40, 0.5), ppm = mg / (vol / 1000), c = ppm / 1000 / M;
  return { q: `A ${vol} cm³ sample of river water contains ${fix(mg, 1)} mg of ${ion}.\n(a) Calculate the concentration in parts per million by mass. Take 1 cm³ of the water to have a mass of 1 g.\n(b) Calculate the concentration in mol dm⁻³. (Molar mass = ${M} g mol⁻¹)`, marks: 3,
    ms: [`ppm = (${fix(mg, 1)} × 10⁻³ ÷ ${vol}) × 10⁶ = ${sf(ppm)}`, `mass in 1 dm³ = ${sf(ppm / 1000)} g`, `concentration = ${sf(ppm / 1000)} ÷ ${M} = ${sf(c)} mol dm⁻³`], ...ans(c, "part (b), in mol dm⁻³") };
});
add("chem-amounts.5", "gas", 400, r => {
  const M = num(r, 44, 120, 1), T = num(r, 330, 390, 1), p = num(r, 98, 104, 1), V = num(r, 60, 130, 1), n = p * 1000 * V * 1e-6 / (R * T), m = Number((n * M).toPrecision(3)), v = m / n;
  return { q: `${m} g of a volatile liquid was vaporised. The gas took up ${V} cm³ at ${T} K and ${p} kPa.\nCalculate the molar mass of the liquid. (R = 8.31 J mol⁻¹ K⁻¹)`, marks: 4,
    ms: [`conversions: p = ${p * 1000} Pa and V = ${sf(V * 1e-6)} m³`, `rearranges to n = pV ÷ RT`, `n = (${p * 1000} × ${sf(V * 1e-6)}) ÷ (8.31 × ${T}) = ${sf(n)} mol`, `M = ${m} ÷ ${sf(n)} = ${sf(v)} g mol⁻¹`], ...ans(v, "in g mol⁻¹", 0.015) };
});
add("chem-atomic.1", "ram", 300, r => {
  const [el, a] = pick(r, [["gallium", [69, 71]], ["copper", [63, 65]], ["bromine", [79, 81]], ["magnesium", [24, 25, 26]], ["silicon", [28, 29, 30]], ["boron", [10, 11]]]);
  const first = num(r, 50, 80, 0.1), ab = a.length === 2 ? [first, 100 - first] : (() => { const s = num(r, 3, 12, 0.1); return [first, s, 100 - first - s]; })(), v = a.reduce((t, m, i) => t + m * ab[i], 0) / 100;
  return { q: `A sample of ${el} from a meteorite was analysed in a mass spectrometer.\nCalculate the relative atomic mass of ${el} in this sample. Give your answer to 2 decimal places.`, marks: 2,
    table: { head: ["m/z", "Abundance / %"], rows: a.map((m, i) => [m, fix(ab[i], 1)]) }, ms: [`adds (mass × abundance) for each isotope and divides by 100: (${a.map((m, i) => `${m} × ${fix(ab[i], 1)}`).join(" + ")}) ÷ 100`, `Ar = ${fix(v, 2)}`], ...ans(v, "to 2 decimal places", 0.0004) };
});
add("chem-atomic.2", "jump", 4, (r, seed) => {
  const [el, g, e] = [["sodium", 1, [496, 4563, 6913, 9544, 13352]], ["magnesium", 2, [738, 1451, 7733, 10541, 13629]], ["aluminium", 3, [578, 1817, 2745, 11578, 14831]], ["silicon", 4, [789, 1577, 3232, 4356, 16091]]][seed % 4];
  return { q: `The table shows the first five ionisation energies of an element X in Period 3.\nDeduce the group X is in, and explain how the data show it.`, marks: 3, table: { head: ["Ionisation", "1st", "2nd", "3rd", "4th", "5th"], rows: [["Energy / kJ mol⁻¹", ...e]] },
    ms: [`X is in Group ${g} (it is ${el})`, `the largest jump is between the ${["1st and 2nd", "2nd and 3rd", "3rd and 4th", "4th and 5th"][g - 1]} ionisation energies`, `so the next electron is removed from an inner shell, closer to the nucleus with less shielding`] };
});
add("chem-bonding.2", "shape", 8, (r, seed) => {
  const [f, b, l, shape, ang] = [["H₃O⁺", 3, 1, "trigonal pyramidal", "about 107°"], ["NH₂⁻", 2, 2, "V-shaped (bent)", "about 104.5°"], ["BCl₃", 3, 0, "trigonal planar", "120°"], ["SiF₄", 4, 0, "tetrahedral", "109.5°"], ["PF₅", 5, 0, "trigonal bipyramidal", "90° and 120°"], ["SeF₆", 6, 0, "octahedral", "90°"], ["BeCl₂", 2, 0, "linear", "180°"], ["AsH₄⁺", 4, 0, "tetrahedral", "109.5°"]][seed % 8];
  return { q: `Predict the shape and the bond angle${ang.includes("and") ? "s" : ""} of ${f}. Explain your answer using electron-pair repulsion.`, marks: 4,
    ms: [`there are ${b} bonding pairs and ${l || "no"} lone pair${l === 1 ? "" : "s"} around the central atom`, `electron pairs repel to be as far apart as possible${l ? ", and lone pairs repel more than bonding pairs" : ""}`, `the shape is ${shape}`, `the bond angle is ${ang}`] };
});
add("chem-alkanes.3", "burn", 120, r => {
  const c = num(r, 3, 9, 1), h = 2 * c + 2, M = 12 * c + h, m = num(r, 1, 9, 0.1), n = m / M, o = c + h / 4, v = n * o * 24;
  return { q: `An alkane with the formula C${subs(c)}H${subs(h)} burns completely.\nCalculate the volume of oxygen, in dm³, needed to burn ${fix(m, 1)} g of it. (Molar gas volume = 24.0 dm³ mol⁻¹)`, marks: 4,
    ms: [`equation shows C${subs(c)}H${subs(h)} : O₂ is 1 : ${o}`, `moles of alkane = ${fix(m, 1)} ÷ ${M} = ${sf(n)}`, `moles of O₂ = ${sf(n)} × ${o} = ${sf(n * o)}`, `volume = ${sf(n * o)} × 24.0 = ${sf(v)} dm³`], ...ans(v, "in dm³", 0.015) };
});
function subs(n) { return String(n).split("").map(c => "₀₁₂₃₄₅₆₇₈₉"[c]).join(""); }
add("chem-energetics1.1", "calor", 300, r => {
  const t0 = num(r, 18, 22, 0.5), dT = num(r, 6, 14, 0.5), cool = num(r, 0.3, 0.6, 0.1), vol = pick(r, [50, 75, 100]), n = pick(r, [0.02, 0.025, 0.04, 0.05]), q = vol * 4.18 * dT, v = -q / n / 1000, top = t0 + dT;
  const line = (t) => top - cool * (t - 3), y0 = Math.floor(t0 / 5) * 5, y1 = Math.ceil((top + 1) / 5) * 5;
  return { q: `A solid was added to ${vol} cm³ of solution at 3 minutes. ${n} mol reacted. The graph shows the temperature.\nFind the corrected temperature rise at 3 minutes, and use it to calculate the enthalpy change in kJ mol⁻¹.\n(Specific heat capacity = 4.18 J g⁻¹ °C⁻¹. Take 1 cm³ of solution to have a mass of 1 g)`, marks: 4,
    svg: plot({ title: `Temperature against time: steady at ${t0} °C for 3 minutes, then a peak that cools steadily`, x: { min: 0, max: 10, step: 1, label: "Time / min" }, y: { min: y0, max: y1, step: (y1 - y0) > 15 ? 5 : 2.5, label: "Temperature / °C" }, lines: [{ p: [0, 1, 2].map(t => [t, t0]), dots: 1 }, { p: [4, 5, 6, 7, 8, 9, 10].map(t => [t, line(t)]), dots: 1 }] }),
    ms: [`extends the cooling line back to 3 minutes: temperature rise = ${fix(dT, 1)} °C (allow ± 0.5)`, `heat energy = ${vol} × 4.18 × ${fix(dT, 1)} = ${sf(q)} J`, `divides by moles: ${sf(q / 1000)} ÷ ${n} = ${sf(-v)} kJ mol⁻¹`, `the sign is negative because the temperature rises (exothermic)`], ...ans(v, "in kJ mol⁻¹, with its sign", 0.06) };
});
add("chem-energetics1.2", "hess", 40, r => {
  const f = { CO2: -394, H2O: -286 }, [n, name, fo, c, h] = pick(r, [["CH₄", "methane", -75, 1, 2], ["C₂H₆", "ethane", -85, 2, 3], ["C₃H₈", "propane", -104, 3, 4], ["C₄H₁₀", "butane", -126, 4, 5], ["C₂H₄", "ethene", 52, 2, 2], ["C₃H₆", "propene", 20, 3, 3]]), a = fo + num(r, -3, 3, 1), v = c * f.CO2 + h * f.H2O - a;
  return { q: `Use the enthalpy changes of formation to calculate the enthalpy change of combustion of ${name}, ${n}.`, marks: 3, table: { head: ["Substance", "ΔfH / kJ mol⁻¹"], rows: [[n + "(g)", signed(a)], ["CO₂(g)", "−394"], ["H₂O(l)", "−286"]] },
    ms: [`uses products minus reactants (or a correct cycle)`, `products: ${c > 1 ? c + " × " : ""}(−394) + ${h} × (−286) = ${minus(c * f.CO2 + h * f.H2O)}`, `ΔcH = ${minus(c * f.CO2 + h * f.H2O)} − (${signed(a)}) = ${minus(v)} kJ mol⁻¹`], ...ans(v, "in kJ mol⁻¹, with its sign", 0.002) };
});
add("chem-energetics1.3", "bonds", 60, r => {
  const X = pick(r, [["Cl", 243, 346, 432], ["Br", 193, 290, 366]]), b = { CH: 413 + num(r, -3, 3, 1), CC: 347, CeC: 612 }, v = b.CeC + X[1] - b.CC - 2 * X[2];
  return { q: `C₂H₄ + ${X[0]}₂ → C₂H₄${X[0]}₂\nUse the mean bond enthalpies to calculate the enthalpy change for this reaction, and give one reason the value differs from the data-book value.`, marks: 4, table: { head: ["Bond", "Mean bond enthalpy / kJ mol⁻¹"], rows: [["C=C", b.CeC], ["C–C", b.CC], ["C–H", b.CH], [`${X[0]}–${X[0]}`, X[1]], [`C–${X[0]}`, X[2]]] },
    ms: [`bonds broken: C=C and ${X[0]}–${X[0]}, total = ${b.CeC + X[1]}`, `bonds made: C–C and 2 × C–${X[0]}, total = ${b.CC + 2 * X[2]}`, `ΔH = ${b.CeC + X[1]} − ${b.CC + 2 * X[2]} = ${minus(v)} kJ mol⁻¹`, `mean bond enthalpies are averages over many compounds, so they aren't exact for these molecules`], ...ans(v, "in kJ mol⁻¹, with its sign", 0.01) };
});
add("chem-groups.0", "oxnum", 9, (r, seed) => {
  const [f, el, n, w] = [["K₂Cr₂O₇", "chromium", 6, "2(+1) + 2x + 7(−2) = 0"], ["KMnO₄", "manganese", 7, "+1 + x + 4(−2) = 0"], ["Na₂S₂O₃", "sulfur", 2, "2(+1) + 2x + 3(−2) = 0"], ["NaClO₃", "chlorine", 5, "+1 + x + 3(−2) = 0"], ["VO₂⁺", "vanadium", 5, "x + 2(−2) = +1"], ["NH₄⁺", "nitrogen", -3, "x + 4(+1) = +1"], ["H₂O₂", "oxygen", -1, "2(+1) + 2x = 0"], ["SO₃²⁻", "sulfur", 4, "x + 3(−2) = −2"], ["NaClO", "chlorine", 1, "+1 + x + (−2) = 0"]][seed % 9];
  return { q: `Work out the oxidation number of ${el} in ${f}. Show how you got it, and say what would happen to this number if the ${el} were reduced.`, marks: 3, ms: [`sets up the sum: ${w}`, `oxidation number = ${signed(n)}`, `reduction is gain of electrons, so the oxidation number would decrease (become less positive)`] };
});
add("chem-groups.5", "titre", 400, r => {
  const [acid, rat, eq] = pick(r, [["hydrochloric acid", 1, "HCl + NaOH → NaCl + H₂O"], ["sulfuric acid", 2, "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O"]]), base = num(r, 18, 27, 0.05), t1 = Number((base + 0.05).toFixed(2)), t2 = Number((base - 0.05).toFixed(2)), rough = base + 0.7, c = pick(r, [0.0950, 0.100, 0.105, 0.120, 0.150]), mean = base, n = c * mean / 1000, v = n / rat / 0.025;
  return { q: `25.0 cm³ portions of ${acid} were titrated with ${c.toFixed(3)} mol dm⁻³ sodium hydroxide.\n${eq}\nChoose the titres to use, and calculate the concentration of the ${acid}.`, marks: 4, table: { head: ["Titration", "Rough", "1", "2"], rows: [["Titre / cm³", fix(rough, 2), fix(t1, 2), fix(t2, 2)]] },
    ms: [`uses only the concordant titres 1 and 2: mean = ${fix(mean, 2)} cm³`, `moles of NaOH = ${c.toFixed(3)} × ${fix(mean, 2)} ÷ 1000 = ${sf(n)}`, `moles of acid in 25.0 cm³ = ${sf(n / rat)}`, `concentration = ${sf(n / rat)} ÷ 0.0250 = ${sf(v)} mol dm⁻³`], ...ans(v, "in mol dm⁻³") };
});
add("chem-kin-eq1.0", "maxwell", 2, (r, seed) => {
  const f = (k, s) => curve(x => s * x * Math.exp(-x / k), 0, 10), A = f(1.5, 1.5), B = f(2.3, 0.64), swap = seed % 2;
  return { q: `The graph shows how molecular energies are spread in the same gas at two temperatures, P and Q. Eₐ is marked at 6.\n(a) Which curve is the higher temperature? Give a reason.\n(b) Use the graph to explain why the reaction is faster at that temperature.`, marks: 4,
    svg: plot({ title: "Two Maxwell-Boltzmann curves, one with a lower peak further to the right", x: { min: 0, max: 10, step: 2, label: "Energy (arbitrary units)" }, y: { min: 0, max: 1, step: 0.5, label: "Number of molecules", fmt: () => "" }, lines: [{ p: A, name: swap ? "Q" : "P", at: [2.2, 0.8] }, { p: B, name: swap ? "P" : "Q", at: [4.6, 0.43] }, { p: [[6, 0], [6, 0.6]], name: "Eₐ", at: [6.15, 0.6] }] }),
    ms: [`curve ${swap ? "P" : "Q"}, because its peak is lower and further to the right`, `the area under the curve beyond Eₐ is larger`, `so a greater proportion of molecules have energy equal to or greater than the activation energy`, `so there are more successful collisions per second`] };
});
add("chem-p1.3", "uncert", 200, r => {
  const t = num(r, 12, 32, 0.05), v = 0.1 / t * 100, m = num(r, 0.8, 3, 0.01), w = 0.01 / m * 100;
  return { q: `A burette has an uncertainty of ±0.05 cm³ on each reading. A titre was ${fix(t, 2)} cm³.\n(a) Calculate the percentage uncertainty in the titre.\n(b) The solid used had a mass of ${fix(m, 2)} g, from two balance readings of ±0.005 g each. Show which measurement has the larger percentage uncertainty.\n(c) Suggest one change that lowers the percentage uncertainty in the titre.`, marks: 4,
    ms: [`two readings are taken, so the uncertainty is 2 × 0.05 = 0.10 cm³`, `percentage uncertainty in the titre = 0.10 ÷ ${fix(t, 2)} × 100 = ${sf(v, 2)}%`, `balance: 0.01 ÷ ${fix(m, 2)} × 100 = ${sf(w, 2)}%, so the ${v > w ? "titre" : "mass"} has the larger percentage uncertainty`, `use a larger titre, for example by making the solution in the burette more dilute`] };
});
add("chem-kinetics2.1", "orders", 100, r => {
  const a = pick(r, [1, 2]), b = pick(r, [0, 1, 2]), k = num(r, 1, 9, 0.5) * 1e-2, A = num(r, 0.1, 0.2, 0.05), B = num(r, 0.1, 0.2, 0.05), rate = (x, y) => k * x ** a * y ** b, rows = [[A, B], [2 * A, B], [2 * A, 3 * B]].map(([x, y], i) => [i + 1, fix(x, 2), fix(y, 2), sf(rate(x, y))]);
  const unit = { 1: "s⁻¹", 2: "dm³ mol⁻¹ s⁻¹", 3: "dm⁶ mol⁻² s⁻¹", 4: "dm⁹ mol⁻³ s⁻¹" }[a + b], O = ["zero", "first", "second"];
  return { q: `The table shows initial rates for a reaction between P and Q.\nDeduce the order with respect to P and to Q, then calculate the rate constant, k, with its units.`, marks: 5, table: { head: ["Run", "[P] / mol dm⁻³", "[Q] / mol dm⁻³", "Rate / mol dm⁻³ s⁻¹"], rows },
    ms: [`runs 1 and 2: [P] doubles and the rate goes up ${2 ** a} times, so ${O[a]} order in P`, `runs 2 and 3: [Q] triples and the rate ${b ? `goes up ${3 ** b} times` : "stays the same"}, so ${O[b]} order in Q`, `rate = k[P]${a > 1 ? "²" : ""}${b ? `[Q]${b > 1 ? "²" : ""}` : ""}`, `k = ${sf(k)}`, `units: ${unit}`], ...ans(k, "k, number only", 0.02) };
});
add("chem-kinetics2.3", "arrh", 200, r => {
  const Ea = num(r, 48, 110, 2), g = -Ea * 1000 / R, c = 20 + Ea * 1000 / R * 0.0031, x = [0.0031, 0.0032, 0.0033, 0.0034], f = (t) => c + g * t, lo = Math.floor(f(0.00345)), hi = Math.ceil(f(0.0031));
  const y = x.map(f);
  return { q: `ln k was measured for a reaction at different temperatures.\nUse two points on the straight line to find the gradient, then calculate the activation energy in kJ mol⁻¹.\n(R = 8.31 J mol⁻¹ K⁻¹, ln k = −Eₐ/RT + constant)`, marks: 4, table: { head: ["1/T / K⁻¹", ...x.map(t => t.toFixed(5))], rows: [["ln k", ...y.map(t => minus(fix(t, 2)))]] },
    ms: [`gradient = change in ln k ÷ change in 1/T = (${minus(fix(y[3], 2))} − ${fix(y[0], 2)}) ÷ (0.00340 − 0.00310) = ${minus(sf(g))}`, `uses gradient = −Eₐ ÷ R`, `Eₐ = ${sf(-g)} × 8.31 = ${sf(Ea * 1000)} J mol⁻¹`, `converts to kJ: Eₐ = ${sf(Ea)} kJ mol⁻¹`], ...ans(Ea, "in kJ mol⁻¹", 0.03) };
});
add(["chem-entropy.0", "chem-entropy.1"], "stotal", 300, r => {
  const H = num(r, 30, 180, 1), S = num(r, 90, 250, 1), T = pick(r, [298, 400, 500, 600, 700, 800]), sur = -H * 1000 / T, v = S + sur;
  return { q: `For a reaction, ΔH = +${H} kJ mol⁻¹ and ΔS(system) = +${S} J K⁻¹ mol⁻¹.\nCalculate ΔS(total) at ${T} K, and say whether the reaction is feasible at this temperature.`, marks: 4,
    ms: [`ΔS(surroundings) = −ΔH ÷ T, with ΔH in joules: −${H * 1000} ÷ ${T} = ${minus(fix(sur, 1))} J K⁻¹ mol⁻¹`, `ΔS(total) = ΔS(system) + ΔS(surroundings)`, `ΔS(total) = ${S} + (${minus(fix(sur, 1))}) = ${minus(fix(v, 1))} J K⁻¹ mol⁻¹`, v > 0 ? "feasible, because ΔS(total) is positive" : "not feasible, because ΔS(total) is negative"], ...ans(v, "in J K⁻¹ mol⁻¹, with its sign", 0.02) };
});
add("chem-entropy.2", "bornh", 5, (r, seed) => {
  const [f, M, X, Hf, am, ie, ax, ea] = [["NaCl", "Na", "Cl", -411, 107, 496, 122, -349], ["KCl", "K", "Cl", -437, 89, 419, 122, -349], ["NaBr", "Na", "Br", -361, 107, 496, 112, -325], ["KBr", "K", "Br", -394, 89, 419, 112, -325], ["LiF", "Li", "F", -616, 159, 520, 79, -328]][seed % 5], s = am + ie + ax + ea, v = Hf - s;
  return { q: `Use the data to calculate the lattice energy of ${f}(s).`, marks: 3, table: { head: ["Enthalpy change", "kJ mol⁻¹"], rows: [[`formation of ${f}(s)`, minus(Hf)], [`atomisation of ${M}`, "+" + am], [`first ionisation of ${M}`, "+" + ie], [`atomisation of ${X}`, "+" + ax], [`first electron affinity of ${X}`, minus(ea)]] },
    ms: [`uses a correct cycle: formation = atomisations + ionisation energy + electron affinity + lattice energy`, `sum of the other changes = ${am} + ${ie} + ${ax} − ${-ea} = ${s}`, `lattice energy = ${minus(Hf)} − ${s} = ${minus(v)} kJ mol⁻¹`], ...ans(v, "in kJ mol⁻¹, with its sign", 0.002) };
});
add("chem-equilibria.0", "kc", 300, r => {
  const a = num(r, 0.4, 1, 0.1), b = num(r, 0.4, 1, 0.1), x = num(r, 0.1, 0.3, 0.05), V = pick(r, [2, 4, 5]), A = a - x, B = b - x, C = 2 * x, v = (C / V) ** 2 / (A / V) / (B / V);
  return { q: `X(g) + Y(g) ⇌ 2Z(g)\n${fix(a, 1)} mol of X and ${fix(b, 1)} mol of Y were left to reach equilibrium in a ${V} dm³ flask. ${fix(C, 2)} mol of Z had formed.\nCalculate Kc, and say why it has no units.`, marks: 4,
    ms: [`moles at equilibrium: X ${fix(A, 2)} and Y ${fix(B, 2)}`, `Kc = [Z]² ÷ ([X][Y]), with concentrations = moles ÷ ${V}`, `Kc = (${sf(C / V)})² ÷ (${sf(A / V)} × ${sf(B / V)}) = ${sf(v)}`, `the concentration units cancel, because there are 2 moles on each side`], ...ans(v, "a number", 0.02) };
});
add("chem-acids.1", "weakph", 300, r => {
  const [n, pk] = pick(r, [["ethanoic acid", 1.74e-5], ["methanoic acid", 1.6e-4], ["benzoic acid", 6.3e-5], ["propanoic acid", 1.35e-5]]), c = num(r, 0.05, 0.9, 0.05), h = Math.sqrt(pk * c), v = -Math.log10(h);
  return { q: `Calculate the pH of ${fix(c, 2)} mol dm⁻³ ${n}. (Ka = ${sf(pk)} mol dm⁻³)\nState one assumption you made.`, marks: 4,
    ms: [`[H⁺]² = Ka × [HA]`, `[H⁺] = √(${sf(pk)} × ${fix(c, 2)}) = ${sf(h)} mol dm⁻³`, `pH = −log[H⁺] = ${fix(v, 2)}`, `assumes [HA] at equilibrium equals the starting concentration (very little dissociates), or that [H⁺] = [A⁻]`], ...ans(v, "pH to 2 decimal places", 0.008) };
});
add("chem-acids.1", "basepH", 200, r => {
  const c = num(r, 0.01, 0.4, 0.005), two = r() < 0.4, oh = two ? 2 * c : c, h = 1e-14 / oh, v = -Math.log10(h);
  return { q: `Calculate the pH of ${sf(c)} mol dm⁻³ ${two ? "barium hydroxide, Ba(OH)₂" : "potassium hydroxide, KOH"}, at 298 K. (Kw = 1.00 × 10⁻¹⁴ mol² dm⁻⁶)`, marks: 3, ms: [`[OH⁻] = ${sf(oh)} mol dm⁻³${two ? " (two OH⁻ for each Ba(OH)₂)" : ""}`, `[H⁺] = 1.00 × 10⁻¹⁴ ÷ ${sf(oh)} = ${sf(h)} mol dm⁻³`, `pH = ${fix(v, 2)}`], ...ans(v, "pH to 2 decimal places", 0.008) };
});
add("chem-acids.2", "buffer", 300, r => {
  const Ka = 1.74e-5, a = num(r, 0.1, 0.6, 0.05), b = num(r, 0.1, 0.6, 0.05), va = pick(r, [50, 75, 100]), vb = pick(r, [25, 50, 100]), na = a * va / 1000, nb = b * vb / 1000, h = Ka * na / nb, v = -Math.log10(h);
  return { q: `A buffer was made by mixing ${va} cm³ of ${fix(a, 2)} mol dm⁻³ ethanoic acid with ${vb} cm³ of ${fix(b, 2)} mol dm⁻³ sodium ethanoate.\nCalculate its pH. (Ka = 1.74 × 10⁻⁵ mol dm⁻³)`, marks: 3, ms: [`moles: acid ${sf(na)} and ethanoate ${sf(nb)} (the volume is the same for both, so it cancels)`, `[H⁺] = Ka × [HA] ÷ [A⁻] = ${sf(h)} mol dm⁻³`, `pH = ${fix(v, 2)}`], ...ans(v, "pH to 2 decimal places", 0.008) };
});
add("chem-redox2.1", "emf", 15, (r, seed) => {
  const E = [["Mg²⁺/Mg", -2.37], ["Zn²⁺/Zn", -0.76], ["Fe²⁺/Fe", -0.44], ["Ni²⁺/Ni", -0.25], ["Cu²⁺/Cu", 0.34], ["Ag⁺/Ag", 0.80]], pr = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) pr.push([E[i], E[j]]);
  const [lo, hi] = pr[seed % 15], v = hi[1] - lo[1], M = (x) => x[0].split("/")[1], I = (x) => x[0].split("/")[0];
  return { q: `A cell is made from these two half-cells under standard conditions.\nCalculate the cell EMF, name the positive electrode, and say what happens if ${M(lo)} metal is put into a solution of ${I(hi)}.`, marks: 4, table: { head: ["Half-cell", "E° / V"], rows: [[lo[0], signed(lo[1], 2)], [hi[0], signed(hi[1], 2)]] },
    ms: [`EMF = ${signed(hi[1], 2)} − (${signed(lo[1], 2)}) = ${fix(v, 2)} V`, `${M(hi)} is the positive electrode, because its E° is more positive`, `${M(lo)} is oxidised to ${I(lo)} and ${I(hi)} is reduced to ${M(hi)}`, `the reaction is feasible because the EMF is positive (though it may be too slow to see)`], ...ans(v, "EMF in volts", 0.006) };
});
add("chem-redox2.3", "mno4", 300, r => {
  const t = num(r, 16, 28, 0.05), c = pick(r, [0.0100, 0.0150, 0.0200]), m = num(r, 5.5, 8.5, 0.01), n = c * t / 1000, fe = 5 * n, tot = fe * 10, v = tot * 55.8 / m * 100;
  return v > 60 ? null : { q: `${fix(m, 2)} g of iron tablets were dissolved in acid and made up to 250.0 cm³. 25.0 cm³ of this needed ${fix(t, 2)} cm³ of ${c.toFixed(4)} mol dm⁻³ potassium manganate(VII).\nMnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺\nCalculate the percentage by mass of iron in the tablets. (Ar of Fe = 55.8)`, marks: 5,
    ms: [`moles of MnO₄⁻ = ${c.toFixed(4)} × ${fix(t, 2)} ÷ 1000 = ${sf(n)}`, `moles of Fe²⁺ in 25.0 cm³ = 5 × ${sf(n)} = ${sf(fe)}`, `moles of Fe²⁺ in 250.0 cm³ = ${sf(tot)}`, `mass of iron = ${sf(tot)} × 55.8 = ${sf(tot * 55.8)} g`, `percentage = ${sf(tot * 55.8)} ÷ ${fix(m, 2)} × 100 = ${sf(v)}%`], ...ans(v, "a percentage", 0.015) };
});
add("chem-carbonyls.4", "rf", 80, r => {
  const f = num(r, 8, 12, 0.5), a = num(r, 2, 4, 0.1), b = num(r, 5, 7, 0.1), x = a / f, y = b / f;
  return { q: `On a silica TLC plate the solvent front moved ${fix(f, 1)} cm. Spot A moved ${fix(a, 1)} cm and spot B moved ${fix(b, 1)} cm.\nCalculate both Rf values, and explain which compound is held more strongly by the silica.`, marks: 4, ms: [`Rf of A = ${fix(a, 1)} ÷ ${fix(f, 1)} = ${sf(x, 2)}`, `Rf of B = ${fix(b, 1)} ÷ ${fix(f, 1)} = ${sf(y, 2)}`, `A is held more strongly, because it moved a shorter distance`, `so A is more polar, or forms stronger intermolecular forces (such as hydrogen bonds) with the polar stationary phase`] };
});
ctx("chem-alkanes.4", "sub", [
  ["Ethane reacts with bromine in ultraviolet light to make bromoethane.\nName the mechanism, and write equations for the initiation step and both propagation steps.", ["free radical substitution", "initiation: Br₂ → 2Br•", "first propagation: Br• + C₂H₆ → C₂H₅• + HBr", "second propagation: C₂H₅• + Br₂ → C₂H₅Br + Br•"]],
  ["When methane reacts with chlorine in sunlight, a little ethane is found in the products.\nExplain how ethane forms, and how using a large excess of methane affects the yield of chloromethane.", ["two methyl radicals, •CH₃, join", "this is a termination step: 2•CH₃ → C₂H₆", "excess methane makes it more likely that a Cl• radical meets CH₄ than CH₃Cl", "so less further substitution happens and the yield of chloromethane rises"]]]);
ctx("chem-alkenes.2", "add", [
  ["But-1-ene reacts with hydrogen bromide.\nName the major product, and explain why it forms rather than the other one.", ["2-bromobutane is the major product", "it forms through a secondary carbocation", "a secondary carbocation is more stable than a primary carbocation", "because two alkyl groups release electrons towards the positive carbon"]],
  ["Bromine has no charge and no permanent dipole, yet it adds to propene at room temperature.\nExplain how the bromine molecule acts as an electrophile.", ["the C=C double bond is a region of high electron density (π electrons)", "it repels the electrons in the Br–Br bond and induces a dipole", "the δ+ bromine atom accepts a pair of electrons from the π bond", "the Br–Br bond breaks heterolytically to give Br⁻"]]]);
ctx("chem-groups.1", "g2", [
  ["A farmer wants to raise the pH of acidic soil and has calcium hydroxide and barium hydroxide.\nCompare their solubility and explain why calcium hydroxide is the safer choice.", ["solubility of the Group 2 hydroxides increases down the group", "so barium hydroxide is more soluble and gives a higher OH⁻ concentration", "barium ions in solution are toxic (or a strongly alkaline solution harms plants), so calcium hydroxide is safer"]],
  ["Strontium reacts faster with water than calcium does.\nWrite the equation for strontium with water, and explain the difference in rate.", ["Sr + 2H₂O → Sr(OH)₂ + H₂", "strontium has more electron shells, so its outer electrons are further from the nucleus and more shielded", "so less energy is needed to remove the two outer electrons (lower ionisation energies)"]]]);
ctx("chem-halo-alc.0", "hydro", [
  ["1-chlorobutane, 1-bromobutane and 1-iodobutane are each warmed with silver nitrate solution in ethanol.\nPredict the order in which the precipitates appear, and explain it.", ["the iodide precipitate appears first, then bromide, then chloride", "the C–I bond is the weakest (lowest bond enthalpy)", "so it breaks most easily, and bond strength matters more than bond polarity"]],
  ["2-bromopropane can give propan-2-ol or propene when heated with potassium hydroxide.\nState the conditions for each, and the role of the hydroxide ion in each.", ["propan-2-ol: aqueous potassium hydroxide, heated under reflux", "here OH⁻ acts as a nucleophile", "propene: potassium hydroxide in ethanol, heated under reflux", "here OH⁻ acts as a base"]]]);
ctx("chem-halo-alc.1", "oxid", [
  ["A student heats butan-1-ol with acidified potassium dichromate(VI) and distils the product off at once. Another heats it under reflux with an excess.\nName the product in each case, and explain why the results differ.", ["distilling off gives butanal", "reflux with excess gives butanoic acid", "distillation removes the aldehyde before it can be oxidised further, while reflux keeps it in the mixture"]],
  ["Three unlabelled bottles hold a primary, a secondary and a tertiary alcohol.\nDescribe how heating with acidified potassium dichromate(VI) followed by Fehling's solution can tell them apart.", ["the tertiary alcohol gives no change: the dichromate stays orange", "the primary and secondary alcohols turn it from orange to green", "the product from the primary alcohol (an aldehyde, distilled off) gives a red precipitate with Fehling's solution", "the product from the secondary alcohol (a ketone) gives no reaction with Fehling's solution"]]]);
ctx("chem-carbonyls.1", "ident", [
  ["A liquid C₃H₆O gives an orange precipitate with 2,4-dinitrophenylhydrazine and no reaction with Tollens' reagent.\nIdentify it, and explain how the precipitate could confirm the answer.", ["the orange precipitate shows a carbonyl group (C=O)", "no reaction with Tollens' means it is a ketone, so it is propanone", "recrystallise the precipitate and measure its melting temperature", "compare it with a data-book value"]],
  ["Ethanal reacts with hydrogen cyanide in the presence of potassium cyanide.\nName the mechanism and explain why the product shows no optical activity.", ["nucleophilic addition", "the carbonyl group is planar, so CN⁻ can attack from either side equally", "equal amounts of the two enantiomers form (a racemic mixture), and their rotations cancel"]]]);
ctx("chem-carbonyls.2", "acyl", [
  ["A factory can make ethyl ethanoate from ethanol with either ethanoic acid or ethanoyl chloride.\nCompare the two routes.", ["ethanoic acid needs an acid catalyst and heat", "with the acid the reaction is reversible, so the yield is limited", "ethanoyl chloride reacts quickly at room temperature and goes to completion", "but it gives off toxic (corrosive) hydrogen chloride fumes"]],
  ["Ethyl propanoate is heated with aqueous sodium hydroxide, and a separate sample with dilute sulfuric acid.\nGive the organic products each time, and say which reaction goes to completion.", ["alkali gives sodium propanoate and ethanol", "acid gives propanoic acid and ethanol", "the alkaline hydrolysis goes to completion, because the carboxylate ion doesn't react with the alcohol"]]]);
ctx("chem-tm.1", "lig", [
  ["Cu²⁺ ions are surrounded by six water molecules in dilute solution, but by only four chloride ions in concentrated hydrochloric acid.\nExplain the difference, and name the shape of each complex.", ["[Cu(H₂O)₆]²⁺ is octahedral", "[CuCl₄]²⁻ is tetrahedral", "chloride ions are larger than water molecules (and repel each other), so fewer fit around the copper ion"]],
  ["Cis-platin, [Pt(NH₃)₂Cl₂], is an anticancer drug. Its trans form is not.\nState the shape of cis-platin, and explain how it stops cancer cells dividing and why the shape matters.", ["square planar", "it loses its chloride ligands and bonds to nitrogen atoms in DNA", "this stops the DNA replicating, so the cell can't divide", "only in the cis form are the two sites next to each other, close enough to bond to neighbouring bases"]]]);
ctx("chem-arenes.1", "eas", [
  ["Methylbenzene is nitrated faster than benzene.\nExplain why, and give the equation that makes the electrophile.", ["the methyl group releases electrons into the ring", "so the ring has a higher electron density and attracts the electrophile more strongly", "HNO₃ + 2H₂SO₄ → NO₂⁺ + 2HSO₄⁻ + H₃O⁺"]],
  ["Benzene doesn't decolourise bromine water, but cyclohexene does at once.\nExplain the difference, and state what benzene needs to react with bromine.", ["the π electrons in benzene are delocalised over the whole ring", "so the electron density is lower than in a C=C double bond, and it can't polarise bromine enough", "a catalyst (halogen carrier) such as FeBr₃ or AlBr₃ is needed", "it forms a stronger electrophile, Br⁺ (or a more polarised Br₂)"]]]);
ctx("chem-synthesis.0", "route", [
  ["Plan a two-step route from propene to propanone. Give the reagents and conditions, and the intermediate.", ["step 1: steam with a phosphoric acid catalyst (or HBr, then aqueous alkali), at high temperature and pressure", "the intermediate is propan-2-ol", "step 2: acidified potassium dichromate(VI), heated"]],
  ["Plan a route from 1-bromopropane to butanoic acid, which has one more carbon atom.", ["potassium cyanide in ethanol, heated under reflux", "the intermediate is butanenitrile", "then hydrolyse: heat under reflux with dilute hydrochloric acid"]]]);

/* ===================== Biology ===================== */
add("bio-t1.5", "output", 300, r => {
  const g = num(r, 0.6, 1, 0.05), beat = Math.round(60 / g), sv = num(r, 60, 95, 1), v = beat * sv / 1000, P = []; for (let b = 0; b * g < 3; b++) [[0, 1], [0.1, 1], [0.18, 14], [0.28, 16], [0.38, 13], [0.46, 1]].forEach(([t, p]) => { if (b * g + t * Math.min(1, g / 0.6) <= 3) P.push([b * g + t * Math.min(1, g / 0.6), p]); }); P.push([3, P[P.length - 1][1]]);
  return { q: `The graph shows the pressure in a person's left ventricle. Their stroke volume is ${sv} cm³.\nUse the graph to find the heart rate, then calculate the cardiac output in dm³ min⁻¹.`, marks: 3,
    svg: plot({ title: `Left ventricle pressure against time, with a beat every ${fix(g, 2)} seconds`, x: { min: 0, max: 3, step: 0.5, label: "Time / s" }, y: { min: 0, max: 20, step: 5, label: "Pressure / kPa" }, lines: [{ p: P }], notes: [[0.05, 18.5, `One beat lasts ${fix(g, 2)} s`]] }),
    ms: [`heart rate = 60 ÷ ${fix(g, 2)} = ${beat} beats per minute`, `cardiac output = heart rate × stroke volume`, `cardiac output = ${beat} × ${sv} ÷ 1000 = ${sf(v)} dm³ min⁻¹`], ...ans(v, "in dm³ min⁻¹", 0.02) };
});
add("bio-t1.7", "risk", 200, r => {
  const a = num(r, 800, 2400, 100), b = num(r, 800, 2400, 100), pa = num(r, 6, 14, 0.5), pb = num(r, 2, 4.5, 0.5), x = Math.round(a * pa / 100), y = Math.round(b * pb / 100), ra = Number(fix(x / a * 100, 1)), rb = Number(fix(y / b * 100, 1));
  return { q: `A study followed two groups of adults for 10 years.\n(a) Calculate how many times greater the risk of heart disease was in the smokers.\n(b) A newspaper said "smoking causes heart disease, study proves". Evaluate this claim using only the information here.`, marks: 5, table: { head: ["Group", "People", "Developed heart disease"], rows: [["Smokers", a, x], ["Non-smokers", b, y]] },
    ms: [`percentages (not raw numbers): smokers ${fix(ra, 1)}%, non-smokers ${fix(rb, 1)}%`, `${fix(ra, 1)} ÷ ${fix(rb, 1)} = ${sf(ra / rb, 2)} times greater`, `the study shows a correlation between smoking and heart disease`, `a correlation alone doesn't prove a cause`, `other factors, such as diet, age, exercise or blood pressure, may differ between the groups and weren't controlled`], ...ans(ra / rb, "how many times greater", 0.04) };
});
add("bio-t1.8", "bmi", 200, r => {
  const h = num(r, 1.52, 1.9, 0.01), m = num(r, 58, 110, 0.5), v = m / h ** 2, want = 24.9 * h * h;
  return { q: `An adult has a mass of ${fix(m, 1)} kg and is ${fix(h, 2)} m tall. A BMI of 18.5 to 24.9 is classed as healthy.\n(a) Calculate their BMI and say which side of this range they are.\n(b) Explain why BMI can mislead for a rugby player.`, marks: 3, ms: [`BMI = ${fix(m, 1)} ÷ ${fix(h, 2)}² = ${fix(v, 1)} kg m⁻²`, v > 24.95 ? "above the healthy range" : v < 18.5 ? "below the healthy range" : "within the healthy range", `BMI doesn't separate muscle from fat, so a muscular person can have a high BMI with little body fat`], ...ans(v, "BMI", 0.01) };
});
add("bio-t1.11", "haem", 2, (r, seed) => {
  const H = (p50) => curve(x => 100 * x ** 2.8 / (x ** 2.8 + p50 ** 2.8), 0, 14), [n, why] = [["a llama living at high altitude", "there is less oxygen in the air at altitude"], ["a fetus in the uterus", "it takes its oxygen from the mother's blood, where the partial pressure is already lower"]][seed % 2];
  return { q: `Curve P is for an adult human. Curve Q is for ${n}.\n(a) Describe how the affinity for oxygen differs between P and Q at 3 kPa.\n(b) Explain why this helps ${seed % 2 ? "the fetus" : "the llama"}.`, marks: 4,
    svg: plot({ title: "Two oxygen dissociation curves; Q lies to the left of P", x: { min: 0, max: 14, step: 2, label: "Partial pressure of oxygen / kPa" }, y: { min: 0, max: 100, step: 20, label: "Saturation / %" }, lines: [{ p: H(3.6), name: "P", at: [5.3, 66] }, { p: H(2.4), name: "Q", at: [2, 66] }] }),
    ms: [`Q has a higher affinity: its curve is to the left of P`, `at 3 kPa, Q is about 65% saturated and P about 38% (allow ± 5)`, why, `so its haemoglobin can still load enough oxygen at that low partial pressure`] };
});
add("bio-t2.0", "beet", 3, (r, seed) => {
  const k = [[0.05, 0.06, 0.09, 0.31, 0.68, 0.74], [0.03, 0.05, 0.07, 0.25, 0.59, 0.66], [0.07, 0.08, 0.12, 0.40, 0.79, 0.83]][seed % 3];
  return { q: `Beetroot discs were kept at different temperatures for 30 minutes. The absorbance of the water around them was measured.\nDescribe the trend, and explain it using your knowledge of membranes.`, marks: 5, table: { head: ["Temperature / °C", 20, 30, 40, 50, 60, 70], rows: [["Absorbance", ...k.map(x => fix(x, 2))]] },
    ms: [`absorbance rises slowly up to 40 °C, then much more steeply between 40 and 60 °C, and then levels off`, `a higher absorbance means more pigment (betalain) has leaked out of the vacuoles`, `heating gives phospholipids more kinetic energy, so the bilayer becomes more fluid and permeable`, `above about 40 °C membrane proteins denature, leaving gaps in the membrane`, `it levels off because the pigment concentrations inside and outside are nearly equal`] };
});
add("bio-t2.2", "sav", 60, r => {
  const a = num(r, 1, 3, 1), b = a + num(r, 1, 4, 1), x = 6 / a, y = 6 / b;
  return { q: `Two cube-shaped cells have sides of ${a} µm and ${b} µm.\n(a) Calculate the surface area to volume ratio of each.\n(b) Explain what this means for a large organism that relies on diffusion.`, marks: 4, ms: [`smaller: ${6 * a * a} ÷ ${a ** 3} = ${sf(x, 2)} to 1`, `larger: ${6 * b * b} ÷ ${b ** 3} = ${sf(y, 2)} to 1`, `a larger organism has a smaller surface area to volume ratio, and a longer diffusion distance`, `so diffusion is too slow to supply its cells, and it needs specialised exchange surfaces and a transport system`] };
});
add("bio-t2.4", "rate", 200, r => {
  const s = num(r, 1.2, 3, 0.2), M = num(r, 30, 44, 2), f = (t) => M * (1 - Math.exp(-s * 1.15 * t / M)), t1 = 4, y1 = s * 1.0 * t1;
  const g = (t) => t <= 4 ? s * t : s * 4 + (M - s * 4) * (1 - Math.exp(-(t - 4) * s / (M - s * 4)));
  return { q: `The graph shows product made by an enzyme. The first 4 minutes are a straight line.\n(a) Calculate the initial rate of reaction, in mg min⁻¹.\n(b) Explain why the rate falls after this.\n(c) The enzyme concentration is doubled. Predict the initial rate and the final mass of product.`, marks: 5,
    svg: plot({ title: `Product against time: straight for 4 minutes, reaching ${fix(y1, 1)} mg, then levelling off`, x: { min: 0, max: 40, step: 4, label: "Time / min" }, y: { min: 0, max: 50, step: 10, label: "Product / mg" }, lines: [{ p: curve(g, 0, 40, 80) }], notes: [[5, y1 - 1.5, `(4, ${fix(y1, 1)})`]] }),
    ms: [`initial rate = ${fix(y1, 1)} ÷ 4 = ${sf(s, 2)} mg min⁻¹`, `substrate is used up, so its concentration falls`, `so fewer enzyme–substrate complexes form each minute`, `the initial rate doubles, to ${sf(2 * s, 2)} mg min⁻¹`, `the final mass of product is the same, because the amount of substrate hasn't changed`], ...ans(s, "part (a), in mg min⁻¹", 0.08) };
});
add("bio-t2.5", "bases", 60, r => {
  const A = num(r, 16, 34, 1), G = 50 - A, L = num(r, 2, 9, 1) * 1000;
  return { q: `In a piece of double-stranded DNA ${A}% of the bases are adenine. It is ${L} base pairs long.\n(a) Calculate the number of guanine bases.\n(b) Explain why you can't do this for messenger RNA.`, marks: 4, ms: [`thymine is also ${A}%, by base pairing`, `so guanine = (100 − ${2 * A}) ÷ 2 = ${G}%`, `number of guanine bases = ${G}% of ${2 * L} = ${G * 2 * L / 100}`, `mRNA is single-stranded, so its bases aren't all paired and the amounts needn't be equal`], ...ans(G * 2 * L / 100, "a whole number", 0.002) };
});
ctx("bio-t2.6", "code", [
  ["A drug stops RNA polymerase binding to DNA in a bacterium.\nExplain how this stops the bacterium making a protein.", ["RNA polymerase can't join RNA nucleotides together, so transcription stops", "no mRNA copy of the gene is made", "so there is nothing for the ribosomes to translate", "amino acids aren't joined in the right sequence to make the protein"]],
  ["A gene has one base changed from a C to a T, and the protein made is exactly the same.\nExplain how this can happen.", ["the genetic code is degenerate", "so more than one triplet (codon) codes for the same amino acid", "the same amino acid is put in the chain, so the primary structure and the shape of the protein don't change"]]]);
ctx("bio-t2.7", "cf", [
  ["A new treatment carries healthy CFTR channels to the cells lining the airways of a person with cystic fibrosis.\nExplain how this would make their mucus less sticky.", ["chloride ions can leave the cells through the CFTR channel", "this lowers the water potential of the mucus outside", "so water moves out of the cells into the mucus by osmosis", "which makes the mucus thinner, so cilia can move it"]],
  ["Explain why people with cystic fibrosis often struggle to gain weight, even on a high-energy diet.", ["thick, sticky mucus blocks the pancreatic duct", "so digestive enzymes don't reach the small intestine", "food isn't fully digested, so fewer nutrients are absorbed"]]]);
add("bio-t2.8", "cross", 3, (r, seed) => {
  const [d, p, rows] = [["cystic fibrosis, a recessive condition", "two carriers", ["parents are Ff and Ff", "offspring: FF, Ff, Ff and ff", "probability of an affected child = 1 in 4 = 0.25", "probability that two children are both affected = 0.25 × 0.25 = 0.0625"]], ["haemophilia, a recessive condition on the X chromosome", "a carrier mother and an unaffected father", ["parents are XᴴXʰ and XᴴY", "offspring: XᴴXᴴ, XᴴXʰ, XᴴY and XʰY", "probability of an affected child = 1 in 4 = 0.25", "probability that two children are both affected = 0.25 × 0.25 = 0.0625"]], ["Huntington's disease, a dominant condition", "one parent who is heterozygous and one who is unaffected", ["parents are Hh and hh", "offspring: Hh, Hh, hh and hh", "probability of an affected child = 1 in 2 = 0.5", "probability that two children are both affected = 0.5 × 0.5 = 0.25"]]][seed % 3];
  return { q: `${d[0].toUpperCase() + d.slice(1)}. The parents are ${p}.\nUse a genetic diagram to find the probability that one child is affected, then the probability that two children are both affected.`, marks: 4, ms: rows };
});
ctx("bio-t3.0", "cells", [
  ["An antibiotic stops 70S ribosomes working but has no effect on 80S ribosomes.\nExplain why it kills bacteria but not the patient's cells, and suggest why it might still cause side effects.", ["bacteria are prokaryotic and have only 70S ribosomes, so they can't make proteins", "human cells have 80S ribosomes in the cytoplasm, so they carry on making proteins", "mitochondria contain 70S ribosomes, so they may be affected"]],
  ["A cell in an electron micrograph has a cell wall, circular DNA, and no mitochondria.\nState what kind of cell it is, and give two more features you'd look for, with the reason.", ["it is a prokaryotic cell, because its DNA is circular and it has no membrane-bound organelles", "no nucleus: the DNA is free in the cytoplasm", "plasmids, a capsule, a flagellum or 70S ribosomes, which are found in prokaryotes"]]]);
add("bio-t3.2", "mag", 300, r => {
  const real = num(r, 2, 40, 1), M = pick(r, [400, 1000, 2500, 5000, 10000]), img = real * M / 1000;
  return { q: `A photograph of a cell is ${sf(img)} mm wide. The real cell is ${real} µm wide.\n(a) Calculate the magnification.\n(b) Explain why an electron microscope shows more detail than a light microscope at the same magnification.`, marks: 4, ms: [`converts to the same unit: ${sf(img)} mm = ${sf(img * 1000)} µm`, `magnification = ${sf(img * 1000)} ÷ ${real} = ×${M}`, `the electron microscope has a higher resolution: it can separate two points that are closer together`, `because electrons have a much shorter wavelength than light`], ...ans(M, "a number, without the ×", 0.02) };
});
add("bio-t3.3", "mitotic", 200, r => {
  const c = [num(r, 150, 260, 1), num(r, 14, 30, 1), num(r, 5, 12, 1), num(r, 3, 8, 1), num(r, 4, 11, 1)], t = c.reduce((a, b) => a + b, 0), m = t - c[0], v = m / t * 100, h = pick(r, [20, 22, 24]), me = c[2] / t * h * 60;
  return { q: `A student counted cells in a squashed garlic root tip.\n(a) Calculate the mitotic index as a percentage.\n(b) The cell cycle lasts ${h} hours. Estimate how many minutes a cell spends in metaphase.`, marks: 4, table: { head: ["Interphase", "Prophase", "Metaphase", "Anaphase", "Telophase"], rows: [c] }, ms: [`cells in mitosis = ${m}, out of ${t}`, `mitotic index = ${m} ÷ ${t} × 100 = ${fix(v, 1)}%`, `share of cells in metaphase = ${c[2]} ÷ ${t}`, `time = ${c[2]} ÷ ${t} × ${h} × 60 = ${Math.round(me)} minutes`], ...ans(v, "part (a), a percentage") };
});
ctx("bio-t3.5", "fert", [
  ["A man's sperm have acrosomes that can't burst.\nExplain why he is likely to be infertile, even though his sperm swim normally.", ["the acrosome holds digestive enzymes", "without them the sperm can't digest a path through the zona pellucida", "so the sperm can't reach and fuse with the egg's membrane, and the nuclei can't fuse"]],
  ["In some fertilised eggs the cortical reaction fails.\nDescribe what normally happens in this reaction, and explain what goes wrong without it.", ["cortical granules fuse with the egg's membrane and release enzymes", "these harden (thicken) the zona pellucida", "without this, more than one sperm can enter (polyspermy), so the cell has too many chromosomes"]]]);
ctx("bio-t3.11", "epi", [
  ["Identical twins have the same DNA, but one develops a disease the other doesn't. More of her genes are methylated.\nExplain how methylation could cause this.", ["methyl groups are added to the DNA (at cytosine bases)", "this stops transcription factors or RNA polymerase binding", "so those genes aren't transcribed and the protein isn't made", "the environment can change the methylation pattern without changing the base sequence"]],
  ["Humans have about 20 000 genes but make many more different proteins.\nExplain how this is possible.", ["genes contain exons and introns", "introns are removed from the pre-mRNA", "the exons can be joined in different combinations (splicing)", "so one gene can give several mRNAs, and so several proteins"]]]);
ctx("bio-t4.4", "mineral", [
  ["A houseplant's older leaves turn yellow while its stems stay short. It is short of two mineral ions.\nIdentify them, and explain each symptom.", ["magnesium ions are needed to make chlorophyll, so a shortage gives yellow leaves", "less chlorophyll means less photosynthesis", "nitrate ions are needed to make amino acids and so proteins", "with less protein the plant makes fewer new cells, so growth is stunted"]],
  ["A tomato plant grown without calcium ions has weak, floppy stems.\nExplain why.", ["calcium ions are needed to make calcium pectate", "calcium pectate makes up the middle lamella, which holds neighbouring cell walls together", "without it the cell walls are joined weakly, so the tissue has little strength"]]]);
add("bio-t4.7", "divers", 300, r => {
  const n = [num(r, 8, 40, 1), num(r, 5, 25, 1), num(r, 3, 15, 1), num(r, 1, 9, 1)], N = n.reduce((a, b) => a + b, 0), s = n.reduce((a, b) => a + b * (b - 1), 0), v = N * (N - 1) / s;
  return { q: `The table shows insects caught in a hedge.\nCalculate the index of diversity, D. (D = N(N − 1) ÷ Σn(n − 1))\nA field next to it has D = 1.3. Explain what this tells you.`, marks: 4, table: { head: ["Species", "A", "B", "C", "D"], rows: [["Number", ...n]] }, ms: [`N = ${N} and N(N − 1) = ${N * (N - 1)}`, `Σn(n − 1) = ${s}`, `D = ${N * (N - 1)} ÷ ${s} = ${sf(v)}`, `the ${v > 1.3 ? "hedge" : "field"} has the higher biodiversity: more species, or numbers spread more evenly between them`], ...ans(v, "D", 0.01) };
});
add("bio-t4.8", "hw", 200, r => {
  const q2 = num(r, 1, 25, 1) / 100, q = Math.sqrt(q2), p = 1 - q, v = 2 * p * q * 100;
  return { q: `In a population of beetles ${Math.round(q2 * 100)}% are white, a recessive characteristic. The rest are brown.\n(a) Use the Hardy-Weinberg equation to calculate the percentage that are heterozygous.\n(b) Ten years later 2% are white. Explain what this suggests.`, marks: 5, ms: [`q² = ${fix(q2, 2)}, so q = ${fix(q, 3)}`, `p = 1 − ${fix(q, 3)} = ${fix(p, 3)}`, `2pq = 2 × ${fix(p, 3)} × ${fix(q, 3)}, so heterozygous = ${fix(v, 1)}%`, `the allele frequency has changed, so the population isn't in Hardy-Weinberg equilibrium: it is evolving`, `for example, natural selection: ${q2 > 0.02 ? "white beetles are seen and eaten more, so fewer survive to pass on the allele" : "white beetles survive better, so more pass on the allele"}`], ...ans(v, "part (a), a percentage", 0.03) };
});
add("bio-t4.6", "zone", 100, r => {
  const a = num(r, 10, 16, 1), b = a + num(r, 4, 9, 1), x = Math.PI * (a / 2) ** 2, y = Math.PI * (b / 2) ** 2;
  return { q: `Discs soaked in garlic and mint extract were placed on a plate of bacteria. The clear zones had diameters of ${b} mm (garlic) and ${a} mm (mint).\n(a) Calculate how many times larger the area of the garlic zone is.\n(b) Give two variables that must be controlled for this to be a fair comparison.`, marks: 4, ms: [`areas: garlic ${sf(y)} mm² and mint ${sf(x)} mm² (area = πr²)`, `${sf(y)} ÷ ${sf(x)} = ${sf(y / x)} times larger`, `the same concentration or volume of extract on each disc`, `the same species and concentration of bacteria, temperature, or time of incubation`], ...ans(y / x, "part (a)", 0.02) };
});
ctx("bio-t5.0", "chloro", [
  ["A plant has leaves with two chlorophylls and several carotenoids.\nExplain the advantage of having more than one pigment.", ["each pigment absorbs a different range of wavelengths", "so the plant can absorb more of the light that reaches it", "so more light energy is available for the light-dependent reactions"]],
  ["A mutant plant has chloroplasts with almost no grana.\nExplain the effect on photosynthesis.", ["grana are stacks of thylakoid membranes, which hold the photosynthetic pigments", "so less light is absorbed", "so less ATP and reduced NADP are made in the light-dependent reactions", "so less GP is converted to GALP in the Calvin cycle"]]]);
add("bio-t5.3", "limit", 2, (r, seed) => {
  const f = (m, k) => curve(x => Math.min(m, x * k) * (1 - 0.12 * Math.exp(-Math.abs(x - m / k) / 1.2)), 0, 10), s = seed % 2;
  return { q: `The graph shows the rate of photosynthesis at two carbon dioxide concentrations, at 20 °C.\n(a) What limits the rate at light intensity 1? Give a reason from the graph.\n(b) What limits curve ${s ? "Q" : "P"} at light intensity 9? Give a reason from the graph.\n(c) Suggest one thing that could be limiting the other curve at 9.`, marks: 5,
    svg: plot({ title: "Rate against light intensity: two curves that rise together then level off at different heights", x: { min: 0, max: 10, step: 1, label: "Light intensity (arbitrary units)" }, y: { min: 0, max: 50, step: 10, label: "Rate (arbitrary units)" }, lines: [{ p: f(20, 8), name: s ? "Q: 0.04% CO₂" : "P: 0.04% CO₂", at: [5, 15] }, { p: f(42, 8), name: s ? "P: 0.4% CO₂" : "Q: 0.4% CO₂", at: [5.6, 46] }] }),
    ms: [`light intensity limits the rate at 1`, `because the rate goes up when light intensity goes up (and the two curves are the same there)`, `carbon dioxide concentration limits this curve at 9`, `because the rate no longer rises with light, but is higher at the higher carbon dioxide concentration`, `temperature (it affects the enzymes of the Calvin cycle, such as RuBisCO)`] };
});
add("bio-t5.4", "npp", 300, r => {
  const G = num(r, 18000, 32000, 500), p = num(r, 35, 60, 1), Rr = Math.round(G * p / 100 / 100) * 100, N = G - Rr, h = num(r, 4, 14, 0.5), C = Math.round(N * h / 100 / 10) * 10, v = C / N * 100;
  return { q: `A grassland has a gross primary productivity of ${G} kJ m⁻² year⁻¹. The plants use ${Rr} kJ m⁻² year⁻¹ in respiration. ${C} kJ m⁻² year⁻¹ becomes new tissue in rabbits.\n(a) Calculate the net primary productivity.\n(b) Calculate the percentage of it that is transferred to rabbit tissue.\n(c) Give two reasons this is so low.`, marks: 5, ms: [`NPP = GPP − R = ${G} − ${Rr} = ${N} kJ m⁻² year⁻¹`, `percentage = ${C} ÷ ${N} × 100`, `percentage = ${sf(v)}%`, `some plant material isn't eaten, or can't be digested (lost in faeces)`, `rabbits transfer energy to the surroundings as heat from respiration`], ...ans(v, "part (b), a percentage") };
});
ctx("bio-t5.5", "succ", [
  ["A car park is abandoned. After 60 years it is woodland.\nExplain how this happens.", ["pioneer species, such as mosses and lichens, can survive the harsh conditions first", "they die and decompose, adding humus and nutrients, so soil forms", "the changed conditions let other species, such as grasses and then shrubs, grow and outcompete the earlier ones", "until a stable climax community of trees forms"]],
  ["A student wants to know whether the number of ferns changes with distance from a stream.\nDescribe how to collect the data.", ["lay a transect (tape) from the stream outwards", "place a quadrat at regular intervals along it and count the ferns or estimate percentage cover", "measure an abiotic factor, such as soil moisture, at each point", "repeat with several transects and calculate means"]]]);
add("bio-t6.0", "growth", 300, r => {
  const a = num(r, 2, 9, 0.5), e = pick(r, [3, 4]), t = num(r, 3, 6, 1), k = num(r, 1.2, 2.8, 0.1), N0 = a * 10 ** e, N1 = Number((N0 * 2 ** (k * t)).toPrecision(3)), v = (Math.log10(N1) - Math.log10(N0)) / (0.301 * t);
  return { q: `A bacterial culture grew from ${sf(N0, 2)} to ${sf(N1)} cells per cm³ in ${t} hours, in the exponential phase.\nCalculate the growth rate constant, k. (k = (log₁₀Nₜ − log₁₀N₀) ÷ (0.301 × t))\nExplain why growth slows later on.`, marks: 4, ms: [`log values: ${fix(Math.log10(N1), 2)} and ${fix(Math.log10(N0), 2)}`, `k = (${fix(Math.log10(N1), 2)} − ${fix(Math.log10(N0), 2)}) ÷ (0.301 × ${t}) = ${fix(v, 2)} per hour`, `nutrients (such as glucose) or oxygen run short`, `toxic waste products build up, so cells die as fast as they divide`], ...ans(v, "k, per hour", 0.02) };
});
ctx("bio-t6.3", "tbhiv", [
  ["A person has carried TB bacteria for 20 years without symptoms. After catching HIV they become ill with TB.\nExplain why.", ["the TB bacteria were sealed inside tubercles (granulomas) in the lungs, kept there by the immune system", "HIV destroys T helper cells", "so fewer B cells, T killer cells and macrophages are activated", "so the bacteria are released and multiply, destroying lung tissue"]],
  ["A new drug blocks the CD4 receptor on T helper cells.\nExplain how it would slow the progress of an HIV infection.", ["gp120 on HIV normally binds to the CD4 receptor", "with the receptor blocked, the virus can't fuse with the cell and its RNA can't enter", "so no viral DNA is made by reverse transcriptase, and no new viruses are made", "so the number of T helper cells stays higher and AIDS develops later"]]]);
ctx("bio-t6.5", "imm", [
  ["A mutation means a child's macrophages can't display antigens on their surface.\nExplain how this affects their response to a bacterial infection.", ["macrophages normally act as antigen-presenting cells", "so T helper cells with the matching receptor aren't activated", "so they don't release cytokines to activate B cells", "so few plasma cells form and few antibodies are made"]],
  ["A graph shows antibody in the blood after a first and then a second infection by the same virus.\nExplain why the second peak is higher and comes sooner.", ["memory cells stayed in the blood after the first infection", "they recognise the same antigen straight away", "and divide quickly into many plasma cells", "so more antibody is made, faster, often before symptoms appear"]]]);
ctx("bio-t6.7", "amr", [
  ["A hospital stops using one antibiotic for a year. Resistance to it falls.\nExplain how resistance became common before, and why it falls now.", ["random mutation (or a plasmid) gave a few bacteria a resistance allele", "when the antibiotic was used, resistant bacteria survived and reproduced (a selection pressure)", "so the resistance allele became more common", "without the antibiotic, resistant bacteria have no advantage (making the protein may cost energy), so others outcompete them"]],
  ["A bacteriostatic and a bactericidal antibiotic are added to two growing cultures.\nDescribe and explain the difference you'd see in the number of living cells.", ["bacteriostatic: the number of living cells stays about the same", "because it stops them growing or dividing but doesn't kill them", "bactericidal: the number of living cells falls, because it kills them"]]]);
add("bio-t7.2", "rq", 100, r => {
  const o = num(r, 20, 60, 1), rq = pick(r, [0.7, 0.8, 0.9, 1]), c = Math.round(o * rq), v = c / o;
  return { q: `Germinating seeds took in ${o} cm³ of oxygen and gave out ${c} cm³ of carbon dioxide in one hour.\n(a) Calculate the respiratory quotient, RQ.\n(b) Suggest what the seeds were respiring. (Carbohydrate 1.0, protein 0.9, lipid 0.7)\n(c) Explain why an RQ above 1 suggests some anaerobic respiration.`, marks: 4, ms: [`RQ = carbon dioxide produced ÷ oxygen used`, `RQ = ${c} ÷ ${o} = ${fix(v, 2)}`, v > 0.95 ? "mainly carbohydrate" : v < 0.75 ? "mainly lipid" : v < 0.86 ? "a mixture, for example lipid and carbohydrate" : "mainly protein, or a mixture of carbohydrate and lipid", `anaerobic respiration in plants makes carbon dioxide without using oxygen`], ...ans(v, "part (a)", 0.015) };
});
ctx("bio-t7.3", "muscle", [
  ["After death, ATP runs out and muscles become stiff (rigor mortis).\nUse the sliding filament theory to explain why.", ["myosin heads are bound to actin, forming cross-bridges", "ATP is needed for the myosin head to detach from actin", "without ATP the cross-bridges can't break, so the filaments can't slide and the muscle stays stiff"]],
  ["A drug stops calcium ions leaving the sarcoplasmic reticulum.\nExplain why the muscle can't contract.", ["calcium ions normally bind to troponin", "this moves tropomyosin away from the myosin binding sites on actin", "without calcium ions the sites stay covered, so no cross-bridges form and the filaments can't slide"]],
  ["A sprinter has more fast twitch fibres than a marathon runner.\nDescribe two ways fast twitch fibres differ, and link each to sprinting.", ["they have few mitochondria and little myoglobin, because they respire mostly anaerobically", "they have more glycogen or creatine phosphate, to make ATP quickly", "so they contract fast and with force, but tire quickly"]]]);
add("bio-t7.4", "ecg", 100, r => {
  const g = num(r, 0.5, 1.1, 0.05), v = Math.round(60 / g), P = []; for (let s = 0.2; s < 4; s += g) [[0, 0], [0.04, 0.15], [0.08, 0], [0.13, 0], [0.15, -0.1], [0.17, 1], [0.2, -0.25], [0.22, 0], [0.3, 0], [0.35, 0.3], [0.41, 0]].forEach(([t, y]) => { if (s + t <= 4) P.push([s + t, y]); });
  return { q: `The trace is part of an ECG.\n(a) Use it to calculate the heart rate.\n(b) What is happening in the heart during the tall spike (the QRS complex)?\n(c) Suggest what it would mean if the P wave was missing.`, marks: 4, svg: plot({ title: `ECG trace with a tall spike every ${fix(g, 2)} seconds`, x: { min: 0, max: 4, step: 0.5, label: "Time / s" }, y: { min: -0.5, max: 1.5, step: 0.5, label: "Voltage / mV" }, lines: [{ p: [[0, 0], ...P, [4, 0]] }], notes: [[0.1, 1.3, `Spike to spike: ${fix(g, 2)} s`]] }),
    ms: [`time for one beat = ${fix(g, 2)} s`, `heart rate = 60 ÷ ${fix(g, 2)} = ${v} beats per minute`, `the ventricles depolarise, just before they contract`, `the atria aren't depolarising (contracting) normally, for example because the SAN isn't working`], ...ans(v, "beats per minute", 0.03) };
});
add("bio-t7.5", "spiro", 200, r => {
  const n = pick(r, [10, 12, 15, 20]), tv = num(r, 0.4, 0.7, 0.05), v = n * tv, P = curve(x => 3 + tv / 2 * Math.sin(2 * Math.PI * x * n / 60), 0, 30, 240), e = num(r, 2, 3.5, 0.5);
  return { q: `The spirometer trace is from a person at rest. The peaks and troughs differ by ${fix(tv, 2)} dm³.\n(a) Calculate the minute ventilation.\n(b) During exercise it rose ${fix(e, 1)} times. Explain how the body brings this about.`, marks: 5, svg: plot({ title: `Spirometer trace: ${n / 2} breaths in 30 seconds`, x: { min: 0, max: 30, step: 5, label: "Time / s" }, y: { min: 2, max: 4, step: 0.5, label: "Volume / dm³" }, lines: [{ p: P }] }),
    ms: [`breathing rate = ${n / 2} breaths in 30 s = ${n} breaths per minute`, `minute ventilation = ${n} × ${fix(tv, 2)} = ${sf(v, 2)} dm³ min⁻¹`, `more respiration makes more carbon dioxide, which lowers the pH of the blood`, `chemoreceptors detect this and send impulses to the ventilation centre in the medulla`, `which sends more frequent impulses to the intercostal muscles and diaphragm, so breathing is faster and deeper`], ...ans(v, "part (a), in dm³ min⁻¹", 0.03) };
});
add("bio-t7.7", "kidney", 3, (r, seed) => {
  const [a, b, c] = [[[0.3, 0.3, 20], [0.9, 0.9, 0], [72, 0, 0]], [[0.25, 0.25, 18], [1.0, 1.0, 0], [75, 0, 0]], [[0.35, 0.35, 23], [0.8, 0.8, 0], [70, 0, 0]]][seed % 3];
  return { q: `The table shows concentrations in three fluids from a healthy person, in g dm⁻³.\nExplain the results for each substance.`, marks: 6, table: { head: ["", "Blood plasma", "Filtrate", "Urine"], rows: [["Urea", ...a], ["Glucose", ...b], ["Protein", ...c]] },
    ms: [`protein molecules are too large to pass through the basement membrane, so there are none in the filtrate`, `glucose is small, so it is filtered out at the same concentration as in the blood`, `all the glucose is reabsorbed in the proximal tubule`, `by active transport (co-transport with sodium ions)`, `urea is filtered out and little of it is reabsorbed`, `water is reabsorbed from the filtrate, so urea becomes more concentrated in the urine`] };
});
add("bio-t8.0", "ap", 2, (r, seed) => {
  const P = [[0, -70], [1, -70], [1.3, -55], [1.7, 35], [2.1, -40], [2.5, -78], [3.2, -74], [4, -70], [5, -70]], tox = seed % 2;
  return { q: `The graph shows the potential difference across an axon membrane.\n(a) Explain what causes the change between 1.3 and 1.7 ms.\n(b) ${tox ? "A toxin keeps the potassium channels shut. Explain how the graph would change after 1.7 ms." : "Explain why the line drops below −70 mV at 2.5 ms."}`, marks: 4, svg: plot({ title: "An action potential: rest at minus 70, peak at plus 35, then below resting potential", x: { min: 0, max: 5, step: 1, label: "Time / ms" }, y: { min: -90, max: 50, step: 20, label: "Potential / mV" }, lines: [{ p: P }] }),
    ms: [`the membrane passes the threshold, so voltage-gated sodium ion channels open`, `sodium ions diffuse into the axon, which makes the inside positive (depolarisation)`, ...(tox ? [`potassium ions can't leave the axon through the channels`, `so the membrane stays depolarised for much longer, or returns to resting potential only very slowly`] : [`potassium ion channels are slow to close`, `so more potassium ions leave than needed (hyperpolarisation), until the resting potential is restored`])] };
});
ctx("bio-t8.1", "syn", [
  ["A nerve gas stops the enzyme acetylcholinesterase working.\nExplain the effect on a muscle.", ["acetylcholine isn't broken down in the synaptic cleft", "so it stays bound to receptors on the next membrane", "sodium ion channels stay open and the membrane keeps depolarising", "so the muscle keeps contracting and can't relax"]],
  ["A snake venom blocks calcium ion channels at the end of a neurone.\nExplain why impulses can't cross the synapse.", ["calcium ions normally diffuse into the presynaptic neurone when an impulse arrives", "this makes vesicles of neurotransmitter move to the membrane and fuse with it", "without this no neurotransmitter is released into the cleft", "so sodium channels on the next neurone stay closed, and no action potential starts"]]]);
ctx("bio-t8.8", "gm", [
  ["Scientists want bacteria to make a human protein.\nDescribe how the gene is put into the bacteria, and how they find the ones that took it up.", ["cut the gene out with a restriction enzyme, leaving sticky ends", "cut a plasmid with the same enzyme, and join them with DNA ligase", "mix the plasmids with bacteria so that some take them up", "a marker gene, such as antibiotic resistance, shows which ones did: only they grow on the antibiotic"]],
  ["A farmer is offered maize with a gene for resistance to an insect pest.\nGive one benefit and two concerns, with reasons.", ["less insecticide is sprayed (or yields are higher), which lowers cost and harm to other insects", "the gene could spread to wild relatives by cross-pollination", "pests could evolve resistance to the toxin, or other species that aren't pests could be harmed"]]]);
ctx("bio-t1.6", "clot", [
  ["A person takes a drug that stops platelets sticking together.\nExplain how this lowers their risk of a heart attack, and give one risk of taking it.", ["fewer platelets stick to a damaged artery wall, so less thromboplastin is released", "so less prothrombin is converted to thrombin, and less fibrinogen to fibrin", "so a clot is less likely to form and block a coronary artery", "the risk is heavy bleeding after an injury"]],
  ["High blood pressure damages the lining of an artery.\nDescribe how this can lead to an atheroma.", ["damage to the endothelium starts an inflammatory response", "white blood cells move into the artery wall and take up cholesterol", "a fatty deposit (atheroma) builds up, with calcium salts and fibres, forming a plaque", "the lumen narrows, which raises the blood pressure further (positive feedback)"]]]);
Object.assign(VK, { SUPS, sup, subs, sf, minus, signed, pick, num, fix, ans, add, ctx, plot, curve });
})();

/* ---------- Asking them ---------- */
const isVariant = (q) => String(q).startsWith("v.");
// The question itself, made again from its key if it isn't there yet. Null if it can't be.
function variantQuestion(id, key) {
  const qs = LESSONS[id]?.questions; if (!qs) return null;
  if (qs[key]) return qs[key];
  const [, k, seed] = String(key).split("."), g = (VARIANTS[id] || []).find(x => x.k === k);
  const q = g?.mk(rngFrom(Number(seed)), Number(seed)); if (!q) return null;
  q.variant = k;
  return qs[key] = q;
}
// Versions answered before, put back in place when the app opens (or after a sync).
function attachVariants() {
  const want = new Set();
  for (const [id, h] of Object.entries(state.history)) h.forEach(e => { if (isVariant(e.q)) want.add(id + "#" + e.q); });
  for (const k of Object.keys(state.tries || {})) if (k.includes("#v.")) want.add(k.slice(0, k.lastIndexOf("@")));
  want.forEach(w => { const i = w.indexOf("#"); variantQuestion(w.slice(0, i), w.slice(i + 1)); });
}
function newVariant(id) {
  const list = VARIANTS[id]; if (!list?.length) return null;
  const used = (state.history[id] || []).filter(e => isVariant(e.q)).map(e => e.q);
  // Two numbers can make the same question, so what was asked lately is compared word for word too.
  const wording = (q) => q.q + JSON.stringify(q.table || "") + (q.svg || ""), asked = new Set(used.filter(k => !unseenQuestion(id, k)).map(k => variantQuestion(id, k)).filter(Boolean).map(wording));
  // The kind used least recently comes first.
  const order = list.slice().sort((a, b) => used.findLastIndex(u => u.startsWith(`v.${a.k}.`)) - used.findLastIndex(u => u.startsWith(`v.${b.k}.`)) || Math.random() - 0.5);
  // Up to 60 versions are worked through in turn, so none comes back before all are used; bigger sets pick at random.
  for (const g of order) for (let i = 0; i < (g.n <= 60 ? g.n : 12); i++) {
    const seed = g.n <= 60 ? (i + used.length) % g.n : Math.floor(Math.random() * 9999), key = `v.${g.k}.${seed}`;
    if (!unseenQuestion(id, key)) continue;
    const q = variantQuestion(id, key); if (q && !asked.has(wording(q))) return key;
  }
  return null;
}
// A question on this point you haven't met: a lesson question, or a new version. Null if there's none.
function pickUnseen(id, { avoid, used = [] } = {}) {
  const qs = LESSONS[id].questions, fresh = qs.map((_, i) => i).filter(i => !qs[i].later && String(i) !== String(avoid) && !used.includes(i) && unseenQuestion(id, i) && !(typeof followsOn === "function" && followsOn(LESSONS[id], i) !== null));
  const v = fresh.length && Math.random() < 0.6 ? null : newVariant(id);
  return v ?? (fresh.length ? fresh.sort((a, b) => !!qs[a].x - !!qs[b].x || a - b)[0] : null);
}
// Everything seen: the one answered longest ago.
function oldestQuestion(id, avoid) {
  const qs = LESSONS[id].questions, last = (i) => (state.history[id] || []).filter(e => String(e.q) === String(i)).map(e => e.d).sort().pop() || "";
  return qs.map((_, i) => i).filter(i => !qs[i].later && String(i) !== String(avoid)).sort((a, b) => last(a).localeCompare(last(b)))[0] ?? 0;
}
