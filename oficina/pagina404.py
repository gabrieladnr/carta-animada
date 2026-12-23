"""Monta o 404.html: página pequena e independente, com os desenhos tirados do index.html."""
import re,hashlib,base64
s=open('../site/index.html',encoding='utf-8').read()
def pega(ini,fim):
    i=s.index(ini);return s[i:s.index(fim,i)+len(fim)]
consts='\n'.join(re.search(r'^const '+k+r' = .*$',s,re.M)[0] for k in('L','DGC','CAO','CAO_RABO2','CAO_BAIXO','CAO_P','NUVEM'))
quad=pega('function quadro(w, h){','\n}\n')
js='''
/* ---- desenhos que vêm do index.html (o vira-lata, as nuvens e o quadriculado) ---- */
'''+consts+'\n'+quad+'''
const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ret = (x, y, w, h, c, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${o == null ? '' : ` opacity="${o}"`}/>`;
/* transforma linhas de letras em retângulos, juntando os pixels vizinhos da mesma cor */
function bitmap(rows, cores, x0 = 0, y0 = 0){
  let o = '';
  rows.forEach((l, y) => { for (let x = 0; x < l.length;) { const c = l[x]; let n = 1; while (l[x + n] === c) n++; if (cores[c]) o += ret(x0 + x, y0 + y, n, 1, cores[c]); x += n; } });
  return o;
}
const carta = (x, y) => ret(x, y, 7, 5, L) + ret(x + 1, y + 1, 5, 3, '#fffaf0') + [[1,1],[2,2],[4,2],[5,1]].map(([a, b]) => ret(x + a, y + b, 1, 1, L, .6)).join('') + ret(x + 3, y + 3, 1, 1, '#c23a2b');

/* o que o caramelo encontra a cada busca; a carta é sempre a terceira */
const ACHADOS = [
  {nome:'bota', fala:'Ele achou… uma bota velha.', arte:quadro(10, 9).r(2, 1, 4, 6, 'm').r(2, 5, 7, 2, 'm').vol('m', 'l', 's').r(1, 7, 8, 1, 's').p(5, 2, 'y').p(5, 4, 'y').borda('o').rows, cor:{m:'#8a5a3a', l:'#b58258', s:'#5a3620', y:'#e8c15a', o:'#2a1a10'}},
  {nome:'osso', fala:'Agora foi… o osso que ele mesmo enterrou.', arte:quadro(12, 7).el(2.5, 2, 1.2, 1, 'w').el(2.5, 4, 1.2, 1, 'w').el(8.5, 2, 1.2, 1, 'w').el(8.5, 4, 1.2, 1, 'w').r(3, 2, 6, 2, 'w').borda('o').rows, cor:{w:'#fbf6e6', o:'#4a3a2a'}},
  {nome:'carta', fala:'Achou! Só que esta carta leva para o início.', arte:null}
];
function desenhar(){
  const n4 = q => q.r(1, 1, 4, 10, 'n').r(1, 9, 13, 4, 'n').r(9, 1, 4, 18, 'n').vol('n', 'l', 's').borda('o').rows;
  const cn = {n:'#fffaf0', l:'#ffffff', s:'#d8c9a8', o:L};
  /* o zero do 404 é um lacre de cera com um coração */
  const zero = quadro(21, 21).el(10, 10, 8.6, 8.6, 'r').vol('r', 'R', 'S').el(10, 10, 6, 6, 'S').el(10, 10, 5.2, 5.2, 'r').arte(['.kk.kk.', 'kkkkkkk', 'kkkkkkk', '.kkkkk.', '..kkk..', '...k...'], 7, 7).borda('o').rows;
  let campo = '';
  for (let x = -160; x < 240; x += 4) { const h = 1 + (x*7 % 3 + 3) % 3; campo += ret(x + 1, 25 - h, 1, h, '#8fbf6a') + ret(x + 2, 26 - h, 1, h - 1 || 1, '#5f9150'); }
  const montes = [[9, 0], [36, 1], [63, 2]].map(([x, i]) => `<g id="monte${i}">${bitmap(quadro(14, 6).el(6.5, 5, 5.5, 3.4, 't').vol('t', 'T', 's').rows, {t:'#8a5a38', T:'#b07c52', s:'#6b4226'}, x - 6, 22)}</g>`).join('');
  const cao = Object.entries({A:bitmap(CAO, DGC) + bitmap(CAO_P.A, DGC, 0, 9), B:bitmap(CAO, DGC) + bitmap(CAO_P.B, DGC, 0, 9), D:bitmap(CAO_RABO2, DGC) + bitmap(CAO_P.A, DGC, 0, 9), C:bitmap(CAO_BAIXO, DGC)}).map(([f, a]) => `<g class="c${f}">${a}</g>`).join('');
  const terra = Array.from({length:16}, (_, i) => `<g class="terra" opacity="0">${ret(0, 0, i % 3 ? 1 : 2, 1, i % 2 ? '#8a5a38' : '#b07c52')}</g>`).join('');
  $('cena').innerHTML = [[-30,-2],[4,-6],[58,-4],[100,-7]].map(([x, y], i) => `<g class="nuvem" style="--i:${i}">${bitmap(NUVEM, {x:'#ffffff'}, x, y)}</g>`).join('')
    + bitmap(n4(quadro(15, 21)), cn, 12, 5) + `<g id="lacre">${bitmap(zero, {r:'#c8432f', R:'#ee8a70', S:'#a93624', k:'#8a2418', o:L}, 29, 4)}</g>` + bitmap(n4(quadro(15, 21)), cn, 53, 5)
    + campo + ret(-400, 25, 880, 9, '#7daa5a') + ret(-400, 25, 880, 1, '#a5d07c') + ret(-400, 31, 880, 3, '#5f8a44') + montes
    + ACHADOS.map((a, i) => `<g id="achado${i}" opacity="0">${a.arte ? bitmap(a.arte, a.cor) : carta(1, 1)}</g>`).join('') + terra
    + `<g id="cao" class="spr" data-f="A" style="transform:translate(90px,15px)">${cao}</g>`;
}
desenhar();

const T = (x, y, s = 1) => `translate(${x}px,${y}px) scale(${s},1)`;
const espera = ms => new Promise(r => setTimeout(r, still ? 0 : ms));
const anim = (el, k, o) => el.animate(k, {fill:'forwards', ...o, ...(still ? {duration:1, delay:0, iterations:1} : {})}).finished;
let vez = 0, ocupado = false, ax = 90;
const cao = $('cao');
const ciclo = (fs, ms) => { let i = 0; return setInterval(() => { cao.dataset.f = fs[++i % fs.length]; }, ms); };
/* anda até x olhando para o lado certo (o desenho original olha para a esquerda) */
async function anda(x){
  const s = x > ax ? -1 : 1, d = s < 0 ? 23 : 0;
  const c = ciclo(['A','B'], 120);
  await anim(cao, [{transform:T(ax + d, 15, s)},{transform:T(x + d, 15, s)}], {duration:Math.max(500, Math.abs(x - ax)*32), easing:'linear'});
  clearInterval(c); ax = x; return [s, d];
}
async function procurar(){
  if (ocupado) return; ocupado = true;
  const i = vez % 3, x = [9, 36, 63][i], a = ACHADOS[i]; vez++;
  $('fala').textContent = 'O caramelo está farejando…';
  ACHADOS.forEach((_, k) => anim($('achado' + k), [{opacity:0},{opacity:0}], {duration:1}));
  const [s, d] = await anda(x > ax ? x - 24 : x + 3);
  /* fareja e cava: a terra voa para trás */
  cao.dataset.f = 'C'; await espera(450);
  document.querySelectorAll('.terra').forEach((t, k) => { const dx = (s < 0 ? -1 : 1)*(4 + k*7 % 17), h = 6 + k*5 % 9; anim(t, [{opacity:1, transform:T(x, 23)},{opacity:1, transform:T(x + dx/2, 23 - h), offset:.45},{opacity:1, transform:T(x + dx, 26), offset:.95},{opacity:0, transform:T(x + dx, 26)}], {duration:600, delay:k*55, easing:'steps(9)'}); });
  for (let k = 0; k < 5; k++) { await anim(cao, [{transform:T(ax + d, 15, s)},{transform:T(ax + d + (s < 0 ? 1 : -1), 16, s)},{transform:T(ax + d, 15, s)}], {duration:200, easing:'steps(2)'}); }
  /* o achado pula do buraco */
  await anim($('achado' + i), [{opacity:1, transform:T(x - 4, 20)},{opacity:1, transform:T(x - 4, 6), offset:.6},{opacity:1, transform:T(x - 4, 10)}], {duration:600, easing:'steps(10)'});
  $('fala').textContent = a.fala;
  /* abana o rabo; quando é a carta, o lacre do 404 comemora */
  const c = ciclo(['A','D'], 130);
  if (a.nome === 'carta') { await anim($('lacre'), [{transform:'translateY(0)'},{transform:'translateY(-3px)'},{transform:'translateY(0)'}], {duration:300, iterations:3, easing:'steps(3)'}); $('inicio').classList.add('chama'); } else await espera(700);
  clearInterval(c); cao.dataset.f = 'A'; ocupado = false;
  $('de-novo').hidden = false; $('de-novo').textContent = a.nome === 'carta' ? 'Procurar outra vez' : 'Continuar procurando';
}
$('palco').addEventListener('click', procurar); $('de-novo').addEventListener('click', procurar);
/* se o endereço errado ainda traz uma carta depois do #, dá para abri-la mesmo assim */
if (/^#(carta-[zp]|[1-6])[A-Za-z0-9_-]{6,}$/.test(location.hash)) { const l = $('abrir'); l.hidden = false; l.href = '/' + location.hash; $('inicio').classList.remove('cheio'); $('aviso').textContent = 'Este endereço está errado, mas a carta ainda está dentro dele. Você pode abri-la daqui.'; }
setTimeout(procurar, 700);
'''
css='''
:root{--areia:#EDE4D3;--pedra:#5A3A29}
*{box-sizing:border-box}
body{margin:0;min-height:100svh;background:#bfe0e8;color:#23343e;font:16px/1.5 "Work Sans",system-ui,sans-serif;display:grid;place-items:center;overflow-x:hidden;text-align:center;padding:40px 20px}
/* a mesma moldura listrada de envelope das outras telas */
body::after{content:"";position:fixed;inset:0;pointer-events:none;border:10px solid transparent;border-image:repeating-linear-gradient(-45deg,#c8432f 0 12px,#fff 12px 24px,#2f6fb5 24px 36px,#fff 36px 48px) 10}
h1{font:400 clamp(30px,6vw,50px)/1.08 Fraunces,Georgia,serif;margin:0 auto 10px;max-width:16ch}h1 i{color:#a93624}
p{margin:0 auto;max-width:52ch}#fala{min-height:1.5em;margin-top:6px;font-weight:600}
#palco{display:block;width:min(100vw,640px);margin:56px calc(50% - min(50vw,320px)) 0;padding:0;border:0;background:none;aspect-ratio:80/34;cursor:pointer;-webkit-tap-highlight-color:transparent}
#palco svg{width:100%;height:100%;overflow:visible;display:block;shape-rendering:crispEdges}
main{width:100%}
.atos{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:18px;position:relative}
.atos a,.atos button{font:600 16px/1.2 "Work Sans",system-ui,sans-serif;display:inline-grid;place-items:center;min-height:48px;padding:12px 24px;border-radius:999px;border:2px solid #23343e;background:transparent;color:#23343e;text-decoration:none;cursor:pointer}
.atos .cheio{background:#a93624;border-color:#a93624;color:#fff}
[hidden]{display:none!important}
:focus-visible{outline:3px solid #23343e;outline-offset:3px}
.spr>g{display:none}.spr[data-f=A]>.cA,.spr[data-f=B]>.cB,.spr[data-f=C]>.cC,.spr[data-f=D]>.cD{display:inline}
.nuvem{animation:deriva 16s steps(40) infinite alternate;animation-delay:calc(var(--i)*-5s)}@keyframes deriva{to{transform:translateX(12px)}}
.chama{animation:chama .5s steps(3) 3}@keyframes chama{50%{transform:translateY(-6px)}}
@media(prefers-reduced-motion:reduce){.nuvem,.chama{animation:none}}
'''
h=base64.b64encode(hashlib.sha256(js.encode()).digest()).decode()
fontes=re.search(r'<link[^>]*fonts\.googleapis\.com/css2[^>]*>',s)
html=f'''<!DOCTYPE html>
<html lang="pt-BR">
<!--
  PÁGINA 404 DO CARTA ANIMADA
  A hospedagem mostra este arquivo quando alguém abre um endereço que não existe.
  O vira-lata caramelo procura a página perdida em três montinhos de terra.
-->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-{h}'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; base-uri 'none'; form-action 'none'">
<title>Página perdida · Carta Animada</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital@0;1&family=Work+Sans:wght@400;600&display=swap">
<style>{css}</style>
</head>
<body>
<main>
 <h1>Esta página se perdeu <i>pelo caminho.</i></h1>
 <p id="aviso">O endereço não existe ou mudou de lugar.</p>
 <p id="fala" role="status"></p>
 <button type="button" id="palco" aria-label="Erro 404. Pedir para o vira-lata caramelo procurar de novo"><svg id="cena" viewBox="0 0 80 34" aria-hidden="true"></svg></button>
 <div class="atos">
  <a class="cheio" id="abrir" href="/" hidden>Abrir a carta deste link</a>
  <a class="cheio" id="inicio" href="/">Ir para o início</a>
  <button type="button" id="de-novo" hidden>Continuar procurando</button>
  <a href="/#resgatar">Resgatar uma carta</a>
 </div>
</main>
<script>{js}</script>
</body>
</html>
'''
open('../site/404.html','w',encoding='utf-8').write(html);print('404',len(html))
