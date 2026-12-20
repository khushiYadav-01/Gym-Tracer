"""Local preview server for Gym Tracker.

Same as `python -m http.server`, but tells the browser not to cache files,
so edits to the code always show up on a normal refresh.

Usage: python serve.py [port]
"""
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 5180
    handler = partial(NoCacheHandler, directory=str(Path(__file__).parent))
    print(f"Gym Tracker running at http://localhost:{port}")
    ThreadingHTTPServer(("localhost", port), handler).serve_forever()
