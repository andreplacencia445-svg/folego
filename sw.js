// Guarda o app no celular para abrir rápido e funcionar sem internet.
const V='folego-202612280031';
const ARQ=["./", "index.html", "manifest.webmanifest", "img/amanhecer.jpg", "img/cachoeira.jpg", "img/colinas.jpg", "img/estrada.jpg", "img/flores.jpg", "img/floresta.jpg", "img/lago.jpg", "img/montanha.jpg", "img/praia.jpg", "img/galeria/t/amanhecer-no-campo.jpg", "img/galeria/t/arvore.jpg", "img/galeria/t/cachorrinho.jpg", "img/galeria/t/campo-verde.jpg", "img/galeria/t/cerejeira.jpg", "img/galeria/t/colinas-com-nevoa.jpg", "img/galeria/t/colinas-verdes.jpg", "img/galeria/t/desfiladeiro.jpg", "img/galeria/t/estrelas-na-montanha.jpg", "img/galeria/t/flores-laranja.jpg", "img/galeria/t/floresta-na-neblina.jpg", "img/galeria/t/folhinha.jpg", "img/galeria/t/gatinho.jpg", "img/galeria/t/girassois.jpg", "img/galeria/t/lago-ao-entardecer.jpg", "img/galeria/t/lago-azul.jpg", "img/galeria/t/lago-sereno.jpg", "img/galeria/t/mata-com-nevoa.jpg", "img/galeria/t/montanhas-e-vale.jpg", "img/galeria/t/ondas.jpg", "img/galeria/t/papoulas.jpg", "img/galeria/t/pico.jpg", "img/galeria/t/pinheiros-ao-entardecer.jpg", "img/galeria/t/pinheiros-vistos-de-cima.jpg", "img/galeria/t/ponte-na-mata.jpg", "img/galeria/t/por-do-sol-no-mar.jpg", "img/galeria/t/praia-ao-sol.jpg", "img/galeria/t/praia-lilas.jpg", "img/galeria/t/praia-vista-de-cima.jpg", "img/galeria/t/reflexo-no-entardecer.jpg", "img/galeria/t/sol-no-trigal.jpg", "img/galeria/t/vale-com-rio.jpg", "img/galeria/t/vale-ensolarado.jpg", "img/galeria/t/via-lactea.jpg", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    if(u.pathname.endsWith('versao.json'))return;
    if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-store',credentials:'same-origin'}).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})));return;
  }
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})))}
});
