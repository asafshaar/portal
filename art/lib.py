import bpy, bmesh, math, random, sys
from mathutils import Vector, noise, Matrix
def lin(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]+[1]
M={}
def mat(h,rough=.75,emit=0,sss=0,metal=0):
    k=(h,rough,emit,sss,metal)
    if k in M: return M[k]
    m=bpy.data.materials.new(h); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; c=lin(h)
    b.inputs['Base Color'].default_value=c; b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=c; b.inputs['Emission Strength'].default_value=emit
    if sss: b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.3,.2,.15); b.inputs['Subsurface Scale'].default_value=.3
    M[k]=m; return m
def reset(w=900,h=900,samples=32,target=(0,0,.35),dist=17,elev=17,lens=95):
    bpy.ops.wm.read_factory_settings(use_empty=True); M.clear()
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.samples=samples; c.use_denoising=True; c.max_bounces=5; c.use_adaptive_sampling=True
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.film_transparent=True; s.view_settings.view_transform='Standard'
    s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; s.render.threads_mode='FIXED'; s.render.threads=2
    W=bpy.data.worlds.new('w'); s.world=W; W.use_nodes=True; nt=W.node_tree; bg=nt.nodes['Background']
    tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); mr=nt.nodes.new('ShaderNodeMapRange'); cr=nt.nodes.new('ShaderNodeValToRGB')
    mr.inputs[1].default_value=-1; nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs[2],mr.inputs[0]); nt.links.new(mr.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],bg.inputs[0])
    e=cr.color_ramp.elements; e[0].color=lin('#ffb59a'); e[1].color=lin('#9cc4f5'); x=e.new(.5); x.color=lin('#ffd9d2'); bg.inputs[1].default_value=.95
    def sun(col,en,rot,ang):
        l=bpy.data.lights.new('s','SUN'); l.color=lin(col)[:3]; l.energy=en; l.angle=math.radians(ang); o=bpy.data.objects.new('s',l); o.rotation_euler=[math.radians(a) for a in rot]; s.collection.objects.link(o)
    sun('#ffe3b8',3.1,(48,0,-42),6); sun('#ff9fb8',1.1,(75,0,140),20)
    cam=bpy.data.cameras.new('c'); cam.lens=lens; o=bpy.data.objects.new('c',cam); a=math.radians(elev); t=Vector(target)
    o.location=t+Vector((0,-dist*math.cos(a),dist*math.sin(a))); o.rotation_euler=(t-o.location).to_track_quat('-Z','Y').to_euler(); s.collection.objects.link(o); s.camera=o
def link(o,m=None,smooth=True):
    bpy.context.scene.collection.objects.link(o)
    if m: o.data.materials.append(m)
    if smooth and hasattr(o.data,'polygons'):
        for p in o.data.polygons: p.use_smooth=True
    return o
def mesh(bm,m,loc=(0,0,0),rot=(0,0,0),scale=(1,1,1),smooth=True,bevel=0,sub=0):
    d=bpy.data.meshes.new('m'); bm.to_mesh(d); bm.free(); o=bpy.data.objects.new('m',d); link(o,m,smooth)
    o.location=loc; o.rotation_euler=rot; o.scale=scale if hasattr(scale,'__len__') else (scale,)*3
    if bevel:
        b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=4; b.limit_method='ANGLE'; b.angle_limit=.6
        if smooth: w=o.modifiers.new('w','WEIGHTED_NORMAL')
    if sub: u=o.modifiers.new('u','SUBSURF'); u.levels=u.render_levels=sub
    return o
def box(size,m,loc,rot=(0,0,0),bevel=.04):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.scale(bm,vec=size,verts=bm.verts); return mesh(bm,m,loc,rot,bevel=bevel)
def cyl(r1,r2,h,m,loc,rot=(0,0,0),bevel=.02,seg=40):
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r1,radius2=max(r2,.0001),depth=h); return mesh(bm,m,loc,rot,bevel=bevel)
def ball(r,m,loc,scale=(1,1,1),lump=0,seed=0,freq=1.6,sub=4):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=r)
    if lump:
        for v in bm.verts: v.co*=1+lump*noise.noise(v.co/r*freq+Vector((seed*7.3,seed,0)))
    return mesh(bm,m,loc,scale=scale)
