# 9. Quem recebe também pode salvar a carta: PDF e página animada (.html), no fim da leitura
# (aplicado pelo montar.py, por cima dos outros ajustes)

# --- Os botões, logo abaixo da carta
troca("""<button class="again" id="again">Fechar e ver de novo</button>""","""<div class="guardar" role="group" aria-label="Guardar esta carta"><button type="button" class="again" id="ler-pdf">Salvar em PDF</button><button type="button" class="again" id="ler-html">Salvar com a animação (.html)</button></div>
  <p class="guardar-msg" id="ler-msg" role="status"></p><button class="again" id="again">Fechar e ver de novo</button>""")
troca(".ir-site{display:inline-flex;",""".guardar{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
.guardar-msg{margin:0;max-width:44ch;text-align:center;font-size:15px;line-height:1.45}
.guardar-msg:empty{display:none}
.ir-site{display:inline-flex;""")
troca("  $('again').hidden = C.anim === 'nenhuma';","  $('again').hidden = C.anim === 'nenhuma'; $('ler-msg').textContent = '';")

# --- As funções de salvar saem do editor, que não é montado para quem recebe
import re as _re
ini=s.index("  /* salvar */\n"); fim=s.index("  $('baixar').addEventListener('click'",ini)
salvar=s[ini:fim]; s=s[:ini]+s[fim:]
def _troca(a,b):
    global salvar
    assert salvar.count(a)>=1,a
    salvar=salvar.replace(a,b)
_troca("levou = true; msg(","msg(")   # quem marca é o botão da carta pronta: salvar uma carta recebida não protege a que está sendo escrita
_troca("async function salvar(nome, data, tipo){","async function salvar(nome, data, tipo, msg){")
_troca("""    const vaz = '<script id="dados" type="application/json">' + 'null<' + '/script>';\n""","""    /* no site a carta está vazia ("null"); no arquivo já baixado, a que veio dentro dele é trocada */
    const abre = '<script id="dados" type="application/json">', a = html.indexOf(abre), b = html.indexOf('<' + '/script>', a);
    if (a < 0 || b < 0) return null;\n""")
_troca("""    html = html.replace(vaz, () => '<script id="dados" type="application/json">' + dados + '<' + '/script>');\n""","    html = html.slice(0, a) + abre + dados + html.slice(b);\n")
salvar=_re.sub(r'^  ','',salvar,flags=_re.M)
a=s.index("  $('baixar-pdf').addEventListener('click', () => {\n"); b=s.index("\n  });\n",a)
imprimir=s[a:b].split("\n",1)[1]
s=s[:a]+"  $('baixar-pdf').addEventListener('click', () => imprimirCarta(msg));\n"+s[b+len("\n  });\n"):]
imprimir=_re.sub(r'^  ','',imprimir,flags=_re.M)
troca("  let levou = false;   /* a pessoa já copiou, compartilhou ou baixou esta carta */\n","")
troca("if (!await salvar(nomeArq('html'), html, 'text/html')) $('copiar').hidden = false;","if (await salvar(nomeArq('html'), html, 'text/html', msg)) levou = true; else $('copiar').hidden = false;")
troca("/* ---- editor e página de saída ---- */","""/* ---- salvar a carta: usado na carta pronta e no fim da carta recebida ---- */
let levou = false;   /* a pessoa já copiou, compartilhou ou baixou esta carta */
"""+salvar.replace("/* salvar */\n","")+"""function imprimirCarta(msg){
  if (typeof window.print !== 'function') { msg('Este aplicativo não salva em PDF. Abra a carta no navegador do aparelho e tente de novo.'); return; }
"""+imprimir+"""
}
const avisoLeitura = t => $('ler-msg').textContent = t;
$('ler-pdf').addEventListener('click', () => imprimirCarta(avisoLeitura));
$('ler-html').addEventListener('click', async () => {
  const html = montar();
  if (!html) { avisoLeitura('Não consegui montar o arquivo. Abra o link da carta de novo e tente outra vez.'); return; }
  await salvar(nomeArq('html'), html, 'text/html', avisoLeitura);
});

/* ---- editor e página de saída ---- */""")

# --- Textos do site
troca("<p>Quem recebe abre o link e escolhe ver a animação ou ir direto à leitura.</p>","<p>Quem recebe abre o link e escolhe ver a animação ou ir direto à leitura. No fim da carta, pode salvar uma cópia em PDF ou com a animação.</p>")
