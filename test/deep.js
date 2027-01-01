// v110에서 더한 깊이 보기를 따로 짠 셈으로 맞댄다: 특수격 조건이 앱 판정과 같은가, 뿌리의 깊이가 글자 쪽과 같은가, 여덟 조각의 비율, 새 글이 깨지지 않는가.  node test/deep.js [사람 수]
const {E,births}=require('./engine.js');const N=+process.argv[2]||4000,m=(x,n)=>((x%n)+n)%n,SE=x=>x>>1,BE=[4,2,0,0,2,1,1,2,3,3,2,4];
const bad={},no=(k,x)=>{(bad[k]=bad[k]||[]).push(x)};let c=0,n=0;const seen={},ax=Array.from({length:10},()=>Array(10).fill(0));const st=x=>String(x).replace(/<\/(p|div)>/g,'\n').replace(/<[^>]+>/g,'');
const CHUNG=(a,b)=>m(a-b,12)===6,JS={0:11,2:2,6:5,8:8};// 양간의 장생: 갑해 병인 경사 임신. 흙은 사·오를 깊은 뿌리로 본다
births(20270110,N).forEach(b=>{const S=E.compute(b);E.gradeOf(S);n++;const id=[b.gender,b.y,b.m,b.d,b.h].join('/'),de=SE(S.dm),P=S.P,g=e=>m(e-de,5);
 // 특수격 여덟
 const L=E.specOf(S),on=k=>L.find(o=>o.n===k).on,J=S.jong?S.jong.weak?['','종아격','종재격','종살격'][S.jong.g]:S.jong.g===0?'종왕격':'종강격':'';
 ['종왕격','종강격','종아격','종재격','종살격'].forEach(k=>{c++;if(on(k)!==(J===k))no('종격',id+k)});c+=3;if(on('일행득기격')!==!!S.il)no('일행득기',id);if(on('화기격')!==!!S.hwa)no('화기',id);
 const cnt=[0,0,0,0,0];P.forEach(p=>{cnt[SE(p.s)]++;cnt[BE[p.b]]++});if(on('양기성상격')!==(cnt.filter(x=>x).length===2&&cnt.includes(4)))no('양기성상',id);L.filter(o=>o.on).forEach(o=>seen[o.n]=1);
 // 종격이면 돕는 글자나 뿌리가 정말 없는가(약한 쪽)
 if(S.jong&&S.jong.weak){c++;if(P.some((p,i)=>i!==1&&[0,4].includes(g(SE(p.s))))||P.some(p=>E.JJG[p.b].some(([x])=>[0,4].includes(g(SE(x))))))no('뿌리 있는 종격',id)}
 // 용신의 깊은 뿌리: 본기, 떠 있는 양간의 장생, 흙의 사·오
 const y=S.yong.el,ys=[0,2,3].filter(i=>SE(P[i].s)===y),dp=P.some(p=>BE[p.b]===y||ys.some(i=>JS[P[i].s]===p.b)||y===2&&(p.b===5||p.b===6));c++;if(E.yongAt(S).deep!==dp)no('용신 뿌리',id);
 // 월지 충은 『삼명통회』대로 깎이는가: 합으로 풀리지 않은 충만
 const mz=/월령 제강/.test(E.qualOf(S).parts.find(p=>p.k==='형충회합').x);c++;if(mz&&!P.some((p,i)=>i!==2&&CHUNG(p.b,P[2].b)))no('없는 월지 충',id);if(mz)seen['월지 충']=1;
 // 뿌리 없이 뜬 재관: 지장간까지 정말 없는가
 E.floatOf(S).forEach(k=>{c++;const e=(de+k)%5;if(P.some(p=>E.JJG[p.b].some(([x])=>SE(x)===e))||![0,2,3].some(i=>SE(P[i].s)===e))no('뜬 재관',id);seen['뜬 재관']=1});
 // 맑음이면 용신을 치는 글자가 천간에 없어야 하고, 흐림이면 있어야 한다
 const U=E.puOf(S),k=(y+3)%5,up=[0,2,3].some(i=>SE(P[i].s)===k);c++;if(U.k==='맑음'&&up||/흐림|반쯤/.test(U.k)&&!up)no('맑고 흐림',id+U.k);seen[U.k||'안 봄']=1;
 // 격이 반기는 운은 『자평진전』 조항에서만
 E.gkDae(S).forEach(o=>{c++;const gl=S.jong?null:E.gkLuck(S);if(!gl&&(E.gkFav(S,o.d.s,o.d.b).v))no('조항 없는 격 운',id)});
 E.axesOf(S).forEach((o,i)=>o.g&&ax[i][o.g]++);
 const T=[...E.standPages(S),E.standHTML(S),...(S.jong?[]:[...E.gkSheetPages(S),E.rowHTML(E.gkSheet(S).R)]),...E.specPages(S),E.specHTML(S),...E.realPages(S),E.realHTML(S),...E.clearPages(S),E.rowHTML(E.clearRows(S)),...E.gkDaePages(S),E.gkDaeHTML(S),...E.axPages(S),E.axHTML(S),...E.deepPages(S),E.deepHTML(S)].map(st).join('\n');c++;const w=T.match(/.{12}(undefined|NaN|null|\[object|\.\.|은는|을를|\(\)|, ,).{0,12}/);if(w)no('글 깨짐',id+w[0])});
const T9=[4,7,12,17,20,17,12,7,4];ax.forEach((a,i)=>{const t=a.reduce((x,y)=>x+y,0),p=a.slice(1).map(x=>x/t*100),d=Math.max(...p.map((x,j)=>Math.abs(x-T9[j])));c++;console.log('조각',i+1,p.map(x=>x.toFixed(0)).join(' '));if(d>(i===1||i===2?9:5))no('조각 비율',i+1+' '+d.toFixed(1))});// 격의 성패와 용신의 힘은 값이 몇 가지로 몰려 있어 넉넉히 본다
console.log(`사람 ${n}명, 견준 칸 ${c.toLocaleString()}개. 나온 갈래 ${Object.keys(seen).join(', ')}`);const k=Object.keys(bad);k.forEach(x=>console.log('어긋남',x,bad[x].length,bad[x][0]));console.log(k.length?`틀린 갈래 ${k.length}`:'다 맞았다');process.exit(k.length?1:0);
