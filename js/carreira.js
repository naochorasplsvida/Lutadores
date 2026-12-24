/* Carreira: calendário, progresso, saves, efeitos e timers por modo */
/* ---------- calendário do jogo ---------- */
function dateOf(d){let y=Math.floor(d/365),r=d%365,m=0;while(r>=MD[m]){r-=MD[m];m++}return{y,m,dd:r+1,wd:WD[d%7]}}
const fmt=d=>{const t=dateOf(d);return `${t.wd}, ${t.dd} de ${MO[t.m]}`};
const monthStart=(y,m)=>y*365+MD.slice(0,m).reduce((a,b)=>a+b,0);

/* ---------- carreira ---------- */
const full=c=>[c.first,c.last].map(x=>(x||'').trim()).filter(Boolean).join(' ');
const pow=st=>Object.values(st).reduce((a,b)=>a+b,0);
/* corpo aleatório dentro da categoria (rivais lutam na mesma categoria que você) */
function randBody(cls){const R=Combat.CLASSES[cls]||Combat.CLASSES.medio,r=a=>a[0]+rnd(a[1]-a[0]+1);return{cls:Combat.CLASSES[cls]?cls:'medio',kg:r(R.kg),cm:r(R.cm)}}
const randStyle=()=>STYLE_INFO[rnd(STYLE_INFO.length)][0];
/* cachê: cresce com o hype e o público; derrota paga 55%; vitória por nocaute ganha 20% a mais */
function purse(nx,win,ko){const base=200*nx.hype+nx.crowd*3;return Math.round(base*(win?(ko?1.2:1):.55)/10)*10}
/* ---------- equipe (treinador e auxiliares) ---------- */
function genStaff(role,q){
  const R=STAFF.find(x=>x.k===role),exp=1+q*3+rnd(6);
  return{id:role+Date.now().toString(36)+rnd(1e4),name:STAFF_FN[rnd(STAFF_FN.length)]+' '+STAFF_SN[rnd(STAFF_SN.length)],q,exp,cost:Math.round(STAFF_COST[q]*(.85+exp/40)*R.mult/10)*10};
}
/* 4 profissionais por função, renovados a cada semana (cada nova luta marcada), com qualidades diferentes entre si */
function staffPool(){
  if(!isObj(game.pool)||game.pool.n!==game.n||!isObj(game.pool.roles)){
    const roles={};STAFF.forEach(({k})=>{const skip=1+rnd(5);roles[k]=[1,2,3,4,5].filter(q=>q!==skip).map(q=>genStaff(k,q))});
    game.pool={n:game.n,roles};persist();
  }
  return game.pool.roles;
}
const teamCost=()=>Object.values(game.staff||{}).reduce((t,s)=>t+s.cost,0);
/* efeitos para o motor da luta (frações) */
/* calibrado no simulador: a equipe completa de 5 estrelas ganha ~65% das lutas contra um rival igual (o fôlego pesa muito, por isso é o menor) */
function teamFx(){const q=k=>game.staff&&game.staff[k]?game.staff[k].q:0;return{heal:.004*q('fisio'),regen:.003*q('preparador'),hp:.005*q('nutri')}}
/* salários da semana: paga quem der, na ordem da lista; quem não puder receber sai da equipe */
function payStaff(){
  let paid=0;const left=[];
  for(const {k} of STAFF){const s=game.staff&&game.staff[k];if(!s)continue;
    if(game.money>=s.cost){game.money-=s.cost;paid+=s.cost}else{left.push(s.name);delete game.staff[k]}}
  return{paid,left};
}
function cleanStaff(raw){
  const out={};if(!isObj(raw))return out;
  for(const {k} of STAFF){const s=raw[k];if(!isObj(s))continue;const q=Math.round(+s.q);
    if(q>=1&&q<=5&&Number.isFinite(+s.cost)&&+s.cost>=0)out[k]={id:String(s.id||k),name:typeof s.name==='string'?s.name.slice(0,30):'Profissional',q,exp:Math.max(1,Math.round(+s.exp)||1),cost:Math.round(+s.cost)}}
  return out;
}
function genOpp(n){
  const total=20+n*14+rnd(9),w=Object.keys(ST).map(()=>1+Math.random()),sw=w.reduce((a,b)=>a+b,0),stats={};
  Object.keys(ST).forEach((k,i)=>stats[k]=Math.max(1,Math.round(total*w[i]/sw)));
  return{first:FN[rnd(FN.length)],last:SN[rnd(SN.length)],skin:rnd(SK.length),hair:rnd(HS.length),hairC:rnd(HC.length),beard:rnd(BD.length),eyes:rnd(EY.length),shorts:rnd(CL.length),gloves:rnd(CL.length),...randBody(game&&game.char?game.char.cls:'medio'),style:randStyle(),stats};
}
function schedule(){
  game.n++;
  const hype=Math.min(5,Math.max(1,1+Math.floor((game.n-1)/2)+(game.streak>=2?1:0)));
  game.next={day:game.day+7,hour:['19:00','20:00','21:00','22:00'][rnd(4)],hype,crowd:Math.round((70+rnd(50))*2.5**(hype-1)),opp:genOpp(game.n)};
}
function difficulty(){const r=pow(game.next.opp.stats)/pow(game.stats);return DIF[r<.85?0:r<1.05?1:r<1.25?2:3]}
function persist(){store.set('game',game)}
/* conserta saves antigos ou corrompidos: campo faltando vira o valor padrão em vez de travar o jogo */
function fixGame(g){
  if(!g||typeof g!=='object'||!g.char||typeof g.char!=='object')return null;
  const num=(v,d)=>Number.isFinite(v)?v:d;
  g.char=cleanChar(g.char);
  const st=isObj(g.stats)?g.stats:{};
  g.stats=Object.fromEntries(Object.keys(ST).map(k=>[k,cleanStat(st[k])]));
  ['day','n','w','l','streak','money'].forEach(k=>g[k]=Math.max(0,Math.round(num(+g[k],0))));
  if(g.last===undefined)g.last=null;
  g.staff=cleanStaff(g.staff);if(!isObj(g.pool))delete g.pool;g.carry=Number.isFinite(+g.carry)?Math.min(1,Math.max(0,+g.carry)):0;g.tip=g.tip?1:0;
  const nx=g.next;
  if(!nx||!nx.opp||!nx.opp.stats||!Number.isFinite(nx.day)){const keep=game;game=g;g.n=Math.max(0,g.n-1);schedule();game=keep}
  else{const had=isObj(nx.opp)&&nx.opp.cls;nx.opp=cleanChar(nx.opp);nx.opp.stats=isObj(nx.opp.stats)?nx.opp.stats:{};Object.keys(ST).forEach(k=>nx.opp.stats[k]=cleanStat(nx.opp.stats[k]));
    /* rival de save antigo: ganha corpo da sua categoria e uma personalidade */
    if(!had||nx.opp.cls!==g.char.cls)Object.assign(nx.opp,randBody(g.char.cls));if(!nx.opp.style)nx.opp.style=randStyle()}
  /* público e hype estragados atrapalhariam o cachê */
  if(!Number.isFinite(+g.next.crowd))g.next.crowd=100;if(!Number.isFinite(+g.next.hype))g.next.hype=1;
  return g;
}

