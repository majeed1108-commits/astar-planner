/* =======================================================================
   FOCUS PLAN (v6.23; v6.43: each student's own). The plan that started it was
   Chemistry first, one lesson a day, and it stays exactly as it was for
   whoever is using it. New students build theirs in js/setup.js, from their
   own subjects, units and exam dates, so it can cover more than one subject.

   Why: the 24 December backup showed about 36 minutes logged in five days
   against a 2-hour daily goal, with the Today list spread over every
   subject. The agreed plan is Chemistry first: one Chemistry lesson a day,
   all 98 done by 30 March 2027 (Chemistry exams from May 2027), then
   Biology. The content and the A* target are unchanged; only the order and
   the size of the daily step change.

   state.focusPlan = { subject, perDay, target (finish date), until (date the
     list goes back to every subject), start, off }
   state.studyLog  = [{ d, min, what, k }]  study done away from the app
     (handwritten notes, a voice lesson, a textbook). It counts towards the
     day's study time and the week, but never as evidence of
     mastery: only answers do that.
   "Secure" (exam-ready recall): a point counts as secure only once it has
     been answered well (67%+) on 3 separate days, at least one of them
     away from its lesson. One right answer straight after reading is not
     proof that it will be there in the exam.
   ======================================================================= */
const FOCUS_DEFAULT = { subject: "chemistry", perDay: 1, target: "2027-03-30", until: "2027-04-01", start: "2026-12-24" };
const STUDY_WHAT = { notes: "Handwritten notes", voice: "Talked a lesson through (voice)", book: "Textbook or revision guide", paper: "Past paper on paper", other: "Other study" };
const SECURE_DAYS = 3;

// The plan in use, or null: a default plan left over for someone who doesn't take its subject isn't theirs (js/setup.js).
const focusPlan = () => state.focusPlan && (state.focusPlan.mine || defaultPlanFits()) ? state.focusPlan : null;
const focusSubjects = (f = focusPlan()) => (f ? f.subjects?.length ? f.subjects : [f.subject] : []).filter(k => board().subjects[k]);
const focusActive = (t = todayStr()) => { const f = focusPlan(); return !!f && !f.off && focusSubjects(f).length > 0 && t < f.until; };
const focusName = () => { const n = focusSubjects().map(k => board().subjects[k].name); return n.length > 1 ? n.slice(0, -1).join(", ") + " and " + n[n.length - 1] : n[0] || ""; };

// Every lesson in the plan, in the order they're taught: specification order (Unit 1 first); in a plan
// of your own, by exam date, AS units before A2, and the subjects lesson by lesson if they run side by side.
// Most examined first (a choice when time is short) moves the least examined points to the end.
let focusOrder = { key: "", ids: [] };
function focusLessonIds(k = null) {
  const f = focusPlan();
  if (k || !f) return k ? lessonIds().filter(id => pointInfo(id).subjectKey === k && (!f?.units || f.units.includes(pointInfo(id).unit.code))) : [];
  if (!f.units && !f.first) return lessonIds().filter(id => pointInfo(id).subjectKey === f.subject);
  const all = lessonIds(), units = f.units || allUnits().filter(u => u.subjectKey === f.subject).map(u => u.code);
  const key = [all.length, units, f.order, f.first, units.map(c => state.examDates[c])].join("|");
  if (focusOrder.key === key) return focusOrder.ids.slice();
  const codes = units.slice().sort((a, b) => (f.units ? (state.examDates[a] || "9").localeCompare(state.examDates[b] || "9") : 0) || isA2(a) - isA2(b) || a.localeCompare(b));
  const rows = focusSubjects(f).map(s => {
    const ids = codes.filter(c => unitByCode(c)?.subjectKey === s).flatMap(c => all.filter(id => pointInfo(id).unit.code === c));
    if (!f.first) return ids;
    const w = ids.map(examWeight).sort((a, b) => a - b), cut = w[Math.floor(w.length * 0.35)] || 0;
    return [...ids.filter(id => examWeight(id) > cut), ...ids.filter(id => examWeight(id) <= cut)];
  });
  const ids = [];
  if (f.order === "one" || rows.length < 2) ids.push(...rows.flat());
  else for (let i = 0; i < Math.max(...rows.map(r => r.length)); i++) rows.forEach(r => { if (r[i]) ids.push(r[i]); });
  focusOrder = { key, ids };
  return ids.slice();
}
// v6.39: a lesson is learnt once its teaching (or quiz) is finished and at least one written
// exam question on it has been answered, or all its core questions are marked. Picking the
// right multiple-choice option isn't enough: a backup showed 11 right in a row next to
// written answers of 33, 25, 75 and 0%, so explaining is the check that it's understood.
const WRITTEN_SRC = ["lesson", "quiz", "timed", "review", "mock", "place", "real"];
const writtenAnswers = (id) => (state.history[id] || []).filter(e => e.q !== undefined && WRITTEN_SRC.includes(e.s));
const taughtDone = (id) => !!(state.teach?.[id]?.done || state.qz?.[id]?.done);
// A real attempt: some marks, or a typed answer of more than a few characters. A 0 with an
// answer like "g" is a lesson skimmed, not learnt (lesson 4 in the 28 December backup).
const realWritten = (id) => writtenAnswers(id).some(e => e.p > 0) ||
  Object.entries(state.answers || {}).some(([qid, a]) => qid.startsWith(id + "#") && String(a).trim().length >= 15 && !isNoAnswer(a));
