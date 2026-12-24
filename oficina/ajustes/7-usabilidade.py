# 7. Usabilidade: problemas achados usando o site como quem escreve e como quem recebe
# (aplicado pelo montar.py, por cima dos outros ajustes; testes/usabilidade.py confere cada um)

# --- Quem recebe: celular deitado e janela baixa
# Deitado, o convite fica à esquerda e o desenho à direita. Antes, o desenho e os botões ficavam fora da tela.
troca("@media(max-width:520px){.stamp{top:20px;right:18px;transform:rotate(6deg) scale(.8)}}","""@media(max-width:520px){.stamp{top:20px;right:18px;transform:rotate(6deg) scale(.8)}}
@media(max-height:700px) and (min-width:621px){
 .scene{padding-top:26px}
 .scene h1{font-size:clamp(28px,5vw,40px)}
 .gato{--lado:min(100vw,640px,100svh - 110px);width:var(--lado);margin:14px calc(50% - var(--lado)/2) 0}
 .box{width:min(78vw,440px,50svh)}
}
@media(max-height:500px) and (orientation:landscape){
 .scene.scene{padding:22px 26px 58px}
 .scene.scene:not(:has(> .rodape-cena)){padding-bottom:22px}
 .scene>div:not(.noite,.nuvens,.stamp){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);grid-template-rows:1fr auto auto 1fr;align-items:center;column-gap:22px;width:100%;max-width:900px}
 .scene .top{grid-area:1/1/2/2;align-self:end}
 .scene h1{font-size:clamp(20px,3.6vw,30px)}
 .scene .para{max-width:100%;margin-bottom:0}
 .scene .para-nome,.scene .para-nome.longo{font-size:calc(clamp(20px,4vw,32px)*var(--ajuste,1))}
 .scene :is(.box,.pombo,.gato){grid-area:1/2/5/3;justify-self:center;margin:0!important}
 .scene#scene .box{width:min(100%,52svh)}
 .scene .pombo{width:min(100%,58svh)}
 .scene .gato{width:100%}
 .scene .go{grid-area:2/1/3/2;justify-self:center}
 .scene .ler-direto{grid-area:3/1/4/2;margin:6px auto 0}
 /* o cenário passa por trás do convite: o fundo do tema mantém o texto legível */
 .scene .top,.scene .ler-direto{background:color-mix(in srgb,var(--bg) 82%,transparent);border-radius:14px;padding:6px 12px}
 .scene .ler-direto{border-radius:999px}
 .scene .stamp{display:none}
 .scene > .rodape-cena.rodape{padding:6px 22px 14px}
}""")

# --- Escrever: a caixa desmarcada aparecia toda escura nos temas escuros, como se estivesse marcada
troca("/* Escrever (computador e celular): cada lista fica","""/* O formulário é sempre claro, então as caixas e as barras de rolagem também são */
.form{color-scheme:light}
.form label:has(> #guardar-rascunho){display:inline-flex;align-items:center;min-height:32px}

/* Escrever (computador e celular): cada lista fica""")

# --- Temas: ver a prévia de uma animação não pode trocar as escolhas da carta
troca("b1.addEventListener('click', () => { voltaAoTema =","b1.addEventListener('click', () => { cartaAntes = {carta:{...C}, ativo:document.querySelector('.cartao.ativo')?.dataset.k}; voltaAoTema =")
troca("  let voltaAoTema = null;","""  let cartaAntes = null;
  function devolverCarta(){
    if (!cartaAntes) return;
    const {carta, ativo} = cartaAntes; cartaAntes = null;
    C = carta;
    for (const n in OPC) { const el = document.querySelector(`input[name=${n}][value="${C[n]}"]`); if (el) el.checked = true; }
    salvarRascunho(); aplicar(false);
    document.querySelectorAll('.cartao').forEach(c => c.classList.toggle('ativo', c.dataset.k === ativo));
  }
  let voltaAoTema = null;""")
troca("voltarLab.hidden = true; lab.hidden = false; reencontrarTema(); });","voltarLab.hidden = true; devolverCarta(); lab.hidden = false; reencontrarTema(); });")

# --- Temas: "Voltar" leva para a tela de onde a pessoa veio (o editor ou o início)
troca("  $('ir-lab').addEventListener('click', () => {","""  let antesDosTemas = inicio;
  new MutationObserver(l => l.forEach(({target:t}) => { if (!t.hidden) antesDosTemas = t; })).observe(inicio, {attributes:true, attributeFilter:['hidden']});
  new MutationObserver(l => l.forEach(({target:t}) => { if (!t.hidden) antesDosTemas = t; })).observe(ed, {attributes:true, attributeFilter:['hidden']});
  $('ir-lab').addEventListener('click', () => {""")
