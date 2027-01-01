// 전문 판정 모듈(상신과 구응, 다섯 관점, 세 등급, 부딪힐 때, 얼마나 믿나)을 확인한다.  node test/pro.js [사람 수]
// 앱의 셈을 그대로 부르지 않고 여덟 글자에서 다시 세어 맞댄다.
const {E,births}=require('./engine.js');const N=+process.argv[2]||2000;const bad={},no=(k,x)=>{(bad[k]=bad[k]||[]).push(x)};let c=0;const ok=(t,k,x)=>{c++;if(!t)no(k,x)};
const SE=[0,0,1,1,2,2,3,3,4,4],BE=[4,2,0,0,2,1,1,2,3,3,2,4],mod=(a,n)=>((a%n)+n)%n,mean=a=>a.reduce((x,y)=>x+y,0)/a.length,cor=(a,b)=>{const p=mean(a),q=mean(b);let s=0,x=0,y=0;a.forEach((v,i)=>{s+=(v-p)*(b[i]-q);x+=(v-p)**2;y+=(b[i]-q)**2});return s/Math.sqrt(x*y)};
const near=(a,b,e=1e-9)=>Math.abs(a-b)<=e,U={W:[],P:[],R:[]},cnt={},hit=k=>cnt[k]=(cnt[k]||0)+1;
births(20270202,N).forEach((b0,n)=>{const b={...b0,v:'saju'},S=E.compute(b);const g0=E.gradeOf(S).g,v0=E.gradeOf(S).v;const id=[b.gender,b.y,b.m,b.d,b.h].join('/'),J=E.gyeokJudge(S),Q=E.qualOf(S),P=S.P,fo=!!S.jong;
 // 1. 상신: 년과 월 천간만 서로 붙어 있다(시와 월 사이엔 일간이 있다). 합해 묶였거나 바로 맞았는지 다시 센다
 const X=E.sangOf(S);if(!X.none){const T=X.top;if(J.v==='성격'&&!S.il)ok(!T||T.v!==0,'상신이 다쳤는데 성격',id);
  X.L.forEach(a=>{const up=[3,2,0].filter(i=>P[i]&&SE[P[i].s]===a.st.e);ok((a.v>=3)===(a.v>=3&&up.length>0),'안 떴는데 제대로 일한다',id);if(a.v===0&&up.length&&/합해 묶였다/.test(a.B.join()))ok(up.some(i=>i>=2)&&mod(P[3].s-P[2].s,10)===5,'묶이지 않았는데 묶였다',id);if(/바로 친다/.test(a.B.join()))ok(up.some(i=>i>=2&&SE[P[5-i].s]===mod(a.st.e+3,5)),'치는 글자가 없는데 맞았다',id)});
  ok(X.goo.filter(g=>g.fix).length===J.fix.length&&X.goo.length===J.bad.length,'구응 수가 다름',id);hit('성패 '+J.v)}
 // 2. 다섯 관점은 고른 용신을 몰라야 한다
 const V=E.viewsOf(S);if(V){ok(V.length===5&&V.map(x=>x[0]).join()==='억부,조후,통관,병약,격국','다섯 관점이 빠짐',id);if(n%10===0){const e=mod(S.yong.el+2,5),T=E.compute({...b,_fy:e});ok(JSON.stringify(E.viewsOf(T).filter(x=>x[0]!=='격국').map(x=>x[1]))===JSON.stringify(V.filter(x=>x[0]!=='격국').map(x=>x[1])),'용신을 바꾸니 관점의 답이 바뀜',id)}
  ok((V[0][1].length===0)===(S.ratio>=.42&&S.ratio<.52),'고른 몸인데 억부가 답을 냄',id);ok(V[1][1][0]===SE[S.johu[0]],'조후 답이 표와 다름',id);V[2][1].forEach(e=>ok(S.elScore[mod(e-1,5)]>0&&S.elScore[mod(e+1,5)]>0,'이을 두 기운이 없는데 통관',id));const F=E.fiveOf(S),A=E.validOf(S);ok(F.same.every(k=>F.R.find(r=>r[0]===k)[3].includes(S.yong.el)),'같은 답 셈이 틀림',id);ok(A.act===E.yongReal(S).lv&&A.lv===E.yongAgree(S).lv,'타당성과 작동이 섞임',id)}
 // 3. 세 등급: 갈래가 겹치지 않고, 나눈 몫을 더하면 최종 점수가 된다
 const H=E.threeOf(S),ks=Q.parts.map(p=>p.k);ok(new Set(ks).size===ks.length,'갈래가 겹침',id);ok(near(E.triSum(S,true)+E.triSum(S,false),Q.parts.reduce((a,p)=>a+p.d,0)),'두 몫의 합이 판과 다름',id);ok(near(H.dec.reduce((a,x)=>a+x[1],0),v0),'나눈 몫의 합이 최종과 다름',id);U.W.push(E.triSum(S,true));U.P.push(E.triSum(S,false));U.R.push(-S.life.DA);
 // 같은 여덟 글자라도 남녀는 대운이 거꾸로 간다. 원국 갈래는 운에 흔들리면 안 된다(배우자 별과의 합처럼 남녀가 달라 생기는 갈래는 뺀다)
 if(n%8===0&&!fo){const S2=E.compute({...b,gender:b.gender==='M'?'F':'M'});E.gradeOf(S2);const H2=E.threeOf(S2),dif=Q.parts.filter((p,i)=>Math.abs(p.d-(E.qualOf(S2).parts.find(q=>q.k===p.k)||{d:0}).d)>1e-9&&!/별과 기운|구조의 흠|옛 구절|형충회합/.test(p.k));ok(!dif.length,'운이 원국 갈래를 바꿈',id+dif.map(p=>p.k))}
 // 4. 특수한 틀이면 보통 강약과 조후로 또 깎지 않는다. 아니면 그 틀을 이유로 봐주지 않는다
 const L=E.specOf(S),on=L.filter(o=>o.on),pd=k=>(Q.parts.find(p=>p.k===k)||{d:0});if(S.jong||S.il||S.hwa||S.yong.follow||on.length){ok(pd('균형').d===0&&pd('조후').d===0,'특수한 틀인데 강약·조후로 또 셈',id+on.map(o=>o.n));hit('특수한 틀')}else ok(!/틀이라|따라가/.test(pd('균형').x+pd('조후').x),'보통 사주를 틀이라고 봐줌',id);on.forEach(o=>ok(o.c.every(q=>q[1]),'조건이 모자란데 특수격',id));if(S.jong)ok(on.some(o=>/^종/.test(o.n)),'종격인데 조건이 안 맞음',id+(on.map(o=>o.n)));
 // 5. 부딪힐 때: 적은 상황이 정말 그런가. 운은 원국 등급을 안 바꾼다
 const C=E.confOf(S),f=k=>C.L.find(o=>o.k===k);hit('부딪힘 '+(C.L.length+C.T.length>0?'있음':'없음'));C.L.forEach(o=>{hit(o.k);ok(o.sit&&o.rule&&o.out&&o.eff,'빈 칸',id+o.k)});if(f('격은 섰는데 용신에 힘이 없다'))ok(/성격|유정무력|패중유성/.test(J.v)&&E.yongReal(S).lv<=1,'격과 용신 말이 틀림',id);if(f('깨진 격을 구해 주는 글자가 있다'))ok(J.fix.length>0,'구해 준 적이 없음',id);if(f('몸은 고른데 철이 치우쳤다'))ok(S.ratio>=.4&&S.ratio<.56&&/없음|눌림/.test(S.johuState[0]),'철 말이 틀림',id);if(f('원국은 좋은데 대운이 격을 흔든다'))ok(Q.pct>=60&&H.D.some(d=>d.q<0),'대운 말이 틀림',id);if(f('원국은 약한데 대운이 메운다'))ok(Q.pct<40&&H.D.some(d=>d.n==='활짝 열린다'),'메우는 대운이 없음',id);
 // 6. 얼마나 믿나: 다시 셈해도 본디 등급이 안 바뀌고, 폭 안에 본디 등급이 있다
 if(n%6===0){const Z=E.sensOf(S);ok(Z.lo<=g0&&Z.hi>=g0&&Z.g0===g0,'폭 밖의 등급',id);ok(E.gradeOf(S).v===v0&&E.gradeOf(E.compute(b)).v===v0,'다시 셈하니 달라짐',id);hit('믿음 '+Z.nm);if(n%18===0){const T=E.compute({...b,unk:true});E.gradeOf(T);const Y=E.sensOf(T);ok(!T.known&&Y.R.some(r=>r.n==='태어난 시각을 몰라서'),'시각을 모르는데 폭이 없음',id);ok(!E.catGrades(T).some(o=>o.n==='자식운'),'시각을 모르는데 자식운을 매김',id)}}
 if(E.band(S)==='y')['sang','six','conf'].forEach(k=>{const j=E.jdOf(S,'saju:'+k);j&&ok(!/등급|백 명/.test(String(E.jdHTML(j)).replace(/<[^>]+>/g,'')),'어린이에게 등급 '+k,id)});
});
// 7. 경계: 몸 힘이 경계를 스칠 때 등급이 뛰지 않는가
{let n=0,j=0,g=0;births(77,Math.min(2500,N)).forEach(b=>{const S=E.compute(b);if(![.3,.42,.47,.52,.6,.7].some(t=>Math.abs(S.ratio-t)<.01))return;const d=[-.01,.01].map(x=>Math.abs(E.gradeOf(E.compute({...b,_dr:x})).g-E.gradeOf(S).g));n++;j+=Math.max(...d)>=2;g+=Math.max(...d)>=3});console.log(`몸 힘이 경계에 걸린 ${n}명을 1%p 흔들었을 때 두 칸 넘게 뛴 사람 ${(j/n*100).toFixed(1)}%, 세 칸 넘게 ${(g/n*100).toFixed(1)}%`);ok(j/n<.06,'경계에서 등급이 뜀',j+'/'+n)}
const r=[cor(U.W,U.P),cor(U.W,U.R),cor(U.P,U.R)];console.log('세 등급끼리의 상관: 완성도·잠재력',r[0].toFixed(2),'완성도·실현',r[1].toFixed(2),'잠재력·실현',r[2].toFixed(2));ok(Math.abs(r[0])<.4&&Math.abs(r[1])<.2&&Math.abs(r[2])<.2,'세 등급이 같이 움직임',r.join());
console.log(Object.entries(cnt).sort().map(([k,v])=>k+' '+v).join(', '));console.log(`사람 ${N}명, 견준 칸 ${c.toLocaleString()}개`);const k=Object.keys(bad);k.forEach(x=>console.log('어긋남',x,bad[x].length,bad[x][0]));console.log(k.length?`틀린 갈래 ${k.length}`:'다 맞았다');process.exit(k.length?1:0);
