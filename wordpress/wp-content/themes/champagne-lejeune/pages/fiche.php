<?php
/** La fiche d'une cuvée. Reçoit `cuvee` et `suivante`. */
defined( 'ABSPATH' ) || exit;
$c        = $args['cuvee'];
$suivante = $args['suivante'];
$dessins  = 'shared/illustrations/';
?>
<nav class="fiche-barre" aria-label="Les cuvées">
	<button class="bouton bouton-trait fiche-retour" type="button" data-go="cuvees"><?php echo LEJEUNE_FLECHE_G; ?>Toutes les cuvées</button>
	<button class="fiche-suivante" type="button" data-go="cuvees/<?php echo esc_attr( $suivante['id'] ); ?>"><span><small>Cuvée suivante</small><?php lejeune_e( $suivante['name'] ); ?></span><?php echo LEJEUNE_FLECHE; ?></button>
</nav>
<article class="fiche" style="--teinte:<?php echo esc_attr( $c['teinte']['lavis'] ); ?>;--fond-teinte:<?php echo esc_attr( $c['teinte']['fond'] ); ?>">
	<div class="fiche-scene">
		<span class="fiche-lavis"></span>
		<img class="fiche-feuille" src="<?php lejeune_url( $dessins . 'feuille-' . $c['dessin'] . '.webp' ); ?>" alt="" loading="lazy" data-direct>
		<img class="fiche-bouteille" src="<?php echo esc_url( $c['bouteille'] ); ?>" alt="Bouteille de <?php echo esc_attr( $c['name'] ); ?>" loading="lazy" data-direct>
		<img class="fiche-grappe" src="<?php lejeune_url( $dessins . 'grappe-' . $c['dessin'] . '.webp' ); ?>" alt="" loading="lazy" data-direct>
		<?php foreach ( $c['tasting'] as $j => [ $sens, $note ] ) : ?>
		<p class="annot annot-<?php echo (int) $j + 1; ?>"><b><?php lejeune_e( $sens ); ?></b><?php lejeune_e( $note ); ?><svg viewBox="0 0 70 40" aria-hidden="true"><path d="M2 6C24 4 44 12 62 30M54 30.5l8 .5-1-8"/></svg></p>
		<?php endforeach; ?>
		<?php if ( ! empty( $c['noteEtiquette'] ) ) : ?><p class="fiche-etiquette"><?php lejeune_e( $c['noteEtiquette'] ); ?></p><?php endif; ?>
	</div>
	<div class="fiche-texte">
		<h2 class="p-titre fiche-nom" tabindex="-1"><span class="aide">Les cuvées : </span><?php lejeune_e( $c['name'] ); ?></h2>
		<p class="fiche-cru"><?php lejeune_e( $c['cru'] ); ?> · <?php lejeune_e( mb_strtolower( $c['mots'] ) ); ?></p>
		<?php if ( ! empty( $c['distinction'] ) ) : ?><p class="fiche-distinction"><span class="fiche-medaille" aria-hidden="true"></span><?php lejeune_e( $c['distinction'] ); ?></p><?php endif; ?>
		<p class="p-texte"><?php lejeune_e( $c['desc'] ); ?></p>
		<dl class="faits"><?php foreach ( $c['facts'] as [ $nom, $valeur ] ) : ?><div><dt><?php lejeune_e( $nom ); ?></dt><span class="points" aria-hidden="true"></span><dd><?php lejeune_e( $valeur ); ?></dd></div><?php endforeach; ?></dl>
		<p class="accords"><b>Accords</b><?php lejeune_e( $c['accords'] ); ?></p>
		<?php if ( ! empty( $c['aConfirmer'] ) ) : ?><p class="a-confirmer"><b>À confirmer par la famille</b><?php lejeune_e( $c['aConfirmer'] ); ?></p><?php endif; ?>
		<div class="fiche-actions">
			<button class="bouton bouton-pinot" type="button" data-go="venir/<?php echo esc_attr( $c['id'] ); ?>">Commander cette cuvée</button>
		</div>
	</div>
</article>
<?php lejeune_pied(); ?>
