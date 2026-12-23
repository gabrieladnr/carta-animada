# Zodíaco: papéis por elemento, carimbos com o símbolo, animações e temas (usado pelo build.py)
SIG="aries touro gemeos cancer leao virgem libra escorpiao sagitario capricornio aquario peixes".split()
ZN=dict(zip(SIG,"Áries Touro Gêmeos Câncer Leão Virgem Libra Escorpião Sagitário Capricórnio Aquário Peixes".split()))
ZP=[["fogo","Carta astral · fogo","#fff2e2"],["terra","Carta astral · terra","#f3ecda"],["ar","Carta astral · ar","#f4f8fc"],["maragua","Carta astral · água","#e6f3f7"]]
ZD=[["s"+k,"Símbolo de "+ZN[k]] for k in SIG]
ZA=[["aries","Carneiro e a pedra"],["touro","Touro e as flores"],["gemeos","Telefone de latinha"],["cancer","Caranguejo na areia"],["leao","Leão e a juba"],["virgem","Moça do trigo"],["libra","Balança em equilíbrio"],["escorpiao","Escorpião e a luz"],["sagitario","Flecha na estrela"],["capricornio","Cabra na montanha"],["aquario","Jarro de estrelas"],["peixes","Peixes e a fita"]]
an=dict(ZA)
ZT=[(k,ZN[k],pap,let,env,cera,"Símbolo de "+ZN[k],an[k],"",cs) for k,pap,let,env,cera,cs in (
("aries",ZP[0][1],"Bilhete","Vermelho","Dourado","7A1F24 FFB23F 2A0E10 E2452E FF8A62 A32A1C FFB23F 5A1519 E2452E FFE0A8"),
("touro",ZP[1][1],"Clássica","Verde-folha","Rosa","3F6B4F F2B8C6 2A1A1E C9826B F0B39C 94543F F2B8C6 2F5440 C9826B F7E6C4"),
("gemeos",ZP[2][1],"À mão","Amarelo-sol","Azul-mar","F2D06B 2F5D8A FFFFFF 3F7FB5 8FC0E4 295A85 2F5D8A FFF3C4 E8743B 8FC0E4"),
("cancer",ZP[3][1],"Cursiva","Prata","Vermelho","1F3157 F3E6D8 1A2742 E8654F FF9F86 AE3F30 C9D6EE 2F4778 E8654F F3E6D8"),
("leao",ZP[0][1],"Antiga","Dourado","Laranja","F0A83A 8A2A1A FFF6E0 C9541E F28C4A 8F3610 8A2A1A FFE6A0 C9541E F7C85C"),
("virgem",ZP[1][1],"Serifa","Papel-manteiga","Verde-escuro","E9D9A6 5A6B3A FFFFFF B5893C E0BC74 80601F 5A6B3A FFF8E0 B5893C A9B97A"),
("libra",ZP[2][1],"Cursiva","Rosa","Dourado","E9C4D0 5A4A86 FFFFFF D9A63A F6D27C A0761F 5A4A86 FFF2F5 D9A63A A9C4DE"),
("escorpiao",ZP[3][1],"Máquina de escrever","Preto","Vinho","2A1026 D12E4C FFFFFF 7A1F3D C2496E 4C0F25 D12E4C 4A1C42 7A1F3D E8A24A"),
("sagitario",ZP[0][1],"Bilhete","Roxo","Laranja","3A2A78 FFC24A 22163F 8A5AC9 BFA0F0 5D3A92 FFC24A 2A1C58 E8743B BFA0F0"),
("capricornio",ZP[1][1],"Serifa","Marrom pedra","Prata","3B4653 D9C7A3 1F262E 8A7A66 C2B299 5E5244 D9C7A3 566373 8A7A66 FFFFFF"),
("aquario",ZP[2][1],"Sem serifa","Azul-água","Prata","8FD3E8 2A4FA0 FFFFFF 4F8FD8 A6CCF5 2F62A3 2A4FA0 E8FAFF 4F8FD8 B9A2E8"),
("peixes",ZP[3][1],"Cursiva","Lilás","Azul-água","1E6F7D F7C6D9 143B44 E58AA8 FFC4D6 AE5674 F7C6D9 2E8C96 B9A2E8 E8FAF4"))]
ZIC=dict(zip(["s"+k for k in SIG],[
[".xx...xx.","x..x.x..x","x..x.x..x","...xxx...","....x....","....x....","....x....","....x....","....x...."],
["x.......x",".x.....x.","..xxxxx..",".x.....x.","x.......x","x.......x","x.......x",".x.....x.","..xxxxx.."],
["xxxxxxxxx","..x...x..","..x...x..","..x...x..","..x...x..","..x...x..","..x...x..","..x...x..","xxxxxxxxx"],
["..xxxxxx.",".x......x","x.x......",".x.......",".........",".......x.","......x.x","x......x.",".xxxxxx.."],
["....xxx..","...x...x.","...x...x.","....x..x.",".xxx..x..","x...x.x..","x...x.x..",".xxx..x.x",".......x."],
["x.xx.....","xx.xx....","x..x.xx..","x..x.x.x.","x..x.x.x.","x..x.xx..","x..x.x...","x..xxx...","....x.xxx"],
["...xxx...","..x...x..",".x.....x.",".x.....x.","..x...x..","xxx...xxx",".........","xxxxxxxxx","........."],
["x.xx.....","xx.xx....","x..x.x...","x..x.x...","x..x.x...","x..x.x..x","x..x.x.xx","x..x..xx.","......xxx"],
["....xxxxx",".......xx","......x.x",".x...x..x","..x.x...x","...x.....","..x.x....",".x...x...","x........"],
["x..xx....","x.x..x...","xx...x...","x....x...","x....xxx.","x....x..x","x....x..x",".....xxx.","...xx...."],
[".........","..x...x..",".x.x.x.x.","x...x...x",".........","..x...x..",".x.x.x.x.","x...x...x","........."],
["x.......x",".x.....x.","..x...x..","..x...x..","xxxxxxxxx","..x...x..","..x...x..",".x.....x.","x.......x"]]))
def zpapel():
    "um quarto da roda do mapa astral no canto e uma faixa do elemento no pé"
    import math,random
    def roda(c1,c2,c3):
        o=[]
        for y in range(56):
            for x in range(56):
                d=math.hypot(x,y);a=math.degrees(math.atan2(y,x))
                if any(abs(d-r)<.5 for r in(18,30,33,50,53)): o.append((x,y,1,1,c1))
                elif 33<d<50 and any(abs(a-k)*d*math.pi/180<.5 for k in(0,30,60,90)): o.append((x,y,1,1,c1))
                elif 30<d<33 and int(a/5)%2: o.append((x,y,1,1,c2))
                elif 18<d<30 and any(abs(a-k)*d*math.pi/180<.5 for k in(12,37,71)): o.append((x,y,1,1,c2))
        for a,r in((15,41),(45,41),(75,41)):
            x,y=round(r*math.cos(math.radians(a))),round(r*math.sin(math.radians(a))); o+=[(x-2,y,5,1,c3),(x,y-2,1,5,c3),(x-1,y-1,3,3,c3)]
        for a,r in((12,24),(37,22),(71,25)):
            x,y=round(r*math.cos(math.radians(a))),round(r*math.sin(math.radians(a))); o+=[(x-1,y,3,1,c3),(x,y-1,1,3,c3)]
        for y in range(12):
            for x in range(12):
                if math.hypot(x,y)<11 and (math.hypot(x,y)<8 or (x+y)%3==0): o.append((x,y,1,1,c2))
        return o
    fg=[];r=random.Random(5)
    for x in range(72):
        h=5+round(3.4*abs(math.sin(x*math.pi/12))+2.6*abs(math.sin(x*math.pi/9+1)))
        fg+=[(x,20-h,1,h,'#e2452e'),(x,20-max(1,h-4),1,max(1,h-4),'#ff9a34'),(x,20-max(0,h-8),1,max(0,h-8),'#ffe08a')]
        if x%9==4: fg.append((x,20-h-3,1,1,'#ff9a34'))
    te=[]
    for x in range(72):
        a=7+round(3*math.sin(x*2*math.pi/72));b=4+round(2*math.sin(x*2*math.pi/36+2)); te+=[(x,20-a,1,a,'#a9b97a'),(x,20-b,1,b,'#7f9a58')]
        if x%8==3: te+=[(x,20-a-6,1,6,'#5a7a42'),(x-1,20-a-4,1,1,'#7f9a58'),(x+1,20-a-5,1,1,'#7f9a58'),(x,20-a-8,1,2,'#d9a63a'),(x-1,20-a-7,1,1,'#d9a63a'),(x+1,20-a-7,1,1,'#d9a63a')]
    ar=[]
    for k,(cx,cy) in enumerate(((10,12),(34,8),(57,13))):
        for t in range(46):
            g=t/46*2.6*math.pi; R=1+t*.13; ar.append((round(cx+math.cos(g)*R)%72,max(0,round(cy+math.sin(g)*R*.7)),1,1,'#7fb0dc' if k%2 else '#9fc4e8'))
        for x in range(15): ar.append(((cx+4+x)%72,cy+4+round(math.sin(x*.5)),1,1,'#9fc4e8'))
    ag=[]
    for x in range(72):
        for k,(b0,c) in enumerate(((6,'#a9d8e4'),(11,'#6fb8cc'),(15,'#4794ac'))):
            y=b0+round(2*math.sin((x+k*9)*2*math.pi/24)); ag.append((x,y,1,20-y,c)); (x+k*9)%24<9 and ag.append((x,y,1,1,'#ffffff'))
    cs=[('fogo',roda('#e0a27a','#eebf98','#e2703a'),fg),('terra',roda('#b9a878','#d0c398','#7f8a4a'),te),('ar',roda('#a9bfda','#c4d6ea','#6f94c8'),ar),('maragua',roda('#8fbccb','#b0d4de','#4f8fae'),ag)]
    return ''.join('.p-%s .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat,repeat-x;background-position:left top,left bottom;background-size:150px 150px,216px 60px;padding-top:104px;padding-bottom:104px}\n'%(k,sv8((150,150),(56,56),a),sv8((216,60),(72,20),[q for q in b if q[3]>0])) for k,a,b in cs)+'.papel-mini:is(.p-fogo,.p-terra,.p-ar,.p-maragua) .sheet{padding:0}\n@media(max-width:560px){:is(.p-fogo,.p-terra,.p-ar,.p-maragua) .sheet{background-size:112px 112px,216px 60px}}\n'
