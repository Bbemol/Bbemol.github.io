<?php
/**
 * Reprend les cuvées, les actualités et les pages du site statique dans l'administration. Lancé par setup.sh :
 *     wp eval-file wp-content/themes/champagne-lejeune/donnees/importer.php
 * Un contenu déjà présent (même identifiant, corbeille comprise) n'est jamais modifié : ce que la famille a écrit est gardé.
 */

defined( 'ABSPATH' ) || exit;

require_once ABSPATH . 'wp-admin/includes/image.php';

$contenu = json_decode( file_get_contents( __DIR__ . '/contenu-initial.json' ), true, 512, JSON_THROW_ON_ERROR );

/** Copie une image du thème dans la médiathèque, une seule fois. */
$image = function ( string $chemin, string $alt = '' ): int {
	$source = dirname( __DIR__ ) . '/site/' . $chemin;
	$deja   = get_posts( array( 'post_type' => 'attachment', 'post_status' => 'any', 'numberposts' => 1, 'fields' => 'ids', 'meta_key' => '_lejeune_source', 'meta_value' => $chemin ) );
	if ( $deja ) {
		return $deja[0];
	}
	$envoi = wp_upload_bits( basename( $source ), null, file_get_contents( $source ) );
	if ( $envoi['error'] ) {
		WP_CLI::error( $envoi['error'] );
	}
	$id = wp_insert_attachment( array( 'post_title' => pathinfo( $source, PATHINFO_FILENAME ), 'post_mime_type' => $envoi['type'], 'post_status' => 'inherit' ), $envoi['file'] );
	wp_update_attachment_metadata( $id, wp_generate_attachment_metadata( $id, $envoi['file'] ) );
	update_post_meta( $id, '_wp_attachment_image_alt', $alt );
	update_post_meta( $id, '_lejeune_source', $chemin );
	return $id;
};

/** Crée un contenu et remplit ses champs, sauf s'il existe déjà. Renvoie son numéro. */
$creer = function ( string $type, string $slug, array $post, array $champs, string $prefixe = '' ): int {
	$deja = get_posts( array( 'post_type' => $type, 'post_status' => array( 'any', 'trash' ), 'numberposts' => 1, 'fields' => 'ids', 'meta_key' => '_lejeune_import', 'meta_value' => $slug ) );
	if ( $deja ) {
		return $deja[0];
	}
	$id = wp_insert_post( array( 'post_type' => $type, 'post_name' => $slug, 'post_status' => 'publish' ) + $post, true );
	if ( is_wp_error( $id ) ) {
		WP_CLI::error( $id );
	}
	foreach ( array_filter( $champs, fn( $x ) => '' !== $x && null !== $x ) as $nom => $valeur ) {
		update_field( 'field_' . ( $prefixe ?: $type ) . "_{$nom}", $valeur, $id );
	}
	update_post_meta( $id, '_lejeune_import', $slug );
	WP_CLI::log( "$type : {$post['post_title']}" );
	return $id;
};

$cuvees = array();
foreach ( $contenu['CUVEES'] as $i => $c ) {
	$faits = array_column( $c['facts'], 1, 0 );
	$notes = array_column( $c['tasting'], 1, 0 );
	$cuvees[ $c['id'] ] = $creer( 'cuvee', $c['id'], array( 'post_title' => $c['name'], 'menu_order' => $i + 1 ), array(
		'bouteille'       => $image( $c['bouteille'], 'Bouteille de ' . $c['name'] ),
		'dessin'          => $c['dessin'],
		'cru'             => $c['cru'],
		'mots'            => $c['mots'],
		'description'     => $c['desc'],
		'accords'         => $c['accords'],
		'assemblage'      => $faits['Assemblage'] ?? '',
		'dosage'          => $faits['Dosage'] ?? '',
		'annee'           => $faits['Année'] ?? '',
		'vieillissement'  => $faits['Vieillissement'] ?? '',
		'service'         => $faits['Service'] ?? '',
		'oeil'            => $notes['Œil'] ?? '',
		'nez'             => $notes['Nez'] ?? '',
		'bouche'          => $notes['Bouche'] ?? '',
		'distinction'     => $c['distinction'] ?? '',
		'medaille_titre'  => isset( $c['distinction'] ) ? "Médaille d'Or" : '',
		'medaille_detail' => isset( $c['distinction'] ) ? 'Paris 2026' : '',
	) );
}

