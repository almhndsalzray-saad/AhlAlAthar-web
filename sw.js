// مولَّد تلقائيًا من tools/sw.mjs
const V = "d4e5ef0f92a8";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-BlqBORfA.js","assets/aitool-CiJYsANX.js","assets/aitools-C5cYu9SH.js","assets/ask-D_BK1loX.js","assets/audio-1Kix2bee.js","assets/bookparse-Bj3OpLnv.js","assets/browser-C5weoaOQ.js","assets/chapters-hzkIkYPZ.js","assets/content-C1eYt-wL.js","assets/db.worker-DXCJKuZ2.js","assets/enc-D_PMaaHS.js","assets/files-CMRyt7Bg.js","assets/find-BpS8rFcp.js","assets/gharib-B7c6TrGL.js","assets/hadith-DSvg2VCm.js","assets/hdb-CFOuALVE.js","assets/home-LnfSq6E_.js","assets/index-gcTd2lHl.js","assets/index-hB8k1pPT.css","assets/info-CQLjlRZ7.js","assets/isnad-BPx5IN8T.js","assets/lesson-BHLjRrOB.js","assets/library-BqwRxguj.js","assets/library-VKa87cot.js","assets/list-mrnkQSRH.js","assets/maktaba-Djl7D72Y.js","assets/marks-B4cFdxZX.js","assets/marks-V5aWhGDA.js","assets/memorize-Ba2RW94_.js","assets/node.browser-BO0bUSMD.js","assets/node.browser-D6_Q0hWD.js","assets/node.browser-xeDuzJSh.js","assets/pdf-BgguliAm.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-DV7Bc5NW.js","assets/pdfshelf-Bb1g9Nuw.js","assets/pdfstore-uKoj13Y5.js","assets/practice-Dl7cDn9L.js","assets/quiz-Dv0324cU.js","assets/quran-kDIUL7Oo.js","assets/reader-OeiZ-LS4.js","assets/research-CcODDGm5.js","assets/rijal-DQnEs5_c.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-B39txr31.js","assets/shareimage-Cm3el45V.js","assets/sharh-BHmUQtTx.js","assets/sharh-C9m5wBpU.js","assets/sources-7I_2_Vyz.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-RrjVDDxB.js","data/audio_catalog.json","data/catalog.json","data/content.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(SHELL);
    for (let i = 0; i < PRE.length; i += 8) await c.addAll(PRE.slice(i, i + 8));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('shell-') && k !== SHELL) await caches.delete(k);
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
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    const r = await fetch(req);
    if (r.ok && (p.startsWith('pdfjs/') || p.startsWith('data/licenses/'))) (await caches.open(RUNTIME)).put(req, r.clone());
    return r;
  })());
});
