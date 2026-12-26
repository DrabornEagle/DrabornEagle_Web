// DraBornWorlds hizmet çalışanı: her yapı kendi önbelleğine iner; değişmeyen dosyalar yeniden indirilmez.
const BUILD = 'd56bd268b1', NAME = 'dbw-' + BUILD, PRE = 'dbw-';
const say = async m => { for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage(m); };
self.addEventListener('install', e => e.waitUntil((async () => {
  const v = await (await fetch('version.json', { cache: 'no-store' })).json(), c = await caches.open(NAME), old = (await caches.keys()).filter(k => k.startsWith(PRE) && k !== NAME); let prev = null; for (const k of old) { const q = await caches.open(k), r = await q.match('version.json'); if (r) prev = { q, v: await r.clone().json() }; }
  const L = Object.entries(v.files).filter(([f]) => f !== 'sw.js'); const tot = L.reduce((a, [, x]) => a + x[0], 0); let done = 0; const q = [...L]; const one = async () => { for (let i = q.shift(); i; i = q.shift()) { const [f, [size, h]] = i; let r = prev && prev.v.files[f]?.[1] === h ? await prev.q.match(f) : null; if (!r) { r = await fetch(f + '?b=' + h, { cache: 'no-cache' }); if (!r.ok) throw new Error(f); } await c.put(f, r); done += size; say({ k: 'prog', a: done, b: tot }); } }; await Promise.all([one(), one(), one(), one()]);
  await c.put('version.json', new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } })); await c.put('./', (await c.match('index.html')).clone()); say({ k: 'done' });
})()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith(PRE) && k !== NAME) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), root = new URL('./', self.location).pathname; if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(root) || u.pathname.startsWith(root + 'api/') || u.pathname.endsWith('sw.js')) return;
  e.respondWith((async () => { const c = await caches.open(NAME), p = u.pathname.slice(root.length) || './', r = await c.match(p); if (r) { const g = /bytes=(\d+)-(\d*)/.exec(e.request.headers.get('range') || ''); if (!g) return r; const b = await r.arrayBuffer(), x = +g[1], y = g[2] ? +g[2] : b.byteLength - 1; return new Response(b.slice(x, y + 1), { status: 206, headers: { 'content-type': r.headers.get('content-type') || '', 'content-range': `bytes ${x}-${y}/${b.byteLength}`, 'content-length': y - x + 1 } }); } return fetch(e.request); })());
});
