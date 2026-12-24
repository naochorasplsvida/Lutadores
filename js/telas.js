/* Telas: menu, criação, carreira, prévia da luta, resultado, calendário e saves */
/* ---------- telas ---------- */
const NEED=['hub','treino','qte','vs','arena','result','stats','cal','social','saves','loja','equipe'];
function go(s){
  if(NEED.includes(s)&&!game&&s!=='saves')s='menu';
  /* saiu da luta ou do treino por qualquer caminho: limpa tudo daquele modo */
  if(s!=='arena'&&F)leaveArena();
  if(s!=='qte'&&Q)leaveQte();
  if(s!=='arena')SND.ambStop();
  scr=s;
  document.querySelectorAll('.scr').forEach(el=>el.hidden=el.id!==s);
  ({menu:()=>{const src=game||saves[0]?.game||archives[0]?.game,has=!!src;$('menuFighter').innerHTML=fighter(src?src.char:DEF);$('cont').hidden=!has;$('play').classList.toggle('main',!has);checkVer()},
    criar:()=>{$('fFirst').value=draft.first;$('fLast').value=draft.last;$('err').textContent='';drawCreator()},
    hub:drawHub,treino:drawTrain,qte:drawQte,vs:drawVs,arena:startArena,result:drawResult,stats:drawStats,equipe:()=>{eqRole=null;drawEquipe()},cal:drawCal,saves:drawSaves,config:drawCfg}[s]||(()=>{}))();
}

