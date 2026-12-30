<?php
/** La maison. */
defined( 'ABSPATH' ) || exit;
$p = lejeune_page( 'maison' );
?>
<?php lejeune_entete( 1, $p( 'titre' ) ); ?>
<p class="p-chapo"><?php lejeune_e( $p( 'chapo' ) ); ?></p>
<?php if ( $p( 'annee' ) ) : ?>
<p class="plume"><?php lejeune_e( $p( 'annee' ) ); ?></p>
<p class="plume-legende"><?php lejeune_e( $p( 'annee_legende' ) ); ?></p>
<?php endif; ?>
<p class="p-texte" style="margin-top:20px"><?php lejeune_e( $p( 'histoire' ) ); ?></p>
<section class="p-bloc">
	<?php if ( $p( 'sous_titre' ) ) : ?><h3 class="p-sous"><?php lejeune_e( $p( 'sous_titre' ) ); ?></h3><?php endif; ?>
	<p class="p-texte"><?php lejeune_e( $p( 'heritage' ) ); ?></p>
	<div class="tirages">
		<?php lejeune_photo_media( $p( 'photo_1' ), $p( 'legende_1' ), '3 / 4' ); ?>
		<?php lejeune_photo_media( $p( 'photo_2' ), $p( 'legende_2' ), '3 / 4' ); ?>
	</div>
</section>
<?php lejeune_pied(); ?>
