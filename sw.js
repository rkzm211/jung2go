/* 한 번 열어 본 컴퓨터에서는 인터넷이 없어도 첫 화면이 열리게 함 (내용은 잠긴 조각 그대로 저장) */
const V='j2g-shell-ef27ef9202';
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('j2g-shell-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.mode!=='navigate')return;const old=()=>caches.open(V).then(c=>c.match('./'));
  e.respondWith((async()=>{const net=fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put('./',y))}return x});try{return await Promise.race([net,new Promise((_,no)=>setTimeout(no,5000))])}catch(_){return await old()||net}})())});
