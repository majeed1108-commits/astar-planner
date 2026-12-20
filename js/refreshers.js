/* =======================================================================
   GCSE REFRESHERS: the prior knowledge IAL Biology and Chemistry assume
   (data in js/refreshers-data.js). A lesson that leans on one shows a
   "Builds on GCSE" link; the lesson picker lists them all at the top.
   Each opens in a sheet with notes and quick checks marked on the spot.
   They are not specification points, so they never change mastery,
   predictions or the plan. Answers are kept in state.refresh:
   { refresherId: { d: date last answered, k: { questionIndex: option picked } } }
   ======================================================================= */
const refresherIds = (subject) => Object.keys(REFRESHERS).filter(rid => !subject || REFRESHERS[rid].subject === subject);
const refreshersFor = (lessonId) => refresherIds().filter(rid => REFRESHERS[rid].used.includes(lessonId));

// How far you got with a refresher's quick checks.
function refresherStatus(rid) {
  const R = REFRESHERS[rid], k = state.refresh?.[rid]?.k || {};
  const tried = R.checks.filter((_, qi) => k[qi] !== undefined).length;
  const right = R.checks.filter((c, qi) => k[qi] === c.a).length;
  return { tried, right, total: R.checks.length, done: tried === R.checks.length };
}
function refresherBadge(rid) {
  const s = refresherStatus(rid);
  if (!s.done) return s.tried ? { cls: "started", text: `${s.tried} of ${s.total}` } : { cls: "new", text: "Not yet" };
  return { cls: s.right === s.total ? "done" : "started", text: `${s.right}/${s.total} right` };
}

/* ---------- In a lesson: links to the refreshers it builds on ---------- */
function refresherLinksHtml(lessonId) {
  const rids = refreshersFor(lessonId);
  if (!rids.length) return "";
  return `<div class="gcse-links"><span class="gl-label">Builds on GCSE:</span>${rids.map(rid => {
    const s = refresherStatus(rid), good = s.done && s.right === s.total;
    return `<button type="button" class="gl-chip${good ? " ok" : ""}" data-refresher="${rid}"${good ? ' aria-label="' + escapeHtml(REFRESHERS[rid].title) + ', all checks right"' : ""}>${good ? "✓ " : ""}${escapeHtml(REFRESHERS[rid].title)}</button>`;
  }).join("")}</div>`;
}

/* ---------- In the lesson picker: every refresher for the subject ---------- */
function refresherListHtml(subject, q = "") {
  const subjects = (subject === "all" ? ["chemistry", "biology"] : [subject]).filter(s => refresherIds(s).length);
  q = q.trim().toLowerCase();
  return subjects.map(s => {
    const rids = refresherIds(s).filter(rid => !q || [REFRESHERS[rid].title, "gcse", "refresher"].some(t => t.toLowerCase().includes(q)));
    if (!rids.length) return "";
    return `<section class="ls-unit">
      <h3 class="ls-unit-head"><span class="ls-code">GCSE</span>${escapeHtml(board().subjects[s].name)} refreshers</h3>
      <p class="muted ls-note">What the course assumes you know from GCSE. Check yourself before Unit 1.</p>
      <ul class="ls-list">${rids.map(rid => {
        const b = refresherBadge(rid);
        return `<li><button type="button" class="ls-item" data-refresher="${rid}"><span class="ls-title">${escapeHtml(REFRESHERS[rid].title)}</span><span class="ls-status ${b.cls}">${b.text}</span></button></li>`;
      }).join("")}</ul></section>`;
  }).join("");
}

