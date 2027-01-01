/* =======================================================================
   PAST PAPERS: sit a real Pearson paper against the clock.

   Pick a unit and a session, open the real question paper on Pearson's site
   (js/real-papers.js holds links only), start the clock for that paper's own
   time limit, then open Pearson's mark scheme and log the mark. The mark goes
   through the usual "Log a past paper" form, so it feeds the predicted grade.

   The paper being sat lives in state.paperSit and stays on this device. The
   clock runs on real time, so it carries on while you're reading the PDF.

   Also here: printing an app mock (question paper or mark scheme), which the
   browser can save as a PDF.
   ======================================================================= */

const PAPER_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const PAPER_VERSIONS = { "01": "", "01A": "version A", "01R": "version R", UNUSED: "unused paper" };
const paperUrl = (p) => /^https:/.test(p) ? p : REAL_PAPERS_BASE + p;
const paperKeyOf = (r) => r[0] + "/" + r[1];
const paperFind = (unit, key) => (REAL_PAPERS[unit] || []).find(r => paperKeyOf(r) === key) || null;
function paperSessionName(r) {
  const [y, m] = r[0].split("-"), v = PAPER_VERSIONS[r[1]];
  return `${PAPER_MONTHS[Number(m) - 1]} ${y}${v ? ` (${v})` : ""}`;
}
const realPaperUnits = () => allUnits().filter(u => REAL_PAPERS[u.code] && mockSpec(u.code) && unitInScope(u.code));
// Papers of this unit and session already in the log.
function paperLogged(unit, r) {
  const name = paperSessionName(r).toLowerCase(), short = name.replace(/^([a-z]{3})[a-z]*/, "$1");
  return state.papers.filter(p => p.unit === unit && !p.mock && [name, short].includes(String(p.session).trim().toLowerCase())).pop() || null;
}

let paperView = { unit: null, open: null, extra: false, confirm: false };
let paperTicker = null;

/* ---------- The clock ---------- */
const paperLeft = (ps) => ps.pausedLeft !== null ? ps.pausedLeft : ps.endsAt - Date.now();
function paperOnScreen() {
  const pane = document.querySelector('#tab-practice [data-pane="real"]');
  return typeof currentTab !== "undefined" && currentTab === "practice" && !!pane && !pane.classList.contains("hidden");
}
function startPaper(unit, key, extra) {
  const r = paperFind(unit, key), spec = mockSpec(unit);
  if (!r || !spec) return false;
  const minutes = Math.round(spec.min * (extra ? MOCK.extraTime : 1));
  state.paperSit = { unit, key, minutes, marks: spec.marks, extra: !!extra, phase: "sit", startedAt: Date.now(), endsAt: Date.now() + minutes * 60000, pausedLeft: null, warned: [], timeUp: false };
  save(); paperTick(); return true;
}
function pausePaper(on) {
  const ps = state.paperSit;
  if (!ps || ps.phase !== "sit") return;
  if (on && ps.pausedLeft === null) ps.pausedLeft = Math.max(0, ps.endsAt - Date.now());
  else if (!on && ps.pausedLeft !== null) { ps.endsAt = Date.now() + ps.pausedLeft; ps.pausedLeft = null; }
  save(); paperTick();
}
function finishPaper(timeUp = false) {
  const ps = state.paperSit;
  if (!ps || ps.phase !== "sit") return;
  ps.usedMs = Math.max(0, ps.minutes * 60000 - Math.max(0, paperLeft(ps)));
  ps.phase = "mark"; ps.timeUp = timeUp; ps.pausedLeft = null;
  paperView.confirm = false;
  save(); paperTick();
}
function paperTick() {
  const ps = state.paperSit, need = !!ps && ps.phase === "sit";
  if (need && !paperTicker) paperTicker = setInterval(paperTick, 1000);
  if (!need && paperTicker) { clearInterval(paperTicker); paperTicker = null; }
  if (need && ps.pausedLeft === null) {
    const left = paperLeft(ps);
    if (left <= 0) {
      finishPaper(true);
      toast(`Time's up on ${ps.unit}. Pens down, then mark it.`);
      if (paperOnScreen()) renderRealPapers();
      return;
    }
    for (const w of MOCK.warnAt) if (left <= w * 60000 && !ps.warned.includes(w)) {
      ps.warned.push(w); save();
      if (left > (w - 1) * 60000) toast(w === 1 ? "1 minute left." : `${w} minutes left.`);
    }
  }
  paperChrome();
}
function paperChrome() {
  if (!$("main")) return;   // outside the app shell (the tests page)
  const ps = state.paperSit;
  let pill = $("paper-pill");
  // One pill at a time: an app mock in progress has its own. Not over the form while you log this paper's mark.
  const logging = ps?.phase === "mark" && currentTab === "practice" && !document.querySelector('#tab-practice [data-pane="papers"]').classList.contains("hidden");
  const show = !!ps && !paperOnScreen() && !logging && !$("mock-pill");
  if (!show) pill?.remove();
  else {
    if (!pill) {
      document.body.insertAdjacentHTML("beforeend", `<button id="paper-pill" class="mock-pill" type="button"></button>`);
      pill = $("paper-pill"); pill.addEventListener("click", openRealPapers);
    }
    const html = ps.phase === "sit"
      ? `${icon("timer", 18)}<span><strong>${escapeHtml(ps.unit)}</strong> <span class="mock-pill-time" data-paper-clock></span></span><span class="mock-pill-go">Back to paper</span>`
      : `${icon("check", 18)}<span><strong>${escapeHtml(ps.unit)}</strong> ready to mark</span><span class="mock-pill-go">Mark it</span>`;
    if (pill.dataset.html !== html) { pill.innerHTML = html; pill.dataset.html = html; }
  }
  if (ps?.phase !== "sit") return;
  const paused = ps.pausedLeft !== null, left = paperLeft(ps), txt = paused ? "Paused" : fmtClock(left);
  document.querySelectorAll("[data-paper-clock]").forEach(el => {
    if (el.textContent !== txt) el.textContent = txt;
    el.classList.toggle("low", !paused && left <= 5 * 60000);
    el.classList.toggle("paused", paused);
  });
}
function openRealPapers() {
  showTab("practice"); showView($("tab-practice"), "real");
  window.scrollTo(0, 0);
}

