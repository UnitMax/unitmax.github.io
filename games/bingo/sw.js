
const CACHE = 'eyes-down-6d2bcce550cf', FILES = ["./","./assets/index-7LRapWK7.js","./assets/anybody-latin-ext-wdth-normal-BaQ5u-C4.woff2","./assets/anybody-latin-wdth-normal-CHqbGEEr.woff2","./assets/anybody-vietnamese-wdth-normal-9GtAklmW.woff2","./assets/index-OQ0MAZWF.css","./icon-180.png","./icon-192.png","./icon-512.png","./manifest.webmanifest","./voice-de.bin","./voice-de.json","./voice-en.bin","./voice-en.json"];
addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => skipWaiting())));
// Other apps on the same host keep their own caches.
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('eyes-down-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // The page itself comes fresh when there is a network; everything else is content-hashed.
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./', { ignoreVary: true })));
  else e.respondWith(caches.match(e.request, { ignoreVary: true }).then((r) => r || fetch(e.request)));
});
