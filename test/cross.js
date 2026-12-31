// v109에서 더한 서로 얽히는 규칙을 따로 짠 셈으로 맞댄다: 용신이 드러났나·뿌리가 있나, 비거나 귀인을 만난 역마, 고비로 센 해.  node test/cross.js [사람 수]
const {E,births}=require('./engine.js');const N=+process.argv[2]||4000,m=(x,n)=>((x%n)+n)%n;
const SE=[0,0,1,1,2,2,3,3,4,4],HID={0:'9',1:'579',2:'024',3:'1',4:'419',5:'264',6:'35',7:'351',8:'684',9:'7',10:'473',11:'80'};// 지장간: 자 계 / 축 기신계 / 인 갑병무 / 묘 을 …
const hid=b=>({0:[8,9],1:[5,7,9],2:[4,2,0],3:[0,1],4:[1,9,4],5:[4,6,2],6:[2,5,3],7:[3,1,5],8:[4,8,6],9:[6,7],10:[7,3,4],11:[4,0,8]})[b].map(x=>SE[x]);
const bad={},no=(k,x)=>{(bad[k]=bad[k]||[]).push(x)};let c=0,n=0,big=0,hi=0;const st=x=>String(x).replace(/<[^>]+>/g,''),seen={};
births(20270109,N).forEach(b=>{const S=E.compute(b);E.gradeOf(S);n++;const id=[b.gender,b.y,b.m,b.d,b.h].join('/');
 // 용신이 하늘에 떴는가, 땅에 뿌리가 있는가
 const y=S.yong.el,A=E.yongAt(S),up=[0,2,3].some(i=>S.P[i]&&SE[S.P[i].s]===y),rt=S.P.some(p=>p&&hid(p.b).includes(y));c+=2;if(A.stem&&!up)no('드러남',id);if(up&&!A.stem&&!(S.elMv||[]).length)no('드러남2',id);if(A.root!==rt&&E.JJG[S.P[1].b].length)A.root&&!rt||!A.root&&S.P.some(p=>p&&E.JJG[p.b].some(([x])=>SE[x]===y))?no('뿌리',id):0;
 const yp=E.qualOf(S).parts.find(p=>p.k==='용신의 힘');if(!S.jong&&!S.yong.follow&&yp){c++;if(A.stem&&!A.root&&yp.d>.55)no('뿌리 없이 뜬 용신을 높이 침',id+yp.d);seen[A.stem?(A.root?'뜨고 뿌리':'뜨고 뿌리 없음'):(A.root?'숨음':'없음')]=1}
 // 역마: 공망이면 0
 const gs=Math.floor((m(S.D.s-S.D.b,12)/2*0+[...Array(60).keys()].find(k=>k%10===S.D.s&&k%12===S.D.b))/10)*10,vo=[m(gs+10,12),m(gs+11,12)];E.salsOf(S).filter(o=>o.n==='역마살').forEach(o=>{c++;const v=o.i!==1&&vo.includes(S.P[o.i].b);if(v&&!o.hp&&Math.abs(o.v)>1e-9)no('빈 역마',id);if(v)seen['빈 역마']=1});
 // 고비: 해가 이어지고, 대운이 바뀌는 해·일지와 부딪히는 해가 빠짐없이 들어 있는가
 const P=E.pivotOf(S),a0=P.length?P[0].y-P[0].a:0;P.forEach((o,i)=>{c+=3;if(i&&o.y!==P[i-1].y+1)no('해가 끊김',id);const t=o.M.map(q=>q[1]).join('|'),yb=m(o.y-4,12);if(S.daeun.some(d=>d.age===o.a)!==/대운으로 넘어감/.test(t))no('대운 바뀌는 해',id+o.y);if((m(S.D.b-yb,12)===6)!==/일지와 부딪힘|반음/.test(t))no('일지 충',id+o.y);if((m(S.M.b-yb,12)===6)!==/월지와 부딪힘/.test(t))no('월지 충',id+o.y);if(o.L!==E.yearLuck(S,o.y))no('그해 운',id);if(o.lv===2)big++;if(o.lv)hi++});
 // 글: 자리 표의 등급이 등급 쪽과 같은가, 어린이 글에 연애가 없는가
 const T=st(E.placeHTML(S))+' '+E.placePages(S).map(st).join(' ')+' '+st(E.splitSay(S))+' '+(P.length?E.pivotPages(S).map(st).join(' '):'');c++;if(/undefined|NaN|null/.test(T))no('글 깨짐',id);const G=E.catGrades(S),q=T.match(/사람조심 세기: \S+?(\d)등급/);if(!q||+q[1]!==G.find(x=>x.n==='인복').g)no('자리 표 등급',id)});
console.log(`사람 ${n}명, 견준 칸 ${c.toLocaleString()}개. 고비 ${(hi/n).toFixed(1)}해, 그 가운데 큰 고비 ${(big/n).toFixed(1)}해 / 사람`);console.log('나온 갈래',Object.keys(seen).join(', '));const k=Object.keys(bad);k.forEach(x=>console.log('어긋남',x,bad[x].length,bad[x][0]));console.log(k.length?`틀린 갈래 ${k.length}`:'다 맞았다');process.exit(k.length?1:0);
