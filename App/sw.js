// Hält die App offline bereit. Daten von api.github.com werden nie zwischengespeichert.
const C='fuer-alle-faelle-1',F=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fuer-alle-faelle-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(r,{ignoreSearch:true});
  const net=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x});
  if(!old)return net;net.catch(()=>{});
  return Promise.race([net.catch(()=>old),new Promise(f=>setTimeout(()=>f(old),2500))])})())});
