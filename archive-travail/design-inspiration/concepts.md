# Champagne Lejeune Père & Fils — concepts de site

Cinq sites complets, tirés des avis de `avis.js` (exportés le 08/11/2026), des faits de `PRODUCT.md` et des photos
de `assets/photos-site` (notes et usages dans `CATALOGUE.md`). Ils ne s'appuient ni sur le site actuel ni sur les
maquettes de `archive/accueil/`. Toutes les polices sont sur Google Fonts.

Chaque concept part d'une **façon de circuler** différente, et le reste en découle : l'accueil, les cuvées, l'histoire,
les actualités, le contact et le mobile. Pour les départager, on peut se demander ce que fait le visiteur :

| | Le visiteur… | Navigation | L'accueil | Couleur | Polices |
|---|---|---|---|---|---|
| **1. Le Plan-séquence** | **regarde** | une frise de montage en bas d'écran, qu'on fait glisser | un plan de cinéma sous-titré | noir de salle, crème, ambre | Instrument Serif, Schibsted Grotesk |
| **2. La Vue cavalière** | **explore** | une carte dessinée qu'on parcourt, avec sa légende | le village vu d'en haut, à l'encre | papier, sépia, lavis | Alegreya, Alegreya Sans |
| **3. La Maison de famille** | **fait connaissance** | un menu classique en haut, vers les sections d'une seule page | la famille en photo, avec un grand titre | craie, bleu-gris de la maison | Literata, Figtree |
| **4. Le Nuancier** | **compare** | sept colonnes de couleur, en accordéon | toute la gamme d'un coup d'œil | une teinte par cuvée | Gloock, Work Sans |
| **5. Les Trois Portes** | **choisit** | trois portes, puis trois encore, qu'on ouvre en zoomant | trois photos, trois chemins | bleu capsule, craie | Bricolage Grotesque, Source Serif 4 |

