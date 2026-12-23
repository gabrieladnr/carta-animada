/* ---- Pampa, Pantanal e Amazônia, de dia e de noite ---- */
/* vaga-lume: luz pequena com um halo em volta */
const vagalume = (c = '#f3e27a') => ret(-1, -1, 3, 3, c, .28) + ret(0, 0, 1, 1, '#fffbd0');
/* aguapé (camalote): folhas redondas que boiam, com flor lilás */
const aguape = (c = {v:'#4f9a4a', V:'#a4dc7a', s:'#2f6b38', f:'#a98ad8', F:'#e8d8ff', o:'#173a24'}) => { const fl = (w, h, x, y) => bitmap(quadro(w*2 + 4, Math.ceil(h*2) + 4).el(w + 1, h + 1, w, h, 'v').vol('v', 'V', 's').lin(w + 1, h + 1, w*2, h, 's').borda('o').rows, c, x, y);
  return fl(5, 2, 9, 4) + fl(5, 2.4, 0, 6) + fl(5, 2.4, 14, 6) + fl(4, 2, 8, 8) + bitmap(['..F..','.fFf.','fFfFf','.fFf.','fFfFf','.fff.'], c, 1, 0); };
/* pétala pontuda, com contorno próprio: ang 0 aponta para cima */
const petala = (cx, cy, ang, comp, larg, c, cl, o) => { const q = quadro(37, 27), a = ang*Math.PI/180; for (let y = 0; y < 27; y++) for (let x = 0; x < 37; x++) { const X = x - 18, Y = 22 - y, t = (X*Math.sin(a) + Y*Math.cos(a))/comp, d = X*Math.cos(a) - Y*Math.sin(a); if (t < 0 || t > 1) continue; const w = larg*Math.sin(Math.pow(t, .75)*Math.PI)*.5 + .35; if (Math.abs(d) <= w) q.p(x, y, d < -w*.25 ? 'l' : 'c'); } return bitmap(q.borda('o').rows, {c, l:cl, o}, cx - 18, cy - 22); };

