#!/usr/bin/env python3
"""Local dev server that disables caching so edits always show on reload."""
import http.server
import sys


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8421
    http.server.ThreadingHTTPServer(("", port), NoCacheHandler).serve_forever()