// Minutes of app sessions that touched this lesson (sessions are split evenly between their lessons).
const lessonMinutes = (id) => Math.max((state.adapt?.sessions || []).filter(x => x.ids?.includes(id)).reduce((a, x) => a + (x.min || 0) / x.ids.length, 0),
  Object.values(state.timeLog || {}).reduce((a, d) => a + (d.L?.[id] || 0), 0) / 60);
// Skipped by the placement check (js/setup.js): shown to be known already, and checked again a week later.
const lessonSkipped = (id) => !!state.skip?.[id]?.on;
const lessonLearnt = (id) => lessonSkipped(id) || !!lessonResult(id) || (taughtDone(id) && realWritten(id));
const lessonIsDone = lessonLearnt;
// The day a lesson was learnt: when the last thing it needed first happened.
function lessonDoneOn(id) {
  if (!lessonLearnt(id) || (lessonSkipped(id) && !taughtDone(id))) return null;
  const firstOn = (pred) => (state.history[id] || []).filter(pred).map(e => e.d).sort()[0];
  const viaScores = lessonResult(id) ? coreQuestions(id).map(({ qi }) => firstOn(e => e.s === "lesson" && e.q === qi)) : null;
  if (viaScores && viaScores.every(Boolean)) return viaScores.sort().pop();
  const taught = [state.teach?.[id]?.doneOn, state.qz?.[id]?.doneOn].filter(Boolean).sort()[0] || "";
  const written = firstOn(e => e.q !== undefined && WRITTEN_SRC.includes(e.s) && e.d >= taught) || writtenAnswers(id).map(e => e.d).sort().pop();
  return [taught, written].filter(Boolean).sort().pop() || null;
}
const nextFocusLesson = () => focusLessonIds().find(id => !lessonLearnt(id)) || null;
function lessonsDoneOnDay(t = todayStr()) { return focusLessonIds().filter(id => lessonDoneOn(id) === t).length; }

// Multiple choice is recognition. After MCQ_DAY_CAP right on a point in a day, more of it adds
// little, so quizzes and the lesson's quick check move you on to a written question.
const MCQ_DAY_CAP = 1;
const mcqEnoughToday = (id) => (state.history[id] || []).filter(e => e.d === todayStr() && e.s === "mcq" && e.p >= 67).length >= MCQ_DAY_CAP;

// A lesson that hasn't gone in: under 40% of its last 8 app-marked answers right (at least 4),
// and the latest of them wrong.
// It's re-taught before anything new. Only answers the app marks itself count here (multiple
// choice, swipe and starter questions): written answers are often self-marked strictly, so a low
// self-mark isn't taken as proof that a lesson hasn't gone in.
const APP_MARKED = ["mcq", "feed", "starter"];
function fixFirstLesson(t = todayStr()) {
  return focusLessonIds().find(id => {
    // Only a lesson really studied can be "not going in": learnt, or 15+ minutes spent on it.
    if (!lessonLearnt(id) && lessonMinutes(id) < 15) return false;
    const h = (state.history[id] || []).filter(e => APP_MARKED.includes(e.s)).slice(-8);
    if (h.length < 4 || h.filter(e => e.p >= 67).length / h.length >= 0.4) return false;
    const last = h[h.length - 1];
    if (last.p >= 67) return false;   // the latest one was right: it's going in
    // Answered well since that miss on an earlier day (the re-teach's written question): fixed.
    // On the day itself the step stays on the list, ticked, in place of a new lesson.
    const all = state.history[id] || [];
    if (all.slice(all.indexOf(last) + 1).some(e => e.p >= 67 && e.d < t)) return false;
    return true;
  }) || null;
}
const fixedToday = (id, t = todayStr()) => (state.history[id] || []).some(e => e.d === t && e.p >= 67 && e.s !== "mcq");

