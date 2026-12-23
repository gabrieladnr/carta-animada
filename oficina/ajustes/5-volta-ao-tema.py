# 5. Página de temas: depois da prévia da animação, a pessoa volta ao tema em que tinha tocado
# (aplicado pelo montar.py, por cima dos outros ajustes)

# Ao abrir a prévia, guarda o botão tocado e a altura dele na tela. A rolagem automática do
# navegador fica desligada enquanto isso, porque ela levaria a página para o topo.
troca("b1.addEventListener('click', () => { VEL = 2;","b1.addEventListener('click', () => { voltaAoTema = {botao:b1, altura:b1.getBoundingClientRect().top}; if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; VEL = 2;")
troca("  const voltarLab = document.createElement('button');","""  /* Põe o tema de volta na mesma altura da tela e devolve o foco ao botão, para quem usa teclado ou leitor de tela. */
  let voltaAoTema = null;
  function reencontrarTema(){
    if (!voltaAoTema || !voltaAoTema.botao.isConnected) return;
    const {botao, altura} = voltaAoTema; voltaAoTema = null;
    scrollBy({top:botao.getBoundingClientRect().top - altura, behavior:'instant'});
    botao.focus({preventScroll:true});
    setTimeout(() => { if ('scrollRestoration' in history) history.scrollRestoration = 'auto'; }, 400);
  }
  const voltarLab = document.createElement('button');""")
troca("scene.hidden = true; voltarLab.hidden = true; lab.hidden = false; });","scene.hidden = true; voltarLab.hidden = true; lab.hidden = false; reencontrarTema(); });")

# Fechar a prévia pelo botão desfaz um passo do histórico, e o navegador avisa com "popstate".
# A tela certa já está aberta, então esse aviso é ignorado: mostrar a tela de novo levaria ao topo.
troca("  let previaAntes = false;","  let previaAntes = false, desfazendo = false;")
troca("else if (history.state && history.state.previa) history.back();","else if (history.state && history.state.previa) { desfazendo = true; history.back(); }")
troca("    if(tipoFragmento())return;\n    if (previaAberta())","    if (desfazendo) { desfazendo = false; return; }\n    if(tipoFragmento())return;\n    if (previaAberta())")
