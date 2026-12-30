# Champagne Lejeune : travail en local
#   make              lance le serveur et ouvre le site dans le navigateur (Ctrl+C pour arrêter)
#   make PORT=8011    même chose sur un autre port
#   make serveur      lance le serveur sans ouvrir le navigateur
#   make wp           copie le site dans le thème et démarre WordPress (http://localhost:8082)
#   make theme        recopie seulement le site dans le thème ; make wp-stop arrête WordPress

PORT ?= 8001

.DEFAULT_GOAL := dev
.PHONY: dev serveur wp theme wp-stop aide

dev: ## Lancer le serveur et ouvrir le navigateur (par défaut)
	@(sleep 1; python3 -m webbrowser "http://localhost:$(PORT)/" >/dev/null) & \
	exec python3 serveur.py $(PORT)

serveur: ## Lancer le serveur seul
	@exec python3 serveur.py $(PORT)

wp: ## Démarrer WordPress avec le thème à jour
	@./wordpress/setup.sh

theme: ## Recopier le site dans le thème WordPress
	@python3 outils/theme-wordpress.py

wp-stop: ## Arrêter WordPress (la base est gardée)
	@cd wordpress && docker compose stop

aide: ## Afficher les commandes
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | sed -E 's/^([a-z-]+):.*## /  make \1 : /'
