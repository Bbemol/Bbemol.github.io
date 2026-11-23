# Retours sur l'itération du 15/11 — Champagne Lejeune

Retours du 16 novembre 2026 sur le site à la racine (concept 2, « Le carnet de la maison »), après les modifications de `retours-iteration-15-11.md`. Ce document sert de brief pour la prochaine itération.

## État au 16/11

**Appliqué le 16/11 :**

- **Bords de la carte : pistes 2 et 3 combinées.** Le calque couleur s'arrête sur un bord de lavis irrégulier, vers 11 % du bord (masque `bord-couleur.png`, refait par `outils/bord-couleur.py`) ; le dessin au trait reste dessous, avec son fondu d'origine. Vers les bords, on passe de la couleur au trait, puis au papier, sans ligne droite visible. Même chose en mode « à dévoiler » une fois la carte révélée. Les taches du lieu ouvert (`accentuer()`) s'éteignent sur le même bord en mode « en couleur » (corrigé après le contrôle impeccable, qui les voyait former un rectangle de couleur près des bords sur « Les parcelles »).
- **Favicon : A par défaut**, B et C au choix dans le réglage « Favicon » (rubrique « Titre et logo »). L'ancien favicon rond est gardé dans `docs/favicon/ancien-rond.svg`. Le monogramme du titre (réglage « Monogramme ») reprend le dessin de A.

## Carte : bords de l'illustration en couleur

**Retour** : les bords de l'illustration en couleur devraient se fondre davantage dans le fond. Les couleurs pourraient s'estomper vers les bords.

**Aujourd'hui** (`style.css`, `.carte-trait, .carte-couleur, .lavis`) : un même masque en dégradé linéaire sur les quatre côtés, sur 5 % de la largeur et 6 % de la hauteur. Le fondu est court et droit : on voit le rectangle de l'image, surtout en mode « en couleur » où le calque couleur est plein jusqu'au bord.

**Pistes** (à mettre dans le bandeau « Réglages » pour comparer) :

| Piste | Principe |
| --- | --- |
| 1. Fondu plus large | Passer le dégradé de 5–6 % à environ 15–20 %, avec une courbe adoucie (plusieurs arrêts) plutôt qu'une rampe droite. Le plus simple. |
| 2. Couleurs qui s'estompent, trait qui reste | En mode « en couleur », garder le calque trait dessous et ne fondre que le calque couleur, plus tôt que le trait : vers les bords, on passe de la couleur au dessin au trait, puis au papier. C'est le « les couleurs s'estompent » du retour. **Proposée par défaut.** |
| 3. Bord irrégulier | Masque en forme de lavis (comme `tache-1..3.png`) au lieu d'un rectangle : le bord de la couleur devient une tache d'aquarelle, sans ligne droite visible. |

Les pistes 2 et 3 peuvent se combiner. À vérifier sur les deux illustrations (A et B), au bureau et sur mobile, et avec le lieu ouvert intensifié par `accentuer()` près d'un bord (parcelles, actualités).

## Favicon

**Retour** : le favicon rond (monogramme L dans un double cercle, repris du repère de la carte) ne plaît pas.

**Propositions** dans `docs/favicon/` ; `docs/favicon/comparer.html` les montre à 16, 32 et 96 px, et dans un onglet clair et sombre :

| Proposition | Fichier | Idée |
| --- | --- | --- |
| A. Le L seul | `a-lettre.svg` | Le L plus grand, encre sépia sur un carré de papier aux coins adoucis, un seul filet. Sobre, le plus lisible à 16 px. |
| B. Le L sur une tache de lavis | `b-lavis.svg` | Le L sur une tache vert vigne, sans cadre : rappelle les taches de la carte. Le plus « carnet ». |
| C. Le L sur rouge pinot | `c-pinot.svg` | Le L couleur papier sur un carré rouge pinot avec un filet intérieur, comme une capsule ou un cachet de cire. Ressort le mieux parmi les onglets. |

Le L reste le dessin de l'actuel `favicon.svg` (en attendant un logo de la maison, s'il existe). Une fois le choix fait : remplacer `favicon.svg` à la racine, et reprendre le même dessin pour le monogramme du titre (`.titre-mono` dans `index.html`, réglage « Monogramme ») s'il est gardé.

