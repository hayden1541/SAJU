// 나라별 사이트가 공개한 몸 힘 셈 열한 가지. 앱(worldStr)과 따로 짜서 답이 같은지 보고, 책 저자의 판정과도 견준다.  node test/world.js
// 자리마다 주는 점수와 문턱은 사이트 글에 적힌 대로다. 베트남 식의 나눔과 무적률수의 문턱(절반)은 안 적혀 있어 어림했다
const fs=require('fs'),{E,byPillars,births}=require('./engine.js');const G='甲乙丙丁戊己庚辛壬癸',Z='子丑寅卯辰巳午未申酉戌亥',GE=[0,0,1,1,2,2,3,3,4,4],MB=[9,5,0,1,4,2,3,5,6,7,4,8],m5=x=>((x%5)+5)%5;
const H2={子:'癸',丑:'己癸辛',寅:'甲丙戊',卯:'乙',辰:'戊乙癸',巳:'丙戊庚',午:'丁己',未:'己丁乙',申:'庚壬戊',酉:'辛',戌:'戊辛丁',亥:'壬甲'};
const hid=(b,w)=>{const L=[...H2[Z[b]]],q=w[L.length];return L.map((c,i)=>[GE[G.indexOf(c)],q[i]])};const help=(d,e)=>{const g=m5(e-d);return g===0||g===4};
const UN=(d,b)=>{const st=[11,6,2,9,2,9,5,0,8,3][d];return ((d%2?st-b:b-st)%12+12)%12};// 0장생..11양
const M={
 '한국 여덟 점(월지 2점)':S=>{const d=GE[S.dm];let v=0;[0,2,3].forEach(i=>v+=help(d,GE[S.P[i].s]));[0,1,2,3].forEach(i=>v+=(i===2?2:1)*help(d,GE[MB[S.P[i].b]]));const mo=help(d,GE[MB[S.M.b]]);return {x:v+(mo?.1:0),s:v>4||v===4&&mo}},
 '중국 득령3 통근2 투출1':S=>{const d=GE[S.dm];let v=help(d,GE[MB[S.M.b]])?3:0;[0,1,2,3].forEach(i=>{if(GE[MB[S.P[i].b]]===d)v+=2;if(!help(d,GE[MB[S.P[i].b]]))v-=1});[0,2,3].forEach(i=>v+=help(d,GE[S.P[i].s])?1:-1);return {x:v,s:v>=4?true:v<=1?false:null}},
 '중국 월령 계수(왕2 상1.5 휴.8 수.7 사.5)':S=>{const d=GE[S.dm],me=GE[MB[S.M.b]],yu={4:0,7:1,10:3,1:4}[S.M.b],k=e=>e===me?2:e===yu?1.5:m5(e-me)===1?1.5:m5(me-e)===1?.8:m5(me-e)===2?.7:.5;const el=[0,0,0,0,0];S.P.forEach(p=>{el[GE[p.s]]+=1;hid(p.b,{1:[6],2:[4,2],3:[3,2,1]}).forEach(([e,w])=>el[e]+=w)});let a=0,b=0;el.forEach((v,e)=>help(d,e)?a+=v*k(e):b+=v*k(e));return {x:a/(a+b),s:a>b+1e-9}},
 '중국 5점식(월지 두 배)':S=>{const d=GE[S.dm];let v=0;[0,2,3].forEach(i=>v+=help(d,GE[S.P[i].s])?5:-5);S.P.forEach((p,i)=>hid(p.b,{1:[8],2:[6,2],3:[5,2,1]}).forEach(([e,w])=>v+=(help(d,e)?1:-1)*w*(i===2?2:1)));return {x:v,s:v>0}},
 '대만 무적률수(천간 36 지지 30)':S=>{const d=GE[S.dm],T=['癸30','己18癸9辛3','甲16丙7戊7','乙30','戊18乙9癸3','丙16戊7庚7','丁21己9','己18丁9乙3','庚16壬7戊7','辛30','戊18辛9丁3','壬21甲9'];let a=0,t=0;S.P.forEach(p=>{t+=66;a+=help(d,GE[p.s])?36:0;[...T[p.b].matchAll(/(.)(\d+)/g)].forEach(q=>a+=help(d,GE[G.indexOf(q[1])])?+q[2]:0)});return {x:a/t,s:a/t>=.5}},
 '일본 운세 에너지(십이운 세 기둥 20)':S=>{const P=[9,7,10,11,12,8,4,2,5,1,3,6];const v=[1,2,3].reduce((a,i)=>a+P[UN(S.dm,S.P[i].b)],0);return {x:v,s:v>=20}},
 '일본 오행 세기(월지 세 배)':S=>{const d=GE[S.dm];let a=0,b=0;S.P.forEach((p,i)=>{help(d,GE[p.s])?a++:b++;const w=i===2?3:1;help(d,GE[MB[p.b]])?a+=w:b+=w});return {x:a-b,s:a>b}},
 '일본 월령점+통변성+십이운':S=>{const T=['10013','10212','31001','31001','21201','13300','13300','12210','00031','00031','01221','10013'],d=GE[S.dm];let v=+T[S.M.b][d];[0,2,3].forEach(i=>v+=help(d,GE[S.P[i].s])?1:-1);S.P.forEach(p=>{v+=help(d,GE[MB[p.b]])?1:-1;const u=UN(S.dm,p.b);v+=[2,3,4].includes(u)?1:[6,7,8,9].includes(u)?-1:0});return {x:v,s:v>=2?true:v<=-2?false:null}},
 '영어권 100점(월지 40)':S=>{const d=GE[S.dm];let v=0;[[3,8],[2,12],[0,12]].forEach(([i,w])=>v+=help(d,GE[S.P[i].s])?w:0);[[3,4],[2,40],[1,12],[0,12]].forEach(([i,w])=>hid(S.P[i].b,{1:[1],2:[.7,.3],3:[.6,.3,.1]}).forEach(([e,q])=>v+=help(d,e)?w*q:0));return {x:v,s:v>=50-1e-9}},
 '베트남 득령45 득지30 생15 조10':S=>{const d=GE[S.dm];const q={1:[1],2:[.7,.3],3:[.6,.3,.1]};let v=hid(S.M.b,q).reduce((a,[e,w])=>a+(help(d,e)?w*45:0),0);v+=[0,1,3].reduce((a,i)=>a+hid(S.P[i].b,q).reduce((x,[e,w])=>x+(e===d?w*10:0),0),0);v+=Math.min(1,[0,2,3].filter(i=>m5(GE[S.P[i].s]-d)===4).length/1.5)*15+Math.min(1,[0,2,3].filter(i=>GE[S.P[i].s]===d).length/1.5)*10;return {x:v,s:v>52?true:v<49?false:null}},
 '베트남 글자 넷 이상':S=>{const d=GE[S.dm];let v=0;[0,2,3].forEach(i=>v+=help(d,GE[S.P[i].s]));S.P.forEach(p=>v+=help(d,GE[MB[p.b]]));return {x:v,s:v>=4}},
 '우리 앱':S=>({x:S.ratio,s:S.ratio>=.47})};
