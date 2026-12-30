<?php
/**
 * Les champs des actualités et des cuvées (extension Advanced Custom Fields), déclarés ici pour être suivis par git.
 * Le site les lit comme de simples métadonnées (inc/contenu.php) : il s'affiche même si l'extension est coupée.
 */

defined( 'ABSPATH' ) || exit;

/** Dessins et couleurs d'une cuvée, au choix. `fond` = sa carte dans la liste, `lavis` = l'aquarelle de sa fiche. */
function lejeune_dessins(): array {
	return array(
		'nature'         => array( 'nom' => 'Doré clair (par défaut)', 'fond' => '#EFE6C8', 'lavis' => '#C9C46F' ),
		'brut-reserve'   => array( 'nom' => 'Or', 'fond' => '#E4D3A6', 'lavis' => '#B8963F' ),
		'demi-sec'       => array( 'nom' => 'Ambre', 'fond' => '#EAC283', 'lavis' => '#C99236' ),
		'rose'           => array( 'nom' => 'Rosé', 'fond' => '#F0CFC2', 'lavis' => '#D4806E' ),
		'grande-reserve' => array( 'nom' => 'Or pâle', 'fond' => '#EFE6C8', 'lavis' => '#C2AA5E' ),
		'millesime'      => array( 'nom' => 'Cuivre', 'fond' => '#D9B07A', 'lavis' => '#A86F33' ),
	);
}

/** Où mène le lien d'une actualité : adresse sur la carte et texte par défaut. */
function lejeune_liens(): array {
	return array(
		'cuvee'           => array( '', 'Voir la cuvée' ), // adresse : celle de la cuvée choisie
		'cuvees'          => array( 'cuvees', 'Voir les cuvées' ),
		'maison'          => array( 'maison', 'Voir la maison' ),
		'pressoir'        => array( 'pressoir', 'Voir le pressoir' ),
		'parcelles'       => array( 'parcelles', 'Voir les parcelles' ),
		'venir'           => array( 'venir', 'Venir au domaine' ),
		'venir/visite'    => array( 'venir/visite', 'Demander une visite' ),
		'venir/vendanges' => array( 'venir/vendanges', 'Proposer votre aide aux vendanges' ),
	);
}

/** Un champ ACF ; sa clé interne découle du type de contenu et du nom. */
function lejeune_champ( string $prefixe, string $nom, string $libelle, string $type = 'text', array $plus = array() ): array {
	return array( 'key' => "field_{$prefixe}_{$nom}", 'name' => 'tab' === $type ? '' : $nom, 'label' => $libelle, 'type' => $type ) + $plus;
}

