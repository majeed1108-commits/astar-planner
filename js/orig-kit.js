/* =======================================================================
   ORIGINAL PAPERS (v6.54): full mock papers written for this app.

   Each one follows the shape of a real Edexcel IAL paper: its length, marks,
   sections, question types, command words, topic balance and mark-scheme style.
   Every question, context, set of data and diagram is original: nothing is
   copied or reworded from Pearson. AI-written and not reviewed by a teacher.

   Load after js/variants.js. Papers are in js/orig-<unit>.js:
     paper("wch11-1", "WCH11", 1, [question, ...])
     question = { lead, svg?, table?, sec?, parts: [...] }   lead: shown above every part; sec: "C" from the question that opens Section C
     mc(no, pointId, q, [A, B, C, D], right 0-3, why, extra)
     wr(no, pointId, q, [mark-scheme point, ...], extra)        one mark a point
   no: "" for a question with no parts, or "a", "b.ii" for (a), (b)(ii).
   extra: ctx    text introducing (b), shown above every part of (b)
          table, svg     with the question
          check, ans, worked     as in any lesson question
          guide  examiner's notes: what to allow, ignore or reject
          figA   a model diagram, shown with the mark scheme
          article  on a question: { title, paras }, the scientific article of Biology Unit 5
          draw   the answer is drawn on paper: "draw", or "graph" for a printed grid
          m, levels     for level-marked answers (more points than marks)
   A written part is stored on its lesson under the text key "p.<paper>.<part>",
   so marking, the study log and Before and after find it like any question.
   ======================================================================= */