// On pace: lessons left fit in the days left at perDay, counting today.
function focusPace(t = todayStr()) {
  const f = focusPlan(), ids = focusLessonIds(), total = ids.length;
  const done = ids.filter(lessonLearnt).length, left = total - done;
  const daysLeft = Math.max(0, daysBetween(t, f.target) + 1);
  const today = lessonsDoneOnDay(t);
  // Days left after today, if today's lesson is still to do.
  const slack = daysLeft * f.perDay - left;
  let text, cls;
  if (!left) { text = `All ${total} lessons done. Now it's past papers and reviews.`; cls = "good"; }
  else if (!daysLeft) { text = `${plural(left, "lesson")} left and ${niceDate(f.target)} has passed. Move the finish date, or choose what to cover first.`; cls = "warn"; }
  else {
    // Missed lessons are spread over the time left: nobody is ever "behind", the weekly number just moves.
    const need = f.units ? neededPace(planUnits(f), t, { start: f.start, target: f.target }) : null, per = need?.per || left / (daysLeft / 7), w = paceWords(per);
    text = `${plural(need?.left || left, "lesson")} left by ${niceDate(need?.by || f.target)}${need && need.left < left ? ", before your first exams" : ""}: ${Math.ceil(per)} a week. ${w.text}`; cls = w.ok ? "good" : "warn";
  }
  return { total, done, left, daysLeft, today, slack, text, cls };
}

// Exam-ready recall: well answered on 3 separate days, at least one away from the lesson.
function pointSecure(id) {
  const good = (state.history[id] || []).filter(e => counted(e) >= 67);
  const days = new Set(good.map(e => e.d));
  return days.size >= SECURE_DAYS && good.some(e => e.s !== "lesson");
}
const secureCount = (k) => focusLessonIds(k).filter(pointSecure).length;

/* ---------- Study time: in the app plus logged away from it ----------
   Before v6.39 the only clock was the method log (adapt.js), which adds time when a question is
   answered and drops a session with no answers, so reading a lesson, a long think between
   questions or a voice lesson was mostly lost.
   v6.39 used WakaTime's method: every tap, key, scroll or touch is a heartbeat, and the gap
   between two heartbeats counted in full if it was 15 minutes or less. That counts walking away
   with the screen on (up to 15 minutes each time) and drops a long read or a long stretch of
   working on paper completely.
   v6.39.2 joins two established methods:
   - Activity heartbeats (WakaTime): a gap of up to 2 minutes between taps, keys or scrolls is
     active study and counts in full.
   - A reading allowance: a longer gap counts up to the time it takes to read the words on
     screen carefully (100 words a minute, a slow study pace), at least 2 and at most 10 minutes.
   - Idle detection with keep or discard (Toggl, Clockify, Harvest; RescueTime asks the same
     about time away): the rest of a gap of up to an hour, with the app open or put away, isn't
     counted unless you say on return that you were studying, for example working on paper.
     Ignore the question and it isn't counted.
   - A voice lesson counts while it is speaking, even with the screen locked.
   state.timeLog = { [day]: { s: seconds, L: { [lessonId]: seconds }, kept: seconds you confirmed,
                              off: seconds offered and not counted } } */
