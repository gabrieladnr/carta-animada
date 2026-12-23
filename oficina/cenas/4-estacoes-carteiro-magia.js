/* ---- Jardim secreto, Outono, Inverno, Carteiro, Unicórnio, Yin-yang, Fadas, Gnomos e Correio espacial ---- */
/* coisas que caem sem parar (folhas, neve): cada uma com posição, ritmo e atraso próprios */
const caindo = (n, semente, desenho, ms) => { const r = dado(semente); return Array.from({length:n}, (_, i) => { const d = Math.round(ms*(.7 + r()*.7)); return `<g style="transform:translate(${Math.round(-60 + r()*200)}px,0)"><g class="cs-cai" style="animation-duration:${d}ms;animation-delay:-${Math.round(r()*d)}ms">${desenho(i, r)}</g></g>`; }).join(''); };
/* flor de rosa: três tamanhos, com miolo em espiral */
const rosa = (x, y, t, c = ['#c8324a','#ee7a8a','#8a1a32']) => t === 1 ? ret(x, y, 2, 2, c[0]) + ret(x, y, 1, 1, c[1])
  : bitmap(t === 2 ? ['.aa.','abba','acaa','.cc.'] : ['.aba.','abbba','abcab','aacca','.aaa.'], {a:c[0], b:c[1], c:c[2]}, x, y);