def tube(pts,r,m,closed=False,res=6):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=res; c.use_fill_caps=True
    s=c.splines.new('NURBS'); s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts): p.co=(*q,1)
    s.use_endpoint_u=True; s.order_u=3; s.resolution_u=12; s.use_cyclic_u=closed
    o=bpy.data.objects.new('c',c); bpy.context.scene.collection.objects.link(o); c.materials.append(m); return o
def island(seed,rx=2.1,ry=1.65,grass='#7cc48f',rock='#e3b8a8',rock2='#c99aa4',depth=2.0):
    n=96
    def R(a,k,f): return 1+k*noise.noise(Vector((math.cos(a)*f+seed*3.1,math.sin(a)*f,seed)))
    def shell(rings,m,sub=1):
        bm=bmesh.new(); L=[]
        for z,s,fn in rings:
            L.append([bm.verts.new((math.cos(2*math.pi*i/n)*rx*s*fn(2*math.pi*i/n,z),math.sin(2*math.pi*i/n)*ry*s*fn(2*math.pi*i/n,z),z(2*math.pi*i/n) if callable(z) else z)) for i in range(n)])
        for A,B in zip(L,L[1:]):
            for i in range(n): bm.faces.new((A[i],A[(i+1)%n],B[(i+1)%n],B[i]))
        bm.faces.new(L[0][::-1]); bm.faces.new(L[-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); return mesh(bm,m,sub=sub)
    edge=lambda a,z=0:R(a,.22,1.1)
    drip=lambda a:-.24-.13*math.sin(a*9+seed)-.2*noise.noise(Vector((math.cos(a)*4,math.sin(a)*4,seed+9)))
    shell([(.02,.2,edge),(.015,.6,edge),(0,.9,edge),(-.05,.985,edge),(-.13,1.0,edge),(drip,.985,edge),(lambda a:drip(a)-.02,.93,edge),(-.12,.86,edge)],mat(grass,.85))
    def rk(s2):
        def f(a,z):
            z=z if not callable(z) else 0
            return R(a,.22,1.1)*(1+max(0,min(1,(-z-.28)*1.7))*(.42*noise.noise(Vector((math.cos(a)*2.4+seed,math.sin(a)*2.4,z*1.1+seed*2)))+.2*noise.noise(Vector((math.cos(a)*5,math.sin(a)*5,z*3+seed)))+.1*noise.noise(Vector((math.cos(a)*11,math.sin(a)*11,z*7+seed)))))
        return f
    prof=[(-.08,.93)]+[(-.2-1.75*i/22,.94*(1-(i/22)**1.35)**.85*(1+.035*math.sin(i*1.9))+.05*(1-i/22)) for i in range(22)]+[(-1.97,.03)]
    shell([(z*depth/2,s,rk(1)) for z,s in prof],mat(rock,.9))
    r=random.Random(seed)
    for i in range(9):
        a=r.uniform(math.pi*1.05,math.pi*1.95); z=r.uniform(-1.1,-.4)*depth/2; s=.95*(1+z*.55)
        ball(r.uniform(.1,.24),mat(rock2,.9),(math.cos(a)*rx*s*.92,math.sin(a)*ry*s*.92,z),(1.2,1,.8),.35,i,sub=3)
def tree(x,y,s=1,leaf='#5fb79c',trunk='#8a5a55',seed=0,z=0):
    tube([(x,y,z-.05),(x+.03*s,y,z+.3*s),(x-.02*s,y,z+.62*s)],.055*s,mat(trunk,.8))
    r=random.Random(seed)
    for dx,dy,dz,rr in((0,0,.95,.36),(-.24,.03,.74,.25),(.25,-.03,.78,.26),(.04,-.18,.72,.23)): ball(rr*s,mat(leaf,.85,0,.1),(x+dx*s,y+dy*s,z+dz*s),(1,1,.92),.22,seed+dx*9)
def cone_tree(x,y,s=1,leaf='#3fa39a'):
    cyl(.05*s,.05*s,.25*s,mat('#8a5a55'),(x,y,.1*s))
    for i in range(3): cyl((.34-.08*i)*s,.02,.42*s,mat(leaf,.85),(x,y,(.36+.25*i)*s),bevel=.03)
def flower(x,y,c='#ff8fa3',s=1,z=0):
    tube([(x,y,z),(x+.01,y,z+.1*s),(x,y,z+.2*s)],.011*s,mat('#4a9a6b'))
    for i in range(5): a=i*2*math.pi/5; ball(.042*s,mat(c,.6),(x+math.cos(a)*.052*s,y+math.sin(a)*.052*s-.01,z+.215*s),(1,1,.6),sub=2)
    ball(.034*s,mat('#ffd34d',.6),(x,y-.015*s,z+.235*s),sub=2)
def shroom(x,y,s=1,c='#f2607d'):
    cyl(.05*s,.038*s,.2*s,mat('#fff1df'),(x,y,.09*s))
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=32,v_segments=16,radius=.15*s); bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,-.03*s),plane_no=(0,0,1),clear_inner=True); 
    e=[e for e in bm.edges if e.is_boundary]; bmesh.ops.edgeloop_fill(bm,edges=e); mesh(bm,mat(c,.5),(x,y,.2*s),scale=(1,1,.85))
    for a,b in((-1.6,.6),(-2.4,.3),(-.8,.35),(-1.5,1.15)): ball(.024*s,mat('#fff6e8'),(x+math.cos(a)*math.cos(b)*.145*s,y+math.sin(a)*math.cos(b)*.145*s,.2*s+math.sin(b)*.125*s),sub=2)
