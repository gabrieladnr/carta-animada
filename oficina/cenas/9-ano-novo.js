/* ---- Ano-novo: noite de festa na laje, com fogos ---- */
/* fogo de artifício: cada um é um punhado de pixels que nasce no mesmo ponto e se abre em anéis.
   "id" junta os pixels de um mesmo fogo; a posição final fica em data-x e data-y. */
const FOGOS = [
  {x:14, y:2, r:9, n:20, c:['#ffe08a','#f2c14e','#fff6d8']},
  {x:65, y:-1, r:10, n:22, c:['#ffffff','#cfd6ea','#9fb0e8']},
  {x:28, y:-7, r:7, n:16, c:['#ff9ab0','#e86a8a','#ffe3ea']},
  {x:55, y:9, r:7, n:16, c:['#8fe3d0','#4fb8a8','#e6fff8']},
  {x:-6, y:-5, r:9, n:20, c:['#cfd6ea','#ffffff','#9fb0e8']},
  {x:87, y:3, r:9, n:20, c:['#ffe08a','#f2c14e','#ff9a5a']},
  {x:40, y:-3, r:16, n:34, c:['#ffe08a','#f2c14e','#fff6d8']}
];
const fogo = (f, k) => { let o = ''; [1, .62, .3].forEach((q, a) => { const n = Math.max(5, Math.round(f.n*q)); for (let i = 0; i < n; i++) { const g = i/n*Math.PI*2 + a*.4; o += `<g class="cs-fg f${k}" data-x="${Math.round(Math.cos(g)*f.r*q)}" data-y="${Math.round(Math.sin(g)*f.r*q)}" opacity="0" style="transform:translate(${f.x}px,${f.y}px)">${ret(0, 0, 1, 1, f.c[(i + a) % f.c.length])}</g>`; } }); return o; };

