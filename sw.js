// مولَّد تلقائيًا من tools/sw.mjs
const V = "4db2d6912abb";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-CdfW1lVJ.js","assets/aitool-iC20s2dP.js","assets/aitools-D2yGMt08.js","assets/ask-BNl3H4F1.js","assets/audio-BOHlBImF.js","assets/bookparse-BAoh0jYz.js","assets/browser-BJmZSTuW.js","assets/chapters-8FhCh-sR.js","assets/content-C1eYt-wL.js","assets/db.worker-CLUeW1M1.js","assets/enc-hk3bJkWc.js","assets/files-CMRyt7Bg.js","assets/find-B1ToUE7h.js","assets/gharib-XW0kdSP6.js","assets/hadith-DRVvmkFs.js","assets/hdb-zg8YJi5t.js","assets/home-CXliuW6J.js","assets/index-BbppLd9o.css","assets/index-C8mIB7Py.js","assets/info-Da7exdyi.js","assets/isnad-I8CCMsE9.js","assets/lesson-DgmE1CvD.js","assets/library-BFDfeei3.js","assets/library-C1eL8R7a.js","assets/list-DGMu80as.js","assets/maktaba-DiXsnA3Q.js","assets/marks-B4cFdxZX.js","assets/marks-o_GBJe4T.js","assets/memorize-dVAy23x4.js","assets/node.browser-BeDYHMeO.js","assets/node.browser-gPdYl8Of.js","assets/node.browser-xeDuzJSh.js","assets/pdf-Be7HbGg8.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-L14oKlwq.js","assets/pdfshelf-DL6gxVRU.js","assets/pdfstore-CgkZp0G7.js","assets/practice-GnR0ucyl.js","assets/quiz-DzzPkecv.js","assets/quran-ChOzWn-s.js","assets/reader-BaDq0Aqb.js","assets/research-tR2Fa8eS.js","assets/rijal-nBHOXhqv.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-DMYlyq1a.js","assets/shareimage-OCoRS1ZF.js","assets/sharh-CdXsh_Xz.js","assets/sharh-Uc4EK8oV.js","assets/sources-DDc_As4v.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-ChsjP0It.js","data/audio_catalog.json","data/catalog.json","data/content.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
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
