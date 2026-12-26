// مولَّد تلقائيًا من tools/sw.mjs
const V = "bf3fb5d213d8";
const SHELL = 'shell-' + V, RUNTIME = 'runtime-v1';
const PRE = ["assets/ai-MnrB81CR.js","assets/aitool-DhKsAPss.js","assets/aitools-C9i9MoOz.js","assets/ask-BWy6wl-L.js","assets/audio-ETo-EHfv.js","assets/bookparse-FjbZTvsr.js","assets/browser-DeTFD55u.js","assets/chapters-BrZieI-U.js","assets/content-C1eYt-wL.js","assets/db.worker-zI1L9Fu1.js","assets/enc-DCp04mL5.js","assets/files-CMRyt7Bg.js","assets/find-DSZk6-Wd.js","assets/gharib-DdTJo1JI.js","assets/hadith-DLqbHyjg.js","assets/hdb-BgEHncQ2.js","assets/home-ChJyMYTT.js","assets/hukm-BWW-0RN9.js","assets/index-B8kdnL8Q.css","assets/index-DIK81cSH.js","assets/info-DTnFbVgS.js","assets/isnad-DLhMVgxZ.js","assets/jalsa-BvGt1Mki.js","assets/lesson-CIO3V4A4.js","assets/library-AmqjJk0H.js","assets/library-Ds8IYSOX.js","assets/list-DhYDwd8D.js","assets/maktaba-Da7oMPE-.js","assets/marks-2qHfr9fB.js","assets/marks-B4cFdxZX.js","assets/memorize-UO7UNPgY.js","assets/nazar-BqRkJRy3.js","assets/node.browser-DuHup-cc.js","assets/node.browser-Y-GbGEDt.js","assets/node.browser-xeDuzJSh.js","assets/pdf-ecsQYziy.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/pdfjs-DV7Bc5NW.js","assets/pdfshelf-C_PMM4Wo.js","assets/pdfstore-DIqJX7x0.js","assets/practice-CFcU6DBg.js","assets/quiz-BaZ0T8M5.js","assets/quran-C8BwMMKH.js","assets/reader-CHjxMKFx.js","assets/research-t9k6p5NX.js","assets/rijal-CNCwx7zS.js","assets/rolldown-runtime-DRW34idl.js","assets/settings-BhV6Ilzs.js","assets/shareimage-E2czc2c2.js","assets/sharh-CrxkWOa-.js","assets/sharh-EvC3-Ulv.js","assets/sources-D_Pvt5uH.js","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","assets/training-CqjYArAn.js","assets/usul-6OeQiS7N.js","data/audio_catalog.json","data/catalog.json","data/content.json","data/jalsa-wali.json","data/usul.json","fonts/amiri.ttf","fonts/amiri_bold.ttf","fonts/amiri_quran.ttf","fonts/aref_ruqaa.ttf","fonts/aref_ruqaa_bold.ttf","fonts/noto_naskh.ttf","fonts/reem_kufi.ttf","fonts/scheherazade.ttf","fonts/scheherazade_bold.ttf","fonts/tajawal_bold.ttf","fonts/tajawal_medium.ttf","fonts/tajawal_regular.ttf","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable.png","index.html","manifest.webmanifest","pdfjs/wasm/LICENSE_JBIG2","pdfjs/wasm/LICENSE_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_JBIG2","pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","pdfjs/wasm/LICENSE_PDFJS_QCMS","pdfjs/wasm/LICENSE_PDFJS_QUICKJS","pdfjs/wasm/LICENSE_QCMS","pdfjs/wasm/LICENSE_QUICKJS","pdfjs/wasm/jbig2.wasm","pdfjs/wasm/jbig2_nowasm_fallback.js","pdfjs/wasm/openjpeg.wasm","pdfjs/wasm/openjpeg_nowasm_fallback.js","pdfjs/wasm/qcms_bg.wasm","pdfjs/wasm/quickjs-eval.js","pdfjs/wasm/quickjs-eval.wasm"];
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
