// Lets the portal open without internet. Always tries the newest version first.
const NAME='sp-fitness-2';
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c=>c.addAll(['./','apple-touch-icon.png','icon-192.png','manifest.webmanifest']))); });
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET'||!(u.origin===location.origin||u.host==='cdn.jsdelivr.net')) return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const c=r.clone(); e.waitUntil(caches.open(NAME).then(x=>x.put(e.request,c))); } return r; }).catch(()=>caches.match(e.request,{ignoreSearch:true}))); });
