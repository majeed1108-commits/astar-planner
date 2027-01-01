/* =======================================================================
   MAIN: navigation and start-up.
   Navigation works like a phone app:
   - Coach is the home screen. Opening another screen adds one step to the
     history, so the phone's back button (or back gesture) returns to Coach,
     and back from Coach leaves the app. Moving between other screens
     replaces that step, so back never walks through every tab you visited.
   - The swipe feed is an overlay with its own history step: back closes it.
   - Each screen remembers where you had scrolled to.
   ======================================================================= */
const TABS = [
  { id: "coach", label: "Coach" },
  { id: "learn", label: "Learn" },
  { id: "practice", label: "Practice" },
  { id: "insights", label: "Insights" },
  { id: "plan", label: "Plan" }
];
const TAB_TITLES = { home: "Overview", coach: "Coach", learn: "Learn", practice: "Practice", insights: "Insights", plan: "Plan", settings: "Settings", arabic: "Arabic" };
const RENDER = { home: renderHome, coach: renderCoach, insights: () => openInsights(), plan: renderPlan, settings: renderSettings, arabic: renderArabic };
const tabScroll = {};
let currentTab = null;
let skipPop = 0;

function tabIndex(id) { const i = TABS.findIndex(t => t.id === id); return i < 0 ? TABS.length : i; }

