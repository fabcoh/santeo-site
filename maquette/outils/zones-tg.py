"""Zones du zoom dans les tableaux de garanties officiels (Fabrice, 26-27/12/2026, via la pilote le 29/12 : « En affichant en
capture plus gros la partie qui l'intéresse exemple le dentaire / Zoom Dentaire _ Optique _ Hospi _ Honoraires / Cela agrandi
cette partie Zoome »).

Lit la position des titres de rubrique (HOSPITALISATION, SOINS COURANTS, OPTIQUE, DENTAIRE…) dans le PDF officiel de chaque page
(pdftotext -bbox), et écrit maquette/garanties-zones.json : { image: { poste: [haut, bas, gauche] } } en fractions de la hauteur de la page
(l'image .webp est le rendu de la page entière). Une rubrique va de son titre au titre suivant. Rien trouvé : pas de zone, la page
affiche alors le tableau entier. À relancer après tout ajout de page :
    python3 -I maquette/outils/zones-tg.py maquette /home/user/fabcoh/santeo-tarifs
"""
import json, re, subprocess, sys, html, unicodedata

M, T = sys.argv[1], sys.argv[2]
TG = json.load(open(M + "/garanties-officielles.json", encoding="utf-8"))
POSTES = {"hosp": r"HOSPITALISATION|HOSPITALISATIONS?", "hono": r"SOINS|HONORAIRES|MEDECINE|MEDECINES", "opt": r"OPTIQUE",
          "dent": r"DENTAIRE|DENTAIRES"}


def sans_accent(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")


def mots(pdf, page):
    x = subprocess.run(["pdftotext", "-f", str(page), "-l", str(page), "-bbox", pdf, "-"], capture_output=True, text=True).stdout
    pg = re.search(r'<page width="([\d.]+)" height="([\d.]+)"', x)
    if not pg:
        return None, []
    W, H = float(pg.group(1)), float(pg.group(2))
    r = []
    for m in re.finditer(r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)<', x):
        r.append((float(m.group(1)) / W, float(m.group(2)) / H, float(m.group(4)) / H, html.unescape(m.group(5))))
    return (W, H), r


def titres(ws):
    """Titres de rubrique : mot en capitales (5 lettres ou plus), dans le tiers gauche de la page, premier de sa ligne."""
    t = []
    for x0, y0, y1, w in ws:
        s = re.sub(r"\(\d+\)$", "", sans_accent(w)).strip(".:*()")
        if len(s) < 5 or s.upper() != s or not s.isalpha() or x0 > .5:
            continue
        if any(abs(o[1] - y0) < .004 and o[0] < x0 - .002 for o in ws):
            continue
        t.append((y0, y1, s, x0))
    t.sort()
    # mots d'un même titre sur la même ligne : un seul titre
    r = []
    for y0, y1, s, x0 in t:
        if r and abs(r[-1][0] - y0) < .004:
            r[-1] = (r[-1][0], r[-1][1], r[-1][2] + " " + s, r[-1][3])
        else:
            r.append((y0, y1, s, x0))
    return r


Z = {}
for code, vues in TG.items():
    for v in vues:
        if v["img"] in Z or not v.get("pdf"):
            continue
        pdf = T + "/docs/" + v["pdf"].split("/")[-1]
        try:
            _, ws = mots(pdf, v["page"])
        except Exception:
            continue
        tt = titres(ws)
        z = {}
        for i, (y0, y1, s, x0) in enumerate(tt):
            for k, rx in POSTES.items():
                if k not in z and re.match(r"^(" + rx + r")\b", s):
                    # fin : le titre suivant d'une autre rubrique (un même titre répété en tête de colonnes ne coupe pas)
                    nx = [u for u in tt[i + 1:] if not re.match(r"^(" + rx + r")\b", u[2]) and u[0] - y0 > .02]
                    bas = nx[0][0] if nx else max(w[2] for w in ws) + .01
                    if bas - y0 > .04:
                        # bord gauche : le plus à gauche des mots de la rubrique (marge de la page retirée), au plus 30 %
                        g = min([w[0] for w in ws if y0 - .005 <= w[1] <= bas] + [x0])
                        z[k] = [round(max(0, y0 - .012), 4), round(min(1, bas - .01), 4), round(max(0, min(.3, g - .015)), 4)]
        if z:
            Z[v["img"]] = z
json.dump(Z, open(M + "/garanties-zones.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0, sort_keys=True)
print(len(Z), "pages avec zones")
