/* New versions, Pure Maths P1 to P4 (v6.49). How versions work: js/variants.js.
   Only ever add to the end of a list: a version is remembered by its place in it. */
(() => {
const { sf, minus, pick, num, add } = VK;
const $ = String.raw;   // LaTeX can be written with single backslashes
// A question: mk returns [question, mark lines, answer(s), hint, tol, more]. " // " starts a new line. No answers: no check.
const M = VK.M = (id, k, mk, n = 150) => add(id, k, n, (r, seed) => {
  // Numbers that don't suit the question are thrown away, and the next ones are tried.
  let a = null; for (let i = 0; i < 20 && !a; i++) a = mk(r, seed);
  if (!a) return null;
  let [q, ms, v, hint, tol, more] = a; const o = { q: tidy(q.replaceAll(" // ", "\n")), ms: ms.map(tidy), marks: ms.length, kind: "method", ...more };
  if (v != null) { v = [].concat(v); const s = Math.max(...v.map(Math.abs)); o.check = { v, tol: tol ?? (s < 1 && s > 0 ? Math.max(0.0006, 0.006 * Math.min(...v.map(Math.abs))) : 0.006), ...(hint ? { hint } : {}) }; }
  return o;
});
// Inside LaTeX: 1x is x, a power of 1 is left out, and "- (-3)" is "+ 3".
const tidy = (s) => s.replace(/\\\(.*?\\\)|\\\[.*?\\\]/gs, m => m.replace(/([a-zA-Z)])\^(\{1\}|1(?![\d.]))/g, "$1").replace(/(^|[^\d.}_^])1(?=(?:[a-zA-Z](?![a-z])|xh|xy|x\^|e\^|\\(?:left[(\[]|sqrt|ln|log|cos|sin|tan|lambda|mu|pi|mathbf)|\((?=x)))/g, "$1").replace(/- \(-(\d+)\)/g, "+ $1").replace(/- \((\d+)\)/g, "- $1").replace(/\(x - 0\)/g, "x"));
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
// a/b in lowest terms; surd √n = k√m; "+ 3" or "- 3"; a polynomial from its coefficients, highest power first.
const fr = (a, b = 1) => { if (b < 0) { a = -a; b = -b; } const g = gcd(a, b) || 1; a /= g; b /= g; return b === 1 ? String(a) : `${a < 0 ? "-" : ""}\\frac{${Math.abs(a)}}{${b}}`; };
const split = (n) => { let k = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; k *= i; } return [k, n]; };
const rt = (n, c = 1) => { const [k, m] = split(n); return m === 1 ? String(c * k) : `${c * k === 1 ? "" : c * k === -1 ? "-" : c * k}\\sqrt{${m}}`; };
const pm = (x) => x < 0 ? `- ${-x}` : `+ ${x}`;
const pl = (c, x = "x") => { const n = c.length - 1; let s = ""; c.forEach((a, i) => { if (!a) return; const p = n - i, t = p ? (Math.abs(a) === 1 ? "" : Math.abs(a)) + x + (p > 1 ? `^{${p}}` : "") : Math.abs(a); s += s ? (a < 0 ? " - " : " + ") + t : (a < 0 ? "-" : "") + t; }); return s || "0"; };
const br = (a, b, x = "x") => b ? `(${pl([a, b], x)})` : pl([a, 0], x);
const nz = (r, lo, hi) => { let x = 0; while (!x) x = num(r, lo, hi, 1); return x; };
const rad = Math.PI / 180, f3 = (x) => minus(sf(x)), d1 = (x) => minus(x.toFixed(1));
Object.assign(VK, { gcd, fr, rt, split, pm, pl, br, nz, rad, f3, d1, $ });

/* ---------- P1 ---------- */
M("ma-p1-alg.0", "powers", r => {
  const B = pick(r, [2, 3, 5]), m = num(r, 2, B === 2 ? 5 : 3, 1), n = num(r, 1, m - 1, 1), a = nz(r, -4, 4), c = nz(r, -4, 5), x = (n * c - m * a) / (m - n);
  return [$`Solve \(${B ** m}^{x ${pm(a)}} = ${B ** n}^{x ${pm(c)}}\).`, [$`B1: writes both sides as powers of ${B}: \(${B}^{${m}(x ${pm(a)})} = ${B}^{${n === 1 ? "" : n}${n === 1 ? `x ${pm(c)}` : `(x ${pm(c)})`}}\)`, $`M1: equates the powers: \(${pl([m, m * a])} = ${pl([n, n * c])}\)`, $`A1: \(x = ${fr(n * c - m * a, m - n)}\)`], x];
});
M("ma-p1-alg.0", "hidden", r => {
  const B = pick(r, [2, 3]), p = num(r, 0, 3, 1), q = num(r, p + 1, B === 2 ? 5 : 3, 1); if (q > (B === 2 ? 5 : 3)) return null;
  const P = B ** p, Q = B ** q;
  return [$`Solve \(${B}^{2x} - ${P + Q} \times ${B}^{x} + ${P * Q} = 0\).`, [$`M1: uses \(y = ${B}^x\): \(y^2 - ${P + Q}y + ${P * Q} = 0\)`, $`M1: \((y - ${P})(y - ${Q}) = 0\)`, $`A1: \(${B}^x = ${P}\) or \(${B}^x = ${Q}\)`, $`A1: \(x = ${p}\) and \(x = ${q}\)`], [p, q]];
});
M("ma-p1-alg.1", "rational", r => {
  const p = pick(r, [2, 3, 5, 6, 7]), c = num(r, 3, 7, 1), A = nz(r, -4, 5), B = nz(r, -3, 4), u = A * c + B * p, v = A + B * c, D = c * c - p; if (!u || !v || D <= 0) return null;
  const S = (k) => `${Math.abs(k) === 1 ? "" : Math.abs(k)}\\sqrt{${p}}`, two = (a, b) => `${a} ${b < 0 ? "-" : "+"} ${S(b)}`;
  return [$`Write \(\dfrac{${two(u, v)}}{${two(c, 1)}}\) in the form \(a + b\sqrt{${p}}\), where a and b are integers.`, [$`M1: multiplies top and bottom by \(${two(c, -1)}\)`, $`A1: denominator \(${c * c} - ${p} = ${D}\)`, $`A1: numerator \(${two(u * c - v * p, v * c - u)}\)`, $`A1: \(${two(A, B)}\), so \(a = ${A}\) and \(b = ${B}\)`], [A, B], "a, then b"];
});
M("ma-p1-alg.1", "simplify", r => {
  const p = pick(r, [2, 3, 5, 7]), a = num(r, 2, 6, 1), b = num(r, 2, 5, 1), c = num(r, 2, 4, 1); if (a === b) return null; const k = a + b - c; if (k < 1) return null;
  return [$`Write \(\sqrt{${a * a * p}} + \sqrt{${b * b * p}} - \dfrac{${c * p}}{\sqrt{${p}}}\) in the form \(k\sqrt{${p}}\), where k is an integer.`, [$`M1: \(\sqrt{${a * a * p}} = ${a}\sqrt{${p}}\) or \(\sqrt{${b * b * p}} = ${b}\sqrt{${p}}\)`, $`M1: \(\dfrac{${c * p}}{\sqrt{${p}}} = ${c}\sqrt{${p}}\)`, $`A1: \(${k === 1 ? "" : k}\sqrt{${p}}\), so \(k = ${k}\)`], k, "the value of k"];
});
M("ma-p1-alg.2", "disc", r => {
  const a = nz(r, -6, 6), b = num(r, 1, 6, 1), lo = -2 * b - a, hi = 2 * b - a;
  return [$`The equation \(x^2 + (k ${pm(a)})x + ${b * b} = 0\), where k is a constant, has no real roots. // Find the set of possible values of k.`, [$`M1: uses \(b^2 - 4ac < 0\)`, $`A1: \((k ${pm(a)})^2 < ${4 * b * b}\)`, $`M1: critical values \(k = ${lo}\) and \(k = ${hi}\)`, $`A1: \(${lo} < k < ${hi}\)`], [lo, hi], "the two end values of k"];
});
M("ma-p1-alg.2", "touch", r => {
  const m = nz(r, -5, 5), b = nz(r, -5, 5), c = num(r, -4, 8, 1), d = b - m, k4 = 4 * c - d * d;
  return [$`The line \(y = ${m === 1 ? "" : m === -1 ? "-" : m}x + k\) is a tangent to the curve \(y = ${pl([1, b, c])}\). // Find the value of the constant k.`, [$`M1: sets the line equal to the curve: \(${pl([1, d, 0])} + (${c} - k) = 0\)`, $`M1: equal roots, so \(b^2 - 4ac = 0\)`, $`A1: \(${d * d} - 4(${c} - k) = 0\)`, $`A1: \(k = ${fr(k4, 4)}\)`], k4 / 4];
});
M("ma-p1-alg.3", "square", r => {
  const a = pick(r, [2, 3, 4, -1, -2]), p = nz(r, -5, 5), q = num(r, -12, 15, 1), b = 2 * a * p, c = a * p * p + q;
  return [$`\(f(x) = ${pl([a, b, c])}\) // (a) Write f(x) in the form \(a(x + b)^2 + c\). // (b) State the coordinates of the ${a > 0 ? "minimum" : "maximum"} point of \(y = f(x)\).`, [$`B1: \(a = ${a}\)`, $`M1: \(${a === -1 ? "-" : a}(x ${pm(p)})^2 + \ldots\)`, $`A1: \(${a === -1 ? "-" : a}(x ${pm(p)})^2${q ? " " + pm(q) : ""}\)`, $`B1: \((${-p}, ${q})\)`], [-p, q], "the coordinates in (b)"];
});
M("ma-p1-alg.3", "hidden", r => {
  const a = num(r, 1, 5, 1), b = num(r, a + 1, 7, 1);
  return [$`Solve \(x - ${a + b}\sqrt{x} + ${a * b} = 0\).`, [$`M1: uses \(y = \sqrt{x}\): \(y^2 - ${a + b}y + ${a * b} = 0\)`, $`A1: \(y = ${a}\) or \(y = ${b}\)`, $`M1: squares to find x`, $`A1: \(x = ${a * a}\) and \(x = ${b * b}\)`], [a * a, b * b]];
});
M("ma-p1-alg.4", "meet", r => {
  const p = nz(r, -5, 4), q = num(r, p + 1, 6, 1), b = nz(r, -4, 4), d = num(r, -6, 6, 1), m = b + p + q, c = d - p * q; if (!m) return null;
  return [$`Find the coordinates of the points where the line \(y = ${pl([m, c])}\) meets the curve \(y = ${pl([1, b, d])}\).`, [$`M1: sets them equal: \(${pl([1, b, d])} = ${pl([m, c])}\)`, $`A1: \(${pl([1, -(p + q), p * q])} = 0\)`, $`M1: solves: \(x = ${p}\) or \(x = ${q}\)`, $`A1: \((${p}, ${m * p + c})\) and \((${q}, ${m * q + c})\)`], [p, m * p + c, q, m * q + c], "the four coordinates, in order"];
});
M("ma-p1-alg.5", "quad", r => {
  const a = num(r, 2, 4, 1), p = nz(r, -7, 7), q = nz(r, -4, 5); if (gcd(a, p) > 1) return null; const lo = Math.min(p / a, q), hi = Math.max(p / a, q); if (lo === hi) return null; const inn = r() < 0.5, F = (x) => x === q ? String(q) : fr(p, a);
  return [$`Find the set of values of x for which \(${pl([a, -(p + a * q), p * q])} ${inn ? "<" : ">"} 0\).`, [$`M1: factorises: \((${pl([a, -p])})(${pl([1, -q])})\)`, $`A1: critical values \(x = ${fr(p, a)}\) and \(x = ${q}\)`, `M1: chooses the ${inn ? "region between" : "two regions outside"} the critical values`, inn ? $`A1: \(${F(lo)} < x < ${F(hi)}\)` : $`A1: \(x < ${F(lo)}\) or \(x > ${F(hi)}\)`], [lo, hi], "the two critical values"];
});
M("ma-p1-alg.6", "expand", r => {
  const a = num(r, 2, 4, 1), b = nz(r, -5, 5), c = nz(r, -5, 5), d = nz(r, -5, 5), C = [a, a * (c + d) + b, a * c * d + b * (c + d), b * c * d];
  return [$`\(f(x) = (${pl([a, b])})(${pl([1, c])})(${pl([1, d])})\) // Expand and simplify f(x), giving your answer in the form \(px^3 + qx^2 + rx + s\).`, [$`M1: multiplies two brackets: \((${pl([1, c])})(${pl([1, d])}) = ${pl([1, c + d, c * d])}\)`, $`M1: multiplies by the third bracket`, $`A1: \(${pl(C)}\)`], C, "p, q, r, s in order"];
});
M("ma-p1-alg.6", "factor", r => {
  const a = num(r, 2, 7, 1), k = num(r, 2, 5, 1);
  return [$`(a) Factorise completely \(${k}x^3 - ${k * a * a}x\). // (b) Hence solve \(${k}x^3 - ${k * a * a}x = 0\).`, [$`M1: takes out \(${k}x\): \(${k}x(x^2 - ${a * a})\)`, $`A1: \(${k}x(x - ${a})(x + ${a})\)`, $`A1: \(x = 0\), \(x = ${a}\) and \(x = -${a}\)`], [0, a, -a], "the three values of x"];
});
M("ma-p1-alg.7", "cubic", r => {
  const a = nz(r, -5, 5), b = nz(r, -4, 4); if (a === b) return null; const y = -a * b * b;
  return [$`The curve C has equation \(y = ${br(1, -a)}${br(1, -b)}^2\). // (a) State where C crosses the x-axis, where it touches the x-axis, and where it crosses the y-axis. // (b) Describe C for very large positive and negative values of x.`, [$`B1: crosses at \((${a}, 0)\)`, $`B1: touches at \((${b}, 0)\), because that bracket is squared`, $`B1: y-axis: \((0, ${y})\)`, $`B1: y is large and positive when x is, and large and negative when x is (a positive cubic)`], [a, b, y], "the x-value where it crosses, the x-value where it touches, the y-intercept"];
});
M("ma-p1-alg.7", "recip", r => {
  const k = num(r, 2, 12, 1), a = nz(r, -4, 4), p = pick(r, [1, 2, 3, 4, 6].filter(x => k % x === 0)), m = k / p / p; if (k % (p * p)) return null;
  return [$`The curve \(y = \dfrac{${k}}{x} ${pm(a)}\) and the line \(y = ${m === 1 ? "" : m}x ${pm(a)}\) are drawn on the same axes. // (a) State the equations of the two asymptotes of the curve. // (b) Find the x-coordinates of the points where they meet.`, [$`B1: \(x = 0\) and \(y = ${a}\)`, $`M1: \(\dfrac{${k}}{x} = ${m === 1 ? "" : m}x\), so \(x^2 = ${p * p}\)`, $`A1: \(x = ${p}\) and \(x = -${p}\)`], [p, -p], "the x-coordinates in (b)"];
});
M("ma-p1-alg.8", "image", r => {
  const a = 2 * nz(r, -5, 5), b = 2 * nz(r, -5, 5), k = num(r, 2, 6, 1), c = num(r, 2, 6, 1);
  return [$`The point \(P(${a}, ${b})\) lies on the curve \(y = f(x)\). // Write down the coordinates of the image of P on // (a) \(y = f(x + ${k})\) // (b) \(y = f(2x)\) // (c) \(y = -f(x)\) // (d) \(y = \frac{1}{2}f(x) + ${c}\).`, [$`B1: (a) \((${a - k}, ${b})\)`, $`B1: (b) \((${a / 2}, ${b})\)`, $`B1: (c) \((${a}, ${-b})\)`, $`B1: (d) \((${a}, ${b / 2 + c})\)`], [a - k, a / 2, -b, b / 2 + c], "the changed coordinate in (a), (b), (c), (d)"];
});
M("ma-p1-geo.0", "bisector", r => {
  const x1 = num(r, -6, 4, 1), y1 = num(r, -6, 6, 1), dx = 2 * num(r, 1, 4, 1), dy = 2 * nz(r, -4, 4), mx = x1 + dx / 2, my = y1 + dy / 2, g = gcd(dx, dy), A = dx / g, B = dy / g, C = -(A * mx * 0 + B * mx + A * my);
  return [$`A is \((${x1}, ${y1})\) and B is \((${x1 + dx}, ${y1 + dy})\). // Find an equation of the perpendicular bisector of AB, in the form \(ax + by + c = 0\), where a, b and c are integers.`, [$`B1: midpoint \((${mx}, ${my})\)`, $`M1: gradient of AB is \(${fr(dy, dx)}\), so the perpendicular gradient is \(${fr(-dx, dy)}\)`, $`M1: \(y - (${my}) = ${fr(-dx, dy)}(x - (${mx}))\)`, $`A1: \(${pl([A, 0])} ${B < 0 ? "-" : "+"} ${Math.abs(B) === 1 ? "" : Math.abs(B)}y ${C0(A, B, mx, my)} = 0\), or a multiple`], [mx, my, -dx / dy], "the midpoint's coordinates, then the perpendicular gradient"];
});
function C0(A, B, mx, my) { const c = -(A * mx + B * my); return c ? pm(c) : ""; }
M("ma-p1-geo.1", "cosine", r => {
  const b = num(r, 5, 15, 1), c = num(r, 5, 15, 1), A = num(r, 35, 140, 1), a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(A * rad)), S = 0.5 * b * c * Math.sin(A * rad);
  return [$`In triangle ABC, \(AB = ${c}\) cm, \(AC = ${b}\) cm and angle \(BAC = ${A}°\). // Find, to 3 significant figures, (a) the length of BC and (b) the area of the triangle.`, [$`M1: \(BC^2 = ${b}^2 + ${c}^2 - 2 \times ${b} \times ${c}\cos ${A}°\)`, $`A1: \(BC = ${f3(a)}\) cm`, $`M1: area \(= \frac{1}{2} \times ${b} \times ${c}\sin ${A}°\)`, $`A1: ${f3(S)} cm²`], [a, S], "BC, then the area"];
});
M("ma-p1-geo.1", "ambiguous", r => {
  const P = num(r, 25, 50, 1), q = num(r, 9, 16, 1), h = q * Math.sin(P * rad), p = num(r, Math.ceil(h) + 1, q - 1, 1); if (p >= q || p <= h) return null; const R = Math.asin(h / p) / rad; if (R > 80) return null;
  return [$`In triangle PQR, \(PQ = ${q}\) cm, \(QR = ${p}\) cm and angle \(QPR = ${P}°\). // Find the two possible sizes of angle PRQ, to 1 decimal place.`, [$`M1: \(\dfrac{\sin PRQ}{${q}} = \dfrac{\sin ${P}°}{${p}}\)`, $`A1: \(\sin PRQ = ${f3(h / p)}\)`, $`A1: ${d1(R)}°`, $`A1: \(180° - ${d1(R)}° = ${d1(180 - R)}°\)`], [R, 180 - R], "both angles in degrees", 0.002];
});
M("ma-p1-geo.2", "sector", r => {
  const R = num(r, 4, 15, 1), t = num(r, 0.5, 2.6, 0.1), L = R * t, S = 0.5 * R * R * t, G = S - 0.5 * R * R * Math.sin(t);
  return [$`The sector OAB of a circle with centre O has radius ${R} cm. Angle AOB is ${t.toFixed(1)} radians. // Find (a) the perimeter of the sector, (b) its area and (c) the area of the segment between the chord AB and the arc AB, to 3 significant figures.`, [$`M1: arc length \(= ${R} \times ${t.toFixed(1)} = ${f3(L)}\) cm`, $`A1: perimeter \(= ${f3(L + 2 * R)}\) cm`, $`B1: area \(= \frac{1}{2} \times ${R}^2 \times ${t.toFixed(1)} = ${f3(S)}\) cm²`, $`M1: subtracts \(\frac{1}{2} \times ${R}^2\sin ${t.toFixed(1)}\), with the calculator in radians`, $`A1: ${f3(G)} cm²`], [L + 2 * R, S, G], "perimeter, sector area, segment area"];
});
M("ma-p1-geo.3", "wave", r => {
  const a = num(r, 2, 6, 1), b = num(r, 2, 6, 1), c = nz(r, -4, 5), P = 360 / b;
  return [$`The curve C has equation \(y = ${a}\cos(${b}x°) ${pm(c)}\). // (a) State the period of C. // (b) Find the coordinates of the first minimum point with \(x > 0\). // (c) State the maximum value of y.`, [$`B1: period \(= 360 \div ${b} = ${P}°\)`, $`M1: the minimum is half a period from the start: \(x = ${P / 2}\)`, $`A1: \((${P / 2}, ${c - a})\)`, $`B1: ${minus(c + a)}`], [P, P / 2, c - a, c + a], "period, x and y of the minimum, maximum"];
});
M("ma-p1-geo.3", "shift", r => {
  const a = pick(r, [20, 25, 30, 35, 40, 50, 60]), s = r() < 0.5;
  const v = s ? [a, a + 180] : [180 - a, 360 - a];
  return [$`The curve with equation \(y = \sin(x ${s ? "-" : "+"} ${a})°\), \(0 \leq x \leq 360\), is drawn. // (a) Describe the single transformation that maps \(y = \sin x°\) onto it. // (b) Find where it crosses the x-axis. // (c) Find the exact value, or the value to 3 significant figures, of y where it crosses the y-axis.`, [$`B1: a translation of ${a}° in the ${s ? "positive" : "negative"} x direction`, $`M1: sets \(x ${s ? "-" : "+"} ${a}\) equal to ${s ? "0 or 180" : "180 or 360"}`, $`A1: \((${v[0]}, 0)\) and \((${v[1]}, 0)\)`, $`B1: \(y = ${f3((s ? -1 : 1) * Math.sin(a * rad))}\)`], v, "the two x-values in (b)"];
});
M("ma-p1-calc.0", "first", r => {
  const a = num(r, 2, 6, 1), b = nz(r, -7, 7), x = nz(r, -4, 5);
  return [$`\(f(x) = ${pl([a, b, 0])}\) // (a) Prove, from first principles, that \(f'(x) = ${pl([2 * a, b])}\). // (b) Find the gradient of the curve \(y = f(x)\) at the point where \(x = ${x}\).`, [$`M1: \(\dfrac{f(x + h) - f(x)}{h} = \dfrac{${a}(x + h)^2 ${pm(b)}(x + h) - ${a}x^2 ${pm(-b)}x}{h}\)`, $`A1: \(= \dfrac{${2 * a}xh + ${a}h^2 ${pm(b)}h}{h} = ${pl([2 * a, 0])} + ${a}h ${pm(b)}\)`, $`A1: as \(h \to 0\) this tends to \(${pl([2 * a, b])}\), so \(f'(x) = ${pl([2 * a, b])}\)`, $`B1: gradient ${minus(2 * a * x + b)}`], 2 * a * x + b, "the gradient in (b)"];
});
M("ma-p1-calc.0", "second", r => {
  const a = num(r, 1, 4, 1), b = nz(r, -6, 6), k = num(r, 1, 6, 1), x = num(r, 1, 3, 1), v = 6 * a * x + 2 * b + 2 * k / x ** 3;
  return [$`\(f(x) = ${pl([a, b, 0, 0])} + \dfrac{${k}}{x}\), \(x \neq 0\) // Find \(f''(${x})\).`, [$`M1: writes \(\dfrac{${k}}{x}\) as \(${k === 1 ? "" : k}x^{-1}\) and differentiates`, $`A1: \(f'(x) = ${pl([3 * a, 2 * b, 0])} - ${k === 1 ? "" : k}x^{-2}\)`, $`A1: \(f''(x) = ${pl([6 * a, 2 * b])} + ${2 * k}x^{-3}\)`, $`A1: \(f''(${x}) = ${fr((6 * a * x + 2 * b) * x ** 3 + 2 * k, x ** 3)}\)`], v];
});
M("ma-p1-calc.1", "normal", r => {
  const a = nz(r, -4, 4), b = nz(r, -6, 6), c = num(r, -5, 8, 1), x = pick(r, [-2, -1, 1, 2, 3]), y = x ** 3 + a * x * x + b * x + c, m = 3 * x * x + 2 * a * x + b; if (!m) return null;
  return [$`The curve C has equation \(y = ${pl([1, a, b, c])}\). The point P on C has x-coordinate ${minus(x)}. // (a) Find an equation of the tangent to C at P, in the form \(y = mx + c\). // (b) State the gradient of the normal to C at P.`, [$`B1: P is \((${x}, ${y})\)`, $`M1: \(\dfrac{dy}{dx} = ${pl([3, 2 * a, b])}\)`, $`A1: gradient at P is ${minus(m)}`, $`A1: tangent \(y = ${pl([m, y - m * x])}\)`, $`B1: gradient of the normal is \(${fr(-1, m)}\)`], [m, y - m * x, -1 / m], "m and c for the tangent, then the gradient of the normal", 0.004];
});
M("ma-p1-calc.1", "root", r => {
  const a = num(r, 1, 5, 1), b = nz(r, -6, 6), s = pick(r, [1, 2, 3]), x = s * s, v = a * 1.5 * s + b / (2 * s);
  return [$`Given that \(y = \dfrac{${a === 1 ? "" : a}x^2 ${pm(b)}x}{\sqrt{x}}\), \(x > 0\), find the value of \(\dfrac{dy}{dx}\) when \(x = ${x}\).`, [$`M1: divides each term: \(y = ${a === 1 ? "" : a}x^{\frac{3}{2}} ${pm(b)}x^{\frac{1}{2}}\)`, $`M1: reduces a power by 1`, $`A1: \(\dfrac{dy}{dx} = ${fr(3 * a, 2)}x^{\frac{1}{2}} ${b < 0 ? "-" : "+"} ${fr(Math.abs(b), 2)}x^{-\frac{1}{2}}\)`, $`A1: \(${fr(3 * a * s * s + b, 2 * s)}\)`], v];
});
M("ma-p1-calc.2", "curve", r => {
  const a = num(r, 1, 4, 1), b = nz(r, -4, 4), x = pick(r, [1, 4, 9]), y = num(r, -5, 20, 1), s = Math.sqrt(x), c = y - (a * x ** 3 + 2 * b * s ** 3), x2 = x === 1 ? 4 : 1, v = a * x2 ** 3 + 2 * b * Math.sqrt(x2) ** 3 + c;
  return [$`The curve C has \(\dfrac{dy}{dx} = ${3 * a}x^2 ${pm(3 * b)}\sqrt{x}\), \(x > 0\), and passes through the point \((${x}, ${y})\). // (a) Find the equation of C. // (b) Find the value of y when \(x = ${x2}\).`, [$`M1: raises a power by 1`, $`A1: \(y = ${a === 1 ? "" : a}x^3 ${pm(2 * b)}x^{\frac{3}{2}} + c\)`, $`M1: substitutes \((${x}, ${y})\) to find c`, $`A1: \(c = ${c}\)`, $`A1: \(y = ${v}\)`], [c, v], "c, then the value of y"];
});
M("ma-p1-calc.2", "terms", r => {
  const a = num(r, 2, 6, 1), b = num(r, 2, 9, 1), c = nz(r, -6, 6);
  return [$`Find \(\displaystyle\int\left(${2 * a}x^3 - \frac{${b}}{x^2} ${pm(c)}\right)dx\), simplifying each term.`, [$`M1: writes \(\frac{${b}}{x^2}\) as \(${b}x^{-2}\) and raises a power by 1`, $`A1: \(${fr(a, 2)}x^4\)`, $`A1: \(+ ${b}x^{-1}\), or \(+ \frac{${b}}{x}\)`, $`A1: \(${pm(c)}x + c\), with the constant`]];
});

/* ---------- P2 ---------- */
M("ma-p2-alg.0", "proofs", (r, s) => [
  [$`Prove that the difference between the squares of two consecutive odd numbers is always a multiple of 8.`, [$`M1: uses \(2n - 1\) and \(2n + 1\) for two consecutive odd numbers`, $`M1: \((2n + 1)^2 - (2n - 1)^2 = (4n^2 + 4n + 1) - (4n^2 - 4n + 1)\)`, $`A1: \(= 8n\), which is a multiple of 8`]],
  [$`Prove by exhaustion that no square number ends in the digit 7.`, [$`M1: the last digit of \(n^2\) depends only on the last digit of n, so there are ten cases, 0 to 9`, $`A1: the squares end in 0, 1, 4, 9, 6, 5, 6, 9, 4, 1`, $`A1: 7 isn't in this list, so no square number ends in 7`]],
  [$`Prove that \(x^2 - 6x + 11 > 0\) for all real values of x.`, [$`M1: completes the square: \((x - 3)^2 + 2\)`, $`A1: \((x - 3)^2 \geq 0\) for all real x`, $`A1: so \((x - 3)^2 + 2 \geq 2 > 0\)`]],
  [$`Show by counter-example that each statement is false. // (a) If \(a > b\), then \(a^2 > b^2\). // (b) \(2^n + 1\) is prime for every positive integer n.`, [$`B1: (a) for example \(a = 1\), \(b = -2\): \(1 > -2\) but \(1 < 4\)`, $`M1: (b) tries values of n`, $`A1: (b) for example \(n = 3\): \(2^3 + 1 = 9 = 3 \times 3\), which isn't prime`]],
  [$`Prove by exhaustion that \(n^2 + 2\) is not divisible by 4 for any positive integer n.`, [$`M1: considers n even, \(n = 2k\), and n odd, \(n = 2k + 1\)`, $`A1: even: \(4k^2 + 2\), which leaves a remainder of 2 when divided by 4`, $`A1: odd: \(4k^2 + 4k + 3\), which leaves a remainder of 3`, $`A1: all integers are even or odd, so \(n^2 + 2\) is never divisible by 4`]]][s % 5], 5);
M("ma-p2-alg.1", "remainder", r => {
  const p = pick(r, [-3, -2, -1, 1, 2, 3]), q = pick(r, [-2, -1, 1, 2].filter(x => x !== p)), a = nz(r, -5, 5), b = nz(r, -7, 7), f = (x) => x ** 3 * 1 + a * x * x + b * x, c = -f(p), R = f(q) + c; if (!c) return null;
  return [$`\(f(x) = x^3 + ax^2 + bx ${pm(c)}\), where a and b are constants. // Given that \((${pl([1, -p])})\) is a factor of f(x), and that the remainder when f(x) is divided by \((${pl([1, -q])})\) is ${minus(R)}, find a and b.`, [$`M1: \(f(${p}) = 0\)`, $`A1: \(${pl([p * p, 0], "a")} ${pm(p)}b = ${-c - p ** 3}\)`, $`M1: \(f(${q}) = ${R}\): \(${pl([q * q, 0], "a")} ${pm(q)}b = ${R - c - q ** 3}\)`, $`A1: \(a = ${a}\)`, $`A1: \(b = ${b}\)`], [a, b], "a, then b"];
});
M("ma-p2-alg.1", "solve", r => {
  const p = nz(r, -4, 4), a = num(r, 2, 3, 1), m = nz(r, -5, 5), q = nz(r, -4, 4); if (gcd(a, m) > 1) return null;
  const B = [a, -(m + a * q), m * q], C = [a, B[1] - p * a, B[2] - p * B[1], -p * B[2]];
  return [$`\(f(x) = ${pl(C)}\) // (a) Show that \((${pl([1, -p])})\) is a factor of f(x). // (b) Hence factorise f(x) completely, and solve \(f(x) = 0\).`, [$`B1: shows that \(f(${p}) = 0\), and states that this means \((${pl([1, -p])})\) is a factor`, $`M1: divides to find the quadratic factor`, $`A1: \(${pl(B)}\)`, $`A1: \((${pl([1, -p])})(${pl([a, -m])})(${pl([1, -q])})\)`, $`A1: \(x = ${p}\), \(x = ${fr(m, a)}\), \(x = ${q}\)`], p === q ? [p, m / a] : [p, m / a, q], "the values of x"];
});
M("ma-p2-alg.2", "circle", r => {
  const a = nz(r, -6, 6), b = nz(r, -6, 6), [u, v, R] = pick(r, [[3, 4, 5], [4, 3, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [12, 5, 13]]), su = pick(r, [1, -1]), sv = pick(r, [1, -1]), x = a + su * u, y = b + sv * v, c = a * a + b * b - R * R, m = -(su * u) / (sv * v);
  return [$`The circle C has equation \(x^2 + y^2 ${pm(-2 * a)}x ${pm(-2 * b)}y ${c ? pm(c) : ""} = 0\). // (a) Find the centre and the radius of C. // (b) Show that \(P(${x}, ${y})\) lies on C, and find the gradient of the tangent at P.`, [$`M1: completes the square: \((x ${pm(-a)})^2 + (y ${pm(-b)})^2 = ${R * R}\)`, $`A1: centre \((${a}, ${b})\), radius ${R}`, $`B1: \((${su * u})^2 + (${sv * v})^2 = ${R * R}\), so P lies on C`, $`M1: gradient of the radius is \(${fr(sv * v, su * u)}\)`, $`A1: gradient of the tangent is \(${fr(-su * u, sv * v)}\)`], [a, b, R, m], "centre, radius, gradient"];
});
M("ma-p2-alg.2", "chord", r => {
  const [h, k, R] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25]]);
  return [$`A chord of a circle with centre O is ${2 * k} cm long. The shortest distance from O to the chord is ${h} cm. // (a) Find the radius of the circle. // (b) Find the angle that the chord makes at O, in degrees to 1 decimal place.`, [$`B1: the perpendicular from the centre bisects the chord, so half is ${k} cm`, $`M1: \(r^2 = ${h}^2 + ${k}^2\)`, $`A1: radius ${R} cm`, $`M1: \(\tan\frac{\theta}{2} = \frac{${k}}{${h}}\)`, $`A1: \(\theta = ${d1(2 * Math.atan(k / h) / rad)}°\)`], [R, 2 * Math.atan(k / h) / rad], "radius, then angle"];
});
M("ma-p2-seq.0", "recur", r => {
  const k = nz(r, -3, 4), c = nz(r, -5, 7), a = nz(r, -3, 6), u = [a]; for (let i = 0; i < 3; i++) u.push(k * u[i] + c); if (k === 1) return null;
  return [$`A sequence is defined by \(u_1 = ${a}\) and \(u_{n+1} = ${k === -1 ? "-" : k}u_n ${pm(c)}\). // (a) Find \(u_2\), \(u_3\) and \(u_4\). // (b) Find \(\displaystyle\sum_{n=1}^{4} u_n\).`, [$`M1: \(u_2 = ${k} \times ${a < 0 ? `(${a})` : a} ${pm(c)} = ${u[1]}\)`, $`A1: \(u_3 = ${u[2]}\) and \(u_4 = ${u[3]}\)`, $`M1: adds the four terms`, $`A1: ${minus(u.reduce((x, y) => x + y))}`], [u[1], u[2], u[3], u.reduce((x, y) => x + y)], "u₂, u₃, u₄, then the sum"];
});
M("ma-p2-seq.0", "period", r => {
  const a = num(r, 2, 9, 1), N = 2 * num(r, 10, 40, 1) + pick(r, [0, 1]), k = a * num(r, 2, 5, 1), b = k / a, S = Math.floor(N / 2) * (a + b) + (N % 2 ? a : 0); if (a === b) return null;
  return [$`A sequence is defined by \(u_1 = ${a}\) and \(u_{n+1} = \dfrac{${k}}{u_n}\). // (a) Show that the sequence is periodic, and state its order. // (b) Find the sum of the first ${N} terms.`, [$`M1: \(u_2 = ${b}\) and \(u_3 = ${a}\)`, $`A1: the terms repeat, so it is periodic with order 2`, $`M1: each pair adds up to ${a + b}`, $`A1: ${S}`], S, "the sum in (b)"];
});
M("ma-p2-seq.1", "arith", r => {
  const a = num(r, -10, 30, 1), d = nz(r, -5, 7), m = num(r, 4, 8, 1), n = num(r, 10, 15, 1), N = num(r, 20, 40, 5), S = N / 2 * (2 * a + (N - 1) * d);
  return [$`The ${m}th term of an arithmetic sequence is ${minus(a + (m - 1) * d)} and the ${n}th term is ${minus(a + (n - 1) * d)}. // Find (a) the common difference, (b) the first term and (c) the sum of the first ${N} terms.`, [$`M1: \(${n - m}d = ${(n - m) * d}\)`, $`A1: \(d = ${d}\)`, $`A1: \(a = ${a}\)`, $`M1: \(S_{${N}} = \frac{${N}}{2}[2(${a}) + ${N - 1}(${d})]\)`, $`A1: ${minus(S)}`], [d, a, S], "d, a, then the sum"];
});
M("ma-p2-seq.1", "sigma", r => {
  const a = num(r, 2, 7, 1), b = nz(r, -9, 9), n = num(r, 20, 60, 5), S = a * n * (n + 1) / 2 + b * n;
  return [$`Find the value of \(\displaystyle\sum_{r=1}^{${n}}(${a}r ${pm(b)})\).`, [$`M1: first term ${minus(a + b)} and last term ${minus(a * n + b)}, or uses \(\sum r = \frac{1}{2}n(n + 1)\)`, $`M1: \(\frac{${n}}{2}(${a + b} + ${a * n + b})\)`, $`A1: ${S}`], S];
});
M("ma-p2-seq.2", "geom", r => {
  const q = pick(r, [[1, 2], [1, 3], [2, 3], [3, 4], [-1, 2], [-2, 3], [1, 4]]), k = num(r, 1, 6, 1), a = k * q[1] ** 3, R = q[0] / q[1], t = (n) => a * R ** (n - 1), S = a / (1 - R);
  return [$`The second term of a geometric series is ${minus(t(2))} and the fourth term is ${f0(t(4))}. The common ratio is ${R > 0 ? "positive" : "negative"}. // Find (a) the common ratio, (b) the first term and (c) the sum to infinity.`, [$`M1: \(r^2 = \dfrac{${f0(t(4))}}{${f0(t(2))}} = ${fr(q[0] ** 2, q[1] ** 2)}\)`, $`A1: \(r = ${fr(q[0], q[1])}\)`, $`A1: \(a = ${a}\)`, $`M1: \(S_\infty = \dfrac{a}{1 - r}\), which is valid because \(|r| < 1\)`, $`A1: \(${fr(a * q[1], q[1] - q[0])}\)`], [R, a, S], "r, a, then the sum to infinity"];
});
function f0(x) { return String(Number(x.toFixed(6))); }
M("ma-p2-seq.2", "grow", r => {
  const A = num(r, 20, 60, 1) * 500, p = num(r, 2, 8, 1), n = num(r, 5, 12, 1), q = 1 + p / 100, v = A * q ** (n - 1), S = A * (q ** n - 1) / (q - 1);
  return [$`A person earns £${A} in their first year in a job. Their pay rises by ${p}% each year. // Find, to the nearest pound, (a) their pay in year ${n} and (b) the total they earn in the first ${n} years.`, [$`M1: geometric sequence with \(r = ${q.toFixed(2)}\)`, $`A1: \(${A} \times ${q.toFixed(2)}^{${n - 1}} = \) £${Math.round(v)}`, $`M1: \(S_{${n}} = \dfrac{${A}(${q.toFixed(2)}^{${n}} - 1)}{${q.toFixed(2)} - 1}\)`, $`A1: £${Math.round(S)}`], [v, S], "pay, then total", 0.0005];
});
M("ma-p2-seq.3", "coef", r => {
  const n = num(r, 5, 9, 1), a = num(r, 1, 3, 1), b = nz(r, -4, 4), k = num(r, 2, 3, 1), C = (n, k) => { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return c; }, v = C(n, k) * a ** (n - k) * b ** k;
  return [$`Find the coefficient of \(x^${k}\) in the binomial expansion of \((${a} ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}x)^{${n}}\).`, [$`M1: the term is \(\binom{${n}}{${k}} \times ${a}^{${n - k}} \times (${b}x)^${k}\)`, $`A1: \(\binom{${n}}{${k}} = ${C(n, k)}\)`, $`A1: ${minus(v)}`], v];
});
M("ma-p2-seq.3", "first", r => {
  const n = num(r, 6, 12, 1), k = num(r, 2, 5, 1), c1 = n * k, c2 = n * (n - 1) / 2 * k * k;
  return [$`The first three terms, in ascending powers of x, of the expansion of \((1 + kx)^{n}\) are \(1 + ${c1}x + ${c2}x^2\), where k is a constant and n is a positive integer. // Find the values of n and k.`, [$`M1: \(nk = ${c1}\)`, $`M1: \(\frac{n(n - 1)}{2}k^2 = ${c2}\)`, $`M1: substitutes \(k = \frac{${c1}}{n}\): \(\frac{n - 1}{2n} = \frac{${c2}}{${c1 * c1}}\)`, $`A1: \(n = ${n}\)`, $`A1: \(k = ${k}\)`], [n, k], "n, then k"];
});
M("ma-p2-exp.0", "sum", r => {
  const B = pick(r, [2, 3]), e = B === 2 ? num(r, 3, 6, 1) : num(r, 2, 4, 1), N = B ** e, fs = []; for (let d = 1; d * d < N; d++) if (N % d === 0) fs.push([d, N / d]); const [d, D] = pick(r, fs), a = num(r, 1, 6, 1), x = D - a; if (x - (D - d - a) !== d) return null; const b = x - d; if (b <= 0 || x <= 0) return null;
  return [$`Solve \(\log_{${B}}(x + ${a}) + \log_{${B}}(x - ${b}) = ${e}\), \(x > ${b}\).`, [$`M1: \(\log_{${B}}[(x + ${a})(x - ${b})] = ${e}\)`, $`M1: \((x + ${a})(x - ${b}) = ${B}^${e} = ${N}\)`, $`A1: \(${pl([1, a - b, -a * b - N])} = 0\), so \(x = ${x}\) or \(x = ${b - a - x}\)`, $`A1: \(x = ${x}\) only, because \(x > ${b}\)`], x];
});
M("ma-p2-exp.0", "laws", r => {
  const a = num(r, 1, 4, 1), b = num(r, 1, 4, 1), c = num(r, 1, 3, 1), p = num(r, 2, 6, 1), q = nz(r, -4, 5), v = a * p + b * q - c;
  return [$`Given that \(\log_a x = ${p}\) and \(\log_a y = ${q}\), find the value of \(\log_a\left(\dfrac{x^{${a}}y^{${b}}}{a^{${c}}}\right)\).`, [$`M1: uses a law: \(\log_a x^{${a}} = ${a}\log_a x\)`, $`M1: \(${a}\log_a x + ${b}\log_a y - ${c}\log_a a\)`, $`A1: \(${a * p} ${pm(b * q)} - ${c} = ${v}\)`], v];
});
M("ma-p2-exp.1", "logs", r => {
  const a = pick(r, [2, 3, 5]), b = pick(r, [3, 5, 7, 11].filter(x => x !== a)), m = num(r, 1, 3, 1), c = nz(r, -3, 4), x = -c * Math.log(a) / (m * Math.log(a) - Math.log(b));
  return [$`Solve \(${a}^{${pl([m, c])}} = ${b}^x\), giving x to 3 significant figures.`, [$`M1: takes logs of both sides and uses the power law`, $`A1: \((${pl([m, c])})\ln ${a} = x\ln ${b}\)`, $`M1: collects terms: \(x = \dfrac{${-c}\ln ${a}}{${m === 1 ? "" : m}\ln ${a} - \ln ${b}}\)`, $`A1: \(x = ${f3(x)}\)`], x];
});
M("ma-p2-exp.1", "square", r => {
  const B = pick(r, [2, 3, 5]), p = num(r, 1, 8, 1), q = num(r, p + 1, 12, 1), d = p * q / (p + q), S = p + q; // 2log x - log(Sx - pq) = 0 scaled by B
  return [$`Solve \(2\log_{${B}} x = 1 + \log_{${B}}\left(${fr(S, B)}x - ${fr(p * q, B)}\right)\).`, [$`M1: \(\log_{${B}} x^2 - \log_{${B}}(\ldots) = 1\)`, $`M1: \(x^2 = ${B}\left(${fr(S, B)}x - ${fr(p * q, B)}\right)\)`, $`A1: \(x^2 - ${S}x + ${p * q} = 0\)`, $`A1: \(x = ${p}\) or \(x = ${q}\), and both make the logs valid`], p * S > p * q && q * S > p * q ? [p, q] : [p, q]];
});
M("ma-p2-exp.2", "exact", r => {
  const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [4, 3, 5], [12, 5, 13], [15, 8, 17]]), t = pick(r, [["obtuse", 1, -1, "sin", a], ["reflex, with \\(180° < \\theta < 270°\\)", -1, -1, "sin", -a], ["reflex, with \\(270° < \\theta < 360°\\)", -1, 1, "sin", -a]]);
  return [$`Given that \(\sin\theta = ${fr(t[4], c)}\) and that θ is ${t[0]}, find the exact values of \(\cos\theta\) and \(\tan\theta\).`, [$`M1: \(\cos^2\theta = 1 - ${fr(a * a, c * c)} = ${fr(b * b, c * c)}\)`, $`A1: \(\cos\theta = ${fr(t[2] * b, c)}\), with the correct sign for this quadrant`, $`A1: \(\tan\theta = \dfrac{\sin\theta}{\cos\theta} = ${fr(t[1] * t[2] * a, b)}\)`], [t[2] * b / c, t[1] * t[2] * a / b], "cos θ, then tan θ", 0.003];
});
M("ma-p2-exp.2", "prove", (r, s) => [
  [$`Prove that \((\sin\theta + \cos\theta)^2 + (\sin\theta - \cos\theta)^2 \equiv 2\).`, [$`M1: expands both squares`, $`A1: \(2\sin^2\theta + 2\cos^2\theta\), because the \(2\sin\theta\cos\theta\) terms cancel`, $`A1: uses \(\sin^2\theta + \cos^2\theta = 1\) to get 2`]],
  [$`Prove that \(\dfrac{\cos^2\theta}{1 - \sin\theta} \equiv 1 + \sin\theta\), \(\sin\theta \neq 1\).`, [$`M1: replaces \(\cos^2\theta\) with \(1 - \sin^2\theta\)`, $`M1: factorises: \((1 - \sin\theta)(1 + \sin\theta)\)`, $`A1: cancels \(1 - \sin\theta\) to get \(1 + \sin\theta\)`]],
  [$`Prove that \(\tan^2\theta - \sin^2\theta \equiv \tan^2\theta\sin^2\theta\).`, [$`M1: writes \(\tan^2\theta = \dfrac{\sin^2\theta}{\cos^2\theta}\)`, $`M1: LHS \(= \dfrac{\sin^2\theta(1 - \cos^2\theta)}{\cos^2\theta}\)`, $`A1: \(= \dfrac{\sin^2\theta}{\cos^2\theta} \times \sin^2\theta = \tan^2\theta\sin^2\theta\)`]]][s % 3], 3);
