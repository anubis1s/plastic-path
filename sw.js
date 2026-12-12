const C='pp-v72';
const SHELL=['./','index.html','theme.css','icon.png','apple-touch-icon.png','manifest.webmanifest','s/anat.html','s/bio.html','s/chem.html','s/latin.html','s/phys.html','s/ai.html','m/index.html','m/motion.js','s/latnb.html','s/ainb.html','s/physnb.html','s/clin.html','s/fx.html','s/voice.html','s/bioq.html','s/chemhw.html','s/quiz.html','s/biocase.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
