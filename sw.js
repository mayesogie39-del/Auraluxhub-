/* Aura Luxe Hub service worker: lets the app install, open fast and work offline once visited.
   Bump VERSION when this file changes. Pages are network-first (updates arrive), built files and
   photos are cached. */
const VERSION = "aura-v9";
const SHELL = ["./", "aura.webmanifest", "icons/aura-192.png", "icons/aura-512.png", "icons/aura-apple-180.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // fonts and the old photo address go straight to the network

  // the page itself: network first so new versions show up, cached copy when offline
  if (req.mode === "navigate") {
    // only the shop's own pages are handled here; other pages in this folder (like /students/) load normally from the network
    const root = new URL("./", self.location).pathname;
    if (url.pathname !== root && url.pathname !== root + "index.html") return;
    e.respondWith(
      fetch(req.url, { cache: "no-store" }).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put("./", copy)); return res; })
        .catch(() => caches.match("./"))
    );
    return;
  }

  // built files and icons: cache first (their names change when they change)
  if (url.pathname.includes("/assets/") || url.pathname.includes("/icons/")) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })));
    return;
  }

  // product photos: show the saved one right away, refresh it in the background
  if (url.pathname.includes("/img/")) {
    e.respondWith(
      caches.open(VERSION).then((c) =>
        c.match(req).then((hit) => {
          const net = fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
          return hit || net;
        })
      )
    );
  }
});