M("ma-p2-exp.3", "quad", r => {
  const a = num(r, 2, 5, 1), b = num(r, 1, a - 1, 1); if (gcd(a, b) > 1) return null; const s = pick(r, [1, -1]), cosv = s * b / a, x = Math.acos(cosv) / rad, c = pick(r, [1, -1]); // (a cos - s b)(cos - c) = 0
  const sols = c === 1 ? [0, x, 360 - x] : [x, 180, 360 - x];
  return [$`Solve \(${pl([a, -(s * b + a * c), s * b * c], "\\cos x").replace("\\cos x^{2}", "\\cos^2 x")} = 0\) for \(0 \leq x < 360°\), giving your answers to 1 decimal place where necessary.`, [$`M1: factorises: \((${pl([a, -s * b], "\\cos x")})(\cos x ${pm(-c)}) = 0\)`, $`A1: \(\cos x = ${fr(s * b, a)}\) or \(\cos x = ${c}\)`, $`A1: \(x = ${d1(x)}°\) and \(${d1(360 - x)}°\)`, $`A1: \(x = ${c === 1 ? 0 : 180}°\)`], sols, "all the values of x", 0.002];
});
M("ma-p2-exp.3", "multiple", r => {
  const k = num(r, 2, 3, 1), v = num(r, 0.2, 0.9, 0.05), a = Math.asin(v) / rad, xs = []; for (let t = 0; t < 180 * k; t += 360) for (const z of [a, 180 - a]) if (z + t < 180 * k) xs.push((z + t) / k); xs.sort((p, q) => p - q);
  return [$`Solve \(\sin ${k}x = ${v.toFixed(2)}\) for \(0 \leq x < 180°\), giving your answers to 1 decimal place.`, [$`B1: \(${k}x = ${d1(a)}°\)`, $`M1: uses \(180° - ${d1(a)}°\) and the interval \(0 \leq ${k}x < ${180 * k}°\)`, $`A1: \(x = ${xs.slice(0, 2).map(d1).join("°, ")}°\)`, xs.length > 2 ? $`A1: also \(x = ${xs.slice(2).map(d1).join("°, ")}°\)` : $`A1: and no others in the interval`], xs, "all the values of x", 0.003];
});
M("ma-p2-calc.0", "stationary", r => {
  const p = num(r, -4, 2, 1), q = num(r, p + 1, 5, 1), c = num(r, -5, 9, 1); if ((p + q) % 2 && false) return null; const f = (x) => 2 * x ** 3 - 3 * (p + q) * x * x + 6 * p * q * x + c;
  return [$`The curve C has equation \(y = ${pl([2, -3 * (p + q), 6 * p * q, c])}\). // (a) Find the coordinates of the stationary points of C. // (b) Use \(\dfrac{d^2y}{dx^2}\) to decide the nature of each.`, [$`M1: \(\dfrac{dy}{dx} = ${pl([6, -6 * (p + q), 6 * p * q])}\), set equal to 0`, $`A1: \(x = ${p}\) and \(x = ${q}\)`, $`A1: \((${p}, ${f(p)})\) and \((${q}, ${f(q)})\)`, $`M1: \(\dfrac{d^2y}{dx^2} = ${pl([12, -6 * (p + q)])}\)`, $`A1: ${minus(6 * (p - q))} at \(x = ${p}\), so a maximum; ${6 * (q - p)} at \(x = ${q}\), so a minimum`], [p, f(p), q, f(q)], "the four coordinates: maximum, then minimum"];
});
M("ma-p2-calc.1", "box", r => {
  const k = num(r, 3, 12, 1), A = 12 * k * k, s = 2 * k, V = (A * s - s ** 3) / 4; // open box, square base s: A = s² + 4sh
  return [$`An open box has a square base of side x cm and vertical sides. Its total surface area is ${A} cm². // (a) Show that its volume is \(V = ${A / 4}x - \frac{1}{4}x^3\). // (b) Find the value of x that makes V a maximum, and show that it is a maximum. // (c) Find the maximum volume.`, [$`M1: \(x^2 + 4xh = ${A}\), so \(h = \dfrac{${A} - x^2}{4x}\)`, $`A1: \(V = x^2h = ${A / 4}x - \frac{1}{4}x^3\)`, $`M1: \(\dfrac{dV}{dx} = ${A / 4} - \frac{3}{4}x^2 = 0\)`, $`A1: \(x = ${s}\); \(\dfrac{d^2V}{dx^2} = -\frac{3}{2}x < 0\), so it is a maximum`, $`A1: \(V = ${V}\) cm³`], [s, V], "x, then the maximum volume"];
});
M("ma-p2-calc.1", "can", r => {
  const V = num(r, 200, 900, 10), R = Math.cbrt(V / Math.PI), S = Math.PI * R * R + 2 * V / R;
  return [$`An open cylindrical can (a base but no lid) has radius r cm and volume ${V} cm³. // (a) Show that its surface area is \(S = \pi r^2 + \dfrac{${2 * V}}{r}\). // (b) Find the value of r that makes S a minimum, and the minimum value of S, to 3 significant figures.`, [$`M1: \(h = \dfrac{${V}}{\pi r^2}\)`, $`A1: \(S = \pi r^2 + 2\pi rh = \pi r^2 + \dfrac{${2 * V}}{r}\)`, $`M1: \(\dfrac{dS}{dr} = 2\pi r - \dfrac{${2 * V}}{r^2} = 0\), so \(r^3 = \dfrac{${V}}{\pi}\)`, $`A1: \(r = ${f3(R)}\)`, $`A1: \(S = ${f3(S)}\)`], [R, S], "r, then S"];
});
M("ma-p2-calc.2", "area", r => {
  const p = num(r, 0, 2, 1), q = num(r, p + 1, 6, 1), m = num(r, 1, 4, 1), b = m + p + q, c = -p * q, w = q - p;
  return [$`The curve \(y = ${b}x - x^2\) and the line \(y = ${pl([m, p * q])}\) enclose a finite region R. // (a) Find the x-coordinates of the points where they meet. // (b) Find the exact area of R.`, [$`M1: \(${b}x - x^2 = ${pl([m, p * q])}\), so \(${pl([1, -(p + q), p * q])} = 0\)`, $`A1: \(x = ${p}\) and \(x = ${q}\)`, $`M1: \(\displaystyle\int_{${p}}^{${q}}\left(-x^2 + ${p + q}x ${c ? pm(c) : ""}\right)dx\)`, $`A1: \(\left[-\frac{x^3}{3} + ${fr(p + q, 2)}x^2 ${c ? pm(c) + "x" : ""}\right]\) with the limits used`, $`A1: \(${fr(w ** 3, 6)}\)`], [p, q, w ** 3 / 6], "the two x-values, then the area"];
});
M("ma-p2-calc.2", "definite", r => {
  const a = num(r, 1, 4, 1), b = num(r, 1, 9, 1), k = num(r, 2, 4, 1), v = a * (k ** 3 - 1) + b * (1 - 1 / k);
  return [$`Find the exact value of \(\displaystyle\int_1^{${k}}\left(${3 * a}x^2 + \frac{${b}}{x^2}\right)dx\).`, [$`M1: raises a power by 1`, $`A1: \(\left[${a === 1 ? "" : a}x^3 - \frac{${b}}{x}\right]_1^{${k}}\)`, $`M1: substitutes both limits and subtracts`, $`A1: \(${fr(a * (k ** 3 - 1) * k + b * (k - 1), k)}\)`], v];
});
M("ma-p2-calc.3", "trap", r => {
  const [tx, f, lo, hi] = pick(r, [["\\sqrt{1 + 2^x}", x => Math.sqrt(1 + 2 ** x), 0, 2], ["\\dfrac{6}{1 + x^2}", x => 6 / (1 + x * x), 0, 2], ["\\log_{10}(x^2 + 1)", x => Math.log10(x * x + 1), 1, 3], ["\\sqrt{x^3 + 2}", x => Math.sqrt(x ** 3 + 2), 1, 3], ["3^{0.5x}", x => 3 ** (0.5 * x), 0, 4], ["\\dfrac{10}{\\sqrt{x + 1}}", x => 10 / Math.sqrt(x + 1), 0, 4]]), n = pick(r, [4, 5]), h = (hi - lo) / n, y = Array.from({ length: n + 1 }, (_, i) => f(lo + i * h)), A = h / 2 * (y[0] + y[n] + 2 * y.slice(1, n).reduce((a, b) => a + b));
  return [$`Use the trapezium rule with ${n} strips of equal width to estimate \(\displaystyle\int_{${lo}}^{${hi}}${tx}\,dx\), giving your answer to 3 significant figures.`, [$`B1: strip width \(h = ${f0(h)}\)`, $`M1: y-values ${y.map(v => v.toFixed(4)).join(", ")}`, $`M1: \(\frac{${f0(h)}}{2}[y_0 + y_{${n}} + 2(y_1 + \ldots + y_{${n - 1}})]\)`, $`A1: ${f3(A)}`], A];
});
M("ma-p2-calc.3", "better", (r, s) => [
  [$`The trapezium rule is used to estimate the area under a curve that bends downwards (like the top of a hill). // (a) State whether the estimate is too large or too small, with a reason. // (b) State how to make it more accurate.`, [$`B1: too small`, $`B1: the top of each trapezium is a chord, which lies below the curve`, $`B1: use more strips (a smaller width)`]],
  [$`The trapezium rule gives \(\displaystyle\int_1^3 f(x)\,dx \approx 4.6\). // Use this to estimate (a) \(\displaystyle\int_1^3 5f(x)\,dx\) and (b) \(\displaystyle\int_1^3 (f(x) + 3)\,dx\).`, [$`B1: \(5 \times 4.6 = 23\)`, $`M1: adds the area of a rectangle, \(3 \times 2 = 6\)`, $`A1: 10.6`], [23, 10.6], "(a), then (b)"]][s % 2], 2);

