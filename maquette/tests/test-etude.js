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
// mode équipe (contrat figé du 16/12/2026) : jeton inventé, état d'envoi et fil réglables
const Q='q1.1a.2b.3c.'+'Z'.repeat(43);
const EQ={etat:{present:true,canal:'page',ligne:null,possible:true,raison:null,nuit:false},msgs:[],posts:[],code:200,lecture:200,interdits:[],aDire:null};
(async()=>{const b=await chromium.launch();const err=[];let vu=0,choix=null,msgs=[];
 async function ctx(opts,mode){const c=await b.newContext(opts);
  await c.route('https://fonts.googleapis.com/**',r=>r.fulfill({status:200,contentType:'text/css',body:''}));
  await c.route('https://fabcoh.github.io/santeo-tarifs/**',r=>{const f=path.join(TAR,new URL(r.request().url()).pathname.replace('/santeo-tarifs/',''));
   fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:404});});
  c.on('request',q=>{if(!q.url().startsWith('http://localhost:8765/')&&q.url().includes(Q))EQ.interdits.push('jeton dans une adresse : '+q.url().slice(0,60));});
  await c.route('https://capisante.fr/etude.php**',async r=>{const q=r.request();
   if(q.method()==='POST'){const j=JSON.parse(q.postData()||'{}');
    if(j.q){if(j.etape!=='equipe'){EQ.interdits.push('etude.php '+j.etape+' avec q');return r.fulfill({status:403});}
     if(EQ.lecture!==200)return r.fulfill({status:EQ.lecture,contentType:'application/json',body:'{"ok":false,"erreur":"lien équipe expiré"}'});
     const x={...ETUDE,equipe:true,membre:'Fabrice',accueil:[],reponsesRapides:[],ct:null,expireLe:'2026-12-16T12:00:00Z',envoi:EQ.etat};delete x.e;
     return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(x)});}
    if(j.etape==='vu'){vu++;return r.fulfill({status:204});}
    if(j.etape==='choisir'){choix=j;return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,url:'https://capisante.fr/interet.php?t=essai'})});}}
   if(mode==='404')return r.fulfill({status:404,contentType:'application/json',body:'{"ok":false,"erreur":"expiree"}'});
   r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(ETUDE)});});
  await c.route('https://capisante.fr/chat.php**',r=>{const q=r.request();if(q.method()==='POST'){const j=JSON.parse(q.postData()||'{}');
   if(j.q){if(j.q!==Q)EQ.interdits.push('chat.php jeton faux');
    if(j.lire){if(EQ.lecture!==200)return r.fulfill({status:EQ.lecture,contentType:'application/json',body:'{"ok":false,"erreur":"lien équipe expiré"}'});
     const o={ok:true,messages:EQ.msgs};if(EQ.etat)o.envoi=EQ.etat;return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(o)});}
    if(typeof j.texte==='string'){EQ.posts.push(j);if(EQ.code!==200){if(EQ.code===409)EQ.etat={...EQ.etat,possible:false,raison:EQ.aDire};
      return r.fulfill({status:EQ.code,contentType:'application/json',body:JSON.stringify({ok:false,erreur:EQ.aDire})});}
     EQ.msgs.unshift({sens:'nous',auteur:'Antony',texte:j.texte,heure:new Date().toISOString()});return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,id:1,canal:EQ.etat.present?'page':'whatsapp'})});}
    EQ.interdits.push('chat.php autre envoi avec q : '+Object.keys(j));return r.fulfill({status:403});}
   if(j.etat&&EQ.actif)EQ.interdits.push('présence envoyée en mode équipe');if(j.texte)msgs.unshift({sens:'client',auteur:'Vous',texte:j.texte,heure:new Date().toISOString()});return r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'});}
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
 // réponses rapides : null = « Oui / Non », [] = aucun bouton
 for(const [v,att] of [[null,'Oui / Non'],[[],'']]){const sauve=ETUDE.reponsesRapides,m0=msgs.splice(0);ETUDE.reponsesRapides=v;
  const c=await ctx({viewport:{width:1366,height:900}}),p=await c.newPage();await p.clock.install({time:new Date('2026-12-16T10:00:00Z')});await p.goto(U);await p.waitForSelector('.offre');await p.clock.runFor(2500);
  const rr=await p.evaluate(()=>document.getElementById('pvSugg').innerText.replace(/\n/g,' / '));console.log('reponsesRapides',JSON.stringify(v),'->',JSON.stringify(rr));if(rr!==att)err.push('reponsesRapides '+JSON.stringify(v)+' : '+rr);
  await c.close();ETUDE.reponsesRapides=sauve;msgs.push(...m0);}
 // ---------- mode équipe ----------
 {const UQ='http://localhost:8765/etude/?q='+Q,att=async(p,ms)=>{await p.clock.runFor(ms);await p.waitForTimeout(150);};
  const envoiTxt=p=>p.evaluate(()=>{const z=document.getElementById('pvEnvoi');return z.hidden?'(caché)':z.textContent;});
  for(const [nom,o] of [['pc',{viewport:{width:1366,height:900},deviceScaleFactor:1}],['390',{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}]]){
   EQ.actif=true;EQ.etat={present:true,canal:'page',ligne:null,possible:true,raison:null,nuit:false};EQ.code=200;EQ.lecture=200;EQ.posts=[];const vu0=vu;
   EQ.msgs=[{sens:'nous',auteur:'Antony',texte:'Je vous écoute.',heure:'2026-12-16T09:58:00Z'},{sens:'client',auteur:'Camille',texte:'Bonjour, une question sur le dentaire.',heure:'2026-12-16T09:57:00Z'}];
   const c=await ctx(o),p=await c.newPage();p.on('pageerror',x=>err.push('équipe '+nom+': '+x.message));
   await p.clock.install({time:new Date('2026-12-16T10:00:00Z')});await p.goto(UQ);await p.waitForSelector('.offre');await att(p,4500);
   const z=await p.evaluate(()=>({adr:location.search,bandeau:document.getElementById('bandeauEq').hidden?'':document.getElementById('bandeauEq').textContent,
    choisir:[...document.querySelectorAll('.choisir')].map(x=>x.disabled).join(','),rr:document.getElementById('pvSugg').innerText,ecrit:!!document.querySelector('#pvMsgs .ecrit'),
    bulles:[...document.querySelectorAll('#pvMsgs .m')].map(m=>(m.classList.contains('moi')?'D:':'G:')+m.firstChild.textContent.slice(0,12)).join(' | '),wa:document.getElementById('pvWa').hidden,deb:document.documentElement.scrollWidth-innerWidth}));
   z.envoi=await envoiTxt(p);console.log('équipe',nom,JSON.stringify(z));
   if(z.adr!=='')err.push('équipe '+nom+' : q resté dans l\'adresse '+z.adr);
   if(z.bandeau!=="Vue équipe — vos messages partent au nom d'Antony · ouvert par Fabrice")err.push('équipe '+nom+' : bandeau '+z.bandeau);
   if(z.choisir!=='true,true,true')err.push('équipe '+nom+' : Choisir pas grisé '+z.choisir);
   if(z.rr||z.ecrit||!z.wa)err.push('équipe '+nom+' : boutons rapides, « écrit » ou lien WhatsApp');
   if(z.bulles!=='G:Bonjour, une | D:Je vous écou')err.push('équipe '+nom+' : côtés des bulles '+z.bulles);
   if(z.envoi!=='Le client est sur sa page : il verra votre message ici.')err.push('équipe '+nom+' : envoi '+z.envoi);
   if(z.deb>0)err.push('équipe '+nom+' : défilement de côté');
   await p.screenshot({path:OUT+`/equipe-${nom}-haut.png`});
   if(nom==='390'){const t=await p.evaluate(()=>document.getElementById('bVers').textContent);if(t!=='💬 Fil de la conversation')err.push('équipe 390 : bouton '+t);await p.click('#bVers');await p.waitForTimeout(300);}
   // le client quitte sa page : WhatsApp 86 34
   EQ.etat={present:false,canal:'whatsapp',ligne:'8634',possible:true,raison:null,nuit:false};await att(p,4200);
   let t=await envoiTxt(p);if(t!=='Le client n\'est plus sur sa page : ce message partira par WhatsApp (86 34).')err.push('équipe '+nom+' : whatsapp '+t);
   // ligne inconnue
   EQ.etat={...EQ.etat,ligne:null};await att(p,4200);t=await envoiTxt(p);if(t!=='Le client n\'est plus sur sa page : ce message partira par WhatsApp.')err.push('équipe '+nom+' : sans ligne '+t);
   // envoi d'un message
   await p.fill('#pvMsg','Bonjour Camille, je regarde votre dossier.');await p.click('#pvEnv');await att(p,1500);
   const m=await p.evaluate(()=>[...document.querySelectorAll('#pvMsgs .m.moi')].map(x=>x.firstChild.textContent).pop());
   if(EQ.posts.length!==1||EQ.posts[0].q!==Q||m!=='Bonjour Camille, je regarde votre dossier.')err.push('équipe '+nom+' : envoi '+JSON.stringify(EQ.posts.map(x=>x.texte))+' '+m);
   if(nom==='390')await p.screenshot({path:OUT+'/equipe-390-chat.png'});
   // envoi impossible : bouton grisé
   EQ.etat={present:false,canal:'whatsapp',ligne:'8634',possible:false,raison:'fenêtre de 24 h fermée',nuit:false};await att(p,4200);
   t=await envoiTxt(p);let g=await p.evaluate(()=>document.getElementById('pvEnv').disabled);
   if(t!=='Envoi impossible : fenêtre de 24 h fermée'||!g)err.push('équipe '+nom+' : impossible '+t+' '+g);
   if(nom==='390')await p.screenshot({path:OUT+'/equipe-390-impossible.png'});
   // état absent
   EQ.etat=null;await att(p,4200);t=await envoiTxt(p);if(!/^Envoi impossible : état inconnu/.test(t))err.push('équipe '+nom+' : sans état '+t);
   // 409 au moment de l'envoi : rien ne part, texte gardé, raison affichée
   EQ.etat={present:true,canal:'page',ligne:null,possible:true,raison:null,nuit:false};await att(p,4200);
   EQ.code=409;EQ.aDire='ligne coupée';await p.fill('#pvMsg','Deuxième message');await p.click('#pvEnv');await att(p,1200);
   await p.waitForFunction(()=>/^Envoi impossible/.test(document.getElementById('pvEnvoi').textContent),null,{timeout:3000}).catch(()=>{});
   const y=await p.evaluate(()=>({champ:document.getElementById('pvMsg').value,etat:document.getElementById('pvEtat').textContent,envoi:document.getElementById('pvEnvoi').textContent,n:document.querySelectorAll('#pvMsgs .m.moi').length}));
   if(y.champ!=='Deuxième message'||y.etat!=='Message non envoyé : ligne coupée'||y.envoi!=='Envoi impossible : ligne coupée'||y.n!==2)err.push('équipe '+nom+' : 409 '+JSON.stringify(y));
   // 429
   EQ.etat={present:true,canal:'page',ligne:null,possible:true,raison:null,nuit:false};EQ.code=429;EQ.aDire='trop de messages : réessayez dans quelques minutes';await att(p,4200);
   await p.click('#pvEnv');await att(p,800);t=await p.evaluate(()=>document.getElementById('pvEtat').textContent);if(t!=='Trop de messages : réessayez dans quelques minutes')err.push('équipe '+nom+' : 429 '+t);
   // lien expiré en cours de route
   EQ.code=200;EQ.lecture=401;await att(p,4200);
   const x=await p.evaluate(()=>({etat:document.getElementById('pvEtat').textContent,f:document.getElementById('pvMsg').disabled,b:document.getElementById('pvEnv').disabled}));
   if(x.etat!=='Lien équipe expiré : rouvrez-le depuis le CRM'||!x.f||!x.b)err.push('équipe '+nom+' : 401 en cours '+JSON.stringify(x));
   if(vu!==vu0)err.push('équipe '+nom+' : « vu » envoyé');
   await c.close();}
  // la nuit : chat ouvert pour l'équipe, phrase de nuit
  {EQ.lecture=200;EQ.etat={present:false,canal:'whatsapp',ligne:'8634',possible:true,raison:null,nuit:true};
   const c=await ctx({viewport:{width:1366,height:900}}),p=await c.newPage();await p.clock.install({time:new Date('2026-12-17T01:10:00Z')});await p.goto(UQ);await p.waitForSelector('.offre');await att(p,4500);
   const z=await p.evaluate(()=>({chat:document.querySelector('aside').getBoundingClientRect().width,f:document.getElementById('pvMsg').disabled,b:document.getElementById('pvEnv').disabled,role:document.getElementById('pvRole').textContent}));
   z.envoi=await envoiTxt(p);console.log('équipe nuit',JSON.stringify(z));
   if(z.chat<100||z.f||z.b||z.envoi!=='Il est plus de 23 h : le client ne voit pas le chat, ce message partira par WhatsApp.')err.push('équipe nuit '+JSON.stringify(z));
   await p.screenshot({path:OUT+'/equipe-nuit.png'});await c.close();}
  // lien expiré à l'ouverture, e et q ensemble, jeton mal formé
  {EQ.lecture=401;const c=await ctx({viewport:{width:390,height:800}}),p=await c.newPage();await p.goto(UQ);await p.waitForSelector('#fin:not([hidden])');
   let t=await p.evaluate(()=>document.getElementById('finT').textContent+' | '+document.getElementById('finP').textContent+' | wa '+document.getElementById('finWa').hidden+' | '+location.search);
   console.log('équipe 401',t);if(t!=='Lien équipe expiré | Rouvrez-le depuis le CRM. | wa true | ')err.push('équipe 401 : '+t);
   await p.screenshot({path:OUT+'/equipe-expire.png'});EQ.lecture=200;
   for(const u of ['?e='+E+'&q='+Q,'?q=q1.court','?q='+Q+'x'.repeat(80)]){await p.goto('http://localhost:8765/etude/'+u);await p.waitForSelector('#fin:not([hidden])');
    t=await p.evaluate(()=>document.getElementById('finT').textContent+' | '+location.search);console.log('équipe lien',u.slice(0,20),t);if(!/^Votre étude n'est plus disponible \| (\?e=)?[A-Za-z0-9_-]*$/.test(t))err.push('équipe lien '+u.slice(0,20)+' : '+t);}
   await c.close();}
  EQ.actif=false;
  if(EQ.interdits.length)err.push('équipe : '+[...new Set(EQ.interdits)].join(' ; '));
  console.log('équipe requêtes interdites',EQ.interdits.length);}
 console.log('ERREURS:',err.length?err.join(' ; '):'aucune');await b.close();srv.close();})();
