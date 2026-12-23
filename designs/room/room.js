/* Room デザインの 3D。部屋と光は tools/room/build_room.py（Blender）で作り、ここでは置く・動かす・選ぶだけ。
   座標は Blender（X右 Y奥 Zup）で書き、B() で three.js の向きに直す。 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { mergeVertices, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CY, FULL, PAIRS, CYBER_GLSL, buildCyber, city, drawDeck } from './cyber.js';

const App = window.Room, $ = (s) => document.querySelector(s);
const B = (x, y, z) => new THREE.Vector3(x, z, -y);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = (t) => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
const canvas = $('#gl');

// 場所ごとの、札の位置・見る点・カメラの位置
const VIEW = {
  about:   { tag: B(-1.32, 2.1, 2.1),   at: B(-1.32, 2.15, 1.78), from: B(-.85, -.7, 1.95) },
  works:   { tag: B(1.92, 1.85, 1.86),  at: B(1.92, 2, 1.12),     from: B(1.25, -3.1, 1.75) },
  skills:  { tag: B(.2, 1.92, 1.46),    at: B(.2, 1.94, 1.12),    from: B(.85, -.75, 1.75) },
  tennis:  { tag: B(-2.44, 1.55, 2.08), at: B(-2.46, 1.6, 1.72),  from: B(-.45, .85, 1.88) },
  music:   { tag: B(-1.84, 1.75, 1.32), at: B(-1.62, 1.85, .66),  from: B(-.12, -.28, 1.4) },
  journal: { tag: B(.2, 2.15, 2.34),    at: B(.2, 2.15, 1.98),    from: B(.3, -1.1, 2.1) },
  camera:  { tag: B(.2, -.6, .58),      at: B(.02, -.63, .4),     from: B(.5, -2.45, 1.75) },
  mail:    { tag: B(1.98, -1.25, .8),   at: B(1.98, -1.25, .42),  from: B(3.2, -4.1, 1.35) },
};
const OBJ = { hs_photo: 'about', hs_shelf: 'works', hs_monitor: 'skills', hs_tennis: 'tennis', hs_guitar: 'music', hs_amp: 'music', hs_stand: 'music', hs_balls: 'tennis', hs_board: 'journal', hs_camera: 'camera', hs_post: 'mail', hs_light: 'light' };

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, stencil: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(28, 1, .1, 80);

/* ── 素材：昼と夜の焼き込みを混ぜる。表示モードは画面を左から拭うように切り替わる ── */
const U = { uNight: { value: App.time === 'night' ? 1 : 0 }, uMode: { value: 3 }, uPrev: { value: 3 }, uWipe: { value: 1e5 } };
const GLSL = `uniform float uMode, uPrev, uWipe; float modeHere() { return gl_FragCoord.x + gl_FragCoord.y * .35 < uWipe ? uMode : uPrev; }`;
function surface(day, night = day, { tint = [0xffffff, 0xffffff], gloss = 0, side = THREE.FrontSide, cyber = null } = {}) {
  return new THREE.ShaderMaterial({
    side, vertexColors: false,
    uniforms: { ...U, ...CY, tCyb: { value: cyber || day }, own: { value: cyber ? 1 : 0 }, gloss: { value: gloss }, tDay: { value: day }, tNight: { value: night }, cDay: { value: new THREE.Color(tint[0]) }, cNight: { value: new THREE.Color(tint[1]) } },
    vertexShader: `attribute vec4 color; varying vec2 vUv; varying vec3 vN, vC, vP, vL, vW, vG;
      void main() { vW = (modelMatrix * vec4(position, 1.)).xyz; vG = mat3(modelMatrix) * normal; vP = (modelViewMatrix * vec4(position, 1.)).xyz; vL = normalize((viewMatrix * vec4(-.62, .7, .35, 0.)).xyz); vUv = uv; vN = normalize(normalMatrix * normal); vC = color.rgb; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `${GLSL} uniform sampler2D tDay, tNight, tCyb; uniform vec3 cDay, cNight; uniform float uNight, gloss, own; varying vec2 vUv; varying vec3 vN, vC, vP, vL; ${CYBER_GLSL}
      void main() {
        float m = modeHere(); vec3 c;
        if (m > 2.5) {
          c = mix(texture2D(tDay, vUv).rgb * cDay, texture2D(tNight, vUv).rgb * cNight, uNight);
          // 焼き込みに入らない、見る角度で動くツヤ。暗い所（影）では弱める
          vec3 n = normalize(vN), e = normalize(-vP); float lit = smoothstep(.0, .35, dot(c, vec3(.3, .6, .1)));
          float s = pow(max(0., dot(n, normalize(e + vL))), 42.) * .38 + pow(1. - max(0., dot(n, e)), 4.) * .16;
          c += gloss * s * (.25 + .75 * lit) * mix(vec3(1., .96, .88), vec3(.45, .5, .7), uNight);
          if (uCy > .01) c = mix(c, own > .5 ? texture2D(tCyb, vUv).rgb : cyLit(texture2D(tDay, vUv).rgb * cDay, vC, e), cyHere()) + cyEdge();
        }
        else if (m > .5) { float l = .32 + .68 * max(0., dot(normalize(vN), normalize(vec3(-.35, .6, .75)))); c = (m > 1.5 ? vC : vec3(.42)) * l; }
        else discard;
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  });
}
const lineMat = new THREE.ShaderMaterial({
  uniforms: { ...U, ...CY }, vertexShader: 'varying vec3 vW; void main() { vW = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `${GLSL} uniform float uNight, uCy; uniform vec3 uA, uB; varying vec3 vW; void main() { if (modeHere() > .5) discard; gl_FragColor = vec4(mix(mix(vec3(.02, .05, .05), vec3(.75, .8, .9), uNight), pow(mix(uB, uA, smoothstep(.2, 2.2, vW.y)), vec3(.45)), step(distance(vW, vec3(-.12, .4, -1.08)), uCy)), 1.); }`,
});

/* ── 選んだ物のオレンジのふち（Blender の選択と同じ見せ方） ── */
const maskMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthTest: false, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp, side: THREE.DoubleSide });
const px = new THREE.Vector2();
const hullMat = new THREE.ShaderMaterial({
  transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc,
  uniforms: { px: { value: px }, col: { value: new THREE.Color(1, .62, .16) } },
  vertexShader: `uniform vec2 px; void main() { vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); vec2 n = (projectionMatrix * vec4(normalMatrix * normal, 0.)).xy; p.xy += n / max(length(n), 1e-4) * 3. * px * p.w; gl_Position = p; }`,
  fragmentShader: 'uniform vec3 col; void main() { gl_FragColor = vec4(col, 1.); }',
});
const outlines = {};
function outlineFor(key, meshes) {
  const g = mergeVertices(mergeGeometries(meshes.map(m => { const q = new THREE.BufferGeometry(); q.setAttribute('position', m.geometry.attributes.position.clone()); q.setIndex(m.geometry.index.clone()); return q; })), 1e-4);
  g.computeVertexNormals();
  const o = new THREE.Group(), a = new THREE.Mesh(g, maskMat), b = new THREE.Mesh(g, hullMat); a.renderOrder = 10; b.renderOrder = 11; o.add(a, b); o.visible = false; scene.add(o);
  return outlines[key] = o;
}

