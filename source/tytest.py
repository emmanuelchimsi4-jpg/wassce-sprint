from playwright.sync_api import sync_playwright
import http.server,threading,functools,shutil,re
src=open('out/index.html').read();k='/* ---------- taps ---------- */'
import os;os.makedirs('/tmp/ty',exist_ok=True);open('/tmp/ty/index.html','w').write(src.replace(k,"window.T={typeMark,TYPES,lookup:null,go,S,sub:s=>{S.subj=s;go('subject')}};"+k));shutil.copy('out/font.woff2','/tmp/ty')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',8135),functools.partial(Q,directory='/tmp/ty'));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':360,'height':740},has_touch=True);er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('http://127.0.0.1:8135/index.html');g.wait_for_timeout(500)
    m=lambda a,b,c:g.evaluate('([a,b,c])=>{const r=T.typeMark(a,b,c);return[r.err,r.words,r.miss.join(""),r.out.map(x=>x[0]).join("")]}',[a,b,c])
    A='The cat sat on the mat.\n\nIt was warm today.'
    for t,c in [(A,0),('The cat sat on the',0),('The cat sat no the mat.',0),('The cat on the mat.',0),('The cat cat sat on the mat.',0),('The cat sat on the m',1),('The cat sat on the m',0),('the cat',0),('The cat sat on the mat. It was',0),('The cat sat on the mat.\nIt was',0),('xx yy zz',0),('',0),('The catsat on',0)]:print(repr(t),c,m(A,t,c))
    g.evaluate("T.sub('typing')");g.click('[data-ty=open]');g.wait_for_timeout(200);g.screenshot(path='f0.png')
    g.click('[data-tym="1"]');g.clock.install();box=g.locator('#tyin');box.click()
    txt=g.evaluate('T.TYPES[0][1]')[:200].replace('villages','vilages').replace('small heaps','small haeps')
    box.press_sequentially(re.sub(r'\n+','\n',txt));g.screenshot(path='f1.png')
    print('live',g.inner_text('#tyc'),g.inner_text('.now'),g.evaluate("getComputedStyle(document.querySelector('.nav')).display"))
    box.evaluate("e=>{const d=new DataTransfer();d.setData('text','hello');e.dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}))}")
    g.clock.run_for(61000);g.wait_for_timeout(200);g.screenshot(path='f2.png');print(g.inner_text('.tyr').replace('\n',' '),'|',g.inner_text('.wrap.has-nav p >> nth=3'))
    g.click('[data-ty=again]');g.wait_for_timeout(100);print('setup',g.inner_text('#tyc'),g.locator('.kv p').count())
    box.press_sequentially('The market opens before the');g.click('.nav [data-go=home]') if g.is_visible('.nav') else g.click('[data-ty=stop]')
    print(g.inner_text('.tyr').replace('\n',' '));g.evaluate("T.sub('typing')");print(g.inner_text('[data-ty=open]'));print(er)
    v=b.new_page(viewport={'width':360,'height':400});v.goto('http://127.0.0.1:8135/index.html');v.evaluate("T.sub('ict')");v.click('[data-ty=open]');v.locator('#tyin').press_sequentially('The market');v.screenshot(path='f3.png')
from PIL import Image
i=Image.new('RGB',(1470,740),'white')
for n in range(4):i.paste(Image.open(f'f{n}.png'),(n*370,0))
i.save('v.png')
