/* ---------- maths solver ----------
   Works with exact fractions. Solves linear, quadratic and simultaneous equations and linear inequalities; expands, simplifies and factorises. */
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const fr=(n,d=1)=>{if(!d||!Number.isSafeInteger(n)||!Number.isSafeInteger(d))throw 0;if(d<0){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]};
const fAdd=(a,b)=>fr(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),fMul=(a,b)=>fr(a[0]*b[0],a[1]*b[1]),fNeg=a=>[-a[0]||0,a[1]],fSub=(a,b)=>fAdd(a,fNeg(b)),fDiv=(a,b)=>fr(a[0]*b[1],a[1]*b[0]),fEq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const fS=a=>(a[0]<0?'−':'')+Math.abs(a[0])+(a[1]>1?'/'+a[1]:''),fDec=a=>a[1]>1?` (${+(a[0]/a[1]).toFixed(3)})`.replace('-','−'):'';
// a polynomial is {monomial:fraction}; monomials look like '', x, xx, xy
const pAdd=(a,b,k=1)=>{const o={...a};for(const m in b)o[m]=fAdd(o[m]||[0,1],k===1?b[m]:fNeg(b[m]));for(const m in o)if(!o[m][0])delete o[m];return o};
const pMul=(a,b)=>{let o={};for(const m in a)for(const n in b){const k=[...m+n].sort().join('');if(k.length>4)throw 0;o=pAdd(o,{[k]:fMul(a[m],b[n])})}return o};
const pVars=p=>[...new Set(Object.keys(p).join(''))].sort(),pDeg=p=>Math.max(0,...Object.keys(p).map(m=>m.length)),pC=(p,m)=>p[m]||[0,1];
const mono=m=>[...new Set(m)].map(v=>{const k=[...m].filter(x=>x===v).length;return v+(k>1?`^(${k})`:'')}).join('');
function pS(p){const ks=Object.keys(p).sort((a,b)=>b.length-a.length||(a<b?-1:1));if(!ks.length)return'0';
  return ks.map((m,i)=>{const c=p[m],neg=c[0]<0,a=[Math.abs(c[0]),c[1]],t=!m?fS(a):(a[0]===1&&a[1]===1?'':a[1]>1?`(${fS(a)})`:fS(a))+mono(m);return(i?neg?' − ':' + ':neg?'−':'')+t}).join('')}
