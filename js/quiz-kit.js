/* -----------------------------------------------------------------------
   QUIZ KIT (v6.44): short helpers for writing Learn by quiz lessons.
   Card format and engine: js/quiz-lesson.js. Load before the files that use it.
     Q(id, mins, goal, ...cards)   one lesson
     m(key, stage, e, q, options, extra)        choose one: [[option, why], ...], the right one first
     n(key, stage, e, y, sets, set => ({...}))  type a number, worked out from each set of data
     f(key, e, q, lines, bad, why, then, extra) find the mistake (bad: line index, or -1 for none)
     t(key, e, q, cats, items, sum)             sort: [[text, category, clue], ...]
     w(key, stage, e, q, items, sum, extra)     choose every right one: [[text, 1 or 0, why], ...]
     x(key, e, q, points)                       explain it: [[key point, card that taught it], ...]
     exam(key, e, sets, set => ({ q, ms }))     full exam question, one mark a line
   e is why it matters in the exam. y is why it works: a number card always has
   one, and the other types give the reason in their feedback.
   Every question is original, never copied from Pearson.
   ----------------------------------------------------------------------- */
var QUIZ = window.QUIZ || {};
window.QUIZ_KIT = (() => {
const SUP = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
// A number to d significant figures, in standard form when very big or small, with a proper minus sign.
function s(x, d = 3) {
  if (!x) return "0";
  const neg = x < 0 ? "−" : ""; x = Math.abs(x) * (1 + 1e-12);
  const e = Math.floor(Math.log10(Number(x.toPrecision(d))));
  if (e >= 5 || e < -3) return `${neg}${(x / 10 ** e).toPrecision(d)} × 10${String(e).split("").map(c => SUP[c]).join("")}`;
  return neg + (e >= d ? String(Math.round(Number(x.toPrecision(d)))) : x.toFixed(d - 1 - e));
}
const fx = (x, d = 0) => (x < 0 ? "−" : "") + Math.abs(x).toFixed(d);   // fixed decimal places
const sg = (x, d = 0) => (x > 0 ? "+" : "") + fx(x, d);                    // the same, always with a sign
const th = (x) => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, x >= 1e4 ? " " : "");        // 101 000
const mk = (t, k, g, e, sets, fn, o = {}) => ({ k, t, g, e, r: [], n: sets.length, mk: (i) => fn(sets[i % sets.length]), ...o });
const one = (x) => [[0], () => x];
const m = (k, g, e, q, o, x = {}) => mk("m", k, g, e, ...one({ q, o, ...x }));
const n = (k, g, e, y, sets, fn) => mk("n", k, g, e, sets, fn, { y });
const f = (k, e, q, lines, bad, why, then, x = {}) => mk("f", k, "mix", e, ...one({ q, lines, bad, why, ...(then ? { then } : {}), ...x }));
const t = (k, e, q, cats, items, sum, g = "mix") => mk("t", k, g, e, ...one({ q, cats, items, sum }));
const w = (k, g, e, q, items, sum, x = {}) => mk("w", k, g, e, ...one({ q, items, sum, ...x }));
const x = (k, e, q, ms) => mk("e", k, "explain", e, ...one({ q, ms, marks: ms.length }));
const exam = (k, e, sets, fn) => mk("e", k, "exam", e, sets, (d) => { const r = fn(d); return { ...r, marks: r.ms.length }; });
const Q = (id, mins, goal, ...cards) => { QUIZ[id] = { mins, goal, cards }; };
// The "now do it right" half of a mistake card.
const thenM = (q, o) => ({ t: "m", q, o });
const thenN = (q, v, hint, work, slips = [], o = {}) => ({ t: "n", q, v, hint, work, slips, ...o });
return { s, fx, sg, th, m, n, f, t, w, x, exam, Q, thenM, thenN };
})();
