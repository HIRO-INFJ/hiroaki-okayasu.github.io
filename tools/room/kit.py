"""Blender で部屋（build_room.py）と旅の風景（build_shots.py）を組み立てるための共通の部品。読み込むと空の場面から始まる。"""
import bpy, bmesh, math, random, sys
from math import radians as R, pi, sin, cos
from pathlib import Path
from mathutils import Vector, Matrix

random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# ───────────────────────── 素材（単色のみ。質感は光でつくる）
MATS = {}
GRAIN = bpy.data.objects.new('grain', None); scene.collection.objects.link(GRAIN)
def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c]
def mat(hexc, emit=None):
    """emit=(昼の強さ, 夜の強さ)。色を 'wood:明るい色:暗い色:木目の強さ' と書くと、木目の見えるクリア塗装になる"""
    wood = hexc.split(':')[1:] if hexc.startswith('wood:') else None
    if wood: hexc = wood[0]
    key = (hexc, emit, tuple(wood or ()))
    if key in MATS: return MATS[key]
    m = bpy.data.materials.new(f'{hexc}{"_e" if emit else ""}{"_wood" if wood else ""}')
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    rgb = (*srgb(hexc), 1)
    b.inputs['Base Color'].default_value = rgb
    b.inputs['Roughness'].default_value = .75
    m.diffuse_color = rgb
    if emit:
        b.inputs['Emission Color'].default_value = rgb
        b.inputs['Emission Strength'].default_value = emit[0]
        m['emit_day'], m['emit_night'] = emit
    if wood:
        # 木目は Y 方向に流れる。GRAIN（空の目印）を物と一緒に動かすと、置いたあとも木目の向きが合う
        nt = m.node_tree; N_ = nt.nodes.new; L_ = nt.links.new
        tc = N_('ShaderNodeTexCoord'); tc.object = GRAIN
        def noise(scale, sx, sy, detail):
            mp = N_('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (sx, sy, sx); L_(tc.outputs['Object'], mp.inputs['Vector'])
            nz = N_('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = scale; nz.inputs['Detail'].default_value = detail; L_(mp.outputs['Vector'], nz.inputs['Vector']); return nz.outputs[0]
        def math_(op, a, b):
            n = N_('ShaderNodeMath'); n.operation = op
            for i, v in enumerate((a, b)):
                if isinstance(v, (int, float)): n.inputs[i].default_value = v
                else: L_(v, n.inputs[i])
            return n.outputs[0]
        rings = math_('FRACT', math_('MULTIPLY', noise(1, 11, .55, 1.2), 24), 0)            # 縦に長く流れる板目
        rings = math_('POWER', math_('ABSOLUTE', math_('SUBTRACT', math_('MULTIPLY', rings, 2), 1), 0), 7)     # 両側をぼかした細い筋
        pores = math_('POWER', noise(1, 330, 9, 2), 2.2)                                   # 細い導管のすじ
        k = math_('MINIMUM', math_('MULTIPLY', math_('ADD', math_('MULTIPLY', rings, .72), math_('MULTIPLY', pores, .75)), float(wood[2])), 1)
        mx = N_('ShaderNodeMix'); mx.data_type = 'RGBA'; L_(k, mx.inputs[0])
        cs = [q for q in mx.inputs if q.type == 'RGBA']; cs[0].default_value = rgb; cs[1].default_value = (*srgb(wood[1]), 1)
        L_(next(q for q in mx.outputs if q.type == 'RGBA'), b.inputs['Base Color'])
    MATS[key] = m
    return m

WALL, WALL2, TRIM = '#8fa99b', '#86a193', '#efe6d6'
FLOOR = ['#b98a5e', '#b28257', '#c09266', '#ab7c52']
WOOD, WOODL, WOODD = '#a8713f', '#d2a571', '#5f3d27'
CREAM, INK, METAL = '#f1e8d8', '#26262b', '#8d9096'
RED, NAVY, YEL, TEAL, ROSE = '#c8372d', '#2f4668', '#e9b33f', '#3f8a86', '#d98873'
LEAF, LEAF2 = '#4d7c4a', '#6a9a58'

# ───────────────────────── 形の部品
parts = {}   # 名前 -> [object]
def add(o, name, color, emit=None, smooth=False, bevel=0, seg=2):
    o.data.materials.clear(); o.data.materials.append(mat(color, emit))
    if bevel:
        m = o.modifiers.new('b', 'BEVEL'); m.width = bevel; m.segments = seg; m.limit_method = 'ANGLE'; m.angle_limit = R(40)
    if smooth or bevel:
        for p in o.data.polygons: p.use_smooth = True
    o['smooth'] = bool(smooth or bevel)
    parts.setdefault(name, []).append(o)
    return o
def obj(me, loc=(0, 0, 0), rot=(0, 0, 0)):
    o = bpy.data.objects.new('p', me); scene.collection.objects.link(o)
    o.location = loc; o.rotation_euler = rot
    return o
def box(name, color, size, loc, rot=(0, 0, 0), bevel=.012, emit=None, seg=2):
    me = bpy.data.meshes.new('box'); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts); bm.to_mesh(me); bm.free()
    return add(obj(me, loc, rot), name, color, emit, bevel=min(bevel, min(size) * .45), seg=seg)
def cyl(name, color, r, h, loc, rot=(0, 0, 0), r2=None, n=28, bevel=.006, emit=None, caps=True):
    me = bpy.data.meshes.new('cyl'); bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=caps, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h)
    bm.to_mesh(me); bm.free()
    return add(obj(me, loc, rot), name, color, emit, smooth=True, bevel=bevel if caps else 0)
