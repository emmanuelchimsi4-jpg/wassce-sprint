import http.server,threading,functools,sys
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
import os,shutil
os.makedirs('/tmp/aud',exist_ok=True);shutil.copy('out/font.woff2','/tmp/aud/');h=open('out/index.html').read();k='/* ---------- taps ---------- */';assert h.count(k)==1;open('/tmp/aud/index.html','w').write(h.replace(k,"window.T={SUBJ,BANK,go:v=>{S.sess=null;go(v)},sub:s=>{S.sess=null;S.subj=s;go('subject')}};"+k))
s=http.server.ThreadingHTTPServer(('127.0.0.1',8130),functools.partial(Q,directory='/tmp/aud'));threading.Thread(target=s.serve_forever,daemon=True).start()
JS='''()=>{const W=innerWidth,o=[];if(document.documentElement.scrollWidth>W)o.push('page wider '+document.documentElement.scrollWidth);
const sc=e=>{for(e=e.parentElement;e;e=e.parentElement){const c=getComputedStyle(e);if(/auto|scroll/.test(c.overflowX)&&e.scrollWidth>e.clientWidth)return true}return false};
const root=document.querySelector('dialog[open]')||document.body,w=document.createTreeWalker(root,4),r=document.createRange();let t;
while(t=w.nextNode()){if(!t.data.trim()||/STYLE|SCRIPT/.test(t.parentElement.tagName))continue;const cs=getComputedStyle(t.parentElement);if(cs.visibility=='hidden')continue;r.selectNodeContents(t);for(const q of r.getClientRects()){if(!q.width||q.height<3)continue;if((q.right>W+1||q.left<-1)&&!sc(t.parentElement)){o.push('off screen: '+t.data.trim().slice(0,50));break}
 let e=t.parentElement,b=0;for(;e&&e!==document.body;e=e.parentElement){const c=getComputedStyle(e);if(/hidden|clip/.test(c.overflowX)){const k=e.getBoundingClientRect();if(k.width>2&&(q.right>k.right+1||q.left<k.left-1)){o.push('cut: '+t.data.trim().slice(0,50));b=1;break}}if(/auto|scroll/.test(c.overflowX))break}if(b)break}}
for(const b of root.querySelectorAll('button,a')){const q=b.getBoundingClientRect();if(q.width&&q.height&&q.height<40&&!b.closest('p,li'))o.push('small button '+Math.round(q.height)+': '+b.textContent.trim().slice(0,30));if(b.scrollWidth>b.clientWidth+1&&b.clientWidth)o.push('button text wide: '+b.textContent.trim().slice(0,30))}
return[...new Set(o)].slice(0,6)}'''
with sync_playwright() as p:
    b=p.chromium.launch();bad={};n=0
    for W,H in [(320,600),(360,740),(412,880),(800,360)]:
        g=b.new_page(viewport={'width':W,'height':H},has_touch=True);er=[];g.on('pageerror',lambda e:er.append(str(e)));U='http://127.0.0.1:8130/index.html'
        def ck(name):
            global n;n+=1;r=g.evaluate(JS)
            for x in r:bad.setdefault(x,[]).append(f'{W} {name}')
        g.goto(U);g.wait_for_timeout(500);ck('home')
        for k in g.eval_on_selector_all('[data-prog]','e=>e.map(x=>x.dataset.prog)'):
            if g.get_attribute(f'[data-prog={k}]','aria-expanded')!='true':g.click(f'[data-prog={k}]')
            ck('course '+k)
        subs=g.evaluate('Object.keys(T.SUBJ)')
        for s in subs:
            g.evaluate(f"T.sub('{s}')");ck('subject '+s)
            g.click('[data-revise]');ck('revise '+s)
            for d in range(min(3,g.locator('.kc summary').count())):g.click(f'.kc summary >> nth={d}')
            ck('cards '+s);g.evaluate(f"T.sub('{s}')")
            g.click('[data-theory]');ck('theory '+s);c=g.locator('.tq').count()
            for i in range(c):
                g.click(f'.tq >> nth={i}')
                while g.locator('[data-show]').count():g.click('[data-show] >> nth=0')
                ck(f'theory {s} {i}');g.click('.hero [data-theory]')
            g.evaluate(f"T.sub('{s}')");g.click('[data-start=mock]');ck('mock '+s);g.evaluate(f"T.sub('{s}')")
            g.click('[data-start=quick]') if g.locator('[data-start=quick]').count() else g.locator('.modes button').first.click()
            for i in range(10):
                g.locator('main .opt').first.click();ck(f'question {s}')
                if g.locator('[data-act=next]').count():g.click('[data-act=next]')
                else:break
            ck('result '+s);g.evaluate("T.go('home')")
        g.evaluate("T.sub('typing')");ck('typing subject');g.click('[data-ty=open]');ck('typing test')
        for i in range(9):g.select_option('#typ',str(i));ck(f'passage {i}')
        g.locator('#tyin').press_sequentially('The makret opnes before');ck('typing now');g.click('[data-ty=stop]');ck('typing result')
        for v in ['papers','progress','about','check']:g.evaluate(f"T.go('{v}')");ck(v)
        g.evaluate("T.go('home')");g.click('.nav [data-help]');ck('assistant');g.fill('#ask','what is photosynthesis');g.press('#ask','Enter');g.wait_for_timeout(200);ck('assistant answer');
        for z in ['solve 2x + y = 5 and x + 3y = 10 using matrices','If A = [1 2 3; 4 5 6; 7 8 10] and B = [10 -20 30; 1/2 5 6; 7 8 9], find AB','find the equation of the tangent to the curve y = 3x^4 - 2x^3 + 12x - 7 at x = 2','A ship sails 8 km on a bearing of 060 then 6 km on a bearing of 150. How far is it from the start?','differentiate (3x+1)/(2x-5)','convert 987654 to base 2','balance KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2','A compound contains 40% C, 6.7% H and 53.3% O. Its molar mass is 180 g/mol. find the molecular formula','Sales GH₵900,000; Purchases GH₵520,000; Opening stock GH₵80,000; Closing stock GH₵100,000; expenses GH₵195,000. Calculate the gross profit and net profit','what mass of NaOH is needed to prepare 500 cm³ of 0.2 mol/dm³ solution','find the equation of the line passing through (-1/2, 7) and (3, -8)','Resistors of 12 Ω, 13 Ω, 14 Ω, 15 Ω and 16 Ω are connected in parallel. Find the total resistance']:
            g.fill('#ask',z);g.press('#ask','Enter');g.wait_for_timeout(120);ck('solver '+z[:20]);g.screenshot(path=f'shots/s{W}_{z[:6].strip()}.png')
        g.keyboard.press('Escape');g.wait_for_timeout(200)
        for s,i in [('biology',4),('foods',0),('history',10),('maths',0)]:
            g.evaluate(f"T.sub('{s}')")
            if g.locator('[data-paper]').count():g.click(f'[data-paper] >> nth={i}');g.wait_for_timeout(200);ck('paper '+s);g.screenshot(path=f'shots/p{W}_{s}.png');g.evaluate("T.go('home')")
        g.screenshot(path=f'shots/h{W}.png')
        if er:bad['ERR '+er[0]]=[W]
        g.close()
    print(n,'screens');
    for k,v in bad.items():print(k,'|',len(v),v[:3])
