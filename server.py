"""Serve a pasta out/ e repassa o total de conteúdos do TabNews.

O navegador não consegue ler o cabeçalho com o total, porque a API do TabNews
não o libera via CORS (Access-Control-Expose-Headers).
"""

import json
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.request import Request, urlopen

PASTA = Path(__file__).resolve().parent / "out"
URL_API = "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1"


def buscar_total():
    pedido = Request(URL_API, headers={"User-Agent": "python-http-client"})
    with urlopen(pedido, timeout=8) as resposta:
        return int(resposta.headers["X-Pagination-Total-Rows"])


class Servidor(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.split("?")[0] != "/api/total":
            return super().do_GET()
        try:
            status, dados = 200, {"total": buscar_total()}
        except (OSError, TypeError, ValueError) as erro:
            self.log_error("Falha ao consultar o TabNews: %s", erro)
            status, dados = 502, {"erro": "Não foi possível consultar o TabNews"}
        corpo = json.dumps(dados).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)


if __name__ == "__main__":
    # PORT=0 escolhe uma porta livre (usado nos testes).
    porta = int(os.environ.get("PORT", "8080"))
    servidor = ThreadingHTTPServer(("127.0.0.1", porta), partial(Servidor, directory=PASTA))
    print(f"Servindo em http://127.0.0.1:{servidor.server_port}", flush=True)
    servidor.serve_forever()
