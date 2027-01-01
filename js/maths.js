/* =======================================================================
   MATHS SUPPORT: notation and answer checking.

   Notation: lesson text writes maths between \( and \) (inline) or \[ and \]
   (on its own line). KaTeX, bundled in vendor/katex and cached for offline
   use, turns it into proper notation. It loads the first time maths appears
   on screen, so Biology and Chemistry never pay for it.

   Answer checking: a maths question can carry check: { v: [numbers], tol }.
   You type your final answer and the app compares the numbers. It accepts
   fractions, surds, π and e, so "3√2", "-5/2" and "2pi/3" all work. It only
   checks the final value; method marks still come from the mark scheme.
   ======================================================================= */

/* ---------- Notation ---------- */
const MATH_DELIMS = [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }];
let katexState = "none";          // none, loading, ready, failed
const katexWaiting = new Set();
const hasMath = (s) => typeof s === "string" && (s.includes("\\(") || s.includes("\\["));

function loadKatex() {
  if (katexState !== "none") return;
  katexState = "loading";
  const css = document.createElement("link");
  css.rel = "stylesheet"; css.href = "vendor/katex/katex.min.css";
  document.head.appendChild(css);
  const add = (src) => new Promise((ok, fail) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = fail; document.head.appendChild(s); });
  add("vendor/katex/katex.min.js").then(() => add("vendor/katex/auto-render.min.js")).then(() => {
    katexState = "ready";
    katexWaiting.forEach(el => renderMath(el));
    katexWaiting.clear();
  }).catch(() => { katexState = "failed"; });
}

