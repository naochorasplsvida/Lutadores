"""Bateria de testes do jogo Lutadores.
Uso: python3 bateria.py <pasta-ou-index.html>
Joga todas as telas, os 4 treinos e uma luta completa (4x), em pé e deitado, com dados normais e estragados.
Falha se aparecer qualquer erro de JavaScript ou se algo esperado não acontecer."""
import sys,os,time,json,subprocess
from playwright.sync_api import sync_playwright
alvo=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else '/home/claude/lutadores/index.html')
if os.path.isdir(alvo):alvo=os.path.join(alvo,'index.html')
URL='file://'+alvo
falhas=[];oks=0
def check(cond,msg):
    global oks
    if cond:oks+=1
    else:falhas.append(msg)

def nova(b,W,H,init=None):
    ctx=b.new_context(viewport={'width':W,'height':H},is_mobile=True,has_touch=True)
    if init:ctx.add_init_script(init)
    pg=ctx.new_page();pg.errs=[];pg.on('pageerror',lambda e:pg.errs.append(str(e)))
    pg.set_default_timeout(6000);pg.goto(URL);pg.wait_for_timeout(400);return ctx,pg
vis=lambda pg,sel:pg.locator(sel).first.is_visible()
tela=lambda pg:pg.evaluate("document.querySelector('.scr:not([hidden])')?.id")

def criar(pg,nome='Teste',sob='Bateria'):
    pg.tap('#play')
    if vis(pg,'#modal'):pg.tap('#mYes')
    pg.tap('[data-t=cabelo]');pg.tap('[data-k=hair][data-v="3"]');pg.tap('[data-t=roupa]');pg.tap('[data-t=corpo]')
    pg.tap('[data-t=fisico]');pg.tap('[data-cls=pesado]')
    check(pg.locator('#fKg').get_attribute('min')=='94','físico: faixa de peso do Pesado errada')
    pg.locator('#fKg').fill('110');check('110 kg' in pg.locator('#vKg').text_content(),'físico: peso não atualizou')
    pg.tap('[data-cls=medio]');kg=int(pg.locator('#fKg').input_value());check(71<=kg<=84,f'físico: peso fora da faixa ao trocar de categoria ({kg})')
    pg.tap('[data-t=estilo]');check(pg.locator('.sto').count()==8,'estilo: faltam personalidades');pg.tap('[data-style=tecnico]')
    check(pg.locator('[data-style=tecnico].on').count()==1,'estilo: escolha não marcou')
    for v in 'flrb':pg.tap(f'[data-pv={v}]')
    pg.tap('#ok');check(tela(pg)=='criar','criação: confirmar sem nome deveria ficar na tela')
    pg.fill('#fFirst',nome);pg.fill('#fLast',sob);pg.tap('#ok')
    if tela(pg)=='hub':
        check(vis(pg,'#tipOv'),'carreira nova: boas-vindas não apareceu');pg.tap('#tipOk')
        check(not vis(pg,'#tipOv'),'carreira nova: boas-vindas não fechou')
    check(tela(pg)=='hub','criação: deveria ir para a carreira')
    check(not vis(pg,'#pickOv'),'criação: janela de personalidade apareceu para personagem novo')
    check('Técnico' in pg.locator('#hubBody').text_content() and 'Médio' in pg.locator('#hubBody').text_content(),'carreira: físico/personalidade não aparecem')

