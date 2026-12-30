<?php
/**
 * Ce que la famille gère dans l'administration : les actualités, les cuvées et le texte des pages.
 * Aucune adresse propre (public : non) : elles s'affichent dans la carte.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'init', function () {
	register_post_type( 'actualite', array(
		'labels'        => array(
			'name'               => 'Actualités',
			'singular_name'      => 'Actualité',
			'add_new'            => 'Ajouter une actualité',
			'add_new_item'       => 'Ajouter une actualité',
			'edit_item'          => 'Modifier l’actualité',
			'new_item'           => 'Nouvelle actualité',
			'search_items'       => 'Rechercher une actualité',
			'not_found'          => 'Aucune actualité.',
			'not_found_in_trash' => 'Aucune actualité dans la corbeille.',
			'all_items'          => 'Toutes les actualités',
		),
		'public'        => false,
		'show_ui'       => true,
		'menu_icon'     => 'dashicons-megaphone',
		'menu_position' => 4,
		'supports'      => array( 'title', 'revisions' ),
	) );

	register_post_type( 'cuvee', array(
		'labels'        => array(
			'name'               => 'Cuvées',
			'singular_name'      => 'Cuvée',
			'add_new'            => 'Ajouter une cuvée',
			'add_new_item'       => 'Ajouter une cuvée',
			'edit_item'          => 'Modifier la cuvée',
			'new_item'           => 'Nouvelle cuvée',
			'search_items'       => 'Rechercher une cuvée',
			'not_found'          => 'Aucune cuvée.',
			'not_found_in_trash' => 'Aucune cuvée dans la corbeille.',
			'all_items'          => 'Toutes les cuvées',
			'attributes'         => 'Place dans la liste',
		),
		'public'        => false,
		'show_ui'       => true,
		'menu_icon'     => 'dashicons-products',
		'menu_position' => 5,
		'supports'      => array( 'title', 'page-attributes', 'revisions' ), // page-attributes : l'ordre d'affichage
	) );

	// Les pages du site : leur nombre est fixe (une par lieu de la carte, plus les pages légales), on ne fait que les modifier.
	register_post_type( 'lieu', array(
		'labels'        => array(
			'name'          => 'Pages du site',
			'singular_name' => 'Page',
			'edit_item'     => 'Modifier la page',
			'search_items'  => 'Rechercher une page',
			'not_found'     => 'Aucune page.',
			'all_items'     => 'Toutes les pages',
		),
		'public'        => false,
		'show_ui'       => true,
		'menu_icon'     => 'dashicons-location-alt',
		'menu_position' => 6,
		'supports'      => array( 'title', 'revisions' ),
		'map_meta_cap'  => true,
		'capabilities'  => array( 'create_posts' => 'do_not_allow' ),
	) );

	// Hauteur utile d'une bouteille : deux fois la plus grande taille affichée.
	add_image_size( 'lejeune-bouteille', 0, 1400 );
} );

// Les versions réduites des photos envoyées sont faites en WebP, plus légères. Un PNG à palette (logo, dessin en peu
// de couleurs) reste en PNG : le serveur ne sait pas le convertir.
add_filter( 'image_editor_output_format', function ( $formats, $fichier ) {
	$formats = array( 'image/jpeg' => 'image/webp' ) + (array) $formats;
	if ( is_string( $fichier ) && is_readable( $fichier ) && "\x03" !== file_get_contents( $fichier, false, null, 25, 1 ) ) {
		$formats['image/png'] = 'image/webp';
	}
	return $formats;
}, 10, 2 );

add_filter( 'enter_title_here', function ( $texte, $post ) {
	return array( 'actualite' => 'Titre de l’actualité', 'cuvee' => 'Nom de la cuvée' )[ $post->post_type ] ?? $texte;
}, 10, 2 );

// Une nouvelle cuvée se range à la fin de la liste.
add_filter( 'wp_insert_post_data', function ( array $data, array $postarr ) {
	if ( 'cuvee' === $data['post_type'] && empty( $postarr['ID'] ) && 0 === (int) $data['menu_order'] ) {
		global $wpdb;
		$data['menu_order'] = 1 + (int) $wpdb->get_var( "SELECT MAX(menu_order) FROM $wpdb->posts WHERE post_type = 'cuvee' AND post_status NOT IN ('trash', 'auto-draft')" );
	}
	return $data;
}, 10, 2 );

/* ---------- Listes de l'administration ---------- */

add_action( 'pre_get_posts', function ( WP_Query $requete ) {
	if ( is_admin() && $requete->is_main_query() && in_array( $requete->get( 'post_type' ), array( 'cuvee', 'lieu' ), true ) && ! $requete->get( 'orderby' ) ) {
		$requete->set( 'orderby', 'menu_order' );
		$requete->set( 'order', 'ASC' );
	}
} );

add_filter( 'manage_cuvee_posts_columns', fn( $c ) => array( 'cb' => $c['cb'], 'bouteille' => 'Bouteille', 'title' => 'Cuvée', 'cru' => 'Cru', 'ordre' => 'Place' ) );
add_filter( 'manage_actualite_posts_columns', fn( $c ) => array( 'cb' => $c['cb'], 'title' => 'Actualité', 'rubrique' => 'Rubrique', 'punaisee' => 'Sur la carte', 'date' => $c['date'] ) );

add_filter( 'manage_lieu_posts_columns', fn( $c ) => array( 'title' => 'Page' ) );

function lejeune_colonne( string $colonne, int $id ): void {
	switch ( $colonne ) {
		case 'bouteille':
			echo wp_get_attachment_image( (int) get_post_meta( $id, 'bouteille', true ), 'medium', false, array( 'style' => 'height:70px;width:auto' ) );
			break;
		case 'cru':
		case 'rubrique':
			echo esc_html( get_post_meta( $id, $colonne, true ) );
			break;
		case 'ordre':
			echo (int) get_post_field( 'menu_order', $id );
			break;
		case 'punaisee':
			echo get_post_meta( $id, 'punaisee', true ) ? '<strong>Punaisée</strong>' : '—';
			break;
	}
}
add_action( 'manage_cuvee_posts_custom_column', 'lejeune_colonne', 10, 2 );
add_action( 'manage_actualite_posts_custom_column', 'lejeune_colonne', 10, 2 );

// Les articles et les pages de WordPress ne servent pas ici : le site a ses propres rubriques.
add_action( 'admin_menu', function () {
	remove_menu_page( 'edit.php' );
	remove_menu_page( 'edit.php?post_type=page' );
} );

// Une page du site ne se supprime pas : un lieu de la carte n'ouvrirait plus rien.
add_filter( 'map_meta_cap', function ( array $droits, string $droit, int $utilisateur, array $args ): array {
	return 'delete_post' === $droit && 'lieu' === get_post_type( $args[0] ?? 0 ) ? array( 'do_not_allow' ) : $droits;
}, 10, 4 );
