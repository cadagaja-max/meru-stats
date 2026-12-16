const C='meru-v1.9';
const assets=['./','index.html','manifest.json','icon.png','icon512.png','app-info.json','drive-backup.js?v=1.9','sync-core.js?v=1.9'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('meru-v')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).catch(async()=>{
    const c=await caches.open(C);
    return await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('index.html'):null)||Response.error();
  }));
});
