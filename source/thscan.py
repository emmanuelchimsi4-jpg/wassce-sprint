# opens every theory question, shows every answer and looks for broken text or cut words
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':320,'height':640});er=[];g.on('pageerror',lambda e:er.append(str(e)))
    src=open('out/index.html').read();k='/* ---------- taps ---------- */';open('/tmp/ty/c.html','w').write(src.replace(k,"window.T={THEORY,go(s,i){S.subj=s;TQ=i;TO=THEORY[s][i][2].map(()=>1);VIEW='theory'},get S(){return S}};"+k))
    g.goto('file:///tmp/ty/c.html')
    print(g.evaluate("()=>Object.values(T.THEORY).map(v=>v.length).reduce((a,b)=>a+b)"),er[:2])
    subs=g.evaluate("()=>Object.fromEntries(Object.entries(T.THEORY).map(([k,v])=>[k,v.length]))");n=bad=0
    for s,c in subs.items():
        g.goto('file:///tmp/ty/c.html');h=g.evaluate("s=>{const b=document.createElement('button');b.dataset.subj=s;document.getElementById('app').append(b);b.click();return document.querySelector('[data-theory]')?1:0}",s)
        g.click('[data-theory=""]')
        for i in range(c):
            r=g.evaluate("""i=>{document.querySelector(`[data-theory="${i}"]`).click();let x;while(x=document.querySelector('[data-show]'))x.click();
              const t=document.getElementById('app').innerText,o=[];if(/undefined|NaN|null|\\[object|[{}⏎]/.test(t))o.push(t.match(/.{0,30}(undefined|NaN|null|\\[object|[{}⏎]).{0,20}/)[0]);if(document.documentElement.scrollWidth>innerWidth)o.push('wide');
              [...document.querySelectorAll('.tick')].length||o.push('no points');[...document.querySelectorAll('[data-theory=""]')][0].click();return o}""",i);n+=1
            if r:bad+=1;print(s,i,r)
    print('theory pages',n,'bad',bad,er[:3])
