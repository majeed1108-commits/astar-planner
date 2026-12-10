/* =======================================================================
   ARABIC PLAY: the game layer. Fun that comes from real learning.
   - Lightning round: 60 seconds, as many of your words as you can produce
     (spoken or typed, no hints). Correct answers chain into a combo that
     multiplies your score; beat your personal best. Every answer counts as a
     real review.
   - XP and levels earned only from recall: an unhinted right answer is
     worth more than a hinted one, a word reaching "mastered" pays a bonus,
     and finishing a day pays most. Opening the app earns nothing.
   - A combo counter in every session.
   Everything is saved in state.arabic.play.
   ======================================================================= */
const AR_LEVELS_XP = [
  [0, "مبتدئ", "First words"], [150, "سائح", "Tourist"], [400, "ضيف", "Guest at the table"], [800, "زبون", "Café regular"],
  [1400, "جار", "Neighbour"], [2200, "صاحب", "Friend of the family"], [3300, "ابن البلد", "Local"], [4800, "حكواتي", "Storyteller"],
  [6800, "طليق", "Fluent"], [9500, "زي أهل البلد", "Like a native"]
];
const AR_PLAY = { lightningSecs: 60, comboStep: 2, comboMax: 10 };

function arPlay() { const A = ar(); const P = (A.play ||= { xp: 0, best: 0, runs: 0 }); P.day ||= {}; return P; }
function arLevelOf(xp) {
  let i = 0; while (i + 1 < AR_LEVELS_XP.length && xp >= AR_LEVELS_XP[i + 1][0]) i++;
  const [from, ar_, en] = AR_LEVELS_XP[i], next = AR_LEVELS_XP[i + 1];
  return { n: i + 1, ar: ar_, en, from, to: next ? next[0] : null, frac: next ? (xp - from) / (next[0] - from) : 1 };
}
function arAddXp(n, why) {
  const P = arPlay(), before = arLevelOf(P.xp).n;
  P.xp += n; P.day[todayStr()] = (P.day[todayStr()] || 0) + n;
  const L = arLevelOf(P.xp);
  if (L.n > before) setTimeout(() => toast(`Level ${L.n}: ${L.en} (${L.ar}). You earned it with real recall.`), 300);
  return n;
}
// Called for every scored answer (from arRecord).
function arPlayAward(s, ok) {
  if (!arRun) return;
  const R = arRun;
  if (ok >= 1) {
    R.combo = (R.combo || 0) + (s.hint ? 0 : 1);
    R.bestCombo = Math.max(R.bestCombo || 0, R.combo);
    const base = s.t === "speakq" ? 12 : s.hint ? 4 : s.t === "mcq" || s.t === "sort" ? 3 : 10;
    const bonus = Math.min(AR_PLAY.comboMax, Math.max(0, (R.combo - 1) * AR_PLAY.comboStep));
    R.xp = (R.xp || 0) + arAddXp(base + (s.hint ? 0 : bonus));
    // A word reaching "mastered" (two separate days and used in a sentence)
    for (const [d, id] of s.ids || []) for (const dl of ["eg", "lv"]) {
      const w = ar().words[arWordKey(d, id, dl)];
      if (w && arWordStatus(w) === "mastered" && !w.masteredXp) { w.masteredXp = todayStr(); R.xp += arAddXp(25); }
    }
  } else R.combo = 0;
}
const arComboHtml = () => arRun?.combo >= 3 ? `<span class="ar-combo" aria-label="Combo ${arRun.combo}">×${arRun.combo} combo</span>` : "";