def telas(pg,deitado):
    for nome,sel,back in [('calendário','#hub >> text=Calendário','#cal .back'),('redes','#hub >> text=Redes sociais','#social .back')]:
        pg.tap(sel);check(tela(pg)!='hub',f'{nome}: não abriu');pg.tap(back)
    pg.tap('#hub >> text=Calendário');pg.tap('#calNext');pg.tap('#calPrev');pg.tap('#cal .back')
    pg.tap('#hub >> text=Salvar');pg.tap('#saveNow');check(pg.locator('[data-load]').count()>=1,'saves: salvar não criou save');pg.tap('#saves .back') if vis(pg,'#saves .back') else pg.tap('.scr:not([hidden]) .back')
    pg.tap('#hub >> text=Loja');check(tela(pg)=='loja' and 'Em breve' in pg.locator('#loja').inner_text(),'loja: não abriu');pg.tap('#loja .back')
    pg.tap('#hub >> text=Treinador e auxiliares');check(tela(pg)=='equipe','equipe: não abriu')
    check(pg.locator('.eqadd').count()==4,'equipe: faltam funções')
    pg.tap('[data-hire=treinador]');check(pg.locator('[data-take]').count()==4,'equipe: lista de profissionais incompleta')
    check(pg.locator('[data-take][disabled]').count()==4,'equipe: sem dinheiro deveria bloquear a contratação')
    pg.tap('#eqBack');pg.evaluate("game.money=100000;persist()");pg.tap('[data-hire=fisio]');pg.locator('[data-take]').first.tap()
    check(pg.locator('[data-fire=fisio]').count()==1,'equipe: contratação não apareceu')
    check(pg.evaluate("Object.keys(game.staff).length")==1,'equipe: contratação não foi salva')
    pg.tap('#eqBack');check(tela(pg)=='hub','equipe: voltar não chegou na carreira')
    pg.tap('#hubGear')
    for sec in ['geral','audio','grafico','acess','dados','news']:
        if not vis(pg,f'[data-sec="{sec}"]'):pg.tap('#cfgBack')
        pg.tap(f'[data-sec="{sec}"]');pg.wait_for_timeout(80)
        for t in pg.locator('#cfgBody .tg, .scr:not([hidden]) .tg').all()[:12]:
            t.click();t.click()
        for c in pg.locator('[data-ck]').all():
            c.click()
        for c in pg.locator('[data-ck][data-cval="anim"],[data-ck][data-cval="dmg"],[data-ck][data-cval="off"],[data-ck][data-cval="auto"]').all():c.click()
    pg.tap('#cfgBack')
    if vis(pg,'#cfgBack'):pg.tap('#cfgBack')
    check(tela(pg)=='hub','configurações: voltar não chegou na carreira')

def treino(pg,idx,toques):
    pg.tap('#hub >> text=Treinar');pg.tap(f'[data-train="{idx}"]')
    check(vis(pg,'#qOv'),f'treino {idx}: menu não apareceu')
    check(not vis(pg,'#qTime'),f'treino {idx}: tempo aparecendo antes de começar')
    pg.tap('[data-qhelp="1"]');check(vis(pg,'.qh'),f'treino {idx}: Saiba mais não abriu');pg.tap('[data-qhelp="0"]')
    if vis(pg,'[data-qt="15"]'):pg.tap('[data-qt="15"]')
    pg.tap('[data-qd="0"]');pg.tap('#qteGo');pg.wait_for_timeout(300)
    r=pg.locator('#qte').bounding_box();lado=0;t0=time.time()
    while time.time()-t0<70 and not pg.locator('#qteDone').count():
        x=r['x']+r['width']*(.2 if lado else .8) if toques=='alterna' else r['x']+r['width']*.5
        pg.mouse.click(x,r['y']+r['height']*.62);lado^=1;pg.wait_for_timeout(110)
    check(pg.locator('#qteDone').count()>0,f'treino {idx}: não terminou')
    if pg.locator('#qteDone').count():
        txt=pg.locator('#qOv').inner_text();check('Nota' in txt,f'treino {idx}: tela de nota sem "Nota"');pg.tap('#qteDone')
    # entra e sai no meio
    pg.tap(f'[data-train="{idx}"]');pg.tap('#qteGo');pg.wait_for_timeout(500);pg.tap('#qteBack');pg.tap('#mYes');pg.wait_for_timeout(200)
    check(tela(pg)=='treino',f'treino {idx}: sair no meio não voltou para a lista')
    pg.tap('#treino .back')

