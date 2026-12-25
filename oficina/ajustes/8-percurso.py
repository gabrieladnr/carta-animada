# 8. Percurso pelos temas: mostra em sequência a animação e o modelo da carta de cada tema
# (aplicado pelo montar.py, por cima dos outros ajustes; testes/percurso.py confere)
#
# A lista vem dos cartões da página de temas, na mesma ordem: tema novo entra no percurso sozinho.

# --- Pausa: congela as esperas, as animações e os quadros dos desenhos, e continua do mesmo ponto
# Toda cena que troca quadros com setInterval passa a respeitar a pausa e a parar quando a cena fecha.
s=s.replace("setInterval(","cadaTanto(")
troca("const wait = ms => new Promise(r => timers.push(setTimeout(r, still ? 0 : ms / VEL)));",r"""/* PAUSA: enquanto é true, nada anda. As esperas guardam quanto tempo ainda falta. */
let PAUSA = false, paradas = [], ramoInicio = 0, ramoAltura = 0, ramoTempo;
const contar = e => { e.desde = performance.now(); e.id = setTimeout(() => { timers.splice(timers.indexOf(e), 1); e.fim(); }, e.falta); };
const wait = ms => new Promise(fim => { const e = {fim, falta:still ? 0 : ms / VEL}; timers.push(e); if (!PAUSA) contar(e); });
/* setInterval que respeita a pausa e que fechar() encerra */
const cadaTanto = (f, ms) => { const id = setInterval(() => { if (!PAUSA) f(); }, ms); ciclos.push(id); return id; };
const parar = a => { a.pause(); paradas.push(a); };
const pararTudo = () => document.getAnimations().forEach(a => { if (a.playState === 'running') parar(a); });
function pausar(){
  if (PAUSA) return; PAUSA = true;
  timers.forEach(e => { clearTimeout(e.id); e.falta = Math.max(0, e.falta - (performance.now() - e.desde)); });
  pararTudo();
  /* o que começou no mesmo instante do toque */
  requestAnimationFrame(() => { if (PAUSA) pararTudo(); });
}
function continuar(){
  if (!PAUSA) return; PAUSA = false;
  paradas.forEach(a => { if (a.playState === 'paused') a.play(); }); paradas = [];
  timers.forEach(contar);
}""")
troca("still ? {duration:1} : {})); anims.push(a); return a; };","still ? {duration:1} : {})); anims.push(a); if (PAUSA) parar(a); return a; };")
troca("  timers.forEach(clearTimeout); timers = [];","  timers.forEach(e => clearTimeout(e.id)); timers = [];")
troca("}, ms / VEL); ciclos.push(id); return id; };","}, ms / VEL); return id; };")
troca("  if (C.papel !== 'sementes' || !read.classList.contains('on')) return;","""  if (C.papel !== 'sementes' || !read.classList.contains('on')) return;
  if (PAUSA) { clearTimeout(ramoTempo); ramoInicio += 250; ramoTempo = setTimeout(crescerRamo, 250); return; }""")
troca("let ramoInicio = 0, ramoAltura = 0, ramoTempo;\nnew MutationObserver","new MutationObserver")

# --- Página de temas: o convite abre a linha das categorias e acompanha a que foi escolhida.
# No celular ele fica parado à esquerda, enquanto as categorias rolam para o lado.
troca(""" <div class="filtro" id="lab-filtro" role="group" aria-label="Mostrar temas da categoria"></div>""",""" <div class="linha-categorias"><button type="button" class="btn" id="percurso-comecar">▶ <span class="convite-curto">Animações</span><span class="convite-longo"></span></button>
 <div class="filtro" id="lab-filtro" role="group" aria-label="Mostrar temas da categoria"></div></div>""")

