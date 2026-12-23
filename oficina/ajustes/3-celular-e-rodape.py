# 22/12 noite: site, rodapé e carta melhores no celular
troca("@media(max-width:380px){#form-resgate .btn{width:100%}#form-resgate .acts{gap:8px}#pronto .summ .envbox{width:52px}}","""@media(max-width:380px){#form-resgate .btn{width:100%}#form-resgate .acts{gap:8px}#pronto .summ .envbox{width:52px}}

/* Escrever (computador e celular): cada lista fica recolhida e mostra a escolha atual */
.abre-lista{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;margin-top:6px;padding:8px 14px 8px 10px;border:2px solid #5a3a2955;border-radius:8px;background:#fbf7ef;color:var(--pedra);font:500 16px/1.3 'Work Sans',system-ui,sans-serif;text-align:left;cursor:pointer}
.abre-lista:focus-visible{outline:3px solid var(--mar);outline-offset:2px}
.abre-lista .al-nome{flex:1;min-width:0}
.abre-lista .al-acao{font-size:14px;text-decoration:underline;text-underline-offset:3px}
.form .pick.recolhida{display:none}
.form fieldset > .pick:not(.recolhida){max-height:56svh;overflow-y:auto;padding:8px 6px 10px;overscroll-behavior:auto}
.abre-lista:hover{border-color:var(--cobre)}

/* ==== CELULAR ====
   Tudo daqui para baixo só vale em tela pequena; o computador não muda. */

/* Rodapé: a marca no canto esquerdo e os links em duas colunas, com altura boa para o dedo */
@media(max-width:620px){
 .rodape.rodape{align-items:flex-start;gap:18px;padding:20px 22px 30px}
 .rodape .rodape-marca{font-size:14px;line-height:1.5;padding-top:8px;min-height:0}
 .rodape .rodape-links{flex:0 1 270px;flex-direction:row;flex-wrap:nowrap;justify-content:space-between;gap:14px;margin-left:auto}
 .rodape .rodape-linha{flex-direction:column;flex-wrap:nowrap;align-items:flex-start;gap:0;font-size:14px}
 .rodape .rodape-linha :is(a,button){display:inline-flex;align-items:center;min-height:40px}
 .read .rodape.rodape{padding-inline:8px;gap:12px}
 .scene > .rodape-cena.rodape{padding:10px 22px 18px}
 .scene:has(> .rodape-cena){padding-bottom:172px}
}
@media(max-width:350px){.rodape.rodape{gap:10px;padding-inline:15px}.rodape .rodape-links{gap:8px}.rodape :is(.rodape-marca,.rodape-linha){font-size:13px}}

/* Abertura: título numa linha só, para a cena caber mais alto na tela */
@media(max-width:520px){
 .scene{padding:38px 14px 40px}
 .scene h1{font-size:clamp(20px,6.9vw,32px);text-wrap:balance}
}

/* Carta: folha mais larga, margens menores e letra nunca menor que 17px */
@media(max-width:560px){
 .read{padding:24px 12px 48px}
 body:has(.back-ed:not([hidden])) .read{padding-bottom:104px}
 .sheet{padding:30px 20px 34px;box-shadow:6px 6px 0 var(--bg2)}
 :is(.p-aerea,.p-aereabr,.p-arcoiris,.p-guardanapo,.p-coracoes,.p-cordel,.p-musgo,.p-pergaminho,.p-florido,.p-botanico) .sheet{padding-inline:15px}
 .f-maquina .sheet{font-size:17px;line-height:1.7}
 .f-telegrama .sheet{font-size:17px}
 .f-sans .sheet{font-size:18px;line-height:1.6}
 .f-serifa .sheet{font-size:18px;line-height:1.62}
 .f-garamond .sheet,.f-antiga .sheet{font-size:21px;line-height:1.5}
 .p-pautado .sheet{line-height:var(--pauta)}
 .sheet .when{font-size:.86em;margin-bottom:20px;text-wrap:balance}
 .p-pautado .sheet .when{font-size:inherit}
 .sheet .body p{text-wrap:pretty}
}

/* Escrever: o botão que leva à prévia só existe na tela estreita, onde ela fica embaixo do formulário */
.ir-previa{display:none}
@media(max-width:899px){
 html:has(#ed:not([hidden])){scroll-padding-bottom:84px}
 .form fieldset{min-width:0}
 .ir-previa{display:flex;align-items:center;justify-content:center;position:sticky;bottom:18px;z-index:5;width:fit-content;min-height:48px;margin:22px auto 0;padding:10px 24px;border:2px solid var(--areia);border-radius:999px;background:var(--pedra);color:var(--areia);font:600 16px/1.2 'Work Sans',system-ui,sans-serif;cursor:pointer}
 .ir-previa:focus-visible{outline:3px solid var(--acc);outline-offset:3px}
 .prev{scroll-margin-top:20px}
}

/* Temas: cartões compactos e as categorias presas no alto, rolando para o lado */
@media(max-width:620px){
 .lab .filtro{position:sticky;top:10px;z-index:4;flex-wrap:nowrap;overflow-x:auto;margin:0 -12px 20px;padding:10px 12px;background:var(--bg);scrollbar-width:none}
 .lab .filtro::-webkit-scrollbar{display:none}
 .filtro button{flex:none;white-space:nowrap}
 #lab-cartoes{scroll-margin-top:84px}
 .cartoes{gap:14px;margin-top:0}
 .cartao{display:grid;grid-template-columns:104px minmax(0,1fr);grid-template-rows:auto auto 1fr;gap:6px 14px;padding:14px;box-shadow:6px 6px 0 var(--bg2)}
 .cartao h3{grid-column:2;font-size:22px}
 .cartao .faixa{grid-column:2;height:14px}
 .cartao .envbox{grid-column:1;grid-row:1/4;width:100%;margin:2px 0 0}
 .cartao p{grid-column:2}
 .cartao p.aviso{grid-column:1/-1}
 .cartao p:not(.aviso) span:nth-child(n+2){display:none!important}
 .cartao .acts{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px}
 .lab .cartao .acts .btn{padding:8px 6px;font-size:14px;line-height:1.2;text-align:center}
 .lab .cartao .acts .btn:last-child{grid-column:1/-1}
}""")
# --- editor: botões que abrem as listas e o atalho para a prévia
troca("""  CAMPOS.forEach(k => $('f-' + k).value = C[k] || '');
  if (digitada""","""  /* Cada lista começa recolhida; o botão mostra a escolha atual e abre ou fecha as opções */
  document.querySelectorAll('#form fieldset > .pick').forEach(lista => {
    const bt = document.createElement('button');
    bt.type = 'button'; bt.className = 'abre-lista'; bt.dataset.lista = lista.id;
    bt.setAttribute('aria-expanded', 'false'); bt.setAttribute('aria-controls', lista.id);
    lista.classList.add('recolhida'); lista.before(bt);
    bt.addEventListener('click', () => {
      const abrir = lista.classList.contains('recolhida');
      lista.classList.toggle('recolhida', !abrir); bt.setAttribute('aria-expanded', abrir);
      mostrarEscolhas();
      /* ao abrir, a lista já rola até a opção marcada */
      const atual = lista.querySelector('input:checked')?.closest('label');
      if (abrir && atual) lista.scrollTop = atual.offsetTop - lista.offsetTop - 60;
    });
  });
  const irPrevia = $('ir-previa'), previa = document.querySelector('.prev');
  let vendoPrevia = false, voltarPara = null;
  new IntersectionObserver(([e]) => { vendoPrevia = e.isIntersecting; irPrevia.textContent = vendoPrevia ? '↑ Voltar a escrever' : '↓ Ver a prévia'; }, {rootMargin:'0px 0px -45% 0px'}).observe(previa);
  irPrevia.addEventListener('click', () => {
    const suave = still ? 'auto' : 'smooth';
    /* volta para onde a pessoa estava; se ela chegou aqui rolando, para o fim do formulário */
    if (vendoPrevia) { scrollTo({top:voltarPara ?? Math.max(0, previa.getBoundingClientRect().top + scrollY - innerHeight), behavior:suave}); voltarPara = null; }
    else { voltarPara = scrollY; previa.scrollIntoView({behavior:suave, block:'start'}); }
  });
  CAMPOS.forEach(k => $('f-' + k).value = C[k] || '');
  if (digitada""")
