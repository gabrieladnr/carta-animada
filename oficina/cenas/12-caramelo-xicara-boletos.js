/* ---- Caramelo, Xícara e Boletos: as três cartas da P.S. escrito com cuidado, em pixel art ----
   Aqui a carta aparece de perto. O envelope, a cera e o carimbo são os que a pessoa escolheu. */
const tom = (h, t) => '#' + [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16); return Math.round(v + ((t < 0 ? 0 : 255) - v)*Math.abs(t)).toString(16).padStart(2, '0'); }).join('');
const cera3 = () => { const c = C.desenho === 'nenhum' ? '#d9924a' : CERA[C.cera]; return {k:c, K:tom(c, .42), q:tom(c, -.25), Q:tom(c, -.58)}; };
const ehClara = c => parseInt(c.slice(1, 3), 16)*.3 + parseInt(c.slice(3, 5), 16)*.59 + parseInt(c.slice(5, 7), 16)*.11 > 90;
/* envelope de 45 por 28: o verso, com a aba, ou a frente, lisa */
const cartaDePerto = (x, y, frente) => {
  const d = ENV_DEF[C.envelope] || ENV_DEF.areia, q = quadro(45, 28).r(1, 1, 43, 26, 'c').vol('c', 'l', 's');
  if (!frente) {
    for (let i = 0; i < 19; i++) q.p(2 + i, 25 - Math.round(i*.62), 's').p(42 - i, 25 - Math.round(i*.62), 's');
    for (let i = 0; i < 43; i++) { const h = Math.round((i < 22 ? i : 42 - i)*.76); q.r(1 + i, 1, 1, h + 1, 'a').p(1 + i, h + 2, 's'); }
    q.r(1, 1, 43, 1, 'l');
  }
  return bitmap(q.borda('o').rows, {c:d.e1, s:d.e2, a:d.e3, l:tom(d.e1, .5), o:'#2a1712'}, x, y);
};
/* gota de cera de vários tamanhos; na última, o carimbo escolhido fica marcado */
const lacreDePerto = (cx, cy, r, marcado) => {
  const q = quadro(19, 19); for (let y = 0; y < 19; y++) for (let x = 0; x < 19; x++) if (Math.hypot(x - 9, y - 9) <= r + .35 + r*.05*Math.sin(5*Math.atan2(y - 9, x - 9) + 1)) q.p(x, y, 'k');
  q.vol('k', 'K', 'q');
  if (marcado && ICON[C.desenho]) { const ic = ICON[C.desenho]; q.arte(ic.map(l => l.replace(/[^.]/g, 'Q')), 9 - (ic[0].length >> 1), 9 - (ic.length >> 1)); }
  else if (r > 3) q.r(6, 5, 3, 1, 'K').p(5, 6, 'K');
  return bitmap(q.borda('o').rows, {...cera3(), o:'#2a1712'}, cx - 9, cy - 9);
};
/* xícara vista de cima, com o coração do leite ou só café */
const xicaraDeCima = coracao => { const q = quadro(24, 19).r(17, 11, 4, 3, 'x').r(20, 10, 2, 3, 'x').el(9, 9, 7.4, 7.4, 'x').vol('x', 'X', 's').el(9, 9, 5.6, 5.6, 'k').el(9, 9, 4.8, 4.8, coracao ? 'm' : 'c');
  if (coracao) q.arte(['.ww.ww.','wwwwwww','wwwwwww','.wwwww.','..www..','...w...'], 6, 6); else q.r(6, 6, 3, 1, 'm').p(5, 7, 'm').r(10, 12, 2, 1, 'k');
  return q.borda('o').rows; };
const XICARA_COR = {x:'#5a3026', X:'#8a5644', s:'#3e201b', k:'#2f1c16', c:'#4a271d', m:'#d9924a', w:'#fcf8f1', o:'#1f110d'};
const pires = (x, y, c = '#fcf8f1', s = '#d8c6b2') => bitmap(quadro(23, 23).el(11, 11, 10, 10, 'p').vol('p', 'p', 's').el(11, 11, 7, 7, 's').el(11, 11, 6, 6, 'p').borda('o').rows, {p:c, s, o:'#2a1712'}, x, y);

