from scenes import *
import sys,os
J=[('wish%d'%i,1100,1232) for i in (0,8,1,2,3,4,5,6,7)]+[('dirot',800,896),('notify',800,896),('building',800,896),('studio',800,896),('exbook',800,896),('timecube',800,896),('cars',800,896),('here',800,896)]+[('cloud%d'%i,1000,460) for i in(1,2,3)]
for n,w,h in J:
    p=f'art/build/f_{n}.png'
    if os.path.exists(p): continue
    reset(w,h,64,target=(0,0,.45) if n[0]!='c' else (0,0,0),dist=17,lens=88 if n[0]!='c' else 92)
    if n[:4]=='wish': wish(int(n[4:]))
    elif n[:5]=='cloud': cloud(int(n[5:]),n=[9,12,15][int(n[5:])-1],w=2.1)
    else: {'dirot':dirot,'notify':notify,'building':building,'studio':studio,'exbook':exbook,'timecube':timecube,'cars':cars,'here':here}[n]()
    render('art/build/tmp.png'); os.rename('art/build/tmp.png',p); print(n,flush=True)
