/* -----------------------------------------------------------------------
   LEARN BY QUIZ (v6.38): a whole lesson as questions, one at a time.
   Content: QUIZ[pointId] = { mins, goal, cards } in js/quiz-chem-u1.js.
   A card: { k key, t type, g stage (gcse | new | why | build | mix | explain | exam),
   y why it works, e why it earns marks, r real questions that use the skill ["2025-06|5"], n how many number
   sets it has, mk(i) → the question using set i }.
   Types (what mk returns, besides in: teaching line, eg: a worked example shown before a new method, also: another accepted way):
     m  choose one      { q, o: [[option, why], ...] }, the right one first
     n  type a number   { q, v, tol?, hint, work: [], slips: [[value, why]] }
     f  find the mistake{ q, lines, bad: index or -1 for none, why, then: an m or n }
     t  tell apart      { q, cats, items: [[text, category index, clue]], sum }
     w  choose all      { q, items: [[text, 1 or 0, why]], sum }
     e  exam question   { q, marks, ms: [[line, key of the card that taught it]] }
   A card is cleared only when you get it right without a slip. Until then it
   comes back a few questions later with different numbers, or shuffled.
   Progress is state.qz[pointId]; the question on screen lives in quizRuns.
   ----------------------------------------------------------------------- */
const quizOpen = {};   // pointId -> true while the quiz is showing
const quizRuns = {};   // pointId -> the queue and the card on screen
const QUIZ_SITTING = 8;   // offer a stopping point after this many cleared in one visit, about 10 minutes
const QUIZ_BACK = 3;   // a missed card returns after this many others
const QUIZ_STAGES = { gcse: "GCSE basics", new: "New idea", mix: "Tell them apart", why: "Why it works", build: "Build it up", explain: "Explain it", exam: "Full exam question" };

const hasQuiz = (id) => typeof QUIZ !== "undefined" && Object.hasOwn(QUIZ, id);
const quizIsOpen = (id) => !!quizOpen[id] && hasQuiz(id);
const quizCard = (id, k) => QUIZ[id].cards.find(c => c.k === k);
const quizText = (s) => teachText(s).replace(/\n/g, "<br>");
function quizRec(id) {
  const r = (state.qz ||= {})[id] ||= {};
  r.f ||= {}; r.ok ||= {}; r.m ||= {}; r.runs ||= 0;   // first try, cleared, times missed, times restarted
  return r;
}

/* ---------- Reading a typed number ---------- */
// "1.5 x 10^23", "1.5e23", "1.5×10²³ atoms", "60 000", "2.65 g" → { v, sf }, or null.
function quizNumber(text) {
  const sup = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  let t = String(text || "").trim().replace(/[−–]/g, "-").replace(/10([⁻⁺]?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, m, d) => `10^${m === "⁻" ? "-" : ""}${[...d].map(c => sup.indexOf(c)).join("")}`);
  t = t.replace(/^.*=/, "").trim();
  const m = t.match(/^(-?(?:\d[\d ,]*(?:\.\d*)?|\.\d+))\s*(?:(?:e|(?:x|×|\*|·|⋅)\s*10\s*\^?)\s*\(?\s*([+-]?\d+)\s*\)?)?(.*)$/i);
  if (!m) return null;
  let a = m[1].trim();
  if (/^-?\d+,\d+$/.test(a) && !/,\d{3}$/.test(a)) a = a.replace(",", ".");
  a = a.replace(/[ ,]/g, "");
  if (/^\s*(?:[\d.]|[\/÷×*^+-]\s*\d|x\s*\d)/i.test(m[3])) return null;   // a sum, not an answer
  const v = Number(a) * 10 ** Number(m[2] || 0);
  if (!Number.isFinite(v)) return null;
  const digits = a.replace(/^-/, "").replace(".", "").replace(/^0+/, "");
  return { v, sf: digits.length || 1 };
}
const quizNear = (a, b, tol) => a === b || Math.abs(a - b) <= tol * Math.abs(b);
// right | coarse (1 significant figure) | wrong, with the slip that gives that number
function quizMark(x, text) {
  const got = quizNumber(text);
  if (!got) return { st: "unreadable" };
  if (quizNear(got.v, x.v, x.tol ?? .008)) return { st: "right", one: got.sf === 1 && /^in |%|percent|10\^/.test(x.hint || "") };
  if (got.sf >= 2 && got.sf <= 3 && !x.tol && quizNear(got.v, Number(x.v.toPrecision(got.sf)), 1e-9)) return { st: "right" };
  if (got.sf === 1 && !x.tol && quizNear(got.v, Number(x.v.toPrecision(1)), 1e-9)) return { st: "coarse" };
  const slip = (x.slips || []).find(([v]) => quizNear(got.v, v, Math.min(.008, x.tol ?? .008)) || (got.sf >= 2 && quizNear(got.v, Number(v.toPrecision(got.sf)), 1e-9)));
  if (slip) return { st: "wrong", msg: slip[1] };
  const p = Math.log10(Math.abs(got.v / x.v));
  if (got.v !== 0 && Math.abs(p - Math.round(p)) < .003 && Math.round(p) !== 0) return { st: "wrong", msg: `Your digits are right, but the answer is ${p > 0 ? "too big" : "too small"} by a power of ten. Check your units and the power of ten.` };
  return { st: "wrong", msg: "Not that number. Work through it one step at a time, then try again." };
}