Object.assign(CENAS, {
  /* Caramelo: a colher deixa cair um fio, o fio vira cera e o sinete marca o lacre */
  caramelolacre:{
    rotulo:'Derramar o caramelo', dica:'Toque na colher de caramelo.', folga:112,
    desenhar(){
      const cr = cera3(), O = '#1f110d';
      /* camadas de papel recortado: a mesa de chocolate, com calda na beirada */
      const faixa = (y, c, l, s, a) => repete(4, x => { const h = Math.round(Math.sin((x + s)/19)*a + Math.sin((x + s)/8)*a*.35); return ret(x, y - h, 4, 36 - y + h, c) + ret(x, y - h, 4, 1, l); });
      const mesa = faixa(16, '#5a3026', '#7a4a37', 0, 1.6) + faixa(23, '#4a271d', '#6b3d30', 40, 1.4) + faixa(31, '#d9924a', '#f2c48f', 12, .9);
      const brilhos = repete(26, (x, i) => ret(x + 5, -9 + i % 3*4, 1, 1, '#d9924a') + ret(x + 17, -2 + i % 2*5, 1, 1, '#98d0e2'));
      /* panela de cobre com o caramelo quente */
      const pan = quadro(27, 17).r(19, 5, 7, 2, 'm').r(2, 3, 17, 11, 'b').r(3, 14, 15, 1, 'b').vol('b', 'B', 's').r(1, 2, 19, 2, 'B').r(3, 2, 15, 1, 'k').r(4, 4, 2, 5, 'k').r(5, 9, 1, 2, 'k').r(12, 4, 2, 3, 'k').r(4, 4, 1, 3, 'K').borda('o');
      const panela = `<g transform="translate(16,0) scale(-1,1)">${bitmap(pan.rows, {b:'#5f9db3', B:'#98d0e2', s:'#437a8e', m:'#3e201b', k:cr.k, K:cr.K, o:O}, 0, 14)}</g>`;
      const bolhas = [0, 1, 2].map(i => `<g class="cs-vapor" style="--i:${i}">${ret(3 + i*4, 10 - i % 2*2, 1, 2, '#fcf8f1')}${ret(4 + i*4, 8 - i % 2*2, 1, 2, '#fcf8f1')}</g>`).join('');
      /* caramelos embrulhados e o descanso do sinete */
      const bala = (x, y) => bitmap(quadro(13, 7).arte(['b..kkkk..b','bbkKkkkkbb','bbkkkkkkbb','b..kkkk..b'], 1, 1).borda('o').rows, {b:'#fcf8f1', k:'#d9924a', K:'#f2c48f', o:O}, x, y);
      const base = bitmap(quadro(17, 6).r(1, 1, 15, 4, 'm').vol('m', 'M', 's').borda('o').rows, {m:'#7a4a37', M:'#a56f50', s:'#5a3026', o:O}, 63, 25);
      const sinete = bitmap(quadro(15, 24).el(7, 5, 4.4, 4, 'c').r(5, 9, 5, 6, 'c').vol('c', 'C', 'd').r(1, 14, 13, 8, 'w').vol('w', 'W', 'v').r(1, 16, 13, 1, 'c').r(5, 18, 1, 2, 'k').r(6, 18, 1, 1, 'k').r(8, 19, 2, 1, 'k').r(2, 22, 11, 1, 'k').borda('o').rows, {c:'#98d0e2', C:'#c5e6f0', d:'#5f9db3', w:'#f1e3d0', W:'#fcf8f1', v:'#cdb79e', k:'#7a4a37', o:O}, 0, 0);
      const colher = quadro(32, 26).lin(9, 17, 29, 2, 'w', 3).el(7, 19, 5.6, 4, 'w').vol('w', 'W', 'v').el(7, 18.6, 3.8, 2.4, 'k').r(5, 17, 3, 1, 'K').p(2, 21, 'k').p(3, 22, 'k').borda('o');
      return brilhos + mesa + panela + bolhas + base + bala(-19, 26) + bala(83, 25)
        + `<g id="cs-env">${cartaDePerto(17, 3)}${[1.6, 3, 4.6, 6, 7].map((r, i) => `<g class="cs-gota g${i}" visibility="hidden">${lacreDePerto(39, 20, r)}</g>`).join('')}<g id="cs-lacre" visibility="hidden">${lacreDePerto(39, 20, 7, true)}</g></g>`
        + `<g id="cs-fio" visibility="hidden" style="transform-box:view-box;transform-origin:39px -3px">${ret(38, -3, 2, 22, cr.k)}${ret(38, -3, 1, 22, cr.K)}</g>`
        + `<g id="cs-colher" style="transform:translate(2px,-8px)">${bitmap(colher.rows, {w:'#f1e3d0', W:'#fcf8f1', v:'#cdb79e', k:cr.k, K:cr.K, o:O}, 0, 0)}</g>`
        + `<g id="cs-sinete" style="transform:translate(64px,2px)">${sinete}</g>`;
    },
    async abrir({ok, T, brilho, todos}){
      const c = $('cs-colher'), f = $('cs-fio'), s = $('cs-sinete'), e = $('cs-env'), cr = cera3();
      const gota = n => todos('.cs-gota').forEach((g, i) => g.setAttribute('visibility', i === n ? 'inherit' : 'hidden'));
      /* a colher sai da panela e para em cima do envelope */
      await ok(anim(c, [{transform:T(2, -8)},{transform:T(2, -5), offset:.25},{transform:T(10, -24), offset:.6},{transform:T(36, -26)}], {duration:1100, easing:'steps(24)'}));
      /* o fio desce, a cera cresce e o fio afina até acabar */
      f.setAttribute('visibility', 'visible');
      await ok(anim(f, [{transform:'scaleY(0)'},{transform:'scaleY(1)'}], {duration:480, easing:'steps(12)'}));
      for (let i = 0; i < 5; i++) { gota(i); await wait(250); }
      anim(c, [{transform:T(36, -26)},{transform:T(37, -28), offset:.2},{transform:T(10, -24), offset:.65},{transform:T(2, -8)}], {duration:1300, easing:'steps(28)'});
      f.style.transformOrigin = '39px 19px'; await ok(anim(f, [{transform:'scaleY(1)'},{transform:'scaleY(0)'}], {duration:320, easing:'steps(8)'})); f.setAttribute('visibility', 'hidden');
      /* o sinete vem, aperta e deixa a marca */
      await ok(anim(s, [{transform:T(64, 2)},{transform:T(60, -16), offset:.35},{transform:T(32, -18)}], {duration:850, easing:'steps(20)'})); await wait(160);
      await ok(anim(s, [{transform:T(32, -18)},{transform:T(32, -1)}], {duration:220, easing:'steps(6)'}));
      gota(-1); $('cs-lacre').setAttribute('visibility', 'inherit'); brilho(39, 20, [cr.k, cr.K, '#fcf8f1']);
      await ok(anim(e, [{transform:'translateY(0)'},{transform:'translateY(1px)'},{transform:'translateY(0)'}], {duration:260, easing:'steps(3)'})); await wait(340);
      await ok(anim(s, [{transform:T(32, -1)},{transform:T(33, -20), offset:.4},{transform:T(64, -14), offset:.75},{transform:T(64, 2)}], {duration:1000, easing:'steps(24)'}));
      brilho(39, 20, [cr.K, '#98d0e2', '#fcf8f1']); await wait(480);
    }
  },

  /* Xícara: a marca de café roda, ganha tinta e vira o carimbo da carta */
  xicaracarimbo:{
    rotulo:'Levantar a xícara', dica:'Toque na xícara: ela deixou uma marca.', folga:96,
    desenhar(){
      /* caminho de mesa visto de cima, com barrado de renda e de caramelo */
      const pano = chaoLargo(-7, 41, '#ddf0f6') + repete(8, (x, i) => ret(x + 3, -2, 1, 1, '#98d0e2') + ret(x + 7, 4 + i % 2*2, 1, 1, '#c3e3ee') + ret(x + 3, 13, 1, 1, '#98d0e2') + ret(x + 7, 21, 1, 1, '#c3e3ee') + ret(x + 3, 28, 1, 1, '#98d0e2')) + chaoLargo(-5, 1, '#d9924a') + chaoLargo(31, 1, '#d9924a')
        + repete(6, x => ret(x, -8, 5, 1, '#ddf0f6') + ret(x + 1, -9, 3, 1, '#ddf0f6') + ret(x, 34, 5, 1, '#ddf0f6') + ret(x + 1, 35, 3, 1, '#ddf0f6') + ret(x + 2, -7, 1, 1, '#98d0e2') + ret(x + 2, 33, 1, 1, '#98d0e2'));
      const colherzinha = bitmap(quadro(9, 29).el(4, 6, 2.6, 4.2, 'w').r(4, 10, 1, 13, 'w').r(3, 21, 3, 6, 'w').vol('w', 'W', 'v').el(4, 6, 1.1, 2.4, 'v').borda('o').rows, {w:'#e3edf1', W:'#ffffff', v:'#9fbcc8', o:'#2a1712'}, 71, 2);
      const biscoito = (x, y) => bitmap(quadro(13, 13).el(6, 6, 4.8, 4.8, 'b').vol('b', 'B', 's').p(4, 4, 'k').p(8, 5, 'k').p(5, 8, 'k').p(8, 9, 'k').borda('o').rows, {b:'#d9924a', B:'#f2c48f', s:'#a3662b', k:'#3e201b', o:'#2a1712'}, x, y);
      /* o anel de café e o carimbo, em 12 fatias, para rodarem sem girar os pixels */
      const cx = 32, cy = 16, fatia = (x, y) => Math.floor((Math.atan2(y, x)/Math.PI/2 + 1.25)%1*12), rega = [], tinta = [];
      /* tinta e café contrastam com o envelope escolhido */
      const r = dado(9), papel = (ENV_DEF[C.envelope] || ENV_DEF.areia).e1, escuro = tom(papel, ehClara(papel) ? -.72 : .8), claro = tom(papel, ehClara(papel) ? -.42 : .45);
      for (let i = 0; i < 12; i++) { rega.push(''); tinta.push(''); }
      for (let y = -11; y <= 11; y++) for (let x = -11; x <= 11; x++) { const d = Math.hypot(x, y), i = fatia(x, y);
        if (d > 6.6 && d < 8.5 && r() > .12) rega[i] += ret(cx + x, cy + y, 1, 1, claro);
        if ((d >= 9 && d < 10) || (d >= 5.6 && d < 6.4)) tinta[i] += ret(cx + x, cy + y, 1, 1, escuro);
        else if (d >= 7.2 && d < 8.4 && Math.floor((Math.atan2(y, x)/Math.PI/2 + 1)*28) % 2) tinta[i] += ret(cx + x, cy + y, 1, 1, escuro); }
      const coracao = bitmap(['.c.c.','ccccc','ccccc','.ccc.','..c..'], {c:escuro}, cx - 2, cy - 2);
      const selo = bitmap(quadro(11, 13).r(0, 0, 11, 13, 'w').r(1, 1, 9, 11, 'k').r(2, 2, 7, 9, 'a').arte(['.w.w.','wwwww','wwwww','.www.','..w..'], 3, 4).r(0, 2, 1, 1, '.').r(0, 5, 1, 1, '.').r(0, 8, 1, 1, '.').r(0, 11, 1, 1, '.').r(10, 2, 1, 1, '.').r(10, 5, 1, 1, '.').r(10, 8, 1, 1, '.').r(10, 11, 1, 1, '.').rows, {w:'#fcf8f1', k:'#3e201b', a:'#98d0e2'}, 53, 4);
      const linhas = ret(46, 20, 17, 1, escuro) + ret(46, 24, 11, 1, escuro) + [0, 1, 2, 3, 4, 5].map(i => ret(47 + i*2, 18 - i % 2, 1, 1, escuro)).join('');
      const vapor = [0, 1].map(i => `<g class="cs-vapor" style="--i:${i}">${ret(29 + i*5, 5 - i, 1, 2, '#fcf8f1')}${ret(30 + i*5, 3 - i, 1, 2, '#fcf8f1')}</g>`).join('');
      const giro = 'style="transform-box:view-box;transform-origin:44px 16px"';
      return pano + pires(-4, 5, '#fcf8f1', '#c3e3ee') + biscoito(84, 5) + biscoito(90, 14) + colherzinha
        + `<g id="cs-frente" ${giro}>${cartaDePerto(22, 2, true)}${linhas}${selo}`
        + rega.map(p => `<g class="cs-rega">${p}</g>`).join('') + ret(cx + 11, cy + 8, 1, 1, claro) + ret(cx - 9, cy + 9, 1, 1, claro) + tinta.map(p => `<g class="cs-tinta" visibility="hidden">${p}</g>`).join('') + `<g id="cs-coracao" visibility="hidden">${coracao}</g></g>`
        + `<g id="cs-env" ${giro} visibility="hidden">${cartaDePerto(22, 2)}${C.desenho === 'nenhum' ? '' : lacreDePerto(44, 19, 7, true)}</g>`
        + `<g id="cs-xic" style="transform:translate(23px,7px)">${bitmap(xicaraDeCima(true), XICARA_COR, 0, 0)}</g><g id="cs-fumaca">${vapor}</g>`;
    },
    async abrir({ok, T, brilho, todos}){
      const x = $('cs-xic'), f = $('cs-frente'), e = $('cs-env'), rega = todos('.cs-rega'), tinta = todos('.cs-tinta');
      /* "inherit", e não "visible": assim as partes somem junto com a carta */
      const mostra = (g, v) => g.setAttribute('visibility', v ? 'inherit' : 'hidden');
      /* a xícara levanta e vai para o pires */
      mostra($('cs-fumaca'), false);
      await ok(anim(x, [{transform:T(23, 7)},{transform:T(22, 3), offset:.3},{transform:T(6, 3), offset:.75},{transform:T(-2, 7)}], {duration:1100, easing:'steps(26)'}));
      await ok(anim(x, [{transform:T(-2, 7)},{transform:T(-2, 6)},{transform:T(-2, 7)}], {duration:200, easing:'steps(2)'})); await wait(350);
      /* a marca roda: um vão corre pelo anel, cada vez mais depressa */
      for (let i = 0; i < 24; i++) { rega.forEach((g, k) => mostra(g, (k - i + 48) % 12 > 3)); await wait(i < 12 ? 75 : 45); }
      /* e a tinta entra no lugar do café, fatia por fatia */
      for (let i = 0; i < 12; i++) { mostra(rega[i], false); mostra(tinta[i], true); rega.forEach((g, k) => { if (k > i) mostra(g, true); }); await wait(70); }
      mostra($('cs-coracao'), true); brilho(32, 16, ['#3e201b','#d9924a','#fcf8f1']);
      await ok(anim(f, [{transform:'translateY(0)'},{transform:'translateY(1px)'},{transform:'translateY(0)'}], {duration:240, easing:'steps(3)'})); await wait(700);
      /* a carta vira: do outro lado está o lacre */
      await ok(anim(f, [{transform:'scaleX(1)'},{transform:'scaleX(.04)'}], {duration:300, easing:'steps(7)'})); mostra(f, false); mostra(e, true);
      await ok(anim(e, [{transform:'scaleX(.04)'},{transform:'scaleX(1)'}], {duration:320, easing:'steps(7)'}));
      brilho(44, 19, ['#98d0e2','#ffffff','#d9924a']); await wait(520);
    }
  },

  /* Boletos: o vapor do café sopra as contas para longe, e a carta estava embaixo delas */
  cafeboletos:{
    rotulo:'Soprar os boletos', dica:'Toque na xícara de café.', folga:128,
    desenhar(){
      const O = '#2a1712';
      const mesa = chaoLargo(-12, 46, '#d9924a') + chaoLargo(-12, 1, '#f2c48f') + [-1, 11, 23].map(y => chaoLargo(y, 1, '#b9742f') + chaoLargo(y + 1, 1, '#e5a968')).join('') + repete(34, (x, i) => [-6, 5, 17, 29].map((y, k) => ret(x + (i*7 + k*13) % 22, y, 5 + (i + k) % 4, 1, '#c98139')).join('')) + chaoLargo(33, 1, '#a3662b');
      /* um boleto em pé ou deitado; o papel alterna entre branco e areia */
      const boleto = (n, deitado) => { const l = deitado ? 27 : 20, a = deitado ? 18 : 25, q = quadro(l, a).r(1, 1, l - 2, a - 2, 'p').vol('p', 'p', 's'), r = dado(n*31 + 7);
        q.r(3, 3, 4, 3, 'b').r(8, 3, 1, 3, 'k').r(10, 4, l - 14, 1, 'k'); q.r(3, 7, l - 6, 1, 's');
        for (let x = 3; x < l - 3; x += r() < .5 ? 2 : 3) q.r(x, 9, r() < .35 ? 2 : 1, 4, 'k'); q.r(l - 3, 9, 2, 4, 'p').r(l - 2, 1, 1, a - 2, 's');
        for (let y = 15; y < a - 3; y += 2) q.r(3, y, Math.floor((l - 8)*(.5 + r()*.5)), 1, 't'); q.r(l - 7, a - 4, 4, 2, n % 2 ? 'v' : 'b');
        return bitmap(q.borda('o').rows, {p:n % 3 === 1 ? '#f1e3d0' : '#fcf8f1', s:'#d8c6b2', t:'#b9a08c', k:'#3e201b', b:'#98d0e2', v:'#d9924a', o:O}, 0, 0); };
      const lugares = [[-4,-9,1,0],[24,-13,0,1],[53,-9,1,2],[63,3,0,3],[-7,8,0,4],[9,-3,0,5],[48,0,0,6],[11,15,1,7],[41,14,1,8],[28,10,0,9]];
      const contas = lugares.map(([x, y, d, n]) => `<g class="cs-conta" data-x="${x}" data-y="${y}" style="transform:translate(${x}px,${y}px);transform-box:fill-box;transform-origin:center">${boleto(n, d)}</g>`).join('');
      /* sopros de vapor: fitas onduladas, mais finas nas pontas */
      const sopro = v => { const q = quadro(27, 13); for (let x = 0; x < 27; x++) q.r(x, 5 + Math.round(3.2*Math.sin(x/3.6)), 1, x < 3 || x > 23 ? 2 : 4, 'v'); return bitmap(q.vol('v', 'V', 'u').rows, {v:v ? '#c5e6f0' : '#98d0e2', V:'#fcf8f1', u:v ? '#98d0e2' : '#5f9db3'}, 0, 0); };
      const vapor = [0, 1, 2].map(i => `<g class="cs-vapor" style="--i:${i}">${[0, 1, 2, 3, 4].map(j => ret(34 + i*4 + [0, 1, 1, 0, -1][(j + i) % 5], 11 - j - i % 2*3, 1, 1, '#fcf8f1')).join('')}</g>`).join('');
      return mesa + `<g id="cs-env">${cartaDePerto(18, 3)}${C.desenho === 'nenhum' ? '' : lacreDePerto(40, 20, 7, true)}</g>` + contas
        + Array.from({length:8}, (_, i) => `<g class="cs-sopro" opacity="0">${sopro(i % 2)}</g>`).join('')
        + `<g id="cs-xic" style="transform:translate(28px,2px)">${pires(0, 0)}${bitmap(xicaraDeCima(false), XICARA_COR, 2, 2)}</g>`
        + `<g id="cs-fumaca">${vapor}</g>`;
    },
    async abrir({ok, T, brilho, todos, fora, topo}){
      const x = $('cs-xic'), e = $('cs-env'), r = dado(23);
      /* a xícara treme e solta o vapor para todos os lados */
      await ok(anim(x, [{transform:T(28, 2)},{transform:T(27, 2)},{transform:T(29, 2)},{transform:T(28, 2)}], {duration:220, iterations:3, easing:'steps(3)'}));
      $('cs-fumaca').setAttribute('visibility', 'hidden');
      const sopra = todos('.cs-sopro').map((s, i) => { const a = i*Math.PI/4 + .3, X = Math.round(31 + Math.cos(a)*(40 + fora)), Y = Math.round(6 + Math.sin(a)*34); return ok(anim(s, [{opacity:0, transform:T(31, 6)},{opacity:1, transform:T(Math.round(31 + (X - 31)*.2), Math.round(6 + (Y - 6)*.25)), offset:.2},{opacity:1, transform:T(Math.round(31 + (X - 31)*.7), Math.round(6 + (Y - 6)*.7)), offset:.75},{opacity:0, transform:T(X, Y)}], {duration:1500, delay:i*70, easing:'steps(30)'})); });
      /* as contas voam, uma depois da outra, para fora da tela */
      const voa = todos('.cs-conta').reverse().map((c, i) => { const X = +c.dataset.x, Y = +c.dataset.y, lado = X < 26 ? -1 : 1, longe = (80 + fora)*lado, sobe = Math.round(-8 - r()*(topo*.4 + 14));
        return ok(anim(c, [{transform:T(X, Y)},{transform:T(X - lado*2, Y - 2) + ` rotate(${-lado*5}deg)`, offset:.18},{transform:T(X + Math.round(longe*.45), Y + Math.round(sobe*.6)) + ` rotate(${lado*50}deg)`, offset:.6},{transform:T(X + longe, Y + sobe) + ` rotate(${lado*130}deg)`}], {duration:1250, delay:380 + i*110, easing:'steps(34)'})); });
      await Promise.all([...sopra, ...voa]);
      /* a xícara abre espaço e a carta aparece inteira */
      await ok(anim(x, [{transform:T(28, 2)},{transform:T(46, -5), offset:.5},{transform:T(66, -11)}], {duration:800, easing:'steps(22)'}));
      brilho(40, 18, ['#98d0e2','#fcf8f1','#d9924a']);
      await ok(anim(e, [{transform:'translateY(0)'},{transform:'translateY(-3px)'},{transform:'translateY(0)'}], {duration:420, easing:'steps(6)'})); await wait(480);
    }
  }
});
