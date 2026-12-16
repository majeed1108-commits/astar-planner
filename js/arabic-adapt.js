/* =======================================================================
   ARABIC LEARNER MODEL: the course adapts to how you learn.
   Everything stays on the phone, in state.arabic.model, and is rebuilt
   from your own answers after every block. It gets sharper as you answer more.

   What it learns, and what it changes:
   1. Your forgetting curve. For each review box it tracks how often you still
      recall a word when it comes back (recent reviews count most). If you recall
      well above the 85% target, gaps stretch (less time on words you know).
      Below it, gaps shrink, so words come back before they're lost.
   2. How many new words you can take at once. New-word batches grow from 6 to 8
      when first recall is strong and shrink to 4 when it's weak.
   3. Your best sitting length. Accuracy early in a sitting is compared with
      accuracy later on. When it drops, the coach suggests ending the sitting there.
   4. Your best time of day: accuracy by morning, afternoon, evening and night.
   5. Speaking or typing: which way you recall better. The goal is conversation,
      so speaking out loud is preferred unless it clearly works worse for you.
   6. Your weak spots (arWeakAreas in arabic.js), weighted towards conversation
      skills. A short drill on the top one is added to every warm-up, and after
      a shaky day the weak-spots session comes before new words.
   Every change it makes is logged in plain words in "How you learn" on the
   Scoreboard, so you can see why the course looks the way it does.
   ======================================================================= */
const AR_MODEL = {
  target: 0.85,          // the recall rate review gaps are tuned to
  decay: 0.97,           // each older review counts 0.97x the next (recent reviews matter most)
  minReviews: 8,         // reviews at a box before its gap is tuned
  multMin: 0.5, multMax: 1.6,
  sittingGap: 20,        // minutes without an answer end a sitting
  minBucket: 20,         // answers needed before a time or length bucket is trusted
  events: 3000           // answers kept for the model
};
const AR_TIMES = [["morning", 5, 12], ["afternoon", 12, 17], ["evening", 17, 21], ["night", 21, 29]];
const AR_LENGTHS = [15, 30, 45, 60];

function arModel() {
  const A = ar();
  const M = (A.model ||= {});
  M.box ||= {}; M.mult ||= {}; M.changes ||= [];
  M.chunk ||= 6;
  A.ev ||= [];
  // Before v6.16 every "I don't know" was logged as a typed answer, so the typed
  // record can't be trusted. Set old typed answers aside (they still count for
  // time of day and sitting length) and let speaking vs typing start again.
  if (!M.idkFix) { for (const e of A.ev) if (e.mode === "type") e.mode = "type-old"; M.mode = null; M.idkFix = 1; }
  return M;
}

/* ---------- Recording ---------- */
// One scored answer: when, what kind, right or not, spoken or typed, minutes into the sitting.
function arEvent(s, ok, extra = {}) {
  const A = ar(), M = arModel(), now = Date.now();
  if (!M.sitting || now - M.sitting.last > AR_MODEL.sittingGap * 60000) M.sitting = { start: now, last: now };
  M.sitting.last = now;
  // "I don't know" is neither spoken nor typed: it counts as a miss, but not against typing.
  const mode = s.t === "mcq" || s.t === "sort" ? "tap" : extra.idk ? "idk" : extra.spoken ? "mic" : "type";
  A.ev.push({ t: now, h: new Date(now).getHours(), m: Math.round((now - M.sitting.start) / 60000), k: s.skill || s.t, src: s.src || arRun?.block || "", mode, ok: ok >= 1 ? 1 : 0 });
  if (A.ev.length > AR_MODEL.events) A.ev = A.ev.slice(-AR_MODEL.events);
}
// A review of a word at a box (its first answer of the day, once it has a schedule).
function arReviewSeen(w, ok) {
  if (!w || !w.box || !w.due) return;
  const M = arModel(), b = String(Math.min(w.box, AR_BOX_DAYS.length - 1)), x = (M.box[b] ||= { n: 0, ok: 0 });
  x.n = x.n * AR_MODEL.decay + 1; x.ok = x.ok * AR_MODEL.decay + (ok ? 1 : 0);
}
// The gap, in days, before a word at this box comes back: the course's gap, tuned to you.
function arGapDays(box) {
  const base = AR_BOX_DAYS[box] || 1;
  const m = arModel().mult[String(box)] || 1;
  return Math.max(1, Math.round(base * m));
}