Deux déclinaisons, qui ne font pas un site à elles seules, sont décrites à la fin : « Pop » (Pommery) et
« Illustration » (Drappier, McWilliam's), surtout pensée pour le 3.

## Ce que disent les avis

- **Coups de cœur :**
  - Krug (♥♥♥) pour l'ambiance et la mise en page, mais trop peu animé, avec une navigation peu pratique.
  - Bollinger, fiche cuvée (♥♥) : le fond qui met la bouteille en valeur, idéalement animé.
  - Laurent-Perrier (♥♥) : le triptyque, à reprendre en image d'ouverture.
- **Idées précises :**
  - un fond teinté par cuvée (Haute Cassagne) ;
  - le nom de la marque en très grand en bas de page (Lavada) ;
  - les illustrations (Drappier, McWilliam's) ;
  - un grand titre serif avec un mot en italique et le texte à droite (Vesper Bench) ;
  - les colonnes de couleur pour la gamme (UPPA) ;
  - le côté pop « en déclinaison » (Pommery).
- **À éviter :**
  - les capitales serif fines et très espacées, le grand serif doré (Drappier, Shafer, Morandé) ;
  - le menu en tuiles (Billecart) ;
  - le texte illisible sur la photo d'ouverture (Larmandier) ;
  - le rendu amateur (Chamisal).

Depuis la version précédente :

| Avant | Maintenant |
|---|---|
| Livre de cave | Plan-séquence |
| Triptyque | Trois Portes |
| Une robe, une couleur | Nuancier |
| Carnet de vigneron | Vue cavalière |
| Pop Lejeune | déclinaison, en fin de document |

Le 3, La Maison de famille, est nouveau et volontairement plus sage : un one page classique, centré sur la famille.

---

## 1. « Le Plan-séquence » — le site est un film en une seule prise

> On ne visite pas des pages, on regarde une journée au domaine, de l'aube sur le coteau au verre sur la table.
> La frise de montage remplace le menu.

**Le pari.** C'est Krug, sans ses deux défauts. Tout le site tient en un seul long défilement, monté comme un film en
sept séquences : *L'aube, Les vendanges, Le pressoir, La cave, La famille, La table, Rendez-vous*.
- Pas de menu classique : une **frise de montage** court en bas de l'écran, comme dans un logiciel de montage.
  - On y voit les séquences, leurs vignettes, le minutage « 01:40 / 04:10 » et une tête de lecture qu'on fait glisser.
  - Un bouton **Lecture** fait défiler le film tout seul, lentement, pour qui veut juste regarder. On le met en pause d'un geste.
- **Le défaut de navigation de Krug est corrigé** : on sait toujours où l'on est, ce qui reste à voir, et l'on va
  n'importe où en un glissé.

**Premier écran**

```
┌──────────────────────────────────────────────────────────────┐
│ Lejeune                        FR / EN    Nous rendre visite │
│██████████████████████████████████████████████████████████████│ ← bande noire
│                                                              │
│     [ cinémascope : l'équipe sur le coteau au lever du jour ]│
│                                                              │
│██████████████████████████████████████████████████████████████│
│        Vignerons depuis 1684. *Onze* générations.            │ ← sous-titre
│ ▶ 00:00 ━●━━━━━┿━━━━━━┿━━━━━━┿━━━━━━┿━━━━━━┿━━━━━━┿━ 04:10   │ ← la frise
│       aube vendanges pressoir cave famille table rendez-vous │
└──────────────────────────────────────────────────────────────┘
```

**Comment on circule**
- **Bureau :**
  - la frise en bas (glisser, cliquer une séquence, flèches ← → du clavier) et la molette ;
  - en haut, seulement le logotype, FR / EN et « Nous rendre visite ».
- **Mobile :** la frise devient un fil de progression de 3px avec le nom de la séquence. Un toucher ouvre la liste des séquences en tiroir.
- **Contact :** la dernière séquence, *Rendez-vous*, est le générique de fin : l'adresse, le formulaire, « prévenez-nous
  de votre passage ». Le bouton du haut y mène depuis n'importe quel plan.

**Le site entier**
- **Histoire :** les séquences *Le pressoir* et *La famille*. La photo du pressoir Lejeune de 1927 arrive en
  **flash-back** : virage sépia, grain de pellicule, carton « 1927 ».
- **Cuvées :** la séquence *La table*. La bouteille reste nette au centre de l'écran pendant que le décor change derrière
  elle, flou comme un arrière-plan de cinéma (Krug). Il y a un décor par cuvée : le jardin pour le Rosé, le crépuscule
  pour le Millésime…
- **Fiche cuvée — « arrêt sur image » :** cliquer une bouteille fige le film.
  - Le décor ralentit puis se fige.
  - La bouteille s'avance devant un fond de lumière qui ondule, comme à travers le verre : c'est le fond de Bollinger, cette fois animé.
  - La fiche s'écrit dans la bande du bas, comme des sous-titres.
  - « Plan suivant » passe à la cuvée d'après ; Échap relance le film.
- **Actualités — des « inserts » :** une nouvelle s'affiche dans la séquence où elle a lieu. Le recrutement des
  vendanges apparaît dans *Les vendanges*, la Médaille d'Or dans *La table*, sur la Grande Réserve. Un petit repère
  sur la frise les signale, et une page « Toutes les nouvelles » les rassemble.

**Le moment signature :** le passage d'une séquence à l'autre par un vrai **raccord de montage**.
- Un fondu enchaîné, un raccord dans le mouvement : le pressoir qui tourne devient le tonneau de la cave.
- Les sous-titres changent au rythme de la lecture.
- La tête de lecture avance avec le défilement.

**La règle de lisibilité :** le texte ne touche jamais la photo. Il vit dans les **bandes noires** du cinémascope, comme
des sous-titres. C'est la réponse de cinéma au défaut de Larmandier.

**Matière**
- **Couleurs :** noir de salle `#14110E`, crème pellicule `#EDE4D3`, ambre projecteur `#D29B4A` (frise, tête de
  lecture, liens), et un seul carton clair `#F5EFE3` pour l'entracte « En chiffres ».
- **Polices :** *Instrument Serif* pour les sous-titres et les titres de séquence, avec un mot en italique (Vesper Bench).
  *Schibsted Grotesk* pour le minutage (chiffres tabulaires), la fiche et les boutons.
- **Photos en cinémascope** (les rares horizontales nettes) :
  - `vendanges-lever-soleil-equipe` ;
  - `vendanges-equipe-photo-groupe-coteau` ;
  - `pressoir-tri-raisins-noirs-equipe` ;
  - `cave-rose-bouteilles-cage` ;
  - `cave-equipe-tirage-empilage` ;
  - `famille-trois-generations-chariot`.
- **Photos verticales**, posées en **écran partagé** (deux plans côte à côte, comme au cinéma) :
  - `paysage-fenetre-vue-vignes` ;
  - `vendanges-caisses-chemin-vignes` ;
  - `pressoir-ancien-mains-vue-dessus` ;
  - `histoire-portrait-ancien-aieul` ;
  - `famille-trinque-rose-jardin` ;
  - `maison-vignes-crepuscule`.

**Ce qu'on retient en sortant :** « un site qui se regarde comme un film, avec une frise en bas ».

**Le risque.**
- **Défilement détourné :** la frise ne doit jamais bloquer le défilement normal, et la lecture automatique reste un choix.
- **Photos :** la plupart des meilleures sont verticales, d'où les écrans partagés. Quelques plans vidéo de cinq
  secondes tournés au téléphone aux prochaines vendanges (rangs, pressoir, bulles) donneraient au film toute sa force.

---

## 2. « La Vue cavalière » — le site est la carte du domaine

> La page d'accueil est un plan du village de Villers-Marmery dessiné à l'encre et à l'aquarelle, vu d'en haut et de
> biais, comme les plans illustrés des offices de tourisme. Chaque lieu dessiné est une rubrique.

**Le pari.** C'est le seul site où l'on se promène vraiment.
- La **maison du 67, avenue de Champagne** est au centre, entourée de ses rangs de vigne, avec la forêt de la Montagne de Reims au-dessus.
- Verzy et Ambonnay sont signalés par des flèches au bord de la carte.
- On fait glisser la carte, on zoome, on clique un bâtiment : il **se dessine trait par trait**, puis la rubrique
  s'ouvre comme une page de carnet posée sur la carte.

C'est l'amour des illustrations de Drappier et McWilliam's, mis au service de ce dont le touriste a le plus besoin :
**trouver le lieu**.

**Premier écran**

```
┌──────────────────────────────────────────────────────────────┐
│ Lejeune, carnet du domaine                           FR / EN │
│          ~~ forêt de la Montagne de Reims ~~                 │
│   ≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡           vers Verzy, Grand Cru ↗    │
│        ≡≡≡≡≡≡≡≡≡≡≡≡≡≡    [1] la maison                       │
│  ≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡      [2] le pressoir   [3] la cave     │
│ ┌ Légende ─────────────┐        ≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡≡         │
│ │ 1  La maison         │     [4] les parcelles               │
│ │ 2  Le pressoir       │              ● vous êtes attendus   │
│ │ 3  La cave, cuvées   │                                     │
│ │ 4  Les parcelles     │        vers Ambonnay, Grand Cru ↘   │
│ │ 5  Venir au domaine  │                                     │
│ └──────────────────────┘                                     │
└──────────────────────────────────────────────────────────────┘
```

**Comment on circule**
- **Bureau :** glisser la carte, molette pour zoomer, clic sur un lieu.
  - La **légende** en cartouche (numéros 1 à 5) sert de menu texte : accessible, au clavier, et toujours visible.
  - Le cartouche porte aussi FR / EN et le bouton « Venir au domaine ».
- **Mobile :** la carte devient un **itinéraire vertical**. Un chemin dessiné descend de la forêt jusqu'à la cave,
  et chaque étape a son dessin. La légende devient un tiroir en bas, et « Voir toute la carte » ouvre la carte entière, à pincer.
- **Contact :** le point « vous êtes attendus » devant la maison, et l'étape 5. On y trouve l'adresse, les points de
  retrait (Reims, Auray et Crach, à confirmer), le formulaire, « prévenez-nous quelques jours à l'avance ».

**Le site entier**
- **Histoire :** cliquer la maison ouvre son histoire.
  - Le portrait ancien de l'aïeul tenu en main devant le domaine, et 1684 écrit à la plume.
  - La **fenêtre de la maison est cliquable** : elle ouvre sur la vraie photo `paysage-fenetre-vue-vignes`, la vue que la famille a chaque matin.
- **Cuvées :** la cave est dessinée **en coupe** sous la maison, avec les bouteilles couchées sur lattes. Un clic sur
  une rangée ouvre la cuvée.
- **Fiche cuvée :** une page de carnet.
  - La vraie bouteille détourée, entourée d'une feuille de vigne et d'une grappe à l'aquarelle (McWilliam's), dans un lavis différent par cuvée.
  - La fiche technique, avec des annotations à l'encre dans la marge (« 10 % de vin rouge d'Ambonnay » fléché vers la robe du Rosé).
