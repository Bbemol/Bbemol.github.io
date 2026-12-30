<?php
/** Le pressoir. */
defined( 'ABSPATH' ) || exit;
$recrutement = array_column( lejeune_contenu( 'ACTUALITES' ), null, 'id' )['recrutement'] ?? null;
?>
<?php lejeune_entete( 2, 'Le pressoir' ); ?>
<p class="p-chapo">Le raisin de nos vignes passe par le pressoir avant de descendre en cave.</p>
<figure class="dessin"><img src="<?php lejeune_url( 'shared/illustrations/pressoir.webp' ); ?>" alt="Dessin à l'encre et à l'aquarelle : le vieux pressoir en bois vu de dessus, des mains serrent la barre de fer qui fait tourner la vis." loading="lazy" data-direct>
	<figcaption>Le vieux pressoir, dessiné d'après nos photos.</figcaption></figure>
<div class="p-bloc">
	<?php lejeune_photo( 'histoire-pressoir-lejeune-1927', 'Photographie ancienne, sépia : des hommes en tablier dans un pressoir, devant de grands paniers d\'osier remplis de raisin.', 'Le pressoir Lejeune en 1927, photographie d\'archive de la famille.', '733 / 474' ); ?>
</div>
<div class="tirages">
	<?php lejeune_photo( 'pressoir-ancien-jus-detail', 'Détail du vieux pressoir en bois cerclé de fer, le jus s\'écoule dans la goulotte rouge.', 'Le jus s\'écoule du vieux pressoir.', '3 / 4' ); ?>
	<?php lejeune_photo( 'pressoir-tri-raisins-noirs-equipe', 'L\'équipe trie des grappes de raisin noir sur une table, dans le pressoir.', 'Le tri du Pinot Noir, à l\'entrée du pressoir.', '3 / 4' ); ?>
</div>
<?php if ( $recrutement ) : ?>
<section class="p-bloc vendanges">
	<img class="caisse" src="<?php lejeune_url( 'shared/illustrations/caisse.webp' ); ?>" alt="" loading="lazy" decoding="async">
	<h3 class="p-sous">Les vendanges</h3>
	<p class="p-texte"><?php lejeune_e( $recrutement['texte'] ); ?></p>
	<button class="lien" type="button" data-go="actualites/recrutement"><?php echo LEJEUNE_FLECHE; ?>Lire l'annonce dans les actualités</button>
</section>
<?php endif; ?>
<?php lejeune_pied(); ?>
