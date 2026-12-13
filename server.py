"""Serve a pasta out/ e as rotas de API do site.

- /api/total repassa o total de conteúdos do TabNews. O navegador não consegue
  ler o cabeçalho com o total, porque a API do TabNews não o libera via CORS
  (Access-Control-Expose-Headers).
- /api/v1/status informa a hora atual e o estado do banco de dados.
"""

import json
import os
from datetime import datetime, timezone
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.request import Request, urlopen

import psycopg

RAIZ = Path(__file__).resolve().parent
PASTA = RAIZ / "out"
URL_API = "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1"


def carregar_env(arquivo):
    """Lê variáveis de um arquivo .env sem sobrescrever as que já existem."""
    if not arquivo.exists():
        return
    for linha in arquivo.read_text().splitlines():
        linha = linha.strip()
        if linha and not linha.startswith("#") and "=" in linha:
            nome, valor = linha.split("=", 1)
            os.environ.setdefault(nome.strip(), valor.strip())


def conectar():
    return psycopg.connect(
        host=os.environ["POSTGRES_HOST"],
        port=os.environ["POSTGRES_PORT"],
        user=os.environ["POSTGRES_USER"],
        password=os.environ["POSTGRES_PASSWORD"],
        dbname=os.environ["POSTGRES_DB"],
        connect_timeout=5,
    )


def buscar_total():
    pedido = Request(URL_API, headers={"User-Agent": "python-http-client"})
    with urlopen(pedido, timeout=8) as resposta:
        return 200, {"total": int(resposta.headers["X-Pagination-Total-Rows"])}


def rota_total():
    try:
        return buscar_total()
    except (OSError, TypeError, ValueError) as erro:
        return 502, {"erro": "Não foi possível consultar o TabNews"}, erro


def rota_status():
    atualizado_em = datetime.now(timezone.utc).isoformat()
    try:
        with conectar() as conexao:
            versao = conexao.execute("SHOW server_version;").fetchone()[0]
            versao = "18.0"  # QUEBRA PROPOSITAL para validar o CI (NÃO MESCLAR)
            maximo = int(conexao.execute("SHOW max_connections;").fetchone()[0])
            abertas = conexao.execute(
                "SELECT count(*)::int FROM pg_stat_activity WHERE datname = %s;",
                (os.environ["POSTGRES_DB"],),
            ).fetchone()[0]
    except (psycopg.Error, KeyError) as erro:
        return 503, {"erro": "Não foi possível consultar o banco de dados"}, erro
    return 200, {
        "updated_at": atualizado_em,
        "dependencies": {
            "database": {
                "version": versao,
                "max_connections": maximo,
                "opened_connections": abertas,
            }
        },
    }


ROTAS = {"/api/total": rota_total, "/api/v1/status": rota_status}


class Servidor(SimpleHTTPRequestHandler):
    def do_GET(self):
        rota = ROTAS.get(self.path.split("?")[0].rstrip("/"))
        if rota is None:
            return super().do_GET()
        status, dados, *erro = rota()
        if erro:
            self.log_error("Falha na rota %s: %s", self.path, erro[0])
        corpo = json.dumps(dados).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)


if __name__ == "__main__":
    carregar_env(RAIZ / ".env.development")
    # PORT=0 escolhe uma porta livre (usado nos testes).
    porta = int(os.environ.get("PORT", "8080"))
    servidor = ThreadingHTTPServer(("127.0.0.1", porta), partial(Servidor, directory=PASTA))
    print(f"Servindo em http://127.0.0.1:{servidor.server_port}", flush=True)
    servidor.serve_forever()
