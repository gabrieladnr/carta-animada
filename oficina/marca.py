# Temas das propostas de marca do P.S. escrito com cuidado: papéis, envelopes, lacres, carimbos,
# animações e temas (usado pelo montar.py, depois do Ano-novo, para as opções novas ficarem no
# fim das listas do link). As cores são as do estudo de paletas de dezembro de 2026.
import math as _m,random as _r
P+=[["ceunevoa","Céu névoa","#eef5fb"],["ramomatcha","Ramo de matcha","#eef4fa"],["rosapo","Rosas secas","#f7ecea"],["ramoameixa","Ramo de ameixa","#f3f7ea"]]
E+=[["azulceu","Azul-céu","#9ccbf2"],["matchalatte","Matcha latte","#dce5c3"],["pistache","Pistache","#b5d67e"]]
CE=[["caramelo","Caramelo","#D9924A"],["ceraceu","Azul-céu","#A9CBEA"],["ceraantiga","Rosa antigo","#C98B8B"],["ceraameixa","Ameixa","#4A2545"]]
D+=[["aviao","Avião"],["chawan","Tigela de matcha"],["rosaseca","Rosa"],["ameixa","Ameixa"]]
A+=[["aviaocorreio","Avião do correio aéreo"],["matchabatido","Matcha batido na tigela"],["caixalembrancas","Caixa de lembranças"],["lacrederretido","Lacre de cera derretido"]]
# cores, na ordem do montar.py: fundo, botão, texto do botão, caixa (média, clara, escura) e as quatro listras da moldura
T_MARCA=[("chocolateceu","Chocolate e céu","Céu névoa","Serifa","Azul-céu","Caramelo","Avião","Avião do correio aéreo","","9CCBF2 4A2A1F EEF5FB D9924A F2C48F A3662B 4A2A1F EEF5FB D9924A EEF5FB"),
("cafematcha","Café, matcha e céu","Ramo de matcha","À mão","Matcha latte","Azul-céu","Tigela de matcha","Matcha batido na tigela","","DCE5C3 4A2C21 EEF4FA A3B86C EEF4FA 4F6B2E A3B86C EEF4FA 4A2C21 A9CBEA"),
("rosaantigo","Rosa antigo","Rosas secas","Cursiva","Matcha latte","Rosa antigo","Rosa","Caixa de lembranças","","C98B8B 4A2C21 F7ECEA A3B86C DCE5C3 4F6B2E 4A2C21 F7ECEA A3B86C DCE5C3"),
("ameixapistache","Ameixa e pistache","Ramo de ameixa","Clássica","Pistache","Ameixa","Ameixa","Lacre de cera derretido","","4A2545 B5D67E 4A2545 E9B8C9 F3F7EA B5788F B5D67E F3F7EA E9B8C9 7D4A76")]
# texto, título e títulos dos quadros: as cores exatas da proposta, no lugar das calculadas
CORES_MARCA={"chocolateceu":dict(tx="#4a2a1f",ti="#4a2a1f",h2="#4a2a1f"),"cafematcha":dict(tx="#4a2c21",ti="#4a2c21",h2="#4a2c21"),
"rosaantigo":dict(tx="#2b1a14",ti="#2b1a14",h2="#4a2c21"),"ameixapistache":dict(tx="#f3f7ea",ti="#b5d67e",h2="#4a2545")}
IC_MARCA={'aviao':["....x....","....x....","...xxx...",".xxxxxxx.","xxxxxxxxx","....x....","....x....","...xxx...","..xx.xx.."],
'chawan':["....x....","...x.....","....x....",".........","xxxxxxxxx","xxxxxxxxx",".xxxxxxx.","..xxxxx..","..xxxxx.."],
'rosaseca':["..xxxxx..",".xx...xx.",".x.xxx.x.",".x.x.x.x.",".xx.xxx..","..xxxx.x.","....x.xx.",".xx.xxx..","..xxx...."],
'ameixa':["....x.xx.","....xxx..","..xxx....",".xxx.xxx.","xxxx.xxxx","xxxx.xxxx","xxxx.xxxx",".xxx.xxx.","..xx.xx.."]}
ENV_MARCA="""  /* envelopes das propostas de marca; o azul-céu tem a borda do correio aéreo em chocolate e caramelo */
  azulceu:{e1:'#9ccbf2',e2:'#74a9d6',e3:'#8cbeea',fb:'#4a2a1f',fc:'#d9924a',f:'listras',borda:['#4a2a1f','#4a2a1f','#eef5fb','#d9924a','#d9924a','#eef5fb']},
  matchalatte:{e1:'#dce5c3',e2:'#b9c795',e3:'#cfdab1',fb:'#a3b86c',fc:'#eef4fa',f:'pontos'},
  pistache:{e1:'#b5d67e',e2:'#8fb257',e3:'#a6c96d',fb:'#e9b8c9',fc:'#4a2545',f:'pontos'},
"""
def _folha(o,x,y,dx,dy,n,c,l,s):
    "folha pontuda que sai de (x, y) na direção (dx, dy), com nervura e um lado mais claro"
    for i in range(n):
        larg=round(1.9*_m.sin((i+.6)/n*_m.pi)*(n/8)**.5)
        for k in range(-larg,larg+1):
            o.append((round(x+dx*i-dy*k),round(y+dy*i+dx*k),1,1,s if k==0 else l if k<0 else c))
