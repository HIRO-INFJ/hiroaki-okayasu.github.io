"""Room のカメラで見られる「旅の風景」を Blender で作って描き出す。実際の写真は使わず、すべて模型。

  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P tools/room/build_shots.py -- camino [--samples 96] [--width 1200] [--out DIR]
出力: designs/room/shots/<名前>.webp と <名前>-s.webp（一覧と机の上のプリント用）
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent)); sys.dont_write_bytecode = True
from kit import *
argv = sys.argv[sys.argv.index('--') + 1:]
def opt(n, d): return argv[argv.index(n) + 1] if n in argv else d
NAME = argv[0]; W = int(opt('--width', 1200)); OUT = Path(opt('--out', Path(__file__).resolve().parents[2] / 'designs/room/shots')); OUT.mkdir(parents=True, exist_ok=True)
random.seed(sum(map(ord, NAME)))
A = 'a'; rnd = random.uniform

def aim(a, b): return (Vector(b) - Vector(a)).to_track_quat('-Z', 'Y').to_euler()
def sky(stops, strength=1):
    """stops: [(高さ 0..1, 色)] 地平線から上へのグラデーション"""
    w = bpy.data.worlds.new('w'); scene.world = w; w.use_nodes = True; nt = w.node_tree; bg = next(n for n in nt.nodes if n.type == 'BACKGROUND')
    tc = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); cr = nt.nodes.new('ShaderNodeValToRGB')
    nt.links.new(tc.outputs['Generated'], sp.inputs[0]); nt.links.new(sp.outputs[2], cr.inputs[0]); nt.links.new(cr.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = strength
    e = cr.color_ramp.elements
    while len(e) < len(stops): e.new(.5)
    for q, (p, c) in zip(e, stops): q.position = p; q.color = (*srgb(c), 1)
def sun(frm, to, energy, color, angle=2):
    d = bpy.data.lights.new('sun', 'SUN'); d.energy = energy; d.color = color; d.angle = R(angle); o = bpy.data.objects.new('sun', d); scene.collection.objects.link(o); o.rotation_euler = aim(frm, to)
def camera(frm, to, lens=35, focus=None, f=2.8):
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); scene.collection.objects.link(o); scene.camera = o; o.location = frm; o.rotation_euler = aim(frm, to); c.lens = lens
    if focus: c.dof.use_dof = True; c.dof.focus_distance = (Vector(focus) - Vector(frm)).length; c.dof.aperture_fstop = f
def ground(fn, color, x=(-60, 60), y=(-6, 160), n=120):
    vs, fs = [], []
    for j in range(n + 1):
        yy = y[0] + (y[1] - y[0]) * (j / n) ** 1.8
        for i in range(n + 1): xx = x[0] + (x[1] - x[0]) * i / n; vs.append((xx, yy, fn(xx, yy)))
    for j in range(n):
        for i in range(n): a = j * (n + 1) + i; fs.append((a, a + 1, a + n + 2, a + n + 1))
    me = bpy.data.meshes.new('g'); me.from_pydata(vs, [], fs); return add(obj(me), A, color, smooth=True)
def ribbon(fn, path, width, color, lift=.03, y=(-6, 140), n=160):
    vs, fs = [], []
    for j in range(n + 1):
        yy = y[0] + (y[1] - y[0]) * (j / n) ** 1.8; c = path(yy)
        for s in range(5): xx = c + width * (s / 4 - .5); vs.append((xx, yy, max(fn(xx, yy), fn(c, yy)) + lift - (.05 if s in (0, 4) else 0)))
        if j: a = (j - 1) * 5; fs += [(a + s, a + s + 1, a + s + 6, a + s + 5) for s in range(4)]
    me = bpy.data.meshes.new('r'); me.from_pydata(vs, [], fs); return add(obj(me), A, color, smooth=True)
def cloud(x, y, z, s=1, c='#ffffff'):
    for i in range(7): ball(A, c, s * rnd(.9, 1.7), (x + (i - 3) * s * 1.1, y + rnd(-1, 1) * s, z + rnd(0, .8) * s * (1 - abs(i - 3) / 4)), (1.2, 1, .75))
def tree(x, y, z, s=1, c='#4f7a43'):
    cyl(A, '#6b4a30', .09 * s, 1.2 * s, (x, y, z + .6 * s), n=8)
    for i in range(5): ball(A, c, rnd(.5, .75) * s, (x + rnd(-.45, .45) * s, y + rnd(-.45, .45) * s, z + rnd(1.3, 2.2) * s), n=14)
def pine(x, y, z, s=1, c='#2f5a45', snow=False):
    cyl(A, '#5a3f2b', .1 * s, .5 * s, (x, y, z + .25 * s), n=8)
    for i in range(4):
        cyl(A, c, (.95 - i * .2) * s, .95 * s, (x, y, z + (.75 + i * .55) * s), r2=.06 * s, n=9, bevel=0)
        if snow: cyl(A, '#f6f9fc', (.8 - i * .18) * s, .62 * s, (x, y, z + (.94 + i * .55) * s), r2=.04 * s, n=9, bevel=0)
def shell(M, s=1):
    """巡礼路のしるしのホタテ"""
    k = len(parts.get(A, []))
    for i in range(9): a = R(-64 + i * 16); tube(A, '#f5c62c', [(0, 0, 0), (sin(a) * .5 * s, cos(a) * .5 * s, 0)], .034 * s, res=2)
    box(A, '#f5c62c', (.2 * s, .08 * s, .05 * s), (0, -.02 * s, 0), bevel=.01); group(M, since(A, k))
def arrow(M, s=1, c='#f5c62c'):
    k = len(parts.get(A, [])); box(A, c, (.62 * s, .1 * s, .02), (0, 0, 0), bevel=.004)
    for q in (-1, 1): box(A, c, (.3 * s, .1 * s, .02), (.22 * s, q * .09 * s, 0), (0, 0, R(-45 * q)), bevel=.004)
    group(M, since(A, k))
def milestone(x, y, z, turn=0, s=1):
    k = len(parts.get(A, [])); box(A, '#b9b3a6', (.42, .3, 1.15), (0, 0, .57), bevel=.03, seg=3); box(A, '#a8a294', (.5, .38, .14), (0, 0, .06), bevel=.03)
    box(A, '#2b5fa8', (.32, .02, .32), (0, -.153, .88), bevel=.004)
    shell(T(0, -.168, .77) @ RX(90), .46); arrow(T(0, -.158, .52) @ RX(90), .5)
    group(T(x, y, z) @ RZ(turn) @ Matrix.Scale(s, 4), since(A, k))
def backpack(x, y, z, turn=0):
    k = len(parts.get(A, []))
    box(A, '#c9532f', (.36, .24, .52), (0, 0, .3), bevel=.09, seg=4); box(A, '#a8421f', (.3, .1, .24), (0, -.14, .2), bevel=.045, seg=3); box(A, '#d9683f', (.37, .27, .15), (0, 0, .56), bevel=.06, seg=3)
    cyl(A, '#3f6d8a', .085, .42, (0, 0, .7), (0, R(90), 0), bevel=.02); shell(T(.02, -.2, .26) @ RX(84), .28)
    for q in (-1, 1): box(A, '#2b2b2e', (.03, .02, .3), (q * .1, -.125, .42), bevel=.005)
    group(T(x, y, z) @ RZ(turn) @ RX(-9), since(A, k))

def camino():        # 巡礼路の麦畑
    h = lambda x, y: .55 * sin(x * .09 + y * .05) + .9 * sin(y * .045) + .012 * max(0, y - 20) + .02 * abs(x) * (y > 30)
    path = lambda y: -.1 + 2.2 * sin(y * .075) * min(1, y / 25) + .02 * y
    ground(h, '#d9b04e'); ribbon(h, path, 2.3, '#d6a86c'); ribbon(h, path, .5, '#b9c06a', .045)
    for i in range(1500):
        y = 1.2 + 26 * rnd(0, 1) ** 1.7; x = path(y) + random.choice((-1, 1)) * (1.35 + rnd(0, 7) * (1 + y / 20)); z = h(x, y); L = rnd(.45, .7)
        if .9 < x < 3.1 and y < 3.9: continue
        c = random.choice(('#e3bd55', '#d5a540', '#ecc968')); o = box(A, c, (.022, .022, L), (x, y, z + L / 2), (rnd(-.15, .15), rnd(-.15, .15), 0), bevel=0); ball(A, c, .035, (x, y, z + L), (1, 1, 2.4), n=8) if y < 11 else None
    for i in range(60):
        y = rnd(1.5, 9); x = path(y) + random.choice((-1, 1)) * rnd(1.25, 1.9); ball(A, '#d8402c', .055, (x, y, h(x, y) + rnd(.25, .45)), (1, 1, .7), n=10)
    milestone(1.65, 3.4, h(1.65, 3.4) - .12, -16, 1.05); backpack(2.25, 3.15, h(2.25, 3.1) - .1, -14); tube(A, '#8a5a34', [(2.62, 2.95, h(2.6, 3)), (2.2, 3.5, 1.55 + h(2.2, 3.5))], .022)
    for x, y, s in ((-9, 42, 1.6), (-6.500, 45, 1.3), (12, 50, 1.8), (22, 60, 2), (-24, 66, 2.2), (4.500, 74, 1.5)): tree(x, y, h(x, y), s)
    for i in range(7): box(A, random.choice(('#e8d8bd', '#dcc6a2')), (2.4, 2.4, 1.8), (-20 + i * 2.7, 88 + rnd(-2, 2), h(-20 + i * 2.7, 88) + .9), bevel=.05); cyl(A, '#b5603d', 2, 1, (-20 + i * 2.7, 88, h(-20 + i * 2.7, 88) + 2.3), (0, 0, R(45)), r2=0, n=4, bevel=0)
    box(A, '#d9c4a0', (1.7, 1.7, 5), (-11, 90, h(-11, 90) + 2.500), bevel=.05); cyl(A, '#b5603d', 1.4, 1.6, (-11, 90, h(-11, 90) + 5.8), (0, 0, R(45)), r2=0, n=4, bevel=0)
    cloud(-22, 110, 26, 3); cloud(14, 120, 33, 3.6); cloud(44, 120, 24, 2.6)
    sky([(0, '#f6ead0'), (.12, '#bfe0f0'), (.5, '#4e9bd6'), (1, '#2f74b8')], .8); sun((-6, -4, 7), (0, 6, 0), 4.2, (1, .88, .68)); camera((-.35, -2.5, 1.75), (.75, 9, 1.35), 30, (1.65, 3.4, 1), 2.4)

def cathedral():     # サンティアゴの大聖堂と広場
    ST, S2, DK = '#cdb48c', '#bfa379', '#54483c'
    for i in range(30):
        for j in range(24): box(A, random.choice(('#b7ab98', '#aca08d', '#c0b5a3')), (1.17, 1.17, .1), (-17.500 + i * 1.2, -6 + j * 1.2, -.05), bevel=.02, seg=1)
    box(A, ST, (24, 5, 9), (0, 26, 4.500), bevel=.08)
    for q in (-1, 1): box(A, S2, (9, 5, 7.500), (q * 16.500, 27, 3.7), bevel=.08)
    for q in range(-7, 8):
        if abs(q) > 1:
            for zz in (3.4, 6.4): box(A, DK, (.75, .2, 1.6), (q * 2.9 if abs(q) > 4 else q * 2.500 + .4 * (q > 0) - .4 * (q < 0), 24.4 if abs(q) > 4 else 23.45, zz), bevel=.05)
    def tower(x):
        box(A, ST, (4.2, 4.2, 14), (x, 24, 7), bevel=.08)
        for zz, w in ((9, 4.6), (14, 4.7), (18.3, 3.9)): box(A, S2, (w, w, .4), (x, 24, zz), bevel=.06)
        for zz in (4.500, 11.3):
            box(A, DK, (1.1, .3, 2.300), (x, 21.85, zz), bevel=.1)
            for q in (-1, 1): cyl(A, S2, .24, 3.6, (x + q * 1.6, 21.85, zz), n=14)
        box(A, ST, (3.4, 3.4, 4.2), (x, 24, 16.2), bevel=.08); box(A, DK, (1, .3, 2.400), (x, 22.25, 16.2), bevel=.2)
        for a in (-1, 1):
            for b in (-1, 1): cyl(A, S2, .34, 1.5, (x + a * 1.8, 24 + b * 1.8, 15), r2=.05, n=10); ball(A, S2, .25, (x + a * 1.8, 24 + b * 1.8, 15.9))
        cyl(A, ST, 1.500, 2.2, (x, 24, 19.6), n=8); ball(A, S2, 1.500, (x, 24, 20.7), (1, 1, .85)); cyl(A, ST, .6, 1.300, (x, 24, 22.5), n=8); ball(A, S2, .62, (x, 24, 23.2)); cyl(A, S2, .1, 1.500, (x, 24, 24.3), r2=.02, n=8)
    tower(-5.200); tower(5.200)
    box(A, ST, (6.4, 3.4, 13), (0, 23.8, 6.500), bevel=.08); box(A, S2, (6.700, 3.6, .4), (0, 23.700, 9), bevel=.06); box(A, S2, (6.700, 3.6, .4), (0, 23.700, 13), bevel=.06)
    slab(A, ST, [(-3.200, 0), (3.200, 0), (2.200, 2.300), (1.300, 2.600), (.8, 4.300), (-.8, 4.300), (-1.300, 2.600), (-2.200, 2.300)], 1.500, T(0, 24.300, 13.200) @ RX(90), bevel=.05)
    cyl(A, '#6d86a0', 1.700, .3, (0, 22.05, 11), (R(90), 0, 0), n=40); torus(A, S2, 1.700, .17, (0, 21.95, 11), (R(90), 0, 0))
    for i in range(6): box(A, S2, (.09, .1, 3.300), (0, 21.86, 11), (0, i * pi / 6, 0), bevel=0)
    for q in (-2.4, -.9, .9, 2.4): cyl(A, S2, .27, 6, (q, 21.95, 5.700), n=16)
    for q in (-1.65, 1.65, 0): box(A, DK, (.95, .3, 3), (q, 21.98, 4.2), bevel=.2)
    box(A, '#54483c', (1, .3, 2), (0, 21.9, 15), bevel=.2); ball(A, '#e9dcc0', .32, (0, 21.700, 15.600)); cyl(A, '#e9dcc0', .32, 1.300, (0, 21.700, 14.800), r2=.2)
    for i in range(12): box(A, '#c4b08e', (9 - i * .22, .6, .26), (0, 17.6 + i * .36, .13 + i * .22), bevel=.02)
    for q in (-1, 1): box(A, S2, (.5, 5, 1.200), (q * 4.800, 19.4, 1.8), (R(28), 0, 0), bevel=.06)
    backpack(-2.3, 3.4, 0, 24); tube(A, '#8a5a34', [(-1.75, 3.3, .02), (-2.22, 3.75, 1.5)], .024)
    for i in range(16): x, y = rnd(1.500, 7), rnd(4, 9); k = len(parts[A]); ball(A, '#7d8794', .1, (0, 0, .13), (.8, 1.400, .9), n=10); ball(A, '#5b6b7a', .055, (0, -.12, .24), n=8); group(T(x, y, 0) @ RZ(rnd(0, 360)), since(A, k))
    cloud(-22, 60, 26, 2.6, '#ffe9d2'); cloud(20, 70, 34, 3, '#ffe9d2')
    sky([(0, '#ffd9a6'), (.16, '#f3cfae'), (.42, '#8fb9dc'), (1, '#3f77b5')], .75); sun((-12, -12, 9), (0, 22, 5), 4.4, (1, .78, .52)); camera((-3, -5.5, 1.15), (.35, 22, 8.3), 27, (-2.3, 3.4, .5), 4)

def romer():         # ドイツの木組みの家並み
    for i in range(40):
        for j in range(34): box(A, random.choice(('#9b958c', '#8d877e', '#a8a298')), (.44, .44, .1), (-9 + i * .46 + (j % 2) * .23, -5 + j * .46, -.05 + rnd(-.012, .012)), bevel=.05, seg=2)
    def house(x, w, wall, beam, floors, roofc, y=9.5):
        fh = 1.95; k = len(parts[A]); H_ = 2.400 + floors * fh; f = -.0
        box(A, '#c9b8a0', (w, 4, 2.4), (0, 2, 1.2), bevel=.04)
        for q in (-1, 1): box(A, '#3c4a52', (w * .3, .1, 1.25), (q * w * .24, -.02, 1.25), bevel=.03); box(A, random.choice(('#b5453a', '#3f6d5a', '#d9a13c')), (w * .36, .6, .07), (q * w * .24, -.3, 2.08), (R(24), 0, 0), bevel=.01)
        box(A, '#5c3a26', (w * .13, .1, 1.800), (0, -.03, .95), bevel=.03)
        def beams(z0, ww):
            for zz in (z0 + .07, z0 + fh - .07): box(A, beam, (ww, .08, .15), (0, f - .03, zz), bevel=.01)
            n = max(3, round(ww / 1.05)); cw = ww / n
            for i in range(n + 1): box(A, beam, (.13, .08, fh), (-ww / 2 + .065 + i * (ww - .13) / n, f - .03, z0 + fh / 2), bevel=.01)
            for i in range(n):
                cx = -ww / 2 + cw * (i + .5)
                if (i + n) % 2 or n < 4 and i != 1:
                    box(A, '#4a5a66', (cw * .52, .06, .9), (cx, f - .02, z0 + 1.1), bevel=.01); box(A, '#fbf7ee', (cw * .56, .07, .05), (cx, f - .05, z0 + 1.1), bevel=0); box(A, '#fbf7ee', (.05, .07, .92), (cx, f - .05, z0 + 1.1), bevel=0)
                    box(A, '#7a5236', (cw * .6, .22, .16), (cx, f - .16, z0 + .56), bevel=.02)
                    for q in range(5): ball(A, random.choice(('#d8402c', '#e86a8a', '#f2c23e', '#5a8a48')), .075, (cx + (q - 2) * cw * .13, f - .2, z0 + .69), n=8)
                else:
                    for q in (-1, 1): box(A, beam, (.11, .07, fh * 1.02), (cx, f - .025, z0 + fh / 2), (0, R(q * math.degrees(math.atan(cw / fh)) * .82), 0), bevel=.01)
        for i in range(floors): z0 = 2.400 + i * fh; box(A, wall, (w, 4, fh), (0, 2, z0 + fh / 2), bevel=.01); beams(z0, w)
        gh = w * .92; slab(A, wall, [(-w / 2, 0), (w / 2, 0), (0, gh)], 4, T(0, 4, H_) @ RX(90), bevel=0)
        for zz in (gh * .3, gh * .6): box(A, beam, (w * (1 - zz / gh), .08, .13), (0, f - .03, H_ + zz), bevel=.01)
        box(A, beam, (.13, .08, gh), (0, f - .03, H_ + gh / 2), bevel=.01); box(A, '#4a5a66', (.5, .1, .6), (0, f - .04, H_ + gh * .16), bevel=.02)
        L = math.hypot(w / 2, gh) + .35
        for q in (-1, 1): box(A, roofc, (.16, 4.6, L), (q * (w / 4 + .06), 1.9, H_ + gh / 2 + .02), (0, R(-q * math.degrees(math.atan2(w / 2, gh))), 0), bevel=.03)
        group(T(x, y, 0), since(A, k))
    x = -9.1
    for w, wall, beam, fl, rf in ((3.5, '#f3e6cb', '#7a3b2a', 3, '#6b5148'), (3.9, '#f6efe0', '#4b3223', 3, '#57504e'), (3.3, '#eecf9a', '#6e2f24', 4, '#7a4a3a'), (4.0, '#f7f0e2', '#3f2c22', 3, '#5b4a46'), (3.6, '#e9d3b5', '#8a3d2c', 3, '#6b5148')): house(x + w / 2, w, wall, beam, fl, rf); x += w + .04
    cyl(A, '#b9a78c', 1.300, .5, (1.700, 3.6, .25), n=8, bevel=.05); cyl(A, '#6fa3b8', 1.100, .06, (1.700, 3.6, .5), n=8); cyl(A, '#b9a78c', .24, 1.700, (1.700, 3.6, 1.1), n=8); ball(A, '#b9a78c', .34, (1.700, 3.6, 2), (1, 1, .6)); cyl(A, '#5a7a68', .14, .8, (1.700, 3.6, 2.5), r2=.07); ball(A, '#5a7a68', .13, (1.700, 3.6, 3))
    for q in range(4): a = q * pi / 2 + .4; tube(A, '#a8d2e0', [(1.700 + cos(a) * .3, 3.6 + sin(a) * .3, 2), (1.700 + cos(a) * .7, 3.6 + sin(a) * .7, 1.700), (1.700 + cos(a) * .85, 3.6 + sin(a) * .85, .5)], .025, res=2)
    for lx in (-3.6, 5.4): cyl(A, INK_, .05, 3, (lx, 5.2, 1.5), n=10); box(A, '#ffe2a8', (.24, .24, .36), (lx, 5.2, 3.15), bevel=.03, emit=(3, 3)); cyl(A, INK_, .22, .16, (lx, 5.2, 3.42), r2=.04, n=8)
    # 自転車
    k = len(parts[A])
    for q in (0, 1.05): torus(A, INK_, .34, .022, (q, 0, .36), (R(90), 0, 0))
    for a, b in (((0, 0, .36), (.33, 0, .84)), ((.33, 0, .84), (.88, 0, .84)), ((.88, 0, .84), (.45, 0, .36)), ((.45, 0, .36), (.3, 0, .95)), ((0, 0, .36), (.45, 0, .36)), ((.86, 0, .98), (1.05, 0, .36)), ((.8, -.2, 1.02), (.8, .2, 1.02))): tube(A, '#c23b2e', [a, b], .02)
    box(A, '#5a3a26', (.24, .13, .05), (.29, 0, .98), bevel=.02); box(A, '#b98a55', (.3, .26, .2), (1.15, 0, .98), bevel=.03); group(T(-2.500, 1.700, 0) @ RZ(-22), since(A, k))
    cloud(-10, 40, 22, 2.2); cloud(9, 45, 26, 2.6)
    sky([(0, '#e6eef2'), (.2, '#a9d0ea'), (.6, '#4c93cf'), (1, '#3377b8')], .85); sun((-8, -9, 11), (0, 8, 3), 3.6, (1, .9, .75)); camera((-.4, -5.2, 1.5), (.1, 9, 4.5), 25, (0, 8, 4), 5.6)

def autobahn():      # 夕暮れのアウトバーン
    h = lambda x, y: (.0 if abs(x - 2) < 11 else (abs(x - 2) - 11) * .16 * (1 + .5 * sin(y * .06 + x * .1))) - .05
    ground(h, '#6f8a4a', (-70, 70), (-8, 260)); box(A, '#4a4b50', (12, 300, .1), (0, 140, 0), bevel=0); box(A, '#4a4b50', (8, 300, .1), (12, 140, 0), bevel=0)
    for x in (-5.4, 5.4, 8.6): box(A, '#f2f2ee', (.16, 300, .02), (x, 140, .06), bevel=0)
    for x in (-1.8, 1.8):
        for i in range(38): box(A, '#f2f2ee', (.15, 3, .02), (x, -4 + i * 7, .06), bevel=0)
    for x in (-6.3, 6.4, 7.6):
        box(A, '#b9bec4', (.07, 280, .16), (x, 134, .72), bevel=.02); box(A, '#9aa0a6', (.05, 280, .06), (x, 134, .6), bevel=0)
        for i in range(60): box(A, '#8d9298', (.09, .09, .72), (x, -4 + i * 4, .36), bevel=0)
    for x, col in ((-9.4, 1), (9.6, 0)): pass
    # 標識
    for x in (-7, 6.9): cyl(A, '#9aa0a6', .14, 7.6, (x, 30, 3.8), n=12)
    box(A, '#9aa0a6', (14.2, .2, .25), (0, 30, 7.5), bevel=.02)
    for x, w in ((-3.3, 5.4), (3.2, 5)): box(A, '#ffffff', (w, .1, 2.7), (x, 29.8, 6.6), bevel=.06); box(A, '#1f55a8', (w - .16, .1, 2.54), (x, 29.76, 6.6), bevel=.05)
    def words(t, x, z, s, M_='#ffffff'):
        cu = bpy.data.curves.new('t', 'FONT'); cu.body = t; cu.size = s; cu.extrude = .01; cu.align_x = 'LEFT'; o = bpy.data.objects.new('t', cu); scene.collection.objects.link(o)
        me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); add(obj(me, (x, 29.68, z), (R(90), 0, 0)), A, M_)
    words('Frankfurt', -5.3, 6.7, .95); words('A 5', -5.3, 5.75, .62); words('Köln', 1.0, 6.7, .95); words('A 3', 1.0, 5.75, .62)
    for x, z, a in ((-1.35, 6.2, 90), (4.95, 6, 90)): arrow(T(x, 29.66, z) @ RX(90) @ RZ(a), 1.4, '#ffffff')
    def car(x, y, c, back=True, s=1):
        k = len(parts[A]); box(A, c, (1.85, 4.4, .62), (0, 0, .62), bevel=.17, seg=4); box(A, '#23282e', (1.6, 2.5, .56), (0, -.25, 1.14), bevel=.2, seg=4); box(A, c, (1.5, 1.9, .08), (0, -.3, 1.42), bevel=.035)
        for a in (-.86, .86):
            for b in (-1.35, 1.4): cyl(A, '#17181a', .34, .24, (a, b, .34), (0, R(90), 0), n=24, bevel=.04); cyl(A, '#a9adb2', .2, .26, (a, b, .34), (0, R(90), 0), n=16)
        e = -2.2 if back else 2.2
        for a in (-.68, .68): box(A, '#ff2a1c' if back else '#fff2cf', (.38, .06, .14), (a, -2.2, .74), bevel=.02, emit=(9, 9) if back else (26, 26))
        box(A, '#f4f4f0', (.52, .05, .12), (0, -2.21, .5), bevel=.01); group(T(x, y, .06), since(A, k))
    car(0, 9.5, '#c9ced4'); car(3.6, 26, '#a33a2e'); car(-3.6, 44, '#e8e6e0'); car(10.5, 38, '#30445e', False); car(13.8, 66, '#c8b06a', False)
    for i in range(130):
        y = 8 + 240 * rnd(0, 1); x = random.choice((-1, 1)) * rnd(13, 42) + 2 + (4 if rnd(0, 1) > .5 else 0); s = rnd(1.6, 2.9)
        if x > 0 and x < 18: x += 6
        pine(x, y, h(x, y), s, random.choice(('#2e5240', '#3b6247', '#284a3c')))
    ball(A, '#fff0c0', 7, (-22, 250, 17), emit=(14, 14))
    for x, z, L in ((-70, 66, 34), (30, 78, 44), (62, 46, 26), (-34, 44, 18)):
        for i in range(16): t = i / 15 * 2 - 1; ball(A, random.choice(('#f4b48c', '#eda084', '#f7c39a')), rnd(2.2, 3.6) * (1.15 - abs(t)), (x + t * L, 240 + rnd(-3, 3), z + t * 4 + rnd(-1, 1)), (2.4, 1, .55))
    sky([(0, '#ffb15e'), (.1, '#f79468'), (.28, '#c9809a'), (.6, '#5b6aa6'), (1, '#2f4680')], .9); sun((-9, 60, 11), (0, 0, 0), 3, (1, .6, .34), 3); camera((-.5, -4.6, 1.75), (.2, 20, 3.3), 32, (0, 9, 1), 5.6)

def snow():          # 雪山とスノーモービル
    h = lambda x, y: .35 * sin(x * .22 + y * .1) + .25 * sin(y * .21) + .0045 * max(0, y - 8) ** 1.6 + .006 * max(0, abs(x) - 6) ** 1.7
    ground(h, '#f3f7fc', (-80, 80), (-6, 100))
    def peak(x, y, z, r, H_, seed):
        rng = random.Random(seed); n, m = 46, 20; vs, fs = [], []; ph = [rng.uniform(0, 7) for _ in range(5)]
        for j in range(m + 1):
            t = j / m
            for i in range(n):
                a = 2 * pi * i / n; rg = 1 + .2 * sin(a * 3 + ph[0]) + .13 * sin(a * 7 + ph[1] + t * 3) + .08 * sin(a * 13 + ph[2] - t * 5)
                vs.append((x + cos(a) * r * (1 - t) * rg, y + sin(a) * r * (1 - t) * rg, z + H_ * t ** 1.25 + (rng.uniform(-.03, .03) * H_ if 0 < j < m else 0)))
        for j in range(m):
            for i in range(n): fs.append((j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i))
        for part, col in ((0, '#6d7f99'), (1, '#f7faff')):
            sel = []
            for q, f in enumerate(fs):
                t = (q // n) / m; edge = .34 + .2 * sin(ph[3] + (q % n) * .9) + .12 * sin((q % n) * 2.3)
                if (t > edge) == bool(part): sel.append(f)
            me = bpy.data.meshes.new('pk'); me.from_pydata(vs, [], sel); add(obj(me), A, col)
    peak(-34, 118, 6, 44, 46, 3); peak(12, 135, 6, 52, 60, 5); peak(58, 120, 6, 42, 40, 9); peak(-74, 128, 6, 44, 36, 12)
    for i in range(95):
        y = rnd(13, 70); x = random.choice((-1, 1)) * rnd(5 + y * .12, 14 + y * .7); pine(x, y, h(x, y) - .1, rnd(1.1, 2.2), '#2f5a50', True)
    for q in (-1, 1): ribbon(h, lambda y, q=q: .5 + 2.6 * sin(y * .11) + q * .33, .22, '#c3d3ea', .02, (-6, 60)) 
    k = len(parts[A])
    # スノーモービル（前は -Y）
    slab(A, '#d8372a', [(-1.05, .32), (-.95, .62), (-.35, .92), (.1, .72), (1.2, .74), (1.35, .5), (1.2, .34)], .56, T(-.28, 0, 0) @ RZ(90) @ RX(90), bevel=.07)
    box(A, '#1d1f23', (.42, 1.2, .2), (0, .68, .82), bevel=.08, seg=4); box(A, '#1d1f23', (.44, 2, .3), (0, .55, .2), bevel=.12, seg=4)
    box(A, '#9fc4d8', (.5, .04, .36), (0, -.42, 1.06), (R(-32), 0, 0), bevel=.015); tube(A, '#1d1f23', [(-.36, -.02, 1.1), (0, -.16, 1.04), (.36, -.02, 1.1)], .022); tube(A, '#1d1f23', [(0, -.16, 1.04), (0, -.3, .8)], .03)
    for q in (-1, 1):
        tube(A, '#f2b632', [(q * .42, .1, .05), (q * .42, -1.1, .05), (q * .42, -1.42, .2)], .045); tube(A, '#8d9298', [(q * .42, -.78, .08), (q * .2, -.6, .48)], .025); box(A, '#fff6d8', (.17, .05, .1), (q * .14, -.97, .6), bevel=.02, emit=(6, 6))
    group(T(1.15, 4.3, h(1.15, 4.3) + .02) @ RZ(-38) @ Matrix.Scale(1.15, 4), since(A, k))
    # スキー板とストック
    for q in (0, .16): x = -1.700 + q; box(A, '#2f6fb0' if q else '#2f6fb0', (.09, .025, 1.75), (x, 4.1, h(x, 4.1) + .78), (R(-6), R(5), 0), bevel=.01)
    for q in (.42, .56): tube(A, '#26262b', [(-1.700 + q, 4.05, h(-1.5, 4) - .1), (-1.700 + q + .06, 4.15, h(-1.5, 4) + 1.2)], .013); ball(A, '#e9b33f', .03, (-1.700 + q + .06, 4.15, h(-1.5, 4) + 1.22), n=10)
    # 山小屋
    k = len(parts[A]); box(A, '#8a5a38', (4, 3, 2.1), (0, 0, 1.05), bevel=.03)
    for i in range(7): box(A, '#744a2d', (4.06, 3.06, .04), (0, 0, .28 + i * .28), bevel=0)
    for q in (-1, 1): box(A, '#fbfdff', (2.7, 3.9, .3), (q * 1.12, 0, 2.62), (0, R(q * 28), 0), bevel=.12, seg=4)
    slab(A, '#8a5a38', [(-2, 0), (2, 0), (0, 1.1)], 3, T(0, 1.5, 2.05) @ RX(90), bevel=0)
    for q in (-1, 1): box(A, '#ffd98a', (.7, .1, .7), (q * 1.1, -1.52, 1.2), bevel=.02, emit=(2.5, 2.5))
    box(A, '#4b2f1e', (.7, .1, 1.4), (0, -1.52, .7), bevel=.02); group(T(-7.5, 20, h(-7.5, 20) - .1) @ RZ(24), since(A, k))
    cloud(-30, 90, 40, 3); cloud(40, 95, 46, 3.4)
    sky([(0, '#d6e8f7'), (.2, '#8fc0e8'), (.55, '#3f83c9'), (1, '#1f569c')], .75); sun((-9, -5, 9), (0, 6, 0), 3.4, (1, .92, .8)); camera((-.5, -1.6, 1.75), (.2, 14, 3.9), 29, (1.1, 4.3, .8), 4)

def dawn():          # 朝の巡礼路と飛行機雲
    h = lambda x, y: .4 * sin(x * .16 + 1) + .5 * sin(y * .11) + .035 * max(0, y) + (.05 * max(0, abs(x) - 5) ** 1.2) * (y < 60) - .0006 * max(0, y - 34) ** 2
    path = lambda y: -.6 + 1.6 * sin(y * .12)
    ground(h, '#5f7f4a', (-60, 60), (-6, 70)); ribbon(h, path, 1.9, '#b08a63', .03, (-6, 60))
    for q in (-1, 1):
        for i in range(60):
            y = -1 + i * .62; x = path(y) + q * 1.65
            for zz in range(2 + (i % 3 > 0)): box(A, random.choice(('#8f8b84', '#7e7a74', '#a09b92')), (rnd(.35, .5), rnd(.5, .66), rnd(.24, .32)), (x + rnd(-.05, .05), y, h(x, y) + .1 + zz * .25), (rnd(-.1, .1), rnd(-.1, .1), rnd(-.2, .2)), bevel=.07, seg=2)
    for i in range(500):
        y = rnd(0, 14); x = path(y) + random.choice((-1, 1)) * rnd(2.1, 7); L = rnd(.15, .4); cyl(A, random.choice(('#7f9c58', '#93a860', '#6d8a4c')), .02, L, (x, y, h(x, y) + L / 2), (rnd(-.4, .4), rnd(-.4, .4), 0), r2=.002, n=5, bevel=0)
    milestone(1.12, 3.5, h(1.12, 3.5), -16, .95); tree(5.2, 13, h(5.2, 13), 2.1, '#4a6b3e'); tree(-9, 24, h(-9, 24), 2, '#4a6b3e'); tree(9, 30, h(9, 30), 2.2, '#4a6b3e')
    for i, (y, H_, c) in enumerate(((95, 11, '#8a86a8'), (130, 17, '#a79ab8'), (170, 24, '#c9aebf'))):
        for q in range(9): ball(A, c, 1, (-120 + q * 30 + i * 11, y, -4), (30, 6, H_ + 5 * sin(q * 2.1 + i)), n=30)
    def trail(x0, z0, x1, z1, y, w):
        for i in range(170): t = i / 169; ball(A, '#fff1e2', w * (.3 + 1.1 * t), (x1 + (x0 - x1) * t, y, z1 + (z0 - z1) * t + rnd(-.12, .12) * t), (2.4, 1, .8), n=12, emit=(.5, .5))
    trail(-58, 40, 26, 78, 150, 1); trail(70, 38, 8, 66, 160, .8)
    ball(A, '#fff3cf', 6, (-16, 200, 30), emit=(16, 16))
    sky([(0, '#ffd59a'), (.12, '#ffc2a0'), (.3, '#b9b8dc'), (.6, '#6f97d0'), (1, '#3f6cb0')], .85); sun((-5, 40, 13), (0, 0, 0), 3.4, (1, .76, .5), 2); sun((-2, -9, 8), (0, 6, 0), 1, (.75, .82, 1), 20); camera((-.9, -2.7, 1.7), (.5, 14, 4.700), 27, (1.5, 3.6, 1), 4)

INK_ = '#26262b'; parts.setdefault(A, [])
{'camino': camino, 'cathedral': cathedral, 'romer': romer, 'autobahn': autobahn, 'snow': snow, 'dawn': dawn}[NAME]()
bpy.context.view_layer.update()
for m in bpy.data.materials:
    if 'emit_day' in m: next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Emission Strength'].default_value = m['emit_day']
scene.render.engine = 'CYCLES'; cy = scene.cycles; cy.samples = int(opt('--samples', 96)); cy.use_denoising = True; cy.max_bounces = 6; cy.sample_clamp_indirect = 4
pr = bpy.context.preferences.addons['cycles'].preferences
try:
    pr.compute_device_type = 'METAL'; pr.get_devices()
    for d in pr.devices: d.use = d.type == 'METAL'
    cy.device = 'GPU'
except Exception as e: print('GPU なしで続けます:', e)
scene.view_settings.view_transform = 'AgX'; scene.view_settings.look = 'AgX - Medium High Contrast'; scene.view_settings.exposure = float(opt('--exposure', .25))
r = scene.render; r.resolution_x, r.resolution_y = W, W * 2 // 3; s = r.image_settings; s.file_format = 'WEBP'; s.color_mode = 'RGB'; s.quality = 84
r.filepath = str(OUT / f'{NAME}.webp'); bpy.ops.render.render(write_still=True)
img = bpy.data.images.load(r.filepath); img.scale(384, 256); img.file_format = 'WEBP'; img.save(filepath=str(OUT / f'{NAME}-s.webp'), quality=80)
print('SHOT', NAME)
