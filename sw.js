const filesToCache = [
  '/index.html',
  '/page1.html',
  '/CSS/main.css',
  '/Pages/offline.html',
  '/Pages/404.html',
];

const staticDB = 'myCache';

self.addEventListener('install', (event) => {
  self.skipWaiting();

  event.waitUntil(
    caches
      .open(staticDB)
      .then((DB) => {
        return DB.addAll(filesToCache);
      })
      .catch((err) => {
        console.log('cache not opened', err);
      }),
  );
});

self.addEventListener('activate', (event) => {
  console.log('activating service worker', event);
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request)
        .then(async (networkResponse) => {
          if (networkResponse.status === 404) {
            return caches.match('Pages/404.html');
          }

          const cache = await caches.open(staticDB);

          cache.put(event.request, networkResponse.clone());

          return networkResponse;
        })
        .catch(async () => {
          if (event.request.mode === 'navigate') {
            return caches.match('Pages/offline.html');
          }

          return new Response('Offline');
        });
    }),
  );
});
