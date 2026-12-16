// Essai de la page « Votre devis » (/etude/) avec un faux relais et des données inventées : node test-etude.js <site construit> <santeo-tarifs> <dossier des captures>
const {chromium,devices}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
const [SITE,TAR,OUT]=process.argv.slice(2);
const E='A'.repeat(20)+'b'.repeat(23);
const ETUDE={e:E,prenom:"Camille",conseiller:"Antony",foyer:{principal:1980,conjoint:1982,enfants:[2012]},cp:"75011",regime:"SAL",dateEffet:"2027-01-01",
 niveaux:{dent:4,opt:3,hospO:2,honoO:2},offres:[{cle:"o1",key:"CAPEVO",fi:2,compagnie:"Avenir Mutuelle",formule:"Cap Évolution Tranquillité",prix:150,reco:true},
 {cle:"o2",key:"MV",fi:2,compagnie:"Mutuelle Verte",formule:"Mutuelle Verte GCI 200",prix:140,reco:false},{cle:"o3",key:"FLEXIA",fi:2,compagnie:"MCCI",formule:"Flexia Performance",prix:160,reco:false}],
 ct:"ctessai12345",accueil:"Camille, je suis à votre disposition si vous avez besoin d'informations complémentaires. Souhaitez-vous que je vous donne des précisions sur l'une de ces garanties ?",
 reponsesRapides:["Oui","Non"],expire:"",base:"https://fabcoh.github.io/santeo-tarifs/",relais:"https://capisante.fr/chat.php",photo:"",tel:"01 53 19 86 36",whatsapp:"https://wa.me/33153198636",audio:""};
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.png':'image/png','.css':'text/css'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(SITE,p);
 if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);}).listen(8765);