- **Vignoble :** les parcelles sont hachurées sur la carte, avec Chardonnay et Pinot Noir en deux lavis.
- **Actualités :** des **affichettes punaisées** au lieu concerné (la médaille sur la cave, l'appel aux vendangeurs sur
  les rangs) et un **kiosque** sur la place du village qui les rassemble.

**Le moment signature :** au zoom, l'encre se trace d'abord, puis l'aquarelle se diffuse dans les traits, comme sur
du papier mouillé. Une brume légère passe sur la forêt. Les lieux déjà visités gardent leur couleur ; les autres
restent au trait. **La carte garde la trace de la visite.**

**Matière**
- **Couleurs :** papier `#F3EEE3`, encre sépia `#2E2620`, lavis vert vigne `#8A9A5B`, lavis ciel `#A9BCC6` (le bleu-gris
  de la maison, adouci), terre de craie `#D2B48C`, rouge pinot `#8E2F3A` réservé au point « vous êtes attendus » et aux boutons.
- **Polices :** *Alegreya* pour les titres et les légendes de carte (son italique calligraphique remplace l'écriture
  manuscrite, sans faire amateur). *Alegreya Sans* pour les textes. Pas de capitales espacées.
- **Dessins** à faire d'après les vues aériennes :
  - `maison-vue-aerienne-village-vignes`, `maison-vue-aerienne-domaine-vignes` et `maison-vue-aerienne-facade` pour la carte ;
  - le vieux pressoir, d'après `pressoir-ancien-mains-vue-dessus` et la photo de 1927.
- **Photos réelles**, glissées comme des tirages entre les pages du carnet :
  - `vendanges-trois-generations-enfant` ;
  - `vignes-grappes-chardonnay-dorees` ;
  - `vignes-grappes-pinot-feuilles-automne` ;
  - `vendanges-panier-raisins-blancs`.

**Ce qu'on retient en sortant :** « la carte dessinée du village, où l'on clique sur la maison ».

