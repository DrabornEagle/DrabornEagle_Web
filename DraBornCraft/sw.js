// Etkin sürümün dosyalarını Cache Storage'dan sunar; yoksa ağdan alır, çevrimdışıysa son görüleni verir.
const META = 'dbc-meta', NET = 'dbc-net';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const active = async () => { try { const r = await (await caches.open(META)).match('/aktif'); return r ? await r.text() : null; } catch { return null; } };
// Müzik dosyaları parça parça istenir; önbellekten 206 yanıtı üret
const part = async (q, r) => { const m = /^bytes=(\d+)-(\d*)$/.exec(q.headers.get('range') || ''); if (!m) return r; const b = await r.blob(), a = +m[1], z = Math.min(m[2] ? +m[2] : b.size - 1, b.size - 1); if (a > z) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + b.size } }); return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Length': String(z - a + 1), 'Content-Range': `bytes ${a}-${z}/${b.size}`, 'Accept-Ranges': 'bytes' } }); };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), root = new URL('./', self.location.href);
  if (e.request.method !== 'GET' || u.origin !== root.origin || !u.pathname.startsWith(root.pathname) || u.searchParams.has('site') || u.pathname.endsWith('/sw.js')) return;
  e.respondWith((async () => {
    let p = u.pathname; if (p.endsWith('/')) p += 'index.html'; const key = u.origin + p, n = await active();
    if (n) { const r = await (await caches.open(n)).match(key); if (r) return part(e.request, r); }
    if (e.request.headers.has('range')) { // parça isteğinde dosyanın tamamını al, sakla, istenen aralığı ver
      const k = await caches.open(NET), o = await k.match(key); if (o) return part(e.request, o); try { const r = await fetch(key); if (r.status !== 200) return r; const c = r.clone(); e.waitUntil(k.put(key, c).catch(() => { })); return part(e.request, r); } catch { return Response.error(); }
    }
    try { const r = await fetch(e.request); if (r.status === 200 && r.type === 'basic') { const c = r.clone(); e.waitUntil(caches.open(NET).then(k => k.put(key, c)).catch(() => { })); } return r; } catch (x) { const r = await (await caches.open(NET)).match(key); if (r) return part(e.request, r); throw x; }
  })());
});
