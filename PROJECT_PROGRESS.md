# Project progress

**Now:** 7.0.0, the MVP loop, is finished. Next work is Phase 2 in `FEATURE_STATUS.md`.
To resume: read this, then `ARCHITECTURE.md`, `FEATURE_STATUS.md` and `TESTING.md`.

## Stages
1. Audit: done (below)
2. Marking and help: done
3. Starting point: done
4. Mistakes and mastery: done
5. Planner: done
6. Readiness: done
7. Tutor interface and data: done. Replies are blocked until there is a backend
8. Question record and seeds: done
9. Data clean-up: done
10. Tests and journey: done

## Audit of the reported defects
Line numbers are from commit `fc54100` (6.68.0), before this work.

| Defect | Finding | Evidence | Now |
|---|---|---|---|
| Answers could be edited after the reveal | Partly true | `js/marking.js:112` already locked lessons, quizzes and mocks. Talk-through and learn-by-quiz kept no locked answer | All lock |
| No difference between wrong and helped | Confirmed | No help field anywhere in the saved data | Four help levels |
| Right answers scored 0 | Confirmed | Word matching in `js/marking.js`; a correct Bohr effect answer in plain words counted as nothing | Plain words recognised; unclear marks count half |
| Blanks scored 0 silently | Partly true | `js/marking.js:217` explained it on screen, but no reason was saved | Saved as `blank` |
| 72% treated as an A everywhere | Refuted | `js/boundaries.js` had real boundaries, for example 62 of 90 for A* in WBI14, June 2026. 72% was only a fallback | Distance to A and A* on each paper |
| No timed work until exam season | Partly true | `js/plan.js:79` keeps full papers for the exam window, but `js/ladder.js` already gave earlier sections | Starting point can't be hidden by an unfinished placement check |
| Blank exam date beside real ones, all units on one day | Confirmed | `js/setup.js:64` wrote `exam: ""`; nothing checked for shared dates | Blank removed; you're asked for real dates |
| Re-teaches known work, no placement | Partly true | `js/setup.js:216` had a check, but the original plan never offered it | Offered to every plan |
| Readiness log of zeros | Confirmed | `js/engine.js:268` logged 0 when it meant "don't know" | Not logged until there's evidence; old zeros removed |
| Overdue reviews never cleared | Confirmed | `js/focus.js:264` only looked at subjects in the plan | Quick checks, before new lessons |
| No rest days, sitting left open, empty `coachDone` | Confirmed | Saved data | Cleaned on start |
| Maths point in a Chemistry profile | Confirmed | Saved data | Set aside, and returns if you add Maths |
| `trimmed: 40` | Confirmed | `js/core.js:259` and `js/sync.js:125` dropped old answers without saying so | Keeps every proof and the first date; Settings tells you |
