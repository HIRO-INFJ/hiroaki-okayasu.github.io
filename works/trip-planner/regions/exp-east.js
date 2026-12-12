// Experiences (east) — folk crafts, instant noodles, beer, glass. Loaded after tokyo/hokkaido files; merges into their globals.
// Facts checked 2026-12-12: official pages (mingeikan.or.jp news + admission, cupnoodles-museum.jp Yokohama admission / My CUPNOODLES Factory /
// Chicken Ramen Factory pages, kirin.co.jp Yokohama factory + access + English FAQ, glassstudio-otaru.com trial + about),
// Japanese Wikipedia (日本民藝館, カップヌードルミュージアム 横浜, キリンビール, 生麦事件), visit-hokkaido.jp (Glass Studio address/map).
// Shops on their Tabelog pages (open, no closure notice). Photos: Wikimedia Commons. Coordinates: Wikipedia / OSM (Nominatim) / visit-hokkaido map link.
// Left out after checking: Suntory Tokyo Musashino Brewery tour — the official site refused automated access (403), so the
// current tour programme could only be seen in news articles (Impress Gourmet Watch, 2026-10-20), not on the official page.
(function () {
  const R = 'tokyo';
  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TE = window.REGION_TEXT.en, TJ = window.REGION_TEXT.ja;

  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  const YOK = { en: 'Kanagawa', ja: '神奈川県', town: { en: 'Yokohama', ja: '横浜' } };
  const exp = (en, ja) => { window.SPOTS.push(Object.assign({ region: R }, en)); TJ.spots[en.id] = ja; };
  const trip = (en, ja) => { window.SPOTS.push(Object.assign({ region: R, daytrip: true, pref: YOK }, en)); TJ.spots[en.id] = ja; };

  // ---------- Tokyo: folk crafts ----------
  exp({
    id: 'tky_x_mingeikan', local: true, name: 'Japan Folk Crafts Museum (Nihon Mingeikan)', ja: '日本民藝館', gq: '日本民藝館', area: 'Komaba',
    cats: ['experience', 'culture'], lat: 35.6608, lng: 139.6793, dur: 90, time: 'any', cost: '¥¥', who: ['solo', 'couple'], closed: [1], rain: true, yearEnd: true,
    shut: ['2026-12-18/2027-01-05'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Nihon_mingeikan_meguro_2009.JPG/960px-Nihon_mingeikan_meguro_2009.JPG', 'https://commons.wikimedia.org/wiki/File:Nihon_mingeikan_meguro_2009.JPG', 'Kamemaru2000', 'CC BY-SA 3.0'),
    hours: '10:00–17:00 (last entry 16:30) · closed Mondays (Tuesday if Monday is a holiday) and between exhibitions · closed 18 Dec 2026 – 5 Jan 2027 · adults ¥1,500',
    history: "Mingei — 'folk crafts', the everyday pots, cloth and baskets made by unnamed makers — was an idea championed by the thinker Yanagi Soetsu, who opened this museum on 24 October 1936 and was its first director. The main building, a two-storey wooden house in storehouse style with oya-stone walls below and white plaster above, is a Tokyo cultural property, as are Yanagi's former house and a Meiji-era stone-roofed gatehouse across the road. The collection holds about 17,000 pieces, from Korean white porcelain and Otsu-e folk paintings to the work of Hamada Shoji and Kawai Kanjiro; the designer Fukasawa Naoto has been director since 2012.",
    highlights: ['The wooden main hall with its shoji paper screens and wooden display cases', 'Everyday crafts shown in old wooden cases, changed with each exhibition', "Yanagi Soetsu's former house (West Building), open only on set days", 'The Meiji-era stone-roofed gatehouse across the road (seen from outside)'],
    tip: "Seven minutes on foot from the west exit of Komaba-todaimae Station (Keio Inokashira Line, two stops from Shibuya). Some exhibition periods need an advance booking — the museum announces this on its news page (25 Nov – 17 Dec 2026: no booking needed). Next exhibition: 6 Jan – 10 Mar 2027.",
    insider: "Look at the labels: there are almost none — just small handwritten names, no explanations. That was Yanagi's point: see the thing first, with your own eyes, before you know who made it or what it is worth. So slow down and pick the piece you would want to use at home. Yanagi's own house across the road, the West Building, opens only on the 2nd and 3rd Wednesdays and Saturdays of the month (10:00–16:30) — plan your visit for one of those days to see how he actually lived with these things. Komaba Park, the old Maeda family estate, is right next door for a walk afterwards.",
    shops: [
      shop('Dora', 'ドラ', 'cafe', 'https://tabelog.com/tokyo/A1318/A131801/13076091/', "Small Showa-style kissaten a couple of minutes from Komaba-todaimae Station; reviewers mention cocoa, croque monsieur and yaki-udon. 10:00–20:00, closed Sundays and holidays; cash only.")
    ]
  }, {
    name: '日本民藝館', hours: '10:00〜17:00（最終入館16:30） · 月曜休館（祝日の場合は翌日）・展示替え期間は休館 · 2026年12月18日〜2027年1月5日は休館 · 一般1,500円',
    history: "「民藝」は、名もない作り手による日々の器や布、籠などの「民衆的工芸」のこと。その美しさを説いた思想家・柳宗悦が1936年10月24日にこの館を開き、初代館長になりました。大谷石の腰壁に白い漆喰の、蔵造り風の木造2階建ての本館は、道の向かいの柳の旧居、石屋根の明治の長屋門とともに東京都の有形文化財です。収蔵品は約1万7千点。朝鮮時代の白磁や大津絵から、濱田庄司・河井寛次郎の作品まで。2012年からはデザイナーの深澤直人が館長です。",
    highlights: ['障子と木の展示ケースの、木造の本館', '古い木の展示ケースに並ぶ日用の工芸（展示ごとに入れ替え）', '公開日の決まった柳宗悦の旧居（西館）', '道の向かいの石屋根の明治の長屋門（外観のみ）'],
    tip: "京王井の頭線 駒場東大前駅（渋谷から2駅）の西口から徒歩7分。展示によっては事前予約が必要な期間があり、公式サイトのお知らせで案内されます（2026年11月25日〜12月17日は予約不要）。次の展示は2027年1月6日〜3月10日。",
    insider: "展示品の札を見てください。説明はなく、小さな手書きの名前だけ。誰が作ったか、いくらするかを知る前に、まず自分の目で見てほしい、という柳の考えです。「家で使いたいのはどれか」を選ぶつもりで、ゆっくり回るのがおすすめです。道の向かいの西館（柳宗悦の旧居）は毎月第2・第3の水曜と土曜（10:00〜16:30）だけの公開。その日に合わせれば、柳がこうした品々と実際にどう暮らしたかが見られます。隣は旧前田家の屋敷跡の駒場公園で、帰りの散歩にちょうどいい場所です。",
    shopNotes: ["駒場東大前駅から数分の、昭和の雰囲気の小さな喫茶店。ココア、クロックムッシュ、焼きうどんが口コミに挙がります。10:00〜20:00、日曜・祝日休み。現金のみ。"]
  });

  // ---------- Yokohama day trip: noodles and beer ----------
  trip({
    id: 'tky_yok_cupnoodle', name: 'CupNoodles Museum Yokohama (make your own noodles)', ja: 'カップヌードルミュージアム 横浜', gq: 'カップヌードルミュージアム 横浜', area: 'Minato Mirai',
    cats: ['experience', 'pop'], lat: 35.4555, lng: 139.6389, dur: 150, time: 'morning', cost: '¥', who: ['kids', 'couple', 'budget'], closed: [2], rain: true, yearEnd: true,
    shut: ['2026-12-29/2027-01-02', '2027-01-12/2027-01-15'],
    book: 'rec', bookUrl: 'https://www.cupnoodles-museum.jp/en/yokohama/attractions/cr-factory/',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Cupnoodles_Museum_Yokohama_2017.jpg/960px-Cupnoodles_Museum_Yokohama_2017.jpg', 'https://commons.wikimedia.org/wiki/File:Cupnoodles_Museum_Yokohama_2017.jpg', 'Natalie Lauer', 'CC BY-SA 4.0'),
    hours: '10:00–18:00 (last entry 17:00) · closed Tuesdays (Wednesday if Tuesday is a holiday) · closed 29 Dec 2026 – 2 Jan 2027 and 12–15 Jan 2027 · adults ¥500, high-school age and under free',
    history: "The museum opened on 17 September 2011 to tell the story of Ando Momofuku, the founder of Nissin, who invented Chicken Ramen — the first instant noodles — in a backyard shed and later Cup Noodle. The art director Sato Kashiwa produced the whole museum. Inside are a wall of about 3,000 instant-noodle packages, a replica of Ando's research shed and two hands-on workshops on the third floor.",
    highlights: ['My CUPNOODLES Factory: design your cup, pick 1 of 4 soups and 4 of 12 toppings', 'Chicken Ramen Factory: knead, steam and flash-fry noodles by hand (about 70 min)', "Replica of Ando Momofuku's backyard research shed", 'The Instant Noodles History Cube, about 3,000 packages'],
    tip: "About 8 minutes on foot from Minatomirai or Bashamichi Station (Minatomirai Line). Admission tickets alone cannot be bought in advance. My CUPNOODLES Factory: ¥500 per cup, numbered tickets handed out on the day until they run out (last entry 17:30). Chicken Ramen Factory: ¥1,200 (elementary pupils ¥600), booking needed — it opens at 10:00 three months ahead, online or by phone. The site does not say which language the workshops are run in; ask when you book.",
    insider: "Two rules catch visitors out. The Chicken Ramen Factory does not take bookings for one person, so solo travellers cannot do it — and children in grades 1–3 must pair with someone of junior-high age or older. And the My CUPNOODLES Factory allows each person only one go, with numbered tickets that can run out on busy days, so go there first thing after the doors open and see the exhibits afterwards. Ando's research shed is the quiet heart of the place: the point of the replica is that the world's first instant noodles came out of a tiny garden hut with second-hand tools, not a lab.",
    shops: [
      shop('Katsuretsuan Bashamichi main shop', '勝烈庵 馬車道総本店', 'food', 'https://tabelog.com/kanagawa/A1401/A140104/14000146/', "Yokohama tonkatsu house founded in 1927, near Bashamichi; known for its fillet-cutlet set and a sign written by the woodblock artist Munakata Shiko. 11:00–21:30, open daily."),
      shop('Bashamichi Jubankan', '馬車道十番館', 'cafe', 'https://tabelog.com/kanagawa/A1401/A140104/14000115/', "Red-brick café in the style of a Meiji Western house, five minutes from Bashamichi Station; known for its blend coffee and the baked biscuit 'biscaut' sold as a souvenir. 10:00–21:00, open daily.")
    ]
  }, {
    name: 'カップヌードルミュージアム 横浜', hours: '10:00〜18:00（入館は17:00まで） · 火曜休館（祝日の場合は翌日） · 2026年12月29日〜2027年1月2日、2027年1月12日〜15日は休館 · 大人500円、高校生以下無料',
    history: "日清食品の創業者・安藤百福が、自宅裏の小屋で世界初のインスタントラーメン「チキンラーメン」を、のちに「カップヌードル」を生んだ物語を伝える施設として、2011年9月17日に開館しました。総合プロデュースはアートディレクターの佐藤可士和。約3,000点のパッケージが並ぶ壁、研究小屋の再現、3階の2つの体験工房があります。",
    highlights: ['マイカップヌードルファクトリー：カップを描き、4種のスープと12種から4つの具を選ぶ', 'チキンラーメンファクトリー：小麦粉をこね、蒸して、瞬間油熱乾燥まで手作り（約70分）', '安藤百福の研究小屋の再現', '約3,000点のパッケージが並ぶインスタントラーメン ヒストリーキューブ'],
    tip: "みなとみらい線 みなとみらい駅・馬車道駅から徒歩約8分。入館券だけの前売りはありません。マイカップヌードルファクトリーは1食500円、当日配る整理券制でなくなり次第終了（受付は17:30まで）。チキンラーメンファクトリーは中学生以上1,200円・小学生600円で予約制。体験日の3か月前の同日10時から、ネットか電話で受け付けます。体験の案内が何語かは公式サイトに書かれていないので、予約のときに確認を。",
    insider: "見落としがちな決まりが2つあります。チキンラーメンファクトリーは1名だけの予約を受け付けないので、一人旅では参加できません。小学1〜3年生は中学生以上の人と組む必要があります。マイカップヌードルファクトリーは1人1回まで、混む日は整理券がなくなるので、開館したらまず体験に行き、展示はそのあとに。静かな見どころは研究小屋の再現です。世界初のインスタントラーメンは研究所ではなく、中古の道具をそろえた庭の小さな小屋から生まれた——それを伝えるための展示です。",
    shopNotes: [
      "1927年創業、馬車道近くの横浜のとんかつ店。ヒレかつの「勝烈定食」と、版画家・棟方志功の書による看板で知られます。11:00〜21:30、無休。",
      "明治の西洋館風の赤レンガの喫茶店。馬車道駅から徒歩5分。ブレンドコーヒーと、お土産の焼き菓子「ビスカウト」で知られます。10:00〜21:00、無休。"
    ]
  });

  trip({
    id: 'tky_yok_kirin', local: true, name: 'Kirin Brewery Yokohama factory tour', ja: 'キリンビール横浜工場（工場見学）', gq: 'キリンビール横浜工場', area: 'Namamugi',
    cats: ['experience', 'food'], lat: 35.4903, lng: 139.6653, dur: 90, time: 'any', cost: '¥', who: ['couple', 'budget'], closed: [1], rain: true, yearEnd: true,
    book: 'must', bookUrl: 'https://www.kirin.co.jp/experience/factory/yokohama/',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Kirin_beer_yokohama_factory_kanagawa_2009.JPG/960px-Kirin_beer_yokohama_factory_kanagawa_2009.JPG', 'https://commons.wikimedia.org/wiki/File:Kirin_beer_yokohama_factory_kanagawa_2009.JPG', 'Kamemaru2000', 'CC BY-SA 3.0'),
    hours: 'Reception 9:30–16:00 · closed Mondays (next weekday if Monday is a holiday), New Year and irregular days — see the booking calendar · tour about 90 min, ¥1,000 (adults 20+)',
    history: "Kirin traces its roots to the Spring Valley Brewery, set up by William Copeland in Yokohama's Yamate district in 1870; the Japan Brewery Company took it over in 1885, and Kirin Brewery Company was founded in 1907 to carry on the business. After the 1923 Great Kanto Earthquake destroyed the Yamate brewery, this plant in Namamugi took over in 1926. Kirin calls it the oldest-rooted beer plant still working in Japan.",
    highlights: ['The Ichiban Shibori tour through the brewing process', 'Tasting first-pressed and second-pressed wort side by side', 'Touching the raw ingredients — malt and hops', 'Fresh beer tasting at the end (soft drinks for drivers and under-20s)'],
    tip: "Book online in advance (prepaid); the phone line cannot take bookings. About 15 minutes on foot from Keikyu Namamugi Station (Kirin's Japanese access page). There are two versions of the tour: one for 20+ only, and one that under-20s may join. Guides speak Japanese only; videos have English subtitles. No alcohol for anyone driving a car, motorbike or bicycle.",
    insider: "The tour's highlight is not the beer but the wort: you taste the sweet liquid from the first pressing of the mash next to that from the second, and the difference in colour and taste explains the name Ichiban Shibori — 'first press only'. Walk here from Namamugi Station along the old Tokaido: in 1862 Satsuma samurai attacked four British riders who had come into Shimazu Hisamitsu's procession near this village — the Namamugi Incident, which led to the Anglo-Satsuma War — and a stone memorial stands near the station.",
    shops: [
      shop('Ajiraku', '味楽', 'food', 'https://tabelog.com/kanagawa/A1401/A140211/14019573/', "Neighbourhood soba restaurant a couple of minutes from Namamugi Station, on the way to the brewery; reviewers mention katsudon and duck soba, and say it gets busy. Lunch 11:00–14:30, dinner 16:30–21:00; closed Wednesdays.")
    ]
  }, {
    name: 'キリンビール横浜工場（工場見学）', hours: '受付 9:30〜16:00 · 月曜休館（祝日の場合は次の平日）・年末年始・臨時休館あり（予約カレンダーで確認） · 見学 約90分・1,000円（20歳以上）',
    history: "キリンの源流は、1870年にウィリアム・コープランドが横浜・山手に開いたスプリング・バレー・ブルワリー。1885年にジャパン・ブルワリーが引き継ぎ、1907年にその事業を受け継いで麒麟麦酒が設立されました。1923年の関東大震災で山手の工場が倒れたあと、1926年から生麦のこの工場が後を継いでいます。キリンは「現存するビール工場としては日本で一番伝統がある」としています。",
    highlights: ['醸造工程を回る「一番搾り」のツアー', '一番搾り麦汁と二番搾り麦汁の飲み比べ', '麦芽やホップなど原料にさわる', '最後にできたてのビールの試飲（運転する人・20歳未満はソフトドリンク）'],
    tip: "事前にネットで予約・決済します（電話では予約できません）。京急 生麦駅から徒歩約15分（公式の交通案内）。20歳以上限定のツアーと、20歳未満も同伴できるツアーの2種類があります。案内は日本語のみで、映像には英語字幕があります。車・バイク・自転車を運転する人にはお酒は出ません。",
    insider: "ツアーの山場はビールより麦汁です。最初に搾った麦汁と2回目に搾った麦汁を並べて味わうと、色も甘さも違い、「一番搾り」という名前の意味が舌でわかります。生麦駅からは旧東海道を歩いて来ましょう。1862年、この村の近くで島津久光の行列に入り込んだイギリス人4人を薩摩藩士が斬りつけた「生麦事件」が起き、薩英戦争につながりました。駅の近くに事件の碑が立っています。",
    shopNotes: ["生麦駅から数分、工場へ向かう途中にある町のそば店。カツ丼や鴨南蛮が口コミに挙がり、混むことも多いそうです。昼11:00〜14:30、夜16:30〜21:00、水曜定休。"]
  });

  // ---------- Hokkaido: Otaru glass ----------
  window.SPOTS.push({
    id: 'hok_x_glassstudio', region: 'hokkaido', local: true, name: 'The Glass Studio in Otaru (glassblowing)', ja: 'ザ・グラス・スタジオ・イン・オタル（吹きガラス体験）', gq: 'グラススタジオ イン オタル', area: 'Otaru',
    cats: ['experience', 'culture'], lat: 43.1786, lng: 140.9754, dur: 90, time: 'any', cost: '¥¥', who: ['couple', 'kids'], closed: [2], rain: true,
    book: 'rec', bookUrl: 'https://www.glassstudio-otaru.com/trial.html',
    photo: P('https://upload.wikimedia.org/wikipedia/commons/4/4d/The_Glass_Studio_in_Otaru.jpg', 'https://commons.wikimedia.org/wiki/File:The_Glass_Studio_in_Otaru.jpg', '逃亡者', 'Public domain'),
    hours: 'Apr–Oct 10:00–18:00, Nov–Mar 10:00–17:00 · closed Tuesdays · glassblowing sessions 10:00–11:30, 12:30–13:30, 15:00–16:30',
    history: "A glass workshop at the foot of Mt Tengu, founded on 4 October 1979. Otaru's glass trade began with oil lamps for the herring boats; this studio makes blown glass by hand and sells it in its own shop. Its atrium workshop has a gallery on the upper floor where anyone can watch the makers at the furnace for free.",
    highlights: ['Blowing your own glass, plate or vase with a maker beside you', 'Watching the craftspeople from the upper gallery (free)', 'Shop of glassware made in the studio', 'Right at the Mt Tengu ropeway bus terminal'],
    tip: "From JR Otaru Station take bus no. 9 to the last stop, Tenguyama Ropeway; the studio is right there. Glassblowing ¥4,290 per piece (cash only), about 10–20 minutes of work, children welcome with staff help. Book by phone (0134-33-9390) or the form on the site; 5–6 people per session, arrive 10–15 minutes early. The website and booking are in Japanese.",
    insider: "Plan this for the start of your Otaru stay, not the end: blown glass must cool slowly overnight, so pieces can be collected the next day at the earliest (Monday pieces on Wednesday, as Tuesday is closed). Shipping is possible within Japan for a fee, but not abroad — overseas visitors need to come back for it. If you only want to watch, the upper gallery over the furnace is free, and afterwards you can ride the ropeway up Mt Tengu for the view over the port.",
    shops: [
      shop('Morino Cafe', 'モリノカフェ', 'cafe', 'https://tabelog.com/hokkaido/A0106/A010601/1061331/', "Café next to the Tenguyama bus terminal, run by a pastry chef; home-made cakes (reviewers mention the apple pie), spice curry and pasta with Hokkaido ingredients. Wed–Sat 12:00–17:00, irregular closures.")
    ]
  });
  TJ.spots.hok_x_glassstudio = {
    name: 'ザ・グラス・スタジオ・イン・オタル（吹きガラス体験）', hours: '4〜10月 10:00〜18:00、11〜3月 10:00〜17:00 · 火曜定休 · 吹きガラス体験は 10:00〜11:30、12:30〜13:30、15:00〜16:30',
    history: "天狗山のふもとにあるガラス工房で、1979年10月4日に創業しました。小樽のガラスはニシン漁の船のランプから始まりました。この工房では手吹きでガラスを作り、併設のショップで売っています。吹き抜けの工房には上階にギャラリーがあり、炉の前で働く職人の仕事を誰でも無料で見学できます。",
    highlights: ['職人がついて、グラス・皿・花瓶を自分で吹く', '上階のギャラリーから職人の仕事を見学（無料）', '工房で作ったガラス器のショップ', '天狗山ロープウエイのバスのりばのすぐそば'],
    tip: "JR小樽駅から9番の天狗山ロープウエイ行きバスで終点下車、すぐ。吹きガラス体験は1作品4,290円（現金のみ）、作業は10〜20分ほどで、子どももスタッフの手助けで参加できます。予約は電話（0134-33-9390）かサイトのフォームから。各回5〜6名、10〜15分前に到着を。",
    insider: "小樽の滞在の最後ではなく最初に入れましょう。吹きガラスは一晩かけてゆっくり冷ますので、受け取りは早くても翌日（月曜の体験は、火曜が休みなので水曜）。国内なら有料で送ってもらえますが、海外へは送れません。見るだけなら、炉の上のギャラリーは無料。そのあと天狗山ロープウエイで山頂に上がれば、港を見下ろす景色が待っています。",
    shopNotes: ["天狗山のバスターミナルの隣のカフェ。パティシエの店主が作るケーキ（口コミではアップルパイ）や、北海道の食材を使ったスパイスカレー・パスタ。水〜土 12:00〜17:00、不定休あり。"]
  };

  // ---------- Plan ----------
  window.PLANS.push(
    { id: 'tky_dt_yok_exp', region: R, group: 'daytrip', icon: '🍜', tags: ['experience', 'food'], start: 10, stops: ['tky_yok_cupnoodle', 'tky_yok_kirin'] }
  );
  Object.assign(TE.plans, {
    tky_dt_yok_exp: { title: 'Day trip: Yokohama noodles & beer', desc: "Wednesday to Sunday only (the museum closes Tuesdays, the brewery Mondays). Be at the CupNoodles Museum when it opens at 10:00 and get your My CUPNOODLES ticket first; book the Chicken Ramen Factory three months ahead if there are two or more of you. After lunch, take the train to Keikyu Namamugi and walk the old Tokaido to Kirin's Yokohama brewery for an afternoon tour (book online; last reception 16:00; guided in Japanese)." }
  });
  Object.assign(TJ.plans, {
    tky_dt_yok_exp: { title: '日帰り：横浜でラーメン作りと工場見学', desc: "水〜日曜向け（ミュージアムは火曜、工場は月曜が休み）。10時の開館に合わせてカップヌードルミュージアムへ行き、まずマイカップヌードルの整理券を。2人以上ならチキンラーメンファクトリーを3か月前に予約できます。昼のあとは電車で京急 生麦駅へ。旧東海道を歩いてキリンビール横浜工場の午後のツアーへ（ネット予約、受付は16時まで、案内は日本語）。" }
  });

  Object.assign(TJ.areas, { Komaba: '駒場', 'Minato Mirai': 'みなとみらい', Namamugi: '生麦', Otaru: '小樽' });
})();
