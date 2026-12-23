/* Telas: menu, criação, carreira, prévia da luta, resultado, calendário e saves */
/* ---------- telas ---------- */
const NEED=['hub','treino','qte','vs','arena','result','cal','social','saves'];
function go(s){
  if(NEED.includes(s)&&!game&&s!=='saves')s='menu';
  /* saiu da luta ou do treino por qualquer caminho: limpa tudo daquele modo */
  if(s!=='arena'&&F)leaveArena();
  if(s!=='qte'&&Q)leaveQte();
  if(s!=='arena')SND.ambStop();
  scr=s;
  document.querySelectorAll('.scr').forEach(el=>el.hidden=el.id!==s);
  ({menu:()=>{const src=game||saves[0]?.game||archives[0]?.game,has=!!src;$('menuFighter').innerHTML=fighter(src?src.char:DEF);$('cont').hidden=!has;$('play').classList.toggle('main',!has)},
    criar:()=>{$('fFirst').value=draft.first;$('fLast').value=draft.last;$('err').textContent='';drawCreator()},
    hub:drawHub,treino:drawTrain,qte:drawQte,vs:drawVs,arena:startArena,result:drawResult,cal:drawCal,saves:drawSaves,config:drawCfg}[s]||(()=>{}))();
}

function drawCreator(){
  $('prevSvg').innerHTML=fighterView(draft,pv);
  document.querySelectorAll('#pvw button').forEach(b=>{const on=b.dataset.pv===pv;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  $('prevName').textContent=full(draft);
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
  const sw=(k,a,l)=>`<div class="row"><p>${l}</p><div class="sw">${a.map((c,i)=>`<button class="dot${draft[k]===i?' on':''}" style="--c:${c}" data-k="${k}" data-v="${i}" aria-label="${l} ${i+1}" aria-pressed="${draft[k]===i}"></button>`).join('')}</div></div>`;
  const ch=(k,a,l)=>`<div class="row"><p>${l}</p><div class="chips">${a.map((t,i)=>`<button class="chip${draft[k]===i?' on':''}" data-k="${k}" data-v="${i}" aria-pressed="${draft[k]===i}">${t}</button>`).join('')}</div></div>`;
  $('opts').innerHTML={
    corpo:sw('skin',SK,'Tom de pele')+sw('eyes',EY,'Cor dos olhos'),
    cabelo:ch('hair',HS,'Estilo do cabelo')+sw('hairC',HC,'Cor do cabelo')+ch('beard',BD,'Barba'),
    roupa:sw('shorts',CL,'Cor do calção')+sw('gloves',CL,'Cor das luvas')
  }[tab];
}

const statRows=st=>Object.keys(ST).map(k=>`<div class="stat"><span>${ST[k]}</span><div class="bar"><i style="width:${Math.min(100,st[k]*2)}%"></i></div><b>${st[k]}</b></div>`).join('');
const left=()=>game.next.day-game.day;

function drawHub(){
  const t=dateOf(game.day);
  $('hubDay').textContent=`Dia ${game.day+1} · ${t.dd} ${MO[t.m].slice(0,3)}`;
  $('hubFig').innerHTML=fighter(game.char);
  $('hubName').textContent=full(game.char);
  $('hubRec').textContent=`Cartel: ${game.w} vitórias · ${game.l} derrotas`;
  $('hubStats').innerHTML=statRows(game.stats);
  $('hubPow').innerHTML=`Poder total: <b>${pow(game.stats)}</b>`;
  const n=game.next,o=n.opp,l=left();
  $('goTxt').textContent=l>0?'Ir direto para a luta':'Ir para a luta';
  $('goSub').textContent=`vs ${full(o)} · ${l>0?`em ${l} ${l===1?'dia':'dias'}`:'hoje'} · ${n.hour}`;
}

function drawTrain(){
  $('trDay').textContent=`Faltam ${left()} ${left()===1?'dia':'dias'}`;
  const block=left()<=0;
  $('trNote').textContent=block?'Hoje é dia de luta. Não dá para treinar agora.':'Cada treino gasta 1 dia e aumenta um atributo.';
  $('trList').innerHTML=TR.map((t,i)=>`<button class="tr" data-train="${i}"${block?' disabled':''}><div class="h"><b>${t.n}</b><em>${t.mini?'Minigame · ':''}+ ${ST[t.s]}</em></div><p>${t.d}</p><div class="stat"><span>${ST[t.s]}</span><div class="bar"><i style="width:${Math.min(100,game.stats[t.s]*2)}%"></i></div><b>${game.stats[t.s]}</b></div></button>`).join('');
}
function train(i){
  if(left()<=0)return toast('Hoje é dia de luta!');
  if(TR[i].mini){qMode=TR[i].mini;return go('qte')}
  const t=TR[i],g=1+(Math.random()<.35?1:0);
  game.stats[t.s]+=g;game.day++;persist();
  toast(left()<=0?`+${g} ${ST[t.s]} · Hoje é dia de luta!`:`+${g} ${ST[t.s]} · ${fmt(game.day)}`);
  drawTrain();
}



function drawVs(){
  const n=game.next,o=n.opp,[dn,dc]=difficulty();
  $('vsInfo').innerHTML=`
    <div><span class="lbl">Dia e hora</span><b>${fmt(n.day)} · ${n.hour}</b></div>
    <div><span class="lbl">Público</span><b>${n.crowd.toLocaleString('pt-BR')} pessoas</b></div>
    <div><span class="lbl">Hype</span><div class="hype" aria-label="Hype ${n.hype} de 5">${[0,1,2,3,4].map(i=>`<i style="${i<n.hype?'background:'+HYPE[n.hype-1]:''}"></i>`).join('')}</div></div>
    <div><span class="lbl">Dificuldade</span><b style="color:${dc}">${dn}</b></div>`;
  $('vsRing').innerHTML=`
    <div class="side"><div class="f">${fighter(game.char)}</div><b>${esc(full(game.char))}</b><span>Poder ${pow(game.stats)}</span></div>
    <div class="x">X</div>
    <div class="side"><div class="f mir">${fighter(o)}</div><b>${esc(full(o))}</b><span>Poder ${pow(o.stats)}</span></div>`;
}

function drawResult(){
  const r=game.last;if(!r)return go('hub');
  $('resTitle').textContent=r.win?'VITÓRIA':'DERROTA';
  $('resTitle').style.color=r.win?'var(--acc)':'var(--soft)';
  $('resFig').innerHTML=fighter(game.char);
  $('resHow').textContent=`${r.win?'Você venceu':'Você perdeu para'} ${r.opp} ${r.how}.`;
  $('resRec').textContent=`Cartel: ${game.w} vitórias · ${game.l} derrotas · Jogo salvo automaticamente`;
  $('resNext').textContent=`Próxima luta em ${left()} dias contra ${full(game.next.opp)}.`;
}

function drawCal(){
  if(!calM){const t=dateOf(game.day);calM={y:t.y,m:t.m}}
  const {y,m}=calM,s=monthStart(y,m),off=s%7,fd=game.next.day;
  $('calTitle').textContent=`${MO[m]} · ano ${y+1}`;
  $('calPrev').disabled=y===0&&m===0;
  let h=['S','T','Q','Q','S','S','D'].map(w=>`<div class="wd">${w}</div>`).join('')+'<div></div>'.repeat(off);
  for(let i=0;i<MD[m];i++){const d=s+i,c=['d'];if(d<game.day)c.push('past');if(d===game.day)c.push('today');if(d===fd)c.push('fight');
    h+=`<div class="${c.join(' ')}">${i+1}${d===fd?'<small>LUTA</small>':d===game.day?'<small>HOJE</small>':''}</div>`}
  $('calGrid').innerHTML=h;
  $('calLeg').innerHTML=`<div><i style="box-shadow:inset 0 0 0 3px var(--acc)"></i>Hoje: ${fmt(game.day)}</div><div><i style="background:#e63946"></i>Luta: ${fmt(fd)} às ${game.next.hour}</div><div><i style="background:var(--dk)"></i>${left()>0?`Faltam ${left()} ${left()===1?'dia':'dias'}`:'A luta é hoje'} · vs ${esc(full(game.next.opp))}</div>`;
}
function calMove(k){let {y,m}=calM;m+=k;if(m<0){m=11;y--}if(m>11){m=0;y++}if(y<0)return;calM={y,m};drawCal()}

function svCard(s,arch){
  const g=s.game,dt=new Date(s.t).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
  return `<div class="card sv"><div class="k"><b>${esc(full(g.char))}</b><span class="tag${s.kind==='manual'?' m':''}">${KIND[s.kind]||'Save'}</span></div>
    <span>Salvo em ${dt}</span><span>No jogo: dia ${g.day+1} · ${fmt(g.day)}</span><span>Oponente: ${esc(full(g.next.opp))} (${fmt(g.next.day)})</span>
    <nav><button ${arch?`data-delarch="${arch-1}"`:`data-delsave="${s.id}"`}>Apagar</button><button class="ld" ${arch?`data-loadarch="${arch-1}"`:`data-load="${s.id}"`}>Carregar</button></nav></div>`;
}
function drawSaves(){
  const fromMenu=savesFrom==='menu';
  $('saveNow').hidden=fromMenu;$('saveNow').disabled=!game;
  const cur=fromMenu?saves.slice(0,1):saves;
  $('saveList').innerHTML=(fromMenu?'<h3 class="sec" style="margin-top:0">Carreira atual · último save</h3>':'')
    +(cur.length?cur.map(s=>svCard(s)).join(''):'<p class="empty">Nenhum save da carreira atual.</p>')
    +(archives.length?`<h3 class="sec">Carreiras anteriores</h3>${archives.map((a,i)=>svCard(a,i+1)).join('')}`:'');
}

