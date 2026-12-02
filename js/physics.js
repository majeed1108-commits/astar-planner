/* =======================================================================
   PHYSICS SUPPORT: answers with units and significant figures.

   A physics question can carry check: { v: [numbers], unit: "m s^-1", sf: 2 }.
   v is the answer in the unit named. You type a value with or without a
   unit, in any common form: "3.2 m/s", "3.2 ms^-1", "4.5 kN",
   "2.0 × 10^5 Pa", "6.6e-34 J s", "1.6 MeV". The app converts your unit
   and prefix to SI, compares, and then says whether:
     - the value matches (to the significant figures you gave, or within tol),
     - the unit is missing, or doesn't fit the quantity,
     - the digits are right but the power of ten is off (a prefix slip),
     - you gave fewer significant figures than the data (sf).
   Like the maths checker, it only checks the final value: method marks
   still come from the mark scheme.
   ======================================================================= */

// Dimensions: [kg, m, s, A, K, mol, angle]
const PH_DIM0 = [0, 0, 0, 0, 0, 0, 0];
const phDim = (kg, m, s, A = 0, K = 0, mol = 0, ang = 0) => [kg, m, s, A, K, mol, ang];
const PH_UNITS = {
  m: [1, phDim(0, 1, 0)], s: [1, phDim(0, 0, 1)], g: [1e-3, phDim(1, 0, 0)], A: [1, phDim(0, 0, 0, 1)],
  K: [1, phDim(0, 0, 0, 0, 1)], mol: [1, phDim(0, 0, 0, 0, 0, 1)],
  N: [1, phDim(1, 1, -2)], J: [1, phDim(1, 2, -2)], W: [1, phDim(1, 2, -3)], Pa: [1, phDim(1, -1, -2)],
  Hz: [1, phDim(0, 0, -1)], Bq: [1, phDim(0, 0, -1)], C: [1, phDim(0, 0, 1, 1)], V: [1, phDim(1, 2, -3, -1)],
  "Ω": [1, phDim(1, 2, -3, -2)], ohm: [1, phDim(1, 2, -3, -2)], ohms: [1, phDim(1, 2, -3, -2)],
  F: [1, phDim(-1, -2, 4, 2)], T: [1, phDim(1, 0, -2, -1)], Wb: [1, phDim(1, 2, -2, -1)],
  eV: [1.60e-19, phDim(1, 2, -2)], u: [1.66e-27, phDim(1, 0, 0)],
  rad: [1, phDim(0, 0, 0, 0, 0, 0, 1)], "°": [Math.PI / 180, phDim(0, 0, 0, 0, 0, 0, 1)], deg: [Math.PI / 180, phDim(0, 0, 0, 0, 0, 0, 1)],
  "°C": [1, phDim(0, 0, 0, 0, 1)], "%": [0.01, PH_DIM0],
  min: [60, phDim(0, 0, 1)], h: [3600, phDim(0, 0, 1)], hr: [3600, phDim(0, 0, 1)], hour: [3600, phDim(0, 0, 1)], hours: [3600, phDim(0, 0, 1)],
  day: [86400, phDim(0, 0, 1)], days: [86400, phDim(0, 0, 1)], yr: [3.15e7, phDim(0, 0, 1)], year: [3.15e7, phDim(0, 0, 1)], years: [3.15e7, phDim(0, 0, 1)],
  second: [1, phDim(0, 0, 1)], seconds: [1, phDim(0, 0, 1)], sec: [1, phDim(0, 0, 1)], metre: [1, phDim(0, 1, 0)], metres: [1, phDim(0, 1, 0)],
  meter: [1, phDim(0, 1, 0)], meters: [1, phDim(0, 1, 0)], volt: [1, phDim(1, 2, -3, -1)], volts: [1, phDim(1, 2, -3, -1)],
  amp: [1, phDim(0, 0, 0, 1)], amps: [1, phDim(0, 0, 0, 1)], joule: [1, phDim(1, 2, -2)], joules: [1, phDim(1, 2, -2)],
  newton: [1, phDim(1, 1, -2)], newtons: [1, phDim(1, 1, -2)], watt: [1, phDim(1, 2, -3)], watts: [1, phDim(1, 2, -3)], hertz: [1, phDim(0, 0, -1)],
  ly: [9.46e15, phDim(0, 1, 0)], pc: [3.09e16, phDim(0, 1, 0)], AU: [1.50e11, phDim(0, 1, 0)]
};
const PH_PREFIX = { T: 1e12, G: 1e9, M: 1e6, k: 1e3, c: 1e-2, m: 1e-3, "μ": 1e-6, "µ": 1e-6, u: 1e-6, n: 1e-9, p: 1e-12, f: 1e-15 };
const PH_SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-", "⁺": "+" };
const phSup = (s) => s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (m) => "^" + [...m].map(c => PH_SUP[c]).join(""));

