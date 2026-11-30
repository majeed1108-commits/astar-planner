# A* Study Planner (Edexcel IAL Biology and Chemistry)

An offline study planner built around past papers. It is one file, `index.html`, and needs no internet, install or account.

## How to run it
1. Download `index.html` to your laptop or phone.
2. Double-click it, or open it in Chrome, Edge, Safari or Firefox.
3. That's it. Your ratings, papers and plan save automatically in that browser on that device. Use **Settings & backup → Download backup** to move them to another device.

## How to use it
1. **Spec checklist:** rate every learning point from 1 (lost) to 4 (exam-ready). Each unit shows the paper it is examined in.
2. **Learn:** 183 lessons covering every point in all 6 units of Biology and Chemistry (Units 3 and 6 cover practical skills), each with notes, key terms, phrases that earn marks, a common mistake and original exam-style questions. Write your answer, reveal the mark scheme, and mark yourself. When every question in a lesson is marked, your score sets that point's rating (90%+ = 4, 65%+ = 3, 35%+ = 2, otherwise 1). You can also open a lesson from the **Learn** button in the checklist.
3. **Past papers:** download papers, mark schemes and examiner reports free from Pearson (links are in the app). After each paper, log your mark and tick the topics where you dropped marks.
4. **Study plan:** enter your start date, exam date, weekly hours and the units you are sitting. Click **Make my plan**. Rebuild it after logging new papers.

How the plan works:
- Weak topics, and topics you dropped marks on in papers, get more time and come first. Subjects alternate.
- Every week includes exam questions. Their share rises from 25% to 50% while you are learning content.
- The last quarter of the weeks is exam practice: 70% full timed papers and 30% fixing weak spots.
- Short spaced recall sessions bring back topics from 1 and 3 weeks earlier.

## Changing the code yourself
Open `index.html` in a free editor such as VS Code. It is split into labelled parts:
- **Part A, data (`BOARDS`):** the subjects, units, topics and learning points. To add Cambridge (9700/9701), copy the `"edexcel-ial"` block, rename it and fill it in. It will then appear in Settings.
- **Part A2, lessons (`LESSONS`):** teaching notes and questions, keyed by point id (for example `"bio-t1.0"` is the first point of Topic 1). Add a lesson for another unit by adding an entry with its point id. It appears in the Learn tab automatically.
- **Part B:** saving and loading (localStorage).
- **Part C:** the checklist. **Part C2:** the Learn tab and self-marking.
- **Part D:** the plan generator. Change `NEED` to change how much weak topics are weighted, or `ppShare` to change how much time goes to papers.
- **Part D2:** the past paper log.

Save the file and refresh the browser to see your change.

## Notes
- The learning points are my short paraphrases of the 2018 specifications, written for revision. They are not the official wording. Check topic titles and points against the official spec (linked in the app) before relying on them.
- The questions and mark schemes are original, written for this app in the style of IAL questions. Real past papers are still the best final test.
- No questions from past papers are copied into the app, because they are Pearson's copyright. You download the papers yourself.
