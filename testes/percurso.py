"""Confere o percurso pelos temas: a sequência com a animação e o modelo da carta de cada um.

Pausar, continuar, anterior, próxima, repetir, ir para a carta e fechar, no computador e no
celular; a pausa de verdade em todos os temas; e se a cena e a carta cabem acima da barra.

    python testes/percurso.py
"""
import sys
from playwright.sync_api import sync_playwright
from apoio import abrir_navegador, esperar, preencher, servidor

TELAS = {'computador': (1280, 800), 'celular': (375, 667)}
OUTRAS = {'celular pequeno': (320, 568), 'celular deitado': (667, 375), 'notebook baixo': (1366, 650)}
ESCOLHAS = "[...document.querySelectorAll('#form input[type=radio]:checked')].map(i => i.name + '=' + i.value).join()"
CARTA_ABERTA = "document.getElementById('read').classList.contains('bg')"
# Tudo o que se mexe: os desenhos da cena, o envelope, a carta e o instante de cada animação
RETRATO = """() => [document.getElementById('scene').outerHTML, document.getElementById('fly').outerHTML, document.getElementById('read').className,
  ...document.getAnimations().map(a => a.playState + Math.round(a.currentTime))].join('|')"""
CABE = """() => {
  const caixa = e => e.getBoundingClientRect(), barra = caixa(document.getElementById('percurso')), ruins = [];
  const desenho = [...document.querySelectorAll('.box, .pombo, .cena')].find(e => !e.hidden);
  if (barra.bottom > innerHeight + 1 || barra.height > innerHeight * .3) ruins.push('barra de ' + Math.round(barra.height));
  for (const b of document.querySelectorAll('#percurso button:not([hidden])')) { const r = caixa(b); if (r.left < 0 || r.right > innerWidth || r.width < 40 || r.height < 40) ruins.push(b.id + ' fora ou pequeno'); }
  const d = caixa(desenho), topo = caixa(document.querySelector('.scene .top'));
  if (d.top < -1 || d.bottom > barra.top + 1) ruins.push(`desenho de ${Math.round(d.top)} a ${Math.round(d.bottom)}, barra em ${Math.round(barra.top)}`);
  if (topo.top < 0) ruins.push('título cortado');
  if (caixa(document.getElementById('read')).bottom > barra.top + 1) ruins.push('carta atrás da barra');
  if (document.documentElement.scrollWidth > innerWidth + 1) ruins.push('rola para o lado');
  return ruins;
}"""
falhas = []


def conferir(certo, nome, detalhe=''):
    print('ok   ' if certo else 'FALHA', nome, '' if certo else detalhe)
    if not certo:
        falhas.append(nome)


def abrir(contexto, endereco):
    g = contexto.new_page()
    g.erros = []
    g.on('pageerror', lambda e: g.erros.append(str(e)))
    g.goto(endereco)
    g.wait_for_timeout(400)
    return g


def filtrar(g, categoria):
    g.locator('#lab-filtro button', has_text=categoria).click()


def tema(g):
    return g.inner_text('#percurso-tema')


