from lib import *
def rubik():
    """The page's own font at weight 800, as a file Blender can read."""
    from fontTools.ttLib import TTFont; from fontTools.varLib.instancer import instantiateVariableFont
    import os
    p=os.path.abspath('art/build/rubik.ttf'); f=instantiateVariableFont(TTFont('dream/rubik.woff2'),{'wght':800}); f.flavor=None; f.save(p); return bpy.data.fonts.load(p)
def plane(x,y,z,rot,s,c):
    bm=bmesh.new(); v=[bm.verts.new(p) for p in((0,.55,0),(-.36,-.4,.08),(-.05,-.4,.03),(0,-.4,-.17),(.05,-.4,.03),(.36,-.4,.08))]
    for f in((0,1,2),(0,2,3),(0,3,4),(0,4,5)): bm.faces.new([v[i] for i in f])
    o=mesh(bm,mat(c,.6),(x,y,z),rot,(s,)*3,smooth=False); m=o.modifiers.new('s','SOLIDIFY'); m.thickness=.018
def notify():
    island(1,2.0,1.55,'#a5dfae')
    W=mat('#fff4e6',.55); R=mat('#f7758d',.5)
    cyl(.62,.56,.2,mat('#e8d5cf'),(0,.15,.08),bevel=.05)
    H=[(.47,.43),(.43,.385),(.385,.345),(.345,.31),(.31,.28)]
    for i,(a,b) in enumerate(H): cyl(a,b,.36,R if i%2 else W,(0,.15,.36+.36*i),bevel=.004,seg=64)
    cyl(.42,.42,.07,mat('#123a4c',.5),(0,.15,2.01)); 
    for i in range(12): a=i*math.pi/6; cyl(.012,.012,.16,mat('#123a4c'),(math.cos(a)*.38,.15+math.sin(a)*.38,2.11),bevel=0,seg=8)
    tube([(math.cos(i*math.pi/12)*.38,.15+math.sin(i*math.pi/12)*.38,2.2) for i in range(24)],.016,mat('#123a4c'),True)
    cyl(.22,.22,.36,mat('#ffdf7a',.4,2.2),(0,.15,2.2)); 
    for i in range(6): a=i*math.pi/3; cyl(.015,.015,.38,mat('#123a4c'),(math.cos(a)*.225,.15+math.sin(a)*.225,2.2),bevel=0,seg=8)
    cyl(.33,.02,.32,R,(0,.15,2.53),bevel=.02); ball(.05,mat('#ffd34d',.4),(0,.15,2.72))
    box((.2,.06,.36),mat('#3fa39a'),(0,-.31,.34),bevel=.05); 
    for z in(.98,1.62): ball(.07,mat('#ffdf7a',.4,1.4),(0,.15-.41+(z-.9)*.11,z),(1,.5,1.3))
    plane(-1.35,-.3,1.5,(.25,-.25,1.0),.85,'#ffffff'); plane(1.3,-.5,1.95,(.3,.3,-1.15),.8,'#ffcf5c'); plane(1.62,0,.98,(.12,.2,-1.0),.62,'#ff9fb2'); plane(-1.1,.3,2.35,(.35,-.2,.8),.55,'#9fd8f0')
    tree(-1.25,.35,.95,'#5fb79c',seed=2); tree(1.2,.55,.8,'#86cfa0',seed=5); shroom(1.02,-.55,1.1); shroom(1.24,-.42,.75); stone(-.75,-.75,.13,1); stone(-.58,-.86,.08,2)
    sprinkle(3,13,1.9,1.4,[(0,.1,.75),(-1.25,.35,.2),(1.2,.55,.2),(1.1,-.5,.3),(-.7,-.8,.25)])
