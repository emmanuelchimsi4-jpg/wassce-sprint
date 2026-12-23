/* ---------- logarithms, powers and trigonometry ---------- */
const SUBD='₀₁₂₃₄₅₆₇₈₉',subS=b=>b==='10'?'':/^\d+$/.test(b)?[...b].map(d=>SUBD[d]).join(''):({x:'ₓ',a:'ₐ'}[b]||'_'+b);
const LEAD=/^(?:(?:please|kindly|can you|help me|to|solve|for [a-zθ]|find|the|values?|of|if|given|that|equations?|what is|what's|work out|calculate|evaluate|simplify|exact|without tables|without using (?:tables|a calculator)|express|as a single (?:logarithm|log)|in degrees|:|,)(?=[\s:,(]|$)[\s:,]*)+/;
const near4=x=>String(+x.toFixed(4)).replace('-','−'),toF=s=>{s=s.replace(/[()\s]/g,'');const[a,b='1']=s.split('/');const f=x=>{const d=(x.split('.')[1]||'').length;return fr(Math.round(+x*10**d),10**d)};return fDiv(f(a),f(b))};
const fV=a=>a[0]/a[1];
const fPow=(a,n)=>{let r=[1,1];const b=n<0?fr(a[1],a[0]):a;for(let i=0;i<Math.abs(n);i++)r=fMul(r,b);return r};
// p/q with b^(p/q) = N, or null
function logF(b,N){const v=Math.log(fV(N))/Math.log(fV(b));for(let q=1;q<=6;q++){const p=Math.round(v*q);if(Math.abs(v*q-p)<1e-9&&Math.abs(p)<60)try{if(fEq(fPow(b,p),fPow(N,q)))return fr(p,q)}catch{return null}}return null}
const rootOf=n=>{for(let g=2;g<=n;g++){const k=logF([g,1],[n,1]);if(k&&k[1]===1)return[g,k[0]]}return[n,1]};
const pw=(b,e)=>`${b}^(${e})`,neg=v=>v[0]<0||v[1]>1;
function logNorm(t){return t.replace(/[₀-₉]+/g,m=>'_'+[...m].map(c=>SUBD.indexOf(c)).join('')).replace(/ₓ/g,'_x').replace(/logarithm/g,'log').replace(/\blg\b/g,'log').replace(/log\s*(?:to\s*)?(?:the\s*)?(?:in\s*)?base\s*(\w+)\s*(?:of\s*)?/g,'log_$1 ').replace(/log\s+(?:of\s+)?(\d+|[a-z])\s+(?:to|in)\s+(?:the\s+)?base\s+(\w+)/g,'log_$2 $1').replace(/log\s+of\s+/g,'log ').replace(/log(\d+)(?=\s*\(|\s+[\da-z]|[a-z])/g,'log_$1 ').replace(/log([a-z])(?=\s+\d)/g,'log_$1 ')}
function logSide(s){
  const out={logs:[],c:[0,1]};let i=0;s=s.trim();
  while(i<s.length){
    const m=s.slice(i).match(/^\s*([+-])?\s*(\d+(?:\.\d+)?(?:\/\d+)?)?\s*\*?\s*(?:log(?:_\{?(\d+|[a-z])\}?)?\s*(\([^()]+\)|\d+(?:\.\d+)?(?:\/\d+)?(?:[a-z](?:\^\(?\d\)?)?)?|[a-z](?:\^\(?\d\)?)?)(\^\(?\d+\)?)?)?/);
    if(!m[0].trim()||(!m[2]&&!m[4])||(i&&!m[1]))return null;i+=m[0].length;
    let k=m[2]?toF(m[2]):[1,1];if(m[1]==='-')k=fNeg(k);
    if(!m[4])out.c=fAdd(out.c,k);else{let a=pParse(m[4]);if(m[5]){const n=+m[5].replace(/\D/g,'');if(n>40)throw 0;let r={'':[1,1]};for(let j=0;j<n;j++)r=pMul(r,a);a=r}if(!Object.keys(a).length)a={'':[0,1]};out.logs.push({k,b:m[3]||'10',a})}}
  return out}
const lg=(b,x)=>`log${subS(b)} ${/^[\w.^()]*$/.test(x)?x:`(${x})`}`;
const br=p=>/ /.test(pS(p))?`(${pS(p)})`:pS(p);
function logTask(t){
  t=logNorm(t);if(!/log/.test(t)||/[<>]/.test(t))return null;
  const S=t.split('=').map(x=>x.trim());if(S.length>2)return null;
  const A=logSide(S[0]),B=S.length>1?logSide(S[1]):null;if(!A||(S.length>1&&!B))return null;
  if(B){A.logs.push(...B.logs.map(l=>({...l,k:fNeg(l.k)})));A.c=fSub(A.c,B.c)}
  const L=A.logs,b=L[0].b;if(!L.length)return null;
  const hasVar=L.some(l=>pVars(l.a).length);
  if(L.length===1&&/[a-z]/.test(b)){ // logₓ 27 = 3
    if(!B||hasVar||!A.c[0])return null;const N=L[0].a[''],c=fDiv(fNeg(A.c),L[0].k),x=fV(N)**(1/fV(c)),r=logF(N,fr(Math.round(x*1e6),1e6))&&Math.abs(x-Math.round(x))<1e-9?String(Math.round(x)):near4(x);
    if(!(x>0)||x===1)return null;return[`log${subS(b)} ${fS(N)} = ${fS(c)} means ${pw(b,fS(c))} = ${fS(N)}`,c[0]===1&&c[1]===1?`${b} = ${r}`:`Raise both sides to the power ${fS(fDiv([1,1],c))}: ${b} = ${pw(fS(N),fS(fDiv([1,1],c)))}`,`${b} = ${r}`]}
  if(L.some(l=>/[a-z]/.test(l.b)||+l.b<2))return null;const same=L.every(l=>l.b===b);
  if(!hasVar){
    if(B)return null;if(L.some(l=>fV(l.a[''])<=0))return['You cannot take the logarithm of zero or a negative number.'];
    if(L.length===1&&fEq(L[0].k,[1,1])&&!A.c[0]){const N=L[0].a[''],r=logF([+b,1],N),v=Math.log(fV(N))/Math.log(+b);
      return r?[`Let ${lg(b,fS(N))} = x. This means ${pw(b,'x')} = ${fS(N)}`,`${fS(N)} = ${pw(b,fS(r))}`,`${lg(b,fS(N))} = ${fS(r)}`]:b==='10'?[`From tables or a calculator: ${lg(b,fS(N))} ≈ ${near4(v)}`]:[`Change the base: ${lg(b,fS(N))} = log ${fS(N)} ÷ log ${b}`,`${lg(b,fS(N))} ≈ ${near4(v)}`]}
    const fp=l=>{const k=l.k[1],r=l.a[''].map(x=>Math.round(x**(1/k)));return r[0]**k===l.a[''][0]&&r[1]**k===l.a[''][1]?fPow(fr(r[0],r[1]),Math.abs(l.k[0])):null};
    if(!same||L.some(l=>!fp(l))){const v=L.map(l=>logF([+l.b,1],l.a['']));if(v.some(x=>!x))return null;let s=A.c;L.forEach((l,i)=>s=fAdd(s,fMul(l.k,v[i])));return[...L.map((l,i)=>`${lg(l.b,fS(l.a['']))} = ${fS(v[i])}`),`Answer: ${fS(s)}`]}
    const out=[],P=L.map(l=>({s:l.k[0]<0?-1:1,n:fp(l),l}));
    const line=f=>P.map((p,i)=>(p.s<0?' − ':i?' + ':'')+f(p)).join('').trim();
    if(L.some(l=>Math.abs(l.k[0])!==1||l.k[1]>1))out.push(`Use n log M = log M^(n): ${line(p=>lg(b,fS(p.n)))}`);
    let N=[1,1];P.forEach(p=>N=p.s>0?fMul(N,p.n):fDiv(N,p.n));
    if(P.length>1){const ex=P.map((p,i)=>(p.s<0?(i?' ÷ ':'1 ÷ '):i?' × ':'')+fS(p.n)).join('');out.push(`${P.some(p=>p.s>0)&&P.filter(p=>p.s>0).length>1?'Adding logs multiplies the numbers. ':''}${P.some(p=>p.s<0)?'Subtracting logs divides the numbers. ':''}So we get log${subS(b)} (${ex}) = ${lg(b,fS(N))}`)}
    const r=logF([+b,1],N),T=A.c[0]?` ${A.c[0]<0?'−':'+'} ${fS([Math.abs(A.c[0]),A.c[1]])}`:'';
    if(r){if(r[0])out.push(`${fS(N)} = ${pw(b,fS(r))}`);out.push(`Answer: ${T?`${fS(r)}${T} = `:''}${fS(fAdd(r,A.c))}`)}else out.push(`Answer: ${lg(b,fS(N))}${T} ≈ ${near4(Math.log(fV(N))/Math.log(+b)+fV(A.c))}`);
    return out}
  if(!B||!same||L.some(l=>l.k[1]>1||Math.abs(l.k[0])>2))return null;
  const vs=[...new Set(L.flatMap(l=>pVars(l.a)))];if(vs.length!==1)return null;const v=vs[0],out=[];
  let num={'':[1,1]},den={'':[1,1]};for(const l of L)for(let j=0;j<Math.abs(l.k[0]);j++)l.k[0]>0?num=pMul(num,l.a):den=pMul(den,l.a);
  let c=fNeg(A.c);if(!pVars(num).length&&pVars(den).length&&!pVars(den).every(x=>pVars(num).includes(x))){[num,den]=[den,num];c=fNeg(c)}
  const one=pS(den)==='1';let V;
  if(c[1]===1)V=fPow([+b,1],c[0]);else{const x=(+b)**fV(c);if(Math.abs(x-Math.round(x))>1e-9)return null;V=[Math.round(x),1]}
  if(!c[0]&&!one)out.push(L.length>2?`Use the laws of logs: ${lg(b,pS(num))} = ${lg(b,pS(den))}`:'',`The logs are equal, so ${pS(num)} = ${pS(den)}`);
  else{if(L.length>1||L[0].k[0]!==1)out.push(`Use the laws of logs: log${subS(b)} ${one?`(${pS(num)})`:`[${br(num)} ÷ ${br(den)}]`} = ${fS(c)}`);
    out.push(`Change to power form: ${one?pS(num):`${br(num)} ÷ ${br(den)}`} = ${pw(b,fS(c))} = ${fS(V)}`)}
  const q=pMul(den,{'':V}),D=pAdd(num,q,-1),d=pDeg(D);if(d<1||d>2)return null;if(!one&&c[0])out.push(`${pS(num)} = ${pS(q)}`);
  let R;if(d===1){const r=solveLinear(num,q);out.push(...r.out);R=[fV(r.r)]}
  else{const a=fV(pC(D,v+v)),bb=fV(pC(D,v)),cc=fV(pC(D,'')),dd=bb*bb-4*a*cc,z=solveQuad(num,q);if(!z)return null;out.push(...z);if(dd<0)return out.filter(Boolean);R=[...new Set([(-bb+Math.sqrt(dd))/2/a,(-bb-Math.sqrt(dd))/2/a])]}
  const at=(p,x)=>Object.entries(p).reduce((s,[m,k])=>s+fV(k)*x**m.length,0),ok=R.filter(x=>L.every(l=>at(l.a,x)>1e-9)),nice=x=>{for(let d=1;d<=60;d++)if(Math.abs(x*d-Math.round(x*d))<1e-9)return fS(fr(Math.round(x*d),d));return near4(x)};
  if(ok.length<R.length)out.push(`Check: a log needs a positive number, so ${R.filter(x=>!ok.includes(x)).map(x=>`${v} = ${nice(x)}`).join(' and ')} is not allowed`,ok.length?`Answer: ${ok.map(x=>`${v} = ${nice(x)}`).join(' or ')}`:'There is no answer.');
  return out.filter(Boolean)}
function powTask(t){
  let m=t.replace(/\s/g,'').match(/^(\d+(?:\/\d+)?|\(\d+\/\d+\))\^(?:\((-?\d+)(?:\/(\d+))?\)|(-?\d+))$/);
  if(m){const b=toF(m[1]),p=+(m[2]??m[4]),q=+(m[3]||1);if(!q||Math.abs(p)>12||q>6||(q===1&&p>=0)||!b[0])return null;const e=fr(p,q),r=[b[0],b[1]].map(x=>Math.round(x**(1/e[1])));const exact=r[0]**e[1]===b[0]&&r[1]**e[1]===b[1],bs=b[1]>1?`(${fS(b)})`:fS(b),out=[];
    let cur=b;if(e[0]<0){cur=fr(b[1],b[0]);out.push(`A negative power means turn it over: ${pw(bs,fS(e))} = ${b[1]>1?pw(cur[1]>1?`(${fS(cur)})`:fS(cur),fS([-e[0],e[1]])):`1 ÷ ${pw(bs,fS([-e[0],e[1]]))}`}`)}
    if(e[1]>1){const nm={2:'square',3:'cube',4:'fourth',5:'fifth',6:'sixth'}[e[1]];if(!exact)return null;const R=fr(r[0],r[1]);out.push(`The bottom of the power is a root. The ${nm} root of ${fS(b)} is ${fS(R)}`);if(Math.abs(e[0])!==1)out.push(`The top is a power: ${pw(R[1]>1?`(${fS(R)})`:fS(R),Math.abs(e[0]))} = ${fS(fPow(R,Math.abs(e[0])))}`);out.push(`Answer: ${fS(fPow(R,e[0]))}`)}else out.push(`Answer: ${fS(fPow(b,e[0]))}`);return out}
  m=t.replace(/\s/g,'').match(/^(\d+)\^(\([^()]*[a-z][^()]*\)|\d*[a-z])=(?:(\d+)\^(\([^()]+\)|\d*[a-z]|\d+)|(\d+(?:\.\d+)?(?:\/\d+)?))$/);if(!m)return null;
  const a=+m[1],E=pParse(m[2]),vs=pVars(E);if(vs.length!==1||a<2||a>1e6||pDeg(E)>2)return null;const v=vs[0],[g,k]=rootOf(a),out=[];
  let P=pMul(E,{'':[k,1]}),Q;
  if(m[3]){const[h,j]=rootOf(+m[3]);if(h!==g)return null;const F=pParse(m[4]);if(pVars(F).some(x=>x!==v))return null;Q=pMul(F,{'':[j,1]})}
  else{const N=toF(m[5]);if(fV(N)<=0)return['A power of a positive number is always positive, so there is no answer.'];const r=logF([g,1],N);
    if(!r){if(pDeg(E)>1)return null;const w=Math.log(fV(N))/Math.log(a),ax=fV(pC(E,v)),bb=fV(pC(E,''));return[`${fS(N)} is not a simple power of ${a}, so take logs of both sides`,`${/ /.test(pS(E))?`(${pS(E)})`:pS(E)} log ${a} = log ${fS(N)}`,`${pS(E)} = log ${fS(N)} ÷ log ${a} ≈ ${near4(w)}`,...(ax===1&&!bb?[]:[`${v} ≈ ${near4((w-bb)/ax)}`])]}
    Q=r[0]?{'':r}:{}}
  if(k>1||!m[3]||+m[3]!==g)out.push(`Write both sides as powers of ${g}: ${pw(g,pS(P))} = ${pw(g,pS(Q))}`);
  out.push(`The bases are the same, so the powers are equal: ${pS(P)} = ${pS(Q)}`);const D=pAdd(P,Q,-1),d=pDeg(D);if(!d)return[...out,pS(D)==='0'?`This is true for every value of ${v}.`:`The ${v} terms cancel and the two sides are not equal, so there is no answer.`];if(d>2)return null;
  const z=d===1?solveLinear(P,Q).out:solveQuad(P,Q);if(!z)return null;return[...out,...z.filter(x=>x!==`${pS(P)} = ${pS(Q)}`)]}
const EX={sin:{0:'0',30:'1/2',45:'√2/2',60:'√3/2',90:'1'},cos:{0:'1',30:'√3/2',45:'√2/2',60:'1/2',90:'0'},tan:{0:'0',30:'1/√3',45:'1',60:'√3',90:null}},rad=Math.PI/180;
const tVal=(f,d)=>{const r=((d%360)+360)%360;let q=1,a=r;if(r>90&&r<=180){q=2;a=180-r}else if(r>180&&r<=270){q=3;a=r-180}else if(r>270){q=4;a=360-r}const s=f==='sin'?q<3:f==='cos'?q===1||q===4:q%2,x=EX[f][a];return{r,q,a,pos:!!s,ex:x===undefined?null:x,v:f==='tan'&&a===90?null:+Math[f](r*rad).toFixed(10)}};
const deg1=x=>{const r=Math.round(x);return Math.abs(x-r)<1e-6?String(r):x.toFixed(1)};
function trigTask(t0){
  let t=t0.replace(/\b(a |the )?right[- ]?(angled?)?[- ]?triangle|triangle/g,' ').replace(/theta/g,'θ').replace(/\bsine\b/g,'sin').replace(/\bcosine\b/g,'cos').replace(/\btangent\b/g,'tan').replace(/pi\b/g,'π').replace(/(sin|cos|tan)\s+of\s+/g,'$1 ').replace(/\b(sin|cos|tan)(?=\d)/g,'$1 '),m;
  if(m=t.match(/^(?:convert |change |express )?(-?\d+(?:\.\d+)?)\s*(?:°|degrees?)\s*(?:in|to|into)\s*radians?$/)){const f=fDiv(toF(m[1]),[180,1]),n=Math.abs(f[0]),s=(f[0]<0?'−':'')+(n===1?'':n)+'π'+(f[1]>1?'/'+f[1]:'');return['180° = π radians, so multiply by π/180',`${m[1]}° = ${m[1]}π/180 = ${f[0]?s:0} radians ≈ ${near4(fV(f)*Math.PI)}`]}
  if(m=t.match(/^(?:convert |change |express )?(\d*)\s*π\s*(?:\/\s*(\d+))?\s*(?:radians?)?\s*(?:in|to|into)\s*degrees?$/))return['π radians = 180°, so multiply by 180/π',`${m[1]||''}π${m[2]?'/'+m[2]:''} = ${m[1]&&m[1]!=='1'?m[1]+' × ':''}180°${m[2]?' ÷ '+m[2]:''} = ${near4((+m[1]||1)*180/(+m[2]||1))}°`];
  if(m=t.match(/^(?:convert |change |express )?(\d+(?:\.\d+)?)\s*radians?\s*(?:in|to|into)\s*degrees?$/))return['π radians = 180°, so multiply by 180/π',`${m[1]} × 180 ÷ π ≈ ${near4(+m[1]*180/Math.PI)}°`];
  // right-angled triangle
  if(/hyp|opposite|adjacent/.test(t)&&!/what (is|does|are)\s+(the |a |an )?(hyp|opp|adj)\w*( side)?( mean)?$/.test(t0)){
    t=t.replace(/opposite (?:to )?(?:the )?angle/g,'opposite').replace(/adjacent (?:to )?(?:the )?angle/g,'adjacent');const K={},re=/(hyp|opp|adj|angle)[a-z]*((?:(?!hyp|opp|adj|angle)[^\d]){0,16})(\d+(?:\.\d+)?)/g;while(m=re.exec(t))if(!(m[1] in K))K[m[1]]=+m[3];
    const want=['hyp','opp','adj','angle'].filter(k=>new RegExp(k).test(t)&&!(k in K));let W=want.length===1?want[0]:(t.match(/(?:find|calculate|what is|determine)\s+(?:the\s+)?(?:length of\s+)?(?:the\s+)?(hyp|opp|adj|angle)/)||[])[1];
    if(W==='hyp'&&!Object.keys(K).length&&(m=t.match(/(\d+(?:\.\d+)?)\s*(?:cm|m|km)?\s*(?:and|by|,)\s*(\d+(?:\.\d+)?)/))){K.opp=+m[1];K.adj=+m[2]}
    const fq=(t.match(/(?:find|calculate|what is|determine|write|state)\s+(?:the\s+)?(?:value of\s+)?((?:(?:sin|cos|tan) ?\(?[a-zθ]\)?(?:\s*(?:,|and)\s*)?)+)/)||[])[1];if(fq&&!('angle' in K)&&Object.keys(K).length===2){let{hyp:h,opp:o,adj:a}=K,q=x=>{const[k,n]=surd(Math.round(x));return n===1?String(k):`${k===1?'':k}√${n}`};if([h,o,a].some(x=>x!==undefined&&(x%1||x<1)))return null;if(h&&(o>=h||a>=h))return['The hypotenuse must be the longest side. Check your numbers.'];const V={o:o??q(h*h-a*a),a:a??q(h*h-o*o),h:h??q(o*o+a*a)},rt=(x,y)=>/√/.test(''+x+y)?`${x}/${y}`:fS(fr(+x,+y)),F=[...new Set(fq.match(/sin|cos|tan/g))],W={sin:['o','h'],cos:['a','h'],tan:['o','a']},miss=h===undefined?'h':o===undefined?'o':'a',use=F.some(f=>W[f].includes(miss)),vn=fq.match(/(?:sin|cos|tan) ?\(?([a-zθ])/)[1];return[...(use?[`Pythagoras: ${{h:'hypotenuse',o:'opposite',a:'adjacent'}[miss]} = ${V[miss]}`]:[]),'sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent',F.map(f=>`${f} ${vn} = ${rt(V[W[f][0]],V[W[f][1]])}`).join(', ')]}const nm={hyp:'hypotenuse',opp:'opposite',adj:'adjacent',angle:'angle'},k=Object.keys(K);if(!W||k.length<2||K[W])return null;const{hyp:h,opp:o,adj:a,angle:g}=K;
    if(g!==undefined&&(g<=0||g>=90))return null;if(h&&(o>=h||a>=h))return['The hypotenuse must be the longest side. Check your numbers.'];
    if(W==='angle'){const[f,p,q,r]=o&&h?['sin','opposite','hypotenuse',o/h]:a&&h?['cos','adjacent','hypotenuse',a/h]:['tan','opposite','adjacent',o/a],n={opposite:o,adjacent:a,hypotenuse:h};return[`${f} θ = ${p} ÷ ${q} = ${n[p]} ÷ ${n[q]} = ${near4(r)}`,`θ = ${f}^(−1) (${near4(r)}) = ${deg1(Math[{sin:'asin',cos:'acos',tan:'atan'}[f]](r)/rad)}°`]}
    if(g===undefined){const s=x=>+(x*x).toFixed(6),v=W==='hyp'?s(o)+s(a):s(h)-s(o||a);return['Pythagoras: hypotenuse^(2) = opposite^(2) + adjacent^(2)',W==='hyp'?`hypotenuse^(2) = ${o}^(2) + ${a}^(2) = ${near4(v)}`:`${nm[W]}^(2) = ${h}^(2) − ${o||a}^(2) = ${near4(v)}`,`${nm[W]} = √${near4(v)} = ${+Math.sqrt(v).toFixed(2)}`]}
    const known=k.find(x=>x!=='angle'),S=new Set([W,known]),f=!S.has('adj')?'sin':!S.has('opp')?'cos':'tan',[p,q]={sin:['opp','hyp'],cos:['adj','hyp'],tan:['opp','adj']}[f],x=Math[f](g*rad),r=W===p?K[known]*x:K[known]/x;
    return[`Use ${f} because it links the ${nm[p]} and the ${nm[q]}: ${f} ${g}° = ${nm[p]} ÷ ${nm[q]}`,W===p?`${nm[W]} = ${K[known]} × ${f} ${g}° = ${K[known]} × ${near4(x)}`:`${nm[W]} = ${K[known]} ÷ ${f} ${g}° = ${K[known]} ÷ ${near4(x)}`,`${nm[W]} = ${+r.toFixed(2)}`]}
  t=t.replace(/°|\bdegrees?\b/g,'').replace(/\s+/g,' ').trim();
  // given one ratio, find the others
  if(m=t.match(/(?:if|given)?.*?\b(sin|cos|tan)\s*\(?([a-zθ])\)?\s*=\s*(\d+)\s*\/\s*(\d+)\b.*\b(?:find|calculate|what is|evaluate)\b(.*)$/)||t0.match(/^\0$/)){
    const f=m[1],p=+m[3],q=+m[4],v=m[2],w=[...new Set(m[5].match(/sin|cos|tan/g)||[])].filter(x=>x!==f);if(!w.length||(f!=='tan'&&p>=q)||!p)return null;
    let o,a,h;if(f==='sin'){o=p;h=q;a=h*h-o*o}else if(f==='cos'){a=p;h=q;o=h*h-a*a}else{o=p;a=q;h=o*o+a*a}const third=f==='sin'?a:f==='cos'?o:h,[k,n]=surd(third),s=n===1?String(k):`${k===1?'':k}√${n}`,nm=f==='sin'?'adjacent':f==='cos'?'opposite':'hypotenuse';
    const T={o:f==='cos'?s:String(o),a:f==='sin'?s:String(a),h:f==='tan'?s:String(h)},rat=(x,y)=>/√/.test(x+y)?`${x}/${y}`:fS(fr(+x,+y));
    return[`Take ${v} as an acute angle in a right-angled triangle: ${{sin:'opposite',cos:'adjacent',tan:'opposite'}[f]} = ${p}, ${f==='tan'?'adjacent':'hypotenuse'} = ${q}`,`Pythagoras: ${nm} = √(${f==='tan'?`${p}^(2) + ${q}^(2)`:`${q}^(2) − ${p}^(2)`}) = ${s}`,w.map(x=>`${x} ${v} = ${x==='sin'?rat(T.o,T.h):x==='cos'?rat(T.a,T.h):rat(T.o,T.a)}`).join(', ')]}
  t=t.replace(LEAD,'').trim();
  if(m=t.match(/^(?:(sin|cos|tan)\s*\^\s*\(?-1\)?|arc\s?(sin|cos|tan)|inverse (sin|cos|tan))\s*\(?\s*(-?\d+(?:\.\d+)?(?:\/\d+)?)\s*\)?$/)){const f=m[1]||m[2]||m[3],x=fV(toF(m[4]));if(f!=='tan'&&Math.abs(x)>1)return[`${f} is never more than 1 or less than −1, so there is no answer.`];return[`This asks: which angle has ${f} = ${m[4].replace('-','−')}?`,`Answer: ${deg1(Math[{sin:'asin',cos:'acos',tan:'atan'}[f]](x)/rad).replace('-','−')}°`]}
  t=t.replace(/(sin|cos|tan)\s*\^\s*\(?2\)?\s*\(?(-?\d+(?:\.\d+)?)\)?/g,'($1 $2)^2');
  const piArg=s=>s.replace(/\(?\s*(\d*)\s*π\s*(?:\/\s*(\d+))?\s*\)?/,(x,a,b)=>String((+a||1)*180/(+b||1)));
  t=t.replace(/(sin|cos|tan)\s*(\(\s*\d*\s*π\s*(?:\/\s*\d+)?\s*\)|\d*\s*π\s*(?:\/\s*\d+)?)/g,(x,f,a)=>f+' '+piArg(a));
  if(m=t.match(/^(sin|cos|tan)\s*\(?\s*(-?\d+(?:\.\d+)?)\s*\)?$/)){const f=m[1],d=+m[2],T=tVal(f,d),out=[],D=x=>x<0?`(−${-x}°)`:x+'°';
    if(T.v===null)return[`tan ${D(d)} has no value, because cos ${D(d)} = 0 and we cannot divide by 0.`];
    if(d!==T.r)out.push(`Add or subtract 360° until the angle is between 0° and 360°: ${D(T.r)}`);
    if(T.q>1&&T.r%90)out.push(`${D(T.r)} is in the ${['','','second','third','fourth'][T.q]} quadrant, where ${f} is ${T.pos?'positive':'negative'}. The angle to use is ${T.q===2?`180° − ${D(T.r)}`:T.q===3?`${D(T.r)} − 180°`:`360° − ${D(T.r)}`} = ${D(+T.a.toFixed(4))}`);
    let ex=T.ex;const sg=T.v<0&&ex!=='0'?'−':'';out.push(ex!==null&&ex!==undefined?`${f} ${D(d)} = ${sg}${ex}${/√|\//.test(ex)?` (${near4(T.v)})`:''}`:`${f} ${D(d)} ≈ ${near4(T.v)}`);return out}
  // several values together, such as sin 30 + cos 60
  if(/(sin|cos|tan)\s*\(?-?\d/.test(t)&&!/[=<>a-zθ]/.test(t.replace(/sin|cos|tan/g,''))){const out=[],seen=new Set;let bad=false,exact=true;const num=t.replace(/(sin|cos|tan)\s*(?:\(\s*(-?\d+(?:\.\d+)?)\s*\)|(-?\d+(?:\.\d+)?))/g,(x,f,a,b)=>{const d=+(a??b),T=tVal(f,d);if(T.v===null){bad=true;return'0'}const s=T.v<0&&T.ex!=='0'?'−':'',l=`${f} ${String(d).replace('-','−')}° = ${T.ex?`${s}${T.ex}`:near4(T.v)}`;if(!seen.has(l)){seen.add(l);out.push(l)}if(!T.ex||/√/.test(T.ex))exact=false;return`(${T.v<0?'-':''}${T.ex&&!/√/.test(T.ex)?T.ex:Math.abs(T.v).toFixed(10)})`});
    if(bad)return null;const z=calc(num.replace(/(\d|\))\s*\(/g,'$1*('));if(z===null)return null;let a=near4(z);if(exact||true)for(let d=1;d<=48;d++)if(Math.abs(z*d-Math.round(z*d))<1e-8){a=fS(fr(Math.round(z*d),d));break}return[...out,`Answer: ${a}`]}
  // equations such as 2 sin x = 1
  t=t.replace(/[,\s]*(?:for|where|in the range|between|when|if|given that)?\s*0\s*(?:<=|<|to|and)\s*(?:[a-zθ]\s*(?:<=|<)\s*)?360.*$/,'').replace(/[,\s]*(?:,|and|where|if)\s*[a-zθ] is (?:an )?acute.*$/,'').replace(/[,\s]*(?:for|find) [a-zθ]$/,'').trim();
  if(m=t.match(/^(-?\d*(?:\.\d+)?)\s*\*?\s*(sin|cos|tan)\s*\(?\s*([a-zθ])\s*\)?\s*([+-]\s*√?\d+(?:\.\d+)?(?:√\d+)?(?:\/\d+)?)?\s*=\s*([-\d√./()\s]+)$/)){
    const k=m[1]===''?1:m[1]==='-'?-1:+m[1],f=m[2],v=m[3],b=m[4]?m[4][0]==='-'?-calc(m[4].slice(1)):calc(m[4].slice(1)):0,c=calc(m[5]);if(c===null||!k)return null;const y=(c-b)/k,out=[],S=x=>/√/.test(x)?x:near4(calc(x)),fx=()=>{for(let d=1;d<=20;d++)if(Math.abs(y*d-Math.round(y*d))<1e-9)return fS(fr(Math.round(y*d),d));const w=Object.values(EX[f]).find(e=>e&&Math.abs(calc(e.replace(/√(\d)/g,'√$1'))-Math.abs(y))<1e-9);return w?(y<0?'−':'')+w:near4(y)};
    if(b||k!==1)out.push(`Make ${f} ${v} the subject: ${f} ${v} = ${fx()}`);if(f!=='tan'&&Math.abs(y)>1+1e-12)return[...out,`${f} ${v} can never be more than 1 or less than −1, so there is no answer.`];
    const r=Math[{sin:'asin',cos:'acos',tan:'atan'}[f]](Math.min(1,Math.abs(y))*(f==='tan'?0:1)+(f==='tan'?Math.abs(y):0))/rad;let A;
    if(f==='sin')A=y>=0?[r,180-r]:[180+r,360-r];else if(f==='cos')A=y>=0?[r,360-r]:[180-r,180+r];else A=y>=0?[r,180+r]:[180-r,360-r];
    if(Math.abs(y)<1e-12)A=f==='cos'?[90,270]:[0,180,360];else if(f==='cos'&&Math.abs(y-1)<1e-12)A=[0,360];
    A=[...new Set(A.map(deg1))];out.push(`The acute angle with ${f} = ${fx().replace('−','')} is ${deg1(r)}°`);
    if(Math.abs(y)>1e-12&&!(f!=='tan'&&Math.abs(Math.abs(y)-1)<1e-12))out.push(`${f} is ${y>0?'positive':'negative'} in the ${{sin:y>0?'first and second':'third and fourth',cos:y>0?'first and fourth':'second and third',tan:y>0?'first and third':'second and fourth'}[f]} quadrants`);
    out.push(`From 0° to 360°: ${v} = ${A.map(x=>x+'°').join(' or ')}`);return out}
  return null}
function calc(s){s=s.replace(/−/g,'-').replace(/\s/g,'');let i=0,bad=false;const E=()=>{let v=T();while(s[i]==='+'||s[i]==='-')v=s[i++]==='+'?v+T():v-T();return v},T=()=>{let v=F();while(s[i]==='*'||s[i]==='/')v=s[i++]==='*'?v*F():v/F();return v},F=()=>{if(s[i]==='-'){i++;return-F()}const b=A();if(s[i]==='^'){i++;return b**F()}return b},A=()=>{if(s[i]==='√'){i++;return Math.sqrt(A())}if(s[i]==='('){i++;const v=E();if(s[i++]!==')')bad=true;return v}const m=s.slice(i).match(/^\d+(\.\d+)?/);if(!m){bad=true;i=1e9;return 0}i+=m[0].length;let v=+m[0];if(s[i]==='√')v*=F();return v};const v=E();return bad||i<s.length||!isFinite(v)?null:v}
function mathsMore(text){
  try{let t=mNorm(text).replace(/[?.!]+\s*$/,'').replace(/\s+/g,' ').trim();
    if(/sin|cos|tan(?!z)|radian|degree|hyp|opposite|adjacent/.test(t)){const r=trigTask(t);if(r)return r}
    t=t.replace(LEAD,'').replace(/[\s,]+for [a-z]$/,'').trim();
    if(/\blog|\blg\b/.test(t)){const r=logTask(t);if(r)return r}
    if(/\^/.test(t))return powTask(t);return null
  }catch{return null}}
