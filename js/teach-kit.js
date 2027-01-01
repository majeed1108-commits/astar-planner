/* Short helpers for writing teaching lessons (js/teach-*.js), v6.27.
   Each returns one block in the format described in js/teach.js:
   P paragraph, K key box, L list, X worked example, C choice check,
   N number check, W common mistake, T table, V figure. The rest draw
   parts of a figure. G draws axes, curves, points and lines on a graph from
   the real functions, so a sketch can't be wrong. Load before the files that use them. */
window.TEACH_KIT = (() => {
const P = (x) => ({ t: "p", x });
const K = (h, x) => ({ t: "key", h, x });
const L = (...x) => ({ t: "list", x });
const X = (lvl, q, s, a) => ({ t: "ex", lvl, q, s, a });
const C = (q, o, c, why) => ({ t: "chk", q, o, c, why });
const N = (q, v, a, why, tol = 0.01, hint = "a number") => ({ t: "chk", q, v: [v], a, why, tol, hint });
const W = (w, r, why) => ({ t: "mis", w, r, why });
const T = (head, ...rows) => ({ t: "table", head, rows });
const V = (w, h, label, body, cap) => ({ t: "svg", svg: `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`, cap });
const tx = (x, y, s, cls = "", anchor = "middle") => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;
const ln = (x1, y1, x2, y2, cls = "c1") => `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const zig = (pts, cls = "c1") => `<path class="${cls}" d="M${pts.map(p => p.join(",")).join(" L")}"/>`;
const arrowHead = (x, y, a) => { const r = a * Math.PI / 180, p = (d) => `${(x - 9 * Math.cos(r + d)).toFixed(1)},${(y - 9 * Math.sin(r + d)).toFixed(1)}`; return `<path class="pt2" d="M${x},${y} L${p(0.45)} L${p(-0.45)} Z"/>`; };
// M: a check with several values, or one exact value such as a surd.
const M = (q, v, a, why, hint, tol = 0.002) => ({ t: "chk", q, v: [].concat(v), a, why, tol, hint });
// G: o = { x: [from, to], y: [from, to], w, h, noax, xl, yl, eq (same scale on both axes),
//   c: [[fn, class, from, to]], l: [[x1, y1, x2, y2, class]], p: [[x, y, text, dx, dy, dot class]],
//   s: [[fn, from, to, class, lower fn]] shaded area, t: [[x, y, text, class]], tx: [[x, text]], ty: [[y, text]] }
const G = (label, cap, o) => {
  const w = o.w || 420, m = 22, [a, b] = o.x, [c, d] = o.y, h = o.eq ? Math.round(2 * m + (w - 2 * m) * (d - c) / (b - a)) : o.h || 280, r = (v) => +v.toFixed(1);
  const X0 = (x) => r(m + (x - a) / (b - a) * (w - 2 * m)), Y0 = (y) => r(h - m - (y - c) / (d - c) * (h - 2 * m));
  const ax = Math.min(Math.max(0, c), d), ay = Math.min(Math.max(0, a), b), span = d - c; let s = "";
  const run = (f, p, q, n = 160) => { const out = []; let seg = [];
    for (let i = 0; i <= n; i++) { const x = p + (q - p) * i / n, y = f(x); if (Number.isFinite(y) && y >= c - 0.02 * span && y <= d + 0.02 * span) seg.push([X0(x), Y0(y)]); else { if (seg.length > 1) out.push(seg); seg = []; } }
    if (seg.length > 1) out.push(seg); return out; };
  (o.s || []).forEach(([f, p, q, cls = "shade", g = () => 0]) => { const up = [], lo = []; for (let i = 0; i <= 80; i++) { const x = p + (q - p) * i / 80; up.push(X0(x) + "," + Y0(f(x))); lo.unshift(X0(x) + "," + Y0(g(x))); } s += `<path class="${cls}" d="M${up.concat(lo).join(" L")} Z"/>`; });
  if (!o.noax) { const yA = Y0(ax), xA = X0(ay);
    s += ln(m - 8, yA, w - 10, yA, "ax") + `<path class="ax" d="M${w - 10},${yA} l-7,-4 M${w - 10},${yA} l-7,4"/>` + ln(xA, h - m + 8, xA, 10, "ax") + `<path class="ax" d="M${xA},10 l-4,7 M${xA},10 l4,7"/>`;
    s += tx(w - 6, yA + 17, o.xl || "x", "i", "end") + tx(xA + 9, 20, o.yl || "y", "i", "start"); }
  (o.l || []).forEach(([x1, y1, x2, y2, cls = "asy"]) => { s += ln(X0(x1), Y0(y1), X0(x2), Y0(y2), cls); });
  (o.c || []).forEach(([f, cls = "c1", p = a, q = b]) => run(f, p, q).forEach((g) => { s += zig(g, cls); }));
  (o.tx || []).forEach(([x, t]) => { s += ln(X0(x), Y0(ax) - 3, X0(x), Y0(ax) + 3, "ax") + tx(X0(x), Y0(ax) + 18, t, "m"); });
  (o.ty || []).forEach(([y, t]) => { s += ln(X0(ay) - 3, Y0(y), X0(ay) + 3, Y0(y), "ax") + tx(X0(ay) - 7, Y0(y) + 4, t, "m", "end"); });
  (o.p || []).forEach(([x, y, t, dx = 8, dy = -8, cls = "pt"]) => { s += `<circle class="${cls}" cx="${X0(x)}" cy="${Y0(y)}" r="4"/>` + (t ? tx(X0(x) + dx, Y0(y) + dy, t, "", dx < 0 ? "end" : dx ? "start" : "middle") : ""); });
  (o.t || []).forEach(([x, y, t, cls = ""]) => { s += tx(X0(x), Y0(y), t, cls); });
  return V(w, h, label, s, cap);
};
return { P, K, L, X, C, N, M, W, T, V, G, tx, ln, zig, arrowHead };
})();