/* ---------- Learning from the evidence ---------- */
const arAcc = (xs) => xs.length ? xs.reduce((s, e) => s + e.ok, 0) / xs.length : null;
function arModelUpdate() {
  const A = ar(), M = arModel(), ev = A.ev, before = { mult: { ...M.mult }, intake: M.intake, chunk: M.chunk, sit: M.sitMins, time: M.bestTime, mode: M.mode };
  const notes = [];

  // 1. Review gaps per box.
  for (const [b, x] of Object.entries(M.box)) {
    if (x.n < AR_MODEL.minReviews) continue;
    const rate = x.ok / x.n;
    M.mult[b] = Math.round(clamp(1 + (rate - AR_MODEL.target) * 4, AR_MODEL.multMin, AR_MODEL.multMax) * 100) / 100;
    const was = before.mult[b] || 1, now = M.mult[b];
    if (Math.abs(now - was) >= 0.1) {
      const base = AR_BOX_DAYS[Number(b)];
      notes.push(now > was
        ? `You remember words at the ${base}-day stage ${Math.round(rate * 100)}% of the time, above the 85% target, so that gap is now ${arGapDays(Number(b))} days. Less time on words you know.`
        : `Words at the ${base}-day stage are recalled only ${Math.round(rate * 100)}% of the time, so they now come back after ${arGapDays(Number(b))} day${arGapDays(Number(b)) === 1 ? "" : "s"}, before they're lost.`);
    }
  }

  // 2. New-word batch size, from first recall in the new-words block (last 60 answers).
  const first = ev.filter(e => (e.src === "relearn" || e.src === "vocab") && e.k === "vocab").slice(-60);
  if (first.length >= 20) {
    const a = arAcc(first);
    M.chunk = a < 0.55 ? 4 : a < 0.75 ? 5 : a > 0.9 ? 8 : 6;
    if (M.chunk !== before.chunk) notes.push(`First recall of new words is ${Math.round(a * 100)}%, so new words now come in batches of ${M.chunk} before you produce them${M.chunk < before.chunk ? " (smaller batches stick better while recall is low)" : " (you're absorbing them fast)"}.`);
  }

  // 2b. How many new words a day: from how many new words you still recall the next day
  // (first reviews, at the 1-day stage). Words beyond that wait in the queue.
  const nextDay = M.box["1"];
  if (nextDay && nextDay.n >= 6) {
    const r = nextDay.ok / nextDay.n;
    const band = (x) => x < 0.4 ? 10 : x < 0.6 ? 14 : x < 0.75 ? 20 : x < 0.85 ? 26 : null;
    // Only move to a new batch size once recall is clearly past the line (5 points), so a
    // rate hovering at 39-41% doesn't switch it back and forth.
    M.intake = before.intake !== undefined && (band(r - 0.05) === before.intake || band(r + 0.05) === before.intake) ? before.intake : band(r);
    if (M.intake !== before.intake) notes.push(M.intake
      ? `You recalled ${Math.round(r * 100)}% of new words the next day. Words you forget overnight are wasted time, so each new-words block now teaches ${M.intake} at a time. The rest wait in a queue and come first next time. As next-day recall rises, this goes up by itself.`
      : `You're recalling ${Math.round(r * 100)}% of new words the next day, so each block teaches the full day's words again.`);
  }

  // 3. Sitting length: accuracy by minutes into a sitting (produced answers only).
  const prod = ev.filter(e => e.mode !== "tap").slice(-800);
  const byLen = AR_LENGTHS.map((L, i) => { const lo = i ? AR_LENGTHS[i - 1] : 0; const xs = prod.filter(e => e.m >= lo && (i === AR_LENGTHS.length - 1 ? true : e.m < L)); return { L, n: xs.length, a: arAcc(xs) }; });
  M.byLen = byLen;
  const base = byLen[0];
  if (base.n >= AR_MODEL.minBucket) {
    let best = base.L;
    for (const b of byLen.slice(1)) { if (b.n < AR_MODEL.minBucket) break; if (b.a >= base.a - 0.08) best = b.L; else break; }
    M.sitMins = best;
    if (M.sitMins !== before.sit && byLen[1].n >= AR_MODEL.minBucket) notes.push(`Your accuracy holds for about ${best} minutes, then drops. Sittings of about ${best} minutes with a short break between them now get the most out of your time.`);
  }

  // 4. Best time of day.
  const byTime = AR_TIMES.map(([name, a, b]) => { const xs = prod.filter(e => { const h = e.h < 5 ? e.h + 24 : e.h; return h >= a && h < b; }); return { name, n: xs.length, a: arAcc(xs) }; });
  M.byTime = byTime;
  const trusted = byTime.filter(x => x.n >= AR_MODEL.minBucket);
  if (trusted.length >= 2) {
    const top = trusted.slice().sort((x, y) => y.a - x.a)[0], low = trusted.slice().sort((x, y) => x.a - y.a)[0];
    M.bestTime = top.a - low.a >= 0.07 ? top.name : null;
    if (M.bestTime && M.bestTime !== before.time) notes.push(`You get ${Math.round(top.a * 100)}% right in the ${top.name} and ${Math.round(low.a * 100)}% in the ${low.name}. New words and speaking are best in the ${top.name}; keep quick reviews for other times.`);
  }

  // 5. Speaking or typing.
  const mic = prod.filter(e => e.mode === "mic"), typed = prod.filter(e => e.mode === "type");
  M.byMode = { mic: { n: mic.length, a: arAcc(mic) }, type: { n: typed.length, a: arAcc(typed) } };
  if (mic.length >= 15 && typed.length >= 15) {
    // Speaking is the goal, so it wins unless it's clearly worse for you.
    M.mode = arAcc(mic) >= arAcc(typed) - 0.1 ? "mic" : "type";
    const close = Math.abs(arAcc(mic) - arAcc(typed)) <= 0.1;
    if (M.mode !== before.mode) notes.push(M.mode === "mic"
      ? `${close ? "You recall about as well speaking" : "You recall more when speaking"} (${Math.round(arAcc(mic) * 100)}%) ${close ? "as" : "than"} typing (${Math.round(arAcc(typed) * 100)}%), so answer out loud: it trains the conversation itself.`
      : `Typed answers (${Math.round(arAcc(typed) * 100)}%) are well ahead of spoken ones (${Math.round(arAcc(mic) * 100)}%) right now, so type to learn a word, then say it out loud on review.`);
  } else if (!M.mode && typed.length >= 15 && !mic.length && arCanHear()) M.mode = "nudge-mic";

  // 6. Weak spots, re-read after every block.
  const W = arWeakAreas();
  const top = W.skills[0]?.k || null;
  if (top && top !== M.weakTop) notes.push(`Your weakest area is now ${W.skills[0].name} (${W.skills[0].score}%). Every warm-up ends with a short drill on it until it's above 75%.`);
  if (!top && M.weakTop) notes.push(`No skill is under 75% any more. The warm-up goes back to reviews and mistakes only.`);
  M.weakTop = top;

  M.updated = todayStr();
  notes.forEach(text => M.changes.push({ d: todayStr(), text }));
  if (M.changes.length > 40) M.changes = M.changes.slice(-40);
  return notes;
}

