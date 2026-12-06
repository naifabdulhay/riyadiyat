/* دروسي: عامل الخدمة — يحفظ الموقع كله في الجهاز ليعمل دون إنترنت */
const VERSION = 'durusi-b41271ab053f';
const FILES = ["./index.html", "./manifest.webmanifest", "./assets/engine.css", "./assets/engine.js", "./assets/fonts.css", "./assets/covers/math-3-1.jpg", "./assets/covers/math-3-2.jpg", "./assets/covers/phys-3-1.jpg", "./assets/covers/phys-3-2.jpg", "./assets/covers/sci-2m-1.jpg", "./assets/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", "./assets/fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2", "./assets/fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2", "./assets/fonts/ibm-plex-sans-arabic-latin-400-normal.woff2", "./assets/fonts/ibm-plex-sans-arabic-latin-500-normal.woff2", "./assets/fonts/ibm-plex-sans-arabic-latin-700-normal.woff2", "./assets/fonts/readex-pro-arabic-500-normal.woff2", "./assets/fonts/readex-pro-arabic-700-normal.woff2", "./assets/fonts/readex-pro-latin-500-normal.woff2", "./assets/fonts/readex-pro-latin-700-normal.woff2", "./assets/icons/apple-touch-icon.png", "./assets/icons/favicon-32.png", "./assets/icons/icon-192.png", "./assets/icons/icon-512.png", "./assets/katex/auto-render.min.js", "./assets/katex/katex.min.css", "./assets/katex/katex.min.js", "./assets/katex/fonts/KaTeX_AMS-Regular.woff2", "./assets/katex/fonts/KaTeX_Caligraphic-Bold.woff2", "./assets/katex/fonts/KaTeX_Caligraphic-Regular.woff2", "./assets/katex/fonts/KaTeX_Fraktur-Bold.woff2", "./assets/katex/fonts/KaTeX_Fraktur-Regular.woff2", "./assets/katex/fonts/KaTeX_Main-Bold.woff2", "./assets/katex/fonts/KaTeX_Main-BoldItalic.woff2", "./assets/katex/fonts/KaTeX_Main-Italic.woff2", "./assets/katex/fonts/KaTeX_Main-Regular.woff2", "./assets/katex/fonts/KaTeX_Math-BoldItalic.woff2", "./assets/katex/fonts/KaTeX_Math-Italic.woff2", "./assets/katex/fonts/KaTeX_SansSerif-Bold.woff2", "./assets/katex/fonts/KaTeX_SansSerif-Italic.woff2", "./assets/katex/fonts/KaTeX_SansSerif-Regular.woff2", "./assets/katex/fonts/KaTeX_Script-Regular.woff2", "./assets/katex/fonts/KaTeX_Size1-Regular.woff2", "./assets/katex/fonts/KaTeX_Size2-Regular.woff2", "./assets/katex/fonts/KaTeX_Size3-Regular.woff2", "./assets/katex/fonts/KaTeX_Size4-Regular.woff2", "./assets/katex/fonts/KaTeX_Typewriter-Regular.woff2", "./mid2/index.html", "./mid2/sci/01.html", "./mid2/sci/02.html", "./mid2/sci/03.html", "./mid2/sci/04.html", "./mid2/sci/05.html", "./mid2/sci/06.html", "./mid2/sci/07.html", "./mid2/sci/08.html", "./mid2/sci/09.html", "./mid2/sci/10.html", "./mid2/sci/11.html", "./mid2/sci/12.html", "./mid2/sci/13.html", "./mid2/sci/index.html", "./sec3/index.html", "./sec3/math/1-1.html", "./sec3/math/1-2.html", "./sec3/math/1-3.html", "./sec3/math/1-4.html", "./sec3/math/1-5.html", "./sec3/math/1-6.html", "./sec3/math/1-7.html", "./sec3/math/2-1.html", "./sec3/math/2-2.html", "./sec3/math/2-3.html", "./sec3/math/2-4.html", "./sec3/math/2-5.html", "./sec3/math/2-6.html", "./sec3/math/3-1.html", "./sec3/math/3-2.html", "./sec3/math/3-3.html", "./sec3/math/3-4.html", "./sec3/math/3-5.html", "./sec3/math/4-1.html", "./sec3/math/4-2.html", "./sec3/math/4-3.html", "./sec3/math/4-4.html", "./sec3/math/5-1.html", "./sec3/math/5-2.html", "./sec3/math/5-3.html", "./sec3/math/5-4.html", "./sec3/math/5-5.html", "./sec3/math/6-1.html", "./sec3/math/6-2.html", "./sec3/math/6-3.html", "./sec3/math/7-1.html", "./sec3/math/7-2.html", "./sec3/math/7-3.html", "./sec3/math/7-4.html", "./sec3/math/7-5.html", "./sec3/math/7-6.html", "./sec3/math/8-1.html", "./sec3/math/8-2.html", "./sec3/math/8-3.html", "./sec3/math/8-4.html", "./sec3/math/8-5.html", "./sec3/math/8-6.html", "./sec3/math/index.html", "./sec3/phys/a1-1.html", "./sec3/phys/a1-2.html", "./sec3/phys/a1-3.html", "./sec3/phys/a1-4.html", "./sec3/phys/a2-1.html", "./sec3/phys/a2-2.html", "./sec3/phys/a2-3.html", "./sec3/phys/a3-1.html", "./sec3/phys/a3-2.html", "./sec3/phys/a4-1.html", "./sec3/phys/a4-2.html", "./sec3/phys/a5-1.html", "./sec3/phys/a5-2.html", "./sec3/phys/a6-1.html", "./sec3/phys/a6-2.html", "./sec3/phys/a6-3.html", "./sec3/phys/a7-1.html", "./sec3/phys/a7-2.html", "./sec3/phys/a8-1.html", "./sec3/phys/a8-2.html", "./sec3/phys/a9-1.html", "./sec3/phys/a9-2.html", "./sec3/phys/b1-1.html", "./sec3/phys/b1-2.html", "./sec3/phys/b2-1.html", "./sec3/phys/b2-2.html", "./sec3/phys/b3-1.html", "./sec3/phys/b3-2.html", "./sec3/phys/b4-1.html", "./sec3/phys/b4-2.html", "./sec3/phys/b5-1.html", "./sec3/phys/b5-2.html", "./sec3/phys/b6-1.html", "./sec3/phys/b6-2.html", "./sec3/phys/b7-1.html", "./sec3/phys/b7-2.html", "./sec3/phys/b8-1.html", "./sec3/phys/b8-2.html", "./sec3/phys/b9-1.html", "./sec3/phys/b9-2.html", "./sec3/phys/b9-3.html", "./sec3/phys/index.html"];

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
