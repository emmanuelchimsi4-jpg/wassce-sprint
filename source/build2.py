import json,re,collections
SRC=open('app.html').read()
gen=SRC[SRC.index('<script>\n{')+9:SRC.index('/* ---------- app ---------- */')]
B={};cur=None
for n in range(1,32):
    for l in open(f'bank{n}.txt'):
        l=l.rstrip('\n')
        if not l.strip():continue
        if l[0]=='#':cur=l[1:];B.setdefault(cur,[]);continue
        # Arabic between { } is kept together and shown from right to left
        if cur=='arabic':l=l.replace('{','\u2067').replace('}','\u2069').replace('⏎','\n')
        l=l.replace("Working at a rate that gives high output in the time available is called ______.","Output compared with the resources used to produce it is called ______.").replace("Productivity compares output with the resources used.","High productivity means more output from the same resources.")
        p=l.split('|');assert len(p)==7,l;B[cur].append(p)
OUT={};cur=None
for l in open('outline.txt'):
    l=l.rstrip('\n')
    if not l:continue
    if l[0]=='#':cur=l[1:];OUT[cur]={};continue
    k,v=l.split('|');assert k not in OUT[cur];OUT[cur][k]=v
NOTES={};cur=None
for l in open('notes.txt'):
    l=l.rstrip('\n')
    if not l:continue
    if l[0]=='#':cur=l[1:];NOTES.setdefault(cur,{});continue
    if cur=='arabic':l=l.replace('{','\u2067').replace('}','\u2069').replace('⏎','\n')
    v=l.replace('|a||b|','∣a∣∣b∣').split('|');assert len(v)==4,l;assert v[0] not in NOTES[cur],l;assert v[0] in OUT[cur],(cur,v[0]);NOTES[cur][v[0]]=v[1:]
TH={};cur=None
for f in ('theory1.txt','theory2.txt','theory3.txt','theory4.txt','theory5.txt','theory6.txt','theory7.txt','theory8.txt','theory9.txt','theory10.txt','theory11.txt','theory12.txt','theory13.txt','theory14.txt','theory15.txt','theory16.txt'):
    for l in open(f):
        l=l.rstrip('\n')
        if not l:continue
        if l[0]=='#':cur=l[1:];TH.setdefault(cur,[]);continue
        if cur=='arabic':l=l.replace('{','\u2067').replace('}','\u2069').replace('⏎','\n')
        if l[0]=='=':t,q=l[1:].split('|');assert t in OUT[cur],(cur,t);TH[cur].append([t,q,[]]);continue
        v=l.split('|');pts=[]
        for x in v[2:]:
            m=re.fullmatch(r'(.*) @(\d)',x);assert m,l;pts.append([m[1],int(m[2])])
        assert len(v[0])==1 and pts,l;TH[cur][-1][2].append([v[1],pts])
old=open('build.py').read()
subj=old[old.index('"""const SUBJ={')+3:old.index("const mine=()")] if "const mine=()" in old else re.search(r'"""(const SUBJ=\{.*?)"""',old,re.S)[1]
pap=open('papers.js').read().replace('<h2 style="margin-top:14px">Past papers by year</h2>','<h2 class="gap" id="papers">Past papers by year</h2>')
data='const EBANK={\n'+',\n'.join(k+':[\n'+',\n'.join(json.dumps(q,ensure_ascii=False) for q in v)+']' for k,v in B.items())+'};\nconst OUTLINE='+json.dumps(OUT,ensure_ascii=False,indent=0)+';\nconst THEORY='+json.dumps(TH,ensure_ascii=False)+';\nconst NOTES='+json.dumps(NOTES,ensure_ascii=False,indent=0)+';\n'
h='''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>WASSCE Sprint</title>
<meta name="claude:search" content="Revision app for the WASSCE in Ghana. Students practise the four core subjects and the electives of every SHS course, sit timed mock exams, open WAEC past papers by year and ask a study assistant to explain any question. Crimson and white, styled like an objective answer sheet. A quiz app, exam prep app or past-questions trainer.">
<meta name="description" content="Practice, mock exams and worked answers for every SHS course in Ghana. Works without data.">
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<meta name="author" content="Chimsi Badimsuglo Emmanuel">
<meta name="theme-color" content="#8a0e3c">
<style>
'''+open('style.css').read()+'''</style>
</head>
<body>
<main id="app"></main>
<dialog id="helper" aria-label="Study assistant"></dialog>
<script>
'''+gen+subj.rstrip()+'\n'+data+pap+open('gens.js').read()+open('figs.js').read()+open('curr.js').read()+'const mathsAnswer=(()=>{\n'+open('solver.js').read()+open('solver2.js').read()+open('solver3.js').read()+open('solver4.js').read()+open('solver5.js').read()+'return t=>mathsFive(t)||mathsPlus(t)||mathsFour(t)||mathsMore(t)||mathsAnswer(t)})();\n'+open('app.js').read().replace('/* ---------- taps ---------- */',open('typing.js').read()+'/* ---------- taps ---------- */')+'''</script>
</body>
</html>
'''
import glob
assert sum(len(x) for x in TH.values())==sum(1 for f in glob.glob('theory*.txt') for l in open(f) if l[0]=='='),'theory lost'
GV=[q[1] for v in B.values() for q in v if len(q[2])>1.4*max(map(len,q[3:6])) and len(q[2])>12]
assert not GV,('right answer stands out',GV[:5])
assert sum(len(x) for x in NOTES.values())==sum(1 for l in open('notes.txt') if l.strip() and l[0]!='#'),'notes lost'
open('out/index.html','w').write(h)
qs=[(k,q[1]+q[2]) for k,v in B.items() for q in v];print('theory',len(TH),sum(map(len,TH.values())),{k:[sum(p[1] for a in q[2] for p in a[1]) for q in v] for k,v in TH.items()});print('dups',[x for x,c in collections.Counter(qs).items() if c>1])
print(sum(map(len,B.values())),len(h))