/* ---------- Screens ---------- */
const extLink = (path, label, cls = "btn") => `<a class="${cls}" href="${escapeHtml(paperUrl(path))}" target="_blank" rel="noopener">${label}</a>`;
function markSchemeLink(r, cls) {
  if (!r[3]) return `<span class="muted">Pearson hasn't opened this mark scheme yet. Ask your teacher for it.</span>`;
  return extLink(r[3], /physicsandmathstutor/.test(r[3]) ? "Mark scheme (Physics &amp; Maths Tutor)" : "Mark scheme", cls);
}
function renderRealPapers() {
  const root = $("real-papers");
  if (!root) return;
  const ps = state.paperSit, r = ps && paperFind(ps.unit, ps.key);
  root.innerHTML = ps && r ? (ps.phase === "sit" ? paperSitHtml(ps, r) : paperMarkHtml(ps, r)) : paperPickHtml();
  paperTick();
}
function paperPickHtml() {
  const units = realPaperUnits();
  if (!units.length) {
    const subs = Object.values(board().subjects).filter(s => s.units.some(u => unitInScope(u.code)));
    return `<div class="card"><h3>Real past papers</h3><p>Timed real papers are set up for Biology and Chemistry so far. For this subject, open Pearson's own list:</p>
      <div class="row">${subs.map(s => `<a class="btn" href="${escapeHtml(s.papersUrl)}" target="_blank" rel="noopener">${escapeHtml(s.name)} papers</a>`).join("")}</div></div>`;
  }
  if (!units.some(u => u.code === paperView.unit)) {
    const last = state.papers.filter(p => units.some(u => u.code === p.unit)).pop();
    paperView.unit = last?.unit || (units.find(u => u.subjectKey === "chemistry") || units[0]).code;
  }
  const unit = paperView.unit, spec = mockSpec(unit), rows = REAL_PAPERS[unit], groups = {};
  units.forEach(u => (groups[u.subject] ||= []).push(u));
  const years = {};
  rows.forEach(x => (years[x[0].slice(0, 4)] ||= []).push(x));
  return `<div class="card"><h3>Real past papers</h3>
      <p class="muted">Pick a paper, open it on Pearson's site, and sit it against the real time limit. Print it if you can, or write on lined paper. Then mark it with Pearson's mark scheme.</p>
      <label for="rp-unit">Unit</label>
      <select id="rp-unit">${Object.entries(groups).map(([n, us]) => `<optgroup label="${escapeHtml(n)}">${us.map(u => `<option value="${u.code}" ${u.code === unit ? "selected" : ""}>${u.code} · ${escapeHtml(u.title)}</option>`).join("")}</optgroup>`).join("")}</select>
      <p class="rp-facts"><strong>${fmtMinutes(spec.min)}</strong> · <strong>${spec.marks} marks</strong> · ${plural(rows.length, "paper")}</p></div>
    ${Object.keys(years).sort().reverse().map(y => `<div class="card"><h3>${y}</h3><ul class="mock-units">${years[y].map(x => paperRowHtml(unit, x, spec)).join("")}</ul></div>`).join("")}
    <p class="muted">The 2026 papers aren't here yet: Pearson keeps new papers for teachers for about a year. Your school may use them as mocks. Papers belong to Pearson, and the links open Pearson's site, so you need to be online to open them.</p>`;
}
function paperRowHtml(unit, x, spec) {
  const key = paperKeyOf(x), on = paperView.open === key, done = paperLogged(unit, x);
  return `<li class="mock-unit ${on ? "on" : ""}"><button class="mock-unit-btn rp-row" data-rp-open="${key}" aria-expanded="${on}">
      <span class="mock-unit-text"><strong>${escapeHtml(paperSessionName(x))}</strong></span>
      <span class="mock-unit-last ${done ? "" : "muted"}">${done ? `${gradeBadge(gradeOf(paperUms(done)))}<span>${done.score}/${done.max}</span>` : "Not done yet"}</span></button>
    ${on ? `<div class="mock-setup fade-in">
      <ol class="rp-steps">
        <li>${extLink(x[2], "Open the question paper")}${x[4] ? ` ${extLink(x[4], "Scientific article")}<p class="muted">The last section of this paper is about the article. In the real exam you get it weeks before, so read it first.</p>` : ""}</li>
        <li><label class="mock-check"><input type="checkbox" data-rp-extra ${paperView.extra ? "checked" : ""}> <span>25% extra time <span class="muted">(if you have it in the exam)</span></span></label>
          <button class="btn primary" data-rp-start="${key}">${icon("timer", 18)} Start ${fmtMinutes(spec.min * (paperView.extra ? MOCK.extraTime : 1))}</button></li>
      </ol>
      <p class="muted">Already done it? ${markSchemeLink(x, "link")}${x[3] ? ` · <button class="link" data-rp-log="${key}">Log my mark</button>` : ""}</p></div>` : ""}</li>`;
}
function paperSitHtml(ps, r) {
  const u = unitByCode(ps.unit), paused = ps.pausedLeft !== null;
  return `<div class="card rp-sit fade-in">
    <p class="eyebrow">${escapeHtml(u?.subject || "")} · real paper</p>
    <h3 id="rp-title" tabindex="-1">${escapeHtml(ps.unit)} ${escapeHtml(paperSessionName(r))}</h3>
    <div class="rp-clock" data-paper-clock role="timer" aria-live="off" aria-label="Time left"></div>
    <p class="muted">${ps.marks} marks in ${fmtMinutes(ps.minutes)}${ps.extra ? " (with 25% extra)" : ""}. The clock keeps running while you read the paper or leave the app.</p>
    <div class="row">${extLink(r[2], "Question paper")}${r[4] ? extLink(r[4], "Scientific article") : ""}<button class="btn" data-rp-pause="${paused ? 0 : 1}">${paused ? "Resume" : "Pause"}</button></div>
    ${paperView.confirm ? `<div class="box" role="alert"><p><strong>Finish now?</strong> The clock stops and the mark scheme opens up.</p><div class="row"><button class="btn primary" data-rp-finish="yes">Yes, mark it</button><button class="btn" data-rp-finish="no">Keep going</button><button class="btn ghost" data-rp-stop="1">Stop without marking</button></div></div>`
      : `<div class="row"><button class="btn primary" data-rp-finish="ask">I've finished</button></div>`}
  </div>`;
}
function paperMarkHtml(ps, r) {
  return `<div class="card rp-sit fade-in">
    <p class="eyebrow">${ps.timeUp ? "Time's up" : `Finished in ${fmtMinutes(ps.usedMs / 60000)}`}</p>
    <h3 id="rp-title" tabindex="-1">Mark ${escapeHtml(ps.unit)} ${escapeHtml(paperSessionName(r))}</h3>
    <ol class="rp-steps">
      <li>${markSchemeLink(r, "btn primary")}<p class="muted">Be as strict as an examiner: give a mark only when your answer clearly makes the point.</p></li>
      <li><button class="btn" data-rp-log="${ps.key}">Log my mark</button><p class="muted">Add your marks by topic too if you can. That shows the app what to work on next.</p></li>
    </ol>
    <p>${extLink(r[2], "Question paper", "link")} · <button class="link" data-rp-stop="1">Close without logging</button></p>
  </div>`;
}
// Fill in the "Log a past paper" form for this paper and go to it.
function logRealPaper(unit, key) {
  const r = paperFind(unit, key);
  showView($("tab-practice"), "papers");
  $("pp-unit").value = unit; renderPaperTopics();
  $("pp-session").value = paperSessionName(r);
  $("pp-max").value = mockSpec(unit).marks;
  $("pp-date").value = todayStr();
  renderPaperBounds();
  $("pp-unit").closest(".card").scrollIntoView({ block: "start" });
  $("pp-score").focus();
}
// Called when a paper is saved from the form: the sitting is finished.
function paperSaved(unit, session) {
  const ps = state.paperSit, r = ps && paperFind(ps.unit, ps.key);
  if (r && ps.phase === "mark" && ps.unit === unit && paperSessionName(r) === session) { state.paperSit = null; save(); paperTick(); }
}

/* ---------- Printing an app mock: question paper and mark scheme ---------- */
const printLines = (n) => `<div class="pr-lines" aria-hidden="true">${"<i></i>".repeat(n)}</div>`;
function mockPrintHtml(mk, scheme) {
  const u = unitByCode(mk.unit), maths = ["maths", "further"].includes(u?.subjectKey), firstQ = mk.items.findIndex(x => x.t === "q");
  const section = (i) => !mk.sectionA ? "" : i === 0 && mk.items[0].t === "mcq" ? "<h2>Section A</h2>" : i === firstQ ? "<h2>Section B</h2>" : "";
  const item = (it, i) => {
    const marks = `<span class="pr-marks">(${it.m})</span>`;
    if (it.t === "mcq") {
      const q = mockMcq(it);
      return scheme ? `<div class="pr-q"><b>${i + 1}</b><div><p><strong>${"ABCD"[q.correct]}</strong> ${escapeHtml(q.options[q.correct])}</p><p class="pr-note">${escapeHtml(q.why)}</p></div>${marks}</div>`
        : `<div class="pr-q"><b>${i + 1}</b><div><p>${escapeHtml(q.q)}</p><ul class="pr-opts">${q.options.map((o, k) => `<li><span class="pr-box"></span><b>${"ABCD"[k]}</b> ${escapeHtml(o)}</li>`).join("")}</ul></div>${marks}</div>`;
    }
    const q = mockQ(it);
    return scheme ? `<div class="pr-q"><b>${i + 1}</b><div>${msLegend(q)}<ul class="pr-ms">${q.ms.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>${q.ans ? `<p><strong>Answer:</strong> ${escapeHtml(q.ans)}</p>` : ""}</div>${marks}</div>`
      : `<div class="pr-q pr-long"><b>${i + 1}</b><div><div>${questionHtml(q)}</div></div>${marks}${printLines(maths ? it.m * 2 + 2 : it.m * 2 + 1)}</div>`;
  };
  return `<h1>${escapeHtml(mk.unit)} ${escapeHtml(u?.title || "")}</h1>
    <p class="pr-sub">A* Coach ${mk.paper ? origName(mk.paper).toLowerCase() : "practice paper"}${scheme ? ": mark scheme" : ""} · ${escapeHtml(u?.subject || "")}</p>
    ${scheme ? "" : `<div class="pr-cover"><p><strong>Time: ${fmtMinutes(mk.minutes)}</strong>${mk.extra ? " (with 25% extra)" : ""}</p><p><strong>Total: ${mk.marks} marks</strong></p><p>Name</p><p>Date</p></div>
    <p>Answer every question. Show your working. The marks for each question are in brackets.</p>`}
    <p class="pr-note">Original questions written for A* Coach, not a Pearson paper, and not checked by a teacher.</p>
    ${mk.paper ? origPrintBody(mk, scheme) : mk.items.map((it, i) => section(i) + item(it, i)).join("")}
    ${scheme || mk.paper ? "" : `<p class="pr-end">Total for paper: ${mk.marks} marks</p>`}`;
}
async function printMock(scheme) {
  const mk = state.mock;
  if (!mk) return;
  $("print-sheet")?.remove();
  document.body.insertAdjacentHTML("beforeend", `<div id="print-sheet">${mockPrintHtml(mk, scheme)}</div>`);
  const sheet = $("print-sheet"), title = document.title;
  // Maths notation is drawn just after it lands on the page: wait for it.
  if (hasMath(sheet.textContent)) { renderMath(sheet); for (let i = 0; i < 40 && !sheet.querySelector(".katex"); i++) await new Promise(ok => setTimeout(ok, 100)); await document.fonts?.ready; }
  document.title = `${mk.unit} practice paper${scheme ? " mark scheme" : ""}`;
  document.documentElement.classList.add("printing-sheet");
  const done = () => { document.documentElement.classList.remove("printing-sheet"); document.title = title; $("print-sheet")?.remove(); removeEventListener("afterprint", done); };
  addEventListener("afterprint", done);
  window.print();
}

/* ---------- Events ---------- */
function initRealPapers() {
  const root = $("real-papers");
  if (!root) return;
  root.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    const d = t.dataset, ps = state.paperSit;
    if (d.rpOpen) { paperView.open = paperView.open === d.rpOpen ? null : d.rpOpen; renderRealPapers(); root.querySelector(`[data-rp-open="${d.rpOpen}"]`)?.focus({ preventScroll: true }); return; }
    if (d.rpStart) {
      if (state.mock?.phase === "sit") return toast("You have an app mock in progress. Finish that first.", "error");
      if (startPaper(paperView.unit, d.rpStart, paperView.extra)) { paperView.confirm = false; renderRealPapers(); window.scrollTo(0, 0); $("rp-title")?.focus({ preventScroll: true }); }
      return;
    }
    if (d.rpLog) return logRealPaper(ps ? ps.unit : paperView.unit, d.rpLog);
    if (d.rpPause !== undefined) { pausePaper(d.rpPause === "1"); renderRealPapers(); return; }
    if (d.rpFinish === "ask") { paperView.confirm = true; renderRealPapers(); root.querySelector("[data-rp-finish]")?.focus(); return; }
    if (d.rpFinish === "no") { paperView.confirm = false; renderRealPapers(); return; }
    if (d.rpFinish === "yes") { finishPaper(false); renderRealPapers(); $("rp-title")?.focus({ preventScroll: true }); return; }
    if (d.rpStop) { state.paperSit = null; paperView.confirm = false; save(); renderRealPapers(); }
  });
  root.addEventListener("change", (e) => {
    if (e.target.id === "rp-unit") { paperView.unit = e.target.value; paperView.open = null; renderRealPapers(); $("rp-unit").focus(); }
    else if (e.target.matches("[data-rp-extra]")) { paperView.extra = e.target.checked; renderRealPapers(); root.querySelector("[data-rp-extra]")?.focus(); }
  });
  document.addEventListener("click", () => setTimeout(paperChrome, 0));
  document.addEventListener("visibilitychange", () => { if (state.paperSit && document.visibilityState === "visible") paperTick(); });
  paperTick();
}
