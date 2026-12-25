# Temas das propostas de marca do P.S. escrito com cuidado: papéis, envelopes, lacres, carimbos,
# animações e temas (usado pelo montar.py, depois do Ano-novo, para as opções novas ficarem no
# fim das listas do link). As cores são as do estudo de paletas de dezembro de 2026.
import math as _m,random as _r
P+=[["caldacaramelo","Calda de caramelo","#fbf3e6"],["ramomatcha","Ramo de matcha","#eef4fa"],["rosapo","Rosas secas","#f7ecea"],["ameixaspistaches","Ameixas e pistaches","#f3f7ea"],["sucopitanga","Respingos de pitanga","#fdf0ec"],["florpitangueira","Flor de pitangueira","#f4f7ee"]]
E+=[["envchocolate","Chocolate com caramelo","#5f3829"],["matchalatte","Matcha latte","#dce5c3"],["envameixa","Ameixa com pistache","#7b4a75"],["envpitanga","Pitanga madura","#e85a47"],["envpitangueira","Folha de pitangueira","#3f6b3a"]]
CE=[["caramelo","Caramelo","#D9924A"],["ceraceu","Azul-céu","#A9CBEA"],["ceraantiga","Rosa antigo","#C98B8B"],["ceraameixa","Ameixa","#4A2545"],["cerarosaseco","Rosa seco","#E9B8C9"],["cerapitanga","Pitanga","#E85A47"],["cerapitangaroxa","Pitanga roxa","#5A1A2B"]]
D+=[["bombom","Bombom"],["chawan","Tigela de matcha"],["rosaseca","Rosa"],["ameixa","Ameixa"],["sabia","Sabiá"]]
A+=[["chocolatenuvem","Chocolate quente com caramelo"],["matchabatido","Matcha batido na tigela"],["caixalembrancas","Caixa de lembranças"],["ameixapistacheiro","Ameixa que abre o pistache"],["pitangasuco","Pitanga que amadurece e cai no suco"],["sabiapitangueira","Sabiá na pitangueira"]]
# cores, na ordem do montar.py: fundo, botão, texto do botão, caixa (média, clara, escura) e as quatro listras da moldura
T_MARCA=[# a chave "chocolateceu" e a da animação são as antigas: os links já enviados e os rascunhos dependem delas
("chocolateceu","Chocolate e caramelo","Calda de caramelo","Serifa","Chocolate com caramelo","Caramelo","Bombom","Chocolate quente com caramelo","","F6DDB8 4A2A1F FBF3E6 D9924A F2C48F A3662B 4A2A1F D9924A 7A4A37 FBF3E6"),
("cafematcha","Matcha","Ramo de matcha","À mão","Matcha latte","Azul-céu","Tigela de matcha","Matcha batido na tigela","","DCE5C3 4A2C21 EEF4FA A3B86C EEF4FA 4F6B2E A3B86C EEF4FA 4A2C21 A9CBEA"),
("rosaantigo","Rosa antigo","Rosas secas","Cursiva","Matcha latte","Rosa antigo","Rosa","Caixa de lembranças","","C98B8B 4A2C21 F7ECEA A3B86C DCE5C3 4F6B2E 4A2C21 F7ECEA A3B86C DCE5C3"),
("ameixapistache","Ameixa e pistache","Ameixas e pistaches","Clássica","Ameixa com pistache","Rosa seco","Ameixa","Ameixa que abre o pistache","","4A2545 B5D67E 4A2545 E9B8C9 F3F7EA B5788F B5D67E F3F7EA E9B8C9 7D4A76"),
("pitangamadura","Pitanga madura","Respingos de pitanga","Antiga","Pitanga madura","Pitanga roxa","Pitanga","Pitanga que amadurece e cai no suco","","FAD9CC 5A1A2B FDF0EC E85A47 F4A04B A8382C 5A1A2B F4A04B E85A47 3F6B3A"),
("florpitanga","Pitangueira","Flor de pitangueira","Bilhete","Folha de pitangueira","Pitanga","Sabiá","Sabiá na pitangueira","","F6B49A 2F4F2A F4F7EE E85A47 F4F7EE A8382C 2F4F2A F4F7EE E85A47 7F9F5A")]
# texto, título e títulos dos quadros: as cores exatas da proposta, no lugar das calculadas
CORES_MARCA={"chocolateceu":dict(tx="#4a2a1f",ti="#4a2a1f",h2="#4a2a1f"),"cafematcha":dict(tx="#4a2c21",ti="#4a2c21",h2="#4a2c21"),
"rosaantigo":dict(tx="#2b1a14",ti="#2b1a14",h2="#4a2c21"),"ameixapistache":dict(tx="#f3f7ea",ti="#b5d67e",h2="#4a2545"),
"pitangamadura":dict(tx="#5a1a2b",ti="#5a1a2b",h2="#5a1a2b"),"florpitanga":dict(tx="#1f3320",ti="#1f3320",h2="#2f4f2a")}
IC_MARCA={'bombom':["...xxx...","..x.xxx..",".xxx.xxx.","xxxxx.xxx","xxxxxxxxx",".........","x.x.x.x.x","xxxxxxxxx",".xxxxxxx."],
'chawan':["....x....","...x.....","....x....",".........","xxxxxxxxx","xxxxxxxxx",".xxxxxxx.","..xxxxx..","..xxxxx.."],
'rosaseca':["..xxxxx..",".xx...xx.",".x.xxx.x.",".x.x.x.x.",".xx.xxx..","..xxxx.x.","....x.xx.",".xx.xxx..","..xxx...."],
'ameixa':["....x.xx.","....xxx..","..xxx....",".xxx.xxx.","xxxx.xxxx","xxxx.xxxx","xxxx.xxxx",".xxx.xxx.","..xx.xx.."],
'sabia':["..xxx....",".xx.x....","xxxxx....","..xxxx...","..xxxxxx.","..xxxxxxx","...xxxx..","....x.x..","...xx.xx."]}
ENV_MARCA="""  /* envelopes das propostas de marca; o de chocolate tem a aba e o forro de caramelo, e o de ameixa, aba de pistache e forro rosa */
  envchocolate:{e1:'#6b4030',e2:'#432519',e3:'#d9924a',fb:'#f2c48f',fc:'#fbf3e6',f:'pontos'},
  matchalatte:{e1:'#dce5c3',e2:'#b9c795',e3:'#cfdab1',fb:'#a3b86c',fc:'#eef4fa',f:'pontos'},
  envameixa:{e1:'#7b4a75',e2:'#532850',e3:'#b5d67e',fb:'#e9b8c9',fc:'#f3f7ea',f:'pontos'},
  envpitanga:{e1:'#e85a47',e2:'#b3352a',e3:'#f4a04b',fb:'#5a1a2b',fc:'#fdf0ec',f:'pontos'},
  envpitangueira:{e1:'#3f6b3a',e2:'#2a4a27',e3:'#f6b49a',fb:'#f4f7ee',fc:'#e85a47',f:'pontos'},
"""
def _folha(o,x,y,dx,dy,n,c,l,s):
    "folha pontuda que sai de (x, y) na direção (dx, dy), com nervura e um lado mais claro"
    for i in range(n):
        larg=round(1.9*_m.sin((i+.6)/n*_m.pi)*(n/8)**.5)
        for k in range(-larg,larg+1):
            o.append((round(x+dx*i-dy*k),round(y+dy*i+dx*k),1,1,s if k==0 else l if k<0 else c))
