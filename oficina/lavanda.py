# Tema Lavanda, para ocasiões especiais: chá, biscoitos e flores de lavanda (25/12/2026). Usado pelo
# montar.py depois do caramelo.py, para as opções novas ficarem no fim das listas do link.
# Cores: azul-lavanda #AEB8F0, cobre #CC7742 e café #2F1C16.
P+=[["ramolavanda","Ramos de lavanda","#fbfaff"]]
E+=[["envlavanda","Lavanda com cobre","#aeb8f0"]]
CE+=[["ceracobre","Cobre rosado","#CC7742"]]
D+=[["florlavanda","Ramo de lavanda"]]
A+=[["chalavanda","Chá, biscoito e flores de lavanda"]]
T_LAVANDA=[("lavanda","Lavanda","Ramos de lavanda","Cursiva","Lavanda com cobre","Cobre rosado","Ramo de lavanda","Chá, biscoito e flores de lavanda","","CDD3F7 3E201B FBFAFF AEB8F0 E3E6FC 6A5BB0 CC7742 FBFAFF AEB8F0 7B6CC4")]
CORES_MARCA.update({"lavanda":dict(tx="#2f1c16",ti="#3e201b",h2="#3e201b")})
IC_LAVANDA={'florlavanda':["....x....","...xxx...","..x.x.x..","...xxx...","..x.x.x..","...xxx...","....x....",".xx.x.xx.","...xxx..."]}
ENV_LAVANDA="""  /* envelope do tema Lavanda: papel azul-lavanda, com forro de cobre */
  envlavanda:{e1:'#aeb8f0',e2:'#8791d2',e3:'#cdd3f7',fb:'#cc7742',fc:'#fbfaff',f:'pontos'},
"""
def _lavanda(o,x,y,dx,dy,n,k=1):
    "haste de lavanda que sai de (x, y) na direção (dx, dy): dois terços de cabo e a espiga na ponta"
    m=round(n*.5)
    for i in range(m): o.append((round(x+dx*i),round(y+dy*i),1,1,'#8fa57a'))
    _folha(o,round(x+dx*m*.35),round(y+dy*m*.35),dx*.8-dy*.5,dy*.8+dx*.5,5,'#8fa57a','#b3c49f','#74895f')
    for i in range(m,n):
        a=1 if i in (m,n-1) else 1+(i-m)%2
        for q in range(-a,a+1):
            o.append((round(x+dx*i-dy*q),round(y+dy*i+dx*q),1,1,'#c5bdf0' if q==-a else '#6a5bb0' if q==a else '#8d7fd0'))
def papeis_lavanda():
    W,H=56,46
    # canto: um ramo aberto, com florzinhas soltas
    canto=[]
    for dx,dy,n in ((.98,.2,40),(.88,.47,38),(.7,.71,36),(.47,.88,31),(.2,.98,34)): _lavanda(canto,2,2,dx,dy,n)
    canto+=[(46,20,2,2,'#c5bdf0'),(47,21,1,1,'#8d7fd0'),(26,38,2,2,'#c5bdf0'),(27,39,1,1,'#8d7fd0'),(38,34,1,1,'#aeb8f0'),(50,30,1,1,'#aeb8f0')]
    # pé: ramo deitado, amarrado com fita de cobre, e um biscoito
    pe=[]
    for y,dy,n in ((12,-.16,44),(13,-.05,48),(14,.05,46),(15,.16,42)): _lavanda(pe,14,y,_m.cos(_m.asin(dy)),dy,n)
    for i,(dx,dy) in enumerate(((-1,-.3),(-1,0),(-1,.3))):
        for k in range(12): pe.append((round(14+dx*k),round(13.5+dy*k),1,1,'#8fa57a'))
    pe+=[(17,10,3,8,'#cc7742'),(17,10,1,8,'#e6a277'),(14,18,3,2,'#cc7742'),(12,20,3,2,'#a8592b'),(20,18,3,2,'#cc7742'),(22,20,3,2,'#a8592b')]
    canto,pe=_papel(canto),_papel(pe)
    return '''/* papel do tema Lavanda */
.p-ramolavanda .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat;background-position:left top,right 14px bottom 12px;background-size:168px 138px,192px 81px;padding-top:128px;padding-bottom:120px}
.papel-mini.p-ramolavanda .sheet{padding:0}
@media(max-width:560px){.p-ramolavanda .sheet{background-size:112px 92px,128px 54px;padding-top:96px;padding-bottom:88px}}
'''%(sv8((W*3,H*3),(W,H),canto),sv8((192,81),(64,27),pe))
