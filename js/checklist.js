/* =======================================================================
   SPEC CHECKLIST: every learning point, rated 1-4
   ======================================================================= */

// Coloured bar showing the mix of ratings (light blue = weak, dark blue = exam-ready).
function ratingCounts(points) {
  const counts = [0, 0, 0, 0, 0];
  points.forEach(id => counts[state.ratings[id] || 0]++);
  return counts;
}
function barHtml(counts) {
  const total = counts.reduce((a, b) => a + b, 0) || 1;
  const tip = [1, 2, 3, 4, 0].map(r => `${RATING_LABEL[r]}: ${counts[r]}`).join("<br>");
  return `<div class="bar" data-tip="${escapeHtml(tip)}">` + [1, 2, 3, 4, 0].filter(r => counts[r]).map(r =>
    `<span class="r${r}" style="width:${counts[r] / total * 100}%"></span>`).join("") + "</div>";
}

function renderChecklist() {
  const subject = board().subjects[state.subject];
  $("subject-select").value = state.subject;
  $("spec-source").innerHTML =
    `${escapeHtml(subject.name)} (${subject.code}). Points are paraphrased for revision. ` +
    `Check exact wording in the <a href="${subject.specUrl}" target="_blank" rel="noopener">official specification</a>.`;

  // Keep open sections open when redrawing.
  const open = new Set([...document.querySelectorAll("#checklist details[open]")].map(d => d.dataset.key));

  $("checklist").innerHTML = subject.units.map(unit => {
    const unitIds = unit.topics.flatMap(t => t.points.map((_, i) => `${t.id}.${i}`));
    const topicsHtml = unit.topics.map(topic => {
      const ids = topic.points.map((_, i) => `${topic.id}.${i}`);
      const points = topic.points.map((text, i) => {
        const key = ids[i], current = state.ratings[key] || 0;
        const buttons = [1, 2, 3, 4].map(r =>
          `<button data-key="${key}" data-r="${r}" class="${current === r ? "on r" + r : ""}" aria-label="${RATING_LABEL[r]}" data-tip="${RATING_LABEL[r]}">${r}</button>`).join("");
        const due = isDue(key) ? `<span class="pill due">Review due</span>` : "";
        const learn = LESSONS[key] ? `<button class="chip-btn" data-learn="${key}">Learn</button>` : "";
        return `<div class="point"><span>${escapeHtml(text)} ${due}</span><div class="rating">${learn}${buttons}</div></div>`;
      }).join("");
      return `<details class="topic" data-key="${topic.id}" ${open.has(topic.id) ? "open" : ""}>
                <summary><span>${escapeHtml(topic.title)}</span>${barHtml(ratingCounts(ids))}</summary>${points}</details>`;
    }).join("");
    return `<details class="card unit" data-key="${unit.code}" ${open.has(unit.code) ? "open" : ""}>
              <summary><div><h3>${escapeHtml(unit.title)}</h3><span class="muted">Paper ${unit.code} · ${readiness(unitIds.map(pointInfo))}% ready</span></div>${barHtml(ratingCounts(unitIds))}</summary>
              ${topicsHtml}</details>`;
  }).join("");
}

function initChecklist() {
  $("subject-select").innerHTML = Object.entries(board().subjects).map(([k, s]) =>
    `<option value="${k}">${escapeHtml(s.name)}</option>`).join("");
  $("subject-select").addEventListener("change", (e) => { state.subject = e.target.value; save(); renderChecklist(); });
  $("checklist").addEventListener("click", (e) => {
    if (e.target.dataset.learn) return openLesson(e.target.dataset.learn);
    const btn = e.target.closest(".rating button[data-r]");
    if (!btn) return;
    const key = btn.dataset.key, r = Number(btn.dataset.r);
    if (state.ratings[key] === r) delete state.ratings[key]; else state.ratings[key] = r;
    save();
    renderChecklist();
  });
}
