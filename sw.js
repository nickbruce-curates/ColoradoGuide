// Offline support: the app shell is cached; data files are fetched fresh first and fall back to the last saved copy.
const SHELL='co-guide-shell-v21';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'];
const DATA=['./data/guide.json','./data/relocation.json','./data/market.json','./data/gallery.json','./data/quiz.json','./data/settings.json','./data/matches.json','./data/concerts.json','./data/dining.json','./data/local.json','./data/stats.json','./data/v131/guide.json','./data/v131/dining.json','./data/v131/local.json','./data/v131/quiz.json'];
self.addEventListener('install',e=>{e.waitUntil(Promise.all([caches.open(SHELL).then(c=>c.addAll(ASSETS)),caches.open('co-guide-data').then(c=>c.addAll(DATA))]).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!=='co-guide-data'&&k!=='co-guide-img-3').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin===location.origin&&u.pathname.includes('/data/')){
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('co-guide-data').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
    return;
  }
  if(u.origin===location.origin&&u.pathname.includes('/img/')){
    e.respondWith(caches.open('co-guide-img-3').then(c=>c.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));
    return;
  }
  if(u.origin===location.origin){
    e.respondWith(caches.match(e.request).then(m=>{const net=fetch(e.request).then(r=>{const c=r.clone();caches.open(SHELL).then(x=>x.put(e.request,c));return r}).catch(()=>m);return m||net}));
  }
});