function pParse(t){
  let i=0;const e=t.replace(/\s/g,'');
  const E=()=>{let v=T();while(e[i]==='+'||e[i]==='-')v=e[i++]==='+'?pAdd(v,T()):pAdd(v,T(),-1);return v},
    T=()=>{let v=U();for(;;){if(e[i]==='*'){i++;v=pMul(v,U())}else if(e[i]==='/'){i++;const d=U();if(pDeg(d)||!d[''])throw 0;v=pMul(v,{'':fDiv([1,1],d[''])})}else if(i<e.length&&/[a-z(\d]/.test(e[i]))v=pMul(v,W());else return v}},
    U=()=>{if(e[i]==='-'){i++;return pMul({'':[-1,1]},U())}if(e[i]==='+'){i++;return U()}return W()},
    W=()=>{let b=A();if(e[i]==='^'){i++;const m=e.slice(i).match(/^(?:\((\d)\)|(\d))/),pn=m&&+(m[1]??m[2]);if(!m||pn>4)throw 0;i+=m[0].length;let r={'':[1,1]};for(let k=0;k<pn;k++)r=pMul(r,b);return r}return b},
    A=()=>{if(e[i]==='('){i++;const v=E();if(e[i++]!==')')throw 0;return v}
      const m=e.slice(i).match(/^\d+(\.\d+)?/);if(m){i+=m[0].length;const d=(m[1]||'.').length-1;const n=Math.round(+m[0]*10**d);return n?{'':fr(n,10**d)}:{}}
      if(/[a-z]/.test(e[i]||''))return{[e[i++]]:[1,1]};throw 0};
  const v=E();if(i<e.length)throw 0;return v}
const mNorm=t=>t.toLowerCase().replace(/[−–]/g,'-').replace(/×|\btimes\b/g,'*').replace(/÷|\bdivided by\b/g,'/').replace(/²|\bsquared\b/g,'^2').replace(/³|\bcubed\b/g,'^3').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/\bequals?\b|\bis equal to\b/g,'=').replace(/\bplus\b/g,'+').replace(/\bminus\b/g,'-').replace(/(\d),(?=\d{3}\b)/g,'$1');
const isMaths=t=>/^[\d\s.+\-*/^()=<>a-z]+$/.test(t)&&!/[a-z]{4,}/.test(t)&&new Set(t.match(/[a-z]/g)||[]).size<=3;
function solveLinear(p,q,op='='){
  if(!pVars(p).length&&pVars(q).length){[p,q]=[q,p];op={'<':'>','>':'<','<=':'>=','>=':'<=','=':'='}[op]}
  const v=pVars(pAdd(p,q,-1))[0],out=[],L=pAdd(p,q,-1),a=pC(L,v),b=fNeg(pC(L,''));let P=p,Q=q;
  if(!v)return null;
  const flip={'<':'>','>':'<','<=':'>=','>=':'<=','=':'='},sh=o=>({'<=':'≤','>=':'≥'}[o]||o);
  const qv=pC(Q,v),pc=pC(P,'');
  if(qv[0]){const m={[v]:qv};P=pAdd(P,m,-1);Q=pAdd(Q,m,-1);out.push(`${qv[0]>0?'Subtract':'Add'} ${pS({[v]:[Math.abs(qv[0]),qv[1]]})} ${qv[0]>0?'from':'to'} both sides: ${pS(P)} ${sh(op)} ${pS(Q)}`)}
  if(pc[0]){const m={'':pc};P=pAdd(P,m,-1);Q=pAdd(Q,m,-1);out.push(`${pc[0]>0?'Subtract':'Add'} ${fS([Math.abs(pc[0]),pc[1]])} ${pc[0]>0?'from':'to'} both sides: ${pS(P)} ${sh(op)} ${pS(Q)}`)}
  if(!(a[0]===1&&a[1]===1)){if(a[1]>1)out.push(`Multiply both sides by ${fS(fDiv([1,1],a))}`);else out.push(`Divide both sides by ${fS(a)}${a[0]<0&&op!=='='?'. Dividing by a negative number turns the sign round':''}`)}
  const r=fDiv(b,a),end=`${v} ${sh(a[0]<0?flip[op]:op)} ${fS(r)}${fDec(r)}`;if(!out.at(-1)?.endsWith(': '+end))out.push(end);return{out,r,v}}
// writes √n as a√b
const surd=n=>{let k=1;for(let i=2;i*i<=n;i++)while(n%(i*i)===0){n/=i*i;k*=i}return[k,n]};
function factorQ(a,b,c){ // whole numbers a>0; returns [[p,q],[r,s]] with (px+q)(rx+s)
  for(let p=1;p<=Math.sqrt(a);p++){if(a%p)continue;const r=a/p;if(!c)return null;for(let q=-Math.abs(c);q<=Math.abs(c);q++){if(!q||c%q)continue;const s=c/q;if(p*s+q*r===b)return[[p,q],[r,s]]}}return null}
