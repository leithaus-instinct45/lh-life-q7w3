const V='lh-life-v6';
const FILES=['./','index.html','app.js','v2.js','worship.js','habits.js','theme.css','manifest.webmanifest','/lh-app-m4r8k2/4-a400.ttf','/lh-app-m4r8k2/5-a700.ttf','/lh-app-m4r8k2/6-icon-192.png','/lh-app-m4r8k2/7-icon-512.png','/lh-app-m4r8k2/8-apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
