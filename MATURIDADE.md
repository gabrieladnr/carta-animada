# Maturidade do Carta animada

Avaliação de como o site está em oito áreas, com nota de 1 a 5, no mesmo modelo do Sítio Tapiti. As notas são uma leitura de quem cuida do site; as medidas são feitas por programa.

**Última avaliação:** 25/12/2026 (v26) · **Nota média:** 3,4 de 5 ("definido")

## Escala

| Nota | Nível | O que quer dizer |
| --- | --- | --- |
| 1 | Inicial | Feito caso a caso, sem regra |
| 2 | Em formação | Algumas regras, aplicadas às vezes |
| 3 | Definido | Regras escritas e seguidas na maior parte do site |
| 4 | Gerenciado | Regras seguidas e conferidas por verificações automáticas |
| 5 | Otimizado | Medido sempre, com metas e melhoria contínua |

## Notas por área

| Área | Nota | Resumo |
| --- | --- | --- |
| Acessibilidade | 4 | Teste automático em 172 situações, sem problemas: todas as telas, no computador e no celular, e a abertura e a carta dos 76 temas. Há opção de ler sem animação. Falta testar com leitor de tela. |
| Segurança e privacidade | 4 | A carta vai dentro do link e não passa por servidor. Só o script da própria página pode rodar. Testes conferem que código escrito numa carta não funciona. As fontes ainda vêm do Google. |
| Qualidade dos testes | 4 | Todos os temas, as cartas antigas, segurança, acessibilidade, medidas e o percurso completo de quem escreve e de quem recebe rodam a cada envio. Só no Chromium; falta celular de verdade, Safari, Firefox e o PDF. |
| Peso e desempenho | 3 | Um arquivo só, leve depois de comprimido. A página de temas desenha tudo de uma vez e tem elementos demais. |
| Navegabilidade e UX | 3 | Endereço próprio para cada tela, página 404 e listas recolhidas. O tema é a última escolha, embora mude quase todas as outras. |
| Padronização e design | 3 | Cada tema segue o mesmo molde de cores. Não há guia de estilo, e algumas miniaturas de papel não mostram tudo o que o papel tem. |
| Boas práticas de programação | 3 | Código comentado e montagem conferida. As mudanças são aplicadas por cima da v12, o que fica mais difícil de manter a cada versão. |
| Infraestrutura e publicação | 3 | Código no GitHub e publicação automática na Cloudflare. A publicação não espera os testes. |

## Medidas

<!-- medidas:inicio -->
Medidas de 25/12/2026, feitas por `testes/medir.py`.

| Medida | Valor | Meta |
| --- | --- | --- |
| Peso da página, sem compressão | 975 KB | até 1.000 KB |
| Peso da página, comprimida (gzip) | 255 KB | até 300 KB |
| Primeira pintura, processador 4× mais lento, sem contar as fontes | 0,2 s | até 1,8 s |
| Elementos em `/` | 15.732 | até 5.000 ⚠️ |
| Elementos em `/escrever` | 15.732 | até 5.000 ⚠️ |
| Elementos em `/temas` | 18.999 | até 20.000 |
| Telas sem título principal (`<h1>`) único | 0 | até 0 |
| Temas disponíveis | 80 | — |
<!-- medidas:fim -->

As medidas são feitas num servidor local, com o tamanho de tela de um celular. A primeira pintura não inclui a internet nem as fontes, então no uso real ela demora mais. A coluna "Meta" diz aonde queremos chegar; ⚠️ marca o que ainda não chegou lá.

## Pendências por área

Cada pendência tem uma issue no GitHub, com objetivo, checklist e como conferir. Prioridade: P1 é a próxima a fazer, P2 é importante, P3 pode esperar.

| Área | Pendência | Issue | Prioridade |
| --- | --- | --- | --- |
| ~~Publicação~~ | ~~Fazer a Cloudflare publicar o que entra no `main`~~ (23/12/2026) | #1 | ~~P1~~ |
| Acessibilidade | Testar o site com um leitor de tela | #4 | P2 |
| Segurança | Guardar as fontes no próprio site, para o Google não receber dados de quem visita | #5 | P2 |
| Segurança | Conferir na Cloudflare se o endereço sem https leva sempre ao seguro e decidir sobre o HSTS, que obriga o navegador a usar https | #6 | P2 |
| Segurança | Conferir a verificação em duas etapas nas contas do GitHub, da Cloudflare e do registro do domínio | #2 | P1 |
| Testes | Abrir e escrever uma carta num celular de verdade, no Android e no iPhone | #3 | P1 |
| Testes | Conferir o PDF e repetir os testes no Firefox e no Safari (WebKit) | #7 | P2 |
| ~~Peso~~ | ~~Desenhar os cartões de temas só quando aparecem na tela~~ (25/12/2026) | #8 | ~~P2~~ |
| Peso | Montar o editor só quando a pessoa vai escrever, para aliviar a página inicial | #9 | P3 |
| Navegação | Decidir se o tema passa a ser a primeira escolha visual | #10 | P2 |
| Design | Revisar as miniaturas dos papéis, a começar pelo Areia | #11 | P2 |
| Design | Mostrar a foto da animação nos cartões de temas, junto com o envelope | #12 | P2 |
| Programação | Juntar a base e os ajustes num código só, em arquivos separados por assunto | #13 | P2 |
| Publicação | Publicar só depois que os testes passarem, ou usar uma prévia antes do `main` | #14 | P2 |

## Como manter em dia

1. **Ao resolver uma pendência**, risque a linha com `~~` e a data no mesmo pull request, e feche a issue com `Closes #número`.
2. **A cada versão nova no CHANGELOG**, rode `python testes/medir.py --gravar`, reveja as notas e acrescente uma linha ao histórico. O `testes/verificar.py` falha enquanto essa linha não existir.
3. **Uma nota só sobe** quando as pendências P1 e P2 da área estiverem resolvidas.

## Histórico

| Data | Versão | Média | Infra | Peso | Segurança | Navegação | Acessibilidade | Design | Programação | Testes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 23/12/2026 | v19 | 3,4 | 3 | 3 | 4 | 3 | 4 | 3 | 3 | 4 |
| 23/12/2026 | v20 | 3,4 | 3 | 3 | 4 | 3 | 4 | 3 | 3 | 4 |
| 23/12/2026 | v21 | 3,4 | 3 | 3 | 4 | 3 | 4 | 3 | 3 | 4 |
| 24/12/2026 | v22 | 3,4 | 3 | 3 | 4 | 3 | 4 | 3 | 3 | 4 |
| 24/12/2026 | v23 | 3,4 | 3 | 3 | 4 | 3 | 4 | 3 | 3 | 4 |
| 24/12/2026 | v24 | 3,4 | 3 | 3 | 4 | 3 | 4 | 3 | 3 | 4 |
| 25/12/2026 | v25 | 3,4 | 3 | 3 | 4 | 3 | 4 | 3 | 3 | 4 |
| 25/12/2026 | v26 | 3,4 | 3 | 3 | 4 | 3 | 4 | 3 | 3 | 4 |
| 25/12/2026 | v27 | 3,4 | 3 | 3 | 4 | 3 | 4 | 3 | 3 | 4 |
| 25/12/2026 | v28 | 3,4 | 3 | 3 | 4 | 3 | 4 | 3 | 3 | 4 |
| 25/12/2026 | v29 | 3,4 | 3 | 3 | 4 | 3 | 4 | 3 | 3 | 4 |
