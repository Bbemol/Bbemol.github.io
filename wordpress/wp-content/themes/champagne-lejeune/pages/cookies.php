<?php
/** Cookies. */
defined( 'ABSPATH' ) || exit;
$p = lejeune_page( 'cookies' );
?>
<?php lejeune_entete( null, $p( 'titre' ) ); ?>
<?php lejeune_texte_riche( $p( 'texte' ) ); ?>
<?php lejeune_pied(); ?>
