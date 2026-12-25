/* ---------- app ---------- */
const MOCK={maths:[50,90],english:[80,60],science:[50,60]}; // questions, minutes
const FULL={maths:[50,90],english:[80,60],science:[50,60]}; // full mock, part 1
const KEY='wassce-sprint-2',L='ABCD';
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';').replace(/\^\(([^)]+)\)/g,'<sup>$1</sup>');
const day=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let S={prog:'',subj:'maths',hist:{},miss:[],days:{},mocks:[],best:{},seen:[],sess:null,chk:{},th:{},full:null,fl:{},plan:null,who:null};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const BANK={...EBANK,english:[...ENGLISH,...EBANK.english],science:[...SCIENCE,...EBANK.science]},GENS={maths:GEN,science:SCI_GEN,...EGEN};
// a topic can have worked-out questions, picture questions, or both
for(const s in FGEN)for(const t in FGEN[s]){GENS[s]=GENS[s]||{};const old=GENS[s][t],figs=FGEN[s][t];GENS[s][t]=old?()=>Math.random()<.4?old():P(figs)():()=>P(figs)()}
for(const s in SUBJ){GENS[s]=GENS[s]||{};if(!MOCK[s])MOCK[s]=[20,20]}
if(!SUBJ[S.subj])S.subj='maths';
const WRITTEN=Object.values(BANK).reduce((a,b)=>a+b.length,0);
const YEARS=Object.values(PAPERS).reduce((a,p)=>a+(p[1]?p[1].split(' ').length:0),0);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const topics=s=>[...new Set([...Object.keys(GENS[s]),...BANK[s].map(x=>x[0])])].sort();
const rec=(s,t)=>S.hist[s+'|'+t]||[0,0];

function build(s,t,raw){
  const wrong=shuffle([...new Set(raw.w)].filter(x=>x!==raw.a)).slice(0,3),o=shuffle([raw.a,...wrong]);
  return{s,t,q:raw.q,o,c:o.indexOf(raw.a),e:raw.e,tip:raw.tip||'',...(raw.fig?{fig:raw.fig}:{})};
}
const fromBank=(s,x)=>build(s,x[0],{q:x[1],a:x[2],w:x.slice(3,6),e:[x[6]]});
function oneFrom(s,t,used){
  const gen=GENS[s][t],bank=BANK[s].filter(x=>x[0]===t&&!used.has(x[1]+x[2]));
  if(gen&&(!bank.length||Math.random()<.45))for(let i=0;i<30;i++){const raw=gen(),id=raw.q+(raw.fig?.alt||'');if(!used.has(id)){used.add(id);return build(s,t,raw)}}
  if(!bank.length)return null;
  const last=x=>S.seen.lastIndexOf(x[1]+x[2]);
  const x=shuffle(bank).sort((a,b)=>last(a)-last(b))[0],id=x[1]+x[2];
  used.add(id);S.seen.push(id);S.seen=S.seen.slice(-500);
  return fromBank(s,x);
}
function makeSet(s,n,topic,smart){
  const used=new Set,out=[],list=topics(s);let guard=0,last='';
  while(out.length<n&&guard++<n*20){
    let t=topic;
    if(!t){ // topics the student gets wrong come up more often
      const w=list.map(x=>{const[a,b]=rec(s,x);return x===last?.05:smart?1+(a<3?1:3*(1-b/a)):1});
      let r=Math.random()*w.reduce((a,b)=>a+b);t=list[w.findIndex(x=>(r-=x)<0)]||list[0];
    }
    const q=oneFrom(s,t,used);if(q){out.push(q);last=t}
  }
  return out;
}
const streak=()=>{let n=0;const d=new Date;if(!S.days[day(d)])d.setDate(d.getDate()-1);while(S.days[day(d)]){n++;d.setDate(d.getDate()-1)}return n};
const qid=q=>q.q+q.o[q.c]+(q.fig?.alt||'');
const pic=q=>q.fig?FIG(q.fig):'';
function mark(q,ok){
  const k=q.s+'|'+q.t,h=S.hist[k]||[0,0];S.hist[k]=[h[0]+1,h[1]+(ok?1:0)];
  const d=S.days[day()]||[0,0];S.days[day()]=[d[0]+1,d[1]+(ok?1:0)];
  S.miss=S.miss.filter(x=>qid(x)!==qid(q));if(!ok)S.miss=[q,...S.miss].slice(0,100);
}
const grade=p=>[[80,'A1'],[70,'B2'],[65,'B3'],[60,'C4'],[55,'C5'],[50,'C6'],[45,'D7'],[40,'E8']].find(g=>p>=g[0])?.[1]||'F9';

/* ---------- moving between screens ---------- */
let view='home',tick=0,ask=false;
// The phone's Back button closes the assistant, then returns to the home screen, before it leaves the app.
let backing=false;
const inside=()=>{try{return !!history.state?.inside}catch{return false}};
const go=v=>{view=v;ask=false;
  try{if(v!=='home'&&!inside())history.pushState({inside:1},'');else if(v==='home'&&inside()&&!backing){backing=true;history.back()}}catch{}
  render();scrollTo(0,0)};
addEventListener('popstate',()=>{
  if(backing){backing=false;if(view!=='home'&&!inside())history.pushState({inside:1},'');return}
  if(H.el.open){H.el.close();if(view!=='home')history.pushState({inside:1},'');return}
  if(view==='paper'){history.pushState({inside:1},'');view='subject';render();document.getElementById('papers')?.scrollIntoView();return}
  if(view==='theory'&&TQ>=0){history.pushState({inside:1},'');TQ=-1;TO={};render();scrollTo(0,0);return}
  if(view==='revise'||view==='theory'){history.pushState({inside:1},'');view='subject';render();scrollTo(0,0);return}
  if(view!=='home'){if(S.sess?.mode==='sprint')S.sess=null;save();view='home';ask=false;render();scrollTo(0,0)}
});
function start(mode,topic){
  const s=S.subj;let qs,mins=0;
  if(mode==='full'){[qs,mins]=FULL[s]||[40,50];qs=makeSet(s,qs)}
  else if(mode==='mock'){qs=makeSet(s,MOCK[s][0]);mins=MOCK[s][1]}
  else if(mode==='sprint'){qs=makeSet(s,45);mins=1.5}
  else if(mode==='fix')qs=shuffle(S.miss.filter(q=>q.s===s)).slice(0,10);
  else qs=makeSet(s,10,topic,true);
  S.sess={mode:mode==='full'?'mock':mode,...(mode==='full'?{full:1}:{}),s,topic:topic||'',qs,ans:qs.map(()=>null),i:0,end:mins?Date.now()+mins*6e4:0,mins};
  save();go('quiz');
}
function finish(){
  const x=S.sess;if(!x)return;clearInterval(tick);
  const done=x.mode==='sprint'?x.ans.filter(a=>a!==null).length:x.qs.length;
  x.qs=x.qs.slice(0,done);x.ans=x.ans.slice(0,done);
  if(x.mode==='mock'||x.mode==='sprint')x.qs.forEach((q,i)=>{if(x.ans[i]!==null)mark(q,x.ans[i]===q.c)});
  const ok=x.qs.filter((q,i)=>x.ans[i]===q.c).length;
  if(x.full){ // part 1 is over: choose the theory paper and keep the score hidden until the end
    const th=fullPick(x.s);S.fl[x.s]=th;S.full={s:x.s,step:'break',x,th,tk:th.map(()=>({})),k:0,end:0};S.sess=null;FI='';save();go('full');return}
  if(x.mode==='mock')S.mocks=[{s:x.s,ok,n:done,d:day()},...S.mocks].slice(0,20);
  x.record=x.mode==='sprint'&&ok>(S.best[x.s]||0);if(x.record)S.best[x.s]=ok;
  if(x.mode==='practice'&&x.topic)planDone(t=>t.k==='t'&&t.s===x.s&&t.t===x.topic,x.s,x.topic);if(x.mode==='fix')planDone(t=>t.k==='fix');
  S.last=x;S.sess=null;save();go('result');
}

