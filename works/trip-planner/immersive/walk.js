// 街を歩く3D（three.js）。建物の形と高さ・道・緑は OpenStreetMap、起伏は地形データ、地面は国土地理院の航空写真から、その場で組み立てる。
// 壁の模様・屋根・人・木・灯りは雰囲気づくりで、実物の見た目ではない（画面にもそう書く。実物は写真の看板で見せる）
window.Walk = (() => {
  const LIB = 'https://unpkg.com/three@0.180.0/build/three.module.min.js';
  const R = 420, SIZE = R * 2, EYE = 1.65;
  let T = null, live = null;
  const { smooth, light } = window.World;
  const rnd = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const wait = ms => new Promise(r => setTimeout(r, ms));

  const ROAD = { motorway: 15, trunk: 14, primary: 13, secondary: 11, tertiary: 8, minor: 5, service: 3.4, track: 3, pedestrian: 5, path: 2.4 };
  const GREEN = { wood: 1, forest: 1, grass: .35, park: .6, cemetery: .3 };
  const rings = g => g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
  const lines = g => g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : [];

  // ---------- 地図のデータを集める ----------
  async function gather(map, spot) {
    // 真上から見て、まわりのタイルを一番細かい段階で読み込ませる
    map.jumpTo({ center: [spot.lng, spot.lat], zoom: 14.9, pitch: 0, bearing: 0 });
    const t0 = performance.now();
    do await wait(150); while (performance.now() - t0 < 9000 && !(performance.now() - t0 > 500 && map.isSourceLoaded('osm') && map.isSourceLoaded('dem')));
    const mx = Math.cos(spot.lat * Math.PI / 180) * 111320, mz = 110950;
    const P = c => [(c[0] - spot.lng) * mx, -(c[1] - spot.lat) * mz];
    const near = pts => pts.some(p => Math.abs(p[0]) < R && Math.abs(p[1]) < R);
    const get = sourceLayer => map.querySourceFeatures('osm', { sourceLayer });
    const seen = new Set(), buildings = [], roads = [], greens = [], waters = [];
    for (const f of get('building')) {
      if (f.properties.hide_3d) continue;
      for (const poly of rings(f.geometry)) {
        const o = poly[0].map(P); if (o.length < 4 || !near(o)) continue;
        o.pop();
        const c = o.reduce((s, p) => [s[0] + p[0] / o.length, s[1] + p[1] / o.length], [0, 0]), key = c.map(v => Math.round(v / 1.5)).join() + Math.round(f.properties.render_min_height || 0);
        if (seen.has(key)) continue; seen.add(key);
        buildings.push({ o, holes: poly.slice(1).map(h => h.map(P).slice(0, -1)), c, h: f.properties.render_height || 5, b: f.properties.render_min_height || 0 });
      }
    }
    for (const f of get('transportation')) {
      const p = f.properties; if (p.brunnel === 'tunnel') continue;
      const w = ROAD[p.class], rail = p.class === 'rail' || p.class === 'transit';
      if (!w && !rail) continue;
      for (const l of lines(f.geometry)) { const pts = l.map(P); if (pts.length > 1 && near(pts)) roads.push({ pts, w: rail ? 3 : w, cls: p.class, rail, foot: !rail && p.class !== 'motorway' && p.class !== 'trunk', steps: p.subclass === 'steps' }); }
    }
    for (const sl of ['landcover', 'park', 'landuse']) for (const f of get(sl)) {
      const d = GREEN[sl === 'park' ? 'park' : f.properties.class]; if (!d) continue;
      for (const poly of rings(f.geometry)) greens.push({ poly: poly.map(r => r.map(P)), d });
    }
    for (const f of get('water')) if (f.properties.brunnel !== 'tunnel') for (const poly of rings(f.geometry)) waters.push(poly.map(r => r.map(P)));
    // 起伏：12mおきに高さを取り、少しならす
    const N = 71, H = new Float32Array(N * N), e0 = map.queryTerrainElevation([spot.lng, spot.lat]) || 0;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = -R + SIZE * i / (N - 1), z = -R + SIZE * j / (N - 1);
      H[j * N + i] = (map.queryTerrainElevation([spot.lng + x / mx, spot.lat - z / mz]) ?? e0) - e0;
    }
    const S = new Float32Array(H.length);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0, n = 0; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < N && y < N) { s += H[y * N + x]; n++; } } S[j * N + i] = s / n; }
    const ground = (x, z) => {
      const u = Math.min(N - 1.001, Math.max(0, (x + R) / SIZE * (N - 1))), v = Math.min(N - 1.001, Math.max(0, (z + R) / SIZE * (N - 1))), i = u | 0, j = v | 0, a = u - i, b = v - j, h = (x, y) => S[y * N + x];
      // 地面の三角形の分け方に合わせる
      return a + b <= 1 ? h(i, j) + (h(i + 1, j) - h(i, j)) * a + (h(i, j + 1) - h(i, j)) * b
        : h(i + 1, j + 1) + (h(i, j + 1) - h(i + 1, j + 1)) * (1 - a) + (h(i + 1, j) - h(i + 1, j + 1)) * (1 - b);
    };
    return { buildings, roads, greens, waters, ground, N, S, mx, mz };
  }

  // ---------- 地面の絵と、当たり判定の下絵 ----------
  const trace = (g, pts, k) => pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo']((p[0] + R) * k, (p[1] + R) * k));
  const fillPoly = (g, poly, k) => { g.beginPath(); poly.forEach(r => { trace(g, r, k); g.closePath(); }); g.fill('evenodd'); };
  const canvas = n => { const c = document.createElement('canvas'); c.width = c.height = n; return c; };
  function maskOf(D) {
    const n = SIZE, c = canvas(n), g = c.getContext('2d', { willReadFrequently: true });
    g.fillStyle = '#000'; g.fillRect(0, 0, n, n);
    for (const x of D.greens) { g.fillStyle = `rgb(0,${Math.round(x.d * 255)},0)`; fillPoly(g, x.poly, 1); }
    g.fillStyle = '#00f'; D.waters.forEach(p => fillPoly(g, p, 1));
    g.strokeStyle = '#000'; g.lineCap = g.lineJoin = 'round';
    for (const r of D.roads) { g.lineWidth = r.w + 2; g.beginPath(); trace(g, r.pts, 1); g.stroke(); }
    g.fillStyle = '#f00'; D.buildings.forEach(b => { if (b.b < 3) fillPoly(g, [b.o, ...b.holes], 1); });
    const px = g.getImageData(0, 0, n, n).data;
    return (x, z) => { const i = ((z + R) | 0) * n + ((x + R) | 0); return x > -R && z > -R && x < R && z < R ? [px[i * 4], px[i * 4 + 1], px[i * 4 + 2]] : [0, 0, 0]; };
  }
  async function groundArt(D, spot, small) {
    const n = small ? 2048 : 4096, k = n / SIZE, c = canvas(n), g = c.getContext('2d');
    g.fillStyle = '#8d8a80'; g.fillRect(0, 0, n, n);
    const Z = 18, w = 2 ** Z, tx = lng => (lng + 180) / 360 * w, ty = lat => { const s = Math.sin(lat * Math.PI / 180); return (.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * w; };
    const cx = tx(spot.lng), cy = ty(spot.lat), per = 40075016.7 * Math.cos(spot.lat * Math.PI / 180) / w, jobs = [];
    const span = R / per;
    for (let y = Math.floor(cy - span); y <= cy + span; y++) for (let x = Math.floor(cx - span); x <= cx + span; x++) jobs.push(new Promise(res => {
      const im = new Image(); im.crossOrigin = 'anonymous'; const done = () => res(); setTimeout(done, 7000);
      im.onload = () => { g.drawImage(im, ((x - cx) * per + R) * k, ((y - cy) * per + R) * k, per * k + 1, per * k + 1); done(); }; im.onerror = done;
      im.src = `https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/${Z}/${x}/${y}.jpg`;
    }));
    await Promise.all(jobs);
    g.fillStyle = 'rgba(150,146,134,.28)'; g.fillRect(0, 0, n, n);
    for (const x of D.greens) { g.fillStyle = `rgba(74,104,56,${.25 + x.d * .3})`; fillPoly(g, x.poly, k); }
    g.fillStyle = '#3d6f86'; D.waters.forEach(p => fillPoly(g, p, k));
    g.lineCap = g.lineJoin = 'round';
    const line = (r, lw, col, dash) => { g.strokeStyle = col; g.lineWidth = lw * k; g.setLineDash((dash || []).map(v => v * k)); g.beginPath(); trace(g, r.pts, k); g.stroke(); };
    const rs = [...D.roads].sort((a, b) => a.w - b.w);
    rs.forEach(r => { if (!r.rail && r.w > 4) line(r, r.w + 3, '#b9b3a6'); });
    rs.forEach(r => { r.rail ? (line(r, 3, '#77706a'), line(r, 1.5, '#4a4541', [.4, .8])) : line(r, r.w, r.w < 3 ? '#b7ab93' : r.w <= 5 ? '#86837e' : '#64646a'); });
    rs.forEach(r => { if (!r.rail && r.w >= 8) line(r, .18, '#f2efe6', [5, 5]); if (r.steps) line(r, r.w, '#d1c8b5', [.25, .25]); });
    // 近くで見たときの粒
    const d = canvas(256), dg = d.getContext('2d'), im = dg.createImageData(256, 256), q = rnd(5);
    for (let i = 0; i < im.data.length; i += 4) { const v = q() < .5 ? 0 : 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = q() * 26; }
    dg.putImageData(im, 0, 0); g.setLineDash([]); g.fillStyle = g.createPattern(d, 'repeat'); g.fillRect(0, 0, n, n);
    return c;
  }

  // ---------- 建物 ----------
  const area = o => { let a = 0; for (let i = 0; i < o.length; i++) { const p = o[i], q = o[(i + 1) % o.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; };
  const LOW = ['#6b4f3a', '#8a6b4d', '#d8ccb4', '#e6dfd0', '#a98d6b', '#59493d', '#cbbfa8', '#b7a68c'], MID = ['#cfc8bb', '#b8aea0', '#a7a29b', '#d9d1c2', '#9c8574', '#c4b9a6', '#8f9499'], HIGH = ['#9aa7b2', '#b9c1c6', '#7f8b97', '#cbd0d2', '#a69f95'], WOOD = ['#9a6b4c', '#a8694a', '#8a6248', '#b58460'], ROOF = ['#474c55', '#3b4048', '#5a5350', '#4e5a5e'];
  function buildCity(D, uni, shrine) {
    const pos = [], nor = [], col = [], win = [], idx = [], C = new T.Color();
    const v = (x, y, z, nx, ny, nz, c, a, b, s) => { pos.push(x, y, z); nor.push(nx, ny, nz); col.push(c.r, c.g, c.b); win.push(a, b, s); return pos.length / 3 - 1; };
    const q = rnd(11), pick = a => a[q() * a.length | 0];
    for (const b of D.buildings) {
      let o = b.o; if (area(o) < 0) o = [...o].reverse();
      const A = Math.abs(area(o)); if (A < 4) continue;
      const g = Math.min(...o.map(p => D.ground(p[0], p[1]))), top = Math.max(...o.map(p => D.ground(p[0], p[1])));
      const old = b.h <= 9 || (shrine && b.h <= 30 && Math.hypot(...b.c) < 130), hip = o.length === 4 && old && b.b < 1 && A < (shrine ? 1600 : 700), h = b.h + (hip ? 0 : q() * 1.2);
      const wall = C.set(pick(shrine && old && Math.hypot(...b.c) < 130 ? WOOD : b.h <= 9 ? LOW : b.h < 32 ? MID : HIGH)).clone(), roof = C.set(pick(hip ? ROOF : ['#8f8d88', '#a19d95', '#7c7f80'])).clone(), seed = q() * 90 + 1 + (old ? 100 : 0);
      const y0 = b.b > 0 ? g + b.b : g - 1, y1 = Math.max(g + h, top + 2.6);
      const walls = r => { let u = 0; for (let i = 0; i < r.length; i++) {
        const p = r[i], n = r[(i + 1) % r.length], dx = n[0] - p[0], dz = n[1] - p[1], L = Math.hypot(dx, dz); if (L < .05) continue;
        const nx = dz / L, nz = -dx / L, a = v(p[0], y0, p[1], nx, 0, nz, wall, u, y0 - g, seed), e = v(n[0], y0, n[1], nx, 0, nz, wall, u + L, y0 - g, seed), f = v(n[0], y1, n[1], nx, 0, nz, wall, u + L, y1 - g, seed), d = v(p[0], y1, p[1], nx, 0, nz, wall, u, y1 - g, seed);
        idx.push(a, d, e, e, d, f); u += L; } };
      walls(o); b.holes.forEach(r => walls(area(r) > 0 ? [...r].reverse() : r));
      if (hip) { // 四角い低い家は瓦屋根に
        const c = b.c, k = o.map(p => { const L = Math.hypot(p[0] - c[0], p[1] - c[1]); return [p[0] + (p[0] - c[0]) / L * .8, p[1] + (p[1] - c[1]) / L * .8]; });
        const l0 = Math.hypot(k[1][0] - k[0][0], k[1][1] - k[0][1]), l1 = Math.hypot(k[2][0] - k[1][0], k[2][1] - k[1][1]);
        if (l1 > l0) k.push(k.shift());
        const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], short = Math.min(l0, l1), long = Math.max(l0, l1), e1 = m(k[1], k[2]), e2 = m(k[3], k[0]), in_ = Math.min(.45, short * .5 / long), ry = y1 + Math.min(4, short * .27);
        const r1 = [e1[0] + (e2[0] - e1[0]) * in_, e1[1] + (e2[1] - e1[1]) * in_], r2 = [e2[0] + (e1[0] - e2[0]) * in_, e2[1] + (e1[1] - e2[1]) * in_], ey = y1 - .15;
        const face = pts => { const [a, b2, c2] = pts, ux = b2[0] - a[0], uy = b2[1] - a[1], uz = b2[2] - a[2], wx = c2[0] - a[0], wy = c2[1] - a[1], wz = c2[2] - a[2]; let n = [uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx]; const s = n[1] < 0 ? -1 : 1, L = Math.hypot(...n) || 1; n = n.map(t => t * s / L);
          const base = pts.map(p => v(p[0], p[1], p[2], ...n, roof, 0, 0, -1)); for (let i = 1; i < base.length - 1; i++) s > 0 ? idx.push(base[0], base[i], base[i + 1]) : idx.push(base[0], base[i + 1], base[i]); };
        const K = k.map(p => [p[0], ey, p[1]]), Q1 = [r1[0], ry, r1[1]], Q2 = [r2[0], ry, r2[1]];
        face([K[0], K[1], Q1, Q2]); face([K[1], K[2], Q1]); face([K[2], K[3], Q2, Q1]); face([K[3], K[0], Q2]);
      } else {
        let cap = o, yt = y1;
        if (old && b.b < 1 && A > 30) { // 四角くない低い建物は、まわりに瓦の庇をつける
          const off = d => o.map((p, i) => { const a = o[(i + o.length - 1) % o.length], c = o[(i + 1) % o.length], n1 = [p[1] - a[1], a[0] - p[0]], n2 = [c[1] - p[1], p[0] - c[0]], l1 = Math.hypot(...n1) || 1, l2 = Math.hypot(...n2) || 1, m = [n1[0] / l1 + n2[0] / l2, n1[1] / l1 + n2[1] / l2], l = Math.hypot(...m) || 1; return [p[0] + m[0] / l * d, p[1] + m[1] / l * d]; });
          const out = off(1), rise = Math.min(2.2, Math.sqrt(A) * .1), rin = off(-Math.min(1.6, Math.sqrt(A) * .09)), rc = C.set(pick(ROOF)).clone(); yt = y1 + rise; cap = rin; roof.copy(rc);
          for (let i = 0; i < o.length; i++) { const j = (i + 1) % o.length, dx = o[j][0] - o[i][0], dz = o[j][1] - o[i][1], L = Math.hypot(dx, dz) || 1, nx = dz / L * .6, nz = -dx / L * .6;
            const a = v(out[i][0], y1 - .2, out[i][1], nx, .8, nz, rc, 0, 0, -1), e = v(out[j][0], y1 - .2, out[j][1], nx, .8, nz, rc, 0, 0, -1), f = v(rin[j][0], yt, rin[j][1], nx, .8, nz, rc, 0, 0, -1), d = v(rin[i][0], yt, rin[i][1], nx, .8, nz, rc, 0, 0, -1); idx.push(a, d, e, e, d, f); }
        }
        const V = r => r.map(p => new T.Vector2(p[0], p[1])), flat = [cap, ...b.holes].flat(), tri = T.ShapeUtils.triangulateShape(V(cap), b.holes.map(V));
        const base = pos.length / 3; flat.forEach(p => v(p[0], yt, p[1], 0, 1, 0, roof, 0, 0, -1));
        tri.forEach(t => { const [a, e, f] = t.map(i => flat[i]); const up = (e[0] - a[0]) * (f[1] - a[1]) - (e[1] - a[1]) * (f[0] - a[0]); up < 0 ? idx.push(base + t[0], base + t[1], base + t[2]) : idx.push(base + t[0], base + t[2], base + t[1]); });
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); geo.setAttribute('color', new T.Float32BufferAttribute(col, 3)); geo.setAttribute('win', new T.Float32BufferAttribute(win, 3)); geo.setIndex(idx);
    const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
    mat.onBeforeCompile = s => {
      s.uniforms.uNight = uni.night;
      s.vertexShader = 'attribute vec3 win; varying vec3 vWin;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWin = win;');
      s.fragmentShader = 'uniform float uNight; varying vec3 vWin; float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }\n' + s.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          float lit = 0.0;
          if (vWin.z > 0.0) {
            vec2 c = vWin.xy / vec2(2.1, 3.1); vec2 id = floor(c), f = fract(c);
            float fw = clamp(max(fwidth(c.x), fwidth(c.y)) * 1.6, 0.0, 1.0), k = h1(id + floor(vWin.z * 7.0));
            float shop = step(vWin.y, 3.1), e = 0.02 + fw * .3;
            float old = step(100.0, vWin.z);
            vec2 lo = mix(mix(vec2(.2, .3), vec2(.06, .42), old), vec2(.07, .06), shop), hi = mix(mix(vec2(.8, .8), vec2(.94, .74), old), vec2(.93, .74), shop);
            float w = smoothstep(lo.x - e, lo.x + e, f.x) * smoothstep(hi.x + e, hi.x - e, f.x) * smoothstep(lo.y - e, lo.y + e, f.y) * smoothstep(hi.y + e, hi.y - e, f.y);
            w = mix(w, .36, smoothstep(.35, 1.0, fw)) * step(-.2, vWin.y);
            float bar = smoothstep(.3, .45, abs(fract(f.x * mix(5.0, 11.0, old)) - .5)) * (1.0 - smoothstep(.1, .4, fw));
            diffuseColor.rgb *= .9 + .1 * h1(id.yy);
            diffuseColor.rgb = mix(diffuseColor.rgb, mix(mix(vec3(.09, .13, .17), vec3(.32, .4, .46), k * .5), vec3(.30, .23, .16) * (.7 + k * .5), old), w * .82);
            diffuseColor.rgb *= 1.0 - w * bar * mix(.35, .75, old);
            diffuseColor.rgb *= mix(.72, 1.0, smoothstep(0.0, 1.6, vWin.y));
            float post = old * (1.0 - smoothstep(.03, .05, min(f.x, 1.0 - f.x))) * (1.0 - smoothstep(.1, .4, fw)); diffuseColor.rgb *= 1.0 - post * .45;
            lit = w * step(mix(.62, .3, shop), k) * (1.0 - bar * .3);
          }`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          totalEmissiveRadiance += lit * uNight * mix(vec3(1.0, .62, .28), vec3(1.0, .82, .58), fract(vWin.z * 3.7)) * .95;`);
    };
    const m = new T.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m;
  }

  // ---------- 道をたどって、立つ場所と看板の場所を決める ----------
  function approach(D, solid) {
    let best = null; const all = [];
    for (const r of D.roads) if (r.foot) for (let i = 1; i < r.pts.length; i++) {
      const a = r.pts[i - 1], b = r.pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / 3));
      for (let j = 0; j <= n; j++) { const p = [a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]; if (solid(p[0], p[1])) continue; const d = Math.hypot(p[0], p[1]); if (d < 220) all.push({ d, p, r, i }); }
    }
    all.sort((a, b) => a.d - b.d); best = all[0];
    if (!best) { // 道が無い場所（海辺・山の中など）
      let a = 0; while (a < 6.2 && solid(Math.sin(a) * 25, Math.cos(a) * 25)) a += .4;
      return { path: [[Math.sin(a) * 45, Math.cos(a) * 45], [Math.sin(a) * 6, Math.cos(a) * 6]], end: [0, 0] };
    }
    const clear = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])); for (let i = 1; i <= n; i++) if (solid(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return false; return true; };
    const grow = (best, dir) => { // 看板から道をさかのぼって60m
      let pts = dir < 0 ? best.r.pts.slice(0, best.i).reverse() : best.r.pts.slice(best.i), out = [best.p], len = 0, used = new Set([best.r]);
      for (let guard = 0; guard < 12; guard++) {
        for (const p of pts) { const q = out[out.length - 1], L = Math.hypot(p[0] - q[0], p[1] - q[1]); if (L < .01) continue; if (!clear(q, p)) return { out, len }; if (len + L >= 60) { const k = (60 - len) / L; out.push([q[0] + (p[0] - q[0]) * k, q[1] + (p[1] - q[1]) * k]); return { out, len: 60 }; } out.push(p); len += L; }
        const e = out[out.length - 1]; let nx = null;
        for (const r of D.roads) if (r.foot && !used.has(r)) { const s = r.pts[0], f = r.pts[r.pts.length - 1]; if (Math.hypot(s[0] - e[0], s[1] - e[1]) < 1.5) { nx = [r, r.pts]; break; } if (Math.hypot(f[0] - e[0], f[1] - e[1]) < 1.5) { nx = [r, [...r.pts].reverse()]; break; } }
        if (!nx) break; used.add(nx[0]); pts = nx[1];
      }
      return { out, len };
    };
    let g = null, tried = [];
    for (const c of all) {
      if (tried.length > 60) break; if (tried.some(t => Math.hypot(t[0] - c.p[0], t[1] - c.p[1]) < 5)) continue; tried.push(c.p);
      for (const d of [-1, 1]) { const x = grow(c, d); if (!g || x.len > g.len + 4) { g = x; best = c; } } if (g.len >= 32) break;
    }
    return { path: g.out.length > 1 ? g.out.reverse() : [[best.p[0] + 20, best.p[1] + 20], best.p], end: best.p };
  }

  // ---------- 看板・鳥居・人・木・灯り ----------
  const loadTex = (urls, fail) => new Promise(res => { const im = new Image(); im.crossOrigin = 'anonymous'; let i = 0; im.onload = () => { const t = new T.Texture(im); t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; res(t); }; im.onerror = () => ++i < urls.length ? im.src = urls[i] : res(fail || null); im.src = urls[0]; });
  function label(text, sub) {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 176; const g = c.getContext('2d');
    g.fillStyle = '#1a1714'; g.fillRect(0, 0, 1024, 176); g.textAlign = 'center'; g.fillStyle = '#f7f1e6';
    let s = 66; do g.font = `700 ${s}px "Noto Serif JP","Hiragino Mincho ProN",serif`; while (g.measureText(text).width > 960 && (s -= 4) > 24);
    g.fillText(text, 512, 84); g.fillStyle = '#d9b9a4'; g.font = '30px "Hiragino Sans","Noto Sans JP",sans-serif'; g.fillText(sub, 512, 142, 960);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  async function board(s, name, sub, w) {
    const g = new T.Group(), wood = new T.MeshLambertMaterial({ color: '#3a2a20' }), h = w * .64;
    const src = s.photo && s.photo.src, tx = src && await loadTex([src, src.replace('/960px-', '/330px-')]);
    const im = tx && tx.image, ar = im ? im.width / im.height : 1.5, pw = Math.min(w, h * ar), ph = pw / ar;
    const add = (geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
    const y = 1.5 + ph / 2 + w * .172;
    add(new T.BoxGeometry(pw + .3, ph + .3, .14), wood, 0, y, 0);
    if (tx) add(new T.PlaneGeometry(pw, ph), new T.MeshBasicMaterial({ map: tx, toneMapped: false }), 0, y, .08).castShadow = false;
    add(new T.PlaneGeometry(w, w * .172), new T.MeshBasicMaterial({ map: label(name, sub), toneMapped: false, side: T.DoubleSide }), 0, 1.4 + w * .086, .1).castShadow = false;
    for (const sx of [-1, 1]) add(new T.CylinderGeometry(.09, .11, y, 8), wood, sx * (Math.max(pw, w) / 2 + .12), y / 2, 0);
    return g;
  }
  function torii(w) {
    const g = new T.Group(), m = new T.MeshLambertMaterial({ color: '#c8402a' }), k = new T.MeshLambertMaterial({ color: '#24201e' }), h = w * .92;
    const add = (geo, mt, x, y) => { const o = new T.Mesh(geo, mt); o.position.set(x, y, 0); o.castShadow = true; g.add(o); };
    for (const s of [-1, 1]) { add(new T.CylinderGeometry(w * .038, w * .046, h, 14), m, s * w * .38, h / 2); add(new T.CylinderGeometry(w * .056, w * .06, h * .09, 14), k, s * w * .38, h * .045); }
    add(new T.BoxGeometry(w * .94, w * .055, w * .06), m, 0, h * .79); add(new T.BoxGeometry(w * 1.12, w * .06, w * .09), m, 0, h * .985); add(new T.BoxGeometry(w * 1.2, w * .035, w * .12), k, 0, h * 1.03); add(new T.BoxGeometry(w * .06, h * .16, w * .05), m, 0, h * .89);
    return g;
  }
  function people(D, solid, night) {
    const q = rnd(23), foot = D.roads.filter(r => r.foot && r.pts.some(p => Math.hypot(...p) < 220)), list = [];
    const len = r => r.pts.reduce((s, p, i) => i ? s + Math.hypot(p[0] - r.pts[i - 1][0], p[1] - r.pts[i - 1][1]) : 0, 0);
    const pool = foot.map(r => ({ r, L: len(r) })).filter(x => x.L > 12), tot = pool.reduce((s, x) => s + x.L, 0);
    for (let i = 0; i < Math.min(90, tot / 22); i++) { let t = q() * tot, x; for (x of pool) if ((t -= x.L) < 0) break; list.push({ ...x, s: q() * x.L, v: (.8 + q() * .6) * (q() < .5 ? -1 : 1), off: (q() - .5) * Math.max(.6, x.r.w - 1.2), h: .9 + q() * .16, ph: q() * 6 }); }
    const body = new T.InstancedMesh(new T.CapsuleGeometry(.21, .62, 3, 10), new T.MeshLambertMaterial(), Math.max(1, list.length)), head = new T.InstancedMesh(new T.SphereGeometry(.125, 10, 8), new T.MeshLambertMaterial(), Math.max(1, list.length)), leg = new T.InstancedMesh(new T.CylinderGeometry(.075, .06, .8, 6), new T.MeshLambertMaterial({ color: '#2a2b33' }), Math.max(1, list.length * 2));
    const C = new T.Color(), O = new T.Object3D();
    list.forEach((p, i) => { body.setColorAt(i, C.set(['#33405e', '#7a3b34', '#d8cdb8', '#3e4a42', '#8c7a63', '#20232c', '#b8553d', '#56677c'][q() * 8 | 0])); head.setColorAt(i, C.set(['#e3b796', '#2b211c', '#3a2c25', '#d9a985'][q() * 4 | 0])); });
    [body, head, leg].forEach(m => { m.castShadow = true; m.frustumCulled = false; m.count = m === leg ? list.length * 2 : list.length; });
    const step = (dt, t) => {
      list.forEach((p, i) => {
        p.s += p.v * dt; if (p.s < 0 || p.s > p.L) { p.v *= -1; p.s = Math.max(0, Math.min(p.L, p.s)); }
        let s = p.s, k = 1; const P = p.r.pts; for (; k < P.length - 1; k++) { const L = Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]); if (s <= L) break; s -= L; }
        const a = P[k - 1], b = P[k], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L; let x = a[0] + dx * s - dz * p.off, z = a[1] + dz * s + dx * p.off;
        if (solid(x, z)) { x = a[0] + dx * s; z = a[1] + dz * s; }
        const y = D.ground(x, z), sw = t * 7 * Math.abs(p.v) + p.ph, yaw = Math.atan2(dx * p.v, dz * p.v), bob = Math.abs(Math.sin(sw)) * .03;
        O.rotation.set(0, yaw, 0); O.scale.setScalar(p.h);
        O.position.set(x, y + (1.12 + bob) * p.h, z); O.updateMatrix(); body.setMatrixAt(i, O.matrix);
        O.position.y = y + (1.68 + bob) * p.h; O.updateMatrix(); head.setMatrixAt(i, O.matrix);
        for (const e of [0, 1]) { const w = Math.sin(sw + e * Math.PI) * .45, sx = (e ? .09 : -.09) * p.h; O.rotation.set(w, yaw, 0, 'YXZ'); O.position.set(x + Math.cos(yaw) * sx + Math.sin(yaw) * -w * .35, y + .4 * p.h, z - Math.sin(yaw) * sx + Math.cos(yaw) * -w * .35); O.updateMatrix(); leg.setMatrixAt(i * 2 + e, O.matrix); }
      });
      [body, head, leg].forEach(m => { m.instanceMatrix.needsUpdate = true; });
    };
    return { objs: [body, head, leg], step };
  }
  function trees(D, mask, season) {
    const q = rnd(31), at = [];
    for (let i = 0; i < 26000 && at.length < 1300; i++) { const a = q() * 6.283, r = Math.sqrt(q()) * (R - 10) * (i % 3 ? 1 : .45), x = Math.cos(a) * r, z = Math.sin(a) * r, g = mask(x, z); if (g[1] > 20 && q() * 255 < g[1] * .5) at.push([x, z]); }
    const tr = new T.InstancedMesh(new T.CylinderGeometry(.13, .22, 1, 6), new T.MeshLambertMaterial({ color: '#4b3a2d' }), Math.max(1, at.length));
    const geo = new T.IcosahedronGeometry(1, 2), gp = geo.attributes.position; // 丸い葉を少しでこぼこに
    for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), y = gp.getY(i), z = gp.getZ(i), k = 1 + .16 * Math.sin(x * 7 + y * 3) * Math.cos(z * 6 - y * 4); gp.setXYZ(i, x * k, y * k, z * k); } geo.computeVertexNormals();
    const lf = new T.InstancedMesh(geo, new T.MeshLambertMaterial(), Math.max(1, at.length * 2));
    const pal = { spring: ['#f3c6d0', '#f7d9df', '#6f9148', '#87a35a'], summer: ['#3f6b34', '#4f7d3c', '#35592e', '#5d8a45'], autumn: ['#c4502c', '#d98a32', '#b83a2a', '#6b7a3a'], winter: ['#4a6340', '#5a6e4b', '#7b705a', '#41583c'] }[season], C = new T.Color(), O = new T.Object3D();
    at.forEach(([x, z], i) => {
      const h = 4 + q() * 6, y = D.ground(x, z), w = h * (.24 + q() * .1), c = pal[q() * 4 | 0]; O.rotation.set(0, q() * 6, 0);
      O.position.set(x, y + h * .3, z); O.scale.set(1, h * .62, 1); O.updateMatrix(); tr.setMatrixAt(i, O.matrix);
      O.position.set(x, y + h * .7, z); O.scale.set(w, h * .3, w); O.updateMatrix(); lf.setMatrixAt(i * 2, O.matrix); lf.setColorAt(i * 2, C.set(c));
      O.position.set(x + w * .3, y + h * .9, z - w * .2); O.scale.set(w * .66, h * .2, w * .66); O.updateMatrix(); lf.setMatrixAt(i * 2 + 1, O.matrix); lf.setColorAt(i * 2 + 1, C.set(c).multiplyScalar(1.12));
    });
    tr.count = at.length; lf.count = at.length * 2;
    [tr, lf].forEach(m => { m.castShadow = true; m.frustumCulled = false; }); lf.receiveShadow = true; return [tr, lf];
  }
  const dot = (() => { let t; return () => { if (t) return t; const c = canvas(64), g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return t = new T.CanvasTexture(c); }; })();
  function lamps(D, solid, spot, end) {
    const posts = [], lan = [], festive = ['food', 'night', 'temple'].includes(spot.cats[0]) || spot.time === 'night';
    for (const r of D.roads) if (!r.rail && r.w >= 3) {
      let carry = 9; for (let i = 1; i < r.pts.length; i++) {
        const a = r.pts[i - 1], b = r.pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L;
        for (; carry < L; carry += 27) { const s = posts.length % 2 ? 1 : -1, x = a[0] + (b[0] - a[0]) * carry / L + nx * s * (r.w / 2 + .5), z = a[1] + (b[1] - a[1]) * carry / L + nz * s * (r.w / 2 + .5); if (Math.abs(x) < R && Math.abs(z) < R && !solid(x, z) && posts.length < 420) posts.push([x, z]); }
        carry -= L;
        if (festive && r.foot && r.w <= 8) for (let d = 2; d < L; d += 5) for (const s of [-1, 1]) { const x = a[0] + (b[0] - a[0]) * d / L + nx * s * (r.w / 2 + .15), z = a[1] + (b[1] - a[1]) * d / L + nz * s * (r.w / 2 + .15), e = Math.hypot(x - end[0], z - end[1]); if (e < 70 && e > 5 && lan.length < 70) lan.push([x, z]); }
      }
    }
    const O = new T.Object3D(), out = [], pole = new T.InstancedMesh(new T.CylinderGeometry(.05, .07, 4.6, 6), new T.MeshLambertMaterial({ color: '#3c3d40' }), Math.max(1, posts.length)); pole.count = posts.length; pole.frustumCulled = false;
    posts.forEach(([x, z], i) => { O.position.set(x, D.ground(x, z) + 2.3, z); O.scale.setScalar(1); O.updateMatrix(); pole.setMatrixAt(i, O.matrix); }); out.push(pole);
    const lm = new T.MeshLambertMaterial({ color: '#c7351f', emissive: '#ff3b14', emissiveIntensity: .15 });
    if (lan.length) { const g = new T.SphereGeometry(.2, 12, 10); g.scale(1, 1.3, 1); const m = new T.InstancedMesh(g, lm, lan.length), p2 = new T.InstancedMesh(new T.CylinderGeometry(.025, .025, 2.7, 5), new T.MeshLambertMaterial({ color: '#3a2a20' }), lan.length); m.frustumCulled = p2.frustumCulled = false; lan.forEach(([x, z], i) => { const y = D.ground(x, z); O.position.set(x, y + 2.35, z); O.updateMatrix(); m.setMatrixAt(i, O.matrix); O.position.y = y + 1.35; O.updateMatrix(); p2.setMatrixAt(i, O.matrix); }); out.push(m, p2); }
    const pts = (list, y, size, color) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(list.flatMap(([x, z]) => [x, D.ground(x, z) + y, z]), 3)); const m = new T.Points(g, new T.PointsMaterial({ map: dot(), size, color, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); m.frustumCulled = false; return m; };
    const glow = [pts(posts, 4.6, 5, '#ffcf8c'), pts(lan, 2.35, 2.2, '#ff5a2c')];
    // 足元の光だまり
    const pg = new T.PlaneGeometry(9, 9); pg.rotateX(-Math.PI / 2); const pool = new T.InstancedMesh(pg, new T.MeshBasicMaterial({ map: dot(), color: '#ffb45e', transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0, polygonOffset: true, polygonOffsetFactor: -4 }), Math.max(1, posts.length)); pool.count = posts.length; pool.frustumCulled = false;
    posts.forEach(([x, z], i) => { const e = 2, y = D.ground(x, z); O.position.set(x, y + .12, z); O.rotation.set(Math.atan2(D.ground(x, z + e) - D.ground(x, z - e), -2 * e) + Math.PI, 0, Math.atan2(D.ground(x + e, z) - D.ground(x - e, z), 2 * e)); O.updateMatrix(); pool.setMatrixAt(i, O.matrix); });
    return { objs: [...out, ...glow, pool], set: n => { glow[0].material.opacity = n * .95; glow[1].material.opacity = .12 + n * .8; pool.material.opacity = n * .42; lm.emissiveIntensity = .15 + n * 1.5; } };
  }
  function skyDome(uni) {
    const m = new T.Mesh(new T.SphereGeometry(1500, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: uni,
      vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 d; uniform vec3 top, hor, sunDir; uniform float night, gold, dull, time;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.98, 78.23, 37.7))) * 43758.55); }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i.xyx), h((i + vec2(1, 0)).xyx), f.x), mix(h((i + vec2(0, 1)).xyx), h((i + vec2(1, 1)).xyx), f.x), f.y); }
        void main(){ vec3 v = normalize(d); float y = max(v.y, 0.); vec3 c = mix(hor, top, pow(smoothstep(0., .62, y), .7)); float s = max(dot(v, sunDir), 0.);
          c += (1. - dull) * (vec3(1., .72, .42) * pow(s, 9.) * (.12 + gold * .5) + vec3(1., .93, .8) * smoothstep(.9993, .9997, s) * (1. - night) * 2.);
          if (v.y > .03) { vec2 p = v.xz / (v.y + .16) * 1.6 + time * .004; float k = n2(p) * .5 + n2(p * 2.3) * .3 + n2(p * 5.1) * .2; k = smoothstep(.5 - dull * .3, .8, k) * smoothstep(.03, .25, v.y); c = mix(c, mix(mix(vec3(1.), vec3(1., .66, .5), gold), hor * 1.1, max(night, dull * .8)), k * (.7 - night * .5)); }
          vec3 g = floor(v * 190.); float st = step(.9975, h(g)) * smoothstep(.75, .2, length(fract(v * 190.) - .5) * 1.6); c += st * night * (1. - dull) * smoothstep(.05, .4, v.y) * .9;
          gl_FragColor = vec4(c, 1.);
          #include <colorspace_fragment>
        }` }));
    m.frustumCulled = false; m.renderOrder = -1; return m;
  }
  function weatherFx() {
    const N = 2600, p = new Float32Array(N * 3), v = new Float32Array(N), q = rnd(3), g = new T.BufferGeometry(); for (let i = 0; i < N; i++) { p[i * 3] = q() * 50; p[i * 3 + 1] = q() * 22; p[i * 3 + 2] = q() * 50; v[i] = q(); }
    g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('r', new T.BufferAttribute(v, 1));
    const u = { cam: { value: new T.Vector3() }, time: { value: 0 }, kind: { value: 0 }, col: { value: new T.Color() }, px: { value: 1 }, lum: { value: 1 } };
    const m = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u,
      vertexShader: `attribute float r; uniform vec3 cam; uniform float time, kind, px; varying float vr, va;
        void main(){ vec3 q = position; float sp = kind < 1.5 ? 17. : kind < 2.5 ? 1.6 : 1.1, sw = kind < 1.5 ? 0. : 1.; q.y -= time * sp * (.7 + r * .6); q.x += sw * (sin(time * .8 + r * 40.) * 1.3 + time * .7) + (kind < 1.5 ? q.y * .06 : 0.); q.z += sw * cos(time * .6 + r * 27.) * 1.1;
          vec3 b = vec3(50., 22., 50.); q = mod(q - cam + b * .5, b) - b * .5 + cam; vec4 e = modelViewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * e; vr = r; float z = max(.6, -e.z); va = smoothstep(.6, 2., -e.z) * smoothstep(25., 14., -e.z); gl_PointSize = px * (kind < 1.5 ? 230. : kind < 2.5 ? 62. : 95.) / z; }`,
      fragmentShader: `uniform float kind, time, lum; uniform vec3 col; varying float vr, va;
        void main(){ if (kind < .5 || (kind > 2.5 && vr > .28)) discard; vec2 c = gl_PointCoord - .5; float a; if (kind < 1.5) a = smoothstep(.022, .0, abs(c.x + c.y * .05)) * smoothstep(.5, .1, abs(c.y)) * .45; else if (kind < 2.5) a = smoothstep(.5, .1, length(c)) * .9; else { float t = time * (1. + vr) * 1.7 + vr * 30.; c = mat2(cos(t), -sin(t), sin(t), cos(t)) * c; c.x *= 1.3 + sin(t * 1.3); a = smoothstep(.32, .26, length(c * vec2(1.5, 1.))); }
          a *= va; if (a < .01) discard; gl_FragColor = vec4(col * lum * (.85 + vr * .3), a); }` }));
    m.frustumCulled = false; return { m, u, set(k) { u.kind.value = { rain: 1, snow: 2, petals: 3, leaves: 4 }[k] || 0; u.col.value.set({ rain: '#cfe0ee', snow: '#ffffff', petals: '#f8c3d0', leaves: '#d8662c' }[k] || '#fff'); m.visible = !!u.kind.value; } };
  }

  // ---------- 開く ----------
  // o: { host, map, spot, name, sub, others:[{spot,name,sub}], season, minutes, date, weather, onProgress, wet }
  async function open(o) {
    close();
    const my = live = { dead: false, off: [] }, dead = () => my.dead;
    if (!T) T = await import(LIB);
    const small = matchMedia('(pointer: coarse)').matches || innerWidth < 700;
    o.onProgress && o.onProgress(.15);
    const D = await gather(o.map, o.spot); if (dead()) return null;
    o.onProgress && o.onProgress(.45);
    const mask = maskOf(D), solid = (x, z) => mask(x, z)[0] > 128;
    const art = await groundArt(D, o.spot, small); if (dead()) return null;
    o.onProgress && o.onProgress(.8);

    let ren; try { ren = new T.WebGLRenderer({ antialias: !small, powerPreference: 'high-performance' }); } catch (e) { throw new Error('webgl'); }
    my.ren = ren; const pr = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75); ren.setPixelRatio(pr);
    ren.shadowMap.enabled = !small; ren.shadowMap.type = T.PCFSoftShadowMap; ren.domElement.className = 'walk-canvas'; ren.domElement.tabIndex = 0;
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(68, 1, .1, 3200); sc.fog = new T.Fog('#fff', 60, R * 1.15); cam.rotation.order = 'YXZ';
    const night = { value: 0 }, uni = { top: { value: new T.Color() }, hor: { value: new T.Color() }, sunDir: { value: new T.Vector3() }, night, gold: { value: 0 }, dull: { value: 0 }, time: { value: 0 } };
    const dome = skyDome(uni), hemi = new T.HemisphereLight('#fff', '#777', 1), sunL = new T.DirectionalLight('#fff', 2); sunL.castShadow = true; sunL.shadow.mapSize.set(2048, 2048); Object.assign(sunL.shadow.camera, { left: -75, right: 75, top: 75, bottom: -75, near: 1, far: 420 }); sunL.shadow.bias = -.0006; sunL.shadow.normalBias = .12;
    sc.add(dome, hemi, sunL, sunL.target);
    const gg = new T.PlaneGeometry(SIZE, SIZE, D.N - 1, D.N - 1); gg.rotateX(-Math.PI / 2); for (let i = 0; i < D.S.length; i++) gg.attributes.position.setY(i, D.S[i]); gg.computeVertexNormals();
    const gt = new T.CanvasTexture(art); gt.colorSpace = T.SRGBColorSpace; gt.anisotropy = Math.min(16, ren.capabilities.getMaxAnisotropy());
    const land = new T.Mesh(gg, new T.MeshLambertMaterial({ map: gt })); land.receiveShadow = true; sc.add(land);
    // 昔の川や海だった所を、足元の青い水面として重ねる
    const px = (o.wet || []).map(f => f.geometry.coordinates.map(r => r.map(c => [(c[0] - o.spot.lng) * D.mx, -(c[1] - o.spot.lat) * D.mz]))).filter(p => { const xs = p[0].map(q => q[0]), zs = p[0].map(q => q[1]); return Math.min(...xs) < R && Math.max(...xs) > -R && Math.min(...zs) < R && Math.max(...zs) > -R; });
    let old = null;
    if (px.length) {
      const c = canvas(2048), g = c.getContext('2d'), k = 2048 / SIZE; g.fillStyle = 'rgba(36,128,205,.52)'; g.strokeStyle = 'rgba(225,244,255,.95)'; g.lineWidth = 1.2 * k; g.lineJoin = 'round';
      px.forEach(p => { fillPoly(g, p, k); g.beginPath(); p.forEach(r => { trace(g, r, k); g.closePath(); }); g.stroke(); });
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
      old = new T.Mesh(gg, new T.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); old.position.y = .04; old.visible = false; old.renderOrder = 1; sc.add(old);
    }
    // 端の先は霞ませた地面で続ける
    const far = new T.Mesh(new T.RingGeometry(R * .98, 1600, 48), new T.MeshLambertMaterial({ color: '#8b897c' })); far.rotation.x = -Math.PI / 2; far.position.y = Math.min(...D.S) - 1; sc.add(far);
    sc.add(buildCity(D, { night }, o.spot.cats[0] === 'temple'), ...trees(D, mask, o.season));
    const ap = approach(D, solid), ppl = people(D, solid), lmp = lamps(D, solid, o.spot, ap.end), fx = weatherFx(); sc.add(...ppl.objs, ...lmp.objs, fx.m); fx.u.px.value = pr;

    const end = ap.path[ap.path.length - 1], prev = ap.path.reduce((b, p) => Math.hypot(p[0] - end[0], p[1] - end[1]) > 7 ? p : b, ap.path[0]), dl = Math.hypot(prev[0] - end[0], prev[1] - end[1]) || 1, back = [(prev[0] - end[0]) / dl, (prev[1] - end[1]) / dl], yawB = Math.atan2(back[0], back[1]);
    // 道の幅に収まる大きさの看板にする
    const side = s => { let d = 0; while (d < 3.4 && !solid(end[0] + back[1] * s * d, end[1] - back[0] * s * d)) d += .2; return d; }, sl = side(1), sr = side(-1), bw = Math.max(3.2, Math.min(6.4, sl + sr - .8)), shift = Math.max(-1.5, Math.min(1.5, (sl - sr) / 2));
    const main = await board(o.spot, o.name, o.sub, bw); if (dead()) { ren.dispose(); return null; }
    main.position.set(end[0] + back[1] * shift, D.ground(...end), end[1] - back[0] * shift); main.rotation.y = yawB; sc.add(main);
    if (/神社|大社|神宮|稲荷|天満宮|八幡|東照宮|天神|明神|宮$/.test(o.spot.ja)) { const t = torii(8.5), x = end[0] + back[0] * 9, z = end[1] + back[1] * 9; t.position.set(x, D.ground(x, z) - .1, z); t.rotation.y = yawB; sc.add(t); }
    for (const n of o.others || []) { const x = (n.spot.lng - o.spot.lng) * D.mx, z = -(n.spot.lat - o.spot.lat) * D.mz; if (Math.hypot(x, z) < 40 || Math.abs(x) > R - 25 || Math.abs(z) > R - 25) continue;
      board(n.spot, n.name, n.sub, 4.4).then(b => { if (dead()) return; let px = x, pz = z, best = 1e9; for (const r of D.roads) if (r.foot) for (const p of r.pts) { const d = Math.hypot(p[0] - x, p[1] - z); if (d < best && d < 60) { best = d; px = p[0]; pz = p[1]; } } b.position.set(px, D.ground(px, pz), pz); b.userData.face = true; sc.add(b); (my.boards ||= []).push(b); }); }

    // 動き
    const me = { x: ap.path[0][0], z: ap.path[0][1], yaw: 0, pitch: .02, auto: true, seg: 1, walked: 0, bob: 0 }, keys = {}, pad = { x: 0, y: 0 };
    const look = (x, z) => Math.atan2(-(x - me.x), -(z - me.z)); me.yaw = look(...(ap.path[1] || end));
    const size = () => { const w = o.host.clientWidth, h = o.host.clientHeight; ren.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    o.host.appendChild(ren.domElement); size(); const ro = new ResizeObserver(size); ro.observe(o.host); my.off.push(() => ro.disconnect());
    const on = (t, e, f, op) => { t.addEventListener(e, f, op); my.off.push(() => t.removeEventListener(e, f, op)); };
    const MOVE = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', KeyD: 'r', ArrowLeft: 'tl', ArrowRight: 'tr', ShiftLeft: 'run', ShiftRight: 'run' };
    const typing = e => /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName);
    on(window, 'keydown', e => { const k = MOVE[e.code]; if (!k || typing(e) || e.metaKey || e.ctrlKey) return; e.preventDefault(); keys[k] = 1; if (k !== 'run') me.auto = false; });
    on(window, 'keyup', e => { const k = MOVE[e.code]; if (k) keys[k] = 0; }); on(window, 'blur', () => { for (const k in keys) keys[k] = 0; });
    let drag = null; const cv = ren.domElement;
    on(cv, 'pointerdown', e => { drag = [e.pointerId, e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); cv.focus({ preventScroll: true }); me.looking = true; });
    on(cv, 'pointermove', e => { if (!drag || drag[0] !== e.pointerId) return; me.yaw += (e.clientX - drag[1]) * .0036; me.pitch = Math.max(-1.1, Math.min(1.2, me.pitch + (e.clientY - drag[2]) * .003)); drag = [e.pointerId, e.clientX, e.clientY]; });
    for (const ev of ['pointerup', 'pointercancel']) on(cv, ev, () => { drag = null; });
    const stop = (x, z) => { const m = mask(x, z); return m[0] > 128 || m[2] > 128; }; // 建物と水には入れない
    const go = (dx, dz) => { const lim = R - 14, x = me.x + dx, z = me.z + dz, out = !stop(me.x, me.z); if (Math.abs(x) < lim && !(out && stop(x, me.z))) me.x = x; if (Math.abs(z) < lim && !(out && stop(me.x, z))) me.z = z; };

    let L = null;
    const api = {
      setTime(min, date, w) {
        L = light(min, date, o.spot.lat, o.spot.lng, w); night.value = smooth(.35, .95, L.night); uni.top.value.set(L.sky); uni.hor.value.set(L.hor); uni.gold.value = L.gold; uni.dull.value = L.dull; sc.fog.color.set(L.hor); sc.fog.near = L.dull ? 15 : 60; sc.fog.far = L.dull ? 260 : R * 1.15;
        const alt = Math.max(L.deg > -4 ? .12 : .9, L.alt), az = L.deg > -4 ? L.az : L.az + Math.PI; uni.sunDir.value.set(Math.sin(L.az) * Math.cos(L.alt), Math.sin(L.alt), -Math.cos(L.az) * Math.cos(L.alt)); my.dir = new T.Vector3(Math.sin(az) * Math.cos(alt), Math.sin(alt), -Math.cos(az) * Math.cos(alt));
        sunL.color.set(L.day > .15 ? World.mix('#fff6e8', '#ff9a55', L.gold) : '#9db4e8'); sunL.intensity = (L.day > .15 ? .4 + 2.6 * L.day : .5) * (L.dull ? .22 : 1); hemi.color.set(World.mix(L.sky, '#ffffff', .45 * L.day + .1)); hemi.groundColor.set(World.mix('#1c1f2c', '#a89a84', L.day)); hemi.intensity = 1.5 + 1.05 * L.day + (L.dull ? .5 * L.day : 0);
        lmp.set(night.value); fx.u.lum.value = .35 + .65 * L.day;
      },
      setWeather(k) { fx.set(k); }, hasOld: !!old, get old() { return !!old && old.visible; }, setOld(v) { if (old) old.visible = v; }, pad, get auto() { return me.auto; }, get distance() { return me.walked; },
      restart() { me.x = ap.path[0][0]; me.z = ap.path[0][1]; me.seg = 1; me.auto = true; me.looking = false; me.yaw = look(...(ap.path[1] || end)); me.pitch = .02; },
      stats: { buildings: D.buildings.length, roads: D.roads.length }, me, close
    };
    api.setTime(o.minutes, o.date, o.weather); api.setWeather(o.weather);
    let last = performance.now(), t = 0; const F = new T.Vector3();
    const frame = now => {
      if (dead()) return; my.raf = requestAnimationFrame(frame);
      const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt; const x0 = me.x, z0 = me.z;
      if (me.auto) {
        const p = ap.path[me.seg], rest = Math.hypot(end[0] - me.x, end[1] - me.z);
        if (!p || rest < (cam.aspect < 1 ? 14 : 7.5)) { me.auto = false; me.arrived = true; } else {
          const d = Math.hypot(p[0] - me.x, p[1] - me.z), s = 2.3 * dt; if (d <= s) { me.x = p[0]; me.z = p[1]; me.seg++; } else { me.x += (p[0] - me.x) / d * s; me.z += (p[1] - me.z) / d * s; }
          if (!me.looking) { const w = rest < 28 ? end : p, a = ((look(...w) - me.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI; me.yaw += a * Math.min(1, dt * 1.6); me.pitch += ((rest < 28 ? .16 : .03) - me.pitch) * dt; }
        }
      } else {
        me.yaw += ((keys.tl || 0) - (keys.tr || 0)) * dt * 1.7; const f = (keys.f || 0) - (keys.b || 0) - pad.y, s = (keys.r || 0) - (keys.l || 0) + pad.x, n = Math.hypot(f, s);
        if (n > .05) { const v = (keys.run ? 7.5 : 3.4) * dt * Math.min(1, n) / n, sn = Math.sin(me.yaw), cs = Math.cos(me.yaw); go((-sn * f + cs * s) * v, (-cs * f - sn * s) * v); }
      }
      if (Math.hypot(pad.x, pad.y) > .1) me.auto = false;
      const mv = Math.hypot(me.x - x0, me.z - z0); me.walked += mv; me.bob += mv; 
      cam.position.set(me.x, D.ground(me.x, me.z) + EYE + Math.sin(me.bob * 4) * .028, me.z); cam.rotation.set(me.pitch, me.yaw, 0);
      dome.position.copy(cam.position); uni.time.value = t; sunL.target.position.copy(cam.position); sunL.position.copy(cam.position).add(F.copy(my.dir).multiplyScalar(200)); fx.u.cam.value.copy(cam.position); fx.u.time.value = t;
      (my.boards || []).forEach(b => { b.rotation.y = Math.atan2(me.x - b.position.x, me.z - b.position.z); }); ppl.step(dt, t); ren.render(sc, cam);
    };
    my.sc = sc; my.raf = requestAnimationFrame(frame); o.onProgress && o.onProgress(1);
    return api;
  }
  function close() {
    if (!live) return; const l = live; live = null; l.dead = true; cancelAnimationFrame(l.raf); l.off.forEach(f => f());
    if (l.sc) l.sc.traverse(x => { x.geometry && x.geometry.dispose(); x.material && [].concat(x.material).forEach(m => { m.map && m.map !== dot() && m.map.dispose(); m.dispose(); }); });
    if (l.ren) { l.ren.domElement.remove(); l.ren.dispose(); l.ren.forceContextLoss(); }
  }
  return { open, close };
})();
