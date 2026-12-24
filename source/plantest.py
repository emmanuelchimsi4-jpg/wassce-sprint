# lives through whole study plans with a moving clock, then checks every rule
import re,sys
from playwright.sync_api import sync_playwright
JS=re.search(r"JS='''(.*?)'''",open('audit.py').read(),re.S)[1]
src=open('out/index.html').read();k='/* ---------- taps ---------- */';open('/tmp/ty/c.html','w').write(src.replace(k,"window.T={SUBJ,PROG,CORE,plTopics,gapD,plusD,day,go,planDone,rank,get S(){return S},save,THEORY,thId,rec,pickDay};"+k))
with sync_playwright() as p:
    b=p.chromium.launch()
    for W,start,left,prog,ns,per in [(320,'2026-12-24',60,'science',4,3),(360,'2026-02-20',30,'business',3,6),(412,'2027-01-05',9,'arts',3,2),(320,'2026-12-30',2,'visual',3,1),(360,'2026-10-20',150,'technical',4,2)]:
        c=b.new_context(viewport={'width':W,'height':700});g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));bad={}
        def ck(w):
            t=g.inner_text('#app');r=g.evaluate(JS)+re.findall(r'.{0,20}(?:undefined|NaN|null|\[object|Invalid).{0,20}',t)
            for x in r:bad.setdefault(x,[]).append(w)
        g.clock.install(time=start+'T08:00:00');g.goto('file:///tmp/ty/c.html');ck('home');g.click('[data-pl=new]');ck('form')
        assert g.locator('[data-pl=save][disabled]').count()
        progs=g.evaluate('Object.keys(T.PROG)');pr=prog if prog in progs else progs[0];g.select_option('#plprog',pr);el=g.evaluate(f"T.PROG['{pr}'][1]")[:ns]
        for s in el:g.check(f'[data-ps={s}]')
        end=g.evaluate(f"T.plusD(T.day(),{left})");g.fill('#pldate',end);g.dispatch_event('#pldate','change');g.select_option('#plper',str(per));ck('form2');say=g.inner_text('.work');g.screenshot(path=f'pf{W}.png',full_page=True)
        g.click('[data-pl=save]');allt=g.evaluate("T.S.plan.subj.flatMap(s=>T.plTopics(s).map(t=>s+'|'+t))");seen=[];mocks=[];wk=g.evaluate("""()=>{const s=T.S.plan.subj[0],t=T.plTopics(s).at(-1);T.S.hist[s+'|'+t]=[10,2];T.S.plan.td=null;T.save();T.go('plan');return s+'|'+t}""")
        for i in range(left):
            assert f'{left-i} day' in g.inner_text('h1'),(i,g.inner_text('h1'));ts=g.evaluate("T.S.plan.td.tasks.map(x=>[x.k,x.s||'',x.t||''])")
            tp=[a+'|'+t for q,a,t in ts if q=='t'];assert len(tp)<=per and len(set(tp))==len(tp)
            if i==0 and tp:assert wk in tp,(wk,tp) # the weak topic is first
            rep=[x for x in tp if x in seen and x!=wk and not set(allt)<=set(seen)|set(tp)];assert not rep,rep
            seen+=tp;mocks+=[a for q,a,t in ts if q=='mock']
            if len({x.split('|')[0] for x in tp})<min(len(tp),4) and i<3:print('few subjects',tp)
            if i<9 or i>left-5:ck(f'day {i}')
            if i==1:g.screenshot(path=f'pl{W}.png',full_page=True)
            for j in range(len(ts)):g.evaluate("j=>document.querySelectorAll('[data-pt]')[j].click()",j)
            assert 'All done' in g.inner_text('main');
            if i==2:ck('done')
            g.clock.set_fixed_time(g.evaluate(f"T.plusD('{start}',{i+1})")+'T09:00:00');g.evaluate("T.go('home')");
            if i<3:ck('home plan')
            g.dispatch_event('[data-go=plan]','click')
        ck('exam day');assert 'Good luck' in g.inner_text('h1');cov=set(seen)&set(allt)
        print(W,left,'days',len(allt),'topics; covered',len(cov),'| mocks',len(mocks),len(set(mocks)),'|',say.replace('\n',' ')[:170],'|',er[:2]);[print('  !!',x,'|',v[:3]) for x,v in bad.items()]
        g.dispatch_event('[data-pl=edit]','click');ck('edit');c.close()
