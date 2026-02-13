const CACHE_NAME = 'shamba-smart-static-v2';
const FILES = [
  '/','/index.html','/styles.css','/js/common.js','/guides.html','/scanner.html','/weather.html','/market.html','/community.html','/planner.html','/alerts.html'
];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
    return res;
  }).catch(() => cached)));
});
