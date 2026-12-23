import subprocess,time
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8124','-d','out'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
src=open('out/index.html').read();i=src.rindex('}\n</script>')
probe=src[:i]+"globalThis.T={GENS,BANK,SUBJ,PROG,MOCK,OUTLINE,PAPERS,MONO,build,makeSet,topics,lookup,HELP,oneFrom,FACTS};"+src[i:]
U='http://localhost:8124/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':375,'height':760},device_scale_factor=1);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' and 'ERR_' not in m.text and 'waeconline' not in m.text and '403' not in m.text else None)
    g.route('**waeconline**',lambda r:r.fulfill(body='<table width=800 height=900 bgcolor=#ccd><tr><td>WAEC header<td>Question 1 text</table>',content_type='text/html'));g.set_default_timeout(15000);g.route('**/probe',lambda r:r.fulfill(body=probe,content_type='text/html'));g.goto(U+'probe')
    print(g.evaluate('''()=>{const bad={};let helped=0;for(const s in T.SUBJ){if(!T.MONO[s])bad['mono'+s]=1;
      for(const t in T.GENS[s])for(let i=0;i<1500;i++){const r=T.GENS[s][t](),q=T.build(s,t,r);if(q.o.length!==4||new Set(q.o).size!==4||q.c<0||/NaN|undefined|Infinity/.test(JSON.stringify(r)))bad[s+t]=JSON.stringify(q)}
      const c=new Set;for(const x of T.BANK[s]){const k=x[1]+x[2];if(c.has(k))bad['dup '+k]=1;c.add(k);if(x.length!==7||new Set(x.slice(2,6)).size!==4)bad[x[1]]='opts';
        const q=T.build(s,x[0],{q:x[1],a:x[2],w:x.slice(3,6),e:[x[6]]});for(const h in T.HELP){const v=T.HELP[h](q);if(!v||/undefined|NaN|null/.test(v))bad['help '+h+x[1]]=v}helped++}
      for(const t of T.topics(s))if(!T.OUTLINE[s][t])bad['no outline '+t]=1;
      const n=T.makeSet(s,T.MOCK[s][0]).length;if(n!==T.MOCK[s][0])bad[s+' mock']=n}
      const rep={};for(const s in T.SUBJ){let r=0;for(let k=0;k<10;k++){const a=new Set(T.makeSet(s,T.MOCK[s][0]).map(x=>x.q+x.o[x.c]));r+=T.makeSet(s,T.MOCK[s][0]).filter(x=>a.has(x.q+x.o[x.c])).length}rep[s]=r/10+'/'+T.MOCK[s][0]}
      const self=T.FACTS.filter(f=>{const r=T.lookup(f.x[1],f.s)[0];return r&&r.f.x[2]===f.x[2]}).length;
      const asks=['what is osmosis','who founded the CPP','break even point','explain photosynthesis','What does pH mean','capital of France','how to cook jollof','newton third law','opportunity cost','yaa asantewaa','sabr','hello','matrix determinant','simile'].map(a=>a+' => '+(T.lookup(a,'maths').map(r=>r.f.x[2]+' '+r.v.toFixed(2)).join(' | ')||'none'));
      return{bad,helped,rep:JSON.stringify(rep),self:self+'/'+T.FACTS.length,asks,empty:Object.keys(T.SUBJ).flatMap(s=>Object.keys(T.OUTLINE[s]).filter(t=>!T.topics(s).includes(t)))}}'''))
    g.goto(U);g.evaluate('localStorage.clear()');g.reload();g.wait_for_timeout(400);g.screenshot(path='a1.png',full_page=True)
    w=lambda t:(lambda v:None if v<=375 else (_ for _ in ()).throw(AssertionError((t,v))))(g.evaluate('document.documentElement.scrollWidth'))
    plays=0
    def play(s):
        global plays
        g.click(f'[data-subj={s}]');w(s)
        if s=='physics':g.screenshot(path='a2.png',full_page=True)
        g.click('.modes [data-start=practice]')
        if s=='biology':
            g.click('[data-help=quiz]');g.click('[data-do=hint]');g.wait_for_timeout(200);g.screenshot(path='a4.png');g.click('[data-do=answer]');g.click('[data-do=others]');g.click('[data-do=teach]');g.click('[data-do=similar]');g.click('[data-try="0"] >> nth=-1');g.click('[data-do=online]');g.wait_for_timeout(200);g.screenshot(path='a5.png');g.click('[data-help=close]')
        while g.locator('.q').count():
            if g.locator('.opt:not([disabled])').count():g.click('main .opt >> nth=0')
            if s=='accounting':g.screenshot(path='a3.png')
            g.click('[data-act=next]')
        assert g.locator('.big').count(),s;w('result')
        if g.locator('details').count():g.click('summary >> nth=0');g.click('details [data-help] >> nth=0');g.click('[data-help=close]')
        g.click('main [data-go=subject]');g.click('.hero [data-go=home]');plays+=1
    for s in ['maths','english','science','social']:play(s)
    for pr in ['science','business','arts','home','visual','agric','technical']:
        g.click(f'[data-prog={pr}]');w(pr)
        for s in g.eval_on_selector_all('.course [data-subj]','e=>e.map(x=>x.dataset.subj)'):play(s)
    g.wait_for_timeout(300);g.click('.nav [data-help]');g.fill('#ask','what is osmosis');g.press('#ask','Enter');g.wait_for_timeout(200);assert 'osmosis' in g.inner_text('.log').lower();g.screenshot(path='a6.png');g.go_back();g.wait_for_timeout(300);assert not g.locator('dialog[open]').count();assert g.locator('.core').count()
    for v in ['papers','progress','about']:
        g.click(f'[data-go={v}] >> nth=0');w(v);g.screenshot(path=f'b_{v}.png');g.click('.nav [data-go=home]');g.wait_for_timeout(250)
    g.click('[data-go=about]');g.click('[data-go=check]');w('check');g.click('[data-check=crs]');g.click('summary >> nth=0');g.wait_for_timeout(150);n=g.locator('details[open] [data-k]').count();assert n>5,n
    g.click('details[open] [data-v="1"] >> nth=0');g.click('details[open] [data-v="0"] >> nth=1');assert '2 of' in g.inner_text('#chkn') and '1 to fix' in g.inner_text('#chkn');h=g.get_attribute('#chksend a','href');assert 'App%20answer' in h and len(h)<9000,len(h);w('checklist');g.evaluate('scrollTo(0,0)');g.screenshot(path='a9.png')
    g.click('summary >> nth=1');g.wait_for_timeout(200);assert g.locator('details[open]').count()==1;g.click('.hero [data-check]');g.screenshot(path='a10.png');assert '2 of' in g.inner_text('[data-check=crs]')
    for s in ['maths','physics','techdraw']:g.click(f'[data-check={s}]');w(s);g.click('.hero [data-check]')
    g.click('.hero [data-go=home]');g.wait_for_timeout(250);print('teacher page ok')
    g.click('.nav [data-go=papers]');g.click('[data-papers=history]');assert g.locator('.years button').count()==11;g.click('.years button >> nth=-1');g.wait_for_timeout(300);w('paper');assert 'hist217' in g.get_attribute('iframe','src').lower();g.screenshot(path='a11.png');g.click('[data-pp=next]');assert g.get_attribute('iframe','src').endswith('q2.html');g.click('[data-pp=in]');g.click('[data-pp=turn]');g.wait_for_timeout(200);w('turned');g.screenshot(path='a13.png');g.click('[data-pp=turn]');g.click('[data-pp=turn]');g.click('[data-pp="0"]');assert g.get_attribute('iframe','src').endswith('mc.html');g.go_back();g.wait_for_timeout(300);assert g.locator('#papers').count() and not g.locator('.reader').count();g.click('.years button >> nth=0');g.wait_for_timeout(200);g.screenshot(path='a12.png');g.click('[data-pp=back]');g.click('.hero [data-go=home]');g.wait_for_timeout(250)
    g.click('[data-subj=english]');g.click('[data-start=mock]');g.wait_for_timeout(200);assert not g.locator('main [data-help]').count();g.go_back();g.wait_for_timeout(300);assert g.locator('text=You did not finish').count();g.click('[data-act=drop]')
    g.click('[data-subj=social]');g.screenshot(path='r0.png');g.click('[data-revise]');w('revise');assert g.locator('.kc').count()>3;g.click('.kc summary >> nth=0');g.click('.kc summary >> nth=2');g.wait_for_timeout(200);g.screenshot(path='r1.png');g.select_option('#rvt','Population');assert g.locator('.kc').count()>3;g.click('.row [data-revise]') if g.locator('.row [data-revise]').count() else None;g.go_back();g.wait_for_timeout(300);assert g.locator('.modes').count();g.click('[data-revise]');g.click('main [data-topic]');assert g.locator('.q').count();g.click('[data-act=leave]');g.wait_for_timeout(300);g.goto(U);g.click('[data-subj=social]');g.screenshot(path='r0.png');g.click('.hero [data-go=home]');g.wait_for_timeout(250);print('revise ok')
    g.click('[data-subj=maths]');g.click('[data-revise]')
    for v in g.eval_on_selector_all('#rvt option','e=>e.map(x=>x.value)'):
        g.select_option('#rvt',v);assert g.locator('.rule').count(),v;w('rev '+v)
    g.select_option('#rvt','Circle Theorems')
    for _ in range(12):
        if g.locator('#ex .fig').count():break
        g.click('[data-ex]')
    g.screenshot(path='r2.png',full_page=True);g.click('main [data-topic]')
    for _ in range(10):
        if g.locator('.fig').count():break
        g.click('main .opt >> nth=0');g.click('[data-act=next]')
    g.click('main .opt >> nth=0');g.screenshot(path='r3.png',full_page=True);g.click('[data-help=quiz]');g.click('[data-do=teach]');assert 'Rules to know' in g.inner_text('.log');g.click('[data-help=close]');g.reload();g.wait_for_timeout(200);g.goto(U);print('maths rules ok')
    g.click('[data-subj=maths]');g.click('[data-theory]');w('theory');g.screenshot(path='t1.png');g.click('.tq >> nth=1');w('tq');g.click('[data-show] >> nth=0');g.click('.tick >> nth=0');g.click('[data-show] >> nth=0');g.click('[data-show] >> nth=0');g.click('.tick >> nth=2');assert 'Your marks: 2 out of 9' in g.inner_text('#thn'),g.inner_text('#thn');w('tq2');g.evaluate('scrollTo(0,300)');g.screenshot(path='t2.png');g.go_back();g.wait_for_timeout(200);assert 'Your marks: 2' in g.inner_text('.tq >> nth=1');g.go_back();g.wait_for_timeout(200);assert g.locator('.modes').count();g.click('.hero [data-go=home]');g.wait_for_timeout(250)
    g.click('[data-prog=visual]');g.click('.course [data-subj=gka]');g.click('[data-theory]')
    for i in range(g.locator('.tq').count()):
        g.click(f'.tq >> nth={i}');w(i)
        while g.locator('[data-show]').count():g.click('[data-show] >> nth=0')
        w(i);g.click('.hero [data-theory]')
    g.goto(U);print('theory ok')
    g.emulate_media(color_scheme='dark');g.screenshot(path='a7.png');g.set_viewport_size({'width':1200,'height':800});g.emulate_media(color_scheme='light');g.wait_for_timeout(200);g.screenshot(path='a8.png')
    g.goto(U);g.evaluate('navigator.serviceWorker.ready');g.reload();time.sleep(1);c.set_offline(True);sv.kill();g.reload();print('plays',plays,'offline',g.locator('h1').inner_text(),g.evaluate("document.fonts.check('16px \"Schibsted Grotesk\"')"),'errors',er);b.close()
