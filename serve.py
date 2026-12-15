import http.server, socketserver, os, sys, webbrowser
os.chdir(os.path.dirname(os.path.abspath(__file__)))
PORT = 8000
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript", ".webp": "image/webp", ".css": "text/css", ".html": "text/html"}
    def do_GET(self):
        if self.path.split("?")[0] in ("/", "/christmas-cards"):
            self.path = "/christmas-cards.html"
        super().do_GET()
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("127.0.0.1", PORT), H) as httpd:
    url = f"http://localhost:{PORT}/christmas-cards"
    print("Open", url, "- press Ctrl+C to stop")
    if "--no-browser" not in sys.argv:
        webbrowser.open(url)
    httpd.serve_forever()
