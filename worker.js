const prefix='nordheim-'+self.registration.scope+'-',name=prefix+'cbfdcbd3c018';
const files=['index.html','app.webmanifest','peak-180.png','peak-192.png','peak-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key);
 await clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);url.search='';
 const scope=self.registration.scope;
 if(!url.href.startsWith(scope))return;
 const file=url.href.slice(scope.length)||'index.html';
 if(file==='index.html' && e.request.mode==='navigate'){
   e.respondWith((async()=>{
     const c=await caches.open(name);
     try{
       const response=await fetch(e.request,{cache:'no-cache'});
       if(response.ok)return response;
       return (await c.match(file))||response;
     }catch{return (await c.match(file))||Response.error()}
   })());
   return;
 }
 if(files.includes(file))e.respondWith(caches.open(name).then(async c=>(await c.match(file))||fetch(e.request)));
});