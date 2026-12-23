// uso: node estilos.js <motor-luta.js> [N]
const fs=require('fs');const s=fs.readFileSync(process.argv[2],'utf8');
const a=s.indexOf('/* ===== MOTOR DA LUTA (início)'),b=s.indexOf('/* ===== MOTOR DA LUTA (fim) ===== */');
const C=new Function(s.slice(a,b)+';return Combat;')();const N=+process.argv[3]||600;
function fight(sa,sb,pa,pb){const S=C.create(sa,sb,{a:pa,b:pb});while(S.phase!=='done')C.step(S,16);return{w:S.winner===S.p,ko:S.how==='ko',kd:S.p.knockdowns+S.e.knockdowns,T:S.T}}
function rate(sa,sb,pa,pb){let w=0,ko=0,kd=0;for(let i=0;i<N;i++){const sw=i%2,r=sw?fight(sb,sa,pb,pa):fight(sa,sb,pa,pb);w+=sw?!r.w:r.w;ko+=r.ko;kd+=r.kd}return[w/N*100,ko/N*100,kd/N]}
const st=v=>({for:v,vel:v,res:v,tec:v,def:v});
const mode=process.argv[4]||'estilos';
if(mode==='estilos'){
  for(const lv of [12,25,45]){console.log(`\n== atributos iguais (${lv} em tudo) · estilo x equilibrado ==`);
    for(const k of Object.keys(C.STYLES)){const [w,ko,kd]=rate(st(lv),st(lv),{style:k},{style:'equilibrado'});console.log(k.padEnd(12),w.toFixed(0).padStart(3)+'%','nocautes',ko.toFixed(0)+'%','quedas/luta',kd.toFixed(2))}}
}
if(mode==='matriz'){const ks=Object.keys(C.STYLES);console.log('linha x coluna (vitórias da linha), atributos 25');console.log(''.padEnd(12)+ks.map(k=>k.slice(0,6).padStart(7)).join(''));
  for(const x of ks)console.log(x.padEnd(12)+ks.map(y=>rate(st(25),st(25),{style:x},{style:y})[0].toFixed(0).padStart(7)).join(''))}
if(mode==='corpo'){for(const cls of Object.keys(C.CLASSES)){const R=C.CLASSES[cls];
  const [w1]=rate(st(25),st(25),{cls,kg:R.kg[1]},{cls,kg:R.kg[0]}),[w2]=rate(st(25),st(25),{cls,cm:R.cm[1]},{cls,cm:R.cm[0]}),[w3,ko3]=rate(st(25),st(25),{cls},{cls});
  console.log(cls.padEnd(7),'mais pesado x mais leve',w1.toFixed(0)+'%','| mais alto x mais baixo',w2.toFixed(0)+'%','| nocautes',ko3.toFixed(0)+'%')}}
