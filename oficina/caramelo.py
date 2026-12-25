# Temas Caramelo, Xícara e Boletos: as três cartas animadas da P.S. escrito com cuidado (25/12/2026),
# refeitas em pixel art (usado pelo montar.py, depois do marca.py, para as opções novas ficarem no
# fim das listas do link). Cores: céu #98D0E2, caramelo #D9924A, chocolate #3E201B e café #2F1C16.
P+=[["fiocaramelo","Fio de caramelo","#fcf8f1"],["marcaxicara","Marca de xícara","#f4fafc"],["boletocarinho","Boleto de carinho","#fffdf8"]]
E+=[["envceu","Céu com café","#98d0e2"],["envcaramelo","Caramelo com café","#d9924a"]]
D+=[["ps","P.S."],["cafecoracao","Xícara com coração"],["codigobarras","Código de barras"]]
A+=[["caramelolacre","Caramelo que vira lacre"],["xicaracarimbo","Marca da xícara que vira carimbo"],["cafeboletos","Café entre os boletos"]]
T_CARAMELO=[("caramelo","Caramelo","Fio de caramelo","Serifa","Céu com café","Caramelo","P.S.","Caramelo que vira lacre","","2F1C16 D9924A 2F1C16 98D0E2 C5E6F0 5F9DB3 D9924A FCF8F1 98D0E2 7A4A37"),
("xicara","Xícara","Marca de xícara","À mão","Caramelo com café","Azul-céu","Xícara com coração","Marca da xícara que vira carimbo","","98D0E2 3E201B FCF8F1 D9924A F2C48F A3662B 3E201B FCF8F1 D9924A DDF0F6"),
("boletos","Boletos","Boleto de carinho","Máquina de escrever","Céu com café","Caramelo","Código de barras","Café entre os boletos","","D9924A 3E201B FCF8F1 98D0E2 C5E6F0 5F9DB3 3E201B FCF8F1 98D0E2 F2C48F")]
CORES_MARCA.update({"caramelo":dict(tx="#fcf8f1",ti="#d9924a",h2="#3e201b"),"xicara":dict(tx="#2f1c16",ti="#3e201b",h2="#3e201b"),"boletos":dict(tx="#2f1c16",ti="#2f1c16",h2="#3e201b")})
IC_CARAMELO={'ps':[".........",".........","xxx..xxx.","x.x..x...","xxx..xxx.","x......x.","x..x.xxxx",".........","........."],
'cafecoracao':[".........","xxxxxxx..","x..x..xxx","x.....x.x","xx...xx.x","xxx.xxxxx",".xxxxx...",".........","xxxxxxxxx"],
'codigobarras':[".........","x.xx.x.xx","x.xx.x.xx","x.xx.x.xx","x.xx.x.xx","x.xx.x.xx",".........","xx.xxx.xx","........."]}
ENV_CARAMELO="""  /* envelopes dos temas Caramelo, Xícara e Boletos: papel de céu ou de caramelo, com forro de café */
  envceu:{e1:'#98d0e2',e2:'#6fb0c6',e3:'#b9e0ec',fb:'#5a3026',fc:'#3e201b',f:'pontos'},
  envcaramelo:{e1:'#d9924a',e2:'#b06f2e',e3:'#e5a968',fb:'#5a3026',fc:'#3e201b',f:'pontos'},
"""
def _anel(o,cx,cy,r,e,c,falhas=(),sombra=None):
    "anel de raio r e espessura e; cada falha é um trecho (de, até) em graus que fica sem tinta"
    for y in range(-r-2,r+3):
        for x in range(-r-2,r+3):
            d=_m.hypot(x,y);g=_m.degrees(_m.atan2(y,x))%360
            if abs(d-r)<=e/2 and not any(a<=g<=b for a,b in falhas): o.append((cx+x,cy+y,1,1,sombra if sombra and d>r+e/2-1 else c))