def controles(contexto, base, tela):
    g = abrir(contexto, base + '/temas')
    linha = g.evaluate("""() => { const [a, b] = ['#percurso-comecar', '#lab-filtro button'].map(q => document.querySelector(q).getBoundingClientRect());
      return Math.abs((a.top + a.bottom - b.top - b.bottom) / 2) < 3 && a.right <= b.left; }""")
    conferir(linha, f'{tela}: o botão fica na mesma linha das categorias')
    g.locator('#lab-filtro button', has_text='Mesa e casa').click()
    g.wait_for_timeout(200)
    a, b = g.locator('#percurso-comecar').bounding_box(), g.locator('#lab-filtro button', has_text='Mesa e casa').bounding_box()
    conferir(a['x'] >= 0 and b['x'] + b['width'] <= g.viewport_size['width'] and (abs(a['y'] - b['y']) > 40 or a['x'] + a['width'] <= b['x']), f'{tela}: com "Mesa e casa" escolhida, os dois botões aparecem', (a, b))
    filtrar(g, 'Todos')
    nomes = g.evaluate("[...document.querySelectorAll('.cartao h3')].map(h => h.textContent)")
    g.click('#percurso-comecar')
    conferir(tema(g) == nomes[0] and f'1 de {len(nomes)}' in g.inner_text('#percurso-conta'), f'{tela}: começa no primeiro de todos os temas')
    g.click('#percurso-proxima')
    g.click('#percurso-proxima')
    conferir(tema(g) == nomes[2], f'{tela}: próxima')
    g.click('#percurso-anterior')
    conferir(tema(g) == nomes[1], f'{tela}: anterior')

    g.wait_for_timeout(1500)
    g.click('#percurso-pausa')
    conferir('Continuar' == g.get_attribute('#percurso-pausa', 'aria-label'), f'{tela}: o botão de pausa vira "Continuar"')
    g.wait_for_timeout(200)
    antes = g.evaluate(RETRATO)
    g.wait_for_timeout(9000)
    conferir(g.evaluate(RETRATO) == antes and tema(g) == nomes[1], f'{tela}: pausada, a cena fica parada')
    g.click('#percurso-pausa')
    esperar(g, CARTA_ABERTA, 40)
    conferir(tema(g) == nomes[1] and 'carta de exemplo' in g.inner_text('#folha'), f'{tela}: continua do mesmo ponto até o modelo da carta')
    g.click('#percurso-repetir')
    conferir(tema(g) == nomes[1] and not g.evaluate(CARTA_ABERTA), f'{tela}: repetir volta ao começo da mesma animação')
    esperar(g, CARTA_ABERTA, 40)
    esperar(g, f"document.getElementById('percurso-tema').textContent === {nomes[2]!r}", 10)
    conferir(True, f'{tela}: passa sozinho para o tema seguinte')

    g.keyboard.press('ArrowRight')
    conferir(tema(g) == nomes[3], f'{tela}: seta do teclado')
    g.click('#percurso-fechar')
    g.wait_for_timeout(700)
    cartao = g.evaluate("(a => [a.closest('.cartao')?.querySelector('h3').textContent, a.getBoundingClientRect().top])(document.activeElement)")
    conferir(g.url.endswith('/temas') and cartao[0] == nomes[3] and 0 < cartao[1] < g.viewport_size['height'], f'{tela}: fechar volta ao cartão do tema', cartao)
    conferir(not g.erros, f'{tela}: controles sem erros na página', g.erros)
    g.close()

    # Uma categoria só, até o fim
    g = abrir(contexto, base + '/temas')
    filtrar(g, 'Festas')
    conferir('Festas' in g.get_attribute('#percurso-comecar', 'aria-label'), f'{tela}: o botão acompanha a categoria')
    quantos = g.locator('.cartao:visible').count()
    g.click('#percurso-comecar')
    conferir(f'1 de {quantos} · Festas' in g.inner_text('#percurso-conta'), f'{tela}: percurso de uma categoria')
    for _ in range(quantos - 1):
        g.click('#percurso-proxima')
    conferir(g.locator('#percurso-proxima').is_disabled(), f'{tela}: o último tema não tem próxima')
    esperar(g, "document.getElementById('percurso-pausa').textContent === 'Recomeçar'", 60)
    conferir(g.evaluate(CARTA_ABERTA), f'{tela}: no fim, para na última carta')
    g.click('#percurso-pausa')
    conferir('1 de' in g.inner_text('#percurso-conta'), f'{tela}: recomeçar')
    g.go_back()
    g.wait_for_timeout(600)
    conferir(g.url.endswith('/temas') and g.locator('#lab').is_visible(), f'{tela}: o voltar do navegador fecha o percurso')
    g.close()


def carta_da_pessoa(contexto, base, tela):
    g = abrir(contexto, base + '/escrever')
    preencher(g, 'cafe', para='Ana', texto='Minha carta')
    g.check('#guardar-rascunho')
    antes = g.evaluate(ESCOLHAS), g.evaluate('JSON.stringify(localStorage)').split('"carta')[-1]
    g.click('#ed-temas')
    g.click('#ed-temas')
    g.click('#percurso-comecar')
    g.click('#percurso-proxima')
    conferir('Minha carta' in g.evaluate("document.getElementById('folha').textContent"), f'{tela}: o percurso mostra a carta que a pessoa escreveu')
    durante = g.evaluate('JSON.stringify(localStorage)').split('"carta')[-1]
    g.click('#percurso-fechar')
    g.wait_for_timeout(600)
    conferir((g.evaluate(ESCOLHAS), durante) == antes, f'{tela}: ver o percurso não muda a carta nem o rascunho')
    filtrar(g, 'Zodíaco')
    g.click('#percurso-comecar')
    nome = tema(g)
    g.click('#percurso-ir')
    g.wait_for_timeout(600)
    marcado = g.evaluate("document.querySelector('#temas input:checked').closest('label').textContent")
    conferir(g.url.endswith('/escrever') and g.locator('#ed').is_visible() and marcado == nome and g.input_value('#f-texto') == 'Minha carta',
             f'{tela}: ir para a carta abre o editor com o tema e o texto', (g.url, marcado, nome))
    g.go_back()
    g.wait_for_timeout(500)
    conferir(g.locator('#lab').is_visible() and g.url.endswith('/temas'), f'{tela}: voltar do editor leva aos temas', g.url)
    conferir(not g.erros, f'{tela}: ir para a carta sem erros na página', g.erros)
    g.evaluate('localStorage.clear()')
    g.close()

    g = abrir(contexto, base + '/temas')
    g.click('#percurso-comecar')
    g.click('#percurso-ir')
    conferir(g.input_value('#f-texto') == '' and 'exemplo' not in g.inner_text('#mini'), f'{tela}: a carta de exemplo não vai para o editor')
    g.close()


