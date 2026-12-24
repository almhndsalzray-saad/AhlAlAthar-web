// مولَّد تلقائيًا من tools/sw.mjs
const V = "4cf92e967de6";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-CwK8yNGM.js","assets/aitool-BSu0afCj.js","assets/aitools-DlFx3f2_.js","assets/ask-Do2sWqyv.js","assets/audio-COTjUsM8.js","assets/bookparse-CZCIPId5.js","assets/browser-w3n2N-LQ.js","assets/chapters-tHHRH4v9.js","assets/content-C1eYt-wL.js","assets/db.worker-DXCJKuZ2.js","assets/enc-gyz7cDf5.js","assets/files-CMRyt7Bg.js","assets/find-B0xWuN4s.js","assets/gharib-C0mFADt2.js","assets/hadith-CyJ7h7fW.js","assets/hdb-Cn4xPhcd.js","assets/home-B1rxypJW.js","assets/index-DNC4_YO5.js","assets/index-swhi6DQ4.css","assets/info-CNiuYEUu.js","assets/isnad-RZl9zh53.js","assets/lesson-DXcDeqW5.js","assets/library-BLHQQQVC.js","assets/library-ffnZ37oW.js","assets/list-CxBX9ver.js","assets/maktaba-LzxMIpzQ.js","assets/marks-B4cFdxZX.js","assets/marks-CYa5FyDE.js","assets/memorize-K2vFD1Dk.js","assets/node.browser-CUwjhoMj.js","assets/node.browser-tAfmjOjE.js","assets/node.browser-xeDuzJSh.js","assets/pdf-DKQHvDbq.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-DV7Bc5NW.js","assets/pdfshelf-tmcl5n4w.js","assets/pdfstore-z_qar5HE.js","assets/practice-MeHb37jw.js","assets/quiz-XHpfQPtN.js","assets/quran-CiFVx7l2.js","assets/reader-DOjoK0Ch.js","assets/research-DB9QP6OD.js","assets/rijal-tMarzGdT.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-BmgwQf7F.js","assets/shareimage-DovyWkP-.js","assets/sharh-D2tI-DDp.js","assets/sharh-xHvtpY08.js","assets/sources-Cw2hAUmh.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-DwvjP-J1.js","data/audio_catalog.json","data/catalog.json","data/content.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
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