/* ── ページ側で描く面 ── */
const tex = (c, flip = true) => { const t = c instanceof HTMLCanvasElement ? new THREE.CanvasTexture(c) : c; t.colorSpace = THREE.SRGBColorSpace; t.flipY = flip; t.anisotropy = 8; return t; };
function draw(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; }
const skyDay = () => draw(512, 420, (g, w, h) => {
  const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#8fc6ea'); l.addColorStop(1, '#fbe6c6'); g.fillStyle = l; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.85)';
  for (const [x, y, s] of [[120, 130, 1], [350, 90, .8], [400, 250, 1.2]]) for (const [a, b, r] of [[0, 0, 26], [28, -12, 30], [58, 0, 24], [30, 8, 26]]) { g.beginPath(); g.ellipse(x + a * s, y + b * s, r * s * 1.2, r * s * .75, 0, 0, 7); g.fill(); }
});
const skyNight = () => draw(512, 420, (g, w, h) => {
  const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#0d1838'); l.addColorStop(1, '#33477c'); g.fillStyle = l; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { g.globalAlpha = .3 + (i % 5) * .14; g.beginPath(); g.arc((i * 97.3) % w, (i * 61.7) % (h * .8), .7 + (i % 3) * .5, 0, 7); g.fill(); }
  g.globalAlpha = 1; g.fillStyle = '#fdf3d2'; g.beginPath(); g.arc(350, 130, 30, 0, 7); g.fill();
});
const screen = draw(1024, 600, () => {});
function drawScreen(time) {   // モニターの中の HiroOS
  const g = screen.getContext('2d'), w = 1024, h = 600; g.fillStyle = '#16123a'; g.fillRect(0, 0, w, h);
  for (const [x, y, r, c] of [[200, 120, 520, '#ff7eb3'], [860, 150, 560, '#7c6cff'], [510, 620, 520, '#36d1dc']]) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(0, 0, w, h); }
  g.fillStyle = 'rgba(250,250,252,.8)'; g.fillRect(0, 0, w, 30); g.fillStyle = '#1d1d22'; g.font = '700 17px sans-serif'; g.fillText('HiroOS', 18, 21); g.textAlign = 'right'; g.fillText(time, w - 18, 21); g.textAlign = 'left';
  const win = (x, y, ww, hh, bg) => { g.fillStyle = bg; g.beginPath(); g.roundRect(x, y, ww, hh, 14); g.fill(); ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(x + 22 + i * 20, y + 20, 6, 0, 7); g.fill(); }); };
  win(90, 84, 470, 330, 'rgba(250,250,252,.93)'); App.WORKS.slice(0, 12).forEach((v, i) => { g.fillStyle = v.c[0]; g.beginPath(); g.roundRect(128 + (i % 4) * 104, 140 + Math.floor(i / 4) * 86, 58, 58, 14); g.fill(); });
  win(500, 200, 430, 270, 'rgba(20,20,27,.95)'); g.font = '600 20px ui-monospace, Menlo, monospace'; ['guest@hiroos ~ % whoami', '...and the owner is', 'Hiroaki Okayasu', 'guest@hiroos ~ % _'].forEach((t, i) => { g.fillStyle = i % 3 ? '#fff' : '#6ee7a0'; g.fillText(t, 526, 268 + i * 38); });
  g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.roundRect(262, 516, 500, 66, 18); g.fill(); ['#5b5bf0', '#1e88e5', '#ff9f0a', '#f7b500', '#0a84ff', '#15151b', '#ff2d55', '#71717a'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.roundRect(278 + i * 60, 526, 46, 46, 12); g.fill(); });
}

