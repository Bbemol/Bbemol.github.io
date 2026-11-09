// Bibliothèque d'inspirations : une entrée par image.
// Pour ajouter une image : la déposer dans images/<categorie>/ puis ajouter une entrée ici.
// - categorie : une clé de CATEGORIES
// - themes : des clés de THEMES (ce que l'image apporte) et éventuellement une de STYLES
// - palette : couleurs relevées à l'œil sur l'image
// - url (facultatif) : adresse du site capturé
// - retenir : ce qui vaut d'être repris ; lejeune : comment l'appliquer au site ; eviter : les pièges

window.CATEGORIES = {
  'sites-web': 'Sites web',
  'gammes': 'Présentation de gamme',
  'affiches': 'Affiches & campagnes'
};

window.THEMES = {
  'typographie': 'Typographie',
  'couleur': 'Couleur',
  'mise-en-page': 'Mise en page',
  'photo': 'Photo',
  'bouteille': 'Mise en scène bouteille',
  'fiche-cuvee': 'Fiche cuvée',
  'accueil': 'Accueil',
  'illustration': 'Illustration'
};

// Familles de style, à mettre aussi dans « themes » (filtre « Style »).
window.STYLES = {
  'luxe-sombre': 'Luxe sombre',
  'luxe-clair': 'Luxe clair',
  'graphique': 'Graphique',
  'vigneron': 'Vigneron',
  'classique': 'Classique'
};

// Ce sur quoi porte « Mon avis » (panneau de détail) : un clic = j'aime, deux = je n'aime pas.
window.ASPECTS = {
  'typographie': 'La typographie',
  'couleur': 'Les couleurs',
  'mise-en-page': 'La mise en page',
  'photo': 'Les photos',
  'bouteille': 'La mise en scène des bouteilles',
  'navigation': 'Le menu / la navigation',
  'ambiance': 'L’ambiance générale',
  'textes': 'Le ton des textes'
};

