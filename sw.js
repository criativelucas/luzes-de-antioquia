// Offline support: the page itself is fetched fresh when online; everything else
// (three.js from the CDN, fonts, photographs) is served from the cache once seen.
const CACHE = 'antioquia-v2'; // bump when a file in art/ changes
const ART = ['banner', 'book', 'card', 'cardy', 'close', 'cloth', 'deco', 'faces', 'icons', 'linen', 'medal', 'mosaic', 'note', 'paper', 'places', 'ribbon', 'slot', 'tab', 'wood'].map(n => `art/${n}.webp`);
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'logo.webp', 'icon-192.png', ...ART])).then(() => self.skipWaiting())); });
// other projects share this github.io origin, so only this game's old caches are removed
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('antioquia-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET' || !req.url.startsWith('http')) return;
  const put = res => { if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };
  if (req.mode === 'navigate') { e.respondWith(fetch(req).then(put).catch(() => caches.match(req).then(r => r || caches.match('./')))); return; }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(put)));
});