Object.assign(CENAS, {
  jardimsecreto:{
    rotulo:'Abrir o portão', dica:'Toque no portão para entrar no jardim.',
    desenhar(){
      const r = dado(12), vd = ['#2f5a3a','#3f7348','#578f55','#7bb069'];
      let muro = chaoLargo(3, 25, '#8a8270') + repete(12, (x, i) => [0,1,2,3,4,5].map(k => ret(x + (k % 2)*6, 3 + k*4, 11, 3, (i*3 + k) % 4 ? '#a39a85' : '#958c77') + ret(x + (k % 2)*6, 3 + k*4, 11, 1, '#b8b09a')).join('')) + chaoLargo(1, 3, '#6f6858') + chaoLargo(1, 1, '#a39a85');
      let hera = ''; for (let x = -160; x < 240; x += 2) { const h = 2 + Math.round(3*(1 + Math.sin(x*.21)) + r()*7); for (let y = 0; y < h; y += 2) if (r() < .82 && (x < 25 || x > 53)) hera += ret(x + (r() < .5 ? 0 : 1), y, 2, 2, vd[Math.floor(r()*3)]) + ret(x + 1, y, 1, 1, vd[2 + Math.floor(r()*2)]); }
      const dentro = ret(28, 3, 24, 25, '#ffe9b0') + ret(28, 14, 24, 14, '#b9d982') + bitmap(quadro(24, 14).el(4, 8, 5, 6, 'a').el(20, 8, 5, 6, 'a').el(12, 5, 6, 5, 'b').rows, {a:'#7bb069', b:'#a4cf7c'}, 28, 5) + bitmap(quadro(24, 12).r(10, 0, 4, 12, 'c').r(9, 3, 6, 9, 'c').r(8, 6, 8, 6, 'c').r(7, 9, 10, 3, 'c').rows, {c:'#f3dfae'}, 28, 16)
        + [[29,14],[32,18],[47,15],[45,19],[30,22],[48,22]].map(([x, y], i) => rosa(x, y, 2, i % 2 ? ['#f3a0b0','#ffd0d8','#d0687e'] : undefined)).join('');
      const arco = quadro(32, 30); for (let y = 0; y < 30; y++) for (let x = 0; x < 32; x++) { const d = Math.hypot(x - 15.5, (y - 13)*1.1), f = y > 13 ? Math.abs(x - 15.5) : d; if (f > 11.6 && f < 15.6 && y < 29) arco.p(x, y, (Math.floor(y/3) + (x > 15 ? 1 : 0)) % 2 ? 'a' : 'b'); } arco.vol('a', 'c', 'a').borda('o');
      const folha = quadro(13, 26); folha.r(0, 9, 1, 16, 'f').r(11, 2, 2, 23, 'f').r(0, 24, 13, 1, 'f').r(0, 15, 13, 1, 'f').curva(0, 9, 3, 2, 12, 1, 'f', 1); for (const x of [3, 6, 9]) folha.r(x, Math.max(2, 9 - x), 1, 22 - Math.max(0, 7 - x), 'f').p(x - 1, 12, 'g').p(x + 1, 12, 'g').p(x, 11, 'g'); for (const x of [2, 7]) folha.el(x + 1, 19, 1.6, 1.6, 'f').p(x + 1, 19, '.');
      const pf = {f:'#23282b', g:'#c9a24a'};
      const portao = bitmap(folha.rows, pf);
      const moita = (x, s) => { const q = quadro(26, 17).el(8, 9, 8, 6.4, 'v').el(17, 8, 7.4, 7, 'v').r(1, 11, 24, 5, 'v').vol('v', 'V', 's'), R = dado(s), l = q.rows; for (let i = 0; i < 40; i++) { const a = 2 + Math.floor(R()*21), b = 3 + Math.floor(R()*11); if (l[b][a] === 'v' && l[b][a+1] === 'v') q.r(a, b, 2, 1, i % 2 ? 's' : 'V'); } return bitmap(q.borda('o').rows, {v:'#3f7348', V:'#6fa85f', s:'#2b5236', o:'#152a1c'}, x, 13); };
      const rs = [[4,17],[9,14],[14,19],[18,15],[6,23],[20,22],[12,24]], botoes = (x0, id) => rs.map(([x, y], i) => `<g class="cs-rosa ${id}">${rosa(x0 + x, y, 3, i % 3 === 1 ? ['#f3a0b0','#ffdbe0','#d0687e'] : i % 3 === 2 ? ['#fff0e0','#ffffff','#e0c0a8'] : undefined)}</g>`).join('');
      const cort = l => { const R = dado(l ? 5 : 8); let o = ''; for (let i = 0; i < 95; i++) { const x = (l ? 27 : 40) + Math.floor(R()*13), y = 1 + Math.floor(R()*24); o += ret(x, y, 2, 2, vd[Math.floor(R()*3)]) + ret(x, y, 1, 1, vd[3]); } return o; };
      const chave = bitmap(['.yyy.....','y...y....','y...yyyyy','y...y..y.','.yyy...yy'], {y:'#f2cf6a'}) + ret(1, 0, 1, 1, '#fff3c0');
      return muro + hera + dentro + `<g id="cs-luz" opacity="0">${bitmap(quadro(61, 40).el(30, 20, 30, 19, 'h').rows, {h:'#ffe9b0'}, 10, -5)}</g>`
        + `<g id="cs-pe" style="transform:translate(28px,3px)">${portao}</g><g id="cs-pd" style="transform:translate(52px,3px) scale(-1,1)">${portao}</g>` + bitmap(arco.rows, {a:'#7a725f', b:'#9a917b', c:'#b8b09a', o:'#3a352a'}, 24, -1)
        + chaoLargo(28, 6, '#5a7a48') + chaoLargo(28, 1, '#86ab66') + ret(33, 28, 14, 6, '#d8c394') + ret(33, 28, 14, 1, '#f3e2b8') + tufos(28, ['#86ab66','#6b9155','#4a6a3c'], 3, 4).replace(/x="(3[3-9]|4[0-6])"[^>]*>/g, m => m.replace(/height="\d+"/, 'height="0"'))
        + `<g id="cs-he">${cort(true)}</g><g id="cs-hd">${cort(false)}</g>` + moita(-3, 3) + moita(56, 9) + moita(-34, 14) + moita(88, 22) + botoes(-3, 'e') + botoes(56, 'd') + grupo('cs-chave', 60, 4, chave, 'opacity="0"') + cartinha(37, 18, true);
    },
    async abrir({ok, T, brilho, todos}){
      /* a hera se afasta e mostra o portão */
      anim($('cs-he'), [{transform:'translateX(0)', opacity:1},{transform:'translateX(-9px)', opacity:1, offset:.8},{transform:'translateX(-11px)', opacity:0}], {duration:1300, easing:'steps(12)'});
      await ok(anim($('cs-hd'), [{transform:'translateX(0)', opacity:1},{transform:'translateX(9px)', opacity:1, offset:.8},{transform:'translateX(11px)', opacity:0}], {duration:1300, easing:'steps(12)'}));
      /* a chave sai da roseira, acha a fechadura e gira */
      const c = $('cs-chave');
      await ok(anim(c, [{opacity:1, transform:T(62,16)},{opacity:1, transform:T(56,6), offset:.45},{opacity:1, transform:T(41,16)}], {duration:850, easing:'steps(14)'}));
      await ok(anim(c, [{opacity:1, transform:'translate(41px,16px) scale(1,1)'},{opacity:1, transform:'translate(41px,18px) scale(1,.2)'},{opacity:1, transform:'translate(41px,20px) scale(1,-1)'}], {duration:350, easing:'steps(3)'}));
      brilho(41, 18, ['#f2cf6a','#fff3c0']); anim(c, [{opacity:1},{opacity:0}], {duration:150}); await wait(150);
      /* as duas folhas se abrem e a luz do jardim aparece */
      anim($('cs-luz'), [{opacity:0},{opacity:.28}], {duration:1200, easing:'steps(5)'});
      anim($('cs-pe'), [{transform:'translate(28px,3px) scale(1,1)'},{transform:'translate(28px,3px) scale(.2,1)'}], {duration:1100, easing:'steps(9)'});
      await ok(anim($('cs-pd'), [{transform:'translate(52px,3px) scale(-1,1)'},{transform:'translate(52px,3px) scale(-.2,1)'}], {duration:1100, easing:'steps(9)'}));
      todos('.cs-rosa').forEach((x, i) => anim(x, [{transform:'translateY(0)'},{transform:'translateY(-1px)'},{transform:'translateY(0)'}], {duration:300, delay:i*45, iterations:2, easing:'steps(2)'}));
      const e = $('cs-env'); e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{opacity:0, transform:'translateY(-3px)'},{opacity:1, transform:'translateY(-4px)', offset:.3},{opacity:1, transform:'translateY(3px)'}], {duration:900, easing:'steps(9)'}));
      brilho(40, 22, ['#ee7a8a','#ffffff','#ffe9b0','#7bb069']); await wait(350);
    }
  },

  outono:{
    rotulo:'Chamar o vento de outono', dica:'Toque no monte de folhas.',
    desenhar(){
      const cf = [['#d8541e','#f58a3c'],['#e8a322','#ffd25e'],['#b8321e','#e8603c'],['#a8642a','#d29048']];
      const fo = (i) => { const [a, b] = cf[i % 4]; return bitmap([['.ab','abb','ca.'],['ba.','bba','.ac'],['.a.','abb','.c.']][i % 3], {a, b, c:'#6b3a1a'}); };
      const longe = repete(23, (x, i) => ret(x + 10, 14, 2, 13, '#b8763a') + bitmap(quadro(23, 15).el(11, 7, 9, 6, 'a').el(6, 9, 5, 4, 'a').el(16, 9, 5, 4, 'a').rows, {a:['#e8974a','#dd8440','#eba95a'][i % 3]}, x, 5 + i % 2*2));
      const arv = (x, k, s) => { const q = quadro(44, 40).curva(21, 39, 19, 30, 22, 22, 't', 4).lin(22, 25, 12, 15, 't', 2).lin(24, 24, 33, 14, 't', 2).r(18, 37, 9, 3, 't').vol('t', 'T', 'u'); for (const [a, b, c, d] of [[11,14,9,6],[33,13,9,6],[22,8,12,7],[17,18,8,4],[28,18,8,4]]) q.el(a, b, c, d, 'v'); q.vol('v', 'V', 's'); const r = dado(s), l = q.rows; for (let i = 0; i < 150; i++) { const a = 2 + Math.floor(r()*39), b = 2 + Math.floor(r()*20); if (l[b][a] === 'v' && l[b][a+1] === 'v') q.r(a, b, 2, 1, ['V','s','w','V'][i % 4]); }
        const p = k ? {v:'#c8401e', V:'#ee7038', s:'#8f2a14', w:'#e8a322'} : {v:'#e8a322', V:'#ffd060', s:'#b8741a', w:'#d8541e'}; return bitmap(q.borda('o').rows, {...p, t:'#6b4226', T:'#966240', u:'#452815', o:'#3a1c10'}, x, -6); };
      const chao = chaoLargo(26, 8, '#b56a2e') + chaoLargo(26, 1, '#dd9448') + chaoLargo(31, 3, '#8f4e20'); const r = dado(4); let tap = ''; for (let i = 0; i < 230; i++) { const [a, b] = cf[Math.floor(r()*4)]; tap += ret(Math.floor(-150 + r()*380), 25 + Math.floor(r()*8), 2, 1, r() < .5 ? a : b); }
      const m = quadro(34, 14).el(16, 13, 15, 9, 'a').el(9, 12, 7, 5, 'a').el(24, 12, 7, 5, 'a').rows, mc = dado(9); let monte = ''; m.forEach((l, y) => { for (let x = 0; x < l.length; x += 2) if (l[x] === 'a') { const [a, b] = cf[Math.floor(mc()*4)]; monte += ret(23 + x, 16 + y, 2, 1, mc() < .5 ? a : b); } });
      /* serelepe, o esquilo brasileiro */
      const rabo = quadro(17, 24).curva(12, 21, 1, 20, 5, 9, 'r', 6).el(7, 6, 5, 4.4, 'r').el(11, 8, 2.6, 2.4, 'r').vol('r', 'R', 's').lin(5, 19, 5, 10, 'R', 1).borda('o');
      const es = quadro(20, 24).el(8, 17, 5.4, 5.6, 'c').el(11, 7.4, 5, 4.4, 'c').el(14.6, 8.6, 2.6, 2.2, 'c').vol('c', 'C', 'd').r(7, 1, 2, 4, 'c').r(8, 2, 1, 2, 'p').r(12, 1, 2, 4, 'c').r(13, 2, 1, 2, 'p').el(10, 18, 2.8, 4, 'b').r(13, 9, 4, 2, 'b').r(12, 6, 2, 3, 'k').p(12, 6, 'w').p(17, 8, 'k').r(11, 15, 5, 2, 'c').r(15, 15, 1, 2, 'd').r(5, 22, 5, 1, 'd').borda('o');
      const raj = Array.from({length:44}, (_, i) => `<g class="cs-raj" opacity="0">${fo(i)}</g>`).join('');
      return longe + chao + tap + arv(-17, 0, 7) + arv(54, 1, 13) + arv(-66, 1, 21) + arv(104, 0, 31)
        + `<clipPath id="cs-corte"><rect x="-60" y="-30" width="200" height="58"/></clipPath><g clip-path="url(#cs-corte)">${grupo('cs-esq', 29, 30, bitmap(rabo.rows, {r:'#c87a3e', R:'#eab070', s:'#9a5426', o:'#3a1c10'}, -6, -3) + bitmap(es.rows, {c:'#a8582a', C:'#cf7c44', d:'#7a3a18', p:'#e8a98a', b:'#f7e0b8', k:'#1a0f0a', w:'#ffffff', o:'#3a1c10'}, 3, -3))}</g>` + cartinha(0, 0, true) + `<g id="cs-monte">${monte}</g>` + caindo(20, 6, i => fo(i), 5200) + raj;
    },
    async abrir({ok, T, brilho, todos}){
      const r = dado(33), m = $('cs-monte'), q = $('cs-esq'), e = $('cs-env');
      /* o monte de folhas se mexe… */
      for (let i = 0; i < 2; i++) { await ok(anim(m, [{transform:'translate(0,0)'},{transform:'translate(-1px,-1px)'},{transform:'translate(1px,0)'},{transform:'translate(0,0)'}], {duration:300, easing:'steps(3)'})); await wait(180); }
      /* …uma rajada levanta as folhas e um esquilo salta com a carta */
      todos('.cs-raj').forEach((f, i) => { const x = 24 + r()*30, a = r()*6.28, d = 12 + r()*20; anim(f, [{opacity:1, transform:T(x, 22)},{opacity:1, transform:T(x + Math.cos(a)*d, 6 - r()*14), offset:.35},{opacity:1, transform:T(x + Math.cos(a)*d*1.9 + 6, 12 + r()*6), offset:.7},{opacity:0, transform:T(x + Math.cos(a)*d*2.6 + 14, 27)}], {duration:1700 + r()*900, delay:r()*200, easing:'steps(20)'}); });
      anim(m, [{transform:'translateY(0)'},{transform:'translateY(3px)'}], {duration:400, easing:'steps(3)'});
      e.setAttribute('visibility', 'visible');
      const k = [{transform:T(29,30)},{transform:T(29,-3), offset:.45},{transform:T(29,4)}];
      anim(e, k.map(z => ({...z, transform:z.transform + ' translate(18px,11px)'})), {duration:850, easing:'steps(14)'});
      await ok(anim(q, k, {duration:850, easing:'steps(14)'})); await wait(450);
      await ok(anim(q, [{transform:T(29,4)},{transform:T(29,3)},{transform:T(29,4)}], {duration:260, iterations:2, easing:'steps(2)'}));
      brilho(47, 16, ['#ffd25e','#f58a3c','#e8603c']);
      anim(e, [{transform:T(47,15)},{transform:T(47,6)}], {duration:450, easing:'steps(6)'}); await ok(anim(q, [{transform:T(29,4)},{transform:T(29,30)}], {duration:450, delay:200, easing:'steps(8)'})); await wait(200);
    }
  },

  inverno:{
    rotulo:'Tirar o chapéu do boneco de neve', dica:'Toque no boneco de neve.',
    desenhar(){
      const serra = repete(48, (x, i) => { const q = quadro(57, 24), H = 14 + i*5 % 8; for (let k = 0; k < 57; k++) { const a = Math.max(0, Math.round(H*(1 - Math.abs(k - 28)/28))); q.r(k, 23 - a, 1, a + 1, 'm'); if (a > H*.55) q.r(k, 23 - a, 1, Math.max(1, Math.round((a - H*.55)*.8)), 'n'); } return bitmap(q.rows, {m:'#7aa6c8', n:'#e4f1fa'}, x - 4, 3); });
      const pin = (x, h, s = 1) => { const q = quadro(19, h + 3); q.r(8, h - 1, 3, 3, 't'); for (let y = 0; y < h - 1; y++) { const k = y % 6, w = Math.min(8, Math.round((y*.55) + k*.7)); q.r(9 - w, y + 1, w*2 + 1, 1, 'v'); if (k === 5 || k === 0) q.r(9 - w, y + 1, Math.max(1, Math.round(w*1.3)), 1, 'n'); } q.p(9, 1, 'n').p(9, 2, 'n'); return bitmap(q.vol('v', 'V', 's').borda('o').rows, {v:'#2f6655', V:'#4f8f78', s:'#1f4a3e', n:'#ffffff', t:'#5a3a28', o:'#14302c'}, x, 28 - h - 1); };
      const chao = bitmap(quadro(1, 1).rows, {}) + chaoLargo(26, 8, '#eef6fc') + chaoLargo(26, 1, '#ffffff') + chaoLargo(31, 3, '#c9dff0') + repete(17, (x, i) => ret(x + i % 5, 29 + i % 2, 7, 1, '#d6e8f5')) + repete(33, (x, i) => bitmap(quadro(27, 5).el(13, 4, 12, 3, 'n').rows, {n:'#eef6fc'}, x, 22 + i % 2));
      const casa = quadro(34, 28).r(4, 13, 26, 14, 'p').vol('p', 'P', 'q'); for (const y of [16, 19, 22, 25]) casa.r(4, y, 26, 1, 'q'); for (let i = 0; i < 9; i++) casa.r(3 + i - 2, 12 - i, 32 - i*2, 1, 'n'); casa.r(1, 13, 32, 1, 'c').r(23, 1, 4, 7, 'b').r(22, 1, 6, 1, 'n').r(8, 17, 6, 5, 'l').r(10, 17, 1, 5, 'q').r(8, 19, 6, 1, 'q').r(8, 16, 6, 1, 'n').r(19, 17, 6, 10, 'd').p(23, 22, 'l').el(21.5, 19, 1.5, 1.5, 'g').borda('o');
      const bon = quadro(28, 27).el(13, 20, 8, 6.4, 'n').el(13, 10.5, 5.6, 5, 'n').vol('n', 'w', 's').r(11, 9, 1, 2, 'k').r(15, 9, 1, 2, 'k').r(13, 11, 5, 1, 'l').r(13, 12, 2, 1, 'L').p(11, 13, 'k').p(12, 14, 'k').p(13, 14, 'k').p(14, 14, 'k').r(8, 15, 11, 2, 'r').r(16, 16, 3, 6, 'r').r(16, 18, 3, 1, 'R').r(16, 21, 3, 1, 'R').r(9, 15, 9, 1, 'R').p(13, 19, 'k').p(13, 22, 'k').lin(5, 18, 1, 13, 't').p(0, 15, 't').p(3, 12, 't').lin(21, 18, 25, 12, 't').p(26, 14, 't').p(23, 12, 't').borda('o');
      const cha = quadro(15, 10).r(3, 1, 9, 7, 'k').vol('k', 'K', 'k').r(3, 5, 9, 2, 'r').r(1, 7, 13, 2, 'k').borda('o');
      const flo = (i, r) => i % 4 === 0 ? bitmap(['x.x','.x.','x.x'], {x:'#ffffff'}) : ret(0, 0, i % 3 ? 1 : 2, i % 3 ? 1 : 2, i % 2 ? '#ffffff' : '#dcecf7');
      const fum = [0,1,2].map(i => `<g class="cs-vapor" style="--i:${i}">${ret(69 + i, -3 - i*2, 3, 2, '#dcecf7')}${ret(70 + i, -4 - i*2, 2, 1, '#ffffff')}</g>`).join('');
      const raj = Array.from({length:36}, (_, i) => `<g class="cs-raj" opacity="0">${ret(0, 0, i % 3 ? 3 : 5, 1, '#ffffff')}</g>`).join('');
      return serra + pin(-22, 20) + pin(-8, 25) + pin(8, 18) + pin(84, 23) + pin(98, 19) + pin(-44, 24) + pin(118, 25) + fum + bitmap(casa.rows, {p:'#a8643c', P:'#cf8a58', q:'#7a4226', n:'#ffffff', c:'#c9dff0', b:'#8a4a34', l:'#ffd36e', d:'#7a2f2a', g:'#4f8f4a', o:'#2a1a18'}, 46, 0) + chao
        + cartinha(35, 5, true) + bitmap(bon.rows, {n:'#f4faff', w:'#ffffff', s:'#b8d2e6', k:'#22303c', l:'#f08a2c', L:'#c8641a', r:'#c8323e', R:'#f07078', t:'#6b4630', o:'#2f4a60'}, 25, 4) + grupo('cs-chapeu', 31, 1, bitmap(cha.rows, {k:'#2a3440', K:'#55636f', r:'#c8323e', o:'#141c24'})) + `<g id="cs-pisca" opacity="0">${ret(36, 13, 1, 2, '#f4faff')}${ret(40, 13, 1, 2, '#f4faff')}${ret(36, 14, 1, 1, '#22303c')}${ret(40, 14, 1, 1, '#22303c')}</g>`
        + caindo(70, 18, flo, 5600) + raj;
    },
    async abrir({ok, T, brilho, todos}){
      const r = dado(51), h = $('cs-chapeu'), p = $('cs-pisca'), e = $('cs-env');
      for (let i = 0; i < 2; i++) { anim(p, [{opacity:1},{opacity:1}], {duration:1}); await wait(140); anim(p, [{opacity:0},{opacity:0}], {duration:1}); await wait(260); }
      /* o vento gelado sopra da esquerda */
      todos('.cs-raj').forEach(x => { const y = -8 + r()*34; anim(x, [{opacity:.95, transform:T(-60 - r()*30, y)},{opacity:.95, transform:T(150, y + 5)}], {duration:700 + r()*500, delay:r()*1100, easing:'steps(26)'}); });
      await wait(350);
      await ok(anim(h, [{transform:T(31,1)},{transform:T(32,0)},{transform:T(31,1)}], {duration:220, iterations:2, easing:'steps(2)'}));
      /* o chapéu voa e a carta estava guardada embaixo dele */
      e.setAttribute('visibility', 'visible');
      anim(h, [{transform:'translate(31px,1px)'},{transform:'translate(46px,-14px) rotate(60deg)', offset:.35},{transform:'translate(66px,-6px) rotate(180deg)', offset:.65},{transform:'translate(120px,-26px) rotate(340deg)'}], {duration:1700, easing:'steps(26)'});
      await wait(350);
      await ok(anim(e, [{transform:'translateY(3px)'},{transform:'translateY(-6px)', offset:.6},{transform:'translateY(-3px)'}], {duration:700, easing:'steps(9)'}));
      brilho(38, 4, ['#ffffff','#bfe0f5','#c8323e']); await wait(450);
      await ok(anim(e, [{transform:'translateY(-3px)'},{transform:'translateY(-7px)'}], {duration:400, easing:'steps(4)'})); await wait(150);
    }
  },

  carteiro:{
    rotulo:'Chamar o carteiro', dica:'Toque na rua para o carteiro passar.',
    desenhar(){
      /* rua de casinhas coloridas, com calçada de ondas */
      const cs = [['#e8b84a','#c8922a','#3f7a8a'],['#d9705a','#b04c3a','#f3e2b8'],['#7fb8a8','#5a9484','#a8443a'],['#e9dcc0','#c4b48f','#3f6f9e'],['#b98ab8','#936894','#f2c95c']];
      const casas = repete(25, (x, i) => { const [a, b, c] = cs[(i*2 + 1) % 5], H = i % 2 ? 20 : 17, q = quadro(25, 28).r(0, 26 - H, 25, H + 1, 'a').r(0, 26 - H, 25, 1, 'b').r(23, 26 - H, 2, H, 'b').r(0, 24, 25, 2, 'b').r(3, 13, 6, 13, 'w').r(4, 14, 4, 12, 'c').p(7, 20, 'y').r(4, 14, 4, 1, 'w').r(13, 13, 8, 8, 'w').r(14, 14, 3, 6, 'c').r(18, 14, 2, 6, 'c').r(12, 21, 10, 1, 'w'); for (let k = 0; k < 25; k += 3) q.r(k, 24 - H, 2, 2, 't').r(k, 24 - H, 1, 1, 'T'); q.r(0, 23 - H, 25, 1, 'T'); if (i % 3 === 0) q.r(13, 20, 8, 1, 'v').r(14, 19, 1, 1, 'f').r(17, 19, 1, 1, 'f').r(19, 19, 1, 1, 'f'); return bitmap(q.rows, {a, b, c, w:'#fbf6e6', y:'#f2c95c', t:'#b5532f', T:'#d98058', v:'#4f8a42', f:'#e2455c'}, x, 1); });
      const calc = chaoLargo(27, 7, '#e6ded0') + chaoLargo(27, 1, '#ffffff') + chaoLargo(26, 1, '#8f8778') + repete(8, x => [0,1].map(k => ret(x + k*4, 29 + k*2, 4, 1, '#4a4a50') + ret(x + k*4 + 1, 30 + k*2 - (k ? 0 : 0), 3, 1, '#4a4a50')).join('')) ;
      const poste = ret(4, 6, 1, 21, '#2f3a3f') + ret(3, 25, 3, 2, '#2f3a3f') + ret(2, 3, 5, 4, '#2f3a3f') + ret(3, 4, 3, 2, '#ffe9a8') + ret(3, 2, 3, 1, '#2f3a3f');
      const ct = (f) => { const q = quadro(24, 27);
        if (f === 'A') q.lin(10, 18, 7, 24, 'n', 3).lin(12, 18, 15, 24, 'n', 3).r(5, 24, 4, 1, 'k').r(15, 24, 5, 1, 'k'); else if (f === 'B') q.r(10, 18, 3, 7, 'n').r(12, 18, 3, 6, 'n').r(10, 24, 5, 1, 'k'); else q.lin(10, 18, 8, 24, 'n', 3).lin(13, 18, 15, 24, 'n', 3).r(7, 24, 4, 1, 'k').r(15, 24, 4, 1, 'k');
        q.r(8, 9, 8, 10, 'y').vol('y', 'Y', 'z').r(8, 17, 8, 1, 'n').r(11, 9, 2, 2, 's');
        q.el(12, 5.4, 3.6, 3.4, 's').r(15, 6, 2, 1, 's').p(14, 5, 'k').r(8, 5, 2, 3, 'h').r(8, 2, 8, 2, 'n').r(9, 1, 6, 1, 'n').r(14, 4, 4, 1, 'N').r(11, 2, 2, 1, 'Y').p(14, 8, f === 'S' ? 'k' : 'h').p(13, 8, 'h');
        q.r(3, 13, 7, 6, 'm').vol('m', 'M', 'm').r(3, 13, 7, 2, 'M').r(4, 12, 2, 1, 'w').r(7, 12, 2, 1, 'w').lin(8, 12, 14, 9, 'M');
        if (f === 'S') q.lin(9, 11, 4, 5, 'z', 2).lin(15, 11, 19, 5, 'Y', 2).r(3, 3, 2, 2, 's').r(19, 3, 2, 2, 's'); else if (f === 'A') q.lin(13, 11, 17, 15, 'Y', 2).r(17, 15, 2, 2, 's'); else q.lin(13, 11, 14, 16, 'Y', 2).r(14, 16, 2, 2, 's');
        return q.borda('o').rows; };
      const cc = {n:'#24507a', N:'#163452', y:'#f2c230', Y:'#ffe07a', z:'#c9961a', s:'#b9805a', h:'#3a2418', k:'#1c1712', m:'#8a5a32', M:'#b5804e', w:'#ffffff', o:'#141c28'};
      const cachorro = (corpo, pernas) => { const q = quadro(26, 20); [[corpo, 1], [pernas, 10]].forEach(([l, y0]) => l.forEach((x, y) => [...x].forEach((c, i) => { if (c !== '.') q.p(i + 1, y + y0, c); }))); return bitmap(q.borda('#').rows, {...DGC, '#':'#4a2a10'}, -1, -1); };
      const cao = {A:cachorro(CAO, CAO_P.A), B:cachorro(CAO, CAO_P.B), D:cachorro(CAO_RABO2, CAO_P.A), P:cachorro(CAO_RABO2, ['...cc............cc....','..cc..............cc...','.ll................ll..'])};
      const cartas = [0,1,2,3,4].map(i => `<g class="cs-voa" opacity="0">${ret(0, 0, 4, 3, '#1c1712')}${ret(1, 1, 2, 1, ['#ffffff','#f3d6d6','#d4eaef'][i % 3])}</g>`).join('');
      return casas + calc + poste + grupo('cs-cart', -30, 2, ['A','B','S'].map(f => `<g class="c${f}">${bitmap(ct(f), cc)}</g>`).join(''), 'class="spr" data-f="A" visibility="hidden"')
        + `<g id="cs-cao" class="spr" data-f="A" visibility="hidden" style="transform:translate(100px,15px)">${Object.entries({A:cao.A, B:cao.B, D:cao.D, C:cao.P}).map(([f, a]) => `<g class="c${f}">${a}</g>`).join('')}</g>` + cartas + cartinha(0, 0, true) + `<g id="cs-au" opacity="0">${ret(49, 5, 9, 6, '#ffffff')}${ret(50, 11, 2, 1, '#ffffff')}${ret(50, 7, 1, 2, '#1c1712')}${ret(52, 6, 1, 3, '#1c1712')}${ret(54, 7, 1, 2, '#1c1712')}${ret(56, 6, 1, 2, '#1c1712')}${ret(56, 9, 1, 1, '#1c1712')}</g>`;
    },
    async abrir({ok, T, brilho, todos, ciclo, fora}){
      const c = $('cs-cart'), d = $('cs-cao'), e = $('cs-env'), r = dado(3);
      /* o carteiro vem tranquilo pela calçada */
      let p = ciclo(c, ['A','B'], 170);
      c.setAttribute('visibility', 'visible'); await ok(anim(c, [{transform:T(-fora - 26,2)},{transform:T(18,2)}], {duration:1500 + fora*14, easing:'linear'})); clearInterval(p); c.dataset.f = 'B';
      /* o caramelo aparece correndo e late */
      p = ciclo(d, ['A','B'], 100);
      d.setAttribute('visibility', 'visible'); await ok(anim(d, [{transform:T(82 + fora,15)},{transform:T(50,15)}], {duration:700 + fora*7, easing:'cubic-bezier(.2,.5,.5,1)'})); clearInterval(p); d.dataset.f = 'A';
      anim($('cs-au'), [{opacity:1},{opacity:1}], {duration:1}); await wait(260); anim($('cs-au'), [{opacity:0},{opacity:0}], {duration:1});
      /* susto! as cartas voam para todo lado */
      c.dataset.f = 'S'; e.setAttribute('visibility', 'visible');
      anim(c, [{transform:T(18,2)},{transform:T(16,-3)},{transform:T(14,2)}], {duration:380, easing:'steps(6)'});
      todos('.cs-voa').forEach((v, i) => { const x = 4 + i*13; anim(v, [{opacity:1, transform:T(26,12)},{opacity:1, transform:T((26 + x)/2, -8 - r()*8), offset:.4},{opacity:1, transform:T(x, 27 + i % 2*2)}], {duration:1000 + i*90, easing:'steps(14)'}); });
      anim(e, [{transform:T(30,8)},{transform:T(37,-13), offset:.5},{transform:T(42,-2)}], {duration:900, easing:'steps(16)'});
      await wait(350);
      /* o cachorro salta e pega a carta no ar */
      d.dataset.f = 'C';
      await ok(anim(d, [{transform:T(50,15)},{transform:T(48,1)}], {duration:520, easing:'steps(8)'}));
      const boca = (x, y) => T(x - 6, y + 3);
      anim(e, [{transform:boca(48,1)},{transform:boca(45,15)}], {duration:400, easing:'steps(7)'});
      await ok(anim(d, [{transform:T(48,1)},{transform:T(45,15)}], {duration:400, easing:'steps(7)'}));
      /* e devolve, abanando o rabo; o carteiro se acalma */
      ciclo(d, ['A','D'], 130); await wait(250); c.dataset.f = 'B'; await wait(450);
      brilho(42, 20, ['#f2c230','#ffffff','#f4d6a6']); await wait(350);
    }
  },

  unicornio:{
    rotulo:'Chamar o unicórnio', dica:'Toque nas nuvens para chamar o unicórnio.',
    desenhar(){
      const nuv = (w, h) => { const q = quadro(w + 2, h + 2), n = Math.max(3, Math.round(w/7)); for (let i = 0; i < n; i++) { const x = 4 + i*(w - 7)/(n - 1); q.el(x, h - 2 - Math.sin(i/(n - 1)*Math.PI)*(h*.42), 4.6, h*.46, 'n'); } return q.r(3, h - 2, w - 5, 3, 'n').vol('n', 'N', 's').rows; };
      const nc = {n:'#ffffff', N:'#ffffff', s:'#cfe6f2'}, nr = {n:'#ffe3f0', N:'#fff4fa', s:'#f2bcd8'};
      const fundo = [[-40,-1,22,9],[6,-5,18,7],[60,-3,22,8],[100,2,24,9]].map(([x, y, w, h], i) => `<g class="cs-deriva" style="--i:${i}" opacity=".75">${bitmap(nuv(w, h), nc, x, y)}</g>`).join('');
      const chao = repete(21, (x, i) => bitmap(nuv(30, 12), i % 2 ? nc : nr, x, 22 + i % 3)) + chaoLargo(31, 4, '#ffffff');
      const arc = ['#ff8fb0','#ffb870','#ffe680','#9fe6b0','#86cdf0','#c0a4f2'];
      /* unicórnio de crina arco-íris; f é a fase do galope */
      const uni = f => { const q = quadro(46, 36), P = [[[-5,5,-11,8],[-3,6,-7,10],[5,5,10,8],[6,3,13,5]],[[2,5,0,10],[5,4,7,9],[1,5,-2,9],[5,5,4,10]],[[-3,5,-6,10],[1,6,1,10],[3,6,3,10],[6,4,10,8]],[[0,6,0,10],[2,6,3,10],[2,4,7,3],[3,3,8,0]]][f];
        const perna = (x, y, [a, b, c, d], k) => q.lin(x, y, x + a, y + b, k, 3).lin(x + a, y + b, x + c, y + d, k, 2).r(x + c, y + d, 3, 1, 'h');
        const sobe = f === 3 ? 4 : 0;
        perna(13, 23, P[1], 's'); perna(24, 22 - sobe, P[3], 's');
        [[0,0],[1,2],[2,4],[3,6],[4,8]].forEach(([k, d]) => q.curva(9, 17 + k*.6, 2, 13 + d, 1 + k, 24 + (f % 2) + k*1.2, 'abcde'[k], 2));
        q.el(18, 19 - sobe*.4, 9.5, 5.6, 'w').el(12, 19, 5.5, 5.4, 'w').curva(24, 18 - sobe, 27, 13 - sobe, 31, 8 - sobe, 'w', 5).el(34, 8 - sobe, 4, 3.2, 'w').r(36, 8 - sobe, 5, 4, 'w').r(39, 9 - sobe, 3, 3, 'w').vol('w', 'w', 's').r(40, 10 - sobe, 2, 2, 'p').r(31, 2 - sobe + (sobe ? 1 : 0), 2, 4, 'w');
        perna(11, 23, P[0], 'w'); perna(23, 22 - sobe, P[2], 'w');
        [[30,4,22,8],[29,6,20,11],[28,9,20,14],[27,12,19,17],[33,3,36,4]].forEach(([x, y, a, b], k) => q.curva(x, y - sobe, (x + a)/2 - 1, y - sobe - 1, a, b - sobe + (f % 2), 'abcde'[k], 3));
        q.lin(35, 4 - sobe, 40, -2 + (sobe ? 1 : 0), 'g', 2).p(37, 2 - sobe, 'G').p(39, 0, 'G').r(35, 7 - sobe, 2, 2, 'k').p(35, 7 - sobe, 'W').r(37, 10 - sobe, 1, 1, 'p').p(41, 10 - sobe, 'k'); return q.borda('o').rows; };
      const uc = {w:'#ffffff', W:'#ffffff', s:'#d9d0ee', h:'#8f7ab8', p:'#ffb3cf', k:'#4a3a5a', g:'#ffcf4a', G:'#fff0b0', o:'#5a4a78', a:'#ff8fb0', b:'#ffb870', c:'#ffe680', d:'#86cdf0', e:'#c0a4f2'};
      const est = [[6,3],[20,-3],[58,1],[74,5],[33,2],[50,-4],[-12,6],[92,3]].map(([x, y], i) => `<g class="cs-vaga" style="--i:${i}">${ret(x - 1, y, 3, 1, '#ffffff')}${ret(x, y - 1, 1, 3, '#ffffff')}</g>`).join('');
      const po = Array.from({length:26}, (_, i) => `<g class="cs-po" opacity="0">${i % 3 ? ret(0, 0, 1, 1, arc[i % 6]) : bitmap(['.x.','xxx','.x.'], {x:arc[i % 6]})}</g>`).join('');
      return fundo + arcoEmFatias(40, 30, 34, arc, 16) + est + po + grupo('cs-uni', -60, -8, [0,1,2,3].map(f => `<g class="c${'ABCR'[f]}">${bitmap(uni(f), uc)}</g>`).join(''), 'class="spr" data-f="A" visibility="hidden"') + chao + cartinha(48, -4, true);
    },
    async abrir({ok, T, brilho, todos, ciclo, fora}){
      const u = $('cs-uni'), a = todos('.cs-arco'), r = dado(6);
      const c = ciclo(u, ['A','B','C','B'], 105);
      /* o arco-íris nasce no rastro do galope */
      a.forEach((f, i) => anim(f, [{opacity:0},{opacity:.95}], {duration:160, delay:260 + i*95, easing:'steps(2)'}));
      todos('.cs-po').forEach((p, i) => { const t = 200 + i*62, x = -30 + i*2.1; anim(p, [{opacity:1, transform:T(x, 12 + r()*10)},{opacity:0, transform:T(x - 12 - r()*8, 4 + r()*20)}], {duration:900, delay:t, easing:'steps(9)'}); });
      u.setAttribute('visibility', 'visible'); await ok(anim(u, [{transform:T(-fora - 46,-6)},{transform:T(-fora/2 - 28,-13), offset:.3},{transform:T(-14,-6), offset:.55},{transform:T(2,-12), offset:.8},{transform:T(10,-6)}], {duration:2100, easing:'steps(42)'}));
      clearInterval(c); u.dataset.f = 'B'; await wait(250);
      /* empina, e o chifre solta uma estrela que vira carta */
      u.dataset.f = 'R'; await ok(anim(u, [{transform:T(10,-6)},{transform:T(9,-7)}], {duration:200, easing:'steps(2)'})); await wait(250);
      brilho(50, -7, ['#ffcf4a','#ffffff','#ff8fb0','#86cdf0']); await wait(150); brilho(52, -5, ['#fff0b0','#c0a4f2','#9fe6b0']);
      const e = $('cs-env'); e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{opacity:0, transform:'translate(0,-3px)'},{opacity:1, transform:'translate(4px,-5px)', offset:.3},{opacity:1, transform:'translate(9px,8px)'}], {duration:1000, easing:'steps(12)'}));
      u.dataset.f = 'B'; await wait(350);
    }
  },

  yinyang:{
    rotulo:'Tocar na água', dica:'Toque na água para as carpas girarem.',
    desenhar(){
      /* duas carpas nadam em círculo. Cada pixel é calculado em coordenadas polares:
         a distância ao longo da curva dá a posição no corpo do peixe, por isso ele se curva. */
      const carpa = (q, a0, R, cx, cy, corpo, det, onda) => { for (let y = 0; y < 33; y++) for (let x = 0; x < 41; x++) { const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy); let a = a0 - Math.atan2(dy, dx); a = ((a % 6.2832) + 6.2832) % 6.2832; const s = a*R; if (s > 27) continue; const t = d - R - Math.sin(s*.35 - onda)*Math.max(0, s - 9)*.09;
          let w = s < 4 ? 1.2 + s*.62 : s < 11 ? 3.7 : s < 19 ? 3.7 - (s - 11)*.33 : s < 21 ? 1.1 : (s - 20)*.75; if (Math.abs(t) > w) { if (s > 5 && s < 9 && Math.abs(t) < w + 3.2 - (s - 5)*.75) q.p(x, y, det === 'k' ? 'c' : 'd'); continue; }
          if (s > 21 && Math.abs(t) < (s - 21)*.35) continue; q.p(x, y, corpo); if (s > 1.6 && s < 3 && Math.abs(Math.abs(t) - 1.2) < .6) q.p(x, y, det); else if (s > 6 && s < 17 && ((s > 7 && s < 10.5 && t > -2) || (s > 13 && s < 16))) q.p(x, y, corpo === 'w' ? 'v' : 'u'); } };
      const quadros = Array.from({length:16}, (_, i) => { const q = quadro(41, 33), a = i/16*6.2832; carpa(q, a, 10, 20, 16, 'w', 'k', i*1.57); carpa(q, a + Math.PI, 10, 20, 16, 'k', 'w', i*1.57); return `<g class="cs-q" ${i ? 'visibility="hidden"' : ''}>${bitmap(q.borda('o').rows, {w:'#f7f7f7', k:'#0c0c0c', v:'#b9b9b9', u:'#4a4a4a', c:'#d0d0d0', d:'#2f2f2f', o:'#6a6a6a'}, 20, -1)}</g>`; }).join('');
      const simb = Array.from({length:16}, (_, i) => { const q = quadro(33, 33), a = i/16*6.2832, R = 14.4; for (let y = 0; y < 33; y++) for (let x = 0; x < 33; x++) { const X = x - 16, Y = y - 16, d = Math.hypot(X, Y); if (d > R) continue; const u = X*Math.cos(a) + Y*Math.sin(a), v = -X*Math.sin(a) + Y*Math.cos(a), h = R/2; const d1 = Math.hypot(u - h, v), d2 = Math.hypot(u + h, v); let c = v > 0 ? 'w' : 'k'; if (d1 < h) c = 'k'; if (d2 < h) c = 'w'; if (d1 < 2.3) c = 'w'; if (d2 < 2.3) c = 'k'; q.p(x, y, c); } return `<g class="cs-s" visibility="hidden">${bitmap(q.borda('o').rows, {w:'#f7f7f7', k:'#0c0c0c', o:'#8a8a8a'}, 24, -1)}</g>`; }).join('');
      const anel = (r, c, o) => { const q = quadro(97, 45); for (let i = 0; i < 260; i++) { const a = i/260*6.2832; q.p(48 + Math.cos(a)*r, 22 + Math.sin(a)*r*.44, 'x'); } return `<g class="cs-onda" style="--i:${r % 5}" opacity="${o}">${bitmap(q.rows, {x:c}, -8, -7)}</g>`; };
      const folha = (x, y, w) => bitmap(quadro(w*2 + 3, w + 3).el(w + 1, w/2 + 1, w, w*.5, 'l').vol('l', 'L', 's').lin(w + 1, w/2 + 1, w*2, 1, '.', 1).rows, {l:'#5a5a5a', L:'#8f8f8f', s:'#3a3a3a'}, x, y);
      const flor = (x, y) => bitmap(['...a...','a..b..a','.ababa.','..aba..'], {a:'#f7f7f7', b:'#cfcfcf'}, x, y);
      const lago = chaoLargo(-6, 42, '#242424') + repete(19, (x, i) => ret(x + i*5 % 11, -4 + i*7 % 36, 7, 1, '#3a3a3a') + ret(x + i*3 % 13, 8 + i*11 % 24, 4, 1, '#333333'));
      const sol = bitmap(['....x....','.x..x..x.','..xxxxx..','..xxxxx..','xxxxxxxxx','..xxxxx..','..xxxxx..','.x..x..x.','....x....'], {x:'#f7f7f7'}), lua = bitmap(LUA, {m:'#f7f7f7'});
      return lago + anel(40, '#4a4a4a', .8) + anel(31, '#5a5a5a', .8) + anel(23, '#6a6a6a', .8) + folha(-2, 1, 7) + folha(66, 22, 8) + folha(70, 0, 5) + folha(-26, 20, 8) + folha(96, 8, 7) + flor(1, -1) + flor(71, 21) + quadros + simb
        + grupo('cs-sol', 8, 11, sol, 'opacity="0"') + grupo('cs-lua', 63, 11, lua, 'opacity="0"') + cartinha(37, 13, true);
    },
    async abrir({ok, T, brilho, todos}){
      const q = todos('.cs-q'), s = todos('.cs-s'); let v = 0;
      const troca = (l, i) => { l[v].setAttribute('visibility', 'hidden'); v = i % 16; l[v].setAttribute('visibility', 'visible'); };
      /* as carpas giram cada vez mais rápido… */
      for (let i = 1; i <= 38; i++) { troca(q, i); await wait(Math.max(34, 105 - i*2.2)); }
      /* …até virarem o símbolo, que desacelera */
      q[v].setAttribute('visibility', 'hidden'); brilho(40, 15, ['#ffffff','#8a8a8a','#0c0c0c']); s[v].setAttribute('visibility', 'visible');
      for (let i = v + 1, k = 0; k < 18; k++, i++) { troca(s, i); await wait(40 + k*k*.55); }
      await wait(200);
      /* o lado claro vira sol e o escuro vira lua */
      anim($('cs-sol'), [{opacity:1, transform:T(35,11)},{opacity:1, transform:T(8,9)}], {duration:900, easing:'steps(18)'});
      anim($('cs-lua'), [{opacity:1, transform:T(36,11)},{opacity:1, transform:T(63,9)}], {duration:900, easing:'steps(18)'});
      const e = $('cs-env'); e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:'translateY(0)'},{transform:'translateY(-2px)'},{transform:'translateY(0)'}], {duration:600, iterations:2, easing:'steps(3)'})); await wait(150);
    }
  },

  fadas:{
    rotulo:'Chamar as fadas', dica:'Toque nas flores para acordar as fadas.', ceu:true,
    desenhar(){
      const fundo = repete(27, (x, i) => bitmap(quadro(35, 20).el(17, 14, 16, 9 + i % 3*2, 'm').rows, {m:i % 2 ? '#7d5aa6' : '#75529c'}, x, 9));
      const chao = chaoLargo(27, 7, '#4f7f74') + chaoLargo(27, 1, '#8fd0b0') + chaoLargo(31, 3, '#3c665e') + tufos(27, ['#8fd0b0','#6fb09a','#5a9486'], 41, 3);
      /* campânulas gigantes, onde as fadas dormem */
      const camp = (x, h, c, id) => { let o = ''; for (let k = 0; k < h; k++) o += ret(x + Math.round(Math.sin(k/h*2.6)*3), 27 - k, 1, 1, '#4f9a72'); o += bitmap(['...aa','.aabb','aabb.','ab...'], {a:'#6fc08a', b:'#4f9a72'}, x + 2, 20) + bitmap(['aa...','bbaa.','.bbaa','...ba'], {a:'#6fc08a', b:'#4f9a72'}, x - 4, 17); const tx = x + Math.round(Math.sin(2.6)*3); return o + `<g class="cs-camp" id="cs-c${id}">${bitmap(quadro(13, 13).r(5, 1, 3, 1, 'g').r(4, 2, 5, 2, 'c').r(3, 4, 7, 3, 'c').r(2, 7, 9, 3, 'c').vol('c', 'l', 's').p(2, 10, 'c').p(4, 10, 'c').p(6, 10, 'c').p(8, 10, 'c').p(10, 10, 'c').borda('o').rows, {c:c[0], l:c[1], s:c[2], g:'#4f9a72', o:'#3a2456'}, tx - 6, 27 - h - 3)}</g>`; };
      const flores = camp(13, 20, ['#e88ac0','#ffc4e1','#b55a92'], 0) + camp(40, 14, ['#8fb8f0','#cfe2ff','#5f86c4'], 1) + camp(66, 21, ['#c79af0','#ead4ff','#9468c4'], 2) + camp(-14, 15, ['#8fb8f0','#cfe2ff','#5f86c4'], 3) + camp(94, 16, ['#e88ac0','#ffc4e1','#b55a92'], 4);
      const cog = (x, h, w) => bitmap(quadro(w*2 + 5, h + 4).r(w + 1, 3, 3, h, 'p').el(w + 2, 4, w, 3, 'r').r(0, 5, 40, 2, '.').r(w + 1, 5, 3, h - 2, 'p').vol('r', 'R', 'r').r(w, 2, 2, 1, 'w').r(w + 4, 3, 1, 1, 'w').borda('o').rows, {p:'#f3e2f0', r:'#e2607a', R:'#ff9cab', w:'#ffffff', o:'#3a2456'}, x, 27 - h);
      const fada = (c, cab, pele) => { const corpo = q => q.el(9, 5, 2.8, 2.6, 'f').r(6, 2, 7, 2, 'h').r(6, 3, 1, 3, 'h').r(12, 3, 1, 3, 'h').r(9, 1, 2, 1, 'h').p(8, 5, 'k').p(10, 5, 'k').r(8, 8, 3, 2, 'c').r(7, 10, 5, 2, 'c').r(6, 12, 2, 1, 'c').r(9, 12, 1, 1, 'c').r(11, 12, 2, 1, 'c').p(8, 8, 'l').p(7, 10, 'l').r(8, 13, 1, 2, 'f').r(10, 13, 1, 2, 'f').r(6, 9, 2, 1, 'f').r(11, 9, 2, 1, 'f');
        const A = corpo(quadro(19, 17).el(3.4, 5, 3, 3.6, 'a').el(15, 5, 3, 3.6, 'a').el(4.4, 11, 2.2, 2, 'a').el(14, 11, 2.2, 2, 'a').vol('a', 'b', 'a')), B = corpo(quadro(19, 17).el(5, 5, 1.6, 4, 'a').el(13.4, 5, 1.6, 4, 'a').el(5.4, 11, 1.4, 2, 'a').el(13, 11, 1.4, 2, 'a').vol('a', 'b', 'a')); const cor = {f:pele, h:cab, k:'#2a1a3a', c:c[0], l:c[1], a:'#c9f0ff', b:'#ffffff', o:'#3a2456'}; return {A:bitmap(A.borda('o').rows, cor), B:bitmap(B.borda('o').rows, cor)}; };
      const fs = [fada(['#ff9ccc','#ffd6ea'], '#f2c95c', '#f0c0a0'), fada(['#8fe3d0','#d0fff2'], '#5a3020', '#a86a48'), fada(['#ffd36e','#fff0b8'], '#d8542e', '#f5cfb0')];
      const sp = fs.map((f, i) => `<g id="cs-f${i}" class="spr" data-f="A" opacity="0" style="transform:translate(${[4,31,57][i]}px,0)"><g class="cA">${f.A}</g><g class="cB">${f.B}</g></g>`).join('');
      const fios = `<g id="cs-fios" opacity="0">${[0,1,2,3,4,5].map(k => ret(33 - k, 11 - k, 1, 1, '#ffffff') + ret(46 + k, 11 - k, 1, 1, '#ffffff')).join('')}${[0,1,2].map(k => ret(40, 9 + k, 1, 1, '#ffffff')).join('')}</g>`;
      const po = Array.from({length:44}, (_, i) => `<g class="cs-po" opacity="0">${i % 4 ? ret(0, 0, 1, 1, ['#fff0b8','#ffd6ea','#d0fff2'][i % 3]) : bitmap(['.x.','xxx','.x.'], {x:'#ffffff'})}</g>`).join('');
      const vag = [[3,6],[25,2],[52,5],[76,9],[-10,10],[88,4],[33,20],[60,18]].map(([x, y], i) => `<g class="cs-vaga" style="--i:${i}">${ret(x - 1, y - 1, 3, 3, '#ffe9a8', .25)}${ret(x, y, 1, 1, '#fff6cf')}</g>`).join('');
      return fundo + chao + flores + cog(24, 6, 4) + cog(52, 8, 5) + cog(1, 5, 3) + cog(76, 6, 4) + vag + `<g id="cs-carga">${fios}${cartinha(37, 12, true)}</g>` + sp + po;
    },
    async abrir({ok, T, brilho, todos, ciclo}){
      const f = [0,1,2].map(i => $('cs-f' + i)), ini = [[6,3],[33,9],[60,2]], alvo = [[19,-9],[31,-12],[43,-9]], r = dado(14);
      f.forEach(x => ciclo(x, ['A','B'], 80));
      /* cada campânula balança e solta uma fada */
      for (let i = 0; i < 3; i++) { anim($('cs-c' + i), [{transform:'translateX(0)'},{transform:'translateX(-1px)'},{transform:'translateX(1px)'},{transform:'translateX(0)'}], {duration:350, easing:'steps(3)'}); await wait(260); brilho(ini[i][0] + 9, ini[i][1] + 8, ['#fff0b8','#ffffff','#ffd6ea']);
        anim(f[i], [{opacity:1, transform:T(...ini[i])},{opacity:1, transform:T(ini[i][0] + (i === 1 ? -9 : i ? -6 : 6), ini[i][1] - 9), offset:.5},{opacity:1, transform:T(ini[i][0] + (i ? 3 : -3), ini[i][1] - 5)}], {duration:900, easing:'steps(14)'}); }
      await wait(650);
      /* as três voam em roda, soltando pó brilhante */
      todos('.cs-po').forEach((p, i) => { const a = i/44*12.6, x = 40 + Math.cos(a)*26, y = 4 + Math.sin(a)*7; anim(p, [{opacity:1, transform:T(x, y)},{opacity:1, transform:T(x + r()*4 - 2, y + 7), offset:.6},{opacity:0, transform:T(x + r()*6 - 3, y + 14)}], {duration:1100, delay:i*30, easing:'steps(12)'}); });
      f.forEach((x, i) => { const k = []; for (let j = 0; j <= 16; j++) { const t = j/16, a = Math.PI + i*2.094 + t*6.2832; k.push({opacity:1, transform:T(31 + Math.cos(a)*25*(1 - t*.0), -5 + Math.sin(a)*7)}); } k[0] = {opacity:1, transform:T(ini[i][0] + (i ? 3 : -3), ini[i][1] - 5)}; k[16] = {opacity:1, transform:T(...alvo[i])}; anim(x, k, {duration:1500, easing:'linear'}); });
      await wait(1500);
      /* e descem juntas, trazendo a carta presa por fios de luz */
      const e = $('cs-env'); e.setAttribute('visibility', 'visible'); anim($('cs-fios'), [{opacity:.9},{opacity:.9}], {duration:1});
      anim($('cs-carga'), [{transform:'translateY(-10px)', opacity:0},{transform:'translateY(-8px)', opacity:1, offset:.2},{transform:'translateY(3px)', opacity:1}], {duration:1000, easing:'steps(12)'});
      f.forEach((x, i) => anim(x, [{opacity:1, transform:T(alvo[i][0], alvo[i][1])},{opacity:1, transform:T(alvo[i][0], alvo[i][1] + 5)}], {duration:1000, easing:'steps(10)'}));
      await wait(1050); brilho(40, 16, ['#ffffff','#ffd6ea','#d0fff2','#fff0b8']); await wait(300);
    }
  },

  gnomos:{
    rotulo:'Bater na porta do cogumelo', dica:'Toque na casinha de cogumelo.',
    desenhar(){
      const fundo = repete(16, (x, i) => ret(x + 5 + i % 3, -6, 4 + i % 2, 34, i % 2 ? '#466f42' : '#426a3f')) + repete(21, (x, i) => bitmap(quadro(27, 12).el(13, 5, 12, 5, 'v').rows, {v:'#588552'}, x, -7 + i % 3));
      const chao = chaoLargo(27, 7, '#6f9a45') + chaoLargo(27, 1, '#a8cf6a') + chaoLargo(31, 3, '#547a34') + tufos(27, ['#a8cf6a','#86b254','#5f8a3c'], 61, 3);
      const c = quadro(42, 33); c.r(11, 16, 19, 15, 'p').r(10, 22, 21, 9, 'p').vol('p', 'P', 'q'); for (let y = 1; y < 18; y++) { const l = Math.round(19*Math.sqrt(1 - ((17 - y)/16.5)**2)); c.r(20 - l, y, l*2 + 1, 1, 'r'); } c.vol('r', 'R', 's').r(3, 17, 35, 1, 's').r(6, 18, 29, 1, 'q'); for (const [x, y, a, b] of [[9,9,2.6,2],[20,5,3,2],[31,10,2.6,2],[15,13,1.8,1.4],[26,14,1.8,1.2],[4.6,14,1.4,1.4],[36,14.6,1.4,1.2]]) c.el(x, y, a, b, 'w'); c.r(29, 0, 4, 6, 't').r(28, 0, 6, 1, 'T').el(26.5, 22, 2.6, 2.6, 'j').r(26, 19, 1, 6, 'm').r(24, 22, 6, 1, 'm').borda('o');
      const cp = {p:'#f3e2bf', P:'#fff5dc', q:'#cbb388', r:'#c8322b', R:'#ee6a58', s:'#8f1f1c', w:'#fff8ea', t:'#8a6a50', T:'#b08e70', j:'#ffd36e', m:'#7a4a28', o:'#2f1a14'};
      const porta = quadro(11, 14).r(1, 3, 9, 10, 'd').r(2, 2, 7, 1, 'd').r(3, 1, 5, 1, 'd').vol('d', 'D', 'e').r(4, 3, 1, 10, 'e').r(7, 3, 1, 10, 'e').p(8, 8, 'y').borda('o').rows;
      /* gnomo de gorro pontudo e barba comprida */
      const gn = (f, chap, roupa) => { const q = quadro(20, 26); const p = f === 'B' ? 1 : 0; q.r(6 + p, 21, 3, 3, 'n').r(11 - p, 21, 3, 3, 'n').r(5 + p, 23, 4, 1, 'k').r(11 - p, 23, 4, 1, 'k'); q.r(5, 14, 10, 8, 'a').vol('a', 'A', 'e').r(5, 19, 10, 1, 'k').p(10, 19, 'y'); for (let i = 0; i < 9; i++) q.r(10 - Math.round(i*.5) - (i < 3 ? 1 : 0), 1 + i, 1 + i, 1, 'c'); q.vol('c', 'C', 'v').r(5, 9, 10, 2, 'C').r(6, 11, 8, 3, 'f').p(8, 11, 'k').p(12, 11, 'k').r(10, 12, 2, 2, 'N').r(5, 13, 10, 3, 'b').r(6, 16, 8, 2, 'b').r(8, 18, 4, 1, 'b').r(9, 13, 3, 1, 'B').vol('b', 'B', 'b').p(10, 14, 'N').lin(14, 15, 17, 17, 'a', 2).r(17, 17, 2, 2, 'f'); return bitmap(q.borda('o').rows, {c:chap[0], C:chap[1], v:chap[2], a:roupa[0], A:roupa[1], e:roupa[2], f:'#f0bd96', N:'#e08a70', b:'#f3efe6', B:'#ffffff', n:'#5a4632', k:'#2a1a14', y:'#f2c95c', o:'#22140f'}); };
      const g1 = f => gn(f, ['#c8322b','#ee6a58','#8f1f1c'], ['#3f6fa8','#6f9ed0','#2b4f7c']), g2 = gn('A', ['#3f6fa8','#6f9ed0','#2b4f7c'], ['#5f8a3c','#8fb85e','#426628']);
      const carr = quadro(17, 11).r(3, 2, 11, 4, 'm').r(4, 6, 9, 1, 'm').vol('m', 'M', 's').lin(0, 3, 3, 4, 's').el(12, 8, 2, 1.8, 'k').p(12, 8, 'M').r(4, 7, 1, 3, 's').borda('o');
      const cg = (x, h, w, k) => bitmap(quadro(w*2 + 5, h + 4).el(w + 2, 4, w, 3, 'r').r(0, 5, 40, 2, '.').r(w + 1, 5, 3, h - 2, 'p').vol('r', 'R', 'r').r(w, 2, 2, 1, 'w').r(w + 4, 3, 1, 1, 'w').borda('o').rows, {p:'#f3e2bf', r:k ? '#d9943a' : '#c8322b', R:k ? '#f7c46e' : '#ee6a58', w:'#fff8ea', o:'#2f1a14'}, x, 27 - h);
      const lant = ret(75, 11, 1, 16, '#5a4632') + ret(71, 11, 5, 1, '#5a4632') + ret(70, 13, 3, 4, '#ffd36e') + ret(70, 12, 3, 1, '#2a1a14') + ret(70, 17, 3, 1, '#2a1a14') + ret(68, 11, 7, 8, '#ffd36e', .22);
      const fum = [0].map(i => `<g class="cs-vapor" style="--i:${i}">${ret(33 + i, -6 - i*2, 3, 2, '#eef3e4')}</g>`).join('');
      const zz = bitmap(['zzzz...','..z....','.z..zzz','zzzz.z.','....zzz'], {z:'#fff8ea'}, 55, 4);
      const pass = [0,1,2,3,4].map(i => ret(27 + i*7, 29 + i % 2, 4, 1, '#cfc09a') + ret(28 + i*7, 28 + i % 2, 3, 1, '#e6d9b4')).join('');
      return fundo + fum + chao + bitmap(c.rows, cp, 2, -4) + ret(15, 16, 9, 12, '#3a1f12') + ret(16, 15, 7, 1, '#3a1f12') + ret(16, 17, 7, 10, '#ffb84a', .55) + pass + cg(52, 7, 5, true) + cg(-8, 6, 4) + cg(84, 8, 5) + lant
        + grupo('cs-g2', 58, 1, g2, '') + `<g class="cs-vapor" style="--i:1">${zz}</g>`
        + `<g id="cs-g1" class="spr" data-f="A" opacity="0" style="transform:translate(12px,4px)"><g class="cA">${g1('A')}</g><g class="cB">${g1('B')}</g><g id="cs-carr">${bitmap(carr.rows, {m:'#a8703c', M:'#d29a5e', s:'#7a4a28', k:'#3a2a20', o:'#22140f'}, 16, 14)}</g></g>` + cartinha(0, 0, true) + bitmap(carr.rows.map((l, y) => y < 3 ? '.'.repeat(17) : '.'.repeat(17)), {}, 0, 0)
        + `<g id="cs-porta" style="transform:translate(14px,14px)">${bitmap(porta, {d:'#8a5630', D:'#b87a48', e:'#5e3820', y:'#f2c95c', o:'#22140f'})}</g>`;
    },
    async abrir({ok, T, brilho, ciclo}){
      const p = $('cs-porta'), g = $('cs-g1'), e = $('cs-env'), s = $('cs-g2');
      /* toc, toc: a porta treme e se abre */
      for (let i = 0; i < 2; i++) { await ok(anim(p, [{transform:T(14,14)},{transform:T(13,14)},{transform:T(14,14)}], {duration:150, easing:'steps(2)'})); await wait(130); }
      await ok(anim(p, [{transform:'translate(14px,14px) scale(1,1)'},{transform:'translate(14px,14px) scale(.25,1)'}], {duration:450, easing:'steps(5)'}));
      /* o gnomo sai com a carta no carrinho de mão */
      e.setAttribute('visibility', 'visible'); const c = ciclo(g, ['A','B'], 150);
      const carga = k => k.map(q => ({...q, transform:q.transform + ' translate(21px,11px)'}));
      const k = [{opacity:0, transform:T(4,4)},{opacity:1, transform:T(8,4), offset:.2},{opacity:1, transform:T(26,4)}];
      anim(e, carga(k), {duration:1900, easing:'steps(26)'}); await ok(anim(g, k, {duration:1900, easing:'steps(26)'}));
      clearInterval(c); g.dataset.f = 'A'; await wait(200);
      /* o outro acorda com um pulo */
      await ok(anim(s, [{transform:T(58,1)},{transform:T(58,-5)},{transform:T(58,1)}], {duration:420, easing:'steps(7)'})); await wait(120);
      /* o carrinho tomba para a frente e a carta salta */
      anim(g, [{transform:T(26,4)},{transform:T(27,3)},{transform:T(26,4)}], {duration:300, easing:'steps(2)'});
      await ok(anim(e, [{transform:T(47,15)},{transform:T(49,1), offset:.6},{transform:T(50,4)}], {duration:650, easing:'steps(10)'}));
      brilho(53, 6, ['#ee6a58','#ffd36e','#fff8ea','#8fb85e']); await wait(400);
    }
  },

  foguete:{
    rotulo:'Chamar o foguete dos correios', dica:'Toque na lua para o foguete pousar.', ceu:true,
    desenhar(){
      const r = dado(29); let est = ''; for (let i = 0; i < 60; i++) est += ret(Math.floor(-150 + r()*380), Math.floor(-8 + r()*28), 1, 1, ['#ffffff','#9fb0e8','#f2c95c'][i % 3], .35 + r()*.6);
      const pl = quadro(35, 25); pl.el(17, 12, 8.4, 8.4, 'p').vol('p', 'P', 's'); for (const [y, a, b] of [[8,11,20],[13,10,24],[17,13,22]]) for (let x = a; x < b; x++) if (pl.rows[y][x] === 'p') pl.p(x, y, 'q'); for (let i = 0; i < 200; i++) { const a = i/200*6.2832, x = 17 + Math.cos(a)*16, y = 12 + Math.sin(a)*3.6 - Math.cos(a)*3; if (!(Math.sin(a) < 0 && Math.hypot(x - 17, y - 12) < 9)) pl.p(x, y, 'a').p(x, y + 1, 'b'); }
      const lua2 = bitmap(quadro(11, 11).el(5, 5, 4, 4, 'l').vol('l', 'L', 's').p(4, 4, 's').p(7, 6, 's').rows, {l:'#7fe0d0', L:'#c4fff2', s:'#4fa89c'}, 66, 0);
      const solo = chaoLargo(26, 8, '#8f93b8') + chaoLargo(26, 1, '#c9cce6') + chaoLargo(31, 3, '#6a6e94') + repete(31, (x, i) => bitmap(quadro(15, 5).el(7, 2, 6, 1.4, 'c').r(2, 1, 10, 1, 'd').rows, {c:'#74789e', d:'#5c6088'}, x + i % 3*4, 28 + i % 2)) + repete(47, (x, i) => bitmap(quadro(29, 7).el(14, 6, 13, 4 + i % 2, 'c').vol('c', 'C', 'c').rows, {c:'#8f93b8', C:'#c9cce6'}, x, 20));
      const fg = quadro(28, 31); for (let y = 1; y < 25; y++) { const w = y < 9 ? Math.round(Math.sqrt(y)*2.3) : y < 19 ? 7 : 7 - Math.round((y - 19)*.4); fg.r(13 - w, y, w*2 + 1, 1, y < 7 ? 'r' : 'w'); } fg.vol('w', 'W', 's').vol('r', 'R', 'q').r(7, 7, 13, 1, 'q').r(7, 19, 13, 1, 'r').el(13, 12, 3, 3, 'a').el(13, 12, 2, 2, 'j').p(12, 11, 'W').lin(6, 18, 2, 26, 'r', 4).lin(18, 18, 21, 26, 'r', 4).r(12, 20, 3, 6, 'q').r(10, 25, 7, 2, 'a').borda('o');
      const fogo = {A:quadro(9, 9).lin(4, 0, 4, 7, 'y', 1).r(2, 0, 5, 3, 'y').r(3, 3, 3, 3, 'f').r(1, 0, 1, 3, 'f').r(7, 0, 1, 3, 'f').rows, B:quadro(9, 9).r(2, 0, 5, 2, 'y').r(3, 2, 3, 2, 'f').r(4, 4, 1, 2, 'f').rows};
      /* carteiro de outro planeta: três olhos e quepe */
      const et = f => quadro(18, 20).el(8, 9, 5, 4.4, 'v').r(5, 12, 7, 5, 'u').vol('u', 'U', 'x').vol('v', 'V', 'x').r(3, 3, 11, 2, 'c').r(5, 2, 7, 1, 'c').r(3, 5, 12, 1, 'C').p(8, 3, 'y').r(5, 8, 2, 2, 'w').r(8, 7, 2, 2, 'w').r(11, 8, 2, 2, 'w').p(6, 9, 'k').p(9, 8, 'k').p(12, 9, 'k').r(7, 11, 4, 1, 'k').r(5 + f, 17, 2, 2, 'v').r(10 - f, 17, 2, 2, 'v').lin(11, 13, 15, 12, 'v', 1).r(15, 11, 2, 2, 'v').lin(5, 13, 3, 15, 'v', 1).borda('o').rows;
      const ec = {v:'#8fd66a', V:'#c4f29a', x:'#5a9a42', u:'#e8574a', U:'#ff9c86', c:'#2f3f7a', C:'#1c2650', y:'#f2c95c', w:'#ffffff', k:'#141833', o:'#0c0f24'};
      const poe = Array.from({length:18}, (_, i) => `<g class="cs-po" opacity="0">${ret(0, 0, i % 2 ? 3 : 2, i % 2 ? 2 : 1, i % 3 ? '#c9cce6' : '#ffffff')}</g>`).join('');
      return est + bitmap(pl.rows, {p:'#e8a05a', P:'#ffcf94', s:'#b06a34', q:'#d0823e', a:'#f3dfae', b:'#b89a6a'}, 0, -6) + lua2 + solo
        + `<g id="cs-fog">${sprite('cs-chama', 9, 28, fogo, {y:'#fff0a8', f:'#ff8a3c'})}${bitmap(fg.rows, {w:'#eef0fa', W:'#ffffff', s:'#b0b5d6', r:'#e8574a', R:'#ff9c86', q:'#a83228', a:'#5a6096', j:'#7fe0d0', o:'#0c0f24'})}</g>`.replace('id="cs-fog"', 'id="cs-fog" visibility="hidden" style="transform:translate(26px,-60px)"')
        + poe + `<g id="cs-et" class="spr" data-f="A" opacity="0" style="transform:translate(34px,9px)"><g class="cA">${bitmap(et(0), ec)}</g><g class="cB">${bitmap(et(1), ec)}</g></g>` + cartinha(0, 0, true);
    },
    async abrir({ok, T, brilho, todos, ciclo, topo}){
      const f = $('cs-fog'), c = $('cs-chama'), g = $('cs-et'), e = $('cs-env'), r = dado(17);
      ciclo(c, ['A','B'], 80);
      /* desce devagar, levantando poeira da lua */
      todos('.cs-po').forEach((p, i) => { const d = i % 2 ? 1 : -1; anim(p, [{opacity:.95, transform:T(39, 26)},{opacity:.8, transform:T(39 + d*(10 + r()*12), 22 - r()*5), offset:.5},{opacity:0, transform:T(39 + d*(20 + r()*22), 25)}], {duration:900 + r()*400, delay:1300 + i*50, easing:'steps(11)'}); });
      f.setAttribute('visibility', 'visible'); await ok(anim(f, [{transform:T(26,-topo - 40)},{transform:T(26,-14), offset:.6},{transform:T(26,-2)}], {duration:2200, easing:'cubic-bezier(.1,.6,.4,1)'}));
      c.setAttribute('visibility', 'hidden'); await ok(anim(f, [{transform:T(26,-2)},{transform:T(26,-1)},{transform:T(26,-2)}], {duration:200, easing:'steps(2)'})); await wait(250);
      /* o carteiro de outro planeta desce e caminha até a frente */
      e.setAttribute('visibility', 'visible'); const p = ciclo(g, ['A','B'], 150), k = [{opacity:0, transform:T(32,8)},{opacity:1, transform:T(34,9), offset:.15},{opacity:1, transform:T(52,9)}];
      anim(e, k.map(q => ({...q, transform:q.transform + ' translate(15px,6px)'})), {duration:1400, easing:'steps(20)'}); await ok(anim(g, k, {duration:1400, easing:'steps(20)'})); clearInterval(p); g.dataset.f = 'A'; await wait(150);
      /* com pouca gravidade, a carta sai flutuando */
      await ok(anim(g, [{transform:T(52,9)},{transform:T(52,5)},{transform:T(52,9)}], {duration:600, easing:'steps(8)'}));
      brilho(70, 16, ['#7fe0d0','#f2c95c','#ffffff']);
      await ok(anim(e, [{transform:T(67,15)},{transform:T(63,4), offset:.5},{transform:T(58,-3)}], {duration:900, easing:'steps(14)'})); await wait(200);
    }
  }
});

