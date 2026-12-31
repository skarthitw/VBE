"use strict";
const VERSION="0.3.9", CACHE="vbe-shell-0.3.9";
const PREVIOUS="vbe-shell-0.3.8";
const ASSETS=["./index.html","./manifest.webmanifest","./assets/favicon.png?v=0.3.9","./assets/icon-192.png?v=0.3.9","./assets/icon-512.png?v=0.3.9","./assets/icon-maskable.png?v=0.3.9","./assets/mascot.webp?v=0.3.9","./styles.css?v=0.3.9","./progress.js?v=0.3.9","./stories.js?v=0.3.9","./script.js?v=0.3.9","./content/curriculum.json?v=0.3.9","./content/lessons.json?v=0.3.9","./content/stories.json?v=0.3.9","./bookmarks.js?v=0.3.9","./assets/story-5.webp?v=0.3.9","./assets/story-0.webp?v=0.3.9","./assets/story-1.webp?v=0.3.9","./assets/story-2.webp?v=0.3.9","./assets/story-3.webp?v=0.3.9","./assets/story-4.webp?v=0.3.9","./assets/story-6.webp?v=0.3.9","./assets/story-7.webp?v=0.3.9","./assets/story-8.webp?v=0.3.9","./assets/story-9.webp?v=0.3.9","./assets/story-10.webp?v=0.3.9","./assets/chapter-dhruva-1.webp?v=0.3.9","./assets/chapter-dhruva-2.webp?v=0.3.9","./assets/chapter-dhruva-3.webp?v=0.3.9","./assets/chapter-prahlada-1.webp?v=0.3.9","./assets/chapter-prahlada-2.webp?v=0.3.9","./assets/chapter-prahlada-3.webp?v=0.3.9","./assets/chapter-sudama-1.webp?v=0.3.9","./assets/chapter-sudama-2.webp?v=0.3.9","./assets/chapter-sudama-3.webp?v=0.3.9","./assets/chapter-bali-1.webp?v=0.3.9","./assets/chapter-bali-2.webp?v=0.3.9","./assets/chapter-bali-3.webp?v=0.3.9","./assets/chapter-govardhan-1.webp?v=0.3.9","./assets/chapter-govardhan-2.webp?v=0.3.9","./assets/chapter-govardhan-3.webp?v=0.3.9","./assets/chapter-gajendra-1.webp?v=0.3.9","./assets/chapter-gajendra-2.webp?v=0.3.9","./assets/chapter-gajendra-3.webp?v=0.3.9","./assets/chapter-ambarisha-1.webp?v=0.3.9","./assets/chapter-ambarisha-2.webp?v=0.3.9","./assets/chapter-ambarisha-3.webp?v=0.3.9","./assets/chapter-fruit-1.webp?v=0.3.9","./assets/chapter-fruit-2.webp?v=0.3.9","./assets/chapter-fruit-3.webp?v=0.3.9","./assets/chapter-yasoda-1.webp?v=0.3.9","./assets/chapter-yasoda-2.webp?v=0.3.9","./assets/chapter-yasoda-3.webp?v=0.3.9","./assets/chapter-jada-1.webp?v=0.3.9","./assets/chapter-jada-2.webp?v=0.3.9","./assets/chapter-jada-3.webp?v=0.3.9"];
const hex=bytes=>[...new Uint8Array(bytes)].map(b=>b.toString(16).padStart(2,"0")).join("");
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);try{
 const response=await fetch("./release.json",{cache:"reload"});if(!response.ok)throw Error("Release manifest unavailable");
 const manifest=await response.clone().json();if(manifest.appVersion!==VERSION||!manifest.assets)throw Error("Release version mismatch");
 for(const asset of ASSETS){const expected=manifest.assets[asset];if(!/^[a-f0-9]{64}$/.test(expected||""))throw Error("Asset hash missing");const request=new Request(asset,{cache:"reload"});const result=await fetch(request);if(!result.ok)throw Error("Asset unavailable");const digest=hex(await crypto.subtle.digest("SHA-256",await result.clone().arrayBuffer()));if(digest!==expected)throw Error("Asset integrity mismatch");await cache.put(request,result)}
 await cache.put("./release.json",response);
 }catch(error){await caches.delete(CACHE);throw error}
 // Deliberately wait when there is an older active worker. First installation activates normally.
})()));
self.addEventListener("message",event=>{if(event.data?.type==="ACTIVATE_UPDATE")event.waitUntil(self.skipWaiting())});
self.addEventListener("activate",event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith("vbe-shell-")&&key!==CACHE&&key!==PREVIOUS)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener("fetch",event=>{const req=event.request,url=new URL(req.url),scope=new URL(self.registration.scope);if(req.method!=="GET"||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 // Network-only release check so a stale cached manifest cannot advertise a false version.
 if(url.pathname===new URL("./release.json",scope).pathname&&url.searchParams.has("check"))return;
 event.respondWith((async()=>{const current=await caches.open(CACHE);
 if(req.mode==="navigate"&&(url.pathname===scope.pathname||url.pathname===new URL("./index.html",scope).pathname))return(await current.match("./index.html"))||fetch(req);
 const hit=await current.match(req);if(hit)return hit;
 if((await caches.keys()).includes(PREVIOUS)){const old=await (await caches.open(PREVIOUS)).match(req);if(old)return old}
 return fetch(req);
 })())
});