**Le risque.**
- **Qualité du dessin :** tout repose dessus. Un filtre « croquis » sur une photo (comme `croquis-maison.jpg` dans
  l'archive) ne suffit pas : il faut un vrai dessin, d'illustrateur ou généré puis repris à la main.
- **Faits :** l'emplacement réel des 35 parcelles doit venir de la famille ; on n'invente pas leur position sur la carte.

---

## 3. « La Maison de famille » — un one page classique, la famille au premier plan

> Une seule page, un menu en haut, et la famille d'abord. Les visages, les noms et la voix des Lejeune
> d'aujourd'hui, puis tout ce qu'ils font : la vigne, la cave, les cuvées, les vendanges, l'accueil au domaine.

**Le pari.** C'est volontairement le plus sage des cinq.
- **Une navigation que tout le monde connaît :** un menu fixe en haut et une page qui défile.
- **Une audace d'un autre ordre, l'incarnation :** là où les autres concepts mettent en scène le vin ou le lieu, celui-ci montre **les gens**.
  - Les trois générations en ouverture.
  - Les vendangeurs, l'aïeul en photo ancienne.
  - Les mots de la famille en grandes citations.
- **Pour le visiteur :** il ne se demande jamais où cliquer. Le touriste trouve l'adresse en un geste, le professionnel
  la gamme en un autre.
- **Ce qu'il garde :** c'est le plus proche de la structure du site actuel (une page à ancres), mais avec un tout autre soin.

**Premier écran**

```
┌──────────────────────────────────────────────────────────────┐
│ Lejeune   Famille Vignes Cuvées Nouvelles  FR  [Nous voir]   │
├──────────────────────────────┬───────────────────────────────┤
│                              │                               │
│  Une famille,                │                               │
│  *onze* générations          │   [ photo : trois générations │
│  de vignerons.               │     sur le chariot, au        │
│                              │     domaine ]                 │
│  Propriétaires-récoltants    │                               │
│  à Villers-Marmery.          │                               │
│                              │                               │
│  [Nos cuvées]  Nous voir →   │                               │
└──────────────────────────────┴───────────────────────────────┘
```

**Comment on circule**
- **Bureau :**
  - menu fixe en haut avec cinq ancres (*La famille, Nos vignes, Nos cuvées, Nouvelles, Nous voir*), FR / EN, et un bouton plein « Nous rendre visite » ;
  - un filet glisse sous l'entrée de la section en cours ;
  - le menu se fait discret en descendant et revient dès qu'on remonte ;
  - toutes les entrées restent visibles, sans burger (la note sur Bérêche : « avec quatre pages, les montrer »).
- **Mobile :** burger qui ouvre la liste des sections en plein écran, en grand. Un bouton « Nous rendre visite » reste collé en bas de l'écran.
- **Contact :** le bouton du menu, toujours visible, et la dernière section de la page.

**La page entière, de haut en bas**
1. **La famille.** Le grand titre avec un mot en italique et le texte à côté de la photo (Vesper Bench), puis une
   citation d'un membre de la famille en grand corps (Taittinger, Cheval Blanc).
2. **De père en fils.** Une frise verticale simple, de 1684 à aujourd'hui, avec trois étapes :
   - **1684 :** Sébastien Lejeune, et le portrait de l'aïeul tenu en main devant le domaine ;
   - **1927 :** le pressoir Lejeune ;
   - **les grands-pères :** René Lejeune et Louis Billiot, à qui la cuvée René Louis rend hommage ;
   - **aujourd'hui :** les trois générations, avec le prénom et le rôle de chacun (à fournir par la famille).

   Les photos se posent comme des tirages qu'on dépose sur une table.
3. **Nos vignes.**
   - Les chiffres : 35 parcelles, 3 communes, 2 cépages.
   - Les trois communes : Villers-Marmery en Premier Cru, Verzy et Ambonnay en Grand Cru.
   - Les labels HVE, VDC et Vignerons Indépendants.
   - Une grande photo `paysage-fenetre-vue-vignes`, la vue depuis la maison.
4. **Nos cuvées.** Les cinq bouteilles détourées alignées sur fond clair, avec le nom et une phrase (Ruinart). Sur mobile,
   elles passent en carrousel avec une fine barre de progression au lieu de flèches.
   - Un clic ouvre la fiche dans un **panneau latéral**, sans quitter la page.
   - La fiche reprend le fond qui met la bouteille en valeur (Bollinger), en version calme.
5. **Les vendanges.** Une mosaïque de l'équipe et des gestes : coupe, brouette, pressoir. Elle accueille aussi le recrutement des vendangeurs.
6. **Nouvelles.** Les trois dernières, en simple liste datée : Médaille d'Or, vendanges, René Louis.
7. **Nous rendre visite.**
   - Une vue aérienne de la maison et l'adresse.
   - « Prévenez-nous de votre passage, quelques jours à l'avance », les points de retrait (à confirmer) et le formulaire.
   - Une signature de la famille au « nous ».
8. **Pied de page :** le nom **LEJEUNE en très grand** (Lavada), les coordonnées, les labels et la mention loi Évin.

**Le moment signature,** discret :
- les sections montent doucement à l'arrivée ;
- les photos de la frise se posent l'une sur l'autre avec un léger pivot, comme un album qu'on feuillette ;
- le filet du menu suit la lecture.

Rien de plus : ce concept gagne par la justesse, pas par l'effet.

**Matière**
- **Couleurs :** craie `#F4F2EC` en fond, ardoise encre `#2C353D` pour le texte, et le **bleu-gris de la maison**
  `#8CA2AF` (celui que la famille a retenu) pour les filets, le fond de la section visite et le bouton principal, en
  version plus profonde `#5E7685` pour le contraste. Un blanc chaud `#FBFAF6` alterne avec la craie pour rythmer les sections.
- **Polices :** *Literata* pour les titres (un mot en italique) et les citations de la famille. *Figtree* pour le menu,
  les textes et les boutons. Ce sont deux voix simples et chaleureuses, sans capitales espacées.
- **Photos** (la famille et l'équipe d'abord) :

  | Section | Photos |
  |---|---|
  | Ouverture | `famille-trois-generations-chariot` (le paysage le plus net du lot) |
  | Histoire | `histoire-portrait-ancien-aieul`, la photo de 1927, `famille-pere-bebe-caisses-noir-blanc`, `vendanges-trois-generations-enfant` |
  | Vendanges | `vendanges-vendangeuse-coupe-grappe`, `vendanges-vendangeuse-capuche-sourire`, `vendanges-brouette-caisse-rang`, `pressoir-ancien-mains-vue-dessus`, `vendanges-equipe-photo-groupe-coteau` |
  | Vignes | `paysage-fenetre-vue-vignes` |
  | Toast | `famille-trinque-rose-jardin` |
  | Visite | `maison-vue-aerienne-facade` |

**Ce qu'on retient en sortant :** « une vraie famille, qu'on a envie d'aller voir ».

**Le risque.**
- **Le banal :** c'est la forme la plus attendue d'un site de vigneron, et sa réussite tient entièrement à la qualité
  des photos, des textes et des proportions.
- **Ce qui manque :** il faut des prénoms, des rôles et quelques phrases de la famille. On ne les invente pas, on les leur demande.
- **Les atouts en contrepartie :** c'est le plus simple à construire et à faire vivre, le meilleur pour le référencement
  et l'accessibilité. Il peut aussi accueillir plus tard des éléments des autres concepts.

**Variante illustrée :** voir la déclinaison « Illustration » en fin de document. Des dessins à l'encre de la maison,
du pressoir et de la vigne y annotent la page comme un album de famille.

---

## 4. « Le Nuancier » — le site est une palette de sept couleurs

> Tout le site tient dans une rangée de colonnes pleine hauteur.
>
> | Colonne | Teinte |
> |---|---|
> | La maison | craie |
> | Les cinq cuvées | chacune la couleur de sa robe |
> | Venir | ardoise |
>
> Ouvrir une colonne, c'est ouvrir une page ; les autres se replient en fines bandes qui restent là pour y passer.

**Le pari.**
- La gamme d'UPPA et les fonds teintés de Haute Cassagne deviennent **l'architecture même du site**, et pas seulement la page Cuvées.
- Il n'y a ni menu ni burger : les bandes de couleur sont la navigation, en permanence. D'un regard, on voit toute la
  maison, et l'on compare les cuvées comme sur un nuancier de peintre.

**Premier écran**

```
┌───┬─────────┬─────────┬─────────┬─────────┬─────────┬───┐
│ M │  Brut   │  Demi-  │  Rosé   │ Grande  │ Millé-  │ V │
│ a │ Réserve │   Sec   │         │ Réserve │  sime   │ e │
│ i │    ▮    │    ▮    │    ▮    │    ▮    │    ▮    │ n │
│ s │   ▮▮▮   │   ▮▮▮   │   ▮▮▮   │   ▮▮▮   │   ▮▮▮   │ i │
│ o │   ▮▮▮   │   ▮▮▮   │   ▮▮▮   │   ▮▮▮   │   ▮▮▮   │ r │
│ n │  Vif &  │ Rond &  │Croquant │ Ample & │ Riche & │   │
│   │ floral  │gourmand │& fruité │ ciselé  │  racé   │   │
└───┴─────────┴─────────┴─────────┴─────────┴─────────┴───┘
 craie  or doux    miel    saumon   paille    ambre   ardoise
```

Une fois le Rosé ouvert :

```
┌─┬─┬─┬────────────────────────────────────────────┬─┬─┬─┐
│M│B│D│  Rosé             (  halo qui tourne  )    │G│M│V│
│a│R│S│  Croquant & fruité          ▮              │R│i│e│
│i│ │ │  ───────────────────────── ▮▮▮             │ │l│n│
│s│ │ │  Assemblage  55 % Pinot N. ▮▮▮             │ │l│i│
│o│ │ │  ─────────────────────────                 │ │ │r│
└─┴─┴─┴────────────────────────────────────────────┴─┴─┴─┘
```

**Comment on circule**
- **Bureau :**
  - au survol, une colonne s'élargit un peu et sa bouteille monte ;
  - au clic, elle s'ouvre à 85 % de la largeur, les autres deviennent des bandes de 48px avec leur nom à la verticale ;
  - les flèches ← → passent d'une colonne à la voisine ;
  - chaque colonne a son adresse (`#rose`, `#la-maison`), pour envoyer un lien vers une cuvée.
- **Mobile :** l'accordéon pivote. Sept bandes horizontales empilées, un toucher en ouvre une en plein écran, et les autres
  se rangent en fines lignes de couleur en haut.
- **Contact :** la colonne ardoise *Venir*, toujours visible au bord droit, même quand une autre est ouverte. Dans chaque
  fiche, « Commander cette cuvée » ouvre *Venir* avec la cuvée déjà choisie dans le formulaire.

**Le site entier**
- **La maison** (craie) : elle défile à l'intérieur de sa colonne.
  - Histoire, 1684 et onze générations, portrait ancien.
  - Les trois communes, les 35 parcelles, les labels HVE et VDC.
- **Les cinq cuvées :** chaque colonne ouverte est la fiche, en grand.
  - La bouteille détourée trône au centre, dans un **halo de lumière qui tourne lentement**, avec des bulles et une
    poussière d'or : le fond de Bollinger, animé.
  - Le nom en grand, puis deux mots pour l'amateur (« Croquant & fruité ») et la fiche technique en liste à filets pour
    le professionnel (Kendall-Jackson).
- **Actualités :** elles se posent sur la colonne qu'elles concernent, comme une **pastille sur la bande**. La Médaille
  d'Or s'affiche sur la Grande Réserve. La saison de la René Louis ajoute une huitième colonne, temporaire, d'octobre à décembre.
- **Venir** (ardoise) : adresse, téléphone, formulaire, et le nom **LEJEUNE en très grand** au pied de la colonne (Lavada).

**Le moment signature :** l'ouverture d'une colonne.
- Sa couleur envahit l'écran.
- La bouteille glisse au centre et le halo s'allume.
- Les autres colonnes se tassent en bandes avec un léger rebond.
- Passer du Rosé au Millésime fait virer toute la page du saumon à l'ambre.

**Matière**
- **Couleurs :** texte brun profond `#2A211B` partout (blanc sur l'ardoise).

  | Colonne | Teinte | Code |
  |---|---|---|
  | Grande Réserve (blanc de blancs) | paille pâle | `#EFE6C8` |
  | Brut Réserve | or doux | `#E3CFA0` |
  | Rosé | saumon | `#F0CFC2` |
  | Millésime | ambre | `#D9B07A` |
  | Demi-sec | miel | `#E8C98E` |
  | La maison | craie | `#ECEAE3` |
  | Venir | ardoise | `#2C353D` |

- **Polices :** *Gloock* pour les noms de cuvées et les titres. *Work Sans* pour le reste. Deux mots par cuvée, pour éviter le jargon.
- **Photos :** les cinq bouteilles détourées sont les héroïnes.
  - **En situation**, dans les fiches : `bouteilles-rose-en-main`, `degustation-verre-rose-grave`,
    `degustation-grande-reserve-plateau-argent`.
  - **Pour la maison :** `histoire-portrait-ancien-aieul`, `famille-trois-generations-chariot`, `paysage-fenetre-vue-vignes`.

**Ce qu'on retient en sortant :** « sept colonnes de couleur, et chaque cuvée a la sienne ».

**Le risque.**
- **Peu de récit :** l'histoire de la famille tient dans une seule colonne, et c'est le concept où le récit pèse le moins.
- **Teintes voisines :** paille, or doux et miel sont proches ; il faudra peut-être creuser les écarts pour que la palette se lise.

---

## 5. « Les Trois Portes » — on entre par la porte qu'on choisit

> L'accueil s'ouvre sur trois grandes photos : *La Vigne*, *La Cave*, *La Maison*. Chaque porte franchie s'ouvre à son
> tour sur trois autres. Le site se visite en choisissant, jamais en faisant défiler une liste.

**Le pari.**
- Le triptyque de Laurent-Perrier n'est plus une image d'ouverture, il devient **la structure de tout le site** : chaque
  choix est un triptyque, sur trois niveaux au plus.
- On passe d'un niveau à l'autre par un **zoom** : la photo choisie grandit jusqu'à remplir l'écran, puis se découpe
  en trois nouvelles portes.
- Une **quatrième porte**, étroite et bleue, est toujours là au bord droit de l'écran : *Venir*.
- Tout est posé sur le **bleu de la maison** : le bleu-gris retenu par la famille et le bleu des capsules, assumé en
  grands aplats. C'est loin du noir et or attendu, comme chez Pommery.

**Premier écran**

```
┌──────────────────────────────────────────────────────────────┬────┐
│ ▮▮▮        CHAMPAGNE LEJEUNE · Père & Fils           FR / EN │    │
├────────────────────┬────────────────────┬────────────────────┤ V  │
│                    │                    │                    │ e  │
│  [rangs, caisses]  │ [pressoir ancien]  │ [trois générations]│ n  │
│                    │                    │                    │ i  │
├────────────────────┴────────────────────┴────────────────────┤ r  │
│ LA VIGNE             LA CAVE              LA MAISON          │    │ ← aplat bleu
│ 2 cépages, 35        Presser, assembler,  Onze générations   │ →  │
│ parcelles            attendre             depuis 1684        │    │
└──────────────────────────────────────────────────────────────┴────┘
```

**Comment on circule**
- **Bureau :**
  - au survol, une porte s'élargit et révèle sa phrase ;
  - au clic, elle zoome en plein écran et s'ouvre sur les trois portes suivantes ;
  - en haut à gauche, un petit **pictogramme de triptyque** montre où l'on est (la porte allumée à chaque niveau) et
    permet de remonter d'un clic ; Échap ou le bouton « retour » du navigateur remontent aussi ;
  - en dessous de chaque triptyque, le contenu se lit normalement en défilant.
- **Mobile :** le triptyque devient trois bandes horizontales empilées. Le zoom et la quatrième porte restent ; celle-ci
  devient un bouton bleu fixe en bas, « Venir ».
- **Contact :** la quatrième porte, *Venir*, à chaque niveau. Elle s'ouvre comme les autres, en zoomant, sur trois choix :
  *Commander*, *Visiter & déguster*, *Vendanger avec nous*. Ce sont les objets du formulaire, présentés en portes.

**Le site entier — l'arbre des portes**

| Porte | Ce qu'elle ouvre |
|---|---|
| **La Vigne** | *Le Chardonnay* · *Le Pinot Noir* · *Les vendanges* |
| **La Cave** | *Le pressoir* · *Le tirage* · *Les cuvées* |
| **La Maison** | *1684* (le portrait de l'aïeul) · *1927* (le pressoir Lejeune) · *Aujourd'hui* (les trois générations) |

- **Fiche cuvée en triptyque :** *L'œil · Le nez · La bouche* en trois colonnes, avec la bouteille posée **à cheval
  sur les trois**. Dessous : assemblage, dosage, service, accords.
- **Actualités :** une rangée d'**affiches bleues** sous le triptyque d'accueil (médaille, vendanges, René Louis).
  C'est là que vit la déclinaison Pop.
- **Pied de chaque page :** le nom **LEJEUNE en énorme** sur toute la largeur (Lavada), en bleu sur craie.

**Le moment signature :** le zoom de porte en porte.
- La photo choisie grandit tandis que les deux autres glissent hors de l'écran.
- Le titre se recadre, puis la photo se fend en trois.
- Au retour, c'est le même mouvement à l'envers.

**La règle de lisibilité :** le titre qui traverse le triptyque est posé **sur un aplat bleu**, jamais sur les
photos (la note sur Laurent-Perrier : « le titre qui chevauche les trois photos devient illisible »).

**Matière**
- **Couleurs :** bleu capsule `#1F3A8F` en grands aplats (bandes de titres, quatrième porte, affiches), ciel de
  Marne `#8CA2AF`, craie `#F2F1EC` pour les fonds de lecture, or muselet `#C9A65A` en touche rare (le chiffre d'une
  médaille, un filet).
- **Polices :** *Bricolage Grotesque* en capitales grasses et étroites pour les noms de portes, comme les titres
  d'affiche de Telmont. *Source Serif 4* pour les textes, avec l'italique pour la voix de la famille.
- **Photos :**

  | Usage | Photos |
  |---|---|
  | Accueil | `vendanges-caisses-chemin-vignes`, `pressoir-ancien-mains-vue-dessus`, `vendanges-trois-generations-enfant` |
  | La Vigne | `vignes-grappes-chardonnay-dorees`, `vignes-grappes-pinot-feuilles-automne`, `vendanges-vendangeuse-accroupie` |
  | La Cave | `pressoir-ancien-raisins-noirs`, `cave-tirage-caisses-bouteilles`, les bouteilles détourées |
  | La Maison | `histoire-portrait-ancien-aieul`, la photo de 1927, `famille-trois-generations-chariot` |

**Ce qu'on retient en sortant :** « trois photos qui s'ouvrent chacune sur trois autres, sur un grand bleu ».

**Le risque.**
- **Formule :** le « tout en trois » peut tourner au procédé ; il s'arrête au troisième niveau.
- **Profondeur :** un contenu caché derrière deux clics doit aussi être trouvable dans un plan du site, en bas de page.
- **Bleu :** c'est une décision d'identité, à valider par la famille.

---

## Déclinaison « Pop Lejeune » (événements et réseaux)

Il ne s'agit pas d'un site mais d'un registre de campagne, à brancher sur le concept retenu. Il va naturellement avec
le 5, dont il partage le bleu, et avec le 4.

- **Couleurs :** bleu signature `#2340A0` sur gris clair `#E4E4E0`, une touche d'or `#C9A65A`.
- **Polices :** *Bricolage Grotesque* en capitales énormes, recadrées derrière la bouteille détourée.
- **Usages :**
  - la Médaille d'Or (« MÉDAILLE D'OR » derrière la Grande Réserve) ;
  - la saison de la René Louis ;
  - l'appel aux vendangeurs ;
  - les fêtes.
- **Formats :** en carré, en story et en affiche pour les réseaux sociaux, sur une même grille ; seuls le mot et la bouteille changent.

---

## Déclinaison « Illustration » (encre et aquarelle)

Une couche de dessins sur mesure, qu'on peut poser sur la plupart des concepts, à côté des vraies photos et jamais à
leur place. Elle reprend le goût pour Drappier et McWilliam's.

**Base commune à tous les concepts.**
- **Sources :** chaque dessin est fait **d'après une vraie photo du domaine** : la maison, le pressoir, les caisses, une
  grappe, une feuille. Il représente donc un vrai lieu ou un vrai objet, jamais un décor générique.
- **Trait et lavis :** un trait d'encre fin, quelques lavis d'aquarelle, et beaucoup de blanc.
- **Mouvement :** au défilement, le trait se dessine, puis la couleur se diffuse.
- **Pas de visages :** aucun portrait dessiné de membres de la famille. Les personnes restent en photo, les dessins
  montrent les lieux, les gestes et les objets.
- **Qualité :** un vrai dessin, d'illustrateur ou généré puis repris à la main. Un filtre « croquis » sur une photo
  fait amateur (Chamisal) : c'est le piège à éviter.

### Pour le 3, La Maison de famille — l'album annoté (la déclinaison la plus naturelle)

- **Ouverture :** la maison dessinée d'après `maison-vue-aerienne-facade` s'étend en frise sous le premier écran, au
  pied de la photo de famille, comme une signature.
- **Repères de section :** un petit dessin par section, à côté du titre.

  | Section | Dessin |
  |---|---|
  | La famille | la façade |
  | Nos vignes | une feuille de vigne |
  | Nos cuvées | une grappe |
  | Les vendanges | une caisse de raisins |
  | Nous voir | la porte d'entrée |

- **La frise de l'histoire :** les dates (1684, 1927, aujourd'hui) sont reliées par un **sarment dessiné** qui pousse
  au fil du défilement. Le pressoir de 1927 est redessiné d'après la photo d'archive, à côté de l'original.
- **Les cuvées :** une feuille ou une grappe à l'aquarelle derrière chaque bouteille, d'une teinte propre à la cuvée (McWilliam's).
- **Couleurs :** encre ardoise `#2C353D` et lavis bleu-gris de la maison `#8CA2AF`, avec une touche de vert vigne,
  pour rester dans la palette du concept.
- **Hors du site :** les mêmes dessins servent pour l'en-tête des courriers, les cartes de vœux et les étiquettes de
  carton. C'est un petit langage graphique familial.

### Pour les autres concepts

| Concept | Ce que serait l'illustration | Ça colle ? |
|---|---|---|
| **1. Plan-séquence** | Des **dessins de storyboard** (crayon et lavis gris) en carton entre deux séquences, avant que la photo ne prenne le relais, comme une préparation de tournage. | Oui, en touche : un dessin par séquence au plus, sinon le film perd son réalisme. |
| **2. Vue cavalière** | C'est déjà le cœur du concept. | Déjà intégrée. |
| **4. Nuancier** | Une **feuille de vigne à l'encre** dans chaque colonne, dont le lavis prend la teinte de la cuvée, et la façade dessinée dans la colonne *La maison*. Le dessin donne aux colonnes le récit qui leur manque. | Oui, très bien. |
| **5. Trois Portes** | Des scènes de vendange, de pressoir et de cave dessinées en **bleu d'imprimeur sur craie, comme une toile de Jouy**. Elles servent de fond aux aplats bleus et aux affiches. | Oui, et c'est la plus audacieuse : le bleu de la maison devient un motif. |
| **Pop** | Non : les deux registres se contredisent. La Pop reste typographique et photographique. | Non. |

---

## Règles communes

- **Lisibilité :** le texte reste toujours lisible. Il est posé sur un aplat, dans une bande, ou à côté de l'image, jamais sur une photo chargée.
- **Contact :** on peut le joindre en un geste depuis n'importe quel écran (commander, visiter, écrire en
  professionnel). Le formulaire garde ses quatre objets : Commande, Visite & dégustation, Vendanges, Autre.
- **Interdits :** pas de menu en tuiles, pas de serif doré clinquant, pas de capitales fines et espacées.
- **Mouvement :** des animations présentes partout mais au service de la navigation. Elles sont coupées sous
  `prefers-reduced-motion`, et le contenu reste visible si elles ne se déclenchent pas.
- **Fidélité :** de vrais lieux, de vraies dates, de vraies personnes ; rien d'inventé. Ce qui manque (plan des
  parcelles, prénoms et paroles de la famille, plans vidéo) est demandé à la famille, pas comblé.
