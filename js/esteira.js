/* Treino: corrida na esteira contra um rival (Resistência) */
/* ===== Corrida na esteira contra um rival (Resistência) =====
   Passadas: toques alternando os lados da tela. A velocidade vem da cadência.
   Fôlego cai acima do ritmo confortável (que cresce com a Resistência); água recupera.
   A esteira pede comandos: TIRO, DESACELERA e SUBIDA (passadas longas, ritmo lento). */
const KM_K=8; /* a distância anda 8x mais rápido que na vida real, para a corrida caber em menos de 1 minuto */
const RIVALS=[{n:'Treinador',look:COACH_LOOK()},{n:'Carla',aluna:1},{n:'Bia',aluna:1},{n:'Júlia',aluna:1}];
function COACH_LOOK(){return{skin:3,hair:0,hairC:0,beard:3,eyes:0,shorts:2,gloves:0,shirt:'#1f1f22'}}
const EVT={tiro:{t:'TIRO!',s:'Acelere ao máximo',col:'var(--bad)'},desacelera:{t:'DESACELERA',s:'Diminua o ritmo e recupere',col:'var(--info)'},subida:{t:'SUBIDA',s:'Passadas longas: siga o compasso',col:'#ffc93c'}};
const vComf=()=>9+game.stats.res*.12;
const kmF=v=>v.toFixed(2).replace('.',',');
function rcv(){const c=$('runCv');if(!c)return null;const w=c.clientWidth,h=c.clientHeight,d=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return{x,w,h}}
function rrc(x,a,b,w,h,r,fill,st){x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h);if(fill){x.fillStyle=fill;x.fill()}if(st!==0)x.stroke()}
/* corredor de perfil (para a direita), no mesmo traço do lutador. u = altura de referência em px; pés no ponto (0,0) */
function sideRunner(x,u,ph,look,tired){
  const P=runPose(ph,tired),low=Math.max(P.legF[1][1],P.legB[1][1])+12,k=u*1.15/240;
  x.save();x.scale(k,k);x.translate(-100,-low);opsCanvas(x,sideOps(look,P));x.restore();
}
function treadmill(x,X,Y,L,off,inc,label,me){
  x.save();x.translate(X,Y);x.rotate(-inc);
  x.lineWidth=Math.max(2,L*.005);x.strokeStyle='#2a0507';
  rrc(x,0,-L*.03,L,L*.07,L*.03,'#26262b');
  x.save();x.beginPath();x.rect(L*.03,-L*.03,L*.9,L*.035);x.clip();x.fillStyle='#111';x.fillRect(L*.03,-L*.03,L*.9,L*.035);
  x.fillStyle='#3a3a40';for(let i=0;i<11;i++){const px=L*.01+((i*L*.92/11-off)%(L*.92)+L*.92)%(L*.92);x.fillRect(px,-L*.03,L*.02,L*.035)}x.restore();
  x.strokeStyle='#1d1d22';x.lineWidth=L*.025;x.beginPath();x.moveTo(L*.92,-L*.01);x.lineTo(L*.86,-L*.55);x.stroke();
  x.lineWidth=Math.max(2,L*.005);x.strokeStyle='#2a0507';rrc(x,L*.67,-L*.72,L*.39,L*.17,L*.025,'#1f1f22');
  x.fillStyle=me?'#7ee787':'#8ecbff';x.font=`400 ${Math.round(L*.064)}px "Russo One",Impact,sans-serif`;x.textAlign='center';x.fillText(label,L*.865,-L*.612);
  x.strokeStyle='#1d1d22';x.lineWidth=L*.014;x.beginPath();x.moveTo(L*.63,-L*.42);x.lineTo(L*.86,-L*.47);x.stroke();
  x.restore();
}
/* fundo parado (parede, janela, luz e chão): desenhado uma vez numa imagem guardada e só refeito quando a tela muda de tamanho */
let TBG=null;
function treadBg(W,H){
  const d=Math.min(2,devicePixelRatio||1),key=W+'x'+H+'x'+d;if(TBG&&TBG.key===key)return TBG.c;
  const c=document.createElement('canvas');c.width=Math.round(W*d);c.height=Math.round(H*d);const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3d0910');g.addColorStop(.7,'#5a0e16');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='#6e2a33';x.fillRect(W*.05,H*.08,W*.9,H*.36);x.strokeStyle='#2e0711';x.lineWidth=6;x.strokeRect(W*.05,H*.08,W*.9,H*.36);
  x.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<5;i++){x.beginPath();x.moveTo(W*(.12+i*.2),H*.44);x.lineTo(W*(.2+i*.2),H*.08);x.lineTo(W*(.24+i*.2),H*.08);x.lineTo(W*(.16+i*.2),H*.44);x.fill()}
  x.fillStyle='#2f0710';x.fillRect(0,H*.62,W,H*.38);x.fillStyle='#280610';x.fillRect(0,H*.62,W,4);
  TBG={key,c};return c;
}
function drawTread(now){
  const R=rcv();if(!R)return;const x=R.x,W=R.w,H=R.h;
  x.drawImage(treadBg(W,H),0,0,W,H);
  const T=Q.tm||{},wd=W>H;
  /* o corredor manda na proporção: deitado/PC ele usa metade da altura da tela e a esteira tem 1,3x o tamanho dele; em pé a largura limita */
  const L=wd?Math.min(H*.5,W*.26)*1.3:Math.min(W*.9,H*1.05),u=wd?L/1.3:Math.min(H*.36,L*.7);
  const inc=T.evt&&T.evt.k==='subida'&&now<T.evt.end?.09:0;
  /* esteira do rival (atrás) */
  /* deitado: as duas esteiras lado a lado, no meio da tela, sem passar por baixo do placar (que fica à esquerda) */
  const L2=L*.74,span=L*1.1+L2*1.06,hudR=Math.min(320*GZ,W*.34)+12*GZ;
  const X1=wd?Math.max(6,Math.min(Math.max((W-span)/2,hudR-L*.1),W-8-span)):Math.max(6,W*.5-L*.58),X2=wd?X1+L*1.1:Math.min(W*.5-L2*.25,W-6-L2*1.06),Y2=H*(wd?.62:.655);
  treadmill(x,X2,Y2,L2,(T.rbelt||0)*.74,inc,(T.rv||0).toFixed(1)+' km/h',0);
  x.save();x.translate(X2+L2*.42,Y2-L2*.03-Math.sin(inc)*L2*.42);x.rotate(-inc);sideRunner(x,u*.74,T.rph||0,T.rlook||COACH_LOOK(),0);x.restore();
  /* nome do rival; em pé ele some durante os comandos (os botões ficam nesse lugar e o placar já mostra o nome) */
  if(wd||!(T.evt&&now<T.evt.end)){x.fillStyle='rgba(30,2,5,.75)';const nm=T.rname||'';x.font=`400 ${Math.max(12,Math.round(u*.11))}px "Russo One",Impact,sans-serif`;x.textAlign='center';
  const tw=x.measureText(nm).width+16,nx=X2+L2*.42,ny=Y2-u*.92;x.beginPath();x.roundRect?x.roundRect(nx-tw/2,ny-u*.16,tw,u*.16,6):x.rect(nx-tw/2,ny-u*.16,tw,u*.16);x.fill();x.fillStyle='#8ecbff';x.fillText(nm,nx,ny-u*.043);}
  /* sua esteira (frente) */
  const Y1=H*.9;
  treadmill(x,X1,Y1,L,T.belt||0,inc,(T.v||0).toFixed(1)+' km/h',1);
  x.save();x.translate(X1+L*.42,Y1-L*.03-Math.sin(inc)*L*.42);x.rotate(-inc);sideRunner(x,u,T.ph||0,T.look||{...game.char,shirt:null},now<(T.tired||0));
  /* toque: uma poeirinha sai do pé que pisou (desenhada junto com a cena, quase sem custo) */
  if(T.puffs&&T.puffs.length){T.puffs=T.puffs.filter(p=>now-p<260);x.fillStyle='#e8e1d4';
    for(const p of T.puffs){const k=(now-p)/260;x.globalAlpha=.45*(1-k);x.beginPath();x.arc(-u*(.05+k*.16),-u*.02,u*(.025+k*.05),0,7);x.arc(u*(.04+k*.12),-u*.015,u*(.02+k*.04),0,7);x.fill()}
    x.globalAlpha=1}
  x.restore();
  /* garrafa de água no suporte */
  if(T.water&&now<T.water.until){const bx=X1+L*.78,by=Y1-L*.47-Math.sin(inc)*L*.78;T.water.x=bx;T.water.y=by;T.water.r=Math.max(70,L*.15);
    x.save();x.globalAlpha=.35+.25*Math.sin(now/90);x.fillStyle='#8ecbff';x.beginPath();x.arc(bx,by,L*.075,0,7);x.fill();x.restore();
    x.lineWidth=2;x.strokeStyle='#2a0507';rrc(x,bx-L*.022,by-L*.05,L*.044,L*.1,L*.012,'#3b82f6');rrc(x,bx-L*.014,by-L*.068,L*.028,L*.022,3,'#e8e1d4')}
  /* subida: indicador pequeno do pé no compasso */
  const bt=inc?((Math.floor((now-T.evt.start)/T.beat)%2)?'R':'L'):'',on=inc&&((now-T.evt.start)%T.beat)<T.beat*.45,st=inc?(on?bt:'-'):'';
  if(T.zs!==st){T.zs=st;$('tmBeat').style.display=inc?'flex':'none';$('tmbL').classList.toggle('on',st==='L');$('tmbR').classList.toggle('on',st==='R')}
}
function tmHud(now){
  const T=Q.tm,goal=T.goal;
  setT($('tmGoal'),goal.km?`Meta: ${kmF(goal.km)} km`:`Meta: correr mais em ${goal.s}s`);
  const ref=goal.km||Math.max(T.km,T.rkm,.05);
  setS($('tmMe'),T.km/ref);setS($('tmRiv'),T.rkm/ref);
  setT($('tmMeT'),kmF(T.km)+' km');setT($('tmRivT'),kmF(T.rkm)+' km');setT($('tmRivN'),T.rname);
  setS($('tmSt'),T.st/100);$('tmSt').classList.toggle('low',T.st<25);
  const e=T.evt&&now<T.evt.end?T.evt:null,G=$('tmGauge');
  G.style.display=e&&e.k!=='subida'?'block':'none';
  if(e&&e.k!=='subida'){const z=e.k==='tiro'?[vComf()+4,24]:[5,9];$('tmZone').style.left=z[0]/24*100+'%';$('tmZone').style.width=(z[1]-z[0])/24*100+'%';$('tmNeedle').style.left=Math.min(100,T.v/24*100)+'%'}
}
function drawRun(){
  $('ctl').innerHTML='';$('qte').querySelector('.hud').style.display='none';
  Q.tm={v:0,ph:0,rph:0,belt:0,rbelt:0,km:0,rkm:0,st:100,rname:'',rlook:COACH_LOOK(),goal:{km:1}};
  requestAnimationFrame(()=>{if(Q&&Q.tm)drawTread(performance.now())});
}
function runBegin(now,d,sl){
  const res=game.stats.res,r=RIVALS[Math.random()<.45?0:1+rnd(3)];
  const goal=Math.random()<.55?{km:Math.round((0.8+res*.01)*(.9+Math.random()*.25)*20)/20}:{s:Math.round((28+res*.4)*(.9+Math.random()*.25)/5)*5};
  const look=r.aluna?{skin:rnd(SK.length),hair:9,hairC:rnd(5),beard:0,eyes:rnd(EY.length),shorts:rnd(CL.length),gloves:0,shirt:pal2[rnd(pal2.length)],aluna:1}:COACH_LOOK();
  Q.tm={v:0,cad:0,last:null,lastT:0,steps:0,ph:0,rph:0,belt:0,rbelt:0,km:0,rkm:0,st:100,tired:0,
    rname:r.aluna?r.n+' (aluna)':r.n,rlook:look,rbase:[10.5,12.5,14.5][Q.p.dif]*(.95+Math.random()*.1),rv:0,
    goal,look:{...game.char,shirt:null},evt:null,nextEvt:now+4000,water:null,nextWater:now+7000+rnd(3000),evRes:[],waters:0,wrong:0,beat:1000/1.7,lt:now,done:null};
  Q.dur=goal.s?goal.s*1000:120000;
  $('tmVs').textContent=`Você x ${Q.tm.rname}`;resetBeat();
}
const pal2=['#e63946','#7c3aed','#0ea5b7','#f59e0b','#16a34a'];
function runTick(now){
  const T=Q.tm,dt=Math.min(.05,(now-T.lt)/1000);T.lt=now;
  /* velocidade pela cadência */
  if(now-T.lastT>700)T.cad*=Math.max(0,1-dt*2.2);
  const e=T.evt&&now<T.evt.end?T.evt:null;
  let tv=Math.min(24,T.cad>.3?2+T.cad*2.5:0);if(e&&e.k==='subida')tv*=.75;if(now<T.tired)tv=Math.min(tv,6);
  T.v+=(tv-T.v)*Math.min(1,dt*4);
  /* fôlego */
  const vc=vComf();T.st=Math.max(0,Math.min(100,T.st+(T.v>vc?-(T.v-vc)*1.6:(vc-T.v)*1.1+2)*dt));
  if(T.st<=0&&now>=T.tired){T.tired=now+3000;Q.miss++;Q.combo=0;feedback('Sem fôlego!','Diminua um pouco o ritmo','var(--bad)');sfx(0)}
  /* rival */
  let rt=T.rbase*(e?{tiro:1.3,desacelera:.62,subida:.8}[e.k]:1)*(1+Math.sin(now/1700)*.04);T.rv+=(rt-T.rv)*Math.min(1,dt*2);
  T.km+=T.v/3600*dt*KM_K;T.rkm+=T.rv/3600*dt*KM_K;
  T.belt+=T.v*dt*12;T.rbelt+=T.rv*dt*12;T.rph+=T.rv*dt*.55;
  T.ph=T.steps*Math.PI+Math.min(1,(now-T.lastT)/Math.max(120,T.int||400))*Math.PI*(T.cad>.3?1:0);
  /* comandos da esteira */
  if(e){const inZone=e.k==='tiro'?T.v>=vc+4:e.k==='desacelera'?T.v>=5&&T.v<=9:T.cad>=1.3&&T.cad<=2.2&&T.v>2;if(inZone)e.inz+=dt;e.tot+=dt}
  if(T.evt&&now>=T.evt.end&&!T.evt.scored){T.evt.scored=1;const f=T.evt.inz/Math.max(.1,T.evt.tot),r=f>=.9?RATE[0]:f>=.75?RATE[1]:f>=.55?RATE[2]:f>=.35?RATE[3]:f>=.15?RATE[4]:null;
    T.evRes.push(r?r[2]:0);Q.res.push(r?r[2]:0);if(r){Q.hit++;Q.combo++;Q.best=Math.max(Q.best,Q.combo);feedback(r[1],`${EVT[T.evt.k].t.replace('!','')}: ${Math.round(f*100)}% no ritmo pedido`,r[3]);sfx(r[2])}else{Q.miss++;Q.combo=0;feedback('Não cumpriu',EVT[T.evt.k].t.replace('!',''),'#ff6b6b');sfx(0)}
    $('tmEvt').style.display='none';T.nextEvt=now+3000+rnd(2500)}
  if(!e&&(!T.evt||T.evt.scored)&&now>=T.nextEvt){const ks=Object.keys(EVT),k=ks[rnd(ks.length)],dur=k==='subida'?5000:4000;
    T.evt={k,start:now,end:now+dur,inz:0,tot:0};const b=$('tmEvt');b.innerHTML=`${EVT[k].t}<small>${EVT[k].s}</small>`;b.style.color=EVT[k].col;b.style.display='block';re(b,'pop2x')}
  /* água */
  if(!T.water&&now>=T.nextWater&&T.st<92){T.water={until:now+1800}}
  if(T.water&&now>=T.water.until){T.water=null;T.nextWater=now+8000+rnd(4000)}
  /* fim da corrida */
  const G=T.goal;
  if(!T.done&&G.km&&(T.km>=G.km||T.rkm>=G.km)){T.done={win:T.km>=G.km&&T.km>=T.rkm};drawTread(now);tmHud(now);return qteEnd()}
  if(!T.done&&!G.km&&now-Q.t0-Q.pen>=G.s*1000-30){T.done={win:T.km>T.rkm}}
  if(G.km)$('qTime').textContent=Math.floor((now-Q.t0)/1000)+'s';
  drawTread(now);tmHud(now);
}
function resetBeat(){const b=$('tmBeat');if(b)b.style.display='none';['tmbL','tmbR'].forEach(i=>{const e=$(i);if(e)e.classList.remove('on')})}
function runStep(side,t){
  const T=Q.tm;if(!T)return;
  if(T.water&&Q._tap){const d=Math.hypot(Q._tap[0]-T.water.x,Q._tap[1]-T.water.y);if(d<(T.water.r||70)){T.st=Math.min(100,T.st+35);T.waters++;T.water=null;T.nextWater=performance.now()+8000+rnd(4000);feedback('Hidratou!','+35 de fôlego','#8ecbff');sfx(70);return 'water'}}
  if(T.last===side){T.wrong++;Q.miss++;Q.combo=0;T.cad*=.8;feedback('Passo trocado!','Alterne esquerda e direita','var(--bad)');sfx(0);return 'bad'}
  const iv=(t-T.lastT)/1000;if(T.lastT&&iv>.07&&iv<1.3){const c=1/iv;T.cad=T.cad?T.cad*.6+c*.4:c;T.int=iv*1000}
  T.last=side;T.lastT=t;T.steps++;(T.puffs||(T.puffs=[])).push(performance.now());if(T.puffs.length>3)T.puffs.shift();return 'ok';
}
function runResult(){
  const T=Q.tm,win=T.done?T.done.win:T.km>T.rkm;
  const ev=T.evRes.length?T.evRes.reduce((a,b)=>a+b,0)/T.evRes.length:60;
  const race=win?100:Math.min(1,T.km/Math.max(.01,T.rkm))*70;
  return{win,g:Math.min(10,ev*.055+race*.045),ev};
}
