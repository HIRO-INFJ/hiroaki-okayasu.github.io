// "Other places": day trips that are not in the city itself (Kamakura, Yokohama, Kawagoe, Nikko, Hakone…).
// Loaded after the files that add them; moves Tokyo's day-trip spots and plans here so the Tokyo tab is Tokyo only.
(function () {
  const R = 'other';
  window.REGIONS = window.REGIONS || {};
  window.REGIONS[R] = { id: R, icon: '🚃', center: [35.75, 139.45], zoom: 8, car: false,
    name: { en: 'Other places', ja: 'その他' }, title: { en: 'Day trips from Tokyo', ja: '東京から日帰り' } };
  const move = x => { if ((x.region || 'tokyo') === 'tokyo') x.region = R; };
  (window.SPOTS || []).filter(s => s.daytrip).forEach(move);
  // the prefecture, shown with the area name so you can tell where each place is
  // prefix → [prefecture en, ja, town en, ja]
  const PREF = { kam: ['Kanagawa', '神奈川県', 'Kamakura', '鎌倉'], yok: ['Kanagawa', '神奈川県', 'Yokohama', '横浜'], hak: ['Kanagawa', '神奈川県', 'Hakone', '箱根'],
    kwg: ['Saitama', '埼玉県', 'Kawagoe', '川越'], nik: ['Tochigi', '栃木県', 'Nikko', '日光'] };
  (window.SPOTS || []).forEach(s => {
    const k = s.region === R && !s.pref && (s.id.match(/^tky_([a-z]+)_/) || [])[1];
    if (k && PREF[k]) s.pref = { en: PREF[k][0], ja: PREF[k][1], town: { en: PREF[k][2], ja: PREF[k][3] } };
  });
  (window.PLANS || []).filter(p => p.group === 'daytrip').forEach(move);
})();
