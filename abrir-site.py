# Serve esta pasta num servidor local e abre o navegador.
# Para parar, feche esta janela (ou aperte Ctrl+C).
import functools
import http.server
import os
import sys
import threading
import webbrowser

ROOT = os.path.dirname(os.path.abspath(__file__))


class Handler(http.server.SimpleHTTPRequestHandler):
    # Tipos que o Python antigo não conhece: sem eles o navegador recusa
    # módulos .mjs e compila .wasm mais devagar.
    extensions_map = dict(
        http.server.SimpleHTTPRequestHandler.extensions_map,
        **{
            '.js': 'text/javascript',
            '.mjs': 'text/javascript',
            '.wasm': 'application/wasm',
            '.json': 'application/json',
            '.svg': 'image/svg+xml',
            '.webp': 'image/webp',
            '.avif': 'image/avif',
            '.woff2': 'font/woff2',
            '.glb': 'model/gltf-binary',
            '.gltf': 'model/gltf+json',
        }
    )

    def log_message(self, *args):
        pass


class Server(http.server.ThreadingHTTPServer):
    # Sem isto o Windows deixa dois servidores dividirem a mesma porta, e o
    # navegador cai em qualquer um deles.
    allow_reuse_address = False


handler = functools.partial(Handler, directory=ROOT)
for port in range(8000, 8100):
    try:
        server = Server(('127.0.0.1', port), handler)
        break
    except OSError:
        continue
else:
    sys.exit('Nenhuma porta livre entre 8000 e 8099.')

url = 'http://127.0.0.1:%d/' % port
print('Site aberto em ' + url, flush=True)
print('Para parar, feche esta janela.', flush=True)
threading.Timer(0.5, webbrowser.open, [url]).start()
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