# --- A barra de controles, embaixo da cena
def icone(d): return '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="'+d+'"/></svg>'
ANTERIOR,PAUSAR,TOCAR=icone('M1 1h2v10H1zM9 1h2v10H9V9H7V8H5V7H3V5h2V4h2V3h2z'),icone('M2 1h3v10H2zM7 1h3v10H7z'),icone('M2 1h2v1h2v1h2v1h2v1h1v2h-1v1H8v1H6v1H4v1H2z')
REPETIR,PROXIMA=icone('M3 1h5v1h2v2h1V1h1v5H7V5h2V4H8V3H4v1H3v4h1v1h4V8h2v1H9v1H8v1H4v-1H3V9H2V8H1V4h1V3h1z'),icone('M9 1h2v10H9zM1 1h2v2h2v1h2v1h2v2H7v1H5v1H3v2H1z')
troca('<div class="fly" id="fly" aria-hidden="true"></div>','''<div class="fly" id="fly" aria-hidden="true"></div>
<!-- PERCURSO PELOS TEMAS: controles que aparecem sobre a cena (veja "percurso" no script) -->
<section class="percurso" id="percurso" aria-label="Percurso pelos temas" hidden>
 <div class="percurso-anda" aria-hidden="true"><i id="percurso-anda"></i></div>
 <p class="percurso-nome" role="status"><b id="percurso-tema"></b> <span id="percurso-conta"></span></p>
 <div class="percurso-botoes" role="group" aria-label="Controles da animação">
  <button type="button" id="percurso-anterior" aria-label="Anterior">'''+ANTERIOR+'''<span>Anterior</span></button>
  <button type="button" id="percurso-pausa"></button>
  <button type="button" id="percurso-repetir" aria-label="Repetir">'''+REPETIR+'''<span>Repetir</span></button>
  <button type="button" id="percurso-proxima" aria-label="Próxima">'''+PROXIMA+'''<span>Próxima</span></button>
 </div>
 <button type="button" class="percurso-ir" id="percurso-ir">Ir para a carta</button>
 <button type="button" class="back-ed" id="percurso-fechar" aria-label="Fechar o percurso" title="Fechar o percurso" hidden>×</button>
</section>''')
troca("/* Na cena de quem recebe, o rodapé sai de cena","""/* Percurso pelos temas: a barra fica embaixo, com cores fixas, e a cena e a carta param acima dela (--barra é a altura) */
.linha-categorias{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 26px}
.linha-categorias .filtro{display:contents}
#percurso-comecar{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:8px 18px;font-size:15px;line-height:1.2}
.convite-curto{display:none}
@media(max-width:620px){
 .linha-categorias{position:sticky;top:10px;z-index:4;flex-wrap:nowrap;align-items:center;margin:0 -12px 20px;padding:10px 0 10px 12px;background:var(--bg)}
 .lab .linha-categorias .filtro{display:flex;position:relative;top:auto;flex:1;min-width:0;margin:0;padding:3px 12px 3px 3px}
 #percurso-comecar{flex:none;padding:8px 14px}
 .convite-curto{display:inline}.convite-longo{display:none}
}
.percurso{position:fixed;inset:auto 0 0;z-index:10;display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;align-items:center;gap:8px 16px;padding:14px 20px max(12px,env(safe-area-inset-bottom));background:var(--areia);color:var(--pedra)}
.percurso-anda{position:absolute;inset:0 0 auto;height:4px;background:#5a3a2933}
.percurso-anda i{display:block;height:100%;background:var(--pedra)}
.percurso-nome{margin:0;line-height:1.3;font-size:14px}
.percurso-nome b{display:block;font-size:17px}
.percurso-botoes{display:flex;gap:4px}
.percurso button{border:0;border-radius:999px;min-width:44px;min-height:44px;padding:8px 12px;background:none;color:inherit;font-weight:600;font-size:15px;display:inline-flex;align-items:center;justify-content:center;gap:8px}
.percurso button:hover{background:#5a3a291f}
.percurso button:focus-visible{outline:3px solid var(--pedra);outline-offset:1px}
.percurso button:disabled{opacity:.45;cursor:default}
.percurso svg{width:18px;height:18px;flex:none;fill:currentColor;shape-rendering:crispEdges}
.percurso .percurso-ir,.percurso .percurso-ir:hover{background:var(--pedra);color:var(--areia);padding:8px 18px;white-space:nowrap}
.percurso .back-ed{position:static;font-size:26px;line-height:1}
@media(max-width:900px){.percurso-botoes span{display:none}}
@media(max-width:620px){
 .percurso{grid-template-columns:minmax(0,1fr) auto;gap:4px 8px;padding:10px 12px max(10px,env(safe-area-inset-bottom))}
 .percurso .back-ed{grid-area:1/2;justify-self:end}
 .percurso .percurso-ir{padding:8px 14px;font-size:14px}
 .percurso-botoes{gap:0}
}
body:has(#percurso:not([hidden])) .scene.scene{min-height:calc(100svh - var(--barra,0px));padding-bottom:22px}
body:has(#percurso:not([hidden])) .read.read{bottom:var(--barra,0px);padding-bottom:40px}
body:has(#percurso:not([hidden])) :is(.scene .go,.scene .hint,.scene .ler-direto,.read .after,.read .rodape){display:none}
/* Na cena de quem recebe, o rodapé sai de cena""")

