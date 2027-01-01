/* =======================================================================
   UI KIT: icons, rings, bars, charts and other shared pieces.
   Charts are plain SVG/HTML (no library), so they work offline. Every chart
   has a tooltip on hover/tap and a "View as table" for screen readers.
   ======================================================================= */
const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const svgIcon = (d, size = 22) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
const ICON_PATHS = {
  coach: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  learn: '<path d="M2 5c3-1 6-1 10 1 4-2 7-2 10-1v14c-3-1-6-1-10 1-4-2-7-2-10-1z"/><path d="M12 6v14"/>',
  practice: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  insights: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
  plan: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12a7 7 0 0 0 .1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>',
  review: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
  redo: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/><path d="M9 12l2 2 4-4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
  book: '<path d="M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h8"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  flame: '<path d="M12 2s1 3-1 6-4 4-4 8a5 5 0 0 0 10 0c0-2-1-3-1-3s0 2-2 2c0 0 2-3 0-7 0 0 0 3-2 3 0 0 3-4 0-9z"/>',
  up: '<path d="M7 17L17 7M9 7h8v8"/>', down: '<path d="M7 7l10 10M17 9v8H9"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>',
  swipe: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M12 15V8M9 10.5L12 7.5l3 3"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'
};
const icon = (name, size) => svgIcon(ICON_PATHS[name] || "", size);

// Mastery (0-1) to the ordinal blue ramp used everywhere: r1 weak ... r4 exam-ready, r0 no evidence.
function masteryClass(m, known = true) { return !known ? "r0" : m >= 0.9 ? "r4" : m >= 0.65 ? "r3" : m >= 0.35 ? "r2" : "r1"; }
const MASTERY_LABEL = { r0: "No evidence yet", r1: "Weak (under 35%)", r2: "Developing (35-64%)", r3: "Secure (65-89%)", r4: "Mastered (90%+)" };
function masteryLegend() {
  return `<div class="legend">${["r1", "r2", "r3", "r4", "r0"].map(c => `<span><i class="sw ${c}"></i>${MASTERY_LABEL[c]}</span>`).join("")}</div>`;
}

// Progress ring. value 0-1.
function ring(value, big, small, { size = 84, stroke = 8, cls = "" } = {}) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, v = clamp(value || 0, 0, 1);
  return `<div class="ring ${cls}" style="width:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
      <circle class="ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"/>
      ${v > 0.001 ? `<circle class="ring-fill" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" stroke-dasharray="${c * v} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/>` : ""}
    </svg>
    <div class="ring-text" style="height:${size}px"><strong>${big}</strong>${small ? `<span>${small}</span>` : ""}</div></div>`;
}

// Prediction range bar on a UMS scale 40-100 with the A (80) and A* (90) lines.
function rangeBar(p, { a2 = false } = {}) {
  const x = (v) => clamp((v - 40) / 60 * 100, 0, 100);
  const tip = `<b>${p.code || p.name}</b><br>Predicted ${Math.round(p.pred ?? p.overall)}% UMS` +
    (p.low !== undefined && !p.official ? `<br>Likely ${Math.round(p.low)}-${Math.round(p.high)}%` : "") + (p.official ? "<br>Official result" : `<br>Confidence: ${p.label}`);
  const val = p.pred ?? p.overall;
  return `<div class="range" data-tip="${escapeHtml(tip)}">
    <div class="range-track">
      <i class="range-line a" style="left:${x(80)}%"></i><i class="range-line astar" style="left:${x(90)}%"></i>
      ${p.low !== undefined && !p.official ? `<span class="range-band" style="left:${x(p.low)}%;width:${Math.max(1, x(p.high) - x(p.low))}%"></span>` : ""}
      <span class="range-dot ${p.official ? "official" : ""} ${val >= (a2 ? 90 : 80) ? "hit" : ""}" style="left:${x(val)}%"></span>
    </div></div>`;
}
const rangeScale = () => `<div class="range-scale" aria-hidden="true"><span style="left:0">40</span><span style="left:${(80 - 40) / 60 * 100}%">A 80</span><span style="left:${(90 - 40) / 60 * 100}%">A* 90</span><span style="left:100%">100</span></div>`;

function confChip(label) { return `<span class="conf conf-${label.toLowerCase()}" title="How much evidence this is based on">${label === "Official" ? "Official" : label + " confidence"}</span>`; }
function gradeBadge(g) { return `<span class="grade grade-${g === "A*" ? "astar" : g === "–" ? "none" : g.toLowerCase()}">${g}</span>`; }