function showTab(id, opts = {}) {
  if (!$("tab-" + id)) id = "coach";
  const prev = currentTab;
  const changed = prev !== id;
  if (changed && prev) tabScroll[prev] = window.scrollY;
  if (id !== "practice" && typeof stopTimer === "function" && quiz?.items?.[quiz.i]?.timed) stopTimer();
  document.querySelectorAll("main > section").forEach(s => s.classList.toggle("hidden", s.id !== "tab-" + id));
  document.querySelectorAll("[data-tab]").forEach(b => {
    const on = b.dataset.tab === id;
    b.classList.toggle("active", on);
    if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  try { RENDER[id]?.(); }
  catch (err) { console.error(err); $("tab-" + id).insertAdjacentHTML("beforeend", `<div class="card notice warn">This screen hit a problem. Your data is safe. Try again, or restore a snapshot in Settings.</div>`); }
  if (id === "learn" && !$("tab-learn").querySelector('[data-pane="map"]').classList.contains("hidden")) renderChecklist();
  if (currentSession && currentSession.home !== id) adaptEnd();
  if (id === "learn" && currentTab !== "learn") learnShownAt = Date.now();
  // A question left on screen isn't being timed while you're somewhere else.
  if (changed) {
    const timers = { learn: [quizRuns[state.lesson]?.cur?.t], practice: [quiz?.qt, quiz?.t] };
    (timers[prev] || []).forEach(logPause); (timers[id] || []).forEach(logResume);
  }
  currentTab = id;
  if (!opts.fromHistory) syncHistory(id);
  $("bar-title").textContent = TAB_TITLES[id] || "";
  document.documentElement.dataset.screen = id;   // not data-tab: that attribute marks navigation buttons
  if (changed) {
    window.scrollTo(0, opts.keepScroll ? (tabScroll[id] || 0) : 0);
    const sec = $("tab-" + id);
    sec.classList.remove("enter", "from-left", "from-right");
    void sec.offsetWidth;
    sec.classList.add("enter", prev && tabIndex(id) < tabIndex(prev) ? "from-left" : "from-right");
    watchTitle();
  }
  closeSwitchMenu();
  updateSwitch();
  updateBar();
}

/* History: at most two steps (your start screen, then one other screen), plus
   an overlay step while the swipe feed or lesson picker is open. The start
   screen is the Coach inside a subject, or the Overview when no subject is chosen,
   so Back from the start screen leaves the app as people expect. */
function rootTab() { return state.arabicMode ? "arabic" : state.focus ? "coach" : "home"; }
function syncHistory(id) {
  const st = history.state || {};
  if (st.overlay) return;                       // the feed manages its own step
  const root = rootTab();
  if (id === root) {
    if (st.depth === 1) { skipPop++; history.back(); }   // pop back to the start entry
    else history.replaceState({ tab: root, depth: 0 }, "", "#" + root);
  } else if (st.depth === 1) history.replaceState({ tab: id, depth: 1 }, "", "#" + id);
  else {
    if (st.tab !== root) history.replaceState({ tab: root, depth: 0 }, "", "#" + root);
    history.pushState({ tab: id, depth: 1 }, "", "#" + id);
  }
}

function initHistory(first) {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";   // we restore each screen ourselves
  const root = rootTab();
  history.replaceState({ tab: root, depth: 0 }, "", "#" + root);
  if (first !== root) history.pushState({ tab: first, depth: 1 }, "", "#" + first);
  addEventListener("popstate", (e) => {
    if (skipPop) {
      skipPop--;
      // The screen may have changed while we were stepping back: line history up with it.
      if (!history.state?.overlay && !$("feed") && (history.state?.tab !== currentTab)) syncHistory(currentTab);
      return;
    }
    let st = e.state;
    if (!st) {
      // A link changed the address (for example #practice): treat it as a new screen.
      const asked = location.hash.slice(1);
      const tab = $("tab-" + asked) ? asked : (asked === "feed" ? "learn" : rootTab());
      st = { tab, depth: tab === rootTab() ? 0 : 1 };
      history.replaceState(st, "", "#" + tab);
      if (asked === "feed" && !$("feed")) { if (tab !== currentTab) showTab(tab, { fromHistory: true }); openFeed(); return; }
    }
    if ($("feed") && !st.overlay) { closeFeed(false, true); }
    if ($("lesson-sheet") && !st.overlay) { closeLessonSheet(true); }
    if ($("review-sheet") && !st.overlay) { closeReviewSheet(true); }
    if ($("talk") && !st.overlay) { endTalk(true); }
    if (typeof arStageOpen === "function" && arStageOpen() && !st.overlay) { arCloseStage(true); }
    if (!st.overlay && st.tab !== currentTab) showTab(st.tab, { fromHistory: true, keepScroll: true });
  });
}

/* Called by the feed: one history step while it is open. */
function overlayOpened(name) { history.pushState({ ...(history.state || {}), overlay: name }, "", location.hash); }
function overlayClosed(name) { if (history.state?.overlay === name) { skipPop++; history.back(); } }

/* Top bar: shows the screen name once the big page title scrolls away,
   and a hairline edge only when content is underneath it. */
let titleObserver = null;
function watchTitle() {
  titleObserver?.disconnect();
  document.documentElement.classList.remove("title-away");
  const h = $("tab-" + currentTab)?.querySelector(".page-head h2, .coach-title");
  if (!h || !("IntersectionObserver" in window)) return;
  const top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar-h")) || 56;
  titleObserver = new IntersectionObserver(([en]) => {
    document.documentElement.classList.toggle("title-away", !en.isIntersecting && en.boundingClientRect.top < top + 4);
  }, { rootMargin: `-${Math.round(top)}px 0px 0px 0px`, threshold: 0 });
  titleObserver.observe(h);
}
function updateBar() { document.documentElement.classList.toggle("scrolled", window.scrollY > 2); }

function buildNav() {
  const btn = (t) => `<button data-tab="${t.id}">${icon(t.id)}<span>${t.label}</span></button>`;
  $("top-nav").innerHTML = TABS.map(btn).join("");
  $("bottom-nav").innerHTML = TABS.map(btn).join("");
  $("settings-btn").innerHTML = icon("settings") + `<span class="rail-label">Settings</span>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tab]");
    if (!b) return;
    const inNav = e.target.closest(".app-header,.bottom-nav");
    // Tapping the screen you're already on scrolls it to the top, like a phone app.
    if (inNav && b.dataset.tab === currentTab) { window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" }); return; }
    showTab(b.dataset.tab);
    if (inNav) $("main").focus({ preventScroll: true });
  });
  addEventListener("scroll", updateBar, { passive: true });
}

/* Match the phone's status bar to the theme in use. */
function syncThemeColour() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--bar-bg").trim() || "#ffffff";
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.remove());
  const m = document.createElement("meta"); m.name = "theme-color"; m.content = bg; document.head.appendChild(m);
}

let learnShownAt = Date.now();
function start() {
  load();
  migrateV7();
  adaptRecover();
  applyTheme();
  syncThemeColour();
  takeSnapshot("daily");
  requestPersistence();
  $("board-name").textContent = "Edexcel IAL " + subjectList().replace(" and ", " & ");
  buildNav();
  initSegs();
  initTooltips();
  watchMath(); initAnswerChecks(); initMarking(); initLostMarks(); attachVariants(); initAttempts(); initMistakes(); initPlanner(); initHygiene(); initTutorModes(); initDash();
  initCoach(); initHome(); initChecklist(); initLearn(); initQuiz(); initPapers(); initTechnique(); initInsights(); initPlan(); initSettings(); initHabit(); initSetup(); initWeek(); initLadder(); initToday(); initFocus(); initTalk(); initReview(); initMock(); initRealPapers(); initArabic();
  renderLessonSelect(); renderLesson(); renderPaperForm(); renderUnitPicker();
  const asked = location.hash.slice(1);
  const wantFeed = asked === "feed";
  // Returning to a subject you were working in skips the overview.
  const first = $("tab-" + asked) ? asked : wantFeed ? "learn" : rootTab();
  setScope(state.focus);
  $("subject-switch").addEventListener("click", openSwitchMenu);
  document.querySelector(".bar-id img")?.addEventListener("click", () => showTab("home"));
  initHistory(first);
  showTab(first, { fromHistory: true });
  document.querySelectorAll(".swipe-icon").forEach(s => s.innerHTML = icon("swipe", 22));
  document.addEventListener("click", (e) => { if (e.target.closest("[data-feed-open]")) openFeed(); });
  if (wantFeed) openFeed();
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", syncThemeColour);
  document.documentElement.classList.add("ready");
  if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) document.documentElement.classList.add("standalone");
  addEventListener("pagehide", adaptCheckpoint);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") adaptCheckpoint(); });
}
function boot() {
  try { start(); initSync(); }
  catch (err) {
    console.error(err);
    document.body.insertAdjacentHTML("afterbegin", `<div class="fatal" role="alert"><strong>The app couldn't start.</strong> Your data is still saved on this phone.
      Try closing and reopening it. If this keeps happening, open Settings and download a backup.</div>`);
  }
}
// With sync on, changes from your other device are brought in first (a few seconds at most).
if (syncOn() && navigator.onLine !== false) syncBeforeStart().catch(() => {}).finally(boot);
else boot();

// Offline support: only on https or localhost.
// Updates: the new version's files are fetched fresh (never from the browser's
// HTTP cache) and it takes over straight away. The page then reloads itself,
// unless the student is in the middle of something, when a banner asks first.
function busyWithWork() {
  if (typeof quiz !== "undefined" && quiz && quiz.i < quiz.items.length) return true;
  // A mock counts only while you're on its screen: one left unfinished mustn't hold back updates for ever.
  if (state.mock && state.mock.phase !== "ready" && currentTab === "practice" && document.visibilityState === "visible") return true;
  if (typeof arStageOpen === "function" && arStageOpen()) return true;   // a mock in progress waits for the Reload button
  return [...document.querySelectorAll("main textarea, main input:not([type]), main input[type=text]")].some(el => el.value.trim());
}
function updateBanner() {
  if ($("update-banner")) return;
  // Never wait more than one app switch: the next time the app is hidden, reload quietly.
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") { sessionStorage.setItem("astar-updated", "1"); location.reload(); } }, { once: true });
  document.body.insertAdjacentHTML("beforeend", `<div id="update-banner" class="update-banner" role="status">
    <span><strong>A new version is ready.</strong> Reload when you've finished this.</span>
    <button class="btn primary" type="button" id="update-reload">Reload</button></div>`);
  $("update-reload").addEventListener("click", () => { sessionStorage.setItem("astar-updated", "1"); location.reload(); });
}
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloading) return;   // first install: nothing to swap
    if (busyWithWork()) { updateBanner(); return; }
    reloading = true; sessionStorage.setItem("astar-updated", "1"); location.reload();
  });
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(reg => {
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
  }).catch(() => {});
}
if (sessionStorage.getItem("astar-updated")) {
  sessionStorage.removeItem("astar-updated");
  setTimeout(() => toast(`Updated to version ${typeof APP_VERSION !== "undefined" ? APP_VERSION : "new"}. Your progress is unchanged.`), 600);
}

// No zooming, like a native app (Sam's choice): text is sized to read without it.
// iOS Safari ignores user-scalable=no, so pinch and double-tap gestures are stopped here too.
document.addEventListener("gesturestart", (e) => e.preventDefault());
document.addEventListener("touchmove", (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
// Double-tap zoom is already off: the page uses touch-action: manipulation.
