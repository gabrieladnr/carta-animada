/* ---- cenas da aba "Temas Backlog": biblioteca, cinema, trem, bruxa, pergaminho e pitanga ---- */
/* letrinhas de 3 x 5 pixels para placas e letreiros */
const FONTE_PX = {A:['.x.','x.x','xxx','x.x','x.x'],C:['xxx','x..','x..','x..','xxx'],E:['xxx','x..','xx.','x..','xxx'],I:['x','x','x','x','x'],M:['x...x','xx.xx','x.x.x','x...x','x...x'],N:['x..x','xx.x','x.xx','x..x','x..x'],S:['xxx','x..','xxx','..x','xxx']};
const letreiro = (txt, x, y, cor) => [...txt].map(l => { const g = FONTE_PX[l], s = bitmap(g, {x:cor}, x, y); x += g[0].length + 1; return s; }).join('');

Object.assign(CENAS, {
  livro:{
    rotulo:'Tirar o livro da estante', dica:'Toque no livro vermelho da estante.',
    desenhar(){
      const r = dado(52), cs = ['#a9835f','#8f9a86','#b58d72','#93866f','#a3978a','#b39a68'];
      let est = chaoLargo(-1, 28, '#c2ad84');
      for (const y of [11, 23]) { for (let x = -160; x < 240;) { const w = 2 + Math.floor(r()*3), h = 7 + Math.floor(r()*3), c = cs[Math.floor(r()*cs.length)];
        if (!(y === 23 && x + w > 34 && x < 45)) est += ret(x, y - h, w, h, c) + ret(x, y - h, 1, h, '#ffffff', .18) + (w > 2 ? ret(x + 1, y - h + 2, w - 2, 1, '#f0e3c0', .6) : ''); x += w + (r() < .12 ? 2 : 0); }
        est += chaoLargo(y, 2, '#8a6844') + chaoLargo(y, 1, '#b08a5c'); }
      const mesa = chaoLargo(27, 7, '#7a4a30') + chaoLargo(27, 1, '#a96f49') + chaoLargo(30, 1, '#5e3622') + repete(26, (x, i) => ret(x + i % 3*4, 31, 9, 1, '#5e3622'));
      const lomb = quadro(10, 14).r(1, 1, 8, 12, 'c').vol('c', 'C', 's').r(2, 3, 6, 1, 'y').r(2, 10, 6, 1, 'y').r(4, 5, 2, 3, 'y').borda('o');
      const ab = k => { const q = quadro(42, 19); q.r(2, 5, 38, 12, 'c').vol('c', 'C', 's');
        for (let i = 0; i < 18; i++) { const h = Math.round(Math.sin(i/17*Math.PI)*2.2); q.r(3 + i, 4 - h + 1, 1, 12, 'p').r(38 - i, 4 - h + 1, 1, 12, 'p').r(3 + i, 15 - h, 1, 1, 'q').r(38 - i, 15 - h, 1, 1, 'q'); }
        q.r(20, 4, 2, 12, 'q'); for (let j = 0; j < 4; j++) q.r(6, 6 + j*2, j === 3 ? 7 : 11, 1, 't').r(25, 6 + j*2, j === 1 ? 8 : 11, 1, 't');
        if (k) { const w = k === 1 ? 9 : 4; for (let i = 0; i < w; i++) q.r(k === 1 ? 21 + i : 20 - i, 2 - Math.round(i*.4) + (k === 2 ? 1 : 0), 1, 12, i % 4 === 3 ? 'q' : 'p'); }
        return q.r(23, 16, 2, 3, 'y').borda('o').rows; };
      const lc = {c:'#9a3b3b', C:'#c96a5c', s:'#6e2626', y:'#e0b45a', p:'#fbf4e2', q:'#dccda8', t:'#a99a7c', o:'#3b2418'};
      const lamp = quadro(18, 20).r(3, 1, 12, 1, 'v').r(2, 2, 14, 3, 'v').r(1, 5, 16, 2, 'v').vol('v', 'V', 's').r(8, 8, 2, 9, 'y').r(5, 17, 8, 2, 'y').r(9, 8, 1, 9, 'Y').borda('o');
      const luz = quadro(41, 24); for (let y = 0; y < 22; y++) luz.r(14 - Math.round(y*.6), y, 13 + Math.round(y*1.2), 1, 'l');
      return est + mesa + `<g opacity=".22">${bitmap(luz.rows, {l:'#fff2b8'}, 50, 15)}</g>` + bitmap(lamp.rows, {v:'#3f7a5a', V:'#76b58c', s:'#28543d', y:'#b8923f', Y:'#e6c878', o:'#2a2018'}, 61, 8)
        + grupo('cs-lombada', 35, 10, bitmap(lomb.rows, lc, 0, 0)) + cartinha(37, 8, true)
        + `<g id="cs-aberto" class="spr" data-f="A" visibility="hidden" style="transform:translate(19px,0px)">${['A','B','C'].map((f, i) => `<g class="c${f}">${bitmap(ab(i), lc, 0, 0)}</g>`).join('')}</g>`;
    },
    async abrir({ok, T, brilho}){
      const l = $('cs-lombada'), a = $('cs-aberto'), e = $('cs-env');
      /* o livro escorrega para fora da estante e sobe */
      await ok(anim(l, [{transform:T(35,10)},{transform:T(36,10)},{transform:T(34,10)},{transform:T(35,10)}], {duration:350, easing:'steps(3)'}));
      await ok(anim(l, [{transform:T(35,10)},{transform:T(35,3)}], {duration:600, easing:'steps(7)'})); await wait(150);
      l.setAttribute('visibility', 'hidden'); a.setAttribute('visibility', 'visible'); await wait(350);
      /* as páginas viram sozinhas */
      for (let i = 0; i < 4; i++) { a.dataset.f = 'B'; await wait(110); a.dataset.f = 'C'; await wait(110); a.dataset.f = 'A'; await wait(i > 1 ? 60 : 130); }
      /* alguém sacode o livro e o bilhete cai */
      e.setAttribute('visibility', 'visible');
      anim(a, [{transform:T(19,0)},{transform:T(18,-1)},{transform:T(20,-1)},{transform:T(18,-1)},{transform:T(20,-1)},{transform:T(19,0)}], {duration:600, easing:'steps(5)'}); await wait(300);
      await ok(anim(e, [{transform:'translate(0,4px)'},{transform:'translate(-7px,9px)', offset:.35},{transform:'translate(6px,13px)', offset:.7},{transform:'translate(0,17px)'}], {duration:1400, easing:'steps(18)'}));
      brilho(40, 26, ['#fbf4e2','#1f3f8f','#e0b45a']); await wait(350);
    }
  },

  bilheteria:{
    rotulo:'Comprar um ingresso', dica:'Toque na bilheteria para pegar o ingresso.', ceu:true,
    desenhar(){
      const predios = repete(17, (x, i) => { const h = 9 + (i*7 % 8); let o = ret(x, 28 - h, 14, h, '#3d2145'); for (let y = 30 - h; y < 26; y += 3) for (let k = 2; k < 12; k += 4) if ((x + y*3 + k) % 5) o += ret(x + k, y, 2, 1, '#7a5a5e'); return o; });
      const rua = chaoLargo(28, 6, '#4a3050') + chaoLargo(28, 1, '#7a5580') + chaoLargo(31, 3, '#38223e');
      const f = quadro(66, 29).r(4, 6, 58, 22, 'm').vol('m', 'M', 's'); for (let y = 9; y < 28; y += 3) f.r(5, y, 56, 1, 's');
      f.r(8, 11, 10, 14, 'q').r(48, 11, 10, 14, 'q').r(24, 9, 18, 19, 'd').r(26, 11, 14, 10, 'v').r(26, 11, 14, 1, 'V').r(24, 21, 18, 2, 'b').r(28, 24, 10, 3, 's').borda('o');
      const cartaz = quadro(10, 14).r(0, 0, 10, 14, 'a').el(5, 6, 3, 3, 'y').r(2, 11, 6, 1, 'w'), cartaz2 = quadro(10, 14).r(0, 0, 10, 14, 'z').r(3, 7, 1, 5, 'k').r(6, 7, 1, 5, 'k').el(5, 5, 2.4, 2.2, 'r').r(2, 12, 6, 1, 'w');
      const placa = quadro(52, 14).r(1, 1, 50, 11, 'p').vol('p', 'P', 'p').r(4, 3, 44, 7, 'w').borda('o');
      const lamp = []; for (let x = 3; x < 49; x += 3) lamp.push([x, 1], [x + 1, 11]); 
      const luzes = lamp.map(([x, y], i) => `<g class="cs-lamp l${i % 2}">${ret(x + 14, y - 3, 1, 1, i % 2 ? '#ffe9a8' : '#ffffff')}</g>`).join('');
      const pess = quadro(12, 11).r(2, 7, 8, 4, 'u').el(5.5, 4.5, 2.6, 2.6, 'f').r(3, 1, 6, 2, 'c').r(2, 2, 8, 1, 'c').p(4, 5, 'k').p(7, 5, 'k').r(5, 7, 1, 2, 'y');
      const ing = quadro(15, 9).r(1, 1, 13, 7, 'y').vol('y', 'Y', 's').r(4, 2, 1, 1, 'k').r(4, 4, 1, 1, 'k').r(4, 6, 1, 1, 'k').r(6, 3, 6, 1, 'k').r(6, 5, 4, 1, 'k').p(1, 4, '.').p(13, 4, '.').borda('o');
      const pip = Array.from({length:14}, (_, i) => `<g class="cs-pipoca" opacity="0">${ret(0, 0, 2, 2, '#fff6dc')}${ret(i % 2, 0, 1, 1, '#f2c14e')}</g>`).join('');
      const fila = [14, 64].map(x => ret(x, 21, 1, 8, '#e0b45a') + ret(x - 1, 20, 3, 1, '#ffe39a') + ret(x - 1, 28, 3, 1, '#a87c2c')).join('');
      return predios + rua + bitmap(f.rows, {m:'#7c1f35', M:'#a83a50', s:'#631628', q:'#2b1530', d:'#4a1526', v:'#ffd98a', V:'#fff0c4', b:'#c98f3a', o:'#1c0c1c'}, 7, 0)
        + bitmap(cartaz.rows, {a:'#2f5f7a', y:'#f2c14e', w:'#fff1d6'}, 15, 11) + bitmap(cartaz2.rows, {z:'#d98a5a', k:'#3b1a1a', r:'#7c1f35', w:'#fff1d6'}, 55, 11)
        + `<g id="cs-pess">${bitmap(pess.rows, {u:'#2f5f7a', f:'#b9805a', c:'#b3273d', k:'#1c0c1c', y:'#f2c14e'}, 34, 10)}</g>` + ret(31, 21, 18, 2, '#c98f3a') + ret(31, 21, 18, 1, '#f0c06a')
        + bitmap(placa.rows, {p:'#b3273d', P:'#f0707f', w:'#fff1d6', o:'#1c0c1c'}, 14, -3) + letreiro('CINEMA', 28, 1, '#7c1526') + luzes + fila
        + grupo('cs-ing', 33, 15, bitmap(ing.rows, {y:'#f2c14e', Y:'#ffe39a', s:'#c98f3a', k:'#7c1526', o:'#3b1a1a'}, 0, 0), 'visibility="hidden"') + cartinha(37, 22, true) + pip;
    },
    async abrir({ok, T, brilho, todos}){
      /* as lâmpadas correm pelo letreiro */
      [0, 1].forEach(k => todos('.cs-lamp.l' + k).forEach(l => anim(l, [{opacity:1},{opacity:.15},{opacity:1}], {duration:420, delay:k*210, iterations:14, easing:'steps(2)'})));
      await wait(500);
      /* a pessoa da bilheteria se abaixa para pegar o ingresso */
      await ok(anim($('cs-pess'), [{transform:'translateY(0)'},{transform:'translateY(3px)', offset:.4},{transform:'translateY(3px)', offset:.6},{transform:'translateY(0)'}], {duration:900, easing:'steps(6)'}));
      const g = $('cs-ing'); g.setAttribute('visibility', 'visible');
      await ok(anim(g, [{transform:T(33,16), clipPath:'inset(70% 0 0 0)'},{transform:T(33,20), clipPath:'inset(0 0 0 0)'}], {duration:900, easing:'steps(5)'}));
      /* pipoca para comemorar */
      const r = dado(8);
      todos('.cs-pipoca').forEach((p, i) => { const d = (r() - .5)*44, a = 12 + r()*14; anim(p, [{opacity:1, transform:T(40, 20)},{opacity:1, transform:T(40 + d*.5, 20 - a), offset:.45},{opacity:1, transform:T(40 + d, 27), offset:.95},{opacity:0, transform:T(40 + d, 27)}], {duration:1100 + r()*400, delay:i*50, easing:'steps(14)'}); });
      await wait(700);
      /* o ingresso vira de lado e se desdobra em carta */
      await ok(anim(g, [{transform:'translate(33px,20px) translateX(7px) scaleX(1) translateX(-7px)'},{transform:'translate(33px,20px) translateX(7px) scaleX(.1) translateX(-7px)'}], {duration:300, easing:'steps(4)'}));
      g.setAttribute('visibility', 'hidden'); const e = $('cs-env'); e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:'translateX(40px) scaleX(.1) translateX(-40px)'},{transform:'translateX(40px) scaleX(1) translateX(-40px)'}], {duration:300, easing:'steps(4)'}));
      brilho(40, 23, ['#f2c14e','#fff1d6','#f0707f']); await wait(550);
    }
  },

  trem:{
    rotulo:'Chamar o trem', dica:'Toque nos trilhos para o trem chegar.',
    desenhar(){
      const serra = (c, y, p, h, s) => repete(p, (x, i) => { const q = quadro(p + 17, 26), H = h + (i*5 % s), m = (p + 16)/2; for (let k = 0; k < p + 17; k++) { const a = Math.max(0, Math.round(H*(1 - Math.abs(k - m)/m) + Math.sin(k*.9 + i)*1.1)); q.r(k, 25 - a, 1, a + 1, 'm'); } return bitmap(q.rows, {m:c}, x - 8, y - 25); });
      const trilho = chaoLargo(22, 5, '#8a9a6a') + chaoLargo(22, 1, '#a9b985') + repete(3, x => ret(x, 25, 2, 1, '#6b4a30')) + chaoLargo(24, 1, '#5a6066') + ret(-400, 24, 880, 1, "#ffffff", .15);
      const plat = chaoLargo(26, 8, '#c9b48e') + chaoLargo(26, 1, '#efe0ba') + chaoLargo(28, 1, '#c99a3f') + repete(10, x => ret(x, 29, 1, 5, '#a8926a'));
      const loc = f => { const q = quadro(38, 21); q.r(3, 4, 9, 10, 'r').vol('r', 'R', 'S').r(2, 2, 11, 2, 'k').r(5, 6, 5, 4, 'y').r(12, 7, 19, 7, 'k').r(12, 7, 19, 1, 'K').r(12, 13, 19, 1, 'd').r(16, 7, 1, 7, 'y').r(24, 7, 1, 7, 'y').r(31, 6, 3, 9, 'd').r(34, 8, 1, 3, 'y').r(26, 1, 5, 2, 'd').r(27, 3, 3, 4, 'k').r(18, 4, 4, 3, 'y').r(19, 3, 2, 1, 'Y').r(3, 14, 30, 2, 'S').lin(33, 15, 36, 18, 'd', 2);
        for (const [x, a] of [[7,2],[15,2.6],[22,2.6],[30,1.8]]) q.el(x, 20 - a - .6, a, a, 'w').p(x, Math.round(20 - a - .6), 'y').p(x + (f ? 1 : -1), Math.round(20 - a - .6), 'd'); return q.r(f ? 14 : 15, f ? 17 : 18, 8, 1, 'Y').borda('o').rows; };
      const vag = quadro(34, 18).r(2, 3, 30, 10, 'r').vol('r', 'R', 'S').r(1, 1, 32, 2, 'k').r(3, 11, 28, 1, 'y'); for (const x of [4, 11, 24]) vag.r(x, 5, 5, 4, 'j').r(x, 5, 5, 1, 'J'); vag.r(18, 5, 4, 8, 'S').r(2, 13, 30, 1, 'd'); for (const x of [7, 26]) vag.el(x, 14.6, 2, 2, 'w').p(x, 15, 'y'); vag.borda('o');
      const tc = {r:'#a63d2f', R:'#db7a63', S:'#74281d', k:'#2c3338', K:'#566069', d:'#1d2226', y:'#d9a441', Y:'#ffdf94', w:'#6a4a38', j:'#ffe9b0', J:'#fff7dc', o:'#1a1513'};
      const casa = quadro(30, 26).r(3, 9, 24, 16, 'w').vol('w', 'w', 's').r(1, 6, 28, 3, 't').r(3, 4, 24, 2, 't').r(6, 2, 18, 2, 't').vol('t', 'T', 'u').r(6, 14, 5, 11, 'p').r(16, 13, 8, 6, 'z').r(19, 13, 1, 6, 'w').r(16, 16, 8, 1, 'w').borda('o');
      const placa = quadro(31, 9).r(1, 1, 29, 7, 'v').r(2, 2, 27, 5, 'c').borda('o');
      const fum = [0,1,2,3,4,5,6,7].map(i => `<g class="cs-fumo" opacity="0">${bitmap(quadro(9, 6).el(4, 3, 3 + i % 2, 2, 'f').vol('f', 'F', 'f').rows, {f:'#e6ebe8', F:'#ffffff'}, 0, 0)}</g>`).join('');
      return serra('#a5bfc0', 24, 46, 17, 9) + serra('#86a99b', 24, 34, 11, 8) + serra('#6b9379', 23, 26, 5, 5)
        + bitmap(casa.rows, {w:'#fbf1d8', s:'#dccba4', t:'#b5532f', T:'#d98058', u:'#8a3a1e', p:'#4f7a5a', z:'#8fb8c4', o:'#3b2a20'}, 54, -1) + trilho
        + grupo('cs-trem', -96, 4, bitmap(vag.rows, tc, 0, 3) + bitmap(loc(0), tc, 33, 0) + `<g id="cs-roda" visibility="hidden">${bitmap(loc(1), tc, 33, 0)}</g>`)
        + plat + ret(9, 16, 1, 13, '#4a3a2a') + ret(29, 16, 1, 13, '#4a3a2a') + bitmap(placa.rows, {v:'#4f7a5a', c:'#fbf1d8', o:'#24382a'}, 4, 9) + letreiro('MINAS', 9, 11, '#24382a')
        + cartinha(0, 0, true) + fum;
    },
    async abrir({ok, T, brilho, todos}){
      const t = $('cs-trem'), r = $('cs-roda'), e = $('cs-env'), f = todos('.cs-fumo');
      const gira = setInterval(() => r.setAttribute('visibility', r.getAttribute('visibility') === 'hidden' ? 'visible' : 'hidden'), 130 / VEL); ciclos.push(gira);
      const solta = (x, i) => anim(f[i % 8], [{opacity:.95, transform:T(x, -1)},{opacity:.7, transform:T(x - 8, -7), offset:.5},{opacity:0, transform:T(x - 18, -12)}], {duration:1300, easing:'steps(12)'});
      /* chega soltando fumaça e freia na plataforma */
      anim(t, [{transform:T(-96,4)},{transform:T(-14,4), offset:.7},{transform:T(6,4)}], {duration:2400, easing:'cubic-bezier(.2,.5,.5,1)'});
      for (let i = 0; i < 8; i++) { await wait(300); const x = new DOMMatrix(getComputedStyle(t).transform).m41; solta((x || 0) + 58, i); }
      clearInterval(gira); await wait(250);
      /* a carta pula da porta do vagão para a plataforma */
      e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:T(24,12)},{transform:T(31,3), offset:.4},{transform:T(38,23)}], {duration:750, easing:'steps(12)'}));
      await ok(anim(e, [{transform:T(38,23)},{transform:T(38,21)},{transform:T(38,23)}], {duration:250, easing:'steps(3)'}));
      brilho(41, 25, ['#fbf1d8','#d9a441','#db7a63']);
      /* apita e segue viagem */
      const g2 = setInterval(() => r.setAttribute('visibility', r.getAttribute('visibility') === 'hidden' ? 'visible' : 'hidden'), 110 / VEL); ciclos.push(g2);
      solta(64, 0); solta(62, 1);
      anim(t, [{transform:T(6,4)},{transform:T(30,4), offset:.4},{transform:T(170,4)}], {duration:2200, easing:'cubic-bezier(.6,0,.9,.7)'}); await wait(950);
    }
  },

  caldeirao:{
    rotulo:'Mexer o caldeirão', dica:'Toque no caldeirão para fazer o feitiço.', ceu:true,
    desenhar(){
      const arv = repete(19, (x, i) => ret(x + 6, 6, 3, 22, '#1f1a2c') + bitmap(quadro(23, 24).lin(11, 0, 3, 9, 'a').lin(11, 0, 19, 9, 'a').r(8, 5, 7, 5, 'a').r(10, 1, 3, 5, 'a').r(5, 8, 13, 3, 'a').r(3, 12, 17, 4, 'a').r(7, 10, 9, 3, 'a').r(1, 16, 21, 5, 'a').rows, {a:i % 2 ? '#342c49' : '#3b3253'}, x - 4, -1 + i % 3*2));
      const chao = chaoLargo(27, 7, '#3f4a36') + chaoLargo(27, 1, '#647553') + chaoLargo(31, 3, '#303a2a') + tufos(27, ['#647553','#516042','#7c8f63'], 33, 4);
      const casa = quadro(26, 26).r(5, 13, 15, 12, 'p').vol('p', 'P', 's').r(9, 16, 4, 4, 'l').r(15, 17, 4, 8, 's'); for (let i = 0; i < 12; i++) casa.r(12 - i, 2 + i, 1 + i*2, 1, i % 3 ? 't' : 'T'); casa.r(17, 3, 3, 5, 'p').r(11, 16, 1, 4, 's').r(9, 18, 4, 1, 's').borda('o');
      const cal = quadro(28, 19).el(13, 9, 11, 7.5, 'k').r(1, 3, 25, 3, 'k').vol('k', 'K', 'd').r(3, 3, 21, 1, 'd').r(5, 16, 2, 2, 'd').r(20, 16, 2, 2, 'd').r(5, 8, 2, 4, 'K').borda('o');
      const fogo = {A:quadro(22, 6).lin(3, 5, 5, 1, 'f', 2).lin(8, 5, 9, 0, 'f', 3).lin(14, 5, 13, 2, 'f', 3).lin(18, 5, 19, 1, 'f', 1).r(4, 4, 14, 2, 'y').rows, B:quadro(22, 6).lin(3, 5, 3, 2, 'f', 2).lin(8, 5, 7, 2, 'f', 3).lin(13, 5, 14, 0, 'f', 3).lin(18, 5, 17, 2, 'f', 2).r(4, 4, 14, 2, 'y').rows};
      const br = quadro(24, 29); /* bruxa: chapéu, cabelo ruivo, vestido e avental */
      for (let i = 0; i < 9; i++) br.r(12 - Math.round(i*.42) + (i < 3 ? 2 - i : 0), 1 + i, 1 + Math.round(i*.84), 1, 'h'); br.r(9, 8, 8, 1, 'a').r(5, 10, 15, 1, 'h').r(7, 11, 11, 7, 'r').r(9, 11, 7, 5, 'f').r(9, 13, 1, 1, 'k').r(13, 13, 1, 1, 'k').r(10, 15, 3, 1, 'b').r(8, 14, 1, 1, 'c').r(14, 14, 1, 1, 'c').r(8, 17, 9, 4, 'v').r(7, 21, 11, 3, 'v').r(6, 24, 13, 3, 'v').vol('v', 'V', 's').r(10, 19, 5, 7, 'w').r(4, 18, 5, 2, 'v').r(2, 18, 2, 2, 'f').r(8, 27, 3, 1, 'k').r(14, 27, 3, 1, 'k').borda('o');
      const liq = ['#9bd65a','#b58ae0','#f0a04a'].map((c, i) => `<g class="cs-liq" opacity="${i ? 0 : 1}">${ret(30, 14, 21, 1, c)}${ret(33, 13, 5, 1, c)}${ret(43, 13, 4, 1, c)}${ret(34, 14, 4, 1, '#ffffff', .45)}</g>`).join('');
      const bol = Array.from({length:12}, (_, i) => `<g class="cs-bol" style="--i:${i}">${i % 3 ? ret(32 + i*7 % 17, 11, 2, 2, '#c9f08f') + ret(32 + i*7 % 17, 11, 1, 1, '#ffffff') : ret(32 + i*7 % 17, 11, 1, 1, '#e4ffc0')}</g>`).join('');
      const ing = [bitmap(ESTRELA, {s:'#ffe39a'}, 0, 0), bitmap(quadro(7, 7).r(1, 1, 5, 2, 'c').r(0, 3, 7, 1, 'c').r(3, 4, 1, 3, 'h').p(2, 2, 'h').p(4, 1, 'h').rows, {c:'#e2455c', h:'#fff6e8'}, 0, 0), bitmap(ICON.folha, {x:'#7fb052'}, 0, 0)].map((s, i) => `<g class="cs-ing" opacity="0">${s}</g>`).join('');
      return arv + bitmap(casa.rows, {p:'#5a4636', P:'#7a6048', s:'#3d2e24', t:'#6b4a8f', T:'#8a68b0', l:'#ffd36e', o:'#15101c'}, 0, 2) + chao
        + bitmap(CORPO_P, {k:'#15121a', y:'#ffd36e'}, 20, 20) 
        + bitmap(cal.rows, {k:'#4a4f5c', K:'#7a8294', d:'#2c2f38', o:'#121218'}, 27, 11) + sprite('cs-fogo', 29, 24, fogo, {f:'#f0803a', y:'#ffd36e'}) + liq
        + `<g id="cs-colher">${bitmap(quadro(14, 15).lin(11, 1, 2, 13, 'm', 2).rows, {m:'#a8764a'}, 43, 2)}</g>` + grupo('cs-bruxa', 51, 0, bitmap(br.rows, {h:'#6b4a8f', a:'#e08a3c', r:'#c8582e', f:'#d9a07a', k:'#1a1420', b:'#a8443a', c:'#e58a7a', v:'#3d3560', V:'#5c5288', s:'#2a2446', w:'#cfc4a4', o:'#15101c'}, 0, 0))
        + bol + ing + cartinha(37, 5, true).replace('hidden">', `hidden">${ret(36, 4, 9, 7, '#c9b0ec')}`) + `<g id="cs-puf" opacity="0">${bitmap(quadro(35, 21).el(6, 14, 5, 4, 'n').el(12, 9, 6, 5, 'n').el(20, 6, 6, 5, 'n').el(27, 10, 6, 5, 'n').el(29, 15, 4, 3, 'n').el(17, 14, 11, 4, 'n').vol('n', 'N', 'q').rows, {n:'#c9b0ec', N:'#efe4ff', q:'#9a7cc8'}, 23, -6)}</g>`;
    },
    async abrir({ok, T, brilho, todos, ciclo, el}){
      ciclo($('cs-fogo'), ['A','B'], 170); el.classList.add('forte');
      /* mexe a poção com a colher */
      anim($('cs-colher'), [{transform:'translateX(0)'},{transform:'translateX(-7px)'},{transform:'translateX(-3px)'},{transform:'translateX(0)'}], {duration:800, iterations:6, easing:'steps(5)'});
      anim($('cs-bruxa'), [{transform:T(51,0)},{transform:T(50,0)},{transform:T(51,0)}], {duration:800, iterations:6, easing:'steps(2)'});
      await wait(700);
      /* três ingredientes, três cores */
      const ing = todos('.cs-ing'), liq = todos('.cs-liq');
      for (let i = 0; i < 3; i++) {
        await ok(anim(ing[i], [{opacity:1, transform:T(50 - i*2, -4)},{opacity:1, transform:T(42, -10), offset:.35},{opacity:1, transform:T(37, 10), offset:.95},{opacity:0, transform:T(37, 11)}], {duration:750, easing:'steps(11)'}));
        const n = (i + 1) % 3; anim(liq[n], [{opacity:0},{opacity:1}], {duration:200, easing:'steps(2)'}); liq[n].parentNode.insertBefore(liq[n], liq[n].nextSibling); liq.forEach((l, k) => { if (k !== n) anim(l, [{opacity:0},{opacity:0}], {duration:1, delay:200}); });
        brilho(40, 12, [['#b58ae0','#efe4ff'],['#f0a04a','#ffe39a'],['#9bd65a','#e4ffc0']][i]); await wait(280);
      }
      /* puf! */
      await ok(anim($('cs-puf'), [{opacity:0, transform:'translateY(6px)'},{opacity:1, transform:'translateY(0)'}], {duration:350, easing:'steps(3)'})); await wait(150);
      const e = $('cs-env'); e.setAttribute('visibility', 'visible');
      anim($('cs-puf'), [{opacity:1, transform:'translateY(0)'},{opacity:0, transform:'translateY(-7px)'}], {duration:900, easing:'steps(6)'});
      await ok(anim(e, [{transform:'translateY(2px)'},{transform:'translateY(-4px)'},{transform:'translateY(-2px)'}], {duration:900, easing:'steps(7)'})); await wait(150);
    }
  },

  pena:{
    rotulo:'Desenrolar o pergaminho', dica:'Toque no pergaminho para a pena escrever.',
    desenhar(){
      const pedra = repete(16, (x, i) => [0,1,2,3,4].map(k => ret(x + (k % 2)*8, -4 + k*6, 15, 5, (i + k) % 3 ? '#554030' : '#5d4636') + ret(x + (k % 2)*8, -4 + k*6, 15, 1, '#6b5241')).join(''));
      const mesa = chaoLargo(25, 9, '#7a4e2c') + chaoLargo(25, 1, '#b07c4a') + chaoLargo(28, 1, '#5e3a1f') + repete(22, (x, i) => ret(x + i % 3*5, 30, 10, 1, '#5e3a1f'));
      const vela = quadro(12, 16).r(4, 3, 4, 9, 'c').vol('c', 'C', 's').r(3, 5, 1, 4, 'C').r(2, 12, 8, 2, 'm').r(1, 14, 10, 1, 'm').vol('m', 'M', 'n').r(5, 1, 1, 2, 'k').borda('o');
      const chama = {A:["..y..",".yY..",".yYy.",".fYf.","..f.."], B:["..y..","..Yy.",".yYy.",".fYf.","..f.."]};
      const tint = quadro(13, 11).r(3, 4, 7, 6, 't').r(2, 6, 9, 3, 't').r(4, 2, 5, 2, 't').vol('t', 'T', 's').r(4, 1, 5, 1, 'k').borda('o');
      const rolo = (w) => { const q = quadro(w, 7).r(3, 1, w - 6, 5, 'p').r(1, 2, 2, 3, 'm').r(w - 3, 2, 2, 3, 'm').vol('p', 'P', 's').r(4, 3, w - 8, 1, 'q').borda('o'); return q.rows; };
      const pc = {p:'#e8d3a0', P:'#fff0c8', s:'#b8935a', q:'#d6bb80', m:'#8a4a2c', o:'#3b2414'};
      const folha = ret(23, 3, 34, 20, '#3b2414') + ret(24, 3, 32, 20, '#e8d3a0') + ret(24, 3, 1, 20, '#fff0c8') + ret(55, 3, 1, 20, '#c9a868') + [[30,9],[49,14],[27,18],[44,6]].map(([x, y]) => ret(x, y, 2, 1, '#d6bb80')).join('');
      const linhas = [[28,6,23],[28,9,20],[28,12,24],[28,15,14]].map(([x, y, w]) => { let o = ''; for (let k = 0; k < w; k++) if ((k*7 + y) % 6) o += ret(x + k, y + ((k*5 + y) % 4 === 0 ? -1 : 0), 1, 1, '#5a3418'); return `<g class="cs-lin">${o}</g>`; }).join('');
      const pena = quadro(19, 21).curva(3, 18, 6, 9, 16, 1, 'c', 1); for (let i = 0; i < 12; i++) pena.r(6 + i, 11 - i, Math.max(1, 5 - Math.abs(i - 5) + 1), 2, i % 4 === 3 ? 'C' : 'w'); pena.curva(3, 18, 7, 10, 16, 1, 'c', 1).r(2, 18, 1, 2, 'k').borda('o');
      const car = quadro(11, 15).el(5, 3, 3, 2.4, 'm').r(4, 5, 3, 4, 'm').vol('m', 'M', 'n').r(2, 9, 7, 2, 'y').r(3, 11, 5, 2, 'y').vol('y', 'Y', 'z').borda('o');
      return pedra + `<g opacity=".13" class="cs-luzvela">${bitmap(quadro(61, 45).el(30, 22, 30, 22, 'h').rows, {h:'#ffcf70'}, -20, -17)}</g>` + mesa
        + bitmap(vela.rows, {c:'#f3e6c8', C:'#fffaf0', s:'#cdb88c', m:'#b8923f', M:'#e6c878', n:'#8a6a2a', k:'#3b2414', o:'#2a1a10'}, 5, 11) + sprite('cs-chama', 8, 7, chama, {y:'#ffd36e', Y:'#fff6d0', f:'#f0803a'})
        + bitmap(tint.rows, {t:'#2f4a6b', T:'#5a7fa8', s:'#1c2f47', k:'#1a1420', o:'#14100c'}, 63, 16)
        + `<g id="cs-folhap" style="clip-path:inset(0 0 100% 0)">${folha}${linhas}</g>` + grupo('cs-rolo1', 19, 19, bitmap(rolo(42), pc, 0, 0)) + grupo('cs-rolo2', 19, 19, bitmap(rolo(42), pc, 0, 0))
        + grupo('cs-pena', 63, 0, bitmap(pena.rows, {w:'#f3ece0', C:'#cfc3b0', c:'#a89a84', k:'#1a1420', o:'#2a1a10'}, 0, 0)) + cartinha(37, 20, true) + grupo('cs-car', 35, -30, bitmap(car.rows, {m:'#8a4a2c', M:'#b5734c', n:'#5e2f1a', y:'#d9a441', Y:'#ffdf94', z:'#a87c2c', o:'#2a1a10'}, 0, 0)).replace('<g ', '<g style="visibility:hidden" ');
    },
    async abrir({ok, T, brilho, todos, ciclo}){
      ciclo($('cs-chama'), ['A','B'], 200);
      const fp = $('cs-folhap'), a = $('cs-rolo1'), b = $('cs-rolo2'), p = $('cs-pena');
      /* o rolo de cima sobe e o papel aparece entre os dois */
      todos('.cs-lin').forEach(l => { l.style.clipPath = 'inset(-2px 100% -2px 0)'; });
      anim(fp, [{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0 0 0 0)'}], {duration:900, easing:'steps(18)'});
      await ok(anim(a, [{transform:T(19,19)},{transform:T(19,-1)}], {duration:900, easing:'steps(18)'}));
      /* a pena escreve linha por linha */
      let de = [63, 0];
      const ls = todos('.cs-lin'), L4 = [[28,6,23],[28,9,20],[28,12,24],[28,15,14]];
      for (let i = 0; i < 4; i++) { const [x, y, w] = L4[i];
        await ok(anim(p, [{transform:T(de[0], de[1])},{transform:T(x - 2, y - 19)}], {duration:i ? 170 : 380, easing:'steps(5)'}));
        anim(ls[i], [{clipPath:'inset(-2px 100% -2px 0)'},{clipPath:'inset(-2px 0 -2px 0)'}], {duration:480, easing:`steps(${w})`});
        await ok(anim(p, Array.from({length:9}, (_, k) => ({transform:T(x - 2 + w*k/8, y - 19 - (k % 2))})), {duration:480, easing:'steps(2)'})); de = [x - 2 + w, y - 19]; }
      anim(p, [{transform:T(de[0], de[1])},{transform:T(63,0)}], {duration:450, easing:'steps(8)'}); await wait(200);
      /* enrola de novo, vira envelope e recebe o lacre */
      anim(fp, [{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(100% 0 0 0)'}], {duration:550, easing:'steps(12)'});
      await ok(anim(a, [{transform:T(19,-1)},{transform:T(19,19)}], {duration:550, easing:'steps(12)'}));
      brilho(40, 21, ['#fff0c8','#e8d3a0','#d9a441']); a.setAttribute('visibility', 'hidden'); b.setAttribute('visibility', 'hidden'); const e = $('cs-env'); e.setAttribute('visibility', 'visible');
      const c = $('cs-car'); c.style.visibility = 'visible';
      await ok(anim(c, [{transform:T(35,-22)},{transform:T(35,9)}], {duration:350, easing:'steps(8)'}));
      anim(e, [{transform:'translateY(0)'},{transform:'translateY(1px)'},{transform:'translateY(0)'}], {duration:200, easing:'steps(2)'}); await wait(220);
      anim(c, [{transform:T(35,9)},{transform:T(35,-34)}], {duration:450, easing:'steps(9)'}); await wait(420);
    }
  },

  pitangueira:{
    rotulo:'Regar a pitangueira', dica:'Toque na mudinha para a pitangueira crescer.',
    desenhar(){
      const morros = repete(44, (x, i) => bitmap(quadro(53, 13).el(26, 13, 26, 7 + i % 2*4, 'm').rows, {m:i % 2 ? '#c98268' : '#b87672'}, x, 14)) ;
      const sol = bitmap(quadro(17, 17).el(8, 8, 7, 7, 's').rows, {s:'#ffe0a0'}, 6, 2);
      const chao = chaoLargo(26, 8, '#7d9a4a') + chaoLargo(26, 1, '#aac468') + chaoLargo(31, 3, '#647f38') + tufos(26, ['#aac468','#8fae56','#647f38'], 71, 4);
      const muda = quadro(13, 10).r(6, 3, 1, 7, 't').r(3, 3, 3, 2, 'v').r(7, 2, 3, 2, 'v').r(5, 1, 3, 2, 'V').rows;
      const med = quadro(29, 22).r(13, 11, 2, 11, 't').lin(13, 14, 8, 10, 't').lin(14, 13, 19, 9, 't').el(8, 8, 5, 4, 'v').el(20, 7, 5, 4, 'v').el(14, 5, 6, 4, 'v').vol('v', 'V', 's').rows;
      const g = quadro(56, 34).r(26, 18, 4, 16, 't').lin(26, 24, 16, 16, 't', 2).lin(28, 22, 40, 15, 't', 2).vol('t', 'T', 'u').el(12, 14, 10, 7, 'v').el(43, 13, 10, 7, 'v').el(27, 8, 14, 7, 'v').el(20, 16, 9, 5, 'v').el(35, 17, 9, 5, 'v').vol('v', 'V', 's');
      const r = dado(91), M = g.rows; for (let i = 0; i < 130; i++) { const x = 2 + Math.floor(r()*50), y = 2 + Math.floor(r()*20); if (M[y][x] === 'v' && M[y][x+1] === 'v') g.r(x, y, 2, 1, i % 3 ? (i % 2 ? 's' : 'V') : 'n'); } g.borda('o');
      const vc = {t:'#7a5238', T:'#a87a58', u:'#553522', v:'#4f8a42', V:'#84b85e', s:'#35662f', n:'#b5653a', o:'#203a1c'};
      /* pitanga: gomos marcados e uma coroinha verde em cima */
      const fr = (c, l, s) => bitmap(['..g..','.gcg.','lcscs','lcscs','lcscs','.csc.'], {g:'#4f7a32', c, l, s}, 0, 0);
      const pos = [[-20,3],[-12,8],[-3,-2],[5,9],[12,1],[20,5],[-7,3],[17,11],[-21,10]];
      const cores = [['#8fb04a','#b8d070','#74923a'],['#f2b22e','#ffd76a','#cf8f1a'],['#f0702c','#ff9f5c','#c8501a'],['#d8322a','#ff6a54','#a81c22']];
      const frutas = pos.map(([x, y]) => `<g style="transform:translate(${40 + x}px,${y}px)">${cores.map(c => `<g class="cs-fr" opacity="0">${fr(...c)}</g>`).join('')}</g>`).join('');
      const flores = [[-22,0],[-14,5],[-5,-5],[3,5],[10,-3],[18,2],[-9,0],[24,6],[-27,6],[0,0],[15,8],[-17,11]].map(([x, y]) => ret(40 + x, y, 3, 1, '#fffaf0') + ret(41 + x, y - 1, 1, 3, '#fffaf0') + ret(41 + x, y, 1, 1, '#f2c14e')).join('');
      const grande = quadro(15, 14).el(7, 8, 6, 5, 'c').vol('c', 'l', 's'); for (const x of [4, 7, 10]) grande.r(x, 4, 1, 9, 's'); grande.r(5, 2, 5, 1, 'g').p(4, 1, 'g').p(7, 1, 'g').p(10, 1, 'g').borda('o');
      return morros + sol + chao + `<g class="cs-est">${bitmap(muda, vc, 34, 17)}</g><g class="cs-est" visibility="hidden">${bitmap(med, vc, 26, 5)}</g><g class="cs-est" visibility="hidden">${bitmap(g.rows, vc, 12, -7)}</g>`
        + `<g id="cs-flores" opacity="0">${flores}</g><g id="cs-frutas">${frutas}</g>` + cartinha(37, 22, true)
        + grupo('cs-gr', 33, 4, bitmap(grande.rows, {c:'#e8402c', l:'#ff7a5c', s:'#b8241e', g:'#4f7a32', o:'#4a1420'}, 0, 0), 'opacity="0"');
    },
    async abrir({ok, T, brilho, todos}){
      const est = todos('.cs-est'), b = [[40,20],[40,10]];
      /* a muda balança e cresce em dois saltos */
      for (let i = 0; i < 2; i++) { await ok(anim(est[i], [{transform:'translateX(0)'},{transform:'translateX(1px)'},{transform:'translateX(-1px)'},{transform:'translateX(0)'}], {duration:380, easing:'steps(3)'})); brilho(b[i][0], b[i][1], ['#84b85e','#b8d070','#ffffff']); est[i].setAttribute('visibility', 'hidden'); est[i+1].setAttribute('visibility', 'visible'); await wait(330); }
      /* flores brancas, depois as frutas */
      await ok(anim($('cs-flores'), [{opacity:0},{opacity:1}], {duration:400, easing:'steps(3)'})); await wait(350);
      anim($('cs-flores'), [{opacity:1},{opacity:0}], {duration:600, easing:'steps(3)'});
      const fr = todos('.cs-fr');
      /* cada fruta passa do verde ao vermelho no seu tempo */
      for (let k = 0; k < 4; k++) { for (let i = 0; i < 9; i++) anim(fr[i*4 + k], [{opacity:0},{opacity:1}], {duration:160, delay:(i*4 % 9)*45, easing:'steps(2)'}); await wait(560); }
      /* uma pitanga enorme amadurece no meio, cai e abre */
      const g = $('cs-gr');
      await ok(anim(g, [{opacity:1, transform:T(33,2)},{opacity:1, transform:T(33,4)},{opacity:1, transform:T(33,3)}], {duration:350, easing:'steps(3)'})); await wait(150);
      await ok(anim(g, [{opacity:1, transform:T(33,3)},{opacity:1, transform:T(33,16)}], {duration:350, easing:'cubic-bezier(.5,0,1,.6)'}));
      await ok(anim(g, [{opacity:1, transform:T(33,16)},{opacity:1, transform:T(33,12)},{opacity:1, transform:T(33,16)}], {duration:320, easing:'steps(6)'}));
      brilho(40, 22, ['#e8402c','#ff9f5c','#6a3d8f','#fff0dc']); const e = $('cs-env'); e.setAttribute('visibility', 'visible'); anim(g, [{opacity:0},{opacity:0}], {duration:1}); await wait(450);
    }
  }
});

