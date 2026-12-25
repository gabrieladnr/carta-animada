"""Verificação rápida do repositório, sem navegador e sem instalar nada (uns 2 segundos).

    python testes/verificar.py

Confere:
- se a pasta site/ é mesmo o resultado da oficina (ninguém editou à mão nem esqueceu de montar);
- a política de segurança: impressão digital do script, nada de script de fora ou solto no HTML;
- se há senhas, chaves, e-mails pessoais ou caminhos do computador nos arquivos;
- se só o que deve ir para o ar está em site/, com os cabeçalhos e a configuração da Cloudflare;
- ids repetidos, links internos e endereços de fora;
- se a versão mais nova do CHANGELOG já tem linha no histórico da MATURIDADE.
"""
import base64
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
import unicodedata
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
SITE = RAIZ / 'site'
PUBLICADOS = {'index.html', '404.html', 'previa.png', '_redirects', '_headers'}
DE_FORA = {'www.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'www.w3.org', 'cartaanimada.com.br', 'www.cartaanimada.com.br'}
EMAILS = {'contato@cartaanimada.com.br'}
SEGREDOS = re.compile(r'(?:gh[pousr]_|github_pat_)\w{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|\bsk-[\w-]{20,}|\bAKIA[0-9A-Z]{16}\b|\bAIza[\w-]{35}\b|(?i:password|senha|api[_-]?key|token)\s*[:=]\s*["\'][^"\'\s]{8,}["\']')
CAMINHOS = re.compile(r'[A-Z]:\\+Users\\+\w+|/Users/\w+/|/home/\w+/')
problemas = []


def exigir(certo, texto):
    if not certo:
        problemas.append(texto)


class Leitor(HTMLParser):
    """Lê só o HTML: o que está dentro de <script> e <style> não conta."""
    def __init__(self):
        super().__init__()
        self.ids, self.links, self.eventos, self.scripts_de_fora = Counter(), [], [], []

    def handle_starttag(self, tag, attrs):
        for nome, valor in attrs:
            if nome == 'id':
                self.ids[valor] += 1
            if nome in ('href', 'src') and valor and not valor.startswith('data:'):
                self.links.append(valor)
            if nome.startswith('on'):
                self.eventos.append(f'<{tag} {nome}>')
            if tag == 'script' and nome == 'src':
                self.scripts_de_fora.append(valor)


def conferir_montagem():
    """Monta numa cópia e compara, sem mexer nos arquivos de verdade."""
    copia = Path(tempfile.mkdtemp())
    try:
        shutil.copytree(RAIZ / 'oficina', copia / 'oficina')
        (copia / 'site').mkdir()
        r = subprocess.run([sys.executable, str(copia / 'oficina' / 'montar.py')], capture_output=True, text=True, encoding='utf-8', errors='replace', env={**__import__('os').environ, 'PYTHONIOENCODING': 'utf-8'})
        if r.returncode:
            problemas.append('a montagem parou com erro: ' + r.stderr.strip().splitlines()[-1])
            return
        for nome in ('index.html', '404.html'):
            iguais = (copia / 'site' / nome).read_text(encoding='utf-8') == (SITE / nome).read_text(encoding='utf-8')
            exigir(iguais, f'site/{nome} está diferente do que a oficina monta: rode python oficina/montar.py')
    finally:
        shutil.rmtree(copia, ignore_errors=True)


def conferir_pagina(nome, rotas):
    texto = (SITE / nome).read_text(encoding='utf-8')
    csp = re.search(r'http-equiv="Content-Security-Policy" content="([^"]*)"', texto)
    exigir(csp, f'{nome}: falta a política de segurança (CSP)')
    if csp:
        regras = {p.split()[0]: p.split()[1:] for p in csp[1].split(';') if p.strip()}
        exigir(regras.get('default-src') == ["'none'"], f'{nome}: a CSP deveria começar proibindo tudo (default-src none)')
        soltos = [x for x in regras.get('script-src', ['ausente']) if not x.startswith("'sha256-")]
        exigir(not soltos, f'{nome}: a CSP libera scripts além do script da página: {soltos}')
        ultimo = texto[texto.rindex('<script>') + 8:texto.rindex('</script>')]
        digital = "'sha256-" + base64.b64encode(hashlib.sha256(ultimo.encode()).digest()).decode() + "'"
        exigir(digital in regras.get('script-src', []), f'{nome}: a impressão digital do script não bate com a CSP; o site abriria sem funcionar')
    leitor = Leitor()
    leitor.feed(texto)
    exigir(not leitor.eventos, f'{nome}: código solto em atributos: {leitor.eventos[:3]}')
    exigir(not leitor.scripts_de_fora, f'{nome}: script de fora: {leitor.scripts_de_fora}')
    repetidos = [i for i, n in leitor.ids.items() if n > 1]
    exigir(not repetidos, f'{nome}: ids repetidos: {repetidos[:5]}')
    for link in leitor.links:
        if link.startswith('/') and link.split('#')[0] not in rotas | {'/', '/previa.png'}:
            problemas.append(f'{nome}: link interno sem destino: {link}')
        if link.startswith('http:'):
            problemas.append(f'{nome}: link sem https: {link}')
    fora = set(re.findall(r'https?://([\w.-]+)', texto)) - DE_FORA
    exigir(not fora, f'{nome}: endereço de fora que não está na lista permitida: {sorted(fora)}')


def conferir_arquivos():
    try:
        lista = subprocess.run(['git', 'ls-files', '--cached', '--others', '--exclude-standard'], cwd=RAIZ, capture_output=True, text=True, encoding='utf-8', check=True).stdout.splitlines()
    except (OSError, subprocess.CalledProcessError):
        lista = [str(p.relative_to(RAIZ)) for p in RAIZ.rglob('*') if p.is_file() and '.git' not in p.parts and 'node_modules' not in p.parts]
    for nome in lista:
        caminho = RAIZ / nome
        if not caminho.is_file() or caminho.suffix in {'.png', '.webp', '.woff2', '.zip'}:
            continue
        exigir(not re.match(r'\.env|\.dev\.vars', caminho.name), f'{nome}: arquivo de senhas não pode ir para o repositório')
        texto = re.sub(r'base64,[A-Za-z0-9+/=]+', '', caminho.read_text(encoding='utf-8', errors='replace'))
        exigir(not SEGREDOS.search(texto), f'{nome}: parece ter uma senha ou chave')
        exigir(not CAMINHOS.search(texto) or nome.endswith('verificar.py'), f'{nome}: mostra uma pasta do computador')
        pessoais = {e for e in re.findall(r'\b[\w.+-]+@[\w-]+\.[a-z]{2,}(?:\.[a-z]{2,})?\b', texto) if e not in EMAILS}
        exigir(not pessoais, f'{nome}: e-mail que não é o do site: {sorted(pessoais)}')


def conferir_publicacao(rotas):
    tem = {p.name for p in SITE.rglob('*')}
    exigir(tem == PUBLICADOS, f'site/ deveria ter só {sorted(PUBLICADOS)}; diferença: {sorted(tem ^ PUBLICADOS)}')
    cabecalhos = (SITE / '_headers').read_text(encoding='utf-8') if (SITE / '_headers').exists() else ''
    for trecho in ("frame-ancestors 'none'", 'X-Frame-Options: DENY', 'X-Content-Type-Options: nosniff', 'Referrer-Policy: no-referrer', 'Permissions-Policy:'):
        exigir(trecho in cabecalhos, f'_headers: falta {trecho}')
    config = json.loads(re.sub(r'^\s*//.*$', '', (RAIZ / 'wrangler.jsonc').read_text(encoding='utf-8'), flags=re.M))
    exigir(config.get('name') == 'server-carta-animada', 'wrangler.jsonc: o nome precisa ser igual ao do projeto na Cloudflare')
    exigir(config.get('assets', {}).get('directory') == './site', 'wrangler.jsonc: só a pasta site/ pode ser publicada')
    exigir(config.get('assets', {}).get('not_found_handling') == '404-page', 'wrangler.jsonc: a página 404 não está ligada')
    for tela in ('escrever', 'temas', 'pronta', 'carta', 'termos', 'privacidade'):
        exigir({f'/{tela}', f'/{tela}/'} <= rotas, f'_redirects: faltam os endereços de /{tela}')
    categorias = json.loads(re.search(r'^const CATEGORIAS = (.*);$', (SITE / 'index.html').read_text(encoding='utf-8'), re.M)[1])
    esperadas = {'/temas/' + unicodedata.normalize('NFD', nome).encode('ascii', 'ignore').decode().lower().replace(' ', '-') for nome, _ in categorias}
    achadas = {r.rstrip('/') for r in rotas if r.startswith('/temas/') and r != '/temas/'}
    exigir(achadas == esperadas and all(r + '/' in rotas for r in esperadas), f'_redirects: as categorias de temas não batem: {sorted(achadas ^ esperadas)}')


def conferir_documentos():
    mudancas = (RAIZ / 'CHANGELOG.md').read_text(encoding='utf-8')
    versoes = re.findall(r'^## \[?(v\d+)\]?', mudancas, re.M)
    exigir(versoes, 'CHANGELOG.md: nenhuma versão encontrada')
    exigir('## Não lançado' in mudancas, 'CHANGELOG.md: falta a seção "Não lançado"')
    if versoes:
        historico = (RAIZ / 'MATURIDADE.md').read_text(encoding='utf-8').split('## Histórico')[-1]
        exigir(f'| {versoes[0]} |' in historico, f'MATURIDADE.md: a {versoes[0]} do CHANGELOG ainda não tem linha no histórico')


def main():
    rotas = {l.split()[0] for l in (SITE / '_redirects').read_text(encoding='utf-8').splitlines() if l.startswith('/')}
    conferir_montagem()
    for nome in ('index.html', '404.html'):
        conferir_pagina(nome, rotas)
    conferir_arquivos()
    conferir_publicacao(rotas)
    conferir_documentos()
    for p in problemas:
        print('PROBLEMA', p)
    print('Tudo certo.' if not problemas else f'{len(problemas)} problema(s).')
    return bool(problemas)


if __name__ == '__main__':
    sys.exit(main())
