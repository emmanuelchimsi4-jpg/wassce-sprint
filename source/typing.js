/* ---------- typing speed test ----------
   Speed = strokes / 5 / minutes. Errors are counted word by word against the passage. Passages were written for this app. */
const TYPES=[
['Market day',`The market opens before the sun is up. Women who have come from the villages set down their baskets and arrange yams, tomatoes and pepper in small heaps. By six o'clock the lorries arrive, and the noise of buyers and sellers fills the whole place.

A good trader knows her customers by name. She greets them, asks about their children, and adds a little extra to what they buy. In this way she builds trust, and people come back to her week after week. She also keeps a small book in which she writes what she has sold and what she still owes.

At noon the heat becomes strong, so many people rest under the big tree near the gate. Some eat, some sleep, and others count their money. Later in the day prices begin to fall, because nobody wants to carry fresh food back home.

When evening comes the traders sweep the ground, tie up their goods and wait for transport. They are tired but most of them are happy. The money they have made will pay school fees, buy medicine and put food on the table. Without the market, life in the town would be very hard, and the farmers would have nowhere to sell what they grow.`],
['The new library',`Our school opened a new library at the beginning of the term. It has two large rooms, forty chairs and more than three thousand books. The head of the school said that a school without a library is like a farm without water.

Students may borrow two books at a time and keep them for one week. Anyone who returns a book late must help the librarian to arrange the shelves. This rule has worked well, and very few books have been lost so far.

There are also six computers in the smaller room. They are used for research and not for games. A teacher is always present to show students how to search for facts and how to check that what they read is true. Many of us now finish our projects on time.

The library is quiet, cool and clean, so it is the best place to prepare for an examination. I go there every day after classes and read for one hour. My marks in English and History have improved, and I have learned many new words. I hope that other schools in the district will soon have a library like ours, because reading opens the mind and gives every student a fair chance to do well in life.`],
['A letter to parents',`Dear Parent,

I write to invite you to the annual general meeting of the Parent Association, which will be held in the assembly hall on Saturday at nine o'clock in the morning. The meeting will last for about two hours, and light refreshment will be served at the end.

We shall discuss three important matters. The first is the repair of the roof of the science block, which was damaged by the storm last month. The second is the cost of extra classes for the final year students. The third is the election of new officers, since the present ones have served for two years.

Your views are very important to us. If you are not able to attend, please send a note to the school office before Friday so that your opinion can be read at the meeting. A copy of the accounts for last year is enclosed. Kindly read it and bring it with you.

I would like to thank you for the support that you gave during the sports week. The students enjoyed the new kits, and the school won four cups. With your help we can do even better this year. We look forward to seeing you on Saturday.

Yours faithfully,

The Head`],
['Keeping our beaches clean',`Ghana has many beautiful beaches, but some of them are covered with plastic waste. Bottles, bags and old nets lie on the sand and float on the water. This is bad for visitors, for fishermen and for the animals that live in the sea.

Much of the waste does not start at the beach. It is thrown into gutters in the towns, and the rain carries it into rivers and then to the sea. Fish and turtles eat small pieces of plastic and die. When fishermen pull in their nets, they often find more plastic than fish.

There are simple things that each of us can do. We can carry a basket or a cloth bag to the market. We can drink from a bottle that can be filled again. We can put our waste in a bin and teach young children to do the same. Schools can form clubs that clean the beach once every month.

The government and the companies that make plastic must also play their part. They should provide more bins, pay people who collect waste and support those who turn it into useful things such as blocks and chairs. If we all work together, our beaches will be clean again, and the sea will feed us for many years to come.`],
['The office worker',`A good office worker comes to work early and plans the day before it begins. She checks the diary, opens the letters and puts the most urgent ones on top. She knows that a small delay in the morning can become a big problem by the end of the day.

She is polite on the telephone. She gives the name of the company, listens with care and writes down each message with the date and the time. If she cannot answer a question, she finds the person who can. She does not discuss private matters with visitors, because an office must keep its secrets.

Filing is another part of the work. Papers that are kept in the wrong place are as good as lost. Each file should have a clear name, and old files should be moved to a safe store. Today many records are kept on computers, so it is wise to make a second copy.

At the close of the day she covers the machines, locks the drawers and turns off the lights. Then she looks at the list for the next day. Good habits like these are easy to learn, and they help a young worker to grow. Employers remember people who are honest, careful and always ready to help.`],
['Water for the village',`For many years the people of our village walked two miles to fetch water from a stream. Girls had to do this before going to school, and they were often late. In the dry season the stream became very small, and the water was not safe to drink.

Last year the village decided to act. A committee of seven people was chosen, and every family gave a small amount of money. The district office sent an engineer, who tested the ground and showed us where to dig. After three weeks of hard work clean water came out, and everyone danced and sang.

The pump now stands near the school. A woman called Adwoa looks after it. She opens it at five in the morning and closes it at six in the evening. Each house pays a little every month, and the money is saved for repairs. When a part broke in June, it was replaced within two days.

Life has changed in many ways. Fewer children fall sick, and the girls come to school on time. Some women have started small gardens and now sell vegetables. The village learned an important lesson from this work. When people plan together, share the cost and choose honest leaders, they can solve problems that once looked too big for them.`],
['Drill: home keys','asdf jkl; asdf jkl; fdsa ;lkj fdsa ;lkj a sad lad; a lass asks dad; all fall; a flask; ask a lad; dad falls; a sad fall; all lads ask; a salad; alfalfa; ask all lads; a lass falls; dad asks a lad; flasks fall; all ask dad; a lad adds a salad; as a lass asks; all dads fall; a sad lass; fad; add; ads; lads; falls; asks; salads; flask; '.repeat(3).trim()],
['Drill: every letter','the quick brown fox jumps over the lazy dog. pack my box with five dozen jugs of water. six big men quickly fixed the jeep and drove away in a haze. just work for improved basic technique to maximize your typing skill. Kwame gave Zainab a very quick lift by jeep to fix the box. '.repeat(3).trim()],
['Drill: numbers and signs','12 34 56 78 90 GH 25 (5) 100% 3/4 12:30 Kofi & Sons; 48 bags @ 75; 1,250 - 375 = 875; Order No. 6092; Tel. 0302 456 789; 15 June 2026; 8 x 7 = 56; 20% of 450 = 90; Room 14(b); pages 23-57; A4 (210 x 297); '.repeat(4).trim()]];
const typeToks=t=>t.replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/\s*\n\s*/g,' \u00b6 ').trim().split(/\s+/).filter(Boolean);
const typeSpeed=w=>w.replace(/[ \t]+/g,' ').replace(/\s*\n\s*/g,'\n').trim().length;
// Lines up what was typed with the passage. Words after the last typed word are not counted.
function typeMark(src,typed,cut){
  const a=typeToks(src),b=typeToks(typed),n=a.length,m=b.length,D=Array.from({length:m+1},(_,i)=>new Uint16Array(n+1).fill(0));
  const last=i=>cut&&i===m;
  const same=(i,j)=>a[j-1]===b[i-1]||(last(i)&&a[j-1].startsWith(b[i-1]));
  for(let j=0;j<=n;j++)D[0][j]=j;
  for(let i=1;i<=m;i++){D[i][0]=i;for(let j=1;j<=n;j++)D[i][j]=Math.min(D[i-1][j-1]+(same(i,j)?0:1),D[i-1][j]+1,D[i][j-1]+1)}
  let j=0;for(let k=1;k<=n;k++)if(D[m][k]<=D[m][j])j=k;
  // among equal ends prefer the one nearest to the number of words typed
  for(let k=0;k<=n;k++)if(D[m][k]===D[m][j]&&Math.abs(k-m)<Math.abs(j-m))j=k;
  const err=D[m][j],out=[],miss={};let i=m;
  while(i||j){
    if(i&&j&&D[i][j]===D[i-1][j-1]+(same(i,j)?0:1)){const ok=same(i,j);out.push([ok?0:1,b[i-1],a[j-1]]);
      if(!ok&&a[j-1].length===b[i-1].length)[...a[j-1]].forEach((c,x)=>{if(c!==b[i-1][x]&&/\S/.test(c))miss[c]=(miss[c]||0)+1});i--;j--}
    else if(i&&D[i][j]===D[i-1][j]+1){out.push([2,b[i-1]]);i--}
    else{out.push([3,'',a[j-1]]);j--}
  }
  return{err,words:m,out:out.reverse(),miss:Object.entries(miss).sort((x,y)=>y[1]-x[1]).slice(0,5).map(x=>x[0])};
}
let TY={n:0,m:5,t0:0,end:0,res:null};
const TYSUB=['typing','clerical','ict'];
const tyBest=()=>Math.max(0,...(S.ty||[]).filter(x=>x.a>=90).map(x=>x.w));
function typeView(){
  const head=(h,p,b='<button class="sec" data-go="subject">Back</button>')=>`<header class="hero"><div class="wrap narrow col"><div class="row sp" style="flex-wrap:nowrap"><h1>${h}</h1>${b}</div><p class="soft">${p}</p></div></header>`;
  const r=TY.res,hist=(S.ty||[]).slice(0,6);
  if(r){
    const w=x=>x==='\u00b6'?'new line':esc(x);
    return head('Your result',`${esc(TYPES[TY.n][0])}, ${r.time}`)+`<div class="wrap narrow col has-nav">
    <div class="tyr"><p><b class="big">${r.w}</b><span>words per minute</span></p><p><b>${r.err}</b><span>${r.err===1?'error':'errors'}</span></p><p><b>${r.a}%</b><span>words correct</span></p></div>
    <p>${r.words<5||r.short?'This test was too short to tell your speed. Type for at least 30 seconds.':r.a<90?'Slow down a little. Get 90% of the words correct first, then build speed.':r.w>=40?'You have reached 40 words per minute, the speed of the WASSCE test. Now aim for no errors.':`The WASSCE speed test is set at 40 words per minute. You need ${40-r.w} more.`}</p>
    ${r.miss.length?`<p>Keys to practise: ${r.miss.map(c=>`<b class="kbd">${esc(c)}</b>`).join(' ')}</p>`:''}
    <div class="row"><button class="pri" data-ty="again">Try again</button></div>
    ${r.err?`<h2 class="gap">Your typing, marked</h2><p class="soft">Crossed out: what you typed. Underlined: what it should be.</p><p class="tym">${r.out.map(([k,b,a])=>k===0?(b==='\u00b6'?'<br><br>':esc(b)):k===1?`<del>${w(b)}</del> <ins>${w(a)}</ins>`:k===2?`<del>${w(b)}</del>`:`<ins>${w(a)}</ins>`).join(' ')}</p>`:r.words>4?'<p><b>No errors. Well done.</b></p>':''}
    </div>${nav('')}`}
  return head('Typing speed test','The clock starts with your first key.')+`<div class="wrap narrow col has-nav tyw">
    <div class="tyset"><label class="pickt">Passage<select id="typ">${TYPES.map((x,i)=>`<option value="${i}" ${i===TY.n?'selected':''}>${esc(x[0])}</option>`).join('')}</select></label>
    <div class="tabs3" role="group" aria-label="Time">${[1,3,5].map(m=>`<button data-tym="${m}" aria-pressed="${m===TY.m}">${m} min</button>`).join('')}</div></div>
    <div class="tybar"><b id="tyc" role="timer">${TY.m}:00</b><button class="sec" data-ty="stop" disabled>Finish</button></div>
    <div class="typass" id="typass" tabindex="0" aria-label="Passage to type">${TYPES[TY.n][1].split('\n').filter(Boolean).map(p=>`<p>${typeToks(p).map(x=>`<i>${esc(x)}</i>`).join(' ')}</p>`).join('<i class="nl"></i>')}</div>
    <textarea id="tyin" rows="6" aria-label="Type the passage here" placeholder="Type the passage here" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea>
    <div class="tyinfo"><p class="soft">Press Enter once for a new paragraph. In the WASSCE you may not correct mistakes, so try not to use the delete key. On a phone, do not tap the suggested words. A real keyboard gives the best practice.</p>
    ${hist.length?`<h2 class="gap">Your last tests</h2><div class="kv">${hist.map(x=>`<p><b>${x.w} words per minute</b><br><span class="soft">${esc(x.d)}, ${x.n?esc(x.n)+', ':''}${x.m} min, ${x.a}% correct</span></p>`).join('')}</div>`:''}</div>
  </div>${nav('')}`;
}
const typeClock=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
function typeStop(early){
  const box=document.getElementById('tyin');if(!box||!TY.t0)return;clearInterval(tick);
  const now=Math.min(Date.now(),TY.end),min=Math.max((now-TY.t0)/60000,.05),v=box.value,r=typeMark(TYPES[TY.n][1],v,!early);
  r.w=Math.round(typeSpeed(v)/5/min);r.a=r.words?Math.max(0,Math.floor((1-r.err/r.words)*100)):0;const s=Math.round(min*60);r.short=s<30;r.time=s%60?`${s>59?Math.floor(s/60)+' min ':''}${s%60} sec`:`${s/60} min`;
  if(r.words>4&&s>=30){S.ty=[{d:day(),w:r.w,a:r.a,m:+(min.toFixed(1)),n:TYPES[TY.n][0]},...(S.ty||[])].slice(0,30);save()}
  TY.res=r;TY.t0=0;document.body.classList.remove('typing');render();scrollTo(0,0);
}
function typeOn(e){
  const box=e.target;
  if(!TY.t0){if(!box.value)return;TY.t0=Date.now();TY.end=TY.t0+TY.m*60000;document.body.classList.add('typing');app.querySelector('[data-ty=stop]').disabled=false;
    const c=document.getElementById('tyc');clearInterval(tick);tick=setInterval(()=>{const s=Math.max(0,Math.ceil((TY.end-Date.now())/1000));c.textContent=typeClock(s);if(!s)typeStop(false)},200);scrollTo(0,0)}
  const ws=app.querySelectorAll('#typass i'),v=box.value,k=typeToks(v).length-(/\s$/.test(v)||!v?0:1),cur=ws[Math.min(k,ws.length-1)];
  app.querySelector('#typass .now')?.classList.remove('now');
  if(cur){cur.classList.add('now');const p=document.getElementById('typass');p.scrollTop=cur.offsetTop-p.offsetTop-p.clientHeight*.35}
  const all=typeToks(TYPES[TY.n][1]);if(k>=all.length-1&&typeToks(v).at(-1)===all.at(-1))typeStop(true);
}
app.addEventListener('input',e=>{if(e.target.id==='tyin')typeOn(e)});
for(const n of['paste','drop'])app.addEventListener(n,e=>{if(e.target.id==='tyin')e.preventDefault()});
app.addEventListener('change',e=>{if(e.target.id==='typ'){TY.n=+e.target.value;TY.t0=0;render()}});
