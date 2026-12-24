/* Service worker for the floor maps. It keeps a copy of the pages so the installed app opens offline.
   Network first: a visit while online always shows the newest version and refreshes the saved copy,
   and the saved copy is used only when the network fails. Nothing leaves the site. */
const CACHE = 'dcc-maps-v10';
const FILES = ['./', 'floor-1.html', 'floor-2.html', 'floor-3.html', 'floor-4.html', 'floor-5.html', 'floor-6.html', 'floor-7.html', 'floor-8.html', 'floor-9.html', 'floor-10.html', 'floor-11.html', 'manifest.webmanifest', 'assets/icon-192.png', 'assets/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('./')))
  );
});
