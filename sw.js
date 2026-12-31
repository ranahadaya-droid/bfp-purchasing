// Cache aplikasi saja, tidak pernah cache respons Supabase atau kredensial.
const CACHE="bfp-purchasing-shell-v47";
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE).then(c=>c.add("./index.html")).then(()=>self.skipWaiting()))});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("bfp-purchasing-shell-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",event=>{
 const target=new URL(event.request.url),scope=new URL(self.registration.scope);
 if(!(target.pathname===scope.pathname||target.pathname===scope.pathname+"index.html"))return;
 if(event.request.method!=="GET"||event.request.mode!=="navigate"||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith(fetch(event.request).then(r=>{if(r.ok){const copy=r.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put("./index.html",copy)))}return r}).catch(()=>caches.open(CACHE).then(c=>c.match("./index.html"))))
});
