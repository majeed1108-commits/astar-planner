# A* Coach (version 5.3)

A free, offline study coach for Pearson Edexcel International A Level Biology (YBI11), Chemistry (YCH11) and Mathematics (YMA01) and Physics (YPH11). It works in any browser and installs on a phone as an app (see `PHONE-SETUP.md`).

Live app: https://majeed1108-commits.github.io/astar-planner/

## What's in it
- **Overview and subject spaces (v5):** the app opens on an **Overview** with one card per subject: readiness, a **Predicted** grade with the chance of A*, **Measured** accuracy and evidence, the next exam, reviews due and lessons done. Tap **Open Biology**, **Open Chemistry**, **Open Mathematics** or **Open Physics** to work inside that subject: the Coach, Learn, Practice, Insights and Plan then show only that subject. The switcher in the top bar (side rail on a computer) moves between Overview, Biology, Chemistry, Mathematics, Physics and **All together**, and keeps you on the same screen. The app remembers your subject, so next time it opens straight into it. Back from your start screen leaves the app.
- **Mathematics (v5.1):** Pure Mathematics P1, P2, P3 and P4 (WMA11 to WMA14), one lesson per learning point of the 2018 IAL specification. Maths is written in proper notation (fractions, roots, powers, vectors) using KaTeX, bundled with the app so it works offline. Each lesson has notes, a worked example, exam-style questions with a mark scheme in Pearson's M1/A1/B1 style (one point per mark, with what M, A and B mean) and a full worked solution. Type a final answer and **Check** it: the app reads fractions, surds, π, e, logs, coordinates, degrees and lines in the form ax + by + c = 0, in any order, and says whether it matches. The A* rule shown for Maths is Pearson's: an A overall plus 180 of the 200 UMS across P3 and P4. The applied units arrived in v5.2: Mechanics M1 (WME01), Statistics S1 (WST01) and Decision Mathematics D1 (WDM11). Pick your pair in Settings (M1 + S1, M1 + D1 or S1 + D1; M1 + S1 by default): lessons, quizzes, the plan and predictions then use P1 to P4 plus those two, and progress in the others is kept. Further Maths comes next.
- **Physics (v5.3):** all six units, WPH11 to WPH16, in 89 lessons mapped to the numbered statements of the 2018 IAL specification (each lesson shows its statement numbers), including every core practical in units 3 and 6. Each lesson has notes, a worked example, exam-style questions with a mark scheme in Pearson's style (one "(1)" per mark) and a full worked solution, plus a multiple-choice question. Type a final answer with its unit and **Check** it: the app reads standard form (3.0 × 10⁸, 3.0e8, 3.0x10^8), prefixes (k, M, m, μ, n), compound units (m s⁻¹, m/s, N m, kg m s^-1), eV, u, °C and light years, and tells you if the value is right, if the unit is wrong or missing, if the power of ten is off, if the sign is wrong, or if you gave too few significant figures. The A* rule shown for Physics is the same as Biology and Chemistry: 90% average UMS across units 4, 5 and 6.
- **Coach:** a welcome strip with your streak and next exam, then your A* readiness and predicted grades, your single most valuable next step, four at-a-glance answers (how am I doing, how close to A*, weakest area, am I improving), exam countdowns, and today's actions ranked by what will raise your grade most. Each action says why it was picked.
- **Learn:** 398 lessons: 198 covering all 6 units of Biology and Chemistry, 111 covering Mathematics P1 to P4, M1, S1 and D1 (you see the applied pair you chose), and 89 covering all 6 units of Physics. Each has notes, key terms, phrases that earn marks, a common mistake and original exam-style questions you mark yourself. Each lesson also says how often its point is examined. Lessons are chosen from a **lesson picker**: a sheet grouped by unit and topic, with search, a subject filter and a status on every lesson (done with your score, mastery so far, or new). There's a topic map and a **swipe feed** of quick recall cards.
- **Practice:** smart quizzes that pick your weak, due and often-examined points, a **Papers & results** view for logging past papers (marks, A boundary, topics where you dropped marks) and entering official results, and an **Exam technique** view: the A* rule, each command word with how it's marked and your own accuracy on it, how marks are given, and your pace against exam timing. Tick the mark-scheme points you made; when you drop marks, the app explains why (see below). Difficulty adapts as you go. Quizzes mix in **398 multiple-choice questions** (one per lesson) that mark themselves, and there's a multiple-choice-only mode. Before each answer you can say how sure you are; the app times each question and mixes topics so you don't answer the same topic twice in a row.
- **Insights (the readiness engine):** an interactive dashboard in labelled sections. Everything you actually scored is marked **Measured**; grade predictions are marked **Predicted** and drawn with a dashed gold edge, so the two are never confused. Filter by subject and period, tap a unit to see its topics, and tap a topic to see every point with your recall today and its next review. It also shows predicted grades with the **chance of A*, A and B**, recurring weaknesses, accuracy by question type, memory and upcoming reviews, **readiness by skill** (recall, written answers, calculations, applying ideas, timed work), **confidence and pace** (how your marks compare when you felt sure, unsure or were guessing, and your seconds per mark), memory boxes, a readiness trajectory once there are two weeks of data, milestones, and **what the coach has learned about you**.
- **Plan:** an adaptive weekly plan with an exam date per unit. Time goes to weak and often-examined topics, and you can rebuild it from today as your evidence changes.
- **Learn** lessons also end with a one-question **quick check**.
- **Settings:** exam board, goals, light or dark theme, a **daily reminder** you add to your phone's calendar, an optional **AI tutor**, backup and restore, and daily automatic snapshots.

