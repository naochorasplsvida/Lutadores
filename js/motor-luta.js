/* Motor da luta: só regras (o simulador de equilíbrio usa este mesmo arquivo) */
/* ---------- luta automática ---------- */
/* ===== MOTOR DA LUTA (início) =====
   Só regras: não mexe na tela, não toca som e não usa o relógio do aparelho.
   Quem usa o motor recebe os acontecimentos pela função emit(tipo, dados) e desenha/toca o que quiser.
   O simulador de equilíbrio usa exatamente este mesmo bloco. */
const Combat=(()=>{
  const ATTACKS={
    jab:  {name:'jab',   cost:8, windup:230,recover:260,damage:10,lunge:13},
    cross:{name:'direto',cost:11,windup:330,recover:320,damage:17,lunge:15},
    kick: {name:'chute', cost:13,windup:470,recover:420,damage:24,lunge:9}};
  const DODGE_COST=12,BLOCK_COST=5,BLOCK_HIT_COST=3;
  const ROUND_MS=60000,ROUNDS=3,KNOCKDOWN_MS=3200;
  const BREAK_STAMINA=.35,BREAK_HEAL=.10,HIT_STAMINA=[1,3];
  const STATS=['for','vel','res','tec','def'];
  const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
  /* comparação entre dois atributos (12 evita divisão por números muito pequenos) */
  const rel=(a,b,exp)=>((12+a)/(12+b))**exp;

  /* ---------- fórmulas (funções puras: recebem números, devolvem números) ---------- */
  const level=st=>STATS.reduce((sum,k)=>sum+st[k],0)/STATS.length;
  /* vida: metade vem da Defesa e metade do nível geral; +12% para as lutas não acabarem cedo demais */
  const maxHp=st=>Math.round(11.2*(90+st.def*.4+level(st)*.4));
  const maxStamina=st=>Math.round(100+st.res*.5);
  /* Resistência: cada ponto tira 1% do custo até 5 pontos; depois disso, 0,3% por ponto. Desconto máximo de 40%. */
  const resDiscount=res=>Math.min(.4,(Math.min(res,5)+Math.max(0,res-5)*.3)/100);
  const actionCost=(base,st)=>base*(1-resDiscount(st.res));
  /* golpes: +4% de custo a cada 5 de Força até 40 pontos e +2% a cada 5 depois disso; -1,5% a cada 5 de Técnica (até -20%) */
  const strengthCost=strength=>{const steps=Math.floor(strength/5);return Math.min(steps,8)*.04+Math.max(0,steps-8)*.02};
  const attackCostMult=st=>(1+strengthCost(st.for))*(1-Math.min(.2,Math.floor(st.tec/5)*.015));
  const attackCost=(kind,st)=>actionCost(ATTACKS[kind].cost,st)*attackCostMult(st);
  /* recuperação por segundo: cresce com a Resistência, mas cada vez menos (9 com 0, ~9,4 com 5, ~10,1 com 40) */
  const regenPerSec=st=>9+1.5*st.res/(st.res+15);
  /* Velocidade mexe pouco no ritmo de ataque */
  const attackDelay=(me,them,rng)=>(900+rng()*500)*clamp(rel(them.vel,me.vel,.3),.7,1.4);
  const reactChance=(def,att)=>clamp(.3*rel(def.tec+def.vel,att.tec+att.vel,.7),.08,.6);
  /* esquivar ou defender: quem é mais rápido que o nível da luta esquiva mais */
  const dodgePreference=(st,fightLevel)=>clamp(st.vel/(st.vel+fightLevel),.2,.7);
  /* chance da esquiva dar certo; Técnica deixa 0,6% mais certeira por ponto (até +25%) */
  const dodgeSuccess=(def,att,staminaFrac)=>clamp(.55*rel(def.vel,att.vel,.8)*(.6+.4*staminaFrac)*(1+Math.min(.25,def.tec*.006)),.3,.85);
  /* crítico: Técnica (até 8%) + Velocidade (+1% a cada 8 pontos) */
  const critChance=(att,def)=>clamp(.03*rel(att.tec,def.tec,1),.01,.08)+Math.floor(att.vel/8)*.01;
  const perfectBlockChance=def=>Math.min(.3,.04+def.tec*.006);
  const blockReduction=(def,att)=>clamp(.7+.12*(def.def/(def.def+att.for)),.7,.82);
  /* cansado: chance de cair cresce com o dano (10 → 22%, 15 → 50%, máx. 70%) */
  const knockdownChance=damage=>clamp((damage-6)/18,0,.7);
  /* ao fim da contagem: chance de nocaute de verdade */
  const stayDownChance=(f,round)=>clamp(.12+.5*(1-f.hp/f.hpMax)+.07*(round-1)+.15*(1-f.st/(f.stMax*.2))+.12*(f.knockdowns-1),.06,.85);
  /* dano antes da defesa: Força contra o nível da luta, Defesa reduz pouco, Velocidade e Técnica somam, cansaço pesa até 20% */
  function rawDamage(att,def,kind,ctx,rng){
    const minRoll=.85+Math.min(.12,Math.floor(att.vel/5)*.015);
    let dmg=ATTACKS[kind].damage*clamp(rel(att.for,ctx.level,.7)*rel(ctx.level,def.def,.2),.4,2.5)*(minRoll+rng()*(1.15-minRoll));
    dmg*=1+Math.min(.12,Math.floor(att.vel/5)*.015);
    dmg*=(.8+.2*ctx.attackerPower)*(1+.2*(1-ctx.defenderStamina));
    if(ctx.failedDodge)dmg*=1.1;
    return dmg;
  }

  /* ---------- estado da luta ---------- */
  /* estatísticas de cada lutador: t = golpes tentados, l = acertos limpos, b = bloqueados pelo outro, d = dano causado */
  const newStats=()=>({atk:{jab:{t:0,l:0,b:0,d:0},cross:{t:0,l:0,b:0,d:0},kick:{t:0,l:0,b:0,d:0}},taken:0,dmgTaken:0,dodges:0,dodgeFails:0,blocks:0,perfect:0,crits:0,kds:0,rounds:[]});
  const roundStats=(S,f)=>f.stats.rounds[S.round-1]||(f.stats.rounds[S.round-1]={dmg:0,landed:0,thrown:0});
  function makeFighter(st,side){
    const hpMax=maxHp(st),stMax=maxStamina(st);
    return{s:st,side,hp:hpMax,hpMax,stMax,st:stMax,state:'idle',next:0,until:0,atk:null,react:null,pose:'idle',dmg:0,lungeUntil:0,hitUntil:0,knockdowns:0,stAcc:0,stats:newStats()};
  }
  function create(statsA,statsB,opts={}){
    const rng=opts.rng||Math.random;
    const S={p:makeFighter(statsA,1),e:makeFighter(statsB,-1),round:1,phase:'count',pt:5000,rt:ROUND_MS,T:0,rng,emit:opts.emit||(()=>{}),how:null,winner:null};
    S.level=(level(statsA)+level(statsB))/2;
    S.p.next=600+Math.floor(rng()*400);S.e.next=600+Math.floor(rng()*400);
    return S;
  }
  const spend=(f,amount)=>{if(amount>0){f.st-=amount;f.stAcc-=amount}};

  function chooseAttack(S,f){
    const weights={jab:45,cross:35,kick:20*clamp(rel(f.s.tec,10,.5),.7,1.6)};
    const ok=Object.keys(weights).filter(k=>attackCost(k,f.s)<=f.st);if(!ok.length)return null;
    let r=S.rng()*ok.reduce((sum,k)=>sum+weights[k],0);
    for(const k of ok){r-=weights[k];if(r<=0)return k}
    return ok[0];
  }
  function startAttack(S,att,def){
    const kind=chooseAttack(S,att);if(!kind){att.state='rec';return}
    const a=ATTACKS[kind],cost=attackCost(kind,att.s);
    spend(att,cost);att.state='atk';att.pose='idle';
    att.atk={k:kind,impact:S.T+a.windup,end:S.T+a.windup+a.recover,hit:0,pw:att.st/att.stMax};
    att.stats.atk[kind].t++;roundStats(S,att).thrown++;
    S.emit('attack',{f:att,kind,cost});
    /* quem vai apanhar decide se defende ou esquiva quando vê o golpe vindo */
    if(def.state!=='idle'&&def.state!=='rec')return;
    let chance=reactChance(def.s,att.s);
    if(def.st<def.stMax*.1)chance*=.3;
    if(def.state==='rec')chance*=.6;
    if(S.rng()>=chance)return;
    const dodge=S.rng()<dodgePreference(def.s,S.level),cost2=actionCost(dodge?DODGE_COST:BLOCK_COST,def.s);
    if(def.st<cost2)return;
    spend(def,cost2);def.state='react';def.react=dodge?'dodge':'block';def.until=att.atk.impact+260;def.dodgeAt=att.atk.impact-110;
    S.emit('react',{f:def,kind:def.react,cost:cost2});
  }
  function impact(S,att,def){
    const kind=att.atk.k;
    att.pose=kind==='jab'?'jab':kind==='cross'?'cross':'kick';att.lungeUntil=S.T+170;
    if(def.state==='ko'||def.state==='kd')return;
    let failedDodge=false;
    if(def.react==='dodge'&&def.state==='react'){
      if(S.rng()<dodgeSuccess(def.s,att.s,def.st/def.stMax)){
        def.stats.dodges++;
        const whiff=Math.min(3,att.st);spend(att,whiff);S.emit('dodge',{f:def,attacker:att,whiff});return;
      }
      failedDodge=true;def.stats.dodgeFails++;
    }
    let dmg=rawDamage(att.s,def.s,kind,{level:S.level,attackerPower:att.atk.pw,defenderStamina:def.st/def.stMax,failedDodge},S.rng);
    const crit=S.rng()<critChance(att.s,def.s);
    if(crit)dmg*=1.35;
    dmg*=1+Math.min(.1,Math.floor(att.s.tec/5)*.012);
    const blocked=def.react==='block'&&def.state==='react';
    let perfect=false,staminaLoss=0;
    if(blocked){
      dmg*=1-blockReduction(def.s,att.s);
      if(S.rng()<perfectBlockChance(def.s)){dmg*=.5;perfect=true}
      staminaLoss=Math.min(def.st,actionCost(BLOCK_HIT_COST,def.s));spend(def,staminaLoss);def.pose='block';
    }
    dmg=Math.max(1,Math.round(dmg));
    def.hp=Math.max(0,def.hp-dmg);att.dmg+=dmg;
    if(!blocked){
      /* todo golpe que entra cansa um pouco quem apanha (1 a 3); crítico tira mais 1 a 8 */
      staminaLoss=Math.min(def.st,HIT_STAMINA[0]+S.rng()*(HIT_STAMINA[1]-HIT_STAMINA[0])+(crit?1+Math.floor(S.rng()*8):0));spend(def,staminaLoss);
      def.hitUntil=S.T+180;
      if(def.state!=='atk'){def.state='hurt';def.until=S.T+230;def.pose='idle'}
    }
    const A=att.stats.atk[kind],R=roundStats(S,att);A.d+=dmg;R.dmg+=dmg;def.stats.dmgTaken+=dmg;
    if(blocked){A.b++;def.stats.blocks++;if(perfect)def.stats.perfect++}
    else{A.l++;R.landed++;def.stats.taken++;if(crit)att.stats.crits++}
    S.emit('hit',{f:def,attacker:att,dmg,crit,blocked,perfect,failedDodge,staminaLoss});
    if(def.hp<=0)return knockout(S,def,att);
    if(!blocked&&def.st<def.stMax*.2&&S.phase==='fight'&&S.rng()<knockdownChance(dmg))knockdown(S,def,att);
  }
  function knockdown(S,f,other){
    f.state='kd';f.atk=null;f.react=null;f.pose='idle';f.kdStart=S.T;f.until=S.T+KNOCKDOWN_MS;f.knockdowns++;f.stats.kds++;f.kdCount=0;
    other.next=Math.max(other.next,f.until+700);
    S.emit('knockdown',{f,attacker:other});
  }
  function knockdownTick(S,f,other){
    const n=Math.min(8,1+Math.floor((S.T-f.kdStart)/KNOCKDOWN_MS*8));
    if(f.kdCount!==n){f.kdCount=n;S.emit('kdcount',{f,n})}
    if(S.T<f.until)return;
    if(S.rng()<stayDownChance(f,S.round))return knockout(S,f,other);
    f.state='rec';f.next=S.T+300;S.emit('getup',{f});
  }
  function knockout(S,loser,winner){
    roundStats(S,S.p);roundStats(S,S.e);
    loser.state='ko';winner.state='idle';winner.atk=null;S.phase='end';S.pt=3200;S.how='ko';S.winner=winner;
    S.emit('ko',{f:loser,winner});
  }
  function update(S,f,other,dt){
    if(f.state==='ko')return;
    if(f.state==='kd')return knockdownTick(S,f,other);
    const mult=f.state==='rec'?3:f.state==='idle'?1:.3;
    const gain=Math.max(0,Math.min(f.stMax-f.st,regenPerSec(f.s)*mult*dt/1000));f.st+=gain;f.stAcc+=gain;
    if(f.state==='rec'){if(f.st>=f.stMax*.55){f.state='idle';f.next=S.T+300}return}
    if(f.state==='atk'){
      if(!f.atk.hit&&S.T>=f.atk.impact){f.atk.hit=1;impact(S,f,other);if(S.phase!=='fight')return}
      if(f.atk&&S.T>=f.atk.end){f.state='idle';f.atk=null;f.pose='idle';f.next=S.T+attackDelay(f.s,other.s,S.rng)}
      return;
    }
    if(f.state==='react'||f.state==='hurt'){if(S.T>=f.until){f.state='idle';f.react=null;f.pose='idle'}return}
    if(f.st<f.stMax*.2){f.state='rec';return}
    if(other.state==='kd'||other.state==='ko')return;
    if(S.T>=f.next)startAttack(S,f,other);
  }
  function endRound(S){
    roundStats(S,S.p);roundStats(S,S.e);
    for(const f of [S.p,S.e]){f.state='idle';f.atk=null;f.react=null;f.pose='idle';f.next=S.T+4500+Math.floor(S.rng()*500)}
    if(S.round<ROUNDS){
      S.phase='break';S.pt=4000;
      for(const f of [S.p,S.e]){const g=Math.min(f.stMax-f.st,f.stMax*BREAK_STAMINA);f.st+=g;f.stAcc+=g;f.hp=Math.min(f.hpMax,f.hp+f.hpMax*BREAK_HEAL)}
      S.emit('roundEnd',{round:S.round});
    }else{
      S.phase='end';S.pt=3200;S.how='dec';
      S.winner=S.p.dmg!==S.e.dmg?(S.p.dmg>S.e.dmg?S.p:S.e):(S.p.hp/S.p.hpMax>=S.e.hp/S.e.hpMax?S.p:S.e);
      S.emit('decision',{winner:S.winner});
    }
  }
  /* avança a luta dt milissegundos (já multiplicados pela velocidade escolhida) */
  function step(S,dt){
    S.T+=dt;
    if(S.phase==='count'){
      S.pt-=dt;
      if(S.pt>0)S.emit('count',{n:Math.ceil(S.pt/1000),round:S.round});
      else{S.phase='fight';S.emit('fight',{round:S.round})}
    }else if(S.phase==='fight'){
      S.rt-=dt;update(S,S.p,S.e,dt);if(S.phase==='fight')update(S,S.e,S.p,dt);
      if(S.phase==='fight'&&S.rt<=0)endRound(S);
    }else if(S.phase==='break'){
      S.pt-=dt;if(S.pt<=0){S.round++;S.rt=ROUND_MS;S.phase='count';S.pt=3000}
    }else if(S.phase==='end'){
      S.pt-=dt;if(S.pt<=0){S.phase='done';S.emit('finish',{winner:S.winner,how:S.how})}
    }
  }
  return{ATTACKS,ROUNDS,ROUND_MS,KNOCKDOWN_MS,create,step,
    formulas:{level,maxHp,maxStamina,resDiscount,actionCost,strengthCost,attackCostMult,attackCost,regenPerSec,attackDelay,reactChance,dodgePreference,dodgeSuccess,critChance,perfectBlockChance,blockReduction,knockdownChance,stayDownChance,rawDamage}};
})();
/* ===== MOTOR DA LUTA (fim) ===== */
