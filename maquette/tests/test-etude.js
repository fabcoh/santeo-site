// Essai de la page « Votre devis » (/etude/) avec un faux relais et des données inventées : node test-etude.js <site construit> <santeo-tarifs> <dossier des captures>
const {chromium,devices}=require('playwright');const fs=require('fs'),path=require('path'),http=require('http');
const [SITE,TAR,OUT]=process.argv.slice(2);
const E='A'.repeat(20)+'b'.repeat(23);
const CODES_API=require(path.join(process.argv[3],'src/moteur.js')).CODES_APICIL;let relaisApi=[],relaisApr=[];
const ETUDE={e:E,prenom:"Camille",conseiller:"Antony",foyer:{principal:1980,conjoint:1982,enfants:[2012]},cp:"75011",regime:"SAL",dateEffet:"2027-01-01",
 niveaux:{dent:4,opt:3,hospO:2,honoO:2},offres:[{cle:"o0",key:"CAPNR",fi:0,compagnie:"Avenir Mutuelle",formule:"Cap Essentiel",prix:90,reco:false},
 {cle:"o1",key:"CAPEVO",fi:0,compagnie:"Avenir Mutuelle",formule:"Cap Évolution Accès",prix:110,reco:true},
 {cle:"o2",key:"MV",fi:2,compagnie:"Mutuelle Verte",formule:"Mutuelle Verte GCI 200",prix:140,reco:false},{cle:"o3",key:"FLEXIA",fi:2,compagnie:"MCCI",formule:"Flexia Performance",prix:160,reco:false}],
 ct:"ctessai12345",accueil:"Camille, je suis à votre disposition si vous avez besoin d'informations complémentaires. Souhaitez-vous que je vous donne des précisions sur l'une de ces garanties ?",
 reponsesRapides:["Oui","Non"],expire:"",base:"https://fabcoh.github.io/santeo-tarifs/",relais:"https://capisante.fr/chat.php",photo:"",tel:"01 53 19 86 36",whatsapp:"https://wa.me/33153198636",audio:""};
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.png':'image/png','.css':'text/css'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(SITE,p);
 if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);}).listen(8765);