function renderMath(el) {
  if (!el || !el.isConnected || !hasMath(el.textContent)) return;
  if (katexState !== "ready") { katexWaiting.add(el); loadKatex(); return; }
  try {
    window.renderMathInElement(el, { delimiters: MATH_DELIMS, throwOnError: false, ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option", "input"] });
  } catch (e) { /* leave the plain text if anything goes wrong */ }
}

// Any maths that appears anywhere is rendered as soon as it lands on the page.
function watchMath() {
  let queued = new Set(), frame = 0;
  const flush = () => { frame = 0; const els = [...queued]; queued = new Set(); els.forEach(renderMath); };
  new MutationObserver((list) => {
    for (const m of list) {
      const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (!t || t.closest(".katex")) continue;
      if (hasMath(t.textContent)) queued.add(t);
    }
    if (queued.size && !frame) frame = requestAnimationFrame(flush);
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  renderMath(document.body);
}

// For places that need plain text (titles in a select, notifications): turn simple notation into readable text.
function mathToText(s) {
  const simple = (t) => /^[\w.√π]+$/.test(t) || /^√\([^()]*\)$/.test(t);
  let t = String(s).replace(/\\\(|\\\)|\\\[|\\\]/g, "").replace(/\\[dt]frac/g, "\\frac")
    .replace(/\\(left|right|,|;|!|displaystyle)/g, "").replace(/\\(mathbf|overrightarrow|mathrm|text|operatorname)\{([^{}]*)\}/g, "$2")
    .replace(/\\pi/g, "π").replace(/\\theta/g, "θ").replace(/\\alpha/g, "α").replace(/\\lambda/g, "λ").replace(/\\mu/g, "μ")
    .replace(/\\times/g, "×").replace(/\\cdot/g, "·").replace(/\\pm/g, "±").replace(/\\approx/g, "≈").replace(/\\infty/g, "∞")
    .replace(/\\leq?/g, "≤").replace(/\\geq?/g, "≥").replace(/\\neq/g, "≠").replace(/\\ldots/g, "…").replace(/\\(sin|cos|tan|ln|log|sec|cot|cosec|arcsin|arccos|arctan)/g, "$1");
  // innermost braces first, so nested fractions and roots come out right
  for (let k = 0; k < 6; k++) {
    const before = t;
    t = t.replace(/\\sqrt\{([^{}]*)\}/g, "√($1)").replace(/\^\{([^{}]*)\}/g, (m, e) => simple(e) ? "^" + e : "^(" + e + ")")
      .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, (m, n, d, off, str) => {
        const f = (simple(n) ? n : "(" + n + ")") + "/" + (simple(d) ? d : "(" + d + ")");
        return /(ln|log|sin|cos|tan|sec|cot|cosec)\s*$/.test(str.slice(0, off)) ? "(" + f + ")" : f;
      });
    if (t === before) break;
  }
  return t.replace(/[{}]/g, "").replace(/\s+/g, " ").trim();
}

/* ---------- Reading a typed answer ---------- */
// Parses one expression with + - × ÷ ^, brackets, √, π, e, sqrt, ln, log and implied multiplication.
function parseMathValue(src) {
  let s = String(src).toLowerCase().replace(/\s+/g, "")
    .replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-").replace(/π|pi/g, "p").replace(/√|sqrt/g, "r")
    .replace(/²/g, "^2").replace(/³/g, "^3");
  s = s.replace(/^[a-zθ]\w*=/, "");                 // "x=3" -> "3"
  let i = 0;
  const peek = () => s[i], eat = (c) => { if (s[i] === c) { i++; return true; } return false; };
  const startsFactor = () => /[0-9.(pre]/.test(s[i] || "") || s.startsWith("ln", i) || s.startsWith("log", i);
  function expr() { let v = term(); for (;;) { if (eat("+")) v += term(); else if (eat("-")) v -= term(); else return v; } }
  function term() {
    let v = unary();
    for (;;) {
      if (eat("*")) v *= unary();
      else if (eat("/")) v /= unary();
      else if (startsFactor()) v *= unary();      // implied: 3√2, 2p, 4(x)
      else return v;
    }
  }
  function unary() { if (eat("-")) return -unary(); if (eat("+")) return unary(); return power(); }
  function power() { const b = atom(); if (eat("^")) return Math.pow(b, unary()); return b; }
  function atom() {
    if (eat("(")) { const v = expr(); if (!eat(")")) throw 0; return v; }
    if (s.startsWith("ln", i)) { i += 2; return Math.log(power()); }
    if (s.startsWith("log", i)) { i += 3; return Math.log10(power()); }
    if (eat("r")) return Math.sqrt(power());
    if (eat("p")) return Math.PI;
    if (eat("e")) return Math.E;
    const m = /^\d*\.?\d+(e[+-]?\d+)?/.exec(s.slice(i));
    if (!m) throw 0;
    i += m[0].length;
    return Number(m[0]);
  }
  const v = expr();
  if (i !== s.length || !Number.isFinite(v)) throw 0;
  return v;
}
// "x = 3 or x = -2.5" / "3, -5/2" / "(2, 17) and (-3, 2)" / "65.9°" / "t = 34.7 days" -> numbers
const MATH_WORDS = /^(ln|log|sqrt|pi|e)$/i;
function parseAnswerItem(p) {
  const tries = [p];
  const noUnit = p.replace(/(\d|\))\s*[a-z][a-z²³⁻¹\/\s]*$/i, (m, d) => MATH_WORDS.test(m.slice(1).trim()) ? m : d);
  tries.push(noUnit);
  const afterEq = noUnit.split("=").pop();
  tries.push(afterEq, afterEq.replace(/^\s*[a-z][a-z\s]*?\s+(?=[-+\d.(√π])/i, (m) => MATH_WORDS.test(m.trim()) ? m : ""));
  for (const t of tries) { try { return parseMathValue(t); } catch (e) { /* next */ } }
  throw 0;
}
// "3x - 2y + 3 = 0" -> [3, -2, 3], for answers asked in the form ax + by + c = 0
function lineCoefficients(t) {
  const m = /^\s*([^=]*[xy][^=]*)=\s*0\s*$/i.exec(t);
  if (!m) return null;
  const c = { x: 0, y: 0, k: 0 };
  const terms = m[1].replace(/\s+/g, "").replace(/[−–]/g, "-").match(/[+-]?[^+-]+/g) || [];
  for (const term of terms) {
    const v = /^([+-]?)([\d.\/]*)([xy]?)$/i.exec(term);
    if (!v) return null;
    let n = v[2] === "" ? 1 : parseMathValue(v[2]); if (v[1] === "-") n = -n;
    c[(v[3] || "k").toLowerCase()] += n;
  }
  return [c.x, c.y, c.k];
}
// "x^2 + 5x + 49 = 0" or "7x² + 5x + 7 = 0" -> [p, q] in x² + px + q = 0, for answers asked as a quadratic equation
function quadraticCoefficients(t) {
  const m = /^\s*([^=]*x[^=]*)=\s*0\s*$/i.exec(t);
  if (!m) return null;
  const c = [0, 0, 0];   // x², x, constant
  const terms = m[1].replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/²/g, "^2").replace(/\*/g, "").match(/[+-]?[^+-]+/g) || [];
  for (const term of terms) {
    const v = /^([+-]?)([\d.\/]*)(x(\^2)?)?$/i.exec(term);
    if (!v || (v[2] === "" && !v[3])) return null;
    let n = v[2] === "" ? 1 : parseMathValue(v[2]); if (v[1] === "-") n = -n;
    c[v[4] ? 0 : v[3] ? 1 : 2] += n;
  }
  return c[0] ? [c[1] / c[0], c[2] / c[0]] : null;
}
// "3 - 2i" -> [3, -2]; "2i" -> [0, 2]; "-5/17 - 14/17i" or "-5/17 - 14i/17" -> [-5/17, -14/17]
function complexParts(p) {
  let t = p.split("=").pop().replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/(\d)i\/(\d+)/g, "$1/$2i");
  if (!/i$/i.test(t)) return null;
  t = t.slice(0, -1).replace(/\*$/, "");
  let k = -1;   // where the imaginary part starts: the last + or - that isn't a leading sign, a power or a bracket
  for (let j = t.length - 1; j > 0; j--) if ((t[j] === "+" || t[j] === "-") && !/[e^(*\/]/i.test(t[j - 1])) { k = j; break; }
  const imS = k > 0 ? t.slice(k) : t;
  const im = imS === "" || imS === "+" ? 1 : imS === "-" ? -1 : parseMathValue(imS);
  return [k > 0 ? parseMathValue(t.slice(0, k)) : 0, im];
}
function parseAnswerList(text, check = {}) {
  let t = String(text).replace(/[°º]/g, "").replace(/≈/g, "=").replace(/<=/g, "≤").replace(/>=/g, "≥");
  if (check.form === "quadratic") try { const qc = quadraticCoefficients(t); if (qc) return qc; } catch (e) { /* not an equation */ }
  try { const lc = lineCoefficients(t); if (lc) return lc; } catch (e) { /* not a line */ }
  if (/[<>≤≥]/.test(t))                                  // "4 < x < 6", "x < -1 or x > 3" -> the critical values
    t = t.replace(/[<>≤≥]/g, ",").replace(/(^|[\s,])[a-zθ](?=\s*(,|$))/gi, "$1");
  t = t.replace(/[A-Za-z]?\(([^()]*,[^()]*)\)/g, " $1 ");  // coordinates: (2, 17) or P(1, 2, 3)
  const parts = t.split(/,|;|\bor\b|\band\b/i).map(x => x.trim()).filter(Boolean);
  const vals = [];
  for (const p of parts.flatMap(p => p.includes("±") ? [p.replace("±", "+"), p.replace("±", "-")] : [p])) {
    try {
      const z = check.complex ? complexParts(p) : null;   // complex answers give their real and imaginary parts
      if (z) vals.push(...z); else vals.push(parseAnswerItem(p));
    } catch (e) { return null; }
  }
  return vals.length ? vals : null;
}
// Compares the typed numbers with the answer, in any order. Tolerance is relative to the size of each answer.
function checkAnswer(text, check) {
  if (check.unit !== undefined && typeof checkPhysics === "function") return checkPhysics(text, check);   // physics: units and significant figures
  const got = parseAnswerList(text, check);
  if (!got) return { status: "unreadable" };
  const want = check.v.slice(), tol = check.tol ?? 0.005;
  const near = (a, b) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));
  const left = want.slice(); let matched = 0;
  got.forEach(g => { const k = left.findIndex(w => near(g, w)); if (k >= 0) { left.splice(k, 1); matched++; } });
  if (matched === want.length && got.length === want.length) return { status: "right" };
  if (matched > 0) return { status: "partial", matched, of: want.length, extra: got.length - matched };
  return { status: "wrong" };
}

const answerChecks = {};   // qid -> { text, result } for this session only
function answerCheckHtml(qid, q) {
  if (!q.check) return "";
  if (q.check.unit !== undefined && typeof physicsCheckHtml === "function") return physicsCheckHtml(qid, q);
  const st = answerChecks[qid] || { text: "" };
  const r = st.result;
  const msg = !r ? "" : r.status === "right" ? `<p class="ac-msg good" role="status">${icon("check", 16)} That matches the answer. Now check your method against the mark scheme.</p>`
    : r.status === "partial" ? `<p class="ac-msg warn" role="status">${r.matched} of ${r.of} value${r.of === 1 ? "" : "s"} right${r.extra > 0 ? ", plus extra values that shouldn't be there" : ""}. Check your working.</p>`
    : r.status === "wrong" ? `<p class="ac-msg bad" role="status">Not the answer yet. Look for a slip, then try again or check the mark scheme.</p>`
    : `<p class="ac-msg warn" role="status">Type numbers, fractions or surds, for example 3/4, 2√3, 5pi/6 or 1.25. Separate several answers with commas.</p>`;
  return `<div class="answer-check">
    <label for="ac-${cssId(qid)}">Final answer${q.check.v.length > 1 ? "s" : ""} <span class="muted">${escapeHtml(q.check.hint || (q.check.v.length > 1 ? `${q.check.v.length} values, separated by commas` : "a number, fraction or surd"))}</span></label>
    <div class="ac-row"><input id="ac-${cssId(qid)}" data-ac-input="${qid}" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="${escapeHtml(st.text)}">
      <button class="btn" data-ac-check="${qid}">Check</button></div>${msg}</div>`;
}
const cssId = (s) => String(s).replace(/[^a-z0-9]/gi, "-");

function initAnswerChecks() {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ac-check]");
    if (!b || b.closest(".prelock")) return;   // before the answer is locked, it isn't checked
    const qid = b.dataset.acCheck, [id, qi] = qid.split("#"), q = LESSONS[id]?.questions[qi];
    const input = document.querySelector(`[data-ac-input="${CSS.escape(qid)}"]`);
    if (!q || !input) return;
    answerChecks[qid] = { text: input.value, result: checkAnswer(input.value, q.check) };
    const box = b.closest(".answer-check");
    box.outerHTML = answerCheckHtml(qid, q);
    document.querySelector(`[data-ac-input="${CSS.escape(qid)}"]`)?.focus();
  });
  document.addEventListener("keydown", (e) => {
    const inp = e.target.closest?.("[data-ac-input]");
    if (inp && e.key === "Enter") { e.preventDefault(); document.querySelector(`[data-ac-check="${CSS.escape(inp.dataset.acInput)}"]`)?.click(); }
  });
  document.addEventListener("input", (e) => {
    const inp = e.target.closest?.("[data-ac-input]");
    if (inp) answerChecks[inp.dataset.acInput] = { ...(answerChecks[inp.dataset.acInput] || {}), text: inp.value };
  });
}