/* ---------- pieces ---------- */
const MONO={maths:'Ma',english:'En',science:'Sc',social:'So',emaths:'EM',physics:'Ph',chemistry:'Ch',biology:'Bi',accounting:'FA',costing:'CA',busmgt:'BM',economics:'Ec',government:'Go',geography:'Ge',history:'Hi',literature:'Li',crs:'CR',irs:'IR',agric:'Ag',ict:'IT',living:'ML',foods:'FN',gka:'GA',techdraw:'TD',graphic:'GD',wood:'Wo',metal:'Me',building:'BC',clothing:'CT',elec:'AE',electron:'El',auto:'AM',animal:'AH',crop:'CH',fisheries:'Fi',forestry:'Fo',picture:'PM',textiles:'Te',ceramics:'Ce',sculpture:'Su',leather:'Le',basketry:'Ba',jewellery:'Je',music:'Mu',watr:'TR',clerical:'CO',french:'Fr',twi:'Tw',fante:'Fn',typing:'Ty',arabic:'Ar'};
const ICON={home:'<path d="M3 11l9-7 9 7v9H3z M10 20v-6h4v6"/>',papers:'<path d="M6 3h9l4 4v14H6z M15 3v4h4 M9 12h7 M9 16h7"/>',help:'<path d="M4 5h16v11h-9l-5 4v-4H4z M8.500 10.500h.01 M12 10.500h.01 M15.500 10.500h.01"/>',progress:'<path d="M4 20V11 M10 20V5 M16 20v-7 M21 20H3"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
const brand='<div class="brand"><i aria-hidden="true"><u></u><u></u><u></u><u></u></i>WASSCE Sprint</div>';
const chip=id=>{const t=topics(id).map(t=>rec(id,t)),n=t.reduce((a,b)=>a+b[0],0),ok=t.reduce((a,b)=>a+b[1],0);
  return`<button class="sub" data-subj="${id}"><span class="mono" aria-hidden="true">${MONO[id]}</span><span>${SUBJ[id]}<br><small>${n?`${Math.round(ok/n*100)}% correct`:`${Object.keys(OUTLINE[id]).length} topics`}</small></span></button>`};
const nav=on=>`<nav class="nav" aria-label="Main"><div>${[['home','Home'],['papers','Past papers'],['help','Assistant'],['progress','Progress']].map(([k,t])=>`<button ${k==='help'?'data-help="open"':`data-go="${k}"`} ${k===on?'aria-current="page"':''}>${svg(k)}${t}</button>`).join('')}</div></nav>`;
const wa=(t,label)=>`<a class="b sec" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t)}">${label}</a>`;
const report=q=>wa(`I think there is a mistake in WASSCE Sprint.\n\n${SUBJ[q.s]}, ${q.t}\n${q.q.replace(/_{3,}/g,'____')}\n${q.o.map((o,i)=>L[i]+'. '+o).join('\n')}\nAnswer in the app: ${L[q.c]}. ${q.o[q.c]}\n\nWhat is wrong: `,'Report a mistake');
const askBtn=(where,t='Ask the assistant')=>`<button class="sec ask" data-help="${where}">${svg('help')}${t}</button>`;
const work=q=>`${q.e.length>1?`<ol>${q.e.map(e=>`<li>${esc(e)}</li>`).join('')}</ol>`:`<p>${esc(q.e[0])}</p>`}${q.tip?`<p class="soft"><b>Remember:</b> ${esc(q.tip)}</p>`:''}`;
function topicRow([t,n,ok],plain,sub){
  const p=n?Math.round(ok/n*100):0,inner=`<span>${esc(t)}${sub?`<small>${esc(sub)}</small>`:''}</span><span class="soft">${n?`${ok} of ${n}`:plain&&sub?'Reading only':'New'}</span>${n?`<span class="bar"><u style="width:${p}%"></u></span>`:''}`;
  return plain?`<div class="topic">${inner}</div>`:`<button class="topic" data-topic="${esc(t)}">${inner}</button>`;
}

/* ---------- teacher check ---------- */
let chkS='',chkOpen='';
const ck=(s,x)=>{let h=5381;for(const c of x.slice(1).join('|'))h=(h*33^c.codePointAt(0))>>>0;return s+h.toString(36)}; // changes when the question is corrected
const chkCount=s=>{const v=BANK[s].map(x=>S.chk[ck(s,x)]);return`${v.filter(x=>x!==undefined).length} of ${v.length} checked, ${v.filter(x=>x===0).length} to fix`};
const chkList=(s,b)=>b.map(x=>{const k=ck(s,x),v=S.chk[k];return`<div class="col" style="border-top:1px solid var(--line);padding:16px 0" data-k="${k}"><p><b>${esc(x[1])}</b></p><ul style="padding-left:20px"><li><b>${esc(x[2])}</b> <span class="soft">(answer)</span></li>${x.slice(3,6).map(o=>`<li>${esc(o)}</li>`).join('')}</ul><p class="soft">${esc(x[6])}</p><div class="row"><button class="${v===1?'pri':'sec'}" data-v="1" aria-pressed="${v===1}">Correct</button><button class="${v===0?'pri':'sec'}" data-v="0" aria-pressed="${v===0}">Needs fixing</button></div></div>`}).join('');
const chkSend=s=>{const bad=BANK[s].filter(x=>S.chk[ck(s,x)]===0),t=`WASSCE Sprint teacher check: ${SUBJ[s]}\n${chkCount(s)}\n${bad.slice(0,25).map((x,i)=>`\n${i+1}. ${x[1].slice(0,110).replace(/_{3,}/g,'____')}\n   App answer: ${x[2]}\n   Should be: `).join('')}${bad.length>25?`\n\nand ${bad.length-25} more`:''}\n\nChecked by (name, school): `;
  return`<p>${chkCount(s)}. The message lists the questions to fix. Add the right answers, your name and your school before you send it.</p><div class="row">${wa(t,'Send on WhatsApp')}</div>`};
function checkView(){
  const s=chkS;
  if(!s)return`<header class="hero"><div class="wrap col"><div class="row sp" style="flex-wrap:nowrap"><h1>For teachers</h1><button class="sec" data-go="home">Home</button></div><p class="soft">Check the questions and answers in your subject.</p></div></header>
  <div class="wrap col has-nav"><p>Choose your subject. Mark each question, then send your result on WhatsApp. Your marks are saved on this phone, so you can stop and come back.</p>
    <div class="subs">${Object.keys(SUBJ).map(id=>`<button class="sub" data-check="${id}"><span class="mono" aria-hidden="true">${MONO[id]}</span><span>${SUBJ[id]}<br><small>${BANK[id].filter(x=>S.chk[ck(id,x)]!==undefined).length} of ${BANK[id].length} checked</small></span></button>`).join('')}</div></div>${nav('')}`;
  const by={};BANK[s].forEach(x=>(by[x[0]]=by[x[0]]||[]).push(x));
  return`<header class="hero"><div class="wrap narrow col"><div class="row sp" style="flex-wrap:nowrap"><h1>Check ${SUBJ[s]}</h1><button class="sec" data-check="">Subjects</button></div><p class="soft" id="chkn">${chkCount(s)}</p></div></header>
  <div class="wrap narrow col has-nav"><p class="soft">Open a topic, then tap “Correct” or “Needs fixing” for each question.</p>
    <div>${Object.entries(by).map(([t,b])=>`<details data-group="${esc(t)}" ${chkOpen===t?'open':''}><summary>${esc(t)} <span class="soft">${b.filter(x=>S.chk[ck(s,x)]!==undefined).length} of ${b.length}</span></summary>${chkOpen===t?chkList(s,b):''}</details>`).join('')}</div>
    ${Object.keys(GENS[s]).length?`<h2 class="gap">Calculations the app makes itself</h2><p class="soft">The numbers change each time. These are examples of the method.</p><div>${Object.keys(GENS[s]).map(t=>{const q=build(s,t,GENS[s][t]());return`<div style="border-top:1px solid var(--line);padding:14px 0" class="col"><p><span class="soft">${esc(t)}</span><br><b>${esc(q.q)}</b></p>${pic(q)}<p>Answer: <b>${esc(q.o[q.c])}</b></p>${work(q)}</div>`}).join('')}</div>`:''}
    <h2 class="gap">Send your result</h2><div class="work" id="chksend">${chkSend(s)}</div></div>${nav('')}`;
}

/* ---------- past paper reader ---------- */
let PP={s:'',i:0,n:1,k:1};
const phone=()=>Math.min(innerWidth,innerHeight)<600;
const side=()=>!S.flat&&phone()&&innerHeight>innerWidth;
// The size at which WAEC's page is laid out (w, h), its question column (x, cw) and where the question starts (top)
function paperGeo(){
  const x=paperList(PP.s)[PP.i],up=phone()&&innerHeight>innerWidth;
  if(x.old){const w=wide(x.at(PP.n));return{w,h:3000,x:194,cw:w<940?w-191:625,top:PP.n?158:120,wide:true}}
  let w=fit(x.at(PP.n));if(!up&&w<1130)w=1260;
  return w<700?{w,h:3400,x:0,cw:w,top:PP.n?290:0,wide:w>540}:{w,h:3000,x:w>1200?245:w*.18-6,cw:w>1200?985:w*.82+6,top:PP.n?188:0,wide:true}}
const paperTurn=g=>g.wide&&PP.turn&&phone()&&innerHeight>innerWidth;
const paperZoom=(g=paperGeo())=>PP.k*(paperTurn(g)?app.querySelector('.rbox')?.clientHeight||innerHeight-62:phone()?innerWidth:Math.min(innerWidth,g.w))/g.cw;
const paperFull=()=>!paperList(PP.s)[PP.i].old&&innerWidth>=1260; // a big screen shows the page as it is
function paperSize(z){const g=paperGeo(),t=paperTurn(g),b=app.querySelector('.rbox'),f=b.querySelector('iframe');if(!f||paperFull())return;
  z=z||paperZoom(g);const d=f.parentNode,H=g.h*z;d.style.cssText=t?`width:${H}px;height:${g.w*z}px`:`width:${Math.max(b.clientWidth,g.w*z)}px;height:${H}px`;
  f.style.cssText=`width:${g.w}px;height:${g.h}px;transform:${t?`translateX(${H}px) rotate(90deg) `:''}scale(${z})`}
function paperView(){
  const x=paperList(PP.s)[PP.i],g=paperGeo(),t=paperTurn(g),up=phone()&&innerHeight>innerWidth,q=x.qs,nx=q[q.indexOf(PP.n)+1];
  // The whole WAEC page is there: it opens scrolled to the question, and the student can scroll back to WAEC's heading and menu.
  const fr=`<iframe title="WAEC ${SUBJ[PP.s]} ${x.year}" src="${x.at(PP.n)}" sandbox="allow-scripts allow-same-origin allow-popups" ${paperFull()?'style="width:100%;height:100%"':''}></iframe>`;
  const box=navigator.onLine===false?'<p class="msg">You are offline. Past papers come from WAEC’s website, so turn on your data and open this year again.</p>'
    :'<p class="msg">Opening the paper from WAEC’s website…</p>'+(paperFull()?fr:`<div>${fr}</div>`);
  const back=`<button class="sec" data-pp="back" aria-label="Back to ${SUBJ[PP.s]}">Back</button>`;
  return`<div class="reader ${t?'turned':''}">${t?'':`<div class="rtop">${back}<b>${SUBJ[PP.s]} ${x.year}</b><a class="b sec" target="_blank" rel="noopener" href="${x.at(PP.n)}">WAEC site</a></div>
    ${x.n?`<div class="qs" role="group" aria-label="Questions">${q.map(k=>`<button data-pp="${k}" ${PP.n===k?'aria-current="true"':''}>${x.lab(k)}</button>`).join('')}<button data-pp="0" ${PP.n===0?'aria-current="true"':''}>Comments</button></div>`:'<p class="qs soft">Use the numbers on WAEC’s page to move between questions.</p>'}`}
    <div class="rbox ${paperFull()?'':'wide'}" tabindex="0">${box}</div>
    <div class="rfoot">${t?back:`<span>© WAEC${up&&g.wide?'. Small? Tap Turn.':''}</span>`}${paperFull()?'':'<button class="sec" data-pp="out" aria-label="Smaller">−</button><button class="sec" data-pp="in" aria-label="Bigger">+</button>'}${up&&g.wide?`<button class="sec" data-pp="turn" aria-pressed="${t}">${t?'Upright':'Turn'}</button>`:''}${nx&&PP.n?'<button class="pri" data-pp="next">Next</button>':''}</div></div>`;
}
function paperPlace(){const g=paperGeo(),b=app.querySelector('.rbox.wide');
  if(b){const z=paperZoom(g);paperSize(z);if(paperTurn(g)){b.scrollLeft=(g.h-g.top)*z-b.clientWidth;b.scrollTop=g.x*z}else{b.scrollLeft=g.x*z;b.scrollTop=g.top*z}}
  app.querySelector('.qs [aria-current]')?.scrollIntoView({block:'nearest',inline:'center'})}
// Bigger or smaller, without loading the page again: the part in view stays in view
function paperScale(m){const b=app.querySelector('.rbox.wide'),t=paperTurn(paperGeo()),o=PP.k;if(!b)return;PP.k=Math.min(3,Math.max(.4,o*m));const r=PP.k/o,W=b.scrollWidth-b.scrollLeft,T=b.scrollTop,L=b.scrollLeft;
  paperSize();b.scrollTop=T*r;b.scrollLeft=t?b.scrollWidth-W*r:L*r}
addEventListener('resize',()=>{if(view==='paper'&&Math.abs((PP.w||0)-innerWidth)>60){PP.w=innerWidth;PP.k=1;PP.turn=side();render()}});

/* ---------- screens ---------- */
let RV='';
let TQ=-1,TO={}; // the open theory question, and which model answers are showing
const thMax=q=>q[2].reduce((n,p)=>n+p[1].reduce((m,x)=>m+x[1],0),0);
const thId=(s,q)=>s+'|'+q[1].slice(0,60);
const thGot=(s,q)=>{const m=S.th[thId(s,q)]||{};return q[2].reduce((n,p,i)=>n+p[1].reduce((k,x,j)=>k+(m[i+'.'+j]?x[1]:0),0),0)};
const thScore=(s,q)=>`Your marks: ${thGot(s,q)} out of ${thMax(q)}`;
const example=(s,t)=>{const q=build(s,t,GENS[s][t]());return`<div class="work"><b>Worked example</b><p>${esc(q.q)}</p>${pic(q)}${work(q)}<p>Answer: <b>${esc(q.o[q.c])}</b></p><button class="sec" data-ex="${esc(t)}">Show another</button></div>`};
const cards=s=>BANK[s].filter(x=>!/^(Choose the|Which word)|[Ww]hich of (these|the following)|\bNOT\b/.test(x[1]));
const wrongOf=x=>x.qs.map((q,i)=>[q,x.ans[i],i]).filter(([q,a])=>a!==q.c);
const wrongList=x=>`<div>${wrongOf(x).map(([q,a,i])=>`<details><summary>${esc(q.q)}</summary><div class="col" style="padding-top:12px">${pic(q)}<p>Correct answer: <b>${esc(q.o[q.c])}</b><br><span class="soft">${a===null?'You left it blank.':'You chose '+esc(q.o[a])+'.'}</span></p><div class="work">${work(q)}</div><div class="row">${askBtn(i,'Explain more')}${report(q)}</div></div></details>`).join('')}</div>`;
/* ---------- full mock exam: objective part, break, theory part, marking, one score ---------- */
let FI='',FT=0; // the subject whose instructions are open; 1 when the time ran out
const stemQ=(s,q)=>`<p class="q${s==='arabic'?' ar':''}" style="font-size:20px">${esc(q[1]).replace(/\n(.+)$/,'<span class="pas" dir="rtl" lang="ar" style="margin:10px 0 0">$1</span>')}</p>`;
const pMax=p=>p[1].reduce((n,x)=>n+x[1],0),mks=n=>`[${n} mark${n===1?'':'s'}]`,abc=i=>'abcdefghijkl'[i];
const thMin=l=>Math.ceil(l.reduce((n,q)=>n+thMax(q),0)*1.5/5)*5;
const fullQs=F=>F.th.map(id=>THEORY[F.s].find(q=>thId(F.s,q)===id));
const fullOn=()=>{const F=S.full;return F&&F.step!=='done'&&SUBJ[F.s]&&fullQs(F).every(Boolean)?F:null};
function fullPick(s){ // different topics, and not the questions of the last full mock
  const old=S.fl[s]||[],l=shuffle([...THEORY[s]]).sort((a,b)=>old.includes(thId(s,a))-old.includes(thId(s,b))),out=[];
  if(s==='english')for(const t of['Essay Writing','Comprehension','Summary'])out.push(l.find(q=>q[0]===t));
  else{for(const q of l)if(out.length<4&&!out.some(o=>o[0]===q[0]))out.push(q);for(const q of l)if(out.length<4&&!out.includes(q))out.push(q)}
  return out.map(q=>thId(s,q))}
const fullGot=(F,i)=>{const q=fullQs(F)[i],m=F.tk[i]||{};return q[2].reduce((n,p,a)=>n+p[1].reduce((k,x,b)=>k+(m[a+'.'+b]?x[1]:0),0),0)};
function fullScore(F){
  const Q=fullQs(F),ok=F.x.qs.filter((q,i)=>F.x.ans[i]===q.c).length,n=F.x.qs.length,got=Q.reduce((a,_,i)=>a+fullGot(F,i),0),max=Q.reduce((a,q)=>a+thMax(q),0),by={};
  F.x.qs.forEach((q,i)=>{const b=by[q.t]=by[q.t]||[0,0];b[0]++;if(F.x.ans[i]===q.c)b[1]++});Q.forEach((q,i)=>{const b=by[q[0]]=by[q[0]]||[0,0];b[0]+=thMax(q);b[1]+=fullGot(F,i)});
  return{ok,n,got,max,by,p:Math.round((ok/n+got/max)*50)}}
const FACT={
  fintro(){FI='';start('full')},
  fpaper(){const F=S.full;F.step='write';F.end=Date.now()+thMin(fullQs(F))*6e4;FT=0;save();go('full')},
  fpens(){const F=S.full;F.step='mark';F.k=0;save();go('full')},
  fnext(){const F=S.full;if(F.k+1<F.th.length)F.k++;else{F.step='done';F.d=day();const r=fullScore(F);S.mocks=[{s:F.s,ok:r.p,n:100,d:F.d,full:1},...S.mocks].slice(0,20);planDone(t=>t.k==='mock'&&t.s===F.s)}save();go('full')},
  fprev(){S.full.k=Math.max(0,S.full.k-1);save();go('full')},
  fdrop(){S.full=null;save();go('home')}
};
function fullView(){
  const head=(h,p,b='')=>`<header class="hero"><div class="wrap narrow col"><div class="row sp" style="flex-wrap:nowrap"><h1>${h}</h1>${b}</div><p class="soft">${p}</p></div></header>`;
  if(FI){const s=FI,[n,m]=FULL[s]||[40,50],F=fullOn(),k=s==='english'?3:4;
    return head('Full mock exam',SUBJ[s],'<button class="sec" data-go="subject">Back</button>')+`<div class="wrap narrow col has-nav">
      <h2>How it works</h2><ol style="padding-left:22px" class="col"><li><b>Part 1: objective.</b> ${n} questions in ${m} minutes.</li><li><b>Part 2: theory.</b> ${k} questions. You write the answers on paper, against the clock.</li><li><b>Marking.</b> You tick the points that are in your answers.</li><li><b>Result.</b> One final score, and the topics to revise first.</li></ol>
      <div class="work"><b>Get ready</b><p>You need a pen, paper and a quiet place. You can take a break between the two parts.${s==='maths'||s==='emaths'?' Have a ruler and graph paper too.':s==='techdraw'?' Have your drawing instruments too.':''}</p></div>
      ${F?`<p><b>You have not finished your ${SUBJ[F.s]} exam.</b> It will be removed if you start this one.</p>`:''}
      <div class="row"><button class="pri" data-act="fintro">Start Part 1</button>${F?'<button class="sec" data-go="full">Continue the old one</button>':''}</div></div>${nav('')}`}
  const F=S.full;if(!F||!SUBJ[F.s]||!fullQs(F).every(Boolean)){S.full=null;return V.home()}
  const Q=fullQs(F),s=F.s,leave='<button class="sec" style="flex:none" data-go="home">Leave</button>';
  if(F.step==='break')return head('Part 1 is done',`${SUBJ[s]} full mock exam`,leave)+`<div class="wrap narrow col"><p>Well done. You will see your score at the end, with your theory marks.</p>
    <h2>Next: Part 2, theory</h2><p>${Q.length} questions, ${Q.reduce((n,q)=>n+thMax(q),0)} marks, ${thMin(Q)} minutes. Answer all of them on paper.</p><p class="soft">Take a short break if you need one. The clock starts when you tap the button.</p><div class="row"><button class="pri" data-act="fpaper">Start Part 2</button></div></div>`;
  if(F.step==='write')return`<div class="top"><div class="wrap narrow row sp" style="flex-wrap:nowrap"><span style="min-width:0"><b>${SUBJ[s]}</b><br><span class="soft">Part 2</span></span><b id="clock" style="flex:none;font-size:20px;font-variant-numeric:tabular-nums"></b>${leave}</div></div>
    <div class="wrap narrow col"><p>Answer all ${Q.length} questions on paper. Write the question number beside each answer.</p>
    ${Q.map((q,i)=>`<section class="col gap"><h2>Question ${i+1} <span class="soft" style="font-size:16px;font-weight:400">${mks(thMax(q))}</span></h2>${stemQ(s,q)}${q[2].map((p,j)=>/^Check /.test(p[0])?'':`<p class="tp"><b>${q[2].length>1?`(${abc(j)}) `:''}${esc(p[0])}</b> <span class="soft">${mks(pMax(p))}</span></p>`).join('')}</section>`).join('')}
    ${ask?'<div class="work gap"><b>Stop writing and mark your paper? You cannot go back to the clock.</b><div class="row"><button class="pri" data-act="fpens">Mark my paper</button><button class="sec" data-act="keep">Keep writing</button></div></div>':'<div class="gap"><button class="pri" data-act="ask">I have finished</button></div>'}</div>`;
  if(F.step==='mark'){const i=F.k,q=Q[i],m=F.tk[i];
    return head(`Mark question ${i+1}`,`${SUBJ[s]}, question ${i+1} of ${Q.length}, ${esc(q[0])}`,leave)+`<div class="wrap narrow col">${FT&&!i?'<div class="work" role="status"><b>Time is up. Put your pen down.</b></div>':''}
      <p class="soft">Tick each point that is in your answer. Your own words are fine if the meaning is the same.</p>${stemQ(s,q)}
      ${q[2].map((p,a)=>`<div class="col tp"><p><b>${q[2].length>1?`(${abc(a)}) `:''}${esc(p[0])}</b> <span class="soft">${mks(pMax(p))}</span></p><div class="rule">${p[1].map((x,b)=>`<label class="tick"><input type="checkbox" data-ft="${a}.${b}" ${m[a+'.'+b]?'checked':''}><span>${esc(x[0])}</span><b>${x[1]}</b></label>`).join('')}</div></div>`).join('')}
      <div class="work" role="status"><b id="fgot">${fullGot(F,i)} out of ${thMax(q)}</b></div>
      <div class="row">${i?'<button class="sec" data-act="fprev">Back</button>':''}<button class="pri" data-act="fnext">${i+1<Q.length?'Next question':'See my result'}</button></div></div>`}
  const r=fullScore(F),part=(t,a,b)=>`<div class="topic"><span>${t}</span><span class="soft">${a} of ${b}</span><span class="bar"><u style="width:${a/b*100}%"></u></span></div>`;S.last=F.x;
  const has=t=>NOTES[s]?.[t]||cards(s).some(x=>x[0]===t),fix=Object.entries(r.by).map(([t,[n,k]])=>[t,n-k,k/n]).filter(x=>x[1]&&x[2]<.7).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).slice(0,5),wr=wrongOf(F.x).length;
  return`<header class="hero"><div class="wrap narrow col"><span>${SUBJ[s]} full mock exam</span><div class="big">${r.p}%</div><h2>That is about grade ${grade(r.p)}.</h2><p class="soft">${F.d?`Taken on ${F.d}. `:''}This is only an estimate. Here each part counts half. WAEC sets the real split and the grade limits.</p>
    <div class="row">${S.plan&&planLeft(S.plan)>0?'<button class="pri" data-go="plan">Back to my plan</button>':''}<button class="${S.plan&&planLeft(S.plan)>0?'sec':'pri'}" data-full="${s}">Take another</button><button class="sec" data-go="subject">${SUBJ[s]}</button><button class="sec" data-go="home">Home</button><a class="b sec" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`I got ${r.p}% in a full ${SUBJ[s]} mock exam on WASSCE Sprint. Can you beat me? https://emmanuelchimsi4-jpg.github.io/wassce-sprint/`)}">Share on WhatsApp</a></div></div></header>
  <div class="wrap narrow col"><h2>Your two parts</h2><div>${part('Part 1: objective',r.ok,r.n)}${part('Part 2: theory',r.got,r.max)}</div>
    <h2 class="gap">${fix.length?'Revise these first':'No weak topic this time'}</h2>${fix.length?`<p class="soft">You lost the most marks here. Tap a topic to open it.</p><div>${fix.map(([t,l])=>`<button class="topic" ${has(t)?`data-revise="${esc(t)}"`:`data-topic="${esc(t)}"`}><span>${esc(t)}</span><span class="soft">${l} mark${l>1?'s':''} lost</span></button>`).join('')}</div>`:'<p>You got 70% or more in every topic. Keep it up.</p>'}
    <h2 class="gap">All topics in this exam</h2><div>${Object.entries(r.by).sort((a,b)=>a[1][1]/a[1][0]-b[1][1]/b[1][0]).map(([t,b])=>topicRow([t,...b],1)).join('')}</div>
    <h2 class="gap">Your theory answers</h2><div>${Q.map((q,i)=>`<details><summary>Question ${i+1}: ${esc(q[0])} <span class="soft">${fullGot(F,i)} of ${thMax(q)}</span></summary><div class="col" style="padding-top:12px">${stemQ(s,q)}${q[2].map((p,a)=>`<p><b>${q[2].length>1?`(${abc(a)}) `:''}${esc(p[0])}</b></p><ul style="padding-left:20px">${p[1].map((x,b)=>`<li>${esc(x[0])} <span class="soft">${F.tk[i][a+'.'+b]?mks(x[1]):'(not in your answer)'}</span></li>`).join('')}</ul>`).join('')}</div></details>`).join('')}</div>
    <h2 class="gap">${wr?'Objective questions to look at again':'You got every objective question right.'}</h2>${wrongList(F.x)}</div>`;
}
/* ---------- study plan ----------
   S.plan={date,start,subj,per,cov:{'subject|topic':day done},log:{day:[done,all]},td:{d,tasks}}
   Today's tasks are chosen once, the first time the student opens the plan that day. */
let PF=null,PQ=0; // the form while it is open; 1 when asking before removing the plan
const pd=x=>{const[y,m,d]=x.split('-').map(Number);return new Date(y,m-1,d)},plusD=(x,n)=>{const d=pd(x);d.setDate(d.getDate()+n);return day(d)};
const gapD=(a,b)=>Math.round((Date.UTC(...b.split('-').map((v,i)=>v-(i===1)))-Date.UTC(...a.split('-').map((v,i)=>v-(i===1))))/864e5);
const niceD=(x,y)=>pd(x).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',...(y?{year:'numeric'}:{})});
const plTopics=s=>{const h=topics(s);return Object.keys(OUTLINE[s]).filter(t=>h.includes(t))};
const mockDay=(i,left)=>i>0&&left>2&&(left<=7?left%2===0:i%7===6);
// weak topics first, then new ones, then the ones the student already knows
const rank=(s,t)=>{const[n,ok]=rec(s,t);return n>=3?ok/n<.7?ok/n:2+ok/n:1};
function pickDay(P,cov,i,left,d){ // the tasks of one day
  if(left===1)return[{k:'fix'},{k:'rest'}];
  if(mockDay(i,left)){const seen={};Object.keys(P.mk||{}).forEach(s=>seen[s]=P.mk[s]);const s=[...P.subj].sort((a,b)=>(seen[a]||'').localeCompare(seen[b]||'')||P.subj.indexOf(a)-P.subj.indexOf(b))[0];return[{k:'mock',s}]}
  const out=[],used={},frac=s=>{const t=plTopics(s);return t.filter(x=>cov[s+'|'+x]).length/t.length};
  const pool=P.subj.flatMap(s=>plTopics(s).map((t,j)=>{const c=cov[s+'|'+t],r=rank(s,t);return c&&!(r<1&&gapD(c,d)>=3)?null:{k:'t',s,t,r:c?1.5:r,j}}).filter(Boolean));
  while(out.length<P.per&&pool.length){pool.sort((a,b)=>(used[a.s]||0)-(used[b.s]||0)||(a.r<1.6?a.r:2)-(b.r<1.6?b.r:2)||frac(a.s)-frac(b.s)||P.subj.indexOf(a.s)-P.subj.indexOf(b.s)||a.r-b.r||a.j-b.j);const x=pool.shift();used[x.s]=(used[x.s]||0)+1;out.push({k:'t',s:x.s,t:x.t})}
  if(out.length<P.per)// every topic is covered: go over the weakest and the oldest again
    P.subj.flatMap(s=>plTopics(s).map(t=>({k:'t',s,t,r:rank(s,t),c:cov[s+'|'+t]}))).filter(x=>x.c&&gapD(x.c,d)>=3&&!out.some(o=>o.s===x.s&&o.t===x.t)).sort((a,b)=>(b.r<1)-(a.r<1)||a.c.localeCompare(b.c)).slice(0,P.per-out.length).forEach(x=>out.push({k:'t',s:x.s,t:x.t}));
  if(!out.length)return[{k:'mock',s:P.subj[i%P.subj.length]}];
  const s=out[i%out.length].s,th=THEORY[s],q=th[(i+out.length)%th.length];out.push({k:'th',s,id:thId(s,q)});
  if(i%3===2)out.push({k:'fix'});return out}
const planLeft=P=>gapD(day(),P.date);
function planToday(){const P=S.plan,d=day(),left=planLeft(P);if(left<1)return[];
  if(P.td?.d!==d){P.td={d,tasks:pickDay(P,P.cov,gapD(P.start,d),left,d)};P.log[d]=[0,P.td.tasks.length];save()}return P.td.tasks}
function planLog(){const P=S.plan,t=P.td.tasks;P.log[P.td.d]=[t.filter(x=>x.done).length,t.length]}
function planDone(f,s,t){ // called when a student finishes something anywhere in the app
  const P=S.plan;if(!P||!P.subj)return;if(s&&t&&P.subj.includes(s))P.cov[s+'|'+t]=day();if(P.td?.d===day()){P.td.tasks.forEach(x=>{if(!x.done&&f(x)){x.done=1;if(x.k==='mock')(P.mk=P.mk||{})[x.s]=day()}});planLog()}save()}
const planNum=(P,cov=P.cov)=>P.subj.reduce((a,s)=>{const t=plTopics(s);return[a[0]+t.filter(x=>cov[s+'|'+x]).length,a[1]+t.length]},[0,0]);
const studyDays=(i,left)=>{let n=0;for(let l=left;l>1;l--,i++)if(!mockDay(i,l))n++;return n};
const TK={
  t:x=>[x.t,`${SUBJ[x.s]}, about 25 minutes`,`<button class="pri" data-pl="read">Read</button><button class="sec" data-pl="ten">Practise 10</button>`],
  th:x=>['One theory question',`${SUBJ[x.s]}, about 15 minutes`,'<button class="sec" data-pl="open">Open it</button>'],
  fix:x=>['Fix my mistakes',S.miss.length?`${S.miss.length} question${S.miss.length>1?'s':''} to get right, about 10 minutes`:'You have no mistakes to fix. Tick it.',S.miss.length?'<button class="sec" data-pl="open">Start</button>':''],
  mock:x=>[`Full mock exam`,`${SUBJ[x.s]}, about 2 hours. It has a break in the middle.`,'<button class="pri" data-pl="open">Open it</button>'],
  rest:x=>['Get ready for tomorrow','Pack your pens, ruler and calculator, and the papers your school told you to bring. Check the time and the place. Eat well and sleep early.','']
};
const planCard=()=>{const P=S.plan;if(!P)return`<button class="topic plcard" data-pl="new"><span>Make a study plan<small>Enter your exam date. The app tells you what to study each day.</small></span><span class="soft">Start</span></button>`;
  const l=planLeft(P),t=planToday(),n=t.filter(x=>x.done).length;return`<button class="topic plcard" data-go="plan"><span>${l<1?'Your study plan has ended':n===t.length?'Today’s plan is done':'Today’s study plan'}<small>${l<1?'Set a new date for your next paper.':`${l} day${l>1?'s':''} to your first paper`}</small></span><span class="soft">${l<1?'Open':`${n} of ${t.length} done`}</span>${l<1?'':`<span class="bar"><u style="width:${n/t.length*100}%"></u></span>`}</button>`};
function planForm(){
  const f=PF,n=f.subj.reduce((a,s)=>a+plTopics(s).length,0),left=f.date?gapD(day(),f.date):0,ok=left>=2&&left<=1200&&f.subj.length,sd=ok?studyDays(0,left):0,need=ok?Math.ceil(n/Math.max(1,sd)):0;
  const box=s=>`<label class="tick"><input type="checkbox" data-ps="${s}" ${f.subj.includes(s)?'checked':''}><span>${SUBJ[s]}</span><span class="soft">${plTopics(s).length} topics</span></label>`;
  return`<header class="hero"><div class="wrap narrow col"><div class="row sp" style="flex-wrap:nowrap"><h1>My study plan</h1><button class="sec" style="flex:none" data-go="${S.plan?'plan':'home'}">Back</button></div><p class="soft">Answer three questions.</p></div></header>
  <div class="wrap narrow col has-nav">
    <h2>1. When is your first paper?</h2><label class="pickt">Exam date<input type="date" id="pldate" min="${plusD(day(),2)}" max="${plusD(day(),1200)}" value="${f.date}"></label>
    <p class="soft">${f.date?left<2?'Choose a date that is at least 2 days from today.':left>1200?'That date is too far away. Check the year.':`${niceD(f.date,1)}. That is ${left} days from today.`:'Ask your school for the date, or look at the WAEC timetable.'}</p>
    <h2 class="gap">2. Which subjects do you take?</h2><div>${CORE.map(box).join('')}</div>
    <label class="pickt">Your course<select id="plprog"><option value="">Choose your course</option>${Object.entries(PROG).map(([k,v])=>`<option value="${k}" ${f.prog===k?'selected':''}>${v[0]}</option>`).join('')}</select></label>
    ${[...new Set([...(f.prog?PROG[f.prog][1]:[]),...f.subj.filter(s=>!CORE.includes(s))])].length?`<div>${[...new Set([...(f.prog?PROG[f.prog][1]:[]),...f.subj.filter(s=>!CORE.includes(s))])].map(box).join('')}</div>`:''}
    <h2 class="gap">3. How much can you do each day?</h2><label class="pickt">Topics each day<select id="plper">${[1,2,3,4,5,6].map(k=>`<option value="${k}" ${f.per===k?'selected':''}>${k} topic${k>1?'s':''}, about ${k*25+15} minutes</option>`).join('')}</select></label>
    <div class="work" role="status">${ok?`<b>${f.subj.length} subject${f.subj.length>1?'s':''}, ${n} topics, ${sd} study days</b><p>${f.per>=need?`With ${f.per} a day you can finish every topic${f.per*sd>n*1.3?', with time left to repeat the weak ones':''}.`:`With ${f.per} a day you can cover about ${Math.min(n,f.per*sd)} of the ${n} topics. Weak topics come first. ${need<=6?`To finish them all, choose ${need} a day.`:'There are not enough days to finish them all.'}`}</p><p class="soft">Some days are for full mock exams.</p>`:`<p>${!f.subj.length?'Choose at least one subject.':'Choose your exam date to see your plan.'}</p>`}</div>
    <div class="row"><button class="pri" data-pl="save" ${ok?'':'disabled style="opacity:.5"'}>${S.plan?'Save my changes':'Make my plan'}</button></div></div>${nav('')}`}
function planView(){
  if(PF)return planForm();const P=S.plan;if(!P){PF=newPF();return planForm()}
  const left=planLeft(P),T=planToday(),d=day(),n=T.filter(x=>x.done).length,[c,a]=planNum(P),i=gapD(P.start,d);
  if(left<1)return`<header class="hero"><div class="wrap narrow col"><div class="row sp" style="flex-wrap:nowrap"><h1>${left===0?'Good luck today!':'My study plan'}</h1><button class="sec" style="flex:none" data-go="home">Home</button></div><p class="soft">${left===0?'Read each question twice, and answer the ones you know first.':`Your exam date was ${niceD(P.date,1)}.`}</p></div></header><div class="wrap narrow col has-nav"><p>You covered ${c} of ${a} topics in this plan.</p><p>You can set the date of your next paper and go on with the topics that are left.</p><div class="row"><button class="pri" data-pl="edit">Set a new date</button><button class="sec" data-pl="drop">Remove the plan</button></div></div>${nav('')}`;
  // the days ahead, if the student does the work of each day
  const cov={...P.cov},mk={...(P.mk||{})},next=[];T.forEach(x=>{if(x.k==='t')cov[x.s+'|'+x.t]=d;if(x.k==='mock')mk[x.s]=d});
  for(let j=1;j<=7&&left-j>=1;j++){const e=plusD(d,j),t=pickDay({...P,mk},cov,i+j,left-j,e);t.forEach(x=>{if(x.k==='t')cov[x.s+'|'+x.t]=e;if(x.k==='mock')mk[x.s]=e});next.push([e,t])}
  const need=Math.ceil((a-c)/Math.max(1,studyDays(i+1,left-1))),behind=a-c>0&&need>P.per,wk=Array.from({length:7},(_,j)=>plusD(d,j-6)),min=T.reduce((m,x)=>m+({t:25,th:15,fix:10,mock:120}[x.k]||0),0);
  return`<header class="hero"><div class="wrap narrow col"><div class="row sp" style="flex-wrap:nowrap"><h1>${left} day${left>1?'s':''} to go</h1><button class="sec" style="flex:none" data-go="home">Home</button></div><p class="soft">First paper: ${niceD(P.date,1)}</p></div></header>
  <div class="wrap narrow col has-nav"><div><h2>Today, ${niceD(d)}</h2><p class="soft">${n===T.length?'All done. Well done!':`${n} of ${T.length} done${min?`. About ${min>=120&&min%60===0?min/60+' hours':min+' minutes'} in all`:''}.`}</p></div>
    <div>${T.map((x,j)=>{const[h,p,b]=TK[x.k](x);return`<div class="pltask ${x.done?'done':''}" data-j="${j}"><label><input type="checkbox" data-pt="${j}" ${x.done?'checked':''} aria-label="Done: ${esc(h)}"></label><div class="col"><p><b>${esc(h)}</b><br><span class="soft">${esc(p)}</span></p>${b&&!x.done?`<div class="row">${b}</div>`:''}</div></div>`}).join('')}</div>
    <p class="soft">When you finish a practice, a theory question or a mock exam, the app ticks it for you.</p>
    ${n===T.length&&left>1&&c<a?'<div class="row"><button class="sec" data-pl="more">I have time. Give me one more topic</button></div>':''}
    <h2 class="gap">Topics covered</h2><div class="topic"><span>${c} of ${a}</span><span class="soft">${Math.round(c/a*100)}%</span><span class="bar"><u style="width:${c/a*100}%"></u></span></div>
    ${behind?`<div class="work"><b>You need more time each day.</b><p>${need<=6?`To finish every topic, do ${need} a day from now on.`:'There are not enough days for every topic, so the plan gives you the weak ones first.'}</p>${need<=6?`<div class="row"><button class="sec" data-pl="per" data-n="${need}">Change to ${need} a day</button></div>`:''}</div>`:''}
    <div>${P.subj.map(s=>{const[x,y]=planNum({subj:[s],cov:P.cov});return topicRow([SUBJ[s],y,x],1)}).join('')}</div>
    <h2 class="gap">Last 7 days</h2><div class="plwk">${wk.map(x=>{const l=P.log[x],f=l&&l[1]&&l[0]===l[1];return`<span class="${f?'on':l&&l[0]?'half':''}" aria-label="${niceD(x)}: ${l?`${l[0]} of ${l[1]} done`:'no plan'}"><b>${pd(x).toLocaleDateString('en-GB',{weekday:'short'}).slice(0,2)}</b>${l?`${l[0]}/${l[1]}`:'–'}</span>`}).join('')}</div>
    ${next.length?`<h2 class="gap">Coming up</h2><p class="soft">This changes as you improve. Topics you get wrong move up.</p><div>${next.map(([e,t])=>`<div class="tp plnext"><p><b>${niceD(e)}</b></p><ul>${t.filter(x=>x.k!=='th').map(x=>`<li>${x.k==='t'?`${esc(x.t)} <span class="soft">${SUBJ[x.s]}</span>`:x.k==='mock'?`Full mock exam <span class="soft">${SUBJ[x.s]}</span>`:x.k==='fix'?'Fix my mistakes':'Rest and get ready'}</li>`).join('')}</ul></div>`).join('')}</div>`:''}
    <div class="gap row"><button class="sec" data-pl="edit">Change my plan</button>${PQ?'':'<button class="sec" data-pl="ask">Remove it</button>'}</div>
    ${PQ?'<div class="work"><b>Remove your study plan? Your scores stay.</b><div class="row"><button class="pri" data-pl="drop">Remove</button><button class="sec" data-pl="keep">Keep it</button></div></div>':''}
  </div>${nav('')}`}
const newPF=()=>S.plan?{date:planLeft(S.plan)<2?'':S.plan.date,subj:[...S.plan.subj],per:S.plan.per,prog:S.plan.prog||''}:{date:'',subj:[...CORE],per:3,prog:S.prog||''};
const planKeep=()=>{const y=scrollY;render();scrollTo(0,y)};
function planAct(k,b){
  const P=S.plan,x=P?.td?.tasks[+b.closest('[data-j]')?.dataset.j];
  if(k==='new'||k==='edit'){PF=newPF();PQ=0;return go('plan')}
  if(k==='ask'||k==='keep'){PQ=k==='ask'?1:0;return planKeep()}
  if(k==='drop'){S.plan=null;PF=null;PQ=0;save();return go('home')}
  if(k==='save'){const f=PF,o=S.plan||{cov:{},log:{},mk:{},start:day()},left=gapD(day(),f.date);if(!(left>=2)||!f.subj.length)return;
    S.plan={...o,start:S.plan&&planLeft(S.plan)>0?o.start:day(),date:f.date,subj:[...f.subj].sort((a,b)=>(CORE.includes(b)-CORE.includes(a))),per:f.per,prog:f.prog,td:null};PF=null;save();return go('plan')}
  if(k==='per'){P.per=+b.dataset.n;P.td=P.td.tasks.some(t=>t.done)?P.td:null;save();return go('plan')}
  if(k==='more'){const cov={...P.cov};P.td.tasks.forEach(t=>{if(t.k==='t')cov[t.s+'|'+t.t]=day()});const i=gapD(P.start,day());let t=pickDay({...P,per:1},cov,i-i%7,99,day()).find(t=>t.k==='t');if(t){P.td.tasks.push(t);planLog();save()}return planKeep()}
  if(!x)return;if(x.s)S.subj=x.s;save();
  if(x.k==='t'){if(k==='ten')return start('practice',x.t);RV=x.t;return go('revise')}
  if(x.k==='th'){TQ=THEORY[x.s].findIndex(q=>thId(x.s,q)===x.id);TO={};return go('theory')}
  if(x.k==='fix'){S.subj=S.miss[0].s;save();return start('fix')}
  if(x.k==='mock'){FI=fullOn()?.s===x.s?'':x.s;return go('full')}}
/* ---------- report for a parent or teacher: made on the phone from saved work, printed or saved as PDF ---------- */
function repData(){
  const by=Object.keys(SUBJ).map(s=>{const t=topics(s).map(t=>[t,...rec(s,t)]).filter(x=>x[1]),n=t.reduce((a,x)=>a+x[1],0),ok=t.reduce((a,x)=>a+x[2],0),p=x=>x[2]/x[1];
    const th=THEORY[s].filter(q=>S.th[thId(s,q)]&&thGot(s,q));
    return{s,n,ok,seen:t.length,all:topics(s).length,good:t.filter(x=>x[1]>=5&&p(x)>=.7).sort((a,b)=>p(b)-p(a)||b[1]-a[1]).slice(0,3),weak:t.filter(x=>x[1]>=3&&p(x)<.6).sort((a,b)=>p(a)-p(b)||b[1]-a[1]).slice(0,3),tn:th.length,tg:th.reduce((a,q)=>a+thGot(s,q),0),tm:th.reduce((a,q)=>a+thMax(q),0)}}).filter(x=>x.n||x.tn).sort((a,b)=>CORE.includes(b.s)-CORE.includes(a.s)||b.n-a.n);
  const D=Object.entries(S.days).filter(([,v])=>v[0]),all=D.reduce((a,[,v])=>[a[0]+v[0],a[1]+v[1]],[0,0]),wk=Array.from({length:28},(_,i)=>plusD(day(),i-27)).map(d=>[d,(S.days[d]||[0])[0]]);
  return{by,all,days:D.length,first:D.map(x=>x[0]).sort()[0],wk,wd:wk.filter(x=>x[1]).length,k:streak()}}
const pcOf=(a,b)=>b?Math.round(a/b*100)+'%':'–',tpList=l=>l.length?l.map(x=>`${esc(x[0])} (${pcOf(x[2],x[1])})`).join(', '):'–';
function repText(){const r=repData(),w=S.who||{};return`WASSCE Sprint study report${w.n?`\n${w.n}`:''}${w.f||w.sc?`\n${[w.f,w.sc].filter(Boolean).join(', ')}`:''}\n${niceD(day(),1)}\n\nQuestions answered: ${r.all[0]}\nCorrect: ${pcOf(r.all[1],r.all[0])}\nDays studied in the last 4 weeks: ${r.wd} of 28\n${r.by.slice(0,10).map(x=>`\n${SUBJ[x.s]}: ${x.n?`${pcOf(x.ok,x.n)} of ${x.n} questions`:'theory only'}${x.weak.length?`\n   To work on: ${x.weak.map(t=>t[0]).join(', ')}`:''}`).join('')}${S.mocks.some(m=>m.full)?`\n\nFull mock exams\n${S.mocks.filter(m=>m.full).slice(0,5).map(m=>`${SUBJ[m.s]}: ${m.ok}% (${niceD(m.d)})`).join('\n')}`:''}\n\nMade by the student’s own app. It is not a WAEC result.`}
function reportView(){
  const r=repData(),w=S.who||{},P=S.plan,l=P?planLeft(P):0,ms=S.mocks.slice(0,10),empty=!r.all[0]&&!r.by.length;
  const inp=(k,t,v,p)=>`<label class="pickt">${t}<input data-who="${k}" maxlength="50" autocomplete="off" value="${esc(v||'')}" placeholder="${p}"></label>`;
  return`<header class="hero noprint"><div class="wrap narrow col"><div class="row sp" style="flex-wrap:nowrap"><h1>Study report</h1><button class="sec" style="flex:none" data-go="progress">Back</button></div><p class="soft">For a parent, a guardian or a teacher.</p></div></header>
  <div class="wrap narrow col has-nav">${empty?'<p>There is nothing to report yet. Answer some questions first, then come back.</p><div><button class="pri" data-go="home">Choose a subject</button></div>':`
    <div class="noprint col"><p class="soft">Your name is optional. It stays on this phone and goes only on your report.</p>${inp('n','Your name',w.n,'For example: Ama Mensah')}${inp('f','Class or form',w.f,'For example: Form 3 Science 1')}${inp('sc','School',w.sc,'')}
      <div class="row"><button class="pri" data-act="rprint">Print or save as PDF</button><a class="b sec" id="repwa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(repText())}">Send on WhatsApp</a></div><p class="soft" id="rephint">To save a PDF, choose “Save as PDF” as the printer.</p></div>
    <article class="rep"><div class="rephead"><div><b>WASSCE Sprint</b><h2>Study report</h2></div><p>${niceD(day(),1)}</p></div>
      <p class="repwho"><b id="repn">${esc(w.n||'')}</b><span id="repc">${esc([w.f,w.sc].filter(Boolean).join(', '))}</span></p>
      <div class="repbig">${[[r.all[0].toLocaleString('en-GB'),'questions answered'],[pcOf(r.all[1],r.all[0]),'correct'],[r.days,r.days===1?'day studied':'days studied'],[`${r.wd} of 28`,'days in the last 4 weeks']].map(([n,t])=>`<div><b>${n}</b>${t}</div>`).join('')}</div>
      <h3>The last 4 weeks</h3><div class="repwk" role="img" aria-label="Studied on ${r.wd} of the last 28 days">${r.wk.map(([d,n])=>`<span class="${n>=20?'c3':n>=10?'c2':n?'c1':''}"><small>${pd(d).getDate()}</small>${n||'–'}</span>`).join('')}</div><p class="repnote">Each box is one day, with the number of questions answered. The goal is 20 a day.</p>
      <h3>Subjects</h3>${r.by.map(x=>`<section class="repsub"><div><b>${SUBJ[x.s]}</b><span>${x.n?`${x.n} questions, <b>${pcOf(x.ok,x.n)}</b> correct`:'No objective questions yet'}</span></div><p>Topics tried: ${x.seen} of ${x.all}${x.tn?`. Theory: ${x.tg} of ${x.tm} marks in ${x.tn} question${x.tn>1?'s':''}, marked by the student`:''}</p>${x.good.length?`<p><b>Strong:</b> ${tpList(x.good)}</p>`:''}${x.weak.length?`<p><b>Needs work:</b> ${tpList(x.weak)}</p>`:''}</section>`).join('')}
      ${ms.length?`<h3>Tests and mock exams</h3><table><thead><tr><th>Date</th><th>Subject</th><th>Type</th><th>Score</th></tr></thead><tbody>${ms.map(m=>`<tr><td>${niceD(m.d)}</td><td>${SUBJ[m.s]}</td><td>${m.full?'Full mock':'Objective'}</td><td><b>${m.full?m.ok+'%':pcOf(m.ok,m.n)}</b></td></tr>`).join('')}</tbody></table>`:''}
      ${P&&l>0?`<h3>Study plan</h3><p>First paper: ${niceD(P.date,1)}, in ${l} day${l>1?'s':''}. Topics covered: ${planNum(P).join(' of ')}.</p>`:''}
      <div class="repsign"><p>Comment</p><i></i><i></i><div><span>Teacher or parent</span><span>Date</span></div></div>
      <p class="repnote">This report comes from the student’s own work in the WASSCE Sprint app${r.first?` since ${niceD(r.first,1)}`:''}. Theory answers are marked by the student. It is a guide for study, not a WAEC result. WASSCE Sprint was created by Chimsi Badimsuglo Emmanuel.</p></article>`}
  </div>${nav('')}`}
FACT.rprint=()=>{const t=document.title,n=(S.who?.n||'').replace(/[^\p{L}\p{N} -]/gu,'').trim();document.title=`WASSCE Sprint report ${n?n+' ':''}${day()}`;
  let done=0;addEventListener('beforeprint',()=>done=1,{once:true});try{print()}catch{}setTimeout(()=>{document.title=t;if(!done){const h=document.getElementById('rephint');if(h)h.textContent='This browser cannot print. Open the app in Chrome or Safari, or send the report on WhatsApp.'}},900)};
const V={
report:reportView,
plan:planView,
full:fullView,
paper:paperView,
type:typeView,
check:checkView,
home(){
  const d=S.days[day()]||[0,0],k=streak(),x=S.sess,F=x?null:fullOn();
  const cells=Array.from({length:20},(_,i)=>`<div>${i+1}${[0,1,2,3].map(j=>`<i class="${i<d[0]&&j===(i*7+3)%4?'on':''}"></i>`).join('')}</div>`).join('');
  return`<header class="hero home"><div class="wrap">
    <div class="col">${brand}<h1>Prepare for the WASSCE, one sheet a day.</h1>
      <p>Practice, mock exams and worked answers for every SHS course in Ghana. It works without data.</p>
      <div class="row">${x?`<button class="pri" data-go="quiz">Continue ${SUBJ[x.s]}</button><button class="sec" data-act="drop">Remove it</button>`:F?`<button class="pri" data-go="full">Continue ${SUBJ[F.s]}</button><button class="sec" data-act="fdrop">Remove it</button>`:`<button class="pri" data-start="practice">Practise ${SUBJ[S.subj]}</button><button class="sec" data-help="open">Ask the assistant</button>`}</div></div>
    <div class="sheet" role="img" aria-label="${Math.min(20,d[0])} of 20 questions done today"><p><span>Today’s sheet</span><span>${d[0]>=20?`Done: ${d[0]}`:`${d[0]} of 20`}${k>1?`, day ${k}`:''}</span></p>${cells}</div>
  </div></header>
  <div class="facts"><div class="wrap"><span><b>${Object.keys(SUBJ).length}</b>subjects</span><span><b>${WRITTEN.toLocaleString('en-GB')}+</b>questions</span><span><b>${YEARS}</b>WAEC papers linked</span></div></div>
  <div class="wrap col has-nav">
    ${x||F?`<p class="soft">You did not finish your ${F||x.full?'full mock exam':x.mode==='mock'?'objective test':'practice'} in ${SUBJ[(x||F).s]}.</p>`:''}
    <div>${planCard()}</div>
    <div><h2>Core subjects</h2><p class="soft">Every student takes these four.</p></div>
    <div class="subs core">${CORE.map(chip).join('')}</div>
    <div class="gap"><h2>Courses and electives</h2><p class="soft">Tap your course to see its electives.</p></div>
    <div class="courses">${Object.entries(PROG).map(([id,[n,e,soon]])=>{const on=id===S.prog;return`<div class="course"><button data-prog="${id}" aria-expanded="${on}"><span>${n}<small>${e.length} electives</small></span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 7l6 6 6-6"/></svg></button>${on?`<div><div class="subs">${e.map(chip).join('')}</div>${soon?`<p class="soft">Coming later: ${soon}.</p>`:''}</div>`:''}</div>`}).join('')}</div>
    <p class="gap by">Created by <b>Chimsi Badimsuglo Emmanuel</b><br><span class="soft">Jawani, North East Region, Ghana</span></p>
    <p class="soft">Practice questions written for WASSCE students. Not an official WAEC app. <button class="sec" data-go="about" style="margin-left:6px">About this app</button></p>
  </div>${nav('home')}`},
subject(){
  const s=S.subj,has=topics(s),n=S.miss.filter(q=>q.s===s).length;
  const weak=has.map(t=>[t,...rec(s,t)]).filter(t=>t[1]>=3&&t[2]/t[1]<.7).sort((a,b)=>a[2]/a[1]-b[2]/b[1]).slice(0,3);
  return`<header class="hero"><div class="wrap col"><div class="row sp" style="flex-wrap:nowrap"><h1>${SUBJ[s]}</h1><button class="sec" data-go="home">Home</button></div><p class="soft">${CORE.includes(s)?'Core subject':'Elective'}, ${Object.keys(OUTLINE[s]).length} topics</p></div></header>
  <div class="wrap col has-nav">
    <div class="modes">
      <button class="pri" data-start="practice"><b>Practise 10</b><span>See the working after each answer</span></button>
      ${cards(s).length>9||NOTES[s]?`<button data-revise=""><b>Revise key points</b><span>${NOTES[s]?`Rules, examples and ${cards(s).length} cards`:`${cards(s).length} cards. Read, remember, then tap to check.`}</span></button>`:''}
      <button data-start="mock"><b>Objective test</b><span>${MOCK[s][0]} questions, ${MOCK[s][1]} minutes</span></button>
      <button data-theory=""><b>Theory practice</b><span>${THEORY[s].length} written questions with model answers</span></button>
      ${(F=>F?`<button data-go="full"><b>Full mock exam</b><span>Continue: ${F.step==='mark'?'mark your theory answers':'Part 2, theory'}</span></button>`:`<button data-full="${s}"><b>Full mock exam</b><span>${(m=>m?`Your last score was ${m.ok}%`:'Objective and theory, with one final score')(S.mocks.find(m=>m.full&&m.s===s))}</span></button>`)(fullOn()?.s===s?S.full:null)}
      <button data-start="sprint"><b>90-second sprint</b><span>${S.best[s]?`Your best is ${S.best[s]} correct`:'How many can you get?'}</span></button>
      ${TYSUB.includes(s)?`<button data-ty="open"><b>Typing speed test</b><span>${tyBest()?`Your best is ${tyBest()} words per minute`:'1, 3 or 5 minutes'}</span></button>`:''}
      <button data-start="fix" ${n?'':'disabled'}><b>Fix my mistakes</b><span>${n?`${n} to get right`:'Nothing to fix yet'}</span></button>
    </div>
    ${CUR[s]?`<button class="topic plcard" data-go="cur"><span>New SHS curriculum<small>See each part of the new curriculum and practise it</small></span><span class="soft">Open</span></button>`:''}
    ${weak.length?`<h2 class="gap">Work on these</h2><div>${weak.map(t=>topicRow(t)).join('')}</div>`:''}
    <div class="gap"><h2>Topics</h2><p class="soft">Follows the WASSCE syllabus${CUR[s]?' and the new SHS curriculum':''}. Tap a topic to practise it.</p></div>
    <div>${Object.entries(OUTLINE[s]).map(([t,sub])=>topicRow([t,...rec(s,t)],!has.includes(t),sub)).join('')}</div>
    ${papers(s)}
  </div>${nav('')}`},
cur(){
  const s=CUR[S.subj]?S.subj:'maths',rows=CUR[s],used=new Set(rows.flatMap(r=>r[4])),rest=topics(s).filter(t=>!used.has(t));let last='';
  const bt=t=>{const m=t.match(/^@(\w+)\/(.*)/);return m?`<button data-ts="${m[1]}" data-topic="${esc(m[2])}">${esc(m[2])}</button>`:`<button data-topic="${esc(t)}">${esc(t)}</button>`};
  return`<header class="hero"><div class="wrap narrow col"><div class="row sp" style="flex-wrap:nowrap"><h1>New SHS curriculum</h1><button class="sec" data-go="subject">Back</button></div><p class="soft">${CURN[s]}, SHS 1 to 3</p></div></header>
  <div class="wrap narrow col has-nav cur">
    <p>Here are the parts of the new ${CURN[s]} curriculum. Tap a topic to practise it.</p>
    ${s==='emaths'?'<p class="soft">In the new curriculum, Elective Maths is called Additional Mathematics.</p>':s==='costing'?'<p class="soft">In the new curriculum, Cost Accounting is not a subject of its own. It is a part of Accounting.</p>':''}
    ${rows.map(r=>{const h=r[0]!==last?`<h2 class="gap">${esc(last=r[0])}</h2>`:'';return`${h}<div class="cpart"><p><b>${esc(r[1])}</b> <span class="soft">SHS ${r[2]}</span></p><p>${esc(r[3])}.</p><div class="ctop">${r[4].map(bt).join('')}</div>${r[5]?`<p class="soft">${esc(r[5])}</p>`:''}</div>`}).join('')}
    ${rest.length?`<h2 class="gap">Other topics</h2><div class="cpart"><p>These are in the WASSCE syllabus, but we did not find them as a part of the new curriculum. Ask your teacher if your school will be examined on them.</p><div class="ctop">${rest.map(bt).join('')}</div></div>`:''}
    <p class="soft gap">Matched by us from the curriculum of the National Council for Curriculum and Assessment (NaCCA), September 2023. NaCCA has not checked or approved this list. <a href="https://curriculumresources.edu.gh" target="_blank" rel="noopener">Read the official curriculum</a></p>
  </div>${nav('')}`},
revise(){
  const s=S.subj,all=cards(s),ts=Object.keys(OUTLINE[s]).filter(t=>all.some(x=>x[0]===t)||NOTES[s]?.[t]);
  const t=ts.includes(RV)?RV:ts[0],list=all.filter(x=>x[0]===t),sub=OUTLINE[s][t],nx=ts[ts.indexOf(t)+1];
  return`<header class="hero"><div class="wrap narrow col"><div class="row sp" style="flex-wrap:nowrap"><h1>Revise</h1><button class="sec" data-go="subject">Back</button></div><p class="soft">${SUBJ[s]}. Say the answer first, then tap the card.</p></div></header>
  <div class="wrap narrow col has-nav">
    <label class="pickt">Topic<select id="rvt">${ts.map(x=>`<option ${x===t?'selected':''}>${esc(x)}</option>`).join('')}</select></label>
    ${sub?`<p class="soft">${esc(sub)}</p>`:''}
    ${NOTES[s]?.[t]?`<div class="rule"><p><b>Rules to know</b></p><ul>${NOTES[s][t].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
    ${GENS[s][t]?`<div id="ex">${example(s,t)}</div>`:''}
    <div class="cards">${list.map(x=>`<details class="kc"><summary>${esc(x[1])}</summary><p><b>${esc(x[2])}</b></p><p>${esc(x[6])}</p></details>`).join('')}</div>
    <div class="row"><button class="pri" data-topic="${esc(t)}">Practise this topic</button>${nx?`<button class="sec" data-revise="${esc(nx)}">Next topic</button>`:''}</div>
  </div>${nav('')}`},
theory(){
  const s=S.subj,list=THEORY[s],q=list[TQ];
  if(!q)return`<header class="hero"><div class="wrap narrow col"><div class="row sp" style="flex-wrap:nowrap"><h1>Theory practice</h1><button class="sec" data-go="subject">Back</button></div><p class="soft">${SUBJ[s]}. Write your answer on paper, then mark it yourself.</p></div></header>
  <div class="wrap narrow col has-nav"><div class="cards">${list.map((x,i)=>{const d=S.th[thId(s,x)];return`<button class="tq" data-theory="${i}"><b>${esc(x[0])}</b><span>${esc(x[1].length>120?x[1].slice(0,117).replace(/\s\S*$/,'')+' …':x[1])}</span><small>${d?thScore(s,x):`${thMax(x)} marks`}</small></button>`}).join('')}</div>
  <p class="soft">These questions were written for this app. They are not WAEC past questions. For real theory papers, open Past papers.</p></div>${nav('')}`;
  const m=S.th[thId(s,q)]||{},all=q[2].every((_,i)=>TO[i]);
  return`<header class="hero"><div class="wrap narrow col"><div class="row sp" style="flex-wrap:nowrap"><h1>${esc(q[0])}</h1><button class="sec" data-theory="">Back</button></div><p class="soft">${SUBJ[s]}, question ${TQ+1} of ${list.length}, ${thMax(q)} marks</p></div></header>
  <div class="wrap narrow col has-nav"><p class="q${s==='arabic'?' ar':''}" style="font-size:20px">${esc(q[1]).replace(/\n(.+)$/,'<span class="pas" dir="rtl" lang="ar" style="margin:10px 0 0">$1</span>')}</p>
    ${q[2].map((p,i)=>`<div class="col tp"><p><b>${q[2].length>1?`(${abc(i)}) `:''}${esc(p[0])}</b> <span class="soft">[${p[1].reduce((n,x)=>n+x[1],0)} mark${p[1].reduce((n,x)=>n+x[1],0)>1?'s':''}]</span></p>
      ${TO[i]?`<div class="rule"><p class="soft">Tick each point that is in your answer.</p>${p[1].map((x,j)=>`<label class="tick"><input type="checkbox" data-tick="${i}.${j}" ${m[i+'.'+j]?'checked':''}><span>${esc(x[0])}</span><b>${x[1]}</b></label>`).join('')}</div>`:`<button class="sec" data-show="${i}">I have written it. Show the answer</button>`}</div>`).join('')}
    ${all?`<div class="work" role="status"><b id="thn">${thScore(s,q)}</b><p>Be honest with yourself. Your own words are fine if the meaning is the same.</p></div>`:'<p class="soft">Write your answer on paper before you open the model answer.</p>'}
    <div class="row">${TQ+1<list.length?`<button class="${all?'pri':'sec'}" data-theory="${TQ+1}">Next question</button>`:''}<button class="sec" data-theory="">All questions</button></div>
  </div>${nav('')}`},
papers(){return`<header class="hero"><div class="wrap col"><h1>Past papers</h1><p class="soft">Real WASSCE papers by year, on WAEC’s own free site.</p></div></header>
  <div class="wrap col has-nav"><p>Choose a subject, then a year.</p><div class="subs">${Object.keys(SUBJ).filter(s=>PAPERS[s]).map(s=>{const y=PAPERS[s][1].split(' ').map(v=>v.slice(0,4));return`<button class="sub" data-papers="${s}"><span class="mono" aria-hidden="true">${MONO[s]}</span><span>${SUBJ[s]}<br><small>${y.length} papers, ${y.at(-1)} to ${y[0]}</small></span></button>`}).join('')}</div>
  <p class="soft">Integrated Science, Social Studies, Cost Accounting, Business Management, Crop Husbandry, Forestry, West African Traditional Religion, Asante Twi, Fante and most of the Visual Arts electives are not on that site. <a class="b sec" target="_blank" rel="noopener" href="${GHREPORT}">WAEC Ghana examiners’ reports</a></p></div>${nav('papers')}`},
about(){return`<header class="hero"><div class="wrap col"><div class="row sp" style="flex-wrap:nowrap"><h1>About WASSCE Sprint</h1><button class="sec" data-go="home">Home</button></div><p class="soft">A revision app for senior high school students in Ghana.</p></div></header>
  <div class="wrap narrow has-nav kv">
    <div class="rule"><p class="soft">Created by</p><h2>Chimsi Badimsuglo Emmanuel</h2><p>Emmanuel is a young developer from Jawani in the North East Region of Ghana. He sat the WASSCE in 2022. He started WASSCE Sprint so that every student can revise on an ordinary phone, even without data.</p></div>
    <p><b>What it covers.</b> The 4 core subjects and ${Object.keys(SUBJ).length-4} electives, across all 7 SHS courses. ${Object.values(OUTLINE).reduce((a,o)=>a+Object.keys(o).length,0)} topics follow the published WASSCE syllabuses. The four core subjects, Physics, Chemistry, Biology, Elective Maths, Accounting, Costing, Economics, Business Management, Government, Geography, History, Literature, CRS and IRS are also matched to the new SHS curriculum.</p>
    <p><b>Who can use it.</b> Any student with a phone and a browser. There is no sign-up, and after the first visit it works without data.</p>
    <p><b>How it teaches.</b> Every question has a worked answer. The study assistant gives hints, explains answers and finds similar questions. Topics a student gets wrong come up more often.</p>
    <p><b>Privacy.</b> Progress stays on the student’s own phone. The app does not collect names, numbers or results. If a student types a name for a study report, it stays on the phone too.</p>
    <p><b>Questions.</b> They were prepared for this app with the help of AI tools and are not WAEC past questions. Teachers have not checked them all yet, so tell your teacher if an answer looks wrong. Past papers open on WAEC’s own website.</p>
    <p><b>Found a mistake?</b> Tap “Report a mistake” under the answer and send the message to the person who shared the app with you.</p>
    <p><b>Are you a teacher?</b> You can check every question and answer in your subject and send back the ones that need fixing.<br><button class="pri" data-go="check" style="margin-top:10px">Check the answers</button></p>
    <p class="soft">WASSCE Sprint is independent. It is not run or approved by WAEC or the Ghana Education Service.</p>
  </div>${nav('')}`},
quiz(){
  const x=S.sess;if(!x)return V.home();
  const q=x.qs[x.i],a=x.ans[x.i],learn=x.mode==='practice'||x.mode==='fix',show=learn&&a!==null,left=x.ans.filter(v=>v===null).length;
  return`<div class="top"><div class="wrap narrow row sp">
    <span><b>${SUBJ[x.s]}</b><br><span class="soft">${x.mode==='sprint'?`${x.ans.filter((v,i)=>v===x.qs[i].c).length} correct`:`Question ${x.i+1} of ${x.qs.length}`}</span></span>
    ${x.end?'<b id="clock" style="font-size:24px;font-variant-numeric:tabular-nums"></b>':''}
    <button class="sec" data-act="leave">Leave</button>
    <span class="bar w" style="flex-basis:100%"><u style="width:${(x.i+(a!==null?1:0))/x.qs.length*100}%"></u></span></div></div>
  <div class="wrap narrow col">
    ${x.mode==='mock'?'':`<span class="soft">${esc(q.t)}</span>`}
    <p class="q${x.s==='arabic'?' ar':''}">${esc(q.q).replace(/^(.+)\n/,'<span class="pas" dir="rtl" lang="ar">$1</span>')}</p>${pic(q)}
    <div class="opts">${q.o.map((o,i)=>{const good=show&&i===q.c,bad=show&&i===a&&i!==q.c;return`<button class="opt ${i===a?'sel':''} ${good?'good':''} ${bad?'bad':''}" data-pick="${i}" ${show?'disabled':''}><em>${L[i]}</em><span>${esc(o)}${good?'<small>Correct answer</small>':bad?'<small>Your answer</small>':''}</span></button>`}).join('')}</div>
    ${show?`<div class="work" role="status"><b>${a===q.c?'Correct!':'Not this time.'}</b>${work(q)}</div>`:''}
    <div class="row">${show?`<button class="pri" data-act="next">${x.i+1===x.qs.length?'See my score':'Next question'}</button>`:''}${learn?askBtn('quiz',show?'Explain more':'Help me with this'):''}${show?report(q):''}</div>
    ${x.mode==='mock'?`<div class="row sp"><button class="sec" data-act="prev" ${x.i?'':'disabled style="opacity:.4"'}>Back</button>${x.i+1<x.qs.length?'<button class="pri" data-act="next">Next</button>':''}</div>
      <h2 class="gap">Answer sheet</h2>
      <div class="nums">${x.qs.map((_,i)=>`<button data-jump="${i}" class="${x.ans[i]!==null?'on':''} ${i===x.i?'cur':''}" aria-label="Question ${i+1}${x.ans[i]!==null?', answered':''}">${i+1}</button>`).join('')}</div>
      ${ask?`<div class="work"><b>${left?`${left} question${left>1?'s are':' is'} not answered.`:'All questions are answered.'} Hand in your paper?</b><div class="row"><button class="pri" data-act="submit">Hand in</button><button class="sec" data-act="keep">Keep working</button></div></div>`:'<button class="sec" data-act="ask">Hand in my paper</button>'}`:''}
  </div>`},
result(){
  const x=S.last;if(!x)return V.home();
  const n=x.qs.length,ok=x.qs.filter((q,i)=>x.ans[i]===q.c).length,p=n?Math.round(ok/n*100):0,by={};
  x.qs.forEach((q,i)=>{const b=by[q.t]=by[q.t]||[0,0];b[0]++;if(x.ans[i]===q.c)b[1]++});
  const wrong=x.qs.map((q,i)=>[q,x.ans[i],i]).filter(([q,a])=>a!==q.c);
  const msg=`I got ${ok} out of ${n} in ${SUBJ[x.s]} on WASSCE Sprint. Can you beat me? https://emmanuelchimsi4-jpg.github.io/wassce-sprint/`;
  return`<header class="hero"><div class="wrap narrow col">
    <span>${SUBJ[x.s]}${x.topic?', '+esc(x.topic):''}</span>
    <div class="big">${ok} / ${n}</div>
    <h2>${x.mode==='mock'?`${p}%. That is about grade ${grade(p)}.`:x.mode==='sprint'?(x.record?'Your best sprint so far!':`Your best is ${S.best[x.s]||0}.`):p>=80?'Very good work.':p>=50?'Good. Read the working below and try again.':'Read the working below, then try again.'}</h2>
    ${x.mode==='mock'?'<p class="soft">This is only an estimate. WAEC sets the real grade limits.</p>':''}
    <div class="row">${S.plan&&planLeft(S.plan)>0?'<button class="pri" data-go="plan">Back to my plan</button>':''}<button class="${S.plan&&planLeft(S.plan)>0?'sec':'pri'}" data-again="${x.mode}">Go again</button><button class="sec" data-go="subject">${SUBJ[x.s]}</button><button class="sec" data-go="home">Home</button><a class="b sec" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg)}">Challenge a friend on WhatsApp</a></div>
  </div></header>
  <div class="wrap narrow col">
    ${x.mode==='mock'?`<h2>By topic</h2><div>${Object.entries(by).sort((a,b)=>a[1][1]/a[1][0]-b[1][1]/b[1][0]).map(([t,b])=>topicRow([t,...b],1)).join('')}</div>`:''}
    <h2>${wrong.length?'Questions to look at again':'You got every question right.'}</h2>
    ${wrongList(x)}
  </div>`},
progress(){
  const all=Object.values(S.days).reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0]),k=streak();
  return`<header class="hero"><div class="wrap col"><h1>My progress</h1>
    <div class="row" style="gap:32px">${[[all[0],'questions done'],[(all[0]?Math.round(all[1]/all[0]*100):0)+'%','correct'],[k,k===1?'day in a row':'days in a row']].map(([n,t])=>`<span><b class="big" style="font-size:44px">${n}</b><br>${t}</span>`).join('')}</div></div></header>
  <div class="wrap narrow col has-nav">
    <div><button class="topic plcard" data-go="report"><span>Report for a parent or teacher<small>Scores, strong and weak topics, and days studied. Print it or send it.</small></span><span class="soft">Open</span></button></div>
    ${S.mocks.length?`<h2>Tests and mock exams</h2><div>${S.mocks.slice(0,8).map(m=>topicRow([`${m.full?'Full mock: ':''}${SUBJ[m.s]}, ${m.d}`,m.n,m.ok],1)).join('')}</div>`:''}
    ${Object.keys(SUBJ).filter(s=>CORE.includes(s)||Object.keys(S.hist).some(k=>k.startsWith(s+'|'))).map(s=>{const t=topics(s).map(t=>[t,...rec(s,t)]).filter(t=>t[1]).sort((a,b)=>a[2]/a[1]-b[2]/b[1]);return`<h2 class="gap">${SUBJ[s]}</h2>${t.length?`<div>${t.map(r=>topicRow(r,1)).join('')}</div>`:'<p class="soft">Answer some questions to see your topics here.</p>'}`}).join('')}
    <p class="soft gap">Your progress is saved on this phone only.</p>
    ${ask?'<div class="work"><b>Delete all your progress on this phone?</b><div class="row"><button class="pri" data-act="wipe">Delete</button><button class="sec" data-act="keep">Keep it</button></div></div>':'<div><button class="sec" data-act="ask">Start afresh</button></div>'}
  </div>${nav('progress')}`}
};
function render(){
  clearInterval(tick);if(view!=='type')TY.t0=0;document.body.classList.remove('typing');app.innerHTML=V[view]();document.body.classList.toggle('full',view==='paper');if(view==='paper')paperPlace();
  const x=S.sess,c=document.getElementById('clock');
  const run=(end,over)=>{const f=()=>{const s=Math.max(0,Math.ceil((end-Date.now())/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60);if(c)c.textContent=`${h?h+':'+String(m).padStart(2,'0'):m}:${String(s%60).padStart(2,'0')}`;if(!s){clearInterval(tick);over()}};tick=setInterval(f,500);f()};
  if(view==='full'&&!FI&&S.full?.step==='write')run(S.full.end,()=>{FT=1;FACT.fpens()});
  if(view==='quiz'&&x?.end)run(x.end,finish);
}

/* ---------- study assistant ----------
   It answers from this app's own questions, so it works without data and never invents an answer.
   Opened inside Claude, it can also pass a question to Claude. */
const H={el:document.getElementById('helper'),q:null,done:false,log:[],busy:false};
let claudeAsk=null;try{self.claude?.use?.('sample').then(x=>{claudeAsk=x;if(H.el.open)drawHelp()}).catch(()=>{})}catch{}
const FACTS=Object.entries(BANK).flatMap(([s,b])=>b.map(x=>({s,x})));
const STOP=new Set('the a an of is are was were be to in on at for and or by with from as it its this that these those which what who whom whose when where why how does do did can could will would should has have had not no most more than then i me my you your we they he she his her tell explain mean means meaning define give name find please about called following know want need help list state mention describe say show kindly us also there been being beings human humans very difference diffrence diference between different compare versus vs example word name thing many much used use important importance keep give giving happen happens cause causes calculate calculating formula'.split(' '));
const IRR={leaves:'leaf',leave:'leaf',lives:'life',knives:'knife',wives:'wife',feet:'foot',teeth:'tooth',men:'man',women:'woman',children:'child',mice:'mouse',colour:'color',colours:'color',won:'win',led:'lead',wrote:'write',written:'write',went:'go',made:'make',making:'make',began:'begin',founder:'found',founded:'found'},ORIG={};
// calculate, calculated and calculating are treated as one word
const stem=w=>{let k=IRR[w];if(!k){k=w.length>4?w.replace(/(ies|es|s)$/,m=>m==='ies'?'y':''):w;const m=k.match(/^(.*[aeiouy].*?)(ing|ed)$/);if(m&&m[1].length>3)k=m[1].replace(/([bdgmnprt])\1$/,'$1');if(k.length>4)k=k.replace(/e$/,'')}if(!ORIG[k]||w.length<ORIG[k].length)ORIG[k]=w;return k};
const words=t=>(t.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,'').replace(/ɛ/g,'e').replace(/ɔ/g,'o').replace(/[’']s\b/g,'').match(/[\p{L}\p{N}]+/gu)||[]).filter(w=>!STOP.has(w)&&(w.length>1||/\d/.test(w))).map(stem);
const DF={};FACTS.forEach(f=>{f.k=new Set(words(f.x[1]+' '+f.x[2]));f.a=new Set(words(f.x[2]));f.w=new Set(words(f.x[6]));f.q=[...new Set(words(f.x[1]))].sort().join(' ');for(const w of new Set([...f.k,...f.w]))DF[w]=(DF[w]||0)+1});
const idf=w=>Math.log(1+FACTS.length/(DF[w]||.5));
// words of the subject and topic names, so "plurals in twi" finds the Twi topic on plurals
const SW={},TW=[];for(const s in SUBJ){SW[s]=new Set(words(SUBJ[s]+(s==='twi'?' akan':'')));
  for(const t in OUTLINE[s]){const n=new Set(words(t)),k=new Set([...n,...words(OUTLINE[s][t])]);TW.push({s,t,n,k,r:new Set(words((NOTES[s]?.[t]||[]).join(' ')))})}}
FACTS.forEach(f=>{f.n=new Set([...SW[f.s],...words(f.x[0])])});
const VOCAB=Object.keys(DF).filter(w=>w.length>4&&/^[a-z]+$/.test(w)),FIXED={};
// spelling: the commonest known word that is one or two letters away
function near(a,b,max){if(Math.abs(a.length-b.length)>max)return 9;let p=Array.from({length:b.length+1},(_,i)=>i),pp;for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],pp[j-2]+1)}pp=p;p=c}return p[b.length]}
function spell(w){
  if(DF[w]||w.length<5||!/^[a-z]+$/.test(w)||TW.some(x=>x.k.has(w)))return w;
  if(w in FIXED)return FIXED[w];let best=w,bs=9;const max=w.length>7?2:1;
  for(const v of VOCAB){if(v[0]!==w[0])continue;const d=near(w,v,max);if(d<=max){const sc=d-Math.min(.5,DF[v]/200);if(sc<bs){bs=sc;best=v}}}
  return FIXED[w]=best}
