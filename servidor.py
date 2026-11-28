#!/usr/bin/env python3
"""Servidor local para desarrollo, igual que `python3 -m http.server` pero:

- sin caché: el navegador no mezcla versiones viejas y nuevas de los módulos JS mientras editas;
- con una cola de conexiones más grande: `http.server` acepta solo 5 conexiones en espera y,
  como la página pide ~25 módulos en paralelo, a veces alguna se descarta y la carga se demora
  varios segundos. Los hostings (Netlify, Cloudflare, GitHub Pages) no tienen este problema.
Uso:  python3 servidor.py            (puerto 8000)
      python3 servidor.py 8080       (otro puerto)
"""
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class Servidor(ThreadingHTTPServer):
    request_queue_size = 128
    daemon_threads = True


class SinCache(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.webp': 'image/webp'}

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


if __name__ == '__main__':
    puerto = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    raiz = Path(__file__).resolve().parent
    servidor = Servidor(('127.0.0.1', puerto), partial(SinCache, directory=str(raiz)))
    print(f'Sirviendo {raiz} en http://localhost:{puerto}  (Ctrl+C para detener)')
    servidor.serve_forever()