/* ---------- Applying it ---------- */
// The warm-up ends with a short drill on your weakest skill (when there is one).
function arWarmDrill() {
  const W = arWeakAreas(), days = arTaughtDays().slice(-3);
  if (!W.skills.length || !days.length) return [];
  const steps = arSkillDrill(W.skills.slice(0, 1), { dlFirst: W.weakDl || "eg", weakDl: W.weakDl, days, scale: 0.6 });
  if (!steps.length) return [];
  return [{ t: "info", html: `<p class="ar-kicker">Your weak spot</p><h3>${escapeHtml(W.skills[0].name)}: ${W.skills[0].score}%</h3><p>A short drill on it, added because it's your weakest area right now. It stops once you're above 75%.</p>` }, ...steps];
}
// One line for the Today screen: how to study today, from what the model has learnt.
function arCoachLine() {
  const M = arModel(), bits = [];
  if (M.sitMins) bits.push(`sittings of about ${M.sitMins} minutes`);
  if (M.bestTime) bits.push(`new material in the ${M.bestTime}`);
  if (M.mode === "mic") bits.push("answer out loud");
  if (M.mode === "type") bits.push("type new words, say them on review");
  if (M.mode === "nudge-mic") bits.push("try answering out loud with the microphone");
  if (!bits.length) return "";
  return `<p class="ar-coachline">${icon("target", 16)}<span><strong>Works best for you:</strong> ${bits.join(", ")}.</span></p>`;
}