const path=require('path'),B=JSON.parse(fs.readFileSync(path.join(__dirname,'books.json'),'utf8')).filter(x=>x.v!=='종').map(x=>({...x,S:byPillars(x.p,x.g)})).filter(x=>!(x.S.jong||x.S.yong.follow||x.S.il));let bad=0;const K=Object.keys(M),R=births(4401,4000).map(b=>E.compute(b));
let n=0,df=0;R.forEach(S=>{const o=E.worldStr(S);if(!o)return;n++;K.slice(0,-1).forEach((k,i)=>{if(o[i][1]!==M[k](S).s)df++})});console.log(`앱 셈과 다른 것 ${df} (사람 ${n}명 × 11)`);bad+=df;
console.log(`책 사례 ${B.length}건`);for(const k of K){let ok=0,m=0;B.forEach(x=>{const r=M[k](x.S).s;if(r!==null){m++;ok+=r===(x.v!=='약')}});console.log(`  ${k}: ${ok}/${m} ${(ok/m*100).toFixed(1)}%`)}
// 균시차: 널리 알려진 값과 1분 안쪽인지
for(const [m,d,v] of [[2,11,-14.2],[5,14,3.7],[7,26,-6.5],[11,3,16.4],[6,13,0],[12,25,0]]){const e=E.eot(Date.UTC(2000,m-1,d,3));if(Math.abs(e-v)>1){bad++;console.log('균시차가 다르다',m,d,e)}}
console.log(bad?`틀린 것 ${bad}`:'다 맞았다.');process.exitCode=bad?1:0;
