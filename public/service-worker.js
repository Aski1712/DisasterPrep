const CACHE_NAME = 'disaster-prep-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/admin.html',
  '/alerts.html',
  '/login.html',
  '/register.html',
  '/simulation.html',
  '/style.css',
  '/app.js',
  '/script.js',
  '/favicon.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    ))
  );
});
