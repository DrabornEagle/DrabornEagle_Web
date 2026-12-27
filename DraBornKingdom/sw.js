// Game-specific scope only. A complete verified pack is promoted in a single cache write.
const root = self.registration.scope
const raw = 'https://raw.githubusercontent.com/DrabornEagle/DraBornKingdom/main/client/'
const prefix = 'dbk-client-v1-',
  head = root + '__active'
const mime = {
  js: 'application/javascript',
  css: 'text/css',
  html: 'text/html;charset=utf-8',
  woff: 'font/woff',
  woff2: 'font/woff2',
  webmanifest: 'application/manifest+json',
  mp3: 'audio/mpeg',
  webp: 'image/webp',
  png: 'image/png'
}
const sha = async (bytes) =>
  Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), (x) =>
    x.toString(16).padStart(2, '0')
  ).join('')
async function current() {
  let r = await (await caches.open(prefix + 'index')).match(head)
  return r && r.json()
}
async function update(source, notify) {
  const r = await fetch(source + 'build.json', { cache: 'no-store' })
  if (!r.ok) return
  const m = await r.json(),
    old = await current()
  if (m.id === old?.id || !m.files['index.html'] || !/^\w{64}$/.test(m.id) || m.androidCode !== 1) return
  const pack = await caches.open(prefix + m.id)
  const prev = old && (await caches.open(prefix + old.id))
  let entries = Object.entries(m.files)
  if (entries.length > 120) return
  for (let offset = 0; offset < entries.length; offset += 5) {
    await Promise.all(
      entries.slice(offset, offset + 5).map(async ([path, digest]) => {
        const ext = path.split('.').pop()
        if (
          !/^[\w./-]+$/.test(path) ||
          path.includes('..') ||
          path.startsWith('/') ||
          !Object.hasOwn(mime, ext)
        )
          throw Error('bad path')
        let seen = old?.files[path] === digest && (await prev.match(root + path))
        if (seen) {
          await pack.put(root + path, seen)
          return
        }
        let req = await fetch(source + path, { cache: 'no-store' })
        if (!req.ok) throw Error(path)
        let bytes = await req.arrayBuffer()
        if ((await sha(bytes)) !== digest) throw Error('invalid file')
        await pack.put(root + path, new Response(bytes, { headers: { 'Content-Type': mime[ext] } }))
      })
    )
  }
  const meta = await caches.open(prefix + 'index')
  await meta.put(head, Response.json(m))
  for (let name of await caches.keys())
    if (name.startsWith(prefix) && ![prefix + 'index', prefix + m.id, prefix + old?.id].includes(name))
      await caches.delete(name)
  if (notify)
    for (let client of await self.clients.matchAll({ includeUncontrolled: true }))
      if (client.url.startsWith(root)) client.postMessage('updated')
}
self.oninstall = (e) =>
  e.waitUntil(
    (async () => {
      if (!(await current())) await update(root, false).catch(() => {})
      await self.skipWaiting()
    })()
  )
self.onactivate = (e) => e.waitUntil(self.clients.claim())
let checking
self.onmessage = (e) => {
  if (e.data === 'check')
    e.waitUntil(
      (checking ??= update(raw, true)
        .catch(() => {})
        .finally(() => (checking = null)))
    )
}
self.onfetch = (e) => {
  let req = e.request
  if (!req.url.startsWith(root) || req.method !== 'GET') return
  let path = req.url.slice(root.length).split('?')[0] || 'index.html'
  if (path === 'build.json' || path === 'sw.js') return
  e.respondWith(
    (async () => {
      let meta = await current()
      if (!meta) return fetch(req)
      let item = await (await caches.open(prefix + meta.id)).match(root + path)
      if (!item && !meta.files[path]) item = await caches.match(root + path)
      if (!item) return fetch(req)
      let range = req.headers.get('range')?.match(/^bytes=(\d+)-(\d*)$/)
      if (range) {
        let data = await item.arrayBuffer(),
          n = data.byteLength,
          a = Number(range[1]),
          b = range[2] ? Math.min(+range[2], n - 1) : n - 1
        if (a > b) return new Response(null, { status: 416 })
        return new Response(data.slice(a, b + 1), {
          status: 206,
          headers: {
            'Content-Range': 'bytes ' + a + '-' + b + '/' + n,
            'Accept-Ranges': 'bytes',
            'Content-Length': String(b - a + 1),
            'Content-Type': item.headers.get('Content-Type')
          }
        })
      }
      return item
    })()
  )
}
