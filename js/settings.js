/* =======================================================================
   SETTINGS: goals, theme, backup and restore, snapshots, privacy.
   ======================================================================= */
const APP_VERSION = "7.0.0";

function hasProgress() {
  return Object.keys(state.history).length + state.papers.length + Object.keys(state.ratings).length > 0;
}
function backupNotice() {
  if (!hasProgress()) return "";
  const days = state.lastBackup ? daysBetween(state.lastBackup, todayStr()) : null;
  if (days !== null && days < 14) return "";
  const sc = typeof syncConfig === "function" ? syncConfig() : {};
  if (sc.token && sc.last && Date.now() - sc.last < 14 * 86400000) return "";   // synced copies count as a backup
  return `<div class="card notice compact"><span class="notice-icon">${icon("shield", 20)}</span><div class="grow-1"><strong>${days === null ? "You haven't made a backup yet" : `Last backup ${days} days ago`}</strong>
    <p class="muted">Your progress lives only on this phone. A backup file keeps it safe if the phone is lost or reset.</p></div>
    <button class="btn" data-backup="1">Download backup</button></div>`;
}

function downloadBackup() {
  state.lastBackup = todayStr(); save();
  const blob = new Blob([JSON.stringify({ app: "astar-coach", version: APP_VERSION, exported: new Date().toISOString(), studyLog: logReadable(), data: state }, null, 1)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `astar-coach-backup-${todayStr()}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast("Backup downloaded. Keep it somewhere safe, like Google Drive.");
}

// Accept v3 backups ({ app, data }) and older plain-state backups.
function parseBackup(text) {
  let raw;
  try { raw = JSON.parse(text); } catch { throw new Error("That file isn't a backup (it couldn't be read)."); }
  const data = raw && raw.app === "astar-coach" ? raw.data : raw;
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("That file isn't a backup from this app.");
  const known = ["ratings", "history", "papers", "activity", "srs", "scores", "plan"];
  if (!known.some(k => k in data)) throw new Error("That file doesn't contain any progress from this app.");
  if (data.papers && !Array.isArray(data.papers)) throw new Error("The papers in that backup are damaged.");
  return data;
}
function backupSummary(d) {
  const answers = Object.values(d.history || {}).reduce((s, h) => s + (h?.length || 0), 0) || Object.keys(d.scores || {}).length;
  const days = Object.keys(d.activity || {}).length;
  return `${plural(answers, "marked answer")}, ${plural((d.papers || []).length, "paper")}, ${plural(Object.keys(d.ratings || {}).length, "rated point")}, ${plural(days, "active day")}`;
}

let pendingImport = null;
function renderSettings() {
  const snaps = snapshots();
  $("settings").innerHTML = `
    <div class="card"><h3>Exam board and specification</h3>
      <p class="board-name"><span class="eyebrow">Exam board</span><strong>${escapeHtml(board().name)}</strong></p>
      <p class="muted">${Object.values(board().subjects).map(s => `${escapeHtml(s.name)} (${escapeHtml(s.code || "")}): <a href="${s.specUrl}" target="_blank" rel="noopener">official specification</a>`).join(" · ")}</p>
      <p class="muted">Only Pearson Edexcel IAL is covered at the moment. The topic list was checked against the specification; lesson notes paraphrase it, so use the official document for exact wording. Other boards (AQA, OCR, CIE) have different content and are not supported yet.</p></div>
    ${mathsUnitsCard()}
    ${furtherCard()}
    ${planCard()}
    <div class="card"><h3>Goals</h3>
      <div class="row">
        <div><label for="goal-daily">Questions per day</label><input type="number" inputmode="numeric" id="goal-daily" min="1" max="200" class="num" value="${state.goals.daily}"></div>
        <div><label for="goal-minutes">Study minutes per day</label><input type="number" inputmode="numeric" id="goal-minutes" min="15" max="600" step="15" class="num" value="${state.goals.minutes || 120}"></div>
        <div><label for="goal-papers">Past papers per week</label><input type="number" inputmode="numeric" id="goal-papers" min="0" max="20" class="num" value="${state.goals.weeklyPapers}"></div>
      </div>
      <div class="row">
        <div><label for="goal-days">Study days a week</label><input type="number" inputmode="numeric" id="goal-days" min="1" max="7" class="num" value="${weekDays()}"></div>
        <div><label for="goal-size">Usual size of day</label><select id="goal-size">${[[1, "5 minutes"], [2, "20 minutes"], [3, "Full lesson"]].map(([v, l]) => `<option value="${v}" ${usualSize() === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
      </div></div>
    <div class="card"><h3>Reminders</h3>
      <p class="muted">A web app can't reliably wake your phone, so reminders go in your calendar instead. This file adds a daily revision reminder at the time you choose${upcomingExams().length ? ", plus each exam date with an alert a week before" : ""}. Open it on your phone to add it.</p>
      <div class="row"><div><label for="remind-time">Daily reminder time</label><input type="time" id="remind-time" value="${escapeHtml(state.reminder?.time || "18:00")}"></div>
        <button class="btn" id="remind-dl">Add reminders to calendar</button></div>
      <p class="muted small" id="remind-late" ${lateReminder(state.reminder?.time) ? "" : "hidden"}>That's late. A reminder after 9:30 pm tends to push study into sleep time; early evening works better.</p>
      <p class="muted small">One reminder a day, at most. The app never sends notifications on its own and never nags after a missed day.</p></div>
    <div class="card"><h3>Appearance</h3>
      <div class="seg theme-seg" role="radiogroup" aria-label="Theme">${[["auto", "Match phone"], ["light", "Light"], ["dark", "Dark"]].map(([v, l]) =>
        `<button role="radio" data-theme-choice="${v}" aria-checked="${state.theme === v}">${l}</button>`).join("")}</div></div>
    ${syncCard()}
    ${dataCard()}
    <div class="card"><h3>Backup and restore</h3>
      <p class="muted">${syncOn() ? "Your progress is stored on this device and synced to your GitHub account." : "Everything is stored on this device only."} ${state.lastBackup ? `Last backup: ${niceDate(state.lastBackup)}.` : "No backup yet."}</p>
      <div class="row">
        <button class="btn primary" data-backup="1">Download backup</button>
        <label class="btn" for="import">Restore from file</label><input type="file" id="import" accept=".json,application/json" class="sr-only">
      </div>
      <div id="import-preview"></div>
      <h4>Automatic snapshots</h4>
      <p class="muted">The app keeps a copy of your data each day (last 5), and before every restore. Use these to undo a mistake.</p>
      ${snaps.length ? `<ul class="list">${snaps.map((s, i) => {
        let d = {}; try { d = JSON.parse(s.data); } catch {}
        return `<li><span>${niceDate(s.date)} <span class="muted">${new Date(s.time).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })} · ${escapeHtml(s.reason)}<br>${backupSummary(d)}</span></span><button class="chip-btn" data-snap="${i}">Restore</button></li>`;
      }).join("")}</ul>` : '<p class="muted">The first snapshot is taken today.</p>'}
    </div>
    ${aiSettingsCard()}
    <div class="card"><h3>Privacy</h3>
      <p>${icon("shield", 18)} No account, no tracking, no adverts. Your answers, marks and results never leave this phone unless you download a backup yourself or turn on sync, which keeps a copy in a private Gist on your own GitHub account. The app only goes online to update itself, when you open a Pearson link, to sync (only if you turn it on), and, only if you turn on the AI tutor, to send the question you're working on and your answer to Anthropic.</p></div>
    <div class="card"><h3>About</h3>
      <p class="muted">A* Coach ${APP_VERSION} · Pearson Edexcel IAL ${escapeHtml(Object.values(board().subjects).map(s => `${s.name} (${s.code})`).join(", "))}. Notes and questions are written for revision and paraphrase the specification; always check the official documents. Not affiliated with Pearson.</p>
      <button class="btn danger" id="reset">Clear all my data</button></div>`;
}

// The plan Today's list follows, and how to change it.
function planCard() {
  const f = focusPlan();
  if (!f) return `<div class="card"><h3>Your plan</h3><p class="muted">No plan yet. Pick your subjects, units and exam dates, and Today's list follows them.</p><button class="btn primary" data-setup-open="1">Make my plan</button></div>`;
  return `<div class="card"><h3>Your plan</h3>
    <p><strong>${escapeHtml(focusName())}${f.mine ? "" : " first"}</strong>${f.units ? `: ${f.units.join(", ")}` : ""}. Lessons finished by ${niceDate(f.target)} ${f.target.slice(0, 4)}. ${focusPace().text}</p>
    <label class="check-row"><input type="checkbox" id="focus-on" ${f.off ? "" : "checked"}> Today's list shows only ${escapeHtml(focusName())} until ${niceDate(f.until)}.</label>
    <div class="row"><button class="btn" data-focus="pace">Change the pace</button><button class="btn ghost" data-setup-open="1">Change subjects, units or dates</button>${f.mine && placeCanGoOn() ? `<button class="btn ghost" data-place="start">Placement check</button>` : ""}</div></div>`;
}

// Which two applied units the student sits for Mathematics. Lessons, quizzes, the plan and predictions follow this.
const unitShort = (code) => BOARDS[state.board].subjects.maths.units.find(u => u.code === code)?.title.split(":")[0] || code;
function mathsUnitsCard() {
  if (!BOARDS[state.board].subjects.maths) return "";
  const cur = [...(state.mathsOptions || DEFAULT_MATHS_OPTIONS)].sort().join();
  return `<div class="card"><h3>Maths: your applied units</h3>
    <p class="muted">For the International A Level you sit P1 to P4 and two applied units. Pick yours: lessons, quizzes, the plan and your predicted grade then use only these. Progress in the others is kept, in case you change.</p>
    <div class="seg pairs" role="radiogroup" aria-label="Applied units">${MATHS_PAIRS.map(p =>
      `<button role="radio" data-maths-pair="${p.join()}" aria-checked="${[...p].sort().join() === cur}">${p.map(unitShort).join(" + ")}</button>`).join("")}</div></div>`;
}

// Further Mathematics: off unless the student takes it. FP1 is always in; they tick FP2 and/or FP3 and the applied units.
function furtherCard() {
  const fm = BOARDS[state.board].subjects.further;
  if (!fm) return "";
  const on = Array.isArray(state.furtherOptions), chosen = furtherUnits() || [];
  const pure = chosen.filter(c => FURTHER_PURE.includes(c)), applied = chosen.filter(c => !FURTHER_PURE.includes(c));
  const max = furtherMaxApplied(chosen), full = applied.length >= max;
  const maths = state.mathsOptions || DEFAULT_MATHS_OPTIONS;
  const box = (c, t, disabled, note) => `<label class="check fm-unit${disabled && !chosen.includes(c) ? " is-used" : ""}"><input type="checkbox" data-further-unit="${c}"${chosen.includes(c) ? " checked" : ""}${disabled ? " disabled" : ""}>
      <span>${escapeHtml(t)}${note ? ` <span class="muted">· ${note}</span>` : ""}</span></label>`;
  const pureRows = FURTHER_PURE.map(c => fm.units.find(u => u.code === c)).filter(Boolean).map(u => {
    const ticked = pure.includes(u.code), last = ticked && pure.length === 1, noRoom = !ticked && applied.length > max - 1;
    return box(u.code, u.title, last || noRoom, last ? "you need FP2 or FP3" : noRoom ? "untick an applied unit first" : "");
  }).join("");
  const appliedRows = appliedCodes().map(c => {
    const t = BOARDS[state.board].subjects.maths.units.find(u => u.code === c).title, used = maths.includes(c), ticked = chosen.includes(c);
    return box(c, t, used || (full && !ticked), used ? "used for Maths" : "");
  }).join("");
  return `<div class="card"><h3>Further Maths</h3>
    <label class="check"><input type="checkbox" id="further-on"${on ? " checked" : ""}><span>I take Further Mathematics (${escapeHtml(fm.code)})</span></label>
    ${on ? `<p class="muted">FP1 is always included. Further Maths is six units, so tick FP2, FP3 or both, then the applied units you sit for it (up to ${max} now). A unit can count for Maths or Further Maths, not both, so the ones Maths uses are greyed out.</p>
    <p class="fm-group">Further Pure</p><div class="fm-units">${pureRows}</div>
    <p class="fm-group">Applied units</p><div class="fm-units">${appliedRows}</div>
    ${full ? `<p class="muted small">That makes six units. Untick one to choose a different unit.</p>` : ""}
    ${fm.comingSoon?.length ? `<p class="muted small">Coming next: ${escapeHtml(fm.comingSoon.map(t => t.split(":")[0]).join(", "))}. If you sit one of those, your predicted grade is based on the units that are here until it's added.</p>` : ""}`
    : `<p class="muted">Adds Further Maths as its own subject, with FP1, FP2, FP3 and the applied units you choose. Progress you make in an applied unit is kept wherever it's counted.</p>`}</div>`;
}
// After the units change: drop anything that no longer exists and refresh what's on screen.
function unitsChanged() {
  if (state.lesson && !pointInfo(state.lesson)) state.lesson = null;
  if (state.focus && !board().subjects[state.focus]) state.focus = null;
  if (!board().subjects[state.subject]) state.subject = Object.keys(board().subjects)[0];
  adaptCache = null; save();
  setScope(state.focus); renderSettings();
}

function applyTheme() {
  if (state.theme === "auto") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = state.theme;
  if (typeof syncThemeColour === "function") syncThemeColour();
}

function restoreData(data, reason) {
  takeSnapshot("before " + reason, true);
  const log = logJoin(state.events, data.events), tries = state.tries;
  state = migrate(data); attachVariants();
  state.events = log;
  state.tries = Object.assign({}, tries, state.tries); trimTries(state);
  syncNewEpoch();   // this copy replaces the one on your other devices
  save();
  toast("Restored. Reloading…");
  setTimeout(() => location.reload(), 700);
}

function initSettings() {
  const root = $("settings");
  document.addEventListener("click", (e) => { if (e.target.closest("[data-backup]")) downloadBackup(); });
  root.addEventListener("change", async (e) => {
    const t = e.target;
    if (t.id === "further-on") {
      state.furtherOptions = t.checked ? FURTHER_PURE.slice() : null;
      unitsChanged();
      toast(t.checked ? "Further Maths added with FP2 and FP3. Tick the applied units you sit for it." : "Further Maths hidden. Your progress in it is kept.");
      if (t.checked) $("further-on")?.focus();
    }
    if (t.dataset.furtherUnit) {
      const c = t.dataset.furtherUnit, cur = furtherUnits() || [];
      state.furtherOptions = t.checked ? [...cur, c] : cur.filter(x => x !== c);
      state.furtherOptions = furtherUnits();
      unitsChanged();
      document.querySelector(`[data-further-unit="${c}"]`)?.focus();
    }
    if (t.id === "goal-daily") { state.goals.daily = clamp(Math.round(Number(t.value)) || 10, 1, 200); t.value = state.goals.daily; save(); toast("Goal saved."); }
    if (t.id === "remind-time" && /^\d\d:\d\d$/.test(t.value)) { state.reminder = { time: t.value }; save(); $("remind-late").hidden = !lateReminder(t.value); }
    if (t.id === "goal-minutes") { state.goals.minutes = clamp(Math.round(Number(t.value)) || 120, 15, 600); t.value = state.goals.minutes; save(); toast(`Saved. Up to ${reviewBudget()} reviews a day; the rest of the time is new learning and exam practice.`); }
    if (t.id === "goal-days") { state.goals.days = clamp(Math.round(Number(t.value)) || 5, 1, 7); save(); toast(`${plural(weekDays(), "study day")} a week.`); }
    if (t.id === "goal-size") { state.goals.size = Number(t.value); save(); toast("Saved."); }
    if (t.id === "focus-on") { focusPlan().off = !t.checked; save(); toast(t.checked ? "Your plan is on." : "Showing every subject on Today's list."); }
    if (t.id === "goal-papers") { state.goals.weeklyPapers = clamp(Math.round(Number(t.value)) || 0, 0, 20); t.value = state.goals.weeklyPapers; save(); toast("Goal saved."); }
    if (t.id === "import") {
      const file = t.files[0]; t.value = "";
      if (!file) return;
      try {
        pendingImport = parseBackup(await file.text());
        $("import-preview").innerHTML = `<div class="box tip" role="alert"><strong>Restore this backup?</strong>
          <p>It contains ${backupSummary(pendingImport)}. It will replace what's on this phone now (${backupSummary(state)}). A snapshot of your current data is kept first, so you can undo.</p>
          <div class="row"><button class="btn primary" id="import-yes">Restore</button><button class="btn" id="import-no">Cancel</button></div></div>`;
        $("import-yes").focus();
      } catch (err) { pendingImport = null; $("import-preview").innerHTML = `<p class="form-error" role="alert">${escapeHtml(err.message)}</p>`; }
    }
  });
  initAiSettings(root);
  initSyncSettings(root);
  root.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.mathsPair) {
      state.mathsOptions = t.dataset.mathsPair.split(",");
      const before = state.furtherOptions || [];
      if (Array.isArray(state.furtherOptions)) state.furtherOptions = furtherUnits();
      const moved = before.filter(c => !state.furtherOptions.includes(c));
      unitsChanged();
      toast(`Maths now uses P1 to P4 with ${state.mathsOptions.map(unitShort).join(" and ")}.` +
        (moved.length ? ` ${moved.map(unitShort).join(" and ")} moved from Further Maths.` : ""));
    }
    if (t.dataset.themeChoice) { state.theme = t.dataset.themeChoice; save(); applyTheme(); renderSettings(); }
    if (t.id === "remind-dl") { downloadReminders({ time: $("remind-time").value || "18:00" }); toast("Calendar file downloaded. Open it to add the reminders."); }
    if (t.id === "import-yes" && pendingImport) restoreData(pendingImport, "restore");
    if (t.id === "import-no") { pendingImport = null; $("import-preview").innerHTML = ""; }
    if (t.dataset.snap !== undefined) {
      const s = snapshots()[Number(t.dataset.snap)];
      if (s && confirm(`Go back to your data from ${niceDate(s.date)}? Your current data is kept as a snapshot first.`)) restoreData(JSON.parse(s.data), "snapshot restore");
    }
    if (t.id === "reset") {
      if (!confirm("Delete all your answers, papers, results and plan from this phone? A snapshot is kept so you can undo from this page.")) return;
      takeSnapshot("before clearing", true);
      state = freshState(); syncNewEpoch(); save(); location.reload();
    }
  });
}
