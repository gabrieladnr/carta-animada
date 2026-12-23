"""Confere se as cartas já enviadas continuam abrindo iguais.

O arquivo cartas-de-referencia.json guarda um link de cada tema e como a carta aparece.
Se alguém mudar a ordem das opções, estes links passam a abrir com outro tema, papel ou
animação, e o teste falha antes de a mudança ir para o ar.

    python testes/links.py            # confere
    python testes/links.py --anotar   # acrescenta os temas novos (os antigos nunca mudam)
"""
import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from apoio import abrir_navegador, gerar, preencher, servidor, temas

ARQUIVO = Path(__file__).with_name('cartas-de-referencia.json')
LER = """() => ({
  tema: document.documentElement.dataset.tema,
  estilo: document.getElementById('read').className.split(' ').filter(c => /^[pf]-/.test(c)).sort().join(' '),
  animacao: [...document.querySelectorAll('#scene button')].filter(b => !b.hidden && !['go', 'ler-direto', 'para'].includes(b.id) && !b.closest('.rodape')).map(b => b.id + ':' + (b.getAttribute('aria-label') || '')).join(' '),
  dica: document.getElementById('hint').textContent,
  para: document.getElementById('para').textContent,
  texto: document.getElementById('folha').innerText.replace(/\\s+/g, ' ').trim().replace(/^\\d.*?\\d{4} /, ''),
})"""


def main():
    guardadas = json.loads(ARQUIVO.read_text(encoding='utf-8')) if ARQUIVO.exists() else {}
    diferentes = []
    with servidor() as base, sync_playwright() as p:
        navegador = abrir_navegador(p)
        g = navegador.new_context(viewport={'width': 1000, 'height': 800}, reduced_motion='reduce').new_page()

        def ler(codigo):
            g.goto('about:blank')
            g.goto(f'{base}/carta#{codigo}')
            g.wait_for_timeout(200)
            return g.evaluate(LER)

        for tema, ref in guardadas.items():
            agora = ler(ref['codigo'])
            mudou = {k: (v, agora[k]) for k, v in ref['aparece'].items() if agora[k] != v}
            if mudou:
                diferentes.append(tema)
                print(f'MUDOU {tema}: {mudou}')
        g.goto(base + '/escrever')
        g.wait_for_timeout(400)
        novos = [t for t in temas(g) if t not in guardadas]
        if '--anotar' in sys.argv:
            for tema in novos:
                g.goto('about:blank')
                g.goto(base + '/escrever')
                g.wait_for_timeout(200)
                preencher(g, tema, para='Ana', saudacao='Querida,', texto='Ação e café ❤️', assinatura='Gabi')
                codigo = gerar(g)
                guardadas[tema] = {'codigo': codigo, 'aparece': ler(codigo)}
            ARQUIVO.write_text(json.dumps(guardadas, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
            print(len(novos), 'tema(s) anotado(s)')
        elif novos:
            print('Temas sem carta de referência (rode com --anotar):', ', '.join(novos))
        navegador.close()
    print(f'{len(guardadas)} cartas de referência, {len(diferentes)} diferente(s).')
    return bool(diferentes) or bool(novos and '--anotar' not in sys.argv)


if __name__ == '__main__':
    sys.exit(main())