troca("function aplicar(recebe){","""/* Escreve em cada botão "abre-lista" o nome e a amostra da opção marcada */
function mostrarEscolhas(){
  document.querySelectorAll('.abre-lista').forEach(bt => {
    const marcada = $(bt.dataset.lista).querySelector('input:checked'); if (!marcada) return;
    const op = OPC[marcada.name].find(o => o[0] === marcada.value), aberta = bt.getAttribute('aria-expanded') === 'true';
    const amostra = marcada.nextElementSibling?.cloneNode(true), nome = document.createElement('span'), acao = document.createElement('span');
    nome.className = 'al-nome'; nome.textContent = op ? op[1] : ''; acao.className = 'al-acao'; acao.textContent = aberta ? 'Fechar' : 'Trocar';
    bt.replaceChildren(...[amostra, nome, acao].filter(Boolean));
  });
}
function aplicar(recebe){""")
troca("  if(!recebe&&!ed.hidden)medirCarta();\n}","  if(!recebe)mostrarEscolhas();\n  if(!recebe&&!ed.hidden)medirCarta();\n}")
troca("""<div id="mini"></div></div>
  </div>
 </div>
</main>""","""<div id="mini"></div></div>
  </div>
 </div>
 <button type="button" class="ir-previa" id="ir-previa">↓ Ver a prévia</button>
</main>""")
# --- temas: trocar de categoria volta ao começo da lista
troca("secoes.forEach((x, j) => x.hidden = i > 0 && j !== i - 1); });","secoes.forEach((x, j) => x.hidden = i > 0 && j !== i - 1); filtro.scrollLeft = b.offsetLeft - (filtro.clientWidth - b.offsetWidth)/2; if (raiz.getBoundingClientRect().top < 0) raiz.scrollIntoView({block:'start'}); });")
# --- rodapé no computador: tudo junto e centralizado; os três links principais em negrito
troca("/* ==== CELULAR ====","""/* Rodapé no computador: tudo junto no centro. Nos dois tamanhos, os links de uso vão em negrito */
.rodape-linha:first-child :is(a,button){font-weight:700}
.rodape .rodape-linha:first-child .abrir-resgate{font-weight:700}
@media(min-width:621px){
 .rodape.rodape{flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 26px}
 .rodape .rodape-links{flex-direction:row;justify-content:center;gap:6px 24px}
 .rodape .rodape-linha{justify-content:center;gap:6px 24px}
}

/* ==== CELULAR ====""")

