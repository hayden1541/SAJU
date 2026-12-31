// 태어난 곳: 고른 지역의 경도만큼만 시각이 고쳐지는지, 옛 값과 옛 링크가 그대로 통하는지 본다.  node test/place.js
const {E,births}=require('./engine.js');let bad=0;const no=x=>{bad++;console.log('어긋남',x)};const q={gender:'M',cal:'solar',y:1997,m:5,d:30,h:5,mi:38,ja:'yaja',name:'홍길동'};const go=(c,o)=>E.compute({...q,corr:c,...(o||{})});
const L={'k:서울':126.98,'k:부산':129.08,'k:경북 경산':128.74,'k:전남 목포':126.39,'k:강원 고성':128.47,'k:경남 고성':128.32,'k:경북 울릉':130.9,'k:제주 서귀포':126.56,'k:인천 백령도':124.71};
for(const [c,l] of Object.entries(L)){const S=go(c);if(S.inp.corr!==c||Math.abs(S.tz.shift-l*4)>1e-6)no(c+' '+S.tz.shift);const T=go(c+'@s');if(Math.abs(T.tz.shift-540)>1e-6)no(c+' 고치지 않음');const U=go(c+'@t');if(Math.abs(U.tz.shift-l*4-E.eot(Date.UTC(1997,4,29,20,38)))>1e-6)no(c+' 계절 차이')}
/* 옛 값: 경도 숫자, std, tst */for(const [a,b] of [['128.74','k:경북 경산'],['126.98','k:서울'],['std','127.5@s'],['tst','127.5@t']]){const x=go(a),y=go(b);if(JSON.stringify(x.P)!==JSON.stringify(y.P)||Math.abs(x.tz.shift-y.tz.shift)>1e-6)no(a+' '+b)}
/* 없는 곳을 적은 링크는 한국 가운데로 친다 */for(const c of ['k:없는곳','k:경북 없는곳','__proto__','k:constructor','x:없음','',undefined,null])if(go(c).inp.corr!=='127.5')no(String(c));
/* 1954~61년에는 시계가 동경 127.5도였다 */if(Math.abs(go('k:경북 경산',{y:1958,m:12}).tz.std-510)>0)no('1958년 표준시');
let n=0,ch=0;births(99,4000).forEach(b=>{const a=E.compute(b),s=E.compute({...b,corr:'k:부산'});n++;if(a.H.b!==s.H.b)ch++;if(JSON.stringify(a.Y)!==JSON.stringify(s.Y)||JSON.stringify(a.M)!==JSON.stringify(s.M))no('년주·월주는 곳에 따라 바뀌지 않는다')});
console.log(`부산을 고르면 시주가 달라지는 사람 ${(ch/n*100).toFixed(1)}%`);console.log(bad?`틀린 것 ${bad}`:'다 맞았다.');process.exitCode=bad?1:0;