def stone(x,y,s=.1,seed=0,c='#e8d5cf'): ball(s,mat(c,.9),(x,y,.01),(1.2,1,.6),.3,seed,sub=3)
def sprinkle(seed,n,rx,ry,avoid=()):
    r=random.Random(seed); cs=['#ff8fa3','#fff1df','#ffb65c','#b79af0']; k=0
    while k<n:
        a=r.uniform(0,7); d=math.sqrt(r.random())*.82; x,y=math.cos(a)*rx*d,math.sin(a)*ry*d
        if any((x-u)**2+(y-v)**2<w*w for u,v,w in avoid): continue
        flower(x,y,r.choice(cs),r.uniform(.75,1.05)); k+=1
def arch(x,y,z,r,hole,h,d,m,bevel=.03):
    """An arch standing on z: outer radius r, h high in all. hole is the inner radius, 0 for a solid door."""
    c=h-r; N=48; ring=lambda q:[(q*math.cos(math.pi*i/N),c+q*math.sin(math.pi*i/N)) for i in range(N+1)]
    p=[(r,0)]+ring(r)+[(-r,0)]+([(-hole,0)]+ring(hole)[::-1]+[(hole,0)] if hole else [])
    bm=bmesh.new(); f=bm.faces.new([bm.verts.new((u,-d/2,v)) for u,v in p])
    e=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,d,0),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    return mesh(bm,m,(x,y,z),bevel=bevel)
def gate(x,y,w,wall,door,z=0,depth=.24):
    """The shaarhq logo as a standing gate, w wide: walls 40, gaps 22 and a door 36, out of 160 (see logo.svg)."""
    u=w/160; arch(x,y,z,80*u,40*u,160*u,depth,wall,.035); return arch(x,y,z,18*u,0,76*u,depth*.6,door,.025)
def render(path): bpy.context.scene.render.filepath=path; bpy.ops.render.render(write_still=True)
