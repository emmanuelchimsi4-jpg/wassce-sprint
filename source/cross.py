from playwright.sync_api import sync_playwright
import re
G=" ".join(re.findall(r'\bconst (\w*GEN\w*)=',open('out/index.html').read()));print(G)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page()
    src=open('out/index.html').read();k='/* ---------- taps ---------- */';open('/tmp/ty/c.html','w').write(src.replace(k,"window.T={BANK,GENS:["+",".join(G.split())+"],mathsAnswer};"+k))
    g.goto('file:///tmp/ty/c.html')
    r=g.evaluate("""()=>{const o={bank:[],seen:{},bad:[],n:0};for(const s in T.BANK)for(const x of T.BANK[s]){const r=T.mathsAnswer(x[1]);if(r)o.bank.push([s,x[1],x[2],r.at(-1)])}
    const run=(f,l)=>{let ok=0,no=0,ex='';for(let i=0;i<400;i++){let q;try{q=f()}catch{continue}if(!q||!q.q)return;const r=T.mathsAnswer(q.q);if(!r){no++;ex=q.q;continue}const N=t=>(String(t).replace(/[−–]/g,'-').replace(/,(?=\\d{3})/g,'').match(/\\d+(?:\\.\\d+)?/g)||[]).map(Number);const a=N(q.a),z=N(r.join(' '));if(a.every(v=>z.some(w=>Math.abs(w-v)<.006)))ok++;else{no+=0;if(o.bad.filter(b=>b[0]===l).length<3)o.bad.push([l,q.q,q.a,r])}o.n++}o.seen[l]=[ok,no,ex]};
    T.GENS.forEach(G=>{for(const s in G){if(typeof G[s]==='function')run(G[s],s);else for(const t in G[s])if(typeof G[s][t]==='function')run(G[s][t],s+'/'+t)}});return o}""")
    print('BANK');[print(x) for x in r['bank']]
    print('GEN');[print(k,v) for k,v in r['seen'].items()]
    print('BAD',len(r['bad']));[print(x) for x in r['bad']]