const HEART = { active: 2 * 60000, readMin: 2 * 60000, readMax: 10 * 60000, wpm: 100, askMax: 60 * 60000, talkEvery: 15000 };
let lastBeat = null, unsavedBeats = 0, idleAsk = null, hiddenAt = null;
const talkSpeaking = () => typeof talk !== "undefined" && talk && !talk.paused;
const onStudyScreen = () => talkSpeaking() || currentTab === "learn" || currentTab === "practice" || currentTab === "arabic";
function studyId() { return talkSpeaking() && talk.id ? talk.id : currentTab === "learn" ? state.lesson : null; }
function addStudy(sec, id, kind) {
  if (!(sec > 0)) return;
  const d = (state.timeLog ||= {})[todayStr()] ||= { s: 0, L: {} }, r = (x) => Math.round(x * 10) / 10;
  d.s = r(d.s + sec);
  studyClock += sec;
  if (id) d.L[id] = r((d.L[id] || 0) + sec);
  if (kind) d[kind] = r((d[kind] || 0) + sec);
  if (++unsavedBeats >= 10) { unsavedBeats = 0; save(); }
}
// Words visible on screen now: what a long, still gap could have been spent reading.
function screenWords() {
  if (typeof document === "undefined" || !document.body) return 0;
  const vh = window.innerHeight || 800, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n = 0, node;
  while ((node = w.nextNode())) {
    const el = node.parentElement; if (!el || !node.nodeValue.trim()) continue;
    const r = el.getBoundingClientRect(); if (!r.height || r.bottom < 0 || r.top > vh) continue;
    n += node.nodeValue.trim().split(/\s+/).length;
  }
  return n;
}
function readAllowance(words = screenWords()) { return clamp(words / HEART.wpm * 60000, HEART.readMin, HEART.readMax); }
// Credit a gap of `gap` ms: active in full, a long one up to the reading allowance, and offer the rest.
function creditGap(gap, id, words) {
  if (!(gap > 0)) return;
  if (gap <= HEART.active) return addStudy(gap / 1000, id);
  const read = Math.min(gap, readAllowance(words));
  addStudy(read / 1000, id);
  const rest = gap - read;
  if (rest >= 60000 && gap <= HEART.askMax && onStudyScreen()) offerIdle(rest, gap, id);
  else if (rest > 0) noteOff(rest);
}
function noteOff(ms) { const d = (state.timeLog ||= {})[todayStr()] ||= { s: 0, L: {} }; d.off = Math.round(((d.off || 0) + ms / 1000) * 10) / 10; }
function heartbeat(now = Date.now()) {
  const visible = document.visibilityState === "visible";
  // Hidden, a voice lesson counts only while the phone is really still speaking it.
  if (!visible && !(talkSpeaking() && typeof speechSynthesis !== "undefined" && speechSynthesis.speaking)) { lastBeat = null; return; }
  if (lastBeat !== null && now - lastBeat > 0) {
    const gap = now - lastBeat;
    if (talkSpeaking() && gap <= 2 * HEART.talkEvery) addStudy(gap / 1000, studyId());
    else creditGap(gap, studyId());
  }
  lastBeat = now;
}
// Leaving the app: the time since the last tap was probably spent reading what's on screen.
function heartbeatHide(now = Date.now()) {
  if (talkSpeaking()) return heartbeat(now);
  if (lastBeat !== null && now - lastBeat > 0) {
    const gap = now - lastBeat;
    addStudy((gap <= HEART.active ? gap : Math.min(gap, readAllowance())) / 1000, studyId());
  }
  lastBeat = null; hiddenAt = { t: now, id: studyId(), study: onStudyScreen() }; save();
}
// Coming back: time away from a lesson can be kept if you were studying off screen.
function heartbeatShow(now = Date.now()) {
  const h = hiddenAt; hiddenAt = null; lastBeat = now;
  if (h && h.study && now - h.t >= 5 * 60000 && now - h.t <= HEART.askMax) offerIdle(now - h.t, now - h.t, h.id, true);
}
function offerIdle(rest, gap, id, away = false) {
  if (idleAsk) noteOff(idleAsk.rest);
  idleAsk = { rest, gap, id, day: todayStr() };
  if (typeof document === "undefined" || !document.body) return;
  let bar = document.getElementById("idle-ask");
  if (!bar) { bar = document.createElement("div"); bar.id = "idle-ask"; bar.className = "idle-ask"; bar.setAttribute("role", "status"); document.body.appendChild(bar); }
  const mins = Math.round(rest / 60000), what = away ? `You were away for ${Math.round(gap / 60000)} minutes.` : `No taps for ${Math.round(gap / 60000)} minutes; reading time is already counted.`;
  bar.innerHTML = `<span>${what} Studying on paper or off screen?</span>
    <button class="btn small-btn" data-idle="keep">Yes, add ${mins} min</button><button class="btn ghost small-btn" data-idle="drop">No</button>`;
  bar.hidden = false;
}
function resolveIdle(keep) {
  const a = idleAsk; idleAsk = null;
  const bar = typeof document !== "undefined" && document.getElementById("idle-ask"); if (bar) bar.hidden = true;
  if (!a) return 0;
  if (keep && a.day === todayStr()) { addStudy(a.rest / 1000, a.id, "kept"); save(); return a.rest; }
  noteOff(a.rest); save(); return 0;
}
function appMinutesOn(t = todayStr()) {
  let m = (state.adapt?.sessions || []).filter(s => s.d === t).reduce((a, s) => a + (s.min || 0), 0);
  if (typeof currentSession !== "undefined" && currentSession?.d === t) m += currentSession.active / 60000;
  return Math.round(Math.max(m, (state.timeLog?.[t]?.s || 0) / 60));
}
const loggedMinutesOn = (t = todayStr()) => (state.studyLog || []).filter(e => e.d === t).reduce((a, e) => a + e.min, 0);
function logStudy(d, min, what, k) {
  min = clamp(Math.round(Number(min) || 0), 1, 600);
  (state.studyLog ||= []).push({ d, min, what, k: k || null });
  const day = state.activity[d] ||= { questions: 0, marks: 0, max: 0, lessons: 0, papers: 0 };
  day.away = (day.away || 0) + min;
  logEvent("away", { on: d, min, a: logText(what) });
  save();
  return min;
}

