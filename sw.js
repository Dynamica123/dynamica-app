const V="dyn-1797419152",PRE=["./","index.html","app.enc","manifest.webmanifest","lib/jszip.min.js","lib/jspdf.umd.min.js","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const fresh=r.mode==="navigate"||/(app\.enc|index\.html|manifest\.webmanifest)$/.test(u.pathname)||u.pathname.endsWith("/");
 if(fresh){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(ch=>ch.put(r,c));return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(x=>{if(x.ok&&x.status===200){const c=x.clone();caches.open(V).then(ch=>ch.put(r,c))}return x})))});
