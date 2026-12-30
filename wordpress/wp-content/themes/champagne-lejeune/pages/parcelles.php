<?php
/** Les parcelles. */
defined( 'ABSPATH' ) || exit;
$p        = lejeune_page( 'parcelles' );
$chiffres = lejeune_rangees( $p, 'chiffre', array( 'nombre', 'texte' ), 3 );
$communes = lejeune_rangees( $p, 'commune', array( 'nom', 'caractere', 'cru' ), 4 );
$labels   = lejeune_rangees( $p, 'label', array( 'nom', 'texte', 'logo' ), 4 );
?>
<?php lejeune_entete( 4, $p( 'titre' ) ); ?>
<p class="p-chapo"><?php lejeune_e( $p( 'chapo' ) ); ?></p>
<?php if ( $chiffres ) : ?>
<div class="chiffres">
	<?php foreach ( $chiffres as $c ) : ?><p class="chiffre"><b><?php lejeune_e( $c['nombre'] ); ?></b><span><?php lejeune_e( $c['texte'] ); ?></span></p>
	<?php endforeach; ?>
</div>
<?php endif; ?>
<?php if ( $communes ) : ?>
<section class="p-bloc">
	<h3 class="p-sous"><?php lejeune_e( $p( 'communes_titre' ) ); ?></h3>
	<ul class="communes"><?php foreach ( $communes as $c ) : ?><li><b><?php lejeune_e( $c['nom'] ); ?></b><i><?php lejeune_e( $c['caractere'] ); ?></i><span><?php lejeune_e( $c['cru'] ); ?></span></li><?php endforeach; ?></ul>
</section>
<?php endif; ?>
<?php if ( $labels ) : ?>
<section class="p-bloc">
	<h3 class="p-sous"><?php lejeune_e( $p( 'labels_titre' ) ); ?></h3>
	<ul class="labels"><?php foreach ( $labels as $l ) : ?><li class="label">
		<img class="label-logo" src="<?php echo esc_url( (string) wp_get_attachment_image_url( (int) $l['logo'], 'medium' ) ); ?>" alt="" loading="lazy" decoding="async">
		<p><b><?php lejeune_e( $l['nom'] ); ?></b><?php lejeune_e( $l['texte'] ); ?></p></li><?php endforeach; ?></ul>
</section>
<?php endif; ?>
<div class="tirages">
	<?php lejeune_photo_media( $p( 'photo_1' ), $p( 'legende_1' ), '3 / 4' ); ?>
	<?php lejeune_photo_media( $p( 'photo_2' ), $p( 'legende_2' ), '3 / 4' ); ?>
</div>
<div class="p-bloc"><?php lejeune_photo_media( $p( 'photo_3' ), $p( 'legende_3' ), '4 / 3' ); ?></div>
<?php lejeune_pied(); ?>
