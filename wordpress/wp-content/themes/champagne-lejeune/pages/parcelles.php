<?php
/** Les parcelles. */
defined( 'ABSPATH' ) || exit;
$maison = lejeune_contenu( 'MAISON' );
?>
<?php lejeune_entete( 4, 'Les parcelles' ); ?>
<p class="p-chapo"><?php lejeune_e( $maison['textes']['vignoble'] ); ?></p>
<div class="chiffres">
	<p class="chiffre"><b><?php lejeune_e( $maison['parcelles'] ); ?></b><span>parcelles, <?php lejeune_e( $maison['parcellesAres'] ); ?></span></p>
	<p class="chiffre"><b>2</b><span>cépages</span></p>
	<p class="chiffre"><b>3</b><span>communes</span></p>
</div>
<div class="cepages">
	<div class="cepage" style="--lavis:#C9C46F"><h3>Chardonnay</h3><p>Lavis doré, pour le raisin blanc.</p></div>
	<div class="cepage" style="--lavis:#8E5A78"><h3>Pinot Noir</h3><p>Lavis violine, pour le raisin noir.</p></div>
</div>
<p class="a-recueillir"><b>Plan des 35 parcelles à fournir par la famille.</b> Les vignes dessinées sur la carte sont un décor, pas un relevé : leurs emplacements réels y seront hachurés aux deux lavis.</p>
<section class="p-bloc">
	<h3 class="p-sous">Trois communes</h3>
	<ul class="communes"><?php foreach ( $maison['communes'] as $commune ) : ?><li><b><?php lejeune_e( $commune['nom'] ); ?></b><i><?php lejeune_e( $commune['caractere'] ); ?></i><span><?php lejeune_e( $commune['cru'] ); ?></span></li><?php endforeach; ?></ul>
</section>
<section class="p-bloc">
	<h3 class="p-sous">Nos labels</h3>
	<ul class="labels"><?php foreach ( $maison['labels'] as $label ) : ?><li class="label">
		<img class="label-logo label-<?php echo esc_attr( $label['id'] ); ?>" src="<?php echo esc_url( $label['logo'] ); ?>" alt="" loading="lazy" decoding="async">
		<p><b><?php lejeune_e( $label['nom'] ); ?></b><?php lejeune_e( $label['texte'] ); ?></p></li><?php endforeach; ?></ul>
</section>
<div class="tirages">
	<?php lejeune_photo( 'vignes-grappes-chardonnay-dorees', 'Grappes de chardonnay dorées au soleil, entre les feuilles.', 'Le Chardonnay, à maturité.', '3 / 4' ); ?>
	<?php lejeune_photo( 'vignes-grappes-pinot-feuilles-automne', 'Grappes de pinot noir parmi des feuilles qui jaunissent.', 'Le Pinot Noir, à l\'automne.', '3 / 4' ); ?>
</div>
<div class="p-bloc"><?php lejeune_photo( 'vendanges-panier-raisins-blancs', 'Un panier rempli de raisins blancs posé entre les rangs.', 'Un panier de Chardonnay, entre les rangs.', '4 / 3' ); ?></div>
<?php lejeune_pied(); ?>
