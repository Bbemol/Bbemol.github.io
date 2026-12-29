# Refonte du site Champagne Lejeune — étude de cas

Résumé du processus de création, à jour au 15 novembre 2026.

## Contexte

Le projet a démarré en mars 2026 par une réflexion sur un site e-commerce. Il a été relancé le 21 octobre comme une refonte graphique. En moins d'un mois, on est passé d'une première maquette à un concept choisi par le client, avec sa feuille de route. Le travail de design s'est fait en binôme avec Claude Code, dans un même dépôt.

- **Le client :** Champagne Lejeune Père & Fils, propriétaires-récoltants à Villers-Marmery depuis 1684. Onze générations, 35 parcelles en Premier et Grand Cru, vente directe au domaine.
- **Le point de départ :** un site WordPress d'une seule page, daté de 2019 ([champagnelejeunepereetfils.fr](https://champagnelejeunepereetfils.fr/)). Il sert de source de faits, pas de modèle visuel.
- **L'objectif :** un site vitrine qui mène à la prise de contact (commande, visite et dégustation, relation professionnelle). La vente en ligne, envisagée au départ, est repoussée.
- **Le cadre technique :** site statique HTML/CSS/JS sans framework, publié sur GitHub Pages. Le retour à WordPress reste possible une fois le design stabilisé.

```mermaid
flowchart LR
  A["1. Besoin<br/>mars – oct."] --> B["2. Brief produit<br/>PRODUCT.md, 23 oct."]
  B --> C["3. Inspirations<br/>40 images, 8 nov."]
  C --> D["4. Librairie<br/>25 avis notés"]
  D -- avis.js --> E["5. Brief design<br/>5 concepts, 9 nov."]
  E -- "v1 refusée, réécrite" --> E
  E --> F["6. Concepts<br/>5 sites, 9–10 nov."]
  F --> G["7. Présentation<br/>client, 14 nov."]
  G --> H["8. Itération<br/>concept 2, 15 nov."]
  H -- "retours client → version suivante" --> F
```

Le brief design a dû être réécrit une fois avant la production, et les retours client relancent maintenant le concept 2 seul.

### Chronologie

| Date | Étape | Livrable |
| --- | --- | --- |
| 15 nov. | Première itération après retours : deux illustrations de carte, bascule A/B, bandeau de réglages | `concepts/2-vue-cavaliere/reglages.js` |
| 14 nov. | Réunion client, compte rendu | `concepts/retours-client.md` |
| 9–10 nov. | Construction des 5 concepts et des déclinaisons, revues par captures | `concepts/` |
| 9 nov. | Brief design réécrit (5 navigations radicalement différentes), puis ajusté | `design-inspiration/concepts.md` |
| 8 nov. | Capture automatisée de sites, notation des inspirations, retouche et notation des photos de famille, premier brief design | `design-inspiration/`, `assets/photos-site/` |
| 8 nov. | Relecture du brief produit, création du `DESIGN.md` | `PRODUCT.md`, `DESIGN.md` |
| 24 oct. | Trois pages d'accueil exploratoires | `archive/accueil/` |
| 23 oct. | Brief produit, première librairie d'inspirations | `PRODUCT.md`, `design-inspiration/` |
| 22 oct. | Première maquette intégrée (« v3 Cinema » de Claude Design), responsive, mise en ligne | `index.html` |
| 21 oct. | Début de la proposition de refonte graphique | tableur de suivi |
| 28 mars | Sauvegarde du WordPress existant avant mise à jour | — |
| 22 mars | Recherche sur un site e-commerce, début de réflexion sur un nouveau design | tableur de suivi |

## 1. Recueil du besoin

Le besoin tient en une phrase : un petit producteur familial qui doit paraître proche et accessible, inspirer confiance et chaleur, tout en restant luxueux.

### Ce qui a été listé avec la famille

Le recueil a été fait dans un tableur de suivi (« Champagne Lejeune - refonte site et ecommerce »), en trois temps : lister les fonctionnalités voulues, se mettre d'accord dessus, puis travailler la nouvelle charte graphique.