/* ---------- The refresher itself, in a sheet ---------- */
let refresherOpen = null;   // the refresher shown in the sheet
function refresherBodyHtml(rid) {
  const R = REFRESHERS[rid], k = state.refresh?.[rid]?.k || {}, s = refresherStatus(rid);
  const lessons = R.used.filter(id => LESSONS[id] && pointInfo(id));
  const table = R.table ? `<div class="rf-table-wrap"><table class="rf-table"><thead><tr>${R.table.head.map(h => `<th scope="col">${escapeHtml(h)}</th>`).join("")}</tr></thead>
    <tbody>${R.table.rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  const checks = R.checks.map((c, qi) => {
    const picked = k[qi];
    return `<div class="lesson-q rf-q"><p><strong>${qi + 1}.</strong> ${escapeHtml(c.q)}</p>
      <div class="mcq-options">${c.o.map((o, oi) => {
        const cls = picked === undefined ? "" : oi === c.a ? "right" : oi === picked ? "wrong" : "dim";
        return `<button type="button" class="mcq-opt ${cls}" data-rq="${qi}" data-ro="${oi}" ${picked !== undefined ? "disabled" : ""}><span class="mcq-letter">${"ABCD"[oi]}</span><span>${escapeHtml(o)}</span></button>`;
      }).join("")}</div>
      ${picked === undefined ? "" : `<div tabindex="-1" class="ms mcq-feedback ${picked === c.a ? "good" : "bad"}" role="status"><strong>${picked === c.a ? "Correct." : `Not quite. The answer is ${"ABCD"[c.a]}.`}</strong><p>${escapeHtml(c.why)}</p></div>`}</div>`;
  }).join("");
  return `<p class="rf-why">${escapeHtml(R.why)}</p>
    <h3 class="rf-h">What you should know</h3>
    <ul class="rf-notes">${R.notes.map(n => `<li>${teachText(n)}</li>`).join("")}</ul>
    ${table}
    <h3 class="rf-h">Quick check</h3>
    <p class="muted">Marked straight away. These don't count towards your mastery or predicted grade.</p>
    ${checks}
    ${s.done ? `<div class="box ${s.right === s.total ? "good" : "warn"}" role="status"><strong>${s.right} of ${s.total} right.</strong> ${s.right === s.total ? "You're ready for the lessons below." : "Reread the notes above, then try again."}
      ${s.right < s.total ? `<div class="row"><button type="button" class="btn" data-rf-retry>Try the checks again</button></div>` : ""}</div>` : ""}
    ${lessons.length ? `<h3 class="rf-h">Lessons that use this</h3>
      <ul class="ls-list">${lessons.map(id => { const p = pointInfo(id);
        return `<li><button type="button" class="ls-item" data-rf-lesson="${id}"><span class="ls-title">${escapeHtml(LESSONS[id].title)}</span><span class="ls-status new">${escapeHtml(p.unit.code)}</span></button></li>`; }).join("")}</ul>` : ""}`;
}

function openRefresher(rid) {
  if (!REFRESHERS[rid]) return;
  if ($("refresher-sheet")) closeRefresher();
  refresherOpen = rid;
  const R = REFRESHERS[rid];
  document.body.insertAdjacentHTML("beforeend", `<div class="sheet-backdrop" id="refresher-sheet">
    <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="rf-title">
      <div class="sheet-grip" aria-hidden="true"></div>
      <div class="sheet-head"><div><p class="eyebrow">GCSE refresher · ${escapeHtml(board().subjects[R.subject].name)}</p><h2 id="rf-title">${escapeHtml(R.title)}</h2></div>
        <button type="button" class="icon-btn sheet-close" aria-label="Close">${svgIcon('<path d="M6 6l12 12M18 6L6 18"/>', 22)}</button></div>
      <div class="sheet-body rf-body" id="rf-body">${refresherBodyHtml(rid)}</div>
    </div></div>`);
  document.body.classList.add("sheet-open");
  overlayOpened("refresher");
  const root = $("refresher-sheet");
  root.addEventListener("click", (e) => {
    if (e.target === root || e.target.closest(".sheet-close")) return closeRefresher();
    const opt = e.target.closest("[data-rq]");
    if (opt && !opt.disabled) {
      const rec = (state.refresh ||= {})[rid] ||= { k: {} };
      rec.k[opt.dataset.rq] = Number(opt.dataset.ro); rec.d = todayStr();
      save();
      const body = $("rf-body"), top = body.scrollTop;
      body.innerHTML = refresherBodyHtml(rid); body.scrollTop = top;
      body.querySelectorAll(".rf-q")[Number(opt.dataset.rq)]?.querySelector(".mcq-feedback")?.focus?.();
      if (state.lesson) renderLesson();
      return;
    }
    if (e.target.closest("[data-rf-retry]")) {
      state.refresh[rid] = { k: {}, d: todayStr() }; save();
      const body = $("rf-body"); body.innerHTML = refresherBodyHtml(rid);
      body.querySelector(".rf-q")?.scrollIntoView({ block: "start" });
      if (state.lesson) renderLesson();
      return;
    }
    const lesson = e.target.closest("[data-rf-lesson]");
    if (lesson) { const id = lesson.dataset.rfLesson; closeRefresher(); setTimeout(() => { openLesson(id); window.scrollTo(0, 0); }, 60); }
  });
  requestAnimationFrame(() => root.querySelector(".sheet-close").focus({ preventScroll: true }));
  // On the document, so Escape still works after an answer redraws the focused button away.
  document.addEventListener("keydown", refresherKeys);
}
function refresherKeys(e) {
  const root = $("refresher-sheet");
  if (!root) return;
  if (e.key === "Escape") { e.preventDefault(); return closeRefresher(); }
  if (e.key !== "Tab") return;
  const f = [...root.querySelectorAll("button:not(:disabled)")].filter(x => x.offsetParent !== null);
  if (!root.contains(document.activeElement)) { e.preventDefault(); f[0]?.focus(); }
  else if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
  else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
}
function closeRefresher(fromHistory = false) {
  const el = $("refresher-sheet");
  if (!el) return;
  el.remove();
  document.removeEventListener("keydown", refresherKeys);
  document.body.classList.remove("sheet-open");
  if (!fromHistory) overlayClosed("refresher");
  const back = document.querySelector(`#lesson [data-refresher="${refresherOpen}"]`) || $("lesson-pick");
  refresherOpen = null;
  back?.focus({ preventScroll: true });
}
