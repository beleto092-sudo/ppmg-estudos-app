self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('gl-cache-v1').then(cache => {
      return cache.addAll(['.', 'index.html', 'manifest.json']);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(resp => resp || fetch(event.request))
  );
});
