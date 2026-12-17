const version='spoon-v121',files=["./fruit0.png","./fruit1.png","./fruit2.png","./fruit3.png",'./index.html','./manifest.webmanifest','./icon180.png','./icon192.png','./icon512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
const cache=await caches.open(version);
await Promise.all(files.map(async path=>{
const response=await fetch(path,{cache:'reload',credentials:'same-origin'});
if(!response.ok||response.redirected)throw Error(path);
if(path.endsWith('.html')&&!(await response.clone().text()).includes('spoon-v121'))throw Error('wrong page');
await cache.put(path,response)
}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('spoon-v120'),caches.delete('spoon-v110'),caches.delete('spoon-v101'),caches.delete('spoon-v22'),caches.delete('spoon-v21'),caches.delete('spoon-v1'),caches.delete('spoon-v2')])));
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url);
if(u.origin!==self.location.origin||e.request.method!=='GET'||u.search)return;
const root=new URL(self.registration.scope).pathname;
if(!u.pathname.startsWith(root))return;
const path='./'+(u.pathname.slice(root.length)||'index.html');
if(!files.includes(path))return;
e.respondWith((async()=>{const cache=await caches.open(version);const hit=await cache.match(path);return hit||fetch(e.request)})())
})
