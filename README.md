# Carta animada

Site para escrever cartas animadas em pixel art e enviar por link: [cartaanimada.com.br](https://www.cartaanimada.com.br).

O texto da carta fica dentro do próprio link. Não há servidor nem banco de dados.

## O que há em cada pasta

| Pasta ou arquivo | Para que serve |
|---|---|
| `site/` | O site pronto. **É só isto que vai para o ar.** |
| `oficina/` | Os arquivos que montam o site: base, temas, cenas e ajustes |
| `ps-cartas/` | Três cartas animadas da marca P.S. Não vão para o ar com o site |
| `testes/` | Os testes automáticos |
| `CHANGELOG.md` | O que mudou em cada versão |
| `MATURIDADE.md` | Como o site está em oito áreas, com notas, medidas e pendências |
| `.github/workflows/` | Faz os testes rodarem no GitHub a cada envio |
| `wrangler.jsonc` | A configuração da publicação na Cloudflare |

Dentro de `site/`:

- `index.html`: o site inteiro.
- `404.html`: a página animada para endereços que não existem.
- `previa.png`: a imagem que aparece ao compartilhar o link.
- `_headers`: os cabeçalhos de segurança que a Cloudflare manda com cada página.
- `_redirects`: faz `/temas`, `/escrever` e as outras telas abrirem o `index.html`. Cada categoria de temas também tem a sua linha, como `/temas/passeios`.

## Como mudar o site

**Não edite `site/index.html` nem `site/404.html` à mão:** eles são refeitos a cada montagem, e a mudança se perderia. O caminho é:

1. Mude o arquivo certo em `oficina/` (tabela abaixo).
2. Monte: `python oficina/montar.py`
3. Verifique: `python testes/verificar.py`
4. Anote a mudança no `CHANGELOG.md`, em "Não lançado".
5. Envie para o GitHub (commit e push). A Cloudflare publica sozinha o que entrar no `main`.

| Quero mudar… | Arquivo |
|---|---|
| O desenho ou o movimento de uma animação | `oficina/cenas/`, um arquivo por grupo de cenas |
| Temas, papéis e carimbos dos signos | `oficina/zodiaco.py` |
| Tema, papel e carimbo de Ano-novo | `oficina/anonovo.py` |
| Temas das propostas de marca (Chocolate e caramelo, Pitangueira e outros quatro), com papéis, envelopes, lacres e carimbos | `oficina/marca.py` |
| Outros temas, papéis, cores e categorias | `oficina/montar.py` e `oficina/ajustes/1-temas-e-categorias.py` |
| Nome na abertura e saudação | `oficina/ajustes/2-nome-e-saudacao.py` |
| Celular, rodapé e listas com "Trocar" | `oficina/ajustes/3-celular-e-rodape.py` |
| Cores com pouco contraste | `oficina/ajustes/4-contraste.py` |
| Volta ao tema depois da prévia | `oficina/ajustes/5-volta-ao-tema.py` |
| Animação do Café com bolo e carimbo da biblioteca | `oficina/ajustes/6-cafe-e-biblioteca.py` |
| Celular deitado, avisos antes de perder a carta, resgate e títulos das abas | `oficina/ajustes/7-usabilidade.py` |
| Percurso pelos temas (sequência, pausa e controles) | `oficina/ajustes/8-percurso.py` |
| Temas Caramelo, Xícara e Boletos | `oficina/caramelo.py` e `oficina/cenas/12-caramelo-xicara-boletos.js` |
| Tema Lavanda | `oficina/lavanda.py` e `oficina/cenas/13-lavanda.js` |
| Envelopes dos cartões de temas, desenhados só perto da tela | `oficina/ajustes/10-cartoes-leves.py` |
| Endereço de cada categoria de temas | `oficina/ajustes/11-enderecos-das-categorias.py` e `site/_redirects` |
| Salvar em PDF e em HTML no fim da carta recebida | `oficina/ajustes/9-salvar-na-leitura.py` |
| A página 404 | `oficina/pagina404.py` |

`oficina/base/v12.html` é a versão 12, o ponto de partida. A montagem aplica as mudanças por cima dela, e o teste a usa para conferir se as cartas antigas ainda abrem.

## Testes

| Teste | O que confere | Tempo |
|---|---|---|
| `testes/verificar.py` | Montagem em dia, senhas esquecidas, política de segurança, links e documentos | 2 segundos, sem instalar nada |
| `testes/seguranca.py` | Carta com código malicioso, links estragados e se o texto da carta sai do aparelho | 20 segundos |
| `testes/links.py` | Se as cartas já enviadas abrem iguais | 1 minuto |
| `testes/volta.py` | Se a página de temas volta ao tema tocado depois da prévia | 1 minuto |
| `testes/usabilidade.py` | O percurso inteiro (escrever, copiar o link, receber, resgatar, baixar) com cliques de verdade, no computador e no celular, e se tudo cabe na tela em cada tema | 3 minutos |
| `testes/percurso.py` | O percurso pelos temas: pausar, voltar, repetir, ir para a carta e se a pausa para tudo em cada tema | 5 minutos |
| `testes/ps_cartas.py` | As três cartas de `ps-cartas/`: toques, fim da animação e se tudo cabe na tela | 5 minutos |
| `testes/medir.py` | Peso e tamanho das páginas | 1 minuto |
| `testes/acessibilidade.py` | Contraste, nomes de botões e outras regras da WCAG 2.2 AA | 4 minutos |
| `testes/testar.py` | Todos os temas e as cartas feitas na v12 | 5 minutos |

Todos rodam sozinhos no GitHub (aba **Actions**) a cada envio. No computador, basta o primeiro; os outros pedem `pip install playwright` e `playwright install chromium`, e o de acessibilidade também `npm install --no-save axe-core@4`.

**A Cloudflare publica sem esperar os testes.** Se algum ficar vermelho, corrija e envie de novo, ou volte à publicação anterior no painel da Cloudflare.

Ao criar um tema novo, rode `python testes/links.py --anotar` para guardar uma carta de referência dele.

## Regras para não quebrar cartas já enviadas

- Não mude a ordem nem apague opções de tema, papel, letra, envelope, lacre, carimbo ou animação: o link guarda a **posição** de cada escolha. Opção nova entra sempre no **fim** da lista.
- Para aposentar um tema, tire-o dos menus (lista `APOSENTADOS`), mas mantenha-o no código.
- Mudar o nome que aparece na tela não quebra nada.

## Ver no computador

O site precisa de um servidor local. Com o [Node](https://nodejs.org) instalado, `npx wrangler dev` mostra o site como na Cloudflare, incluindo a página 404.
