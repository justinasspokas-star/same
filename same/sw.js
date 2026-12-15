'use strict';
const CACHE='same-pwa-v10';
const ASSETS=["/","/index.html","/hero.webp","/match.js","/prompts.js","/rules.js","/mascot.js","/extras.js","/modes.js","/connection.js","/social.js","/collectibles.js","/i18n.js","/pwa.js","/manifest.webmanifest","/brain-192.png","/brain-512.png","/brain-apple-180.png"];
const PATHS=new Set(ASSETS);
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(path=>new Request(path,{cache:'reload'})))));
 // Updates wait until all old app windows close; do not interrupt a game.
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('same-pwa-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})());
});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||url.pathname.startsWith('/api/'))return;
 const navigation=request.mode==='navigate'&&(url.pathname==='/'||url.pathname==='/index.html');
 if(!navigation&&(!PATHS.has(url.pathname)||url.search))return;
 event.respondWith((async()=>{
   try{const response=await fetch(request);if(response.ok||response.status<500)return response;}catch{}
   const cache=await caches.open(CACHE);
   // Cache only the public application shell, never room URLs or API responses.
   const saved=await cache.match(navigation?'/':url.pathname);
   return saved||new Response('Offline. Reconnect and open same? again.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
 })());
});
