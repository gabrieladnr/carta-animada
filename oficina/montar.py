"""Monta o site do Carta animada.

Lê a base (base/v12.html), aplica por cima os temas, as cenas e os ajustes, e grava
o resultado em ../site/index.html e ../site/404.html.

Como usar, na pasta do repositório:   python oficina/montar.py

Cada troca confere se encontrou o trecho esperado. Se um trecho da base mudou, o
programa para com erro em vez de gerar um site quebrado.
"""
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
import re,json,hashlib,base64,random
from urllib.parse import quote
s=open('base/v12.html',encoding='utf-8').read()
def troca(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
def lista(nome,extra):
    "acrescenta itens no fim de um catálogo de uma linha só"
    global s
    m=re.search(r'^const '+nome+r' = \[\[.*\]\];$',s,re.M); assert m,nome
    l=m[0]; s=s.replace(l,l[:-2]+','+','.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in extra)+'];')
P=[["sementes","Papel-semente","#efe9d6"],["cordel","Folheto de cordel","#eadfc4"],["ceunoite","Céu noturno","#1b2440"],["petalas","Pétalas de ipê","#fbf3d6"],["musgo","Musgo","#16291f"],["ficha","Ficha de biblioteca","#f6efdc"],["ingresso","Ingresso","#fff1d6"],["passagem","Passagem de trem","#f0e2c0"],["grimorio","Folha de grimório","#e6deec"],["pergaminho","Pergaminho","#e8d3a0"],["pitangas","Galho de pitanga","#fff3e2"],["envelhecido","Papel envelhecido","#e9dcbd"],["folhasoutono","Folhas de outono","#fdf3df"],["flocos","Flocos de neve","#f4f9fd"],["trevos","Trevos e cogumelos","#f8f2dc"],["podefada","Pó de fada","#fbf1fb"],["mapaestelar","Mapa estelar","#e9edf9"],["chuvafina","Marcas de chuva","#e3e9ee"],["escamas","Beira de rio","#e6f1ea"],["ondas","Marca-d'água de ondas","#e4f0ea"],["fibra","Fibra de folha","#eef0da"]]
D=[["grao","Grão de café"],["semente","Semente"],["gota","Gota"],["florman","Flor de mandacaru"],["floripe","Flor de ipê"],["vagalume","Vaga-lume"],["bromelia","Bromélia"],["cogumelo","Cogumelo"],["livro","Livro"],["pipoca","Pipoca"],["trem","Trem"],["caldeirao","Caldeirão"],["pitanga","Pitanga"],["guardachuva","Guarda-chuva"],["floco","Floco de neve"],["asas","Asas de fada"],["gnomo","Gnomo"],["planeta","Planeta"],["barquinho","Barquinho de papel"],["fogueira","Fogueira"],["peixe","Peixe"],["cuia","Cuia"],["tuiuiu","Tuiuiú"],["pluma","Pena"],["vitoria","Vitória-régia"]]
A=[["cafe","Café na varanda"],["broto","Broto crescendo"],["matilde","Matilde na moita"],["banho","Jato e arco-íris"],["asabranca","Asa-branca e chuva"],["mandacaru","Mandacaru abrindo"],["ipe","Chuva de ipê"],["cupinzeiro","Cupinzeiro de luz"],["bromelia","Neblina e bromélia"],["cogumelos","Cogumelos brilhando"],["livro","Livro aberto"],["bilheteria","Bilheteria do cinema"],["trem","Trenzinho na serra"],["caldeirao","Caldeirão borbulhando"],["pena","Pena e pergaminho"],["pitangueira","Pitangueira crescendo"],["aniversario","Aniversário"],["correioelegante","Correio elegante"],["veraopassado","Garrafa na praia"],["recomeco","Broto no tronco"],["jardimsecreto","Portão do jardim secreto"],["outono","Folhas ao vento"],["inverno","Boneco de neve"],["fadas","Fadas nas campânulas"],["gnomos","Casinha dos gnomos"],["foguete","Foguete dos correios"],["lobocerrado","Lobo-guará no cerrado"],["chuvatriste","Barquinho na chuva"],["queroquero","Quero-quero no capim"],["fogodechao","Fogueira e estrelas"],["tuiuiu","Tuiuiú e cheia"],["luanagua","Lua na água"],["arara","Arara e chuva"],["vitoriaregia","Vitória-régia abrindo"]]
E=[["bolso","Bolso de biblioteca","#cfae7c"],["estacao","Carimbo de estação","#efe3c6"]]
exec(open('zodiaco.py',encoding='utf-8').read());P+=ZP;D+=ZD;A+=ZA
exec(open('anonovo.py',encoding='utf-8').read())
A+=[["gatobolo","Bolo que vira gato"]]
exec(open('marca.py',encoding='utf-8').read())
exec(open('caramelo.py',encoding='utf-8').read())
exec(open('lavanda.py',encoding='utf-8').read())
lista('PAPEIS',P);lista('ENVS',E);lista('CERAS',CE);lista('ANIMS',A)
m=re.search(r'^const DESENHOS = .*$',s,re.M)[0]
troca(m,m.replace('["liso"',','.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in D)+',["liso"'))
# --- temas: nome, papel, letra, envelope, lacre, carimbo, animação, tinta, cores da planilha
T=[("cafe","Varanda com café","Manchado de café","Bilhete","Kraft","Marrom pedra",D[0][1],A[0][1],"","A9BF9A 5A3A29 FFF7EF B5784A D9A679 8A5632 5A3A29 EDE4D3 B5784A 7F9468"),
("broto","Canteiro que brota",P[0][1],"À mão","Kraft","Terracota",D[1][1],A[1][1],"","C9D6A8 3F6B35 FFFFFF C46A42 E59A72 9A4C2A 3F6B35 F4EFDC E3A63A C46A42"),
("matilde","Entrega da Matilde","Pautado","À mão","Areia","Ferrugem","Patinha",A[2][1],"","3F6B4A E8B98A 2B1A10 A8744A CFA07A 7C5232 A8744A F3E8D4 7FA065 D98C8C"),
("banho","Banho de mangueira","Azul-água","Bilhete","Amarelo-sol","Azul-mar",D[2][1],A[3][1],"","1F6F94 FFD23F 1C2A33 2F9E6E 7CCFA8 1F7350 FFD23F FFFFFF 2F9E6E F2704F"),
("caatingadia","Caatinga · dia",P[1][1],"Antiga","Ferrugem","Verde",D[3][1],A[4][1],"","E3CDA4 A3472A FFF7E8 7FA35A A9C784 587A3B A3472A F2E4C4 7FA35A D9A441"),
("caatinganoite","Caatinga · noite",P[2][1],"Serifa","Azul-escuro","Prata","Lua",A[5][1],"Branca","1E2747 E9E2C8 1B2440 6F8F6A 9DB894 4C6A49 E9E2C8 2F3C66 7E9A78 D8A7B8"),
("cerradodia","Cerrado · dia",P[3][1],"À mão","Mostarda","Terracota",D[4][1],A[6][1],"","8F3D22 F5C518 2E1A0C F2B90F FFDD66 BF8C00 F2B90F FFF4D1 A8482A 8F9A4A"),
("cerradonoite","Cerrado · noite","Preto","Pixel","Marrom pedra","Verde-limão",D[5][1],A[7][1],"Branca","2A1B1E B8E986 1A2410 7A4A35 A06A4E 54301F B8E986 4A2E28 7A4A35 E0C27A"),
("matadia","Mata Atlântica · dia","Verde-claro","Clássica","Vegetal","Roxo",D[6][1],A[8][1],"","8FB0A3 4A2F6B FFFFFF D94F70 F08CA2 A83350 6A4A94 EAF1EA 3F7A5A D94F70"),
("matanoite","Mata Atlântica · noite",P[4][1],"À mão","Verde-folha","Azul-água",D[7][1],A[9][1],"Branca","10241C 8FF0C0 0E2018 5C8F76 8FC2A6 3C6650 8FF0C0 1F4434 5C8F76 C7B5E8"),
("biblioteca","Bilhete de biblioteca","Ficha de biblioteca","À mão","Bolso de biblioteca","Vinho","Livro","Livro aberto","Azul Bic","DCCBA6 1F3F8F FFFFFF 9A3B3B CF7A6E 6E2626 1F3F8F F6EFDC 9A3B3B F6EFDC"),
("cinema","Cinema","Ingresso","Máquina de escrever","Vinho","Dourado","Pipoca","Bilheteria do cinema","","2B1530 F2C14E 2A1020 B3273D F0707F 7C1526 B3273D FFF1D6 F2C14E 5B2A63"),
("trem","Linha de Minas","Passagem de trem","Clássica","Carimbo de estação","Ferrugem","Trem","Trenzinho na serra","Marrom pedra","BFD3D6 6B3A22 FFF6E3 A63D2F DB7A63 74281D 6B3A22 F3E6C8 4F7A5A C99A3F"),
("bruxa","Bruxa da floresta","Folha de grimório","Cursiva","Roxo","Verde-limão","Caldeirão","Caldeirão borbulhando","","2A2438 9BD65A 17210F 6B4A8F A585CC 452D63 9BD65A 3A3250 6B4A8F E08A3C"),
("pergaminho","Pergaminho antigo","Pergaminho","Antiga","Kraft","Vinho","Inicial","Pena e pergaminho","","4A3526 D9A441 2A1A0E 8E2F2A C9665C 5F1B18 D9A441 F0DFB4 8E2F2A 6B4A30"),
("pitanga","Pitanga","Galho de pitanga","Bilhete","Laranja","Roxo","Pitanga","Pitangueira crescendo","","F2A65A 6A3D8F FFFFFF E0452C F9866B A82C18 E8622C FFF0DC 6A3D8F F2B544"),
("folhas","Outono","Folhas de outono","Antiga","Laranja","Ferrugem","Folha","Folhas ao vento","","F2C879 9A3818 FFF8EC D8541E F58A3C A33D1B D8541E FFF0D0 E8A322 8A4A22"),
("neve","Inverno","Flocos de neve","Clássica","Branco","Azul-mar","Floco de neve","Boneco de neve","","B4D8EE 2F5F8A FFFFFF C8323E EE7078 8E1F2B 7FB4D6 FFFFFF C8323E DCEFFA"),
("fadas","Fadas","Pó de fada","Cursiva","Lilás","Rosa","Asas de fada","Fadas nas campânulas","","553A86 FFD6EA 3A2456 E88AC0 FFC4E1 B55A92 FFD6EA 7A5CB0 8FE3D0 FFE9A8"),
("gnomos","Gnomos","Trevos e cogumelos","Bilhete","Kraft","Vermelho","Gnomo","Casinha dos gnomos","","3F6B3C F2C95C 2A1A10 C8322B EE6A58 8F1F1C C8322B FFF5DC 6F9ED0 8A5630"),
("espacial","Correio espacial","Mapa estelar","Máquina de escrever","Amarelo-sol","Laranja","Planeta","Foguete dos correios","","1B1F45 F2C95C 14183A E8574A FF9C86 A83228 7FE0D0 2F3A78 E8574A F2C95C"),
("fogueira","Noite de fogueira","Céu noturno","Antiga","Marrom pedra","Laranja","Fogueira","Lobo-guará na fogueira","Branca","1C1A33 F28C38 23140C D9622B F9A35E 9A3D16 F28C38 3A2F52 C2472A F2C46A"),
("rio","Rio da ariranha","Beira de rio","À mão","Verde-folha","Azul-água","Peixe","Ariranha no rio","","1F4F4A F0D9A0 1C2F2A 8A5A3C B98560 5E3A25 F0D9A0 2F7A78 8A5A3C 9FCFB0"),
("chuvatriste","Chuva triste","Marcas de chuva","Máquina de escrever","Cinza","Azul-escuro","Barquinho de papel","Barquinho na chuva","","2B3442 A9BECF 1B2430 6F8496 A3B5C4 4C5E6E A9BECF 3F4C5E 6F8496 C9A86A"),
("pampadia","Pampa · dia","Areia","Cursiva","Azul-água","Marrom pedra","Cuia","Quero-quero no capim","","9CC3DB 6B4226 FFF6E6 8A5A34 B98755 633D20 6B4226 F1E8D2 8DB255 5E94B8"),
("pampanoite","Pampa · noite","Céu noturno","Antiga","Preto","Laranja","Fogueira","Fogueira e estrelas","Branca","141B33 F28C38 1A120A 7E4A2B AB6E45 59321B F28C38 26315A F6C667 7E4A2B"),
("pantanaldia","Pantanal · dia","Marca-d'água de ondas","Sem serifa","Azul-mar","Vermelho","Tuiuiú","Tuiuiú e cheia","","BFE0DC A8301F FFFFFF F5F2EA FFFFFF B8B3A6 A8301F F5F2EA 2B2B2B 5B9A5F"),
("pantanalnoite","Pantanal · noite","Cinza","Clássica","Azul-escuro","Dourado","Vaga-lume","Lua na água","","14323D F3D77A 14262E 5F8C94 8FB8BE 3F646B F3D77A 1F4A58 DCE6E8 5F8C94"),
("amazoniadia","Amazônia · dia","Fibra de folha","Serifa","Verde-folha","Vermelho","Pena","Arara e chuva","","1F5A3C F2B92E 2A1A0E D63A2F F2796B 9E241C C9302C F3EBD0 F2B92E 2F6FB5"),
("amazonianoite","Amazônia · noite","Rosa","Cursiva","Verde-folha","Verde-escuro","Vitória-régia","Vitória-régia abrindo","","0F2A2E F2B8CC 2A1320 4E8A5B 82B88C 356540 F2B8CC FFF3F6 3C7A55 1F4A50")]
T+=ZT
T+=T_ANONOVO
T+=T_MARCA
T+=T_CARAMELO
T+=T_LAVANDA
rgb=lambda h:[int(h.lstrip('#')[i:i+2],16) for i in(0,2,4)]
hx=lambda v:'#'+''.join('%02x'%max(0,min(255,round(x))) for x in v)
mix=lambda a,b,t:hx([x+(y-x)*t for x,y in zip(rgb(a),rgb(b))])
def lum(h):
    v=[x/255 for x in rgb(h)];v=[x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in v];return .2126*v[0]+.7152*v[1]+.0722*v[2]
