/* ---- ZODÍACO: uma cena para cada signo ---- */
const vira = l => l.map(x => [...x].reverse().join(''));
/* Constelações, simplificadas a partir do desenho real: pontos e quais se ligam a quais */
const CONSTEL = {
  aries:[[[0,8],[9,3],[15,4],[17,7]],[[0,1],[1,2],[2,3]]],
  touro:[[[1,0],[9,6],[12,9],[8,8],[0,5],[15,14]],[[0,1],[1,2],[4,3],[3,2],[2,5]]],
  gemeos:[[[2,1],[4,5],[6,11],[2,10],[9,0],[11,4],[14,9],[10,10]],[[0,1],[1,2],[1,3],[4,5],[5,6],[5,7],[1,5]]],
  cancer:[[[9,0],[8,5],[7,8],[1,12],[13,13]],[[0,1],[1,2],[2,3],[2,4]]],
  leao:[[[5,0],[2,2],[2,5],[5,7],[4,11],[14,10],[18,12],[14,6]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,3],[5,7]]],
  virgem:[[[0,1],[4,4],[8,6],[13,4],[17,1],[10,11],[6,14],[15,10]],[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[3,7],[7,5]]],
  libra:[[[8,0],[2,5],[13,5],[0,12],[14,12]],[[0,1],[0,2],[1,2],[1,3],[2,4]]],
  escorpiao:[[[1,0],[0,3],[1,6],[6,5],[9,8],[10,12],[13,14],[17,13],[18,10]],[[0,3],[1,3],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8]]],
  sagitario:[[[4,5],[8,2],[12,5],[12,11],[5,11],[0,8],[16,4],[17,8]],[[0,1],[1,2],[2,3],[3,4],[4,0],[0,5],[5,4],[2,6],[6,7],[7,3]]],
  capricornio:[[[0,2],[4,4],[13,3],[18,2],[12,11],[8,12]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]],
  aquario:[[[0,4],[5,2],[9,4],[11,1],[13,4],[11,8],[15,11],[9,13],[18,13]],[[0,1],[1,2],[2,3],[3,4],[2,5],[5,7],[4,6],[6,8]]],
  peixes:[[[0,3],[3,1],[4,4],[8,8],[12,13],[14,8],[15,4],[17,1],[18,4]],[[0,1],[1,2],[2,0],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,6]]]
};
/* as estrelas ficam sempre à vista; as linhas (.cs-lin) só se acendem no fim da cena */
const constel = (k, x, y, cor = '#ffffff', fio = '#ffffff') => { const [p, l] = CONSTEL[k], q = quadro(22, 18); l.forEach(([a, b]) => q.lin(p[a][0] + 1, p[a][1] + 1, p[b][0] + 1, p[b][1] + 1, 'f'));
  return `<g class="cs-lin" opacity="0">${bitmap(q.rows, {f:fio}, x, y)}</g>` + p.map(([a, b], i) => i % 3 ? ret(x + a + 1, y + b + 1, 1, 1, cor) : ret(x + a, y + b + 1, 3, 1, cor) + ret(x + a + 1, y + b, 1, 3, cor)).join(''); };
const acende = todos => todos('.cs-lin').forEach(l => anim(l, [{opacity:0},{opacity:.7},{opacity:.3},{opacity:.65}], {duration:900, easing:'steps(5)'}));
const estrelado = (s, n, cores = ['#ffffff','#c9d0ff'], alt = 30) => { const r = dado(s); return Array.from({length:n}, () => ret(Math.floor(-150 + r()*380), Math.floor(-14 + r()*alt), 1, 1, cores[Math.floor(r()*cores.length)], (.25 + r()*.6).toFixed(2))).join(''); };
const serras = (passo, alt, y, c, l) => repete(passo, (x, i) => { const w = passo + 14, q = quadro(w, 26), h = alt + i*5 % 7; for (let k = 0; k < w; k++) { const a = Math.max(0, Math.round(h*(1 - Math.abs(k - w/2)/(w/2)))); q.r(k, 25 - a, 1, a + 1, 'm').p(k, 25 - a, 'l'); if (k > w/2) q.p(k, 25 - a, 'm'); } return bitmap(q.rows, {m:c, l}, x - 7, y - 25); });