/* ---------- P3 ---------- */
M("ma-p3-fun.0", "divide", r => {
  const A = num(r, 1, 5, 1), B = nz(r, -6, 6), C = nz(r, -7, 7), d = nz(r, -4, 4), c = [A, B + A * d, B * d + C];
  return [$`\(\dfrac{${pl(c)}}{${pl([1, d])}} \equiv Ax + B + \dfrac{C}{${pl([1, d])}}\) // Find the values of the constants A, B and C.`, [$`M1: divides, or writes \(${pl(c)} \equiv (Ax + B)(${pl([1, d])}) + C\)`, $`A1: \(A = ${A}\)`, $`A1: \(B = ${B}\)`, $`A1: \(C = ${C}\), for example by using \(x = ${-d}\)`], [A, B, C], "A, B, C"];
});
M("ma-p3-fun.0", "simplify", r => {
  const a = num(r, 2, 6, 1), b = nz(r, -7, 7), k = num(r, 2, 4, 1); if (Math.abs(b) === a) return null;
  return [$`(a) Simplify fully \(\dfrac{${pl([k, 0, -k * a * a])}}{${pl([1, a + b, a * b])}}\). // (b) Find its value when \(x = ${a + 1 === -b ? a + 2 : a + 1}\).`, [$`M1: top \(= ${k}(x - ${a})(x + ${a})\)`, $`M1: bottom \(= (x + ${a})(${pl([1, b])})\)`, $`A1: \(\dfrac{${k}(x - ${a})}{${pl([1, b])}}\)`, $`A1: \(${a + 1 === -b ? fr(2 * k, a + 2 + b) : fr(k, a + 1 + b)}\)`], a + 1 === -b ? 2 * k / (a + 2 + b) : k / (a + 1 + b), "the value in (b)"];
});
M("ma-p3-fun.1", "inverse", r => {
  const a = num(r, 2, 6, 1), b = nz(r, -7, 7), c = num(r, 1, 5, 1), y = a + nz(r, 1, 4), v = (b + c * y) / (y - a); if (a * c + b === 0) return null;
  return [$`\(f(x) = \dfrac{${pl([a, b])}}{${pl([1, -c])}}\), \(x \in \mathbb{R}\), \(x \neq ${c}\). // (a) Find \(f^{-1}(x)\). // (b) Find \(f^{-1}(${y})\). // (c) State the value that f(x) can never take.`, [$`M1: \(y(x - ${c}) = ${pl([a, b])}\)`, $`M1: collects x: \(x(y - ${a}) = ${pl([c, b], "y")}\)`, $`A1: \(f^{-1}(x) = \dfrac{${pl([c, b])}}{x - ${a}}\), \(x \neq ${a}\)`, $`A1: \(${fr(b + c * y, y - a)}\)`, $`B1: ${a}`], [v, a], "(b), then (c)"];
});
M("ma-p3-fun.1", "compose", r => {
  const a = num(r, 2, 4, 1), b = nz(r, -5, 5), p = num(r, 1, 5, 1), c = nz(r, -3, 4), v = (a * c + b) ** 2 + p, w = a * (c * c + p) + b;
  return [$`\(f(x) = x^2 + ${p}\) and \(g(x) = ${pl([a, b])}\), for all real x. // (a) State the range of f. // (b) Find \(fg(${c})\). // (c) Find \(gf(${c})\).`, [$`B1: \(f(x) \geq ${p}\)`, $`M1: works out \(g(${c}) = ${a * c + b}\) first`, $`A1: \(fg(${c}) = ${v}\)`, $`B1: \(gf(${c}) = g(${c * c + p}) = ${w}\)`], [v, w], "fg, then gf"];
});
M("ma-p3-fun.2", "mod", r => {
  const a = num(r, 2, 5, 1), b = num(r, 1, 9, 1), c = num(r, 1, 9, 1), x1 = (b + c) / (a - 1), x2 = (b - c) / (a + 1); if (gcd(a, b) > 1) return null;
  return [$`(a) Solve \(|${a}x - ${b}| = x + ${c}\). // (b) Hence find the set of values of x for which \(|${a}x - ${b}| < x + ${c}\).`, [$`M1: \(${a}x - ${b} = x + ${c}\)`, $`A1: \(x = ${fr(b + c, a - 1)}\)`, $`M1: \(-(${a}x - ${b}) = x + ${c}\)`, $`A1: \(x = ${fr(b - c, a + 1)}\)`, $`A1: \(${fr(b - c, a + 1)} < x < ${fr(b + c, a - 1)}\), where the V-shaped graph is below the line`], [x1, x2], "the two values in (a)", 0.003];
});
M("ma-p3-fun.3", "combo", r => {
  const a = 2 * nz(r, -4, 4), b = nz(r, -6, 7), k = num(r, 2, 4, 1), c = nz(r, -5, 5), d = num(r, 1, 5, 1);
  return [$`The curve \(y = f(x)\) has a maximum point at \(P(${a}, ${b})\). // Find the coordinates of the image of P on // (a) \(y = ${k}f(x ${pm(d)}) ${pm(c)}\) // (b) \(y = -f(2x)\). // (c) State whether the image in (b) is a maximum or a minimum.`, [$`M1: (a) x-coordinate \(${a} - ${d} = ${a - d}\)`, $`A1: \((${a - d}, ${k * b + c})\)`, $`B1: (b) \((${a / 2}, ${-b})\)`, $`B1: a minimum, because the curve is reflected in the x-axis`], [a - d, k * b + c, a / 2, -b], "the four coordinates, in order"];
});
M("ma-p3-fun.3", "modgraph", r => {
  const a = num(r, 1, 6, 1), b = num(r, 2, 9, 1), k = num(r, 2, 4, 1);
  return [$`\(f(x) = ${k}|x - ${a}| - ${b}\), \(x \in \mathbb{R}\). // (a) State the coordinates of the vertex of \(y = f(x)\). // (b) State the range of f. // (c) Find the x-coordinates of the points where \(y = f(x)\) meets the x-axis.`, [$`B1: \((${a}, ${-b})\)`, $`B1: \(f(x) \geq ${-b}\)`, $`M1: \(|x - ${a}| = ${fr(b, k)}\)`, $`A1: \(x = ${fr(a * k + b, k)}\) and \(x = ${fr(a * k - b, k)}\)`], [a + b / k, a - b / k], "the x-values in (c)", 0.003];
});
M("ma-p3-trig.0", "sec", r => {
  const [n, f] = pick(r, [["sec", "cos"], ["\\operatorname{cosec}", "sin"]]), v = num(r, 1.2, 5, 0.1), c = 1 / v, a = (f === "cos" ? Math.acos(c) : Math.asin(c)) / rad, xs = f === "cos" ? [a, 360 - a] : [a, 180 - a];
  return [$`Solve \(${n === "sec" ? "\\sec" : n} x = ${v.toFixed(1)}\) for \(0 \leq x < 360°\), giving your answers to 1 decimal place.`, [$`M1: \(\\${f} x = \frac{1}{${v.toFixed(1)}}\)`.replace("\\\\", "\\"), $`A1: \(x = ${d1(xs[0])}°\)`, $`A1: \(x = ${d1(xs[1])}°\)`], xs, "both values", 0.002];
});
M("ma-p3-trig.0", "arc", (r, s) => {
  const as = [["\\arcsin\\left(\\frac{1}{2}\\right)", 2], ["\\arcsin\\left(-\\frac{\\sqrt{3}}{2}\\right)", -4], ["\\arccos\\left(-\\frac{1}{2}\\right)", 8], ["\\arccos\\left(\\frac{\\sqrt{3}}{2}\\right)", 2], ["\\arctan(-1)", -3], ["\\arctan\\sqrt{3}", 4], ["\\arccos\\left(-\\frac{1}{\\sqrt{2}}\\right)", 9], ["\\arcsin\\left(\\frac{1}{\\sqrt{2}}\\right)", 3]], A = pick(r, as), B = pick(r, as.filter(x => x !== A)), t = A[1] + B[1];
  const p = (n) => n === 0 ? "0" : n % 12 === 0 ? `${n / 12 === 1 ? "" : n / 12 === -1 ? "-" : n / 12}\\pi` : (() => { const g = gcd(n, 12), a = Math.abs(n / g); return `${n < 0 ? "-" : ""}\\frac{${a === 1 ? "" : a}\\pi}{${12 / g}}`; })();
  return [$`Find the exact value of \(${A[0]} + ${B[0]}\), in radians.`, [$`B1: \(${A[0]} = ${p(A[1])}\)`, $`B1: \(${B[0]} = ${p(B[1])}\), in the range of principal values`, $`B1: \(${p(t)}\)`], t * Math.PI / 12, "in terms of pi, e.g. 5pi/6", 0.002];
});
M("ma-p3-trig.1", "tan", r => {
  const a = num(r, 1, 5, 1), b = num(r, 1, 5, 1); if (a === b) return null; const c = b - a, d = 1 - a * b; // tan² + (b−a)tan − ab = 0 => sec² + (b−a)tan − (ab+1) = 0
  const x = Math.atan(a) / rad, y = 180 - Math.atan(b) / rad, xs = [x, y, x + 180, y + 180];
  return [$`Solve \(\sec^2 x ${pm(c).replace(/ 1$/, " ")}\tan x = ${a * b + 1}\) for \(0 \leq x < 360°\), giving your answers to 1 decimal place.`, [$`M1: uses \(\sec^2 x = 1 + \tan^2 x\)`, $`A1: \(\tan^2 x ${pm(c).replace(/ 1$/, " ")}\tan x - ${a * b} = 0\)`, $`M1: \((\tan x - ${a})(\tan x + ${b}) = 0\)`, $`A1: \(x = ${d1(x)}°, ${d1(x + 180)}°\)`, $`A1: \(x = ${d1(y)}°, ${d1(y + 180)}°\)`], xs, "all four values", 0.002];
});
M("ma-p3-trig.2", "compound", r => {
  const S = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [4, 3, 5], [12, 5, 13], [15, 8, 17], [7, 24, 25]], A = pick(r, S), B = pick(r, S.filter(x => x[2] !== A[2])), m = r() < 0.5, n = m ? A[0] * B[1] + A[1] * B[0] : A[1] * B[1] + A[0] * B[0], d = A[2] * B[2];
  return [$`A and B are acute angles with \(\sin A = ${fr(A[0], A[2])}\) and \(\cos B = ${fr(B[1], B[2])}\). // Find the exact value of \(${m ? "\\sin(A + B)" : "\\cos(A - B)"}\).`, [$`B1: \(\cos A = ${fr(A[1], A[2])}\) and \(\sin B = ${fr(B[0], B[2])}\)`, $`M1: \(${m ? "\\sin A\\cos B + \\cos A\\sin B" : "\\cos A\\cos B + \\sin A\\sin B"}\)`, $`A1: \(${fr(n, d)}\)`], n / d, "an exact fraction", 0.001];
});
M("ma-p3-trig.2", "double", r => {
  const a = num(r, 2, 5, 1), b = num(r, 1, a - 1, 1); if (gcd(a, b) > 1) return null; // a sin2x = 2b sin x → sin x (a cos x − b) = 0
  const x = Math.acos(b / a) / rad;
  return [$`Solve \(${a === 1 ? "" : a}\sin 2x = ${2 * b}\sin x\) for \(0 \leq x < 360°\), giving your answers to 1 decimal place where necessary.`, [$`M1: uses \(\sin 2x = 2\sin x\cos x\)`, $`M1: \(2\sin x(${a}\cos x - ${b}) = 0\), without dividing by \(\sin x\)`, $`A1: \(\sin x = 0\), so \(x = 0°\) and \(180°\)`, $`A1: \(\cos x = ${fr(b, a)}\), so \(x = ${d1(x)}°\) and \(${d1(360 - x)}°\)`], [0, x, 180, 360 - x], "all four values", 0.002];
});
M("ma-p3-trig.3", "rform", r => {
  const [a, b] = pick(r, [[3, 4], [5, 12], [8, 15], [4, 3], [12, 5], [2, 1], [1, 3], [5, 2], [7, 24]]), R = Math.hypot(a, b), al = Math.atan2(b, a), c = num(r, 1, Math.floor(R), 1); if (c >= R) return null; const t = Math.acos(c / R), xs = [al + t, al - t + (al - t < 0 ? 2 * Math.PI : 0)].sort((p, q) => p - q);
  return [$`\(${a === 1 ? "" : a}\cos\theta + ${b === 1 ? "" : b}\sin\theta \equiv R\cos(\theta - \alpha)\), where \(R > 0\) and \(0 < \alpha < \frac{\pi}{2}\). // (a) Find the exact value of R, and α to 4 decimal places. // (b) Hence solve \(${a === 1 ? "" : a}\cos\theta + ${b === 1 ? "" : b}\sin\theta = ${c}\) for \(0 \leq \theta < 2\pi\), to 3 significant figures.`, [$`B1: \(R = \sqrt{${a}^2 + ${b}^2} = ${rt(a * a + b * b)}\)`, $`M1: \(\tan\alpha = \frac{${b}}{${a}}\)`, $`A1: \(\alpha = ${al.toFixed(4)}\)`, $`M1: \(\cos(\theta - ${al.toFixed(4)}) = \frac{${c}}{${rt(a * a + b * b)}}\), giving \(\pm ${t.toFixed(4)}\)`, $`A1: \(\theta = ${f3(xs[0])}\) and \(\theta = ${f3(xs[1])}\)`], xs, "the two values of θ"];
});
M("ma-p3-trig.3", "maximum", r => {
  const [a, b, R] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [4, 3, 5], [7, 24, 25]]), c = R + num(r, 1, 9, 1), al = Math.atan2(b, a);
  return [$`The height of the water in a harbour is modelled by \(H = ${c} + ${a}\cos\left(\frac{\pi t}{6}\right) + ${b}\sin\left(\frac{\pi t}{6}\right)\) metres, t hours after midnight. // (a) Write the model as \(H = ${c} + R\cos\left(\frac{\pi t}{6} - \alpha\right)\). // (b) Find the greatest and least heights. // (c) Find the first time after midnight when the height is greatest, as a number of hours.`, [$`B1: \(R = ${R}\)`, $`B1: \(\alpha = \arctan\frac{${b}}{${a}} = ${f3(al)}\)`, $`B1: greatest ${c + R} m and least ${c - R} m`, $`M1: greatest when \(\frac{\pi t}{6} = ${f3(al)}\)`, $`A1: \(t = ${f3(al * 6 / Math.PI)}\) hours`], [c + R, c - R, al * 6 / Math.PI], "greatest, least, time"];
});
M("ma-p3-exp.0", "quad", r => {
  const a = num(r, 2, 5, 1), b = num(r, a + 1, 9, 1);
  return [$`Solve \(e^x + ${a * b}e^{-x} = ${a + b}\), giving exact answers.`, [$`M1: multiplies by \(e^x\): \(e^{2x} - ${a + b}e^x + ${a * b} = 0\)`, $`M1: \((e^x - ${a})(e^x - ${b}) = 0\)`, $`A1: \(x = \ln ${a}\)`, $`A1: \(x = \ln ${b}\)`], [Math.log(a), Math.log(b)], "both values, e.g. ln 2 or a decimal", 0.003];
});
M("ma-p3-exp.0", "ln", r => {
  const a = num(r, 2, 6, 1), b = num(r, 1, 9, 1), k = num(r, 1, 3, 1), x = (Math.exp(k) + b) / a;
  return [$`(a) Solve \(\ln(${a}x - ${b}) = ${k}\), giving x in exact form. // (b) State the equation of the vertical asymptote of the curve \(y = \ln(${a}x - ${b})\).`, [$`M1: \(${a}x - ${b} = e${k === 1 ? "" : `^{${k}}`}\)`, $`A1: \(x = \dfrac{e${k === 1 ? "" : `^{${k}}`} + ${b}}{${a}}\), which is about ${f3(x)}`, $`B1: \(x = ${fr(b, a)}\)`], x, "x in (a), exact or as a decimal"];
});
M("ma-p3-exp.1", "power", r => {
  const n = num(r, 0.5, 3, 0.1), c = num(r, 0.1, 1.5, 0.1), x = num(r, 2, 9, 1), a = 10 ** c;
  return [$`The variables x and y are linked by \(y = ax^n\). The graph of \(\log_{10} y\) against \(\log_{10} x\) is a straight line with gradient ${n.toFixed(1)} that meets the vertical axis at ${c.toFixed(1)}. // (a) Find the values of a and n, to 3 significant figures where necessary. // (b) Estimate y when \(x = ${x}\).`, [$`M1: \(\log_{10} y = \log_{10} a + n\log_{10} x\)`, $`A1: \(n = ${n.toFixed(1)}\)`, $`A1: \(a = 10^{${c.toFixed(1)}} = ${f3(a)}\)`, $`A1: \(y = ${f3(a)} \times ${x}^{${n.toFixed(1)}} = ${f3(a * x ** n)}\)`], [n, a, a * x ** n], "n, a, then y", 0.01];
});
M("ma-p3-exp.1", "expon", r => {
  const k = num(r, 1, 3, 0.1), t = 10 * num(r, 1, 4, 1), y2 = k + num(r, 0.3, 1.2, 0.1), m = (y2 - k) / t, K = 10 ** k, b = 10 ** m;
  return [$`The number of bacteria in a dish is modelled by \(N = kb^t\), where t is the time in hours. The graph of \(\log_{10} N\) against t is a straight line through \((0, ${k.toFixed(1)})\) and \((${t}, ${y2.toFixed(1)})\). // (a) Find k and b, to 3 significant figures. // (b) Explain what k and b mean in the model.`, [$`M1: \(\log_{10} N = \log_{10} k + t\log_{10} b\)`, $`A1: \(k = 10^{${k.toFixed(1)}} = ${f3(K)}\)`, $`M1: gradient \(= \frac{${(y2 - k).toFixed(1)}}{${t}} = \log_{10} b\)`, $`A1: \(b = ${f3(b)}\)`, $`B1: k is the number at the start, and the number is multiplied by b each hour`], [K, b], "k, then b"];
});
M("ma-p3-calc.0", "mix", r => {
  const a = num(r, 1, 6, 1), k = num(r, 2, 4, 1), b = num(r, 1, 6, 1), c = num(r, 2, 5, 1), x = num(r, 0.5, 1.5, 0.5), v = a * k * Math.exp(k * x) * 1 + b / x - c * 2 * Math.sin(2 * x);
  return [$`\(f(x) = ${a === 1 ? "" : a}e^{${k}x} + ${b === 1 ? "" : b}\ln 3x + ${c}\cos 2x\), \(x > 0\), with x in radians. // (a) Find \(f'(x)\). // (b) Find \(f'(${x})\) to 3 significant figures.`, [$`B1: \(${a * k}e^{${k}x}\)`, $`B1: \(+ \dfrac{${b}}{x}\)`, $`B1: \(- ${2 * c}\sin 2x\)`, $`A1: ${f3(v)}`], v, "the value in (b)"];
});
M("ma-p3-calc.0", "tangent", r => {
  const k = num(r, 2, 5, 1), c = nz(r, -4, 5), a = num(r, 2, 6, 1);
  return [$`The curve C has equation \(y = ${a}e^{${k}x} ${pm(c)}\). // (a) Find an equation of the tangent to C at the point where it crosses the y-axis. // (b) Find the x-coordinate of the point where this tangent meets the x-axis.`, [$`B1: crosses at \((0, ${a + c})\)`, $`M1: \(\dfrac{dy}{dx} = ${a * k}e^{${k}x}\), which is ${a * k} at \(x = 0\)`, $`A1: \(y = ${pl([a * k, a + c])}\)`, $`A1: \(x = ${fr(-(a + c), a * k)}\)`], [a * k, -(a + c) / (a * k)], "the gradient, then the x-coordinate", 0.003];
});
M("ma-p3-calc.1", "product", r => {
  const k = nz(r, -3, 3), n = num(r, 2, 4, 1);
  return [$`The curve C has equation \(y = x^${n}e^{${k === 1 ? "" : k === -1 ? "-" : k}x}\). // (a) Show that \(\dfrac{dy}{dx} = x^{${n - 1}}e^{${k === 1 ? "" : k === -1 ? "-" : k}x}(${pl([k, n])})\). // (b) Find the x-coordinates of the stationary points of C.`, [$`M1: product rule: \(u = x^${n}\), \(v = e^{${k}x}\)`, $`A1: \(${n}x^{${n - 1}}e^{${k}x} ${pm(k)}x^${n}e^{${k}x}\), then takes out \(x^{${n - 1}}e^{${k}x}\)`, $`M1: \(e^{${k}x} \neq 0\), so \(x^{${n - 1}} = 0\) or \(${pl([k, n])} = 0\)`, $`A1: \(x = 0\) and \(x = ${fr(-n, k)}\)`], [0, -n / k], "both values of x", 0.003];
});
M("ma-p3-calc.1", "quotient", r => {
  const a = num(r, 1, 5, 1), b = num(r, 1, 5, 1), x = num(r, 0, 3, 1), t = num(r, 3, 5, 1), D = x * x + b, v = (a * D - 2 * x * a * x) / D ** 2, p = num(r, 1, 3, 1), c = 1 - 2 * p + 0, u = 2 * 1 + 1, w = t * 2 * (2 * p - 1) ** (t - 1);
  return [$`(a) Differentiate \(y = \dfrac{${a === 1 ? "" : a}x}{x^2 + ${b}}\), and find the gradient at \(x = ${x}\). // (b) Differentiate \(y = (2x - 1)^${t}\), and find the gradient at \(x = ${p}\).`, [$`M1: quotient rule: \(\dfrac{${a}(x^2 + ${b}) - 2x(${a === 1 ? "" : a}x)}{(x^2 + ${b})^2}\)`, $`A1: \(\dfrac{${a * b} - ${a === 1 ? "" : a}x^2}{(x^2 + ${b})^2}\)`, $`A1: \(${fr(a * D - 2 * a * x * x, D * D)}\)`, $`M1: chain rule: \(${2 * t}(2x - 1)^{${t - 1}}\)`, $`A1: ${w}`], [v, w], "(a), then (b)", 0.003];
});
M("ma-p3-calc.2", "decay", r => {
  const A = 10 * num(r, 4, 30, 1), k = num(r, 0.02, 0.2, 0.01), f = pick(r, [2, 4, 5, 10]), t = Math.log(f) / k, R = -k * A / f;
  return [$`The mass of a radioactive substance, m grams, after t years is modelled by \(m = ${A}e^{-${k.toFixed(2)}t}\). // (a) Find the time taken for the mass to fall to ${f0(A / f)} g. // (b) Find the rate at which the mass is changing at that time.`, [$`M1: \(e^{-${k.toFixed(2)}t} = ${fr(1, f)}\)`, $`A1: \(t = \dfrac{\ln ${f}}{${k.toFixed(2)}} = ${f3(t)}\) years`, $`M1: \(\dfrac{dm}{dt} = -${f0(k * A)}e^{-${k.toFixed(2)}t}\)`, $`A1: ${f3(R)} g per year, so the mass is falling`], [t, R], "time, then rate (negative for falling)", 0.008];
});
M("ma-p3-calc.2", "flip", r => {
  const a = num(r, 1, 4, 1), b = nz(r, -5, 6), y = num(r, 1, 3, 1), x = y ** 3 * a + b * y, d = 3 * a * y * y + b; if (!d) return null;
  return [$`A curve has equation \(x = ${pl([a, 0, b, 0], "y")}\). // (a) Find \(\dfrac{dx}{dy}\). // (b) Find the gradient of the curve at the point \((${x}, ${y})\).`, [$`B1: \(\dfrac{dx}{dy} = ${pl([3 * a, 0, b], "y")}\)`, $`M1: \(\dfrac{dy}{dx} = 1 \div \dfrac{dx}{dy}\)`, $`A1: \(${fr(1, d)}\)`], 1 / d, "an exact fraction"];
});
M("ma-p3-calc.3", "definite", r => {
  const k = num(r, 2, 4, 1), a = num(r, 2, 9, 1), L = num(r, 2, 5, 1), v = a / k * (L ** k - 1) * 1, w = num(r, 2, 5, 1);
  return [$`Find the exact value of (a) \(\displaystyle\int_0^{\ln ${L}} ${a}e^{${k}x}\,dx\) and (b) \(\displaystyle\int_0^{\pi/6} ${w}\cos 3x\,dx\).`, [$`M1: \(\left[${fr(a, k)}e^{${k}x}\right]\)`, $`A1: \(${fr(a, k)}(${L ** k} - 1) = ${fr(a * (L ** k - 1), k)}\)`, $`M1: \(\left[${fr(w, 3)}\sin 3x\right]\)`, $`A1: \(${fr(w, 3)}\)`], [v, w / 3], "(a), then (b)"];
});
M("ma-p3-calc.3", "log", r => {
  const a = num(r, 2, 5, 1), b = num(r, 1, 7, 1), p = num(r, 0, 2, 1), q = num(r, p + 1, 5, 1), c = num(r, 1, 6, 1), v = c / a * Math.log((a * q + b) / (a * p + b));
  return [$`Find the exact value of \(\displaystyle\int_{${p}}^{${q}} \frac{${c}}{${a}x + ${b}}\,dx\), as a single logarithm.`, [$`M1: \(k\ln(${a}x + ${b})\)`, $`A1: \(\left[${fr(c, a) === "1" ? "" : fr(c, a)}\ln(${a}x + ${b})\right]\)`, $`A1: \(${fr(c, a) === "1" ? "" : fr(c, a)}\ln ${fr(a * q + b, a * p + b).startsWith("\\") ? `\\left(${fr(a * q + b, a * p + b)}\\right)` : fr(a * q + b, a * p + b)}\), about ${f3(v)}`], v, "exact, or as a decimal"];
});
M("ma-p3-calc.4", "recog", r => {
  const a = num(r, 1, 4, 1), n = num(r, 2, 4, 1), q = num(r, 1, 2, 1), k = num(r, 1, 3, 1), N = k * ((q * q + a) ** (n + 1) - a ** (n + 1)), D = n + 1;
  return [$`Find the exact value of \(\displaystyle\int_0^{${q}} ${2 * k}x(x^2 + ${a})^${n}\,dx\).`, [$`M1: recognises \(k(x^2 + ${a})^{${n + 1}}\), because the derivative of \(x^2 + ${a}\) is \(2x\)`, $`A1: \(\left[${fr(k, n + 1)}(x^2 + ${a})^{${n + 1}}\right]\)`, $`A1: \(${fr(N, D)}\)`], N / D];
});
M("ma-p3-calc.4", "trig", (r, s) => {
  const c = num(r, 2, 9, 1);
  return [[$`Find the exact value of \(\displaystyle\int_0^{\pi/2} ${c}\sin^2 x\,dx\).`, [$`M1: uses \(\sin^2 x = \frac{1}{2}(1 - \cos 2x)\)`, $`A1: \(${fr(c, 2)}\left[x - \frac{1}{2}\sin 2x\right]\)`, $`A1: \(\frac{${c}\pi}{4}\)`.replace("\\frac{4\\pi}{4}", "\\pi").replace("\\frac{8\\pi}{4}", "2\\pi").replace("\\frac{2\\pi}{4}", "\\frac{\\pi}{2}").replace("\\frac{6\\pi}{4}", "\\frac{3\\pi}{2}")], c * Math.PI / 4, "in terms of pi, or a decimal"],
    [$`Find the exact value of \(\displaystyle\int_0^{\pi/4} ${c}\cos^2 x\,dx\).`, [$`M1: uses \(\cos^2 x = \frac{1}{2}(1 + \cos 2x)\)`, $`A1: \(${fr(c, 2)}\left[x + \frac{1}{2}\sin 2x\right]\)`, $`A1: \(${fr(c, 8)}\pi + ${fr(c, 4)}\)`], c * (Math.PI / 8 + 0.25), "exact, or a decimal"],
    [$`Find the exact value of \(\displaystyle\int_0^{\pi/3} ${c}\tan^2 x\,dx\).`, [$`M1: uses \(\tan^2 x = \sec^2 x - 1\)`, $`A1: \(${c}\left[\tan x - x\right]\)`, $`A1: \(${c}\sqrt{3} - ${fr(c, 3) === "1" ? "" : fr(c, 3)}\pi\)`], c * (Math.sqrt(3) - Math.PI / 3), "exact, or a decimal"]][s % 3];
});
M("ma-p3-calc.5", "iterate", r => {
  const a = num(r, 2, 6, 1), b = num(r, 5, 30, 1), f = (x) => x ** 3 + a * x - b; let lo = 0; while (f(lo + 1) < 0) lo++; const x0 = lo + 0.5, G = (x) => Math.cbrt(b - a * x), x1 = G(x0), x2 = G(x1), x3 = G(x2); if (f(lo) === 0 || f(lo + 1) === 0 || a / (3 * lo * lo || 0.1) > 0.9) return null;
  return [$`\(f(x) = x^3 + ${a}x - ${b}\) // (a) Show that the equation \(f(x) = 0\) has a root between ${lo} and ${lo + 1}. // (b) Show that the equation can be written as \(x = \sqrt[3]{${b} - ${a}x}\). // (c) Use \(x_{n+1} = \sqrt[3]{${b} - ${a}x_n}\) with \(x_0 = ${x0}\) to find \(x_1\), \(x_2\) and \(x_3\), to 4 decimal places.`, [$`M1: \(f(${lo}) = ${f(lo)}\) and \(f(${lo + 1}) = ${f(lo + 1)}\)`, $`A1: there is a change of sign and f is continuous, so there is a root between them`, $`B1: \(x^3 = ${b} - ${a}x\), then takes the cube root`, $`M1: \(x_1 = ${x1.toFixed(4)}\)`, $`A1: \(x_2 = ${x2.toFixed(4)}\) and \(x_3 = ${x3.toFixed(4)}\)`], [x1, x2, x3], "x₁, x₂, x₃", 0.0004];
});