def _papel(o): return list({(a,b):(a,b)+tuple(r) for a,b,*r in o if a>=0 and b>=0}.values())
def papeis_marca():
    # céu névoa: nuvens no alto e um avião de papel com o rastro pontilhado no pé
    alto=[]
    def nuvem(x,y,k,c,l):
        for cx,cy,q in((0,0,3),(5,-2,4),(11,-1,3.4),(15,1,2.4)):
            for a in range(-6,7):
                for b in range(-6,3):
                    if _m.hypot(a,b)<=q*k and cy+b<=2: alto.append((x+cx+a,y+cy+b,1,1,l if b<-q*k*.35 else c))
    nuvem(32,9,1,'#c3dff6','#dcedfa');nuvem(8,20,.8,'#d3e8f8','#e4f1fb')
    pe=[]
    for i in range(34):
        x=4+i*1.3;y=17-7*_m.sin(i/33*_m.pi*1.35) if i<26 else 17-7*_m.sin(26/33*_m.pi*1.35)-(i-26)*.5
        if i%2==0: pe.append((round(x),round(y),1,1,'#d9924a'))
    for j,l in enumerate(("...........aa",".........aabb",".......aaabb.",".....aaaabbb.","...aaaaabbb..",".aaaaaabbbb..","....aacbbb...",".....ccbbb...",".....c..bb...")):
        for i,q in enumerate(l):
            if q!='.': pe.append((50+i,4+j,1,1,{'a':'#9ccbf2','b':'#6ba6da','c':'#4a2a1f'}[q]))
    faixa=[(x,0,4,3,c) for x,c in((0,'#4a2a1f'),(8,'#d9924a'),(16,'#9ccbf2'))]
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
    W,H=56,46
    cha,rosas,am=_papel(cha),_papel(rosas),_papel(am)
    canto=lambda o:(sv8((W*3,H*3),(W,H),o),sv8((W*3,H*3),(W,H),gira(o,W,H)))
    return '''/* papéis das propostas de marca */
.p-ceunevoa .sheet{background-color:var(--paper);background-image:%s,%s,%s,%s;background-repeat:repeat-x,repeat-x,no-repeat,no-repeat;background-position:left top,left bottom,right 22px,right 14px bottom 20px;background-size:72px 9px,72px 9px,168px 84px,201px 63px;padding-top:112px;padding-bottom:112px}
.p-ramomatcha .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat;background-position:left top,right bottom;background-size:168px 138px;padding-top:128px;padding-bottom:132px}
.p-rosapo .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:repeat-x,no-repeat;background-position:left top,right 12px bottom 10px;background-size:36px 27px,168px 138px;padding-top:72px;padding-bottom:160px}
.p-ramoameixa .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat;background-position:left top,right bottom;background-size:168px 138px;padding-top:128px;padding-bottom:132px}
.papel-mini:is(.p-ceunevoa,.p-ramomatcha,.p-rosapo,.p-ramoameixa) .sheet{padding:0}
@media(max-width:560px){:is(.p-ramomatcha,.p-ramoameixa) .sheet{background-size:112px 92px;padding-top:96px;padding-bottom:100px}.p-rosapo .sheet{background-size:36px 27px,112px 92px;padding-bottom:112px}.p-ceunevoa .sheet{background-size:72px 9px,72px 9px,112px 56px,134px 42px;padding-top:84px;padding-bottom:84px}}
'''%(sv8((72,9),(24,3),faixa),sv8((72,9),(24,3),faixa),sv8((168,84),(56,28),_papel(alto)),sv8((201,63),(67,21),_papel(pe)),*canto(cha),sv8((36,27),(12,9),renda),sv8((168,138),(W,H),rosas),*canto(am))
