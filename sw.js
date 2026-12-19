// v20261219.18
const C='kzx-v18';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const key=u=>u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname;
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.endsWith('version.json'))return;
 e.respondWith(fetch(u.href,{cache:'no-store',credentials:'same-origin'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(key(u),cp))}return r})
  .catch(()=>caches.match(key(u)).then(m=>m||caches.match(new URL('index.html',self.registration.scope).pathname))))});
