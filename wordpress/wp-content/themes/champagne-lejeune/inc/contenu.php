<?php
/**
 * Le contenu du site, au même format que shared/data.js : les gabarits (pages/) et app.js le lisent ici.
 * Pour l'instant il vient de donnees/contenu-initial.json ; il sera remplacé rubrique par rubrique par ce que
 * la famille saisit dans l'administration.
 */

defined( 'ABSPATH' ) || exit;

/** Une rubrique du contenu : CUVEES, RENE_LOUIS, ACTUALITES, MAISON ou CONTACT. */
function lejeune_contenu( string $rubrique ): array {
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
	return $contenu[ $rubrique ];
}

/** Ce dont app.js a besoin, dans window.LEJEUNE (voir la fin de shared/data.js). */
function lejeune_donnees_js(): string {
	$donnees = array(
		'base'   => get_theme_file_uri( 'site/' ),
		'shared' => get_theme_file_uri( 'site/shared/' ),
	);
	foreach ( array( 'CUVEES', 'RENE_LOUIS', 'ACTUALITES', 'MAISON', 'CONTACT' ) as $rubrique ) {
		$donnees[ $rubrique ] = lejeune_contenu( $rubrique );
	}
	return 'window.LEJEUNE = ' . wp_json_encode( $donnees, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG ) . ";\n"
		. 'LEJEUNE.enSaison = (d = new Date()) => LEJEUNE.RENE_LOUIS.saison.includes(d.getMonth() + 1);';
}
