var CACHE="seance-c1-v3";
var FILES=["./","./index.html","./app.js","./manifest.json","./data.json",
 "./ill_hero.jpg","./ill_band.jpg","./icon-192.png","./icon-512.png",
 "./f/chakra-petch-700.woff2","./f/jetbrains-mono-500.woff2","./f/jetbrains-mono-700.woff2"];
self.addEventListener("install",function(e){self.skipWaiting();
 e.waitUntil(caches.open(CACHE).then(function(c){
  return Promise.all(FILES.map(function(u){
   return fetch(u,{cache:"reload"}).then(function(r){if(r&&r.ok)return c.put(u,r)}).catch(function(){});
  }));
 }).catch(function(){}))});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(ks){
  return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}));
 }).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET")return;
 e.respondWith(caches.match(e.request).then(function(hit){
  if(hit)return hit;
  return fetch(e.request).then(function(res){
   if(res&&res.ok&&res.type==="basic"){var c2=res.clone();
    caches.open(CACHE).then(function(c){c.put(e.request,c2)}).catch(function(){})}
   return res;
  }).catch(function(){return caches.match("./index.html")});
 }));
});
