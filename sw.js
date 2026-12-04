const V='lh-life-v114';
const FILES=['./','index.html','sync.js','app.js','v2.js','worship.js','habits.js','shell.js','today.js','tasks.js','journal.js','work.js','notes.js','home2.js','home3.js','home4.js','home5.js','theme2.js','theme3.js','theme.css','manifest.webmanifest','/lh-app-m4r8k2/4-a400.ttf','/lh-app-m4r8k2/5-a700.ttf','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-180.png','icons/favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
