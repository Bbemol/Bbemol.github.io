<?php
/**
 * Les champs des pages du site. Chacune a les siens, reconnue par sa métadonnée `_lejeune_page`.
 * Un nombre de lignes fixe (communes, labels, points de retrait) : la version gratuite d'ACF n'a pas de liste libre.
 */

defined( 'ABSPATH' ) || exit;

// Règle d'affichage d'un groupe de champs : « la page du site est… ».
add_filter( 'acf/location/rule_match/lejeune_page', function ( $oui, $regle, $ecran ) {
	return ! empty( $ecran['post_id'] ) && get_post_meta( (int) $ecran['post_id'], '_lejeune_page', true ) === $regle['value'];
}, 10, 3 );

add_action( 'acf/include_fields', function () {
	$groupe = function ( string $page, array $champs ): void {
		acf_add_local_field_group( array(
			'key'      => 'group_page_' . $page,
			'title'    => 'Contenu de la page',
			'location' => array( array( array( 'param' => 'lejeune_page', 'operator' => '==', 'value' => $page ) ) ),
			'fields'   => array_map( fn( $c ) => lejeune_champ( $page, ...$c ), $champs ),
		) );
	};
	$large = fn( int $l ) => array( 'wrapper' => array( 'width' => $l ) );
	$court = array( 'rows' => 3 );
	$vide  = array( 'instructions' => 'Une ligne vide n’est pas affichée.' );

	// Une photo et sa légende.
	$photo = fn( int $n, string $quoi ) => array(
		array( "photo_$n", "Photo $n", 'image', array( 'return_format' => 'id', 'preview_size' => 'medium', 'instructions' => "$quoi Décrivez-la dans son « texte alternatif ».", 'wrapper' => array( 'width' => 50 ) ) ),
		array( "legende_$n", "Légende $n", 'text', array( 'maxlength' => 90, 'wrapper' => array( 'width' => 50 ) ) ),
	);
	$carte = array(
		array( 'onglet_carte', 'Sur la carte', 'tab' ),
		array( 'sous_carte', 'Sous le nom, sur la carte et dans la légende', 'text', array( 'maxlength' => 28, 'instructions' => 'Le nom lui-même est le titre de cette page. Gardez-les courts : ils s’affichent sur la carte.' ) ),
	);
	$rangees = function ( string $nom, string $libelle, int $max, array $colonnes ) use ( $vide ): array {
		$champs = array();
		for ( $i = 1; $i <= $max; $i++ ) {
			foreach ( $colonnes as $champ => [ $titre, $largeur ] ) {
				$champs[] = array( "{$nom}_{$i}_{$champ}", "$libelle $i : $titre", 'text', array( 'wrapper' => array( 'width' => $largeur ) ) + ( 1 === $i ? $vide : array() ) );
			}
		}
		return $champs;
	};

	$groupe( 'maison', array(
		array( 'onglet_textes', 'Textes', 'tab' ),
		array( 'chapo', 'Introduction', 'textarea', $court ),
		array( 'annee', 'Grande date', 'text', array( 'maxlength' => 6 ) + $large( 25 ) ),
		array( 'annee_legende', 'Phrase sous la date', 'text', $large( 75 ) ),
		array( 'histoire', 'Histoire', 'textarea', $court ),
		array( 'sous_titre', 'Second titre', 'text' ),
		array( 'heritage', 'Texte sous le second titre', 'textarea', $court ),
		array( 'onglet_photos', 'Photos', 'tab' ),
		...$photo( 1, 'En hauteur.' ),
		...$photo( 2, 'En hauteur.' ),
		...$carte,
	) );

	// En attente de la décision de la famille : seul le nom sur la carte se modifie.
	$groupe( 'pressoir', $carte );

	$groupe( 'cuvees', array(
		array( 'onglet_textes', 'Textes', 'tab' ),
		array( 'chapo', 'Introduction', 'textarea', $court + array( 'instructions' => '[nombre] est remplacé par le nombre de cuvées, en toutes lettres.' ) ),
		...$carte,
	) );

	$groupe( 'parcelles', array(
		array( 'onglet_textes', 'Textes', 'tab' ),
		array( 'chapo', 'Introduction', 'textarea', $court ),
		...$rangees( 'chiffre', 'Chiffre', 3, array( 'nombre' => array( 'nombre', 25 ), 'texte' => array( 'texte', 75 ) ) ),
		array( 'onglet_communes', 'Communes', 'tab' ),
		array( 'communes_titre', 'Titre', 'text' ),
		...$rangees( 'commune', 'Commune', 4, array( 'nom' => array( 'nom', 34 ), 'caractere' => array( 'caractère', 33 ), 'cru' => array( 'cru', 33 ) ) ),
		array( 'onglet_labels', 'Labels', 'tab' ),
		array( 'labels_titre', 'Titre', 'text' ),
		...array_merge( ...array_map( fn( $i ) => array(
			array( "label_{$i}_nom", "Label $i : nom", 'text', $large( 30 ) + ( 1 === $i ? $vide : array() ) ),
			array( "label_{$i}_texte", "Label $i : texte", 'textarea', array( 'rows' => 2 ) + $large( 45 ) ),
			array( "label_{$i}_logo", "Label $i : logo", 'image', array( 'return_format' => 'id', 'preview_size' => 'thumbnail' ) + $large( 25 ) ),
		), range( 1, 4 ) ) ),
		array( 'onglet_photos', 'Photos', 'tab' ),
		...$photo( 1, 'En hauteur.' ),
		...$photo( 2, 'En hauteur.' ),
		...$photo( 3, 'En largeur.' ),
		...$carte,
	) );

	$groupe( 'venir', array(
		array( 'onglet_coordonnees', 'Coordonnées', 'tab' ),
		array( 'rue', 'Rue', 'text', $large( 50 ) + array( 'instructions' => 'Ces coordonnées servent partout : cette page, les mentions légales, la confidentialité et le lien vers la carte Google.' ) ),
		array( 'ville', 'Code postal et ville', 'text', $large( 50 ) ),
		array( 'tel', 'Téléphone', 'text', $large( 50 ) + $vide ),
		array( 'portable', 'Portable', 'text', $large( 50 ) ),
		array( 'courriel', 'Courriel', 'email', $large( 50 ) + array( 'required' => 1 ) ),
		array( 'instagram', 'Instagram', 'text', $large( 50 ) + array( 'placeholder' => '@champagnelejeune' ) ),
		array( 'onglet_textes', 'Textes', 'tab' ),
		array( 'prevenir', 'Sous l’adresse', 'textarea', array( 'rows' => 2 ) ),
		array( 'accueil', 'Accueil au domaine', 'textarea', $court ),
		array( 'onglet_retraits', 'Points de retrait', 'tab' ),
		...$rangees( 'retrait', 'Point', 4, array( 'lieu' => array( 'lieu', 35 ), 'detail' => array( 'détail', 65 ) ) ),
		...$carte,
	) );

	$groupe( 'actualites', array(
		array( 'onglet_textes', 'Textes', 'tab' ),
		array( 'chapo', 'Introduction', 'textarea', $court ),
		...$carte,
	) );

	$riche = array( 'tabs' => 'visual', 'toolbar' => 'lejeune', 'media_upload' => 0, 'instructions' => 'Un « Titre » ouvre une nouvelle rubrique. Un passage surligné est une information qui manque encore : remplacez-le.' );
	$groupe( 'mentions', array(
		array( 'societe', 'Société', 'text', $large( 50 ) ),
		array( 'forme', 'Forme juridique et capital', 'text', $large( 50 ) + array( 'instructions' => 'Tant qu’un de ces champs est vide, le site affiche « à compléter ».' ) ),
		array( 'siret', 'RCS, SIRET', 'text', $large( 50 ) ),
		array( 'tva', 'Numéro de TVA intracommunautaire', 'text', $large( 50 ) ),
		array( 'publication', 'Directeur ou directrice de la publication', 'text' ),
		array( 'texte', 'Suite de la page', 'wysiwyg', $riche ),
	) );
	$groupe( 'confidentialite', array(
		array( 'chapo', 'Introduction', 'textarea', array( 'rows' => 2 ) ),
		array( 'texte', 'Texte', 'wysiwyg', $riche ),
	) );
	$groupe( 'cookies', array( array( 'texte', 'Texte', 'wysiwyg', $riche ) ) );
} );

// L'éditeur des pages légales : l'essentiel, pour rester dans le style du site.
add_filter( 'acf/fields/wysiwyg/toolbars', function ( $barres ) {
	$barres['Lejeune'] = array( 1 => array( 'formatselect', 'bold', 'italic', 'bullist', 'link', 'unlink', 'undo', 'redo' ) );
	return $barres;
} );
add_filter( 'tiny_mce_before_init', function ( $reglages ) {
	if ( 'lieu' === get_post_type() ) {
		$reglages['block_formats']  = 'Paragraphe=p;Titre=h3';
		$reglages['content_style']  = ( $reglages['content_style'] ?? '' ) . ' mark{background:#ffe9a8}';
		$reglages['extended_valid_elements'] = 'mark';
	}
	return $reglages;
} );
