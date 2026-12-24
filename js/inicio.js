/* Início: eventos de toque/clique e abertura do jogo */
/* ---------- eventos ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  tap();
  const d=b.dataset;
  if(d.sec){cfgSec=d.sec;$('cfgBody').scrollTop=0;return drawCfg()}
  if(d.fs){store.set('fspd',+d.fs);return drawCfg()}
  if(d.go){if(d.go==='cal')calM=null;if(d.go==='config'){cfgSec=null;cfgFrom='menu'}if(d.go==='saves')savesFrom='hub';return go(d.go)}
  if(d.t){tab=d.t;return drawCreator()}
  if(d.pv){pv=d.pv;return drawCreator()}
  if(d.k){draft[d.k]=+d.v;return drawCreator()}
  if(d.cls){setCls(d.cls);return drawCreator()}
  if(d.hire){eqRole=d.hire;return drawEquipe()}
  if(d.take)return hireStaff(d.take);
  if(d.fire){const s=game.staff&&game.staff[d.fire];if(s)return ask(`Dispensar ${s.name}? Sai da equipe agora e deixa de receber salário.`,'Cancelar','Dispensar',()=>{delete game.staff[d.fire];persist();drawEquipe();toast('Profissional dispensado')});return}
  if(d.style){if(!$('pickOv').hidden)return choosePick(d.style);draft.style=d.style;return drawCreator()}
  if(d.s){cfg[d.s]=!cfg[d.s];store.set('cfg',cfg);applyCfg();return drawCfg()}
  if(d.ck){cfg[d.ck]=d.cval;store.set('cfg',cfg);applyCfg();if(d.ck==='orient')lockOrient(true);return drawCfg()}
  if(d.train)return train(+d.train);
  if(d.qhelp){qHelp=d.qhelp==='1';return drawQMenu()}
  if(d.qe){pref().env=d.qe;store.set('mg',mgPref);return drawQMenu()}
  if(d.qt||d.qd){const p=pref();if(d.qt)p.time=+d.qt;else p.dif=+d.qd;store.set('mg',mgPref);return drawQMenu()}
  if(d.load){const s=saves.find(x=>x.id===d.load);if(!s)return;
    return ask(`Carregar o save de ${full(s.game.char)} (dia ${s.game.day+1})? O progresso atual que não foi salvo será perdido.`,'Cancelar','Carregar',()=>{game=fixGame(JSON.parse(JSON.stringify(s.game)));if(!game)return toast('Esse save está corrompido');persist();toast('Save carregado');go('hub')})}
  if(d.loadarch){const i=+d.loadarch,a=archives[i];if(!a)return;
    return ask(`Voltar para a carreira de ${full(a.game.char)} (dia ${a.game.day+1})?${game||saves.length?' A carreira atual vai para Carreiras anteriores e só o último save dela fica guardado.':''}`,'Cancelar','Carregar',()=>{
      archives.splice(i,1);archiveCurrent();saves=[a];store.set('saves',saves);store.set('archs',archives);
      game=fixGame(JSON.parse(JSON.stringify(a.game)));persist();toast('Carreira carregada');go('hub')})}
  if(d.delarch)return ask('Apagar o save desta carreira anterior? Isso não pode ser desfeito.','Cancelar','Apagar',()=>{archives.splice(+d.delarch,1);store.set('archs',archives);drawSaves()});
  if(d.delsave)return ask('Apagar este save? Isso não pode ser desfeito.','Cancelar','Apagar',()=>{saves=saves.filter(x=>x.id!==d.delsave);store.set('saves',saves);drawSaves()});
  switch(b.id){
    case 'updBtn':return updateGame();
    case 'menuSaves':savesFrom='menu';return go('saves');
    case 'savesBack':return go(savesFrom==='menu'||!game?'menu':'hub');
    case 'cont':{
      if(game)return go('hub');
      const src=saves[0]||archives[0];if(!src)return;if(!saves.length){archives.shift();saves=[src];store.set('saves',saves);store.set('archs',archives)}
      game=JSON.parse(JSON.stringify(src.game));persist();return go('hub')}
    case 'play':
      if(game||saves.length)return ask(`Você já tem uma carreira salva${game?' com '+full(game.char):''}. Quer mesmo criar outro lutador? Os saves atuais serão apagados e só o último save fica guardado em "Carreiras anteriores", separado dos novos.`,'Cancelar','Criar novo',()=>{draft={...DEF};go('criar')});
      return go('criar');
    case 'rand':Object.assign(draft,{skin:rnd(SK.length),hair:rnd(HS.length),hairC:rnd(HC.length),beard:rnd(BD.length),eyes:rnd(EY.length),shorts:rnd(CL.length),gloves:rnd(CL.length)});return drawCreator();
    case 'ok':
      if(!draft.first.trim()||!draft.last.trim()){if(tab!=='corpo'){tab='corpo';drawCreator()} /* a aba Corpo mostra os campos de nome */
        if(!draft.first.trim()){$('err').textContent='Dê um nome ao seu lutador.';return $('fFirst').focus()}
        $('err').textContent='Falta o sobrenome.';return $('fLast').focus()}
      draft.first=draft.first.trim();draft.last=draft.last.trim();store.set('char',draft);
      newGame();return go('hub');
    case 'eqBack':if(eqRole){eqRole=null;return drawEquipe()}return go('hub');
    case 'tipOk':game.tip=1;persist();$('tipOv').hidden=true;return;
    case 'pickOk':if(pickSel)closePick(pickSel);return;
    case 'pickDef':return closePick('equilibrado');
    /* pular para a luta: pergunta se ainda há dias de treino; os dias só passam ao tocar em Lutar (Voltar não perde nada) */
    case 'goFight':{const l=left();if(l>0)return ask(`Ainda ${l===1?'falta 1 dia':`faltam ${l} dias`} de treino. Ir para a luta mesmo assim? Os dias só passam se você tocar em Lutar.`,'Cancelar','Ir para a luta',()=>go('vs'));return go('vs')}
    case 'fight':if(left()>0){game.day=game.next.day;persist()}return go('arena');
    case 'aSpd':F&&(F.speed=F.speed>=4?1:F.speed*2,store.set('fspd',F.speed),$('aSpd').textContent='Vel. '+F.speed+'x');return;
    case 'qteGo':return qteBegin();
    case 'qteQuick':{const st=MG[qMode].s,g=1+(Math.random()<.35?1:0);game.stats[st]+=g;game.day++;persist();qteLeave();
      return toast(left()<=0?`+${g} ${ST[st]} · Hoje é dia de luta!`:`+${g} ${ST[st]} · ${fmt(game.day)}`)}
    case 'qteDone':return qteLeave();
    case 'qteBack':
      if(Q&&Q.state==='run'){Q.state='pause';Q.pa=performance.now();return ask('Treino pausado. Sair? Ele não vai contar e o dia não passa.','Continuar treino','Sair',qteLeave,qResume)}
      return qteLeave();
    case 'calPrev':return calMove(-1);
    case 'calNext':return calMove(1);
    case 'saveNow':addSave('manual');toast('Jogo salvo');return drawSaves();
    case 'hubGear':cfgSec=null;cfgFrom='hub';return go('config');
    case 'cfgBack':if(cfgSec&&!wide()){cfgSec=null;return drawCfg()}return go(cfgFrom==='hub'&&game?'hub':'menu');
    case 'delAll':return ask('Apagar todos os dados do jogo? Carreira, saves e carreiras anteriores serão removidos. Isso não pode ser desfeito.','Cancelar','Apagar tudo',()=>{game=null;saves=[];archives=[];['game','saves','archs','arch','char'].forEach(k=>store.del(k));draft={...DEF};toast('Dados apagados')});
    case 'del':return ask('Apagar a carreira atual? Os saves continuam guardados.','Cancelar','Apagar',()=>{game=null;store.del('game');toast('Carreira apagada')});
    case 'mNo':$('modal').hidden=true;return mCb.no?.();
    case 'mYes':$('modal').hidden=true;return mCb.yes?.();
  }
});
$('modal').addEventListener('click',e=>{if(e.target.id==='modal'){$('modal').hidden=true;mCb.no?.()}});
/* monitor grande: zoom da interface proporcional à tela (os menus foram desenhados para ~1180x660).
   Só liga a partir de 1200x700; no celular e em telas comuns fica 1. --vh/--vw descontam o zoom (ver estilo.css). */
