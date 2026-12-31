// 화면이 부르는 함수를 갖가지 입력으로 다 불러, 멈추거나 빈말(undefined, NaN)이 섞이는 곳을 찾는다.  node test/crash.js 1500
// 태어난 시각 모름, 음력, 해외, 이름 없음까지 섞는다. v97까지는 시험이 시각을 아는 사람만 써서 「시간 모름」 백 명에 여섯이 멈추는 걸 놓쳤다
const {E}=require('./engine.js'),N=+process.argv[2]||1500;let s=+process.argv[3]||20261231;const r=()=>(s=(s*48271)%2147483647)/2147483647,ri=(a,b)=>a+Math.floor(r()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];const er={};let n=0;
const go=(k,b,f)=>{n++;let q;try{const t=JSON.stringify(f())||'';const m=t.match(/.{24}(undefined|NaN|\[object).{20}/);if(m)q=k+' 글자: '+m[0]}catch(e){q=k+' 멈춤: '+e.message}if(q){const o=er[q]=er[q]||[0,b];o[0]++}};
const mk=()=>{const unk=r()<.5;return {name:pick(['','홍길동']),gender:pick(['M','F']),cal:r()<.2?'lunar':'solar',y:ri(1901,2049),m:ri(1,12),d:ri(1,28),h:unk?'':ri(0,23),mi:unk?'':ri(0,59),unk,corr:pick(['127.5','std','x:LAX','x:SYD','129.08']),ja:pick(['yaja','tong','sun']),v:pick(['saju','zw','both'])}};
for(let i=0;i<N;i++){const b=mk();let S;try{S=E.compute(b)}catch(e){go('compute',b,()=>{throw e});continue}
 for(const f of ['storyPages','easyPages','buildReading','buildPrompt','catGrades','luckPages','moneyDist','flowHTML','monHTML','calcHTML','altHTML','salHTML','cycleHTML'])go(f,b,()=>E[f](S));go('sumHTML',b,()=>E.sumHTML(S,'saju'));go('relHTML',b,()=>E.relHTML(E.relSorted(S)));
 for(const [k,x] of [['d',E.kdn()],['m',E.monOf(E.kdn())],['y',new Date().getFullYear()]])go('lkCard '+k,b,()=>E.lkCard(S,k,x,'saju'));
 if(E.zwOf(S)){go('zwPages',b,()=>E.zwPages(S));go('bothPages',b,()=>E.bothPages(S));go('sumHTML both',b,()=>E.sumHTML(S,'both'))}
 if(i%4===0){const c=mk();c.cal='solar';let T;try{T=E.compute(c)}catch(e){continue}go('gunghapPages',[b,c],()=>E.gunghapPages(S,T))}}
const L=Object.entries(er).sort((a,b)=>b[1][0]-a[1][0]);L.slice(0,12).forEach(([k,v])=>console.log(`  ${v[0]}번 ${k.slice(0,150)} | ${JSON.stringify(v[1]).slice(0,200)}`));console.log(`사람 ${N}명, 부른 것 ${n}번, 걸린 것 ${L.length}가지`);process.exitCode=L.length?1:0;