/* ---------- The queue ---------- */
function quizRun(id) {
  const rec = quizRec(id), run = quizRuns[id];
  if (run && run.runs === rec.runs && (run.cur || run.queue.length || rec.done)) return run;
  const left = QUIZ[id].cards.map(c => c.k).filter(k => !rec.ok[k]);
  // Coming back later: carry on with the next new question, with missed ones mixed in soon.
  // Skipped ones wait until the end.
  const isSkipped = (k) => !!rec.sk?.[k], fresh = left.filter(k => !(k in rec.f) && !isSkipped(k)), missed = left.filter(k => k in rec.f && !isSkipped(k));
  const queue = fresh.slice();
  // A missed one waits for any new questions that build up to it.
  const at = (k) => QUIZ[id].cards.findIndex(c => c.k === k);
  missed.forEach((k, i) => queue.splice(Math.min(queue.length, Math.max((i + 1) * QUIZ_BACK, queue.findLastIndex(q => fresh.includes(q) && at(q) < at(k)) + 1)), 0, k));
  queue.push(...left.filter(isSkipped));
  const r = quizRuns[id] = { runs: rec.runs, queue, cur: null };
  quizNext(id);
  return r;
}
function quizShuffle(n) {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function quizPart(x, t) {
  const order = t === "m" ? quizShuffle(x.o.length) : t === "t" || t === "w" ? quizShuffle(x.items.length) : null;
  return { t, x, y: "", order, picked: [], rows: {}, on: {}, text: "", msg: "", good: false, tries: 0, had: {} };
}
function quizNext(id) {
  const run = quizRuns[id], rec = quizRec(id), k = run.queue.shift();
  if (!k) { run.cur = null; quizFinish(id); return; }
  const c = quizCard(id, k), x = c.mk((rec.m[k] || 0) + rec.runs);
  run.cur = { k, c, x, main: { ...quizPart(x, c.t), y: c.y }, sub: null, missed: false, solved: false, v: (rec.m[k] || 0) + rec.runs, tr: [], t: logStart() };
}
// One entry in the study log for the question on screen.
function quizLog(id, extra = {}) {
  const cur = quizRuns[id]?.cur;
  if (!cur || cur.logged) return;
  const p = quizActive(cur), exam = cur.c.t === "e";
  const said = exam || p.t === "n" ? p.text : p.t === "m" && p.good ? p.x.o[0][0] : "";
  logEvent("q", { id, q: cur.k, v: cur.v, ok: cur.solved && !cur.missed ? 1 : 0, first: !(cur.k in quizRec(id).f) ? 1 : 0, tr: cur.tr, a: logText(said),
    help: cur.help, got: exam ? cur.got : null, max: exam && cur.solved ? cur.x.ms.length : null, ...logTook(cur.t), ...extra });
  cur.logged = true;
}
// Closed or left part-way through a question: keep the wrong tries, then time the next go separately.
function quizLeave(id) {
  const cur = quizRuns[id]?.cur;
  if (!cur || cur.solved) return;
  if (cur.tr.length || cur.help) { quizLog(id, { left: 1 }); save(); }
  cur.tr = []; cur.help = null; cur.logged = false; cur.t = logStart();
}
// Skip for now: the card goes to the back and still has to be done to finish the quiz.
// Returns false when nothing else is left, so there's nothing to move on to.
function quizSkip(id) {
  const run = quizRuns[id], rec = quizRec(id), k = run.cur.k;
  quizLog(id, { skip: 1 });
  (rec.sk ||= {})[k] = 1;
  run.queue.push(k); save();
  const more = run.queue.length > 1;
  quizNext(id);
  return more;
}
// The part being answered: the question itself, or the "now do it right" part of a mistake card.
const quizActive = (cur) => cur.sub || cur.main;
function quizMiss(cur, tried) { cur.missed = true; if (tried) cur.tr.push(logText(tried)); }
function quizSolve(id) {
  const run = quizRuns[id], cur = run.cur, rec = quizRec(id), p = quizActive(cur);
  p.good = true;
  if (cur.c.t === "f" && !cur.sub && cur.x.then) { cur.sub = { ...quizPart(cur.x.then, cur.x.then.t), y: cur.c.y }; return; }
  cur.solved = true;
  quizLog(id);
  if (!cur.missed) { run.sat = (run.sat || 0) + 1; cur.rest = run.sat % QUIZ_SITTING === 0 && run.queue.length > 0; }
  if (!(cur.k in rec.f)) rec.f[cur.k] = cur.missed ? 0 : 1;
  if (cur.missed) {
    rec.m[cur.k] = (rec.m[cur.k] || 0) + 1;
    run.queue.splice(Math.min(QUIZ_BACK, run.queue.length), 0, cur.k);
  } else rec.ok[cur.k] = 1;
  if (rec.sk) rec.sk[cur.k] = 0;
  save();
}
// Exam question: the marks you ticked. Skills you dropped come back before the question does.
function quizExamDone(id) {
  const run = quizRuns[id], cur = run.cur, rec = quizRec(id), ms = cur.x.ms;
  const ticked = ms.map((_, i) => i).filter(i => cur.main.had[i]), lines = { marks: ms.length, ms: ms.map(m => m[0].replace(/\*\*/g, "")) };
  const looks = markFlags(lines, cur.main.text, ticked);
  if (looks.length && !cur.look) { cur.look = looks; return; }   // once: look again, then it's your call
  const doubt = looks.filter(f => f.t !== "h").length;
  const got = ticked.length, first = !(cur.k in rec.f);
  cur.missed = got < ms.length; cur.got = got;
  quizSolve(id);
  if (cur.missed) {
    const again = [...new Set(ms.filter((_, i) => !cur.main.had[i]).map(m => m[1]))].filter(k => !run.queue.includes(k));
    again.forEach(k => { delete rec.ok[k]; rec.m[k] = (rec.m[k] || 0) + 1; });
    run.queue = again.concat(run.queue.filter(k => k !== cur.k)); run.queue.splice(Math.max(again.length, Math.min(QUIZ_BACK, run.queue.length)), 0, cur.k);
    cur.again = again.length;
  }
  // The first answer was locked before the mark scheme opened: keep it like any other attempt.
  const tkey = first && cur.c.g === "exam" ? lockTry(`${id}#ql.${cur.k}`, cur.main.text, "qlesson") : null;
  if (tkey) Object.assign(state.tries[tkey], { got, max: ms.length, rev: Date.now(), self: got, flag: doubt ? "overGenerous" : looks.length ? "tooHarsh" : "clean" }, doubt ? { u: 1 } : {});
  if (first && cur.c.g === "exam" && cur.missed) {
    const key = tkey;   // why the marks went (js/lost-marks.js)
    if (noteLoss(key, id, { q: cur.x.q, ms: lines.ms, marks: ms.length }, cur.main.text, got, ticked)) cur.loss = key;
  }
  if (first && cur.c.g === "exam") recordAnswer(id, got, ms.length, "quiz", doubt && (got - doubt) / ms.length < 0.67 ? { u: 1 } : {}, null);
  save();
}
const quizScore = (id) => { const f = Object.values(quizRec(id).f); return f.length ? Math.round(f.reduce((a, b) => a + b, 0) / f.length * 100) : 0; };
// Every question cleared: the lesson counts as learnt, and its first review is planned.
function quizFinish(id) {
  const rec = quizRec(id);
  if (rec.done) return;
  rec.done = true; rec.doneOn = todayStr(); rec.score = quizScore(id);
  logEvent("fin", { id, score: rec.score, n: Object.keys(rec.f).length });
  if (hasTeach(id)) {
    const ts = teachState(id);
    if (!ts.done) {
      ts.done = true; ts.doneOn = todayStr(); ts.p = TEACH[id].parts.length;
      if (!state.srs[id]?.last) updateSrs(id, Math.min(rec.score, 80));
      logActivity({ lessons: 1, subjectKey: pointInfo(id)?.subjectKey });
    }
  }
  if (typeof checkMilestones === "function") checkMilestones();
  save();
  renderLessonSelect();
}
// Start again with new numbers: everything, or only what was missed on the first try.
function quizRestart(id, missedOnly) {
  const old = quizRec(id), ok = {}, f = {};
  logEvent("redo", { id, missed: missedOnly ? 1 : 0 });
  if (missedOnly) for (const c of QUIZ[id].cards) if (old.ok[c.k] && old.f[c.k] !== 0) ok[c.k] = 1;
  state.qz[id] = { f, ok, m: {}, runs: old.runs + 1, done: false, doneOn: old.doneOn };
  delete quizRuns[id];
  save();
}

// Getting it right once isn't enough to keep it. From the next day, the ones that took more than one go are offered again.
function quizToRetry(id) {
  const rec = state.qz?.[id];
  return rec?.done && rec.doneOn < todayStr() ? QUIZ[id].cards.filter(c => rec.f?.[c.k] === 0).map(c => c.k) : [];
}

/* ---------- On screen ---------- */
function quizButtonHtml(id) {
  if (!hasQuiz(id)) return "";
  const rec = state.qz?.[id], n = QUIZ[id].cards.length, ok = Object.keys(rec?.ok || {}).length;
  if (quizIsOpen(id)) return `<button type="button" class="btn ql-back" data-ql-open="0">Back to the lesson</button>`;
  const hard = quizToRetry(id).length;
  const added = rec?.done ? n - ok : 0; // questions added since it was finished
  const note = added && !hard ? `${added} new question${added === 1 ? "" : "s"} added since you finished.` : rec?.done ? hard ? `Check the ${hard === 1 ? "one" : hard} you found hard, now a night has passed.` : "Finished. Go again whenever you like." : ok ? `${ok} of ${n} done. Carry on where you left off.` : `${n} questions, starting from GCSE basics. Stop any time: your place is saved.`;
  return `<button type="button" class="ql-start" data-ql-open="1"><span><strong>Learn by quiz</strong><small>${note}</small></span><span class="ql-go" aria-hidden="true">›</span></button>`;
}
const quizRefs = (c) => c.r.map(r => { const [s, q] = r.split("|"), [y, m] = s.split("-"); return `${{ "01": "Jan", "06": "Jun", 10: "Oct" }[m]} ${y} Q${q}`; }).join(", ");
const quizFeedback = (good, title, body) => `<div class="ms mcq-feedback ${good ? "good" : "bad"}" role="status" tabindex="-1" data-ql-msg><strong>${title}</strong>${body ? `<p>${body}</p>` : ""}</div>`;

function quizPartHtml(p) {
  const { x, t } = p;
  const inn = x.in ? `<div class="box t-key ql-in"><div>${quizText(x.in)}</div>${x.eg ? `<span class="ql-eg"><strong>Example:</strong> ${quizText(x.eg)}</span>` : ""}</div>` : "";
  const q = `<div class="ql-q">${quizText(x.q)}</div>`;
  if (t === "m") return `${inn}${q}<div class="mcq-options">${p.order.map((oi, i) => {
      const cls = p.good && oi === 0 ? "right" : p.picked.includes(oi) ? "wrong" : p.good ? "dim" : "";
      return `<button type="button" class="mcq-opt ${cls}" data-ql-opt="${oi}" ${p.good || p.picked.includes(oi) ? "disabled" : ""}><span class="mcq-letter">${"ABCD"[i]}</span><span>${quizText(x.o[oi][0])}</span></button>`; }).join("")}</div>
    ${p.good ? quizFeedback(true, "Correct.", quizText(x.o[0][1])) : p.msg ? quizFeedback(false, "Not that one. Try again.", quizText(p.msg)) : ""}`;
  if (t === "n") {
    const steps = `<ol class="t-steps">${(x.work || []).map(w => `<li>${quizText(w)}</li>`).join("")}</ol>`;
    return `${inn}${q}
    <label class="ql-label" for="ql-num">Your answer <span class="muted small">(${escapeHtml(x.hint || "a number")})</span></label>
    <div class="ac-row"><input id="ql-num" data-ql-num autocomplete="off" autocapitalize="off" spellcheck="false" value="${escapeHtml(p.text)}" ${p.good ? "readonly" : ""}>${p.good ? "" : `<button type="button" class="btn primary" data-ql-check>Check</button>`}</div>
    ${p.good ? quizFeedback(true, p.one ? "Right number, but write it to 2 or 3 significant figures in the exam." : "Correct.", "") + steps
      : `${p.msg ? quizFeedback(false, p.soft ? "Nearly." : "Not yet. Try again.", quizText(p.msg)) : ""}
        ${p.show ? `<div class="ql-work">${p.y ? `<p><strong>The idea:</strong> ${quizText(p.y)}</p>` : ""}<strong>How to do it</strong>${steps}<p class="muted small">Now type the answer yourself.</p></div>` : p.tries ? `<button type="button" class="btn small" data-ql-show>Show me how</button>` : `<button type="button" class="btn small ghost" data-ql-show>I'm stuck</button>`}`}`;
  }
  if (t === "f") return `${inn}${q}<p class="ql-ask">${p.good ? "" : "Is there a mistake? Tap the first line that goes wrong."}</p>
    <ol class="ql-lines">${x.lines.map((l, i) => {
      const cls = p.good ? (i === x.bad ? "wrong" : "") : p.picked.includes(i) ? "dim" : "";
      return `<li><button type="button" class="ql-line ${cls}" data-ql-line="${i}" ${p.good || p.picked.includes(i) ? "disabled" : ""}>${quizText(l)}</button></li>`; }).join("")}</ol>
    ${p.good ? "" : `<button type="button" class="btn" data-ql-line="-1" ${p.picked.includes(-1) ? "disabled" : ""}>There's no mistake</button>`}
    ${p.good ? quizFeedback(true, x.bad < 0 ? "Correct: there's no mistake." : `Yes, line ${x.bad + 1} is the mistake.`, quizText(x.why)) : p.msg ? quizFeedback(false, "Look again.", quizText(p.msg)) : ""}`;
  if (t === "t") return `${inn}${q}<div class="ql-rows">${p.order.map(i => {
      const [text, cat, clue] = x.items[i], r = p.rows[i] || { no: [] };
      return `<div class="ql-row${r.ok ? " ok" : ""}" role="group" aria-label="${escapeHtml(text.replace(/\*\*/g, ""))}"><div class="ql-row-q">${quizText(text)}</div>
        <div class="ql-cats">${x.cats.map((c, ci) => `<button type="button" class="ql-cat ${r.ok && ci === cat ? "right" : r.no.includes(ci) ? "wrong" : ""}" data-ql-cat="${i}|${ci}" ${r.ok || r.no.includes(ci) ? "disabled" : ""}>${quizText(c)}</button>`).join("")}</div>
        ${r.ok ? `<p class="ql-clue good">${quizText(clue)}</p>` : r.no.length ? `<p class="ql-clue bad" role="status">Not that one. Read it again and look for the word that decides it.</p>` : ""}</div>`; }).join("")}</div>
    ${p.good ? quizFeedback(true, "How to tell them apart", quizText(x.sum)) : ""}`;
  if (t === "w") return `${inn}${q}<p class="ql-ask">${p.good ? "" : "Choose every one that's right. There may be more than one."}</p><div class="mcq-options">${p.order.map(i => {
      const [text, right, why] = x.items[i], on = !!p.on[i];
      return `<button type="button" class="mcq-opt ql-multi ${p.good ? (right ? "right" : "dim") : on ? "picked" : ""}" data-ql-tick="${i}" aria-pressed="${on}" ${p.good ? "disabled" : ""}><span class="mcq-letter" aria-hidden="true">${p.good ? (right ? "✓" : "✗") : on ? "✓" : ""}</span><span>${quizText(text)}${!p.good && p.tries > 1 && p.judged && !!p.judged[i] !== !!right ? `<small class="ql-change">Change this one</small>` : ""}${p.good || p.tries > 1 ? `<small class="ql-why">${quizText(why)}</small>` : ""}</span></button>`; }).join("")}</div>
    ${p.good ? quizFeedback(true, "Correct.", quizText(x.sum)) : `<button type="button" class="btn primary" data-ql-check>Check</button>${p.msg ? quizFeedback(false, "Not quite.", quizText(p.msg)) : ""}`}`;
  return "";
}
function quizExamHtml(id, cur) {
  const p = cur.main, x = cur.x, cards = QUIZ[id].cards;
  return `<div class="ql-q">${quizText(x.q)} <span class="marks">[${x.marks}]</span></div>
    <label class="ql-label" for="ql-exam">${cur.c.g === "explain" ? "Your explanation" : "Your working"}</label>
    <textarea id="ql-exam" data-ql-exam placeholder="Write it here, as you would in the exam. On paper? Type your main steps and final answer" ${cur.solved || p.show ? "readonly" : ""}>${escapeHtml(p.text)}</textarea>
    ${!p.show ? `<button type="button" class="btn primary" data-ql-ms>${cur.c.g === "explain" ? "Lock it in and compare" : "Lock it in and check"}</button>` : `<div class="ql-ms"><strong>${cur.c.g === "explain" ? "Key points" : "Mark scheme"}</strong><p class="muted small">${cur.c.g === "explain" ? "Tick each point you made. Your own words are fine if the meaning is the same." : "Tick each mark you earned. If a wrong number was carried through correct steps, the later marks still count."}</p>
      <ul class="t-had">${x.ms.map(([line, k], i) => `<li><label><input type="checkbox" data-ql-had="${i}" ${p.had[i] ? "checked" : ""} ${cur.solved || cur.none ? "disabled" : ""}><span>${quizText(line)}${!cur.solved && cur.look?.some(f => f.i === i) ? `<em class="mb-flag ${cur.look.find(f => f.i === i).t}">${FLAG_TEXT[cur.look.find(f => f.i === i).t]}</em>` : ""}<small class="ql-why">You practised this in question ${cards.findIndex(c => c.k === k) + 1}</small></span></label></li>`).join("")}</ul>
      ${x.also ? `<p class="ql-also"><strong>Also accepted:</strong> ${quizText(x.also)}</p>` : ""}
      ${cur.solved ? quizFeedback(!cur.missed, `${cur.got} out of ${x.marks}.`, cur.missed ? `${cur.again ? `First you'll go back over the ${cur.again === 1 ? "skill" : `${cur.again} skills`} you dropped. Then this` : "This"} question comes back with different details.` : "Full marks.") + (cur.loss ? causeHtml(cur.loss) : "") : `${cur.none ? `<p class="muted small">Nothing written, so 0 this time. Read the points, and the question comes back.</p>` : cur.look?.length ? `<p class="mb-check" role="status"><strong>${plural(cur.look.length, "mark")} to look at again.</strong> Change a tick if you agree, then save.</p>` : ""}<button type="button" class="btn primary" data-ql-marks>Save my marks</button>`}</div>`}`;
}
function quizDoneHtml(id) {
  const rec = quizRec(id), missed = QUIZ[id].cards.filter(c => rec.f[c.k] === 0), due = state.srs?.[id]?.due;
  const total = Object.keys(rec.f).length, first = total - missed.length;
  return `<section class="t-summary" data-ql-end tabindex="-1"><h4>You've got every question right</h4>
    <p>${first} of ${total} were right first time.${missed.length ? " These took more than one go:" : ""}</p>
    ${missed.length ? `<ul>${missed.map(c => `<li>${quizText(c.mk(0).q.split("\n")[0])}</li>`).join("")}</ul>` : ""}
    <p class="muted">${due ? `Your next review of this lesson is ${due <= todayStr() ? "due now" : niceDate(due)}. ` : ""}${missed.length ? "From tomorrow, Learn by quiz will check the hard ones again, because remembering them a day later is what makes them stick." : "The exam questions in Practice are the best next step."}</p>
    <div class="row"><button type="button" class="btn primary" data-ql-practice>Go to practice</button>
    ${missed.length ? `<button type="button" class="btn" data-ql-again="1">Redo the ones I missed</button>` : ""}<button type="button" class="btn" data-ql-again="0">Start again with new numbers</button></div></section>`;
}
function quizLessonHtml(id) {
  const run = quizRun(id), rec = quizRec(id), cards = QUIZ[id].cards, cur = run.cur;
  logResume(cur?.t);
  const cleared = cards.filter(c => rec.ok[c.k]).length;
  const bar = `<div class="ql-bar"><div class="t-progress" role="progressbar" aria-label="Questions right" aria-valuemin="0" aria-valuemax="${cards.length}" aria-valuenow="${cleared}"><span style="width:${cleared / cards.length * 100}%"></span></div><span class="muted small">${cleared} of ${cards.length} right</span></div>`;
  const honest = `<p class="t-honest muted">Written by AI for this app from the Pearson specification and real mark schemes, with every number calculated in code. It has not been reviewed by a teacher or by Pearson.</p>`;
  const note = cleared ? "" : honest;
  if (!cur) return `<div class="teach ql">${bar}${quizDoneHtml(id)}${honest}</div>`;
  const c = cur.c, back = (rec.m[cur.k] || 0) > (cur.solved && cur.missed ? 1 : 0);
  const body = c.t === "e" ? quizExamHtml(id, cur) : quizPartHtml(cur.main) + (cur.sub ? `<div class="ql-then">${quizPartHtml(cur.sub)}</div>` : "");
  const also = c.t !== "e" && cur.solved && (cur.sub?.x.also || cur.x.also);
  return `<div class="teach ql">${cleared || run.queue.length < cards.length - 1 ? "" : `<div class="t-goal"><strong>By the end you can</strong> ${teachText(QUIZ[id].goal)}</div>`}
    ${bar}
    <section class="ql-card" aria-labelledby="ql-h"><p class="ql-stage" id="ql-h" tabindex="-1"><span class="t-lvl" data-stage="${c.g}">${QUIZ_STAGES[c.g]}</span> Question ${cards.indexOf(c) + 1}${rec.sk?.[cur.k] ? `<span class="ql-again-tag">You skipped this earlier</span>` : back ? `<span class="ql-again-tag">Back again</span>` : ""}</p>
      ${body}
      ${cur.solved ? `${c.y ? `<div class="box t-key ql-y"><strong>Why it works</strong><div>${quizText(c.y)}</div></div>` : ""}${also ? `<p class="ql-also"><strong>Another way:</strong> ${quizText(also)}</p>` : ""}
        <p class="ql-exam"><strong>Why it matters:</strong> ${quizText(c.e)}${c.r.length ? ` <span class="muted small">Same skill: ${quizRefs(c)}</span>` : ""}</p>
        ${cur.missed && c.t !== "e" ? `<p class="muted ql-soon">You'll see this one again shortly${c.n > 1 ? ", with different numbers or examples" : ""}.</p>` : ""}
        <div class="t-next"><button type="button" class="btn primary" data-ql-next>${run.queue.length ? "Next question" : "Finish"}</button></div>
        ${cur.rest ? `<div class="ql-rest"><span>That's ${run.sat} done. Good place to stop: your place is saved.</span><button type="button" class="btn small" data-ql-open="0">Stop here</button></div>` : ""}` : `<div class="ql-skip"><button type="button" class="btn" data-ql-skip>${run.queue.length ? "Skip for now" : "Leave it for another time"}</button><span class="muted small">${run.queue.length ? "It comes back at the end of the quiz." : "This is the last one. Your place is saved."}</span></div>`}
    </section>${note}</div>`;
}

/* ---------- Answers ---------- */
function quizCheck(id) {
  const cur = quizRuns[id].cur, p = quizActive(cur), x = p.x;
  if (p.good) return;
  if (p.t === "n") {
    const r = quizMark(x, p.text);
    p.soft = r.st === "coarse" || r.st === "unreadable";
    if (r.st === "right") { p.one = r.one; p.msg = ""; return quizSolve(id); }
    if (r.st === "unreadable") p.msg = "Type just the final number, such as 0.25 or 1.5 x 10^23.";
    else if (r.st === "coarse") p.msg = "Your method looks right, but 1 significant figure loses the mark. Give it to 2 or 3.";
    else { p.tries++; p.msg = r.msg; quizMiss(cur, p.text); }
  } else if (p.t === "w") {
    const right = x.items.filter((it, i) => !!it[1] === !!p.on[i]).length;
    if (right === x.items.length) return quizSolve(id);
    p.tries++; quizMiss(cur, "Chose " + (x.items.filter((_, i) => p.on[i]).map(it => it[0]).join(", ") || "none")); p.judged = { ...p.on };
    p.msg = p.tries > 1 ? "The ones to change are marked, and the reason is under each one. Change them and check again." : `You've judged ${right} of the ${x.items.length} correctly. Change your choices and check again.`;
  }
}
function quizPick(id, d) {
  const cur = quizRuns[id].cur, p = quizActive(cur), x = p.x;
  if (d.qlOpt !== undefined) {
    const i = Number(d.qlOpt);
    if (i === 0) return quizSolve(id);
    p.picked.push(i); p.msg = x.o[i][1]; quizMiss(cur, x.o[i][0]);
  } else if (d.qlLine !== undefined) {
    const i = Number(d.qlLine);
    if (i === x.bad) return quizSolve(id);
    p.picked.push(i); quizMiss(cur, i < 0 ? "There's no mistake" : `Line ${i + 1}: ${x.lines[i]}`);
    p.msg = i < 0 ? "There is a mistake. Check each line's numbers, units and what it's counting." : x.bad < 0 ? `Line ${i + 1} is right. It may not be how you'd do it, but is anything in it false?` : i > x.bad ? `Line ${i + 1} only goes wrong because of an earlier line. Look further up.` : `Line ${i + 1} is right. Check the ones after it.`;
  } else if (d.qlCat !== undefined) {
    const [i, ci] = d.qlCat.split("|").map(Number), r = p.rows[i] ||= { no: [] };
    if (ci === x.items[i][1]) r.ok = true; else { r.no.push(ci); quizMiss(cur, `${x.items[i][0]} → ${x.cats[ci]}`); }
    if (x.items.every((_, j) => p.rows[j]?.ok)) quizSolve(id);
  }
}
function initQuizLesson() {
  const root = $("lesson");
  // focus: a selector, moved to only if the change isn't already in view.
  const redraw = (focus) => {
    const y = window.scrollY; renderLesson(); window.scrollTo(0, y);
    const el = focus && [...root.querySelectorAll(focus)].pop();
    if (!el) return;
    el.focus({ preventScroll: true }); el.scrollIntoView({ block: "nearest" });
  };
  const top = () => { renderLesson(); const h = root.querySelector("#ql-h, [data-ql-end]"); h?.focus({ preventScroll: true }); (root.querySelector(".ql") || root).scrollIntoView({ block: "start" }); };
  root.addEventListener("click", (e) => {
    const t = e.target.closest("[data-ql-open],[data-ql-opt],[data-ql-line],[data-ql-cat],[data-ql-tick],[data-ql-check],[data-ql-show],[data-ql-ms],[data-ql-marks],[data-ql-next],[data-ql-skip],[data-ql-again],[data-ql-practice]");
    const id = state.lesson;
    if (!t || t.disabled || !hasQuiz(id)) return;
    const d = t.dataset;
    if (d.qlOpen !== undefined) {
      quizOpen[id] = d.qlOpen === "1";
      quizLeave(id);
      if (quizOpen[id]) {
        logEvent("open", { id, left: QUIZ[id].cards.filter(c => !state.qz?.[id]?.ok?.[c.k]).length }); save();
        if (quizToRetry(id).length) quizRestart(id, true); else if (quizRuns[id]) quizRuns[id].sat = 0; return top(); }
      renderLesson(); root.scrollIntoView({ block: "start" }); root.querySelector("[data-ql-open]")?.focus({ preventScroll: true });
      return;
    }
    if (d.qlPractice !== undefined) { quizOpen[id] = false; lessonMode[id] = "practise"; renderLesson(); root.scrollIntoView({ block: "start" }); return; }
    if (d.qlAgain !== undefined) { quizRestart(id, d.qlAgain === "1"); return top(); }
    const cur = quizRuns[id]?.cur;
    if (!cur) return;
    if (d.qlNext !== undefined) { if (cur.solved) quizNext(id); return top(); }
    if (cur.solved) return;
    if (d.qlSkip !== undefined) {
      if (quizSkip(id)) return top();
      quizOpen[id] = false; renderLesson(); root.scrollIntoView({ block: "start" }); return;
    }
    if (d.qlTick !== undefined) { const p = cur.main; p.on[d.qlTick] = !p.on[d.qlTick]; return redraw(`[data-ql-tick="${d.qlTick}"]`); }
    if (d.qlShow !== undefined) { quizActive(cur).show = true; cur.help = 1; quizMiss(cur); return redraw("[data-ql-num]"); }
    if (d.qlMs !== undefined) { cur.main.show = true; cur.none = isNoAnswer(cur.main.text); if (cur.none) cur.main.had = {}; return redraw("[data-ql-had]"); }
    if (d.qlMarks !== undefined) quizExamDone(id);
    else if (d.qlCheck !== undefined) quizCheck(id);
    else quizPick(id, d);
    if (d.qlCat !== undefined && !cur.solved) return redraw(`[data-ql-cat^="${d.qlCat.split("|")[0]}|"]:not(:disabled)`);
    redraw(cur.solved ? "[data-ql-next]" : "[data-ql-msg]");
  });
  // Reloading or closing the app part-way through a question keeps its wrong tries.
  addEventListener("pagehide", () => { for (const id of Object.keys(quizRuns)) quizLeave(id); });
  root.addEventListener("input", (e) => {
    const cur = quizRuns[state.lesson]?.cur, ds = e.target.dataset || {};
    if (!cur) return;
    if (ds.qlNum !== undefined) quizActive(cur).text = e.target.value;
    if (ds.qlExam !== undefined) cur.main.text = e.target.value;
  });
  root.addEventListener("change", (e) => {
    const i = e.target.dataset?.qlHad, cur = quizRuns[state.lesson]?.cur;
    if (i !== undefined && cur) cur.main.had[i] = e.target.checked;
  });
  root.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.dataset?.qlNum !== undefined && !e.target.readOnly) { e.preventDefault(); quizCheck(state.lesson); const cur = quizRuns[state.lesson].cur; redraw(cur.solved ? "[data-ql-next]" : "[data-ql-msg]"); }
  });
}