def building():
    island(2,2.05,1.6,'#b0e2ad')
    def tower(x,y,w,d,floors,c,roof,tilt=0,seed=0):
        r=random.Random(seed); fh=.46
        for f in range(floors):
            dx=math.sin(f*1.3+seed)*.035; z=.05+fh*(f+.5)
            box((w,d,fh-.015),mat(c[f%len(c)],.7),(x+dx,y,z),(0,0,tilt+.03*math.sin(f*2+seed)),bevel=.045)
            n=max(2,round(w/.34))
            for i in range(n):
                u=x+dx+(i-(n-1)/2)*w/n; lit=r.random()<.62
                if f==0 and i==n//2: box((.19,.05,.33),mat('#123a4c',.5),(u,y-d/2-.005,.23),bevel=.04); continue
                box((.17,.05,.23),mat('#ffd873',.4,1.1) if lit else mat('#7fb7cf',.25),(u,y-d/2-.002,z+.02),bevel=.03); box((.23,.08,.035),mat('#fff4e6'),(u,y-d/2-.03,z-.115),bevel=.01)
                if r.random()<.35: 
                    for k in(-.06,0,.06): ball(.036,mat(r.choice(['#ff8fa3','#f7758d','#ffb65c'])),(u+k,y-d/2-.045,z-.075),sub=2)
        top=.05+fh*floors
        if roof=='gable':
            bm=bmesh.new(); W,Dp,h=w/2+.09,d/2+.09,.46; v=[bm.verts.new(p) for p in((-W,-Dp,0),(W,-Dp,0),(W,Dp,0),(-W,Dp,0),(0,-Dp,h),(0,Dp,h))]
            for q in((0,1,4),(2,3,5),(1,2,5,4),(3,0,4,5),(3,2,1,0)): bm.faces.new([v[i] for i in q])
            mesh(bm,mat('#f7758d',.6),(x,y,top-.02),bevel=.03,smooth=False); box((.13,.13,.4),mat('#fff4e6'),(x+w*.27,y+.05,top+.34),bevel=.02)
        else:
            box((w+.12,d+.12,.08),mat('#fff4e6'),(x,y,top+.02),bevel=.03); tree(x-.13,y,.5,'#5fb79c',seed=9,z=top+.05); cyl(.1,.1,.2,mat('#e58a5f'),(x+.2,y+.05,top+.16)); cyl(.12,.01,.1,mat('#123a4c'),(x+.2,y+.05,top+.31))
    tower(-.3,.25,1.12,.8,5,['#ffc98f','#ffd9ad'],'gable',0,1); tower(.72,.1,.82,.72,3,['#8fc7e8','#a9d6ef'],'flat',0,4)
    for i,(x,y) in enumerate(((-.12,-.38),(-.08,-.62),(.02,-.86),(.16,-1.08))): cyl(.15,.14,.05,mat('#fff1df'),(x,y,.03),bevel=.02)
    cone_tree(-1.35,.1,1.1); cone_tree(-1.12,-.42,.75,'#5fb79c'); tree(1.45,-.15,.75,'#86cfa0',seed=3); shroom(.95,-.75,.8,'#ffb65c')
    box((.5,.12,.05),mat('#c98a5e'),(-.72,-.78,.2),(0,0,.25),bevel=.015); 
    for k in(-.18,.18): box((.04,.1,.18),mat('#123a4c'),(-.72+k,-.78+k*.25,.1),(0,0,.25),bevel=.01)
    sprinkle(5,12,1.95,1.45,[(-.3,.25,.95),(.75,.1,.7),(0,-.8,.35),(-1.3,0,.45),(1.45,-.1,.2),(-.7,-.75,.35)])
def studio():
    island(4,2.05,1.6,'#9cdcba')
    # giant open book
    def page(side):
        bm=bmesh.new(); N=18; w,d=1.0,1.3; f=lambda t:.13+.2*math.sin(math.pi*min(1,t*1.15))**.8*(1-t*.55)
        T=[[bm.verts.new((side*(t*w),y*d/2,f(t)+.02)) for t in[i/N for i in range(N+1)]] for y in(-1,1)]; B=[[bm.verts.new((side*(i/N*w),y*d/2,.06)) for i in range(N+1)] for y in(-1,1)]
        for i in range(N):
            for q in((T[0][i],T[0][i+1],T[1][i+1],T[1][i]),(B[1][i],B[1][i+1],B[0][i+1],B[0][i]),(T[0][i],B[0][i],B[0][i+1],T[0][i+1]),(T[1][i+1],B[1][i+1],B[1][i],T[1][i])): bm.faces.new(q)
        bm.faces.new((T[0][N],B[0][N],B[1][N],T[1][N])); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); return bm,f
    root=[]; tilt=.42
    before=set(bpy.data.objects)
    box((2.2,1.44,.07),mat('#f7758d',.5),(0,0,.03),bevel=.03)
    for s in(-1,1):
        bm,f=page(s); mesh(bm,mat('#fff8ec',.8),smooth=False)
        for i in range(7):
            y=.45-i*.15; L=.72 if i%3 else .5
            tube([(s*(.14+L*k/6) if s>0 else -(.86-L*k/6),y,f((.14+L*k/6) if s>0 else (.86-L*k/6))+.026) for k in range(7)],.013,mat('#7aa3b5' if s<0 else '#e58a8f'))
    objs=[o for o in bpy.data.objects if o not in before]
    e=bpy.data.objects.new('e',None); bpy.context.scene.collection.objects.link(e)
    for o in objs: 
        if o.type in('MESH','CURVE'): o.parent=e
    e.location=(-.1,-.12,.3); e.rotation_euler=(.4,0,.12); e.scale=(1.05,)*3
    box((.9,.5,.3),mat('#8a5a55'),(-.1,.25,.12),bevel=.06)
    # pencil tower
    px,py=1.18,.42
    cyl(.2,.2,1.75,mat('#ffcf5c',.5),(px,py,.9),bevel=.01,seg=6); cyl(.2,.035,.42,mat('#ffe3bd'),(px,py,1.985),bevel=0,seg=6); cyl(.055,.003,.12,mat('#123a4c'),(px,py,2.17),bevel=0,seg=12); cyl(.215,.215,.14,mat('#c9d4da',.25,0,0,.8),(px,py,.1),bevel=.01)
    # tree with paper leaves
    tree(-1.28,.5,1.35,'#ff9fb2','#8a5a55',seed=7); 
    for i,(x,y,z,c) in enumerate(((-.75,.2,2.0,'#fff8ec'),(-.2,.3,2.25,'#ffe39a'),(.35,.1,1.9,'#fff8ec'),(.72,.2,2.42,'#fff8ec'),(-.5,-.2,1.45,'#fff8ec'),(.15,.4,2.75,'#fff8ec'))): 
        o=box((.33,.42,.012),mat(c,.8),(x,y,z),(.95+.25*math.sin(i*2),.35*math.sin(i*3.1),.5*math.sin(i*1.7)),bevel=.004)
    for i,(w,c) in enumerate(((.62,'#3fa39a'),(.54,'#ffb65c'),(.5,'#b79af0'))): 
        box((w,.42,.12),mat(c,.6),(1.1-.02*i,-.55,.08+.125*i),(0,0,.2-.25*i),bevel=.03); box((w-.03,.4,.08),mat('#fff8ec'),(1.115-.02*i,-.565,.08+.125*i),(0,0,.2-.25*i),bevel=.01)
    shroom(-1.45,-.35,.9,'#b79af0'); stone(-.95,-.9,.1,4)
    sprinkle(8,12,1.95,1.45,[(-.1,-.1,1.15),(1.18,.42,.3),(-1.28,.5,.2),(1.1,-.5,.45),(-1.45,-.35,.25)])