const brk=(p,q,v)=>q?`(${p===1?'':p}${v} ${q<0?'−':'+'} ${Math.abs(q)})`:`${p===1?'':p}${v}`;
function wholeQ(L,v){const cs=[pC(L,v+v),pC(L,v),pC(L,'')],m=cs.reduce((x,c)=>x*c[1]/gcd(x,c[1]),1);let k=cs.map(c=>c[0]*m/c[1]);const g=k.reduce((x,y)=>gcd(x,y),0)||1;k=k.map(x=>x/g*(k[0]<0?-1:1));return k}
function solveQuad(p,q){
  const L=pAdd(p,q,-1),v=pVars(L)[0],[a,b,c]=wholeQ(L,v),out=[],W={[v+v]:[a,1],[v]:[b,1],'':[c,1]};for(const m in W)if(!W[m][0])delete W[m];
  if(Math.abs(c)>1e6||a>1e4)return null;
  out.push(`Write it as: ${pS(W)} = 0`);
  if(!b){const r=fr(-c,a);if(r[0]<0)return[...out,`${v}^(2) = ${fS(r)}. No real number has a negative square, so there is no real answer.`];
    const s=Math.sqrt(r[0]),t=Math.sqrt(r[1]);out.push(`${v}^(2) = ${fS(r)}`);return[...out,s%1||t%1?`${v} = ±√${r[1]>1?`(${fS(r)})`:fS(r)} = ±${+Math.sqrt(r[0]/r[1]).toFixed(3)}`:r[0]?`${v} = ${fS([s,t])} or ${v} = −${fS([s,t])}`:`${v} = 0`]}
  if(!c){const g=gcd(a,b),r=fr(-b,a);return[...out,`Take out the common factor: ${g===1?'':g}${v}${brk(a/g,b/g,v)} = 0`,`${v} = 0 or ${v} = ${fS(r)}${fDec(r)}`]}
  const D=b*b-4*a*c,f=D>=0&&factorQ(a,b,c);
  if(f){const[[p1,q1],[p2,q2]]=f,r1=fr(-q1,p1),r2=fr(-q2,p2),m=q1*p2,n=q2*p1;
    out.push(`Find two numbers that multiply to ${fS([a*c,1])} and add to ${fS([b,1])}: ${fS([m,1])} and ${fS([n,1])}`,`Factorise: ${brk(p1,q1,v)}${brk(p2,q2,v)} = 0`,fEq(r1,r2)?`${v} = ${fS(r1)} (twice)`:`${v} = ${fS(r1)}${fDec(r1)} or ${v} = ${fS(r2)}${fDec(r2)}`);return out}
  out.push(`It does not factorise with whole numbers, so use the formula ${v} = [−b ± √(b^(2) − 4ac)] ÷ 2a`,`a = ${fS([a,1])}, b = ${fS([b,1])}, c = ${fS([c,1])}`,`b^(2) − 4ac = ${b*b} − 4(${a})(${fS([c,1])}) = ${fS([D,1])}`);
  if(D<0)return[...out,'This is negative, so there are no real roots.'];
  const[k,n]=surd(D),g=gcd(gcd(b,k),2*a),B=-b/g,K=k/g,d=2*a/g,x=[(-b+Math.sqrt(D))/2/a,(-b-Math.sqrt(D))/2/a].map(y=>String(+y.toFixed(2)).replace('-','−')),top=`${fS([B,1])} ± ${K===1?'':K}√${n}`;
  return[...out,`${v} = ${d===1?top:`(${top}) ÷ ${d}`}`,`${v} ≈ ${x[0]} or ${v} ≈ ${x[1]}`]}
