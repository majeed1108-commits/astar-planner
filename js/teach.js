/* =======================================================================
   TEACH: full teaching lessons ("Learn it"), shown before a lesson's
   revision notes and exam questions ("Practise").

   A teaching lesson lives in TEACH[pointId] (js/teach-*.js):
     { mins, goal, know: [what you need first], parts: [{ h, b: [blocks] }], sum: [key points] }
   Block types (t):
     p     paragraph (x)                         key   rule box (x: text or a list of rules, optional h)
     list  bullet points (x: [])                 svg   diagram (svg, cap) drawn from the real function
     ex    worked example (lvl, q, s: [steps], a)
     chk   check for understanding: multiple choice (o: [], c, why) or a typed answer (v: [], why, a, hint)
     mis   misconception (w: what people think, r: what is true, why)
     table (head: [], rows: [[]])
   Text may use \( \) maths and **bold**.

   How a lesson is taught (the learning-science choices, in order):
   1. Warm-up (retrieval, spacing, interleaving): before a new lesson, two
      questions from earlier lessons you finished in the same subject, the
      ones you're most likely to have forgotten first. These answers count
      as evidence for those points, like any quick check.
   2. Parts unlock one at a time (segmenting), and a part's questions must
      be tried before the next part opens (retrieval while learning).
   3. Worked examples fade: the first example in a part is studied step by
      step with a prompt to predict and explain each step (self-explanation).
      Later examples in the part, and the lesson's last example, are "Your
      turn": write an answer first, then compare and rate it (generation,
      calibration).
   4. Recall before the summary: write what you remember, then tick off the
      key points you had (free recall, calibration).
   5. Finishing schedules the first spaced review through the app's memory
      model (core.js), at most a few days away, and counts as a lesson for
      the streak.
   Questions inside the lesson are answered with the teaching just above
   them, so they don't count as evidence: progress is kept in
   state.teach[pointId] = { p: parts reached, done, doneOn,
     k: { "part.block": 1 right / 0 wrong at the first try },
     y: { "part.block": 2 matched / 1 partly / 0 missed, your-turn ratings },
     r: [indexes of key points recalled] }.
   ======================================================================= */
var TEACH = window.TEACH || {};
const hasTeach = (id) => !!TEACH[id];
const lessonMode = {};          // id -> "learn" | "practise" for this visit
const exStepsShown = {};        // "id|part|block" -> number of steps shown
const teachChecks = {};         // "id|part|block" -> { text, result } for typed checks this visit