def exbook():
    island(6,2.05,1.6,'#a9dfb4')
    W=mat('#fff8ec',.8); D=mat('#123a4c',.4); G=mat('#14a394',.45); L=mat('#7aa3b5')
    def under(before,loc,rot,s=1):
        objs=[o for o in bpy.data.objects if o not in before]
        e=bpy.data.objects.new('e',None); bpy.context.scene.collection.objects.link(e)
        for o in objs: o.parent=e
        e.location=loc; e.rotation_euler=rot; e.scale=(s,)*3
    # giant phone, its screen framing a page
    b=set(bpy.data.objects)
    box((1.3,.17,2.45),D,(0,0,1.22),bevel=.08); box((1.16,.03,2.29),mat('#bfe6f2',.35,.25),(0,-.08,1.22),bevel=.012)
    box((.3,.02,.07),D,(0,-.1,2.27),bevel=.008)
    box((.8,.02,1.16),W,(0,-.1,1.36),bevel=.006)
    for i in range(7): w=.58 if i%3<2 else .38; box((w,.012,.032),L,(.29-w/2,-.114,1.8-.145*i),bevel=.004)
    for sx in(-1,1):
        for sz in(-1,1):
            x,z=sx*.48,1.36+sz*.68; box((.22,.03,.05),G,(x-sx*.085,-.115,z),bevel=.012); box((.05,.03,.22),G,(x,-.115,z-sz*.085),bevel=.012)
    cyl(.13,.13,.03,mat('#fffaf3',.4,.3),(0,-.105,.36),(math.pi/2,0,0),bevel=.008)
    under(b,(-.22,.3,.02),(-.13,0,.14))
    # open book lying in front of it
    b=set(bpy.data.objects)
    box((1.36,.86,.05),mat('#f7758d',.5),(0,0,.025),bevel=.02)
    f=lambda t:.07+.13*math.sin(math.pi*min(1,t*1.15))**.8*(1-t*.55); N=16
    for s in(-1,1):
        bm=bmesh.new(); R=[[bm.verts.new((s*i/N*.62,y*.39,z(i/N))) for i in range(N+1)] for y in(-1,1) for z in(f,lambda t:.04)]
        for i in range(N):
            for p,q in((0,2),(2,3),(3,1),(1,0)): bm.faces.new((R[p][i],R[p][i+1],R[q][i+1],R[q][i]))
        for i in(0,N): bm.faces.new((R[0][i],R[1][i],R[3][i],R[2][i]))
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces); mesh(bm,W,smooth=False)
        for i in range(5):
            a,c=(.1,.54) if i%3 else (.1,.42); tube([(s*(a+(c-a)*k/6),.27-i*.13,f((a+(c-a)*k/6)/.62)+.01) for k in range(7)],.011,L)
    under(b,(.5,-.82,.1),(.3,0,.1),1.02)
    # the finished pages, in one neat stack
    for i in range(7): box((.62,.8,.035),W if i%2 else mat('#f1e4d2',.8),(1.3,.28,.09+.04*i),(0,0,-.2),bevel=.006)
    # pages drifting from the phone to the stack
    for x,y,z,r in((.82,.2,2.35,(1.0,.3,.2)),(1.2,.25,1.75,(.8,-.25,-.3)),(1.42,.3,1.12,(.5,.2,.1))): box((.36,.46,.014),W,(x,y,z),r,bevel=.004)
    tree(-1.4,.35,1.0,'#ffb65c',seed=5); shroom(-1.05,-.65,1.0); shroom(-.82,-.8,.65,'#b79af0'); stone(-1.4,-.4,.1,4)
    sprinkle(9,12,1.95,1.45,[(-.2,.3,.8),(.5,-.8,.85),(1.3,.28,.6),(-1.4,.35,.2),(-.95,-.7,.3)])
