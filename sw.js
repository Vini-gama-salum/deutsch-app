// Rede primeiro (atualizações aparecem na hora); sem internet, usa o cache.
const VERSION = 'v4', FILES = ['./', 'index.html', 'lessons.json', 'manifest.json', 'icon.svg'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => e.respondWith(
  fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(ca => ca.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request))
));