/* ── カメラ ── */
const orbit = new OrbitControls(camera, canvas);
Object.assign(orbit, { enablePan: false, enableDamping: true, dampingFactor: .07, rotateSpeed: .55, zoomSpeed: .6, minAzimuthAngle: .06, maxAzimuthAngle: 1.5, minPolarAngle: .55, maxPolarAngle: 1.5 });
let W = 1, H = 1, off = new THREE.Vector2(), offTo = new THREE.Vector2(), move = null;
const wide = () => W > 760;
const homeDir = new THREE.Vector3(.56, .5, .66).normalize(), homeAt = new THREE.Vector3(.02, 1.05, 0);
const homeDist = () => Math.max(14.6, 16.2 / (W / H)) * (W / H < .8 ? .86 : 1);
function poseFor(id) {
  if (!id) return { at: homeAt.clone(), pos: homeAt.clone().addScaledVector(homeDir, homeDist()) };
  const v = VIEW[id], aw = wide() ? W - 460 : W, ah = wide() ? H - 40 : H * .5 - 30;   // 紙に隠れない残りの広さに収める
  const k = Math.max(H / ah * .82, 1.15 * H / aw * .82);
  return { at: v.at.clone(), pos: v.at.clone().addScaledVector(v.from.clone().sub(v.at), k) };
}
function shift(id) { offTo.set(id && wide() ? 220 : 0, id && !wide() ? H * .25 : 0); }
function fly(id, ms = 1250) {
  const to = poseFor(id); orbit.enabled = false; shift(id);
  if (calm) ms = 1;
  move = { t0: performance.now(), ms, p0: camera.position.clone(), a0: orbit.target.clone(), o0: off.clone(), ...to, id };
}
function resize() {
  W = innerWidth; H = innerHeight; renderer.setSize(W, H, false); camera.aspect = W / H; px.set(2 / W, 2 / H);
  orbit.minDistance = homeDist() * .45; orbit.maxDistance = homeDist() * 1.25;
  if (move) { Object.assign(move, poseFor(move.id)); shift(move.id); }
  else { const p = poseFor(App.now); camera.position.copy(p.pos); orbit.target.copy(p.at); shift(App.now); off.copy(offTo); }
}