def con(a,b):
    a,b=sorted((lum(a),lum(b)));return(b+.05)/(a+.05)
linhas=[];plan=[]
for k,nome,pap,let,env,cera,des,ani,tinta,cs in T:
    bg,acc,acct,cx,cx3,cx2,s1,s2,s3,s4=['#'+x.lower() for x in cs.split()]
    esc,cla=mix(bg,'#000000',.8),mix(bg,'#ffffff',.9)
    tx=max((esc,cla),key=lambda c:con(c,bg)); claro=tx==esc
    # destaque do título: a primeira cor do tema com contraste de pelo menos 4,5
    ti=next((c for c in (cx3,s1,cx,s4,cx2,acc) if con(c,bg)>=4.5),None) or tx
    h2=next(c for c in [mix(bg,'#000000',t/20) for t in range(20)] if con(c,'#ede4d3')>=5)
    cor=dict(bg=bg,bg2=mix(bg,'#000000',.22),tx=tx,ti=ti,h2=h2,acc=acc,acct=acct,cx=cx,cx2=cx2,cx3=cx3,cxd=mix(cx,cx3,.35),cxd2=mix(cx3,'#ffffff',.4),s1=s1,s2=s2,s3=s3,s4=s4); cor.update(CORES_MARCA.get(k,{})); tx,ti,h2=cor['tx'],cor['ti'],cor['h2']
    print(nome,'tx %.1f ti %.1f acct %.1f h2 %.1f'%(con(tx,bg),con(ti,bg),con(acct,acc),con(h2,'#ede4d3')))
    linhas.append('  ["%s","%s",{%s}]'%(k,nome,','.join('%s:"%s"'%i for i in cor.items())))
    plan.append([nome,pap,let,env,cera,des,ani]+([tinta] if tinta else []))