# --- O percurso
troca("    const raiz = $('lab-cartoes'), filtro = $('lab-filtro'); raiz.replaceChildren(); filtro.replaceChildren();","    const raiz = $('lab-cartoes'), filtro = $('lab-filtro'); raiz.replaceChildren(); filtro.replaceChildren(); catalogo = temas; convidar('Todos');")
troca("  const voltarLab = document.createElement('button');",r"""  /* ---- percurso: passa pelos temas em sequência, com a animação e depois o modelo da carta ----
     Mostra a carta que a pessoa está escrevendo ou, se ela ainda não escreveu, uma de exemplo.
     Nada é gravado: ao sair, a carta volta a ser a de antes. */
  const EXEMPLO = {saudacao:'Oi!', texto:'Esta é uma carta de exemplo, com o papel, a letra e as cores deste tema.\n\nGostou? Toque em “Ir para a carta” e troque estas palavras pelas suas.', despedida:'Com carinho,', assinatura:'Carta Animada'};
  const PAUSAR = '__PAUSAR__<span>Pausar</span>', TOCAR = '__TOCAR__<span>Continuar</span>', RECOMECAR = '__TOCAR__<span>Recomeçar</span>';
  const barra = $('percurso');
  let catalogo = [], passos = [], passo = 0, acabou = false, minhaCarta = null;
  function convidar(categoria){
    const todas = categoria === 'Todos';
    document.querySelector('.convite-longo').textContent = todas ? 'Ver todas as animações' : 'Ver animações: ' + categoria;
    $('percurso-comecar').setAttribute('aria-label', todas ? 'Animações: ver todas as animações em sequência' : 'Animações: ver animações: ' + categoria);
  }
  $('lab-filtro').addEventListener('click', e => { const b = e.target.closest('button'); if (b) convidar(b.textContent); });
  function botaoPausa(){
    const b = $('percurso-pausa'); b.innerHTML = acabou ? RECOMECAR : PAUSA ? TOCAR : PAUSAR;
    b.setAttribute('aria-label', b.textContent);
  }
  function medirBarra(){ if (!barra.hidden) document.documentElement.style.setProperty('--barra', barra.offsetHeight + 'px'); }
  addEventListener('resize', medirBarra);
  async function irAoPasso(n){
    passo = Math.max(0, Math.min(passos.length - 1, n)); acabou = false;
    const {t, categoria} = passos[passo];
    continuar(); fechar();
    C = Object.assign({}, minhaCarta, escreveu() ? {} : {...EXEMPLO, para:minhaCarta.para.trim() || 'você'}, {tema:t.key, tinta:'auto'}, t.esc, {anim:t.esc.anim || TEMA_ANIM[t.key] || minhaCarta.anim});
    aplicar(true); scene.inert = true; scrollTo(0,0);
    $('percurso-tema').textContent = t.nome;
    $('percurso-conta').textContent = `${passo + 1} de ${passos.length} · ${categoria}`;
    $('percurso-anda').style.width = (passo + 1) / passos.length * 100 + '%';
    $('percurso-anterior').disabled = passo === 0; $('percurso-proxima').disabled = passo === passos.length - 1;
    botaoPausa(); medirBarra();
    /* fechar() cancela estas esperas: se a pessoa muda de tema, o que vem depois do await não acontece */
    await wait(1400);
    if (C.anim === 'nenhuma') read.classList.add('on','show','bg'); else await abrir();
    if (still) return;   /* com movimento reduzido, quem passa de tema é a pessoa */
    await wait(9000);
    if (passo < passos.length - 1) irAoPasso(passo + 1); else { acabou = true; botaoPausa(); }
  }
  function sairDoPercurso(){
    continuar(); fechar(); VEL = 1; scene.hidden = true; barra.hidden = true; $('percurso-fechar').hidden = true;
    C = minhaCarta; minhaCarta = null; aplicar(false);
  }
  $('percurso-comecar').addEventListener('click', () => {
    passos = [...document.querySelectorAll('#lab-cartoes .categoria:not([hidden])')].flatMap(sec => [...sec.querySelectorAll('.cartao')].map(cartao => ({cartao, categoria:sec.getAttribute('aria-label'), k:+cartao.dataset.k, t:catalogo[cartao.dataset.k]})));
    if (!passos.length) return;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    minhaCarta = C; VEL = 2; lab.hidden = true; scene.hidden = false; barra.hidden = false; $('percurso-fechar').hidden = false; $('percurso-pausa').hidden = still;
    irAoPasso(0); $(still ? 'percurso-proxima' : 'percurso-pausa').focus({preventScroll:true});
  });
  $('percurso-anterior').addEventListener('click', () => { irAoPasso(passo - 1); if (!passo) $('percurso-repetir').focus(); });
  $('percurso-proxima').addEventListener('click', () => { irAoPasso(passo + 1); if (passo === passos.length - 1) $('percurso-repetir').focus(); });
  $('percurso-repetir').addEventListener('click', () => irAoPasso(passo));
  $('percurso-pausa').addEventListener('click', () => { if (acabou) return irAoPasso(0); if (PAUSA) continuar(); else pausar(); botaoPausa(); });
  $('percurso-ir').addEventListener('click', () => {
    const {t, k} = passos[passo]; sairDoPercurso(); usar(t, k); ed.hidden = false; scrollTo(0,0);
    setTimeout(() => { if ('scrollRestoration' in history) history.scrollRestoration = 'auto'; }, 400);
  });
  /* Ao fechar, a página de temas abre no cartão do tema que estava passando */
  $('percurso-fechar').addEventListener('click', () => {
    const {cartao} = passos[passo]; sairDoPercurso(); lab.hidden = false;
    voltaAoTema = {botao:[...cartao.querySelectorAll('button')].find(b => b.textContent === 'Prévia da animação'), altura:innerHeight * .7}; reencontrarTema();
  });
  document.addEventListener('keydown', e => {
    if (barra.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    const b = {ArrowLeft:'percurso-anterior', ArrowRight:'percurso-proxima', Escape:'percurso-fechar'}[e.key];
    if (b) { e.preventDefault(); $(b).click(); }
  });
  /* Quem troca de aba ou de aplicativo não perde nenhum tema */
  document.addEventListener('visibilitychange', () => { if (document.hidden && !barra.hidden && !acabou && !still) { pausar(); botaoPausa(); } });

  const voltarLab = document.createElement('button');""".replace('__PAUSAR__',PAUSAR).replace('__TOCAR__',TOCAR))

# --- Histórico: "Ir para a carta" fecha a cena e muda de tela ao mesmo tempo, então o endereço
# é acertado depois que o passo da prévia se desfaz.
troca("    if (desfazendo) { desfazendo = false; return; }","    if (desfazendo) { desfazendo = false; const m = telaVisivel(); if (m && m !== scene && ROTA_DA_TELA[m.id] !== caminho()) mudarEndereco(ROTA_DA_TELA[m.id], false); return; }")