/* ── 組み立て ── */
const TOY = { chair: B(-.12, 1.08, 0), clock: null, plant: B(-1.45, -1.78, .2) };   // 名札の出ない、押すと動く物
const toys = {}; let cy = null;
const pickable = [], works = {}, hands = [], puffs = [];
let headMark = null, edges = null, hot = null, hotWork = null;
const bar = $('#load .t i');
const manager = new THREE.LoadingManager(); manager.onProgress = (u, n, all) => { bar.style.transform = `scaleX(${n / all})`; };

async function build() {
  const tl = new THREE.TextureLoader(manager), draco = new DRACOLoader(manager).setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/libs/draco/gltf/');
  const here = (f) => new URL(f, import.meta.url).href;
  const names = ['shell-day', 'shell-night', 'props-day', 'props-night', 'hero-day', 'hero-night'];
  const [gltf, photo, ...maps] = await Promise.all([new GLTFLoader(manager).setDRACOLoader(draco).loadAsync(here('room.glb')), tl.loadAsync(here('../../hiroaki.webp')), ...names.map(n => tl.loadAsync(here(n + '.webp')))]);
  maps.forEach(t => tex(t, false)); tex(photo, false); draco.dispose();
  const baked = { shell: surface(maps[0], maps[1], { gloss: .35 }), props: surface(maps[2], maps[3], { gloss: 1 }), hero: surface(maps[4], maps[5], { gloss: 1.5 }) };
  drawScreen(clock()); const screenTex = tex(screen, false), deck = draw(1024, 600, () => {}), deckTex = tex(deck, false);
  App.tickDeck = (s) => { drawDeck(deck.getContext('2d'), clock(), s, App.WORKS); deckTex.needsUpdate = true; };
  const dyn = { dyn_screen: surface(screenTex, screenTex, { tint: [0xe8e8e8, 0xffffff], cyber: deckTex }), dyn_photo: surface(photo, photo, { tint: [0xf2eee6, 0x6d7590] }), dyn_sky: surface(tex(skyDay(), false), tex(skyNight(), false), { side: THREE.DoubleSide, cyber: tex(city(), false) }) };
  App.SHOTS.slice(0, 3).forEach((s, i) => {      // 机の上に置いたプリント
    const c = draw(460, 326, (g, w, h) => { g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, w, h); }), t = tex(c, false); dyn['dyn_print' + i] = surface(t, t, { tint: [0xf4efe6, 0x77707a] });
    const im = new Image(); im.onload = () => { c.getContext('2d').drawImage(im, 16, 16, 428, 285); t.needsUpdate = true; }; im.src = here(`shots/${s.id}-s.webp`);
  });
  const mark = tex(draw(200, 500, (g) => { g.translate(100, 250); g.rotate(-Math.PI / 2 + .16); g.fillStyle = '#2a1c12'; g.font = 'italic 700 84px Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.fillText('Momose', 0, 26); }), false);
  dyn.dyn_head = new THREE.MeshBasicMaterial({ map: mark, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  App.tickScreen = (t) => { drawScreen(t); screenTex.needsUpdate = true; };

  const byKey = {};
  gltf.scene.updateMatrixWorld(true);
  const meshes = []; gltf.scene.traverse(o => { if (o.isMesh) meshes.push(o); });
  for (const m of meshes) {
    let n = m; while (n && !/__|^dyn_/.test(n.name)) n = n.parent;
    const [name, atlas] = (n ? n.name : m.name).split('__');
    m.geometry.applyMatrix4(m.matrixWorld); m.position.set(0, 0, 0); m.quaternion.identity(); m.scale.set(1, 1, 1); m.removeFromParent(); scene.add(m);
    if (!m.geometry.attributes.color) m.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(m.geometry.attributes.position.count * 4).fill(.8), 4));
    m.material = dyn[name] || baked[atlas]; pickable.push(m);
    const spot = OBJ[name] || (name === 'dyn_screen' && 'skills') || (name === 'dyn_photo' && 'about') || (name.startsWith('dyn_print') && 'camera') || (name === 'dyn_head' && 'music');
    if (name.startsWith('dyn_print')) m.userData.shot = +name.slice(9);
    if (name === 'dyn_head') { headMark = m; m.renderOrder = 2; }
    if (spot) { m.userData.spot = spot; if (OBJ[name]) (byKey[spot] ||= []).push(m); }
    if (name in TOY) { m.userData.toy = name; toys[name] = m; }
    if (name.startsWith('work_')) { const id = name.slice(5); m.userData.spot = 'works'; m.userData.work = id; works[id] = m; byKey.works = [...(byKey.works || []), m]; label(m, id); }
  }
  for (const k in byKey) outlineFor(k, byKey[k]);

  for (const [len, w] of [[.075, .011], [.112, .008]]) {   // 時計の針（日本時間）
    const h = new THREE.Mesh(new THREE.BoxGeometry(w, len, .003).translate(0, len / 2 - .012, 0), new THREE.MeshBasicMaterial({ color: 0x26262b })); h.position.copy(B(1.13, 2.139 - hands.length * .003, 2.12)); scene.add(h); hands.push(h);
  }
  const soft = tex(draw(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, '#fff'); q.addColorStop(1, '#fff0'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }));
  const note = tex(draw(64, 64, (g) => { g.fillStyle = '#ffae42'; g.font = '900 52px sans-serif'; g.textAlign = 'center'; g.fillText('♪', 32, 50); }));
  for (let i = 0; i < 8; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: i < 5 ? soft : note, transparent: true, depthWrite: false, opacity: 0 })); s.userData = { i, note: i >= 5 }; scene.add(s); puffs.push(s); }
  cy = buildCyber(scene, soft);
  memos();
}