i=s.index('\n];\nTEMAS.push(')
s=s[:i]+',\n  /* jardim e biomas (aba "Temas Jardim e Biomas" da planilha, 22/12/2026) */\n'+',\n'.join(linhas)+s[i:]
m=re.search(r'^const PLANILHA_TEMAS = .*$',s,re.M)[0]
troca(m,m[:-2]+',\n  /* aba "Temas Jardim e Biomas" */\n  '+',\n  '.join(json.dumps(p,ensure_ascii=False) for p in plan)+'];')
troca("const VERSAO_TEMAS = '2026-12-22g';","const VERSAO_TEMAS = '2026-12-22m';")
# miniaturas: nestes temas o par fundo + caixa não representa bem
troca('const MINI = {','const MINI = {caatingadia:["#e3cda4","#7fa35a"], caatinganoite:["#1e2747","#e9e2c8"], cerradodia:["#8f3d22","#f2b90f"], cerradonoite:["#2a1b1e","#b8e986"], matanoite:["#10241c","#8ff0c0"], cinema:["#2b1530","#f2c14e"], bruxa:["#2a2438","#9bd65a"], pitanga:["#f2a65a","#6a3d8f"], ')
# --- carimbos do lacre
IC={'grao':["...xxx...","..xxx.xx.",".xxxx.xxx",".xxx.xxxx","xxxx.xxx.","xxx.xxxx.","xx.xxxx..",".xxxxx...","..xxx...."],
'semente':["....x....","...xxx...","..xxxxx..","..xx.xx..",".xxx.xxx.",".xxx.xxx.",".xxxxxxx.","..xxxxx..","...xxx..."],
'gota':["....x....","....x....","...xxx...","..xxxxx..","..xxxxx..",".xxxxx.x.",".xxxxx.x.","..xxx.x..","...xxx..."],
'florman':["....x....",".x..x..x.",".xx.x.xx.","..xxxxx..","x.xx.xx.x","xxx...xxx",".xxx.xxx.","...xxx...","....x...."],
'floripe':["..xx.xx..",".xxx.xxx.",".xxxxxxx.","..x...x..","xxx...xxx","xxxx.xxxx",".xx.x.xx.","...xxx...","...xxx..."],
'vagalume':["x...x...x",".x.xxx.x.","...xxx...",".xxx.xxx.","xxxx.xxxx",".xxx.xxx.","...xxx...",".x.....x.","x...x...x"],
'bromelia':["....x....","..x.x.x..","..xxxxx..","x..xxx..x","xx.xxx.xx",".xx.x.xx.","..xxxxx..","...xxx...","....x...."],
'cogumelo':["...xxx...","..xx.xxx.",".xxxxxxx.","xx.xxx.xx","xxxxxxxxx","...xxx...","...xxx...","...xxx...","..xxxxx.."],
'livro':[".........","xxx...xxx","xxxx.xxxx","x..x.x..x","xxxx.xxxx","x..x.x..x","xxxx.xxxx",".xxx.xxx.","....x...."],
'pipoca':[".xx.xx...","xxxxxxxx.","xx.xxx.xx",".xxxxxxx.","x.x.x.x.x","x.x.x.x.x",".x.x.x.x.",".x.x.x.x.",".xxxxxxx."],
'trem':["xx....xx.","xx....xx.","xxxx..xx.","x..x..xx.","x..xxxxxx","xxxxxxxxx","xxxxxxxxx",".xx..xx.x",".xx..xx.."],
'caldeirao':["..x...x..","....x....","xxxxxxxxx",".x.....x.","xxxxxxxxx","xxxxxxxxx","xxxxxxxxx",".xxxxxxx.",".xx...xx."],
'pitanga':["....x....","..x.x.x..","...xxx...",".xxxxxxx.","xx.xxx.xx","xx.x.x.xx","xx.x.x.xx",".x.xxx.x.","..xx.xx.."],
'guardachuva':["....x....","..xxxxx..",".xxxxxxx.","xxxxxxxxx","x.xx.xx.x","....x....","....x....","..x.x....","..xxx...."],
'floco':["....x....",".x..x..x.","..x.x.x..","...xxx...","xxxxxxxxx","...xxx...","..x.x.x..",".x..x..x.","....x...."],
'asas':["xx.....xx","xxx...xxx","xxxx.xxxx","xxxx.xxxx",".xxx.xxx.","...x.x...",".xxx.xxx.","xxx...xxx",".x.....x."],
'gnomo':["....x....","...xxx...","...xxx...","..xxxxx..",".xxxxxxx.","..x.x.x..",".xxxxxxx.","..xxxxx..","...xxx..."],
'cuia':[".......x.","......x..",".xxxxx...","xxxxxxx..",".xxxxx...","xxxxxxx..","xxxxxxx..","xxxxxxx..",".xxxxx..."],
'tuiuiu':["..xxx....",".xxxxxxxx","..xx.....","...xx....","..xxxxx..",".xxxxxxx.","..xxxxx..","...x.x...","...x.x..."],
'pluma':["......xxx","....xxxxx","...xxx.xx","..xxx.xx.","..xx.xxx.",".xx.xxx..",".x.xxx...",".xx......","x........"],
'vitoria':["....x....","..x.x.x..",".xx.x.xx.",".xxxxxxx.","xxx.x.xxx",".xxxxxxx.","..xxxxx..",".........","xxxxxxxxx"],
'barquinho':["....x....","...xx....","..xxx....",".xxxx....","....x....","xxxxxxxxx",".xxxxxxx.","..xxxxx..","........."],
'fogueira':["....x....","...xx....","...xxx...","..xxxx.x.",".xx.xxxx.",".xx..xxx.","..xx.xx..","xx.xxx.xx","..xx.xx.."],
'peixe':[".........","...xxx...","x.xxxxx..","xxxxxx.x.","xxxxxxxxx","xxxxxxxx.","x.xxxxx..","...xxx...","........."],
'planeta':["...xxx..x","..xxxxxxx",".xxxxxxx.",".xxxxxx.x",".xxxxx.xx","xxxx..xxx","xx..xxxx.","x.xxxxx..","...xxx..."]}
IC.update(ZIC);IC.update(IC_ANONOVO);IC.update(IC_MARCA);IC.update(IC_CARAMELO);IC.update(IC_LAVANDA)
troca('const ICON = {\n','const ICON = {\n'+''.join('  %s:%s,\n'%(k,json.dumps(v,separators=(',',':'))) for k,v in IC.items()))
# --- link: opções novas entram numa lista à parte, só do formato 3/4
V12=['amorverao','veraopassado','jardimsecreto','recomeco','cartasguardadas','depoisdachuva','correioelegante','cerrado','cafecombolo','aniversario']
novos=[[p[0] for p in P],[],[e[0] for e in E],[c[0] for c in CE],[d[0] for d in D],['amorverao']+[a[0] for a in A],V12+[t[0] for t in T],[],[]]
i=s.index('\n',s.index('const opcoesV3='))+1
s=s[:i]+'''/* As listas acima são imutáveis: os links já enviados guardam a POSIÇÃO de cada opção.
   As opções criadas depois entram aqui, sempre no fim. Só os formatos 3 e 4 as conhecem;
   o formato 5 recusa a carta e codificar() usa sozinho o formato anterior. */
const opcoesV4=opcoesV3.map((l,i)=>l.concat('''+json.dumps(novos,separators=(',',':'))+'''[i]));
'''+s[i:]
troca('const j=opcoesV3[i-7].indexOf(x);if(j>=0&&j<255)','const j=opcoesV4[i-7].indexOf(x);if(j>=0&&j<255)')
troca('arr[i]=opcoesV3[i-7][j];continue','arr[i]=opcoesV4[i-7][j];continue')
# --- integração com a v12: animações com nome próprio, chuva, contraste e links já criados nela
def troca2(a,b_,n): troca(a,b_,n)
s=s.replace("C.tema==='correioelegante'","C.anim==='correioelegante'")
troca(":['varal','Toque nas bandeirinhas para receber o correio elegante.']",":['correioelegante','Toque nas bandeirinhas para receber o correio elegante.']")
troca("C.anim === 'amorverao' ? 'cupido' : C.anim) !== k","C.anim === 'amorverao' ? 'cupido' : C.anim === 'correioelegante' ? 'varal' : C.anim) !== k")
troca("} else if (C.anim === 'varal') {","} else if (C.anim === 'varal' || C.anim === 'correioelegante') {")
# cenas antigas de aniversário, verão passado e recomeço: saem, porque agora são cenas próprias
for k in ("veraopassado:['cupido'","aniversario:['cochilo'","recomeco:['jardim'"):
    i=s.index(k,s.index('const dicas={'));j=s.index(']',i)+1
    if s[j]==',': j+=1
    elif s[i-1]==',': i-=1
    s=s[:i]+s[j:]
