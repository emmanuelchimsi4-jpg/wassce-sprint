import re,subprocess
from playwright.sync_api import sync_playwright
JS=re.search(r"JS='''(.*?)'''",open('audit.py').read(),re.S)[1]
src=open('out/index.html').read();k='/* ---------- taps ---------- */';open('/tmp/ty/c.html','w').write(src.replace(k,"window.T={SUBJ,topics,plusD,day,go,get S(){return S},save,THEORY,thId,CORE};"+k))
with sync_playwright() as p:
    b=p.chromium.launch();bad={};er=[]
    for W in (320,412,1000):
        g=b.new_context(viewport={'width':W,'height':700},color_scheme='dark' if W==412 else 'light').new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///tmp/ty/c.html')
        def ck(w):
            for x in g.evaluate(JS)+re.findall(r'.{0,20}(?:undefined|NaN|null|\[object|Invalid).{0,20}',g.inner_text('#app')):bad.setdefault(x,[]).append(f'{W} {w}')
        g.click('.nav [data-go=progress]');ck('progress');g.click('[data-go=report]');ck('empty');assert 'nothing to report' in g.inner_text('main')
        # known work, so the numbers can be checked
        want=g.evaluate("""W=>{const S=T.S,L=W===1000?Object.keys(T.SUBJ):['maths','english','science','social','physics','chemistry','biology','emaths'];let n=0,ok=0;
          L.forEach((s,i)=>T.topics(s).forEach((t,j)=>{const a=(i+j)%9,b=Math.round(a*((j%4)/3));if(a){S.hist[s+'|'+t]=[a,b];n+=a;ok+=b}}));let left=n,lo=ok;for(let d=0;d<28&&left;d++){if(d%3===2)continue;const q=d>24?left:Math.min(left,5+d%4*7),o=Math.min(lo,q);S.days[T.plusD(T.day(),-d)]=[q,o];left-=q;lo-=o}if(left){const d=T.plusD(T.day(),-40);S.days[d]=[left,lo]}
          S.mocks=[{s:'maths',ok:64,n:100,d:T.day(),full:1},{s:'social',ok:15,n:20,d:T.plusD(T.day(),-3)}];S.th[T.thId('science',T.THEORY.science[0])]={'0.0':1,'0.1':1};
          S.plan={date:T.plusD(T.day(),50),start:T.day(),subj:['maths','social'],per:2,cov:{},log:{},td:null,mk:{}};T.save();T.go('report');return[n,ok,Object.keys(S.days).length]}""",W);ck('report')
        g.fill('[data-who=n]','Akosua Ɔfɔriwaa <b>&');g.fill('[data-who=f]','Form 3 Science 1');g.fill('[data-who=sc]','Ben Hammer Senior High School');ck('named')
        t=g.inner_text('.repbig');assert f'{want[0]:,}' in t and f'{round(want[1]/want[0]*100)}%' in t and re.search(rf'\b{want[2]}\s*days? studied',t.replace('\n',' ')),(want,t)
        assert g.inner_text('#repn')=='Akosua Ɔfɔriwaa <b>&';assert '64%' in g.inner_text('table') and '75%' in g.inner_text('table')
        h=g.get_attribute('#repwa','href');assert 'Akosua' in h and len(h)<4000,len(h);g.screenshot(path=f'rp{W}.png',full_page=True)
        g.pdf(path=f'/tmp/r{W}.pdf',prefer_css_page_size=True,print_background=False);g.reload();g.click('.nav [data-go=progress]');g.click('[data-go=report]');assert g.input_value('[data-who=sc]').startswith('Ben')
        g.evaluate("window.print=()=>{dispatchEvent(new Event('beforeprint'));window.P=document.title}");g.click('[data-act=rprint]');assert 'Akosua' in g.evaluate('P'),g.evaluate('P');g.wait_for_timeout(1000);assert g.title()=='WASSCE Sprint'
    print('report ok',er,bad)