/* ---------- Today's list while the focus plan runs ---------- */
// Due reviews in the plan's subjects, most at risk first, within today's budget.
function focusReviewIds(cap = Infinity) {
  const subs = focusSubjects(), by = reviewPlan().today.filter(id => subs.includes(pointInfo(id).subjectKey));
  return by.slice(0, cap);
}
const reviewedFocus = () => focusSubjects().reduce((n, k) => n + reviewedToday(k), 0);
function focusSteps() {
  const f = focusPlan(), subs = focusSubjects(), one = subs.length === 1 ? subs[0] : undefined, t = todayStr(), steps = [], size = daySize(t);
  if (typeof placeOpen === "function" && placeOpen()) steps.push({ k: "place", done: false, label: state.place?.log?.length ? "Carry on the placement check" : "Placement check: what do you already know?",
    why: `About ${Math.max(2, Math.round(placeLimit() - placeMinutes()))} minutes, and you can stop any time. Two right answers on a point and you skip its lesson. Not knowing is fine: that's what the lessons are for.` });
  // The 5-minute day: three recall questions and nothing else. It keeps memory and the habit going.
  if (size === 1) {
    const ids = smallDayIds(), did = state.activity[t]?.questions || 0;
    if (ids.length) steps.push({ k: "small", done: did >= 3, label: "3 recall questions", why: "From the lessons you're closest to forgetting. That's the whole list today." });
    else if (nextFocusLesson()) steps.push({ k: "lesson", key: nextFocusLesson(), part: true, done: lessonMinutesOn(nextFocusLesson(), t) >= 5, label: `Start: ${LESSONS[nextFocusLesson()].title}`, why: "Five minutes of it. Your place is saved." });
    return steps;
  }
  const ids = focusReviewIds(size === 2 ? 5 : Infinity), did = reviewedFocus();
  if (ids.length && !(size === 2 && did >= 5)) steps.push({ k: "review", s: one, done: false, label: `Recall: ${areaNames(ids)}`,
    why: `${plural(ids.length, "point")} at the point where memory starts to slip. Recalling them from memory, without notes, is how a method becomes automatic. About ${ids.length * REVIEW.minutesPer} minutes.` });
  else if (did) steps.push({ k: "review", s: one, done: true, label: `${plural(did, "review")} done`, why: "" });
  const rl = relearnStep(t, subs); if (rl) steps.push(rl);
  const ck = checkStep(t); if (ck && (size === 3 || ck.done)) steps.push(ck);
  const doneToday = focusLessonIds().filter(id => lessonDoneOn(id) === t);
  // 1. A lesson that hasn't gone in is re-taught first, before anything new.
  const fix = fixFirstLesson(t);
  if (fix) steps.push({ k: "fix", key: fix, done: fixedToday(fix, t), label: `Fix first: ${LESSONS[fix].title}`,
    why: `This one hasn't gone in yet, which is normal for a hard lesson. About 10 minutes: go through the teaching again, then one written question. Understanding it now makes the next lessons easier.` });
  // 2. Today's lesson: learn it, then one written question that shows you understand it.
  const next = nextFocusLesson();
  // Re-teaching replaces new work that day, it doesn't add to it.
  if (next && doneToday.length < (f.perDay || 1) && !fix) {
    const taught = taughtDone(next);
    if (size === 2 && !taught) {
      const min = lessonMinutesOn(next, t);
      steps.push({ k: "lesson", key: next, part: true, done: min >= 8, label: `Part of a lesson: ${LESSONS[next].title}`, why: "About 10 minutes, then stop wherever you are. Your place is saved, so tomorrow carries on from there." });
    } else steps.push(taught
      ? { k: "written", key: next, s: pointInfo(next).subjectKey, done: false, label: `Explain it: 1 written question on ${LESSONS[next].title}`,
          why: "You've learnt it. Writing one answer, with working, against the mark scheme is what shows it's understood. Then this lesson is done." }
      : { k: "lesson", key: next, done: false, label: `Today's lesson: ${LESSONS[next].title}`,
          why: `${typeof hasQuiz === "function" && hasQuiz(next) ? "Learn it by quiz, one step at a time" : hasTeach(next) ? "Taught step by step" : "Read the notes"}, then one written question.${steps.length ? "" : " That's the whole day."}` });
  } else if (doneToday.length) steps.push({ k: "lesson", done: true, label: `Today's lesson learnt: ${LESSONS[doneToday[0]].title}`, why: "" });
  const boost = typeof boosterIds === "function" ? boosterIds().filter(id => subs.includes(pointInfo(id)?.subjectKey)) : [];
  if (boost.length) steps.push({ k: "booster", done: false, label: `Retest today's misses: ${areaNames(boost)}`,
    why: "Recalled again after a gap, the same day, so it's there tomorrow." });
  if (size === 3) steps.push(...focusExtraSteps(t));
  return steps;
}
// The rest of a full day, one at most of each: a real exam question when one is due (js/ladder.js), something
// missed before in a new version (js/week.js), and two similar things told apart.
function focusExtraSteps(t) {
  const out = [], subs = focusSubjects();
  const real = typeof ladderStep === "function" ? ladderStep(t) : null; if (real) out.push(real);
  const ba = typeof beforeAfterStep === "function" ? beforeAfterStep(t) : null; if (ba) out.push(ba);
  // One short set on why marks are being lost (js/lost-marks.js). It takes the mix-up drill's place, so the day stays the same length.
  const cs = causeStep(t); if (cs && !(cs.key === "know" && !cs.done && fixFirstLesson(t))) out.push(cs);
  // Mix-ups are never on the day you met one of the two: it has to have settled first.
  const mx = !out.includes(cs) && dueMixups().find(m => subs.includes(pointInfo(m[0]).subjectKey) && [m[0], m[1]].every(id => state.srs[id].last < t)), doneMx = Object.entries(state.mix || {}).find(([, s]) => s.last === t);
  if (doneMx && mixById(doneMx[0])) out.push({ k: "mixup", done: true, label: `Mix-up drill done: ${mixById(doneMx[0])[2]}`, why: "" });
  else if (mx) out.push({ k: "mixup", key: mixKey(mx), done: false, label: `Tell them apart: ${mx[2]}`, why: MIX_WHY });
  return out;
}

