# Ano-novo: papel, carimbo, animação e tema (usado pelo montar.py, depois do zodíaco,
# para as opções novas ficarem no fim das listas do link)
import math as _m,random as _r
P+=[["virada","Papel da virada","#fffaf0"]]
D+=[["fogos","Fogo de artifício"]]
A+=[["anonovo","Fogos da virada"]]
T_ANONOVO=[("anonovo","Ano-novo","Papel da virada","Clássica","Prata","Dourado","Fogo de artifício","Fogos da virada","","141A3C F2C14E 1D1608 CFD6EA FFFFFF 98A2C4 F2C14E 2A3368 CFD6EA F7E3A1")]
IC_ANONOVO={'fogos':["x...x...x",".x..x..x.","....x....","..x...x..","xxx.x.xxx","..x...x..","....x....",".x..x..x.","x...x...x"]}
def papel_virada():
    "fogos dourados e azuis no alto e a cidade com confetes no pé"
    def fogo(cx,cy,r,n,c1,c2):
        o=[]
        for i in range(n):
            a=i/n*2*_m.pi
            for k,(d,c) in enumerate(((.35,c2),(.55,c1),(.72,c1),(.88,c2),(1,c1))):
                o.append((round(cx+_m.cos(a)*r*d),round(cy+_m.sin(a)*r*d),1,1,c))
            o.append((round(cx+_m.cos(a+_m.pi/n)*r*.62),round(cy+_m.sin(a+_m.pi/n)*r*.62),1,1,c2))
        return o+[(cx-1,cy,3,1,c1),(cx,cy-1,1,3,c1)]
    alto=fogo(18,17,14,14,'#d9a63a','#f2cf7a')+fogo(44,11,9,11,'#5f6fb8','#a9b4e0')+fogo(37,30,6,9,'#d9829a','#f0b8c6')
    r=_r.Random(12);pe=[]
    x=0
    while x<72:
        l=r.choice((5,6,7,8));l=min(l,72-x);h=r.randint(5,13);pe.append((x,20-h,l,h,'#c9d0e8'));x+=l
    x=0
    while x<72:
        l=r.choice((6,7,9));l=min(l,72-x);h=r.randint(3,8);pe.append((x,20-h,l,h,'#6f7cb4'))
        for a in range(2,h-1,2):
            for b in range(1,l-1,2):
                if r.random()<.5: pe.append((x+b,20-h+a,1,1,'#ffe3a0'))
        x+=l
    for _ in range(26): pe.append((r.randrange(72),r.randrange(0,7),1,1,r.choice(('#d9a63a','#d9829a','#5f6fb8','#7cc4b4'))))
    return '.p-virada .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat,repeat-x;background-position:right top,left bottom;background-size:168px 126px,216px 60px;padding-top:112px;padding-bottom:104px}\n.papel-mini.p-virada .sheet{padding:0}\n@media(max-width:560px){.p-virada .sheet{background-size:128px 96px,216px 60px;padding-top:88px}}\n'%(sv8((168,126),(56,42),alto),sv8((216,60),(72,20),pe))
