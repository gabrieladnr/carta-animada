/* ---- Lavanda, para ocasiões especiais: chá, biscoitos e flores ---- */
/* inclina um desenho sem girar os pixels: cada coluna desce um pouco mais do que a anterior */
const inclinar = (rows, k) => { const l = rows[0].length, q = quadro(l, rows.length); rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== '.') q.p(x, y + Math.round((x - l/2)*k), c); })); return q.rows; };
/* haste de lavanda, do pé (x, y) até a ponta: "botao" é a espiga ainda fechada, e "abre" é quanto ela se deita */
const hasteLavanda = (x, y, alt, abre, botao) => { let o = '';
  for (let i = 0; i < alt; i++) { const X = x + Math.round(abre*(i/alt)**1.6), Y = y - i, e = i - Math.round(alt*.5);
    if (e < 0) o += ret(X, Y, 1, 1, '#74895f') + (i % 6 === 4 ? ret(X + (i % 12 === 4 ? 1 : -2), Y - 1, 2, 1, '#8fa57a') : '');
    else if (botao) o += e % 2 ? ret(X, Y, 1, 1, '#8fa57a') : ret(X - 1, Y, 3, 1, '#a99fdd');
    else if (i === alt - 1) o += ret(X, Y, 1, 1, '#c5bdf0');
    else o += e % 3 === 2 ? ret(X, Y, 1, 1, '#5b4d9e') : ret(X - 1 - (e % 3 === 0 && i < alt - 4), Y, 3 + 2*(e % 3 === 0 && i < alt - 4), 1, '#7b6cc4') + ret(X - 1, Y, 1, 1, '#c5bdf0') + ret(X + 1, Y, 1, 1, '#5b4d9e'); }
  return o; };