const ORIG = { papers: {}, mcq: {} };
const ORIG_KIT = (() => {
const gap = (q) => q.replace(/ {3}/g, "\u2003");   // the space between constants in a data line
const mc = (no, id, q, options, right, why, x = {}) => ({ t: "mcq", no, id, q: gap(q), options, right, why, m: 1, ...x });
// More points than marks, and no levels: any of them score, as in the Biology mark schemes.
const NUM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight"];
const wr = (no, id, q, ms, x = {}) => ({ t: "q", no, id, q: gap(q), ms, ...x, m: x.m || ms.length,
  ...(x.m && x.m < ms.length && !x.levels ? { guide: [`Any ${NUM[x.m]} of these points, 1 mark each.`, ...(x.guide || [])] } : {}) });
const MOCK_SECTIONS = ["WCH11", "WCH12", "WCH14", "WCH15"];   // papers that open with a multiple-choice Section A
const label = (n, no) => n + (no ? no.split(".").map(s => `(${s})`).join("") : "");
function paper(pid, unit, n, qs) {
  const items = [], hasA = MOCK_SECTIONS.includes(unit); let sec = "";
  qs.forEach((Q, qn) => {
    const ctx = {};
    Q.n = qn + 1;
    Q.sec = sec = Q.sec || (!hasA ? "" : Q.parts.every(p => p.t === "mcq") ? "A" : sec === "A" || !sec ? "B" : sec);
    Q.marks = Q.parts.reduce((s, p) => s + p.m, 0);
    Q.parts.forEach(p => {
      const key = `p.${pid}.${Q.n}${p.no.replace(/\./g, "")}`, letter = p.no.split(".")[0];
      if (p.ctx) ctx[letter] = p;
      const head = { article: Q.article, lead: Q.lead || "", leadSvg: Q.svg, leadTable: Q.table, ctx: ctx[letter]?.ctx || "", ctxSvg: ctx[letter]?.ctxSvg, ctxTable: ctx[letter]?.ctxTable };
      const item = { t: p.t, id: p.id, no: label(Q.n, p.no), m: p.m, ...(Q.sec ? { sec: Q.sec } : {}) };
      if (p.t === "mcq") { item.pm = key; ORIG.mcq[key] = { ...p, head }; }
      else {
        item.qi = key;
        const { t, no, id, m, q, ctx: _c, ctxSvg: _s, ctxTable: _t, ...rest } = p;
        // Outside the paper the part stands alone, so its text carries what came before it.
        if (!LESSONS[id]) throw new Error(`${pid} ${label(Q.n, no)}: no lesson ${id}`);
        LESSONS[id].questions[key] = { ...rest, q: [head.lead, head.ctx, q].filter(Boolean).join("\n"), part: q, head, marks: m,
          table: p.table || head.ctxTable || head.leadTable, svg: p.svg || head.ctxSvg || head.leadSvg, orig: pid };
      }
      items.push(item);
    });
  });
  ORIG.papers[pid] = { id: pid, unit, n, qs, items };
}
/* ---------- Drawing ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const svg = (w, h, title, body, cls = "qmol") => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg" class="${cls}">${body}</svg>`;
const tx = (x, y, s, o = "") => `<text x="${x}" y="${y}" text-anchor="middle" ${o}>${esc(s)}</text>`;
const tl = (x, y, s, o = "") => `<text x="${x}" y="${y}" ${o}>${esc(s)}</text>`;
const ln = (x1, y1, x2, y2, c = "b") => `<line class="${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const pa = (d, c = "b") => `<path class="${c}" d="${d}"/>`;
// Skeletal formula: points, then bonds [from, to, order]. The second line of a double bond sits on side s (1 or -1).
function sk(pts, bonds) {
  return bonds.map(([a, b, o = 1, s = 1]) => {
    const [x1, y1] = pts[a], [x2, y2] = pts[b], L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L * 4.5 * s, ny = (x2 - x1) / L * 4.5 * s, k = 0.14;
    return ln(x1, y1, x2, y2) + (o === 2 ? ln(x1 + (x2 - x1) * k + nx, y1 + (y2 - y1) * k + ny, x2 - (x2 - x1) * k + nx, y2 - (y2 - y1) * k + ny) : "");
  }).join("");
}
// A curly arrow along a curve from (x1, y1) to (x2, y2), bending through (cx, cy).
function curly(x1, y1, cx, cy, x2, y2) {
  const a = Math.atan2(y2 - cy, x2 - cx), p = (d) => `${(x2 - 8 * Math.cos(a + d)).toFixed(1)} ${(y2 - 8 * Math.sin(a + d)).toFixed(1)}`;
  return pa(`M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`, "ca") + pa(`M${p(0.45)}L${x2} ${y2}L${p(-0.45)}`, "ca");
}
const arrow = (x1, y, x2) => ln(x1, y, x2, y, "ar") + pa(`M${x2 - 7} ${y - 4}L${x2} ${y}L${x2 - 7} ${y + 4}`, "ar");
// Bar chart or stick spectrum: bars [[label, height], ...].
function bars({ title, xl, yl, max, step, data, w = 320, h = 210, thin = false }) {
  const L = 48, R = 12, T = 12, B = 40, W = (w - L - R) / data.length, Y = (v) => h - B - v / max * (h - T - B); let g = "";
  for (let v = 0; v <= max + 1e-9; v += step) g += `<line class="g" x1="${L}" y1="${Y(v)}" x2="${w - R}" y2="${Y(v)}"/><text x="${L - 5}" y="${Y(v) + 4}" text-anchor="end">${Number(v.toFixed(4))}</text>`;
  return svg(w, h, title, g + data.map(([l, v], i) => { const c = L + W * (i + 0.5), b = thin ? 3 : W * 0.56; return `<rect class="br" x="${(c - b / 2).toFixed(1)}" y="${Y(v).toFixed(1)}" width="${b.toFixed(1)}" height="${(h - B - Y(v)).toFixed(1)}"/><text x="${c.toFixed(1)}" y="${h - B + 14}" text-anchor="middle">${esc(l)}</text>`; }).join("")
    + `<path class="ax" d="M${L} ${T}V${h - B}H${w - R}"/><text x="${(L + w - R) / 2}" y="${h - 6}" text-anchor="middle" class="lb">${esc(xl)}</text><text transform="translate(12 ${(T + h - B) / 2}) rotate(-90)" text-anchor="middle" class="lb">${esc(yl)}</text>`, "qplot");
}
return { mc, wr, paper, svg, tx, tl, ln, pa, sk, curly, arrow, bars, plot: VK.plot, curve: VK.curve };
})();

/* ---------- Showing a part inside its paper ---------- */
const origPapers = (unit) => Object.values(ORIG.papers).filter(p => p.unit === unit).sort((a, b) => a.n - b.n);
const figHtml = (s) => s ? `<span class="qfig">${s}</span>` : "";
function origHeadHtml(h) {
  const bit = (q, table, svg) => q || table || svg ? `<div class="op-lead">${questionHtml({ q, table, svg })}</div>` : "";
  // A scientific article is long, so it opens on its own and stays shut above the later parts.
  const art = h.article ? `<details class="op-article"><summary>Read the scientific article</summary>${articleHtml(h.article)}</details>` : "";
  return art + bit(h.lead, h.leadTable, h.leadSvg) + bit(h.ctx, h.ctxTable, h.ctxSvg);
}
// article: { title, paras: [text, ...] }, with numbered paragraphs as in the exam insert.
const articleHtml = (a) => `<h4>${escapeHtml(a.title)}</h4><ol>${a.paras.map(p => `<li>${escapeHtml(p)}</li>`).join("")}</ol>`;
// The part's own text, with its own table or figure only (the shared ones are in the head).
function origPartHtml(q) {
  const h = q.head || {};
  return questionHtml({ q: q.part ?? q.q, table: q.table === (h.ctxTable || h.leadTable) ? null : q.table, svg: q.svg === (h.ctxSvg || h.leadSvg) ? null : q.svg });
}
/* A full original paper as a mock (js/mock.js runs it). */
function buildOrigPaper(pid, { extra = false } = {}) {
  const P = ORIG.papers[pid], spec = P && mockSpec(P.unit);
  if (!spec) return null;
  const items = P.items.map(it => it.t === "mcq" ? { ...it, order: [0, 1, 2, 3] } : { ...it }), blank = (v) => items.map(() => v);
  return {
    v: 1, id: "m" + Date.now().toString(36), unit: P.unit, size: "full", paper: pid, extra, short: false, sectionA: !!spec.sectionA,
    minutes: Math.round(spec.min * (extra ? MOCK.extraTime : 1)), marks: items.reduce((s, x) => s + x.m, 0), paperMarks: spec.marks, paperMin: spec.min, created: Date.now(),
    phase: "ready", cur: 0, startedAt: null, endsAt: null, pausedLeft: null, pausedMs: 0, pauses: 0,
    items, ans: blank(null), fin: blank(""), flags: blank(false), secs: blank(0), marked: blank(null), warned: [], timeUp: false
  };
}
const origName = (pid) => `Original paper ${ORIG.papers[pid]?.n ?? ""}`.trim();

/* ---------- Printing: laid out like an exam paper, whole questions together ---------- */
function origPrintBody(mk, scheme) {
  const P = ORIG.papers[mk.paper], spec = mockSpec(P.unit);
  const grid = () => { let g = ""; for (let i = 0; i <= 100; i++) g += `<line x1="${i * 4}" y1="0" x2="${i * 4}" y2="280" stroke="#999" stroke-width="${i % 10 ? 0.15 : 0.6}"/>`; for (let i = 0; i <= 70; i++) g += `<line x1="0" y1="${i * 4}" x2="400" y2="${i * 4}" stroke="#999" stroke-width="${i % 10 ? 0.15 : 0.6}"/>`; return `<svg class="pr-grid" viewBox="0 0 400 280" aria-hidden="true">${g}</svg>`; };
  let sec = "";
  return P.qs.map(Q => {
    const s = Q.sec, head = s && s !== sec ? `<h2>Section ${s}</h2>${s === "A" && !scheme ? "<p>Choose one answer, A to D, for each question. Aim to spend no more than 20 minutes on this section.</p>" : ""}` : "";
    sec = s;
    let letter = null;
    const parts = Q.parts.map((p, i) => {
      const [a, b] = p.no.split("."), first = a !== letter; letter = a;
      const tag = `${first && a ? `(${a}) ` : ""}${b ? `(${b})` : ""}`.trim(), marks = `<span class="pr-marks">(${p.m})</span>`;
      const num = i === 0 ? `<b>${Q.n}</b>` : "<b></b>";
      if (scheme) {
        const body = p.t === "mcq" ? `<p><strong>${"ABCD"[p.right]}</strong> ${escapeHtml(p.options[p.right])}</p><p class="pr-note">${escapeHtml(p.why)}</p>`
          : `${msLegend(p)}<ul class="pr-ms">${p.ms.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>${p.ans ? `<p><strong>Answer:</strong> ${escapeHtml(p.ans)}</p>` : ""}${guideHtml(p)}${figHtml(p.figA)}`;
        return `<div class="pr-q">${num}<div>${tag ? `<p><strong>${tag}</strong></p>` : ""}${body}</div>${marks}</div>`;
      }
      const ctx = p.ctx || p.ctxSvg || p.ctxTable ? `<div>${questionHtml({ q: p.ctx || "", table: p.ctxTable, svg: p.ctxSvg })}</div>` : "";
      const q = `${i === 0 && (Q.lead || Q.svg || Q.table) ? `<div>${questionHtml({ q: Q.lead || "", table: Q.table, svg: Q.svg })}</div>` : ""}${ctx ? `<p><strong>(${a})</strong></p>${ctx}` : ""}<div>${tag ? `<strong>${ctx ? (b ? `(${b})` : "") : tag}</strong> ` : ""}${questionHtml(p)}</div>`;
      const insert = i === 0 && Q.article ? `<div class="pr-article"><h2>Scientific article for Question ${Q.n}</h2>${articleHtml(Q.article)}</div>` : "";
      if (p.t === "mcq") return `<div class="pr-q">${num}<div>${q}<ul class="pr-opts">${p.options.map((o, k) => `<li><span class="pr-box"></span><b>${"ABCD"[k]}</b> ${escapeHtml(o)}</li>`).join("")}</ul></div>${marks}</div>`;
      const space = p.draw === "graph" ? grid() : p.draw ? `<div class="pr-space"></div>` : `<div class="pr-lines" aria-hidden="true">${"<i></i>".repeat(p.m * 2 + 1)}</div>`;
      return `${insert}<div class="pr-q pr-long">${num}<div>${q}</div>${marks}<div class="pr-room">${space}</div></div>`;
    }).join("");
    return `${head}${parts}<p class="pr-total">(Total for Question ${Q.n} = ${plural(Q.marks, "mark")})</p>`;
  }).join("") + (scheme ? "" : `<p class="pr-end">Total for paper: ${spec.marks} marks</p>`);
}
