// مولَّد تلقائيًا من tools/sw.mjs
const V = "38fce843d1bf";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-DUMYRu8A.js","assets/aitool-Ck9fAQLz.js","assets/aitools-DnYYzH9O.js","assets/ask-DqJCvrGH.js","assets/audio-CnIl1E27.js","assets/bookparse-B3ek1KnC.js","assets/browser-CCiGZb72.js","assets/chapters-BUYJ1KQj.js","assets/content-C1eYt-wL.js","assets/day-ByDy3xZd.js","assets/db.worker-49lWjxEt.js","assets/enc-UiTApi3e.js","assets/files-CMRyt7Bg.js","assets/find-C2BHWdP-.js","assets/gharib-Bxt_Z_EI.js","assets/hadith-DC-IVbsT.js","assets/hdb-Clh-F2sM.js","assets/home-BMmWXrsI.js","assets/hukm-B_mp-ToW.js","assets/index-C7hRdhc2.js","assets/index-CTuG7LRe.css","assets/info-BU20KR1l.js","assets/isnad-BBt691ME.js","assets/jalsa-Cyw9cJwU.js","assets/lesson-B9j58umP.js","assets/library-CC1-MxnY.js","assets/library-DcTuRm1F.js","assets/list-DbkIGVz_.js","assets/maktaba-DkwwfKRd.js","assets/marks-B4cFdxZX.js","assets/marks-CshRxjjZ.js","assets/masail-DO4-Ic2h.js","assets/masail-gVDOj5bF.js","assets/memorize-Zbc_5aS3.js","assets/nazar-qOWTo2-4.js","assets/node.browser-2NNzQr7d.js","assets/node.browser-BKJi6eKm.js","assets/node.browser-xeDuzJSh.js","assets/pdf-31on1kJg.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-DV7Bc5NW.js","assets/pdfshelf-CxGcZ4Hq.js","assets/pdfstore-CNZ8ldl7.js","assets/practice-CFOXy2T9.js","assets/quiz-B9aS0S-x.js","assets/quran-DfKxTYNH.js","assets/reader-juSO_d_H.js","assets/research-Dqg-s4z6.js","assets/rijal-DJg2DCpC.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-C4-JzN67.js","assets/shareimage-n4OTFHTt.js","assets/sharh-8Ye5yDIV.js","assets/sharh-BRLr72Us.js","assets/sources-CwOxh6Iv.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-B6pvWXHx.js","assets/usul-6OeQiS7N.js","data/audio_catalog.json","data/catalog.json","data/content.json","data/jalsa-lams.json","data/jalsa-wali.json","data/masail.json","data/usul.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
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