def timecube():
    island(5,2.05,1.6,'#a8e0b8')
    font=rubik()
    def num(t,size,m,loc,rot):
        c=bpy.data.curves.new('n','FONT'); c.body=t; c.font=font; c.size=size; c.align_x='CENTER'; c.align_y='CENTER'; c.extrude=.012; c.bevel_depth=.004
        o=bpy.data.objects.new('n',c); bpy.context.scene.collection.objects.link(o); c.materials.append(m); o.location=loc; o.rotation_euler=rot
    def under(before,loc,rot):
        objs=[o for o in bpy.data.objects if o not in before]
        e=bpy.data.objects.new('e',None); bpy.context.scene.collection.objects.link(e)
        for o in objs: o.parent=e
        e.location=loc; e.rotation_mode='ZXY'; e.rotation_euler=rot
    q=math.pi/2
    # the timer cube, resting on a small cloud
    b=set(bpy.data.objects); a=1.62; h=a/2
    box((a,a,a),mat('#f3eee8',.45),(0,0,0),bevel=.13)
    num('15',1.02,mat('#2f6690',.5),(0,-h,-.01),(q,0,0)); num('30',1.02,mat('#a04a26',.5),(h,0,-.01),(q,0,q)); num('45',1.02,mat('#6350a8',.5),(0,0,h),(0,0,0))
    under(b,(-.02,.12,1.42),(.2,0,-.56))
    for i,(x,y,r) in enumerate(((-.95,.0,.3),(-.55,-.42,.36),(0,-.6,.38),(.5,-.42,.36),(.92,.02,.3),(-.3,.3,.45),(.45,.4,.42))): ball(r,mat('#ffffff',.95,0,.2),(x,y,.2),(1.15,1,.8),.12,i)
    # the other three times, drifting up like the pages of the other islands
    for t,c,x,y,z,r in(('5','#ffcf5c',1.32,.1,1.5,(-.1,.18,.12)),('10','#ff9fb2',1.66,.1,2.08,(-.05,-.16,-.1)),('60','#5fcfa8',1.2,.2,2.68,(-.12,.12,.08))):
        b=set(bpy.data.objects); box((.46,.12,.46),mat(c,.5),(0,0,0),bevel=.05); num(t,.27,mat('#123a4c',.5),(0,-.06,0),(q,0,0)); under(b,(x,y,z),r)
    tree(-1.42,.35,1.15,'#b79af0',seed=6); shroom(1.4,-.5,1.0,'#ffb65c'); shroom(1.6,-.33,.65); stone(-1.15,-.75,.12,4); stone(-.98,-.88,.07,2)
    sprinkle(11,12,1.95,1.45,[(0,0,1.15),(-1.42,.35,.2),(1.45,-.45,.32),(-1.1,-.8,.25)])
def wish(st):
    island(7,2.05,1.6,'#aee3b0')
    gate(0,.05,1.22,mat('#14a394',.42),mat('#3fd6b4',.5,.6))
    stone(1.2,-.5,.12,3); stone(1.38,-.42,.08,6); stone(-1.3,.3,.1,8)
    if st>=1:
        for i,(x,y) in enumerate(((-.8,-.38),(.78,-.45),(-.85,-.1),(.8,-.12),(-.35,-.75),(.3,-.95),(-1.2,-.5),(1.05,-.85))): flower(x,y,['#ff8fa3','#fff1df','#ffb65c','#b79af0'][i%4],1.1)
    if st>=2:
        for i,(x,y) in enumerate(((0,-.32),(.06,-.6),(-.04,-.9),(.05,-1.2))): cyl(.17,.16,.05,mat('#fff1df'),(x,y,.03),bevel=.02)
        shroom(-.95,-.62,1.25); shroom(-.72,-.78,.85,'#ffb65c')
    if st>=3: tree(-1.2,.45,1.3,'#ff9fb2',seed=7)
    if st>=4:
        # cottage
        x,y=1.12,.4
        cyl(.42,.46,.62,mat('#fff4e6',.7),(x,y,.31),bevel=.03); cyl(.66,.02,.72,mat('#a48bea',.7),(x,y,.96),bevel=.03); box((.2,.08,.34),mat('#c98a5e'),(x-.06,y-.42,.2),bevel=.06); ball(.075,mat('#ffdf7a',.4,1.8),(x+.2,y-.38,.4),(1,.5,1)); box((.12,.12,.3),mat('#e58a5f'),(x+.26,y+.02,1.05),bevel=.02)
        for i,(dx,dz,r) in enumerate(((.28,1.32,.07),(.34,1.47,.095),(.3,1.66,.12))): ball(r,mat('#ffffff',.9),(x+dx,y,dz),lump=.15,seed=i,sub=3)
    if st>=5:
        # stairs spiralling up behind the gate to a small cloud
        for i in range(13): a=1.0+i*.33; box((.42,.19,.06),mat(['#ffcf5c','#ff9fb2','#9fd8f0','#fff4e6'][i%4]),(.02+math.cos(a)*.5,.68+math.sin(a)*.22,.35+i*.155),(0,0,a),bevel=.025)
    if st>=6:
        for i,(dx,r) in enumerate(((-.42,.2),(-.15,.3),(.2,.27),(.45,.18))): ball(r,mat('#ffffff',.95,0,.2),(.1+dx,.62,2.45+r*.35),lump=.12,seed=i)
        box((.05,.05,.5),mat('#8a5a55'),(.12,.62,2.9),bevel=.01); box((.36,.02,.2),mat('#f7758d'),(.31,.62,3.04),(0,.08,0),bevel=.008)
    if st>=7:
        bx,by,bz=-1.75,-.5,3.0
        N=16
        for k in range(N):
            bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=N*4,v_segments=24,radius=.52)
            bmesh.ops.delete(bm,geom=[f for f in bm.faces if int(((math.atan2(f.calc_center_median().y,f.calc_center_median().x)+math.pi)/(2*math.pi))*N)%N!=k],context='FACES')
            for v in bm.verts:
                if v.co.z<0: q=-v.co.z/.52; v.co.x*=1-.45*q**1.6*.9; v.co.y*=1-.45*q**1.6*.9; v.co.z*=1.28
            mesh(bm,mat('#f7758d' if k%2 else '#fff4e6',.55),(bx,by,bz))
        box((.24,.24,.18),mat('#c98a5e'),(bx,by,bz-1.02),bevel=.03)
        for a,b in((-1,-1),(1,-1),(-1,1),(1,1)): tube([(bx+a*.1,by+b*.1,bz-.94),(bx+a*.14,by+b*.12,bz-.8),(bx+a*.17,by+b*.13,bz-.6)],.008,mat('#8a5a55'))
    if st>=8:
        for i,c in enumerate(('#f7758d','#ffb65c','#ffe37a','#7fcb9b','#8fc7e8','#b79af0')):
            R=2.0-.085*i; tube([(math.cos(math.pi*k/24)*R*.98,1.15,-.05+math.sin(math.pi*k/24)*R*1.05) for k in range(25)],.045,mat(c,.6),res=5)
