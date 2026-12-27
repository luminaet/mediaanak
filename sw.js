// Naikkan angka versi bila perlu membuang cache lama
const C='tebakyuk-v21';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tebakyuk')&&x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('data.json'))return;
const net=()=>fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
e.respondWith(caches.match(e.request).then(m=>{if(!m)return net();if(!/\.js$/.test(u.pathname)||/sw\.js$/.test(u.pathname))e.waitUntil(net().catch(()=>{}));return m}))});
