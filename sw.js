// Service worker ringkas: ambil dari rangkaian dulu, guna simpanan bila tiada internet.
const SIMPAN = "puasaraya-v2";
const ASAS = ["/", "/style.css", "/app.js", "/struktur.js", "/produk.js", "/gambar/logo.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SIMPAN).then((c) => c.addAll(ASAS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== SIMPAN).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/admin")) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok && res.type === "basic") { const salin = res.clone(); caches.open(SIMPAN).then((c) => c.put(req, salin)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then((r) => r || (req.mode === "navigate" ? caches.match("/") : undefined)))
  );
});