function solveTwo(e1,e2){
  const A=e1.map(pParse),B=e2.map(pParse),L=pAdd(A[0],A[1],-1),M=pAdd(B[0],B[1],-1),vs=[...new Set([...pVars(L),...pVars(M)])].sort();if(vs.length!==2)return null;const[x,y]=vs;
  if(pDeg(L)>1||pDeg(M)>1)return quadLine(L,M,x,y);
  const st=P=>({l:pAdd(P,{'':pC(P,'')},-1),r:fNeg(pC(P,''))}),show=(P,n)=>`${pS(P.l)} = ${fS(P.r)}   (${n})`,p=st(L),q=st(M),out=[show(p,1),show(q,2)];
  const a=[pC(L,x),pC(L,y)],b=[pC(M,x),pC(M,y)],det=fSub(fMul(a[0],b[1]),fMul(b[0],a[1]));
  if(!det[0])return[...out,'The two lines are parallel or the same, so there is no single answer.'];
  const whole=[...a,...b].every(c=>c[1]===1);let pick=y,keep=x,i=1; // remove the letter whose coefficients match best
  const cost=k=>!a[k][0]||!b[k][0]?0:whole?Math.abs(a[k][0]*b[k][0])/gcd(a[k][0],b[k][0]):1;if(cost(0)<cost(1)){pick=x;keep=y;i=0}
  const scale=(P,k)=>({l:pMul(P.l,{'':k}),r:fMul(P.r,k)});let kv;
  const one=!a[i][0]?p:!b[i][0]?q:null;let E;
  if(one){E=one;out.push(`Equation (${one===p?1:2}) has only ${keep}`)}
  else{let k1=[1,1],k2=[1,1];if(whole){const l=Math.abs(a[i][0]*b[i][0])/gcd(a[i][0],b[i][0]);k1=[l/Math.abs(a[i][0]),1];k2=[l/Math.abs(b[i][0]),1]}else{k1=[Math.abs(b[i][0]),b[i][1]];k2=[Math.abs(a[i][0]),a[i][1]]}
    let P=p,Q=q,n1=1,n2=2,n=3;if(k1[0]!==1||k1[1]!==1){P=scale(p,k1);n1=n++;out.push(`Multiply (1) by ${fS(k1)}: ${show(P,n1)}`)}if(k2[0]!==1||k2[1]!==1){Q=scale(q,k2);n2=n++;out.push(`Multiply (2) by ${fS(k2)}: ${show(Q,n2)}`)}
    const add=a[i][0]*b[i][0]<0;E={l:pAdd(P.l,Q.l,add?1:-1),r:add?fAdd(P.r,Q.r):fSub(P.r,Q.r)};if(pC(E.l,keep)[0]<0&&!add){E={l:pAdd(Q.l,P.l,-1),r:fSub(Q.r,P.r)};out.push(`Subtract (${n1}) from (${n2}) to remove ${pick}: ${pS(E.l)} = ${fS(E.r)}`)}
    else out.push(`${add?`Add (${n1}) and (${n2})`:`Subtract (${n2}) from (${n1})`} to remove ${pick}: ${pS(E.l)} = ${fS(E.r)}`)}
  kv=fDiv(E.r,pC(E.l,keep));if(!fEq(pC(E.l,keep),[1,1]))out.push(`${keep} = ${fS(kv)}${fDec(kv)}`);
  const U=a[i][0]?[p,1]:[q,2],rest=fSub(U[0].r,fMul(pC(U[0].l,keep),kv)),c=pC(U[0].l,pick),pv=fDiv(rest,c);
  out.push(`Put ${keep} = ${fS(kv)} in (${U[1]}): ${pS({[pick]:c})} = ${fS(rest)}`,...(fEq(c,[1,1])?[]:[`${pick} = ${fS(pv)}${fDec(pv)}`]),`Answer: ${x} = ${fS(keep===x?kv:pv)}, ${y} = ${fS(keep===x?pv:kv)}`);return out}
function quadLine(L,M,x,y){ // one straight line and one curve
  if(pDeg(M)<2)[L,M]=[M,L];if(pDeg(L)!==1||pDeg(M)!==2)return null;
  const one=c=>Math.abs(c[0])===1&&c[1]===1;let s=y,k=x;if(!one(pC(L,y))&&one(pC(L,x))){s=x;k=y}const c=pC(L,s);if(!c[0])return null;
  const sub=pMul(pAdd(L,{[s]:c},-1),{'':fDiv([-1,1],c)}),out=[`From the straight line: ${s} = ${pS(sub)}`];let R={};
  for(const m in M){let t={'':M[m]};for(const ch of m)t=pMul(t,ch===s?sub:{[ch]:[1,1]});R=pAdd(R,t)}
  if(pDeg(R)<1)return null;out.push(`Put this in the other equation and simplify: ${pS(R)} = 0`);
  if(pDeg(R)===1){const v=fDiv(fNeg(pC(R,'')),pC(R,k)),w=fAdd(fMul(pC(sub,k),v),pC(sub,''));return[...out,`${k} = ${fS(v)}`,`${s} = ${fS(w)}`]}
  const[a,b,d]=wholeQ(R,k),f=d?factorQ(a,b,d):[[1,0],[a,b]];
  if(!f){const D=b*b-4*a*d;if(D<0)return[...out,'b^(2) − 4ac is negative, so the line and the curve do not meet.'];const g=z=>+z.toFixed(2),h=z=>sub[k]?z*sub[k][0]/sub[k][1]+(pC(sub,'')[0]/pC(sub,'')[1]):pC(sub,'')[0]/pC(sub,'')[1];return[...out,`Use the formula for ${pS({[k+k]:[a,1],...(b?{[k]:[b,1]}:{}),...(d?{'':[d,1]}:{})})} = 0`,...[1,-1].map(j=>{const z=(-b+j*Math.sqrt(D))/2/a;return`${k} ≈ ${g(z)}, ${s} ≈ ${g(h(z))}`.replace(/-/g,'−')})]}
  out.push(`Factorise: ${brk(...f[0],k)}${brk(...f[1],k)} = 0`);const seen=new Set;
  for(const[p,q]of f){const v=fr(-q,p),w=fAdd(fMul(pC(sub,k),v),pC(sub,'')),t=`${k} = ${fS(v)}, ${s} = ${fS(w)}`;if(!seen.has(t)){seen.add(t);out.push(t)}}return out}
