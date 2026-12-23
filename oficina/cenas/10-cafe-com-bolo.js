/* ---- Café com bolo: o bolo era um gato, deitado em cima da carta ---- */
Object.assign(CENAS, {
  gatobolo:{
    rotulo:'Cutucar o bolo', dica:'Toque no bolo. Ele está… ronronando?',
    desenhar(){
      /* parede de azulejo e prateleira com potes */
      const parede = chaoLargo(9, 14, '#3a4a60') + chaoLargo(9, 1, '#50627c') + repete(8, x => ret(x, 10, 1, 13, '#32415a')) + chaoLargo(16, 1, '#32415a');
      const pote = (x, h, c, l) => ret(x, 7 - h, 6, h, c) + ret(x, 7 - h, 1, h, l) + ret(x, 6 - h, 6, 1, '#e8dcc0') + ret(x + 2, 9 - h, 3, 2, '#e8dcc0', .8);
      const prat = repete(40, (x, i) => pote(x + 2, 5, '#6f7f6a', '#9cb093') + pote(x + 10, 4, '#c98f45', '#eebb74') + pote(x + 18, 6, '#a2243a', '#cf4a5e') + (i % 2 ? pote(x + 28, 4, '#a2243a', '#cf4a5e') : '')) + chaoLargo(7, 2, '#8a6244') + chaoLargo(7, 1, '#b58a62');
      /* mesa com toalha listrada */
      const toalha = chaoLargo(23, 11, '#e9e0cc') + repete(6, x => ret(x, 23, 3, 11, '#c9404f', .75)) + chaoLargo(23, 1, '#fff8e8') + chaoLargo(31, 3, '#1f2a3a', .18);
      const garrafa = quadro(17, 24).r(4, 5, 8, 17, 'v').r(12, 9, 3, 1, 'v').r(14, 10, 1, 6, 'v').r(12, 16, 3, 1, 'v').vol('v', 'V', 's').r(5, 1, 6, 4, 'b').r(4, 7, 8, 1, 'b').r(4, 19, 8, 1, 'b').borda('o');
      const xicara = quadro(15, 10).r(2, 2, 8, 5, 'b').r(3, 7, 6, 1, 'b').r(10, 3, 2, 1, 'b').r(11, 4, 1, 2, 'b').r(10, 5, 2, 1, 'b').vol('b', 'B', 's').r(3, 2, 6, 1, 'k').borda('o');
      const lc = {v:'#a62639', V:'#e0586a', s:'#741626', b:'#efe3cc', B:'#ffffff', k:'#5a3524', o:'#2a1720'};
      const prato = bitmap(quadro(41, 5).r(2, 1, 37, 1, 'p').r(5, 2, 31, 1, 'q').r(10, 3, 21, 1, 'q').borda('o').rows, {p:'#ffffff', q:'#c4cede', o:'#2a1720'}, 20, 22);
      /* bolo simples e gato todo laranja: os mesmos três tons, e o miolo do bolo é o claro do focinho */
      const gc = {c:'#e08a35', C:'#f9bd74', d:'#b5641f', e:'#8fd05a', p:'#1c1210', n:'#c9603f', o:'#2a1720'};
      const rosto = (q, x, y, olho) => { q.r(x - 1, y + 2, 3, 2, 'C').p(x, y + 2, 'n'); for (const X of [x - 4, x + 3]) olho ? q.r(X, y - 1, 2, 3, 'e').r(X + (X < x ? 1 : 0), y - 1, 1, 3, 'p') : q.r(X, y + 1, 2, 1, 'p'); return q; };
      const orelhas = (q, x, y) => q.r(x - 5, y, 3, 3, 'c').p(x - 5, y - 1, 'c').p(x - 4, y + 1, 'n').r(x + 3, y, 3, 3, 'c').p(x + 5, y - 1, 'c').p(x + 4, y + 1, 'n');
      const bolo = (or, olho, rabo) => { const q = quadro(38, 28);
        if (rabo) q.curva(29, 21, 36, 21, 34, 12, 'c', 2); if (or) orelhas(q, 13, 11 - or);
        /* casquinha assada em cima, um pouco estufada, e furinhos no miolo */
        q.r(6, 12, 25, 12, 'c').r(8, 11, 21, 1, 'c').r(11, 10, 15, 1, 'c').vol('c', 'C', 'd').r(6, 12, 25, 2, 'd').r(8, 11, 21, 1, 'd').r(11, 10, 15, 1, 'C').r(7, 14, 23, 1, 'C'); for (const [x, y] of [[8,17],[21,17],[25,20],[28,16],[19,21],[23,15],[10,21],[27,22]]) q.r(x, y, 1, 1, x % 2 ? 'C' : 'd');
        if (olho != null) q.r(8, 14, 11, 7, 'c').r(8, 14, 11, 1, 'C') && rosto(q, 13, 16, olho); return q.borda('o').rows; };
      const pao = olho => { const q = quadro(38, 28).curva(28, 21, 36, 22, 34, 12, 'c', 2).el(20, 18, 10.5, 6, 'c'); orelhas(q, 13, 7).el(13, 13, 6, 4.8, 'c').r(9, 22, 6, 2, 'c').r(22, 22, 6, 2, 'c').vol('c', 'C', 'd'); return rosto(q, 13, 13, olho).borda('o').rows; };
      const anda = f => { const q = quadro(38, 28).curva(28, 13, 35, 14, 33, 3, 'c', 2), a = f ? 1 : -1; for (const [x, k] of [[13,a],[17,-a],[24,a],[28,-a]]) q.lin(x, 16, x + k, 23, 'c', 2).r(x + k, 23, 2, 1, 'c'); q.el(21, 14, 9.5, 4.4, 'c'); orelhas(q, 11, 3).el(11, 9 , 6, 4.8, 'c').vol('c', 'C', 'd'); return rosto(q, 11, 9, true).borda('o').rows; };
      const senta = olho => { const q = quadro(38, 28).curva(23, 23, 32, 24, 31, 15, 'c', 2).el(18, 18, 6.6, 6, 'c'); orelhas(q, 17, 1).el(17, 7, 6, 4.8, 'c').r(13, 17, 3, 7, 'c').r(18, 17, 3, 7, 'c').vol('c', 'C', 'd').r(16, 17, 2, 7, 'd').r(12, 19, 1, 5, 'd').r(21, 19, 1, 5, 'd').r(13, 23, 3, 1, 'C').r(18, 23, 3, 1, 'C'); return rosto(q, 17, 7, olho).borda('o').rows; };
      const poses = {A:bolo(0), B:bolo(4), C:bolo(4, false, true), D:bolo(4, true, true), E:pao(true), F:anda(0), G:anda(1), H:senta(true), I:senta(false)};
      const vapor = (x, y) => [0, 1].map(i => `<g class="cs-vapor" style="--i:${i}">${ret(x + i*3, y - i, 1, 2, '#fff8e8')}${ret(x + 1 + i*3, y - 2 - i, 1, 2, '#fff8e8')}</g>`).join('');
      return parede + prat + toalha + bitmap(garrafa.rows, lc, 64, 3) + bitmap(xicara.rows, lc, 59, 18) + vapor(63, 16) + prato + cartinha(35, 16, true)
        + `<g id="cs-bolo" style="transform:translate(22px,-1px)">${Object.entries(poses).map(([f, r]) => `<g class="gb g${f}"${f === 'A' ? '' : ' visibility="hidden"'}>${bitmap(r, gc, 0, 0)}</g>`).join('')}</g>`
        + `<g id="cs-fumaca">${vapor(33, 7)}${vapor(43, 6)}</g>`;
    },
    async abrir({ok, T, brilho, todos}){
      const g = $('cs-bolo'), e = $('cs-env');
      /* mostra uma pose por vez: A bolo, B orelhas, C dormindo, D acordado, E pãozinho, F e G andando, H e I sentado */
      const pose = f => todos('.gb').forEach(p => p.setAttribute('visibility', p.classList.contains('g' + f) ? 'visible' : 'hidden'));
      const treme = n => anim(g, [{transform:T(22,-1)},{transform:T(21.5,-1)},{transform:T(22.5,-1)},{transform:T(22,-1)}], {duration:200, iterations:n, easing:'steps(3)'});
      /* o bolo ronrona e, de repente, tem orelhas */
      await ok(treme(3)); await wait(200);
      pose('B'); $('cs-fumaca').setAttribute('visibility', 'hidden'); await wait(520);
      pose('C'); await wait(520); pose('D'); await wait(420); pose('C'); await wait(130); pose('D'); await wait(330);
      /* a massa vira pelo: ele se arredonda, espreguiça e fica de pé */
      brilho(40, 16, ['#f9bd74','#e08a35','#b5641f']); pose('E'); await ok(anim(g, [{transform:T(22,-1)},{transform:T(22,-2)},{transform:T(22,-1)}], {duration:300, easing:'steps(3)'})); await wait(350);
      /* sai andando para o lado, e a carta estava embaixo dele */
      e.setAttribute('visibility', 'visible'); pose('F'); await wait(260);
      let f = 0; const passo = setInterval(() => pose((f ^= 1) ? 'G' : 'F'), 150);
      await ok(anim(g, [{transform:T(22,-1)},{transform:T(1,-1)}], {duration:1500, easing:'steps(21)'})); clearInterval(passo);
      pose('H'); await wait(300); brilho(40, 18, ['#ffffff','#ffd98a','#e0586a']);
      pose('I'); await wait(160); pose('H'); await wait(420);
    }
  }
});
