/* =======================================================================
   SWIPE FEED: quick bites, one per screen.
   Most cards are recall-first: the question shows, you think, tap to
   reveal, then mark yourself. Each mark is recorded as evidence. The rest
   are quick facts, exam traps and mark-scheme phrases from the lessons.
   The Readiness Engine picks the points (due and weak first), and a
   session is capped at about 5 minutes or 15 cards, then suggests a break.
   ======================================================================= */
const FEED = { cards: 15, more: 8, minutes: 5, recallShare: 0.7, maxFact: 260 };
let feed = null;

function feedPoints(n) {
  const due = dueIds().filter(id => LESSONS[id] && inScope(id)).sort((a, b) => overdueDays(b) - overdueDays(a)).slice(0, Math.ceil(n / 2));
  let ranked = rankedPoints({ onlyWithLessons: true, subjectKey: scope() }).filter(p => p.priority > 0 && !due.includes(p.id) && !(feed?.used || []).includes(p.id));
  // Once you've finished some lessons, the swipe feed sticks to them, so it doesn't quiz you on topics you haven't reached.
  if (ranked.some(p => lessonStudied(p.id))) ranked = ranked.filter(p => lessonStudied(p.id));
  return due.concat(weightedPick(ranked.slice(0, 60), n - due.length).map(p => p.id));
}

function feedCard(id, wantRecall) {
  const L = LESSONS[id], level = adaptModel().difficulty.level;
  if (wantRecall) {
    const cards = makeCards(id);
    const short = L.questions.map((q, qi) => ({ q, qi })).filter(x => x.q.marks <= 3 && !x.q.table && !x.q.later);
    const preferCard = cards.length && (!short.length || Math.random() < (level === "build" ? 0.65 : level === "stretch" ? 0.3 : 0.5));
    if (preferCard) { const c = cards[Math.floor(Math.random() * cards.length)]; return { kind: "blank", id, front: c.front, back: c.back, full: c.full }; }
    if (short.length) { const x = short[Math.floor(Math.random() * short.length)]; return { kind: "question", id, qi: x.qi, q: x.q.q, marks: x.q.marks, ms: x.q.ms }; }
  }
  const r = Math.random();
  const facts = L.notes.filter(n => n.length <= FEED.maxFact);
  if (r < 0.5 && facts.length) return { kind: "fact", id, text: facts[Math.floor(Math.random() * facts.length)] };
  if (r < 0.8 && L.mistake) return { kind: "trap", id, text: L.mistake };
  return { kind: "phrases", id, items: L.examiner.slice(0, 4) };
}

function buildFeed(n) {
  const ids = feedPoints(n);
  return ids.map((id, i) => feedCard(id, i === 0 || Math.random() < FEED.recallShare));
}

const FEED_KIND = { blank: "Recall", question: "Exam question", fact: "Quick fact", trap: "Exam trap", phrases: "Mark-scheme phrases" };

function feedCardHtml(c, i) {
  const p = pointInfo(c.id), L = LESSONS[c.id];
  const head = `<p class="feed-kind k-${c.kind}">${FEED_KIND[c.kind]}</p><p class="feed-topic">${shortSubject(p.subjectKey)} · ${escapeHtml(p.unit.code)} · ${escapeHtml(L.title)}</p>`;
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
  else if (c.kind === "fact") body = `<p class="feed-text">${escapeHtml(c.text)}</p>`;
  else if (c.kind === "trap") body = `<p class="feed-text">${escapeHtml(c.text)}</p>`;
  else if (c.kind === "phrases") body = `<p class="feed-text small">Phrases that earn marks:</p><ul class="feed-phrases">${c.items.map(x => `<li>“${escapeHtml(x)}”</li>`).join("")}</ul>`;
  const recall = c.kind === "blank" || c.kind === "question";
  return `<section class="feed-card k-${c.kind}" data-i="${i}" aria-label="Card ${i + 1}: ${FEED_KIND[c.kind]}">
    <div class="feed-inner">${head}${body}
      ${recall ? `<button class="btn primary feed-reveal" data-reveal="${i}">Show answer</button>` : `<button class="link feed-open" data-open-lesson="${c.id}">Open the lesson</button>`}
    </div>
    ${i === 0 ? `<p class="feed-hint" aria-hidden="true">${icon("swipe", 18)} Swipe up for the next card</p>` : ""}
  </section>`;
}
function feedMarkHtml(c, opts) {
  return `<div class="feed-mark" hidden><p class="muted">How did you do?</p><div class="row tight">${opts.map(([label, got, max], k) =>
    `<button class="btn ${k === 0 ? "good" : ""}" data-fgot="${got}" data-fmax="${max}">${label}</button>`).join("")}</div></div>`;
}

