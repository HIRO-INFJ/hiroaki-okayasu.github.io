// 仮体験：入口（日本を選ぶ）→ 空から着く → 話を読む・写真に入る・街を歩く → 次の場所へ移動 → 旅の終わり
window.Journey = (() => {
  const W = window.World, $ = (s, r = document) => r.querySelector(s);
  let seen = false, A = null, root = null, J = null, gateRegion = null, mode = '', run = 0, walk = null, returnFocus = null;
  const pref = (() => { try { return { sound: true, voice: false, ...JSON.parse(localStorage.getItem('trip-3d') || '{}') }; } catch (e) { return { sound: true, voice: false }; } })();
  const savePref = () => localStorage.setItem('trip-3d', JSON.stringify(pref));
  const tx = (k, v) => { const L = window.IMM_TEXT; let s = (L[A.lang()] || L.en)[k] ?? L.en[k]; if (v) s = s.replace(/\{(\w+)\}/g, (_, x) => v[x] ?? ''); return s; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const esc = s => A.esc(s);

  // ---------- 音（その場で合成。ファイルは使わない） ----------
  const Sound = (() => {
    let c, out, wind, rain, windG, rainG;
    const init = () => {
      if (c) return c.resume();
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      c = new AC(); out = c.createGain(); out.gain.value = 0; out.connect(c.destination);
      const b = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), d = b.getChannelData(0); let p = 0; for (let i = 0; i < d.length; i++) { p = p * .97 + (Math.random() * 2 - 1) * .03; d[i] = p * 6; }
      const noise = (type, f, q) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; s.connect(fl).connect(g).connect(out); s.start(Math.random()); return [fl, g]; };
      [wind, windG] = noise('lowpass', 420, .6); [rain, rainG] = noise('highpass', 1800, .3);
      const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = .09; lg.gain.value = 160; lfo.connect(lg).connect(wind.frequency); lfo.start();
    };
    const ramp = (p, v, t = .8) => c && p.setTargetAtTime(v, c.currentTime, t);
    return {
      start() { if (pref.sound) { init(); if (c) ramp(out.gain, .5, .5); } },
      mute() { if (c) ramp(out.gain, 0, .1); },
      air(level, wet) { if (!c) return; ramp(windG.gain, level); ramp(rainG.gain, wet ? 2.2 : 0); },
      step() { if (!c || !pref.sound) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = 'triangle'; o.frequency.setValueAtTime(110 + Math.random() * 30, t); o.frequency.exponentialRampToValueAtTime(48, t + .07); g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .1); o.connect(g).connect(out); o.start(t); o.stop(t + .12); },
      bell(temple) { if (!c || !pref.sound) return; const t = c.currentTime + .1; (temple ? [[98, .3, 7], [197, .16, 5], [271, .09, 3.5], [402, .05, 2]] : [[880, .035, 1.4], [1320, .02, 1]]).forEach(([f, v, d]) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d); }); }
    };
  })();
  function speak(s) {
    if (!('speechSynthesis' in window)) return; speechSynthesis.cancel(); if (!pref.voice || !s) return;
    const u = new SpeechSynthesisUtterance(s); u.lang = { ja: 'ja-JP', en: 'en-US', fr: 'fr-FR', es: 'es-ES', de: 'de-DE', it: 'it-IT', ko: 'ko-KR' }[A.storyLang()] || 'en-US'; speechSynthesis.speak(u);
  }

  // ---------- 骨組み ----------
  function build() {
    root = document.createElement('div'); root.className = 'imm'; root.hidden = true;
    root.innerHTML = '<div class="imm-walk"></div><div class="imm-photo" hidden></div><div class="imm-shade"></div><div class="imm-ui"></div><div class="imm-load" hidden role="status"><p></p><i><b></b></i></div>';
    $('.app').appendChild(root);
    root.addEventListener('click', onClick);
    root.addEventListener('input', e => { if (e.target.matches('[data-clock]')) { J.min = +e.target.value; J.hand = true; applyTime(); } });
    root.addEventListener('change', e => { if (e.target.matches('[data-weather]')) { J.weather = e.target.value; applyTime(); walk && walk.setWeather(J.weather); } });
    document.addEventListener('keydown', e => {
      if (!mode || document.querySelector('.overlay.on')) return;
      if (e.key === 'Escape') { e.preventDefault(); if (!$('.imm-photo').hidden) closePhoto(); else if (walk || mode === 'loading') leaveWalk(); else if (mode === 'gate') { gateRegion ? showGate(null) : exit(); } else exit(); }
    });
  }
  const ui = html => { $('.imm-ui').innerHTML = html; };
  function enter(m) {
    mode = m; root.hidden = false; root.dataset.mode = m;
    if (!document.querySelector('.app').classList.contains('immersed')) { returnFocus = document.activeElement; document.querySelector('.app').classList.add('immersed'); W.showNames(false); W.map && W.map.resize(); }
  }
  function exit() {
    run++; Walk.close(); walk = null; closePhoto(); speak(''); Sound.mute(); W.stop(); W.setMover(null); mode = ''; J = null; root.hidden = true; ui('');
    document.querySelector('.app').classList.remove('immersed'); W.showNames(true); W.map && W.map.resize();
    const now = new Date(); W.setTime(11 * 60, now, A.center(), 'clear'); A.redraw();
    returnFocus && returnFocus.isConnected && returnFocus.focus({ preventScroll: true });
  }

  // ---------- 入口 ----------
  const HOME = { center: [137.6, 36.6], zoom: 4.6, pitch: 28, bearing: -8 };
  function cardOf(stops, start, title, kicker, data) {
    const ph = stops.map(A.byId).filter(s => s.photo)[0], sch = A.schedule(stops, start), end = sch[sch.length - 1].leave;
    return `<button class="day-card" ${data}>${ph ? `<img src="${esc(ph.photo.src.replace('/960px-', '/500px-'))}" data-alt="${esc(ph.photo.src)}" alt="" loading="lazy" onerror="this.onerror=null;this.src=this.dataset.alt">` : ''}<span>${esc(kicker)}</span><b>${esc(title)}</b><small>${A.hm(start * 60)}–${A.hm(end)} · ${esc(A.t('stopsN', { n: stops.length }))}</small></button>`;
  }
  function showGate(r) {
    run++; gateRegion = r; enter('gate'); J = null; W.setMover(null); W.setRoute([]);
    const now = new Date(), min = now.getHours() * 60 + now.getMinutes();
    if (!r) {
      ui(`<div class="gate"><h1>${tx('gateT')}</h1><p>${esc(tx('gateS'))}</p><nav>${A.regions().map(x => `<button data-gate="${x.id}">${esc(x.name)}</button>`).join('')}</nav></div><button class="gate-plan" data-exit>${esc(tx('planner'))}</button>`);
      W.setTime(11 * 60, now, [36, 138], 'clear');
      W.setPins(A.regions().filter(x => x.id !== 'other').map(x => ({ lat: x.center[0], lng: x.center[1], text: '', label: x.name, cls: 'region', click: () => showGate(x.id) })));
      const m = W.map; if (m) { W.stop(); const wide = innerWidth > 820; m.easeTo({ ...HOME, zoom: wide ? HOME.zoom : 3.9, padding: wide ? { left: innerWidth * .34, top: 0, right: 0, bottom: 0 } : { left: 0, top: 0, right: 0, bottom: innerHeight * .4 }, duration: seen ? 1600 : 0 }); seen = true; }
      return;
    }
    A.useRegion(r);
    const R = A.regions().find(x => x.id === r), mine = A.myDays(), plans = A.plans();
    ui(`<div class="gate-days"><button class="txt" data-gate="">← ${esc(tx('back'))}</button><h2>${esc(tx('pickDay', { r: R.name }))}</h2><div class="day-row">${
      mine.map((d, i) => d.stops.length ? cardOf(d.stops, d.start, d.title, tx('myDays'), `data-myday="${d.i}"`) : '').join('')}${plans.map(p => cardOf(p.stops, p.start, p.title, p.kicker, `data-try="${p.id}"`)).join('')}</div></div><button class="gate-plan" data-exit>${esc(tx('planner'))}</button>`);
    const pts = A.spots(); W.setPins([]); W.setTime(Math.min(17 * 60, Math.max(7 * 60, min)), now, R.center, 'clear');
    if (W.map) { W.map.setPadding({ left: 0, top: 0, right: 0, bottom: 0 }); W.flyTo({ lat: R.center[0], lng: R.center[1] }, { ms: 4200, cam: { zoom: r === 'other' || r === 'okinawa' || r === 'hokkaido' ? 9.6 : 12.4, pitch: 58, bearing: 20 } }).then(ok => ok && mode === 'gate' && W.orbit()); }
  }

  // ---------- 旅を始める ----------
  // d: { stops, start, date, planId, title }
  const seasonOf = d => { const m = (d || new Date()).getMonth() + 1; return m >= 3 && m <= 4 ? 'spring' : m >= 5 && m <= 9 ? 'summer' : m >= 10 && m <= 11 ? 'autumn' : 'winter'; };
  async function start(d) {
    if (!W.map) { A.toast(tx('noGL')); return; }
    const my = ++run, date = d.date || new Date(), sch = A.schedule(d.stops, d.start);
    J = { ...d, date, sch, i: 0, line: 0, min: Math.max(0, sch[0].arrive - 20), weather: seasonOf(date) === 'winter' && A.byId(d.stops[0]).region === 'hokkaido' ? 'snow' : 'clear' };
    enter('journey'); Sound.start(); W.stop(); W.map.setPadding({ left: 0, top: 0, right: 0, bottom: 0 });
    W.setRoute([{ color: '#e2563a', pts: sch.map(x => [x.s.lat, x.s.lng]) }]); pins();
    await arrive(0, my, true);
  }
  function pins() { W.setPins(J.sch.map((x, i) => ({ lat: x.s.lat, lng: x.s.lng, text: i + 1, label: A.sp(x.id).name, cls: 'stop' + (i === J.i ? ' now' : ''), color: '#e2563a', click: () => jump(i) }))); }
  function applyTime() {
    const s = J.sch[J.i].s; W.setTime(J.min, J.date, [s.lat, s.lng], J.weather); walk && walk.setTime(J.min, J.date, J.weather);
    Sound.air(walk ? .5 : .9, J.weather === 'rain');
    const c = $('[data-hand]', root); if (c) c.textContent = A.hm(Math.round(J.min)); const r = $('[data-clock]', root); if (r && document.activeElement !== r) r.value = J.min;
  }
  const runClock = (from, to, k) => { J.min = from + (to - from) * k; applyTime(); };
  async function arrive(i, my, first) {
    J.i = i; J.line = 0; J.hand = false; const x = J.sch[i], from = J.min; hud('fly'); pins();
    if (first) {
      const t0 = performance.now(), id = setInterval(() => { if (my !== run) return clearInterval(id); const k = Math.min(1, (performance.now() - t0) / 5600); runClock(from, x.arrive, k); if (k === 1) clearInterval(id); }, 120);
      const ok = await W.flyTo(x.s, { ms: 5600, cam: { bearing: J.sch[1] ? 30 : W.map.getBearing() + 40 } }); if (!ok || my !== run) return;
    }
    J.min = x.arrive; applyTime(); Sound.bell(x.s.cats[0] === 'temple'); hud('stay'); W.orbit();
  }
  async function goTo(i) {
    const my = ++run, a = J.sch[J.i], b = J.sch[i], from = J.min; closePhoto(); speak('');
    if (i !== J.i + 1) { J.min = b.arrive; J.i = i; return arrive(i, my, true); }
    const mv = b.mv || { min: 10, mode: 'walk' }, km = A.km(a.s, b.s); J.move = { to: b, ...mv }; hud('move');
    let last = 0; const ic = A.moveIcon(mv.mode);
    const ok = await W.travel(a.s, b.s, Math.min(13000, 5200 + km * 750), k => { W.setMover({ lat: a.s.lat + (b.s.lat - a.s.lat) * k, lng: a.s.lng + (b.s.lng - a.s.lng) * k }, ic); const n = performance.now(); if (n - last > 120 || k === 1) { last = n; runClock(from, b.arrive, k); } });
    W.setMover(null); if (!ok || my !== run) return;
    await arrive(i, my);
  }
  const jump = i => { if (J && !walk && mode === 'journey' && i !== J.i) goTo(i); };

  // ---------- 画面 ----------
  const story = id => { const s = A.sp(id), cut = t => (t || '').match(/[^。.!?！？]+[。.!?！？]+["”」）)]*\s*|[^。.!?！？]+$/g) || []; const out = [];
    for (const [k, t] of [['hInsider', s.insider], ['hHistory', s.history], ['hSeason', s.season], ['hTip', s.tip]]) { let b = ''; for (const p of cut(t)) { if (b && (b + p).length > (A.storyLang() === 'ja' ? 74 : 170)) { out.push([k, b.trim()]); b = ''; } b += p; } if (b.trim()) out.push([k, b.trim()]); } return out; };
  const tools = () => `<div class="tools3"><label class="clock"><b data-hand>${A.hm(Math.round(J.min))}</b><input type="range" min="240" max="1439" step="5" value="${J.min}" data-clock aria-label="${esc(tx('time'))}"></label>
    <select data-weather aria-label="${esc(tx('weather'))}">${['clear', 'rain', 'snow', 'petals', 'leaves'].filter(k => walk || !['petals', 'leaves'].includes(k) || J.weather === k).map(k => `<option value="${k}" ${J.weather === k ? 'selected' : ''}>${esc(tx('w_' + k))}</option>`).join('')}</select>
    <button data-pref="sound" aria-pressed="${pref.sound}">${esc(tx('sound'))} ${esc(tx(pref.sound ? 'on' : 'off'))}</button>${walk ? '' : `<button data-pref="voice" aria-pressed="${pref.voice}">${esc(tx('voice'))} ${esc(tx(pref.voice ? 'on' : 'off'))}</button>`}
    <button class="x" data-exit>${esc(tx('close'))}</button></div>`;
  const rail = () => J.sch.length < 2 ? '' : `<ol class="rail">${J.sch.map((x, i) => `<li class="${i === J.i ? 'now' : i < J.i ? 'past' : ''}"><button data-jump="${i}" ${i === J.i ? 'aria-current="step"' : ''}><time>${A.hm(x.arrive)}</time><span>${esc(A.sp(x.id).name)}</span></button></li>`).join('')}</ol>`;
  function hud(phase) {
    J.phase = phase; const x = J.sch[J.i], s = A.sp(x.id), nx = J.sch[J.i + 1];
    root.dataset.phase = phase;
    if (phase === 'move') { const to = A.sp(J.move.to.id); ui(tools() + rail() + `<div class="scn enroute"><p class="k">${A.moveIcon(J.move.mode)} ${esc(A.t('min', { n: J.move.min }))}</p><h2>${esc(tx('heading', { n: to.name }))}</h2></div>`); return; }
    if (phase === 'fly') { ui(tools() + rail() + `<div class="scn enroute"><p class="k">${esc(s.area)}</p><h2>${esc(s.name)}</h2></div>`); return; }
    const L = J.story = story(x.id);
    ui(tools() + rail() + `<div class="scn"><p class="k">${esc(tx('arrive', { t: A.hm(x.arrive) }))}　${esc(s.area)}</p><h2>${esc(s.name)}</h2><div class="say"><div class="ln" aria-live="polite"></div><div class="pg"><button data-line="-1" aria-label="${esc(tx('prevLine'))}">←</button><span></span><button data-line="1" aria-label="${esc(tx('nextLine'))}">→</button></div></div>
      <div class="acts"><button class="go" data-walk>${esc(tx('walk'))}</button>${x.s.photo ? `<button data-photo>${esc(tx('photo'))}</button>` : ''}<button data-next>${esc(nx ? tx('nextTo', { n: A.sp(nx.id).name }) : tx('finish'))}</button></div></div>`);
    showLine(0);
  }
  function showLine(d) {
    const L = J.story; if (!L || !L.length) { const e = $('.say', root); if (e) e.hidden = true; return; }
    J.line = Math.max(0, Math.min(L.length - 1, J.line + d)); const [k, s] = L[J.line];
    root.querySelectorAll('.ln').forEach(e => { e.innerHTML = `<small>${esc(A.t(k))}</small><p>${esc(s)}</p>`; });
    root.querySelectorAll('.pg span').forEach(e => { e.textContent = `${J.line + 1} / ${L.length}`; });
    root.querySelectorAll('[data-line="-1"]').forEach(b => { b.disabled = J.line === 0; }); root.querySelectorAll('[data-line="1"]').forEach(b => { b.disabled = J.line === L.length - 1; });
    speak(s);
  }

  // ---------- 写真の中へ ----------
  let photoRaf = 0;
  function openPhoto() {
    const x = J.sch[J.i], p = x.s.photo, el = $('.imm-photo'), big = p.src.replace('/960px-', '/1920px-');
    el.innerHTML = `<div class="ph-bg" style="background-image:url('${p.src.replace(/'/g, '%27')}')"></div><img alt="${esc(A.sp(x.id).name)}" src="${esc(p.src)}"><div class="ph-foot"><div class="say"><div class="ln"></div><div class="pg"><button data-line="-1" aria-label="${esc(tx('prevLine'))}">←</button><span></span><button data-line="1" aria-label="${esc(tx('nextLine'))}">→</button></div></div><div class="cr">${A.credit(x.s)}</div><button class="go" data-photoclose>${esc(tx('sky'))}</button></div>`;
    W.stop(); el.hidden = false; const im = $('img', el);
    if (big !== p.src) { const pre = new Image(); pre.onload = () => { if (im.isConnected) im.src = big; }; pre.src = big; }
    let mx = 0, my = 0, cx = 0, cy = 0; const t0 = performance.now(), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.onpointermove = e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; };
    const f = now => { cx += (mx - cx) * .05; cy += (my - cy) * .05; const t = (now - t0) / 1000, z = 1.06 + .16 * (1 - Math.exp(-t / 14)); im.style.transform = `perspective(1200px) translate3d(${-cx * 46}px,${-cy * 30}px,0) rotateY(${cx * 5}deg) rotateX(${-cy * 4}deg) scale(${z})`; photoRaf = requestAnimationFrame(f); };
    if (!calm) photoRaf = requestAnimationFrame(f);
    showLine(0); $('[data-photoclose]', el).focus({ preventScroll: true });
  }
  function closePhoto() { cancelAnimationFrame(photoRaf); const el = $('.imm-photo'); if (el && !el.hidden) { el.hidden = true; el.innerHTML = ''; if (mode === 'journey') W.orbit(); const b = $('[data-photo]', root); b && b.focus({ preventScroll: true }); } }

  // ---------- 街を歩く ----------
  async function openWalk() {
    const my = ++run, x = J.sch[J.i], s = A.sp(x.id), load = $('.imm-load'); W.stop(); speak(''); mode = 'loading';
    $('p', load).textContent = tx('loading'); $('b', load).style.width = '4%'; load.hidden = false; W.setPins([]);
    const near = A.allSpots().filter(o => o.id !== x.id && A.km(x.s, o) < .42).slice(0, 5).map(o => ({ spot: o, name: A.sp(o.id).name, sub: A.subName(o.id) }));
    try {
      const w = await Walk.open({ host: $('.imm-walk'), map: W.map, spot: x.s, name: s.name, sub: A.subName(x.id), others: near, season: J.weather === 'petals' ? 'spring' : J.weather === 'leaves' ? 'autumn' : seasonOf(J.date), minutes: J.min, date: J.date, weather: J.weather, onStep: Sound.step, onProgress: k => { $('b', load).style.width = Math.max(4, k * 100) + '%'; } });
      if (my !== run || !w) { load.hidden = true; return; }
      walk = w; mode = 'walk'; root.dataset.mode = 'walk'; Sound.air(.5, J.weather === 'rain');
      const touch = matchMedia('(pointer: coarse)').matches;
      ui(tools() + `<div class="scn small"><h2>${esc(s.name)}</h2><p class="hint">${esc(tx(touch ? 'touch' : 'keys'))}</p><div class="acts"><button class="go" data-sky>${esc(tx('sky'))}</button><button data-again>${esc(tx('again'))}</button><a href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${x.s.lat},${x.s.lng}" target="_blank" rel="noopener" title="${esc(tx('street_n'))}">${esc(tx('street'))} ↗</a></div><p class="note">${esc(tx('schematic'))}　© OpenStreetMap contributors・国土地理院</p></div>${touch ? '<div class="stick"><i></i></div>' : ''}`);
      if (touch) stick(); load.hidden = true; $('.walk-canvas', root).focus({ preventScroll: true });
    } catch (e) {
      console.error(e); if (my !== run) return; load.hidden = true; Walk.close(); walk = null; A.toast(tx('walkFail')); backToSky();
    }
  }
  function stick() {
    const el = $('.stick', root), k = $('i', el); let id = null;
    const mv = e => { if (e.pointerId !== id) return; const r = el.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R; const n = Math.hypot(x, y); if (n > 1) { x /= n; y /= n; } walk.pad.x = x; walk.pad.y = y; k.style.transform = `translate(${x * R * .6}px,${y * R * .6}px)`; };
    el.onpointerdown = e => { id = e.pointerId; el.setPointerCapture(id); mv(e); }; el.onpointermove = mv;
    el.onpointerup = el.onpointercancel = () => { id = null; if (walk) walk.pad.x = walk.pad.y = 0; k.style.transform = ''; };
  }
  function backToSky() {
    const my = ++run, x = J.sch[J.i]; mode = 'journey'; root.dataset.mode = 'journey'; pins(); hud('stay'); applyTime();
    W.flyTo(x.s, { ms: 1800, cam: { bearing: 20 } }).then(ok => ok && my === run && W.orbit());
  }
  function leaveWalk() { run++; Walk.close(); walk = null; $('.imm-load').hidden = true; if (J.weather === 'petals' || J.weather === 'leaves') J.weather = 'clear'; backToSky(); }

  // ---------- 旅の終わり ----------
  function finish() {
    run++; speak(''); closePhoto(); const S = J.sch, h = Math.max(1, Math.round((S[S.length - 1].leave - S[0].arrive) / 60)), k = S.reduce((n, x, i) => i ? n + A.km(S[i - 1].s, x.s) : 0, 0);
    root.dataset.phase = 'end';
    ui(`<div class="end"><h2>${esc(tx('doneT', { h }))}</h2><p>${esc(tx('doneS', { n: S.length, k: k < 10 ? k.toFixed(1) : Math.round(k) }))}</p><div class="cards">${S.map(x => x.s.photo ? `<figure><img src="${esc(x.s.photo.src.replace('/960px-', '/330px-'))}" alt=""><figcaption><time>${A.hm(x.arrive)}</time> ${esc(A.sp(x.id).name)}</figcaption></figure>` : '').join('')}</div>
      <div class="acts">${J.add ? `<button class="go" data-addday>${esc(tx('addDay'))}</button>` : ''}<button data-replay>${esc(tx('replay'))}</button><button data-gate="${esc(A.region())}">${esc(tx('other'))}</button><button data-exit>${esc(tx('planner'))}</button></div></div>`);
    W.fit(S.map(x => [x.s.lat, x.s.lng]), { padding: Math.min(innerWidth, innerHeight) * .18, pitch: 50, bearing: 15, duration: 3000 }); J.min = Math.max(J.min, S[S.length - 1].leave); applyTime();
  }

  function onClick(e) {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset; e.stopPropagation();
    if ('gate' in d) return showGate(d.gate || null);
    if ('exit' in d) return exit();
    if (d.try) return start(A.planDay(d.try));
    if (d.myday) return start(A.myDay(+d.myday));
    if (d.jump) return jump(+d.jump);
    if (d.line) return showLine(+d.line);
    if ('photo' in d) return openPhoto();
    if ('photoclose' in d) return closePhoto();
    if ('walk' in d) return openWalk();
    if ('sky' in d) return leaveWalk();
    if ('again' in d) { walk && walk.restart(); $('.walk-canvas', root).focus({ preventScroll: true }); return; }
    if ('next' in d) return J.i + 1 < J.sch.length ? goTo(J.i + 1) : finish();
    if ('replay' in d) return start({ stops: J.stops, start: J.start, date: J.date, add: J.add });
    if ('addday' in d) { const add = J.add; exit(); add(); return; }
    if (d.pref) { pref[d.pref] = !pref[d.pref]; savePref(); b.setAttribute('aria-pressed', pref[d.pref]); b.textContent = tx(d.pref) + ' ' + tx(pref[d.pref] ? 'on' : 'off'); if (d.pref === 'sound') pref.sound ? (Sound.start(), applyTime()) : Sound.mute(); else pref.voice && J.story ? showLine(0) : speak(''); }
  }

  return { init(app) { A = app; build(); }, gate: () => showGate(null), start, text: tx, get open() { return !!mode; }, relabel() { if (mode === 'gate') showGate(gateRegion); }, get walk() { return walk; } };
})();
