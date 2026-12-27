// مولَّد تلقائيًا من tools/sw.mjs
const V = "1fca276e4753";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-DNa4pMvt.js","assets/aitool-DWsI4jUH.js","assets/aitools-Cr-DeSO9.js","assets/ask-IehOcW5X.js","assets/audio-BenpRhkg.js","assets/bookparse-ZToWd2u7.js","assets/browser-DLiqblLV.js","assets/chapters-DyoWGmgh.js","assets/content-C1eYt-wL.js","assets/day-ByDy3xZd.js","assets/db.worker-zI1L9Fu1.js","assets/enc-BA8-MbGq.js","assets/files-CMRyt7Bg.js","assets/find-C9aBUgvQ.js","assets/gharib-Diz3PUT6.js","assets/hadith-NoKc7XTT.js","assets/hdb-B9fa61t9.js","assets/home-Dfg_026j.js","assets/hukm-BBm8nmeK.js","assets/index-CTuG7LRe.css","assets/index-DbkrS_h0.js","assets/info-BmhR1zSM.js","assets/isnad-BUfmXzsr.js","assets/jalsa-DZpzsVmt.js","assets/lesson-RJ8iTvBu.js","assets/library-DFP6HAYM.js","assets/library-EBlDLPh_.js","assets/list-Bz75kiL4.js","assets/maktaba-ysUcPCzW.js","assets/marks-B4cFdxZX.js","assets/marks-BOO1dOM2.js","assets/masail-Be6W5IP6.js","assets/masail-DhC3TCKo.js","assets/memorize-qCiPS9HC.js","assets/nazar-DZzm7wjg.js","assets/node.browser-BEE2AuLW.js","assets/node.browser-BaQlOXvB.js","assets/node.browser-xeDuzJSh.js","assets/pdf-D0Fc9Das.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-DV7Bc5NW.js","assets/pdfshelf-Dl-i6mLj.js","assets/pdfstore-CWK0jvgc.js","assets/practice-BwLkgZPg.js","assets/quiz-x8Y_uzWL.js","assets/quran-DcIE4UuD.js","assets/reader-BYxL69Zq.js","assets/research-Dnvl52H9.js","assets/rijal-Clf7iTlN.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-Crpc4RAA.js","assets/shareimage-Dg4-g9Yg.js","assets/sharh-DimPkwuC.js","assets/sharh-h99X54c-.js","assets/sources-BxJjWVAb.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-CcPIuI10.js","assets/usul-6OeQiS7N.js","data/audio_catalog.json","data/catalog.json","data/content.json","data/jalsa-lams.json","data/jalsa-wali.json","data/masail.json","data/usul.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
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
