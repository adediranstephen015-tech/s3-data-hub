const CACHE_NAME = "s3-data-hub-v1";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./dashboard.html",
  "./register.html",
  "./login.html",
  "./buy-data.html",
  "./buy-airtime.html",
  "./fund-wallet.html",
  "./transactions.html",
  "./profile.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

// Install service worker
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES_TO_CACHE))
  );
});

// Activate service worker
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
});

// Serve cached files
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request);
    })
  );
});