def corta(ini,fim):
    global s
    assert s.count(ini)==1,ini; i=s.index(ini);j=s.index(fim,i+5);s=s[:i]+s[j:]
corta("  } else if (C.anim === 'jardim' && C.tema === 'recomeco') {","  } else if (")
corta("  } else if (C.anim === 'cupido' && C.tema === 'veraopassado') {","  } else if (")
troca("(C.tema==='recomeco'?`<g visibility=\"hidden\">${plantas}</g>`:plantas)","plantas")
troca("['cafecombolo','aniversario'].includes(C.tema)","C.tema==='cafecombolo'",2)
i=s.index("    if(C.tema==='aniversario'){sv.query");j=s.index("    else{const g=$('cafe-gato')",i);s=s[:i]+s[j:].replace("    else{const g=$('cafe-gato');g.dataset.f='O';await wait(350);g.dataset.f='E';await wait(400);g.dataset.f='A';}","    const g=$('cafe-gato');g.dataset.f='O';await wait(350);g.dataset.f='E';await wait(400);g.dataset.f='A';",1)
troca("    const festa=C.tema==='aniversario';\n","    const festa=false;\n")
troca("  const tarde = C.anim==='cupido' && C.tema==='veraopassado';","  const tarde = false;")
for a,b_ in (('TEMA_ANIM["veraopassado"]="cupido"','TEMA_ANIM["veraopassado"]="veraopassado"'),('TEMA_ANIM["recomeco"]="jardim"','TEMA_ANIM["recomeco"]="recomeco"'),('TEMA_ANIM["correioelegante"]="varal"','TEMA_ANIM["correioelegante"]="correioelegante"'),('TEMA_ANIM["aniversario"]="cochilo"','TEMA_ANIM["aniversario"]="aniversario"'),
  ('TEMA_PADRAO["cartasguardadas"]={"papel":"manchado"','TEMA_PADRAO["cartasguardadas"]={"papel":"envelhecido"'),
  ('TEMA_PADRAO["depoisdachuva"]={"papel":"cinza","letra":"mao","envelope":"cinza","cera":"mar","desenho":"liso"','TEMA_PADRAO["depoisdachuva"]={"papel":"cinza","letra":"mao","envelope":"cinza","cera":"mar","desenho":"guardachuva"'),
  ('HERO["depoisdachuva"]={"envelope":"cinza","cera":"mar","desenho":"liso"}','HERO["depoisdachuva"]={"envelope":"cinza","cera":"mar","desenho":"guardachuva"}')): troca(a,b_)
# contraste mínimo de 4,5 nos botões e textos de quatro temas da v12
def cor(tema,**k):
    global s
    i=s.index('["%s","'%tema,s.index('TEMAS.push('));j=s.index('}]',i);l=s[i:j]
    for c,v in k.items():
        l,n=re.subn(r'"%s":"#[0-9A-Fa-f]{6}"'%c,'"%s":"%s"'%(c,v),l);assert n==1
    s=s[:i]+l+s[j:]
cor('jardimsecreto',acct='#fff6e6');cor('cartasguardadas',acct='#fff6e6');cor('cerrado',acct='#120d08',tx='#fffaf0',ti='#fffaf0');cor('aniversario',tx='#2b1d3f',ti='#2b1d3f')
# links criados na v12 guardavam o tema por extenso: isso permite reconhecê-los e trocar a animação antiga pela nova
troca("if(j!==255){arr[i]=opcoesV4[i-7][j];continue}}","if(j!==255){arr[i]=opcoesV4[i-7][j];continue}if(i===13)arr.porExtenso=true}")
troca(" return link.length<antigo.length?link:antigo;"," /* temas novos usam sempre este formato (veja ANIM_DA_V12) */\n return link.length<antigo.length||opcoesV4[6].indexOf(c.tema)>=opcoesV3[6].length?link:antigo;")
troca("  return valida(c);\n}\n\n","  if((arr.porExtenso||h[0]==='2')&&ANIM_DA_V12[c.tema]===c.anim)c.anim=TEMA_ANIM[c.tema];\n  return valida(c);\n}\n/* Na versão 12, quatro temas pegavam emprestada a animação de outro. As cartas\n   feitas nela abrem com a animação própria do tema. */\nconst ANIM_DA_V12={aniversario:'cochilo',correioelegante:'varal',veraopassado:'cupido',recomeco:'jardim'};\n\n")
# chuva: gotas inteiras, sem inclinação nem meia transparência, em duas camadas, com respingos no chão
i=s.index(" for(let i=0;i<36;i++){const d=document.createElement('i')");j=s.index("\n",i)
s=s[:i]+'''  const gota=(css,cls)=>{const d=document.createElement('i');d.className=cls;d.style.cssText=css;el.append(d)};
  for(let i=0;i<64;i++){const perto=i%2,ms=perto?760:1150;gota(`left:${(i*61.8)%100}%;animation-duration:${ms}ms;animation-delay:-${(i*137)%ms}ms`,perto?'perto':'longe')}
  for(let i=0;i<14;i++)gota(`left:${(i*23+7)%100}%;top:${72+(i*11)%24}%;animation-delay:-${(i*173)%900}ms`,'respingo');'''+s[j:]
