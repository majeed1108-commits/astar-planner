# Version 4 audit and what changed

This records the audit made before version 4, what was built in response, how it was tested, and what is still missing. Nothing below claims more than was actually done.

## 1. Audit (before version 4)
Every screen's code was reviewed, and an automated crawl clicked every button on every screen.

**Working well and kept:** the FSRS memory model, mastery from marked answers, grade chances from 2,000 simulations, recurring weaknesses, offline explanations for lost marks, exam frequency weights, the self-learning coach, the adaptive plan, backups and migration, the v3.3 app shell.

**Gaps against an elite revision platform:**
- No questions that mark themselves: every answer relied on the student ticking mark points.
- No record of how sure the student felt, so confident mistakes (misconceptions) were invisible.
- No timing, so exam pace was unknown.
- Quizzes grouped points by priority, which often meant several from the same topic in a row.
- The Coach listed actions but didn't single out the one that matters most, or answer "am I improving?".
- Readiness was one number, with no breakdown by skill and no trend projection.
- No milestones and no reminders.
- The exam board was implied, never stated.
- No AI option for written-answer marking.

**Bugs found:**
- Previous on the first lesson did nothing. Now disabled at the first and last lesson.
- **Released bug in v3.3:** any click anywhere re-rendered the current screen, wiping anything typed but not yet saved. Fixed and released as v3.3.1 before version 4.

## 2. What version 4 adds
| Area | What was built |
|---|---|
| Questions | 198 original multiple-choice questions, one per lesson, with explanations. Options are shuffled each time. A multiple-choice quiz mode, and a quick check at the end of each lesson. |
| Revision engine | Confidence (sure, unsure, guessing) and time recorded with every answer. Confident wrong answers flagged as misconceptions and prioritised. Topics interleaved in quizzes. Leitner-style memory boxes on top of FSRS. |
| Readiness | Readiness by skill (recall, written, calculation, application, timed) against an 80% target. Confidence calibration and pace per mark. A trajectory line, only with enough data, labelled as a trend. |
| Dashboard | A single "most valuable next step" and four glance tiles: how am I doing, how close to A*, weakest area, am I improving. |
| Motivation | 12 milestones with a toast when earned. Daily study reminder and exam-date alerts as a calendar file. |
| Exam board | Stated in Settings with links to the specifications. Other boards are listed as not supported. |
| AI tutor (optional) | Marks written answers and answers lesson questions with the student's own Anthropic API key. Off by default; see README. |
| History | Up to 20 answers kept per point (was 12), with a count of older answers dropped. |

All saved progress from earlier versions loads unchanged; the new fields are optional.

## 3. Testing
- 52 engine unit tests (`tests/index.html`), including the new revision engine: MCQ integrity, shuffling, interleaving, memory boxes, misconceptions, calibration, calendar file validity, trajectory thresholds.
- 11 browser test suites: smoke, adaptive difficulty, seeded data, every lesson rendered, frequency, explanations, swipe feed, full-page checks at 7 sizes in light and dark, navigation and back button, and a version 4 feature suite.
- A crawl clicking every button on every screen: no errors. The remaining "no effect" results are expected (tapping a tab that's already selected, file pickers, cancelled confirmations).
- Visual review of the new cards on phone and desktop in both themes. Fixed: the confident-mistakes list layout, a confidence message that didn't match the numbers, and calendar reminders that crossed midnight.

## 4. Still missing, and what each would need
- **Diagrams:** lessons are text only. Needs diagrams drawn and checked for each topic (SVG, so they stay offline).
- **Synoptic links between topics:** not built. Needs a hand-checked map of which points connect across units.
- **Other exam boards:** needs each board's points, lessons and questions written and checked.
- **Push notifications:** reminders use the phone's calendar instead. Real push needs a server to send them, which this free, serverless app doesn't have.
- **AI tutor with a real key:** tested only against a simulated API. Needs a first real run with the student's key.
- **Multiple-choice questions in the swipe feed:** the feed still uses recall cards only.
- **Content review:** the learning points were checked against the specifications. The lessons and questions are original and have not been reviewed by a teacher or by Pearson.