/* ---------- P4 ---------- */
M("ma-p4-alg.0", "contra", (r, s) => [
  [$`Prove by contradiction that \(\sqrt{3}\) is irrational. You may use the fact that if \(n^2\) is a multiple of 3, then n is a multiple of 3.`, [$`B1: assumes \(\sqrt{3} = \frac{a}{b}\), where a and b are integers with no common factor`, $`M1: \(a^2 = 3b^2\), so a is a multiple of 3; writes \(a = 3c\)`, $`A1: \(9c^2 = 3b^2\), so \(b^2 = 3c^2\) and b is a multiple of 3`, $`A1: a and b share the factor 3, which is a contradiction, so \(\sqrt{3}\) is irrational`]],
  [$`Prove by contradiction that there are infinitely many prime numbers.`, [$`B1: assumes there is a finite list of all the primes, \(p_1, p_2, \ldots, p_n\)`, $`M1: considers \(N = p_1p_2\ldots p_n + 1\)`, $`A1: N leaves a remainder of 1 when divided by any prime in the list`, $`A1: so N is prime, or has a prime factor that isn't in the list: a contradiction`]],
  [$`Prove by contradiction that there is no greatest even integer.`, [$`B1: assumes there is a greatest even integer, N`, $`M1: considers \(N + 2\)`, $`A1: \(N + 2\) is even and greater than N, which is a contradiction`]],
  [$`x is a rational number, and y is an irrational number. Prove by contradiction that \(x + y\) is irrational.`, [$`B1: assumes that \(x + y\) is rational`, $`M1: writes \(x = \frac{a}{b}\) and \(x + y = \frac{c}{d}\), where a, b, c and d are integers`, $`A1: \(y = \frac{c}{d} - \frac{a}{b} = \frac{bc - ad}{bd}\), which is rational`, $`A1: this contradicts the fact that y is irrational, so \(x + y\) is irrational`]],
  [$`Prove by contradiction that if \(n^3\) is odd, where n is an integer, then n is odd.`, [$`B1: assumes that \(n^3\) is odd and n is even`, $`M1: \(n = 2k\), so \(n^3 = 8k^3 = 2(4k^3)\)`, $`A1: this is even, which contradicts the assumption, so n is odd`]]][s % 5], 5);
