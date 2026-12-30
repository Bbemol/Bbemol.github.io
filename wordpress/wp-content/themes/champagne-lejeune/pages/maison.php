<?php
/** La maison. */
defined( 'ABSPATH' ) || exit;
$maison  = lejeune_contenu( 'MAISON' );
$contact = lejeune_contenu( 'CONTACT' );
?>
<?php lejeune_entete( 1, 'La maison' ); ?>
<p class="p-chapo">Au 67, avenue de Champagne, à Villers-Marmery. <?php lejeune_e( $contact['mention'] ); ?> : nous cultivons nos vignes et faisons notre vin.</p>
<p class="plume"><?php lejeune_e( $maison['depuis'] ); ?></p>
<p class="plume-legende"><?php lejeune_e( $maison['fondateur'] ); ?>, né en <?php lejeune_e( $maison['depuis'] ); ?> : la première des <?php lejeune_e( $maison['generationsTexte'] ); ?> générations de vignerons.</p>
<p class="p-texte" style="margin-top:20px"><?php lejeune_e( $maison['textes']['histoire'] ); ?></p>
<section class="p-bloc">
	<h3 class="p-sous">Onze générations</h3>
	<p class="p-texte"><?php lejeune_e( $maison['textes']['heritage'] ); ?></p>
	<div class="tirages">
		<?php lejeune_photo( 'histoire-portrait-ancien-aieul', 'Une main tient une ancienne photographie en noir et blanc : le portrait d\'un aïeul en costume, devant le domaine.', 'Le portrait d\'un aïeul, tenu devant le domaine.', '3 / 4' ); ?>
		<?php lejeune_photo( 'vendanges-trois-generations-enfant', 'Trois générations autour d\'une caisse de raisins dans les vignes ; un enfant porte un chapeau de paille.', 'Trois générations, aux vendanges.', '3 / 4' ); ?>
	</div>
</section>
<?php lejeune_pied(); ?>
