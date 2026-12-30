# Retours sur l'itération du concept 2 — Champagne Lejeune

Retours du 15 novembre 2026 sur la version du « Carnet de la maison » (`2-vue-cavaliere/`) construite d'après `retours-client.md`. Ce document sert de brief pour la prochaine itération. Il comprend aussi un audit d'accessibilité et un point sur les performances (fin du document).

## État au 15/11 au soir

**Appliqué : toutes les modifications UX et UI de ce document.** Les choix encore ouverts sont réglables dans le bandeau « Réglages », avec la proposition par défaut :

| Réglage ajouté | Par défaut | Autres choix |
| --- | --- | --- |
| La carte | En couleur | À dévoiler (avec le bouton goutte au-dessus du +) |
| Points de la carte quand une page est ouverte | Recouverts par la page (option A) | Tous estompés (C), Masqués comme avant |
| Encadrés des lieux | Blancs | Transparents (avant), Blancs avec ombre |
| « vers Verzy », « vers Ambonnay » | Affichées | Masquées |
| Fond de la liste des cuvées | Uni | Coloré |

Ajustements faits en cours de route :

- Le sélecteur de langue affiche l'abréviation (« FR ») : avec « Français » en entier, le bouton « Venir au domaine » passait sur deux lignes. La liste, elle, montre chaque langue en entier. Le chinois traditionnel n'y figure pas (à reconfirmer).
- Avec les points recouverts, la légende est devenue opaque (les points se voyaient au travers), et la carte peut glisser sous la page ouverte : un lieu au bord (les parcelles, les actualités) vient au centre de l'espace libre au lieu de rester caché.
- Version B : l'étiquette de « La maison » passe à droite (elle chevauchait celle des parcelles) et l'affichette punaisée se décale un peu.
- Mobile : l'accueil ne défile plus derrière une page ouverte. À la fermeture, on retrouve l'accueil là où on l'avait laissé (en haut après « Entrer dans la maison »).
- `concepts/index.html` renvoie vers `2-vue-cavaliere/` ; l'ancienne coquille de comparaison est gardée dans `concepts/comparer.html`.
- Les pages légales existent avec leurs emplacements « à compléter », et le pied de chaque page porte le message sanitaire, le copyright et les liens légaux (16/11 : **pas de logos dans le pied de page**, ils restent seulement sur la page « Les parcelles »).

**Pas fait, à reprendre plus tard :**

- **Accessibilité** : corrections appliquées le 29/12 (voir « À corriger »).
- **Performances** : aucune optimisation appliquée (voir « Performances » et « Nettoyage final »). Le mode « en couleur » charge en plus le calque couleur de la carte.

**Points en suspens** : voir « Points ouverts » à la fin du document, à reprendre ensemble vers la fin du projet.

## Configuration par défaut

`configuration.md` donne la configuration retenue : elle devient **la configuration par défaut** du site. Le bouton « Réglages » et tout le bandeau restent en place pour continuer à essayer des variantes.

| Réglage | Valeur par défaut |
| --- | --- |
| Police de « Lejeune » | Playfair |
| Police de « Père & Fils » | Alegreya italique |
| Titre | Moyen, sans cadre, sur une ligne, sans monogramme |
| Police des titres / du texte | Alegreya / Alegreya Sans |
| Tailles | Titres grands, texte moyen, interlignage normal |
| Couleur du fond | Craie |
| Bouteilles | Grille, plus grandes, sur fond uni ; taille « Grandes » |
| Premier bouton de la barre du bas (mobile) | Menu |
| Illustration de la carte | A. Domaine et vignes |
| Actualité punaisée | Médaille d'Or |

## Point d'entrée

| Zone | Modification demandée |
| --- | --- |
| `concepts/index.html` | Devient directement **la vue cavalière** (concept 2). La barre du haut (concepts, déclinaisons, aperçu mobile) **disparaît**. |
| Autres concepts | Restent accessibles en ouvrant directement leur fichier : `1-plan-sequence/index.html`, `3-maison-de-famille/index.html`, etc. |

## Carte (bureau)

### Carte en couleur ou carte à dévoiler : à tester

Question d'UX : les encadrés des lieux (« Les cuvées », « Venir au domaine »…) se perdent un peu dans le dessin. Sur une carte surtout blanche avec quelques touches de couleur, les encadrés clairs ressortent mal, et le dévoilement en couleur n'apporte pas grand-chose à la navigation.

Proposition à tester, avec un réglage **« Carte : à dévoiler / en couleur »** :

