"""Testa o site montado (pasta site/) num navegador de verdade.

1. Cria cartas na versão 12 e confere se continuam abrindo na versão nova.
2. Gera e reabre uma carta de cada tema.
3. Abre tudo de novo com a opção "reduzir movimento" ligada.

Antes da primeira vez:   pip install playwright   e   playwright install chromium
Como usar:               python testes/testar.py     (leva uns 5 minutos)
"""
import os,shutil,tempfile
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NOVO=os.path.join(RAIZ,'site');VELHO=tempfile.mkdtemp()
shutil.copy(os.path.join(RAIZ,'oficina','base','v12.html'),os.path.join(VELHO,'index.html'))
import sys,asyncio,http.server,threading,functools
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def do_GET(s):
        if s.path.split('?')[0] in('/escrever','/temas','/pronta','/carta','/termos','/privacidade'): s.path='/index.html'
        super().do_GET()
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8123),functools.partial(H,directory=NOVO));threading.Thread(target=srv.serve_forever,daemon=True).start()
def abre(p,w=1000,h=800,**k):
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None);c=b.new_context(viewport={'width':w,'height':h},**k);g=c.new_page()
    g.erros=[];g.on('pageerror',lambda e:g.erros.append(str(e)));g.on('console',lambda m:g.erros.append(m.text) if m.type=='error' and 'fonts' not in m.text and 'ERR_' not in m.text else None)
    g.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith('data') else r.abort())
    g.goto('http://127.0.0.1:8123/escrever');g.wait_for_timeout(400);return b,g
def tema(g,k,**campos):
    g.evaluate("""([k,c])=>{for(const n in c){document.getElementById('f-'+n).value=c[n]}
      const r=document.querySelector(`input[name=tema][value=${k}]`);r.checked=true;r.dispatchEvent(new Event('input',{bubbles:true}))}""",[k,campos])
K=['cafe','broto','matilde','banho','caatingadia','caatinganoite','cerradodia','cerradonoite','matadia','matanoite']

N=['biblioteca','cinema','trem','bruxa','pergaminho','pitanga']
import time
def espera(g,js,ms=20000):
    t=time.time()
    while not g.evaluate(js):
        assert time.time()-t<ms/1000,js
        g.wait_for_timeout(60)
import random,json,os
def gera(g):
    g.evaluate("document.getElementById('gerar').click()");espera(g,"!document.getElementById('pronto').hidden",20000)
    u=g.input_value('#endereco');g.evaluate("document.getElementById('editar').click()");return u.split('#')[1]
def le(g,cod):
    g.goto('about:blank');g.goto('http://127.0.0.1:8123/#'+cod);g.wait_for_timeout(700)
    return g.evaluate("""()=>({tema:document.documentElement.dataset.tema,read:document.getElementById('read').className,folha:document.getElementById('folha').innerText,env:document.getElementById('envpx').getAttribute('fill'),cera:document.getElementById('sealpx').getAttribute('fill'),cena:[...document.querySelectorAll('#scene button:not([hidden])')].map(b=>b.id).filter(x=>x&&!['go','ler-direto'].includes(x)).join(),dica:document.getElementById('hint').textContent,visivel:!document.getElementById('scene').hidden})""")
ALL=K+N+['anonovo','aniversario','veraopassado','recomeco','correioelegante','depoisdachuva','cartasguardadas','jardimsecreto','cerrado','cafecombolo','amorverao','folhas','neve','fadas','gnomos','espacial','fogueira','rio','chuvatriste','pampadia','pampanoite','pantanaldia','pantanalnoite','amazoniadia','amazonianoite','aries','touro','gemeos','cancer','leao','virgem','libra','escorpiao','sagitario','capricornio','aquario','peixes','chocolateceu','cafematcha','rosaantigo','ameixapistache','pitangamadura','florpitanga','caramelo','xicara','boletos','lavanda','sitio','correios','primavera']
def fecha(g): g.evaluate("[...document.querySelectorAll('.back-ed')].find(b=>b.textContent.includes('edição')).click()")
with sync_playwright() as p:
    srv.shutdown();srv.server_close()
    def sobe(d):
        x=http.server.ThreadingHTTPServer(('127.0.0.1',8123),functools.partial(H,directory=d));threading.Thread(target=x.serve_forever,daemon=True).start();return x
    x=sobe(VELHO);b,g=abre(p);r=random.Random(3);casos=[]
    temas=g.evaluate("[...document.querySelectorAll('input[name=tema]')].map(i=>i.value)");print(len(temas),'temas na v12')
    for i,k in enumerate(temas):
        tema(g,k,para='Ana',texto='Oi! '*r.randrange(1,60)+'❤️'*(i%2),assinatura='Gabi');casos.append((k,gera(g)))
    antes=[le(g,c) for _,c in casos];b.close();x.shutdown();x.server_close()
    x=sobe(NOVO);b,g=abre(p)
    for (k,c),a in zip(casos,antes):
        d=le(g,c)
        if a!=d: print('mudou',k,{z:(a[z],d[z]) for z in a if a[z]!=d[z]})
    comp=[];falhas=[]
    for k in ALL:
        g.goto('about:blank');g.goto('http://127.0.0.1:8123/escrever');g.wait_for_timeout(250);tema(g,k,para='Ana',texto='Oi! Ação e café ❤️',assinatura='Gabi')
        c=gera(g);res=g.inner_text('#resumo');d=le(g,c);comp.append(len(c));falhas+=[] if d['tema']==k else [k];print(k,len(c),d['tema']==k,d['cena'],d['read'],'|',res)
    falhas+=g.erros
    print('erros',g.erros,'maior link',max(comp))
    g.goto('http://127.0.0.1:8123/temas');g.wait_for_timeout(700);print('cartões',g.evaluate("document.querySelectorAll('.cartao').length"),'avisos',g.evaluate("document.querySelectorAll('.cartao .aviso').length"))
    # o carimbo da biblioteca mostra a data em dd/mm/aaaa quando consegue entender o que foi escrito
    for escrita,curta in (('23 de dezembro de 2026','23/12/2026'),('1º de maio de 2027','01/05/2027'),('3/1/27','03/01/2027'),('2026-12-23','23/12/2026'),('Natal de 2026','Natal de 2026'),('','')):
        if g.evaluate('dataCurta',escrita)!=curta: falhas.append('data '+escrita)
    b.close()
    b,g=abre(p,reduced_motion='reduce')
    for k in ALL+['noite','receita','orgulho','romance']:
        tema(g,k,para='Ana',assinatura='G');g.evaluate("document.getElementById('ver').click()");g.wait_for_timeout(100);g.evaluate("document.getElementById('go').click()")
        espera(g,"document.getElementById('read').classList.contains('bg')",9000);fecha(g)
    print('reduzido ok',g.erros);b.close()
falhas+=g.erros
print('TUDO CERTO' if not falhas else 'FALHAS: '+str(falhas));sys.exit(bool(falhas))
