// Getting around and the order of the day.
// Route.load(region) reads transit/<region>.js (built by transit/build.py). Times are estimates: no timetables, so
// waiting is an average and the real train or bus should be checked in Google Maps.
// line types: 0 train 1 subway 2 tram/monorail 3 cable car 4 bus 5 limited express 6 Shinkansen
(() => {
  const G = {}, loading = {}, cache = {};
  const WAIT = [6, 4, 6, 10, 9, 18, 18], PEN = [5, 5, 6, 8, 8, 16, 24], RURAL = { hokkaido: 1, okinawa: 1, other: 1 };
  const JAM = { tokyo: 1.5, osaka: 1.5, kyoto: 1.5, fukuoka: 1.25 };
  const km = (a, b) => { const y = (a.lat - b.lat) * 111.2, x = (a.lng - b.lng) * 111.2 * Math.cos((a.lat + b.lat) / 2 * Math.PI / 180); return Math.hypot(x, y); };
  const walkMin = d => d * 1.25 / 4.6 * 60;
  const ride = (k, d) => { d *= 1.15;
    return k === 0 ? d / (d > 3 ? 80 : 60) * 60 + 1 : k === 1 ? d / 50 * 60 + .8 : k === 2 ? d / 28 * 60 + .7 : k === 3 ? d / 12 * 60 + 2
      : k === 4 ? d / (d > 3 ? 40 : 21) * 60 + .4 : k === 5 ? d / 90 * 60 + 1.5 : d / 190 * 60 + 3; };

  function load(r, base = '') {
    return loading[r] = loading[r] || new Promise(ok => {
      const done = () => { try { G[r] = graph(r, window.TRANSIT[r]); cache[r] = {}; ok(true); } catch (e) { delete loading[r]; ok(false); } };
      if (window.TRANSIT && window.TRANSIT[r]) return done();
      const s = document.createElement('script'); s.src = `${base}transit/${r}.js`; s.onload = done; s.onerror = () => { delete loading[r]; ok(false); };
      document.head.appendChild(s);
    });
  }

  function graph(r, T) {
    const st = T.st.map(q => ({ ja: q[0], en: q[1] || q[0], lat: T.o[0] + q[2] / 1e4, lng: T.o[1] + q[3] / 1e4, bus: q[4] }));
    const N = st.length, adj = st.map(() => []), own = st.map((_, i) => i), line = st.map(() => -1);
    const edge = (a, b, c, m) => adj[a].push([b, c, m]);   // c = felt cost, m = real minutes
    T.wk.forEach(([a, b, m]) => { edge(a, b, m * 1.15, m); edge(b, a, m * 1.15, m); });
    T.rt.forEach(([k, , , ids], ri) => {
      const w = k === 4 && RURAL[r] ? 18 : WAIT[k]; let prev = -1;
      ids.forEach((s, i) => {
        const n = adj.length; adj.push([]); own.push(s); line.push(ri);
        edge(s, n, w + PEN[k] + (/直通/.test(T.rt[ri][1]) ? .8 : 0), w); edge(n, s, 1, k === 4 ? 0 : 1);
        if (i) { const m = ride(k, km(st[ids[i - 1]], st[s])); edge(prev, n, m, m); edge(n, prev, m, m); }
        prev = n;
      });
    });
    const car = {}; T.car.ids.forEach((id, i) => car[id] = i);
    return { r, st, N, adj, own, line, rt: T.rt, car, cm: T.car.m };
  }

  // stations and stops you can reach on foot; a taxi to the nearest station where there is nothing close
  function access(g, p) {
    const L = [], rail = [];
    g.st.forEach((s, i) => { const d = km(p, s); if (d < (s.bus ? 1.1 : 1.9)) { const m = walkMin(d); L.push([i, m * 1.15, m, 'walk']); } if (!s.bus && d < 60) rail.push([d, i]); });
    if (!L.some(x => !g.st[x[0]].bus)) rail.sort((a, b) => a[0] - b[0]).slice(0, 3).forEach(([d, i]) => { const m = 8 + d * 1.35 / 32 * 60; L.push([i, m * 2.2 + 30, m, 'taxi']); });
    return L;
  }

  // Dijkstra from one place, with a small binary heap
  function from(g, p) {
    const n = g.adj.length, D = new Float64Array(n).fill(Infinity), P = new Int32Array(n).fill(-1), M = new Float64Array(n), A = {}, h = [];
    const push = x => { let i = h.push(x) - 1; while (i) { const q = (i - 1) >> 1; if (h[q][0] <= h[i][0]) break; [h[q], h[i]] = [h[i], h[q]]; i = q; } };
    const pop = () => { const t = h[0], l = h.pop(); if (h.length) { h[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= h.length) break; if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++; if (h[i][0] <= h[c][0]) break; [h[i], h[c]] = [h[c], h[i]]; i = c; } } return t; };
    for (const [i, c, m, how] of access(g, p)) if (c < D[i]) { D[i] = c; M[i] = m; A[i] = how; push([c, i]); }
    while (h.length) { const [d, u] = pop(); if (d > D[u]) continue; for (const [v, c, m] of g.adj[u]) if (d + c < D[v]) { D[v] = d + c; P[v] = u; M[v] = m; push([D[v], v]); } }
    return { D, P, M, A };
  }

  const key = p => p.id || `${p.lat},${p.lng}`;
  const R5 = m => Math.max(5, Math.round(m / 5) * 5);
  const seaLeg = d => d < 45 ? { min: R5(45 + d * 2), mode: 'sea', legs: [{ k: 'ferry' }] } : { min: R5(150 + d * .12), mode: 'sea', legs: [{ k: 'plane' }] };

  function leg(r, a, b, mode) {
    const g = G[r], d = km(a, b);
    if (d < .05) return { min: 0, felt: 0, mode: '', legs: [] };
    if (!g) return null;
    const c = cache[r], K = mode + key(a) + '>' + key(b);
    return c[K] || (c[K] = mode === 'car' ? drive(g, a, b, d) : transit(g, a, b, d));
  }
  const isSea = (g, a, b) => { const i = g.car[a.id], j = g.car[b.id]; return i != null && j != null && g.cm[i][j] == null; };
  const onFoot = d => { const m = walkMin(d); return { min: R5(m), felt: m + Math.max(0, m - 15) * .9, mode: 'walk', legs: [{ k: 'walk', min: Math.round(m) }] }; };
  function drive(g, a, b, d) {
    if (isSea(g, a, b)) { const s = seaLeg(d); return { ...s, felt: s.min }; }
    if (walkMin(d) <= 12) return onFoot(d);
    const i = g.car[a.id], j = g.car[b.id], jam = JAM[g.r] || 1.15;
    const road = i != null && j != null ? g.cm[i][j] : d * 1.35 / (d > 25 ? 60 : 32) * 60, m = road * jam;
    const min = R5(m + 8); return { min, felt: min, mode: 'car', legs: [{ k: 'car', min: Math.max(1, Math.round(m)) }, { k: 'park', min: 8 }] };
  }
  function transit(g, a, b, d) {
    if (isSea(g, a, b)) { const s = seaLeg(d); return { ...s, felt: s.min }; }
    const w = onFoot(d); if (w.legs[0].min <= 14) return w;
    const S = cache[g.r]['#' + key(a)] || (cache[g.r]['#' + key(a)] = from(g, a));
    let best = Infinity, end = null;
    for (const x of access(g, b)) { const c = S.D[x[0]] + x[1]; if (c < best) { best = c; end = x; } }
    const cab = 8 + d * 1.35 / 32 * 60 * (JAM[g.r] || 1.1);
    if (w.legs[0].min <= 45 && w.felt <= best) return w;
    const hard = x => { x.hard = x.legs.some(l => l.k === 'taxi' && l.min > 35); return x; };   // awkward without a car
    // a taxi all the way only where no line helps, or for a short ride that saves a lot of time
    if (!end || best === Infinity || (cab < 40 && best > cab + 60) || (cab < 90 && best > cab * 2.6)) return hard({ min: R5(cab), felt: cab + 40, mode: 'taxi', legs: [{ k: 'taxi', min: Math.round(cab) }] });
    const path = []; for (let v = end[0]; v >= 0; v = S.P[v]) path.unshift(v);
    const legs = []; let min = S.M[path[0]] + end[2];
    const add = (k, m) => { const l = legs[legs.length - 1]; if (l && l.k === k) l.min += m; else legs.push({ k, min: m }); };
    add(S.A[path[0]], S.M[path[0]]);
    for (let i = 1; i < path.length; i++) {
      const u = path[i - 1], v = path[i], m = S.M[v], ln = g.line[v]; min += m;
      if (ln >= 0 && u < g.N) { const q = g.rt[ln]; legs.push({ k: q[0], line: q[1], lineEn: q[2] || q[1], from: g.st[u], to: null, wait: m, min: 0, stops: 0 }); }
      else if (ln >= 0) { const l = legs[legs.length - 1]; l.min += m; l.stops++; l.to = g.st[g.own[v]]; }
      else if (u < g.N) add('walk', m);
    }
    add(end[3], end[2]);
    const L = legs.filter(l => typeof l.k === 'number' ? l.to : l.min >= 1.5).map(l => ({ ...l, min: Math.max(1, Math.round(l.min)) }));
    const rides = L.filter(l => typeof l.k === 'number');
    if (!rides.length) return L.some(l => l.k === 'taxi') ? { min: R5(cab), felt: cab + 40, mode: 'taxi', legs: [{ k: 'taxi', min: Math.round(cab) }] } : w;
    return hard({ min: R5(min), felt: best, mode: rides.every(l => l.k === 4) ? 'bus' : 'train', legs: L });
  }

  // a station by its name, as typed in "where you stay" (新宿駅 / Shinjuku Station / 新宿のホテル)
  function station(r, text, center) {
    const g = G[r]; if (!g || !text) return null;
    const q = text.normalize('NFKC').toLowerCase().replace(/ō/g, 'o').replace(/ū/g, 'u'), q0 = q.replace(/\s*(駅|station)$/, '').trim();
    let best = null, bs = 0;
    for (const s of g.st) {
      if (s.bus) continue;
      const ja = s.ja.toLowerCase(), en = s.en.toLowerCase().replace(/ō/g, 'o').replace(/ū/g, 'u');
      const v = q0 === ja || q0 === en ? 1000 : ja.length > 1 && q.includes(ja) ? ja.length * 10 : en.length > 3 && q.includes(en) ? en.length * 4 : 0;
      const z = v && v - km(s, center) / 1000; if (z > bs) { bs = z; best = s; }
    }
    return best && { lat: best.lat, lng: best.lng, ja: best.ja, en: best.en };
  }
  const stations = r => G[r] ? [...new Map(G[r].st.filter(s => !s.bus).map(s => [s.ja, s])).values()] : [];

  // ---------- the best order for one day ----------
  // o: { start (hour), from, to (places or null), spot(id), cost(a, b) → minutes felt, extra(id) → penalty for this day }
  const place = (s, arrive) => {
    const leave = arrive + s.dur;
    return (s.time === 'morning' && arrive >= 720 ? 25 + (arrive - 720) * .15 : 0) + (s.time === 'evening' && arrive < 900 ? 25 + (900 - arrive) * .15 : 0)
      + ((s.time === 'any' || s.time === 'morning') && !s.late && leave > 1050 ? 15 + (leave - 1050) * .5 : 0);
  };
  function step(o, prev, id, t) {
    const s = o.spot(id), c = prev ? o.cost(prev, s) : o.from ? o.cost(o.from, s) : 0, m = prev ? o.min(prev, s) : 0;
    let arrive = t + m, wait = 0; if (s.time === 'night' && arrive < 1080) { wait = 1080 - arrive; arrive = 1080; }
    return [c + wait * .6 + place(s, arrive), arrive + s.dur, s];
  }
  function value(ids, o) {
    let t = o.start * 60, v = 0, p = null;
    for (const id of ids) { const x = step(o, p, id, t); v += x[0]; t = x[1]; p = x[2]; }
    return { v: v + (p && o.to ? o.cost(p, o.to) : 0), end: t };
  }
  function greedy(ids, o) {
    const out = []; let rest = [...ids], p = null, t = o.start * 60;
    while (rest.length) { let b = null, bx = null; for (const id of rest) { const x = step(o, p, id, t); if (!bx || x[0] < bx[0]) { b = id; bx = x; } } out.push(b); rest = rest.filter(i => i !== b); t = bx[1]; p = bx[2]; }
    return out;
  }
  function polish(ids, o) {
    let cur = ids, v = value(cur, o).v, go = true;
    while (go) {
      go = false;
      for (let i = 0; i < cur.length && !go; i++) for (let j = 0; j < cur.length && !go; j++) {
        if (i === j) continue;
        const a = [...cur]; a.splice(j, 0, a.splice(i, 1)[0]);
        const b = i < j ? [...cur.slice(0, i), ...cur.slice(i, j + 1).reverse(), ...cur.slice(j + 1)] : null;
        for (const c of [a, b]) if (c) { const w = value(c, o).v; if (w < v - .01) { cur = c; v = w; go = true; break; } }
      }
    }
    return cur;
  }
  function order(ids, o) {
    if (ids.length < 2) return [...ids];
    const slot = { morning: 0, any: 1, evening: 2, night: 3 }, byTime = [...ids].sort((a, b) => slot[o.spot(a).time] - slot[o.spot(b).time]);
    let best = [greedy(ids, o), ids, byTime].map(x => polish(x, o)).reduce((a, b) => value(a, o).v <= value(b, o).v ? a : b), bv = value(best, o).v;
    if (ids.length > 9) return best;
    // up to 9 places: every order is checked, cutting off the ones that are already worse
    const lo = Object.fromEntries(ids.map(id => [id, Math.min(...ids.filter(x => x !== id).map(x => o.cost(o.spot(x), o.spot(id))))]));
    const go = (p, t, v, rest, path, low) => {
      if (!rest.length) { const w = v + (o.to ? o.cost(p, o.to) : 0); if (w < bv - .01) { bv = w; best = path; } return; }
      for (const id of rest) { const x = step(o, p, id, t), nv = v + x[0], l = low - lo[id]; if (nv + l * (p ? 1 : 1) < bv - .01) go(x[2], x[1], nv, rest.filter(i => i !== id), [...path, id], l); }
    };
    go(null, o.start * 60, 0, ids, [], ids.reduce((n, id) => n + lo[id], 0) - Math.max(...ids.map(id => lo[id])));
    return best;
  }

  // ---------- which place goes on which day ----------
  // starts from a rough grouping and moves or swaps places while the whole trip gets shorter
  function split(groups, day) {
    const memo = {}, load = (g, o) => g.reduce((n, id) => n + o.spot(id).dur, 0), total = groups.flat().reduce((n, id) => n + day(0).spot(id).dur, 0) / groups.length;
    const val = (g, di) => {
      const k = di + ':' + [...g].sort().join(); if (memo[k] != null) return memo[k];
      const o = day(di); if (!g.length) return memo[k] = 60;
      const x = value(polish(greedy(g, o), o), o), nights = g.some(id => o.spot(id).time === 'night');
      return memo[k] = x.v + Math.max(0, x.end - (nights ? 1320 : 1110)) * 1.2 + Math.max(0, load(g, o) - total) * .15 + g.reduce((n, id) => n + o.extra(id), 0);
    };
    const t0 = Date.now(); let go = true;
    while (go && Date.now() - t0 < 900) {
      go = false; let best = -.5, act = null;
      for (let a = 0; a < groups.length; a++) for (let b = 0; b < groups.length; b++) {
        if (a === b) continue;
        const base = val(groups[a], a) + val(groups[b], b);
        for (const x of groups[a]) {
          const ga = groups[a].filter(i => i !== x);
          if (ga.length) { const d = val(ga, a) + val([...groups[b], x], b) - base; if (d < best) { best = d; act = [a, ga, b, [...groups[b], x]]; } }
          if (a < b) for (const y of groups[b]) { const A = [...ga, y], B = [...groups[b].filter(i => i !== y), x], d = val(A, a) + val(B, b) - base; if (d < best) { best = d; act = [a, A, b, B]; } }
        }
        if (Date.now() - t0 > 900) break;
      }
      if (act) { groups[act[0]] = act[1]; groups[act[2]] = act[3]; go = true; }
    }
    return groups.map((g, i) => order(g, day(i)));
  }

  // ---------- words ----------
  window.ROUTE_TEXT = {
    ja: { how: '移動手段', transit: '公共交通', car: '車', train: '電車', bus: 'バス', taxi: 'タクシー', walk: '徒歩', ferry: '船（時刻と予約は別に確認）', plane: '飛行機（別に予約）', park: '駐車と徒歩', extra: '特急料金が別', about: '約{n}分', stops: '{n}駅', bstops: '停留所{n}個', arrow: '{a} → {b}', busN: '{l}バス', better: 'この順番に並べ替えると、移動が約{n}分短くなります', better0: 'もっと無理のない順番があります', opt: '並べ替える', opted: '回る順番を並べ替えました', best: '✓ 効率のよい順番です', hard: '公共交通では行きにくい所です。車にするか、別の日に分けるのがおすすめ', stay: '駅名（例：新宿駅）を入れると、そこから出て戻る順番と行き方まで計算します', unknown: '駅名が見つからないので、宿からの移動は計算に入っていません。最寄り駅の名前を入れてください', wait: '行き方と順番を計算しています…', note: '時間は待ち時間も入れた目安です。時刻表は見ていないので、出発前に「行き方」で確かめてください。', data: '路線 © OpenStreetMap contributors・道路の時間 OSRM' },
    en: { how: 'Getting around', transit: 'Public transport', car: 'Car', train: 'Train', bus: 'Bus', taxi: 'Taxi', walk: 'Walk', ferry: 'Ferry (check times and booking)', plane: 'Flight (book separately)', park: 'Parking and walking', extra: 'extra express fare', about: '~{n} min', stops: '{n} stops', bstops: '{n} stops', arrow: '{a} → {b}', busN: 'Bus {l}', better: 'This order would save about {n} min of travel', better0: 'There is an easier order for this day', opt: 'Reorder', opted: 'Order updated', best: '✓ This is an efficient order', hard: 'Hard to reach by public transport. Consider a car, or another day', stay: 'Enter a station (e.g. Shinjuku Station) and each day will start and end there', unknown: 'Station not found, so travel from where you stay is not counted. Enter the name of the nearest station', wait: 'Working out routes and order…', note: 'Times are estimates that include waiting. They do not use timetables, so check “Directions” before you leave.', data: 'Routes © OpenStreetMap contributors · driving times by OSRM' },
    fr: { how: 'Se déplacer', transit: 'Transports publics', car: 'Voiture', train: 'Train', bus: 'Bus', taxi: 'Taxi', walk: 'À pied', ferry: 'Ferry (vérifier horaires et réservation)', plane: 'Avion (à réserver à part)', park: 'Stationnement et marche', extra: 'supplément express', about: '~{n} min', stops: '{n} arrêts', bstops: '{n} arrêts', arrow: '{a} → {b}', busN: 'Bus {l}', better: 'Cet ordre ferait gagner environ {n} min de trajet', better0: 'Il existe un ordre plus simple pour ce jour', opt: 'Réordonner', opted: 'Ordre mis à jour', best: '✓ Cet ordre est efficace', hard: 'Difficile d’accès en transports publics. Pensez à la voiture ou à un autre jour', stay: 'Indiquez une gare (ex. Shinjuku) : chaque jour partira de là et y reviendra', unknown: 'Gare introuvable : le trajet depuis votre logement n’est pas compté. Indiquez la gare la plus proche', wait: 'Calcul des trajets et de l’ordre…', note: 'Durées estimées, attente comprise, sans horaires réels. Vérifiez « Itinéraire » avant de partir.', data: 'Lignes © OpenStreetMap contributors · temps de route OSRM' },
    es: { how: 'Cómo moverse', transit: 'Transporte público', car: 'Coche', train: 'Tren', bus: 'Autobús', taxi: 'Taxi', walk: 'A pie', ferry: 'Ferry (consulta horarios y reserva)', plane: 'Vuelo (reserva aparte)', park: 'Aparcar y caminar', extra: 'suplemento exprés', about: '~{n} min', stops: '{n} paradas', bstops: '{n} paradas', arrow: '{a} → {b}', busN: 'Autobús {l}', better: 'Este orden ahorraría unos {n} min de trayecto', better0: 'Hay un orden más cómodo para este día', opt: 'Reordenar', opted: 'Orden actualizado', best: '✓ Este orden es eficiente', hard: 'Difícil de llegar en transporte público. Mejor en coche u otro día', stay: 'Escribe una estación (p. ej. Shinjuku) y cada día saldrá de allí y volverá', unknown: 'No se encuentra la estación, así que no se cuenta el trayecto desde tu alojamiento. Escribe la más cercana', wait: 'Calculando rutas y orden…', note: 'Tiempos aproximados con espera incluida, sin horarios reales. Consulta «Cómo llegar» antes de salir.', data: 'Líneas © OpenStreetMap contributors · tiempos en coche de OSRM' },
    de: { how: 'Unterwegs mit', transit: 'Öffentlich', car: 'Auto', train: 'Bahn', bus: 'Bus', taxi: 'Taxi', walk: 'Zu Fuß', ferry: 'Fähre (Zeiten und Buchung prüfen)', plane: 'Flug (separat buchen)', park: 'Parken und Fußweg', extra: 'Expresszuschlag', about: '~{n} Min.', stops: '{n} Halte', bstops: '{n} Halte', arrow: '{a} → {b}', busN: 'Bus {l}', better: 'Diese Reihenfolge spart etwa {n} Min. Fahrzeit', better0: 'Für diesen Tag gibt es eine bequemere Reihenfolge', opt: 'Neu ordnen', opted: 'Reihenfolge geändert', best: '✓ Diese Reihenfolge ist effizient', hard: 'Öffentlich schwer erreichbar. Besser mit dem Auto oder an einem anderen Tag', stay: 'Gib einen Bahnhof ein (z. B. Shinjuku), dann beginnt und endet jeder Tag dort', unknown: 'Bahnhof nicht gefunden, der Weg von der Unterkunft zählt daher nicht. Gib den nächsten Bahnhof ein', wait: 'Wege und Reihenfolge werden berechnet…', note: 'Geschätzte Zeiten mit Wartezeit, ohne Fahrplan. Vor dem Losfahren „Route“ prüfen.', data: 'Linien © OpenStreetMap contributors · Fahrzeiten von OSRM' },
    it: { how: 'Come muoversi', transit: 'Mezzi pubblici', car: 'Auto', train: 'Treno', bus: 'Autobus', taxi: 'Taxi', walk: 'A piedi', ferry: 'Traghetto (verifica orari e prenotazione)', plane: 'Volo (da prenotare a parte)', park: 'Parcheggio e cammino', extra: 'supplemento espresso', about: '~{n} min', stops: '{n} fermate', bstops: '{n} fermate', arrow: '{a} → {b}', busN: 'Autobus {l}', better: 'Con questo ordine risparmi circa {n} min di spostamenti', better0: 'C’è un ordine più comodo per questo giorno', opt: 'Riordina', opted: 'Ordine aggiornato', best: '✓ Questo ordine è efficiente', hard: 'Difficile da raggiungere con i mezzi. Meglio in auto o in un altro giorno', stay: 'Scrivi una stazione (es. Shinjuku): ogni giorno partirà e tornerà lì', unknown: 'Stazione non trovata: il tragitto dall’alloggio non è calcolato. Scrivi la stazione più vicina', wait: 'Calcolo dei percorsi e dell’ordine…', note: 'Tempi stimati, attesa inclusa, senza orari reali. Controlla «Indicazioni» prima di partire.', data: 'Linee © OpenStreetMap contributors · tempi in auto di OSRM' },
    ko: { how: '이동 수단', transit: '대중교통', car: '자동차', train: '전철', bus: '버스', taxi: '택시', walk: '도보', ferry: '배(시간과 예약은 따로 확인)', plane: '비행기(따로 예약)', park: '주차와 도보', extra: '특급 요금 별도', about: '약 {n}분', stops: '{n}개 역', bstops: '{n}개 정류장', arrow: '{a} → {b}', busN: '버스 {l}', better: '이 순서로 바꾸면 이동이 약 {n}분 줄어듭니다', better0: '이날은 더 편한 순서가 있습니다', opt: '순서 바꾸기', opted: '도는 순서를 바꿨습니다', best: '✓ 효율적인 순서입니다', hard: '대중교통으로 가기 어려운 곳입니다. 자동차나 다른 날을 추천합니다', stay: '역 이름(예: 신주쿠역, Shinjuku)을 넣으면 그곳에서 출발해 돌아오는 순서로 계산합니다', unknown: '역을 찾지 못해 숙소에서의 이동은 계산에 넣지 않았습니다. 가까운 역 이름을 넣어 주세요', wait: '경로와 순서를 계산하고 있습니다…', note: '대기 시간을 포함한 예상 시간입니다. 시간표는 반영하지 않으니 출발 전에 길찾기로 확인하세요.', data: '노선 © OpenStreetMap contributors · 도로 시간 OSRM' },
  };

  window.Route = { load, ready: r => !!G[r], leg, station, stations, order, value, split, km };
})();
