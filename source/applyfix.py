import sys,collections
F=collections.defaultdict(dict)
for l in open(sys.argv[1]):
    if l.strip():k,v=l.rstrip('\n').split('|');n,i=k.split('.');F[int(n)][int(i)]=v
c=0
for n,d in F.items():
    L=open(f'bank{n}.txt').read().split('\n')
    for i,v in d.items():
        p=L[i].split('|');assert len(p)==7,(n,i,L[i])
        if p[3]==v:c+=1;continue
        assert v not in p[2:6],(n,i);p[3]=v;L[i]='|'.join(p);c+=1
    open(f'bank{n}.txt','w').write('\n'.join(L))
print('fixed',c)
