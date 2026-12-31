// 글에 적힌 사실이 맞는지 본다. 앱에서는 네 기둥만 빌리고 십성·오행·뿌리·철은 여기서 따로 센다.  node test/fact.js 600
const {E,births}=require('./engine.js');const N=+process.argv.find(a=>/^\d+$/.test(a))||600,PP=births(9501,N);
const G='갑을병정무기경신임계',J='자축인묘진사오미신유술해',EL='목화토금수',GE=[0,0,1,1,2,2,3,3,4,4],JE=[4,2,0,0,2,1,1,2,3,3,2,4],MAIN=[9,5,0,1,4,2,3,5,6,7,4,8];
const HID=[[8,9],[9,7,5],[4,2,0],[0,1],[1,9,4],[4,6,2],[2,5,3],[3,1,5],[4,8,6],[6,7],[7,3,4],[4,0,8]]; // 지장간(여기 포함)
const TG=['비견','겁재','식신','상관','편재','정재','편관','정관','편인','정인'],GRP=['비겁','식상','재성','관성','인성'];const tg=(d,s)=>((GE[s]-GE[d]+5)%5)*2+((s%2)===(d%2)?0:1);
const st=h=>String(h).replace(/<rt>.*?<\/rt>/g,'').replace(/<br\s*\/?>/g,'\n').replace(/<\/(p|div|li|tr|td|h\d)>/g,'\n').replace(/<[^>]+>/g,'');
const C={},seen={},UP={},DN={};for(let i=0;i<N;i++){const b={...PP[i],name:'홍길동'},S=E.compute(b),dm=S.D.s,de=GE[dm];const P=[['년',S.Y],['월',S.M],['일',S.D],['시',S.H]].filter(x=>x[1]);
 const stem=P.filter(x=>x[0]!=='일').map(x=>x[1].s),br=P.map(x=>x[1].b);const sG=stem.map(s=>tg(dm,s)>>1),bG=br.map(x=>tg(dm,MAIN[x])>>1),sT=stem.map(s=>tg(dm,s)),bT=br.map(x=>tg(dm,MAIN[x]));const hG=br.flatMap(x=>HID[x].map(s=>tg(dm,s)>>1));const vis=g=>sG.includes(g)||bG.includes(g);const yel=S.yong.el,yg=(yel-de+5)%5;
 const M={s:E.storyPages(S),e:E.easyPages(S)};
 for(const m in M)for(const p of M[m]){let all=(p.paras||[]).filter(Boolean).map(st).join('\n');for(const t of all.split(/(?<=[.?!])\s+|\n/)){let x;
  const H=(k,bad)=>{seen[k]=(seen[k]||0)+1;if(bad){const z=C[k]||(C[k]={n:0,ex:[]});z.n++;if(z.ex.length<3)z.ex.push(`${m}[${p.chap}] ${b.gender}${b.y}-${b.m}-${b.d} ${b.h}:${b.mi} ${P.map(q=>G[q[1].s]+J[q[1].b]).join(' ')} | ${t.trim().slice(0,150)}`)}};
  if(/일간이 뿌리를 내린 데가 없다|땅에 박힌 뿌리가 없어/.test(t))H('뿌리 없다',hG.includes(0));
  if(/뿌리를 깊이 내렸다|땅에 깊이 박힌 뿌리가 있어/.test(t))H('뿌리 깊다',!bG.includes(0)&&!hG.includes(0));
  if(/뿌리가 거의 없/.test(t))H('뿌리 거의 없다',bG.includes(0));
  if(/땅속 어디에도 뿌리도 없/.test(t))H('종격 뿌리 전혀 없다',hG.includes(0));
  for(x of t.matchAll(/(비견|겁재|식신|상관|편재|정재|편관|칠살|정관|편인|정인)(?:\([^)]*\))?[이가] 천간에 (?:떠|떴|뜨)/g))H('십성 천간에 떴다',!sT.includes(TG.indexOf(x[1].replace('칠살','편관'))));
  for(x of t.matchAll(/(비겁|식상|재성|관성|관살|인성)(?:\([^)]*\))?[이가은는] 천간에 (?:떠|떴|뜨)/g))H('무리 천간에 떴다',!sG.includes(GRP.indexOf(x[1].replace('관살','관성')))&&!/않|못/.test(t));
  for(x of t.matchAll(/(비겁|식상|재성|관성|관살|인성)[은는] 땅속에만 있/g)){const g=GRP.indexOf(x[1].replace('관살','관성'));H('땅속에만 있다',sG.includes(g)||!(bG.includes(g)||hG.includes(g)))}
  for(x of t.matchAll(/막아 줄 관성이 없다/g))H('막아 줄 관성 없다',vis(3));
  for(x of t.matchAll(/필요한 [^()]*별\((비겁|식상|재성|관성|인성)\)이 없다/g))H('필요한 별 없다',vis(GRP.indexOf(x[1])));
  if(p.chap!=='인연'&&/거기에 용신이 없다/.test(t)){const ym=[GE[S.Y.s],GE[S.M.s],JE[S.Y.b],JE[S.M.b]];H('해와 달에 용신 없다',ym.includes(yel))}
  if((x=t.match(/(아내|남편) 별이 원국에 (?:드러나지 않|없)/)))H('배우자 별 없다',vis(x[1]==='아내'?2:3));
  if((x=t.match(/(아내|남편) 별이 년월 쪽에/))){const g=x[1]==='아내'?2:3;H('배우자 별 년월',![tg(dm,S.Y.s)>>1,tg(dm,S.M.s)>>1,tg(dm,MAIN[S.Y.b])>>1,tg(dm,MAIN[S.M.b])>>1].includes(g))}
  if((x=t.match(/(아내|남편) 별이 시주에/))&&S.H){const g=x[1]==='아내'?2:3;H('배우자 별 시주',![tg(dm,S.H.s)>>1,tg(dm,MAIN[S.H.b])>>1].includes(g))}
  if(/겉에 드러난 돈 글자는 없|드러난 돈 글자는 없/.test(t))H('돈 글자 없다',vis(2));if(/남편 글자는 없/.test(t))H('남편 글자 없다',vis(3));if(/아내 글자는 없/.test(t))H('아내 글자 없다',vis(2));
  if(/원국에 재성이 거의 없/.test(t))H('재성 거의 없다',vis(2));if(/니는 비겁이 없다/.test(t))H('비겁 없다',vis(0));
  for(x of t.matchAll(/(목|화|토|금|수)(?:\([^)]*\))?[이가]?(?: 기운이)? (?:원국에 |판에 |원국엔 )?거의 없/g))H('오행 거의 없다',P.some(q=>GE[q[1].s]===EL.indexOf(x[1])||JE[q[1].b]===EL.indexOf(x[1])));
  for(x of t.matchAll(/(비겁|식상|재성|관성|인성)\)?이 거의 없/g))H('십성 거의 없다',vis(GRP.indexOf(x[1])));
  for(x of t.matchAll(/(?<!~)(?<!\d)(\d+)세(?:부터)? ([갑을병정무기경신임계][자축인묘진사오미신유술해])/g)){const d=S.daeun.find(q=>q.age===+x[1]);if(d)H('대운 나이·간지',G[d.s]+J[d.b]!==x[2])}
  for(x of t.matchAll(/(19\d\d|20\d\d)년? ?\(?([갑을병정무기경신임계][자축인묘진사오미신유술해])(?!일|월)/g))H('연도·간지',G[(+x[1]-4)%10]+J[(+x[1]-4)%12]!==x[2]);
  {const O=/(높게 본 까닭은 이렇다|그나마 나은 건 이거다|좋은 점은 이거다)\. ([^.]+)\./.exec(all),Q=/(낮게 본 까닭은 이렇다|아쉬운 데도 있다|아쉬운 점은 이거다)\. ([^.]+)\./.exec(all);if(m==='e'&&t===all.split(/(?<=[.?!])\s+|\n/)[0]){if(O)(UP[O[2]]=UP[O[2]]||[]).push(1);if(Q)(DN[Q[2]]=DN[Q[2]]||[]).push(1)}}
  if((x=t.match(/^용신 (목|화|토|금|수)[이가] 천간에 떠/)))H('용신 떴다',!P.some(q=>GE[q[1].s]===EL.indexOf(x[1])));
  if((x=t.match(/용신[은이]? ?(목|화|토|금|수)\(/)))H('용신 이름',EL.indexOf(x[1])!==yel&&!/대로|이라면|바뀌|갈리|옛|요즘|다른/.test(t));
  if((x=t.match(/(한여름|초여름|늦여름|한겨울|초겨울|늦겨울|한봄|초봄|늦봄|한가을|초가을|늦가을)에 났/))){const o={초봄:2,한봄:3,늦봄:4,초여름:5,한여름:6,늦여름:7,초가을:8,한가을:9,늦가을:10,초겨울:11,한겨울:0,늦겨울:1};H('철',o[x[1]]!==S.M.b)}
  for(x of t.matchAll(/(목|화|토|금|수)[이가] (?:합까지 치면 )?(\d+)%로/g)){if(/합까지/.test(x[0]))continue;const q=S.elScore[EL.indexOf(x[1])]/S.elScore.reduce((a,c)=>a+c,0)*100;H('오행 퍼센트',Math.abs(q-+x[2])>.6)}
  for(x of t.matchAll(/(비겁|식상|재성|관성|인성)[이은]?가? (\d+)%/g)){const q=S.grpScore[GRP.indexOf(x[1])]/S.grpScore.reduce((a,c)=>a+c,0)*100;H('십성 퍼센트',Math.abs(q-+x[2])>.6)}
  for(x of t.matchAll(/(자오|축미|인신|묘유|진술|사해)충/g))H('충 이름',!(br.includes(J.indexOf(x[1][0]))&&br.includes(J.indexOf(x[1][1])))&&!/운|해|년|월|만나|들어/.test(t));
 }}}
const flip=Object.keys(UP).filter(k=>DN[k]);const nb=Object.values(C).reduce((a,c)=>a+c.n,0)+flip.length;
if(process.argv.includes('-v'))for(const k of Object.keys(seen).sort())console.log(C[k]?'✗':'✓',k,seen[k]);flip.forEach(k=>console.log('좋은 까닭과 나쁜 까닭에 같이 쓰인 말:',k));console.log(`사람 ${N}명, 사실 ${Object.values(seen).reduce((a,c)=>a+c,0)}곳, 틀린 것 ${nb}`);if(nb)process.exitCode=1;for(const k in C){console.log('\n##',k,C[k].n);C[k].ex.forEach(x=>console.log('  ',x))}
