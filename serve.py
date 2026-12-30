"""Serve the exported site on localhost, including its clean page URLs."""
from argparse import ArgumentParser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parent


class SiteHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".webp": "image/webp",
        ".woff": "font/woff",
        ".woff2": "font/woff2",
        ".js": "text/javascript",
    }

    def translate_path(self, path):
        target = Path(super().translate_path(path))
        # Map both /about and /about.html to the same document without
        # redirecting or losing filters such as /work?industry=FinTech.
        if target.suffix == ".html" and target.name != "index.html":
            page = target.with_suffix("") / "index.html"
            if page.is_file():
                target = page
        elif target.is_dir():
            target /= "index.html"
        return str(target)

    def end_headers(self):
        self.send_header("X-Robots-Tag", "noindex, nofollow")
        super().end_headers()


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8000)
    handler = partial(SiteHandler, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", parser.parse_args().port), handler) as server:
        print(f"Preview at http://127.0.0.1:{server.server_port}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
