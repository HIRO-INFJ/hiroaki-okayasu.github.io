// 世界遺産・温泉の印を、すでにあるスポットに付ける（地域ファイルのあとに読み込む）
// heritage: 世界遺産の名前（en / ja）。そのスポットが構成資産を含むときだけ付ける
(function () {
  const W = {
    nikko: { en: 'Shrines and Temples of Nikko', ja: '日光の社寺' },
    kyoto: { en: 'Historic Monuments of Ancient Kyoto', ja: '古都京都の文化財' },
    nara: { en: 'Historic Monuments of Ancient Nara', ja: '古都奈良の文化財' },
    kofun: { en: 'Mozu-Furuichi Kofun Group', ja: '百舌鳥・古市古墳群' },
    ryukyu: { en: 'Gusuku Sites and Related Properties of the Kingdom of Ryukyu', ja: '琉球王国のグスク及び関連遺産群' },
  };
  const heritage = {
    tky_nik_toshogu: 'nikko', tky_nik_shinkyo: 'nikko',
    kyo_kiyomizu: 'kyoto', kyo_kinkakuji: 'kyoto', kyo_ginkakuji: 'kyoto', kyo_arashiyama: 'kyoto', kyo_nijo: 'kyoto',
    kyo_shimogamo: 'kyoto', kyo_kamigamo: 'kyoto', kyo_toji: 'kyoto', kyo_uji: 'kyoto',
    osa_nara: 'nara', osa_sakai: 'kofun',
    oki_shurijo: 'ryukyu', oki_nakijin: 'ryukyu', oki_sefa: 'ryukyu', oki_zakimi: 'ryukyu', oki_nakagusuku: 'ryukyu', oki_shikinaen: 'ryukyu',
  };
  const onsen = ['tky_hak_yumoto', 'hok_jozankei', 'hok_jigokudani'];
  const by = Object.fromEntries(window.SPOTS.map(s => [s.id, s]));
  for (const [id, w] of Object.entries(heritage)) if (by[id] && !by[id].heritage) by[id].heritage = W[w];
  for (const id of onsen) if (by[id]) by[id].onsen = true;
})();