def cloud(seed,n=11,w=2.2):
    r=random.Random(seed); m=mat('#ffffff',1,0,.35)
    for i in range(n):
        t=(i+.5)/n*2-1; s=(1-abs(t)**2.2)*.62+.2; ball(s*r.uniform(.8,1.1),m,(t*w,r.uniform(-.3,.3),s*.35*r.uniform(.6,1.4)),(1.1,1,.85),.1,seed+i)
def palm(x,y,s=1,seed=0,lean=.25):
    P=[(x,y,0),(x+lean*.15*s,y,.6*s),(x+lean*.55*s,y,1.2*s),(x+lean*1.1*s,y,1.75*s)]; tube(P,.06*s,mat('#b07a5c',.8)); tx,ty,tz=P[-1]
    for i in range(8):
        a=i*math.pi/4+seed; L=.72*s; bm=bmesh.new(); N=10; R=[]
        for k in range(N+1):
            t=k/N; w=.13*s*math.sin(math.pi*min(1,t*.9+.1))**.7*(1-t*.55); d=t*L; z=.2*s*math.sin(t*2.1)-.42*s*t*t
            R.append([bm.verts.new((math.cos(a)*d-math.sin(a)*q*w,math.sin(a)*d+math.cos(a)*q*w,z-.05*s*abs(q))) for q in(-1,0,1)])
        for A,B in zip(R,R[1:]):
            for j in(0,1): bm.faces.new((A[j],A[j+1],B[j+1],B[j]))
        o=mesh(bm,mat('#4fae8c' if i%2 else '#5fbf95',.7),(tx,ty,tz-.03)); m=o.modifiers.new('s','SOLIDIFY'); m.thickness=.03*s
    for i in range(3): ball(.06*s,mat('#c98a5e'),(tx+math.cos(i*2.1)*.07*s,ty-.05*s+math.sin(i*2.1)*.05*s,tz-.09*s),sub=3)
def bubble(x,y,z,w,h,c,tail,rot=(0,0,0),dots='#ffffff'):
    """A speech bubble with a tail to the left (-1) or right (1) and three dots."""
    r=Matrix.LocRotScale(Vector((x,y,z)),__import__('mathutils').Euler(rot),None); at=lambda p:tuple(r@Vector(p))
    box((w,.13,h),mat(c,.5),(x,y,z),rot,bevel=.064)
    o=cyl(.12,.01,.26,mat(c,.5),at((tail*w*.27,0,-h/2-.05)),(math.pi+0,rot[1]-tail*.35,0),bevel=.01,seg=24); o.scale=(1,.5,1)
    for i in(-1,0,1): ball(.05,mat(dots,.5),at((i*w*.22,-.068,0)),(1,.5,1),sub=3)
