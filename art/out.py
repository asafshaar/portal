from PIL import Image
A='art/build/f_'; O='dream/'
def go(n,box,q): Image.open(A+n+'.png').convert('RGBA').crop(box).save(O+n+'.webp',quality=q,alpha_quality=90,method=6)
for i in range(9): go(f'wish{i}',(0,60,1100,1060),90)
for n in('dirot','notify','building','studio','exbook','timecube','cars','here'): go(n,(0,100,800,760),90)
for i in(1,2,3): go(f'cloud{i}',(0,30,1000,430),88)