troca("z-index:1;overflow:hidden'","z-index:0;overflow:hidden'")
i=s.index("@keyframes chuvaNova");j=s.index("\n",s.index("#chuva-nova i{animation:none!important}",i));s=s[:i]+'''/* Depois da chuva: caixa menor e chuva em pixels nítidos, atrás dos textos */
[data-tema=depoisdachuva] #box{width:min(52vw,264px);margin-top:26px}
.scene .go,.scene .ler-direto{position:relative;z-index:1}
#chuva-nova i{position:absolute;display:block}
#chuva-nova .perto{top:-24px;width:4px;height:20px;background:linear-gradient(#a9c9da 0 8px,#f2fbff 8px);animation:chuvaNova linear infinite}
#chuva-nova .longe{top:-24px;width:2px;height:12px;background:#8fb3c8;animation:chuvaNova linear infinite}
#chuva-nova .respingo{width:4px;height:4px;background:#f2fbff;box-shadow:-8px 4px 0 #cfe6f1,8px 4px 0 #cfe6f1,-14px 8px 0 #a9c9da,14px 8px 0 #a9c9da;animation:respingo .9s steps(1) infinite}
@keyframes chuvaNova{to{transform:translateY(calc(100vh + 40px))}}
@keyframes respingo{0%{opacity:1}22%{opacity:.6}40%,100%{opacity:0}}
@media(prefers-reduced-motion:reduce){#chuva-nova i{animation:none!important}#chuva-nova .perto,#chuva-nova .longe{top:40%}}'''+s[j:]
# --- pombo e pomba: o desenho olha para a esquerda, então a saída também é para a esquerda
troca("{transform:'translate(-6%,-22%) rotate(-6deg)', offset:.4},{transform:'translate(-2%,-46%) rotate(-2deg)', offset:.8}","{transform:'translate(-6%,-22%) rotate(6deg)', offset:.4},{transform:'translate(-2%,-46%) rotate(2deg)', offset:.8}")
troca("{transform:'translate(8%,-60%) rotate(-10deg)', offset:.25},{transform:'translate(120vw,-120vh) rotate(-18deg)', opacity:1}","{transform:'translate(-14%,-50%) rotate(8deg)', offset:.25},{transform:'translate(-120vw,-70vh) rotate(14deg)', opacity:1}")
troca("{duration:1500, easing:'cubic-bezier(.5,0,.8,.6)'}","{duration:1150, easing:'cubic-bezier(.3,.1,.8,.7)'}")
# --- cena: botão, desenho e abertura
troca('  <button class="go" id="go">','  <!-- Cenas de jardim e bioma: um botão só para todas (veja CENAS no script) -->\n  <button class="gato cena" id="cena-sitio" hidden><svg viewBox="0 0 80 32" aria-hidden="true" id="sv-cena-sitio"></svg></button>\n  <button class="go" id="go">')
troca('/* Monta a folha da carta (papel,',open('cenas/1-jardim-e-biomas.js',encoding='utf-8').read().replace('/* Mostra e desenha a cena',open('cenas/2-biblioteca-cinema-trem-bruxa.js',encoding='utf-8').read()+open('cenas/3-aniversario-verao-recomeco.js',encoding='utf-8').read()+open('cenas/4-estacoes-carteiro-magia.js',encoding='utf-8').read()+open('cenas/5-chuva-triste.js',encoding='utf-8').read()+open('cenas/6-gato-e-lobo-no-cerrado.js',encoding='utf-8').read()+open('cenas/7-pampa-pantanal-amazonia.js',encoding='utf-8').read()+open('cenas/8-zodiaco.js',encoding='utf-8').read()+open('cenas/9-ano-novo.js',encoding='utf-8').read()+open('cenas/10-cafe-com-bolo.js',encoding='utf-8').read()+open('cenas/11-propostas-de-marca.js',encoding='utf-8').read()+open('cenas/12-caramelo-xicara-boletos.js',encoding='utf-8').read()+open('cenas/13-lavanda.js',encoding='utf-8').read()+'/* Mostra e desenha a cena')+'\n/* Monta a folha da carta (papel,')
troca("desenharNoel(); desenharVaral();\n  $('envpx')","desenharNoel(); desenharVaral(); desenharCenaSitio();\n  $('envpx')")
troca("desenharAriranha(); desenharGatas();\n  aplicarTema();","desenharAriranha(); desenharGatas(); desenharCenaSitio();\n  aplicarTema();")
troca("  if (C.anim === 'panela') {\n    await ok(","  if (CENAS[C.anim]) {\n    env = await abrirCenaSitio({ok, T, ciclo});\n  } else if (C.anim === 'panela') {\n    await ok(")
troca("$('panela').addEventListener('click', abrir);","$('panela').addEventListener('click', abrir); $('cena-sitio').addEventListener('click', abrir);")
troca("  azulesc:{e1:'#24366b'","  /* bolso colado na frente, com a ficha de empréstimo aparecendo; e carimbo redondo de estação */\n  bolso:{e1:'#cfae7c',e2:'#ab8a5a',e3:'#c2a06d',fb:'#1f3f8f',fc:'#f6efdc',f:'linhas',bolso:true},\n  estacao:{e1:'#efe3c6',e2:'#cdbd97',e3:'#e4d5b2',fb:'#a63d2f',fc:'#f3e6c8',f:'listras',postal:'#74281d'},\n"+ENV_MARCA+ENV_CARAMELO+ENV_LAVANDA+"  azulesc:{e1:'#24366b'")
troca("  f += `<rect x=\"1\" y=\"29\" width=\"46\"","""  if (d.bolso) {
    const q = quadro(48, 32).r(6, 15, 10, 9, 'f').r(7, 17, 8, 1, 'v').r(7, 19, 8, 1, 'a').r(4, 20, 14, 9, 'b').r(4, 20, 14, 1, 'l').r(4, 21, 1, 8, 'l').r(17, 21, 1, 8, 's').r(10, 20, 2, 1, 'f').r(7, 24, 8, 1, 's').r(7, 26, 5, 1, 's');
    f += bitmap(q.rows, {f:'#fbf6e6', v:'#9a3b3b', a:'#8fa3cf', b:'#b8945f', l:'#dcbf90', s:'#8f6f40'}, 0, 0);
  }
  if (d.postal) {
    const q = quadro(48, 32); for (let y = 0; y < 32; y++) for (let x = 0; x < 48; x++) { const r = Math.hypot(x - 38, y - 21); if (Math.abs(r - 6.3) < .5 || (Math.abs(r - 3.6) < .45)) q.p(x, y, 'c'); }
    q.r(37, 20, 3, 2, 'c').p(36, 22, 'c').p(40, 22, 'c'); for (let x = 27; x < 32; x++) for (const y of [18, 21, 24]) q.p(x, y + (x % 4 < 2 ? 0 : 1), 'c');
    f += `<g opacity=".7">${bitmap(q.rows, {c:d.postal}, 0, 0)}</g>`;
  }
"""+"  f += `<rect x=\"1\" y=\"29\" width=\"46\"")
troca("  a.style.color = tinta &&","  /* o papel Ficha de biblioteca traz um carimbo com a data da carta */\n  if (c.papel === 'ficha') a.dataset.carimbo = dataCurta(c.data || '');\n  a.style.color = tinta &&")
troca("'Tema '+NOME(C.tema), NOME(C.anim)]","'Tema '+TEMAS.find(t=>t[0]===C.tema)[1], ANIMS.find(t=>t[0]===C.anim)[1]]")
# --- papéis
def svg(w,h,rs):
    # junta pixels vizinhos da mesma cor num caminho só, para o arquivo ficar leve
    px={}
    for r in rs:
        for yy in range(int(r[3])):
            for xx in range(int(r[2])): px[(int(r[0])+xx,int(r[1])+yy)]=(r[4],r[5] if len(r)>5 else 1)
    cam={}
    for (x,y),k in sorted(px.items(),key=lambda i:(i[0][1],i[0][0])):
        if px.get((x-1,y))==k: continue
        n=1
        while px.get((x+n,y))==k: n+=1
        cam.setdefault(k,[]).append('M%d %dh%dv1h-%dz'%(x,y,n,n))
    x="<svg xmlns='http://www.w3.org/2000/svg' width='%d' height='%d' viewBox='0 0 %d %d' shape-rendering='crispEdges'>%s</svg>"%(w[0],h[0],w[1],h[1],''.join("<path fill='%s'%s d='%s'/>"%(c,'' if o==1 else " opacity='%g'"%o,''.join(d)) for (c,o),d in cam.items()))
    return 'url("data:image/svg+xml,'+quote(x,safe="=:/' ,;()")+'")'
R=random.Random(8)
sem=[]
for i in range(16):
    x,y=R.randrange(2,86),R.randrange(2,86);c=R.choice(['#8a6a3f','#a98550','#6b7f45'])
    sem+= [(x,y,1,2,c,.38),(x+1,y+1,1,2,c,.26)] if i%2 else [(x,y,2,1,c,.34),(x+1,y+1,2,1,c,.22)]
