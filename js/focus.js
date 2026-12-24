/* =======================================================================
   FOCUS PLAN (v6.23): one subject at a time, one lesson a day.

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
     day's study time and keeps the streak, but never as evidence of
     mastery: only answers do that.
   "Secure" (exam-ready recall): a point counts as secure only once it has
     been answered well (67%+) on 3 separate days, at least one of them
     away from its lesson. One right answer straight after reading is not
     proof that it will be there in the exam.
   ======================================================================= */
const FOCUS_DEFAULT = { subject: "chemistry", perDay: 1, target: "2027-03-30", until: "2027-04-01", start: "2026-12-24" };
const STUDY_WHAT = { notes: "Handwritten notes", voice: "Talked a lesson through (voice)", book: "Textbook or revision guide", paper: "Past paper on paper", other: "Other study" };
const SECURE_DAYS = 3;

function focusPlan() {
  if (!state.focusPlan && board().subjects[FOCUS_DEFAULT.subject]) state.focusPlan = { ...FOCUS_DEFAULT };
  return state.focusPlan || null;
}
const focusActive = (t = todayStr()) => { const f = focusPlan(); return !!f && !f.off && board().subjects[f.subject] && t < f.until; };

// Every lesson in the subject, in specification order (Unit 1 first).
const focusLessonIds = (k = focusPlan()?.subject) => lessonIds().filter(id => pointInfo(id).subjectKey === k);
const lessonIsDone = (id) => !!lessonResult(id) || !!state.teach?.[id]?.done && LESSONS[id].questions.every((_, qi) => state.scores[id + "#" + qi] !== undefined);
// The day a lesson was finished: its last lesson answer.
function lessonDoneOn(id) {
  if (!lessonResult(id)) return null;
  const ds = (state.history[id] || []).filter(e => e.s === "lesson").map(e => e.d).sort();
  return ds.pop() || null;
}
const nextFocusLesson = () => focusLessonIds().find(id => !lessonResult(id)) || null;
function lessonsDoneOnDay(t = todayStr()) { return focusLessonIds().filter(id => lessonDoneOn(id) === t).length; }

// On pace: lessons left fit in the days left at perDay, counting today.
function focusPace(t = todayStr()) {
  const f = focusPlan(), ids = focusLessonIds(), total = ids.length;
  const done = ids.filter(id => lessonResult(id)).length, left = total - done;
  const daysLeft = Math.max(0, daysBetween(t, f.target) + 1);
  const today = lessonsDoneOnDay(t);
  // Days left after today, if today's lesson is still to do.
  const slack = daysLeft * f.perDay - left;
  let text, cls;
  if (!left) { text = `All ${total} lessons done. Now it's past papers and reviews.`; cls = "good"; }
  else if (slack >= 0) { text = slack ? `On track for ${niceDate(f.target)}, with ${plural(slack, "spare day")}.` : `On track for ${niceDate(f.target)}, with no spare days: one lesson every day from here.`; cls = "good"; }
  else { const behind = -slack; text = `${plural(behind, "lesson")} behind ${niceDate(f.target)}. Two lessons on ${plural(behind, "day")} catches up; no need to do it all at once.`; cls = "warn"; }
  return { total, done, left, daysLeft, today, slack, text, cls };
}

// Exam-ready recall: well answered on 3 separate days, at least one away from the lesson.
function pointSecure(id) {
  const good = (state.history[id] || []).filter(e => e.p >= 67);
  const days = new Set(good.map(e => e.d));
  return days.size >= SECURE_DAYS && good.some(e => e.s !== "lesson");
}
const secureCount = (k) => focusLessonIds(k).filter(pointSecure).length;

/* ---------- Study time: in the app plus logged away from it ---------- */
function appMinutesOn(t = todayStr()) {
  let m = (state.adapt?.sessions || []).filter(s => s.d === t).reduce((a, s) => a + (s.min || 0), 0);
  if (typeof currentSession !== "undefined" && currentSession?.d === t) m += currentSession.active / 60000;
  return Math.round(m);
}
const loggedMinutesOn = (t = todayStr()) => (state.studyLog || []).filter(e => e.d === t).reduce((a, e) => a + e.min, 0);
function logStudy(d, min, what, k) {
  min = clamp(Math.round(Number(min) || 0), 1, 600);
  (state.studyLog ||= []).push({ d, min, what, k: k || null });
  const day = state.activity[d] ||= { questions: 0, marks: 0, max: 0, lessons: 0, papers: 0 };
  day.away = (day.away || 0) + min;
  save();
  return min;
}

