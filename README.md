# A* Study Planner (version 2)

A free, offline study app for Pearson Edexcel International A Level Biology (YBI11) and Chemistry (YCH11). It works in any browser and installs on a phone as an app (see `PHONE-SETUP.md`).

## What's in it
- **Today:** daily goal ring, streak, weekly paper goal, exam countdown, and a "Study next" list ranked by how weak each point is, which reviews are due, marks lost in past papers, and how close each unit's exam is.
- **Learn:** 183 lessons (every point in all 6 units of both subjects) with notes, key terms, phrases that earn marks, common mistakes and original exam-style questions you self-mark.
- **Quiz:** smart quizzes that pick your weak and due points. They mix exam questions with quick-recall cards made automatically from the notes. Every answer updates the point's rating and its next review date (spaced repetition). It all runs on the device; there is no live AI or internet needed.
- **Progress:** readiness, streaks and statistics, plus graphs: mastery by unit, daily activity heatmap, marks per week, past paper scores against the A* line, and weakest topics. Hover or tap for numbers; each chart has a table view.
- **Checklist:** rate every spec point 1 to 4.
- **Past papers:** log your marks and the topics you dropped marks on.
- **Plan:** an adaptive weekly plan with a separate exam date per unit, exam-practice windows before each exam, and a prompt to rebuild from today when your ratings change.
- **Settings:** goals, light/dark theme, backup and restore.

Your data stays on your device (localStorage). Progress from version 1 carries over.

## Running it
- **On a computer:** open `index.html` in a browser. Everything works except installing as an app.
- **On a phone:** host the folder on GitHub Pages and use "Install app" / "Add to Home Screen". Steps are in `PHONE-SETUP.md`.

## The code (all plain HTML, CSS and JavaScript, no build step)
| File | What it does |
|---|---|
| `index.html` | Page layout and the list of scripts |
| `css/style.css` | Look and feel; light and dark themes are CSS variables at the top |
| `js/data.js` | Units, topics and learning points (`BOARDS`) |
| `js/lessons-biology.js`, `js/lessons-chemistry.js` | Lessons and questions (`LESSONS`), keyed by point id like `"bio-t1.0"` |
| `js/core.js` | Saved data, dates, streaks, spaced repetition (`updateSrs`) and the priority score (`pointPriority`) |
| `js/today.js`, `js/learn.js`, `js/quiz.js`, `js/dashboard.js`, `js/checklist.js`, `js/papers.js`, `js/plan.js` | One file per tab |
| `js/main.js` | Icons, tabs, settings and start-up |
| `sw.js` | Offline support; bump `VERSION` whenever you change any file |

Ideas to try: change `NEED` or `urgency()` in `core.js` to change what gets prioritised, or the share of past-paper time in `plan.js`.

## Notes
- Learning points are paraphrased from the 2018 specifications for revision; check exact wording in the official specs linked in the app.
- Questions and mark schemes are original, written for this app in the style of IAL questions. Real past papers are still the best final test. No Pearson questions are copied.