function uiZoom(){
  const W=innerWidth,H=innerHeight,z=W>=1200&&H>=700?Math.min(1.6,Math.max(1,Math.min(W/1180,H/660))):1,r=document.documentElement.style;
  if(z>1){r.setProperty('--uiz',z.toFixed(3));r.setProperty('--vh',(H/100/z).toFixed(3)+'px');r.setProperty('--vw',(W/100/z).toFixed(3)+'px')}
  else['--uiz','--vh','--vw'].forEach(k=>r.removeProperty(k));
  /* placares da luta e dos treinos: zoom próprio, só em tela larga (mesma condição do @media "tela larga" no estilo.css) */
  GZ=W>H&&W>=1000&&H>=600?Math.min(2.2,Math.max(1,Math.min(W/960,H/540))):1;r.setProperty('--gz',GZ.toFixed(3));
}
addEventListener('resize',uiZoom);uiZoom();
/* altura e peso: atualiza só o número enquanto arrasta (redesenhar tudo atrapalharia o arraste) */
$('opts').addEventListener('input',e=>{const t=e.target;if(t.id==='fCm'){draft.cm=+t.value;$('vCm').textContent=(draft.cm/100).toFixed(2).replace('.',',')+' m'}else if(t.id==='fKg'){draft.kg=+t.value;$('vKg').textContent=draft.kg+' kg'}});
['fFirst','fLast'].forEach(id=>$(id).addEventListener('input',e=>{draft[id==='fFirst'?'first':'last']=e.target.value;$('prevName').textContent=full(draft);$('err').textContent=''}));

