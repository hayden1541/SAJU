// index.html에서 셈하는 부분만 꺼내 노드에서 돌린다. 여덟 글자를 바로 넣는 길(_fp)과, 닮은 사례에서 자기 자신을 빼는 길(LOO)은 시험할 때만 붙인다
const fs=require('fs'),path=require('path'),Module=require('module');
const F=path.join(__dirname,'..','index.html'),h=fs.readFileSync(process.argv.find(a=>/\.html$/.test(a))||F,'utf8');
let js=h.match(/<script>([\s\S]*)<\/script>/)[1];
const once=(a,b)=>{if(js.split(a).length!==2)throw Error('시험용 고리를 걸 자리가 바뀌었다: '+a.slice(0,60));js=js.replace(a,()=>b)};
once('const P=[H,D,M,Y];const dm=D.s;','if(inp0._fp){const q=inp0._fp;Object.assign(Y,q[0]);Object.assign(M,q[1]);Object.assign(D,q[2]);H={...q[3]}}const P=[H,D,M,Y];const dm=D.s;');
once('const N=caseDB().filter(c=>caseFit(S,c)).map(',"const __k=S.inp._fp?[S.Y,S.M,S.D,S.H].map(q=>q?q.s+q.b.toString(12):''):null;const N=caseDB().filter(c=>caseFit(S,c)&&(!__k||[0,1,2,3].filter(i=>c.p.substr(i*2,2)===__k[i]).length<3)).map(");
js+='\nmodule.exports={salsOf,salGroup,luckNum,luckFavor,worldStr,eot,specials,branchRel,salSit,wonjinOf,SQ,SRC,srcOf,srcRows,compute,gradeOf,catGrades,gyeokJudge,luckFavor,easyPages,storyPages,zwPages,bothPages,rankOf,zwRankOf,specials2,specials0,rootsOf,kyoOf,yongAt,JD,JZ,JB,JD_AT,addJd,jdOf,jdHTML,jdGh,jdField,panEx,band,catRaw,roleOf,roleHTML,deukOf,deukHTML,linkOf,linkPages,linkHTML,hapSheet,hapPages,hapHTML,gongOf,gongPages,gongHTML,weakOf,weakPages,weakHTML,triOf,triPages,triHTML,sixOf,verdictOf,traceOf,sixPages,sixHTML,schoolOf,schoolPages,schoolHTML,climOf,standOf,standPages,standHTML,gkSheet,gkSheetPages,rowHTML,specOf,specPages,specHTML,yongReal,fiveOf,realPages,realHTML,clearRows,clearPages,gkDae,gkDaePages,gkDaeHTML,axRaw,axesOf,axPages,axHTML,rareOf,deepOf,deepPages,deepHTML,medOf,puOf,floatOf,gkFav,gkLuck,pivotOf,pivotPages,pivotHTML,placePages,placeHTML,revOf,splitSay,yearLuck,lifeCurve,zwOf,ageNow,luckNum,qualOf,zwGradeOf,zwBr,zwMb,wallOff,sumHTML,buildReading,buildPrompt,luckPages,lkCard,lkGrid,kdn,monOf,gunghapPages,moneyDist,flowHTML,monHTML,calcHTML,altHTML,relHTML,relSorted,salHTML,cycleHTML,catHTML,natalRels,JJG,GAN_EL};';
const m=new Module(F,null);m.filename=F;m.paths=[];m._compile(js,F.replace('.html','.js'));
const G='甲乙丙丁戊己庚辛壬癸',Z='子丑寅卯辰巳午未申酉戌亥',pz=x=>({s:G.indexOf(x[0]),b:Z.indexOf(x[1])});
/* 여덟 글자로 셈하기. 날짜는 해·달만 맞춘 가짜고, 대운은 보지 않는다 */
exports.byPillars=(p,g='M')=>{const q=p.split(' ').map(pz),i=[...Array(60).keys()].find(k=>k%10===q[0].s&&k%12===q[0].b);let y=1924+i;const mo=[12,1,2,3,4,5,6,7,8,9,10,11][q[1].b];if(q[1].b===1)y++;return m.exports.compute({name:'',gender:g,cal:'solar',y,m:mo,d:20,h:q[3].b===0?0:q[3].b*2,mi:0,corr:'std',ja:'yaja',_fp:q})};
/* 씨가 같으면 늘 같은 사람들이 나온다 */
exports.births=(seed,n)=>{let s=seed;const r=()=>(s=(s*48271)%2147483647)/2147483647;return Array.from({length:n},()=>({gender:r()<.5?'M':'F',cal:'solar',y:1945+Math.floor(r()*70),m:1+Math.floor(r()*12),d:1+Math.floor(r()*28),h:Math.floor(r()*24),mi:Math.floor(r()*60),corr:'127.5',ja:'yaja',name:'홍길동'}))};
exports.E=m.exports;
