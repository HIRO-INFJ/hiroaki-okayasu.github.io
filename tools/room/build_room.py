"""Room デザイン（designs/room.html）の部屋を Blender で組み立て、昼と夜の光を焼き込んで書き出す。

  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P tools/room/build_room.py -- --samples 96
  オプション: --preview DIR   焼き込みをせず、確認用の静止画だけを DIR に出す
              --size 2048    焼き込み画像の大きさ
              --only day     確認用の静止画を片方だけ出す
形と画像は必ず1回でまとめて出す（貼る場所の割り当ては実行ごとに入れ替わることがあり、混ぜると色が化ける）。

出力: designs/room/room.glb, {shell,props,hero}-{day,night}.webp ／ tools/room/room.blend（手で直したいとき用）
座標: X=右, Y=奥, Z=上。床は 5.0 x 4.4 m。奥の壁 y=2.2、左の壁 x=-2.5。
名前: "<場所>__<atlas>"。<場所> が hs_ で始まるものは、ページ側でクリックできる物になる。
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.dont_write_bytecode = True
from kit import *

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
def opt(name, default):
    return argv[argv.index(name) + 1] if name in argv else default
SAMPLES = int(opt('--samples', 96)); SIZE = int(opt('--size', 2048)); PREVIEW = opt('--preview', None); ONLY = opt('--only', None)
HERE = Path(__file__).resolve().parent
OUT = HERE.parent.parent / 'designs' / 'room'

# ───────────────────────── 部屋の箱
S = 'room__shell'
W0, W1, WZ0, WZ1 = -.75, .75, 1.12, 2.3       # 左の壁の窓（y の範囲と高さ）
H = 2.9
box(S, '#6f4a30', (5.12, 4.52, .16), (-.06, .06, -.105), bevel=0)
n = 14; w = 4.4 / n
for i in range(n):                               # 床板
    x = -2.5; y = -2.2 + w * (i + .5)
    cuts = [0, random.uniform(1.1, 2.1), random.uniform(3, 4), 5]
    for a, b in zip(cuts, cuts[1:]):
        box(S, random.choice(FLOOR), (b - a - .008, w - .008, .03), (x + (a + b) / 2, y, -.014), bevel=.004, seg=1)
box(S, WALL, (5.12, .12, H), (-.06, 2.26, H / 2), bevel=.004)
for y0, y1, z0, z1 in ((-2.2, W0, 0, H), (W1, 2.2, 0, H), (W0, W1, 0, WZ0), (W0, W1, WZ1, H)):
    box(S, WALL2, (.12, y1 - y0, z1 - z0), (-2.56, (y0 + y1) / 2, (z0 + z1) / 2), bevel=0)
box(S, TRIM, (5.0, .025, .11), (0, 2.188, .055)); box(S, TRIM, (.025, 4.4, .11), (-2.488, 0, .055))
box(S, TRIM, (5.28, .17, .05), (-.06, 2.26, H + .02)); box(S, TRIM, (.17, 4.46, .05), (-2.56, -.03, H + .02))
# 窓枠
for y in (W0, W1): box(S, TRIM, (.17, .07, WZ1 - WZ0 + .07), (-2.545, y, (WZ0 + WZ1) / 2))
for z in (WZ0, WZ1): box(S, TRIM, (.17, W1 - W0 + .07, .07), (-2.545, 0, z))
box(S, TRIM, (.26, W1 - W0 + .2, .04), (-2.44, 0, WZ0 - .02))
box(S, TRIM, (.04, .035, WZ1 - WZ0), (-2.57, 0, (WZ0 + WZ1) / 2)); box(S, TRIM, (.04, W1 - W0, .035), (-2.57, 0, 1.84))
# カーテン
tube(S, WOODD, [(-2.4, -1.12, 2.47), (-2.4, 1.12, 2.47)], .014)
for y0, y1 in ((-1.08, -.72), (.72, 1.08)):
    N = 40; vs, fs = [], []
    for i in range(N + 1):
        t = i / N; y = y0 + (y1 - y0) * t; x = -2.4 + .035 * sin(t * pi * 9)
        vs += [(x, y, 2.46), (x * 1 - .005, y, .98)]
        if i: fs.append((2 * i - 2, 2 * i - 1, 2 * i + 1, 2 * i))
    me = bpy.data.meshes.new('curtain'); me.from_pydata(vs, [], fs); o = obj(me)
    m = o.modifiers.new('s', 'SOLIDIFY'); m.thickness = .008
    add(o, S, CREAM, smooth=True)
# ラグ
for r, c, z in ((1.16, '#e4d3b8', .008), (1.02, '#b8584a', .0115), (.93, '#e4d3b8', .015), (.55, '#d79a5b', .0185), (.48, '#e4d3b8', .022)):
    cyl(S, c, r, .014, (.02, -.62, z), n=72, bevel=.004)

# ───────────────────────── 窓ぎわのデイベッド
B = 'bed__shell'
box(B, WOOD, (.92, 2.1, .2), (-2.0, 0, .2)); box(B, WOOD, (.92, .06, .62), (-2.0, 1.05, .36), bevel=.02)
for y in (-.95, .95):
    for x in (-2.38, -1.62): cyl(B, WOODD, .03, .12, (x, y, .06))
box(B, CREAM, (.88, 2.0, .2), (-2.0, -.02, .4), bevel=.07, seg=4)
box(B, NAVY, (.93, .95, .06), (-1.99, -.52, .5), bevel=.028, seg=3); box(B, NAVY, (.04, .95, .3), (-1.54, -.52, .38), bevel=.015)
box(B, '#e8dcc4', (.94, .1, .064), (-1.99, -.1, .502), bevel=.028, seg=3); box(B, '#e8dcc4', (.043, .1, .3), (-1.538, -.1, .38), bevel=.015)
box(B, '#ffffff', (.6, .36, .15), (-2.08, .78, .56), (R(18), 0, 0), bevel=.07, seg=4)
box(B, YEL, (.38, .38, .14), (-2.2, .42, .64), (R(8), R(66), R(-6)), bevel=.065, seg=4)

# ───────────────────────── 机まわり
D = 'desk__props'
DX0, DX1, DY, DZ = -.7, 1.2, 1.8, .74
box(D, WOODL, (DX1 - DX0, .74, .045), ((DX0 + DX1) / 2, DY, DZ - .022), bevel=.012)
for x in (DX0 + .06, DX1 - .06):
    for y in (DY - .31, DY + .31): cyl(D, INK, .02, DZ - .04, (x, y, (DZ - .04) / 2), n=14)
box(D, CREAM, (.4, .6, .5), (DX1 - .3, DY + .02, .42), bevel=.015)
for z in (.27, .43, .59): box(D, '#ddd0ba', (.36, .015, .14), (DX1 - .3, DY - .285, z), bevel=.006); 
for z in (.27, .43, .59): cyl(D, WOODD, .012, .02, (DX1 - .3, DY - .3, z), (R(90), 0, 0), n=12, bevel=0)
box(D, '#3d4a55', (.95, .36, .006), (.2, DY - .16, DZ + .003), bevel=.002)
# モニター（画面はページ側で描く）
M = 'hs_monitor__props'
box(M, INK, (.86, .035, .52), (.2, 1.96, DZ + .42), bevel=.014); box(M, METAL, (.06, .04, .24), (.2, 1.995, DZ + .13)); box(M, METAL, (.28, .18, .014), (.2, 1.97, DZ + .008), bevel=.006)
box(M, CREAM, (.44, .15, .02), (.13, 1.63, DZ + .017), bevel=.008)
for r in range(4):
    for c in range(12):
        col = ROSE if (r, c) in ((0, 0), (2, 11)) else ('#d8cfbe' if c in (0, 11) else '#ffffff')
        box(M, col, (.03, .027, .014), (-.056 + c * .0338, 1.68 - r * .032, DZ + .032), bevel=.004, seg=1)
ball(M, CREAM, .035, (.47, 1.63, DZ + .016), (.8, 1.25, .55))
# スタンドライト
A = 'lamp__props'
cyl(A, TEAL, .075, .02, (-.52, 1.98, DZ + .01)); tube(A, METAL, [(-.52, 1.98, DZ + .02), (-.62, 1.98, DZ + .3)], .009); tube(A, METAL, [(-.62, 1.98, DZ + .3), (-.44, 1.9, DZ + .5)], .009)
ball(A, METAL, .017, (-.62, 1.98, DZ + .3)); cyl(A, TEAL, .085, .12, (-.41, 1.885, DZ + .47), (0, R(-24), 0), r2=.035, caps=False)
ball(A, '#ffdca0', .035, (-.402, 1.885, DZ + .44), emit=(0, 14))
# マグカップ・鉛筆立て・本
box(D, WOODD, (.1, .1, .008), (-.33, 1.6, DZ + .004)); cyl(D, '#e06b3c', .038, .09, (-.33, 1.6, DZ + .053)); cyl(D, '#2b1a12', .032, .004, (-.33, 1.6, DZ + .0985), bevel=0); torus(D, '#e06b3c', .026, .007, (-.375, 1.6, DZ + .055), (R(90), 0, 0))
cyl(D, TEAL, .036, .1, (.76, 2.0, DZ + .05))
for i, c in enumerate((YEL, RED, '#ffffff', NAVY)): tube(D, c, [(.75 + i * .007, 2.0, DZ + .06), (.725 + i * .022, 1.99 + .02 * (i % 2), DZ + .19)], .0045)
z = DZ
for c, s in ((NAVY, (.22, .16, .028)), (ROSE, (.2, .15, .022)), (CREAM, (.21, .15, .03)), (TEAL, (.18, .13, .02))):
    box(D, c, s, (1.02, 1.95, z + s[2] / 2), (0, 0, R(random.uniform(-12, 12))), bevel=.004); z += s[2]
# 椅子
C = 'chair__props'; k = len(parts.get(C, []))
box(C, '#e0903f', (.44, .43, .07), (0, 0, .47), bevel=.034, seg=4); box(C, '#e0903f', (.41, .055, .42), (0, -.235, .8), (R(9), 0, 0), bevel=.026, seg=4)
box(C, INK, (.05, .03, .3), (0, -.235, .56), (R(4), 0, 0)); cyl(C, METAL, .024, .3, (0, 0, .28)); cyl(C, INK, .04, .05, (0, 0, .12))
for i in range(5):
    a = i * 2 * pi / 5 + .3; box(C, INK, (.27, .035, .025), (cos(a) * .135, sin(a) * .135, .09), (0, 0, a)); ball(C, INK, .03, (cos(a) * .26, sin(a) * .26, .03))
group(T(-.12, 1.08, 0) @ RZ(28), since(C, k))

# ───────────────────────── 壁のもの
J = 'hs_board__props'                             # コルクボード → Journal
box(J, WOODL, (1.02, .035, .64), (.2, 2.18, 1.98), bevel=.01); box(J, '#c0905c', (.94, .02, .56), (.2, 2.165, 1.98), bevel=0)
for x, z, w_, h_, c, a in ((-.12, 2.08, .2, .24, '#fdf6e3', 4), (.16, 2.1, .22, .17, '#ffd76a', -5), (.47, 2.06, .24, .27, '#ffffff', 3), (-.1, 1.82, .17, .15, '#f4a7a0', -4), (.13, 1.86, .17, .2, '#ffffff', 5), (.4, 1.81, .2, .13, '#a9d3c6', -3)):
    box(J, c, (w_, .004, h_), (x, 2.152, z), (0, R(a), 0), bevel=0)
    ball(J, random.choice((RED, NAVY, TEAL)), .011, (x, 2.146, z + h_ * .42), n=10)
    for q in range(int(h_ / .036) - 2): box(J, '#8f8779', (w_ * (.74 if q % 3 else .5), .001, .006), (x - (0 if q % 3 else w_ * .12), 2.1492, z + h_ * .26 - q * .034), (0, R(a), 0), bevel=0)
K = 'clock__props'                                # 時計（針はページ側で日本時間に合わせる）
cyl(K, WOODD, .17, .04, (1.13, 2.175, 2.12), (R(90), 0, 0), n=48); cyl(K, '#fbf6ea', .15, .012, (1.13, 2.152, 2.12), (R(90), 0, 0), n=48, bevel=0)
for i in range(12):
    a = i * pi / 6; box(K, INK, (.007, .003, .026 if i % 3 == 0 else .013), (1.13 + sin(a) * .125, 2.145, 2.12 + cos(a) * .125), (0, a, 0), bevel=0)
P = 'hs_photo__props'                             # 額 → About
box(P, WOODD, (.56, .04, .56), (-1.32, 2.175, 1.78), bevel=.012); box(P, '#fbf6ea', (.49, .012, .49), (-1.32, 2.152, 1.78), bevel=0)
# 観葉植物つきの小さな壁棚
box(D, WOODL, (.52, .16, .03), (-2.02, 2.11, 2.06)); cyl(D, CREAM, .06, .1, (-2.16, 2.1, 2.125), r2=.07)
for i in range(9):
    a = i * .7; L = .16 + .05 * (i % 3); tube(D, LEAF2 if i % 2 else LEAF, [(-2.16, 2.09, 2.17), (-2.16 + cos(a) * .07, 2.09 - abs(sin(a)) * .07, 2.24), (-2.16 + cos(a) * .12, 2.06 - abs(sin(a)) * .1, 2.17 - L * .6)], .009, res=2)
cyl(D, YEL, .035, .1, (-1.9, 2.1, 2.125)); ball(D, YEL, .045, (-1.9, 2.1, 2.2))

# ───────────────────────── ギターとアンプ → Hiro FM
G = 'hs_guitar__hero'; k = len(parts.get(G, []))
# Momose のテレキャスター：木目の見えるクリア塗装のボディ、黒いピックガード、メープルのネックと指板
tele = smooth_loop([(-.055, .205), (-.125, .215), (-.165, .15), (-.13, .06), (-.125, 0), (-.165, -.09), (-.15, -.19), (-.06, -.235), (.06, -.235), (.15, -.19), (.165, -.09), (.125, 0), (.125, .045), (.165, .115), (.15, .165), (.1, .13), (.055, .12), (.035, .2)])
ASH, MAPLE, FRET = 'wood:#e8c48c:#9a6630:1', 'wood:#e6b878:#c08a48:.5', '#c9c9c4'
slab(G, ASH, tele, .042, Matrix(), bevel=.008)
pick = smooth_loop([(-.036, .188), (-.085, .165), (-.098, .09), (-.088, .02), (-.085, -.035), (-.03, -.038), (.04, -.038), (.078, -.034), (.088, .0), (.1, .04), (.14, .1), (.142, .142), (.105, .112), (.06, .09), (.034, .1), (.034, .185)])
slab(G, '#17171a', pick, .004, T(0, 0, .042), bevel=0)
box(G, MAPLE, (.05, .47, .026), (0, .39, .046), bevel=.01); box(G, MAPLE, (.047, .48, .007), (0, .385, .0625), bevel=.002)
slab(G, MAPLE, smooth_loop([(-.023, .615), (-.03, .635), (-.046, .65), (-.043, .68), (-.028, .74), (-.012, .8), (.004, .848), (.03, .858), (.05, .835), (.046, .795), (.03, .755), (.026, .715), (.03, .675), (.023, .615)], 4), .02, T(0, 0, .034), bevel=.004)
box(G, '#f3ecd8', (.046, .006, .01), (0, .622, .062), bevel=.001)
fr = lambda i: .617 - .62 * (1 - 2 ** (-i / 12))
for i in range(1, 22): box(G, FRET, (.046, .0028, .003), (0, fr(i), .067), bevel=0)
for i in (3, 5, 7, 9, 15, 17, 19): cyl(G, INK, .0036, .002, (0, (fr(i) + fr(i - 1)) / 2, .0665), n=10, bevel=0)
for x in (-.012, .012): cyl(G, INK, .0036, .002, (x, (fr(12) + fr(11)) / 2, .0665), n=10, bevel=0)
for i in range(6):
    tx, ty = -.031 + i * .0068, .668 + i * .029
    tube(G, '#e4e4e0', [(-.0175 + i * .007, -.125, .06), (-.0165 + i * .0066, .622, .0715), (tx, ty, .06)], .0011, res=1)
    cyl(G, METAL, .0055, .016, (tx, ty, .058), n=10, bevel=0); cyl(G, METAL, .003, .03, (tx - .017, ty + .004, .044), (0, R(90), R(-14)), n=8, bevel=0); ball(G, METAL, .008, (tx - .033, ty + .008, .044), (.6, 1, .8), n=10)
box(G, '#b9bcc0', (.088, .1, .008), (0, -.105, .046), bevel=.003); box(G, '#1b1b1e', (.07, .02, .008), (0, -.085, .053), (0, 0, R(-14)), bevel=.004)
for x in (-.018, 0, .018): cyl(G, '#c8a24a', .006, .022, (x, -.128, .054), (R(90), 0, 0), n=10)
box(G, '#c9ccd0', (.05, .02, .012), (0, .118, .05), bevel=.005)
box(G, '#a9adb2', (.032, .135, .005), (.112, -.125, .0445), bevel=.004)
for y in (-.15, -.11): cyl(G, '#c9ccd0', .0115, .018, (.112, y, .055), n=18)
cyl(G, INK, .004, .016, (.112, -.077, .055), (R(24), 0, 0), n=8)
GM = T(-1.84, 1.78, .42) @ RZ(16) @ RX(78)
GRAIN.matrix_world = GM; group(GM, since(G, k))
G = 'hs_stand__props'
tube(G, INK, [(-1.99, 1.62, .015), (-1.84, 1.8, .2), (-1.69, 1.56, .015)], .011); tube(G, INK, [(-1.84, 1.78, .16), (-1.8, 1.98, .015)], .011)
tube(G, INK, [(-1.94, 1.72, .19), (-1.96, 1.62, .2)], .012); tube(G, INK, [(-1.74, 1.76, .19), (-1.71, 1.66, .2)], .012)
G = 'hs_amp__props'
box(G, '#2f2a28', (.56, .28, .5), (-1.2, 1.95, .27), bevel=.022, seg=3); box(G, '#b9a27c', (.49, .012, .33), (-1.2, 1.806, .22), bevel=.004); box(G, '#d8c08c', (.49, .012, .065), (-1.2, 1.806, .455), bevel=.004)
for i in range(6): cyl(G, INK, .014, .022, (-1.39 + i * .065, 1.795, .455), (R(90), 0, 0), n=14)
ball(G, '#ff4a36', .009, (-1.0, 1.797, .455), n=10, emit=(3, 8)); tube(G, INK, [(-1.28, 1.95, .53), (-1.26, 1.95, .575), (-1.14, 1.95, .575), (-1.12, 1.95, .53)], .011)
tube(G, INK, [(-1.4, 1.79, .44), (-1.44, 1.62, .1), (-1.48, 1.48, .012), (-1.58, 1.42, .012), (-1.66, 1.5, .02), (-1.66, 1.66, .18), (-1.7, 1.73, .3)], .006, res=2)

# ───────────────────────── ラケット → テニス
N = 'hs_tennis__hero'; k = len(parts.get(N, []))
# Babolat Pure Aero 2022：黒が基調、のど元とフープの下に蛍光イエロー、斜め上に白、白いグリップ、ガットに白い2本線
BLK, NEON, SIL = '#22262a', '#c5ea22', '#dfe3e5'
def arc(c, a0, a1, r=.0125, z=0, n=None, off=0):
    n = n or max(4, int(abs(a1 - a0) / 5)); k_ = 10; vs, fs = [], []
    for i in range(n + 1):
        a = R(a0 + (a1 - a0) * i / n); ca, sa = cos(a), sin(a)
        for j in range(k_): b = 2 * pi * j / k_; vs.append(((.13 + off + r * cos(b)) * ca, .2 + (.169 + off + r * cos(b)) * sa, z + r * 1.05 * sin(b)))
        if i: fs += [((i - 1) * k_ + j, i * k_ + j, i * k_ + (j + 1) % k_, (i - 1) * k_ + (j + 1) % k_) for j in range(k_)]
    me = bpy.data.meshes.new('arc'); me.from_pydata(vs, [], fs); return add(obj(me), N, c, smooth=True)
arc(BLK, 0, 360)
for a0, a1 in ((218, 243), (249, 291), (297, 322)): arc(NEON, a0, a1, .0131)
arc(SIL, 116, 156, .0131)
for a0, a1 in ((48, 108), (-34, 14), (166, 214)): arc(NEON, a0, a1, .0042, off=.0098)      # 外側の細い線
STR = '#34363a'
for i in range(-7, 8):
    x = i * .0162; h = .169 * math.sqrt(max(0, 1 - (x / .13) ** 2)); tube(N, STR, [(x, .2 - h, 0), (x, .2 + h, 0)], .0013, res=1)
for i in range(-9, 10):
    y = i * .0172; h = .13 * math.sqrt(max(0, 1 - (y / .169) ** 2)); tube(N, STR, [(-h, .2 + y, .001), (h, .2 + y, .001)], .0013, res=1)
for c in (-.032, .03):                       # ガットの2本線
    for i in range(-9, 10):
        y = i * .0172
        if abs(y) < .075: x = c + y * .28; tube(N, '#ffffff', [(x - .017, .2 + y, .0015), (x + .017, .2 + y, .0015)], .0022, res=1)
    for i in range(-7, 8):
        x = i * .0162; ys = [y for y in (q * .002 - .075 for q in range(76)) if abs(x - c - y * .28) < .017]
        if len(ys) > 2: tube(N, '#ffffff', [(x, .2 + ys[0], .001), (x, .2 + ys[-1], .001)], .0022, res=1)
for s_ in (-1, 1):
    P0, P1, P2 = (s_ * .078, .066, 0), (s_ * .04, -.025, 0), (s_ * .012, -.1, 0)
    at = lambda t: tuple((1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c for a, b, c in zip(P0, P1, P2))
    for t0, t1, c in ((0, .16, BLK), (.16, .6, NEON), (.6, .7, BLK), (.7, .84, NEON), (.84, 1, BLK)): tube(N, c, [at(t0 + (t1 - t0) * q / 6) for q in range(7)], .0128)
cyl(N, BLK, .015, .07, (0, -.125, 0), (R(90), 0, 0)); cyl(N, INK, .0178, .016, (0, -.158, 0), (R(90), 0, 0), n=8)
cyl(N, '#f4f4f1', .0172, .2, (0, -.262, 0), (R(90), 0, 0), n=8)
for i in range(9): torus(N, '#dcdcd8', .0168, .0014, (0, -.18 - i * .021, 0), (R(78), 0, 0), n=16, k=6)
cyl(N, INK, .0205, .014, (0, -.366, 0), (R(90), 0, 0), n=8)
racket = since(N, k)
# 左の壁（x=-2.5）に掛ける。面を +X に向ける
group(T(-2.462, 1.62, 1.72) @ RY(90) @ RZ(90) @ RZ(-18) @ Matrix.Scale(1.12, 4), racket)
cyl(N, WOODD, .012, .05, (-2.475, 1.55, 1.915), (0, R(90), 0)); 
N = 'hs_balls__props'
cyl(N, '#d7e24a', .042, .2, (-2.3, 1.42, .1)); cyl(N, INK, .043, .02, (-2.3, 1.42, .21))
for x, y in ((-.95, .42), (-1.12, .62), (1.12, -.3)): ball(N, '#d9ee3f', .034, (x, y, .034))

# ───────────────────────── 本棚 → Works
SH = 'hs_shelf__props'
SX0, SX1, SY, SD = 1.42, 2.42, 2.02, .33
box(SH, WOOD, (.04, SD, 2.02), (SX0, SY, 1.01)); box(SH, WOOD, (.04, SD, 2.02), (SX1, SY, 1.01)); box(SH, WOODD, (1.0, .02, 1.98), (1.92, 2.175, 1.01), bevel=0)
ROWS = [1.62, 1.24, .86, .48]
for z in [*ROWS, .06, 2.0]: box(SH, WOOD, (.98, SD, .035), (1.92, SY, z - .0175))
WORKS = [('stringing', '#059669'), ('match-editor', '#5b8a3a'), ('score', '#2563eb'), ('tennis-log', '#5a7fd8'), ('trip-planner', '#d9701f'), ('fuda-no-meikyu', '#6a4bb0'),
    ('rune-sweeper', '#6f52dd'), ('puzzle', '#e05757'), ('tower-defense', '#2f8a50'), ('deckbuilder', '#c0701c'), ('island-mystery', '#3f7fc4'),
    ('space', '#4a43a8'), ('rpg', '#c23030'), ('chord', '#dd6a22'), ('voice', '#b98540'), ('tarot1', '#6a3fb5'),
    ('tarot2', '#9544c4'), ('note', '#159488'), ('invoice', '#5b6b80'), ('invoice-manager', '#4c49b4'), ('price', '#d03d80')]
idx = 0
for z, cnt in zip(ROWS, (6, 5, 5, 5)):
    for c in range(cnt):
        wid, col = WORKS[idx]; idx += 1
        box(f'work_{wid}__props', col, (.128, .05, .2), (1.515 + c * .154, 1.945 + random.uniform(-.008, .008), z + .1), (R(-5), 0, 0), bevel=.008)
box(SH, '#c79a63', (.42, .26, .24), (1.68, 2.0, .19), bevel=.02); box(SH, '#c79a63', (.42, .26, .24), (2.15, 2.0, .19), bevel=.02)
for x in (1.68, 2.15): box(SH, WOODD, (.1, .006, .03), (x, 1.868, .24))
cyl(SH, CREAM, .035, .06, (2.32, 1.96, .89), r2=.045); ball(SH, LEAF2, .05, (2.32, 1.96, .97), (1, 1, 1.15)); ball(SH, '#d9ee3f', .034, (2.32, 1.95, 1.274))
for z in (1.965, 1.585, 1.205, .825): box(SH, '#ffd9a0', (.9, .012, .008), (1.92, 1.87, z - .004), bevel=0, emit=(0, 5))
cyl(SH, YEL, .03, .015, (2.32, 1.96, .4875)); cyl(SH, YEL, .008, .05, (2.32, 1.96, .52)); cyl(SH, YEL, .02, .06, (2.32, 1.96, .57), r2=.042)
cyl(D, '#d8d0c2', .1, .16, (1.68, 2.02, 2.08), r2=.12)
for i in range(11):
    a = i * 2.4; r = .1 + .09 * (i % 3); o = ball(D, LEAF if i % 2 else LEAF2, .075, (1.68 + cos(a) * r, 2.0 + sin(a) * r * .5, 2.25 + .05 * (i % 4)), (.75, .2, 1.25), (R(random.uniform(-35, 35)), R(random.uniform(-40, 40)), a))
for c, h_, x in ((NAVY, .24, 1.99), (RED, .21, 2.03), (CREAM, .25, 2.07), (TEAL, .22, 2.11)): box(D, c, (.034, .16, h_), (x, 2.02, 2.0 + h_ / 2), bevel=.004)

# ───────────────────────── ローテーブルとカメラ → Photography
Q = 'table__props'
cyl(Q, WOODL, .43, .035, (.02, -.62, .36), n=56, bevel=.012)
for i in range(3): a = i * 2 * pi / 3 + .5; tube(Q, WOODD, [(.02 + cos(a) * .25, -.62 + sin(a) * .25, .345), (.02 + cos(a) * .33, -.62 + sin(a) * .33, .02)], .017)
V = 'hs_camera__props'; k = len(parts.get(V, []))
box(V, '#2a2a2e', (.2, .075, .115), (0, 0, .0575), bevel=.014, seg=3); box(V, '#c9c9cc', (.2, .073, .026), (0, 0, .118), bevel=.008); box(V, '#c9c9cc', (.07, .06, .034), (0, 0, .143), bevel=.01)
cyl(V, INK, .046, .05, (.005, -.06, .06), (R(90), 0, 0)); cyl(V, METAL, .049, .012, (.005, -.076, .06), (R(90), 0, 0)); cyl(V, '#23405e', .034, .004, (.005, -.086, .06), (R(90), 0, 0), bevel=0)
cyl(V, METAL, .014, .016, (.07, 0, .137)); cyl(V, METAL, .018, .014, (-.068, 0, .136)); cyl(V, RED, .006, .01, (.07, 0, .148), n=10)
tube(V, '#8a5230', [(-.1, 0, .1), (-.17, -.02, .04), (-.16, -.12, .006), (-.03, -.17, .006), (.1, -.15, .006), (.17, -.05, .02), (.1, 0, .1)], .006, res=2)
group(T(.2, -.58, .378) @ RZ(26) @ Matrix.Scale(1.15, 4), since(V, k))

# ───────────────────────── 赤い丸型ポスト → Mail（床置き）
O = 'hs_post__props'; px, py = 1.98, -1.25
cyl(O, '#7d2620', .2, .06, (px, py, .03), n=40); cyl(O, RED, .165, .62, (px, py, .36), n=40); cyl(O, RED, .19, .035, (px, py, .67), n=40, bevel=.012)
ball(O, RED, .185, (px, py, .685), (1, 1, .42), n=36); cyl(O, RED, .03, .03, (px, py, .77)); cyl(O, '#7d2620', .172, .02, (px, py, .12), n=40)
k = len(parts[O])
box(O, '#8f2a22', (.18, .05, .055), (0, -.155, .57), bevel=.012); box(O, INK, (.13, .012, .018), (0, -.178, .565), bevel=.003)
box(O, '#fbf6ea', (.12, .02, .15), (0, -.158, .4), bevel=.004)
box(O, RED, (.062, .004, .011), (0, -.17, .442), bevel=0); box(O, RED, (.076, .004, .011), (0, -.17, .417), bevel=0); box(O, RED, (.011, .004, .058), (0, -.17, .389), bevel=0)
box(O, '#fffaf0', (.15, .1, .006), (.02, -.21, .578), (R(-14), 0, R(4)), bevel=.001)
group(T(px, py, 0) @ RZ(30), since(O, k))

# ───────────────────────── フロアランプ（昼と夜の切り替え）と大きな鉢
L = 'hs_light__props'; lx, ly = -2.12, -1.45
cyl(L, INK, .14, .025, (lx, ly, .0125), n=36); cyl(L, INK, .012, 1.35, (lx, ly, .69), n=14); cyl(L, '#f6e3bd', .21, .28, (lx, ly, 1.45), r2=.15, n=40, caps=False, emit=(.02, 1.5)); ball(L, '#ffd9a0', .05, (lx, ly, 1.43), emit=(0, 20)); tube(L, METAL, [(lx + .06, ly - .02, 1.36), (lx + .06, ly - .02, 1.14)], .003, res=1); ball(L, YEL, .012, (lx + .06, ly - .02, 1.13), n=10)
U = 'plant__props'; ux, uy = -1.45, -1.78
cyl(U, '#cc7a55', .13, .26, (ux, uy, .13), r2=.17, n=36); cyl(U, '#3b2a20', .155, .01, (ux, uy, .25), bevel=0)
for i in range(13):
    a = i * 2.4; ln = .3 + .035 * i; r = .1 + .012 * i; tip = (ux + cos(a) * (r + .1), uy + sin(a) * (r + .1), .28 + ln)
    tube(U, LEAF, [(ux, uy, .24), (ux + cos(a) * r * .4, uy + sin(a) * r * .4, .26 + ln * .6), tip], .006, res=2)
    ball(U, LEAF2 if i % 3 else LEAF, .1, tip, (.55, 1.1, .09), (R(25), R(random.uniform(-20, 20)), a - pi / 2))

# ───────────────────────── ページ側で描く面
def plane(name, w_, h_, loc, rot):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc, rotation=rot); o = bpy.context.object
    o.scale = (w_, h_, 1); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); o.name = name; o.data.name = name; return o
dyn = [plane('dyn_screen', .82, .48, (.2, 1.9405, DZ + .42), (R(90), 0, 0)), plane('dyn_photo', .43, .43, (-1.32, 2.1445, 1.78), (R(90), 0, 0)),
       plane('dyn_sky', 1.7, 1.4, (-2.64, 0, 1.71), (R(90), 0, R(90)))]
for i, (x, y, a) in enumerate(((-.13, -.86, -9), (-.2, -.63, 17), (-.13, -.41, -13))): dyn.append(plane(f'dyn_print{i}', .23, .163, (x, y, .3785 + i * .0012), (0, 0, R(a))))
head = plane('dyn_head', .05, .125, (0, 0, 0), (0, 0, 0)); head.matrix_world = GM @ T(.012, .757, .0546) @ RZ(-13); dyn.append(head)

# ───────────────────────── まとめる
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()
baked = {}
for name, objs in parts.items():
    bpy.ops.object.select_all(action='DESELECT'); real = []
    for o in objs:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_world)
        if o.matrix_world.determinant() < 0: me.flip_normals()
        q = bpy.data.objects.new('q', me); scene.collection.objects.link(q); real.append(q)
        q.select_set(True); bpy.context.view_layer.objects.active = q
    for o in objs: bpy.data.objects.remove(o)
    if len(real) > 1: bpy.ops.object.join()
    j = bpy.context.view_layer.objects.active; j.name = name; j.data.name = name
    try: bpy.ops.object.shade_auto_smooth(angle=R(38)); 
    except Exception: pass
    if j.modifiers:
        for m in list(j.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
    if name in ('room__shell', 'bed__shell'):            # どこからも見えない面は消して、画像の面積を見える所に回す
        bm = bmesh.new(); bm.from_mesh(j.data); dead = []
        for f in bm.faces:
            c, nn = f.calc_center_median(), f.normal
            if (nn.z < -.9 and c.z < .32) or (nn.x < -.9 and c.x < -2.6) or (nn.y > .9 and c.y > 2.3): dead.append(f)
        bmesh.ops.delete(bm, geom=dead, context='FACES'); bm.to_mesh(j.data); bm.free()
    # 素材の色を頂点カラーにも持たせる（ページの「素材」表示用）
    ca = j.data.color_attributes.new('Col', 'BYTE_COLOR', 'CORNER')
    for p in j.data.polygons:
        c = j.data.materials[p.material_index].diffuse_color
        for li in p.loop_indices: ca.data[li].color = c
    j.data.color_attributes.active_color = ca
    baked.setdefault(name.split('__')[1], []).append(j)
print('ATLAS', {k: (len(v), sum(len(o.data.polygons) for o in v)) for k, v in baked.items()})

for atlas, objs in baked.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        for uv in list(o.data.uv_layers): o.data.uv_layers.remove(uv)
        o.data.uv_layers.new(name='bake'); o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=R(66), island_margin=.0012, area_weight=0, correct_aspect=True, scale_to_bounds=False)
    bpy.ops.object.mode_set(mode='OBJECT')

# ───────────────────────── 光
world = bpy.data.worlds.new('w'); scene.world = world; world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == 'BACKGROUND')
def light(kind, name, loc, rot=(0, 0, 0), **kw):
    d = bpy.data.lights.new(name, kind); o = bpy.data.objects.new(name, d); scene.collection.objects.link(o); o.location = loc; o.rotation_euler = rot
    for a, v in kw.items(): setattr(d, a, v)
    return d
def aim(frm, to): return (Vector(to) - Vector(frm)).to_track_quat('-Z', 'Y').to_euler()
sun = light('SUN', 'sun', (-6, 1, 5), aim((-5, .9, 4.0), (0, -.35, 0)), angle=R(1.6), color=(1, .82, .6))
fill = light('AREA', 'fill', (4, -5, 5.5), aim((4, -5, 5.5), (0, 0, .6)), size=5, color=(1, .95, .9))
skyl = light('AREA', 'window', (-2.75, 0, 1.75), aim((-2.75, 0, 1.75), (0, 0, .7)), size=1.4, color=(.75, .87, 1))
desk = light('SPOT', 'desk', (-.4, 1.88, DZ + .42), aim((-.4, 1.88, 1.16), (-.3, 1.7, .74)), spot_size=R(130), spot_blend=.6, color=(1, .72, .4), shadow_soft_size=.04)
flo = light('POINT', 'floor', (lx, ly, 1.46), color=(1, .66, .34), shadow_soft_size=.1)
scr = light('AREA', 'screen', (.2, 1.92, DZ + .42), (R(-90), 0, 0), size=.6, color=(.55, .6, 1)); 
bpy.data.objects['screen'].rotation_euler = aim((0, 0, 0), (0, -1, -.15))
leds = []
for i, z in enumerate((1.95, 1.57, 1.19, .81)):
    leds.append(light('AREA', f'led{i}', (1.92, 1.84, z), aim((0, 1.84, z), (0, 1.99, z - .26)), shape='RECTANGLE', size=.88, size_y=.02, color=(1, .74, .45)))
gl = light('AREA', 'guitar', (-1.35, .75, 2.1), aim((-1.35, .75, 2.1), (-1.8, 1.8, .6)), size=.35, color=(1, .76, .5))
# 太陽が壁の上を越えて床に落ちないようにする、見えない覆い
for sz, loc in (((.02, 14, 6), (-2.7, 0, 5.92)), ((.02, 6, 4), (-2.7, 5.25, 1.5)), ((.02, 6, 4), (-2.7, -5.25, 1.5))):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); b = bpy.context.object; b.scale = sz; b.name = 'blocker'
    b.visible_camera = b.visible_diffuse = b.visible_glossy = False; b.visible_shadow = True

def set_time(t):
    d = t == 'day'; scene.view_settings.exposure = .4 if d else .15
    bg.inputs[0].default_value = (.62, .76, 1, 1) if d else (.06, .1, .3, 1); bg.inputs[1].default_value = .75 if d else .5
    sun.energy = 24 if d else 0; fill.energy = 330 if d else 22; fill.color = (1, .95, .9) if d else (.5, .6, 1); skyl.energy = 34 if d else 14; skyl.color = (.75, .87, 1) if d else (.35, .5, 1)
    desk.energy = 0 if d else 26; flo.energy = 0 if d else 75; scr.energy = 1 if d else 9; gl.energy = 0 if d else 9
    for l in leds: l.energy = 0 if d else 2.2
    for m in bpy.data.materials:
        if 'emit_day' in m: next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Emission Strength'].default_value = m['emit_' + t]

scene.render.engine = 'CYCLES'; cy = scene.cycles; cy.samples = SAMPLES; cy.max_bounces = 8; cy.sample_clamp_indirect = 4; cy.use_denoising = True
prefs = bpy.context.preferences.addons['cycles'].preferences
try:
    prefs.compute_device_type = 'METAL'; prefs.get_devices()
    for d in prefs.devices: d.use = d.type == 'METAL'
    cy.device = 'GPU'
except Exception as e: print('GPU なしで続けます:', e)
scene.view_settings.view_transform = 'AgX'; scene.view_settings.look = 'AgX - Medium High Contrast'

cam = bpy.data.cameras.new('cam'); co = bpy.data.objects.new('cam', cam); scene.collection.objects.link(co); scene.camera = co
cam.lens = 70; co.location = (6.6, -8.4, 6.0); co.rotation_euler = aim(co.location, (0, 0, 1.0))

for o in dyn: o.hide_render = True
if PREVIEW:
    look = opt('--look', None)   # 'x,y,z,見るx,見るy,見るz' から見た絵を出す
    if look: v = [float(q) for q in look.split(',')]; co.location = v[:3]; co.rotation_euler = aim(v[:3], v[3:]); cam.lens = 60
    scene.render.resolution_x, scene.render.resolution_y = 840, 630
    for t in (ONLY or 'day,night').split(','):
        set_time(t); scene.render.filepath = f'{PREVIEW}/{t}.png'; bpy.ops.render.render(write_still=True)
    sys.exit(0)

# ───────────────────────── 焼き込み
OUT.mkdir(parents=True, exist_ok=True)
scene.render.bake.use_pass_glossy = False; scene.render.bake.use_pass_transmission = False; scene.render.bake.margin = 6
# 1つずつ焼くと個数ぶん時間がかかるので、焼くあいだだけ画像ごとに1つにまとめた複製を使う
whole = {}
for atlas, objs in baked.items():
    bpy.ops.object.select_all(action='DESELECT'); cp = []
    for o in objs:
        q = o.copy(); q.data = o.data.copy(); scene.collection.objects.link(q); q.select_set(True); cp.append(q); o.hide_render = True
    bpy.context.view_layer.objects.active = cp[0]; bpy.ops.object.join(); whole[atlas] = [cp[0]]
for atlas, objs in whole.items():
    for t in ('day', 'night'):
        set_time(t)
        px = SIZE * 3 // 2 if atlas == 'shell' else SIZE
        img = bpy.data.images.new(f'{atlas}-{t}', px, px, float_buffer=True, alpha=False)
        for m in bpy.data.materials:
            nt = m.node_tree; nd = nt.nodes.get('bake') or nt.nodes.new('ShaderNodeTexImage'); nd.name = 'bake'; nd.image = img; nt.nodes.active = nd
        bpy.ops.object.select_all(action='DESELECT')
        for o in objs: o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
        bpy.ops.object.bake(type='COMBINED', use_clear=True)
        s = scene.render.image_settings; s.file_format = 'WEBP'; s.color_mode = 'RGB'; s.quality = 88
        img.save_render(str(OUT / f'{atlas}-{t}.webp'), scene=scene); print('BAKED', atlas, t, flush=True)

for atlas, (q,) in whole.items():
    bpy.data.objects.remove(q)
    for o in baked[atlas]: o.hide_render = False
bpy.ops.object.select_all(action='DESELECT')
for o in [o for v in baked.values() for o in v] + dyn: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(OUT / 'room.glb'), export_format='GLB', use_selection=True, export_materials='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=False,
    export_active_vertex_color_when_no_material=True, export_yup=True, export_draco_mesh_compression_enable=True, export_draco_position_quantization=14, export_draco_texcoord_quantization=14, export_draco_normal_quantization=9, export_animations=False)
for m in bpy.data.materials:
    if m.node_tree.nodes.get('bake'): m.node_tree.nodes.remove(m.node_tree.nodes['bake'])
for i in list(bpy.data.images): bpy.data.images.remove(i)
set_time('day'); bpy.ops.wm.save_as_mainfile(filepath=str(HERE / 'room.blend'), compress=True)
print('DONE')
