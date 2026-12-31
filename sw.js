/* 할배 만세력 오프라인 캐시: 새 버전은 네트워크 우선, 끊기거나 3초 넘게 걸리면 저장본(받아 온 새 버전은 다음에 쓴다) */
const C='halbae-v113',FONT='halbae-fonts',WAIT=3000;
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./favicon-64.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==FONT).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open(FONT).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}))));return}
  if(u.origin!==location.origin)return;
  const nav=r.mode==='navigate',key=nav?'./index.html':r,old=()=>caches.match(key).then(h=>h||(nav?caches.match('./'):undefined));
  const net=fetch(r);e.waitUntil(net.then(res=>{if(res.ok){const cp=res.clone();return caches.open(C).then(c=>c.put(key,cp))}}).catch(()=>{}));
  e.respondWith(new Promise((ok,no)=>{let done=false;const give=x=>{if(x&&!done){done=true;clearTimeout(t);ok(x)}};const t=setTimeout(()=>old().then(give),WAIT);
    net.then(res=>res.ok?give(res.clone()):old().then(h=>give(h||res)),()=>old().then(h=>{if(h)give(h);else if(!done){done=true;clearTimeout(t);no(new TypeError('offline'))}}))}))});
