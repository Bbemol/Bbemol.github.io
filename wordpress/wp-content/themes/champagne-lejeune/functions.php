<?php
/**
 * Champagne Lejeune : réglages du thème et chargement des fichiers.
 * Le dossier site/ est une copie de la racine du dépôt : ne rien y modifier (outils/theme-wordpress.py).
 */

defined( 'ABSPATH' ) || exit;

require __DIR__ . '/inc/types.php';
require __DIR__ . '/inc/champs.php';
require __DIR__ . '/inc/champs-pages.php';
require __DIR__ . '/inc/contenu.php';
require __DIR__ . '/inc/affichage.php';

add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'html5', array( 'style', 'script' ) );
} );

/** Version d'un fichier du site : sa date, pour que le navigateur recharge ce qui a changé. */
function lejeune_version( string $fichier ): string {
	return (string) @filemtime( get_theme_file_path( 'site/' . $fichier ) );
}

add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_style(
		'lejeune-polices',
		'https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400;0,500;0,700;1,400;1,500&family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Playfair+Display:wght@700&display=swap',
		array(),
		null
	);
	wp_enqueue_style( 'lejeune', get_theme_file_uri( 'site/style.css' ), array( 'lejeune-polices' ), lejeune_version( 'style.css' ) );

	// Même ordre que index.html : contenu, réglages d'essai, puis le site.
	$precedent = array();
	foreach ( array( 'reglages', 'essais', 'app' ) as $nom ) {
		wp_enqueue_script( 'lejeune-' . $nom, get_theme_file_uri( "site/$nom.js" ), $precedent, lejeune_version( "$nom.js" ), array( 'in_footer' => true ) );
		$precedent = array( 'lejeune-' . $nom );
	}
	wp_add_inline_script( 'lejeune-reglages', lejeune_donnees_js(), 'before' );

	// Le site n'utilise pas les blocs : leurs styles ne servent à rien ici.
	foreach ( array( 'wp-block-library', 'classic-theme-styles' ) as $style ) {
		wp_dequeue_style( $style );
	}
}, 20 );

add_filter( 'wp_resource_hints', function ( array $adresses, string $relation ): array {
	if ( 'preconnect' === $relation ) {
		$adresses[] = 'https://fonts.googleapis.com';
		$adresses[] = array( 'href' => 'https://fonts.gstatic.com', 'crossorigin' );
	}
	return $adresses;
}, 10, 2 );

add_action( 'wp_head', function () {
	printf( '<meta name="description" content="%s">' . "\n", esc_attr( 'Champagne Lejeune Père & Fils, propriétaires-récoltants à Villers-Marmery depuis 1684 : le domaine en carte dessinée.' ) );
	printf( '<link rel="icon" href="%s" type="image/svg+xml">' . "\n", esc_url( get_theme_file_uri( 'site/favicon.svg' ) ) );
}, 1 );

add_filter( 'pre_get_document_title', fn( $titre ) => is_front_page() ? 'Lejeune Père & Fils · Champagne' : $titre );

/* ---------- WordPress allégé : ce dont le site ne se sert pas ---------- */

// Le site occupe tout l'écran avec un en-tête fixe : la barre d'administration le recouvrirait.
add_filter( 'show_admin_bar', '__return_false' );

remove_action( 'wp_enqueue_scripts', 'wp_enqueue_global_styles' );
remove_action( 'wp_footer', 'wp_enqueue_global_styles', 1 );
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
remove_action( 'wp_head', 'wp_generator' );
remove_action( 'wp_head', 'rsd_link' );
remove_action( 'wp_head', 'feed_links', 2 );
remove_action( 'wp_head', 'feed_links_extra', 3 );
add_filter( 'xmlrpc_enabled', '__return_false' );

// Commentaires : ils déposent des cookies et sont inutiles ici.
add_filter( 'comments_open', '__return_false', 20 );
add_filter( 'pings_open', '__return_false', 20 );
add_action( 'admin_menu', fn() => remove_menu_page( 'edit-comments.php' ) );

// Tout le site tient dans la carte : une archive, un article ou une recherche renvoie à l'accueil (une page introuvable reste en 404).
add_action( 'template_redirect', function () {
	if ( ! is_front_page() && ! is_404() && ! is_robots() && ! is_favicon() ) {
		wp_safe_redirect( home_url( '/' ) );
		exit;
	}
} );
