// مولَّد تلقائيًا من tools/sw.mjs
const V = "bae442b2f944";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-ClXDfOaj.js","assets/aitool-y5vyBpEG.js","assets/aitools-DPqD5VqX.js","assets/ask-BzLxitK4.js","assets/audio-yq3mtdxB.js","assets/bookparse-CkmyptaQ.js","assets/browser-UtXzs36p.js","assets/chapters-BAfb7XC1.js","assets/content-C1eYt-wL.js","assets/db.worker-DXCJKuZ2.js","assets/enc-8-VRk5kg.js","assets/files-CMRyt7Bg.js","assets/find-DXGflo09.js","assets/gharib-DS_3MECv.js","assets/hadith-BtCRTXG9.js","assets/hdb-sUqXvj8a.js","assets/home-BJjEnkEA.js","assets/index-C-KNmSr5.js","assets/index-D8BmuFmZ.css","assets/info-BwBtAHqy.js","assets/isnad-xlBjGtDo.js","assets/lesson-eIBNx6oV.js","assets/library-hl6rJeSr.js","assets/library-xBLcLFde.js","assets/list-CSpse3wS.js","assets/maktaba-Q4pptJFA.js","assets/marks-B4cFdxZX.js","assets/marks-Dm9O4_25.js","assets/memorize-BYvrxyeO.js","assets/node.browser-CrNa2-1S.js","assets/node.browser-Cuo7hA8y.js","assets/node.browser-xeDuzJSh.js","assets/pdf-CX32M7Ax.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-DV7Bc5NW.js","assets/pdfshelf-CSIOFli9.js","assets/pdfstore-W_subtw9.js","assets/practice-Cf5d7AqA.js","assets/quiz-YKD7cCqB.js","assets/quran-GzMhfUvr.js","assets/reader-BTJ3nrPn.js","assets/research-Dckvk6BI.js","assets/rijal-BJN7YBhj.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-uyXyS0Ar.js","assets/shareimage-dyELZLrN.js","assets/sharh-DUITTN6B.js","assets/sharh-DZYNgNkE.js","assets/sources-CVoSc-3G.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-CwOvOo-c.js","data/audio_catalog.json","data/catalog.json","data/content.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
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
