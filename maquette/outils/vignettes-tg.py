"""Vignettes des tableaux de garanties (Fabrice, 17/12/2026 : « on laisse les minis vignettes… tu afficheras tous les tableaux
au niveau du debut du tableau des garanties »).

Pour chaque page de maquette/images-site/tg/*.webp, cherche le haut du tableau (première ligne dont un trait sombre continu
dépasse 40 % de la largeur : bordure ou bande colorée) et son bord gauche, puis enregistre le coin haut-gauche recadré dans
maquette/images-site/tg/v/ (même nom). À relancer après tout ajout de page :
    python3 -I maquette/outils/vignettes-tg.py maquette/images-site/tg
"""
import os, sys
import numpy as np
from PIL import Image

L, H = 640, 500          # taille d'une vignette (rapport de la fenêtre : 1,28)
# Pages où la recherche automatique s'arrête sur un bandeau de titre : coin du tableau donné à la main (fractions de la page)
A_LA_MAIN = {"alptis-santeselect-p3.webp": (.045, .11), "alptis-santeselect-p4.webp": (.055, .08),
             "alptis-santeselect-p5.webp": (.055, .08)}


def plus_long(ligne):
    best = cur = 0
    for v in ligne:
        cur = cur + 1 if v else 0
        best = max(best, cur)
    return best


def debut_tableau(im):
    a = np.asarray(im.convert("L")) / 255.0
    h, w = a.shape
    sombre = a < 0.93
    for y in range(int(h * .02), h):
        if plus_long(sombre[y]) > w * 0.4:
            bande = sombre[y:y + int(h * .25)].mean(axis=0)
            x = next((i for i in range(w) if bande[i] > 0.05), 0)
            return x, y
    return 0, 0


def vignette(src, dst):
    im = Image.open(src).convert("RGB")
    w, h = im.size
    m = A_LA_MAIN.get(os.path.basename(src))
    x0, y0 = (int(m[0] * w), int(m[1] * h)) if m else debut_tableau(im)
    lw = int(w * (0.5 if h > w else 0.42)); lh = int(lw * H / L)
    x = max(0, min(x0 - int(w * .01), w - lw)); y = max(0, min(y0 - int(h * .01), h - lh))
    im.crop((x, y, x + lw, y + lh)).resize((L, H), Image.LANCZOS).save(dst, "WEBP", quality=80)


if __name__ == "__main__":
    d = sys.argv[1]; out = os.path.join(d, "v"); os.makedirs(out, exist_ok=True)
    for f in sorted(os.listdir(d)):
        if f.endswith(".webp"):
            vignette(os.path.join(d, f), os.path.join(out, f))
            print(f)
