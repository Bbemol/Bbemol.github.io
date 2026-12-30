<?php
/**
 * Le contenu du site : les gabarits (pages/) et app.js le lisent ici. Il vient de l'administration ;
 * donnees/contenu-initial.json ne sert plus qu'à la première reprise et aux textes fixes du formulaire.
 */

defined( 'ABSPATH' ) || exit;

/** Une rubrique du contenu : CUVEES, ACTUALITES ou CONTACT. */
function lejeune_contenu( string $rubrique ): array {
	static $lu = array();
	return $lu[ $rubrique ] ??= match ( $rubrique ) {
		'CUVEES'     => array_map( 'lejeune_lire_cuvee', get_posts( array( 'post_type' => 'cuvee', 'numberposts' => -1, 'orderby' => 'menu_order title', 'order' => 'ASC' ) ) ),
		'ACTUALITES' => array_map( 'lejeune_lire_actualite', get_posts( array( 'post_type' => 'actualite', 'numberposts' => -1 ) ) ), // la plus récente d'abord
		'CONTACT'    => lejeune_lire_contact(),
	};
}

function lejeune_contenu_initial(): array {
	static $contenu = null;
	if ( null === $contenu ) {
		$contenu = json_decode( file_get_contents( get_theme_file_path( 'donnees/contenu-initial.json' ) ), true, 512, JSON_THROW_ON_ERROR );
		// Les images du contenu initial sont dans le thème : leurs chemins deviennent des adresses complètes.
		array_walk_recursive( $contenu, function ( &$valeur ) {
			if ( is_string( $valeur ) && str_starts_with( $valeur, 'shared/' ) ) {
				$valeur = get_theme_file_uri( 'site/' . $valeur );
			}
		} );
	}
	return $contenu;
}

/** Lit les champs d'un contenu : lejeune_champs( $id )( 'cru' ). */
function lejeune_champs( int $id ): Closure {
	return fn( string $nom ): string => trim( (string) get_post_meta( $id, $nom, true ) );
}

/**
 * Lit une page du site : lejeune_page( 'maison' )( 'chapo' ). 'titre' donne son titre.
 * Chaque page est reconnue par sa métadonnée `_lejeune_page`, pas par son titre, que la famille peut changer.
 */
function lejeune_page( string $cle ): Closure {
	static $pages = null;
	if ( null === $pages ) {
		$pages = array();
		foreach ( get_posts( array( 'post_type' => 'lieu', 'numberposts' => -1 ) ) as $post ) {
			$pages[ get_post_meta( $post->ID, '_lejeune_page', true ) ] = $post;
		}
	}
	$post = $pages[ $cle ] ?? null;
	return fn( string $nom ): string => ! $post ? '' : ( 'titre' === $nom ? $post->post_title : lejeune_champs( $post->ID )( $nom ) );
}

/** Les lignes remplies d'une suite de champs numérotés : commune_1_nom, commune_1_cru, commune_2_nom… */
function lejeune_rangees( Closure $page, string $nom, array $champs, int $max ): array {
	$rangees = array();
	for ( $i = 1; $i <= $max; $i++ ) {
		$rangee = array();
		foreach ( $champs as $champ ) {
			$rangee[ $champ ] = $page( "{$nom}_{$i}_{$champ}" );
		}
		if ( '' !== $rangee[ $champs[0] ] ) {
			$rangees[] = $rangee;
		}
	}
	return $rangees;
}

/** Les coordonnées, saisies dans « Venir au domaine », et les textes fixes du formulaire. */
function lejeune_lire_contact(): array {
	$page = lejeune_page( 'venir' );
	return array(
		'adresse'   => array_values( array_filter( array( $page( 'rue' ), $page( 'ville' ) ) ) ),
		'tel'       => $page( 'tel' ),
		'portable'  => $page( 'portable' ),
		'email'     => $page( 'courriel' ),
		'instagram' => $page( 'instagram' ),
		'retraits'  => lejeune_rangees( $page, 'retrait', array( 'lieu', 'detail' ), 4 ),
	) + lejeune_contenu_initial()['CONTACT'];
}

function lejeune_lire_cuvee( WP_Post $post ): array {
	$v       = lejeune_champs( $post->ID );
	$dessins = lejeune_dessins();
	$dessin  = isset( $dessins[ $v( 'dessin' ) ] ) ? $v( 'dessin' ) : 'nature';

	$lignes = function ( array $noms ) use ( $v ): array {
		$liste = array();
		foreach ( $noms as $nom => $libelle ) {
			if ( '' !== $v( $nom ) ) {
				$liste[] = array( $libelle, $v( $nom ) );
			}
		}
		return $liste;
	};

	return array(
		'id'            => $post->post_name,
		'name'          => $post->post_title,
		'cru'           => $v( 'cru' ),
		'mots'          => $v( 'mots' ),
		'bouteille'     => (string) wp_get_attachment_image_url( (int) $v( 'bouteille' ), 'lejeune-bouteille' ),
		'teinte'        => array( 'fond' => $dessins[ $dessin ]['fond'], 'lavis' => $dessins[ $dessin ]['lavis'] ),
		'dessin'        => $dessin,
		'desc'          => $v( 'description' ),
		'facts'         => $lignes( array( 'assemblage' => 'Assemblage', 'dosage' => 'Dosage', 'annee' => 'Année', 'vieillissement' => 'Vieillissement', 'service' => 'Service' ) ),
		'tasting'       => $lignes( array( 'oeil' => 'Œil', 'nez' => 'Nez', 'bouche' => 'Bouche' ) ),
		'accords'       => $v( 'accords' ),
		'distinction'   => $v( 'distinction' ),
		'medaille'      => $v( 'medaille_titre' ) ? array( $v( 'medaille_titre' ), $v( 'medaille_detail' ) ) : null,
	);
}

