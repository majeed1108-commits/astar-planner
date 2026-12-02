# Motivation loop (v6.1)

A* Coach is for 16 to 18 year olds, so the goal is a strong, healthy study habit, not "as addictive as TikTok". Every reward in the app comes from real learning evidence, and the same loop that brings a student back is the loop that raises their grade. Code: `js/habit.js`, with small hooks in `core.js`, `coach.js`, `home.js`, `practice.js`, `insights.js` and `settings.js`.

## The loop

| Stage | In consumer apps | In A* Coach |
|---|---|---|
| Trigger | push notification, boredom | the student's own calendar reminder (Settings), reviews due, an open first-week step, tomorrow's reviews named at the end of every session |
| Action | tap, scroll | answer a question: retrieval practice, mixed across topics, at the right difficulty |
| Variable reward | the next video | what the answer actually did: new points lit, a point moved up a memory box, a point reaching long-term memory, a confident mistake fixed, a streak day secured, a rest day earned. It varies because evidence varies; nothing is random |
| Investment | likes, follows | exam dates, evidence on more points, a better plan; the more you answer, the sharper the coach |

## What was built

1. **First-run hook (kills the wall of zeros).** A new student sees "See where you stand in 60 seconds": three multiple-choice questions on the most examined points of a subject's first unit, from different topics. Results show the unit as dots with the answered points lighting up, what was earned, and that missed points return tomorrow. Subjects with no answers show "Not started" with what is there to discover, not 0 ready, 0/101 and 0 of 382.
2. **First estimate gate.** Until a subject has 10 answers (or a paper or result), the Coach and Overview show "N more answers to your first estimate" with a progress bar, instead of a grade. A grade from three answers is mostly noise, and a "U" after a first try teaches nothing. The estimate appears with its honest range as soon as there is enough evidence. Nothing is padded.
3. **What you earned + one honest next step.** Every quiz ends with the earned list, then one offer: "Fix what you missed (3 questions)" or "One more: 3 harder questions". After 11 pm, or after 45 minutes in one sitting, the offer is replaced by a rest note. Tomorrow's reviews are always named (an open loop that is also spaced repetition).
4. **Streaks that count study, with rest days.** A study day is any answer, lesson, paper or mock exam. Opening the app counts for nothing. Everyone starts with one rest day, earns one per 7 study days in a row and can hold two. A rest day automatically bridges a missed day. A longer gap is not bridged and nothing is shamed: the student sees "Welcome back. Everything is where you left it" and a 5-minute review of what slipped.
5. **Your first week.** Seven real study steps (answer first questions, add exam dates, finish a lesson, review on another day, reach 30 answers, try timed work or a mock, study on 3 days). The first is already done when it appears. Shown for two weeks or until done.
6. **Guardrails.** Late-night note (11 pm to 5 am), no "keep going" offers or comeback prompts late at night, a warning on reminders set after 9:30 pm, at most one reminder a day, and a "busy but not learning" note when over 70% of a week's answers are quick recall cards.
7. **Habit metrics in Insights.** Days studied (of 14), answers per study day, reviews done on time, and comebacks after a missed day, next to the existing accuracy, mastery and calibration.

## Changes to the original brief

- "As addictive as TikTok" became "a healthy habit that is hard to drop". The ethics section is now a set of hard rules, not a trade-off.
- Push notifications were dropped. A static PWA has no server to send them, and iOS only delivers them to installed apps with a server behind them. The app uses in-app nudges and the existing calendar reminder.
- The nine-section essay became this note plus working code, prioritised on the first week.
- Mock exams and quizzes count as study for streaks, goals and rewards (anything recorded through `recordAnswer` or `logActivity`).

## Healthy-habit checklist (every feature must pass)

- The reward needs real learning work. Opening the app earns nothing.
- No reward overstates mastery or the predicted grade.
- No guilt copy, no "you lost your streak", no countdowns built for urgency.
- Nothing invites more study after 11 pm, and long sittings end with a break.
- No social comparison, leaderboards or feeds.
- Each session has a clear end.

## Measuring it (on device; no analytics leave the phone)

Stickiness: days studied in 14, return after a missed day, streak length. Learning: answers per study day, mastery gain per session (already logged by `adapt.js`), reviews on time, predicted-grade trajectory, calibration (sure vs right). **Busy but not learning** is flagged when a student studies often but most answers are quick recall cards; the coach then suggests exam questions.

## Next, if wanted

Weekly review screen (what moved this week), a gentle "exam season" mode that tightens daily goals in the last 3 weeks, and a check on whether rest days are used as intended once there is real usage.