// All the ways a run of letters can be read as unit symbols, e.g. "ms" -> [m·s] or [millisecond].
function phSymbolReadings(letters) {
  const out = [];
  const walk = (i, factor, dims, n) => {
    if (out.length > 24) return;
    if (i === letters.length) { if (n) out.push({ factor, dims, n }); return; }
    for (let j = letters.length; j > i; j--) {
      const piece = letters.slice(i, j);
      const opts = [];
      if (PH_UNITS[piece]) opts.push(PH_UNITS[piece]);
      if (piece.length > 1 && PH_PREFIX[piece[0]] && PH_UNITS[piece.slice(1)] && !["°C", "%", "°"].includes(piece.slice(1)))
        opts.push([PH_PREFIX[piece[0]] * PH_UNITS[piece.slice(1)][0], PH_UNITS[piece.slice(1)][1]]);
      for (const [f, d] of opts) walk(j, factor * f, dims.map((x, k) => x + d[k]), n + 1);
    }
  };
  walk(0, 1, PH_DIM0.slice(), 0);
  return out;
}
// Reads the last symbol's power: "ms^-1" -> the s (or the ms) to the power -1.
function phChunkReadings(chunk) {
  const m = /^([A-Za-zΩμµ°%]+)\^?([+-]?\d+)?$/.exec(chunk);
  if (!m) return [];
  const letters = m[1], p = m[2] === undefined ? 1 : Number(m[2]);
  if (p === 1) return phSymbolReadings(letters);
  const res = [];
  // the power applies to the last symbol only
  for (let cut = letters.length - 1; cut >= 0; cut--) {
    const head = cut ? phSymbolReadings(letters.slice(0, cut)) : [{ factor: 1, dims: PH_DIM0.slice(), n: 0 }];
    const tail = phSymbolReadings(letters.slice(cut)).filter(t => t.n === 1);
    for (const h of head) for (const t of tail) res.push({ factor: h.factor * Math.pow(t.factor, p), dims: h.dims.map((x, k) => x + p * t.dims[k]), n: h.n + 1 });
  }
  return res;
}
// Every reading of a whole unit string, as { factor, dims }. "" is a pure number.
function phUnitReadings(text) {
  let t = phSup(String(text || "")).replace(/[−–]/g, "-").replace(/[·*×]/g, " ").replace(/\bper\b/gi, "/")
    .replace(/ohms?\b/gi, "Ω").replace(/\bdegrees?\b/gi, "°").replace(/º/g, "°").replace(/°\s*C\b/g, "°C").trim();
  if (!t) return [{ factor: 1, dims: PH_DIM0.slice() }];
  const halves = t.split("/");
  let readings = [{ factor: 1, dims: PH_DIM0.slice() }];
  halves.forEach((half, hi) => {
    const sign = hi === 0 ? 1 : -1;
    const chunks = half.replace(/[()]/g, " ").replace(/\^\s+/g, "^").trim().split(/\s+/).filter(Boolean);
    if (!chunks.length && hi > 0) { readings = []; return; }
    for (const c of chunks) {
      const opts = phChunkReadings(c);
      const next = [];
      for (const r of readings) for (const o of opts) {
        if (next.length > 64) break;
        next.push({ factor: sign > 0 ? r.factor * o.factor : r.factor / o.factor, dims: r.dims.map((x, k) => x + sign * o.dims[k]) });
      }
      readings = next;
    }
  });
  return readings;
}
const phSameDims = (a, b) => a.every((x, k) => Math.abs(x - b[k]) < 1e-9);