// Kept short on purpose: one goal line and the week above the list; the
// rest sits below it, so the first thing on screen is the next step.
function focusPanelHtml() {
  const size = daySize(), n = focusSubjects().length;
  const goal = size === 1 ? "<strong>Today: 5 minutes.</strong> Three questions, and today counts." : size === 2 ? "<strong>Today: 20 minutes.</strong> Recall, then part of a lesson."
    : `<strong>Today: one ${n > 1 ? "" : escapeHtml(focusName()) + " "}lesson, understood.</strong> That's the minimum for a full day; more is optional once it's done.`;
  return `<div class="focus-panel"><p class="focus-goal">${goal}</p>${sizePickHtml()}${weekLineHtml()}</div>`;
}
// Optional extra, kept off the main list so a one-lesson day still shows as complete. Offered once
// today's lesson (or re-teach) is done: the next lesson if the one just done has a right written
// answer, otherwise another go at it.
function focusExtra(t = todayStr()) {
  const steps = focusSteps().filter(x => x.k === "lesson" || x.k === "fix" || x.k === "written");
  if (!steps.length || steps.some(x => !x.done)) return null;
  const just = focusLessonIds().filter(id => lessonDoneOn(id) === t || (state.history[id] || []).some(e => e.d === t && e.p >= 67 && e.s !== "mcq")).pop();
  if (!just) return null;
  const solid = writtenAnswers(just).some(e => e.p >= 67);
  const next = nextFocusLesson(), w = weekState();
  if (solid && next) return { id: next, label: `Keep going: ${LESSONS[next].title}`, why: w.lessonsLeft > 0 && w.lessonsLeft / Math.max(1, w.studyLeft) > 1 ? `Optional today, and it helps: ${plural(w.lessonsLeft, "lesson")} to go this week.` : "Optional. Today's minimum is done." };
  return { id: just, label: `Another go at ${LESSONS[just].title}`, why: "Optional. One right written answer here first, then the next lesson opens up." };
}
function focusFooterHtml() {
  const f = focusPlan(), t = todayStr(), app = appMinutesOn(t), away = loggedMinutesOn(t), ids = focusLessonIds(), sec = ids.filter(pointSecure).length;
  const ex = focusExtra(t), pace = focusPace(t), m = memoryProof();
  const later = [...new Set((state.form?.units || []).map(c => unitByCode(c)?.subjectKey).filter(k => k && !focusSubjects().includes(k)))].map(k => board().subjects[k].name);
  return `${ex ? `<div class="focus-extra"><button class="btn" data-today="lesson" data-today-key="${ex.id}">${escapeHtml(ex.label)}</button><span class="muted small">${escapeHtml(ex.why)}</span></div>` : ""}
    ${m.pts ? `<p class="today-proof">${icon("check", 16)}<span><strong>Your memory is working.</strong> ${plural(m.pts, "point")} remembered on a later day.</span></p>` : ""}
    <p class="small focus-time">Study today: <strong>${app + away} min</strong>${away ? ` (${app} in the app, ${away} logged)` : ""}. <button class="btn small-btn" data-focus="log">Log study away from the app</button></p>
    <p class="small pace-line ${pace.cls}"><strong>${pace.done} of ${pace.total} lessons.</strong> ${escapeHtml(pace.text)} ${pace.cls === "warn" || f.first ? `<button class="link small" data-focus="pace">See your choices</button>` : ""}</p>
    <details class="focus-more"><summary>Bad day? And more</summary>
      <div class="row focus-low"><button class="chip-btn" data-focus="low">Low-energy round (5 easy questions, read aloud)</button><button class="chip-btn" data-focus="pace">Change the pace</button></div>
      <p class="muted small">Exam-ready: ${sec} of ${ids.length} points secure, meaning answered well on ${SECURE_DAYS} separate days, at least once without the lesson open. That's the test for "I could still do this with a headache". ${later.length ? `${escapeHtml(focusName())} only until ${niceDate(f.until)}, then ${escapeHtml(later.join(" and "))}.` : ""}</p>
      <button class="link small" data-focus="all">Show every subject instead</button>
    </details>`;
}
function openStudyLog() {
  if ($("study-log")) return;
  const k = focusPlan()?.subject || scope() || Object.keys(board().subjects)[0];
  const el = document.createElement("div");
  el.id = "study-log"; el.className = "sheet-backdrop";
  el.innerHTML = `<div class="sheet card" role="dialog" aria-modal="true" aria-labelledby="sl-h">
    <h3 id="sl-h">Log study away from the app</h3>
    <p class="muted small">Handwritten notes, a lesson talked through by voice, a textbook. It counts towards your study time and your week. Mastery still only moves with answers, so do the lesson's questions in the app too.</p>
    <label for="sl-what">What</label><select id="sl-what">${Object.entries(STUDY_WHAT).map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select>
    <label for="sl-k">Subject</label><select id="sl-k">${Object.entries(board().subjects).map(([v, s]) => `<option value="${v}" ${v === k ? "selected" : ""}>${escapeHtml(s.name)}</option>`).join("")}</select>
    <label for="sl-min">Minutes</label><input id="sl-min" type="number" inputmode="numeric" min="1" max="600" value="30" class="num">
    <div class="row">${[15, 30, 45, 60].map(m => `<button class="chip-btn" data-sl-min="${m}">${m}</button>`).join("")}</div>
    <label for="sl-day">When</label><select id="sl-day"><option value="0">Today</option><option value="-1">Yesterday</option></select>
    <div class="row"><button class="btn primary" id="sl-save">Save</button><button class="btn" id="sl-cancel">Cancel</button></div>
  </div>`;
  document.body.appendChild(el);
  $("sl-min").focus();
  el.addEventListener("click", (e) => {
    if (e.target === el || e.target.id === "sl-cancel") return el.remove();
    const m = e.target.closest("[data-sl-min]"); if (m) { $("sl-min").value = m.dataset.slMin; return; }
    if (e.target.id === "sl-save") {
      const d = addDays(todayStr(), Number($("sl-day").value)), min = logStudy(d, $("sl-min").value, $("sl-what").value, $("sl-k").value);
      el.remove(); toast(`Logged ${min} minutes. Well done for doing it.`, "good"); refreshToday();
    }
  });
}
function refreshToday() { if (typeof renderHome === "function" && currentTab === "home") renderHome(); else if (typeof renderCoach === "function" && currentTab === "coach") renderCoach(); }

