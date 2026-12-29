const CACHE_NAME = 'traffic-app-v4';
const STATIC_ASSETS = [
  './index.html',
  './config.js',
  './icon.png',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // Google Maps API はキャッシュしない
  if (event.request.url.includes('maps.googleapis.com')) return;

  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) return;

  // アプリのファイルは常にネットワークから最新版を取得し、圏外のときだけ保存分を使う
  // （設定ファイルの変更がすぐ反映されるようにするため）
  event.respondWith(
    fetch(event.request).then(response => {
      if (response.ok) {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
      }
      return response;
    }).catch(() =>
      caches.match(event.request, { ignoreSearch: true }).then(cached => cached || caches.match('./index.html'))
    )
  );
});
