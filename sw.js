/* Kabinenpredigt: Offline-Speicher. Version kp-6fd6edc42a */
const V='kp-6fd6edc42a';
const ASSETS=["./", "apple-touch-icon.png", "favicon-64.png", "fonts/archivo-black-latin-400-normal.woff2", "fonts/archivo-black-latin-ext-400-normal.woff2", "fonts/archivo-latin-400-normal.woff2", "fonts/archivo-latin-500-normal.woff2", "fonts/archivo-latin-600-normal.woff2", "fonts/archivo-latin-700-normal.woff2", "fonts/archivo-latin-ext-400-normal.woff2", "fonts/archivo-latin-ext-500-normal.woff2", "fonts/archivo-latin-ext-600-normal.woff2", "fonts/archivo-latin-ext-700-normal.woff2", "fonts/archivo-narrow-latin-500-normal.woff2", "fonts/archivo-narrow-latin-600-normal.woff2", "fonts/archivo-narrow-latin-700-normal.woff2", "fonts/archivo-narrow-latin-ext-500-normal.woff2", "fonts/archivo-narrow-latin-ext-600-normal.woff2", "fonts/archivo-narrow-latin-ext-700-normal.woff2", "fonts/big-shoulders-display-latin-900-normal.woff2", "fonts/big-shoulders-display-latin-ext-900-normal.woff2", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.html", "manifest.webmanifest", "platz1.jpg", "platz2.jpg", "platz3.jpg", "stadion1.jpg", "stadion2.jpg", "stadion3.jpg", "stadion4.jpg", "titel.jpg"];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url); if(u.origin!==location.origin) return;
  if(r.mode==='navigate'){ e.respondWith(caches.match('./',{cacheName:V}).then(m=>m||fetch(r))); return; }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(V).then(c=>c.put(r,cp)); } return res; })));
});
