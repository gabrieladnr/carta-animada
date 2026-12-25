"""Mede o site e compara com as metas da MATURIDADE.md.

    python testes/medir.py             # mostra as medidas; falha se passar de um limite
    python testes/medir.py --gravar    # também atualiza a tabela da MATURIDADE.md

Cada medida tem uma meta (aonde queremos chegar) e um limite (o teto que faz o teste
falhar). O limite fica um pouco acima do valor de hoje, para o site não piorar sem querer.
"""
import datetime
import gzip
import re
import sys
from playwright.sync_api import sync_playwright
from apoio import RAIZ, SITE, abrir_navegador, servidor, temas

ROTAS = ['/', '/escrever', '/temas']


def numero(n, casas=0):
    return f'{n:,.{casas}f}'.replace(',', '_').replace('.', ',').replace('_', '.')


def medir():
    pagina = (SITE / 'index.html').read_bytes()
    linhas = [
        ('Peso da página, sem compressão', len(pagina) / 1000, 'KB', 1000, 1000, 0),
        ('Peso da página, comprimida (gzip)', len(gzip.compress(pagina, 9)) / 1000, 'KB', 300, 300, 0),
    ]
    with servidor() as base, sync_playwright() as p:
        navegador = abrir_navegador(p)
        contexto = navegador.new_context(viewport={'width': 375, 'height': 667})
        # As fontes de fora ficam de lado: a medida não pode depender da internet do dia.
        contexto.route(re.compile('fonts\\.'), lambda r: r.abort())
        g = contexto.new_page()
        cdp = contexto.new_cdp_session(g)
        cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4})
        tempos, elementos, titulos = [], {}, {}
        for rota in ROTAS:
            for _ in range(3):
                g.goto('about:blank')
                g.goto(base + rota)
                g.wait_for_timeout(900)
                if rota == '/':
                    tempos.append(g.evaluate("performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0") / 1000)
            elementos[rota] = g.evaluate("document.querySelectorAll('*').length")
            titulos[rota] = g.evaluate("[...document.querySelectorAll('h1')].filter(h => h.checkVisibility()).length")
            linhas.append((f'Elementos em `{rota}`', elementos[rota], '', {'/temas': 20000}.get(rota, 5000), {'/temas': 21000}.get(rota, 16000), 0))
        linhas.insert(2, ('Primeira pintura, processador 4× mais lento, sem contar as fontes', sorted(tempos)[1], 's', 1.8, 1.8, 1))
        linhas.append(('Telas sem título principal (`<h1>`) único', sum(n != 1 for n in titulos.values()), '', 0, 0, 0))
        g.goto(base + '/escrever')
        g.wait_for_timeout(500)
        quantos = len(temas(g))
        navegador.close()
    return linhas, quantos


def main():
    linhas, quantos = medir()
    passou = []
    tabela = ['| Medida | Valor | Meta |', '| --- | --- | --- |']
    for nome, valor, unidade, meta, limite, casas in linhas:
        certo = valor <= meta
        passou += [] if valor <= limite else [nome]
        u = f' {unidade}' if unidade else ''
        tabela.append(f'| {nome} | {numero(valor, casas)}{u} | até {numero(meta, casas if meta % 1 else 0)}{u}{"" if certo else " ⚠️"} |')
    tabela.append(f'| Temas disponíveis | {quantos} | — |')
    print('\n'.join(tabela))
    if '--gravar' in sys.argv:
        arquivo = RAIZ / 'MATURIDADE.md'
        texto = arquivo.read_text(encoding='utf-8')
        hoje = datetime.date.today().strftime('%d/%m/%Y')
        bloco = f'<!-- medidas:inicio -->\nMedidas de {hoje}, feitas por `testes/medir.py`.\n\n' + '\n'.join(tabela) + '\n<!-- medidas:fim -->'
        arquivo.write_text(re.sub(r'<!-- medidas:inicio -->.*?<!-- medidas:fim -->', lambda _: bloco, texto, flags=re.S), encoding='utf-8', newline='\n')
    if passou:
        print('Passou do limite:', '; '.join(passou))
    return bool(passou)


if __name__ == '__main__':
    sys.exit(main())
