const CACHE="msa-kids-v23";
const SUMMARY=Array.from({length:16},(_,i)=>`./assets/resumo-${String(i+1).padStart(2,"0")}.jpg`);
const CORE=["./","./index.html","./manifest.json","./assets/onboarding.png","./assets/home.png","./assets/icon.svg","./assets/experience.css","./assets/experience.js","./assets/interval-icon.png","./assets/natural-voice.js","./assets/continuity.js","./assets/mascots/profile-mimi.png","./assets/mascots/profile-toto.png","./assets/mascots/profile-estrela.png","./assets/mascots/profile-bambu.png","./assets/mascots/profile-rex.png","./assets/mascots/profile-nuvem.png",...SUMMARY];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET"||new URL(request.url).origin!==self.location.origin)return;
  if(request.mode==="navigate"){
    event.respondWith(fetch(request).then(response=>{
      if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}
      return response;
    }).catch(()=>caches.match(request).then(hit=>hit||caches.match("./index.html"))));
    return;
  }
  event.respondWith(caches.match(request).then(hit=>hit||fetch(request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}
    return response;
  }).catch(()=>caches.match("./index.html"))));
});