function newGame(){
  /* nova carreira: guarda só o último save em "Carreira anterior" e limpa a lista */
  if(game||saves.length){
    archiveCurrent();saves=[];store.set('saves',saves);
  }
  game={char:{...draft,style:draft.style||'equilibrado'},stats:{for:5,vel:5,res:5,tec:5,def:5},day:0,n:0,w:0,l:0,streak:0,money:0,last:null};
  schedule();persist();
}

/* ---------- saves ---------- */
/* guarda o último save da carreira atual na lista de carreiras anteriores */
function archiveCurrent(){
  const last=saves[0]||(game&&{id:'u'+Date.now(),t:Date.now(),kind:'ultimo',game:JSON.parse(JSON.stringify(game))});
  if(!last)return;
  archives.unshift(last);archives=archives.slice(0,10);store.set('archs',archives);
}
function addSave(kind){
  saves.unshift({id:Date.now()+''+rnd(1000),t:Date.now(),kind,game:JSON.parse(JSON.stringify(game))});
  while(saves.length>30){let i=-1;for(let j=saves.length-1;j>=0;j--)if(saves[j].kind!=='manual'){i=j;break}saves.splice(i>-1?i:saves.length-1,1)}
  store.set('saves',saves);
}
const KIND={ultimo:'Último estado',manual:'Manual','auto-ini':'Automático · início da luta','auto-fim':'Automático · fim da luta'};

/* ---------- efeitos ---------- */
function tap(){
  if(cfg.som&&cfg.ui&&vol()){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),v=actx.createGain(),t=actx.currentTime;o.type='square';o.frequency.setValueAtTime(520,t);o.frequency.exponentialRampToValueAtTime(260,t+.08);v.gain.setValueAtTime(.06*vol(),t);v.gain.exponentialRampToValueAtTime(.001,t+.1);o.connect(v).connect(actx.destination);o.start();o.stop(t+.11)}catch(e){}}
  if(cfg.vib){try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}
}
/* ---------- timers por modo ----------
   Timers da luta ('fight') e dos treinos ('qte') ficam registrados para serem cancelados todos juntos ao sair da tela. */
const Timers={list:{},
  set(scope,fn,ms){const id=setTimeout(()=>{this.list[scope]?.delete(id);fn()},ms);(this.list[scope]||(this.list[scope]=new Set())).add(id);return id},
  clear(scope){for(const id of this.list[scope]||[])clearTimeout(id);this.list[scope]=new Set()}};
let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)}
function ask(text,no,yes,onYes,onNo){$('mText').textContent=text;$('mNo').textContent=no;$('mYes').textContent=yes;mCb={yes:onYes,no:onNo};$('modal').hidden=false}

