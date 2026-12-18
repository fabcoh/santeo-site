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
(async()=>{const b=await chromium.launch();const err=[];let vu=0,choix=null,msgs=[],lectT=0,chatReq=0;const TOK='eq_'+'Q'.repeat(20)+'r_-'.repeat(7)+'zz',TEXP='eq_'+'X'.repeat(43);const TPREP='eq_'+'P'.repeat(43),TPANNE='eq_'+'N'.repeat(43),TCHAT='eq_'+'C'.repeat(43),CE='ce_'+'k'.repeat(43);let eqPost=[],eqGet=0;
 async function ctx(opts,mode){const c=await b.newContext(opts);
  await c.route('https://fonts.googleapis.com/**',r=>r.fulfill({status:200,contentType:'text/css',body:''}));
  await c.route('https://fabcoh.github.io/santeo-tarifs/**',r=>{const f=path.join(TAR,new URL(r.request().url()).pathname.replace('/santeo-tarifs/',''));
   fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:404});});
  await c.route('https://capisante.fr/etude.php**',async r=>{const q=r.request();
   {const tq=new URL(q.url()).searchParams.get('t');if(tq!==null&&q.method()==='GET'){lectT++;if(tq===TEXP)return r.fulfill({status:404,contentType:'application/json',body:'{"ok":false,"erreur":"expiree"}'});
    if(tq===TPREP)return r.fulfill({status:200,contentType:'application/json',body:'{"ok":false,"erreur":"preparation"}'});if(tq===TPANNE)return r.fulfill({status:502,contentType:'application/json',body:'{"ok":false,"erreur":"indisponible"}'});
    if(tq===TCHAT)return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({...ETUDE,equipe:true,e:"",ct:CE,accueil:"",reponsesRapides:[],presence:{etat:'parti',arrivee:'2026-12-17T08:20:00.000Z',depart:'2026-12-17T08:41:00.000Z'}})});
    const j={...ETUDE,equipe:true,e:"",ct:"",accueil:"",reponsesRapides:[],presence:{etat:'jamais',arrivee:null,depart:null}};return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(j)});}}
   if(q.method()==='POST'){const j=JSON.parse(q.postData()||'{}');if(j.etape==='vu'){vu++;return r.fulfill({status:204});}
    if(j.etape==='choisir'){choix=j;return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,url:'https://capisante.fr/interet.php?t=essai'})});}}
   if(mode==='404')return r.fulfill({status:404,contentType:'application/json',body:'{"ok":false,"erreur":"expiree"}'});
   r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(ETUDE)});});
  await c.route('https://capisante.fr/chat.php**',r=>{const q=r.request();chatReq++;
   if(q.method()==='GET'&&new URL(q.url()).searchParams.get('ct')===CE)eqGet++;
   if(q.method()==='POST'){const j=JSON.parse(q.postData()||'{}');if(j.ct===CE){eqPost.push(j);if(j.texte)msgs.unshift({sens:'nous',auteur:'Antony',texte:j.texte,heure:new Date().toISOString()});return r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'});}
    if(j.texte)msgs.unshift({sens:'client',auteur:'Vous',texte:j.texte,heure:new Date().toISOString()});return r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'});}
   if(new URL(q.url()).searchParams.get('ct')===CE)return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,messages:msgs,presence:{etat:'present',arrivee:'2026-12-17T09:55:00.000Z',depart:null},fil:[{sens:'nous',auteur:'Antony',texte:'Bonjour, voici votre devis',heure:'2026-12-16T09:00:00Z',canal:'whatsapp'}].concat(msgs.map(m=>({...m,canal:'page'})))})});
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
  if(await p.evaluate(()=>{const v=document.getElementById('voyant');return !!v&&(!v.hidden||!document.getElementById('bandeauVeq').hidden);}))err.push(nom+' : voyant de présence visible du client');
  // 2027, c'est 2027 (Fabrice, 17/12/2026) : début en 2027, la Flexia (pas de grille 2027) n'est pas montrée
  if(info.offres.length!==2||info.offres.some(o=>/Flexia/.test(o)))err.push(nom+' : 2027, offres '+JSON.stringify(info.offres));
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
  // comparatif (Fabrice, 18/12/2026) : le tableau seul, colonnes du moins cher au plus cher, texte foncé, « + » qui déplie le détail,
  // vignette du tableau de garanties qui s'ouvre dans une fenêtre (Agrandir, sans quitter la page), cases à cocher dessous, 4 au plus
  {const k=await p.evaluate(()=>{const px=[...document.querySelectorAll('#cmp th .pz')].map(x=>parseFloat(x.textContent.replace(/\s/g,'').replace(',','.')));
    const td=document.querySelector('#cmp td');return {cartes:document.getElementById('off').hidden,px,col:getComputedStyle(td).color,plus:document.querySelectorAll('#cmp .poste').length,
     vign:document.querySelectorAll('#cmp .tgv').length,cases:document.querySelectorAll('#cmp .liste input').length,choisir:document.querySelectorAll('#cmp .chx.choisir').length,deb:document.documentElement.scrollWidth-innerWidth};});
   console.log(nom,'comparatif',JSON.stringify(k));
   if(!k.cartes)err.push(nom+' : cartes encore affichées sous le comparatif');
   if(k.px.some((x,i)=>i&&x<k.px[i-1]))err.push(nom+' : colonnes pas du moins cher au plus cher '+k.px);
   if(k.col!=='rgb(15, 36, 48)')err.push(nom+' : texte du comparatif pas foncé '+k.col);
   if(k.plus<4||k.vign<1||k.cases<3||k.choisir!==k.px.length||k.deb>0)err.push(nom+' : comparatif '+JSON.stringify(k));
   const av=await p.evaluate(()=>document.querySelectorAll('#cmp tr').length);await p.click('#cmp .poste[data-det="hospO"]');await p.waitForTimeout(150);
   const ap=await p.evaluate(()=>({n:document.querySelectorAll('#cmp tr').length,det:[...document.querySelectorAll('#cmp tr.det td:first-child')].map(x=>x.textContent),exp:document.querySelector('#cmp .poste[data-det="hospO"]').getAttribute('aria-expanded')}));
   if(ap.n!==av+3||ap.exp!=='true'||!/OPTAM/.test(ap.det.join()))err.push(nom+' : détail hospitalisation '+JSON.stringify(ap));
   await p.click('#cmp .poste[data-det="dent"]');await p.waitForTimeout(150);
   await p.evaluate(()=>document.getElementById('cmp').scrollIntoView());await p.screenshot({path:OUT+'/etude-'+nom+'-comparatif.png',fullPage:nom==='pc'});
   const u=await p.url();await p.click('#cmp .tgv');await p.waitForTimeout(500);
   const f=await p.evaluate(()=>({vis:!document.getElementById('fenTg').hidden,img:document.getElementById('fenTgI').naturalWidth,t:document.getElementById('fenTgN').textContent}));
   if(!f.vis||!f.img)err.push(nom+' : fenêtre du tableau de garanties '+JSON.stringify(f));
   await p.screenshot({path:OUT+'/etude-'+nom+'-tableau.png'});
   await p.click('#fenTgG');await p.waitForTimeout(200);const g=await p.evaluate(()=>{const b=document.querySelector('#fenTg .box').getBoundingClientRect();return [Math.round(b.width),innerWidth,document.getElementById('fenTg').classList.contains('grand')];});
   if(!g[2]||g[0]<g[1]-40)err.push(nom+' : agrandir '+g);await p.screenshot({path:OUT+'/etude-'+nom+'-tableau-grand.png'});
   await p.click('#fenTgF');await p.waitForTimeout(150);if(p.url()!==u||!(await p.evaluate(()=>document.getElementById('fenTg').hidden)))err.push(nom+' : la fenêtre a quitté la page ou ne se ferme pas');
   // une offre de plus par la case dessous, puis une cinquième refusée
   const ajout=async()=>{const c=await p.$$('#cmp .liste input:not(:checked)');if(c.length){await c[0].click();await p.waitForTimeout(150);}return p.evaluate(()=>document.querySelectorAll('#cmp th .pz').length);};
   let n=await ajout();n=await ajout();n=await ajout();console.log(nom,'colonnes après ajouts',n,await p.evaluate(()=>document.getElementById('msgCmp').textContent));
   if(n>4)err.push(nom+' : plus de 4 offres comparées');
   const px2=await p.evaluate(()=>[...document.querySelectorAll('#cmp th .pz')].map(x=>parseFloat(x.textContent.replace(/\s/g,'').replace(',','.'))));
   if(px2.some((x,i)=>i&&x<px2[i-1]))err.push(nom+' : ordre après ajout '+px2);
   if(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)>0)err.push(nom+' : la page déborde avec 4 colonnes');
   await p.screenshot({path:OUT+'/etude-'+nom+'-comparatif-4.png',fullPage:nom==='pc'});
   await p.click('#bCmp');await p.waitForTimeout(200);}
  // chat : sur téléphone, « Discuter » ouvre le plein écran
  if(nom==='tel'){await p.click('#bVers');await p.waitForTimeout(300);
   const r=await p.evaluate(()=>{const b=document.querySelector('aside').getBoundingClientRect();return [Math.round(b.width),Math.round(b.height),innerWidth,innerHeight];});
   console.log('tel plein ecran',r);if(Math.abs(r[0]-r[2])>1||Math.abs(r[1]-r[3])>1)err.push('tel : chat pas en plein écran '+r);}
  else{const z=await p.evaluate(()=>{const a=document.querySelector('aside').getBoundingClientRect();return {h:Math.round(a.height),bas:Math.round(a.bottom),ih:innerHeight};});console.log('pc hauteur chat',JSON.stringify(z));if(z.h<400||z.bas>z.ih)err.push('pc : chat trop petit ou coupé '+JSON.stringify(z));}
  // chat : réponse rapide
  await p.click('#pvSugg button');await p.waitForTimeout(5000);console.log(nom,'chat',await p.evaluate(()=>document.getElementById('pvMsgs').innerText.replace(/\n/g,' | ').slice(-120)));
  await p.screenshot({path:OUT+'/etude-'+nom+'-chat.png'});
  if(nom==='tel'){await p.click('#pvFermer');await p.waitForTimeout(200);}
  // choisir
  await Promise.all([p.waitForURL(/interet\.php/,{timeout:8000}).catch(()=>err.push(nom+': pas de renvoi interet')),p.click('.offre.reco .choisir')]);
  console.log(nom,'choix',JSON.stringify(choix&&choix.offre),'vu',vu);
  await c.close();}
 // début en 2026 : la Flexia reste, avec les deux autres
 {const d0=ETUDE.dateEffet;ETUDE.dateEffet='2026-12-20';const c=await ctx({viewport:{width:1366,height:900},deviceScaleFactor:1}),p=await c.newPage();
  await p.goto(U);await p.waitForSelector('.offre');await p.waitForFunction(()=>!document.querySelector('.stars button:disabled'),null,{timeout:15000}).catch(()=>{});
  const o=await p.evaluate(()=>[...document.querySelectorAll('.offre h3')].map(h=>h.textContent));console.log('2026',JSON.stringify(o));
  if(o.length!==3||!o.some(x=>/Flexia/.test(x)))err.push('2026 : offres '+JSON.stringify(o));
  await c.close();ETUDE.dateEffet=d0;}
 // téléphones 360 et 390 px (16/12/2026 : mention écrasée et bouton « Discuter » sur « Choisir », vus par Fabrice, pas par ces essais) :
 // après des étoiles montées, aucun élément d'une carte n'en recouvre un autre, la barre « Discuter » ne cache aucun bouton,
 // une carte tient entière dans l'écran, le comparatif tient en 3 colonnes sans défilement de côté
 for(const [w,h] of [[360,740],[390,844]]){const c=await ctx({viewport:{width:w,height:h},deviceScaleFactor:2,isMobile:true,hasTouch:true}),p=await c.newPage();
  p.on('pageerror',x=>err.push(w+': '+x.message));await p.clock.install({time:new Date('2026-12-16T10:00:00Z')});
  await p.goto(U);await p.waitForSelector('.offre');await p.waitForFunction(()=>!document.querySelector('.stars button:disabled'),null,{timeout:15000});
  for(const [b,n] of [['dent',4],['opt',4],['hospO',4],['honoO',4]])await p.click(`.stars button[data-p="${b}"][data-n="${n}"]`);
  await p.waitForTimeout(200);
  const z=await p.evaluate(()=>{const bar=document.getElementById('bVers').getBoundingClientRect().height,out={manque:document.querySelectorAll('.offre .manque').length,rouge:document.querySelectorAll('.offre td.ko').length,chev:[],etroit:[],cache:[],haut:[],deb:document.documentElement.scrollWidth-innerWidth};
   document.querySelectorAll('.offre').forEach((o,i)=>{const k=[...o.children].filter(x=>getComputedStyle(x).position!=='absolute').map(x=>x.getBoundingClientRect());
    for(let j=1;j<k.length;j++)if(k[j].top<k[j-1].bottom-1)out.chev.push(i+':'+j);
    o.querySelectorAll('.manque').forEach(m=>{if(m.getBoundingClientRect().width<o.clientWidth*0.8)out.etroit.push(i);});
    // texte qui déborde de sa boîte (cas du 16/12 : mention coincée dans 48 px de haut, qui passait sur les garanties)
    o.querySelectorAll('*').forEach(x=>{if(x.clientHeight>0&&x.scrollHeight>x.clientHeight+2&&getComputedStyle(x).overflowY==='visible')out.chev.push(i+':'+x.tagName+'.'+x.className);});
    [...o.children].forEach(x=>{if(!x.classList.contains('badge')&&getComputedStyle(x).position!=='absolute'&&x.getBoundingClientRect().width<o.clientWidth*0.8)out.etroit.push(i+':'+x.className);});
    if(o.getBoundingClientRect().height>innerHeight-bar)out.haut.push(i+':'+Math.round(o.getBoundingClientRect().height));});
   return out;});
  for(const [i,btn] of (await p.$$('.offre .act .btn')).entries()){await btn.evaluate(b=>b.scrollIntoView({block:'end'}));await p.waitForTimeout(50);
   const ok=await btn.evaluate(b=>{const r=b.getBoundingClientRect(),x=document.elementFromPoint(r.left+r.width/2,r.bottom-3);return !!x&&b.contains(x);});if(!ok)z.cache.push(i);}
  await p.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await p.waitForTimeout(50);
  for(const [i,btn] of (await p.$$('.offre:last-child .act .btn')).entries()){const ok=await btn.evaluate(b=>{const r=b.getBoundingClientRect();if(r.bottom>innerHeight)return true;const x=document.elementFromPoint(r.left+r.width/2,r.bottom-3);return !!x&&b.contains(x);});if(!ok)z.cache.push('fin'+i);}
  console.log('tel',w,JSON.stringify(z));
  if(!z.manque)err.push(w+' : cas « formule la plus complète » pas obtenu');if(!z.rouge)err.push(w+' : aucune valeur rouge à vérifier');
  if(z.chev.length||z.etroit.length||z.cache.length||z.haut.length||z.deb>0)err.push(w+' : affichage '+JSON.stringify(z));
  const cartes=await p.$$('.offre');for(const [i,o] of cartes.entries())await o.screenshot({path:OUT+`/etude-${w}-carte${i+1}.png`});
  await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:OUT+`/etude-${w}-haut.png`});
  await p.click('#bCmp');await p.waitForTimeout(300);
  const t=await p.evaluate(()=>{const x=document.querySelector('#cmp .cmp');return {cols:document.querySelectorAll('#cmp th img').length,lignes:document.querySelectorAll('#cmp tr').length,deb:x.scrollWidth-x.clientWidth,page:document.documentElement.scrollWidth-innerWidth,prem:document.querySelector('#cmp th.reco')?document.querySelector('#cmp th.reco').cellIndex:-1};});
  console.log('tel',w,'comparatif',JSON.stringify(t));if(t.cols!==3||t.deb>0||t.page>0)err.push(w+' : comparatif '+JSON.stringify(t));
  await (await p.$('#cmp')).screenshot({path:OUT+`/etude-${w}-comparatif.png`});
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
  // 2 offres : début en 2027, la Flexia (sans grille 2027) n'est pas montrée
  if(z.offres!==2||z.deb>0)err.push('page '+h+' '+JSON.stringify(z));
  if(n&&o.viewport.width>900&&h.startsWith('2026-12-17T01'))await p.screenshot({path:OUT+'/etude-nuit.png',fullPage:true});
  await c.close();}
 // PC : la zone d'écriture du chat visible dès l'arrivée, sans défiler, et en défilant (pilote, 17/12/2026)
 for(const h of [800,900,1080,1200]){const c=await ctx({viewport:{width:1400,height:h}}),p=await c.newPage();await p.clock.install({time:new Date('2026-12-16T10:00:00Z')});await p.goto(U);await p.waitForSelector('.offre');await p.clock.runFor(2500);
  const vu=async()=>{await p.waitForTimeout(150);return p.evaluate(()=>{const f=document.getElementById('pvForm').getBoundingClientRect(),a=document.querySelector('aside').getBoundingClientRect(),i=document.getElementById('pvMsg').getBoundingClientRect(),e=document.getElementById('pvEnv').getBoundingClientRect();return {haut:Math.round(f.top),bas:Math.round(f.bottom),chat:Math.round(a.top),fil:Math.round(document.getElementById('pvDefil').getBoundingClientRect().height),ok:f.top>=0&&f.bottom<=innerHeight&&i.width>100&&e.width>20&&e.bottom<=innerHeight};});};
  const r=[];r.push(await vu());if(h===900)await p.screenshot({path:OUT+'/etude-pc-chat-900.png'});
  await p.evaluate(()=>scrollTo(0,300));r.push(await vu());await p.evaluate(()=>scrollTo(0,document.body.scrollHeight));r.push(await vu());await p.evaluate(()=>scrollTo(0,0));r.push(await vu());
  console.log('chat PC',h,JSON.stringify(r));r.forEach((z,k)=>{if(!z.ok||z.fil<150)err.push('chat PC '+h+' pas visible ('+['arrivée','défilé','bas','retour'][k]+') '+JSON.stringify(z));});
  await c.close();}
 // vue équipe (lien « Voir son devis » de l'alerte, ?t=eq_…) : lecture seule, aucun événement, aucun chat, jeton lu une fois (pilote, 17/12/2026)
 for(const [nom,o] of [['pc',{viewport:{width:1366,height:900}}],['tel',{...devices['iPhone 13']}]]){
  const c=await ctx(o),p=await c.newPage();const v0=vu,l0=lectT;chatReq=0;choix=null;await p.clock.install({time:new Date('2026-12-17T10:00:00Z')});
  await p.goto('http://localhost:8765/etude/?t='+TOK);await p.waitForSelector('.offre');await p.clock.runFor(5000);
  const z=await p.evaluate(()=>({url:location.search,bandeau:!document.getElementById('bandeauVeq').hidden&&document.getElementById('bandeauVeq').getBoundingClientRect().height>0,
   chat:getComputedStyle(document.querySelector('aside')).display,vers:getComputedStyle(document.getElementById('bVers')).display,titre:document.title,
   choisir:[...document.querySelectorAll('.btn.choisir')].every(b=>b.getAttribute('aria-disabled')==='true'),voyant:document.getElementById('voyant').hidden?'':document.getElementById('voyantT').textContent,large:document.documentElement.scrollWidth<=innerWidth}));
  await p.screenshot({path:OUT+'/vue-equipe-'+nom+'.png'});
  await p.click('.btn.choisir',{force:true});await p.waitForTimeout(500);await p.clock.runFor(3000);
  const apres={url:p.url(),choix,vu:vu-v0,chat:chatReq,lect:lectT-l0};
  console.log('vue equipe',nom,JSON.stringify(z),JSON.stringify(apres));
  if(z.url!=='?t=lu'||!z.bandeau||z.chat!=='none'||z.vers!=='none'||!z.titre.startsWith('Équipe')||!z.choisir||!z.large||z.voyant!=='Client pas encore venu sur la page')err.push('vue équipe '+nom+' '+JSON.stringify(z));
  if(!/\/etude\/\?t=lu$/.test(apres.url)||apres.choix||apres.vu||apres.chat||apres.lect!==1)err.push('vue équipe '+nom+' envois '+JSON.stringify(apres));
  await p.reload();await p.waitForSelector('#fin:not([hidden])');const r=await p.evaluate(()=>[document.getElementById('finT').textContent,document.getElementById('finP').textContent,document.getElementById('finWa').getClientRects().length?'visible':'none']);
  console.log('vue equipe rechargement',nom,JSON.stringify(r),lectT-l0);if(r[0]!=='Lien déjà utilisé'||!/Rouvrez-le depuis l'alerte du CRM/.test(r[1])||r[2]!=='none'||lectT-l0!==1)err.push('vue équipe rechargement '+nom+' '+r);
  await c.close();}
 // vue équipe avec chat (pilote, 17/12/2026, Fabrice : « une vue où je peux interagir ») : jeton ce_…, le fil, écrire au client
 // comme Antony ; ni accueil, ni réponses proposées, ni présence, ni « vu », ni « choisir » ; ouvert même la nuit
 for(const [nom,o,h] of [['pc',{viewport:{width:1366,height:900}},'2026-12-17T10:00:00Z'],['tel',{...devices['iPhone 13']},'2026-12-17T10:00:00Z'],['pc-nuit',{viewport:{width:1366,height:900}},'2026-12-17T01:00:00Z']]){
  const c=await ctx(o),p=await c.newPage();const v0=vu;choix=null;eqPost=[];eqGet=0;msgs=[{sens:'client',auteur:'Vous',texte:'Une question sur le dentaire',heure:'2026-12-17T09:58:00Z'}];
  await p.clock.install({time:new Date(h)});await p.goto('http://localhost:8765/etude/?t='+TCHAT);await p.waitForSelector('.offre');await p.clock.runFor(5000);
  if(nom==='tel'){if(!await p.locator('#bVers').isVisible())err.push('équipe chat tel : pas de bouton');else{await p.click('#bVers');await p.clock.runFor(500);}}
  const z=await p.evaluate(()=>({url:location.search,bandeau:document.getElementById('bandeauVeq').textContent,chat:getComputedStyle(document.querySelector('aside')).display,
   bulles:document.querySelectorAll('#pvMsgs .m').length,client:[...document.querySelectorAll('#pvMsgs .ln:not(.moi) .m')].map(x=>x.textContent),wap:[...document.querySelectorAll('#pvMsgs .ln.moi time')].some(t=>/WhatsApp/.test(t.textContent))&&document.querySelector('#pvMsgs .ln.moi .m').textContent==='Bonjour, voici votre devis',sugg:document.querySelectorAll('#pvSugg button').length,
   ecrit:document.querySelectorAll('#pvMsgs .ecrit').length,voyant:document.getElementById('voyant').hidden?'':document.getElementById('voyantT').textContent,vert:document.getElementById('voyant').classList.contains('present'),saisie:!document.getElementById('pvMsg').disabled,wa:document.getElementById('pvWa').getClientRects().length,large:document.documentElement.scrollWidth<=innerWidth}));
  await p.screenshot({path:OUT+'/vue-equipe-chat-'+nom+'.png'});
  await p.fill('#pvMsg','Bonjour, je regarde votre question');await p.press('#pvMsg','Enter');await p.clock.runFor(5000);
  const moi=await p.evaluate(()=>[...document.querySelectorAll('#pvMsgs .ln.moi .m')].map(x=>x.textContent));
  if(nom!=='tel'){await p.click('.btn.choisir',{force:true});await p.clock.runFor(2000);}
  const ap={vu:vu-v0,choix,get:eqGet,post:eqPost};console.log('vue equipe chat',nom,JSON.stringify(z),JSON.stringify(moi),JSON.stringify(ap));
  if(z.url!=='?t=lu'||!/vous écrivez au client comme Antony/.test(z.bandeau)||z.chat==='none'||z.bulles!==2||z.client[0]!=='Une question sur le dentaire'||!z.wap||z.sugg||z.ecrit||!z.saisie||z.wa||!z.large||z.voyant!=='Client en ligne depuis 10 h 55'||!z.vert)err.push('vue équipe chat '+nom+' '+JSON.stringify(z));
  if(!moi.includes('Bonjour, je regarde votre question'))err.push('vue équipe chat '+nom+' message pas à droite '+JSON.stringify(moi));
  if(ap.vu||ap.choix||!ap.get||ap.post.length!==1||ap.post[0].texte!=='Bonjour, je regarde votre question'||ap.post.some(j=>j.etat))err.push('vue équipe chat '+nom+' envois '+JSON.stringify(ap));
  await c.close();}
 msgs=[];
 for(const [q,lit,att] of [['?t='+TEXP,1,/^Lien expiré/],['?t=eq_court',0,/^Lien expiré/],['?t='+TOK+'&e='+E,0,/^Lien expiré/],['?t=',0,/^Lien expiré/],['?t=lu',0,/^Lien déjà utilisé/],['?t='+TPREP,1,/^Devis en préparation/],['?t='+TPANNE,1,/^Devis indisponible/]]){const c=await ctx({viewport:{width:390,height:800}}),p=await c.newPage();const l0=lectT,v0=vu;
  await p.goto('http://localhost:8765/etude/'+q);await p.waitForSelector('#fin:not([hidden])');const t=await p.evaluate(()=>document.getElementById('finT').textContent+' / '+document.getElementById('finP').textContent);
  console.log('vue equipe refus',q.slice(0,12),t,lectT-l0);if(!att.test(t)||lectT-l0!==lit||vu!==v0)err.push('vue équipe refus '+q.slice(0,14)+' : '+t);
  if(q.startsWith('?t='+TEXP))await p.screenshot({path:OUT+'/vue-equipe-expire.png'});
  await c.close();}
 // accueil en plusieurs messages (CRM) : affichés un par un, puis les réponses rapides
 {const sauve=ETUDE.accueil,rr=ETUDE.reponsesRapides,m0=msgs.splice(0);ETUDE.accueil=["Camille, voici votre comparatif.","Je l'ai préparé avec les besoins que vous avez exprimés : *dentaire très fort*.","Pour voir d'autres offres, faites varier les étoiles.","Est-ce que c'est clair pour vous ?"];ETUDE.reponsesRapides=["Oui","J'ai une question"];
  const c=await ctx({viewport:{width:1366,height:900}}),p=await c.newPage();await p.clock.install({time:new Date('2026-12-16T10:00:00Z')});await p.goto(U);await p.waitForSelector('.offre');
  const n=[];for(const t of [2100,2500,2500,2500]){await p.clock.runFor(t);n.push(await p.evaluate(()=>document.querySelectorAll('#pvMsgs .m').length));}
  const z=await p.evaluate(()=>({em:document.querySelector('#pvMsgs em')&&document.querySelector('#pvMsgs em').textContent,rr:document.getElementById('pvSugg').innerText.replace(/\n/g,' / '),ecrit:!!document.querySelector('#pvMsgs .ecrit')}));
  console.log('accueil multiple',n.join(','),JSON.stringify(z));if(n.join(',')!=='1,2,3,4'||z.em!=='dentaire très fort'||z.ecrit||z.rr!=="Oui / J'ai une question")err.push('accueil multiple '+n+' '+JSON.stringify(z));
  await c.close();ETUDE.accueil=sauve;ETUDE.reponsesRapides=rr;msgs.push(...m0);}
 // réponses rapides : null = « Oui / Non », [] = aucun bouton
 for(const [v,att] of [[null,'Oui / Non'],[[],'']]){const sauve=ETUDE.reponsesRapides,m0=msgs.splice(0);ETUDE.reponsesRapides=v;
  const c=await ctx({viewport:{width:1366,height:900}}),p=await c.newPage();await p.clock.install({time:new Date('2026-12-16T10:00:00Z')});await p.goto(U);await p.waitForSelector('.offre');await p.clock.runFor(2500);
  const rr=await p.evaluate(()=>document.getElementById('pvSugg').innerText.replace(/\n/g,' / '));console.log('reponsesRapides',JSON.stringify(v),'->',JSON.stringify(rr));if(rr!==att)err.push('reponsesRapides '+JSON.stringify(v)+' : '+rr);
  await c.close();ETUDE.reponsesRapides=sauve;msgs.push(...m0);}
 console.log('ERREURS:',err.length?err.join(' ; '):'aucune');await b.close();srv.close();})();
