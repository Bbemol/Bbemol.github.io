"""Serveur local des concepts, sans cache navigateur.

`python3 -m http.server` n'envoie pas d'en-tête de cache : le navigateur peut alors resservir une ancienne
version d'une page (ex. l'ancienne coquille de comparaison à la place de la redirection vers le concept 2).
Ici, chaque fichier est redemandé à chaque chargement.

Lancer depuis n'importe où :  python3 concepts/serveur.py        (port 8001 par défaut)
                              python3 concepts/serveur.py 8011
"""
import functools
import http.server
import pathlib
import sys


class SansCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8001
    dossier = pathlib.Path(__file__).resolve().parent
    gestion = functools.partial(SansCache, directory=str(dossier))
    print(f'Concepts servis sur http://localhost:{port}/ (sans cache)')
    http.server.ThreadingHTTPServer(('', port), gestion).serve_forever()