// コルクボードのメモ 2 枚に、隠しギミックのヒントを手書きする（サイバールームでは帰り方に変わる）
function memos() {
  const chair = (g, x, y) => { g.lineWidth = 7; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - 26, y - 78); g.lineTo(x - 34, y); g.lineTo(x + 38, y); g.moveTo(x, y); g.lineTo(x, y + 40); g.moveTo(x - 36, y + 56); g.lineTo(x, y + 40); g.lineTo(x + 36, y + 56); g.stroke();
    g.beginPath(); g.ellipse(x, y + 4, 92, 30, 0, -.5, Math.PI * 1.35); g.stroke(); const ex = x + 92 * Math.cos(-.5), ey = y + 4 + 30 * Math.sin(-.5); g.beginPath(); g.moveTo(ex - 26, ey - 4); g.lineTo(ex, ey); g.lineTo(ex + 6, ey + 26); g.stroke(); };
  for (const [x, z, w, h, a, bg, day, night, pic] of [
    [.47, 2.06, .24, .27, 3, '#ffffff', ['つかれたら', '椅子で くるくる', '×3'], ['帰り道も', '椅子で くるくる', '×3'], true],
    [.16, 2.1, .22, .17, -5, '#ffd76a', ['時計は、さわると', 'せっかちになる'], ['ランプは、さわると', '着がえる'], false],
  ]) {
    const W2 = 480, H2 = Math.round(W2 * h / w), paper = (lines, paint, ink) => { const c = draw(W2, H2, () => {}), t = tex(c), go = () => { const g = c.getContext('2d'); g.fillStyle = paint; g.fillRect(0, 0, W2, H2); g.fillStyle = g.strokeStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 54px "Zen Maru Gothic", "Hiragino Maru Gothic ProN", sans-serif';
      if (pic) { g.fillText(lines[0], 240, 112); g.fillText(lines[1], 240, 184); chair(g, 190, 380); g.font = '900 92px "Zen Maru Gothic", sans-serif'; g.fillText(lines[2], 378, 392); } else { g.font = '700 47px "Zen Maru Gothic", "Hiragino Maru Gothic ProN", sans-serif'; lines.forEach((l, i) => g.fillText(l, 240, 172 + i * 76)); } t.needsUpdate = true; };
      go(); document.fonts.load('700 54px "Zen Maru Gothic"', lines.join('')).then(go, () => {}); return t; };
    const t = paper(day, bg, '#33404a'), geo = new THREE.PlaneGeometry(w * .97, h * .97); geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(16).fill(.8), 4));
    const m = new THREE.Mesh(geo, surface(t, t, { tint: [0xe6e2da, 0x8d8a86], cyber: paper(night, '#1a1533', pic ? '#7ff0ff' : '#ff9ade') })); m.position.copy(B(x, 2.1475, z)); m.rotation.z = -R(a); m.userData.spot = 'journal'; scene.add(m); pickable.push(m);
  }
}