window.INSPIRATIONS = [
  {
    id: 'chartogne-taillet',
    file: 'images/sites-web/chartogne-taillet-fiche-rose.jpg',
    titre: 'Fiche cuvée « Le Rosé »',
    marque: 'Champagne Chartogne-Taillet',
    categorie: 'sites-web',
    themes: ['fiche-cuvee', 'typographie', 'mise-en-page', 'bouteille'],
    palette: ['#FCFBF4', '#B8432F', '#1E1A16', '#BAB2A1', '#4A2E1E'],
    retenir: [
      'Un récoltant-manipulant comme Lejeune : même registre, sans luxe ostentatoire.',
      'Grandes capitales serif espacées, en rouge brique, sur papier crème.',
      'Fiche en colonne étroite : assemblage, vins de réserve, élevage, chacun avec un petit titre.',
      'Une phrase en grand corps serif pour casser le rythme du texte technique.'
    ],
    lejeune: 'Modèle direct pour la fiche cuvée : passer d’une fenêtre à une vraie page éditoriale, avec les assemblages détaillés du site actuel (85 % Chardonnay…).',
    eviter: 'Les textes de 9–10 px sont illisibles ; garder la finesse mais au moins 16 px pour le texte courant.'
  },
  {
    id: 'shafer',
    file: 'images/sites-web/shafer-accueil.jpg',
    titre: 'Page d’accueil',
    marque: 'Shafer Vineyards (Napa)',
    categorie: 'sites-web',
    themes: ['accueil', 'photo', 'bouteille', 'mise-en-page'],
    palette: ['#0E0F0E', '#F5F2EC', '#B39A5E', '#4E5A35'],
    retenir: [
      'Photo aérienne du domaine plein écran, nom de la maison en très grand serif doré.',
      'Gamme en ligne : bouteilles détourées à taille égale, nom souligné d’un filet.',
      'Bloc « Visit » : photo de paysage en fond, trois expériences avec un appel à réserver.',
      'Alternance clair / sombre qui rythme le défilement.'
    ],
    lejeune: 'Très proche de la nouvelle photo d’accueil (maison au milieu des vignes). La rangée de bouteilles convient aux détourages PNG déjà disponibles.',
    eviter: 'Le doré en relief sur la photo fait vite clinquant ; pour une maison familiale, rester sur un aplat.'
  },
  {
    id: 'lavada',
    file: 'images/sites-web/lavada-accueil.webp',
    titre: 'Page d’accueil parfum',
    marque: 'Lavada (concept)',
    categorie: 'sites-web',
    themes: ['accueil', 'typographie', 'couleur', 'mise-en-page'],
    palette: ['#EAF6FA', '#0F2F33', '#1E7C80', '#CAD0E0'],
    retenir: [
      'Nom de marque géant coupé par le bas de l’écran, le produit posé par-dessus.',
      'Fond très clair teinté, texte d’un seul bleu-vert profond : épuré, deux couleurs.',
      'Accroche en capitales à droite, phrase courte à gauche : composition asymétrique.'
    ],
    lejeune: '« LEJEUNE » géant en bas de l’accueil, avec une bouteille détourée qui le chevauche. Le fond bleu très pâle rejoint le #8ca2af.',
    eviter: 'Esthétique start-up (sans-serif géométrique, avatars « 98 % de clients satisfaits ») : à ne pas reprendre.'
  },
  {
    id: 'fournier',
    file: 'images/sites-web/fournier-pere-fils-accueil.jpg',
    titre: 'Page d’accueil',
    marque: 'Fournier Père & Fils (Sancerre)',
    categorie: 'sites-web',
    themes: ['accueil', 'photo', 'typographie'],
    palette: ['#EDE9DF', '#D9D3C4', '#1C1C1A', '#6E7A3A', '#3F5A2A'],
    retenir: [
      'Une autre maison « Père & Fils » : même promesse familiale, même vocabulaire.',
      'Texte foncé posé directement sur un ciel clair et brumeux, sans voile sombre.',
      'Nom en serif, une ligne de sous-titre avec les appellations, un filet court au-dessus.',
      'Texte calé à gauche, l’arbre et les vignes à droite : la photo garde sa place.'
    ],
    lejeune: 'Exactement la direction de la nouvelle page d’accueil. Variante à essayer : texte aligné à gauche, avec une ligne « Villers-Marmery · Verzy · Ambonnay » sous le nom.',
    eviter: 'Le menu réduit à un bouton rond cache les rubriques ; sur bureau, garder la navigation visible.'
  },
  {
    id: 'chamisal',
    file: 'images/sites-web/chamisal-accueil.jpg',
    titre: 'Page d’accueil',
    marque: 'Chamisal Vineyards (Californie)',
    categorie: 'sites-web',
    themes: ['accueil', 'photo', 'typographie', 'illustration'],
    palette: ['#FFFFFF', '#3A3330', '#5E7A6E', '#B8C64A', '#C08A52'],
    retenir: [
      'Fond blanc en haut qui se fond dans le ciel de la photo : le titre foncé flotte entre les deux.',
      'Bas de la photo déchiré, comme du papier, pour passer à la section suivante.',
      'Courbes de niveau dorées dessinées par-dessus : un rappel du relief et des parcelles.'
    ],
    lejeune: 'Le fondu blanc vers le ciel marche avec background.jpg. Les courbes de niveau pourraient dessiner les coteaux de la Montagne de Reims.',
    eviter: 'Le bord déchiré est un effet très vu ; à n’utiliser qu’avec un vrai détourage, pas un masque générique.'
  },
  {
    id: 'vesper-bench',
    file: 'images/sites-web/vesper-bench-accueil.jpg',
    titre: 'Accueil et histoire du domaine',
    marque: 'Vesper Bench Vineyards (concept)',
    categorie: 'sites-web',
    themes: ['accueil', 'typographie', 'mise-en-page', 'photo'],
    palette: ['#1C2418', '#F6F1E6', '#B8973E', '#2A2A26', '#6E5A8E'],
    retenir: [
      'Titre en grand serif avec un mot en italique : élégant sans être figé.',
      'Bandeau doré en haut de page pour l’info du moment (vendanges, horaires).',
      'Deux appels côte à côte : réserver une dégustation, découvrir les vins.',
      'Paragraphe d’introduction en très grand corps, puis deux colonnes de texte courant.'
    ],
    lejeune: 'Le bandeau convient aux actualités réelles (vendanges, cuvée René Louis d’octobre à décembre). L’italique rejoint le « Père & Fils » en Cormorant italique déjà utilisé.',
    eviter: 'Photo assombrie en fond : c’est ce qu’on cherche à quitter. Les petits surtitres en capitales sont à ne pas reprendre.'
  },
  {
    id: 'uppa',
    file: 'images/sites-web/uppa-gamme-colonnes.jpg',
    titre: 'Gamme en colonnes de couleur',
    marque: 'UPPA Winery (Crimée)',
    categorie: 'sites-web',
    themes: ['bouteille', 'couleur', 'mise-en-page', 'typographie'],
    palette: ['#1B1B1B', '#F0EEE9', '#C5BFA8', '#C09EA2'],
    retenir: [
      'Une colonne pleine hauteur par vin, chacune avec sa couleur douce.',
      'Bouteilles détourées, grandes, alignées ; nom en petites capitales avec une flèche.',
      'Menu en serif sur une colonne sombre à gauche, choix de la langue en bas.'
    ],
    lejeune: 'Pour la grille des cuvées : une colonne par cuvée, teinte tirée de la robe (crème, sable, vieux rose pour le Rosé). Les détourages PNG sont prêts.',
    eviter: 'Au-delà de quatre colonnes ça devient étroit ; avec cinq ou six cuvées, prévoir un défilement horizontal.'
  },
  {
    id: 'natural-saint-nicolas',
    file: 'images/sites-web/natural-saint-nicolas-fiche.jpg',
    titre: 'Fiche vin « Les Clous »',
    marque: 'Natural Food & Beverages',
    categorie: 'sites-web',
    themes: ['fiche-cuvee', 'bouteille', 'typographie', 'photo'],
    palette: ['#2B2B2B', '#FFFFFF', '#8C8C8C', '#1F1F1F'],
    retenir: [
      'Écran coupé en deux : bouteille sur photo de vigne en noir et blanc, fiche technique sur fond blanc.',
      'Assemblage en pourcentages lisible d’un coup d’œil (60 % Chenin…).',
      'Tableau à cases pour température de service, potentiel de garde, accords.'
    ],
    lejeune: 'Le bloc assemblage en pourcentages accueille les chiffres du site actuel (Brut Réserve 85 % Chardonnay / 15 % Pinot Noir). La photo de vigne en noir et blanc garde la bouteille en couleur au premier plan.',
    eviter: 'Les icônes (thermomètre, poisson) font gadget ; le texte seul suffit.'
  },
  {
    id: 'kendall-jackson',
    file: 'images/sites-web/kendall-jackson-fiche.jpg',
    titre: 'Fiche vin en liste',
    marque: 'Kendall-Jackson (concept)',
    categorie: 'sites-web',
    themes: ['fiche-cuvee', 'bouteille', 'typographie', 'couleur'],
    palette: ['#5A8A6E', '#FDF5E8', '#F1E9DC', '#1E2650', '#E0405A'],
    retenir: [
      'Bouteille recadrée en très grand, qui déborde du panneau.',
      'Fiche en liste : intitulé en gras, valeur en dessous, filet entre chaque ligne.',
      'Titre serif bleu marine sur fond blanc, année écrite à la verticale.'
    ],
    lejeune: 'La liste intitulé / valeur est la forme la plus claire pour assemblage, dosage, vieillissement, service. Le bleu marine rejoint le #8ca2af en version foncée.',
    eviter: 'Les valeurs en gris très clair sont illisibles ; garder un contraste suffisant.'
  },
  {
    id: 'mcwilliams',
    file: 'images/sites-web/mcwilliams-syrah-accueil.jpg',
    titre: 'Mise en avant d’une cuvée',
    marque: 'McWilliam’s (concept)',
    categorie: 'sites-web',
    themes: ['bouteille', 'illustration', 'typographie'],
    palette: ['#F7F3EC', '#E3D3B8', '#1A1A1A', '#B08A4A', '#B0463A'],
    retenir: [
      'Bouteille entourée d’une gravure botanique au trait (fleurs, oiseau).',
      'Fond crème avec un village dessiné en filigrane.',
      'Titre serif sur trois lignes, nom de la cuvée et millésime.'
    ],
    lejeune: 'Une gravure au trait (pressoir de 1927, maison, vigne) autour d’une bouteille pour mettre en avant une cuvée, par exemple le Millésime 2019.',
    eviter: 'Le bandeau numéroté 01 / 02 / 03 / 04 n’apporte rien ; les illustrations doivent être faites pour Lejeune, pas tirées d’une banque d’images.'
  },
  {
    id: 'porters',
    file: 'images/sites-web/porters-whiskey-modele.jpg',
    titre: 'Modèle de site « Porter’s »',
    marque: 'Modèle de thème (whisky)',
    categorie: 'sites-web',
    themes: ['bouteille', 'illustration', 'photo'],
    palette: ['#1E1712', '#FFFFFF', '#C8A27A', '#2A2A2A'],
    retenir: [
      'Bouteille au centre, quatre étapes de fabrication autour, chacune avec un petit dessin.',
      'Croquis du paysage en filigrane derrière la bouteille.'
    ],
    lejeune: 'Pour raconter l’élaboration : vendange, pressurage, assemblage, prise de mousse, autour d’une bouteille Lejeune.',
    eviter: 'C’est un modèle générique (texte « lorem ipsum ») : reprendre l’idée du schéma, pas le style.'
  },
  {
    id: 'perrier-jouet',
    file: 'images/sites-web/perrier-jouet-accueil.jpg',
    titre: 'Site de la maison',
    marque: 'Champagne Perrier-Jouët',
    categorie: 'sites-web',
    themes: ['illustration', 'bouteille', 'typographie'],
    palette: ['#F4F4F2', '#8DBA4A', '#C7A26A', '#1F3A28', '#FFFFFF'],
    retenir: [
      'Fond très clair, univers végétal (l’anémone de la bouteille Belle Époque) qui sert de fil conducteur.',
      'Titres en serif italique, rubriques disposées librement autour de la bouteille.',
      'Grand texte doré à moitié caché derrière un objet.'
    ],
    lejeune: 'Montre qu’une maison de Champagne peut être claire et légère plutôt que noire et or. Chercher le motif propre à Lejeune (la vigne, la craie, le pressoir) plutôt qu’un ornement.',
    eviter: 'Site ancien et chargé (fleurs en papier, visages) : une grande maison avec un budget de campagne, hors d’échelle pour un récoltant.'
  },
  {
    id: 'morande',
    file: 'images/gammes/morande-gamme.jpg',
    titre: 'Gamme et distinctions',
    marque: 'Viña Morandé (Chili)',
    categorie: 'gammes',
    themes: ['bouteille', 'photo', 'mise-en-page'],
    palette: ['#FFFFFF', '#4A3B30', '#C8A033', '#7A1E22'],
    retenir: [
      'Chaque bouteille prolongée par une bande photo qui raconte son terroir ou son usage.',
      'Médailles et notes posées sur l’épaule de la bouteille.',
      'Légendes verticales sous chaque bande.'
    ],
    lejeune: 'Une bande photo par cuvée (parcelle, cave, accord). Les médailles réelles (argent 2019 pour la Grande Réserve) trouvent leur place sur la bouteille.',
    eviter: 'Les légendes verticales se lisent mal ; garder l’idée de la bande photo, pas le texte tourné.'
  },
  {
    id: 'haute-cassagne',
    file: 'images/gammes/haute-cassagne-trois-cuvees.jpg',
    titre: 'Trois cuvées, trois univers',
    marque: 'Château de la Haute Cassagne',
    categorie: 'gammes',
    themes: ['couleur', 'bouteille', 'typographie'],
    palette: ['#F1D5C8', '#F3EEE6', '#ECD6C7', '#B58E4C', '#1D1B1A'],
    retenir: [
      'Un fond de couleur par cuvée, tiré de sa robe.',
      'Deux mots par cuvée (« Fruité & Délicat ») : on comprend sans jargon.',
      'Petit filet doré sous chaque titre.'
    ],
    lejeune: 'Teinter le fond de chaque cuvée : or pâle pour le Brut Réserve, saumon pour le Rosé, or soutenu pour le Demi-Sec. Deux mots par cuvée pour l’amateur.',
    eviter: 'Les fruits et fleurs générés par IA donnent un rendu catalogue ; préférer de vraies photos du domaine.'
  },
  {
    id: 'meysari',
    file: 'images/affiches/meysari-vignoble-bouteille.jpg',
    titre: 'Affiche vignoble et bouteille',
    marque: 'Meysari (Azerbaïdjan)',
    categorie: 'affiches',
    themes: ['photo', 'bouteille', 'mise-en-page'],
    palette: ['#4C8FCB', '#6B7A32', '#8A5A35', '#FFFFFF', '#1A1A1A'],
    retenir: [
      'Photo de vignoble en haut, fond blanc en bas : la bouteille détourée chevauche la limite.',
      'Nom de la maison en capitales serif fines, blanches, dans le ciel.'
    ],
    lejeune: 'Même principe que l’accueil actuel : le ciel porte le nom. Une bouteille détourée qui déborde de la photo vers la section suivante ferait la transition vers les cuvées.',
    eviter: 'Montage un peu chargé (tonneaux, verre, bouteille) : une seule bouteille suffit.'
  },
  {
    id: 'pommery',
    file: 'images/affiches/pommery-affiche.webp',
    titre: 'Affiche « Every cork »',
    marque: 'Champagne Pommery (concept)',
    categorie: 'affiches',
    themes: ['couleur', 'typographie', 'bouteille'],
    palette: ['#66AAB8', '#1F3FA8', '#D9DAD6', '#C9A65A'],
    retenir: [
      'Bleu en signature de marque pour un champagne, loin du noir et or attendu.',
      'Nom de la maison en capitales énormes derrière l’affiche, recadré.',
      'Fond gris clair dégradé, bouteille et bouchon isolés.'
    ],
    lejeune: 'Conforte le choix du bleu #8ca2af comme couleur de la maison, à associer au doré du site.',
    eviter: 'Le personnage en robe relève de la publicité de grande maison ; hors du ton familial.'
  },
  // ---------- Captures de sites réels (novembre 2026) ----------
  {
    id: 'krug-accueil',
    file: 'images/sites-web/krug-accueil.jpg',
    url: 'https://www.krug.com/fr',
    titre: 'Accueil en récit défilant',
    marque: 'Champagne Krug',
    categorie: 'sites-web',
    themes: ['accueil', 'photo', 'mise-en-page', 'luxe-sombre'],
    palette: ['#5E564C', '#E9DCC4', '#C5A46A', '#1E1A15', '#F2EEE6'],
    retenir: [
      'Une seule photo d’ambiance plein écran, floue au premier plan : la bouteille est au centre, nette, sans texte autour.',
      'Cadre fin à 60 px des bords, menu et « Où trouver Krug » écrits à la verticale dans la marge.',
      'Indications en italique serif (« Faites défiler pour découvrir », « Partie 1 ») : on lit un livre, pas un site marchand.',
      'Un fil doré manuscrit traverse l’écran et guide le défilement.'
    ],
    lejeune: 'Le cadre fin et les libellés verticaux sont faciles à reprendre sur la photo du domaine. La narration « Partie 1, 2, 3 » colle aux trois panneaux horizontaux de l’histoire.',
    eviter: 'Tout repose sur une photographie de très haut niveau ; avec une photo moyenne, le dispositif tombe à plat.'
  },
  {
    id: 'bollinger-accueil',
    file: 'images/sites-web/bollinger-accueil.jpg',
    url: 'https://www.champagne-bollinger.com/',
    titre: 'Accueil : bouteille en majesté',
    marque: 'Champagne Bollinger',
    categorie: 'sites-web',
    themes: ['accueil', 'bouteille', 'typographie', 'luxe-sombre'],
    palette: ['#14151C', '#B49A62', '#FFFFFF', '#6E5634', '#F6F6F4'],
    retenir: [
      'Bannière sombre : bouteille photographiée devant un disque lumineux, nom de la cuvée en grand serif à droite.',
      'Boutons pleins or mat, capitales espacées, très lisibles.',
      'Puis grille de deux cuvées sur fond blanc : photo carrée, nom en serif, une ligne d’accroche, un bouton.',
      'Alternance bannière noire / sections blanches qui rythme la page.'
    ],
    lejeune: 'La grille « photo carrée + nom + accroche + bouton » convient tel quel à la page des cuvées. Le doré mat est proche de l’accent du site (#A6884F).',
    eviter: 'Photos de studio coûteuses ; avec les détourages PNG, préférer un fond uni plutôt qu’un décor imité.'
  },
  {
    id: 'roederer-accueil',
    file: 'images/sites-web/roederer-accueil.jpg',
    url: 'https://www.louis-roederer.com/fr',
    titre: 'Accueil éditorial clair',
    marque: 'Champagne Louis Roederer',
    categorie: 'sites-web',
    themes: ['accueil', 'typographie', 'mise-en-page', 'photo', 'luxe-clair'],
    palette: ['#FFFFFF', '#E6D9C4', '#B08A4E', '#2B2B33', '#8A8A8A'],
    retenir: [
      'Logo centré, menu en petites capitales grises séparées par des filets verticaux.',
      'Chapeau en grand serif italique, centré, comme l’introduction d’un article de magazine.',
      'Photos macro (raisin, craie, étiquette) en lumière rasante : la matière raconte le terroir.',
      'Grille texte / photo en damier, larges marges blanches.'
    ],
    lejeune: 'Le chapeau en serif italique se fait très bien avec Cormorant Garamond. Les gros plans de matière (craie, raisin) sont réalisables sans studio.',
    eviter: 'Le texte courant gris clair sur blanc est trop pâle ; garder un contraste suffisant.'
  },
  {
    id: 'ruinart-accueil',
    file: 'images/sites-web/ruinart-accueil.jpg',
    url: 'https://www.ruinart.com/fr-fr',
    titre: 'Accueil tons craie et boutique',
    marque: 'Champagne Ruinart',
    categorie: 'sites-web',
    themes: ['accueil', 'couleur', 'bouteille', 'luxe-clair'],
    palette: ['#C9BFB2', '#FFFFFF', '#2A2522', '#B98A4A', '#E7E4DF'],
    retenir: [
      'Photos désaturées couleur craie : une palette chaude et calme, sans noir ni doré criard.',
      'Logo gothique au centre, menu en capitales espacées.',
      'Carrousel de bouteilles détourées sur blanc, nom en capitales et petite catégorie au-dessus (« Prestige »).',
      'Une barre de progression fine sous le carrousel au lieu de flèches.'
    ],
    lejeune: 'Le carrousel de bouteilles détourées est exactement ce que permettent les PNG de Lejeune ; la barre de progression fine convient au carrousel mobile déjà prévu.',
    eviter: 'Le registre très boutique (prix, étuis personnalisés) n’est pas l’objet du site.'
  },
  {
    id: 'billecart-accueil',
    file: 'images/sites-web/billecart-accueil.jpg',
    url: 'https://www.champagne-billecart.fr/fr',
    titre: 'Accueil en menu de tuiles',
    marque: 'Champagne Billecart-Salmon',
    categorie: 'sites-web',
    themes: ['accueil', 'mise-en-page', 'luxe-sombre'],
    palette: ['#141414', '#C8A24A', '#FFFFFF', '#5A5A5A'],
    retenir: [
      'Vidéo de bulles floues en fond, et au centre cinq grandes tuiles translucides : icône, titre, une ligne.',
      'Le menu est l’accueil : on choisit tout de suite où aller.',
      'Icônes au trait fin, cohérentes entre elles.'
    ],
    lejeune: 'Idée simple pour un petit site : l’accueil propose directement Cuvées / Histoire / Actualités / Contact sur la photo du domaine.',
    eviter: 'Les tuiles grises semi-transparentes sur vidéo vieillissent mal et manquent de contraste.'
  },
  {
    id: 'taittinger-accueil',
    file: 'images/sites-web/taittinger-accueil.jpg',
    url: 'https://www.taittinger.com/',
    titre: 'Accueil cinématographique',
    marque: 'Champagne Taittinger',
    categorie: 'sites-web',
    themes: ['accueil', 'typographie', 'photo', 'mise-en-page', 'luxe-clair'],
    palette: ['#FFFFFF', '#0B0B0B', '#C3271E', '#2A2A2A'],
    retenir: [
      'Fond blanc, logo en capitales grasses, menu en petites capitales très espacées (police géométrique large).',
      'Vidéo en bandeau encadré par les marges, comme un écran de cinéma.',
      'Plus bas : grande citation de la famille en serif fin, puis texte et photos décalés en quinconce.'
    ],
    lejeune: 'La citation en grand corps est un bon moyen de faire parler la famille Lejeune. Le cadrage « écran » rejoint l’esprit Cinéma de la maquette v3.',
    eviter: 'Les blocs qui apparaissent au défilement laissent de grands vides si l’animation ne se déclenche pas ; prévoir un état visible par défaut.'
  },
  {
    id: 'ayala-accueil',
    file: 'images/sites-web/ayala-accueil.jpg',
    url: 'https://www.champagne-ayala.fr/',
    titre: 'Accueil : la façade de la maison',
    marque: 'Champagne Ayala',
    categorie: 'sites-web',
    themes: ['accueil', 'typographie', 'photo', 'classique'],
    palette: ['#8FA3B5', '#E8E2D6', '#B5524A', '#FFFFFF', '#3D3D3D'],
    retenir: [
      'Photo de la façade (brique et pierre) plein écran : le bâtiment est l’emblème.',
      'Accroche en deux temps : « Révéler » en serif gras, « L’ESSENTIEL » en capitales très espacées, décalés.',
      'Menu blanc en capitales espacées posé directement sur la photo.'
    ],
    lejeune: 'Le jeu serif / capitales espacées décalées fonctionne pour une accroche courte sur la photo du domaine.',
    eviter: 'Texte blanc fin sur une photo chargée : prévoir un léger voile sombre.'
  },
  {
    id: 'larmandier-accueil',
    file: 'images/sites-web/larmandier-accueil.jpg',
    url: 'https://larmandier.fr/fr/',
    titre: 'Accueil de vigneron en biodynamie',
    marque: 'Champagne Larmandier-Bernier',
    categorie: 'sites-web',
    themes: ['accueil', 'mise-en-page', 'photo', 'vigneron'],
    palette: ['#FFFFFF', '#D4B24C', '#2E2B28', '#7A8B3A', '#F3EEE4'],
    retenir: [
      'Même registre que Lejeune : famille de vignerons, grands crus, ton direct.',
      'Encart blanc à filet doré qui chevauche la photo, avec les armoiries et une phrase de présentation.',
      'Blocs en damier photo / texte : petits liens dorés, titre en capitales, une phrase, un bouton.',
      'Photos au soleil rasant, vignes, fûts, service du vin.'
    ],
    lejeune: 'Structure directement transposable : Maison / Vins / Savoir-faire en damier. L’encart qui chevauche la photo fait le lien entre accueil et contenu.',
    eviter: 'Boutons jaune moutarde arrondis et ombres portées : faire plus sobre (filet, capitales).'
  },
  {
    id: 'bereche-accueil',
    file: 'images/sites-web/bereche-accueil.jpg',
    url: 'https://www.bereche.com/',
    titre: 'Accueil paysage, maison familiale',
    marque: 'Champagne Bérêche & Fils',
    categorie: 'sites-web',
    themes: ['accueil', 'photo', 'typographie', 'vigneron'],
    palette: ['#F7F4EF', '#8E8558', '#C9B58A', '#2F2F2A', '#5C6B2E'],
    retenir: [
      '« Père & Fils » comme Lejeune : logo en script avec « Champagne » en capitales au-dessus.',
      'Photo du coteau au soleil couchant, premier plan flou de vigne : chaude et vivante.',
      'Une seule phrase en bas à droite, capitales serif, soulignée d’un filet doré.',
      'En-tête sur papier texturé, menu caché derrière un burger.'
    ],
    lejeune: 'La référence la plus proche en ton. Le filet doré sous l’accroche et le placement en bas à droite fonctionnent avec la photo d’accueil actuelle.',
    eviter: 'Le menu caché dès le bureau oblige à un clic pour tout ; avec quatre pages, les montrer.'
  },
  {
    id: 'jacquesson-accueil',
    file: 'images/sites-web/jacquesson-accueil.jpg',
    url: 'https://champagnejacquesson.com/',
    titre: 'Accueil illustré à l’encre',
    marque: 'Champagne Jacquesson',
    categorie: 'sites-web',
    themes: ['accueil', 'illustration', 'typographie', 'graphique'],
    palette: ['#F4F3F0', '#111111', '#C0101C', '#6E6E6E'],
    retenir: [
      'Aucune photo : une bouteille peinte au pinceau, un seul aplat rouge pour l’étiquette.',
      'Papier légèrement texturé, texte noir en serif de labeur, chiffres-clés en rouge.',
      'Menu en capitales très espacées aligné à droite, en pile.',
      'Citation en italique avant le texte, lien d’action en capitales rouges.'
    ],
    lejeune: 'Montre qu’un site de vigneron peut se passer de photos de studio. Une illustration de la maison ou des cuvées, avec une seule couleur d’accent, donnerait une identité forte.',
    eviter: 'Demande un vrai illustrateur ; une illustration générique ferait amateur.'
  },
  {
    id: 'ridge-accueil',
    file: 'images/sites-web/ridge-accueil.jpg',
    url: 'https://www.ridgewine.com/',
    titre: 'Accueil paysage pur',
    marque: 'Ridge Vineyards (Californie)',
    categorie: 'sites-web',
    themes: ['accueil', 'photo', 'mise-en-page', 'classique'],
    palette: ['#2C3524', '#A9BFC4', '#E9E4D6', '#1B1B1B', '#FFFFFF'],
    retenir: [
      'Le paysage remplit tout l’écran ; nom de la maison en bas à gauche, modeste.',
      'Menu en barre sombre en bas d’écran plutôt qu’en haut.',
      '« Explore » et une flèche fine au centre pour inviter au défilement.'
    ],
    lejeune: 'Le menu en bas laisse le ciel libre en haut de la photo d’accueil : intéressant si le nom « Lejeune » doit occuper le ciel.',
    eviter: 'Menu en bas inhabituel : bien le rendre visible sur mobile.'
  },
  {
    id: 'yquem-accueil',
    file: 'images/sites-web/yquem-accueil.jpg',
    url: 'https://www.yquem.fr/',
    titre: 'Accueil au fil des saisons',
    marque: 'Château d’Yquem (Sauternes)',
    categorie: 'sites-web',
    themes: ['accueil', 'photo', 'luxe-sombre'],
    palette: ['#2A1A10', '#C58A3E', '#E9E7E4', '#B8925A', '#FFFFFF'],
    retenir: [
      'Photo plein cadre d’un détail du chai (porte de cuve en inox, reflets cuivrés) plutôt qu’une bouteille.',
      'Logo posé dans un onglet clair qui pend du haut de l’écran, comme une étiquette.',
      'Un seul mot en bas, « Automne » : le site change avec la saison.'
    ],
    lejeune: 'L’idée de saison est simple et vivante pour un domaine : vendanges, taille, tirage… La page d’accueil pourrait changer de photo et de mot selon le moment de l’année.',
    eviter: 'Menu entièrement caché derrière un burger, peu d’indices de navigation.'
  },
  {
    id: 'cheval-blanc-accueil',
    file: 'images/sites-web/cheval-blanc-accueil.jpg',
    url: 'https://www.chateau-cheval-blanc.com/',
    titre: 'Accueil : la parole aux équipes',
    marque: 'Château Cheval Blanc (Saint-Émilion)',
    categorie: 'sites-web',
    themes: ['accueil', 'photo', 'typographie', 'classique'],
    palette: ['#3B3A33', '#C9A15C', '#F2EFE8', '#B2542D', '#FFFFFF'],
    retenir: [
      'Le château dans la brume d’automne, nom en capitales serif en arc au-dessus.',
      'Une citation d’un membre de l’équipe en serif italique au centre, avec un lien vers le podcast.',
      'Saison en très grandes capitales serif (« AUTOMNE ») et bouton « Écouter » cerclé.',
      'Petit détail vivant en haut à gauche : mois, température, météo du domaine.'
    ],
    lejeune: 'Donner la parole à la famille (citation du père ou du fils) sur la photo du domaine ; la météo du vignoble est un détail charmant et facile à afficher.',
    eviter: 'Beaucoup de texte blanc sur une photo détaillée : soigner le voile sombre pour la lisibilité.'
  },
  {
    id: 'telmont-accueil',
    file: 'images/sites-web/telmont-accueil.jpg',
    url: 'https://www.champagne-telmont.com/',
    titre: 'Accueil engagé et contemporain',
    marque: 'Champagne Telmont',
    categorie: 'sites-web',
    themes: ['accueil', 'typographie', 'mise-en-page', 'graphique'],
    palette: ['#0F0F0D', '#5E6E4F', '#F6F5F2', '#9AA36B', '#FFFFFF'],
    retenir: [
      'Typographie condensée grasse en capitales (type affiche) pour les titres, très moderne pour du champagne.',
      'En-tête découpé en cases par des filets fins (logo | menu | compte | panier | burger).',
      'Écorce et mousse en fond : la nature plutôt que le luxe.',
      'Section claire en deux colonnes : photo de bouteille recadrée, titre condensé énorme.'
    ],
    lejeune: 'Les filets qui structurent l’en-tête sont une idée simple pour un site sobre. Le ton « engagé » intéresse si Lejeune parle de ses pratiques à la vigne.',
    eviter: 'La police condensée grasse jure avec Cormorant ; à n’utiliser que si l’on change de famille typographique.'
  },
  {
    id: 'vilmart-accueil',
    file: 'images/sites-web/vilmart-accueil.jpg',
    url: 'https://www.champagnevilmart.fr/',
    titre: 'Accueil vidéo de maison familiale',
    marque: 'Champagne Vilmart & Cie',
    categorie: 'sites-web',
    themes: ['accueil', 'typographie', 'photo', 'vigneron'],
    palette: ['#F8F6F2', '#1E1A17', '#B33A2A', '#6C4A2F', '#E3C77B'],
    retenir: [
      'Récoltant de Rilly-la-Montagne, voisin de Lejeune en esprit.',
      'Logo script au centre, menu réparti de part et d’autre en serif capitales.',
      'Vidéo encadrée de marges blanches : maison à colombages, vitraux, dégustation.',
      'Le lieu (bâtiment, salle de réception) est montré autant que les vins.'
    ],
    lejeune: 'Montrer la maison et l’accueil au domaine comme argument de visite. Le menu de part et d’autre du logo fonctionne bien avec quatre pages.',
    eviter: 'Six entrées de menu sur deux lignes, tailles inégales : garder une ligne et une taille unique.'
  },
  {
    id: 'laurent-perrier-accueil',
    file: 'images/sites-web/laurent-perrier-accueil.jpg',
    url: 'https://www.laurent-perrier.com/fr',
    titre: 'Accueil en triptyque',
    marque: 'Champagne Laurent-Perrier',
    categorie: 'sites-web',
    themes: ['accueil', 'mise-en-page', 'typographie', 'graphique'],
    palette: ['#FFFFFF', '#D2462E', '#1A1A1A', '#C7B79C', '#BFC4C8'],
    retenir: [
      'Écran coupé en trois colonnes photo, une par savoir-faire, chacune avec titre et lien « Découvrir ».',
      'Grand titre en capitales géométriques très espacées qui traverse les trois photos, sous-titre en serif italique.',
      'Couleurs franches (rouge de la macération) au milieu de photos neutres.'
    ],
    lejeune: 'Le triptyque correspond aux trois panneaux de l’histoire (vigne, cave, famille) : on peut les montrer côte à côte dès l’accueil.',
    eviter: 'Le titre qui chevauche les trois photos devient illisible au milieu ; le poser sur un aplat.'
  },
  {
    id: 'drappier-accueil',
    file: 'images/sites-web/drappier-accueil.jpg',
    url: 'https://www.champagne-drappier.com/fr/',
    titre: 'Histoire illustrée à l’aquarelle',
    marque: 'Champagne Drappier',
    categorie: 'sites-web',
    themes: ['illustration', 'typographie', 'mise-en-page', 'vigneron'],
    palette: ['#EDE8E1', '#2B2622', '#D98A2B', '#B8462A', '#5A3B1E'],
    retenir: [
      'Maison familiale de l’Aube : le bâtiment est dessiné à l’encre et rehaussé d’aquarelle orangée.',
      'Fond papier beige, titre en capitales serif fines soulignées d’un filet.',
      'Texte d’histoire en deux colonnes, serif à empattements, interlettrage large.'
    ],
    lejeune: 'Une aquarelle de la maison Lejeune remplacerait avantageusement les emplacements « Photo à venir » et donnerait un ton familial unique.',
    eviter: 'Texte courant petit et très espacé, fatigant à lire ; garder 17–18 px et un interlettrage normal.'
  },
  {
    id: 'bollinger-fiche',
    file: 'images/sites-web/bollinger-fiche-special-cuvee.jpg',
    url: 'https://www.champagne-bollinger.com/vin/special-cuvee',
    titre: 'Fiche cuvée « Special Cuvée »',
    marque: 'Champagne Bollinger',
    categorie: 'sites-web',
    themes: ['fiche-cuvee', 'mise-en-page', 'typographie', 'bouteille', 'luxe-clair'],
    palette: ['#C9B48E', '#FFFFFF', '#1A1A1A', '#B49A62', '#8E1F2B'],
    retenir: [
      'Bannière : bouteille dans une explosion de poudre dorée, nom de la cuvée en serif blanc à gauche.',
      'Histoire de la cuvée en texte court face à deux photos décalées (accord mets, ambiance).',
      'Bloc « Assemblage » : surtitre rouge, phrase en grand serif, puis détail technique.',
      'Carte des villages d’origine et pourcentages de cépages dans de grands cercles fins.'
    ],
    lejeune: 'Modèle très complet pour la fiche : les pourcentages en cercles et la carte des parcelles mettent en valeur les assemblages déjà rédigés pour Lejeune.',
    eviter: 'Page longue et chargée ; pour un petit domaine, garder l’assemblage et la carte, laisser tomber les photos d’ambiance.'
  },
  {
    id: 'roederer-fiche',
    file: 'images/sites-web/roederer-fiche-collection.jpg',
    url: 'https://www.louis-roederer.com/fr/wine/collection',
    titre: 'Fiche cuvée « Collection »',
    marque: 'Champagne Louis Roederer',
    categorie: 'sites-web',
    themes: ['fiche-cuvee', 'photo', 'mise-en-page', 'luxe-clair'],
    palette: ['#FFFFFF', '#EDEBE6', '#6B4A2E', '#7DAA3A', '#14161F'],
    retenir: [
      'Mise en scène sur fond blanc : terre, craie et feuilles de vigne disposées autour de la bouteille.',
      'Citation du président puis du chef de caves en serif italique, avec tiret et nom.',
      'Grille éditoriale photo carrée / texte, petits titres en capitales soulignés d’un ornement.',
      'Sélecteur « Trouver un millésime » en bas de page.'
    ],
    lejeune: 'Les natures mortes « terre et craie » se réalisent avec les sols du domaine ; la citation du chef de caves devient celle du vigneron Lejeune.',
    eviter: 'Texte gris clair justifié, peu lisible.'
  },
  {
    id: 'ruinart-fiche',
    file: 'images/sites-web/ruinart-fiche-blanc-de-blancs.jpg',
    url: 'https://www.ruinart.com/fr-fr/ruinart-blanc-de-blancs-bouteille-sans-etui-1084616.html',
    titre: 'Fiche produit « Blanc de Blancs »',
    marque: 'Champagne Ruinart',
    categorie: 'sites-web',
    themes: ['fiche-cuvee', 'bouteille', 'mise-en-page', 'luxe-clair'],
    palette: ['#FFFFFF', '#F4F1EC', '#2A2522', '#E6C98A', '#8C8781'],
    retenir: [
      'Deux colonnes : bouteille détourée seule sur blanc à gauche, informations à droite.',
      'Nom en serif, prix discret, un paragraphe, puis des lignes de choix séparées par des filets.',
      'Bouton contour fin, capitales espacées : sobre et lisible.'
    ],
    lejeune: 'Mise en page directe pour la fiche cuvée avec les PNG détourés ; remplacer format / quantité par cépages, dosage, vieillissement.',
    eviter: 'La partie commerce (panier, quantités) n’a pas lieu d’être tant que le site ne vend pas.'
  },
  {
    id: 'jacquesson-oenotheque',
    file: 'images/sites-web/jacquesson-oenotheque.jpg',
    url: 'https://champagnejacquesson.com/oenotheque',
    titre: 'Œnothèque : millésimes en grille typographique',
    marque: 'Champagne Jacquesson',
    categorie: 'sites-web',
    themes: ['typographie', 'mise-en-page', 'graphique'],
    palette: ['#FAF9F6', '#111111', '#C0101C', '#8A8A8A'],
    retenir: [
      'Tableau à filets noirs pleine largeur, titres en capitales serif très espacées.',
      'Les années et numéros de cuvée deviennent l’image : chiffres gras condensés, l’année en cours en rouge.',
      'Petites taches d’encre en guise d’illustration.'
    ],
    lejeune: 'Pour une page « Millésimes » ou « Actualités » : les dates en grand, une couleur pour l’actuel, sans photo nécessaire.',
    eviter: 'Mélange de trois polices très différentes ; en garder deux.'
  },
  {
    id: 'larmandier-cuvees',
    file: 'images/gammes/larmandier-cuvees.jpg',
    url: 'https://larmandier.fr/fr/champagnes/',
    titre: 'Page cuvées en mosaïque',
    marque: 'Champagne Larmandier-Bernier',
    categorie: 'gammes',
    themes: ['bouteille', 'mise-en-page', 'photo', 'vigneron'],
    palette: ['#FFFFFF', '#D4B24C', '#1F1F1F', '#7B7B7B', '#C0392B'],
    retenir: [
      'Mosaïque de vignettes de tailles différentes : une grande verticale pour la cuvée phare.',
      'Chaque vignette : gros plan sur l’étiquette, nom en capitales blanches en bas à gauche.',
      'Encart blanc à filet doré qui chevauche la photo de cave, avec un mot-clé surligné (« biodynamie »).',
      'Plus bas, trois pictos photo pour les engagements (biodynamie, élevage, peu d’intervention).'
    ],
    lejeune: 'Alternative à la grille régulière : mettre en avant le Brut Réserve en grande vignette, les autres cuvées autour.',
    eviter: 'Photos d’étiquettes prises dans des lumières différentes ; harmoniser fonds et cadrages.'
  },
  {
    id: 'laurent-perrier-gamme',
    file: 'images/gammes/laurent-perrier-gamme.jpg',
    url: 'https://www.laurent-perrier.com/fr',
    titre: 'Gamme : une couleur de fond par cuvée',
    marque: 'Champagne Laurent-Perrier',
    categorie: 'gammes',
    themes: ['bouteille', 'couleur', 'mise-en-page', 'graphique'],
    palette: ['#0B0B0B', '#E9E4DE', '#E59A7E', '#E0525A', '#4A6E8C'],
    retenir: [
      'Bandeau de cartes verticales identiques : bouteille seule, éclairée en contre-jour sur un fond de couleur propre à la cuvée.',
      'Noir pour la prestige, crème pour l’Héritage, saumon et rose pour les rosés, bleu pour le Blanc de Blancs.',
      'Nom en capitales géométriques espacées sous chaque carte, flèche ronde pour défiler.'
    ],
    lejeune: 'Avec les détourages PNG, on peut créer ce bandeau en CSS : une couleur de fond par cuvée (dégradé radial) et la bouteille au centre.',
    eviter: 'Trop de couleurs différentes dispersent ; choisir une teinte par famille (bruts, rosé, millésime).'
  }
];
