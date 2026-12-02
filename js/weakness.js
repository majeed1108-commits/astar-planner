/* =======================================================================
   RECURRING WEAKNESSES: patterns in your answers that keep coming back.

   Four detectors, all from your own evidence in the last 60 days:
   1. Points: weak answers (under 65%) on two or more different days, and
      still weak the last time.
   2. Topics: several points in one topic that are weak, or keep failing.
   3. Question types: a command-word type (calculations, explain, compare...)
      where you score well below your average on everything else.
   4. Past papers: a topic where you dropped marks in two or more papers.
   Each one says what the evidence is and gives a focused practice set.
   ======================================================================= */
const WEAK = { days: 60, weakPct: 65, minKind: 6, kindGap: 12, topicMin: 2 };

// The type of question an answer came from (null when it isn't known, e.g. older answers).
function answerKind(id, e) {
  if (e.s === "mcq" || e.k === "mcq") return "mcq";   // k: a multiple-choice answer inside a mock
  if (e.c || e.s === "card") return "card";
  const q = e.q !== undefined ? LESSONS[id]?.questions[e.q] : null;
  return q ? qKindOf(q) : null;
}

// Accuracy by question type over a window: { kind: { n, pct } } plus everything combined.
function kindStats(days = WEAK.days, subjectKey = null) {
  const since = addDays(todayStr(), -days), by = {}, all = [];
  for (const [id, h] of Object.entries(state.history)) {
    const p = pointInfo(id);
    if (!p || (subjectKey && p.subjectKey !== subjectKey)) continue;
    for (const e of h) {
      if (e.d < since) continue;
      all.push(e.p);
      const k = answerKind(id, e);
      if (k) (by[k] ||= []).push(e.p);
    }
  }
  const stats = Object.fromEntries(Object.entries(by).map(([k, ps]) => [k, { n: ps.length, pct: mean(ps), sum: ps.reduce((a, b) => a + b, 0) }]));
  return { by: stats, overall: all.length ? mean(all) : null, n: all.length };
}