CORACAO=(".cc.cc.","ccccccc","ccccccc",".ccccc.","..ccc..","...c...")
def papeis_caramelo():
    K,KL,KS,CF,CEU='#d9924a','#f2c48f','#b9742f','#3e201b','#98d0e2'
    # fio de caramelo em laços, de uma margem à outra; no pé, a colher e o lacre
    fio=[]
    for i in range(480):
        t=i/480; x=t*48+4.6*_m.sin(t*4*_m.pi); y=8-5*_m.cos(t*4*_m.pi)
        fio+=[(round(x)%48,round(y),1,2,K)]
    fio=_papel(fio);fio+=[(x,y,1,1,KL) for x,y,*_ in fio if (x*3+y)%7==0 and (x,y-1) not in {(a,b) for a,b,*_ in fio}]
    fio+=[(11,17,1,2,K),(11,20,1,1,KS),(35,17,1,4,K),(35,22,1,2,K)]
    pe=[]
    for y in range(-8,9):
        for x in range(-9,10):
            d=_m.hypot(x,y)-.9*_m.sin(3*_m.atan2(y,x)+1)
            if d<=7.6: pe.append((50+x,12+y,1,1,KS if d>6.6 and x+y>0 else KL if d>6.6 else KS if 4.6<d<=5.4 else K))
    for j,l in enumerate(CORACAO): pe+=[(47+i,10+j,1,1,CF) for i,q in enumerate(l) if q=='c']
    # colher deitada, ainda com caramelo, e o último fio até o lacre
    for y in range(-4,5):
        for x in range(-6,7):
            d=(x/6)**2+(y/4)**2
            if d<=1.05: pe.append((8+x,14+y,1,1,'#c9a98a' if d>.72 else KL if x<-1 and y<0 else K))
    pe+=[(14,13,17,2,'#e2cdb4'),(14,14,17,1,'#c9a98a'),(30,12,3,4,'#e2cdb4'),(30,15,3,1,'#c9a98a'),(12,20,1,1,K),(17,21,14,1,K),(33,21,5,1,K),(40,20,1,1,K)]
    # marca de xícara no alto, com respingos; no pé, o carimbo com o coração
    marca=[]
    _anel(marca,17,15,15,2.2,'#c79a70',((20,38),(150,158)),'#a8744a');_anel(marca,17,15,12,1,'#e3c9ae',((60,170),(250,300)))
    marca+=[(36,8,2,2,'#c79a70'),(39,13,1,1,'#c79a70'),(35,30,1,1,'#a8744a'),(30,36,2,1,'#c79a70'),(41,5,1,1,'#a8744a')]
    for j,l in enumerate(CORACAO): marca+=[(14+i,13+j,1,1,'#e3c9ae') for i,q in enumerate(l) if q=='c']
    carimbo=[]
    _anel(carimbo,40,18,13,1.2,CF);_anel(carimbo,40,18,8,1,CF)
    for i in range(18):
        a=i*_m.pi/9; carimbo.append((round(40+10.5*_m.cos(a)),round(18+10.5*_m.sin(a)),1,1,'#8a5a3c'))
    for j,l in enumerate(CORACAO): carimbo+=[(37+i,16+j,1,1,K) for i,q in enumerate(l) if q=='c']
    for k in range(4): carimbo+=[(x,12+k*4+(1 if x%8<4 else 0),1,1,'#8a5a3c') for x in range(1,26)]
    # boleto: faixa do banco no alto, recorte pontilhado e código de barras no pé
    banco=[(0,0,4,6,CEU),(0,6,4,1,CF)]
    logo=[(4,9,9,8,CEU),(4,9,9,1,'#c5e6f0'),(15,10,1,7,CF),(26,10,1,7,CF),(28,12,18,1,'#8a6a5a'),(28,14,13,1,'#c9b8a8')]
    for x,l in ((17,("xxx","x.x","x.x","x.x","xxx")),(22,("xxx","x.x","x.x","x.x","xxx"))): logo+=[(x+i,11+j,1,1,CF) for j,li in enumerate(l) for i,q in enumerate(li) if q=='x']
    for j,l in enumerate(CORACAO[:5]): logo+=[(5+i,11+j,1,1,CF) for i,q in enumerate(l) if q=='c']
    corte=[(0,1,5,1,'#8a6a5a')]
    barras=[];x=0;rb=_r.Random(12)
    while x<62:
        w=rb.choice((1,1,2,3)); barras.append((x,0,min(w,64-x),13,CF)); x+=w+rb.choice((1,1,2))
    barras+=[(i*4,15,3,1,'#8a6a5a') for i in range(16)]
    return '''/* papéis dos temas Caramelo, Xícara e Boletos */
.p-fiocaramelo .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:repeat-x,no-repeat;background-position:left top,right 14px bottom 14px;background-size:144px 75px,186px 72px;padding-top:96px;padding-bottom:112px}
.p-marcaxicara .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat;background-position:left 10px top 10px,right 12px bottom 12px;background-size:132px 114px,168px 105px;padding-top:132px;padding-bottom:136px}
.p-boletocarinho .sheet{background-color:var(--paper);background-image:%s,%s,%s,%s;background-repeat:repeat-x,no-repeat,repeat-x,no-repeat;background-position:left top,left 8px top 0,left bottom 76px,right 16px bottom 14px;background-size:12px 21px,150px 57px,24px 9px,192px 48px;padding-top:84px;padding-bottom:112px}
.papel-mini:is(.p-fiocaramelo,.p-marcaxicara,.p-boletocarinho) .sheet{padding:0}
@media(max-width:560px){.p-fiocaramelo .sheet{background-size:96px 50px,124px 48px;padding-top:72px;padding-bottom:84px}.p-marcaxicara .sheet{background-size:88px 76px,112px 70px;padding-top:98px;padding-bottom:100px}}
'''%(sv8((144,75),(48,25),fio),sv8((186,72),(62,24),_papel(pe)),sv8((132,114),(44,38),_papel(marca)),sv8((168,105),(56,35),_papel(carimbo)),sv8((12,21),(4,7),banco),sv8((150,57),(50,19),logo),sv8((24,9),(8,3),corte),sv8((192,48),(64,16),barras))
