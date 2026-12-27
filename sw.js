// مولَّد تلقائيًا من tools/sw.mjs
const V = "c60b2adf1bde";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-B4YjdjuE.js","assets/aitool-BqM4u21R.js","assets/aitools-DE6QKUFk.js","assets/ask-CLQ1KjJg.js","assets/audio-DeXt4wGl.js","assets/bookparse-DDSbIsuT.js","assets/browser-eqDraAaI.js","assets/chapters-B40C7jOp.js","assets/content-C1eYt-wL.js","assets/day-ByDy3xZd.js","assets/db.worker-zI1L9Fu1.js","assets/enc-C7WVmlAu.js","assets/files-CMRyt7Bg.js","assets/find-mX7de5LZ.js","assets/gharib-nWYXBzjM.js","assets/hadith-DDuNUyaw.js","assets/hdb-D7h8_G97.js","assets/home-8ZzsEMUI.js","assets/hukm-D5h1CQpz.js","assets/index-BhGgAH_y.css","assets/index-Bit40e-Y.js","assets/info-Cv7z1o5x.js","assets/isnad-slljNPT3.js","assets/jalsa-C79NAqny.js","assets/lesson-vIX3LPtE.js","assets/library-CE39kqzW.js","assets/library-JGNpP52T.js","assets/list-Fru6cQcb.js","assets/maktaba-DRDIx2qm.js","assets/marks-B4cFdxZX.js","assets/marks-DURaIBK2.js","assets/masail-B7gzP-Tv.js","assets/masail-CCNY6hum.js","assets/memorize-ChTFZSFh.js","assets/nazar-DF4xEoaA.js","assets/node.browser-Da7JizbL.js","assets/node.browser-QQFO6WnF.js","assets/node.browser-xeDuzJSh.js","assets/pdf-m1eWcOy8.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-DV7Bc5NW.js","assets/pdfshelf-mkX_LQ6l.js","assets/pdfstore-deUuInyP.js","assets/practice-9vsu86YL.js","assets/quiz-8o-KS987.js","assets/quran-BWK4sETS.js","assets/reader-DuhLwmOw.js","assets/research-DcIgkQTD.js","assets/rijal-DB3kVQuJ.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-CdR0eriB.js","assets/shareimage-DrFMFUzw.js","assets/sharh-CRV9sj5k.js","assets/sharh-RnMIr6TW.js","assets/sources-DfsvOeqi.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-gnIRrcCs.js","assets/usul-6OeQiS7N.js","data/audio_catalog.json","data/catalog.json","data/content.json","data/jalsa-lams.json","data/jalsa-wali.json","data/masail.json","data/usul.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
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
