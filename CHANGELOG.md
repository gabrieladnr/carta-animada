# Mudanças

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). As versões do site são números simples (v18, v19…). Aqui entra só o que muda para quem visita ou para quem cuida do site.

## Não lançado

Nada por enquanto.

## v29 · 25/12/2026

### Novidades

- Cada categoria de temas tem o seu endereço, como `/temas/passeios`, `/temas/festas` e `/temas/mesa-e-casa`. O link abre o catálogo já na categoria, e o endereço muda quando a pessoa escolhe outra. `/temas` continua mostrando todas.

### Mudanças

- O tema **Lavanda** passou de Festas para Mesa e casa.

## v28 · 25/12/2026

### Novidades

- Tema **Lavanda**, para ocasiões especiais, na categoria Festas: o bule serve o chá, um biscoito mergulha na xícara, e a carta sobe entre as flores que se abrem. Tem papel, envelope, cera, carimbo e animação próprios.

### Mudanças

- **Chocolate e céu** agora é **Chocolate e caramelo**. Saíram a nuvem e o azul: quadradinhos de chocolate e de caramelo pulam na caneca, e a carta sobe do chantili. O papel Calda de caramelo e o envelope Chocolate com caramelo também perderam o azul.
- **Café, matcha e céu** agora é **Matcha**, e a xícara de café da cena virou uma xícara de matcha.
- **Boletos:** saíram as faixas de vapor. A xícara vai para o lado, e as contas saem do meio.
- As cartas já enviadas com esses temas continuam abrindo, com o desenho novo.

## v27 · 25/12/2026

### Novidades

- Três temas novos em Mesa e casa, feitos a partir das cartas animadas da P.S. escrito com cuidado, cada um com papel, carimbo e animação próprios:
  - **Caramelo:** o fio de caramelo cai da colher, vira cera, e o sinete marca o lacre.
  - **Xícara:** a marca de café deixada no envelope roda, ganha tinta e vira carimbo. Depois a carta vira e mostra o lacre.
  - **Boletos:** o vapor do café sopra as contas para longe, e a carta estava embaixo delas.
- Dois envelopes novos, Céu com café e Caramelo com café, que servem para qualquer carta. Nas três animações, o envelope, a cera e o carimbo são os que a pessoa escolheu.

### Mudanças

- **Página de temas mais leve:** o envelope de cada cartão só é desenhado quando chega perto da tela. Ao abrir no celular, a página passou de cerca de 75 mil para menos de 20 mil elementos.

## v26 · 25/12/2026

### Mudanças

- **Percurso pelos temas:** o botão "Ver todas as animações" agora abre a linha das categorias, ao lado de "Todos", "Mesa e casa" e as outras. No celular ele se chama "Animações" e continua à vista enquanto a pessoa rola a página.
- O tema **Boteco** passou de Mesa e casa para a categoria Passeios.

## v25 · 25/12/2026

### Novidades

- **Quem recebe pode salvar a carta:** no fim da leitura há dois botões, "Salvar em PDF" e "Salvar com a animação (.html)". Funcionam também na carta aberta pelo arquivo baixado.

## v24 · 24/12/2026

### Novidades

- **Percurso pelos temas:** na página de temas, o botão "Ver todas as animações em sequência" mostra um tema depois do outro, com a animação e o modelo da carta. Dá para pausar, voltar ao anterior, repetir, pular para o próximo e ir direto para a carta com aquele tema. Com uma categoria escolhida, o percurso passa só por ela.
- O percurso mostra a carta que a pessoa está escrevendo ou, se ainda não há nada escrito, uma carta de exemplo. Ver o percurso não muda a carta nem o rascunho.

### Mudanças

- Os seis temas da categoria **Ateliê** foram para as categorias que já existiam, e a Ateliê saiu: Chocolate e céu e Café, matcha e céu em Mesa e casa; Rosa antigo em Amor e saudade; Ameixa e pistache, Pitanga madura e Pitangueira em Jardim e quintal.

### Para quem cuida do site

- Tema novo entra no percurso sozinho, na ordem da página de temas.
- Teste novo, `testes/percurso.py`: confere os controles no computador e no celular e se a pausa para tudo em cada tema.

## v23 · 24/12/2026

### Novidades

- Categoria **Ateliê**, com seis temas feitos a partir das propostas de marca do P.S. escrito com cuidado. Cada um tem papel, carimbo, cor de lacre e animação próprios:
  - **Chocolate e céu:** o vapor do chocolate quente vira nuvem, chove caramelo e a carta desce do céu até o chantili.
  - **Café, matcha e céu:** o matcha é batido na tigela e a carta sobe da espuma.
  - **Rosa antigo:** a fita da caixa de lembranças se solta, a tampa abre e a carta sai entre pétalas secas.
  - **Ameixa e pistache:** a ameixa cai do galho, quica no pistache, e a casca se abre com a carta dentro.
  - **Pitanga madura:** a pitanga passa de verde a laranja, vermelha e quase roxa, cai na tigela de suco, e a carta salta do respingo.
  - **Pitangueira:** as flores brancas viram pitangas, e um sabiá-laranjeira traz a carta e leva uma fruta.