def person(x,y,z,s,hair,top,skin,glasses=False,bun=False,turn=0):
    H=mat(hair,.8); K=mat(skin,.6,0,.1); T=mat(top,.8); D=mat('#33241c',.4)
    q=lambda dx,dy,dz:(x+(dx*math.cos(turn)-dy*math.sin(turn))*s,y+(dx*math.sin(turn)+dy*math.cos(turn))*s,z+dz*s)
    ball(.25*s,T,q(0,0,.12),(1.1,.8,1.25),sub=4); cyl(.07*s,.07*s,.14*s,K,q(0,0,.44)); ball(.2*s,K,q(0,-.02,.62),(1,.95,1.04),sub=4)
    ball(.218*s,H,q(0,.045,.665),(1.04,.95,1.0),sub=4)
    if bun: ball(.1*s,H,q(.03,.05,.92),sub=3)
    else:
        for d in(-1,1): ball(.11*s,H,q(d*.165,.04,.46),(.8,.9,1.9),sub=3)
    for d in(-1,1):
        ball(.021*s,D,q(d*.07,-.208,.61),(1,.6,1.2),sub=2); ball(.035*s,mat('#f09a86',.8),q(d*.125,-.17,.545),(1,.5,.7),sub=2)
        if glasses: tube([q(d*.07+math.cos(a*math.pi/8)*.052,-.222,.61+math.sin(a*math.pi/8)*.052) for a in range(16)],.008*s,D,True)
    tube([q(math.cos(a)*.05,-.205,.535+math.sin(a)*.03) for a in[math.pi*(1+k/6) for k in range(7)]],.009*s,mat('#a8433a',.6))
def dirot():
    """Miriam and Claire at the open window, from the story in dirot/story/."""
    island(12,2.05,1.6,'#a9e0b2')
    W=mat('#fff6ea',.7); S=mat('#0f7f92',.5); w,d,x,y=1.95,.95,-.12,.3; f=y-d/2
    # ground floor, with the logo's gate as its door
    box((w,d,.66),W,(x,y,.36),bevel=.05); gate(x+.5,f-.01,.42,mat('#14a394',.42),mat('#ffdf7a',.4,1.2),.05,.1)
    for dx in(-.62,-.12): box((.3,.05,.28),mat('#8fc7e8',.25),(x+dx,f,.42),bevel=.03); box((.38,.09,.04),W,(x+dx,f-.03,.26),bevel=.01)
    # the open room
    z0,h=.72,1.3; warm=mat('#ffc46b',.8,.16)
    box((w,d+.1,.09),W,(x,y-.05,z0),bevel=.02); box((w,.07,h),warm,(x,y+d/2-.04,z0+h/2),bevel=.005)
    for s in(-1,1): box((.1,d,h),W,(x+s*(w/2-.05),y,z0+h/2),bevel=.02); box((.02,d-.1,h-.1),warm,(x+s*(w/2-.11),y,z0+h/2),bevel=.002)
    box((w+.16,d+.06,.13),S,(x,y,z0+h+.06),bevel=.04)
    cyl(.008,.008,.2,mat('#123a4c'),(x+.05,y,z0+h-.08),bevel=0,seg=8); cyl(.15,.06,.13,mat('#f7758d',.6),(x+.05,y,z0+h-.22),bevel=.01); ball(.055,mat('#fff1b8',.4,4),(x+.05,y,z0+h-.29),sub=3)
    l=bpy.data.lights.new('p','POINT'); l.energy=24; l.color=lin('#ffd08a')[:3]; l.shadow_soft_size=.25; o=bpy.data.objects.new('p',l); o.location=(x+.05,f+.12,z0+h-.25); bpy.context.scene.collection.objects.link(o)
    person(x-.42,y-.02,z0+.17,1.0,'#dfe5ea','#14a394','#f0bd98',True,True,.22); person(x+.42,y-.02,z0+.17,1.0,'#5a3226','#ff8a6b','#f6cba8',turn=-.22)
    box((1.3,.3,.05),mat('#c98a5e'),(x,f+.12,z0+.26),bevel=.015)
    for s in(-1,1): cyl(.05,.065,.12,mat('#ffffff',.4),(x+s*.17,f+.1,z0+.345),bevel=.008)
    # flowers along the balcony
    box((w-.24,.14,.12),mat('#e58a5f'),(x,f-.1,z0+.08),bevel=.025); r=random.Random(2)
    for i in range(15): ball(.055,mat(['#ff8fa3','#ffb65c','#fff1df','#5fb79c'][i%4],.7),(x-.8+i*.114,f-.12+r.uniform(-.02,.02),z0+.17+r.uniform(0,.03)),sub=2)
    tree(x-.55,y+.1,.42,'#5fb79c',seed=9,z=z0+h+.12)
    # what they said to each other
    bubble(1.42,.1,2.3,.78,.46,'#ff8a6b',-1,(0,-.1,-.1)); bubble(-1.42,.1,2.62,.72,.44,'#14a394',1,(0,.1,.1)); bubble(.62,.2,2.86,.5,.32,'#ffcf5c',-1,(0,.05,0),'#123a4c')
    palm(1.32,.3,.92,.3,.3); cone_tree(-1.55,.15,.7,'#5fb79c')
    for i,(a,b) in enumerate(((.38,-.42),(.44,-.68),(.36,-.94),(.44,-1.2))): cyl(.15,.14,.05,mat('#fff1df'),(a,b,.03),bevel=.02)
    shroom(-1.2,-.62,.9); shroom(-1.02,-.76,.6,'#ffb65c'); stone(1.2,-.65,.12,3); stone(1.36,-.55,.08,6)
    sprinkle(6,12,1.95,1.45,[(x,y,1.12),(.4,-.8,.35),(1.4,.25,.25),(-1.55,.15,.25),(-1.1,-.7,.3),(1.27,-.6,.25)])
