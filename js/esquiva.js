/* Treino: esquiva em primeira pessoa (Defesa) */
/* ===== Treino de esquiva em primeira pessoa (Defesa) ===== */
const COACH={first:'',last:'',skin:3,hair:0,hairC:0,beard:3,eyes:0,shorts:2,gloves:0};
const AT={L:{n:'Soco pela esquerda',ok:'dr',hint:'Esquive →',col:'#ff4d4d'},R:{n:'Soco pela direita',ok:'dl',hint:'← Esquive',col:'#ff4d4d'},
  H:{n:'Gancho alto',ok:'duck',hint:'Abaixe ↓',col:'#ff4d4d'},B:{n:'Golpe azul',ok:'block',hint:'Defenda',col:'#3b82f6'}};
function fpGlove(c){const s=SK[c.skin]||SK[0],g=CL[c.gloves]||CL[0];
  return `<svg viewBox="0 0 100 130"><path d="M38 130L46 70H78L86 130Z" fill="${s}" stroke="#2a0507" stroke-width="4"/><rect x="38" y="62" width="46" height="20" rx="6" fill="#f4f4f4" stroke="#2a0507" stroke-width="4"/><circle cx="60" cy="40" r="36" fill="${g}" stroke="#2a0507" stroke-width="4"/><path d="M40 26Q56 14 74 24" fill="none" stroke="#fff" stroke-width="5" opacity=".4"/></svg>`}
const RINGSIDE=`<rect width="2400" height="800" fill="#1a0306"/>
  <defs><pattern id="tij2" width="120" height="60" patternUnits="userSpaceOnUse"><rect width="120" height="60" fill="#4e0a10"/><path d="M0 0.5H120M0 30.5H120M60 0V30M0 30V60M120 30V60" stroke="#40080d" stroke-width="3"/></pattern></defs>
  <rect width="2400" height="560" fill="url(#tij2)"/>
  ${[500,1050,1600].map(x=>`<rect x="${x}" y="60" width="260" height="150" rx="6" fill="#7e2a2c"/><path d="M${x+130} 60V210M${x} 135H${x+260}" stroke="#40080d" stroke-width="8"/>`).join('')}
  <polygon points="1080,0 1320,0 1520,560 880,560" fill="#fff" opacity=".05"/>
  ${sil(420,560,1.2,'rosca')}${sil(1950,560,1.15,'guarda')}
  <rect x="560" y="250" width="22" height="330" fill="#1d1d22"/><rect x="1818" y="250" width="22" height="330" fill="#1d1d22"/>
  <rect x="554" y="246" width="34" height="56" rx="6" fill="#c81d25"/><rect x="1812" y="246" width="34" height="56" rx="6" fill="#1d4ed8"/>
  ${[330,400,470].map((y,i)=>`<path d="M570 ${y}H1830" stroke="${i===1?'#c81d25':'#e8e1d4'}" stroke-width="9" opacity=".7"/>`).join('')}
  ${[[330,300],[400,380],[470,460]].map(([a,b],i)=>`<path d="M570 ${a}L120 ${b+160}M1830 ${a}L2280 ${b+160}" stroke="${i===1?'#c81d25':'#e8e1d4'}" stroke-width="11" opacity=".7"/>`).join('')}
  <polygon points="560,560 1840,560 2400,800 0,800" fill="#3b4a63"/><ellipse cx="1200" cy="690" rx="420" ry="70" fill="#46587a"/>`;
