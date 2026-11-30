/*
  Service worker: lets the installed app work with no internet.
  On first visit it saves (caches) every file below. After that it serves
  them from the phone. When you change the app, bump VERSION so phones
  download the new files.
*/
const VERSION = "astar-v2";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest", "./css/style.css",
  "./js/data.js", "./js/lessons-biology.js", "./js/lessons-chemistry.js",
  "./js/core.js", "./js/checklist.js", "./js/learn.js", "./js/quiz.js", "./js/today.js",
  "./js/dashboard.js", "./js/papers.js", "./js/plan.js", "./js/main.js",
  "./icons/logo.svg", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-192.png",
  "./icons/maskable-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(FILES)));
  self.skipWaiting();
});

// Delete caches from older versions.
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))));
  self.clients.claim();
});

// Serve from the cache first; fall back to the network (for links to Pearson etc.).
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((hit) => hit || fetch(event.request))
  );
});
