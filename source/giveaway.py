import sys
def give(p):return len(p[2])>1.4*max(map(len,p[3:6])) and len(p[2])>12
def rows(subs):
    cur=None
    for n in range(1,40):
        try:L=open(f'bank{n}.txt').read().split('\n')
        except FileNotFoundError:break
        for i,l in enumerate(L):
            if not l:continue
            if l[0]=='#':cur=l[1:];continue
            p=l.split('|')
            if cur in subs and give(p):yield n,i,cur,p
if __name__=='__main__':
    c=None
    for n,i,s,p in rows(sys.argv[1:]):
        if s!=c:print('##',s);c=s
        print(f'{n}.{i}',p[1],'>',p[2],'<',' / '.join(p[3:6]))
