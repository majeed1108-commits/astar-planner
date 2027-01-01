/* =======================================================================
   OVERVIEW (home): one card per subject, then you choose where to work.
   Each card keeps predictions (Predicted) apart from what you actually
   scored (Measured). Opening a subject makes Coach, Learn, Practice,
   Insights and Plan show that subject only; the choice is remembered.
   ======================================================================= */
function subjectSummary(k) {
  const s = subjectPrediction(k), ids = lessonIds().filter(id => pointInfo(id).subjectKey === k);
  const from = addDays(todayStr(), -13);
  let n = 0, sum = 0;
  for (const id of ids) for (const e of state.history[id] || []) if (e.d >= from) { n++; sum += e.p; }
  return {
    s, r: readiness(k), total: ids.length,
    withEvidence: ids.filter(id => state.history[id]?.length).length,
    done: ids.filter(lessonResult).length,
    acc: n ? Math.round(sum / n) : null, n,
    next: upcomingExams().find(e => e.unit.subjectKey === k),
    due: dueIds().filter(id => pointInfo(id)?.subjectKey === k).length,
    chance: s.noEvidence ? null : Math.round(gradeChances(k, s)["A*"] * 100)
  };
}

// A subject with no answers yet: what's there to discover, not a row of zeros.
function newSubjectCard(k) {
  const sub = board().subjects[k], ids = lessonIds().filter(id => pointInfo(id).subjectKey === k);
  const next = upcomingExams().find(e => e.unit.subjectKey === k);
  return `<article class="subject-card sc-${k} sc-new">
    <header class="sc-head">
      <div><p class="eyebrow">${escapeHtml(sub.code)} · Edexcel IAL</p><h3>${escapeHtml(sub.name)}</h3></div>
      <span class="sc-badge">Not started</span>
    </header>
    <p class="sc-new-lead">${ids.length} specification points, each with a lesson. Answer three questions and the first ones light up.</p>
    ${sub.coverage ? `<p class="muted small sc-note">${escapeHtml(sub.coverage)}</p>` : ""}
    <ul class="sc-facts">
      <li>${icon("calendar", 16)}${next ? `${next.code} exam ${relDays(daysBetween(todayStr(), next.date))}` : "No exam date yet"}</li>
      <li>${icon("book", 16)}${ids.length} lessons ready</li>
    </ul>
    <div class="sc-actions"><button class="btn primary" data-starter="${k}">Start with 3 questions</button><button class="btn ghost" data-enter="${k}">Open ${escapeHtml(sub.name)}</button></div>
  </article>`;
}

function subjectCard(k) {
  if (subjectFresh(k)) return newSubjectCard(k);
  const sub = board().subjects[k], x = subjectSummary(k);
  const range = x.s.noEvidence ? "" : x.s.gradeLow === x.s.gradeHigh ? "" : `likely ${x.s.gradeLow} to ${x.s.gradeHigh}`;
  return `<article class="subject-card sc-${k}">
    <header class="sc-head">
      <div><p class="eyebrow">${escapeHtml(sub.code)} · Edexcel IAL</p><h3>${escapeHtml(sub.name)}</h3></div>
      ${subjectEarly(k) ? (e => ring(e.n / e.of, `<span>${e.n}</span>`, `of ${e.of}`, { size: 72, stroke: 7 }))(estimateProgress(k)) : ring(x.r / 100, `<span>${x.r}</span>`, "ready", { size: 72, stroke: 7 })}
    </header>
    <div class="sc-split">
      <div class="sc-block predicted">
        <span class="evi evi-predicted">Predicted</span>
        ${subjectEarly(k) ? `<p class="sc-grade"><span class="grade grade-none" aria-hidden="true">?</span><strong>No grade yet</strong></p>${estimateBlock(k)}`
          : x.s.noEvidence ? `<p class="sc-grade"><span class="grade grade-none" aria-hidden="true">?</span><strong>No grade yet</strong></p><p class="muted">Answer a few questions to see one.</p>`
          : `<p class="sc-grade">${gradeBadge(x.s.grade)}<span>${range}</span></p><p class="muted">Chance of A*: ${x.chance}%</p>`}
      </div>
      <div class="sc-block">
        <span class="evi evi-measured">Measured</span>
        <p class="sc-stat"><strong>${x.acc === null ? "–" : x.acc + "%"}</strong> <span>${x.acc === null ? "no answers in 2 weeks" : `of marks · ${plural(x.n, "answer")}, 2 weeks`}</span></p>
        <p class="sc-stat"><strong>${x.withEvidence}/${x.total}</strong> <span>points with evidence</span></p>
      </div>
    </div>
    ${sub.coverage ? `<p class="muted small sc-note">${escapeHtml(sub.coverage)}</p>` : ""}
    <ul class="sc-facts">
      <li>${icon("calendar", 16)}${x.next ? `${x.next.code} exam ${relDays(daysBetween(todayStr(), x.next.date))}` : "No exam date yet"}</li>
      <li>${icon("review", 16)}${x.due ? `${plural(x.due, "review")} due` : "No reviews due"}</li>
      <li>${icon("book", 16)}${x.done} of ${x.total} lessons done</li>
    </ul>
    <button class="btn primary sc-go" data-enter="${k}">Open ${escapeHtml(sub.name)}</button>
  </article>`;
}

