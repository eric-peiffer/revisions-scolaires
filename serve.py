"""Static file server for the LAN, with `Cache-Control: no-cache` so tablets always get the latest files
(the browser revalidates and gets 304 when nothing changed). Usage: python3 serve.py [port]"""
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class NoCacheHandler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript", ".mjs": "text/javascript"}

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


port = int(sys.argv[1]) if len(sys.argv) > 1 else 8642
handler = partial(NoCacheHandler, directory=str(Path(__file__).parent))
ThreadingHTTPServer(("0.0.0.0", port), handler).serve_forever()
