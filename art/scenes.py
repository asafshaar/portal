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
