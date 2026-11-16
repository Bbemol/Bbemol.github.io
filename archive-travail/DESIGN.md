---
name: Champagne Lejeune Père & Fils
description: Site vitrine d'un récoltant de la Montagne de Reims, raconté en plans horizontaux plein écran.
colors:
  or-paille: "#A6884F"
  ciel-de-marne: "#8CA2AF"
  ardoise-encre: "#2C353D"
  ardoise-douce: "#4A545C"
  gris-schiste: "#5A646C"
  gris-pierre: "#7E878E"
  craie: "#F3F4F1"
  blanc-de-blancs: "#FBFAF8"
  trait: "#E2E4DF"
  trait-appuye: "#C9CCC5"
  nuit-de-cave: "#10161A"
  ardoise: "#1C232A"
typography:
  display:
    fontFamily: "Cormorant Garamond, serif"
    fontSize: "clamp(60px, min(12.5vw, 16vh), 168px)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "0.12em"
  figure:
    fontFamily: "Cormorant Garamond, serif"
    fontSize: "clamp(76px, 9vw, 134px)"
    fontWeight: 300
    lineHeight: 0.92
  headline:
    fontFamily: "Cormorant Garamond, serif"
    fontSize: "clamp(40px, 4.6vw, 72px)"
    fontWeight: 300
    lineHeight: 1.02
  title:
    fontFamily: "Cormorant Garamond, serif"
    fontSize: "25px"
    fontWeight: 500
    lineHeight: 1.2
  lead:
    fontFamily: "Cormorant Garamond, serif"
    fontSize: "clamp(20px, 1.8vw, 25px)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Jost, sans-serif"
    fontSize: "17px"
    fontWeight: 300
    lineHeight: 1.85
  label:
    fontFamily: "Jost, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    letterSpacing: "0.3em"
  button:
    fontFamily: "Jost, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    letterSpacing: "0.16em"
rounded:
  none: "0px"
  pill: "999px"
  circle: "50%"
spacing:
  xs: "8px"
  sm: "14px"
  md: "22px"
  lg: "40px"
  gutter: "clamp(28px, 4vw, 52px)"
  panel: "clamp(48px, 6vw, 104px)"
  frame: "clamp(8px, 1.1vw, 16px)"
components:
  button-dark:
    backgroundColor: "{colors.ardoise-encre}"
    textColor: "#ffffff"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "16px 30px"
  button-accent:
    backgroundColor: "{colors.or-paille}"
    textColor: "#ffffff"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "16px 30px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ardoise-encre}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "16px 30px"
  button-hero:
    backgroundColor: "rgba(251, 250, 248, .4)"
    textColor: "{colors.ardoise-encre}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "16px 30px"
  button-hero-hover:
    backgroundColor: "{colors.ciel-de-marne}"
    textColor: "#ffffff"
  chip:
    backgroundColor: "transparent"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "9px 15px"
  chip-active:
    backgroundColor: "{colors.or-paille}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
  field:
    backgroundColor: "transparent"
    textColor: "#ffffff"
    rounded: "{rounded.none}"
    padding: "9px 2px"
  round-button:
    backgroundColor: "transparent"
    rounded: "{rounded.circle}"
    size: "44px"
  news-card:
    backgroundColor: "{colors.blanc-de-blancs}"
    textColor: "{colors.ardoise-encre}"
    rounded: "{rounded.none}"
    padding: "28px 28px 32px"
---

# Design System: Champagne Lejeune Père & Fils

## Overview

**Creative North Star : « Le domaine en plans-séquences »**

Le site se lit comme un film court sur la maison : chaque page est une bobine de plans plein écran (100vw × 100vh) qui glissent horizontalement, avec une barre de chapitres, un compteur « 01 / 03 » et un fil de progression doré. La photographie du domaine porte l'émotion ; la typographie la commente à voix basse. Un grand serif classique (Cormorant Garamond) pour ce qui se dit, un sans-serif fin et espacé (Jost) pour ce qui s'indique. Densité faible, beaucoup d'air, aucun ornement hormis un petit losange doré.

Le registre est celui d'un récoltant, pas d'une grande maison : sobre, clair, sans or en relief ni noir de luxe. La palette mêle la craie et l'ardoise de la Montagne de Reims, un or paille employé avec parcimonie, et un bleu-gris (#8CA2AF) que la famille retient comme couleur de la maison.

