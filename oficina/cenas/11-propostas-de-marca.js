/* ---- Temas das propostas de marca: avião, matcha, caixa de lembranças e lacre ---- */
Object.assign(CENAS, {
  /* Chocolate e céu: o avião decola, some no céu e volta para soltar a carta de paraquedas */
  aviaocorreio:{
    rotulo:'Ligar o avião do correio', dica:'Toque no avião: tem carta a bordo.', folga:44,
    desenhar(){
      const nuvem = (x, y, l, c = '#eef5fb', s = '#c9e2f8') => bitmap(quadro(l, 8).el(l*.28, 5, l*.18, 2.2, 'n').el(l*.5, 3.6, l*.2, 3.2, 'n').el(l*.72, 5, l*.18, 2, 'n').r(0, 6, l, 2, '.').r(Math.round(l*.1), 6, Math.round(l*.8), 1, 's').rows, {n:c, s}, x, y);
      const nuvens = repete(58, (x, i) => nuvem(x + 6, -6 + i % 2*5, 22) + nuvem(x + 36, 2 + i % 3*2, 15, '#dcedfb', '#b9d9f6'));
      /* serra ao longe, em dois tons de azul, e o campo com faixas de plantação */
      let serra = ''; for (let x = -160; x < 240; x++) { const a = 9 + Math.round(3*Math.sin(x/11) + 2*Math.sin(x/5 + 1)), b = 5 + Math.round(2*Math.sin(x/8 + 2) + 1.5*Math.sin(x/3.7)); serra += ret(x, 24 - a, 1, a, '#7fb4e2') + ret(x, 24 - b, 1, b, '#6299cc'); }
      const campo = chaoLargo(24, 10, '#a8683a') + chaoLargo(24, 1, '#d9924a') + repete(10, (x, i) => ret(x + i % 3, 25, 4, 1, '#c07d42')) + chaoLargo(27, 5, '#6b4030') + chaoLargo(27, 1, '#855340') + repete(12, x => ret(x, 29, 6, 1, '#eef5fb')) + chaoLargo(32, 2, '#a8683a');
      /* galpão do correio e biruta */
      const galpao = quadro(23, 17).r(2, 6, 19, 10, 'p').r(1, 5, 21, 1, 't').r(3, 4, 17, 1, 't').r(5, 3, 13, 1, 't').r(8, 2, 7, 1, 't').r(6, 10, 11, 6, 'e').r(6, 12, 11, 1, 'f').r(6, 14, 11, 1, 'f').r(8, 6, 7, 3, 'w').p(8, 6, 'c').p(9, 7, 'c').p(10, 7, 'c').p(11, 8, 'c').p(12, 7, 'c').p(13, 7, 'c').p(14, 6, 'c').borda('o');
      const biruta = ret(77, 9, 1, 16, '#4a2a1f') + `<g class="cs-vento">${ret(78, 9, 3, 4, '#d9924a')}${ret(81, 9, 3, 4, '#eef5fb')}${ret(84, 10, 3, 3, '#d9924a')}${ret(87, 10, 2, 2, '#eef5fb')}</g>`;
      const aviao = quadro(42, 23)
        /* asa de baixo, corpo, leme e nariz */
        .r(9, 10, 22, 6, 'c').r(4, 10, 6, 4, 'c').r(2, 10, 3, 2, 'c').r(30, 10, 4, 6, 'n').p(33, 10, '.').p(33, 15, '.')
        .r(2, 4, 4, 6, 'n').r(3, 3, 3, 1, 'n').r(0, 11, 7, 2, 'w').vol('c', 'C', 's').vol('n', 'N', 'm')
        .r(10, 13, 20, 1, 'w').r(12, 13, 3, 1, 'n').r(18, 13, 3, 1, 'n').r(24, 13, 3, 1, 'n')
        /* piloto de óculos e cachecol */
        .r(12, 6, 4, 4, 'p').r(12, 5, 4, 2, 'k').r(15, 7, 2, 1, 'a').r(8, 9, 5, 1, 'n').r(6, 8, 3, 1, 'n')
        /* asas e montantes */
        .r(18, 3, 1, 12, 'k').r(28, 3, 1, 12, 'k').r(15, 1, 17, 3, 'w').r(14, 16, 17, 2, 'w').r(16, 2, 3, 1, 'z').r(28, 2, 3, 1, 'z')
        .r(24, 18, 1, 2, 'k').el(24, 20, 1.6, 1.6, 'k').p(24, 20, 'w').r(4, 14, 1, 2, 'k').borda('o');
      const cores = {c:'#7a4a34', C:'#a56f50', s:'#5a3425', n:'#d9924a', N:'#f2c48f', m:'#a3662b', w:'#eef5fb', z:'#9ccbf2', p:'#e8b98f', k:'#4a2a1f', a:'#9ccbf2', o:'#2b1710'};
      const helice = ret(36, 7, 1, 12, '#2b1710') + ret(35, 12, 1, 2, '#2b1710');
      const giro = `<g opacity=".6">${ret(36, 5, 1, 16, '#eef5fb')}</g>` + ret(35, 12, 1, 2, '#2b1710') + ret(36, 9, 1, 3, '#c9e2f8') + ret(36, 15, 1, 3, '#c9e2f8');
      const panos = bitmap(quadro(17, 9).el(8, 6, 6.6, 5, 'd').r(0, 7, 17, 2, '.').r(5, 1, 1, 6, 'w').r(11, 1, 1, 6, 'w').r(6, 1, 5, 6, 'w').vol('d', 'D', 'd').borda('o').rows, {d:'#d9924a', D:'#f2c48f', w:'#eef5fb', o:'#4a2a1f'}, 0, 0);
      const cordas = [[1, 8, 6, 13],[15, 8, 10, 13]].map(([a, b, c, d]) => bitmap(quadro(17, 15).lin(a, b, c, d, 'k').rows, {k:'#4a2a1f'}, 0, 0)).join('');
      return nuvens + serra + bitmap(galpao.rows, {p:'#eef5fb', t:'#4a2a1f', e:'#7a4a34', f:'#5a3425', w:'#d9924a', c:'#4a2a1f', o:'#2b1710'}, -6, 9) + biruta + campo
        + `<g id="cs-para" visibility="hidden" style="transform:translate(32px,-30px)">${cordas}${panos}${cartinha(5, 12)}</g>`
        + `<g id="cs-aviao" style="transform:translate(22px,7px)"><g id="cs-bico">${bitmap(aviao.rows, cores, 0, 0)}<g id="cs-helice">${helice}</g><g id="cs-giro" visibility="hidden">${giro}</g></g></g>`
        + Array.from({length:8}, (_, i) => `<g class="cs-po" opacity="0">${ret(0, 0, 2 + i % 2, 2, i % 2 ? '#eef5fb' : '#d9b08a')}</g>`).join('');
    },
    async abrir({ok, T, brilho, todos, fora}){
      const g = $('cs-aviao'), bico = $('cs-bico'), p = $('cs-para'); bico.style.transformOrigin = '18px 20px'; bico.style.transformBox = 'view-box';
      /* a hélice pega no tranco e a poeira levanta */
      $('cs-giro').setAttribute('visibility', 'visible'); let liga = true;
      const helice = setInterval(() => $('cs-helice').setAttribute('visibility', (liga = !liga) ? 'visible' : 'hidden'), 70);
      todos('.cs-po').forEach((e, i) => anim(e, [{opacity:.9, transform:T(24 - i, 25)},{opacity:0, transform:T(10 - i*3, 20 - i % 4*2)}], {duration:700, delay:i*110, easing:'steps(7)'}));
      await ok(anim(g, [{transform:T(22, 7)},{transform:T(22, 6.5)},{transform:T(22, 7)}], {duration:140, iterations:5, easing:'steps(2)'}));
      /* corre na pista, levanta o nariz e some à direita */
      const longe = 84 + fora;
      anim(bico, [{transform:'rotate(0deg)'},{transform:'rotate(0deg)', offset:.3},{transform:'rotate(-12deg)', offset:.5},{transform:'rotate(-12deg)'}], {duration:1500});
      await ok(anim(g, [{transform:T(22, 7)},{transform:T(40, 7), offset:.35},{transform:T(longe, -14)}], {duration:1500, easing:'cubic-bezier(.5,0,.8,.7)'}));
      await wait(260);
      /* volta pela esquerda, mais alto, e solta a carta bem no meio */
      anim(bico, [{transform:'rotate(0deg)'},{transform:'rotate(0deg)'}], {duration:1});
      const volta = anim(g, [{transform:T(-44 - fora, -4)},{transform:T(21, -9), offset:.5},{transform:T(longe, -14)}], {duration:2600});
      await wait(1250); brilho(41, 6, ['#ffffff','#f2c48f','#d9924a']); p.setAttribute('visibility', 'visible');
      /* o paraquedas abre e desce balançando */
      await ok(anim(p, [{transform:T(38, 5, .3, .3)},{transform:T(32, 0)}], {duration:260, easing:'steps(4)'}));
      await ok(anim(p, [{transform:T(32, 0)},{transform:T(28, 3), offset:.28},{transform:T(35, 6), offset:.6},{transform:T(32, 10)}], {duration:2200, easing:'steps(26)'}));
      await ok(volta); clearInterval(helice); brilho(40, 24, ['#ffffff','#f2c48f','#9ccbf2']); await wait(260);
    }
  },

  /* Café, matcha e céu: o matcha espuma na tigela e a carta sobe da espuma */
  matchabatido:{
    rotulo:'Bater o matcha', dica:'Toque na tigela para bater o matcha.', folga:46,
    desenhar(){
      /* janela larga com o céu, balcão de café e um jogo americano de palha */
      const janela = repete(80, x => ret(x + 6, -5, 68, 22, '#4a2c21') + ret(x + 7, -4, 66, 20, '#a9cbea') + ret(x + 7, 8, 66, 8, '#c4dcf2') + ret(x + 12, 1, 9, 2, '#eef4fa') + ret(x + 14, 0, 5, 1, '#eef4fa') + ret(x + 58, 4, 11, 2, '#eef4fa') + ret(x + 60, 3, 6, 1, '#eef4fa')
        + ret(x + 28, -4, 1, 20, '#4a2c21') + ret(x + 51, -4, 1, 20, '#4a2c21') + ret(x + 5, 16, 70, 2, '#7a5141') + ret(x + 5, 16, 70, 1, '#9b6f5b'));
      const morro = repete(80, x => { let o = ''; for (let k = 0; k < 66; k++) { if (k === 21 || k === 44) continue; const h = 3 + Math.round(1.6*Math.sin(k/7) + 1.2*Math.sin(k/3 + 2)); o += ret(x + 7 + k, 16 - h, 1, h, k % 5 < 2 ? '#8fa557' : '#a3b86c'); } return o; });
      const balcao = chaoLargo(23, 11, '#5f3a2c') + chaoLargo(23, 1, '#8a5c48') + chaoLargo(24, 1, '#734837') + repete(22, (x, i) => ret(x + i % 3*4, 27 + i % 2*3, 9, 1, '#4f2f23'));
      const palha = ret(17, 27, 46, 3, '#a3b86c') + ret(17, 27, 46, 1, '#c3d392') + repete(4, x => x >= 17 && x < 62 ? ret(x, 28, 1, 2, '#8a9f55') : '');
      /* lata de chá e xícara de café */
      const lata = bitmap(quadro(15, 17).r(2, 5, 11, 11, 'v').r(1, 2, 13, 3, 't').vol('v', 'V', 's').r(4, 8, 7, 5, 'w').p(7, 9, 'v').r(6, 10, 3, 1, 'v').p(7, 11, 's').borda('o').rows, {v:'#4f6b2e', V:'#7f9a4e', s:'#3a5020', t:'#a3b86c', w:'#eef4fa', o:'#2b1a14'}, 2, 9);
      const xic = bitmap(quadro(17, 11).r(2, 2, 10, 6, 'w').r(3, 8, 8, 1, 'w').r(12, 3, 2, 1, 'w').r(13, 4, 1, 2, 'w').r(12, 6, 2, 1, 'w').vol('w', 'W', 's').r(3, 2, 8, 1, 'k').r(2, 5, 10, 1, 'w').borda('o').rows, {w:'#a9cbea', W:'#dcebf8', s:'#7fa9cf', k:'#4a2c21', o:'#2b1a14'}, 65, 16);
      const vapor = [0, 1].map(i => `<g class="cs-vapor" style="--i:${i}">${ret(69 + i*4, 13 - i, 1, 2, '#ffffff')}${ret(70 + i*4, 11 - i, 1, 2, '#ffffff')}</g>`).join('');
      /* tigela: a boca atrás, o chá e a carta no meio, e a frente por cima de tudo */
      const boca = quadro(33, 11).el(16, 5, 14, 3.6, 'd').borda('o');
      const cha = bitmap(quadro(33, 11).el(16, 6, 12, 2.4, 'm').rows, {m:'#7f9650'}, 24, 8);
      const espuma = bitmap(quadro(33, 11).el(16, 5.4, 12.4, 2.7, 'e').r(8, 5, 2, 1, 'l').r(14, 4, 3, 1, 'l').r(21, 6, 3, 1, 'l').r(12, 7, 2, 1, 'l').r(24, 4, 1, 1, 'l').r(18, 5, 1, 1, 'm').r(10, 6, 1, 1, 'm').r(22, 5, 1, 1, 'm').rows, {e:'#a9c26a', l:'#d6e6a8', m:'#8fa850'}, 24, 8);
      const q = quadro(33, 19); for (let y = 0; y < 14; y++) { const l = Math.round(14.4*Math.sqrt(1 - (y/15.5)**2)); q.r(16 - l, y + 1, l*2 + 1, 1, 'b'); }
      for (let x = 0; x < 33; x++) { const c = Math.round(3.4*Math.sqrt(Math.max(0, 1 - ((x - 16)/13.6)**2))); q.r(x, 0, 1, 1 + c, '.'); }
      q.r(11, 15, 11, 2, 'b').vol('b', 'B', 's'); q.r(6, 8, 3, 1, 'f').r(12, 9, 6, 1, 'f').r(21, 8, 5, 1, 'f').r(9, 11, 4, 1, 'f').r(18, 12, 4, 1, 'f').borda('o');
      const tc = {b:'#eef4fa', B:'#ffffff', s:'#b9cbdc', f:'#a9cbea', d:'#c9d6e2', o:'#2b1a14'};
      /* chasen: o batedor de bambu */
      const bat = quadro(13, 21).r(4, 1, 5, 7, 'b').r(4, 8, 5, 1, 'k').r(3, 9, 7, 3, 'b').r(2, 12, 9, 6, 'b').vol('b', 'B', 's'); for (const x of [3, 5, 7, 9]) bat.r(x, 12, 1, 7, 's'); for (const x of [2, 4, 6, 8, 10]) bat.r(x, 18, 1, 1, 'b'); bat.r(6, 1, 1, 7, 's').borda('o');
      return janela + morro + balcao + palha + lata + xic + vapor
        + bitmap(boca.rows, tc, 24, 8) + cha + `<clipPath id="cs-tona"><rect x="-10" y="-90" width="100" height="104"/></clipPath><g id="cs-espuma" opacity="0">${espuma}</g>`
        + `<g clip-path="url(#cs-tona)">${cartinha(37, 15, true)}<g id="cs-chasen" style="transform:translate(35px,-5px)">${bitmap(bat.rows, {b:'#e3c98f', B:'#f6e6ba', s:'#b9975a', k:'#4a2c21', o:'#2b1a14'}, 0, 0)}</g></g>`
        + bitmap(q.rows, tc, 24, 12) + Array.from({length:14}, (_, i) => `<g class="cs-bolha" opacity="0">${ret(0, 0, i % 3 ? 1 : 2, i % 3 ? 1 : 2, ['#a3b86c','#d6e6a8','#ffffff'][i % 3])}</g>`).join('');
    },
    async abrir({ok, T, brilho, todos, topo}){
      const b = $('cs-chasen'), e = $('cs-env'), r = dado(14);
      /* o batedor mergulha e vai e vem, cada vez mais depressa; a espuma aparece aos poucos */
      await ok(anim(b, [{transform:T(35, -5)},{transform:T(35, -8), offset:.45},{transform:T(35, -5)}], {duration:520, easing:'steps(8)'}));
      anim($('cs-espuma'), [{opacity:0},{opacity:.35, offset:.35},{opacity:1}], {duration:1900, easing:'steps(8)'});
      todos('.cs-bolha').forEach((p, i) => { const x = Math.round(29 + r()*23), l = r() < .5 ? -1 : 1; anim(p, [{opacity:0, transform:T(x, 12)},{opacity:1, transform:T(x + l, 9), offset:.3},{opacity:0, transform:T(x + l*3, Math.round(2 - r()*5))}], {duration:900, delay:300 + i*120, easing:'steps(8)'}); });
      for (const d of [300, 260, 220, 190, 170, 150, 150, 150]) await ok(anim(b, [{transform:T(35, -5)},{transform:T(29, -5), offset:.25},{transform:T(35, -4), offset:.5},{transform:T(41, -5), offset:.75},{transform:T(35, -5)}], {duration:d, easing:'steps(6)'}));
      /* sai por cima da tela e a carta sobe da espuma */
      await ok(anim(b, [{transform:T(35, -5)},{transform:T(36, -10), offset:.35},{transform:T(46, -topo - 24)}], {duration:800, easing:'steps(16)'}));
      brilho(40, 11, ['#d6e6a8','#ffffff','#a9cbea']); e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:'translateY(0)'},{transform:'translateY(-12px)', offset:.75},{transform:'translateY(-11px)'}], {duration:1000, easing:'steps(13)'}));
      brilho(40, 6, ['#ffffff','#a9cbea','#a3b86c']); await wait(420);
    }
  },

  /* Rosa antigo: a fita se solta, a tampa abre e a carta estava guardada entre pétalas secas */
  caixalembrancas:{
    rotulo:'Abrir a caixa de lembranças', dica:'Puxe a fita da caixa de lembranças.', folga:34,
    desenhar(){
      /* papel de parede listrado com florzinhas */
      const parede = ret(-400, -3, 880, 27, '#c08080') + repete(16, (x, i) => ret(x, -3, 8, 27, '#c98b8b') + [2, 10, 18].map((y, k) => ret(x + 11, y + (i % 2)*3, 3, 1, '#dba9a6') + ret(x + 12, y - 1 + (i % 2)*3, 1, 3, '#dba9a6') + (k === 1 ? '' : ret(x + 12, y + 2 + (i % 2)*3, 1, 2, '#a3a078'))).join(''));
      const rodameio = chaoLargo(-4, 1, '#f7ecea') + chaoLargo(-3, 1, '#a5686a');
      /* cômoda com toalhinha de renda */
      const comoda = chaoLargo(24, 10, '#4a2c21') + chaoLargo(24, 1, '#7a5141') + chaoLargo(25, 1, '#5f3a2c') + repete(40, x => ret(x, 28, 34, 6, '#5a3729') + ret(x, 28, 34, 1, '#6e4636') + ret(x + 15, 30, 4, 2, '#a3b86c'));
      const renda = ret(12, 24, 56, 2, '#f7ecea') + repete(4, x => x >= 12 && x < 68 ? ret(x, 26, 4, 1, '#f7ecea') + ret(x + 1, 27, 2, 1, '#f7ecea') + ret(x + 1, 25, 1, 1, '#dba9a6') : '');
      /* vaso com rosas secas, porta-retrato e maço de cartas antigas */
      const vaso = quadro(23, 28).lin(6, 7, 10, 17, 'g').lin(11, 4, 11, 17, 'g').lin(17, 8, 12, 17, 'g').r(7, 12, 2, 1, 'v').r(14, 13, 2, 1, 'v').r(12, 9, 2, 1, 'v');
      vaso.r(8, 17, 7, 2, 'b').r(7, 19, 9, 6, 'b').r(8, 25, 7, 1, 'b').vol('b', 'B', 's').r(7, 21, 9, 1, 'v');
      for (const [x, y] of [[5, 6],[11, 3],[17, 7]]) vaso.el(x, y, 2.8, 2.5, 'r').p(x - 1, y - 1, 'R').p(x, y - 1, 'R').p(x + 1, y, 'q').p(x, y + 1, 'q').p(x - 2, y, 'R'); vaso.borda('o');
      const quadrinho = bitmap(quadro(15, 17).r(1, 1, 13, 15, 'm').r(3, 3, 9, 11, 'f').vol('m', 'M', 's').el(7, 7, 1.5, 1.8, 'k').r(6, 9, 3, 1, 'k').r(5, 11, 5, 3, 'a').r(4, 12, 7, 2, 'a').r(6, 5, 3, 1, 'a').r(5, 5, 1, 3, 'a').r(9, 5, 1, 3, 'a').borda('o').rows, {m:'#a3b86c', M:'#c9d99c', s:'#7f9650', f:'#ead2b8', k:'#8a5f4c', a:'#6e4636', o:'#2b1a14'}, 63, 8);
      const maco = bitmap(quadro(17, 9).r(2, 6, 13, 2, 'a').r(1, 4, 13, 2, 'b').r(2, 2, 13, 2, 'a').r(7, 2, 2, 6, 'f').r(6, 1, 1, 1, 'f').r(9, 1, 1, 1, 'f').borda('o').rows, {a:'#f0dfca', b:'#dcc3a6', f:'#c98b8b', o:'#2b1a14'}, 74, 17);
      /* caixa de madeira clara, forrada por dentro, com a fita de cetim */
      const cc = {m:'#8a5f4c', M:'#b98a72', s:'#6b4535', d:'#3a2219', o:'#2b1a14', r:'#c98b8b', R:'#e6b8b4', q:'#a5686a', v:'#a3b86c', V:'#dce5c3', w:'#f7ecea'};
      const fundo = quadro(35, 7).r(2, 1, 31, 5, 'd').r(4, 2, 27, 1, 'q').borda('o');
      const corpo = quadro(35, 15).r(2, 1, 31, 13, 'm').vol('m', 'M', 's').r(4, 5, 27, 1, 's').r(4, 9, 27, 1, 's').r(9, 3, 1, 1, 'M').r(24, 7, 3, 1, 'M').r(6, 11, 4, 1, 'M').r(12, 4, 11, 7, 'w').r(13, 5, 9, 5, 'V').p(17, 6, 'r').r(16, 7, 3, 1, 'r').p(17, 8, 'v').p(16, 9, 'v').borda('o');
      const tampa = quadro(39, 8).r(2, 3, 35, 4, 'm').r(3, 2, 33, 1, 'm').r(5, 1, 29, 1, 'm').vol('m', 'M', 's').r(6, 4, 8, 1, 's').r(24, 4, 9, 1, 's').borda('o');
      /* o lado de dentro da tampa, forrado de tecido florido, que aparece quando ela abre para trás */
      const forro = quadro(37, 15).r(1, 1, 35, 13, 'm').vol('m', 'M', 's').r(3, 3, 31, 9, 'w'); for (let x = 5; x < 33; x += 4) forro.r(x, x % 8 === 5 ? 5 : 8, 2, 2, 'r').p(x + 1, x % 8 === 5 ? 7 : 10, 'v'); forro.borda('o');
      const fita = bitmap(quadro(39, 25).r(9, 7, 3, 14, 'v').r(11, 7, 1, 14, 'g').r(9, 2, 3, 5, 'v').r(11, 2, 1, 5, 'g').rows, {v:'#a3b86c', g:'#7f9650'}, 20, 5);
      const laco = bitmap(quadro(17, 10).el(4, 4, 3, 2.4, 'v').el(12, 4, 3, 2.4, 'v').r(3, 4, 2, 1, 'g').r(12, 4, 2, 1, 'g').lin(7, 5, 4, 8, 'v', 2).lin(8, 5, 11, 8, 'v', 2).r(7, 3, 3, 3, 'g').borda('o').rows, {v:'#c0cf98', g:'#7f9650', o:'#3a4a22'}, 22, 0);
      const petalas = Array.from({length:18}, (_, i) => `<g class="cs-pet" opacity="0">${ret(0, 0, 2, 1, ['#f0c9c6','#a5686a','#f7ecea'][i % 3])}${ret(i % 2, 1, 1, 1, ['#dba9a6','#8a5052','#dce5c3'][i % 3])}</g>`).join('');
      return parede + rodameio + comoda + renda + bitmap(vaso.rows, {g:'#6b7348', v:'#a3b86c', b:'#f7ecea', B:'#ffffff', s:'#d9b9b4', r:'#a85c62', R:'#e2a9a7', q:'#7c3d45', o:'#2b1a14'}, -3, -3) + quadrinho + maco
        + `<g id="cs-forro" visibility="hidden" style="transform-box:view-box;transform-origin:40px 11px">${bitmap(forro.rows, cc, 21, -4)}</g>` + bitmap(fundo.rows, cc, 22, 9) + `<clipPath id="cs-boca"><rect x="-10" y="-90" width="100" height="102"/></clipPath><g clip-path="url(#cs-boca)">${cartinha(36, 13, true)}</g>` + bitmap(corpo.rows, cc, 22, 11)
        + `<g id="cs-tampa">${bitmap(tampa.rows, cc, 20, 6)}</g><g id="cs-fita">${fita}</g><g id="cs-laco">${laco}</g>` + petalas;
    },
    async abrir({ok, T, brilho, todos}){
      const tampa = $('cs-tampa'), fita = $('cs-fita'), laco = $('cs-laco'), e = $('cs-env'), r = dado(27);
      /* o laço se desfaz e a fita escorrega para a cômoda */
      await ok(anim(laco, [{transform:T(0, 0)},{transform:T(-1, -1), offset:.3},{transform:T(1, 0), offset:.6},{transform:T(0, 0)}], {duration:420, easing:'steps(4)'}));
      anim(laco, [{opacity:1, transform:T(0, 0)},{opacity:1, transform:T(-7, 9), offset:.6},{opacity:0, transform:T(-10, 19)}], {duration:760, easing:'steps(12)'});
      await ok(anim(fita, [{opacity:1, transform:T(0, 0)},{opacity:1, transform:T(-3, 5), offset:.6},{opacity:0, transform:T(-4, 10)}], {duration:760, easing:'steps(10)'})); await wait(160);
      /* a tampa range e abre para trás: some de frente e mostra o forro */
      tampa.style.transformOrigin = '40px 12px'; tampa.style.transformBox = 'view-box';
      await ok(anim(tampa, [{transform:'translateY(0)'},{transform:'translateY(-1px)'},{transform:'translateY(0)'}], {duration:300, iterations:2, easing:'steps(2)'}));
      await ok(anim(tampa, [{transform:'translateY(0) scaleY(1)'},{transform:'translateY(-2px) scaleY(1)', offset:.3},{transform:'translateY(-2px) scaleY(.12)'}], {duration:520, easing:'steps(8)'})); tampa.setAttribute('visibility', 'hidden');
      const forro = $('cs-forro'); forro.setAttribute('visibility', 'visible'); await ok(anim(forro, [{transform:'scaleY(.12)'},{transform:'scaleY(1.08)', offset:.8},{transform:'scaleY(1)'}], {duration:420, easing:'steps(8)'}));
      /* pétalas secas voam lá de dentro */
      brilho(40, 10, ['#f7ecea','#f0c9c6','#dce5c3']);
      todos('.cs-pet').forEach((p, i) => { const x = Math.round(27 + r()*24), l = Math.round((r() - .5)*34), a = Math.round(-2 - r()*8); anim(p, [{opacity:0, transform:T(x, 11)},{opacity:1, transform:T(x + Math.round(l*.4), a), offset:.3},{opacity:1, transform:T(x + l, a + 11), offset:.75},{opacity:0, transform:T(x + l + 2, 25)}], {duration:2300 + r()*700, delay:i*55, easing:'steps(22)'}); });
      await wait(500); e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:'translate(0,0)'},{transform:'translate(-1px,-7px)', offset:.5},{transform:'translate(0,-13px)'}], {duration:1500, easing:'steps(15)'}));
      brilho(40, 3, ['#ffffff','#e6b8b4','#a3b86c']); await wait(620);
    }
  },

  /* Ameixa e pistache: a cera derrete na vela, pinga no envelope e recebe o carimbo */
  lacrederretido:{
    rotulo:'Derreter a cera do lacre', dica:'Toque na vela para lacrar a carta.', folga:30,
    desenhar(){
      const env = ENV_DEF[C.envelope] || ENV_DEF.areia, cera = CERA[C.cera];
      /* parede com prateleira de vidrinhos de tinta e ramos secos */
      const parede = repete(20, x => ret(x, -8, 1, 30, '#53304e'));
      const vidro = (x, c, l, h) => ret(x, 4 - h, 6, h, c) + ret(x, 4 - h, 1, h, l) + ret(x + 2, 2 - h, 2, 2, '#d9b08a') + ret(x + 1, 6 - h, 4, 2, '#f3f7ea', .85);
      const prat = repete(64, x => vidro(x + 4, '#8a5580', '#b98ab0', 5) + vidro(x + 12, '#7f9f4c', '#b5d67e', 6) + vidro(x + 20, '#b5788f', '#e9b8c9', 4) + ret(x + 50, -2, 4, 6, '#6b3f64') + ret(x + 54, -3, 3, 7, '#b5d67e') + ret(x + 57, -1, 4, 5, '#e9b8c9') + ret(x + 55, -1, 1, 3, '#7f9f4c')) + chaoLargo(4, 2, '#7d4a76') + chaoLargo(4, 1, '#a06c98') + chaoLargo(6, 1, '#351a31');
      const mesa = chaoLargo(20, 14, '#6b3f64') + chaoLargo(20, 1, '#a06c98') + chaoLargo(21, 1, '#7d4a76') + repete(26, (x, i) => ret(x + i % 2*5, 24 + i % 3*2, 11, 1, '#5d3557')) + chaoLargo(31, 3, '#53304e');
      /* vela no castiçal, com o halo de luz */
      const halo = [10, 7, 4].map(k => `<g opacity=".13">${bitmap(quadro(23, 23).el(11, 11, k, k, 'h').rows, {h:'#ffb870'}, 0, -7)}</g>`).join('');
      const vela = bitmap(quadro(17, 21).r(6, 4, 5, 11, 'v').r(5, 6, 1, 4, 'v').r(11, 5, 1, 6, 'v').vol('v', 'V', 's').r(8, 2, 1, 2, 'k').r(3, 15, 11, 2, 'd').r(5, 17, 7, 1, 'd').r(2, 18, 13, 2, 'd').vol('d', 'D', 'e').borda('o').rows, {v:'#f3f7ea', V:'#ffffff', s:'#c9d6b0', k:'#2a1227', d:'#d9a441', D:'#f7d98a', e:'#a3742a', o:'#2a1227'}, 3, 5);
      const chama = `<g id="cs-chama" style="transform-box:view-box;transform-origin:11px 7px"><g class="cs-vento">${bitmap(['..a..','..a..','.aba.','.bcb.','.bcb.','..b..'], {a:'#ff9a4a', b:'#ffd36a', c:'#fff6d8'}, 9, 1)}</g></g>`;
      /* envelope grande, deitado na mesa: é ele que voa no fim */
      let e = ret(0, 0, 27, 17, L) + ret(1, 1, 25, 15, env.e1) + ret(1, 15, 25, 1, env.e2) + ret(1, 1, 25, 1, '#ffffff', .4);
      for (let x = 1; x < 26; x++) { const y = 1 + Math.round((x < 13 ? x : 26 - x)*8/13); e += ret(x, 1, 1, y - 1, env.e3) + ret(x, y, 1, 1, L, .75); }
      for (let k = 1; k < 8; k++) e += ret(k, 16 - k*.8 | 0, 1, 1, L, .3) + ret(26 - k, 16 - k*.8 | 0, 1, 1, L, .3);
      const poca = rows => bitmap(rows, {c:cera, l:'#ffffff'}, 0, 0);
      const gota1 = quadro(27, 17).el(13, 9, 1.4, 1, 'c').rows, gota2 = quadro(27, 17).el(13, 9, 2.8, 2.2, 'c').rows, gota3 = quadro(27, 17).el(13, 9, 4, 3.4, 'c').p(9, 11, 'c').p(17, 7, 'c').p(16, 12, 'c').rows;
      const brilhinho = ret(11, 7, 2, 1, '#ffffff', .45) + ret(10, 8, 1, 1, '#ffffff', .45);
      const marca = brilhinho + `<g opacity=".6">${bitmap(['.x.x.','xxxxx','.xxx.','..x..'], {x:'#ffffff'}, 11, 8)}</g>`;
      const carta = `<g id="cs-env" style="transform:translate(27px,14px)">${e}<g class="cs-c1" visibility="hidden">${poca(gota1)}</g><g class="cs-c2" visibility="hidden">${poca(gota2)}${brilhinho}</g><g class="cs-c3" visibility="hidden">${poca(gota3)}${brilhinho}</g><g class="cs-c4" visibility="hidden">${poca(gota3)}<g opacity=".28">${bitmap(quadro(27, 17).el(13, 9, 2.6, 2, 'k').rows, {k:'#000000'}, 0, 0)}</g>${marca}</g></g>`;
      /* colher de cobre com a cera e o sinete de cabo torneado */
      const colher = `<g id="cs-colher" style="transform:translate(54px,23px)"><g id="cs-vira" style="transform-box:view-box;transform-origin:4px 4px">${bitmap(quadro(27, 9).r(8, 3, 14, 1, 'd').r(21, 2, 4, 3, 'm').r(1, 3, 8, 2, 'd').r(2, 5, 6, 1, 'd').vol('d', 'D', 'e').borda('o').rows, {d:'#d9a441', D:'#f7d98a', e:'#a3742a', m:'#8a5580', o:'#2a1227'}, 0, 0)}${ret(2, 3, 6, 1, cera)}${ret(3, 3, 2, 1, '#ffffff', .4)}</g></g>`;
      const sinete = `<g id="cs-sinete" style="transform:translate(68px,5px)">${bitmap(quadro(11, 19).el(5, 3, 2.6, 2, 'm').r(4, 5, 3, 2, 'm').el(5, 9, 2.2, 2.4, 'm').r(4, 11, 3, 1, 'm').vol('m', 'M', 'n').r(3, 12, 5, 2, 'd').r(2, 14, 7, 3, 'd').vol('d', 'D', 'e').borda('o').rows, {m:'#b5788f', M:'#e9b8c9', n:'#8a5570', d:'#d9a441', D:'#f7d98a', e:'#a3742a', o:'#2a1227'}, 0, 0)}</g>`;
      const pingos = [0, 1, 2, 3].map(() => `<g class="cs-pingo" opacity="0">${ret(0, 0, 1, 2, cera)}</g>`).join('');
      return parede + prat + mesa + halo + vela + chama + carta + sinete + pingos + colher;
    },
    async abrir({ok, T, brilho, todos}){
      const colher = $('cs-colher'), vira = $('cs-vira'), sinete = $('cs-sinete'), e = $('cs-env');
      const mostra = k => [1, 2, 3, 4].forEach(i => todos('.cs-c' + i).forEach(x => x.setAttribute('visibility', i === k ? 'visible' : 'hidden')));
      /* a colher vai até a chama, que cresce, e a cera derrete */
      await ok(anim(colher, [{transform:T(54, 23)},{transform:T(40, -6), offset:.5},{transform:T(7, -4)}], {duration:1000, easing:'steps(18)'}));
      anim($('cs-chama'), [{transform:'scale(1)'},{transform:'scale(1.15,1.3)'},{transform:'scale(1)'}], {duration:400, iterations:3, easing:'steps(4)'});
      await ok(anim(colher, [{transform:T(7, -4)},{transform:T(8, -4)},{transform:T(7, -4)}], {duration:300, iterations:4, easing:'steps(2)'})); brilho(11, 0, ['#ffe3a0','#ff9a4a','#ffffff']);
      /* vira em cima do envelope: quatro pingos, e a poça cresce */
      await ok(anim(colher, [{transform:T(7, -4)},{transform:T(39, 3)}], {duration:760, easing:'steps(16)'}));
      anim(vira, [{transform:'rotate(0deg)'},{transform:'rotate(-28deg)'}], {duration:300, easing:'steps(4)'}); await wait(260);
      const pingos = todos('.cs-pingo');
      for (let i = 0; i < 4; i++) { await ok(anim(pingos[i], [{opacity:1, transform:T(40, 9)},{opacity:1, transform:T(40, 21), offset:.95},{opacity:0, transform:T(40, 22)}], {duration:300, easing:'cubic-bezier(.5,0,1,.7)'})); mostra(Math.min(3, i + 1)); await wait(90); }
      anim(vira, [{transform:'rotate(-28deg)'},{transform:'rotate(0deg)'}], {duration:240, easing:'steps(3)'});
      anim(colher, [{transform:T(39, 3)},{transform:T(54, 23)}], {duration:700, easing:'steps(12)'});
      /* o sinete aperta, espera e solta: o lacre está pronto */
      await ok(anim(sinete, [{transform:T(68, 5)},{transform:T(48, -8), offset:.55},{transform:T(35, -4)}], {duration:900, easing:'steps(16)'}));
      await ok(anim(sinete, [{transform:T(35, -4)},{transform:T(35, 6)}], {duration:200, easing:'steps(4)'})); mostra(4);
      await ok(anim(e, [{transform:T(27, 14)},{transform:T(27, 15)},{transform:T(27, 14)}], {duration:220, easing:'steps(2)'})); await wait(380);
      await ok(anim(sinete, [{transform:T(35, 6)},{transform:T(35, -5), offset:.4},{transform:T(68, 5)}], {duration:800, easing:'steps(16)'}));
      brilho(40, 23, ['#e9b8c9','#b5d67e','#ffffff']);
      await ok(anim(e, [{transform:T(27, 14)},{transform:T(27, 10)},{transform:T(27, 11)}], {duration:460, easing:'steps(5)'})); await wait(320);
    }
  }
});