for i in range(6):
    x,y=R.randrange(0,80),R.randrange(0,88);sem+=[(x,y,5,1,'#b9ab84',.28),(x+4,y+1,4,1,'#b9ab84',.2)]
# ramo da margem: caule ondulado com folhas a cada 9 pixels
import math
ramo=[]
for y in range(72):
    x=5+round(1.6*math.sin(y*2*math.pi/36)); ramo.append((x,y,1,1,'#3f6b35'))
    if y%9==4:
        d=1 if (y//9)%2 else -1
        ramo+=[(x+d,y,1,1,'#3f6b35'),(x+2*d-(1 if d<0 else 0),y-1,2,1,'#7fb052'),(x+2*d-(1 if d<0 else 0),y-2,2,1,'#5f9150'),(x+3*d,y-3,1,1,'#7fb052')]
fl=[];cx=cy=6
for y in range(13):
    for x in range(13):
        d=math.hypot(x-6,y-6);a=math.atan2(y-6,x-6)
        if d<=2: fl.append((x,y,1,1,'#8a5230'))
        elif d<=3.6+2.4*abs(math.cos(3*a)): fl.append((x,y,1,1,'#e3a63a' if (x+y)%3 else '#f7c85c'))
# cordel: moldura de xilogravura, em 3 x 3 ladrilhos de 12 pixels
cor=[];K='#3b2a1c'
def lad(ox,oy,rot):
    p=set()
    for x in range(12): p.add((x,0));p.add((x,11));p.add((x,1))
    for x in range(12):
        t=abs((x%6)-2.5)
        for y in range(3,10):
            if y-3>=t*2: p.add((x,y))
    for x,y in p:
        X,Y={0:(x,y),1:(11-y,x),2:(11-x,11-y),3:(y,11-x)}[rot]; cor.append((ox+X,oy+Y,1,1,K))
lad(12,0,0);lad(24,12,1);lad(12,24,2);lad(0,12,3)
for ox,oy in((0,0),(24,0),(0,24),(24,24)):
    for y in range(12):
        for x in range(12):
            d=math.hypot(x-5.5,y-5.5);a=math.atan2(y-5.5,x-5.5)
            if d<=2.2 or (3.2<d<=5.8 and math.cos(8*a)>.1) or x in(0,11) or y in(0,11): cor.append((ox+x,oy+y,1,1,K))
def estrelas(sd):
    r=random.Random(sd);o=[]
    for i in range(9):
        x,y=r.randrange(2,18),5+i*13+r.randrange(0,6);c=r.choice(['#f6edcf','#9fb0e0','#d8a7b8'])
        o+=[(x,y,1,1,c)] if i%3 else [(x,y-1,1,3,c),(x-1,y,3,1,c)]
    return o
lua=[]
for y in range(13):
    for x in range(13):
        if math.hypot(x-6,y-6)<=6 and math.hypot(x-9,y-4.5)>5.2: lua.append((x,y,1,1,'#f6edcf'))
def cacho(sd):
    r=random.Random(sd);o=[]
    def flor(cx,cy,q):
        for y in range(-q-1,q+2):
            for x in range(-q-1,q+2):
                d=math.hypot(x,y);a=math.atan2(y,x)
                if d<=1: o.append((cx+x,cy+y,1,1,'#c4641e'))
                elif d<=q*(.72+.33*abs(math.cos(2.5*a+.4))): o.append((cx+x,cy+y,1,1,'#ffdd66' if x+y<0 else '#f2b90f'))
    for i in range(30): o.append((i,2+i//9,1,1,'#8f6446'))
    for i in range(16): o.append((3+i//7,i+2,1,1,'#8f6446'))
    for c in((8,7,6),(20,8,5),(8,20,5),(31,7,4),(18,17,4)): flor(*c)
    for i in range(12): x,y=r.randrange(2,52),r.randrange(20,44); (x+y<62) and o.extend([(x,y,2,1,'#f2b90f',.85),(x+1,y+1,1,1,'#cf9400',.7)])
    return o
def gira(o,w,h): return [(w-r[0]-r[2],h-r[1]-r[3])+tuple(r[2:]) for r in o]
mus=[]
r=random.Random(4)
def borda(ox,oy,rot):
    for x in range(12):
        a=5+round(1.6*math.sin(x*2*math.pi/6)+r.random()*1.4)
        for y in range(a):
            c='#4f7a5a' if y==a-1 and x%3 else '#2f5a44' if (x*3+y*5)%7 else '#6fa37a'
            X,Y={0:(x,y),1:(11-y,x),2:(11-x,11-y),3:(y,11-x)}[rot];mus.append((ox+X,oy+Y,1,1,c))
borda(12,0,0);borda(24,12,1);borda(12,24,2);borda(0,12,3)
for ox,oy,fx,fy in((0,0,0,0),(24,0,1,0),(0,24,0,1),(24,24,1,1)):
    for y in range(12):
        for x in range(12):
            if min(x,y)<5+(x*y%3==0) or math.hypot(x-5,y-5)<4: mus.append((ox+(11-x if fx else x),oy+(11-y if fy else y),1,1,'#2f5a44' if (x*3+y*5)%7 else '#6fa37a'))
res=[]
r=random.Random(12)
for i in range(26):
    x,y=r.randrange(0,90),r.randrange(0,58); q=r.choice([1,2,2,3])
    if x+y<74: res+=[(x,y,q,q,'#6fb6cf',.38),(x,y,1,1,'#ffffff',.9)]
fases=[]
for k,cx in enumerate((8,24,42,60,76)):
    r=6 if k==2 else 5
    for y in range(-7,8):
        for x in range(-7,8):
            if math.hypot(x,y)>r: continue
            f={0:math.hypot(x+3.2,y)>4.6 and x>0,1:x>=0,2:True,3:x<=0,4:math.hypot(x-3.2,y)>4.6 and x<0}[k]
            fases.append((cx+x,8+y,1,1,'#6b4a8f' if f else '#cbbbdd'))
            if k==2 and (x,y) in((-2,-2),(2,1),(3,1),(-1,3)): fases.append((cx+x,8+y,1,1,'#a585cc'))
for x in(16,33,51,68): fases+=[(x,7,1,3,'#e08a3c'),(x-1,8,3,1,'#e08a3c')]
ervas=[]
for i,x in enumerate(range(5,90,10)):
    h=[13,9,15,10,12,16,9,14,11][i]
    ervas.append((x,24-h,1,h,'#4f7a3a'))
    if i%3==1:
        for dx in range(-3,4): ervas.append((x+dx,24-h-1,1,1,'#b5523a'))
        for dx in range(-2,3): ervas.append((x+dx,24-h-2,1,1,'#d0705a'))
        ervas+=[(x-1,24-h-2,1,1,'#fff6e8'),(x+2,24-h-1,1,1,'#fff6e8'),(x,24-h,1,h,'#cfc0a8')]
    else:
        for j in range(3,h,3):
            d=1 if j%2 else -1; ervas+=[(x+d,24-j,1,1,'#4f7a3a'),(x+2*d-(d<0),24-j-1,2,1,'#7fa35a')]
        ervas+=[(x-1,24-h-1,3,1,'#6b4a8f'),(x,24-h-2,1,1,'#a585cc')]
perg=[]
rr=random.Random(6)
def bq(ox,oy,rot):
    A=[2,1,2,3,2,1,1,2,3,3,2,1]
    for x in range(12):
        for y in range(12):
            a=A[x]
            if y<a: continue
            c='#6b4420' if y==a else '#a87a3e' if y==a+1 else '#cfae72' if y==a+2 or (y==a+3 and x%3) else '#e8d3a0'
            X,Y={0:(x,y),1:(11-y,x),2:(11-x,11-y),3:(y,11-x)}[rot];perg.append((ox+X,oy+Y,1,1,c))
bq(12,0,0);bq(24,12,1);bq(12,24,2);bq(0,12,3)
for ox,oy,fx,fy in((0,0,0,0),(24,0,1,0),(0,24,0,1),(24,24,1,1)):
    for y in range(12):
        for x in range(12):
            m=min(x,y)+(1 if x+y<7 else 0)*-3
            if m<2: continue
            c='#6b4420' if m==2 else '#a87a3e' if m==3 else '#cfae72' if m==4 else '#e8d3a0'
            perg.append((ox+(11-x if fx else x),oy+(11-y if fy else y),1,1,c))
def pitg(sd):
    o=[]
    for i in range(44): o.append((i,1+round(3*math.sin(i/14)),1,1,'#7a5238'))
    for i in range(26): o.append((2+round(2*math.sin(i/7)),i,1,1,'#7a5238'))
    def fo(x,y,d):
        for k in range(6): 
            w=[1,3,3,3,2,1][k]; o.extend([(x+k*d,y-w//2+k//2,1,w,'#5f9150'),(x+k*d,y-w//2+k//2,1,1,'#8fbf6a')])
    for x,y,d in((8,8,1),(20,8,1),(34,6,1),(6,18,1),(5,28,1),(28,0,1)): fo(x,y,d)
    for x,y,c in((14,8,('#d8322a','#ff6a54','#a81c22')),(28,8,('#f0702c','#ff9f5c','#c8501a')),(9,20,('#e0452c','#ff7a5c','#b8241e')),(41,4,('#f2b22e','#ffd76a','#cf8f1a'))):
        for j,l in enumerate(('..g..','.gcg.','lcscs','lcscs','lcscs','.csc.')):
            for i,q in enumerate(l):
                if q!='.': o.append((x+i,y+j,1,1,{'g':'#4f7a32','c':c[0],'l':c[1],'s':c[2]}[q]))
    return [r for r in o if r[0]>=0 and r[1]>=0]
ferr=[] # pontinhos de ferrugem do papel velho, em grupos
rf=random.Random(21)
for g in range(9):
    gx,gy=rf.randrange(8,150),rf.randrange(8,150)
    for k in range(rf.randrange(3,9)):
        x,y=gx+rf.randrange(-7,8),gy+rf.randrange(-7,8);q=rf.choice([1,1,1,2]);ferr.append((max(0,x),max(0,y),q,q,'#a8703a',rf.choice([.22,.3,.38])))
extra='''
.p-ficha .sheet{background-color:var(--paper);background-image:linear-gradient(#b8463f,#b8463f),linear-gradient(#b8463f,#b8463f);background-repeat:no-repeat;background-size:100%% 2px,100%% 1px;background-position:0 22px,0 27px;padding-top:max(48px,min(7vw,64px));padding-bottom:104px}
.p-ficha .sheet::before{content:"BIBLIOTECA\\A CARTA ANIMADA\\A" attr(data-carimbo);white-space:pre;position:absolute;left:clamp(16px,5vw,40px);bottom:26px;padding:6px 10px;border:2px solid #9a3b3b;outline:1px solid #9a3b3b;outline-offset:2px;color:#9a3b3b;font:700 11px/1.45 "Courier Prime","Courier New",monospace;letter-spacing:.06em;text-align:center;text-transform:uppercase;transform:rotate(-5deg);opacity:.85}
/* Ingresso: os furinhos são recortes de verdade (mask), nos dois lados */
.p-ingresso .sheet{background-image:repeating-linear-gradient(90deg,#c98f3a 0 6px,transparent 6px 12px);background-size:calc(100%% - 72px) 2px;background-repeat:no-repeat;background-position:36px 52px;padding-top:80px;-webkit-mask:radial-gradient(circle at 0 50%%,#0000 7px,#000 7.5px) left top/51%% 26px repeat-y,radial-gradient(circle at 100%% 50%%,#0000 7px,#000 7.5px) right top/51%% 26px repeat-y;mask:radial-gradient(circle at 0 50%%,#0000 7px,#000 7.5px) left top/51%% 26px repeat-y,radial-gradient(circle at 100%% 50%%,#0000 7px,#000 7.5px) right top/51%% 26px repeat-y}
.p-ingresso .sheet::before{content:"★ INGRESSO · VALE UMA CARTA ★";position:absolute;left:0;right:0;top:20px;text-align:center;color:#7c1526;font:700 clamp(11px,3vw,14px)/1.4 "Courier Prime","Courier New",monospace;letter-spacing:.08em}
.p-passagem .sheet{background-color:var(--paper);background-image:repeating-linear-gradient(45deg,#8a5a2a12 0 2px,transparent 2px 9px),repeating-linear-gradient(-45deg,#8a5a2a12 0 2px,transparent 2px 9px);padding-top:92px;outline:2px solid #74281d;outline-offset:-14px}
.p-passagem .sheet::before{content:"BILHETE DE PASSAGEM\\A LINHA DE MINAS · IDA";white-space:pre;position:absolute;left:28px;right:28px;top:26px;padding-bottom:8px;border-bottom:2px solid #74281d;text-align:center;color:#74281d;font:700 clamp(11px,3vw,14px)/1.5 "Courier Prime","Courier New",monospace;letter-spacing:.1em}
.p-grimorio .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat,repeat-x;background-position:center 16px,center bottom;background-size:252px 48px,270px 75px;padding-top:86px;padding-bottom:104px}
.p-pergaminho .sheet{border:24px solid transparent;--bw:24px;--bi:%s 12 round;border-image:var(--bi);background-color:var(--paper);background-clip:padding-box;background-image:radial-gradient(ellipse 90px 60px at 88%% 12%%,#b98a4433,transparent 90%%),radial-gradient(ellipse 120px 70px at 8%% 88%%,#b98a443d,transparent 90%%),radial-gradient(ellipse 50px 36px at 30%% 40%%,#b98a441f,transparent 90%%);box-shadow:none}
.read.p-pergaminho .sheet{filter:drop-shadow(8px 8px 0 var(--bg2))}
.p-pitangas .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat;background-position:left top,right bottom;background-size:144px 105px;padding-top:112px;padding-bottom:112px}
@media(max-width:560px){.p-pergaminho .sheet{border-width:16px;--bw:16px}}
.p-envelhecido .sheet{background-color:var(--paper);background-image:%s,linear-gradient(90deg,#a8783a55,transparent 22px calc(100%% - 22px),#a8783a55),linear-gradient(#a8783a55,transparent 22px calc(100%% - 26px),#8a5c2a66),linear-gradient(90deg,transparent calc(50%% - 2px),#8a6a3a38 calc(50%% - 2px) 50%%,#fff8e480 50%% calc(50%% + 2px),transparent calc(50%% + 2px)),linear-gradient(transparent calc(33.3%% - 2px),#8a6a3a38 calc(33.3%% - 2px) 33.3%%,#fff8e480 33.3%% calc(33.3%% + 2px),transparent calc(33.3%% + 2px) calc(66.6%% - 2px),#8a6a3a38 calc(66.6%% - 2px) 66.6%%,#fff8e480 66.6%% calc(66.6%% + 2px),transparent calc(66.6%% + 2px)),radial-gradient(ellipse 110px 70px at 96%% 4%%,#a8783a44,transparent 95%%),radial-gradient(ellipse 130px 80px at 3%% 97%%,#a8783a4d,transparent 95%%);background-size:320px 320px,auto,auto,auto,auto,auto,auto}
.papel-mini:is(.p-ficha,.p-ingresso,.p-passagem) .sheet::before{display:none}
.papel-mini:is(.p-ficha,.p-ingresso,.p-passagem,.p-grimorio,.p-pitangas) .sheet{padding:0}
.cs-bol{opacity:0;animation:csBol 2.6s steps(8) infinite;animation-delay:calc(var(--i)*-.43s)}.forte .cs-bol{animation-duration:1.2s}
@keyframes csBol{0%%{transform:translateY(3px);opacity:0}25%%{opacity:1}80%%{opacity:.8}100%%{transform:translateY(-11px);opacity:0}}
@media(prefers-reduced-motion:reduce){.cs-bol{animation:none}}
'''%(svg((84,84),(16,16),fases),svg((90,90),(25,25),ervas),svg((36,36),(36,36),perg),svg((48,48),(35,35),pitg(1)),svg((48,48),(35,35),gira(pitg(1),48,35)),svg((160,160),(160,160),ferr))
css='''
/* ---- papéis e movimentos das cenas de jardim e bioma ---- */
.p-sementes .sheet{background-color:var(--paper);background-image:%s;background-size:176px 176px}
/* O ramo cresce na margem conforme a leitura: --cresce vai de 0 a 1 (veja crescerRamo) */
.read.p-sementes .sheet::before{content:"";position:absolute;left:clamp(0px,1.4vw,14px);top:18px;bottom:46px;width:22px;pointer-events:none;background:%s left top/22px 144px repeat-y;clip-path:inset(0 -9px calc((1 - var(--cresce,1))*100%%) 0);transition:clip-path .5s linear}
.read.p-sementes .sheet .sign::before{content:"";position:absolute;left:clamp(-2px,1.2vw,12px);bottom:24px;width:26px;height:26px;background:%s center/contain no-repeat;transform:scale(0);transition:transform .5s steps(5)}
.read.p-sementes.floriu .sheet .sign::before{transform:scale(1)}
.p-cordel .sheet{border:24px solid transparent;--bw:24px;--bi:%s 12 round;border-image:var(--bi);background-clip:border-box}
.p-ceunoite .sheet{background-color:var(--paper);background-image:%s,%s,%s;background-repeat:no-repeat,repeat-y,repeat-y;background-position:clamp(14px,4vw,34px) 14px,left 40px,right 90px;background-size:26px 26px,clamp(20px,6vw,40px) auto,clamp(20px,6vw,40px) auto}
.p-petalas .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat;background-position:left top,right bottom;background-size:108px 90px;padding-top:98px;padding-bottom:98px}
.p-musgo .sheet{border:24px solid transparent;--bw:24px;--bi:%s 12 round;border-image:var(--bi);background-clip:border-box}
@media(max-width:560px){.p-cordel .sheet,.p-musgo .sheet{border-width:16px;--bw:16px}}
.papel-mini.p-petalas .sheet{padding:0}
/* respingos do tema Banho de mangueira, só na folha grande */
[data-tema=banho] :is(.read,.impressao-carta,#mini).p-agua .sheet{background-image:%s,%s;background-repeat:no-repeat;background-position:left top,right bottom;background-size:180px 116px}
/* a cena fica atrás do título e do selo: troncos, lua e nuvens não cobrem o texto */
#cena-sitio{position:relative;z-index:0}.scene .top,.scene .stamp{z-index:1}.scene .top{position:relative}
.noite.ceu{opacity:1;background:transparent}.noite.ceu b{display:none}
.cs-vapor{opacity:.45;animation:csVapor 2.8s steps(7) infinite;animation-delay:calc(var(--i)*-.9s)}
.forte .cs-vapor{animation-duration:1.4s;opacity:1}
@keyframes csVapor{0%%{transform:translateY(3px);opacity:0}35%%{opacity:.95}100%%{transform:translate(1px,-5px);opacity:0}}
.cs-vaga{animation:csVaga 5s steps(20) infinite alternate;animation-delay:calc(var(--i)*-1.3s)}
@keyframes csVaga{0%%{transform:translate(0,0);opacity:.2}30%%{opacity:1}60%%{transform:translate(5px,-4px);opacity:.4}100%%{transform:translate(-3px,3px);opacity:1}}
@media(prefers-reduced-motion:reduce){.cs-vapor,.cs-vaga,.noite i{animation:none}.read.p-sementes .sheet::before,.read.p-sementes .sheet .sign::before{transition:none}}
'''%(svg((88,88),(88,88),sem),svg((22,11),(144,72),ramo),svg((13,13),(13,13),fl),svg((36,36),(36,36),cor),svg((13,13),(13,13),lua),svg((20,20),(124,124),estrelas(3)),svg((20,20),(124,124),estrelas(9)),svg((54,54),(45,45),cacho(2)),svg((54,54),(45,45),gira(cacho(5),54,45)),svg((36,36),(36,36),mus),svg((90,90),(58,58),res),svg((90,90),(58,58),gira(res,90,58)))
i=s.index('.p-telegrama .sheet{border:2px')
s=s[:i]+css.lstrip('\n')+extra.lstrip('\n')+s[i:]
# ramo que cresce com a leitura
troca("$('ler-direto').addEventListener('click', () => {","""/* Papel-semente: o ramo da margem acompanha a rolagem e a flor abre no fim.
   Numa carta curta, que não rola, ele cresce sozinho em alguns segundos. */
function crescerRamo(){
  if (C.papel !== 'sementes' || !read.classList.contains('on')) return;
  const sobra = read.scrollHeight - read.clientHeight, curta = read.querySelector('.sheet').offsetHeight < read.clientHeight * .95;
  const p = still ? 1 : curta ? Math.min(1, (Date.now() - ramoInicio) / 9000) : Math.min(1, .08 + .92 * read.scrollTop / Math.max(1, sobra * .82));
  /* o ramo não encolhe quando a pessoa rola de volta */
  ramoAltura = Math.max(ramoAltura, p);
  read.style.setProperty('--cresce', ramoAltura); read.classList.toggle('floriu', ramoAltura >= 1);
  if (curta && ramoAltura < 1) ramoTempo = setTimeout(crescerRamo, 250);
}
let ramoInicio = 0, ramoAltura = 0, ramoTempo;
new MutationObserver(() => {
  const aberta = read.classList.contains('on');
  if (aberta && !ramoInicio) { ramoInicio = Date.now(); ramoAltura = 0; crescerRamo(); }
  if (!aberta && ramoInicio) { ramoInicio = 0; clearTimeout(ramoTempo); read.style.removeProperty('--cresce'); read.classList.remove('floriu'); }
}).observe(read, {attributes:true, attributeFilter:['class']});
read.addEventListener('scroll', crescerRamo, {passive:true});
$('ler-direto').addEventListener('click', () => {""")
exec(open('ajustes/1-temas-e-categorias.py',encoding='utf-8').read())
exec(open('ajustes/2-nome-e-saudacao.py',encoding='utf-8').read())
exec(open('ajustes/3-celular-e-rodape.py',encoding='utf-8').read())
exec(open('ajustes/4-contraste.py',encoding='utf-8').read())
exec(open('ajustes/5-volta-ao-tema.py',encoding='utf-8').read())
exec(open('ajustes/6-cafe-e-biblioteca.py',encoding='utf-8').read())
exec(open('ajustes/7-usabilidade.py',encoding='utf-8').read())
exec(open('ajustes/8-percurso.py',encoding='utf-8').read())
exec(open('ajustes/9-salvar-na-leitura.py',encoding='utf-8').read())
exec(open('ajustes/10-cartoes-leves.py',encoding='utf-8').read())
exec(open('ajustes/11-enderecos-das-categorias.py',encoding='utf-8').read())
# --- hash da CSP: precisa bater com o script novo
i=s.rindex('<script>')+8;j=s.rindex('</script>')
h=base64.b64encode(hashlib.sha256(s[i:j].encode()).digest()).decode()
s,n=re.subn(r"script-src 'sha256-[^']*'","script-src 'sha256-"+h+"'",s); assert n==1
open('../site/index.html','w',encoding='utf-8',newline='').write(s); print(len(s.encode()))
# --- a página 404 usa cores e letras do index.html que acabou de ser gravado
exec(open('pagina404.py',encoding='utf-8').read())
