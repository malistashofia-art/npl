const CACHE_NAME = "eps-topik-hub-2024-v2";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./Flashcard_EPS_TOPIK_Bab_1-60_2024.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Never cache Google Apps Script Cloud Sync or live TTS requests
  if (url.hostname.includes("script.google.com") || url.hostname.includes("translate.google") || url.hostname.includes("kakao.com") || url.hostname.includes("youdao.com")) {
    return;
  }

  // Cache-first for Google Fonts
  if (url.hostname.includes("fonts.googleapis.com") || url.hostname.includes("fonts.gstatic.com")) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        return res;
      }).catch(() => cached))
    );
    return;
  }

  // Network-first with offline cache fallback for HTML & app assets
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => caches.match(req).then((c) => c || caches.match("./index.html") || caches.match("./Flashcard_EPS_TOPIK_Bab_1-60_2024.html")))
    );
  }
});