function feedEndHtml() {
  const answered = feed.answers.length, got = feed.answers.reduce((s, a) => s + a.got, 0), max = feed.answers.reduce((s, a) => s + a.max, 0);
  const mins = Math.max(1, Math.round((Date.now() - feed.t0) / 60000));
  const after = readiness(), change = after - feed.readinessBefore;
  return `<section class="feed-card k-end" data-end="1" aria-label="Session summary">
    <div class="feed-inner center">
      <p class="feed-kind k-end">${icon("check", 16)} Nice session</p>
      <h2 class="feed-end-title">${answered ? `${answered} answered in ${mins} min` : `${feed.items.length} cards in ${mins} min`}</h2>
      ${answered ? `<p class="feed-text">${max ? Math.round(got / max * 100) : 0}% of marks. A* readiness ${feed.readinessBefore} → ${after}${change > 0 ? " ↑" : ""}.</p>` : ""}
      <p class="muted">Short sessions with breaks stick better than one long scroll. Come back later for another round.</p>
      <div class="row tight center"><button class="btn primary" data-feed-done="1">Done</button><button class="btn" data-feed-more="1">${FEED.more} more cards</button></div>
    </div>
  </section>`;
}

function openFeed() {
  closeFeed(true);
  const items = buildFeed(FEED.cards);
  if (!items.length) { toast("Nothing to swipe yet. Open a lesson first."); return; }
  feed = { items, used: items.map(c => c.id), answers: [], t0: Date.now(), readinessBefore: readiness(), i: 0, nudged: false, returnFocus: document.activeElement };
  adaptBegin("feed");
  const el = document.createElement("div");
  el.id = "feed"; el.className = "feed"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Swipe to learn");
  el.innerHTML = `<div class="feed-top"><div class="feed-progress" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="${items.length}" aria-valuenow="1"><span></span></div>
      <button class="feed-close" data-feed-done="1" aria-label="Close the feed">✕</button></div>
    <div class="feed-nudge" hidden role="status"><span>${FEED.minutes} minutes done. A good moment to stop.</span><button class="btn" data-feed-finish="1">Finish</button></div>
    <div class="feed-track" tabindex="-1">${items.map(feedCardHtml).join("")}${feedEndHtml()}</div>`;
  document.body.appendChild(el);
  document.body.classList.add("feed-open");
  if (typeof overlayOpened === "function") overlayOpened("feed");
  observeFeed();
  el.addEventListener("click", feedClick);
  document.addEventListener("keydown", feedKey);
  (el.querySelector(".feed-card .feed-reveal") || el.querySelector(".feed-track")).focus({ preventScroll: true });
}

