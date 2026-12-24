"""Teste automático de acessibilidade, com o axe-core.

Confere as regras da WCAG 2.2 (níveis A e AA) em todas as telas, na página 404 e na
abertura e na carta de cada tema. Falha com problema crítico, sério ou moderado.

    npm install --no-save axe-core@4                              # uma vez
    pip install playwright && playwright install chromium         # uma vez
    python testes/acessibilidade.py            # tudo (uns 3 minutos)
    python testes/acessibilidade.py --rapido   # só as telas, sem passar por cada tema

O axe pega boa parte dos problemas, não todos: usar o site pelo teclado e com um
leitor de tela continua necessário.
"""
import os
import sys
from playwright.sync_api import sync_playwright
from apoio import RAIZ, abrir_navegador, esperar, preencher, servidor, temas

AXE = os.environ.get('AXE') or RAIZ / 'node_modules' / 'axe-core' / 'axe.min.js'
REGRAS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
GRAVES = {'critical', 'serious', 'moderate'}
# Conferido à mão: o "z z z" das gatinhas é enfeite, escondido dos leitores de tela; o botão
# já se chama "Acordar as gatinhas". O axe não percebe e pede as letras no nome.
ACEITOS = {('label-content-name-mismatch', '#cochilo')}
CARTA = dict(para='Ana', saudacao='Querida,', texto='Oi! Tudo bem por aí?\n\nSaudade.', assinatura='Gabi', local='Belo Horizonte')


def rodar():
    achados, situacoes = {}, 0
    with servidor() as base, sync_playwright() as p:
        navegador = abrir_navegador(p)
        for largura in (1280, 375):
            contexto = navegador.new_context(viewport={'width': largura, 'height': 800}, bypass_csp=True, reduced_motion='reduce')
            g = contexto.new_page()

            def conferir(nome):
                nonlocal situacoes
                situacoes += 1
                if not g.evaluate("!!window.axe"):
                    g.add_script_tag(path=str(AXE))
                g.wait_for_timeout(120)
                r = g.evaluate("regras => axe.run(document, {runOnly: {type: 'tag', values: regras}, resultTypes: ['violations']})", REGRAS)
                for v in r['violations']:
                    for n in v['nodes']:
                        if (v['id'], n['target'][0]) in ACEITOS:
                            continue
                        chave = (v['impact'], v['id'], v['help'])
                        achados.setdefault(chave, []).append((f'{nome} ({largura}px)', n['target'][0], (n.get('failureSummary') or '').replace('\n', ' ')[:230]))

            for rota in ('/', '/escrever', '/temas', '/termos', '/privacidade', '/nao-existe'):
                g.goto(base + rota)
                g.wait_for_timeout(500)
                conferir(rota)
            g.goto(base + '/temas')
            g.click('#percurso-comecar')
            conferir('percurso, animação')
            esperar(g, "document.getElementById('read').classList.contains('bg')")
            g.wait_for_timeout(700)
            conferir('percurso, carta')
            g.goto(base + '/escrever')
            g.wait_for_timeout(400)
            g.evaluate("document.querySelectorAll('.abre-lista').forEach(b => b.click())")
            conferir('/escrever com as listas abertas')
            preencher(g, 'basico', **CARTA)
            g.evaluate("document.getElementById('gerar').click()")
            esperar(g, "!document.getElementById('pronto').hidden")
            conferir('carta pronta')
            if largura == 1280 and '--rapido' not in sys.argv:
                g.goto(base + '/escrever')
                g.wait_for_timeout(400)
                for tema in temas(g):
                    preencher(g, tema, **CARTA)
                    g.evaluate("document.getElementById('ver').click()")
                    conferir(f'abertura {tema}')
                    g.evaluate("document.getElementById('ler-direto').click()")
                    esperar(g, "document.getElementById('read').classList.contains('direta')")
                    g.wait_for_timeout(700)
                    conferir(f'carta {tema}')
                    g.evaluate("[...document.querySelectorAll('.back-ed')].find(b => b.textContent.includes('edição')).click()")
            contexto.close()
        navegador.close()
    return achados, situacoes


if __name__ == '__main__':
    achados, situacoes = rodar()
    graves = 0
    for (impacto, regra, ajuda), onde in sorted(achados.items()):
        graves += impacto in GRAVES
        print(f'\n[{impacto}] {regra}: {ajuda} — {len(onde)} vez(es)')
        for situacao, alvo, resumo in (onde if "--completo" in sys.argv else onde[:6]):
            print(f'   {situacao}: {alvo}\n      {resumo}')
    print(f'\n{situacoes} situações, {len(achados)} tipo(s) de problema, {graves} grave(s).')
    sys.exit(bool(graves))