troca(".form input:not([type=radio]),.form textarea{",".form input[type=checkbox]{width:20px;height:20px;margin:0 6px 0 0;vertical-align:-4px;accent-color:var(--mar)}\n.form input:not([type=radio],[type=checkbox]),.form textarea{")
# o rodapé da cena some assim que a carta começa a abrir, para não aparecer atrás do rodapé da carta
troca(".scene.used .ler-direto{visibility:hidden}",".scene.used .ler-direto,.scene.used > .rodape-cena{visibility:hidden}")
# com a carta aberta, a cena de trás some de vez (depois da transição do fundo)
troca(".read.show .after{opacity:1}","body:has(#read.bg) #scene{visibility:hidden;transition:visibility 0s .45s}\n.read.show .after{opacity:1}")
# quando a animação tem o mesmo nome do tema (signos, Aniversário...), o nome aparece uma vez só
troca("'Tema '+TEMAS.find(t=>t[0]===C.tema)[1], ANIMS.find(t=>t[0]===C.anim)[1]].filter(Boolean)","'Tema '+TEMAS.find(t=>t[0]===C.tema)[1], ANIMS.find(t=>t[0]===C.anim)[1]].filter((x, i, l) => x && x !== (l[1] || '').slice(5))")
troca("<li><b>${esc(n)}:</b> ${nm(TEMA_ANIM[k]).toLowerCase()}</li>","<li>${nm(TEMA_ANIM[k]) === n ? `<b>${esc(n)}</b>` : `<b>${esc(n)}:</b> ${nm(TEMA_ANIM[k]).toLowerCase()}`}</li>")