// Line chart: series = [{ name, cls: "s1", points: [{ x: label, y: number, tip }] }]; y from 0-100.
function lineChart(series, { targets = [], xLabels = [], yMin = 0, yMax = 100, aria = "Chart" } = {}) {
  const narrow = window.innerWidth < 600 || document.documentElement.classList.contains("phone");
  const W = narrow ? 340 : 600, H = narrow ? 230 : 230, L = 36, R = 58, T = 12, B = 26;
  const n = Math.max(...series.map(s => s.points.length), 1);
  const x = (i) => L + (n === 1 ? (W - L - R) / 2 : i / (n - 1) * (W - L - R));
  const y = (v) => T + (yMax - clamp(v, yMin, yMax)) / (yMax - yMin) * (H - T - B);
  const ticks = [yMin, yMin + (yMax - yMin) / 4, yMin + (yMax - yMin) / 2, yMin + 3 * (yMax - yMin) / 4, yMax].map(Math.round);
  let svg = ticks.map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${L - 6}" y="${y(v) + 4}" class="tick" text-anchor="end">${v}</text>`).join("");
  targets.forEach(t => svg += `<line x1="${L}" x2="${W - R}" y1="${y(t.y)}" y2="${y(t.y)}" class="target"/><text x="${W - R + 6}" y="${y(t.y) + 4}" class="tick">${t.label}</text>`);
  if (xLabels.length) {
    const every = Math.ceil(xLabels.length / (narrow ? 4 : 6));
    xLabels.forEach((lab, i) => { if (i % every === 0 || i === xLabels.length - 1) svg += `<text x="${x(i)}" y="${H - 6}" class="tick" text-anchor="middle">${escapeHtml(lab)}</text>`; });
  }
  series.forEach(s => {
    const pts = s.points.map((p, i) => ({ ...p, i: p.i ?? i })).filter(p => p.y !== null && p.y !== undefined);
    if (!pts.length) return;
    svg += `<polyline class="line ${s.cls}" points="${pts.map(p => `${x(p.i)},${y(p.y)}`).join(" ")}"/>`;
    svg += pts.map(p => `<circle class="dot ${s.cls}" cx="${x(p.i)}" cy="${y(p.y)}" r="${n > 30 ? 2.5 : 4.5}" data-tip="${escapeHtml(p.tip || `${s.name}: ${Math.round(p.y)}`)}"/>`).join("");
  });
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="${escapeHtml(aria)}">${svg}</svg>`;
}
function seriesLegend(series) {
  return series.length > 1 ? `<div class="legend">${series.map(s => `<span><i class="sw ${s.cls}"></i>${escapeHtml(s.name)}</span>`).join("")}</div>` : "";
}
function tableView(headers, rows) {
  return `<details class="table-view"><summary>View as table</summary><div class="table-scroll"><table><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>` +
    rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("") + "</tbody></table></div></details>";
}

// Weekly column chart: cols = [{ label, value, display, tip }], value 0-max.
function columnChart(cols, max, { goal = null } = {}) {
  const top = Math.max(max, goal || 0, 1);
  const every = cols.length > 8 ? Math.ceil(cols.length / 6) : 1;   // thin out labels on long charts
  return `<div class="vchart" style="grid-template-columns:repeat(${cols.length},minmax(0,1fr))">${cols.map((c, i) => `
    <div class="vcol" data-tip="${escapeHtml(c.tip)}">
      <div class="vbar-wrap">${goal ? `<i class="vgoal" style="bottom:${goal / top * 100}%"></i>` : ""}<div class="vbar ${c.current ? "current" : ""}" style="height:${c.value ? Math.max(3, c.value / top * 100) : 0}%"></div></div>
      <span class="vval">${cols.length > 8 ? "" : c.display}</span><span class="vlabel">${(cols.length - 1 - i) % every === 0 ? escapeHtml(c.label) : ""}</span></div>`).join("")}</div>`;
}

function statTile(value, label, sub = "", trend = null) {
  const t = trend === null || Math.abs(trend) < 0.5 ? "" : `<span class="trend ${trend > 0 ? "up" : "down"}">${icon(trend > 0 ? "up" : "down", 14)}${Math.abs(Math.round(trend))}</span>`;
  return `<div class="stat"><strong>${value}${t}</strong><span>${label}</span>${sub ? `<em>${sub}</em>` : ""}</div>`;
}

// Animate numbers counting up when a screen opens (skipped if reduced motion is on).
function animateCounts(root) {
  if (reducedMotion()) return;
  root.querySelectorAll("[data-count]").forEach(el => {
    const end = Number(el.dataset.count), start = performance.now(), dur = 700;
    const step = (t) => { const k = Math.min(1, (t - start) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

// Segmented controls (Lessons | Topic map, Quiz | Past papers).
function initSegs() {
  document.querySelectorAll(".seg").forEach(seg => seg.addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]");
    if (b) showView(seg.closest("section"), b.dataset.view);
  }));
}
function showView(section, view) {
  section.querySelectorAll(".seg [data-view]").forEach(b => b.setAttribute("aria-selected", b.dataset.view === view));
  section.querySelectorAll("[data-pane]").forEach(p => p.classList.toggle("hidden", p.dataset.pane !== view));
  if (view === "map") renderChecklist();
  if (view === "tutor") renderTutor();
  if (section.id === "tab-insights") INS_VIEWS[view]?.();
  if (view === "papers") { renderPaperLog(); renderResultsForm(); }
  if (view === "technique") renderTechnique();
  if (view === "mock" && typeof renderMock === "function") renderMock();
  if (view === "real" && typeof renderRealPapers === "function") renderRealPapers();
  if (typeof mockChrome === "function") mockChrome();
  if (typeof paperChrome === "function") paperChrome();
}

const listHtml = (items) => "<ul>" + items.map(x => `<li>${escapeHtml(x)}</li>`).join("") + "</ul>";
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
function relDays(d) { return d === 0 ? "today" : d === 1 ? "tomorrow" : `in ${d} days`; }