M("ma-p4-alg.1", "linear", r => {
  const a = nz(r, -5, 5), b = nz(r, -5, 5), A = nz(r, -6, 6), B = nz(r, -6, 6); if (a === b) return null;
  return [$`Express \(\dfrac{${pl([A + B, -A * b - B * a])}}{(${pl([1, -a])})(${pl([1, -b])})}\) in partial fractions.`, [$`M1: \(\dfrac{A}{${pl([1, -a])}} + \dfrac{B}{${pl([1, -b])}}\), so the top is \(A(${pl([1, -b])}) + B(${pl([1, -a])})\)`, $`M1: uses \(x = ${a}\) or \(x = ${b}\)`, $`A1: \(A = ${A}\)`, $`A1: \(B = ${B}\)`], [A, B], "A, then B"];
});
M("ma-p4-alg.1", "repeated", r => {
  const a = nz(r, -4, 4), b = nz(r, -4, 4), A = nz(r, -4, 5), B = nz(r, -4, 5), C = nz(r, -5, 5); if (a === b) return null;
  // A(x−b)² + B(x−a)(x−b) + C(x−a)
  const c = [A + B, -2 * A * b - B * (a + b) + C, A * b * b + B * a * b - C * a]; if (!c[0]) return null;
  return [$`\(\dfrac{${pl(c)}}{(${pl([1, -a])})(${pl([1, -b])})^2} \equiv \dfrac{A}{${pl([1, -a])}} + \dfrac{B}{${pl([1, -b])}} + \dfrac{C}{(${pl([1, -b])})^2}\) // Find the values of the constants A, B and C.`, [$`M1: top \(\equiv A(${pl([1, -b])})^2 + B(${pl([1, -a])})(${pl([1, -b])}) + C(${pl([1, -a])})\)`, $`A1: \(x = ${a}\) gives \(A = ${A}\)`, $`A1: \(x = ${b}\) gives \(C = ${C}\)`, $`A1: comparing coefficients of \(x^2\): \(A + B = ${c[0]}\), so \(B = ${B}\)`], [A, B, C], "A, B, C"];
});
M("ma-p4-alg.2", "meet", r => {
  const p = nz(r, -4, 3), q = num(r, p + 1, 5, 1), c = nz(r, -4, 4), m = p + q, k = -p * q + 0; if (!m) return null; // x=t+c, y=t²; line y = m(x−c) + k
  return [$`A curve has parametric equations \(x = t ${pm(c)}\), \(y = t^2\), for all real t. // (a) Find a Cartesian equation of the curve. // (b) Find the coordinates of the points where it meets the line \(y = ${pl([m, k - m * c])}\).`, [$`M1: \(t = x ${pm(-c)}\)`, $`A1: \(y = (x ${pm(-c)})^2\)`, $`M1: substitutes into the line: \(t^2 = ${pl([m, k], "t")}\)`, $`A1: \(t = ${p}\) and \(t = ${q}\)`, $`A1: \((${p + c}, ${p * p})\) and \((${q + c}, ${q * q})\)`], [p + c, p * p, q + c, q * q], "the four coordinates, in order"];
});
M("ma-p4-alg.2", "ellipse", r => {
  const a = num(r, 2, 7, 1), b = num(r, 2, 7, 1), h = nz(r, -4, 5); if (a === b) return null;
  return [$`A curve C has parametric equations \(x = ${h} + ${a}\cos t\), \(y = ${b}\sin t\), \(0 \leq t < 2\pi\). // (a) Find a Cartesian equation of C. // (b) State the greatest and least values of x on C.`, [$`M1: \(\cos t = \dfrac{x ${pm(-h)}}{${a}}\) and \(\sin t = \dfrac{y}{${b}}\)`, $`M1: uses \(\cos^2 t + \sin^2 t = 1\)`, $`A1: \(\dfrac{(x ${pm(-h)})^2}{${a * a}} + \dfrac{y^2}{${b * b}} = 1\)`, $`B1: ${h + a} and ${minus(h - a)}`], [h + a, h - a], "the greatest and least values of x"];
});
M("ma-p4-alg.3", "series", r => {
  const [p, q] = pick(r, [[1, 2], [-1, 2], [-1, 1], [-2, 1], [1, 3], [-1, 3], [-3, 1]]), b = nz(r, -4, 4), n = p / q, c1 = [p * b, q], c2 = [p * (p - q) * b * b, 2 * q * q];
  return [$`(a) Find the binomial expansion of \((1 ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}x)^{${fr(p, q)}}\), in ascending powers of x, up to and including the term in \(x^2\). // (b) State the values of x for which it is valid.`, [$`M1: \(1 + n(${b}x) + \frac{n(n - 1)}{2}(${b}x)^2\) with \(n = ${fr(p, q)}\)`, $`A1: term in x: \(${fr(...c1)}x\)`, $`A1: term in \(x^2\): \(${fr(...c2)}x^2\)`, $`B1: \(|x| < ${fr(1, Math.abs(b))}\)`], [c1[0] / c1[1], c2[0] / c2[1]], "the coefficients of x and x²", 0.003];
});
M("ma-p4-alg.3", "factor", r => {
  const s = num(r, 2, 5, 1), b = num(r, 1, 5, 1), x = pick(r, [0.01, 0.02]), v = s * s + b * x, e = s + b / (2 * s) * x - b * b / (8 * s ** 3) * x * x;
  return [$`(a) Expand \(\sqrt{${s * s} + ${b === 1 ? "" : b}x}\) in ascending powers of x, up to and including the term in \(x^2\). // (b) Use your expansion with \(x = ${x}\) to estimate \(\sqrt{${f0(v)}}\), to 4 decimal places.`, [$`M1: takes out \(\sqrt{${s * s}} = ${s}\): \(${s}\left(1 + ${fr(b, s * s)}x\right)^{\frac{1}{2}}\)`, $`M1: \(1 + \frac{1}{2}\left(${fr(b, s * s)}x\right) - \frac{1}{8}\left(${fr(b, s * s)}x\right)^2\)`, $`A1: \(${s} + ${fr(b, 2 * s)}x - ${fr(b * b, 8 * s ** 3)}x^2\)`, $`A1: ${e.toFixed(4)}`], e, "the estimate in (b)", 0.00005];
});
M("ma-p4-diff.0", "tangent", r => {
  const a = num(r, 1, 3, 1), b = nz(r, -4, 4), c = num(r, 1, 3, 1), x = nz(r, -3, 3), y = nz(r, -3, 3), K = a * x * x + b * x * y + c * y * y, n = -(2 * a * x + b * y), d = b * x + 2 * c * y; if (!n || !d) return null;
  return [$`The curve C has equation \(${pl([a, 0, 0])} ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}xy + ${c === 1 ? "" : c}y^2 = ${K}\). // (a) Find \(\dfrac{dy}{dx}\) in terms of x and y. // (b) Find the gradient of C at the point \((${x}, ${y})\).`, [$`M1: differentiates \(${c === 1 ? "" : c}y^2\) to \(${2 * c}y\dfrac{dy}{dx}\)`, $`M1: product rule on \(xy\): \(${b}\left(y + x\dfrac{dy}{dx}\right)\)`, $`A1: \(\dfrac{dy}{dx} = \dfrac{-(${2 * a}x ${pm(b)}y)}{${b}x + ${2 * c}y}\)`, $`A1: \(${fr(n, d)}\)`], n / d, "the gradient in (b)", 0.003];
});
M("ma-p4-diff.1", "normal", r => {
  const a = num(r, 1, 4, 1), b = nz(r, -5, 5), c = num(r, 1, 3, 1), t = nz(r, -2, 3), x = a * t * t, y = c * t ** 3 + b * t, m = [3 * c * t * t + b, 2 * a * t]; if (!m[0]) return null;
  return [$`A curve has parametric equations \(x = ${a === 1 ? "" : a}t^2\), \(y = ${pl([c, 0, b, 0], "t")}\). The point P on the curve has parameter \(t = ${t}\). // (a) Find the coordinates of P. // (b) Find the gradient of the tangent at P, and of the normal at P.`, [$`B1: \(P(${x}, ${y})\)`, $`M1: \(\dfrac{dy}{dx} = \dfrac{${pl([3 * c, 0, b], "t")}}{${2 * a}t}\)`, $`A1: gradient of the tangent \(= ${fr(...m)}\)`, $`A1: gradient of the normal \(= ${fr(-m[1], m[0])}\)`], [x, y, m[0] / m[1], -m[1] / m[0]], "P's coordinates, tangent gradient, normal gradient", 0.003];
});
M("ma-p4-diff.2", "rates", r => {
  const k = num(r, 2, 40, 1), R = num(r, 2, 15, 1), s = r() < 0.5, v = s ? k / (4 * Math.PI * R * R) : k / (2 * Math.PI * R);
  return s ? [$`Air is pumped into a spherical balloon at ${k} cm³ s⁻¹. // (a) Find the rate at which the radius is increasing when it is ${R} cm. // (b) Find the rate at which the surface area is increasing at that moment.`, [$`M1: \(\dfrac{dV}{dr} = 4\pi r^2\)`, $`M1: \(\dfrac{dr}{dt} = \dfrac{dV}{dt} \div \dfrac{dV}{dr} = \dfrac{${k}}{4\pi \times ${R}^2}\)`, $`A1: ${f3(v)} cm s⁻¹`, $`A1: \(\dfrac{dS}{dt} = 8\pi r\dfrac{dr}{dt} = ${f3(2 * k / R)}\) cm² s⁻¹`], [v, 2 * k / R], "radius rate, then area rate", 0.002]
    : [$`A circular oil patch grows so that its area increases at ${k} m² per minute. // (a) Find the rate at which its radius is increasing when the radius is ${R} m. // (b) Explain what happens to this rate as the patch gets larger.`, [$`M1: \(\dfrac{dA}{dr} = 2\pi r\)`, $`M1: \(\dfrac{dr}{dt} = \dfrac{${k}}{2\pi \times ${R}}\)`, $`A1: ${f3(v)} m per minute`, $`B1: it gets smaller, because \(\dfrac{dr}{dt}\) is proportional to \(\dfrac{1}{r}\)`], v, "the rate in (a)"];
});
M("ma-p4-diff.2", "form", (r, s) => [
  [$`The temperature of an oven, θ °C, rises at a rate proportional to the difference between θ and 250. // (a) Write down a differential equation for θ, for \(\theta < 250\). // (b) At 50 °C the temperature is rising at 8 °C per minute. Find the constant.`, [$`M1: \(\dfrac{d\theta}{dt} = k(250 - \theta)\)`, $`A1: with \(k > 0\), so that θ rises while it is below 250`, $`A1: \(8 = 200k\), so \(k = 0.04\)`], 0.04, "the constant k"],
  [$`Water leaks from a tank at a rate proportional to the square root of the depth, h cm. The tank has a constant cross-section. // (a) Write down a differential equation for h. // (b) When the depth is 64 cm, it is falling at 2 cm per minute. Find the rate when the depth is 16 cm.`, [$`B1: \(\dfrac{dh}{dt} = -k\sqrt{h}\), with \(k > 0\)`, $`M1: \(2 = 8k\), so \(k = 0.25\)`, $`A1: falling at \(0.25 \times 4 = 1\) cm per minute`], 1, "the rate in (b), as a positive number"]][s % 2], 2);
