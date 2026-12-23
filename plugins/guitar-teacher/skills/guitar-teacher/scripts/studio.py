#!/usr/bin/env python3
"""Open the lesson page in your browser from this computer. Stop it with Ctrl+C.

Serving it from localhost lets the browser offer the microphone to the tuner.
Only this computer can reach it."""
import argparse, functools, http.server, pathlib, webbrowser

ASSETS = pathlib.Path(__file__).resolve().parent.parent / "assets"


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--port", type=int, default=8765, help="same port keeps the same saved progress")
    p.add_argument("--no-browser", action="store_true")
    a = p.parse_args()
    try:
        srv = http.server.ThreadingHTTPServer(("127.0.0.1", a.port), functools.partial(Handler, directory=str(ASSETS)))
    except OSError:
        raise SystemExit(f"Port {a.port} is busy. The lesson page may already be open at http://localhost:{a.port}/guitar-studio.html")
    url = f"http://localhost:{srv.server_port}/guitar-studio.html"
    print("Guitar Teacher page:", url, flush=True)
    if not a.no_browser:
        webbrowser.open(url)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
