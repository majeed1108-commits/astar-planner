/* =======================================================================
   PRACTICE: the smart quiz, past papers and official results.

   The quiz asks the Readiness Engine which points matter most right now
   (weak, overdue, exam soon, weak in papers) and leaves mastered points
   alone. Every answer is recorded as evidence, so priorities change after
   every question. Quick-recall cards are made from the lesson notes.
   ======================================================================= */
let quiz = null;      // quiz in progress (not saved; each answer is saved as you go)
let quizTimer = null;
const SECONDS_PER_MARK = 78;   // about 1.3 minutes per mark, like the real papers

function makeCards(id) {
  const L = LESSONS[id], cards = [];
  L.terms.forEach(term => {
    const t = term.split(" / ")[0].trim();
    if (t.length < 4) return;
    const pattern = new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    // The blank must fall in plain words, never inside maths notation.
    const inMath = (n, at) => [...n.matchAll(/\\\(.*?\\\)|\\\[.*?\\\]/g)].some(m => at >= m.index && at < m.index + m[0].length);
    const note = L.notes.find(n => { const at = n.search(pattern); return at >= 0 && !inMath(n, at); });
    if (note) cards.push({ type: "card", pointId: id, front: note.replace(pattern, "______"), back: note.match(pattern)[0], full: note });
  });
  return cards;
}

// Weighted random pick: higher priority is more likely, so quizzes vary but stay focused.
function weightedPick(items, n) {
  return items.map(it => ({ it, key: Math.pow(Math.random(), 1 / Math.max(0.0001, it.priority * it.priority)) }))
    .sort((a, b) => b.key - a.key).slice(0, n).map(x => x.it);
}

// Pick an index with probability proportional to its weight.
function weightedIndex(ws) {
  const total = ws.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < ws.length; i++) { r -= ws[i]; if (r < 0) return i; }
  return ws.length - 1;
}

// A point you've studied: a lesson you've finished (core.js lessonStudied). Quizzes ask only about
// these, so they never test lessons you haven't reached yet. (A single answer or a rating used to
// count, so one practice question on an unstarted topic put it into recall.)
const studiedPoint = (id) => lessonStudied(id);

function buildQuiz({ mode = "smart", subjectKey = null, unitCode = null, topicId = null, fromId = null, length = 10, pointIds = null, kind = null }) {
  let points;
  const hasKind = (id) => !kind || LESSONS[id].questions.some(q => !q.later && qKindOf(q) === kind);
  if (pointIds) {
    // A focused set (e.g. a recurring weakness): weakest first, each point at most twice.
    const ranked = pointIds.filter(id => LESSONS[id] && pointInfo(id) && hasKind(id)).sort((a, b) => pointMastery(a).m - pointMastery(b).m);
    points = [...ranked, ...ranked].slice(0, length).map(pointInfo);
    return points.map(p => ({ type: "slot", pointId: p.id, mode: "focus", kind }));
  }
  if (kind) {
    const ranked = rankedPoints({ subjectKey, unitCode, onlyWithLessons: true }).filter(p => hasKind(p.id) && studiedPoint(p.id));
    return weightedPick(ranked.slice(0, Math.max(length * 3, 30)), length).map(p => ({ type: "slot", pointId: p.id, mode: "focus", kind }));
  }
  if (mode === "due") {
    // Reviews: most at risk of being forgotten first (review.js), asked as recall questions.
    const risk = typeof reviewRisk === "function" ? reviewRisk : (id) => overdueDays(id);
    points = dueIds().map(pointInfo).filter(p => (!subjectKey || p.subjectKey === subjectKey) && (!unitCode || p.unit.code === unitCode))
      .sort((a, b) => risk(b.id) - risk(a.id)).slice(0, length);
    return points.map(p => ({ type: "slot", pointId: p.id, mode: "recall", review: true }));
  } else if (mode === "mistakes") {
    points = recentMistakes(7).map(pointInfo).filter(p => (!subjectKey || p.subjectKey === subjectKey) && (!unitCode || p.unit.code === unitCode)).slice(0, length);
  } else {
    let ranked = rankedPoints({ subjectKey, unitCode, topicId, onlyWithLessons: true });
    ranked = ranked.filter(p => p.id === fromId || studiedPoint(p.id));
    if (mode === "mcq") ranked = ranked.filter(p => hasMcq(p.id));
    if (!topicId) ranked = ranked.slice(0, Math.max(length * 3, 30));
    if (mode === "timed") ranked = ranked.filter(p => LESSONS[p.id].questions.some(q => q.marks >= 3)).concat(ranked);
    points = weightedPick(ranked.filter(p => p.priority > 0 || topicId), length);
  }
  // Mix topics so neighbouring questions differ (interleaving), unless one topic was asked for.
  if (!topicId && mode !== "due") points = interleave(points, p => p.topic.id);
  if (mode === "cards") return points.map(p => { const c = makeCards(p.id); return c.length ? c[Math.floor(Math.random() * c.length)] : { type: "slot", pointId: p.id, mode }; });
  if (mode === "mcq") {
    // A topic or unit quiz with few points goes round again, with a different question each time.
    const ps = points.filter(p => hasMcq(p.id)), left = {}, out = [];
    for (const p of ps) left[p.id] = mcqPool(p.id).map((_, i) => i).sort(() => Math.random() - 0.5);
    const rounds = topicId || unitCode ? 99 : 1;
    for (let r = 0; r < rounds && out.length < length; r++) {
      const before = out.length;
      for (const p of ps) if (out.length < length && left[p.id].length) out.push(mcqItem(p.id, left[p.id].pop()));
      if (out.length === before) break;
    }
    return out;
  }
  // A topic quiz on only one or two studied lessons goes round them again (with different questions)
  // rather than reaching into lessons you haven't done.
  if (topicId && points.length) for (let i = 0; points.length < length; i++) points.push(points[i]);
  // Questions are chosen one at a time as you reach them, so the difficulty can follow how you're doing.
  return points.map(p => ({ type: "slot", pointId: p.id, mode, timed: mode === "timed" }));
}

/* ---------- Adaptive difficulty ----------
   Three levels: build (short questions and recall cards), balanced, stretch
   (long, high-mark questions). The starting level comes from your recent
   accuracy overall (adapt.js), then each point's own mastery moves it a step,
   and within a quiz it steps up after two strong answers in a row and down
   after a weak one. */
