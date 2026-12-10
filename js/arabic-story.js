/* =======================================================================
   ARABIC STORIES: two ongoing series where you play Sam and speak.
   - "Cairo" with Kariim (Egyptian) and "The Levant" with Raami (Levantine):
     one episode per course day, built from that day's dialogue. Your
     partner's lines play out loud; when it's Sam's turn you say the line
     yourself (the English is your cue; the opening letters help the first
     time). Every line you say is marked by sound.
   - With an AI key, "What happens next?" continues the story live from
     where the episode ended: the character improvises a new scene with
     the words you've learnt, corrects you as you go and ends on a hook.
   - Each episode ends with a teaser for the next one. Episodes unlock as
     the course reaches their day; you can replay any of them.
   Saved in state.arabic.story.
   ======================================================================= */
const arAiOn = () => typeof aiOn === "function" && aiOn();
const AR_SERIES = { eg: { name: "Cairo", ar: "القاهرة", host: "Kariim" }, lv: { name: "The Levant", ar: "الشام", host: "Raami" } };

function arStory() { const A = ar(); const S = (A.story ||= { seen: {}, last: {} }); S.seen ||= {}; S.last ||= {}; return S; }
const arEpKey = (dl, d) => `${dl}:${d}`;
// Episodes you can watch: every course day up to the one you're on.
function arEpisodes(dl) {
  const out = [];
  for (let d = 1; d <= ar().day; d++) if (AR_DAYS[d]?.listen?.[dl]) out.push({ d, dl, title: AR_DAYS[d].listen[dl].title, seen: arStory().seen[arEpKey(dl, d)] ?? null });
  return out;
}
function arNextEpisode() {
  for (const dl of ["eg", "lv"]) { const e = arEpisodes(dl).find(x => x.seen === null); if (e) return e; }
  return null;
}

// A spoken or typed line against the script: by sound for Arabic, and generous on long
// sentences: most of the words, in the right dialect, is a pass.
function arStoryCheck(cands, line) {
  const answers = [line.ar, line.tr];
  let best = null;
  const rank = { ok: 3, close: 2, mixed: 1, wrong: 0 };
  for (const c of cands) {
    let r = AR_RE.test(c) && typeof arSpokenCheck === "function" ? arSpokenCheck([c], answers) : { res: arCheck(c, answers).res, said: c };
    if (rank[r.res] < 2) {
      const want = (AR_RE.test(c) ? arPhon(line.ar) : arNormTr(line.tr)).split(" ").filter(w => w.length > 1);
      const got = new Set((AR_RE.test(c) ? arPhon(c) : arNormTr(c)).split(" "));
      const share = want.length ? want.filter(w => got.has(w)).length / want.length : 0;
      if (share >= 0.6) r = { res: "close", said: c };
    }
    if (!best || rank[r.res] > rank[best.res]) best = { ...r, said: c };
  }
  return best || { res: "wrong", said: "" };
}

