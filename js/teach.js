/* =======================================================================
   TEACH: full teaching lessons ("Learn it"), shown before a lesson's
   revision notes and exam questions ("Practise").

   A teaching lesson lives in TEACH[pointId] (js/teach-*.js):
     { mins, goal, know: [what you need first], parts: [{ h, b: [blocks] }], sum: [key points] }
   Block types (t):
     p     paragraph (x)                         key   rule box (x: text or a list of rules, optional h)
     list  bullet points (x: [])                 svg   diagram (svg, cap) drawn from the real function
     ex    worked example (lvl, q, s: [steps], a) steps are revealed one at a time: try it first
     chk   check for understanding: multiple choice (o: [], c, why) or a typed answer (v: [], why, a, hint)
     mis   misconception (w: what people think, r: what is true, why)
     table (head: [], rows: [[]])
   Text may use \( \) maths and **bold**. Teaching progress is kept in
   state.teach[pointId] = { p: parts reached, done, k: { checkKey: 1 right / 0 wrong } }.
   It never changes marks, mastery or predictions: checks here are for learning.
   ======================================================================= */
var TEACH = window.TEACH || {};
const hasTeach = (id) => !!TEACH[id];
const lessonMode = {};          // id -> "learn" | "practise" for this visit
const exStepsShown = {};        // "id|part|block" -> number of steps shown
const teachChecks = {};         // "id|part|block" -> { text, result } for typed checks this visit