def _papel(o): return list({(a,b):(a,b)+tuple(r) for a,b,*r in o if a>=0 and b>=0}.values())
def papeis_marca():
    # calda de caramelo: cobertura de chocolate e calda escorrendo no alto; barra, bombom e bala no pé
    calda=[(0,0,48,3,'#4a2a1f'),(0,0,48,1,'#7a4a37')]
    for x in range(48):
        h=5+max([0]+[round(q*(1-((x-c)/l)**2)**.5) for c,l,q in((5,3.2,7),(14,2.4,3),(23,3.4,10),(33,2.6,5),(42,2.8,8)) if abs(x-c)<l])
        calda+=[(x,3,1,h-3,'#d9924a'),(x,h,1,1,'#b9742f'),(x,3,1,1,'#f2c48f')]
    calda+=[(4,6,1,4,'#f2c48f'),(22,6,1,6,'#f2c48f'),(41,6,1,4,'#f2c48f'),(32,5,1,3,'#f2c48f')]
    doces=[]
    # barra de chocolate com um canto mordido, por onde sai o caramelo
    for a in range(5):
        for b in range(2):
            if (a,b)==(4,0): continue
            doces+=[(4+a*6,9+b*6,6,6,'#5a3425'),(4+a*6,9+b*6,5,5,'#7a4a37'),(4+a*6,9+b*6,5,1,'#a56f50'),(5+a*6,11+b*6,3,2,'#6b4030')]
    doces+=[(28,12,2,3,'#d9924a'),(30,13,2,2,'#d9924a'),(29,12,1,1,'#f2c48f')]
    B={'c':'#6b4030','C':'#8f5c44','s':'#4a2a1f','k':'#d9924a','K':'#f2c48f','b':'#f2c48f','B':'#c98139'}
    for ox,oy,arte in((38,9,("....CCCC....","..CCcccccc..",".CckkccccKc.",".cccckkkkcc.","cccKkcccckks","ckkkccccccss",".ssssssssss.","bBbBbBbBbBbB",".bBbBbBbBbB.")),(53,14,("b..kkk..b","bbkKkkkbb","BbkkkkkbB","B..kkk..B"))):
        doces+=[(ox+i,oy+j,1,1,B[q]) for j,l in enumerate(arte) for i,q in enumerate(l) if q!='.']
    # ramo de chá, com um broto novo na ponta
    cha=[]
    for i in range(44): cha.append((2+i,4+round(5*_m.sin(i/16)),1,1,'#4f6b2e'))
    for i in range(30): cha.append((4+round(4*_m.sin(i/11)),4+i,1,1,'#4f6b2e'))
    V=('#a3b86c','#c3d392','#7f9650')
    for x,y,dx,dy,n in((12,7,.5,.86,9),(20,9,.7,-.7,8),(26,9,.4,.9,10),(35,8,.8,-.6,7),(38,7,.6,.8,8),(45,5,.95,.3,8),(8,14,.9,.4,9),(8,22,.86,.5,8),(5,30,.75,.66,9),(5,32,.1,1,8)): _folha(cha,x,y,dx,dy,n,*V)
    cha+=[(16,20,2,2,'#a9cbea'),(17,19,1,1,'#ffffff'),(30,22,1,1,'#a9cbea'),(48,16,2,2,'#a9cbea'),(12,42,1,1,'#a9cbea')]
    # barrado de renda e rosas secas
    renda=[]
    for x in range(12):
        h=5+round(2.6*_m.sin((x+.5)/12*_m.pi)); renda.append((x,0,1,h,'#e3b9b7')); renda.append((x,h,1,1,'#c98b8b'))
    renda+=[(5,3,2,2,'#f7ecea'),(1,2,1,1,'#f7ecea'),(10,2,1,1,'#f7ecea'),(3,4,1,1,'#f7ecea'),(8,4,1,1,'#f7ecea')]
    rosas=[]
    for ax,ay,bx,by in((14,14,34,44),(28,12,36,44),(43,17,38,44)):
        n=40
        for i in range(n+1): rosas.append((round(ax+(bx-ax)*i/n),round(ay+(by-ay)*i/n),1,1,'#7f8a5a'))
    G=('#a3b86c','#c0cf98','#7f8a5a')
    for x,y,dx,dy,n in((22,26,-.9,.4,8),(32,28,.8,-.5,7),(41,28,.9,.3,8),(28,35,-.8,.5,8),(38,37,.9,.4,7)): _folha(rosas,x,y,dx,dy,n,*G)
    ROSA=("....sssss....","..sslllllss..",".slccccccccs.",".slcsssssccs.","slccslllsccls","slcsslcslscls","slccsccslscls",".slccsssccls.",".sslccccclss.","..sslllllss..","....sssss....","....v.v.v....")
    def rosa(x,y,**cor):
        rosas.extend((x+i,y+j,1,1,cor[q]) for j,l in enumerate(ROSA) for i,q in enumerate(l) if q!='.')
    rosa(7,6,c='#c98b8b',l='#e2b0ae',s='#a5686a',v='#7f8a5a');rosa(37,8,c='#c98b8b',l='#e2b0ae',s='#a5686a',v='#7f8a5a');rosa(22,1,c='#d9a19f',l='#f0c9c6',s='#ab7070',v='#7f8a5a')
    rosas+=[(33,40,8,2,'#4a2c21'),(31,42,3,2,'#4a2c21'),(39,42,4,2,'#4a2c21'),(34,40,3,1,'#7a5141')]
    # galho de ameixeira, com frutas, folhas e flores
    am=[]
    for i in range(48): am+=[(i,3+round(3*_m.sin(i/13)),1,2 if i<26 else 1,'#6b4a5e')]
    for i in range(30): am+=[(3+round(3*_m.sin(i/9)),i,2 if i<16 else 1,1,'#6b4a5e')]
    L=('#a3c46a','#c9e39c','#7f9f4c')
    for x,y,dx,dy,n in((10,7,.6,.8,9),(24,5,.9,.45,9),(40,4,.8,.6,8),(47,2,.95,.2,7),(5,14,.9,.4,9),(4,28,.6,.8,9),(30,4,.6,-.8,5)): _folha(am,x,y,dx,dy,n,*L)
    def fruta(cx,cy,q):
        for y in range(-q,q+1):
            for x in range(-q,q+1):
                if _m.hypot(x*1.08,y)<=q+.15: am.append((cx+x,cy+y,1,1,'#36182f' if _m.hypot(x+1.4,y+1.4)>q+.4 else '#8a5580' if _m.hypot(x+q*.4,y+q*.45)<q*.42 else '#5d3157'))
        am.append((cx-q//2,cy-q//2,1,1,'#d9b3cf'));am.append((cx,cy-q-1,1,2,'#6b4a5e'))
    fruta(20,14,5);fruta(33,12,4);fruta(12,23,4)
    for x,y in((38,14),(8,36),(26,25)):
        am+=[(x,y-2,1,5,'#e9b8c9'),(x-2,y,5,1,'#e9b8c9'),(x-1,y-1,3,3,'#f4d5df'),(x,y,1,1,'#c98a3a')]
    # punhado de pistaches com duas ameixas, no pé
    pi=[]
    def pist(cx,cy,ang):
        for y in range(-6,7):
            for x in range(-8,9):
                u=x*_m.cos(ang)+y*_m.sin(ang);v=-x*_m.sin(ang)+y*_m.cos(ang);d=(u/6.4)**2+(v/4.2)**2
                if d>1: continue
                fenda=abs(v+.6)<.32*(u+4) and u>-3
                pi.append((cx+x,cy+y,1,1,'#7f6a48' if d>.8 else ('#9a5a86' if (x+2*y)%5==0 else '#a3cc66') if fenda else '#fff4d8' if v<-1.6 else '#d9c08e' if v>2 else '#ead9b6'))
    guarda,am=am,pi
    fruta(18,33,6);fruta(45,28,5)
    am=guarda
    for x,y,g in((31,37,-.2),(8,40,.5),(46,40,.35),(22,42,-.1),(33,27,-.8)): pist(x,y,g)
    pi+=[(16,24,4,2,'#a3c46a'),(12,23,5,2,'#7f9f4c'),(46,20,5,2,'#a3c46a')]
    # pitangas: respingos de suco no alto e as quatro cores da fruta no pé
    PC={'v':('#8fb35a','#cfe3a0','#64873c'),'l':('#f4a04b','#ffd9a0','#cf7526'),'e':('#e85a47','#ffa592','#b3352a'),'m':('#8a2a3f','#d97a86','#5a1a2b')}
    FR=("....gg.....","....gg.....","..cc.ccc...",".Ccscccscc.","CCcscCcsccs","CccscCcsccs","cccscccsccs","cccscccscss",".ccscccsss.","..cs.ccs...","...gg.gg...","..g..g..g..")
    def pitan(o,x,y,cor):
        c,l,s=PC[cor]; o.extend((x+i,y+j,1,1,{'c':c,'C':l,'s':s,'g':'#5b8b50'}[q]) for j,li in enumerate(FR) for i,q in enumerate(li) if q!='.')
    resp=[];rp=_r.Random(7)
    for cx,cy,q,c,l in((11,8,6,'#f0705c','#ff9f8c'),(27,5,3,'#f4a04b','#ffcf94'),(7,23,3,'#f4a04b','#ffcf94'),(23,17,2,'#e85a47','#ffa592'),(39,3,1.6,'#e85a47','#ffa592'),(3,35,1.6,'#e85a47','#ffa592')):
        for y in range(-10,11):
            for x in range(-10,11):
                d=_m.hypot(x,y);a=_m.atan2(y,x)
                if d<=q*(.82+.3*max(0,_m.cos(a*5+cx))): resp.append((cx+x,cy+y,1,1,l if x<0 and y<0 and .35*q<d<.6*q else c))
    for _ in range(20):
        a=rp.random()*_m.pi/2;d=10+rp.random()*34; resp.append((round(11+_m.cos(a)*d),round(6+_m.sin(a)*d*.8),1,1,rp.choice(('#e85a47','#f4a04b','#a8382c'))))
    quatro=[]
    for i in range(54): quatro.append((1+i,3+round(1.5*_m.sin(i/8)),1,1,'#7a4a3a'))
    for x,y,dx,dy,n in((6,3,.9,-.3,6),(18,5,.6,.8,8),(32,3,.8,.6,8),(44,4,.95,-.3,7),(52,5,.4,.9,7)): _folha(quatro,x,y,dx,dy,n,'#5b8b50','#8fb87f','#3f6b3a')
    for i,c in enumerate('vlem'): pitan(quatro,2+i*13,6+i%2*2,c)
    # pitangueira: flores brancas de miolo amarelo, folhas e frutas
    pf=[]
    for i in range(46): pf+=[(i,4+round(2.5*_m.sin(i/12)),1,2 if i<20 else 1,'#6b4032')]
    for i in range(32): pf+=[(4+round(2.5*_m.sin(i/10)),i,2 if i<14 else 1,1,'#6b4032')]
    for x,y,dx,dy,n in((9,7,.6,.8,9),(18,7,.5,.85,9),(27,4,.9,-.35,8),(33,3,.7,.75,9),(44,3,.95,.2,9),(6,13,.9,.4,9),(5,24,.85,.5,9),(3,31,.5,.85,8)): _folha(pf,x,y,dx,dy,n,'#46703d','#7fa367','#2f4f2a')
    FB=("...oo.oo...","..owwowwo..",".owwwwwwwo.",".owwyyywwo.","..oyyyyyo..",".owwyyywwo.",".owwwywwwo.","..owwowwo..","...oo.oo...")
    for x,y in((13,12),(33,9),(3,18)): pf+=[(x+i,y+j,1,1,{'o':'#b9cda8','w':'#ffffff','y':'#f4c95a'}[q]) for j,l in enumerate(FB) for i,q in enumerate(l) if q!='.']
    pitan(pf,22,5,'e');pitan(pf,8,32,'l')
    W,H=56,46
    cha,rosas,am,pi,resp,quatro,pf=map(_papel,(cha,rosas,am,pi,resp,quatro,pf))
    canto=lambda o:(sv8((W*3,H*3),(W,H),o),sv8((W*3,H*3),(W,H),gira(o,W,H)))
    return '''/* papéis das propostas de marca */
.p-caldacaramelo .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:repeat-x,no-repeat;background-position:left top,right 14px bottom 14px;background-size:144px 51px,192px 66px;padding-top:92px;padding-bottom:112px}
.p-ramomatcha .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat;background-position:left top,right bottom;background-size:168px 138px;padding-top:128px;padding-bottom:132px}
.p-rosapo .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:repeat-x,no-repeat;background-position:left top,right 12px bottom 10px;background-size:36px 27px,168px 138px;padding-top:72px;padding-bottom:160px}
.p-ameixaspistaches .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat;background-position:left top,right 12px bottom 12px;background-size:168px 138px;padding-top:128px;padding-bottom:132px}
.p-sucopitanga .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat;background-position:left top,right 14px bottom 12px;background-size:168px 138px,168px 72px;padding-top:112px;padding-bottom:112px}
.p-florpitangueira .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat;background-position:left top,right bottom;background-size:168px 138px;padding-top:128px;padding-bottom:132px}
.papel-mini:is(.p-caldacaramelo,.p-ramomatcha,.p-rosapo,.p-ameixaspistaches,.p-sucopitanga,.p-florpitangueira) .sheet{padding:0}
@media(max-width:560px){:is(.p-ramomatcha,.p-ameixaspistaches,.p-florpitangueira) .sheet{background-size:112px 92px;padding-top:96px;padding-bottom:100px}.p-rosapo .sheet{background-size:36px 27px,112px 92px;padding-bottom:112px}.p-sucopitanga .sheet{background-size:112px 92px,126px 54px;padding-top:84px;padding-bottom:88px}.p-caldacaramelo .sheet{background-size:96px 34px,128px 44px;padding-top:68px;padding-bottom:84px}}
'''%(sv8((144,51),(48,17),calda),sv8((192,66),(64,22),_papel(doces)),*canto(cha),sv8((36,27),(12,9),renda),sv8((168,138),(W,H),rosas),sv8((168,138),(W,H),am),sv8((168,138),(W,H),pi),sv8((168,138),(W,H),resp),sv8((168,72),(56,24),quatro),*canto(pf))