Object.assign(CENAS, {
  /* Lavanda: o bule serve o chá, o biscoito mergulha e as flores se abrem com a carta no meio */
  chalavanda:{
    rotulo:'Servir o chá de lavanda', dica:'Toque no bule para servir o chá.', folga:100,
    desenhar(){
      const O = '#2f1c16';
      /* fileiras de lavanda ao longe e a mesa com toalha de renda */
      const campo = chaoLargo(15, 10, '#a9b69a') + repete(7, (x, i) => ret(x + 1, 9 + i % 2, 2, 8, '#a99fdd') + ret(x + 1, 8 + i % 2, 1, 2, '#c5bdf0') + ret(x + 4, 12 - i % 2, 2, 7, '#8d7fd0') + ret(x + 4, 11 - i % 2, 1, 2, '#b8aeea') + ret(x + 2, 17, 1, 4, '#8fa57a') + ret(x + 5, 18, 1, 3, '#74895f'));
      const mesa = chaoLargo(24, 10, '#fbfaff') + chaoLargo(24, 1, '#ffffff') + chaoLargo(26, 1, '#cc7742') + repete(8, (x, i) => ret(x, 34, 7, 1, '#fbfaff') + ret(x + 1, 35, 5, 1, '#fbfaff') + ret(x + 3, 34, 1, 1, '#aeb8f0') + (i % 2 ? ret(x + 3, 28, 1, 4, '#8fa57a') + ret(x + 2, 28, 3, 1, '#aeb8f0') + ret(x + 2, 30, 3, 1, '#aeb8f0') : ret(x + 3, 30, 1, 1, '#cdd3f7')));
      /* bule de louça com um raminho pintado; em pé e inclinado */
      const cb = {b:'#fbfaff', B:'#ffffff', s:'#c3c9ee', k:'#cc7742', K:'#e6a277', v:'#7b6cc4', g:'#8fa57a', o:O};
      const bule = quadro(29, 34).lin(18, 20, 25, 13, 'b', 2).lin(18, 21, 25, 14, 'b', 2).r(1, 14, 4, 2, 'b').r(1, 16, 2, 6, 'b').r(1, 21, 4, 2, 'b').el(11, 18.5, 7.4, 6, 'b').r(6, 24, 11, 1, 'b').vol('b', 'B', 's').r(7, 11, 9, 2, 'k').r(7, 11, 7, 1, 'K').r(10, 9, 3, 2, 'k').p(10, 9, 'K').r(6, 25, 11, 1, 'k').r(11, 16, 1, 7, 'g').r(10, 15, 3, 1, 'v').r(10, 17, 3, 1, 'v').p(11, 14, 'v').p(9, 21, 'g').p(13, 20, 'g').borda('o').rows;
      /* xícara de vidro: o chá sobe em quatro alturas */
      const vidro = quadro(22, 15).r(14, 3, 4, 1, 'w').r(17, 4, 1, 4, 'w').r(14, 8, 4, 1, 'w').r(2, 1, 1, 9, 'w').r(13, 1, 1, 9, 'w').r(3, 10, 10, 1, 'w').r(5, 3, 1, 5, 'w').r(1, 12, 15, 1, 'k').r(3, 13, 11, 1, 'k').r(1, 12, 5, 1, 'K').borda('o').r(3, 1, 10, 9, '.').r(5, 3, 1, 4, 'w').r(3, 0, 10, 1, '.');
      const chas = [2, 4, 6, 8].map((h, i) => `<g class="cs-cha n${i}" visibility="hidden">${ret(25, 23 - h, 10, h, '#a08fe0') + ret(25, 23 - h, 10, 1, '#cfc6f5') + ret(33, 24 - h, 2, h - 1, '#8272cc')}</g>`).join('');
      /* biscoitos com flores de lavanda e açúcar */
      const cor = {b:'#e2ad70', B:'#f6d6a4', s:'#b97b3e', v:'#7b6cc4', w:'#fbfaff', p:'#fbfaff', q:'#c3c9ee', k:'#cc7742', o:O};
      const biscoito = bitmap(quadro(12, 12).el(5.5, 5.5, 4.2, 4.2, 'b').vol('b', 'B', 's').p(4, 4, 'v').p(7, 4, 'v').p(5, 7, 'v').p(8, 7, 'v').p(6, 5, 'w').p(3, 6, 'w').borda('o').rows, cor, 0, 0);
      const pilha = quadro(24, 15).r(1, 12, 22, 2, 'p').r(5, 13, 14, 1, 'q').r(1, 12, 22, 1, 'k'); [[1, 9],[12, 9],[6, 6]].forEach(([x, y]) => pilha.r(x + 1, y, 9, 3, 'b').r(x, y + 1, 11, 1, 'b').r(x + 1, y, 9, 1, 'B').r(x + 1, y + 2, 9, 1, 's').p(x + 3, y + 1, 'v').p(x + 7, y + 1, 'v').p(x + 5, y, 'w')); pilha.borda('o');
      /* cachepô de cobre com as hastes; três quadros: em botão, em flor e abertas */
      const pote = bitmap(quadro(21, 13).r(1, 1, 19, 3, 'k').r(2, 4, 17, 6, 'k').r(3, 10, 15, 2, 'k').vol('k', 'K', 'd').r(1, 3, 19, 1, 'd').r(8, 5, 5, 4, 'w').r(9, 6, 3, 1, 'v').r(10, 7, 1, 1, 'g').borda('o').rows, {k:'#cc7742', K:'#e6a277', d:'#a8592b', w:'#fbfaff', v:'#7b6cc4', g:'#8fa57a', o:O}, 39, 14);
      const hastes = [[41,21,-3,-13],[43,26,-2,-11],[45,30,-1,-9],[47,32,-1,-7],[51,32,1,7],[53,30,1,9],[55,26,2,11],[57,21,3,13]];
      const ramo = [[1, .8, 0],[0, 1, 0],[0, 1, 1]].map(([b, k, a], i) => `<g class="cs-ramo r${i}"${i ? ' visibility="hidden"' : ''}>${hastes.map(([x, h, f, g]) => hasteLavanda(x, 15, Math.round(h*k), a ? g : f, b)).join('')}</g>`).join('');
      const vapor = [0, 1].map(i => `<g class="cs-vapor" style="--i:${i}">${ret(28 + i*4, 11 - i, 1, 2, '#ffffff')}${ret(29 + i*4, 9 - i, 1, 2, '#ffffff')}</g>`).join('');
      return campo + mesa + bitmap(pilha.rows, cor, 60, 13) + ramo
        + `<clipPath id="cs-boca"><rect x="0" y="-90" width="100" height="106"/></clipPath><g clip-path="url(#cs-boca)">${cartinha(46, 17, true)}</g>` + pote
        + `<g id="cs-bis" style="transform:translate(66px,9px)">${biscoito}</g>`
        + `<g id="cs-fio" visibility="hidden" style="transform-box:view-box;transform-origin:29px 0px">${ret(28, 0, 2, 22, '#a08fe0')}${ret(28, 0, 1, 22, '#cfc6f5')}</g>`
        + chas + bitmap(vidro.rows, {w:'#ffffff', k:'#cc7742', K:'#e6a277', o:O}, 22, 13) + `<g id="cs-fumaca" visibility="hidden">${vapor}</g>`
        + `<g id="cs-bule" class="spr" data-f="A" style="transform:translate(-5px,1px)"><g class="cA">${bitmap(bule, cb, 0, 0)}</g><g class="cB">${bitmap(inclinar(bule, .42), cb, 0, 0)}</g></g>`
        + Array.from({length:16}, (_, i) => `<g class="cs-pet" opacity="0">${ret(0, 0, i % 3 ? 1 : 2, i % 3 ? 1 : 2, ['#7b6cc4','#c5bdf0','#fbfaff'][i % 3])}</g>`).join('');
    },
    async abrir({ok, T, brilho, todos}){
      const b = $('cs-bule'), f = $('cs-fio'), c = $('cs-bis'), e = $('cs-env'), r = dado(17), cha = todos('.cs-cha'), ramo = todos('.cs-ramo');
      const so = (gs, n) => gs.forEach((g, i) => g.setAttribute('visibility', i === n ? 'visible' : 'hidden'));
      /* o bule sobe, se inclina e serve; o chá sobe na xícara */
      await ok(anim(b, [{transform:T(-5, 1)},{transform:T(-3, -18), offset:.6},{transform:T(3, -19)}], {duration:850, easing:'steps(20)'}));
      b.dataset.f = 'B'; await wait(140); f.setAttribute('visibility', 'visible');
      await ok(anim(f, [{transform:'scaleY(0)'},{transform:'scaleY(1)'}], {duration:300, easing:'steps(8)'}));
      for (let i = 0; i < 4; i++) { so(cha, i); await wait(260); }
      f.style.transformOrigin = '29px 22px'; await ok(anim(f, [{transform:'scaleY(1)'},{transform:'scaleY(0)'}], {duration:220, easing:'steps(6)'})); f.setAttribute('visibility', 'hidden');
      b.dataset.f = 'A'; $('cs-fumaca').setAttribute('visibility', 'visible');
      anim(b, [{transform:T(3, -19)},{transform:T(-3, -18), offset:.35},{transform:T(-5, 1)}], {duration:850, easing:'steps(20)'}); await wait(350);
      /* um biscoito pula do prato e mergulha no chá */
      await ok(anim(c, [{transform:T(66, 9)},{transform:T(63, -9), offset:.2},{transform:T(48, -26), offset:.5},{transform:T(30, -10), offset:.8},{transform:T(24, 11)}], {duration:1150, easing:'steps(28)'}));
      brilho(30, 15, ['#cfc6f5','#a08fe0','#ffffff']);
      await ok(anim(c, [{transform:T(24, 11)},{transform:T(24, 7)},{transform:T(24, 9)}], {duration:320, easing:'steps(5)'})); await wait(220);
      /* o ramo floresce, se abre, e a carta sobe entre as flores */
      so(ramo, 1); brilho(49, -14, ['#7b6cc4','#c5bdf0','#fbfaff']); await wait(520);
      so(ramo, 2); e.setAttribute('visibility', 'visible');
      todos('.cs-pet').forEach((p, i) => { const l = i % 2 ? 1 : -1, x = 49 + l*Math.round(3 + r()*7), y = Math.round(-20 + r()*14), F = x + l*Math.round(4 + r()*14); anim(p, [{opacity:0, transform:T(x, y)},{opacity:1, transform:T(x + l*2, y - 3), offset:.2},{opacity:1, transform:T(F, y + 16), offset:.85},{opacity:0, transform:T(F, y + 19)}], {duration:1500 + r()*500, delay:i*55, easing:'steps(20)'}); });
      await ok(anim(e, [{transform:'translateY(0)'},{transform:'translateY(-25px)', offset:.8},{transform:'translateY(-23px)'}], {duration:1300, easing:'steps(24)'}));
      brilho(49, -4, ['#cc7742','#c5bdf0','#ffffff']); await wait(480);
    }
  }
});