const tryText = {};             // "id|part|block" -> what you wrote for a your-turn example this visit
const recallText = {};          // id -> what you wrote in the recall box this visit
const warmCache = {};           // id -> warm-up question keys chosen for this visit
function teachState(id) {
  const ts = (state.teach ||= {})[id] ||= { p: 1, done: false, k: {} };
  ts.k ||= {}; ts.y ||= {};
  return ts;
}
// Faded worked examples: the first example in each part is studied; later
// ones in the part, and the last example of the lesson, are the learner's turn.
function exRole(id, pi, bi) {
  const T = TEACH[id], exIdx = T.parts[pi].b.map((b, i) => b.t === "ex" ? i : -1).filter(i => i >= 0);
  const lastPart = T.parts.map((p, i) => p.b.some(b => b.t === "ex") ? i : -1).filter(i => i >= 0).pop();
  const lastOfLesson = pi === lastPart && bi === exIdx[exIdx.length - 1];
  return exIdx[0] !== bi || lastOfLesson ? "try" : "study";
}
// Warm-up: up to two questions from other finished lessons in the same subject,
// most-forgotten first (lowest predicted recall, then longest since finishing).
function warmupKeys(id) {
  if (warmCache[id]) return warmCache[id];
  const subj = pointInfo(id)?.subjectKey;
  const src = Object.keys(TEACH).filter(x => x !== id && state.teach?.[x]?.done && pointInfo(x)?.subjectKey === subj);
  const r = (x) => { const v = typeof retrievability === "function" ? retrievability(x) : null; return v === null ? 0.5 : v; };
  src.sort((a, b) => r(a) - r(b) || (state.teach[a].doneOn || "").localeCompare(state.teach[b].doneOn || ""));
  const keys = src.slice(0, 2).map(x => {
    const cands = [];
    TEACH[x].parts.forEach((p, pi) => p.b.forEach((b, bi) => { if (b.t === "chk") cands.push(`w:${x}|${pi}|${bi}`); }));
    return cands[Math.floor(Math.random() * cands.length)];
  }).filter(Boolean);
  return (warmCache[id] = keys);
}
const showWarmup = (id) => { const ts = state.teach?.[id]; return !ts?.done && (!ts || ts.p === 1 || !!warmCache[id]); };
// Has this check (or your-turn example) been tried, this visit or before?
function blockTried(id, pi, bi, b, key = `${id}|${pi}|${bi}`) {
  const st = teachChecks[key], ts = state.teach?.[id];
  if (b.t === "chk") return st?.picked !== undefined || !!st?.reveal || ["right", "wrong", "partial"].includes(st?.result?.status) || (!key.startsWith("w:") && ts?.k?.[`${pi}.${bi}`] !== undefined);
  if (b.t === "ex" && exRole(id, pi, bi) === "try") return (exStepsShown[key] || 0) >= b.s.length || ts?.y?.[`${pi}.${bi}`] !== undefined;
  return true;
}
// Questions still to try before the next part (or the recall step) opens.
function partOutstanding(id, pi) {
  let n = TEACH[id].parts[pi].b.filter((b, bi) => !blockTried(id, pi, bi, b)).length;
  if (pi === 0 && showWarmup(id)) n += warmupKeys(id).filter(k => { const { b, pi: wp, bi: wb, id: src } = teachBlockAt(k); return b && !blockTried(src, wp, wb, b, k); }).length;
  return n;
}
// One score for the lesson, from first tries, your-turn ratings and recall.
function teachScore(id) {
  const ts = teachState(id), parts = [];
  const k = Object.values(ts.k); if (k.length) parts.push(k.reduce((a, b) => a + b, 0) / k.length);
  const y = Object.values(ts.y); if (y.length) parts.push(y.reduce((a, b) => a + b, 0) / (2 * y.length));
  if (ts.r) parts.push(ts.r.length / TEACH[id].sum.length);
  return parts.length ? Math.round(mean(parts) * 100) : 60;
}
function currentLessonMode(id) {
  if (!hasTeach(id)) return "practise";
  return lessonMode[id] || (state.teach?.[id]?.done || (typeof lessonResult === "function" && lessonResult(id)) ? "practise" : "learn");
}
// Inline formatting: escape first, then **bold**. Maths delimiters pass through for KaTeX.
const teachText = (s) => escapeHtml(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/(?<![*\w])\*(?=[A-Za-z&])([^*]{1,400}?)\*(?![*\w])/g, "<em>$1</em>");

