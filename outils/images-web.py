"""Images allégées pour le web (performances, 30/12) : WebP en plusieurs tailles, à partir des originaux gardés à côté.

- photos citées dans app.js, data.js et index.html : shared/photos/web/<nom>-600|900|1200.webp
- carte en couleur (A et B) : shared/illustrations/<nom>-1600|2400|3200.webp
- carte au trait (A et B) : carte-<a|b>-trait-2400.webp à la racine (1600 et 3200 existaient déjà)
- dessins des pages : shared/illustrations/<nom>.webp

À relancer après l'ajout d'une photo :  python3 outils/images-web.py   (ne fait que ce qui manque ;
--tout refait tout, un ou plusieurs mots refont les fichiers dont le nom les contient, ex. feuille)
"""
import re
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image, ImageOps

RACINE = Path(__file__).resolve().parent.parent
ILL = RACINE / 'shared/illustrations'
PHOTOS = RACINE / 'shared/photos'
CUVEES = ['brut-reserve', 'demi-sec', 'grande-reserve', 'millesime', 'rose']


def convertir(tache):
    source, sortie, largeur, qualite, niveaux = tache
    im = ImageOps.exif_transpose(Image.open(source))
    im = im.convert('RGBA' if 'A' in im.getbands() else 'RGB')
    if largeur and largeur < im.width:
        im = im.resize((largeur, round(im.height * largeur / im.width)), Image.LANCZOS)
    if niveaux:  # trait : c'est la transparence qui pèse, on la ramène à quelques niveaux
        pas = 255 / (niveaux - 1)
        im.putalpha(im.getchannel('A').point([round(round(v / pas) * pas) for v in range(256)]))
    im.save(sortie, 'WEBP', quality=qualite, method=6)
    return f'{sortie.relative_to(RACINE)} : {sortie.stat().st_size // 1024} Ko'


def taches():
    code = ''.join((RACINE / f).read_text() for f in ('app.js', 'shared/data.js', 'index.html'))
    for p in sorted(PHOTOS.glob('*.jpg')):
        if re.search(rf'\b{re.escape(p.stem)}\b(?!-[a-z])', code):
            for w in (600, 900, 1200):
                yield p, PHOTOS / 'web' / f'{p.stem}-{w}.webp', w, 80, 0
    for nom in ('carte-a-domaine', 'carte-b-facade'):
        for w in (1600, 2400, 3200):
            yield ILL / f'{nom}.jpg', ILL / f'{nom}-{w}.webp', w, 80, 0
    for lettre, nom in (('a', 'carte-a-domaine'), ('b', 'carte-b-facade')):
        yield ILL / f'{nom}-trait.png', RACINE / f'carte-{lettre}-trait-2400.webp', 2400, 75, 16
    # Largeurs : environ deux fois la taille affichée.
    dessins = {'pressoir': 1024, 'caisse': 400}
    dessins.update({f'feuille-{c}': 640 for c in CUVEES})
    dessins.update({f'grappe-{c}': 400 for c in CUVEES})
    for nom, w in dessins.items():
        yield ILL / f'{nom}.png', ILL / f'{nom}.webp', w, 82, 32
    # Dessins par défaut d'une nouvelle cuvée : la feuille et la grappe d'origine, dorées.
    for nom, w in (('feuille', 640), ('grappe', 400)):
        yield ILL / f'{nom}.png', ILL / f'{nom}-nature.webp', w, 82, 32


if __name__ == '__main__':
    (PHOTOS / 'web').mkdir(exist_ok=True)
    liste = [t for t in taches() if '--tout' in sys.argv or not t[1].exists()
             or any(mot in t[1].name for mot in sys.argv[1:])]
    with ProcessPoolExecutor(max_workers=4) as ex:
        for ligne in ex.map(convertir, liste):
            print(ligne)