const LEVELS = ["build", "balanced", "stretch"];
// Share of smart-quiz slots given to multiple choice at each level (after recall cards).
const MCQ_SHARE = { build: 0.2, balanced: 0.15, stretch: 0.05 };
const LEVEL_LABEL = { build: "Building up", balanced: "Balanced", stretch: "Stretch" };
function pointLevel(pointId, shift = 0) {
  const base = LEVELS.indexOf(adaptModel().difficulty.level);
  const pm = pointMastery(pointId);
  const own = !pm.known ? 0 : pm.m < 0.4 ? -1 : pm.m >= 0.8 ? 1 : 0;
  const i = clamp(base + own + shift, 0, 2);
  const why = [`your recent accuracy suggests ${LEVEL_LABEL[LEVELS[base]].toLowerCase()}`];
  if (own) why.push(own < 0 ? "this point is still weak" : "you know this point well");
  if (shift) why.push(shift > 0 ? "you've answered strongly in this quiz" : "the last answer was hard going");
  return { level: LEVELS[i], why: why.join("; ") };
}
function quizShift(results) {
  let shift = 0, run = 0;
  for (const r of results) {
    const p = r.got / r.max;
    if (p < 0.4) { shift = Math.max(-1, shift - 1); run = 0; }
    else if (p >= 0.8) { run++; if (run >= 2) { shift = Math.min(1, shift + 1); run = 0; } }
    else run = 0;
  }
  return shift;
}
function resolveSlot(it, shift, used = []) {
  const qs = LESSONS[it.pointId].questions, { level, why } = pointLevel(it.pointId, shift);
  // v6.39: one written question that shows you understand a lesson (Today's list): the first core
  // question you haven't answered, else the one you scored lowest on.
  if (it.written) {
    const core = typeof coreQuestions === "function" ? coreQuestions(it.pointId).map(o => o.qi) : qs.map((_, i) => i);
    const fresh1 = core.find(i => state.scores[it.pointId + "#" + i] === undefined);
    const qi = fresh1 ?? core.slice().sort((a, b) => state.scores[it.pointId + "#" + a] / qs[a].marks - state.scores[it.pointId + "#" + b] / qs[b].marks)[0] ?? 0;
    return { type: "exam", pointId: it.pointId, qi, level, why };
  }
  // Checking without help: always a written question, and one you haven't met if there is one.
  if (it.written2) return { type: "exam", pointId: it.pointId, qi: chooseQuestion(it.pointId) ?? 0, level, why, review: true };
  // Questions already asked on this point in this quiz are skipped while others remain.
  const fresh = (i) => used.length >= qs.length || !used.includes(i) ? 1 : 0;
  // Questions that belong to a later unit are never asked here.
  const open = qs.map((_, i) => i).filter(i => !qs[i].later);
  // Reviews and retries are active recall: a blank to fill or a written answer, never multiple choice.
  // A retry uses a different question from the one just missed.
  if (it.mode === "recall") {
    const cards = makeCards(it.pointId), route = it.route || routeFor(it.pointId);
    // Why it was last missed decides what comes back (js/lost-marks.js): key terms first if it wasn't known,
    // otherwise a question that practises that slip, misreading or wording.
    if (route && !(route === "know" && !it.retry)) {
      if (route === "know" && cards.length) return { ...cards[Math.floor(Math.random() * cards.length)], level, why, review: it.review, retry: it.retry, route };
      const qi = questionForCause(it.pointId, route, { avoid: it.avoidQ, used });
      if (qi !== null && (it.route || it.retry || unseenQuestion(it.pointId, qi)))
        return { type: "exam", pointId: it.pointId, qi, level, why, review: it.review, retry: it.retry, name: it.name, route, ask: route === "read" && !it.name ? commandChoices(qs[qi]) : null };
    }
    if (cards.length && Math.random() < (it.retry ? 0.5 : 0.15)) return { ...cards[Math.floor(Math.random() * cards.length)], level, why, review: it.review, retry: it.retry };
    // A question you haven't met, if there is one (js/variants.js); otherwise the one from longest ago.
    const keep = { level, why, review: it.review, retry: it.retry, name: it.name };
    const unseen = pickUnseen(it.pointId, { avoid: it.avoidQ, used });
    if (unseen !== null) return { type: "exam", pointId: it.pointId, qi: unseen, ...keep };
    if (!it.retry && !used.length) return { type: "exam", pointId: it.pointId, qi: oldestQuestion(it.pointId, it.avoidQ), ...keep };
    let idx = open.filter(i => i !== it.avoidQ);
    if (!idx.length) idx = open;
    return { type: "exam", pointId: it.pointId, qi: idx[weightedIndex(idx.map(i => difficultyWeight(qs[i].marks, level) * (fresh(i) || 0.001)))], level, why, review: it.review, retry: it.retry };
  }
  if (it.kind) {
    const idx = open.filter(i => qKindOf(qs[i]) === it.kind);
    if (idx.length) return { type: "exam", pointId: it.pointId, qi: idx[weightedIndex(idx.map(i => difficultyWeight(qs[i].marks, level)))], level, why };
  }
  if (it.mode === "smart") {
    const r = Math.random(), cs = cardShare(level), ms = MCQ_SHARE[level];
    if (r < cs) {
      const cards = makeCards(it.pointId);
      if (cards.length) return { ...cards[Math.floor(Math.random() * cards.length)], level, why };
    } else if (r < cs + ms && hasMcq(it.pointId) && !(typeof mcqEnoughToday === "function" && mcqEnoughToday(it.pointId))) return { ...mcqItem(it.pointId), level, why };
  }
  let qi = open[weightedIndex(open.map(i => difficultyWeight(qs[i].marks, level) * (fresh(i) || 0.001)))];
  // Timed: an A* question you haven't tried, or else the A* or longest question you did longest ago.
  if (it.timed) {
    const last = (i) => (state.history[it.pointId] || []).filter(e => e.q === i).map(e => e.d).sort().pop() || "";
    const pool = open.some(i => qs[i].x) ? open.filter(i => qs[i].x) : open;
    qi = astarLeft(it.pointId)[0] ?? pool.slice().sort((a, b) => last(a).localeCompare(last(b)) || qs[b].marks - qs[a].marks)[0];
  }
  return { type: "exam", pointId: it.pointId, qi, timed: it.timed, level, why };
}