| Mode | Comportement |
| --- | --- |
| **En couleur** (proposé) | La carte est **en couleur dès l'arrivée**. Les encadrés blancs, avec leur numéro à gauche, ressortent sur le dessin coloré. Au clic sur un lieu, la couleur de ce lieu **s'intensifie** pendant que sa page est ouverte, puis **revient à la normale** quand on la referme. |
| À dévoiler (actuel) | La carte est blanche et se colore lieu par lieu. Quand **tous les lieux ont été visités**, elle se révèle **entièrement, en couleur**. Une petite icône discrète **juste au-dessus du +** permet de la révéler à tout moment. |

Si le mode « en couleur » est retenu, le dévoilement automatique et l'icône « révéler la carte » n'ont plus lieu d'être.

### Lisibilité des encadrés

| Zone | Modification demandée |
| --- | --- |
| Encadrés des lieux | Renforcer leur présence sur le dessin. Ajouter un réglage **« Encadrés : transparents (actuel) / blancs / blancs avec ombre »**. Aujourd'hui le fond est un blanc à 74 % d'opacité : le texte reste lisible (contraste 4,5:1 minimum, voir l'audit), mais l'encadré se fond dans le paysage. |

### Autres modifications

| Zone | Modification demandée |
| --- | --- |
| Bouton « recentrer » (en bas à droite) | **Le retirer.** Garder le + et le −. Voir l'explication ci-dessous. |
| « vers Verzy » et « vers Ambonnay » | **Les remettre**, mais seulement comme **indications de direction** : pas de lien, pas de clic. Ajouter un réglage pour les afficher ou les masquer (affichées par défaut). |
| Cadrage de la version B (façade) | Sur bureau, la vue d'ensemble n'est pas bien centrée : le point **« Venir au domaine »** passe sous la légende ou hors de l'écran. Recadrer la vue de départ de la version B pour que **les six lieux soient visibles** entre la légende et le bord droit. |

### Des points qui disparaissent à l'ouverture d'une page

**Constat.** Quand on ouvre une page, certains points de la carte disparaissent et d'autres non. Avec « La maison », quelques-uns seulement ; avec « Les cuvées », tous. On dirait un bug.

**Explication.** C'est voulu dans le code, mais la règle ne se voit pas. Un point qui passerait **sous** un élément fixe est masqué d'un coup, au lieu d'être recouvert. Les éléments fixes sont le titre, la légende, les boutons de zoom et la page ouverte.

- « La maison » s'ouvre dans une page étroite, à droite : seuls les points qui tombent derrière elle ou derrière le zoom, qui se décale avec elle, disparaissent.
- « Les cuvées » s'ouvre en grand, jusqu'à la légende : la page couvre presque toute la carte, donc tous les points disparaissent.
- Le point disparaît sans transition, et l'ensemble dépend de la taille de l'écran et du cadrage. D'une page à l'autre, le résultat paraît aléatoire.

**À trancher**, trois possibilités :

| Option | Comportement |
| --- | --- |
| **A. Ne plus rien masquer** (recommandée) | La page ouverte se pose sur la carte comme une feuille : les points dessous sont simplement **recouverts**, comme le reste du dessin. Tous les points restent à l'écran, sans aucune disparition. On garde seulement le retrait de l'affichette quand elle est coupée par le bord de l'écran. |
| B. Masquer, mais en douceur | On garde la règle actuelle, mais les points s'effacent en fondu et reviennent à la fermeture. Plus doux, mais toujours variable d'une page à l'autre. |
| C. Mode « lecture » | Dès qu'une page est ouverte, **tous** les autres points s'estompent (ils restent visibles, à 30 % environ), seul le lieu ouvert reste net. Le comportement devient le même partout, et l'attention va à la page. |

Si l'option A ou C est retenue, l'ajouter aussi comme réglage pour comparer en direct (« Points pendant la lecture : recouverts / estompés »).

**À quoi servait le bouton « recentrer » ?** Il ramène à la vue d'ensemble de départ quand on s'est perdu après avoir zoomé ou déplacé la carte. Il aide aussi un peu l'accessibilité : quelqu'un qui ne peut pas faire glisser la carte (souris difficile à tenir, commande vocale) peut revenir au départ en un clic. Mais le clic sur le titre « Lejeune Père & Fils » fait déjà exactement la même chose, et le − permet aussi de revenir en arrière. On peut donc le retirer sans perte. Son icône en forme de cible évoque d'ailleurs plutôt « ma position » (géolocalisation), d'où la confusion.

## Page « La maison »

| Zone | Modification demandée |
| --- | --- |
| Photo de la vue par la fenêtre | **La retirer de la page.** Elle redevient uniquement l'easter egg : le repère de la fenêtre sur la carte, qui ouvre la modale. |
| Encadré « À recueillir auprès de la famille » | **Le retirer.** |
| Légende de la modale de la fenêtre | Remplacer « La vue que la famille a chaque matin, depuis une fenêtre de la maison. » par **« Les vignes, depuis la maison. »** (choisie le 15/11). |

## Les cuvées

| Zone | Modification demandée |
| --- | --- |
| Disposition et fond | **Grille plus grande sur fond uni** (confirmé). La grille permet d'ajouter ou de retirer des bouteilles sans casser la mise en page. |
| Réglage du fond | Ajouter un réglage séparé **« Fond de la liste : uni / coloré »**, indépendant de la disposition (uni par défaut). |
| Filet sous les bouteilles | Le petit trait fin sous les bouteilles (mode « Rangée ») est **de trop** : le retirer. |
| Fond de la fiche cuvée | Le fond uni teinté de la fiche ne plaît pas : le fond de la fiche prend **la même couleur que le fond de la page**. On garde l'illustration en arrière-plan et la tache de couleur. |

## Les actualités

| Zone | Modification demandée |
| --- | --- |
| Image d'une actualité | Proposer un **emplacement pour une petite image** à côté de chaque actualité (photo de la médaille, des vendanges, de la René Louis…). L'image est facultative : une actualité sans image garde la mise en page actuelle. Dans les données, un champ `image` facultatif par actualité. |

## Page « Nous contacter »

| Zone | Modification demandée |
| --- | --- |
| Champ « Message » | Retirer les **lignes** dans la zone de texte : trop « carnet de bord ». Un champ sobre, sans réglure. |
| Adresse → Google Maps | **L'adresse devient cliquable** et ouvre Google Maps, comme sur le site actuel. Pas de lien supplémentaire. |

**Le lien vers Google Maps : utile, pas superflu.** Sur mobile, c'est sans doute l'action la plus utile du site pour un visiteur qui vient au domaine : un toucher sur l'adresse ouvre l'application de navigation, déjà réglée sur la bonne adresse. Mise en œuvre conseillée :

- un **simple lien** sur l'adresse (`https://www.google.com/maps/search/?api=1&query=…`), qui ouvre l'application sur téléphone et le site sur ordinateur ;
- **pas de carte Google intégrée** dans la page : elle pèserait lourd, déposerait des cookies (consentement obligatoire) et ferait concurrence à la carte dessinée ;
- le même lien sur l'adresse de l'étape « Venir » de l'accueil mobile ;
- pour le lecteur d'écran, le lien précise qu'il ouvre Google Maps dans un nouvel onglet.

## Langues

Le site sera traduit en **plus de deux langues** : français, anglais, chinois simplifié et japonais. Le chinois traditionnel est à reconfirmer, il serait sans doute peu utilisé. Le sélecteur ci-dessous fonctionne de la même façon avec quatre ou cinq langues. Le sélecteur actuel « FR / EN », en bas de la légende, ne tient plus avec cinq langues ni avec des écritures différentes.

| Zone | Modification demandée |
| --- | --- |
| Sélecteur | Remplacer « FR / EN » par **un seul bouton** qui montre la langue courante, avec une petite icône de globe (ex. « 🌐 Français »), et qui ouvre une **courte liste**. |
| Noms des langues | Chaque langue est écrite **dans sa propre langue** : Français, English, 简体中文, 繁體中文, 日本語. Pas de drapeaux : un drapeau désigne un pays, pas une langue (le chinois traditionnel concerne Taïwan et Hong Kong, l'anglais plusieurs pays). |
| Emplacement | Bureau : à la place de « FR / EN », dans le pied de la légende. Mobile : dans le menu (tiroir de la légende), pas dans la barre du bas qui garde ses trois boutons. |
| Adresses | Une adresse par langue (`/en/`, `/zh-hans/`, `/zh-hant/`, `/ja/`), avec les balises `hreflang`, pour que chaque version soit trouvée par les moteurs de recherche et puisse se partager. |
| Accessibilité | Chaque nom de langue porte son attribut `lang` (`lang="ja"` sur « 日本語 »…), pour être bien prononcé par les lecteurs d'écran. Le bouton indique s'il est ouvert (`aria-expanded`). |
| Polices | Alegreya ne contient pas les caractères chinois ni japonais. Prévoir des polices compatibles (par exemple Noto Serif SC, TC et JP), **chargées seulement dans la langue concernée**, car elles sont très lourdes. Vérifier aussi la longueur des textes traduits dans les encadrés de la carte et la légende. |
| En attendant | Tant que les traductions n'existent pas, ne pas montrer de sélecteur qui ne mène nulle part (voir l'audit). |

## Labels et certifications

Intégrer les trois logos présents sur le site actuel : **Viticulture Durable en Champagne**, **Vignerons Indépendants** et **Haute Valeur Environnementale**. Aujourd'hui, la page « Les parcelles » les cite seulement en texte.

| Zone | Modification demandée |
| --- | --- |
| Page « Les parcelles » | Remplacer les étiquettes en texte par **les trois logos**, avec une ligne d'explication sous chacun. |
| Pied de page | ~~Les trois logos en petit dans le pied des pages et de la légende.~~ **Refusé le 16/11** : pas de logos dans le pied de page. |
| Fichiers | Les trois logos du site actuel sont récupérés dans `shared/labels/` (voir `SOURCES.md`) : HVE (225 px), Viticulture Durable en Champagne (500 px), Vignerons Indépendants (565 × 788 px). Ce sont des images basse définition sur **fond blanc opaque** : il faudra les détourer ou les poser sur une pastille blanche. Pour la mise en ligne, demander les **fichiers vectoriels officiels (SVG ou PDF)** à la famille ou aux organismes. |
| Chartes | Vérifier la charte d'usage de chaque logo (couleurs imposées, version monochrome autorisée, taille minimale) avant de les passer en encre pour les fondre dans le dessin. |
| Accessibilité | Chaque logo a un texte de remplacement avec le nom complet du label (« Haute Valeur Environnementale »). |

## Mentions légales, cookies et mesure d'audience

Le site final sera construit sous **WordPress**, avec un outil de mesure d'audience (Google Analytics ou autre). Le site actuel n'a **pas de page de mentions légales** : seulement « © Copyright SCEV Lejeune - 2019 » en pied de page. Voici ce qu'il faut prévoir. C'est une proposition de structure, **à faire relire par un professionnel** (avocat, expert-comptable ou interprofession) avant la mise en ligne.

### Les pages à créer

| Page | Pourquoi | Contenu |
| --- | --- | --- |
| **Mentions légales** | Obligatoire pour tout site professionnel (loi pour la confiance dans l'économie numérique, LCEN). | Raison sociale (SCEV Lejeune) et nom commercial (Champagne Lejeune Père & Fils), forme juridique et capital, adresse du siège, téléphone et courriel, numéro RCS ou SIRET, numéro de TVA intracommunautaire, nom du directeur de la publication, nom, adresse et téléphone de l'**hébergeur**. Crédits des photos et des illustrations. |
| **Politique de confidentialité** | Obligatoire dès qu'on collecte des données personnelles (RGPD). C'est le cas du formulaire de contact. | Quelles données (nom, courriel, message), pour quoi faire (répondre, traiter une commande), combien de temps elles sont gardées, qui y a accès, les droits du visiteur (accès, rectification, effacement) et comment les exercer, le droit de se plaindre à la CNIL. Une phrase courte sous le formulaire renvoie vers cette page. |
| **Gestion des cookies** | Obligatoire si un outil dépose des cookies qui demandent un consentement (c'est le cas de Google Analytics). | Liste des cookies, leur rôle et leur durée, et un lien « Gérer mes cookies » pour changer d'avis à tout moment. |
| **Conditions générales de vente** | Nécessaires **si le site sert à vendre** : le bouton « Commander cette cuvée » et le formulaire de commande vont dans ce sens. | Prix TTC, modalités de commande, de paiement et de livraison ou de retrait, droit de rétractation de 14 jours, garanties, **médiateur de la consommation** (obligatoire pour vendre aux particuliers). À trancher : vrai bon de commande, ou simple demande de contact suivie d'une vente au domaine ? |

### Mesure d'audience et cookies

Deux voies, à choisir :

| Option | Conséquence |
| --- | --- |
| **A. Un outil exempté de consentement** (recommandé) : **Matomo**, installé sur le WordPress et réglé selon les recommandations de la CNIL. | **Pas de bandeau cookies** à afficher, tant qu'aucun autre service n'en dépose. Le site reste propre, la carte n'est pas masquée par un bandeau à l'arrivée, et les données restent chez vous. On voit l'essentiel : visites, pages vues, provenance, appareils. |
| B. **Google Analytics** | Il faut un **bandeau de consentement** avant tout dépôt de cookie, avec un bouton « Tout refuser » aussi visible que « Tout accepter », et le mode de consentement de Google (Consent Mode v2). Sur WordPress, une extension s'en charge (Complianz, CookieYes, Axeptio…). Une bonne partie des visiteurs refuse : les chiffres sont incomplets. |

### Points de vigilance sous WordPress

- **Polices** : héberger les polices sur le site au lieu de les charger depuis Google Fonts. Chaque chargement envoie l'adresse IP du visiteur à Google, ce qui a déjà valu des condamnations en Europe. C'est aussi plus rapide.
- **Formulaire** : protéger contre les robots sans reCAPTCHA de Google, qui dépose des cookies. Utiliser par exemple un champ piège invisible.
- **Contenus intégrés** : pas de vidéo YouTube, de carte Google ni de fil Instagram intégrés sans consentement préalable. Des liens simples ne posent pas de problème, comme l'adresse vers Google Maps.
- **Commentaires WordPress** : les désactiver, ils déposent des cookies et sont inutiles ici.

### Spécificités d'un site de champagne

- **Loi Évin** : la publicité pour l'alcool est autorisée sur internet, mais encadrée. Le contenu doit rester informatif : origine, terroir, cépages, mode d'élaboration, histoire de la maison, distinctions. Pas d'association à la fête, à la séduction, au sport ou à la réussite sociale. La maquette actuelle respecte cet esprit.
- **Message sanitaire** : « L'abus d'alcool est dangereux pour la santé, à consommer avec modération » sur toutes les pages. Il est déjà présent, à garder dans chaque langue.
- **Mineurs** : la vente d'alcool aux mineurs est interdite. Si le site prend des commandes, prévoir une case « Je certifie avoir 18 ans ou plus » dans le formulaire de commande, et la mention de l'interdiction dans les CGV. Une page d'accueil « Avez-vous 18 ans ? » n'est pas obligatoire en France. Beaucoup de domaines en mettent une, mais elle gênerait l'arrivée sur la carte : à décider.

### Pied de page et copyright

- Mention : **« © 2026 SCEV Lejeune · Champagne Lejeune Père & Fils »**, avec l'année mise à jour automatiquement.
- Liens discrets : **Mentions légales · Confidentialité · Cookies** (et **CGV** s'il y a vente), à côté du message sanitaire.
- Bureau : dans le pied de la légende et des pages ouvertes. Mobile : dans le menu.
- Ces pages s'ouvrent comme les autres pages de la carte, sur fond uni, sans numéro sur la carte.

## Mobile

| Zone | Modification demandée |
| --- | --- |
| Retour à l'accueil | Après « Entrer dans la maison » puis fermeture, la position de défilement est gardée. Une page ouverte doit **toujours s'ouvrir en haut**, et l'accueil ne doit pas défiler derrière elle : à la fermeture, on le retrouve là où on l'avait laissé. |
| « Voir tout le domaine » | **Le retirer de l'accueil** : il mène à une vue peu claire, difficile à parcourir, et fait doublon. Le bouton « Le domaine » de la barre du bas, lui, est **gardé**. |
| Liens « Ouvrir la page » | Trop répétitifs (pressoir, parcelles, actualités). Les remplacer par des **titres soulignés et cliquables**. Garder « Voir les cuvées » avec les bouteilles, qui fonctionne bien. |
| Le reste du mobile | Validé, pas de changement. |

## Audit d'accessibilité

Relecture du code de `2-vue-cavaliere/` (HTML, CSS, JS) au 15/11, sur la base des critères WCAG 2.2 niveau AA. Les contrastes ont été calculés à partir des couleurs du CSS, sur le fond Craie (`#F3EEE3`). Un test au lecteur d'écran (NVDA ou VoiceOver) reste à faire.

### Ce qui est déjà en place

- Langue de la page (`lang="fr"`), titre et description renseignés.
- Lien d'évitement « Aller à la légende » au début de la page.
- La carte se pilote au clavier : flèches pour se déplacer, + et − pour zoomer. Une aide cachée décrit ces gestes au lecteur d'écran.
- La légende donne la liste de tous les lieux : on peut tout atteindre sans toucher à la carte.
- Tous les boutons d'icône ont un nom (« Zoomer », « Refermer la page »…). Les icônes décoratives sont masquées au lecteur d'écran.
- Anneau de focus visible sur les boutons et les liens.
- Cibles tactiles de 44 px pour l'essentiel des boutons.
- Les animations sont coupées quand le système demande de réduire les mouvements.
- Formulaire : chaque champ a son étiquette, les choix « Votre demande » sont groupés sous une légende.

### Contrastes du texte

| Couleur du texte | Sur | Contraste | Verdict (4,5:1 exigé, 3:1 pour les grands titres) |
| --- | --- | --- | --- |
| Encre `#2E2620` | Fond Craie | 12,8:1 | Conforme |
| Encre secondaire `#5A4C40` (sous-titres, légendes, mention Évin) | Fond Craie | 7,1:1 | Conforme |
| Encre tertiaire `#6E5F4F` (indications du formulaire, choix de langue) | Fond Craie | 5,3:1 | Conforme |
| Blanc cassé sur le bouton lie-de-vin (« Venir », « Envoyer ») | `#8E2F3A` | 7,5:1 | Conforme |
| Texte des encadrés sur la carte | Blanc à 74 % posé sur le dessin | 4,6:1 au pire (sur les zones les plus sombres) | Conforme, mais juste : le passage à des encadrés blancs pleins le renforcerait |
| Encre secondaire (« Premier Cru », « Grand Cru ») | Teinte Millésime `#D9B07A` | 4,1:1 | **Non conforme**, seulement en mode « fond coloré » de la liste des cuvées |

### À corriger

**Fait le 29/12**, avec un contrôle automatique axe-core (WCAG 2.2 A et AA) sans erreur sur toutes les pages principales, au bureau et sur mobile. Précisions :

- La brume et le point rouge bougent moins de 5 secondes à l'arrivée, puis se posent (critère 2.2.2) : pas besoin de bouton pause.
- En plus de l'audit : un lieu recouvert par la page ouverte n'est plus atteignable au clavier, et un lieu hors de la vue vient à l'écran quand il prend le focus.
- Le sélecteur de langues est gardé ; l'annonce « bientôt disponible » est lue dans la bonne langue.
- Reste à faire : l'envoi réel du formulaire (WordPress) et un test avec un vrai lecteur d'écran.

| Priorité | Constat | Correction proposée |
| --- | --- | --- |
| Haute | **Pas de titre principal (`h1`) sur bureau.** Le seul `h1` est celui de l'accueil mobile, masqué sur grand écran. Un lecteur d'écran ne trouve donc pas le titre de la page. | Faire du titre « Lejeune Père & Fils » le `h1`, ou ajouter un `h1` masqué visuellement. |
| Haute | **Le focus ne revient pas à sa place quand on referme une page.** Après la croix ou Échap, le focus reste perdu dans la page ; au clavier, on doit repartir du début. | Renvoyer le focus sur le lieu (repère ou ligne de légende) qui a ouvert la page. |
| Haute | **La fenêtre (easter egg) n'enferme pas le focus.** Elle se déclare modale, mais la touche Tab sort de la fenêtre vers la carte derrière. À la fermeture, le focus ne revient pas sur le repère de la fenêtre. | Garder le focus dans la fenêtre tant qu'elle est ouverte (ou utiliser l'élément `<dialog>`), puis le rendre au repère. |
| Moyenne | **Sur mobile, la page ouverte couvre tout l'écran, mais ce qui est dessous reste atteignable** au clavier et au lecteur d'écran (carte, barre du bas). | Rendre le reste de la page inerte (`inert`) tant qu'une page est ouverte en plein écran. |
| Moyenne | **Le formulaire accepte d'être envoyé vide** et affiche « Merci ». Les champs obligatoires ne sont pas signalés. | Indiquer les champs obligatoires, afficher un message d'erreur relié au champ (`aria-describedby`). À faire avec le branchement du formulaire. |
| Moyenne | **Le focus des champs du formulaire** n'est marqué que par un trait du bas un peu plus épais. | Ajouter un contour ou un trait nettement plus visible au focus. |
| Moyenne | **Le texte « Premier Cru / Grand Cru »** est sous le seuil de contraste sur certaines teintes (mode « fond coloré »). | Passer ce texte en encre pleine sur fond coloré. Sans objet si le fond uni reste la règle. |
| Basse | **L'état « lieu visité »** n'est montré que par une couleur (vert pâle, contraste 1,2:1 avec le fond) et n'est pas annoncé au lecteur d'écran. | Ajouter « visité » au nom du lieu pour le lecteur d'écran ; la tache verte reste comme signe visuel. |
| Basse | **La brume sur la forêt et le point qui pulse** bougent sans fin. Ils sont coupés si le système le demande, mais il n'y a pas de bouton pause. | Arrêter la brume après quelques passages, ou la coupler au réglage « réduire les animations ». |
| Basse | **La médaille sur la liste des cuvées** porte son nom sur un simple `span` : il n'est pas lu de façon fiable. | Mettre le texte en clair, masqué visuellement, plutôt qu'un `aria-label`. |
| Basse | **Le bouton « EN »** est présenté comme un interrupteur, mais il n'affiche qu'un message (« traduction à venir »). | Le retirer tant que les traductions n'existent pas, puis le remplacer par le nouveau sélecteur de langues (voir « Langues »). |

## Performances

Constats tirés du poids des fichiers et du code. Une mesure réelle (Lighthouse, réseau ralenti, téléphone d'entrée de gamme) reste à faire.

| Constat | Proposition |
| --- | --- |
| **Sur un grand écran, la carte charge deux images de 3 200 px** : le trait (WebP, 1,5 Mo pour la version A) et la couleur (JPG, 1,9 Mo), soit environ 3,4 Mo avant toute interaction. | Si la carte passe **en couleur**, une seule image suffit : supprimer le calque du trait, convertir la couleur en WebP ou AVIF (gain attendu de 40 à 60 %) et la servir en plusieurs tailles (1 600, 2 400, 3 200 px) selon l'écran. |
| **Le titre change de police après l'arrivée** : Playfair (« Lejeune ») est chargée par le script des réglages, après le reste. Le titre s'affiche d'abord dans une autre police, puis saute. | Une fois la configuration figée, charger Playfair dans l'en-tête avec les autres polices, et seulement les graisses utilisées (aujourd'hui 5 graisses d'Alegreya et 4 d'Alegreya Sans). À terme, héberger les polices sur le site. |
| **Effets coûteux pour le processeur graphique** : taches d'aquarelle en masques superposés avec flou et mode de fusion, brume floutée animée en continu, carte de 3 200 px gardée en mémoire graphique. | Couper la brume quand la carte n'est pas visible ou après quelques passages. En mode « en couleur », les taches animées disparaissent en grande partie. |
| **Recalcul à chaque image pendant un glissé** : la fonction qui masque les repères cachés sous la légende mesure tous les repères à chaque mouvement. | La limiter à une fois par image (`requestAnimationFrame`) ou à la fin du glissé. |
| **Photos des pages en 1 800 px JPG** (jusqu'à 770 Ko), affichées dans une colonne d'environ 600 px. | Les servir en WebP, en 900 et 1 200 px avec `srcset`. Le chargement différé (`loading="lazy"`) est déjà en place. |
| **Polices chinoises et japonaises** : plusieurs mégaoctets chacune si elles sont chargées entières. | Les charger uniquement sur les versions concernées, en sous-ensembles (Google Fonts découpe déjà les polices CJK par blocs de caractères). |
| **Anciens fichiers de carte** (`carte-trait*.webp`, 2,2 Mo) restés dans le dossier. | Ils ne sont pas chargés, mais à supprimer avant la mise en ligne. |

### Fait le 30/12

- Carte : couleur en WebP, trait et couleur en 1 600, 2 400 et 3 200 px selon l'écran. **Le trait reste chargé en mode « en couleur »** :
  depuis le 16/11 il apparaît sur les bords, sous la couleur. Une image unique demanderait de fusionner les deux, une fois la carte choisie.
- Photos des pages en WebP (600, 900, 1 200 px, `srcset`) ; dessins (pressoir, caisse, feuilles, grappes) de PNG en WebP, à la taille utile.
- Playfair chargée dans l'en-tête, en graisse 700 seulement, et police par défaut du titre dans `style.css`.
- Glissé de la carte : une seule mesure des repères par image affichée.
- Brume : déjà limitée à moins de 5 s le 29/12.
- Images refaites par `outils/images-web.py`, à relancer après l'ajout d'une photo.
- Reste à faire : héberger les polices sur le site, polices chinoises et japonaises au moment des traductions.

### Nettoyage final, une fois les choix du client arrêtés

Le bandeau de réglages et les variantes servent seulement à décider. Tout ce qui n'est pas retenu pèse sur le chargement et sur la maintenance. Quand le client aura tout tranché, il faudra donc **figer ses choix dans le code et supprimer le reste** :

- **Réglages** : retirer le bouton « Réglages », le bandeau, `reglages.js` et `essais.js`. Écrire les valeurs retenues directement dans le CSS (variables de `:root`) et dans `app.js`, sans `data-*` ni lecture de l'adresse (`?carte=a`…).
- **Illustration de la carte** : garder uniquement la version choisie (A ou B). Supprimer l'autre et toutes ses déclinaisons (couleur, trait, 1 600 px, 3 200 px), ainsi que les anciens fichiers `carte-trait*.webp` et `carte-domaine*`. Supprimer aussi ses positions dans `CARTES`.
- **Mode de la carte** : si la carte est en couleur, supprimer le calque du trait et le code des taches à dévoiler (et l'inverse si le mode « à dévoiler » est gardé).
- **Polices** : ne charger que les familles et les graisses retenues, dans l'en-tête de la page, sans chargement par script.
- **Variantes de mise en page** : supprimer les règles CSS des dispositions non retenues (nuancier, rangée, fond coloré, cadres et tailles du titre, encadrés, actualités punaisées non choisies…).
- **Fichiers inutilisés** : passer en revue `shared/photos/` et `shared/illustrations/` et ne publier que les images réellement affichées, dans leurs formats optimisés (WebP ou AVIF, plusieurs tailles).
- **Vérification** : refaire une mesure Lighthouse après ce nettoyage, et la comparer à la mesure faite avant.

## Points ouverts

- [x] Choisir la légende de la modale de la fenêtre. → « Les vignes, depuis la maison. »
- [x] Confirmer la combinaison par défaut des cuvées. → grille plus grande + fond uni.
- [ ] Tester puis choisir le mode de la carte : **en couleur** (proposé) ou **à dévoiler**. → réglage « La carte », en couleur par défaut.
- [x] Choisir le style des encadrés de lieux sur la carte. → blancs avec ombre (décidé le 29/12), réglage retiré.
- [x] Choisir l'actualité punaisée. → choix laissé au client dans l'interface WordPress (décidé le 29/12).
- [ ] Choisir l'illustration de la carte (A ou B) définitive.
- [ ] Valider les textes des trois labels (page « Les parcelles ») et les images choisies pour les actualités.
- [ ] Compléter les pages légales (emplacements surlignés « à compléter »).
- [x] Reprendre les corrections d'accessibilité (audit ci-dessus). → faites le 29/12.
- [x] Reprendre les optimisations de performances. → faites le 30/12 (voir « Fait le 30/12 »).
- [x] Trancher le sort des points de la carte quand une page est ouverte. → recouverts, option A (décidé le 29/12), réglage retiré.
- [ ] Si le mode « à dévoiler » est gardé : choisir l'icône du bouton « révéler la carte » (proposition : un œil ou un petit soleil, au trait, comme le + et le −).
- [x] Garder ou non le lien « Préparer votre venue » sur l'accueil mobile. → gardé (décidé le 29/12).
- [ ] Fournir les images des actualités (facultatives).
- [ ] Confirmer la liste des langues : français, anglais, chinois simplifié, japonais ; chinois traditionnel probablement inutile, à reconfirmer.
- [x] Récupérer les logos des labels sur le site actuel. → `shared/labels/`.
- [ ] Obtenir les logos HVE, Vignerons Indépendants et Viticulture Durable en Champagne en vectoriel, avec leurs chartes d'usage.
- [ ] Choisir l'outil de mesure d'audience : Matomo sans bandeau (recommandé) ou Google Analytics avec bandeau de consentement.
- [ ] Rassembler les informations des mentions légales : forme juridique et capital de la SCEV, SIRET ou RCS, numéro de TVA, directeur de la publication, hébergeur du futur WordPress.
- [ ] Trancher : le site vend-il (bon de commande, donc CGV et médiateur) ou fait-il seulement des demandes de contact ?
- [ ] Décider d'une page « Avez-vous 18 ans ? » à l'arrivée (non obligatoire).
- [ ] Faire relire les pages légales par un professionnel avant la mise en ligne.
- [ ] Faire un test au lecteur d'écran et une mesure Lighthouse après les corrections.
- [ ] Une fois tous les choix arrêtés : retirer les réglages, supprimer l'illustration et les variantes non retenues, alléger polices et images (voir « Nettoyage final »).