function arEpisodeSteps(dl, d) {
  const C = AR_DAYS[d], L = C.listen[dl], replay = arStory().seen[arEpKey(dl, d)] != null, eng = arEnglishLevel(ar().day);
  const host = C.speak?.[dl]?.partner || AR_SERIES[dl].host;
  const prev = arEpisodes(dl).filter(e => e.d < d).slice(-1)[0];
  const steps = [{ t: "info", html: `<p class="ar-kicker">${escapeHtml(AR_SERIES[dl].name)} · Episode ${d}</p><h3>${escapeHtml(L.title)}</h3>
    ${prev ? `<p class="muted small">Previously: ${escapeHtml(prev.title)}.</p>` : ""}
    <p>You're Sam. ${escapeHtml(host)}'s lines play out loud; when it's your turn, <strong>say your line</strong>${arCanHear() ? " (tap the microphone)" : " (type it)"}. The English is your cue${replay ? "." : ", and the first letters help this first time."} Get it roughly right and the story moves on.</p>` }];
  let last = null;
  L.lines.forEach((l, i) => {
    if (l.s === "Sam") steps.push({ t: "produce", story: true, dl, prompt: l.en, answers: [l.ar, l.tr], others: [], show: { ar: l.ar, tr: l.tr }, ids: [], src: "story", skill: "speak", hint: replay ? 0 : 1, ctxLine: last });
    else { const st = { t: "line", dl, l, eng: eng.key }; steps.push(st); last = l; }
  });
  const next = AR_DAYS[d + 1]?.listen?.[dl];
  steps.push({ t: "info", html: `<p class="ar-kicker">End of episode ${d}</p><h3>${next ? `Next time: ${escapeHtml(next.title)}` : "To be continued…"}</h3>
    ${next && d + 1 > ar().day ? `<p class="muted">Unlocks with Day ${d + 1}.</p>` : ""}
    ${arAiOn() ? `<p>Find out what happens straight after this scene: ${escapeHtml(host)} carries on the story live, with the words you know.</p><button class="btn" data-arstorycont="${dl}:${d}">What happens next?</button>` : `<p class="muted small">With an AI key in Settings, ${escapeHtml(host)} can carry the story on live after each episode.</p>`}`, epEnd: { dl, d } });
  return steps;
}
function arStartEpisode(dl, d) {
  arStartBlock("story", { practice: true, title: `${AR_SERIES[dl].name} · Episode ${d}`, steps: arEpisodeSteps(dl, d) });
  arRun.episode = { dl, d };
}
// Called when an episode's steps are done (from arFinishBlock's practice path).
function arEpisodeDone(R) {
  const E = R.episode; if (!E) return;
  const S = arStory(), mine = R.results, score = mine.length ? Math.round(mean(mine.map(r => r.ok)) * 100) : 100;
  const first = S.seen[arEpKey(E.dl, E.d)] == null;
  S.seen[arEpKey(E.dl, E.d)] = Math.max(score, S.seen[arEpKey(E.dl, E.d)] || 0);
  S.last[E.dl] = { d: E.d, at: todayStr() };
  if (first && typeof arAddXp === "function") arAddXp(20);
  return score;
}
// The live continuation: a story scene with the AI partner.
function arStoryScenario(dl, d) {
  const L = AR_DAYS[d].listen[dl], tail = L.lines.slice(-3).map(l => `${l.s}: ${l.tr} (${l.en})`).join("\n");
  const titles = arEpisodes(dl).filter(e => e.d <= d).slice(-4).map(e => e.title).join("; ");
  return `This is a live continuation of an ongoing comedy-drama series. Episodes so far: ${titles}. The last scene, "${L.title}", ended like this:\n${tail}\nPick up straight after it, in character, as the same friend. Make something happen: a small surprise, a funny problem or a decision the learner (Sam) must help with, so they have to speak to move it on. Keep it to the learner's level and reuse the course words. After about 6 replies, end your last message on a cliffhanger.`;
}
function arStoryContinue(dl, d) {
  if (!arAiOn()) { toast("Add an AI key in Settings for live story scenes."); return; }
  arStartBlock("speak", { practice: true, day: d, title: `${AR_SERIES[dl].name} · What happens next`, steps: [{ t: "chat", dl, day: d, minTurns: 6, scenario: arStoryScenario(dl, d) }] });
}

/* ---------- Views ---------- */
function arStoryCard() {
  const e = arNextEpisode(); if (!e) return "";
  return `<section class="ar-card ar-play"><div><p class="ar-kicker">${escapeHtml(AR_SERIES[e.dl].name)} · Episode ${e.d}</p><h3>${escapeHtml(e.title)}</h3>
    <p class="muted">You play Sam and say your lines out loud. About 3 minutes.</p></div>
    <button class="btn primary" data-arep="${e.dl}:${e.d}">Watch and speak</button></section>`;
}
function arStoriesView() {
  const S = arStory();
  return ["eg", "lv"].map(dl => {
    const eps = arEpisodes(dl), next = AR_DAYS[ar().day + 1]?.listen?.[dl];
    return `<section class="ar-card"><div class="row between"><h3>${arDlChip(dl)} ${escapeHtml(AR_SERIES[dl].name)}</h3>${S.last[dl] && arAiOn() ? `<button class="chip-btn" data-arstorycont="${dl}:${S.last[dl].d}">What happens next?</button>` : ""}</div>
      <ol class="ar-eps">${eps.map(e => `<li><button class="ar-ep ${e.seen !== null ? "seen" : ""}" data-arep="${dl}:${e.d}"><span>Ep ${e.d}</span><strong>${escapeHtml(e.title)}</strong><em>${e.seen !== null ? `${e.seen}%` : "New"}</em></button></li>`).join("")}
      ${next ? `<li><div class="ar-ep locked"><span>Ep ${ar().day + 1}</span><strong>${escapeHtml(next.title)}</strong><em>Day ${ar().day + 1}</em></div></li>` : ""}</ol></section>`;
  }).join("");
}
function arLineHtml(s) {
  const show = s.showEn || s.eng === "full";
  return `${arDlChip(s.dl)}<div class="ar-bubble partner"><span class="ar-who">${escapeHtml(s.l.s)}</span>${arShow({ ar: s.l.ar, tr: s.l.tr }, s.dl, { big: true, hideTr: s.eng !== "full" && !s.showTr })}
    ${show ? `<span class="ar-bubble-en">${escapeHtml(s.l.en)}</span>` : `<button class="chip-btn" data-arlinehelp="1">Help</button>`}</div>
    <div class="row"><button class="btn ghost" data-arlineplay="1">${arSpeakerIcon()} Again</button><button class="btn primary ar-go" data-arnextstep="1">Next</button></div>`;
}
