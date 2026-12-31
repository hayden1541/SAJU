// 별과 살: 책이 적은 표와 조건만 보고 따로 짠 셈을 앱과 맞댄다. 앱에서는 여덟 글자와 몸 힘, 십성만 빌린다.  node test/star.js [사람 수]
// 표와 조건은 『삼명통회』 권3·권6, 도화와 관살은 『연해자평』, 문창은 『천리명고』, 백호는 『조명종경집』
const {E,births}=require('./engine.js');const N=+process.argv[2]||8000;const G='甲乙丙丁戊己庚辛壬癸',Z='子丑寅卯辰巳午未申酉戌亥',m=(x,n)=>((x%n)+n)%n;
const UN=['장생','목욕','관대','건록','제왕','쇠','병','사','묘','절','태','양'],JS={甲:'亥',丙:'寅',戊:'寅',庚:'巳',壬:'申',乙:'午',丁:'酉',己:'酉',辛:'子',癸:'卯'},un=(d,b)=>UN[m((Z.indexOf(b)-Z.indexOf(JS[d]))*('甲丙戊庚壬'.includes(d)?1:-1),12)];
const sit=(d,b)=>({장생:'st',관대:'st',건록:'st',제왕:'st',사:'wk',절:'wk'})[un(d,b)]||'';
const T={천을귀인:{甲:'丑未',戊:'丑未',庚:'丑未',乙:'子申',己:'子申',丙:'亥酉',丁:'亥酉',壬:'卯巳',癸:'卯巳',辛:'午寅'},문창귀인:{甲:'巳',乙:'午',丙:'申',戊:'申',丁:'酉',己:'酉',庚:'亥',辛:'子',壬:'寅',癸:'卯'},학당귀인:JS,문곡귀인:{甲:'亥',乙:'子',丙:'寅',丁:'卯',戊:'寅',己:'卯',庚:'巳',辛:'午',壬:'申',癸:'酉'},금여:{甲:'辰',乙:'巳',丙:'未',戊:'未',丁:'申',己:'申',庚:'戌',辛:'亥',壬:'丑',癸:'寅'},양인살:{甲:'卯',丙:'午',戊:'午',庚:'酉',壬:'子'},태극귀인:{甲:'子午',乙:'子午',丙:'卯酉',丁:'卯酉',戊:'申辰戌丑未',己:'申辰戌丑未',庚:'寅亥',辛:'寅亥',壬:'巳申',癸:'巳申'}};
const BH='戊辰 丁丑 丙戌 乙未 甲辰 癸丑 壬戌'.split(' '),pr=s=>s.split(' ').flatMap(x=>[x,x[1]+x[0]]),SIX=pr('子未 丑午 寅酉 卯申 辰亥 巳戌'),GM=pr('子酉 丑午 寅未 卯申 辰亥 巳戌'),HAP=pr('子丑 寅亥 卯戌 辰酉 巳申 午未'),CH=pr('子午 丑未 寅申 卯酉 辰戌 巳亥'),BEST={甲:'未',乙:'子',己:'申',庚:'丑'};
const bad={},no=(k,x)=>{(bad[k]=bad[k]||[]).push(x)};let n=0,c=0;const near=(a,b)=>Math.abs(a-b)<1e-9;
births(4242,N).forEach(b=>{const S=E.compute(b);if(!S.known)return;n++;const p=S.P.map(q=>G[q.s]+Z[q.b]),d=p[1][0],id=p.slice().reverse().join(' ')+' '+b.gender;
 for(const k in T)p.forEach((q,i)=>{c++;if((T[k][d]||'').includes(q[1])!==S.spec[i].includes(k))no(k,id)});
 p.forEach((q,i)=>{c++;if(BH.includes(q)!==S.spec[i].includes('백호살'))no('백호',id);if((i===1&&['庚辰','庚戌','壬辰','戊戌'].includes(q))!==S.spec[i].includes('괴강살'))no('괴강',id)});
 const tg=S.stemTG,deok=S.spec.some(l=>l.includes('천덕귀인')||l.includes('월덕귀인')),L=E.salsOf(S),W={};
 L.forEach(o=>{c++;const q=p[o.i],s=sit(d,q[1]),same=(P)=>p.some((r,j)=>j!==o.i&&P.includes(r[1]+q[1])),chung=same(CH),noble=T.천을귀인[d].includes(q[1]);if(o.ps!==s)no('자리 '+o.n,id);
  /* 공망이면 비지만 합이 있으면 비지 않는다 */const void_=o.gm&&!o.hp,E1=[o.i===1?'':tg[o.i],E.tenGodB?E.tenGodB(S.dm,S.P[o.i].b):''];let lo=-9,hi=9;
  if(o.n==='천을귀인'){lo=0;const base=BEST[d]===q[1]?1:s==='st'?1:s==='wk'?('丙丁壬癸'.includes(d)?.6:.2):.6;const w=base*(void_?.5:1)*(chung?.6:1);if(!near(o._r??w,w))no('천을 몫',id);W[o.n]=w;if(o.v<=0)no('천을 부호',id)}
  if(/덕귀인/.test(o.n)&&o.v<=0)no('천월덕은 늘 좋다',id);
  if(['겁살','재살','망신살','육해살','천살','월살','백호살','고란살','양인살'].includes(o.n)){if(noble&&o.v<-1e-9)no('천을이 앉으면 흉살이 물러난다',id+' '+o.n);if(!noble&&s==='st'&&!void_&&!deok&&['천살','월살','백호살'].includes(o.n)&&o.v>=0)no('흉살 생왕',id+' '+o.n)}
  if(o.n==='홍염살'&&('戊壬'.includes(d)?Math.abs(o.v)>1e-9:o.v>1e-9))no('홍염',id);
  if(o.n==='역마살'&&o.v<0)no('역마는 경사로운 신',id);
  if(o.n==='양인살'){const big=S.ratio>=.52&&S.tgCount['편관']>0;if(big&&o.v<=0)no('살과 인이 다 있으면 귀하다',id);if(!big&&S.ratio<.42&&Math.abs(o.v)>1e-9)no('약하면 양인이 흉이 아니다',id)}});
 // 원진·귀문
 const yb=p[3][1],yi=Z.indexOf(yb),yang=yi%2===0,wt=Z[m(yi+6+(yang===(b.gender==='M')?1:-1),12)];const R=E.natalRels(S);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const o=R.find(q=>q.k==='지지'&&q.i===i&&q.j===j),t=o?o.tags:[],pq=p[i][1]+p[j][1];c+=2;const book=j===3&&p[i][1]===wt,ex=book?1:SIX.includes(pq)?.5:0;if(t.includes('원진')!==ex>0)no('원진 유무',id);if(ex&&o.wj!==ex)no('원진 몫',id);if(t.includes('귀문')!==GM.includes(pq))no('귀문 유무',id);if(GM.includes(pq)&&o.hy!==(j===3?1:.5))no('귀문 몫',id)}
});
console.log(`사람 ${n}명, 견준 칸 ${c.toLocaleString()}개`);const k=Object.keys(bad);k.forEach(x=>console.log('어긋남',x,bad[x].length,bad[x][0]));console.log(k.length?`틀린 갈래 ${k.length}`:'다 맞았다.');process.exitCode=k.length?1:0;
