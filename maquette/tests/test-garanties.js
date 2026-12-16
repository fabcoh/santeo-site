// Essai de la fenêtre des tableaux de garanties (vignette au survol ou au toucher, grand format au clic) : node test-garanties.js <site construit> <dossier des captures>
const {chromium,devices}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const [SITE,OUT]=process.argv.slice(2);const T={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.css':'text/css','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(SITE,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);}).listen(8766);
(async()=>{const b=await chromium.launch(),err=[];
 for(const [nom,o] of [['pc',{viewport:{width:1366,height:900}}],['tel',{...devices['iPhone 13']}]]){
  const c=await b.newContext(o);await c.route(/^https:\/\/(?!localhost)/,r=>r.abort());const p=await c.newPage();p.on('pageerror',x=>err.push(nom+' '+x.message));
  await p.goto('http://localhost:8766/');await p.waitForTimeout(800);if(await p.locator('#cookies-oui').isVisible())await p.click('#cookies-oui');
  const logo=p.locator('.logo-box[data-co="La Mutuelle Verte"]').filter({visible:true}).first();await logo.scrollIntoViewIfNeeded();
  if(nom==='pc')await logo.hover();else await logo.tap();await p.waitForTimeout(800);
  let z=await p.evaluate(()=>{const g=document.querySelector('.gar-vol');const r=g.getBoundingClientRect();return {cls:g.className,vis:!g.hidden,w:Math.round(r.width),h:Math.round(r.height),img:(g.querySelector('.gv-vue img')||{}).naturalWidth}});
  console.log(nom,'vignette',JSON.stringify(z));if(!/petit/.test(z.cls)||!z.vis||z.w>330||!z.img)err.push(nom+' vignette '+JSON.stringify(z));
  await p.screenshot({path:OUT+'/garanties-'+nom+'-petit.png'});
  if(nom==='pc'){await p.mouse.move(z.w,0);} // pas de sortie : on clique directement
  await p.click('.gar-vol .gv-zoom');await p.waitForTimeout(800);
  z=await p.evaluate(()=>{const g=document.querySelector('.gar-vol'),r=g.getBoundingClientRect(),i=g.querySelector('.gv-vue img').getBoundingClientRect();return {cls:g.className,vis:!g.hidden,w:Math.round(r.width),h:Math.round(r.height),iw:Math.round(i.width),ih:Math.round(i.height),W:innerWidth,H:innerHeight,pdf:!!g.querySelector('.gv-pdf[href]')}});
  console.log(nom,'grand',JSON.stringify(z));if(!/grand/.test(z.cls)||!z.vis||z.w!==z.W||Math.abs(z.h-z.H)>1||!z.pdf||z.ih<200)err.push(nom+' grand '+JSON.stringify(z));
  await p.screenshot({path:OUT+'/garanties-'+nom+'-grand.png'});
  if(nom==='pc'){await p.mouse.move(5,5);await p.waitForTimeout(600);if(await p.evaluate(()=>document.querySelector('.gar-vol').hidden))err.push('pc grand fermé en sortant la souris');
   await p.keyboard.press('ArrowRight');await p.waitForTimeout(200);await p.keyboard.press('Escape');}
  else await p.click('.gar-vol .gv-x');
  await p.waitForTimeout(300);if(!await p.evaluate(()=>document.querySelector('.gar-vol').hidden&&!document.documentElement.classList.contains('gv-grand')))err.push(nom+' pas fermé');
  await c.close();}
 console.log('ERREURS:',err.length?err.join(' ; '):'aucune');await b.close();srv.close();})();
