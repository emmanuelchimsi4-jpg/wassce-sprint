import json,re,collections
SRC=open('app.html').read()
gen=SRC[SRC.index('<script>\n{')+9:SRC.index('/* ---------- app ---------- */')]
B={};cur=None
for n in range(1,13):
    for l in open(f'bank{n}.txt'):
        l=l.rstrip('\n')
        if not l.strip():continue
        if l[0]=='#':cur=l[1:];B.setdefault(cur,[]);continue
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
    if l[0]=='#':cur=l[1:];NOTES[cur]={};continue
    v=l.replace('|a||b|','∣a∣∣b∣').split('|');assert len(v)==4,l;assert v[0] in OUT[cur],(cur,v[0]);NOTES[cur][v[0]]=v[1:]
old=open('build.py').read()
subj=old[old.index('"""const SUBJ={')+3:old.index("const mine=()")] if "const mine=()" in old else re.search(r'"""(const SUBJ=\{.*?)"""',old,re.S)[1]
pap=open('papers.js').read().replace('<h2 style="margin-top:14px">Past papers by year</h2>','<h2 class="gap" id="papers">Past papers by year</h2>')
data='const EBANK={\n'+',\n'.join(k+':[\n'+',\n'.join(json.dumps(q,ensure_ascii=False) for q in v)+']' for k,v in B.items())+'};\nconst OUTLINE='+json.dumps(OUT,ensure_ascii=False,indent=0)+';\nconst NOTES='+json.dumps(NOTES,ensure_ascii=False,indent=0)+';\n'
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
<meta name="theme-color" content="#8a0e3c">
<style>
'''+open('style.css').read()+'''</style>
</head>
<body>
<main id="app"></main>
<dialog id="helper" aria-label="Study assistant"></dialog>
<script>
'''+gen+subj.rstrip()+'\n'+data+pap+open('gens.js').read()+open('figs.js').read()+open('app.js').read()+'''</script>
</body>
</html>
'''
open('out/index.html','w').write(h)
qs=[(k,q[1]+q[2]) for k,v in B.items() for q in v];print('dups',[x for x,c in collections.Counter(qs).items() if c>1])
print(sum(map(len,B.values())),len(h))