Object.assign(CENAS, {
  anonovo:{
    rotulo:'Estourar a garrafa da virada', dica:'Toque na garrafa: está quase na hora!', ceu:true, folga:46,
    desenhar(){
      const r = dado(31); let est = '', luz = '';
      /* estrelas; nenhuma nasce atrás do título e da dica */
      for (let i = 0; i < 110; i++) { const x = Math.floor(-160 + r()*400), y = Math.floor(-22 + r()*34); if (y < 1 && x > -6 && x < 86) continue; est += ret(x, y, 1, 1, ['#ffffff','#a9b8ee','#ffe9b0'][i % 3], (.25 + r()*.5).toFixed(2)); }
      /* cidade ao fundo, em duas camadas: prédios lisos longe e prédios com janelas acesas perto */
      const longe = repete(9, (x, i) => { const h = 7 + (i*5 + 3) % 9; return ret(x, 25 - h, 8, h, '#1f2852') + (i % 4 === 1 ? ret(x + 3, 22 - h, 1, 3, '#1f2852') + ret(x + 3, 21 - h, 1, 1, '#ff6a6a') : ''); });
      const perto = repete(16, (x, i) => { const h = 9 + (i*7 + 2) % 8, l = 10 + i % 3*2; let j = ''; for (let a = 2; a < h - 1; a += 3) for (let b = 1; b < l - 1; b += 3) if (r() < .55) j += ret(x + b, 25 - h + a, 1, 1, r() < .7 ? '#ffd978' : '#a9c4f2'); return ret(x, 25 - h, l, h, '#2a3368') + ret(x, 25 - h, l, 1, '#46529a') + ret(x + l - 1, 25 - h, 1, h, '#222a58') + j; });
      /* laje vizinha com caixa-d'água e antena */
      const caixa = quadro(17, 13).r(3, 3, 11, 7, 'a').r(2, 1, 13, 2, 'a').vol('a', 'A', 's').r(3, 10, 2, 2, 'p').r(12, 10, 2, 2, 'p').borda('o');
      const antena = ret(74, 7, 1, 15, '#8a94bc') + ret(70, 8, 9, 1, '#8a94bc') + ret(71, 11, 7, 1, '#8a94bc') + ret(70, 7, 1, 3, '#8a94bc') + ret(78, 7, 1, 3, '#8a94bc');
      /* mureta de tijolinho e piso da nossa laje */
      const mureta = chaoLargo(22, 5, '#8a4a3c') + chaoLargo(21, 1, '#e8d3b8') + chaoLargo(22, 1, '#6e372d') + repete(6, (x, i) => ret(x, 23, 1, 2, '#6e372d') + ret(x + 3, 25, 1, 2, '#6e372d')) + chaoLargo(24.7, .3, '#6e372d');
      const piso = chaoLargo(27, 8, '#5a5f8c') + chaoLargo(27, 1, '#7d83b4') + repete(12, x => ret(x, 28, 1, 7, '#4c507a')) + chaoLargo(31, 1, '#4c507a');
      /* varal de luzes: arcos entre postes */
      const arco = 40; const poste = repete(arco, x => ret(x, 5, 1, 22, '#3a2a2c') + ret(x, 5, 1, 1, '#c9a27a'));
      luz = repete(arco, (x, i) => { let o = ''; for (let k = 0; k <= arco; k++) { const y = 6 + Math.round(Math.sin(k/arco*Math.PI)*5); o += ret(x + k, y, 1, 1, '#4a3a4a'); if (k % 5 === 2) o += `<g class="cs-lamp l${(k + i) % 2}">${ret(x + k - 1, y + 1, 3, 3, '#ffcf5a', .28)}${ret(x + k, y + 1, 1, 2, ['#ffe9a0','#ffb8c4','#bfe8ff'][(k + i) % 3])}</g>`; } return o; });
      /* mesinha com toalha, balde de gelo, taças e uvas */
      const toalha = quadro(43, 14).r(3, 1, 37, 3, 'w').r(5, 4, 33, 7, 'w').vol('w', 'W', 's'); for (let k = 0; k < 6; k++) toalha.r(8 + k*5, 5, 1, 5 + k % 2, 's'); toalha.r(5, 9, 33, 1, 'd').borda('o');
      const mesa = bitmap(toalha.rows, {w:'#eef1fb', W:'#ffffff', s:'#c3cbe4', d:'#f2c14e', o:'#1a1f40'}, 18, 20);
      const taca = (x, y) => bitmap(['.v...v.','.vlllv.','.vlylv.','.vlllv.','..vlv..','...v...','...v...','...v...','..vvv..'], {v:'#dfe6fa', l:'#ffe08a', y:'#ffffff'}, x, y);
      const uvas = bitmap(quadro(12, 8).el(3, 4, 1.4, 1.4, 'u').el(6, 3, 1.4, 1.4, 'U').el(9, 4, 1.4, 1.4, 'u').el(5, 6, 1.4, 1.2, 'U').el(8, 6, 1.4, 1.2, 'u').p(3, 3, 'l').p(6, 2, 'l').p(9, 3, 'l').r(6, 0, 1, 2, 'v').rows, {u:'#7a4a9a', U:'#9a66bc', l:'#e0c4f2', v:'#6fae5a'}, 47, 14);
      const balde = quadro(19, 13).r(4, 4, 11, 7, 'b').r(3, 3, 13, 1, 'b').r(5, 11, 9, 1, 'b').vol('b', 'B', 's').r(5, 6, 9, 1, 's').r(4, 1, 3, 2, 'g').r(12, 1, 3, 2, 'g').r(8, 2, 3, 1, 'g').borda('o');
      const garrafa = quadro(13, 26).r(4, 11, 5, 13, 'v').r(5, 8, 3, 3, 'v').r(5, 3, 3, 6, 'd').vol('v', 'V', 's').vol('d', 'D', 'e').r(4, 14, 5, 4, 'r').r(5, 15, 3, 1, 'd').borda('o');
      const conf = Array.from({length:44}, (_, i) => `<g class="cs-cf" opacity="0">${ret(0, 0, 1, i % 3 ? 1 : 2, ['#ffe08a','#ffffff','#e86a8a','#8fe3d0','#f2c14e'][i % 5])}</g>`).join('');
      const espuma = Array.from({length:22}, (_, i) => `<g class="cs-es" opacity="0">${ret(0, 0, i % 4 ? 1 : 2, i % 4 ? 1 : 2, i % 3 ? '#fff6d8' : '#ffe9a0')}</g>`).join('');
      return est + `<g id="cs-ceu2" opacity="0">${ret(-400, -200, 880, 225, '#f2c14e')}</g>` + FOGOS.map(fogo).join('') + longe + perto + bitmap(caixa.rows, {a:'#3f7fc4', A:'#8fc0ee', s:'#2a5a94', p:'#5a4a5a', o:'#141a34'}, -4, 9) + antena + mureta
        + poste + luz + piso + mesa
        + `<g id="cs-gar" style="transform:translate(34px,-3px)">${bitmap(garrafa.rows, {v:'#2f7a4a', V:'#6fc088', s:'#1f5534', d:'#f2c14e', D:'#fff0b0', e:'#b98a20', r:'#fff6e0', o:'#10241a'})}<g id="cs-rol">${bitmap(['.rr.','rRRr','.rr.','.rr.'], {r:'#b9824e', R:'#e8bd8a'}, 4.5, -1)}</g></g>` + bitmap(balde.rows, {b:'#aab4d4', B:'#eef2ff', s:'#7a86ae', g:'#dff2ff', o:'#1a1f40'}, 31, 9)
        + taca(21, 13) + taca(27, 13) + uvas + espuma + conf + cartinha(35, -6, true);
    },
    async abrir({ok, T, brilho, todos, ciclo, topo}){
      const g = $('cs-gar'), rol = $('cs-rol'), e = $('cs-env'), ceu = $('cs-ceu2'), r = dado(9);
      const l0 = todos('.l0'), l1 = todos('.l1'); let vez = 0;
      const pisca = setInterval(() => { vez ^= 1; l0.forEach(x => x.style.opacity = vez ? .45 : 1); l1.forEach(x => x.style.opacity = vez ? 1 : .45); }, 420);
      /* a garrafa treme cada vez mais forte... */
      for (const d of [.5, .5, 1, 1]) await ok(anim(g, [{transform:T(34, -3)},{transform:T(34 - d, -3)},{transform:T(34 + d, -3)},{transform:T(34, -3)}], {duration:170, easing:'steps(4)'}));
      /* ...e a rolha voa para fora da tela, com a espuma atrás */
      brilho(40, -2, ['#ffffff','#ffe08a','#fff6d8']);
      anim(rol, [{transform:'translate(0,0)'},{transform:`translate(3px,${-topo - 12}px)`}], {duration:520, easing:'cubic-bezier(.2,.6,.5,1)'});
      anim(g, [{transform:T(34, -3)},{transform:T(34, -1)},{transform:T(34, -3)}], {duration:260, easing:'steps(3)'});
      todos('.cs-es').forEach((p, i) => { const a = -Math.PI/2 + (r() - .5)*1.5, v = 5 + r()*8; anim(p, [{opacity:1, transform:T(40, 0)},{opacity:1, transform:T(Math.round(40 + Math.cos(a)*v), Math.round(Math.sin(a)*v)), offset:.45},{opacity:0, transform:T(Math.round(40 + Math.cos(a)*v*1.5), Math.round(9 + r()*8))}], {duration:900, delay:i*22, easing:'steps(9)'}); });
      await wait(560);
      /* os fogos: abrem depressa, param um instante e caem apagando. O clarão é bem fraco e só acontece em três deles, para não piscar */
      const estoura = (k, dur = 1500, queda = 3) => { const f = FOGOS[k]; if (k % 3 === 0) anim(ceu, [{opacity:.09},{opacity:0}], {duration:420, easing:'steps(4)'});
        todos('.f' + k).forEach(p => { const x = f.x + +p.dataset.x, y = f.y + +p.dataset.y; anim(p, [{opacity:1, transform:T(f.x, f.y)},{opacity:1, transform:T(x, y), offset:.3},{opacity:1, transform:T(x, y + 1), offset:.55},{opacity:0, transform:T(x, y + queda)}], {duration:dur, easing:'steps(14)'}); }); };
      for (const [k, t] of [[0, 520],[1, 480],[2, 340],[4, 300],[3, 460],[5, 520]]) { estoura(k); await wait(t); }
      /* o maior de todos: a carta aparece no meio dele e desce balançando entre os confetes */
      estoura(6, 2600, 9); await wait(380);
      e.setAttribute('visibility', 'visible'); await ok(anim(e, [{opacity:0},{opacity:1}], {duration:240, easing:'steps(3)'})); brilho(40, -3, ['#ffe08a','#ffffff','#e86a8a']);
      todos('.cs-cf').forEach((p, i) => { const x = Math.round(-4 + r()*88), y = Math.round(-14 - r()*8), b = r() < .5 ? 2 : -2; anim(p, [{opacity:1, transform:T(x, y)},{opacity:1, transform:T(x + b, y + 12)},{opacity:1, transform:T(x - b, y + 24)},{opacity:0, transform:T(x + b, 26 + i % 5)}], {duration:1900 + r()*900, delay:i*24, easing:'steps(18)'}); });
      await ok(anim(e, [{transform:'translate(0,0)'},{transform:'translate(-6px,3px)', offset:.3},{transform:'translate(5px,6px)', offset:.65},{transform:'translate(0,9px)'}], {duration:1700, easing:'steps(22)'}));
      clearInterval(pisca); l0.concat(l1).forEach(x => x.style.opacity = 1); await wait(180);
    }
  }
});