(async()=>{const b=await chromium.launch();const err=[];let vu=0,choix=null,msgs=[];
 async function ctx(opts,mode){const c=await b.newContext(opts);
  await c.route('https://fonts.googleapis.com/**',r=>r.fulfill({status:200,contentType:'text/css',body:''}));
  await c.route('https://fabcoh.github.io/santeo-tarifs/**',r=>{const f=path.join(TAR,new URL(r.request().url()).pathname.replace('/santeo-tarifs/',''));
   fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:404});});
  await c.route('https://capisante.fr/etude.php**',async r=>{const q=r.request();
   if(q.method()==='POST'){const j=JSON.parse(q.postData()||'{}');if(j.etape==='vu'){vu++;return r.fulfill({status:204});}
    if(j.etape==='choisir'){choix=j;return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,url:'https://capisante.fr/interet.php?t=essai'})});}}
   if(mode==='404')return r.fulfill({status:404,contentType:'application/json',body:'{"ok":false,"erreur":"expiree"}'});
   r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(ETUDE)});});
  await c.route('https://capisante.fr/chat.php**',r=>{const q=r.request();if(q.method()==='POST'){const j=JSON.parse(q.postData()||'{}');if(j.texte)msgs.unshift({sens:'client',auteur:'Vous',texte:j.texte,heure:new Date().toISOString()});return r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'});}
   r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,equipeEnLigne:true,messages:msgs})});});
  await c.route('https://capisante.fr/interet.php**',r=>r.fulfill({status:200,contentType:'text/html',body:'<p>adhesion</p>'}));
  return c;}
 const U='http://localhost:8765/etude/?e='+E;
 for(const [nom,opts] of [['pc',{viewport:{width:1366,height:900},deviceScaleFactor:1}],['tel',{...devices['iPhone 13']}]]){
  const c=await ctx(opts),p=await c.newPage();p.on('pageerror',x=>err.push(nom+': '+x.message));p.on('console',m=>{if(m.type()==='error')err.push(nom+' console: '+m.text());});
  await p.goto(U);await p.waitForSelector('.offre');await p.waitForFunction(()=>!document.querySelector('.stars button:disabled'),null,{timeout:15000}).catch(()=>err.push(nom+': tarifs non calculés'));
  await p.waitForTimeout(2600);
  const info=await p.evaluate(()=>({titre:document.getElementById('titre').textContent,offres:[...document.querySelectorAll('.offre')].map(o=>o.querySelector('h3').textContent+' '+o.querySelector('.prix').textContent+' | '+(o.querySelector('.p27')||{}).textContent),
   reco:!!document.querySelector('.offre.reco'),fil:document.getElementById('pvMsgs').innerText.slice(0,80),rr:document.getElementById('pvSugg').innerText,deb:document.documentElement.scrollWidth-innerWidth}));
  console.log(nom,JSON.stringify(info));
  await p.screenshot({path:OUT+'/etude-'+nom+'.png',fullPage:nom==='pc'});
  if(nom==='tel'){await p.screenshot({path:OUT+'/etude-tel-haut.png'});}
  // étoiles : dentaire 1 -> formule change ?
  const avantT=await p.evaluate(()=>[...document.querySelectorAll('.offre')].map(o=>o.querySelector('h3').textContent+':'+o.querySelector('table').innerText));
  await p.click('.stars button[data-p="dent"][data-n="2"]');await p.waitForTimeout(200);
  // classement recalculé toutes compagnies, garanties qui suivent la formule, valeurs sans abréviation
  const apres=await p.evaluate(()=>({t:[...document.querySelectorAll('.offre')].map(o=>o.querySelector('h3').textContent+':'+o.querySelector('table').innerText),
   prix:[...document.querySelectorAll('.offre .prix')].map(x=>parseFloat(x.textContent.replace(/\s/g,'').replace(',','.'))),txt:document.getElementById('page').innerText}));
  await p.evaluate(()=>document.querySelector('.besoins').scrollIntoView());await p.screenshot({path:OUT+'/etude-'+nom+'-etoile.png'});
  if(JSON.stringify(apres.t)===JSON.stringify(avantT))err.push(nom+' : rien ne change avec les étoiles');
  if(apres.prix.some((x,i)=>i&&x<apres.prix[i-1]))err.push(nom+' : offres pas classées par prix '+apres.prix);
  if(/n\.c\.|€\/[js]\b|€\/an|né\(e\)|% BR/.test(apres.txt))err.push(nom+' : abréviation restée');
  console.log(nom,'apres etoile',await p.evaluate(()=>[...document.querySelectorAll('.offre h3')].map(h=>h.textContent).join(' / ')));
  // comparer
  await p.click('#bCmp');await p.waitForTimeout(200);console.log(nom,'cmp lignes',await p.evaluate(()=>document.querySelectorAll('#cmp tr').length));
  // chat : sur téléphone, « Discuter » ouvre le plein écran
  if(nom==='tel'){await p.click('#bVers');await p.waitForTimeout(300);
   const r=await p.evaluate(()=>{const b=document.querySelector('aside').getBoundingClientRect();return [Math.round(b.width),Math.round(b.height),innerWidth,innerHeight];});
   console.log('tel plein ecran',r);if(Math.abs(r[0]-r[2])>1||Math.abs(r[1]-r[3])>1)err.push('tel : chat pas en plein écran '+r);}
  else{const h=await p.evaluate(()=>document.querySelector('aside').getBoundingClientRect().height);console.log('pc hauteur chat',h);if(h<800)err.push('pc : chat trop bas '+h);}
  // chat : réponse rapide
  await p.click('#pvSugg button');await p.waitForTimeout(5000);console.log(nom,'chat',await p.evaluate(()=>document.getElementById('pvMsgs').innerText.replace(/\n/g,' | ').slice(-120)));
  await p.screenshot({path:OUT+'/etude-'+nom+'-chat.png'});
  if(nom==='tel'){await p.click('#pvFermer');await p.waitForTimeout(200);}
  // choisir
  await Promise.all([p.waitForURL(/interet\.php/,{timeout:8000}).catch(()=>err.push(nom+': pas de renvoi interet')),p.click('.offre.reco .choisir')]);
  console.log(nom,'choix',JSON.stringify(choix&&choix.offre),'vu',vu);
  await c.close();}
 const c=await ctx({viewport:{width:390,height:800}},'404'),p=await c.newPage();await p.goto(U);await p.waitForSelector('#fin:not([hidden])');
 console.log('404',await p.evaluate(()=>document.getElementById('finT').textContent+' | wa '+document.getElementById('finWa').href.slice(0,30)));await p.screenshot({path:OUT+'/etude-404.png'});
 await p.goto('http://localhost:8765/etude/?e=court');{const t=await p.evaluate(()=>document.getElementById('finT').textContent);console.log('court',t);if(!/plus disponible/.test(t))err.push('lien court : '+t);}
 // nuit (Paris) : aucun chat, page pleine largeur ; 8 h 31 : chat présent ; passage 8 h 29 -> 8 h 31 sur une page ouverte : le chat réapparaît
 for(const [h,attendu,o] of [['2026-12-17T01:10:00Z',true,{viewport:{width:1366,height:900}}],['2026-12-17T01:10:00Z',true,{...devices['iPhone 13']}],['2026-12-17T07:31:00Z',false,{...devices['iPhone 13']}],['2026-12-16T22:00:00Z',true,{viewport:{width:1366,height:900}}],['2026-12-17T07:29:00Z','bascule',{viewport:{width:1366,height:900}}]]){const c=await ctx(o),p=await c.newPage();
  await p.clock.install({time:new Date(h)});await p.goto(U);await p.waitForSelector('.offre');await p.clock.runFor(3000);
  if(attendu==='bascule')await p.clock.runFor(125000);
  const z=await p.evaluate(()=>({chat:getComputedStyle(document.querySelector('aside')).display!=='none'||document.querySelector('aside').getBoundingClientRect().width>0,vers:!document.getElementById('bVers').hidden&&getComputedStyle(document.getElementById('bVers')).display!=='none',
   larg:Math.round(document.querySelector('main section').getBoundingClientRect().width),fil:document.querySelectorAll('#pvMsgs .m').length,offres:document.querySelectorAll('.offre .choisir').length,deb:document.documentElement.scrollWidth-innerWidth}));
  console.log('heure',h,o.viewport.width,JSON.stringify(z));
  const n=attendu===true;
  if(o.viewport.width>900&&z.chat===n)err.push('nuit chat '+h+' '+JSON.stringify(z));
  if(n&&(z.vers||z.chat))err.push('nuit visible '+h+' '+JSON.stringify(z));
  if(!n&&o.viewport.width<900&&!z.vers)err.push('jour sans Discuter '+h);
  if(attendu==='bascule'&&z.fil<1)err.push('bascule sans accueil');
  if(z.offres!==3||z.deb>0)err.push('page '+h+' '+JSON.stringify(z));
  if(n&&o.viewport.width>900&&h.startsWith('2026-12-17T01'))await p.screenshot({path:OUT+'/etude-nuit.png',fullPage:true});
  await c.close();}
 // accueil en plusieurs messages (CRM) : affichés un par un, puis les réponses rapides
 {const sauve=ETUDE.accueil,rr=ETUDE.reponsesRapides,m0=msgs.splice(0);ETUDE.accueil=["Camille, voici votre comparatif.","Je l'ai préparé avec les besoins que vous avez exprimés : *dentaire très fort*.","Pour voir d'autres offres, faites varier les étoiles.","Est-ce que c'est clair pour vous ?"];ETUDE.reponsesRapides=["Oui","J'ai une question"];
  const c=await ctx({viewport:{width:1366,height:900}}),p=await c.newPage();await p.clock.install({time:new Date('2026-12-16T10:00:00Z')});await p.goto(U);await p.waitForSelector('.offre');
  const n=[];for(const t of [2100,2500,2500,2500]){await p.clock.runFor(t);n.push(await p.evaluate(()=>document.querySelectorAll('#pvMsgs .m').length));}
  const z=await p.evaluate(()=>({em:document.querySelector('#pvMsgs em')&&document.querySelector('#pvMsgs em').textContent,rr:document.getElementById('pvSugg').innerText.replace(/\n/g,' / '),ecrit:!!document.querySelector('#pvMsgs .ecrit')}));
  console.log('accueil multiple',n.join(','),JSON.stringify(z));if(n.join(',')!=='1,2,3,4'||z.em!=='dentaire très fort'||z.ecrit||z.rr!=="Oui / J'ai une question")err.push('accueil multiple '+n+' '+JSON.stringify(z));
  await c.close();ETUDE.accueil=sauve;ETUDE.reponsesRapides=rr;msgs.push(...m0);}
 console.log('ERREURS:',err.length?err.join(' ; '):'aucune');await b.close();srv.close();})();
