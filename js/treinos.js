/* Treinos: menu dos minigames, saco de pancada, pular corda, toques/teclado, fim e saída do treino */
/* ---------- minigames de treino ---------- */
const WIN=260;
const RATE=[[40,'Perfeito!',100,'#ffc93c'],[80,'Ótimo!',85,'var(--goodl)'],[130,'Bom!',70,'var(--info)'],[190,'Legal',50,'#fff3e3'],[WIN,'Dá para melhorar',30,'#f3c9b8']];
const nota=g=>g.toFixed(1).replace('.',',');

/* pessoas ao fundo (silhuetas) */
function sil(x,y,s,k){
  const c='#2a0508',P=(a,w)=>`<polyline points="${a.map(([u,v])=>`${x+u*s},${y+v*s}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w*s}" stroke-linecap="round" stroke-linejoin="round"/>`,H=(u,v)=>`<circle cx="${x+u*s}" cy="${y+v*s}" r="${17*s}" fill="${c}"/>`;
  return ({
    guarda:P([[-16,0],[-12,-72],[0,-80],[12,-72],[18,0]],18)+P([[0,-80],[2,-136]],36)+P([[-14,-130],[-30,-104],[-6,-146]],13)+P([[16,-130],[34,-108],[22,-150]],13)+H(4,-162),
    rosca:P([[-14,0],[-10,-72],[10,-72],[14,0]],18)+P([[0,-74],[0,-136]],36)+P([[-16,-130],[-22,-76]],13)+P([[16,-130],[26,-96],[18,-128]],13)+`<rect x="${x+8*s}" y="${y-142*s}" width="${22*s}" height="${12*s}" rx="${4*s}" fill="${c}"/>`+`<rect x="${x-32*s}" y="${y-82*s}" width="${22*s}" height="${12*s}" rx="${4*s}" fill="${c}"/>`+H(0,-160),
    corre:P([[-30,-10],[-14,-42],[-4,-74]],17)+P([[34,-30],[16,-48],[6,-74]],17)+P([[0,-74],[10,-132]],34)+P([[2,-126],[-20,-104],[-30,-120]],12)+P([[16,-126],[36,-104],[44,-118]],12)+H(14,-156),
    supino:P([[-70,-40],[-40,-40],[-34,0]],16)+P([[-40,-40],[-20,-60],[-8,0]],16)+P([[-40,-44],[50,-44]],34)+P([[20,-56],[22,-120]],12)+P([[40,-56],[40,-120]],12)+`<rect x="${x-20*s}" y="${y-128*s}" width="${100*s}" height="${8*s}" fill="${c}"/><rect x="${x-26*s}" y="${y-146*s}" width="${14*s}" height="${44*s}" rx="${4*s}" fill="${c}"/><rect x="${x+72*s}" y="${y-146*s}" width="${14*s}" height="${44*s}" rx="${4*s}" fill="${c}"/>`+H(68,-48)
  })[k];
}
const halter=(x,y,r)=>`<rect x="${x-r*1.6}" y="${y-r*.25}" width="${r*3.2}" height="${r*.5}" fill="#1c1c20"/><rect x="${x-r*1.9}" y="${y-r}" width="${r*.8}" height="${r*2}" rx="${r*.25}" fill="#2a2a30"/><rect x="${x+r*1.1}" y="${y-r}" width="${r*.8}" height="${r*2}" rx="${r*.25}" fill="#2a2a30"/>`;
const SCENES={
  /* canto de luta: ringue, sacos, rack de halteres */
  saco:`<defs><pattern id="tij" width="120" height="60" patternUnits="userSpaceOnUse"><rect width="120" height="60" fill="#5a0c12"/><path d="M0 0.5H120M0 30.5H120M60 0V30M0 30V60M120 30V60" stroke="#4b0910" stroke-width="3"/></pattern></defs>
  <rect width="2400" height="700" fill="url(#tij)"/>
  ${[260,1560,2000].map(x=>`<rect x="${x}" y="70" width="230" height="150" rx="6" fill="#7e2a2c"/><path d="M${x+115} 70V220M${x} 145H${x+230}" stroke="#4b0910" stroke-width="8"/><rect x="${x}" y="70" width="230" height="150" rx="6" fill="none" stroke="#3a070b" stroke-width="10"/>`).join('')}
  <rect x="1290" y="150" width="130" height="180" rx="6" fill="#ffc93c" opacity=".55"/><circle cx="1355" cy="225" r="34" fill="#c81d25"/><rect x="1310" y="282" width="90" height="12" rx="4" fill="#5a0c12"/><rect x="1320" y="302" width="70" height="10" rx="4" fill="#5a0c12"/>
  <circle cx="1060" cy="120" r="42" fill="#e8e1d4" opacity=".7" stroke="#3a070b" stroke-width="8"/><path d="M1060 120V92M1060 120L1080 132" stroke="#3a070b" stroke-width="6" stroke-linecap="round"/>
  <rect x="0" y="676" width="2400" height="24" fill="#3f080c"/>
  <!-- ringue -->
  <rect x="640" y="596" width="640" height="104" fill="#2c0609"/><rect x="640" y="596" width="640" height="16" fill="#9b1b22"/>
  <rect x="660" y="420" width="18" height="180" fill="#1e1e22"/><rect x="1242" y="420" width="18" height="180" fill="#1e1e22"/>
  <rect x="740" y="448" width="12" height="150" fill="#1e1e22" opacity=".7"/><rect x="1168" y="448" width="12" height="150" fill="#1e1e22" opacity=".7"/>
  ${[462,506,550].map(y=>`<path d="M669 ${y}H1251" stroke="#e8e1d4" stroke-width="7" opacity=".55"/>`).join('')}
  ${sil(900,596,1.05,'guarda')}${sil(1080,596,1.05,'guarda')}
  <!-- sacos ao fundo -->
  ${[1880,2120].map(x=>`<path d="M${x} 0V250" stroke="#7a7d82" stroke-width="5" opacity=".6"/><rect x="${x-38}" y="250" width="76" height="200" rx="22" fill="#1d1d21" opacity=".8"/><rect x="${x-38}" y="276" width="76" height="16" fill="#7d1419"/>`).join('')}
  <!-- rack de halteres -->
  <rect x="1500" y="560" width="300" height="16" rx="4" fill="#1d1d21"/><rect x="1510" y="620" width="280" height="16" rx="4" fill="#1d1d21"/>
  <path d="M1515 576V700M1785 576V700" stroke="#1d1d21" stroke-width="14"/>
  ${[1550,1610,1670,1730].map((x,i)=>halter(x,548,14+i*2)+halter(x,608,16+i*2)).join('')}
  ${sil(2000,700,1.2,'rosca')}${sil(400,700,1.15,'guarda')}
  <rect y="696" width="2400" height="104" fill="#3a070b"/>
  ${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<path d="M${i*220} 696L${i*220-120} 800" stroke="#320609" stroke-width="4"/>`).join('')}
  <rect y="696" width="2400" height="6" fill="#2a0507"/>`,
  /* área funcional: espelhos, caixas, kettlebells, esteira, supino */
  corda:`<rect width="2400" height="700" fill="#4c0b16"/>
  ${[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>`<rect x="${i*200}" y="0" width="196" height="700" fill="#541020"/>`).join('')}
  <rect x="0" y="40" width="2400" height="26" fill="#c81d25" opacity=".55"/>
  <rect x="640" y="130" width="1120" height="500" fill="#7a3440" stroke="#2e0711" stroke-width="12"/>
  ${[880,1200,1520].map(x=>`<path d="M${x} 130V630" stroke="#2e0711" stroke-width="8"/>`).join('')}
  ${[700,980,1290,1590].map(x=>`<path d="M${x} 600L${x+150} 160" stroke="#fff" stroke-width="18" opacity=".08"/><path d="M${x+40} 600L${x+170} 230" stroke="#fff" stroke-width="7" opacity=".08"/>`).join('')}
  ${sil(1130,620,.8,'guarda').replace(/#2a0508/g,'#5c2430')}
  <circle cx="1660" cy="98" r="30" fill="#e8e1d4" opacity=".7" stroke="#2e0711" stroke-width="7"/><path d="M1660 98V80M1660 98L1674 106" stroke="#2e0711" stroke-width="5" stroke-linecap="round"/>
  <rect x="0" y="676" width="2400" height="24" fill="#360812"/>
  <!-- esteira -->
  <path d="M300 690L520 690L560 640L320 640Z" fill="#1d1d21"/><path d="M520 640L540 470M560 640L560 470" stroke="#1d1d21" stroke-width="12"/><rect x="510" y="450" width="70" height="30" rx="6" fill="#26262b"/>
  ${sil(430,640,1.05,'corre')}
  <!-- caixas de salto -->
  <rect x="760" y="580" width="160" height="120" rx="8" fill="#2a0610"/><rect x="790" y="490" width="110" height="90" rx="8" fill="#350914"/><path d="M780 640H900" stroke="#c81d25" stroke-width="6" opacity=".6"/>
  <!-- kettlebells -->
  ${[1500,1570,1640,1710].map((x,i)=>`<circle cx="${x}" cy="${676-i*2}" r="${24+i*3}" fill="#1d1d21"/><path d="M${x-14-i} ${656-i*5}Q${x} ${626-i*7} ${x+14+i} ${656-i*5}" fill="none" stroke="#1d1d21" stroke-width="8"/>`).join('')}
  <!-- supino -->
  <rect x="1860" y="636" width="200" height="22" rx="8" fill="#26262b"/><path d="M1880 658V700M2040 658V700M1890 636V520M2030 636V520" stroke="#1d1d21" stroke-width="10"/>
  ${sil(1960,640,1.15,'supino')}
  <rect y="696" width="2400" height="104" fill="#2f0710"/>
  <rect x="860" y="716" width="680" height="70" rx="10" fill="#1f050b"/><rect x="860" y="716" width="680" height="70" rx="10" fill="none" stroke="#c81d25" stroke-width="4" opacity=".5"/>
  ${[0,1,2,3,4,5,6,7].map(i=>`<path d="M0 ${704+i*14}H860M1540 ${704+i*14}H2400" stroke="#280610" stroke-width="2"/>`).join('')}
  <rect y="696" width="2400" height="6" fill="#22050b"/>`
};

const MG={
  saco:{t:'Saco de pancada',s:'for',zx:[30,40],zy:[40,42],
    sum:'Acerte os socos no saco no tempo certo.',
    cel:['Toque na bolinha quando o círculo fechar'],pc:['Espaço ou Enter: socar'],
    steps:['Uma bolinha aparece no saco e um círculo amarelo começa a fechar em volta dela.','Soque quando o círculo encostar na bolinha. Quanto mais perto do momento certo, melhor a nota do soco (de Dá para melhorar até Perfeito).','Os socos alternam entre jab e direto, uma mão de cada vez.','Errar o soco ou deixar a bolinha passar tira de 1 a 3 segundos do tempo.','Socos Ótimo ou Perfeito aceleram o ritmo.','No fim, a nota do treino (0 a 10) define quanto de Força você ganha.']},
  corda:{t:'Pular corda',s:'vel',
    sum:'Pule a corda no tempo certo.',
    cel:['Toque em qualquer lugar da tela para pular'],pc:['Espaço ou Enter: pular'],
    steps:['Uma linha sobe e desce na barra quadriculada ao lado do lutador.','Pule quando a linha estiver sobre a parte verde. Quanto mais perto do meio do verde, melhor o pulo.','A corda chega aos pés junto com a linha, então o pulo acompanha a corda.','No Fácil, às vezes aparece um Duplo: duas partes verdes seguidas, um pulo em cada uma.','Errar o pulo tira de 1 a 3 segundos do tempo.','Pulos Ótimo ou Perfeito aceleram o ritmo, e sequências grandes dão bônus na nota.','No fim, a nota do treino (0 a 10) define quanto de Velocidade você ganha.']},
  corrida:{t:'Corrida na esteira',s:'res',
    sum:'Corra na esteira contra o treinador ou uma aluna da academia.',
    cel:['Toque alternando os lados esquerdo e direito da tela','Toque na garrafa de água quando ela aparecer'],pc:['A e D (ou ← e →): passadas','W, ↑ ou espaço: pegar a água'],
    steps:['Cada toque é uma passada: alterne esquerda e direita. Quanto mais rápido você alterna, mais rápido corre.','Tocar o mesmo lado duas vezes seguidas é um passo trocado e faz você perder velocidade.','Acima do seu ritmo confortável o fôlego cai. Sem fôlego, você fica lento por alguns segundos. O ritmo confortável cresce com a Resistência.','De vez em quando aparece uma garrafa de água no suporte da esteira: pegue para recuperar fôlego.','Cumpra os comandos da esteira: TIRO (acelere bastante), DESACELERA (fique na faixa verde) e SUBIDA (passadas longas, no compasso).','A meta é sorteada: chegar primeiro a uma distância ou correr mais num tempo, com base na sua Resistência.','A nota mistura os comandos cumpridos e o resultado da corrida, e define quanto de Resistência você ganha.']},
  esquiva:{t:'Treino de esquiva',s:'def',
    sum:'Esquive e defenda os golpes do treinador, em primeira pessoa.',
    cel:['Toque no lado oposto ao soco para esquivar','Botões Abaixar e Defender'],pc:['← e → (ou A e D): esquivar','↓ ou S: abaixar · Espaço: defender'],
    steps:['O treinador ataca você. Um "!" mostra de onde o golpe vem.','Soco vindo pela esquerda: esquive para a direita. Pela direita: esquive para a esquerda.','Gancho alto: abaixe.','Golpe com brilho azul: só defender resolve. Defender um golpe vermelho também vale, mas pontua menos.','No Difícil, cuidado com as fintas: o treinador ameaça e não bate.','Errar tira de 1 a 3 segundos do tempo. Acertos Ótimo ou Perfeito aceleram o ritmo.','No fim, a nota do treino (0 a 10) define quanto de Defesa você ganha.']}
};
const QT=[15,30,45,60],QTM={15:.6,30:1,45:1.25,60:1.45};
/* dificuldade: [nome, saco: tempo do círculo (ms), corda: tempo da linha atravessar a barra (ms), ganho, janela de acerto, metade da parte verde da corda, corrida: tempo do obstáculo cruzar a tela (ms), esquiva: tempo do golpe (ms)] */
const QD=[['Fácil',800,1100,1,1,.09,1600,1150],['Normal',620,1060,1.35,.85,.07,1300,920],['Difícil',480,900,1.75,.7,.058,1050,740]];
let Q=null,qMode='saco',mgPref={},archives=[],savesFrom='hub';
const pref=()=>{let p=mgPref[qMode];if(!p||typeof p!=='object')p=mgPref[qMode]={time:30,dif:1};
  if(!(p.dif>=0&&p.dif<QD.length))p.dif=1;if(!QTM[p.time])p.time=30;return p};
const cap=p=>4*QD[p.dif][3]*QTM[p.time];
const x1=v=>v.toFixed(1).replace('.',',')+'x';
const ROPE_DOWN=318;
const ICON_CEL='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.5 18.5h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const ICON_PC='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 21h8M12 17v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
let qHelp=false;
function drawQMenu(){
  const m=MG[qMode],p=pref();$('qte').classList.add('pre');
  $('qTime').textContent=p.time+'s';
  if(qHelp){$('qOv').innerHTML=`<div class="card qh"><h3>Como funciona</h3><span class="lbl">${m.t}</span><ol>${m.steps.map(t=>`<li>${t}</li>`).join('')}</ol><button class="btn main" data-qhelp="0">Voltar</button></div>`;$('qOv').hidden=false;return}
  const ctl=(ic,nm,a)=>`<div><span class="ci">${ic}</span><b>${nm}</b>${a.map(t=>`<span>${t}</span>`).join('')}</div>`;
  $('qOv').innerHTML=`<div class="card qm"><div class="qa"><h3>${m.t}</h3><p>${m.sum}</p>
    <div class="ctl2">${ctl(ICON_CEL,'Celular',m.cel)}${ctl(ICON_PC,'PC',m.pc)}</div>
    <button class="more" data-qhelp="1">Saiba mais</button></div>
    <div class="qb"><div class="opt"${qMode==='corrida'?' hidden':''}><span class="lbl">Tempo de treino</span><div class="chips">${QT.map(t=>`<button class="chip${p.time===t?' on':''}" data-qt="${t}">${t<60?t+'s':'1 min'}</button>`).join('')}</div></div>
    ${qMode==='corrida'?`<div class="opt"><span class="lbl">Meta</span><p style="margin:0;font-size:14px">Sorteada na hora (distância ou tempo), com base na sua Resistência</p></div>`:''}
    <div class="opt"><span class="lbl">Dificuldade</span><div class="chips">${QD.map((d,i)=>`<button class="chip${p.dif===i?' on':''}" data-qd="${i}">${d[0]}</button>`).join('')}</div></div>
    <p class="max">Ganho máximo: <b>+${Math.round(cap(p))} ${ST[m.s]}</b></p>
    <button class="btn main" id="qteGo">Começar</button>
    <button class="quick" id="qteQuick">Treino rápido, sem minigame (+1 ou +2 ${ST[m.s]})</button></div></div>`;
  $('qOv').hidden=false;
}
function drawQte(){
  if(Q&&Q.raf)cancelAnimationFrame(Q.raf);
  const m=MG[qMode];Q={state:'intro',m};qHelp=false;
  $('gym').dataset.mode=qMode;$('qTitle').textContent=m.t;$('qte').querySelector('.hud').style.display='';
  $('scene').innerHTML=cfg.bg?SCENES[qMode]:'';
  const c=game.char;
  $('qFig').innerHTML=qMode==='corda'?`<div class="p1">${fighter(c,'rope')}</div>`:qMode==='saco'?`<div class="p1">${fighter(c)}</div><div class="p2">${fighter(c,'punch')}</div><div class="p3">${fighter(c,'punchL')}</div>`:`<div class="p1">${fighter(c,'rope')}</div>`;
  $('qFig').style.transform='';$('qFig').className='qf';
  if(qMode==='saco')$('bag').append($('ball'),$('pow'));
  if(qMode==='corrida'){$('scene').innerHTML='';drawRun()}
  if(qMode==='esquiva'){$('scene').innerHTML='';drawDodge()}
  $('ball').hidden=true;Q.tg=null;drawZones();$('cur').style.bottom='0%';$('qTime').classList.remove('low');
  $('qHit').textContent=0;$('qMiss').textContent=0;$('qSpd').textContent='1,0x';$('qCombo').textContent=0;
  drawQMenu();
}
function qteBegin(){
  const now=performance.now(),p={...pref()},d=QD[p.dif];
  const sl=cfg.slow?1.25:1;
  Q={state:'run',m:MG[qMode],p,ws:d[4],dur:p.time*1000,pen:0,t0:now,res:[],hit:0,miss:0,side:0,combo:0,best:0};
  if(qMode==='saco'){Q.A0=d[1]*sl;Q.A=Q.A0;Q.next=now+600;Q.ball=null}
  else if(qMode==='corrida')runBegin(now,d,sl);
  else if(qMode==='esquiva')dodgeBegin(now,d,sl);
  else{Q.sw0=d[2]*sl;Q.sw=Q.sw0;Q.h=d[5];Q.pos=0;Q.dir=1;Q.lt=now;Q.cool=6;Q.tg=[];newRep(now,700)}
  $('qOv').hidden=true;$('qte').classList.remove('pre');
  Q.raf=requestAnimationFrame(qLoop);
}
function qLoop(now){
  if(!Q||Q.state!=='run')return;
  const D=Q.dur,rest=D-(now-Q.t0)-Q.pen;
  if(rest<=0)return qteEnd();
  const s=Math.ceil(rest/1000);
  setT($('qTime'),s+'s');$('qTime').classList.toggle('low',s<=5);
  ({saco:sacoTick,corda:ropeTick,corrida:runTick,esquiva:dodgeTick})[qMode](now);
  Q.raf=requestAnimationFrame(qLoop);
}
const re=(el,c)=>{el.classList.remove(c);requestAnimationFrame(()=>el.classList.add(c))};
/* nota de um toque: dt = diferença em ms para o momento certo */
function rate(dt){const r=RATE.find(x=>Math.abs(dt)<=x[0]*Q.ws);return r}
function feedback(msg,sub,col){const fb=$('fb');fb.innerHTML=`${msg}<small>${sub}</small>`;fb.style.color=col;re(fb,'on')}
function score(r,pen,msg,sub){
  Q.res.push(r?r[2]:0);
  if(r){Q.hit++;Q.combo++;Q.best=Math.max(Q.best,Q.combo)}else{Q.miss++;Q.combo=0}
  $('qHit').textContent=Q.hit;$('qMiss').textContent=Q.miss;$('qCombo').textContent=Q.combo;
  if(pen){Q.pen+=pen*1000;sub+=` · -${pen}s`;re($('qTime'),'hurt')}
  if(r)feedback(r[1],sub,r[3]);else feedback(msg,sub,'var(--bad)');
  sfx(r?r[2]:0);
}
const subOf=dt=>Math.abs(dt)<=RATE[0][0]*Q.ws?'No tempo exato':dt<0?'Um pouco cedo':'Um pouco atrasado';
const earlyPen=dt=>-dt<=500?1:2;

/* ----- saco de pancada ----- */
function sacoTick(now){
  if(!Q.ball&&now>=Q.next)spawn(now);
  const b=Q.ball;
  if(b){
    const p=(now-b.s)/b.A,W=WIN*Q.ws;
    $('aim').style.transform=`scale(${p<1?1+2.2*(1-p):Math.max(.55,1-.45*(now-b.T)/W)})`;
    $('aim').style.opacity=p<1?1:.6;
    if(now>b.T+W)sacoJudge(null,now);
  }
}
function spawn(now){
  const m=Q.m,x=m.zx[0]+Math.random()*m.zx[1],y=m.zy[0]+Math.random()*m.zy[1];
  const ball=$('ball');ball.style.left=x+'%';ball.style.top=y+'%';ball.hidden=false;
  Q.ball={s:now,A:Q.A,T:now+Q.A,x,y};
}
function sacoJudge(t,now){
  const b=Q.ball;if(!b)return;
  Q.ball=null;$('ball').hidden=true;Q.next=now+420;
  let r=null,pen=0,msg='Errou!',sub;
  if(t===null){sub='Não tocou';pen=3}
  else{const dt=t-b.T;
    if(dt<-WIN*Q.ws){pen=earlyPen(dt);sub=pen===1?'Um pouco cedo demais':'Muito cedo'}
    else{r=rate(dt);sub=subOf(dt)}}
  if(r&&r[2]>=85){Q.A=Math.max(Q.A*.94,Q.A0*.6,330*(cfg.slow?1.25:1));$('qSpd').textContent=x1(Q.A0/Q.A)}
  score(r,pen,msg,sub);
  if(t!==null)punch();
  if(r){swing(r[2]);const pw=$('pow');pw.style.left=b.x+'%';pw.style.top=b.y+'%';if(cfg.fx)re(pw,'on')}
}
let pT,swR;
function punch(){
  const f=$('qFig'),c=Q.side++%2?'punchL':'punch';
  f.classList.remove('punch','punchL');f.classList.add(c);
  clearTimeout(pT);pT=Timers.set('qte',()=>f.classList.remove('punch','punchL'),200);
}
function swing(q){
  const A=5+9*q/100,t0=performance.now(),el=$('bagSvg');cancelAnimationFrame(swR);
  const step=now=>{const t=(now-t0)/1000;
    if(t>1.8){el.style.transform='';return}
    el.style.transform=`rotate(${-A*Math.exp(-t*2.6)*Math.sin(t*10)}deg)`;swR=requestAnimationFrame(step)};
  swR=requestAnimationFrame(step);
}

/* ----- pular corda (barra de tempo) -----
   Uma linha sobe e desce na barra quadriculada (pos 0 = embaixo, 1 = em cima).
   Cada pulo tem uma parte verde. A corda dá uma volta e chega aos pés
   no instante em que a linha passa pelo meio do verde. */
/* ângulo da corda: 0 = nos pés (frente), π = em cima. A volta continua de onde estava a cada pulo novo */
function ropeAng(now){const t=Q.tg&&Q.tg[0];if(!t)return 0;const ph=Math.min(1,Math.max(0,(now-Q.rs)/Math.max(1,t.T-Q.rs)));const a0=Q.ra0||0;return a0+(2*Math.PI*(a0>=Math.PI?2:1)-a0)*ph}
function setRope(cy,front){const r=$('rope');if(!r)return;r.setAttribute('d',`M62 186Q100 ${cy} 138 186`);r.style.opacity=front?1:.35}
/* quanto a linha anda (em barras) até passar por c, e em que direção ela estará */
function reach(c,pos,dir,minD){
  let d,arr;
  if(dir>0){if(c>=pos){d=c-pos;arr=1}else{d=(1-pos)+(1-c);arr=-1}}
  else{if(c<=pos){d=pos-c;arr=-1}else{d=pos+c;arr=1}}
  while(d<minD){d+=arr>0?2*(1-c):2*c;arr=-arr}
  return{d,dir:arr};
}
function drawZones(){
  [0,1].forEach(i=>{const el=$('gz'+i),t=Q&&Q.tg&&Q.tg[i];el.hidden=!t;if(t){el.style.bottom=(t.c-Q.h)*100+'%';el.style.height=Q.h*200+'%'}});
  $('rbTag').hidden=!(Q&&Q.tg&&Q.tg.length>1);
}
function newRep(now,gap){
  const h=Q.h,minD=gap/Q.sw;
  /* trecho que a linha percorre durante o intervalo: o verde não pode nascer ali */
  let p=Q.pos,dr=Q.dir,left=minD,lo=p,hi=p;
  while(left>0){const room=dr>0?1-p:p,m=Math.min(room,left);p+=dr*m;left-=m;lo=Math.min(lo,p);hi=Math.max(hi,p);if(left>0)dr=-dr}
  let c=.5;
  for(let i=0;i<40;i++){c=h+.04+Math.random()*(1-2*h-.08);if(c+h<lo-.02||c-h>hi+.02)break}
  const r=reach(c,Q.pos,Q.dir,minD);
  Q.tg=[{c,T:now+r.d*Q.sw}];
  if(Q.p.dif===0&&Q.cool<=0&&Q.combo>=5&&Math.random()<.2){
    const off=2*h+.1+Math.random()*.15;let c2=c+r.dir*off;
    if(c2<h+.03||c2>1-h-.03)c2=c-r.dir*off;
    if(c2>=h+.03&&c2<=1-h-.03){Q.tg.push({c:c2,dbl:1});Q.cool=7}
  }else Q.cool--;
  Q.ra0=Q.raNow||0;Q.rs=now;Q.inside=false;drawZones();
}
/* Atraso entre o que a pessoa vê e o toque chegar (tela + toque): o toque é julgado
   pela posição da linha um pouco antes, que é o que ela estava vendo. */
const LAT=70,GRACE=130;
function advance(now){
  const dt=Math.max(0,now-(Q.lt||now));Q.lt=Math.max(Q.lt||now,now);
  Q.pos+=Q.dir*dt/Q.sw;
  while(Q.pos>1||Q.pos<0){if(Q.pos>1){Q.pos=2-Q.pos;Q.dir=-1}else{Q.pos=-Q.pos;Q.dir=1}}
  (Q.hist||(Q.hist=[])).push([Q.lt,Q.pos,Q.dir]);if(Q.hist.length>40)Q.hist.shift();
}
function posAt(t){
  const H=Q.hist;if(!H||!H.length)return[Q.pos,Q.dir];
  for(let i=H.length-1;i>0;i--){const a=H[i-1],b=H[i];
    if(t>=a[0]){if(a[2]!==b[2])return t-a[0]<b[0]-t?[a[1],a[2]]:[b[1],b[2]];const k=(t-a[0])/Math.max(1,b[0]-a[0]);return[a[1]+(b[1]-a[1])*k,b[2]]}}
  return[H[0][1],H[0][2]];
}
function ropeTick(now){
  advance(now);
  $('cur').style.bottom=Q.pos*100+'%';
  if(Q.js){const t=(now-Q.js)/Q.jd;$('qFig').style.transform=t<1?`translateY(${-Math.sin(Math.PI*t)*12}%)`:'';if(t>=1)Q.js=0}
  if(Q.trip){setRope(268,true);if(now>=Q.trip){Q.trip=0;$('qFig').style.transform='';newRep(now,450)}return}
  const t=Q.tg[0];if(!t)return;
  /* só conta como "não pulou" um pouco depois da linha sair do verde (dá tempo do toque chegar) */
  if(Math.abs(Q.pos-t.c)<=Q.h){Q.inside=true;Q.outAt=0}
  else if(Q.inside){if(!Q.outAt)Q.outAt=now;else if(now-Q.outAt>GRACE){ropeJudge(now);return}}
  const ang=ropeAng(now),m=((ang%(2*Math.PI))+2*Math.PI)%(2*Math.PI);Q.raNow=m;
  setRope(58+260*Math.cos(ang),m>=Math.PI||m<.02);
}
function ropeTap(now){
  if(Q.trip||!Q.tg||!Q.tg[0])return;
  advance(performance.now());
  const t=Q.tg[0],[pj,dj]=posAt(now-LAT),dist=Math.abs(pj-t.c),f=dist/Q.h;
  Q.js=performance.now();Q.jd=Math.min(380,Q.sw*.45);
  /* a borda do verde tem uma pequena folga invisível (até 25% a mais) que vale "Dá para melhorar" */
  if(f>1.25){const pen=dist-Q.h<=.12?1:2;score(null,pen,'Errou!',pen===1?'Quase no verde':'Fora do verde');trip(performance.now());return}
  const r=RATE[f<=.22?0:f<=.45?1:f<=.7?2:f<=1?3:4];
  if(r[2]>=85){Q.sw=Math.max(Q.sw*.96,Q.sw0*.65);$('qSpd').textContent=x1(Q.sw0/Q.sw)}
  score(r,0,'',f<=.22?'No meio do verde':(pj-t.c)*dj<0?'Um pouco cedo':'Um pouco atrasado');
  now=performance.now();Q.outAt=0;
  Q.tg.shift();
  if(Q.tg.length){const n=Q.tg[0],rr=reach(n.c,Q.pos,Q.dir,120/Q.sw);n.T=now+rr.d*Q.sw;Q.ra0=Q.raNow||0;Q.rs=now;Q.inside=false;drawZones()}
  else newRep(now,300);
}
function ropeJudge(now){score(null,3,'Errou!','Não pulou');trip(now)}
function trip(now){Q.trip=now+850;Q.raNow=0;Q.js=0;Q.tg=[];drawZones();$('qFig').style.transform='rotate(-6deg)'}
const vol=()=>(cfg.vol??80)/100;
function sfx(q){
  if(cfg.vib){try{navigator.vibrate&&navigator.vibrate(q?25:[10,40,10])}catch(e){}}
  if(!cfg.som||!vol())return;
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime,o=actx.createOscillator(),V=vol(),v=actx.createGain();
    if(q){o.type='sine';const f0=qMode==='corda'?420:150;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f0*.3,t+.14);v.gain.setValueAtTime((qMode==='corda'?.12:.35)*V,t)}
    else{o.type='triangle';o.frequency.setValueAtTime(300,t);o.frequency.exponentialRampToValueAtTime(120,t+.14);v.gain.setValueAtTime(.08*V,t)}
    v.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(v).connect(actx.destination);o.start();o.stop(t+.17);
    if(q===100){const o2=actx.createOscillator(),v2=actx.createGain();o2.frequency.value=1320;v2.gain.setValueAtTime(.05*V,t);v2.gain.exponentialRampToValueAtTime(.001,t+.25);o2.connect(v2).connect(actx.destination);o2.start(t);o2.stop(t+.26)}
  }catch(e){}
}


function qTap(ts){
  if(!Q||Q.state!=='run')return;const n=ts||performance.now();
  if(qMode==='corda')return ropeTap(n);
  if(Q.ball)sacoJudge(n,n);
}
const evT=e=>{const t=e.timeStamp,n=performance.now();return t>0&&t<=n+5&&n-t<500?t:n};
function act(kind,t){if(!Q||Q.state!=='run')return;dodgeAct(kind,t)}
$('qte').addEventListener('pointerdown',e=>{
  if(!Q||Q.state!=='run')return;
  const ab=e.target.closest('[data-act]');
  if(ab){e.preventDefault();ab.classList.add('on');Timers.set('qte',()=>ab.classList.remove('on'),150);return act(ab.dataset.act,evT(e))}
  if(e.target.closest('button'))return;
  if(qMode==='corrida'){e.preventDefault();const r=$('runCv').getBoundingClientRect(),sd=e.clientX<r.left+r.width/2?'L':'R';Q._tap=[e.clientX-r.left,e.clientY-r.top];runStep(sd,evT(e));Q._tap=null;return}
  if(qMode==='esquiva'){e.preventDefault();const r=$('fpW').getBoundingClientRect();return act(e.clientX<r.left+r.width/2?'dl':'dr',evT(e))}
  if(qMode==='corda'){e.preventDefault();return qTap(evT(e))}
  if(!Q.ball)return;
  const r=$('ball').getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
  if(Math.hypot(dx,dy)<=r.width/2+24*GZ){e.preventDefault();qTap(evT(e))}
});
addEventListener('keydown',e=>{
  if(scr!=='qte'||!Q||Q.state!=='run'||e.repeat)return;
  const c=e.code,t=evT(e);
  if(qMode==='corrida'){const k={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R'}[c];if(k){e.preventDefault();runStep(k,t)}else if(c==='KeyW'||c==='ArrowUp'||c==='Space'){e.preventDefault();const T=Q.tm;if(T&&T.water){Q._tap=[T.water.x,T.water.y];runStep('W',t);Q._tap=null}}return}
  if(qMode==='esquiva'){const k={ArrowLeft:'dl',KeyA:'dl',ArrowRight:'dr',KeyD:'dr',ArrowDown:'duck',KeyS:'duck',Space:'block'}[c];if(k){e.preventDefault();act(k,t)}return}
  if(c==='Space'||c==='Enter'){e.preventDefault();qTap(t)}
});
function qteEnd(){
  cancelAnimationFrame(Q.raf);
  Q.state='done';Q.ball=null;$('ball').hidden=true;if(Q.tg){Q.tg=[];drawZones()}
  if(qMode==='corda'){setRope(ROPE_DOWN,true);$('qFig').style.transform=''}
  if(qMode==='corrida'){$('tmEvt').style.display='none';$('tmGauge').style.display='none';resetBeat()}
  if(qMode==='esquiva'){$('atk').style.display='none';$('fpV').style.transform='';$('fpHint').style.display='none';$('coach').style.transform=''}
  $('qTime').textContent='0s';
  const n=Q.res.length,base=n?Q.res.reduce((a,b)=>a+b,0)/n/10:0;
  const RR=qMode==='corrida'?runResult():null;
  const bonus=qMode==='corda'?Math.min(1,Math.max(0,(Q.best-10)*.1)):0,g=RR?RR.g:Math.min(10,base+bonus);
  const gain=g<1?0:Math.max(1,Math.round(g/10*cap(RR?{...Q.p,time:30}:Q.p))),st=Q.m.s;
  /* treinador: +5% por estrela; a parte quebrada fica guardada e vira ponto quando somar 1 */
  let extra=0;if(gain&&game.staff&&game.staff.treinador){const c=(game.carry||0)+gain*.05*game.staff.treinador.q;extra=Math.floor(c);game.carry=c-extra}
  game.stats[st]+=gain+extra;game.day++;persist();
  const cnt=RR?[['Resultado',RR.win?'Venceu':'Perdeu'],['Meta',Q.tm.goal.km?kmF(Q.tm.goal.km)+' km':Q.tm.goal.s+'s'],['Sua distância',kmF(Q.tm.km)+' km'],[Q.tm.rname,kmF(Q.tm.rkm)+' km'],['Comandos cumpridos',Math.round(RR.ev)+'%'],['Águas',Q.tm.waters],['Passos trocados',Q.tm.wrong]]:RATE.map(r=>[r[1].replace('!',''),Q.res.filter(v=>v===r[2]).length]).concat([['Erros',Q.miss],['Melhor sequência',Q.best]]);
  $('qOv').innerHTML=`<div class="card qm"><div class="qa"><span class="lbl">Nota do treino · ${RR?(RR.win?'Vitória':'Derrota'):Q.p.time+'s'} · ${QD[Q.p.dif][0]}</span><div class="grade">${nota(g)}</div>
    ${bonus?`<span class="lbl">inclui bônus de sequência +${nota(bonus)}</span>`:''}
    <div class="gain" style="color:${gain?'var(--acc)':'var(--soft)'}">${gain?`+${gain+extra} ${ST[st]}${extra?` <small>(+${extra} do treinador)</small>`:''}`:`Sem ganho de ${ST[st]}`}</div>
    <button class="btn main" id="qteDone">Continuar</button></div>
    <div class="qb"><div class="rates">${cnt.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')}</div></div></div>`;
  $('qOv').hidden=false;
}
function qResume(){
  if(!Q||Q.state!=='pause')return;const d=performance.now()-Q.pa;
  Q.t0+=d;if(Q.next)Q.next+=d;if(Q.ball){Q.ball.s+=d;Q.ball.T+=d}
  if(Q.tg){Q.lt+=d;Q.rs+=d;Q.tg.forEach(t=>{if(t.T)t.T+=d});if(Q.trip)Q.trip+=d;if(Q.js)Q.js+=d}
  if(Q.tm&&qMode==='corrida'){const T=Q.tm;T.lt+=d;['lastT','tired','nextEvt','nextWater'].forEach(k=>{if(T[k])T[k]+=d});if(T.evt){T.evt.start+=d;T.evt.end+=d}if(T.water)T.water.until+=d}
  if(qMode==='esquiva'&&Q.att){Q.att.s+=d;Q.att.T+=d}
  Q.state='run';Q.raf=requestAnimationFrame(qLoop);
}
/* sai do treino: para o loop, cancela timers e devolve a tela ao estado inicial */
function leaveQte(){
  if(Q)cancelAnimationFrame(Q.raf);
  Timers.clear('qte');cancelAnimationFrame(swR);
  resetBeat();
  const atk=$('atk');if(atk){atk.style.display='none';atk.innerHTML=''}
  const bang=$('bang');if(bang)bang.style.display='none';
  const v=$('fpV');if(v)v.style.transform='';
  Q=null;
}
function qteLeave(){leaveQte();go('treino')}
