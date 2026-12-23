/* ---- Gato-do-mato e Cerrado ---- */
/* capim alto: a base fica parada e só as pontas balançam com o vento */
const capimAlto = (chao, cores, semente, passo, min, max) => { const r = dado(semente); return repete(passo, (x, i) => { const h = min + Math.floor(r()*(max - min + 1)), c = cores[Math.floor(r()*cores.length)], X = x + Math.floor(r()*passo); return ret(X, chao - h + 2, 1, h - 2, c) + `<g class="cs-vento" style="--i:${i % 4}">${ret(X, chao - h, 1, 2, c)}${h > 5 ? ret(X + 1, chao - h - 1, 1, 2, c) : ''}</g>`; }); };
/* junta duas partes de um bicho num desenho só e põe contorno em volta */
const comContorno = (partes, cores, contorno, w, h) => { const q = quadro(w, h); partes.forEach(([l, x0, y0]) => l.forEach((x, y) => [...x].forEach((c, i) => { if (c !== '.' && c !== ' ') q.p(i + 1 + x0, y + 1 + y0, c); }))); return bitmap(q.borda('#').rows, {...cores, '#':contorno}, -1, -1); };

Object.assign(CENAS, {
  gato:{
    rotulo:'Chamar o gato-do-mato', dica:'Toque no mato para ver quem encontrou sua carta.',
    desenhar(){
      const morros = repete(45, (x, i) => bitmap(quadro(61, 20).el(30, 19, 29, 13 + i % 2*4, 'm').rows, {m:'#6f9040'}, x, 5)) + repete(37, (x, i) => bitmap(quadro(49, 14).el(24, 13, 23, 7 + i % 3*2, 'm').rows, {m:'#7fa048'}, x + 9, 13));
      const casa = quadro(20, 17).r(3, 7, 14, 9, 'p').vol('p', 'P', 'q').r(8, 10, 3, 6, 'd').r(13, 9, 3, 3, 'j').r(4, 9, 3, 3, 'j'); for (let i = 0; i < 6; i++) casa.r(7 - i, 1 + i, 6 + i*2, 1, i % 2 ? 't' : 'T'); casa.borda('o');
      /* bananeira: folhas largas, com a nervura clara */
      const ban = quadro(30, 34).r(13, 14, 4, 19, 't').vol('t', 'T', 's'); for (const [a, b, c, d] of [[2,16,5,4],[27,15,24,4],[5,4,10,1],[25,3,20,0],[14,2,14,1]]) { ban.curva(15, 15, c, d, a, b, 'v', 4); ban.curva(15, 14, c, d, a, b, 'V', 1); } ban.r(17, 16, 2, 2, 'm').r(17, 18, 4, 2, 'y').r(17, 20, 3, 2, 'y').p(18, 22, 'r').borda('o');
      const bc = {t:'#8a9a4a', T:'#b5c468', s:'#64723a', v:'#3f7a34', V:'#8fc25a', y:'#f2c93c', m:'#64723a', r:'#8e3a5a', o:'#22361a'};
      const cerca = repete(11, x => ret(x, 15, 2, 12, '#7a5230') + ret(x, 15, 1, 12, '#a87a4a') + ret(x, 14, 2, 1, '#c99a66')) + chaoLargo(18, 2, '#946338') + chaoLargo(18, 1, '#b5814e') + chaoLargo(22, 2, '#7a5230') + chaoLargo(22, 1, '#a87a4a');
      const chao = chaoLargo(26, 8, '#4a7030') + chaoLargo(26, 1, '#86b04c') + chaoLargo(31, 3, '#39571f');
      const flor = (x, y, c) => ret(x, y + 2, 1, 4, '#39571f') + bitmap(['.a.','aba','.a.'], {a:c, b:'#f2c93c'}, x - 1, y);
      /* o gato: pelo ocre com rosetas, olhos grandes e cauda anelada */
      const pinta = (q, l) => { for (const [x, y] of l) q.r(x, y, 2, 1, 'k').p(x, y + 1, 'k').p(x + 1, y + 1, 'n'); return q; };
      const cab = (q, x, y, olho) => { q.r(x - 5, y - 6, 3, 3, 'c').r(x + 3, y - 6, 3, 3, 'c').el(x, y, 6, 4.7, 'c').vol('c', 'C', 'd').r(x - 4, y - 5, 1, 2, 'p').r(x + 4, y - 5, 1, 2, 'p').r(x - 1, y - 4, 1, 2, 'k').r(x + 1, y - 4, 1, 2, 'k').r(x - 6, y + 1, 2, 1, 'k').r(x + 5, y + 1, 2, 1, 'k').el(x, y + 2.4, 2.6, 1.6, 'w').r(x, y + 1, 1, 1, 'r').p(x, y + 3, 'k');
        if (olho) q.r(x - 4, y - 1, 3, 3, 'w').r(x + 2, y - 1, 3, 3, 'w').r(x - 3, y - 1, 2, 3, 'e').r(x + 2, y - 1, 2, 3, 'e').r(x - 3, y, 1, 2, 'k').r(x + 3, y, 1, 2, 'k'); else q.r(x - 4, y, 3, 1, 'k').r(x + 2, y, 3, 1, 'k'); return q; };
      const deita = f => { const q = quadro(40, 24).curva(8, 17, 2, 16, 3 + f, 6, 'c', 3).el(15, 16, 9, 5, 'c').el(11, 15 - f, 6, 5.6, 'c').r(7, 20, 7, 2, 'c').r(22, 20, 8, 2, 'c').vol('c', 'C', 'd'); pinta(q, [[8,12],[12,14],[16,13],[20,15],[10,17],[15,17]]); q.r(2, 12, 3, 1, 'k').r(2 + f, 8, 3, 1, 'k').r(2 + f, 5, 3, 1, 'k'); return cab(q, 27, 14, true).borda('o').rows; };
      const salta = quadro(44, 26).curva(9, 15, 4, 16, 1, 22, 'c', 3).el(18, 13, 11, 4.4, 'c').lin(9, 15, 3, 19, 'c', 3).lin(11, 16, 6, 22, 'c', 3).lin(27, 13, 37, 17, 'c', 3).lin(25, 15, 34, 20, 'c', 3).vol('c', 'C', 'd'); pinta(salta, [[11,11],[15,13],[19,10],[23,13],[17,15]]); salta.r(2, 19, 3, 1, 'k'); cab(salta, 31, 8, true).borda('o');
      const senta = (olho, f) => { const q = quadro(30, 32).curva(8, 28, 2, 28, 3, 18 - f*2, 'c', 3).el(15, 23, 7.4, 7.4, 'c').el(15, 16, 5, 5, 'c').vol('c', 'C', 'd'); pinta(q, [[9,20],[19,20],[8,24],[20,25],[10,28]]); q.el(15, 20, 3, 4.6, 'w').r(11, 24, 3, 7, 'c').r(17, 24, 3, 7, 'c').r(11, 29, 3, 2, 'w').r(17, 29, 3, 2, 'w').r(2, 24, 3, 1, 'k').r(2, 20 - f, 3, 1, 'k'); return cab(q, 15, 9, olho).borda('o').rows; };
      const gc = {c:'#d9a05a', C:'#f2c98a', d:'#ad7436', k:'#2a1a10', n:'#a8683a', w:'#fff3dc', p:'#e8a08a', r:'#d0605a', e:'#a8e05a', o:'#22140a'};
      const pose = {A:bitmap(deita(0), gc, 0, 0), B:bitmap(deita(1), gc, 0, 0), C:bitmap(salta.rows, gc, -2, -2), S:bitmap(senta(true, 0), gc, 6, -10), P:bitmap(senta(false, 1), gc, 6, -10)};
      /* só os olhos, escondidos na moita, antes de ele aparecer */
      const olhos = `<g id="cs-olhos">${ret(8, 21, 3, 3, '#a8e05a')}${ret(9, 21, 1, 3, '#1a240e')}${ret(14, 21, 3, 3, '#a8e05a')}${ret(15, 21, 1, 3, '#1a240e')}</g>`;
      const moita = bitmap(quadro(36, 16).el(10, 11, 9, 7, 'v').el(24, 10, 10, 8, 'v').r(2, 12, 31, 3, 'v').vol('v', 'V', 's').borda('o').rows, {v:'#3a6a2c', V:'#64983e', s:'#2a4e20', o:'#182c10'}, -5, 16);
      return morros + bitmap(casa.rows, {p:'#f3e6c8', P:'#fff8e4', q:'#cbb890', d:'#7a4a2a', j:'#4f86a8', t:'#a84a2a', T:'#cf6f48', o:'#2a1a10'}, 45, 1) + cerca + bitmap(ban.rows, bc, 58, -7) + bitmap(ban.rows, bc, -26, -7) + bitmap(ban.rows, bc, 92, -5) + chao + capimAlto(27, ['#5c8a36','#6fa040','#86b04c'], 5, 3, 2, 5)
        + moita + olhos + cartinha(0, 0, true) + `<g id="cs-gato" class="spr" data-f="A" opacity="0" style="transform:translate(0px,8px)">${Object.entries(pose).map(([f, a]) => `<g class="c${f}">${a}</g>`).join('')}</g>` + capimAlto(33, ['#4f7f30','#6fa040','#39571f','#8cbc50'], 9, 2, 3, 7) + flor(6, 25, '#f2e6c8') + flor(66, 24, '#f2907a') + flor(73, 26, '#f2e6c8') + flor(-14, 25, '#f2907a') + flor(92, 25, '#f2e6c8');
    },
    async abrir({ok, T, brilho, ciclo, fora}){
      const g = $('cs-gato'), o = $('cs-olhos'), e = $('cs-env');
      /* a carta vem voando no vento; os olhos na moita piscam e acompanham */
      e.setAttribute('visibility', 'visible');
      anim(e, [{transform:T(82 + fora,-6)},{transform:T(80 + fora/2,4)},{transform:T(76,-3)},{transform:T(64,8)},{transform:T(56,2)},{transform:T(49,14)}], {duration:2600, easing:'steps(40)'});
      await wait(500); for (let i = 0; i < 2; i++) { anim(o, [{opacity:0},{opacity:0}], {duration:1}); await wait(110); anim(o, [{opacity:1},{opacity:1}], {duration:1}); await wait(420); }
      anim(o, [{transform:'translateX(0)'},{transform:'translateX(1px)'}], {duration:200, easing:'steps(1)'}); await wait(500);
      /* ele sai agachado e balança antes do bote */
      anim(o, [{opacity:0},{opacity:0}], {duration:1});
      await ok(anim(g, [{opacity:1, transform:T(-6,11)},{opacity:1, transform:T(-2,7)}], {duration:350, easing:'steps(4)'})); const c = ciclo(g, ['A','B'], 120);
      await ok(anim(g, [{opacity:1, transform:T(-2,7)},{opacity:1, transform:T(-3,7)},{opacity:1, transform:T(-2,7)}], {duration:240, iterations:4, easing:'steps(2)'})); clearInterval(c);
      /* bote! */
      g.dataset.f = 'C'; await ok(anim(g, [{opacity:1, transform:T(-2,5)},{opacity:1, transform:T(8,-6), offset:.45},{opacity:1, transform:T(19,3)}], {duration:620, easing:'steps(14)'}));
      brilho(52, 17, ['#fff3dc','#f2c93c','#8cbc50']);
      /* senta com a carta entre as patas, pisca e balança a cauda */
      g.dataset.f = 'S'; anim(g, [{opacity:1, transform:T(19,9)},{opacity:1, transform:T(19,8)}], {duration:150, easing:'steps(1)'});
      await ok(anim(e, [{transform:T(49,16)},{transform:T(37,18)}], {duration:260, easing:'steps(4)'})); await wait(420);
      g.dataset.f = 'P'; await wait(260); g.dataset.f = 'S'; await wait(300);
    }
  },

  lobocerrado:{
    rotulo:'Chamar o lobo-guará', dica:'Toque no cerrado para chamar o lobo-guará.',
    desenhar(){
      /* sol grande no horizonte, chapadas e árvores retorcidas */
      const sol = bitmap(quadro(51, 51).el(25, 25, 24, 24, 'a').el(25, 25, 20, 20, 'b').el(25, 25, 16, 16, 'c').rows.slice(0, 33), {a:'#bd6a3a', b:'#e0954a', c:'#ffc86e'}, 20, -7);
      const faixas = ret(18, 12, 55, 1, '#a65332') + ret(18, 17, 55, 1, '#a65332') + ret(18, 21, 55, 2, '#a65332');
      const chapada = (passo, alt, c, l, dy) => repete(passo, (x, i) => { const q = quadro(passo + 8, 16), h = alt + i % 3*2; for (let k = 0; k < passo + 8; k++) { const b = Math.min(k, passo + 7 - k), a = Math.min(h, Math.round(b*1.5)); q.r(k, 15 - a, 1, a + 1, 'm').p(k, 15 - a, 'l'); } return bitmap(q.rows, {m:c, l}, x, dy); });
      const arv = (w, h, y, s, x) => { const t = arvore(w, h, y, s, 2), r = dado(s); const f = t.pontas.map(([a, b]) => { const X = Math.round(a), Y = Math.round(b); return bitmap(quadro(11, 7).el(5, 3, 4.4, 2.4, 'v').vol('v', 'V', 's').rows, {v:'#6f7a34', V:'#a3a84e', s:'#4a5224'}, x + X - 5, 28 - h + Y - 4) + (r() < .4 ? ret(x + X, 28 - h + Y - 2, 2, 1, '#f2c93c') : ''); }).join(''); return bitmap(t.rows, {t:'#3a2018', g:'#6b4030'}, x, 28 - h) + f; };
      const cup = bitmap(quadro(13, 14).el(6, 9, 4.6, 7, 'c').r(1, 11, 11, 3, 'c').vol('c', 'C', 's').p(5, 6, 's').p(7, 9, 's').p(4, 10, 's').borda('o').rows, {c:'#8a4a2c', C:'#b86c42', s:'#63301c', o:'#2a120a'}, 8, 15);
      const chao = chaoLargo(27, 7, '#7a4426') + chaoLargo(27, 1, '#c98a48') + chaoLargo(31, 3, '#593c2b');
      const cores = ['#d9a24a','#f0c46a','#b87a34'];
      /* o mesmo lobo-guará de antes, agora com contorno */
      const lob = f => comContorno([[LOBO, 0, 0]], LBC, '#2a120a', 32, 21) + bitmap(LOBO, LBC) + bitmap(LOBO_P[f], LBC, 0, 13), cc = bitmap(LOBO_C, LBC);
      const sem = [0,1,2,3,4,5,6].map(i => `<g class="cs-vaga" style="--i:${i}">${ret(-20 + i*19, 4 + i*7 % 17, 1, 1, '#ffe9b0')}</g>`).join('');
      return sol + faixas + chaoLargo(22, 6, '#77351f') + chapada(46, 9, '#8f4229', '#b05a38', 12) + chapada(31, 5, '#77351f', '#94482c', 14) + arv(28, 28, 15, 5, -10) + arv(26, 24, 13, 17, 70) + arv(28, 28, 15, 23, -50) + arv(28, 28, 15, 8, 108) + cup + chao + capimAlto(28, cores, 15, 3, 3, 6) + sem
        + cartinha(24, 23) + `<g id="cs-lobo" class="spr" data-f="A" visibility="hidden" style="transform:translate(104px,10px)"><g class="cA">${lob('A')}</g><g class="cB">${lob('B')}</g><g class="cC"><g style="transform:translate(-4px,0)">${cc}</g></g></g>` + capimAlto(33, [...cores, '#8f5a2a'], 27, 3, 3, 6);
    },
    async abrir({ok, T, brilho, ciclo, fora}){
      const l = $('cs-lobo'), e = $('cs-env');
      /* vem devagar pelo capim, para, escuta e continua */
      let c = ciclo(l, ['A','B'], 160); l.setAttribute('visibility', 'visible'); await ok(anim(l, [{transform:T(82 + fora,10)},{transform:T(52,10)}], {duration:1300 + fora*24, easing:'linear'})); clearInterval(c); l.dataset.f = 'A'; await wait(450);
      c = ciclo(l, ['A','B'], 190); await ok(anim(l, [{transform:T(52,10)},{transform:T(35,10)}], {duration:850, easing:'linear'})); clearInterval(c);
      /* abaixa a cabeça, fareja e pega a carta com a boca */
      l.dataset.f = 'C'; await wait(300); await ok(anim(l, [{transform:T(35,10)},{transform:T(34,10)},{transform:T(35,10)}], {duration:220, iterations:2, easing:'steps(2)'})); await wait(150);
      l.dataset.f = 'A'; await ok(anim(e, [{transform:'translate(0,0)'},{transform:'translate(2px,-5px)'},{transform:'translate(4px,-8px)'}], {duration:320, easing:'steps(3)'}));
      brilho(31, 17, ['#ffe9b0','#f0c46a','#ffffff']); await wait(600);
      await ok(anim(l, [{transform:T(35,10)},{transform:T(35,9)},{transform:T(35,10)}], {duration:300, easing:'steps(2)'})); await wait(200);
    }
  }
});

