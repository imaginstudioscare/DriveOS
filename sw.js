const CACHE_NAME = 'driveos-v1';
const ASSETS = [
  '/DriveOS/',
  '/DriveOS/index.html',
  '/DriveOS/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
