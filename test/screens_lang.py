# 영어·중국어 화면 돌아보기: python3 test/screens_lang.py <index.html 절대 경로> en,zh 320,390,1366
import asyncio,sys,re
from playwright.async_api import async_playwright
BASE=sys.argv[1];LANGS=sys.argv[2].split(',') if len(sys.argv)>2 else ['en','zh'];WS=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else [320,390,1366];SHOT=len(sys.argv)>4
A='gender=M&cal=solar&y=1997&m=5&d=30&h=5&mi=38';GH='mode=gh&a_name=Alice&a_gender=F&a_cal=solar&a_y=1990&a_m=3&a_d=3&a_h=7&a_mi=10&a_corr=x%3ANYC&b_name=&b_gender=M&b_cal=solar&b_y=1988&b_m=11&b_d=20&b_h=20&b_mi=1'
CHK="""()=>{const S=document.getElementById('story'),W=innerWidth,bad=[],kr=/[가-힣]/;const T=document.createTreeWalker(S,NodeFilter.SHOW_TEXT);while(T.nextNode()){const n=T.currentNode,p=n.parentElement;if(!kr.test(n.nodeValue)||p.closest('script,style,.i-lang,#i-lang,#stLgs,#stLg'))continue;const r=p.getBoundingClientRect();if(p.closest('.hidden')||getComputedStyle(p).display==='none')continue;bad.push('한글:'+n.nodeValue.trim().slice(0,40))}
S.querySelectorAll('[aria-label],[placeholder],[title]').forEach(e=>{for(const a of ['aria-label','placeholder','title']){const v=e.getAttribute(a);if(v&&kr.test(v))bad.push('속성:'+v.slice(0,50))}});
if(/undefined|NaN|\\[object|null/.test(S.innerText))bad.push('깨진 말:'+(S.innerText.match(/.{0,30}(undefined|NaN|\\[object|null).{0,20}/)||[''])[0]);
const t=document.getElementById('stText');[t,...t.querySelectorAll('*')].forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>W+1.5||r.left<-1.5)&&!e.closest('svg')&&getComputedStyle(e).position!=='absolute')bad.push('넘침:'+e.tagName+'.'+e.className+' '+Math.round(r.right)+' '+(e.innerText||'').slice(0,24))});
t.querySelectorAll('.gt b,.gt u,.zr span,td,th,.chips span,.zc span,.tag,.n').forEach(e=>{if(e.scrollWidth>e.clientWidth+2&&e.clientWidth&&getComputedStyle(e).overflow!=='visible')bad.push('잘림:'+e.className+' '+e.innerText.slice(0,24))});
return [...new Set(bad)].slice(0,8)}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);tot=0
        for lg in LANGS:
            for w in WS:
                ctx=await b.new_context(viewport={'width':w,'height':844 if w<800 else 900},is_mobile=w<800,has_touch=w<800,device_scale_factor=2 if w<800 else 1,locale='ko-KR');await ctx.add_init_script(f"try{{localStorage.setItem('halbae_lang','{lg}')}}catch(e){{}}")
                for nm,q in (('intro',''),('saju',f'name=Alice&{A}&v=saju'),('zw',f'name=Alice&{A}&v=zw'),('both',f'{A}&v=both'),('day',f'{A}&v=saju&f=d'),('mon',f'{A}&v=zw&f=m'),('year',f'{A}&v=both&f=y'),('kid','name=Bo&gender=F&cal=solar&y=2016&m=8&d=3&h=14&mi=20&v=both'),('unk','name=Cho&gender=F&cal=solar&y=1950&m=8&d=3&unk=1&v=saju'),('gh',GH)):
                    pg=await ctx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)));await pg.route('**/*google*',lambda r:r.abort());await pg.goto(f'file://{BASE}'+('#'+q if q else ''));await pg.wait_for_timeout(700);n=await pg.evaluate('__story.ST.pages.length');bad=[]
                    for i in range(n):
                        await pg.evaluate(f'__story.showPage({i})');await pg.wait_for_timeout(60);await pg.evaluate("__story.ST.typing&&!__story.ST.typing.done&&__story.ST.typing.finish()");await pg.evaluate("document.querySelectorAll('#stText .fd[aria-expanded=false]').forEach(b=>b.click())");await pg.wait_for_timeout(50)
                        x=await pg.evaluate(CHK)
                        if x:bad.append((i+1,await pg.evaluate(f'__story.ST.pages[{i}].chap'),x))
                        if SHOT and w==int(sys.argv[4]):await pg.evaluate("document.getElementById('stText').scrollTop=0");await pg.wait_for_timeout(250);await pg.screenshot(path=f'/tmp/i18n/sh/{lg}_{nm}_{i+1:02d}.png')
                    tot+=len(bad)+len(er);print(lg,w,nm,n,'쪽','문제',len(bad),er[:2]);[print('   ',x) for x in bad[:6]];await pg.close()
                await ctx.close()
        print('합계',tot);await b.close()
asyncio.run(main())
