// Network first so updates show up; the cache is the offline fallback.
// Bump V with every release: each version gets its own complete set of files.
const V=16, C='crosswalk-v'+V;
const FILES=['./','style.css?v=7','words.js?v=8','gen.js?v=6','app.js?v=10','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Drop older caches so stale files can never be served again.
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
 .then(ks=>Promise.all(ks.filter(k=>k.startsWith('crosswalk-')&&k!==C).map(k=>caches.delete(k))))
 .then(()=>clients.claim())));
// The page and its files are only cached at install time, so offline they always match.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).catch(()=>caches.open(C).then(c=>c.match(r.mode==='navigate'?'./':r))))});