function drawCreator(){
  $('prevSvg').innerHTML=fighterView(draft,pv);
  document.querySelectorAll('#pvw button').forEach(b=>{const on=b.dataset.pv===pv;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  $('prevName').textContent=full(draft);
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
  /* Físico e Estilo têm listas longas: a prévia encolhe (e deitado os campos de nome somem) para sobrar espaço */
  $('criar').classList.toggle('long',tab==='fisico'||tab==='estilo');
  const sw=(k,a,l)=>`<div class="row"><p>${l}</p><div class="sw">${a.map((c,i)=>`<button class="dot${draft[k]===i?' on':''}" style="--c:${c}" data-k="${k}" data-v="${i}" aria-label="${l} ${i+1}" aria-pressed="${draft[k]===i}"></button>`).join('')}</div></div>`;
  const ch=(k,a,l)=>`<div class="row"><p>${l}</p><div class="chips">${a.map((t,i)=>`<button class="chip${draft[k]===i?' on':''}" data-k="${k}" data-v="${i}" aria-pressed="${draft[k]===i}">${t}</button>`).join('')}</div></div>`;
  $('opts').innerHTML={
    corpo:sw('skin',SK,'Tom de pele')+sw('eyes',EY,'Cor dos olhos'),
    cabelo:ch('hair',HS,'Estilo do cabelo')+sw('hairC',HC,'Cor do cabelo')+ch('beard',BD,'Barba'),
    roupa:sw('shorts',CL,'Cor do calção')+sw('gloves',CL,'Cor das luvas'),
    fisico:fisicoOpts(),
    estilo:`<div class="row"><p>Personalidade na luta</p><p class="hint">Muda como o seu lutador age nas lutas. Depois de criar, não dá para trocar.</p>${styleList(draft.style)}</div>`
  }[tab];
}
/* aba Físico: categoria e, dentro da faixa dela, altura e peso */
function fisicoOpts(){
  const R=Combat.CLASSES[draft.cls],info=CLS_INFO.find(x=>x[0]===draft.cls);
  return `<div class="row"><p>Categoria de peso</p><div class="chips">${CLS_INFO.map(([k,n])=>`<button class="chip${draft.cls===k?' on':''}" data-cls="${k}" aria-pressed="${draft.cls===k}">${n}</button>`).join('')}</div>
    <p class="hint">${info[2]} Faixa: ${R.kg[0]} a ${R.kg[1]} kg.</p></div>
    <div class="row"><p>Altura: <b id="vCm">${(draft.cm/100).toFixed(2).replace('.',',')} m</b></p><input type="range" class="rng" id="fCm" min="${R.cm[0]}" max="${R.cm[1]}" step="1" value="${draft.cm}" aria-label="Altura em centímetros"></div>
    <div class="row"><p>Peso: <b id="vKg">${draft.kg} kg</b></p><input type="range" class="rng" id="fKg" min="${R.kg[0]}" max="${R.kg[1]}" step="1" value="${draft.kg}" aria-label="Peso em quilos"></div>
    <p class="hint">Mais pesado: bate mais forte e aguenta mais, mas cansa mais e fica mais lento. Mais alto: golpes um pouco mais fortes, mas vira um alvo maior. Os rivais são sempre da sua categoria.</p>`;
}
const styleList=sel=>`<div class="stl">${STYLE_INFO.map(([k,n,d])=>`<button class="sto${sel===k?' on':''}" data-style="${k}" aria-pressed="${sel===k}"><b>${n}</b><span>${d}</span></button>`).join('')}</div>`;
/* troca de categoria: mantém a posição relativa do peso e da altura dentro da faixa nova */
function setCls(k){
  const A=Combat.CLASSES[draft.cls],B=Combat.CLASSES[k];if(!B)return;
  const map=(v,a,b)=>Math.round(b[0]+(Math.min(a[1],Math.max(a[0],v))-a[0])/(a[1]-a[0])*(b[1]-b[0]));
  draft.kg=map(draft.kg,A.kg,B.kg);draft.cm=map(draft.cm,A.cm,B.cm);draft.cls=k;
}
/* ---------- treinador e auxiliares ---------- */
let eqRole=null;
function drawEquipe(){
  const head=`<div class="card eqsum"><div><span class="lbl">Dinheiro</span><b>${brl(game.money)}</b></div><div><span class="lbl">Salários por semana</span><b>${brl(teamCost())}</b></div>
    <p class="note">Os salários são pagos a cada luta (uma por semana). Se faltar dinheiro, o profissional sai da equipe.</p></div>`;
  $('eqTitle').textContent=eqRole?STAFF.find(x=>x.k===eqRole).n:'Treinador e auxiliares';
  if(!eqRole){
    $('eqBody').innerHTML=head+STAFF.map(R=>{const s=game.staff&&game.staff[R.k];
      return `<div class="card eqrow"><div class="eqh"><h3>${R.n}</h3><p>${R.d}</p></div>${s?staffCard(R,s,'fire'):`<button class="eqadd" data-hire="${R.k}" aria-label="Contratar ${R.n}"><span>+</span></button>`}</div>`}).join('');
  }else{
    const R=STAFF.find(x=>x.k===eqRole),list=staffPool()[eqRole]||[];
    $('eqBody').innerHTML=head+`<p class="note eqn">${R.d} Profissionais disponíveis nesta semana:</p>`+(list.length?list.map(s=>`<div class="card eqrow">${staffCard(R,s,'take')}</div>`).join(''):'<div class="card"><p class="note">Ninguém disponível. Novos profissionais aparecem na próxima semana.</p></div>');
  }
  $('eqBody').scrollTop=0;
}
function staffCard(R,s,act){
  const can=act!=='take'||game.money>=s.cost;
  return `<div class="stf"><div class="stfh"><b>${esc(s.name)}</b><span class="stars" aria-label="Qualidade ${s.q} de 5">${stars(s.q)}</span></div>
    <div class="stfg"><div><span>Experiência</span><b>${s.exp} ${s.exp===1?'ano':'anos'}</b></div><div><span>Por semana</span><b>${brl(s.cost)}</b></div><div><span>Por mês</span><b>${brl(s.cost*4)}</b></div></div>
    <p class="stfx">${R.fx(s.q)}</p>
    ${act==='fire'?`<button class="btn sm" data-fire="${R.k}">Dispensar</button>`:`<button class="btn sm${can?' main':''}" data-take="${s.id}" ${can?'':'disabled'}>${can?'Contratar':'Falta dinheiro'}</button>`}</div>`;
}
function hireStaff(id){
  const list=staffPool()[eqRole]||[],s=list.find(x=>x.id===id);if(!s||game.money<s.cost)return;
  game.staff=game.staff||{};game.staff[eqRole]=s;game.pool.roles[eqRole]=list.filter(x=>x!==s);persist();
  toast(`Contratação feita: ${s.name}`);eqRole=null;drawEquipe();
}
/* janela para personagens criados antes das personalidades */
let pickSel=null;
function openPick(){pickSel=null;$('pickList').innerHTML=styleList(null);$('pickOk').disabled=true;$('pickOv').hidden=false}
function choosePick(k){pickSel=k;$('pickList').innerHTML=styleList(k);$('pickOk').disabled=false}
function closePick(style){game.char.style=style;persist();$('pickOv').hidden=true;drawHub();toast(`Personalidade: ${styleName(style)}`)}

/* escala das barras: 50, 100, 200, 400... dobra quando o maior atributo passa de 90% da escala (antes era fixa em 50 e tudo enchia) */
const statScale=st=>{const m=Math.max(...Object.values(st));let S=50;while(m>S*.9)S*=2;return S};
const statBar=(v,S)=>`<div class="bar"><i style="width:${Math.min(100,v/S*100).toFixed(1)}%"></i></div>`;
const statRows=(st,S=statScale(st))=>Object.keys(ST).map(k=>`<div class="stat"><span>${ST[k]}</span>${statBar(st[k],S)}<b>${st[k]}</b></div>`).join('');
const left=()=>game.next.day-game.day;

function drawHub(){
  const t=dateOf(game.day);
  $('hubDay').textContent=`Dia ${game.day+1} · ${t.dd} ${MO[t.m].slice(0,3)}`;
  $('hubFig').innerHTML=fighter(game.char);
  $('hubName').textContent=full(game.char);
  $('hubRec').textContent=`Cartel: ${game.w} vitórias · ${game.l} derrotas`;
  $('hubBody').textContent=`${bodyTxt(game.char)} · ${game.char.style?styleName(game.char.style):'Sem personalidade'}`;
  const S=statScale(game.stats);$('hubStats').innerHTML=statRows(game.stats,S);$('hubScale').textContent=`barras de 0 a ${S}`;
  const tc=teamCost(),short=tc>0&&game.money<tc;
  $('hubPow').innerHTML=`Poder total: <b>${pow(game.stats)}</b><br>Dinheiro: <b>${brl(game.money)}</b>`+(short?`<br><span class="warn">O dinheiro não cobre os salários da semana (${brl(tc)}). Quem não receber sai da equipe depois da luta.</span>`:'');
  if(!game.tip&&game.w+game.l===0&&game.day===0&&game.char.style)$('tipOv').hidden=false;
  const n=game.next,o=n.opp,l=left();
  if(!game.char.style&&$('pickOv').hidden)openPick();
  $('goTxt').textContent=l>0?'Ir direto para a luta':'Ir para a luta';
  $('goSub').textContent=`vs ${full(o)} · ${l>0?`em ${l} ${l===1?'dia':'dias'}`:'hoje'} · ${n.hour}`;
}

function drawTrain(){
  $('trDay').textContent=`Faltam ${left()} ${left()===1?'dia':'dias'}`;
  const block=left()<=0;
  $('trNote').textContent=block?'Hoje é dia de luta. Não dá para treinar agora.':'Cada treino gasta 1 dia e aumenta um atributo.';
  $('trList').innerHTML=TR.map((t,i)=>`<button class="tr" data-train="${i}"${block?' disabled':''}><div class="h"><b>${t.n}</b><em>${t.mini?'Minigame · ':''}+ ${ST[t.s]}</em></div><p>${t.d}</p><div class="stat"><span>${ST[t.s]}</span>${statBar(game.stats[t.s],statScale(game.stats))}<b>${game.stats[t.s]}</b></div></button>`).join('');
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
    <div><span class="lbl">Dificuldade</span><b style="color:${dc}">${dn}</b></div>
    <div><span class="lbl">Cachê</span><b>${brl(purse(n,0,0))} a ${brl(purse(n,1,1))}</b></div>`;
  $('vsRing').innerHTML=`
    <div class="side"><div class="f">${fighter(game.char)}</div><b>${esc(full(game.char))}</b><span>Poder ${pow(game.stats)}</span><small>${clsName(game.char.cls)}</small><small>${sizeTxt(game.char)}</small><small class="sty">${styleName(game.char.style)}</small></div>
    <div class="x">X</div>
    <div class="side"><div class="f mir">${fighter(o)}</div><b>${esc(full(o))}</b><span>Poder ${pow(o.stats)}</span><small>${clsName(o.cls)}</small><small>${sizeTxt(o)}</small><small class="sty">${styleName(o.style)}</small></div>`;
}

function drawResult(){
  const r=game.last;if(!r)return go('hub');
  $('resTitle').textContent=r.win?'VITÓRIA':'DERROTA';
  $('resTitle').style.color=r.win?'var(--acc)':'var(--soft)';
  $('resFig').innerHTML=fighter(game.char);
  $('resHow').textContent=`${r.win?'Você venceu':'Você perdeu para'} ${r.opp} ${r.how}.`;
  $('resRec').textContent=`Cartel: ${game.w} vitórias · ${game.l} derrotas · Jogo salvo automaticamente`;
  const wg=r.wages&&r.wages.paid?` · Equipe: -${brl(r.wages.paid)}`:'',gone=r.wages&&r.wages.left&&r.wages.left.length?`<br><span class="warn">Faltou dinheiro: ${esc(r.wages.left.join(', '))} saiu da equipe.</span>`:'';
  $('resPurse').innerHTML=Number.isFinite(+r.purse)?`Cachê da luta: <b>${brl(r.purse)}</b>${wg} · Total: ${brl(game.money)}${gone}`:'';
  $('resNext').textContent=`Próxima luta em ${left()} dias contra ${full(game.next.opp)}.`;
  const st=fightStats(r);
  $('resStats').innerHTML=st?statHead(r)+[
    statRow('Dano causado',st.p.dmg,st.e.dmg,1),
    statRow('Golpes acertados',`${st.p.landed}/${st.p.thrown}`,`${st.e.landed}/${st.e.thrown}`,1,st.p.landed,st.e.landed),
    statRow('Críticos',st.p.crits,st.e.crits,1),
    statRow('Quedas',st.p.kds,st.e.kds,-1)].join(''):'';
  $('resStats').hidden=$('resMore').hidden=!st;
}
/* ---------- estatísticas da luta ---------- */
const ATK_NAMES=[['jab','Jab'],['cross','Direto'],['kick','Chute']];
/* junta os números de um lutador; devolve null se o save for de uma versão sem estatísticas */
function fightStats(r){
  const S=r&&r.stats;if(!S||!S.p||!S.e||!S.p.atk||!S.e.atk)return null;
  const sum=x=>{const a=ATK_NAMES.map(([k])=>x.atk[k]||{t:0,l:0,b:0,d:0}),n=v=>+v||0;
    return{dmg:a.reduce((t,g)=>t+n(g.d),0),landed:a.reduce((t,g)=>t+n(g.l),0),blockedBy:a.reduce((t,g)=>t+n(g.b),0),thrown:a.reduce((t,g)=>t+n(g.t),0),
      crits:n(x.crits),kds:n(x.kds),taken:n(x.taken),dmgTaken:n(x.dmgTaken),dodges:n(x.dodges),dodgeFails:n(x.dodgeFails),blocks:n(x.blocks),perfect:n(x.perfect)}};
  return{p:sum(S.p),e:sum(S.e)};
}
/* uma linha "você | nome | oponente"; better 1 = maior é melhor, -1 = menor é melhor; va/vb = números para comparar quando o texto não é número */
function statRow(label,a,b,better,va=a,vb=b){
  const w=better&&va!==vb?((va>vb)===(better>0)?'a':'b'):'';
  return `<div class="sr"><b class="${w==='a'?'w':''}">${a}</b><span>${label}</span><b class="${w==='b'?'w':''}">${b}</b></div>`;
}
const statHead=r=>`<div class="sr sh"><b>Você</b><span></span><b>${esc((r.oppLook&&r.oppLook.first)||r.opp)}</b></div>`;
const pct=(a,b)=>b?Math.round(a/b*100)+'%':'—';
function drawStats(){
  const r=game.last,st=fightStats(r);if(!st)return go('result');
  const S=r.stats,P=S.p,E=S.e,g=(x,k)=>x.atk[k]||{t:0,l:0,b:0,d:0};
  const card=(t,rows,note)=>`<div class="card sc"><h3>${t}</h3>${statHead(r)}${rows.join('')}${note?`<p class="note">${note}</p>`:''}</div>`;
  const rounds=[];const nR=Math.max(1,Math.min(3,+S.rounds||1));
  for(let i=0;i<nR;i++){const a=(P.rounds||[])[i]||{},b=(E.rounds||[])[i]||{},da=+a.dmg||0,db=+b.dmg||0;
    const lastKo=S.how==='ko'&&i===nR-1;
    rounds.push(`<div class="rd"><div class="rdh"><b>Round ${i+1}</b><span class="tag${(lastKo?r.win:da>db)?' m':''}">${lastKo?(r.win?'Você nocauteou':'Você foi nocauteado'):da===db?'Empate':da>db?'Seu round':'Round do rival'}</span></div>`
      +statRow('Dano',da,db,1)+(nR>1?statRow('Acertos',`${+a.landed||0}/${+a.thrown||0}`,`${+b.landed||0}/${+b.thrown||0}`,1,+a.landed||0,+b.landed||0)
        /* luta de um round só: abre os acertos em três linhas para o bloco não ficar quase vazio */
        :statRow('Acertos',+a.landed||0,+b.landed||0,1)+statRow('Golpes tentados',+a.thrown||0,+b.thrown||0,0)+statRow('Precisão',pct(+a.landed||0,+a.thrown||0),pct(+b.landed||0,+b.thrown||0),1,(+a.landed||0)/(+a.thrown||1),(+b.landed||0)/(+b.thrown||1)))+'</div>')}
  $('statsBody').innerHTML=`<div class="card sc top1"><h3>${r.win?'Vitória':'Derrota'}</h3><p>${esc(`${r.win?'Você venceu':'Você perdeu para'} ${r.opp} ${r.how}.`)}</p></div>`
    +card('Dano por golpe',ATK_NAMES.map(([k,n])=>statRow(n,`${g(P,k).d}<small>${g(P,k).l}/${g(P,k).t}</small>`,`${g(E,k).d}<small>${g(E,k).l}/${g(E,k).t}</small>`,1,g(P,k).d,g(E,k).d)),'Número grande: dano causado. Embaixo: acertos / golpes tentados.')
    +card('Ataque',[statRow('Golpes acertados',st.p.landed,st.e.landed,1),statRow('Precisão',pct(st.p.landed,st.p.thrown),pct(st.e.landed,st.e.thrown),1,st.p.landed/(st.p.thrown||1),st.e.landed/(st.e.thrown||1)),
      statRow('Golpes tentados',st.p.thrown,st.e.thrown,0),statRow('Defendidos pelo rival',st.p.blockedBy,st.e.blockedBy,-1),statRow('Críticos',st.p.crits,st.e.crits,1)])
    +card('Defesa',[statRow('Golpes recebidos',st.p.taken,st.e.taken,-1),statRow('Dano recebido',st.p.dmgTaken,st.e.dmgTaken,-1),statRow('Esquivas bem-sucedidas',st.p.dodges,st.e.dodges,1),
      statRow('Esquivas que falharam',st.p.dodgeFails,st.e.dodgeFails,-1),statRow('Bloqueios',st.p.blocks,st.e.blocks,1),statRow('Defesas perfeitas',st.p.perfect,st.e.perfect,1),statRow('Quedas',st.p.kds,st.e.kds,-1)])
    +`<div class="card sc"><h3>Desempenho por round</h3>${statHead(r)}${rounds.join('')}</div>`;
  $('statsBody').scrollTop=0;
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

