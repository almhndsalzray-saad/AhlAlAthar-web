// مولَّد تلقائيًا من tools/sw.mjs
const V = "e6620004ae25";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-BYclDZwt.js","assets/aitool-BsHLEa8X.js","assets/aitools-BnaayUwO.js","assets/ask-C4c07wjb.js","assets/audio-DblwEnzY.js","assets/bookparse-BzTwNMtj.js","assets/browser-CewAZaYj.js","assets/chapters-DE0_3W1j.js","assets/content-C1eYt-wL.js","assets/day-ByDy3xZd.js","assets/db.worker-49lWjxEt.js","assets/enc-DU_iBFRv.js","assets/files-CMRyt7Bg.js","assets/find-B6djpOLU.js","assets/gharib-DQw38OTd.js","assets/hadith-q-RkXMxu.js","assets/hdb-Cyvy7me7.js","assets/home-DFr5IrPK.js","assets/hukm-CK5hPG87.js","assets/index-Bnn9a1oN.js","assets/index-CTuG7LRe.css","assets/info-0rb6hVku.js","assets/isnad-BACOsH2F.js","assets/jalsa-0vEOC7fp.js","assets/lesson-CLyqPTct.js","assets/library-De8sA6Vy.js","assets/library-bUxuks9-.js","assets/list-l54sB_GI.js","assets/maktaba-C0byuW5R.js","assets/marks-B4cFdxZX.js","assets/marks-Bsxzpcby.js","assets/masail-LiqSB2aQ.js","assets/masail-XVO3PeRH.js","assets/memorize-BEXw6b9I.js","assets/nazar-CmWWbG1j.js","assets/node.browser-BbVGXF8B.js","assets/node.browser-CjtQs-vO.js","assets/node.browser-xeDuzJSh.js","assets/pdf-BhWufBOi.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-DV7Bc5NW.js","assets/pdfshelf-CgeTsVIs.js","assets/pdfstore-DwSxGIkH.js","assets/practice-Bc0gTQv-.js","assets/quiz-DgfHEr42.js","assets/quran-BOlOQvJ5.js","assets/reader-B1J9iXvv.js","assets/research-BnU1AdUw.js","assets/rijal-RYWolaVi.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-Bmsr-4be.js","assets/shareimage-B7LPooeB.js","assets/sharh-CAaql1jl.js","assets/sharh-DTmNXAW_.js","assets/sources-5qFACawX.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-hU1GvmGv.js","assets/usul-6OeQiS7N.js","data/audio_catalog.json","data/catalog.json","data/content.json","data/jalsa-lams.json","data/jalsa-wali.json","data/masail.json","data/usul.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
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
