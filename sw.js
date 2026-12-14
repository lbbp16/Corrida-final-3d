const CACHE = 'corrida-3d-v5';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
const THREE_URL = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = e.request.url;
  if (e.request.method !== 'GET') return;
  // Biblioteca 3D: cache após a primeira vez
  if (url === THREE_URL) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(url);
      if (hit) return hit;
      const res = await fetch(url);
      c.put(url, res.clone());
      return res;
    }));
    return;
  }
  // Demais arquivos: rede primeiro, cache se estiver offline
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok && url.startsWith(self.location.origin)) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return res;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
