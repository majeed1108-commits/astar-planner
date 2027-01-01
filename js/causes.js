/* =======================================================================
   CAUSES: why marks were lost (v6.55). The engine only.

   This file knows nothing about subjects, lessons or the app's saved data: it
   takes plain facts about one answer and returns the likeliest cause, so the
   same engine can be used for any subject with a mark scheme. js/lost-marks.js
   collects the facts from this app and changes the route.

   Four causes, each needing a different fix:
     know  the idea or the method wasn't there            -> learn it again, then recall it
     calc  right method, slip in the working              -> new numbers, and a check at the end
     read  answered something other than what was asked   -> read the command before writing
     word  knew it, but not in words that earn the mark   -> exact terms, one point per mark

   Where they come from: Newman's error analysis (reading, comprehension,
   transformation, process skills, encoding). Choosing the wrong method
   ("transformation") was the largest group in both samples reported by
   Ellerton & Clements (1996), so it counts as a gap in knowledge here, and a
   "slip" that keeps coming back on the same point is treated as one too.
   Examiner reports name the same four: see the README.

   It is a best guess from clues, never a certainty. When the clues don't settle
   it, `c` is null and the app asks. What the student says always wins, and
   their answers tilt later guesses (`counts`).
   ======================================================================= */
const CAUSES = {
  know: { label: "Didn't know it", name: "Knowledge gaps" },
  calc: { label: "Calculation slip", name: "Calculation slips" },
  read: { label: "Misread the question", name: "Misread questions" },
  word: { label: "Exam wording", name: "Exam wording" }
};
const CAUSE_KEYS = Object.keys(CAUSES);
const CAUSE = {
  sure: 0.55,       // the likeliest cause needs this share to be shown as a guess
  clue: 1,          // and at least this much evidence of its own
  priorN: 8,        // how many of the student's own answers it takes to tilt a guess
  days: 30,         // the window the route looks at
  minQs: 3,         // questions with the same cause before it is called a pattern
  minShare: 0.34,   // and its share of the marks lost
  restDays: 3       // days between two sets on the same cause
};
// The reason shown next to a guess. Kept as codes in the saved data.
const CAUSE_WHY = {
  empty: "Nothing was written, so there was nothing to give a mark for.",
  rev: "One point looks the wrong way round, such as rises where it should fall.",
  none: "None of the key ideas in the mark scheme show up in your answer.",
  gap: "The points you missed don't show up in your answer at all.",
  method: "The answer was wrong and no method marks were earned.",
  start: "There's no working that earns a method mark, so choosing the method looks like the gap.",
  guess: "You said you were guessing.",
  power: "Your digits are right, but the answer is out by a power of ten. Check units and prefixes.",
  sign: "The number is right but the sign is wrong.",
  unit: "The number is right but the unit is missing or wrong.",
  round: "Your answer is very close, so it looks like rounding too early or a small slip.",
  slip: "You earned method marks, but the final number is wrong.",
  other: "You wrote plenty about this topic, but not what this question asked for.",
  part: "You answered only part of what was asked.",
  pairs: "It asks you to compare, and nothing in your answer puts the two side by side.",
  reasons: "It asks for reasons, and nothing in your answer links with because, so or which means.",
  terms: "You have some of the right words, but not enough for the mark.",
  few: "You made fewer points than there were marks.",
  shown: "Your final answer is right, so the marks went on working or wording that wasn't shown.",
  knew: "You've got this right on other days."
};

/* How a wrong final number differs from the right one. Null when it gives no clue. */
function numberSlip(got, want) {
  if (!Number.isFinite(got) || !Number.isFinite(want) || !got || !want) return null;
  const r = got / want;
  if (Math.abs(r + 1) < 0.01) return "sign";
  const p = Math.log10(Math.abs(r)), k = Math.round(p);
  if (r > 0 && k !== 0 && Math.abs(k) <= 12 && Math.abs(p - k) < 0.005) return "power";
  return r > 0.93 && r < 1.07 ? "round" : null;
}

/* The likeliest cause of the marks lost on one answer.
   f = {
     empty      nothing written
     got, max   marks
     numeric    the question is a calculation
     final      "right" | "wrong" | "power" | "sign" | "unit" | "round" | "part" | null (not known)
     near       for each lost mark that is in words: the share of its key terms in the answer, 0 to 1
     rev        a lost point is there the wrong way round
     words      words in the answer
     topic      how many of the topic's own terms are in it, leaving out any the question gave
     ask        "compare" | "explain" | null: what the command word asks for
     linked     the answer has words that link or compare as asked
     knew       days before today on which this idea was answered well
     sure       1 guessing, 2 fairly sure, 3 sure, or null
   }
   counts = { know, calc, read, word }: what the student has said before.
   Returns { c: cause or null, top: likeliest cause, p: its share, why: [codes] }. */
