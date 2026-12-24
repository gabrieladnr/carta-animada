/* ---- Temas das propostas de marca: chocolate, matcha, caixa de lembranças, ameixa e pitangas ---- */
/* pitanga: gomos arredondados e a coroinha embaixo. "v" verde, "l" de vez, "e" vermelha, "m" madura, quase roxa */
const PITANGA = {v:{c:'#8fb35a', C:'#cfe3a0', s:'#64873c'}, l:{c:'#f4a04b', C:'#ffd9a0', s:'#cf7526'}, e:{c:'#e85a47', C:'#ffa592', s:'#b3352a'}, m:{c:'#8a2a3f', C:'#d97a86', s:'#5a1a2b'}};
const pitanguinha = (x, y, cor, semCabo) => { const q = quadro(12, 12).el(3, 6, 1.7, 2.4, 'c').el(8, 6, 1.7, 2.4, 'c').el(5.5, 6, 2, 3, 'c').vol('c', 'C', 's').r(4, 4, 1, 5, 's').r(7, 4, 1, 5, 's').p(3, 4, 'C').p(5, 4, 'C').p(4, 10, 'f').p(7, 10, 'f').r(5, 9, 2, 1, 'f'); if (!semCabo) q.r(5, 0, 1, 3, 'f'); return bitmap(q.borda('o').rows, {...PITANGA[cor], f:'#5b8b50', o:'#2e0e16'}, x, y); };
const pitangona = cor => { const q = quadro(19, 20).el(3.6, 9.5, 2.6, 4.4, 'c').el(14.4, 9.5, 2.6, 4.4, 'c').el(7, 9.5, 2.4, 5.4, 'c').el(11, 9.5, 2.4, 5.4, 'c').vol('c', 'C', 's'); for (const [x, y, h] of [[5, 5, 9],[9, 4, 11],[13, 5, 9]]) q.r(x, y, 1, h, 's'); q.r(3, 6, 1, 4, 'C').r(6, 5, 2, 3, 'C').r(10, 5, 1, 3, 'C').p(6, 5, 'w').p(6, 6, 'w').r(9, 0, 1, 4, 'g').r(5, 16, 2, 2, 'f').r(8, 16, 3, 1, 'f').r(8, 17, 1, 1, 'f').r(12, 16, 2, 2, 'f').p(4, 17, 'f').p(14, 17, 'f'); return bitmap(q.borda('o').rows, {...PITANGA[cor], w:'#ffffff', g:'#5b8b50', f:'#5b8b50', o:'#2e0e16'}, 0, 0); };

