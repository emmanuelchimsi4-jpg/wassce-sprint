import http.server,threading,functools
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',8131),functools.partial(Q,directory='/tmp/aud'));threading.Thread(target=s.serve_forever,daemon=True).start()
def page(u):
    old='217' in u or '222' in u
    T='The guidelines for labels used by some of the candidates were not touching the labels and were crossed. '*3
    if old:return f'<body style="margin:0 0 0 0;width:800px"><div style="height:150px;background:#99f">banner</div><div style="float:left;width:190px;height:900px;background:#cce">menu</div><div style="margin-left:194px;width:606px;background:#eef;font:16px serif"><h3>Question {u[-6]}</h3>{T*8}</div>'
    return f'''<meta name=viewport content="width=device-width"><style>*{{box-sizing:border-box}}body{{margin:0}}.g{{max-width:1200px;margin:auto}}.m{{overflow:hidden}}.s{{float:left;width:18%;height:120px;background:#cce}}.c{{float:left;width:79%;background:#dde;padding:10px;font:16px serif}}.h{{height:190px;background:#99f}}@media(max-width:768px){{.s,.c{{width:98%}}.h{{height:170px}}}}</style><div class=g><div class=h>banner</div><div class=m><div class=s>menu</div><div class=c><h3>Question {u[-6]}</h3>{T*8}</div></div></div>'''
with sync_playwright() as p:
    b=p.chromium.launch()
    for W,H in [(360,740),(320,600),(800,360),(820,1180),(1366,700)]:
        x=b.new_context(viewport={'width':W,'height':H},has_touch=W<900,color_scheme='dark');g=x.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
        x.route('**/waeconline.org.ng/**',lambda r:r.fulfill(content_type='text/html',body=page(r.request.url)))
        for s,yr,q in [('biology','2016',1),('biology','2018',4),('foods','2022',1),('history','2008',1),('maths','2023',1)]:
            g.goto('http://localhost:8131/index.html');g.wait_for_timeout(200);g.evaluate(f"T.sub('{s}')");g.click(f'.years button:has-text("{yr}")');g.wait_for_timeout(300)
            if q!=1 and g.locator(f'[data-pp="{q}"]').count():g.click(f'[data-pp="{q}"]')
            g.wait_for_timeout(400);g.screenshot(path=f'shots/r{W}_{s}{yr}.png')
            d=g.evaluate("()=>{const f=document.querySelector('iframe'),r=document.querySelector('.rbox');return [f.src.split('/').pop(),f.style.cssText.slice(0,110),document.querySelector('.reader').className,[...document.querySelectorAll('.rfoot>*')].map(e=>Math.round(e.getBoundingClientRect().right)).pop(),r.clientHeight,Math.round(r.scrollLeft),Math.round(r.scrollTop)]}")
            print(W,s,yr,d)
            if W==360 and g.locator('[data-pp=in]').count():
                a=g.evaluate("performance.getEntriesByType('resource').length");g.click('[data-pp=in]');g.wait_for_timeout(100);g.screenshot(path=f'shots/r{W}_{s}{yr}_in.png')
            if s=='biology' and yr=='2018':g.click('[data-pp=next]');print('  next ->',g.get_attribute('iframe','src')[-14:])
        print(er);x.close()
