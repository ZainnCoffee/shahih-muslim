const C='sm-v6';
const F=["./", "./index.html", "./data1.js", "./data2.js", "./data3.js", "./img1.js", "./img2.js", "./img3.js", "./struktur.js", "./manifest.webmanifest", "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res}).catch(()=>r)));return;}
  const isPage=e.request.mode==='navigate'||u.pathname.endsWith('.html');
  const isData=/\/(data|img)\d+\.js$|\/struktur\.js$/.test(u.pathname);
  if(isPage||isData){ // network-first: ambil versi terbaru bila online
    const key=isPage?'./index.html':e.request;
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(key,cp));return res}).catch(()=>caches.match(key,{ignoreSearch:true})));
    return;}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res})));
});
