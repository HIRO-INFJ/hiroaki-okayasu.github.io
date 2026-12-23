/* 隠しモード「サイバールーム」。焼き込みはそのまま使い、ネオンの光・床の格子・空中の画面だけをここで足す。
   入り方：椅子を続けて3回まわす ／ ↑↑↓↓←→←→BA ／ 「cyber」と打つ。座標は room.js と同じく Blender の向きで書く。 */
import * as THREE from 'three';

export const PAIRS = [['#12dcff', '#ff2fa8'], ['#9dff3c', '#7a4bff'], ['#ffb02e', '#ff3b5c']];   // ランプを押すと順に変わる
export const CY = { uCy: { value: 0 }, uT: { value: 0 }, uBeat: { value: 0 }, uA: { value: new THREE.Color(PAIRS[0][0]) }, uB: { value: new THREE.Color(PAIRS[0][1]) } };
export const FULL = 9;      // 波がここまで広がると部屋全体が変わる

// 光る管：端から端、色（0=A 1=B）、強さ、太さ
const TUBES = [
  [[-2.36, 2.13, 2.72], [2.42, 2.13, 2.72], 0, .2], [[-2.42, -2.0, 2.72], [-2.42, 2.06, 2.72], 1, .26],
  [[-.64, 1.44, .685], [1.14, 1.44, .685], 1, .2], [[-1.55, -.98, .09], [-1.55, 1.0, .09], 0, .16],
  [[1.385, 1.86, .06], [1.385, 1.86, 1.96], 0, .13], [[-2.42, 2.13, .12], [-2.42, 2.13, 2.66], 1, .2],
];
const v3 = ([x, y, z]) => `vec3(${x.toFixed(3)}, ${z.toFixed(3)}, ${(-y).toFixed(3)})`;

export const CYBER_GLSL = `
  uniform float uCy, uT, uBeat; uniform vec3 uA, uB; varying vec3 vW, vG;
  vec3 tubeL(vec3 a, vec3 b, vec3 col, vec3 n) { vec3 q = b - a, l = a + q * clamp(dot(vW - a, q) / dot(q, q), 0., 1.) - vW; float d = dot(l, l); return col * (.22 + .78 * max(0., dot(n, l) / sqrt(d + 1e-4))) / (d + .07); }
  float cyFront() { return distance(vW, vec3(-.12, .4, -1.08)); }
  float cyHere() { return 1. - smoothstep(uCy - .3, uCy, cyFront()); }
  vec3 cyEdge() { float e = (cyFront() - uCy) / .09; return uCy > .01 && uCy < ${FULL.toFixed(1)} ? mix(uA, vec3(1.), .4) * exp(-e * e) * 1.4 : vec3(0.); }
  vec3 cyLit(vec3 base, vec3 own, vec3 view) {
    vec3 n = normalize(vG), a = mix(vec3(dot(base, vec3(.3, .6, .1))), base, .62) * 1.15, L = vec3(.04, .042, .115);
    ${TUBES.map(([a, b, c, p]) => `L += tubeL(${v3(a)}, ${v3(b)}, ${c ? 'uB' : 'uA'} * ${p.toFixed(3)}, n);`).join('\n    ')}
    L *= 1. + uBeat * .35; vec3 c = a * L;
    c += mix(uB, uA, step(0., n.x)) * pow(1. - max(0., dot(normalize(vN), view)), 3.) * .22;
    if (vW.y < .012 && n.y > .9) {                                                     // 床の格子と、椅子から広がる脈
      vec2 g = abs(fract(vW.xz * 2.) - .5) / fwidth(vW.xz * 2.); float ln = 1. - min(min(.5 / fwidth(vW.x * 2.) - g.x, .5 / fwidth(vW.z * 2.) - g.y) * 1.1, 1.);
      c += uA * max(0., ln) * (.14 + 1.1 * pow(fract(cyFront() * .28 - uT * .16), 7.) + uBeat * .3);
    }
    if (vW.x > -.1 && vW.x < .36 && vW.z > -1.71 && vW.z < -1.54 && vW.y > .752 && vW.y < .8) c = mix(c, .5 + .5 * cos(6.283 * (vW.x * 1.8 - uT * .15 + vec3(0., .33, .67))), .72);   // 光るキーボード
    if (vW.x > 1.44 && vW.x < 2.4 && vW.z > -2. && vW.z < -1.7 && vW.y > .48 && vW.y < 1.84) c += own * .3;                                                      // 本棚の作品
    return c;
  }`;

