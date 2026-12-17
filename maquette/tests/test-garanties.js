// Essai de la fenêtre des tableaux de garanties : vignette seule cadrée sur le début du tableau, au survol ou au toucher, et
// « En savoir plus » vers le nom et le prénom du formulaire d'arrivée (Fabrice, 17/12/2026) : node test-garanties.js <site construit> <dossier des captures>
const {chromium,devices}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const [SITE,OUT]=process.argv.slice(2);const T={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.css':'text/css','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(SITE,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);}).listen(8766);
const etat=p=>p.evaluate(()=>{const g=document.querySelector('.gar-vol'),r=g.getBoundingClientRect(),i=g.querySelector('.gv-vue img'),v=g.querySelector('.gv-vue');
  return {cls:g.className,vis:!g.hidden,w:Math.round(r.width),h:Math.round(r.height),bas:Math.round(r.bottom),H:innerHeight,src:i?i.getAttribute('src'):'',nat:i?i.naturalWidth:0,
   vw:v?Math.round(v.getBoundingClientRect().width):0,vh:v?Math.round(v.getBoundingClientRect().height):0,lib:(g.querySelector('.gv-lib b')||{}).textContent||'',pts:g.querySelectorAll('.gv-pt').length,
   zoom:g.querySelectorAll('.gv-zoom,.gv-img,.gv-pdf').length,plus:!!g.querySelector('.gv-plus'),note:(g.querySelector('.gv-note')||{}).textContent||''}});
(async()=>{const b=await chromium.launch(),err=[];
 for(const [nom,o] of [['pc',{viewport:{width:1366,height:900}}],['tel',{...devices['iPhone 13']}]]){
  for(const arr of [true,false]){
   const c=await b.newContext(o);await c.route(/^https:\/\/(?!localhost)/,r=>r.abort());const p=await c.newPage();p.on('pageerror',x=>err.push(nom+' '+x.message));
   await p.goto('http://localhost:8766/'+(arr?'?arrivee=1':''));await p.waitForTimeout(800);if(await p.locator('#cookies-oui').isVisible())await p.click('#cookies-oui');
   const ouvrir=async co=>{if(await p.locator('#tchat-x').isVisible()){await p.click('#tchat-x');await p.waitForTimeout(300);}   // le tchat ouvert couvre les logos sur téléphone
    if(await p.evaluate(()=>!document.querySelector('.gar-vol').hidden)){await p.keyboard.press('Escape');await p.waitForTimeout(300);}
    const logo=p.locator('.logo-box[data-co="'+co+'"]').filter({visible:true}).first();await logo.evaluate(e=>e.scrollIntoView({block:'center'}));await p.waitForTimeout(300);   // au milieu : en bas, la bulle du tchat couvre un logo sur téléphone
    if(nom==='pc')await logo.hover();else await logo.tap();await p.waitForTimeout(900);return etat(p);};
   const t=nom+(arr?' arrivée':' sans arrivée');
   let z=await ouvrir('La Mutuelle Verte');console.log(t,'MV',JSON.stringify(z));
   if(!/petit/.test(z.cls)||!z.vis||z.w>360||!z.nat||!/\/v\/mv-tg-p1\.webp$/.test(z.src)||z.zoom||z.bas>z.H||Math.abs(z.vw/z.vh-1.28)>.05)err.push(t+' vignette MV '+JSON.stringify(z));
   if(arr!==z.plus)err.push(t+' bouton En savoir plus '+z.plus);
   if(!arr&&!/conseiller/.test(z.note))err.push(t+' note '+z.note);
   await p.screenshot({path:OUT+'/garanties-'+nom+(arr?'-arrivee':'')+'-mv.png'});
   z=await ouvrir('Alptis');console.log(t,'Alptis',JSON.stringify(z));
   if(!z.vis||!/\/v\/alptis-santeselect-p3\.webp$/.test(z.src)||!z.nat||!/Santé Select/.test(z.lib)||z.pts!==3||z.zoom)err.push(t+' Alptis '+JSON.stringify(z));
   await p.screenshot({path:OUT+'/garanties-'+nom+(arr?'-arrivee':'')+'-alptis.png'});
   if(arr){
    await p.click('.gar-vol .gv-plus');await p.waitForTimeout(900);
    let f=await p.evaluate(()=>({id:document.activeElement&&document.activeElement.id,ferme:document.querySelector('.gar-vol').hidden}));
    if(!f.ferme||f.id!=='age')err.push(t+' En savoir plus sans date '+JSON.stringify(f));
    await p.locator('#age').pressSequentially('01011980');await p.fill('#cp','75012');await p.waitForTimeout(500);
    if(await p.locator('#arr-bloc').isHidden())err.push(t+' coordonnées pas dévoilées');
    await ouvrir('Alptis');await p.click('.gar-vol .gv-plus');await p.waitForTimeout(900);
    f=await p.evaluate(()=>({id:document.activeElement&&document.activeElement.id,ferme:document.querySelector('.gar-vol').hidden}));
    if(!f.ferme||f.id!=='arr-prenom')err.push(t+' En savoir plus vers le prénom '+JSON.stringify(f));
    await p.screenshot({path:OUT+'/garanties-'+nom+'-en-savoir-plus.png'});
   } else {
    if(nom==='pc'){await p.keyboard.press('ArrowRight');await p.waitForTimeout(300);z=await etat(p);if(!/alptis-santeselect-p4/.test(z.src))err.push(t+' flèche '+z.src);await p.keyboard.press('Escape');}
    else await p.click('.gar-vol .gv-x');
    await p.waitForTimeout(300);if(!await p.evaluate(()=>document.querySelector('.gar-vol').hidden))err.push(t+' pas fermé');
   }
   await c.close();}}
 console.log('ERREURS:',err.length?err.join(' ; '):'aucune');await b.close();srv.close();})();