def pausa_em_todos(contexto, base, juntas=4):
    """Pausa cada tema em dois momentos e confere se algo ainda se mexe.

    Quatro páginas dividem os temas e esperam ao mesmo tempo, para o teste não demorar."""
    def tocar(g, botao):   # sem o mouse, que ficaria esperando as outras páginas desenharem
        g.evaluate("id => document.getElementById('percurso-' + id).click()", botao)

    paginas, ruins, vistos = [], [], set()
    for n in range(juntas):
        g = abrir(contexto, base + '/temas')
        tocar(g, 'comecar')
        total = int(g.inner_text('#percurso-conta').split(' de ')[1].split()[0])
        for _ in range(n * total // juntas):
            tocar(g, 'proxima')
        tocar(g, 'pausa')   # espera as outras páginas abrirem
        paginas.append((g, (n + 1) * total // juntas - n * total // juntas))
    for i in range(max(quantos for _, quantos in paginas)):
        ativas = [g for g, quantos in paginas if i < quantos]
        for g in ativas:
            tocar(g, 'repetir' if i == 0 else 'proxima')
            vistos.add(tema(g))
        for vez, espera in enumerate((1300, 1500)):
            if vez:
                for g in ativas:
                    tocar(g, 'pausa')
            ativas[0].wait_for_timeout(espera)
            for g in ativas:
                tocar(g, 'pausa')
            for g in ativas:   # com a tela lenta, o navegador leva alguns quadros para firmar a pausa
                esperar(g, 'document.getAnimations().every(a => !a.pending)')
            ativas[0].wait_for_timeout(120)
            antes = [g.evaluate(RETRATO) for g in ativas]
            ativas[0].wait_for_timeout(500)
            ruins += [tema(g) for g, retrato in zip(ativas, antes) if g.evaluate(RETRATO) != retrato]
    erros = [e for g, _ in paginas for e in g.erros]
    conferir(not ruins and not erros and len(vistos) == total, f'a pausa para tudo nos {total} temas', ruins or erros or len(vistos))
    for g, _ in paginas:
        g.close()


def cabe_na_tela(navegador, base):
    for nome, (largura, altura) in {**TELAS, **OUTRAS}.items():
        contexto = navegador.new_context(viewport={'width': largura, 'height': altura})
        g = abrir(contexto, base + '/temas')
        g.click('#percurso-comecar')
        ruins = []
        while True:
            ruins += [f'{tema(g)}: {r}' for r in g.evaluate(CABE)]
            if g.locator('#percurso-proxima').is_disabled():
                break
            g.click('#percurso-proxima')
        conferir(not ruins, f'{nome} ({largura} x {altura}): cena, carta e controles cabem em todos os temas', f'{len(ruins)}: {ruins[:4]}')
        contexto.close()


def movimento_reduzido(navegador, base):
    contexto = navegador.new_context(viewport={'width': 375, 'height': 667}, reduced_motion='reduce')
    g = abrir(contexto, base + '/temas')
    g.click('#percurso-comecar')
    nome = tema(g)
    esperar(g, CARTA_ABERTA)
    g.wait_for_timeout(2000)
    conferir(tema(g) == nome and not g.locator('#percurso-pausa').is_visible(), 'movimento reduzido: só passa de tema quando a pessoa toca')
    g.click('#percurso-proxima')
    conferir(tema(g) != nome, 'movimento reduzido: próxima')
    contexto.close()


def main():
    with servidor() as base, sync_playwright() as p:
        navegador = abrir_navegador(p)
        for tela, (largura, altura) in TELAS.items():
            contexto = navegador.new_context(viewport={'width': largura, 'height': altura})
            controles(contexto, base, tela)
            carta_da_pessoa(contexto, base, tela)
            if tela == 'computador':
                pausa_em_todos(contexto, base)
            contexto.close()
        cabe_na_tela(navegador, base)
        movimento_reduzido(navegador, base)
        navegador.close()
    print('\nTudo certo.' if not falhas else f'\n{len(falhas)} falha(s):\n- ' + '\n- '.join(falhas))
    return bool(falhas)


if __name__ == '__main__':
    sys.exit(main())
