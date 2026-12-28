/* Offline support for the FREC prep course (FREC 3, 4 and 5).
   Opens instantly from the phone's storage, then quietly fetches any newer files for next time. */
const V = "frec-v4";
const SHELL = ["./", "index.html", "course3.js", "bank3.js", "course4.js", "bank4.js", "course5.js", "bank5.js", "ecg.js", "figs.js", "figs2.js", "bank3x.js", "bank4x.js", "bank5x.js",
  "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const url = new URL(r.url);
  if (url.origin === location.origin) {
    e.respondWith(caches.open(V).then(c => c.match(r, { ignoreSearch: true }).then(hit => {
      const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; })
        .catch(() => hit || c.match("index.html"));
      return hit || net;
    })));
  } else if (/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(V).then(c => c.match(r).then(hit => hit || fetch(r).then(res => {
      c.put(r, res.clone()); return res;
    }).catch(() => hit))));
  }
});
