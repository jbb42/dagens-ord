// Netværk først, gemt kopi når man er offline.
const CACHE = 'dagens-ord-7';
const FILES = ['./', 'index.html', 'words.js', 'pick.js', 'manifest.webmanifest', 'icon.svg', 'fonts/eb-garamond-400-normal.woff2', 'fonts/eb-garamond-400-italic.woff2', 'fonts/eb-garamond-600-normal.woff2', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('dagens-ord-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
