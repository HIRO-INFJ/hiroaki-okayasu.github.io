// World Heritage in eastern Japan — the National Museum of Western Art (Ueno), Fujisan and Tomioka day trips from Tokyo,
// and the Jomon sites of Minamikayabe (Hakodate). Loaded after tokyo*.js and hokkaido.js; merges into their globals.
// Facts checked 2026-12-12: Japanese Wikipedia articles for each place; nmwa.go.jp (hours, Kawasaki Free Sunday,
// permanent collection closed 2027-01-12 – 03-19); Gunma Prefecture World Heritage pages (Tomioka hours, 15 min walk);
// jomon-japan.jp (Kakinoshima / Ofune hours, buses, 2.4 m pit dwellings, 190 m U-shaped mound); hjcc.jp (centre closing days);
// MLIT multilingual text (Kitaguchi torii about 18 m). Official property names: UNESCO / Agency for Cultural Affairs.
// Shops on their Tabelog pages (open, no closure notice). Minamikayabe shops could not be confirmed — none listed.
// Photos: Wikimedia Commons. Coordinates: Wikipedia.
(function () {
  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TE = window.REGION_TEXT.en, TJ = window.REGION_TEXT.ja;

  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  const add = (region, en, ja) => { window.SPOTS.push(Object.assign({ region }, en)); TJ.spots[en.id] = ja; };
  const trip = (region, en, ja) => add(region, Object.assign({ daytrip: true }, en), ja);

  const WH = {
    corbu: { en: 'The Architectural Work of Le Corbusier, an Outstanding Contribution to the Modern Movement', ja: 'ル・コルビュジエの建築作品－近代建築運動への顕著な貢献－' },
    fuji: { en: 'Fujisan, sacred place and source of artistic inspiration', ja: '富士山－信仰の対象と芸術の源泉' },
    silk: { en: 'Tomioka Silk Mill and Related Sites', ja: '富岡製糸場と絹産業遺産群' },
    jomon: { en: 'Jomon Prehistoric Sites in Northern Japan', ja: '北海道・北東北の縄文遺跡群' }
  };
  const YAMANASHI = (en, ja) => ({ en: 'Yamanashi', ja: '山梨県', town: { en, ja } });

  // ---------- Tokyo (in the city) ----------
  add('tokyo', {
    id: 'tky_wh_seiyo', name: 'National Museum of Western Art', ja: '国立西洋美術館', gq: '国立西洋美術館', area: 'Ueno',
    cats: ['culture'], lat: 35.7156, lng: 139.7758, dur: 90, time: 'any', cost: '¥', who: ['solo', 'couple', 'easy'],
    closed: [1], yearEnd: true, rain: true, heritage: WH.corbu,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/2018_National_Museum_of_Western_Art%2C_Tokyo.jpg/960px-2018_National_Museum_of_Western_Art%2C_Tokyo.jpg', 'https://commons.wikimedia.org/wiki/File:2018_National_Museum_of_Western_Art,_Tokyo.jpg', 'Kakidai', 'CC BY-SA 4.0'),
    hours: '9:30–17:30 (Fridays and Saturdays to 20:00), closed Mondays (Tuesday if Monday is a holiday) and 28 Dec – 1 Jan. The permanent collection is closed 12 January – 19 March 2027 (planned) — check the official site',
    history: "The museum exists because of one collector. The businessman Kojiro Matsukata bought Western art in Europe from 1916; after the Second World War France held the works in Paris as enemy property and returned them on condition that Japan build a museum for them. It opened in 1959 in a building designed by Le Corbusier — his only building in Japan — with his Japanese pupils Kunio Maekawa, Junzo Sakakura and Takamasa Yoshizaka doing the detailed design. In 2016 it became part of a World Heritage site listing seventeen Le Corbusier works in seven countries.",
    highlights: ["Le Corbusier's main building and its sloping ramp", 'The 19th Century Hall at the centre, now home to Rodin sculptures', 'Rodin bronzes in the front garden', 'Impressionist paintings from the Matsukata Collection'],
    tip: "Right outside the Park Exit of JR Ueno Station, about a minute's walk. On the second Sunday of each month (Kawasaki Free Sunday), and on 18 May and 3 November, the permanent collection is free.",
    insider: "Walk the building the way Le Corbusier meant it: from the dim central hall, go up the gentle ramp rather than looking for stairs, and the galleries wrap around the hall in a square. He thought of it as a 'museum of unlimited growth' that could keep spiralling outward as the collection grew. Upstairs, notice that the concrete columns stand free of the walls. The front garden was put back closer to his original plan during the 2020–2022 renovation, so the open forecourt you cross is part of the design, not empty space. The low building behind is the 1979 wing by his pupil Maekawa, whose Tokyo Bunka Kaikan concert hall stands facing it across the path.",
    season: "The permanent collection closes for building work from 12 January to 19 March 2027 (planned); before going in that period, check what is open.",
    shops: [
      shop('Mihashi Ueno main shop', 'みはし 上野本店', 'sweets', 'https://tabelog.com/tokyo/A1311/A131101/13003581/', "Anmitsu shop opened in 1948 in front of Ueno Station: agar jelly, smooth red bean paste and soft gyuhi in black syrup. Table seats only, no reservations; busy at weekends.")
    ]
  }, {
    name: '国立西洋美術館', hours: '9:30〜17:30（金・土曜は20:00まで）、月曜休館（祝日の場合は翌平日）、12月28日〜1月1日休館。2027年1月12日〜3月19日（予定）は常設展が休室。公式サイトで確認を',
    history: "この美術館は、ひとりのコレクターから生まれました。実業家の松方幸次郎が1916年からヨーロッパで西洋美術を買い集め、第二次世界大戦後、フランスが敵国資産としてパリで差し押さえた作品を、美術館を建てることを条件に日本へ返還しました。1959年、ル・コルビュジエの設計（日本にある彼の唯一の建築）で開館し、実施設計は弟子の前川國男・坂倉準三・吉阪隆正が担いました。2016年、7か国17の作品からなる世界遺産の一つになりました。",
    highlights: ['ル・コルビュジエの本館とゆるやかなスロープ', '中央の「19世紀ホール」（いまはロダンの彫刻を展示）', '前庭のロダンのブロンズ像', '松方コレクションの印象派絵画'],
    tip: "JR上野駅公園口を出てすぐ、徒歩約1分。毎月第2日曜（Kawasaki Free Sunday）と、5月18日・11月3日は常設展が無料です。",
    insider: "ル・コルビュジエの意図どおりに歩いてみましょう。薄暗い中央のホールから、階段を探さずにゆるやかなスロープを上ると、展示室がホールのまわりを四角く囲んでいます。収蔵品が増えたら外へ渦巻き状に広げていける「無限成長美術館」という考え方です。2階では、コンクリートの柱が壁から離れて立っていることに注目を。前庭は2020〜2022年の改修で当初の設計に近い姿に戻されたので、通り抜ける広場そのものが設計の一部です。奥の低い建物は1979年にできた弟子・前川國男の新館で、道をはさんだ東京文化会館も前川の作品です。",
    season: "2027年1月12日〜3月19日（予定）は施設整備のため常設展が休室です。この時期に行くときは、何が見られるか確かめてから。",
    shopNotes: ["上野駅前で1948年に開いたあんみつの店。寒天、こしあん、やわらかい求肥に黒蜜をかけて。テーブル席のみで予約不可、週末は混みます。"]
  });

  // ---------- Fujisan (Yamanashi side) ----------
  trip('tokyo', {
    id: 'tky_wh_kitaguchi', name: 'Kitaguchi Hongu Fuji Sengen Shrine', ja: '北口本宮冨士浅間神社', gq: '北口本宮冨士浅間神社', area: 'Fujiyoshida',
    pref: YAMANASHI('Fujiyoshida', '富士吉田'), heritage: WH.fuji,
    cats: ['temple', 'nature'], lat: 35.4708, lng: 138.7924, dur: 60, time: 'morning', cost: 'Free', who: ['couple', 'solo', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Kitaguchi_Hongu_Fuji_Sengen_jinja_Torii.jpg/960px-Kitaguchi_Hongu_Fuji_Sengen_jinja_Torii.jpg', 'https://commons.wikimedia.org/wiki/File:Kitaguchi_Hongu_Fuji_Sengen_jinja_Torii.jpg', '江戸村のとくぞう', 'CC BY-SA 4.0'),
    hours: 'Grounds open at all times; shrine office in the daytime — check the official site',
    history: "Legend says the hero Yamato Takeru stopped here on his eastern campaign; the shrine itself was built on this site in 788 by the governor of Kai Province. It is the starting point of the Yoshida Trail up Mt Fuji, and in the Edo period, when Fuji-ko pilgrim groups climbed the mountain, almost a hundred pilgrim lodges stood in the town. The main hall dates from 1615, and many of the buildings are Important Cultural Properties. The shrine is part of the Fujisan World Heritage site.",
    highlights: ['The giant wooden torii, about 18 m tall', 'Lantern-lined approach through tall cedars', 'Fuji Taro-sugi, a cedar thought to be about 1,000 years old', 'The start of the old Yoshida Trail up Mt Fuji'],
    tip: "From Shinjuku, the Fuji Excursion limited express runs direct to Fujisan Station (or take a highway bus). From Fujisan Station it is about a 25-minute walk. Come early, when the cedar avenue is quiet.",
    insider: "This was not a sightseeing shrine but a departure point: pilgrims prayed here and then walked from the grounds all the way up to the summit, and the giant torii marks the start of that climb. Look for the two great trees either side of the worship hall — on the left, Fuji Taro-sugi, a cedar thought to be about 1,000 years old; on the right, the Fuji Meoto-hinoki, two cypresses that join at the base, split at about 3 m and grow back together at about 12 m. The famous Yoshida Fire Festival on 26–27 August is actually the festival of the small Suwa Shrine inside these grounds.",
    season: "The Yoshida Fire Festival on 26–27 August marks the end of the climbing season, with tall torches lit along the town's main street.",
    shops: [
      shop('Asama Chaya', '山梨ほうとう 浅間茶屋 富士吉田本店', 'food', 'https://tabelog.com/yamanashi/A1903/A190301/19004211/', 'Hoto (thick miso noodle stew) and udon restaurant inside the shrine grounds, opened in 2009. Closed Wednesdays.')
    ]
  }, {
    name: '北口本宮冨士浅間神社', hours: '境内はいつでも。社務所は日中。公式サイトで確認を',
    history: "東征の途中で日本武尊が立ち寄ったと伝わり、788年に甲斐国の国司がこの地に社殿を建てたのが始まりです。富士山の吉田口登山道の起点で、富士講の人々が山に登った江戸時代には、町に100軒近い御師の宿坊が並びました。本殿は1615年の建築で、多くの社殿が重要文化財です。世界遺産「富士山」の構成資産の一つです。",
    highlights: ['高さ約18mの大きな木造の鳥居', '杉の巨木と灯籠が並ぶ参道', '樹齢約1000年とされる冨士太郎杉', '富士山・吉田口登山道の起点'],
    tip: "新宿から特急「富士回遊」で富士山駅まで乗り換えなし（高速バスも）。富士山駅から歩いて約25分です。杉並木が静かな朝早くがおすすめ。",
    insider: "ここは観光の神社ではなく、出発点でした。富士講の人々はここで祈り、境内から山頂まで歩いて登ったので、大鳥居はその登山の入口です。拝殿の両脇の大木も見てください。左は樹齢約1000年とされる冨士太郎杉、右は冨士夫婦檜。根元でつながった2本の檜が、約3mで分かれ、約12mでまたひとつになっています。8月26・27日の有名な「吉田の火祭り」は、じつは境内にある小さな諏訪神社の例祭です。",
    season: "8月26・27日の「吉田の火祭り」は山じまいの祭り。町の大通りに大松明が並びます。",
    shopNotes: ["神社の境内にある、ほうとう（味噌仕立ての太い麺の煮込み）とうどんの店。2009年開店。水曜定休。"]
  });

  trip('tokyo', {
    id: 'tky_wh_oshino', name: 'Oshino Hakkai', ja: '忍野八海', gq: '忍野八海', area: 'Oshino',
    pref: YAMANASHI('Oshino', '忍野'), heritage: WH.fuji,
    cats: ['nature', 'view'], lat: 35.4594, lng: 138.8317, dur: 60, time: 'morning', cost: 'Free', who: ['couple', 'kids', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/231028_Waku-ike_Oshino_Hakkai_springs_Oshino_Yamanashi_pref_Japan01s3.jpg/960px-231028_Waku-ike_Oshino_Hakkai_springs_Oshino_Yamanashi_pref_Japan01s3.jpg', 'https://commons.wikimedia.org/wiki/File:231028_Waku-ike_Oshino_Hakkai_springs_Oshino_Yamanashi_pref_Japan01s3.jpg', '663highland', 'CC BY-SA 4.0'),
    hours: 'The ponds can be seen at any time (Sokonashi-ike is inside a paid private museum)',
    history: "Eight spring ponds fed by underground water from Mt Fuji, in a village at the foot of the mountain. The name comes from the 'eight seas' pilgrimage of the Fuji-ko groups, who purified themselves at these springs before climbing; in 1843 dragon kings were enshrined at each pond. The ponds became a national natural monument in 1934, one of Japan's 100 selected waters in 1985, and part of the Fujisan World Heritage site in 2013.",
    highlights: ['Waku-ike, the pond with the strongest flow and the clearest water', 'Kagami-ike, which reflects Fuji upside down', 'Thatched houses and a water wheel along the stream', 'Cold spring water at about 11–14°C all year'],
    tip: "Fujikyu buses run from Fujisan Station and Kawaguchiko Station to the Oshino Hakkai stop. Go early in the morning — by midday the small lanes fill with tour groups.",
    insider: "Not every pond you see is one of the eight. The two ponds in the busy centre of the village, Naka-ike and Koi-no-ike, are man-made private ponds, and the village itself warns visitors not to confuse them with the real ones. The eight are spread out: walk to Deguchi-ike, the largest, a little away from the centre and much quieter. Sokonashi-ike, the 'bottomless pond', is the only privately owned one of the eight and lies behind a paid museum. And in Waku-ike, divers have found an underwater cave running about 55 m from the bottom.",
    season: "On clear winter mornings Fuji stands sharp above the ponds; in early summer the iris pond, Shobu-ike, lives up to its name.",
    shops: [
      shop('Ikemoto Chaya', '池本茶屋', 'food', 'https://tabelog.com/yamanashi/A1903/A190302/19001633/', 'House among the ponds serving stone-milled handmade soba, grilled char and yamame trout, hoto and Yoshida udon; open 9:00–17:00.'),
      shop('Tenshoan', '天祥庵', 'food', 'https://tabelog.com/yamanashi/A1903/A190302/19000368/', "Soba house in an old-style building near the ponds, open since 1973, using local spring water; the cold bukkake soba with grilled miso is the favourite. Closed Wednesdays; closes when the soba runs out.")
    ]
  }, {
    name: '忍野八海', hours: '池はいつでも見られます（底抜池は有料の私設資料館の中）',
    history: "富士山の伏流水が湧き出る8つの池で、富士山麓の村にあります。名前は、富士講の人々が登山の前に8つの湧き水で身を清めた「八海めぐり」から。1843年には池ごとに八大竜王が祀られました。1934年に国の天然記念物、1985年に名水百選、2013年に世界遺産「富士山」の構成資産になりました。",
    highlights: ['湧き出る量がいちばん多く、水が澄んだ湧池', '逆さ富士が映る鏡池', '流れ沿いの茅葺き屋根と水車', '一年中およそ11〜14℃の湧き水'],
    tip: "富士山駅・河口湖駅から富士急バスで「忍野八海」下車。昼には狭い道が団体客でいっぱいになるので、朝早くがおすすめです。",
    insider: "目に入る池がすべて八海とは限りません。村の中心のにぎやかな場所にある「中池」と「鯉の池」は人工の私有の池で、村も本物と間違えないよう呼びかけています。八海は散らばっているので、中心から少し離れた最大の出口池まで歩くと、ぐっと静かです。「底抜池」は8つのうち唯一の私有地の池で、有料の資料館の奥にあります。湧池では、池の底から約55m続く水中洞窟がダイバーの調査で見つかっています。",
    season: "冬の晴れた朝は、池の上に富士山がくっきり。初夏には菖蒲池がその名のとおりの姿に。",
    shopNotes: ["池のあいだにある一軒家の店。石臼挽きの手打ちそば、イワナ・ヤマメの塩焼き、ほうとう、吉田うどん。9:00〜17:00。", "八海の近く、古民家風の建物で1973年から営むそば店。湧き水で打つそばで、焼き味噌の冷たい「ぶっかけ蕎麦」が人気。水曜定休、そばがなくなり次第終了。"]
  });

  // ---------- Fujisan (Shizuoka side) ----------
  trip('tokyo', {
    id: 'tky_wh_hongu', name: 'Fujisan Hongu Sengen Taisha', ja: '富士山本宮浅間大社', gq: '富士山本宮浅間大社', area: 'Fujinomiya',
    pref: { en: 'Shizuoka', ja: '静岡県', town: { en: 'Fujinomiya', ja: '富士宮' } }, heritage: WH.fuji,
    cats: ['temple', 'nature'], lat: 35.2274, lng: 138.6100, dur: 60, time: 'any', cost: 'Free', who: ['couple', 'easy', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Fujisan_Hong%C5%AB_Sengen_Taisha_honden.jpg/960px-Fujisan_Hong%C5%AB_Sengen_Taisha_honden.jpg', 'https://commons.wikimedia.org/wiki/File:Fujisan_Hong%C5%AB_Sengen_Taisha_honden.jpg', 'Ennui', 'Public domain'),
    hours: 'Grounds open in the daytime; hours change with the season — check the official site',
    history: "The head shrine of the Sengen (Asama) shrines across Japan, which worship the goddess of Mt Fuji. Its main hall was built in 1604 on the orders of Tokugawa Ieyasu, in the two-storey 'Asama style' found nowhere else, and is an Important Cultural Property. Both the main hall and the shrine's Okumiya on the summit are part of the Fujisan World Heritage site.",
    highlights: ["Ieyasu's two-storey vermilion main hall", 'Wakutama-ike, a spring pond that is a Special Natural Monument', 'Views of Fuji from the grounds on clear days', 'Fujinomiya yakisoba on the lane by the shrine'],
    tip: "Take the Tokaido Line to Fuji and change to the JR Minobu Line for Fujinomiya Station; the shrine is about a 10-minute walk. A separate trip from the Yamanashi side — the two do not fit easily in one day by public transport.",
    insider: "The shrine owns the top of Mt Fuji: by a shogunate ruling of 1779, the mountain above the 8th station belongs to it, which is why its Okumiya sits on the summit. Look closely at the main hall — a small shrine stacked on top of a larger one is the 'Asama style', and this is its model. Then go round to Wakutama-ike, where spring water wells up inside the grounds; it was designated a Special Natural Monument in 1952.",
    season: "Yabusame (horseback archery) is held on 4–6 May.",
    shops: [
      shop('Sugimoto Omiya Yokocho', 'すぎ本 お宮横丁店', 'food', 'https://tabelog.com/shizuoka/A2204/A220401/22000821/', 'Fujinomiya yakisoba stand in Omiya Yokocho, the food court right in front of the shrine: chewy noodles fried on an iron plate and topped with sardine powder. Check hours on the page.')
    ]
  }, {
    name: '富士山本宮浅間大社', hours: '境内は日中。季節で時間が変わるので公式サイトで確認を',
    history: "富士山の神を祀る全国の浅間神社の総本宮です。本殿は1604年に徳川家康が建てたもので、ほかにない2階建ての「浅間造」。重要文化財です。本殿と山頂の奥宮は、世界遺産「富士山」の構成資産です。",
    highlights: ['家康が建てた2階建ての朱塗りの本殿', '特別天然記念物の湧水池「湧玉池」', '晴れた日は境内から富士山', '門前の横丁で富士宮やきそば'],
    tip: "東海道線で富士駅へ行き、JR身延線に乗り換えて富士宮駅へ。駅から歩いて約10分です。山梨側とは別の日に。公共交通だと1日で両方は回りにくいです。",
    insider: "富士山の頂上はこの神社のものです。1779年の幕府の裁定で、八合目より上は浅間大社の境内とされ、そのため山頂に奥宮があります。本殿をよく見ると、大きな社殿の上に小さな社殿が重なっています。これが「浅間造」で、その手本がこの本殿です。それから、境内に湧き水があふれる湧玉池へ。1952年に特別天然記念物に指定されました。",
    season: "5月4〜6日に流鏑馬祭。",
    shopNotes: ["大社の目の前の「お宮横丁」にある富士宮やきそばの店。コシの強い麺を鉄板で焼き、イワシの削り粉をかけて。営業時間はページで確認を。"]
  });

  // ---------- Tomioka ----------
  trip('tokyo', {
    id: 'tky_wh_tomioka', name: 'Tomioka Silk Mill', ja: '富岡製糸場', gq: '富岡製糸場', area: 'Tomioka',
    pref: { en: 'Gunma', ja: '群馬県', town: { en: 'Tomioka', ja: '富岡' } }, heritage: WH.silk,
    cats: ['culture'], lat: 36.2553, lng: 138.8878, dur: 90, time: 'any', cost: '¥', who: ['solo', 'couple', 'kids'],
    yearEnd: true, rain: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Tomioka_Silk_Mill_East_Cocoon_Warehouse05.jpg/960px-Tomioka_Silk_Mill_East_Cocoon_Warehouse05.jpg', 'https://commons.wikimedia.org/wiki/File:Tomioka_Silk_Mill_East_Cocoon_Warehouse05.jpg', 'Hasec', 'Public domain'),
    hours: '9:00–17:00 (last entry 16:30), closed 29–31 December and some maintenance days — check the official site',
    history: "Opened by the Meiji government in 1872 as Japan's first large machine silk-reeling mill, run by the French silk expert Paul Brunat with machines brought from France. Young women came from all over Japan to learn the work; one of them, Wada Ei, left a famous diary of it. The mill ran until 1987 — from 1939 under Katakura — so the buildings survived almost unchanged. The reeling hall and the east and west cocoon warehouses became National Treasures in 2014, the year the mill was listed as a World Heritage site.",
    highlights: ['The long brick east cocoon warehouse and its arched entrance', 'The reeling hall, with its wide roof and no inner pillars', "Brunat's house with a veranda", 'The restored west cocoon warehouse'],
    tip: "From Tokyo, take the Shinkansen or a JR line to Takasaki, then the Joshin Line to Joshu-Tomioka; the mill is about a 15-minute walk. Takasaki Station sells Joshin Line return tickets that include admission.",
    insider: "Look at the arch over the entrance of the east cocoon warehouse: the keystone is carved 'Meiji 5' (1872), the year the mill was built. The buildings are a Japanese–French hybrid — a timber frame filled with brick, under a roof of Japanese tiles. The bricks were not imported: they were fired nearby, in today's Kanra Town, by roof-tile makers brought in for the job. Inside the reeling hall, notice how wide it is without a single pillar in the middle; trusses in the roof make that possible.",
    shops: [
      shop('Omura Shiten', '大村支店', 'food', 'https://tabelog.com/gunma/A1005/A100501/10004226/', 'Soba, udon and katsudon restaurant about 450 m east of the mill; local mushrooms such as maitake tempura. Lunch 11:00–14:30, closed Mondays and Tuesdays.')
    ]
  }, {
    name: '富岡製糸場', hours: '9:00〜17:00（受付は16:30まで）、12月29〜31日休場、点検などで臨時休場あり。公式サイトで確認を',
    history: "1872年、明治政府が開いた日本初の本格的な機械製糸工場です。フランス人のポール・ブリュナが指導し、器械はフランスから取り寄せました。全国から集まった工女が技術を学び、その一人・和田英は『富岡日記』を残しています。1939年からは片倉が経営し、1987年まで操業を続けたため、建物はほぼそのまま残りました。繰糸所と東・西の置繭所は2014年に国宝となり、同じ年に世界遺産に登録されました。",
    highlights: ['アーチの入口がある長いレンガの東置繭所', '中に柱のない大空間の繰糸所', 'ベランダのあるブリュナ館', '保存修理を終えた西置繭所'],
    tip: "東京から新幹線かJRで高崎へ行き、上信電鉄で上州富岡駅へ。駅から歩いて約15分です。高崎駅では入場券付きの上信電鉄往復きっぷが買えます。",
    insider: "東置繭所の入口のアーチを見上げてください。要石に「明治五年」と刻まれています。建物は日本とフランスの合作で、木の骨組みの間にレンガを積み、屋根は日本の瓦。レンガは輸入ではなく、いまの甘楽町で、呼び寄せた瓦職人たちが焼いたものです。繰糸所では、幅の広い建物の真ん中に柱が1本もないことに注目を。屋根の小屋組（トラス）がそれを支えています。",
    shopNotes: ["製糸場から東へ約450mの、そば・うどん・かつ丼の店。舞茸の天ぷらなど地元のきのこも。昼11:00〜14:30、月・火曜定休。"]
  });

  // ---------- Hokkaido: Jomon sites of Minamikayabe (from Hakodate) ----------
  const HAKO = { en: 'Hokkaido', ja: '北海道', town: { en: 'Hakodate (Minamikayabe)', ja: '函館市南茅部' } };
  trip('hokkaido', {
    id: 'hok_wh_kakinoshima', name: 'Kakinoshima Site & Jomon Culture Center', ja: '垣ノ島遺跡と縄文文化交流センター', gq: '函館市縄文文化交流センター', area: 'Hakodate (Minamikayabe)',
    pref: HAKO, heritage: WH.jomon,
    cats: ['culture', 'nature'], lat: 41.9289, lng: 140.9475, dur: 90, time: 'any', cost: '¥', who: ['solo', 'kids'],
    closed: [1], yearEnd: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Kakinoshima_Site_%28distant_view%29_02.jpg/960px-Kakinoshima_Site_%28distant_view%29_02.jpg', 'https://commons.wikimedia.org/wiki/File:Kakinoshima_Site_(distant_view)_02.jpg', 'Indiana jo', 'CC BY-SA 4.0'),
    hours: 'Site 9:00–17:00 (Nov–Mar to 16:00), closed 29 Dec – 3 Jan · Jomon Culture Center 9:00–17:00 (Nov–Mar to 16:30), closed Mondays (next weekday if a holiday), the last Friday of each month and over New Year',
    history: "A Jomon village on a coastal terrace facing the Pacific, lived in on and off from about 9,000 to about 3,500 years ago. Its best-known feature is a huge U-shaped earth mound about 190 m long, built about 4,000 years ago and thought to be a place of ritual — one of the largest in Japan. A large pit grave held clay tablets pressed with the footprints of children about a year old. The site is part of the Jomon World Heritage listing of 2021; the Hakodate Jomon Culture Center stands next to it.",
    highlights: ['The 190 m U-shaped mound, walkable on a path', 'Clay tablets with children\'s footprints at the centre', 'The National Treasure hollow clay figure (dogu) at the centre', 'Sea views over the Pacific coast'],
    tip: "Hakodate Bus from Hakodate Station toward Shikabe, Kobu or Todohokke to the 'Kakinoshima Iseki-shita' stop takes about 90 minutes, then a 5–7 minute walk (Kobu and Todohokke buses need a change at Minamikayabe Shisho-mae). Buses are few — plan the return before you go.",
    insider: "Start in the centre, then go outside: the footprint tablets inside make more sense once you have stood on the mound where these people lived. Seen from the ground the mound looks like a low bank, but follow the path and you trace a U about 190 m long — built up over centuries, and probably a place of ritual rather than rubbish. The footprint tablets were found together at the bottom of one large grave, thought to be a shared burial. Also check whether the National Treasure dogu on show is the original or a replica on the day — the centre's notices have varied.",
    season: "Snow can cover the mound in winter; spring to autumn is best for walking the site."
  }, {
    name: '垣ノ島遺跡と縄文文化交流センター', hours: '遺跡 9:00〜17:00（11〜3月は16:00まで）、12月29日〜1月3日休み · 縄文文化交流センター 9:00〜17:00（11〜3月は16:30まで）、月曜（祝日の場合は翌平日）・毎月最終金曜・年末年始休館',
    history: "太平洋に面した海岸段丘にある縄文の集落跡で、約9000年前から約3500年前まで、断続的に人が暮らしました。いちばんの見どころは、約4000年前に築かれた長さ約190mの「コ」の字形の盛土遺構。国内最大級で、祭りや儀式の場と考えられています。大きな墓の穴からは、1歳くらいの子の足形を押した土版が見つかりました。2021年に世界遺産「北海道・北東北の縄文遺跡群」の一つになり、隣に函館市縄文文化交流センターがあります。",
    highlights: ['小道で歩ける長さ約190mの「コ」の字形の盛土', 'センターに展示された子どもの足形付土版', 'センターの国宝「中空土偶」', '太平洋を望む海岸の眺め'],
    tip: "函館駅前から函館バス（鹿部・古部・椴法華方面）で「垣ノ島遺跡下」まで約90分、歩いて5〜7分（古部・椴法華行きは南茅部支所前で乗り換え）。本数が少ないので、帰りのバスを決めてから出かけましょう。",
    insider: "まずセンターを見てから外へ。暮らしの場所である盛土の上に立つと、展示の足形付土版がぐっと身近になります。地面からは低い土手にしか見えませんが、小道をたどると長さ約190mの「コ」の字を一周できます。何百年もかけて土を盛ったもので、ごみ捨て場ではなく儀式の場だったと考えられています。足形付土版は、共同の墓と考えられる大きな墓穴の底からまとめて見つかりました。国宝の中空土偶は、実物かレプリカかセンターの案内が時期によって違うので、当日確かめてください。",
    season: "冬は盛土が雪に覆われることも。歩いて見るなら春から秋がおすすめです。"
  });

  trip('hokkaido', {
    id: 'hok_wh_ofune', name: 'Ofune Site', ja: '大船遺跡', gq: '大船遺跡', area: 'Hakodate (Minamikayabe)',
    pref: HAKO, heritage: WH.jomon, local: true,
    cats: ['culture', 'nature'], lat: 41.9577, lng: 140.9254, dur: 45, time: 'any', cost: 'Free', who: ['solo', 'budget'],
    yearEnd: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/%C5%8Cfune_Site_01.jpg/960px-%C5%8Cfune_Site_01.jpg', 'https://commons.wikimedia.org/wiki/File:%C5%8Cfune_Site_01.jpg', 'Indiana jo', 'CC BY-SA 4.0'),
    hours: '9:00–17:00 (Nov–Mar to 16:00), closed 29 Dec – 3 Jan; free',
    history: "A large Jomon village from about 5,200 to 4,000 years ago, found in 1996 when the town began building a cemetery here; the plans were changed and the site kept. More than 100 pit dwellings, a great mound and about 200,000 finds have come to light. It became a national historic site in 2001 and part of the Jomon World Heritage listing in 2021.",
    highlights: ['Hollows of pit dwellings, some once 2.4 m deep', 'The Jomon forest and garden areas', 'Small guide building with panels on the Jomon sites', 'Salmon running up the stream in autumn'],
    tip: "Hakodate Bus from Hakodate Station toward Shikabe, Kobu or Todohokke to 'Ofune Iseki-shita' takes about 100 minutes, then about a 10-minute walk. It is about 10 minutes by car from Kakinoshima.",
    insider: "The pits are startlingly deep — some dwellings were dug about 2.4 m down, deeper than a person is tall, with six post holes and a small stone hearth. In one abandoned house a whale vertebra was found burned, a sign that animals were sent off with ritual. Bones of fur seals and whales, and nuts such as chestnuts and walnuts, show what the villagers lived on. In autumn, look in the stream below the site for salmon running up — the same fish the Jomon people waited for.",
    season: "Autumn brings salmon up the stream; in winter the paths may be snowy."
  }, {
    name: '大船遺跡', hours: '9:00〜17:00（11〜3月は16:00まで）、12月29日〜1月3日休み。無料',
    history: "約5200年前から約4000年前の大きな縄文集落の跡です。1996年、町営墓地の造成に伴う調査で見つかり、計画を変えて遺跡が残されました。100棟を超える竪穴建物跡、大きな盛土遺構、約20万点の出土品が見つかっています。2001年に国の史跡、2021年に世界遺産「北海道・北東北の縄文遺跡群」の一つになりました。",
    highlights: ['深さ2.4mにもなった竪穴建物の跡', '「縄文の森」と「縄文のにわ」', '縄文遺跡群のパネルがある管理棟', '秋は川をさかのぼるサケ'],
    tip: "函館駅前から函館バス（鹿部・古部・椴法華方面）で「大船遺跡下」まで約100分、歩いて約10分。垣ノ島遺跡から車で約10分です。",
    insider: "竪穴の深さに驚くはず。深さ約2.4m、人の背丈より深く掘った住まいもあり、柱穴が6つと小さな石囲いの炉があります。使われなくなった住まいの跡からは焼けたクジラの骨（椎骨）が見つかっていて、動物を「送る」儀式のしるしと考えられています。オットセイやクジラの骨、クリやクルミなどの木の実から、ここでの暮らしが見えてきます。秋は遺跡の下の川で、サケの遡上を探してみてください。縄文の人々も待っていた魚です。",
    season: "秋はサケが川をさかのぼります。冬は道に雪が残ることも。"
  });

  // ---------- Plans ----------
  window.PLANS.push(
    { id: 'tky_dt_fuji', region: 'tokyo', group: 'daytrip', icon: '🗻', tags: ['nature', 'temple'], start: 8, stops: ['tky_wh_kitaguchi', 'tky_wh_oshino'] },
    { id: 'tky_dt_tomioka', region: 'tokyo', group: 'daytrip', icon: '🧵', tags: ['culture'], start: 9, stops: ['tky_wh_tomioka'] },
    { id: 'hok_dt_jomon', region: 'hokkaido', group: 'daytrip', icon: '🏺', tags: ['culture', 'nature'], start: 8, stops: ['hok_wh_kakinoshima', 'hok_wh_ofune'] }
  );
  Object.assign(TE.plans, {
    tky_dt_fuji: { title: 'Day trip to Mt Fuji (Yamanashi side)', desc: "Take the Fuji Excursion limited express from Shinjuku to Fujisan Station. Walk to Kitaguchi Hongu Fuji Sengen Shrine, where pilgrims began the climb, then take a Fujikyu bus to the spring ponds of Oshino Hakkai, which they visited to purify themselves. Both are part of the Fujisan World Heritage site." },
    tky_dt_tomioka: { title: 'Day trip to Tomioka Silk Mill', desc: 'Shinkansen or JR to Takasaki, then the small Joshin Line to Joshu-Tomioka and a 15-minute walk. Allow time for the cocoon warehouses, the pillar-free reeling hall and Brunat\'s house, and have soba nearby. Return tickets with admission are sold at Takasaki Station.' }
  });
  Object.assign(TJ.plans, {
    tky_dt_fuji: { title: '富士山（山梨側）への日帰り旅', desc: "新宿から特急「富士回遊」で富士山駅へ。歩いて、富士講の人々が登山を始めた北口本宮冨士浅間神社へ。そのあと富士急バスで、身を清めた湧き水の池・忍野八海へ。どちらも世界遺産「富士山」の構成資産です。" },
    tky_dt_tomioka: { title: '富岡製糸場への日帰り旅', desc: '新幹線かJRで高崎へ行き、小さな上信電鉄で上州富岡駅へ。歩いて約15分です。置繭所、柱のない繰糸所、ブリュナ館をゆっくり見て、近くでそばを。高崎駅で入場券付きの往復きっぷが買えます。' }
  });
  Object.assign(TE.plans, {
    hok_dt_jomon: { title: 'Jomon sites of Minamikayabe (from Hakodate)', desc: 'An early Hakodate Bus along the Pacific coast (about 90 minutes) to the Jomon Culture Center and the great U-shaped mound of Kakinoshima, then on to the deep pit dwellings of Ofune. Buses are few, so fix the times before you go; the centre is closed on Mondays and the last Friday of each month.' }
  });
  Object.assign(TJ.plans, {
    hok_dt_jomon: { title: '南茅部の縄文遺跡へ（函館から日帰り）', desc: '朝早い函館バスで太平洋沿いを約90分。縄文文化交流センターと垣ノ島遺跡の大きな「コ」の字の盛土を見て、大船遺跡の深い竪穴へ。バスの本数が少ないので時刻を決めてから。センターは月曜と毎月最終金曜が休館です。' }
  });
  Object.assign(TJ.areas, {
    Fujiyoshida: '富士吉田', Oshino: '忍野', Fujinomiya: '富士宮', Tomioka: '富岡', 'Hakodate (Minamikayabe)': '函館市南茅部'
  });
})();
