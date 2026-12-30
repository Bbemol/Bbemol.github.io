<?php
/** Venir au domaine. Le formulaire (#form-zone) est rempli par app.js. */
defined( 'ABSPATH' ) || exit;
$maison  = lejeune_contenu( 'MAISON' );
$contact = lejeune_contenu( 'CONTACT' );
?>
<?php lejeune_entete( 5, 'Venir au domaine' ); ?>
<p class="adresse"><?php lejeune_lien_maps( implode( '<br>', array_map( 'esc_html', $contact['adresse'] ) ) ); ?><em><?php lejeune_e( $maison['textes']['prevenir'] ); ?></em></p>
<p class="p-texte" style="margin-top:16px"><?php lejeune_e( $maison['textes']['accueil'] ); ?></p>
<dl class="coord">
	<dt>Téléphone</dt><dd><?php lejeune_tel( $contact['tel'] ); ?></dd>
	<dt>Portable</dt><dd><?php lejeune_tel( $contact['portable'] ); ?></dd>
	<dt>Courriel</dt><dd><?php lejeune_courriel( $contact['email'] ); ?></dd>
	<dt>Instagram</dt><dd><?php lejeune_e( $contact['instagram'] ); ?></dd>
</dl>
<p class="confirmer">Coordonnées reprises du site actuel, à confirmer par la famille.</p>
<section class="p-bloc">
	<h3 class="p-sous">Points de retrait</h3>
	<ul class="retraits"><?php foreach ( $contact['retraits'] as $retrait ) : ?><li><b><?php lejeune_e( $retrait['lieu'] ); ?></b><?php lejeune_e( $retrait['detail'] ); ?></li><?php endforeach; ?></ul>
	<p class="confirmer">D'après le site actuel, à confirmer.</p>
</section>
<section class="p-bloc" id="ecrire">
	<h3 class="p-sous">Nous écrire</h3>
	<div id="form-zone"></div>
</section>
<?php lejeune_pied(); ?>
