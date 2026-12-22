from playwright.sync_api import sync_playwright
src=open('out/index.html').read();i=src.rindex('}\n</script>')
probe=src[:i]+"globalThis.T={FGEN,FIG,build};"+src[i:]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1500,'height':900});er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.route('**/probe',lambda r:r.fulfill(body=probe,content_type='text/html'));g.route('**/*',lambda r:r.fallback() if r.request.url.endswith('probe') else r.abort());g.goto('http://x.test/probe')
    print(g.evaluate('''()=>{const bad={};let n=0;for(const s in T.FGEN)for(const t in T.FGEN[s])T.FGEN[s][t].forEach((f,i)=>{for(let k=0;k<1500;k++){n++;const r=f(),q=T.build(s,t,r);const v=T.FIG(r.fig);if(q.o.length!==4||new Set(q.o).size!==4||q.c<0||/NaN|undefined|Infinity|null/.test(JSON.stringify([r.q,r.a,r.w,r.e,r.tip,r.fig.alt])+v))bad[s+t+i]=JSON.stringify([q.o,r.a,r.fig.alt,(v.match(/.{20}(NaN|undefined|null).{20}/)||[])[0]])}});return{n,bad}}'''),er)
    g.evaluate('''()=>{let h='';for(const s of ['maths','physics','geography','economics','techdraw','science'])for(const t in T.FGEN[s])T.FGEN[s][t].forEach(f=>{for(let k=0;k<2;k++){const r=f();h+=`<div style="width:285px;font-size:12px;line-height:1.25"><b>${r.q}</b>${T.FIG(r.fig)}${r.a}</div>`}});document.body.innerHTML='<div style="display:flex;flex-wrap:wrap;gap:12px;padding:10px">'+h+'</div>'}''')
    g.screenshot(path='figs.png',full_page=True);print(g.evaluate('document.body.scrollHeight'));b.close()
