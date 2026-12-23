// مولَّد تلقائيًا من tools/sw.mjs
const V = "b531a893e7f9";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-Dcix3pFR.js","assets/aitool-CAUHH4Rz.js","assets/aitools-C0VVeYWe.js","assets/ask-Cji58Axu.js","assets/audio-D83QO6Yv.js","assets/bookparse-DwnHVwPE.js","assets/browser-gx3ORZWw.js","assets/chapters-B_zCFtuV.js","assets/content-C1eYt-wL.js","assets/db.worker-CLUeW1M1.js","assets/enc-B3AaqP9S.js","assets/files-CMRyt7Bg.js","assets/find-BDBtSka4.js","assets/gharib-tWCeHZhW.js","assets/hadith-CDhItQW7.js","assets/hdb-CkmOApH7.js","assets/home-CwTzsdgt.js","assets/index-BYD6qYv9.js","assets/index-D8BmuFmZ.css","assets/info-Cg58Sopg.js","assets/isnad-DPIdJr43.js","assets/lesson-CX1vwWiH.js","assets/library-CMcLoRAl.js","assets/library-DPFeIVri.js","assets/list-CPjZFioh.js","assets/maktaba-DSmtwWDL.js","assets/marks-B4cFdxZX.js","assets/marks-DCHAV7iu.js","assets/memorize-BpfW5-6F.js","assets/node.browser-CihG6TKj.js","assets/node.browser-Dlhm4kHl.js","assets/node.browser-xeDuzJSh.js","assets/pdf-Dl-1mh7C.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-DV7Bc5NW.js","assets/pdfshelf-cLsLAWJJ.js","assets/pdfstore-CBpXY_J7.js","assets/practice-B7BVW1kJ.js","assets/quiz-Do10EyFH.js","assets/quran-DQZIGvTH.js","assets/reader-pdppJFNi.js","assets/research-CTso1PWs.js","assets/rijal-G2Y_ZCEF.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-DLMLztm0.js","assets/shareimage-DHVb3W5G.js","assets/sharh-CtAuHDgs.js","assets/sharh-DNpeq3vh.js","assets/sources-30jwZS6V.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-CMlPjKFk.js","data/audio_catalog.json","data/catalog.json","data/content.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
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
