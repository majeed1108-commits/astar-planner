# Testing (7.0.0)

## Run it
Serve the folder (`npx http-server -p 8123 .`) and open `/tests/index.html`. The page reports each failure; `window.TEST_RESULTS` holds the result.

**Last run: 247 tests, 0 failed.** 29 of them are new in 7.0.0, and their names start with `v7`.

## Fixtures
All are made up. No real student data is in this repo.

| Fixture | Where | Result |
|---|---|---|
| 20 answers with a known kind of mistake, covering all ten kinds | `MISTAKE_FIXTURES` | 20 of 20 |
| 5 papers with known boundaries | `v7 papers: marks to the boundary on 5 papers` | 5 of 5 |
| Stuck student: hint, worked example, answer shown | `v7 help, scenario…` | 3 of 3 treated differently, none moves mastery or the SRS |
| Cold-start student | `v7 readiness: a cold start…` | No number shown anywhere |
| Starting point and week 4 | `v7 starting point…` | Passes |

The 20 labels were written first. The classifier then got 13 right, and its rules were corrected until it got all 20, so 20 of 20 is a regression check and not its accuracy. On 10 further answers that were never used to adjust it, it got **7 right**.

## Rubric evidence
| Claim | Test |
|---|---|
| Right with help doesn't advance mastery, without help does | `v7 levels: helped-correct doesn't advance…` |
| Changing one answer changes what comes next | `v7 planner: changing one answer…` |
| No grade without a real paper | `v7 readiness: no grade…`, `v7 papers: one short section…` |
| Placement skips a known point | `v7 placement…` |
| Backlog comes before new lessons | `v7 planner: overdue work first…` |
| SRS gives the same result as before for the same answer | `v7 SRS…` |
| Old data can be recovered | `v7 clean-up…` |

## Browser journey
Done in Chrome by clicking the real controls, with the clock moved forward: make a profile, choose Chemistry and dates per unit, placement check (the known point was skipped), reload, practise, answer wrong, see the diagnosis, get a hint, practise the mistake, come back the next day without help (mistake marked put right), review a week later, sit a timed starting section, sit the week 4 section, log a full paper, see readiness change.

Also checked:
- 227 buttons, menus and links across 18 screens, up to two of each kind per screen: no errors and no dead controls.
- No sideways scrolling at 390 px wide. Dark mode looked at on a 1280 px screen.
- Progress identical after reload. No console errors.

Not checked: Safari, Firefox, a real phone, screen readers.

## Bugs these checks found and fixed
- Two functions shared a name, so questions showed "null" above them.
- An unfinished placement check hid the starting point and the week 4 check for good.
- A single 15-mark section could be shown as a grade.
- Exam technique showed 100% on too few marks.