// Pearson's mark types, explained once under each maths mark scheme.
// Long written answers (q.levels) are level-marked in the real exam, so say how.
function msLegend(q) {
  if (q.levels === "physics") return `<p class="ms-legend muted">Pearson marks this as up to 4 marks for the points you make (6 points: 4 marks, 4 or 5: 3, 2 or 3: 2, 1: 1) plus up to 2 marks for an answer that is clearly structured, with linked lines of reasoning all the way through. Tick the points you made.</p>`;
  if (q.levels) return `<p class="ms-legend muted">Indicative content. In the exam this is marked in levels: a few relevant points (1–2 marks), several linked points (3–4), or a clear, linked answer covering the whole question with a reasoned conclusion where one is asked for (5–6). Tick the points you made, then judge the level.</p>`;
  return q.kind && q.ms.some(m => /^d?[MAB]\d/.test(m)) ? `<p class="ms-legend muted">M: method (earned even with a slip) · A: accuracy (needs the method mark) · B: stands alone</p>` : "";
}

// A question's text, plus its data table when it has one (q.table = { cap, head: [], rows: [[]] }).
function questionHtml(q) {
  const t = q.table;
  return escapeHtml(q.q).replace(/\n/g, "<br>") + (t ? `<span class="qtable-wrap"><table class="qtable">${t.cap ? `<caption>${escapeHtml(t.cap)}</caption>` : ""}<thead><tr>${t.head.map(h => `<th scope="col">${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(String(c))}</td>`).join("")}</tr>`).join("")}</tbody></table></span>` : "") + (q.svg ? `<span class="qfig">${q.svg}</span>` : "");
}
// The same as plain text, for the AI tutor.
function questionText(q) {
  const t = q.table;
  return q.q + (t ? `\n${t.cap ? t.cap + "\n" : ""}${t.head.join(" | ")}\n${t.rows.map(r => r.join(" | ")).join("\n")}` : "");
}

// Examiner's notes (q.guide): what else is allowed, and what doesn't count.
const guideHtml = (q) => q.guide?.length ? `<div class="ms-guide"><strong>Additional guidance</strong><ul>${q.guide.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul></div>` : "";
// Final answer and full worked solution, shown with the mark scheme.
function solutionHtml(q) {
  const more = guideHtml(q) + (q.figA ? `<p class="muted small">A full-mark diagram:</p><span class="qfig">${q.figA}</span>` : "");
  if (!q.ans && !q.worked) return more;
  return `${more}${q.ans ? `<p class="ms-answer"><strong>Answer:</strong> ${escapeHtml(q.ans)}</p>` : ""}
    ${q.worked ? `<details class="worked"><summary>Full worked solution</summary><ol>${q.worked.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ol></details>` : ""}`;
}

// A worked example inside a lesson: the question, then each step.
function workedExampleHtml(ex) {
  return `<div class="box example"><strong>Worked example</strong><p>${escapeHtml(ex.q)}</p><ol>${ex.steps.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ol></div>`;
}
