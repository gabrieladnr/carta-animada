/* ==================================================================
   CENAS NOVAS (22/12/2026)
   As cenas de jardim, de bioma e da aba Temas Backlog. Diferente das cenas antigas, todas
   dividem um único <button id="cena-sitio">: cada uma é um item do objeto
   CENAS, com o rótulo, a dica, o desenho e a sequência da animação.
   Para criar outra cena: acrescente um item aqui e uma linha em ANIMS.
   ================================================================== */

/* quadro(): uma folha quadriculada para desenhar por código. Cada letra é uma
   cor da paleta e "." é transparente. No fim, bitmap() transforma em SVG. */
function quadro(w, h){
  const g = Array.from({length:h}, () => Array(w).fill('.'));
  const q = {
    /* um pixel, um retângulo, uma elipse e uma linha */
    p(x, y, c){ x = Math.round(x); y = Math.round(y); if (y >= 0 && y < h && x >= 0 && x < w) g[y][x] = c; return q; },
    r(x, y, l, a, c){ for (let j = 0; j < a; j++) for (let i = 0; i < l; i++) q.p(x + i, y + j, c); return q; },
    el(cx, cy, rx, ry, c){ for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (((x - cx)/(rx + .35))**2 + ((y - cy)/(ry + .35))**2 <= 1) g[y][x] = c; return q; },
    lin(x0, y0, x1, y1, c, e = 1){ const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) q.r(Math.round(x0 + (x1 - x0)*i/n), Math.round(y0 + (y1 - y0)*i/n), e, 1, c); return q; },
    /* curva de A até B passando perto de M */
    curva(ax, ay, mx, my, bx, by, c, e = 1){ for (let i = 0; i <= 40; i++) { const t = i/40, u = 1 - t; q.r(Math.round(u*u*ax + 2*u*t*mx + t*t*bx), Math.round(u*u*ay + 2*u*t*my + t*t*by), e, 1, c); } return q; },
    /* volume: luz na borda de cima e da esquerda, sombra embaixo e à direita */
    vol(c, luz, sombra){ const v = (x, y) => (g[y] || [])[x] || '.', n = g.map(l => l.slice());
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y][x] === c) { if (v(x, y+1) === '.' || v(x+1, y) === '.') n[y][x] = sombra; else if (v(x, y-1) === '.' || v(x-1, y) === '.') n[y][x] = luz; }
      n.forEach((l, y) => g[y] = l); return q; },
    /* contorno de 1 pixel em volta de tudo o que já foi desenhado */
    borda(c){ const n = g.map(l => l.slice());
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y][x] === '.' && [[1,0],[-1,0],[0,1],[0,-1]].some(([a, b]) => { const v = (g[y+b] || [])[x+a]; return v && v !== '.'; })) n[y][x] = c;
      n.forEach((l, y) => g[y] = l); return q; },
    arte(rows, x, y){ rows.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') q.p(x + i, y + j, c); })); return q; },
    get rows(){ return g.map(l => l.join('')); }
  };
  return q;
}
/* atalhos de SVG usados pelas cenas */
const ret = (x, y, w, h, c, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${o == null ? '' : ` opacity="${o}"`}/>`;
const chaoLargo = (y, h, c) => ret(-400, y, 880, h, c);
const repete = (passo, f) => { let o = ''; for (let x = -160; x < 240; x += passo) o += f(x, Math.abs(Math.round(x / passo))); return o; };
const grupo = (id, x, y, dentro, extra = '') => `<g id="${id}" ${extra} style="transform:translate(${x}px,${y}px)">${dentro}</g>`;
const sprite = (id, x, y, quadros, cores, inicial = 'A') => grupo(id, x, y, Object.entries(quadros).map(([f, r]) => `<g class="c${f}">${bitmap(r, cores, 0, 0)}</g>`).join(''), `class="spr" data-f="${inicial}"`);
const cartinha = (x, y, escondida) => `<g id="cs-env"${escondida ? ' visibility="hidden"' : ''}>${envMini(x, y, 'cs-envb').replace(' id="cs-envb"', '')}</g>`;
/* sorteio com semente: parece aleatório, mas o desenho sai sempre igual */
const dado = s => () => (s = (s * 9301 + 49297) % 233280) / 233280;
const tufos = (y, cores, semente, passo = 5) => { const r = dado(semente); return repete(passo, x => { const h = 1 + Math.floor(r()*3), c = cores[Math.floor(r()*cores.length)], d = Math.floor(r()*passo); return ret(x + d, y - h, 1, h, c) + ret(x + d + 1, y - Math.max(1, h - 1), 1, Math.max(1, h - 1), c); }); };

/* ---- desenhos que não mudam entre uma abertura e outra ---- */
const PX = {};
/* Matilde: a mesma do Sítio Tapiti (orelhas, manchas e cores), com o contorno
   de 1 pixel que o guia do Carta animada pede. */
PX.matildeCores = {o:'#4a3828', c:'#ad906b', l:'#c4a985', b:'#987653', r:'#c98f78', k:'#2f2823', n:'#c48d8a', m:'#6f5c46', p:'#d8c4a2'};
function matilde(olho, pulo){
  const q = quadro(17, 24), d = pulo ? 1 : 0;
  q.r(4, 1 + d, 2, 6, 'c').r(10, 1 + d, 2, 6, 'c').r(5, 2 + d, 1, 4, 'r').r(10, 2 + d, 1, 4, 'r');
  q.r(3, 7, 11, 7, 'c').r(3, 7, 11, 1, 'l').r(3, 7, 1, 6, 'l').p(4, 8, 'm').p(9, 8, 'm');
  if (olho) q.r(5, 10, 1, 2, 'k').r(11, 10, 1, 2, 'k'); else q.r(4, 11, 2, 1, 'k').r(11, 11, 2, 1, 'k');
  q.r(8, 12, 1, 1, 'n');
  q.r(4, 14, 9, 6, 'b').r(6, 15, 5, 5, 'p').p(4, 15, 'm').p(12, 17, 'm');
  if (pulo) q.r(2, 19, 3, 2, 'c').r(12, 19, 3, 2, 'c'); else q.r(3, 20, 4, 2, 'c').r(10, 20, 4, 2, 'c');
  q.r(4, 16, 2, 2, 'c').r(11, 16, 2, 2, 'c');
  return q.borda('o').rows;
}
/* flor redonda de n pétalas, usada no canteiro */
function florGrande(r, n){
  const q = quadro(17, 17);
  for (let i = 0; i < n; i++) { const a = i*2*Math.PI/n; q.el(8 + Math.cos(a)*r*.68, 8 + Math.sin(a)*r*.68, r*.2, r*.2, i % 2 ? 'y' : 'Y'); }
  return q.el(8, 8, r*.4, r*.4, 'y').el(8, 8, r*.3, r*.3, 'm').p(7, 7, 'M').borda('o').rows;
}
/* galho seco: divide-se em dois a cada passo; devolve também as pontas,
   que é onde nascem as folhas */
function arvore(w, h, x, semente, grosso){
  const q = quadro(w, h), r = dado(semente), pontas = [];
  const ramo = (x0, y0, ang, tam, e) => {
    const x1 = x0 + Math.cos(ang)*tam, y1 = y0 - Math.sin(ang)*tam;
    q.lin(x0, y0, x1, y1, e > 1 ? 't' : 'g', e);
    if (tam < 3.2) { pontas.push([x1, y1]); return; }
    ramo(x1, y1, ang + .45 + r()*.35, tam*.72, Math.max(1, e - 1)); ramo(x1, y1, ang - .45 - r()*.35, tam*.72, Math.max(1, e - 1));
  };
  ramo(x, h - 1, Math.PI/2 + .08, h*.32, grosso);
  return {rows:q.rows, pontas};
}
/* arco de pixels (o arco-íris), cortado em fatias que aparecem em sequência */
function arcoEmFatias(cx, cy, raio, cores, fatias){
  const f = Array.from({length:fatias}, () => '');
  for (let y = 0; y < cy; y++) for (let x = Math.floor(cx - raio - 1); x <= cx + raio; x++) {
    const d = raio - Math.hypot(x + .5 - cx, y + .5 - cy), i = Math.floor(d);
    if (i < 0 || i >= cores.length) continue;
    f[Math.min(fatias - 1, Math.floor((1 - Math.atan2(cy - y - .5, x + .5 - cx)/Math.PI)*fatias))] += ret(x, y, 1, 1, cores[i]);
  }
  return f.map(s => `<g class="cs-arco" opacity="0">${s}</g>`).join('');
}

const CENAS = {
  /* ---------------- JARDIM ---------------- */
  cafe:{
    rotulo:'Sentir o cheiro do café', dica:'Toque no café para receber a carta.',
    desenhar(){
      const mato = repete(13, (x, i) => { const q = quadro(17, 9).el(8, 6, 8, 5 + i % 2, 'v').vol('v', 'V', 'v'); return bitmap(q.rows, {v:'#8fa97f', V:'#9bb58b'}, x, 12 + i % 3); });
      const grade = chaoLargo(22, 5, '#8fa97f') + repete(5, x => ret(x, 14, 2, 11, '#7c4e33') + ret(x, 14, 1, 11, '#b07a52')) + chaoLargo(12, 2, '#7c4e33') + chaoLargo(12, 1, '#c48e64') + chaoLargo(24, 1, '#7c4e33');
      const piso = chaoLargo(26, 8, '#8a5632') + chaoLargo(26, 1, '#b5784a') + chaoLargo(29, 1, '#6b4026') + repete(16, (x, i) => ret(x + (i % 2)*6, 27, 1, 2, '#6b4026') + ret(x + 8, 30, 1, 4, '#6b4026'));
      const mesa = quadro(42, 11).r(1, 1, 40, 2, 'm').r(19, 3, 4, 6, 'm').r(14, 9, 14, 1, 'm').vol('m', 'l', 's').borda('o');
      const xic = quadro(16, 12).r(3, 2, 9, 6, 'w').r(4, 8, 7, 1, 'w').r(12, 3, 2, 1, 'w').r(13, 4, 1, 2, 'w').r(12, 6, 2, 1, 'w').r(1, 10, 13, 1, 'w').vol('w', 'w', 's').r(4, 2, 7, 1, 'c').r(3, 5, 9, 1, 'a').borda('o');
      const pao = quadro(12, 7).el(3, 3, 2, 1.6, 'p').el(8, 3, 2, 1.6, 'p').el(5.5, 2, 2, 1.6, 'P').r(1, 5, 10, 1, 'w').vol('p', 'P', 'p').borda('o');
      const vapor = [0,1,2].map(i => `<g class="cs-vapor" style="--i:${i}">${[0,1,2,3,4,5].map(j => ret(47 + i*2 + [0,1,1,0,-1,0][(j + i) % 6], 8 - j, 1, 1, '#fffaf0')).join('')}</g>`).join('');
      const vaso = quadro(20, 17).lin(9, 0, 6, 8, 'c').lin(9, 0, 13, 8, 'c').r(5, 8, 9, 4, 't').r(6, 12, 7, 1, 't').vol('t', 'T', 's');
      for (const [mx, my, bx, by] of [[1,3,0,12],[3,5,3,15],[10,3,10,15],[17,5,16,15],[18,3,19,11]]) vaso.curva(9, 8, mx, my, bx, by, 'v').curva(9, 7, mx, my - 1, bx, by - 3, 'V');
      const sombra = `<clipPath id="cs-luzchao"><rect x="20" y="19" width="40" height="2"/><rect x="-160" y="26" width="400" height="8"/></clipPath><g clip-path="url(#cs-luzchao)"><g id="cs-sombra" opacity=".2">${[[-6,28,14,3],[14,30,12,2],[24,19,8,2],[31,27,11,3],[44,19,9,2],[50,29,14,3],[74,27,12,3]].map(([x, y, w, h]) => ret(x, y, w, h, '#1d2a14') + ret(x + 2, y - 1, w - 4, h + 2, '#1d2a14')).join('')}</g></g>`;
      return mato + grade + piso + bitmap(vaso.rows, {c:'#6b4026', t:'#b5784a', T:'#d9a679', s:'#8a5632', v:'#4f7a42', V:'#6f9a58'}, 3, -5)
        + bitmap(mesa.rows, {m:'#a8693f', l:'#cf9566', s:'#7c4a2b', o:'#3b2418'}, 19, 18) + bitmap(pao.rows, {p:'#dba550', P:'#f2cd84', w:'#fbf6ea', o:'#5a3a29'}, 33, 12)
        + bitmap(xic.rows, {w:'#fffaf0', s:'#d9cdb8', c:'#4a2c1a', a:'#4d86a8', o:'#3b2418'}, 44, 7) + vapor + cartinha(24, 14) + sombra
        + grupo('cs-folha', 8, -14, bitmap(['.vV.','vVVV','.vv.'], {v:'#4f7a42', V:'#7fa865'}, 0, 0), 'opacity="0"');
    },
    async abrir({ok, T, brilho, el}){
      /* a fumaça engrossa e a sombra das folhas passa pela mesa */
      el.classList.add('forte');
      anim($('cs-sombra'), [{transform:'translate(0,0)'},{transform:'translate(-9px,1px)', offset:.5},{transform:'translate(2px,0)'}], {duration:5000, easing:'steps(22)'});
      await wait(1100);
      /* uma folha cai devagar, de um lado para o outro, até a carta */
      const f = $('cs-folha'); f.setAttribute('opacity', 1);
      await ok(anim(f, [{transform:T(12,-10)},{transform:T(24,-3), offset:.3},{transform:T(17,4), offset:.6},{transform:T(26,11)}], {duration:2200, easing:'steps(20)'}));
      await wait(350);
      /* a carta leva um sustinho e a folha escorrega */
      anim(f, [{transform:T(26,11)},{transform:T(20,16), offset:.5},{transform:T(16,23)}], {duration:700, easing:'steps(7)'});
      await ok(anim($('cs-env'), [{transform:'translateY(0)'},{transform:'translateY(-3px)'},{transform:'translateY(0)'},{transform:'translateY(-2px)'}], {duration:600, easing:'steps(3)'}));
      brilho(27, 14, ['#fffaf0','#d9a679','#7fa865']); await wait(350);
    }
  },
  broto:{
    rotulo:'Plantar as sementes', dica:'Toque no pacotinho para plantar.',
    desenhar(){
      const cerca = chaoLargo(15, 1, '#d8cfae') + chaoLargo(21, 1, '#d8cfae') + repete(6, x => ret(x, 12, 4, 15, '#d8cfae') + ret(x, 12, 3, 15, '#fbf7e8') + ret(x + 1, 11, 2, 1, '#fbf7e8'));
      const terra = chaoLargo(26, 8, '#6f9150') + chaoLargo(26, 1, '#93b56b') + chaoLargo(30, 4, '#567539') + tufos(26, ['#93b56b','#6f9150','#4f7a3a'], 7);
      const vaso = quadro(28, 15).r(2, 1, 24, 4, 't').r(4, 5, 20, 3, 't').r(5, 8, 18, 3, 't').r(6, 11, 16, 2, 't').vol('t', 'T', 's').r(4, 5, 20, 1, 's').r(3, 1, 22, 1, 'e').r(8, 8, 1, 3, 'T').borda('o');
      const pac = quadro(13, 15).r(1, 2, 11, 12, 'w').r(1, 1, 11, 2, 'k').vol('w', 'w', 's').r(2, 12, 9, 1, 'k').r(6, 6, 1, 4, 'v').r(3, 6, 3, 1, 'v').r(7, 5, 3, 1, 'v').r(4, 5, 1, 1, 'V').r(8, 4, 1, 1, 'V').borda('o');
      const est = [];
      for (let i = 1; i <= 4; i++) { const h = i*3 + 1, q = quadro(17, 16); q.r(8, 15 - h, 1, h, 'v');
        for (let k = 0; k < i; k++) { const y = 13 - k*3, d = k % 2 ? 1 : -1; q.p(8 + d, y, 'v').r(d > 0 ? 10 : 4, y - 1, 3, 1, 'V').r(d > 0 ? 10 : 5, y, 2, 1, 'v').p(d > 0 ? 13 : 3, y - 2, 'V'); }
        q.r(7, 14 - h, 3, 1, 'V'); if (i === 4) q.r(7, 0, 3, 3, 'y').p(8, 0, 'Y').r(7, 3, 3, 1, 'v'); est.push(q.rows); }
      const vc = {v:'#3f6b35', V:'#7fb052', y:'#e3a63a', Y:'#ffd978'};
      const fc = {y:'#e3a63a', Y:'#f7c85c', m:'#8a5230', M:'#b87a4a', o:'#5c3a18'};
      return cerca + terra + bitmap(vaso.rows, {t:'#c46a42', T:'#e59a72', s:'#9a4c2a', e:'#4a2f1e', o:'#4d2415'}, 26, 17)
        + est.map((r, i) => `<g class="cs-est" visibility="hidden">${bitmap(r, vc, 32, 3)}</g>`).join('')
        + cartinha(37, 0, true)
        + `<g id="cs-flor1" visibility="hidden">${bitmap(florGrande(5, 6), fc, 32, -5)}</g><g id="cs-flor2" visibility="hidden">${bitmap(florGrande(8, 8), fc, 32, -5)}</g>`
        + `<g id="cs-sem">${[0,1,2,3].map(i => `<g class="cs-semente" opacity="0">${ret(36 + i*2, 6, 1, 2, '#6b4a26')}</g>`).join('')}</g>`
        + grupo('cs-pac', 9, 13, bitmap(pac.rows, {w:'#f6e7c0', s:'#d8c08a', k:'#3f6b35', v:'#3f6b35', V:'#7fb052', o:'#4a3a22'}, 0, 0))
        + grupo('cs-nuvem', -46, -7, bitmap(NUVEM, {x:'#ffffff'}, 0, 0) + ret(1, 4, 14, 1, '#dfe8e4'))
        + [0,1,2,3,4,5,6,7].map(i => `<g class="cs-pingo" opacity="0">${ret(33 + i*2, -2, 1, 2, '#6fb6cf')}</g>`).join('');
    },
    async abrir({ok, T, brilho, todos}){
      const p = $('cs-pac');
      /* o pacotinho sobe, vira e solta as sementes no vaso */
      await ok(anim(p, [{transform:T(9,13)},{transform:T(20,-1), offset:.6},{transform:'translate(33px,1px) rotate(80deg)'}], {duration:900, easing:'steps(12)'}));
      todos('.cs-semente').forEach((s, i) => anim(s, [{opacity:1, transform:'translateY(4px)'},{opacity:1, transform:'translateY(11px)', offset:.95},{opacity:0, transform:'translateY(11px)'}], {duration:420, delay:i*110, easing:'steps(7)'}));
      await wait(850);
      anim(p, [{transform:'translate(33px,1px) rotate(80deg)'},{transform:'translate(14px,2px) rotate(20deg)', offset:.6},{transform:T(9,13)}], {duration:700, easing:'steps(9)'});
      /* uma nuvenzinha rega */
      await ok(anim($('cs-nuvem'), [{transform:T(-46,-7)},{transform:T(32,-7)}], {duration:900, easing:'steps(26)'}));
      todos('.cs-pingo').forEach((s, i) => anim(s, [{opacity:.9, transform:'translateY(0)'},{opacity:.9, transform:'translateY(18px)'}], {duration:480, delay:(i*5 % 8)*70, iterations:2, easing:'steps(9)'}));
      await wait(1150);
      todos('.cs-pingo').forEach(s => anim(s, [{opacity:0},{opacity:0}], {duration:1}));
      anim($('cs-nuvem'), [{transform:T(32,-7)},{transform:T(130,-9)}], {duration:1500, easing:'steps(34)'});
      /* o broto cresce em quatro passos e a flor abre */
      const est = todos('.cs-est');
      for (let i = 0; i < 4; i++) { if (i) est[i-1].setAttribute('visibility', 'hidden'); est[i].setAttribute('visibility', 'visible'); await wait(330); }
      $('cs-flor1').setAttribute('visibility', 'visible'); await wait(260);
      $('cs-flor1').setAttribute('visibility', 'hidden'); $('cs-flor2').setAttribute('visibility', 'visible');
      brilho(40, 3, ['#f7c85c','#ffffff','#7fb052','#e59a72']); await wait(450);
      /* a carta sai do miolo */
      const e = $('cs-env'); e.parentNode.append(e); e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:'translateY(1px)', opacity:0},{transform:'translateY(-4px)', opacity:1}], {duration:500, easing:'steps(5)'})); await wait(200);
    }
  },
  matilde:{
    rotulo:'Ver quem está atrás da moita', dica:'Toque na moita. Tem alguém ali…',
    desenhar(){
      const fundo = repete(19, (x, i) => ret(x + 6, 4 + i % 3, 3, 24, '#35593f') + bitmap(quadro(27, 14).el(13, 6, 12, 5, 'v').el(7, 8, 6, 4, 'v').el(19, 8, 6, 4, 'v').rows, {v:'#4b7a57'}, x - 5, -3 + i % 3*2));
      const chao = chaoLargo(28, 6, '#5d8a4c') + chaoLargo(28, 1, '#86b369') + tufos(28, ['#86b369','#6f9f58','#4b7540'], 21, 4);
      const m = quadro(40, 17).el(10, 10, 9, 7, 'v').el(20, 8, 11, 7, 'v').el(30, 10, 8, 7, 'v').r(2, 12, 36, 5, 'v').vol('v', 'V', 's');
      const r = dado(31); for (let i = 0; i < 46; i++) { const x = 3 + Math.floor(r()*33), y = 4 + Math.floor(r()*11); if (m.rows[y][x] === 'v' && m.rows[y][x+1] === 'v') m.r(x, y, 2, 1, i % 3 ? 's' : 'V'); }
      for (const [x, y] of [[8,9],[16,5],[24,9],[31,8],[20,12]]) if (m.rows[y][x] !== '.') m.r(x, y, 2, 2, 'f').p(x, y, 'F');
      m.borda('o');
      const F = {A:matilde(true), Z:matilde(false), B:matilde(true, true)};
      return fundo + `<clipPath id="cs-corte"><rect x="-60" y="-30" width="200" height="58"/></clipPath><g clip-path="url(#cs-corte)">${sprite('cs-mat', 31, 32, F, PX.matildeCores)}</g>`
        + chao + grupo('cs-moita', 20, 13, bitmap(m.rows, {v:'#5f9150', V:'#8cbc6c', s:'#44713f', f:'#d98c8c', F:'#f6c2bc', o:'#23402a'}, 0, 0))
        + `<g id="cs-frente" visibility="hidden">${sprite('cs-mat2', 44, 8, F, PX.matildeCores)}</g>` + cartinha(0, 0, true);
    },
    async abrir({ok, T, brilho, ciclo}){
      const a = $('cs-mat'), b = $('cs-mat2'), m = $('cs-moita'), e = $('cs-env');
      const treme = () => anim(m, [{transform:T(20,13)},{transform:T(19,13)},{transform:T(21,13)},{transform:T(20,13)}], {duration:320, easing:'steps(3)'});
      treme(); await wait(380);
      /* primeiro só as orelhas, depois os olhos */
      await ok(anim(a, [{transform:T(31,32)},{transform:T(31,8)}], {duration:450, easing:'steps(6)'})); await wait(450);
      await ok(anim(a, [{transform:T(31,8)},{transform:T(31,2)}], {duration:350, easing:'steps(4)'})); await wait(350);
      a.dataset.f = 'Z'; await wait(130); a.dataset.f = 'A'; await wait(300);
      treme(); await ok(anim(a, [{transform:T(31,2)},{transform:T(31,32)}], {duration:280, easing:'steps(5)'}));
      /* pula por cima da moita com a carta: sobe por trás e desce pela frente */
      const frente = v => { $('cs-frente').setAttribute('visibility', v ? 'visible' : 'hidden'); };
      const salto = (el, x0, y0, x1, y1, ms, easing) => anim(el, [{transform:T(x0, y0)},{transform:T(x1, y1)}], {duration:ms, easing});
      a.dataset.f = 'B'; await ok(salto(a, 31, 26, 38, -7, 260, 'cubic-bezier(.2,.6,.5,1)'));
      b.dataset.f = 'B'; anim(b, [{transform:T(38,-7)},{transform:T(38,-7)}], {duration:1}); frente(true); anim(a, [{transform:T(31,32)},{transform:T(31,32)}], {duration:1});
      e.setAttribute('visibility', 'visible'); salto(e, 43, 8, 49, 23, 260, 'cubic-bezier(.5,0,.8,.5)');
      await ok(salto(b, 38, -7, 44, 8, 260, 'cubic-bezier(.5,0,.8,.5)')); b.dataset.f = 'A'; treme(); await wait(420);
      b.dataset.f = 'Z'; await wait(130); b.dataset.f = 'A'; await wait(250);
      /* deixa a carta no chão e volta para o esconderijo */
      await ok(anim(e, [{transform:T(49,23)},{transform:T(49,25)}], {duration:200, easing:'steps(2)'})); await wait(250);
      b.dataset.f = 'B'; await ok(salto(b, 44, 8, 38, -7, 260, 'cubic-bezier(.2,.6,.5,1)'));
      a.dataset.f = 'B'; frente(false); await ok(salto(a, 38, -7, 31, 32, 300, 'cubic-bezier(.5,0,.8,.5)')); treme(); a.dataset.f = 'A'; await wait(350);
      /* e espia para ver se você achou */
      await ok(anim(a, [{transform:T(31,32)},{transform:T(31,1)}], {duration:420, easing:'steps(6)'}));
      brilho(54, 26, ['#e8b98a','#f3e8d4','#d98c8c','#7fa065']); await wait(420);
      a.dataset.f = 'Z'; await wait(130); a.dataset.f = 'A'; await wait(150);
    }
  },
  banho:{
    rotulo:'Abrir a mangueira', dica:'Toque na mangueira para abrir a água.',
    desenhar(){
      const sebe = repete(11, (x, i) => bitmap(quadro(15, 10).el(7, 6, 7, 5, 'v').vol('v', 'V', 'v').rows, {v:'#2b7f62', V:'#3f9a77'}, x, 17 + i % 2)) + chaoLargo(22, 5, '#2b7f62');
      const grama = chaoLargo(26, 8, '#4fae5c') + chaoLargo(26, 1, '#86d47a') + chaoLargo(31, 3, '#3a8f4b') + tufos(26, ['#86d47a','#4fae5c','#3a8f4b'], 11, 4);
      const flores = [[37,'#ffd23f'],[68,'#ffffff'],[74,'#f2704f'],[-9,'#ffd23f'],[91,'#ffffff']].map(([x, c]) => ret(x + 1, 24, 1, 3, '#2f7f44') + ret(x, 22, 3, 1, c) + ret(x + 1, 21, 1, 3, c) + ret(x + 1, 22, 1, 1, '#8a5a1e')).join('');
      const tor = quadro(12, 16).r(3, 3, 3, 12, 'm').vol('m', 'l', 's').r(4, 5, 5, 2, 'a').r(8, 7, 2, 2, 'a').r(5, 3, 3, 1, 'a').r(6, 4, 1, 1, 'a').p(5, 5, 'A').borda('o');
      const mg = quadro(34, 14).curva(9, 0, 7, 11, 13, 11, 'v', 2).el(13, 10, 6, 2.6, 'v').el(13, 10, 3.4, 1, '.').curva(17, 11, 25, 12, 25, 5, 'v', 2).vol('v', 'V', 's');
      const bico = quadro(9, 9).lin(1, 6, 4, 3, 'y', 3).lin(4, 2, 6, 1, 'Y', 2).borda('o');
      const gota = Array.from({length:30}, (_, i) => `<g class="cs-gota" opacity="0">${ret(0, 0, i % 4 ? 1 : 2, i % 3 ? 1 : 2, i % 3 ? '#a9e4f5' : '#ffffff')}</g>`).join('');
      return sebe + arcoEmFatias(43, 27, 25, ['#f2704f','#ffb03f','#ffe26a','#7ddc8a','#6fc4f0','#b79aea'], 12) + grama + flores
        + bitmap(tor.rows, {m:'#a8744a', l:'#cf9d70', s:'#7c5232', a:'#c9d2d6', A:'#ffffff', o:'#2a2018'}, 3, 11)
        + grupo('cs-mg', 3, 18, bitmap(mg.rows, {v:'#ff9a3d', V:'#ffc27a', s:'#d9722a'}, 0, 0))
        + grupo('cs-bico', 26, 16, bitmap(bico.rows, {y:'#ffd23f', Y:'#fff0a8', o:'#5a3a10'}, 0, 0))
        + `<g id="cs-poca" opacity="0">${ret(51, 28, 14, 1, '#a9e4f5', .8)}${ret(53, 29, 10, 1, '#6fc4f0', .8)}</g><g id="cs-molhada" opacity="0">${cartinha(54, 21)}</g>` + gota;
    },
    async abrir({ok, T, brilho, todos}){
      /* a mangueira fica parada: só a água e o arco-íris se mexem */
      /* cada gota segue o mesmo arco, com um pequeno desvio */
      const gs = todos('.cs-gota').map((g, i) => { const d = (i*7 % 9) - 4, k = [];
        for (let j = 0; j <= 10; j++) { const t = j/10; k.push({opacity:1, transform:T(33 + t*(24 + d), 17 - 62*t*(1 - t) + t*10 + d*t*.3)}); }
        return anim(g, k, {duration:900, delay:i*30, iterations:4, easing:'steps(12)'}); });
      await wait(1000); anim($('cs-poca'), [{opacity:0},{opacity:1}], {duration:900, easing:'steps(4)'});
      /* os respingos revelam a carta aos poucos */
      await ok(anim($('cs-molhada'), [{opacity:0},{opacity:.25},{opacity:.5},{opacity:.75},{opacity:1}], {duration:1500, easing:'steps(4)'}));
      brilho(57, 23, ['#a9e4f5','#ffffff','#6fc4f0']); await wait(700);
      gs.forEach(g => g && g.cancel());
      /* sobra o arco-íris */
      for (const f of todos('.cs-arco')) { anim(f, [{opacity:0},{opacity:.9}], {duration:120, easing:'steps(2)'}); await wait(75); }
      await wait(350);
      await ok(anim($('cs-env'), [{transform:'translateY(0)'},{transform:'translateY(-3px)'},{transform:'translateY(0)'},{transform:'translateY(-2px)'}], {duration:500, easing:'steps(3)'})); await wait(150);
    }
  },

  /* ---------------- CAATINGA ---------------- */
  asabranca:{
    rotulo:'Chamar a asa-branca', dica:'Toque no sertão para chamar a asa-branca.',
    desenhar(){
      const morro = (c, y) => repete(34, (x, i) => bitmap(quadro(41, 12).el(20, 12, 20, 6 + i % 3*2, 'm').rows, {m:c}, x, y));
      const chao = (a, b, c) => chaoLargo(26, 8, a) + chaoLargo(26, 1, b) + repete(9, (x, i) => ret(x, 28 + i % 3, 5, 1, c) + ret(x + 4, 29 + i % 3, 1, 2, c));
      const A = arvore(30, 26, 14, 5, 2), B = arvore(28, 22, 13, 17, 2), P = arvore(20, 13, 9, 9, 1);
      const pos = [[A, -2, 1], [B, 54, 5], [P, 42, 14], [A, -44, 1], [B, 96, 5]];
      const secas = pos.map(([t, x, y]) => bitmap(t.rows, {t:'#8a7b6c', g:'#a39483'}, x, y)).join('');
      const folhas = pos.map(([t, x, y], k) => t.pontas.map(([px, py], i) => { const X = Math.round(x + px), Y = Math.round(y + py), c = ['#5f8a3f','#7fa35a','#a9c784'][(i + k) % 3]; return ret(X - 1, Y - 1, 3, 2, c) + ret(X, Y - 2, 2, 1, '#a9c784') + ret(X - 2, Y, 2, 1, '#5f8a3f'); }).join('')).join('');
      const cacto = quadro(14, 16).r(6, 1, 3, 15, 'c').r(1, 5, 2, 5, 'c').r(3, 8, 3, 2, 'c').r(11, 3, 2, 5, 'c').r(9, 6, 2, 2, 'c').vol('c', 'C', 's').borda('o');
      const pedra = quadro(18, 7).el(8, 6, 8, 5, 'p').vol('p', 'P', 's').borda('o');
      const flor = (x, c) => ret(x, 24, 3, 1, c) + ret(x + 1, 23, 1, 3, c) + ret(x + 1, 24, 1, 1, '#fff2b0') + ret(x + 1, 26, 1, 1, '#587a3b');
      const ac = {o:'#33404f', b:'#8c9fb3', B:'#b4c3d1', d:'#667a90', w:'#ffffff', r:'#b98d92', k:'#20242b', y:'#e8842c', f:'#c9503a'};
      const corpo = q => q.el(9, 8, 6, 3.2, 'b').el(15, 5, 2.6, 2.4, 'b').r(12, 7, 3, 3, 'r').r(1, 7, 4, 2, 'd').r(0, 8, 2, 1, 'w').r(18, 5, 2, 1, 'k').p(16, 4, 'y').r(12, 6, 3, 1, 'B');
      const voa1 = corpo(quadro(22, 17)).lin(6, 0, 9, 7, 'd', 3).lin(7, 1, 10, 6, 'b', 3).lin(8, 3, 10, 6, 'w', 1).borda('o');
      const voa2 = corpo(quadro(22, 17)).lin(6, 8, 4, 14, 'd', 4).lin(7, 8, 6, 12, 'b', 3).lin(7, 9, 6, 12, 'w', 1).borda('o');
      const posa = corpo(quadro(22, 17)).r(4, 7, 7, 3, 'd').r(5, 6, 6, 1, 'B').r(6, 9, 6, 1, 'w').r(9, 12, 1, 2, 'f').r(12, 12, 1, 2, 'f').borda('o');
      const chuva = Array.from({length:44}, (_, i) => `<g class="cs-chuva" opacity="0">${ret(-44 + i*4 - (i % 3), -12 - (i*7 % 9), 1, 3, '#6fa3bf')}</g>`).join('');
      return morro('#d3b282', 16) + `<g id="cs-seca">${chao('#c4935d','#dcb27c','#a87746')}</g>` + `<g id="cs-verde" opacity="0">${morro('#9fb87c', 16)}${chao('#7f9f52','#a9c784','#64843f')}</g>` + secas
        + `<g id="cs-folhas" opacity="0">${folhas}${tufos(26, ['#a9c784','#7fa35a','#587a3b'], 3, 3)}${flor(20,'#d8629a')}${flor(56,'#ffffff')}${flor(75,'#f0b429')}${flor(-8,'#d8629a')}</g>`
        + bitmap(cacto.rows, {c:'#6d8f58', C:'#93b378', s:'#4f6f42', o:'#2f4528'}, 24, 11) + bitmap(pedra.rows, {p:'#a98d70', P:'#c9ae8e', s:'#83694f', o:'#4d3a28'}, 34, 21)
        + sprite('cs-ave', -60, -4, {A:voa1.rows, B:voa2.rows, S:posa.rows}, ac) + cartinha(0, 0, true)
        + grupo('cs-nv1', -90, -12, bitmap(NUVEM.concat(['xxxxxxxxxxxxxxxx']), {x:'#8d99a3'}, 0, 0) + bitmap(NUVEM, {x:'#a9b4bc'}, 12, 1)) + grupo('cs-nv2', 110, -11, bitmap(NUVEM, {x:'#7f8b96'}, 0, 0) + bitmap(NUVEM, {x:'#9aa6af'}, 11, 1)) + chuva;
    },
    async abrir({ok, T, brilho, todos, ciclo}){
      const g = $('cs-ave'), e = $('cs-env'); e.setAttribute('visibility', 'visible');
      const leva = k => k.map(q => ({...q, transform:q.transform + ' translate(18px,6px)'}));
      let c = ciclo(g, ['A','B'], 150);
      const k1 = [{transform:T(-60,-6)},{transform:T(0,1), offset:.6},{transform:T(20,2), offset:.8},{transform:T(33,8)}];
      anim(e, leva(k1), {duration:2100, easing:'cubic-bezier(.2,.4,.5,1)'});
      await ok(anim(g, k1, {duration:2100, easing:'cubic-bezier(.2,.4,.5,1)'}));
      clearInterval(c); g.dataset.f = 'S';
      /* pousa na pedra e solta a carta no chão */
      await ok(anim(e, [{transform:T(51,14)},{transform:T(53,22)}], {duration:260, easing:'steps(4)'})); await wait(200);
      /* fecha o tempo e chove */
      anim($('cs-nv1'), [{transform:T(-90,-12)},{transform:T(8,-12)}], {duration:900, easing:'steps(24)'});
      anim($('cs-nv2'), [{transform:T(110,-11)},{transform:T(46,-11)}], {duration:900, easing:'steps(20)'});
      await wait(750);
      todos('.cs-chuva').forEach((p, i) => anim(p, [{opacity:.85, transform:'translateY(0)'},{opacity:.85, transform:'translate(-3px,38px)'}], {duration:520, delay:(i*5 % 11)*45, iterations:4, easing:'steps(12)'}));
      await wait(450);
      /* o sertão fica verde */
      anim($('cs-verde'), [{opacity:0},{opacity:1}], {duration:1100, easing:'steps(5)'});
      await wait(400);
      await ok(anim($('cs-folhas'), [{opacity:0},{opacity:1}], {duration:900, easing:'steps(4)'}));
      todos('.cs-chuva').forEach(p => anim(p, [{opacity:0},{opacity:0}], {duration:1}));
      anim($('cs-nv1'), [{transform:T(8,-12)},{transform:T(-110,-14)}], {duration:1600, easing:'steps(30)'}); anim($('cs-nv2'), [{transform:T(46,-11)},{transform:T(150,-13)}], {duration:1600, easing:'steps(30)'});
      /* a asa-branca comemora */
      await ok(anim(g, [{transform:T(33,8)},{transform:T(33,6)},{transform:T(33,8)},{transform:T(33,6)},{transform:T(33,8)}], {duration:500, easing:'steps(4)'}));
      brilho(57, 24, ['#a9c784','#ffffff','#d8629a','#f0b429']); await wait(350);
    }
  },
  mandacaru:{
    rotulo:'Ver a flor de mandacaru abrir', dica:'Toque no mandacaru para a flor abrir.', ceu:true,
    desenhar(){
      const serra = repete(40, (x, i) => bitmap(quadro(49, 11).el(24, 11, 24, 6 + i % 2*4, 'm').rows, {m:'#28335c'}, x, 17));
      const chao = chaoLargo(27, 7, '#33406d') + chaoLargo(27, 1, '#53639a') + repete(12, (x, i) => ret(x + i % 5, 29 + i % 3, 4, 1, '#28335c')) + tufos(27, ['#53639a','#46568a'], 13, 9);
      const lua = quadro(19, 19).el(9, 9, 8, 8, 'l').vol('l', 'L', 's').el(6, 6, 1.6, 1.6, 's').el(12, 10, 2.2, 2, 's').el(7, 13, 1.2, 1, 's');
      const m = quadro(34, 24).r(14, 1, 6, 23, 'c').r(4, 5, 4, 9, 'c').r(4, 11, 10, 4, 'c').r(26, 3, 4, 8, 'c').r(20, 8, 10, 4, 'c').vol('c', 'C', 's');
      m.r(16, 2, 1, 21, 's').r(18, 2, 1, 21, 'C').r(6, 6, 1, 7, 's').r(28, 4, 1, 6, 's');
      for (let y = 3; y < 23; y += 4) m.p(14, y, 'e').p(17, y + 1, 'e').p(19, y, 'e'); for (let y = 6; y < 12; y += 3) m.p(5, y, 'e').p(27, y - 1, 'e'); m.borda('o');
      const fl = [];
      fl.push(quadro(19, 12).r(8, 8, 3, 3, 'v').r(8, 6, 3, 2, 'p').p(9, 5, 'p').borda('o'));
      fl.push(quadro(19, 12).r(8, 9, 3, 2, 'v').r(7, 5, 5, 4, 'p').r(8, 4, 3, 5, 'w').p(9, 3, 'w').borda('o'));
      fl.push(quadro(19, 12).r(8, 9, 3, 2, 'v').lin(9, 9, 4, 4, 'p', 2).lin(9, 9, 13, 4, 'p', 2).lin(9, 9, 6, 3, 'w', 3).lin(9, 9, 10, 3, 'w', 3).r(8, 5, 3, 4, 'W').borda('o'));
      const ab = quadro(19, 12).r(8, 9, 3, 2, 'v'); for (const [x, y] of [[1,7],[2,4],[16,4],[17,7]]) ab.lin(9, 9, x, y, 'p', 2); for (const [x, y] of [[3,2],[6,1],[9,1],[12,1],[15,2],[2,6],[16,6]]) ab.lin(9, 9, x, y, x % 2 ? 'w' : 'W', 2); ab.el(9.5, 6, 3, 2, 'y').r(8, 5, 1, 1, 'Y').r(11, 6, 1, 1, 'Y').borda('o'); fl.push(ab);
      const mp = {o:'#141d30', e:'#dfe8c8', c:'#5f8060', C:'#8fb08a', s:'#43614a'}, fp = {o:'#4a3a5a', v:'#6f8f6a', p:'#d8a7b8', w:'#fffaf0', W:'#f0e6da', y:'#f3cf6a', Y:'#fff0b8'};
      const mar = {A:["w...w","ww.ww",".wkw.","..k.."], B:[".....","..k..",".wkw.","ww.ww"]};
      return `<g class="cs-luar" opacity=".10">${bitmap(quadro(35, 35).el(17, 17, 16, 16, 'h').rows, {h:'#fff3c8'}, 53, -14)}</g>` + bitmap(lua.rows, {l:'#f6edcf', L:'#fffbe8', s:'#dccfa6'}, 61, -6)
        + serra + chao + bitmap(m.rows, mp, 23, 6) + `<g id="cs-halo" opacity="0">${bitmap(quadro(37, 25).el(18, 12, 18, 12, 'h').rows, {h:'#fff3c8'}, 22, -10)}</g>`
        + fl.map((f, i) => `<g class="cs-est"${i ? ' visibility="hidden"' : ''}>${bitmap(f.rows, fp, 31, -4)}</g>`).join('') + cartinha(37, -2, true) + sprite('cs-mar', -20, 0, mar, {w:'#e9e2c8', k:'#8a7a5a'});
    },
    async abrir({ok, T, brilho, todos, ciclo}){
      const mar = $('cs-mar'); ciclo(mar, ['A','B'], 120);
      /* uma mariposa chega para polinizar, como na natureza */
      anim(mar, [{transform:T(-20,2)},{transform:T(6,-3), offset:.25},{transform:T(18,6), offset:.45},{transform:T(28,-5), offset:.65},{transform:T(52,-6), offset:.82},{transform:T(56,2)}], {duration:4600, easing:'steps(60)'});
      await wait(900);
      const est = todos('.cs-est');
      anim($('cs-halo'), [{opacity:0},{opacity:.2}], {duration:2400, easing:'steps(6)'});
      for (let i = 1; i < est.length; i++) { await ok(anim(est[i-1], [{transform:'translateY(0)'},{transform:'translateY(-1px)'},{transform:'translateY(0)'}], {duration:260, easing:'steps(2)'})); est[i-1].setAttribute('visibility', 'hidden'); est[i].setAttribute('visibility', 'visible'); await wait(430); }
      brilho(40, 2, ['#fffaf0','#d8a7b8','#f3cf6a']); await wait(400);
      const e = $('cs-env'); e.setAttribute('visibility', 'visible');
      await ok(anim(e, [{transform:'translateY(3px)', opacity:0},{transform:'translateY(-4px)', opacity:1}], {duration:800, easing:'steps(7)'})); await wait(300);
    }
  },

  /* ---------------- CERRADO ---------------- */
  ipe:{
    rotulo:'Chamar o vento no ipê', dica:'Toque no ipê para o vento passar.',
    desenhar(){
      const chapada = repete(54, (x, i) => { const q = quadro(47, 14).r(8, 2 + i % 2*2, 30, 12, 'm').r(5, 6, 36, 8, 'm').r(2, 10, 43, 4, 'm').vol('m', 'M', 'm'); return bitmap(q.rows, {m:'#a24c2c', M:'#b9603c'}, x, 13); });
      const chao = chaoLargo(26, 8, '#b5673a') + chaoLargo(26, 1, '#d98f55') + chaoLargo(31, 3, '#94502c') + tufos(27, ['#e0b45a','#c9963f','#f0cf7e'], 5, 3);
      const t = quadro(46, 36).curva(22, 35, 18, 27, 23, 20, 't', 4).curva(23, 22, 14, 18, 9, 11, 't', 2).curva(24, 22, 33, 18, 37, 11, 't', 2).lin(24, 21, 23, 9, 't', 2).vol('t', 'T', 's').r(19, 34, 9, 2, 't');
      const copa = quadro(46, 24); for (const [x, y, a, b] of [[10,12,9,6],[22,7,11,6],[35,11,9,6],[16,15,7,4],[29,15,8,4]]) copa.el(x, y, a, b, 'y'); copa.vol('y', 'Y', 's');
      const r = dado(77); for (let i = 0; i < 110; i++) { const x = Math.floor(r()*43), y = 2 + Math.floor(r()*17), L = copa.rows; if (L[y][x] === 'y' && L[y+1][x] !== '.' && L[y][x+1] === 'y') copa.r(x, y, 2, 1, i % 5 < 2 ? 's' : 'Y'); } copa.borda('o');
      const monte = [quadro(20, 8).el(9, 7, 6, 2, 'y').rows, quadro(20, 8).el(9, 7, 7, 4, 'y').vol('y', 'Y', 's').rows, quadro(20, 8).el(9, 7, 9, 6, 'y').vol('y', 'Y', 's').r(5, 4, 2, 1, 's').r(11, 3, 2, 1, 'Y').r(8, 5, 2, 1, 's').r(13, 6, 2, 1, 's').rows];
      const cy = {y:'#f2b90f', Y:'#ffdd66', s:'#cf9400', o:'#8a5a08'};
      const pet = Array.from({length:40}, (_, i) => `<g class="cs-pet" opacity="0">${ret(0, 0, 2, 1, i % 3 ? '#f2b90f' : '#ffdd66')}${i % 2 ? ret(1, 1, 1, 1, '#cf9400') : ''}</g>`).join('');
      const caidas = [47,52,58,67,71,75,81,88].map((x, i) => ret(x, 26 + i % 3, 2, 1, i % 2 ? '#f2b90f' : '#ffdd66')).join('');
      return chapada + chao + bitmap(t.rows, {t:'#6b4632', T:'#8f6446', s:'#4a2e20'}, 42, -8) + caidas + grupo('cs-copa', 41, -4, bitmap(copa.rows, cy, 0, 0))
        + cartinha(20, 23) + monte.map(m => `<g class="cs-monte" visibility="hidden">${bitmap(m, cy, 14, 21)}</g>`).join('') + pet;
    },
    async abrir({ok, T, brilho, todos}){
      const ps = todos('.cs-pet'), mt = todos('.cs-monte'), r = dado(19);
      anim($('cs-copa'), [{transform:T(41,-4)},{transform:T(40,-4)},{transform:T(39,-4)},{transform:T(40,-4)},{transform:T(41,-4)}], {duration:800, iterations:5, easing:'steps(4)'});
      await wait(400);
      /* o vento solta as flores, que caem sobre a carta */
      ps.forEach((p, i) => { const x = 44 + r()*38, y = 1 + r()*12, fx = 15 + r()*15; anim(p, [{opacity:1, transform:T(x, y)},{opacity:1, transform:T((x + fx)/2 + 5, y + 9), offset:.5},{opacity:1, transform:T(fx, 25), offset:.95},{opacity:0, transform:T(fx, 25)}], {duration:1100 + r()*500, delay:i*45, easing:'steps(14)'}); });
      for (let i = 0; i < 3; i++) { await wait(650); if (i) mt[i-1].setAttribute('visibility', 'hidden'); mt[i].setAttribute('visibility', 'visible'); }
      await wait(1050);
      /* uma rajada mais forte espalha tudo */
      const b = [22, 25]; $('cs-env').setAttribute('visibility', 'visible');
      mt[2].setAttribute('visibility', 'hidden');
      ps.forEach((p, i) => { const x = 15 + r()*16, y = 21 + r()*6; anim(p, [{opacity:1, transform:T(x, y)},{opacity:1, transform:T(x - 20 - r()*20, y - 10 - r()*12), offset:.45},{opacity:1, transform:T(-60 - r()*60, y - 14 + r()*20)}], {duration:900 + r()*500, delay:i*8, easing:'steps(16)'}); });
      anim($('cs-env'), [{transform:'translateY(0)'},{transform:'translateY(-6px)'},{transform:'translateY(-4px)'}], {duration:700, easing:'steps(6)'});
      brilho(b[0], b[1] - 4, ['#ffdd66','#f2b90f','#fff4d1']); await wait(950);
    }
  },
  cupinzeiro:{
    rotulo:'Acender o cupinzeiro', dica:'Toque no cupinzeiro para ele acender.', ceu:true,
    desenhar(){
      const longe = repete(37, (x, i) => bitmap(quadro(17, 12).el(8, 12, 4 + i % 3, 7 + i % 2*3, 'm').rows, {m:'#43282a'}, x, 16));
      const chao = chaoLargo(27, 7, '#4a2e28') + chaoLargo(27, 1, '#6b443a') + tufos(27, ['#7d5a3e','#5f4033','#92704a'], 15, 3);
      const m = quadro(38, 28).el(18, 27, 16, 9, 'm').el(16, 18, 10, 9, 'm').el(19, 11, 7, 9, 'm').el(26, 19, 6, 8, 'm').el(10, 22, 6, 7, 'm').vol('m', 'M', 's');
      const r = dado(41), L = m.rows; for (let i = 0; i < 80; i++) { const x = 3 + Math.floor(r()*31), y = 4 + Math.floor(r()*22); if (L[y][x] === 'm' && (L[y][x+1] === 'm')) m.r(x, y, 2, 1, x > 19 || i % 4 === 0 ? 's' : 'M'); } m.borda('o');
      /* larvas de vaga-lume: pontinhos espalhados pela superfície */
      const luzes = [], R = dado(63); let voltas = 0;
      while (luzes.length < 30 && voltas++ < 900) { const x = 3 + Math.floor(R()*32), y = 4 + Math.floor(R()*22); if ('mMs'.includes(L[y][x]) && 'mMs'.includes(L[y][x+1] || '.') && luzes.every(([a, b]) => Math.hypot(a - x, b - y) > 3)) luzes.push([x, y]); }
      const pontos = luzes.map(([x, y]) => `<g class="cs-luz" opacity="0">${ret(x + 20, y, 3, 3, '#b8e986', .28)}${ret(x + 21, y + 1, 1, 1, '#eaffc8')}</g>`).join('');
      const vaga = [[10,8],[66,4],[73,15],[4,18],[58,-3],[20,0]].map(([x, y], i) => `<g class="cs-vaga" style="--i:${i}">${ret(x - 1, y - 1, 3, 3, '#b8e986', .22)}${ret(x, y, 1, 1, '#eaffc8')}</g>`).join('');
      return longe + `<g id="cs-halo" opacity="0">${bitmap(quadro(61, 39).el(30, 20, 30, 19, 'h').rows, {h:'#b8e986'}, 9, -5)}</g>` + chao + bitmap(m.rows, {m:'#7a4a35', M:'#a06a4e', s:'#54301f', o:'#1c0f0e'}, 20, 1)
        + pontos + cartinha(36, 25).replace('<g id="cs-env">', `<g id="cs-env"><g id="cs-aura" opacity="0">${ret(35, 25, 9, 5, '#b8e986')}${ret(36, 24, 7, 7, '#b8e986')}</g>`) + `<g id="cs-escuro">${ret(36, 25, 7, 5, '#1c1012', .78)}</g>` + vaga;
    },
    async abrir({ok, brilho, todos}){
      const l = todos('.cs-luz').sort((a, b) => +b.firstChild.getAttribute('y') - +a.firstChild.getAttribute('y'));
      anim($('cs-halo'), [{opacity:0},{opacity:.12}], {duration:3000, easing:'steps(6)'});
      anim($('cs-escuro'), [{opacity:1},{opacity:0}], {duration:2800, delay:500, easing:'steps(6)'});
      /* acende de baixo para cima, cada vez mais rápido */
      for (let i = 0; i < l.length; i++) { anim(l[i], [{opacity:0},{opacity:1}], {duration:260, easing:'steps(3)'}); await wait(170 - i*3.4); }
      /* as luzes piscam juntas, como se respirassem */
      for (let k = 0; k < 2; k++) { l.forEach(x => anim(x, [{opacity:1},{opacity:.35},{opacity:1}], {duration:560, easing:'steps(4)'})); await wait(580); }
      anim($('cs-aura'), [{opacity:0},{opacity:1}], {duration:400, easing:'steps(3)'});
      brilho(39, 26, ['#b8e986','#eaffc8','#e0c27a']);
      await ok(anim($('cs-env'), [{transform:'translateY(0)'},{transform:'translateY(-5px)'}], {duration:600, easing:'steps(5)'})); await wait(250);
    }
  },

  /* ---------------- MATA ATLÂNTICA ---------------- */
  bromelia:{
    rotulo:'Abrir a neblina', dica:'Toque na neblina para ela se abrir.',
    desenhar(){
      const troncos = repete(23, (x, i) => ret(x + 4 + i % 4, -140, 4 + i % 3, 168, i % 2 ? '#7da093' : '#86a99b')) + repete(29, (x, i) => bitmap(quadro(25, 13).el(12, 6, 12, 6, 'v').rows, {v:'#7b9f8f'}, x, -9 + i % 3*2));
      const cipo = [-34,-12,14,63,92,110].map((x, i) => { let o = ''; for (let y = -22; y < 4 + i*3 % 11; y++) o += ret(x + Math.round(Math.sin(y/3 + i)), y, 1, 1, '#4f7a66') + (y % 5 === 0 ? ret(x + (y % 2 ? 1 : -2), y, 2, 1, '#5f8f76') : ''); return o; }).join('');
      const galho = chaoLargo(25, 7, '#5a4434') + chaoLargo(25, 1, '#7d6049') + chaoLargo(30, 2, '#412f24') + repete(7, (x, i) => ret(x, 27 + i % 3, 4, 1, '#412f24')) + repete(6, (x, i) => bitmap(quadro(9, 5).el(4, 3, 3 + i % 2, 1 + i % 3, 'v').vol('v', 'V', 'v').rows, {v:'#4f7f45', V:'#83ad5e'}, x, 21 + i % 2));
      const b = quadro(48, 27);
      for (const [mx, my, x, y, c] of [[8,8,0,17,'s'],[38,8,46,17,'s'],[8,2,3,9,'v'],[38,2,43,9,'v'],[14,2,9,2,'s'],[32,2,37,2,'s'],[12,12,3,23,'v'],[35,12,43,23,'v']]) b.curva(23, 25, mx, my, x, y, c, 3).curva(23, 24, mx, my - 1, x, y - 1, 'V', 1);
      for (const [x, y] of [[15,9],[31,9],[18,5],[28,5],[23,3]]) b.curva(23, 22, (23 + x)/2, y + 6, x, y, 'p', 3).curva(23, 21, (23 + x)/2, y + 5, x, y, 'P', 1);
      for (const [x, y] of [[20,10],[27,10],[24,7],[22,14],[26,14]]) b.r(x, y, 2, 2, 'r').p(x, y, 'R'); b.borda('o');
      /* tangará-dançador: corpo azul, coroa vermelha, asas e cabeça pretas */
      const tc = {o:'#0d1322', b:'#3f7fd0', B:'#86b8f2', s:'#2a5a9e', k:'#1c2434', r:'#e2392a', R:'#ff7a62', e:'#d8c9a0', w:'#ffffff', a:'#3a4560', f:'#c98a5a'};
      const corpo = q => q.r(1, 10, 6, 1, 's').r(3, 9, 4, 1, 'k').el(9.5, 8.5, 4.6, 3, 'b').vol('b', 'B', 's').el(14, 5.5, 2.4, 2.4, 'k').r(12, 3, 4, 1, 'r').r(13, 2, 3, 1, 'r').p(13, 2, 'R').r(17, 6, 2, 1, 'e').p(15, 5, 'w');
      const tq = {A:corpo(quadro(21, 16)).lin(8, 7, 5, 1, 'k', 4).lin(9, 6, 6, 2, 'a', 1).borda('o').rows, B:corpo(quadro(21, 16)).lin(8, 8, 5, 13, 'k', 4).lin(8, 9, 6, 12, 'a', 1).borda('o').rows, S:corpo(quadro(21, 16)).r(5, 7, 7, 3, 'k').r(6, 7, 5, 1, 'a').r(9, 12, 1, 2, 'f').r(12, 12, 1, 2, 'f').borda('o').rows};
      const nev = (id, y, x, op) => `<g id="${id}" opacity="${op}">${chaoLargo(y + 4, 9, '#eaf1ea')}${repete(28, (a, i) => bitmap(quadro(37, 14).el(18, 7, 18, 5 + i % 2, 'n').rows, {n:'#eaf1ea'}, a + x, y + i % 2))}</g>`;
      return troncos + cipo + galho + bitmap(b.rows, {v:'#3f7a5a', V:'#6fae7c', s:'#2d5f49', p:'#d94f70', P:'#f08ca2', r:'#6a4a94', R:'#a88ad0', o:'#1f3a30'}, 16, 1)
        + `<g id="cs-pouso" visibility="hidden">${envMini(37, 2, 'x').replace(' id="x"', '')}</g>`
        + `<g id="cs-bf" class="spr" data-f="A" style="transform:translate(-40px,-4px)">${['A','B','S'].map(f => `<g class="c${f}">${bitmap(tq[f], tc, 0, 0)}</g>`).join('')}<g id="cs-bico">${envMini(16, 7, 'x').replace(' id="x"', '')}</g></g>`
        + nev('cs-n1', -4, 0, .7) + nev('cs-n2', 5, 9, .7) + nev('cs-n3', 13, -5, .75);
    },
    async abrir({ok, T, brilho, ciclo}){
      const x = ['cs-n1','cs-n2','cs-n3'];
      /* a neblina se abre em camadas, para lados diferentes */
      x.forEach((k, i) => { const o = [.7,.7,.75][i]; anim($(k), [{transform:'translateX(0)', opacity:o},{transform:`translateX(${i % 2 ? -46 : 46}px)`, opacity:i === 2 ? .22 : 0}], {duration:2200 + i*200, easing:'steps(26)'}); });
      await wait(1500);
      const g = $('cs-bf'); let c = ciclo(g, ['A','B'], 110);
      await ok(anim(g, [{transform:T(-40,-4)},{transform:T(2,0), offset:.5},{transform:T(12,-9), offset:.8},{transform:T(21,-7)}], {duration:1300, easing:'cubic-bezier(.3,.5,.4,1)'}));
      await ok(anim(g, [{transform:T(21,-7)},{transform:T(21,-5)}], {duration:250, easing:'steps(2)'}));
      /* deixa a carta no miolo da bromélia e pousa numa folha */
      $('cs-bico').setAttribute('visibility', 'hidden'); $('cs-pouso').setAttribute('visibility', 'visible'); $('cs-pouso').id = 'cs-env';
      const V = (x, y) => T(x + 21, y, -1, 1); /* virado para a esquerda, para nunca voar de costas */
      await ok(anim(g, [{transform:V(21,-5)},{transform:V(8,-10)},{transform:V(6,-9)}], {duration:500, easing:'steps(7)'}));
      clearInterval(c); g.dataset.f = 'S'; await wait(200);
      /* o tangará-dançador faz jus ao nome: três pulinhos no lugar */
      for (let i = 0; i < 3; i++) { c = ciclo(g, ['A','B'], 60); g.dataset.f = 'A'; await ok(anim(g, [{transform:V(6,-9)},{transform:V(4,-14), offset:.5},{transform:V(6,-9)}], {duration:300, easing:'steps(6)'})); clearInterval(c); g.dataset.f = 'S'; await wait(80); }
      brilho(40, 4, ['#f08ca2','#ffffff','#86b8f2','#e2392a']); await wait(150);
      ciclo(g, ['A','B'], 90); anim(g, [{transform:V(6,-9)},{transform:V(-4,-13), offset:.3},{transform:V(-90,-26)}], {duration:900, easing:'ease-in'});
      await wait(350);
    }
  },
  cogumelos:{
    rotulo:'Acender os cogumelos', dica:'Toque nos cogumelos para seguir a luz.',
    desenhar(){
      const troncos = repete(21, (x, i) => ret(x + i % 5, -140, 5 + i % 4, 168, '#163127') + ret(x + i % 5, -140, 1, 168, '#1d3e31'));
      const chao = chaoLargo(27, 7, '#1c3d2f') + chaoLargo(27, 1, '#31614a') + tufos(27, ['#31614a','#275240','#3c6f56'], 9, 4);
      const cog = (w, h) => { const q = quadro(w*2 + 5, h + 3), c = w + 2, a = Math.max(3, Math.round(h*.55)); q.r(c - (w > 4 ? 1 : 0), a, w > 4 ? 3 : 1, h + 1 - a, 'h'); for (let y = 0; y < a; y++) { const l = Math.round(w*Math.sqrt(1 - ((a - 1 - y)/a)**2)); q.r(c - l, y + 1, l*2 + 1, 1, 'c'); } q.vol('c', 'C', 's'); q.r(c - w + 1, a, w*2 - 1, 1, 'g'); if (w > 2) q.r(c - Math.round(w*.4), 2, 2, 1, 'b'); if (w > 4) q.r(c + 2, 3, 2, 2, 'b').r(c - 4, Math.max(3, a - 3), 2, 1, 'b'); return q.borda('o').rows; };
      const ap = {c:'#35594a', C:'#456d5b', s:'#284539', h:'#5c7a6c', g:'#284539', b:'#5c7a6c', o:'#0c1a14'}, ac = {c:'#5fd6a3', C:'#a9f7d3', s:'#38a87c', h:'#dffbee', g:'#c8fbe3', b:'#ffffff', o:'#0f3a2a'};
      const lista = [[-8,2,5],[1,3,7],[11,2,6],[19,4,9],[30,3,7],[39,4,10],[50,3,8],[63,8,17]];
      const tudo = lista.map(([x, w, h]) => { const y = 28 - h, X = x - w - 2, r = cog(w, h), k = w*2 + 7; return bitmap(r, ap, X, y) + `<g class="cs-cog" opacity="0"><g opacity=".16">${bitmap(quadro(k*2 + 1, k*2 + 1).el(k, k, k, k*.85, 'h').rows, {h:'#8ff0c0'}, x - k, y + Math.round(h*.3) - k)}</g>${bitmap(r, ac, X, y)}</g>`; }).join('');
      const esp = Array.from({length:12}, (_, i) => `<g class="cs-esporo" opacity="0">${ret(54 + i*13 % 19, 8 + i % 4, 1, 1, i % 2 ? '#c8fbe3' : '#8ff0c0')}</g>`).join('');
      return troncos + chao + tudo + cartinha(60, 7) + `<g id="cs-escuro">${ret(60, 7, 7, 5, '#10241c', .72)}</g>` + esp;
    },
    async abrir({ok, brilho, todos}){
      const c = todos('.cs-cog');
      /* a luz anda de um cogumelo ao outro até chegar na carta */
      for (let i = 0; i < c.length; i++) { anim(c[i], [{opacity:0},{opacity:.6},{opacity:.35},{opacity:1}], {duration:420, easing:'steps(4)'}); await wait(i === c.length - 1 ? 200 : 390); }
      anim($('cs-escuro'), [{opacity:1},{opacity:0}], {duration:500, easing:'steps(4)'});
      todos('.cs-esporo').forEach((e, i) => anim(e, [{opacity:0, transform:'translateY(4px)'},{opacity:1, offset:.3},{opacity:0, transform:`translate(${i % 3 - 1}px,-16px)`}], {duration:1500, delay:i*90, easing:'steps(14)'}));
      await wait(900); brilho(63, 9, ['#8ff0c0','#c7b5e8','#ffffff']);
      await ok(anim($('cs-env'), [{transform:'translateY(0)'},{transform:'translateY(-5px)'},{transform:'translateY(-4px)'}], {duration:700, easing:'steps(6)'})); await wait(300);
    }
  }
};

/* Mostra e desenha a cena do Sítio escolhida (ou esconde o botão). É chamada
   por aplicar(), a cada escolha, e por fechar(), para voltar ao início. */
function desenharCenaSitio(){
  const cena = CENAS[C.anim], bt = $('cena-sitio'), n = $('noite');
  bt.hidden = !cena; bt.className = 'gato cena'; bt.style.marginTop = cena && cena.folga ? cena.folga + 'px' : ''; n.classList.toggle('ceu', !!(cena && cena.ceu));
  $('sv-cena-sitio').innerHTML = cena ? cena.desenhar() : '';
  if (cena) { bt.setAttribute('aria-label', cena.rotulo); $('hint').textContent = cena.dica; }
}
/* Roda a sequência da cena e entrega o envelope para voarEnvelope(). */
async function abrirCenaSitio(ferramentas){
  const bt = $('cena-sitio'), sv = $('sv-cena-sitio'); bt.classList.add('used');
  const brilho = (x, y, cores) => { const b = sv.getBoundingClientRect(), u = b.width/80; faiscas(b.left + x*u, b.top + y*u, cores); };
  await CENAS[C.anim].abrir({...ferramentas, brilho, el:bt, todos:s => [...sv.querySelectorAll(s)]});
  const e = $('cs-env'), r = e.getBoundingClientRect(); e.setAttribute('visibility', 'hidden');
  const env = await voarEnvelope(r, false);
  bt.classList.add('dim');
  return env;
}

