from playwright.sync_api import sync_playwright
src=open('out/index.html').read();k='/* ---------- taps ---------- */'
open('/tmp/ty/cu.html','w').write(src.replace(k,"window.T={SUBJ,CUR,OUTLINE,BANK,THEORY,topics,go,makeSet,MOCK,get S(){return S},save};"+k))
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (320,360,412,1000):
        g=b.new_context(viewport={'width':w,'height':800}).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///tmp/ty/cu.html')
        if w==320:
            print(g.evaluate("""()=>{const bad=[];for(const s in T.CUR)for(const r of T.CUR[s])for(const u of r[4]){const p=u[0]==='@'?u.slice(1).split('/'):[s,u];const z=p[0],q=p[1];if(!T.OUTLINE[z][q])bad.push(z+q);else if(!T.topics(z).includes(q))bad.push('empty '+q)}
            const n=Object.fromEntries(Object.keys(T.CUR).map(s=>[s,{parts:T.CUR[s].length,topics:Object.keys(T.OUTLINE[s]).length,notlisted:Object.keys(T.OUTLINE[s]).filter(t=>!T.CUR[s].some(r=>r[4].includes(t))),few:Object.keys(T.OUTLINE[s]).filter(t=>T.BANK[s].filter(x=>x[0]===t).length<5)}]));
            return JSON.stringify({bad,n,q:Object.values(T.BANK).reduce((a,x)=>a+x.length,0),all:Object.values(T.OUTLINE).reduce((a,o)=>a+Object.keys(o).length,0),th:Object.values(T.THEORY).reduce((a,x)=>a+x.length,0),tb:Object.fromEntries(Object.keys(T.CUR).map(s=>[s,T.THEORY[s].length]))},null,1)}"""))
        for s in ('maths','english','science','social','emaths','physics','chemistry','biology','accounting','costing','economics','government','geography','busmgt','history','literature','crs','irs'):
            g.click('.nav [data-go=home]');(g.evaluate("p=>{T.S.prog=p;T.go('home')}",'business' if s in('accounting','costing','economics','busmgt') else 'arts' if s in ('government','geography','history','literature','crs','irs') else 'science'),g.click(f'[data-subj={s}]'));g.click('[data-go=cur]')
            over=g.evaluate("document.documentElement.scrollWidth>innerWidth");cut=g.evaluate("[...document.querySelectorAll('.cur button,.cur p,.cur h2')].filter(e=>e.scrollWidth>e.clientWidth+1).length")
            if over or cut:print(w,s,'over',over,cut)
            n=g.locator('.ctop button').count()
            if w==412:
                for i in range(n):
                    g.locator('.ctop button').nth(i).click()
                    if not g.locator('[data-pick]').count():print('no quiz',s,i)
                    g.evaluate("s=>{T.S.sess=null;T.S.subj=s;T.go('cur')}",s)
                if s=='irs':g.evaluate('scrollTo(0,0)');g.screenshot(path='/tmp/cu.png');g.evaluate('scrollTo(0,document.body.scrollHeight)');g.screenshot(path='/tmp/cu2.png')
                if s=='science':g.click('.has-nav ~ .nav [data-go=home], .nav [data-go=home]');g.click('[data-subj=science]');g.locator('[data-go=cur]').scroll_into_view_if_needed();g.screenshot(path='/tmp/cu3.png')
        print(w,er)
