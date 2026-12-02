# Version 4 and 4.1 audit and what changed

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

## 5. Version 4.1: design and navigation audit
**Why:** after version 4, the app still looked like version 3. Two causes were found:
1. **Updates were slow to appear.** The service worker served cached files first and only switched on the next launch, and it could store the browser's cached copy of a file under the new version. Now files are fetched fresh (`cache: "reload"`), the new version takes over at once and the page reloads itself (or offers a Reload button if you're busy), then confirms the update.
2. **Version 4 added features but kept the version 3 look.** Version 4.1 is a full visual redesign.

**Findings and fixes:**
| Area | Before | After |
|---|---|---|
| Identity | Green, generic, mostly flat | Indigo and gold design system, new app icon, display type, layered cards |
| Coach | Backup reminder first; position below the fold | Welcome strip (streak, next exam), then readiness and grades, next step, glance tiles, countdowns; backup reminder is a compact row |
| Navigation | Official results and exam technique hidden at the bottom of "Past papers" | Practice has three views: Quiz, Papers & results, Technique |
| Exam technique | A collapsed bullet list | A page: the A* rule, nine command words with your measured accuracy and a "Practise 5" button each, how marks are given, timing against your own pace |
| Insights | Measured and predicted figures mixed | Sections labelled Measured or Predicted; predicted grade cards have a dashed gold edge |
| Components | Mixed radii, native dropdowns, no disabled styling | One radius scale, custom dropdowns, consistent hover, pressed, focus, selected and disabled states, error icon on form errors |
| Phone | Flat tab bar | Floating dock above the home bar |
| Accessibility | Not measured | Text contrast checked at 4.5:1 or better in both themes (one gold label fixed); keyboard focus ring tested |

**Tested:** all 52 unit tests; 11 earlier browser suites; a new v4.1 suite (technique page, renamed views, Coach order, evidence labels, contrast, focus, update banner); a simulated update from an old version; the button crawl on all nine views; screenshots of every screen at phone and desktop sizes in light and dark; 7 sizes from 320px to 1440px with no sideways scrolling.

**Not done in 4.1:** a subject switch on the Coach (both subjects are shown side by side; Learn, Practice and Insights each have a subject selector); a separate loading state (the app has nothing to load: it starts from the phone).

