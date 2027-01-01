# Feature status (7.0.0)

Working means used through its real buttons in a browser, or covered by a test in `tests/index.html`.

| Feature | Status |
|---|---|
| Locked first answer, separate corrections | Working |
| "Stuck?": hint, worked example, answer | Working. Hints are built from the mark scheme, so some are brief |
| App marking for choices and numbers, tap-the-words for the rest | Working |
| Flags, "Marking looks wrong?", weekly audit, reliability | Working |
| Ten kinds of mistake, and the Mistakes screen | Working. Best guesses, and you can correct them |
| Mastery levels, readiness indicators, cold start | Working |
| Placement check, backlog first, day sizes, next action | Working |
| Prompt when many exams share one date | Working |
| Timed sections of real papers, starting point and week 4 check | Working. Questions open in Pearson's PDF |
| Marks to A and A* by unit and series | Working |
| Question record and 30 tagged seed questions | Working. Generated, recomputed, not reviewed by a teacher |
| Level, AO and misconceptions on all other questions | Partial: level and AO are inferred by rule, not tagged by hand |
| Tutor screen: six modes using your real data | Working |
| Tutor replies | `BLOCKED: requires backend` (see ARCHITECTURE.md) |
| Rebuild of old data, with undo | Working |

## Phase 2
| Feature | Status |
|---|---|
| Full question-bank authoring and difficulty progression | Not yet implemented — Phase 2. |
| Full exam simulator with analytics | Not yet implemented — Phase 2. |
| Dashboard visual polish | Not yet implemented — Phase 2. |
| Complete UX redesign | Not yet implemented — Phase 2. |
| Parent or peer notifications, gamification | Not yet implemented — Phase 2. |

The mock exams and original papers already in the app before 7.0.0 are untouched. They aren't the Phase 2 simulator.

## Known limits
- The marking check matches words and numbers. A right idea in very different words may be flagged, and a clever wrong answer may pass.
- The mistake classifier gets all 20 fixtures right, but 7 of 10 on answers it was never adjusted to.
- Readiness estimates haven't been compared with real results.
- No teacher has reviewed the generated questions.
- No study has shown that this raises grades. The starting point and week 4 check exist to find out.