Object.assign(CENAS, {
  /* Chocolate e céu: o vapor do chocolate quente vira nuvem, chove caramelo e a carta desce */
  chocolatenuvem:{
    rotulo:'Esquentar o chocolate', dica:'Toque na caneca e olhe para o céu.', folga:66,
    desenhar(){
      const nuvem = (x, y, l, c = '#eef5fb', s = '#c9e2f8') => bitmap(quadro(l, 8).el(l*.28, 5, l*.18, 2.2, 'n').el(l*.5, 3.6, l*.2, 3.2, 'n').el(l*.72, 5, l*.18, 2, 'n').r(0, 6, l, 2, '.').r(Math.round(l*.1), 6, Math.round(l*.8), 1, 's').rows, {n:c, s}, x, y);
      const ceu = repete(84, (x, i) => nuvem(x + 2, 1 + i % 2*2, 20) + nuvem(x + 58, -3, 24) + nuvem(x + 27, 9, 15, '#dcedfb', '#b9d9f6') + nuvem(x + 74, 11, 13, '#dcedfb', '#b9d9f6'));
      /* a mesa é uma barra de chocolate gigante, com calda de caramelo escorrendo */
      const barra = chaoLargo(22, 13, '#4a2a1f') + repete(16, x => ret(x + 1, 25, 14, 8, '#6b4030') + ret(x + 1, 25, 14, 1, '#8f5c44') + ret(x + 1, 25, 1, 8, '#8f5c44') + ret(x + 3, 27, 10, 4, '#7a4a37') + ret(x + 3, 30, 10, 1, '#5a3425') + ret(x + 14, 26, 1, 7, '#5a3425'));
      let calda = chaoLargo(21, 3, '#d9924a') + chaoLargo(21, 1, '#f2c48f');
      calda += repete(20, (x, i) => { const g = (a, l, h) => ret(x + a, 24, l, h, '#d9924a') + ret(x + a + 1, 24 + h, l - 2, 1, '#d9924a') + ret(x + a + l - 1, 24, 1, h, '#b9742f') + ret(x + a, 24, 1, Math.max(1, h - 1), '#f2c48f'); return g(1, 4, 3 + i % 3) + g(8, 3, 1 + i % 2) + g(14, 4, 2 + (i + 1) % 3*2); });
      /* barra mordida, com recheio de caramelo e papel azul-céu */
      const dc = {c:'#7a4a37', C:'#a56f50', s:'#5a3425', k:'#d9924a', K:'#f2c48f', b:'#6ba6da', B:'#c3dff6', w:'#eef5fb', o:'#2b1710'};
      const tablete = quadro(23, 19).r(3, 3, 15, 9, 'c').vol('c', 'C', 's').r(7, 3, 1, 9, 's').r(12, 3, 1, 9, 's').r(3, 7, 15, 1, 's'); [[3,3],[8,3],[13,3],[3,8],[8,8],[13,8]].forEach(([x, y]) => tablete.r(x, y, 3, 1, 'C'));
      tablete.r(15, 1, 5, 4, '.').r(17, 4, 2, 2, '.').r(14, 4, 1, 2, 'k').r(15, 5, 2, 1, 'k').r(17, 6, 1, 1, 'K').r(2, 10, 17, 8, 'b').vol('b', 'B', 'b').r(2, 10, 17, 1, 'w'); for (let x = 3; x < 19; x += 4) tablete.r(x, 9, 2, 1, 'w'); tablete.r(6, 13, 9, 3, 'w').r(8, 14, 5, 1, 'c').borda('o');
      /* pote de caramelo com a colher de pau */
      const pote = quadro(21, 22).lin(14, 1, 11, 9, 'm', 2).r(4, 8, 13, 12, 'k').r(3, 10, 15, 9, 'k').vol('k', 'K', 'q').r(3, 7, 15, 2, 'w').r(5, 11, 1, 5, 'w').r(6, 12, 9, 4, 'w').r(8, 13, 5, 1, 'c').r(8, 14, 3, 1, 'c').r(12, 5, 3, 3, 'k').r(4, 9, 2, 3, 'K').borda('o');
      const bala = (x, y) => bitmap(quadro(11, 6).arte(['b..kkk..b','bbkKkkkbb','bbkkkkkbb','b..kkk..b'], 1, 1).borda('o').rows, {b:'#eef5fb', k:'#d9924a', K:'#f2c48f', o:'#2b1710'}, x, y);
      /* caneca cheia, com chantili e fio de caramelo */
      const cc = {w:'#eef5fb', W:'#ffffff', s:'#b9d3ea', a:'#9ccbf2', c:'#4a2a1f', h:'#ffffff', H:'#dcedfb', k:'#d9924a', o:'#2b1710'};
      const caneca = quadro(32, 16).r(23, 3, 5, 2, 'w').r(26, 4, 2, 6, 'w').r(23, 9, 5, 2, 'w').r(3, 1, 21, 12, 'w').r(4, 13, 19, 1, 'w').vol('w', 'W', 's').r(3, 1, 21, 2, 'c').r(7, 7, 13, 2, 'a').r(9, 6, 8, 1, 'a').r(11, 5, 4, 1, 'a').r(4, 11, 19, 1, 'c').borda('o');
      const creme = quadro(26, 11).el(7, 7, 4.6, 2, 'h').el(17.5, 7, 4.6, 2, 'h').el(12.5, 4.6, 5.4, 2.6, 'h').vol('h', 'h', 'H').r(8, 4, 4, 1, 'k').r(12, 3, 3, 1, 'k').r(15, 4, 2, 1, 'k').r(5, 7, 3, 1, 'k').r(8, 8, 4, 1, 'k').r(12, 7, 4, 1, 'k').r(16, 8, 4, 1, 'k').borda('o');
      const vapor = [0, 1, 2].map(i => `<g class="cs-vapor" style="--i:${i}">${ret(33 + i*6, 1 - i % 2*2, 1, 2, '#ffffff')}${ret(34 + i*6, -1 - i % 2*2, 1, 2, '#ffffff')}</g>`).join('');
      /* a nuvem nasce em três tamanhos, um por vez */
      const nv = k => { const q = quadro(44, 17), e = (x, y, a, b) => q.el(22 + (x - 22)*k, 14 - (14 - y)*k, a*k, b*k, 'n'); e(10, 10, 7, 3.6); e(18, 7, 7, 5.4); e(27, 6, 7.5, 5); e(35, 10, 6.5, 3.8); q.r(0, 14, 44, 3, '.').vol('n', 'n', 's'); return bitmap(q.borda('o').rows, {n:'#ffffff', s:'#c9e2f8', o:'#7a4a37'}, 18, -19); };
      const fofos = Array.from({length:12}, (_, i) => `<g class="cs-fofo" opacity="0">${bitmap(i % 3 ? ['.xx.','xxxx','.xx.'] : ['.xxx.','xxxxx','xxxxx','.xxx.'], {x:i % 2 ? '#ffffff' : '#eef5fb'}, 0, 0)}</g>`).join('');
      const gotas = Array.from({length:22}, (_, i) => `<g class="cs-gt" opacity="0">${i % 3 ? ret(0, 0, 1, 2, '#d9924a') + ret(0, 0, 1, 1, '#f2c48f') : ret(0, 0, 2, 2, '#4a2a1f') + ret(0, 0, 1, 1, '#8f5c44')}</g>`).join('');
      return ceu + barra + calda + bitmap(tablete.rows, dc, 1, 4) + bitmap(pote.rows, {...dc, q:'#b9742f', m:'#a56f50'}, 62, 1) + bala(84, 16) + bala(-13, 16)
        + `<g id="cs-creme" style="transform-box:view-box;transform-origin:40px 11px">${bitmap(creme.rows, cc, 27, 1)}</g>` + bitmap(caneca.rows, cc, 26, 8) + `<g id="cs-fumaca">${vapor}</g>`
        + fofos + gotas + cartinha(36, -11, true) + [.4, .7, 1].map((k, i) => `<g class="cs-nv n${i}" visibility="hidden">${nv(k)}</g>`).join('');
    },
    async abrir({ok, T, brilho, todos, el}){
      const e = $('cs-env'), r = dado(41), nv = todos('.cs-nv'), creme = $('cs-creme');
      /* o chocolate ferve: o chantili treme e o vapor engrossa */
      el.classList.add('forte');
      anim(creme, [{transform:'scale(1,1)'},{transform:'scale(1.03,.9)'},{transform:'scale(.98,1.08)'},{transform:'scale(1,1)'}], {duration:420, iterations:3, easing:'steps(4)'});
      todos('.cs-fofo').forEach((p, i) => { const x = Math.round(31 + r()*14), f = Math.round(24 + r()*28); anim(p, [{opacity:0, transform:T(x, 1)},{opacity:1, transform:T(x, -2), offset:.2},{opacity:.95, transform:T(f, -13), offset:.9},{opacity:0, transform:T(f, -14)}], {duration:1100, delay:i*130, easing:'steps(12)'}); });
      /* os fiapos se juntam no céu e viram nuvem */
      await wait(850);
      for (let k = 0; k < 3; k++) { nv.forEach((n, i) => n.setAttribute('visibility', i === k ? 'visible' : 'hidden')); await ok(anim(nv[k], [{transform:'translateY(1px)'},{transform:'translateY(0)'}], {duration:200, easing:'steps(2)'})); await wait(300); }
      $('cs-fumaca').setAttribute('visibility', 'hidden');
      /* chove caramelo e pedacinhos de chocolate */
      todos('.cs-gt').forEach((p, i) => { const x = Math.round(22 + r()*35), fim = x > 27 && x < 51 ? 3 : 19; anim(p, [{opacity:1, transform:T(x, -6)},{opacity:1, transform:T(x, fim), offset:.92},{opacity:0, transform:T(x, fim)}], {duration:520 + r()*180, delay:i*62, easing:'cubic-bezier(.5,0,1,.8)'}); });
      await wait(1150); brilho(40, -4, ['#f2c48f','#d9924a','#ffffff']);
      /* a carta sai da nuvem, desce balançando e pousa no chantili */
      e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:'translate(0,0)'},{transform:'translate(-3px,4px)', offset:.35},{transform:'translate(3px,6px)', offset:.7},{transform:'translate(0,8px)'}], {duration:1500, easing:'steps(18)'}));
      anim(creme, [{transform:'scale(1,1)'},{transform:'scale(1.06,.8)'},{transform:'scale(1,1)'}], {duration:300, easing:'steps(4)'}); brilho(40, 4, ['#ffffff','#9ccbf2','#d9924a']);
      await ok(anim(e, [{transform:'translate(0,8px)'},{transform:'translate(0,9px)'},{transform:'translate(0,6px)'},{transform:'translate(0,7px)'}], {duration:420, easing:'steps(5)'})); await wait(380);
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

  /* Ameixa e pistache: a ameixa cai do galho, quica no pistache, e a casca se abre com a carta dentro */
  ameixapistacheiro:{
    rotulo:'Balançar o galho da ameixeira', dica:'Toque no galho: tem ameixa madura.', folga:122,
    desenhar(){
      const ca = {c:'#7b3f73', C:'#b27aa8', s:'#532850', l:'#f0d3e6', g:'#6b4a3a', o:'#24101f', f:'#b5d67e', F:'#d9ecb0', v:'#7f9f4c'};
      const ameixa = bitmap(quadro(12, 13).el(5.5, 7, 4.2, 4, 'c').vol('c', 'C', 's').r(6, 4, 1, 7, 's').r(3, 5, 2, 1, 'l').r(3, 6, 1, 1, 'l').r(6, 1, 1, 3, 'g').borda('o').rows, ca, 0, 0);
      const cp = {c:'#ead9b6', C:'#fff4d8', s:'#c4a878', o:'#3a2230', n:'#b5d67e', N:'#d9ecb0', m:'#86ad4e', r:'#9a5a86'};
      const pistachinho = (x, y, v) => bitmap(quadro(11, 9).el(5, 4, 3.8, 2.7, 'c').vol('c', 'C', 's').r(v ? 2 : 4, 3, 5, 1, 'n').r(v ? 3 : 4, 4, 4, 1, 'm').borda('o').rows, cp, x, y);
      /* galho com folhas, que atravessa a cena inteira */
      const galho = repete(80, x0 => { const q = quadro(82, 12); for (let x = 0; x < 82; x++) { const y = 3 + Math.round(1.6*Math.sin(x/80*Math.PI*4)); q.r(x, y, 1, 2, 'g').p(x, y, 'G'); }
        for (const [x, y, d, b] of [[5,1,1,0],[13,5,-1,1],[21,0,-1,0],[28,5,1,1],[49,5,-1,1],[55,0,1,0],[63,5,1,1],[70,1,-1,0],[76,5,-1,1]]) for (let k = 0; k < 7; k++) { const l = [1,2,3,3,2,1,1][k]; q.r(x + k*d, y + (b ? 1 + (k >> 1) : 2 - (k >> 1)) - (l >> 1), 1, l, k % 3 === 1 ? 'F' : 'f').p(x + k*d, y + (b ? 1 + (k >> 1) : 2 - (k >> 1)), 'v'); }
        return bitmap(q.rows, {...ca, g:'#5e3f4c', G:'#8f6674'}, x0, -13) + [8, 62].map((x, i) => `<g transform="translate(${x0 + x},${-10 + i})">${ameixa}</g>`).join(''); });
      /* mesa com toalha pistache e barrado rosa */
      const mesa = chaoLargo(21, 13, '#b5d67e') + chaoLargo(21, 1, '#d9ecb0') + repete(8, (x, i) => ret(x + 2, 24 + i % 2*2, 2, 1, '#96bb5e') + ret(x + 3, 23 + i % 2*2, 1, 3, '#96bb5e')) + chaoLargo(29, 2, '#e9b8c9') + repete(6, x => ret(x, 31, 5, 1, '#e9b8c9') + ret(x + 1, 32, 3, 1, '#e9b8c9') + ret(x + 2, 30, 1, 1, '#b5788f')) ;
      const saia = chaoLargo(31, 3, '#6b3f64');
      /* cesta de ameixas e tigela de pistaches */
      const cesta = quadro(29, 12); cesta.r(2, 1, 25, 9, 'b').r(4, 10, 21, 1, 'b').vol('b', 'B', 'e'); for (let y = 3; y < 10; y += 2) for (let x = 3 + (y % 4 === 1 ? 2 : 0); x < 26; x += 4) cesta.r(x, y, 2, 1, 'e'); cesta.r(1, 1, 27, 1, 'B').borda('o');
      const cheia = [[-6,3],[2,2],[9,3],[-3,-3],[6,-3]].reverse().map(([x, y]) => `<g transform="translate(${x},${y})">${ameixa}</g>`).join('');
      const tig = quadro(27, 11); for (let y = 0; y < 9; y++) { const l = Math.round(12*Math.sqrt(1 - (y/10.5)**2)); tig.r(13 - l, y + 1, l*2 + 1, 1, 'b'); } tig.vol('b', 'B', 'e').r(3, 4, 21, 1, 'f').borda('o');
      const monte = [[69,3,1],[63,6,0],[73,6,1],[60,9,1],[68,9,0],[77,9,0]].map(p => pistachinho(...p)).join('');
      /* o pistache grande: fundo da casca, carta, castanha e as duas metades */
      const metade = lado => { const q = quadro(29, 21).el(14, 11, 12, 8.6, 'c').vol('c', 'C', 's'); for (const [x, y] of [[6,9],[8,14],[5,12],[10,17],[22,8],[20,15],[23,12],[18,17]]) q.r(x, y, 2, 1, 's');
        for (let y = 0; y < 21; y++) for (let x = 0; x < 29; x++) { const v = Math.max(0, (14 - y)*.42); if (lado < 0 ? x > 14 - v - .5 : x < 14 + v + .5) q.p(x, y, '.'); } return bitmap(q.borda('o').rows, cp, 26, 3); };
      const fundo = bitmap(quadro(29, 21).el(14, 12, 10, 7, 'd').borda('o').rows, {d:'#a98a5e', o:'#3a2230'}, 26, 3);
      const castanha = bitmap(quadro(21, 17).el(10, 8, 6.4, 6.6, 'n').vol('n', 'N', 'm').r(9, 3, 1, 4, 'r').r(12, 5, 1, 5, 'r').r(6, 6, 1, 3, 'r').r(8, 10, 1, 3, 'r').borda('o').rows, cp, 30, 5);
      const gira = 'style="transform-box:view-box;transform-origin:40px 22px"';
      const lascas = Array.from({length:12}, (_, i) => `<g class="cs-lasca" opacity="0">${ret(0, 0, 1 + i % 2, 1, ['#ead9b6','#b5d67e','#fff4d8'][i % 3])}</g>`).join('');
      const folhas = Array.from({length:7}, (_, i) => `<g class="cs-fl" opacity="0">${bitmap(['.fF','fvf','f..'], ca, 0, 0)}</g>`).join('');
      return `<g id="cs-galho">${galho}</g>` + saia + mesa + `<g transform="translate(-7,0)"><g transform="translate(3,6)">${cheia}</g>${bitmap(cesta.rows, {b:'#c98f5a', B:'#edc08c', e:'#935f38', o:'#24101f'}, -4, 13)}</g>`
        + monte + bitmap(tig.rows, {b:'#f3f7ea', B:'#ffffff', e:'#cbd8b4', f:'#e9b8c9', o:'#24101f'}, 60, 14)
        + `<g id="cs-noz">${fundo}${cartinha(37, 13, true)}<g id="cs-castanha">${castanha}</g><g id="cs-esq" ${gira}>${metade(-1)}</g><g id="cs-dir" ${gira}>${metade(1)}</g></g>`
        + `<g id="cs-queda" style="transform:translate(35px,-10px)">${ameixa}</g>` + lascas + folhas;
    },
    async abrir({ok, T, brilho, todos}){
      const p = $('cs-queda'), noz = $('cs-noz'), e = $('cs-env'), r = dado(33);
      /* o galho balança, caem folhas e a ameixa se solta */
      anim($('cs-galho'), [{transform:'translateY(0)'},{transform:'translateY(1px)'},{transform:'translateY(-1px)'},{transform:'translateY(0)'}], {duration:360, iterations:3, easing:'steps(3)'});
      todos('.cs-fl').forEach((f, i) => { const x = 6 + i*11; anim(f, [{opacity:1, transform:T(x, -8)},{opacity:1, transform:T(x + 5, 0), offset:.35},{opacity:1, transform:T(x - 2, 9), offset:.7},{opacity:0, transform:T(x + 3, 20)}], {duration:2200 + r()*900, delay:i*90, easing:'steps(22)'}); });
      await ok(anim(p, [{transform:T(35, -10)},{transform:T(34, -9)},{transform:T(36, -9)},{transform:T(35, -10)}], {duration:360, iterations:3, easing:'steps(3)'}));
      await ok(anim(p, [{transform:T(35, -10)},{transform:T(35, -6)}], {duration:230, easing:'cubic-bezier(.5,0,1,.7)'}));
      /* quica duas vezes no pistache: na primeira ele treme, na segunda racha */
      const lasca = () => todos('.cs-lasca').forEach((l, i) => { const a = -Math.PI*(.1 + .8*r()), v = 9 + r()*9; anim(l, [{opacity:1, transform:T(40, 6)},{opacity:1, transform:T(Math.round(40 + Math.cos(a)*v), Math.round(6 + Math.sin(a)*v)), offset:.5},{opacity:0, transform:T(Math.round(40 + Math.cos(a)*v*1.5), 19)}], {duration:700, delay:i*12, easing:'steps(9)'}); });
      const treme = () => anim(noz, [{transform:'translate(0,0)'},{transform:'translate(-1px,0)'},{transform:'translate(1px,0)'},{transform:'translate(0,0)'}], {duration:200, easing:'steps(3)'});
      treme(); await ok(anim(p, [{transform:T(35, -6)},{transform:T(35, -15), offset:.5, easing:'ease-in'},{transform:T(35, -6)}], {duration:640, easing:'ease-out'}));
      treme(); lasca(); brilho(40, 4, ['#fff4d8','#b5d67e','#e9b8c9']);
      anim($('cs-esq'), [{transform:'rotate(0deg)'},{transform:'rotate(-9deg)'}], {duration:200, easing:'steps(3)'}); anim($('cs-dir'), [{transform:'rotate(0deg)'},{transform:'rotate(9deg)'}], {duration:200, easing:'steps(3)'});
      /* a ameixa rola para a mesa, ao lado */
      await ok(anim(p, [{transform:T(35, -6)},{transform:T(46, -13), offset:.4, easing:'ease-in'},{transform:T(54, 14), offset:.85},{transform:T(55, 12), offset:.92},{transform:T(55, 14)}], {duration:900, easing:'ease-out'})); await wait(160);
      /* a casca se abre, a castanha salta para a tigela e a carta aparece no lugar dela */
      e.setAttribute('visibility', 'visible');
      anim($('cs-esq'), [{transform:'rotate(-9deg)'},{transform:'rotate(-34deg)'}], {duration:420, easing:'steps(6)'}); await ok(anim($('cs-dir'), [{transform:'rotate(9deg)'},{transform:'rotate(34deg)'}], {duration:420, easing:'steps(6)'}));
      await ok(anim($('cs-castanha'), [{opacity:1, transform:T(0, 0)},{opacity:1, transform:T(12, -16), offset:.45},{opacity:1, transform:T(31, -7), offset:.85},{opacity:0, transform:T(33, 0)}], {duration:800, easing:'steps(16)'}));
      brilho(40, 12, ['#d9ecb0','#ffffff','#e9b8c9']);
      await ok(anim(e, [{transform:'translateY(0)'},{transform:'translateY(-13px)', offset:.75},{transform:'translateY(-11px)'}], {duration:900, easing:'steps(13)'})); await wait(420);
    }
  },

  /* Pitanga madura: a fruta passa por todas as cores, cai no suco, e a carta sai do respingo */
  pitangasuco:{
    rotulo:'Esperar a pitanga amadurecer', dica:'Toque na pitanga para ela amadurecer.', folga:118,
    desenhar(){
      /* sol de fim de tarde e cerca viva do quintal */
      const sol = bitmap(quadro(27, 27).el(13, 13, 12, 12, 'a').el(13, 13, 9.4, 9.4, 'b').rows, {a:'#fbdcc4', b:'#f9c795'}, 58, -4);
      const viva = repete(12, (x, i) => bitmap(quadro(17, 13).el(8, 9, 8, 6 + i % 3, 'v').vol('v', 'V', 'v').r(4, 7, 2, 1, 'V').r(10, 9, 2, 1, 'V').rows, {v:'#a9c49a', V:'#c5d9b8'}, x, 8 + i % 2)) + chaoLargo(19, 3, '#a9c49a');
      const galho = repete(80, x0 => { const q = quadro(82, 12); for (let x = 0; x < 82; x++) { const y = 3 + Math.round(1.5*Math.sin(x/80*Math.PI*2)); q.r(x, y, 1, 2, 'g').p(x, y, 'G'); }
        for (const [x, y, d, b] of [[4,3,1,0],[10,6,-1,1],[19,4,1,0],[25,6,1,1],[33,1,-1,0],[48,1,1,0],[53,3,1,1],[60,0,1,0],[70,1,-1,0],[72,3,1,1]]) for (let k = 0; k < 8; k++) { const l = [1,2,3,3,3,2,1,1][k], Y = y + (b ? 1 + (k >> 1) : 2 - (k >> 1)); q.r(x + k*d, Y - (l >> 1), 1, l, k < 3 ? 'v' : 'f').p(x + k*d, Y, 'F'); }
        return bitmap(q.rows, {g:'#7a4a3a', G:'#a8705a', f:'#3f6b3a', v:'#5b8b50', F:'#8fb87f'}, x0, -13) + [[5,'v'],[18,'l'],[52,'e'],[65,'l']].map(([x, c], i) => pitanguinha(x0 + x, -8 + i % 2, c)).join(''); });
      /* mesa do quintal com toalha xadrez */
      const mesa = chaoLargo(22, 12, '#fdf0ec') + repete(8, x => ret(x, 22, 4, 12, '#e85a47', .55)) + [22, 30].map(y => chaoLargo(y, 4, '#e85a47').replace('/>', ' opacity=".55"/>')).join('') + chaoLargo(22, 1, '#a8382c') + chaoLargo(33, 1, '#5a1a2b');
      /* jarra e copo com suco; prato com frutas e caroços */
      const cv = {g:'#ffffff', G:'#ffffff', h:'#d9b9b6', j:'#e85a47', J:'#f4a04b', k:'#b83a30', o:'#2e0e16'};
      const jarra = bitmap(quadro(20, 23).r(3, 2, 11, 19, 'g').r(2, 1, 4, 2, 'g').r(14, 5, 4, 2, 'g').r(16, 7, 2, 7, 'g').r(14, 13, 4, 2, 'g').r(4, 8, 9, 12, 'j').r(4, 8, 9, 2, 'J').r(12, 10, 1, 10, 'k').r(5, 11, 1, 6, 'J').r(4, 3, 1, 4, 'h').borda('o').rows, cv, 61, 1);
      const copo = bitmap(quadro(11, 14).r(1, 1, 9, 11, 'g').r(2, 12, 7, 1, 'g').r(2, 5, 7, 7, 'j').r(2, 5, 7, 1, 'J').r(8, 6, 1, 6, 'k').r(3, 7, 1, 3, 'J').borda('o').rows, cv, 80, 11);
      const prato = [[-7,14,'l'],[3,14,'m'],[-2,10,'e']].map(p => pitanguinha(...p, true)).join('') + bitmap(quadro(27, 5).r(1, 1, 25, 1, 'g').r(4, 2, 19, 1, 'h').r(8, 3, 11, 1, 'h').borda('o').rows, cv, -11, 21) + bitmap(['.kk.','kKkk','.kk.'], {k:'#8a5a3c', K:'#c49a72'}, 16, 24);
      /* tigela de vidro: a boca atrás, a fruta e a carta no meio, a frente por cima */
      const boca = bitmap(quadro(35, 11).el(17, 5, 15, 3.8, 'd').el(17, 6, 13, 2.6, 'j').r(9, 5, 5, 1, 'J').r(20, 6, 6, 1, 'J').borda('o').rows, {d:'#f7d9d2', j:'#e85a47', J:'#f4a04b', o:'#2e0e16'}, 23, 12);
      const q = quadro(35, 17); for (let y = 0; y < 13; y++) { const l = Math.round(15.4*Math.sqrt(1 - (y/14.4)**2)); q.r(17 - l, y + 1, l*2 + 1, 1, y < 4 ? 'g' : 'j'); if (y > 3) q.r(17 - l, y + 1, 1, 1, 'g').r(17 + l, y + 1, 1, 1, 'h'); }
      for (let x = 0; x < 35; x++) { const c = Math.round(3.6*Math.sqrt(Math.max(0, 1 - ((x - 17)/14.6)**2))); q.r(x, 0, 1, 1 + c, '.'); }
      q.r(5, 6, 25, 1, 'J').r(6, 8, 2, 3, 'J').r(8, 11, 2, 2, 'J').r(20, 10, 7, 1, 'k').r(16, 12, 8, 1, 'k').r(11, 14, 13, 2, 'g').borda('o');
      const gotas = Array.from({length:26}, (_, i) => `<g class="cs-gt" opacity="0">${ret(0, 0, 1 + i % 2, 1 + i % 2, ['#e85a47','#f4a04b','#a8382c'][i % 3])}</g>`).join('');
      const fases = ['v','l','e','m'].map((c, i) => `<g class="cs-fase f${i}"${i ? ' visibility="hidden"' : ''}>${pitangona(c)}</g>`).join('');
      return sol + viva + `<g id="cs-galho">${galho}</g>` + mesa + prato + jarra + copo + `<g id="cs-tig">${boca}</g>`
        + `<clipPath id="cs-tona"><rect x="-10" y="-90" width="100" height="109"/></clipPath><g clip-path="url(#cs-tona)">${cartinha(37, 19, true)}<g id="cs-pit" style="transform:translate(31px,-11px)">${fases}</g></g>`
        + `<g id="cs-frente">${bitmap(q.rows, cv, 23, 15)}</g>` + gotas;
    },
    async abrir({ok, T, brilho, todos}){
      const p = $('cs-pit'), e = $('cs-env'), r = dado(17), fases = todos('.cs-fase');
      /* verde, de vez, vermelha e quase roxa: a cada cor a fruta incha um pouquinho */
      const cores = [null, ['#f4a04b','#ffd28f'], ['#e85a47','#ff9a80'], ['#8a2a3f','#e85a47']];
      for (let k = 1; k < 4; k++) { await ok(anim(p, [{transform:T(31, -11)},{transform:T(30, -11)},{transform:T(32, -11)},{transform:T(31, -11)}], {duration:300, easing:'steps(4)'})); fases.forEach((f, i) => f.setAttribute('visibility', i === k ? 'visible' : 'hidden')); brilho(40, -1, [...cores[k], '#ffffff']); await wait(330); }
      /* madura, ela se solta e mergulha no suco */
      anim($('cs-galho'), [{transform:'translateY(0)'},{transform:'translateY(-1px)'},{transform:'translateY(1px)'},{transform:'translateY(0)'}], {duration:420, easing:'steps(3)'});
      await ok(anim(p, [{transform:T(31, -11)},{transform:T(31, 20)}], {duration:460, easing:'cubic-bezier(.5,0,1,.7)'})); p.setAttribute('visibility', 'hidden');
      todos('.cs-gt').forEach((g, i) => { const a = -Math.PI*(.12 + .76*r()), v = 9 + r()*13, x = 40 + Math.cos(a)*v, y = 16 + Math.sin(a)*v; anim(g, [{opacity:1, transform:T(40, 16)},{opacity:1, transform:T(Math.round(x), Math.round(y)), offset:.45},{opacity:0, transform:T(Math.round(40 + Math.cos(a)*v*1.6), 23)}], {duration:900, delay:i*9, easing:'steps(12)'}); });
      for (const id of ['cs-tig', 'cs-frente']) anim($(id), [{transform:'translateY(0)'},{transform:'translateY(1px)'},{transform:'translateY(-1px)'},{transform:'translateY(0)'}], {duration:260, easing:'steps(3)'});
      /* a carta pula do respingo */
      e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:'translateY(0)'},{transform:'translateY(-26px)', offset:.55},{transform:'translateY(-18px)', offset:.85},{transform:'translateY(-19px)'}], {duration:1050, easing:'steps(18)'}));
      brilho(40, 2, ['#ffffff','#f4a04b','#e85a47']); await wait(420);
    }
  },

  /* Pitangueira: as flores brancas viram pitanga, e um sabiá troca a carta por uma fruta */
  sabiapitangueira:{
    rotulo:'Chamar o sabiá', dica:'Toque nas flores e espere o sabiá.', folga:58,
    desenhar(){
      const sol = bitmap(quadro(33, 33).el(16, 16, 15, 15, 'a').el(16, 16, 11.6, 11.6, 'b').rows, {a:'#fac6b0', b:'#fde3d2'}, 4, -7);
      let morro = ''; for (let x = -160; x < 240; x++) { const a = 9 + Math.round(3*Math.sin(x/13 + 1) + 2*Math.sin(x/6)); morro += ret(x, 27 - a, 1, a, '#dc9c7e'); }
      const passaros = [[60, -3],[67, 0],[72, -4]].map(([x, y]) => ret(x, y, 1, 1, '#a8604a') + ret(x + 1, y + 1, 1, 1, '#a8604a') + ret(x + 2, y, 1, 1, '#a8604a')).join('');
      const cf = {f:'#2f4f2a', v:'#46703d', F:'#7fa367', w:'#ffffff', W:'#dfe8d2', y:'#f4c95a', g:'#6b4032', G:'#9a6650', o:'#1f3320'};
      const folha = (q, x, y, d, b) => { for (let k = 0; k < 8; k++) { const l = [1,2,3,3,3,2,1,1][k], Y = y + (b ? 1 + (k >> 1) : -(k >> 1)); q.r(x + k*d, Y - (l >> 1), 1, l, k < 3 ? 'v' : 'f').p(x + k*d, Y, 'F'); } };
      const flor = (x, y) => bitmap(['..www..','.wwyww.','wwyyyww','.wyyyw.','wwwywww','.ww.ww.'], {w:'#ffffff', y:'#f4c95a'}, x, y);
      /* moita na frente, com folhas, flores e frutas */
      const moita = repete(14, (x, i) => { const q = quadro(21, 15).el(10, 9, 10, 7.6, 'f').vol('f', 'v', 'f'); folha(q, 4, 7, 1, 0); folha(q, 16, 8, -1, 1); folha(q, 9, 12, 1, 0); return bitmap(q.rows, cf, x - 3, 20 + i % 2*2); }) + chaoLargo(29, 9, '#2f4f2a');
      const enfeite = [[-22,27],[-9,24],[2,28],[17,29],[88,26],[50,28],[73,27],[70,20],[-40,26],[101,25]].map(([x, y], i) => i % 2 ? flor(x, y) : pitanguinha(x, y - 3, i % 4 ? 'l' : 'e')).join('');
      /* o galho do sabiá */
      const q = quadro(104, 16); for (let x = 0; x < 100; x++) { const y = 8 - Math.round(x/40) + Math.round(Math.sin(x/9)); q.r(x, y, 1, x < 62 ? 2 : 1, 'g').p(x, y, 'G'); if (x < 30) q.p(x, y + 2, 'g'); }
      for (const [x, y, d, b] of [[6,7,1,0],[16,10,1,1],[24,7,-1,0],[34,9,1,1],[44,6,-1,0],[56,9,-1,1],[72,6,-1,0],[78,8,1,1],[88,5,1,0],[96,6,1,1]]) folha(q, x, y, d, b);
      const vez = [[14,18],[27,18],[56,17]].map(([x, y]) => `<g class="cs-vira"><g class="cs-flo">${flor(x + 1, y + 1)}</g><g class="cs-fr1" visibility="hidden">${pitanguinha(x, y, 'l')}</g><g class="cs-fr2" visibility="hidden">${pitanguinha(x, y, 'e')}</g></g>`).join('');
      /* sabiá-laranjeira: dorso marrom, peito laranja e anel amarelo no olho */
      const cs = {b:'#7a5546', B:'#a37a66', d:'#56382d', p:'#ec7f3c', P:'#f9b070', t:'#f2dcc8', y:'#f4c95a', k:'#2a1512', o:'#2a1512'};
      const corpo = asa => { const s = quadro(29, 23); s.r(18, 12, 9, 3, 'b').r(23, 13, 5, 2, 'd').el(13, 13, 6.4, 4.6, 'b').el(11, 15, 5, 3, 'p').r(8, 12, 3, 4, 'p').el(7, 8, 3.8, 3.4, 'b').r(5, 11, 4, 1, 't').vol('b', 'B', 'd').vol('p', 'P', 'p').r(1, 8, 3, 1, 'y').r(2, 9, 2, 1, 'y').r(5, 7, 3, 3, 'y').p(6, 8, 'k');
        if (asa === 'A') s.r(12, 11, 9, 3, 'd').r(14, 14, 7, 1, 'd').r(12, 11, 6, 1, 'B'); if (asa === 'B') for (let k = 0; k < 8; k++) s.r(12 + (k >> 1), 11 - k, 8 - (k >> 1), 1, k % 3 === 2 ? 'B' : 'd'); if (asa === 'C') for (let k = 0; k < 7; k++) s.r(12 + (k >> 1), 12 + k, 8 - (k >> 1), 1, k % 3 === 2 ? 'B' : 'd');
        if (asa === 'A') s.r(11, 18, 1, 3, 'k').r(15, 18, 1, 3, 'k'); return s.borda('o').rows; };
      const sabia = `<g id="cs-sabia" style="transform:translate(130px,-14px)">${['A','B','C'].map(a => `<g class="sb s${a}"${a === 'B' ? '' : ' visibility="hidden"'}>${bitmap(corpo(a), cs, 0, 0)}</g>`).join('')}<g id="cs-bicada" visibility="hidden">${pitanguinha(-7, 5, 'e')}</g></g>`;
      const petalas = Array.from({length:15}, (_, i) => `<g class="cs-pet" opacity="0">${ret(0, 0, 2, 1, i % 4 ? '#ffffff' : '#f4c95a')}</g>`).join('');
      return sol + passaros + morro + moita + enfeite + bitmap(q.rows, cf, -16, 10) + vez + petalas + sabia + cartinha(33, 3, true);
    },
    async abrir({ok, T, brilho, todos, fora}){
      const s = $('cs-sabia'), e = $('cs-env'), r = dado(23);
      const pose = a => todos('.sb').forEach(x => x.setAttribute('visibility', x.classList.contains('s' + a) ? 'visible' : 'hidden'));
      /* as flores perdem as pétalas e viram frutas, uma depois da outra */
      const vira = todos('.cs-vira'), onde = [[18,21],[31,21],[60,20]];
      for (let i = 0; i < 3; i++) { const [x, y] = onde[i], ve = (c, v) => vira[i].querySelector(c).setAttribute('visibility', v ? 'visible' : 'hidden');
        todos('.cs-pet').slice(i*5, i*5 + 5).forEach((p, k) => anim(p, [{opacity:1, transform:T(x + k - 2, y)},{opacity:1, transform:T(x + k*2 - 6, y + 5), offset:.5},{opacity:0, transform:T(x + k*3 - 5, y + 11)}], {duration:900 + r()*400, easing:'steps(10)'}));
        ve('.cs-flo', false); ve('.cs-fr1', true); await wait(300); ve('.cs-fr1', false); ve('.cs-fr2', true); brilho(x, y, ['#ffffff','#e85a47','#f9b070']); await wait(200); }
      /* o sabiá chega pela direita com a carta no bico e pousa no galho */
      let f = 0; const bate = () => setInterval(() => pose((f ^= 1) ? 'C' : 'B'), 110); let asas = bate();
      const longe = 86 + fora, voo = {duration:1700, easing:'cubic-bezier(.2,.5,.5,1)'}; e.setAttribute('visibility', 'visible');
      const rota = [[longe, -16],[66, -9],[46, -6],[38, -4]], offs = [0, .5, .8, 1];
      anim(e, rota.map(([x, y], i) => ({transform:`translate(${x - 38}px,${y + 4}px)`, offset:offs[i]})), voo);
      await ok(anim(s, rota.map(([x, y], i) => ({transform:T(x, y), offset:offs[i]})), voo)); clearInterval(asas); pose('A'); await wait(420);
      /* deixa a carta no galho e pula para perto da pitanga */
      await ok(anim(e, [{transform:'translate(0,0)'},{transform:'translate(0,7px)'}], {duration:300, easing:'steps(5)'})); brilho(36, 13, ['#ffffff','#f4c95a','#7fa367']); await wait(260);
      await ok(anim(s, [{transform:T(38, -4)},{transform:T(50, -9), offset:.5},{transform:T(61, -3)}], {duration:520, easing:'steps(9)'})); await wait(160);
      /* uma bicada, e a fruta vai junto com ele */
      await ok(anim(s, [{transform:T(61, -3)},{transform:T(60, 3)},{transform:T(60, 3)},{transform:T(61, -3)}], {duration:420, easing:'steps(4)'}));
      vira[2].setAttribute('visibility', 'hidden'); vira[2].querySelectorAll('g').forEach(g => g.setAttribute('visibility', 'hidden')); $('cs-bicada').setAttribute('visibility', 'visible'); await wait(380);
      asas = bate(); await ok(anim(s, [{transform:T(61, -3)},{transform:T(48, -14), offset:.3},{transform:T(-40 - fora, -26)}], {duration:1300, easing:'cubic-bezier(.4,0,.8,.7)'})); clearInterval(asas);
      await ok(anim(e, [{transform:'translate(0,7px)'},{transform:'translate(0,4px)'},{transform:'translate(0,5px)'}], {duration:360, easing:'steps(4)'})); await wait(200);
    }
  }
});
