/* Red River service worker (generated at build by vite.config.ts; do not edit dist/sw.js).
   Offline-first for the app shell: every built file is precached on install. The app is a HashRouter SPA,
   so every navigation is index.html; demo data lives in localStorage, so the whole demo works offline. */
const VERSION = 'fc4fcfce280c'
const CACHE = `redriver-${VERSION}`
const FILES = ["./","./assets/browser-PuZ3fv2F.js","./assets/dist-BLm7Vzq0.js","./assets/index-BI-hdIJu.css","./assets/index-BfeaAdEr.js","./assets/xlsxRead-Bn5mPU4F.js","./demo-media/w1-air-leak.mp4","./demo-media/w1-air-leak.webm","./demo-media/w1-brake-drum-before.jpg","./demo-media/w1-brake-shoes-after.jpg","./demo-media/w5-dot-decal.jpg","./demo-media/w5-lights.mp4","./demo-media/w5-lights.webm","./demo-media/w7-tire-tread.jpg","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-192.png","./icons/icon-maskable-512.png","./index.html","./manifest.webmanifest","./samples/parts-import-sample-with-mistakes.csv","./samples/parts-import-sample.csv","./samples/parts-import-sample.xlsx"]
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('redriver-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  // video byte-range requests (Safari needs 206 answers) and blob: media always go to the network
  if (req.headers.has('range')) return
  const url = new URL(req.url)
  // Cross-origin requests (the NHTSA vPIC VIN lookup at vpic.nhtsa.dot.gov, etc.) are never intercepted or cached: always network-only, live answers.
  if (url.origin !== self.location.origin) return
  if (req.mode === 'navigate') {
    // network first (fresh deploys), then the cached shell (offline); ?r= and other queries all map to index.html
    e.respondWith(fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./index.html', copy)) } return res })
      .catch(() => caches.match('./index.html', { ignoreSearch: true }).then((r) => r || caches.match('./', { ignoreSearch: true }))))
    return
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok && url.pathname.includes('/assets/')) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)) }
    return res
  })))
})
