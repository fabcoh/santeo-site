# Construit la page du comparateur.
#   python3 -I maquette/build.py maquette <copie de santeo-tarifs>                              -> maquette/comparateur-santeo.html (maquette)
#   python3 -I maquette/build.py maquette <copie de santeo-tarifs> --site <dossier>              -> site de test
#   python3 -I maquette/build.py maquette <copie de santeo-tarifs> --site <dossier> --en-ligne   -> www.santeo.net
# La version « site » est un dossier complet (téléphone compris) sans les éléments réservés à la maquette (noms des
# formules, gestion des compagnies, notes) : index.html, mentions-legales/, 404.html, robots.txt, sitemap.xml, images.
# Site de test : caché aux moteurs de recherche, avec un bandeau « version de test ». En ligne : visible, sans bandeau.
# L'adresse du CRM qui reçoit les demandes et le repli éventuel sont dans maquette/reglages-site.json
# (--envoi <adresse> et --repli <mode> les remplacent, pour les essais).
import base64, glob, json, os, re, shutil, sys, datetime, urllib.parse, unicodedata, html
S, R = sys.argv[1], sys.argv[2]
def option(nom, defaut=None): return sys.argv[sys.argv.index(nom) + 1] if nom in sys.argv else defaut
SITE = option("--site")
EN_LIGNE = "--en-ligne" in sys.argv
ADRESSE = "https://www.santeo.net/" if EN_LIGNE else "https://fabcoh.github.io/santeo-site/"
reglages = json.load(open(S + "/reglages-site.json", encoding="utf-8"))
ENVOI = option("--envoi", reglages["envoi_crm"]); REPLI = option("--repli", reglages["repli"])
TCHAT = option("--tchat", reglages.get("tchat", "aucun")); TCHAT_CRM = option("--tchat-crm", reglages.get("tchat_crm", ""))
# Statistiques Google (identifiant de mesure « G-… », public) : chargées seulement après l'accord du visiteur (bandeau cookies)
GOOGLE = option("--google", reglages.get("google_mesure", ""))
# Relais de tarification API Santé (VERALTI) de Santéo : appelé par le site seulement (il n'accepte que santeo.net)
APICIL = option("--apicil", reglages.get("apicil", ""))
# Espace admin : réglages lus dans le CRM (« reglages_crm ») et adresse de la page de réglages du CRM (« admin_crm »)
ETUDE_API = option("--etude", reglages.get("etude", ""))   # relais de « Votre devis » (/etude/), sur capisante.fr ; vide = page « indisponible »
assert ETUDE_API == "" or re.fullmatch(r"https://capisante\.fr/[a-z-]+\.php", ETUDE_API), "relais de l'étude : https://capisante.fr/<nom>.php"
REGLAGES = option("--reglages", reglages.get("reglages_crm", "")); ADMIN = option("--admin", reglages.get("admin_crm", ""))
CATALOGUE = json.load(open(S + "/catalogue.json", encoding="utf-8"))
if GOOGLE and not re.fullmatch(r"G-[A-Z0-9]{4,20}", GOOGLE): sys.exit("identifiant de mesure Google invalide : " + GOOGLE)
assert TCHAT in ("direct", "aucun"), TCHAT   # le tchat n'ouvre jamais WhatsApp chez le visiteur
assert TCHAT_CRM == "" or TCHAT_CRM.startswith("https://"), "l'adresse du tchat doit commencer par https://"
assert ENVOI == "" or ENVOI.startswith("https://"), "l'adresse du CRM doit commencer par https://"
assert REPLI in ("", "whatsapp"), REPLI
t = open(S + "/template.html", encoding="utf-8").read()
moteur = open(R + "/src/moteur.js", encoding="utf-8").read()
tarifs = json.load(open(R + "/src/tarifs_all.json", encoding="utf-8"))
g = json.load(open(R + "/src/garanties.json", encoding="utf-8"))
keep = ["MCCINOVA","FLEXIA","SOLENCIA","CAPEVO","CAPNR","REV","RF50","RF100","MV","LPSH","TALIS","APICIL"]
tarifs = {k: v for k, v in tarifs.items() if k not in ("DOCSMD",)}
gammes = g["gammes"]
extras = {k: dict(g["extras"][k]) for k in keep if k in g["extras"]}
# APRIL : garanties lues dans garanties.json, section « april » (publiée par le comparateur de Claude le 14/11/2026, validé par
# Fabrice : « oui »), une entrée par code produit, tableaux par niveau. Les produits absents de cette section (sans document
# APRIL : Simply, Pro Privilège, Protect, Cap Sérénité) gardent les valeurs de la page du comparateur (APRIL_GAR, « n.c. »),
# tant qu'elle les contient. Rang des produits : APRIL_ORDRE_RANG de la page (fi = rang × 100 + niveau). « n.c. » = non
# communiqué, jamais « non couvert ».
APRIL_URL = option("--april", reglages.get("april", ""))
_cmp = open(R + "/src/comparateur.html", encoding="utf-8").read()
_m = re.search(r"^const APRIL_GAR=(\{.*?\});\s*$", _cmp, re.M)
APRIL_GAR = json.loads(_m.group(1)) if _m else {}
APRIL_ORDRE = json.loads(re.search(r"const APRIL_ORDRE_RANG=(\[.*?\]);", _cmp, re.S).group(1))
_AJ = g.get("april") or {}
_GJ, _XJ = _AJ.get("gammes", {}), _AJ.get("extras", {})
_noms = {p["code"][6:]: p["nom"] for c in CATALOGUE["compagnies"] if c["nom"] == "APRIL" for p in c["produits"]}
_GA = {"label": "APRIL", "resp": False, "ins": "april", "names": {}}
_KG = ("hospO", "hospN", "honoO", "honoN", "dent", "opt", "aud", "ch", "md", "honoG")   # honoG, dentS : 28/11/2026
_KX = ("imp", "orthR", "orthN", "lentA", "lentR", "optC", "pharR", "pharN", "aud", "plaf", "dentS")
for _k in _KG: _GA[_k] = {}
_EA = {k: {} for k in _KX}
APRIL_SOURCE = {}
for _code in APRIL_ORDRE:
    _r = APRIL_ORDRE.index(_code)
    if _code in _GJ:                                   # garanties.json, section april
        _g, _x = _GJ[_code], _XJ[_code]
        assert _g["fi"] == [_r * 100 + _n for _n in _g["niv"]], "APRIL : rang différent pour " + _code
        APRIL_SOURCE[_code] = "garanties.json"
    elif _code in APRIL_GAR:                           # repli : page du comparateur
        _g = APRIL_GAR[_code]
        _x = {k: [_g[k][i] if k in _g else "n.c." for i in range(len(_g["niv"]))] for k in _KX if k != "orthN"}
        _x["orthN"] = ["n.c." if v == "n.c." else (v if _code in ("OnlySante", "SantePro", "SanteProStart") else "—") for v in _g["imp"]]
        APRIL_SOURCE[_code] = "page du comparateur"
    else:
        continue
    for _i, _n in enumerate(_g["niv"]):
        _fi = str(_r * 100 + _n)
        _GA["names"][_fi] = _noms.get(_code, _code) + " Niv. " + str(_n)
        for _k in _KG: _GA[_k][_fi] = _g[_k][_i] if _k in _g else "n.c."
        for _k in _KX: _EA[_k][_fi] = _x[_k][_i] if _k in _x else "n.c."
