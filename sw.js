// Caché para uso sin internet (solo si la app se sirve por http/https, p. ej. GitHub Pages)
const V = 'turno-radiaciones-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(['./', 'three.min.js'].map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('./'))));
});
