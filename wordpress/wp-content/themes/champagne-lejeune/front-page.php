<?php
/**
 * Le site : une seule page, la carte du domaine. Même structure que index.html à la racine du dépôt.
 * Le texte de chaque lieu est écrit dans #contenus (pages/*.php) ; app.js le pose dans le carnet à l'ouverture.
 */
defined( 'ABSPATH' ) || exit;
?><!DOCTYPE html>
<html <?php language_attributes(); ?> data-declinaison="base">
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body>
<?php wp_body_open(); ?>

<a class="evitement" href="#legende">Aller à la légende</a>

<header class="entete">
  <h1 class="aide">Champagne Lejeune Père &amp; Fils, vignerons à Villers-Marmery</h1>
  <!-- Mobile seulement : ouvre la légende, qui sert de menu -->
  <button class="menu-bouton" type="button" data-action="tiroir" aria-expanded="false" aria-controls="legende">
    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13"/></svg>Menu
  </button>
  <button class="titre" type="button" data-action="accueil" aria-label="Lejeune Père &amp; Fils : revenir à la vue d'ensemble">
    <svg class="titre-mono" viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="6" fill="none" stroke="currentColor" stroke-width="1.2"/><path fill="currentColor" transform="translate(16 16.2) scale(1.38) translate(-16.25 -16.1)" d="M10.2 8.4h7.4v.9c-1.3.1-1.7.4-1.7 1.6v10.6c0 .9.4 1.2 1.3 1.2h1.9c1.9 0 2.9-.7 3.7-2.9h.9l-.6 4.3H10.2v-.9c1.2-.1 1.6-.4 1.6-1.6V10.9c0-1.2-.4-1.5-1.6-1.6z"/></svg>
    <span class="titre-texte"><span class="titre-nom">Lejeune</span> <span class="titre-sous">Père &amp; Fils</span></span>
  </button>
</header>

<!-- Mobile : l'accueil part de la maison, puis le chemin à travers le domaine -->
<main class="itineraire" id="itineraire" aria-label="Itinéraire dans le domaine"></main>

