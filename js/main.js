/* =======================================================================
   MAIN: icons, tabs, settings, theme, backup, and start-up.
   ======================================================================= */

// Small line icons (24x24), drawn as SVG paths so they work offline.
const svgIcon = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  today: svgIcon('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
  learn: svgIcon('<path d="M2 5c3-1 6-1 10 1 4-2 7-2 10-1v14c-3-1-6-1-10 1-4-2-7-2-10-1z"/><path d="M12 6v14"/>'),
  quiz: svgIcon('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
  progress: svgIcon('<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>'),
  checklist: svgIcon('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>'),
  papers: svgIcon('<path d="M14 2H6v20h12V6z"/><path d="M14 2v4h4"/><path d="M9 13h6M9 17h6"/>'),
  plan: svgIcon('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  settings: svgIcon('<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12a7 7 0 0 0 .1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>'),
  more: svgIcon('<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'),
  flame: '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="currentColor" d="M12 2s1 3-1 6-4 4-4 8a5 5 0 0 0 10 0c0-2-1-3-1-3s0 2-2 2c0 0 2-3 0-7 0 0 0 3-2 3 0 0 3-4 0-9z"/></svg>'
};

const TABS = [
  { id: "today", label: "Today", main: true },
  { id: "learn", label: "Learn", main: true },
  { id: "quiz", label: "Quiz", main: true },
  { id: "progress", label: "Progress", main: true },
  { id: "checklist", label: "Checklist" },
  { id: "papers", label: "Past papers" },
  { id: "plan", label: "Plan" },
  { id: "settings", label: "Settings" }
];

function showTab(id) {
  TABS.forEach(t => $("tab-" + t.id).classList.toggle("hidden", t.id !== id));
  document.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("active", b.dataset.tab === id));
  const isMore = !TABS.find(t => t.id === id).main;
  $("more-btn").classList.toggle("active", isMore);
  $("more-sheet").classList.add("hidden");
  // Redraw tabs whose numbers may have changed.
  if (id === "today") renderToday();
  if (id === "progress") renderDashboard();
  if (id === "checklist") renderChecklist();
  if (id === "plan") renderPlan();
  window.scrollTo(0, 0);
}

function buildNav() {
  // Top tabs (computer) and bottom tab bar (phone) are made from the same list.
  $("top-nav").innerHTML = TABS.map(t => `<button data-tab="${t.id}">${ICONS[t.id]}<span>${t.label}</span></button>`).join("");
  $("bottom-nav").innerHTML = TABS.filter(t => t.main).map(t => `<button data-tab="${t.id}">${ICONS[t.id]}<span>${t.label}</span></button>`).join("") +
    `<button id="more-btn">${ICONS.more}<span>More</span></button>`;
  $("more-sheet").innerHTML = TABS.filter(t => !t.main).map(t => `<button data-tab="${t.id}">${ICONS[t.id]}<span>${t.label}</span></button>`).join("");
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tab]");
    if (b) return showTab(b.dataset.tab);
    if (e.target.closest("#more-btn")) return $("more-sheet").classList.toggle("hidden");
    if (!e.target.closest("#more-sheet")) $("more-sheet").classList.add("hidden");
  });
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme === "auto" ? "" : state.theme;
  if (state.theme === "auto") delete document.documentElement.dataset.theme;
}

function initSettings() {
  $("goal-daily").value = state.goals.daily;
  $("goal-papers").value = state.goals.weeklyPapers;
  $("theme-select").value = state.theme;
  $("goal-daily").addEventListener("change", (e) => { state.goals.daily = Math.max(1, Number(e.target.value) || 10); save(); });
  $("goal-papers").addEventListener("change", (e) => { state.goals.weeklyPapers = Math.max(0, Number(e.target.value) || 0); save(); });
  $("theme-select").addEventListener("change", (e) => { state.theme = e.target.value; save(); applyTheme(); });
  $("export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `astar-planner-backup-${todayStr()}.json`;
    a.click();
  });
  $("import").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try { state = Object.assign(state, JSON.parse(await file.text())); save(); location.reload(); }
    catch { alert("That file isn't a valid backup."); }
  });
  $("reset").addEventListener("click", () => {
    if (!confirm("Delete all ratings, answers, papers, streaks and your plan?")) return;
    localStorage.removeItem(STORAGE_KEY); location.reload();
  });
}

/* ---------- Start-up ---------- */
load();
applyTheme();
$("board-name").textContent = board().name;
buildNav();
initTooltips();
initChecklist();
initLearn();
initQuiz();
initToday();
initDashboard();
initPapers();
initPlan();
initSettings();
renderLessonSelect();
renderLesson();
renderPaperForm();
renderPaperLog();
renderUnitPicker();
showTab("today");

// Service worker: makes the app installable and work offline (only on https).
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js");
}
