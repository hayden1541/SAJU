// v108에서 더한 별 스물둘과 뿌리·창고·운 바뀌는 때를 따로 짠 셈으로 맞댄다.  node test/star2.js [사람 수]
// 표는 『삼명통회』 원문 글귀에서 바로 옮겼다. 십악대패는 표를 쓰지 않고 「녹이 공망에 든 날」이라는 뜻으로 셈한다
const {E,births}=require('./engine.js');const N=+process.argv[2]||6000;const G='甲乙丙丁戊己庚辛壬癸',Z='子丑寅卯辰巳午未申酉戌亥',m=(x,n)=>((x%n)+n)%n,J60=[...Array(60).keys()].map(i=>G[i%10]+Z[i%12]);
const LU={甲:'寅',乙:'卯',丙:'巳',丁:'午',戊:'巳',己:'午',庚:'申',辛:'酉',壬:'亥',癸:'子'},HAP={};'子丑 寅亥 卯戌 辰酉 巳申 午未'.split(' ').forEach(x=>{HAP[x[0]]=x[1];HAP[x[1]]=x[0]});
const voidOf=g=>{const i=J60.indexOf(g),s=i-i%10;return Z[m(s+10,12)]+Z[m(s+11,12)]};
const NA='金火木土金火水土金木 水土火木水金火木土金 火水土金木水土火木水'.replace(/ /g,''),nap=g=>NA[Math.floor(J60.indexOf(g)/2)];
const bad={},no=(k,x)=>{(bad[k]=bad[k]||[]).push(x)};let c=0,n=0;const seen={};
const third=b=>['亥子丑','寅卯辰','巳午未','申酉戌'].findIndex(x=>x.includes(b));
births(20270108,N).forEach(b=>{const S=E.compute(b),p=S.P.map(q=>q?G[q.s]+Z[q.b]:null);if(!p[0])return;n++;const y=p[3],mo=p[2][1],D=p[1],d=D[0],id=p.slice().reverse().join(' ')+' '+b.gender,want=[[],[],[],[]],br=(z,nm)=>p.forEach((q,i)=>{if(i!==3&&q[1]===z)want[i].push(nm)}),all=(L,nm)=>p.forEach((q,i)=>{if(L.includes(q[1]))want[i].push(nm)}),day=(L,nm)=>{if(L.split(' ').includes(D))want[1].push(nm)};const yb=y[1],yi=Z.indexOf(yb);
 br('寅巳申亥'[third(yb)],'고신살');br('戌丑辰未'[third(yb)],'과숙살');p.forEach((q,i)=>{if(i<3){const k=m(Z.indexOf(q[1])-yi,12);if(k===3||k===9)want[i].push('구교살');if(k===2)want[i].push('상문살');if(k===10)want[i].push('조객살')}});br('子午卯酉'.includes(yb)?'巳':'寅申巳亥'.includes(yb)?'酉':'丑','파쇄살');
 if(voidOf(D).includes(LU[d]))want[1].push('십악대패');
 day('丙子 丁丑 戊寅 辛卯 壬辰 癸巳 丙午 丁未 戊申 辛酉 壬戌 癸亥','음양차착');day('甲寅 乙卯 己未 丁未 庚申 辛酉 戊戌 癸丑','팔전');day('甲寅 丙辰 戊辰 庚辰 壬戌','일덕');day('丁酉 丁亥 癸巳 癸卯','일귀');day('甲子 己卯 甲午 己酉','진신');day({寅:'戊寅',卯:'戊寅',辰:'戊寅',巳:'甲午',午:'甲午',未:'甲午',申:'戊申',酉:'戊申',戌:'戊申',亥:'甲子',子:'甲子',丑:'甲子'}[mo],'천사일');
 if('甲己'.includes(d)&&['乙丑','己巳','癸酉'].includes(p[0]))want[0].push('금신');if('壬癸'.includes(p[0][0]))want[0].push('절로공망');
 {const s=J60[Math.floor(J60.indexOf(y)/10)*10],e={甲子:'水',甲午:'水',甲寅:'金',甲申:'金'}[s];if(e)p.forEach((q,i)=>{if(i<3&&nap(q)===e)want[i].push('사대공망')})}
 all({甲:'寅子',丙:'寅子',戊:'申',己:'未',丁:'亥',乙:'丑卯',癸:'丑卯',庚:'午',辛:'巳',壬:'辰'}[d],'복성귀인');all({寅:'戌',卯:'戌',辰:'戌',巳:'丑',午:'丑',未:'丑',申:'辰',酉:'辰',戌:'辰',亥:'未',子:'未',丑:'未'}[mo],'천희신');const tri=['寅午戌','亥卯未','申子辰','巳酉丑'].findIndex(x=>x.includes(mo));p.forEach((q,i)=>{if(q[0]==='壬庚丙甲'[tri])want[i].push('월공')});all(HAP[LU[d]],'암록');
 {const k=Z.indexOf(LU[d]),a=Z[m(k-1,12)],z=Z[m(k+1,12)];if(!p.some(q=>q[1]===LU[d])&&!voidOf(D).includes(LU[d]))for(const [i,j,at] of [[0,1,0],[1,2,2],[2,3,3]])if([p[i][1],p[j][1]].sort().join()===[a,z].sort().join())want[at].push('협록')}
 {const [dk,su]=[['丙丁','戊癸'],['甲乙','丁壬'],['壬癸戊己','丙辛甲己'],['庚辛','乙庚']][tri];p.forEach((q,i)=>{if(dk.includes(q[0])&&p.some((o,j)=>j!==i&&su.includes(o[0])))want[i].push('덕수귀인')})}
 want.forEach((w,i)=>{c+=22;const a=[...new Set(w)].sort().join(),g=S.spec2[i].slice().sort().join();w.forEach(x=>seen[x]=1);if(a!==g)no('표',`${id} ${i} 책 ${a} / 앱 ${g}`)});
 // 조건: 천을과 한자리거나 합이 있으면 고신·과숙이 아니다 / 십악대패는 재관격이면 해가 아니다 / 공망 살은 합이 있으면 0
 E.salsOf(S).forEach(o=>{if(!S.spec2[o.i].includes(o.n))return;c++;const nb=S.cheoneul.includes(S.P[o.i].b);if(/고신|과숙/.test(o.n)&&(nb||o.hp)&&Math.abs(o.v)>1e-9)no('외롭다고 치지 않는 자리',id+o.n);if(/고신|과숙|구교|상문|조객|파쇄|차착|팔전|공망/.test(o.n)&&o.v>.26)no('흉살인데 크게 좋다',id+o.n);if(/절로공망|사대공망/.test(o.n)&&o.hp&&Math.abs(o.v)>1e-9)no('합이 있으면 비지 않는다',id);if(/^(천사일|진신|복성귀인|암록|협록|덕수귀인|월공|천희신|일덕|일귀)$/.test(o.n)&&o.v<-1e-9)no('길신이 해를 준다',id+o.n)});
 // 뿌리: 『자평진전』 「長生祿刃，根之重者也；墓庫餘氣，根之輕者也」
 const EL='木木火火土土金金水水',BON={子:'癸',丑:'己',寅:'甲',卯:'乙',辰:'戊',巳:'丙',午:'丁',未:'己',申:'庚',酉:'辛',戌:'戊',亥:'壬'},SH={甲:'亥',丙:'寅',庚:'巳',壬:'申'},R=E.rootsOf(S);p.forEach((q,i)=>{c++;const e=EL[G.indexOf(q[0])],deep=p.some(o=>EL[G.indexOf(BON[o[1]])]===e||SH[q[0]]===o[1]||e==='土'&&'巳午'.includes(o[1]));if(R.rt[i].deep!==deep)no('깊은 뿌리',id+' '+q)});
 // 창고
 const GO={辰:'水',戌:'火',丑:'金',未:'木'};p.forEach((q,i)=>{c++;const g=R.go.find(o=>o.i===i);if(!!GO[q[1]]!==!!g||g&&'木火土金水'[g.e]!==GO[q[1]])no('창고',id);if(g&&(g.by==='충')!==p.some((o,j)=>j!==i&&m(Z.indexOf(o[1])-Z.indexOf(q[1]),12)===6))no('창고 충',id)});
 // 운이 바뀌는 때: 사흘에 한 해
 const K=E.kyoOf(S);c++;const t=Date.UTC(S.solar.y,S.solar.m-1,S.solar.d)+S.diffDays/3*365.2422*864e5,w=new Date(t);if(Math.abs(K[0].y*12+K[0].m-(w.getUTCFullYear()*12+w.getUTCMonth()+1))>1)no('바뀌는 때',id);if(Math.abs(K[0].y-K[0].ty)>1)no('대운표와 한 해 넘게 다르다',id)});
const miss='고신살 과숙살 구교살 상문살 조객살 파쇄살 십악대패 음양차착 팔전 절로공망 사대공망 일덕 일귀 진신 천사일 금신 복성귀인 천희신 월공 암록 협록 덕수귀인'.split(' ').filter(x=>!seen[x]);if(miss.length)no('한 번도 안 나온 별',miss.join());
console.log(`사람 ${n}명, 견준 칸 ${c.toLocaleString()}개`);const k=Object.keys(bad);k.forEach(x=>console.log('어긋남',x,bad[x].length,bad[x][0]));console.log(k.length?`틀린 갈래 ${k.length}`:'다 맞았다.');process.exitCode=k.length?1:0;