M("ma-p4-int.0", "subst", r => {
  const b = num(r, 1, 6, 1), p = 0, s = num(r, Math.floor(Math.sqrt(b)) + 1, 5, 1); const q = s * s - b; if (q <= 0) return null;
  const lo = Math.sqrt(b), v = (2 / 5) * (s ** 5 - lo ** 5) - (2 * b / 3) * (s ** 3 - lo ** 3);
  return [$`Use the substitution \(u = x + ${b}\) to find the value of \(\displaystyle\int_0^{${q}} x\sqrt{x + ${b}}\,dx\), to 3 significant figures.`, [$`B1: \(x = u - ${b}\), \(dx = du\), and the limits become ${b} and ${s * s}`, $`M1: \(\displaystyle\int_{${b}}^{${s * s}} (u - ${b})u^{\frac{1}{2}}\,du\)`, $`A1: \(\left[\frac{2}{5}u^{\frac{5}{2}} - ${fr(2 * b, 3)}u^{\frac{3}{2}}\right]\)`, $`A1: ${f3(v)}`], v];
});
M("ma-p4-int.0", "exact", r => {
  const a = num(r, 1, 5, 1), k = num(r, 1, 4, 1), n = num(r, 2, 3, 1), v = k / (n - 1) * (1 / a ** (n - 1) - 1 / (a + 1) ** (n - 1)), N = k * ((a + 1) ** (n - 1) - a ** (n - 1)), D = (n - 1) * (a * (a + 1)) ** (n - 1);
  return [$`Use the substitution \(u = \sin x + ${a}\) to find the exact value of \(\displaystyle\int_0^{\pi/2} \frac{${k === 1 ? "" : k}\cos x}{(\sin x + ${a})^${n}}\,dx\).`, [$`B1: \(du = \cos x\,dx\), and the limits become ${a} and ${a + 1}`, $`M1: \(\displaystyle\int_{${a}}^{${a + 1}} ${k === 1 ? "" : k}u^{-${n}}\,du\)`, $`A1: \(\left[-${fr(k, n - 1) === "1" ? "" : fr(k, n - 1)}u^{-${n - 1}}\right]\)`, $`A1: \(${fr(N, D)}\)`], N / D, "an exact fraction", 0.001];
});
M("ma-p4-int.1", "parts", r => {
  const a = num(r, 1, 6, 1), k = num(r, 2, 4, 1), v = a * (Math.exp(k) * (1 / k - 1 / k ** 2) + 1 / k ** 2);
  return [$`Find the exact value of \(\displaystyle\int_0^1 ${a === 1 ? "" : a}xe^{${k}x}\,dx\).`, [$`M1: parts with \(u = ${a === 1 ? "" : a}x\) and \(\dfrac{dv}{dx} = e^{${k}x}\)`, $`A1: \(\left[${fr(a, k) === "1" ? "" : fr(a, k)}xe^{${k}x}\right] - \displaystyle\int ${fr(a, k) === "1" ? "" : fr(a, k)}e^{${k}x}\,dx\)`, $`A1: \(\left[${fr(a, k) === "1" ? "" : fr(a, k)}xe^{${k}x} - ${fr(a, k * k) === "1" ? "" : fr(a, k * k)}e^{${k}x}\right]\)`, $`A1: \(${fr(a * (k - 1), k * k) === "1" ? "" : fr(a * (k - 1), k * k)}e^{${k}} + ${fr(a, k * k)}\)`], v, "exact, e.g. (e^2+1)/4, or a decimal"];
});
M("ma-p4-int.1", "ln", r => {
  const n = num(r, 1, 4, 1), q = num(r, 2, 5, 1), m = n + 1, v = q ** m * Math.log(q) / m - (q ** m - 1) / m ** 2;
  return [$`Find the exact value of \(\displaystyle\int_1^{${q}} x${n === 1 ? "" : `^${n}`}\ln x\,dx\), in the form \(a\ln ${q} - b\).`, [$`M1: parts with \(u = \ln x\) and \(\dfrac{dv}{dx} = x^{${n}}\)`, $`A1: \(\left[\frac{x^{${m}}}{${m}}\ln x\right] - \displaystyle\int \frac{x^{${n}}}{${m}}\,dx\)`, $`A1: \(\left[\frac{x^{${m}}}{${m}}\ln x - \frac{x^{${m}}}{${m * m}}\right]\)`, $`A1: \(${fr(q ** m, m)}\ln ${q} - ${fr(q ** m - 1, m * m)}\)`], v, "exact, or a decimal"];
});
M("ma-p4-int.2", "pf", r => {
  const a = num(r, 1, 4, 1), A = num(r, 1, 4, 1), B = num(r, 1, 4, 1), b = num(r, 1, 4, 1), p = a + 1, q = p + num(r, 1, 3, 1), v = A * Math.log((q - a) / (p - a)) + B * Math.log((q + b) / (p + b));
  return [$`(a) Express \(\dfrac{${pl([A + B, A * b - B * a])}}{(x - ${a})(x + ${b})}\) in partial fractions. // (b) Hence find the value of \(\displaystyle\int_{${p}}^{${q}} \dfrac{${pl([A + B, A * b - B * a])}}{(x - ${a})(x + ${b})}\,dx\), to 3 significant figures.`, [$`M1: substitutes \(x = ${a}\) or \(x = -${b}\)`, $`A1: \(\dfrac{${A}}{x - ${a}} + \dfrac{${B}}{x + ${b}}\)`, $`M1: \(\left[${A === 1 ? "" : A}\ln|x - ${a}| + ${B === 1 ? "" : B}\ln|x + ${b}|\right]\)`, $`A1: \(${A === 1 ? "" : A}\ln ${q - a} + ${B === 1 ? "" : B}\ln ${fr(q + b, p + b)} = ${f3(v)}\)`], v, "the value in (b)"];
});
M("ma-p4-int.3", "separable", r => {
  const k = num(r, 1, 4, 1), y0 = num(r, 1, 6, 1), x1 = num(r, 1, 3, 1), c = y0 * y0, Y = Math.sqrt(2 * k * x1 ** 3 / 3 * 3 + c); // y dy = 3k x² dx → y² = 2k x³ + y0²
  return [$`Given that \(y = ${y0}\) when \(x = 0\), solve the differential equation \(y\dfrac{dy}{dx} = ${3 * k}x^2\), \(y > 0\), giving \(y^2\) in terms of x. // Hence find y when \(x = ${x1}\).`, [$`M1: separates: \(\displaystyle\int y\,dy = \int ${3 * k}x^2\,dx\)`, $`A1: \(\frac{1}{2}y^2 = ${k === 1 ? "" : k}x^3 + c\)`, $`M1: uses \(x = 0\), \(y = ${y0}\): \(c = ${fr(c, 2)}\)`, $`A1: \(y^2 = ${2 * k}x^3 + ${c}\)`, $`A1: \(y = ${rt(2 * k * x1 ** 3 + c)}\), which is ${f3(Y)}`], Y, "the value of y"];
});
M("ma-p4-int.3", "model", r => {
  const P0 = 100 * num(r, 2, 12, 1), t1 = num(r, 2, 8, 1), m = num(r, 1.2, 2, 0.1), P1 = Math.round(P0 * m), k = Math.log(P1 / P0) / t1, T = Math.log(4) / k;
  return [$`The number of fish in a lake, P, satisfies \(\dfrac{dP}{dt} = kP\), where t is the time in years and k is a constant. At the start there are ${P0} fish, and after ${t1} years there are ${P1}. // (a) Solve the differential equation to show that \(P = ${P0}e^{kt}\). // (b) Find k. // (c) Find the time for the number of fish to become four times the number at the start.`, [$`M1: separates: \(\displaystyle\int\frac{1}{P}\,dP = \int k\,dt\), so \(\ln P = kt + c\)`, $`A1: \(c = \ln ${P0}\), so \(P = ${P0}e^{kt}\)`, $`M1: \(e^{${t1}k} = \frac{${P1}}{${P0}}\)`, $`A1: \(k = ${f3(k)}\)`, $`A1: \(t = \dfrac{\ln 4}{k} = ${f3(T)}\) years`], [k, T], "k, then the time", 0.008];
});
M("ma-p4-int.4", "volume", r => {
  const a = num(r, 1, 4, 1), b = num(r, 1, 4, 1), q = num(r, 1, 3, 1), N = 2 * a * a * q ** 3 + 6 * a * b * q * q + 6 * b * b * q; // y = ax + b
  const s = r() < 0.5, k = num(r, 1, 2, 1), E = b * b / (2 * k) * (Math.exp(2 * k * q) - 1) * Math.PI;
  return s ? [$`The region bounded by the line \(y = ${pl([a, b])}\), the x-axis, the y-axis and the line \(x = ${q}\) is rotated through 360° about the x-axis. // Find the exact volume of the solid formed.`, [$`M1: \(V = \pi\displaystyle\int_0^{${q}} (${pl([a, b])})^2\,dx\)`, $`A1: \(\pi\displaystyle\int_0^{${q}} (${pl([a * a, 2 * a * b, b * b])})\,dx\)`, $`M1: \(\pi\left[${fr(a * a, 3) === "1" ? "" : fr(a * a, 3)}x^3 + ${a * b === 1 ? "" : a * b}x^2 + ${b * b === 1 ? "" : b * b}x\right]\)`, $`A1: \(${fr(N, 6) === "1" ? "" : fr(N, 6)}\pi\)`], N / 6 * Math.PI, "in terms of pi, or a decimal"]
    : [$`The region bounded by the curve \(y = ${b === 1 ? "" : b}e^{${k === 1 ? "" : k}x}\), the x-axis, the y-axis and the line \(x = ${q}\) is rotated through 360° about the x-axis. // Find the exact volume of the solid formed.`, [$`M1: \(V = \pi\displaystyle\int_0^{${q}} \left(${b === 1 ? "" : b}e^{${k === 1 ? "" : k}x}\right)^2\,dx\)`, $`A1: \(\pi\displaystyle\int_0^{${q}} ${b * b === 1 ? "" : b * b}e^{${2 * k}x}\,dx\)`, $`M1: \(\pi\left[${fr(b * b, 2 * k)}e^{${2 * k}x}\right]\)`, $`A1: \(${fr(b * b, 2 * k)}\pi(e^{${2 * k * q}} - 1)\), about ${f3(E)}`], E, "in terms of pi and e, or a decimal"];
});
M("ma-p4-int.5", "param", r => {
  const a = num(r, 1, 4, 1), b = num(r, 1, 5, 1), p = num(r, 0, 1, 1), q = num(r, p + 1, 4, 1), F = (t) => 2 * a * (t ** 4 / 4 + b * t ** 2 / 2); // x = a t², y = t² + b
  return [$`A curve has parametric equations \(x = ${a === 1 ? "" : a}t^2\), \(y = t^2 + ${b}\), \(t \geq 0\). // Find the exact area between the curve, the x-axis, and the lines where \(t = ${p}\) and \(t = ${q}\).`, [$`M1: area \(= \displaystyle\int y\dfrac{dx}{dt}\,dt\)`, $`A1: \(\displaystyle\int_{${p}}^{${q}} (t^2 + ${b}) \times ${2 * a}t\,dt\)`, $`M1: \(\left[${fr(a, 2)}t^4 + ${a * b}t^2\right]\)`, $`A1: \(${fr(2 * (F(q) - F(p)), 2)}\)`], F(q) - F(p)];
});
M("ma-p4-int.5", "trig", r => {
  const a = num(r, 2, 9, 1), b = num(r, 2, 9, 1); // x = a cos t, y = b sin 2t, 0..π/2: area = ∫ b·2 sin t cos t · a sin t dt = 2ab/3
  return [$`A curve has parametric equations \(x = ${a}\cos t\), \(y = ${b}\sin 2t\), \(0 \leq t \leq \frac{\pi}{2}\). // Find the exact area between the curve and the x-axis.`, [$`M1: \(\displaystyle\int y\dfrac{dx}{dt}\,dt\) with \(\dfrac{dx}{dt} = -${a}\sin t\)`, $`M1: \(x = 0\) when \(t = \frac{\pi}{2}\) and \(x = ${a}\) when \(t = 0\), so the area is \(\displaystyle\int_0^{\pi/2} ${a * b}\sin 2t\sin t\,dt\)`, $`M1: uses \(\sin 2t = 2\sin t\cos t\): \(\displaystyle\int_0^{\pi/2} ${2 * a * b}\sin^2 t\cos t\,dt\)`, $`A1: \(\left[${fr(2 * a * b, 3)}\sin^3 t\right]_0^{\pi/2} = ${fr(2 * a * b, 3)}\)`], 2 * a * b / 3];
});
M("ma-p4-vec.0", "ratio", r => {
  const A = [0, 1, 2].map(() => num(r, -4, 5, 1)), d = pick(r, [[1, 2, 2], [2, 3, 6], [2, -1, 2], [4, 4, -7], [-2, 6, 3], [1, -4, 8]]), k = 3, m = pick(r, [1, 2]), B = A.map((x, i) => x + k * d[i]), P = A.map((x, i) => x + m * d[i]), L = k * Math.hypot(...d), pt = (v) => `(${v.join(", ")})`;
  return [$`A is the point \(${pt(A)}\) and B is the point \(${pt(B)}\). // (a) Find the distance AB. // (b) Find the coordinates of the point P on AB with \(AP : PB = ${m} : ${3 - m}\).`, [$`M1: \(\overrightarrow{AB} = \begin{pmatrix}${d.map(x => k * x).join("\\\\")}\end{pmatrix}\)`, $`A1: \(AB = ${L}\)`, $`M1: \(\overrightarrow{OP} = \overrightarrow{OA} + ${fr(m, 3)}\overrightarrow{AB}\)`, $`A1: \(P${pt(P)}\)`], [L, ...P], "AB, then P's three coordinates"];
});
M("ma-p4-vec.0", "unit", r => {
  const d = pick(r, [[1, 2, 2, 3], [2, 3, 6, 7], [4, 4, 7, 9], [1, 4, 8, 9], [2, 6, 9, 11]]), s = [pick(r, [1, -1]), pick(r, [1, -1]), 1], a = d.slice(0, 3).map((x, i) => x * s[i]), k = num(r, 2, 6, 1), N = k * d[3];
  return [$`\(\mathbf{a} = ${ijk(a)}\) // (a) Find \(|\mathbf{a}|\). // (b) Find a vector of magnitude ${N} in the same direction as \(\mathbf{a}\).`, [$`M1: \(\sqrt{${a.map(x => x * x).join(" + ")}}\)`, $`A1: ${d[3]}`, $`M1: multiplies the unit vector \(\frac{1}{${d[3]}}\mathbf{a}\) by ${N}`, $`A1: \(${ijk(a.map(x => k * x))}\)`], [d[3], ...a.map(x => k * x)], "the magnitude, then the three components"];
});
function ijk(v) { let s = ""; v.forEach((a, i) => { if (!a) return; const t = (Math.abs(a) === 1 ? "" : Math.abs(a)) + `\\mathbf{${"ijk"[i]}}`; s += s ? (a < 0 ? " - " : " + ") + t : (a < 0 ? "-" : "") + t; }); return s || "\\mathbf{0}"; }
VK.ijk = ijk; const col = VK.col = (v) => `\\begin{pmatrix}${v.join("\\\\")}\\end{pmatrix}`;
M("ma-p4-vec.1", "meet", r => {
  const P = [0, 1, 2].map(() => num(r, -4, 5, 1)), u = [0, 1, 2].map(() => nz(r, -3, 3)), v = [0, 1, 2].map(() => nz(r, -3, 3)), l = nz(r, -3, 3), m = nz(r, -3, 3); if (u[0] * v[1] === u[1] * v[0]) return null;
  const A = P.map((x, i) => x - l * u[i]), B = P.map((x, i) => x - m * v[i]);
  return [$`\(l_1: \mathbf{r} = ${col(A)} + \lambda${col(u)}\) and \(l_2: \mathbf{r} = ${col(B)} + \mu${col(v)}\) // Show that \(l_1\) and \(l_2\) meet, and find the coordinates of the point where they meet.`, [$`M1: sets two pairs of components equal and solves`, $`A1: \(\lambda = ${l}\) and \(\mu = ${m}\)`, $`B1: checks these values in the third component, so the lines meet`, $`A1: \((${P.join(", ")})\)`], P, "the three coordinates"];
});
M("ma-p4-vec.1", "parallel", r => {
  const A = [0, 1, 2].map(() => num(r, -4, 5, 1)), u = [0, 1, 2].map(() => nz(r, -4, 4)), t = nz(r, -4, 4), p = A[1] + t * u[1], q = A[2] + t * u[2], k = pick(r, [-2, 2, 3]);
  return [$`The line l has equation \(\mathbf{r} = ${col(A)} + \lambda${col(u)}\). // (a) The point \((${A[0] + t * u[0]}, p, q)\) lies on l. Find p and q. // (b) Show that l is parallel to the line \(\mathbf{r} = \mu${col(u.map(x => k * x))}\).`, [$`M1: \(${A[0]} ${pm(u[0])}\lambda = ${A[0] + t * u[0]}\), so \(\lambda = ${t}\)`, $`A1: \(p = ${p}\)`, $`A1: \(q = ${q}\)`, $`B1: the direction vectors are multiples: \(${col(u.map(x => k * x))} = ${k}${col(u)}\)`], [p, q], "p, then q"];
});
M("ma-p4-vec.2", "angle", r => {
  const u = [0, 1, 2].map(() => nz(r, -4, 4)), v = [0, 1, 2].map(() => nz(r, -4, 4)), d = u.reduce((s, x, i) => s + x * v[i], 0), U = u.reduce((s, x) => s + x * x, 0), V = v.reduce((s, x) => s + x * x, 0), c = Math.abs(d) / Math.sqrt(U * V); if (c > 0.97 || !d) return null; const a = Math.acos(c) / rad;
  return [$`Two lines have direction vectors \(${ijk(u)}\) and \(${ijk(v)}\). // Find the acute angle between the lines, in degrees to 1 decimal place.`, [$`M1: scalar product \(= ${d}\)`, $`B1: magnitudes \(\sqrt{${U}}\) and \(\sqrt{${V}}\)`, $`M1: \(\cos\theta = \dfrac{|${d}|}{\sqrt{${U}}\sqrt{${V}}}\)`, $`A1: ${d1(a)}°`], a, "in degrees", 0.002];
});
M("ma-p4-vec.2", "perp", r => {
  const u = [0, 1].map(() => nz(r, -5, 5)), v = [0, 1].map(() => nz(r, -5, 5)), k = nz(r, -4, 4), s = u[0] * v[0] + u[1] * v[1]; if (s % k || !s) return null; const p = -s / k;
  return [$`The vectors \(\mathbf{a} = ${ijk([...u, k])}\) and \(\mathbf{b} = ${ijk(v)} + p\mathbf{k}\) are perpendicular. // (a) Find the value of p. // (b) Find the exact value of \(|\mathbf{b}|\).`, [$`M1: \(\mathbf{a}\cdot\mathbf{b} = 0\): \(${u[0] * v[0]} ${pm(u[1] * v[1])} ${pm(k)}p = 0\)`, $`A1: \(p = ${p}\)`, $`A1: \(\sqrt{${v[0] ** 2} + ${v[1] ** 2} + ${p * p}} = ${rt(v[0] ** 2 + v[1] ** 2 + p * p)}\)`], [p, Math.hypot(v[0], v[1], p)], "p, then the magnitude"];
});
})();
