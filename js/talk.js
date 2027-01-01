/* =======================================================================
   TALK ME THROUGH IT (v6.23): a lesson read aloud, one thing at a time.

   Made for studying on a walk, or on a foggy day: the screen shows one line
   and one obvious button; the app speaks the teaching, asks the questions,
   listens for your answer (or you tap or type it), marks it, and keeps your
   exact place, so stopping halfway costs nothing.

   Nothing is made easier. It's the same lesson, the same multiple-choice
   checks and the same exam-style questions against the same mark scheme.
   Answers are recorded like any other (multiple choice by the app, written
   answers marked by you against the mark scheme, as in the lesson view).
   The time counts as a lesson session; if you answer nothing, it is logged
   as voice study so it still counts towards the day.

   state.talkPos = { [lessonId]: step index reached }
   ======================================================================= */
const EN_SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const talkCanHear = () => !!EN_SR;
let talk = null;   // { id, steps, i, paused, token, heard, answered, t0, review }

/* ---------- Speech ---------- */
// Chemistry notation, said the way a teacher would say it.
function speakable(s) {
  const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
  const SUB = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
  return String(s)
    .replace(/<[^>]+>/g, " ").replace(/\*\*/g, "").replace(/\\\(|\\\)/g, "").replace(/\\d?frac\{([^}]*)\}\{([^}]*)\}/g, "$1 over $2").replace(/\\times/g, " times ").replace(/[{}\\]/g, "")
    .replace(/g mol⁻¹/g, "grams per mole").replace(/mol dm⁻³/g, "moles per decimetre cubed").replace(/dm³/g, "decimetres cubed").replace(/cm³/g, "centimetres cubed").replace(/mol⁻¹/g, "per mole")
    .replace(/10([⁻]?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, m, d) => ` 10 to the ${m ? "minus " : ""}${[...d].map(c => SUP[c]).join("")} `)
    .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])/g, (_, d, sign) => ` ${[...d].map(c => SUP[c]).join("")} ${sign === "⁺" ? "plus" : "minus"} `)
    .replace(/[₀-₉]/g, c => SUB[c])
    .replace(/\(aq\)/g, " aqueous ").replace(/\(s\)/g, " solid ").replace(/\(l\)/g, " liquid ").replace(/\(g\)/g, " gas ")
    .replace(/→/g, " gives ").replace(/⇌/g, " is in equilibrium with ").replace(/×/g, " times ").replace(/÷/g, " divided by ").replace(/≈/g, " about ")
    .replace(/δ−/g, "delta minus").replace(/δ\+/g, "delta plus").replace(/ΔH/g, "delta H").replace(/−/g, " minus ").replace(/·/g, ", ")
    .replace(/\s+/g, " ").trim();
}
function talkSay(text) {
  if (!("speechSynthesis" in window)) return Promise.resolve();
  return new Promise((res) => {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(speakable(text));
      const v = speechSynthesis.getVoices().find(v => /^en-GB/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^en/i.test(v.lang));
      if (v) u.voice = v;
      u.lang = v?.lang || "en-GB"; u.rate = state.talkRate || 1;
      u.onend = u.onerror = () => res();
      speechSynthesis.speak(u);
    } catch { res(); }
  });
}
let _talkRec = null;
function talkHear() {
  return new Promise((resolve) => {
    if (!EN_SR) return resolve([]);
    const r = new EN_SR(); _talkRec = r;
    r.lang = "en-GB"; r.interimResults = false; r.maxAlternatives = 4; r.continuous = false;
    let done = false;
    r.onresult = (e) => { done = true; resolve([...e.results[0]].map(a => a.transcript)); };
    r.onerror = () => { if (!done) { done = true; resolve([]); } };
    r.onend = () => { if (!done) { done = true; resolve([]); } };
    try { r.start(); } catch { resolve([]); }
  });
}
function talkStopAudio() { try { speechSynthesis.cancel(); } catch {} try { _talkRec?.abort?.(); } catch {} }

