// v111에서 더한 쪽을 따로 짠 셈으로 맞댄다: 합과 합화, 세 겹의 해, 득령·득지·득세, 공망, 이중으로 센 데.  node test/deep2.js [사람 수]
const {E,births}=require('./engine.js');const N=+process.argv[2]||3000,m=(x,n)=>((x%n)+n)%n,SE=x=>x>>1,BE=[4,2,0,0,2,1,1,2,3,3,2,4];
const bad={},no=(k,x)=>{(bad[k]=bad[k]||[]).push(x)};let c=0,n=0,hw=0;const seen={},st=x=>String(x).replace(/<\/(p|div)>/g,'\n').replace(/<[^>]+>/g,'');
const HM={0:[1,4,7,10],1:[5,9,1,8],2:[8,0,4,11],3:[11,3,7,2],4:[2,6,10,5]},HE=[2,3,4,0,1],JE=[4,0,3,2,5];// 천간합이 변하는 달, 변한 기운, 시샘하는 글자
const NB={sg:'상관견관',hj:'관살혼잡',gj:'군겁쟁재',tj:'탐재괴인',hs:'효신탈식'};
births(20270111,N).forEach(b=>{const S=E.compute(b);E.gradeOf(S);n++;const id=[b.gender,b.y,b.m,b.d,b.h].join('/'),P=S.P,mb=S.M.b;
 // 천간합: 붙어 있고, 달이 맞고, 시샘이 없어야 변한다. 일간은 변하지 않는다
 const H=E.hapSheet(S);[[3,2],[2,1],[1,0],[3,1],[2,0],[3,0]].forEach(([i,j])=>{if(m(P[i].s-P[j].s,10)!==5)return;c++;const k=Math.min(P[i].s,P[j].s),me=i===1||j===1,ok=!me&&i-j===1&&HM[k].includes(mb)&&![0,1,2,3].some(z=>z!==i&&z!==j&&P[z].s===JE[k]);const o=H.filter(x=>/간 /.test(x.w)&&x.w.startsWith('시일월년'[i]+'간')&&x.w.includes('시일월년'[j]+'간'))[0];if(!o)return no('빠진 천간합',id);const v=o.v==='변했다';if(me?v!==!!(S.hwa&&S.hwa.i===(i===1?j:i)):v!==ok)no('천간합화',id+o.t);if(v){hw++;seen['합화']=1}else seen[o.v]=1});
 // 세 겹을 더하면 그해 운
 E.triOf(S).forEach(o=>{c++;if(Math.abs(o.e+o.d+o.c-E.yearLuck(S,o.y).v)>1e-9)no('세 겹 합',id+o.y)});
 // 득령·득지: 지장간 날수의 반을 넘게 나를 돕는가
 const D=E.deukOf(S),hp=i=>E.JJG[P[i].b].reduce((a,[x,d])=>a+([0,4].includes(m(SE(x)-SE(S.dm),5))?d:0),0);[[0,2],[1,1]].forEach(([r,i])=>{c++;if((D.R[r][1]==='얻었다')!==(hp(i)>=15))no('득령·득지',id);if((D.R[r][1]==='못 얻었다')!==(hp(i)===0))no('조금 얻음',id)});
 // 공망: 일주의 순에서 빠진 두 글자
 const q=[...Array(60).keys()].find(k=>k%10===S.D.s&&k%12===S.D.b),vo=[m(q-q%10+10,12),m(q-q%10+11,12)];c++;if(E.gongOf(S).G.map(o=>o.i).sort().join()!==[0,2,3].filter(i=>vo.includes(P[i].b)).join())no('공망',id);
 // 한 사실은 한 갈래에서만: 성패에서 센 흠을 구조의 흠에서 또 깎지 않는가, 용신의 뿌리 없음을 두 번 깎지 않는가
 const J=E.gyeokJudge(S),pt=k=>E.qualOf(S).parts.find(p=>p.k===k);c+=2;const inJ=J.bad.map(x=>NB[x.id]).filter(Boolean);if(pt('구조의 흠').d<0&&inJ.some(k=>pt('구조의 흠').x.startsWith(k)))no('흠을 두 번',id);if(E.floatOf(S).length===1&&(SE(S.dm)+E.floatOf(S)[0])%5===S.yong.el&&pt('재관의 뿌리').d<0)no('용신 뿌리를 두 번',id);if(E.qualOf(S).parts.some(p=>p.k==='달 자리'))no('월지 충을 두 번',id);
 // 여섯 축과 학파
 c+=2;const X=E.sixOf(S);if(X.length!==6||X.some(o=>o.g&&(o.g<1||o.g>9)))no('여섯 축',id);const sc=E.schoolOf(S).find(r=>r.n==='신살');if(+sc.L[0][1][0]!==E.gradeOf(S).g)no('학파 등급',id);
 const T=[E.deukHTML(S),E.roleHTML(S),E.rowHTML(E.climOf(S)),...E.linkPages(S),E.linkHTML(S),...E.hapPages(S),E.hapHTML(S),...E.gongPages(S),E.gongHTML(S),...E.weakPages(S),E.weakHTML(S),...E.sixPages(S),E.sixHTML(S),...E.schoolPages(S),E.schoolHTML(S),...(E.triOf(S).length?[...E.triPages(S),E.triHTML(S)]:[])].map(st).join('\n');c++;const w=T.match(/.{12}(undefined|NaN|null|\[object|\.\.|은는|을를|\(\)|, ,).{0,12}/);if(w)no('글 깨짐',id+w[0])});
console.log(`사람 ${n}명, 견준 칸 ${c.toLocaleString()}개, 변한 천간합 ${hw}. 나온 갈래 ${Object.keys(seen).join(', ')}`);const k=Object.keys(bad);k.forEach(x=>console.log('어긋남',x,bad[x].length,bad[x][0]));console.log(k.length?`틀린 갈래 ${k.length}`:'다 맞았다');process.exit(k.length?1:0);
