/* Short helpers for writing teaching lessons (js/teach-*.js), v6.27.
   Each returns one block in the format described in js/teach.js:
   P paragraph, K key box, L list, X worked example, C choice check,
   N number check, W common mistake, T table, V figure. The rest draw
   parts of a figure. Load before the files that use them. */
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
return { P, K, L, X, C, N, W, T, V, tx, ln, zig, arrowHead };
})();
