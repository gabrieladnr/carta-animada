"""Usa o site como uma pessoa usaria, no computador e no celular, com cliques e teclado de verdade.

Percurso inteiro (integração): escrever, finalizar, copiar o link, abrir como quem recebe,
ler, resgatar pelo código, baixar o arquivo e abrir o arquivo baixado.

Usabilidade: nada fora da tela, botões com tamanho para o dedo, aviso antes de perder a
carta, prévia que não troca as escolhas, "Voltar" que volta para o lugar certo.

    python testes/usabilidade.py
"""
import os
import sys
import tempfile
from playwright.sync_api import sync_playwright
from apoio import abrir_navegador, esperar, gerar, preencher, servidor, temas

TELAS = {'computador': (1280, 800), 'celular': (375, 667), 'celular pequeno': (320, 568)}
BAIXAS = {'celular deitado': (667, 375), 'celular grande deitado': (844, 390), 'notebook baixo': (1366, 650), 'celular em pé': (360, 560)}
ESCOLHAS = "[...document.querySelectorAll('#form input[type=radio]:checked')].map(i => i.name + '=' + i.value).join()"
CENA_ABERTA = "!document.getElementById('scene').hidden"
COMPRIDA = 'Oi! ' + 'a' * 150 + '\n\nhttps://exemplo.com/' + 'x' * 120