function startQuiz(options) {
  stopTimer();
  const items = options.items || buildQuiz(options);
  showTab("practice"); showView($("tab-practice"), "quiz");
  if (!items.length) {
    const why = options.mode === "due" ? "No reviews are due right now." : options.mode === "mistakes" ? "No recent mistakes to redo. Nice." : options.topicId ? "You haven't studied any lessons in this topic yet. Finish a lesson first, then quiz yourself on it." : "Quizzes only ask about lessons you've finished, and none match yet. Finish a lesson in Learn first, then come back.";
    $("quiz-area").innerHTML = `<div class="card empty"><p>${why}</p><button class="btn primary" data-again="1">Start a smart quiz</button></div>`;
    return;
  }
  adaptBegin(quizMethod(options.pointIds || options.kind ? "mistakes" : options.mode));
  quiz = { items, i: 0, shown: false, results: [], ticks: new Set(), explain: null, readinessBefore: readiness(), actionKey: options.actionKey || null, mixup: options.mixup || null, cause: options.cause || null,
    starter: options.starter || null, place: !!options.place, go: options.go || 0, before: options.before || null, dayWasActive: activeDay(state.activity[todayStr()]), planned: items.length, t: logStart() };
  logEvent("pq", { m: options.mode || "smart", n: items.length });
  $("quiz-setup").classList.add("collapsed");
  renderQuizItem();
  $("quiz-area").scrollIntoView?.({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
}

function stopTimer() { clearInterval(quizTimer); quizTimer = null; }
function startTimer(seconds) {
  stopTimer();
  const end = Date.now() + seconds * 1000;
  const tick = () => {
    const el = $("quiz-timer");
    if (!el) return stopTimer();
    const left = Math.max(0, Math.round((end - Date.now()) / 1000));
    el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
    el.classList.toggle("low", left <= 30);
    if (left === 0) { stopTimer(); el.textContent = "Time's up"; if (quiz && !quiz.shown) { quiz.overtime = true; lockQuizAnswer(); } }
  };
  tick(); quizTimer = setInterval(tick, 1000);
}

// Optional AI marking of the typed answer (only when a key is set in Settings).
function aiMarkBlock(it) {
  if (!aiOn()) return "";
  const a = quiz.ai;
  if (!a) return !isNoAnswer(quiz.draft) ? `<div class="row"><button class="btn" id="quiz-ai">Mark my answer with AI</button><span class="muted">or mark it yourself below</span></div>` : "";
  if (a.busy) return `<p class="muted" role="status">Marking your answer…</p>`;
  if (a.err) return `<p class="form-error" role="alert">${escapeHtml(a.err)}</p>`;
  const r = a.result;
  return `<div class="box tip ai-result" role="status"><strong>AI examiner: ${r.marks}/${LESSONS[it.pointId].questions[it.qi].marks}</strong> <span class="pill">AI</span>
    <p>${escapeHtml(r.feedback)}</p>${r.misconception ? `<p><strong>Misconception:</strong> ${escapeHtml(r.misconception)}</p>` : ""}
    <p class="muted">The points it credited are ticked below. Check them, change anything you disagree with, then save.</p></div>`;
}

// "How sure are you?" before the answer is shown. Optional: skipping it is fine.
function confidenceRow() {
  return `<div class="conf-row" role="group" aria-label="How sure are you? (optional)"><span class="muted">How sure are you?</span>
    ${[3, 2, 1].map(k => `<button class="conf-btn ${quiz.cf === k ? "on" : ""}" data-cf="${k}" aria-pressed="${quiz.cf === k}">${CONFIDENCE[k]}</button>`).join("")}</div>`;
}
function questionMeta(it, L) {
  const kind = it.type === "mcq" ? "mcq" : it.type === "card" ? "card" : qKindOf(L.questions[it.qi]);
  return `<span class="pill kind-pill" data-tip="${escapeHtml(KIND_INFO[kind].tip)}">${escapeHtml(KIND_INFO[kind].label)}</span>`;
}

// A lesson question that says "the reaction above" leans on the one before it; in a quiz,
// where it appears on its own, that question is shown first so it makes sense.
function followsOn(L, qi) {
  const m = qi > 0 && /\b([a-z]+) above\b/i.exec(L.questions[qi].q);
  if (!m || !/^(reaction|titration|steps|boat|experiment|circuit|data|results)$/i.test(m[1])) return null;
  const stem = m[1].slice(0, 4).toLowerCase();
  for (let i = qi - 1; i >= 0; i--) if (L.questions[i].q.toLowerCase().includes(stem)) return i;
  return qi - 1;
}

function renderQuizItem() {
  if (!quiz) { $("quiz-area").innerHTML = ""; return; }
  if (quiz.i >= quiz.items.length) return renderQuizSummary();
  if (quiz.items[quiz.i].type === "slot") {
    const pid = quiz.items[quiz.i].pointId;
    const used = quiz.items.slice(0, quiz.i).filter(x => x.type === "exam" && x.pointId === pid).map(x => x.qi);
    quiz.items[quiz.i] = resolveSlot(quiz.items[quiz.i], quizShift(quiz.results), used);
  }
  const it = quiz.items[quiz.i], p = pointInfo(it.pointId), L = LESSONS[it.pointId];
  if (!quiz.shownAt) { quiz.shownAt = Date.now(); quiz.qt = logStart(); }
  const head = `<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${quiz.items.length}" aria-valuenow="${quiz.i}"><span style="width:${quiz.i / quiz.items.length * 100}%"></span></div>
    <div class="quiz-meta"><p class="eyebrow">${quiz.place ? `Placement check · about ${Math.max(1, Math.round(placeLimit() - placeMinutes()))} min left · ${escapeHtml(p.unit.code)}` : `${quiz.before ? "Before and after · " : ""}${it.warm ? "Warm-up · " : it.retry ? "Second try · " : it.review ? "Review · " : ""}Question ${quiz.i + 1} of ${quiz.items.length} · ${shortSubject(p.subjectKey)} · ${escapeHtml(p.unit.code)}${it.name && it.named === undefined ? "" : ` · ${escapeHtml(L.title)}`}`}</p>
    <span class="row tight">${it.ask && it.asked === undefined ? "" : questionMeta(it, L)}${it.level ? `<span class="pill level-${it.level}" data-tip="Difficulty: ${escapeHtml(it.why)}">${LEVEL_LABEL[it.level]}</span>` : ""}
    ${it.timed ? `<span class="timer" id="quiz-timer" aria-live="off"></span>` : ""}</span></div>`;
  let body;
  if (it.type === "exam" && it.name && it.named === undefined) {
    // Name the method first: choosing what a question is about is half of answering it.
    body = `<div class="q">${questionHtml(L.questions[it.qi])} <span class="marks">[${L.questions[it.qi].marks}]</span></div>
      <p><strong>Before you answer: which idea does this need?</strong></p>
      <div class="mcq-options" role="group" aria-label="Which idea?">${it.name.map(id => `<button class="mcq-opt" data-name="${id}"><span>${escapeHtml(LESSONS[id].title)}</span></button>`).join("")}</div>`;
  } else if (it.type === "exam" && it.ask && it.asked === undefined) {
    body = `<div class="q">${questionHtml(L.questions[it.qi])} <span class="marks">[${L.questions[it.qi].marks}]</span></div>
      <p><strong>Before you answer: what does this question want?</strong></p>
      <div class="mcq-options" role="group" aria-label="What does it want?">${it.ask.keys.map(k => `<button class="mcq-opt" data-ask="${k}"><span>${escapeHtml(COMMANDS[k][1])}</span></button>`).join("")}</div>`;
  } else if (it.type === "exam") {
    const q = L.questions[it.qi];
    const lead = followsOn(L, it.qi);
    body = `${lead !== null ? `<div class="box follows-on"><p class="muted small">This question follows on from:</p><div class="q">${questionHtml(L.questions[lead])}</div></div>` : ""}
      <div class="q">${questionHtml(q)} <span class="marks">[${q.marks}]</span></div>
      ${it.named !== undefined && !quiz.shown && !quiz.explain ? `<p class="${it.named === it.pointId ? "good-note" : "named-miss"}">${it.named === it.pointId ? `${icon("check", 16)} Yes: ${escapeHtml(L.title)}.` : `This one is about <strong>${escapeHtml(L.title)}</strong>, not ${escapeHtml(LESSONS[it.named].title)}. Spotting that is exactly what this practises.`}</p>` : ""}
      ${quiz.shown || quiz.explain ? "" : it.asked !== undefined ? `<p class="${it.asked === it.ask.right ? "good-note" : "named-miss"}">${it.asked === it.ask.right ? `${icon("check", 16)} Yes.` : `Look again: <strong>${escapeHtml(COMMANDS[it.ask.right][1].toLowerCase())}</strong>.`} ${escapeHtml(KIND_INFO[it.ask.right].tip)}</p>`
        : it.route && (it.route === "read" || ROUTE_FITS[it.route]?.(q)) ? routeHintHtml(it.route, q) : ""}
      <label class="sr-only" for="quiz-answer">Your answer</label>
      ${quiz.shown || quiz.explain ? "" : `<div class="prelock"><textarea id="quiz-answer" placeholder="${q.check || q.worked ? "Write your working. On paper? Type your main steps and final answer here" : "Write your answer. On paper? Type your main points here"}">${escapeHtml(quiz.draft || "")}</textarea>
      ${answerCheckHtml(it.pointId + "#" + it.qi, q)}</div>`}
      ${quiz.place && !quiz.shown && !quiz.explain ? `<p class="muted small">Write what you can. If it's new to you, say so: that's useful too.</p>` : ""}
      ${quiz.explain && quiz.zero ? `${noAnswerHtml(q)}${helpedLine(quiz.tryKey)}${causeHtml(quiz.tryKey)}${fixHtml(quiz.tryKey)}<div class="row"><button class="btn primary" id="quiz-next">${quiz.i + 1 < quiz.items.length ? "Next question" : "See results"}</button><button class="chip-btn" data-learn="${it.pointId}">Open the lesson</button></div>`
       : quiz.explain ? `<div class="ms"><strong>${quiz.auto ? "Marked by the app: " : "You scored "}${quiz.explain.got}/${q.marks}</strong>${quiz.explain.got < q.marks ? `<p class="muted small">${missLine()}</p>` : `<p class="muted small">Your final answer is right, so the working marks follow.</p>${listHtml(q.ms)}${solutionHtml(q)}`}${doubtHtml(quiz.tryKey)}</div>${helpedLine(quiz.tryKey)}${quiz.explain.got === q.marks ? "" : `${causeHtml(quiz.tryKey)}${explainHtml(it.pointId, it.qi, quiz.explain.got, quiz.explain.missed)}${fixHtml(quiz.tryKey)}`}
         <div class="row"><button class="btn primary" id="quiz-next">${quiz.i + 1 < quiz.items.length ? "Next question" : "See results"}</button><button class="chip-btn" data-learn="${it.pointId}">Open the lesson</button></div>`
       : quiz.shown ? `${quiz.overtime ? '<p class="warn-text">Time\'s up. Mark what you wrote in time.</p>' : ""}${aiMarkBlock(it)}${markBoxHtml("quiz")}`
       : `${quiz.place ? "" : confidenceRow()}<div class="row"><button class="btn primary" id="quiz-reveal">Lock in my answer and check</button>${quiz.place ? `<button class="btn ghost" id="quiz-dontknow">I don't know this yet</button>` : ""}</div>${quiz.place || it.timed ? "" : stuckHtml(it.pointId + "#" + it.qi)}`}`;
  } else if (it.type === "mcq") {
    const picked = quiz.mcqPick;
    body = `<p class="q">${escapeHtml(it.q)} <span class="marks">[1]</span></p>
      ${picked === undefined ? confidenceRow() : ""}
      <div class="mcq-options" role="group" aria-label="Options">${it.options.map((o, i) => {
        const cls = picked === undefined ? "" : i === it.correct ? "right" : i === picked ? "wrong" : "dim";
        return `<button class="mcq-opt ${cls}" data-mcq="${i}" ${picked !== undefined ? "disabled" : ""}><span class="mcq-letter">${"ABCD"[i]}</span><span>${escapeHtml(o)}</span>${picked !== undefined && i === it.correct ? `<span class="sr-only"> (correct answer)</span>` : ""}${picked === i && i !== it.correct ? `<span class="sr-only"> (your answer)</span>` : ""}</button>`;
      }).join("")}</div>
      ${picked === undefined ? "" : `<div class="ms mcq-feedback ${picked === it.correct ? "good" : "bad"}" role="status">
        <strong>${picked === it.correct ? (it.warm ? "Correct. Warmed up." : "Correct.") : `Not this time. The answer is ${"ABCD"[it.correct]}.`}</strong>${quiz.cf === 3 && picked !== it.correct ? ` <span class="pill">Sure but missed: better found now than in the exam</span>` : ""}
        ${picked === it.correct ? "" : `<p class="muted small">${missLine()}</p>`}
        <p>${escapeHtml(it.why)}</p>${doubtHtml(`${it.pointId}|mcq${it.n}`).replace("data-doubt", `data-what="${escapeHtml(it.q)}" data-doubt`)}</div>
        <div class="row"><button class="btn primary" id="quiz-next">${quiz.i + 1 < quiz.items.length ? "Next question" : "See results"}</button><button class="chip-btn" data-learn="${it.pointId}">Open the lesson</button></div>`}`;
  } else {
    body = `<p><span class="pill">Quick recall</span> Fill the blank:</p>
      <p class="q">${escapeHtml(it.front)}</p>
      ${quiz.shown ? `<div class="ms"><strong>Answer: ${escapeHtml(it.back)}</strong><p class="muted">${escapeHtml(it.full)}</p>
         <div class="score"><button class="btn" data-card="0">Not yet</button><button class="btn primary" data-card="1">Got it</button></div></div>`
       : `${confidenceRow()}<button class="btn primary" id="quiz-reveal">Show answer</button>`}`;
  }
  const mixLine = quiz.i === 0 && quiz.items.some(x => x.mixed) && !quiz.place ? `<p class="muted small mix-why">Topics are mixed on purpose. ${MIX_WHY.slice(MIX_WHY.indexOf("It feels"))}</p>` : "";
  $("quiz-area").innerHTML = `<div class="card quiz-card fade-in">${head}${mixLine}${body}
    <div class="row spread"><span class="muted">${quiz.place ? "Your place is saved after every question." : "Each answer updates this point's mastery and its next review."}</span><button class="btn ghost" id="quiz-stop">${quiz.place ? "Stop for now" : "End quiz"}</button></div></div>`;
  if (it.timed && !quiz.shown && !quizTimer) startTimer(L.questions[it.qi].marks * SECONDS_PER_MARK);
  if (quiz.explain || quiz.mcqPick !== undefined) $("quiz-next")?.focus();
  else if (quiz.shown) $("quiz-area").querySelector(".mb-pt,[data-card]")?.focus({ preventScroll: true });
}

// What a miss means, said plainly: it's part of how memory works, not a verdict.
const MISS_LINES = [
  "A miss you then correct is remembered better than an answer you never got wrong. This one comes back tomorrow.",
  "Forgetting and then relearning is how memory gets stronger. It's back tomorrow, and it'll be easier.",
  "Every mark you find missing here is one you won't lose in the exam.",
  "This is the useful kind of wrong: you've just found exactly what to fix."
];
function missLine() { return MISS_LINES[(quiz?.i || 0) % MISS_LINES.length]; }
// Lock the written answer: an empty one or "I don't know" is 0, anything else goes to the mark box.
function lockQuizAnswer() {
  const it = quiz.items[quiz.i];
  stopTimer();
  if (it.type !== "exam") { quiz.shown = true; return renderQuizItem(); }
  const q = LESSONS[it.pointId].questions[it.qi], qid = it.pointId + "#" + it.qi;
  quiz.draft = $("quiz-answer")?.value ?? quiz.draft ?? "";
  const fin = finalAnswerOf(qid, q), text = withFinal(quiz.draft, fin.text);
  quiz.draft = text; quiz.shown = true; quiz.wasNew = unseenQuestion(it.pointId, it.qi);
  quiz.tryKey = lockTry(qid, text, it.place ? "place" : it.timed ? "timed" : it.review ? "review" : "quiz");
  if (isNoAnswer(text)) { zeroTry(quiz.tryKey, q.marks); quiz.zero = true; return answerQuiz(0, q.marks); }
  const auto = state.tries[quiz.tryKey].h === 3 ? null : autoMark(q, text, numberRight(q, text, fin.right));
  if (auto !== null) { autoTry(quiz.tryKey, auto, q.marks); quiz.auto = true; return answerQuiz(auto, q.marks); }
  delete markBox.quiz;
  startMarkBox("quiz", { qid, q, text, tryKey: quiz.tryKey, done: (got, info) => { quiz.ticks = new Set(info.ticks); quiz.doubt = markExtra(info); answerQuiz(got, q.marks); } }).right = numberRight(q, text, fin.right);
  save(); renderQuizItem();
}
function answerQuiz(got, max) {
  stopTimer();
  const it = quiz.items[quiz.i];
  const before = pointMastery(it.pointId).m, boxBefore = leitnerBox(it.pointId), firstEvidence = !state.history[it.pointId]?.length;
  const extra = it.type === "exam" ? { q: it.qi } : {};
  if (quiz.doubt) Object.assign(extra, quiz.doubt);
  if (it.type === "exam" && quiz.wasNew) extra.un = 1;
  if (it.type === "exam") Object.assign(extra, helpExtra(quiz.tryKey), quiz.zero ? { z: 1 } : {}, quiz.auto ? { am: 1 } : {});
  if (quiz.cf) extra.cf = quiz.cf;
  if (quiz.shownAt) extra.t = Math.min(1800, Math.round((Date.now() - quiz.shownAt) / 1000));
  const how = { w: "practice", n: it.type === "mcq" ? it.n : null, a: logText(it.type === "mcq" ? it.options[quiz.mcqPick] : quiz.draft), rt: it.retry ? 1 : null, ...logTook(quiz.qt) };
  // A second try later in the same session is practice, not evidence: tomorrow's review is the real test.
  if (it.retry) {
    logEvent("ans", { id: it.pointId, s: it.type, got, max, ...extra, t: null, ...how }); save();
    (quiz.retries ||= []).push({ pointId: it.pointId, ok: got / max >= 0.65 });
    if (it.type === "mcq") { renderQuizItem(); return; }
    if (it.type === "exam" && got < max) { quiz.explain = { got, missed: null }; renderQuizItem(); return; }
    return nextQuizItem();
  }
  recordAnswer(it.pointId, got, max, it.place ? "place" : it.type === "card" ? "card" : it.type === "mcq" ? "mcq" : it.timed ? "timed" : it.review ? "review" : "quiz", extra, how);
  if (it.place) {
    placeRecord(it, got, max, extra.u); save();
    const more = placeNext();
    if (more) { quiz.items.push(more); return nextQuizItem(); }
    state.place.done = todayStr(); save();
    return nextQuizItem();
  }
  // A clear miss comes back once, a few questions later, as a different recall question.
  if (got / max < 0.5 && !extra.hp && !it.warm && !it.timed && !quiz.starter && !(quiz.retried ||= new Set()).has(it.pointId)) {
    quiz.retried.add(it.pointId);
    const at = Math.min(quiz.items.length, quiz.i + 4);
    quiz.items.splice(at, 0, { type: "slot", pointId: it.pointId, mode: "recall", retry: true, avoidQ: it.type === "exam" ? it.qi : undefined });
  }
  // Helped: nothing was proved, so no gain is shown and no second try is needed today.
  quiz.results.push({ helped: extra.hp || 0, pointId: it.pointId, got, max, before, after: pointMastery(it.pointId).m, cf: quiz.cf || null, boxBefore, firstEvidence });
  checkMilestones();
  if (typeof markDay === "function") markDay();
  // Multiple choice: show the answer and why, then move on with Next.
  if (it.type === "mcq") { renderQuizItem(); return; }
  save();
  // Dropped marks on an exam question: explain before moving on.
  if (it.type === "exam" && (got < max || quiz.auto)) {
    const missed = quiz.ticks?.size ? LESSONS[it.pointId].questions[it.qi].ms.map((_, i) => i).filter(i => !quiz.ticks.has(i)) : null;
    quiz.explain = { got, missed };
    renderQuizItem();
    return;
  }
  nextQuizItem();
}
function nextQuizItem() {
  quiz.i++; quiz.shown = false; quiz.overtime = false; quiz.draft = ""; quiz.explain = null; quiz.ticks = new Set();
  quiz.zero = false; quiz.auto = false; quiz.doubt = 0; quiz.wasNew = false; quiz.tryKey = null; delete markBox.quiz;
  quiz.cf = null; quiz.shownAt = null; quiz.ai = null; delete quiz.mcqPick;
  renderQuizItem();
}

function renderQuizSummary() {
  stopTimer();
  adaptEnd();
  logEvent("pqe", { n: quiz.results.length, of: quiz.stopped ? quiz.planned : quiz.results.length, ...logTook(quiz.t) }); save();
  $("quiz-setup").classList.remove("collapsed");
  if (quiz.place) { $("quiz-setup").classList.add("collapsed"); $("quiz-area").innerHTML = placeSummaryHtml(!!state.place?.done); quiz = null; window.scrollTo(0, 0); return; }
  if (!quiz.results.length) { quiz = null; $("quiz-area").innerHTML = ""; return; }
  // One question from the reminder link: a short end, not a full report.
  if (quiz.go) { const q = quiz; quiz = null; $("quiz-setup").classList.add("collapsed"); $("quiz-area").innerHTML = goMoreHtml(q); window.scrollTo(0, 0); return; }
  const before = quiz.before ? { id: tryPoint(quiz.before), x: saveBeforeAfter(quiz.before, tryPoint(quiz.before)) } : null;
  const got = quiz.results.reduce((s, r) => s + r.got, 0), max = quiz.results.reduce((s, r) => s + r.max, 0);
  const score = max ? Math.round(got / max * 100) : 0;
  const after = readiness(), change = after - quiz.readinessBefore;
  const weak = [...new Set(quiz.results.filter(r => r.got / r.max < 0.65).map(r => r.pointId))];
  const up = quiz.results.filter(r => r.after > r.before + 0.005).length;
  // Points answered on an earlier day and got right again now: proof of memory.
  const remembered = new Set(quiz.results.filter(r => r.got === r.max && !r.firstEvidence && (state.history[r.pointId] || []).some(e => e.d < todayStr())).map(r => r.pointId)).size;
  const sureWrong = [...new Set(quiz.results.filter(r => r.cf === 3 && r.got / r.max < 0.5).map(r => r.pointId))];
  if (quiz.actionKey) { markActionDone(quiz.actionKey); pendingAction = null; }
  if (quiz.cause && !quiz.stopped) causeSetDone(quiz.cause, got, max);
  if (quiz.mixup && typeof mixDone === "function") mixDone(quiz.mixup, score);
  const retries = quiz.retries || [], retryOk = retries.filter(r => r.ok).length;
  logReadiness(); save();
  if (quiz.starter) {
    $("quiz-setup").classList.add("collapsed");
    $("quiz-area").innerHTML = starterSummaryHtml(quiz); quiz = null;
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }
  const rw = sessionRewards(quiz.results, { dayWasActive: quiz.dayWasActive });
  // Subjects with no real paper yet: no "readiness 0 → 0".
  const quizSubjects = [...new Set(quiz.results.map(r => pointInfo(r.pointId).subjectKey))];
  const earlyKeys = quizSubjects.every(subjectEarly);
  $("quiz-area").innerHTML = `<div class="card fade-in">
    <div class="summary-head">${ring(score / 100, score + "%", `${got}/${max}`, { size: 96 })}
      <div><h3>Quiz complete</h3>
        ${earlyKeys ? `<p>${plural(up, "point")} gained mastery.</p>`
          : `<p>${plural(up, "point")} gained mastery. ${change ? `A* readiness ${quiz.readinessBefore} → <strong>${after}</strong> (${change > 0 ? "+" : ""}${change}).` : `A* readiness holds at <strong>${after}</strong>.`}</p>`}
        <p class="muted">Priorities have been updated: weak answers come back tomorrow, strong ones later.</p></div></div>
    ${before?.x ? beforeAfterHtml(before.id, before.x) : ""}
    ${quiz.named ? `<p class="${quiz.named.ok === quiz.named.n ? "good-note" : "muted"}">You named the right method first on ${quiz.named.ok} of ${quiz.named.n}.</p>` : ""}
    ${retries.length ? `<p class="${retryOk ? "good-note" : "muted"}">${icon("redo", 16)} Second tries: ${retryOk} of ${retries.length} right after a gap. ${retryOk === retries.length ? "Missed, then recalled: that's how memories get stronger." : "The rest come back later today and tomorrow."}</p>` : ""}
    ${quiz.mixup ? `<div class="row"><button class="btn" data-mix-side="${escapeHtml(quiz.mixup)}">See the pair side by side</button></div>` : ""}
    ${remembered ? `<p class="good-note">${icon("check", 16)} You remembered ${plural(remembered, "thing")} from an earlier day. That's memory doing its job.</p>` : ""}
    ${sureWrong.length ? `<div class="notice"><div><strong>${plural(sureWrong.length, "thing")} you were sure about</strong><p class="muted">These are the most valuable finds: a misunderstanding caught now can't cost marks in the exam. They come back first.</p></div></div>` : ""}
    ${weak.length ? `<h4>Coming back tomorrow, so they stick</h4><ul class="list">${weak.map(id =>
      `<li><span>${escapeHtml(LESSONS[id].title)} <span class="muted">${pointInfo(id).unit.code}</span></span><button class="chip-btn" data-learn="${id}">Lesson</button></li>`).join("")}</ul>`
      : "<p class=\"good-note\">Nothing under 65%. Well done.</p>"}
    ${rewardsHtml(rw)}
    ${nextStepHtml(rw, weak)}
    <div class="row"><button class="btn" data-again="1">New smart quiz</button><button class="btn ghost" data-go="coach">Back to Coach</button></div></div>`;
  quiz = null;
}

// The quiz's subject and unit lists follow the units the student sits (they change in Settings).
function renderQuizPickers() {
  const keep = (id) => $(id).value;
  const subj = keep("quiz-subject"), unit = keep("quiz-unit");
  $("quiz-subject").innerHTML = '<option value="">All subjects</option>' +
    Object.entries(board().subjects).map(([k, s]) => `<option value="${k}">${escapeHtml(s.name)}</option>`).join("");
  $("quiz-unit").innerHTML = '<option value="">Any (smart pick)</option>' +
    allUnits().filter(u => u.topics.some(t => LESSONS[t.id + ".0"])).map(u => `<option value="${u.code}">${u.code} · ${escapeHtml(u.subject)}</option>`).join("");
  if (board().subjects[subj]) $("quiz-subject").value = subj;
  if (unitByCode(unit)) $("quiz-unit").value = unit;
}
function initQuiz() {
  renderQuizPickers();
  $("quiz-start").addEventListener("click", () => startQuiz({
    mode: $("quiz-mode").value, subjectKey: $("quiz-subject").value || null,
    unitCode: $("quiz-unit").value || null, length: $("quiz-mode").value === "timed" ? 1 : Number($("quiz-length").value)
  }));
  $("quiz-area").addEventListener("input", (e) => { if (quiz && e.target.id === "quiz-answer") quiz.draft = e.target.value; });
  $("quiz-area").addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.learn) return openLesson(t.dataset.learn);
    if (t.dataset.go) return showTab(t.dataset.go);
    if (t.dataset.again) return startQuiz({ mode: "smart", length: 10, subjectKey: scope() });
    if (!quiz) return;
    if (t.dataset.name) { const it = quiz.items[quiz.i]; it.named = t.dataset.name; const n = quiz.named ||= { ok: 0, n: 0 }; n.n++; if (it.named === it.pointId) n.ok++; renderQuizItem(); $("quiz-answer")?.focus(); return; }
    if (t.dataset.ask) { quiz.items[quiz.i].asked = t.dataset.ask; renderQuizItem(); $("quiz-answer")?.focus(); return; }
    if (t.dataset.cf) { const k = Number(t.dataset.cf); quiz.cf = quiz.cf === k ? null : k; const draft = $("quiz-answer")?.value; if (draft !== undefined) quiz.draft = draft; renderQuizItem(); $("quiz-area").querySelector(`[data-cf="${k}"]`)?.focus(); return; }
    if (t.dataset.mcq !== undefined) { const it = quiz.items[quiz.i]; if (quiz.mcqPick !== undefined) return; quiz.mcqPick = Number(t.dataset.mcq); answerQuiz(quiz.mcqPick === it.correct ? 1 : 0, 1); return; }
    if (t.id === "quiz-ai") {
      const it = quiz.items[quiz.i], at = quiz.i;
      quiz.ai = { busy: true }; renderQuizItem();
      aiMark(it.pointId, it.qi, quiz.draft || "").then(result => {
        if (!quiz || quiz.i !== at) return;
        quiz.ai = { result }; creditMarks("quiz", result.credited); renderQuizItem();
      }).catch(err => { if (quiz && quiz.i === at) { quiz.ai = { err: err.message }; renderQuizItem(); } });
      return;
    }
    if (t.id === "quiz-dontknow") { const a = $("quiz-answer"); if (a) a.value = ""; quiz.draft = ""; lockQuizAnswer(); }
    else if (t.id === "quiz-reveal") lockQuizAnswer();
    else if (t.id === "quiz-next") nextQuizItem();
    else if (t.id === "quiz-stop") { stopTimer(); quiz.stopped = quiz.i < quiz.items.length; quiz.items = quiz.items.slice(0, quiz.i); renderQuizItem(); }
    else if (t.dataset.card !== undefined) answerQuiz(Number(t.dataset.card), 1);
  });
}

/* ---------- Past papers ---------- */
function renderPaperForm() {
  $("papers-source").innerHTML = "Papers, mark schemes, grade boundaries and examiner reports are free from Pearson: " +
    Object.values(board().subjects).map(s => `<a href="${s.papersUrl}" target="_blank" rel="noopener">${escapeHtml(s.name)}</a>`).join(" · ") +
    ". Save them on your phone to work offline. The grade boundaries are already built in for June 2022, June and October 2023, and every series from 2024 to June 2026.";
  const current = $("pp-unit").value;
  $("pp-unit").innerHTML = allUnits().filter(u => unitInScope(u.code)).map(u => `<option value="${u.code}" ${u.code === current ? "selected" : ""}>${u.code} · ${escapeHtml(u.subject)}</option>`).join("");
  if (!$("pp-date").value) $("pp-date").value = todayStr();
  renderPaperTopics();
}

// The boundaries the app will use for this paper, shown as you pick the unit and session.
function renderPaperBounds() {
  const unit = $("pp-unit").value, bd = boundsFor(unit, $("pp-session").value), el = $("pp-bounds");
  if (!el) return;
  el.textContent = bd ? `${bd.typical ? "Typical boundaries for" : "Pearson's own boundaries for"} ${unit}${bd.typical ? "" : " " + $("pp-session").value.trim()}, out of ${bd.max}: A ${bd.b[1]}${bd.b[0] ? `, A* ${bd.b[0]}` : " (Pearson sets no A* for AS units)"}. Only fill in the boxes above to use different ones.` : "";
  $("pp-a").placeholder = bd ? bd.b[1] : "raw"; $("pp-star").placeholder = bd?.b[0] || "–";
}
function renderPaperTopics() {
  renderPaperBounds();
  const unit = allUnits().find(u => u.code === $("pp-unit").value);
  $("pp-topics").innerHTML = `<div class="tm-row tm-head" aria-hidden="true"><span>Topic</span><span>Got</span><span>Of</span><span>Lost marks</span></div>` +
    unit.topics.map(t => `<div class="tm-row" data-topic="${t.id}">
      <span>${escapeHtml(t.title)}</span>
      <input type="number" inputmode="numeric" min="0" class="tm-got" aria-label="${escapeHtml(t.title)}: marks you got">
      <input type="number" inputmode="numeric" min="0" class="tm-of" aria-label="${escapeHtml(t.title)}: marks available">
      <input type="checkbox" class="tm-flag" aria-label="${escapeHtml(t.title)}: I dropped marks here"></div>`).join("");
}

function savePaper() {
  const err = (msg) => { $("pp-error").textContent = msg; return false; };
  err("");
  const session = $("pp-session").value.trim(), score = Number($("pp-score").value), max = Number($("pp-max").value);
  const a = $("pp-a").value === "" ? null : Number($("pp-a").value), star = $("pp-star").value === "" ? null : Number($("pp-star").value);
  if (!session) return err("Add the session, for example Jan 2024.");
  if ($("pp-score").value === "" || !(max > 0) || score < 0 || score > max) return err("Your mark must be between 0 and the total.");
  if (a !== null && !(a > 0 && a <= max)) return err("The A boundary must be between 1 and the total.");
  if (star !== null && !(a !== null && star > a && star <= max)) return err("The A* boundary must be above the A boundary, so fill in both or neither.");
  const topicMarks = {}, weakTopics = [];
  for (const row of document.querySelectorAll("#pp-topics .tm-row[data-topic]")) {
    const got = row.querySelector(".tm-got").value, of = row.querySelector(".tm-of").value, id = row.dataset.topic;
    if (got !== "" || of !== "") {
      if (got === "" || of === "" || Number(of) <= 0 || Number(got) < 0 || Number(got) > Number(of))
        return err(`Check the marks for "${row.querySelector("span").textContent}": got must be between 0 and of.`);
      topicMarks[id] = { got: Number(got), of: Number(of) };
      if (Number(got) < Number(of)) weakTopics.push(id);
    } else if (row.querySelector(".tm-flag").checked) weakTopics.push(id);
  }
  state.papers.push(asPaper({ unit: $("pp-unit").value, session, score, max, aBoundary: a, ...(star ? { aStar: star } : {}), topicMarks, weakTopics, date: $("pp-date").value || todayStr(), timed: $("pp-timed").checked, markedBy: $("pp-by").value }));
  logEvent("paper", { u: $("pp-unit").value, s: session, got: score, max, on: $("pp-date").value || todayStr() });
  logActivity({ papers: 1, subjectKey: allUnits().find(u => u.code === $("pp-unit").value).subjectKey });
  logReadiness(); save();
  finishPendingAction(x => x.key.includes("paper:"));
  const ums = Math.round(paperUms(state.papers[state.papers.length - 1]));
  toast(`Saved: ${Math.round(score / max * 100)}% raw, ${shortPaper(state.papers[state.papers.length - 1]) ? "from a short section, so no grade yet." : `about ${ums}% UMS (grade ${gradeOf(ums)}).`}`);
  if (typeof paperSaved === "function") paperSaved($("pp-unit").value, session);
  ["pp-session", "pp-score", "pp-a", "pp-star"].forEach(id => $(id).value = "");
  renderPaperTopics(); renderPaperLog();
  return true;
}

// Too few marks to call a grade: under half the unit's real paper.
const shortPaper = (p) => p.max < (marksFor(p.unit, "A")?.max || p.max) / 2;
function renderPaperLog() {
  if (!state.papers.length) { $("pp-log").innerHTML = '<p class="muted">No papers logged yet. Your first full one shows how many marks you are from an A.</p>'; return; }
  const titleOf = Object.fromEntries(allUnits().flatMap(u => u.topics.map(t => [t.id, t.title])));
  const byUnit = {};
  state.papers.forEach((p, i) => (byUnit[p.unit] ||= []).push({ ...p, i }));
  $("pp-log").innerHTML = Object.keys(byUnit).sort().map(unit => {
    const papers = byUnit[unit];
    const avg = Math.round(mean(papers.map(paperUms)));
    return `<h4>${unit} <span class="muted">average ${avg}% UMS</span></h4><ul class="list">` + papers.map(p => {
      const ums = Math.round(paperUms(p)), g = gradeOf(ums), part = shortPaper(p);
      const tm = Object.entries(p.topicMarks || {});
      return `<li><div class="grow-1">${part ? "" : gradeBadge(g) + " "}<strong>${escapeHtml(p.session)}</strong> <span class="muted">${p.score}/${p.max}${part ? " · a short section, so no grade" : ` raw · ${ums}% UMS`}${part || p.aBoundary || !boundsFor(p.unit, p.session)?.typical ? "" : " (typical boundaries)"}${p.date ? " · " + niceDate(p.date) : ""}</span>` +
        (tm.length ? `<br><span class="muted">${tm.map(([id, m]) => `${escapeHtml(titleOf[id] || id)} ${m.got}/${m.of}`).join(" · ")}</span>`
          : p.weakTopics?.length ? `<br><span class="muted">Lost marks on: ${p.weakTopics.map(id => escapeHtml(titleOf[id] || id)).join(", ")}</span>` : "") +
        `</div><button class="chip-btn" data-del="${p.i}" aria-label="Remove ${escapeHtml(p.session)} ${unit}">Remove</button></li>`;
    }).join("") + "</ul>";
  }).join("");
}

function renderResultsForm() {
  $("results-form").innerHTML = allUnits().filter(u => unitInScope(u.code)).map(u => `<label class="result-cell"><span>${u.code}</span>
    <input type="number" inputmode="numeric" min="0" max="100" data-result="${u.code}" value="${state.results[u.code] ?? ""}" placeholder="UMS %" aria-label="${u.code} official UMS percentage"></label>`).join("");
}

function initPapers() {
  $("pp-unit").addEventListener("change", () => { const g = GRADE_BOUNDS[$("pp-unit").value]; if (g) $("pp-max").value = g.max; renderPaperTopics(); });
  $("pp-session").addEventListener("input", renderPaperBounds);
  $("pp-add").addEventListener("click", savePaper);
  $("pp-log").addEventListener("click", (e) => {
    const i = e.target.closest("[data-del]")?.dataset.del;
    if (i === undefined) return;
    const removed = state.papers.splice(Number(i), 1)[0];
    syncTombstone(removed);
    save(); renderPaperLog();
    undoToast(`Removed ${removed.session} ${removed.unit}.`, () => { state.papers.splice(Number(i), 0, removed); syncTombstone(removed, false); save(); renderPaperLog(); });
  });
  $("results-form").addEventListener("change", (e) => {
    const code = e.target.dataset.result;
    if (!code) return;
    const v = e.target.value;
    if (v === "") delete state.results[code];
    else if (Number(v) >= 0 && Number(v) <= 100) state.results[code] = Number(v);
    else { e.target.value = state.results[code] ?? ""; return toast("UMS must be between 0 and 100.", "error"); }
    logReadiness(); save(); toast(v === "" ? `${code} result removed.` : `${code} result saved. It now replaces the prediction.`);
  });
}

// A toast with an Undo button, for removals.
function undoToast(message, undo) {
  toast(message);
  const last = $("toasts").lastElementChild;
  const b = document.createElement("button");
  b.className = "toast-undo"; b.textContent = "Undo";
  b.addEventListener("click", () => { undo(); last.remove(); });
  last.appendChild(b);
}

/* ---------- Exam technique (Practice → Technique) ----------
   Structured guidance from the examiner tips the app already uses, with the
   student's own measured accuracy for each kind of question beside it. */
const TECHNIQUE_WORDS = [
  ["recall", "State, name, define", "A short, exact fact or definition."],
  ["describe", "Describe", "Say what happens, in order."],
  ["explain", "Explain", "Say how or why, with linked reasons."],
  ["compare", "Compare", "Both things in each sentence."],
  ["calc", "Calculate", "Working, units and sensible significant figures."],
  ["equation", "Equations and diagrams", "Balanced, with state symbols and every charge shown."],
  ["data", "Data and spectra", "Quote the data, give the trend, then say what it shows."],
  ["practical", "Practical methods", "Apparatus, quantities, control variables and safety."],
  ["evaluate", "Evaluate, suggest, deduce", "Use the information given and finish with a judgement."]
];
// The A2 half of the A* rule, for the subject you're in (or each rule when you're working on all).
function aStarRuleText() {
  const subs = scope() ? [board().subjects[scope()]] : Object.values(board().subjects);
  const byRule = {};
  subs.forEach(s => (byRule[s.aStar.replace(/^90% /, "").replace(/ \(90%\)$/, "")] ||= []).push(s.name));
  const rules = Object.entries(byRule);
  if (rules.length === 1) return rules[0][0];
  return rules.map(([r, names]) => `${names.join(" and ")}: ${r}`).join(". ");
}
function renderTechnique() {
  const ks = kindStats(90, scope()), pace = paceStats(90), target = PACE.secondsPerMark;
  const words = TECHNIQUE_WORDS.map(([k, label, short]) => {
    const st = ks.by[k];
    const meter = st ? `<div class="tech-meter"><span class="mini-bar"><span class="${masteryClass(st.pct / 100, true)}" style="width:${Math.round(st.pct)}%"></span></span>
        <span class="muted">You: <strong>${Math.round(st.pct)}%</strong> from ${plural(st.n, "answer")}</span></div>`
      : `<p class="muted tech-none">No answers of this type in the last 90 days.</p>`;
    return `<article class="tech-word">
      <header><h4>${escapeHtml(label)}</h4><span class="tag-measured" title="From your own marked answers">${st ? "Measured" : "No data"}</span></header>
      <p class="tech-short">${escapeHtml(short)}</p>
      <p class="muted">${escapeHtml(KIND_INFO[k].tip)}</p>
      ${meter}
      <button class="btn" data-tech-kind="${k}">Practise 5</button>
    </article>`;
  }).join("");
  $("technique").innerHTML = `
    <div class="card tech-rule">
      <p class="eyebrow">The A* rule</p>
      <h3>What an A* actually needs</h3>
      <div class="rule-pair">
        <div><strong>80%</strong><span>UMS overall, for an A</span></div>
        <div><strong>90%</strong><span>${escapeHtml(aStarRuleText())}</span></div>
      </div>
      <p class="muted">Both must be true. The Coach's grade chances apply exactly this rule.</p>
    </div>
    <div class="card">
      <div class="card-head"><h3>Command words</h3><span class="muted">Accuracy over the last 90 days</span></div>
      <p class="muted">Each kind of question is marked differently. Your weakest one is usually the fastest way to gain marks.</p>
      <div class="tech-grid">${words}</div>
    </div>
    <div class="grid-2">
      <div class="card">
        <h3>How marks are given</h3>
        <ul class="tech-list">
          <li><strong>Marks = points.</strong> A 4-mark "explain" usually wants 4 separate, linked points.</li>
          <li><strong>Use mark scheme language.</strong> Copy the exact phrases you missed into your notes. Each lesson lists the phrases that earn marks.</li>
          <li><strong>Read examiner reports</strong> for every paper you sit. They show where most students lost marks.</li>
        </ul>
      </div>
      <div class="card">
        <h3>Timing</h3>
        <div class="rule-pair compact">
          <div><strong>${Math.round(target)}s</strong><span>per mark in the exam (about 1.3 minutes)</span></div>
          <div><strong>${pace.median ? Math.round(pace.median) + "s" : "–"}</strong><span>${pace.median ? `your median per mark, from ${plural(pace.n, "answer")}` : "your pace appears after a few written answers"}</span></div>
        </div>
        <p class="muted">${pace.median ? (pace.median > target ? "You're slower than exam pace. Your times include reading the mark scheme, so practise a timed question to check." : "You're within exam pace on practice questions.") : "Sit papers timed and in one go."}</p>
        <button class="btn" data-tech-timed="1">Try a timed question</button>
      </div>
    </div>`;
}
function initTechnique() {
  $("technique").addEventListener("click", (e) => {
    const k = e.target.closest("[data-tech-kind]"), t = e.target.closest("[data-tech-timed]");
    if (!k && !t) return;
    showView($("tab-practice"), "quiz");
    if (k) startQuiz({ mode: "smart", kind: k.dataset.techKind, length: 5, subjectKey: scope() });
    else startQuiz({ mode: "timed", length: 1, subjectKey: scope() });
  });
}
