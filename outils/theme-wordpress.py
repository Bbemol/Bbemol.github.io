"""Copie le site (racine du dépôt) dans le thème WordPress, dossier `site/` : styles, scripts, carte, images.

La racine reste la seule source du design : on ne modifie rien dans `site/`, qui n'est pas suivi par git.
Écrit aussi `donnees/contenu-initial.json`, le contenu de shared/data.js, lu par les gabarits PHP.

    python3 outils/theme-wordpress.py      (ou : make theme)
"""
import json
import shutil
import subprocess
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
THEME = RACINE / 'wordpress/wp-content/themes/champagne-lejeune'
MOTIFS = [
    'app.js', 'essais.js', 'reglages.js', 'style.css', 'favicon.svg', '*.png', 'carte-*.webp', 'docs/favicon/*.svg',
    'shared/photos/web/*.webp', 'shared/bouteilles/*.webp', 'shared/labels/*.png', 'shared/labels/*.jpg',
    'shared/illustrations/*.webp',
]
LIRE = """
global.window = {};
require(process.argv[1]);
const { CUVEES, RENE_LOUIS, ACTUALITES, MAISON, CONTACT } = window.LEJEUNE;
console.log(JSON.stringify({ CUVEES, RENE_LOUIS, ACTUALITES, MAISON, CONTACT }));
"""

copies = 0
for motif in MOTIFS:
    for source in RACINE.glob(motif):
        cible = THEME / 'site' / source.relative_to(RACINE)
        if cible.exists() and cible.stat().st_mtime >= source.stat().st_mtime and cible.stat().st_size == source.stat().st_size:
            continue
        cible.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, cible)
        copies += 1

contenu = json.loads(subprocess.check_output(['node', '-e', LIRE, str(RACINE / 'shared/data.js')]))
sortie = THEME / 'donnees/contenu-initial.json'
sortie.parent.mkdir(exist_ok=True)
sortie.write_text(json.dumps(contenu, ensure_ascii=False, indent=2) + '\n')
print(f'Thème à jour : {copies} fichier(s) copié(s).')
