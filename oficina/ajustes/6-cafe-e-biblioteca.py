# 6. Café com bolo ganha cena própria e o carimbo da biblioteca mostra a data em números
# (aplicado pelo montar.py, por cima dos outros ajustes)

# As cartas já enviadas guardam a animação antiga (gato dormindo ao lado do bolo) e continuam com ela.
troca('TEMA_ANIM["cafecombolo"]="cochilo"','TEMA_ANIM["cafecombolo"]="gatobolo"')

# A data da carta é texto livre. Se der para entender ("23 de dezembro de 2026" ou "3/1/27"),
# o carimbo usa dd/mm/aaaa; se não der, repete o que a pessoa escreveu.
troca("const VAZIA = {","""const MESES = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
function dataCurta(original){
  const texto = original.replace(/^\\s*(\\d{4})-(\\d{1,2})-(\\d{1,2})\\s*$/, '$3/$2/$1');
  const extenso = texto.match(/(\\d{1,2})\\s*º?\\s*(?:de\\s+)?([a-zç]{3,9})\\.?\\s*(?:de\\s+)?(\\d{4})/i), numeros = texto.match(/(?:^|\\D)(\\d{1,2})[\\/.-](\\d{1,2})[\\/.-](\\d{4}|\\d{2})(?!\\d)/);
  const [d, m, a] = extenso ? [+extenso[1], MESES.indexOf(extenso[2].slice(0, 3).toLowerCase()) + 1, extenso[3]] : numeros ? [+numeros[1], +numeros[2], numeros[3]] : [0, 0, ''];
  return d >= 1 && d <= 31 && m >= 1 && m <= 12 ? [String(d).padStart(2, '0'), String(m).padStart(2, '0'), a.length === 2 ? '20' + a : a].join('/') : original;
}
const VAZIA = {""")