// Date de publication (l'ordre d'affichage) et ce qui n'est pas dans data.js.
$plus = array(
	'medaille'    => array( '2026-03-01', array( 'lien' => 'cuvee', 'punaisee' => 1, 'titre_court' => "Médaille d'Or" ) ),
	'recrutement' => array( '2026-08-01', array( 'lien' => 'venir/vendanges', 'titre_court' => 'Vendangeurs' ) ),
	'vendanges'   => array( '2025-09-01', array( 'lien' => 'parcelles' ) ),
	'rene-louis'  => array( '2026-10-01', array( 'titre_court' => 'René Louis' ) ),
);
foreach ( $contenu['ACTUALITES'] as $a ) {
	[ $jour, $champs ] = $plus[ $a['id'] ];
	$creer( 'actualite', $a['id'], array( 'post_title' => $a['titre'], 'post_date' => $jour . ' 09:00:00' ), $champs + array(
		'texte'         => $a['texte'],
		'rubrique'      => $a['tag'],
		'date_affichee' => $a['date'],
		'cuvee'         => $cuvees[ $a['cuvee'] ?? '' ] ?? '',
		'lien_texte'    => $a['suite'][1] ?? '',
		'image'         => isset( $a['image'] ) ? $image( 'shared/photos/web/' . basename( $a['image']['src'], '.jpg' ) . '-1200.webp', $a['image']['alt'] ) : '',
	) );
}
/* ---------- Pages du site ---------- */

$maison  = $contenu['MAISON'];
$contact = $contenu['CONTACT'];
$photo   = fn( string $nom, string $alt ) => $image( "shared/photos/web/$nom-1200.webp", $alt );

// Suites de champs numérotés : commune_1_nom, commune_1_cru…
$rangees = function ( string $nom, array $liste ): array {
	$champs = array();
	foreach ( array_values( $liste ) as $i => $rangee ) {
		foreach ( $rangee as $champ => $valeur ) {
			$champs[ $nom . '_' . ( $i + 1 ) . '_' . $champ ] = $valeur;
		}
	}
	return $champs;
};

