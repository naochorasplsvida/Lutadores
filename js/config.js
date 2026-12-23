/* Configurações: telas, opções, FPS e orientação */
const SECS=[['geral','Geral','Idioma e velocidade da luta'],['audio','Áudio','Efeitos sonoros e volume'],['grafico','Gráfico','Animações, efeitos e cenários'],['acess','Acessibilidade','Vibração, contraste e tempo de reação'],['dados','Dados','Carreira e saves'],['news','Atualizações','Novidades de cada versão']];
let cfgSec=null,cfgFrom='menu';
const chRow=(k,t,d,op)=>`<div class="set ch"><div><b>${t}</b><span>${d}</span></div><div class="chips">${op.map(([v,l])=>`<button class="chip${cfg[k]===v?' on':''}" data-ck="${k}" data-cval="${v}" aria-pressed="${cfg[k]===v}">${l}</button>`).join('')}</div></div>`;
const tgRow=(k,t,d)=>`<div class="set"><div><b>${t}</b><span>${d}</span></div><button class="tg" role="switch" data-s="${k}" aria-checked="${!!cfg[k]}" aria-label="${t}"></button></div>`;
const wide=()=>matchMedia('(orientation:landscape)').matches;
function drawCfg(){
  /* deitado ou no PC: abas em cima e a seção escolhida embaixo (estilo Valorant); em pé: lista de seções */
  const tabs=wide();if(tabs&&!cfgSec)cfgSec='geral';
  const sec=SECS.find(x=>x[0]===cfgSec);
  $('cfgTitle').textContent=sec&&!tabs?sec[1]:'Configurações';
  const fs=validSpeed(store.get('fspd',1));
  const body=!sec?'':{
    geral:`<div class="set"><div><b>Idioma</b><span>Português (Brasil). Outros idiomas ainda não estão disponíveis.</span></div><span class="ok">✓</span></div>
      <div class="set"><div><b>Velocidade da luta</b><span>A luta começa nessa velocidade</span></div><div class="chips">${[1,2,4].map(v=>`<button class="chip${fs===v?' on':''}" data-fs="${v}">${v}x</button>`).join('')}</div></div>`,
    audio:tgRow('som','Efeitos sonoros','Socos, pulos, acertos e erros')+tgRow('crowdSnd','Sons da torcida','Murmúrio, gritos e aplausos nas lutas')+tgRow('ui','Som dos botões','Clique ao tocar nos menus')
      +`<div class="set col"><div><b>Volume</b><span id="volTxt">${cfg.vol}%</span></div><input type="range" id="vol" min="0" max="100" step="5" value="${cfg.vol}" aria-label="Volume"></div>`
      +`<div class="set ch sndl"><div><b>Sons da luta</b><span>Cada um toca quando o arquivo dele for adicionado ao jogo</span></div>${Object.entries(SOUND_FILES).map(([n,d])=>`<p><span>${d}</span><em data-snd="${n}">verificando…</em></p>`).join('')}</div>`,
    grafico:tgRow('anim','Animações','Movimento do lutador parado nas telas')+tgRow('fx','Efeitos de impacto','Estouro amarelo quando o soco acerta')+tgRow('bg','Cenários da academia','Desligado, o fundo dos treinos fica liso')
      +tgRow('fps','Mostrar FPS','Quadros por segundo no canto da tela')
      +chRow('orient','Orientação da tela','Trava na posição escolhida, se o aparelho deixar',[['auto','Automática'],['v','Vertical'],['h','Horizontal']])
      +chRow('crowd','Torcida nas lutas','Parada ou sem torcida deixa a luta mais leve',[['anim','Animada'],['still','Parada'],['off','Sem torcida']])
      +tgRow('chat','Falas da torcida','Balões com comentários durante a luta')
      +chRow('nums','Números na luta','Em cima da cabeça dos lutadores',[['all','Tudo'],['dmg','Só dano'],['none','Nenhum']]),
    acess:tgRow('vib','Vibração','Vibra ao tocar, acertar e errar')+tgRow('hc','Alto contraste','Textos mais claros e fundos mais escuros')+tgRow('slow','Mais tempo para reagir','Os minigames ficam 25% mais lentos')
      +chRow('cb','Cores para daltonismo','Troca as cores de vida, dano, estamina e zonas verdes',[['off','Desligado'],['rg','Vermelho e verde'],['by','Azul e amarelo']]),
    dados:`<button class="danger" id="del">Apagar carreira atual</button><button class="danger" id="delAll">Apagar todos os dados do jogo</button><p class="note" style="margin-top:12px">Apagar a carreira atual mantém os saves. Apagar todos os dados remove a carreira, os saves e as carreiras anteriores.</p>`,
    news:NEWS.map(n=>`<div class="card up"><h3>${n.v}</h3><ul>${n.i.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')
  }[cfgSec];
  if(cfgSec==='audio')setTimeout(()=>document.querySelectorAll('[data-snd]').forEach(el=>SND.load(el.dataset.snd).then(b=>{el.textContent=b?'pronto':'sem arquivo';el.classList.toggle('ok',!!b)})),0);
  if(tabs)$('cfgBody').innerHTML=`<nav class="ctabs" role="tablist">${SECS.map(x=>`<button role="tab" aria-selected="${x[0]===cfgSec}" class="${x[0]===cfgSec?'on':''}" data-sec="${x[0]}">${x[1]}</button>`).join('')}</nav><div class="cbody ${cfgSec}">${body}</div>`;
  else $('cfgBody').innerHTML=!sec?SECS.map(x=>`<button class="secb" data-sec="${x[0]}"><span><b>${x[1]}</b><small>${x[2]}</small></span><i>›</i></button>`).join(''):body;
}
matchMedia('(orientation:landscape)').addEventListener?.('change',()=>{if(scr==='config'){if(!wide())cfgSec=null;drawCfg()}});
function applyCfg(){const B=document.body.classList;B.toggle('anim',!!cfg.anim);B.toggle('hc',!!cfg.hc);
  B.toggle('cb-rg',cfg.cb==='rg');B.toggle('cb-by',cfg.cb==='by');B.toggle('crowd-still',cfg.crowd==='still');B.toggle('crowd-off',cfg.crowd==='off');
  $('fps').hidden=!cfg.fps;if(cfg.fps&&!fpsOn){fpsOn=true;fpsT=performance.now();fpsN=0;requestAnimationFrame(fpsLoop)}
  if(!cfg.crowdSnd||cfg.crowd==='off')SND.ambStop();}
/* contador de FPS */
let fpsOn=false,fpsT=0,fpsN=0;
function fpsLoop(t){if(!cfg.fps){fpsOn=false;return}fpsN++;if(t-fpsT>=500){$('fps').textContent=Math.round(fpsN*1000/(t-fpsT))+' FPS';fpsN=0;fpsT=t}requestAnimationFrame(fpsLoop)}
/* travar orientação: precisa de tela cheia; nem todo aparelho ou app deixa */
async function lockOrient(warn){
  const o=cfg.orient;
  try{
    if(o==='auto'){screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock();if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});return}
    if(!document.fullscreenElement&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen({navigationUI:'hide'});
    await screen.orientation.lock(o==='v'?'portrait':'landscape');
  }catch(e){if(warn)toast('Este aparelho ou app não deixou travar a tela aqui. Use a trava de rotação do próprio celular.')}
}
/* com a orientação salva, tenta travar no primeiro toque (o navegador só deixa depois de um toque) */
document.addEventListener('pointerdown',()=>{if(cfg.orient&&cfg.orient!=='auto')lockOrient(false)},{once:true});

