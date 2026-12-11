// Okinawa islands — Ishigaki (and the islands reached by ferry from Ishigaki) and Miyako. Loaded after okinawa.js;
// merges into its globals and shows under the Okinawa tab (region 'okinawa').
// Facts checked 2026-12-12: Japanese Wikipedia (川平湾, ユーグレナモール, 宮良殿内, 平久保埼灯台, 白保サンゴ礁, バンナ公園,
// 石垣島天文台, 安里屋ユンタ, 竹富島, 浦内川, 由布島, 仲間川, 小浜島, 与那覇前浜, 伊良部大橋, 東平安名岬, 池間大橋, 池間島, 通り池),
// Ministry of the Environment / Forestry Agency pages (World Natural Heritage 2021, Dark Sky Park 2018), Ryukyu Shimpo
// (Taketomi entry fee, Southern Cross season), ANA island guide (ferry times). Shops: each url is the shop's Tabelog page,
// checked 2026-12-12 (listed, no closure notice; hours and closing days from the page).
// Photos: Wikimedia Commons. Coordinates: Wikipedia / OpenStreetMap.
(function () {
  const R = 'okinawa';
  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TE = window.REGION_TEXT.en, TJ = window.REGION_TEXT.ja;

  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  const add = (en, ja) => { window.SPOTS.push(Object.assign({ region: R }, en)); TJ.spots[en.id] = ja; };
  const trip = (en, ja) => add(Object.assign({ daytrip: true }, en), ja);   // islands reached by ferry from Ishigaki

  // ---------- Ishigaki ----------
  add({
    id: 'oki_ishi_kabira', name: 'Kabira Bay', ja: '川平湾', gq: '川平湾', area: 'Kabira',
    cats: ['view', 'nature'], lat: 24.4514, lng: 124.1444, dur: 90, time: 'morning', cost: 'Free', who: ['couple', 'kids', 'budget', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Kabira_Bay_Ishigaki_Island21bs5s4410.jpg/960px-Kabira_Bay_Ishigaki_Island21bs5s4410.jpg', 'https://commons.wikimedia.org/wiki/File:Kabira_Bay_Ishigaki_Island21bs5s4410.jpg', '663highland', 'CC BY 2.5'),
    hours: 'Bay and viewpoint always open · glass-bottom boats in the daytime',
    history: "A bay on the north-west coast of Ishigaki, dotted with small islands and full of reef-building corals. With Mt Omoto behind it, it was designated a national Place of Scenic Beauty in 1997, and it lies inside Iriomote-Ishigaki National Park. Black pearls are farmed in the bay.",
    highlights: ['The view over the islands from Kabira Park above the beach', 'Glass-bottom boats over the coral', 'Water that changes colour with the light and the tide', 'The small islands with names in the local language'],
    tip: "On the north-west coast, reached by car or by local bus from the Ishigaki bus terminal. Swimming in the bay is prohibited because of strong currents — see the coral from a glass-bottom boat instead.",
    insider: "Each little island has an Ishigaki-dialect name with a story. Saipanari is named for the white herons (sai) that rest on it, and Kubapanari for its fan palms (kuba). Two of them, Mukupanari and Yumipanari ('groom' and 'bride' islands), are said to be a young man and woman from the villages on either side of the bay who turned into islands after a doomed love. Come back at a different tide: the same view at low and high water looks like two different bays.",
    season: "The sea is at its most vivid on sunny days from late spring to autumn; in winter the north wind often brings cloud.",
    shops: [
      shop('Kabira Koen Chaya', '川平公園茶屋', 'food', 'https://tabelog.com/okinawa/A4705/A470501/47001239/', 'Simple eatery in Kabira Park serving Yaeyama soba and home-style Okinawan set meals, steps from the viewpoint. 11:00–16:00, closed Thursdays.'),
      shop('Kabira Farm', '川平ファーム', 'cafe', 'https://tabelog.com/okinawa/A4705/A470501/47000039/', 'Fruit farm stand near the bay making tropical fruit juices and sweets. Open 10:00–17:00.')
    ]
  }, {
    name: '川平湾', hours: '湾と展望はいつでも · グラスボートは日中',
    history: "石垣島の北西にある湾です。小島が点在し、海中には多くの造礁サンゴが群落をつくっています。背後の於茂登岳とあわせて1997年に国の名勝に指定され、西表石垣国立公園の中にあります。黒真珠の養殖でも知られます。",
    highlights: ['浜の上の川平公園から見下ろす小島の眺め', 'サンゴを見るグラスボート', '光と潮で色が変わる海', '島言葉の名前がついた小さな島々'],
    tip: "島の北西岸にあり、車か石垣バスターミナルからの路線バスで行けます。潮の流れが速いため湾内は遊泳禁止です。サンゴはグラスボートから見ましょう。",
    insider: "小島にはそれぞれ島言葉の名前と由来があります。白鷺（サイ）が休む「サイパナリ」、ビロウ（クバ）が茂っていた「クバパナリ」。「ムクパナリ（婿離）」と「ユミパナリ（嫁離）」は、湾の両岸の村の男女が悲恋の末に姿を変えたものと伝わります。潮の時間を変えてもう一度来てみてください。干潮と満潮では、同じ場所でも別の湾のように見えます。",
    season: "海の色がいちばん鮮やかなのは晩春〜秋の晴れた日。冬は北風で曇る日が多くなります。",
    shopNotes: ['川平公園の中の食堂。八重山そばや沖縄の家庭料理の定食が食べられ、展望台のすぐそばです。11:00〜16:00、木曜定休。', '湾の近くの果樹園の直売所。南国フルーツのジュースやスイーツが味わえます。10:00〜17:00。']
  });

  add({
    id: 'oki_ishi_town', name: 'Ishigaki Town: Euglena Mall & Public Market', ja: '石垣の街 ユーグレナモール・公設市場', gq: 'ユーグレナモール', area: 'Ishigaki Town',
    cats: ['food', 'culture'], lat: 24.3399, lng: 124.1581, dur: 90, time: 'any', cost: '¥', who: ['solo', 'budget', 'easy'], rain: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Ishigaki_eugrena_mall.jpg/960px-Ishigaki_eugrena_mall.jpg', 'https://commons.wikimedia.org/wiki/File:Ishigaki_eugrena_mall.jpg', 'Paipateroma', 'CC BY-SA 4.0'),
    hours: 'Arcade always open · shops mostly daytime · local-products centre on the market 2F 10:00–19:00',
    history: "Two parallel covered streets, 265 m long, form Japan's southernmost shopping arcade. They were roofed in 1988–89 and named Ayapani Mall after a Yaeyama folk song. In 2010 the naming rights went to Euglena, a company that farms the microalga euglena on Ishigaki — the first shopping-street naming-rights deal in Japan. Between the two streets stands the Ishigaki public market, built in 1987.",
    highlights: ['Fish, meat and vegetables on the market ground floor', 'Ishigaki products centre on the second floor', 'The minsa weave pattern in the arcade tiles', 'Small local shops a street or two away from the arcade'],
    tip: "Everything is a short walk from the Ishigaki Port Remote Islands Terminal, so it fits before or after a ferry. Rainy days are fine — the arcades are covered.",
    insider: "Look down: the arcade floor was retiled in 2005 with the minsa pattern, the motif of Yaeyama's traditional woven sashes. The old name Ayapani refers to the patterned feathers of the crested serpent eagle (kanmuriwashi), the bird of the islands. Locals still call the arcades by their street names, Chuo-dori and Ginza-dori.",
    shops: [
      shop('Kunatsuyu', '来夏世', 'food', 'https://tabelog.com/okinawa/A4705/A470501/47001245/', "Small family-run Yaeyama soba shop on the west side of town with a short menu of soba and juushii rice. Open Monday, Tuesday, Friday and Saturday 10:00–14:00; often sells out. Best reached by car."),
      shop('Kimi Shokudo', 'キミ食堂', 'food', 'https://tabelog.com/okinawa/A4705/A470501/47001399/', 'Neighbourhood diner in Tonoshiro serving Yaeyama soba to locals. About 10:00–16:00, closes when sold out; closed Thursdays.')
    ]
  }, {
    name: '石垣の街 ユーグレナモール・公設市場', hours: 'アーケードはいつでも · 店はおもに日中 · 市場2階の特産品販売センターは10:00〜19:00',
    history: "並行する2本の屋根つき商店街で、長さ265m、日本最南端のアーケード商店街です。1988〜89年に屋根がかかり、八重山民謡にちなむ「あやぱにモール」と名付けられました。2010年、石垣島でミドリムシを培養する企業ユーグレナがネーミングライツを取得。商店街のネーミングライツは全国で初めてでした。2本の通りのあいだに、1987年完成の石垣市公設市場があります。",
    highlights: ['市場1階の鮮魚・精肉・野菜', '2階の石垣市特産品販売センター', 'アーケードの床のミンサー柄', 'アーケードから一本入った地元の店'],
    tip: "石垣港離島ターミナルから歩いてすぐなので、船の前後に寄れます。屋根があるので雨の日も大丈夫です。",
    insider: "足もとを見てください。2005年に床のタイルがミンサー柄に張り替えられました。八重山の伝統の帯の模様です。旧名の「あやぱに」は、島の鳥カンムリワシの模様の羽のこと。地元の人はいまも「中央通り」「銀座通り」と呼んでいます。",
    shopNotes: ['市街地の西にある家族で営む八重山そばの店。そばとじゅーしーだけの短いメニューです。月・火・金・土の10:00〜14:00、売り切れが多い店。車で行くのが便利です。', '登野城の地元の食堂。地元の人が八重山そばを食べに来ます。10:00〜16:00ごろ、売り切れ次第終了、木曜定休。']
  });

  add({
    id: 'oki_ishi_miyara', local: true, name: 'Miyara Dunchi', ja: '宮良殿内', gq: '宮良殿内', area: 'Ishigaki Town',
    cats: ['culture'], lat: 24.3412, lng: 124.1597, dur: 30, time: 'any', cost: '¥', who: ['solo', 'couple', 'easy'], closed: [2], yearEnd: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Miyara-dunchi_Ishigaki_Okinawa01s3s4350.jpg/960px-Miyara-dunchi_Ishigaki_Okinawa01s3s4350.jpg', 'https://commons.wikimedia.org/wiki/File:Miyara-dunchi_Ishigaki_Okinawa01s3s4350.jpg', '663highland', 'CC BY 2.5'),
    hours: 'About 9:00–17:00, closed Tuesdays and over New Year (small fee) · garden and exterior only — check before you go',
    history: "The residence of the Miyara family, built around 1819 when Miyara Toen was the head official of the Miyara district. The house is an Important Cultural Property and its rock garden a national Place of Scenic Beauty. Under the Ryukyu Kingdom's strict rules on houses by rank, it was judged too grand for a local official and ordered rebuilt five times; the family did not comply, and in 1875 it was made to replace the tile roof with thatch (tiles returned in 1899).",
    highlights: ['The dry landscape garden of rough coral limestone', 'The hinpun screen wall behind the gate', 'A red-tiled main house of Inumaki wood', 'Stone walls around the 462-tsubo plot'],
    tip: "It is a few minutes' walk north of the arcades. Visitors see the garden and the house from outside, not the rooms.",
    insider: "The garden is the work of Shiroma Pechin, a gardener from Shuri, the royal capital — a capital-style garden brought this far south. Its 'mountains' are rough coral rocks, not the smooth stones of mainland gardens. In 1893 the explorer Sasamori Gisuke stayed here and wrote that a house and garden like this were rare in all Okinawa.",
    shops: [
      shop('Kokkara', '八重山膳符 こっかーら', 'food', 'https://tabelog.com/okinawa/A4705/A470501/47001394/', 'A husband-and-wife restaurant since 2002 serving traditional Yaeyama island cooking as a set dinner in a tatami room. Reservation only, 18:30–21:30.')
    ]
  }, {
    name: '宮良殿内', hours: '9:00〜17:00ごろ、火曜・年末年始休み（有料）· 見学は庭と外観のみ。行く前に確認を',
    history: "宮良家8世の宮良当演が宮良間切の頭職にあった1819年ごろに建てられた屋敷です。建物は国の重要文化財、庭園は国の名勝です。琉球王国では身分ごとに家の規格が厳しく決められており、頭職には不相応だとして5回も建て替えを命じられましたが従わず、1875年には茅葺への葺き替えを命じられました（1899年に瓦葺に戻されています）。",
    highlights: ['ごつごつした琉球石灰岩の枯山水庭園', '門の奥の目隠しの壁「ヒンプン」', 'イヌマキ材の赤瓦の母屋', '462坪の屋敷を囲む石垣'],
    tip: "アーケードから北へ歩いて数分です。見学は庭と外観で、部屋の中には入れません。",
    insider: "庭は首里の庭師・城間親雲上の作とされます。王府の都の庭を、はるか南の八重山に持ち込んだわけです。庭の「山」は本土の庭のような丸い石ではなく、荒々しい石灰岩。1893年に泊まった笹森儀助は、このような家と庭は沖縄県下でも珍しいと書き残しています。",
    shopNotes: ['2002年から夫婦で営む店。畳の部屋で八重山の伝統料理をコースでいただきます。完全予約制、18:30〜21:30。']
  });

  add({
    id: 'oki_ishi_tamatori', name: 'Tamatorizaki Viewpoint', ja: '玉取崎展望台', gq: '玉取崎展望台', area: 'Ibaruma',
    cats: ['view', 'nature'], lat: 24.4905, lng: 124.2789, dur: 30, time: 'any', cost: 'Free', who: ['couple', 'kids', 'budget', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/%E7%8E%89%E5%8F%96%E5%B4%8E%E3%83%8F%E3%82%A4%E3%83%93%E3%82%B9%E3%82%AB%E3%82%B9%E7%9F%B3%E5%9E%A3%E5%B3%B6P1222667.jpg/960px-%E7%8E%89%E5%8F%96%E5%B4%8E%E3%83%8F%E3%82%A4%E3%83%93%E3%82%B9%E3%82%AB%E3%82%B9%E7%9F%B3%E5%9E%A3%E5%B3%B6P1222667.jpg', 'https://commons.wikimedia.org/wiki/File:%E7%8E%89%E5%8F%96%E5%B4%8E%E3%83%8F%E3%82%A4%E3%83%93%E3%82%B9%E3%82%AB%E3%82%B9%E7%9F%B3%E5%9E%A3%E5%B3%B6P1222667.jpg', '白蛇の騎士', 'CC BY-SA 4.0'),
    hours: 'Always open',
    history: "A lookout on a low hill at the base of the long, thin Hirakubo Peninsula in the north-east of Ishigaki. From the pavilion you can follow the coast from Nohara-zaki in the south to Hirakubo-zaki, the island's northern tip.",
    highlights: ['The narrow peninsula with sea on both sides', 'Reef and lagoon colours on the Pacific side', 'Hibiscus along the short path', 'The red-roofed pavilion at the top'],
    tip: "On the road to the north cape, about 20 minutes by car from New Ishigaki Airport; a short walk up from the car park. Stop here on the way to Hirakubo-zaki.",
    insider: "Face north and you can see why the peninsula matters: it narrows so much that the East China Sea is on your left and the Pacific on your right at the same time. Most people take one photo from the pavilion; walk to the edge of the path as well, where the reef edge shows as a white line of breaking waves offshore.",
    shops: [
      shop('Tamatorizaki Gateway', '玉取崎ゲートウェイ', 'cafe', 'https://tabelog.com/okinawa/A4705/A470501/47031814/', 'Café opposite the viewpoint car park (opened 2024) with burgers, steak and drinks — handy, since there is little else on this stretch of road. 10:00–16:00.')
    ]
  }, {
    name: '玉取崎展望台', hours: 'いつでも',
    history: "石垣島の北東、細長く延びる平久保半島の付け根の高台にある展望台です。あずまやからは、南の野原崎から島の最北端・平久保崎まで海岸線を見渡せます。",
    highlights: ['両側を海にはさまれた細い半島', '太平洋側のサンゴ礁と礁湖の色', '遊歩道のハイビスカス', '頂上の赤瓦のあずまや'],
    tip: "北の岬へ向かう途中、新石垣空港から車で約20分。駐車場から少し歩いて上ります。平久保崎へ行く途中に寄るのがおすすめです。",
    insider: "北を向くと、この半島の細さがよく分かります。左に東シナ海、右に太平洋が同時に見えます。多くの人はあずまやから1枚撮って帰りますが、遊歩道の端まで歩いてみてください。沖合で白く砕ける波の線が、サンゴ礁の縁です。",
    shopNotes: ['展望台の駐車場の向かいのカフェ（2024年開業）。バーガーやステーキ、飲み物があります。この道沿いは店が少ないので助かります。10:00〜16:00。']
  });

  add({
    id: 'oki_ishi_hirakubo', name: 'Cape Hirakubo & Lighthouse', ja: '平久保崎・平久保埼灯台', gq: '平久保埼灯台', area: 'Hirakubo',
    cats: ['view', 'nature'], lat: 24.6089, lng: 124.3150, dur: 45, time: 'any', cost: 'Free', who: ['couple', 'solo', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Hirakubosaki_Lighthouse_20131012.jpg/960px-Hirakubosaki_Lighthouse_20131012.jpg', 'https://commons.wikimedia.org/wiki/File:Hirakubosaki_Lighthouse_20131012.jpg', 'Nicholas Wang', 'CC BY-SA 2.0'),
    hours: 'Always open',
    history: "The northern tip of Ishigaki. The white lighthouse was built in 1965 by the Ryukyu Government, when the islands were under US administration. In 2016 it became the first lighthouse in Okinawa named a 'Lovers' Lighthouse'. Nearby is the Hirakubo watch-post, a 17th-century beacon site that is part of a national historic site.",
    highlights: ['Turquoise sea on three sides of the cape', 'The small island of Daichibanare just offshore', 'The white lighthouse on the green headland', 'Wide skies — a good place for stars on clear nights'],
    tip: "Make it the far end of a round-the-island drive: up the west coast past Kabira, back down the east side via Tamatorizaki and Shiraho. There are few shops up here.",
    insider: "In the 17th century the Ryukyu authorities kept look-outs (tomidai) on high points across the southern islands to watch for ships and pass signals by fire. The Hirakubo look-out is one of them — part of the national historic site 'Sakishima beacon sites'. Standing at the cape, you are on the same job's lookout spot. The north of Ishigaki lies inside the Dark Sky Park, so on a clear, moonless night the sky here is very dark.",
    season: "Calmest from spring to early summer; in winter the north wind can be strong at the cape."
  }, {
    name: '平久保崎・平久保埼灯台', hours: 'いつでも',
    history: "石垣島の最北端です。白い灯台は、アメリカ統治下の1965年に琉球政府が建てました。2016年には沖縄県で初めて「恋する灯台」に認定。近くには17世紀の烽火の跡「平久保遠見台」があり、国の史跡の一部です。",
    highlights: ['岬の三方に広がるターコイズの海', '沖の小島・大地離島', '緑の岬に立つ白い灯台', '晴れた夜は星を見るのにもよい場所'],
    tip: "島一周ドライブの折り返し地点にしましょう。西海岸を川平経由で北上し、帰りは東側を玉取崎・白保経由で戻るのがおすすめ。このあたりは店が少ないので注意を。",
    insider: "17世紀、琉球王府は先島の島々の高台に「遠見台」を置き、船を見張って烽火で知らせました。平久保遠見台はその一つで、国の史跡「先島諸島火番盛」の構成資産です。岬に立つと、昔の見張り番と同じ場所から海を見ていることになります。石垣島北部は星空保護区に含まれ、晴れた新月の夜はとても暗い空になります。",
    season: "春〜初夏は穏やか。冬は北風が強い日があります。"
  });

  add({
    id: 'oki_ishi_shiraho', local: true, name: 'Shiraho Reef & Village', ja: '白保の海と集落', gq: 'しらほサンゴ村', area: 'Shiraho',
    cats: ['nature', 'culture'], lat: 24.3527, lng: 124.2409, dur: 90, time: 'morning', cost: 'Free', who: ['solo', 'couple', 'kids'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Shirahoreef.jpg/960px-Shirahoreef.jpg', 'https://commons.wikimedia.org/wiki/File:Shirahoreef.jpg', 'Papakuro at Japanese Wikipedia', 'CC BY 3.0'),
    hours: 'Village and shore always open · snorkel tours depend on the tide',
    history: "A fringing reef runs along Ishigaki's east coast; the stretch off Shiraho village is known as the Shiraho reef, with over 120 kinds of coral. A 1987 IUCN survey found its blue coral colony to be the largest in the Northern Hemisphere. A plan to build the new airport on the reef met strong opposition, and the airport was finally built on land at Mt Kara; it opened in 2013. Part of the sea here is a marine park zone of the national park.",
    highlights: ['Blue coral and microatolls in the shallow lagoon', 'Stone-walled lanes and fukugi trees in the village', 'WWF\'s coral reef centre Shiraho Sango-mura', 'A quiet beach right next to the airport'],
    tip: "Right next to New Ishigaki Airport. Join a local snorkel tour at high tide; at low tide, walk the shore but do not step on coral or take anything from the reef.",
    insider: "Villagers call this sea 'the sea of treasure' and 'the sea that passes on life'. In 2006 they wrote their own rules for using the reef (the Shiraho Yuratiku charter), and local guides follow them — one reason to book a Shiraho-based tour rather than one that drives in from elsewhere. In the village, look at the low stone walls of piled coral rock and the fukugi windbreak trees that shelter the houses from typhoons.",
    season: "Snorkelling is best in the warm months; check the tide table — the lagoon is very shallow at low water.",
    shops: [
      shop('Shiraho Shokudo', '白保食堂', 'food', 'https://tabelog.com/okinawa/A4705/A470501/47001676/', 'Village diner serving Yaeyama soba and shaved ice, a stop on drives up the east coast. Lunch only, 11:30–14:00, Tuesday to Saturday.')
    ]
  }, {
    name: '白保の海と集落', hours: '集落と海岸はいつでも · シュノーケルツアーは潮しだい',
    history: "石垣島の東海岸には裾礁が続き、白保集落の沖は「白保サンゴ礁」と呼ばれます。120種以上のサンゴが見られ、1987年の国際自然保護連合（IUCN）の調査では、アオサンゴの群落が北半球最大規模とされました。この海を埋め立てて新空港をつくる計画には強い反対が起き、空港は最終的にカラ岳の陸上に建設され、2013年に開港しました。沖の一部は国立公園の海域公園地区です。",
    highlights: ['浅い礁湖のアオサンゴとマイクロアトール', '石垣とフクギの集落の路地', 'WWFのサンゴ礁保護研究センター「しらほサンゴ村」', '空港のすぐ隣の静かな浜'],
    tip: "新石垣空港のすぐ隣です。満潮の時間に地元のシュノーケルツアーへ。干潮時に浜を歩くときは、サンゴを踏まない・持ち帰らないこと。",
    insider: "白保の人たちはこの海を「宝の海」「命つぎの海」と呼びます。2006年には、海の使い方を自分たちで決めた「白保ゆらてぃく憲章」をつくり、地元のガイドはそれに沿って案内しています。よそから来るツアーより、白保のツアーを選ぶ理由の一つです。集落では、サンゴ石を積んだ低い石垣と、台風から家を守るフクギの屋敷林に注目してください。",
    season: "シュノーケルは暖かい季節がよい時期。干潮時の礁湖はとても浅いので、潮見表を確認しましょう。",
    shopNotes: ['集落の食堂。八重山そばやかき氷があり、東海岸ドライブの途中に寄れます。昼のみ11:30〜14:00、火〜土曜の営業。']
  });

  add({
    id: 'oki_ishi_banna', local: true, name: 'Banna Park', ja: 'バンナ公園', gq: 'バンナ公園', area: 'Banna',
    cats: ['nature', 'view'], lat: 24.3778, lng: 124.1644, dur: 60, time: 'any', cost: 'Free', who: ['kids', 'budget', 'couple'], yearEnd: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Banna_Park_south_gate%2C_Ishigaki%2C_Okinawa.jpg/960px-Banna_Park_south_gate%2C_Ishigaki%2C_Okinawa.jpg', 'https://commons.wikimedia.org/wiki/File:Banna_Park_south_gate,_Ishigaki,_Okinawa.jpg', 'M108t', 'CC BY 4.0'),
    hours: 'Park 9:00–21:00 (insect museum 10:00–16:30, closed Thursdays) · closed over New Year',
    history: "A prefectural forest park of about 290 hectares around Mt Banna (230 m), about 4 km north of Ishigaki town. The forest was kept uncut for more than 20 years after the war, so it is unusually wild for a park so close to town. Collecting plants or animals is not allowed.",
    highlights: ["The 'emerald sea' lookout over the town and reef", 'The Banna Skyline road along the ridge', 'Butterfly garden and bird-watching hides', 'Forest trails'],
    tip: "Just north of town — a good first or last stop on a car day, or a quiet walk when the beaches are too hot.",
    insider: "Come on a spring evening: the park's 'firefly road' is one of the places to see the tiny Yaeyama hime-botaru, a firefly that flashes on the forest floor from spring to early summer. Use a red light or none at all, and stay on the path. By day, the lookouts on the ridge show the whole southern coast and, on clear days, the islands of Taketomi and Iriomote beyond.",
    season: "Spring to early summer: Yaeyama hime-botaru fireflies on the forest floor after dusk."
  }, {
    name: 'バンナ公園', hours: '9:00〜21:00（世界の昆虫館は10:00〜16:30、木曜休館）· 年末年始休園',
    history: "石垣の市街地の北約4km、標高230mのバンナ岳を囲む約290haの県営の森林公園です。戦後20年以上伐採が禁じられていたため、街のすぐ近くなのに自然の豊かな森が残っています。動植物の採集は禁止です。",
    highlights: ['街とサンゴ礁を見下ろす「エメラルドの海を見る展望台」', '尾根を走るバンナスカイライン', '蝶園と渡り鳥観察所', '森の散策路'],
    tip: "市街地のすぐ北です。車で回る日の最初か最後に、または浜が暑すぎる時間の静かな散歩にどうぞ。",
    insider: "春の夜に来てみてください。園内の「ホタル街道」は、春〜初夏に林床で光る小さなヤエヤマヒメボタルが見られる場所です。ライトは赤いものか消して、道から外れないように。昼は尾根の展望台から南海岸が一望でき、晴れた日には竹富島や西表島も見えます。",
    season: "春〜初夏、日没後に林床でヤエヤマヒメボタルが光ります。"
  });

  add({
    id: 'oki_ishi_stars', name: 'Starry Sky & Ishigakijima Astronomical Observatory', ja: '星空と石垣島天文台', gq: '石垣島天文台', area: 'Banna',
    cats: ['night', 'nature', 'experience'], lat: 24.3734, lng: 124.1393, dur: 90, time: 'night', cost: '¥', who: ['kids', 'couple'], closed: [1, 2], yearEnd: true, late: true,
    book: 'rec',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Ishigaki_tenmondai.jpg/960px-Ishigaki_tenmondai.jpg', 'https://commons.wikimedia.org/wiki/File:Ishigaki_tenmondai.jpg', 'Paipateroma', 'CC BY-SA 3.0'),
    hours: 'Observatory in the daytime (closed Mondays, Tuesdays and over New Year) · stargazing sessions on weekend and holiday evenings by phone reservation — check the official site',
    history: "In 2018 Iriomote-Ishigaki National Park — northern Ishigaki and all of Taketomi town — became Japan's first International Dark Sky Park. The Ishigakijima Astronomical Observatory opened on Mt Maeseda in 2006. Its 105 cm telescope, nicknamed Murikabushi (the local word for the Pleiades), is the largest optical telescope in Kyushu and Okinawa.",
    highlights: ['Planets and nebulae through the 105 cm Murikabushi telescope', '4D digital universe shows in the Star Learning Room', 'The Milky Way over dark beaches in the north of the island', 'The Southern Cross low on the southern horizon'],
    tip: "Book the weekend stargazing session by phone in advance. For your own stargazing, drive north of Kabira or to Hirakubo, turn off your headlights and give your eyes 15 minutes to adjust.",
    insider: "Ishigaki lies far enough south to see the Southern Cross: all four stars rise above the horizon from about December to June, sitting only about nine degrees above the sea, so you need a clear view south. Around early May it is highest at about 22:30. Check the moon phase before you plan — a full moon washes out the Milky Way even under a dark-sky park.",
    season: "Southern Cross season is about December to June, best in May and early June. Summer brings the Milky Way overhead."
  }, {
    name: '星空と石垣島天文台', hours: '天文台は日中に公開（月・火曜と年末年始休館）· 観望会は土日祝の夜、電話で予約。公式サイトで確認を',
    history: "2018年、西表石垣国立公園（石垣島北部と竹富町全域）が、日本で初めて国際ダークスカイ協会の「星空保護区」に認定されました。石垣島天文台は2006年に前勢岳の山頂に開設。口径105cmの望遠鏡の愛称は「むりかぶし」（沖縄の言葉で、すばる）で、九州・沖縄で最大の光学望遠鏡です。",
    highlights: ['105cm望遠鏡「むりかぶし」で見る惑星や星雲', '「星空学びの部屋」の4次元デジタル宇宙', '島の北部の暗い浜で見る天の川', '南の水平線近くの南十字星'],
    tip: "週末の観望会は事前に電話で予約を。自分で星を見るなら、川平より北や平久保まで行き、ライトを消して目を15分ほど慣らしましょう。",
    insider: "石垣島は南十字星が見えるほど南にあります。4つの星すべてが見えるのは12月ごろ〜6月ごろで、高度約9度と水平線すれすれなので、南が開けた場所が必要です。5月初めなら22時30分ごろがいちばん高くなります。予定を立てる前に月齢も確認を。満月の夜は星空保護区でも天の川が見えにくくなります。",
    season: "南十字星は12月ごろ〜6月ごろ、見ごろは5月〜6月中旬。夏は天の川が頭上に。"
  });

  add({
    id: 'oki_ishi_minyo', name: 'Misaki-cho Nights & Yaeyama Folk Songs', ja: '美崎町の夜と八重山民謡', gq: '美崎町 石垣市', area: 'Ishigaki Town',
    cats: ['night', 'culture', 'food'], lat: 24.3391, lng: 124.1560, dur: 120, time: 'night', cost: '¥¥', who: ['couple', 'solo'], late: true, rain: true, book: 'rec',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/2015-12-16_Misaki-cho%2CIshigaki%2COkinawa_%E7%9F%B3%E5%9E%A3%E5%B8%82%E7%BE%8E%E5%B4%8E%E7%94%BA_DSCF2174.jpg/960px-2015-12-16_Misaki-cho%2CIshigaki%2COkinawa_%E7%9F%B3%E5%9E%A3%E5%B8%82%E7%BE%8E%E5%B4%8E%E7%94%BA_DSCF2174.jpg', 'https://commons.wikimedia.org/wiki/File:2015-12-16_Misaki-cho,Ishigaki,Okinawa_%E7%9F%B3%E5%9E%A3%E5%B8%82%E7%BE%8E%E5%B4%8E%E7%94%BA_DSCF2174.jpg', '松岡明芳', 'CC BY-SA 4.0'),
    hours: 'Bars and live-music izakaya mostly from about 18:00 to late',
    history: "Misaki-cho, the blocks between the arcades and the ferry terminal, is Ishigaki's evening quarter of izakaya and bars, several with live sanshin music. Yaeyama has its own song tradition: 'Asadoya Yunta', one of the best-known Okinawan songs, began as a work song on Taketomi Island.",
    highlights: ['Live Yaeyama songs with sanshin over dinner', 'Island dishes and awamori', 'Joining the hand-clapping and dancing at the end of a set', 'A short walk back to hotels in town'],
    tip: "Reserve a table on busy nights, and ask when the live sets start. It is a five-minute walk from the Remote Islands Terminal area.",
    insider: "Listen for the difference between the old and new 'Asadoya'. The original yunta is a work song sung without instruments, men and women answering each other line by line, and it tells of Asadoya Kuyama (1722–1799), a Taketomi beauty who turned down a government official — remembered as a quiet defiance of the harsh head tax. The cheerful version most people know is a 1934 rewrite in standard Japanese. Ask the singer for a Yaeyama song rather than a main-island hit; many are glad to explain the story.",
    shops: [
      shop('Yuikaji', '島唄三線ライブ居酒屋 結風', 'bar', 'https://tabelog.com/okinawa/A4705/A470501/47012910/', 'Live-music izakaya in Misaki-cho since 2013, a few minutes from the ferry terminal, with island songs on sanshin and Okinawan dishes. 18:00–23:00, closed Tuesdays.')
    ]
  }, {
    name: '美崎町の夜と八重山民謡', hours: '居酒屋や民謡ライブの店はおもに18:00ごろ〜深夜',
    history: "アーケードと離島ターミナルのあいだの美崎町は、居酒屋やバーが集まる石垣の夜の街で、三線ライブの店もあります。八重山には独自の歌の伝統があり、沖縄の歌でも特に有名な「安里屋ユンタ」は、竹富島の労働歌から始まりました。",
    highlights: ['食事をしながら聴く三線と八重山の歌', '島料理と泡盛', 'ステージの最後のカチャーシー', '市街のホテルまで歩いて帰れる'],
    tip: "混む日は予約を。ライブの開始時間も聞いておきましょう。離島ターミナルのあたりから歩いて5分ほどです。",
    insider: "古い「安里屋ユンタ」と新しいものの違いに耳をすませてください。もとのユンタは楽器を使わず、男女が掛け合いで歌う労働歌で、役人の求婚を断った竹富島の美女・安里屋クヤマ（1722〜1799年）を歌います。厳しい人頭税への抵抗の象徴とされてきました。全国で知られる明るい歌は、1934年に標準語で作り直された「新安里屋ユンタ」です。本島のヒット曲より八重山の歌をリクエストしてみてください。歌の由来を喜んで話してくれる歌い手も多いです。",
    shopNotes: ['2013年開業、離島ターミナルから数分の美崎町の店。三線の島唄ライブと沖縄料理が楽しめます。18:00〜23:00、火曜定休。']
  });

  // ---------- Islands by ferry from Ishigaki (daytrip) ----------
  trip({
    id: 'oki_ishi_taketomi', name: 'Taketomi Village', ja: '竹富島の集落', gq: '竹富島', area: 'Taketomi',
    cats: ['culture', 'view'], lat: 24.3308, lng: 124.0855, dur: 180, time: 'morning', cost: '¥', who: ['couple', 'kids', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Taketomi%2C_Japan_%282310448093%29.jpg/960px-Taketomi%2C_Japan_%282310448093%29.jpg', 'https://commons.wikimedia.org/wiki/File:Taketomi,_Japan_(2310448093).jpg', "Minamie's Photo", 'CC BY 2.0'),
    hours: 'Village always open · ferries from about morning to early evening',
    history: "A flat island of raised coral about 6 km south of Ishigaki. Its three villages of red-tiled wooden houses, white sand lanes and coral-stone walls were selected as a national preservation district for traditional buildings in 1987. The islanders' 1986 Taketomi Charter sets out five principles — do not sell, do not dirty, do not disturb, do not destroy, and make use of — and residents help decide how the village looks.",
    highlights: ['Red-tiled houses with shisa lions on the roofs', 'White coral-sand lanes', 'Water-buffalo cart rides through the village', 'Tanadui, the autumn seed-sowing festival'],
    tip: "The fast boat from the Ishigaki Port Remote Islands Terminal takes about 15 minutes. Rent a bicycle near the port or ride a buffalo cart; the village is small enough to walk.",
    insider: "At the entrance of each village is a sunmashaa — a big banyan ringed by a stone wall that bends the road into a curve or a Y. It follows feng shui: evil spirits travel in straight lines, so the bend keeps them out. Red tiles are newer than they look: the first red-tiled house on the island was built in 1905, and in 1964 about four in ten houses were still thatched. A voluntary island entry fee of ¥300 (from 2019) goes to protecting the landscape; pay at the ticket machines in either port terminal.",
    season: "Tanadui (seed-sowing festival), a National Important Intangible Folk Cultural Property, is held each autumn, with dances and plays offered by the whole island.",
    shops: [
      shop('Takenoko', 'そば処 竹の子', 'food', 'https://tabelog.com/okinawa/A4705/A470502/47000276/', 'Yaeyama soba shop in the village since 1975, a fixture for islanders and day-trippers. 10:30–14:30, closed Saturdays and Sundays.')
    ]
  }, {
    name: '竹富島の集落', hours: '集落はいつでも · 船は朝〜夕方',
    history: "石垣島の南約6kmにある、隆起サンゴ礁の平らな島です。木造赤瓦の家、白砂の道、サンゴ石の石垣が続く3つの集落は、1987年に国の重要伝統的建造物群保存地区に選ばれました。1986年に島の人たちが定めた「竹富島憲章」には「売らない・汚さない・乱さない・壊さない・生かす」の5つの理念が書かれ、町並みは住民が参加して守っています。",
    highlights: ['屋根にシーサーをのせた赤瓦の家', '白砂の道', '集落をめぐる水牛車', '秋の祭り「種子取祭」'],
    tip: "石垣港離島ターミナルから高速船で約15分。港の近くで自転車を借りるか水牛車に乗りましょう。集落は歩いても回れる広さです。",
    insider: "集落の入口には「スンマシャー」があります。ガジュマルの大木を石垣で囲んだ広場で、道をわざと曲げたりY字にしたりしています。魔物はまっすぐ進むという風水の考えから、曲がり角で入ってこられないようにしたものです。赤瓦の家は思ったより新しく、島で最初の赤瓦の家は1905年、1964年でも主屋の約4割は茅葺でした。2019年から任意の入島料（300円）があり、景観や自然の保全に使われます。両港のターミナルの券売機で払えます。",
    season: "秋の「種子取祭（タナドゥイ）」は国の重要無形民俗文化財。島の人たち総出で芸能を奉納します。",
    shopNotes: ['1975年から集落にある八重山そばの店。島の人にも日帰りの旅人にもおなじみです。10:30〜14:30、土・日曜定休。']
  });

  trip({
    id: 'oki_ishi_nishisanbashi', name: 'Nishi-sanbashi Pier & Kondoi Beach', ja: '西桟橋・コンドイ浜', gq: '竹富島西桟橋', area: 'Taketomi',
    cats: ['view', 'nature'], lat: 24.3315, lng: 124.0794, dur: 120, time: 'evening', cost: 'Free', who: ['couple', 'kids', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/2016-02-27_Nishi-sanbashi%28West_jetty%29_in_Taketomi_island_%E7%AB%B9%E5%AF%8C%E5%B3%B6%E8%A5%BF%E6%A1%9F%E6%A9%8B_DSCF2935a.jpg/960px-2016-02-27_Nishi-sanbashi%28West_jetty%29_in_Taketomi_island_%E7%AB%B9%E5%AF%8C%E5%B3%B6%E8%A5%BF%E6%A1%9F%E6%A9%8B_DSCF2935a.jpg', 'https://commons.wikimedia.org/wiki/File:2016-02-27_Nishi-sanbashi(West_jetty)_in_Taketomi_island_%E7%AB%B9%E5%AF%8C%E5%B3%B6%E8%A5%BF%E6%A1%9F%E6%A9%8B_DSCF2935a.jpg', '松岡明芳', 'CC BY-SA 4.0'),
    hours: 'Always open',
    history: "Nishi-sanbashi, the West Pier, was rebuilt in its present form in 1950 so islanders could sail to Iriomote to farm rice — Taketomi's coral soil cannot grow it. It was registered as a Tangible Cultural Property in 2005. A short ride south, Kondoi Beach is the island's main swimming beach, and Kaiji Beach next to it is known for star sand.",
    highlights: ['Sunset at the end of the long concrete pier', 'The shallow turquoise lagoon of Kondoi Beach', 'Star-shaped sand at Kaiji Beach', 'Iriomote and Kohama on the horizon'],
    tip: "Check the last ferry back to Ishigaki before staying for sunset, or stay the night on Taketomi. Kondoi is very shallow at low tide — good for small children.",
    insider: "Stand at the end of the pier and look west: the island on the horizon is Iriomote, where Taketomi farmers sailed every season to grow rice to pay their taxes, a practice that continued until around the 1972 reversion to Japan. The pier is a monument to that commute, not to sunsets. The 'stars' at Kaiji Beach are the shells of tiny single-celled creatures; leave them on the beach for others to find.",
    season: "Sunsets are best when the sun sets over the sea in the west, roughly spring to autumn; Kondoi is a swimming beach in the warm months.",
    shops: [
      shop('Cafe Teedun Shidame-kan', 'カフェテードゥン しだめー館', 'cafe', 'https://tabelog.com/okinawa/A4705/A470502/47001896/', 'Café and diner in the village, using the island name "Teedun", for lunch or a cold drink between the village and the beaches. 11:00–13:30 and 18:30–20:00.')
    ]
  }, {
    name: '西桟橋・コンドイ浜', hours: 'いつでも',
    history: "西桟橋は1950年、島の人が西表島へ稲作に通うために今の形に整えられました。サンゴの土の竹富島では米がつくれないからです。2005年に登録有形文化財になりました。少し南のコンドイ浜は島いちばんの海水浴場で、隣のカイジ浜は星砂で知られます。",
    highlights: ['長いコンクリートの桟橋の先で見る夕日', 'コンドイ浜の浅いターコイズの礁湖', 'カイジ浜の星の形の砂', '水平線の西表島と小浜島'],
    tip: "夕日まで残るなら石垣へ戻る最終便を確かめるか、竹富島に泊まりましょう。コンドイ浜は干潮時はとても浅く、小さな子ども向きです。",
    insider: "桟橋の先に立って西を見てください。水平線の島は西表島。竹富の農民は年貢の米をつくるため、季節ごとに舟で西表へ通いました。この「通耕」は本土復帰（1972年）前後まで続きました。西桟橋は夕日のためではなく、その通い船の記念碑なのです。カイジ浜の「星」は小さな単細胞生物の殻。次の人のために浜に残しておきましょう。",
    season: "海に夕日が沈むのはおよそ春〜秋。コンドイ浜は暖かい季節の海水浴場です。",
    shopNotes: ['集落の中のカフェ・食堂。集落と浜のあいだに、昼ごはんや冷たい飲み物で休めます。11:00〜13:30、18:30〜20:00。']
  });

  trip({
    id: 'oki_ishi_urauchi', name: 'Urauchi River & Mariudu Falls (Iriomote)', ja: '浦内川とマリユドゥの滝（西表島）', gq: '浦内川観光', area: 'Iriomote',
    cats: ['nature', 'experience'], lat: 24.4031, lng: 123.7787, dur: 180, time: 'morning', cost: '¥¥', who: ['couple', 'solo', 'kids'],
    heritage: { en: 'Amami-Oshima Island, Tokunoshima Island, Northern part of Okinawa Island, and Iriomote Island', ja: '奄美大島、徳之島、沖縄島北部及び西表島' },
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Urauchi_River_Iriomote_2007-04-05.jpg/960px-Urauchi_River_Iriomote_2007-04-05.jpg', 'https://commons.wikimedia.org/wiki/File:Urauchi_River_Iriomote_2007-04-05.jpg', 'Geomr', 'CC BY-SA 3.0'),
    hours: 'Sightseeing boats run several times a day in the daytime — check times with the operator',
    history: "The longest river in Okinawa Prefecture. At high tide sea water reaches about 8 km upstream, and mangroves line the estuary. About 400 kinds of fish live in its brackish water. A sightseeing boat goes 8 km upriver to the Gunkan-iwa landing, from where a forest trail leads to the two-step Mariudu Falls and Kanpire Falls. Iriomote became part of a World Natural Heritage site in 2021.",
    highlights: ['Boat ride up the jungle river past mangroves', 'Forest walk to the Mariudu Falls lookout', 'Kanpire Falls, a long run of rapids over flat rock', 'Subtropical forest of the World Heritage island'],
    tip: "Fast boats from Ishigaki take about 40–50 minutes to Uehara or Ohara port. The boat landing is near Urauchi Bridge on the north coast. Wear shoes for a muddy trail and allow about half a day for the falls course.",
    insider: "In the Ryukyu Kingdom the upper Urauchi was a sacred area: an 18th-century record says fire and eating were forbidden there in early summer and people had to take off their hats. Walk with that in mind. In winter, north winds often cancel the boats to Uehara; passengers are then sent to Ohara port on the south side and driven across by bus, which takes about an hour, so leave slack in your plans. Drive slowly on the island — it is the only home of the endangered Iriomote cat.",
    season: "The forest is lush all year; from about May to September it is hot and humid on the trail, so start early and carry water.",
    shops: [
      shop('Iriomote no Shonen', '西表の少年', 'cafe', 'https://tabelog.com/okinawa/A4705/A470502/47021255/', 'Small café a minute from Uehara port, for coffee and a snack before or after the boat. 8:00–17:00; closed for winter from December to March.')
    ]
  }, {
    name: '浦内川とマリユドゥの滝（西表島）', hours: '遊覧船は日中に何便か運航 · 時刻は運航会社に確認を',
    history: "沖縄県でいちばん長い川です。満潮時には河口から約8kmまで海水がさかのぼり、河口にはマングローブ林が広がります。汽水域には約400種の魚が暮らします。遊覧船で8km上流の軍艦岩の船着場まで行き、そこから森の道を歩くと、二段の「マリユドゥの滝」と「カンピレーの滝」があります。西表島は2021年に世界自然遺産になりました。",
    highlights: ['マングローブの間をさかのぼるジャングルの川の船旅', 'マリユドゥの滝の展望台への森歩き', '平らな岩を流れ下るカンピレーの滝', '世界遺産の島の亜熱帯の森'],
    tip: "石垣島から高速船で上原港か大原港まで約40〜50分。船着場は北海岸の浦内橋のそばです。ぬかるむ道を歩ける靴で、滝のコースは半日みておきましょう。",
    insider: "琉球王国のころ、浦内川の上流は聖域でした。18世紀の記録には、初夏には火を使うことも飲食も禁じられ、かぶり物を脱ぐ決まりがあったと書かれています。そんな場所だと思って歩いてみてください。冬は北風で上原航路が欠航することが多く、その場合は南の大原港に着いてバスで移動します（1時間ほど）。予定には余裕を。島では車をゆっくり走らせてください。絶滅が心配されるイリオモテヤマネコがすむ唯一の島です。",
    season: "森は一年中緑。5〜9月ごろは道が蒸し暑いので、朝早く出て水を持ちましょう。",
    shopNotes: ['上原港から徒歩1分の小さなカフェ。船の前後のコーヒーや軽食に。8:00〜17:00、12〜3月は冬季休業です。']
  });

  trip({
    id: 'oki_ishi_yubu', name: 'Yubu Island by Water-Buffalo Cart (Iriomote)', ja: '由布島の水牛車（西表島）', gq: '由布島', area: 'Iriomote',
    cats: ['experience', 'nature'], lat: 24.3428, lng: 123.9336, dur: 120, time: 'any', cost: '¥¥', who: ['kids', 'couple', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Yubu_Island_Okinawa_Pref_Japan24n4200.jpg/960px-Yubu_Island_Okinawa_Pref_Japan24n4200.jpg', 'https://commons.wikimedia.org/wiki/File:Yubu_Island_Okinawa_Pref_Japan24n4200.jpg', '663highland', 'CC BY 2.5'),
    hours: 'Daytime (water-buffalo carts and the botanical garden)',
    history: "A tiny island of sand about 0.5 km off the east coast of Iriomote, its name thought to come from the local word for a sandbar. Settlers came from Taketomi and Kuroshima after the war, but a typhoon flooded the whole island in 1969 and most families moved across to Iriomote. Palm planting began, and since 1981 the island has been a subtropical botanical garden.",
    highlights: ['Crossing the shallow sea in a water-buffalo cart', 'Palms and subtropical flowers in the garden', 'Views across to Kohama Island'],
    tip: "By bus it is about 23 minutes from Ohara port to the Yubu water-buffalo stop (about 15–20 minutes by car). The cart ride takes 10–15 minutes each way.",
    insider: "The water is usually below an adult's knee and only about 1 m even at high tide — which is why buffalo carts, not boats, became the island's link to Iriomote. On calm days at low tide you can even walk across in about five minutes. Today the island has more water buffalo than registered residents.",
    shops: [
      shop('Yubujima Chaya', '由布島茶屋', 'sweets', 'https://tabelog.com/okinawa/A4705/A470502/47012191/', 'Tea house on the island with gelato and drinks, a ten-minute walk from where the carts arrive. Daily 10:15–16:00.')
    ]
  }, {
    name: '由布島の水牛車（西表島）', hours: '日中（水牛車と植物園）',
    history: "西表島の東岸から約0.5kmの砂の小島です。島名は砂州を表す島言葉「ユブ」から来たと考えられています。戦後、竹富島や黒島から人が移り住みましたが、1969年の台風で島全体が水没し、多くの家族が対岸の西表島へ移りました。その後ヤシが植えられ、1981年から島全体が亜熱帯植物園になっています。",
    highlights: ['水牛車で浅い海を渡る', '植物園のヤシと南国の花', '対岸に見える小浜島'],
    tip: "大原港からバスで約23分、「由布水牛車乗場」で降ります（車なら15〜20分）。水牛車は片道10〜15分です。",
    insider: "海は大人のひざ下ほどで、満潮でも1mほど。だから船ではなく水牛車が島と西表島を結ぶ足になりました。潮が引いて波の静かな日は歩いて5分ほどで渡れます。今では住民票のある人より水牛のほうが多い島です。",
    shopNotes: ['島の中の茶屋。ジェラートや飲み物があり、水牛車の到着場所から歩いて10分ほど。毎日10:15〜16:00。']
  });

  trip({
    id: 'oki_ishi_nakama', name: 'Nakama River Mangroves (Iriomote)', ja: '仲間川のマングローブ（西表島）', gq: '仲間川', area: 'Iriomote',
    cats: ['nature', 'experience'], lat: 24.2733, lng: 123.8867, dur: 90, time: 'any', cost: '¥¥', who: ['kids', 'couple', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Nakama_River_Iriomote_Okinawa_Japan03s3.jpg/960px-Nakama_River_Iriomote_Okinawa_Japan03s3.jpg', 'https://commons.wikimedia.org/wiki/File:Nakama_River_Iriomote_Okinawa_Japan03s3.jpg', '663highland', 'CC BY 2.5'),
    hours: 'Cruises and canoe tours in the daytime, depending on the tide',
    history: "A slow, winding river that reaches the sea at Ohara (Nakama) port on Iriomote's south-east. Its lower reaches hold Japan's largest area of mangrove forest — the Nakama River Natural Protected Area — and on the slopes upstream grows a nationally protected colony of Yaeyama palms. The villages at its mouth, Ohara and Otomi, were settled by migrants in 1938–41 and 1952.",
    highlights: ['Boat cruise through Japan\'s largest mangrove forest', 'Three kinds of mangrove trees side by side', 'Yaeyama palm colony on the hillsides', 'Canoeing on calm water'],
    tip: "Cruises start right by Ohara port, so this fits neatly before the fast boat back to Ishigaki (about 40–50 minutes). Ask whether the tide is high enough for the longer course.",
    insider: "The tour operators here signed their own agreement — recognised by Okinawa Prefecture in 2004 — that limits boat speeds and the number of motorboats and bans collecting wildlife, so the slow pace is deliberate. Watch the roots: the different mangroves grow knee-shaped or stilt-like roots to breathe in the mud, and you can often tell the trees apart from the boat by their roots alone.",
    shops: [
      shop('Shokudo Mitsuhachi', '食堂 満八', 'food', 'https://tabelog.com/okinawa/A4705/A470502/47001047/', 'Local diner near Ohara port serving Yaeyama soba and set meals at modest prices. 11:30–14:00 and 18:00–22:00, closed Mondays.')
    ]
  }, {
    name: '仲間川のマングローブ（西表島）', hours: '遊覧船・カヌーは日中、潮しだい',
    history: "西表島の南東、大原（仲間）港に注ぐ、ゆるやかに蛇行する川です。下流には日本最大の面積のマングローブ林があり「仲間川天然保護区域」として国の天然記念物。中流の斜面にはヤエヤマヤシの群落（国の天然記念物）があります。河口の大原と大富は、1938〜41年と1952年の入植でできた集落です。",
    highlights: ['日本最大のマングローブ林をめぐる遊覧船', '並んで生える何種類ものマングローブ', '斜面のヤエヤマヤシ群落', '静かな川でのカヌー'],
    tip: "遊覧船は大原港のすぐそばから出るので、石垣へ戻る高速船（約40〜50分）の前に組み込めます。長いコースに行ける潮か、受付で聞いてみましょう。",
    insider: "この川のツアー業者は、船の速度やエンジン船の数の制限、生きものの採集禁止などを定めた協定を自分たちで結び、2004年に沖縄県の認定を受けています。ゆっくり進むのはわざとです。根に注目してください。泥の中で息をするため、ひざのような根、タコの足のような根と、木の種類ごとに形が違い、船の上からでも根で見分けられます。",
    shopNotes: ['大原港の近くの地元の食堂。八重山そばや定食が手ごろに食べられます。11:30〜14:00、18:00〜22:00、月曜定休。']
  });

  trip({
    id: 'oki_ishi_kohama', local: true, name: 'Kohama Island', ja: '小浜島', gq: '小浜島 大岳', area: 'Kohama',
    cats: ['view', 'nature'], lat: 24.3469, lng: 123.9785, dur: 180, time: 'any', cost: '¥', who: ['couple', 'solo'],
    photo: P('https://upload.wikimedia.org/wikipedia/commons/d/d7/Suger_load_Kohama_Island_Okinawa%2CJAPAN.jpg', 'https://commons.wikimedia.org/wiki/File:Suger_load_Kohama_Island_Okinawa,JAPAN.jpg', 'Si-take.', 'CC BY-SA 3.0'),
    hours: 'Island always open · ferries in the daytime',
    history: "A small island in the middle of the Yaeyama group, called 'the navel of Yaeyama'. It became known across Japan as the setting of the 2001 NHK morning drama 'Churasan'. Large resorts take up about a fifth of the island, but the old village in the middle and its sugar-cane fields keep a slow pace.",
    highlights: ['Ufudaki (99.8 m), the highest point, with a view of most of the Yaeyama Islands', 'The straight road through the cane fields', 'The old village at the centre of the island', 'Yubu and Iriomote across the strait'],
    tip: "The fast boat from Ishigaki takes about 25–30 minutes. Rent a bicycle, scooter or car near the port.",
    insider: "Climb Ufudaki first: from the top you can pick out Ishigaki, Taketomi, Iriomote and smaller islands all around, which is why Kohama is called the navel of Yaeyama — it helps the whole island group make sense. Then ride the cane-field road downhill towards the sea; it is known as the Sugar Road.",
    season: "Sugar cane is harvested in winter to early spring; the fields are tallest just before."
  }, {
    name: '小浜島', hours: '島はいつでも · 船は日中',
    history: "八重山の島々のほぼ真ん中にある小さな島で、「八重山のへそ（てんぶす）」と呼ばれます。2001年のNHK連続テレビ小説『ちゅらさん』の舞台になって全国に知られました。島の約5分の1は大きなリゾートですが、中央の集落とサトウキビ畑には、のんびりした時間が流れています。",
    highlights: ['島の最高地点・大岳（99.8m）から見る八重山の島々', 'サトウキビ畑をまっすぐ走る道', '島の真ん中の古い集落', '海峡の向こうの由布島と西表島'],
    tip: "石垣島から高速船で約25〜30分。港の近くで自転車・バイク・車を借りましょう。",
    insider: "まず大岳に登ってください。頂上からは石垣島、竹富島、西表島やまわりの小さな島々が見分けられ、なぜ小浜島が「八重山のへそ」と呼ばれるのかが分かります。八重山全体の地図が頭に入ります。そのあと、海へ向かって畑の道を下りましょう。「シュガーロード」と呼ばれる道です。",
    season: "サトウキビの収穫は冬〜早春。収穫前がいちばん背が高くなります。"
  });

  // ---------- Miyako ----------
  add({
    id: 'oki_miya_maehama', name: 'Yonaha Maehama Beach', ja: '与那覇前浜', gq: '与那覇前浜ビーチ', area: 'Yonaha',
    cats: ['nature', 'view'], lat: 24.7360, lng: 125.2612, dur: 120, time: 'any', cost: 'Free', who: ['kids', 'couple', 'budget', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Yonaha_Beach_%2851924567580%29.jpg/960px-Yonaha_Beach_%2851924567580%29.jpg', 'https://commons.wikimedia.org/wiki/File:Yonaha_Beach_(51924567580).jpg', 'Raita Futo from Tokyo, Japan', 'CC BY 2.0'),
    hours: 'Always open · lifeguards and jellyfish nets in the swimming season',
    history: "About 7 km of white sand on the south-west tip of Miyako Island, called Maipama by locals. Kurima Bridge leads from its south-east end to Kurima Island across the water. It has often topped rankings of Japan's best beaches. Storms, especially the 2018 typhoons, have eaten into the sand in places.",
    highlights: ['Fine white sand stretching for kilometres', 'Kurima Bridge and Kurima Island across the shallows', 'Clear, gently shelving water for swimming', 'Sunset over the sea'],
    tip: "Free parking, showers and changing rooms are at the south-east end, near Kurima Bridge. Swim inside the jellyfish nets in summer.",
    insider: "Drive across Kurima Bridge and look back: the observation tower on Kurima Island shows the whole curve of Maehama, which you cannot see from the sand itself. The beach is the start of the All Japan Triathlon Miyako each April, and it is where Miyako's official sea-opening ceremony is held. Walk away from the facilities at the south-east end and the beach empties quickly.",
    season: "Swimming season with lifeguards is summer; spring and autumn are quieter and still warm."
  }, {
    name: '与那覇前浜', hours: 'いつでも · 海水浴シーズンは監視員とクラゲネットあり',
    history: "宮古島の南西端に約7km続く白い砂浜で、地元では「マイパマ」と呼ばれます。南東の端からは来間大橋が来間島へ延びています。日本のベストビーチのランキングで何度も1位になっています。2018年の台風以降、場所によっては砂の浸食が進んでいます。",
    highlights: ['何kmも続くきめ細かな白砂', '浅瀬の向こうの来間大橋と来間島', '遠浅で泳ぎやすい透明な海', '海に沈む夕日'],
    tip: "無料駐車場・シャワー・更衣室は南東の端、来間大橋のそばにあります。夏はクラゲネットの内側で泳ぎましょう。",
    insider: "来間大橋を渡って振り返ってみてください。来間島の展望台からは、浜にいては見えない前浜の弧の全体が見えます。毎年4月の全日本トライアスロン宮古島大会のスタート地点で、宮古島の海開きもここで行われます。施設のある南東の端から離れて歩くと、すぐに人が少なくなります。",
    season: "監視員のいる海水浴シーズンは夏。春と秋は暖かく、すいています。"
  });

  add({
    id: 'oki_miya_irabu', name: 'Irabu Bridge & Irabu Island', ja: '伊良部大橋・伊良部島', gq: '伊良部大橋', area: 'Irabu',
    cats: ['view', 'nature'], lat: 24.7992, lng: 125.2333, dur: 90, time: 'any', cost: 'Free', who: ['couple', 'kids', 'budget', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Miyako%27s_Irabu_Bridge_%2852204268416%29.jpg/960px-Miyako%27s_Irabu_Bridge_%2852204268416%29.jpg', "https://commons.wikimedia.org/wiki/File:Miyako's_Irabu_Bridge_(52204268416).jpg", 'Raita Futo from Tokyo, Japan', 'CC BY 2.0'),
    hours: 'Always open (the bridge closes in strong storms)',
    history: "Opened on 31 January 2015, the 3,540 m Irabu Bridge links Miyako with Irabu Island. It is the longest toll-free bridge in Japan and the longest linking two remote islands. A pipe under the deck carries water from Miyako's underground dams to Irabu.",
    highlights: ['Driving the gentle curve of the bridge over blue sea', 'The high central span built for ships', 'Views back from the hills of Irabu', 'Irabu\'s fishing port and quiet coast'],
    tip: "The bridge starts near Hirara, Miyako's town. Do not stop on the bridge — parking in the middle is prohibited; pull in at the car parks at either end for photos.",
    insider: "The bridge was born of a disaster: in 1940 a ferry between Hirara and Irabu capsized and 73 people died, and the disaster became the starting point of the islanders' long campaign for a bridge. Before it opened, Irabu relied on boats; now the old ferry company runs sightseeing cruises around the bridge instead. For the classic view, look back from the hills on the Irabu side rather than from the bridge itself.",
    shops: [
      shop('Koja Soba-ya', '古謝そば屋', 'food', 'https://tabelog.com/okinawa/A4705/A470503/47000106/', 'Miyako soba shop dating from 1932, in Shimozato on the Hirara side, about 10 minutes by car from the airport. 11:00–16:00, closed Wednesdays.'),
      shop('Irabu Soba Kame', '伊良部そば かめ', 'food', 'https://tabelog.com/okinawa/A4705/A470503/47013937/', 'Small soba shop in Nagahama on Irabu Island, for lunch after crossing the bridge. 11:00–16:00.')
    ]
  }, {
    name: '伊良部大橋・伊良部島', hours: 'いつでも（暴風時は通行止め）',
    history: "2015年1月31日に開通した全長3,540mの伊良部大橋は、宮古島と伊良部島を結びます。通行無料の橋として日本最長、離島どうしを結ぶ橋としても日本最長です。橋には導水管が通り、宮古島の地下ダムの水を伊良部島へ送っています。",
    highlights: ['青い海の上をゆるやかにカーブする橋のドライブ', '船が通るための高い中央部', '伊良部島の高台から振り返る眺め', '伊良部島の漁港と静かな海岸'],
    tip: "橋の起点は宮古島の中心・平良の近くです。橋の中央部は駐停車禁止。写真は両端の駐車場から撮りましょう。",
    insider: "この橋は事故から生まれました。1940年、平良と伊良部島を結ぶ渡し船が転覆して73人が亡くなり、これが島の人たちの架橋運動の原点になりました。開通まで伊良部島は船が頼りでしたが、今は元の航路の会社が橋のまわりの遊覧船を運航しています。定番の眺めは、橋の上からより伊良部島側の高台から振り返るのがおすすめです。",
    shopNotes: ['1932年からの宮古そばの店。平良の下里にあり、空港から車で約10分。11:00〜16:00、水曜定休。', '伊良部島の長浜にある小さなそば屋。橋を渡ったあとの昼ごはんに。11:00〜16:00。']
  });

  add({
    id: 'oki_miya_toriike', local: true, name: 'Toriike Ponds (Shimoji Island)', ja: '通り池（下地島）', gq: '通り池', area: 'Shimoji',
    cats: ['nature', 'view'], lat: 24.8243, lng: 125.1368, dur: 45, time: 'any', cost: 'Free', who: ['couple', 'solo', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Toriike.jpg/960px-Toriike.jpg', 'https://commons.wikimedia.org/wiki/File:Toriike.jpg', 'Paipateroma', 'CC BY-SA 4.0'),
    hours: 'Always open (walkways only)',
    history: "Two round ponds on the north-west coast of Shimoji Island, next to Irabu. The seaward pond is 75 m across and 45 m deep, the inland one 55 m across and 25 m deep; they are joined underground, and the seaward one opens to the sea through a cave. They are thought to be a seaside limestone cave whose roof collapsed. Since 2006 they have been a national Place of Scenic Beauty and Natural Monument.",
    highlights: ['Deep blue-black water in a sheer limestone basin', 'Two ponds linked under the rock', 'Rough karst rock all around', 'A famous dive site in the pond and its sea cave'],
    tip: "Shimoji is joined to Irabu by short bridges, so combine it with Irabu Bridge. Keep to the walkways — the karst rock is sharp and the edges are unfenced in places.",
    insider: "Two stories are told here. In one, a fisherman caught a talking fish with a human face, Yonatama, and roasted it; a wave then swept his village away — a version written down in 1748. In the other, a stepmother meant to drown her stepson in the pond but in the dark drowned her own son; a rock called Mamakkodai (stepchild's rock) by the seaward pond is linked to it. The water level rises and falls with the tide, a sign of the hidden link to the sea.",
    season: "Calm days give the clearest colours; in rough weather waves surge into the seaward pond through the cave."
  }, {
    name: '通り池（下地島）', hours: 'いつでも（遊歩道のみ）',
    history: "伊良部島の隣、下地島の北西岸にある2つの円い池です。海側の池は直径75m・深さ45m、陸側は直径55m・深さ25m。2つは地下でつながり、海側の池は洞窟で海に通じています。海岸の鍾乳洞の天井が崩れてできたと考えられています。2006年に国の名勝・天然記念物に指定されました。",
    highlights: ['切り立った石灰岩に囲まれた深い青の水', '地下でつながる2つの池', 'まわりのごつごつしたカルスト地形', '池と海底洞窟は有名なダイビングスポット'],
    tip: "下地島は伊良部島と短い橋でつながっているので、伊良部大橋と組み合わせましょう。石灰岩は鋭く、柵のない場所もあるので遊歩道から出ないように。",
    insider: "ここには2つの話が伝わります。一つは、人の顔をした物言う魚「ヨナタマ」を釣った漁師がそれを焼いたところ、津波で村が流されたという話（1748年の記録に残る形）。もう一つは、継母が継子を池に沈めようとして、暗闇で自分の子を沈めてしまった話で、海側の池のそばには「継子台」と呼ばれる岩があります。潮に合わせて水位が上下するのは、海と通じている証拠です。",
    season: "穏やかな日ほど色が澄んで見えます。荒天時は洞窟から波が池に押し寄せます。"
  });

  add({
    id: 'oki_miya_higashihenna', name: 'Cape Higashi-hennazaki', ja: '東平安名崎', gq: '東平安名崎', area: 'Gusukube',
    cats: ['view', 'nature'], lat: 24.7192, lng: 125.4686, dur: 60, time: 'morning', cost: 'Free', who: ['couple', 'kids', 'budget'], early: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Cape_Higashi-Hennazaki_%2851923939821%29.jpg/960px-Cape_Higashi-Hennazaki_%2851923939821%29.jpg', 'https://commons.wikimedia.org/wiki/File:Cape_Higashi-Hennazaki_(51923939821).jpg', 'Raita Futo from Tokyo, Japan', 'CC BY 2.0'),
    hours: 'Cape always open · the lighthouse can be climbed in the daytime',
    history: "A narrow cape about 2 km long and up to 250 m wide pointing into the Pacific at Miyako's south-east corner, a national Place of Scenic Beauty since 2007. Wind keeps the trees from growing, and its coastal plant community is a prefectural natural monument. Hennazaki Lighthouse, lit in 1967, is one of the lighthouses you can climb, with a view over about 320 degrees of sea.",
    highlights: ['Walking out along the windswept cape', 'Climbing the lighthouse', 'Pacific swells breaking on the reef below', 'Easter lilies across the cape in April and May'],
    tip: "At the far south-east of Miyako, a drive across the island from Hirara. Come early for sunrise over the Pacific and a quiet cape.",
    insider: "Near the tip is the grave of Mamuya, a historic site. The story told here is of a beautiful weaver from Bora village courted by a lord who in the end chose his wife and family; she withdrew to a cave in the cliff, wove fine cloth, and threw herself from the cliff. Look out to sea at the reef called Panari: it is said to have once joined the cape and held a shrine to a goddess who protected ships.",
    season: "Teppo-yuri (Easter lilies) cover the cape in April and May.",
    shops: [
      shop('Marukichi Shokudo', '丸吉食堂', 'food', 'https://tabelog.com/okinawa/A4705/A470503/47000103/', 'Roadside Miyako soba shop on Route 390 in Gusukube, on the way to the cape. From 10:30 until sold out; closed Tuesdays and Fridays.')
    ]
  }, {
    name: '東平安名崎', hours: '岬はいつでも · 灯台は日中に上れます',
    history: "宮古島の南東端から太平洋へ突き出す、長さ約2km・幅最大250mの細長い岬で、2007年に国の名勝になりました。強い風で高い木が育たず、海岸の植物群落は県の天然記念物です。1967年に点灯した平安名埼灯台は上れる灯台で、約320度の海を見渡せます。",
    highlights: ['風の吹き抜ける岬の先まで歩く', '灯台に上る', '眼下のサンゴ礁に砕ける太平洋のうねり', '4〜5月に岬を埋めるテッポウユリ'],
    tip: "平良から島を横切った南東の端です。太平洋の日の出と静かな岬を見るなら朝早くに。",
    insider: "先端近くには史跡「マムヤの墓」があります。保良村の美しい織り手マムヤが按司に見初められたものの、按司は結局妻子を選び、マムヤは崖の岩屋で上布を織ったのち身を投げたと伝わります。沖の「パナリ」と呼ばれる礁も見てください。かつては岬とつながり、船を守る女神の御嶽があったと伝わります。",
    season: "4〜5月はテッポウユリが岬一面に咲きます。",
    shopNotes: ['城辺の国道390号沿いの宮古そばの店。岬へ向かう途中にあります。10:30〜売り切れ次第終了、火・金曜定休。']
  });

  add({
    id: 'oki_miya_ikema', name: 'Ikema Bridge & Ikema Island', ja: '池間大橋・池間島', gq: '池間大橋', area: 'Ikema',
    cats: ['view', 'nature', 'culture'], lat: 24.9189, lng: 125.2619, dur: 90, time: 'evening', cost: 'Free', who: ['couple', 'kids', 'budget', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Ikema_Ohashi_Bridge_%2851923938941%29.jpg/960px-Ikema_Ohashi_Bridge_%2851923938941%29.jpg', 'https://commons.wikimedia.org/wiki/File:Ikema_Ohashi_Bridge_(51923938941).jpg', 'Raita Futo from Tokyo, Japan', 'CC BY 2.0'),
    hours: 'Always open (the bridge closes in storm-force winds)',
    history: "The 1,425 m Ikema Bridge, opened in 1992, joins the north tip of Miyako to Ikema Island. Ikema is a fishing island of about 2.8 square km; bonito fishing began here in 1906 and katsuobushi (dried bonito) is still a local product. The whole island has been a national wildlife protection area since 2011.",
    highlights: ['Emerald shallows on both sides of the bridge', 'Ikema Wetland, a stopover for migrating birds', 'The fishing port and narrow village lanes', 'Sunset from the north of Miyako'],
    tip: "At the north tip of Miyako. Park at the Miyako end before the bridge for photos, then drive the loop road around Ikema.",
    insider: "Ikema Wetland was once an inlet of the sea; harbour works between 1963 and 1982 cut it off and it turned to fresh water, and it is now an important stopover for migrating birds. Ikema keeps its own traditions: in the ninth lunar month the three-day Myakuzutsu festival is held by the island's men at four ancestral sites. Out to the north, about 5–15 km offshore, lies Yaebishi, a vast reef known to divers.",
    shops: [
      shop('Sumubari Shokudo', 'すむばり食堂', 'food', 'https://tabelog.com/okinawa/A4705/A470503/47000216/', 'Diner in Karimata just before Ikema Bridge, open since 1990, serving Miyako soba and rice bowls. 10:30–15:00.'),
      shop('Ikemajima Gelato Cafe Ninufa', 'Ikemajima gelato cafe Ninufa', 'sweets', 'https://tabelog.com/okinawa/A4705/A470503/47028898/', 'Small gelato café on Ikema Island. 10:00–17:00, closed Wednesdays and in bad weather.')
    ]
  }, {
    name: '池間大橋・池間島', hours: 'いつでも（暴風時は通行止め）',
    history: "1992年に開通した全長1,425mの池間大橋が、宮古島の北端と池間島を結びます。池間島は面積約2.8平方kmの漁業の島で、1906年にカツオ漁が始まり、今もかつお節が特産です。2011年から島全体が国の鳥獣保護区になっています。",
    highlights: ['橋の両側に広がるエメラルドの浅瀬', '渡り鳥が羽を休める池間湿原', '漁港と細い路地の集落', '宮古島の北で見る夕日'],
    tip: "宮古島の北端です。橋の手前、宮古島側に車を停めて写真を撮り、池間島の外周道路を一周しましょう。",
    insider: "池間湿原は、もとは海の入り江でした。1963〜1982年の港の工事で海と切り離されて淡水になり、今は渡り鳥の大切な中継地です。池間には独自の伝統が残り、旧暦9月には島の男たちが4つの祖先の拝所で3日間の祭り「ミャークヅツ」を行います。北の沖合5〜15kmには、ダイバーに知られる広大なサンゴ礁「八重干瀬」が広がっています。",
    shopNotes: ['池間大橋の手前、狩俣にある1990年からの食堂。宮古そばや丼ものがあります。10:30〜15:00。', '池間島の小さなジェラートカフェ。10:00〜17:00、水曜定休、悪天候時は休み。']
  });

  // ---------- Plans (group: 'daytrip') ----------
  window.PLANS.push(
    { id: 'oki_ishi_day', region: R, group: 'daytrip', icon: '🚗', tags: ['view', 'nature'], start: 9, stops: ['oki_ishi_kabira', 'oki_ishi_hirakubo', 'oki_ishi_tamatori', 'oki_ishi_shiraho', 'oki_ishi_minyo'] },
    { id: 'oki_ishi_taketomi_day', region: R, group: 'daytrip', icon: '🐃', tags: ['culture', 'view'], start: 9, stops: ['oki_ishi_town', 'oki_ishi_taketomi', 'oki_ishi_nishisanbashi'] },
    { id: 'oki_ishi_iriomote_day', region: R, group: 'daytrip', icon: '🌴', tags: ['nature', 'experience'], start: 8, stops: ['oki_ishi_urauchi', 'oki_ishi_yubu', 'oki_ishi_nakama'] },
    { id: 'oki_miya_day', region: R, group: 'daytrip', icon: '🌉', tags: ['view', 'nature'], start: 7, stops: ['oki_miya_higashihenna', 'oki_miya_maehama', 'oki_miya_irabu', 'oki_miya_toriike', 'oki_miya_ikema'] }
  );
  Object.assign(TE.plans, {
    oki_ishi_day: { title: 'Ishigaki: round the island by car', desc: "Ishigaki is reached by direct flights from Tokyo (Haneda) and Naha to New Ishigaki Airport. Start at Kabira Bay while the water is calm, drive up the west coast to the lighthouse at the northern tip, come back down the east side via the Tamatorizaki viewpoint and the coral village of Shiraho, then end the day with island songs in Misaki-cho." },
    oki_ishi_taketomi_day: { title: 'Day trip: Taketomi Island', desc: "Browse the Ishigaki market in the morning, then take the fast boat (about 15 minutes) from the Remote Islands Terminal. Walk or cycle the red-tiled village, ride a buffalo cart, and stay for sunset at Nishi-sanbashi — check the last boat back." },
    oki_ishi_iriomote_day: { title: 'Day trip: Iriomote Island', desc: "Take an early fast boat to Uehara (about 40–50 minutes) for the Urauchi River boat and the forest walk to Mariudu Falls, cross the island by bus or car to ride a buffalo cart to Yubu, and finish with a mangrove cruise on the Nakama River before the boat home from Ohara. A full day — in winter the Uehara boats are often replaced by Ohara." },
    oki_miya_day: { title: 'Miyako: capes, bridges and beaches', desc: "A full day by car. Sunrise at Cape Higashi-hennazaki, a swim at Yonaha Maehama, across Irabu Bridge to the Toriike ponds on Shimoji, and sunset at Ikema Bridge in the north. Flights land at Miyako Airport, or at Shimojishima Airport on the Irabu side." }
  });
  Object.assign(TJ.plans, {
    oki_ishi_day: { title: '石垣島：車で島一周', desc: "石垣島へは羽田や那覇から新石垣空港へ直行便があります。海が穏やかな朝に川平湾へ。西海岸を北上して最北端の灯台へ、帰りは東側を玉取崎展望台とサンゴの村・白保を通って戻り、夜は美崎町で島唄を。" },
    oki_ishi_taketomi_day: { title: '日帰り：竹富島', desc: "朝は石垣の公設市場をのぞき、離島ターミナルから高速船で約15分。赤瓦の集落を歩くか自転車で回り、水牛車に乗って、夕日は西桟橋で。帰りの最終便は確かめておきましょう。" },
    oki_ishi_iriomote_day: { title: '日帰り：西表島', desc: "朝早い高速船で上原港へ（約40〜50分）。浦内川の遊覧船とマリユドゥの滝への森歩き、バスか車で島を移動して水牛車で由布島へ、最後に仲間川のマングローブクルーズをして大原港から帰ります。まる一日のコース。冬は上原航路が欠航し大原発着になることが多いです。" },
    oki_miya_day: { title: '宮古島：岬・橋・浜をめぐる', desc: "車でまる一日。東平安名崎で日の出、与那覇前浜でひと泳ぎ、伊良部大橋を渡って下地島の通り池へ、夕日は北の池間大橋で。空港は宮古空港のほか、伊良部側の下地島空港もあります。" }
  });

  Object.assign(TJ.areas, {
    Kabira: '川平', 'Ishigaki Town': '石垣市街', Ibaruma: '伊原間', Hirakubo: '平久保', Shiraho: '白保', Banna: 'バンナ岳',
    Taketomi: '竹富島', Iriomote: '西表島', Kohama: '小浜島',
    Yonaha: '与那覇', Irabu: '伊良部島', Shimoji: '下地島', Gusukube: '城辺', Ikema: '池間島'
  });
})();
