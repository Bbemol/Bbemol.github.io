<?php
/**
 * Morceaux communs aux gabarits : adresses, icônes, photos, en-tête et pied de page. Équivalents des fonctions d'app.js.
 */

defined( 'ABSPATH' ) || exit;

const LEJEUNE_PUNAISE  = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="7.5" r="4.5"/><path d="M10 12v6"/></svg>';
const LEJEUNE_FLECHE   = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>';
const LEJEUNE_FLECHE_G = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5"/></svg>';

/** Affiche l'adresse d'un fichier du site (dossier site/ du thème). */
function lejeune_url( string $fichier ): void {
	echo esc_url( get_theme_file_uri( 'site/' . $fichier ) );
}

/** Affiche un texte, protégé. */
function lejeune_e( string $texte ): void {
	echo esc_html( $texte );
}

/** `srcset` d'une photo du thème (outils/images-web.py), d'après son nom ou son adresse. */
function lejeune_photo_tailles( string $photo ): string {
	$nom = basename( $photo, '.jpg' );
	return implode( ', ', array_map(
		fn( $l ) => esc_url( get_theme_file_uri( "site/shared/photos/web/$nom-$l.webp" ) ) . " {$l}w",
		array( 600, 900, 1200 )
	) );
}

/** Adresse de repli d'une photo du thème : la plus grande version allégée. */
function lejeune_photo_url( string $photo ): string {
	return get_theme_file_uri( 'site/shared/photos/web/' . basename( $photo, '.jpg' ) . '-1200.webp' );
}

function lejeune_photo( string $nom, string $alt, string $legende, string $ratio = '4 / 5' ): void {
	?><figure class="tirage" style="--ratio:<?php echo esc_attr( $ratio ); ?>"><img src="<?php echo esc_url( lejeune_photo_url( $nom ) ); ?>" srcset="<?php echo lejeune_photo_tailles( $nom ); // phpcs:ignore -- déjà protégé ?>" sizes="auto, (max-width: 900px) 92vw, 560px" alt="<?php echo esc_attr( $alt ); ?>" loading="lazy" decoding="async"><figcaption><?php lejeune_e( $legende ); ?></figcaption></figure><?php
}

/** Une photo choisie dans l'administration, avec sa légende. Rien si elle a été retirée. */
function lejeune_photo_media( string $id, string $legende, string $ratio ): void {
	$image = wp_get_attachment_image( (int) $id, 'medium_large', false, array( 'sizes' => 'auto, (max-width: 900px) 92vw, 560px', 'loading' => 'lazy', 'decoding' => 'async', 'class' => '' ) );
	if ( $image ) {
		echo '<figure class="tirage" style="--ratio:' . esc_attr( $ratio ) . '">' . $image . ( $legende ? '<figcaption>' . esc_html( $legende ) . '</figcaption>' : '' ) . '</figure>'; // phpcs:ignore
	}
}

/**
 * Texte mis en forme des pages légales : chaque titre ouvre une rubrique, aux styles du site.
 * Un passage surligné (<mark>) devient un emplacement « à compléter ».
 */
function lejeune_texte_riche( string $html ): void {
	$html = wp_kses( wpautop( $html ), array( 'h3' => array(), 'p' => array(), 'br' => array(), 'strong' => array(), 'em' => array(), 'ul' => array(), 'ol' => array(), 'li' => array(), 'mark' => array(), 'a' => array( 'href' => true, 'target' => true, 'rel' => true ) ) );
	$html = strtr( $html, array( '<h3>' => '<h3 class="p-sous">', '<p>' => '<p class="p-texte">', '<mark>' => '<span class="a-completer">', '</mark>' => '</span>' ) );
	foreach ( preg_split( '/(?=<h3 )/', $html, -1, PREG_SPLIT_NO_EMPTY ) as $rubrique ) {
		if ( trim( $rubrique ) ) {
			echo '<section class="p-bloc legal">' . $rubrique . '</section>'; // phpcs:ignore -- filtré ci-dessus
		}
	}
}

/** Une information légale, ou son emplacement surligné tant qu'elle manque. */
function lejeune_ou_a_completer( string $texte, string $manque ): void {
	$texte ? lejeune_e( $texte ) : lejeune_a_completer( $manque );
}

/** En-tête d'une page : numéro sur la carte (0 = punaise des actualités, null = page légale) et titre. */
function lejeune_entete( ?int $numero, string $titre ): void {
	?><header class="p-entete"><?php if ( null !== $numero ) : ?><span class="leg-n"><?php echo $numero ? $numero : LEJEUNE_PUNAISE; // phpcs:ignore ?></span><?php endif; ?><h2 class="p-titre" tabindex="-1"><?php lejeune_e( $titre ); ?></h2></header><?php
}

/** Message sanitaire, copyright et pages légales : en pied de chaque page. */
function lejeune_pied(): void {
	$contact = lejeune_contenu( 'CONTACT' );
	?><footer class="p-pied"><p class="evin"><?php lejeune_e( $contact['evin'] ); ?></p><p class="pied-legal">© <?php echo esc_html( wp_date( 'Y' ) ); ?> SCEV Lejeune · <?php lejeune_e( $contact['raison'] ); ?><span class="pied-liens"><button type="button" data-go="mentions">Mentions légales</button><button type="button" data-go="confidentialite">Confidentialité</button><button type="button" data-go="cookies">Cookies</button></span></p></footer><?php
}

/** Emplacement surligné, tant que l'information manque. */
function lejeune_a_completer( string $texte ): void {
	echo '<span class="a-completer">' . esc_html( $texte ) . '</span>';
}

/** Lien vers Google Maps ; $html est déjà protégé. */
function lejeune_lien_maps( string $html ): void {
	$contact = lejeune_contenu( 'CONTACT' );
	$adresse = 'https://www.google.com/maps/search/?api=1&query=' . rawurlencode( $contact['raison'] . ', ' . implode( ', ', $contact['adresse'] ) );
	echo '<a class="lien-maps " href="' . esc_url( $adresse ) . '" target="_blank" rel="noopener">' . $html . '<span class="aide"> (ouvrir dans Google Maps, nouvel onglet)</span></a>'; // phpcs:ignore
}

function lejeune_courriel( string $courriel ): void {
	echo '<a href="' . esc_url( 'mailto:' . $courriel ) . '">' . esc_html( $courriel ) . '</a>';
}

function lejeune_tel( string $numero ): void {
	echo '<a href="' . esc_url( 'tel:' . preg_replace( '/\s/', '', $numero ) ) . '">' . esc_html( $numero ) . '</a>';
}

/** Toutes les pages du carnet, puis une fiche par cuvée ; app.js les retrouve par data-page. */
function lejeune_contenus(): void {
	foreach ( array( 'maison', 'pressoir', 'cuvees', 'parcelles', 'venir', 'actualites', 'mentions', 'confidentialite', 'cookies' ) as $page ) {
		echo '<div data-page="' . esc_attr( $page ) . '">';
		get_template_part( 'pages/' . $page );
		echo "</div>\n";
	}
	$cuvees = lejeune_contenu( 'CUVEES' );
	foreach ( $cuvees as $i => $cuvee ) {
		echo '<div data-page="' . esc_attr( 'cuvees/' . $cuvee['id'] ) . '">';
		get_template_part( 'pages/fiche', null, array( 'cuvee' => $cuvee, 'suivante' => $cuvees[ ( $i + 1 ) % count( $cuvees ) ] ) );
		echo "</div>\n";
	}
}
