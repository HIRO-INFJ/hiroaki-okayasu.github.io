// "Other places": day trips that are not in the city itself (Kamakura, Yokohama, Kawagoe, Nikko, Hakone…).
// Loaded after the files that add them; moves Tokyo's day-trip spots and plans here so the Tokyo tab is Tokyo only.
(function () {
  const R = 'other';
  window.REGIONS = window.REGIONS || {};
  window.REGIONS[R] = { id: R, icon: '🚃', center: [35.75, 139.45], zoom: 8, car: false,
    name: { en: 'Other places', ja: 'その他' } };
  const move = x => { if ((x.region || 'tokyo') === 'tokyo') x.region = R; };
  (window.SPOTS || []).filter(s => s.daytrip).forEach(move);
  (window.PLANS || []).filter(p => p.group === 'daytrip').forEach(move);
})();
