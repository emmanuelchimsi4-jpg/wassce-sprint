const fs=require('fs');const f=eval("(()=>{"+['solver.js','solver2.js','solver3.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')+";return t=>mathsPlus(t)||mathsMore(t)||mathsAnswer(t)})()");module.exports=f;
if(require.main===module)for(const q of fs.readFileSync('plusq.txt','utf8').trim().split('\n')){const r=f(q);console.log('Q',q,'\n   ',(r||['-- none --']).join(' // '))}