function recurringWeaknesses(limit = 6, subjectKey = null) {
  const since = addDays(todayStr(), -WEAK.days), out = [];
  const inScope = (p) => p && LESSONS[p.id] && (!subjectKey || p.subjectKey === subjectKey) && urgency(p.unit.code) > 0;

  // 1. Points that keep coming back.
  const pointHits = [];
  for (const [id, h] of Object.entries(state.history)) {
    const p = pointInfo(id);
    if (!inScope(p)) continue;
    const recent = h.filter(e => e.d >= since);
    const weakDays = [...new Set(recent.filter(e => e.p < WEAK.weakPct).map(e => e.d))];
    const last = recent[recent.length - 1];
    if (weakDays.length >= 2 && last && last.p < WEAK.weakPct)
      pointHits.push({ id, p, days: weakDays.length, last: last.p, avg: mean(recent.map(e => e.p)) });
  }
  pointHits.forEach(x => out.push({
    type: "point", key: "point:" + x.id, ids: [x.id], severity: x.days * (1 - x.avg / 100) * 1.2 * examWeight(x.id),
    title: LESSONS[x.id].title, where: `${x.p.unit.code} · ${x.p.topic.title}`,
    detail: `Weak on ${x.days} different days (latest ${x.last}%, average ${Math.round(x.avg)}%).`,
    action: "Re-learn it, then answer its questions again"
  }));

  // 2. Topics with several weak points.
  const byTopic = {};
  for (const [id, h] of Object.entries(state.history)) {
    const p = pointInfo(id);
    if (!inScope(p)) continue;
    const recent = h.filter(e => e.d >= since);
    if (!recent.length) continue;
    const t = byTopic[p.topic.id] ||= { topic: p.topic, unit: p.unit, weak: [], seen: 0, ps: [] };
    t.seen++; t.ps.push(...recent.map(e => e.p));
    if (mean(recent.map(e => e.p)) < WEAK.weakPct) t.weak.push(id);
  }
  for (const t of Object.values(byTopic)) {
    if (t.weak.length < WEAK.topicMin || t.weak.length / t.seen < 0.4) continue;
    out.push({
      type: "topic", key: "topic:" + t.topic.id, ids: t.weak, severity: t.weak.length * (1 - mean(t.ps) / 100) * 1.5,
      title: t.topic.title, where: t.unit.code,
      detail: `${t.weak.length} of the ${t.seen} points you've practised here are under ${WEAK.weakPct}% (average ${Math.round(mean(t.ps))}%).`,
      action: "Practise the weak points in this topic together"
    });
  }

  // 3. Question types you do worse on than everything else.
  const ks = kindStats(WEAK.days, subjectKey);
  for (const [k, s] of Object.entries(ks.by)) {
    if (k === "card" || s.n < WEAK.minKind) continue;
    const otherN = ks.n - s.n;
    if (otherN < WEAK.minKind) continue;
    const others = (ks.overall * ks.n - s.sum) / otherN;
    if (s.pct > others - WEAK.kindGap || s.pct >= 75) continue;
    out.push({
      type: "kind", key: "kind:" + k, kind: k, ids: [], severity: (others - s.pct) / 10 * Math.min(1.5, s.n / 10),
      title: KIND_INFO[k].label, where: "question type",
      detail: `${Math.round(s.pct)}% on ${s.n} ${KIND_INFO[k].label.toLowerCase()} answers, against ${Math.round(others)}% on everything else.`,
      action: KIND_INFO[k].tip
    });
  }

  // 4. Topics where marks were dropped in two or more past papers.
  const paperFlags = {};
  for (const pp of state.papers) {
    const flagged = new Set(pp.weakTopics || []);
    for (const [tid, tm] of Object.entries(pp.topicMarks || {})) if (tm.of > 0 && tm.got / tm.of < 0.6) flagged.add(tid);
    flagged.forEach(tid => (paperFlags[tid] ||= []).push(pp.session || pp.date || "a paper"));
  }
  for (const [tid, sessions] of Object.entries(paperFlags)) {
    if (sessions.length < 2) continue;
    const u = allUnits().find(x => x.topics.some(t => t.id === tid)), topic = u?.topics.find(t => t.id === tid);
    if (!topic || (subjectKey && u.subjectKey !== subjectKey) || urgency(u.code) === 0) continue;
    out.push({
      type: "paper", key: "paper:" + tid, ids: topic.points.map((_, i) => tid + "." + i).filter(id => LESSONS[id]),
      severity: sessions.length * 1.3, title: topic.title, where: `${u.code} · past papers`,
      detail: `Marks dropped here in ${sessions.length} papers (${sessions.slice(-3).join(", ")}).`,
      action: "Practise the points in this topic you're least sure of"
    });
  }

  // A topic already listed makes its individual points redundant.
  const topicIds = new Set(out.filter(w => w.type === "topic" || w.type === "paper").map(w => w.key.split(":")[1]));
  return out.filter(w => w.type !== "point" || !topicIds.has(pointInfo(w.ids[0]).topic.id))
    .sort((a, b) => b.severity - a.severity).slice(0, limit);
}

// The practice set for a weakness: what startQuiz needs.
function weaknessQuiz(w) {
  if (w.type === "kind") return { mode: "smart", kind: w.kind, length: 6 };
  return { mode: "smart", pointIds: w.ids, length: Math.min(8, Math.max(4, w.ids.length * 2)) };
}

function weaknessList(items, { compact = false } = {}) {
  return `<ul class="list weak-list">${items.map(w => `
    <li><div class="grow-1"><span class="pill weak-${w.type}">${{ point: "Point", topic: "Topic", kind: "Question type", paper: "Past papers" }[w.type]}</span>
        <strong>${escapeHtml(w.title)}</strong> <span class="muted">${escapeHtml(w.where)}</span>
        <p class="weak-detail">${escapeHtml(w.detail)}${compact ? "" : ` ${escapeHtml(w.action)}${/[.!]$/.test(w.action) ? "" : "."}`}</p></div>
      <button class="chip-btn" data-fix="${escapeHtml(w.key)}">Fix it</button></li>`).join("")}</ul>`;
}
function startWeaknessQuiz(key) {
  const w = recurringWeaknesses(50).find(x => x.key === key);
  if (w) startQuiz({ ...weaknessQuiz(w), actionKey: pendingAction?.key?.endsWith("recurring:" + key) ? pendingAction.key : null });
}
