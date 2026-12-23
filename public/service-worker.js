const CACHE_NAME = 'merisk-blog-v37';
const APP_SHELL = [
  '/',
  '/index.html',
  '/offline.html',
  '/style.css',
  '/theme.js',
  '/manifest.webmanifest',
  '/favicon.png',
  '/fonts/menu.css',
  '/fonts/barlow-semi-condensed-latin-700.woff2',
  '/fonts/inter-latin-var.woff2',
  '/fonts/cormorant-garamond-latin-var.woff2',
  '/en.html',
  '/img/head.jpg',
  '/img/icon-192.png',
  '/img/icon-512.png',
  '/archive.html',
  '/tags.html',
  '/posts.html',
  '/search.html',
  '/search.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('merisk-blog-') && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// 先给缓存、同时在后台更新（stale-while-revalidate）。
// 以前每次导航都强制走网络，回访时也要等一整个往返；现在有缓存就立刻出页面。
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  const cachePromise = caches.open(CACHE_NAME);
  const cachedPromise = cachePromise.then(cache => cache.match(request));
  const fresh = fetch(request).then(async response => {
    if (response.ok) {
      const cache = await cachePromise;
      await cache.put(request, response.clone());
    }
    return response;
  });
  event.waitUntil(fresh.then(() => undefined).catch(() => undefined));
  event.respondWith(cachedPromise.then(cached => cached || fresh).catch(async () => {
    if (request.mode === 'navigate') {
      const offline = await caches.match('/offline.html');
      if (offline) return offline;
    }
    return Response.error();
  }));
});
