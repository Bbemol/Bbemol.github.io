# Champagne Lejeune

Site vitrine de Champagne Lejeune Père & Fils, propriétaires-récoltants à Villers-Marmery depuis 1684.

**Voir le site : https://bbemol.github.io/**

## Lancer en local

Site statique, sans installation ni build :

```sh
make              # lance le serveur et ouvre le navigateur
make PORT=8011    # sur un autre port
```

Sans `make` : `python3 serveur.py`, puis ouvrir http://localhost:8001 (serveur sans cache navigateur ; `python3 -m http.server` marche aussi).

## Contenu

- `index.html`, `style.css`, `app.js` — le site (« Le carnet de la maison » : une carte dessinée du domaine)
- `essais.js`, `reglages.js` — réglages d'apparence et bandeau d'essai (masqué par défaut)
- `shared/` — données (`data.js`), photos, bouteilles, illustrations, logos
- `docs/` — retours client, configuration retenue, étude de cas
- `archive-travail/` — ancien site, concepts explorés, sources photos et bibliothèque d'inspirations
