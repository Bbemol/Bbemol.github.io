<?php
/** Mentions légales. */
defined( 'ABSPATH' ) || exit;
$p       = lejeune_page( 'mentions' );
$contact = lejeune_contenu( 'CONTACT' );
?>
<?php lejeune_entete( null, $p( 'titre' ) ); ?>
<section class="p-bloc legal">
	<h3 class="p-sous">Éditeur du site</h3>
	<dl class="coord">
		<dt>Société</dt><dd><?php lejeune_ou_a_completer( $p( 'societe' ), 'À compléter' ); ?></dd>
		<dt>Forme, capital</dt><dd><?php lejeune_ou_a_completer( $p( 'forme' ), 'Société civile d\'exploitation viticole, capital à compléter' ); ?></dd>
		<dt>Siège</dt><dd><?php lejeune_e( implode( ', ', $contact['adresse'] ) ); ?></dd>
		<?php if ( $contact['tel'] ) : ?><dt>Téléphone</dt><dd><?php lejeune_e( $contact['tel'] ); ?></dd><?php endif; ?>
		<dt>Courriel</dt><dd><?php lejeune_courriel( $contact['email'] ); ?></dd>
		<dt>RCS, SIRET</dt><dd><?php lejeune_ou_a_completer( $p( 'siret' ), 'À compléter' ); ?></dd>
		<dt>TVA</dt><dd><?php lejeune_ou_a_completer( $p( 'tva' ), 'Numéro de TVA intracommunautaire à compléter' ); ?></dd>
		<dt>Publication</dt><dd><?php lejeune_ou_a_completer( $p( 'publication' ), 'Directeur ou directrice de la publication à compléter' ); ?></dd>
	</dl>
</section>
<?php lejeune_texte_riche( $p( 'texte' ) ); ?>
<?php lejeune_pied(); ?>
