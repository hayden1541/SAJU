// 만세력 검산: 앱과 코드를 나누지 않고 구한 답(calendar.csv)과 견준다.  node test/calendar.js
// 답은 절기를 ephem(천문 계산), 시계를 tz 자료(Asia/Seoul), 일주를 율리우스일로 따로 셈한 것이다. 절입 1분 안쪽은 셈법마다 갈려서 뺐다
const fs=require('fs'),path=require('path'),{E}=require('./engine.js');const c={};let bad=0;
for(const l of fs.readFileSync(path.join(__dirname,'calendar.csv'),'utf8').trim().split('\n')){const a=l.split(','),[k,y,m,d,h,mi,gender,corr,ja]=a,S=E.compute({gender,cal:'solar',y,m,d,h,mi,corr,ja,name:'x'}),g=[...[3,2,1,0].map(j=>S.P[j].s+'.'+S.P[j].b),S.daeun[0].man,S.fwd?1:0,S.daeun[0].s+'.'+S.daeun[0].b].join(','),w=a.slice(9).join(',');const o=c[k]=c[k]||[0,0];o[0]++;if(g!==w){o[1]++;bad++;if(bad<6)console.log('  다름',a.slice(0,9).join(' '),'| 답',w,'| 앱',g)}}
for(const k in c)console.log(`${k} ${c[k][0]-c[k][1]}/${c[k][0]}`);
// 일본 국립천문대가 낸 2026년 절기(한국과 같은 시각대). 절입 바로 앞뒤 1분에 월주가 바뀌는지 본다
const N='1-5 17:23,2-4 5:02,3-5 22:59,4-5 3:40,5-5 20:49,6-6 0:48,7-7 10:57,8-7 20:43,9-7 23:41,10-8 15:29,11-7 18:52,12-7 11:53'.split(',');let nb=0;for(const x of N){const [md,hm]=x.split(' '),t=Date.UTC(2026,+md.split('-')[0]-1,+md.split('-')[1],+hm.split(':')[0],+hm.split(':')[1]);const f=q=>{const u=new Date(q);return E.compute({gender:'M',cal:'solar',y:u.getUTCFullYear(),m:u.getUTCMonth()+1,d:u.getUTCDate(),h:u.getUTCHours(),mi:u.getUTCMinutes(),corr:'std',ja:'yaja'}).M.b};if(f(t)===f(t-6e4)||f(t-6e4)!==f(t-864e5)||f(t)!==f(t+864e5))nb++}
console.log(`2026년 절기 ${12-nb}/12`);bad+=nb;console.log(bad?`틀린 것 ${bad}`:'다 맞았다.');process.exitCode=bad?1:0;
