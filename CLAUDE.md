# Champagne Lejeune — site vitrine

Site statique (HTML/CSS/JS sans framework ni build) pour Champagne Lejeune Père & Fils.
Le site à la racine est le concept 2, « Le carnet de la maison » (vue cavalière), retenu par le client le 14/11
et enrichi des bouteilles du concept 4. Tout le travail préparatoire est dans `archive-travail/`.

## Lancer

```sh
make                      # lance serveur.py et ouvre le navigateur (PORT=8011 pour changer de port)
python3 serveur.py        # http://localhost:8001, sans cache navigateur
```

`python3 -m http.server` marche aussi, mais son cache heuristique peut resservir une ancienne page.

## Structure

- `index.html`, `style.css`, `app.js` — le site. `favicon.svg` = monogramme L, proposition A du 16/11
  (B et C dans `docs/favicon/`, réglage « Favicon »).
- `carte-a-trait*.webp`, `carte-b-trait*.webp` — les deux illustrations de la carte (trait) ; `grain.png`,
  `tache-1..3.png` — texture du papier et masques des taches ; `bord-couleur.png` — bord de lavis du calque couleur
  (refait par `outils/bord-couleur.py`).
- `shared/` — `data.js` (`window.LEJEUNE` : cuvées, actualités, maison, contact ; chemins relatifs à la racine),
  `declinaison.js` (`html[data-declinaison]`, `?d=`), `photos/` (photos notées ≥ 6, réduites à 1800px),
  `bouteilles/` (détourages des 5 cuvées), `labels/` (logos HVE, VDC, Vignerons Indépendants ; voir `SOURCES.md`),
  `illustrations/` (dessins générés d'après les photos, avec `SOURCES.md`).
- `outils/images-web.py` — versions WebP des photos (`shared/photos/web/`), de la carte et des dessins ; **à relancer après l'ajout
  d'une photo** (`L.photoSet()` suppose que les trois tailles existent).
- `docs/` — `retours-client.md` (14/11), `retours-iteration-15-11.md` (15/11, avec audit accessibilité /
  performances et « Points ouverts »), `retours-iteration-16-11.md` (16/11 : bords de la carte en couleur, favicon ; propositions de
  favicon dans `docs/favicon/`, à comparer avec `comparer.html`), `configuration.md` (configuration par défaut), `ETUDE-DE-CAS.md` (résumé du
  processus de création : besoin, brief, inspirations, concepts, retours client).
- `PRODUCT.md` — contexte produit. Contrats de direction (Impeccable) dans `.impeccable/surfaces/`.
- `wordpress/` — WordPress local (`make wp`, http://localhost:8082) et son thème sur mesure ; voir `wordpress/README.md`. La racine reste
  la source du design : après un changement de CSS, JS ou données, `make theme`. Un changement de texte ou de structure dans
  `index.html`, `PAGES` ou `fiche()` est à reporter dans `front-page.php` ou `pages/*.php`.

## Fonctionnement

Lieux : maison, pressoir, `cuvees`, parcelles, venir, `actualites` (les anciennes adresses `#cave` et `#kiosque`
sont redirigées). Les états sont adressables par le hash (lieu ouvert, fiche…). La page des cuvées et ses fiches
s'ouvrent en grand (`body.is-large`) ; dans la fiche, la bouteille monte en fondu
(`fiche-monte`), puis les dessins (`fiche-fond`), les textes restent fixes,
sans View Transitions (retirées le 30/12, trop brusques).

- `reglages.js` = bandeau de réglages d'essai (bouton « Réglages », masqué par défaut, ou `?reglages=ouvert` ;
  chaque réglage s'ajoute par `REGLAGES.option({ groupe, id, titre, choix, defaut, appliquer })`,
  `?<id>=<valeur>` dans l'adresse ; valeurs par défaut = `docs/configuration.md`).
- `essais.js` = réglages d'apparence (polices, tailles, titre, monogramme, bouteilles et fond de leur
  liste, indications Verzy / Ambonnay) posés en variables CSS / `data-*` sur `<html>`.
- `app.js` garde ceux qui changent le comportement : la carte en deux illustrations (`CARTES.a` / `CARTES.b`,
  positions de chaque lieu, directions, basculées en direct), l'unique actualité punaisée (titre court, emplacement fixe `affichette` ; sous WordPress, `L.PUNAISE`), le mode de la carte
  (`data-carte-mode` : `couleur` = calque couleur + lieu ouvert intensifié par `accentuer()`, `devoiler` = taches
  puis `reveler()`).
- Choix fixés le 29/12, sans réglage : fond des pages Ivoire (`--fond-page`), encadrés blancs avec ombre, points recouverts
  par la page ouverte. Mobile : en-tête fixe avec « Menu » à gauche du titre (`.menu-bouton`, ouvre la légende), barre du
  bas « Le domaine · Venir ».
- Focus et accessibilité (`app.js`) : `rendreInerte()` met hors d'atteinte ce qui est recouvert (fenêtre, page mobile),
  `rendreFocus()` revient à l'élément qui a ouvert la page ; tout nouvel élément plein écran doit y passer.
- Pages légales (`mentions`, `confidentialite`, `cookies`) dans `ANNEXES` : ouvertes comme les lieux, sans repère
  sur la carte.

## Archive de travail (`archive-travail/`)

Instantané du travail préparatoire, structure d'origine conservée pour que les chemins relatifs marchent encore
(servir le dossier `archive-travail/` ou la racine, puis ouvrir les pages) :

- `index.html`, `css/`, `js/`, `DESIGN.md` — l'ancien site « Champagne Lejeune v3 - Cinema » (projet Claude Design
  `a951a967-0355-43c1-9d75-42f4f409f6de`).
- `accueil/` — premiers tests de génération (trois pages d'accueil ; `accueil/index.html` passe de l'une à l'autre).
- `assets/` — photos sources : `photos-site/` (photos de la famille retouchées, notes dans `CATALOGUE.md`,
  originaux dans `_originaux/`), détourages de bouteilles `Champagne-Lejeune-P&F---*.png`.
- `design-inspiration/` — bibliothèque d'inspirations (`index.html`, `data.js`, `concepts.md`) ; avis de
  l'utilisateur exportés dans `avis.js` (`window.AVIS`) — le lire pour connaître ses goûts.
- `concepts/` — les cinq concepts (`<n>-<nom>/`), `comparer.html` (coquille : touches 1–5, `d`, `m`),
  `pop/`, `shared/` (copie d'origine), `_outils/derives.py` (refait photos réduites, détourages, teintes ; écrit
  dans `archive-travail/concepts/shared/` — recopier vers `shared/` à la racine si besoin). Le dossier garde son
  propre dépôt git (`concepts/.git`, remote `champagne-lejeune-concepts`).

## Conventions

- Textes du site en français.
- Pas de dépendances externes hormis Google Fonts.
- Reprendre les valeurs du design plutôt que d'en inventer.

## À faire

- WordPress : étapes 1 (installation), 2 (thème à l'identique), 3 (actualités et cuvées, ACF) et 4 (pages et coordonnées) faites le 30/12.
  Suite : langues (Polylang), formulaire, mise en ligne chez Ionos. Le pressoir attend l'avis de la famille.
- Performances faites le 30/12, accessibilité le 29/12 (détail et restes dans `docs/retours-iteration-15-11.md`) ; points en suspens dans la section « Points ouverts » du même document.
- Contenus à vérifier avec la famille : liste dans `TODO.md` (plus aucune mention « à confirmer » sur le site ni dans l'administration, 30/12).