def luta(pg):
    pg.tap('#hubGear');
    if not vis(pg,'[data-sec="geral"]'):pg.tap('#cfgBack')
    pg.tap('[data-sec="geral"]');pg.tap('[data-fs="4"]');pg.tap('#cfgBack')
    if vis(pg,'#cfgBack'):pg.tap('#cfgBack')
    pg.evaluate("cfg.crowd='anim';cfg.chat=true;store.set('cfg',cfg);applyCfg()")  # a passada pelas configurações deixa 'Sem torcida' marcado
    d0=pg.evaluate('game.day');pg.tap('#goFight');check(vis(pg,'#modal'),'luta: faltando dias deveria pedir confirmação')
    pg.tap('#mYes');check(tela(pg)=='vs','luta: prévia não abriu');check(pg.evaluate('game.day')==d0,'luta: abrir a prévia não deveria gastar dias')
    pg.tap('#vs nav .btn:not(.main)');check(tela(pg)=='hub' and pg.evaluate('game.day')==d0,'luta: voltar da prévia perdeu dias')
    pg.tap('#goFight');pg.tap('#mYes');pg.tap('#fight')
    pg.evaluate("window.__bub=0;new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(n=>{if(n.classList&&n.classList.contains('bub'))setTimeout(()=>{if(!n.isConnected)return;window.__bub++;const a=n.getBoundingClientRect();for(const o of document.querySelectorAll('#aFx .bub'))if(o!==n){const c=o.getBoundingClientRect();if(a.left<c.right&&a.right>c.left&&a.top<c.bottom&&a.bottom>c.top)window.__over=(window.__over||0)+1}},100)}))).observe(document.getElementById('aFx'),{childList:true})")
    t0=time.time();pops=0
    while time.time()-t0<150 and pg.locator('#result').is_hidden():
        pops=max(pops,pg.locator('#aFx .pop').count());pg.wait_for_timeout(400)
    check(not pg.locator('#result').is_hidden(),'luta: não terminou em 150 s')
    check(pops>0,'luta: nenhum número de dano apareceu')
    check(pg.evaluate("window.__bub")>0,'luta: nenhum balão da torcida apareceu')
    check(not pg.evaluate("window.__over||0"),'luta: balões da torcida se sobrepondo')
    check(pg.locator('#aFx > *').count()==0,'luta: sobrou coisa na arena depois do fim')
    how=pg.locator('#resHow').text_content() if not pg.locator('#result').is_hidden() else ''
    if how:
        check('R$' in pg.locator('#resPurse').text_content(),'resultado: cachê não apareceu')
        check('Equipe' in pg.locator('#resPurse').text_content(),'resultado: salário da equipe não foi descontado')
        check(vis(pg,'#resStats') and pg.locator('#resStats .sr').count()>=5,'resultado: resumo das estatísticas não apareceu')
        pg.tap('#resMore');check(tela(pg)=='stats','estatísticas: tela completa não abriu')
        check(pg.locator('#statsBody .sc').count()>=5,'estatísticas: faltam blocos na tela completa')
        check(pg.locator('#statsBody .rd').count()>=1,'estatísticas: desempenho por round vazio')
        pg.tap('#stats .back');check(tela(pg)=='result','estatísticas: voltar não chegou no resultado')
    pg.tap('#result .btn.main') if vis(pg,'#result .btn.main') else None
    return how

BAD={'cfg':{'som':'sim','vol':'999','orient':'diagonal','crowd':42},'char':{'first':123,'skin':99},'mg':{'saco':{'time':999}},'fspd':'abc',
     'game':{'char':{'first':'Velho','last':'Save','hair':77},'stats':{'for':'30','vel':-5,'tec':1e9},'day':'7','n':2,'w':-3,'l':'x','streak':1}}

