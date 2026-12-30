<?php
/** La liste des cuvées. */
defined( 'ABSPATH' ) || exit;
$p      = lejeune_page( 'cuvees' );
$cuvees = lejeune_contenu( 'CUVEES' );
?>
<?php lejeune_entete( 3, $p( 'titre' ) ); ?>
<p class="p-chapo"><?php lejeune_e( lejeune_avec_nombre( $p( 'chapo' ) ) ); ?></p>
<ul class="etagere">
	<?php foreach ( $cuvees as $c ) : ?>
	<li style="--fond-teinte:<?php echo esc_attr( $c['teinte']['fond'] ); ?>">
		<button class="etagere-cuvee" type="button" data-go="cuvees/<?php echo esc_attr( $c['id'] ); ?>">
			<span class="etagere-scene"><img class="etagere-bouteille" src="<?php echo esc_url( $c['bouteille'] ); ?>" alt="" loading="lazy" data-direct></span>
			<span class="etagere-texte"><span class="etagere-nom"><?php lejeune_e( $c['name'] ); ?></span><span class="etagere-mots"><?php lejeune_e( $c['mots'] ); ?></span><span class="etagere-cru"><?php lejeune_e( $c['cru'] ); ?></span></span>
			<?php if ( $c['distinction'] ) : ?><span class="aide"><?php lejeune_e( $c['distinction'] ); ?></span><?php endif; ?><?php if ( $c['medaille'] ) : ?><span class="etagere-medaille" aria-hidden="true"><b><?php lejeune_e( $c['medaille'][0] ); ?></b><?php lejeune_e( $c['medaille'][1] ); ?></span><?php endif; ?>
		</button></li>
	<?php endforeach; ?>
</ul>
<?php lejeune_pied(); ?>
