// 離線快取：讓網站可以安裝成 App，沒網路也能開
const 快取名稱 = 'desktop-wide-20270101-vercel-loan';
const 要快取的檔案 = ['./index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (事件) => {
  事件.waitUntil(caches.open(快取名稱).then((快取) => 快取.addAll(要快取的檔案)));
  self.skipWaiting();
});

self.addEventListener('activate', (事件) => {
  事件.waitUntil(
    caches.keys().then((名稱清單) =>
      Promise.all(名稱清單.filter((名稱) => 名稱 !== 快取名稱).map((名稱) => caches.delete(名稱)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (事件) => {
  事件.respondWith(
    fetch(事件.request)
      .then((回應) => {
        const 複本 = 回應.clone();
        caches.open(快取名稱).then((快取) => 快取.put(事件.request, 複本));
        return 回應;
      })
      .catch(() => caches.match(事件.request))
  );
});
