// ブロックゲーム：一度開いたら、ネットがなくても遊べるようにする
const CACHE="blockgame-v1";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png","./fonts/DotGothic16.woff2","./img/haru.jpg","./img/natsu.jpg","./img/aki.jpg","./img/fuyu.jpg","./img/xmas.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
// 同じ場所にある電光掲示板・ドット時計のしまい場所は消さない（blockgame- で始まる古いものだけ消す）
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("blockgame-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==="opaque"))c.put(e.request,r.clone());return r}).catch(()=>hit||(e.request.mode==="navigate"?c.match("./index.html"):Response.error()));
    return hit||net;
  }));
});