function drawDodge(){
  $('fpScene').innerHTML=cfg.bg?RINGSIDE:'<rect width="2400" height="800" fill="#1a0306"/>';
  $('coach').innerHTML=`<div class="cg">${fighter(COACH)}</div><div class="cl">${fighter(COACH,'onlyR')}</div><div class="cr">${fighter(COACH,'onlyL')}</div>`;$('coach').style.transform='';$('coach').dataset.p='g';
  $('atk').innerHTML='';$('atk').style.display='none';$('bang').style.display='none';
  $('pgL').innerHTML=fpGlove(game.char);$('pgR').innerHTML=fpGlove(game.char);
  $('fpV').style.transform='';$('fpW').classList.remove('blk');$('fpHint').style.display='none';
  $('ctl').innerHTML=`<div class="cmid"><button data-act="duck" aria-label="Abaixar">Abaixar ↓</button><button data-act="block" aria-label="Defender">Defender</button></div>`;
}
addEventListener('resize',()=>{if(Q)Q.geo=null});
function dodgeBegin(now,d,sl){Q.ew0=d[7]*sl;Q.ew=Q.ew0;Q.att=null;Q.next=now+1000;Q.mv=null}
function newAttack(now){
  const pool=['L','R','L','R','H','B'];let k=pool[rnd(pool.length)];
  const feint=Q.p.dif===2&&Math.random()<.15;
  if(!Q.geo){const w=$('fpW');Q.geo={FW:w.clientWidth,FH:w.clientHeight}}
  const{FW,FH}=Q.geo,vr={width:FW*1.12,height:FH*1.12},ch=vr.height*.96,cr={height:ch,width:ch*200/262,top:vr.height*.34};cr.left=vr.width/2-cr.width/2;
  /* lado 0 = braço do treinador à esquerda da tela; lado 1 = à direita */
  const side=k==='R'?1:k==='L'||k==='H'?0:Math.random()<.5?0:1;
  const X=u=>cr.left+cr.width*u/200,Y=v=>cr.top+cr.height*v/262;
  const tgt={L:[38,44],R:[62,44],H:[47,33],B:[50,46]}[k];
  /* em tela larga as distâncias seguem o tamanho do treinador (U), não a largura da tela: senão o braço se solta do corpo */
  const U=Math.min(vr.width,cr.width),bx=FW/2+(tgt[0]-50)/100*Math.min(FW,FH*2.1);
  const tx=FW*.06+bx,ty=FH*.06+FH*tgt[1]/100;
  const gx=X(side?124:76),gy=Y(106),out=side?1:-1;
  Q.att={k,feint,side,s:now,T:now+Q.ew,done:0,res:null,vw:vr.width,vh:vr.height,
    sx:X(side?134:66),sy:Y(98),gx,gy,px:gx+out*U*(k==='H'?.14:.05),py:gy-vr.height*.03,tx,ty,
    r0:cr.height*16/262,w0:cr.height*18/262,
    U,cw:cr.width,cx:vr.width/2,cb:cr.top+cr.height,wide:clamp((1-cr.width/vr.width)/.3,0,1)};
  const A=$('atk');A.setAttribute('viewBox',`0 0 ${vr.width} ${vr.height}`);
  const sh='<polygon/><polygon/><circle/><circle/>',O='#2a0507';
  A.innerHTML=`<g class="ao" fill="${O}" stroke="${O}" stroke-linejoin="round">${sh}</g><g class="af" fill="${SK[COACH.skin]}">${sh}</g><path class="aln" fill="none" stroke="${O}" opacity=".25" stroke-linecap="round"/><circle class="acf" fill="#f4f4f4" stroke="${O}"/><circle class="agl" fill="${CL[COACH.gloves]}" stroke="${O}"/><path class="ahl" fill="none" stroke="#fff" opacity=".45" stroke-linecap="round"/>`;
  Q.atkEl={ao:[...A.querySelector('.ao').children],af:[...A.querySelector('.af').children],aog:A.querySelector('.ao'),ln:A.querySelector('.aln'),cf:A.querySelector('.acf'),gl:A.querySelector('.agl'),hl:A.querySelector('.ahl')};
  A.style.display='block';
  $('coach').dataset.p=side?'r':'l';
  $('coach').style.transition='none';
  const b=$('bang');b.style.left=bx+'px';b.style.top=tgt[1]+'%';b.style.color=AT[k].col;b.style.display='block';
  if(Q.p.dif===0){$('fpHint').textContent=AT[k].hint;$('fpHint').style.display='block'}
}
/* desenha o braço (ombro, cotovelo, antebraço) e a luva do treinador indo até o rosto.
   Quanto mais perto, maior a luva e mais o ombro se aproxima da câmera (vai para o canto), para o braço continuar aparecendo. */
