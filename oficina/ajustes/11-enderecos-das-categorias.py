# 11. Um endereço para cada categoria de temas: /temas/passeios, /temas/mesa-e-casa...
# (aplicado pelo montar.py, por cima dos outros ajustes; testes/usabilidade.py confere)
#
# Os endereços saem do nome das categorias, sem acento e com hífen. Categoria nova pede também
# as duas linhas dela em site/_redirects: testes/verificar.py avisa se faltar.
troca("""     /temas      -> #lab      (catálogo de temas)
""","""     /temas      -> #lab      (catálogo de temas)
     /temas/passeios, /temas/festas... -> #lab, já na categoria
""")
troca("""const USA_ROTAS = NO_SITE && !embutida;
""","""const USA_ROTAS = NO_SITE && !embutida;
/* /temas/passeios -> "Passeios": cada categoria do catálogo tem o seu endereço */
const rotaDaCategoria = nome => '/temas/' + nome.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().replace(/ /g, '-');
const CATEGORIA_DA_ROTA = Object.fromEntries(CATEGORIAS.map(([nome]) => [rotaDaCategoria(nome), nome]));
for (const r in CATEGORIA_DA_ROTA) ROTAS[r] = 'lab';
""")
troca("""  document.title = (TITULOS[m.id] ? TITULOS[m.id] + ' · ' : '') + 'Carta Animada';
}
""","""  const categoria = m.id === 'lab' && CATEGORIA_DA_ROTA[ROTA_DA_TELA.lab];
  document.title = (categoria ? categoria + ' · ' : '') + (TITULOS[m.id] ? TITULOS[m.id] + ' · ' : '') + 'Carta Animada';
}
/* Escolher uma categoria troca o endereço sem criar um passo no "voltar", que continua saindo do catálogo. */
$('lab-filtro').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const r = rotaDaCategoria(b.textContent);
  ROTA_DA_TELA.lab = CATEGORIA_DA_ROTA[r] ? r : '/temas';
  mudarEndereco(ROTA_DA_TELA.lab, true); darTitulo();
});
/* O contrário: deixa marcada a categoria que está no endereço. */
function categoriaDoEndereco(){
  if (ROTAS[caminho()] !== 'lab') return;
  const nome = CATEGORIA_DA_ROTA[caminho()] || 'Todos';
  const b = [...$('lab-filtro').children].find(x => x.textContent === nome);
  if (b && b.getAttribute('aria-pressed') !== 'true') b.click();
}
""")
troca("""  if (tela === 'lab') $('ir-lab').click();
""","""  if (tela === 'lab') { $('ir-lab').click(); if (USA_ROTAS) categoriaDoEndereco(); }
""")