function diagnoseCause(f, counts = {}) {
  if (f.empty) return { c: "know", top: "know", p: 1, why: ["empty"] };
  const score = { know: 0, calc: f.numeric ? 0 : -9, read: 0, word: 0 }, why = { know: [], calc: [], read: [], word: [] };
  const add = (c, n, code) => { score[c] += n; if (code && n > 0) why[c].push([n, code]); };
  const near = f.near?.length ? f.near.reduce((a, b) => a + b, 0) / f.near.length : null;
  const share = f.max ? f.got / f.max : 0, wrong = ["wrong", "power", "sign", "unit", "round"].includes(f.final);

  if (f.rev) add("know", 1.6, "rev");
  if (f.sure === 1) add("know", 0.9, "guess");
  if (f.knew >= 2) { add("know", -0.8); add("word", 0.5, "knew"); if (f.numeric) add("calc", 0.4, "knew"); }

  if (f.numeric) {
    if (["power", "sign", "unit", "round"].includes(f.final)) add("calc", 3, f.final);
    else if (f.final === "wrong") f.got > 0 ? add("calc", 2, "slip") : add("know", 1.8, "method");
    else if (f.final === "right") { add("calc", -3); add("know", -1.5); add("word", 2, "shown"); }
    else if (!f.final && !f.got) add("know", 1.6, "start");
    if (f.final === "part") add("read", 1.8, "part");
  }
  // Marks in words. On a calculation with a wrong number, the number explains more than the words do.
  if (near !== null && !(f.numeric && (wrong || f.final === "right"))) {
    const off = near < 0.2;
    if (off && f.topic >= 4 && share <= 0.34) add("read", 1.9, "other");
    else if (off) add("know", share === 0 ? 1.8 : 1.1, share === 0 ? "none" : "gap");
    if (!off && share === 0 && near < 0.45 && f.topic >= 6) add("read", 1, "other");   // close call: usually ends up asking
    if (near >= 0.3) add("word", near >= 0.45 ? 2 : 1.3, "terms");
    if (f.ask && !f.linked && f.words >= 4 && !off) f.ask === "compare" ? add("read", 1.6, "pairs") : add("word", 0.9, "reasons");
    if (share > 0 && f.words < 6 * f.max && !off) add("word", 0.6, "few");
  }

  // The student's own answers tilt close calls. They can't outweigh a clear clue.
  const total = CAUSE_KEYS.reduce((n, k) => n + (counts[k] || 0), 0), w = {};
  for (const k of CAUSE_KEYS) w[k] = Math.exp(score[k]) * ((counts[k] || 0) + CAUSE.priorN / 4) / (total + CAUSE.priorN) * 4;
  const sum = CAUSE_KEYS.reduce((n, k) => n + w[k], 0), top = CAUSE_KEYS.reduce((a, b) => (w[b] > w[a] ? b : a));
  const p = w[top] / sum, codes = why[top].sort((a, b) => b[0] - a[0]).map(x => x[1]);
  return { c: p >= CAUSE.sure && score[top] >= CAUSE.clue ? top : null, top, p: Math.round(p * 100) / 100, why: codes.slice(0, 2) };
}

/* ---------- Patterns ----------
   losses = [{ c: cause or null, n: marks, id: what it was on, d: "YYYY-MM-DD" }] */
// A slip that comes back on the same thing on another day isn't a slip: it needs learning again.
function settleCauses(losses) {
  const days = {};
  for (const x of losses) if (x.c === "calc") (days[x.id] ||= new Set()).add(x.d);
  return losses.map(x => (x.c === "calc" && days[x.id].size >= 2 ? { ...x, c: "know", was: "calc" } : x));
}
function causeTotals(losses) {
  const by = Object.fromEntries(CAUSE_KEYS.map(k => [k, { marks: 0, qs: 0, ids: [], last: "" }]));
  let marks = 0, unsure = 0;
  for (const x of settleCauses(losses)) {
    if (!by[x.c]) { unsure++; continue; }
    const b = by[x.c];
    b.marks += x.n; b.qs++; marks += x.n;
    if (!b.ids.includes(x.id)) b.ids.push(x.id);
    if (x.d > b.last) b.last = x.d;
  }
  for (const k of CAUSE_KEYS) by[k].share = marks ? by[k].marks / marks : 0;
  return { by, marks, unsure };
}
/* The cause to work on next, or null. sets = { cause: { d: day of the last set on it } }.
   daysSince(d) = days from d to today. A cause rests after a set, and returns only with new evidence. */
function causeToFix(totals, sets, daysSince) {
  return CAUSE_KEYS.filter(k => {
    const b = totals.by[k], s = sets?.[k];
    return b.qs >= CAUSE.minQs && b.share >= CAUSE.minShare && (!s?.d || (daysSince(s.d) >= CAUSE.restDays && b.last > s.d));
  }).sort((a, b) => totals.by[b].marks - totals.by[a].marks)[0] || null;
}

/* ---------- The command word ----------
   Only when a question opens with exactly one: if it isn't clear, nothing is asked. */
const COMMANDS = {
  recall: [/^(?:state|name|give|define|identify)\b/i, "Give a fact, name or definition"],
  describe: [/^(?:describe|outline)\b/i, "Say what happens, in order"],
  explain: [/^explain\b/i, "Give reasons: how or why"],
  compare: [/^(?:compare|contrast|distinguish)\b/i, "Say how two things are alike or different"],
  calc: [/^calculate\b/i, "Work out a value, with working"],
  evaluate: [/^(?:evaluate|discuss|assess|to what extent)\b/i, "Weigh up both sides and judge"]
};
function commandOf(text) {
  const lines = String(text || "").split(/\n|(?<=[.?!:])\s+/).map(s => s.trim()).filter(Boolean), hits = [];
  for (const s of lines) for (const [k, [re]] of Object.entries(COMMANDS)) if (re.test(s)) hits.push(k);
  if (hits.length !== 1) return null;
  // "Describe and explain", "State and explain": two jobs, so there is no single right choice.
  return /\band (?:describe|explain|state|name|give|calculate|compare|evaluate|suggest|justify|draw|write|deduce)\b/i.test(text) ? null : hits[0];
}
