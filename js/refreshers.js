/* =======================================================================
   GCSE KNOWLEDGE, INSIDE THE LESSON (v6.24): IAL Biology and Chemistry
   assume GCSE science. There is no separate GCSE section to work through:
   each lesson opens with the GCSE ideas it takes for granted, and only
   those (data in js/refreshers-data.js; LESSON_GCSE picks the parts a
   lesson needs). Each comes with a quick check marked on the spot.
   The checks aren't specification points, so they never change mastery,
   predictions, the plan or whether a lesson counts as studied.
   Answers are kept in state.refresh:
   { refresherId: { d: date last answered, k: { questionIndex: option picked } } }
   ======================================================================= */
const refresherIds = (subject) => Object.keys(REFRESHERS).filter(rid => !subject || REFRESHERS[rid].subject === subject);
const refreshersFor = (lessonId) => lessonGcse(lessonId).map(g => g.rid);

// What a lesson shows: [{ rid, notes: [indexes], checks: [indexes], table }]
function lessonGcse(lessonId) {
  const pick = typeof LESSON_GCSE !== "undefined" && LESSON_GCSE[lessonId];
  if (pick) return pick.filter(([rid]) => REFRESHERS[rid]).map(([rid, n, c]) => ({ rid, notes: n, checks: c, table: false }));
  return refresherIds().filter(rid => REFRESHERS[rid].used.includes(lessonId)).map(rid => {
    const R = REFRESHERS[rid];
    return { rid, notes: R.notes.map((_, i) => i), checks: R.checks.map((_, i) => i), table: !!R.table };
  });
}

// How far you got with a set of a refresher's checks (all of them by default).
function refresherStatus(rid, which) {
  const R = REFRESHERS[rid], k = state.refresh?.[rid]?.k || {};
  const qs = which || R.checks.map((_, i) => i);
  const tried = qs.filter(qi => k[qi] !== undefined).length;
  const right = qs.filter(qi => k[qi] === R.checks[qi].a).length;
  return { tried, right, total: qs.length, done: tried === qs.length };
}