// 本棚の箱に、作品のアイコンを刷る
function label(mesh, id) {
  const w = App.WORKS.find(x => x.id === id); if (!w) return;
  const img = new Image(); img.onload = () => {
    const c = draw(128, 192, (g) => { g.drawImage(img, 20, 42, 88, 88); g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(34, 150, 60, 5); g.fillRect(44, 162, 40, 5); });
    const mat = new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }); const p = new THREE.Mesh(new THREE.PlaneGeometry(.118, .177), mat);
    mesh.geometry.computeBoundingBox(); mesh.geometry.boundingBox.getCenter(p.position); p.rotation.x = R(-5); p.position.add(new THREE.Vector3(0, 0, .0262).applyEuler(p.rotation)); p.userData.label = true; mesh.add(p);
  };
  img.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="176" height="176" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${App.P[w.ic]}</svg>`);
}
function R(d) { return d * Math.PI / 180; }
const clock = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit' });
let lastClock = '', whirl = 0;
function tickClock() {
  const t = clock(), [h, m] = t.split(':').map(Number), x = whirl ? ease(Math.min(1, (performance.now() - whirl) / 1600)) * 12 : 0;   // 時計を押すと12時間ぶん回る
  hands[0].rotation.z = -((h % 12) + m / 60 + x) * Math.PI / 6; hands[1].rotation.z = -(m / 60 + x) * Math.PI * 2;
  if (t === lastClock) return; lastClock = t; App.tickScreen(t);
}

/* ── 札と選択 ── */
const tags = {}; const tagBox = $('#tags');
for (const k of [...Object.keys(VIEW), 'light']) { const d = document.createElement('div'); d.className = 'tag'; d.innerHTML = `<i></i><span>${k === 'light' ? 'ランプ' : App.SPOTS[k].tag}</span>`; tagBox.appendChild(d); tags[k] = d; }
VIEW.light = { tag: B(-2.12, -1.45, 1.66) };
function setHot(k) { if (hot === k) return; hot = k; for (const t in tags) tags[t].classList.toggle('on', t === k); }
App.onhover = setHot;
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
function hitAt(e) {
  mouse.set(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); ray.setFromCamera(mouse, camera);
  const h = ray.intersectObjects(pickable, false)[0]; return h ? h.object.userData : {};
}
let down = null;
canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; canvas.classList.add('drag'); });
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch' || (e.buttons && down)) return;
  const u = hitAt(e), inWorks = App.now === 'works' && u.work || App.now === 'camera' && u.shot !== undefined;
  hotWork = inWorks && u.work || null; setHot(App.now === u.spot ? null : u.spot || null); canvas.classList.toggle('hit', !!(inWorks || hot || u.toy));
});
canvas.addEventListener('pointerleave', () => { setHot(null); hotWork = null; });
addEventListener('pointerup', () => canvas.classList.remove('drag'));
canvas.addEventListener('pointerup', (e) => {
  if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) { down = null; return; } down = null;
  const u = hitAt(e);
  if (u.toy) return play(u.toy);
  if (u.spot === 'light') return App.cyber ? nextPair() : App.setTime(App.time === 'day' ? 'night' : 'day');
  if (App.now === 'works' && u.work) return App.pick(u.work, true);
  if (u.shot !== undefined) App.shot = u.shot;
  if (App.now === 'camera' && u.shot !== undefined) return App.see(u.shot);
  if (u.spot && u.spot !== App.now) { setHot(null); return App.go(u.spot); }
  if (!u.spot) App.home();
});

/* ── 隠しギミック ── */
const spin = { a: 0, to: 0, n: 0, at: 0 }; let shake = 0, cyT = null, beatAt = 0, pair = 0;
function play(name) {
  const now = performance.now();
  if (name === 'chair') { spin.n = now - spin.at < 3500 ? spin.n + 1 : 1; spin.at = now; spin.to += Math.PI * 2 * (spin.n > 2 ? 3 : 1); if (spin.n > 2) { spin.n = 0; App.setCyber(!App.cyber); } }
  if (name === 'clock' && !(whirl && now - whirl < 1600)) { whirl = now; if (!App.cyber) setTimeout(() => App.setTime(App.time === 'day' ? 'night' : 'day'), calm ? 0 : 750); }
  if (name === 'plant') shake = now;
}
function nextPair() { pair = (pair + 1) % PAIRS.length; CY.uA.value.set(PAIRS[pair][0]); CY.uB.value.set(PAIRS[pair][1]); cy.paint(); deckAt = -1; }
let deckAt = -1;
App.oncyber = (on) => { setHot(null); hullMat.uniforms.col.value.set(on ? 0xffffff : 0xffa229); cyT = { t0: performance.now(), from: CY.uCy.value, to: on ? FULL : 0 }; if (on && mode !== 3 && mode !== 0) setMode(3); };
App.Radio.onbeat = () => { beatAt = performance.now(); };
const KEYS = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']; let typed = [];
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  typed = [...typed, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-10);
  if (typed.join() === KEYS.join() || typed.slice(-5).join('') === 'cyber') { typed = []; App.setCyber(!App.cyber); }
});
const Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
function turn(m, pivot, axis, a) { m.quaternion.setFromAxisAngle(axis, a); m.position.copy(pivot).sub(v.copy(pivot).applyQuaternion(m.quaternion)); const l = m.userData.edge; if (l) { l.quaternion.copy(m.quaternion); l.position.copy(m.position); } }
function tickToys(now, dt, s) {
  spin.a = calm ? spin.to : spin.a + (spin.to - spin.a) * (1 - Math.exp(-dt * 3.2)); if (toys.chair) turn(toys.chair, TOY.chair, Y, spin.a);
  const q = (now - shake) / 1000; if (toys.plant) turn(toys.plant, TOY.plant, Z, shake && !calm && q < 2 ? Math.sin(q * 13) * .07 * Math.exp(-q * 2.2) : 0);
  if (cyT) { const t = calm ? 1 : Math.min(1, (now - cyT.t0) / 1700); CY.uCy.value = cyT.from + (cyT.to - cyT.from) * (cyT.to ? t * t * (2 - t) : 1 - (1 - t) ** 2); if (t >= 1) cyT = null; }
  const on = CY.uCy.value > .01; cy.root.visible = on && (mode === 3 || mode === 0); if (!on) return;
  CY.uT.value = calm ? 0 : s; CY.uBeat.value = calm ? 0 : Math.exp(-(now - beatAt) / 180) * (App.Radio.playing ? 1 : 0);
  cy.tick(s, THREE.MathUtils.smoothstep(CY.uCy.value, 2, 6), calm);
  if (deckAt < 0 || (!calm && s - deckAt > .12)) { deckAt = s; App.tickDeck(calm ? 1 : s); }
}

/* ── 表示モード ── */
let mode = 3, wipe = null;
function setMode(m) {
  if (m === mode) return;
  if (m === 0 && !edges) { edges = new THREE.Group(); pickable.forEach(o => { const l = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 28), lineMat); edges.add(l); if (o.userData.work || o.userData.toy) o.userData.edge = l; }); scene.add(edges); }
  U.uPrev.value = mode; U.uMode.value = mode = m; wipe = { t0: performance.now() }; U.uWipe.value = calm ? 1e5 : 0;
  document.querySelectorAll('#shade button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === m));
}
$('#shade').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setMode(+b.dataset.m); });
addEventListener('keydown', (e) => { if (e.key.toLowerCase() === 'z' && !e.metaKey && !e.ctrlKey && !e.target.matches('input')) setMode((mode + 3) % 4); });

/* ── 毎フレーム ── */
const v = new THREE.Vector3(), par = new THREE.Vector2(), parTo = new THREE.Vector2();
addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') parTo.set(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5); });
let last = 0;
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now; const s = now / 1000;
  if (move) {
    const t = Math.min(1, (now - move.t0) / move.ms), k = ease(Math.max(0, t));
    camera.position.lerpVectors(move.p0, move.pos, k); orbit.target.lerpVectors(move.a0, move.at, k); off.lerpVectors(move.o0, offTo, k); camera.lookAt(orbit.target);
    if (t >= 1) { const id = move.id; move = null; if (!id) { orbit.enabled = true; } }
  } else if (!App.now) orbit.update(dt);
  else { camera.position.copy(rest(App.now)); camera.lookAt(orbit.target); }
  camera.setViewOffset(W, H, off.x, off.y, W, H);

  const n = App.time === 'night' ? 1 : 0; U.uNight.value += (n - U.uNight.value) * (calm ? 1 : 1 - Math.exp(-dt * 5));
  if (wipe) { const t = (now - wipe.t0) / 750, full = (W + H * .35) * renderer.getPixelRatio(); U.uWipe.value = t >= 1 || calm ? 1e5 : ease(t) * full; if (t >= 1) wipe = null; }

  for (const id in works) { const m = works[id], to = App.now === 'works' ? (App.work === id ? .15 : hotWork === id ? .06 : 0) : 0; m.position.z += (to - m.position.z) * (1 - Math.exp(-dt * 12)); if (m.userData.edge) m.userData.edge.position.z = m.position.z; const l = m.children[0]; if (l) { l.visible = mode > 1; l.material.opacity = .95 - U.uNight.value * .15; } }
  if (headMark) headMark.visible = mode > 1;
  for (const k in outlines) outlines[k].visible = k === hot;
  for (const p of puffs) {
    const { i, note } = p.userData, t = (s * (note ? .32 : .16) + i / (note ? 3 : 5)) % 1, on = mode > 1 && !calm && (!note || App.Radio.playing);
    p.visible = on; if (!on) continue;
    if (note) { p.position.copy(B(-1.42 + i * .02 + Math.sin(t * 6 + i) * .09, 1.75, .62 + t * .8)); p.scale.setScalar(.13); p.material.opacity = Math.sin(t * Math.PI); }
    else { p.position.copy(B(-.33 + Math.sin(t * 5 + i) * .015, 1.6, .85 + t * .24)); p.scale.setScalar(.035 + t * .07); p.material.opacity = Math.sin(t * Math.PI) * (.34 - .2 * U.uNight.value); }
  }
  tickClock(); tickToys(now, dt, s);
  if (!App.now) for (const k in tags) { v.copy(VIEW[k].tag).project(camera); tags[k].style.transform = `translate(${((v.x + 1) / 2 * W).toFixed(1)}px, ${((1 - v.y) / 2 * H).toFixed(1)}px)`; }
  renderer.render(scene, camera);
}
function rest(id) {   // 近づいているあいだは、ポインターに合わせて少しだけ覗き込む
  par.lerp(calm ? par : parTo, .06); const p = poseFor(id), d = p.pos.distanceTo(p.at);
  return p.pos.add(v.set(par.x * d * .1, -par.y * d * .06, 0));
}

try {
  await build();
  resize(); addEventListener('resize', resize);
  if (!App.now && !calm) { camera.position.copy(homeAt).addScaledVector(new THREE.Vector3(.2, .95, .75).normalize(), homeDist() * 1.35); }
  fly(App.now, 1900);
  App.onspot = (id) => { setHot(null); par.set(0, 0); fly(id); };
  $('#load').classList.add('done');
  if (App.cyber) App.oncyber(true);
  renderer.setAnimationLoop(frame);
} catch (e) { console.error(e); App.fail(); }