- Cinco envelopes novos (Chocolate com caramelo, Matcha latte, Ameixa com pistache, Pitanga madura e Folha de pitangueira) e sete cores de lacre (Caramelo, Azul-céu, Rosa antigo, Ameixa, Rosa seco, Pitanga e Pitanga roxa), que servem para qualquer carta.

## v22 · 24/12/2026

### Novidades

- **Aviso antes de perder a carta:** fechar ou recarregar a página com uma carta que ainda não foi copiada, compartilhada, baixada nem guardada como rascunho pede confirmação.
- **Aviso de carta em branco:** finalizar sem ter escrito nada pede um segundo toque.
- Cada tela tem o seu título na aba do navegador, e o PDF já sugere o nome "Carta para Ana".

### Correções

- **Celular deitado:** quem recebia a carta não via o desenho nem os botões. Agora o convite fica à esquerda e o desenho à direita, em todos os temas. Em notebooks de tela baixa, os botões também não saem mais da tela.
- **Prévia de um tema** não troca mais o papel, a letra e as outras escolhas da carta que a pessoa estava escrevendo.
- **"Voltar" na página de temas** leva ao editor quando a pessoa veio dele. Antes, levava sempre ao início.
- **Resgatar uma carta** aceita a mensagem inteira colada, com texto ou pontuação em volta do link.
- A caixa "Guardar rascunho" desmarcada aparecia toda escura, como se estivesse marcada.
- Ao ver a carta pronta "como quem recebe", o botão de volta dizia "Voltar para a edição", mas voltava para a carta pronta.
- Depois de baixar a carta, a mensagem diz o nome do arquivo e onde procurar.

### Para quem cuida do site

- Teste novo, `testes/usabilidade.py`: usa o site como uma pessoa, do começo ao fim, no computador e no celular. Roda no GitHub a cada envio e pull request.

## v21 · 23/12/2026

### Novidades

- **Café com bolo** tem animação própria: o bolo vira um gato, que se levanta, anda e mostra a carta que estava embaixo dele. As cartas já enviadas continuam com a animação antiga.

### Mudanças

- O tema **Biblioteca** passou para a categoria Passeios. O carimbo do papel diz "Biblioteca Carta Animada" e mostra a data no formato dd/mm/aaaa.

### Correções

- **Entrega da Matilde:** em telas largas, uma segunda Matilde aparecia parada à direita. Agora ela pula da moita, deixa a carta, volta para o esconderijo e espia.

### Bastidores

- A montagem de teste da Cloudflare, que falhava em toda branch, tem agora a configuração que faltava.

## v20 · 23/12/2026

### Novidades

- Tema **Ano-novo**, na categoria Festas: numa laje à noite, a rolha voa, os fogos estouram e a carta desce do maior deles, entre confetes. Vem com papel, carimbo e animação próprios.

### Correções

- Na página de temas, depois da prévia da animação, a página volta ao tema em que a pessoa tocou, e não ao começo da lista. Vale para o botão "Voltar aos temas" e para o voltar do navegador.

### Bastidores

- Teste automático da volta ao tema (`testes/volta.py`).

## v19 · 23/12/2026

### Acessibilidade

- Textos difíceis de ler ficaram mais nítidos: os links do fim da página inicial, os títulos das etapas em "Escrever", a palavra BRASIL no selo, a dica na abertura e a data dos termos.
- Cores ajustadas para o texto contrastar com o fundo nos temas Clássico, Primavera, Unicórnio, Verão, Cerrado · entardecer, Sítio e Gatinhas.

### Segurança

- Cabeçalhos de segurança enviados pela Cloudflare: nenhum outro site pode mostrar o Carta animada dentro de uma moldura, e câmera, microfone e localização ficam desligados.

### Bastidores

- Testes automáticos de segurança, de acessibilidade, de medidas e das cartas já enviadas, que rodam no GitHub a cada envio.
- Avaliação de maturidade (`MATURIDADE.md`) e este registro de mudanças.

## v18 · 23/12/2026

Primeira versão publicada pelo GitHub. Reúne tudo o que mudou desde a v12.

### Novidades

- 69 temas em 11 categorias, entre eles os seis biomas brasileiros, jardim e quintal, magia, passeios e os 12 signos do zodíaco, cada um com sua animação.
- Papéis, carimbos e envelopes novos para acompanhar os temas.
- Página 404 animada, com o vira-lata caramelo.
- Nome de quem recebe em destaque na abertura.
- O nome entra sozinho na saudação ("Querida" vira "Querida Ana,"), com uma caixinha para desligar.

### Melhorias

- Celular: carta com letra maior e folha mais larga, título da abertura em uma linha, página de temas compacta e botão "Ver a prévia" fixo.
- Escrever: as listas ficam recolhidas e mostram a escolha atual, com o botão "Trocar".
- Rodapé: tudo junto no centro no computador e em duas colunas no celular.
- Animações refeitas: carteiro, unicórnio, yin-yang, gato-do-mato, aniversário, verão passado, recomeço, outono e inverno. A chuva ficou mais nítida, e o pombo voa para a frente.

### Correções

- Um carimbo aparecia solto no tema Pergaminho antigo.
- Endereços com barra no final (`/temas/`) abrem a tela certa.

## v12 · dezembro de 2026

Versão que estava no ar antes do repositório. Está guardada em `oficina/base/v12.html`, e os testes conferem se as cartas feitas nela continuam abrindo.