- **Partout :** FR / EN, et la mention « L'abus d'alcool est dangereux pour la santé. À consommer avec modération. »
- **Technique :** HTML, CSS et JS sans framework, aucune dépendance hors Google Fonts. Chaque concept doit tenir à 390px de large.

## Recommandation

- **Pour les coups de cœur :** le **1, Plan-séquence**, est le plus proche de ce que tu as aimé : l'ambiance de Krug,
  enfin animée et facile à parcourir, et la bouteille de Bollinger en arrêt sur image.
- **Le plus sûr :** le **3, La Maison de famille**. C'est le plus rapide à construire et à faire vivre, et le plus
  direct pour le touriste comme pour le professionnel.
- **Ses greffes possibles :** le 3 peut emprunter aux autres concepts, par exemple :
  - la fiche du 4 (halo, teinte par cuvée) ;
  - le triptyque du 5 en ouverture ;
  - un flash-back « 1927 » du 1 dans l'histoire.
- **Les plus audacieux visuellement :** le 2 et le 5. Ils demandent chacun une décision forte : un illustrateur pour
  le 2, le bleu comme couleur de la maison pour le 5.

Certains concepts s'appuient sur des captures pas encore notées : Bérêche et Cheval Blanc (3), Telmont (5),
Jacquesson (2), Taittinger (1 et 3). Les noter confirmera ou écartera ces pistes.
