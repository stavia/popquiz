/* PopQuiz PWA Service Worker */
/* eslint-disable no-restricted-globals */

const VERSION = 'v3';
const PRECACHE_NAME = `popquiz-precache-${VERSION}`;
const RUNTIME_NAME = `popquiz-runtime-${VERSION}`;

const PRECACHE_URLS = [
  './',
  './index.html',
  './quiz.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-maskable.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(PRECACHE_NAME);
      await cache.addAll(PRECACHE_URLS);
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.map((key) => {
          if (key !== PRECACHE_NAME && key !== RUNTIME_NAME) {
            return caches.delete(key);
          }
          return undefined;
        })
      );
      await self.clients.claim();
    })()
  );
});

function isNavigationRequest(request) {
  return request.mode === 'navigate' || (request.destination === 'document');
}

function isTsvRequest(url) {
  return url.pathname.endsWith('.tsv');
}

async function cacheIfOk(cache, request, response) {
  if (response && response.ok) {
    await cache.put(request, response.clone());
  }
}

// Strategy:
// - HTML navigations: network-first, then the cached page, then index.html.
// - TSV local data: stale-while-revalidate, so it can work offline after first load.
// - Everything else (same-origin): cache-first (runtime), fallback to network.
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Navigations
  if (isNavigationRequest(request)) {
    event.respondWith(
      (async () => {
        const runtime = await caches.open(RUNTIME_NAME);
        const precache = await caches.open(PRECACHE_NAME);

        try {
          const network = await fetch(request);
          await cacheIfOk(runtime, request, network);
          if (network.ok) return network;
        } catch (e) {
          // Sin red: seguir con la caché.
        }

        const cachedPage = (await runtime.match(request)) || (await precache.match(request));
        if (cachedPage) return cachedPage;

        const fallback = await precache.match('./index.html');
        return fallback || Response.error();
      })()
    );
    return;
  }

  // TSV data: cache local `.tsv` files from this app.
  if (isTsvRequest(url)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(RUNTIME_NAME);
        const cached = await cache.match(request);

        const fetchPromise = (async () => {
          try {
            const network = await fetch(request);
            if (!network.ok) return undefined;
            await cache.put(request, network.clone());
            return network;
          } catch (e) {
            return undefined;
          }
        })();

        return cached || (await fetchPromise) || Response.error();
      })()
    );
    return;
  }

  // Same-origin assets: cache-first runtime, then network.
  if (url.origin === self.location.origin) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(RUNTIME_NAME);
        const cached = await cache.match(request);
        if (cached) return cached;

        try {
          const network = await fetch(request);
          await cacheIfOk(cache, request, network);
          return network;
        } catch (e) {
          return Response.error();
        }
      })()
    );
  }
});
