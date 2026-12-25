def sv8(px,vb,r): return svg((px[0],vb[0]),(px[1],vb[1]),r)
# Mudanças de 22/12/2026 (tarde): roda dentro do build.py, antes do hash da CSP
def folha(ox,oy,c,t):
    a,b,n=c; M={0:('....x....','..x.x.x..','..xxxxx..','xx.xxx.xx','.xxxxxxx.','..xxxxx..','.xx.n.xx.','....n....','....n....'),
     1:('......xx.','...xxxxx.','..xxxxxx.','.xxxxnxx.','.xxxnxx..','.xxnxxx..','.xnxxx...','.nxx.....','n........'),
     2:('...xxx...','..xxxxx..','.xxxnxxx.','xxxxnxxxx','xnxxnxxnx','xxnxnxnxx','.xxnnnxx.','....n....','....n....')}[t]
    return [(ox+x,oy+y,1,1,n if q=='n' else b if (x+y<8) else a) for y,l in enumerate(M) for x,q in enumerate(l) if q!='.']
CF=[('#d8541e','#f58a3c','#8f3414'),('#e8a322','#ffd25e','#a8701a'),('#b8321e','#e8603c','#7a1f12'),('#a8642a','#d29048','#6b3a1a')]
fo=[]
for x,y,c,t in((0,0,0,0),(10,1,1,1),(20,0,2,2),(31,2,1,0),(1,11,2,1),(11,11,3,0),(22,10,0,1),(0,22,1,2),(10,21,0,2),(2,33,3,1),(43,0,3,2)): fo+=folha(x,y,CF[c],t)
fs=[]
for i,(x,y,c,t) in enumerate(((3,4,1,1),(8,34,2,0),(2,66,0,2))): fs+=folha(x,y,CF[c],t)
FL=('....x....','.x.xxx.x.','..x.x.x..','.x.xxx.x.','xxxxxxxxx','.x.xxx.x.','..x.x.x..','.x.xxx.x.','....x....')
FP=('..x..','.xxx.','xxxxx','.xxx.','..x..')
def est(ox,oy,M,c,o=1): return [(ox+x,oy+y,1,1,c,o) for y,l in enumerate(M) for x,q in enumerate(l) if q=='x']
flm=est(3,4,FL,'#6fa8d0')+est(9,28,('x.x','.x.','x.x'),'#8fbfe0')+est(4,46,FP,'#9cc8e6')+est(8,66,FL,'#8fbfe0')+est(3,86,('x.x','.x.','x.x'),'#6fa8d0')
nev=[]
for x in range(90):
    h=5+round(2.4*math.sin(x*2*math.pi/45)+1.4*math.sin(x*2*math.pi/18+1)); nev+=[(x,14-h,1,1,'#a9cfe8'),(x,15-h,1,h,'#d6e9f6')]
for x,h in((12,13),(56,16),(68,11)):
    for k in range(h):
        w=min(5,round(k*.42+(k%4)*.5)); nev.append((x-w,20-h+k-6,2*w+1,1,'#5f94a8' if k%4 else '#ffffff'))
    nev.append((x,14,1,3,'#7a5a48'))
tre=[]
rt=random.Random(5)
for x in range(90):
    h=2+rt.randrange(0,4); tre.append((x,24-h,1,h,rt.choice(['#6f9a45','#86b254','#547a34'])))
