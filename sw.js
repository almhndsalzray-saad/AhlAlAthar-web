// مولَّد تلقائيًا من tools/sw.mjs
const V = "846d87985a9a";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-DSi4Mlaa.js","assets/aitool-CW6NgvJW.js","assets/aitools-DXPCf--u.js","assets/ask-CTNwEPK8.js","assets/audio-CTqAPaoo.js","assets/bookparse-CeNaFUy2.js","assets/browser-DfkBxGyK.js","assets/chapters-B3gx1aEZ.js","assets/content-C1eYt-wL.js","assets/day-ByDy3xZd.js","assets/db.worker-zI1L9Fu1.js","assets/enc-x_fDXFMJ.js","assets/files-CMRyt7Bg.js","assets/find-DwbZCrg6.js","assets/gharib-Cv55-H6Y.js","assets/hadith-CPWVtjpZ.js","assets/hdb-nxiYZxey.js","assets/home-BSeySLja.js","assets/hukm-DLbbknjg.js","assets/index-CTuG7LRe.css","assets/index-Mvy2IB9p.js","assets/info-DAsotdRA.js","assets/isnad-BLxn-oqU.js","assets/jalsa-ZSx3mFk8.js","assets/lesson-CHwEVD61.js","assets/library-C8xoiVwx.js","assets/library-ILlkFxs4.js","assets/list-C4bid0iy.js","assets/maktaba-tyMEaNdo.js","assets/marks-B4cFdxZX.js","assets/marks-CBzdl3zc.js","assets/masail-BqHBngld.js","assets/masail-C-Pz4ggc.js","assets/memorize-CDBOzBwx.js","assets/nazar-DJJJiULs.js","assets/node.browser-COEtmfOY.js","assets/node.browser-ayYOCzXh.js","assets/node.browser-xeDuzJSh.js","assets/pdf-KD9B7ftu.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-DV7Bc5NW.js","assets/pdfshelf-CW4FdSSr.js","assets/pdfstore-LmWh2Zws.js","assets/practice-BzlqpNvu.js","assets/quiz-DXhFHH8z.js","assets/quran-BBqWSdKz.js","assets/reader-C3SdIONd.js","assets/research-DkEFmSh0.js","assets/rijal-Jr2qhziu.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-D0F6u7mO.js","assets/shareimage-WGMuAKwM.js","assets/sharh-BYMkl9Xv.js","assets/sharh-Carw0RtK.js","assets/sources-DPbBtqFj.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-HPT17CZJ.js","assets/usul-6OeQiS7N.js","data/audio_catalog.json","data/catalog.json","data/content.json","data/jalsa-lams.json","data/jalsa-wali.json","data/masail.json","data/usul.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(SHELL);
    // reload: من الخادم لا من ذاكرة المتصفح المؤقتة، وإلا حُفظ ملف قديم مع النسخة الجديدة
    for (let i = 0; i < PRE.length; i += 8) await c.addAll(PRE.slice(i, i + 8).map((u) => new Request(u, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    // تبقى النسخة السابقة وحدها: قد تكون مفتوحة الآن، وشاشاتها لم تعد على الخادم
    const old = (await caches.keys()).filter((k) => k.startsWith('shell-') && k !== SHELL);
    for (const k of old.slice(0, -1)) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const scope = new URL(self.registration.scope);
  if (!url.pathname.startsWith(scope.pathname)) return;
  const p = url.pathname.slice(scope.pathname.length);
  if (p.endsWith('.pack') || req.headers.has('range')) return;
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const r = await fetch(req);
        if (r.ok) (await caches.open(SHELL)).put('index.html', r.clone());
        return r;
      } catch { return (await caches.match('index.html', { cacheName: SHELL })) || Response.error(); }
    })());
    return;
  }
  // نصوص المسائل: من الشبكة أولًا فلا يبقى نص قديم بعد تصحيحه، ومن المحفوظ إن انقطعت
  if (p.startsWith('data/m/')) {
    e.respondWith((async () => {
      const c = await caches.open(RUNTIME);
      try { const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r; } catch { return (await c.match(req, { ignoreVary: true })) || Response.error(); }
    })());
    return;
  }
  e.respondWith((async () => {
    const hit = (await caches.match(req, { ignoreSearch: true, ignoreVary: true, cacheName: SHELL })) || (await caches.match(req, { ignoreSearch: true, ignoreVary: true }));
    if (hit) return hit;
    const r = await fetch(req);
    if (r.ok && (p.startsWith('pdfjs/') || p.startsWith('data/licenses/'))) (await caches.open(RUNTIME)).put(req, r.clone());
    return r;
  })());
});
