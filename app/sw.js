// Cache-first service worker: after the first visit the app works with no connection.
const CACHE = 'mhtri-db-21650ed522';
const FILES = ["./","./index.html","./style.css","./setsearch.js","./app.js","./data.js","./icon-v2.svg","./manifest.webmanifest","./icons/apple-touch-icon-v2.png","./icons/icon-192-v2.png","./icons/icon-512-v2.png","./icons/maskable-192-v2.png","./icons/maskable-512-v2.png","./img/01e82f70c4d7.svg","./img/247353820c09.png","./img/2a3cfcd19d0a.png","./img/37c29cb7d8f6.png","./img/39b277004d58.png","./img/3dc3fcd8c534.png","./img/466e90909774.png","./img/491c331fe07d.png","./img/4ac0f809eddd.png","./img/564ef80d987a.svg","./img/7068c43b15bd.png","./img/771a0cdc7e4d.svg","./img/872982d2c5d1.png","./img/906ac1ec8255.png","./img/9975ded92715.png","./img/ac327bf469ad.png","./img/ac966e53a898.png","./img/be05db53eb10.png","./img/c6b1e94e69c6.png","./img/cd3b1c63e880.png","./img/de33996732c3.svg","./img/e83764f9f709.svg","./img/f3bfdaa7026b.png","./img/f6b48ac54aa8.svg","./img/f7cbf43d42d2.png","./img/f9931869ea07.svg"];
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
