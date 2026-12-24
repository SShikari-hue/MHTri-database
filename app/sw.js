// Cache-first service worker: after the first visit the app works with no connection.
const CACHE = 'mhtri-db-93d05238dc';
const FILES = ["./","./index.html","./style.css","./setsearch.js","./app.js","./data.js","./icon.svg","./manifest.webmanifest","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-192.png","./icons/maskable-512.png","./img/247353820c09.png","./img/2a3cfcd19d0a.png","./img/37c29cb7d8f6.png","./img/39b277004d58.png","./img/3dc3fcd8c534.png","./img/3ff88193d0d3.png","./img/491c331fe07d.png","./img/4ac0f809eddd.png","./img/5f3a46f48f9d.png","./img/6ce0bee9519a.png","./img/7068c43b15bd.png","./img/872982d2c5d1.png","./img/906ac1ec8255.png","./img/9975ded92715.png","./img/9d093fc1424e.png","./img/ac327bf469ad.png","./img/ac966e53a898.png","./img/afc1374f41ec.png","./img/bd32ce95a0ae.png","./img/be05db53eb10.png","./img/c6b1e94e69c6.png","./img/cd3b1c63e880.png","./img/ea039056f3e7.png","./img/f3bfdaa7026b.png","./img/f7cbf43d42d2.png"];
// cache: 'reload' skips the browser's HTTP cache (GitHub Pages lets it keep files 10 minutes), so a new version never
// stores the previous app.js or data.js
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // pages opened from the home screen or a shortcut may carry a query or a hash: answer them with the cached app
  const nav = e.request.mode === 'navigate';
  e.respondWith(caches.match(e.request, { ignoreSearch: nav }).then(r => r || (nav ? caches.match('./index.html') : null)).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  })));
});
