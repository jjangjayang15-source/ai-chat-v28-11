// Only the static shell. Never intercept GitHub API traffic or store credentials or messages.
const root=self.registration.scope;
const shell='chat-shell-v28-11-'+root;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const req=event.request, url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin||url.href!==root||url.search||req.mode!=='navigate')return;
  event.respondWith((async()=>{
    try {
      const res=await fetch(req);
      if(res.ok&&!res.redirected&&res.headers.get('content-type')?.includes('text/html')){
        const copy=res.clone();
        if((await copy.text()).includes('<title>AI 소통창 v28-11</title>')){
          try {await (await caches.open(shell)).put(root,res.clone())}catch{}
        }
      }
      return res;
    } catch(e){return (await (await caches.open(shell)).match(root))||Response.error()}
  })());
});
