// مولَّد تلقائيًا من tools/sw.mjs
const V = "68eda618aaa7";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-Dk6HB0o9.js","assets/aitool-BePSadYt.js","assets/aitools-C1gkXYNR.js","assets/ask-DfxoHXpC.js","assets/audio-o_VClJCM.js","assets/bookparse-CpZtP-S8.js","assets/browser-FSathc_8.js","assets/chapters-C2OBHkm3.js","assets/content-C1eYt-wL.js","assets/db.worker-zI1L9Fu1.js","assets/enc-BeReZAox.js","assets/files-CMRyt7Bg.js","assets/find-D0xumkrr.js","assets/gharib-CExBePqs.js","assets/hadith-DMx3zuhI.js","assets/hdb-BKnzJ3RK.js","assets/home-BVH-ej7V.js","assets/hukm-BC9nWqiT.js","assets/index-JIIcmWF5.css","assets/index-QAzpIXLk.js","assets/info-CN5XbMxw.js","assets/isnad-BrkgHMbJ.js","assets/lesson-CqiyqQKe.js","assets/library-BNVlQZCt.js","assets/library-BeEbcYJz.js","assets/list-CQuEbkG5.js","assets/maktaba-C0_XB6Nr.js","assets/marks-B4cFdxZX.js","assets/marks-nHkZ-cCD.js","assets/memorize-zLRPoQo4.js","assets/nazar-2fVnsAK0.js","assets/node.browser-C4Vt2JqL.js","assets/node.browser-CE9L1NkX.js","assets/node.browser-xeDuzJSh.js","assets/pdf-kMMGsvu3.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-DV7Bc5NW.js","assets/pdfshelf-CW1FBf2s.js","assets/pdfstore-DDoD2vHd.js","assets/practice-Dw4OOI5e.js","assets/quiz-DUTGD_sp.js","assets/quran-CnjPe_oY.js","assets/reader-CeszSz7t.js","assets/research-BJhOwp6S.js","assets/rijal-BS1PCRg_.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-CHq8vV1-.js","assets/shareimage-2xnWoB3z.js","assets/sharh-C0KbekQB.js","assets/sharh-C5J-VDHm.js","assets/sources-6VhEKOSF.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-DcSjBpri.js","assets/usul-6OeQiS7N.js","data/audio_catalog.json","data/catalog.json","data/content.json","data/usul.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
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
  e.respondWith((async () => {
    const hit = (await caches.match(req, { ignoreSearch: true, cacheName: SHELL })) || (await caches.match(req, { ignoreSearch: true }));
    if (hit) return hit;
    const r = await fetch(req);
    if (r.ok && (p.startsWith('pdfjs/') || p.startsWith('data/licenses/'))) (await caches.open(RUNTIME)).put(req, r.clone());
    return r;
  })());
});
