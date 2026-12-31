// 최종 등급을 따로 짠 식으로 다시 셈하고, 몸 힘을 조금 흔들어 등급이 한 번에 튀는지 본다.  node test/grade.js [사람 수]
const fs=require('fs'),path=require('path');const {E,births}=require('./engine.js');/* 아래 한도는 8천 명에서 정했다. 더 적으면 우연히 넘을 수 있어 8천 밑으로는 안 돌린다 */const N=Math.max(8000,+process.argv[2]||0),src=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const num=n=>JSON.parse(new RegExp('(?:const |,)'+n+'=(\\[[^;]*?\\])(?=[,;]\\s*[A-Z]|;)').exec(src)[1]),GR=num('GR_M'),GB=JSON.parse(/const GR_B=(\[[^\]]*\])/.exec(src)[1]),GRQ=num('GRQ'),QM=+/QUAL_M=([\d.]+)/.exec(src)[1],QS=+/QUAL_SD=([\d.]+)/.exec(src)[1],FDM=num('FDM'),FMB=num('FMB'),STB=JSON.parse(/const STB=\{qual:\[[^\]]*\],fin:(\[[^\]]*\])/.exec(src)[1]);
let bad=0;const V=[],G=Array(10).fill(0);let c2=0,c3=0,f2=0,n=0,f1=0;const B=births(20270104,N);
/* 1. 판 6, 운 2, 분야에서만 보이는 몫 2(분야 평균에서 판과 운으로 설명되는 몫을 뺀 나머지). 몸 힘·일간·태어난 달에 따라 치우치는 몫은 뺀다 */
B.forEach((b,i)=>{const S=E.compute(b),g=E.gradeOf(S),q=E.qualOf(S),fol=S.jong||S.yong.follow||S.il,d=S.ratio-.47,x=Math.min(Math.abs(d)/.04,STB.length-1.001),k=Math.floor(x),st=fol?0:(d<0?-1:1)*(STB[k]+(STB[k+1]-STB[k])*(x-k));
 const qz=(q.v-QM)/QS,l1=(GR[2]-S.life.DA)/GR[3],v=.6*qz+.2*((g.m-GR[0])/GR[1]-GB[0]*qz-GB[1]*l1-GB[2])/GB[3]+.2*l1-st-FDM[S.dm]-FMB[S.M.b];let e=9;for(let j=1;j<=8;j++)if(v>=GRQ[j])e=9-j;if(Math.abs(v-g.v)>1e-9||e!==g.g)bad++;G[g.g]++;
 if(i%2)return;/* 2. 몸 힘 0.5%포인트 */const h=E.gradeOf(E.compute({...b,_dr:.005}));n++;const m=Math.max(...h.cats.map((c,j)=>Math.abs(c.g-g.cats[j].g)));if(m>=2)c2++;if(m>=3)c3++;const f=Math.abs(g.g-h.g);if(f)f1++;if(f>=2)f2++});
const p=x=>+(x/n*100).toFixed(2),W=[4,7,12,17,20,17,12,7,4],off=Math.max(...W.map((w,i)=>Math.abs(w-G[i+1]/N*100)));
/* 3. 십 년 운은 30~59세에 걸친 햇수만큼 센다 */let lk=0;B.slice(0,2000).forEach(b=>{const S=E.compute(b);E.gradeOf(S);const R=E.rankOf(S,S.life);if(R.best&&Math.min(59,R.best.age+9)-Math.max(30,R.best.age)<3)lk++});
console.log(`최종 등급 ${N}명 따로 셈: 다름 ${bad}`);console.log('아홉 칸 비율',G.slice(1).map(x=>(x/N*100).toFixed(1)).join(' '),'목표에서 가장 벗어난 칸',off.toFixed(1));
console.log(`몸 힘 0.5%p에 최종이 한 칸이라도 ${p(f1)}%, 두 칸 넘게 ${p(f2)}%, 분야 하나가 두 칸 넘게 ${p(c2)}%, 세 칸 넘게 ${p(c3)}%`);console.log('세 해도 안 걸친 대운을 갈림길로 꼽은 사람',lk);
/* 4. 둘째 길: 첫째·둘째가 서로 맞물리고, 둘째를 봐도 첫째 셈이 안 바뀐다 */let tw=0;B.slice(0,2000).forEach(b=>{const S=E.compute(b);E.gradeOf(S);const A=E.rankOf(S,S.life),C=E.rankOf(S,S.life,true),D=E.rankOf(S,S.life);if(C.path!==A.alt||C.alt!==A.path||C.path===A.path||D.sc!==A.sc||!(C.Lv.d<=C.Mv.d&&C.Mv.d<=C.Hv.d)||E.zwOf(S)&&(z=>z.alt&&(E.zwRankOf(S,true).path!==z.alt||E.zwRankOf(S,true).Mv.d!==z.Mv.d))(E.zwRankOf(S)))tw++});console.log('1순위·2순위 사다리가 안 맞물리는 사람',tw);
process.exit(tw||bad||off>1.6||p(f2)>.8||p(c2)>1.8||lk?1:0);
