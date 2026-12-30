<?php
/** Les actualités. */
defined( 'ABSPATH' ) || exit;
$cuvees = array_column( lejeune_contenu( 'CUVEES' ), null, 'id' );
?>
<?php lejeune_entete( 0, 'Les actualités' ); ?>
<p class="p-chapo">Les nouvelles du domaine : distinctions, vendanges, cuvée de saison.</p>
<ol class="actus">
	<?php
	foreach ( lejeune_contenu( 'ACTUALITES' ) as $a ) :
		$cuvee = $cuvees[ $a['cuvee'] ?? '' ] ?? null;
		?>
	<li class="actu<?php echo isset( $a['image'] ) || $cuvee ? ' a-image' : ''; ?>" id="news-<?php echo esc_attr( $a['id'] ); ?>">
		<div class="actu-corps">
			<p class="actu-date"><?php lejeune_e( $a['date'] ); ?> · <?php lejeune_e( mb_strtolower( $a['tag'] ) ); ?><?php echo empty( $a['aConfirmer'] ) ? '' : ' · à confirmer'; ?></p>
			<h3 class="actu-titre"><?php lejeune_e( $a['titre'] ); ?></h3>
			<p class="p-texte"><?php lejeune_e( $a['texte'] ); ?></p>
			<?php if ( ! empty( $a['suite'] ) ) : ?><button class="lien" type="button" data-go="<?php echo esc_attr( $a['suite'][0] ); ?>"><?php echo LEJEUNE_FLECHE; ?><?php lejeune_e( $a['suite'][1] ); ?></button><?php endif; ?>
		</div>
		<?php if ( isset( $a['image'] ) ) : ?>
		<img class="actu-image" src="<?php echo esc_url( lejeune_photo_url( $a['image']['src'] ) ); ?>" srcset="<?php echo lejeune_photo_tailles( $a['image']['src'] ); ?>" sizes="200px" alt="<?php echo esc_attr( $a['image']['alt'] ); ?>" loading="lazy" decoding="async">
		<?php elseif ( $cuvee ) : ?>
		<span class="actu-image actu-bouteille" style="--fond-teinte:<?php echo esc_attr( $cuvee['teinte']['fond'] ); ?>"><img src="<?php echo esc_url( $cuvee['bouteille'] ); ?>" alt="" loading="lazy" decoding="async"></span>
		<?php endif; ?>
	</li>
	<?php endforeach; ?>
</ol>
<?php lejeune_pied(); ?>