// "3.20 × 10^5 kPa" -> { value: 320000, mantissa: "3.20", unit: "kPa" }
function phParseQuantity(raw) {
  let t = phSup(String(raw)).replace(/[−–]/g, "-").replace(/≈/g, "=").trim();
  if (t.includes("=")) t = t.split("=").pop().trim();
  t = t.replace(/(\d),(\d{3})(?!\d)/g, "$1$2");
  const m = /^([+-]?)\s*(\d*\.?\d+)\s*(?:(?:[x×*]|\\times)\s*10\s*\^?\s*\(?\s*([+-]?\d+)\s*\)?|[eE]\s*([+-]?\d+)(?![a-zA-Z]))?\s*(.*)$/.exec(t);
  if (!m || /^[\/^π(]/.test(m[5])) return phParseExpression(t);
  const exp = Number(m[3] ?? m[4] ?? 0);
  return { value: (m[1] === "-" ? -1 : 1) * Number(m[2]) * Math.pow(10, exp), mantissa: m[2], unit: m[5].trim() };
}
// "π/2 rad", "3π/4", "√2 m": an exact expression (read with the maths parser), then an optional unit.
function phParseExpression(t) {
  if (typeof parseMathValue !== "function") return null;
  for (let k = t.length; k > 0; k--) {
    const back = t.slice(k).trim();
    if (back && !/^[A-Za-zΩμµ°%]/.test(back)) continue;
    try { const v = parseMathValue(t.slice(0, k)); return { value: v, mantissa: "1.00000", unit: back, exact: true }; } catch (e) { /* shorter */ }
  }
  return null;
}
// Significant figures shown in a mantissa: [fewest, most] (trailing zeros without a point are ambiguous).
function phSigFigs(mant) {
  const s = mant.replace(/^0+(?=\d)/, "");
  if (s.includes(".")) {
    const digits = s.replace(".", "").replace(/^0+/, "");
    return digits.length ? [digits.length, digits.length] : [1, 1];
  }
  const core = s.replace(/^0+/, "");
  if (!core) return [1, 1];
  const trimmed = core.replace(/0+$/, "");
  return [trimmed.length, core.length];
}

// Words that may trail a value and are not units: "14 m s^-1 to the left", "about 3 N".
const PH_FILLER = /^(to|the|right|left|up|down|upwards?|downwards?|north|south|east|west|of|from|forwards?|backwards?|approx(imately)?|about|roughly|mark|direction|towards?|each|in total|total)$/i;
const phDropFiller = (u) => { const w = u.split(/\s+/).filter(Boolean); while (w.length && PH_FILLER.test(w[w.length - 1])) w.pop(); while (w.length && PH_FILLER.test(w[0])) w.shift(); return w.join(" "); };

// Compares one typed quantity with the expected value. Returns a status and notes.
function phCompare(item, want, check, wantUnit) {
  const q = phParseQuantity(String(item).replace(/^\s*(about|approx(imately)?|roughly)\s+/i, ""));
  if (!q) return { status: "unreadable" };
  q.unit = phDropFiller(q.unit);
  const tol = check.tol ?? 0.01;
  const [sfMin, sfMax] = phSigFigs(q.mantissa);
  // The value the student should have typed, in the student's own unit (or the question's unit if none was typed).
  let local;
  // Counts ("3.4 × 10^22 electrons") and mixed-unit answer lists (check.anyUnit) ignore the words after the number.
  if (q.unit && (check.anyUnit || (!check.unit && phUnitReadings(q.unit).every(r => !phSameDims(r.dims, wantUnit.dims))))) q.unit = "";
  if (!q.unit) local = [want];
  else {
    const fits = phUnitReadings(q.unit).filter(r => phSameDims(r.dims, wantUnit.dims));
    if (!fits.length) return { status: "unit" };
    local = fits.map(r => want * wantUnit.factor / r.factor);
  }
  // Right if within tol, or if the answer rounds to what was typed at the student's own significant figures.
  // "300" could be 1, 2 or 3 significant figures: accept the loosest reading, but then ask for more figures.
  const ulpHalf = (x, sf) => { const e = Math.floor(Math.log10(Math.abs(x) || 1)); return 0.5 * Math.pow(10, e - sf + 1) * 1.0001; };
  const near = (a, b, sf = sfMin) => Math.abs(a - b) <= Math.max(tol * Math.abs(b), ulpHalf(a, sf));
  const x = q.value;
  if (local.some(w => near(x, w))) {
    const notes = [], strict = local.some(w => near(x, w, sfMax));
    if (!q.unit && check.unit && !check.anyUnit) notes.push("unit");
    if (check.sf && !q.exact && (sfMax < check.sf || (!strict && sfMin < check.sf))) notes.push("sf-low");
    return { status: "right", notes };
  }
  for (const w of local) {
    if (w === 0 || x === 0) continue;
    const k = Math.round(Math.log10(Math.abs(x / w)));
    if (k !== 0 && Math.abs(k) <= 12 && Math.sign(x) === Math.sign(w) && near(x / Math.pow(10, k), w)) return { status: "power" };
    if (Math.sign(x) !== Math.sign(w) && near(-x, w)) return { status: "sign" };
  }
  return { status: "wrong" };
}

function checkPhysics(text, check) {
  const wantUnit = phUnitReadings(check.unit || "")[0] || { factor: 1, dims: PH_DIM0.slice() };
  const parts = String(text).replace(/(\d),(\d{3})(?!\d)/g, "$1$2").split(/;|,|\band\b/i).map(x => x.trim()).filter(Boolean);
  if (!parts.length) return { status: "unreadable" };
  if (check.v.length === 1 && parts.length === 1) return phCompare(parts[0], check.v[0], check, wantUnit);
  const left = check.v.slice(); let matched = 0; const notes = new Set(); let bad = null;
  for (const p of parts) {
    let hit = -1;
    for (let k = 0; k < left.length; k++) {
      const r = phCompare(p, left[k], check, wantUnit);
      if (r.status === "unreadable" || r.status === "unit") { bad = bad || r.status; break; }
      if (r.status === "right") { hit = k; r.notes.forEach(n => notes.add(n)); break; }
    }
    if (hit >= 0) { left.splice(hit, 1); matched++; }
  }
  if (matched === check.v.length && parts.length === check.v.length) return { status: "right", notes: [...notes] };
  if (matched > 0) return { status: "partial", matched, of: check.v.length, extra: parts.length - matched };
  return { status: bad || "wrong" };
}

// "m s^-1" -> "m s⁻¹" for display
const PH_TO_SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
const phPrettyUnit = (u) => String(u || "").replace(/\^([-]?\d+)/g, (m, p) => [...p].map(c => PH_TO_SUP[c]).join(""));

function physicsCheckHtml(qid, q) {
  const st = answerChecks[qid] || { text: "" }, r = st.result, c = q.check, unit = phPrettyUnit(c.unit);
  const sfNote = c.sf ? `Give it to at least ${c.sf} significant figures, like the data.` : "";
  const extra = (r?.notes || []).map(n => n === "unit" ? ` Add the unit (${unit}): a missing unit can cost the final mark.` : n === "sf-low" ? ` ${sfNote} Too few can lose the mark, especially in a "show that".` : "").join("");
  const msg = !r ? "" : r.status === "right" ? `<p class="ac-msg ${extra ? "warn" : "good"}" role="status">${icon("check", 16)} ${r.notes?.length ? "Right value." : "That matches the answer."}${extra || " Now check your method against the mark scheme."}</p>`
    : r.status === "partial" ? `<p class="ac-msg warn" role="status">${r.matched} of ${r.of} values right${r.extra > 0 ? ", plus extra values that shouldn't be there" : ""}. Check your working.</p>`
    : r.status === "power" ? `<p class="ac-msg warn" role="status">The digits are right but the power of ten is off. Check your prefixes (k, m, μ, n), unit conversions (cm to m, g to kg) and standard form.</p>`
    : r.status === "sign" ? `<p class="ac-msg warn" role="status">Right size, wrong sign. Check which direction you took as positive.</p>`
    : r.status === "unit" ? `<p class="ac-msg bad" role="status">That unit doesn't fit this quantity. The answer should be in ${escapeHtml(unit)} (or the same unit with a prefix).</p>`
    : r.status === "wrong" ? `<p class="ac-msg bad" role="status">Not the answer yet. Look for a slip, then try again or check the mark scheme.</p>`
    : `<p class="ac-msg warn" role="status">Type a number, then its unit, for example 3.2 m/s, 4.5 kN or 2.0 × 10^5 Pa (2.0e5 Pa works too).</p>`;
  const hint = c.hint || (c.v.length > 1 ? `${c.v.length} values, separated by commas` : unit ? `with its unit, e.g. ${phExampleValue(c)} ${unit}` : "a number");
  return `<div class="answer-check">
    <label for="ac-${cssId(qid)}">Final answer${c.v.length > 1 ? "s" : ""} <span class="muted">${escapeHtml(hint)}</span></label>
    <div class="ac-row"><input id="ac-${cssId(qid)}" data-ac-input="${qid}" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="${escapeHtml(st.text)}">
      <button class="btn" data-ac-check="${qid}">Check</button></div>${msg}</div>`;
}
// A made-up value in the right style (never the answer itself), for the hint.
function phExampleValue(c) {
  const v = Math.abs(c.v[0]);
  return v !== 0 && (v >= 1e4 || v < 1e-2) ? "2.5 × 10^" + Math.floor(Math.log10(v)) : "2.5";
}