function lessonModeTabs(id) {
  if (!hasTeach(id)) return "";
  const m = currentLessonMode(id), T = TEACH[id], ts = state.teach?.[id];
  const learnNote = ts?.done ? "Done" : ts && ts.p > 1 ? `Part ${Math.min(ts.p, T.parts.length)} of ${T.parts.length}` : `About ${T.mins} min`;
  return `<div class="mode-tabs" role="tablist" aria-label="Lesson mode">
    <button type="button" role="tab" aria-selected="${m === "learn"}" data-mode="learn"><span class="mt-num">1</span><span><strong>Learn it</strong><small>${learnNote}</small></span></button>
    <button type="button" role="tab" aria-selected="${m === "practise"}" data-mode="practise"><span class="mt-num">2</span><span><strong>Practice</strong><small>Notes and exam questions</small></span></button>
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
  const last = reached >= T.parts.length, left = ts.done ? 0 : partOutstanding(id, reached - 1);
  const gate = left ? `<p class="t-gate muted" role="status">Try the ${left === 1 ? "question" : `${left} questions`} above first. Getting ${left === 1 ? "it" : "them"} wrong is fine: having a go is what makes it stick.</p>` : "";
  const warm = showWarmup(id) ? warmupKeys(id) : [];
  const srs = state.srs?.[id];
  let end;
  if (!last) end = `<div class="t-next">${gate}<button type="button" class="btn primary" data-t-next ${left ? "disabled" : ""}>Continue to part ${reached + 1}: ${teachText(T.parts[reached].h)}</button></div>`;
  else if (ts.done) end = `<section class="t-summary">
      <h4>What you now know</h4><ul>${T.sum.map(x => `<li>${teachText(x)}</li>`).join("")}</ul>
      <p class="muted">You finished this lesson${srs?.due ? `. Its next review is ${srs.due <= todayStr() ? "due now" : niceDate(srs.due)}` : ""}. Practise it while it's fresh: exam questions are the best test of whether it stuck.</p>
      <div class="row"><button type="button" class="btn primary" data-t-finish>Go to practice</button></div>
    </section>`;
  else if (left) end = `<div class="t-next">${gate}<button type="button" class="btn primary" disabled>Recall the lesson</button></div>`;
  else {
    const shown = recallText[id]?.shown, had = new Set(ts.r || []);
    end = `<section class="t-recall" aria-labelledby="t-recall-h">
      <h4 class="t-h" id="t-recall-h" tabindex="-1">Before you finish: recall it</h4>
      <p>Without scrolling up, write down the key ideas from this lesson. Pulling them out of memory is what makes them last, far more than reading them again.</p>
      <label class="sr-only" for="t-recall-box">What you remember</label>
      <textarea id="t-recall-box" data-t-recall-text placeholder="Everything you can remember: rules, steps, words the mark scheme wants">${escapeHtml(recallText[id]?.text || "")}</textarea>
      ${!shown ? `<div class="row"><button type="button" class="btn" data-t-recall>Compare with the key points</button></div>`
        : `<p class="t-recall-q"><strong>Tick the points you had.</strong> Be strict: it has to be in what you wrote.</p>
          <ul class="t-had">${T.sum.map((x, i) => `<li><label><input type="checkbox" data-t-had="${i}" ${had.has(i) ? "checked" : ""}><span>${teachText(x)}</span></label></li>`).join("")}</ul>
          <div class="row"><button type="button" class="btn primary" data-t-finish>Finish and plan my first review</button></div>`}
    </section>`;
  }
  return `<div class="teach">
    <div class="t-intro">
      <div class="t-goal"><strong>By the end you can</strong> ${teachText(T.goal)}</div>
      ${T.know?.length ? `<details class="t-know"${ts.p > 1 || warm.length ? "" : " open"}><summary>What you need first</summary><ul>${T.know.map(k => `<li>${teachText(k)}</li>`).join("")}</ul></details>` : ""}
      ${T.exam ? `<p class="t-exam muted">${teachText(T.exam)}</p>` : ""}
      <div class="t-progress" aria-hidden="true"><span style="width:${pctDone}%"></span></div>
    </div>
    ${warm.length ? `<section class="t-warm" aria-labelledby="t-warm-h"><h4 class="t-h" id="t-warm-h">Warm-up from earlier lessons</h4>
      <p class="muted">Two quick questions from lessons you've finished, picked because they're the ones you're most likely to be forgetting. No notes: recalling it now, just as it starts to fade, makes it last longer.</p>
      ${warm.map(k => { const w = teachBlockAt(k); return teachBlock(w.id, w.pi, w.bi, w.b, k); }).join("")}</section>` : ""}
    ${parts}
    ${end}
    <p class="t-honest muted">Written by AI for this app and checked against the Pearson specification and past papers, with every worked answer recomputed independently. It has not been reviewed by a teacher or by Pearson.</p>
  </div>`;
}

function teachBlock(id, pi, bi, b, key = `${id}|${pi}|${bi}`) {
  const warm = key.startsWith("w:");
  switch (b.t) {
    case "p": return `<p class="t-p">${teachText(b.x)}</p>`;
    case "key": return `<div class="box t-key">${b.h ? `<strong>${teachText(b.h)}</strong>` : ""}${Array.isArray(b.x) ? `<ul>${b.x.map(x => `<li>${teachText(x)}</li>`).join("")}</ul>` : `<div>${teachText(b.x)}</div>`}</div>`;
    case "list": return `<ul class="t-list">${b.x.map(x => `<li>${teachText(x)}</li>`).join("")}</ul>`;
    case "table": return `<div class="qtable-wrap"><table class="qtable t-table" style="--cols:${b.head.length}"><thead><tr>${b.head.map(h => `<th scope="col">${teachText(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${teachText(String(c))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    case "svg": return `<figure class="t-fig">${b.svg}${b.cap ? `<figcaption>${teachText(b.cap)}</figcaption>` : ""}</figure>`;
    case "mis": return `<div class="box t-mis"><p class="t-mis-w"><span class="t-tag bad">Common wrong idea</span> ${teachText(b.w)}</p><p class="t-mis-r"><span class="t-tag good">What's true</span> ${teachText(b.r)}</p>${b.why ? `<p class="t-mis-why">${teachText(b.why)}</p>` : ""}</div>`;
    case "ex": {
      const shown = exStepsShown[key] || 0, all = shown >= b.s.length, lvl = b.lvl ? `<span class="t-lvl">${escapeHtml(b.lvl)}</span>` : "";
      const steps = shown ? `<ol class="t-steps">${b.s.slice(0, shown).map(x => `<li>${teachText(x)}</li>`).join("")}</ol>` : "";
      const ans = all && b.a ? `<p class="t-ans"><strong>Answer:</strong> ${teachText(b.a)}</p>` : "";
      if (exRole(id, pi, bi) === "study") return `<div class="box t-ex" data-lvl="${escapeHtml(b.lvl || "")}">
        <div class="t-ex-head"><strong>Worked example</strong>${lvl}</div>
        <p class="t-ex-q">${teachText(b.q)}</p>
        ${!all ? `<p class="muted t-try">${shown ? "Before the next step: what should it be, and why?" : "Study this one. Before each step appears, say what you think comes next; after it, explain to yourself why it works."}</p>` : ""}
        ${steps}${ans}
        ${all ? "" : `<div class="row"><button type="button" class="btn" data-t-step="${key}">${shown ? "Next step" : "Show first step"}</button>${b.s.length - shown > 1 ? `<button type="button" class="btn ghost" data-t-all="${key}">Show all</button>` : ""}</div>`}
      </div>`;
      const rated = state.teach?.[id]?.y?.[`${pi}.${bi}`];
      const RATE = [["Missed it", 0], ["Partly", 1], ["Matched it", 2]];
      return `<div class="box t-ex t-turn" data-lvl="${escapeHtml(b.lvl || "")}">
        <div class="t-ex-head"><strong>Your turn</strong>${lvl}</div>
        <p class="t-ex-q">${teachText(b.q)}</p>
        <label class="sr-only" for="tt-${cssId(key)}">Your answer</label>
        <textarea id="tt-${cssId(key)}" data-t-try="${key}" placeholder="Write your answer here, or on paper, before you look">${escapeHtml(tryText[key] || "")}</textarea>
        ${all ? `<p class="t-model"><strong>Model answer</strong></p>${steps}${ans}
          <div class="t-rate" role="group" aria-label="How did your answer compare?"><span>How did yours compare?</span>${RATE.map(([l, v]) => `<button type="button" class="btn small ${rated === v ? "on" : ""}" aria-pressed="${rated === v}" data-t-rate="${key}" data-r="${v}">${l}</button>`).join("")}</div>
          ${rated === undefined ? "" : `<p class="muted t-rate-msg" role="status">${rated === 2 ? "Good. Check the wording too: mark schemes reward the exact terms in the model answer." : "Read the model answer once more, then cover it and write it again from memory. That second try is where it sticks."}</p>`}`
        : `<div class="row"><button type="button" class="btn" data-t-all="${key}">Compare with the model answer</button></div>`}
      </div>`;
    }
    case "chk": {
      const got = warm ? undefined : state.teach?.[id]?.k?.[`${pi}.${bi}`];
      const chkHead = `<div class="t-ex-head"><strong>${warm ? "Recall" : "Check your understanding"}</strong>${warm ? `<span class="t-lvl">${escapeHtml(LESSONS[id]?.title || "")}</span>` : ""}</div>`;
      if (b.o) {
        const picked = teachChecks[key]?.picked, answered = picked !== undefined;
        return `<div class="box t-chk">${chkHead}<p>${teachText(b.q)}</p>
          <div class="mcq-options">${b.o.map((o, i) => {
            const cls = !answered ? "" : i === b.c ? "right" : i === picked ? "wrong" : "dim";
            return `<button type="button" class="mcq-opt ${cls}" data-t-opt="${key}" data-i="${i}" ${answered ? "disabled" : ""}><span class="mcq-letter">${"ABCD"[i]}</span><span>${teachText(o)}</span></button>`;
          }).join("")}</div>
          ${answered ? `<div class="ms mcq-feedback ${picked === b.c ? "good" : "bad"}" role="status" tabindex="-1"><strong>${picked === b.c ? "Yes." : `Not quite: it's ${"ABCD"[b.c]}.`}</strong> ${teachText(b.why)}</div>`
            : got !== undefined ? `<p class="muted">You answered this before${got ? " and got it right" : ""}. Try it again from memory.</p>` : ""}
        </div>`;
      }
      const st = teachChecks[key] || { text: "" }, r = st.result;
      const msg = !r ? "" : r.status === "right" ? `<div class="ms mcq-feedback good" role="status"><strong>Right.</strong> ${teachText(b.why)}</div>`
        : r.status === "unreadable" ? `<p class="ac-msg warn" role="status">Type numbers, fractions or surds, for example 3/4, 2√3 or -1.5. Separate several answers with commas.</p>`
        : `<p class="ac-msg ${r.status === "partial" ? "warn" : "bad"}" role="status">${r.status === "partial" ? `${r.matched} of ${r.of} right so far.` : "Not yet."} Have another go, or show the answer.</p>`;
      const revealedAns = st.reveal && (!r || r.status !== "right");
      return `<div class="box t-chk">${chkHead}<p>${teachText(b.q)}</p>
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
  const [id, pi, bi] = key.replace(/^w:/, "").split("|");
  return { id, pi: Number(pi), bi: Number(bi), b: TEACH[id]?.parts[Number(pi)]?.b[Number(bi)] };
}
// Re-render the lesson but keep the reader where they are on the page.
function teachRerender(focusSel) {
  const y = window.scrollY;
  renderLesson();
  window.scrollTo(0, y);
  if (focusSel) $("lesson").querySelector(focusSel)?.focus?.({ preventScroll: true });
}

// Record an answer to a check. Warm-up answers (from an earlier lesson, from memory) are
// evidence for that lesson's point; answers inside the lesson keep only the first try.
function teachAnswered(key, right, said) {
  const { id, pi, bi, b } = teachBlockAt(key);
  if (key.startsWith("w:")) {
    recordAnswer(id, right ? 1 : 0, 1, "recall", b.o ? { k: "mcq" } : {}, null);
    if (typeof checkMilestones === "function") checkMilestones();
  } else {
    const k = teachState(id).k, kk = `${pi}.${bi}`;
    if (!(kk in k)) k[kk] = right ? 1 : 0;
  }
  logEvent("chk", { id, q: `${pi}.${bi}`, ok: right ? 1 : 0, a: logText(said), w: "lesson" });
  save();
}
// Finishing: plan the first spaced review (a few days at most, sooner if it was hard)
// unless the point is already being reviewed, and count it as a lesson for the streak.
function finishTeach(id) {
  const ts = teachState(id);
  if (ts.done) return null;
  ts.done = true; ts.doneOn = todayStr();
  const score = teachScore(id);
  logEvent("les", { id, score });
  if (!state.srs[id]?.last) updateSrs(id, Math.min(score, 80));
  logActivity({ lessons: 1, subjectKey: pointInfo(id)?.subjectKey });
  if (typeof checkMilestones === "function") checkMilestones();
  save();
  return state.srs[id]?.due || null;
}

function initTeach() {
  const root = $("lesson");
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.addEventListener("click", (e) => {
    const t = e.target.closest("[data-mode],[data-t-next],[data-t-finish],[data-t-step],[data-t-all],[data-t-opt],[data-t-check],[data-t-reveal],[data-t-rate],[data-t-recall]");
    if (!t || t.disabled) return;
    const id = state.lesson, d = t.dataset;
    if (d.mode) {
      lessonMode[id] = d.mode; renderLesson();
      root.querySelector(`[data-mode="${d.mode}"]`)?.focus({ preventScroll: true });
      return;
    }
    if (d.tNext !== undefined) {
      const ts = teachState(id);
      if (partOutstanding(id, Math.min(ts.p, TEACH[id].parts.length) - 1)) return;
      ts.p = Math.min(ts.p + 1, TEACH[id].parts.length); save();
      renderLesson();
      const h = $(`t-h-${ts.p - 1}`);
      if (h) { h.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" }); h.focus({ preventScroll: true }); }
      return;
    }
    if (d.tRecall !== undefined) {
      recallText[id] = { text: root.querySelector("[data-t-recall-text]")?.value || "", shown: true };
      teachState(id).r ||= []; save();
      return teachRerender("[data-t-had]");
    }
    if (d.tFinish !== undefined) {
      const due = finishTeach(id);
      lessonMode[id] = "practise"; renderLesson(); renderLessonSelect();
      root.scrollIntoView({ block: "start" });
      if (due) toast(`Lesson learnt. First review ${due <= todayStr() ? "today" : niceDate(due)}: the coach will bring it back then.`, "good");
      return;
    }
    if (d.tStep || d.tAll) {
      const key = d.tStep || d.tAll, { b } = teachBlockAt(key);
      exStepsShown[key] = d.tAll ? b.s.length : (exStepsShown[key] || 0) + 1;
      return teachRerender(d.tStep ? `[data-t-step="${CSS.escape(key)}"]` : `[data-t-rate="${CSS.escape(key)}"]`);
    }
    if (d.tRate) {
      const { id: lid, pi, bi } = teachBlockAt(d.tRate);
      teachState(lid).y[`${pi}.${bi}`] = Number(d.r); save();
      return teachRerender(`[data-t-rate="${CSS.escape(d.tRate)}"][data-r="${d.r}"]`);
    }
    if (d.tOpt) {
      const key = d.tOpt, { b } = teachBlockAt(key), i = Number(d.i);
      if (teachChecks[key]?.picked !== undefined) return;
      teachChecks[key] = { picked: i };
      teachAnswered(key, i === b.c, b.o[i]);
      return teachRerender(`[data-t-opt="${CSS.escape(key)}"] ~ .mcq-feedback, .mcq-feedback`);
    }
    if (d.tCheck) {
      const key = d.tCheck, { b } = teachBlockAt(key);
      const input = root.querySelector(`[data-t-input="${CSS.escape(key)}"]`);
      const result = checkAnswer(input.value.replace(/\s*%\s*$/, ""), { v: b.v, tol: b.tol ?? 0.002 });
      const first = !teachChecks[key]?.result || teachChecks[key].result.status === "unreadable";
      teachChecks[key] = { ...(teachChecks[key] || {}), text: input.value, result };
      if (result.status !== "unreadable" && first && !teachChecks[key].reveal) teachAnswered(key, result.status === "right", input.value);
      return teachRerender(`[data-t-input="${CSS.escape(key)}"]`);
    }
    if (d.tReveal) {
      const key = d.tReveal, input = root.querySelector(`[data-t-input="${CSS.escape(key)}"]`);
      const tried = teachChecks[key]?.result && teachChecks[key].result.status !== "unreadable";
      teachChecks[key] = { ...(teachChecks[key] || {}), text: input?.value || "", reveal: true };
      if (!tried) teachAnswered(key, false, "Showed the answer");   // giving up counts as not knowing it yet
      return teachRerender();
    }
  });
  root.addEventListener("input", (e) => {
    const ds = e.target.dataset || {};
    if (ds.tInput) teachChecks[ds.tInput] = { ...(teachChecks[ds.tInput] || {}), text: e.target.value };
    if (ds.tTry) tryText[ds.tTry] = e.target.value;
    if (ds.tRecallText !== undefined) recallText[state.lesson] = { ...(recallText[state.lesson] || {}), text: e.target.value };
  });
  root.addEventListener("change", (e) => {
    const i = e.target.dataset?.tHad;
    if (i === undefined) return;
    const ts = teachState(state.lesson), set = new Set(ts.r || []);
    e.target.checked ? set.add(Number(i)) : set.delete(Number(i));
    ts.r = [...set].sort((a, b) => a - b); save();
  });
  root.addEventListener("keydown", (e) => {
    const k = e.target.dataset?.tInput;
    if (k && e.key === "Enter") { e.preventDefault(); root.querySelector(`[data-t-check="${CSS.escape(k)}"]`)?.click(); }
  });
}
