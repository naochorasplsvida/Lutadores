/* Luta: arena, torcida, números, sons e a parte visual que reage ao motor */
let F=null;

/* plateia: tipo ch = comemora, cl = bate palmas, tk = conversa, w = só olha, ph = filma com o celular */
function fan(x,y,s,k,c){
  const P=(a,w)=>`<polyline points="${a.map(([u,v])=>`${x+u*s},${y+v*s}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w*s}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const head=(u,v)=>`<circle cx="${x+u*s}" cy="${y+v*s}" r="${16*s}" fill="${c}"/>`;
  const body=P([[-8,0],[-10,42]],13)+P([[8,0],[10,42]],13)+P([[0,0],[0,-58]],34);
  const arms={ch:P([[-12,-50],[-30,-80],[-24,-108]],11)+P([[12,-50],[30,-80],[24,-108]],11),
    cl:P([[-12,-50],[-16,-30],[-2,-44]],11)+P([[12,-50],[16,-30],[2,-44]],11),
    tk:P([[-12,-50],[-16,-12]],11)+P([[12,-50],[22,-30],[14,-40]],11),
    w:P([[-12,-50],[-16,-10]],11)+P([[12,-50],[16,-10]],11),
    ph:P([[-12,-50],[-16,-10]],11)+P([[12,-50],[26,-80],[20,-100]],11)+`<rect x="${x+12*s}" y="${y-118*s}" width="${14*s}" height="${22*s}" rx="${3*s}" fill="#cfe8ff" opacity=".8"/>`}[k];
  const hx=k==='tk'?6:0;
  return `<g class="cw ${k}" style="animation-delay:-${(Math.random()*.6).toFixed(2)}s">${body}${arms}${head(hx,-78)}</g>`;
}
/* quem comemora/bate palma vai para a camada que pula (A.j); o resto fica parado (A.s).
   Cada fileira tem as suas duas camadas, na ordem de trás para a frente, para ninguém de trás passar por cima de quem está na frente */