**Design (v4.1, "midnight and gold").** One design system across every screen: indigo for actions and focus, gold kept for A* moments (readiness ring, streaks, milestones), one signature gradient on the readiness card, flat cards everywhere else, heavy display titles and tabular numbers. Every control has hover, pressed, keyboard-focus, selected and disabled states. Key text colours were checked for WCAG AA contrast (4.5:1) in both themes. On phones the tabs sit in a floating dock; on computers in a side rail.

**Always the phone layout on a phone.** If Chrome on Android opens the app in "Desktop site" mode (which ignores the page's mobile settings and shrinks a 980px desktop layout onto the screen), `js/phone.js` notices and switches on the phone layout at full size.

**Updates install themselves.** When a new version is published, the app downloads it fresh in the background and switches over straight away, then says "Updated to version …". If you're in the middle of a quiz or typing, it waits and shows a Reload button instead. (Phones on version 4.0 or older need to close and reopen the app once to get this.)

**It feels like an app, not a web page.** Installed on a phone it opens full screen with no browser bars. The top bar blends into the screen and turns frosted as you scroll, and each screen's big title shrinks into it. The phone's back button (or back gesture) returns to your start screen (your subject's Coach, or the Overview) and closes the swipe feed, and each screen remembers where you had scrolled. Screens slide in from the side you tapped, and buttons press in when touched. Tapping the tab you're already on scrolls back to the top. The page doesn't bounce, pull to refresh or zoom: like a native app, there is no pinch or double-tap zoom, so all text is sized to read without it (16-17px body text on phones, nothing under 12px, buttons at least 44px tall). Notches and home bars are respected, and the status bar matches the light or dark theme. Long-press the app icon for shortcuts to Coach, Quiz and Swipe to learn. On a computer, navigation moves to a side rail.

Everything runs on your device. There is no account and no server. Your data is kept in this browser's storage, and progress from every earlier version carries over. The AI tutor is off unless you turn it on (see below).

## How the coach decides
- **Explanations for lost marks (`js/explain.js`):** these work offline, with no AI service. Each question is linked to the lesson notes that explain it, matched when the app was built and checked by hand. 31 questions, mostly calculations, have worked explanations written for them. The app shows the mark points you missed, the key idea, the common mistake when it applies, and a tip for that type of question (calculate, explain, compare and so on).
- **Recurring weaknesses (`js/weakness.js`):** these come from the last 60 days. The app flags points that stay weak on different days, topics with several weak points, question types where you score well below your average, and topics where you dropped marks in two or more papers. Each one has a "Fix it" practice set.
- **Adaptive difficulty:** the starting level comes from your recent accuracy, and each point's own mastery moves it up or down a step. Within a quiz, the level rises after two strong answers in a row and drops after a weak one.
- **Mastery** of a point comes from your marked answers, with recent answers counting most. A self-rating is only a weak first guess. Memory fades when a review is overdue.
- **Spaced repetition:** every point has a memory model based on the open FSRS algorithm (version 4.5 defaults). It tracks a stability (how long you'll remember the point) and a difficulty for each point, and predicts your recall today. The next review is set for when recall is predicted to fall to 90%, or 95% in the three weeks before that unit's exam, and there is always one review before the exam.
- **Grade chances:** the app simulates 2,000 possible exam results from your evidence and applies the IAL grade rules to each one. Each card also says which units make the prediction least certain and where 5 more UMS points would raise your A* chance most.
- **Exam frequency (`js/frequency.js`):** the share of marks each point earned in recent Pearson mark schemes. Units 1, 2, 4 and 5 are weighted, from Jan 2023 to Jun 2024 for WBI11, and Jun 2023, Jan 2024 and Jun 2024 for the others. Each point gets a weight from 0.75 to 1.6, and core practical points never go below 1. The practical units (3 and 6) are not weighted.
- **Self-learning (`js/adapt.js`):** the coach fits your personal forgetting curve and adjusts review gaps to match. It compares study methods and session lengths by how much mastery you gained, and changes the difficulty mix to your recent accuracy. The Insights tab shows what it has learned, and you can reset it there.

- **Confident mistakes:** an answer you were sure of but scored under 50% on is treated as a misconception. Those points move up the priority list and get their own action ("Fix N confident mistakes") until a later answer is strong.
- **Memory boxes:** a Leitner-style view of the FSRS memory model. A point's box comes from how long it is predicted to be remembered (under 1 day, 3 days, 1 week, 3 weeks, or longer).
- **Trajectory:** a straight line fitted through your daily readiness for the last six weeks, shown only with at least 5 readings over 14 days. It is labelled as a trend, not a promise.
- **Measured vs predicted:** accuracy, skills and confidence are what you actually scored. Grades and A* chances are predictions with a range, and the app never says you will get an A*.

## Exam board
The app covers **Pearson Edexcel International A Level** Biology (YBI11) and Chemistry (YCH11) only, and Settings says so. Other boards (AQA, OCR, CIE) are not supported: their specifications differ, and adding one means writing and checking its points and lessons.

## Optional AI tutor
Off by default. Everything else works without it.
- **What it does:** marks your written answers against the app's own mark scheme with a short reason for each point, and answers questions about a lesson inside that lesson. You can always override the marks it gives.
- **What it needs:** your own Anthropic API key from https://console.anthropic.com (Settings, AI tutor). Usage is billed to that account at Anthropic's published prices (https://www.anthropic.com/pricing); Haiku is the cheapest. You can choose the model (Opus 5.5 by default, Sonnet 5.5, or Haiku 5.5 for the lowest cost).
- **Privacy:** the key is stored only on this device, separately from your progress, and is never put in backups. Answers you send for marking go to Anthropic. Remove the key in Settings at any time.
- **How it's built (`js/tutor.js`):** direct calls from the browser to the Messages API with structured JSON output, so marks can be checked and clamped before they're used. Errors (no connection, wrong key, rate limits, overload) are shown in plain words and never lose your answer. Without a key, nothing is sent anywhere.
- **Testing so far:** the tutor was tested against a simulated API (correct replies, wrong key, overload, no connection, refusals, bad JSON). It has not yet been run with a real key, so the first real use is its first live test.

## Running it
- **On a computer:** open `index.html` in a browser. Everything works except installing it as an app.
- **On a phone:** host the folder on GitHub Pages, then use "Install app" or "Add to Home Screen". The steps are in `PHONE-SETUP.md`.
- **Tests:** open `tests/index.html` in the same browser. It checks the engine, migration and content, and it never touches your saved progress.

## The code (plain HTML, CSS and JavaScript, no build step)
| File | What it does |
|---|---|
| `index.html` | Page layout and the list of scripts |
| `js/phone.js` | Phone safety net for Chrome's Desktop site mode (loads first) |
| `css/style.css` | Look and feel. The light and dark themes are CSS variables at the top. |
| `js/data.js` | Units, topics and learning points (`BOARDS`) |
| `js/frequency.js`, `js/frequency-maths.js`, `js/frequency-physics.js` | How often each point is examined (`EXAM_FREQ`) |
| `js/lessons-maths-p1.js` to `-p4.js`, `-m1.js`, `-s1.js`, `-d1.js` | Maths lessons and their multiple-choice questions (`LESSONS`, `MCQ_MATHS`) |
| `js/lessons-physics-u1.js`, `-u2.js`, `-u4.js`, `-u5.js`, `-practical.js` | Physics lessons and their multiple-choice questions (`LESSONS`, `MCQ_PHYS`) |
| `js/physics.js` | Physics answer checker: units, prefixes, standard form and significant figures |
| `js/maths.js` | Maths notation (KaTeX), the answer checker, mark-scheme key and worked solutions |
| `vendor/katex/` | KaTeX 0.16 (MIT licence), for maths notation offline |
| `js/lessons-biology.js`, `js/lessons-chemistry.js` | Lessons and questions (`LESSONS`), keyed by point id, e.g. `"bio-t1.0"` |
| `js/mcq-biology.js`, `js/mcq-chemistry.js` | One multiple-choice question per lesson (`MCQ`) |
| `js/revision.js` | Multiple choice, confidence, timing, memory boxes, interleaving, skills, trajectory, milestones and calendar reminders |
| `js/tutor.js` | Optional AI tutor (needs your own API key) |
| `js/core.js` | Saved data, migration, snapshots, dates and spaced repetition |
| `js/engine.js` | Readiness engine: mastery, predictions, priorities and today's actions |
| `js/explain.js` | Explanations for lost marks, and question types |
| `js/weakness.js` | Recurring weaknesses |
| `js/adapt.js` | Self-learning coach |
| `js/feed.js` | Swipe feed |
| `js/home.js` | Overview, subject spaces and the subject switcher |
| `js/coach.js`, `js/learn.js`, `js/practice.js`, `js/insights.js`, `js/plan.js`, `js/settings.js` | One file per tab |
| `js/ui.js`, `js/main.js` | Shared pieces (icons, charts), navigation and start-up |
| `sw.js` | Offline support. Change `VERSION` whenever you change any file. |
| `tests/index.html` | Engine tests |

## Notes
- Learning points are paraphrased from the 2018 IAL specifications, and they were checked twice against them. Check exact wording in the official specifications.
- The multiple-choice questions are original too, each written from its lesson's notes. Like the rest of the content, they have not been reviewed by a teacher or by Pearson.
- Questions and mark schemes are original, written for this app in the style of IAL questions. No Pearson questions are copied. Past papers are still the best final test.
- **Maths accuracy:** every numerical answer in the Maths lessons (211 checks) was recomputed independently before release, and the build stops if any lesson disagrees: with a computer algebra system for P1 to P4, M1 and S1 (Normal probabilities with SciPy), and for D1 by running each algorithm (sorts, binary search, bin packing, Kruskal, Prim, Dijkstra, route inspection, nearest neighbour, critical path, linear programming) in code from its IAL definition, including an exhaustive search proving the two-worker schedule optimal. A second pass parsed every worked step and checked each numerical equality and each line of algebra, and each worked example and quiz answer was read again by hand. All notation was rendered with KaTeX to catch errors. This is careful checking, not a review by a teacher or by Pearson.
- **Maths exam frequency:** weights come from Pearson's examiner reports: six sessions each for P1, P2 and P3 (October 2023 to June 2025) and five for P4. Older C12 (WMA01) and C34 (WMA02) reports from three sessions each were mapped onto the current units and count at half weight. Every topic they tested is still on the current specification, though some moved unit (the trapezium rule, once in C34, is now P2). M1 and S1 use six sessions each (October 2023 to June 2025) and D1 five (June 2023 to June 2025; D1 has no October sitting). Older papers are not used for the applied units yet.
- **Physics accuracy:** every numerical answer (127 checks) is computed in code from the question's data with the data-sheet constants, and a test confirms the app's own checker accepts each stated answer. An independent second check then re-solved about 190 numerical items from the question text alone and read every note, mark scheme and multiple-choice question. It found one wrong rounding and one diffraction-grating question whose answer was infrared light, plus eleven small wording points; all were fixed before release. This is careful checking, not a review by a teacher or by Pearson.
- **Physics exam frequency:** weights come from Pearson's examiner reports for WPH11, WPH12, WPH14 and WPH15: June 2024, October 2024, January 2025 and June 2025 (for WPH11, January 2024 replaces June 2024, whose report file could not be read). Units 3 and 6 are written practical papers, so their lessons follow the core practicals and skills in the specification. Question papers and mark schemes were not read directly; the examiner reports describe every question.
