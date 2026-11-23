"""Masque des bords de la carte en couleur (retours du 16/11) : `bord-couleur.png` à la racine.

Le calque couleur s'arrête avant le dessin au trait, sur un bord irrégulier de lavis : vers les bords, on passe
de la couleur au trait, puis au papier. Le masque est étiré sur toute la carte (A et B ont le même format),
l'opaque garde la couleur, le transparent la retire. Relancer : python3 outils/bord-couleur.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

W, H = 960, 717            # format des cartes (3200 x 2389), réduit : le masque est flou, l'étirer ne se voit pas
GRAINE = 16112026
rng = np.random.default_rng(GRAINE)


def bruit(cellules):
    """Bruit doux : une grille aléatoire agrandie en bicubique, entre -1 et 1."""
    g = rng.random((cellules, round(cellules * H / W) + 1)).astype(np.float32)
    im = Image.fromarray((g * 255).astype(np.uint8).T).resize((W, H), Image.BICUBIC)
    return np.asarray(im, np.float32) / 127.5 - 1


y, x = np.mgrid[0:H, 0:W].astype(np.float32)
# Distance au bord la plus proche, en fraction de la largeur ; coins arrondis par un minimum adouci.
d = np.stack([x, W - 1 - x, y, H - 1 - y]) / W
k = 60
bord = -np.log(np.exp(-k * d).sum(0)) / k

# Le contour de la couleur : vers 11 % du bord, qui ondule largement (grandes baies et caps) et frange en petit.
contour = .11 + .035 * bruit(6) + .015 * bruit(17) + .006 * bruit(48)
largeur = .045 + .015 * bruit(9)                    # fondu plus ou moins large selon l'endroit, comme l'eau qui sèche
t = np.clip((bord - contour) / largeur + .5, 0, 1)
alpha = t * t * (3 - 2 * t)

a = Image.fromarray((alpha * 255).astype(np.uint8), 'L').filter(ImageFilter.GaussianBlur(2))
# Les masques CSS lisent la transparence (mask-mode: alpha), pas la luminance : encre noire, opacité = alpha.
im = Image.new('LA', (W, H)); im.putalpha(a)
sortie = Path(__file__).resolve().parent.parent / 'bord-couleur.png'
im.save(sortie, optimize=True)
print(sortie, im.size, sortie.stat().st_size, 'octets')