(async()=>{const b=await chromium.launch();const err=[];let apq=[],accCliT=null,lecWa=null,sansPres=false,attT=false,vu=0,choix=null,msgs=[],lectT=0,chatReq=0;const TOK='eq_'+'Q'.repeat(20)+'r_-'.repeat(7)+'zz',TEXP='eq_'+'X'.repeat(43);const TAP='eq_'+'A'.repeat(43),TAPK='eq_'+'B'.repeat(43),TPREP='eq_'+'P'.repeat(43),TPANNE='eq_'+'N'.repeat(43),TCHAT='eq_'+'C'.repeat(43),CE='ce_'+'k'.repeat(43);let eqPost=[],eqGet=0;
 async function ctx(opts,mode){const c=await b.newContext(opts);
  // fenêtre « Rendez-vous avec Antony » (22/12/2026) : ouverte pour une étude jamais vue dans le navigateur pendant sa période ;
  // les tests d'avant la jouent « déjà vue » (clé santeo-vu-<étude>-…), les essais du rendez-vous sont faits à part
  await c.addInitScript(()=>{try{const e=new URLSearchParams(location.search).get('e');if(e)localStorage.setItem('santeo-vu-'+e+'-essai','1');}catch(x){}});
  await c.route('https://fonts.googleapis.com/**',r=>r.fulfill({status:200,contentType:'text/css',body:''}));
  await c.route('https://fabcoh.github.io/santeo-tarifs/**',r=>{const f=path.join(TAR,new URL(r.request().url()).pathname.replace('/santeo-tarifs/',''));
   fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:404});});
  await c.route('https://capisante.fr/etude.php**',async r=>{const q=r.request();
   {const tq=new URL(q.url()).searchParams.get('t');if(tq!==null&&q.method()==='GET'){lectT++;if(tq===TEXP)return r.fulfill({status:404,contentType:'application/json',body:'{"ok":false,"erreur":"expiree"}'});
    if(tq===TPREP)return r.fulfill({status:200,contentType:'application/json',body:'{"ok":false,"erreur":"preparation"}'});if(tq===TPANNE)return r.fulfill({status:502,contentType:'application/json',body:'{"ok":false,"erreur":"indisponible"}'});
    if(tq===TAP||tq===TAPK)return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({...ETUDE,equipe:true,e:"",ct:"",accueil:"",reponsesRapides:[],apercu:tq===TAP?'ap_'+'A'.repeat(30):'ap_court',presence:{etat:'jamais',arrivee:null,depart:null}})});
    if(tq===TCHAT)return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({...ETUDE,equipe:true,e:"",ct:CE,accueil:"",reponsesRapides:[],presence:{etat:'parti',arrivee:'2026-12-17T08:20:00.000Z',depart:'2026-12-17T08:41:00.000Z'}})});
    const j={...ETUDE,equipe:true,e:"",ct:"",accueil:"",reponsesRapides:[],presence:{etat:'jamais',arrivee:null,depart:null}};return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(j)});}}
   if(q.method()==='POST'){const j=JSON.parse(q.postData()||'{}');if(j.etape==='vu'){vu++;return r.fulfill({status:204});}
    if(j.etape==='apercu'){apq.push(j);return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,url:'https://capisante.fr/interet.php?t=ap_essai'})});}
    if(j.etape==='choisir'){choix=j;return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,url:'https://capisante.fr/interet.php?t=essai'})});}}
   if(mode==='404')return r.fulfill({status:404,contentType:'application/json',body:'{"ok":false,"erreur":"expiree"}'});
   r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(ETUDE)});});
  await c.route('https://capisante.fr/chat.php**',r=>{const q=r.request();chatReq++;
   if(q.method()==='GET'&&new URL(q.url()).searchParams.get('ct')===CE)eqGet++;
   if(q.method()==='POST'){const j=JSON.parse(q.postData()||'{}');if(j.ct===CE){eqPost.push(j);if(j.texte)msgs.unshift({sens:'nous',auteur:'Antony',texte:j.texte+'.',heure:new Date().toISOString()});return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(attT?{ok:true,equipe:true,surLaPage:true,enAttente:true}:{ok:true})});}
    if(j.texte)msgs.unshift({sens:'client',auteur:'Vous',texte:j.texte,heure:new Date().toISOString()});return r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'});}
   if(new URL(q.url()).searchParams.get('ct')===CE)return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,messages:msgs,...(sansPres?{}:{presence:{etat:'present',arrivee:'2026-12-17T09:55:00.000Z',depart:null}}),...(accCliT?{accueilClient:accCliT}:{}),fil:[{sens:'nous',auteur:'Antony',texte:'Bonjour, voici votre devis',heure:'2026-12-16T09:00:00Z',canal:'whatsapp',...(lecWa?{lecture:lecWa}:{})}].concat(msgs.map(m=>({...m,canal:'page'})))})});
   r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,equipeEnLigne:true,messages:msgs})});});
  // relais APICIL et APRIL (Fabrice, 18/12/2026 : « tu dois ajouter toutes les compagnies ») : prix inventés, très chers, pour
  // qu'elles soient les seules autres compagnies plus chères que l'Avenir du cas « dentaire très fort »
  await c.route('https://capisante.fr/apicil.php**',r=>{relaisApi.push(JSON.parse(r.request().postData()||'{}'));
   r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({Formules:CODES_API.map((c,i)=>({LibelleFormule:c,TarifFormule:String(5000+i*10)}))})});});
  await c.route('https://capisante.fr/april.php**',r=>{relaisApr.push(JSON.parse(r.request().postData()||'{}'));
   r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({produits:[{produit:'SanteMix',etat:'ok',niveaux:{'1':4900,'2':4950,'3':5050,'4':5150,'5':5250,'6':5350}}],famille:false})});});
  await c.route('https://capisante.fr/interet.php**',r=>r.fulfill({status:200,contentType:'text/html',body:'<p>adhesion</p>'}));
  return c;}
 const U='http://localhost:8765/etude/?e='+E;
 for(const [nom,opts] of [['pc',{viewport:{width:1366,height:900},deviceScaleFactor:1}],['tel',{...devices['iPhone 13']}]]){
  const c=await ctx(opts),p=await c.newPage();p.on('pageerror',x=>err.push(nom+': '+x.message));
  // heure fixe de jour (le chat est fermé la nuit ; la fenêtre de rendez-vous a sa période) : l'essai ne dépend plus de l'heure où il tourne
  await p.clock.install({time:new Date('2026-12-17T10:00:00Z')});p.on('console',m=>{if(m.type()==='error')err.push(nom+' console: '+m.text());});
  await p.goto(U);await p.waitForSelector('#cmp th .pz');await p.waitForFunction(()=>!document.querySelector('.stars button:disabled'),null,{timeout:15000}).catch(()=>err.push(nom+': tarifs non calculés'));
  await p.waitForTimeout(2600);
  const info=await p.evaluate(()=>({titre:document.getElementById('titre').textContent,offres:[...document.querySelectorAll('#cmp th')].slice(1).map(t=>t.innerText.replace(/\s+/g,' ').trim()),
   cies:[...document.querySelectorAll('#cmp th img')].map(i=>i.alt),reco:!!document.querySelector('#cmp th.reco'),fil:document.getElementById('pvMsgs').innerText.slice(0,80),rr:document.getElementById('pvSugg').innerText,deb:document.documentElement.scrollWidth-innerWidth}));
  console.log(nom,JSON.stringify(info));
  // accueil léger (Fabrice, 22/12/2026) : carte « Bienvenue Camille » en bas, Comparer et Simuler ; jamais sur le bouton du chat
  {const k=await p.evaluate(()=>{const a=document.querySelector('.acl'),b=document.querySelector('.acl-bar'),v=document.getElementById('bVers');const vis=e=>!!e&&!e.hidden&&e.getClientRects().length>0;
    const r=e=>e.getBoundingClientRect(),sur=(x,y)=>vis(x)&&vis(y)&&r(x).bottom>r(y).top+1&&r(x).top<r(y).bottom;return {t:a?a.querySelector('.acl-t').textContent:'',vis:vis(a)||vis(b),btn:[...(vis(a)?a:b).querySelectorAll('[data-acl]')].map(x=>x.textContent),sur:sur(a,v)||sur(b,v)};});
   if(k.t!=='Bienvenue Camille'||!k.vis||k.btn.join()!=='Comparer,Simuler,Chercher'||k.sur)err.push(nom+' : accueil léger '+JSON.stringify(k));}
   // recherche dans le guide (pilote, 22/12/2026) : panneau, puces, 4 questions, « lunettes » sans accent ni majuscule, lecture dans le panneau
   if(nom==='pc'){await p.evaluate(()=>document.querySelector('[data-acl="chercher"]').click());await p.waitForTimeout(300);
    await p.fill('#rgQ','LUNETTES');await p.waitForTimeout(700);
    const g=await p.evaluate(()=>({open:document.getElementById('rgD').open,r:[...document.querySelectorAll('#rgC .rg-a b')].map(x=>x.textContent)}));
    await p.click('#rgC .rg-a');await p.waitForTimeout(700);const h=await p.evaluate(()=>(document.querySelector('#rgC .rg-art h1')||{}).textContent||'');
    await p.evaluate(()=>document.getElementById('rgD').close());
    if(!g.open||!/^Lunettes et lentilles/.test(g.r[0]||'')||!/^Lunettes et lentilles/.test(h))err.push('recherche du guide '+JSON.stringify([g,h]));}
  if(await p.evaluate(()=>{const v=document.getElementById('voyant');return !!v&&(!v.hidden||!document.getElementById('bandeauVeq').hidden);}))err.push(nom+' : voyant de présence visible du client');
  // 3 offres d'office (Fabrice, 18/12/2026) : l'Avenir Mutuelle la moins chère d'abord, et toujours une autre compagnie plus chère ;
  // 2027, c'est 2027 (17/12/2026) : la Flexia (pas de grille 2027) n'est pas montrée
  {const px=await p.evaluate(()=>[...document.querySelectorAll('#cmp th .pz')].map(x=>parseFloat(x.textContent.replace(/\s/g,'').replace(',','.'))));
   // dentaire très fort : seules APICIL et APRIL (prix inventés, très chers) sont plus chères que l'Avenir la moins chère
   const iA=info.cies.findIndex(c=>/Avenir/.test(c)),autre=info.cies.some((c,i)=>/APICIL|APRIL/.test(c)&&px[i]>px[iA]);
   const ra=relaisApi[relaisApi.length-1]||{},rp=relaisApr[relaisApr.length-1]||{};
   if(ra.dateEffetContrat!=='2027-01-01'||ra.codePostalAssure!=='75011'||JSON.stringify((ra.beneficiaires||[]).map(b=>b.role+b.dateNaissance))!=='["ASSUR1980-01-01","CONJT1982-01-01","ENFNT2012-01-01"]'
    ||JSON.stringify(rp.produits)!=='["SanteMix"]'||rp.effet!=='2027-01-01'||rp.regime!=='SS')err.push(nom+' : demandes aux relais '+JSON.stringify([ra,rp]));
   // à l'ouverture, aucune étoile touchée : les offres de l'étude, dans son ordre (Fabrice, 21/12/2026 : « 1. Cap Essentiel 2. Cap
   // Évolution Accès 3. l'offre qui correspond à son vrai besoin autres compagnie »), la recommandée = celle de l'étude
   const sous=await p.evaluate(()=>document.getElementById('sousOff').textContent),rc=await p.evaluate(()=>(document.querySelector('#cmp th.reco .fn')||{}).textContent||'');
   if(info.offres.length!==3||!/^Cap Essentiel/.test(info.offres[0])||!/^Cap Évolution Accès/.test(info.offres[1])||!/GCI 200/.test(info.offres[2])||!/Accès/.test(rc)
    ||info.offres.some(o=>/Flexia/.test(o))||sous!=="Trois offres choisies pour vos besoins ; celle que nous vous recommandons est en vert.")
    err.push(nom+' : offres de l\'étude '+JSON.stringify(info.offres)+' reco '+rc+' / '+sous);
   void iA;void autre;}
  await p.screenshot({path:OUT+'/etude-'+nom+'.png',fullPage:nom==='pc'});
  if(nom==='tel'){await p.screenshot({path:OUT+'/etude-tel-haut.png'});}
  // étoiles : dentaire 1 -> formule change ?
  const avantT=await p.evaluate(()=>document.querySelector('#cmp table').innerText);
  await p.click('.stars button[data-p="dent"][data-n="2"]');await p.waitForTimeout(200);
  // classement recalculé toutes compagnies, garanties qui suivent la formule, valeurs sans abréviation
  const apres=await p.evaluate(()=>({t:document.querySelector('#cmp table').innerText,
   prix:[...document.querySelectorAll('#cmp th .pz')].map(x=>parseFloat(x.textContent.replace(/\s/g,'').replace(',','.'))),txt:document.getElementById('page').innerText}));
  await p.evaluate(()=>document.querySelector('.besoins').scrollIntoView());await p.screenshot({path:OUT+'/etude-'+nom+'-etoile.png'});
  if(JSON.stringify(apres.t)===JSON.stringify(avantT))err.push(nom+' : rien ne change avec les étoiles');
  if(apres.prix.some((x,i)=>i&&x<apres.prix[i-1]))err.push(nom+' : offres pas classées par prix '+apres.prix);
  if(/n\.c\.|€\/[js]\b|€\/an|né\(e\)|% BR/.test(apres.txt))err.push(nom+' : abréviation restée');
  console.log(nom,'apres etoile',await p.evaluate(()=>[...document.querySelectorAll('#cmp th')].slice(1).map(t=>t.innerText.replace(/\s+/g,' ').trim()).join(' / ')));
  {const cies=await p.evaluate(()=>[...document.querySelectorAll('#cmp th img')].map(i=>i.alt));
   if(apres.prix.length!==3||!/Avenir/.test(cies[0])||!cies.some((c,i)=>!/Avenir/.test(c)&&apres.prix[i]>apres.prix[0]))err.push(nom+' : 3 offres après une étoile '+apres.prix+' '+cies);}
  // étoiles remises au départ : retour aux offres de l'étude ; puis de nouveau l'étoile changée pour la suite des vérifications
  {await p.click('.stars button[data-p="dent"][data-n="4"]');await p.waitForTimeout(200);
   const r=await p.evaluate(()=>({o:[...document.querySelectorAll('#cmp th')].slice(1).map(t=>t.innerText.replace(/\s+/g,' ').trim()),s:document.getElementById('sousOff').textContent}));
   if(r.o.length!==3||!/^Cap Essentiel/.test(r.o[0])||!/^Cap Évolution Accès/.test(r.o[1])||!/^Trois offres choisies/.test(r.s))err.push(nom+' : retour au départ '+JSON.stringify(r));
   await p.click('.stars button[data-p="dent"][data-n="2"]');await p.waitForTimeout(200);
   const s2=await p.evaluate(()=>document.getElementById('sousOff').textContent);
   if(!/^(Deux|Trois) offres pour vos besoins, de la moins chère à la plus chère|^L'offre la moins chère/.test(s2))err.push(nom+' : sous-titre après une étoile '+s2);}
  // comparatif (Fabrice, 18/12/2026) : le tableau seul, colonnes du moins cher au plus cher, texte foncé, « + » qui déplie le détail,
  // vignette du tableau de garanties qui s'ouvre dans une fenêtre (Agrandir, sans quitter la page), sans cases à cocher (18/12/2026)
  {const k=await p.evaluate(()=>{const px=[...document.querySelectorAll('#cmp th .pz')].map(x=>parseFloat(x.textContent.replace(/\s/g,'').replace(',','.')));
    const td=document.querySelector('#cmp td');return {cartes:document.getElementById('off').hidden,px,col:getComputedStyle(td).color,plus:document.querySelectorAll('#cmp .poste').length,
     vign:document.querySelectorAll('#cmp .tgv').length,cases:document.querySelectorAll('#cmp input,#bCmp:not([hidden]),.liste').length,
     avt:[...document.querySelectorAll('#cmp tr.avant td')].slice(1).map(td=>td.innerText.replace(/\n/g,' / ')),cies:[...document.querySelectorAll('#cmp th img')].map(i=>i.alt),
     keys:[...document.querySelectorAll('#cmp .chx.choisir')].map(b=>b.dataset.choix.split('|')[0]),choisir:document.querySelectorAll('#cmp .chx.choisir').length,deb:document.documentElement.scrollWidth-innerWidth};});
   console.log(nom,'comparatif',JSON.stringify(k));
   if(!k.cartes)err.push(nom+' : cartes encore affichées sous le comparatif');
   if(k.px.some((x,i)=>i&&x<k.px[i-1]))err.push(nom+' : colonnes pas du moins cher au plus cher '+k.px);
   if(k.col!=='rgb(15, 36, 48)')err.push(nom+' : texte du comparatif pas foncé '+k.col);
   if(k.plus<4||k.vign<1||k.cases||k.choisir!==k.px.length||k.px.length!==3||k.deb>0)err.push(nom+' : comparatif '+JSON.stringify(k));
   // avantages (Fabrice, 18/12/2026) : seulement sous les Avenir Mutuelle ; « Garantie immédiate » sauf Talis
   k.cies.forEach((c,i)=>{const t=k.avt[i]||'',av=/Avenir/.test(c);
    if(av!==/Pas de frais de dossier/.test(t)||av!==/Accès prioritaire au conseiller WhatsApp/.test(t)||(!av&&t))err.push(nom+' : avantages colonne '+i+' '+c+' '+t);
    if(av&&(k.keys[i]!=='TALIS')!==/Garantie immédiate/.test(t))err.push(nom+' : garantie immédiate '+k.keys[i]+' '+t);});
   {const d=await p.evaluate(()=>({ipid:[...document.querySelectorAll('#cmp .ipid')].map(a=>a.textContent+' '+a.getAttribute('href').split('/').pop()),
     larg:Math.max(...[...document.querySelectorAll('#cmp .tgv')].map(v=>Math.round(v.getBoundingClientRect().width)))}));
    console.log(nom,'ipid',JSON.stringify(d));if(d.ipid.length!==3||d.ipid.some(x=>!/^IPID .*ipid.*\.pdf$/.test(x))||d.larg>(nom==='tel'?60:94))err.push(nom+' : IPID ou vignettes '+JSON.stringify(d));}
   if(!/^(CAPEVO|CAPNR|LPSH|TALIS)$/.test(k.keys[0]))err.push(nom+' : la première offre n\'est pas une Avenir Mutuelle '+k.keys);
   // « Adhérer » partout ; Avenir Mutuelle : alterne avec « 1 mois offert ! » (21/12/2026), les autres compagnies : « Adhérer » seul
   {const a=await p.evaluate(()=>[...document.querySelectorAll('#cmp .chx.choisir')].map(b=>{const k=b.getAttribute('data-choix').split('|')[0];return {k,t:b.textContent.replace(/\u00a0/g,' '),av:!!b.querySelector('.adh'),lab:b.getAttribute('aria-label')||''};}));
    console.log(nom,'boutons',JSON.stringify(a));
    const av=k=>['CAPEVO','CAPNR'].includes(k);
    if(!a.length||!a.every(x=>av(x.k)?(x.av&&x.t==='Adhérer1 mois offert !'&&x.lab==='Adhérer, 1 mois offert'):(!x.av&&x.t==='Adhérer'&&!x.lab)))err.push(nom+' : boutons « Adhérer » / 1 mois offert '+JSON.stringify(a));
    // version A (Fabrice, 21/12/2026) : temps 1, même bleu pour tous ; temps 2, Cap NR / Cap Évolution sur fond blanc
    {const f=await p.evaluate(()=>{const an=document.getAnimations().filter(x=>/^adh/.test(x.animationName||''));if(!an.length)return null;
      const lire=ms=>{an.forEach(x=>{x.pause();x.currentTime=ms;});return [...document.querySelectorAll('#cmp .chx.choisir')].map(b=>getComputedStyle(b).backgroundColor);};
      const r={t1:lire(500),t2:lire(2800)};an.forEach(x=>x.play());return r;});
     console.log(nom,'fonds',JSON.stringify(f));
     if(f&&(new Set(f.t1).size!==1||!a.every((x,i)=>(f.t2[i]==='rgb(255, 255, 255)')===av(x.k))))err.push(nom+' : fonds des boutons '+JSON.stringify(f));}
    // simulateur de remboursement v2 (Fabrice, 21/12/2026 : « il faut qu'il fasse la totalité ») : icône dans la case vide,
    // fenêtre sur la page, tous les soins (par rubrique), une carte par offre ; chaque carte : calcul complet (prix = Sécu +
    // mutuelle + reste) ou « voir le tableau de garanties », jamais un chiffre sur une garantie illisible ; libellés sur une ligne
    // « Simuler » : comme un survol de souris toutes les 3 secondes (Fabrice, 22/12/2026)
    {const an=await p.evaluate(()=>{const c=getComputedStyle(document.getElementById('simuB'));return c.animationName+' '+c.animationDuration+' '+c.animationIterationCount;});
     if(an!=='simuSurvol 3s infinite')err.push(nom+' : animation du bouton Simuler '+an);}
    {const sx=await p.evaluate(async()=>{const b=document.querySelector('#cmp th #simuB');if(!b)return {icone:false};b.click();await new Promise(r=>setTimeout(r,200));
      const d=document.getElementById('simuD'),sel=document.getElementById('simuA'),o=[...sel.options].map(x=>x.textContent),res=[];
      for(let i=0;i<o.length;i++){sel.value=String(i);sel.dispatchEvent(new Event('change'));await new Promise(r=>setTimeout(r,30));
       res.push({nom:o[i],prix:document.getElementById('simuP').value,cartes:[...document.querySelectorAll('#simuR .sc')].map(c=>({g:(c.querySelector('.sc-h small')||{}).textContent||'',
        v:[...c.querySelectorAll('dd')].map(x=>x.textContent),r:(c.querySelector('.sc-r b')||{}).textContent||'',voir:/voir le tableau de garanties/.test(c.textContent),
        l2:[...c.querySelectorAll('dt,.sc-r span')].some(x=>x.getBoundingClientRect().height>28),hors:c.getBoundingClientRect().right>d.getBoundingClientRect().right+1}))});}
      const rc=d.getBoundingClientRect(),pied=d.querySelector('.simu-f').textContent,groupes=[...sel.querySelectorAll('optgroup')].map(x=>x.label);
      d.querySelector('.simu-x').click();await new Promise(r=>setTimeout(r,100));
      return {icone:true,ouvert:rc.width>0,dedans:rc.left>=0&&rc.right<=innerWidth+1,o,groupes,res,pied,ferme:!d.open,large:document.documentElement.scrollWidth<=innerWidth};});
     const e2=x=>(Math.round(x*100)/100).toFixed(2).replace('.',',')+' €',nb=t=>parseFloat(String(t).replace(/\u00a0|\u202f| /g,'').replace(',','.')),sp=t=>String(t).replace(/\u00a0|\u202f/g,' ');
     const att=[],R=n=>(sx.res||[]).find(r=>r.nom===n);
     (sx.res||[]).forEach(r=>{if(r.cartes.length!==3)att.push(r.nom+' : '+r.cartes.length+' cartes');
      r.cartes.forEach((c,j)=>{if(c.l2||c.hors)att.push(r.nom+'/'+j+' libellé sur deux lignes ou carte hors fenêtre');
       if(c.voir){if(c.v.length||c.r)att.push(r.nom+'/'+j+' chiffre avec « voir le tableau »');
        if(/^Garantie : (\d+ %|\d+ € par jour|non couvert)$/.test(sp(c.g))||c.g==='Contrat responsable')att.push(r.nom+'/'+j+' garantie lisible mais rien de calculé : '+c.g);return;}
       if(c.v.length!==3||!c.r)return att.push(r.nom+'/'+j+' carte incomplète '+JSON.stringify(c));
       const [pr,se,mu]=c.v.map(nb),re=nb(c.r);if(pr!==+r.prix||Math.abs(pr-se-mu-re)>0.005||se<0||mu<0||re<0)att.push(r.nom+'/'+j+' total faux '+JSON.stringify(c));
       if(/\+|incl|BR|forfait bien/.test(c.g))att.push(r.nom+'/'+j+' chiffre sur une garantie illisible '+c.g);});});
     // calculs refaits à la main : spécialiste OPTAM (base 31,50 €, 70 %, 2 €), couronne libre (base 120 €, 60 %), chambre (forfait par nuit)
     const chk=(n,f)=>{const r=R(n);if(!r)return att.push('soin absent : '+n);if(r.cartes.every(c=>c.voir))att.push(n+' : aucune carte calculée');r.cartes.forEach((c,j)=>{if(c.voir)return;const x=nb(c.g.replace(/^Garantie : /,'')),w=f(x,+r.prix);
       if(c.v.map(sp).join('|')!==[+r.prix,w[0],w[1]].map(e2).join('|')||sp(c.r)!==e2(+r.prix-w[0]-w[1]))att.push(n+'/'+j+' '+JSON.stringify(c)+' attendu '+w.map(e2));});};
     chk('Spécialiste, secteur 2 OPTAM',(x,pr)=>[22.05-2,Math.min(Math.max(0,Math.min(pr,x/100*31.5)-22.05),pr-20.05)]);
     chk('Couronne sur une molaire (tarif libre)',(x,pr)=>[72,Math.min(Math.max(0,Math.min(pr,x/100*120)-72),pr-72)]);
     chk('Chambre particulière (par nuit)',(x,pr)=>[0,Math.min(pr,x)]);
     const fj=R('Forfait journalier (par jour)');fj&&fj.cartes.forEach((c,j)=>{if(c.g==='Contrat responsable'?(c.voir||sp(c.r)!=='0,00 €'):!c.voir)att.push('forfait journalier/'+j+' '+JSON.stringify(c));});
     console.log(nom,'simulateur',sx.o&&sx.o.length,'soins',JSON.stringify(sx.groupes),att.length?'ÉCARTS '+att.join(' ; '):'');
     if(!sx.icone||!sx.ouvert||!sx.dedans||!sx.ferme||!sx.large||sx.o.length<30||sx.groupes.length!==7||!/Seul le tableau de garanties de la compagnie fait foi/.test(sx.pied)
       ||!/Simulateur complet/.test(sx.pied)||att.length)err.push(nom+' : simulateur '+JSON.stringify({o:sx.o,groupes:sx.groupes,pied:sx.pied})+' '+att.join(' ; '));}
    if(!a.some(x=>x.av)||!a.some(x=>!x.av))err.push(nom+' : il faut au moins une Avenir et une autre compagnie '+JSON.stringify(a));}
   const av=await p.evaluate(()=>document.querySelectorAll('#cmp tr').length);await p.click('#cmp .poste[data-det="hospO"]');await p.waitForTimeout(150);
   const ap=await p.evaluate(()=>({n:document.querySelectorAll('#cmp tr').length,det:[...document.querySelectorAll('#cmp tr.det td:first-child')].map(x=>x.textContent),exp:document.querySelector('#cmp .poste[data-det="hospO"]').getAttribute('aria-expanded')}));
   if(ap.n!==av+3||ap.exp!=='true'||!/OPTAM/.test(ap.det.join()))err.push(nom+' : détail hospitalisation '+JSON.stringify(ap));
   // détail ouvert : pas de fond sur les lignes (Fabrice, 22/12/2026 : « EVITER DE METTRE UN FOND LORSQUE ON OUVRE LES DETAIL ») ; la colonne recommandée garde le sien
   {const f=await p.evaluate(()=>[...document.querySelectorAll('#cmp tr.det td:not(.reco)')].map(td=>getComputedStyle(td).backgroundColor).filter(c=>c!=='rgba(0, 0, 0, 0)'));
    if(f.length)err.push(nom+' : fond sur le détail '+f[0]);}
   await p.click('#cmp .poste[data-det="dent"]');await p.waitForTimeout(150);
   await p.evaluate(()=>document.getElementById('cmp').scrollIntoView());await p.screenshot({path:OUT+'/etude-'+nom+'-comparatif.png',fullPage:nom==='pc'});
   const u=await p.url();await p.click('#cmp .tgv');await p.waitForTimeout(500);
   const f=await p.evaluate(()=>({vis:!document.getElementById('fenTg').hidden,img:document.getElementById('fenTgI').naturalWidth,t:document.getElementById('fenTgN').textContent}));
   if(!f.vis||!f.img)err.push(nom+' : fenêtre du tableau de garanties '+JSON.stringify(f));
   await p.screenshot({path:OUT+'/etude-'+nom+'-tableau.png'});
   await p.click('#fenTgG');await p.waitForTimeout(200);const g=await p.evaluate(()=>{const b=document.querySelector('#fenTg .box').getBoundingClientRect();return [Math.round(b.width),innerWidth,document.getElementById('fenTg').classList.contains('grand')];});
   if(!g[2]||g[0]<g[1]-40)err.push(nom+' : agrandir '+g);await p.screenshot({path:OUT+'/etude-'+nom+'-tableau-grand.png'});
   await p.click('#fenTgF');await p.waitForTimeout(150);if(p.url()!==u||!(await p.evaluate(()=>document.getElementById('fenTg').hidden)))err.push(nom+' : la fenêtre a quitté la page ou ne se ferme pas');
   }
  // chat : sur téléphone, « Discuter » ouvre le plein écran
  if(nom==='tel'){await p.click('#bVers');await p.waitForTimeout(300);
   const r=await p.evaluate(()=>{const b=document.querySelector('aside').getBoundingClientRect();return [Math.round(b.width),Math.round(b.height),innerWidth,innerHeight];});
   console.log('tel plein ecran',r);if(Math.abs(r[0]-r[2])>1||Math.abs(r[1]-r[3])>1)err.push('tel : chat pas en plein écran '+r);}
  else{const z=await p.evaluate(()=>{const a=document.querySelector('aside').getBoundingClientRect();return {h:Math.round(a.height),bas:Math.round(a.bottom),ih:innerHeight};});console.log('pc hauteur chat',JSON.stringify(z));if(z.h<400||z.bas>z.ih)err.push('pc : chat trop petit ou coupé '+JSON.stringify(z));}
  // chat : réponse rapide
  await p.click('#pvSugg button');await p.waitForTimeout(5000);console.log(nom,'chat',await p.evaluate(()=>document.getElementById('pvMsgs').innerText.replace(/\n/g,' | ').slice(-120)));
  await p.screenshot({path:OUT+'/etude-'+nom+'-chat.png'});
  // le fil n'est pas réécrit à chaque lecture (4 s) quand rien ne change : les bulles ne clignotent plus (21/12/2026)
  {await p.evaluate(()=>{document.querySelectorAll('#pvMsgs .m').forEach(x=>x._garde=1);});await p.waitForTimeout(9000);
   const g=await p.evaluate(()=>{const l=[...document.querySelectorAll('#pvMsgs .m')];return {n:l.length,gardees:l.filter(x=>x._garde===1).length};});
   console.log(nom,'bulles gardées',JSON.stringify(g));if(!g.n||g.gardees!==g.n)err.push(nom+' : fil réécrit sans changement (clignotement) '+JSON.stringify(g));}
  if(nom==='tel'){await p.click('#pvFermer');await p.waitForTimeout(200);}
  // choisir
  await Promise.all([p.waitForURL(/interet\.php/,{timeout:8000}).catch(()=>err.push(nom+': pas de renvoi interet')),p.click('#cmp .chx.choisir')]);
  if(!choix)err.push(nom+' : « Adhérer » n\'a rien envoyé');
  console.log(nom,'choix',JSON.stringify(choix&&choix.offre),'vu',vu);
  await c.close();}
 // avantages : Talis sans « Garantie immédiate », Mutuelle Verte sans avantage (moteur absent : les offres du conseiller restent)
 {const o0=ETUDE.offres;ETUDE.offres=[{cle:"o1",key:"TALIS",fi:1,compagnie:"Avenir Mutuelle",formule:"Talis",prix:90,reco:true},{cle:"o2",key:"MV",fi:2,compagnie:"Mutuelle Verte",formule:"Mutuelle Verte GCI 200",prix:140,reco:false}];
  const c=await ctx({viewport:{width:1366,height:900},deviceScaleFactor:1}),p=await c.newPage();await c.route('**/src/moteur.js',r=>r.fulfill({status:404}));
  await p.goto(U);await p.waitForSelector('#cmp th .pz');await p.waitForTimeout(800);
  const t=await p.evaluate(()=>[...document.querySelectorAll('#cmp tr.avant td')].slice(1).map(td=>td.innerText.replace(/\n/g,' / ')));console.log('avantages Talis / MV',JSON.stringify(t));
  if(t.length!==2||!/Pas de frais de dossier/.test(t[0])||/Garantie immédiate/.test(t[0])||!/Accès prioritaire au conseiller WhatsApp/.test(t[0])||t[1])err.push('avantages Talis / Mutuelle Verte '+JSON.stringify(t));
  await c.close();ETUDE.offres=o0;}
 // début en 2026 : la Flexia reste ; aucune étoile touchée : toutes les offres de l'étude (4), dans son ordre
 {const d0=ETUDE.dateEffet;ETUDE.dateEffet='2026-12-20';const c=await ctx({viewport:{width:1366,height:900},deviceScaleFactor:1}),p=await c.newPage();
  await p.goto(U);await p.waitForSelector('#cmp th .pz');await p.waitForFunction(()=>!document.querySelector('.stars button:disabled'),null,{timeout:15000}).catch(()=>{});
  const o=await p.evaluate(()=>[...document.querySelectorAll('#cmp th img')].map(i=>i.alt));console.log('2026',JSON.stringify(o));
  if(JSON.stringify(o)!=='["Avenir Mutuelle","Avenir Mutuelle","Mutuelle Verte","MCCI"]')err.push('2026 : offres '+JSON.stringify(o));
  await c.close();ETUDE.dateEffet=d0;}
 // téléphones 360 et 390 px (16/12/2026 : mention écrasée et bouton « Discuter » sur « Choisir », vus par Fabrice, pas par ces essais) :
 // après des étoiles montées, aucun élément d'une carte n'en recouvre un autre, la barre « Discuter » ne cache aucun bouton,
 // une carte tient entière dans l'écran, le comparatif tient en 3 colonnes sans défilement de côté
 for(const [w,h] of [[360,740],[390,844]]){const c=await ctx({viewport:{width:w,height:h},deviceScaleFactor:2,isMobile:true,hasTouch:true}),p=await c.newPage();
  p.on('pageerror',x=>err.push(w+': '+x.message));await p.clock.install({time:new Date('2026-12-16T10:00:00Z')});
  await p.goto(U);await p.waitForSelector('#cmp th .pz');await p.waitForFunction(()=>!document.querySelector('.stars button:disabled'),null,{timeout:15000});
  for(const [b,n] of [['dent',4],['opt',4],['hospO',4],['honoO',4]])await p.click(`.stars button[data-p="${b}"][data-n="${n}"]`);
  await p.waitForTimeout(200);
  // 3 colonnes d'office ; boutons « Adhérer » visibles, jamais sous la barre « Discuter » ; rien ne déborde
  const z=await p.evaluate(()=>{const x=document.querySelector('#cmp .cmp');return {cols:document.querySelectorAll('#cmp th .pz').length,manque:document.querySelectorAll('#cmp .leg').length,rouge:document.querySelectorAll('#cmp td.ko').length,
   logo:Math.round((document.querySelector('#cmp th img')||{getBoundingClientRect:()=>({height:0})}).getBoundingClientRect().height),deb:x.scrollWidth-x.clientWidth,page:document.documentElement.scrollWidth-innerWidth,cache:[]};});
  for(const [i,btn] of (await p.$$('#cmp .chx.choisir')).entries()){await btn.evaluate(b=>b.scrollIntoView({block:'end'}));await p.waitForTimeout(50);
   const ok=await btn.evaluate(b=>{const r=b.getBoundingClientRect(),x=document.elementFromPoint(r.left+r.width/2,r.bottom-3);return !!x&&b.contains(x);});if(!ok)z.cache.push(i);}
  console.log('tel',w,'comparatif',JSON.stringify(z));
  // avec APICIL et APRIL, les 4 étoiles fortes trouvent des formules complètes : plus forcément de valeur rouge
  if(z.manque&&!z.rouge)err.push(w+' : aucune valeur rouge à vérifier');
  if(z.cols!==3||z.deb>0||z.page>0||z.cache.length||z.logo<40)err.push(w+' : comparatif '+JSON.stringify(z));
  await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:OUT+`/etude-${w}-haut.png`});
  await (await p.$('#cmp')).screenshot({path:OUT+`/etude-${w}-comparatif.png`});
  await c.close();}
 // « vu » (mail « A ouvert » d'etude.php) : une seule fois par étude et par jour dans un navigateur, même après rechargements et 2e onglet
 {const c=await ctx({viewport:{width:1366,height:900}}),v0=vu,p=await c.newPage();
  for(let i=0;i<3;i++){await p.goto(U);await p.waitForSelector('#cmp th .pz');await p.waitForTimeout(300);}
  const p2=await c.newPage();await p2.goto(U);await p2.waitForSelector('#cmp th .pz');await p2.waitForTimeout(300);
  const n1=vu-v0;await c.close();
  const c2=await ctx({viewport:{width:1366,height:900}}),q=await c2.newPage();await q.goto(U);await q.waitForSelector('#cmp th .pz');await q.waitForTimeout(300);await c2.close();
  console.log('vu : même navigateur 4 ouvertures ->',n1,'| autre navigateur ->',vu-v0-n1);
  if(n1!==1||vu-v0-n1!==1)err.push('« vu » envoyé '+n1+' fois pour 4 ouvertures (attendu 1), autre navigateur '+(vu-v0-n1));}
 {const c=await ctx({viewport:{width:390,height:800}},'404');await c.route('https://www.santeo.net/',r=>r.fulfill({status:200,contentType:'text/html',body:'<title>accueil</title>'}));const p=await c.newPage();
  await p.goto(U);await p.waitForURL('https://www.santeo.net/',{timeout:8000}).catch(()=>{});console.log('404',p.url());if(p.url()!=='https://www.santeo.net/')err.push('étude périmée : pas de renvoi vers l\'accueil ('+p.url()+')');
  await p.goto('http://localhost:8765/etude/?e=court');await p.waitForURL('https://www.santeo.net/',{timeout:8000}).catch(()=>{});console.log('court',p.url());if(p.url()!=='https://www.santeo.net/')err.push('lien court : '+p.url());
  await p.goto('http://localhost:8765/etude/');await p.waitForURL('https://www.santeo.net/',{timeout:8000}).catch(()=>{});console.log('sans ref',p.url());if(p.url()!=='https://www.santeo.net/')err.push('sans référence : '+p.url());
  await c.close();}
 // nuit (Paris) : aucun chat, page pleine largeur ; 8 h 31 : chat présent ; passage 8 h 29 -> 8 h 31 sur une page ouverte : le chat réapparaît
 for(const [h,attendu,o] of [['2026-12-17T01:10:00Z',true,{viewport:{width:1366,height:900}}],['2026-12-17T01:10:00Z',true,{...devices['iPhone 13']}],['2026-12-17T07:31:00Z',false,{...devices['iPhone 13']}],['2026-12-16T22:00:00Z',true,{viewport:{width:1366,height:900}}],['2026-12-17T07:29:00Z','bascule',{viewport:{width:1366,height:900}}]]){const c=await ctx(o),p=await c.newPage();
  await p.clock.install({time:new Date(h)});await p.goto(U);await p.waitForSelector('#cmp th .pz');await p.clock.runFor(3000);
  if(attendu==='bascule')await p.clock.runFor(125000);
  const z=await p.evaluate(()=>({chat:getComputedStyle(document.querySelector('aside')).display!=='none'||document.querySelector('aside').getBoundingClientRect().width>0,vers:!document.getElementById('bVers').hidden&&getComputedStyle(document.getElementById('bVers')).display!=='none',
   larg:Math.round(document.querySelector('main section').getBoundingClientRect().width),fil:document.querySelectorAll('#pvMsgs .m').length,offres:document.querySelectorAll('#cmp .chx.choisir').length,deb:document.documentElement.scrollWidth-innerWidth}));
  console.log('heure',h,o.viewport.width,JSON.stringify(z));
  const n=attendu===true;
  if(o.viewport.width>900&&z.chat===n)err.push('nuit chat '+h+' '+JSON.stringify(z));
  if(n&&(z.vers||z.chat))err.push('nuit visible '+h+' '+JSON.stringify(z));
  if(!n&&o.viewport.width<900&&!z.vers)err.push('jour sans Discuter '+h);
  if(attendu==='bascule'&&z.fil<1)err.push('bascule sans accueil');
  // 3 offres d'office (avant la fin du calcul : les 2 offres 2027 du conseiller, sans la Flexia)
  if(z.offres<2||z.offres>3||z.deb>0)err.push('page '+h+' '+JSON.stringify(z));
  if(n&&o.viewport.width>900&&h.startsWith('2026-12-17T01'))await p.screenshot({path:OUT+'/etude-nuit.png',fullPage:true});
  await c.close();}
 // PC : la zone d'écriture du chat visible dès l'arrivée, sans défiler, et en défilant (pilote, 17/12/2026)
 for(const h of [800,900,1080,1200]){const c=await ctx({viewport:{width:1400,height:h}}),p=await c.newPage();await p.clock.install({time:new Date('2026-12-16T10:00:00Z')});await p.goto(U);await p.waitForSelector('#cmp th .pz');await p.clock.runFor(2500);
  const vu=async()=>{await p.waitForTimeout(150);return p.evaluate(()=>{const f=document.getElementById('pvForm').getBoundingClientRect(),a=document.querySelector('aside').getBoundingClientRect(),i=document.getElementById('pvMsg').getBoundingClientRect(),e=document.getElementById('pvEnv').getBoundingClientRect();return {haut:Math.round(f.top),bas:Math.round(f.bottom),chat:Math.round(a.top),fil:Math.round(document.getElementById('pvDefil').getBoundingClientRect().height),ok:f.top>=0&&f.bottom<=innerHeight&&i.width>100&&e.width>20&&e.bottom<=innerHeight};});};
  const r=[];r.push(await vu());if(h===900)await p.screenshot({path:OUT+'/etude-pc-chat-900.png'});
  await p.evaluate(()=>scrollTo(0,300));r.push(await vu());await p.evaluate(()=>scrollTo(0,document.body.scrollHeight));r.push(await vu());await p.evaluate(()=>scrollTo(0,0));r.push(await vu());
  console.log('chat PC',h,JSON.stringify(r));r.forEach((z,k)=>{if(!z.ok||z.fil<150)err.push('chat PC '+h+' pas visible ('+['arrivée','défilé','bas','retour'][k]+') '+JSON.stringify(z));});
  await c.close();}
 // vue équipe (lien « Voir son devis » de l'alerte, ?t=eq_…) : lecture seule, aucun événement, aucun chat, jeton lu une fois (pilote, 17/12/2026)
 for(const [nom,o] of [['pc',{viewport:{width:1366,height:900}}],['tel',{...devices['iPhone 13']}]]){
  const c=await ctx(o),p=await c.newPage();const v0=vu,l0=lectT;chatReq=0;choix=null;await p.clock.install({time:new Date('2026-12-17T10:00:00Z')});
  await p.goto('http://localhost:8765/etude/?t='+TOK);await p.waitForSelector('#cmp th .pz');await p.clock.runFor(5000);
  const z=await p.evaluate(()=>({url:location.search,bandeau:!document.getElementById('bandeauVeq').hidden&&document.getElementById('bandeauVeq').getBoundingClientRect().height>0,
   chat:getComputedStyle(document.querySelector('aside')).display,vers:getComputedStyle(document.getElementById('bVers')).display,titre:document.title,
   choisir:[...document.querySelectorAll('.btn.choisir')].every(b=>b.getAttribute('aria-disabled')==='true'),voyant:document.getElementById('voyant').hidden?'':document.getElementById('voyantT').textContent,large:document.documentElement.scrollWidth<=innerWidth}));
  await p.screenshot({path:OUT+'/vue-equipe-'+nom+'.png'});
  await p.click('#cmp .chx.choisir',{force:true});await p.waitForTimeout(500);await p.clock.runFor(3000);
  const apres={url:p.url(),choix,vu:vu-v0,chat:chatReq,lect:lectT-l0};
  console.log('vue equipe',nom,JSON.stringify(z),JSON.stringify(apres));
  if(z.url!=='?t=lu'||!z.bandeau||z.chat!=='none'||z.vers!=='none'||!z.titre.startsWith('Équipe')||!z.choisir||!z.large||z.voyant!=='Client pas encore venu sur sa page')err.push('vue équipe '+nom+' '+JSON.stringify(z));
  if(!/\/etude\/\?t=lu$/.test(apres.url)||apres.choix||apres.vu||apres.chat||apres.lect!==1)err.push('vue équipe '+nom+' envois '+JSON.stringify(apres));
  await p.reload();await p.waitForSelector('#fin:not([hidden])');const r=await p.evaluate(()=>[document.getElementById('finT').textContent,document.getElementById('finP').textContent,document.getElementById('finWa').getClientRects().length?'visible':'none']);
  console.log('vue equipe rechargement',nom,JSON.stringify(r),lectT-l0);if(r[0]!=='Lien déjà utilisé'||!/Rouvrez-le depuis l'alerte du CRM/.test(r[1])||r[2]!=='none'||lectT-l0!==1)err.push('vue équipe rechargement '+nom+' '+r);
  await c.close();}
 // aperçu équipe (Fabrice, 21/12/2026 : « oui lance l'aperçu ») : avec le jeton d'aperçu ap_… du relais, « Adhérer » ouvre
 // interet.php?t=ap_… dans un nouvel onglet, jamais « choisir » ni « vu » ; jeton absent ou mal formé : bouton inactif comme avant
 for(const [nom,o] of [['pc',{viewport:{width:1366,height:900}}],['tel',{...devices['iPhone 13']}]])for(const tk of [TAP,TAPK]){
  const c=await ctx(o),p=await c.newPage();const v0=vu;choix=null;apq=[];
  // date fixe hors période du rendez-vous Antony : en vue équipe, la fenêtre s'ouvre seule depuis le 22/12/2026
  await p.clock.install({time:new Date('2026-12-17T10:00:00Z')});
  await p.goto('http://localhost:8765/etude/?t='+tk);await p.waitForSelector('#cmp th .pz');await p.waitForTimeout(600);
  const z=await p.evaluate(()=>({bandeau:document.getElementById('bandeauVeqT').textContent,inactifs:[...document.querySelectorAll('.btn.choisir')].filter(b=>b.getAttribute('aria-disabled')==='true').length,n:document.querySelectorAll('.btn.choisir').length,large:document.documentElement.scrollWidth<=innerWidth}));
  if(tk===TAP)await p.screenshot({path:OUT+'/vue-equipe-apercu-'+nom+'.png'});
  const onglet=c.waitForEvent('page',{timeout:4000}).catch(()=>null);
  await p.locator('#cmp .chx.choisir[data-choix^="CAPNR|"]').first().click({force:true});const q=await onglet;
  if(q)await q.waitForURL(/interet\.php/,{timeout:4000}).catch(()=>{});await p.waitForTimeout(500);
  const ap={onglet:q?q.url():'',page:p.url(),apq:apq.map(j=>({ap:j.ap,k:j.offre&&j.offre.key,e:j.e,prix:j.offre&&j.offre.prix})),choix,vu:vu-v0};
  console.log('apercu',nom,tk===TAP?'jeton':'mal forme',JSON.stringify(z),JSON.stringify(ap));
  if(tk===TAP&&(!/« Adhérer » ouvre un aperçu : rien n'est enregistré\.$/.test(z.bandeau)||z.inactifs||!z.n||!z.large||ap.onglet!=='https://capisante.fr/interet.php?t=ap_essai'||!/\/etude\/\?t=lu$/.test(ap.page)
   ||ap.apq.length!==1||ap.apq[0].ap!=='ap_'+'A'.repeat(30)||ap.apq[0].k!=='CAPNR'||!/\d,\d\d\s€$/.test(ap.apq[0].prix||'')||ap.apq[0].e!==undefined||ap.choix||ap.vu))err.push('aperçu '+nom+' '+JSON.stringify([z,ap]));
  if(tk===TAPK&&(/aperçu/.test(z.bandeau)||z.inactifs!==z.n||ap.onglet||ap.apq.length||ap.choix||ap.vu))err.push('aperçu mal formé '+nom+' '+JSON.stringify([z,ap]));
  await c.close();}
 // vue équipe avec chat (pilote, 17/12/2026, Fabrice : « une vue où je peux interagir ») : jeton ce_…, le fil, écrire au client
 // comme Antony ; ni accueil, ni réponses proposées, ni présence, ni « vu », ni « choisir » ; ouvert même la nuit
 for(const [nom,o,h] of [['pc',{viewport:{width:1366,height:900}},'2026-12-17T10:00:00Z'],['tel',{...devices['iPhone 13']},'2026-12-17T10:00:00Z'],['pc-nuit',{viewport:{width:1366,height:900}},'2026-12-17T01:00:00Z'],['pc-vide',{viewport:{width:1366,height:900}},'2026-12-17T10:00:00Z']]){
  sansPres=nom==='pc-nuit';   // lecture du chat sans présence : le bandeau garde celle de l'étude (parti)
  attT=nom==='pc-nuit';       // CRM (21/12/2026) : déposé sur sa page, client absent → « enAttente »
  lecWa=nom==='pc'?'lu':null;
  accCliT=nom==='pc'?['Bonjour, je suis Antony, votre conseiller.','Une question sur votre devis ?']:nom==='pc-vide'?[]:null;
  const c=await ctx(o),p=await c.newPage();const v0=vu;choix=null;eqPost=[];eqGet=0;msgs=[{sens:'client',auteur:'Vous',texte:'Une question sur le dentaire',heure:'2026-12-17T09:58:00Z'}];
  await p.clock.install({time:new Date(h)});await p.goto('http://localhost:8765/etude/?t='+TCHAT);await p.waitForSelector('#cmp th .pz');await p.clock.runFor(5000);
  if(nom==='tel'){if(!await p.locator('#bVers').isVisible())err.push('équipe chat tel : pas de bouton');else{await p.click('#bVers');await p.clock.runFor(500);}}
  // vue équipe « comme le verrait un prospect » (Fabrice, 22/12/2026) : accueil présent, mais rien gardé dans le navigateur
  if(await p.evaluate(()=>Object.keys(localStorage).some(k=>/^santeo-(accueil-leger|rdv-)/.test(k))))err.push(nom+' : mémoire locale écrite en vue équipe');
  const z=await p.evaluate(()=>({url:location.search,bandeau:document.getElementById('bandeauVeq').textContent,chat:getComputedStyle(document.querySelector('aside')).display,
   bulles:document.querySelectorAll('#pvMsgs .m').length,client:[...document.querySelectorAll('#pvMsgs .ln:not(.moi) .m')].map(x=>x.textContent),wap:[...document.querySelectorAll('#pvMsgs .ln.moi')].some(l=>/WhatsApp/.test(l.querySelector('time').textContent)&&l.querySelector('.m').textContent==='Bonjour, voici votre devis'),sugg:document.querySelectorAll('#pvSugg button').length,
   ecrit:document.querySelectorAll('#pvMsgs .ecrit').length,voyant:document.getElementById('voyant').hidden?'':document.getElementById('voyantT').textContent,vert:document.getElementById('voyant').classList.contains('present'),saisie:!document.getElementById('pvMsg').disabled,wa:document.getElementById('pvWa').getClientRects().length,large:document.documentElement.scrollWidth<=innerWidth}));
  // vue équipe compacte : WhatsApp grisé (.vwa, 12 px, pointillé) « CRM WhatsApp », page « Provenance du site », 13 px ; accueilClient en tête s'il existe
  {const v=await p.evaluate(()=>{const m=[...document.querySelectorAll('#pvMsgs .m')];const w=m.filter(x=>x.classList.contains('vwa'));const t=[...document.querySelectorAll('#pvMsgs time')].map(x=>x.textContent);
   return {n:m.length,wa:w.map(x=>x.textContent),waPx:w.length?getComputedStyle(w[0]).fontSize:'',waBord:w.length?getComputedStyle(w[0]).borderTopStyle:'',autrePx:m.filter(x=>!x.classList.contains('vwa')).map(x=>getComputedStyle(x).fontSize)[0]||'',
    etqWa:t.filter(x=>/CRM WhatsApp/.test(x)).length,etqSite:t.filter(x=>/Provenance du site/.test(x)).length,premier:m[0]?m[0].textContent:'',large:Math.round(document.querySelector('aside').getBoundingClientRect().width)};});
   console.log('équipe compacte',nom,JSON.stringify(v));
   if(v.wa.length!==1||v.wa[0]!=='Bonjour, voici votre devis'||v.waPx!=='12px'||v.waBord!=='dashed'||v.etqWa!==1)err.push(nom+' : bulle WhatsApp non grisée/étiquetée '+JSON.stringify(v));
   if(v.autrePx!=='13px'||v.etqSite!==v.n-1)err.push(nom+' : bulles du site '+JSON.stringify(v));
   if(nom==='pc'&&(v.premier!=='Bonjour, je suis Antony, votre conseiller.'||v.n!==4))err.push('pc : accueilClient absent en tête '+JSON.stringify(v));
   // accueilClient absent, le jour : la phrase d'accueil du client (Fabrice, 21/12/2026) ; liste vide ou la nuit : rien (pilote, 22/12/2026)
   const ACC="Bonjour Camille 😊 Je suis là pour vous accompagner dans le choix de votre mutuelle. Parmi les 4 propositions, laquelle vous semble aujourd'hui la plus intéressante pour vos besoins ?";
   if(nom==='tel'&&(v.premier!==ACC||v.n!==3))err.push('tel : accueil du client absent en tête '+JSON.stringify(v));
   if((nom==='pc-nuit'||nom==='pc-vide')&&v.n!==2)err.push(nom+' : accueil affiché à tort '+JSON.stringify(v));
   if(nom.startsWith('pc')&&v.large>322)err.push(nom+' : panneau trop large '+v.large);}

  await p.screenshot({path:OUT+'/vue-equipe-chat-'+nom+'.png'});
  // encoches de lecture (Fabrice, 22/12/2026 : « deux encoches type WhatsApp ») : lu = deux bleues ; le CRM passe à « recu » :
  // l'encoche change sans réécrire la bulle ; champ absent : rien
  {const lec=()=>p.evaluate(()=>[...document.querySelectorAll('#pvMsgs .lec')].filter(x=>x.dataset.lec).map(x=>x.dataset.lec+'|'+x.getAttribute('aria-label')+'|'+getComputedStyle(x).color+'|'+getComputedStyle(x,'::after').content));
   const l1=await lec();await p.evaluate(()=>{const b=document.querySelector('#pvMsgs .m.vwa');if(b)b._marque=1;});
   if(nom==='pc'){lecWa='recu';await p.clock.runFor(4500);await p.waitForTimeout(300);}
   const l2=await lec(),meme=await p.evaluate(()=>{const b=document.querySelector('#pvMsgs .m.vwa');return !!(b&&b._marque);});
   console.log('encoches',nom,JSON.stringify(l1),JSON.stringify(l2),meme);
   if(nom==='pc'&&(l1.length!==1||!/^lu\|Vu\|rgb\(29, 155, 240\)\|"✓✓"$/.test(l1[0])||l2.length!==1||!/^recu\|Reçu\|rgb\(82, 107, 119\)\|"✓✓"$/.test(l2[0])||!meme))err.push(nom+' : encoches '+JSON.stringify([l1,l2,meme]));
   if(nom!=='pc'&&(l1.length||l2.length))err.push(nom+' : encoches sans champ lecture '+JSON.stringify(l1));
   if(nom==='pc')await p.screenshot({path:OUT+'/vue-equipe-encoches.png'});}
  await p.fill('#pvMsg','Bonjour, je regarde votre question');await p.press('#pvMsg','Enter');await p.clock.runFor(5000);await p.waitForTimeout(400);await p.clock.runFor(5000);
  const moi=await p.evaluate(()=>[...document.querySelectorAll('#pvMsgs .ln.moi .m')].map(x=>x.textContent));
  // un message de la page (canal « page ») : texte normal, pas grisé ; seul « whatsapp » est grisé (pilote, 22/12/2026)
  {const g=await p.evaluate(()=>[...document.querySelectorAll('#pvMsgs .ln.moi .m')].filter(x=>/je regarde votre question/.test(x.textContent)).map(x=>x.classList.contains('vwa')+'|'+getComputedStyle(x).fontSize));
   if(!g.length||g.some(x=>x!=='false|13px'))err.push(nom+' : message de la page grisé '+JSON.stringify(g));}
  {const at=await p.evaluate(()=>[...document.querySelectorAll('#pvMsgs .ln.moi')].filter(l=>/en attente : le client le verra à son retour sur sa page/.test(l.querySelector('time').textContent)).map(l=>l.querySelector('.m').textContent));
   console.log('en attente',nom,JSON.stringify(at));if(nom==='pc-nuit'){await p.waitForTimeout(900);await p.screenshot({path:OUT+'/vue-equipe-en-attente.png'});}
   if(JSON.stringify(at)!==(attT?'["Bonjour, je regarde votre question."]':'[]'))err.push(nom+' : « en attente » '+JSON.stringify(at));}
  if(nom!=='tel'){await p.click('#cmp .chx.choisir',{force:true});await p.clock.runFor(2000);}
  const ap={vu:vu-v0,choix,get:eqGet,post:eqPost};console.log('vue equipe chat',nom,JSON.stringify(z),JSON.stringify(moi),JSON.stringify(ap));
  if(z.url!=='?t=lu'||!/vous écrivez au client comme Antony/.test(z.bandeau)||z.chat==='none'||z.bulles!==(nom==='pc'?4:nom==='tel'?3:2)||z.client[0]!=='Une question sur le dentaire'||!z.wap||z.sugg||z.ecrit||!z.saisie||z.wa||!z.large||z.voyant!==(nom==='pc-nuit'?'⚪ Client venu à 09 h 20, parti à 09 h 41':'🟢 Client sur sa page depuis 10 h 55')||z.vert!==(nom!=='pc-nuit'))err.push('vue équipe chat '+nom+' '+JSON.stringify(z));
  // le CRM range « …question. » (corrigé) : une seule bulle, la sienne (Fabrice, 21/12/2026 : « répétition du texte »)
  if(!moi.includes('Bonjour, je regarde votre question.')||moi.filter(x=>/je regarde votre question/.test(x)).length!==1)err.push('vue équipe chat '+nom+' message en double ou absent '+JSON.stringify(moi));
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
  const c=await ctx({viewport:{width:1366,height:900}}),p=await c.newPage();await p.clock.install({time:new Date('2026-12-16T10:00:00Z')});await p.goto(U);await p.waitForSelector('#cmp th .pz');
  const n=[];for(const t of [2100,2500,2500,2500]){await p.clock.runFor(t);n.push(await p.evaluate(()=>document.querySelectorAll('#pvMsgs .m').length));}
  const z=await p.evaluate(()=>({em:document.querySelector('#pvMsgs em')&&document.querySelector('#pvMsgs em').textContent,rr:document.getElementById('pvSugg').innerText.replace(/\n/g,' / '),ecrit:!!document.querySelector('#pvMsgs .ecrit')}));
  console.log('accueil multiple',n.join(','),JSON.stringify(z));if(n.join(',')!=='1,2,3,4'||z.em!=='dentaire très fort'||z.ecrit||z.rr!=="Oui / J'ai une question")err.push('accueil multiple '+n+' '+JSON.stringify(z));
  await c.close();ETUDE.accueil=sauve;ETUDE.reponsesRapides=rr;msgs.push(...m0);}
 // réponses rapides : null = « Oui / Non », [] = aucun bouton
 for(const [v,att] of [[null,'Oui / Non'],[[],'']]){const sauve=ETUDE.reponsesRapides,m0=msgs.splice(0);ETUDE.reponsesRapides=v;
  const c=await ctx({viewport:{width:1366,height:900}}),p=await c.newPage();await p.clock.install({time:new Date('2026-12-16T10:00:00Z')});await p.goto(U);await p.waitForSelector('#cmp th .pz');await p.clock.runFor(2500);
  const rr=await p.evaluate(()=>document.getElementById('pvSugg').innerText.replace(/\n/g,' / '));console.log('reponsesRapides',JSON.stringify(v),'->',JSON.stringify(rr));if(rr!==att)err.push('reponsesRapides '+JSON.stringify(v)+' : '+rr);
  await c.close();ETUDE.reponsesRapides=sauve;msgs.push(...m0);}
 console.log('ERREURS:',err.length?err.join(' ; '):'aucune');await b.close();srv.close();})();