def profile(p,d,m,loc=(0,0,0),bevel=.08):
    """A side view, drawn as points (x,z), made d deep."""
    bm=bmesh.new(); f=bm.faces.new([bm.verts.new((u,-d/2,v)) for u,v in p])
    e=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,d,0),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    return mesh(bm,m,loc,bevel=bevel)
def car():
    """A small round car around (0,0,0), its nose to the left. The plates are blank: a real one is private."""
    B=mat('#ff8a6b',.35); C=mat('#fff4e6',.5); G=mat('#9fd8f0',.15); D=mat('#33404a',.6); L=mat('#fff1b8',.3,1.6)
    profile([(-1.2,.24),(-1.22,.5),(-1.1,.66),(-.62,.74),(1.02,.76),(1.2,.62),(1.2,.24)],1.12,B,bevel=.11)
    profile([(-.68,.68),(-.3,1.2),(.62,1.22),(1.0,.68)],.98,C,bevel=.1)
    for s in(-1,1):
        profile([(-.5,.76),(-.24,1.1),(.1,1.1),(.1,.76)],.03,G,(0,s*.49,0),.012); profile([(.19,.76),(.19,1.1),(.56,1.1),(.8,.76)],.03,G,(0,s*.49,0),.012)
        for x in(-.7,.74):
            cyl(.27,.27,.2,D,(x,s*.5,.27),(math.pi/2,0,0),bevel=.05); cyl(.14,.14,.05,C,(x,s*.61,.27),(math.pi/2,0,0),bevel=.015); ball(.045,mat('#ffcf5c',.4),(x,s*.64,.27),sub=3)
        box((.13,.03,.035),C,(.02,s*.57,.62),bevel=.012); ball(.07,B,(-.55,s*.6,.84),(1,.8,1),sub=3)
        ball(.12,L,(-1.17,s*.36,.54),(.5,1,1),sub=3); ball(.075,mat('#f2607d',.4,.4),(1.19,s*.4,.55),(.4,1,1.1),sub=3)
    o=box((.02,.8,.36),G,(-.5,0,.96),(0,math.radians(36),0),bevel=.01)
    box((.09,.98,.09),C,(-1.22,0,.31),bevel=.035); box((.09,.98,.09),C,(1.21,0,.31),bevel=.035)
    box((.03,.42,.13),mat('#ffcf5c',.5),(-1.265,0,.34),bevel=.012)
    for y in(-.3,.3): box((.95,.035,.035),D,(.17,y,1.27),bevel=.012)
    box((.56,.52,.24),mat('#c98a5e',.7),(.32,0,1.41),bevel=.05); box((.58,.06,.26),mat('#14a394',.6),(.32,0,1.41),bevel=.02); ball(.15,mat('#f7758d',.6),(-.13,.05,1.42),sub=4)
def cars():
    """A car for sale by its owner, its key on the way to someone new."""
    island(19,2.1,1.6,'#a9e0b2')
    # the road runs across the island
    bm=bmesh.new(); N=24; R=[]
    for i in range(N+1):
        x=-1.86+3.72*i/N; y=-.42+.1*math.sin(x*1.3); w=.5*min(1,(1-abs(x)/2.02)*4+.25); R.append([bm.verts.new((x,y+s*w,.028)) for s in(-1,1)])
    for a,b in zip(R,R[1:]): bm.faces.new((a[0],b[0],b[1],a[1]))
    o=mesh(bm,mat('#7f8fa6',.9)); k=o.modifiers.new('s','SOLIDIFY'); k.thickness=.05
    for x in(-1.35,-.75,-.15,.45,1.05): box((.3,.05,.02),mat('#fff6ea'),(x,-.68+.1*math.sin(x*1.3),.045),bevel=.008)
    old=set(bpy.context.scene.objects); car(); e=bpy.data.objects.new('car',None); bpy.context.scene.collection.objects.link(e)
    for o in set(bpy.context.scene.objects)-old-{e}: o.parent=e
    e.location=(0,-.1,.05); e.rotation_euler=(0,0,math.radians(24)); e.scale=(1.12,)*3
    # the key, with the logo's gate on its tag
    K=mat('#ffc24a',.3,.12); kx,ky,kz=-1.12,.1,2.42
    tube([(kx+math.cos(a*math.pi/12)*.22,ky,kz+math.sin(a*math.pi/12)*.22) for a in range(24)],.07,K,True); tube([(kx+.2,ky,kz-.1),(kx+.5,ky,kz-.27),(kx+.82,ky,kz-.45)],.06,K)
    for t in(.62,.78): box((.07,.09,.2),K,(kx+t-.05,ky,kz-.47*t-.13),(0,.5,0),bevel=.015)
    bubble(1.35,.15,2.5,.8,.48,'#14a394',-1,(0,-.1,-.1)); bubble(.45,.25,2.92,.56,.35,'#ffcf5c',1,(0,.06,0),'#123a4c')
    tree(-1.45,.55,1.05,'#ff9fb2',seed=4); cone_tree(1.5,.55,1.0,'#3fa39a'); cone_tree(1.18,.85,.7,'#5fb79c')
    shroom(1.25,-1.02,.8); stone(-1.1,-1.08,.11,3); stone(-.95,-1.16,.07,6)
    sprinkle(8,13,2.0,1.5,[(0,-.4,.0)]+[(x/4,-.42,.66) for x in range(-8,9)]+[(0,.35,1.0),(1.3,.65,.45),(-1.45,.55,.25),(1.25,-1.02,.2)])
