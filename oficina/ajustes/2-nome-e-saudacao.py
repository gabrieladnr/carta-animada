# 22/12 noite: nome grande na abertura e nome automático na saudação
troca(".para{font-size:15px;opacity:.85}",""".para{display:flex;flex-direction:column;align-items:center;gap:2px;margin-bottom:6px;max-width:min(calc(100vw - 172px),760px);margin-inline:auto}
.para:empty{display:none}
.para-rotulo{font-size:16px;line-height:1.3}
/* o nome usa a mesma letra da carta (a fonte entra pelo JavaScript, em mostrarNome) */
.para-nome{font-size:calc(clamp(34px,9vw,50px)*var(--ajuste,1));line-height:1.08;overflow-wrap:anywhere;text-wrap:balance}
.para-nome.longo{font-size:calc(clamp(24px,6vw,36px)*var(--ajuste,1))}
.nome-saudacao{margin:-4px 0 14px;font-size:15px;line-height:1.45}
.form .nome-saudacao label{display:flex;flex-direction:row;justify-content:flex-start;margin:0;align-items:center;gap:8px;min-height:28px;font-weight:400;cursor:pointer}
.form .nome-saudacao input{width:20px;height:20px;min-height:0;margin:0;padding:0;flex:none}
.nome-saudacao output{display:block;overflow-wrap:anywhere}
.nome-saudacao output:empty{display:none}""")
troca("""placeholder="Querida,"></label>
   </fieldset>""","""placeholder="Querida," aria-describedby="previa-saudacao"></label>
   </fieldset>
   <div class="nome-saudacao">
    <label><input type="checkbox" id="saudacao-nome" checked> Incluir o nome na saudação</label>
    <output id="previa-saudacao" for="f-para f-saudacao saudacao-nome"></output>
   </div>""")
troca("  $('para').textContent = C.para ? 'Para: ' + C.para : '';","  mostrarNome();")
troca("function aplicar(recebe){","""/* Nome de quem recebe, em destaque na tela de abertura */
function mostrarNome(){
  const nome = C.para.trim(), alvo = $('para'); alvo.replaceChildren();
  if (!nome) return;
  const r = document.createElement('span'), n = document.createElement('span');
  r.className = 'para-rotulo'; r.textContent = 'Para ';
  n.className = 'para-nome' + (nome.length > 26 ? ' longo' : ''); n.textContent = nome;
  const letra = LETRAS.find(l => l[0] === C.letra);
  /* as manuscritas e a Pixel parecem menores no mesmo tamanho; a Máquina, maior */
  n.style.setProperty('--ajuste', {mao:1.2, cursiva:1.1, pixel:1.2, maquina:.9}[C.letra] || 1);
  if (letra) n.style.fontFamily = `'${letra[2]}', Fraunces, Georgia, serif`;
  alvo.append(r, n);
}
/* Junta o nome à saudação: "Querida," + Ana = "Querida Ana,"; "Bom dia!" + Ana = "Bom dia, Ana!".
   Se o nome (ou o primeiro nome) já está escrito, a saudação fica como está. */
function saudacaoComNome(saudacao, para){
  const s = saudacao.trim(), nome = para.trim();
  if (!s || !nome) return saudacao;
  const limpa = t => t.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().split(/[^\\p{L}\\p{N}]+/u).filter(Boolean);
  const ps = limpa(s), pn = limpa(nome);
  const contem = (' ' + ps.join(' ') + ' ').includes(' ' + pn.join(' ') + ' ');
  const primeiro = pn[0] && !/^(meus?|minhas?|nossos?|nossas?|os?|as?)$/.test(pn[0]) && ps.includes(pn[0]);
  if (!pn.length || contem || primeiro) return saudacao;
  /* separa as palavras da pontuação (ou emoji) do fim */
  const fim = s.match(/[^\\p{L}\\p{N})]*$/u)[0], inicio = s.slice(0, s.length - fim.length);
  if (!inicio) return saudacao;
  /* depois de "Querida", "Cara", "Dona"... não vai vírgula; depois de "Oi" ou "Bom dia", vai */
  const junto = /^(querid|car|prezad|amad|adorad|estimad|lind|amig|prim|ti)[oa]s?$|^(querid[oa]|car[oa]|prezad[oa]|amad[oa])\\([oa]s?\\)$|^(dona|senhora?|sra?|minha|meu|para|pra|pro|a|ao|vo|vovo|irmao?)$/;
  const ultima = inicio.split(/\\s+/).pop().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase();
  const r = inicio + (junto.test(ultima) ? ' ' : ', ') + nome + fim;
  return r.length > LIMITES.saudacao ? saudacao : r;
}
/* Põe a vírgula no fim da saudação quando ela termina sem pontuação nenhuma */
function comVirgula(saudacao){
  const s = saudacao.trim();
  return /[\\p{L}\\p{N})]$/u.test(s) && s.length < LIMITES.saudacao ? s + ',' : saudacao;
}
function aplicar(recebe){""")
# editor: o campo guarda o que a pessoa digitou; C.saudacao guarda a versão com o nome
troca("JSON.stringify({ate:Date.now()+semana,carta:C})","JSON.stringify({ate:Date.now()+semana,carta:C,saudacao:$('f-saudacao').value,comNome:$('saudacao-nome').checked})")
troca("""  function salvarRascunho(){
    try {
      if (guardar""","""  let digitada = null; /* saudação como foi digitada, sem o nome que o site acrescenta */
  function lerSaudacao(){
    const comNome = $('saudacao-nome').checked;
    C.saudacao = comVirgula(comNome ? saudacaoComNome($('f-saudacao').value, C.para) : $('f-saudacao').value);
    $('previa-saudacao').textContent = C.saudacao.trim() && (C.para.trim() && comNome || C.saudacao !== $('f-saudacao').value) ? 'Na carta: ' + C.saudacao.trim() : comNome && C.para.trim() && !C.saudacao.trim() ? 'Escreva uma saudação para o nome aparecer na carta.' : '';
  }
  function salvarRascunho(){
    try {
      if (guardar""")
troca("""      guardar.checked = true;
      if (!salvo.carta) salvarRascunho();""","""      guardar.checked = true;
      if (typeof salvo.saudacao === 'string') { digitada = salvo.saudacao.slice(0, LIMITES.saudacao); $('saudacao-nome').checked = salvo.comNome !== false; }
      if (!salvo.carta) { $('f-saudacao').value = C.saudacao; salvarRascunho(); }""")
a="  CAMPOS.forEach(k => $('f-' + k).value = C[k] || '');\n  for (const k in OPC)"
troca(a,"  CAMPOS.forEach(k => $('f-' + k).value = C[k] || '');\n  if (digitada !== null) $('f-saudacao').value = digitada;\n  lerSaudacao();\n  for (const k in OPC)")
troca("    CAMPOS.forEach(k => C[k] = $('f-' + k).value);","    CAMPOS.forEach(k => C[k] = $('f-' + k).value);\n    lerSaudacao();")
troca("    CAMPOS.forEach(k => $('f-' + k).value = C[k] || '');\n    for","    CAMPOS.forEach(k => $('f-' + k).value = C[k] || '');\n    $('saudacao-nome').checked = true; lerSaudacao();\n    for")