function renderHome() {
  logReadiness(); markDay(); save();
  const h = new Date().getHours(), fresh = isNewUser() && !state.focusPlan?.mine;
  const next = upcomingExams()[0];
  $("home").innerHTML = `
    <div class="welcome">
      <div><p class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}</p>
        <p class="coach-title">${h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"}</p></div>
      <div class="welcome-chips">
        ${weekChips()}
        ${next ? `<span class="w-chip">${icon("calendar", 16)}${next.code} ${relDays(daysBetween(todayStr(), next.date))}</span>` : ""}
      </div>
    </div>
    ${lateNote()}${v7Note()}${fresh ? "" : sameDateCard()}
    ${fresh ? setupCard() : setupNudge() + todayCard()}
    ${fresh || typeof memoryMapCard !== "function" ? "" : memoryMapCard()}
    ${fresh ? "" : weekOneCard()}
    <p class="home-lead">${fresh ? "Or open a subject to look around first." : "Choose a subject to work on. Everything inside it, from the Coach to the plan, is just that subject."}</p>
    <div class="subject-cards">${Object.keys(board().subjects).map(subjectCard).join("")}${arabicHomeCard()}</div>
    <button class="both-link" data-enter="both">${icon("coach", 18)}<span><strong>Work on all subjects together</strong><span class="muted">One coach and plan across ${escapeHtml(subjectList())}${Object.keys(board().subjects).every(subjectEarly) ? "" : ` · overall readiness ${readiness()}/100`}</span></span></button>
    ${backupNotice()}`;
}

// "Biology, Chemistry and Mathematics"
function subjectList() {
  const n = Object.values(board().subjects).map(s => s.name);
  return n.length > 1 ? n.slice(0, -1).join(", ") + " and " + n[n.length - 1] : n[0];
}

// Enter a subject space ("biology", "chemistry", "maths", ...) or all of them (null).
function setScope(k) {
  state.focus = k || null;
  if (k) state.subject = k;                       // the topic map follows
  save();
  insightsFilter.subject = k || "all";
  if ($("quiz-subject")) { if (typeof renderQuizPickers === "function") renderQuizPickers(); $("quiz-subject").value = k || ""; }
  if ($("subject-select")) $("subject-select").value = state.subject;
  if (typeof lessonSheet !== "undefined") lessonSheet.subject = k || "all";
  renderLessonSelect(); renderLesson(); renderPaperForm(); renderResultsForm();
  updateSwitch();
}

function initHome() {
  $("home").addEventListener("click", (e) => {
    const t = e.target.closest("[data-enter],[data-backup]");
    if (!t || !t.dataset.enter) return;
    if (t.dataset.enter === "arabic") { state.arabicMode = true; save(); showTab("arabic"); return; }
    state.arabicMode = false;
    setScope(t.dataset.enter === "both" ? null : t.dataset.enter);
    showTab("coach");
  });
}

