/* ---- Chuva triste: rua vazia, chuva fina e um barquinho de papel ---- */
Object.assign(CENAS, {
  chuvatriste:{
    rotulo:'Esperar o barquinho de papel', dica:'Toque na água e espere um pouco.',
    desenhar(){
      const r = dado(19);
      /* prédios ao longe, quase todos apagados */
      const longe = repete(19, (x, i) => { const h = 12 + (i*7 % 9), w = 15 + i % 3*2; let o = ret(x, 25 - h, w, h, i % 2 ? '#3a4557' : '#354052') + ret(x, 25 - h, w, 1, '#465268'); for (let a = 0; a < 3; a++) for (let b = 0; b < Math.floor(h/4) - 1; b++) o += ret(x + 3 + a*4, 28 - h + b*4, 2, 2, r() < .07 ? '#c9a86a' : '#2c3546'); return o; });
      const calc = chaoLargo(24, 4, '#56606f') + chaoLargo(24, 1, '#77828f') + repete(12, x => ret(x, 25, 1, 2, '#48515f')) + chaoLargo(27, 1, '#363e4b') + chaoLargo(28, 7, '#2f4a63') + chaoLargo(28, 1, '#4a6a86');
      const agua = repete(13, (x, i) => `<g class="cs-onda" style="--i:${i % 5}">${ret(x + i*5 % 9, 29 + i % 3*2, 5, 1, '#6f93ae')}</g>`);
      const poste = `<g id="cs-luz">${[0,1,2,3,4,5,6,7,8,9].map(k => ret(57 - k, 3 + k*2, 7 + k*2, 2, '#f2d08a', (.3 - k*.022).toFixed(3))).join('')}${ret(46, 24, 29, 3, '#f2d08a', .22)}${ret(50, 28, 21, 4, '#f2d08a', .16)}</g>` + ret(68, -4, 1, 28, '#1d242f') + ret(67, 21, 3, 4, '#1d242f') + ret(61, -4, 8, 1, '#1d242f') + ret(60, -3, 1, 2, '#1d242f') + ret(58, -1, 5, 2, '#1d242f') + ret(59, 1, 3, 1, '#ffe7ad');
      /* banco vazio e árvore sem folhas */
      const q = quadro(26, 14).r(2, 1, 21, 2, 'm').r(2, 4, 21, 2, 'm').r(1, 8, 23, 2, 'm').vol('m', 'M', 'm').r(3, 1, 1, 12, 'f').r(21, 1, 1, 12, 'f').r(2, 10, 2, 3, 'f').r(21, 10, 2, 3, 'f').borda('o');
      const t = arvore(30, 32, 17, 11, 2);
      const gotas = Array.from({length:110}, (_, i) => { const d = Math.round(620 + r()*380); const x = Math.round(-60 + r()*200); return `<g style="transform:translate(${x}px,0)"><g class="${x > 24 && x < 57 ? 'cs-chuva cs-baixa' : 'cs-chuva'}" style="animation-duration:${d}ms;animation-delay:-${Math.round(r()*d)}ms">${ret(0, 0, 1, i % 3 ? 3 : 4, i % 3 ? '#8ea6bb' : '#c4d5e2')}</g></g>`; }).join('');
      const resp = [[4,26],[17,30],[29,25],[39,31],[52,26],[63,30],[75,25],[-9,30],[88,31],[-22,26],[99,26]].map(([x, y], i) => `<g class="cs-resp" style="--i:${i}">${ret(x - 1, y - 1, 1, 1, '#c4d5e2')}${ret(x + 1, y - 1, 1, 1, '#c4d5e2')}${ret(x - 2, y, 1, 1, '#8ea6bb')}${ret(x + 2, y, 1, 1, '#8ea6bb')}</g>`).join('');
      const b = quadro(19, 13); for (let y = 0; y < 7; y++) b.r(9 - Math.round(y*.75), 1 + y, 1 + Math.round(y*.75)*2, 1, 'w').r(9, 1 + y, 1 + Math.round(y*.75), 1, 's'); for (let y = 0; y < 5; y++) b.r(1 + y, 7 + y, 17 - y*2, 1, y ? 'w' : 'W'); b.lin(1, 7, 6, 10, 'W').lin(17, 7, 12, 11, 's').r(9, 8, 1, 4, 's').borda('o');
      const barco = bitmap(b.rows, {w:'#e6ebf0', W:'#ffffff', s:'#b4c0cc', o:'#1d242f'});
      return longe + calc + poste + bitmap(t.rows, {t:'#161c26', g:'#4a566a'}, -10, -7) + bitmap(q.rows, {m:'#5f4a42', M:'#7d655a', f:'#1d242f', o:'#1d242f'}, 14, 12) + agua
        + `<g id="cs-folha" opacity="0">${ret(0, 0, 2, 1, '#a8764a')}${ret(1, 1, 1, 1, '#7d5434')}</g>` + grupo('cs-barco', -40, 18, `<g id="cs-dobra">${barco}</g>`, 'visibility="hidden"') + cartinha(50, 21, true) + resp + gotas + `<g id="cs-lagrima" opacity="0">${ret(0, 0, 1, 2, '#dcebf5')}</g>`;
    },
    async abrir({ok, T, fora}){
      const b = $('cs-barco'), l = $('cs-luz'), e = $('cs-env'), k = [];
      /* a última folha cai devagar */
      anim($('cs-folha'), [{opacity:1, transform:T(12,2)},{opacity:1, transform:T(17,9)},{opacity:1, transform:T(12,15)},{opacity:1, transform:T(16,23)},{opacity:0, transform:T(17,25)}], {duration:2600, easing:'steps(24)'});
      /* a luz do poste falha uma vez */
      anim(l, [{opacity:1},{opacity:.25, offset:.3},{opacity:1, offset:.4},{opacity:.4, offset:.55},{opacity:1}], {duration:900, delay:900, easing:'steps(1)'});
      /* o barquinho vem pela água, balançando */
      b.setAttribute('visibility', 'visible'); const ini = -fora - 20;
      for (let i = 0; i <= 14; i++) k.push({transform:`translate(${Math.round(ini + i/14*(44 - ini))}px,${18 + [0,1,1,0][i % 4]}px)`});
      await ok(anim(b, k, {duration:3600, easing:'cubic-bezier(.3,.3,.6,1)'})); await wait(350);
      /* para embaixo da luz e se desdobra: era a carta */
      const d = $('cs-dobra'); d.style.transformOrigin = '9px 8px';
      await ok(anim(d, [{transform:'scale(1,1)'},{transform:'scale(1,.6)'},{transform:'scale(.7,.4)'}], {duration:450, easing:'steps(4)'}));
      b.setAttribute('visibility', 'hidden'); e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:'translateY(2px)'},{transform:'translateY(0)'}], {duration:300, easing:'steps(2)'}));
      /* uma gota cai em cima dela */
      await ok(anim($('cs-lagrima'), [{opacity:1, transform:T(53,-12)},{opacity:1, transform:T(53,21)}], {duration:420, easing:'cubic-bezier(.6,0,1,1)'})); anim($('cs-lagrima'), [{opacity:0},{opacity:0}], {duration:1});
      await ok(anim(e, [{transform:'translateY(0)'},{transform:'translateY(1px)'},{transform:'translateY(0)'}], {duration:400, easing:'steps(2)'})); await wait(500);
    }
  }
});