with sync_playwright() as p:
    b=p.chromium.launch()
    for W,H in [(360,800),(800,360)]:
        deitado=W>H;nomeT='deitado' if deitado else 'em pé'
        ctx,pg=nova(b,W,H)
        check(vis(pg,'#play'),f'[{nomeT}] menu: botão Jogar não aparece')
        criar(pg);telas(pg,deitado)
        for idx,modo in [(0,'centro'),(1,'centro'),(2,'alterna'),(4,'alterna')]:treino(pg,idx,modo)
        how=luta(pg);check(bool(how),f'[{nomeT}] luta sem resultado')
        check(not pg.errs,f'[{nomeT}] erros de JavaScript: {pg.errs[:3]}')
        print(f'[{nomeT}] ok · luta: {how}');ctx.close()
    js=''.join(f"localStorage.setItem('lut.{k}',{json.dumps(json.dumps(v))});" for k,v in BAD.items())
    ctx,pg=nova(b,360,800,"if(!sessionStorage.done){sessionStorage.done=1;"+js+"}")
    pg.tap('#cont');check(tela(pg)=='hub','dados estragados: não abriu a carreira')
    check(pg.locator('#hubName').text_content()=='Velho Save','dados estragados: nome errado')
    check(vis(pg,'#pickOv'),'personagem antigo: janela de personalidade não apareceu')
    check(pg.locator('#pickOk').is_disabled(),'personagem antigo: confirmar deveria começar desligado')
    pg.tap('#pickList [data-style=defensivo]');check(not pg.locator('#pickOk').is_disabled(),'personagem antigo: confirmar não ligou')
    pg.tap('#pickDef');check(not vis(pg,'#pickOv'),'personagem antigo: seguir com a padrão não fechou')
    check('Equilibrado' in pg.locator('#hubBody').text_content(),'personagem antigo: padrão não ficou Equilibrado')
    check(pg.evaluate("JSON.parse(localStorage.getItem('lut.game')).char.style")=='equilibrado','personagem antigo: personalidade escolhida não foi salva')
    check(not pg.errs,f'dados estragados: erros de JavaScript: {pg.errs[:3]}')
    print('[dados estragados] ok');ctx.close();b.close()
# motor da luta no Node (o mesmo que o simulador usa)
d=os.path.dirname(alvo);motor=os.path.join(d,'js','motor-luta.js')
src=motor if os.path.exists(motor) else alvo
r=subprocess.run(['node','-e',f"""const fs=require('fs');const s=fs.readFileSync({json.dumps(src)},'utf8');const a=s.indexOf('/* ===== MOTOR DA LUTA (início)'),b=s.indexOf('/* ===== MOTOR DA LUTA (fim) ===== */');
const C=new Function(s.slice(a,b)+';return Combat;')();let ko=0,N=200;for(let i=0;i<N;i++){{const S=C.create({{for:15,vel:15,res:15,tec:15,def:15}},{{for:15,vel:15,res:15,tec:15,def:15}});while(S.phase!=='done')C.step(S,16);if(S.how==='ko')ko++;
  for(const f of [S.p,S.e]){{if(!f.stats)continue;const A=Object.values(f.stats.atk),o=f===S.p?S.e:S.p;
    if(A.reduce((t,g)=>t+g.d,0)!==f.dmg)throw new Error('estatística: soma do dano por golpe diferente do dano total');
    if(f.stats.rounds.reduce((t,x)=>t+(x?x.dmg:0),0)!==f.dmg)throw new Error('estatística: soma dos rounds diferente do dano total');
    if(A.reduce((t,g)=>t+g.l,0)!==o.stats.taken)throw new Error('estatística: acertos diferente de golpes recebidos pelo outro');
    if(A.reduce((t,g)=>t+g.b,0)!==o.stats.blocks)throw new Error('estatística: bloqueados diferente de bloqueios do outro');
    if(f.stats.kds!==f.knockdowns)throw new Error('estatística: quedas não batem')}}}}console.log(ko/N)"""],capture_output=True,text=True)
check(r.returncode==0,'motor: não rodou no Node (ou estatísticas não bateram): '+r.stderr[-300:])
if r.returncode==0:print('[motor no Node] ok · nocautes em 200 lutas:',round(float(r.stdout)*100),'%')
print(f'\n{oks} verificações ok, {len(falhas)} falhas')
for f in falhas:print(' ✗',f)
sys.exit(1 if falhas else 0)
