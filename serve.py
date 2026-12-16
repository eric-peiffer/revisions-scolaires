"""Static file server for the LAN, with `Cache-Control: no-cache` so tablets always get the latest files
(the browser revalidates and gets 304 when nothing changed). Usage: python3 serve.py [port]"""
import re
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from pathlib import Path


class NoCacheHandler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript", ".mjs": "text/javascript"}

    def send_head(self):
        # Match the published site's byte-range support for Safari's MP3 requests.
        path = Path(self.translate_path(self.path))
        match = re.fullmatch(r"bytes=(\d*)-(\d*)", self.headers.get("Range", ""), re.I)
        if path.suffix != ".mp3" or not path.is_file() or not match or not any(match.groups()):
            return super().send_head()

        data = path.read_bytes()
        first, last = match.groups()
        start = int(first) if first else max(0, len(data) - int(last))
        end = min(int(last), len(data) - 1) if first and last else len(data) - 1
        if start > end:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{len(data)}")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return None

        self.send_response(206)
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Range", f"bytes {start}-{end}/{len(data)}")
        self.send_header("Content-Length", str(end - start + 1))
        self.send_header("Content-Type", "audio/mpeg")
        self.end_headers()
        return BytesIO(data[start:end + 1])

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8642
    handler = partial(NoCacheHandler, directory=str(Path(__file__).parent))
    ThreadingHTTPServer(("0.0.0.0", port), handler).serve_forever()