/* ---------- Lightning round ---------- */
function arLightningPool() {
  const A = ar(), t = todayStr(), pool = [];
  for (const it of arAllItems(A.day)) {
    if (!arIntroduced(it)) continue;
    for (const dl of ["eg", "lv"]) {
      if (it.shared && dl === "lv") continue;
      const w = A.words[arWordKey(it.day, it.id, dl)]; if (!w) continue;
      // due and shaky words first, then the rest
      const pri = (w.due && w.due <= t ? 3 : 0) + Math.min(3, (w.w || 0) - w.p.length) + Math.random();
      pool.push({ it, dl, pri });
    }
  }
  return pool.sort((a, b) => b.pri - a.pri).slice(0, 60);
}
let _arTick = null;
function arStartLightning() {
  const pool = arLightningPool();
  if (pool.length < 4) { toast("Finish a new-words block first: the lightning round uses words you've learnt."); return; }
  const steps = arShuffle(pool.slice(0, 40)).map(({ it, dl }) => arProduceStep(it, dl, { day: it.day, src: "lightning" }));
  arStartBlock("warm", { practice: true, title: "Lightning round", steps: [...steps, ...steps.map(x => ({ ...x }))] });
  arRun.lightning = { end: Date.now() + AR_PLAY.lightningSecs * 1000, score: 0, right: 0, tries: 0 };
  clearInterval(_arTick);
  _arTick = setInterval(() => {
    const L = arRun?.lightning; if (!L) { clearInterval(_arTick); return; }
    const left = Math.max(0, Math.ceil((L.end - Date.now()) / 1000));
    const el = document.getElementById("ar-timer"); if (el) { el.textContent = left + "s"; el.classList.toggle("low", left <= 10); }
    if (left <= 0) arEndLightning();
  }, 250);
  arRenderStage();
}
function arLightningRecord(s, ok) {
  const L = arRun?.lightning; if (!L) return;
  L.tries++;
  if (ok >= 1) { L.right++; L.score += 10 * Math.min(5, 1 + Math.floor((arRun.combo || 0) / 3)); }
  const at = arRun.i;
  setTimeout(() => { if (arRun?.lightning && arRun.i === at) { arRun.i++; arRenderStage(); } }, ok >= 1 ? 450 : 1700);
}
function arEndLightning() {
  clearInterval(_arTick);
  const R = arRun, L = R?.lightning; if (!L) return;
  const P = arPlay(), newBest = L.score > (P.best || 0), prevBest = P.best || 0;
  P.runs++; if (newBest) P.best = L.score;
  if (L.right >= 5) R.xp = (R.xp || 0) + arAddXp(15);
  if (typeof arModelUpdate === "function") arModelUpdate();
  save();
  arRun = { block: "report", day: R.day, steps: [], i: 0, results: [], started: Date.now(), title: "Lightning round" };
  $("arabic").innerHTML = `<div class="ar-stage"><div class="ar-stage-top"><button class="btn ghost ar-x" data-arclose="1" aria-label="Close">${svgIcon('<path d="M6 6l12 12M18 6L6 18"/>', 20)}</button><span class="ar-kicker">Lightning round</span></div>
    <div class="ar-step ar-report ar-lightning-end">
      ${newBest ? `<p class="ar-kicker gold">New personal best</p>` : ""}
      <p class="ar-big">${L.score}<span> points</span></p>
      <p>${L.right} of ${L.tries} right in ${AR_PLAY.lightningSecs} seconds · best combo ×${R.bestCombo || 0} · +${R.xp || 0} XP</p>
      <p class="muted">${newBest ? (prevBest ? `Up from ${prevBest}.` : "Your first score to beat.") : `Your best is ${P.best}. ${P.best - L.score <= 30 ? "So close." : "Due and shaky words come first, so it gets easier as they stick."}`}</p>
      <div class="row"><button class="btn primary" data-arlightning="1">Go again</button><button class="btn" data-arclose="1">Done</button></div></div></div>`;
  window.scrollTo(0, 0);
}
function arLightningCard() {
  const P = arPlay(), n = arLightningPool().length;
  if (n < 4) return "";
  return `<section class="ar-card ar-play"><div><h3>Lightning round</h3>
    <p class="muted">60 seconds. Say or type as many of your words as you can. Combos multiply your score. ${P.best ? `Your best: <strong>${P.best}</strong>.` : "Set your first score."} Every answer counts as a real review.</p></div>
    <button class="btn primary" data-arlightning="1">Play</button></section>`;
}
function arLevelChip() {
  const P = arPlay(), L = arLevelOf(P.xp);
  return `<span class="ar-chip" title="${P.xp} XP${L.to ? `, ${L.to - P.xp} to the next level` : ""}">Lv ${L.n} · ${escapeHtml(L.en)}</span>`;
}
function arLevelCard() {
  const P = arPlay(), L = arLevelOf(P.xp), today = P.day[todayStr()] || 0;
  return `<section class="ar-card ar-levelcard"><div class="row between"><div><p class="ar-kicker">Level ${L.n}</p><h3><span lang="ar">${escapeHtml(L.ar)}</span> · ${escapeHtml(L.en)}</h3></div><strong>${P.xp} XP</strong></div>
    <div class="progress"><span style="width:${Math.round(L.frac * 100)}%"></span></div>
    <p class="muted small">${L.to ? `${L.to - P.xp} XP to ${escapeHtml(AR_LEVELS_XP[L.n][2])}. ` : ""}Today: +${today} XP. XP comes only from recall: 10 for a word without a hint, 4 with one, 12 for a spoken answer, combo bonuses, 25 when a word is mastered.</p></section>`;
}