function lookup(text,s){
  const raw=[...new Set(words(text))].map(spell),ws=[...new Set(raw)];if(!ws.length)return[];
  // Language facts come second unless the student is in that subject, names it, or uses its letters
  const LANG={twi:/twi|akan|asante|[ɛɔ]/i,fante:/fant[ei]|mfantse|[ɛɔ]/i,french:/french|[éèàçêù]/i,arabic:/arab|[\u0600-\u06ff]/i},other=k=>LANG[k]&&s!==k&&!LANG[k].test(text);
  // a subject named in the question, as in "a verb in English"
  const said=Object.keys(SW).filter(k=>[...SW[k]].every(w=>ws.includes(w))&&ws.length>SW[k].size),bare=said.length?ws.filter(w=>!said.some(k=>SW[k].has(w))):ws;
  const qs=[...bare].sort().join(' '),long=ws.length>3;
  // in a long question, words the app has never seen count for less
  const wt=w=>DF[w]?idf(w):long?2.5:idf(w),max=ws.reduce((a,w)=>a+wt(w),0);
  return FACTS.map(f=>{let v=0,hit=0;for(const w of ws){const x=f.a.has(w)?1.15:f.k.has(w)?1:f.n.has(w)?.8:f.w.has(w)?.55:0;v+=wt(w)*x;if(x>.8)hit++}
    const size=f.q?f.q.split(' ').length:1;
    return{f,hit,b:v/max,v:v/max+(f.s===s?.04:0)+(f.q===qs?.3:other(f.s)?-.2:0)+(said.includes(f.s)?.15:0)+.12*Math.min(1,hit/size)}}).filter(r=>r.hit&&r.b>=(long?.44:.48)&&r.v>=.46).sort((a,b)=>b.v-a.v).slice(0,3);
}
// the topic whose name and rules fit the question best
function topicOf(text,s){
  const ws=[...new Set(words(text))].map(spell);if(!ws.length)return null;
  const said=Object.keys(SW).filter(k=>[...SW[k]].every(w=>ws.includes(w))),wt=w=>DF[w]||ws.length<4?idf(w):3,max=ws.reduce((a,w)=>a+wt(w),0);
  const r=TW.map(x=>{let v=0,n=0;for(const w of ws){const h=x.n.has(w)?1.1:x.k.has(w)?1:SW[x.s].has(w)?.8:x.r.has(w)?.6:0;v+=wt(w)*h;if(x.n.has(w))n++}
    return{s:x.s,t:x.t,n,full:n>1&&n===x.n.size&&n===ws.length,v:v/max+(x.s===s?.05:0)+(said.includes(x.s)?.2:0)+(n&&n===x.n.size&&(n>1||n===ws.length)?.2:0)}}).sort((a,b)=>b.v-a.v)[0];
  return r&&r.v>=.55?r:null}
