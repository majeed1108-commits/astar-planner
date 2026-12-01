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
