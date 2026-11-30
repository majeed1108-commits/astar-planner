/* =======================================================================
   PAST PAPERS: log each paper you sit, your mark, and the topics where you
   dropped marks. Those topics get more priority everywhere in the app.
   ======================================================================= */
function renderPaperForm() {
  $("papers-source").innerHTML = "Download papers, mark schemes and examiner reports free from Pearson: " +
    Object.values(board().subjects).map(s => s.papersUrl
      ? `<a href="${s.papersUrl}" target="_blank" rel="noopener">${escapeHtml(s.name)} past papers</a>` : "").join(" · ") +
    ". Save them on your device so you can work offline.";
  const current = $("pp-unit").value;
  $("pp-unit").innerHTML = allUnits().map(u =>
    `<option value="${u.code}" ${u.code === current ? "selected" : ""}>${u.code} (${escapeHtml(u.subject)})</option>`).join("");
  renderPaperTopics();
}

function renderPaperTopics() {
  const unit = allUnits().find(u => u.code === $("pp-unit").value);
  $("pp-topics").innerHTML = unit.topics.map(t =>
    `<label class="check"><input type="checkbox" value="${t.id}"> ${escapeHtml(t.title)}</label>`).join("");
}

function renderPaperLog() {
  if (!state.papers.length) { $("pp-log").innerHTML = '<p class="muted">No papers logged yet.</p>'; return; }
  const titleOf = Object.fromEntries(allUnits().flatMap(u => u.topics.map(t => [t.id, t.title])));
  const byUnit = {};
  state.papers.forEach((p, i) => (byUnit[p.unit] ||= []).push({ ...p, i }));
  $("pp-log").innerHTML = Object.entries(byUnit).map(([unit, papers]) => {
    const avg = Math.round(papers.reduce((s, p) => s + p.score / p.max, 0) / papers.length * 100);
    return `<h3>${unit} <span class="muted">average ${avg}%</span></h3><ul class="list">` + papers.map(p => {
      const pct = Math.round(p.score / p.max * 100);
      const cls = pct >= 90 ? "r4" : pct >= 80 ? "r3" : pct >= 65 ? "r2" : "r1";
      return `<li><span><span class="score-pill ${cls}">${pct}%</span> ${escapeHtml(p.session)} (${p.score}/${p.max})` +
        (p.weakTopics.length ? `<br><span class="muted">Lost marks on: ${p.weakTopics.map(id => escapeHtml(titleOf[id] || id)).join(", ")}</span>` : "") +
        `</span><button class="chip-btn" data-del="${p.i}">Remove</button></li>`;
    }).join("") + "</ul>";
  }).join("") + '<p class="muted">Rebuild your plan after logging papers so weak topics get more time.</p>';
}

function initPapers() {
  $("pp-unit").addEventListener("change", renderPaperTopics);
  $("pp-add").addEventListener("click", () => {
    const score = Number($("pp-score").value), max = Number($("pp-max").value);
    if (!$("pp-session").value.trim() || $("pp-score").value === "" || !(max > 0) || score > max) return alert("Fill in the session, your mark and the total.");
    state.papers.push({
      unit: $("pp-unit").value, session: $("pp-session").value.trim(), score, max,
      weakTopics: [...document.querySelectorAll("#pp-topics input:checked")].map(i => i.value),
      date: todayStr()
    });
    logActivity({ papers: 1 });
    save();
    $("pp-session").value = ""; $("pp-score").value = "";
    renderPaperTopics(); renderPaperLog();
  });
  $("pp-log").addEventListener("click", (e) => {
    const i = e.target.dataset.del;
    if (i === undefined || !confirm("Remove this paper?")) return;
    state.papers.splice(Number(i), 1); save(); renderPaperLog();
  });
}