/* ---------- The section at the top of a lesson ---------- */
const gcseToggled = {};   // "lesson|refresher" -> open or closed by you this visit
function gcseInlineHtml(lessonId) {
  const items = lessonGcse(lessonId);
  if (!items.length) return "";
  const all = items.map(g => refresherStatus(g.rid, g.checks)), allDone = all.every(s => s.done);
  return `<section class="gcse-inline" aria-labelledby="gi-h">
    <h4 class="gi-h" id="gi-h">GCSE you need for this lesson</h4>
    <p class="muted gi-sub">${allDone ? "All checked. Open any of these to look again." : "Quick reminders of what this lesson takes for granted, each with a check. They don't count towards your mastery."}</p>
    ${items.map((g, n) => {
      const R = REFRESHERS[g.rid], s = all[n], key = `${lessonId}|${g.rid}`;
      const open = gcseToggled[key] ?? !s.done;
      const badge = s.done ? `<span class="ls-status ${s.right === s.total ? "done" : "started"}">${s.right}/${s.total} right</span>` : `<span class="ls-status new">${s.tried ? `${s.tried} of ${s.total}` : "Check"}</span>`;
      return `<details class="gi-item" data-gi="${key}"${open ? " open" : ""}><summary><span>${escapeHtml(R.title)}</span>${badge}</summary>
        <ul class="gi-notes">${g.notes.map(i => R.notes[i]).filter(Boolean).map(x => `<li>${teachText(x)}</li>`).join("")}</ul>
        ${g.table && R.table ? `<div class="rf-table-wrap"><table class="rf-table"><thead><tr>${R.table.head.map(h => `<th scope="col">${escapeHtml(h)}</th>`).join("")}</tr></thead>
          <tbody>${R.table.rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : ""}
        ${g.checks.map(qi => gcseCheckHtml(g.rid, qi)).join("")}
        ${s.done && s.right < s.total ? `<div class="row"><button type="button" class="btn" data-gi-retry="${key}">Try ${s.total === 1 ? "it" : "these"} again</button></div>` : ""}
      </details>`;
    }).join("")}
  </section>`;
}
function gcseCheckHtml(rid, qi) {
  const c = REFRESHERS[rid].checks[qi], picked = state.refresh?.[rid]?.k?.[qi];
  if (!c) return "";
  return `<div class="lesson-q gi-q"><p>${escapeHtml(c.q)} <span class="marks">GCSE check</span></p>
    <div class="mcq-options">${c.o.map((o, oi) => {
      const cls = picked === undefined ? "" : oi === c.a ? "right" : oi === picked ? "wrong" : "dim";
      return `<button type="button" class="mcq-opt ${cls}" data-gio="${rid}|${qi}|${oi}" ${picked !== undefined ? "disabled" : ""}><span class="mcq-letter">${"ABCD"[oi]}</span><span>${escapeHtml(o)}</span></button>`;
    }).join("")}</div>
    ${picked === undefined ? "" : `<div tabindex="-1" class="ms mcq-feedback ${picked === c.a ? "good" : "bad"}" role="status" data-gi-fb="${rid}|${qi}"><strong>${picked === c.a ? "Correct." : `Not quite. The answer is ${"ABCD"[c.a]}.`}</strong><p>${escapeHtml(c.why)}</p></div>`}</div>`;
}

// Records a GCSE check answer (from the lesson or from Talk me through it).
function gcseAnswer(rid, qi, oi) {
  const rec = (state.refresh ||= {})[rid] ||= { k: {} };
  rec.k[qi] = Number(oi); rec.d = todayStr();
  logEvent("gcse", { r: rid, q: Number(qi), ok: REFRESHERS[rid]?.checks?.[qi]?.a === Number(oi) ? 1 : 0, a: logText(REFRESHERS[rid]?.checks?.[qi]?.o?.[oi]) });
  save();
}

// Clicks inside the lesson. Returns true when it handled one.
function gcseClick(e) {
  const opt = e.target.closest("[data-gio]");
  if (opt && !opt.disabled) {
    const [rid, qi, oi] = opt.dataset.gio.split("|");
    const item = opt.closest("[data-gi]"); if (item) gcseToggled[item.dataset.gi] = true;   // stay open while you work through it
    gcseAnswer(rid, qi, oi); renderLesson();
    $("lesson").querySelector(`[data-gi-fb="${rid}|${qi}"]`)?.focus({ preventScroll: true });
    return true;
  }
  const retry = e.target.closest("[data-gi-retry]");
  if (retry) {
    const key = retry.dataset.giRetry, [lessonId, rid] = key.split("|"), g = lessonGcse(lessonId).find(x => x.rid === rid);
    const k = state.refresh?.[rid]?.k || {};
    (g?.checks || []).forEach(qi => delete k[qi]);
    gcseToggled[key] = true; save(); renderLesson();
    $("lesson").querySelector(`[data-gi="${key}"] .gi-q`)?.scrollIntoView({ block: "center" });
    return true;
  }
  return false;
}
// Remember a section you opened or closed, so a redraw doesn't undo it.
function gcseToggle(e) {
  const d = e.target;
  if (d?.matches?.("[data-gi]")) gcseToggled[d.dataset.gi] = d.open;
}

/* ---------- Talk me through it: the same GCSE ideas, said first ---------- */
function gcseTalkSteps(lessonId) {
  const steps = [], items = lessonGcse(lessonId);
  if (!items.length) return steps;
  steps.push({ t: "say", x: "First, the GCSE ideas this lesson takes for granted.", h: "GCSE you need" });
  items.forEach(g => {
    const R = REFRESHERS[g.rid];
    steps.push({ t: "say", x: `${R.title}. ${g.notes.map(i => R.notes[i]).filter(Boolean).join(" ")}`, h: R.title });
    g.checks.forEach(qi => { const c = R.checks[qi]; if (c) steps.push({ t: "mcq", item: { q: c.q, options: c.o, correct: c.a, why: c.why }, h: R.title, teach: true, gc: [g.rid, qi] }); });
  });
  return steps;
}
