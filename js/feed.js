/* =======================================================================
   SWIPE FEED (v6.42): endless recall, one question per screen.

   It feels like a social feed but each part is there for memory, not minutes:
   - Every card is a question. The next card doesn't exist until you've answered
     this one, so there's nothing to scroll past. (Facts to read were removed:
     retrieval is what builds memory, and being made to respond to each post
     improved recall over free scrolling in a small 2024 study.)
   - A missed card comes back after FEED.gap others. One recall after a long gap
     is worth several straight away (Pyc and Rawson).
   - Topics are mixed: one card from each point before a second from any.
   - It goes on only while there's something worth recalling. A card you got
     right today isn't asked again today, and a point gives at most
     FEED.perPoint cards, because more of the same on one day adds little.
   - Every FEED.stop answers or FEED.minutes minutes there's a stopping point,
     and carrying on is a choice. After 11 pm it only offers to finish.
   A missed card's second go is logged but isn't evidence: getting it right two
   minutes after seeing the answer doesn't show it will be there tomorrow.
   ======================================================================= */
const FEED = { stop: 15, minutes: 5, gap: 6, minGap: 2, perPoint: 4, maxReturns: 2 };
let feed = null;

// Cards answered today, from the study log: { card key: { n: goes today, ok: right at least once } }.
function feedToday(events = state.events || []) {
  const t = todayStr(), out = {};
  for (let i = events.length - 1; i >= 0; i--) {
    const e = events[i];
    if (dateStr(new Date(e.at)) < t) break;
    if (e.k !== "ans" || !e.ck) continue;
    const x = out[e.ck] ||= { n: 0, ok: false }; x.n++; x.ok ||= e.got === e.max;
  }
  return out;
}
// Points to ask about, due ones first. Lessons you haven't finished are left out once you've finished any.
function feedPoints() {
  const due = dueIds().filter(id => inScope(id)).sort((a, b) => overdueDays(b) - overdueDays(a));
  let ranked = rankedPoints({ onlyWithLessons: true, subjectKey: scope() }).filter(p => p.priority > 0 && !due.includes(p.id));
  const studied = ranked.filter(p => lessonStudied(p.id)), fresh = !due.length && !studied.length;
  if (!fresh) ranked = studied;
  ranked = ranked.slice(0, 60);
  return { ids: due.concat(weightedPick(ranked, ranked.length).map(p => p.id)), fresh };
}
// Every recall card a point has: key words from its notes, and its short exam questions.
function feedCards(id) {
  const L = LESSONS[id];
  return [
    ...makeCards(id).map(c => ({ kind: "blank", id, key: `${id}|t:${c.back.toLowerCase()}`, front: c.front, back: c.back })),
    ...L.questions.map((q, qi) => ({ q, qi })).filter(x => x.q.marks <= 3 && !x.q.table && !x.q.later)
      .map(({ q, qi }) => ({ kind: "question", id, key: `${id}|q:${qi}`, qi, q: q.q, marks: q.marks, ms: q.ms }))
  ];
}
// The order to ask in: a round of one card per point, then a second round, and so on.
function buildFeed() {
  const { ids, fresh } = feedPoints(), today = feedToday(), level = adaptModel().difficulty.level;
  const share = level === "build" ? 0.65 : level === "stretch" ? 0.3 : 0.5;   // key-word cards against exam questions
  const byPoint = ids.map(id => {
    const all = feedCards(id), used = all.filter(c => c.key in today).length;
    // Not the ones you've got right today, or missed as many times as a session allows.
    const left = all.filter(c => !today[c.key]?.ok && !(today[c.key]?.n > FEED.maxReturns)).map(c => ({ ...c, again: c.key in today }));
    const pile = { blank: weightedPick(left.filter(c => c.kind === "blank").map(c => ({ c, priority: 1 })), 99), question: weightedPick(left.filter(c => c.kind === "question").map(c => ({ c, priority: 1 })), 99) };
    const out = [], n = Math.min(left.length, Math.max(0, FEED.perPoint - used));
    while (out.length < n) {
      const want = Math.random() < share ? "blank" : "question", k = pile[want].length ? want : want === "blank" ? "question" : "blank";
      out.push(pile[k].shift().c);
    }
    return out;
  });
  const pool = [];
  for (let r = 0; r < FEED.perPoint; r++) for (const cards of byPoint) if (cards[r]) pool.push(cards[r]);
  return fresh ? pool.slice(0, FEED.stop) : pool;
}
// What comes next: a missed card that has waited long enough, then something new, then any missed
// card that has had at least a short gap. null when nothing is left that's worth asking today.
function feedNext(f) {
  const waited = (b) => f.n - b.at;
  let i = f.back.findIndex(b => waited(b) >= FEED.gap);
  if (i < 0 && f.pool.length) return f.pool.shift();
  if (i < 0) i = f.back.findIndex(b => waited(b) >= FEED.minGap);
  return i < 0 ? null : { ...f.back.splice(i, 1)[0].c, again: true };
}
const feedAtStop = (f, now = Date.now()) => f.sinceStop >= FEED.stop || (f.sinceStop > 0 && now - f.stopT0 >= FEED.minutes * 60000);
// One answer: a first go is evidence; a repeat on the same day is only logged.
function feedRecord(f, c, got, max) {
  f.n++; f.sinceStop++;
  const extra = c.kind === "question" ? { q: c.qi } : { c: 1 };
  if (c.again) logEvent("ans", { id: c.id, s: "feed", got, max, q: extra.q, w: "feed", rt: 1, ck: c.key });
  else recordAnswer(c.id, got, max, "feed", extra, { w: "feed", ck: c.key });
  f.answers.push({ id: c.id, key: c.key, got, max, again: !!c.again });
  const returns = c.returns || 0;
  if (got < max && returns < FEED.maxReturns) f.back.push({ c: { ...c, returns: returns + 1, answered: false }, at: f.n });
}

