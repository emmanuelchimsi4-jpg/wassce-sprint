import json,re
b=open('bank1.txt').read().replace("Working at a rate that gives high output in the time available is called ______.","Output compared with the resources used to produce it is called ______.").replace("Productivity compares output with the resources used.","High productivity means more output from the same resources.")+open('bank2.txt').read()+open('bank3.txt').read()+open('bank4.txt').read()+open('bank5.txt').read()
B={};cur=None
for l in b.splitlines():
    if not l.strip():continue
    if l[0]=='#':cur=l[1:];B.setdefault(cur,[]);continue
    p=l.split('|');assert len(p)==7,(l,len(p));B[cur].append(p)
OUT={};cur=None
for l in open('outline.txt'):
    l=l.rstrip('\n')
    if not l:continue
    if l[0]=='#':cur=l[1:];OUT[cur]={};continue
    k,v=l.split('|');assert k not in OUT[cur],k;OUT[cur][k]=v
js='const OUTLINE='+json.dumps(OUT,ensure_ascii=False,indent=0)+';\n'+open('papers.js').read()+'const EBANK={\n'+',\n'.join(k+':[\n'+',\n'.join(json.dumps(q,ensure_ascii=False) for q in v)+']' for k,v in B.items())+'};\n'
h=open('app.html').read()
def r(a,c,n=1):
    global h
    assert h.count(a)==n,(a[:70],h.count(a));h=h.replace(a,c)
r('/* ---------- app ---------- */',js+open('gens.js').read()+'/* ---------- app ---------- */')
r("const SUBJ={maths:'Core Maths',english:'English',science:'Science'};","""const SUBJ={maths:'Core Maths',english:'English',science:'Integrated Science',social:'Social Studies',emaths:'Elective Maths',physics:'Physics',chemistry:'Chemistry',biology:'Biology',accounting:'Financial Accounting',costing:'Cost Accounting',busmgt:'Business Management',economics:'Economics',government:'Government',geography:'Geography',history:'History',literature:'Literature in English',crs:'Christian Religious Studies',irs:'Islamic Religious Studies',agric:'General Agriculture',ict:'Elective ICT',living:'Management in Living',foods:'Foods and Nutrition',gka:'General Knowledge in Art',techdraw:'Technical Drawing',graphic:'Graphic Design',wood:'Woodwork',metal:'Metalwork',building:'Building Construction',clothing:'Clothing and Textiles',elec:'Applied Electricity',electron:'Electronics',auto:'Auto Mechanics',animal:'Animal Husbandry',crop:'Crop Husbandry and Horticulture',fisheries:'Fisheries',forestry:'Forestry',picture:'Picture Making',textiles:'Textiles',ceramics:'Ceramics',sculpture:'Sculpture',leather:'Leatherwork',basketry:'Basketry',jewellery:'Jewellery',music:'Music',watr:'West African Traditional Religion',clerical:'Clerical Office Duties',french:'French',twi:'Asante Twi',fante:'Fante',typing:'Typewriting',arabic:'Arabic'};
const CORE=['maths','english','science','social'];
// [name, electives with questions, electives still to be written]
const PROG={
 science:['General Science',['emaths','physics','chemistry','biology','geography','agric','ict','music','french'],''],
 business:['Business',['accounting','costing','busmgt','economics','clerical','typing','emaths','ict','music','french'],''],
 arts:['General Arts',['economics','geography','government','history','literature','crs','irs','watr','french','arabic','twi','fante','music','emaths','ict'],'Ga, Ewe and other Ghanaian languages'],
 home:['Home Economics',['living','foods','clothing','textiles','gka','economics','biology','chemistry','physics','emaths','ict','music','french'],''],
 visual:['Visual Arts',['gka','graphic','picture','textiles','ceramics','sculpture','leather','basketry','jewellery','economics','literature','biology','chemistry','physics','emaths','ict','music','french'],''],
 agric:['Agriculture',['agric','animal','crop','fisheries','forestry','biology','chemistry','physics','emaths','geography','ict'],''],
 technical:['Technical',['techdraw','building','wood','metal','elec','electron','auto','physics','chemistry','ict','french'],'']};
""")
r("const MOCK={maths:[40,60]","const MOCK={maths:[50,90]")
r("science:[40,45]}","science:[50,60]}")
r("let S={subj:'maths',","let S={prog:'',subj:'maths',")
r("const BANK={maths:[],english:ENGLISH,science:SCIENCE},GENS={maths:GEN,english:{},science:SCI_GEN};","""const BANK={maths:[],...EBANK,english:[...ENGLISH,...EBANK.english],science:[...SCIENCE,...EBANK.science]},GENS={maths:GEN,science:SCI_GEN,...EGEN};
for(const s in SUBJ){GENS[s]=GENS[s]||{};if(!MOCK[s]){const n=Math.min(20,BANK[s].length+10*Object.keys(GENS[s]).length);MOCK[s]=[n,n]}}
if(!SUBJ[S.subj])S.subj='maths';""")
# mistakes with the same wording (spelling questions) must not replace each other
r("S.miss=S.miss.filter(x=>x.q!==q.q);","const id=x=>x.q+x.o[x.c];S.miss=S.miss.filter(x=>id(x)!==id(q));")
new=open('home.js').read()
i=h.index("home(){\n");j=h.index("quiz(){\n");h=h[:i]+new+h[j:]
r("function topicRow(","const chip=id=>`<button data-subj=\"${id}\">${SUBJ[id]}</button>`;\nfunction topicRow(")
r(".tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:2px solid var(--red);border-radius:12px;overflow:hidden}\n.tabs button{border:0;border-radius:0;background:var(--paper);font-weight:700;padding:8px 4px;font-size:16px}",
".tabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}\n.tabs button{border:2px solid var(--line);background:var(--paper);font-weight:700;padding:8px 10px;font-size:16px;line-height:1.2;text-align:left}")
r(".tabs button[aria-pressed=true]{background:var(--red);color:var(--onred)}",".course{border:2px solid var(--line);border-radius:12px;overflow:hidden}.course>button{display:grid;grid-template-columns:minmax(0,1fr) 24px;align-items:center;width:100%;padding:14px 16px;border:0;border-radius:0;background:none;text-align:left;font-weight:700;font-size:19px}.course>button[aria-expanded=true]{background:var(--field)}.course svg{width:20px;height:20px;fill:none;stroke:var(--red);stroke-width:3}.course [aria-expanded=true] svg{transform:rotate(180deg)}.course>div{padding:14px 16px;display:grid;gap:10px}")
r("  else if(d.subj){S.subj=d.subj;save();render();app.querySelector(`[data-subj=${d.subj}]`)?.focus()}",
"""  else if(d.prog){const y=scrollY;S.prog=S.prog===d.prog?'':d.prog;save();render();scrollTo(0,y);app.querySelector(`[data-prog=${d.prog}]`)?.focus({preventScroll:true})}
  else if(d.subj){S.subj=d.subj;save();go('subject')}""")
