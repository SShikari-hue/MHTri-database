// Cache-first service worker: after the first visit the app works with no connection.
const CACHE = 'mhtri-db-d54123838e';
const FILES = ["./","./index.html","./style.css","./setsearch.js","./app.js","./data.js","./icon.svg","./manifest.webmanifest","./img/2202f3386951.png","./img/3ee86931d25c.png","./img/5466a305285e.png","./img/60fbda541266.png","./img/6489b2aa29d7.png","./img/6b182b776510.png","./img/735c360596b1.png","./img/98029ef788ff.png","./img/a09c85156e1e.png","./img/a4ae1dff836a.png","./img/b9d788cda115.png","./img/bc951d05b736.png","./img/bd633904cbbc.png","./img/c14655b7165c.png","./img/c927aae150c4.png","./img/cf70663b6559.png","./img/ebf009829898.png","./img/edf94c78a4e0.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  })));
});
