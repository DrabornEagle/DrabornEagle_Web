const CACHE="draborn-pixel-0bdbb5929589"
const files=["./app.js","./art/dawn.png","./art/hd.png","./art/icon.png","./art/icons.png","./art/logo.png","./fonts/LICENSE.txt","./fonts/bold-ext.woff2","./fonts/bold.woff2","./fonts/normal-ext.woff2","./fonts/normal.woff2","./index.html","./manifest.webmanifest","./music/0.mp3","./music/1.mp3","./music/2.mp3","./music/3.mp3","./music/4.mp3","./style.css"]
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith("draborn-pixel-")&&k!==CACHE)await caches.delete(k)
 await clients.claim()
})()))
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope)||url.pathname.endsWith('build.json'))return
 const key=e.request.mode==='navigate'?new URL('index.html',self.registration.scope).href:e.request
 e.respondWith(caches.open(CACHE).then(async c=>(await c.match(key,{ignoreSearch:true}))||fetch(e.request)))
})