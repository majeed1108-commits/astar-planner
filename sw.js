/*
  Service worker: lets the installed app work with no internet.
  On first visit it caches every file below; after that it serves them from
  the phone. When the app changes, VERSION is bumped so phones fetch the new
  files. Your saved progress is in localStorage, which updates never touch.
*/
const VERSION = "astar-v5.0";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest", "./css/style.css", "./js/phone.js",
  "./js/data.js", "./js/frequency.js", "./js/lessons-biology.js", "./js/lessons-chemistry.js",
  "./js/mcq-biology.js", "./js/mcq-chemistry.js", "./js/core.js", "./js/engine.js", "./js/explain.js", "./js/adapt.js", "./js/weakness.js", "./js/revision.js", "./js/tutor.js", "./js/ui.js", "./js/coach.js", "./js/home.js", "./js/learn.js",
  "./js/practice.js", "./js/feed.js", "./js/insights.js", "./js/plan.js", "./js/settings.js", "./js/main.js",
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
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((hit) => hit || fetch(event.request).catch(() =>
      event.request.mode === "navigate" ? caches.match("./index.html") : Response.error()))
  );
});
