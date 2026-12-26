// Naikkan angka versi bila perlu membuang cache lama
const C='tebakyuk-v15';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tebakyuk')&&x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
const save=r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
const media=/(foto|suara|narator-\w+)\.js$/.test(new URL(e.request.url).pathname);
e.respondWith(media?caches.match(e.request).then(m=>m||fetch(e.request).then(save)):fetch(e.request).then(save).catch(()=>caches.match(e.request)))});
