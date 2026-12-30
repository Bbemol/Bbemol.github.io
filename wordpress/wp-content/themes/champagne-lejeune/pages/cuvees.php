<?php
/** La liste des cuvées. */
defined( 'ABSPATH' ) || exit;
?>
<?php lejeune_entete( 3, 'Les cuvées' ); ?>
<p class="p-chapo">Cinq champagnes de nos vignes, Premier Cru et Grand Cru, vieillis sur lattes de trois à six ans.</p>
<ul class="etagere">
	<?php foreach ( lejeune_contenu( 'CUVEES' ) as $c ) : ?>
	<li style="--fond-teinte:<?php echo esc_attr( $c['teinte']['fond'] ); ?>">
		<button class="etagere-cuvee" type="button" data-go="cuvees/<?php echo esc_attr( $c['id'] ); ?>">
			<span class="etagere-scene"><img class="etagere-bouteille" src="<?php echo esc_url( $c['bouteille'] ); ?>" alt="" loading="lazy" data-direct></span>
			<span class="etagere-texte"><span class="etagere-nom"><?php lejeune_e( $c['name'] ); ?></span><span class="etagere-mots"><?php lejeune_e( $c['mots'] ); ?></span><span class="etagere-cru"><?php lejeune_e( $c['cru'] ); ?></span></span>
			<?php if ( ! empty( $c['distinction'] ) ) : ?><span class="aide"><?php lejeune_e( $c['distinction'] ); ?></span><span class="etagere-medaille" aria-hidden="true"><b>Médaille d'Or</b>Paris 2026</span><?php endif; ?>
		</button></li>
	<?php endforeach; ?>
</ul>
<p class="confirmer">Millésime 2019 : la bouteille montrée porte l'étiquette 2016, visuel provisoire.</p>
<?php lejeune_pied(); ?>