function mathsAnswer(text){
  try{
  let t=mNorm(text).replace(/[?.!]+\s*$/,'').trim(),m;
  const nums=()=>[...t.matchAll(/\d+(?:\.\d+)?/g)].map(x=>+x[0]);
  if((m=t.match(/\b(l\.?c\.?m|lowest common multiple|least common multiple|h\.?c\.?f|highest common factor|g\.?c\.?d|greatest common)\b/))){const a=nums();if(a.length<2||a.length>5||a.some(x=>x%1||x<1||x>1e6))return null;
    const pf=n=>{const o={};for(let d=2;d*d<=n;d++)while(n%d===0){o[d]=(o[d]||0)+1;n/=d}if(n>1)o[n]=(o[n]||0)+1;return o},F=a.map(pf),L=/^l/.test(m[1]),show=o=>Object.entries(o).map(([k,v])=>k+(v>1?`^(${v})`:'')).join(' × ')||'1',o={};
    for(const k of new Set(F.flatMap(Object.keys))){const e=F.map(f=>f[k]||0),v=L?Math.max(...e):Math.min(...e);if(v)o[k]=v}
    return[...a.map((n,i)=>`${n} = ${show(F[i])}`),L?'Take the highest power of every prime':'Take the lowest power of the primes that they share',`${L?'LCM':'HCF'} = ${show(o)}${Object.keys(o).length>1||Object.values(o)[0]>1?' = '+Object.entries(o).reduce((x,[k,v])=>x*k**v,1):''}`]}
  if(/simple interest/.test(t)&&(m=t.match(/(\d+(?:\.\d+)?)\s*(?:%|percent|per cent)/))){const r=+m[1],T=t.match(/(\d+(?:\.\d+)?)\s*(years?|months?)/),P=nums().filter(x=>x!==r&&!(T&&x===+T[1]));if(!T||P.length!==1)return null;const y=/month/.test(T[2])?+T[1]/12:+T[1],I=P[0]*r*y/100,f=x=>x.toLocaleString('en-GB',{maximumFractionDigits:2});
    return['I = PRT ÷ 100',`P = ${f(P[0])}, R = ${r}, T = ${/month/.test(T[2])?`${T[1]}/12`:T[1]} years`,`I = ${f(P[0])} × ${r} × ${/month/.test(T[2])?`${T[1]}/12`:T[1]} ÷ 100`,`Interest = ${f(I)}`,`Amount = ${f(P[0])} + ${f(I)} = ${f(P[0]+I)}`]}
  t=t.replace(/(\d|\))\s+x\s+(?=\d|\()/g,'$1*');
  const cmd=(t.match(/\b(expand|factori[sz]e|simplify)\b/)||[])[1]||'';
  t=t.replace(/^(?:(?:please|kindly|can you|help me|to|solve|for [a-z](?: and [a-z])?|find|the|value|values|of|[a-z] (?:if|in|when|given)|if|given|that|simultaneous(?:ly)?|equations?|quadratic|linear|inequality|inequalities|expression|what is|work out|calculate|expand|factori[sz]e|simplify|and|truth set|in|completely|following|this|these|:|,)(?=[\s:,(]|$)[\s:,]*)+/,'').replace(/[\s,]+(?:for [a-z](?: and [a-z])?|simultaneously|by .*|using .*|find [a-z](?: and [a-z])?|completely)$/,'').trim();
  const eqs=t.split(/\s*(?:,|;|\n|\band\b|&)\s*/).filter(Boolean);
  if(eqs.length===2&&eqs.every(e=>isMaths(e)&&/^[^=<>]+=[^=<>]+$/.test(e)))return solveTwo(...eqs.map(e=>e.split('=')));
  if(eqs.length!==1||!isMaths(t)||!/[a-z]/.test(t))return null;
  if(m=t.match(/^([^<>=]+)(<=|>=|=|<|>)([^<>=]+)$/)){
    const p=pParse(m[1]),q=pParse(m[3]),D=pAdd(p,q,-1),v=pVars(D);if(v.length!==1)return null;const d=pDeg(D),neat=pS(p)+pS(q)!==(m[1]+m[3]).replace(/\s/g,'')&&/[(*]|[a-z].*[a-z]/.test(m[1])||/\(/.test(m[3]);
    const first=/\(/.test(t)?[`Open the brackets and collect like terms: ${pS(p)} ${({'<=':'≤','>=':'≥'}[m[2]]||m[2])} ${pS(q)}`]:[];
    if(d===1){const r=solveLinear(p,q,m[2]);return r&&[...first,...r.out]}
    if(d===2&&m[2]==='='){const z=solveQuad(p,q);return z&&(first.length&&pS(q)==='0'&&first[0].endsWith(z[0].slice(12))?[...first,...z.slice(1)]:[...first,...z])}return null}
  if(/[<>=]/.test(t))return null;
  const p=pParse(t);if(!cmd&&(!/[+\-*^(]/.test(t)||!/\d/.test(t)||/[a-z]{3}/.test(t)))return null;
  if(/^factor/.test(cmd)){
    const v=pVars(p);
    if(v.length===2&&Object.keys(p).length===2){const ks=Object.keys(p),sq=ks.every(k=>k.length===2&&k[0]===k[1]),r=ks.map(k=>Math.sqrt(Math.abs(p[k][0])/p[k][1]));if(sq&&p[ks[0]][0]*p[ks[1]][0]<0&&r.every(x=>x%1===0)){const o=p[ks[0]][0]>0?[0,1]:[1,0],s=o.map(i=>(r[i]===1?'':r[i])+ks[i][0]);return['Difference of two squares: a^(2) − b^(2) = (a − b)(a + b)',`(${s[0]} − ${s[1]})(${s[0]} + ${s[1]})`]}}
    const cs=Object.values(p);if(cs.some(c=>c[1]>1))return null;const g=cs.reduce((x,c)=>gcd(x,c[0]),0),cm=v.map(x=>x.repeat(Math.min(...Object.keys(p).map(k=>[...k].filter(y=>y===x).length)))).join('');
    const out=[];let q=p;if(g>1||cm){q={};for(const k in p){let r=k;for(const c of cm)r=r.replace(c,'');q[r]=[p[k][0]/g,1]}out.push(`Take out the common factor ${g>1?g:''}${mono(cm)}: ${g>1?g:''}${mono(cm)}(${pS(q)})`)}
    const w=pVars(q);if(w.length===1&&pDeg(q)===2&&pC(q,w[0]+w[0])[0]>0){const x=w[0],[a,b,c]=[pC(q,x+x)[0],pC(q,x)[0],pC(q,'')[0]],f=c&&Math.abs(c)<1e6&&factorQ(a,b,c);if(f){if(b)out.push(`Find two numbers that multiply to ${fS([a*c,1])} and add to ${fS([b,1])}: ${fS([f[0][1]*f[1][0],1])} and ${fS([f[1][1]*f[0][0],1])}`);else out.push('Difference of two squares');out.push(`Answer: ${g>1?g:''}${mono(cm)}${brk(...f[0],x)}${brk(...f[1],x)}`)}else if(!out.length)return['This does not factorise with whole numbers.']}
    return out.length?out:['There is no common factor to take out.']}
  return[/\(/.test(t)?'Multiply out the brackets, then collect like terms.':'Collect like terms.',`${pS(p)}`];
  }catch{return null}
}
