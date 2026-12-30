<?php
/** Mentions légales. */
defined( 'ABSPATH' ) || exit;
$contact = lejeune_contenu( 'CONTACT' );
?>
<?php lejeune_entete( null, 'Mentions légales' ); ?>
<section class="p-bloc legal">
	<h3 class="p-sous">Éditeur du site</h3>
	<dl class="coord">
		<dt>Société</dt><dd>SCEV Lejeune, nom commercial <?php lejeune_e( $contact['raison'] ); ?></dd>
		<dt>Forme, capital</dt><dd><?php lejeune_a_completer( 'Société civile d\'exploitation viticole, capital à compléter' ); ?></dd>
		<dt>Siège</dt><dd><?php lejeune_e( implode( ', ', $contact['adresse'] ) ); ?></dd>
		<dt>Téléphone</dt><dd><?php lejeune_e( $contact['tel'] ); ?></dd>
		<dt>Courriel</dt><dd><?php lejeune_courriel( $contact['email'] ); ?></dd>
		<dt>RCS, SIRET</dt><dd><?php lejeune_a_completer( 'À compléter' ); ?></dd>
		<dt>TVA</dt><dd><?php lejeune_a_completer( 'Numéro de TVA intracommunautaire à compléter' ); ?></dd>
		<dt>Publication</dt><dd><?php lejeune_a_completer( 'Directeur ou directrice de la publication à compléter' ); ?></dd>
	</dl>
</section>
<section class="p-bloc legal">
	<h3 class="p-sous">Hébergement</h3>
	<p class="p-texte"><?php lejeune_a_completer( 'Nom, adresse et téléphone de l\'hébergeur du site, à compléter à la mise en ligne.' ); ?></p>
</section>
<section class="p-bloc legal">
	<h3 class="p-sous">Propriété intellectuelle</h3>
	<p class="p-texte">Les textes, photographies et illustrations de ce site appartiennent à la SCEV Lejeune. Toute reproduction demande son accord écrit.</p>
	<p class="p-texte">Photographies : famille Lejeune. Illustrations : dessinées d'après des photographies du domaine. <?php lejeune_a_completer( 'Crédits à confirmer.' ); ?></p>
</section>
<p class="confirmer">Page à faire relire par un professionnel avant la mise en ligne.</p>
<?php lejeune_pied(); ?>