// "B", "bee", "option c", or the words of an option.
function pickFromSpeech(alts, options) {
  const L = { a: 0, ay: 0, eh: 0, b: 1, be: 1, bee: 1, c: 2, see: 2, sea: 2, si: 2, d: 3, dee: 3, the: -1 };
  for (const raw of alts) {
    const s = raw.toLowerCase().replace(/[.,!?]/g, "").trim();
    const m = s.match(/^(?:option |answer |it's |its |is )?([a-z]+)$/) || s.match(/(?:option|answer) ([a-z]+)/);
    if (m && L[m[1]] !== undefined && L[m[1]] >= 0 && L[m[1]] < options.length) return L[m[1]];
    const norm = (x) => speakable(x).toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
    const k = options.findIndex(o => norm(o) && (norm(o) === norm(s) || norm(s).includes(norm(o))));
    if (k >= 0) return k;
  }
  return null;
}
function numberFromSpeech(alts) {
  const W = { zero: 0, nought: 0, none: 0, no: 0, nothing: 0, one: 1, won: 1, two: 2, to: 2, too: 2, three: 3, four: 4, for: 4, five: 5, six: 6 };
  for (const raw of alts) {
    const s = raw.toLowerCase();
    const d = s.match(/-?\d+(\.\d+)?/); if (d) return Number(d[0]);
    for (const w of s.split(/\s+/)) if (W[w] !== undefined) return W[w];
  }
  return null;
}
const saidCommand = (alts, words) => alts.some(a => words.some(w => new RegExp(`\\b${w}\\b`, "i").test(a)));

/* ---------- The script: what is said, in order ---------- */
function talkScript(id, { gcse = true } = {}) {
  const L = LESSONS[id], T = TEACH[id], steps = [];
  const say = (x, h) => steps.push({ t: "say", x, h });
  say(`${L.title}.${T ? ` By the end you'll be able to ${T.goal}` : ""}`, "Start");
  if (gcse && typeof gcseTalkSteps === "function") steps.push(...gcseTalkSteps(id));
  if (T) {
    T.parts.forEach((part, pi) => {
      say(`Part ${pi + 1}: ${part.h}.`, part.h);
      part.b.forEach((b, bi) => {
        if (b.t === "p") say(b.x, part.h);
        else if (b.t === "key") say(`${b.h ? b.h + ". " : "Key point. "}${[].concat(b.x).join(". ")}`, part.h);
        else if (b.t === "list") say([].concat(b.x).join(". "), part.h);
        else if (b.t === "mis") say(`A common mistake: ${b.w}. In fact: ${b.r}. ${b.why}`, part.h);
        else if (b.t === "table") say(b.rows.map(r => r.map((c, i) => b.head[i] ? `${b.head[i]}: ${c}` : c).join(". ")).join(". "), part.h);
        else if (b.t === "ex") {
          const mine = exRole(id, pi, bi) === "try";
          steps.push({ t: "ex", q: b.q, s: b.s, a: b.a, mine, h: part.h });
        } else if (b.t === "chk") steps.push(b.o ? { t: "mcq", item: { q: b.q, options: b.o, correct: b.c, why: b.why }, h: part.h, teach: true }
          : { t: "num", q: b.q, v: b.v, tol: b.tol, a: b.a, why: b.why, h: part.h });
      });
    });
    say(`Summary. ${T.sum.join(". ")}`, "Summary");
  } else {
    say(`The notes. ${L.notes.join(" ")}`, "Notes");
    say(`Phrases that earn marks: ${L.examiner.join(". ")}. And the common mistake: ${L.mistake}`, "Exam phrases");
  }
  if (hasMcq(id)) for (let n = 0; n < Math.min(2, mcqPool(id).length); n++) steps.push({ t: "mcq", item: mcqItem(id, n), id, h: "Quick checks" });
  if (ASTAR[id]) say(`What wins the marks in the real paper: ${ASTAR[id].win.join(" ")} What loses them: ${ASTAR[id].lose.join(" ")}`, "Exam marks");
  coreQuestions(id).forEach(({ qi }) => steps.push({ t: "q", id, qi, h: "Exam questions" }));
  // The A* questions need paper and a calculator, so they're left for the daily timed question.
  say("That's the lesson. Well done. Tomorrow's review will bring it back just as it starts to fade, which is what makes it stick for the exam.", "Done");
  return steps;
}
function reviewScript(ids) {
  const steps = [{ t: "say", x: `A short, easy round: ${plural(ids.length, "question")} on things you've learnt. Take your time.`, h: "Low-energy round" }];
  ids.forEach(id => steps.push(hasMcq(id) ? { t: "mcq", item: mcqItem(id), id, h: LESSONS[id].title } : { t: "q", id, qi: 0, h: LESSONS[id].title }));
  steps.push({ t: "say", x: "Done. That counts as showing up today.", h: "Done" });
  return steps;
}

/* ---------- Running it ---------- */
function startTalk({ id = null, review = null } = {}) {
  if (talk) return;
  talkStopAudio();
  const saved = !review ? (state.talkPos?.[id] || 0) : 0;
  // A lesson already part-way through keeps the script it started with, so your saved place still matches.
  const steps = review ? reviewScript(review) : talkScript(id, { gcse: !(saved > 0) });
  talk = { id, review, steps, i: saved > 0 && saved < steps.length - 1 ? saved : 0, paused: false, token: 0, heard: "", answered: 0, t0: Date.now(), resumed: saved > 0 && saved < steps.length - 1 };
  adaptBegin("lesson");
  logEvent("talk", { id, x: "start" }); save();
  talk.tick = setInterval(() => {   // listening counts as study time, not as idle time
    if (talk && !talk.paused && currentSession) { const now = Date.now(); currentSession.active += Math.min(now - currentSession.last, 60000); currentSession.last = now; }
  }, 20000);
  renderTalkShell();
  document.body.classList.add("talk-open");
  if (typeof overlayOpened === "function") overlayOpened("talk");   // the browser's Back button stops it too
  $("talk").querySelector("[data-talk=pause]").focus({ preventScroll: true });   // Space pauses
  runTalk();
}
function savePos() { if (talk && talk.id) { (state.talkPos ||= {})[talk.id] = talk.i; save(); } }
function endTalk(fromHistory = false) {
  if (!talk) return;
  clearInterval(talk.tick); talkStopAudio();
  adaptEnd();
  // The study timer (focus.js) already counts a voice lesson while it speaks, so it isn't logged twice here.
  if (talk.id && talk.i >= talk.steps.length - 1) {
    const ts = teachState(talk.id); if (TEACH[talk.id] && !ts.done) { ts.done = true; ts.doneOn = todayStr(); ts.p = TEACH[talk.id].parts.length; logEvent("les", { id: talk.id, v: 1 }); }
    delete state.talkPos?.[talk.id];
  }
  logEvent("talk", { id: talk.id, x: "end", n: talk.i + 1 });
  save();
  talk = null; $("talk")?.remove();
  document.body.classList.remove("talk-open");
  if (!fromHistory && typeof overlayClosed === "function") overlayClosed("talk");
  if (typeof renderLesson === "function" && currentTab === "learn") { renderLesson(); renderLessonSelect(); }
  if (typeof refreshToday === "function") refreshToday();
}

async function runTalk() {
  if (!talk) return;
  const my = ++talk.token, st = talk.steps[talk.i];
  const alive = () => talk && talk.token === my && !talk.paused;
  savePos(); renderTalkStep();
  if (talk.paused) return;
  if (talk.resumed) { talk.resumed = false; await talkSay(`Welcome back. You'd got to ${st.h}. Carrying on from there.`); if (!alive()) return; }
  if (st.t === "say") { await talkSay(st.x); if (alive()) talkNext(); return; }
  if (st.t === "ex") {
    await talkSay(`${st.mine ? "Your turn. " : "Worked example. "}${st.q}`); if (!alive()) return;
    if (st.mine) { talk.waiting = "ex"; renderTalkStep(); await talkSay("Try it in your head or on paper. Say next, or tap Show me, when you're ready."); if (!alive()) return; return listenFor(my, ["next", "ready", "show", "done"], () => revealEx(my)); }
    return revealEx(my);
  }
  if (st.t === "mcq") {
    const it = st.item;
    await talkSay(`${it.q} ${it.options.map((o, i) => `${"ABCD"[i]}: ${o}.`).join(" ")} Say A, B, C or D.`); if (!alive()) return;
    talk.waiting = "mcq"; renderTalkStep();
    if (!talkCanHear()) return;
    for (let tries = 0; tries < 2 && alive() && talk.waiting === "mcq"; tries++) {
      const alts = await talkHear(); if (!alive() || talk.waiting !== "mcq") return;
      talk.heard = alts[0] || ""; const k = pickFromSpeech(alts, it.options);
      if (k !== null) return answerMcq(k);
      if (tries === 0) await talkSay(alts.length ? "Sorry, I didn't catch a letter. Say A, B, C or D." : "Say A, B, C or D, or tap your answer.");
    }
    return;
  }
  if (st.t === "num") {
    await talkSay(`${st.q} Say your answer.`); if (!alive()) return;
    talk.waiting = "num"; renderTalkStep();
    if (!talkCanHear()) return;
    const alts = await talkHear(); if (!alive() || talk.waiting !== "num") return;
    talk.heard = alts[0] || "";
    const n = numberFromSpeech(alts);
    if (n !== null) return answerNum(String(n));
    renderTalkStep();
    return;
  }
  if (st.t === "q") {
    const q = LESSONS[st.id].questions[st.qi];
    await talkSay(`Exam question, ${plural(q.marks, "mark")}. ${q.q} Say your answer, then I'll read the mark scheme. Or say skip.`); if (!alive()) return;
    talk.waiting = "q"; renderTalkStep();
    if (!talkCanHear()) return;
    const alts = await talkHear(); if (!alive() || talk.waiting !== "q") return;
    talk.heard = alts[0] || "";
    if (isNoAnswer(talk.heard)) return markQ(0);   // "I don't know" is 0, and the mark scheme is read out
    return showScheme(my);
  }
}
async function listenFor(my, words, then) {
  if (!talkCanHear()) return;
  for (let n = 0; n < 3 && talk && talk.token === my && !talk.paused; n++) {
    const alts = await talkHear();
    if (!talk || talk.token !== my || talk.paused) return;
    if (saidCommand(alts, words)) return then();
  }
}
async function revealEx(my) {
  const st = talk.steps[talk.i]; talk.waiting = null; talk.shown = true; renderTalkStep();
  for (const s of st.s) { await talkSay(s); if (!talk || talk.token !== my || talk.paused) return; }
  await talkSay(`Answer: ${st.a}.`);
  if (talk && talk.token === my && !talk.paused) talkNext();
}
async function answerMcq(k) {
  const st = talk.steps[talk.i], it = st.item, ok = k === it.correct, my = ++talk.token;
  talk.waiting = null; talk.picked = k; renderTalkStep();
  if (st.id && !st.teach) { recordAnswer(st.id, ok ? 1 : 0, 1, "mcq", {}, { v: 1, n: it.n, a: logText(it.options[k]) }); talk.answered++; save(); }
  if (st.gc) gcseAnswer(st.gc[0], st.gc[1], k);
  await talkSay(`${ok ? "Yes, that's right." : `Not this time. It's ${"ABCD"[it.correct]}: ${it.options[it.correct]}.`} ${it.why}`);
  if (talk && talk.token === my && !talk.paused) talkNext();
}
async function answerNum(text) {
  const st = talk.steps[talk.i], r = checkAnswer(text, { v: st.v, tol: st.tol ?? 0.01 }), my = ++talk.token;
  talk.waiting = null; talk.numResult = r.status; renderTalkStep();
  await talkSay(`${r.status === "right" ? "Yes, that's right." : `Not this time. The answer is ${st.a}.`} ${st.why}`);
  if (talk && talk.token === my && !talk.paused) talkNext();
}
async function showScheme(my) {
  const st = talk.steps[talk.i], q = LESSONS[st.id].questions[st.qi];
  talk.tryKey = lockTry(st.id + "#" + st.qi, talk.heard, "voice"); state.tries[talk.tryKey].rev = Date.now();   // locked before the scheme is read out
  talk.waiting = "mark"; renderTalkStep();
  await talkSay(`The mark scheme gives a mark for each of these. ${q.ms.join(". ")}. How many marks did you get, out of ${q.marks}? Say a number.`);
  if (!talk || talk.token !== my || talk.paused || !talkCanHear()) return;
  for (let n = 0; n < 2 && talk && talk.waiting === "mark"; n++) {
    const alts = await talkHear(); if (!talk || talk.token !== my || talk.waiting !== "mark") return;
    const m = numberFromSpeech(alts);
    if (m !== null && m >= 0 && m <= q.marks) return markQ(Math.round(m));
    if (n === 0) await talkSay(`Say a number from 0 to ${q.marks}, or tap it.`);
  }
}
// Spoken answers are checked as text too: more marks than the app can hear in your answer isn't proof.
function spokenDoubt(q, heard, m) {
  if (!m) return 0;
  if (!String(heard || "").trim()) return 1;
  return m > q.ms.filter(x => !pointFound(x, heard).missing).length ? 1 : 0;
}
async function markQ(m) {
  const st = talk.steps[talk.i], q = LESSONS[st.id].questions[st.qi], my = ++talk.token, u = spokenDoubt(q, talk.heard, m);
  talk.waiting = null; renderTalkStep();
  const qid = st.id + "#" + st.qi, tk = state.tries?.[talk.tryKey];
  if (tk) { Object.assign(tk, { got: m, max: q.marks, self: m, flag: u ? "overGenerous" : "clean" }); if (u) tk.u = 1; }
  if (!talk.review && state.lesson === st.id) scoreLessonQuestion(qid, m, { u, tryKey: tk ? talk.tryKey : undefined });
  else { recordAnswer(st.id, m, q.marks, talk.review ? "review" : "lesson", u ? { q: st.qi, u } : { q: st.qi }, { v: 1, a: logText(talk.heard) }); save(); }
  talk.answered++;
  await talkSay(m === q.marks ? "Full marks. Good." : m ? `${m} out of ${q.marks}. The missing point is the one to say next time.` : isNoAnswer(talk.heard) ? `No marks for that one yet, and that's fine. The examiner wants: ${q.ms.join(". ")}.` : "That's fine. Now you know what the examiner wants for that one.");
  if (talk && talk.token === my && !talk.paused) talkNext();
}
function talkNext() { if (!talk) return; talk.heard = ""; talk.picked = undefined; talk.numResult = null; talk.shown = false; talk.waiting = null;
  if (talk.i >= talk.steps.length - 1) return endTalk(); talk.i++; runTalk(); }
function talkBack() { if (!talk) return; talk.heard = ""; talk.picked = undefined; talk.numResult = null; talk.shown = false; talk.waiting = null; talk.i = Math.max(0, talk.i - 1); talk.paused = false; runTalk(); }

/* ---------- Screen: one thing at a time ---------- */
function renderTalkShell() {
  $("talk")?.remove();
  const el = document.createElement("div");
  el.id = "talk"; el.className = "talk"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Talk me through it");
  el.innerHTML = `<div class="talk-top"><span class="talk-title"></span><button class="btn talk-stop" data-talk="stop">Stop</button></div>
    <div class="progress"><span class="talk-bar"></span></div>
    <div class="talk-body" aria-live="polite"></div>
    <div class="talk-controls"><button class="btn" data-talk="back" aria-label="Back one step">Back</button><button class="btn" data-talk="pause">Pause</button><button class="btn" data-talk="repeat">Repeat</button><button class="btn primary" data-talk="next">Next</button></div>
    ${talkCanHear() ? "" : `<p class="muted small talk-nosr">This browser can't listen, so tap or type your answers. Everything is still read aloud.</p>`}`;
  document.body.appendChild(el);
  el.addEventListener("click", onTalkClick);
  el.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.id === "talk-num") { e.preventDefault(); answerNum(e.target.value); } });
}
function renderTalkStep() {
  const el = $("talk"); if (!el || !talk) return;
  const st = talk.steps[talk.i];
  el.querySelector(".talk-title").textContent = talk.review ? "Low-energy round" : LESSONS[talk.id].title;
  el.querySelector(".talk-bar").style.width = ((talk.i + 1) / talk.steps.length * 100) + "%";
  el.querySelector("[data-talk=pause]").textContent = talk.paused ? "Play" : "Pause";
  const heard = talk.heard ? `<p class="talk-heard muted">I heard: “${escapeHtml(talk.heard)}”</p>` : "";
  let html = `<p class="eyebrow">${escapeHtml(st.h || "")}</p>`;
  if (st.t === "say") html += `<p class="talk-line">${teachText(st.x)}</p>`;
  else if (st.t === "ex") html += `<p class="talk-line"><strong>${st.mine ? "Your turn" : "Worked example"}:</strong> ${teachText(st.q)}</p>
    ${talk.shown || !st.mine ? `<ol class="talk-steps">${st.s.map(s => `<li>${teachText(s)}</li>`).join("")}</ol><p><strong>Answer:</strong> ${teachText(st.a)}</p>` : `<button class="btn primary" data-talk="showex">Show me</button>`}`;
  else if (st.t === "mcq") {
    const it = st.item, picked = talk.picked;
    html += `<p class="talk-line">${teachText(it.q)}</p><div class="mcq-options">${it.options.map((o, i) => {
      const cls = picked === undefined ? "" : i === it.correct ? "right" : i === picked ? "wrong" : "dim";
      return `<button class="mcq-opt ${cls}" data-talk-pick="${i}" ${picked !== undefined ? "disabled" : ""}><span class="mcq-letter">${"ABCD"[i]}</span><span>${teachText(o)}</span></button>`; }).join("")}</div>
      ${picked !== undefined ? `<p class="ms">${teachText(it.why)}</p>` : heard}`;
  } else if (st.t === "num") {
    html += `<p class="talk-line">${teachText(st.q)}</p>
      ${talk.numResult ? `<p class="ms"><strong>${talk.numResult === "right" ? "Right." : `Not this time: ${teachText(st.a)}.`}</strong> ${teachText(st.why)}</p>`
        : `${heard}<div class="row"><label class="sr-only" for="talk-num">Your answer</label><input id="talk-num" class="num" inputmode="decimal" placeholder="Type it"><button class="btn primary" data-talk="num">Check</button></div>`}`;
  } else if (st.t === "q") {
    const q = LESSONS[st.id].questions[st.qi];
    html += `<p class="talk-line">${questionHtml(q)} <span class="marks">[${q.marks}]</span></p>${heard}
      ${talk.waiting === "mark" || talk.waiting === null && talk.heard !== "" ? `<div class="ms"><strong>Mark scheme</strong>${listHtml(q.ms)}
        <div class="score" role="group" aria-label="Marks you got">Marks you got: ${Array.from({ length: q.marks + 1 }, (_, m) => `<button class="score-btn" data-talk-mark="${m}">${m}</button>`).join("")}</div></div>`
        : `<button class="btn primary" data-talk="scheme">Show the mark scheme</button>`}`;
  }
  el.querySelector(".talk-body").innerHTML = html;
}
function onTalkClick(e) {
  if (!talk) return;
  const p = e.target.closest("[data-talk-pick]"); if (p && talk.picked === undefined) { talkStopAudio(); return answerMcq(Number(p.dataset.talkPick)); }
  const m = e.target.closest("[data-talk-mark]"); if (m) { talkStopAudio(); return markQ(Number(m.dataset.talkMark)); }
  const b = e.target.closest("[data-talk]"); if (!b) return;
  const a = b.dataset.talk;
  if (a === "stop") return endTalk();
  if (a === "pause") { talk.paused = !talk.paused; talk.token++; talkStopAudio(); if (talk.paused) { savePos(); renderTalkStep(); } else runTalk(); return; }
  if (a === "repeat") { talk.paused = false; talkStopAudio(); return runTalk(); }
  if (a === "back") { talkStopAudio(); return talkBack(); }
  if (a === "next") { talkStopAudio(); talk.token++; talk.paused = false; return talkNext(); }
  if (a === "showex") { talkStopAudio(); return revealEx(++talk.token); }
  if (a === "num") { talkStopAudio(); return answerNum($("talk-num").value); }
  if (a === "scheme") { talkStopAudio(); return showScheme(++talk.token); }
}
function initTalk() {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-talk-start]"); if (!b) return;
    startTalk({ id: b.dataset.talkStart });
  });
  document.addEventListener("keydown", (e) => {
    if (!talk) return;
    if (e.key === "Escape") { e.preventDefault(); return endTalk(); }
    if (e.key !== "Tab") return;   // keep Tab inside the panel while it covers the page
    const f = [...$("talk").querySelectorAll("button:not([disabled]), input")], at = f.indexOf(document.activeElement);
    if (at < 0 || (e.shiftKey ? at === 0 : at === f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
  });
  addEventListener("pagehide", () => { if (talk) { savePos(); talkStopAudio(); } });   // some browsers keep speaking after a reload
  document.addEventListener("visibilitychange", () => { if (talk && document.visibilityState === "hidden") savePos(); });
}
