const CACHE_NAME = "eps-topik-hub-2024-v27";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./app.js",
  "./manifest.json",
  "./icon-192.png?v=4",
  "./icon-512.png?v=4"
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
  if (url.hostname.includes("script.google.com") || url.hostname.includes("translate.google") || url.hostname.includes("kakao.com") || url.hostname.includes("youdao.com") || url.hostname.includes("mymemory.translated.net")) {
    return;
  }

  // Cache-first for Google Fonts
  if (url.hostname.includes("fonts.googleapis.com") || url.hostname.includes("fonts.gstatic.com")) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => cached))
    );
    return;
  }

  // Same-origin requests: network-first with safe cache fallback
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          // Only fall back to index.html for page navigations, NEVER for icons/images/JSON
          if (req.mode === "navigate") {
            return caches.match("./index.html", { ignoreSearch: true }) || caches.match("./", { ignoreSearch: true });
          }
          return Response.error();
        })
      )
    );
  }
});
