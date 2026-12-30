<?php
/** Venir au domaine. Le formulaire (#form-zone) est rempli par app.js. */
defined( 'ABSPATH' ) || exit;
$p       = lejeune_page( 'venir' );
$contact = lejeune_contenu( 'CONTACT' );
?>
<?php lejeune_entete( 5, $p( 'titre' ) ); ?>
<p class="adresse"><?php lejeune_lien_maps( implode( '<br>', array_map( 'esc_html', $contact['adresse'] ) ) ); ?><?php if ( $p( 'prevenir' ) ) : ?><em><?php lejeune_e( $p( 'prevenir' ) ); ?></em><?php endif; ?></p>
<p class="p-texte" style="margin-top:16px"><?php lejeune_e( $p( 'accueil' ) ); ?></p>
<dl class="coord">
	<?php if ( $contact['tel'] ) : ?><dt>Téléphone</dt><dd><?php lejeune_tel( $contact['tel'] ); ?></dd><?php endif; ?>
	<?php if ( $contact['portable'] ) : ?><dt>Portable</dt><dd><?php lejeune_tel( $contact['portable'] ); ?></dd><?php endif; ?>
	<?php if ( $contact['email'] ) : ?><dt>Courriel</dt><dd><?php lejeune_courriel( $contact['email'] ); ?></dd><?php endif; ?>
	<?php if ( $contact['instagram'] ) : ?><dt>Instagram</dt><dd><?php lejeune_e( $contact['instagram'] ); ?></dd><?php endif; ?>
</dl>
<?php if ( $contact['retraits'] ) : ?>
<section class="p-bloc">
	<h3 class="p-sous">Points de retrait</h3>
	<ul class="retraits"><?php foreach ( $contact['retraits'] as $retrait ) : ?><li><b><?php lejeune_e( $retrait['lieu'] ); ?></b><?php lejeune_e( $retrait['detail'] ); ?></li><?php endforeach; ?></ul>
</section>
<?php endif; ?>
<section class="p-bloc" id="ecrire">
	<h3 class="p-sous">Nous écrire</h3>
	<div id="form-zone"></div>
</section>
<?php lejeune_pied(); ?>