const FEED_KIND = { blank: "Recall", question: "Exam question" };

function feedCardHtml(c, i) {
  const p = pointInfo(c.id), L = LESSONS[c.id];
  const head = `<p class="feed-kind k-${c.kind}">${FEED_KIND[c.kind]}${c.again ? " · back again" : ""}</p><p class="feed-topic">${shortSubject(p.subjectKey)} · ${escapeHtml(p.unit.code)} · ${escapeHtml(L.title)}</p>`;
  let body = "";
  if (c.kind === "blank") body = `<p class="feed-q">${escapeHtml(c.front)}</p>
    <div class="feed-answer" hidden><p class="feed-a"><strong>${escapeHtml(c.back)}</strong></p></div>
    ${feedMarkHtml(c, [["Knew it", 1, 1], ["Didn't know", 0, 1]])}`;
  else if (c.kind === "question") {
    const half = Math.max(1, Math.round(c.marks / 2));
    const opts = c.marks === 1 ? [["Got it", 1, 1], ["Missed it", 0, 1]] : [[`All ${c.marks} marks`, c.marks, c.marks], [`About ${half}`, half, c.marks], ["Missed it", 0, c.marks]];
    body = `<p class="feed-q">${escapeHtml(c.q)} <span class="marks">[${c.marks}]</span></p>
      <div class="feed-answer" hidden><p class="eyebrow">Mark scheme</p><ul class="feed-ms">${c.ms.map(m => `<li>${escapeHtml(m)}</li>`).join("")}</ul></div>
      ${feedMarkHtml(c, opts)}`;
  }
  return `<section class="feed-card k-${c.kind}" data-i="${i}" aria-label="Card ${i + 1}: ${FEED_KIND[c.kind]}">
    <div class="feed-inner">${head}${body}
      <p class="muted feed-try">Say or write your answer first.</p>
      <button class="btn primary feed-reveal" data-reveal="${i}">Show answer</button>
      <button class="link feed-open" data-open-lesson="${c.id}" hidden>Open the lesson</button>
    </div>
  </section>`;
}
function feedMarkHtml(c, opts) {
  return `<div class="feed-mark" hidden><p class="muted">How did you do?</p><div class="row tight">${opts.map(([label, got, max], k) =>
    `<button class="btn ${k === 0 ? "good" : ""}" data-fgot="${got}" data-fmax="${max}">${label}</button>`).join("")}</div></div>`;
}