**Le système est en transition.** L'accueil est passé d'une photo assombrie à une photo claire, texte foncé dans le ciel, encadrée de bleu-gris. Les notes de la bibliothèque d'inspirations (`design-inspiration/data.js`) confirment ce cap : une maison de Champagne « claire et légère plutôt que noire et or », quitter les photos assombries en fond, préférer le motif propre à Lejeune (vigne, craie, pressoir) à l'ornement. Les plans « Le Vignoble » et « Contact » gardent encore le voile sombre ; les trois maquettes de `accueil/` sont des explorations, pas la référence.

**Key Characteristics:**
- Plans plein écran en piste horizontale sur bureau ; défilement vertical natif sous 900px.
- Serif Cormorant en graisse 300 pour les titres, Jost 300 pour le texte courant.
- Or paille rare : surtitres, filets actifs, barre de progression, un bouton par écran au plus.
- Angles vifs partout ; le cercle est réservé aux commandes de navigation, la pilule aux choix du formulaire.
- Mouvement lent et cinématographique : rideau en `clip-path`, apparitions échelonnées, courbes douces.

## Colors

Une palette minérale (craie, ardoise, nuit de cave) relevée par un or paille et un bleu-gris de ciel champenois.

### Primary
- **Or Paille** (#A6884F) : la couleur du vin dans le verre. Surtitres, filet de l'onglet actif, barre de progression, puce active du formulaire, losange, « Père & Fils » en italique, bouton d'appel principal. Sélection de texte.

### Secondary
- **Ciel de Marne** (#8CA2AF) : bleu-gris de la maison. Cadre de l'accueil (bordure `--frame`), filets et contour du bouton d'accueil, fond de ce bouton au survol. Nouveau venu dans le système, appelé à s'étendre avec le passage au clair.

### Neutral
- **Ardoise Encre** (#2C353D) : texte principal sur fond clair, bouton foncé, toast.
- **Ardoise Douce** (#4A545C) : texte secondaire en italique (chapeaux, accroches), surtitre de l'accueil.
- **Gris Schiste** (#5A646C) : texte courant sur fond clair.
- **Gris Pierre** (#7E878E) : métadonnées (dates, lieux, intitulés de fiche).
- **Craie** (#F3F4F1) : fond des plans clairs (cuvées, famille, histoire, actualités).
- **Blanc de Blancs** (#FBFAF8) : fond de la fiche cuvée et des cartes d'actualité, voile clair de l'accueil.
- **Trait** (#E2E4DF) / **Trait appuyé** (#C9CCC5) : filets, bordures de carte, contour du bouton secondaire.
- **Nuit de Cave** (#10161A) : fond de l'application, menu mobile, base des voiles sombres sur photo.
- **Ardoise** (#1C232A) : plan « En chiffres », fond de la photo de fiche cuvée.

### Named Rules
**La règle du verre à moitié vide.** L'or paille occupe moins de 10 % d'un écran : surtitre, filet, un bouton. Il ne sert jamais de fond de section ni de dégradé.

**La règle du contraste lisible.** L'or paille (#A6884F) et le Gris Pierre (#7E878E) sur Craie restent sous 4,5:1 : réservés aux libellés courts en capitales espacées, jamais au texte courant. Le texte blanc sur bouton or atteint environ 3,4:1, à surveiller.

## Typography

**Display Font :** Cormorant Garamond (repli serif), graisses 300 à 600, romain et italique.
**Body Font :** Jost (repli sans-serif), graisses 300 à 500.

**Character :** un Garamond de titrage, lumineux et un peu cérémonieux, tempéré par un sans géométrique très léger qui fait office de légende de film.

### Hierarchy
- **Display** (400, clamp(60px, min(12.5vw, 16vh), 168px), interligne 0,86, approche 0,12em) : uniquement « LEJEUNE » sur l'accueil.
- **Figure** (300, clamp(76px, 9vw, 134px), 0,92) : chiffres de l'héritage (17ᵉ, 2, 35).
- **Headline** (300, clamp(36–42px … 60–72px), 1,02–1,06) : un titre par plan, sur deux lignes avec `<br>` voulu.
- **Title** (500, 19–25px, 1,15–1,2) : nom de cuvée dans la grille, titre d'actualité.
- **Lead** (italique 400, 20–25px, 1,5–1,55) : chapeaux, accords, « Père & Fils ».
- **Body** (Jost 300, 15,5–17,5px, interligne 1,7–1,85) : colonnes de 450 à 500px de large maximum.
- **Label** (Jost 400, 11–13px, capitales, approche 0,16 à 0,3em) : surtitres, intitulés de fiche, navigation, boutons.

### Named Rules
**La règle des deux voix.** Le serif parle, le sans indique. Aucun titre en Jost, aucun libellé en Cormorant (exception : le menu mobile, où les rubriques passent en Cormorant 38px).

**La règle de la finesse lisible.** Garder la graisse 300 mais jamais sous 16px pour du texte courant ; les capitales espacées peuvent descendre à 11px parce qu'elles restent courtes.

## Layout

- **Bureau (> 900px) :** chaque page est une piste (`.track`) de plans de 100vw × 100vh qui glisse en `translateX` (1s, `--ease-track`), l'image de fond avec un léger décalage de parallaxe. Molette, flèches, glissés et boutons pilotent les plans. Chrome fixe : logo en haut à gauche, navigation en haut à droite, chapitres en bas à gauche, compteur en bas à droite, barre de progression de 2px tout en bas. La couleur de ce chrome (blanc ou ardoise) suit le plan, pilotée par `PAGES[].tones` dans `app.js`.
- **Compositions récurrentes :** texte centré sur un axe (accueil, famille, chiffres) ; moitié texte / moitié image en `1fr 1fr` (histoire, contact) ; texte à gauche sur photo voilée (vignoble) ; grille de 5 colonnes égales (cuvées), 3 colonnes (actualités, chiffres) ; fiche cuvée en `55fr 45fr`, séparée par un filet or vertical.
- **Marges :** gouttière latérale `clamp(28px, 4vw, 52px)`, marges des plans de texte `clamp(48px, 6vw, 104px)`, haut de plan ≥ 76–96px pour laisser passer l'en-tête. Pas d'échelle d'espacement formelle : les écarts reviennent autour de 8, 14, 22, 26, 40px.
- **Mobile (≤ 900px) :** les plans s'empilent et chaque page défile verticalement ; chrome masqué ; en-tête transparent puis plein (voile Blanc de Blancs à 94 % + flou) au défilement ; menu burger plein écran sur Nuit de Cave ; cuvées en carrousel horizontal à cran (cartes de 74 %, format 3:4) ; grilles en une colonne ; marges de 20–24px.

## Elevation & Depth

Système plat. La profondeur vient de la photographie et de voiles en dégradé, pas d'ombres. Les plans clairs sont des aplats ; les plans photo superposent un voile linéaire (clair dans le ciel de l'accueil, Nuit de Cave sur le vignoble et le contact) pour garantir la lecture. Le cadre bleu-gris de l'accueil, doublé d'un filet blanc intérieur, joue le rôle de passe-partout.

### Shadow Vocabulary
- **Toast** (`box-shadow: 0 8px 30px rgba(0, 0, 0, .25)`) : seule ombre portée, pour le message de langue flottant.
- **Halo de texte** (`text-shadow: 0 1px 22px rgba(251, 250, 248, .7)`) : détache le texte foncé du ciel de l'accueil.
- **Numéro sur photo** (`text-shadow: 0 1px 8px rgba(0, 0, 0, .35)`) : numéros de cuvée sur image.

### Named Rules
**La règle de l'aplat.** Aucune carte ne flotte. Une surface se distingue par sa teinte (Craie / Blanc de Blancs) et un filet Trait de 1px, jamais par une ombre.

## Shapes

Angles vifs (0) pour les boutons, cartes, champs et images. Deux exceptions codifiées : le **cercle** (44px, contour 1px `currentColor`) pour les commandes de navigation (précédent, suivant, fermer) et la **pilule** (999px) pour les choix d'objet du formulaire et le toast. Le seul motif graphique est le **losange** : carré or de 6px (8px en grand) tourné à 45°, posé au-dessus d'un titre ou d'un chiffre. Les filets sont de 1px ; les indicateurs de chapitre sont des traits de 2px qui s'allongent (14 → 30px) quand ils deviennent actifs.

## Components

### Buttons
- **Forme :** angles vifs, Jost 13px en capitales, approche 0,16em, `16px 30px`.
- **Foncé :** Ardoise Encre, texte blanc. Action principale sur fond clair (« Notre histoire », « Commander cette cuvée »).
- **Or :** Or Paille, texte blanc. Action principale sur fond sombre (« Envoyer », « Découvrir nos cuvées » sur le vignoble).
- **Contour :** transparent, texte Ardoise Encre, filet Trait appuyé. Action secondaire à côté d'un bouton plein.
- **Accueil :** voile Blanc de Blancs à 40 % + flou 6px, filet Ciel de Marne, flèche animée ; au survol, fond Ciel de Marne, texte blanc (0,3s).

### Chips
- **Style :** pilule transparente, filet blanc à 35 %, Jost 13,5px, `9px 15px`, sur fond sombre (formulaire de contact).
- **État :** active = fond et filet Or Paille. Choix unique (Commande, Visite & dégustation, Vendanges, Autre).

### Cards / Containers
- **Carte cuvée :** pas de cadre ; image pleine hauteur (zoom 1,05 au survol en 1,2s), numéro serif en bas à gauche, puis cru (or, capitales), nom (Cormorant 500), accroche (Jost 300). Sans photo : dégradé Craie (ou Ardoise pour le millésime) et mention « Photo bouteille à venir ».
- **Carte actualité :** Blanc de Blancs, filet Trait, angles vifs, image de 24vh, corps `28px 28px 32px`, étiquette or pleine + date en capitales.

### Inputs / Fields
- **Style :** soulignés seulement (filet blanc à 32 %), fond transparent, Jost 300 16px, angles vifs, libellé en capitales espacées au-dessus.
- **Focus :** le filet passe en Or Paille. Pas d'état d'erreur ni de désactivé pour l'instant.

### Navigation
- **Bureau :** rubriques Jost 12,5px en capitales (approche 0,14em) ; active = filet Or Paille dessous. Sélecteur FR / EN à opacité 0,6, actif à 1 avec filet or. Couleur héritée du plan (blanc ou ardoise), transition 0,6s.
- **Mobile :** burger deux traits, qui se croisent à l'ouverture ; menu plein écran Nuit de Cave, rubriques Cormorant 38px.

### Fiche cuvée (composant signature)
Plein écran, 55 % photo / 45 % texte. Ouverture : la photo se dévoile en rideau (`clip-path`, 1,1s, `--ease-curtain`) en dézoomant de 1,18 à 1 ; un filet or descend le long de la séparation ; le titre monte depuis un masque ; les blocs (`.stg`) apparaissent en cascade selon `--d` (0,42 → 0,92s). Contenu : numéro et cru en or, titre Cormorant 300, chapeau italique, faits en grille 2 colonnes (intitulé en capitales grises, valeur en serif 20px), dégustation Œil / Nez / Bouche, accords en italique, deux boutons. Passage d'une cuvée à l'autre par flèches rondes ou traits-points.

### Chrome de navigation horizontale
Traits de chapitre (2px, 14 → 30px actif), libellé du plan en capitales, compteur serif « 01 / 03 », boutons ronds, barre de progression or de 2px. Masqué sous 900px.

## Do's and Don'ts

### Do:
- **Do** garder l'Or Paille (#A6884F) sous 10 % de l'écran : surtitre, filet, un bouton.
- **Do** utiliser Cormorant Garamond 300 pour les titres et Jost 300 à 16px minimum pour le texte courant.
- **Do** faire porter le nom et l'émotion par de vraies photos du domaine, avec le voile le plus léger qui garantit la lecture.
- **Do** aller vers le clair : fond Craie, ciel, Ciel de Marne (#8CA2AF) associé à l'or, comme sur le nouvel accueil.
- **Do** passer toute nouvelle animation par les courbes `--ease-track`, `--ease-out`, `--ease-curtain` et la respecter sous `prefers-reduced-motion`.
- **Do** chercher le motif propre à Lejeune (vigne, craie, pressoir de 1927, losange) plutôt qu'un ornement générique.

### Don't:
- **Don't** utiliser d'or en relief, en dégradé ou en métallisé : pour une maison familiale, l'or reste un aplat.
- **Don't** ajouter de nouvelles photos assombries en fond : c'est ce que la refonte cherche à quitter.
- **Don't** arrondir les boutons, cartes ou champs ; le cercle et la pilule ont chacun leur seul usage.
- **Don't** mettre d'ombre portée sur une carte ou une section.
- **Don't** utiliser d'icônes décoratives (thermomètre, verre, poisson) dans les fiches : le texte suffit.
- **Don't** emprunter l'esthétique start-up (sans géométrique en titre, avatars, statistiques de satisfaction) ni la mise en scène de grande maison (personnages, montages chargés).
- **Don't** mettre de texte courant en Gris Pierre ou en Or Paille sur fond clair.