function teachState(id) { return (state.teach ||= {})[id] ||= { p: 1, done: false, k: {} }; }
function currentLessonMode(id) {
  if (!hasTeach(id)) return "practise";
  return lessonMode[id] || (state.teach?.[id]?.done || (typeof lessonResult === "function" && lessonResult(id)) ? "practise" : "learn");
}
// Inline formatting: escape first, then **bold**. Maths delimiters pass through for KaTeX.
const teachText = (s) => escapeHtml(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

function lessonModeTabs(id) {
  if (!hasTeach(id)) return "";
  const m = currentLessonMode(id), T = TEACH[id], ts = state.teach?.[id];
  const learnNote = ts?.done ? "Done" : ts && ts.p > 1 ? `Part ${Math.min(ts.p, T.parts.length)} of ${T.parts.length}` : `About ${T.mins} min`;
  return `<div class="mode-tabs" role="tablist" aria-label="Lesson mode">
    <button type="button" role="tab" aria-selected="${m === "learn"}" data-mode="learn"><span class="mt-num">1</span><span><strong>Learn it</strong><small>${learnNote}</small></span></button>
    <button type="button" role="tab" aria-selected="${m === "practise"}" data-mode="practise"><span class="mt-num">2</span><span><strong>Practise</strong><small>Notes and exam questions</small></span></button>
  </div>`;
}

function teachHtml(id) {
  const T = TEACH[id], ts = teachState(id), reached = Math.min(ts.p, T.parts.length);
  const pctDone = ts.done ? 100 : Math.round((reached - 1) / T.parts.length * 100);
  const parts = T.parts.slice(0, reached).map((part, pi) => `<section class="t-part" id="t-part-${pi}" aria-labelledby="t-h-${pi}">
      <p class="t-part-num">Part ${pi + 1} of ${T.parts.length}</p>
      <h4 class="t-h" id="t-h-${pi}" tabindex="-1">${teachText(part.h)}</h4>
      ${part.b.map((b, bi) => teachBlock(id, pi, bi, b)).join("")}
    </section>`).join("");
  const last = reached >= T.parts.length;
  return `<div class="teach">
    <div class="t-intro">
      <div class="t-goal"><strong>By the end you can</strong> ${teachText(T.goal)}</div>
      ${T.know?.length ? `<details class="t-know"${ts.p > 1 ? "" : " open"}><summary>What you need first</summary><ul>${T.know.map(k => `<li>${teachText(k)}</li>`).join("")}</ul></details>` : ""}
      ${T.exam ? `<p class="t-exam muted">${teachText(T.exam)}</p>` : ""}
      <div class="t-progress" aria-hidden="true"><span style="width:${pctDone}%"></span></div>
    </div>
    ${parts}
    ${!last ? `<div class="t-next"><button type="button" class="btn primary" data-t-next>Continue to part ${reached + 1}: ${teachText(T.parts[reached].h)}</button></div>`
      : `<section class="t-summary">
          <h4>What you now know</h4><ul>${T.sum.map(s => `<li>${teachText(s)}</li>`).join("")}</ul>
          ${ts.done ? `<p class="muted">You finished this lesson. Practise it now while it's fresh, and the coach will bring it back for review.</p>` : ""}
          <div class="row"><button type="button" class="btn primary" data-t-finish>${ts.done ? "Go to practice" : "Finish and practise"}</button></div>
        </section>`}
    <p class="t-honest muted">Written by AI for this app and checked against the Pearson specification and past papers, with every worked answer recomputed independently. It has not been reviewed by a teacher or by Pearson.</p>
  </div>`;
}

function teachBlock(id, pi, bi, b) {
  const key = `${id}|${pi}|${bi}`;
  switch (b.t) {
    case "p": return `<p class="t-p">${teachText(b.x)}</p>`;
    case "key": return `<div class="box t-key">${b.h ? `<strong>${teachText(b.h)}</strong>` : ""}${Array.isArray(b.x) ? `<ul>${b.x.map(x => `<li>${teachText(x)}</li>`).join("")}</ul>` : `<div>${teachText(b.x)}</div>`}</div>`;
    case "list": return `<ul class="t-list">${b.x.map(x => `<li>${teachText(x)}</li>`).join("")}</ul>`;
    case "table": return `<div class="qtable-wrap"><table class="qtable t-table"><thead><tr>${b.head.map(h => `<th scope="col">${teachText(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${teachText(String(c))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    case "svg": return `<figure class="t-fig">${b.svg}${b.cap ? `<figcaption>${teachText(b.cap)}</figcaption>` : ""}</figure>`;
    case "mis": return `<div class="box t-mis"><p class="t-mis-w"><span class="t-tag bad">Common wrong idea</span> ${teachText(b.w)}</p><p class="t-mis-r"><span class="t-tag good">What's true</span> ${teachText(b.r)}</p>${b.why ? `<p class="t-mis-why">${teachText(b.why)}</p>` : ""}</div>`;
    case "ex": {
      const shown = exStepsShown[key] || 0, all = shown >= b.s.length;
      return `<div class="box t-ex" data-lvl="${escapeHtml(b.lvl || "")}">
        <div class="t-ex-head"><strong>Worked example</strong>${b.lvl ? `<span class="t-lvl">${escapeHtml(b.lvl)}</span>` : ""}</div>
        <p class="t-ex-q">${teachText(b.q)}</p>
        ${shown === 0 ? `<p class="muted t-try">Try it on paper first, then reveal the solution one step at a time.</p>` : ""}
        ${shown ? `<ol class="t-steps">${b.s.slice(0, shown).map(s => `<li>${teachText(s)}</li>`).join("")}</ol>` : ""}
        ${all && b.a ? `<p class="t-ans"><strong>Answer:</strong> ${teachText(b.a)}</p>` : ""}
        ${all ? "" : `<div class="row"><button type="button" class="btn" data-t-step="${key}">${shown ? "Next step" : "Show first step"}</button>${b.s.length - shown > 1 ? `<button type="button" class="btn ghost" data-t-all="${key}">Show all</button>` : ""}</div>`}
      </div>`;
    }
    case "chk": {
      const got = state.teach?.[id]?.k?.[`${pi}.${bi}`];
      if (b.o) {
        const picked = teachChecks[key]?.picked, answered = picked !== undefined;
        return `<div class="box t-chk"><div class="t-ex-head"><strong>Check your understanding</strong></div><p>${teachText(b.q)}</p>
          <div class="mcq-options">${b.o.map((o, i) => {
            const cls = !answered ? "" : i === b.c ? "right" : i === picked ? "wrong" : "dim";
            return `<button type="button" class="mcq-opt ${cls}" data-t-opt="${key}" data-i="${i}" ${answered ? "disabled" : ""}><span class="mcq-letter">${"ABCD"[i]}</span><span>${teachText(o)}</span></button>`;
          }).join("")}</div>
          ${answered ? `<div class="ms mcq-feedback ${picked === b.c ? "good" : "bad"}" role="status" tabindex="-1"><strong>${picked === b.c ? "Yes." : `Not quite: it's ${"ABCD"[b.c]}.`}</strong> ${teachText(b.why)}</div>`
            : got !== undefined ? `<p class="muted">You answered this before${got ? " and got it right" : ""}. Try it again.</p>` : ""}
        </div>`;
      }
      const st = teachChecks[key] || { text: "" }, r = st.result;
      const msg = !r ? "" : r.status === "right" ? `<div class="ms mcq-feedback good" role="status"><strong>Right.</strong> ${teachText(b.why)}</div>`
        : r.status === "unreadable" ? `<p class="ac-msg warn" role="status">Type numbers, fractions or surds, for example 3/4, 2√3 or -1.5. Separate several answers with commas.</p>`
        : `<p class="ac-msg ${r.status === "partial" ? "warn" : "bad"}" role="status">${r.status === "partial" ? `${r.matched} of ${r.of} right so far.` : "Not yet."} Have another go, or show the answer.</p>`;
      const revealedAns = st.reveal && (!r || r.status !== "right");
      return `<div class="box t-chk"><div class="t-ex-head"><strong>Check your understanding</strong></div><p>${teachText(b.q)}</p>
        <div class="answer-check"><label for="tc-${cssId(key)}">Your answer <span class="muted">${escapeHtml(b.hint || (b.v.length > 1 ? `${b.v.length} values, separated by commas` : "a number, fraction or surd"))}</span></label>
        <div class="ac-row"><input id="tc-${cssId(key)}" data-t-input="${key}" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="${escapeHtml(st.text)}">
          <button type="button" class="btn" data-t-check="${key}">Check</button></div>${msg}
        ${revealedAns ? `<div class="ms mcq-feedback" role="status"><strong>Answer: ${teachText(b.a)}.</strong> ${teachText(b.why)}</div>`
          : r?.status === "right" ? "" : `<button type="button" class="btn ghost small" data-t-reveal="${key}">Show the answer</button>`}</div>
      </div>`;
    }
  }
  return "";
}

function teachBlockAt(key) {
  const [id, pi, bi] = key.split("|");
  return { id, pi: Number(pi), bi: Number(bi), b: TEACH[id]?.parts[Number(pi)]?.b[Number(bi)] };
}
// Re-render the lesson but keep the reader where they are on the page.
function teachRerender(focusSel) {
  const y = window.scrollY;
  renderLesson();
  window.scrollTo(0, y);
  if (focusSel) $("lesson").querySelector(focusSel)?.focus?.({ preventScroll: true });
}

function initTeach() {
  const root = $("lesson");
  root.addEventListener("click", (e) => {
    const t = e.target.closest("[data-mode],[data-t-next],[data-t-finish],[data-t-step],[data-t-all],[data-t-opt],[data-t-check],[data-t-reveal]");
    if (!t) return;
    const id = state.lesson, d = t.dataset;
    if (d.mode) {
      lessonMode[id] = d.mode; renderLesson();
      root.querySelector(`[data-mode="${d.mode}"]`)?.focus({ preventScroll: true });
      return;
    }
    if (d.tNext !== undefined) {
      const ts = teachState(id); ts.p = Math.min(ts.p + 1, TEACH[id].parts.length); save();
      renderLesson();
      const h = $(`t-h-${ts.p - 1}`);
      if (h) { h.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); h.focus({ preventScroll: true }); }
      return;
    }
    if (d.tFinish !== undefined) {
      const ts = teachState(id);
      if (!ts.done) { ts.done = true; ts.doneOn = todayStr(); save(); }
      lessonMode[id] = "practise"; renderLesson(); renderLessonSelect();
      root.scrollIntoView({ block: "start" });
      return;
    }
    if (d.tStep || d.tAll) {
      const key = d.tStep || d.tAll, { b } = teachBlockAt(key);
      exStepsShown[key] = d.tAll ? b.s.length : (exStepsShown[key] || 0) + 1;
      return teachRerender(`[data-t-step="${CSS.escape(key)}"]`);
    }
    if (d.tOpt) {
      const key = d.tOpt, { id: lid, pi, bi, b } = teachBlockAt(key), i = Number(d.i);
      if (teachChecks[key]?.picked !== undefined) return;
      teachChecks[key] = { picked: i };
      teachState(lid).k[`${pi}.${bi}`] = i === b.c ? 1 : 0; save();
      return teachRerender(`[data-t-opt="${CSS.escape(key)}"] ~ .mcq-feedback, .mcq-feedback`);
    }
    if (d.tCheck) {
      const key = d.tCheck, { id: lid, pi, bi, b } = teachBlockAt(key);
      const input = root.querySelector(`[data-t-input="${CSS.escape(key)}"]`);
      const result = checkAnswer(input.value, { v: b.v, tol: b.tol ?? 0.002 });
      teachChecks[key] = { ...(teachChecks[key] || {}), text: input.value, result };
      if (result.status !== "unreadable") { teachState(lid).k[`${pi}.${bi}`] = result.status === "right" ? 1 : 0; save(); }
      return teachRerender(`[data-t-input="${CSS.escape(key)}"]`);
    }
    if (d.tReveal) {
      const key = d.tReveal, input = root.querySelector(`[data-t-input="${CSS.escape(key)}"]`);
      teachChecks[key] = { ...(teachChecks[key] || {}), text: input?.value || "", reveal: true };
      return teachRerender();
    }
  });
  root.addEventListener("input", (e) => {
    const k = e.target.dataset?.tInput;
    if (k) teachChecks[k] = { ...(teachChecks[k] || {}), text: e.target.value };
  });
  root.addEventListener("keydown", (e) => {
    const k = e.target.dataset?.tInput;
    if (k && e.key === "Enter") { e.preventDefault(); root.querySelector(`[data-t-check="${CSS.escape(k)}"]`)?.click(); }
  });
}
