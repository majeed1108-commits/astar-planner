# A* Coach (version 3)

A free, offline study coach for Pearson Edexcel International A Level Biology (YBI11) and Chemistry (YCH11). It works in any browser and installs on a phone as an app (see `PHONE-SETUP.md`).

Live app: https://majeed1108-commits.github.io/astar-planner/

## What's in it
- **Coach (home):** your A* readiness score, predicted grade for each subject with a likely range, exam countdowns, and today's actions ranked by what will raise your grade most. Each action says why it was picked.
- **Learn:** 198 lessons, one for every learning point in all 6 units of both subjects. Each has notes, key terms, phrases that earn marks, a common mistake and original exam-style questions you mark yourself. Each lesson also says how often its point is examined. There's a topic map and a **swipe feed** of quick recall cards.
- **Practice:** smart quizzes that pick your weak, due and often-examined points, and a log for past papers (marks, A boundary, topics where you dropped marks). Tick the mark-scheme points you made; when you drop marks, the app explains why (see below). Difficulty adapts as you go.
- **Insights:** an interactive dashboard. Filter by subject and period, tap a unit to see its topics, and tap a topic to see every point with your recall today and its next review. It also shows predicted grades with the **chance of A*, A and B**, recurring weaknesses, accuracy by question type, memory and upcoming reviews, and **what the coach has learned about you**.
- **Plan:** an adaptive weekly plan with an exam date per unit. Time goes to weak and often-examined topics, and you can rebuild it from today as your evidence changes.
- **Settings:** goals, light or dark theme, backup and restore, and daily automatic snapshots.

**It feels like an app, not a web page.** Installed on a phone it opens full screen with no browser bars. The top bar blends into the screen and turns frosted as you scroll, and each screen's big title shrinks into it. The phone's back button (or back gesture) returns to Coach and closes the swipe feed, and each screen remembers where you had scrolled. Screens slide in from the side you tapped, and buttons press in when touched. Tapping the tab you're already on scrolls back to the top. The page doesn't bounce, pull to refresh or zoom on a double tap (pinch zoom still works). Notches and home bars are respected, and the status bar matches the light or dark theme. Long-press the app icon for shortcuts to Coach, Quiz and Swipe to learn. On a computer, navigation moves to a side rail.

Everything runs on your device. There is no account, no server and no live AI. Your data is kept in this browser's storage, and progress from versions 1 and 2 carries over.

## How the coach decides
- **Explanations for lost marks (`js/explain.js`):** these work offline, with no AI service. Each question is linked to the lesson notes that explain it, matched when the app was built and checked by hand. 31 questions, mostly calculations, have worked explanations written for them. The app shows the mark points you missed, the key idea, the common mistake when it applies, and a tip for that type of question (calculate, explain, compare and so on).
- **Recurring weaknesses (`js/weakness.js`):** these come from the last 60 days. The app flags points that stay weak on different days, topics with several weak points, question types where you score well below your average, and topics where you dropped marks in two or more papers. Each one has a "Fix it" practice set.
- **Adaptive difficulty:** the starting level comes from your recent accuracy, and each point's own mastery moves it up or down a step. Within a quiz, the level rises after two strong answers in a row and drops after a weak one.
- **Mastery** of a point comes from your marked answers, with recent answers counting most. A self-rating is only a weak first guess. Memory fades when a review is overdue.
- **Spaced repetition:** every point has a memory model based on the open FSRS algorithm (version 4.5 defaults). It tracks a stability (how long you'll remember the point) and a difficulty for each point, and predicts your recall today. The next review is set for when recall is predicted to fall to 90%, or 95% in the three weeks before that unit's exam, and there is always one review before the exam.
- **Grade chances:** the app simulates 2,000 possible exam results from your evidence and applies the IAL grade rules to each one. Each card also says which units make the prediction least certain and where 5 more UMS points would raise your A* chance most.
- **Exam frequency (`js/frequency.js`):** the share of marks each point earned in recent Pearson mark schemes. Units 1, 2, 4 and 5 are weighted, from Jan 2023 to Jun 2024 for WBI11, and Jun 2023, Jan 2024 and Jun 2024 for the others. Each point gets a weight from 0.75 to 1.6, and core practical points never go below 1. The practical units (3 and 6) are not weighted.
- **Self-learning (`js/adapt.js`):** the coach fits your personal forgetting curve and adjusts review gaps to match. It compares study methods and session lengths by how much mastery you gained, and changes the difficulty mix to your recent accuracy. The Insights tab shows what it has learned, and you can reset it there.

## Running it
- **On a computer:** open `index.html` in a browser. Everything works except installing it as an app.
- **On a phone:** host the folder on GitHub Pages, then use "Install app" or "Add to Home Screen". The steps are in `PHONE-SETUP.md`.
- **Tests:** open `tests/index.html` in the same browser. It checks the engine, migration and content, and it never touches your saved progress.

## The code (plain HTML, CSS and JavaScript, no build step)
| File | What it does |
|---|---|
| `index.html` | Page layout and the list of scripts |
| `css/style.css` | Look and feel. The light and dark themes are CSS variables at the top. |
| `js/data.js` | Units, topics and learning points (`BOARDS`) |
| `js/frequency.js` | How often each point is examined (`EXAM_FREQ`) |
| `js/lessons-biology.js`, `js/lessons-chemistry.js` | Lessons and questions (`LESSONS`), keyed by point id, e.g. `"bio-t1.0"` |
| `js/core.js` | Saved data, migration, snapshots, dates and spaced repetition |
| `js/engine.js` | Readiness engine: mastery, predictions, priorities and today's actions |
| `js/explain.js` | Explanations for lost marks, and question types |
| `js/weakness.js` | Recurring weaknesses |
| `js/adapt.js` | Self-learning coach |
| `js/feed.js` | Swipe feed |
| `js/coach.js`, `js/learn.js`, `js/practice.js`, `js/insights.js`, `js/plan.js`, `js/settings.js` | One file per tab |
| `js/ui.js`, `js/main.js` | Shared pieces (icons, charts), navigation and start-up |
| `sw.js` | Offline support. Change `VERSION` whenever you change any file. |
| `tests/index.html` | Engine tests |

## Notes
- Learning points are paraphrased from the 2018 IAL specifications, and they were checked twice against them. Check exact wording in the official specifications.
- Questions and mark schemes are original, written for this app in the style of IAL questions. No Pearson questions are copied. Past papers are still the best final test.
