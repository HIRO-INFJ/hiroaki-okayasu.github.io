// 空からの3Dマップ（MapLibre GL）。航空写真=国土地理院、地形=Terrain Tiles、建物と道=OpenStreetMap（OpenFreeMap）
window.World = (() => {
  const GL = window.maplibregl;
  const JAPAN = [122, 20, 154, 46.2];
  let map = null, loaded = false, pins = [], route = [], token = 0, lastSky = '';
  const queue = [];
  const whenLoaded = fn => loaded ? fn() : queue.push(fn);

  let lang = 'ja';
  const nameOf = () => lang === 'ja' ? ['coalesce', ['get', 'name:ja'], ['get', 'name']] : ['coalesce', ['get', 'name:' + lang], ['get', 'name:latin'], ['get', 'name']];
  const text = size => ({ 'text-field': nameOf(), 'text-font': ['Noto Sans Bold'], 'text-size': size, 'text-padding': 8, 'text-max-width': 8 });
  const halo = { 'text-color': '#fff', 'text-halo-color': 'rgba(16,24,36,.85)', 'text-halo-width': 1.6 };
  const NAMES = ['n-station', 'n-place'];
  const showNames = on => map && whenLoaded(() => NAMES.forEach(l => map.setLayoutProperty(l, 'visibility', on ? 'visible' : 'none')));
  const setLang = l => { if (l === lang || !map) return; lang = l; whenLoaded(() => NAMES.forEach(n => map.setLayoutProperty(n, 'text-field', nameOf()))); };
  // 地形に貼った絵の使い回しを捨てて、色の変化を全体にそろえる
  const repaint = () => { const t = map.terrain, m = t && (t.tileManager || t.sourceCache); m && m.freeRtt && m.freeRtt(); map.triggerRepaint(); };

  // 入口の日本地図。index.html の日本の輪郭（Natural Earth）を緯度経度にもどして使う
  let outline = '';
  const japan = () => ({ type: 'FeatureCollection', features: outline.split('M').slice(1).map(s => { const r = s.replace(/Z/g, '').split('L').map(p => { const [x, y] = p.split(',').map(Number); return [x / 8.4746 + 122.6, 45.8 - y / 10.3455]; }); r.push(r[0]); return { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [r] } }; }) });
  const styleDef = () => ({
    version: 8,
    projection: { type: 'mercator' },
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      earth: { type: 'raster', tiles: ['https://tiles.openfreemap.org/natural_earth/ne2sr/{z}/{x}/{y}.png'], tileSize: 256, maxzoom: 6 },
      photo: { type: 'raster', tiles: ['https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg'], tileSize: 256, minzoom: 7, maxzoom: 18, bounds: JAPAN,
        attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院 全国最新写真（シームレス）</a>（Landsat8: GSI, TSIC, GEO Grid/AIST, courtesy USGS）' },
      dem: { type: 'raster-dem', encoding: 'terrarium', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], tileSize: 256, maxzoom: 14, bounds: JAPAN,
        attribution: '<a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">Terrain Tiles</a>' },
      osm: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' },
      japan: { type: 'geojson', data: japan() },
      wet: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } },
      route: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } }
    },
    layers: [
      { id: 'bg', type: 'background', paint: { 'background-color': ['interpolate', ['linear'], ['zoom'], 6, '#17405e', 8, '#3c4a3c'] } },
      { id: 'earth', type: 'raster', source: 'earth', minzoom: 6, paint: { 'raster-opacity': ['interpolate', ['linear'], ['zoom'], 6, 0, 7, 1, 7.5, 1, 9, 0], 'raster-hue-rotate': -62, 'raster-contrast': .25, 'raster-brightness-max-transition': { duration: 0 } } },
      // 低い倍率の海は地図の形で塗る（衛星画像の海には雲や継ぎ目がある）
      { id: 'photo', type: 'raster', source: 'photo', minzoom: 7, paint: { 'raster-opacity': ['interpolate', ['linear'], ['zoom'], 7, 0, 8.5, 1], 'raster-brightness-max-transition': { duration: 0 }, 'raster-saturation-transition': { duration: 0 }, 'raster-fade-duration': 200 } },
      { id: 'sea', type: 'fill', source: 'osm', 'source-layer': 'water', minzoom: 6, maxzoom: 11, paint: { 'fill-color': '#17405e', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 6, 0, 7, 1, 8.5, 1, 10.5, 0] } },
      { id: 'japan', type: 'fill', source: 'japan', maxzoom: 7.5, paint: { 'fill-color': '#4d7f69', 'fill-outline-color': '#a9cdb8', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 6.2, 1, 7.4, 0] } },
      // 夜は道の明かりが街の形を見せる
      { id: 'glow', type: 'line', source: 'osm', 'source-layer': 'transportation', minzoom: 9,
        filter: ['match', ['get', 'class'], ['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'minor'], true, false],
        layout: { 'line-cap': 'round' },
        paint: { 'line-color': ['match', ['get', 'class'], ['motorway', 'trunk', 'primary'], '#ffb866', '#ffdca6'], 'line-opacity': 0, 'line-opacity-transition': { duration: 0 },
          'line-blur': ['interpolate', ['linear'], ['zoom'], 10, 1, 17, 8],
          'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 10, 1, 14, 3, 18, 18] } },
      { id: 'wet', type: 'fill', source: 'wet', paint: { 'fill-color': '#1f7fd6', 'fill-opacity': .62 } },
      { id: 'wet-line', type: 'line', source: 'wet', paint: { 'line-color': '#e4f4ff', 'line-width': 1.5 } },
      { id: 'route-case', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 7, 'line-opacity': .9 } },
      { id: 'route', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['get', 'color'], 'line-width': 4 } },
      { id: 'buildings', type: 'fill-extrusion', source: 'osm', 'source-layer': 'building', minzoom: 14, filter: ['!', ['has', 'hide_3d']],
        paint: { 'fill-extrusion-color': '#e9e2d6', 'fill-extrusion-opacity': .93, 'fill-extrusion-vertical-gradient': true,
          'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
          'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 14, 0, 14.8, ['coalesce', ['get', 'render_height'], 5]] } },
      // 地名と駅名（計画の地図だけ。仮体験のあいだは隠す）
      { id: 'n-station', type: 'symbol', source: 'osm', 'source-layer': 'poi', minzoom: 13, filter: ['all', ['==', ['get', 'class'], 'railway'], ['has', 'name']], layout: { ...text(12), visibility: 'visible' }, paint: { ...halo, 'text-color': '#ffe3b0' } },
      { id: 'n-place', type: 'symbol', source: 'osm', 'source-layer': 'place', minzoom: 5, filter: ['match', ['get', 'class'], ['city', 'town', 'village', 'suburb', 'quarter', 'neighbourhood', 'island'], true, false],
        layout: { ...text(['match', ['get', 'class'], 'city', 16, 'town', 14, 12]), 'symbol-sort-key': ['coalesce', ['get', 'rank'], 20] }, paint: halo }
    ],
    sky: { 'sky-color': '#7fb2de', 'horizon-color': '#dfeaf2', 'fog-color': '#dfeaf2', 'fog-ground-blend': .7, 'horizon-fog-blend': .6, 'sky-horizon-blend': .7,
      'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, 1, 7, .6, 10, 0] }
  });

  function create(el, view) {
    outline = view.outline || '';
    if (!GL) return null;
    try {
      map = new GL.Map({ container: el, style: styleDef(), center: [view.center[1], view.center[0]], zoom: view.zoom, pitch: view.pitch || 0,
        maxPitch: 80, minZoom: 1.5, maxZoom: 19, attributionControl: false,
        localIdeographFontFamily: '"Hiragino Sans","Noto Sans JP",sans-serif' });
    } catch (e) { map = null; return null; }
    map.addControl(new GL.AttributionControl({ compact: true }), 'bottom-right');
    map.addControl(new GL.NavigationControl({ visualizePitch: true }), 'top-right');
    // スマホでは出典を ⓘ にたたむ（読み込むたびに開くので、しばらくは閉じ直す）
    const fold = () => { if (innerWidth <= 820) el.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'); };
    map.on('idle', fold); map.on('sourcedata', e => { if (e.sourceDataType === 'metadata') setTimeout(fold, 0); }); map.on('moveend', fold);
    map.on('style.load', () => {
      map.setTerrain({ source: 'dem', exaggeration: 1 });
      loaded = true; queue.splice(0).forEach(f => f());
    });
    for (const ev of ['mousedown', 'touchstart', 'wheel']) map.on(ev, () => { orbiting = false; });
    return map;
  }

  // ---------- 太陽 ----------
  const rad = Math.PI / 180;
  // 日本時間の分 → 太陽の高さと方角（ラジアン）。誤差は1度ほど
  function sun(min, date, lat, lng) {
    const d = date || new Date(), doy = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5);
    const g = 2 * Math.PI / 365 * (doy - 1), dec = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g);
    const eq = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g));
    const ha = ((min + eq + 4 * (lng - 135)) / 4 - 180) * rad, la = lat * rad;
    const alt = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha));
    const az = Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(la) - Math.tan(dec) * Math.cos(la)) + Math.PI; // 北から時計回り
    return { alt, az };
  }
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  // 太陽の高さ → 空と光の色。地図と街歩きの両方で使う
  function light(min, date, lat, lng, weather) {
    const s = sun(min, date, lat, lng), deg = s.alt / rad;
    const day = smooth(-7, 9, deg), gold = smooth(-8, 0, deg) * (1 - smooth(2, 11, deg)), dull = weather === 'rain' || weather === 'snow' ? 1 : 0;
    let sky = mix('#070d1f', '#4f94d2', day), hor = mix('#1b2440', '#d3e5f0', day);
    sky = mix(sky, '#5a6796', gold * .55); hor = mix(hor, '#ff9d5c', gold * .85);
    if (dull) { const g = mix('#141923', '#a9b3bb', day); sky = mix(sky, g, .85); hor = mix(hor, g, .8); }
    return { ...s, deg, day, night: 1 - day, gold: gold * (dull ? .2 : 1), sky, hor, dull };
  }
  function setTime(min, date, at, weather) {
    if (!map) return;
    const L = light(min, date, at[0], at[1], weather), key = [L.sky, L.hor, L.day.toFixed(2)].join();
    if (key === lastSky) return; lastSky = key;
    whenLoaded(() => {
      map.setSky({ 'sky-color': L.sky, 'horizon-color': L.hor, 'fog-color': L.hor, 'fog-ground-blend': L.dull ? .45 : .7, 'horizon-fog-blend': .6, 'sky-horizon-blend': .75,
        'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, 1, 7, .6, 10, 0] });
      const P = (l, k, v) => map.setPaintProperty(l, k, v);
      P('photo', 'raster-brightness-max', .42 + .58 * L.day - L.dull * .12 * L.day);
      P('photo', 'raster-saturation', -.45 * L.night - .35 * L.dull);
      P('earth', 'raster-brightness-max', .25 + .35 * L.day);
      P('glow', 'line-opacity', .95 * smooth(.35, .95, L.night));
      P('buildings', 'fill-extrusion-color', mix(mix('#4a4d5e', '#ece6dc', L.day), '#f2d2b4', L.gold * .5));
      map.setLight({ anchor: 'map', position: [1.4, (L.az / rad) % 360, clamp(90 - L.deg, 15, 82)], color: mix('#8fa4d6', mix('#ffffff', '#ffd9b8', L.gold), L.day), intensity: .22 + .33 * L.day });
      repaint();
    });
  }

  // ---------- ピンと線 ----------
  function setPins(list) {
    pins.forEach(m => m.remove()); pins = [];
    if (!map) return;
    for (const p of list) {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'wpin ' + (p.cls || ''); el.setAttribute('aria-label', p.label);
      if (p.below) el.dataset.below = 1;
      if (p.color) el.style.setProperty('--pc', p.color);
      el.innerHTML = '<i></i><b></b>'; el.firstChild.textContent = p.text; el.lastChild.textContent = p.label;
      el.addEventListener('click', e => { e.stopPropagation(); p.click && p.click(); });
      pins.push(new GL.Marker({ element: el, anchor: 'bottom', opacityWhenCovered: p.cls === 'region' ? '0' : '.35' }).setLngLat([p.lng, p.lat]).addTo(map));
    }
  }
  // lines: [{ color, pts: [[lat,lng],…] }]
  function setRoute(lines) {
    if (!map) return;
    route = lines.filter(l => l.pts.length > 1);
    whenLoaded(() => map.getSource('route').setData({ type: 'FeatureCollection', features: route.map(l => ({ type: 'Feature', properties: { color: l.color }, geometry: { type: 'LineString', coordinates: l.pts.map(p => [p[1], p[0]]) } })) }));
  }
  function fit(pts, opt = {}) {
    if (!map || !pts.length) return;
    token++; orbiting = false;
    const b = new GL.LngLatBounds(); pts.forEach(p => b.extend([p[1], p[0]]));
    map.fitBounds(b, { padding: opt.padding ?? 60, maxZoom: 14.5, pitch: opt.pitch ?? 45, bearing: opt.bearing ?? 0, duration: opt.duration ?? 1200 });
  }

  // ---------- カメラ ----------
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let orbiting = false;
  const heading = (a, b) => {
    const y = Math.sin((b.lng - a.lng) * rad) * Math.cos(b.lat * rad), x = Math.cos(a.lat * rad) * Math.sin(b.lat * rad) - Math.sin(a.lat * rad) * Math.cos(b.lat * rad) * Math.cos((b.lng - a.lng) * rad);
    return (Math.atan2(y, x) / rad + 360) % 360;
  };
  const STOP = { zoom: 16.4, pitch: 64 };
  function flyTo(p, o = {}) {
    if (!map) return Promise.resolve(false);
    const my = ++token; orbiting = false;
    const cam = { center: [p.lng, p.lat], zoom: STOP.zoom, pitch: STOP.pitch, bearing: map.getBearing(), ...o.cam };
    if (calm.matches) { map.jumpTo(cam); return Promise.resolve(true); }
    const ms = o.ms || 5200;
    map.flyTo({ ...cam, duration: ms, curve: 1.45, essential: true });
    return new Promise(res => {
      const end = () => {
        clearTimeout(tm); map.off('moveend', end); if (my !== token) return res(false);
        // 着いてから地面の高さが決まり、中心がずれることがある。そのぶんを寄せ直す
        const c = map.project([p.lng, p.lat]), m = map.project(map.getCenter());
        if (Math.hypot(c.x - m.x, c.y - m.y) < 6) return res(true);
        map.easeTo({ ...cam, bearing: map.getBearing(), duration: 900, essential: true }); setTimeout(() => res(my === token), 950);
      };
      const tm = setTimeout(end, ms + 1500); map.on('moveend', end);
    });
  }
  // 次の場所まで、進む方向を向いて低く飛ぶ
  function travel(a, b, ms, tick) {
    if (!map) return Promise.resolve(false);
    const my = ++token; orbiting = false;
    if (calm.matches) { map.jumpTo({ center: [b.lng, b.lat], ...STOP }); tick(1); return Promise.resolve(true); }
    const km = Math.hypot((b.lat - a.lat) * 111, (b.lng - a.lng) * 91), hd = heading(a, b), b0 = map.getBearing(), turn = ((hd - b0 + 540) % 360) - 180;
    const z0 = map.getZoom(), p0 = map.getPitch(), low = clamp(16.2 - Math.log2(1 + km * 1.3), 9.5, 16.2), t0 = performance.now(), c0 = map.getCenter();
    return new Promise(res => {
      const step = now => {
        if (my !== token) return res(false);
        const t = clamp((now - t0) / ms), k = t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, up = Math.sin(Math.PI * t) ** .8;
        const from = { lng: c0.lng + (a.lng - c0.lng) * smooth(0, .2, t), lat: c0.lat + (a.lat - c0.lat) * smooth(0, .2, t) };
        const base = z0 + (STOP.zoom - z0) * k;
        map.jumpTo({ center: [from.lng + (b.lng - from.lng) * k, from.lat + (b.lat - from.lat) * k], zoom: base + (Math.min(low, base) - base) * up,
          pitch: p0 + (STOP.pitch - p0) * k + 6 * up, bearing: b0 + turn * smooth(0, .35, t) });
        tick(k);
        t < 1 ? requestAnimationFrame(step) : res(true);
      };
      requestAnimationFrame(step);
    });
  }
  function orbit() {
    if (!map || calm.matches) return;
    const my = ++token; orbiting = true; let last = performance.now();
    const step = now => {
      if (my !== token || !orbiting) return;
      map.setBearing(map.getBearing() + Math.min(60, now - last) * .0032); last = now;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  // 昔の地図や写真を今の写真の上に重ねる。昔を見ているあいだは今の建物を隠す
  let oldKey = '';
  function setOld(l, opacity = 1) {
    if (!map) return;
    whenLoaded(() => {
      const key = l ? l.id : '';
      if (key !== oldKey) {
        if (oldKey) { map.removeLayer('old'); map.removeSource('old'); } oldKey = key;
        if (l) {
          map.addSource('old', { type: 'raster', tiles: [l.tiles], tileSize: 256, scheme: l.scheme || 'xyz', minzoom: l.minzoom, maxzoom: l.maxzoom, ...(l.attribution ? { attribution: l.attribution } : {}) });
          map.addLayer({ id: 'old', type: 'raster', source: 'old', paint: { 'raster-opacity': opacity, 'raster-opacity-transition': { duration: 0 } } }, 'glow');
        }
        map.setLayoutProperty('buildings', 'visibility', l ? 'none' : 'visible'); map.setLayoutProperty('glow', 'visibility', l ? 'none' : 'visible');
      }
      if (l) map.setPaintProperty('old', 'raster-opacity', opacity);
      repaint();
    });
  }
  const setWet = list => map && whenLoaded(() => { map.getSource('wet').setData({ type: 'FeatureCollection', features: list }); repaint(); });
  const stop = () => { token++; orbiting = false; map && map.stop(); };
  let mover = null;
  function setMover(p, text) {
    if (!map) return;
    if (!p) { mover && mover.remove(); mover = null; return; }
    if (!mover) { const el = document.createElement('div'); el.className = 'wmover'; mover = new GL.Marker({ element: el, anchor: 'center' }).setLngLat([p.lng, p.lat]).addTo(map); }
    mover.getElement().textContent = text; mover.setLngLat([p.lng, p.lat]);
  }

  return { create, setOld, setWet, showNames, setLang, get map() { return map; }, setPins, setRoute, fit, flyTo, travel, orbit, stop, setTime, setMover, light, smooth, mix, STOP };
})();