Object.assign(CENAS, {
  queroquero:{
    rotulo:'Chegar perto do quero-quero', dica:'Toque no capim, mas chegue devagar.',
    desenhar(){
      const coxilha = (passo, y, alt, c, l) => repete(passo, (x, i) => { const q = quadro(passo*2, 22); for (let k = 0; k < passo*2; k++) { const h = Math.round(Math.sin(k/(passo*2)*Math.PI)*(alt + i % 2*2)); q.r(k, 21 - h, 1, h + 1, 'm').p(k, 21 - h, 'l'); } return bitmap(q.rows, {m:c, l}, x, y); });
      /* umbu solitário e galpão, bem ao longe */
      const umbu = bitmap(quadro(27, 21).el(13, 7, 11, 5.6, 'v').el(6, 9, 5, 4, 'v').el(20, 9, 5, 4, 'v').r(11, 12, 5, 8, 't').r(9, 18, 9, 2, 't').vol('v', 'V', 's').vol('t', 'T', 't').borda('o').rows, {v:'#4f7f3f', V:'#86b45a', s:'#35602f', t:'#6b4a30', T:'#9a7048', o:'#22361f'}, 56, -1);
      const galpao = quadro(21, 13).r(2, 6, 17, 6, 'p').vol('p', 'P', 'q').r(8, 7, 5, 5, 'd').borda('o'); for (let i = 0; i < 4; i++) galpao.r(5 - i, 2 + i, 11 + i*2, 1, i % 2 ? 'c' : 'C');
      const boi = (x, y, c) => bitmap(['.......aa','aaaaaaaaa','abbaaaaa.','aaabaaa..','a.a.a.a..'], {a:c, b:'#fff6e6'}, x, y);
      const cerca = repete(14, x => ret(x, 17, 1, 8, '#6b4a30') + ret(x, 17, 1, 1, '#a87c50')) + chaoLargo(19, .5, '#7a6248') + chaoLargo(22, .5, '#7a6248');
      const chao = chaoLargo(25, 9, '#7ea548') + chaoLargo(25, 1, '#b7d56c') + chaoLargo(31, 3, '#5f8636');
      /* quero-quero: topete, peito preto, barriga branca, pernas vermelhas */
      const qc = {g:'#9a8f86', G:'#c4bab0', d:'#6f655e', k:'#23201f', w:'#ffffff', r:'#d8483a', v:'#5f8f7a', o:'#1a1615'};
      const ave = p => { const q = quadro(36, 29), y = p === 'B' ? 1 : 0; q.lin(3, 13, 9, 14, 'k', 3).r(2, 13, 2, 2, 'w').el(13, 14 + y, 7.6, 4.6, 'g').vol('g', 'G', 'd').el(13, 17 + y, 6.4, 2.2, 'w').el(19, 13 + y, 3.4, 3.8, 'k').el(22, 7 + y, 3.8, 3.4, 'g').vol('g', 'G', 'd').r(20, 10 + y, 4, 2, 'k').r(24, 5 + y, 2, 5, 'k').r(23, 4 + y, 2, 1, 'k').lin(19, 5 + y, 13, 1 + y, 'k').r(21, 6 + y, 2, 2, 'r').p(22, 6 + y, 'o').r(26, 7 + y, 4, 1, 'r').r(29, 7 + y, 2, 1, 'k').r(8, 13 + y, 7, 1, 'v').r(9, 14 + y, 5, 1, 'd');
        if (p === 'G') q.r(26, 7, 5, 1, '.').lin(26, 6, 30, 5, 'r').lin(26, 8, 29, 10, 'r'); if (p === 'V') q.lin(14, 12, 8, 1, 'k', 4).lin(15, 12, 11, 2, 'w', 3).lin(16, 12, 19, 0, 'g', 3).p(12, 0, 'r');
        q.r(12, 19, 1, 8, 'r').r(16, 19, 1, 8, 'r').r(12, 26, 3, 1, 'r').r(16, 26, 3, 1, 'r'); return bitmap(q.borda('o').rows, qc); };
      const nin = bitmap(quadro(21, 8).el(10, 5, 9, 2.6, 'p').vol('p', 'P', 's').borda('o').rows, {p:'#c9a45a', P:'#ecd08a', s:'#8f6d34', o:'#4a361a'}, 36, 23);
      const fala = [[0,0],[5,-3]].map(([x, y], i) => `<g class="cs-fala" opacity="0">${ret(60 + x*1.6, 2 + y, 1, 4, '#2a2018')}${ret(62 + x*1.6, 1 + y, 1, 6, '#2a2018')}</g>`).join('');
      return coxilha(38, 1, 13, '#a9cf8a', '#c8e6a4') + coxilha(29, 6, 9, '#93bf66', '#b7d98a') + bitmap(galpao.rows, {p:'#d8c09a', P:'#f3e2c0', q:'#a88d66', d:'#5a3f2a', c:'#8a5a34', C:'#b98755', o:'#3a2a1c'}, 3, 6) + umbu + boi(30, 14, '#7a4a30') + boi(-8, 17, '#e8ddca') + boi(-22, 15, '#7a4a30') + boi(96, 14, '#7a4a30') + cerca + chao + capimAlto(27, ['#93b84e','#a9cb5c','#6f9640'], 7, 2, 3, 6)
        + nin + cartinha(43, 19) + `<g id="cs-qq" class="spr" data-f="A" style="transform:translate(16px,0px)">${['A','B','G','V'].map(f => `<g class="c${f === 'G' ? 'C' : f === 'V' ? 'D' : f}">${ave(f)}</g>`).join('')}</g>` + fala + capimAlto(34, ['#5f8636','#86ad48','#a9cb5c'], 23, 2, 3, 8);
    },
    async abrir({ok, T, brilho, todos, ciclo}){
      const q = $('cs-qq'), e = $('cs-env'), f = todos('.cs-fala');
      /* percebe alguém chegando, avisa duas vezes e abre as asas */
      q.dataset.f = 'B'; await wait(250); q.dataset.f = 'A'; await wait(250);
      for (let i = 0; i < 2; i++) { q.dataset.f = 'C'; f.forEach(x => anim(x, [{opacity:1},{opacity:1}], {duration:1})); await ok(anim(q, [{transform:T(16,0)},{transform:T(18,-1)},{transform:T(16,0)}], {duration:260, easing:'steps(3)'})); f.forEach(x => anim(x, [{opacity:0},{opacity:0}], {duration:1})); q.dataset.f = 'A'; await wait(150); }
      let c = ciclo(q, ['D','A'], 130); await ok(anim(q, [{transform:T(16,0)},{transform:T(18,-8), offset:.4},{transform:T(16,0)}], {duration:900, easing:'steps(12)'})); clearInterval(c); q.dataset.f = 'A'; await wait(450);
      /* vê que é amigo, dá uns passinhos para trás e empurra a carta */
      c = ciclo(q, ['A','B'], 120); await ok(anim(q, [{transform:T(16,0)},{transform:T(8,0)}], {duration:650, easing:'steps(8)'})); clearInterval(c); q.dataset.f = 'B'; await wait(200);
      await ok(anim(q, [{transform:T(8,0)},{transform:T(17,1)}], {duration:260, easing:'steps(5)'})); q.dataset.f = 'A';
      anim(q, [{transform:T(17,1)},{transform:T(12,0)}], {duration:350, easing:'steps(4)'});
      await ok(anim(e, [{transform:'translate(0,0)'},{transform:'translate(6px,-8px)', offset:.5},{transform:'translate(10px,-3px)'}], {duration:520, easing:'steps(9)'}));
      brilho(56, 18, ['#ffffff','#b7d56c','#f1e8d2','#d8483a']); await wait(450);
    }
  },

  fogodechao:{
    rotulo:'Soprar o fogo de chão', dica:'Toque na fogueira para o fogo subir.', ceu:true,
    desenhar(){
      const r = dado(61); let est = '';
      /* céu enorme: estrelas soltas e uma faixa de Via Láctea */
      for (let i = 0; i < 110; i++) est += ret(Math.floor(-150 + r()*380), Math.floor(-14 + r()*34), 1, 1, ['#ffffff','#a9b8ee','#f6c667'][i % 3], (.3 + r()*.6).toFixed(2));
      for (let i = 0; i < 260; i++) { const t = r(), x = -120 + t*320, y = 17 - t*30 + (r() + r() - 1)*9; est += ret(Math.floor(x), Math.floor(y), 1, 1, r() < .3 ? '#dfe4ff' : '#7f8cc8', (.25 + r()*.45).toFixed(2)); }
      const cruz = [[66,-4],[66,4],[63,0],[69,-1]].map(([x, y]) => ret(x - 1, y, 3, 1, '#ffffff') + ret(x, y - 1, 1, 3, '#ffffff')).join('');
      const cox = repete(44, (x, i) => { const q = quadro(88, 14); for (let k = 0; k < 88; k++) { const h = Math.round(Math.sin(k/88*Math.PI)*(8 + i % 2*3)); q.r(k, 13 - h, 1, h + 1, 'm'); } return bitmap(q.rows, {m:'#1b2444'}, x, 14); });
      const chao = chaoLargo(27, 7, '#232c4c') + chaoLargo(27, 1, '#3f4c7c') + chaoLargo(31, 3, '#1a2140');
      /* cavalo descansando, com a luz do fogo nas costas */
      const cav = quadro(36, 27).el(17, 11, 10, 5, 'c').lin(25, 10, 30, 6, 'c', 6).el(31, 7, 3, 3, 'c').lin(31, 8, 34, 13, 'c', 4).r(29, 1, 2, 4, 'c').lin(27, 3, 24, 11, 'k', 3).lin(8, 9, 4, 19, 'k', 3); for (const x of [9, 13, 22, 26]) cav.r(x, 14, 3, 12, 'c').r(x, 23, 3, 3, 'k'); cav.vol('c', 'C', 's').p(32, 7, 'k').r(12, 6, 9, 3, 'm').r(12, 6, 9, 1, 'M').borda('o');
      /* tripé, chaleira e cuia de chimarrão */
      const trempe = quadro(27, 25).lin(13, 1, 3, 23, 'f', 1).lin(13, 1, 23, 23, 'f', 1).r(13, 2, 1, 7, 'f').el(13, 12, 4, 3, 'p').r(10, 9, 7, 1, 'p').r(16, 10, 4, 1, 'p').p(19, 9, 'p').vol('p', 'P', 's').r(12, 8, 3, 1, 'P');
      const cuia = bitmap(quadro(12, 14).el(5, 9, 3.6, 3.6, 'c').r(3, 5, 5, 2, 'c').vol('c', 'C', 's').r(3, 5, 5, 1, 'v').lin(6, 5, 9, 1, 'b').r(2, 6, 7, 1, 'b').borda('o').rows, {c:'#8a4f2c', C:'#c07c4a', s:'#5e321a', v:'#7fae4a', b:'#dfe4ee', o:'#120c14'}, 53, 16);
      const chama = f => { const q = quadro(21, 20), alt = f === 'A' ? [9,13,16,12,8] : [11,12,14,14,7]; alt.forEach((h, i) => q.lin(3 + i*3.6, 18, 4 + i*3 + (f === 'A' ? 0 : 1), 19 - h*.9, 'r', 4)); alt.forEach((h, i) => i && i < 4 && q.lin(4 + i*3.4, 18, 5 + i*2.9, 19 - h*.62, 'l', 3)); q.lin(10, 18, 10, 11, 'y', 3); return bitmap(q.rows, {r:'#e2501e', l:'#ff9a34', y:'#ffe08a'}); };
      const lenha = ret(30, 26, 20, 2, '#5a3a24') + ret(32, 25, 6, 2, '#7a5030') + ret(41, 25, 7, 2, '#7a5030') + ret(30, 26, 2, 2, '#a87848') + ret(48, 26, 2, 2, '#a87848') + ret(26, 27, 4, 2, '#5a6488') + ret(50, 27, 4, 2, '#5a6488') + ret(35, 28, 10, 1, '#3a2418');
      const fa = Array.from({length:46}, (_, i) => `<g class="cs-fa" opacity="0">${ret(0, 0, 1, 1, ['#ffe08a','#ff9a34','#ff6a2a'][i % 3])}</g>`).join('');
      return est + cruz + cox + chao + `<g id="cs-clarao" opacity=".3">${[[38,17],[29,13],[20,9]].map(([a, b]) => bitmap(quadro(79, 19).el(39, 18, a, b, 'h').rows, {h:'#f28c38'}, 1, 9)).map(x => `<g opacity=".4">${x}</g>`).join('')}${ret(6, 28, 68, 2, '#f28c38', .35)}${ret(14, 30, 52, 2, '#f28c38', .25)}</g>` + bitmap(cav.rows.map(l => [...l].reverse().join('')), {c:'#7a4a30', C:'#c07a44', s:'#4e2c1e', k:'#1c1218', m:'#a8301f', M:'#e0603a', o:'#0d0a14'}, 74, 2) + bitmap(cav.rows, {c:'#5a4454', C:'#8a6a72', s:'#3a2c3c', k:'#15101a', m:'#26315a', M:'#4a5a94', o:'#0d0a14'}, -27, 2)
        + lenha + `<g id="cs-fogo" class="spr" data-f="A" style="transform:translate(35px,18px) scale(.5,.5)"><g class="cA">${chama('A')}</g><g class="cB">${chama('B')}</g></g>` + bitmap(trempe.rows, {f:'#56649a', p:'#3a4160', P:'#8a94bc', s:'#20253e'}, 27, 3) + cuia + tufos(28, ['#3f4c7c','#2f3a64'], 17, 7) + fa + `<g id="cs-brasa" opacity="0">${ret(33, -7, 15, 11, '#f28c38', .45)}${ret(35, -5, 11, 7, '#ffb45a', .8)}</g>` + cartinha(37, -4, true);
    },
    async abrir({ok, T, brilho, todos, ciclo}){
      const f = $('cs-fogo'), e = $('cs-env'), r = dado(5); ciclo(f, ['A','B'], 120);
      /* o vento sopra e o fogo cresce atrás da chaleira */
      const E = (s) => ({transform:`translate(${40 - 10.5*s}px,${28 - 19.5*s}px) scale(${s},${s})`});
      anim($('cs-clarao'), [{opacity:.3},{opacity:.85},{opacity:.65}], {duration:1300, easing:'steps(6)'});
      await ok(anim(f, [E(.5), E(.65), E(.6), E(1), E(.95)], {duration:1300, easing:'steps(9)'}));
      /* as faíscas sobem dançando e desenham a carta no céu */
      const borda = []; for (let x = 0; x < 11; x += 1.1) borda.push([35 + x, -5], [35 + x, 2]); for (let y = 0; y < 7; y += 1.4) borda.push([35, -5 + y], [45, -5 + y]); for (let k = 0; k < 8; k++) borda.push([36 + k*.6 + (k > 3 ? 0 : 0), -4 + k*.5], [44 - k*.6, -4 + k*.5]);
      todos('.cs-fa').forEach((p, i) => { const [x, y] = borda[i % borda.length], a = r()*6.28, k = [{opacity:0, transform:T(40 + r()*6 - 3, 20)}]; for (let j = 1; j < 6; j++) { const t = j/6; k.push({opacity:1, transform:T(40 + Math.sin(a + t*7)*(10 - t*4) + (x - 40)*t, 20 + (y - 20)*t)}); } k.push({opacity:1, transform:T(Math.round(x), Math.round(y))}, {opacity:1, transform:T(Math.round(x), Math.round(y))}); anim(p, k, {duration:1900, delay:i*22, easing:'linear'}); });
      await wait(2500); e.setAttribute('visibility', 'visible'); const h = $('cs-brasa'); anim(h, [{opacity:0},{opacity:1}], {duration:400, easing:'steps(3)'});
      await ok(anim(e, [{opacity:0},{opacity:.4},{opacity:1}], {duration:500, easing:'steps(3)'})); todos('.cs-fa').forEach(p => anim(p, [{opacity:1},{opacity:0}], {duration:400, easing:'steps(3)'}));
      brilho(40, -2, ['#ffe08a','#ff9a34','#ffffff']); anim(f, [E(.95), E(.6)], {duration:800, easing:'steps(6)'});
      anim(h, [{transform:'translateY(0)'},{transform:'translateY(6px)'}], {duration:900, easing:'steps(6)'}); await ok(anim(e, [{transform:'translateY(0)'},{transform:'translateY(6px)'}], {duration:900, easing:'steps(6)'})); await wait(150);
    }
  },

  tuiuiu:{
    rotulo:'Esperar a cheia', dica:'Toque na água para a cheia chegar.',
    desenhar(){
      const mata = repete(17, (x, i) => bitmap(quadro(23, 14).el(11, 9, 10, 6 + i % 3, 'v').el(5, 11, 5, 4, 'v').rows, {v:i % 2 ? '#8fc4a4' : '#84ba9a'}, x, 6)) + repete(61, (x, i) => { let o = ret(x + 20, 1, 1, 17, '#6f9f8a'); for (const [a, b] of [[-5,2],[-4,-1],[-1,-3],[2,-3],[5,-1],[6,2]]) o += bitmap(quadro(15, 11).lin(7, 5, 7 + a, 5 + b, 'v', 2).rows, {v:'#6fa88c'}, x + 13, -4); return o; });
      const terra = chaoLargo(19, 15, '#b7cf7a') + chaoLargo(19, 1, '#dcec9e') + repete(31, (x, i) => bitmap(quadro(23, 5).el(11, 2, 10, 1.6, 'l').rows, {l:'#93b45c'}, x + i*7 % 11, 21 + i % 2*3));
      const agua = `<g id="cs-agua" style="transform:translateY(7px)">${chaoLargo(20, 11, '#6fbcc4')}${chaoLargo(20, 1, '#dff6f2')}${chaoLargo(26, 5, '#56a5b2')}${repete(15, (x, i) => `<g class="cs-onda" style="--i:${i % 5}">${ret(x + i*7 % 12, 22 + i % 4*2, 6, 1, '#c9eeea')}</g>`)}</g>`;
      /* tuiuiú: a maior ave voadora do Pantanal, de pescoço preto e colar vermelho */
      const tc = {w:'#ffffff', W:'#ffffff', s:'#cfd6d2', k:'#23262b', K:'#4a4f58', r:'#d8362a', R:'#ff6a54', o:'#14161a'};
      const tui = p => { const q = quadro(44, 40); q.lin(3, 19, 9, 17, 'w', 4).el(14, 16, 9, 5.4, 'w').vol('w', 'W', 's').r(5, 19, 9, 1, 's').r(7, 21, 8, 1, 's');
        if (p === 'B') { q.curva(20, 14, 30, 5, 31, 13, 'k', 4).el(31, 14, 2.8, 2.6, 'k').lin(32, 16, 37, 24, 'k', 3).lin(33, 16, 38, 24, 'K', 1).r(19, 12, 4, 4, 'r').r(20, 12, 2, 1, 'R').p(32, 14, 'w'); }
        else { q.curva(20, 14, 26, 11, 23, 4, 'k', 4).el(24, 4, 3, 2.6, 'k').lin(26, 4, 38, p === 'C' ? 4 : 7, 'k', 3).lin(26, 3, 38, p === 'C' ? 3 : 6, 'K', 1).r(20, 11, 4, 4, 'r').r(20, 11, 3, 1, 'R').p(25, 3, 'w'); }
        q.r(12, 21, 1, 12, 'k').r(17, 21, 1, 12, 'k').r(11, 26, 3, 1, 'k').r(16, 26, 3, 1, 'k'); return bitmap(q.borda('o').rows, tc); };
      const junco = (x, y) => [0,2,3,5].map((k, i) => ret(x + k, y - 9 + i % 3*2, 1, 12 - i % 3*2, i % 2 ? '#5b8f4a' : '#7fae5a')).join('') + ret(x + 2, y - 10, 1, 4, '#8a5a34') + ret(x + 5, y - 7, 1, 4, '#8a5a34');
      const garca = (x, y) => bitmap(['.ww....','..w....','..w....','..www..','..wwww.','...ww..','...k...','...k...'], {w:'#ffffff', k:'#5a6a64'}, x, y);
      return mata + terra + garca(68, 12) + garca(-14, 13) + garca(92, 13) + junco(61, 23) + junco(-8, 22) + junco(84, 22) + `<g id="cs-tui" class="spr" data-f="A" style="transform:translate(2px,-4px)">${['A','B','C'].map(f => `<g class="c${f}">${tui(f)}</g>`).join('')}</g>` + agua
        + `<g id="cs-boia" visibility="hidden">${`<g style="transform:translate(-9px,3px)">${aguape()}</g>`}${cartinha(0, 1)}</g>`;
    },
    async abrir({ok, T, brilho, ciclo, fora}){
      const t = $('cs-tui'), b = $('cs-boia'), e = $('cs-env');
      /* a água sobe devagar pelo campo */
      await wait(200); anim($('cs-agua'), [{transform:'translateY(7px)'},{transform:'translateY(3px)'}], {duration:2600, easing:'steps(4)'});
      b.setAttribute('visibility', 'visible'); const k = [], ini = 84 + fora;
      for (let i = 0; i <= 16; i++) k.push({transform:`translate(${Math.round(ini + (39 - ini)*i/16)}px,${17 + [0,0,1,1][i % 4]}px)`});
      const nada = anim(b, k, {duration:3000 + fora*8, easing:'cubic-bezier(.3,.4,.5,1)'});
      await wait(1100); t.dataset.f = 'C'; await wait(500); t.dataset.f = 'A'; await ok(nada); await wait(250);
      /* ele abaixa o pescoço e pega a carta com o bico enorme */
      t.dataset.f = 'B'; await wait(450);
      await ok(anim(t, [{transform:T(2,-4)},{transform:T(3,-4)},{transform:T(2,-4)}], {duration:240, iterations:2, easing:'steps(2)'}));
      const g = e.parentNode; g.parentNode.append(e); const pos = (x, y) => T(x, y);
      anim(e, [{transform:pos(39,17)},{transform:pos(38,10), offset:.4},{transform:pos(37,-1)}], {duration:380, easing:'steps(5)'}); await wait(120); t.dataset.f = 'C'; await wait(280);
      brilho(41, 2, ['#ffffff','#dff6f2','#d8362a']); await wait(550);
    }
  },

  luanagua:{
    rotulo:'Acordar os vaga-lumes', dica:'Toque no reflexo da lua.', ceu:true,
    desenhar(){
      const r = dado(83); let est = ''; for (let i = 0; i < 46; i++) est += ret(Math.floor(-150 + r()*380), Math.floor(-12 + r()*22), 1, 1, '#dce6e8', (.25 + r()*.6).toFixed(2));
      const lua = bitmap(quadro(17, 17).el(8, 8, 7, 7, 'l').vol('l', 'L', 's').el(6, 6, 1.5, 1.3, 's').el(10, 9, 2, 1.6, 's').el(6, 11, 1, .8, 's').rows, {l:'#f3e6b4', L:'#fffbe0', s:'#d9c98e'}, 32, -2);
      /* carandás, as palmeiras do Pantanal, em silhueta */
      const carand = (x, h, c) => { const q = quadro(21, h + 8); q.r(10, 7, 2, h, 'c'); for (let a = 0; a < 9; a++) { const g = -Math.PI*1.12 + a*Math.PI*1.24/8; q.lin(10.5, 7, 10.5 + Math.cos(g)*8, 7 + Math.sin(g)*6, 'c', a % 2 ? 1 : 2); } return bitmap(q.rows, {c}, x, 17 - h - 7); };
      const mata = repete(19, (x, i) => bitmap(quadro(25, 10).el(12, 8, 11, 4 + i % 3, 'v').rows, {v:'#0b2029'}, x, 9)) + chaoLargo(16, 3, '#0b2029');
      const agua = chaoLargo(18, 16, '#1c4350') + chaoLargo(18, 1, '#3f7480') + chaoLargo(25, 9, '#173843');
      const reflexo = [[19,17],[20,13],[21,19],[23,11],[24,15],[26,9],[28,12],[30,7]].map(([y, w], i) => `<g class="cs-onda" style="--i:${i % 4}">${ret(Math.round(40.5 - w/2) + (i % 2 ? 1 : -1), y, w, 1, '#f3e6b4')}</g>`).join('');
      /* olhos de jacaré brilhando na água, só observando */
      const jac = `<g id="cs-jac" style="transform:translate(66px,23px)">${bitmap(['..aa...aa.........','.aeeaaaeeaaaaa.aa.','aaaaaaaaaaaaaaaaaa'], {a:'#0d2129', e:'#ff9a4a'})}${ret(-2, 3, 22, 1, '#3f7480')}</g>`;
      const margem = bitmap(quadro(210, 13).el(150, 12, 32, 8, 'm').r(0, 5, 150, 8, 'm').vol('m', 'M', 'm').rows, {m:'#142f2a', M:'#3a6a54'}, -157, 21) + capimAlto(24, ['#2f5a48','#21463a','#4a7a5e'], 9, 3, 4, 8).replace(/<rect x="(\d+)"/g, (m, x) => +x > 15 ? m + ' display="none"' : m);
      const vag = Array.from({length:18}, (_, i) => `<g class="cs-vl" style="transform:translate(${Math.round(-20 + r()*120)}px,${Math.round(-2 + r()*18)}px)"><g class="cs-vaga" style="--i:${i}">${vagalume()}</g></g>`).join('');
      return est + `<g opacity=".12">${bitmap(quadro(29, 29).el(14, 14, 13, 13, 'h').rows, {h:'#fff3c8'}, 26, -8)}</g>` + lua + carand(3, 19, '#0b2029') + carand(62, 22, '#0b2029') + carand(74, 14, '#10303b') + carand(-28, 20, '#0b2029') + carand(96, 18, '#0b2029') + mata + agua + reflexo + jac
        + `<g id="cs-boia" visibility="hidden"><g style="transform:translate(-9px,3px)">${aguape({v:'#2f6b50', V:'#5f9f78', s:'#1f4a3a', f:'#8f86c8', F:'#c9c2f0', o:'#0c1f24'})}</g>${cartinha(0, 1)}</g>` + margem + vag;
    },
    async abrir({ok, T, brilho, todos, fora}){
      const v = todos('.cs-vl'), b = $('cs-boia'), n = v.length;
      /* os vaga-lumes se juntam e desenham um caminho de luz sobre a água */
      const via = i => { const t = i/(n - 1); return [74 - t*56, 17 - Math.sin(t*Math.PI)*5 + (i % 2 ? 2 : -1)]; };
      v.forEach((x, i) => { const m = getComputedStyle(x).transform.match(/-?[\d.]+/g).slice(4).map(Number), [a, c] = via(i); anim(x, [{transform:T(m[0], m[1])},{transform:T((m[0] + a)/2, Math.min(m[1], c) - 6)},{transform:T(Math.round(a), Math.round(c))}], {duration:1300, delay:i*35, easing:'steps(16)'}); });
      anim($('cs-jac'), [{transform:T(66,23)},{transform:T(60,23)}], {duration:3800, delay:900, easing:'steps(6)'});
      await wait(1500); b.setAttribute('visibility', 'visible'); const k = [], ini = 82 + fora;
      for (let i = 0; i <= 18; i++) { const x = Math.round(ini + (20 - ini)*i/18); k.push({transform:`translate(${x}px,${20 + [0,0,1,1][i % 4]}px)`}); }
      /* a carta segue o caminho, e cada luz pisca quando ela passa */
      v.forEach((x, i) => anim(x.firstChild, [{opacity:1},{opacity:.2},{opacity:1}], {duration:350, delay:700 + i*130, easing:'steps(2)'}));
      await ok(anim(b, k, {duration:3200 + fora*8, easing:'cubic-bezier(.3,.4,.6,1)'}));
      v.forEach((x, i) => { const a = i/n*6.28, [p, q] = via(i); anim(x, [{transform:T(Math.round(p), Math.round(q))},{transform:T(Math.round(23 + Math.cos(a)*11), Math.round(20 + Math.sin(a)*7))}], {duration:700, easing:'steps(9)'}); });
      await wait(750); brilho(24, 22, ['#f3e27a','#fffbd0','#ffffff']); await wait(400);
    }
  },

  arara:{
    rotulo:'Esperar a chuva passar', dica:'Toque na floresta e espere a chuva passar.',
    desenhar(){
      /* camadas de floresta, com troncos altos e cipós */
      const fundo = repete(19, (x, i) => ret(x + 7, 0, 3 + i % 2, 28, '#2f7350')) + repete(23, (x, i) => bitmap(quadro(31, 15).el(15, 6, 14, 6, 'v').el(7, 9, 6, 4, 'v').el(23, 9, 6, 4, 'v').rows, {v:i % 2 ? '#2f7a52' : '#287048'}, x, -9 + i % 3*2));
      const samauma = (x, inv) => { const q = quadro(26, 42).r(9, 0, 7, 40, 't').lin(9, 28, 1, 40, 't', 4).lin(16, 28, 24, 40, 't', 4).lin(12, 30, 12, 41, 't', 4).vol('t', 'T', 's'); for (let y = 3; y < 38; y += 5) q.r(11, y, 1, 3, 's'); return bitmap(inv ? q.borda('o').rows.map(l => [...l].reverse().join('')) : q.borda('o').rows, {t:'#8a6f56', T:'#b89a7a', s:'#5e4a3a', o:'#22301f'}, x, -11); };
      const alto = x => ret(x + 8, -90, 9, 80, '#22301f') + ret(x + 9, -90, 7, 80, '#8a6f56') + ret(x + 9, -90, 1, 80, '#b89a7a') + ret(x + 14, -90, 2, 80, '#5e4a3a');
      const cipo = (x, h) => Array.from({length:h}, (_, k) => ret(x + Math.round(Math.sin(k*.45)*1.4), -8 + k, 1, 1, '#4f9a4a')).join('') + [5, 11, 17].filter(k => k < h).map(k => ret(x - 1, -8 + k, 2, 2, '#7fc45a')).join('');
      const rio = chaoLargo(27, 7, '#8a6a3a') + chaoLargo(27, 1, '#c9a868') + repete(17, (x, i) => ret(x + i*5 % 11, 29 + i % 2*2, 7, 1, '#a8854e'));
      const folhao = (x, y, inv) => { const q = quadro(20, 13); for (let k = 0; k < 17; k++) { const h = Math.round(Math.sin(k/16*Math.PI)*4.6); q.r(k + 1, 6 - h, 1, h*2 + 1, 'v'); } q.vol('v', 'V', 's').r(1, 6, 17, 1, 'n'); for (const k of [4, 8, 12]) q.lin(k, 6, k + 3, 3, 'n').lin(k, 6, k + 3, 9, 'n').p(k + 1, 11, '.').p(k + 1, 2, '.'); return bitmap(inv ? q.borda('o').rows.map(l => [...l].reverse().join('')) : q.borda('o').rows, {v:'#3f8f46', V:'#7fc45a', s:'#2a6636', n:'#b5e08a', o:'#143420'}, x, y); };
      const heli = (x, y) => [0,1,2,3].map(k => bitmap(k % 2 ? ['.rrr','rrry','.ry.'] : ['rrr.','yrrr','.yr.'], {r:'#e2402e', y:'#f2c93c'}, x + (k % 2 ? 1 : -1), y + k*3)).join('');
      /* galho onde ela pousa */
      const galho = bitmap(quadro(48, 9).lin(47, 3, 14, 4, 't', 3).lin(14, 4, 2, 6, 't', 2).lin(28, 4, 21, 8, 't', 1).vol('t', 'T', 's').borda('o').rows, {t:'#8a6f56', T:'#b89a7a', s:'#5e4a3a', o:'#22301f'}, 36, 17) + bitmap(quadro(13, 7).el(6, 3, 5, 2.4, 'v').vol('v', 'V', 's').borda('o').rows, {v:'#3f8f46', V:'#8fd06a', s:'#2a6636', o:'#143420'}, 33, 19);
      /* arara-canga: vermelha, com asas amarelas e azuis */
      const ac = {r:'#d8322a', R:'#ff6a54', d:'#9c1f22', y:'#f5c72e', b:'#2f6fc4', B:'#6fa8f0', w:'#fff6ea', k:'#1e1a1c', o:'#2a0f14'};
      const corpo = q => q.lin(17, 12, 34, 18, 'r', 3).lin(20, 14, 35, 19, 'b', 1).el(14, 11, 6.6, 4, 'r').el(7, 8, 4, 3.8, 'r').vol('r', 'R', 'd').el(5.6, 8, 1.8, 2, 'w').p(6, 7, 'k').r(1, 7, 3, 2, 'w').r(1, 9, 2, 2, 'k').p(2, 11, 'k').p(0, 9, 'k');
      const v1 = corpo(quadro(38, 28)).lin(14, 9, 20, 0, 'b', 5).lin(13, 9, 17, 3, 'y', 5).lin(12, 10, 14, 7, 'r', 5).borda('o'), v2 = corpo(quadro(38, 28)).lin(14, 12, 19, 23, 'b', 5).lin(13, 12, 16, 19, 'y', 5).lin(12, 11, 14, 15, 'r', 5).borda('o');
      const p1 = quadro(20, 32).lin(11, 18, 14, 30, 'r', 3).lin(13, 20, 15, 30, 'b', 1).el(10, 14, 5, 7, 'r').el(8, 6, 4.4, 4, 'r').vol('r', 'R', 'd').lin(12, 11, 14, 17, 'y', 3).lin(13, 16, 15, 22, 'b', 3).p(14, 18, 'B').el(6.6, 6, 1.8, 2, 'w').p(7, 5, 'k').r(2, 5, 3, 2, 'w').r(2, 7, 2, 2, 'k').p(3, 9, 'k').r(7, 21, 2, 2, 'k').r(11, 21, 2, 2, 'k').borda('o');
      const chuva = Array.from({length:120}, (_, i) => { const r = (i*7919 % 997)/997, d = 420 + i*37 % 260; const x = -60 + i*61 % 200; return `<g style="transform:translate(${x}px,0)"><g class="${x > 18 && x < 62 ? 'cs-chuva cs-baixa' : 'cs-chuva'}" style="animation-duration:${d}ms;animation-delay:-${Math.round(r*d)}ms">${ret(0, 0, 1, i % 3 ? 4 : 5, i % 3 ? '#a9d8e0' : '#e4f6f6')}</g></g>`; }).join('');
      const sol = [0,1,2,3].map(k => `<g class="cs-sol" opacity="0">${bitmap(quadro(26, 40).lin(22, 0, 6, 39, 'l', 4).rows, {l:'#fff2b0'}, 2 + k*17, -9)}</g>`).join('');
      return fundo + cipo(24, 20) + cipo(49, 15) + cipo(-12, 18) + cipo(101, 20) + rio + alto(-14) + alto(73) + alto(-66) + alto(129) + samauma(-14) + samauma(72, true) + samauma(-66) + samauma(128, true) + `<g id="cs-escuro" opacity=".42">${chaoLargo(-90, 124, '#0f3a34')}</g>` + sol + galho + folhao(14, 19) + folhao(56, 22, true) + folhao(-26, 20) + folhao(92, 21, true) + heli(28, 18) + heli(-8, 17) + heli(90, 14)
        + `<g id="cs-chuva">${chuva}</g>` + `<g id="cs-ara" class="spr" data-f="A" visibility="hidden"><g class="cA">${bitmap(v1.rows, ac)}</g><g class="cB">${bitmap(v2.rows, ac)}</g><g class="cS"><g style="transform:translate(2px,-4px)">${bitmap(p1.rows, ac)}</g></g></g>` + cartinha(0, 0, true);
    },
    async abrir({ok, T, brilho, todos, ciclo, fora}){
      const a = $('cs-ara'), e = $('cs-env');
      /* a chuva da tarde para de repente e o sol entra pelas copas */
      await wait(700); anim($('cs-chuva'), [{opacity:1},{opacity:.5},{opacity:0}], {duration:900, easing:'steps(5)'}); anim($('cs-escuro'), [{opacity:.42},{opacity:0}], {duration:1200, easing:'steps(6)'});
      todos('.cs-sol').forEach((s, i) => anim(s, [{opacity:0},{opacity:.3}], {duration:700, delay:500 + i*140, easing:'steps(4)'}));
      await wait(1000);
      /* a arara vem da direita, na direção em que olha, com a carta nos pés */
      a.setAttribute('visibility', 'visible'); e.setAttribute('visibility', 'visible'); const c = ciclo(a, ['A','B'], 130), leva = k => k.map(q => ({...q, transform:q.transform + ' translate(9px,16px)'}));
      const k = [{transform:T(82 + fora, -22)},{transform:T(66 + fora/3, -14), offset:.45},{transform:T(46, -12), offset:.8},{transform:T(40, -6)}];
      anim(e, leva(k), {duration:2000 + fora*7, easing:'cubic-bezier(.2,.4,.5,1)'}); await ok(anim(a, k, {duration:2000 + fora*7, easing:'cubic-bezier(.2,.4,.5,1)'}));
      clearInterval(c); a.dataset.f = 'S'; anim(a, [{transform:T(43, -1)},{transform:T(43, 0)}], {duration:150, easing:'steps(1)'});
      await ok(anim(e, [{transform:T(46, 9)},{transform:T(39, 5)}], {duration:260, easing:'steps(4)'})); await wait(250);
      /* balança a cabeça, contente, e entrega */
      await ok(anim(a, [{transform:T(43,0)},{transform:T(42,-1)},{transform:T(43,0)}], {duration:260, iterations:2, easing:'steps(2)'}));
      brilho(42, 7, ['#f5c72e','#ff6a54','#6fa8f0','#ffffff']); await wait(400);
    }
  },

  vitoriaregia:{
    rotulo:'Ver a vitória-régia abrir', dica:'Toque no botão da vitória-régia.', ceu:true,
    desenhar(){
      const r = dado(97); let est = ''; for (let i = 0; i < 40; i++) est += ret(Math.floor(-150 + r()*380), Math.floor(-12 + r()*20), 1, 1, i % 4 ? '#ffffff' : '#f2b8cc', (.25 + r()*.6).toFixed(2));
      const mata = repete(15, (x, i) => ret(x + 6, 5, 2, 10, '#16383a')) + repete(21, (x, i) => bitmap(quadro(29, 13).el(14, 7, 13, 5 + i % 3, 'v').rows, {v:i % 2 ? '#143436' : '#173c3c'}, x, 2 + i % 2*2)) + chaoLargo(12, 4, '#143436');
      const agua = chaoLargo(15, 19, '#1a4a50') + chaoLargo(15, 1, '#3f7a7a') + chaoLargo(23, 11, '#153f46') + repete(13, (x, i) => `<g class="cs-onda" style="--i:${i % 5}">${ret(x + i*5 % 9, 17 + i*3 % 14, 5, 1, '#3f7a7a')}</g>`);
      /* folha de vitória-régia: disco enorme com a borda levantada */
      const folha = (w, h) => { const q = quadro(w*2 + 5, h*2 + 7), cx = w + 2, cy = h + 1; q.el(cx, cy + 3, w, h, 'b').el(cx, cy + 1, w, h, 'e').el(cx, cy, w - 1.6, h - .9, 'v'); for (let a = 0; a < 12; a++) { const g = a/12*6.283; q.lin(cx, cy, cx + Math.cos(g)*(w - 3), cy + Math.sin(g)*(h - 1.6), 'n'); } return q.borda('o').rows; };
      const fc = {v:'#4e8a5b', n:'#7fb886', e:'#a9d89a', b:'#8a4a5e', o:'#0c2226'};
      const pads = bitmap(folha(17, 5), fc, -8, 14) + bitmap(folha(15, 4), fc, 55, 14) + bitmap(folha(22, 6), fc, 16, 18) + bitmap(folha(14, 4), fc, -44, 17) + bitmap(folha(15, 4), fc, 97, 17) + bitmap(folha(11, 3), fc, 70, 24) + bitmap(folha(10, 3), fc, -16, 25);
      /* a flor em cinco momentos, do botão até ficar toda aberta */
      const cx = 39, cy = 23, O = '#6a2346', flor = [0,1,2,3,4].map(k => {
        const abre = [16, 38, 60, 78, 90][k], leque = (n, lim, comp, larg, c, cl) => Array.from({length:n}, (_, i) => i).sort((a, b) => Math.abs(b - (n - 1)/2) - Math.abs(a - (n - 1)/2)).map(i => petala(cx, cy, n === 1 ? 0 : -lim + i*lim*2/(n - 1), comp, larg, c, cl, O)).join('');
        const sep = [-1, 1].map(l => petala(cx, cy + 1, l*(abre + 12), 9 + k, 5, '#4e8a5b', '#7fb886', '#1a3a2c')).join('');
        return `<g class="cs-est"${k ? ' visibility="hidden"' : ''}>${sep}${leque(k ? 7 : 2, abre, 15 + k*.6, 7, '#e588ac', '#f2a4c0')}${leque(k ? 5 : 2, abre*.68, 14, 7, '#f2a4c0', '#ffd3e2')}${leque(k ? 3 : 1, abre*.36, k ? 11 : 14, 7, k ? '#ffd3e2' : '#f7b6cd', '#ffffff')}${k > 2 ? bitmap(quadro(13, 7).el(6, 4, k + 1, 2.4, 'y').vol('y', 'Y', 'z').borda('o').rows, {y:'#f5d06a', Y:'#fff3b8', z:'#d8a03a', o:O}, 33, 18) : ''}</g>`; }).join('');
      const bes = {A:['.kk.k','kbbkk','.kk.k'], B:['w...w','kbbkk','.kk.k']};
      const vag = [[4,4],[74,6],[56,-2],[20,0],[-18,8],[94,2],[66,12]].map(([x, y], i) => `<g class="cs-vaga" style="--i:${i}"><g style="transform:translate(${x}px,${y}px)">${vagalume('#b8f0c0')}</g></g>`).join('');
      return est + bitmap(quadro(15, 15).el(7, 7, 6, 6, 'l').vol('l', 'L', 's').rows, {l:'#f3e8d8', L:'#fffaf0', s:'#d3bfb8'}, 62, -8) + mata + agua + pads + `<g id="cs-halo" opacity="0">${bitmap(quadro(53, 31).el(26, 15, 25, 14, 'h').rows, {h:'#f2b8cc'}, 13, 0)}</g>` + flor + cartinha(36, 11, true) + sprite('cs-bes', 96, -4, bes, {k:'#2a1a20', b:'#c98a4a', w:'#ffffff'}).replace('id="cs-bes"', 'id="cs-bes" visibility="hidden"') + vag;
    },
    async abrir({ok, T, brilho, todos, ciclo, fora}){
      const b = $('cs-bes'), f = todos('.cs-est'), e = $('cs-env');
      /* o perfume da flor atrai um besouro, que é quem a poliniza */
      b.setAttribute('visibility', 'visible'); ciclo(b, ['A','B'], 90);
      const voo = anim(b, [{transform:T(82 + fora,-4)},{transform:T(66,4), offset:.35},{transform:T(56,-5), offset:.55},{transform:T(48,3), offset:.75},{transform:T(39,5)}], {duration:3000, easing:'steps(44)'});
      await wait(700);
      for (let i = 1; i < 4; i++) { f[i - 1].setAttribute('visibility', 'hidden'); f[i].setAttribute('visibility', 'visible'); if (i === 1) anim($('cs-halo'), [{opacity:0},{opacity:.13}], {duration:2200, easing:'steps(6)'}); await wait(620); }
      await ok(voo); b.setAttribute('visibility', 'hidden'); await wait(150);
      f[3].setAttribute('visibility', 'hidden'); f[4].setAttribute('visibility', 'visible'); brilho(39, 12, ['#ffd3e2','#ffffff','#f5d06a']);
      /* a carta estava no meio da flor */
      e.setAttribute('visibility', 'visible'); await ok(anim(e, [{opacity:0, transform:'translateY(5px)'},{opacity:1, transform:'translateY(2px)', offset:.4},{opacity:1, transform:'translateY(-7px)'}], {duration:1100, easing:'steps(12)'}));
      await ok(anim(e, [{transform:'translateY(-7px)'},{transform:'translateY(-6px)'},{transform:'translateY(-7px)'}], {duration:500, easing:'steps(2)'})); await wait(150);
    }
  }
});