/* ---------- Subject switcher (top bar on phones, side rail on computers) ---------- */
function updateSwitch() {
  const b = $("subject-switch");
  if (!b) return;
  const onHome = currentTab === "home", onAr = currentTab === "arabic" || (currentTab === "settings" && state.arabicMode);
  if (onAr) { $("subject-switch-label").textContent = "Arabic"; b.dataset.scope = "arabic"; return; }
  const name = onHome ? "Overview" : state.focus ? board().subjects[state.focus].name : "All subjects";
  // "Mathematics" is long for a small phone's top bar, so narrow screens show "Maths" (and "Further Maths")
  const narrow = { maths: "Maths", further: "Further Maths" }[state.focus];
  $("subject-switch-label").innerHTML = narrow && !onHome
    ? `<span class="seg-long">${escapeHtml(name)}</span><span class="seg-short">${narrow}</span>` : escapeHtml(name);
  b.dataset.scope = onHome ? "home" : state.focus || "both";
  document.documentElement.classList.toggle("has-further", !!board().subjects.further);   // the all-subjects dot gains a colour
}
function openSwitchMenu() {
  if ($("switch-menu")) return closeSwitchMenu();
  const cur = currentTab === "home" ? "home" : currentTab === "arabic" ? "arabic" : state.focus || "both";
  const opts = [["home", "Overview", "Every subject at a glance"],
    ...Object.entries(board().subjects).map(([k, s]) => [k, s.name, `${s.code} · readiness ${readiness(k)}/100`]),
    ["both", "All together", "One coach across every subject"],
    ["arabic", "Arabic", state.arabic?.start ? `Day ${state.arabic.day} of 90 · Masri + Shami` : "90-day fluency mission"]];
  const b = $("subject-switch"), r = b.getBoundingClientRect();
  document.body.insertAdjacentHTML("beforeend", `<div class="switch-backdrop" id="switch-menu"><div class="switch-menu" role="menu" aria-label="Choose a subject">
    ${opts.map(([k, l, d]) => `<button role="menuitemradio" aria-checked="${k === cur}" class="switch-opt sw-${k}" data-scope="${k}"><span class="sw-dot" aria-hidden="true"></span><span><strong>${l}</strong><span class="muted">${escapeHtml(d)}</span></span></button>`).join("")}
  </div></div>`);
  const menu = document.querySelector(".switch-menu");
  const wide = matchMedia("(min-width: 1024px)").matches && !document.documentElement.classList.contains("phone");
  if (wide) { menu.style.left = r.left + "px"; menu.style.top = (r.bottom + 6) + "px"; menu.style.width = Math.max(r.width, 260) + "px"; }
  else { menu.style.right = "10px"; menu.style.top = (r.bottom + 6) + "px"; }
  b.setAttribute("aria-expanded", "true");
  $("switch-menu").addEventListener("click", (e) => {
    const o = e.target.closest("[data-scope]");
    closeSwitchMenu();
    if (!o) return;
    const k = o.dataset.scope;
    if (k === "arabic") { state.arabicMode = true; save(); showTab("arabic"); return; }
    state.arabicMode = false;
    if (k === "home") showTab("home");
    else { setScope(k === "both" ? null : k); if (currentTab === "home" || currentTab === "arabic") showTab("coach"); else showTab(currentTab); }
  });
  $("switch-menu").addEventListener("keydown", (e) => {
    const items = [...menu.querySelectorAll("[data-scope]")], i = items.indexOf(document.activeElement);
    if (e.key === "Escape") { e.preventDefault(); closeSwitchMenu(); b.focus(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    else if (e.key === "Tab") { e.preventDefault(); closeSwitchMenu(); b.focus(); }
  });
  (menu.querySelector('[aria-checked="true"]') || menu.querySelector("[data-scope]")).focus({ preventScroll: true });
}
function closeSwitchMenu() {
  $("switch-menu")?.remove();
  $("subject-switch")?.setAttribute("aria-expanded", "false");
}
