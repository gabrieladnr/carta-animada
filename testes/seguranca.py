"""Testes de segurança no navegador, com os mesmos cabeçalhos que a Cloudflare manda.

1. Uma carta com código malicioso escrito nos campos aparece como texto e não roda nada,
   nem no site nem no arquivo .html baixado.
2. Links estragados ou inventados não quebram a página nem executam nada.
3. O texto da carta não sai do aparelho: nenhum pedido pela internet o carrega.
4. O site só fala com ele mesmo e com o Google Fonts.
5. Nada fica guardado no navegador sem a pessoa marcar "Guardar rascunho".
6. A política de segurança (CSP) não bloqueia nada que o site usa.

    python testes/seguranca.py
"""
import sys
import tempfile
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
from apoio import abrir_navegador, gerar, ler_cabecalhos, preencher, servidor

PERMITIDOS = {'fonts.googleapis.com', 'fonts.gstatic.com'}
SEGREDO = 'palavrasecretadacarta'
ATAQUE = '<img src=x onerror="window.__invadiu=1"><script>window.__invadiu=1</script>"\'><svg onload="window.__invadiu=1">'
RUINS = ['', '6', '6AUr4', 'AAAA', '6' + 'A' * 5000, '%00%ff', '<script>window.__invadiu=1</script>', '../../etc', '9ZZZZZZZZZZ', '6M7ADD_V3gxUm394deeBSK', '💌', "javascript:alert(1)"]
falhas = []


def conferir(certo, nome):
    print(('ok    ' if certo else 'FALHA ') + nome)
    if not certo:
        falhas.append(nome)


def main():
    cab = ler_cabecalhos()
    conferir("frame-ancestors 'none'" in cab.get('Content-Security-Policy', ''), 'nenhum outro site pode mostrar o Carta animada dentro de uma moldura')
    with servidor() as base, sync_playwright() as p:
        navegador = abrir_navegador(p)
        contexto = navegador.new_context(viewport={'width': 1100, 'height': 800}, accept_downloads=True)
        contexto.add_init_script("""window.__bloqueios = [];
          document.addEventListener('securitypolicyviolation', e => window.__bloqueios.push(e.violatedDirective + ' ' + e.blockedURI));
          window.print = () => { window.__imprimiu = true; };""")
        g = contexto.new_page()
        pedidos, erros, bloqueios = [], [], []
        contexto.on('request', lambda r: pedidos.append((r.url, r.post_data or '')))
        g.on('pageerror', lambda e: erros.append(str(e)))
        g.on('dialog', lambda d: (erros.append('caixa de aviso: ' + d.message), d.dismiss()))

        def anotar():
            bloqueios.extend(g.evaluate('window.__bloqueios || []'))

        # percorre todas as telas
        for rota in ('/', '/temas', '/termos', '/privacidade', '/nao-existe', '/escrever'):
            g.goto(base + rota)
            g.wait_for_timeout(400)
            anotar()
        resposta = g.goto(base + '/escrever')
        conferir(resposta.headers.get('x-content-type-options') == 'nosniff' and resposta.headers.get('x-frame-options') == 'DENY', 'os cabeçalhos de segurança chegam junto com a página')

        # 1. carta maliciosa
        preencher(g, 'leao', para=ATAQUE[:110], saudacao=ATAQUE[:200], texto=SEGREDO + ' ' + ATAQUE, assinatura=ATAQUE[:60], local=ATAQUE[:60])
        g.wait_for_timeout(300)
        conferir(not g.evaluate('window.__invadiu'), 'código escrito nos campos não roda no editor')
        conferir(g.evaluate('localStorage.length + sessionStorage.length') == 0, 'nada fica guardado sem marcar "Guardar rascunho"')
        codigo = gerar(g)
        with g.expect_download() as espera:
            g.click('#baixar')
        arquivo = Path(tempfile.mkdtemp()) / 'carta.html'
        espera.value.save_as(arquivo)
        anotar()
        g.goto('about:blank')
        g.goto(f'{base}/carta#{codigo}')
        g.wait_for_timeout(400)
        g.evaluate("document.getElementById('ler-direto').click()")
        g.wait_for_timeout(500)
        visto = g.evaluate("""() => ({invadiu: !!window.__invadiu, texto: document.getElementById('folha').innerText,
          intrusos: document.querySelectorAll('#folha img, #folha script, #folha svg[onload], #para img, #para script').length})""")
        conferir(not visto['invadiu'] and not visto['intrusos'], 'código na carta recebida não roda')
        conferir('<img src=x' in visto['texto'], 'o código aparece como texto comum na carta')
        anotar()
        g.goto(arquivo.as_uri())
        g.wait_for_timeout(600)
        conferir(not g.evaluate('window.__invadiu'), 'código na carta baixada (.html) não roda')
        bloqueios.extend('no arquivo baixado: ' + b for b in g.evaluate('window.__bloqueios || []'))

        # 2. links estragados
        antes = len(erros)
        for ruim in RUINS:
            g.goto('about:blank')
            g.goto(f'{base}/carta#{ruim}')
            g.wait_for_timeout(250)
            if g.evaluate('window.__invadiu') or not g.evaluate('document.body.innerText.trim().length'):
                falhas.append('link estragado: ' + ruim[:30])
        conferir(len(erros) == antes and not any(f.startswith('link') for f in falhas), f'{len(RUINS)} links estragados não quebram a página')
        anotar()

        # 3 e 4. pedidos pela internet
        fora = {urlparse(u).hostname for u, _ in pedidos if urlparse(u).scheme in ('http', 'https')} - {'127.0.0.1'}
        conferir(fora <= PERMITIDOS, 'só fala com o Google Fonts, além do próprio site' + (f' (achei: {fora - PERMITIDOS})' if fora - PERMITIDOS else ''))
        # o que vem depois do # fica no navegador: não faz parte do pedido
        vazou = [u for u, corpo in pedidos if urlparse(u).scheme.startswith('http') and (SEGREDO in u.split('#')[0] or SEGREDO in corpo or codigo in u.split('#')[0] or codigo in corpo)]
        conferir(not vazou, 'o texto da carta não sai do aparelho')
        # 6. bloqueios
        conferir(not bloqueios, 'a política de segurança não bloqueia nada do site' + (f' ({sorted(set(bloqueios))[:4]})' if bloqueios else ''))
        conferir(not erros, 'nenhum erro na página' + (f' ({erros[:3]})' if erros else ''))
        navegador.close()
    print('\nTUDO CERTO' if not falhas else f'\n{len(falhas)} FALHA(S)')
    return bool(falhas)


if __name__ == '__main__':
    sys.exit(main())