// A stopping point, or the end when nothing useful is left.
function feedEndHtml(over) {
  const first = feed.answers.filter(a => !a.again), right = first.filter(a => a.got === a.max).length;
  const fixed = new Set(feed.answers.filter(a => a.again && a.got === a.max).map(a => a.key)).size;
  const mins = Math.max(1, Math.round((Date.now() - feed.t0) / 60000)), late = lateNight();
  const line = over ? "That's everything worth recalling today. Going over the same cards again now adds little; recalling them on another day is what makes them last."
    : late ? "It's late, and sleep is when today's learning gets stored. Stop here."
    : feed.stops > 1 ? "You've done plenty of quick recall. A* marks come from written answers, so one written question is now worth more than more cards."
    : "A good place to stop. What you missed comes back on another day.";
  return `<section class="feed-card k-end" data-end="1" aria-label="${over ? "All done" : "Stopping point"}">
    <div class="feed-inner center">
      <p class="feed-kind k-end">${icon("check", 16)} ${over ? "All done for today" : "Done for now"}</p>
      <h2 class="feed-end-title">${plural(feed.answers.length, "answer")} in ${mins} min</h2>
      <p class="feed-text">${first.length ? `${right} of ${first.length} right first time.` : ""}${fixed ? ` ${fixed} you missed, then got.` : ""}</p>
      <p class="muted">${line}</p>
      <div class="row tight center"><button class="btn primary" data-feed-done="1">Done</button>${over || late ? "" : `<button class="btn" data-feed-more="1">Keep going</button>`}</div>
    </div>
  </section>`;
}

function openFeed() {
  closeFeed(true);
  const pool = buildFeed();
  if (!pool.length) { toast(Object.keys(feedToday()).length ? "You've recalled everything worth doing today. More tomorrow." : "Nothing to swipe yet. Open a lesson first."); return; }
  const now = Date.now();
  feed = { pool, back: [], items: [], answers: [], n: 0, sinceStop: 0, stops: 0, t0: now, stopT0: now, i: 0, returnFocus: document.activeElement };
  adaptBegin("feed");
  const el = document.createElement("div");
  el.id = "feed"; el.className = "feed"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Swipe to learn");
  el.innerHTML = `<div class="feed-top"><div class="feed-progress" role="progressbar" aria-label="Answers until the next stopping point" aria-valuemin="0" aria-valuemax="${FEED.stop}" aria-valuenow="0"><span></span></div>
      <button class="feed-close" data-feed-done="1" aria-label="Close the feed">✕</button></div>
    <div class="feed-track" tabindex="-1"></div>`;
  document.body.appendChild(el);
  document.body.classList.add("feed-open");
  if (typeof overlayOpened === "function") overlayOpened("feed");
  feed.observer = new IntersectionObserver((entries) => entries.forEach(x => {
    if (!x.isIntersecting) return;
    x.target.classList.add("seen");
    if (!x.target.dataset.end) feed.i = Number(x.target.dataset.i);
  }), { root: el.querySelector(".feed-track"), threshold: 0.6 });
  feedAdvance();
  el.addEventListener("click", feedClick);
  document.addEventListener("keydown", feedKey);
  (el.querySelector(".feed-reveal") || el.querySelector(".feed-track")).focus({ preventScroll: true });
}

// Add the next screen: a stopping point, a question, or the end.
function feedAdvance() {
  const track = document.querySelector("#feed .feed-track");
  if (!track) return null;
  let html;
  const stop = feedAtStop(feed) && (feed.pool.length || feed.back.length);
  const c = stop ? null : feedNext(feed);
  if (c) { feed.items.push(c); feed.i = feed.items.length - 1; html = feedCardHtml(c, feed.i); }
  else { if (stop) feed.stops++; html = feedEndHtml(!stop); }
  track.insertAdjacentHTML("beforeend", html);
  const el = track.lastElementChild;
  feed.observer.observe(el);
  updateFeedProgress();
  return el;
}
function updateFeedProgress() {
  const bar = document.querySelector("#feed .feed-progress");
  if (!bar) return;
  const n = Math.min(feed.sinceStop, FEED.stop);
  bar.setAttribute("aria-valuenow", n);
  bar.firstElementChild.style.width = (n / FEED.stop * 100) + "%";
}
function feedScrollTo(el) {
  el?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
  el?.querySelector(".feed-reveal, [data-feed-done]")?.focus({ preventScroll: true });
}

