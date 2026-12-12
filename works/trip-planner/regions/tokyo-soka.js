// Tokyo day trip — Soka (Saitama): senbei, the old Nikko Kaido post town and the Soka Matsubara pine avenue.
// Loaded after tokyo.js; merges into its globals. Facts checked 2026-12-12: Japanese Wikipedia (草加松原, 草加宿, 草加煎餅),
// Soka City pages (草加松原遊歩道, 歴史民俗資料館, 旧草加小学校西校舎竣工100周年), nippon.com (2022-04-17, senbei / Osen Park),
// Yahoo! transit (Kita-Senju → Soka), shops on their Tabelog pages (open, no closure notice).
// Photos: Wikimedia Commons. Coordinates: Wikipedia / OpenStreetMap (Nominatim).
(function () {
  const R = 'tokyo';
  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TE = window.REGION_TEXT.en, TJ = window.REGION_TEXT.ja;

  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  const PREF = { en: 'Saitama', ja: '埼玉県', town: { en: 'Soka', ja: '草加' } };
  const trip = (en, ja) => { window.SPOTS.push(Object.assign({ region: R, daytrip: true, pref: PREF }, en)); TJ.spots[en.id] = ja; };

  trip({
    id: 'tky_sok_juku', name: 'Soka-juku & Osen Park', ja: '草加宿・おせん公園', gq: '草加宿神明庵', area: 'Soka',
    cats: ['culture', 'food'], lat: 35.8353, lng: 139.8065, dur: 60, time: 'any', cost: 'Free', who: ['solo', 'couple', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Soka_Syuku_Shinmeian.jpg/960px-Soka_Syuku_Shinmeian.jpg', 'https://commons.wikimedia.org/wiki/File:Soka_Syuku_Shinmeian.jpg', 'Suikotei', 'CC BY-SA 4.0'),
    hours: 'Street and park open at all times · Shinmeian rest house 11:00–16:00, closed Mondays (check before you go)',
    history: "Soka-juku was the second post town on the Nikko Kaido counting from Nihonbashi, after Senju. The road through the marshes here was laid in 1606 under Okawa Zusho, and the shogunate made Soka an official post station in 1630. A survey of 1843 lists one honjin (lodging for lords), one waki-honjin and 67 inns along about 1.3 km of street. This is also where Soka senbei began: the city's own account is that rice balls dried for keeping were sold to travellers at the post town.",
    highlights: ['Stone markers for the Okawa and Shimizu honjin on the old road', 'Shinmeian, an old merchant house kept as a free rest stop', "The 'birthplace of Soka senbei' stone in Osen Park", 'Long-established senbei shops grilling on the street'],
    tip: "From Kita-Senju, Tobu Skytree Line express or semi-express trains reach Soka in about 10 minutes. From Soka Station walk east to the old Nikko Kaido (now a quiet shopping street) and follow it north towards the pine avenue.",
    insider: "Osen Park is named after Osen, a teahouse woman who — the story goes — flattened her unsold dango and grilled them, inventing senbei. It is a charming tale, but it is thought to have been made up in the Showa era; the city itself credits dried rice balls sold to travellers. In the same park stands a statue of Kawai Sora, the disciple who walked with Basho on the Oku no Hosomichi journey, and on the bridge over the small Denemigawa next to it, the railings are carved with senbei grillers at work. Shinmeian, near the north end of the post town, sells senbei and local crafts and is run by volunteers — a good place to ask what's on.",
    shops: [
      shop('Genbei Senbei', '源兵衛せんべい', 'shop', 'https://tabelog.com/saitama/A1102/A110203/11041183/', 'Senbei maker that gives 1870 as its founding year, a few minutes from the old road; its crackers are hand-grilled one by one, and reviewers mention charcoal. Irregular closing days.')
    ]
  }, {
    name: '草加宿・おせん公園', hours: '通りと公園はいつでも · 休憩所「神明庵」は11:00〜16:00、月曜休み（行く前に確認を）',
    history: "草加宿は、日本橋から数えて千住宿の次、日光街道2番目の宿場です。1606年に大川図書のもとで湿地を通る道が開かれ、1630年に幕府から正式な宿駅とされました。1843年の調べでは、約1.3kmの町並みに本陣1、脇本陣1、旅籠67がありました。草加せんべいもここから始まります。市の説明では、保存のために米を丸めて干したものを、宿場で旅人に売ったのが始まりとされています。",
    highlights: ['旧街道に立つ大川本陣・清水本陣の跡の碑', '無料休憩所として使われている古い商家「神明庵」', 'おせん公園の「草加せんべい発祥の地」の碑', '通りで煎餅を焼く老舗'],
    tip: "北千住から東武スカイツリーラインの急行・準急で草加まで約10分。草加駅から東へ歩いて旧日光街道（いまは静かな商店街）に出て、北の松並木へ向かって歩きます。",
    insider: "おせん公園の名は、売れ残った団子をつぶして焼いたのが煎餅の始まり、と伝わる茶屋の女性「おせん」から。ただしこの話は昭和になって作られたものと考えられていて、市は干した米の団子を旅人に売ったことを起源としています。公園には芭蕉の『おくのほそ道』の旅に同行した弟子・河合曽良の像があり、隣の伝右川に架かる橋の欄干には煎餅を焼く職人の姿が刻まれています。宿場の北のはずれにある神明庵ではせんべいや地元の工芸品も売っていて、ボランティアの方が切り盛りしています。町の催しを聞くのにちょうどよい場所です。",
    shopNotes: ["旧街道から数分、1870年創業とする煎餅店。一枚ずつ手焼きしていて、炭火で焼いているという口コミもあります。不定休。"]
  });

  trip({
    id: 'tky_sok_fudaba', name: 'Fudaba-gashi Park & Lookout', ja: '札場河岸公園・望楼', gq: '札場河岸公園', area: 'Soka', local: true,
    cats: ['view', 'culture'], lat: 35.8362, lng: 139.8079, dur: 30, time: 'any', cost: 'Free', who: ['kids', 'budget', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Fudabakashi_Park_Watchtower.jpg/960px-Fudabakashi_Park_Watchtower.jpg', 'https://commons.wikimedia.org/wiki/File:Fudabakashi_Park_Watchtower.jpg', 'Souka Kinmei', 'CC BY 4.0'),
    hours: 'Park open at all times · lookout in the daytime',
    history: "In the Edo period this bend of the Ayase River was called Fudaba, and boats loaded and unloaded cargo at a landing here (a kashi). The park at the south end of the Soka Matsubara pine avenue recreates that river landing, with a wooden five-sided lookout tower, a statue of Matsuo Basho and the old Jinzaemon weir, a prefectural cultural property.",
    highlights: ['The view over the Ayase River and the pines from the lookout', 'Statue of Basho setting out on his journey', 'The Jinzaemon weir', 'Haiku stones by Masaoka Shiki and Mizuhara Shuoshi'],
    tip: "About a 10-minute walk north of Soka Station along the old Nikko Kaido. Start the pine avenue walk here and head north.",
    insider: "Most visitors photograph the drum bridges further up and skip this end. Climb the lookout first: from the top you can see how the pines follow the old road and the river side by side — the reason the avenue exists at all. Look for the stone with a haiku by Masaoka Shiki that mentions Soka.",
    shops: [
      shop('Takase Senbei', '高瀬煎餅店', 'shop', 'https://tabelog.com/saitama/A1102/A110203/11044052/', 'Small senbei shop in Shinmei, close to the park, where craftsmen grill the crackers by hand in the shop. At busy times the hand-grilled ones may need ordering ahead. Closed Sundays.')
    ]
  }, {
    name: '札場河岸公園・望楼', hours: '公園はいつでも · 望楼は日中',
    history: "江戸時代、綾瀬川のこのあたりは「札場」と呼ばれ、舟で荷を積み下ろしする河岸がありました。草加松原の南の端にあるこの公園はその河岸場を再現したもので、木造の五角形の望楼、松尾芭蕉の像、県の文化財の甚左衛門堰があります。",
    highlights: ['望楼から見る綾瀬川と松並木', '旅立つ芭蕉の像', '甚左衛門堰', '正岡子規・水原秋桜子の句碑'],
    tip: "草加駅から旧日光街道を北へ歩いて約10分。ここから松並木を北へ歩き始めましょう。",
    insider: "多くの人は先の太鼓橋で写真を撮り、こちらの端は素通りしてしまいます。まず望楼に上ってみてください。松並木が旧街道と川に寄り添って並んでいるのがよく見え、この並木がなぜここにあるのかが分かります。草加を詠んだ正岡子規の句碑も探してみてください。",
    shopNotes: ["公園に近い神明の小さな煎餅店。店内で職人が手焼きしています。忙しい時期は手焼き煎餅の予約が必要なこともあります。日曜定休。"]
  });

  trip({
    id: 'tky_sok_matsubara', name: 'Soka Matsubara Pine Avenue', ja: '草加松原', gq: '草加松原遊歩道', area: 'Soka',
    cats: ['nature', 'view', 'culture'], lat: 35.8400, lng: 139.8055, dur: 60, time: 'any', cost: 'Free', who: ['couple', 'solo', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/S%C5%8Dka-Matsubara.jpg/960px-S%C5%8Dka-Matsubara.jpg', 'https://commons.wikimedia.org/wiki/File:S%C5%8Dka-Matsubara.jpg', 'Fred Cherrygarden', 'CC BY-SA 4.0'),
    hours: 'Open at all times',
    history: "A path of about 1.5 km under some 630 black pines between the old Nikko Kaido and the Ayase River, famous since the Edo period as the 'thousand pines' of Soka. Basho passed this way in 1689 at the start of his Oku no Hosomichi journey, and in 2014 the avenue was designated a national Place of Scenic Beauty as one of the 'Scenic Spots of Oku no Hosomichi'. It is also one of Japan's 100 Best Roads (1987).",
    highlights: ['Walking under the black pines beside the river', 'Yadate Bridge and Hyakudai Bridge, two big drum-shaped footbridges', 'Haiku stones along the way', 'Cherry trees in spring'],
    tip: "From Dokkyo-daigakumae (Soka-Matsubara) Station on the Tobu Skytree Line it is about 5 minutes on foot to the avenue. Or walk the whole length from Fudaba-gashi Park near Soka Station and take the train back from Dokkyo-daigakumae.",
    insider: "The two bridges are named from the first page of Oku no Hosomichi: Hyakudai from 'months and days are the travellers of a hundred ages' (hyakudai no kakaku), Yadate from the 'first writing with my travel brush' (yadate no hajime). The pines you see are not simply old: car exhaust after the war killed so many that, at the lowest point, only about sixty were left. Residents and the city replanted them, which is why trees of very different sizes stand side by side. The earliest firm record of planting is from 1792, when 1,230 seedlings were put in.",
    season: "Cherry blossoms along the avenue in spring.",
  }, {
    name: '草加松原', hours: 'いつでも',
    history: "旧日光街道と綾瀬川のあいだ、約1.5kmの道に約630本のクロマツが並ぶ並木道で、江戸時代から「千本松原」として知られてきました。1689年、芭蕉は『おくのほそ道』の旅の始めにここを通っています。2014年に国の名勝「おくのほそ道の風景地 草加松原」に指定されました。1987年には「日本の道100選」にも選ばれています。",
    highlights: ['川沿いのクロマツの下を歩く', '大きな太鼓橋の矢立橋と百代橋', '道沿いの句碑', '春の桜'],
    tip: "東武スカイツリーラインの獨協大学前〈草加松原〉駅から並木まで徒歩約5分。草加駅に近い札場河岸公園から全部歩き、帰りは獨協大学前駅から乗るのもおすすめです。",
    insider: "2つの橋の名は『おくのほそ道』の冒頭から取られています。百代橋は「月日は百代の過客にして」、矢立橋は旅の最初の句を記した「矢立の初め」から。並木の松はただ古いわけではありません。戦後の自動車の排気ガスで多くが枯れ、いちばん減ったときは60本ほどになりました。市と住民が植え直してきたので、太さの違う松が並んでいます。植樹のいちばん古い確かな記録は1792年で、苗木1,230本を植えたとあります。",
    season: "春は並木沿いに桜が咲きます。",
  });

  trip({
    id: 'tky_sok_museum', name: 'Soka City History & Folk Museum', ja: '草加市立歴史民俗資料館', gq: '草加市立歴史民俗資料館', area: 'Soka', local: true,
    cats: ['culture'], lat: 35.8321, lng: 139.8042, dur: 45, time: 'any', cost: 'Free', who: ['kids', 'budget', 'easy'], rain: true,
    closed: [1], yearEnd: true,
    hours: '9:00–16:30; closed Mondays (next weekday if Monday is a holiday) and December 29–January 3',
    history: "The museum is housed in the west building of the former Soka Elementary School, finished in September 1926 — the first reinforced-concrete school building in Saitama Prefecture, built after the 1923 Great Kanto Earthquake with extra money spent on making it quake- and fire-proof. It served as a school until 1979, opened as the museum in 1983 and is a national Registered Tangible Cultural Property.",
    highlights: ['A dugout canoe from the early Jomon period found in the Ayase River', 'Tools once used to make Soka senbei', 'Basho and Oku no Hosomichi materials', 'A recreated Showa-era classroom'],
    tip: "A short walk east of Soka Station; there is no parking. Free entry — a good first stop to understand the post town and the pines before you walk them.",
    insider: "Look at the building as much as the exhibits: its distinctive gabled roofline was designed by Okawa Isamu, a former pupil of the school. 2026 is the building's 100th year. Upstairs you will find displays on local writers and old telephones, and the classroom room is used for hands-on workshops — check the city site for events.",
  }, {
    name: '草加市立歴史民俗資料館', hours: '9:00〜16:30。月曜休み（祝日なら次の平日）、12月29日〜1月3日休み',
    history: "旧草加小学校の西校舎を使った資料館です。1926年9月に完成した、埼玉県で初めての鉄筋コンクリート造の校舎で、1923年の関東大震災のあと、費用をかけて耐震・耐火にしたものです。1979年まで校舎として使われ、1983年に資料館として開館しました。国の登録有形文化財です。",
    highlights: ['綾瀬川で見つかった縄文時代早期の丸木舟', '草加せんべいづくりの道具', '芭蕉と『おくのほそ道』の資料', '昭和の教室の再現'],
    tip: "草加駅から東へ歩いてすぐ。駐車場はありません。入館無料なので、宿場と松並木を歩く前に最初に寄ると、町の成り立ちがよく分かります。",
    insider: "展示だけでなく建物そのものにも注目を。特徴のある山形の屋根は、この学校の卒業生・大川勇の設計です。2026年は校舎の完成から100年目。2階には地元の作家の資料や昔の電話もあり、教室の部屋では体験講座も開かれます。催しは市のサイトで確認を。",
  });

  trip({
    id: 'tky_sok_niwa', name: 'Soka Senbei no Niwa (grill your own senbei)', ja: '草加せんべいの庭（手焼き体験）', gq: '草加せんべいの庭', area: 'Soka',
    cats: ['experience', 'food'], lat: 35.8522, lng: 139.7884, dur: 45, time: 'any', cost: '¥', who: ['kids', 'couple'], rain: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/%E8%8D%89%E5%8A%A0%E3%81%9B%E3%82%93%E3%81%B9%E3%81%84%E3%81%AE%E5%BA%AD.jpg/960px-%E8%8D%89%E5%8A%A0%E3%81%9B%E3%82%93%E3%81%B9%E3%81%84%E3%81%AE%E5%BA%AD.jpg', 'https://commons.wikimedia.org/wiki/File:%E8%8D%89%E5%8A%A0%E3%81%9B%E3%82%93%E3%81%B9%E3%81%84%E3%81%AE%E5%BA%AD.jpg', 'Souka Kinmei', 'CC BY 4.0'),
    hours: 'About 10:00–19:00 (check before you go)',
    history: "A shop, garden café and grilling space run by the senbei maker Yamaka Senbei Honpo. Soka senbei are made from non-glutinous rice and brushed with soy sauce, and the local makers' cooperatives hold a regional trademark on the name. Here you can press and turn your own cracker over the heat, the way the craftsmen do.",
    highlights: ['Grilling your own senbei with a press', 'A large shop of senbei from one maker', 'Garden café with senbei soft-serve', 'Space for families and groups'],
    tip: "About a 9-minute walk from Shinden Station (one stop north of Dokkyo-daigakumae on the Tobu Skytree Line). The grilling experience can also be booked ahead as an e-ticket.",
    insider: "Turn the cracker every few seconds and press it flat — that pressing is what gives Soka senbei its hard, tight bite, and it is the step that the 'honba no honmono' quality mark for genuine Soka senbei requires. Brush on the soy sauce while it is hot and eat it straight away: freshly grilled senbei taste very different from packaged ones.",
    shops: [
      shop('Omura Shinden', '大むら 新田店', 'food', 'https://tabelog.com/saitama/A1102/A110203/11012588/', 'Old-style neighbourhood soba house near Shinden Station — cold tanuki soba and small unaju (eel rice) sets are the favourites. Closed Tuesdays.')
    ]
  }, {
    name: '草加せんべいの庭（手焼き体験）', hours: 'およそ10:00〜19:00（行く前に確認を）',
    history: "煎餅店・山香煎餅本舗が営む、売り場とガーデンカフェと手焼き場のある施設です。草加せんべいはうるち米で作り、しょうゆを塗って焼くのが特徴で、名前は地元の組合が地域団体商標を持っています。ここでは職人と同じように、押し瓦で押さえて返しながら自分で焼いてみることができます。",
    highlights: ['押し瓦を使った手焼き体験', '一つの店とは思えない品ぞろえ', 'せんべいソフトのあるガーデンカフェ', '家族や団体でも楽しめる広さ'],
    tip: "東武スカイツリーラインの新田駅（獨協大学前の次）から徒歩約9分。手焼き体験はeチケットで先に予約することもできます。",
    insider: "数秒ごとに返しながら押し瓦で平らに押さえるのがコツ。この「押し焼き」が草加せんべいの固く締まった歯ごたえを生み、本場の本物の草加せんべいの条件にもなっています。熱いうちにしょうゆを塗って、すぐに食べてみてください。焼きたては袋入りとはまるで別物です。",
    shopNotes: ["新田駅近くの昔ながらの町のそば屋。冷やしたぬきそばと、ミニうな重のセットが人気です。火曜定休。"]
  });

  // ---------- Plan ----------
  window.PLANS.push(
    { id: 'tky_dt_soka', region: R, group: 'daytrip', icon: '🍘', tags: ['culture', 'food'], start: 10, stops: ['tky_sok_museum', 'tky_sok_juku', 'tky_sok_fudaba', 'tky_sok_matsubara', 'tky_sok_niwa'] }
  );
  Object.assign(TE.plans, {
    tky_dt_soka: { title: 'Half a day in Soka: senbei and the pine avenue', desc: 'An easy trip — Tobu Skytree Line express or semi-express trains reach Soka from Kita-Senju in about 10 minutes. Start at the free history museum in a 1926 school, walk the old Nikko Kaido post town past senbei shops to Fudaba-gashi Park, follow the 1.5 km pine avenue Basho walked, then ride one stop from Dokkyo-daigakumae to Shinden and grill your own senbei. The museum is closed on Mondays.' }
  });
  Object.assign(TJ.plans, {
    tky_dt_soka: { title: '草加で半日：せんべいと松並木', desc: '気軽に行ける日帰り旅。北千住から東武スカイツリーラインの急行・準急で草加まで約10分です。1926年の校舎を使った無料の資料館から始め、煎餅店の並ぶ旧日光街道の宿場を歩いて札場河岸公園へ。芭蕉も歩いた約1.5kmの松並木をたどり、獨協大学前から1駅乗って新田へ、最後は自分でせんべいを焼きます。資料館は月曜休みです。' }
  });
  Object.assign(TJ.areas, { Soka: '草加' });
})();
