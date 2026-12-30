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
- `inc/contenu.php` — d'où vient le contenu (`lejeune_contenu()`) et ce qui est transmis à `app.js` (`window.LEJEUNE`).
- `inc/affichage.php` — morceaux communs : adresses, photos, en-tête et pied de page.
- `donnees/contenu-initial.json` — copie de `shared/data.js`, faite par `make theme`.
- `site/` — copie de la racine, ignorée par git. **Ne rien y modifier.**

Le contenu n'est pas encore modifiable depuis l'administration : c'est l'étape 3.
