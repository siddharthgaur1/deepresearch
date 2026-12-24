import http.server
import threading

import pytest

from backend.services.report_service import render_pdf


@pytest.fixture
def server():
    """A local server that records every path requested from it."""
    paths = []

    class Handler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            paths.append(self.path)
            self.send_response(200)
            self.end_headers()

        def log_message(self, *args):
            pass

    httpd = http.server.HTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    yield f"http://127.0.0.1:{httpd.server_port}", paths
    httpd.shutdown()
    httpd.server_close()


@pytest.mark.asyncio
async def test_a_report_with_remote_resources_renders_without_fetching_them(server):
    url, paths = server
    pdf = await render_pdf(
        f"# Findings\n\n![chart]({url}/image.png)\n\n"
        f'<link rel="stylesheet" href="{url}/style.css">\n\n'
        f"<style>@import url({url}/import.css); body {{ background: url({url}/bg.png) }}</style>\n\n"
        "- a point\n"
    )
    assert pdf.startswith(b"%PDF")
    assert paths == []


def test_the_server_would_have_seen_an_unblocked_fetch(server):
    from weasyprint import HTML

    url, paths = server
    HTML(string=f'<img src="{url}/image.png">').write_pdf()
    assert paths == ["/image.png"]