function crowdRow(y,s,gap,c,seed){
  const A={s:'',j:''},kinds=['ch','ch','cl','w','w','tk','ph'];
  for(let x=20+seed;x<2400;x+=gap*(0.85+Math.random()*.3)){const k=kinds[rnd(kinds.length)],f=fan(x,y,s,k,c);
    if(k==='ch'||k==='cl')A.j+=f;else A.s+=f}
  return A;
}
function arenaScene(){
  const R1=crowdRow(270,.5,52,'#2a060c',0),R2=crowdRow(362,.62,62,'#33080f',20),R3=crowdRow(462,.76,74,'#3d0a12',8),RF=crowdRow(830,1.55,150,'#0a0102',0);
  const back=`<rect width="2400" height="800" fill="#140205"/>
  ${[...Array(40)].map((_,i)=>`<circle cx="${30+i*60}" cy="40" r="5" fill="#ffc93c" opacity="${.25+Math.random()*.4}"/>`).join('')}
  <rect y="230" width="2400" height="40" fill="#1c0307"/><rect y="320" width="2400" height="40" fill="#22040a"/><rect y="420" width="2400" height="40" fill="#28050c"/>
  ${R1.s}`;
  const ring=`<polygon points="1020,0 1180,0 1500,620 760,620" fill="#fff" opacity=".05"/><polygon points="1220,0 1380,0 1640,620 900,620" fill="#fff" opacity=".04"/>
  <rect x="628" y="300" width="24" height="245" fill="#1d1d22"/><rect x="1748" y="300" width="24" height="245" fill="#1d1d22"/>
  ${[432,462,492].map((y,i)=>`<path d="M640 ${y}H1760" stroke="${i===1?'#c81d25':'#e8e1d4'}" stroke-width="5" opacity=".6"/>`).join('')}
  <rect x="624" y="296" width="32" height="56" rx="6" fill="#1d4ed8"/><rect x="1744" y="296" width="32" height="56" rx="6" fill="#c81d25"/>
  <polygon points="640,540 1760,540 2000,700 400,700" fill="#3b4a63"/>
  <polygon points="400,700 640,540 640,556 412,712" fill="#2c3a50"/><polygon points="2000,700 1760,540 1760,556 1988,712" fill="#2c3a50"/>
  ${[[520,432],[570,462],[620,492]].map(([a,b],i)=>`<path d="M401 ${a}L640 ${b}M1999 ${a}L1760 ${b}" stroke="${i===1?'#c81d25':'#e8e1d4'}" stroke-width="6" opacity=".65"/>`).join('')}
  <ellipse cx="1200" cy="618" rx="300" ry="52" fill="#46587a"/><ellipse cx="1200" cy="618" rx="300" ry="52" fill="none" stroke="#ffc93c" stroke-width="4" opacity=".35"/>
  <polygon points="400,700 2000,700 2000,772 400,772" fill="#121216"/>
  <text x="1200" y="752" text-anchor="middle" font-family="Russo One, Impact, sans-serif" font-size="44" fill="#ffc93c" opacity=".85">LUTADORES</text>
  <rect y="772" width="2400" height="28" fill="#0c0103"/>`;
  const fr=`<rect x="388" y="300" width="26" height="420" fill="#1d1d22"/><rect x="1986" y="300" width="26" height="420" fill="#1d1d22"/>
  <rect x="384" y="296" width="34" height="60" rx="6" fill="#c81d25"/><rect x="1982" y="296" width="34" height="60" rx="6" fill="#1d4ed8"/>
  ${[520,570,620].map((y,i)=>`<path d="M400 ${y}H2000" stroke="${i===1?'#c81d25':'#e8e1d4'}" stroke-width="7" opacity=".7"/>`).join('')}
  ${RF.s}`;
  $('arBack').innerHTML=back;$('arC1').innerHTML=R1.j;$('arS2').innerHTML=R2.s;$('arC2').innerHTML=R2.j;$('arS3').innerHTML=R3.s;$('arC3').innerHTML=R3.j;
  $('arRing').innerHTML=ring;$('arFront').innerHTML=fr;$('arFA').innerHTML=RF.j;
}
const poses=c=>`<div class="pi">${fighter(c)}</div><div class="pj">${fighter(c,'punch')}</div><div class="pc">${fighter(c,'punchL')}</div><div class="pk">${fighter(c,'kick')}</div><div class="pbk">${fighter(c,'block')}</div>`;
const validSpeed=v=>[1,2,4].includes(+v)?+v:1;
function startArena(){
  addSave('auto-ini');
  arenaScene();
  $('fP').innerHTML=poses(game.char);$('fE').innerHTML=poses(game.next.opp);
  /* as regras ficam no motor; aqui só juntamos o que é da tela (elemento, nome, aparência) */
  const prof=c=>({cls:c.cls,kg:c.kg,cm:c.cm,style:c.style});
  F=Combat.create(game.stats,game.next.opp.stats,{emit:onFight,a:{...prof(game.char),team:teamFx()},b:prof(game.next.opp)});
  Object.assign(F,{last:performance.now(),speed:validSpeed(store.get('fspd',1))});
  Object.assign(F.p,{c:game.char,el:$('fP'),name:full(game.char)});Object.assign(F.e,{c:game.next.opp,el:$('fE'),name:full(game.next.opp)});
  ['fP','fE'].forEach(i=>{$(i).className='ff '+(i==='fP'?'pl':'en');$(i).style.transform=''});
  $('nP').textContent=F.p.name;$('nE').textContent=F.e.name;$('aSpd').textContent='Vel. '+F.speed+'x';
  $('aFx').innerHTML='';F.chatAt=performance.now()+1200;F.lastHit=0;F.bigHit=-9e9;F.cols=null;
  ['P','E'].forEach(k=>{$('sn'+k).className='sn';$('tr'+k).style.transform='scaleX(1)'});SND.ambStart();
  F.raf=requestAnimationFrame(aLoop);
}
const BOLT='<svg class="bolt" viewBox="0 0 12 16" aria-hidden="true"><path d="M7.5 0L0 9.2h4.8L3.6 16 12 6.4H6.9z"/></svg>';
const dmgCls=d=>d>=30?'xl':d>=20?'lg':'';
/* texto que sobe em cima do lutador. o.cls = tamanho extra, o.html = conteúdo com ícone, o.dy = mais para baixo */
/* posição de cada lutador e da parte de cima (sem transformações), medida uma vez por luta e quando a tela muda */
function arenaGeo(){
  const g=el=>({left:el.offsetLeft,top:el.offsetTop,width:el.offsetWidth,height:el.offsetHeight,right:el.offsetLeft+el.offsetWidth,bottom:el.offsetTop+el.offsetHeight});
  const ar=$('ar'),hud=document.querySelector('.ahud');
  /* o placar tem zoom em monitor grande: a medida dele vem da tela, não do offset */
  const o=ar.getBoundingClientRect(),h=hud.getBoundingClientRect();
  F.geo={p:g($('fP')),e:g($('fE')),hud:{left:h.left-o.left,right:h.right-o.left,top:h.top-o.top,bottom:h.bottom-o.top,width:h.width,height:h.height},W:ar.clientWidth,H:ar.clientHeight,crowd:null};
}
addEventListener('resize',()=>{if(F)F.geo=null});
/* números em cima da cabeça: uma coluna por lutador. O novo entra embaixo e empurra os antigos para cima;
   no máximo 6 por vez (o mais antigo some para o novo entrar) e cada um vai sumindo com o tempo */
