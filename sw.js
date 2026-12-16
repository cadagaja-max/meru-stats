const C='meru-v1.9.2';
const assets=['./','index.html','manifest.json','icon.png','icon512.png','app-info.json','drive-backup.js?v=1.9.2','sync-core.js?v=1.9.2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(assets.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('meru-v')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request,{cache:'no-store'}).catch(async()=>{
    const c=await caches.open(C);
    return await c.match(e.request)||(e.request.mode==='navigate'?await c.match('index.html'):null)||Response.error();
  }));
});
