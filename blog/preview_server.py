"""Local Markdown preview with automatic browser refresh.

Run from the repository root: python3 blog/preview_server.py
Only this blog's rendered article, stylesheet, and image assets are served.
"""

from __future__ import annotations

import argparse
import hashlib
import html
import json
import mimetypes
import shutil
import subprocess
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent
ARTICLE = ROOT / "2026-12-04-ResFinance.md"
STYLESHEET = ROOT / "preview.css"
ASSETS = ROOT / "assets"


def version() -> str:
    digest = hashlib.sha256()
    for source in (ARTICLE, STYLESHEET):
        digest.update(source.read_bytes())
    for asset in sorted(ASSETS.rglob("*")):
        if asset.is_file() and not asset.name.startswith("."):
            stat = asset.stat()
            digest.update(f"{asset.relative_to(ROOT)}:{stat.st_mtime_ns}:{stat.st_size}".encode())
    return digest.hexdigest()


def render(current_version: str) -> bytes:
    completed = subprocess.run(
        [
            "pandoc",
            str(ARTICLE),
            "--standalone",
            "--metadata",
            "lang=en",
            "--metadata",
            "pagetitle=ResFinance — Live Blog Preview",
        ],
        cwd=ROOT,
        capture_output=True,
        text=True,
        timeout=30,
        check=False,
    )
    if completed.returncode:
        raise RuntimeError(completed.stderr.strip() or "Pandoc could not render the article")
    document = completed.stdout.replace(
        "</head>", '<link rel="stylesheet" href="/preview.css">\n</head>'
    )
    banner = (
        '<aside id="live-preview"><span class="live-dot"></span>'
        "<strong>ResFinance · Live draft</strong>"
        "<span>Save the Markdown or images to refresh this page automatically.</span>"
        '<small id="preview-connection">Connected</small></aside>'
    )
    document = document.replace("<body>", "<body>" + banner)
    script = """
<script>
(() => {
  const version = VERSION;
  const key = 'resfinance-blog-preview-scroll';
  const saved = sessionStorage.getItem(key);
  if (saved !== null) {
    sessionStorage.removeItem(key);
    addEventListener('load', () => scrollTo(0, Number(saved)), { once: true });
  }
  let checking = false;
  setInterval(async () => {
    if (checking) return;
    checking = true;
    try {
      const response = await fetch('/__preview/version', { cache: 'no-store' });
      if (!response.ok) throw new Error('Preview unavailable');
      const next = await response.json();
      document.getElementById('preview-connection').textContent = 'Connected';
      if (next.version !== version) {
        sessionStorage.setItem(key, String(scrollY));
        location.reload();
      }
    } catch {
      document.getElementById('preview-connection').textContent = 'Reconnecting…';
    } finally {
      checking = false;
    }
  }, 1000);
})();
</script>
""".replace("VERSION", json.dumps(current_version))
    return document.replace("</body>", script + "</body>").encode()


class PreviewHandler(BaseHTTPRequestHandler):
    def do_GET(self) -> None:
        self._serve(head=False)

    def do_HEAD(self) -> None:
        self._serve(head=True)

    def _serve(self, *, head: bool) -> None:
        route = unquote(urlsplit(self.path).path)
        try:
            if route == "/__preview/version":
                content = json.dumps({"version": version()}).encode()
                content_type = "application/json; charset=utf-8"
            elif route in {"/", "/index.html"}:
                content = render(version())
                content_type = "text/html; charset=utf-8"
            elif route == "/preview.css":
                content = STYLESHEET.read_bytes()
                content_type = "text/css; charset=utf-8"
            elif route.startswith("/assets/"):
                target = (ROOT / route.lstrip("/")).resolve()
                target.relative_to(ASSETS.resolve())
                if not target.is_file() or target.name.startswith("."):
                    self.send_error(404)
                    return
                content = target.read_bytes()
                content_type = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
            else:
                self.send_error(404)
                return
        except (FileNotFoundError, ValueError):
            self.send_error(404)
            return
        except (OSError, RuntimeError, subprocess.TimeoutExpired) as exc:
            content = (
                '<!doctype html><meta charset="utf-8"><h1>Preview could not render</h1>'
                f"<pre>{html.escape(str(exc))}</pre><p>Fix the draft and reload.</p>"
            ).encode()
            self._respond(500, content, "text/html; charset=utf-8", head=head)
            return
        self._respond(200, content, content_type, head=head)

    def _respond(self, status: int, content: bytes, content_type: str, *, head: bool) -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(content)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        if not head:
            self.wfile.write(content)

    def log_message(self, format: str, *args: object) -> None:
        if not self.path.startswith("/__preview/"):
            super().log_message(format, *args)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=5174)
    args = parser.parse_args()
    if shutil.which("pandoc") is None:
        parser.error("Pandoc is required to render the Markdown article.")
    with ThreadingHTTPServer(("127.0.0.1", args.port), PreviewHandler) as server:
        print(f"Live blog preview: http://127.0.0.1:{args.port}", flush=True)
        print(
            f"Watching {ARTICLE.name}, preview.css, and assets/. Press Ctrl+C to stop.", flush=True
        )
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