gammes = dict(gammes, APRIL=_GA)
extras["APRIL"] = _EA
APRIL_DATA = {"url": "", "ordre": APRIL_ORDRE, "resp": dict({c: v.get("resp") is True for c, v in APRIL_GAR.items()},
                                                          **{c: v.get("resp") is True for c, v in _GJ.items()}),
              "tns": [p["code"][6:] for c in CATALOGUE["compagnies"] if c["nom"] == "APRIL" for p in c["produits"] if p.get("tns")]}
def js(o): return json.dumps(o, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
out = t.replace("__MOTEUR__", moteur.replace("</", "<\\/")).replace("__TARIFS__", js(tarifs)).replace("__GAMMES__", js(gammes)).replace("__EXTRAS__", js(extras))
logos = json.load(open(S + "/logos/logos.json"))
out = out.replace("__CATALOGUE__", js(CATALOGUE)).replace("__APRIL__", js(dict(APRIL_DATA, url=APRIL_URL if SITE else "")))
# Tableaux de garanties officiels (pages des PDF des assureurs, en images) pour la fenêtre des logos (Fabrice, 15/12/2026)
TG = json.load(open(S + "/garanties-officielles.json", encoding="utf-8"))
# zones du zoom dans les tableaux officiels (outils/zones-tg.py, 29/12/2026)
TGZ = json.load(open(S + "/garanties-zones.json", encoding="utf-8"))
for _code, _vues in TG.items():
    for _v in _vues:
        assert os.path.exists(S + "/images-site/tg/" + _v["img"]), "image absente : " + _v["img"]
        # vignette recadrée sur le début du tableau (outils/vignettes-tg.py, Fabrice, 17/12/2026)
        assert os.path.exists(S + "/images-site/tg/v/" + _v["img"]), "vignette absente : " + _v["img"]
out = out.replace("__TG__", js({"base": "images/tg/" if SITE else "https://www.santeo.net/images/tg/", "produits": TG, "zones": TGZ}))
out = out.replace("__LOGOS__", "".join('<span class="logo-box" data-co="%s"><img src="%s" alt="%s"></span>' % (l["nom"], l["src"], l["nom"]) for l in logos))
# Logo Santéo (sans fond blanc depuis le 13/11/2026) : fichier à part sur le site (mis en cache, page plus légère), intégré dans la maquette
LOGO_B64 = open(S + "/logos/santeo.b64").read().strip()
out = out.replace("__SANTEO_LOGO__", "images/santeo-logo.webp" if SITE else LOGO_B64)
out = out.replace("__SANTEO_MASQUE__", open(S + "/logos/santeo-masque.b64").read().strip())
mascotte = json.load(open(S + "/logos/mascotte.json"))     # calques de la mascotte animée et points d'articulation
for cle in ("corps", "aile_g", "aile_d", "etoile", "pivot_g", "pivot_d", "pivot_etoile"):
    repere = "__MASCOTTE_%s__" % cle.upper()
    assert repere in out, repere
    out = out.replace(repere, mascotte[cle])
# Photo du couple en haut à droite, sous l'oiseau (Fabrice, 12/11/2026) : fichier à part sur le site, intégrée dans la maquette (page seule)
out = out.replace("__COUPLE__", "images/couple.webp" if SITE else "data:image/webp;base64," + base64.b64encode(open(S + "/images-site/couple.webp", "rb").read()).decode())
out = out.replace("__COMETE_D__", open(S + "/logos/comete-trajet.txt").read().strip())
for repere, valeur in (("__MODE__", "site" if SITE else "maquette"), ("__ENVOI__", ENVOI if SITE else ""), ("__REPLI__", REPLI if SITE else ""),
                       ("__TCHAT_MODE__", TCHAT if SITE else "aucun"), ("__TCHAT_CRM__", TCHAT_CRM if SITE else ""),
                       ("__GOOGLE__", GOOGLE if SITE else ""), ("__APICIL__", APICIL if SITE else ""),
                       ("__REGLAGES__", REGLAGES if SITE else "")):
    assert out.count(repere) == (2 if repere == "__MODE__" else 1), repere
    out = out.replace(repere, valeur.replace('"', ""))
if SITE is None:
    out = out.replace('<a href="guide/">Guide de la mutuelle</a> · ', '')   # la maquette (page seule) n'a pas de guide
    out = out.replace('<a href="simulateur-remboursement/">', '<a href="https://www.santeo.net/simulateur-remboursement/">')   # ni de simulateur
    open(S + "/comparateur-santeo.html", "w", encoding="utf-8").write(out)
    print("taille", len(out.encode()), "octets")
else:
    # Textes pour Google et pour l'aperçu de partage (WhatsApp, réseaux) : Mon idée, à valider par Fabrice
    TITRE = "Comparateur mutuelle santé | Santéo, courtier depuis 1992"
    # (155 caractères au plus : Google coupe au-delà)
    DESCRIPTION = ("Comparez les mutuelles santé en quelques secondes avec votre date de naissance et votre code postal. "
                   "Conseil gratuit d'un courtier depuis 1992.")
    assert len(DESCRIPTION) <= 155, len(DESCRIPTION)
    def att(t): return t.replace("&", "&amp;").replace('"', "&quot;").replace("<", "&lt;")
    fiche = {"@context": "https://schema.org", "@type": "InsuranceAgency", "name": "Santéo", "legalName": "CAPI FINANCE",
             "url": ADRESSE, "logo": ADRESSE + "icone-180.png", "image": ADRESSE + "partage.jpg",
             "description": DESCRIPTION, "foundingDate": "1992", "telephone": "+33 1 53 19 17 17", "email": "gestion@santeo.net",
             "address": {"@type": "PostalAddress", "streetAddress": "72 rue du Rendez-vous", "postalCode": "75012",
                         "addressLocality": "Paris", "addressCountry": "FR"},
             "identifier": [{"@type": "PropertyValue", "propertyID": "ORIAS", "value": "07001983"},
                            {"@type": "PropertyValue", "propertyID": "SIREN", "value": "388103301"}],
             "areaServed": "FR"}
    tete = ('<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            + ('<meta name="robots" content="index, follow">\n' if EN_LIGNE else '<meta name="robots" content="noindex, nofollow">\n'))
    entete = ('<title>%s</title>\n<meta name="description" content="%s">\n<link rel="canonical" href="%s">\n'
              '<meta name="theme-color" content="#0a7aa5">\n'
              '<link rel="icon" type="image/png" sizes="48x48" href="icone-48.png">\n<link rel="apple-touch-icon" href="icone-180.png">\n'
              '<meta property="og:type" content="website">\n<meta property="og:site_name" content="Santéo">\n<meta property="og:locale" content="fr_FR">\n'
              '<meta property="og:title" content="%s">\n<meta property="og:description" content="%s">\n<meta property="og:url" content="%s">\n'
              '<meta property="og:image" content="%spartage.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
              '<meta property="og:image:alt" content="Santéo : comparez votre mutuelle santé">\n<meta name="twitter:card" content="summary_large_image">\n'
              '<script type="application/ld+json">%s</script>\n'
              % (att(TITRE), att(DESCRIPTION), ADRESSE, att(TITRE), att(DESCRIPTION), ADRESSE, ADRESSE, js(fiche)))
    assert out.count("<title>Comparateur Santéo</title>") == 1
    out = out.replace("<title>Comparateur Santéo</title>", entete, 1)
    retrait = ('<style>/* Site : éléments réservés à la maquette retirés */'
               '.o-real,#admin,details.notes,.a-confirmer{display:none!important}'
               '.bandeau-test{background:var(--warn-soft);color:var(--warn);border:1px dashed var(--warn);border-radius:8px;'
               'padding:.5rem .8rem;font-size:.88rem;text-align:center}</style>\n')
    out = out.replace("</style>", "</style>\n" + retrait, 1)
    if not EN_LIGNE:
        bandeau = '<div class="wrap">\n  <p class="bandeau-test" role="note">Version de test du nouveau site Santéo.</p>'
        assert out.count('<div class="wrap">') == 1
        out = out.replace('<div class="wrap">', bandeau, 1)
    # Bas de l'accueil : seulement le lien « Guide de la mutuelle » du pied de page ; les titres des articles sont dans le guide
    # (Fabrice, 12/11/2026 : « Je ne veux pas tout ses titres. Tu dois les intégrer dans guide de la mutuelle »)
    guide_liens = [json.load(open(f, encoding="utf-8")) for f in glob.glob(S + "/guide/*.json")]
    CHAPITRES = json.load(open(S + "/chapitres.json", encoding="utf-8"))["chapitres"]
    for a in guide_liens:
        assert a.get("chapitre") in {c["id"] for c in CHAPITRES}, a["slug"] + " : chapitre absent ou inconnu"
    page = tete + out + "\n</html>\n"
    os.makedirs(os.path.join(SITE, "mentions-legales"), exist_ok=True)
    def ecrire(nom, texte): open(os.path.join(SITE, nom), "w", encoding="utf-8").write(texte)
    ecrire("index.html", page)
    for f in ("partage.jpg", "icone-48.png", "icone-180.png"): shutil.copyfile(S + "/images-site/" + f, os.path.join(SITE, f))
    # Les devis envoyés par l'ancien comparateur affichent le logo depuis www.santeo.net/images/Logo_santeo_pt.png :
    # cette adresse est gardée (logo Santéo actuel, fond blanc, aux proportions de l'emplacement du mail : 166 x 68).
    os.makedirs(os.path.join(SITE, "images"), exist_ok=True)
    shutil.copyfile(S + "/images-site/logo-mail.png", os.path.join(SITE, "images", "Logo_santeo_pt.png"))
    shutil.copyfile(S + "/images-site/couple.webp", os.path.join(SITE, "images", "couple.webp"))
    shutil.copyfile(S + "/images-site/oiseau.webp", os.path.join(SITE, "images", "oiseau.webp"))   # avatar d'Antony (pages du guide)
    shutil.copyfile(S + "/images-site/antony.jpg", os.path.join(SITE, "images", "antony.jpg"))   # photo d'Antony (rendez-vous du devis, 22/12/2026)
    shutil.copytree(S + "/images-site/tg", os.path.join(SITE, "images", "tg"), dirs_exist_ok=True)
    shutil.copytree(S + "/images-site/cies", os.path.join(SITE, "images", "cies"), dirs_exist_ok=True)   # logos des compagnies (fenêtre de rendez-vous, 23/12/2026)
    # Logo en paysage pour l'en-tête du modèle Meta « carte de visite » (PNG, fond blanc, 1200 x 628 ; demande de la pilote, 15/12/2026)
    shutil.copyfile(S + "/images-site/logo-whatsapp.png", os.path.join(SITE, "images", "logo-whatsapp.png"))
    assert LOGO_B64.startswith("data:image/webp;base64,"), "logo : WebP attendu"
    open(os.path.join(SITE, "images", "santeo-logo.webp"), "wb").write(base64.b64decode(LOGO_B64.split(",", 1)[1]))
    # Petites pages de renvoi : /mentions-legales (citée dans les devis du comparateur) et toute ancienne adresse (404)
    def renvoi(cible, titre, texte, robots, canonique=False):
        # canonique : l'adresse de destination est aussi donnée à Google comme adresse officielle (anciennes pages déplacées)
        return ('<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
                '<meta name="robots" content="%s">\n<title>%s</title>\n<link rel="icon" type="image/png" href="%sicone-48.png">\n%s'
                '<meta http-equiv="refresh" content="0; url=%s">\n<script>location.replace("%s")</script>\n</head>\n'
                '<body style="font-family:system-ui,sans-serif;margin:2rem;color:#0f2430;background:#fff">\n<p>%s <a href="%s">Continuer</a></p>\n</body>\n</html>\n'
                % (robots, titre, ADRESSE, '<link rel="canonical" href="%s">\n' % cible if canonique else "", cible, cible, texte, cible))
    ecrire("mentions-legales/index.html", renvoi(ADRESSE + "#mentions-legales", "Mentions légales | Santéo",
                                                 "Les mentions légales de Santéo sont sur la page d'accueil.", "noindex, follow"))
    ecrire("404.html", renvoi(ADRESSE, "Santéo", "Cette page n'existe plus : le comparateur Santéo est sur la page d'accueil.", "noindex, follow"))
    # ---------- Guide de la mutuelle : articles (maquette/guide/<slug>.html + <slug>.json) -> /guide/ et /guide/<slug>/
    def bloc(debut, fin):
        m = re.search(re.escape(debut) + r"(.*?)" + re.escape(fin), t, re.S)
        assert m, debut
        return m.group(1)
    art_t = open(S + "/article.html", encoding="utf-8").read()
    ck_css = bloc("/* debut-css-cookies */", "/* fin-css-cookies */")
    ck_html = bloc("<!-- debut-html-cookies -->", "<!-- fin-html-cookies -->")
    ck_js = bloc("/* debut-js-cookies */", "/* fin-js-cookies */").replace("__GOOGLE__", GOOGLE)
    # Tchat d'Antony et WhatsApp sur chaque page du guide (Fabrice, 13/11/2026, idée d'Antony : « dans chaque article […] une
    # phrase qui va le ramener sur le comparateur et une icône WhatsApp […] sur chaque blog, tu as un chat ») : mêmes blocs que
    # l'accueil ; sans comparateur sur la page, le tchat n'envoie pas d'âge ni d'offre, et l'avatar est l'oiseau en une image.
    tc_css = bloc("/* debut-css-tchat */", "/* fin-css-tchat */")
    tc_html = bloc("<!-- debut-html-tchat -->", "<!-- fin-html-tchat -->")
    tc_js = bloc("/* debut-js-tchat */", "/* fin-js-tchat */").replace("__TCHAT_MODE__", TCHAT.replace('"', "")).replace("__TCHAT_CRM__", TCHAT_CRM.replace('"', ""))
    tchat_js = ('(function(){\nconst TCHAT_REGLAGES="' + REGLAGES.replace('"', "") + '";\n'
                'let REGLAGE_TCHAT=' + ("true" if CATALOGUE.get("tchat_defaut", True) is not False else "false") + ';\n'
                'try{const r=JSON.parse(localStorage.getItem("santeo-reglages")||"null");if(r&&r.recu&&Date.now()-r.recu<30*864e5&&r.reglages&&typeof r.reglages.tchat==="boolean")REGLAGE_TCHAT=r.reglages.tchat}catch(e){}\n'
                'const provenance=()=>"Site Santéo – Guide";\nwindow.AVATAR_OISEAU="__RACINE__images/oiseau.webp";\n'
                + tc_js +
                'if(TCHAT_REGLAGES)fetch(TCHAT_REGLAGES,{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(r=>{if(r&&r.ok===true&&typeof r.tchat==="boolean"&&window.tchatReglage)window.tchatReglage(r.tchat)}).catch(()=>{});\n})();')
    WA_NUMERO = re.search(r'const WA_NUMERO="(\d+)"', t).group(1)
    WA_ICO = re.search(r'<svg class="wa-ico".*?</svg>', t, re.S).group(0)
    def wa(sujet):
        return "https://wa.me/%s?text=%s" % (WA_NUMERO, urllib.parse.quote("Bonjour Antony, j'ai une question (page « %s » de santeo.net) : " % sujet))
    articles = []
    for f in sorted(glob.glob(S + "/guide/*.json")):
        a = json.load(open(f, encoding="utf-8"))
        a["contenu"] = open(f[:-5] + ".html", encoding="utf-8").read().strip()
        # étiquettes internes (« Mon idée », « Vos mots ») : jamais dans un article publié (pilote, 22/12/2026)
        for etq in ("Mon idée", "Vos mots"):
            if etq in a["contenu"] or etq in json.dumps(a, ensure_ascii=False).replace(a["contenu"], ""):
                raise SystemExit("ERREUR : étiquette interne « %s » dans l'article %s : la remplacer (ex. « Cet exemple est fictif : »)" % (etq, a.get("slug", f)))
        articles.append(a)
    articles.sort(key=lambda a: (a.get("ordre", 99), a["slug"]))
    AUJ = datetime.date.today().isoformat()
    MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"]
    def date_fr(iso): a, m, j = iso.split("-"); return "%d %s %s" % (int(j), MOIS[int(m) - 1], a)
    editeur = {"@type": "Organization", "name": "Santéo (CAPI FINANCE)", "url": ADRESSE, "logo": {"@type": "ImageObject", "url": ADRESSE + "icone-180.png"}}
    def cta(sujet):
        return ('<aside class="cta"><p>Comparez les mutuelles santé en quelques secondes : votre date de naissance et votre code postal suffisent.</p>'
                '<p class="cta-btns"><a class="btn" href="__RACINE__">Comparer les mutuelles</a> <a class="btn-wa" href="%s" target="_blank" rel="noopener">%s'
                '<span>Poser une question sur WhatsApp</span></a></p></aside>' % (att(wa(sujet)), WA_ICO))
    def encart(sujet):
        # Phrase vers le comparateur, au milieu de chaque article (texte : Mon idée)
        return ('<aside class="encart-tarif"><p><strong>Combien coûterait votre mutuelle ?</strong> <a href="__RACINE__">Comparez les offres en '
                'quelques secondes</a> : votre date de naissance et votre code postal suffisent. Une question sur ce sujet ? Antony vous répond '
                '<a href="%s" target="_blank" rel="noopener">sur WhatsApp</a> ou dans le tchat, en bas à droite de la page.</p>'
                '<p class="cta-btns"><a class="btn" href="__RACINE__">Tarifer ma mutuelle</a> <a class="btn-wa" href="%s" target="_blank" rel="noopener">%s'
                '<span>WhatsApp</span></a></p></aside>' % (att(wa(sujet)), att(wa(sujet)), WA_ICO))
    def page_guide(racine, url, titre, desc, fil, contenu, ld, og):
        h = art_t
        for k, v in (("__COOKIES_CSS__", ck_css), ("__COOKIES_HTML__", ck_html.replace('href="#mentions-legales"', 'href="' + racine + '#mentions-legales"')),
                     ("__COOKIES_JS__", ck_js), ("__TCHAT_CSS__", tc_css), ("__TCHAT_HTML__", tc_html), ("__TCHAT_JS__", tchat_js),
                     ("__CONTENU__", contenu), ("__FIL__", fil), ("__JSONLD__", js(ld)),
                     ("__ROBOTS__", "index, follow" if EN_LIGNE else "noindex, nofollow"), ("__TITRE__", att(titre)),
                     ("__DESCRIPTION__", att(desc)), ("__CANONIQUE__", url), ("__OG_TYPE__", og), ("__ADRESSE__", ADRESSE)):
            h = h.replace(k, v)
        h = h.replace("__RACINE__", racine)
        assert not re.search(r"__[A-Z][A-Z_]*__", h), re.findall(r"__[A-Z][A-Z_]*__", h)
        return h
    # Schéma des dents (article des prothèses) : le repère <div class="schema-dents"></div> de l'article est remplacé par un
    # dessin en SVG construit à partir de "schema_dents" de son JSON (panier de chaque couronne selon la dent et le matériau).
    GROUPES = [("incisives", "incisives"), ("canines", "canines"), ("premieres_premolaires", "premières prémolaires"),
               ("deuxiemes_premolaires", "deuxièmes prémolaires"), ("molaires", "molaires")]
    # (groupe, forme, largeur, petite étiquette, écart avec la dent suivante : plus large entre deux groupes pour que les noms ne se chevauchent pas)
    DENTS = [("incisives", "inc", 28, "", 6), ("incisives", "inc", 24, "", 15), ("canines", "can", 26, "", 18),
             ("premieres_premolaires", "pm", 26, "1re", 6), ("deuxiemes_premolaires", "pm", 26, "2e", 15),
             ("molaires", "mol", 32, "", 6), ("molaires", "mol", 30, "", 6), ("molaires", "mol", 28, "", 0)]
    LARGEUR = 304
    PANIERS = [("d100", "100 % Santé", "prix plafonné, entièrement remboursé par la Sécurité sociale et un contrat responsable"),
               ("dmai", "Tarifs maîtrisés", "prix plafonné, un reste à charge est possible selon votre contrat"),
               ("dlib", "Tarifs libres", "prix fixé librement par le dentiste")]
    def panier(v):
        v = v.lower()
        k = "d100" if "100" in v else "dmai" if ("maîtris" in v or "modér" in v) else "dlib" if "libre" in v else None
        assert k, "schéma des dents : panier inconnu " + v
        return k
    def dent(x, w, h, typ):
        # couronne vue de face : collet en haut (contre la gencive), bord qui mord en bas
        P = lambda fx, fy: "%.1f,%.1f" % (x + fx * w, 6 + fy * h)
        cote = "M%s L%s Q%s %s " % (P(.15, 0), P(.85, 0), P(1, .2), P(1, .55))
        fin = " Q%s %s Z" % (P(0, .2), P(.15, 0))
        if typ == "inc":
            bas = "L%s Q%s %s L%s Q%s %s L%s" % (P(1, .9), P(1, 1), P(.86, 1), P(.14, 1), P(0, 1), P(0, .9), P(0, .55))
        elif typ == "can":
            bas = "L%s Q%s %s Q%s %s L%s" % (P(1, .72), P(.75, .88), P(.5, 1), P(.25, .88), P(0, .72), P(0, .55))
        elif typ == "pm":
            bas = "L%s Q%s %s Q%s %s Q%s %s Q%s %s L%s" % (P(1, .75), P(.92, 1), P(.74, 1), P(.6, 1), P(.5, .9), P(.4, 1), P(.26, 1),
                                                         P(.08, 1), P(0, .75), P(0, .55))
        else:
            bas = "L%s Q%s %s Q%s %s Q%s %s Q%s %s Q%s %s Q%s %s L%s" % (P(1, .78), P(1, 1), P(.83, 1), P(.7, 1), P(.66, .92), P(.6, 1), P(.5, 1),
                                                                       P(.4, 1), P(.34, .92), P(.3, 1), P(.17, 1), P(0, 1), P(0, .78), P(0, .55))
        return cote + bas + fin
    def rangee(h, classes, etiquettes):
        x, out, pos = 6.0, [], []
        out.append('<rect class="sd-gencive" x="0" y="0" width="%d" height="11" rx="5.5"/>' % LARGEUR)
        for i, (g, typ, w, sous, ecart) in enumerate(DENTS):
            out.append('<path class="%s" d="%s"/>' % (classes[i], dent(x, w, h, typ)))
            pos.append((x, w, g, sous))
            x += w + ecart
        if etiquettes:
            y = h + 22
            for (x0, w, g, sous) in pos:
                if sous: out.append('<text class="sd-sous" x="%.1f" y="%.1f">%s</text>' % (x0 + w / 2, y - 7, sous))
            for g, nom in (("incisives", "Incisives"), ("canines", "Canine"), ("pm", "Prémolaires"), ("molaires", "Molaires")):
                l = [(x0, w) for (x0, w, gg, s) in pos if gg == g or (g == "pm" and gg.endswith("premolaires"))]
                a0, a1 = l[0][0], l[-1][0] + l[-1][1]
                yy = y
                out.append('<path class="sd-trait" d="M%.1f,%.1f V%.1f H%.1f V%.1f"/>' % (a0 + 2, yy - 4, yy, a1 - 2, yy - 4))
                out.append('<text class="sd-nom" x="%.1f" y="%.1f">%s</text>' % ((a0 + a1) / 2, yy + 13, nom))
        return "".join(out), (h + 50 if etiquettes else h + 10)
    def schema_dents(sd):
        assert not sd.get("a_confirmer"), "schéma des dents : des valeurs restent à confirmer " + str(sd.get("a_confirmer"))
        assert [g for g, _ in GROUPES] == sd["groupes"], "schéma des dents : groupes " + str(sd["groupes"])
        dessin, hh = rangee(44, ["sd-dent"] * len(DENTS), True)
        h = ['<figure class="schema-dents">',
             '<figcaption>Couronnes : le panier selon la dent et le matériau</figcaption>',
             '<p class="sd-aide">Une moitié de mâchoire vue de face, du milieu de la bouche (à gauche) vers le fond (à droite). '
             'Les autres moitiés suivent la même règle.</p>',
             '<svg class="sd-svg" viewBox="0 0 %d %d" role="img" aria-label="Les dents, du milieu de la bouche vers le fond : deux incisives, '
             'une canine, deux prémolaires (la première, puis la deuxième) et trois molaires.">%s</svg>' % (LARGEUR, hh, dessin),
             '<ul class="sd-legende">' + "".join('<li><i class="%s" aria-hidden="true"></i><span><strong>%s</strong> : %s</span></li>' % p for p in PANIERS) + '</ul>']
        for mat, val in sd["materiaux"].items():
            assert set(val) == set(sd["groupes"]), "schéma des dents : " + mat
            cl = [panier(val[d[0]]) for d in DENTS]
            par = []
            for k, nom, _ in PANIERS:
                gs = [lib for g, lib in GROUPES if panier(val[g]) == k]
                if gs: par.append("%s : %s" % (nom, gs[0] if len(gs) == 1 else ", ".join(gs[:-1]) + " et " + gs[-1]))
            texte = ". ".join(par) + "."
            dessin, hh = rangee(34, cl, False)
            h.append('<div class="sd-mat"><p class="sd-mat-nom">%s</p><svg class="sd-svg" viewBox="0 0 %d %d" role="img" aria-label="%s">%s</svg>'
                     '<p class="sd-mat-txt">%s</p></div>' % (mat[:1].upper() + mat[1:], LARGEUR, hh, att(mat + " : " + texte), dessin, texte))
        h.append('</figure>')
        return "\n".join(h)
    REPERE_DENTS = '<div class="schema-dents"></div>'
    for a in articles:
        url = ADRESSE + "guide/" + a["slug"] + "/"
        maj = a.get("maj", AUJ)
        corps = re.sub(r"(<table.*?</table>)", r'<div class="tableau">\1</div>', a["contenu"], flags=re.S)
        # Encart vers le comparateur et WhatsApp : avant la 3e section (ou, à défaut, avant les questions fréquentes)
        avant_faq = corps.split('<section class="faq">')[0]
        pos = [m.start() for m in re.finditer(r"<h2>", avant_faq)]
        ici = pos[2] if len(pos) >= 3 else (len(avant_faq) if '<section class="faq">' in corps else None)
        assert ici is not None, a["slug"] + " : place de l'encart"
        corps = corps[:ici] + encart(a["h1"]) + "\n" + corps[ici:]
        if REPERE_DENTS in corps or a.get("schema_dents"):
            assert a.get("schema_dents") and corps.count(REPERE_DENTS) == 1, a["slug"] + " : schéma des dents (repère et données)"
            corps = corps.replace(REPERE_DENTS, schema_dents(a["schema_dents"]))
        meme = [b for b in articles if b is not a and b["chapitre"] == a["chapitre"]]
        ailleurs = [b for b in articles if b is not a and b["chapitre"] != a["chapitre"]]
        autres = "".join('<li><a href="../%s/"><strong>%s</strong><span>%s</span></a></li>' % (b["slug"], b["h1"], b["description"])
                         for b in (meme + ailleurs[:max(0, 4 - len(meme))]))
        contenu = ('<article>\n%s\n<p class="maj">Mis à jour le %s · Santéo (CAPI FINANCE), courtier en assurance santé depuis 1992. '
                   "Ces informations sont générales : seuls les textes officiels et les documents de votre contrat font foi.</p>\n</article>\n"
                   % (corps, date_fr(maj))) + cta(a["h1"]) + ('\n<section><h2>À lire aussi</h2><ul class="liste">%s</ul></section>' % autres if autres else "")
        ld = {"@context": "https://schema.org", "@graph": [
            {"@type": "Article", "headline": a["h1"], "description": a["description"], "inLanguage": "fr-FR",
             "datePublished": a.get("publie", maj), "dateModified": maj, "mainEntityOfPage": url, "author": editeur, "publisher": editeur},
            {"@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Accueil", "item": ADRESSE},
                {"@type": "ListItem", "position": 2, "name": "Guide de la mutuelle", "item": ADRESSE + "guide/"},
                {"@type": "ListItem", "position": 3, "name": a["h1"], "item": url}]}]
            + ([{"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q["q"], "acceptedAnswer": {"@type": "Answer", "text": q["r"]}}
                                                    for q in a["faq"]]}] if a.get("faq") else [])}
        chap = next(c for c in CHAPITRES if c["id"] == a["chapitre"])
        fil = ('<a href="../../">Accueil</a> › <a href="../">Guide de la mutuelle</a> › <a href="../#%s">%s</a> › <span>%s</span>'
               % (chap["id"], chap["titre"], a["h1"]))
        os.makedirs(os.path.join(SITE, "guide", a["slug"]), exist_ok=True)
        ecrire("guide/%s/index.html" % a["slug"], page_guide("../../", url, a["titre_page"], a["description"], fil, contenu, ld, "article"))
    if articles:
        # Sommaire du guide en catalogue (Fabrice, 12/12/2026 : « Barre de recherche, thèmes, derniers articles… un vrai catalogue
        # d'information avec tous les articles… en conservant le référencement ») : tous les liens restent écrits dans la page
        # (Google les lit comme avant) ; la recherche filtre seulement l'affichage, dans le navigateur.
        def norm(x): return re.sub(r"\s+", " ", unicodedata.normalize("NFD", html.unescape(re.sub(r"<[^>]+>", " ", x))).encode("ascii", "ignore").decode().lower()).strip()
        chaps = [c for c in CHAPITRES if any(a["chapitre"] == c["id"] for a in articles)]
        titre_chap = {c["id"]: c["titre"] for c in CHAPITRES}
        def carte(a, chap_visible=False):
            cles = norm(" ".join([a["h1"], a["description"], a.get("lien", ""), titre_chap[a["chapitre"]]] + re.findall(r"<h2>(.*?)</h2>", a["contenu"])))
            return ('<li data-cles="%s"><a href="%s/">%s<strong>%s</strong><span>%s</span><em class="maj">Mis à jour le %s</em></a></li>' % (
                att(cles), a["slug"], ('<b class="etiq">%s</b>' % titre_chap[a["chapitre"]]) if chap_visible else "", a["h1"], a["description"],
                date_fr(a.get("maj") or a.get("publie") or AUJ)))
        recherche = ('<div class="g-recherche" role="search"><label for="g-q" class="g-lab">Rechercher dans le guide</label>'
                     '<input type="search" id="g-q" placeholder="Ex. : pédiatre, lunettes, résilier, retraite…" autocomplete="off" enterkeyhint="search">'
                     '<p id="g-n" class="g-n" aria-live="polite"></p>'
                     '<p id="g-vide" class="g-vide" hidden>Aucun article ne correspond. Posez votre question à Antony '
                     '<a href="%s" target="_blank" rel="noopener">sur WhatsApp</a> ou dans le tchat, ou <a href="../">comparez les mutuelles</a>.</p></div>\n'
                     % att(wa("Guide de la mutuelle")))
        themes = ('<nav class="g-themes" aria-label="Thèmes du guide"><h2>Les thèmes</h2><ul>%s</ul></nav>\n' % "".join(
            '<li><a href="#%s"><strong>%s</strong><span>%d article%s</span></a></li>' % (
                c["id"], c["titre"], n, "s" if n > 1 else "") for c in chaps for n in [sum(a["chapitre"] == c["id"] for a in articles)]))
        recents = sorted(articles, key=lambda a: (a.get("publie", ""), a["slug"]), reverse=True)[:6]
        derniers = ('<section class="g-derniers"><h2>Derniers articles</h2><ul class="liste g-grille">%s</ul></section>\n'
                    % "".join(carte(a, True) for a in recents))
        liste = "".join('<section class="chapitre" id="%s"><h2>%s</h2><p class="intro-chap">%s</p><ul class="liste g-grille">%s</ul></section>\n' % (
            c["id"], c["titre"], c["intro"], "".join(carte(a) for a in articles if a["chapitre"] == c["id"])) for c in chaps)
        g_js = ('<script>(function(){var q=document.getElementById("g-q");if(!q)return;var n=document.getElementById("g-n"),v=document.getElementById("g-vide"),'
                'ex=document.querySelectorAll(".g-themes,.g-derniers"),ch=document.querySelectorAll("section.chapitre"),'
                'no=function(s){return s.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase().trim()};'
                'function f(){var m=no(q.value).split(/\\s+/).filter(Boolean),t=0;ex.forEach(function(e){e.hidden=m.length>0});'
                'ch.forEach(function(c){var k=0;c.querySelectorAll("li[data-cles]").forEach(function(l){var d=l.getAttribute("data-cles"),'
                'ok=m.every(function(w){return d.indexOf(w)>=0});l.hidden=!ok;if(ok)k++});c.hidden=k===0;t+=k});'
                'n.textContent=m.length?(t?t+" article"+(t>1?"s":"")+" trouvé"+(t>1?"s":""):""):"";v.hidden=!(m.length&&!t)}'
                'q.addEventListener("input",f);q.addEventListener("search",f)})();</script>')
        g_titre = "Guide de la mutuelle santé : comprendre et choisir | Santéo"
        g_desc = "Contrat responsable, Complémentaire santé solidaire, surcomplémentaire, remboursements : les explications simples de Santéo, courtier depuis 1992."
        contenu = ('<div class="catalogue"><h1>Guide de la mutuelle santé</h1>\n<p class="chapo">Des explications simples pour comprendre votre complémentaire santé et '
                   'choisir sans vous tromper, rédigées par Santéo, courtier en assurance santé depuis 1992. %d articles, mis à jour régulièrement.</p>\n'
                   % len(articles)) + recherche + themes + derniers + '<h2 class="g-tous">Tous les articles par thème</h2>\n' + liste + '</div>' + cta("Guide de la mutuelle") + g_js
        ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "Guide de la mutuelle santé", "url": ADRESSE + "guide/",
              "inLanguage": "fr-FR", "publisher": editeur,
              "hasPart": [{"@type": "Article", "headline": a["h1"], "url": ADRESSE + "guide/" + a["slug"] + "/"} for a in articles]}
        # index léger pour la recherche de la page du devis (pilote, 22/12/2026) : titre et phrase d'introduction déjà publiés, mots
        # pour chercher ; chargé seulement à l'ouverture de la recherche. Sans la Complémentaire santé solidaire (décision de Fabrice)
        def _txt(h): return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", h))).strip()
        rg = []
        for a in articles:
            if "solidaire" in a["slug"]: continue
            m = re.search(r'<p class="chapo">(.*?)</p>', a["contenu"], re.S)
            h2 = " ".join(_txt(x) for x in re.findall(r"<h2[^>]*>(.*?)</h2>", a["contenu"], re.S))
            rg.append({"s": a["slug"], "t": a["h1"], "i": _txt(m.group(1)) if m else a["description"],
                       "k": " ".join([a["h1"], a.get("lien", ""), a["description"], h2] + [q["q"] for q in a.get("faq", [])])})
        ecrire("guide/recherche.json", json.dumps(rg, ensure_ascii=False, separators=(",", ":")))
        ecrire("guide/index.html", page_guide("../", ADRESSE + "guide/", g_titre, g_desc,
                                              '<a href="../">Accueil</a> › <span>Guide de la mutuelle</span>', contenu, ld, "website"))
    # ---------- Simulateur de remboursement (Fabrice, 12/11/2026) : maquette/simulateur/ -> /simulateur-remboursement/
    # actes.json : rubriques, actes (base, taux, retenue, prix courant, type de garantie) et sources officielles datées ;
    # calcul.js : le calcul (aussi testé dans Node) ; page.js : l'interface ; explication.html : le texte pour les internautes.
    SIM = json.load(open(S + "/simulateur/actes.json", encoding="utf-8"))
    SRC_SIM = SIM["sources"]
    CHAMPS_SIM = ("nom", "code", "br", "taux", "retenue", "retenue_lib", "prix", "garantie", "optam", "plafond", "forfaits", "note",
                  "br_egal_prix", "secu_non_detaillee", "exemple", "base_ref")
    for r in SIM["rubriques"]:
        assert r["nom"] and r["actes"], "simulateur : rubrique vide"
        for a in r["actes"]:
            assert a["garantie"] in ("pct", "eur", "100s", "integral"), "simulateur : garantie " + a["nom"]
            assert isinstance(a["prix"], (int, float)) and a["prix"] > 0, "simulateur : prix " + a["nom"]
            assert a.get("br", 0) >= 0 and 0 <= a.get("taux", 0) <= 1, "simulateur : base ou taux " + a["nom"]
            assert a["sources"] and all(s in SRC_SIM for s in a["sources"]), "simulateur : source " + a["nom"]
            assert not a.get("a_confirmer"), "simulateur : valeur à confirmer " + a["nom"]
            assert a["garantie"] != "pct" or a.get("br") or a.get("br_egal_prix") or a.get("base_ref"), "simulateur : base manquante " + a["nom"]
    donnees = {"rubriques": [{"nom": r["nom"], "actes": [{k: v for k, v in a.items() if k in CHAMPS_SIM} for a in r["actes"]]}
                             for r in SIM["rubriques"]]}
    sim_url = ADRESSE + "simulateur-remboursement/"
    expl = re.sub(r"(<table.*?</table>)", r'<div class="tableau">\1</div>', open(S + "/simulateur/explication.html", encoding="utf-8").read(), flags=re.S)
    utilisees = [k for k in SRC_SIM if any(k in a["sources"] for r in SIM["rubriques"] for a in r["actes"])]
    sources_html = ('<section class="sources"><h2>Sources</h2><ul>%s</ul></section>' % "".join(
        '<li><a href="%s" target="_blank" rel="noopener">%s</a> (%s)</li>' % (SRC_SIM[k]["url"], SRC_SIM[k]["titre"], SRC_SIM[k]["date"]) for k in utilisees))
    corps = (open(S + "/simulateur/page.html", encoding="utf-8").read()
             .replace("__EXPLICATION__", expl + "\n" + sources_html)
             .replace("__DONNEES__", js(donnees))
             .replace("__CALCUL__", open(S + "/simulateur/calcul.js", encoding="utf-8").read())
             .replace("__PAGEJS__", open(S + "/simulateur/page.js", encoding="utf-8").read()))
    contenu = ('<article>\n%s\n<p class="maj">Bases et taux à jour le %s · Santéo (CAPI FINANCE), courtier en assurance santé depuis 1992. '
               "Simulation indicative : seuls votre tableau de garanties et les décomptes de vos remboursements font foi.</p>\n</article>\n"
               % (corps, date_fr(SIM["maj"]))) + cta("Simulateur de remboursement")
    sim_titre = "Simulateur de remboursement mutuelle et Sécu | Santéo"
    sim_desc = "Calculez le remboursement de la Sécurité sociale et de votre mutuelle, de 100 % à 400 %, pour une consultation, des lunettes, une couronne…"
    assert len(sim_titre) <= 60 and len(sim_desc) <= 155
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "WebApplication", "name": "Simulateur de remboursement Sécurité sociale et mutuelle", "url": sim_url, "inLanguage": "fr-FR",
         "applicationCategory": "FinanceApplication", "operatingSystem": "Tous", "isAccessibleForFree": True, "publisher": editeur,
         "description": sim_desc},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Accueil", "item": ADRESSE},
            {"@type": "ListItem", "position": 2, "name": "Simulateur de remboursement", "item": sim_url}]}]}
    os.makedirs(os.path.join(SITE, "simulateur-remboursement"), exist_ok=True)
    ecrire("simulateur-remboursement/index.html", page_guide("../", sim_url, sim_titre, sim_desc,
                                                            '<a href="../">Accueil</a> › <span>Simulateur de remboursement</span>', contenu, ld, "website"))
    # « Votre devis » (Fabrice, 16/12/2026, par la pilote) : /etude/?e=<référence>, page statique qui lit l'étude par le relais
    # de capisante.fr (la clé du CRM y reste). Jamais indexée, jamais dans le plan du site.
    # Simulateur de l'étude (Fabrice, 21/12/2026) : quelques actes du simulateur du site (bases et taux sourcés), chacun relié
    # au poste de garantie de l'étude qu'il utilise ; seuls les actes dont la lecture de la garantie est sûre
    # Simulateur de l'étude, v2 (Fabrice, 21/12/2026 : « il faut qu'il fasse la totalité ») : tous les soins que les garanties
    # des offres (garanties.json du comparateur) permettent de calculer. (rubrique, nom dans actes.json, libellé, poste, règle,
    # suffixes admis, note). Règles : pct = « X % » de la base ; ref = « X % » d'une base de référence ou forfait ; forfait =
    # « X € » (soin non remboursé par la Sécu) ; tm = ticket modérateur (contrat responsable seulement) ; integral = tout le
    # prix (contrat responsable seulement) ; s100 = 100 % Santé (contrat responsable seulement). Une valeur qui ne suit pas la
    # règle (« +50 % », « 100 € » pour une aide auditive, « incl. opt. »…) : rien n'est calculé, renvoi au tableau de garanties.
    _SIMU_CHOIX = [
        ("Consultations", "Généraliste, secteur 1 (médecin traitant)", "Généraliste, secteur 1", "honoG", "pct", None, ""),
        ("Consultations", "Généraliste, secteur 2 adhérent OPTAM", "Généraliste, secteur 2 OPTAM", "honoG", "pct", None, ""),
        ("Consultations", "Généraliste, secteur 2 non adhérent OPTAM", "Généraliste, secteur 2 non OPTAM", "honoN", "pct", None, ""),
        ("Consultations", "Spécialiste, secteur 1 (orienté par le médecin traitant)", "Spécialiste, secteur 1", "honoO", "pct", None, ""),
        ("Consultations", "Spécialiste, secteur 2 adhérent OPTAM (orienté par le médecin traitant)", "Spécialiste, secteur 2 OPTAM", "honoO", "pct", None, ""),
        ("Consultations", "Spécialiste, secteur 2 non adhérent OPTAM (orienté par le médecin traitant)", "Spécialiste, secteur 2 non OPTAM", "honoN", "pct", None, ""),
        ("Consultations", "Pédiatre, enfant de 2 à 6 ans (secteur 1 ou OPTAM)", "Pédiatre, enfant de 2 à 6 ans", "honoO", "pct", None, ""),
        ("Consultations", "Séance Mon soutien psy (psychologue conventionné)", "Psychologue « Mon soutien psy »", None, "tm", None, ""),
        ("Pharmacie et examens", "Médicament remboursé à 65 %", "Médicament remboursé à 65 % (une boîte)", "pharR", "pct", None, ""),
        ("Pharmacie et examens", None, "Analyses de laboratoire (prise de sang)", None, "tm", None, ""),
        ("Pharmacie et examens", None, "Radiologie sans dépassement", None, "tm", None, ""),
        ("Hospitalisation", "Forfait journalier (par jour, hôpital ou clinique)", "Forfait journalier (par jour)", None, "integral", None, ""),
        ("Hospitalisation", "Chambre particulière (par nuit)", "Chambre particulière (par nuit)", "ch", "forfait", ["j"], ""),
        ("Hospitalisation", "Passage aux urgences sans hospitalisation", "Passage aux urgences", None, "integral", None, ""),
        ("Dentaire", "Consultation chez le dentiste", "Consultation chez le dentiste", "dentS", "pct", None, ""),
        ("Dentaire", "Détartrage", "Détartrage", "dentS", "pct", None, ""),
        ("Dentaire", "Soin d'une carie, une face (plus de 26 ans)", "Soin d'une carie", "dentS", "pct", None, ""),
        ("Dentaire", "Dévitalisation d'une molaire (1 à 26 ans)", "Dévitalisation d'une molaire (moins de 27 ans)", "dentS", "pct", None, ""),
        ("Dentaire", "Couronne zircone sur molaire (100 % Santé)", "Couronne 100 % Santé (molaire, zircone)", None, "s100", None, ""),
        ("Dentaire", "Couronne céramo-métallique, 2e prémolaire (tarif maîtrisé)", "Couronne à tarif maîtrisé", "dent", "pct", None,
         "Les plafonds dentaires annuels de chaque contrat ne sont pas comptés ici."),
        ("Dentaire", "Couronne céramo-métallique, molaire (tarif libre)", "Couronne sur une molaire (tarif libre)", "dent", "pct", None,
         "Le dentiste fixe son prix. Les plafonds dentaires annuels de chaque contrat ne sont pas comptés ici."),
        ("Dentaire", "Implant : pose de l'implant", "Implant (pose)", "imp", "forfait", ["", "impl"], ""),
        ("Dentaire", "Implant : couronne posée sur l'implant", "Couronne sur implant", "dent", "pct", None, ""),
        ("Dentaire", "Soins des gencives (parodontie) non remboursés", "Soins des gencives (parodontie)", "paro", "forfait", ["an", "acte"], ""),
        ("Dentaire", "Orthodontie, un semestre (traitement commencé avant 16 ans)", "Orthodontie enfant (un semestre)", "orthR", "pct", None, ""),
        ("Dentaire", "Orthodontie adulte, un semestre (non remboursée par la Sécurité sociale)", "Orthodontie adulte (un semestre)", "orthN", "ref", ["", "sem"], ""),
        ("Optique", "Lunettes hors 100 % Santé, verres simples (monture et 2 verres)", "Lunettes, verres simples (hors 100 % Santé)", "opt", "forfait", [""], ""),
        ("Optique", "Lentilles non remboursées par la Sécurité sociale (par an)", "Lentilles non remboursées (par an)", "lentR", "forfait", ["", "an"], ""),
        ("Audition", "Aide auditive 100 % Santé, 20 ans et plus (par oreille)", "Aide auditive 100 % Santé (par oreille)", None, "s100", None, ""),
        ("Audition", "Aide auditive hors 100 % Santé, 20 ans et plus (par oreille)", "Aide auditive hors 100 % Santé (par oreille)", "aud", "pct", None, ""),
        ("Médecines douces", "Ostéopathe (par séance)", "Ostéopathe (une séance)", "md", "forfait", ["", "s", "an"], ""),
    ]
    # deux soins sans fiche dans actes.json : la base est le prix payé (pas de dépassement), taux de la Sécurité sociale
    # (biologie 60 %, radiologie 70 %), participation forfaitaire de 2 € ; le visiteur tape le montant de sa facture
    _HORS = {"Analyses de laboratoire (prise de sang)": dict(prix=30, br_egal_prix=True, taux=0.6, retenue=2,
                 note="Indiquez le montant de votre facture du laboratoire. La participation forfaitaire de 2 € reste à votre charge."),
             "Radiologie sans dépassement": dict(prix=40, br_egal_prix=True, taux=0.7, retenue=2,
                 note="Indiquez le montant de votre facture, sans dépassement d'honoraires (acte de moins de 120 €). La participation forfaitaire de 2 € reste à votre charge.")}
    _ix = {a["nom"]: a for r in SIM["rubriques"] for a in r["actes"]}
    def _simu(rub, n, lib, po, rg, suf, no):
        a = _ix[n] if n else _HORS[lib]
        d = dict(rub=rub, nom=lib, poste=po, regle=rg, prix=a["prix"], br=a.get("br", 0), taux=a.get("taux", 0),
                 retenue=a.get("retenue", 0), note=" ".join(x if x[-1] in ".!?" else x + "." for x in (a.get("note", "").strip(), no) if x))
        if a.get("br_egal_prix"): d["bep"] = True
        if a.get("base_ref"): d["base"] = a["base_ref"]
        if a.get("plafond") and rg == "s100": d["plafond"] = a["plafond"]
        if suf is not None: d["suf"] = suf
        return d
    SIMU_ETUDE = {"actes": [_simu(*c) for c in _SIMU_CHOIX]}
    os.makedirs(os.path.join(SITE, "etude"), exist_ok=True)
    # moments où Antony n'est pas disponible (liste donnée par la pilote ; jour et heure seulement, aucune donnée de client)
    _ind = json.load(open(S + "/etude/indispo-antony.json", encoding="utf-8"))
    assert isinstance(_ind, list) and all(isinstance(x, str) and re.fullmatch(r"\d{4}-\d\d-\d\dT\d\d:\d\d(/\d\d:\d\d)?", x) for x in _ind), "indispo-antony.json : liste de « AAAA-MM-JJTHH:MM » ou « AAAA-MM-JJTHH:MM/HH:MM »"
    ecrire("etude/indispo-antony.json", json.dumps(_ind))
    ecrire("etude/index.html", open(S + "/etude/page.html", encoding="utf-8").read()
           .replace("__ETUDE_API__", ETUDE_API).replace("__WA__", WA_NUMERO)
           .replace("/*__SIMU__*/null", js(SIMU_ETUDE))
           .replace("__TG__", js({"base": "../images/tg/", "produits": TG, "zones": TGZ}))
           # APRIL et API SANTÉ (APICIL) dans le choix des 3 offres (Fabrice, 18/12/2026 : « tu dois ajouter toutes les compagnies ») :
           # adresses des relais de Santéo, garanties APRIL telles que le comparateur du site les construit
           .replace("__RELAIS__", js({"apicil": APICIL if SITE else "", "april": APRIL_URL if SITE else "", "ordre": APRIL_ORDRE,
                                      "resp": APRIL_DATA["resp"], "noms": _noms, "gamme": _GA, "extras": _EA})))
    # Catalogue des produits, lu par l'espace admin du CRM ; /admin renvoie vers la page de réglages du CRM (connexion du CRM)
    ecrire("catalogue.json", json.dumps(dict(CATALOGUE, version=AUJ), ensure_ascii=False, indent=1))
    os.makedirs(os.path.join(SITE, "admin"), exist_ok=True)
    ecrire("admin/index.html", renvoi(ADMIN, "Espace admin | Santéo", "Espace admin de Santéo :", "noindex, nofollow") if ADMIN else
           ('<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '<meta name="robots" content="noindex, nofollow">\n<title>Espace admin | Santéo</title>\n</head>\n'
            '<body style="font-family:system-ui,sans-serif;margin:2rem;color:#0f2430;background:#fff">\n'
            '<p>L\'espace admin de Santéo sera bientôt ouvert ici. <a href="../">Retour au comparateur</a></p>\n</body>\n</html>\n'))
    # Anciennes adresses de l'ancien site que Google connaît (maquette/renvois.json) : une petite page de renvoi immédiat à la
    # même adresse, vers la page la plus proche du nouveau site, pour que Google y reporte la place gagnée au lieu d'une erreur 404.
    slugs = {a["slug"] for a in articles}
    for ancienne, cible in json.load(open(S + "/renvois.json", encoding="utf-8"))["renvois"].items():
        assert re.fullmatch(r"/(actu|question|devis)/[a-z0-9-]*", ancienne), "renvoi : ancienne adresse " + ancienne
        m = re.fullmatch(r"/(guide/(?:([a-z0-9-]+)/)?)?", cible)
        assert m and (not m.group(2) or m.group(2) in slugs), "renvoi : page cible absente " + cible
        fichier = ancienne[1:] + ("index.html" if ancienne.endswith("/") else ".html")
        os.makedirs(os.path.dirname(os.path.join(SITE, fichier)), exist_ok=True)
        ecrire(fichier, renvoi(ADRESSE + cible[1:], "Page déplacée | Santéo", "Cette page a été déplacée.",
                               "index, follow" if EN_LIGNE else "noindex, nofollow", canonique=True))
    ecrire("robots.txt", ("User-agent: *\nAllow: /\nSitemap: %ssitemap.xml\n" % ADRESSE) if EN_LIGNE else "User-agent: *\nDisallow: /\n")
    pages = [(ADRESSE, AUJ)] + ([(ADRESSE + "guide/", max(a.get("maj", AUJ) for a in articles))] if articles else []) \
            + [(ADRESSE + "guide/" + a["slug"] + "/", a.get("maj", AUJ)) for a in articles] + [(sim_url, SIM["maj"])]
    ecrire("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
           + "".join('  <url><loc>%s</loc><lastmod>%s</lastmod></url>\n' % p for p in pages) + '</urlset>\n')
    print("site", "EN LIGNE" if EN_LIGNE else "de test", ":", SITE, len(page.encode()), "octets ;",
          "envoi vers le CRM" if ENVOI else ("repli " + REPLI if REPLI else "aucun envoi"))
