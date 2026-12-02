const CACHE='cbtrade-ppt-converter-v18';
const SHELL=['./','./index.html','./converter.html','./app.html','./app-v2.8.html','./logo-layout-v28.js','./manifest.webmanifest','./icon.svg','./vendor/jszip.min.js','./vendor/pptxgen.min.js','./assets/vectech-logo.png.b64','./assets/thank-you-reference.png.b64'];
const CDN_HOSTS=new Set(['cdnjs.cloudflare.com','cdn.jsdelivr.net']);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(SHELL);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('cbtrade-ppt-converter-')&&key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET')return;
 const local=url.origin===location.origin;if(!local&&!CDN_HOSTS.has(url.hostname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(local&&request.mode==='navigate'){
   if(/\/app-v2\.[0-7]\.html$/.test(url.pathname))return Response.redirect(new URL('./app-v2.8.html?v=18',self.registration.scope),302);
   try{const response=await fetch(request);if(response.ok){await cache.put(request,response.clone());return response}}catch(_){}
   return (await cache.match(request,{ignoreSearch:true}))||(await cache.match('./app-v2.8.html'));
  }
  const cached=await cache.match(request,{ignoreSearch:true});if(cached)return cached;
  const response=await fetch(request);if(response.ok||response.type==='opaque')await cache.put(request,response.clone());return response;
 })());
});