const draw = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; };
const rnd = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export const city = () => draw(1024, 840, (g, w, h) => {      // 窓の外：夜の街
  const r = rnd(77), l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#090420'); l.addColorStop(.6, '#3b0f5e'); l.addColorStop(1, '#ff4fa0'); g.fillStyle = l; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffd3f0'; g.globalAlpha = .9; g.beginPath(); g.arc(710, 210, 88, 0, 7); g.fill(); g.globalAlpha = 1;
  for (const [n, top, col, k] of [[15, 330, '#2b1156', .35], [11, 440, '#170a38', .7], [8, 570, '#0a0620', 1]]) for (let i = 0; i < n; i++) {
    const bw = w / n * (.72 + r() * .4), x = i * w / n, y = top + r() * 150 - 60; g.fillStyle = col; g.fillRect(x, y, bw, h);
    for (let yy = y + 16; yy < h; yy += 17) for (let xx = x + 9; xx < x + bw - 10; xx += 14) if (r() < .33) { g.fillStyle = r() < .55 ? '#34e6ff' : r() < .6 ? '#ff5cc0' : '#ffe08a'; g.globalAlpha = k * (.35 + r() * .6); g.fillRect(xx, yy, 7, 8); }
    g.globalAlpha = 1;
    if (k > .6 && r() < .55) { const c = r() < .5 ? '#19e3ff' : '#ff3fb0'; g.shadowColor = c; g.shadowBlur = 22; g.fillStyle = c; g.fillRect(x + bw * .4, y + 46, 15, 96); g.shadowBlur = 0; }
  }
  g.lineWidth = 4; g.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const x = r() * w, y = 270 + r() * 230, n = 40 + r() * 80, q = g.createLinearGradient(x, y, x + n, y); q.addColorStop(0, '#fff0'); q.addColorStop(1, i % 2 ? '#7ff4ff' : '#ff8ad4'); g.strokeStyle = q; g.beginPath(); g.moveTo(x, y); g.lineTo(x + n, y); g.stroke(); }
});