// A plan saved by an older version could open with an A2 topic (Redox Equilibria) before
// Unit 1. While the focus plan runs, such a plan is rebuilt once from today.
function fixStalePlan() {
  const w = state.plan?.weeks?.find(x => x.items?.some(i => i.type === "topic"));
  const first = w?.items.find(i => i.type === "topic"), code = first?.text?.match(/^(W[A-Z]{2}\d\d)/)?.[1];
  if (!code || !isA2(code) || !state.form?.units?.some(u => !isA2(u))) return false;
  try { makePlan(true); return true; } catch { return false; }
}
// v6.39, once: re-marks made on a later day before this version only changed the stored mark,
// so the answer history still held the first mark. Bring each lesson answer up to its stored
// mark, and pull in reviews that multiple choice alone had pushed more than a week away.
function migrateV639() {
  if (state.v639) return;
  for (const [qid, m] of Object.entries(state.scores || {})) {
    const [id, qi] = qid.split("#"), q = LESSONS[id]?.questions?.[Number(qi)];
    if (!q) continue;
    const e = (state.history[id] || []).slice().reverse().find(x => x.s === "lesson" && x.q === Number(qi));
    const p = Math.round(m / q.marks * 100);
    if (e && e.p !== p) { e.p = p; e.rm = todayStr(); }
  }
  for (const [id, s] of Object.entries(state.srs || {}))
    if (s.last && s.due && !writtenProven(id) && daysBetween(s.last, s.due) > SRS.unprovenMax) { s.due = addDays(s.last, SRS.unprovenMax); s.interval = SRS.unprovenMax; }
  state.v639 = true; save();
}
function initFocus() {
  migrateV639();
  let lastScroll = 0;
  ["pointerdown", "keydown", "input", "touchstart"].forEach(ev => document.addEventListener(ev, () => heartbeat(), { passive: true, capture: true }));
  document.addEventListener("scroll", () => { const n = Date.now(); if (n - lastScroll > 2000) { lastScroll = n; heartbeat(n); } }, { passive: true, capture: true });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") heartbeatHide(); else heartbeatShow(); });
  window.addEventListener("pagehide", () => { if (lastBeat !== null) heartbeatHide(); });
  if (document.visibilityState === "visible") lastBeat = Date.now();   // reading before the first tap counts too
  setInterval(() => { if (talkSpeaking()) heartbeat(); }, HEART.talkEvery);
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-idle]"); if (!b) return; const m = resolveIdle(b.dataset.idle === "keep"); if (m) toast(`Added ${Math.round(m / 60000)} minutes.`); if (typeof refreshToday === "function" && currentTab === "today") refreshToday(); });
  if (focusActive()) setTimeout(fixStalePlan, 0);
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-focus]"); if (!b) return;
    const a = b.dataset.focus;
    if (a === "log") return openStudyLog();
    if (a === "all") { focusPlan().off = true; save(); toast("Showing every subject. Turn your plan back on in Settings."); return refreshToday(); }
    if (a === "pace") return openPace();
    if (a === "low") {
      // A short, easy session: 5 recall questions on lessons you've done, best known first, by voice.
      const ids = focusLessonIds().filter(id => lessonStudied(id))
        .sort((x, y) => pointMastery(y).m - pointMastery(x).m).slice(0, 5);
      if (!ids.length) return toast("Nothing to review yet. On a low-energy day, just listen: open today's lesson and press Talk me through it.");
      return startTalk({ review: ids });
    }
  });
}
