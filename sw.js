// مولَّد تلقائيًا من tools/sw.mjs
const V = "a36acf061297";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-BRhlKXqP.js","assets/aitool-DSFhhIYw.js","assets/aitools-g7ShXtKM.js","assets/ask-NOT13oOl.js","assets/audio-BOnZts5i.js","assets/bookparse-DR0RBiJJ.js","assets/browser-CQYp2l5r.js","assets/chapters-D6GMd1NL.js","assets/content-C1eYt-wL.js","assets/db.worker-CLUeW1M1.js","assets/enc-BmVZCsSl.js","assets/files-CMRyt7Bg.js","assets/find-BOu1UPmA.js","assets/gharib-CgCAljlJ.js","assets/hadith-DeB68UFn.js","assets/hdb-C7oox14F.js","assets/home-che4vy6P.js","assets/index-BZFGtzbn.js","assets/index-D8BmuFmZ.css","assets/info-Dr5G6vca.js","assets/isnad-CB7MhDzg.js","assets/lesson-Bo51eiVK.js","assets/library-BcPbpAO8.js","assets/library-BojyTuko.js","assets/list-Diby13pC.js","assets/maktaba-J0ZTj5gw.js","assets/marks-B2cAjuWQ.js","assets/marks-B4cFdxZX.js","assets/memorize-wbI7H6q2.js","assets/node.browser-C8jNHL-k.js","assets/node.browser-UNyLceAk.js","assets/node.browser-xeDuzJSh.js","assets/pdf-D6L5ONE9.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-DVB9H9Ep.js","assets/pdfshelf-C77kQzgI.js","assets/pdfstore-C3Ge6TkH.js","assets/practice-DXROWL86.js","assets/quiz-6abe1yrX.js","assets/quran-Qqr9eV7b.js","assets/reader-BfZ1n6CJ.js","assets/research-B-nGAYSI.js","assets/rijal-DPyZ3fVk.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-DzBgnSJq.js","assets/shareimage-CYiZfihB.js","assets/sharh-CaMBsTgP.js","assets/sharh-D5xyHFZi.js","assets/sources-DvS_XMyc.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-CHhJ01YE.js","data/audio_catalog.json","data/catalog.json","data/content.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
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