Object.assign(CENAS, {
  /* ♈ o carneiro resolve tudo de cabeça */
  aries:{
    rotulo:'Atiçar o carneiro', dica:'Toque na pedra e saia da frente.', ceu:true,
    desenhar(){
      const cor = {w:'#fff0dc', W:'#ffffff', s:'#e0bfa2', f:'#8a4a30', F:'#b8704a', h:'#e8a83a', H:'#a86a1e', k:'#2a0e10', o:'#2a0e10'};
      const car = p => { const q = quadro(42, 30), b = p === 'C', hy = b ? 15 : 9, hx = b ? 30 : 29; const pe = p === 'B' ? [[9,-3],[14,3],[21,-3],[25,3]] : [[10,0],[14,1],[21,0],[25,1]]; pe.forEach(([x, d]) => q.lin(x, 19, x + d, 26, 'f', 2).r(x + d, 26, 2, 2, 'k'));
        for (const [x, y, r] of [[9,12,5],[14,10,5.4],[20,10,5.4],[24,13,4.6],[10,16,4.6],[16,16,5],[22,16,4.6]]) q.el(x, y, r, r*.86, 'w'); q.vol('w', 'W', 's').el(3.6, 13, 2, 1.8, 'w'); q.lin(25, 13, hx, hy, 'w', 5).el(hx + 2, hy + 1, 4, 3.8, 'f').r(hx + 4, hy + 1, 4, 3, 'f').vol('f', 'F', 'f').p(hx + 4, hy, 'k').p(hx + 7, hy + 2, 'k');
        q.el(hx - 1, hy - 1, 4.6, 4.4, 'h').el(hx - 1, hy - 1, 2.8, 2.6, 'H').el(hx - .6, hy - .6, 1.7, 1.5, 'h').p(hx - 1, hy - 1, 'H').r(hx + 2, hy + 2, 2, 1, 'h').p(hx + 3, hy + 1, 'h'); return bitmap(q.borda('o').rows, cor); };
      const pd = quadro(26, 25).el(12, 15, 11, 10, 'p').el(16, 11, 8, 8, 'p').vol('p', 'P', 's').lin(12, 6, 9, 13, 's').lin(9, 13, 13, 18, 's').lin(17, 12, 20, 17, 's').borda('o').rows, m = l => l.map((r, y) => { const c = 12 + [0,1,2,1,0,-1,0,2,1,-1,-2,0,1][y % 13]; return [r.slice(0, c).padEnd(26, '.'), '.'.repeat(c) + r.slice(c)]; });
      const pc = {p:'#a05a44', P:'#d98a62', s:'#6e3428', o:'#2a0e10'}, me = m(pd);
      const cacos = Array.from({length:18}, (_, i) => `<g class="cs-caco" opacity="0">${ret(0, 0, 1 + i % 3, 1 + i % 2, i % 2 ? '#d98a62' : '#6e3428')}</g>`).join('');
      const po = [0,1,2,3].map(() => `<g class="cs-pof" opacity="0">${ret(0, 0, 3, 2, '#d9a07a')}${ret(1, -1, 2, 1, '#f0c8a0')}</g>`).join('');
      return estrelado(3, 40, ['#ffe0a8','#ffffff'], 24) + constel('aries', 5, -9, '#fff0c8', '#ffb23f') + serras(37, 16, 27, '#5a1519', '#8f2f2a') + serras(23, 7, 27, '#4a1014', '#6e2220') + chaoLargo(27, 7, '#9a3a28') + chaoLargo(27, 1, '#e2704a') + chaoLargo(31, 3, '#6e2420') + repete(19, (x, i) => ret(x + i*7 % 13, 29 + i % 2, 4, 1, '#7a2a22'))
        + cartinha(55, 18, true) + `<g id="cs-pe">${bitmap(me.map(x => x[0]), pc, 46, 5)}</g><g id="cs-pd">${bitmap(me.map(x => x[1]), pc, 46, 5)}</g>` + `<g id="cs-car" class="spr" data-f="A" style="transform:translate(-4px,0)">${['A','B','C'].map(f => `<g class="c${f}">${car(f)}</g>`).join('')}</g>` + po + cacos;
    },
    async abrir({ok, T, brilho, todos, ciclo}){
      const c = $('cs-car'), e = $('cs-env'), r = dado(4);
      /* abaixa a cabeça, raspa o chão duas vezes… */
      c.dataset.f = 'C'; for (let i = 0; i < 2; i++) { todos('.cs-pof').slice(i*2, i*2 + 2).forEach((p, k) => anim(p, [{opacity:1, transform:T(6 + k*3, 25)},{opacity:0, transform:T(-4 - k*4, 20)}], {duration:450, easing:'steps(5)'})); await ok(anim(c, [{transform:T(-4,0)},{transform:T(-6,0)},{transform:T(-4,0)}], {duration:320, easing:'steps(3)'})); await wait(120); }
      await ok(anim(c, [{transform:T(-4,0)},{transform:T(-9,0)}], {duration:260, easing:'steps(3)'}));
      /* …e vai com tudo */
      const g = ciclo(c, ['B','C'], 80); await ok(anim(c, [{transform:T(-9,0)},{transform:T(12,0)}], {duration:380, easing:'cubic-bezier(.6,0,1,.6)'})); clearInterval(g); c.dataset.f = 'C';
      todos('.cs-caco').forEach((p, i) => { const a = -Math.PI*(.1 + r()*.8), d = 14 + r()*16; anim(p, [{opacity:1, transform:T(57, 16)},{opacity:1, transform:T(57 + Math.cos(a)*d*.7, 16 + Math.sin(a)*d), offset:.45},{opacity:1, transform:T(57 + Math.cos(a)*d*1.2, 28)}], {duration:700 + r()*300, easing:'steps(12)'}); });
      e.setAttribute('visibility', 'visible'); anim($('cs-pe'), [{transform:'translate(0,0) rotate(0deg)'},{transform:'translate(-3px,3px)'}], {duration:300, easing:'steps(3)'}); anim($('cs-pd'), [{transform:'translate(0,0)'},{transform:'translate(8px,3px)'}], {duration:300, easing:'steps(3)'});
      anim(c, [{transform:T(12,0)},{transform:T(4,-3)},{transform:T(3,0)}], {duration:380, easing:'steps(5)'}); await wait(420); c.dataset.f = 'A';
      await ok(anim(e, [{transform:'translateY(0)'},{transform:'translateY(-17px)', offset:.6},{transform:'translateY(-13px)'}], {duration:800, easing:'steps(12)'})); acende(todos); brilho(58, 8, ['#ffb23f','#ffffff','#e2452e']); await wait(800);
    }
  },

  /* ♉ o touro não tem pressa: primeiro as flores */
  touro:{
    rotulo:'Chamar o touro', dica:'Toque nas flores, sem pressa.',
    desenhar(){
      const cor = {c:'#a8603f', C:'#d08a62', s:'#743c28', w:'#fff3e2', n:'#f0a9a0', N:'#c9726c', k:'#2a1614', h:'#f7e6c4', o:'#2a1614', g:'#e8b84a'};
      const boi = p => { const q = quadro(54, 34), hx = p === 'B' ? 38 : 38, hy = p === 'B' ? 23 : p === 'M' ? 22 : 11; q.lin(4, 11, 1, 20, 'c', 1).r(0, 20, 3, 3, 'k'); [8, 13, 26, 31].forEach((x, i) => q.r(x, 20, 4, 10, i % 2 ? 's' : 'c').r(x, 29, 4, 2, 'k')); q.el(18, 14, 15, 8, 'c').el(28, 12, 8, 8, 'c').lin(32, 13, hx, hy, 'c', 8).vol('c', 'C', 's').el(15, 13, 5, 3, 'w').el(24, 18, 3, 2, 'w');
        q.el(hx + 2, hy, 5.4, 5, 'c').vol('c', 'C', 's').r(hx + 1, hy - 4, 3, 5, 'w').el(hx + 5, hy + 3, 4, 3, 'n').vol('n', 'n', 'N').p(hx + 6, hy + 3, 'N').p(hx + 8, hy + 3, 'N').r(hx - 5, hy - 3, 4, 2, 's').curva(hx - 1, hy - 5, hx - 3, hy - 10, hx + 1, hy - 10, 'h', 2).curva(hx + 4, hy - 5, hx + 8, hy - 8, hx + 6, hy - 11, 'h', 2); if (p === 'P') q.r(hx + 3, hy - 1, 2, 1, 'k'); else q.r(hx + 3, hy - 2, 2, 2, 'k').p(hx + 3, hy - 2, 'w'); q.r(33, 18, 3, 3, 'g').p(34, 21, 'g'); return bitmap(q.borda('o').rows, cor); };
      const fl = (x, y, c, m = '#ffe08a') => ret(x + 1, y + 3, 1, 5, '#2f5a3c') + ret(x + 2, y + 5, 2, 1, '#4f8a50') + bitmap(['.a.','aba','.a.'], {a:c, b:m}, x, y);
      const cs = ['#f2b8c6','#fff3e2','#e8788f','#f7d06a'], r = dado(8), campo = repete(5, (x, i) => fl(x + Math.floor(r()*4), 22 + Math.floor(r()*5), cs[Math.floor(r()*4)])), frente = repete(9, (x, i) => fl(x + Math.floor(r()*6), 27 + Math.floor(r()*3), cs[(i + 1) % 4]));
      const bor = {A:['aa.aa','abkba','.a.a.'], B:['.a.a.','.bkb.','.a.a.']};
      return constel('touro', 60, -8, '#fff6dc', '#f2b8c6') + serras(43, 12, 24, '#5a8a64', '#86b488') + repete(27, (x, i) => bitmap(quadro(19, 13).el(9, 6, 8, 5, 'v').r(8, 9, 3, 3, 't').vol('v', 'V', 'v').rows, {v:'#4a7a56', V:'#76a878', t:'#5a4030'}, x, 11 + i % 2)) + chaoLargo(23, 11, '#4f8a50') + chaoLargo(23, 1, '#86b868') + chaoLargo(31, 3, '#38683f') + campo
        + `<g id="cs-boi" class="spr" data-f="B" style="transform:translate(2px,-2px)">${['A','B','M','P'].map(f => `<g class="c${({A:'A',B:'B',M:'C',P:'D'})[f]}">${boi(f)}</g>`).join('')}</g>` + cartinha(0, 0, true) + `<g id="cs-buq" visibility="hidden">${bitmap(['a.b.a','bcacb','.dvd.'], {a:'#f2b8c6', b:'#e8788f', c:'#fff3e2', d:'#f7d06a', v:'#4f8a50'})}</g>` + capimAlto(33, ['#5f9a58','#76b066','#38683f'], 12, 3, 2, 5) + frente + sprite('cs-bor', -20, -4, bor, {a:'#ffd36e', b:'#e8788f', k:'#2a1614'}).replace('id="cs-bor"', 'id="cs-bor" visibility="hidden"');
    },
    async abrir({ok, T, brilho, todos, ciclo, fora}){
      const b = $('cs-boi'), e = $('cs-env'), v = $('cs-bor'), f = $('cs-buq');
      /* mastiga devagar */
      for (let i = 0; i < 3; i++) { b.dataset.f = 'C'; await wait(230); b.dataset.f = 'B'; await wait(230); }
      /* uma borboleta chega e pousa no chifre dele */
      v.setAttribute('visibility', 'visible'); const c = ciclo(v, ['A','B'], 110); const voo = anim(v, [{transform:T(82 + fora,-6)},{transform:T(66,6), offset:.4},{transform:T(56,-3), offset:.7},{transform:T(45,-6)}], {duration:1900, easing:'steps(26)'});
      await wait(900); e.setAttribute('visibility', 'visible'); f.setAttribute('visibility', 'visible');
      /* levanta a cabeça com a carta e um buquê na boca */
      e.style.transform = T(46, 24); b.dataset.f = 'A'; anim(e, [{transform:T(46,24)},{transform:T(47,13)}], {duration:260, easing:'steps(3)'}); anim(f, [{transform:T(48,21)},{transform:T(48,10)}], {duration:260, easing:'steps(3)'});
      await ok(voo); await wait(250); b.dataset.f = 'D'; await wait(300); b.dataset.f = 'A'; await wait(200); b.dataset.f = 'D'; acende(todos); brilho(51, 14, ['#f2b8c6','#ffffff','#f7d06a']); await wait(850);
    }
  },

  /* ♊ dois irmãos, um telefone de latinha e muito assunto */
  gemeos:{
    rotulo:'Puxar conversa', dica:'Toque no barbante do telefone de latinha.',
    desenhar(){
      const cri = (cam, f, inv) => { const q = quadro(20, 27); q.r(6, 21, 3, 4, 'c').r(10, 21, 3, 4, 'c').r(6, 24, 4, 2, 'k').r(10, 24, 4, 2, 'k').r(5, 13, 9, 9, 'a').vol('a', 'A', 'b').r(5, 16, 9, 1, 'W').r(5, 19, 9, 1, 'W').el(9, 7, 5, 4.8, 'f').r(4, 2, 11, 3, 'h').r(4, 4, 3, 5, 'h').el(9, 2, 4, 1.6, 'h').p(11, 1, 'h').p(12, 0, 'h').r(10, 7, 1, 2, 'k').r(13, 7, 1, 2, 'k').r(8, 9, 1, 1, 'n').r(13, 9, 1, 1, 'n');
        if (f === 'A') q.r(11, 10, 3, 2, 'k').r(12, 11, 1, 1, 'n').lin(13, 15, 16, 12, 'f', 2).r(15, 8, 4, 4, 'l').r(15, 8, 1, 4, 'L'); else q.r(11, 10, 2, 1, 'k').lin(6, 15, 3, 11, 'f', 2).lin(13, 15, 16, 14, 'f', 2).r(1, 6, 4, 4, 'l').r(1, 6, 1, 4, 'L'); return bitmap(inv ? vira(q.borda('o').rows) : q.borda('o').rows, {f:'#c98a62', n:'#e8806a', h:'#4a2a1c', a:cam[0], A:cam[1], b:cam[2], W:'#ffffff', c:'#3a5a8a', k:'#2a1c18', l:'#c2ccd4', L:'#ffffff', o:'#33241c'}); };
      const nv = (x, y, w) => { const q = quadro(w + 2, 9); for (let i = 0; i < 4; i++) q.el(4 + i*(w - 7)/3, 6 - (i % 3 ? 2 : 0), 4.4, 3, 'n'); return bitmap(q.r(2, 6, w - 3, 2, 'n').vol('n', 'n', 's').rows, {n:'#fffbe6', s:'#f7e3a0'}, x, y); };
      const casa = (x, c, inv) => { const q = quadro(26, 20).r(2, 7, 21, 3, 'm').vol('m', 'M', 'n').r(4, 10, 2, 9, 'n').r(19, 10, 2, 9, 'n').lin(5, 18, 19, 11, 'n').borda('o'); return bitmap(q.rows, {m:'#b5743f', M:'#e0a868', n:'#7a4a2a', o:'#3a2416'}, x, 16); };
      const fio = Array.from({length:44}, (_, i) => `<g class="cs-fio">${ret(18 + i, 6 + Math.round(Math.sin(i/43*Math.PI)*2), 1, 1, '#5a4030')}</g>`).join('');
      const pipa = bitmap(quadro(15, 15).lin(7, 1, 1, 7, 'a').lin(7, 1, 13, 7, 'a').lin(1, 7, 7, 13, 'a').lin(13, 7, 7, 13, 'a').rows.map((l, y) => [...l].map((c, x) => Math.abs(x - 7) + Math.abs(y - 7) < 6 ? (x < 7) === (y < 7) ? 'b' : 'c' : c).join('')), {a:'#33241c', b:'#e8743b', c:'#3f7fb5'}, 86, -7) + [0,1,2,3,4].map(k => ret(94 + k, 7 + k*2, 1, 2, '#e8743b')).join('');
      return constel('gemeos', 32, 13, '#2f5d8a', '#3f7fb5') + nv(-30, 2, 24) + nv(96, 4, 26) + pipa + serras(33, 8, 32, '#a9c46a', '#cfe08a') + chaoLargo(30, 4, '#7fa84a') + chaoLargo(30, 1, '#b7d56c') + casa(-1) + casa(55) + casa(-56) + casa(110)
        + fio + `<g id="cs-g1" class="spr" data-f="B" style="transform:translate(0,-3px)"><g class="cA">${cri(['#e8743b','#ffa870','#b5501e'], 'A')}</g><g class="cB">${cri(['#e8743b','#ffa870','#b5501e'], 'B')}</g></g><g id="cs-g2" class="spr" data-f="B" style="transform:translate(60px,-3px)"><g class="cA">${cri(['#3f7fb5','#7fb5e0','#295a85'], 'A', true)}</g><g class="cB">${cri(['#3f7fb5','#7fb5e0','#295a85'], 'B', true)}</g></g>` + cartinha(0, 0, true)
        + `<g class="cs-tag" opacity="0">${ret(3, -1, 4, 3, '#e2452e')}</g>`;
    },
    async abrir({ok, T, brilho, todos}){
      const a = $('cs-g1'), b = $('cs-g2'), e = $('cs-env'), f = todos('.cs-fio');
      const onda = dir => f.forEach((x, i) => anim(x, [{transform:'translateY(0)'},{transform:'translateY(-2px)'},{transform:'translateY(2px)'},{transform:'translateY(0)'}], {duration:220, delay:(dir > 0 ? i : 43 - i)*13, easing:'steps(3)'}));
      /* um fala, o outro escuta, e a conversa vai e volta */
      a.dataset.f = 'A'; onda(1); await wait(650); a.dataset.f = 'B'; b.dataset.f = 'A'; onda(-1); await wait(650); b.dataset.f = 'B';
      /* agora a carta também atravessa pelo barbante */
      const y = x => 7 + Math.round(Math.sin((x - 18)/43*Math.PI)*2), vai = (p, q) => Array.from({length:12}, (_, i) => { const x = Math.round(p + (q - p)*i/11); return {transform:T(x, y(x) + (i % 2))}; });
      e.setAttribute('visibility', 'visible'); a.dataset.f = 'A'; await ok(anim(e, vai(20, 52), {duration:900, easing:'linear'})); a.dataset.f = 'B'; b.dataset.f = 'A'; await wait(180);
      onda(-1); await ok(anim(e, vai(52, 22), {duration:800, easing:'linear'})); b.dataset.f = 'B'; a.dataset.f = 'A'; await wait(180);
      onda(1); await ok(anim(e, vai(22, 37), {duration:500, easing:'linear'})); b.dataset.f = 'A'; acende(todos); brilho(40, 11, ['#e8743b','#3f7fb5','#ffffff']); await wait(800);
    }
  },

  /* ♋ o caranguejo guarda o que é importante na areia, sob a lua */
  cancer:{
    rotulo:'Chamar o caranguejo', dica:'Toque na areia e veja quem anda de lado.', ceu:true,
    desenhar(){
      const cc = {r:'#e8654f', R:'#ff9f86', d:'#ae3f30', w:'#ffffff', k:'#1a1420', o:'#3a1218', b:'#ffd9c9'};
      const car = p => { const q = quadro(40, 24), u = p === 'C' ? -5 : p === 'B' ? 1 : 0, l = p === 'B' ? 1 : 0; for (const [x, d] of [[11,-5],[13,-4],[15,-2]]) { q.lin(x, 16, x + d - l, 21 - (x % 2 ? l : 0), 'd', 1).lin(39 - x, 16, 39 - x - d + l, 21 - (x % 2 ? 0 : l), 'd', 1); }
        q.el(19.5, 14, 9.6, 5.4, 'r').vol('r', 'R', 'd').el(19.5, 17, 6, 1.6, 'b'); for (const [s, x] of [[-1, 10],[1, 29]]) { q.lin(x, 13, x + s*4, 9 + u, 'r', 3).el(x + s*5, 6 + u, 4, 3.6, 'r').vol('r', 'R', 'd'); const cx = x + s*5; q.lin(cx, 6 + u, cx + 0, 2 + u, '.', 2); } q.r(16, 6, 1, 4, 'd').r(22, 6, 1, 4, 'd').el(16, 5, 1.8, 1.8, 'w').el(22.6, 5, 1.8, 1.8, 'w').p(16, 5, 'k').p(23, 5, 'k').r(18, 13, 4, 1, 'o'); return bitmap(q.borda('o').rows, cc); };
      const lua = bitmap(quadro(17, 17).el(8, 8, 7, 7, 'l').vol('l', 'L', 's').el(6, 6, 1.5, 1.4, 's').el(10, 9, 2, 1.6, 's').rows, {l:'#f3e6d8', L:'#ffffff', s:'#c9b8b8'}, 3, -7);
      const mar = chaoLargo(12, 12, '#25427a') + chaoLargo(12, 1, '#8fa9dc') + chaoLargo(17, 7, '#2f5490') + [[14,13],[16,9],[18,14],[20,7]].map(([y, w], i) => `<g class="cs-onda" style="--i:${i}">${ret(Math.round(12 - w/2), y, w, 1, '#f3e6d8')}</g>`).join('') + repete(17, (x, i) => `<g class="cs-onda" style="--i:${i % 5}">${ret(x + i*5 % 11, 14 + i*3 % 8, 5, 1, '#6f8fcc')}</g>`);
      const areia = chaoLargo(23, 11, '#a88f8a') + chaoLargo(31, 3, '#7f6a70') + repete(13, (x, i) => ret(x + i*5 % 9, 26 + i*3 % 7, 3, 1, i % 2 ? '#c4aca0' : '#8c7678')) + bitmap(['..a..','.aba.','ababa','.aba.'], {a:'#f0c8b8', b:'#c98a82'}, 66, 27) + bitmap(['..a..','a.a.a','.aaa.','aaaaa','.a.a.'], {a:'#e8a05a'}, 4, 27);
      const esp = `<g id="cs-esp">${chaoLargo(22, 2, '#dfe8fa')}${repete(9, (x, i) => ret(x + i % 3, 24, 5, 1, '#dfe8fa'))}</g>`;
      const gr = Array.from({length:20}, (_, i) => `<g class="cs-gr" opacity="0">${ret(0, 0, 1 + i % 2, 1, i % 3 ? '#c4aca0' : '#f0dccc')}</g>`).join('');
      return estrelado(12, 50) + lua + constel('cancer', 60, -8, '#ffffff', '#c9d6ee') + mar + areia + esp + bitmap(quadro(17, 6).el(8, 5, 7, 4, 'a').vol('a', 'A', 'a').rows, {a:'#94807e', A:'#c4aca0'}, 32, 23) + cartinha(37, 22, true) + `<g id="cs-cg" class="spr" data-f="A" visibility="hidden">${['A','B','C'].map(f => `<g class="c${f}">${car(f)}</g>`).join('')}</g>` + `<g id="cs-monte">${bitmap(quadro(19, 6).el(9, 5, 8, 4, 'a').vol('a', 'A', 'a').rows, {a:'#a88f8a', A:'#d0b8aa'}, 31, 24)}</g>` + gr;
    },
    async abrir({ok, T, brilho, todos, ciclo, fora}){
      const c = $('cs-cg'), e = $('cs-env'), r = dado(6);
      anim($('cs-esp'), [{transform:'translateY(0)'},{transform:'translateY(2px)'},{transform:'translateY(-1px)'},{transform:'translateY(1px)'},{transform:'translateY(0)'}], {duration:4600, easing:'steps(16)'});
      /* chega andando de lado, com uma paradinha desconfiada */
      c.setAttribute('visibility', 'visible'); let g = ciclo(c, ['A','B'], 90); await ok(anim(c, [{transform:T(82 + fora,8)},{transform:T(50,8)}], {duration:1200 + fora*8, easing:'linear'})); clearInterval(g); c.dataset.f = 'A'; await wait(320);
      g = ciclo(c, ['A','B'], 80); await ok(anim(c, [{transform:T(50,8)},{transform:T(21,8)}], {duration:900, easing:'linear'})); clearInterval(g);
      /* cava com as duas garras */
      g = ciclo(c, ['A','C'], 110); todos('.cs-gr').forEach((p, i) => { const s = i % 2 ? 1 : -1, d = 8 + r()*14; anim(p, [{opacity:1, transform:T(40, 25)},{opacity:1, transform:T(40 + s*d*.6, 16 - r()*6), offset:.4},{opacity:0, transform:T(40 + s*d, 29)}], {duration:500, delay:i*50, easing:'steps(7)'}); });
      await ok(anim($('cs-monte'), [{transform:'translateY(0)'},{transform:'translateY(4px)'}], {duration:1000, easing:'steps(4)'})); clearInterval(g); c.dataset.f = 'B'; await wait(150);
      /* e ergue a carta no alto, todo orgulhoso */
      e.setAttribute('visibility', 'visible'); c.dataset.f = 'C'; await ok(anim(e, [{transform:'translateY(3px)'},{transform:'translateY(-23px)'}], {duration:520, easing:'steps(9)'})); acende(todos); brilho(40, 2, ['#ffffff','#e8654f','#c9d6ee']);
      await ok(anim(c, [{transform:T(21,8)},{transform:T(21,6)},{transform:T(21,8)}], {duration:260, iterations:2, easing:'steps(2)'})); await wait(400);
    }
  },

  /* ♌ o leão sacode a juba, e olha só o que estava lá */
  leao:{
    rotulo:'Acordar o leão', dica:'Toque no leão, se tiver coragem.', folga:98,
    desenhar(){
      const cl = {m:'#c9541e', M:'#f28c4a', d:'#8f3610', c:'#f0b04a', C:'#ffd98a', s:'#c9812a', w:'#fff3d6', k:'#2a140c', n:'#8a2a1a', g:'#ffd23f', G:'#fff3b0', r:'#e2452e', o:'#3a180c', l:'#e8706a'};
      const leao = p => { const q = quadro(44, 44), g = p === 'B' ? 1 : 0, R = p === 'R' ? 14 : 12.4; q.curva(30, 38, 42, 38, 40, 27 + g, 'c', 2).el(40, 26 + g, 2.4, 2.6, 'm').el(21, 34, 9, 8, 'c').vol('c', 'C', 's').r(14, 34, 5, 8, 'c').r(24, 34, 5, 8, 'c').r(13, 40, 7, 3, 'C').r(23, 40, 7, 3, 'C').r(19, 34, 5, 8, 's');
        for (let y = 0; y < 34; y++) for (let x = 0; x < 44; x++) { const X = x - 21, Y = y - 19, a = Math.atan2(Y, X), d = Math.hypot(X, Y), b = R + 1.6*Math.cos(a*12 + g*2.2); if (d < b) q.p(x, y, d > b - 3 ? (Y > 4 ? 'd' : 'm') : (Math.round(a*7.6) % 2 ? 'M' : 'm')); }
        q.el(13.6, 10, 2.8, 2.6, 'c').el(28.4, 10, 2.8, 2.6, 'c').el(21, 19, 8, 7.4, 'c').vol('c', 'C', 's').el(21, 23, 4.6, 3.4, 'w').r(19, 20, 5, 2, 'n').r(20, 22, 3, 1, 'n');
        if (p === 'A' || p === 'B') q.r(15, 17, 4, 1, 'k').r(23, 17, 4, 1, 'k').r(18, 25, 7, 1, 'k'); else if (p === 'R') q.r(15, 16, 4, 1, 'k').r(24, 16, 4, 1, 'k').el(21, 26, 4.4, 3.6, 'k').el(21, 28, 2.6, 1.4, 'l').p(18, 24, 'w').p(24, 24, 'w'); else q.r(16, 15, 3, 3, 'k').r(24, 15, 3, 3, 'k').p(16, 15, 'w').p(24, 15, 'w').r(21, 23, 1, 2, 'k').r(18, 25, 3, 1, 'k').r(22, 25, 3, 1, 'k');
        const h = p === 'R' ? -1 : 0; q.r(16, 5 + h, 11, 3, 'g').r(16, 2 + h, 2, 3, 'g').r(20, 1 + h, 3, 4, 'g').r(25, 2 + h, 2, 3, 'g').r(16, 5 + h, 11, 1, 'G').p(21, 6 + h, 'r').p(18, 6 + h, 'r').p(24, 6 + h, 'r'); return bitmap(q.borda('o').rows, cl); };
      const raios = Array.from({length:14}, (_, i) => { const a = Math.PI + i/13*Math.PI; return bitmap(quadro(121, 62).lin(60, 60, 60 + Math.cos(a)*56, 60 + Math.sin(a)*56, 'r', i % 2 ? 3 : 2).rows, {r:'#ffd27a'}, -20, -34); }).join('');
      const gir = (x, y, h) => ret(x + 4, y + 6, 1, h, '#5a7a34') + ret(x + 5, y + 9, 3, 1, '#7fa84a') + bitmap(['..y.y..','.yyyyy.','yykkkyy','.ykkky.','yykkkyy','.yyyyy.','..y.y..'], {y:'#ffd23f', k:'#6b3a1a'}, x + 1, y);
      const petalas = Array.from({length:22}, (_, i) => `<g class="cs-pt" opacity="0">${ret(0, 0, 2, 1, i % 2 ? '#ffd23f' : '#f28c4a')}</g>`).join('');
      const urro = [0,1,2].map(i => { const q = quadro(61, 35); for (let k = 0; k < 90; k++) { const a = k/90*6.283; if (Math.abs(Math.sin(a)) < .8) q.p(30 + Math.cos(a)*(12 + i*7), 17 + Math.sin(a)*(9 + i*4), 'x'); } return `<g class="cs-ur" opacity="0">${bitmap(q.rows, {x:'#ffffff'}, 10, -4)}</g>`; }).join('');
      return `<g opacity=".5">${raios}</g>` + bitmap(quadro(57, 31).el(28, 29, 27, 27, 'a').el(28, 29, 23, 23, 'b').rows, {a:'#ffc65a', b:'#ffe08a'}, 12, -2) + constel('leao', -2, -8, '#8a2a1a', '#8a2a1a') + serras(41, 8, 28, '#d98a2a', '#f2b45a') + chaoLargo(27, 7, '#b5702a') + chaoLargo(27, 1, '#f0b860') + chaoLargo(31, 3, '#8f521c') + capimAlto(28, ['#d9973a','#f0b860','#b5702a'], 14, 3, 2, 5) + gir(2, 12, 11) + gir(10, 16, 8) + gir(66, 11, 12) + gir(74, 16, 8) + gir(-18, 13, 10) + gir(92, 13, 10)
        + cartinha(0, 0, true) + urro + `<g id="cs-le" class="spr" data-f="A" style="transform:translate(19px,-10px)">${['A','B','R','O'].map(f => `<g class="c${({A:'A',B:'B',R:'C',O:'D'})[f]}">${leao(f)}</g>`).join('')}</g>` + petalas + capimAlto(35, ['#d9973a','#8f521c','#f0b860'], 31, 3, 2, 5);
    },
    async abrir({ok, T, brilho, todos, ciclo}){
      const l = $('cs-le'), e = $('cs-env'), r = dado(9);
      await wait(250); l.dataset.f = 'D'; await wait(450);
      /* sacode a juba, e a carta que estava perdida lá dentro cai */
      const c = ciclo(l, ['A','B'], 80); const s = anim(l, [{transform:T(19,-10)},{transform:T(17,-10)},{transform:T(21,-10)},{transform:T(19,-10)}], {duration:260, iterations:4, easing:'steps(3)'});
      todos('.cs-pt').forEach((p, i) => { const a = i/22*6.283, d = 14 + r()*20; anim(p, [{opacity:1, transform:T(40 + Math.cos(a)*10, 8 + Math.sin(a)*9)},{opacity:1, transform:T(40 + Math.cos(a)*d, 6 + Math.sin(a)*d*.6), offset:.6},{opacity:0, transform:T(40 + Math.cos(a)*d*1.2, 20)}], {duration:900, delay:r()*500, easing:'steps(10)'}); });
      await ok(s); clearInterval(c); l.dataset.f = 'D'; e.parentNode.append(e); e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:T(48,0)},{transform:T(56,-6), offset:.35},{transform:T(60,8), offset:.8},{transform:T(60,6)}], {duration:750, easing:'steps(12)'}));
      /* e comemora do jeito dele */
      l.dataset.f = 'C'; todos('.cs-ur').forEach((u, i) => anim(u, [{opacity:0},{opacity:.9},{opacity:0}], {duration:520, delay:i*150, iterations:2, easing:'steps(3)'})); acende(todos);
      await ok(anim(l, [{transform:T(19,-10)},{transform:T(20,-10)},{transform:T(19,-10)}], {duration:120, iterations:8, easing:'steps(2)'})); l.dataset.f = 'D'; brilho(63, 8, ['#ffd23f','#ffffff','#e2452e']); await wait(500);
    }
  },

  /* ♍ a moça do trigo cuida de cada detalhe */
  virgem:{
    rotulo:'Chamar a moça do trigo', dica:'Toque no trigal na hora da colheita.',
    desenhar(){
      const cv = {f:'#c98f68', h:'#6b3a24', H:'#94563a', v:'#fff8ea', V:'#ffffff', s:'#dcc9a4', a:'#6f8a4a', A:'#94b068', k:'#2a1a14', n:'#e08a78', o:'#4a3020', g:'#5a7a34', r:'#e8788f', y:'#e0b04a', Y:'#ffe08a', p:'#a8703c', P:'#d29a5e'};
      const moca = p => { const q = quadro(34, 36); if (p === 'B') { q.el(12, 25, 7, 8, 'v').r(6, 27, 13, 8, 'v').vol('v', 'V', 's').lin(14, 18, 21, 16, 'v', 6).lin(12, 13, 7, 24, 'h', 5).el(20, 12, 4.8, 4.4, 'h').lin(17, 12, 12, 20, 'h', 4).el(22.6, 14, 3.6, 3.6, 'f').r(18, 9, 7, 2, 'h').r(17, 8, 9, 1, 'g').r(22, 16, 1, 1, 'n').p(19, 8, 'r').p(22, 8, 'r').p(25, 9, 'r').p(24, 14, 'k').lin(19, 19, 25, 26, 'f', 2).r(8, 24, 10, 2, 'a'); }
        else { q.lin(9, 8, 6, 22, 'h', 5).r(8, 16, 9, 8, 'v').lin(9, 23, 5, 34, 'v', 6).lin(14, 23, 17, 34, 'v', 6).r(6, 26, 12, 9, 'v').vol('v', 'V', 's').r(8, 21, 9, 2, 'a').r(8, 21, 9, 1, 'A').el(13, 8, 4.8, 4.8, 'f').el(12, 5, 5, 3, 'h').r(7, 5, 3, 8, 'h').vol('h', 'H', 'h').r(8, 3, 10, 1, 'g').p(9, 3, 'r').p(12, 2, 'r').p(15, 3, 'r').p(17, 4, 'r').r(14, 8, 1, 2, 'k').r(17, 8, 1, 2, 'k').r(15, 11, 2, 1, 'n').p(13, 10, 'n'); if (p === 'C') q.lin(15, 18, 21, 13, 'f', 2).lin(9, 18, 19, 15, 'f', 2); else q.lin(15, 17, 19, 22, 'f', 2).lin(9, 17, 6, 23, 'f', 2); }
        return bitmap(q.borda('o').rows, cv); };
      const feixe = (() => { const q = quadro(16, 21); for (let k = -3; k <= 3; k++) q.lin(7.5 + k*.4, 18, 7.5 + k*2, 5, k % 2 ? 'y' : 'Y').r(Math.round(7.5 + k*2), 1 + Math.abs(k), 1, 5, 'Y').p(Math.round(7.5 + k*2) + (k > 0 ? 1 : -1), 3 + Math.abs(k), 'y'); q.r(5, 12, 6, 2, 'r'); return bitmap(q.borda('o').rows, {...cv, o:'#7a5418'}); })();
      const trigo = (chao, s, passo, a, b, cs) => { const r = dado(s); return repete(passo, (x, i) => { const h = a + Math.floor(r()*(b - a)), X = x + Math.floor(r()*passo); return ret(X, chao - h + 4, 1, h - 4, cs[0]) + `<g class="cs-vento" style="--i:${i % 4}">${ret(X, chao - h, 1, 5, cs[1])}${ret(X + 1, chao - h + 1, 1, 1, cs[2])}${ret(X - 1, chao - h + 2, 1, 1, cs[2])}${ret(X + 1, chao - h + 3, 1, 1, cs[2])}</g>`; }); };
      const moinho = bitmap(quadro(17, 21).lin(5, 19, 7, 6, 'w', 3).lin(11, 19, 9, 6, 'w', 3).r(6, 7, 5, 13, 'w').vol('w', 'W', 's').el(8, 6, 3.4, 2.6, 't').r(7, 14, 3, 6, 't').borda('o').rows, {w:'#f7ecd0', W:'#ffffff', s:'#c9b48a', t:'#a8583a', o:'#6b4a30'}, 60, 1) + `<g id="cs-pas" style="transform:translate(68px,7px)">${[0,1].map(f => { const q = quadro(19, 19); (f ? [[9,1],[9,17],[1,9],[17,9]] : [[3,3],[15,15],[15,3],[3,15]]).forEach(([x, y]) => q.lin(9, 9, x, y, 'p', 2)); return `<g class="cs-pq" ${f ? 'visibility="hidden"' : ''}>${bitmap(q.rows, {p:'#7a5a3a'}, -9, -9)}</g>`; }).join('')}</g>`;
      const pas = [[20,3],[27,0],[33,5]].map(([x, y], i) => `<g class="cs-deriva" style="--i:${i}">${bitmap(['a...a','.a.a.','..a..'], {a:'#8a7a4a'}, x, y)}</g>`).join('');
      return constel('virgem', 0, -9, '#5a6b3a', '#7f8f4a') + pas + serras(47, 9, 24, '#c9cf8a', '#e2e6a8') + moinho + chaoLargo(21, 13, '#d9ad4a') + trigo(25, 3, 2, 7, 12, ['#c4963a','#e0b860','#f0d080']) + `<g id="cs-moca" class="spr" data-f="A" visibility="hidden">${['A','B','C'].map(f => `<g class="c${f}">${moca(f)}</g>`).join('')}</g>` + `<g id="cs-fx" visibility="hidden">${feixe}</g>` + cartinha(0, 0, true) + trigo(35, 7, 2, 7, 12, ['#a87a28','#d9a840','#ffe08a']);
    },
    async abrir({ok, T, brilho, todos, fora}){
      const m = $('cs-moca'), e = $('cs-env'), f = $('cs-fx'), pq = todos('.cs-pq'); let v = 0; ciclos.push(setInterval(() => { v ^= 1; pq.forEach((x, i) => x.setAttribute('visibility', i === v ? 'visible' : 'hidden')); }, 260));
      /* vem pelo trigal, passando a mão nas espigas */
      m.setAttribute('visibility', 'visible'); await ok(anim(m, [{transform:T(-fora - 34,-4)},{transform:T(18,-4)}], {duration:1900 + fora*12, easing:'steps(34)'})); await wait(200);
      /* abaixa, escolhe com cuidado e ergue um feixe amarrado com fita */
      m.dataset.f = 'B'; await wait(650); await ok(anim(m, [{transform:T(18,-4)},{transform:T(19,-4)},{transform:T(18,-4)}], {duration:240, iterations:2, easing:'steps(2)'}));
      m.dataset.f = 'C'; f.setAttribute('visibility', 'visible'); await ok(anim(f, [{transform:T(38,8)},{transform:T(33,-6)}], {duration:300, easing:'steps(5)'})); await wait(400);
      /* a carta estava no meio das espigas */
      e.setAttribute('visibility', 'visible'); await ok(anim(e, [{opacity:0, transform:T(38,2)},{opacity:1, transform:T(44,-4), offset:.4},{opacity:1, transform:T(50,3)}], {duration:900, easing:'steps(12)'})); acende(todos); brilho(53, 5, ['#ffe08a','#ffffff','#94b068']); await wait(800);
    }
  },

  /* ♎ de um lado estrelas, do outro a carta, até tudo se equilibrar */
  libra:{
    rotulo:'Mexer na balança', dica:'Toque na balança para achar o equilíbrio.',
    desenhar(){
      const cb = {g:'#d9a63a', G:'#ffe08a', d:'#a0761f', o:'#4a3418', c:'#b58a2e', r:'#e8788f', R:'#ffc4d0'};
      /* o travessão é desenhado em nove inclinações, sem girar os pixels */
      const pos = k => { const q = quadro(66, 40), a = k*.075, X = 32, Y = 10; const ex = 25*Math.cos(a), ey = 25*Math.sin(a); q.lin(X - ex, Y - ey, X + ex, Y + ey, 'g', 2).el(X, Y, 2.6, 2.6, 'g').vol('g', 'G', 'd'); [[X - ex, Y - ey],[X + ex, Y + ey]].forEach(([x, y]) => { x = Math.round(x); y = Math.round(y); q.lin(x, y + 1, x - 6, y + 13, 'c').lin(x, y + 1, x + 6, y + 13, 'c'); q.r(x - 7, y + 13, 15, 1, 'G').r(x - 6, y + 14, 13, 1, 'g').r(x - 4, y + 15, 9, 1, 'd'); }); return `<g class="cs-bal"${k ? ' visibility="hidden"' : ''} data-k="${k}">${bitmap(q.borda('o').rows, cb, 8, -9)}</g>`; };
      const pe = bitmap(quadro(28, 32).r(12, 2, 3, 24, 'g').el(13, 12, 2.4, 2.4, 'g').r(8, 25, 11, 2, 'g').r(5, 27, 17, 3, 'g').vol('g', 'G', 'd').el(13, 1.6, 1.8, 1.6, 'r').borda('o').rows, cb, 27, -1);
      const nv = (x, y, w, c, s) => { const q = quadro(w + 2, 13), n = Math.round(w/7); for (let i = 0; i < n; i++) q.el(5 + i*(w - 9)/(n - 1), 8 - Math.sin(i/(n - 1)*3.14)*3, 5, 4.2, 'n'); return bitmap(q.r(3, 8, w - 5, 4, 'n').vol('n', 'N', 's').rows, {n:c, N:'#ffffff', s}, x, y); };
      const col = (x, inv) => { const q = quadro(16, 38).r(1, 1, 13, 3, 'w').r(3, 4, 9, 29, 'w').r(1, 33, 13, 4, 'w').vol('w', 'W', 's').r(5, 5, 1, 27, 's').r(8, 5, 1, 27, 's').borda('o'); return bitmap(q.rows, {w:'#fbeaf0', W:'#ffffff', s:'#d9b4c4', o:'#8a5a78'}, x, -5) + [0,1,2,3,4,5].map(k => ret(x + 2 + (k*5 % 9), -2 + k*5, 3, 2, '#7fae7a') + ret(x + 3 + (k*5 % 9), -3 + k*5, 1, 1, k % 2 ? '#e8788f' : '#ffffff')).join(''); };
      const est = [0,1,2].map(() => `<g class="cs-peso" visibility="hidden">${bitmap(['..y..','.yYy.','yYYYy','.yyy.','.y.y.'], {y:'#d9a63a', Y:'#fff3b0'})}</g>`).join('');
      return col(-8) + col(74) + col(-44) + col(110) + nv(-4, 24, 34, '#fff2f5', '#e2b4c8') + nv(50, 24, 36, '#fff2f5', '#e2b4c8') + repete(29, (x, i) => nv(x, 28 + i % 2, 36, i % 2 ? '#ffe4ec' : '#fff7f9', '#e8c0d0')) + pe + constel('libra', 31, 8, '#5a4a86', '#5a4a86') + [0,1,2,3,4,-1,-2,-3,-4].map(pos).join('') + est + cartinha(0, 0, true);
    },
    async abrir({ok, T, brilho, todos}){
      const b = todos('.cs-bal'), e = $('cs-env'), w = todos('.cs-peso'); let k = 0;
      const lado = s => { const a = k*.075; return [Math.round(40 + s*25*Math.cos(a)), Math.round(1 + s*25*Math.sin(a) + 13)]; }, no = [];
      const poe = n => { k = n; b.forEach(x => x.setAttribute('visibility', +x.dataset.k === n ? 'visible' : 'hidden')); const [ex, ey] = lado(1); if (e.dataset.on) e.style.transform = T(ex - 3, ey - 5); no.forEach((p, i) => { const [x, y] = lado(-1); p.style.transform = T(x - 2 + [-4, 4, 0][i], y - 5 - (i === 2 ? 4 : 0)); }); };
      const vai = async seq => { for (const n of seq) { poe(n); await wait(75); } };
      /* a carta cai num prato e a balança pende */
      e.setAttribute('visibility', 'visible'); await ok(anim(e, [{transform:T(62,-14)},{transform:T(62,9)}], {duration:520, easing:'steps(9)'})); e.getAnimations().forEach(a => a.cancel()); e.dataset.on = '1'; await vai([1, 2, 3, 4, 3, 4]); await wait(300);
      /* caem estrelas no outro lado, uma por vez, até equilibrar */
      for (const [i, seq] of [[0, [3, 2, 3, 2]], [1, [1, 0, 1]], [2, [0, -1, -2, -1, 0, 1, 0]]]) { const [x, y] = lado(-1), p = w[i], X = x - 2 + [-4, 4, 0][i]; p.setAttribute('visibility', 'visible'); const a = anim(p, [{transform:T(X, -16)},{transform:T(X, y - 5 - (i === 2 ? 4 : 0))}], {duration:420, easing:'steps(8)'}); await ok(a); if (a) a.cancel(); no.push(p); await vai(seq); await wait(120); }
      acende(todos); brilho(40, 2, ['#ffe08a','#ffffff','#e8788f']); await wait(350);
      await ok(anim(e, [{transform:T(62,9)},{transform:T(62,3)}], {duration:420, easing:'steps(5)'})); await wait(250);
    }
  },

  /* ♏ quieto por fora, brilhante por dentro */
  escorpiao:{
    rotulo:'Chamar o escorpião', dica:'Toque na areia escura e espere.', ceu:true,
    desenhar(){
      const ce = {c:'#6a1f4a', C:'#b0447a', d:'#3f0f2c', k:'#14060f', e:'#ffd36e', g:'#ff5a7a', G:'#ffd0d8', o:'#14060f'};
      const esc = p => { const q = quadro(48, 34), l = p === 'B' ? 1 : 0; for (const [i, x] of [12, 17, 22, 27].entries()) { const d = (i % 2 ? l : 1 - l)*2; q.lin(x, 25, x - 3 + d, 28, 'c', 2).lin(x - 3 + d, 28, x - 4 + d*1.5, 32, 'c', 1); }
        const seg = p === 'F' ? [[9,22],[5,19],[4,14],[7,9],[13,6],[21,5],[29,8],[35,14]] : [[9,22],[5,19],[3,14],[3,9],[6,5],[11,3],[16,4]]; seg.forEach(([x, y], i) => q.el(x, y, 2.6 - i*.12, 2.4 - i*.1, 'c')); const [tx, ty] = seg[seg.length - 1]; q.vol('c', 'C', 'd'); if (p === 'F') q.el(tx + 1, ty + 3, 2.4, 2.4, 'g').lin(tx + 1, ty + 5, tx + 2, ty + 9, 'g').p(tx + 1, ty + 2, 'G'); else q.el(tx + 2, ty + 1, 2.4, 2.2, 'g').lin(tx + 3, ty + 2, tx + 4, ty + 6, 'g').p(tx + 1, ty, 'G');
        q.el(18, 23, 10, 4, 'c').el(28, 23, 4.6, 3.6, 'c').vol('c', 'C', 'd'); for (const x of [12, 16, 20, 24]) q.r(x, 20, 1, 6, 'd'); q.p(30, 21, 'e').p(31, 22, 'e').lin(31, 24, 36, 22, 'c', 2).el(39, 21, 3.4, 2.4, 'c').lin(40, 21, 44, 21, '.', 1).lin(30, 26, 35, 27, 'c', 2).el(38, 27, 3.4, 2.4, 'c').lin(39, 27, 43, 27, '.', 1).vol('c', 'C', 'd'); return bitmap(q.borda('o').rows, ce); };
      const lua = bitmap(quadro(21, 21).el(10, 10, 9, 9, 'l').vol('l', 'L', 's').el(7, 8, 1.6, 1.6, 's').el(13, 12, 2, 1.8, 's').rows, {l:'#d9566a', L:'#ff9a9a', s:'#a03048'}, 2, -9);
      const duna = (passo, alt, y, c, l) => repete(passo, (x, i) => { const w = passo*2, q = quadro(w, 16); for (let k = 0; k < w; k++) { const a = Math.round(Math.pow(Math.sin(k/w*Math.PI), 1.4)*(alt + i % 2*3)); q.r(k, 15 - a, 1, a + 1, 'm').p(k, 15 - a, 'l'); } return bitmap(q.rows, {m:c, l}, x, y - 15); });
      const cac = (x, y, h) => bitmap(quadro(13, h + 3).r(5, 1, 3, h, 'c').r(1, 4, 2, 4, 'c').r(2, 7, 4, 2, 'c').r(10, 3, 2, 4, 'c').r(8, 6, 3, 2, 'c').vol('c', 'C', 'c').rows, {c:'#3f1c3e', C:'#7a3a6a'}, x, y - h);
      const run = `<g id="cs-runa" opacity="0">${bitmap(quadro(33, 9).el(16, 4, 15, 3.4, 'g').el(16, 4, 13, 2.4, '.').el(16, 4, 9, 1.6, 'G').el(16, 4, 7, .9, '.').rows, {g:'#ff5a7a', G:'#ffd36e'}, 39, 25)}</g>`;
      const bra = Array.from({length:16}, (_, i) => `<g class="cs-br" opacity="0">${ret(0, 0, 1, 1 + i % 2, i % 2 ? '#ff5a7a' : '#ffd36e')}</g>`).join('');
      return estrelado(23, 60, ['#ffffff','#e8a2c0','#ffd36e'], 26) + lua + constel('escorpiao', 58, -9, '#ffd36e', '#ff5a7a') + duna(29, 8, 24, '#4a1c42', '#7a3466') + cac(6, 24, 11) + cac(72, 25, 13) + cac(-24, 24, 12) + cac(100, 24, 10) + duna(41, 5, 28, '#5a2348', '#9a4470') + chaoLargo(27, 7, '#5a2348') + chaoLargo(31, 3, '#3a1432') + repete(15, (x, i) => ret(x + i*7 % 11, 29 + i % 3, 5, 1, '#7a3466')) + run + `<g id="cs-bz" opacity="0">${ret(49, 22, 13, 9, '#ff5a7a', .4)}${ret(51, 23, 9, 7, '#ffd36e', .55)}</g>` + cartinha(52, 24, true) + `<g id="cs-es" class="spr" data-f="A" visibility="hidden">${['A','B','F'].map(f => `<g class="c${f === 'F' ? 'C' : f}">${esc(f)}</g>`).join('')}</g>` + bra;
    },
    async abrir({ok, T, brilho, todos, ciclo, fora}){
      const s = $('cs-es'), e = $('cs-env'), r = dado(7), z = $('cs-runa');
      /* sai do escuro, sem pressa e sem barulho */
      s.setAttribute('visibility', 'visible'); let c = ciclo(s, ['A','B'], 110); await ok(anim(s, [{transform:T(-fora - 48,-3)},{transform:T(8,-3)}], {duration:1700 + fora*10, easing:'linear'})); clearInterval(c); s.dataset.f = 'A'; await wait(500);
      await ok(anim(s, [{transform:T(8,-3)},{transform:T(6,-3)}], {duration:250, easing:'steps(2)'})); await wait(200);
      /* o ferrão toca a areia e acende um círculo de luz */
      for (let i = 0; i < 2; i++) { s.dataset.f = 'C'; s.style.transform = T(16, -3); anim(s, [{transform:T(16,-3)},{transform:T(17,-1)}], {duration:120, easing:'steps(1)'}); anim(z, [{opacity:i*.5},{opacity:.5 + i*.5}], {duration:250, easing:'steps(3)'}); await wait(330); s.dataset.f = 'A'; await wait(220); }
      todos('.cs-br').forEach((p, i) => anim(p, [{opacity:1, transform:T(41 + i*1.9, 29)},{opacity:1, transform:T(41 + i*1.9 + r()*4 - 2, 14 - r()*8), offset:.7},{opacity:0, transform:T(41 + i*1.9, 4)}], {duration:900 + r()*500, delay:r()*400, easing:'steps(12)'}));
      e.setAttribute('visibility', 'visible'); const sobe = [{opacity:0, transform:'translateY(4px)'},{opacity:1, transform:'translateY(-4px)', offset:.4},{opacity:1, transform:'translateY(-16px)'}]; anim($('cs-bz'), sobe, {duration:1200, easing:'steps(14)'}); await ok(anim(e, sobe, {duration:1200, easing:'steps(14)'})); acende(todos); brilho(55, 10, ['#ff5a7a','#ffd36e','#ffffff']); await wait(800);
    }
  },

  /* ♐ mira longe e acerta uma estrela */
  sagitario:{
    rotulo:'Mirar na estrela', dica:'Toque na estrela mais brilhante.', ceu:true, folga:120,
    desenhar(){
      const cs = {p:'#7a4a34', P:'#b07a54', q:'#4e2c22', f:'#d9a078', F:'#f5c8a0', h:'#e8743b', H:'#ffab70', k:'#1c1024', b:'#ffc24a', c:'#ffffff', a:'#8a5ac9', o:'#1c1024', w:'#fff3d6'};
      const cen = p => { const q = quadro(58, 44); q.curva(8, 24, 1, 24, 3, 34, 'h', 4); [[10,-2],[14,1],[26,-1],[30,2]].forEach(([x, d], i) => q.lin(x, 28, x + d, 40, i % 2 ? 'q' : 'p', 3).r(x + d - 1, 40, 4, 2, 'k')); q.el(18, 25, 12, 6.4, 'p').el(29, 24, 5, 6, 'p').vol('p', 'P', 'q').lin(30, 24, 31, 13, 'f', 7).vol('f', 'F', 'f').lin(28, 14, 34, 21, 'a', 2).el(30, 5.4, 5, 4.2, 'h').lin(27, 6, 23, 16, 'h', 4).vol('h', 'H', 'h').el(32.6, 8, 3.8, 3.6, 'f').r(29, 4, 7, 2, 'h').r(29, 5, 2, 3, 'h').r(28, 4, 8, 1, 'b').r(32, 7, 1, 2, 'k').r(35, 7, 1, 2, 'k').r(33, 10, 2, 1, 'q').p(31, 9, 'F');
        if (p === 'A') q.lin(33, 15, 50, 11, 'f', 2).lin(30, 15, 38, 15, 'f', 2).curva(43, 1, 57, 5, 53, 22, 'b', 2).lin(43, 1, 39, 14, 'c').lin(39, 14, 53, 22, 'c').lin(39, 14, 54, 9, 'w').r(54, 8, 2, 2, 'c'); else q.lin(33, 15, 50, 11, 'f', 2).lin(30, 15, 25, 19, 'f', 2).curva(43, 1, 57, 5, 53, 22, 'b', 2).lin(44, 2, 53, 21, 'c'); return bitmap(q.borda('o').rows, cs); };
      const morro = bitmap(quadro(71, 14).el(26, 15, 34, 13, 'm').vol('m', 'M', 'm').rows, {m:'#231650', M:'#5a44a0'}, -22, 20);
      const flecha = bitmap(quadro(13, 9).lin(1, 7, 10, 2, 'w').r(9, 1, 3, 2, 'c').p(1, 6, 'r').p(2, 7, 'r').p(0, 7, 'r').rows, {w:'#fff3d6', c:'#ffffff', r:'#e8743b'});
      const gal = (() => { const r = dado(77); return Array.from({length:240}, () => { const t = r(), x = -130 + t*330, y = -16 + t*34 + (r() + r() - 1)*11; return ret(Math.floor(x), Math.floor(y), 1, 1, r() < .25 ? '#e2d0ff' : '#8a6ad0', (.2 + r()*.45).toFixed(2)); }).join(''); })();
      const alvo = `<g id="cs-alvo" class="cs-pisca8">${bitmap(['...x...','...x...','..xyx..','xxyYyxx','..xyx..','...x...','...x...'], {x:'#ffc24a', y:'#ffe9a8', Y:'#ffffff'}, 60, -6)}</g>`;
      const chuva = Array.from({length:18}, (_, i) => `<g class="cs-ce" opacity="0">${ret(0, 0, 1, 1, '#ffffff')}${ret(1, -1, 1, 1, '#ffc24a')}${ret(2, -2, 1, 1, '#e8743b')}</g>`).join('');
      return gal + estrelado(31, 60, ['#ffffff','#bfa0f0','#ffc24a'], 34) + constel('sagitario', 58, 6, '#ffffff', '#ffc24a') + alvo + serras(39, 9, 33, '#2a1c58', '#4a3690') + chaoLargo(31, 3, '#231650') + morro + tufos(31, ['#3a2a78','#4a3690'], 5, 5) + `<g id="cs-cen" class="spr" data-f="A" style="transform:translate(-3px,-14px)">${['A','B'].map(f => `<g class="c${f}">${cen(f)}</g>`).join('')}</g>` + `<g id="cs-fle" visibility="hidden">${flecha}</g>` + cartinha(0, 0, true) + chuva;
    },
    async abrir({ok, T, brilho, todos}){
      const c = $('cs-cen'), f = $('cs-fle'), e = $('cs-env'), a = $('cs-alvo'), r = dado(3);
      /* puxa a corda, segura a respiração… */
      await ok(anim(c, [{transform:T(-3,-14)},{transform:T(-4,-14)},{transform:T(-3,-14)},{transform:T(-4,-14)}], {duration:900, easing:'steps(4)'})); await wait(350);
      /* …e solta */
      c.dataset.f = 'B'; f.setAttribute('visibility', 'visible'); await ok(anim(f, [{transform:T(42,-7)},{transform:T(56,-7)}], {duration:300, easing:'cubic-bezier(.2,.6,.6,1)'})); f.setAttribute('visibility', 'hidden');
      a.setAttribute('visibility', 'hidden'); brilho(63, -3, ['#ffffff','#ffc24a','#e8743b']); await wait(100); brilho(64, -2, ['#ffe9a8','#bfa0f0']);
      /* a estrela se desfaz em chuva, e a carta desce no meio dela */
      todos('.cs-ce').forEach((p, i) => { const x = 40 + r()*44; anim(p, [{opacity:1, transform:T(63, -3)},{opacity:1, transform:T(x, -10 + r()*8), offset:.3},{opacity:0, transform:T(x - 14, 26)}], {duration:1100 + r()*600, delay:r()*400, easing:'steps(16)'}); });
      e.setAttribute('visibility', 'visible'); await ok(anim(e, [{transform:T(60,-5)},{transform:T(52,-1)},{transform:T(57,6)},{transform:T(48,12)},{transform:T(48,18)}], {duration:1700, easing:'steps(22)'})); acende(todos); brilho(51, 20, ['#ffc24a','#ffffff']); await wait(750);
    }
  },

  /* ♑ um passo firme de cada vez, até o topo */
  capricornio:{
    rotulo:'Incentivar a cabra', dica:'Toque na montanha para a cabra subir.', ceu:true, folga:46,
    desenhar(){
      const cc = {b:'#e9e2d4', B:'#ffffff', s:'#b8ab98', h:'#7a5c40', H:'#b08a62', k:'#1c2026', o:'#23282f', r:'#d9c7a3'};
      const cab = p => { const q = quadro(28, 25), j = p === 'J'; (j ? [[8,-3],[11,-2],[17,3],[20,4]] : [[8,0],[11,0],[17,0],[20,0]]).forEach(([x, d], i) => q.lin(x, 15, x + d, j ? 20 : 22, i % 2 ? 's' : 'b', 2).r(x + d, j ? 20 : 22, 2, 1, 'k')); q.el(13, 13, 7.4, 4, 'b').lin(18, 12, 21, 7, 'b', 4).el(22, 6, 3, 2.6, 'b').r(23, 6, 3, 2, 'b').vol('b', 'B', 's').r(4, 9, 2, 3, 'b').r(24, 9, 1, 3, 's').curva(21, 4, 19, -1, 13, 2, 'h', 2).curva(21, 4, 18, 1, 14, 4, 'H', 1).r(19, 5, 2, 1, 's').p(23, 5, 'k').p(26, 7, 'k'); return bitmap(q.borda('o').rows, cc); };
      /* a montanha: degraus de pedra com neve */
      const deg = [[4,27,20],[18,23,17],[31,19,16],[44,15,17],[56,11,20]], pedra = (() => { const q = quadro(96, 40), R = dado(18); for (let y = 0; y < 40; y++) for (let x = 0; x < 96; x++) { const X = x - 8, Y = y - 6; if (X > 77) { if (Y > 11) q.p(x, y, 'm'); continue; } for (const [a, b, w] of deg) if (X >= a && Y >= b) q.p(x, y, 'm'); } for (let i = 0; i < 46; i++) { const a = 14 + Math.floor(R()*78), b = 18 + Math.floor(R()*21), w = 3 + Math.floor(R()*5); if (q.rows[b][a] === 'm' && q.rows[b - 3][a] === 'm') q.r(a, b, w, 1, 'l').r(a, b, 1, 2, 'l').r(a + w - 1, b + 1, 1, 2, 'e'); } deg.forEach(([a, b, w]) => q.r(a + 8, b + 6, w, 2, 'n').r(a + 9, b + 8, w - 6, 1, 'n').r(a + 8, b + 9, 1, 4, 'l')); q.r(78, 17, 18, 2, 'n'); return bitmap(q.rows, {m:'#4a5462', l:'#6a7686', e:'#39424e', n:'#eef3f8'}, -8, -6); })();
      const flo = caindo(34, 44, (i) => ret(0, 0, i % 3 ? 1 : 2, i % 3 ? 1 : 2, '#eef3f8', .8), 6400);
      const band = ret(70, -2, 1, 13, '#7a5c40') + bitmap(['rrrrr..','rrrrrr.','rrrrr..'], {r:'#c8504a'}, 71, -2);
      return estrelado(41, 55, ['#ffffff','#d9c7a3'], 30) + constel('capricornio', 2, -8, '#ffffff', '#d9c7a3') + serras(51, 21, 30, '#4a5768', '#8a98aa') + serras(33, 12, 31, '#404b5a', '#6f7d8f') + chaoLargo(29, 5, '#dfe7ef') + chaoLargo(29, 1, '#ffffff') + chaoLargo(32, 2, '#a9b8c8') + pedra + ret(86, 12, 330, 22, '#4a5462') + ret(86, 11, 330, 2, '#eef3f8') + band + cartinha(61, 6) + `<g id="cs-cab" class="spr" data-f="A" style="transform:translate(-22px,5px)"><g class="cA">${cab('A')}</g><g class="cB">${cab('J')}</g></g>` + flo;
    },
    async abrir({ok, T, brilho, todos}){
      const c = $('cs-cab'), e = $('cs-env'), pt = [[-22,5],[-6,3],[7,-1],[20,-5],[33,-9]];
      /* sobe degrau por degrau, parando para respirar */
      for (let i = 0; i < 4; i++) { const [a, b] = pt[i], [x, y] = pt[i + 1]; await ok(anim(c, [{transform:T(a, b)},{transform:T(a - 1, b + 1)}], {duration:170, easing:'steps(1)'})); c.dataset.f = 'B'; await ok(anim(c, [{transform:T(a, b)},{transform:T((a + x)/2, Math.min(b, y) - 6)},{transform:T(x, y)}], {duration:430, easing:'steps(9)'})); c.dataset.f = 'A'; await ok(anim(c, [{transform:T(x, y + 1)},{transform:T(x, y)}], {duration:120, easing:'steps(1)'})); await wait(i === 2 ? 480 : 170); }
      /* no topo, a recompensa */
      acende(todos); brilho(64, 8, ['#ffffff','#d9c7a3','#c8504a']); await ok(anim(c, [{transform:T(33,-9)},{transform:T(33,-11)},{transform:T(33,-9)}], {duration:280, iterations:2, easing:'steps(2)'}));
      await ok(anim(e, [{transform:'translate(0,0)'},{transform:'translate(-1px,-3px)'}], {duration:300, easing:'steps(3)'})); await wait(500);
    }
  },

  /* ♒ derrama ideias lá de cima */
  aquario:{
    rotulo:'Virar o jarro', dica:'Toque no jarro para a água cair.', folga:120,
    desenhar(){
      const ca = {f:'#a86a48', F:'#cf9068', h:'#2a4fa0', H:'#5f8ae0', v:'#fffdf4', V:'#ffffff', s:'#c4d6ea', j:'#e0883a', J:'#ffc07a', d:'#a8561c', k:'#1c2444', o:'#1c2f66', a:'#6fd0f0', n:'#e88a7a', g:'#ffd23f'};
      const pes = p => { const q = quadro(40, 34); q.el(13, 24, 9, 7, 'v').r(5, 25, 20, 6, 'v').lin(13, 22, 13, 14, 'v', 8).vol('v', 'V', 's').el(12, 6, 6, 5, 'h').el(8, 10, 3.4, 4, 'h').el(6.6, 14, 2.6, 3, 'h').vol('h', 'H', 'h').el(14.6, 9, 4.2, 3.8, 'f').r(9, 4, 9, 3, 'h').r(9, 6, 2, 4, 'h').r(8, 4, 11, 1, 'g').r(13, 8, 1, 2, 'k').r(17, 8, 1, 2, 'k').p(12, 10, 'n').p(18, 10, 'n').r(14, 11, 2, 1, 'd').r(9, 19, 9, 1, 'g').r(20, 29, 7, 2, 'f');
        if (p === 'A') q.lin(16, 17, 24, 19, 'f', 2).el(27, 20, 5.4, 6, 'j').r(24, 12, 7, 3, 'j').r(23, 11, 9, 2, 'j').vol('j', 'J', 'd').r(23, 18, 9, 1, 'J').r(23, 21, 9, 1, 'd').lin(12, 19, 23, 24, 'f', 2); else q.lin(16, 17, 23, 15, 'f', 2).el(26, 15, 6, 5.4, 'j').lin(29, 16, 34, 18, 'j', 6).vol('j', 'J', 'd').lin(26, 11, 24, 19, 'd', 1).lin(35, 15, 33, 21, 'J', 1).lin(12, 19, 22, 19, 'f', 2); return bitmap(q.borda('o').rows, ca); };
      const nuv = (x, y, w, h) => { const q = quadro(w + 4, h + 6), n = Math.round(w/8); for (let i = 0; i < n; i++) q.el(6 + i*(w - 8)/(n - 1), h - 1 - Math.sin(i/(n - 1)*3.14)*(h*.35), 6.4, h*.42, 'n'); return bitmap(q.r(5, h - 1, w - 6, h*.4 + 1, 'n').vol('n', 'N', 's').rows, {n:'#f4fcff', N:'#ffffff', s:'#b9dcf0'}, x, y); };
      const agua = Array.from({length:16}, (_, i) => `<g class="cs-ag" opacity="0">${ret(49 + Math.round(Math.sin(i*.35)*1), 4 + i*1.7, 6 - (i < 2 ? 2 : 0), 2, '#4f9fe0')}${ret(50 + Math.round(Math.sin(i*.35)*1), 4 + i*1.7, 2, 2, '#c9f0ff')}</g>`).join('');
      const gts = Array.from({length:26}, (_, i) => `<g class="cs-gt" opacity="0">${i % 4 ? ret(0, 0, 1, 1 + i % 2, i % 2 ? '#ffffff' : '#c9f0ff') : bitmap(['.x.','xxx','.x.'], {x:'#fff3b0'})}</g>`).join('');
      const lago = `<g id="cs-lago">${chaoLargo(29, 5, '#4f8fd8')}${chaoLargo(29, 1, '#c9f0ff')}${chaoLargo(32, 2, '#3a72b8')}${repete(13, (x, i) => `<g class="cs-onda" style="--i:${i % 5}">${ret(x + i*5 % 9, 31 + i % 2, 5, 1, '#a6ccf5')}</g>`)}</g>`;
      const ondas = [0,1,2].map(i => `<g class="cs-an" opacity="0">${bitmap(quadro(45, 7).el(22, 3, 8 + i*6, 1.4 + i*.7, 'x').el(22, 3, 6 + i*6, .8 + i*.7, '.').rows, {x:'#e8faff'}, 30, 27)}</g>`).join('');
      return constel('aquario', 57, -10, '#2a4fa0', '#4f8fd8') + nuv(-46, 0, 34, 12) + nuv(94, 3, 36, 12) + nuv(62, 12, 26, 9) + serras(45, 8, 31, '#a9dcec', '#d4f2f8') + lago + nuv(-8, 10, 46, 15) + `<g id="cs-pes" class="spr" data-f="A" style="transform:translate(10px,-14px)">${['A','B'].map(f => `<g class="c${f}">${pes(f)}</g>`).join('')}</g>` + nuv(2, 15, 34, 10) + agua + ondas + cartinha(0, 0, true) + gts;
    },
    async abrir({ok, T, brilho, todos}){
      const p = $('cs-pes'), e = $('cs-env'), a = todos('.cs-ag'), r = dado(2);
      await ok(anim(p, [{transform:T(10,-14)},{transform:T(10,-15)},{transform:T(10,-14)}], {duration:350, easing:'steps(2)'})); await wait(150); p.dataset.f = 'B'; await wait(120);
      /* a água desce em cortina e traz estrelas junto */
      a.forEach((g, i) => anim(g, [{opacity:0},{opacity:1}], {duration:60, delay:i*45, easing:'steps(1)'})); a.forEach((g, i) => anim(g, [{transform:'translateX(0)'},{transform:'translateX(1px)'},{transform:'translateX(0)'}], {duration:240, delay:i*30, iterations:12, easing:'steps(2)'}));
      await wait(700); todos('.cs-an').forEach((o, i) => anim(o, [{opacity:0},{opacity:.9},{opacity:0}], {duration:700, delay:i*180, iterations:4, easing:'steps(4)'}));
      todos('.cs-gt').forEach((g, i) => { const s = i % 2 ? 1 : -1, d = 5 + r()*16; anim(g, [{opacity:1, transform:T(52, 28)},{opacity:1, transform:T(52 + s*d*.6, 16 - r()*8), offset:.45},{opacity:0, transform:T(52 + s*d, 30)}], {duration:650 + r()*300, delay:i*80, easing:'steps(9)'}); });
      await wait(400); e.setAttribute('visibility', 'visible'); await ok(anim(e, [{opacity:1, transform:T(49,2)},{opacity:1, transform:T(49,25)}], {duration:800, easing:'cubic-bezier(.5,0,1,.8)'}));
      p.dataset.f = 'A'; a.forEach((g, i) => anim(g, [{opacity:1},{opacity:0}], {duration:60, delay:i*35, easing:'steps(1)'}));
      await ok(anim(e, [{transform:T(49,25)},{transform:T(45,23)},{transform:T(41,25)},{transform:T(37,24)}], {duration:900, easing:'steps(12)'})); acende(todos); brilho(40, 24, ['#ffffff','#fff3b0','#6fd0f0']); await wait(750);
    }
  },

  /* ♓ dois peixes que nadam para lados opostos, presos pela mesma fita */
  peixes:{
    rotulo:'Chamar os peixes', dica:'Toque na concha no fundo do mar.',
    desenhar(){
      const px = (c, f) => { const q = quadro(30, 20), t = f ? 1 : -1; q.lin(7, 9, 1, 4 + t, 'b', 3).lin(7, 9, 1, 14 + t, 'b', 3).el(4, 9 + t, 1.4, 1.6, '.').lin(13, 5, 9, 1, 'b', 3).lin(13, 5, 18, 2, 'b', 2).el(15, 9, 9, 5, 'a').vol('a', 'A', 'd').lin(14, 14, 11, 17, 'b', 2).lin(14, 10, 11, 12 + t, 'b', 2); for (const [x, y] of [[9,8],[12,6],[12,10],[15,8],[15,12],[18,10]]) q.p(x, y, 'A').p(x + 1, y + 1, 'd'); q.r(20, 6, 3, 3, 'w').r(21, 7, 2, 2, 'k').p(23, 10, 'k').r(19, 10, 2, 1, 'n'); return q.borda('o').rows; };
      const c1 = {a:'#f08aa8', A:'#ffc4d6', d:'#b8567a', b:'#ffd8e4', w:'#ffffff', k:'#1a2a34', n:'#ff6a8a', o:'#4a1c38'}, c2 = {a:'#9f8ae0', A:'#d4c8ff', d:'#6a56a8', b:'#e4dcff', w:'#ffffff', k:'#1a2a34', n:'#e87ab8', o:'#2a1c50'};
      const coral = (x, h, c, l) => { const q = quadro(20, h + 2).r(9, 4, 2, h - 3, 'c').lin(9, h*.6, 4, h*.35, 'c', 2).r(4, 2, 2, h*.35, 'c').lin(10, h*.7, 15, h*.45, 'c', 2).r(14, 4, 2, h*.35, 'c').r(9, 1, 2, 4, 'c').vol('c', 'C', 'c').borda('o'); return bitmap(q.rows, {c, C:l, o:'#123c46'}, x, 29 - h); };
      const alga = (x, h, s) => Array.from({length:h}, (_, k) => `<g class="cs-vento" style="--i:${(k >> 1) % 4}">${ret(x + Math.round(Math.sin(k*.5 + s)*1.4), 28 - k, 2, 1, k % 3 ? '#3f9a7a' : '#6fc89a')}</g>`).join('');
      const luz = [0,1,2,3].map(k => bitmap(quadro(30, 46).lin(22, 0, 6, 45, 'l', 5).rows, {l:'#8fe0e4'}, -14 + k*28, -14)).map((x, i) => `<g class="cs-onda" style="--i:${i}"><g opacity=".22">${x}</g></g>`).join('');
      const bol = Array.from({length:12}, (_, i) => `<g class="cs-bol" style="--i:${i % 6}">${bitmap(i % 2 ? ['.x.','x.x','.x.'] : ['x'], {x:'#d4f7f7'}, -10 + i*9, 6 + i*7 % 18)}</g>`).join('');
      const con = f => { const q = quadro(27, 20); if (f) q.el(13, 8, 11, 7, 'c').vol('c', 'C', 'd').r(0, 11, 27, 9, '.'); q.el(13, 14, 11, 4.4, 'c').vol('c', 'C', 'd'); if (!f) q.el(13, 11, 11, 5.4, 'c').vol('c', 'C', 'd'); for (const k of [-8, -4, 0, 4, 8]) q.lin(13, 17, 13 + k*1.1, f ? 3 : 7, 'd'); if (f) q.el(13, 12, 9, 2, 'i').el(13, 12, 2, 1.8, 'p'); return bitmap(q.borda('o').rows, {c:'#ffd0b8', C:'#fff3ea', d:'#e0967a', i:'#8a4a5e', p:'#ffffff', o:'#5a2c34'}, 26, 14); };
      const fita = Array.from({length:52}, (_, i) => `<g class="cs-ft">${ret(0, 0, 1, 1, i % 6 === 3 ? '#ffffff' : '#f7c6d9')}</g>`).join('');
      return luz + constel('peixes', 58, -9, '#e8faf4', '#f7c6d9') + serras(37, 9, 29, '#1a6270', '#3a8c96') + chaoLargo(27, 7, '#d9c08a') + chaoLargo(27, 1, '#f7e6b8') + chaoLargo(31, 3, '#b0945e') + repete(11, (x, i) => ret(x + i*5 % 7, 29 + i % 3, 3, 1, '#c4a870')) + alga(4, 17, 0) + alga(8, 12, 2) + alga(74, 15, 1) + alga(-16, 14, 1) + alga(94, 16, 2) + coral(62, 13, '#e8706a', '#ffb0a0') + coral(-4, 9, '#f2a04a', '#ffd08a') + coral(-34, 13, '#e8706a', '#ffb0a0') + coral(100, 11, '#b07ad8', '#dcb8f7') + bol
        + `<g id="cs-c0">${con(false)}</g><g id="cs-c1" visibility="hidden">${con(true)}</g>` + `<g id="cs-fita" visibility="hidden">${fita}</g>` + cartinha(0, 0, true)
        + `<g id="cs-p1" class="spr" data-f="A" visibility="hidden">${[0,1].map(f => `<g class="c${'AB'[f]}">${bitmap(px(c1, f), c1, -15, -10)}</g>`).join('')}</g><g id="cs-p2" class="spr" data-f="A" visibility="hidden">${[0,1].map(f => `<g class="c${'AB'[f]}">${bitmap(vira(px(c2, f)), c2, -15, -10)}</g>`).join('')}</g>`;
    },
    async abrir({ok, T, brilho, todos, ciclo, fora}){
      const a = $('cs-p1'), b = $('cs-p2'), e = $('cs-env'), ft = todos('.cs-ft'), N = ft.length;
      /* a fita é redesenhada a cada passo, sempre entre os dois */
      const liga = (x1, y1, x2, y2, folga) => ft.forEach((p, i) => { const t = i/(N - 1); p.setAttribute('transform', `translate(${Math.round(x1 + (x2 - x1)*t)},${Math.round(y1 + (y2 - y1)*t + Math.sin(t*Math.PI)*folga + Math.sin(t*9)*1.2)})`); });
      const passo = async (n, ms, f) => { for (let i = 0; i <= n; i++) { const [x1, y1, x2, y2, g] = f(i/n).map(v => Math.round(v)); a.style.transform = T(x1, y1); b.style.transform = T(x2, y2); liga(x1 - 10, y1, x2 + 10, y2, g); await wait(ms/n); } };
      a.setAttribute('visibility', 'visible'); b.setAttribute('visibility', 'visible'); ciclo(a, ['A','B'], 130); ciclo(b, ['A','B'], 130);
      /* cada um vem de um lado e os dois se cruzam */
      const suave = t => t*t*(3 - 2*t); await passo(34, 1700 + fora*6, t => { const s = suave(t); return [-fora - 16 + (fora + 78)*s, 8 + Math.sin(t*6)*3, 96 + fora - (fora + 78)*s, 2 - Math.sin(t*6)*3, 3]; });
      $('cs-fita').setAttribute('visibility', 'visible'); await passo(8, 500, t => [62 - t*2, 8 - t*4, 18 + t*2, 2 + t*2, 3 + t*9]);
      /* a concha se abre e a fita puxa a carta para cima */
      $('cs-c0').setAttribute('visibility', 'hidden'); $('cs-c1').setAttribute('visibility', 'visible'); brilho(39, 24, ['#ffffff','#f7c6d9','#d4c8ff']); await wait(300); e.setAttribute('visibility', 'visible');
      await passo(16, 1000, t => { e.style.transform = T(37, Math.round(20 - t*12)); return [60 + t*2, 4, 20 - t*2, 4, 14 - t*10]; }); acende(todos); brilho(40, 10, ['#ffffff','#f08aa8','#9f8ae0']);
      await passo(10, 700, t => [62, 4 + Math.sin(t*6)*2, 18, 4 - Math.sin(t*6)*2, 4]); await wait(150);
    }
  }
});