<!-- La carte (bureau : tout l'écran ; mobile : bouton « Le domaine ») -->
<section class="visionneuse" id="visionneuse" aria-label="Carte dessinée du domaine" aria-describedby="aide-carte" tabindex="0">
  <p class="aide" id="aide-carte">Faites glisser la carte pour vous déplacer, molette ou pincement pour zoomer, touches plus et moins au clavier. Chaque lieu numéroté ouvre sa page ; la légende en donne la liste.</p>
  <div class="carte" id="carte">
    <img class="carte-trait" id="carte-trait" alt="" draggable="false" decoding="async" loading="lazy"
      src="<?php lejeune_url( 'carte-a-trait-1600.webp' ); ?>"
      srcset="<?php lejeune_url( 'carte-a-trait-1600.webp' ); ?> 1600w, <?php lejeune_url( 'carte-a-trait-2400.webp' ); ?> 2400w, <?php lejeune_url( 'carte-a-trait.webp' ); ?> 3200w"
      sizes="(max-width: 900px) 500px, 2400px">
    <!-- La carte en couleur : toujours visible (réglage « En couleur »), ou révélée une fois tous les lieux visités -->
    <img class="carte-couleur" id="carte-couleur" alt="" draggable="false" decoding="async" sizes="(max-width: 900px) 500px, 2400px">
    <div class="lavis" id="lavis" aria-hidden="true"></div>
    <div class="brume" aria-hidden="true"><span></span><span></span></div>
    <div class="reperes" id="reperes"></div>
  </div>
  <button class="carte-retour" type="button" data-action="fermer-carte">
    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6"/></svg>
    Revenir à l'accueil
  </button>
</section>

<nav class="cartouche" id="legende" aria-label="Légende de la carte" tabindex="-1">
  <div class="cartouche-cadre">
    <p class="cartouche-titre">Légende</p>
    <ol class="cartouche-liste" id="cartouche-liste"></ol>
    <div class="cartouche-pied">
      <button class="bouton bouton-pinot" type="button" data-go="venir">Venir au domaine</button>
      <div class="langues">
        <button class="langues-bouton" type="button" aria-expanded="false" aria-controls="langues-liste" aria-label="Langue du site : Français" title="Langue du site">
          <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15M10 2.5c2.2 2.3 3.2 4.8 3.2 7.5s-1 5.2-3.2 7.5c-2.2-2.3-3.2-4.8-3.2-7.5s1-5.2 3.2-7.5z"/></svg>
          <span class="langues-courante" aria-hidden="true">FR</span>
          <svg class="langues-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 12l4-4 4 4"/></svg>
        </button>
        <ul class="langues-liste" id="langues-liste" hidden>
          <li><button type="button" data-lang="fr" lang="fr" aria-current="true">Français</button></li>
          <li><button type="button" data-lang="en" lang="en">English</button></li>
          <li><button type="button" data-lang="zh-Hans" lang="zh-Hans">简体中文</button></li>
          <li><button type="button" data-lang="ja" lang="ja">日本語</button></li>
        </ul>
      </div>
    </div>
    <p class="evin">L'abus d'alcool est dangereux pour la santé. À consommer avec modération.</p>
    <p class="pied-legal" id="legende-legal"></p>
  </div>
</nav>

<div class="zoom" role="region" aria-label="Zoom de la carte">
  <!-- Mode « à dévoiler » seulement : révéler toute la carte en couleur -->
  <button class="zoom-revele" type="button" data-zoom="revele" aria-pressed="false" aria-label="Révéler toute la carte en couleur" title="Révéler la carte en couleur"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.8c2.9 3.6 4.9 6.3 4.9 8.9a4.9 4.9 0 0 1-9.8 0c0-2.6 2-5.3 4.9-8.9z"/><path d="M7.6 12.2a2.5 2.5 0 0 0 2 2.3"/></svg></button>
  <button type="button" data-zoom="in" aria-label="Zoomer"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4.5v11M4.5 10h11"/></svg></button>
  <button type="button" data-zoom="out" aria-label="Dézoomer"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10h11"/></svg></button>
</div>

<aside class="carnet" id="carnet" aria-label="Page ouverte" hidden>
  <div class="carnet-feuille">
    <button class="carnet-fermer" type="button" data-action="fermer" aria-label="Refermer la page">
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15"/></svg>
    </button>
    <div class="carnet-page" id="carnet-page"></div>
  </div>
</aside>

<div class="fenetre" id="fenetre" role="dialog" aria-modal="true" aria-labelledby="fenetre-titre" hidden>
  <figure class="fenetre-cadre">
    <img src="<?php lejeune_url( 'shared/photos/web/paysage-fenetre-vue-vignes-1200.webp' ); ?>" srcset="<?php lejeune_url( 'shared/photos/web/paysage-fenetre-vue-vignes-600.webp' ); ?> 600w, <?php lejeune_url( 'shared/photos/web/paysage-fenetre-vue-vignes-900.webp' ); ?> 900w, <?php lejeune_url( 'shared/photos/web/paysage-fenetre-vue-vignes-1200.webp' ); ?> 1200w" sizes="(max-width: 900px) 92vw, 520px" alt="Par la fenêtre aux volets ouverts, les rangs de vigne descendent vers la plaine ; un chemin blanc les traverse." decoding="async" loading="lazy">
    <figcaption id="fenetre-titre">Les vignes, depuis la maison.</figcaption>
  </figure>
  <button class="fenetre-fermer" type="button" data-action="fermer-fenetre" aria-label="Refermer la fenêtre">
    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15"/></svg>
  </button>
</div>

<nav class="barre-mobile" aria-label="Raccourcis">
  <button type="button" data-action="ouvrir-carte">
    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2.5 5.5 7.5 3.5l5 2 5-2v11l-5 2-5-2-5 2z M7.5 3.5v11 M12.5 5.5v11"/></svg>Le domaine
  </button>
  <button type="button" class="barre-venir" data-go="venir">Venir</button>
</nav>

<div class="toast" id="toast" role="status" aria-live="polite"></div>

<!-- Le contenu des lieux, lisible par les moteurs de recherche -->
<div id="contenus" hidden>
<?php lejeune_contenus(); ?>
</div>

<?php wp_footer(); ?>
</body>
</html>
