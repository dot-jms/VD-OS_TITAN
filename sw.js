// Keeps a copy of Titan in the browser so the hosted page opens with no internet.
// Online you always get the latest version; offline you get the last one you loaded.
const CACHE = 'titan-v1';
const FILES = ['./', 'index.html', 'mediabunny.min.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
    e.respondWith(fetch(e.request).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
