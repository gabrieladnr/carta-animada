"""Confere se, depois da prévia da animação, a página de temas volta ao tema tocado.

Testa o botão "Voltar aos temas" e o voltar do navegador, no computador e no celular,
com o catálogo inteiro e com uma categoria filtrada.

    python testes/volta.py
"""
import sys
from playwright.sync_api import sync_playwright
from apoio import abrir_navegador, servidor

ALTURA = "b => Math.round(b.getBoundingClientRect().top)"


def main():
    falhas = []
    with servidor() as base, sync_playwright() as p:
        navegador = abrir_navegador(p)
        for largura, altura in ((1280, 800), (375, 740)):
            for filtro, tema in (('Todos', 'Pampa · noite'), ('Zodíaco', 'Peixes')):
                for jeito in ('botão', 'navegador'):
                    g = navegador.new_page(viewport={'width': largura, 'height': altura})
                    g.goto(base + '/temas')
                    g.locator('#lab-filtro button', has_text=filtro).click()
                    cartao = g.locator('.cartao:visible').filter(has=g.get_by_role('heading', name=tema, exact=True)).first
                    botao = cartao.get_by_role('button', name='Prévia da animação')
                    botao.scroll_into_view_if_needed()
                    antes = botao.evaluate(ALTURA)
                    botao.click()
                    g.wait_for_timeout(1500)
                    if jeito == 'botão':
                        g.get_by_role('button', name='Voltar aos temas').click()
                    else:
                        g.go_back()
                    g.wait_for_timeout(700)
                    depois = botao.evaluate(ALTURA)
                    foco = botao.evaluate('b => b === document.activeElement')
                    ok = abs(depois - antes) <= 2 and foco and g.url.endswith('/temas' if filtro == 'Todos' else '/temas/zodiaco')
                    print('ok   ' if ok else 'FALHA', f'{largura}px, {filtro}, {tema}, pelo {jeito}: altura {antes} -> {depois}, foco {foco}')
                    if not ok:
                        falhas.append((largura, filtro, jeito))
                    g.close()
        navegador.close()
    return 1 if falhas else 0


if __name__ == '__main__':
    sys.exit(main())
