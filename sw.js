// Lets the portal open without internet. Always tries the newest version first.
const NAME='sp-fitness-3';
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c=>c.addAll(['./','apple-touch-icon.png','icon-192.png','manifest.webmanifest']))); });
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET'||!(u.origin===location.origin||u.host==='cdn.jsdelivr.net')) return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const c=r.clone(); e.waitUntil(caches.open(NAME).then(x=>x.put(e.request,c))); } return r; }).catch(()=>caches.match(e.request,{ignoreSearch:true}))); });

// Notifications. The words come from your Google script; if they are missing, they follow the time of day.
self.addEventListener('push',e=>{
  let m=null; try{ m=e.data&&e.data.json(); }catch(x){}
  if(!m||!m.t){ const h=new Date().getHours(); m=h<12?{t:'Good morning!',b:'New day, fresh start. Let us go.',go:'today'}:h<18?{t:'Time for a walk or run',b:'Check your steps for today.',go:'move'}:h<21?{t:'Time for some water',b:'Check how much you have had today.',go:'water'}:{t:'Your day in numbers',b:'Tap to see your daily summary.',go:'today'}; }
  e.waitUntil(self.registration.showNotification(m.t,{body:m.b,tag:m.tag||m.go,icon:'icon-192.png',data:{go:m.go||'today'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close(); const go=(e.notification.data||{}).go||'today';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>{ if(w.length){ w[0].postMessage({go}); return w[0].focus(); } return self.clients.openWindow('./?go='+go); }));
});