add_action( 'acf/include_fields', function () {
	$a = fn( ...$args ) => lejeune_champ( 'actualite', ...$args );
	$c = fn( ...$args ) => lejeune_champ( 'cuvee', ...$args );
	$tiers = array( 'wrapper' => array( 'width' => 33 ) );
	$demi  = array( 'wrapper' => array( 'width' => 50 ) );

	$liens = array( '' => 'Aucun lien' );
	foreach ( lejeune_liens() as $cle => [ , $texte ] ) {
		$liens[ $cle ] = 'cuvee' === $cle ? 'Voir la cuvée choisie ci-dessus' : $texte;
	}
	$rubriques = array( 'Au domaine', 'Distinction', 'Recrutement', 'De saison', 'Vendanges', 'Événement' );

	acf_add_local_field_group( array(
		'key'      => 'group_actualite',
		'title'    => 'Contenu de l’actualité',
		'location' => array( array( array( 'param' => 'post_type', 'operator' => '==', 'value' => 'actualite' ) ) ),
		'fields'   => array(
			$a( 'texte', 'Texte', 'textarea', array( 'required' => 1, 'rows' => 4, 'instructions' => 'Une à trois phrases.' ) ),
			$a( 'rubrique', 'Rubrique', 'select', $demi + array( 'choices' => array_combine( $rubriques, $rubriques ), 'default_value' => 'Au domaine' ) ),
			$a( 'date_affichee', 'Date affichée', 'text', $demi + array( 'placeholder' => 'Mars 2026', 'instructions' => 'Facultatif. Vide : le mois et l’année de publication.' ) ),
			$a( 'image', 'Photo', 'image', $demi + array( 'return_format' => 'id', 'preview_size' => 'medium', 'instructions' => 'Facultatif. Remplissez son « texte alternatif » : il décrit la photo aux personnes aveugles.' ) ),
			$a( 'cuvee', 'Cuvée concernée', 'post_object', $demi + array( 'post_type' => array( 'cuvee' ), 'return_format' => 'id', 'allow_null' => 1, 'instructions' => 'Facultatif. Sans photo, sa bouteille illustre l’actualité.' ) ),
			$a( 'lien', 'Lien sous le texte', 'select', $demi + array( 'choices' => $liens, 'default_value' => '' ) ),
			$a( 'lien_texte', 'Texte du lien', 'text', $demi + array( 'instructions' => 'Facultatif. Vide : le texte habituel de ce lien.' ) ),
			$a( 'punaisee', 'Punaiser sur la carte', 'true_false', $demi + array( 'ui' => 1, 'ui_on_text' => 'Oui', 'ui_off_text' => 'Non', 'instructions' => 'Une seule à la fois : elle remplace celle qui y était.' ) ),
			$a( 'titre_court', 'Titre court, sur la carte', 'text', $demi + array(
				'maxlength'         => 30,
				'placeholder'       => 'Médaille d’Or',
				'instructions'      => 'Facultatif, 30 caractères au plus. Vide : le titre de l’actualité.',
				'conditional_logic' => array( array( array( 'field' => 'field_actualite_punaisee', 'operator' => '==', 'value' => '1' ) ) ),
			) ),
		),
	) );

	// Les dessins se choisissent en les voyant.
	$dessins = array();
	foreach ( lejeune_dessins() as $cle => $d ) {
		$img = '';
		foreach ( array( 'feuille', 'grappe' ) as $x ) {
			$img .= '<img src="' . esc_url( get_theme_file_uri( "site/shared/illustrations/$x-$cle.webp" ) ) . '" alt="" width="56" height="56" style="object-fit:contain">';
		}
		$dessins[ $cle ] = $img . '<br>' . esc_html( $d['nom'] );
	}

	acf_add_local_field_group( array(
		'key'      => 'group_cuvee',
		'title'    => 'Contenu de la cuvée',
		'location' => array( array( array( 'param' => 'post_type', 'operator' => '==', 'value' => 'cuvee' ) ) ),
		'fields'   => array(
			$c( 'onglet_presentation', 'Présentation', 'tab' ),
			$c( 'bouteille', 'Photo de la bouteille', 'image', $demi + array( 'required' => 1, 'return_format' => 'id', 'preview_size' => 'medium', 'mime_types' => 'png,webp', 'min_height' => 900, 'instructions' => 'Bouteille détourée, fond transparent, cadrée au plus près : PNG ou WebP, 900 pixels de haut au moins.' ) ),
			$c( 'dessin', 'Feuille, grappe et couleur', 'radio', $demi + array( 'choices' => $dessins, 'default_value' => 'nature', 'layout' => 'horizontal' ) ),
			$c( 'cru', 'Cru', 'text', $demi + array( 'placeholder' => 'Premier Cru' ) ),
			$c( 'mots', 'En deux mots', 'text', $demi + array( 'placeholder' => 'Vif & floral' ) ),
			$c( 'description', 'Description', 'textarea', array( 'required' => 1, 'rows' => 4 ) ),
			$c( 'accords', 'Accords', 'textarea', array( 'rows' => 2 ) ),

			$c( 'onglet_caracteristiques', 'Caractéristiques', 'tab', array( 'instructions' => '' ) ),
			$c( 'assemblage', 'Assemblage', 'text', $demi + array( 'instructions' => 'Une ligne vide n’est pas affichée.' ) ),
			$c( 'dosage', 'Dosage', 'text', $demi + array( 'instructions' => 'Une ligne vide n’est pas affichée.' ) ),
			$c( 'annee', 'Année', 'text', $tiers ),
			$c( 'vieillissement', 'Vieillissement', 'text', $tiers ),
			$c( 'service', 'Service', 'text', $tiers + array( 'placeholder' => '8 – 10 °C' ) ),

			$c( 'onglet_degustation', 'Dégustation', 'tab' ),
			$c( 'oeil', 'Œil', 'text', $tiers + array( 'maxlength' => 60 ) ),
			$c( 'nez', 'Nez', 'text', $tiers + array( 'maxlength' => 60 ) ),
			$c( 'bouche', 'Bouche', 'text', $tiers + array( 'maxlength' => 60 ) ),

			$c( 'onglet_distinction', 'Distinction', 'tab' ),
			$c( 'distinction', 'Distinction, en entier', 'text', array( 'placeholder' => 'Médaille d’Or, Concours Général Agricole de Paris 2026', 'instructions' => 'Affichée dans la fiche.' ) ),
			$c( 'medaille_titre', 'Pastille : titre', 'text', $demi + array( 'maxlength' => 16, 'placeholder' => 'Médaille d’Or', 'instructions' => 'La pastille ronde, dans la liste des cuvées. Vide : pas de pastille.' ) ),
			$c( 'medaille_detail', 'Pastille : lieu et année', 'text', $demi + array( 'maxlength' => 16, 'placeholder' => 'Paris 2026' ) ),
		),
	) );
} );

// Le choix des dessins : des vignettes côte à côte.
add_filter( 'acf/prepare_field/key=field_cuvee_dessin', function ( $champ ) {
	$champ['wrapper']['class'] = 'lejeune-dessins';
	return $champ;
} );
add_action( 'admin_head', function () {
	echo '<style>.lejeune-dessins .acf-radio-list{display:flex;flex-wrap:wrap;gap:8px}.lejeune-dessins .acf-radio-list li{margin:0!important}.lejeune-dessins .acf-radio-list label{display:block;padding:8px 10px;border:1px solid #c3c4c7;border-radius:4px;background:#fff;text-align:center}.lejeune-dessins .acf-radio-list label.selected{border-color:#2271b1;box-shadow:0 0 0 1px #2271b1}</style>';
} );

// Une seule actualité punaisée : la dernière cochée l'emporte.
add_action( 'acf/save_post', function ( $id ) {
	if ( 'actualite' !== get_post_type( $id ) || 'publish' !== get_post_status( $id ) || ! get_post_meta( $id, 'punaisee', true ) ) {
		return;
	}
	foreach ( get_posts( array( 'post_type' => 'actualite', 'post_status' => 'any', 'numberposts' => -1, 'fields' => 'ids', 'exclude' => array( $id ), 'meta_key' => 'punaisee', 'meta_value' => '1' ) ) as $autre ) {
		update_post_meta( $autre, 'punaisee', '0' );
	}
}, 20 );

add_action( 'admin_notices', function () {
	if ( ! function_exists( 'acf_add_local_field_group' ) ) {
		echo '<div class="notice notice-error"><p>L’extension <strong>Advanced Custom Fields</strong> est désactivée : le site s’affiche, mais les actualités et les cuvées ne sont plus modifiables.</p></div>';
	}
} );