| Fonctionnalité demandée | Où elle en est |
| --- | --- |
| Présentation de l'histoire et de la maison, avec quelques chiffres | Dans tous les concepts (1684, 11 générations, 35 parcelles…) |
| Présentation des cuvées | Liste et fiche détaillée par cuvée |
| Texte et images des cuvées modifiables par la famille | Prévu au retour sur WordPress ; pour l'instant, une entrée de données par cuvée |
| Actualités : un petit texte, des liens, la date de publication | Page Actualités ; une seule actualité mise en avant sur la carte |
| Formulaire de contact | Présent, pas encore branché |
| Accès et visites | Lieu « Venir » de la carte |
| Annonces d'offres d'emploi | Couvertes par les actualités (recrutement des vendanges) et l'objet « Vendanges » du formulaire |
| Traduction en plusieurs langues | Sélecteur FR/EN prévu ; chinois et japonais à confirmer |
| Vente en ligne | Repoussée : la commande passe par le formulaire |
| Photos provenant d'Instagram | Non traité |

Autres points notés dans le tableur :

- **Les certifications HVE et VDC** et leur logo, à afficher ailleurs que dans les actualités.
- **À fournir par la famille :** la police Tiffany Std, des photos des bouteilles avec les nouvelles étiquettes, des photos de bouteilles en situation, des photos à jour de l'exploitation et de la famille. Les photos de famille sont arrivées le 8 novembre (93 photos).
- **Le périmètre de la proposition commerciale :** une refonte graphique avec deux propositions, l'installation et la configuration de WordPress (multilingue, formulaire de contact, reprise du contenu), puis la mise en place de la charte. Un suivi annuel est prévu : mises à jour de WordPress et de PHP, frais des transporteurs.

### Ce qui en a été tiré

- **Trois publics :** les particuliers amateurs (souvent fidèles à la maison), les touristes de la Montagne de Reims qui cherchent une visite, et les professionnels (cavistes, restaurateurs, importateurs). Les saisonniers des vendanges forment un public secondaire.
- **Une conversion :** le formulaire de contact, avec quatre objets (Commande, Visite & dégustation, Vendanges, Autre).
- **Des garde-fous posés dès le départ :** aucune image générée pour remplacer une vraie photo, aucun contenu inventé (témoignages, prix, portraits). Ce qui manque est demandé à la famille.
- **Le premier terrain d'essai :** une maquette « Cinema » faite dans Claude Design, intégrée en site statique le 22 octobre. Les retours sur cette version (texte peu lisible sur la photo, tailles trop petites, mobile) ont nourri le besoin.

## 2. Le document brief

Le brief vit dans un seul fichier, `PRODUCT.md`, écrit le 23 octobre puis relu et complété le 8 novembre. C'est lui que l'outil de design (la skill Impeccable) relit avant chaque proposition.

