# TODO — Champagne Lejeune

Points ouverts (non cochés) des sections « Points ouverts » de `docs/`, regroupés par thème.
Source entre crochets : [14/11] `retours-client.md`, [15/11] `retours-iteration-15-11.md`,
[16/11] `retours-iteration-16-11.md`. Cocher ici **et** dans le document d'origine.

## Choix du client (réglages)

- [ ] Choisir l'illustration de la carte définitive (A ou B). [14/11, 15/11]
- [x] Choisir l'unique actualité punaisée sur la carte : Médaille d'Or (par défaut), Vendangeurs ou René Louis. [14/11, 15/11] → choix laissé au client dans l'interface WordPress (décidé le 29/12).
- [x] Choisir la couleur du fond uni. [14/11] → Ivoire (décidé le 29/12).
- [ ] Tester puis choisir le mode de la carte : **en couleur** (proposé, par défaut) ou **à dévoiler**. [15/11]
- [ ] Si le mode « à dévoiler » est gardé : choisir l'icône du bouton « révéler la carte » (œil ou petit soleil, au trait). [15/11]
- [x] Choisir le style des encadrés de lieux. [15/11] → blancs avec ombre (décidé le 29/12).
- [x] Trancher le sort des points de la carte quand une page est ouverte. [15/11] → recouverts par la page, option A (décidé le 29/12).
- [x] Valider « Menu » ou « Explorer », et « Le domaine », sur mobile. [14/11] → « Menu » passe en haut à gauche, à côté du titre ; la barre du bas garde « Le domaine · Venir » (décidé le 29/12).
- [x] Garder ou non le lien « Préparer votre venue » sur l'accueil mobile. [15/11] → gardé (décidé le 29/12).
- [ ] Choisir le favicon définitif (A par défaut, B et C dans les réglages) ; demander à la maison si elle a un logo ou un monogramme existant. [16/11]

## Corrections proposées par le contrôle impeccable (à trancher) [16/11]

- [x] Notes « à confirmer » visibles du public. → supprimées du site et de l'administration le 30/12 ; les points à vérifier sont listés ci-dessous.
- [ ] Passer le favicon B par défaut (A en repli).
- [ ] Numéroter le point rouge « Venir » sur la carte, ou le sortir de la liste numérotée de la légende.
- [ ] Police du titre « Lejeune » : revenir à Alegreya, ou inscrire Playfair dans le contrat de direction.

## Contenus à fournir ou valider par la famille

- [ ] Valider les textes des trois labels (page « Les parcelles ») et les images choisies pour les actualités. [15/11]
- [ ] Fournir les images des actualités (facultatives). [15/11]
- [ ] Obtenir les logos HVE, Vignerons Indépendants et Viticulture Durable en Champagne en vectoriel, avec leurs chartes d'usage. [15/11]
- [ ] Confirmer la liste des langues : français, anglais, chinois simplifié, japonais (chinois traditionnel probablement inutile). [15/11]

### Rappels à la famille

- [ ] Envoyer la photo de la bouteille du Millésime 2019 : celle du site porte l'étiquette 2016. [30/12]

### Questions à poser à la famille

- [ ] Garde-t-on la page « Le pressoir » ? Sinon, la photo de 1927 irait dans « La maison » et le bloc des vendanges dans une autre page. [30/12]
- [ ] Si on la garde : que veut-on y raconter, et le pressoir de 1927 sert-il encore ? « 1927 », sous son nom dans la légende, est la date de la photo d'archive, pas celle du bâtiment : à remplacer. [30/12]
- [ ] La René Louis devient-elle une vraie cuvée, affichée d'octobre à décembre ? En attendant, une actualité. [30/12]

### Points à vérifier (ancienne mention « à confirmer » du site)

- [ ] Brut Réserve : le site actuel indique 85 % Chardonnay, 15 % Pinot Noir et deux à trois ans en cave (fiche : 3 ans sur lattes).
- [ ] Brut Rosé : le site actuel indique 55 % Pinot Noir, 35 % Chardonnay et 10 % de vin rouge d'Ambonnay.
- [ ] Grande Réserve : l'étiquette indique « Blanc de Blancs · Premier Cru », le site actuel 100 % Chardonnay et 4 ans en cave (fiche : Grand Cru, Chardonnay et Pinot Noir, 5 ans).
- [ ] René Louis : assemblage à parts égales et vente d'octobre à décembre.
- [ ] Coordonnées, Instagram et points de retrait (Reims, Bretagne), repris du site actuel.
- [ ] Emplacements du pressoir et des cuvées sur la carte.

## Légal et mesure d'audience

- [ ] Rassembler les informations des mentions légales : forme juridique et capital de la SCEV, SIRET ou RCS, numéro de TVA, directeur de la publication, hébergeur du futur WordPress. [15/11]
- [ ] Compléter les pages légales (emplacements surlignés « à compléter »). [15/11]
- [ ] Trancher : le site vend-il (bon de commande, donc CGV et médiateur) ou fait-il seulement des demandes de contact ? [15/11]
- [ ] Choisir l'outil de mesure d'audience : Matomo sans bandeau (recommandé) ou Google Analytics avec bandeau de consentement. [15/11]
- [ ] Décider d'une page « Avez-vous 18 ans ? » à l'arrivée (non obligatoire). [15/11]
- [ ] Faire relire les pages légales par un professionnel avant la mise en ligne. [15/11]

## Technique

- [x] Reprendre les corrections d'accessibilité (audit dans `retours-iteration-15-11.md`, « À corriger »). [15/11] → faites le 29/12.
- [x] Reprendre les optimisations de performances (même document, « Performances »). [15/11] → faites le 30/12, sauf ce qui dépend du choix de la carte (nettoyage final) et l'hébergement des polices.
- [ ] Faire un test au lecteur d'écran et une mesure Lighthouse après les corrections. [15/11]
- [ ] Une fois tous les choix arrêtés : retirer les réglages, supprimer l'illustration et les variantes non retenues, alléger polices et images (voir « Nettoyage final » dans `retours-iteration-15-11.md`). [15/11]

## WordPress [30/12]

- [x] 1. Installation locale (Docker, `make wp`).
- [x] 2. Thème à l'identique du site statique, textes écrits par le serveur.
- [x] 3. Actualités puis cuvées modifiables (ajout et retrait, dessins au choix parmi les existants).
- [x] 4. Pages et coordonnées modifiables, pages légales comprises (sauf « Le pressoir », en attente de la famille).
- [ ] 5. Langues : Polylang, traductions proposées puis relues par la famille ; actualités non traduites masquées.
- [ ] 6. Formulaire de contact, puis mise en ligne chez Ionos (accès SFTP à retrouver).