function feedCardEl(i) { return document.querySelector(`#feed .feed-card[data-i="${i}"]`); }
function goToFeedCard(i) {
  const el = feedCardEl(i) || (i >= feed.items.length ? document.querySelector("#feed .feed-track > :last-child") : null);
  feedScrollTo(el);
}
function revealFeed(i) {
  const card = feedCardEl(i);
  if (!card || card.classList.contains("revealed")) return;
  card.classList.add("revealed");
  card.querySelector(".feed-answer").hidden = false;
  card.querySelector(".feed-mark").hidden = false;
  card.querySelector(".feed-reveal").remove(); card.querySelector(".feed-try").remove();
  card.querySelector(".feed-mark button")?.focus({ preventScroll: true });
}
function markFeed(i, got, max) {
  const c = feed.items[i], card = feedCardEl(i);
  if (!c || c.answered) return;
  c.answered = true;
  feedRecord(feed, c, got, max);
  save();
  card.querySelectorAll(".feed-mark button").forEach(b => { b.disabled = true; b.classList.toggle("chosen", Number(b.dataset.fgot) === got); });
  card.classList.add(got === max ? "right" : got === 0 ? "wrong" : "part");
  if (got < max) card.querySelector(".feed-open").hidden = false;
  const next = feedAdvance();
  setTimeout(() => { if (feed) feedScrollTo(next); }, reducedMotion() ? 0 : 450);
}
function moreFeed() {
  feed.sinceStop = 0; feed.stopT0 = Date.now();
  document.querySelectorAll("#feed [data-end] .row").forEach(r => r.remove());
  feedScrollTo(feedAdvance());
}
function closeFeed(silent = false, fromHistory = false) {
  const el = $("feed");
  if (!el || !feed) { el?.remove(); return; }
  if (!fromHistory && typeof overlayClosed === "function") overlayClosed("feed");
  feed.observer?.disconnect();
  adaptEnd();
  el.remove();
  document.removeEventListener("keydown", feedKey);
  document.body.classList.remove("feed-open");
  const answered = feed.answers.length, back = feed.returnFocus;
  feed = null;
  if (!silent) {
    if (answered && typeof finishPendingAction === "function") finishPendingAction(a => a.run?.type === "feed");
    if (currentTab && RENDER[currentTab]) RENDER[currentTab]();
    back?.focus?.({ preventScroll: true });
  }
}

function feedClick(e) {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.dataset.reveal !== undefined) revealFeed(Number(t.dataset.reveal));
  else if (t.dataset.fgot !== undefined) markFeed(Number(t.closest(".feed-card").dataset.i), Number(t.dataset.fgot), Number(t.dataset.fmax));
  else if (t.dataset.feedDone) closeFeed();
  else if (t.dataset.feedMore) moreFeed();
  else if (t.dataset.openLesson) { const id = t.dataset.openLesson; closeFeed(); openLesson(id); }
}
function feedKey(e) {
  if (!feed) return;
  if (e.key === "Escape") { e.preventDefault(); return closeFeed(); }
  if (e.target.closest("button") && (e.key === " " || e.key === "Enter")) return;
  const c = feed.items[feed.i];
  if (["ArrowDown", "PageDown", "j"].includes(e.key)) { e.preventDefault(); goToFeedCard(feed.i + 1); }
  else if (["ArrowUp", "PageUp", "k"].includes(e.key)) { e.preventDefault(); goToFeedCard(Math.max(0, feed.i - 1)); }
  else if (e.key === " " && c && !c.answered) { e.preventDefault(); revealFeed(feed.i); }
  else if (/^[1-3]$/.test(e.key)) { const b = feedCardEl(feed.i)?.querySelectorAll(".feed-mark:not([hidden]) button")[Number(e.key) - 1]; b?.click(); }
  else if (e.key === "Tab") trapFocus(e);
}
function trapFocus(e) {
  const f = [...document.querySelectorAll("#feed button:not([disabled])")].filter(b => b.offsetParent !== null);
  if (!f.length) return;
  if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
  else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
}
