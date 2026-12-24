from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':360,'height':740});g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.clock.install(time='2026-12-24T08:00:00');g.goto('file:///home/claude/w/out/index.html')
    S=lambda js:g.evaluate("f=>eval(f)(JSON.parse(localStorage.getItem('wassce-sprint-2')))",js)
    g.click('[data-pl=new]');g.fill('#pldate','2026-12-24');g.dispatch_event('#pldate','change');assert 'at least 2 days' in g.inner_text('main') and g.locator('[data-pl=save][disabled]').count()
    g.fill('#pldate','2027-03-01');g.dispatch_event('#pldate','change')
    for s in ['maths','english','science','social']:g.uncheck(f'[data-ps={s}]')
    assert 'at least one subject' in g.inner_text('main');g.check('[data-ps=social]');g.check('[data-ps=maths]');g.click('[data-pl=save]')
    # finishing a practice from the plan ticks it
    g.click('[data-pl=ten] >> nth=0')
    while g.locator('main .opt').count():g.click('main .opt >> nth=0');g.click('[data-act=next]')
    g.click('text=Back to my plan');assert '1 of' in g.inner_text('main');assert g.locator('.pltask.done').count()==1
    # reading goes to the right topic, then practise from there also ticks it
    t=S("s=>s.plan.td.tasks[1]");g.click('.pltask:not(.done) [data-pl=read] >> nth=0');assert g.input_value('#rvt')==t['t'];g.click('main [data-topic]')
    while g.locator('main .opt').count():g.click('main .opt >> nth=0');g.click('[data-act=next]')
    g.click('text=Back to my plan');assert g.locator('.pltask.done').count()==2
    # theory question: opens the right one and ticks when every answer is shown
    j=S("s=>s.plan.td.tasks.findIndex(x=>x.k==='th')");g.click(f'[data-j="{j}"] [data-pl=open]');assert g.locator('[data-show]').count()
    while g.locator('[data-show]').count():g.click('[data-show] >> nth=0')
    g.click('.nav [data-go=home]');g.wait_for_timeout(200);assert '3 of' in g.inner_text('.plcard'),g.inner_text('.plcard');g.click('.plcard')
    # untick
    n=g.locator('.pltask.done').count();g.uncheck('[data-pt="0"]');assert g.locator('.pltask.done').count()==n-1;g.check('[data-pt="0"]')
    for i in range(g.locator('[data-pt]').count()):g.check(f'[data-pt="{i}"]')
    m=g.locator('.pltask').count();g.click('[data-pl=more]');assert g.locator('.pltask').count()==m+1
    # same tasks after closing the app; new ones the next day; a missed week does not pile up
    a=S("s=>JSON.stringify(s.plan.td.tasks)");g.reload();g.click('.plcard');assert S("s=>JSON.stringify(s.plan.td.tasks)")==a
    g.clock.set_fixed_time('2027-01-05T08:00:00');g.reload();g.click('.plcard');assert g.locator('.pltask').count()<=5 and '55 days' in g.inner_text('h1'),g.inner_text('h1')
    # change plan keeps covered topics
    cv=S("s=>Object.keys(s.plan.cov).length");g.click('[data-pl=edit]');assert g.input_value('#pldate')=='2027-03-01';g.check('[data-ps=english]');g.click('[data-pl=save]');assert S("s=>Object.keys(s.plan.cov).length")==cv
    g.click('[data-pl=edit]');g.go_back();g.wait_for_timeout(200);g.click('.plcard');assert 'days to go' in g.inner_text('h1')
    # after the exam
    g.clock.set_fixed_time('2027-03-05T08:00:00');g.reload();assert 'has ended' in g.inner_text('.plcard');g.click('.plcard');g.click('[data-pl=edit]');g.fill('#pldate','2027-04-01');g.dispatch_event('#pldate','change');g.click('[data-pl=save]');assert '27 days' in g.inner_text('h1')
    g.click('[data-pl=ask]');g.click('[data-pl=drop]');g.wait_for_timeout(200);assert 'Make a study plan' in g.inner_text('.plcard')
    print('plan edge ok',er)
