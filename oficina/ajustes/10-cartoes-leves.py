# 10. Cartões de temas leves: o envelope de cada cartão só é desenhado quando chega perto da tela
# e sai quando se afasta. O texto, as cores e os botões ficam sempre lá, para a busca da página,
# o teclado, o leitor de tela e o percurso. (testes/medir.py confere o tamanho da página)
troca("  function desenharCartoes(temas){","""  /* cada .envbox guarda em "envelope" como se desenha; o olheiro chama quando ela está a menos de 500 px da tela */
  const olheiro = new IntersectionObserver(vistos => vistos.forEach(({target, isIntersecting}) => target.replaceChildren(...(isIntersecting ? [target.envelope()] : []))), {rootMargin:'500px 0px'});
  function desenharCartoes(temas){
    const minha = {...C}; olheiro.disconnect();""")
troca("      eb.append(envelopeEl(Object.assign({}, C, {papel:t.esc.papel || C.papel}, HERO[t.key])));\n      c.append(eb);","      eb.envelope = () => envelopeEl({...minha, papel:t.esc.papel || minha.papel, ...HERO[t.key]});\n      c.append(eb); olheiro.observe(eb);")
troca(".cartao .envbox{width:70%;margin:6px auto}",".cartao .envbox{width:70%;margin:6px auto;aspect-ratio:3/2}")

# o nome do carimbo P.S. continua em maiúsculas na descrição do cartão
troca("nm(DESENHOS, e.desenho).toLowerCase()","nm(DESENHOS, e.desenho).toLowerCase().replace('p.s.', 'P.S.')")
