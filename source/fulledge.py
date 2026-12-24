from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':360,'height':740});g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));U='file:///home/claude/w/out/index.html'
    st=lambda js:g.evaluate("(f)=>{const k='wassce-sprint-2',s=JSON.parse(localStorage.getItem(k));const r=eval(f)(s);localStorage.setItem(k,JSON.stringify(s));return r}",js)
    g.goto(U);st("s=>{delete s.full;delete s.fl}") if g.evaluate("!!localStorage.getItem('wassce-sprint-2')") else None
    g.click('[data-subj=social]');g.screenshot(path='f0.png',full_page=True);g.click('[data-full]');g.screenshot(path='f1.png',full_page=True);g.click('[data-act=fintro]');g.click('main .opt >> nth=0')
    g.click('[data-act=leave]');g.wait_for_timeout(200);assert 'full mock exam in Social' in g.inner_text('main');g.reload();g.click('[data-go=quiz]')
    # part 1 time runs out while the app is closed
    st("s=>{s.sess.end=Date.now()-5000}");g.reload();assert 'Part 1 is done' in g.inner_text('main');g.screenshot(path='f2.png')
    g.go_back();g.wait_for_timeout(200);g.click('text=Continue Social');g.click('[data-act=fpaper]');g.screenshot(path='f3.png',full_page=True)
    g.reload();g.click('text=Continue Social');assert g.locator('#clock').count()
    # part 2 time runs out while writing
    st("s=>{s.full.end=Date.now()+1500}");g.reload();g.click('text=Continue Social');g.wait_for_timeout(2500);assert 'Time is up' in g.inner_text('main');assert g.locator('#clock').count()==0
    for i in range(3):g.locator('[data-ft]').nth(i).check()
    g.screenshot(path='f4.png',full_page=True);a=g.inner_text('#fgot');g.click('[data-act=fnext]');g.reload();g.click('text=Continue Social');assert 'Mark question 2' in g.inner_text('main');g.click('[data-act=fprev]');assert g.inner_text('#fgot')==a
    # another subject's exam warns first
    g.click('[data-go=home]');g.click('[data-subj=maths]');g.click('[data-full]');assert 'have not finished your Social' in g.inner_text('main');g.click('text=Continue the old one');assert 'Mark question 1' in g.inner_text('main')
    while g.locator('[data-act=fnext]').count():
        for i in range(g.locator('[data-ft]').count()):g.locator('[data-ft]').nth(i).check()
        g.click('[data-act=fnext]')
    g.screenshot(path='f5.png',full_page=True);assert '%' in g.inner_text('.big');P=g.inner_text('.big')
    g.click('.hero [data-go=subject]');assert 'Your last score was '+P in g.inner_text('.modes');first=st("s=>s.fl.social.join()");g.click('[data-full]');g.click('[data-act=fintro]');g.click('[data-act=ask]');g.click('[data-act=submit]');two=st("s=>s.fl.social.join()");assert not set(first.split(','))&set(two.split(','));
    g.go_back();g.wait_for_timeout(200);g.click('[data-act=fdrop]');assert 'did not finish' not in g.inner_text('main');g.click('.nav [data-go=progress]');assert 'Full mock: Social' in g.inner_text('main');g.screenshot(path='f6.png')
    g.click('[data-act=ask]');g.click('[data-act=wipe]');g.wait_for_timeout(200);g.click('[data-subj=maths]');g.click('[data-theory]');g.click('.tq >> nth=0');assert g.locator('[data-show]').count();print('edge ok',er)