# Botões e campos que saem pelos lados ou são pequenos demais para o dedo (24 px, WCAG 2.5.8).
# Links no meio de uma frase ficam de fora, como na própria regra.
PROBLEMAS_DE_TELA = """() => {
  const L = innerWidth, achados = [];
  if (document.documentElement.scrollWidth > L + 1) achados.push('a página rola para o lado');
  for (const e of document.querySelectorAll('button, a, input, textarea, summary')) {
    if (!e.checkVisibility({visibilityProperty: true}) || e.closest('p a') || e.closest('.scene svg')) continue;
    const alvo = ['checkbox', 'radio'].includes(e.type) && e.closest('label') || e, r = alvo.getBoundingClientRect();
    if (!r.width) continue;
    const nome = e.id || e.textContent.trim().slice(0, 30);
    if (r.width < 24 || r.height < 24) achados.push(`${nome}: pequeno (${Math.round(r.width)} x ${Math.round(r.height)})`);
    if (!e.closest('.filtro, .scene') && (r.right > L + 1 || r.left < -1)) achados.push(`${nome}: fora da tela`);
  }
  return achados;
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


def percurso(contexto, base, tela):
    """Da carta em branco até a leitura, pelos mesmos botões que a pessoa toca."""
    g = abrir(contexto, base + '/')
    g.click('#comecar')
    g.fill('#f-para', 'Ana')
    g.fill('#f-saudacao', 'Querida')
    g.fill('#f-texto', 'Primeiro parágrafo.\n\nSegundo, com café e ❤️.')
    g.fill('#f-assinatura', 'Gabi')
    g.locator('.abre-lista[data-lista=temas]').click()
    g.locator('#temas label', has=g.locator('input[value=cafecombolo]')).click()
    conferir('tema=cafecombolo' in g.evaluate(ESCOLHAS), f'{tela}: escolher o tema na lista')
    g.click('#gerar')
    g.wait_for_selector('#pronto:not([hidden])')
    conferir(g.url.endswith('/pronta') and 'Para Ana' in g.inner_text('#resumo'), f'{tela}: finalizar a carta')
    g.click('#copiar-end')
    g.wait_for_timeout(200)
    link = g.evaluate('navigator.clipboard.readText()')
    conferir(link == g.input_value('#endereco') and 'copiado' in g.inner_text('#msg-link'), f'{tela}: copiar o link')

    g.click('#abrir-link')
    volta = g.locator('.back-ed:visible')
    conferir('pronta' in volta.inner_text(), f'{tela}: o botão da prévia diz para onde volta', volta.inner_text())
    volta.click()
    conferir(g.locator('#pronto').is_visible(), f'{tela}: voltar da prévia para a carta pronta')
    with g.expect_download() as espera:
        g.click('#baixar')
    arquivo = os.path.join(tempfile.mkdtemp(), 'carta.html')
    espera.value.save_as(arquivo)
    conferir('Carta para Ana.html' in g.inner_text('#msg'), f'{tela}: baixar diz o nome do arquivo', g.inner_text('#msg'))
    g.click('#editar')
    conferir('Segundo' in g.input_value('#f-texto'), f'{tela}: voltar e editar mantém o texto')
    conferir(not g.erros, f'{tela}: escrever sem erros na página', g.erros)
    g.close()

    codigo = link.split('#')[1]
    # O link copiado traz o endereço do site no ar; aqui ele é aberto no servidor local.
    for origem, endereco in (('link', f'{base}/#{codigo}'), ('arquivo baixado', 'file://' + arquivo)):
        q = abrir(contexto, endereco)
        q.click('#go')
        esperar(q, "document.getElementById('read').classList.contains('bg')", 40)
        texto = q.inner_text('#folha')
        conferir(all(t in texto for t in ('Querida Ana,', 'Primeiro parágrafo.', '❤️', 'Gabi')), f'{tela}: ver a animação e ler pelo {origem}', texto)
        q.click('#again')
        conferir(q.locator('#go').is_visible(), f'{tela}: fechar e ver de novo pelo {origem}')
        q.click('#ler-direto')
        conferir(q.locator('#folha .sheet').is_visible(), f'{tela}: ler sem animação pelo {origem}')
        # Quem recebe salva a própria cópia, e a cópia abre com a mesma carta
        with q.expect_download() as espera:
            q.click('#ler-html')
        copia = os.path.join(tempfile.mkdtemp(), 'copia.html')
        espera.value.save_as(copia)
        conferir('Carta para Ana.html' in q.inner_text('#ler-msg'), f'{tela}: salvar a carta recebida pelo {origem}', q.inner_text('#ler-msg'))
        r = abrir(contexto, 'file://' + copia)
        r.click('#ler-direto')
        conferir(r.inner_text('#folha') == q.inner_text('#folha') and not r.erros, f'{tela}: a cópia salva pelo {origem} abre igual', r.erros)
        r.close()
        q.evaluate("void (window.print = () => { window.impressa = document.title + '|' + document.querySelector('.impressao-carta').textContent; dispatchEvent(new Event('afterprint')); })")
        q.click('#ler-pdf')
        impressa = q.evaluate('window.impressa')
        conferir(impressa.startswith('Carta para Ana|') and 'Primeiro parágrafo.' in impressa, f'{tela}: PDF da carta recebida pelo {origem}', impressa)
        achados = q.evaluate(PROBLEMAS_DE_TELA)
        conferir(not achados, f'{tela}: o fim da carta aberta pelo {origem} cabe na tela', achados)
        conferir(not q.erros, f'{tela}: abrir pelo {origem} sem erros na página', q.erros)
        q.close()
    return codigo


def resgate(contexto, base, codigo):
    casos = {
        'só o código': codigo,
        'link inteiro': f'https://cartaanimada.com.br/#{codigo}',
        'mensagem inteira': f'Olha a carta que fiz: https://www.cartaanimada.com.br/#{codigo} beijos',
        'ponto no fim': f'https://cartaanimada.com.br/#{codigo}.',
        'quebrado em linhas': codigo[:20] + '\n' + codigo[20:],
    }
    for nome, colado in casos.items():
        g = abrir(contexto, base + '/')
        g.locator('.abrir-resgate:visible').click()
        g.fill('#codigo-resgate', colado)
        g.click('#confirmar-resgate')
        g.wait_for_timeout(500)
        conferir(g.evaluate(CENA_ABERTA), f'resgate: {nome}')
        g.close()
    for nome, colado in {'texto qualquer': 'oi, tudo bem?', 'cortado': codigo[:-6], 'vazio': ''}.items():
        g = abrir(contexto, base + '/')
        g.locator('.abrir-resgate:visible').click()
        g.fill('#codigo-resgate', colado)
        g.click('#confirmar-resgate')
        g.wait_for_timeout(400)
        conferir(not g.evaluate(CENA_ABERTA) and g.inner_text('#retorno-resgate'), f'resgate: {nome} explica o erro')
        g.keyboard.press('Escape')
        conferir(g.evaluate("document.activeElement.classList.contains('abrir-resgate')"), f'resgate: Esc fecha e devolve o foco ({nome})')
        g.close()
    g = abrir(contexto, f'{base}/#{codigo[:-6]}')
    conferir(g.locator('#titulo-resgate').is_visible(), 'link cortado: a página explica e oferece o resgate')
    g.close()


def enderecos(contexto, base, tela):
    """Cada categoria de temas tem o seu endereço: /temas/passeios, /temas/mesa-e-casa..."""
    marcada = "document.querySelector('#lab-filtro [aria-pressed=true]').textContent"
    visiveis = "[...document.querySelectorAll('#lab-cartoes .categoria')].filter(s => !s.hidden).map(s => s.getAttribute('aria-label'))"
    g = abrir(contexto, base + '/temas')
    nomes = g.evaluate("[...document.querySelectorAll('#lab-filtro button')].map(b => b.textContent)")[1:]
    conferir(g.evaluate(marcada) == 'Todos' and g.evaluate(visiveis) == nomes, f'{tela}: /temas mostra todas as categorias')
    rotas = []
    for nome in nomes:
        g.locator('#lab-filtro').get_by_role('button', name=nome, exact=True).click()
        rotas.append(g.evaluate('location.pathname'))
    conferir(len(set(rotas)) == len(nomes) and all(r.startswith('/temas/') for r in rotas), f'{tela}: escolher a categoria troca o endereço', rotas)
    g.locator('#lab-filtro').get_by_role('button', name='Todos', exact=True).click()
    conferir(g.evaluate('location.pathname') == '/temas', f'{tela}: "Todos" volta para /temas')
    g.close()
    errados = []
    for nome, rota in zip(nomes, rotas):
        g = abrir(contexto, base + rota + ('/' if nome == nomes[0] else ''))
        if g.evaluate(marcada) != nome or g.evaluate(visiveis) != [nome] or not g.title().startswith(nome + ' · ') or g.evaluate('location.pathname') != rota:
            errados.append(rota)
        g.close()
    conferir(not errados, f'{tela}: cada endereço abre na sua categoria', errados)
    g = abrir(contexto, base + '/temas/passeios')
    g.evaluate("document.querySelector('.rodape [data-ir=ed]').click()")
    g.wait_for_timeout(300)
    conferir(g.evaluate('location.pathname') == '/escrever', f'{tela}: da categoria para o editor')
    g.go_back()
    g.wait_for_timeout(300)
    conferir(g.evaluate('location.pathname') == '/temas/passeios' and g.evaluate(visiveis) == ['Passeios'], f'{tela}: o voltar do navegador devolve a categoria')
    g.close()
    g = contexto.new_page()
    conferir(g.goto(base + '/temas/nao-existe').status == 404, f'{tela}: categoria que não existe mostra a página 404')
    g.close()


def telas(contexto, base, tela):
    for rota in ('/', '/escrever', '/temas', '/temas/passeios', '/termos', '/privacidade', '/nao-existe'):
        g = abrir(contexto, base + rota)
        achados = g.evaluate(PROBLEMAS_DE_TELA)
        conferir(not achados, f'{tela}: {rota} cabe na tela', achados[:5])
        g.close()
    g = abrir(contexto, base + '/escrever')
    preencher(g, 'basico', para='Maximiliana ' * 8, texto=COMPRIDA, assinatura='Maximiliana ' * 8)
    achados = g.evaluate(PROBLEMAS_DE_TELA)
    codigo = gerar(g)
    achados += g.evaluate(PROBLEMAS_DE_TELA)
    g.close()
    g = abrir(contexto, f'{base}/#{codigo}')
    achados += g.evaluate(PROBLEMAS_DE_TELA)
    g.click('#ler-direto')
    g.wait_for_timeout(300)
    if g.evaluate("(r => r.scrollWidth > r.clientWidth + 1)(document.getElementById('read'))"):
        achados.append('a carta rola para o lado')
    conferir(not achados, f'{tela}: palavras e nomes compridos cabem', achados[:5])
    g.close()


def cena_na_tela(navegador, base):
    """Quem recebe vê o desenho e os botões sem rolar, em todos os temas."""
    for nome, (largura, altura) in BAIXAS.items():
        contexto = navegador.new_context(viewport={'width': largura, 'height': altura}, reduced_motion='reduce')
        g = abrir(contexto, base + '/escrever')
        ruins = []
        for tema in temas(g):
            preencher(g, tema, para='Ana', texto='Oi')
            g.evaluate("document.getElementById('ver').click()")
            g.wait_for_timeout(40)
            ruins += g.evaluate("""([tema, H]) => {
              const caixa = e => e.getBoundingClientRect(), ruins = [];
              const desenho = [...document.querySelectorAll('.box, .pombo, .cena')].find(e => !e.hidden);
              const go = caixa(document.getElementById('go')), ler = caixa(document.getElementById('ler-direto'));
              if (go.top < 0 || ler.bottom > H) ruins.push(`${tema}: botões até ${Math.round(ler.bottom)}`);
              if (desenho) { const d = caixa(desenho); if (d.top < -1 || d.bottom > H + 1) ruins.push(`${tema}: desenho de ${Math.round(d.top)} a ${Math.round(d.bottom)}`);
                if (d.left < go.right && d.right > go.left && d.top < go.bottom - 1 && d.bottom > go.top + 1) ruins.push(`${tema}: desenho sobre o botão`); }
              if (caixa(document.querySelector('.scene .top')).top < 0) ruins.push(`${tema}: título cortado`);
              return ruins;
            }""", [tema, altura])
            g.evaluate("[...document.querySelectorAll('.back-ed')].find(b => !b.hidden).click()")
        conferir(not ruins, f'{nome} ({largura} x {altura}): o desenho e os botões aparecem em todos os temas', f'{len(ruins)}: {ruins[:4]}')
        contexto.close()


def cuidados(contexto, base):
    # A prévia de um tema não mexe na carta
    g = abrir(contexto, base + '/escrever')
    preencher(g, 'cafe', para='Ana', texto='Oi')
    antes = g.evaluate(ESCOLHAS)
    g.click('#ed-temas')
    conferir(g.locator('#aviso-temas').is_visible(), 'temas: o editor avisa antes de sair')
    g.click('#ed-temas')
    g.get_by_role('button', name='Prévia da animação').nth(5).click()
    g.wait_for_timeout(900)
    g.get_by_role('button', name='Voltar aos temas').click()
    g.wait_for_timeout(500)
    conferir(g.evaluate(ESCOLHAS) == antes, 'temas: ver a prévia não troca as escolhas da carta', g.evaluate(ESCOLHAS))
    g.click('#lab-sair')
    g.wait_for_timeout(200)
    conferir(g.url.endswith('/escrever') and g.input_value('#f-texto') == 'Oi', 'temas: "Voltar" leva ao editor quando a pessoa veio dele', g.url)
    g.close()
    g = abrir(contexto, base + '/')
    g.click('#ir-lab')
    g.click('#lab-sair')
    conferir(g.locator('#inicio').is_visible(), 'temas: "Voltar" leva ao início quando a pessoa veio dele')
    g.close()

    # Sair sem guardar
    def recarregar(preparar):
        g = abrir(contexto, base + '/escrever')
        avisos = []
        g.on('dialog', lambda d: (avisos.append(d.type), d.accept()))
        g.click('#f-texto')
        preparar(g)
        g.reload()
        g.close()
        return avisos

    def enviada(g):
        g.keyboard.type('Oi')
        g.click('#gerar')
        g.wait_for_selector('#pronto:not([hidden])')
        g.click('#copiar-end')
        g.wait_for_timeout(200)

    def guardada(g):
        g.keyboard.type('Oi')
        g.check('#guardar-rascunho')

    conferir(recarregar(lambda g: g.keyboard.type('Oi')) == ['beforeunload'], 'sair com a carta sem guardar: avisa')
    conferir(recarregar(lambda g: None) == [], 'sair sem ter escrito: não avisa')
    conferir(recarregar(enviada) == [], 'sair depois de copiar o link: não avisa')
    conferir(recarregar(guardada) == [], 'sair com o rascunho guardado: não avisa')
    g = abrir(contexto, base + '/escrever')
    conferir(g.input_value('#f-texto') == 'Oi', 'rascunho guardado volta ao abrir de novo')
    g.evaluate('localStorage.clear()')
    g.close()

    # Carta em branco
    g = abrir(contexto, base + '/escrever')
    g.click('#gerar')
    g.wait_for_timeout(300)
    conferir(g.locator('#ed').is_visible() and 'em branco' in g.inner_text('#gmsg'), 'carta em branco: avisa antes de finalizar')
    if g.locator('#gerar').is_visible():
        g.click('#gerar')
    g.wait_for_timeout(500)
    conferir(g.locator('#pronto').is_visible(), 'carta em branco: o segundo toque finaliza')
    g.close()

    # Caixa desmarcada num tema escuro não pode parecer marcada
    g = abrir(contexto, base + '/escrever')
    conferir(g.evaluate("getComputedStyle(document.getElementById('guardar-rascunho')).colorScheme") == 'light', 'a caixa desmarcada parece desmarcada')
    g.close()

    # Título da aba
    titulos = []
    for rota in ('/', '/escrever', '/temas', '/termos', '/privacidade'):
        g = abrir(contexto, base + rota)
        titulos.append(g.title())
        g.close()
    conferir(len(set(titulos)) == 5, 'cada tela tem o seu título na aba', titulos)

    # Só com o teclado
    g = abrir(contexto, base + '/escrever')
    g.focus('.abre-lista[data-lista=papeis]')
    antes = g.evaluate(ESCOLHAS)
    for tecla in ('Enter', 'Tab', 'ArrowDown'):
        g.keyboard.press(tecla)
    conferir(g.evaluate(ESCOLHAS) != antes, 'teclado: abrir a lista e trocar o papel')
    g.close()

    # Nome sugerido para o PDF
    g = abrir(contexto, base + '/escrever')
    preencher(g, 'cafe', para='Ana', texto='Oi')
    gerar(g)
    g.evaluate('window.print = () => { window.tituloNaImpressao = document.title; window.dispatchEvent(new Event("afterprint")); }')
    g.click('#baixar-pdf')
    conferir(g.evaluate('window.tituloNaImpressao') == 'Carta para Ana' and 'Carta pronta' in g.title(), 'PDF: o navegador sugere "Carta para Ana"')
    g.close()


def main():
    with servidor() as base, sync_playwright() as p:
        navegador = abrir_navegador(p)
        for tela, (largura, altura) in TELAS.items():
            contexto = navegador.new_context(viewport={'width': largura, 'height': altura}, permissions=['clipboard-read', 'clipboard-write'])
            telas(contexto, base, tela)
            enderecos(contexto, base, tela)
            if tela != 'celular pequeno':
                codigo = percurso(contexto, base, tela)
            if tela == 'celular':
                resgate(contexto, base, codigo)
                cuidados(contexto, base)
            contexto.close()
        cena_na_tela(navegador, base)
        navegador.close()
    print('\nTudo certo.' if not falhas else f'\n{len(falhas)} falha(s):\n- ' + '\n- '.join(falhas))
    return bool(falhas)


if __name__ == '__main__':
    sys.exit(main())