## Vérification finale

Une fois les ajustements faits (bords de la carte, favicon), demander à la skill **impeccable** un contrôle de l'ensemble du site, en comparant avec les contrats de direction de `.impeccable/surfaces/`. Ses corrections s'ajoutent à ce document.

### Résultat du contrôle (16/11)

Contrôle `/impeccable critique` fait le 16/11 : une revue de design (bureau et mobile, cartes A et B, cuvées, parcelles, venir) et un passage du détecteur automatique. Note : 24/32 (heuristiques 7 et 10 non applicables). Pas d'erreur dans la console, pas de requête en échec, pas de débordement horizontal.

**Sur les ajustements du 16/11 :**

- Bords de la carte : réussis sur A et B, la couleur passe au trait puis au papier sans ligne droite. Seul défaut relevé, le rectangle des taches du lieu ouvert près des bords : **corrigé**. Reste, sur mobile, un fondu presque horizontal sous « Venir au domaine », plus visible qu'au bureau (à reprendre si gênant).
- Favicon A : le plus lisible, mais jugé générique à 16 px sur un onglet sombre (« une case blanche »). B est la proposition la plus proche du carnet ; C ressort le mieux, mais le rouge pinot est réservé au point « Venir » et aux boutons. Le monogramme du titre reste bien désactivé par défaut.

**Corrections proposées (au-delà de ce document, rien n'est appliqué) :**

| Priorité | Problème | Correction proposée |
| --- | --- | --- |
| P1 | Les notes de travail « à confirmer » sont visibles du public : « emplacement indicatif, à confirmer » sur les étiquettes du pressoir et des cuvées, deux mentions sur « Venir », fiche Grande Réserve (Grand Cru dans le texte, « Blanc de Blancs · Premier Cru » sur l'étiquette). | Les masquer derrière un réglage « Notes de travail » (affichées seulement pour la revue client) ; arbitrer Grand Cru / Premier Cru avec la famille. |
| P2 | Favicon A générique. | Passer B par défaut (éventuellement avec un L un peu plus épais à 16 px), garder A en repli ; demander le logo de la famille (`LOGO_LEJEUNE.png`). |
| P2 | Légende et carte ne concordent pas : « 5 Venir au domaine » dans la légende, point rouge sans numéro sur la carte. | Numéroter le point rouge, ou sortir « Venir » de la liste numérotée. |
| P3 | « Lejeune » en Playfair, alors que le contrat de direction prévoit Alegreya partout. | Revenir à Alegreya, ou inscrire Playfair dans le contrat (choix du 15/11). |

Observations plus petites : sur mobile, « Venir » apparaît trois fois dans le menu ; la page « La maison » répète 1684 trois fois en quatre lignes ; les petits textes gris en italique (sous-titres des étiquettes, mention Évin vers 11 px) sont limites en contraste et en taille ; l'objet choisi dans le formulaire se lit mal ; la petite tache « vu » de la légende est trop discrète ; le bouton « Réglages » est visible (à masquer pour la présentation) ; pas de parcours « Professionnels » (l'objet « Autre » n'en tient pas lieu). Le détecteur n'a relevé que des faux positifs ou des choix assumés (image couleur sans `src` au chargement, fond crème, brume animée) ; à vérifier, la brume n'a peut-être pas de règle `prefers-reduced-motion`.

## Points ouverts

- [x] Choisir la piste pour les bords de l'illustration en couleur. → 2 et 3 combinées.
- [ ] Choisir le favicon définitif (A par défaut, B et C dans les réglages) ; demander à la maison si elle a un logo ou un monogramme existant.
- [x] Après les ajustements : faire contrôler le site par la skill impeccable. → voir « Résultat du contrôle ».
- [ ] Trancher les corrections proposées par le contrôle (notes « à confirmer », favicon B, numéro de « Venir », police du titre).
- [ ] Points restés ouverts au 15/11 : voir « Points ouverts » dans `retours-iteration-15-11.md`.