def ball(name, color, r, loc, scale=(1, 1, 1), rot=(0, 0, 0), n=20, emit=None):
    me = bpy.data.meshes.new('ball'); bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=max(8, n // 2), radius=r)
    bmesh.ops.scale(bm, vec=scale, verts=bm.verts); bm.to_mesh(me); bm.free()
    return add(obj(me, loc, rot), name, color, emit, smooth=True)
def torus(name, color, R0, r, loc, rot=(0, 0, 0), sx=1, sy=1, n=40, k=10):
    vs, fs = [], []
    for i in range(n):
        a = 2 * pi * i / n
        for j in range(k):
            b = 2 * pi * j / k
            vs.append(((R0 * sx + r * cos(b)) * cos(a), (R0 * sy + r * cos(b)) * sin(a), r * sin(b)))
            fs.append((i * k + j, ((i + 1) % n) * k + j, ((i + 1) % n) * k + (j + 1) % k, i * k + (j + 1) % k))
    me = bpy.data.meshes.new('torus'); me.from_pydata(vs, [], fs)
    return add(obj(me, loc, rot), name, color, smooth=True)
def tube(name, color, pts, r, res=4, cyclic=False):
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = res; cu.use_fill_caps = True
    s = cu.splines.new('NURBS' if len(pts) > 2 else 'POLY'); s.points.add(len(pts) - 1)
    for p, c in zip(s.points, pts): p.co = (*c, 1)
    s.use_cyclic_u = cyclic
    if len(pts) > 2: s.use_endpoint_u = True; s.order_u = 3
    o = bpy.data.objects.new('t', cu); scene.collection.objects.link(o)
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(o)
    return add(obj(me), name, color, smooth=True)
def slab(name, color, outline, thick, M, bevel=.01):
    """輪郭（XY 平面）を厚みのある板にして、行列 M で置く"""
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, y, 0)) for x, y in outline])
    g = bmesh.ops.extrude_face_region(bm, geom=[f])
    bmesh.ops.translate(bm, vec=(0, 0, thick), verts=[v for v in g['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('slab'); bm.to_mesh(me); bm.free()
    o = obj(me); o.matrix_world = M
    return add(o, name, color, bevel=bevel)
def group(M, objs):
    """まとめて動かす"""
    bpy.context.view_layer.update()
    for o in objs: o.matrix_world = M @ o.matrix_world
def since(name, n): return parts[name][n:]
def T(x, y, z): return Matrix.Translation((x, y, z))
def RX(a): return Matrix.Rotation(R(a), 4, 'X')
def RY(a): return Matrix.Rotation(R(a), 4, 'Y')
def RZ(a): return Matrix.Rotation(R(a), 4, 'Z')
def smooth_loop(pts, n=6):
    """制御点を閉じた Catmull-Rom 曲線に"""
    out = []; L = len(pts)
    for i in range(L):
        p0, p1, p2, p3 = (Vector(pts[(i + k) % L]) for k in (-1, 0, 1, 2))
        for j in range(n):
            t = j / n
            out.append(tuple(.5 * ((2 * p1) + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3)))
    return out
