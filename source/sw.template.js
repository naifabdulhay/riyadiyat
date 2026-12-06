/* دروسي: عامل الخدمة — يحفظ الموقع كله في الجهاز ليعمل دون إنترنت */
const VERSION = '__VERSION__';
const FILES = __FILES__;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('durusi-') && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function lookup(req) {
  const cache = await caches.open(VERSION);
  let hit = await cache.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const u = new URL(req.url);
  if (u.pathname.endsWith('/')) hit = await cache.match(u.origin + u.pathname + 'index.html');
  return hit;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    lookup(req).then((hit) => hit || fetch(req).catch(async () => {
      if (req.mode === 'navigate') return (await caches.match('./index.html', { ignoreSearch: true })) || Response.error();
      return Response.error();
    }))
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'status') {
    caches.open(VERSION).then((c) => c.keys()).then((k) => e.source && e.source.postMessage({ type: 'status', cached: k.length, total: FILES.length }));
  }
});
