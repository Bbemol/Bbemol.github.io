<?php
/** Confidentialité. */
defined( 'ABSPATH' ) || exit;
$contact = lejeune_contenu( 'CONTACT' );
?>
<?php lejeune_entete( null, 'Confidentialité' ); ?>
<p class="p-chapo">Ce que nous faisons des informations que vous nous confiez.</p>
<section class="p-bloc legal">
	<h3 class="p-sous">Le formulaire de contact</h3>
	<p class="p-texte">Quand vous nous écrivez, nous recevons votre nom, votre adresse électronique, l'objet de votre demande et votre message. Ils servent uniquement à vous répondre et, pour une commande, à la préparer. Seule la famille y a accès ; rien n'est vendu ni transmis.</p>
	<p class="p-texte">Ces informations sont gardées <?php lejeune_a_completer( 'trois ans après notre dernier échange (durée à confirmer)' ); ?>, puis effacées.</p>
</section>
<section class="p-bloc legal">
	<h3 class="p-sous">Vos droits</h3>
	<p class="p-texte">Vous pouvez consulter, corriger ou faire effacer vos informations, ou vous opposer à leur utilisation, en écrivant à <?php lejeune_courriel( $contact['email'] ); ?>. Si la réponse ne vous convient pas, vous pouvez vous adresser à la CNIL (cnil.fr).</p>
</section>
<section class="p-bloc legal">
	<h3 class="p-sous">Mesure d'audience</h3>
	<p class="p-texte"><?php lejeune_a_completer( 'Selon l\'outil retenu (Matomo ou Google Analytics) : à compléter.' ); ?></p>
</section>
<p class="confirmer">Page à faire relire par un professionnel avant la mise en ligne.</p>
<?php lejeune_pied(); ?>