$pages = array(
	'maison'          => array( 'La maison', array(
		'sous_carte'    => 'depuis 1684',
		'chapo'         => 'Au 67, avenue de Champagne, à Villers-Marmery. Propriétaires-Récoltants : nous cultivons nos vignes et faisons notre vin.',
		'annee'         => '1684',
		'annee_legende' => 'Sébastien Lejeune, né en 1684 : la première des onze générations de vignerons.',
		'histoire'      => $maison['textes']['histoire'],
		'sous_titre'    => 'Onze générations',
		'heritage'      => $maison['textes']['heritage'],
		'photo_1'       => $photo( 'histoire-portrait-ancien-aieul', "Une main tient une ancienne photographie en noir et blanc : le portrait d'un aïeul en costume, devant le domaine." ),
		'legende_1'     => "Le portrait d'un aïeul, tenu devant le domaine.",
		'photo_2'       => $photo( 'vendanges-trois-generations-enfant', "Trois générations autour d'une caisse de raisins dans les vignes ; un enfant porte un chapeau de paille." ),
		'legende_2'     => 'Trois générations, aux vendanges.',
	) ),
	'pressoir'        => array( 'Le pressoir', array( 'sous_carte' => '1927' ) ),
	'cuvees'          => array( 'Les cuvées', array(
		'sous_carte' => 'nos [nombre] champagnes',
		'chapo'      => '[nombre] champagnes de nos vignes, Premier Cru et Grand Cru, vieillis sur lattes de trois à six ans.',
	) ),
	'parcelles'       => array( 'Les parcelles', array(
		'sous_carte'     => 'Chardonnay, Pinot Noir',
		'chapo'          => $maison['textes']['vignoble'],
		'communes_titre' => 'Trois communes',
		'labels_titre'   => 'Nos labels',
		'photo_1'        => $photo( 'vignes-grappes-chardonnay-dorees', 'Grappes de chardonnay dorées au soleil, entre les feuilles.' ),
		'legende_1'      => 'Le Chardonnay, à maturité.',
		'photo_2'        => $photo( 'vignes-grappes-pinot-feuilles-automne', 'Grappes de pinot noir parmi des feuilles qui jaunissent.' ),
		'legende_2'      => "Le Pinot Noir, à l'automne.",
		'photo_3'        => $photo( 'vendanges-panier-raisins-blancs', 'Un panier rempli de raisins blancs posé entre les rangs.' ),
		'legende_3'      => 'Un panier de Chardonnay, entre les rangs.',
	)
	+ $rangees( 'chiffre', array(
		array( 'nombre' => $maison['parcelles'], 'texte' => 'parcelles, ' . $maison['parcellesAres'] ),
		array( 'nombre' => 2, 'texte' => 'cépages' ),
		array( 'nombre' => 3, 'texte' => 'communes' ),
	) )
	+ $rangees( 'commune', $maison['communes'] )
	+ $rangees( 'label', array_map( fn( $l ) => array( 'nom' => $l['nom'], 'texte' => $l['texte'], 'logo' => $image( $l['logo'], 'Logo ' . $l['nom'] ) ), $maison['labels'] ) ) ),
	'venir'           => array( 'Venir au domaine', array(
		'sous_carte' => $contact['adresse'][0],
		'rue'        => $contact['adresse'][0],
		'ville'      => $contact['adresse'][1],
		'tel'        => $contact['tel'],
		'portable'   => $contact['portable'],
		'courriel'   => $contact['email'],
		'instagram'  => $contact['instagram'],
		'prevenir'   => $maison['textes']['prevenir'],
		'accueil'    => $maison['textes']['accueil'],
	) + $rangees( 'retrait', $contact['retraits'] ) ),
	'actualites'      => array( 'Les actualités', array(
		'sous_carte' => 'les nouvelles du domaine',
		'chapo'      => 'Les nouvelles du domaine : distinctions, vendanges, cuvée de saison.',
	) ),
	'mentions'        => array( 'Mentions légales', array(
		'societe' => 'SCEV Lejeune, nom commercial ' . $contact['raison'],
		'texte'   => "<h3>Hébergement</h3>\n<p><mark>Nom, adresse et téléphone de l'hébergeur du site, à compléter à la mise en ligne.</mark></p>\n<h3>Propriété intellectuelle</h3>\n<p>Les textes, photographies et illustrations de ce site appartiennent à la SCEV Lejeune. Toute reproduction demande son accord écrit.</p>\n<p>Photographies : famille Lejeune. Illustrations : dessinées d'après des photographies du domaine. <mark>Crédits à confirmer.</mark></p>",
	) ),
	'confidentialite' => array( 'Confidentialité', array(
		'chapo' => 'Ce que nous faisons des informations que vous nous confiez.',
		'texte' => "<h3>Le formulaire de contact</h3>\n<p>Quand vous nous écrivez, nous recevons votre nom, votre adresse électronique, l'objet de votre demande et votre message. Ils servent uniquement à vous répondre et, pour une commande, à la préparer. Seule la famille y a accès ; rien n'est vendu ni transmis.</p>\n<p>Ces informations sont gardées <mark>trois ans après notre dernier échange (durée à confirmer)</mark>, puis effacées.</p>\n<h3>Vos droits</h3>\n<p>Vous pouvez consulter, corriger ou faire effacer vos informations, ou vous opposer à leur utilisation, en écrivant à <a href=\"mailto:{$contact['email']}\">{$contact['email']}</a>. Si la réponse ne vous convient pas, vous pouvez vous adresser à la CNIL (cnil.fr).</p>\n<h3>Mesure d'audience</h3>\n<p><mark>Selon l'outil retenu (Matomo ou Google Analytics) : à compléter.</mark></p>",
	) ),
	'cookies'         => array( 'Cookies', array(
		'texte' => "<p>Ce site ne dépose aucun cookie publicitaire.</p>\n<p>Il garde dans votre navigateur la liste des lieux déjà visités sur la carte, pour les colorier à votre retour. Cette information ne quitte pas votre appareil.</p>\n<p><mark>Mesure d'audience : à compléter selon l'outil retenu. Avec Google Analytics, ajouter ici le lien « Gérer mes cookies ».</mark></p>",
	) ),
);
$ordre = 0;
foreach ( $pages as $cle => [ $titre, $champs ] ) {
	$id = $creer( 'lieu', $cle, array( 'post_title' => $titre, 'menu_order' => ++$ordre ), $champs, $cle );
	update_post_meta( $id, '_lejeune_page', $cle );
}

WP_CLI::success( 'Contenu repris.' );