const ease={out:k=>1-(1-k)*(1-k),inq:k=>k*k*k*.35+k*k*.65,io:k=>k<.5?2*k*k:1-2*(1-k)*(1-k)};
function drawPunch(a,now){
  const t1=a.s+(a.T-a.s)*.5,L=(p,q,k)=>p+(q-p)*k;
  let x,y,pe=0,end=false;
  if(now<t1){const e=ease.out((now-a.s)/(t1-a.s));x=L(a.gx,a.px,e);y=L(a.gy,a.py,e)}
  else if(a.feint){const k=ease.io(Math.min(1,(now-t1)/((a.T-t1)*.8)));pe=.18*Math.sin(k*Math.PI);x=L(a.px,a.gx,k);y=L(a.py,a.gy,k)-a.vh*.03*pe;end=k>=1}
  else if(now<=a.T){const e=ease.inq((now-t1)/(a.T-t1));pe=e;
    if(a.k==='H'){const cx=a.cx+(a.side?1:-1)*Math.min(a.vw*.48,a.cw*.55),cy=a.ty+a.vh*.04,m=1-e;x=m*m*a.px+2*m*e*cx+e*e*a.tx;y=m*m*a.py+2*m*e*cy+e*e*a.ty}
    else{x=L(a.px,a.tx,e);y=L(a.py,a.ty,e)}}
  else{const u=(now-a.T)/340,dodged=a.res&&a.res!=='hit'&&a.res!=='block';
    let ox=a.tx,oy=a.ty,op=1;
    if(dodged){const dx=a.tx-a.px,dy=a.ty-a.py,n=Math.hypot(dx,dy)||1,o=ease.out(Math.min(1,u/.4))*a.U*.25;ox+=dx/n*o;oy+=dy/n*o;op=1+.15*Math.min(1,u/.4)}
    if(u<.3){x=ox;y=oy;pe=op}else{const k=ease.io(Math.min(1,(u-.3)/.7));x=L(ox,a.gx,k);y=L(oy,a.gy,k);pe=L(op,0,k);end=k>=1}}
  const out=a.side?1:-1,rMax=Math.max(a.r0*1.5,Math.min(a.r0*L(4.4,3.3,a.wide),Math.min(a.vw,a.vh)*.34)),r=a.r0+(rMax-a.r0)*Math.min(1.15,pe);
  /* ombro: no celular em pé vem para perto da câmera e vai para o canto junto com o soco;
     em tela larga (a.wide = 1) fica preso no corpo, girando e crescendo junto com ele */
  const p1=Math.min(1,pe),deg=out*(4+5*p1),big=1+.07*p1,th=deg*Math.PI/180,rx=a.sx-a.cx,ry=a.sy-a.cb;
  const sx=L(a.sx+out*a.vw*.3*pe,a.cx+big*(rx*Math.cos(th)-ry*Math.sin(th)),a.wide),sy=L(a.sy+a.vh*.1*pe,a.cb+big*(rx*Math.sin(th)+ry*Math.cos(th)),a.wide);
  const dx=x-sx,dy=y-sy,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;
  let nx=-uy,ny=ux;if(nx*out<0){nx=-nx;ny=-ny}
  const bend=(a.k==='H'?.3:.17)*(1-.55*Math.min(1,pe));
  const ex=sx+dx*.45+nx*d*bend,ey=sy+dy*.45+ny*d*bend;
  const fx=x-(x-ex)/(Math.hypot(x-ex,y-ey)||1)*r*.55,fy=y-(y-ey)/(Math.hypot(x-ex,y-ey)||1)*r*.55;
  const w1=a.w0*(1+.8*pe),w2=a.w0*(.95+1.1*pe),w3=r*.62;
  const quad=(p,q,wa,wb)=>{const vx=q[0]-p[0],vy=q[1]-p[1],n=Math.hypot(vx,vy)||1,px=-vy/n,py=vx/n;
    return `${p[0]+px*wa/2},${p[1]+py*wa/2} ${q[0]+px*wb/2},${q[1]+py*wb/2} ${q[0]-px*wb/2},${q[1]-py*wb/2} ${p[0]-px*wa/2},${p[1]-py*wa/2}`};
  const P1=quad([sx,sy],[ex,ey],w1,w2),P2=quad([ex,ey],[fx,fy],w2,w3),ow=Math.max(3,r*.05),E=Q.atkEl,f1=n=>n.toFixed(1);
  if(E){
    const set=(el,o)=>{for(const k in o)el.setAttribute(k,o[k])};
    [E.ao,E.af].forEach(g=>{set(g[0],{points:P1});set(g[1],{points:P2});set(g[2],{cx:f1(ex),cy:f1(ey),r:f1(w2/2)});set(g[3],{cx:f1(sx),cy:f1(sy),r:f1(w1/2)})});
    E.aog.setAttribute('stroke-width',f1(ow*2));
    set(E.ln,{d:`M${f1(L(sx,ex,.35))} ${f1(L(sy,ey,.35))}Q${f1(ex+nx*w2*.1)} ${f1(ey+ny*w2*.1)} ${f1(L(ex,fx,.4))} ${f1(L(ey,fy,.4))}`,'stroke-width':f1(ow*.8)});
    set(E.cf,{cx:f1(fx),cy:f1(fy),r:f1(w3*.62),'stroke-width':f1(ow)});
    set(E.gl,{cx:f1(x),cy:f1(y),r:f1(r),'stroke-width':f1(ow)});
    set(E.hl,{d:`M${f1(x-r*.5)} ${f1(y-r*.35)}Q${f1(x)} ${f1(y-r*.75)} ${f1(x+r*.5)} ${f1(y-r*.35)}`,'stroke-width':f1(Math.max(2,r*.1))});
  }
  $('coach').style.transform=`translateX(-50%) rotate(${deg}deg) scale(${big})`;
  return end;
}
function dodgeTick(now){
  const a=Q.att;
  if(!a){if(now>=Q.next)newAttack(now);return}
  const W=WIN*Q.ws;
  if(now>a.T+150)$('bang').style.display='none';
  if(a.feint){if(drawPunch(a,now)){if(!a.done)feedback('Finta!','Boa leitura, não reagiu','#e8e1d4');endAttack(now)}return}
  if(!a.done&&now>a.T-110+W+120){a.done=1;a.res='hit';score(null,3,'Levou o golpe!','Não reagiu a tempo');hitFx()}
  if(drawPunch(a,now))endAttack(now);
}
function endAttack(now){Q.att=null;Q.atkEl=null;$('atk').style.display='none';$('bang').style.display='none';$('coach').style.transition='';$('coach').style.transform='';$('coach').dataset.p='g';$('fpHint').style.display='none';Q.next=now+(Q.p.dif===0?800:550)+rnd(300)}
function hitFx(){re($('hitFx'),'on');re($('fpV'),'shake')}
function moveView(kind){
  const v=$('fpV'),w=$('fpW');clearTimeout(Q.mvT);
  v.style.transform={dl:'translateX(9%) rotate(3deg)',dr:'translateX(-9%) rotate(-3deg)',duck:'translateY(-12%)',block:''}[kind]||'';
  w.classList.toggle('blk',kind==='block');
  Q.mvT=Timers.set('qte',()=>{v.style.transform='';w.classList.remove('blk')},420);
}
function dodgeAct(kind,t){
  moveView(kind);
  const a=Q.att;if(!a||a.done)return;
  const W=WIN*Q.ws;
  if(a.feint){if(t>a.s+(a.T-a.s)*.3){a.done=1;score(null,1,'Errou!','Era finta!')}return}
  const dt=t-(a.T-110);
  if(dt<-W*1.6)return; /* muito antes: ainda não conta */
  a.done=1;a.res='hit';
  if(dt<-W){const pen=earlyPen(dt);score(null,pen,'Errou!','Reagiu cedo demais');hitFx();return}
  const ok=AT[a.k].ok;
  if(kind!==ok){
    if(kind==='block'){const r=rate(dt),rr=RATE[Math.max(3,RATE.indexOf(r))];a.res='block';score(rr,0,'','Defendeu (esquivar vale mais)');return}
    score(null,2,'Errou!',a.k==='B'?'Golpe azul: só defendendo':kind==='duck'||ok==='duck'?(ok==='duck'?'Era para abaixar':'Era para o lado'):'Lado errado');hitFx();return;
  }
  a.res=kind;
  const r=rate(dt);
  if(r[2]>=85){Q.ew=Math.max(Q.ew*.96,Q.ew0*.65);$('qSpd').textContent=x1(Q.ew0/Q.ew)}
  score(r,0,'',subOf(dt));
}