r("const go=v=>{view=v;ask=false;render();scrollTo(0,0)};","""// The phone's Back button returns to the home screen before it leaves the app.
let backing=false;
const inside=()=>{try{return !!history.state?.inside}catch{return false}};
const go=v=>{view=v;ask=false;
  try{if(v!=='home'&&!inside())history.pushState({inside:1},'');else if(v==='home'&&inside()&&!backing){backing=true;history.back()}}catch{}
  render();scrollTo(0,0)};
addEventListener('popstate',()=>{
  if(backing){backing=false;if(view!=='home'&&!inside())history.pushState({inside:1},'');return}
  if(view!=='home'){if(S.sess?.mode==='sprint')S.sess=null;save();view='home';ask=false;render();scrollTo(0,0)}
});""")
r('<button class="sec" data-go="home">Home</button><a class="b sec"','<button class="sec" data-go="subject">${SUBJ[x.s]}</button><button class="sec" data-go="home">Home</button><a class="b sec"')
r("${Object.keys(SUBJ).map(s=>{const t=","${Object.keys(SUBJ).filter(s=>CORE.includes(s)||Object.keys(S.hist).some(k=>k.startsWith(s+'|'))).map(s=>{const t=")
r("wipe(){S={subj:","wipe(){S={prog:S.prog,subj:")
r("objective papers in Core Mathematics, English Language and Integrated Science.","objective papers in Ghana. The four core subjects come first, then each SHS course, such as General Science, Business or General Arts, opens to show its electives.")
open('out/index.html','w').write(h)
print({k:len(v) for k,v in B.items()},sum(map(len,B.values())),len(h))

r('.nums{display',".years{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:8px}a.b{display:inline-grid;place-items:center;text-decoration:none}.years a.b{padding:8px}.topic small{display:block;font-size:14px;color:var(--soft);font-weight:400}.nums{display")
r("function topicRow([t,n,ok],plain){","function topicRow([t,n,ok],plain,sub){")
r('inner=`<span>${esc(t)}</span><span class="soft">${n?`${ok} of ${n}`:\'New\'}</span>','inner=`<span>${esc(t)}${sub?`<small>${esc(sub)}</small>`:\'\'}</span><span class="soft">${n?`${ok} of ${n}`:sub===undefined||!plain?\'New\':\'Coming later\'}</span>')
open('out/index.html','w').write(h)
import collections
qs=[(k,q[1]+q[2]) for k,v in B.items() for q in v];print('dups',[x for x,c in collections.Counter(qs).items() if c>1])
print('missing gaps',[q[1] for v in B.values() for q in v if '______' not in q[1] and q[1][-1] not in '?.”'])