const mono = (px, w = 600) => `${w} ${px}px ui-monospace, Menlo, monospace`;
export function drawDeck(g, time, t, works) {      // モニターの中：HiroOS の裏の顔
  const w = 1024, h = 600, A = '#' + CY.uA.value.getHexString(), Bc = '#' + CY.uB.value.getHexString(); g.fillStyle = '#05040f'; g.fillRect(0, 0, w, h);
  g.strokeStyle = A; g.globalAlpha = .16; g.lineWidth = 1; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.globalAlpha = 1;
  g.fillStyle = A; g.font = mono(74, 800); g.fillText('HIRO//OS', 48, 116); g.fillStyle = Bc; g.font = mono(24); g.fillText('CYBER ROOM ONLINE', 52, 156); g.textAlign = 'right'; g.fillStyle = '#fff'; g.font = mono(54, 700); g.fillText(time, w - 48, 112); g.textAlign = 'left';
  g.font = mono(22); works.slice(0, 9).forEach((v, i) => { const y = 216 + i * 38, k = .35 + .6 * Math.abs(Math.sin(t * .6 + i * 1.7)); g.fillStyle = '#cfe9ff'; g.fillText(v.id, 52, y); g.fillStyle = '#1b1c3a'; g.fillRect(290, y - 15, 250, 14); g.fillStyle = i % 2 ? Bc : A; g.fillRect(290, y - 15, 250 * k, 14); });
  g.strokeStyle = A; g.lineWidth = 4; g.beginPath(); for (let i = 0; i <= 90; i++) { const x = 600 + i * 4.2, y = 330 + Math.sin(i * .22 + t * 2) * 46 * Math.sin(i / 90 * Math.PI) + Math.sin(i * .6 - t * 3) * 16; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  g.strokeStyle = Bc; g.strokeRect(600, 236, 378, 190); g.fillStyle = '#fff'; g.font = mono(22); g.fillText('> spin the chair', 604, 480); g.fillText('> to go back_', 604, 514);
}

export function buildCyber(scene, ballTex) {
  const root = new THREE.Group(); root.visible = false; scene.add(root); const B = (x, y, z) => new THREE.Vector3(x, z, -y);
  const add = { blending: THREE.AdditiveBlending, transparent: true, depthWrite: false };
  const mats = [new THREE.MeshBasicMaterial(), new THREE.MeshBasicMaterial()];
  const tubes = [];
  for (const [a, b, c] of TUBES) {
    const p = B(...a), q = B(...b), m = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, p.distanceTo(q), 8), mats[c]);
    m.position.copy(p).lerp(q, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize()); root.add(m); tubes.push(m);
  }
  const tex = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  // 壁のネオン。黄色いホタテ貝と矢印は、カミーノ（スペインの巡礼路）の道しるべ
  const glow = (g, col, lw, path) => { g.lineCap = g.lineJoin = 'round'; g.shadowColor = col; for (const [bl, w, c] of [[38, lw, col], [14, lw, col], [0, lw * .42, '#fff']]) { g.shadowBlur = bl; g.lineWidth = w; g.strokeStyle = c; g.globalAlpha = c === '#fff' ? .8 : 1; g.beginPath(); path(g); g.stroke(); } g.globalAlpha = 1; };
  const type = (g, s, x, y, col) => { g.textBaseline = 'middle'; g.shadowColor = col; g.fillStyle = col; for (const bl of [44, 16]) { g.shadowBlur = bl; g.fillText(s, x, y); } g.shadowBlur = 0; g.globalAlpha = .42; g.fillStyle = '#fff'; g.fillText(s, x, y); g.globalAlpha = 1; };
  const YELLOW = '#ffc81f';
  const shell = (g) => { const n = 8, at = (i, r) => { const a = Math.PI * (1.06 + .88 * i / n) ; return [150 + Math.cos(a) * r, 206 + Math.sin(a) * r * 1.12 ]; };
    g.moveTo(...at(0, 104)); for (let i = 0; i < n; i++) { const [cx, cy] = at(i + .5, 134); g.quadraticCurveTo(cx, cy, ...at(i + 1, 104)); }
    g.lineTo(182, 238); g.lineTo(118, 238); g.closePath(); for (let i = 1; i < n; i++) { g.moveTo(150 + (i - n / 2) * 6, 226); g.lineTo(...at(i, 88)); } };
  const arrow = (x, y, w) => (g) => { g.moveTo(x, y); g.lineTo(x + w, y); g.moveTo(x + w - 46, y - 44); g.lineTo(x + w, y); g.lineTo(x + w - 46, y + 44); };
  const signs = [
    [1180, 280, 1.74, B(-1.36, 2.14, 2.42), 0, (g, A, Bb) => { glow(g, YELLOW, 7, shell); g.font = '172px Yellowtail, "Snell Roundhand", cursive'; type(g, 'Buen Camino', 296, 152, Bb); }],
    [1100, 220, 1.15, B(.24, 2.14, 2.47), 0, (g, A, Bb) => { g.textAlign = 'center'; g.font = '176px "Tilt Neon", "Avenir Next", sans-serif'; type(g, 'HIRO ROOM', 550, 112, A); }],
    [1500, 200, 1.9, B(-2.46, 0, 2.53), 90, (g, A) => { g.font = '116px "Tilt Neon", "Avenir Next", sans-serif'; type(g, 'DON\u2019T STOP WALKING', 40, 102, A); glow(g, YELLOW, 11, arrow(1270, 98, 170)); }],
  ].map(([w, h, size, pos, ry, fn]) => {
    const c = draw(w, h, () => {}), t = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(size, size * h / w), new THREE.MeshBasicMaterial({ map: t, ...add })); m.position.copy(pos); m.rotation.y = ry * Math.PI / 180; root.add(m);
    m.userData.paint = (A, Bb) => { const g = c.getContext('2d'); g.save(); g.clearRect(0, 0, w, h); fn(g, A, Bb); g.restore(); t.needsUpdate = true; }; return m;
  });
  // 机の左右に浮かぶ画面
  const holo = [[-.52, 24], [.94, -24]].map(([x, a], i) => {
    const c = draw(384, 288, () => {}), t = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(.44, .33), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, ...add }));
    m.position.copy(B(x, 1.78, 1.22)); m.rotation.y = a * Math.PI / 180; root.add(m); return { c, t, m, i };
  });
  // テーブルの上のホログラム：テニスボールと、まわりを回る作品の粒
  const ball = new THREE.Group(); ball.position.copy(B(.02, -.62, 1.02)); root.add(ball);
  const wire = new THREE.LineBasicMaterial(add), seamM = new THREE.LineBasicMaterial(add), dotM = new THREE.PointsMaterial({ size: .05, map: ballTex, ...add });
  const globe = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(.23, 3)), wire); wire.opacity = .3; ball.add(globe);
  const seam = []; for (let i = 0; i <= 160; i++) { const u = i / 160 * Math.PI * 2, a = .75, b = .25; seam.push(new THREE.Vector3(a * Math.cos(u) + b * Math.cos(3 * u), a * Math.sin(u) - b * Math.sin(3 * u), 2 * Math.sqrt(a * b) * Math.sin(2 * u)).multiplyScalar(.236)); }
  for (const s of [1, 1.012, 1.024]) globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(seam.map(p => p.clone().multiplyScalar(s))), seamM));
  const ring = []; for (let i = 0; i < 21; i++) { const a = i / 21 * Math.PI * 2; ring.push(new THREE.Vector3(Math.cos(a) * .36, 0, Math.sin(a) * .36)); }
  const orbit = new THREE.Points(new THREE.BufferGeometry().setFromPoints(ring), dotM); orbit.rotation.z = .35; ball.add(orbit);
  const beamM = new THREE.ShaderMaterial({ ...add, side: THREE.DoubleSide, uniforms: { c: CY.uA }, vertexShader: 'varying float h; void main() { h = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform vec3 c; varying float h; void main() { gl_FragColor = vec4(c, (1. - h) * .2); }' });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.3, .05, .5, 32, 1, true), beamM); beam.position.copy(B(.02, -.62, .64)); root.add(beam);
  // 舞う粒
  const r = rnd(5), dust = []; for (let i = 0; i < 90; i++) dust.push(new THREE.Vector3(r() * 4.6 - 2.3, r() * 2.6, r() * 4 - 2));
  const dg = new THREE.BufferGeometry().setFromPoints(dust), dustM = new THREE.PointsMaterial({ size: .028, map: ballTex, opacity: .7, ...add }); root.add(new THREE.Points(dg, dustM));

  let lastDraw = -1, near = 0;
  const paint = () => { const A = CY.uA.value, Bb = CY.uB.value; mats[0].color.copy(A).lerp(new THREE.Color(1, 1, 1), .45); mats[1].color.copy(Bb).lerp(new THREE.Color(1, 1, 1), .4); wire.color.copy(A); seamM.color.copy(Bb).lerp(new THREE.Color(1, 1, 1), .3); dotM.color.copy(Bb); dustM.color.copy(A); signs.forEach(m => m.userData.paint('#' + A.getHexString(), '#' + Bb.getHexString())); lastDraw = -1; };
  paint(); Promise.all(['190px Yellowtail', '176px "Tilt Neon"'].map(f => document.fonts.load(f, 'Buen HIRO'))).then(paint, () => {});   // 書体が届いたら描き直す
  return { root, paint, tick(t, k, calm) {
    const s = calm ? 0 : t; globe.rotation.set(.3, s * .5, 0); orbit.rotation.y = -s * .35; ball.position.y = 1.02 + Math.sin(s * 1.1) * .02; near += ((window.Room.now ? 0 : 1) - near) * (calm ? 1 : .16); ball.visible = beam.visible = near > .08; ball.scale.setScalar(Math.max(.001, k * near)); beam.scale.setScalar(Math.max(.001, k * near));   // 何かに近づいているあいだは、球が前をふさがないようにしまう
    tubes.forEach(m => { m.scale.y = Math.max(.001, k); });      // 真ん中から伸びる
    signs.forEach((m, i) => { m.material.opacity = k * (.92 + .08 * Math.sin(s * 2 + i)) * (1 + CY.uBeat.value * .3); });
    if (!calm) { const p = dg.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, (dust[i].y + t * (.05 + (i % 5) * .015)) % 2.7); p.needsUpdate = true; }
    holo.forEach(h => { h.m.scale.set(k, Math.max(.001, k), 1); h.m.position.y = 1.22 + Math.sin(s * .9 + h.i * 2) * .008; });
    if (lastDraw < 0 || (!calm && t - lastDraw > .1)) { lastDraw = t; for (const { c, t: tx, i } of holo) {
      const g = c.getContext('2d'), col = '#' + (i ? CY.uB : CY.uA).value.getHexString(); g.fillStyle = '#03060d'; g.fillRect(0, 0, 384, 288); g.fillStyle = col; g.globalAlpha = .13; g.fillRect(0, 0, 384, 288); g.globalAlpha = 1; g.strokeStyle = col; g.lineWidth = 4; g.strokeRect(4, 4, 376, 280); g.font = mono(24, 700); g.fillText(i ? 'HIRO FM' : 'WORKS', 22, 42);
      if (i) for (let q = 0; q < 16; q++) { const hh = 20 + 150 * Math.abs(Math.sin(s * (1.1 + q % 4 * .3) + q * 1.3)) * (.35 + .65 * Math.min(1, CY.uBeat.value + (playing() ? .4 : 0))); g.fillRect(22 + q * 21.5, 262 - hh, 14, hh); }
      else { g.font = mono(104, 800); g.fillText('21', 22, 150); g.font = mono(20); ['BUILD   OK', 'COFFEE  LOW', 'TENNIS  READY'].forEach((l, q) => g.fillText(l, 22, 194 + q * 30)); }
      tx.needsUpdate = true; } }
  } };
}
const playing = () => window.Room.Radio.playing;
