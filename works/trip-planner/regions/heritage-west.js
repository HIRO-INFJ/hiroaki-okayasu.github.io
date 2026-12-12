// World Heritage in western Japan — more of Ancient Kyoto (Ryoan-ji & Ninna-ji, Daigo-ji, Nishi Hongan-ji, Saiho-ji,
// and Enryaku-ji on Mt Hiei), Horyu-ji and Hokki-ji as a day trip from Osaka, and from Fukuoka: Munakata Taisha
// (Hetsu-miya and Nakatsu-miya on Oshima) and the Meiji Industrial Revolution sites at Yahata and Miike.
// Loaded after kyoto.js, osaka.js and fukuoka.js; merges into their globals.
// Facts checked 2026-12-12: Japanese Wikipedia articles for each place; hieizan.or.jp (hours, ¥1,000 pass, access);
// Shiga Prefecture (Konpon-chudo repair since 2016, still under way in Oct 2026); daigoji.or.jp (hours);
// intosaihoji.com / saihoji-kokedera.com (application by the day before, online or return postcard, about 60 min,
// daily visits paused 2027-01-12 – 03-04, Kyoto Bus 73 about 60 min); Hongan-ji PDF (5:30–17:00, 6:00 service);
// crossroadfukuoka.jp (Yahata viewing space: free, 9:30–17:00, closed Mon & 29 Dec–3 Jan; Miyanohara: free, guides,
// closed Mon); Kitakyushu City (Higashida furnace plaza closed for now). Mt Hiei is in Shiga, Horyu-ji in Nara,
// Manda pit in Kumamoto. Nintoku-ryo (Daisen Kofun) is already covered by osa_sakai, so it is not repeated here.
// Official property names: UNESCO / Agency for Cultural Affairs (Kyoto uses the same short name as marks.js).
// Shops on their Tabelog or official pages (open, no closure notice). No shop could be confirmed within walking
// distance of Hokki-ji, Munakata Taisha, Oshima or the Yahata viewing space — none listed there.
// Photos: Wikimedia Commons. Coordinates: Wikipedia / Commons geotags.
(function () {
  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TE = window.REGION_TEXT.en, TJ = window.REGION_TEXT.ja;

  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  const add = (region, en, ja) => { window.SPOTS.push(Object.assign({ region }, en)); TJ.spots[en.id] = ja; };
  const trip = (region, en, ja) => add(region, Object.assign({ daytrip: true }, en), ja);

  const WH = {
    kyoto: { en: 'Historic Monuments of Ancient Kyoto', ja: '古都京都の文化財' },
    horyuji: { en: 'Buddhist Monuments in the Horyu-ji Area', ja: '法隆寺地域の仏教建造物' },
    munakata: { en: 'Sacred Island of Okinoshima and Associated Sites in the Munakata Region', ja: '「神宿る島」宗像・沖ノ島と関連遺産群' },
    meiji: { en: "Sites of Japan's Meiji Industrial Revolution: Iron and Steel, Shipbuilding and Coal Mining", ja: '明治日本の産業革命遺産 製鉄・製鋼、造船、石炭産業' }
  };

  // ---------- Kyoto (in the city) ----------
  add('kyoto', {
    id: 'kyo_wh_ryoanji', name: 'Ryoan-ji Rock Garden & Ninna-ji', ja: '龍安寺の石庭と仁和寺', gq: '龍安寺', area: 'Kinugasa',
    cats: ['temple', 'culture'], lat: 35.0345, lng: 135.7183, dur: 120, time: 'morning', cost: '¥¥', who: ['solo', 'couple'], early: true,
    heritage: WH.kyoto,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Dry-Garden-Ryoanji-3355.jpg/960px-Dry-Garden-Ryoanji-3355.jpg', 'https://commons.wikimedia.org/wiki/File:Dry-Garden-Ryoanji-3355.jpg', 'Fg2', 'Public domain'),
    hours: 'Ryoan-ji about 8:00–17:00 (8:30–16:30 December–February) · Ninna-ji in the daytime — check the official sites',
    history: "Ryoan-ji was founded in 1450 by the warlord Hosokawa Katsumoto, burned in the Onin War and was rebuilt from 1488. Its abbot's hall garden — 15 stones in white gravel, about 25 m by 10 m — is a Special Place of Scenic Beauty. Ten minutes along the Kinukake-no-michi road, Ninna-ji was completed in 888 by Emperor Uda, who later lived there as a monk; its Kondo hall is the 1613 throne hall of the Imperial Palace, moved here in the Kan'ei era. Both temples are part of the Ancient Kyoto World Heritage site.",
    highlights: ['The 15 stones of the rock garden', "The 'I only know contentment' water basin", 'Kyoyochi pond and its strolling garden', "Ninna-ji's Kondo (a former palace throne hall) and five-storey pagoda"],
    tip: 'Ryoan-ji is about 7 minutes on foot from Ryoanji Station on the Randen Kitano Line; Ninna-ji is 3 minutes from Omuro-Ninnaji Station on the same line. Come at opening time — by mid-morning the veranda in front of the rock garden is lined with people.',
    insider: "The stones are set in groups of 5, 2, 3, 2 and 3, and from any point on the veranda at least one of them is hidden — you never see all 15 at once. The famous basin carved with 'ware tada taru wo shiru' (I only know contentment), its square hole doubling as part of all four characters, is a precise copy; the original stands by the Zorokuan tea house, which is not open. Most people leave after the rock garden: walk round Kyoyochi pond, which takes up the south of the grounds, instead. At Ninna-ji, the Kondo is the oldest surviving Shishinden (palace throne hall) in Japan, and the hill behind hides a 3 km miniature of the Shikoku 88-temple pilgrimage, laid out in 1827.",
    season: "Ninna-ji's Omuro cherries are short, double-flowered trees that bloom late — around 20 April — after the rest of Kyoto has finished. They stay low because the ground beneath is hard and shallow.",
    shops: [
      shop('Seigen-in', '西源院', 'food', 'https://tabelog.com/kyoto/A2601/A260202/26000721/', "Sub-temple restaurant inside Ryoan-ji's grounds serving 'nanakusa yudofu' — tofu hot pot with seven vegetables — and shojin (Buddhist vegetarian) sets in a tatami room facing its garden. Lunch only; closed Wednesdays and Thursdays.")
    ]
  }, {
    name: '龍安寺の石庭と仁和寺', hours: '龍安寺はおよそ8:00〜17:00（12〜2月は8:30〜16:30）· 仁和寺は日中。公式サイトで確認を',
    history: "龍安寺は1450年、細川勝元が開いた禅寺です。応仁の乱で焼け、1488年から再興されました。方丈庭園（白砂に15の石、約25m×10m）は国の特別名勝です。きぬかけの路を10分ほど歩くと仁和寺。888年に宇多天皇が完成させ、のちに天皇自身が出家して住んだ寺で、金堂は1613年に建てられた御所の紫宸殿を寛永年間に移したものです。どちらも世界遺産「古都京都の文化財」の構成資産です。",
    highlights: ['石庭の15の石', '「吾唯足知」のつくばい', '鏡容池と池泉回遊式庭園', '仁和寺の金堂（旧紫宸殿）と五重塔'],
    tip: "龍安寺は嵐電北野線の龍安寺駅から徒歩約7分、仁和寺は同じ線の御室仁和寺駅から徒歩約3分です。開門の時間に行くのがおすすめ。昼前には石庭の前の縁側が人で埋まります。",
    insider: "石は5・2・3・2・3の5群に分かれていて、縁側のどこから見ても少なくとも1つは隠れます。15個すべてが一度に見える場所はありません。「吾唯足知（われただたるをしる）」のつくばいは、真ん中の四角い穴が4文字に共通する「口」になる仕掛けですが、順路にあるのは精巧な複製で、本物は非公開の茶室・蔵六庵の露地にあります。多くの人は石庭だけ見て帰りますが、境内の南を大きく占める鏡容池のまわりも歩いてみてください。仁和寺の金堂は現存最古の紫宸殿。裏山には、1827年に開かれた約3kmの「御室八十八ヶ所霊場」（四国八十八ヶ所のミニチュア）があります。",
    season: "仁和寺の「御室桜」は背の低い八重桜で、例年4月20日ごろ、京都の桜がほぼ終わったころに咲きます。地盤が固く根が深く張れないため、低く育つといわれます。",
    shopNotes: ["龍安寺の境内にある塔頭の食事処。七種の野菜が入った「七草湯どうふ」や精進料理を、庭に面した座敷でいただけます。昼のみ、水・木曜休み。"]
  });

  add('kyoto', {
    id: 'kyo_wh_daigoji', name: 'Daigo-ji Temple', ja: '醍醐寺', gq: '醍醐寺', area: 'Daigo',
    cats: ['temple', 'nature', 'culture'], lat: 34.9515, lng: 135.8218, dur: 150, time: 'morning', cost: '¥¥', who: ['couple', 'solo'],
    heritage: WH.kyoto,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Daigoji_Kyoto02bs4200.jpg/960px-Daigoji_Kyoto02bs4200.jpg', 'https://commons.wikimedia.org/wiki/File:Daigoji_Kyoto02bs4200.jpg', '663highland', 'CC BY 2.5'),
    hours: 'Sanbo-in, Garan and treasure hall 9:00–17:00 (to 16:30 from early December to February); entry to Kami-Daigo until 15:00 (14:00 in winter) — check the official site',
    history: "The monk Shobo founded Daigo-ji in 874 on the mountain above, now called Kami-Daigo. The temple grew down the slope, and its five-storey pagoda, finished in 951, is the oldest wooden building in Kyoto Prefecture. In 1598 Toyotomi Hideyoshi held his famous 'Daigo cherry-blossom party' here and himself sketched the plan of the Sanbo-in garden for it.",
    highlights: ['The five-storey pagoda of 951', "Sanbo-in's garden, planned by Hideyoshi", 'The Garan precinct with the Kondo and Benten-do', 'The climb to Kami-Daigo and its hanging-style shrine hall'],
    tip: 'About 10 minutes on foot from Daigo Station on the Tozai subway line, or Keihan Bus 301 from the Hachijo exit of Kyoto Station to the Daigoji stop. Fees are higher in the cherry season (20 March to the third Sunday of April).',
    insider: "Most visitors see only the lower temple. The real beginning is up on the mountain: Kami-Daigo is about an hour's steep climb, and there you find the Daigo-sui spring said to have been found by Shobo — the source of the temple's name — and two National Treasure halls, the Yakushi-do (rebuilt 1121) and the Seiryu-gu shrine hall of 1434. Last entry for the climb is mid-afternoon, so go up first. Back down, look at the pagoda's first floor: its 10th-century murals inside are also National Treasures.",
    season: 'One of Kyoto’s great cherry spots — weeping cherries fill the precincts from late March into early April, when the spring fees apply.',
    shops: [
      shop('Ugetsu Chaya', '醐山料理 雨月茶屋 本店', 'food', 'https://tabelog.com/kyoto/A2601/A260602/26004088/', "Restaurant at the temple serving 'gozan ryori' with vegetables from Mt Daigo — try the Godairiki udon with grilled rice cake, named after the temple's Godairiki-san festival. Hours and closing days vary by season.")
    ]
  }, {
    name: '醍醐寺', hours: '三宝院・伽藍・霊宝館は9:00〜17:00（12月第1日曜の翌日〜2月末は16:30まで）· 上醍醐の受付は15:00まで（冬は14:00）。公式サイトで確認を',
    history: "874年、聖宝（理源大師）が山上、いまの上醍醐に開いた寺です。寺は山すそへ広がり、951年完成の五重塔は京都府内で最古の木造建築です。1598年には豊臣秀吉がここで「醍醐の花見」を催し、そのために三宝院の庭の基本設計を自ら行いました。",
    highlights: ['951年の五重塔', '秀吉が設計した三宝院の庭', '金堂や弁天堂のある伽藍', '上醍醐への山道と懸造りの拝殿'],
    tip: "地下鉄東西線の醍醐駅から徒歩約10分、または京都駅八条口から京阪バス301号系統で「醍醐寺」下車。桜の時期（3月20日〜4月第3日曜）は拝観料が上がります。",
    insider: "ほとんどの人は下醍醐だけで帰りますが、寺の始まりは山の上です。上醍醐までは急な山道を約1時間。聖宝が見つけたと伝わり、寺の名の由来となった湧き水「醍醐水」と、国宝の薬師堂（1121年再建）、1434年の清瀧宮拝殿があります。受付は午後早めに締まるので、先に登るのがおすすめ。下に戻ったら五重塔の初層にも注目を。内部の10世紀の壁画も国宝です。",
    season: "京都屈指の桜の名所。3月下旬〜4月上旬はしだれ桜が境内を埋め、春期料金になります。",
    shopNotes: ["醍醐寺にある食事処で、醍醐山の野菜を使った「醐山料理」が味わえます。焼いた餅がのった「五大力うどん」は寺の五大力さんにちなむ名物。営業時間と休みは季節で変わります。"]
  });

  add('kyoto', {
    id: 'kyo_wh_nishihonganji', name: 'Nishi Hongan-ji Temple', ja: '西本願寺', gq: '西本願寺', area: 'Kyoto Station',
    cats: ['temple', 'culture'], lat: 34.9920, lng: 135.7516, dur: 60, time: 'morning', cost: 'Free', who: ['budget', 'easy', 'solo'], early: true, rain: true,
    heritage: WH.kyoto,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Goeido_Hall_of_West_Honganji_Temple.JPG/960px-Goeido_Hall_of_West_Honganji_Temple.JPG', 'https://commons.wikimedia.org/wiki/File:Goeido_Hall_of_West_Honganji_Temple.JPG', 'そらみみ', 'CC BY-SA 3.0'),
    hours: 'Gates open about 5:30–17:00 (exceptions during services) · grounds and the two great halls are free',
    history: "The head temple of the Jodo Shinshu Hongwanji-ha moved here in 1591 on land given by Toyotomi Hideyoshi. The Goei-do, rebuilt in 1636, is about 62 m by 48 m and 29 m high; the Amida-do beside it was rebuilt in 1760. Both are National Treasures, as are the Karamon gate, the Hiunkaku pavilion, the shoin halls and what is said to be the oldest surviving noh stage.",
    highlights: ['The vast Goei-do and Amida-do halls, both free', 'The Karamon, nicknamed the gate you could gaze at until sunset', 'The 400-year-old ginkgo in front of the halls', 'The drum tower used by the Shinsengumi'],
    tip: 'A little over 20 minutes on foot from Kyoto Station, so it fits before or after a train. Shoes come off at the hall steps; you can sit on the tatami as long as you like.',
    insider: "Come at 6:00 for the morning service, held first in the Amida-do and then the Goei-do — anyone may join and sit at the back. The big ginkgo is known as the 'fire-stopping ginkgo': legend says it sprayed water on the Goei-do in the great fire of 1788. On the south side, the elaborately carved Karamon is a National Treasure that most people miss. The drum tower at the north-east corner was a base of the Shinsengumi in the 1860s.",
    season: 'The ginkgo turns gold in late autumn.',
    shops: [
      shop('Kameya Mutsu', '亀屋陸奥', 'sweets', 'https://kameyamutsu.jp/', "Confectioner in front of the temple, founded in 1421 and a supplier of offerings to Hongan-ji. Its signature 'matsukaze' is a soft baked miso-flavoured cake topped with poppy seeds. 8:30–17:00, closed Wednesdays.")
    ]
  }, {
    name: '西本願寺', hours: 'およそ5:30〜17:00（法要期間中は例外あり）· 境内と御影堂・阿弥陀堂は無料',
    history: "浄土真宗本願寺派の本山で、1591年に豊臣秀吉から寄進された土地に移ってきました。1636年再建の御影堂は南北約62m・東西約48m・高さ29m、隣の阿弥陀堂は1760年の再建です。どちらも国宝で、唐門、飛雲閣、書院、現存最古といわれる北能舞台も国宝です。",
    highlights: ['無料で上がれる巨大な御影堂と阿弥陀堂', '一日見ていても飽きない「日暮門」こと唐門', '堂の前の樹齢約400年の大銀杏', '新選組が屯所にした太鼓楼'],
    tip: "京都駅から歩いて20分あまり。列車の前後に寄れます。堂の石段で靴を脱げば、畳に座って好きなだけ過ごせます。",
    insider: "朝6時からのお晨朝（朝のお勤め）は、阿弥陀堂、御影堂の順で行われ、誰でも後ろに座って参拝できます。大銀杏は「火伏せの銀杏」。1788年の大火で水を噴いて御影堂を守ったと伝わります。境内の南側にある国宝の唐門は、見落とす人が多い場所です。北東の角の太鼓楼は、幕末に新選組が屯所としました。",
    season: "晩秋は大銀杏が黄金色に。",
    shopNotes: ["西本願寺の門前で1421年に創業した菓子舗。本願寺の御用達です。名物「松風」は、味噌風味のふんわりした焼き菓子にけしの実をのせたもの。8:30〜17:00、水曜定休。"]
  });

  add('kyoto', {
    id: 'kyo_wh_saihoji', name: 'Saiho-ji (Moss Temple)', ja: '西芳寺（苔寺）', gq: '西芳寺', area: 'Matsuo', local: true,
    cats: ['temple', 'nature'], lat: 34.9920, lng: 135.6833, dur: 90, time: 'any', cost: '¥¥¥', who: ['solo', 'couple'],
    book: 'must', bookUrl: 'https://intosaihoji.com/nichinichi/', shut: ['2027-01-12/2027-03-04'],
    heritage: WH.kyoto,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Saih%C5%8D-ji_%28Nishikyo_Kyoto%29_hdsr_Garden_S5_17.jpg/960px-Saih%C5%8D-ji_%28Nishikyo_Kyoto%29_hdsr_Garden_S5_17.jpg', 'https://commons.wikimedia.org/wiki/File:Saih%C5%8D-ji_(Nishikyo_Kyoto)_hdsr_Garden_S5_17.jpg', 'Hyppolyte de Saint-Rambert', 'CC BY 4.0'),
    hours: 'Visits by advance application only (online or return postcard, by the day before) · daily visits paused 12 January – 4 March 2027 — check the official site',
    history: "Tradition says the monk Gyoki made a temple here in 731. In 1339 the Zen master and garden designer Muso Soseki revived it and laid out the garden. About 120 kinds of moss now cover it — but the moss is not Muso's design: the garden, in a damp valley by a river, is said to have turned green only in the late Edo period. Public visits ended in 1977, and since then you must apply and take part in a service.",
    highlights: ['About 120 kinds of moss around the Golden Pond', 'Copying a sutra in the main hall before the garden', 'The Shonan-tei tea house', 'A garden with few people, because numbers are limited'],
    tip: "Apply on the temple's site (an account is needed) or by return postcard; groups of five or more are not accepted. From Kyoto Station, Kyoto Bus 73 to Koke-dera/Suzumushi-dera takes about 60 minutes, then 3 minutes on foot.",
    insider: "Booking is the whole point: because visitors are few and arrive together, you walk the moss garden almost alone. You first sit in the main hall to copy a sutra — the visit takes about an hour. Above the pond garden is a dry stone 'waterfall' that is said to be the oldest of its kind in Japan; it is usually closed. The bus stop is named after Suzumushi-dera next door, where crickets sing all year — it is a separate temple with its own queue.",
    season: 'The moss is greenest in the rainy season (June) and after rain; autumn maples add red.',
    shops: [
      shop('Yunochaya', '柚之茶屋', 'food', 'https://tabelog.com/kyoto/A2601/A260403/26006773/', 'Old-style soba and sweets house a short walk from the temple, with tables and tatami. Known for its tororo (grated yam) soba. Cash only, no reservations.')
    ]
  }, {
    name: '西芳寺（苔寺）', hours: '事前申込制（オンラインか往復はがき、前日まで）· 2027年1月12日〜3月4日は日々参拝を休止。公式サイトで確認を',
    history: "731年に行基が寺を開いたと伝わります。1339年、作庭でも知られる禅僧・夢窓疎石が招かれて再興し、庭をつくりました。いまは約120種の苔に覆われていますが、苔は夢窓の設計ではありません。川沿いの湿った谷にあるため、緑に覆われたのは江戸時代後期とされます。1977年に一般公開をやめ、以後は申し込んで法要に参加する形になりました。",
    highlights: ['黄金池のまわりの約120種の苔', '庭の前に本堂で写経', '茶室・湘南亭', '人数が限られるので静かな庭'],
    tip: "寺の申込サイト（アカウント登録が必要）か往復はがきで申し込みます。5人以上のグループは受け付けていません。京都駅から京都バス73系統で約60分、「苔寺・すず虫寺」下車、徒歩3分。",
    insider: "予約制だからこその体験です。少人数が一度に入るので、苔の庭をほとんど貸し切りのように歩けます。まず本堂で写経をしてから庭へ。全体で約1時間です。池の庭の上には、日本最古ともいわれる枯山水の石組（枯滝）がありますが、ふだんは非公開です。バス停の名のもとになった隣の鈴虫寺は別のお寺で、一年中鈴虫が鳴いています。",
    season: "苔がいちばん青いのは梅雨（6月）と雨上がり。秋は紅葉が加わります。",
    shopNotes: ["寺から歩いてすぐの昔ながらのそば・甘味処。テーブル席と座敷があり、とろろそばが名物です。現金のみ、予約不可。"]
  });

  trip('kyoto', {
    id: 'kyo_wh_enryakuji', name: 'Enryaku-ji on Mt Hiei', ja: '比叡山延暦寺', gq: '比叡山延暦寺 根本中堂', area: 'Mt Hiei',
    pref: { en: 'Shiga', ja: '滋賀県', town: { en: 'Otsu', ja: '大津' } },
    cats: ['temple', 'nature', 'view'], lat: 35.0705, lng: 135.8409, dur: 240, time: 'morning', cost: '¥¥', who: ['solo', 'couple'],
    heritage: WH.kyoto,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Enryakuji_Shakado.jpg/960px-Enryakuji_Shakado.jpg', 'https://commons.wikimedia.org/wiki/File:Enryakuji_Shakado.jpg', 'KENPEI', 'CC BY-SA 3.0'),
    hours: 'Todo 9:00–16:00 all year; Saito and Yokawa 9:00–16:00 (from 9:30 December–February); last entry 15:45 — may change for snow',
    history: "Saicho founded the temple in 788 and it received the name Enryaku-ji in 823. It became the great training centre of Japanese Buddhism: Honen, Shinran, Eisai, Dogen and Nichiren all studied here before founding their own schools. Oda Nobunaga's army burned the mountain in 1571; the main hall, Konpon-chudo, was rebuilt in 1642 under the shogun Iemitsu. The temple is spread over three areas — Todo, Saito and Yokawa — and is part of the Ancient Kyoto World Heritage site, although it stands in Otsu, Shiga.",
    highlights: ['Konpon-chudo and its lamp said to have burned since Saicho', 'Shaka-do in the quiet Saito area, the oldest building on the mountain', 'Cedar forest walks between the three areas', 'Views over Lake Biwa'],
    tip: "One pass (¥1,000 for adults) covers all three areas. From the Shiga side, take the JR Kosei Line to Hieizan-Sakamoto, the Keihan line to Sakamoto-Hieizanguchi and the Sakamoto Cable — about 40 minutes from Sakamoto. From Kyoto, the Hieizan drive bus from Keihan Sanjo takes about 70 minutes; the Eizan cable car and ropeway from Yase are closed in winter.",
    insider: "Konpon-chudo has been under a major repair of its roof and paintwork since 2016, so the inside is limited — check the official site; the lamp of the 'eternal Dharma flame' was relit from Risshaku-ji in Yamagata after Nobunaga's fire. Walk on to Saito: the Shaka-do there was moved from Onjo-ji temple by Hideyoshi in 1595 and is the oldest building on the mountain, in deep cedar woods with few visitors. Monks still undertake the thousand-day circuit, walking the mountain on 1,000 days over seven years.",
    season: 'Several degrees colder than Kyoto: snow and ice in winter, autumn colour from late October.',
    shops: [
      shop('Tsuruya Kihachi (Teuchi Soba Tsuruki)', '鶴屋喜八（旧 手打蕎麦鶴㐂）', 'food', 'https://tabelog.com/shiga/A2501/A250101/25000032/', 'Soba house 3 minutes from Sakamoto-Hieizanguchi Station that says it has served soba since the Kan’ei era (its listing gives 1632) — the classic stop before or after the Sakamoto Cable. 11:00–16:00 until sold out; irregular closing days.')
    ]
  }, {
    name: '比叡山延暦寺', hours: '東塔は通年9:00〜16:00、西塔・横川は9:00〜16:00（12〜2月は9:30から）、受付は15:45まで。雪などで変わることがあります',
    history: "788年に最澄が開き、823年に延暦寺の名を賜りました。日本仏教の一大修行の場となり、法然・親鸞・栄西・道元・日蓮もここで学んでから、それぞれの宗派を開いています。1571年に織田信長の焼き討ちに遭い、総本堂の根本中堂は1642年、徳川家光によって再建されました。東塔・西塔・横川の三塔に分かれ、滋賀県大津市にありますが、世界遺産「古都京都の文化財」の構成資産です。",
    highlights: ['根本中堂と、最澄以来といわれる不滅の法灯', '静かな西塔の釈迦堂（山内最古の建物）', '三塔を結ぶ杉木立の道', '琵琶湖の眺め'],
    tip: "三塔共通の巡拝券は大人1,000円。滋賀側からはJR湖西線で比叡山坂本駅、京阪で坂本比叡山口駅、坂本ケーブルで上がります（坂本から約40分）。京都からは京阪三条から比叡山ドライブバスで約70分。八瀬からの叡山ケーブル・ロープウェイは冬期運休です。",
    insider: "根本中堂は2016年から屋根の葺き替えと塗り直しの大改修中で、堂内の拝観は限られます。公式サイトで確認を。不滅の法灯は信長の焼き討ちで途絶え、山形の立石寺から分けた火で再びともされました。足を延ばして西塔へ。釈迦堂は1595年に秀吉が園城寺から移した山内最古の建物で、深い杉林の中、人もまばらです。いまも7年をかけて1000日山を歩く千日回峰行が続けられています。",
    season: "京都市内より数度寒く、冬は雪と凍結に注意。紅葉は10月下旬から。",
    shopNotes: ["坂本比叡山口駅から徒歩3分。寛永年間から続くとされる（店の掲載情報では1632年）そば屋で、坂本ケーブルの前後に寄る定番です。11:00〜16:00（売り切れまで）、不定休。"]
  });

  // ---------- Osaka day trip: Horyu-ji (Nara) ----------
  const IKARUGA = { en: 'Nara', ja: '奈良県', town: { en: 'Ikaruga', ja: '斑鳩' } };
  trip('osaka', {
    id: 'osa_wh_horyuji', name: 'Horyu-ji Temple (day trip)', ja: '法隆寺（日帰り）', gq: '法隆寺', area: 'Ikaruga',
    pref: IKARUGA,
    cats: ['temple', 'culture'], lat: 34.6147, lng: 135.7341, dur: 150, time: 'morning', cost: '¥¥', who: ['solo', 'couple'],
    heritage: WH.horyuji,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Horyuji_Temple_01_b.jpg/960px-Horyuji_Temple_01_b.jpg', 'https://commons.wikimedia.org/wiki/File:Horyuji_Temple_01_b.jpg', 'Reggaeman (edited by 663highland)', 'CC BY-SA 3.0'),
    hours: 'About 8:00–17:00 (to 16:30 from 4 November to 21 February) — check the official site',
    history: "Tradition dates Horyu-ji to 607 and Prince Shotoku. The Nihon Shoki records that it burned down completely in 670, and excavation of the earlier temple site in 1939 settled that the present western precinct is a late-7th-century rebuilding — still among the oldest wooden buildings in the world. The eastern precinct grew around the octagonal Yumedono, built in 739 on the site of Shotoku's palace. In 1993 it was inscribed as a World Heritage site together with Hokki-ji.",
    highlights: ['The Kondo and five-storey pagoda of the western precinct', 'The octagonal Yumedono', 'The Kudara Kannon and the Tamamushi Shrine in the treasure halls', 'Clay figure scenes inside the pagoda'],
    tip: 'From Osaka or Tennoji, the JR Yamatoji Rapid runs straight to Horyuji Station; then walk about 20 minutes or take the bus to Horyuji-sando. The same line continues to Nara, so you can add Nara Park in the afternoon.',
    insider: "Look at the middle gate (Chumon): it has an even number of bays, so a pillar stands right in the centre of the entrance — very unusual for a temple gate. Under the eaves, the brackets are carved in flowing 'cloud' shapes, a style found almost only in the Horyu-ji group. Peer into the ground floor of the pagoda for clay scenes, including the death of the Buddha. The Kuse Kannon in the Yumedono is a hidden Buddha, shown only for about a month each in spring (from 11 April) and autumn.",
    shops: [
      shop('Shokodo Horimoto', '松鼓堂 堀本', 'food', 'https://tabelog.com/nara/A2902/A290203/29000009/', "Folk-style teahouse on the approach serving Yamato chagayu — the tea-boiled rice porridge of Nara — plus plum udon, kuzukiri and zenzai. 11:00–16:00, irregular closing days."),
      shop('Matsumotoya', '松本屋', 'food', 'https://tabelog.com/nara/A2902/A290203/29001232/', 'Old-style dining room on the approach, known for persimmon zaru udon with persimmon kneaded into the noodles, persimmon-leaf sushi and cold chagayu. Irregular closing days.')
    ]
  }, {
    name: '法隆寺（日帰り）', hours: 'およそ8:00〜17:00（11月4日〜2月21日は16:30まで）。公式サイトで確認を',
    history: "607年、聖徳太子の創建と伝わります。日本書紀は670年に「一屋余すことなく」焼けたと記し、1939年の若草伽藍の発掘で、いまの西院伽藍は7世紀後半の再建とする説が定まりました。それでも世界最古級の木造建築群です。東院は739年、斑鳩宮の跡に建てられた八角の夢殿を中心とします。1993年、法起寺とともに世界遺産に登録されました。",
    highlights: ['西院伽藍の金堂と五重塔', '八角形の夢殿', '大宝蔵院の百済観音と玉虫厨子', '五重塔初層の塑像群'],
    tip: "大阪駅や天王寺駅からJR大和路快速で法隆寺駅まで乗り換えなし。駅から徒歩約20分、またはバスで「法隆寺参道」へ。同じ線で奈良へ続くので、午後に奈良公園を足せます。",
    insider: "中門に注目を。柱の間が偶数なので、入口の真ん中に柱が立っています。寺の門としてはとても珍しい形です。軒下の組物は雲のような曲線の「雲斗・雲肘木」で、法隆寺系の建物にほぼ限られる様式です。五重塔の初層をのぞくと、釈迦の入滅などを表した塑像の群れが見えます。夢殿の救世観音は秘仏で、公開は春（4月11日から）と秋の各約1か月だけです。",
    shopNotes: ["参道沿いの民芸調の甘味処。奈良の「大和の茶がゆ」のほか、梅うどん、くずきり、ぜんざいも。11:00〜16:00、不定休。", "参道の昔ながらの食堂。柿を練り込んだ「柿ざるうどん」が名物で、柿の葉寿司や冷やし茶がゆも。不定休。"]
  });

  trip('osaka', {
    id: 'osa_wh_hokiji', name: 'Hokki-ji Temple (day trip)', ja: '法起寺（日帰り）', gq: '法起寺', area: 'Ikaruga', local: true,
    pref: IKARUGA,
    cats: ['temple', 'nature'], lat: 34.6230, lng: 135.7462, dur: 40, time: 'any', cost: '¥', who: ['solo', 'couple'],
    heritage: WH.horyuji,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Hokiji03ds1536.jpg/960px-Hokiji03ds1536.jpg', 'https://commons.wikimedia.org/wiki/File:Hokiji03ds1536.jpg', '663highland', 'CC BY 2.5'),
    hours: 'Daytime (check the official site)',
    history: "Tradition says Prince Shotoku's son Yamashiro no Oe turned the Okamoto Palace, where Shotoku lectured on the Lotus Sutra, into a temple; the hall was begun in 638. Its three-storey pagoda, completed around 706, is about 24 m tall — the oldest three-storey pagoda in Japan and a National Treasure. Together with Horyu-ji it forms the World Heritage site.",
    highlights: ['The oldest three-storey pagoda in Japan', 'A layout that mirrors Horyu-ji', 'Fields and villages on the walk from Horyu-ji', 'Cosmos fields in October'],
    tip: 'About 2.5 km north-east of JR Horyuji Station — a walk of around 30 minutes through fields. Bus 81 to Hokkiji-mae runs only on weekends and holidays.',
    insider: "At Horyu-ji the main hall stands on the left and the pagoda on the right; here it is the other way round, a plan known as the 'Hokki-ji style'. Few tour groups come this far, so you often have the pagoda to yourself. The fields around it are planted with cosmos by local farmers to keep the old rural landscape of the World Heritage site.",
    season: 'Cosmos around the pagoda are at their best around mid-October.'
  }, {
    name: '法起寺（日帰り）', hours: '日中（公式サイトで確認を）',
    history: "聖徳太子が法華経を講じた岡本宮を、子の山背大兄王が寺に改めたと伝わり、638年に金堂の建立が始まりました。706年ごろ完成した三重塔は高さ約24mで、日本最古の三重塔、国宝です。法隆寺とともに世界遺産を構成します。",
    highlights: ['日本最古の三重塔', '法隆寺と左右が逆の伽藍配置', '法隆寺からの田園の道', '10月のコスモス'],
    tip: "JR法隆寺駅から北東へ約2.5km、田んぼの中を歩いて30分ほど。「法起寺前」へのバス（81系統）は土日祝のみです。",
    insider: "法隆寺では金堂が左（西）、塔が右（東）ですが、ここは逆。「法起寺式伽藍配置」と呼ばれます。団体客はあまり足を延ばさないので、塔をひとりじめできることも。まわりの畑のコスモスは、世界遺産の田園風景を守るために地元の農家が育てているものです。",
    season: "塔のまわりのコスモスは例年10月中旬ごろが見ごろ。"
  });

  // ---------- Fukuoka day trips ----------
  const MUNAKATA = { en: 'Fukuoka', ja: '福岡県', town: { en: 'Munakata', ja: '宗像' } };
  trip('fukuoka', {
    id: 'fuk_wh_munakata', name: 'Munakata Taisha Hetsu-miya', ja: '宗像大社 辺津宮', gq: '宗像大社 辺津宮', area: 'Munakata',
    pref: MUNAKATA,
    cats: ['temple', 'culture'], lat: 33.8312, lng: 130.5142, dur: 90, time: 'morning', cost: 'Free', who: ['couple', 'easy'],
    heritage: WH.munakata,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Honden_of_Munakata_Grand_Shrine_%28Hetsu_Shrine%29.JPG/960px-Honden_of_Munakata_Grand_Shrine_%28Hetsu_Shrine%29.JPG', 'https://commons.wikimedia.org/wiki/File:Honden_of_Munakata_Grand_Shrine_(Hetsu_Shrine).JPG', 'そらみみ (Soramimi)', 'CC BY-SA 4.0'),
    hours: 'Shrine grounds open daily; Shinpokan treasure hall in the daytime (check the official site)',
    history: "Munakata Taisha is three shrines for three goddesses: Ichikishima-hime here on the mainland, Tagitsu-hime at Nakatsu-miya on Oshima island, and Tagori-hime at Okitsu-miya on Okinoshima, 60 km out at sea. The main hall was rebuilt in 1578 by the chief priest Munakata Ujisada and the worship hall in 1590 by Kobayakawa Takakage; both are Important Cultural Properties. The shrines, Okinoshima and the Shinbaru-Nuyama tombs of the Munakata clan form the World Heritage site.",
    highlights: ['The 16th-century main and worship halls', 'Takamiya Saijo, an open-air ritual site in the woods', 'Okinoshima treasures in the Shinpokan', 'Daini-gu and Daisan-gu, shrines for the two island goddesses'],
    tip: 'From JR Togo Station on the Kagoshima Main Line, take the bus to Munakata-taisha-mae. Combine it with Nakatsu-miya by taking the bus on to Kozu port for the Oshima ferry.',
    insider: "Climb the path behind the halls to Takamiya Saijo: there is no building, just a sacred enclosure among trees, set over an ancient ritual site — closer to how the gods were worshipped on Okinoshima than any hall. Okinoshima itself cannot be visited — only the shrine's priests land there, taking turns — so the Shinpokan is your chance to see what was left on the island over centuries: its offerings, about 80,000 items, are designated together as a National Treasure. Many local cars carry Munakata stickers; the shrine is said to be where car traffic-safety charms began.",
    season: 'Autumn grand festival 1–3 October, opening with the Miare-sai boat procession at sea.'
  }, {
    name: '宗像大社 辺津宮', hours: '境内は毎日参拝可。神宝館は日中（公式サイトで確認を）',
    history: "宗像大社は三女神を祀る3つの宮の総称です。本土の辺津宮に市杵島姫神、大島の中津宮に湍津姫神、沖合約60kmの沖ノ島の沖津宮に田心姫神。本殿は1578年に大宮司・宗像氏貞が、拝殿は1590年に小早川隆景が再建し、どちらも重要文化財です。3つの宮と沖ノ島、宗像氏の新原・奴山古墳群が世界遺産を構成します。",
    highlights: ['16世紀の本殿と拝殿', '森の中の野外の祭場・高宮祭場', '神宝館の沖ノ島の宝物', '島の二女神を祀る第二宮・第三宮'],
    tip: "JR鹿児島本線の東郷駅からバスで「宗像大社前」へ。中津宮も回るなら、そのままバスで神湊港へ出て大島行きの船に。",
    insider: "社殿の裏の道を上って高宮祭場へ。建物はなく、木々に囲まれた神域があるだけで、古代の祭祀遺跡の上に設けられています。社殿よりも、沖ノ島での祈りの姿に近い場所です。沖ノ島には一般の人は上陸できず、宗像大社の神職が交代で渡るだけ。だからこそ神宝館が、島に何百年も奉納されてきたものを見られる場所です。奉献品は約8万点がまとめて国宝に指定されています。地元の車によく貼られている宗像大社のステッカーにも注目を。車の交通安全のお守りはここから始まったといわれます。",
    season: "10月1〜3日の秋季大祭は、海上神幸「みあれ祭」で幕を開けます。"
  });

  trip('fukuoka', {
    id: 'fuk_wh_nakatsumiya', name: 'Nakatsu-miya on Oshima Island', ja: '大島の宗像大社 中津宮', gq: '宗像大社 中津宮', area: 'Chikuzen-Oshima', local: true,
    pref: MUNAKATA,
    cats: ['temple', 'nature', 'view'], lat: 33.8973, lng: 130.4319, dur: 150, time: 'any', cost: '¥', who: ['solo', 'couple'],
    heritage: WH.munakata,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Haiden_of_Munakata_Grand_Shrine_%28Nakatsu_Shrine%29.JPG/960px-Haiden_of_Munakata_Grand_Shrine_%28Nakatsu_Shrine%29.JPG', 'https://commons.wikimedia.org/wiki/File:Haiden_of_Munakata_Grand_Shrine_(Nakatsu_Shrine).JPG', 'そらみみ (Soramimi)', 'CC BY-SA 4.0'),
    hours: 'Shrine grounds open daily · ferries from Kozu several times a day (check the Munakata City timetable)',
    history: "Nakatsu-miya enshrines Tagitsu-hime, the middle of the three Munakata goddesses, on Chikuzen-Oshima, the largest island in Fukuoka Prefecture. On the island's north side, the Okitsu-miya Yohaisho is a hall for worshipping Okinoshima from afar, since the island itself is closed. Both are part of the World Heritage site.",
    highlights: ['The shrine five minutes from the ferry pier', 'The Tanabata stone shrines either side of a stream', 'Okitsu-miya Yohaisho, facing Okinoshima', 'Mitake shrine on the hill above, with ancient ritual remains'],
    tip: 'From Kozu port, the passenger boat takes about 15 minutes and the car ferry about 25; Nakatsu-miya is about 5 minutes on foot from Oshima port. Check the last boat back before you set off round the island.',
    insider: "Nakatsu-miya is said to be where the Tanabata (Star Festival) legend took root in Japan: a stream called the Amanogawa — the Milky Way — runs through the grounds, with small stone shrines to the Weaver and the Herdsman on either bank, and the island holds its Tanabata festival on the 7th day of the 7th lunar month. Climb to Okumiya Mitake shrine above, where magatama beads and iron swords from ancient rituals were dug up. At the Yohaisho you stand where islanders pray towards Okinoshima across the sea.",
    season: 'The Miare-sai on 1 October: fishing boats decked with flags bring the goddesses of Oshima and Okinoshima to the mainland.'
  }, {
    name: '大島の宗像大社 中津宮', hours: '境内は毎日参拝可 · 神湊からの船は1日に数便（宗像市の時刻表で確認を）',
    history: "中津宮は三女神のうち湍津姫神を祀り、福岡県最大の島・筑前大島にあります。島の北側の沖津宮遙拝所は、渡れない沖ノ島を遠くから拝むための場所です。どちらも世界遺産の構成資産です。",
    highlights: ['船着き場から5分の社殿', '小川をはさむ七夕の石の祠', '沖ノ島に向かう沖津宮遙拝所', '島の上の御嶽神社と古代祭祀の跡'],
    tip: "神湊港から旅客船で約15分、フェリーで約25分。中津宮は大島港から徒歩約5分です。島を回る前に、帰りの最終便を確かめておきましょう。",
    insider: "中津宮は日本の七夕伝説発祥の地ともいわれます。境内を「天の川」という小川が流れ、両岸に織女社と牽牛社の石の祠が向かい合います。七夕祭りは旧暦7月7日の夜。山の上の奥宮・御嶽神社からは、古代の祭祀に使われた勾玉や鉄剣が出土しています。遙拝所では、島の人々が海の向こうの沖ノ島に祈ってきた場所に立てます。",
    season: "10月1日のみあれ祭では、大漁旗を掲げた漁船団が大島と沖ノ島の女神を本土へ迎えます。"
  });

  trip('fukuoka', {
    id: 'fuk_wh_yahata', name: 'Imperial Steel Works Viewing Space, Yahata', ja: '官営八幡製鐵所 旧本事務所眺望スペース', gq: '官営八幡製鐵所 旧本事務所眺望スペース', area: 'Yahata', local: true,
    pref: { en: 'Fukuoka', ja: '福岡県', town: { en: 'Kitakyushu', ja: '北九州' } },
    cats: ['culture', 'view'], lat: 33.8745, lng: 130.8093, dur: 40, time: 'any', cost: 'Free', who: ['budget', 'easy', 'solo'], closed: [1], yearEnd: true,
    heritage: WH.meiji,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/%E5%85%AB%E5%B9%A1%E8%A3%BD%E9%89%84%E6%89%80%E6%97%A7%E6%9C%AC%E4%BA%8B%E5%8B%99%E6%89%80.JPG/960px-%E5%85%AB%E5%B9%A1%E8%A3%BD%E9%89%84%E6%89%80%E6%97%A7%E6%9C%AC%E4%BA%8B%E5%8B%99%E6%89%80.JPG', 'https://commons.wikimedia.org/wiki/File:%E5%85%AB%E5%B9%A1%E8%A3%BD%E9%89%84%E6%89%80%E6%97%A7%E6%9C%AC%E4%BA%8B%E5%8B%99%E6%89%80.JPG', 'Indiana jo', 'CC BY-SA 4.0'),
    hours: '9:30–17:00 (last entry 16:30) · closed Mondays (next day if a holiday) and 29 December – 3 January · free',
    history: "The government steelworks at Yahata opened in 1897, and its first blast furnace was fired on 5 February 1901 — the start of large-scale iron and steel making in Japan. Its red-brick former head office (1899), repair shop and former forge, plus a pumping station in Nakama, were inscribed in 2015 as part of the Meiji Industrial Revolution sites. They stand inside a working steelworks and are not open, so this viewing space, opened in 2015, is where you see the head office.",
    highlights: ['The symmetrical red-brick head office with its central dome', 'A free viewing terrace with panels', 'The preserved Higashida No. 1 blast furnace nearby', 'An easy add-on to Mojiko Retro'],
    tip: 'About 10 minutes on foot from JR Space World Station, about 13 minutes by local train from Kokura. Personal photos are fine, but tripods and long telephoto lenses are not allowed.',
    insider: "You look at the building across a fence and a stretch of rail yard — that distance is the point: the steelworks is still running. The head office once held the rooms of the director, the chief engineer and the foreign engineers who advised the young works; after 1922 it became a research and testing building. The station is still called Space World, though the theme park closed in 2018. Nearby, the furnace standing in Higashida is the tenth rebuilding of the 1901 furnace, retired in 1972 — but its plaza is closed for now because of damaged parts, so view it from outside. Kitakyushu City sometimes runs limited inside tours by application.",
  }, {
    name: '官営八幡製鐵所 旧本事務所眺望スペース', hours: '9:30〜17:00（入場16:30まで）· 月曜（祝日なら翌日）と12月29日〜1月3日休み · 無料',
    history: "官営八幡製鐵所は1897年に開庁し、1901年2月5日に東田第一高炉に火が入りました。日本の本格的な鉄鋼生産の始まりです。赤れんがの旧本事務所（1899年）、修繕工場、旧鍛冶工場と中間市の遠賀川水源地ポンプ室が、2015年に「明治日本の産業革命遺産」として登録されました。どれも稼働中の製鉄所の中にあって非公開なので、同じ年に開いたこの眺望スペースから旧本事務所を眺めます。",
    highlights: ['中央にドームを載せた左右対称の赤れんが', '解説パネルのある無料の展望スペース', '近くに保存された東田第一高炉', '門司港レトロと組み合わせやすい'],
    tip: "JRスペースワールド駅から徒歩約10分。小倉から普通列車で約13分です。個人の撮影はできますが、三脚や大きな望遠レンズは持ち込めません。",
    insider: "フェンスと線路の向こうに建物を眺める距離感こそが特徴で、製鉄所はいまも動いています。旧本事務所には長官室や技監室、指導にあたった外国人技師の部屋があり、1922年以降は研究所や試験所として使われました。テーマパークは2018年に閉園しましたが、駅名はいまも「スペースワールド」。近くの東田に立つ高炉は1901年の高炉の第10次改修炉で1972年に役目を終えたものですが、広場は危険箇所があるため当面立ち入り禁止なので、外から見ましょう。北九州市は申し込み制の内部見学会を行うことがあります。",
  });

  trip('fukuoka', {
    id: 'fuk_wh_miike', name: 'Miike Coal Mine: Miyanohara & Manda Pits', ja: '三池炭鉱 宮原坑・万田坑', gq: '三池炭鉱宮原坑', area: 'Omuta', local: true,
    pref: { en: 'Fukuoka', ja: '福岡県', town: { en: 'Omuta', ja: '大牟田' } },
    cats: ['culture'], lat: 33.0137, lng: 130.4557, dur: 150, time: 'any', cost: '¥', who: ['solo', 'budget'], closed: [1], yearEnd: true,
    heritage: WH.meiji,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Miyanohara_Pit_of_Miike_Coal_Mine_%28southwest%29.jpg/960px-Miyanohara_Pit_of_Miike_Coal_Mine_%28southwest%29.jpg', 'https://commons.wikimedia.org/wiki/File:Miyanohara_Pit_of_Miike_Coal_Mine_(southwest).jpg', 'そらみみ (Soramimi)', 'CC BY-SA 4.0'),
    hours: 'Miyanohara: daytime, free, closed Mondays · Manda: about 9:30–17:00, closed Mondays (paid area) — check the official sites',
    history: "Miike was Japan's greatest coal mine. Mitsui took it over in 1889 and put the US-trained engineer Dan Takuma in charge. Miyanohara pit opened in 1898 and produced 400,000–500,000 tonnes a year until 1931; its No. 2 shaft of 1901 keeps a brick winding house and what is described as Japan's oldest surviving steel headframe. Manda pit, just over the border in Arao, Kumamoto, began production in 1902, and its No. 2 headframe was completed in 1908. The mine closed on 30 March 1997.",
    highlights: ["Miyanohara's steel headframe and brick winding house", 'Free explanations by local guides', 'The track bed of the Miike mine railway', 'Manda pit, with its original winding machines'],
    tip: 'Omuta Station (JR and the Nishitetsu line from Tenjin via Yanagawa) is about 12 minutes by car from Miyanohara; Manda is about 7 minutes by taxi from JR Arao Station. A taxi between the pits makes the day easy.',
    insider: "Ask the guides at Miyanohara about its other name, 'Shura-ko' — the pit of carnage. Convicts from the Miike prison, set up in 1883 and holding up to about 2,000 men, were sent to dig coal here. At Manda, the winding room still holds its machines, and the 1918 unrest among its miners spread into the rice riots in Omuta.",
    shops: [
      shop('Toyoken', '東洋軒', 'food', 'https://tabelog.com/fukuoka/A4008/A400807/40018884/', "Ramen shop founded in 1951, 3 minutes from Omuta Station and often called the original Omuta ramen: tonkotsu with thin noodles, and a fried-rice set. Closed Wednesdays; cashless (QR code) payment only.")
    ]
  }, {
    name: '三池炭鉱 宮原坑・万田坑', hours: '宮原坑は日中・無料・月曜休み · 万田坑はおよそ9:30〜17:00・月曜休み（有料区域）。公式サイトで確認を',
    history: "三池は日本最大の炭鉱でした。1889年に三井が経営を引き継ぎ、アメリカで鉱山学を学んだ團琢磨が指揮をとりました。宮原坑は1898年に操業を始め、1931年の閉坑まで年40万〜50万トンを出炭。1901年の第二竪坑には、れんがの巻揚機室と、現存する日本最古級とされる鋼鉄製の櫓が残ります。県境を越えた熊本県荒尾市の万田坑は1902年に出炭を始め、第二竪坑櫓は1908年の完成。三池炭鉱は1997年3月30日に閉山しました。",
    highlights: ['宮原坑の鋼鉄の櫓とれんがの巻揚機室', '地元ガイドの無料解説', '三池炭鉱専用鉄道敷跡', '当時の巻揚機が残る万田坑'],
    tip: "大牟田駅（JRと、天神から柳川を通る西鉄天神大牟田線）から宮原坑まで車で約12分。万田坑はJR荒尾駅からタクシーで約7分です。坑と坑の間はタクシーを使うと楽です。",
    insider: "宮原坑のガイドさんに、もう一つの名「修羅坑」について聞いてみてください。1883年に設けられ最大約2,000人を収容した三池集治監の囚人たちが、ここで採炭に従事しました。万田坑では巻揚機室に当時の機械が残り、1918年には万田坑の坑夫の騒動が大牟田の米騒動へと広がりました。",
    shopNotes: ["1951年創業、大牟田駅から徒歩3分。「元祖大牟田ラーメン」とも呼ばれる店で、細麺の豚骨ラーメンとやきめしセットが人気。水曜定休、支払いはQRコード決済のみ。"]
  });

  // ---------- Plans (group: 'daytrip') ----------
  window.PLANS.push(
    { id: 'kyo_dt_hiei', region: 'kyoto', group: 'daytrip', icon: '⛰️', tags: ['temple', 'nature'], start: 9, stops: ['kyo_wh_enryakuji'] },
    { id: 'osa_dt_horyuji', region: 'osaka', group: 'daytrip', icon: '🏯', tags: ['temple', 'culture'], start: 8, stops: ['osa_wh_horyuji', 'osa_wh_hokiji', 'osa_nara'] },
    { id: 'fuk_dt_munakata', region: 'fukuoka', group: 'daytrip', icon: '⛩️', tags: ['temple', 'nature'], start: 8, stops: ['fuk_wh_munakata', 'fuk_wh_nakatsumiya'] },
    { id: 'fuk_dt_yahata', region: 'fukuoka', group: 'daytrip', icon: '🏭', tags: ['culture', 'view'], start: 9, stops: ['fuk_wh_yahata', 'fuk_mojiko'] },
    { id: 'fuk_dt_miike', region: 'fukuoka', group: 'daytrip', icon: '⛏️', tags: ['culture', 'experience'], start: 9, stops: ['fuk_yanagawa', 'fuk_wh_miike'] }
  );
  Object.assign(TE.plans, {
    kyo_dt_hiei: { title: 'Day trip to Mt Hiei (Enryaku-ji)', desc: 'Go up from Sakamoto on the Shiga side with the Sakamoto Cable (the Eizan cable car from Kyoto closes in winter). See Konpon-chudo in Todo, then walk through the cedars to the Shaka-do in Saito. Stop for soba by Sakamoto-Hieizanguchi Station on the way down.' },
    osa_dt_horyuji: { title: 'Day trip to Horyu-ji', desc: 'JR Yamatoji Rapid from Osaka or Tennoji to Horyuji Station, no change. Arrive at opening for the western precinct and the Yumedono, walk through the fields to Hokki-ji’s pagoda, then ride the same line on to Nara for Todai-ji in the afternoon.' },
    fuk_dt_munakata: { title: 'Day trip to Munakata Taisha and Oshima', desc: 'JR to Togo, bus to Hetsu-miya and the open-air Takamiya Saijo, then on to Kozu port and the boat to Oshima (about 15 minutes) for Nakatsu-miya and its Tanabata stream. Check the last boat back.' },
    fuk_dt_yahata: { title: 'Day trip to Yahata and Mojiko', desc: 'See the red-brick head office of the 1901 steelworks from the free viewing space (closed Mondays), a short walk from JR Space World Station, then change at Kokura for Mojiko Retro and the strait by evening.' },
    fuk_dt_miike: { title: 'Day trip to Yanagawa and the Miike coal mine', desc: 'Nishitetsu train from Tenjin: drift through Yanagawa’s canals in the morning, then ride on to Omuta for the Miyanohara and Manda pits (both closed Mondays; taxis between them). Ramen at Omuta Station on the way home.' }
  });
  Object.assign(TJ.plans, {
    kyo_dt_hiei: { title: '比叡山延暦寺への日帰り旅', desc: '滋賀側の坂本から坂本ケーブルで上がります（京都側の叡山ケーブルは冬期運休）。東塔の根本中堂を見て、杉木立の道を西塔の釈迦堂へ。帰りは坂本比叡山口駅近くでそばを。' },
    osa_dt_horyuji: { title: '法隆寺への日帰り旅', desc: '大阪駅や天王寺駅からJR大和路快速で法隆寺駅へ乗り換えなし。開門に合わせて西院伽藍と夢殿を回り、田園を歩いて法起寺の三重塔へ。午後は同じ線で奈良へ出て東大寺を。' },
    fuk_dt_munakata: { title: '宗像大社と大島への日帰り旅', desc: 'JRで東郷駅、バスで辺津宮と野外の高宮祭場へ。さらに神湊港へ出て船で大島へ（約15分）、中津宮と七夕の天の川を。帰りの最終便は必ず確認を。' },
    fuk_dt_yahata: { title: '八幡と門司港への日帰り旅', desc: 'JRスペースワールド駅から歩いてすぐの無料の眺望スペースで、1901年の製鉄所の赤れんがの旧本事務所を（月曜休み）。小倉で乗り換えて門司港レトロへ、夕方は海峡を。' },
    fuk_dt_miike: { title: '柳川と三池炭鉱への日帰り旅', desc: '天神から西鉄で。午前は柳川の川下り、そのまま大牟田へ行き宮原坑と万田坑へ（どちらも月曜休み、間はタクシーで）。帰りに大牟田駅でラーメンを。' }
  });
  Object.assign(TJ.areas, {
    Daigo: '醍醐', Matsuo: '松尾', 'Mt Hiei': '比叡山', Ikaruga: '斑鳩',
    Munakata: '宗像', 'Chikuzen-Oshima': '大島', Yahata: '八幡', Omuta: '大牟田'
  });
})();
