/*
  Service worker: lets the installed app work with no internet.
  On first visit it caches every file below; after that it serves them from
  the phone. When the app changes, VERSION is bumped so phones fetch the new
  files. Your saved progress is in localStorage, which updates never touch.
*/
const VERSION = "astar-v7.0.0";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest", "./css/style.css", "./css/arabic.css", "./js/phone.js",
  "./js/data.js", "./js/frequency.js", "./js/lessons-biology.js", "./js/lessons-chemistry.js",
  "./js/mcq-biology.js", "./js/mcq-biology-more.js", "./js/mcq-chemistry.js", "./js/mcq-chemistry-more.js", "./js/exam-biology.js",
  "./js/exam-chemistry.js", "./js/exam-physics.js", "./js/core.js", "./js/activity-log.js", "./js/engine.js", "./js/explain.js", "./js/adapt.js", "./js/causes.js", "./js/lost-marks.js", "./js/weakness.js", "./js/revision.js", "./js/habit.js", "./js/tutor.js", "./js/ui.js", "./js/coach.js", "./js/home.js", "./js/review.js", "./js/today.js", "./js/focus.js", "./js/setup.js", "./js/week.js", "./js/ladder.js", "./js/variants.js", "./js/variants-chem1.js", "./js/variants-chem2.js", "./js/variants-bio1.js", "./js/variants-bio2.js", "./js/variants-phys1.js", "./js/variants-phys2.js", "./js/variants-maths1.js", "./js/variants-maths2.js", "./js/variants-maths3.js", "./js/variants-maths4.js", "./js/orig-kit.js", "./js/orig-practical2.js", "./js/orig-wbi15.js", "./js/orig-wch15.js", "./js/orig-wbi14.js", "./js/orig-wch14.js", "./js/orig-practical.js", "./js/orig-wbi12.js", "./js/orig-wch12.js", "./js/orig-wbi11.js", "./js/orig-wch11.js", "./js/boundaries.js", "./js/marking.js", "./js/talk.js", "./js/teach.js", "./js/quiz-lesson.js", "./js/quiz-chem-u1.js", "./js/quiz-kit.js", "./js/quiz-chem-u1b.js", "./js/quiz-chem-u1c.js", "./js/quiz-chem-u2a.js", "./js/quiz-chem-u2b.js", "./js/quiz-chem-u2c.js", "./js/quiz-chem-u4a.js", "./js/quiz-chem-u4b.js", "./js/quiz-chem-u5a.js", "./js/quiz-chem-u5b.js", "./js/quiz-chem-prac.js", "./js/quiz-bio-t1.js", "./js/quiz-bio-t2.js", "./js/quiz-bio-t3.js", "./js/quiz-bio-t4.js", "./js/quiz-bio-p1.js", "./js/quiz-bio-t5.js", "./js/quiz-bio-t6.js", "./js/quiz-bio-t7.js", "./js/quiz-bio-t8.js", "./js/quiz-bio-p2.js", "./js/teach-maths-p1.js", "./js/teach-bio-u1.js", "./js/teach-bio-u2.js", "./js/teach-bio-u4.js", "./js/teach-bio-u5.js", "./js/teach-bio-prac.js", "./js/teach-chem-u1.js", "./js/teach-kit.js", "./js/teach-maths-p1b.js", "./js/teach-maths-p2.js", "./js/teach-maths-p2b.js", "./js/teach-maths-m1.js", "./js/teach-maths-m1b.js", "./js/teach-maths-s1.js", "./js/teach-maths-p3.js", "./js/teach-maths-p4.js", "./js/teach-maths-p4b.js", "./js/teach-physics-u1.js", "./js/teach-physics-u1b.js", "./js/teach-physics-u2.js", "./js/teach-physics-u2b.js", "./js/teach-physics-u4.js", "./js/teach-physics-u4b.js", "./js/teach-physics-u5.js", "./js/teach-physics-u5b.js", "./js/teach-physics-prac.js", "./js/teach-chem-u1b.js", "./js/teach-chem-u2.js", "./js/teach-chem-u4.js", "./js/teach-chem-u5.js", "./js/teach-chem-prac.js", "./js/astar-chem-u1.js", "./js/astar-chem-u2.js", "./js/astar-chem-u4.js", "./js/astar-chem-u5.js", "./js/astar-chem-prac.js", "./js/astar-bio-u1.js", "./js/astar-bio-u2.js", "./js/astar-bio-u4.js", "./js/astar-bio-u5.js", "./js/astar-bio-prac.js", "./js/astar.js", "./js/paper-map.js", "./js/refreshers-data.js", "./js/refreshers.js", "./js/learn.js",
  "./js/practice.js", "./js/mock.js", "./js/real-papers.js", "./js/papers.js", "./js/feed.js", "./js/insights.js", "./js/plan.js", "./js/arabic-days.js", "./js/arabic.js", "./js/arabic-adapt.js", "./js/arabic-voice.js", "./js/arabic-play.js", "./js/arabic-story.js", "./js/sync.js", "./vendor/qrcode/qrcode.js", "./js/attempts.js", "./js/mistakes.js", "./js/question-bank.js", "./js/mastery.js", "./js/planner.js", "./js/hygiene.js", "./js/tutor-modes.js", "./js/dashboard.js", "./js/settings.js", "./js/main.js",
  "./js/frequency-maths.js", "./js/lessons-maths-p1.js", "./js/lessons-maths-p2.js", "./js/lessons-maths-p3.js", "./js/lessons-maths-p4.js", "./js/lessons-maths-m1.js", "./js/lessons-maths-s1.js", "./js/lessons-maths-d1.js", "./js/lessons-maths-m2.js", "./js/lessons-maths-s2.js", "./js/lessons-maths-fp1.js", "./js/lessons-maths-fp2.js", "./js/lessons-maths-fp3.js", "./js/lessons-maths-m3.js", "./js/lessons-maths-s3.js", "./js/mcq-maths-more.js", "./js/exam-maths.js", "./js/maths.js",
  "./js/frequency-physics.js", "./js/lessons-physics-u1.js", "./js/lessons-physics-u2.js", "./js/lessons-physics-u4.js", "./js/lessons-physics-u5.js",
  "./js/lessons-physics-practical.js", "./js/mcq-physics-more.js", "./js/physics.js",
  "./vendor/katex/katex.min.js", "./vendor/katex/katex.min.css", "./vendor/katex/auto-render.min.js",
  "./vendor/katex/fonts/KaTeX_AMS-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Main-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2",
  "./vendor/katex/fonts/KaTeX_Main-Italic.woff2",
  "./vendor/katex/fonts/KaTeX_Main-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2",
  "./vendor/katex/fonts/KaTeX_Math-Italic.woff2",
  "./vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2",
  "./vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2",
  "./vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Script-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size1-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size2-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size3-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Size4-Regular.woff2",
  "./vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2",
  "./icons/logo.svg", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-192.png",
  "./icons/maskable-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png"
];

self.addEventListener("install", (event) => {
  // cache: "reload" skips the browser HTTP cache, so a new version never stores old files.
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))));
  self.clients.claim();
});

// Cache first; fall back to the network (Pearson links); offline page falls back to the app.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  // Sync talks to GitHub directly: never answer those requests from the cache.
  if (/(^|\.)(api\.github\.com|githubusercontent\.com)$/.test(new URL(event.request.url).hostname)) return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((hit) => hit || fetch(event.request).catch(() =>
      event.request.mode === "navigate" ? caches.match("./index.html") : Response.error()))
  );
});