- **Ce qu'il fixe :** publics, objectif, positionnement (« une maison familiale de vignerons, pas une marque de négoce »), quatre pages, contraintes techniques, mention loi Évin.
- **La refonte assumée :** le site actuel est une source de faits (coordonnées, assemblages, labels HVE et VDC), pas une référence visuelle à « moderniser à moitié ».
- **Les preuves disponibles, séparées des manques :** ce qui est confirmé (1684, 35 parcelles, 5 cuvées, Médaille d'Or 2026), ce qui vient du site de 2019 et doit être validé, et ce qu'il ne faut pas combler par de l'invention.
- **Quatre principes :** chaque page mène au contact ; l'authenticité prime ; les cuvées se lisent sans jargon ; le touriste trouve vite le lieu.

Un `DESIGN.md` a été ajouté le 8 novembre pour décrire le système visuel existant, puis chaque concept a reçu son propre contrat de direction (`.impeccable/surfaces/`).

## 3. Recherche d'inspirations

La recherche a combiné une collecte à la main et une capture automatisée, pour finir sur 40 images annotées.

- **Manuelle (23–24 octobre) :** captures d'écran de sites, de présentations de gamme et d'affiches, déposées à la main puis classées.
- **Automatisée (8 novembre) :** une vingtaine de sites de vin et de champagne capturés par un navigateur piloté (puppeteer), avec fermeture automatique des barrières d'âge et des bandeaux cookies. Captures à 1440 px, pleine page jusqu'à 3 200 px. Exemples : Krug, Bollinger, Roederer, Ruinart, Billecart-Salmon, Taittinger, Ayala, Bérêche, Jacquesson.
- **Annotation :** chaque image reçoit une palette relevée, ce qu'il faut retenir, comment l'appliquer à Lejeune, et les pièges à éviter.

### Un premier test : trois pages d'accueil

Le 24 octobre, on a testé un même brief dans trois esthétiques, avec une page pour passer de l'une à l'autre. Le prompt avait été préparé dans l'onglet « Design IA » du tableur : un but de conversion (amener à contacter pour une commande ou une visite), une intention (familial, proche, chaleureux et luxueux), des garde-fous (images authentiques seulement, aucun faux contenu), puis une esthétique et des références par version.

| Version | Esthétique | Références |
| --- | --- | --- |
| Grandes photos | La photographie en grand, un défilement animé, les paysages de Champagne mêlés aux bulles | Champagne de Lossy, Shafer, Meysari |
| Maison luxueuse et graphique | Le mélange subtil de la photo et de l'illustration, une sensation de raffinement | Perrier-Jouët, Viña Morandé, affiche Every Cork |
| Design graphique | Le minimalisme pur, des traits fins qui construisent une histoire | Fiche cuvée « Le Rosé », site de la maison |

Ces trois pages sont archivées dans `archive/accueil/`. Elles n'ont volontairement pas servi de base aux concepts.

### Les photos de la famille

Le 8 novembre, la famille a fourni 93 photos. Elles ont été renommées par thème, retouchées (textes incrustés retirés sur 17 photos, vignettage atténué sur 14) et notées sur 10 (contenu, qualité photo, pertinence). Le flou « mode portrait » n'a pas été corrigé : le résultat aurait été inventé. Les originaux restent intacts. Une skill dédiée, `retouche-photo`, est née de cette étape.

## 4. La librairie d'inspirations

Plutôt qu'un moodboard figé, on a construit un petit site, `design-inspiration/index.html`, où chaque inspiration se filtre, se note et s'annote. Les avis deviennent ensuite une donnée que l'IA relit pour proposer des concepts.

- **Classement :** trois catégories (sites web, présentations de gamme, affiches et campagnes) et cinq familles de style (luxe sombre, luxe clair, graphique, vigneron, classique).
- **Notation :** de 0 à 3 cœurs par image.
- **Avis par aspect :** typographie, couleurs, mise en page, photo, bouteille, navigation, ambiance, textes. Un clic = j'aime, deux = je n'aime pas.
- **Commentaire libre**, puis export « Synthèse de mes avis » dans `avis.js`.

### Ce que les avis ont dit (25 images notées, 12 commentées)

- **Coups de cœur :** Krug (3 cœurs) pour l'ambiance, mais trop statique et peu pratique à parcourir ; la fiche cuvée de Bollinger, qui met la bouteille en valeur ; le triptyque de Laurent-Perrier.
- **Idées précises :** un fond teinté par cuvée, le nom de la marque en très grand en pied de page, les illustrations (Drappier, McWilliam's), les colonnes de couleur pour une gamme, un registre pop en déclinaison (Pommery).
- **À éviter :** les capitales serif fines et très espacées, le serif doré, le menu en tuiles, le texte illisible sur photo, le rendu amateur.

## 5. Brief design : cinq concepts, puis ajustement

Le brief design a connu trois versions avant le lancement. Ce qui a débloqué la suite : partir de la façon de circuler dans le site, et non de la palette.

1. **Première version (8 novembre) :** 3 à 5 propositions textuelles (couleurs, polices, navigation, mise en page, ambiance), tirées des seuls avis, sans regarder le site actuel ni les pages d'accueil testées.
2. **Rejetée (9 novembre) :** ce n'étaient « pas des concepts entiers de site », ils n'étaient « pas assez radicalement différents, surtout la navigation ». Il fallait « plus audacieux plutôt que juste des notes de design ».
3. **Réécrite :** cinq sites complets (accueil, cuvées et fiche, histoire, actualités, contact, mobile), chacun bâti sur un geste différent du visiteur, avec des croquis ASCII du premier écran.
4. **Ajustée :** le concept 3 de cette version a été retiré et remplacé par une proposition volontairement plus sage (un one page classique, centré sur la famille). Une déclinaison « Illustration » a été ajoutée.

| Concept | Le visiteur… | Navigation | Couleur | Polices |
| --- | --- | --- | --- | --- |
| 1. Le Plan-séquence | regarde | une frise de montage en bas d'écran | noir de salle, crème, ambre | Instrument Serif, Schibsted Grotesk |
| 2. La Vue cavalière | explore | une carte dessinée du domaine, avec sa légende | papier, sépia, lavis | Alegreya, Alegreya Sans |
| 3. La Maison de famille | fait connaissance | un menu classique vers les sections d'une seule page | craie, bleu-gris de la maison | Literata, Figtree |
| 4. Le Nuancier | compare | sept colonnes de couleur en accordéon | une teinte par cuvée | Gloock, Work Sans |
| 5. Les Trois Portes | choisit | trois portes qu'on ouvre en zoomant | bleu capsule, craie | Bricolage Grotesque, Source Serif 4 |

Deux déclinaisons se posent sur n'importe quel concept : **Illustration** (encre et aquarelle, toujours d'après une vraie photo, jamais de visage) et **Pop** (bleu signature, capitales énormes derrière la bouteille, pour les réseaux et les événements). Des règles communes valent pour les cinq : pas de menu en tuiles, rien d'inventé, FR/EN, mention loi Évin, lisible à 390 px de large.

## 6. Production des concepts et des déclinaisons

Les cinq concepts ont été construits comme de vrais sites cliquables, les 9 et 10 novembre, et réunis dans une seule page de présentation : `concepts/index.html`.

- **La coquille de présentation :** une barre en haut pour passer d'un concept à l'autre (touches 1–5), d'une déclinaison à l'autre (Base, Illustration, Pop ; touche `d`), et un aperçu mobile (`m`). Chaque état a son adresse (ex. `#4/pop`), pratique pour envoyer un lien précis au client.
- **Des données partagées :** les cinq concepts lisent les mêmes cuvées, actualités et coordonnées (`shared/data.js`). On compare des designs, pas des contenus.
- **Les visuels :** les photos de famille notées 6 ou plus, les détourages des 5 bouteilles, et une quarantaine d'illustrations générées sur Replicate. Chaque illustration de lieu ou d'objet est faite d'après une vraie photo du domaine ; leurs sources et prompts sont tracés dans `SOURCES.md`. Ce sont des dessins d'intention, à faire reprendre par un illustrateur.
- **La déclinaison Pop :** une planche à part (carré, story, affiche) pour les réseaux.
- **Le contrôle qualité :** chaque concept a son contrat de direction, puis des agents relecteurs ont vérifié des séries de captures (bureau 1440 px, mobile 390 px) contre ce contrat, jusqu'à un verdict « ship ».

## 7. Présentation au client

Le 14 novembre, la famille a choisi le **concept 2, la carte du domaine** (présenté sous le titre « Lejeune, carnet du domaine »), enrichi de la mise en avant des bouteilles du **concept 4, le Nuancier**. Les concepts 1, 3 et 5 sont écartés.

Le compte rendu a été dicté à chaud, puis mis en forme dans `concepts/retours-client.md` en deux passes de relecture. Il sert directement de brief pour l'itération suivante.

À compléter : le déroulé de la réunion (participants, support, durée).

## 8. Retours : ce qu'on aime, ce qu'on aime moins, ce qu'on garde

Le client garde la carte comme porte d'entrée, mais veut un site plus sobre et plus centré sur les bouteilles.

### Ce qu'on aime et qu'on garde

- La carte du domaine comme accueil, blanche au départ, qui se dévoile au fil des clics.
- La fenêtre de la maison sur la carte, gardée comme petit easter egg.
- Dans la fiche cuvée : l'illustration en arrière-plan, les couleurs, les descriptions.
- Du concept 4 : les bouteilles bien visibles, au premier plan.
- Le mot « Légende » sur bureau, qui joue avec l'idée de carte ; les trois boutons en bas d'écran sur mobile.
- La croix pour fermer une page, jugée suffisante.

### Ce qu'on aime, sans obligation de le garder

- Deux illustrations du concept 3 : la caisse de vendange, et le sarment qui se dessine au défilement.

### Ce qu'on aime moins

- Trop d'actualités épinglées sur la carte.
- Le fond « carnet » des pages, trop marqué.
- Le mot « cave » et l'illustration en coupe : trop décoratifs, les bouteilles passent au second plan.
- L'illustration de fond de la carte : pas fidèle à la vraie maison.
- Le titre « Lejeune, carnet du domaine » : pas assez officiel, et incliné.
- L'accueil mobile sur la forêt, et les libellés de la barre du bas.

### Ce qu'on change

| Zone | Changement |
| --- | --- |
| Carte | Une seule actualité en avant ; « Le kiosque » devient « Les actualités » ; liens « vers Verzy » et « vers Ambonnay » retirés |
| Illustration de la carte | Redessinée en deux versions, chacune d'après une photo aérienne réelle, à comparer en direct |
| Titre et favicon | « Lejeune Père & Fils », droit ; favicon à dessiner |
| Pages ouvertes | Fond uni ; photo de la fenêtre intégrée dans la page « La maison » ; liens page avant/après retirés, sauf « cuvée suivante » |
| Les cuvées (ex-« La cave ») | Liste refaite à la façon du Nuancier, bouteilles au premier plan ; retour fiche → liste plus clair |
| Mobile | Accueil centré sur la maison ; barre du bas proposée : Menu · Le domaine · Venir |

### Déjà fait (15 novembre)

- [x] Deux illustrations de la carte (A, domaine et vignes ; B, façade), d'après les photos aériennes.
- [x] Bascule A/B en direct dans le concept 2.
- [x] Début du bandeau de réglages, masqué par défaut, avec « copier ma configuration ». Il permettra au client d'essayer polices, tailles, couleur de fond et disposition des bouteilles, puis d'envoyer sa combinaison.

## Méthode, enseignements, suite

### Outils

| Outil | Rôle dans le projet |
| --- | --- |
| Tableur Google Sheets | Fonctionnalités, proposition commerciale, prompts, temps passé |
| Claude Design | Première maquette « v3 Cinema » |
| Claude Code | Intégration, recherche, librairie, concepts, comptes rendus |
| Skill Impeccable | Direction design : `PRODUCT.md`, `DESIGN.md`, contrats par concept, revues par captures |
| Puppeteer + Chrome | Capture automatisée des sites d'inspiration |
| Replicate | Retouche des photos (effacement des textes), génération des illustrations |
| Skill `retouche-photo` | Créée pour le projet, réutilisable |
| GitHub Pages | Mise en ligne du site statique |

### Enseignements

- **Rendre les goûts mesurables.** La librairie notable a transformé des impressions en données (`avis.js`) que l'IA relit. Les concepts citent les avis qui les justifient.
- **Écrire les prompts comme des briefs.** But, intention, garde-fous, puis esthétique et références : la même structure a servi aux pages d'accueil, puis aux concepts.
- **Différencier par la navigation, pas par la palette.** Cinq palettes sur une même structure ne laissent pas de vrai choix. Cinq façons de circuler, si.
- **Montrer des sites, pas des maquettes.** Le client a réagi à des détails d'usage (le bouton retour, la croix, les libellés mobiles) qu'une image fixe n'aurait pas révélés.
- **Garder l'authenticité comme règle dure.** Pas de photo générée à la place d'une vraie, illustrations dessinées d'après photo. Le client a d'ailleurs rejeté l'illustration de carte jugée infidèle.
- **Laisser le client régler lui-même.** Le bandeau de réglages remplace des allers-retours sur des détails (police, taille, fond).
- **Savoir jeter.** Le WordPress (22 oct.) et les trois pages d'accueil (24 oct.) ont été mis de côté pour rester concentré sur le design.

### Prochaines étapes

- [ ] Choisir l'illustration de carte (A ou B), via le bandeau de réglages.
- [x] Choisir la couleur du fond uni : Ivoire.
- [ ] Refaire la page des cuvées, bouteilles au premier plan, et le retour fiche → liste.
- [x] Choisir l'actualité mise en avant (choix du client dans WordPress) ; « Menu » en haut à gauche, « Le domaine » gardé.
- [ ] Dessiner le favicon ; compléter le bandeau (polices, tailles, bouteilles, logo).
- [ ] Trouver une place pour les logos HVE et VDC ; récupérer la police Tiffany Std et les photos des nouvelles étiquettes.
- [ ] Faire confirmer par la famille les faits repris du site de 2019, brancher le formulaire.
- [ ] Revenir sur WordPress pour rendre les cuvées et les actualités modifiables par la famille.
- [ ] Pour l'étude de cas : récupérer des captures avant/après et une citation du client.
