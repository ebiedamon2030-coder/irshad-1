/* Service Worker — نظام إرشاد: الشبكة أولًا (لا يعلق على نسخة قديمة)، والكاش عند انقطاع الإنترنت */
const V='irshad-sw-r14';
const CORE=['./','./index.html','./manifest.json','./icon-192.png'];
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))));
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    for(const k of await caches.keys())if(k!==V)await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;            // Firebase وغيره يمرّون مباشرة
  e.respondWith(
    fetch(r).then(res=>{
      if(res&&res.ok&&!u.search){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}
      return res;
    }).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html')))
  );
});
/* ---- الإشعارات الفورية (FCM): رسائل بيانات فقط، نعرضها بأنفسنا ---- */
self.addEventListener('push',e=>{
  let p={};
  try{p=e.data?e.data.json():{}}catch(err){try{p={data:{body:e.data.text()}}}catch(x){}}
  const d=Object.assign({},p.data||{},p.notification||{});
  e.waitUntil(self.registration.showNotification(d.title||'نظام إرشاد',{
    body:d.body||'',
    tag:d.tag||'irshad-daily',
    renotify:true,
    dir:'rtl',lang:'ar',
    data:{url:d.url||'./'}
  }));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||'./';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow(url)));
});
