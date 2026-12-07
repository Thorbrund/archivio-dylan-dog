// Funzionamento offline: tiene in memoria i file dell'app. I dati della collezione NON passano di qui.
const CACHE = "archivio-dd-v3";
const FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "titoli.json",
  // riconoscimento del numero (scaricato una volta sola, poi funziona senza internet)
  "vendor/tesseract/tesseract.min.js", "vendor/tesseract/worker.min.js", "vendor/lang/eng.traineddata.gz",
  "vendor/core/tesseract-core-relaxedsimd-lstm.wasm.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // i file pesanti del lettore non cambiano: prima la copia salvata
  if (url.pathname.includes("/vendor/")) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return res; })));
    return;
  }
  // il resto: prima la rete (per ricevere aggiornamenti), se manca internet la copia salvata
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
