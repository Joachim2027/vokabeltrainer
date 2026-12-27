// Erst Netz, sonst Zwischenspeicher: Updates kommen sofort an, offline läuft die letzte Version.
const CACHE = 'vokabeltrainer-v1';
const FILES = ['./', 'index.html', 'stapel.json', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Aufnahmen ändern sich nie: aus dem Speicher, sonst direkt aus dem Netz.
  if (e.request.url.includes('/audio/')) {
    e.respondWith(clip(e.request));
    return;
  }
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()));
});

// Safari fragt Ton in Abschnitten (Range) an und lehnt eine volle Antwort ab.
async function clip(req) {
  const hit = await caches.match(req.url);
  if (!hit) return fetch(req);
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
  if (!m) return hit;
  const data = await hit.arrayBuffer(), from = +m[1], to = Math.min(m[2] ? +m[2] : Infinity, data.byteLength - 1);
  if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${data.byteLength}` } });
  return new Response(data.slice(from, to + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${from}-${to}/${data.byteLength}`, 'Content-Length': String(to - from + 1) } });
}
