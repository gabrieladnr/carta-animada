"""Cartas animadas da P.S. (pasta ps-cartas/), no computador e no celular.

    python testes/ps_cartas.py

Em cada tela, abre as três cartas, toca onde a dica manda e confere se a carta termina escrita,
se nada sai da tela, se o texto não encosta na assinatura e se "Ver de novo" recomeça.
"""
import contextlib
import functools
import http.server
import sys
import threading

from playwright.sync_api import sync_playwright

from apoio import RAIZ, abrir_navegador, esperar

TELAS = {
    'computador': dict(viewport={'width': 1440, 'height': 860}),
    'celular': dict(viewport={'width': 390, 'height': 664}, device_scale_factor=2, is_mobile=True, has_touch=True),
    'celular pequeno': dict(viewport={'width': 360, 'height': 640}, is_mobile=True, has_touch=True),
}
DICAS = {'caramelo': ['Toque no lacre'], 'xicara': ['Toque no carimbo'], 'boletos': ['Toque na xícara', 'Toque no lacre']}
MEDIR = """() => {
  const q = s => document.querySelector(s).getBoundingClientRect(), c = q('#carta');
  const marca = [...document.querySelectorAll('#palco img')].pop().getBoundingClientRect();
  // caixa de cada linha escrita (não do parágrafo, que ocupa a largura toda da folha)
  const linhas = [...document.querySelectorAll('#carta p')].flatMap(p => { const r = document.createRange(); r.selectNodeContents(p); return [...r.getClientRects()]; });
  const encosta = linhas.some(l => l.right > marca.left && l.left < marca.right && l.bottom > marca.top && l.top < marca.bottom);
  return {esq: c.left, dir: c.right, topo: c.top, base: marca.bottom, larg: innerWidth, alt: innerHeight,
    encosta, linhas: linhas.length, menu: q('nav').bottom, faltam: [...document.images].filter(i => !i.naturalWidth).map(i => i.src)};
}"""
problemas = []


def exigir(certo, texto):
    if not certo:
        problemas.append(texto)


@contextlib.contextmanager
def servidor():
    class Pagina(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Pagina, directory=str(RAIZ / 'ps-cartas')))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        yield f'http://127.0.0.1:{srv.server_address[1]}'
    finally:
        srv.shutdown()


def conferir(navegador, base, tela, opcoes, cena, calmo=False):
    onde = f'{tela}, {cena}' + (', sem movimento' if calmo else '')
    contexto = navegador.new_context(**opcoes, reduced_motion='reduce' if calmo else 'no-preference')
    g = contexto.new_page()
    g.on('pageerror', lambda e: problemas.append(f'{onde}: erro na página: {e}'))
    g.on('response', lambda r: r.status >= 400 and 'favicon' not in r.url and problemas.append(f'{onde}: não carregou {r.url}'))
    try:
        g.goto(f'{base}/#{cena}')
        for dica in DICAS[cena]:
            g.locator('#toque').wait_for(state='visible', timeout=60000)
            exigir(g.locator('#dica').inner_text() == dica, f'{onde}: a dica deveria ser "{dica}"')
            g.locator('#toque').click()
        esperar(g, "(document.querySelector('#carta p:last-child')||{style:{}}).style.opacity === '1'", 60)
        esperar(g, "[...document.querySelectorAll('#palco img')].pop().style.opacity === '1'", 30)
        g.wait_for_timeout(1000)
        m = g.evaluate(MEDIR)
        largura, altura = opcoes['viewport']['width'], opcoes['viewport']['height']
        exigir((m['larg'], m['alt']) == (largura, altura), f"{onde}: a tela esticou para {m['larg']}x{m['alt']}")
        exigir(m['esq'] >= 0 and m['dir'] <= largura, f'{onde}: a carta sai pelos lados')
        exigir(m['topo'] >= m['menu'] and m['base'] <= altura, f'{onde}: a carta sai por cima ou por baixo')
        exigir(m['linhas'] >= 4 and not m['encosta'], f'{onde}: o texto encosta na assinatura')
        exigir(not m['faltam'], f"{onde}: imagens que não abriram: {m['faltam']}")
        g.locator('#denovo').click()
        esperar(g, "document.querySelector('#carta p').style.visibility === 'hidden'", 10)
    except Exception as e:
        problemas.append(f'{onde}: {str(e).splitlines()[0]}')
    finally:
        contexto.close()


def main():
    with servidor() as base, sync_playwright() as p:
        navegador = abrir_navegador(p)
        for tela, opcoes in TELAS.items():
            for cena in DICAS:
                conferir(navegador, base, tela, opcoes, cena)
        for cena in DICAS:
            conferir(navegador, base, 'computador', TELAS['computador'], cena, calmo=True)
        navegador.close()
    print('\n'.join(problemas) if problemas else 'As três cartas abrem inteiras nas três telas.')
    sys.exit(bool(problemas))


if __name__ == '__main__':
    main()