## 6. Version 4.2: readable without zooming
**Why:** text was hard to read on a phone and needed zooming. 62 text styles were 11-13px, secondary text was too faint, and charts shrank their labels on narrow screens.
- Type scale raised everywhere: body 16px (17px on phones), secondary text 15-16px on phones, nothing under 12px. Inputs are 17px on phones, so iOS never auto-zooms into them.
- Secondary text darkened in both themes (contrast now 7:1 or better against the background).
- Tap targets at least 44px (48px for main buttons and inputs on phones).
- Charts redrawn narrower on phones so their labels stay readable.
- Pinch and double-tap zoom are switched off, as in a native app (Sam's choice).
- Phones get slimmer outer margins so content fills the screen; long dropdowns and card headers no longer push the page sideways at 320px.

## 7. Version 4.3: desktop layout appearing on an Android phone
**Found:** a screenshot from Sam's Android phone showed the tablet layout (top tab bar, four columns) drawn about 980px wide and shrunk to fit, so text was tiny. That is Chrome's "Desktop site" mode, which ignores the page's mobile viewport setting, so no stylesheet change could fix it.
**Fixed:** `js/phone.js` runs before the page draws. On a touch screen under 600px wide that reports a page far wider than the screen, it switches on the phone layout (by copying the stylesheet's own phone rules, so there is one source) and scales it back to real size. Real phones, tablets and computers are untouched.
**Tested:** the problem was recreated (a 412px phone with the viewport setting ignored, giving a 981px page). Before the fix it showed the desktop layout; after it shows the same dock, single column, 17px text and full-screen swipe cards as a normal phone. A tablet (820px) and a computer (1440px) don't trigger it. All other suites pass.

## 8. Version 4.4: phone polish from Sam's screenshots
- **Readiness card:** on phones a smaller ring sits beside the title and the explanation runs full width, so the card is much shorter.
- **No grade yet:** an outlined "?" badge with "No grade yet" replaces the empty white "–" box.
- **Dock:** solid, with content fading out behind it and more space below the last card.
- **Text balance:** phone body text 16px, secondary text 14-15px, smaller labels and unit names. A broad lesson text rule had been enlarging small labels; fixed.
- **Lesson picker:** Android's plain grey dropdown (huge text, odd indents, no progress) is replaced by a sheet grouped by unit and topic, with search, a Biology/Chemistry filter, and Done/mastery/New on every lesson. The back button, Escape and tapping outside all close it; keyboard focus stays inside while it's open.
- **Tested:** a new picker suite (open, search, empty search, subject filter, pick, back button, Escape) on two phone sizes and desktop; every screen at 345px wide with no sideways scrolling; all earlier suites.

## 9. Version 5.0: choose a subject, then work inside it
- **Overview:** a new start screen with a card per subject. Each card keeps Predicted (grade, chance of A*) and Measured (14-day accuracy, points with evidence) in separate, labelled blocks, plus next exam, reviews due and lessons done.
- **Subject spaces:** a saved `focus` field (Biology, Chemistry or none) filters the Coach's actions, hero, glance tiles, countdowns and weak areas, the lesson list and picker, quiz and paper subjects, the swipe feed, Insights and the Plan's tasks (shared paper practice stays, with a note that weekly hours are shared). Action keys are prefixed with the subject so "done today" ticks don't cross between subjects.
- **Switcher:** top bar on phones, side rail on computers; Overview, Biology, Chemistry, Both together; keyboard arrows, Escape and Tab work.
- **Remembered:** returning users skip the Overview and land in their subject's Coach. Back from the start screen leaves the app; Overview from inside a subject is one step, so Back returns to the subject.
- **Saves:** older saves have no `focus` and open on the Overview with all progress intact. Nothing was removed.
- **Also:** the backup reminder stacks neatly on phones.
- **Tested:** a new subject-space suite (old save, overview cards, scoped Coach/Learn/Practice/Insights/Plan/feed, reload, switching, both together, keyboard) at phone and desktop sizes, a Back-button suite, every screen at 345px wide, and all earlier suites.

## 10. Version 5.1: Mathematics, stage 1 (P1 to P4)
- **Content:** 63 lessons for Pure Mathematics P1 to P4 (WMA11 to WMA14), one per learning point paraphrased from the 2018 IAL specification. Each has notes, a worked example, 2 or 3 exam-style questions (Pearson M1/A1/B1 mark scheme, one point per mark, and a full worked solution) and a multiple-choice check. Nothing is copied from Pearson papers.
- **Accuracy:** all 122 numerical answer checks were recomputed independently with sympy, and the build refuses to write a lesson file if any differ. A second pass parsed every worked step: 229 numerical equalities and 62 lines of algebra were checked automatically, and the 31 flagged lines were read by hand (all were parser limits, such as degrees, not errors). Every worked example and quiz answer was then re-read. All 3,162 maths expressions render in KaTeX with no errors. What this does not cover: diagrams and sketches, and the wording of proofs, which were checked by reading only.
- **Exam weighting:** from Pearson examiner reports (every question part mapped to the points it tested): P1, P2 and P3 for six sessions (Oct 2023 to Jun 2025), P4 for five. Legacy C12 (Jun 2015, Jan 2018, Oct 2019) and C34 (Jan 2014, Oct 2017, Jun 2019) reports were mapped to current points at half weight. No topic in them has left the specification. Question papers and mark schemes were not used for the weighting; the examiner reports describe every question part, which is what the weighting needs. Mark-scheme style (M1/A1/B1, one point per mark) follows Pearson's published conventions.
- **Answer checker:** typed final answers are read as numbers, fractions, surds, π, e, logs, coordinates, degrees, inequalities' critical values and lines in the form ax + by + c = 0. It reports right, partly right, wrong or unreadable, and always points back to the mark scheme. A unit test checks that each question's own stated answer agrees with its check.
- **Grading rules:** Maths units each carry 100 UMS (equal weight); A* needs an A overall and 180 of 200 UMS across P3 and P4. Predictions use the pure units only until the applied units are added, and the Overview and Insights say so.
- **App:** a third subject everywhere (Overview card, switcher, filters, picker, quizzes, feed, plan); short subject names where space is tight on phones; the Insights subject filter no longer pushes a 320px screen sideways.
- **Tested:** all 18 earlier suites, 6 new unit tests (answer reading, answer checks, mark schemes, grading rules, weights), and a Maths screen check at 390px (light and dark), 345px and desktop: every screen, four lessons across P1 to P4, answer checking, mark scheme, quizzes, Insights and Plan, with no raw notation, no sideways scrolling and no errors.

## 11. Version 5.2: Mathematics, stage 2 (the applied units)

- **New units:** M1 (WME01, 16 lessons), S1 (WST01, 15) and D1 (WDM11, 17), one lesson per learning point, each with notes, a worked example, two exam-style questions with an M1/A1/B1 mark scheme and worked solution, and a multiple-choice question. Questions are written for the app, not copied from Pearson papers.
- **Choosing units:** Settings has a "Maths: your applied units" card with the three pairs Pearson allows from these units (M1 + S1, M1 + D1, S1 + D1; M1 + M2 and S1 + S2 come with Further Maths). The board view filters optional units by this choice, so lessons, quizzes, the plan, Insights and predictions all follow it. Saved data gains `mathsOptions` (schema 3); older saves get M1 + S1, anything invalid falls back to it, and progress on units you switch away from is kept. A bug found in testing, where M1 + D1 and S1 + D1 would reset on reload because the saved pair was compared unsorted, was fixed and is now covered by a unit test.
- **Accuracy:** 89 new numerical answers were recomputed independently (31 M1, 28 S1, 30 D1); D1 answers come from running the algorithms in code. Every worked step was also scanned for numeric equalities and algebra chains, and flagged lines were read by hand (all were notation such as P(X = 2), not errors). Normal values use the 4 d.p. table values Pearson's tables give, checked against SciPy within 0.003. The D1 dummy-activity questions are argued in words and have no numeric check.
- **Weights:** examiner reports for M1 and S1 (six sessions each) and D1 (five) were mapped to the points, giving 111 weighted Maths points in all.
- **Layout:** tables (histogram data, distance matrices, precedence tables) are KaTeX arrays that scroll inside their own box if needed; maths blocks are slightly smaller below 380px so a 6-by-6 matrix fits on a 320px phone.
- **Tests:** the unit suite has 59 tests (new: the units choice, migration and kept progress; content and weight checks now cover every pair). A new screen check renders every M1, S1 and D1 lesson at 320px, 390px light and dark, and desktop, with no raw LaTeX, KaTeX errors or sideways scrolling, and checks the Settings switch survives a reload. All earlier suites pass with updated lesson counts (292 visible with M1 + S1).


## 12. Version 5.3: Physics (WPH11 to WPH16)
- **Content:** 89 lessons covering all six units of the 2018 IAL Physics specification: 17 for WPH11, 22 for WPH12, 18 for WPH14, 21 for WPH15 and 11 for the practical units WPH13 and WPH16 (all 16 core practicals, uncertainties, graphs and logarithmic plots). Each lesson lists the specification statement numbers it covers. Each has notes, a worked example, 2 or 3 exam-style questions with a one-point-per-mark scheme and a worked solution, and a multiple-choice question. Nothing is copied from Pearson papers.
- **Accuracy:** answers are generated from Python with data-sheet constants, and the app's own checker must accept every stated answer (unit test). A separate reviewer re-solved about 190 numerical items from the question text and read all notes, mark schemes and multiple-choice questions. Fixed as a result: the red giant radius (6.3 × 10¹⁰ m, not 6.2), a core practical 6 grating question whose answer was infrared (now 300 lines per mm, 494 nm), an unrealistic Young modulus for steel, a viscosity value too low for glycerol (now "an oil"), the minimum-speed wording for a bucket in a vertical circle, a note that free protons cannot β⁺ decay, the label examiners reject for weight ("gravity"), and some unverifiable claims about recent papers (removed). The closed pipe (λ = 4L) in the stationary waves lesson goes slightly beyond the statements, which mention strings; it is kept as useful background.
- **Answer checker (`js/physics.js`):** reads values, standard form, prefixes and compound units, converts to SI and compares. It reports a missing or wrong unit, a power-of-ten slip, a sign error and too few significant figures separately. Answers are accepted within 1% or within the precision the student wrote. Maths and Biology/Chemistry checking is unchanged; `js/maths.js` only hands questions with a unit to the physics checker.
- **Exam weighting:** from examiner reports for WPH11, WPH12, WPH14 and WPH15, four sessions each (June 2024 to June 2025; for WPH11 the June 2024 report could not be read, so January 2024 is used). Weights are kept between 0.75 and 1.6 and core practicals never drop below 1.
- **Grading rules:** units 1, 2, 4 and 5 carry double weight, units 3 and 6 single; units 4 to 6 are A2; A* needs 90% average UMS across units 4, 5 and 6.
- **Tested:** 5 new unit tests (unit reading, checker messages, every answer check, lesson completeness and weights), all earlier suites, and phone (390px) and desktop screen checks with no sideways scrolling and no errors.

## 13. Version 5.4: Further Mathematics, all units (M2, S2, FP1, FP2, FP3, M3, S3)
- **New units:** Mechanics M2 (WME02, 14 lessons), Statistics S2 (WST02, 13) and Further Pure FP1 (WFM01, 16), one lesson per learning point of the 2018 IAL specification, each with notes, a worked example, two exam-style questions with an M1/A1/B1 mark scheme and worked solution, and a multiple-choice question. Nothing is copied from Pearson papers.
- **Rules, from Pearson's cash-in rules:** Maths can now use M1 + M2 or S1 + S2 as its applied pair. Further Maths is FP1, FP2 or FP3 (at least one), and other units from FP2, FP3, M1 to M3, S1 to S3 and D1, six in all. A unit result counts for Maths or Further Maths, never both. Further Maths A* is an A overall (480 of 600) plus at least 270 of the 300 UMS across the best three IA2 units. Maths A* still uses P3 and P4 only, even when M2 or S2 is in the Maths pair (`aStarUnits`), which a unit test covers.
- **Structure:** applied units are defined once, under Maths. Further Maths is opt-in (`state.furtherOptions`, null when off); the board view shows each applied unit in exactly one subject, Maths first. Saved choices are checked on load (unknown codes, duplicates, units Maths uses and more than four applied units are dropped). Until FP2 and FP3 are in the app, at most four applied units can be ticked, and the Further Maths prediction is built from the units that are in the app; the Settings card and the subject's coverage note say so. With no A2 unit chosen the app predicts at most an A and says why.
- **Accuracy:** 82 new numerical answers were recomputed independently (28 M2, 25 S2, 29 FP1) with SymPy and SciPy; the build stops on any disagreement. FP1 induction proofs were checked symbolically (base case and inductive step). Every worked step was scanned for numeric equalities and algebra chains and flagged lines were read by hand: one wrong line was found and fixed (an M2 power answer written as 26.8 where 26 820 W was meant), the rest were notation. Two multiple-choice explanations were lengthened and one confusing FP1 distractor replaced after the unit tests flagged them.
- **Answer box:** for questions that say so, it now reads complex numbers (3 − 2i, 2 ± 3i, −5/17 − 14i/17) as their real and imaginary parts, and quadratic equations (7x² + 5x + 7 = 0) as p and q in x² + px + q = 0. Vectors such as 3i − 4j are not read as complex numbers.
- **Weights:** examiner reports were mapped for M2 and S2 (four sessions each, June 2024 to June 2025) and FP1 (three: June 2024, January 2025, June 2025), giving 154 weighted Maths and Further Maths points. Fewer sessions than the other Maths units, so these weights are less settled. No legacy (pre-2018) Further Maths papers are used.
- **Layout:** the Maths pair choice now wraps (five pairs) and the Insights subject filter tightens on the narrowest phones so six subjects fit at 320px. Further Maths has its own colour (rose), separate from Physics' purple.
- **Tests:** the unit suite has 70 tests (new: Maths A* ignores M2, Further Maths visibility and unit choice, no unit in two subjects, checking saved choices, the best-three A* rule, complex and quadratic answers). A new screen check turns Further Maths on in Settings, renders every M2, S2 and FP1 lesson at 320px, 390px light and dark, and desktop with no raw LaTeX, KaTeX errors or sideways scrolling, checks typed answers, the quiz pickers, Insights, moving M2 into the Maths pair, and turning Further Maths off. All earlier suites pass with updated counts (381 lessons visible by default, 441 in all).
- **FP2 and FP3 (stage 3b):** Further Pure 2 (WFM02, 18 lessons: inequalities, method of differences, complex numbers including loci and transformations, first and second order differential equations, Maclaurin and Taylor series, polar coordinates) and Further Pure 3 (WFM03, 17: hyperbolic functions, conics, differentiation, integration including reduction formulae, arc length and surface area, vectors, and matrices including eigenvectors and diagonalisation), one lesson per point of the specification. In Settings the student ticks FP2, FP3 or both (at least one stays ticked); turning Further Maths on starts with both. The number of applied units allowed follows: four with one of FP2 and FP3, three with both, so the total is always six. Saved choices with neither get FP2, as Pearson requires one.
- **FP2 and FP3 accuracy:** 68 numerical answers (35 FP2, 33 FP3) were recomputed independently in SymPy (complex roots checked with cmath), not read from the lesson files; the build stops on any disagreement. One lesson error was found and fixed this way: an FP2 method-of-differences question had a wrong value (it is now Σ from r = 3 to 8, 57/220, confirmed by the closed form and by direct summation). The checking script itself first missed a polar root at π; it now solves on (−π, π] and agrees with the lesson. One FP3 check was removed rather than kept, because an eigenvector's sign is a free choice and the box could have marked a correct answer wrong; the worked answer is still shown. The worked-step scan flagged notation only, and one FP3 line was reworded for clarity. KaTeX reported no errors.
- **FP2 and FP3 weights:** mapped from four examiner reports each (January 2024 to June 2025), giving 189 weighted Maths and Further Maths points. Like FP1, these rest on fewer sessions than P1 to P4.
- **FP2 and FP3 tests:** unit tests cover the FP2/FP3 choice, the applied-unit limit, checking saved choices and the best-three A* rule with FP2 and FP3 in it. The screen check now renders all 78 M2, S2, FP1, FP2 and FP3 lessons at 320px, 390px light and dark and desktop, and checks typed complex roots and a hyperbolic equation.
- **M3 and S3 (stage 3c):** Mechanics 3 (WME03, 13 lessons: variable acceleration in t, v and x; Hooke's law and elastic energy; variable forces and gravitation; SHM and elastic oscillations; angular speed, horizontal and vertical circles; centres of mass by integration, composite bodies, suspension and toppling) and Statistics 3 (WST03, 13: combinations of normal variables; simple random, stratified, systematic and quota sampling; estimators and bias, the sample mean and the CLT, confidence intervals, tests for one and two means; chi-squared goodness of fit for discrete and continuous models and contingency tables; Spearman's coefficient and tests for zero correlation). No Maths pair uses them, so they appear only in Further Maths. With FP2 and FP3 both chosen, three applied units can be picked; the Settings card stops more being ticked and saved choices are trimmed to six units.
- **M3 and S3 accuracy:** 51 numerical answers (26 M3, 25 S3) were recomputed independently: M3 with SymPy (differential equations solved with dsolve, conical pendulum and banked-track equations solved simultaneously, centres of mass integrated, including the hemisphere and cone rather than quoting 3r/8 and h/4) and S3 with SciPy, plus an exact enumeration of all 40,320 rankings of 8 for Spearman's critical values. That enumeration caught an error in the draft: it gave 0.8095 as the 1% critical value for n = 8, but the exact value is 0.8333. The question was changed to the 2.5% level (critical value 0.7381) so the comparison is clear. The product moment critical values were derived from the t distribution. Answers that use table values (for example Φ(1.44)) are within the stated tolerance of the exact values, and the worked solutions say where the tables give a slightly different last digit.
- **M3 and S3 weights:** mapped from four examiner reports each (January 2024 to June 2025), giving 215 weighted Maths and Further Maths points. Two points never appeared in those four papers (M3 variable forces and gravitation; S3 goodness of fit for continuous models) and get the minimum weight, 0.75, not zero.
- **M3 and S3 tests:** a unit test checks that no Maths pair ever shows M3 or S3, that they appear in Further Maths when chosen, and that saved choices are cut to six units (71 unit tests in all). The screen check now renders all 104 M2, S2, M3, S3 and FP1 to FP3 lessons on the four screens, checks the six-unit limit in Settings, and checks typed M3 answers. Every earlier suite passes (502 lessons in all).
- **Not done yet:** no teacher has reviewed the content.

## 14. Version 5.5: Biology teacher review against full past papers
- **Papers read:** full mark schemes for WBI11, WBI12, WBI14 and WBI15 from six sessions each (October 2023, January 2024, June 2024, October 2024, January 2025, June 2025), 24 in all, and the practical papers WBI13 (June 2025) and WBI16 (January and June 2025). Every question part was mapped to the app's learning points with its marks and type. January 2026 papers were not yet published. The mapping was done by an AI reading the PDFs; no human teacher checked it.
- **Weights:** the share of marks each point earned, averaged across the six sessions, scaled to the unit and clamped to 0.75 to 1.6 (core practicals at least 1). Largest changes: blood clotting and atherosclerosis (t1.6) 0.89 to 1.36; DNA replication (t2.5) 0.78 to 1.39; mineral ions in plants (t4.4) 0.95 to 1.6; heart rate control and the ECG (t7.4) 0.75 to 1.31; treating CVD (t1.9) and gas exchange and Fick's law (t2.2) fell to 0.75.
- **Demand:** the real papers give about 43% of marks to explain questions, 14% to 5 to 6 mark answers, 10% to calculations, 9% to multiple choice and 10% to data analysis. The app had one 6-mark Biology question and about two short questions per lesson. About 95 questions were appended (never reordered, so saved scores stay put) in `js/exam-biology.js`: 6-mark answers (some marked in levels, shown with an "indicative content" note), questions with data tables (`q.table`, rendered as a scrolling table on phones), calculations with full working, a 9-mark WBI16-style plan and chi-squared, Spearman's, t-test and standard deviation calculations. Seven worked examples were added.
- **Unit 5 article:** a new point and lesson, bio-t8.12, on preparing for and answering the pre-released article questions (about 20 marks of WBI15), with notes, three questions and a multiple-choice question.
- **Accuracy:** all 100 Biology lessons and their multiple-choice questions were read; no factual errors were found (one repeated description of SER in t3.0 is left as it is). All 78 new numerical answers were recomputed in an independent Python script (0 disagreements), and every new question, mark scheme and worked step was read a second time before release.
- **Still limited:** one multiple-choice question per lesson (the real papers have about 9% multiple choice); the mapping of marks to points is an AI's judgement.

## 15. Version 5.6: Chemistry teacher review against full past papers
- **Papers read:** full mark schemes for WCH11, WCH12, WCH14 and WCH15 from six sessions each (October 2023 to June 2025), 24 in all. Every question part was mapped to the app's learning points with its marks and type (several long PDFs were read in two parts so no question was missed; every paper's marks add up to its total). The mapping was done by an AI; no human teacher checked it.
- **Weights:** re-derived as for Biology. Largest changes: amount of substance (amounts.0) 0.97 to 1.6, shapes of molecules (bonding.2) 1.02 to 1.6, free radical substitution (alkanes.4) 0.85 to 1.46, Group 1 and 2 reactions (groups.1) 0.92 to 1.48, electrophilic substitution (arenes.1) 1.19 to 1.6, redox titrations (redox2.3) 1.15 to 1.51; mass spectra (atomic.1) 1.6 to 1.11, condensation polymers (nitrogen.4) 1.4 to 0.75, intermolecular forces (imf.0) 1.42 to 1.0.
- **Demand:** multiple choice about 23% of marks, calculations 15 to 25%, mechanisms about 5%, 6-mark extended answers in most papers (up to 15% in WCH15). The app had no question above 5 marks and almost no multi-step calculations. 120 questions were appended in `js/exam-chemistry.js` (25 of 6 marks, 21 marked with indicative content, 48 with a checked final answer and full working), and 13 worked examples were added.
- **Accuracy:** all 98 Chemistry lessons and multiple-choice questions were read. Two fixes: the pH of 0.10 mol dm⁻³ ethanoic acid is 2.88, not 2.89 (and its explanation); a repeated barium sulfate question became a calcium carbonate one. All new numerical answers and eight new equations (74 checks) were recomputed in an independent Python script (0 disagreements), and every new question was read a second time.
- **Still limited:** one multiple-choice question per lesson, although multiple choice is about a fifth of every Chemistry paper; WCH13 and WCH16 practical papers were not mapped (their lessons follow the core practicals).

## 16. Version 5.7: Physics teacher review against full past papers
- **Papers read:** full mark schemes for WPH11, WPH12, WPH14 and WPH15 from six sessions each (October 2023 to June 2025), 24 in all. Every question part was mapped to the app's learning points with its marks and type; every paper's marks add up to its total (80 for AS, 90 for A2). The mapping was done by an AI; no human teacher checked it.
- **Weights:** now from marks in mark schemes, not from counts of parts in examiner reports. Largest changes: path difference and coherence (wave.2) 0.75 to 1.38, density and upthrust (mat.0) 0.91 to 1.37, electric potential and uniform fields (field.1) 1.17 to 1.6, fission and fusion (nuc.1) 0.75 to 1.15, Doppler and Hubble (astro.6) 1.01 to 1.32, gravitational fields (astro.0) 0.75 to 1.05; accelerators and detectors (part.1) 1.6 to 0.9, Hooke's law (mat.2) 1.3 to 0.75, forced oscillations (osc.3) 1.46 to 1.0, diffraction gratings (wave.7) 1.6 to 1.15.
- **Demand:** multiple choice 11 to 13% of marks; calculations 37% of AS marks and 54 to 61% of A2 marks; 6-mark answers with indicative content 16 to 22% of AS marks and 7 to 8% of A2 marks. The app had one question above 4 marks. 65 questions were appended in `js/exam-physics.js` (43 of 5 or 6 marks, 18 marked as 6-mark indicative-content answers, 43 with a checked final answer and full working) and 13 worked examples were added. 6-mark answers now show how Pearson marks them (up to 4 marks for points made, up to 2 for structure and linked reasoning).
- **Accuracy:** all 89 lessons, 216 existing questions and 89 multiple-choice questions were read and about 30 numerical answers recalculated by hand; no wrong answers were found. One question with a garbled axis label (ln V against t) was reworded. All 51 new numerical answers were recomputed in an independent Python script from the question text (0 disagreements), the app's answer checker accepts every stated answer (unit test), and every new question was read a second time.
- **Still limited:** one multiple-choice question per lesson, although multiple choice is about an eighth of every Physics paper; WPH13 and WPH16 practical papers were not mapped (their lessons follow the core practicals).
