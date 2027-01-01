// 용신 판정서(v115): 열네 항목을 따로 내고, 후보를 나란히 견주고, 책과 사례가 갈리면 유보한다.
// 쓰는 법: node test/ys.js [몇 명]. index.html 경로를 함께 적으면 그 파일을 본다
const N=+process.argv[2]||2500,{E}=require('./engine.js');
const {compute,ysOf,ysPages,ysHTML,ysYears,ysTally,yongAgree,viewsOf,midB,storyPages}=E,GAN='甲乙丙丁戊己庚辛壬癸',JI='子丑寅卯辰巳午未申酉戌亥',GAN_EL=[0,0,1,1,2,2,3,3,4,4];
const mod=(a,n)=>((a%n)+n)%n;let bad=0;const T=(ok,m)=>{if(!ok){bad++;if(bad<=20)console.log('  어긋남:',m)}};
let sd=20270101;const rnd=()=>(sd=(sd*1103515245+12345)&0x7fffffff)/0x7fffffff,ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));
// 1. 만세력: 1997-05-30 05:38 남, 대구·경산·표준시 모두 정축 을사 임신 계묘. 묘시는 경산 기준 05:26부터
const gz=S=>[...S.P].reverse().map(p=>GAN[p.s]+JI[p.b]).join(' '),me=(h,mi,corr)=>({gender:'M',cal:'solar',y:1997,m:5,d:30,h,mi,corr,ja:'yaja',name:'시험',v:'saju'});
const g0='丁丑 乙巳 壬申 癸卯',g1='丁丑 乙巳 壬申 壬寅';for(const c of ['k:대구','k:경북 경산','none'])T(gz(compute(me(5,38,c)))===g0,`${c} ${gz(compute(me(5,38,c)))}`);
T(gz(compute(me(5,26,'k:경북 경산')))===g0,'05:26은 묘시');T(gz(compute(me(5,25,'k:경북 경산')))===g1,'05:25는 인시');
// 2. 이 명식: 중화, 억부 답 없음, 조후 수, 병약 토, 격국 수·화, 종합 수(유보), 맞은편 화
{const S=compute(me(5,38,'k:대구')),Y=ysOf(S),V=Object.fromEntries(viewsOf(S).map(r=>[r[0],r[1].join()]));T(S.strength==='중화'&&V.억부===''&&V.조후==='4'&&V.통관===''&&V.병약==='2'&&V.격국==='4,1','다섯 관점 '+JSON.stringify(V));T(Y.y===4&&Y.h===3&&Y.k===0&&Y.opp===1,`종합 ${Y.y} ${Y.h} ${Y.k} ${Y.opp}`);const L=ysYears(S),y=new Set(L.map(x=>x.y));T(y.has(2023)&&y.has(2026),'갈리는 해에 물 해와 불 해가 다 있다')}
// 3. 여러 사람
let n=0,none=0,k=[0,0,0],yr=0,dup=0,kid=0;
for(let i=0;i<N;i++){const b={gender:rnd()<.5?'M':'F',cal:'solar',y:ri(1935,2024),m:ri(1,12),d:ri(1,28),h:ri(0,23),mi:ri(0,59),corr:'127.5',ja:'yaja',name:'시험',v:'saju'};const S=compute(b),Y=ysOf(S),id=`${b.y}-${b.m}-${b.d} ${b.h}시`;
  if(!Y){none++;T(!!S.jong||!S.yong.two,`${id} 보통 사주인데 판정서가 없다`);T(ysPages(S).length===0&&ysHTML(S)==='',`${id} 빈 판정서`);continue}n++;k[Y.k]++;
  const dm=GAN_EL[S.dm],up=e=>[0,4].includes(mod(e-dm,5)),A=yongAgree(S),one=Y.L.filter(o=>o.C.length===1),h=ysHTML(S,{});
  T(Y.y===S.yong.el&&Y.L[0].C[0]===Y.y,`${id} 첫 줄이 쓴 용신이 아니다`);
  T(one.length===5&&new Set(one.map(o=>o.C[0])).size===5,`${id} 다섯 기운이 하나씩 안 나온다`);
  T(Math.abs(one.reduce((a,o)=>a+o.cs,0)-1)<1e-6,`${id} 사례 몫 합이 1이 아니다`);
  T(up(Y.opp)!==up(Y.y),`${id} 맞은편 후보가 같은 방향이다`);
  T(Y.k===(Y.n===4?2:!midB(S)&&up(S.yong.two.cs)===up(Y.y)&&Y.n>=2?1:0),`${id} 유보 선`);
  T((h.match(/class="gc1"/g)||[]).length===14+ysYears(S).length,`${id} 열네 항목이 아니다`);
  T(/유보/.test(ysPages(S)[1])===(Y.k===0),`${id} 유보라는 말과 셈이 다르다`);
  T(!/undefined|NaN|\[object/.test(h+ysPages(S).join('')),`${id} 깨진 글`);
  const V=viewsOf(S);Y.L.forEach(o=>o.f.forEach((x,j)=>{const L=V[j][1];T(x===null===(L.length===0)&&(x!==2||L.some(e=>o.C.includes(e)))&&(x!==0||L.every(e=>!o.C.some(c=>up(c)===up(e)))),`${id} ${V[j][0]} 칸`)}));
  T((V[0][1].length===0)===(S.ratio>=.42&&S.ratio<.52),`${id} 고른 몸인데 억부가 답을 냈다`);
  // 고른 몸에서 요즘식과 조후법이 같으면 한 표
  if(A.dup){dup++;T(midB(S)&&S.yong.two.now===S.johuEl,`${id} 겹친 표`)}
  // 해 문답
  const L=ysYears(S);if(L.length){yr++;T(Y.k<2&&L.some(x=>x.s>0)&&L.some(x=>x.s<0)&&L.every(x=>Math.abs(x.s)>=.5&&x.y>=b.y+17),`${id} 갈리는 해`);const w=Object.fromEntries(L.map(x=>[x.y,Math.sign(x.s)])),l=Object.fromEntries(L.map(x=>[x.y,-Math.sign(x.s)]));const a=ysTally(S,w),c=ysTally(S,l);T(a.w===true&&a.a===L.length&&a.b===0&&c.w===false&&c.b===L.length,`${id} 답 셈`);T(ysTally(S,{}).m===0&&/세 해/.test(ysTally(S,{[L[0].y]:1}).t),`${id} 답이 모자랄 때`);T(ysTally(S,{1900:1,1901:1,1902:1}).m===0,`${id} 없는 해 답`)}
  if(i%25===0){const P=storyPages(S),has=P.some(p=>/용신 판정서/.test(p.chap)),ch=b.y>=2012;if(ch){kid++;T(!has,`${id} 아이에게 판정서가 보인다`)}else if(b.y<2005)T(has,`${id} 판정서가 이야기에 없다`)}}
console.log(`${n}명(종격 등 ${none}명 뺌): 유보 ${(k[0]/n*100).toFixed(1)}%, 기운다 ${(k[1]/n*100).toFixed(1)}%, 모인다 ${(k[2]/n*100).toFixed(1)}%. 해 문답이 나온 사람 ${yr}, 겹친 표를 하나로 친 사람 ${dup}, 아이 ${kid}`);
if(bad){console.log('어긋난 것',bad);process.exit(1)}console.log('다 맞음');