/* ---------- Today's list while the focus plan runs ---------- */
function focusSteps() {
  const f = focusPlan(), k = f.subject, sub = board().subjects[k], t = todayStr(), steps = [];
  if (typeof reviewPlan === "function") {
    const ids = reviewPlan().bySubject[k] || [], did = reviewedToday(k);
    if (ids.length) steps.push({ k: "review", s: k, done: false, label: `Recall: ${areaNames(ids)}`,
      why: `${plural(ids.length, "point")} at the point where memory starts to slip. Recalling them from memory, without notes, is how a method becomes automatic. About ${ids.length * REVIEW.minutesPer} minutes.` });
    else if (did) steps.push({ k: "review", s: k, done: true, label: `${plural(did, "review")} done`, why: "" });
  }
  const doneToday = focusLessonIds().filter(id => lessonDoneOn(id) === t);
  const next = nextFocusLesson(), pace = focusPace(t);
  if (next && doneToday.length < f.perDay) {
    const gc = refreshersFor(next).filter(rid => !refresherStatus(rid).done);
    if (gc.length) steps.push({ k: "gcse", key: gc[0], done: false, label: `GCSE basics first: ${REFRESHERS[gc[0]].title}`,
      why: "A few minutes on the GCSE idea today's lesson builds on, so the lesson makes sense first time." });
    steps.push({ k: "lesson", key: next, done: false, label: `${sub.name} lesson ${pace.done + 1} of ${pace.total}: ${LESSONS[next].title}`,
      why: `${hasTeach(next) ? "Taught step by step, then" : "Read the notes, then"} the exam-style questions with the mark scheme. Use "Talk me through it" to do it by voice, on a walk if you like.` });
  } else if (doneToday.length) steps.push({ k: "lesson", done: true, label: `Today's lesson done: ${LESSONS[doneToday[0]].title}`, why: "" });
  // Exam technique from day one: one timed exam question on a lesson you've done.
  const timedOn = doneToday[0] || focusLessonIds().filter(id => lessonResult(id)).pop();
  if (timedOn) steps.push({ k: "timedpt", key: timedOn, s: k, done: todayTimedDone(k, t), label: `1 timed exam question: ${LESSONS[timedOn].title}`,
    why: "At real exam pace, marked against the mark scheme. This is where exam technique is built, from the first lesson, not just at the end." });
  const boost = typeof boosterIds === "function" ? boosterIds().filter(id => pointInfo(id)?.subjectKey === k) : [];
  if (boost.length) steps.push({ k: "booster", done: false, label: `Retest today's misses: ${areaNames(boost)}`,
    why: "Recalled again after a gap, the same day, so it's there tomorrow." });
  return steps;
}

// Kept short on purpose: one goal line and one progress line above the list; the
// rest sits below it, so the first thing on screen is the next step.
function focusPanelHtml() {
  const f = focusPlan(), pace = focusPace(), sub = board().subjects[f.subject];
  return `<div class="focus-panel">
    <p class="focus-goal"><strong>Goal: ${f.perDay === 1 ? "1 lesson" : plural(f.perDay, "lesson")} a day.</strong> ${escapeHtml(sub.name)} only for now.</p>
    <div class="progress" role="progressbar" aria-label="${escapeHtml(sub.name)} lessons done" aria-valuemin="0" aria-valuemax="${pace.total}" aria-valuenow="${pace.done}"><span style="width:${pace.done / pace.total * 100}%"></span></div>
    <p class="small"><strong>${pace.done} of ${pace.total} lessons</strong> · <span class="${pace.cls === "warn" ? "warn-text" : ""}">${escapeHtml(pace.text)}</span></p>
  </div>`;
}
function focusFooterHtml() {
  const f = focusPlan(), k = f.subject, t = todayStr(), app = appMinutesOn(t), away = loggedMinutesOn(t), sec = secureCount(k), total = focusLessonIds(k).length;
  return `<p class="small focus-time">Study today: <strong>${app + away} min</strong>${away ? ` (${app} in the app, ${away} logged)` : ""}. <button class="btn small-btn" data-focus="log">Log study away from the app</button></p>
    <details class="focus-more"><summary>Bad day? And more</summary>
      <div class="row focus-low"><button class="chip-btn" data-focus="low">Low-energy round (5 easy questions, read aloud)</button><button class="chip-btn" data-focus="rest">Rest today</button></div>
      <p class="muted small">Exam-ready: ${sec} of ${total} points secure, meaning answered well on ${SECURE_DAYS} separate days, at least once without the lesson open. That's the test for "I could still do this with a headache". ${escapeHtml(board().subjects[k].name)} only until ${niceDate(f.until)}, then Biology.</p>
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
    <p class="muted small">Handwritten notes, a lesson talked through by voice, a textbook. It counts towards your study time and streak. Mastery still only moves with answers, so do the lesson's questions in the app too.</p>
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

function initFocus() {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-focus]"); if (!b) return;
    const a = b.dataset.focus;
    if (a === "log") return openStudyLog();
    if (a === "all") { focusPlan().off = true; save(); toast("Showing every subject. Turn the Chemistry-first plan back on in Settings."); return refreshToday(); }
    if (a === "rest") {
      const h = habit(); h.rest[todayStr()] = true; save();
      toast("Rest day saved. Your streak carries on, and the pace line spreads today's lesson over the spare days.");
      return refreshToday();
    }
    if (a === "low") {
      // A short, easy session: 5 recall questions on lessons you've done, best known first, by voice.
      const k = focusPlan().subject, ids = focusLessonIds(k).filter(id => state.history[id]?.length)
        .sort((x, y) => pointMastery(y).m - pointMastery(x).m).slice(0, 5);
      if (!ids.length) return toast("Nothing to review yet. On a low-energy day, just listen: open today's lesson and press Talk me through it.");
      return startTalk({ review: ids });
    }
  });
}
