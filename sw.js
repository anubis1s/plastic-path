const C='pp-v128';
const SHELL=['./','index.html','theme.css','icon.png','icon2-192.png','icon2-512.png','fog.jpg','sea.jpg','bg/art-today.jpg','bg/art-plan.jpg','bg/art-study.jpg','bg/art-focus.jpg','apple-touch-icon.png','manifest.webmanifest','s/learn.html','s/workout.html','s/archive.html','s/learn/plan.json','s/anat.html','s/bio.html','s/chem.html','s/latin.html','s/phys.html','s/ai.html','m/index.html','m/motion.js','s/latnb.html','s/ainb.html','s/physnb.html','s/clin.html','s/fx.html','s/voice.html','s/bioq.html','s/chemhw.html','s/quiz.html','s/biocase.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* network-first for everything (incl. s/learn.html, s/archive.html, s/learn/*.json); cache only good responses; offline → cache */
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r})
    .catch(()=>caches.match(q).then(r=>r||caches.match(q,{ignoreSearch:true})).then(r=>r||(q.mode==='navigate'?caches.match('index.html'):Response.error()))))});