const POP_MAX=4,POP_LIFE=1300,G_u=()=>.046*F.geo.H;
function pop(f,t,col,small,o){
  o=o||{};if(cfg.nums==='none'||(o.k==='st'&&cfg.nums!=='all'))return;if(!F.geo)arenaGeo();const k=f===F.p?'p':'e',r=F.geo[k];F.cols=F.cols||{};
  let c=F.cols[k];if(!c||!c.isConnected){c=document.createElement('div');c.className='pcol';$('aFx').append(c);F.cols[k]=c}
  c.style.left=(r.left+r.width/2)+'px';c.style.top=(r.top+r.height*.05)+'px';
  const el=document.createElement('span');el.className='pop'+(small?' s':'')+(o.cls?' '+o.cls:'');if(o.html)el.innerHTML=o.html;else el.textContent=t;el.style.color=col;
  el._h=o.cls==='xl'?1.5:o.cls==='lg'?1.25:small?.85:1;c.append(el);
  const live=[...c.children].filter(x=>!x._gone);
  const drop=x=>{x._gone=1;x.classList.add('out');Timers.set('fight',()=>x.remove(),260)};
  /* no celular deitado o espaço até o placar é menor: cabe o que der (mínimo 3) */
  const uPx=clamp(G_u(),18,40*GZ),room=Math.max(3,(r.top+r.height*.05-F.geo.hud.bottom-6)/uPx);
  const tot=()=>live.reduce((t,x)=>t+x._h,0);
  while(live.length>POP_MAX||(live.length>1&&tot()>room))drop(live.shift());
  let y=0;for(let n=live.length-1;n>=0;n--){live[n].style.setProperty('--y',y.toFixed(2));y+=live[n]._h}
  Timers.set('fight',()=>{if(!el._gone)drop(el)},POP_LIFE);
}
/* sons por arquivo: cada evento toca sons/<nome>.mp3 se o arquivo existir (sem arquivo, fica em silêncio).
   Para colocar um som novo é só adicionar o arquivo com o nome da lista abaixo. */