def cogu(x,h,w,c,l):
    o=[(x-1,24-h,3,h,'#f3e2bf'),(x+1,24-h,1,h,'#cbb388')]
    for k in range(w): a=w-(0 if k==0 else round(k*k*.32)); a>=0 and k<=w*.8 and o.append((x-a,23-h-k,2*a+1,1,c if k else '#8f1f1c'))
    return o+[(x-w//2,22-h,2,1,'#fff8ea'),(x+w//2-1,21-h,1,1,'#fff8ea'),(x,20-h,1,1,'#fff8ea')]
tre+=cogu(14,9,6,'#c8322b',0)+cogu(24,5,4,'#d9943a',0)+cogu(62,11,7,'#c8322b',0)+cogu(80,6,4,'#c8322b',0)
def trevo(x,y,h):
    o=[(x,y,1,h,'#547a34')]
    for dx,dy in((-2,-1),(1,-1),(-2,-4),(1,-4)): o+=[(x+dx,y+dy,2,2,'#4f8f4a'),(x+dx,y+dy,1,1,'#8fc97a')]
    return o
for x,h in((5,8),(36,10),(46,7),(72,9)): tre+=trevo(x,24-h,h)
fad=[]
rf2=random.Random(15)
for i in range(60):
    t=i/60; a=t*5.2; r=4+t*34; x=8+math.cos(a*.55)*r*1.2; y=6+math.sin(a*.55)*r*.95
    x+=rf2.uniform(-2,2);y+=rf2.uniform(-2,2);x,y=int(max(0,x)),int(max(0,y)); c=rf2.choice(['#d98fc4','#9f86d8','#e0b04a','#7fc4c0'])
    fad+= [(x+1,y,1,3,c),(x,y+1,3,1,c)] if i%5==0 else [(x,y,1,1,c,.9)]
mapa=[]
rm=random.Random(8)
P1=[(3,6),(13,14),(7,27),(17,36),(10,52),(4,64),(15,74)]
def linha(a,b):
    n=max(abs(a[0]-b[0]),abs(a[1]-b[1])); return [(round(a[0]+(b[0]-a[0])*k/n),round(a[1]+(b[1]-a[1])*k/n),1,1,'#7f90c8',.6) for k in range(0,n,2)]
for a,b in zip(P1,P1[1:]): mapa+=linha(a,b)
mapa+=linha((17,36),(3,42))
for i,(x,y) in enumerate(P1+[(3,42)]): mapa+= [(x,y-1,1,3,'#2f3f8f'),(max(0,x-1),y,3,1,'#2f3f8f')] if i%2==0 else [(x,y,2,2,'#d8783a')]
for i in range(12): mapa.append((rm.randrange(0,20),rm.randrange(0,84),1,1,'#7f90c8',.7))
ond=[]
for x in range(48):
    for k,b0 in enumerate((3,11)): ond.append(((x+k*12)%48,b0+round(1.6*math.sin(x*2*math.pi/24)),1,1,'#9cc9bd',.34))
fib=[];rfb=random.Random(44)
for i in range(34):
    x,y,w=rfb.randrange(0,56),rfb.randrange(0,64),rfb.randrange(3,9); fib+=[(x+k,min(63,y+k//4*(1 if i%2 else -1) if y>3 else y+k//4),1,1,rfb.choice(['#b9bd8c','#a3ad78','#cfcf9f']),.28) for k in range(w) if x+k<64]
nerv=[];
for k in range(60): nerv.append((71-k,71-k,1,1,'#9fb070',.42))
for j in range(6,56,8):
    for k in range(4,30-abs(30-j)//3):
        if j+k<71: nerv+=[(71-j-k,71-j-k//4,1,1,'#b3c088',.36),(71-j-k//4,71-j-k,1,1,'#b3c088',.36)]
nerv=[r for r in nerv if r[0]>=0 and r[1]>=0]
cost=[(0,0,3,8,'#8a5a34'),(3,0,1,8,'#633d20'),(2,1,1,1,'#f1e0bc'),(3,2,1,1,'#f1e0bc'),(4,3,1,1,'#d9bf90'),(5,4,1,1,'#d9bf90'),(1,5,1,1,'#b98755')]
chf=[];rc=random.Random(31)
for i in range(15):
    x,y,h=rc.randrange(1,55),rc.randrange(0,48),rc.randrange(3,8); chf.append((x,y,1,h,'#9db0c0',.2)); 
    if i%3==0: chf+=[(x-1,y+h,3,2,'#9db0c0',.24),(x,y+h,1,1,'#ffffff',.9)]
rio=[]
for x in range(72):
    for k,(b0,c) in enumerate(((12,'#a9d3cc'),(17,'#7bb8b4'),(22,'#4f9594'))):
        y=b0+round(1.5*math.sin((x+k*7)*2*math.pi/(24 if k<2 else 18))); rio.append((x,y,1,28-y,c)); x%6<3 and rio.append((x,y,1,1,'#e6f5f0'))
for x,h in((6,14),(9,18),(12,11),(47,16),(50,20),(54,13)):
    rio+=[(x,24-h,1,h,'#5f8a4a'),(x,24-h-1 if h>15 else 24-h,1,4,'#8a5a3c')]
    for d in range(4): rio.append((x+(d//2+1)*(1 if x%2 else -1),24-h//2-d,1,2,'#7fa35a'))
troca(".p-telegrama .sheet{border:2px",('''.p-folhasoutono .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat;background-position:left top,right bottom;background-size:156px 132px;padding-top:120px;padding-bottom:120px}
.p-flocos .sheet{background-color:var(--paper);background-image:%s,%s,%s;background-repeat:repeat-x,repeat-y,repeat-y;background-position:left bottom,left 10px,right 60px;background-size:270px 60px,clamp(20px,6vw,40px) auto,clamp(20px,6vw,40px) auto;padding-bottom:104px}
.p-trevos .sheet{background-color:var(--paper);background-image:%s;background-repeat:repeat-x;background-position:center bottom;background-size:270px 81px;padding-bottom:116px}
.p-podefada .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:no-repeat;background-position:left top,right bottom;background-size:168px 144px;padding-top:76px;padding-bottom:92px}
.p-mapaestelar .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:repeat-y;background-position:left 12px,right 40px;background-size:clamp(20px,6vw,40px) auto}
.p-chuvafina .sheet{background-color:var(--paper);background-image:%s;background-size:168px 168px}
.p-escamas .sheet{background-color:var(--paper);background-image:%s;background-repeat:repeat-x;background-position:center bottom;background-size:216px 84px;padding-bottom:120px}
.p-ondas .sheet{background-color:var(--paper);background-image:%s;background-size:144px 48px}
.p-fibra .sheet{background-color:var(--paper);background-image:%s,%s;background-repeat:repeat,no-repeat;background-position:left top,right bottom;background-size:192px 192px,216px 216px}
/* Pampa de dia: costura de couro na borda esquerda, só na folha grande */
[data-tema=pampadia] :is(.read,.impressao-carta,#mini).p-areia .sheet{background-image:%s;background-repeat:repeat-y;background-position:left top;background-size:24px 24px}
.papel-mini:is(.p-escamas,.p-folhasoutono,.p-flocos,.p-trevos,.p-podefada) .sheet{padding:0}
/* o que cai (folhas e neve): cada item tem duração e atraso próprios, escritos no desenho */
.cs-cai{animation:csCai linear infinite}
.cs-chuva{animation:csChuva linear infinite}
@keyframes csChuva{0%%{transform:translateY(-34px)}100%%{transform:translateY(31px)}}
.cs-baixa{animation-name:csChuvaB}
@keyframes csChuvaB{0%%{transform:translateY(-3px)}100%%{transform:translateY(31px)}}
.cs-vento{animation:csVento 2.4s steps(1) infinite;animation-delay:calc(var(--i)*-.35s)}
@keyframes csVento{0%%,100%%{transform:none}50%%{transform:translateX(1px)}}
.cs-resp{animation:csResp 1.1s steps(1) infinite;animation-delay:calc(var(--i)*-.27s)}
@keyframes csResp{0%%{opacity:0}30%%{opacity:1}50%%,100%%{opacity:0}}
@keyframes csCai{0%%{transform:translate(0,-34px)}25%%{transform:translate(4px,-16px)}50%%{transform:translate(0,2px)}75%%{transform:translate(5px,18px)}100%%{transform:translate(1px,34px)}}
.cs-deriva{animation:csDeriva 9s steps(12) infinite alternate;animation-delay:calc(var(--i)*-2.2s)}
@keyframes csDeriva{to{transform:translateX(6px)}}
.cs-onda{animation:csOnda 3.2s steps(6) infinite;animation-delay:calc(var(--i)*-.7s)}
@keyframes csOnda{0%%,100%%{opacity:.25}50%%{opacity:.9}}
@media(prefers-reduced-motion:reduce){.cs-cai,.cs-deriva,.cs-onda,.cs-chuva,.cs-resp,.cs-vento{animation:none}.cs-cai,.cs-chuva{transform:translateY(-14px)}}
'''%(sv8((156,132),(52,44),fo),sv8((156,132),(52,44),gira(fo,52,44)),sv8((90,20),(90,20),nev),sv8((20,100),(20,100),flm),sv8((20,100),(20,100),gira(flm,20,100)),sv8((90,27),(90,27),[(r[0],r[1]+3)+tuple(r[2:]) for r in tre]),sv8((56,48),(56,48),fad),sv8((56,48),(56,48),gira(fad,56,48)),sv8((20,84),(20,84),mapa),sv8((20,84),(20,84),gira(mapa,20,84)),sv8((56,56),(56,56),chf),sv8((72,28),(72,28),rio),sv8((48,16),(48,16),ond),sv8((64,64),(64,64),fib),sv8((72,72),(72,72),nerv),sv8((8,8),(8,8),cost)))+".p-telegrama .sheet{border:2px")
# --- nomes: os dois temas antigos e as duas animações
for a,b_ in (('["outono","Outono",','["outono","Outono (antigo)",'),('["inverno","Inverno",','["inverno","Inverno (antigo)",'),('["lobo","Lobo-guará"]','["lobo","Lobo-guará na fogueira"]'),('["ariranha","Ariranha"]','["ariranha","Ariranha no rio"]')): troca(a,b_)
l=re.search(r'^const PLANILHA_TEMAS = [\s\S]*?\];$',s,re.M)[0];n=l
antes=n.split('/* aba "Temas Jardim')[0]
ap=antes.replace('["Outono"','["Outono (antigo)"').replace('["Inverno"','["Inverno (antigo)"').replace('"Lobo-guará"','"Lobo-guará na fogueira"').replace('"Ariranha"','"Ariranha no rio"')
assert ap.count('"Outono (antigo)"')==1 and ap.count('"Inverno (antigo)"')==1 and ap.count('na fogueira"')==1 and ap.count('no rio"')==1,ap[:900]
s=s.replace(l,n.replace(antes,ap))
# --- a cena do tema Cerrado vira uma animação própria (cenas6.js); a do lobo com a fogueira não muda
i=s.index("  } else if (C.anim === 'lobo' && C.tema === 'cerrado') {");j=s.index("  } else if (",i+10);s=s[:i]+s[j:]
i=s.index("  if(C.tema==='cerrado'){$('sv-lobo')");j=s.index("\n",i)+1;s=s[:i]+s[j:]
i=s.index("cerrado:['lobo',");j=s.index("],",i)+2;s=s[:i]+s[j:]
troca("{nenhuma:'', panela:","{nenhuma:'', correioelegante:'Toque nas bandeirinhas para receber o correio elegante.', panela:")
# gato-do-mato: a cena nova usa a mesma chave, sai o código antigo
i=s.index("  } else if (C.anim === 'gato') {");j=s.index("  } else if (",i+10);s=s[:i]+s[j:]
i=s.index("function desenharGato(){");j=s.index("\n}\n",i)+3;s=s[:i]+s[j:]
s=s.replace(" clearInterval(andando); $('gato').className = 'gato'; desenharGato();","").replace(" desenharGato();","")
troca("$('gato').addEventListener('click', abrir);\n","")
i=s.index('<button class="gato" id="gato"');j=s.index('</button>',i)+9;s=s[:s.rindex('\n',0,i)]+s[j:]
troca("'pombo','gato','lobo',","'pombo','lobo',")
troca('TEMA_ANIM["cerrado"]="lobo"','TEMA_ANIM["cerrado"]="lobocerrado"');troca('TEMA_ANIM["jardimsecreto"]="jardim"','TEMA_ANIM["jardimsecreto"]="jardimsecreto"')
troca("recomeco:'jardim'","recomeco:'jardim', cerrado:'lobo', jardimsecreto:'jardim'")
# --- carteiro, yin-yang e unicórnio agora são cenas: sai o código antigo
for k,f in (('carteiro','Carteiro'),('yinyang','YinYang'),('unicornio','Unicornio')):
    i=s.index("  } else if (C.anim === '%s') {"%k);j=s.index("  } else if (",i+10);s=s[:i]+s[j:]
    i=s.index("function desenhar%s(){"%f);j=s.index("\n}\n",i)+3;s=s[:i]+s[j:]
    s=s.replace(" desenhar%s();"%f,"").replace("desenhar%s(); "%f,"")
    s=s.replace(" $('%s').className = 'gato cena';"%k,"").replace(" $('%s').addEventListener('click', abrir);"%k,"").replace("\n$('%s').addEventListener('click', abrir);"%k,"")
    i=s.index('<button class="gato cena" id="%s"'%k);j=s.index('</button>',i)+9;s=s[:s.rindex('\n',0,i)]+s[j:]
    troca("'%s',"%k,"",s.count("'%s',"%k)) if 0 else None
i=s.index("for (const k of ['panela','pombo'");j=s.index(']',i);l=s[i:j];s=s[:i]+l.replace("'carteiro',","").replace("'yinyang',","").replace("'unicornio',","")+s[j:]
s=s.replace("$('noite').classList.toggle('cinza', C.anim === 'yinyang'); ","")
s=re.sub(r"^const UNI = .*\n","",s,flags=re.M)
# --- Básico é sempre o tema de reserva
troca("(TEMAS.find(t => t[0] === tema) || TEMAS[0])[2]","(TEMAS.find(t => t[0] === tema) || TEMAS.find(t => t[0] === 'basico'))[2]")
troca("(TEMAS.find(x => x[0] === C.tema) || TEMAS[0])[2]","(TEMAS.find(x => x[0] === C.tema) || TEMAS.find(x => x[0] === 'basico'))[2]")
troca("|| HERO.primavera","|| HERO.basico || {}")
troca("|| ORIG.TEMAS[0])[2]","|| ORIG.TEMAS.find(t => t[0] === 'basico'))[2]")
# --- categorias
CAT=[("Clássicos","basico classico correios cartasguardadas pergaminho"),("Estações","ipe verao folhas neve depoisdachuva"),
("Biomas","amazoniadia amazonianoite caatingadia caatinganoite cerradodia cerrado cerradonoite matadia matanoite pampadia pampanoite pantanaldia pantanalnoite"),("Jardim e quintal","botanico jardimsecreto recomeco broto banho matilde sitio pitanga pitangamadura florpitanga ameixapistache"),
("Amor e saudade","romance amorverao correioelegante veraopassado chuvatriste rosaantigo"),("Bichos","gatinhas profundo cascudo fogueira rio"),
("Magia","primavera fadas gnomos bruxa noite"),("Mesa e casa","receita cafe cafecombolo cafematcha chocolateceu caramelo xicara boletos lavanda"),("Festas","anonovo aniversario natal orgulho"),("Passeios","biblioteca cinema boteco trem espacial"),("Zodíaco"," ".join(SIG))]
troca("const VERSAO_TEMAS =","""/* Categorias do catálogo e do editor. Cada tema fica em uma só; um tema que não
   estiver em nenhuma aparece no fim, em "Outros". */
const CATEGORIAS = """+json.dumps([[a,b.split()] for a,b in CAT],ensure_ascii=False)+""";
/* Temas antigos: não aparecem mais para escolher, mas continuam aqui para que
   as cartas já enviadas com eles abram com as mesmas cores. */
const APOSENTADOS = ['outono','inverno'];
const porCategoria = (tudo, chave, atual) => { const lista = tudo.filter(t => !APOSENTADOS.includes(chave(t)) || chave(t) === atual); return [...CATEGORIAS, ['Outros', null]].map(([nome, ks]) => [nome, ks ? ks.map(k => lista.find(t => chave(t) === k)).filter(Boolean) : lista.filter(t => !CATEGORIAS.some(c => c[1].includes(chave(t))))]).filter(g => g[1].length); };
const VERSAO_TEMAS =""")
troca("    $(id).innerHTML = OPC[nome].map(o => `<label>","    const botoes = l => l.map(o => `<label>")
troca("${conteudo(o)}${esc(o[1])}</label>`).join('');\n  };","""${conteudo(o)}${esc(o[1])}</label>`).join('');
    /* os temas aparecem separados por categoria; as outras opções, numa lista só */
    $(id).innerHTML = nome === 'tema' ? porCategoria(OPC[nome], o => o[0], C.tema).map(([c, l]) => `<div class="pick-grupo" role="group" aria-label="${c}"><h4>${c}</h4><div class="pick">${botoes(l)}</div></div>`).join('') : botoes(OPC[nome]);
    $(id).classList.toggle('pick-grupos', nome === 'tema');
  };""")
troca(".pick{display:flex;",".pick-grupos.pick{display:grid;gap:14px}\n.pick-grupo h4{font:600 14px/1.3 'Work Sans',system-ui,sans-serif;margin:0;color:var(--pedra)}\n.pick{display:flex;")
troca(".cartao{background:var(--areia)",""".filtro{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 26px}
.filtro button{min-height:44px;padding:8px 16px;border:2px solid var(--tx);border-radius:999px;background:none;color:var(--tx);font:500 15px/1.2 'Work Sans',system-ui,sans-serif;cursor:pointer}
.filtro button[aria-pressed=true]{background:var(--tx);color:var(--bg)}
.filtro button:focus-visible{outline:3px solid var(--acc);outline-offset:3px}
.categoria{margin:0 0 40px}.categoria>h2{font:400 clamp(24px,4vw,32px)/1.15 Fraunces,Georgia,serif;color:var(--ti);margin:0 0 16px}
.cartao{background:var(--areia)""")
troca(' <div class="cartoes" id="lab-cartoes"></div>',' <div class="filtro" id="lab-filtro" role="group" aria-label="Mostrar temas da categoria"></div>\n <div id="lab-cartoes"></div>')
troca("c.classList.toggle('ativo', i === k)","c.classList.toggle('ativo', +c.dataset.k === k)")
troca("    const box = $('lab-cartoes'); box.replaceChildren();\n    temas.forEach((t, k) => {\n      const c = document.createElement('article'); c.className = 'cartao';","""    const raiz = $('lab-cartoes'), filtro = $('lab-filtro'); raiz.replaceChildren(); filtro.replaceChildren();
    const grupos = porCategoria(temas, t => t.key), secoes = [];
    /* um botão por categoria; "Todos" mostra o catálogo inteiro */
    ['Todos', ...grupos.map(g => g[0])].forEach((nome, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = nome; b.setAttribute('aria-pressed', i === 0);
      b.addEventListener('click', () => { [...filtro.children].forEach(x => x.setAttribute('aria-pressed', x === b)); secoes.forEach((x, j) => x.hidden = i > 0 && j !== i - 1); });
      filtro.append(b);
    });
    grupos.forEach(([nome, lista]) => {
    const sec = document.createElement('section'); sec.className = 'categoria'; sec.setAttribute('aria-label', nome);
    const tit = document.createElement('h2'); tit.textContent = nome;
    const box = document.createElement('div'); box.className = 'cartoes'; sec.append(tit, box); raiz.append(sec); secoes.push(sec);
    lista.forEach(t => {
      const k = temas.indexOf(t);
      const c = document.createElement('article'); c.className = 'cartao'; c.dataset.k = k;""")
troca("      acts.append(b3, b1, b2); c.append(acts);\n      box.append(c);\n    });","      acts.append(b3, b1, b2); c.append(acts);\n      box.append(c);\n    });\n    });")
# --- rodapé em duas linhas
RG='<button type="button" class="abrir-resgate" aria-haspopup="dialog" aria-controls="resgatar">Resgatar uma carta</button>'
def rod(cls,U):
    a=lambda r,ir,t:'<a href="%s%s"%s>%s</a>'%('' if U else 'https://cartaanimada.com.br',r,' data-ir="%s"'%ir if U else '',t)
    return '<footer class="rodape%s">\n  <span class="rodape-marca">©&nbsp;2026 Carta Animada</span>\n  <div class="rodape-links">\n   <div class="rodape-linha">%s %s %s</div>\n   <div class="rodape-linha">%s %s <a href="mailto:contato@cartaanimada.com.br">Contato</a></div>\n  </div>\n</footer>'%(cls,a('/escrever','ed','Escrever uma carta'),a('/temas','lab','Temas'),RG,a('/termos','termos','Termos de uso'),a('/privacidade','politica','Privacidade'))
i=0
for cls,U in (('',1),(' rodape-cena',0),('',0)):
    i=s.index('<footer class="rodape',i);j=s.index('</footer>',i)+9;n=rod(cls,U);s=s[:i]+n+s[j:];i+=len(n)
troca("/* Rodapé: links em linha, quebram em várias linhas no celular */\n.rodape{display:flex;flex-wrap:wrap;gap:8px 22px;justify-content:center;align-items:center;","/* Rodapé: a marca fica sempre no canto esquerdo. Os dois grupos de links ficam\n   numa linha só quando a tela é larga e em duas quando não cabem. */\n.rodape-links{display:flex;flex-wrap:wrap;gap:6px 22px;justify-content:flex-end}\n.rodape-linha{display:flex;flex-wrap:wrap;gap:6px 22px;align-items:center}\n.rodape-linha a,.rodape-marca{display:inline-flex;align-items:center;min-height:26px;white-space:nowrap}\n.rodape .abrir-resgate{white-space:nowrap}\n@media(max-width:900px){.rodape-links{flex-direction:column}.rodape-linha{justify-content:flex-end}}\n@media(max-width:620px){.rodape.rodape{align-items:center;gap:18px}.rodape-marca{text-align:left;width:min-content;white-space:normal;font-size:13px;line-height:1.45;flex:none}.rodape-links{flex:1;align-items:flex-start;gap:2px}.rodape-linha{gap:2px 14px;font-size:13px;justify-content:flex-start}}\n.rodape{display:flex;gap:10px 30px;justify-content:space-between;align-items:flex-end;")
troca("'2026-12-22m'","'2026-12-22n'")
for c in ('CTC','CART','CART_P','CART_BR','UNC'): s,n=re.subn(r"^const %s = .*\n"%c,"",s,flags=re.M); assert n==1,c
s,n=re.subn(r"^#yy-rot\{.*\n|^#yinyang:not.*\n|^\.noite\.cinza.*\n|^@keyframes yyflut.*\n","",s,flags=re.M)
troca("function bitmap(rows, cores, x0, y0){","function bitmap(rows, cores, x0 = 0, y0 = 0){")

# medidas da tela em pixels da cena: "fora" é o que sobra de cada lado e "topo", acima; servem para os personagens entrarem de fora da tela
troca("  await CENAS[C.anim].abrir({...ferramentas, brilho,","  const cx = sv.getBoundingClientRect(), un = cx.width/80 || 1, fora = Math.max(6, Math.ceil(cx.left/un)), topo = Math.max(10, Math.ceil(cx.top/un));\n  await CENAS[C.anim].abrir({...ferramentas, brilho, fora, topo,")
troca('["cerrado","Cerrado",','["cerrado","Cerrado · entardecer",')
troca("'2026-12-22n'","'2026-12-24a'")

troca(".p-telegrama .sheet{border:2px",zpapel()+papel_virada()+papeis_marca()+papeis_caramelo()+papeis_lavanda()+".p-telegrama .sheet{border:2px")
