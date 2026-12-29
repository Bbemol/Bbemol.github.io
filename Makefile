# Champagne Lejeune : travail en local
#   make              lance le serveur et ouvre le site dans le navigateur (Ctrl+C pour arrêter)
#   make PORT=8011    même chose sur un autre port
#   make serveur      lance le serveur sans ouvrir le navigateur

PORT ?= 8001

.DEFAULT_GOAL := dev
.PHONY: dev serveur aide

dev: ## Lancer le serveur et ouvrir le navigateur (par défaut)
	@(sleep 1; python3 -m webbrowser "http://localhost:$(PORT)/" >/dev/null) & \
	exec python3 serveur.py $(PORT)

serveur: ## Lancer le serveur seul
	@exec python3 serveur.py $(PORT)

aide: ## Afficher les commandes
	@grep -E '^[a-z]+:.*## ' $(MAKEFILE_LIST) | sed -E 's/^([a-z]+):.*## /  make \1 : /'