function lejeune_lire_actualite( WP_Post $post ): array {
	$v = lejeune_champs( $post->ID );

	// La cuvée concernée, si elle est toujours en ligne.
	$cuvee = $v( 'cuvee' ) ? get_post( (int) $v( 'cuvee' ) ) : null;
	$cuvee = $cuvee && 'cuvee' === $cuvee->post_type && 'publish' === $cuvee->post_status ? $cuvee->post_name : '';

	$liens = lejeune_liens();
	$suite = $liens[ $v( 'lien' ) ] ?? null;
	if ( 'cuvee' === $v( 'lien' ) ) {
		$suite = $cuvee ? array( 'cuvees/' . $cuvee, $suite[1] ) : null;
	}
	if ( $suite && $v( 'lien_texte' ) ) {
		$suite[1] = $v( 'lien_texte' );
	}

	$image = (int) $v( 'image' );
	$date  = $v( 'date_affichee' ) ?: wp_date( 'F Y', get_post_timestamp( $post ) );
	return array(
		'id'         => $post->post_name,
		'titre'      => $post->post_title,
		'titreCourt' => $v( 'titre_court' ) ?: $post->post_title,
		'texte'      => $v( 'texte' ),
		'tag'        => $v( 'rubrique' ),
		'date'       => mb_strtoupper( mb_substr( $date, 0, 1 ) ) . mb_substr( $date, 1 ),
		'cuvee'      => $cuvee,
		'suite'      => $suite,
		'image'      => $image && wp_attachment_is_image( $image ) ? array(
			'src'    => (string) wp_get_attachment_image_url( $image, 'medium_large' ),
			'srcset' => (string) wp_get_attachment_image_srcset( $image, 'medium_large' ),
			'alt'    => (string) get_post_meta( $image, '_wp_attachment_image_alt', true ),
		) : null,
		'punaisee'   => (bool) $v( 'punaisee' ),
	);
}

/** En toutes lettres, jusqu'à douze. */
function lejeune_nombre( int $n ): string {
	return array( 1 => 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze' )[ $n ] ?? (string) $n;
}

/** Remplace [nombre] par le nombre de cuvées, en toutes lettres ; avec une majuscule s'il ouvre le texte. */
function lejeune_avec_nombre( string $texte ): string {
	$nombre = lejeune_nombre( count( lejeune_contenu( 'CUVEES' ) ) );
	return str_replace( '[nombre]', $nombre, preg_replace( '/^\[nombre\]/', ucfirst( $nombre ), $texte ) );
}

/** Ce dont app.js a besoin, dans window.LEJEUNE (voir la fin de shared/data.js). */
function lejeune_donnees_js(): string {
	$punaise = null;
	foreach ( lejeune_contenu( 'ACTUALITES' ) as $a ) {
		if ( $a['punaisee'] ) {
			$punaise = array( 'news' => $a['id'], 'titre' => $a['titreCourt'], 'tag' => $a['date'] );
			break;
		}
	}
	// Nom et sous-titre de chaque lieu, sur la carte et dans la légende.
	$lieux = array();
	foreach ( array( 'maison', 'pressoir', 'cuvees', 'parcelles', 'venir', 'actualites' ) as $cle ) {
		$page = lejeune_page( $cle );
		if ( $page( 'titre' ) ) {
			$lieux[ $cle ] = array( 'nom' => $page( 'titre' ), 'sous' => lejeune_avec_nombre( $page( 'sous_carte' ) ) );
		}
	}
	$donnees = array(
		'base'    => get_theme_file_uri( 'site/' ),
		'shared'  => get_theme_file_uri( 'site/shared/' ),
		'CUVEES'  => array_map( fn( $c ) => array_intersect_key( $c, array_flip( array( 'id', 'name', 'bouteille', 'teinte', 'dessin' ) ) ), lejeune_contenu( 'CUVEES' ) ),
		'PUNAISE' => $punaise,
		'LIEUX'   => (object) $lieux,
		'MAISON'  => array( 'textes' => array( 'vignoble' => lejeune_page( 'parcelles' )( 'chapo' ), 'prevenir' => lejeune_page( 'venir' )( 'prevenir' ) ) ),
		'CONTACT' => lejeune_contenu( 'CONTACT' ),
	);
	return 'window.LEJEUNE = ' . wp_json_encode( $donnees, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG ) . ';';
}