def pin(x,y,z,s,colors,depth=.3,turn=0,door=True):
    """The map pin of tov.shaarhq.com, standing on its tip: drops inside each other, and the gate in the middle (see src/logo.txt there)."""
    old=set(bpy.context.scene.objects)
    def drop(r,tip,c,y0,d):
        a=math.acos(max(-1,min(1,r/tip))); N=48; A=-math.pi/2+a; P=[(math.cos(A+(2*math.pi-2*a)*i/N)*r,1.55+math.sin(A+(2*math.pi-2*a)*i/N)*r) for i in range(N+1)]+[(-.05,1.55-tip+.04),(.05,1.55-tip+.04)]
        profile(P,d,c,(0,y0,0),.03)
    k=[mat(c,.42) for c in colors]
    drop(.86,1.55,k[0],0,depth); drop(.68,1.2,k[1],-.05,depth); drop(.5,.88,k[2],-.1,depth)
    if door: arch(0,-.13,1.16,.34,0,.74,depth,mat('#fffaf3',.5),.03); arch(0,-.17,1.16,.165,0,.44,depth,mat('#ff6b4a',.5,.35),.025)
    e=bpy.data.objects.new('pin',None); bpy.context.scene.collection.objects.link(e)
    for o in set(bpy.context.scene.objects)-old-{e}: o.parent=e
    e.location=(x,y,z); e.rotation_euler=(0,0,turn); e.scale=(s,)*3
def here():
    """What is happening here: a map spread on the grass, the site's pin on it, and people coming."""
    island(23,2.1,1.65,'#a9e0b2')
    # the map, folded in four, a little above the grass
    old=set(bpy.context.scene.objects); W=mat('#fff6e6',.8)
    for i,(a,c) in enumerate(((-.13,'#fff6e6'),(.13,'#f6ecd8'),(-.13,'#fff6e6'),(.13,'#f6ecd8'))):
        box((.66,1.36,.03),mat(c,.8),(-.97+i*.645,0,.09),(0,a,0),bevel=.006)
    z=.135
    for p,c,r in(([(-1.2,.3,z),(-.6,.18,z),(0,.34,z),(.6,.2,z),(1.2,.36,z)],'#ffc24a',.04),([(-1.2,-.36,z),(-.5,-.3,z),(.1,-.42,z),(1.2,-.3,z)],'#9fc9e8',.055),([(-.62,-.62,z),(-.55,0,z),(-.7,.62,z)],'#e8a78f',.028),([(.5,-.62,z),(.62,0,z),(.5,.62,z)],'#e8a78f',.028)): tube(p,r,mat(c,.7))
    for x,y in((-.9,-.02),(.95,-.02),(.2,-.05)): box((.3,.2,.02),mat('#bfe3b4',.8),(x,y,z),bevel=.008)
    e=bpy.data.objects.new('map',None); bpy.context.scene.collection.objects.link(e)
    for o in set(bpy.context.scene.objects)-old-{e}: o.parent=e
    e.location=(-.02,.02,.02); e.rotation_euler=(.1,0,.1); e.scale=(1.08,)*3
    pin(-.05,.12,.17,1.0,('#0f7f76','#14b8a6','#ffc24a'),turn=.12)
    pin(1.3,.35,.5,.42,('#6741d9','#8f6fe8','#c3b0f5'),turn=-.2,door=False); pin(-1.42,.2,.62,.38,('#ff6b4a','#ff8f73','#ffc4b0'),turn=.25,door=False); pin(.98,.5,2.25,.3,('#2b8a5a','#4fb984','#a9e5c4'),turn=-.15,door=False)
    # people on their way to it
    person(-1.0,-.72,.18,.92,'#33404a','#8f7ae0','#e8b48c',turn=.45); person(.72,-.88,.18,.98,'#6b3a26','#ff8a6b','#f6cba8',True,turn=-.3); person(1.34,-.62,.18,.82,'#dfe5ea','#ffb65c','#f0bd98',bun=True,turn=-.55)
    tree(-1.6,.55,.85,'#5fb79c',seed=3); cone_tree(1.62,.75,.8,'#3fa39a'); shroom(-.32,-1.12,.75); stone(.1,-1.2,.1,3); stone(.25,-1.12,.06,6)
    sprinkle(14,12,1.95,1.5,[(0,0,1.35),(-1,-.72,.35),(.72,-.88,.35),(1.34,-.62,.32),(-.3,-1.1,.25),(.2,-1.15,.2),(-1.6,.55,.2),(1.62,.75,.2)])
