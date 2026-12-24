// Opens offline; picks up a new version whenever there's a connection.
const CACHE='petal-v5',OCR='petal-ocr-1',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'],READER=['ocr/tesseract.min.js','ocr/worker.min.js','ocr/core.wasm.js','ocr/eng.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>caches.open(OCR)).then(c=>c.addAll(READER).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('petal-')&&k!==CACHE&&k!==OCR).map(k=>caches.delete(k)))).then(()=>clients.claim())));
const keep=(name,req,r)=>{if(r.ok){const c=r.clone();return caches.open(name).then(x=>x.put(req,c))}};
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.includes('/ocr/'))return e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>{e.waitUntil(Promise.resolve(keep(OCR,q,r)));return r})));
  e.respondWith(fetch(q).then(r=>{e.waitUntil(Promise.resolve(keep(CACHE,q,r)));return r}).catch(()=>caches.match(q).then(r=>r||caches.match('index.html'))));
});