/* ---------- How you learn (Scoreboard) ---------- */
function arStyleCard() {
  const A = ar(), M = arModel(), n = A.ev.length;
  const pctOr = (x) => x == null ? "–" : Math.round(x * 100) + "%";
  const gaps = AR_BOX_DAYS.slice(1).map((d, i) => { const b = i + 1, x = M.box[String(b)], m = M.mult[String(b)];
    return x && x.n >= 1 ? `<li>${d}-day stage: recalled ${pctOr(x.ok / x.n)} of ${Math.round(x.n)} reviews${m && m !== 1 ? ` → now ${arGapDays(b)} days` : ""}</li>` : ""; }).join("");
  const W = arWeakAreas();
  return `<section class="ar-card ar-style"><h3>How you learn</h3>
    <p class="muted small">${n ? `Built from your ${n} timed answer${n === 1 ? "" : "s"} on this phone and updated after every block.` : "Your word banks and mistakes already feed it. Timing, sitting length and speaking-vs-typing start learning from your next answer."} It changes your review gaps, new-word batch size and warm-up drill, and gets sharper as you answer more.</p>
    <div class="ar-stats four">
      <div class="ar-stat"><strong>${M.chunk}</strong><span>New words per batch</span><em>4 to 8, from your first recall</em></div>
      <div class="ar-stat"><strong>${M.sitMins ? M.sitMins + " min" : "–"}</strong><span>Best sitting</span><em>${M.sitMins ? "before accuracy drops" : `needs ${AR_MODEL.minBucket}+ answers per stage`}</em></div>
      <div class="ar-stat"><strong>${M.bestTime || "–"}</strong><span>Best time</span><em>${(M.byTime || []).filter(x => x.n).map(x => `${x.name} ${pctOr(x.a)}`).join(" · ") || "learning"}</em></div>
      <div class="ar-stat"><strong>${M.mode === "mic" ? "Speaking" : M.mode === "type" ? "Typing" : "–"}</strong><span>Recall works best</span><em>spoken ${pctOr(M.byMode?.mic.a)} · typed ${pctOr(M.byMode?.type.a)}</em></div></div>
    ${W.skills.length ? `<h4>Weak spots, conversation skills first</h4><ul class="ar-list">${W.skills.slice(0, 4).map(x => `<li><strong>${escapeHtml(x.name)}</strong>: ${x.score}%</li>`).join("")}</ul>` : ""}
    ${gaps ? `<h4>Your forgetting curve</h4><ul class="ar-list">${gaps}</ul>` : `<p class="muted small">Review gaps tune themselves once words come back for review (from tomorrow).</p>`}
    ${M.changes.length ? `<h4>What the coach changed, and why</h4><ul class="ar-list">${M.changes.slice(-6).reverse().map(c => `<li><span class="muted small">${niceDate(c.d)}</span> ${escapeHtml(c.text)}</li>`).join("")}</ul>` : ""}
  </section>`;
}