/* saiu do app (notificação, trocou de aba) no meio do treino: pausa em vez de deixar o tempo correr */
document.addEventListener('visibilitychange',()=>{if(document.hidden&&scr==='qte'&&Q&&Q.state==='run')$('qteBack').click()});
document.addEventListener('input',e=>{if(e.target.id==='vol'){cfg.vol=+e.target.value;store.set('cfg',cfg);$('volTxt').textContent=cfg.vol+'%'}});

/* ---------- aviso de versão nova ----------
   O navegador pode usar por alguns minutos a cópia guardada do jogo. No menu, o jogo lê a versão que está no site
   (sem usar a cópia) e, se for mais nova, mostra o botão Atualizar. Fora de um site (arquivo aberto do computador,
   jogo dentro de outra página) ou sem internet, não faz nada. */
const verNum=t=>{const m=/Versão (\d+)\.(\d+)/.exec(t||'');return m?m[1]*1000+ +m[2]:0};
/* a menor entre a página e os scripts: pega também o caso de só uma parte ter sido atualizada */
const myVer=()=>Math.min(verNum(document.querySelector('#menu .ver').textContent),verNum(NEWS[0].v));
let verAt=-1e9;
async function checkVer(){
  if(!location.protocol.startsWith('http')||self!==top||performance.now()-verAt<60000)return;
  verAt=performance.now();
  try{
    const r=await fetch(location.pathname+'?v='+Date.now(),{cache:'no-store'});if(!r.ok)return;
    const m=/class="ver">(Versão [\d.]+)</.exec(await r.text());
    const b=$('updBtn'),nova=!!m&&verNum(m[1])>myVer();
    b.hidden=!nova;if(nova)b.innerHTML=`<span>${m[1]} disponível</span><b>Atualizar</b>`;
  }catch(e){}
}
/* baixa de novo a página e os arquivos do jogo, trocando a cópia guardada, e recarrega; os saves não são tocados */
async function updateGame(){
  const b=$('updBtn');b.disabled=true;b.querySelector('b').textContent='Baixando...';
  const own=[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e=>e.src||e.href).filter(u=>new URL(u).origin===location.origin);
  try{
    const rs=await Promise.all([location.pathname,...own].map(u=>fetch(u,{cache:'reload'})));
    if(!rs.every(r=>r.ok))throw 0;
    await Promise.all(rs.map(r=>r.arrayBuffer()));location.reload();
  }catch(e){b.disabled=false;b.querySelector('b').textContent='Atualizar';toast('Não deu para baixar. Confira a internet e tente de novo.')}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&scr==='menu')checkVer()});

function start(d){
  d=d||{};
  cfg=cleanCfg(store.get('cfg',{}));store.set('cfg',cfg);applyCfg();
  game=fixGame(d.game!==undefined?d.game:store.get('game',null));
  const arr=v=>Array.isArray(v)?v:[],okS=x=>x&&typeof x==='object'&&fixGame(x.game);
  saves=arr(store.get('saves',[])).filter(okS);mgPref=cleanPrefs(store.get('mg',{}));store.set('mg',mgPref);
  archives=arr(store.get('archs',null)??(store.get('arch',null)?[store.get('arch',null)]:[])).filter(okS);
  draft=cleanChar(d.draft||store.get('char',{}));if(!draft.style)draft.style='equilibrado';
  tab=d.tab||'corpo';calM=d.calM||null;
  go(d.scr==='qte'?'treino':d.scr==='arena'?'vs':d.scr&&$(d.scr)?d.scr:'menu');
}
window.claude?.hot?.snapshot(()=>({scr,tab,draft,game,calM}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
