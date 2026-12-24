// 仮体験：入口（日本を選ぶ）→ 空から着く → 話を読む・本物の写真の中を歩く → 次の場所へ移動 → 旅の終わり
window.Journey = (() => {
  const W = window.World, $ = (s, r = document) => r.querySelector(s);
  let seen = false, A = null, root = null, J = null, gateRegion = null, mode = '', run = 0, returnFocus = null;
  const tx = (k, v) => { const L = window.IMM_TEXT; let s = (L[A.lang()] || L.en)[k] ?? L.en[k]; if (v) s = s.replace(/\{(\w+)\}/g, (_, x) => v[x] ?? ''); return s; };
  const esc = s => A.esc(s);

  // ---------- 骨組み ----------
  function build() {
    root = document.createElement('div'); root.className = 'imm'; root.hidden = true;
    root.innerHTML = '<div class="imm-photo" hidden></div><div class="imm-shade"></div><div class="imm-ui"></div>';
    $('.app').appendChild(root);
    root.addEventListener('click', onClick);
    root.addEventListener('input', e => { if (e.target.matches('[data-clock]')) { J.min = +e.target.value; J.hand = true; applyTime(); } if (e.target.matches('[data-mix]')) { J.past.mix = +e.target.value; W.setOld(J.past.cur, J.past.mix); } });
    document.addEventListener('keydown', e => {
      if (!mode || document.querySelector('.overlay.on')) return;
      if (P && ['ArrowRight', 'ArrowUp', ' '].includes(e.key) && !(e.key === ' ' && e.target.closest('button, a'))) { e.preventDefault(); return step(1); }
      if (P && ['ArrowLeft', 'ArrowDown'].includes(e.key)) { e.preventDefault(); return step(-1); }
      if (e.key === 'Escape') { e.preventDefault(); if (P) closePhoto(); else if (mode === 'gate') { gateRegion ? showGate(null) : exit(); } else if (J && J.past) leavePast(); else exit(); }
    });
  }
  const ui = html => { $('.imm-ui').innerHTML = html; };
  function enter(m) {
    mode = m; root.hidden = false; root.dataset.mode = m;
    if (!document.querySelector('.app').classList.contains('immersed')) { returnFocus = document.activeElement; document.querySelector('.app').classList.add('immersed'); W.showNames(false); W.map && W.map.resize(); }
  }
  // どの画面からでも旅の計画へ。自分の旅程なら「わたしの旅」、モデルプランや地域を見ていたなら「モデルプラン」を開く
  function toPlanner() { const to = J ? (J.own ? 'trip' : J.from) : gateRegion ? (A.myDays().some(d => d.stops.length) ? 'trip' : 'plans') : ''; exit(); if (to) A.openTab(to); }
  const planBtn = () => `<button class="gate-plan" data-planner>${esc(tx('planner'))}</button>`;
  function exit() {
    run++; closePhoto(); clearPast(); W.stop(); W.setMover(null); mode = ''; J = null; root.hidden = true; ui('');
    document.querySelector('.app').classList.remove('immersed'); W.showNames(true); W.map && W.map.resize();
    const now = new Date(); W.setTime(11 * 60, now, A.center()); A.redraw();
    returnFocus && returnFocus.isConnected && returnFocus.focus({ preventScroll: true });
  }

  // ---------- 入口 ----------
  const HOME = [[127, 26], [146, 45.8]]; // 沖縄から北海道まで
  const langs = () => `<div class="gate-lang" role="group" aria-label="${esc(tx('p_language'))}">${A.langs().map(([k, n]) => `<button data-lang="${k}" lang="${k}" aria-pressed="${k === A.lang()}">${esc(n)}</button>`).join('')}</div>`;
  function cardOf(stops, start, title, kicker, data, own) {
    const ph = stops.map(A.byId).filter(s => s.photo)[0], sch = A.schedule(stops, start), end = sch[sch.length - 1].leave;
    return `<button class="day-card" ${data}>${ph ? `<img src="${esc(ph.photo.src.replace('/960px-', '/500px-'))}" data-alt="${esc(ph.photo.src)}" alt="" loading="lazy" onerror="this.onerror=null;this.src=this.dataset.alt">` : ''}<span>${esc(kicker)}</span><b>${esc(title)}</b><small>${own ? `${A.hm(start * 60)}–${A.hm(end)} · ` : ''}${esc(A.t('stopsN', { n: stops.length }))}</small></button>`;
  }
  function showGate(r) {
    run++; closePhoto(); gateRegion = r; enter('gate'); clearPast(); J = null; W.setMover(null); W.setRoute([]);
    const now = new Date(), min = now.getHours() * 60 + now.getMinutes();
    if (!r) {
      ui(langs() + `<div class="gate"><h1>${tx('gateT')}</h1><p>${esc(tx('gateS'))}</p><nav>${A.regions().map(x => `<button data-gate="${x.id}">${esc(x.name)}</button>`).join('')}</nav>${planBtn()}</div>`);
      W.setTime(11 * 60, now, [36, 138]);
      W.setPins(A.regions().filter(x => x.id !== 'other').map(x => ({ lat: x.center[0], lng: x.center[1], text: '', label: x.name, cls: 'region', below: x.id === 'osaka', click: () => showGate(x.id) })));
      const m = W.map; if (m) { W.stop(); const wide = innerWidth > 820; m.setPadding({ left: 0, top: 0, right: 0, bottom: 0 }); m.fitBounds(HOME, { padding: wide ? { left: Math.max(innerWidth * .4, 480), top: 70, right: 50, bottom: 40 } : { left: 24, top: innerHeight * .15, right: 24, bottom: Math.min(400, innerHeight * .47) }, pitch: 0, bearing: 0, duration: seen ? 1600 : 0 }); seen = true; }
      return;
    }
    A.useRegion(r);
    const R = A.regions().find(x => x.id === r), mine = A.myDays(), plans = A.plans();
    ui(langs() + `<div class="gate-days"><button class="txt" data-gate="">← ${esc(tx('back'))}</button><h2>${esc(tx('pickDay', { r: R.name }))}</h2><div class="day-row">${
      mine.map((d, i) => d.stops.length ? cardOf(d.stops, d.start, d.title, tx('myDays'), `data-myday="${d.i}"`, true) : '').join('')}${plans.map(p => cardOf(p.stops, p.start, p.title, p.kicker, `data-try="${p.id}"`)).join('')}</div>${planBtn()}</div>`);
    W.setPins([]); W.setTime(Math.min(17 * 60, Math.max(7 * 60, min)), now, R.center);
    if (W.map) { W.map.setPadding({ left: 0, top: 0, right: 0, bottom: 0 }); W.flyTo({ lat: R.center[0], lng: R.center[1] }, { ms: 4200, cam: { zoom: r === 'other' || r === 'okinawa' || r === 'hokkaido' ? 9.6 : 12.4, pitch: 58, bearing: 20 } }).then(ok => ok && mode === 'gate' && W.orbit()); }
  }

  // ---------- 旅を始める ----------
  // d: { stops, start, date, own（自分で組んだ旅程）, from（もどるタブ） }
  async function start(d) {
    if (!W.map) { A.toast(tx('noGL')); return; }
    closePhoto();
    const my = ++run, date = d.date || new Date(), sch = A.schedule(d.stops, d.start);
    J = { ...d, date, sch, i: 0, line: 0, min: Math.max(0, sch[0].arrive - 20) };
    // 写真の一覧を先に読む。着いたときのボタンの言葉（歩く・見る）が枚数で変わるため
    Promise.all([...new Set(sch.map(x => x.s.region || 'tokyo'))].map(loadPhotos)).then(() => { const b = J && $('.imm-ui [data-photo]', root); if (b) b.textContent = tx(walkable(J.sch[J.i]) ? 'walk' : 'look'); });
    enter('journey'); W.stop(); W.map.setPadding({ left: 0, top: 0, right: 0, bottom: 0 });
    W.setRoute([{ color: '#e2563a', pts: sch.map(x => [x.s.lat, x.s.lng]) }]); pins();
    await arrive(0, my, true);
  }
  function pins() { W.setPins(J.sch.map((x, i) => ({ lat: x.s.lat, lng: x.s.lng, text: i + 1, label: A.sp(x.id).name, cls: 'stop' + (i === J.i ? ' now' : ''), color: '#e2563a', click: () => jump(i) }))); }
  function applyTime() {
    const s = J.sch[J.i].s; W.setTime(J.min, J.date, [s.lat, s.lng]);
    const c = $('[data-hand]', root); if (c) c.textContent = A.hm(Math.round(J.min)); const r = $('[data-clock]', root); if (r && document.activeElement !== r) r.value = J.min;
  }
  const runClock = (from, to, k) => { J.min = from + (to - from) * k; applyTime(); };
  async function arrive(i, my, first) {
    J.i = i; J.line = 0; J.hand = false; const x = J.sch[i], from = J.min; hud('fly'); pins();
    if (first) {
      const t0 = performance.now(), id = setInterval(() => { if (my !== run) return clearInterval(id); const k = Math.min(1, (performance.now() - t0) / 5600); runClock(from, x.arrive, k); if (k === 1) clearInterval(id); }, 120);
      const ok = await W.flyTo(x.s, { ms: 5600, cam: { bearing: J.sch[1] ? 30 : W.map.getBearing() + 40 } }); if (!ok || my !== run) return;
    }
    J.min = x.arrive; applyTime(); hud('stay'); W.orbit();
  }
  async function goTo(i) {
    clearPast();
    const my = ++run, a = J.sch[J.i], b = J.sch[i], from = J.min; closePhoto();
    if (i !== J.i + 1) { J.min = b.arrive; J.i = i; return arrive(i, my, true); }
    const mv = b.mv || { min: 10, mode: 'walk' }, km = A.km(a.s, b.s); J.move = { to: b, ...mv }; hud('move');
    let last = 0; const ic = A.moveIcon(mv.mode);
    const ok = await W.travel(a.s, b.s, Math.min(13000, 5200 + km * 750), k => { W.setMover({ lat: a.s.lat + (b.s.lat - a.s.lat) * k, lng: a.s.lng + (b.s.lng - a.s.lng) * k }, ic); const n = performance.now(); if (n - last > 120 || k === 1) { last = n; runClock(from, b.arrive, k); } });
    W.setMover(null); if (!ok || my !== run) return;
    await arrive(i, my);
  }
  const jump = i => { if (J && !P && mode === 'journey' && (i !== J.i || J.past)) i === J.i ? leavePast() : goTo(i); };

  // ---------- 画面 ----------
  const story = id => { const s = A.sp(id), cut = t => (t || '').match(/[^。.!?！？]+[。.!?！？]+["”」）)]*\s*|[^。.!?！？]+$/g) || []; const out = [];
    for (const [k, t] of [['hInsider', s.insider], ['hHistory', s.history], ['hSeason', s.season], ['hTip', s.tip]]) { let b = ''; for (const p of cut(t)) { if (b && (b + p).length > (A.storyLang() === 'ja' ? 74 : 170)) { out.push([k, b.trim()]); b = ''; } b += p; } if (b.trim()) out.push([k, b.trim()]); } return out; };
  // 上の帯：左は旅の選びなおし（自分の旅程なら時刻も）、右はいつも「旅の計画をひらく」
  const tools = () => `<div class="tools3"><button class="other" data-gate="${esc(A.region())}">← ${esc(tx('other'))}</button>${J.own ? `<label class="clock"><b data-hand>${A.hm(Math.round(J.min))}</b><input type="range" min="240" max="1439" step="5" value="${J.min}" data-clock aria-label="${esc(tx('time'))}"></label>` : ''}</div>${planBtn()}`;
  const rail = () => J.sch.length < 2 ? '' : `<ol class="rail">${J.sch.map((x, i) => `<li class="${i === J.i ? 'now' : i < J.i ? 'past' : ''}"><button data-jump="${i}" ${i === J.i ? 'aria-current="step"' : ''}>${J.own ? `<time>${A.hm(x.arrive)}</time>` : ''}<span>${esc(A.sp(x.id).name)}</span></button></li>`).join('')}</ol>`;
  function hud(phase) {
    J.phase = phase; const x = J.sch[J.i], s = A.sp(x.id), nx = J.sch[J.i + 1];
    root.dataset.phase = phase;
    if (phase === 'move') { const to = A.sp(J.move.to.id); ui(tools() + rail() + `<div class="scn enroute"><p class="k">${A.moveIcon(J.move.mode)} ${esc(A.t('min', { n: J.move.min }))}</p><h2>${esc(tx('heading', { n: to.name }))}</h2></div>`); return; }
    if (phase === 'fly') { ui(tools() + rail() + `<div class="scn enroute"><p class="k">${esc(s.area)}</p><h2>${esc(s.name)}</h2></div>`); return; }
    const L = J.story = story(x.id);
    ui(tools() + rail() + `<div class="scn"><p class="k">${J.own ? esc(tx('arrive', { t: A.hm(x.arrive) })) + '　' : ''}${esc(s.area)}</p><h2>${esc(s.name)}</h2><div class="say"><div class="ln" aria-live="polite"></div><div class="pg"><button data-line="-1" aria-label="${esc(tx('prevLine'))}">←</button><span></span><button data-line="1" aria-label="${esc(tx('nextLine'))}">→</button></div></div>
      <p class="once" hidden></p><div class="acts">${x.s.photo ? `<button class="go" data-photo>${esc(tx(walkable(x) ? 'walk' : 'look'))}</button>` : ''}<button data-past>${esc(tx('p_old'))}</button><button data-next>${esc(nx ? tx('nextTo', { n: A.sp(nx.id).name }) : tx('finish'))}</button></div></div>`);
    showLine(0);
    // 昔、川や海だった所なら、着いた画面でもひとこと出す
    const my = run; Past.land(x.s).then(g => { const e = $('.once', root), t = my === run && mode === 'journey' && !J.past && wetLine(g); if (e && t) { e.textContent = t; e.hidden = false; } }).catch(() => {});
  }

  // ---------- 昔の姿 ----------
  const round = m => m < 100 ? Math.max(10, Math.round(m / 10) * 10) : Math.round(m / 50) * 50;
  const wetLine = g => Past.WET.has(g.at) ? tx('p_' + g.at) : g.near && g.near.m < 300 ? tx({ river: 'p_nRiver', sea: 'p_nSea', reclaim: 'p_nReclaim' }[g.near.kind], { m: round(g.near.m) }) : '';
  const pastName = l => l.kind === 'water' ? tx('p_water') : tx(l.kind === 'map' ? 'p_mapOf' : 'p_photoOf', { y: l.years });
  function clearPast() { if (J && J.past) J.past = null; root.classList.remove('past'); W.setOld(null); W.setWet([]); }
  async function openPast() {
    const my = ++run, x = J.sch[J.i], s = A.sp(x.id); W.stop(); J.past = { list: [], cur: null, mix: 1 }; root.classList.add('past'); root.dataset.phase = 'past';
    ui(tools() + rail() + `<div class="scn old"><h2>${esc(s.name)}</h2><div class="ages" role="group"></div><div class="legend"></div><div class="say"><div class="ln" aria-live="polite"></div><div class="pg"><button data-line="-1" aria-label="${esc(tx('prevLine'))}">←</button><span></span><button data-line="1" aria-label="${esc(tx('nextLine'))}">→</button></div></div><div class="acts"><button class="go" data-now>${esc(tx('p_now'))}</button>${x.s.photo ? `<button data-photo>${esc(tx(walkable(x) ? 'walk' : 'look'))}</button>` : ''}</div></div>`);
    J.line = 0; J.story = [['', tx('p_oldLoad')], ...history(x.id)]; showLine(0); J.min = Math.max(9 * 60, Math.min(15 * 60, J.min)); applyTime();
    W.flyTo(x.s, { ms: 1800, cam: { zoom: 15.1, pitch: 32, bearing: 0 } });
    Past.layers(x.s).then(list => { if (my !== run) return; J.past.list = list; pickAge((list.find(l => l.kind === 'map') || list[0]).id); });
    let g = null; try { g = await Past.land(x.s); } catch (e) { console.warn(e); } if (my !== run) return;
    J.past.wet = g ? g.wet : []; const t = g ? [g.at && tx('p_' + g.at), g.near && g.near.m < 500 && !Past.WET.has(g.at) && wetNear(g), g.meiji && tx('p_' + g.meiji)].filter(Boolean) : [];
    J.story[0] = [tx('p_landH'), t.length ? t.join(A.lang() === 'ja' ? '' : ' ') : tx('p_none'), t.length ? tx('p_note') : '']; showLine(0);
    if (J.past.cur && J.past.cur.kind === 'water') W.setWet(J.past.wet);
  }
  const wetNear = g => tx({ river: 'p_nRiver', sea: 'p_nSea', reclaim: 'p_nReclaim' }[g.near.kind], { m: round(g.near.m) });
  // 地名と土地の話 → この場所に関わる時代 → 街のほかの時代
  const history = id => { const n = A.landStory(id), e = A.eras(); return [...(n ? [[tx('p_nameH'), n]] : []), ...e.filter(z => z.spots.includes(id)), ...e.filter(z => !z.spots.includes(id))].map(z => Array.isArray(z) ? z : [`${tx('p_eraH')}　${z.when}`, z.text, '', z.title]); };
  function pickAge(id) {
    const P = J.past, sx = $('.ages', root).scrollLeft, l = P.list.find(z => z.id === id); P.cur = l; W.setOld(l, l.kind === 'water' ? .8 : P.mix); W.setWet(l.kind === 'water' ? P.wet || [] : []);
    $('.legend', root).innerHTML = `${l.kind === 'water' ? esc(tx('p_legend')) + '<br>' : ''}© ${l.kind === 'map' ? '<a href="https://ktgis.net/kjmapw/" target="_blank" rel="noopener">今昔マップ on the web</a>' : '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院</a>'}`;
    $('.ages', root).innerHTML = P.list.map(z => `<button data-age="${z.id}" aria-pressed="${z === l}">${esc(pastName(z))}</button>`).join('') + (l.kind === 'water' ? '' : `<label>${esc(tx('p_blend'))}<input type="range" min="0" max="1" step=".02" value="${P.mix}" data-mix></label>`); $('.ages', root).scrollLeft = sx;
  }
  function leavePast() { clearPast(); J.min = J.sch[J.i].arrive; backToSky(); }

  function showLine(d) {
    const L = J.story; if (!L || !L.length) { const e = $('.say', root); if (e) e.hidden = true; return; }
    J.line = Math.max(0, Math.min(L.length - 1, J.line + d)); const [k, s, note, title] = L[J.line];
    root.querySelectorAll('.ln').forEach(e => { e.innerHTML = `<small>${esc(J.past ? k : A.t(k))}</small>${title ? `<b>${esc(title)}</b>` : ''}<p>${esc(s)}</p>${note ? `<em>${esc(note)}</em>` : ''}`; });
    root.querySelectorAll('.pg span').forEach(e => { e.textContent = `${J.line + 1} / ${L.length}`; });
    root.querySelectorAll('[data-line="-1"]').forEach(b => { b.disabled = J.line === 0; }); root.querySelectorAll('[data-line="1"]').forEach(b => { b.disabled = J.line === L.length - 1; });
  }

  // ---------- 本物の写真の中を歩く ----------
  // photos/<地域>.js に、その場所で撮られた自由に使える写真（Wikimedia Commons）を、離れた所から近づく順に入れてある
  // 1枚 = [ファイル, 幅, 高さ, 撮影者, ライセンス, 撮影年]
  let P = null;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), loads = {};
  const loadPhotos = r => loads[r] = loads[r] || new Promise(ok => { const s = document.createElement('script'); s.src = `photos/${r}.js`; s.onload = ok; s.onerror = () => { delete loads[r]; ok(); }; document.head.appendChild(s); });
  const srcOf = (f, w, want) => { const n = f.split('/').pop(), z = [1920, 1280, 960].find(q => q <= want && q < w); return 'https://upload.wikimedia.org/wikipedia/commons/' + (z ? `thumb/${f}/${z}px-${n}` : f); };
  // 3枚以上ある場所だけ「写真の中を歩く」。少ない場所は「写真を見る」
  const walkable = x => ((window.WALKS || {})[x.id] || []).length > 2;
  async function openPhoto() {
    const J0 = J, i0 = J.i, x = J.sch[J.i], el = $('.imm-photo'), s = A.sp(x.id); W.stop();
    await loadPhotos(x.s.region || 'tokyo'); if (P || J !== J0 || J.i !== i0 || mode !== 'journey') return;
    let L = ((window.WALKS || {})[x.id] || []).map(q => ({ src: w => srcOf(q[0], q[1], w), by: q[3], lic: q[4], year: q[5], page: 'https://commons.wikimedia.org/wiki/File:' + q[0].split('/').pop() }));
    L.push({ src: w => x.s.photo.src.replace('/960px-', w > 1300 ? '/1920px-' : '/1280px-'), alt: x.s.photo.src, by: x.s.photo.by, lic: x.s.photo.lic, page: x.s.photo.page });   // 最後は、いつもの紹介写真に着く
    P = { L, i: -1, x: 0, story: story(x.id), walk: walkable(x) };
    el.innerHTML = `<div class="ph-stage"></div><div class="ph-foot"><div class="ph-txt"><h2>${esc(s.name)}</h2><div class="ln" aria-live="polite"></div></div>
      <div class="ph-nav"><button data-back aria-label="${esc(tx('stepBack'))}">←</button><button class="go" data-fwd>${esc(tx(P.walk ? 'stepFwd' : 'next'))} →</button><button class="go" data-next hidden>${esc(J.i + 1 < J.sch.length ? tx('nextTo', { n: A.sp(J.sch[J.i + 1].id).name }) : tx('finish'))}</button><span class="ph-n"></span><button data-auto aria-pressed="false">${esc(tx('auto'))}</button><button data-photoclose>${esc(tx('sky'))}</button><a href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${x.s.lat},${x.s.lng}" target="_blank" rel="noopener" title="${esc(tx('street_n'))}">${esc(tx('street'))} ↗</a></div><p class="cr"></p></div>${planBtn()}`;
    el.hidden = false; root.classList.add('walking'); drag($('.ph-stage', el)); step(1); $('[data-fwd]', el).focus({ preventScroll: true });
  }
  async function step(d) {
    const n = P && P.L.length; if (!P || (d < 0 && P.i <= 0)) return;
    if (P.i + d >= n) return stopAuto();
    const me = P, i = P.i = Math.max(0, P.i + d), q = P.L[i], el = $('.imm-photo'), stage = $('.ph-stage', el), im = new Image(), old = [...stage.children];
    me.want = i; el.classList.add('wait'); im.alt = A.sp(J.sch[J.i].id).name; im.draggable = false; im.src = q.src(innerWidth * Math.min(2, devicePixelRatio) > 1400 ? 1920 : 1280);
    if (q.alt) im.onerror = () => { im.onerror = null; im.src = q.alt; };
    try { await im.decode(); } catch (e) { if (q.alt) await new Promise(ok => { im.onload = im.onerror = ok; if (im.complete) ok(); }); if (!im.naturalWidth) { if (P === me && me.want === i && n > 1) { me.L.splice(i, 1); me.i = i - 1; step(1); } return; } }
    if (P !== me || me.want !== i) return; el.classList.remove('wait');
    const f = document.createElement('div'); f.className = 'ph-f ' + (!me.walk ? 'fade' : d < 0 ? 'rev' : 'fwd'); f.innerHTML = `<div class="ph-bg" style="background-image:url('${im.src.replace(/'/g, '%27')}')"></div>`; f.appendChild(im); stage.appendChild(f);
    old.forEach(o => { o.classList.add(!me.walk ? 'under' : d < 0 ? 'out-rev' : 'out'); setTimeout(() => o.remove(), calm.matches ? 350 : 950); }); me.x = 0; look();
    const t = me.story[i % Math.max(1, me.story.length)]; $('.ln', el).innerHTML = t ? `<small>${esc(A.t(t[0]))}</small><p>${esc(t[1])}</p>` : '';
    $('.ph-n', el).textContent = `${i + 1} / ${n}`; $('[data-back]', el).disabled = i === 0; const end = i === n - 1; $('[data-fwd]', el).hidden = end; $('.ph-nav [data-next]', el).hidden = !end; $('[data-back]', el).hidden = n < 2; $('[data-auto]', el).hidden = !me.walk; $('[data-auto]', el).disabled = end;
    $('.cr', el).innerHTML = `📷 ${q.year ? esc(tx('shot', { y: q.year })) + ' · ' : ''}${esc(q.by)} · ${A.lic(q.lic)} · <a href="${esc(q.page)}" target="_blank" rel="noopener">Wikimedia Commons</a>`;
    const nx = me.L[i + 1]; if (nx) new Image().src = nx.src(innerWidth * Math.min(2, devicePixelRatio) > 1400 ? 1920 : 1280);
  }
  // なぞる・マウスを動かすと左右を見回す（写真の、画面からはみ出した所まで見える）
  function look() { const im = $('.ph-f:last-child img', root); if (!im) return; const w = im.naturalWidth / im.naturalHeight, h = innerHeight, full = Math.max(innerWidth, h * w), over = (full * 1.06 - innerWidth) / 2; im.parentNode.style.setProperty('--x', `${-P.x * Math.max(18, over)}px`); }
  function drag(el) {
    let id = null, x0 = 0, from = 0, moved = 0;
    el.onpointerdown = e => { id = e.pointerId; x0 = e.clientX; from = P.x; moved = 0; el.setPointerCapture(id); };
    el.onpointermove = e => { if (e.pointerId === id) { const d = e.clientX - x0; moved = Math.max(moved, Math.abs(d)); P.x = Math.max(-1, Math.min(1, from - d / (innerWidth * .5))); look(); } else if (e.pointerType === 'mouse' && id === null) { P.x = (e.clientX / innerWidth - .5) * 2; look(); } };
    el.onpointerup = e => { if (e.pointerId === id) { id = null; if (moved < 8) step(e.clientX < innerWidth * .25 ? -1 : 1); } }; el.onpointercancel = () => { id = null; };
  }
  function stopAuto() { if (!P || !P.auto) return; clearInterval(P.auto); P.auto = 0; const b = $('[data-auto]', root); if (b) { b.setAttribute('aria-pressed', 'false'); b.textContent = tx('auto'); } }
  function toggleAuto(b) { if (P.auto) return stopAuto(); P.auto = setInterval(() => { if (!document.hidden) P.i + 1 >= P.L.length ? stopAuto() : step(1); }, 6500); b.setAttribute('aria-pressed', 'true'); b.textContent = tx('autoStop'); step(1); }
  function closePhoto() { if (!P) return; stopAuto(); P = null; const el = $('.imm-photo'); el.hidden = true; el.innerHTML = ''; el.classList.remove('wait'); root.classList.remove('walking'); if (mode === 'journey' && !J.past) W.orbit(); const b = $('[data-photo]', root); b && b.focus({ preventScroll: true }); }
  function backToSky() {
    const my = ++run, x = J.sch[J.i]; mode = 'journey'; root.dataset.mode = 'journey'; pins(); hud('stay'); applyTime();
    W.flyTo(x.s, { ms: 1800, cam: { bearing: 20 } }).then(ok => ok && my === run && W.orbit());
  }
  // ---------- 旅の終わり ----------
  function finish() {
    run++; closePhoto(); const S = J.sch, h = Math.max(1, Math.round((S[S.length - 1].leave - S[0].arrive) / 60)), k = S.reduce((n, x, i) => i ? n + A.km(S[i - 1].s, x.s) : 0, 0);
    root.dataset.phase = 'end';
    const sum = esc(tx('doneS', { n: S.length, k: k < 10 ? k.toFixed(1) : Math.round(k) }));
    ui(tools() + `<div class="end">${J.own ? `<h2>${esc(tx('doneT', { h }))}</h2><p>${sum}</p>` : `<h2>${sum}</h2>`}<div class="cards">${S.map(x => x.s.photo ? `<figure><img src="${esc(x.s.photo.src.replace('/960px-', '/330px-'))}" alt=""><figcaption>${J.own ? `<time>${A.hm(x.arrive)}</time> ` : ''}${esc(A.sp(x.id).name)}</figcaption></figure>` : '').join('')}</div>
      <div class="acts">${J.add ? `<button class="go" data-addday>${esc(tx('addDay'))}</button>` : ''}<button data-replay>${esc(tx('replay'))}</button></div></div>`);
    W.fit(S.map(x => [x.s.lat, x.s.lng]), { padding: Math.min(innerWidth, innerHeight) * .18, pitch: 50, bearing: 15, duration: 3000 }); J.min = Math.max(J.min, S[S.length - 1].leave); applyTime();
  }

  function onClick(e) {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset; e.stopPropagation();
    if (d.lang) return A.setLang(d.lang);
    if ('past' in d) return openPast();
    if ('now' in d) return leavePast();
    if (d.age) { pickAge(d.age); const f = root.querySelector(`[data-age="${d.age}"]`); f && f.focus({ preventScroll: true }); return; }
    if ('gate' in d) return showGate(d.gate || null);
    if ('planner' in d) return toPlanner();
    if (d.try) return start(A.planDay(d.try));
    if (d.myday) return start(A.myDay(+d.myday));
    if (d.jump) return jump(+d.jump);
    if (d.line) return showLine(+d.line);
    if ('photo' in d) return openPhoto();
    if ('photoclose' in d) return closePhoto();
    if ('fwd' in d) { stopAuto(); return step(1); }
    if ('back' in d) { stopAuto(); return step(-1); }
    if ('auto' in d) return toggleAuto(b);
    if ('next' in d) { if (P) closePhoto(); }
    if ('next' in d) return J.i + 1 < J.sch.length ? goTo(J.i + 1) : finish();
    if ('replay' in d) return start({ stops: J.stops, start: J.start, date: J.date, add: J.add, own: J.own, from: J.from });
    if ('addday' in d) { const add = J.add; exit(); add(); return; }
  }

  return { init(app) { A = app; build(); }, gate: () => showGate(null), start, text: tx, get open() { return !!mode; }, relabel() { if (mode === 'gate') showGate(gateRegion); } };
})();
