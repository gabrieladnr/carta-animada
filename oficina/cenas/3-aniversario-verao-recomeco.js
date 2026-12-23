/* ---- cenas refeitas dos temas Aniversário, Verão passado e Recomeço ---- */
Object.assign(FONTE_PX, {P:['xxx','x.x','xxx','x..','x..'],R:['xxx','x.x','xx.','x.x','x.x'],B:['xx.','x.x','xx.','x.x','xx.']});
Object.assign(CENAS, {
  aniversario:{
    rotulo:'Apagar as velinhas', dica:'Toque no bolo para apagar as velinhas.', folga:58,
    desenhar(){
      const cores = ['#eb778f','#f3cb58','#80b5da','#8fcf9a'];
      const mesa = chaoLargo(26, 8, '#fff3de') + chaoLargo(26, 1, '#ffffff') + repete(6, (x, i) => ret(x, 29, 3, 5, '#eb778f', .5) + bitmap(['xxxxxx','.xxxx.','..xx..'], {x:'#eb778f'}, x, 27));
      /* faixa de bandeirinhas com as letras de PARABÉNS */
      const vy = x => Math.round(-6 + 5*((x - 40)/44)**2);
      let faixa = ''; for (let x = -160; x < 240; x++) { const k = ((x + 4) % 88 + 88) % 88 - 4; faixa += ret(x, vy(k), 1, 1, '#fff3de'); }
      const band = [...'PARABENS'].map((l, i) => { const x = 5 + i*9, y = vy(x + 3) + 1; return `<g class="cs-band">${bitmap(quadro(9, 10).r(1, 1, 7, 7, 'c').r(3, 8, 3, 1, 'c').borda('o').rows, {c:cores[i % 4], o:'#4a3560'}, x - 1, y - 1)}${bitmap(FONTE_PX[l], {x:'#ffffff'}, x + 2, y + 1)}</g>`; }).join('');
      const balao = (x, y, c, l, s) => { let fio = ''; for (let k = 0; k < Math.min(13, 12 - y); k++) fio += ret(x + 5 + Math.round(Math.sin(k*.8)), y + 14 + k, 1, 1, '#fff3de'); return `<g class="cs-balao" style="--i:${x % 7}">${fio}${bitmap(quadro(12, 15).el(5.5, 6, 4.4, 5, 'c').vol('c', 'l', 's').r(3, 3, 1, 3, 'b').r(5, 12, 2, 1, 's').borda('o').rows, {c, l, s, b:'#ffffff', o:'#4a3560'}, x, y)}</g>`; };
      const caixa = (w, h, c, l, s, f) => quadro(w + 2, h + 6).r(1, 5, w, h, 'c').vol('c', 'l', 's').r(1 + (w >> 1) - 1, 5, 2, h, 'f').borda('o');
      const p1 = {c:'#80b5da', l:'#b8dcf2', s:'#5688b0', f:'#f3cb58', o:'#4a3560'}, p2 = {c:'#8fcf9a', l:'#c4ecca', s:'#5fa06c', f:'#eb778f', o:'#4a3560'};
      const tampa = (w, laco) => { const q = quadro(w + 4, 9).r(1, 5, w + 2, 3, 'c').vol('c', 'l', 's').r((w >> 1) + 1, 5, 2, 3, 'f').el((w >> 1) - 1, 3, 1.8, 1.4, 'f').el((w >> 1) + 4, 3, 1.8, 1.4, 'f').r((w >> 1) + 1, 3, 2, 2, 'f').borda('o'); return q.rows; };
      const b = quadro(36, 20); /* bolo de dois andares com cobertura escorrendo */
      b.r(2, 9, 30, 8, 'm').r(8, 3, 18, 6, 'm').vol('m', 'M', 'n').r(2, 13, 30, 1, 'r').r(8, 6, 18, 1, 'r').r(2, 8, 30, 2, 'g').r(8, 2, 18, 2, 'g');
      for (const [x, h] of [[3,2],[7,3],[12,2],[16,3],[21,2],[25,3],[29,2]]) b.r(x, 10, 2, h, 'g'); for (const [x, h] of [[9,2],[13,1],[17,2],[22,1],[24,2]]) b.r(x, 4, 2, h, 'g');
      for (const x of [4, 28]) b.r(x, 6, 3, 2, 'v').p(x, 6, 'V').p(x + 1, 5, 'k'); b.r(0, 17, 34, 1, 'p').r(3, 18, 28, 1, 'q').borda('o');
      const velas = [32, 39, 46].map((x, i) => ret(x, 9, 2, 5, ['#80b5da','#f3cb58','#8fcf9a'][i]) + ret(x, 10, 2, 1, '#ffffff') + ret(x, 12, 2, 1, '#ffffff') + `<g class="cs-vela spr" data-f="A"><g class="cA">${bitmap(['.y.','yYy','yYy','.f.'], {y:'#ffb13b', Y:'#fff6c8', f:'#ff7a1f'}, x - 1, 5)}</g><g class="cB">${bitmap(['y..','yy.','yYy','.f.'], {y:'#ffb13b', Y:'#fff6c8', f:'#ff7a1f'}, x - 1, 5)}</g></g><g class="cs-fumo" opacity="0">${ret(x, 5, 1, 1, '#ffffff')}${ret(x + 1, 3, 1, 1, '#ffffff')}${ret(x, 1, 1, 1, '#ffffff')}</g>`).join('');
      const conf = Array.from({length:46}, (_, i) => `<g class="cs-conf" opacity="0">${ret(0, 0, i % 3 ? 1 : 2, i % 2 ? 1 : 2, cores.concat('#ffffff')[i % 5])}</g>`).join('');
      return mesa + faixa + band + balao(-15, 7, '#f3cb58', '#ffeaa0', '#c99f2c') + balao(0, 3, '#eb778f', '#ffb3c2', '#c04f68') + balao(69, 2, '#80b5da', '#b8dcf2', '#5688b0') + balao(83, 6, '#8fcf9a', '#c4ecca', '#5fa06c')
        + bitmap(b.rows, {m:'#c98a5a', M:'#e3b080', n:'#a0683e', r:'#f7a5b8', g:'#fff6ec', v:'#d8344a', V:'#ff8a94', k:'#4f8a42', p:'#e6eef5', q:'#b3c3d3', o:'#4a3560'}, 23, 11) + velas
        + bitmap(caixa(11, 7).rows, p2, 63, 17) + bitmap(tampa(11), p2, 62, 14) + `<g id="cs-cx">${cartinha(9, 20, true)}${bitmap(caixa(13, 8).rows, p1, 6, 17)}</g>` + grupo('cs-tampa', 5, 14, bitmap(tampa(13), p1, 0, 0)) + conf;
    },
    async abrir({ok, T, brilho, todos, ciclo}){
      const v = todos('.cs-vela'), f = todos('.cs-fumo'), r = dado(77);
      v.forEach(x => ciclo(x, ['A','B'], 150)); await wait(700);
      /* um sopro: as velas se apagam da esquerda para a direita */
      for (let i = 0; i < 3; i++) { v[i].setAttribute('visibility', 'hidden'); anim(f[i], [{opacity:.9, transform:'translateY(3px)'},{opacity:0, transform:'translate(2px,-6px)'}], {duration:900, easing:'steps(8)'}); await wait(260); }
      await wait(250);
      /* chuva de confete e bandeirinhas pulando */
      todos('.cs-conf').forEach((c, i) => { const x0 = i % 2 ? 78 : 2, x1 = -10 + r()*100, a = -12 + r()*12; anim(c, [{opacity:1, transform:T(x0, 24)},{opacity:1, transform:T((x0 + x1)/2, a), offset:.4},{opacity:1, transform:T(x1, 27), offset:.95},{opacity:0, transform:T(x1, 27)}], {duration:1700 + r()*800, delay:r()*350, easing:'steps(22)'}); });
      todos('.cs-band').forEach((b, i) => anim(b, [{transform:'translateY(0)'},{transform:'translateY(-2px)'},{transform:'translateY(0)'}], {duration:320, delay:i*70, iterations:3, easing:'steps(2)'}));
      await wait(900);
      /* o presente treme, a tampa voa e a carta pula para fora */
      const cx = $('cs-cx'), t = $('cs-tampa');
      anim(t, [{transform:T(5,14)},{transform:T(4,13)},{transform:T(6,13)},{transform:T(5,14)}], {duration:200, iterations:2, easing:'steps(3)'});
      await ok(anim(cx, [{transform:'translateX(0)'},{transform:'translateX(-1px)'},{transform:'translateX(1px)'},{transform:'translateX(0)'}], {duration:200, iterations:2, easing:'steps(3)'}));
      anim(t, [{transform:'translate(5px,14px)'},{transform:'translate(-6px,0) rotate(-40deg)', offset:.4},{transform:'translate(-16px,24px) rotate(-90deg)'}], {duration:800, easing:'steps(12)'});
      const e = $('cs-env'); e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:'translateY(0)'},{transform:'translate(2px,-14px)', offset:.7},{transform:'translate(2px,-12px)'}], {duration:650, easing:'steps(10)'}));
      brilho(14, 10, ['#eb778f','#f3cb58','#80b5da','#ffffff']); await wait(400);
    }
  },

  veraopassado:{
    rotulo:'Chamar a onda', dica:'Toque no mar para ver o que o verão deixou.',
    desenhar(){
      const sol = quadro(29, 16).el(14, 14, 13, 13, 's'); for (const y of [8, 11, 13]) sol.r(0, y, 29, 1, '.'); 
      const brilhoSol = [22, 17].map((r, i) => `<g opacity="${.10 + i*.08}">${bitmap(quadro(r*2 + 5, r + 3).el(r + 2, r + 1, r, r, 's').rows, {s:'#e5a37a'}, 38 - r, 13 - r - 1)}</g>`).join('');
      const nuv = [[-6,2,14],[8,5,9],[58,1,13],[70,5,10],[-30,6,16],[96,3,14]].map(([x, y, w]) => ret(x, y, w, 1, '#a66f78') + ret(x + 2, y - 1, w - 6, 1, '#c98a82')).join('');
      const mar = chaoLargo(13, 8, '#687e8c') + chaoLargo(13, 1, '#93a5ad') + repete(11, (x, i) => ret(x + i % 3*2, 15 + i % 2*2, 4, 1, '#8297a3') + ret(x + 6, 18, 3, 1, '#566b79')) + [[34,14,13],[36,15,9],[33,16,14],[37,17,8],[35,18,11],[38,19,5]].map(([x, y, w]) => ret(x, y, w, 1, '#f0b98a', .8)).join('');
      const areia = chaoLargo(20, 14, '#c99a78') + chaoLargo(20, 1, '#a87c62') + chaoLargo(30, 4, '#a87c62') + repete(8, (x, i) => ret(x + i*3 % 7, 23 + i*2 % 7, 1, 1, '#e5c09c'));
      /* guarda-sol fechado, cadeira vazia e um par de chinelos: o verão que já foi */
      const gs = quadro(12, 27).r(5, 1, 1, 25, 'm').r(4, 3, 3, 3, 'a').r(3, 6, 5, 9, 'a').r(5, 4, 1, 11, 'b').r(3, 8, 1, 7, 'b').r(7, 8, 1, 7, 'b').r(2, 14, 7, 1, 'a').r(4, 12, 3, 1, 'c').borda('o');
      const cad = quadro(22, 17).lin(3, 1, 9, 11, 'b', 3).r(9, 10, 9, 2, 'b').lin(4, 2, 9, 11, 'a', 1).r(11, 10, 2, 2, 'a').r(15, 10, 2, 2, 'a').lin(8, 12, 5, 15, 'm').lin(16, 12, 18, 15, 'm').lin(10, 12, 13, 15, 'm').borda('o');
      const chi = quadro(12, 9).r(1, 2, 4, 5, 'a').r(2, 1, 2, 7, 'a').r(7, 1, 4, 5, 'a').r(8, 1, 2, 6, 'a').p(2, 2, 'b').p(3, 2, 'b').p(1, 3, 'b').p(4, 3, 'b').p(8, 1, 'b').p(9, 1, 'b').p(7, 2, 'b').p(10, 2, 'b').borda('o');
      const peg = [[-14,28],[-7,30],[0,28],[7,30],[14,28],[21,30],[28,28]].map(([x, y]) => ret(x, y, 2, 1, '#8f6650') + ret(x + 3, y - 1, 2, 1, '#8f6650')).join('');
      const gar = quadro(21, 10).el(7, 5, 5.4, 3, 'v').r(12, 4, 4, 3, 'v').r(16, 4, 3, 3, 'r').vol('v', 'V', 's').r(5, 3, 5, 4, 'c').r(6, 4, 3, 1, 'k').r(4, 2, 3, 1, 'W').borda('o');
      const onda = chaoLargo(19, 6, '#7d929d') + repete(12, (x, i) => ret(x, 25, 8, 1, '#7d929d') + ret(x + 1, 24, 10, 1, '#f3e6d6') + ret(x + 2, 25, 5, 1, '#f3e6d6')) + repete(9, x => ret(x, 21, 4, 1, '#a9bac1'));
      const gaiv = [[12,3],[20,0],[62,4]].map(([x, y]) => bitmap(['x...x','.x.x.','..x..'], {x:'#3f3647'}, x, y)).join('');
      return brilhoSol + bitmap(sol.rows, {s:'#f0b98a'}, 26, -1) + nuv + gaiv + mar + areia + peg + `<g id="cs-molhado" opacity="0">${chaoLargo(20, 6, '#a87c62')}</g><g id="cs-onda" style="transform:translateY(-8px)" opacity="0">${onda}</g>`
        + bitmap(gs.rows, {m:'#e5d3ba', a:'#a66f78', b:'#e5d3ba', c:'#55485f', o:'#2f2738'}, 62, 2) + bitmap(cad.rows, {a:'#a66f78', b:'#e5d3ba', m:'#7a5a48', o:'#2f2738'}, 6, 11) + bitmap(chi.rows, {a:'#687e8c', b:'#e5d3ba', o:'#2f2738'}, 51, 22)
        + grupo('cs-gar', 30, 8, bitmap(gar.rows, {v:'#8fb8a8', V:'#cfe8dc', s:'#5f8a7c', r:'#a8744a', c:'#f6ecd8', k:'#a66f78', W:'#ffffff', o:'#2f2738'}, 0, 0), 'opacity="0"') + cartinha(35, 22, true);
    },
    async abrir({ok, T, brilho}){
      const o = $('cs-onda'), g = $('cs-gar'), m = $('cs-molhado');
      /* uma onda leve vai e volta; a segunda traz a garrafa */
      await ok(anim(o, [{opacity:1, transform:'translateY(-7px)'},{opacity:1, transform:'translateY(-3px)', offset:.5},{opacity:1, transform:'translateY(-7px)'}], {duration:1100, easing:'steps(12)'}));
      anim(g, [{opacity:1, transform:T(27,9)},{opacity:1, transform:T(29,11), offset:.3},{opacity:1, transform:T(27,15), offset:.65},{opacity:1, transform:T(30,20)}], {duration:1500, easing:'steps(18)'});
      anim(m, [{opacity:0},{opacity:.8}], {duration:900, delay:500, easing:'steps(3)'});
      await ok(anim(o, [{opacity:1, transform:'translateY(-7px)'},{opacity:1, transform:'translateY(2px)'}], {duration:1500, easing:'steps(14)'}));
      anim(o, [{opacity:1, transform:'translateY(2px)'},{opacity:1, transform:'translateY(-7px)', offset:.95},{opacity:0, transform:'translateY(-7px)'}], {duration:1300, easing:'steps(14)'});
      await wait(700); anim(m, [{opacity:.8},{opacity:0}], {duration:1500, easing:'steps(5)'});
      /* a rolha salta e a carta sai da garrafa */
      await ok(anim(g, [{opacity:1, transform:T(30,20)},{opacity:1, transform:T(29,20)},{opacity:1, transform:T(31,20)},{opacity:1, transform:T(30,20)}], {duration:220, iterations:2, easing:'steps(3)'}));
      brilho(48, 24, ['#f0b98a','#e5d3ba','#ffffff']); const e = $('cs-env'); e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:'translate(8px,1px)', opacity:0},{transform:'translate(9px,-6px)', opacity:1, offset:.5},{transform:'translate(2px,-12px)', opacity:1}], {duration:900, easing:'steps(12)'})); await wait(250);
    }
  },

  recomeco:{
    rotulo:'Fazer o sol nascer', dica:'Toque no tronco cortado para o dia nascer.',
    desenhar(){
      const halo = [30, 23, 16].map((r, i) => `<g opacity="${.10 + i*.07}">${bitmap(quadro(r*2 + 5, r*2 + 5).el(r + 2, r + 2, r, r, 'h').rows, {h:'#ffe2b0'}, 20 - r - 2, 9 - r - 2)}</g>`).join('');
      const sol = bitmap(quadro(17, 17).el(8, 8, 7, 7, 's').vol('s', 'S', 's').rows, {s:'#ffd28a', S:'#fff0c8'}, 12, 1);
      const serra = (c, y, h, p) => repete(p, (x, i) => bitmap(quadro(p + 13, 16).el((p + 12)/2, 15, (p + 12)/2, h + i % 3*2, 'm').rows, {m:c}, x - 6, y - 15));
      const chao = (a, b, c) => chaoLargo(26, 8, a) + chaoLargo(26, 1, b) + chaoLargo(31, 3, c);
      const flor = (x, c) => ret(x + 1, 24, 1, 3, '#4f7a3a') + ret(x, 22, 3, 1, c) + ret(x + 1, 21, 1, 3, c) + ret(x + 1, 22, 1, 1, '#ffe08a');
      /* tronco cortado, com os anéis à mostra */
      const tr = quadro(38, 17).r(6, 4, 24, 11, 't').lin(6, 13, 2, 15, 't', 5).lin(26, 13, 31, 15, 't', 4).r(2, 14, 33, 2, 't').vol('t', 'T', 'u'); for (const [x, y, h] of [[9,7,6],[13,8,5],[17,7,7],[22,8,5],[26,7,6]]) tr.r(x, y, 1, h, 'u'); tr.el(17.5, 4, 12, 3, 'a').el(17.5, 4, 9, 2, 'b').el(17.5, 4, 6.6, 1.4, 'a').el(17.5, 4, 3, .6, 'b').borda('o');
      const est = [];
      for (let i = 1; i <= 4; i++) { const h = [3, 7, 11, 15][i-1], q = quadro(31, 19), b = 18; q.curva(15, b, 16, b - h/2, 15, b - h, 'v', 1);
        const folha = (x, y, d, n) => { for (let k = 0; k < n; k++) { const w = k === 0 || k === n - 1 ? 1 : k < n/2 ? 3 : 2; q.r(x + d*(k + 1), y - (w >> 1) - Math.round(k*.35), 1, w, k % 3 ? 'V' : 'v').p(x + d*(k + 1), y - (w >> 1) - Math.round(k*.35), 'W'); } };
        folha(15, b - h + 1, 1, 2 + i); folha(15, b - h + 1, -1, 2 + i); if (i > 1) folha(15, b - h + 5, i % 2 ? 1 : -1, 4 + i); if (i > 2) folha(15, b - h + 8, i % 2 ? -1 : 1, 4 + i); if (i > 3) folha(15, b - h + 10, -1, 7); est.push(q.borda('o').rows); }
      const bor = {A:['oo.....oo','ofoo.oofo','offfofffo','.offkffo.','.oofkfoo.','ofokokofo','.oo...oo.'], B:['...o.o...','..ofkfo..','..ofkfo..','..ofkfo..','..ookoo..','....o....','.........']};
      return `<clipPath id="cs-ceu"><rect x="-160" y="-60" width="400" height="86"/></clipPath><g clip-path="url(#cs-ceu)"><g id="cs-aurora" opacity="0">${halo}</g>${grupo('cs-sol', 0, 26, sol)}</g>` + serra('#6f8a68', 27, 8, 38) + serra('#5f7a5a', 28, 4, 27)
        + chao('#6a6a4a', '#85825c', '#55553c') + tufos(26, ['#85825c','#74724f'], 17, 6)
        + `<g id="cs-vivo" opacity="0">${serra('#9fb884', 28, 4, 27)}${chao('#7fa35c', '#b5d088', '#66884a')}${tufos(26, ['#b5d088','#8fb56a','#66884a'], 23, 3)}${flor(4,'#f5eddf')}${flor(12,'#e9a5b0')}${flor(64,'#f2c14e')}${flor(72,'#e9a5b0')}${flor(-12,'#f2c14e')}${flor(88,'#f5eddf')}</g>`
        + bitmap(tr.rows, {t:'#8a6248', T:'#b08664', u:'#624230', a:'#e3bf90', b:'#b98d60', o:'#3a261a'}, 22, 14)
        + est.map(r => `<g class="cs-est" visibility="hidden">${bitmap(r, {v:'#4f8a42', V:'#86bf5e', W:'#c4ea94', o:'#24421f'}, 25, 0)}</g>`).join('')
        + cartinha(37, -4, true) + sprite('cs-bor', -30, 0, bor, {o:'#5a3050', f:'#e9a5b0', k:'#3a261a'});
    },
    async abrir({ok, T, brilho, todos, ciclo}){
      /* o sol nasce e o chão seco ganha cor */
      anim($('cs-aurora'), [{opacity:0},{opacity:1}], {duration:2000, delay:300, easing:'steps(7)'});
      anim($('cs-sol'), [{transform:T(0,26)},{transform:T(0,0)}], {duration:2100, easing:'steps(26)'}); await wait(1100);
      anim($('cs-vivo'), [{opacity:0},{opacity:1}], {duration:1200, easing:'steps(5)'}); await wait(700);
      /* do tronco cortado nasce um broto */
      const e = todos('.cs-est');
      for (let i = 0; i < 4; i++) { if (i) e[i-1].setAttribute('visibility', 'hidden'); e[i].setAttribute('visibility', 'visible'); anim(e[i], [{transform:'translateY(1px)'},{transform:'translateY(0)'}], {duration:160, easing:'steps(1)'}); await wait(330); }
      brilho(40, 6, ['#c4ea94','#ffe2b0','#ffffff']);
      /* uma borboleta chega junto com a carta */
      const b = $('cs-bor'), v = $('cs-env'); ciclo(b, ['A','B'], 130);
      await ok(anim(b, [{transform:T(-14,14)},{transform:T(8,2), offset:.35},{transform:T(20,8), offset:.65},{transform:T(30,-4)}], {duration:1200, easing:'steps(24)'}));
      v.setAttribute('visibility', 'visible'); anim(b, [{transform:T(30,-4)},{transform:T(56,-10), offset:.5},{transform:T(110,0)}], {duration:1800, easing:'steps(34)'});
      await ok(anim(v, [{transform:'translateY(5px)', opacity:0},{transform:'translateY(0)', opacity:1}], {duration:500, easing:'steps(5)'})); await wait(250);
    }
  }
});

