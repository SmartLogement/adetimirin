// Shows the phone alerts sent by the "notify" function.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
const at=h=>new URL("./"+(/^#[a-z]+$/.test(h||"")?h:""),self.registration.scope).href;
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||"Adetimirin's Family",{body:d.body||"",tag:d.tag||undefined,renotify:!!d.tag,icon:"icon-192.png",badge:"icon-192.png",data:{url:at(d.go)}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const url=e.notification.data?.url||at();
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs)if("focus"in c){if("navigate"in c)c.navigate(url).catch(()=>{});return c.focus()}return self.clients.openWindow(url)}))});
