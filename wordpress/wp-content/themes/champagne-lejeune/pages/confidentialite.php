<?php
/** Confidentialité. */
defined( 'ABSPATH' ) || exit;
$p = lejeune_page( 'confidentialite' );
?>
<?php lejeune_entete( null, $p( 'titre' ) ); ?>
<?php if ( $p( 'chapo' ) ) : ?><p class="p-chapo"><?php lejeune_e( $p( 'chapo' ) ); ?></p><?php endif; ?>
<?php lejeune_texte_riche( $p( 'texte' ) ); ?>
<?php lejeune_pied(); ?>