troca("lab.hidden = true; inicio.hidden = false; scrollTo(0,0); });\n  /* \"Ir para a carta\"","lab.hidden = true; antesDosTemas.hidden = false; scrollTo(0,0); });\n  /* \"Ir para a carta\"")

# --- Carta pronta: o botão da prévia dizia "Voltar para a edição", mas volta para a carta pronta
troca("$('abrir-link').addEventListener('click', e => { e.preventDefault();","$('abrir-link').addEventListener('click', e => { e.preventDefault(); voltar.textContent = '← Voltar para a carta pronta';")
troca("delete voltar.dataset.de; pronto.hidden = false;","delete voltar.dataset.de; voltar.textContent = '← Voltar para a edição'; pronto.hidden = false;")

# --- Fechar ou recarregar a página com uma carta que ainda não foi enviada nem guardada
# e finalizar uma carta em branco: nos dois casos a pessoa é avisada antes.
troca("  const msg = t => $('msg').textContent = t;","""  let levou = false;   /* a pessoa já copiou, compartilhou ou baixou esta carta */
  const escreveu = () => ['texto','saudacao','despedida','assinatura'].some(k => $('f-' + k).value.trim() !== (VAZIA[k] || '').trim());
  $('form').addEventListener('input', () => { levou = false; });
  let clicouEmail = 0;   /* abrir o programa de e-mail não é sair da página */
  document.addEventListener('click', e => { if (e.target.closest('a[href^="mailto:"]')) clicouEmail = Date.now(); }, true);
  addEventListener('beforeunload', e => {
    if (levou || guardar.checked || !escreveu() || Date.now() - clicouEmail < 1000) return;
    e.preventDefault(); e.returnValue = '';
  });
  let avisouBranco = false;
  $('form').addEventListener('input', () => { if (avisouBranco) { avisouBranco = false; $('gmsg').textContent = ''; } });

  const msg = t => $('msg').textContent = t;""")
troca("""    const em = $('gmsg');

    em.textContent = '';""","""    const em = $('gmsg');
    if (!escreveu() && !avisouBranco) { avisouBranco = true; em.textContent = 'A carta ainda está em branco. Escreva algo ou toque de novo em “Finalizar a carta” para enviar assim mesmo.'; return; }
    avisouBranco = false;
    em.textContent = '';""")
troca("      await navigator.clipboard.writeText(campo.value);\n","      await navigator.clipboard.writeText(campo.value); levou = true;\n")
troca("        await navigator.share({title:'Carta animada', url});\n","        await navigator.share({title:'Carta animada', url}); levou = true;\n")
troca("""      msg('Se o download não começou, tente de novo em outro navegador.'); return true;""","""      levou = true; msg('Procure “' + nome + '” nos downloads do aparelho. Se o arquivo não estiver lá, tente em outro navegador.'); return true;""")

# --- PDF: o navegador sugere o título da página como nome do arquivo
troca("    window.addEventListener('afterprint', () => pagina.remove(), {once:true});","    const titulo = document.title; document.title = nomeArq('pdf').slice(0, -4);\n    window.addEventListener('afterprint', () => { pagina.remove(); document.title = titulo; }, {once:true});")

# --- Título da aba: cada tela tem o seu, para o histórico, as abas e os leitores de tela
troca("/* Mostra uma tela pelo nome. Usa","""const TITULOS = {ed:'Escrever uma carta', lab:'Temas', pronto:'Carta pronta', scene:'Chegou uma carta', termos:'Termos de uso', politica:'Privacidade'};
function darTitulo(){
  const m = telaVisivel(); if (!m) return;
  document.title = (TITULOS[m.id] ? TITULOS[m.id] + ' · ' : '') + 'Carta Animada';
}
new MutationObserver(darTitulo).observe(document.body, {subtree:true, attributes:true, attributeFilter:['hidden']});

/* Mostra uma tela pelo nome. Usa""")

# --- Resgate: aceita o link com texto ou pontuação em volta, como vem ao copiar a mensagem inteira
troca("async function lerCodigo(raw){\n try{","""async function lerCodigo(raw){
 const direto=await lerExato(raw);
 if(direto||!raw||raw.length>450000)return direto;
 /* Só os códigos 5 e 6 têm verificação de integridade: nos antigos, um pedaço poderia abrir como carta incompleta. */
 const achado=raw.match(/(?:cartaanimada\\.com\\.br|localhost|127\\.0\\.0\\.1)(?::\\d+)?[^\\s#]*#([56][A-Za-z0-9_-]+)/i)||raw.match(/^\\s*#?([56][A-Za-z0-9_-]+)/);
 return achado?lerExato(achado[1]):null;
}
async function lerExato(raw){
 try{""")