const SOUND_FILES={
  torcida_ambiente:'Murmúrio contínuo durante a luta (repete em loop)',
  torcida_grito:'Grito da torcida (início da luta, crítico, queda, nocaute)',
  torcida_uuuh:'"Uuuh" em golpe forte',
  torcida_susto:'Susto quando alguém cai',
  torcida_aplausos:'Aplausos (fim de round, levantou, nocaute)',
  queda:'Corpo caindo na lona'
};
const SND={cache:{},amb:null,
  ok(crowd){return cfg.som&&vol()>0&&(!crowd||(cfg.crowdSnd&&cfg.crowd!=='off'))},
  a(){return actx=actx||new (window.AudioContext||window.webkitAudioContext)()},
  /* carrega uma vez; se não existir, lembra e não tenta de novo */
  load(n){if(n in this.cache)return this.cache[n];
    return this.cache[n]=fetch(`sons/${n}.mp3`).then(r=>r.ok?r.arrayBuffer():null).then(b=>b&&new Promise((ok,no)=>this.a().decodeAudioData(b,ok,no))).catch(()=>null)},
  play(n,o={}){const crowd=n.startsWith('torcida');if(!this.ok(crowd))return;
    this.load(n).then(buf=>{if(!buf||!this.ok(crowd))return;try{const a=this.a(),s=a.createBufferSource(),g=a.createGain();s.buffer=buf;s.loop=!!o.loop;g.gain.value=(o.v??1)*vol();
      s.connect(g).connect(a.destination);s.start(a.currentTime+(o.delay||0));if(o.loop){this.ambStop();this.amb={s,g}}}catch(e){}})},
  roar(p=1){this.play('torcida_grito',{v:Math.min(1,.7*p)})},
  ooh(p=1){this.play('torcida_uuuh',{v:Math.min(1,.8*p)})},
  gasp(){this.play('torcida_susto')},
  clap(){this.play('torcida_aplausos',{v:.8})},
  fall(){this.play('queda')},
  ambStart(){if(!this.amb)this.play('torcida_ambiente',{loop:true,v:.35})},
  ambStop(){const m=this.amb;if(!m)return;this.amb=null;try{const t=actx.currentTime;m.g.gain.setValueAtTime(m.g.gain.value,t);m.g.gain.linearRampToValueAtTime(0,t+.4);m.s.stop(t+.5)}catch(e){}}
};
document.addEventListener('visibilitychange',()=>{try{if(actx)document.hidden?actx.suspend():actx.resume()}catch(e){}});
function fsnd(kind){
  if(cfg.vib&&kind==='ko'){try{navigator.vibrate&&navigator.vibrate([40,60,80])}catch(e){}}
  if(!cfg.som||!vol())return;
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime,V=vol(),o=actx.createOscillator(),v=actx.createGain();
    const c={hit:['sine',160,40,.3],crit:['sine',120,30,.4],block:['square',260,180,.05],miss:['triangle',500,300,.04],bell:['triangle',880,860,.12],ko:['sawtooth',90,40,.15]}[kind];
    o.type=c[0];o.frequency.setValueAtTime(c[1],t);o.frequency.exponentialRampToValueAtTime(c[2],t+(kind==='bell'?.8:.16));v.gain.setValueAtTime(c[3]*V,t);v.gain.exponentialRampToValueAtTime(.001,t+(kind==='bell'?.9:.2));
    o.connect(v).connect(actx.destination);o.start();o.stop(t+1)}catch(e){}
}
/* estamina: cada ganho ou gasto entra num saldo; a cada 1 segundo o saldo aparece ao lado da barra (e na coluna, se "Tudo") */
function stFlush(f,k,now){
  if(now-(f.stAt||0)<1000)return;f.stAt=now;const v=Math.round(f.stAcc||0);f.stAcc=0;if(!v)return;
  const el=$('sn'+k),txt=(v>0?'+':'')+v+BOLT,col=v>0?'var(--stg)':'var(--stl)';
  el.innerHTML=txt;el.style.color=col;el.classList.remove('on');requestAnimationFrame(()=>el.classList.add('on'));
  if(v>0){const b=$('st'+k);b.style.filter='brightness(1.6)';Timers.set('fight',()=>b.style.filter='',350)}
  pop(f,'',col,1,{html:txt,k:'st'});
}
/* a parte visual da luta: reage a cada acontecimento que o motor avisa */
const roarFx=()=>{$('ar').classList.add('roar');clearTimeout(F.roarT);F.roarT=Timers.set('fight',()=>$('ar').classList.remove('roar'),900)};
function onFight(type,d){
  const cnt=$('aCount');
  switch(type){
    case 'count':
      if(cnt.dataset.n!==String(d.n)){cnt.dataset.n=d.n;cnt.className='count';cnt.innerHTML=`${d.n}<small>${d.round===1?'A luta vai começar':'Round '+d.round}</small>`}
      break;
    case 'fight':cnt.dataset.n='';cnt.innerHTML='LUTE!';re(cnt,'go');fsnd('bell');SND.roar(.8);break;
    case 'dodge':pop(d.f,'Esquivou!','var(--info)',1);fsnd('miss');F.lastDodge=performance.now();break;
    case 'hit':{
      const {f,dmg,crit,blocked,perfect,failedDodge}=d;
      if(blocked){pop(f,'','#e8e1d4',1,{cls:dmgCls(dmg),html:`<small>${perfect?'Defesa perfeita!':'Defendeu'}</small> -${dmg}`});fsnd('block');break}
      if(crit){SND.roar(.9);SND.ooh(1)}else if(dmg>=25)SND.ooh(.8);
      pop(f,'',crit?'var(--crit)':'var(--dmg)',0,{cls:dmgCls(dmg),html:`${failedDodge?'<small>Esquiva falhou!</small> ':crit?'<small>Crítico!</small> ':''}-${dmg}`});fsnd(crit?'crit':'hit');
      F.lastHit=F.T;if(crit||dmg>=20)F.bigHit=performance.now();
      if(crit||dmg>=25)roarFx();
      break}
    case 'knockdown':pop(d.f,'Caiu!','var(--crit)',0,{cls:'lg'});fsnd('crit');SND.fall();SND.gasp();Timers.set('fight',()=>SND.roar(1),350);roarFx();F.bigHit=performance.now();break;
    case 'kdcount':cnt.className='count msg';cnt.innerHTML=`CAIU!<small>${esc(d.f.name)} · contagem ${d.n}</small>`;break;
    case 'getup':cnt.className='count';cnt.innerHTML='';pop(d.f,'Levantou!','var(--goodl)',0);SND.clap();break;
    case 'ko':d.f.el.classList.add('ko');$('ar').classList.add('roar');fsnd('ko');fsnd('bell');SND.fall();SND.roar(1.3);Timers.set('fight',()=>SND.clap(),400);
      cnt.className='count msg';cnt.innerHTML='NOCAUTE!';break;
    case 'roundEnd':fsnd('bell');SND.clap();cnt.className='count msg';cnt.innerHTML=`FIM DO ROUND ${d.round}<small>Dano: ${F.p.dmg} x ${F.e.dmg}</small>`;break;
    case 'decision':fsnd('bell');SND.clap();cnt.className='count msg';cnt.innerHTML='FIM DA LUTA<small>Decisão dos juízes</small>';break;
    case 'finish':finishFight();break;
  }
}
function drawF(f){
  let x=0,rot=0;
  if(f.state==='ko'){rot=-88;x=-10}
  else if(f.state==='kd'){rot=-80;x=-12}
  else if(f.state==='rec'){x=-12}
  else if(f.state==='hurt'){x=-7;rot=-4}
  else if(f.state==='react'&&f.react==='dodge'&&F.T>=f.dodgeAt){x=-13;rot=-11}
  else if(f.state==='atk'){x=F.T<f.atk.impact?-4:F.T<f.lungeUntil?Combat.ATTACKS[f.atk.k].lunge:0}
  if(f.state==='react'&&f.react==='block')f.pose='block';
  if(f.el.dataset.pose!==f.pose)f.el.dataset.pose=f.pose;
  const tf=`translateX(${x*f.side}%) rotate(${rot*f.side}deg)${f.state==='rec'?' scaleY(.97)':''}`;if(f._tf!==tf){f._tf=tf;f.el.style.transform=tf}
  f.el.classList.toggle('hit',F.T<f.hitUntil);
}
/* só mexe na tela quando o valor muda: evita refazer o layout 60 vezes por segundo */
const setS=(el,v)=>{v=`scaleX(${Math.max(0,Math.min(1,v)).toFixed(2)})`;if(el.style.transform!==v)el.style.transform=v};
const setT=(el,v)=>{if(el.textContent!==v)el.textContent=v};
function hud(){
  [['P',F.p],['E',F.e]].forEach(([k,f])=>{
    const h=f.hp/f.hpMax*100;setS($('hp'+k),h/100);$('hp'+k).classList.toggle('low',h<30);
    setS($('st'+k),f.st/f.stMax);
    const nowH=performance.now(),dtH=Math.min(100,nowH-(f.hT||nowH));f.hT=nowH;
    if(f.stG==null||f.st>=f.stG){f.stG=f.st;f.stHold=nowH}else if(nowH-f.stHold>300)f.stG=Math.max(f.st,f.stG-f.stMax*.6*dtH/1000);
    setS($('tr'+k),f.stG/f.stMax);stFlush(f,k,nowH);
    setT($('tg'+k),f.state==='ko'?'Nocaute':f.state==='kd'?'Caído!':f.state==='rec'?'Recuperando o fôlego':f.st<f.stMax*.2?'Cansado':`Vida ${Math.ceil(f.hp)}`);
  });
  setT($('aRound'),`Round ${F.round} de ${Combat.ROUNDS}`);
  const s=Math.max(0,Math.ceil(F.rt/1000));setT($('aTime'),`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`);
}
function aLoop(now){
  if(!F||scr!=='arena')return;
  const dt=Math.min(100,now-F.last)*F.speed;F.last=now;
  Combat.step(F,dt);
  if(!F)return;/* a luta terminou e já foi para a tela de resultado */
  drawF(F.p);drawF(F.e);hud();
  if(now>=F.chatAt){chat(now);F.chatAt=now+CHAT_GAP[0]+Math.random()*(CHAT_GAP[1]-CHAT_GAP[0])}
  F.raf=requestAnimationFrame(aLoop);
}
/* comentários da plateia nos balões */
const CH={
  pre:['Vai começar!','Hoje tem nocaute!','Bora, bora!','Paguei caro nesse ingresso!','Quem você acha que ganha?','Tô arrepiado!','Esse aí tá confiante','Vai, {n}!','Tô torcendo por você, {n}!','Mostra pra ele, {n}!'],
  pause:['Que round!','Toma uma água aí!','Próximo round vai ser melhor','Respira e volta!','Não desiste, {n}!','Isso tá só começando'],
  big:['Uuuuh!','Que pancada!','Sentiu essa!','Nossa!','Essa doeu até em mim!','Que golpe!','Caiu? Caiu não!','Ai, ai, ai!'],
  dodge:['Que esquiva!','Passou raspando!','Olha a cintura!','Nem encostou!'],
  tired:['{n} tá sem fôlego!','Respira, respira!','Cansou, foi?','Aguenta, {n}!'],
  low:['{n} tá quase caindo!','Vai cair, vai cair!','Segura, {n}!','Acabou pra você, {n}!'],
  boring:['Que partida chata','Isso tá fácil demais','Não vim aqui para isso','Cadê a luta?','Quero meu dinheiro de volta','Tá muito desigual isso aí','Coitado do {w}...','Alguém para essa luta!'],
  slow:['Acordem aí!','Bate logo!','Tão dançando ou lutando?','Zzz...','Menos conversa, mais soco!','Não vim aqui para isso'],
  gen:['Derruba ele!','Vai, vai, vai!','Acaba com ele!','Guarda alta!','Mexe essa cintura!','Usa o jab!','Mira no queixo!','Chuta, chuta!','Que luta boa!','Não para não!','Pressiona!','Cuidado com o contra-ataque!','Isso que é luta!','Vamos logo, {n}!','Vai, {n}!','Eu apostei em você, {n}!','Levanta essa guarda, {n}!','{n}, você consegue!','Mostra quem manda, {n}!','{n} tá voando hoje!','Que isso, {n}!']
};
/* balões da torcida: quanto tempo cada um fica (ms), intervalo entre um e outro (ms) e quantos ao mesmo tempo */
const CHAT_DUR=3500,CHAT_GAP=[4000,7000],CHAT_MAX=2;
function chat(now){
  if(!cfg.chat||cfg.crowd==='off')return;
  if(F.phase==='end'||$('aFx').querySelectorAll('.bub').length>=CHAT_MAX)return;
  if(!F.geo)arenaGeo();const G=F.geo,arR=$('ar').getBoundingClientRect();
  /* posições da plateia: medidas uma vez por luta (a plateia não sai do lugar) */
  if(!G.crowd)G.crowd=[...$('ar').querySelectorAll('.scene:not(.front) .cw')].map(g=>{const r=g.getBoundingClientRect();return{g,x:r.left-arR.left+r.width/2,y:r.top-arR.top}}).filter(c=>c.y>G.H*.2&&c.x>40&&c.x<G.W-40);
  const ppl=G.crowd.filter(c=>!c.g.dataset.on);
  if(!ppl.length)return;
  const pick=a=>a[rnd(a.length)];
  const easy=pow(F.p.s)/pow(F.e.s),gap=Math.abs(F.p.hp/F.p.hpMax-F.e.hp/F.e.hpMax);
  const weak=F.p.hp/F.p.hpMax<F.e.hp/F.e.hpMax?F.p:F.e,rec=[F.p,F.e].find(f=>f.state==='rec');
  let list,who=Math.random()<.5?F.p:F.e;
  if(F.phase==='count')list=F.round===1?CH.pre:CH.pause;
  else if(F.phase==='break')list=CH.pause;
  else if(now-F.bigHit<1800)list=CH.big;
  else if(now-(F.lastDodge||-9e9)<1500)list=CH.dodge;
  else if(weak.hp/weak.hpMax<.25&&Math.random()<.5){list=CH.low;who=weak}
  else if(rec&&Math.random()<.5){list=CH.tired;who=rec}
  else if((easy>1.6||easy<.62||gap>.45)&&Math.random()<.5)list=CH.boring;
  else if(F.T-F.lastHit>4000)list=CH.slow;
  else list=CH.gen;
  const t=pick(list).replace('{n}',who.name).replace('{w}',weak.name);
  const dur=CHAT_DUR,b=document.createElement('div');
  b.className='bub';b.textContent=t;b.style.animation='none';b.style.left='-999px';b.style.top='0';$('aFx').append(b);
  const bw=b.offsetWidth,bh=b.offsetHeight;b.style.width=bw+'px'; /* trava a largura medida: perto da borda o texto quebraria diferente */
  /* área proibida: em volta dos lutadores, a parte de cima (vida, relógio) e os outros balões */
  const pad=(r,m)=>({l:r.left-m,r:r.right+m,t:r.top-m,b:r.bottom+m});
  F.bubs=(F.bubs||[]).filter(x=>x.until>now);
  /* em cima de cada lutador fica livre a coluna dos números de dano e estamina: só a largura e a altura que a pilha de números usa
     (antes era 34% da tela para cima, e no celular em pé isso cobria a plateia toda: nenhum balão aparecia) */
  const colH=(POP_MAX+.6)*clamp(G_u(),18,40*GZ);
  const up=r=>{const cx=r.left+r.width/2,hw=Math.min(r.width/2+30,95*GZ),base=r.top+r.height*.05;return{left:cx-hw,right:cx+hw,top:base-colH,bottom:r.top+r.height*.35}};
  const block=[pad(up(G.p),18),pad(up(G.e),18),pad(G.hud,6),...F.bubs.map(x=>x.r)];
  const hit=(a,c)=>a.l<c.r&&a.r>c.l&&a.t<c.b&&a.b>c.t;
  for(let i=ppl.length-1;i>0;i--){const j=rnd(i+1);[ppl[i],ppl[j]]=[ppl[j],ppl[i]]}
  let br=null;
  const c=ppl.slice(0,30).find(c=>{const y=c.y-4;br={l:c.x-bw/2,r:c.x+bw/2,t:y-bh,b:y};
    return br.l>4&&br.r<G.W-4&&!block.some(x=>hit(br,x))});
  if(!c){b.remove();return}
  b.style.left=c.x+'px';b.style.top=(c.y-4)+'px';
  /* br já está no formato l/r/t/b: antes passava por pad(), que espera left/right/top/bottom, e virava NaN (os balões nunca se enxergavam) */
  F.bubs.push({r:{l:br.l-8,r:br.r+8,t:br.t-8,b:br.b+8},until:now+dur});
  b.style.animation='';b.style.animationDuration=dur+'ms';
  c.g.dataset.on=1;Timers.set('fight',()=>{b.remove();delete c.g.dataset.on},dur);
}
/* sai da luta: para o loop, cancela timers e sons e limpa a arena */
function leaveArena(){
  if(F)cancelAnimationFrame(F.raf);
  Timers.clear('fight');SND.ambStop();
  $('aFx').innerHTML='';$('ar').classList.remove('roar');
  const c=$('aCount');c.innerHTML='';c.className='count';c.dataset.n='';
  F=null;
}
function finishFight(){
  const win=F.winner===F.p,opp=game.next.opp,r=F.round;
  const how=F.how==='ko'?`por nocaute no ${r}º round`:`por decisão dos juízes (${F.p.dmg} x ${F.e.dmg} de dano)`;
  const stats={p:F.p.stats,e:F.e.stats,rounds:r,how:F.how},pay=purse(game.next,win,F.how==='ko');
  leaveArena();
  game.money=(game.money||0)+pay;const wages=payStaff();
  game.last={win,opp:full(opp),oppLook:opp,how,stats,purse:pay,wages};
  win?(game.w++,game.streak++):(game.l++,game.streak=0);
  game.day=game.next.day+1;
  schedule();persist();addSave('auto-fim');
  go('result');
}
