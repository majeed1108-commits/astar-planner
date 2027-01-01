# Architecture (7.0.0)

## Shape
A static web app. `index.html` loads plain `<script>` files that share one global scope: no build step, no framework, no server. `sw.js` keeps it working offline. Hosted on GitHub Pages from `main`.

Everything you do is stored in this browser, in `localStorage["astar-planner-v1"]`. Snapshots, a downloadable backup and optional private sync through your own GitHub Gist protect it.

## Part 3 decision: no AI backend
GitHub Pages can't run server code, and no serverless host or key was provided. A key in a public page can be stolen, so **the tutor's generated replies are `BLOCKED: requires backend`**. What exists is the interface (`tutorContext`, `tutorReply`, six modes) and the data behind it. Without a backend the app says "Not available" and shows no made-up reply.

To switch it on:
1. Host one HTTPS endpoint (any serverless platform). Keep the provider key in its environment variables.
2. It accepts `POST {mode, context, question}` and returns `{reply}`. Check the sender, limit the rate, limit the size, and return plain errors.
3. Put its address in `TUTOR_BACKEND.url` in `js/tutor-modes.js`. Never put a key there.

The older "use your own key" option in Settings is unchanged: the key you type stays in your browser's storage and is never in this repo or in a backup.

## Data flow
```
answer ──lockTry──> attempt (first answer frozen, help level stored)
                     │ mark: app / tap-the-words / AI with your own key
                     ▼
               recordAnswer ── with help ──> recordHelped ──> retest (≤48 h) or relearn
                     │ without help
                     ▼
        history ──> SRS (updateSrs, unchanged) ──> due dates
           │──> mastery levels ──> readiness
           └──> mistakes (kind, cost) ──> planner ──> today's list, one next action
```

## Files added in 7.0.0
| File | Job |
|---|---|
| `js/attempts.js` | Attempt record, "Stuck?" help, retests, relearn, app marking, reliability, weekly audit |
| `js/mistakes.js` | Ten kinds of mistake, what each needs, the Mistakes screen |
| `js/mastery.js` | Five levels, five readiness indicators, likely ranges |
| `js/question-bank.js` | Full question record, 30 tagged seed questions, question choice |
| `js/planner.js` | Quick checks, backlog first, the next action, exam-date check |
| `js/tutor-modes.js` | Six tutor modes and the blocked backend |
| `js/dashboard.js` | The Progress screen |
| `js/hygiene.js` | One-time rebuild, undo, paper record, marks to a boundary |

`js/core.js` keeps the SRS: `updateSrs` and `nextMemory` were not changed.

## Saved data (schema 4)
**Attempt** (`attemptOf(key)`, stored compactly in `state.tries`): `id, pointId, questionId, firstAnswer, lockedAt, revealedAt, selfMark, helpUsed (none|hint|worked-example|answer-shown), corrections[], finalMark, max, flag (overGenerous|tooHarsh|clean), reason (blank|wrong|helped|null), v`.

**Retest** (`state.retest[pointId]`): `k` retest or relearn, `due`, `l` help level, `done`.

**Lost marks** (`state.lost[attempt]`): cause, kind, your correction of the kind, help.

**Paper** (`paperRecord`): `id, unit, date, timed, marks, max, boundaryA, boundaryAStar, questions, markedBy`.

**Question** (`questionRecord`): subject, board, specRef, topic, subtopic, difficulty (1 to 6), marks, seconds, ao, type, markScheme, modelAnswer, misconceptions, source. All app questions are `generated`; real Pearson papers are linked, never copied in.

## Rules
**What reaches the SRS.** Only answers given without help. A right answer after a hint books a question without help within 48 hours. A worked example or the answer puts the point on "relearn". Blanks score 0 with reason `blank`.

**Marking tiers.** Multiple choice and checkable numbers: the app. Words: you tap the words that earn each mark, and the app flags marks it can't find. Questions of 4 marks or more that were flagged also join the audit list, with up to 5 a week.

**Trust.** Marks the app can't support count less, and a point whose marks keep getting flagged weighs less in mastery.

**Levels.** A *proof* is a new written question of difficulty 3 or more, at least 67%, without help.
| Level | Needs |
|---|---|
| Not enough evidence | No answer without help |
| 0 Not learned | Answers, none good enough |
| 1 Developing | One right |
| 2 Competent | 2 proofs 7 or more days apart, 2 types of question |
| 3 Strong | 3 spaced proofs across 21 or more days |
| 4 A* mastery | Level 3, plus one under time and one at difficulty 5 or 6 |

Levels drop after two misses, when recall falls below 70%, when a point goes to relearn, or when its marks are unreliable.

**Urgency** = (1 − mastery) × exam closeness × how often the topic is examined. Mistakes are ordered by marks lost × closeness × frequency, and ×1.5 if repeated. These weights are a chosen heuristic, not fitted to students' results.

**Readiness.** Content, application, technique, retention and overall. Each stays empty until it has enough evidence, and says what would fill it. Overall needs real exam marks in at least half the units. Short sections never become a grade.

**Boundaries.** `js/boundaries.js` holds Pearson's own A and A* boundaries by unit and series. An unknown series uses a typical one and says so. Pearson sets A* boundaries for A2 units only.

## The one-time rebuild
On first opening 7.0.0, `migrateV7` copies your data untouched to `astar-planner-before-v7`, marks unchecked old marks as low trust, rebuilds review dates from unassisted answers, and spreads a quick check over the points it can't vouch for. Settings has an undo.
