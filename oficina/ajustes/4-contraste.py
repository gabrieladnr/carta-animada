# 23/12: cores que o teste de acessibilidade reprovou (contraste menor que 4,5 para 1)
def cor_do_tema(chave, **cores):
    """Troca cores de um tema da base ou dos novos; se a cor não existir no tema, acrescenta."""
    global s
    m=re.search(r'\["%s","[^"]*",\{'%re.escape(chave),s); assert m,chave
    i=m.end();j=s.index('}',i);corpo=s[i:j]
    for nome,valor in cores.items():
        corpo,n=re.subn(r'("?\b%s"?:)"#[0-9A-Fa-f]{6}"'%nome,lambda x:x[1]+'"%s"'%valor,corpo)
        if not n: corpo='%s:"%s",'%(nome,valor)+corpo
    s=s[:i]+corpo+s[j:]
# texto do botão "Abrir a carta"
cor_do_tema('classico',acct='#ffffff')
cor_do_tema('ipe',acc='#75638a')
cor_do_tema('verao',acct='#3a1208',tx='#ffffff')
cor_do_tema('primavera',acct='#3a0f1a')
cor_do_tema('cerrado',acct='#0a0704')
# texto sobre o fundo: o fundo escurece um pouco e o texto clareia
cor_do_tema('sitio',bg='#597832',tx='#fffaf0')
cor_do_tema('gatinhas',bg='#8f6070')
# a dica da abertura e a data dos termos ficavam apagadas por transparência
troca(".hint{margin:6px 0 0;opacity:.85}",".hint{margin:6px 0 0}")
troca(".legal .vigencia{font-size:14px;opacity:.75;",".legal .vigencia{font-size:14px;")
# rótulos em cobre sobre papel claro: um cobre mais escuro só para letra
troca('.step{font:600 13px/1 "Work Sans",sans-serif;color:var(--cobre)','.step{font:600 13px/1 "Work Sans",sans-serif;color:#8a4b27')
troca('letter-spacing:.04em;color:var(--cobre)}','letter-spacing:.04em;color:#8a4b27}')
# links dentro dos textos da página inicial: estavam no azul-claro padrão do navegador
troca(".legal a{color:var(--h2)}",".legal a,.bloco p a{color:var(--h2)}")