function observeFeed() {
  const track = document.querySelector("#feed .feed-track");
  feed.observer?.disconnect();
  feed.observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("seen");
      if (e.target.dataset.end) { feed.i = feed.items.length; updateFeedProgress(); refreshFeedEnd(); return; }
      feed.i = Number(e.target.dataset.i); updateFeedProgress();
      if (!feed.nudged && Date.now() - feed.t0 > FEED.minutes * 60000) { feed.nudged = true; document.querySelector("#feed .feed-nudge").hidden = false; }
    });
  }, { root: track, threshold: 0.6 });
  track.querySelectorAll(".feed-card").forEach(c => feed.observer.observe(c));
}
function updateFeedProgress() {
  const bar = document.querySelector("#feed .feed-progress");
  if (!bar) return;
  const n = Math.min(feed.i + 1, feed.items.length);
  bar.setAttribute("aria-valuenow", n); bar.setAttribute("aria-valuemax", feed.items.length);
  bar.firstElementChild.style.width = (n / feed.items.length * 100) + "%";
}
function refreshFeedEnd() {
  const end = document.querySelector('#feed [data-end]');
  if (!end) return;
  const fresh = document.createElement("div"); fresh.innerHTML = feedEndHtml();
  end.querySelector(".feed-inner").replaceWith(fresh.firstElementChild.querySelector(".feed-inner"));
}

function feedCardEl(i) { return document.querySelector(`#feed .feed-card[data-i="${i}"]`); }
function goToFeedCard(i) {
  const el = i >= feed.items.length ? document.querySelector("#feed [data-end]") : feedCardEl(i);
  el?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
}
function revealFeed(i) {
  const card = feedCardEl(i);
  if (!card || card.classList.contains("revealed")) return;
  card.classList.add("revealed");
  card.querySelector(".feed-answer").hidden = false;
  card.querySelector(".feed-mark").hidden = false;
  card.querySelector(".feed-reveal").remove();
  card.querySelector(".feed-mark button")?.focus({ preventScroll: true });
}
function markFeed(i, got, max) {
  const c = feed.items[i], card = feedCardEl(i);
  if (!c || c.answered) return;
  c.answered = true;
  recordAnswer(c.id, got, max, "feed", c.kind === "question" ? { q: c.qi } : { c: 1 }, { w: "feed" });
  feed.answers.push({ id: c.id, got, max });
  save();
  card.querySelectorAll(".feed-mark button").forEach(b => { b.disabled = true; b.classList.toggle("chosen", Number(b.dataset.fgot) === got); });
  card.classList.add(got === max ? "right" : got === 0 ? "wrong" : "part");
  setTimeout(() => goToFeedCard(i + 1), reducedMotion() ? 0 : 450);
}
function moreFeed() {
  const extra = buildFeed(FEED.more);
  if (!extra.length) { toast("That's everything due for now."); return; }
  const start = feed.items.length;
  feed.items.push(...extra); feed.used.push(...extra.map(c => c.id));
  const end = document.querySelector("#feed [data-end]");
  end.insertAdjacentHTML("beforebegin", extra.map((c, k) => feedCardHtml(c, start + k)).join(""));
  observeFeed();
  goToFeedCard(start);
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
  else if (t.dataset.feedFinish) { document.querySelector("#feed .feed-nudge").hidden = true; goToFeedCard(feed.items.length); }
  else if (t.dataset.openLesson) { const id = t.dataset.openLesson; closeFeed(); openLesson(id); }
}
function feedKey(e) {
  if (!feed) return;
  if (e.key === "Escape") { e.preventDefault(); return closeFeed(); }
  if (e.target.closest("button") && (e.key === " " || e.key === "Enter")) return;
  const c = feed.items[feed.i];
  if (["ArrowDown", "PageDown", "j"].includes(e.key)) { e.preventDefault(); goToFeedCard(feed.i + 1); }
  else if (["ArrowUp", "PageUp", "k"].includes(e.key)) { e.preventDefault(); goToFeedCard(Math.max(0, feed.i - 1)); }
  else if (e.key === " " && c && !c.answered && (c.kind === "blank" || c.kind === "question")) { e.preventDefault(); revealFeed(feed.i); }
  else if (/^[1-3]$/.test(e.key)) { const b = feedCardEl(feed.i)?.querySelectorAll(".feed-mark:not([hidden]) button")[Number(e.key) - 1]; b?.click(); }
  else if (e.key === "Tab") trapFocus(e);
}
function trapFocus(e) {
  const f = [...document.querySelectorAll("#feed button:not([disabled])")].filter(b => b.offsetParent !== null);
  if (!f.length) return;
  if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
  else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
}
