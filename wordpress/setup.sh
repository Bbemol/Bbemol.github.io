#!/usr/bin/env sh
# Copie le site dans le thème, démarre WordPress, l'installe au premier lancement et active le thème.
# Peut être relancé sans risque : l'installation n'est faite qu'une fois.
set -e
cd "$(dirname "$0")"

python3 ../outils/theme-wordpress.py
docker compose up -d

docker compose run --rm -T cli sh <<'SCRIPT'
set -e
# Attend que WordPress ait copié ses fichiers dans le volume.
until wp core version >/dev/null 2>&1 && [ -f wp-config.php ]; do sleep 1; done

if ! wp core is-installed 2>/dev/null; then
  wp core install --url=http://localhost:8082 --title="Champagne Lejeune" \
    --admin_user=admin --admin_password=admin --admin_email=admin@example.com --skip-email
  wp language core install fr_FR --activate
  wp option update blogdescription "Champagne Lejeune Père & Fils, propriétaires-récoltants à Villers-Marmery depuis 1684."
  wp option update timezone_string Europe/Paris
  # Commentaires fermés : inutiles ici, et ils déposent des cookies.
  wp option update default_comment_status closed
  wp option update default_ping_status closed
  wp rewrite structure '/%postname%/'
fi
wp theme is-active champagne-lejeune || wp theme activate champagne-lejeune
wp plugin is-active advanced-custom-fields || wp plugin install advanced-custom-fields --activate
# Première fois : reprend les cuvées et les actualités du site statique (ne modifie jamais un contenu existant).
wp eval-file wp-content/themes/champagne-lejeune/donnees/importer.php
SCRIPT

echo "Site : http://localhost:8082  ·  Admin : http://localhost:8082/wp-admin (admin / admin)"
