/* =======================================================================
   MAIN: navigation and start-up.
   ======================================================================= */
const TABS = [
  { id: "coach", label: "Coach" },
  { id: "learn", label: "Learn" },
  { id: "practice", label: "Practice" },
  { id: "insights", label: "Insights" },
  { id: "plan", label: "Plan" }
];
const RENDER = { coach: renderCoach, insights: renderInsights, plan: renderPlan, settings: renderSettings };
let currentTab = null;

function showTab(id) {
  if (!$("tab-" + id)) id = "coach";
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
  const changed = currentTab !== id;
  currentTab = id;
  if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
  if (changed) { window.scrollTo(0, 0); $("tab-" + id).classList.remove("enter"); void $("tab-" + id).offsetWidth; $("tab-" + id).classList.add("enter"); }
}

function buildNav() {
  const btn = (t) => `<button data-tab="${t.id}">${icon(t.id)}<span>${t.label}</span></button>`;
  $("top-nav").innerHTML = TABS.map(btn).join("");
  $("bottom-nav").innerHTML = TABS.map(btn).join("");
  $("settings-btn").innerHTML = icon("settings");
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tab]");
    if (b) { showTab(b.dataset.tab); if (e.target.closest(".app-header,.bottom-nav")) $("main").focus({ preventScroll: true }); }
  });
}

let learnShownAt = Date.now();
function start() {
  load();
  adaptRecover();
  applyTheme();
  takeSnapshot("daily");
  requestPersistence();
  $("board-name").textContent = "Edexcel IAL Biology & Chemistry";
  buildNav();
  initSegs();
  initTooltips();
  initCoach(); initChecklist(); initLearn(); initQuiz(); initPapers(); initInsights(); initPlan(); initSettings();
  renderLessonSelect(); renderLesson(); renderPaperForm(); renderUnitPicker();
  showTab(location.hash.slice(1) || "coach");
  document.querySelectorAll(".swipe-icon").forEach(s => s.innerHTML = icon("swipe", 22));
  document.addEventListener("click", (e) => { if (e.target.closest("[data-feed-open]")) openFeed(); });
  document.documentElement.classList.add("ready");
  addEventListener("pagehide", adaptCheckpoint);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") adaptCheckpoint(); });
}

try { start(); }
catch (err) {
  console.error(err);
  document.body.insertAdjacentHTML("afterbegin", `<div class="fatal" role="alert"><strong>The app couldn't start.</strong> Your data is still saved on this phone.
    Try closing and reopening it. If this keeps happening, open Settings and download a backup.</div>`);
}

// Offline support: only on https or localhost.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").then(reg => {
    reg.addEventListener("updatefound", () => {
      const w = reg.installing;
      w?.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) toast("An update is ready. It applies next time you open the app."); });
    });
  }).catch(() => {});
}
