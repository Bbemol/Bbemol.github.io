# Champagne Lejeune — WordPress

WordPress local (Docker) avec le thème `champagne-lejeune`, qui reprend le site statique de la racine du dépôt.

## Lancer

```sh
make wp        # depuis la racine : copie le site dans le thème, démarre WordPress, l'installe la première fois
make theme     # recopie seulement le site dans le thème (après une modification du CSS, d'app.js ou de data.js)
make wp-stop   # arrête WordPress, en gardant la base
```

- Site : http://localhost:8082
- Administration : http://localhost:8082/wp-admin — `admin` / `admin` (développement seulement, jamais en ligne)
- WP-CLI, depuis `wordpress/` : `docker compose run --rm cli wp <commande>`

## Thème (`wp-content/themes/champagne-lejeune/`)

- `front-page.php` — la structure de la page, celle d'`index.html`. **À reporter à la main** si `index.html` change.
- `pages/*.php` — le texte de chaque lieu et la fiche d'une cuvée, équivalents de `PAGES` et `fiche()` dans `app.js`.
  Ils sont écrits dans `#contenus` (masqué) ; `app.js` déplace leur contenu dans le carnet à l'ouverture (`poserPage()`).
- `inc/types.php` — ce que gère la famille : `actualite`, `cuvee` et `lieu` (une entrée par page du site, ni ajout ni suppression).
- `inc/champs.php` — leurs champs (ACF, déclarés en PHP), les dessins au choix (`lejeune_dessins()`) et la règle « une seule punaisée ».
- `inc/champs-pages.php` — les champs de chaque page, reconnue par sa métadonnée `_lejeune_page` ; lus dans les gabarits par `lejeune_page( 'maison' )( 'chapo' )`.
- `inc/contenu.php` — d'où vient le contenu (`lejeune_contenu()`) et ce qui est transmis à `app.js` (`window.LEJEUNE`).
- `inc/affichage.php` — morceaux communs : adresses, photos, en-tête et pied de page.
- `donnees/contenu-initial.json` — copie de `shared/data.js`, faite par `make theme` ; `donnees/importer.php` en reprend les cuvées, les
  actualités et les pages au premier lancement, sans jamais toucher à un contenu existant.
- `site/` — copie de la racine, ignorée par git. **Ne rien y modifier.**

## Ce qui se modifie dans l'administration

- **Actualités** : ajout, retrait, photo ou bouteille, lien, punaise sur la carte (une seule à la fois, titre court de 30 caractères).
  La plus récente s'affiche en premier.
- **Cuvées** : ajout, retrait, ordre, photo de la bouteille, textes, feuille et grappe au choix.
- **Pages du site** : textes et photos de la maison et des parcelles, coordonnées et points de retrait (« Venir au domaine », repris partout),
  introductions des cuvées et des actualités, pages légales, noms sur la carte. Un champ vide n'est pas affiché.
- Le pressoir : seul son nom sur la carte se modifie, en attendant la décision de la famille (`TODO.md`).
- Pas encore : les langues (étape 5) et l'envoi du formulaire (étape 6).
