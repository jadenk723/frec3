/* Offline support for the FREC prep course (FREC 3, 4 and 5).
   With signal it always loads the newest files (and saves them); with no signal it opens from the phone's saved copy. */
const V = "frec-v5";
const SHELL = ["./", "index.html", "course3.js", "bank3.js", "course4.js", "bank4.js", "course5.js", "bank5.js", "ecg.js", "figs.js", "figs2.js", "figs3.js", "bank3x.js", "bank4x.js", "bank5x.js",
  "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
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
    /* network first, with a short wait, then the saved copy */
    e.respondWith(caches.open(V).then(c => {
      const net = fetch(r, { cache: "no-cache" }).then(res => { if (res.ok) c.put(r, res.clone()); return res; });
      const timeout = new Promise(res => setTimeout(res, 4000));
      return Promise.race([net.catch(() => null), timeout]).then(res => res || c.match(r, { ignoreSearch: true })
        .then(hit => hit || net.catch(() => c.match("index.html"))));
    }));
  } else if (/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(V).then(c => c.match(r).then(hit => hit || fetch(r).then(res => {
      c.put(r, res.clone()); return res;
    }).catch(() => hit))));
  }
});
