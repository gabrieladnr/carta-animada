"""Peças que os testes de navegador dividem: servidor local, navegador e gestos comuns."""
import contextlib
import functools
import http.server
import os
import threading
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
SITE = RAIZ / 'site'


def ler_redirecionamentos():
    """Endereços do _redirects que entregam o index.html (ex.: /temas)."""
    linhas = (SITE / '_redirects').read_text(encoding='utf-8').splitlines()
    return {l.split()[0] for l in linhas if l.strip() and not l.startswith('#')}


def ler_cabecalhos():
    """Cabeçalhos do _headers que valem para o site inteiro (/*)."""
    achados = {}
    for linha in (SITE / '_headers').read_text(encoding='utf-8').splitlines():
        if linha.startswith('  ') and ':' in linha:
            nome, valor = linha.strip().split(':', 1)
            achados[nome] = valor.strip()
    return achados


@contextlib.contextmanager
def servidor():
    """Serve a pasta site/ como a Cloudflare: rotas, cabeçalhos e página 404."""
    rotas, cabecalhos = ler_redirecionamentos(), ler_cabecalhos()
    # Localmente não há https: sem tirar esta parte, o navegador tentaria trocar http por https.
    cabecalhos['Content-Security-Policy'] = cabecalhos['Content-Security-Policy'].replace('upgrade-insecure-requests', '').strip('; ')

    class Pagina(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def end_headers(self):
            for nome, valor in cabecalhos.items():
                self.send_header(nome, valor)
            super().end_headers()

        def do_GET(self):
            if self.path.split('?')[0] in rotas:
                self.path = '/index.html'
            super().do_GET()

        def send_error(self, codigo, *args, **kwargs):
            if codigo != 404:
                return super().send_error(codigo, *args, **kwargs)
            corpo = (SITE / '404.html').read_bytes()
            self.send_response(404)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(corpo)))
            self.end_headers()
            self.wfile.write(corpo)

    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Pagina, directory=str(SITE)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        yield f'http://127.0.0.1:{srv.server_address[1]}'
    finally:
        srv.shutdown()


def abrir_navegador(p):
    """Chromium do Playwright; a variável CHROME aponta para outro navegador, se preciso."""
    return p.chromium.launch(executable_path=os.environ.get('CHROME') or None)


def preencher(pagina, tema, **campos):
    """Escolhe o tema e escreve nos campos do editor (para, saudacao, texto, assinatura...)."""
    pagina.evaluate("""([tema, campos]) => {
      for (const n in campos) document.getElementById('f-' + n).value = campos[n];
      const r = document.querySelector(`input[name=tema][value=${tema}]`);
      r.checked = true; r.dispatchEvent(new Event('input', {bubbles: true}));
    }""", [tema, campos])


def gerar(pagina):
    """Aperta "gerar" e devolve o código da carta (o que vem depois do # no link)."""
    pagina.evaluate("document.getElementById('gerar').click()")
    esperar(pagina, "!document.getElementById('pronto').hidden")
    return pagina.input_value('#endereco').split('#')[1]


def esperar(pagina, condicao, segundos=20):
    """Espera uma condição sem usar eval na página, que a CSP proíbe."""
    for _ in range(int(segundos * 10)):
        if pagina.evaluate(condicao):
            return
        pagina.wait_for_timeout(100)
    raise AssertionError('demorou demais: ' + condicao)


def temas(pagina):
    return pagina.evaluate("[...document.querySelectorAll('input[name=tema]')].map(i => i.value)")