// sums the assistant can work out: 15% of 200, 3/4 + 1/2, 2x + 3 = 11
function sum(t){
  const n=x=>String(+x.toFixed(6)).replace('-','−');let m;
  if((m=t.match(/\b(mean|average|median|mode|range)\b(?=[^\d]*[\d.\s,;-]+(?:and\s*-?[\d.]+)?[?.]*\s*$)/i))&&(t.match(/-?\d+(\.\d+)?/g)||[]).length>2){
    const a=t.match(/-?\d+(\.\d+)?/g).map(Number),o=[...a].sort((x,y)=>x-y),k=m[1].toLowerCase(),T=a.reduce((x,y)=>x+y,0),L=o.length;
    if(k==='mean'||k==='average')return[`Add them: ${a.map(n).join(' + ')} = ${n(T)}`,`Divide by how many there are: ${n(T)} ÷ ${L} = ${n(+(T/L).toFixed(3))}`];
    if(k==='range')return[`Largest − smallest: ${n(o[L-1])} − ${n(o[0])} = ${n(o[L-1]-o[0])}`];
    if(k==='median')return[`Put them in order: ${o.map(n).join(', ')}`,L%2?`The middle one is ${n(o[(L-1)/2])}`:`The two middle ones are ${n(o[L/2-1])} and ${n(o[L/2])}. Median = (${n(o[L/2-1])} + ${n(o[L/2])}) ÷ 2 = ${n((o[L/2-1]+o[L/2])/2)}`];
    const c={};o.forEach(x=>c[x]=(c[x]||0)+1);const b=Math.max(...Object.values(c)),z=[...new Set(o)].filter(x=>c[x]===b);return b===1?['No number appears more than once, so there is no mode.']:[`${z.map(n).join(' and ')} appear${z.length>1?'':'s'} ${b} times, more than the others. Mode = ${z.map(n).join(' and ')}`]}
  t=t.toLowerCase().replace(/[−–]/g,'-').replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/[?.]+\s*$/,'').replace(/^(please |kindly )?(what is|what's|calculate|find|work out|evaluate|simplify|solve|how much is|the value of|for x|:|\s)+/,'').replace(/ percent| per cent/g,'%').trim();
  if(m=t.match(/^(-?[\d.]+)\s*% of (?:gh₵|gh¢|ghc|₵|\$)?\s*(-?[\d.]+)$/)){const a=+m[1],b=+m[2];return isFinite(a*b)?[`${n(a)}% of ${n(b)} = ${n(a)}/100 × ${n(b)}`,n(a*b/100)]:null}
  if(m=t.match(/^(-?[\d.]*)\s*([a-z])\s*([+-]\s*[\d.]+)?\s*=\s*(-?[\d.]+)$/)){const f=x=>+String(x).replace(/\s/g,''),a=m[1]===''?1:m[1]==='-'?-1:f(m[1]),b=m[3]?f(m[3]):0,c=f(m[4]),x=m[2];if(!a||![a,b,c].every(isFinite))return null;
    const ax=(a===1?'':a===-1?'−':n(a))+x;return[...(b?[`${b>0?`Subtract ${n(b)} from`:`Add ${n(-b)} to`} both sides: ${ax} = ${n(c-b)}`]:[]),...(a!==1?[`Divide both sides by ${n(a)}`]:[]),`${x} = ${n((c-b)/a)}`]}
  const e=t.replace(/(\d|\))\s*x\s*(?=\d|\()/g,'$1*').replace(/×/g,'*').replace(/÷/g,'/').replace(/²/g,'^2').replace(/³/g,'^3').replace(/√/g,'v').replace(/\bplus\b/g,'+').replace(/\bminus\b/g,'-').replace(/\btimes\b|\bmultiplied by\b/g,'*').replace(/\bdivided by\b/g,'/').replace(/\s/g,'');
  if(!/^[\d.+\-*/^()v]+$/.test(e)||!/\d[+\-*/^]|v[\d(]/.test(e)||e.length>60)return null;
  let i=0,bad=false;const P1=()=>{let v=P2();while(e[i]==='+'||e[i]==='-')v=e[i++]==='+'?v+P2():v-P2();return v},
    P2=()=>{let v=P3();for(;;){if(e[i]==='*'){i++;v*=P3()}else if(e[i]==='/'){i++;v/=P3()}else if(e[i]==='('){v*=P3()}else return v}},
    P3=()=>{if(e[i]==='-'){i++;return-P3()}const b=P4();if(e[i]==='^'){i++;return b**P3()}return b},
    P4=()=>{if(e[i]==='v'){i++;return Math.sqrt(P4())}if(e[i]==='('){i++;const v=P1();if(e[i++]!==')')bad=true;return v}const k=e.slice(i).match(/^\d+(\.\d+)?/);if(!k){bad=true;i=99;return 0}i+=k[0].length;return+k[0]};
  const v=P1();if(bad||i<e.length||!isFinite(v))return null;
  const show=e.replace(/\*/g,' × ').replace(/\//g,' ÷ ').replace(/\+/g,' + ').replace(/(?<=[\d)])-/g,' − ').replace(/\^(\d)/g,'^($1)').replace(/v/g,'√');
  const out=[show+' = '+n(v)];
  if(/\//.test(e)&&v%1&&/^[\d+\-*/()]+$/.test(e))for(let d=2;d<=1000;d++){const u=v*d;if(Math.abs(u-Math.round(u))<1e-9){out.push(`As a fraction: ${n(Math.round(u))}/${d}`);break}}
  if(/[+-]/.test(e.slice(1))&&/[*/]/.test(e))out.unshift('Multiply and divide before you add and subtract. Do brackets first.');
  return out}
// a sentence with a blank is shown again with the answer in place
const filled=(t,ans)=>/_{3,}/.test(t)&&(t.match(/_{3,}/g).length===1)?`<p>${esc(t).replace(/_{3,}/,`<b>${esc(ans)}</b>`)}</p>`:'';
const fact=f=>`${filled(f.x[1],f.x[2])||`<p>${esc(f.x[1])}</p><p><b>${esc(f.x[2])}</b></p>`}<p>${esc(f.x[6])}</p><p class="soft">${SUBJ[f.s]}, ${esc(f.x[0])}</p>`;
const HELP={
  hint(q){const out=shuffle(q.o.map((_,i)=>i).filter(i=>i!==q.c)).slice(0,2).sort();
    return`${q.tip?`<p>${esc(q.tip)}</p>`:`<p>This is about <b>${esc(q.t)}</b>${OUTLINE[q.s]?.[q.t]?`: ${esc(OUTLINE[q.s][q.t].toLowerCase())}`:''}.</p>`}<p>You can rule out two options:</p><ul>${out.map(i=>`<li>${L[i]}. ${esc(q.o[i])}</li>`).join('')}</ul><p>Now choose from the other two.</p>`},
  answer(q){return`<p>The answer is <b>${L[q.c]}. ${esc(q.o[q.c])}</b></p>${filled(q.q,q.o[q.c])}${work(q)}`},
  others(q){const found=q.o.map((o,i)=>{if(i===q.c)return'';const k=o.toLowerCase(),f=FACTS.find(f=>f.s===q.s&&f.x[2].toLowerCase()===k&&f.x[1]!==q.q);return f&&k.length>3&&!/^[\d\s−.,/]+$/.test(k)?`<li><b>${esc(o)}</b> is the answer to a different question: “${esc(f.x[1])}” ${esc(f.x[6])}</li>`:''}).filter(Boolean);
    const rest=q.o.filter((o,i)=>i!==q.c);
    return`${found.length?`<ul>${found.join('')}</ul>`:`<p>${rest.map(o=>`<b>${esc(o)}</b>`).join(', ')} do not fit this question.</p>`}<p>Only <b>${esc(q.o[q.c])}</b> fits. ${esc(q.e[q.e.length-1])}</p>${q.tip?`<p>${esc(q.tip)}</p>`:''}`},
  teach(q){const f=shuffle(FACTS.filter(f=>f.s===q.s&&f.x[0]===q.t&&f.x[1]!==q.q)).slice(0,4),sub=OUTLINE[q.s]?.[q.t];
    const nt=NOTES[q.s]?.[q.t];return`${nt?`<p><b>Rules to know</b></p><ul>${nt.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}<p><b>${esc(q.t)}</b>${sub?` covers: ${esc(sub.charAt(0).toLowerCase()+sub.slice(1))}.`:''}</p>${f.length?`<p>Key points to know:</p><ul>${f.map(f=>`<li>${esc(f.x[1].replace(/_{3,}/g,'…'))} <b>${esc(f.x[2])}.</b> ${esc(f.x[6])}</li>`).join('')}</ul>`:`<p>The method for this question:</p>${work(q)}`}`}
};
function openHelp(q,done){
  if(q?H.q!==q:H.q||!H.log.length){H.q=q;H.log=[{h:q?`<p class="soft">${SUBJ[q.s]}, ${esc(q.t)}</p><p><b>${esc(q.q)}</b></p><p>${done?'What would you like me to explain?':'Would you like a hint, or the full answer?'}</p>`:`<p>Hello. Ask me about anything in your subjects, such as <b>osmosis</b>, <b>break-even point</b> or <b>who founded the CPP</b>. I can also solve maths with steps: equations, logs, trig, <b>differentiate 3x² + 5x</b>, <b>inverse of [2 1; 5 3]</b>, bearings and word problems. I do physics, chemistry and business sums too, such as <b>balance H2 + O2 → H2O</b> or <b>find the break-even point</b> with your figures.</p><p>I answer from the ${WRITTEN.toLocaleString('en-GB')} questions in this app, so I work without data.</p>`}]}
  H.done=!!done;drawHelp();if(!H.el.open)H.el.showModal();
  if(view==='home')try{if(!inside())history.pushState({inside:1},'')}catch{}
}
function drawHelp(){
  const q=H.q,chips=q?[...(H.done?[]:[['hint','Give me a hint'],['answer','Show the answer']]),...(H.done?[['answer','Explain the answer']]:[]),['others','Why not the others?'],['teach','Teach me this topic'],['similar','Try a similar one'],...(claudeAsk?[['claude','Ask Claude']]:[['online','More help online']])]:[['any','Give me a question']];
  if('speechSynthesis'in self)chips.push(['speak','Read it aloud']);
  const old=H.el.querySelector('input')?.value||'';
  H.el.innerHTML=`<div class="dh"><b>Study assistant</b><button class="sec" data-help="close">Close</button></div>
  <div class="log" aria-live="polite">${H.log.map(m=>`<div class="say ${m.me?'me':''}">${m.h}</div>`).join('')}</div>
  <div class="df"><div class="chips">${chips.map(([k,t])=>`<button data-do="${k}">${t}</button>`).join('')}</div><form><input id="ask" aria-label="Your question" placeholder="Type a question" autocomplete="off" enterkeyhint="send"><button class="pri">Ask</button></form></div>`;
  H.el.querySelector('input').value=old;
  const g=H.el.querySelector('.log'),last=g.lastElementChild;g.scrollTop=H.log.length>1?last.offsetTop-g.offsetTop-14:0;
}
const reply=(me,h)=>{if(me)H.log.push({me:1,h:esc(me)});H.log.push({h});H.log=H.log.slice(-24);drawHelp()};
const ONLINE=t=>`<p>These open outside the app, use data and need your own account. Check important answers with your teacher.</p><p><a target="_blank" rel="noopener" href="https://claude.ai/new?q=${encodeURIComponent(t)}">Ask Claude</a> &nbsp; <a target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(t)}">Ask ChatGPT</a></p>`;
const prompt=(q,extra='')=>q?`I am a senior high school student in Ghana preparing for the WASSCE in ${SUBJ[q.s]}. Explain this question step by step in simple English, and say why the other options are wrong.\n\n${q.q.replace(/_{3,}/g,'____')}\n${q.o.map((o,i)=>L[i]+'. '+o).join('\n')}\n\nThe correct answer is ${L[q.c]}. ${q.o[q.c]}.${extra}`:`I am a senior high school student in Ghana preparing for the WASSCE. Answer in simple English, in under 150 words: ${extra}`;
async function viaClaude(me,text){
  if(H.busy)return;H.busy=true;H.log.push({me:1,h:esc(me)});const m={h:'<p>Thinking…</p>'};H.log.push(m);drawHelp();
  const put=t=>{m.h=`<p style="white-space:pre-wrap">${esc(t.replace(/\*\*|^#+ /gm,''))}</p>`;const el=H.el.querySelector('.log')?.lastElementChild;if(el)el.innerHTML=m.h};
  try{const r=await claudeAsk(text+'\nUse plain text with no markdown.',{onText:({text})=>put(text)});put(r.text)}
  catch(e){m.h='<p>Claude could not answer just now. The answers in the app still work.</p>';if(e?.code==='not_granted')claudeAsk=null}
  H.busy=false;drawHelp();
}
const also=r=>r.length?`<p class="soft">Also useful:</p><ul>${r.map(({f})=>`<li>${esc(f.x[1].replace(/_{3,}/g,'…'))} <b>${esc(f.x[2])}</b></li>`).join('')}</ul>`:'';
const rules=o=>`<p><b>${esc(o.t)}</b> <span class="soft">${SUBJ[o.s]}</span></p>${HELP.teach({s:o.s,t:o.t,q:'',e:[''],o:[],c:0})}`;
// a matrix from the solver, written ⟦1 | 2;3 | 4⟧
const grid=h=>h.replace(/⟦(.+?)⟧/g,(m,a)=>{const r=a.replace(/&#(\d+);/g,'&#$1\u0001').split(';').map(x=>x.replace(/\u0001/g,';').split(' | '));return`<span class="mx" role="img" aria-label="matrix, rows ${r.map(x=>x.join(' ')).join('; ')}" style="grid-template-columns:repeat(${r[0].length},auto)">${r.flat().map(x=>`<i>${x}</i>`).join('')}</span>`});
function answerOne(t,s,many){
  if(/\b(pass|prepare|study|revise|learn)\b.*\b(exam|exams|wassce|test|paper)\b/i.test(t)&&!/typ|proverb/i.test(t))return'<p><b>How to prepare</b></p><ol><li>Make a study plan on the Home screen. It tells you what to study each day.</li><li>Do one sheet of 20 questions every day.</li><li>Open your weakest topic, read the rules, then practise it.</li><li>Use “Fix my mistakes” until nothing is left there.</li><li>Write theory answers on paper, then mark them with the points.</li><li>Do a full mock exam each week, with the clock on.</li><li>Read the examiners’ comments in Past papers. They show why students lose marks.</li><li>Sleep well before the exam.</li></ol>';
  const w=mathsAnswer(t)||sum(t);if(w)return`<div class="steps">${w.map((x,i)=>i===w.length-1?`<p><b>${grid(esc(x))}</b></p>`:`<p>${grid(esc(x))}</p>`).join('')}</div>`;
  // the difference between A and B: answer both
  const d=t.match(/(?:dif\w+ between|distinguish between|differentiate between|compare)\s+(.+?)\s+(?:and|with|from|to)\s+(.+?)[?.]*$/i)||t.match(/^(.+?)\s+(?:vs\.?|versus)\s+(.+?)[?.]*$/i);
  if(d){const both=lookup(d[1]+' '+d[2],s)[0],a0=lookup(d[1],both?.f.s||s)[0],r=[a0,lookup(d[2],a0?.f.s||s)[0]];
    if(both&&/differ|unlike|but|while/i.test(both.f.x.join(' '))&&both.v>1)return fact(both.f)+also(r.filter((x,i)=>x&&x.f!==both.f&&(i===0||x.f!==r[0]?.f)));
    if(r[0]&&r[1]&&r[0].f!==r[1].f)return r.map(x=>fact(x.f)).join('<hr>')}
  const r=lookup(t,s),o=topicOf(t,s),how=/^(please )?(how (do|to|can|should)|teach|explain|rules?|tell me about|notes? on|help me with|i (do not|don't|dont) understand)\b/i.test(t.trim());
  if(o&&(!r.length||((o.full&&r[0].v<1.35||how&&o.n&&o.v>=r[0].v-.05)&&NOTES[o.s]?.[o.t])))return rules(o);
  return r.length?fact(r[0].f)+(many?'':also(r.slice(1))):''}
function askText(t){
  t=t.trim().slice(0,600);if(!t)return;const s=H.q?.s||S.subj;
  // more than one question in a message: answer each one
  const parts=(mathsAnswer(t)?[t]:t.split(/\?\s+|\n+|;\s+/)).map(x=>x.trim()).filter(x=>words(x).length||/\d/.test(x)).slice(0,4);
  const got=(parts.length>1?parts:[t]).map(x=>[x,answerOne(x,s,parts.length>1)]),ok=got.filter(x=>x[1]);
  const fixed=[...new Set(words(t))].filter(w=>spell(w)!==w).map(w=>spell(w)),note=fixed.length?`<p class="soft">I read that as: ${fixed.map(w=>esc(ORIG[w]||w)).join(', ')}.</p>`:'';
  if(ok.length)reply(t,note+(parts.length>1?got.map(([x,h],i)=>`<p class="soft">${i+1}. ${esc(x.replace(/\?*$/,'?'))}</p>${h||'<p>I do not have this one in the app.</p>'}`).join('<hr>'):ok[0][1]));
  else if(claudeAsk)viaClaude(t,prompt(null,t));
  else reply(t,`<p>I do not have an answer to that in the app. Try fewer words, such as the name of the topic.</p>${ONLINE(prompt(null,t))}`);
}
H.el.addEventListener('submit',e=>{e.preventDefault();const i=H.el.querySelector('input'),t=i.value;i.value='';askText(t)});
H.el.addEventListener('close',()=>{self.speechSynthesis?.cancel();if(view==='home'&&inside()&&!backing){backing=true;history.back()}});
H.el.addEventListener('click',e=>{
  if(e.target===H.el)return H.el.close();
  const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,q=H.q;
  if(d.help==='close')return H.el.close();
  if(d.try){const i=+d.try,m=H.log[+d.m];if(m?.q)reply(L[i]+'. '+m.q.o[i],`<p><b>${i===m.q.c?'Correct!':'Not this time.'}</b></p>${HELP.answer(m.q)}`);return}
  const k=d.do;if(!k)return;
  if(HELP[k]){reply(b.textContent,HELP[k](q));if(k==='answer')H.done=true;return}
  if(k==='similar'||k==='any'){const s=q?.s||S.subj,n=oneFrom(s,q?.t||P(topics(s)),new Set(q?[q.q,qid(q)]:[]));if(!n)return reply(b.textContent,'<p>There are no more questions on this topic.</p>');
    H.log.push({me:1,h:b.textContent});const at=Math.min(H.log.length,23);H.log=H.log.slice(-23);H.log.push({q:n,h:`<p class="soft">${SUBJ[s]}, ${esc(n.t)}</p><p><b>${esc(n.q)}</b></p>${n.o.map((o,i)=>`<button class="opt" data-try="${i}" data-m="${H.log.length}"><em>${L[i]}</em><span>${esc(o)}</span></button>`).join('')}`});return drawHelp()}
  if(k==='online')return reply(b.textContent,ONLINE(prompt(q)));
  if(k==='claude')return viaClaude(b.textContent,prompt(q));
  if(k==='speak'){const t=[...H.el.querySelectorAll('.say:not(.me)')].at(-1)?.innerText||'';speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/_{3,}/g,' blank '));u.lang='en-GB';u.rate=.95;speechSynthesis.speak(u)}
});

/* ---------- taps ---------- */
const ACT={...FACT,
  next(){const x=S.sess;if(x.i+1<x.qs.length){x.i++;save();render();scrollTo(0,0)}else finish()},
  prev(){S.sess.i=Math.max(0,S.sess.i-1);save();render();scrollTo(0,0)},
  leave(){if(S.sess.mode==='sprint')S.sess=null;save();go('home')},
  drop(){S.sess=null;save();render()},
  ask(){ask=true;render()},keep(){ask=false;render()},submit:finish,
  wipe(){S={chk:S.chk,prog:S.prog,subj:S.subj,hist:{},miss:[],days:{},mocks:[],best:{},seen:[],sess:null,th:{},full:null,fl:{},plan:null,who:null};save();go('home')}
};
app.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.paper){PP={s:S.subj,i:+d.paper,n:0,k:1,turn:side(),w:innerWidth};if(paperList(PP.s)[PP.i].n)PP.n=1;go('paper')}
  else if(d.pp){const k=d.pp;
    if(k==='back'){go('subject');document.getElementById('papers')?.scrollIntoView()}
    else{if(k==='turn'){PP.turn=!PP.turn;PP.k=1;S.flat=!PP.turn;save()}
      else if(k==='in'||k==='out')return paperScale(k==='in'?1.2:1/1.2);else{const q=paperList(PP.s)[PP.i].qs;PP.n=k==='next'?q[q.indexOf(PP.n)+1]:+k}render()}}
  else if(d.v!==undefined){const k=b.closest('[data-k]').dataset.k,v=+d.v;if(S.chk[k]===v)delete S.chk[k];else S.chk[k]=v;save();
    b.parentNode.querySelectorAll('button').forEach(e=>{const on=S.chk[k]===+e.dataset.v;e.className=on?'pri':'sec';e.setAttribute('aria-pressed',on)});
    const g=BANK[chkS].filter(x=>x[0]===chkOpen);b.closest('details').querySelector('summary .soft').textContent=`${g.filter(x=>S.chk[ck(chkS,x)]!==undefined).length} of ${g.length}`;
    document.getElementById('chkn').textContent=chkCount(chkS);document.getElementById('chksend').innerHTML=chkSend(chkS)}
  else if(d.check!==undefined){chkS=d.check;chkOpen='';render();scrollTo(0,0)}
  else if(d.help){if(d.help==='open')openHelp(null);else if(d.help==='quiz')openHelp(S.sess.qs[S.sess.i],S.sess.ans[S.sess.i]!==null);else openHelp(S.last.qs[+d.help],true)}
  else if(d.ty){if(d.ty==='stop')typeStop(true);else{TY.res=null;TY.t0=0;go('type')}}
  else if(d.tym){TY.m=+d.tym;TY.t0=0;render()}
  else if(d.pl)planAct(d.pl,b);
  else if(d.full){FI=S.subj=d.full;save();go('full')}
  else if(d.go){if(d.go==='check')chkS='';FI='';PF=null;PQ=0;if(d.go==='full'&&S.full)S.subj=S.full.s;if(d.go==='quiz'&&S.sess)S.subj=S.sess.s;go(d.go)}
  else if(d.theory!==undefined){TQ=d.theory===''?-1:+d.theory;TO={};go('theory')}
  else if(d.show!==undefined){const y=scrollY;TO[d.show]=1;const tq=THEORY[S.subj][TQ];if(tq[2].every((_,i)=>TO[i]))planDone(t=>t.k==='th'&&t.id===thId(S.subj,tq));render();scrollTo(0,y);app.querySelector(`[data-tick="${d.show}.0"]`)?.focus({preventScroll:true})}
  else if(d.ex){const y=scrollY,e=document.getElementById('ex');e.innerHTML=example(S.subj,d.ex);scrollTo(0,y);e.querySelector('[data-ex]').focus({preventScroll:true})}
  else if(d.revise!==undefined){RV=d.revise;go('revise')}
  else if(d.papers){S.subj=d.papers;save();go('subject');document.getElementById('papers')?.scrollIntoView()}
  else if(d.prog){const y=scrollY;S.prog=S.prog===d.prog?'':d.prog;save();render();scrollTo(0,y);app.querySelector(`[data-prog=${d.prog}]`)?.focus({preventScroll:true})}
  else if(d.subj){S.subj=d.subj;save();go('subject')}
  else if(d.start)start(d.start);
  else if(d.again){S.subj=S.last.s;const m=d.again;m==='fix'&&!S.miss.some(q=>q.s===S.subj)?go('home'):start(m,S.last.topic)}
  else if(d.topic){if(SUBJ[d.ts])S.subj=d.ts;start('practice',topics(S.subj).find(t=>t===d.topic))}
  else if(d.jump){S.sess.i=+d.jump;save();render();scrollTo(0,0)}
  else if(d.act)ACT[d.act]();
  else if(d.pick){const x=S.sess,q=x.qs[x.i];x.ans[x.i]=+d.pick;
    if(x.mode==='sprint'){x.i+1<x.qs.length?(x.i++,save(),render()):finish();return}
    if(x.mode!=='mock')mark(q,+d.pick===q.c);
    save();render();if(x.mode!=='mock')app.querySelector('[data-act=next]')?.scrollIntoView({block:'nearest'})}
});
app.addEventListener('input',e=>{const k=e.target.dataset.who;if(!k)return;S.who={...S.who,[k]:e.target.value.trim()};save();const w=S.who;document.getElementById('repn').textContent=w.n||'';document.getElementById('repc').textContent=[w.f,w.sc].filter(Boolean).join(', ');document.getElementById('repwa').href='https://wa.me/?text='+encodeURIComponent(repText())});
app.addEventListener('change',e=>{const pt=e.target.dataset.pt,ps=e.target.dataset.ps,id=e.target.id;
  if(pt){const x=S.plan.td.tasks[pt];if(e.target.checked){x.done=1;if(x.k==='t')S.plan.cov[x.s+'|'+x.t]=day();if(x.k==='mock')(S.plan.mk=S.plan.mk||{})[x.s]=day()}else{delete x.done;if(x.k==='t')delete S.plan.cov[x.s+'|'+x.t];if(x.k==='mock')delete S.plan.mk[x.s]}planLog();save();planKeep();app.querySelector(`[data-pt="${pt}"]`)?.focus({preventScroll:true});return}
  if(ps){PF.subj=e.target.checked?[...PF.subj,ps]:PF.subj.filter(s=>s!==ps);planKeep();app.querySelector(`[data-ps="${ps}"]`)?.focus({preventScroll:true});return}
  if(id==='pldate'||id==='plprog'||id==='plper'){if(id==='pldate')PF.date=e.target.value;else if(id==='plprog')PF.prog=e.target.value;else PF.per=+e.target.value;planKeep();document.getElementById(id).focus({preventScroll:true});return}
  const ft=e.target.dataset.ft;if(ft){const F=S.full,m=F.tk[F.k];if(e.target.checked)m[ft]=1;else delete m[ft];save();document.getElementById('fgot').textContent=`${fullGot(F,F.k)} out of ${thMax(fullQs(F)[F.k])}`;return}
  const k=e.target.dataset.tick;if(k){const q=THEORY[S.subj][TQ],id=thId(S.subj,q),m=S.th[id]=S.th[id]||{};if(e.target.checked)m[k]=1;else delete m[k];save();const n=document.getElementById('thn');if(n)n.textContent=thScore(S.subj,q);return}
  if(e.target.id==='rvt'){RV=e.target.value;render();document.getElementById('rvt').focus({preventScroll:true})}});
// a topic's questions are drawn only when the teacher opens it
app.addEventListener('toggle',e=>{const d=e.target,t=d.dataset?.group;if(!t||!d.open||view!=='check')return;
  app.querySelectorAll('details[data-group][open]').forEach(o=>{if(o!==d)o.open=false});chkOpen=t;
  if(!d.querySelector('[data-k]'))d.insertAdjacentHTML('beforeend',chkList(chkS,BANK[chkS].filter(x=>x[0]===t)))},true);
if(S.sess?.mode==='sprint')S.sess=null; // a sprint cannot be paused
if(S.sess?.end&&S.sess.end<Date.now())finish();else render();
if('serviceWorker'in navigator&&/github\.io$|^localhost$/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
