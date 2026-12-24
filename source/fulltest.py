# sits a full mock exam in every subject on a small phone, with a checked score
import re,json
from playwright.sync_api import sync_playwright
JS=re.search(r"JS='''(.*?)'''",open('audit.py').read(),re.S)[1]
import sys;W=int(sys.argv[1]) if len(sys.argv)>1 else 320;only=sys.argv[2:]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':W,'height':640});er=[];g.on('pageerror',lambda e:er.append(str(e)));bad={}
    src=open('out/index.html').read();k='/* ---------- taps ---------- */';open('/tmp/ty/c.html','w').write(src.replace(k,"window.T={SUBJ,sub:s=>{S.sess=null;S.subj=s;go('subject')},get S(){return S},THEORY,save};"+k))
    g.goto('file:///tmp/ty/c.html');n=0
    def ck(w):
        global n
        t=g.inner_text('#app');r=g.evaluate(JS)+[x for x in re.findall(r'.{0,20}(?:undefined|NaN|null|\[object|\{|⏎).{0,20}',t)]
        for x in r:bad.setdefault(x,[]).append(w)
    subs=only or g.evaluate('Object.keys(T.SUBJ)')
    for s in subs:
        g.evaluate(f"T.sub('{s}')");ck(s+' subject');g.click('[data-full]');ck(s+' intro');g.click('[data-act=fintro]');ck(s+' part1')
        N=g.evaluate("T.S.sess.qs.length");want=g.evaluate("()=>{const x=T.S.sess;x.qs.forEach((q,i)=>x.ans[i]=i%3?q.c:(q.c+1)%q.o.length);return x.qs.filter((q,i)=>i%3).length}")
        assert N==({'maths':50,'english':80,'science':50}.get(s,40)),(s,N);assert g.evaluate("new Set(T.S.sess.qs.map(q=>q.q+q.o[q.c]+(q.fig?.alt||''))).size")==N,s
        g.click('[data-act=ask]');g.click('[data-act=submit]');ck(s+' break');assert '%' not in g.inner_text('#app') and str(want)+' of' not in g.inner_text('#app')
        g.click('[data-act=fpaper]');ck(s+' write');assert re.match(r'(\d:)?\d+:\d\d',g.inner_text('#clock'))
        txt=g.inner_text('#app');assert 'Tick' not in txt
        g.click('[data-act=ask]');ck(s+' stop?');g.click('[data-act=fpens]');got=mx=0
        while g.locator('[data-ft]').count():
            ck(s+' mark');c=g.locator('[data-ft]').count()
            for i in range(0,c,2):g.locator('[data-ft]').nth(i).check()
            a,m=map(int,re.findall(r'\d+',g.inner_text('#fgot')));got+=a;mx+=m;g.click('[data-act=fnext]')
        ck(s+' result');P=int(re.match(r'\d+',g.inner_text('.big'))[0]);assert P==int((want/N+got/mx)*50+.5),(s,P,want,N,got,mx)
        for i in range(min(8,g.locator('details summary').count())):g.click(f'details summary >> nth={i}')
        ck(s+' result open')
        if g.locator('button.topic').count():g.click('button.topic >> nth=0');ck(s+' revise');assert g.locator('#rvt').count() or g.locator('.opt').count(),s
        n+=1
    print('exams',n,'errors',er[:3]);[print(x,'|',len(v),v[:3]) for x,v in bad.items()]
