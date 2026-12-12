// Kyushu hot springs from Fukuoka — Beppu and Yufuin day trips. Loaded after fukuoka.js; merges into its globals.
// Facts checked 2026-12-12: Japanese Wikipedia (別府地獄めぐり, 鉄輪温泉, 竹瓦温泉, 金鱗湖, 由布院温泉, 由布院駅),
// beppu-jigoku.com (hours 8:00–17:00, open every day; member hells), Beppu City pages (Takegawara: closed 3rd Wednesday,
// next day if a holiday), JR Kyushu (Yufuin no Mori 2026 timetable, Sonic fares page), shops on their Tabelog pages
// (open, no closure notice; hours and closing days from the page). Photos: Wikimedia Commons. Coordinates: Wikipedia / OSM.
(function () {
  const R = 'fukuoka';
  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TE = window.REGION_TEXT.en, TJ = window.REGION_TEXT.ja;

  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  const BEPPU = { en: 'Oita', ja: '大分県', town: { en: 'Beppu', ja: '別府' } };
  const YUFUIN = { en: 'Oita', ja: '大分県', town: { en: 'Yufuin', ja: '由布院' } };
  const trip = (pref, en, ja) => { window.SPOTS.push(Object.assign({ region: R, daytrip: true, onsen: true, pref }, en)); TJ.spots[en.id] = ja; };

  // ---------- Beppu ----------
  trip(BEPPU, {
    id: 'fuk_ons_umijigoku', name: 'Umi Jigoku and the Kannawa Hells', ja: '海地獄と鉄輪の地獄めぐり', gq: '海地獄', area: 'Beppu',
    cats: ['nature', 'view'], lat: 33.3161, lng: 131.4690, dur: 90, time: 'morning', cost: '¥¥', who: ['kids', 'couple'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Umi_Jigoku_October_2011_01.jpg/960px-Umi_Jigoku_October_2011_01.jpg', 'https://commons.wikimedia.org/wiki/File:Umi_Jigoku_October_2011_01.jpg', 'STA3816', 'CC BY-SA 3.0'),
    hours: 'About 8:00–17:00, open every day (check the official Beppu Jigoku site)',
    history: "Beppu's 'hells' are hot springs too hot and too strange to bathe in, meant only to be looked at. Umi Jigoku, the 'sea hell', became the first to charge admission in 1910, which is counted as the start of hell sightseeing. In 1928 Aburaya Kumahachi, founder of the Kamenoi Hotel, started a sightseeing bus round the hells. In 2009 four of them — Umi, Chinoike, Shiraike and Tatsumaki — were designated together as a national Place of Scenic Beauty, 'the Hells of Beppu'.",
    highlights: ['The cobalt-blue pond of Umi Jigoku, about 98°C', 'Giant water lilies in the warm pond beside it', 'Shiraike Jigoku, clear at the vent and milky white as it cools', 'Eggs boiled in the hot spring'],
    tip: "From Hakata, the JR limited express Sonic runs to Beppu without changing in about 2 hours. From Beppu Station's west exit, Kamenoi buses to the Kannawa area take about 16 minutes on the fastest routes. A combined ticket covers the member hells; check the official site for the price.",
    insider: "Umi Jigoku's blue comes from iron sulphate in the water, and its source is said to be about 200 m deep. Most visitors look at the blue pond and leave — walk on through the grounds to the greenhouse ponds warmed by the spring, where the giant water lilies grow. Of the hells in Kannawa, only Umi and Shiraike are part of the national Place of Scenic Beauty; Shiraike is the quiet one, a Japanese garden around a pool that runs clear and turns white as it cools. The other two listed hells, Chinoike and Tatsumaki, are a short bus ride away.",
    shops: [
      shop('Yuzawaya', '湯沢家', 'food', 'https://tabelog.com/oita/A4402/A440202/44000227/', "Small eatery in Kannawa's Miyuki district, a few minutes from Umi and Shiraike hells, known for dango-jiru — Oita's flat wheat-noodle and vegetable miso soup — and jigoku-steamed eggs. Lunch only (10:30–15:00); closed Tuesdays.")
    ]
  }, {
    name: '海地獄と鉄輪の地獄めぐり', hours: 'およそ8:00〜17:00、年中無休（別府地獄めぐりの公式サイトで確認を）',
    history: "別府の「地獄」は、熱すぎたり色が変わっていたりして入浴には使えず、見るための温泉です。1910年に海地獄が初めて見物料を取ったのが、地獄めぐり観光の始まりとされます。1928年には亀の井ホテルを開いた油屋熊八が、地獄をめぐる観光バスを走らせました。2009年、海地獄・血の池地獄・白池地獄・龍巻地獄の4か所が「別府の地獄」として国の名勝に指定されています。",
    highlights: ['約98℃のコバルトブルーの海地獄', '隣の温かい池で育つオオオニバス', '噴き出すときは透明で、冷めると白くなる白池地獄', '温泉でゆでた温泉卵'],
    tip: "博多からJRの特急ソニックで別府まで乗り換えなし、約2時間です。別府駅西口から亀の井バスで鉄輪方面へ、速い系統で約16分。加盟の地獄をまとめて見られる共通観覧券があります（料金は公式サイトで確認を）。",
    insider: "海地獄の青は、湯に含まれる硫酸鉄によるもので、源泉の深さは約200mといわれます。青い池だけ見て帰る人が多いのですが、奥まで歩くと温泉の熱で温めた池にオオオニバスが育っています。鉄輪にある地獄のうち、国の名勝は海地獄と白池地獄の2つだけ。白池地獄は日本庭園の中にある静かな地獄で、噴き出すときは透明な湯が、冷めるにつれて青白く濁ります。名勝の残り2つ、血の池地獄と龍巻地獄はバスで少し離れた場所にあります。",
    shopNotes: ["海地獄・白池地獄から歩いて数分、鉄輪御幸の食事処。平たい小麦の麺と野菜の味噌汁・大分のだんご汁と、地獄蒸しの卵で知られます。昼のみ（10:30〜15:00）、火曜定休。"]
  });

  trip(BEPPU, {
    id: 'fuk_ons_chinoike', name: 'Chinoike Jigoku and Tatsumaki Jigoku', ja: '血の池地獄・龍巻地獄', gq: '血の池地獄', area: 'Beppu',
    cats: ['nature', 'view'], lat: 33.3271, lng: 131.4783, dur: 60, time: 'morning', cost: '¥¥', who: ['kids', 'couple'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Chinoike_Jigoku.jpg/960px-Chinoike_Jigoku.jpg', 'https://commons.wikimedia.org/wiki/File:Chinoike_Jigoku.jpg', 'Leyo', 'CC BY-SA 2.5 ch'),
    hours: 'About 8:00–17:00, open every day (check the official Beppu Jigoku site)',
    history: "Two neighbouring hells in the Shibaseki area, north of Kannawa, both part of the national Place of Scenic Beauty 'the Hells of Beppu'. Chinoike, the 'blood pond', is coloured red by iron oxide in the acidic water, about 78°C. In 1927 it erupted to a height of 220 m. Tatsumaki next door is a geyser that blows every 30 to 40 minutes — a very short interval for a geyser — and is also a natural monument of Beppu City.",
    highlights: ['The red, steaming water of Chinoike', 'Tatsumaki geyser, erupting every 30–40 minutes', 'Water that is about 150°C underground', 'A combined visit on the same short walk'],
    tip: "The two hells are a short walk apart; from Kannawa or Beppu Station take a Kamenoi bus towards Shibaseki. Go to Tatsumaki first and ask when the next eruption is due, then see Chinoike while you wait.",
    insider: "Tatsumaki could throw its water about 50 m high, so a stone roof now caps the vent and the spray spreads out sideways under it — you watch a geyser that has been deliberately held down. The water at the vent is about 101°C, though underground it is around 150°C. At Chinoike, the red is strongest on a bright day; in cold weather the steam can hide the colour almost completely, so a warm afternoon shows it best.",
    season: "On cold winter mornings the steam is dramatic but hides the red; on warm, clear days you see the colour.",
  }, {
    name: '血の池地獄・龍巻地獄', hours: 'およそ8:00〜17:00、年中無休（別府地獄めぐりの公式サイトで確認を）',
    history: "鉄輪の北、柴石地区に並ぶ2つの地獄で、どちらも国の名勝「別府の地獄」の一つです。血の池地獄は約78℃の酸性の湯で、酸化鉄によって赤く見えます。1927年には高さ220mまで噴き上がりました。隣の龍巻地獄は30〜40分ごとに噴き出す間欠泉で、間欠泉としてはとても短い周期です。別府市の天然記念物にもなっています。",
    highlights: ['湯気の立つ赤い血の池', '30〜40分ごとに噴き出す龍巻地獄の間欠泉', '地下では約150℃という湯', '短い道でまとめて見られる2つの地獄'],
    tip: "2つの地獄は歩いてすぐ。鉄輪や別府駅から亀の井バスで柴石方面へ。先に龍巻地獄で次の噴出の時間を確かめ、待つ間に血の池地獄を見るのがおすすめです。",
    insider: "龍巻地獄は本来50mほど噴き上がる力があるため、噴出口の上に石の屋根をかけて抑えています。屋根に当たった湯が横に広がる、わざと抑えられた間欠泉なのです。噴出口の湯は約101℃ですが、地下では約150℃あります。血の池地獄の赤は晴れた日によく出ます。寒い日は湯気で色がほとんど隠れるので、色を見たいなら暖かい午後がおすすめです。",
    season: "冬の寒い朝は湯気が迫力ある一方で赤は隠れがち。暖かく晴れた日に色がよく見えます。"
  });

  trip(BEPPU, {
    id: 'fuk_ons_kannawa', name: 'Kannawa Onsen: Steam Town and Jigoku-mushi', ja: '鉄輪温泉の湯けむりと地獄蒸し', gq: '鉄輪温泉', area: 'Beppu',
    cats: ['food', 'culture', 'experience'], lat: 33.3164, lng: 131.4781, dur: 120, time: 'any', cost: '¥', who: ['couple', 'solo', 'kids'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/2020-02-24_Kannawa_Onsen_%E9%89%84%E8%BC%AA%E6%B8%A9%E6%B3%89%E5%85%A8%E6%99%AF_DSCF8631.jpg/960px-2020-02-24_Kannawa_Onsen_%E9%89%84%E8%BC%AA%E6%B8%A9%E6%B3%89%E5%85%A8%E6%99%AF_DSCF8631.jpg', 'https://commons.wikimedia.org/wiki/File:2020-02-24_Kannawa_Onsen_%E9%89%84%E8%BC%AA%E6%B8%A9%E6%B3%89%E5%85%A8%E6%99%AF_DSCF8631.jpg', '松岡明芳', 'CC BY-SA 4.0'),
    hours: 'Streets open at all times · Jigoku-mushi Kobo about 10:00–19:00 (last order 18:00), closed the 3rd Wednesday',
    history: "Most of Beppu's spring sources are concentrated in Kannawa, one of the 'Eight Springs of Beppu'. Legend says the monk Ippen calmed the raging hells here in 1276 and opened the steam bath, Kannawa Mushi-yu. In the Edo period farmers came in the off-season for long therapeutic stays (toji), and old inns that rent rooms with steam ovens still line the narrow lanes. In 2012 the steam landscape of Kannawa and Myoban was chosen as a national Important Cultural Landscape.",
    highlights: ['Steam rising from roofs and drains all over town', 'Cooking your own meal in a steam oven at Jigoku-mushi Kobo', 'Kannawa Mushi-yu, the old steam bath', 'Free foot and steam baths along Ideyu-zaka slope'],
    tip: "Kamenoi buses from Beppu Station's west exit reach Kannawa in about 16 minutes on the fastest routes. At Jigoku-mushi Kobo you buy food at the counter and pay for 15-minute use of a steam oven — it is not a restaurant, so expect a queue at weekend lunchtimes.",
    insider: "Jigoku-mushi, steaming food over volcanic vents, has been cooked here since the Edo period — eggs, vegetables, seafood, nothing added, and the steam leaves a faint saltiness. Look out for the bamboo frames called Yumetake: a 2000s device that cools near-boiling spring water for the baths without adding cold water. Kannawa Mushi-yu has a statue of Ippen, and the little communal bath Shonin-yu nearby is named after him. Most of the town's nine communal baths are run by residents — follow the local rules: wash first, keep your towel out of the water, and say a quiet greeting.",
    shops: [
      shop('Jigoku-mushi Kobo Kannawa', '地獄蒸し工房 鉄輪', 'food', 'https://tabelog.com/oita/A4402/A440202/44004949/', 'Do-it-yourself steam kitchen on Ideyu-zaka: buy a basket of local eggs, vegetables or seafood and steam it over the hot spring yourself. 10:00–19:00 (last order 18:00); closed the third Wednesday of the month.'),
      shop('Hidesan Kannawa', 'ひでさん 鉄輪店', 'food', 'https://tabelog.com/oita/A4402/A440202/44003264/', 'Chicken restaurant in Kannawa known for toriten (Oita chicken tempura) and charcoal-grilled local chicken. Lunch and dinner; closed Wednesdays.')
    ]
  }, {
    name: '鉄輪温泉の湯けむりと地獄蒸し', hours: '町歩きはいつでも · 地獄蒸し工房はおよそ10:00〜19:00（最終受付18:00）、第3水曜休み',
    history: "別府八湯の一つで、別府の源泉の多くが鉄輪に集まっています。1276年、一遍上人が荒れ狂う地獄を鎮めて「鉄輪むし湯」を開いたと伝わります。江戸時代には農閑期の湯治客が集まり、地獄釜のある部屋を貸す古い宿がいまも細い路地に並びます。2012年、鉄輪と明礬の湯けむりの風景は国の重要文化的景観「別府の湯けむり・温泉地景観」に選ばれました。",
    highlights: ['屋根や側溝から町じゅうに立ちのぼる湯けむり', '地獄蒸し工房で自分で蒸す食事', '古くからの蒸し風呂・鉄輪むし湯', 'いでゆ坂沿いの無料の足湯・足蒸し'],
    tip: "別府駅西口から亀の井バスで速い系統なら約16分。地獄蒸し工房では受付で食材を買い、15分単位で釜を借りて自分で蒸します。レストランではないので、週末の昼は並ぶ覚悟で。",
    insider: "地獄蒸しは江戸時代から続く調理法で、卵・野菜・魚介を蒸気だけで蒸し上げます。何も足さなくても、ほんのり塩気がつきます。町で竹の枝を組んだ装置を見かけたら、それが「湯雨竹」。100℃近い源泉を、水を足さずに入浴できる温度まで冷ます2000年代の仕組みです。鉄輪むし湯には一遍上人の像があり、近くの小さな共同浴場「上人湯」も上人にちなむ名前です。町に9つある共同浴場の多くは地元の人が管理しています。かけ湯をしてから入る、タオルを湯につけない、ひと声あいさつする、が作法です。",
    shopNotes: ["いでゆ坂沿いの、自分で蒸す地獄蒸しの施設。地元の卵・野菜・魚介のかごを買い、温泉の蒸気で蒸します。10:00〜19:00（最終受付18:00）、第3水曜休み。", "鉄輪の鳥料理の店。大分のとり天と、地鶏の炭火焼きで知られます。昼と夜、水曜定休。"]
  });

  trip(BEPPU, {
    id: 'fuk_ons_yukemuri', name: 'Yukemuri Observatory', ja: '湯けむり展望台', gq: '湯けむり展望台', area: 'Beppu', local: true,
    cats: ['view', 'night'], lat: 33.3157, lng: 131.4853, dur: 30, time: 'evening', cost: 'Free', who: ['couple', 'budget', 'solo'], late: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Beppu_Kannawa_Panorama_01.jpg/960px-Beppu_Kannawa_Panorama_01.jpg', 'https://commons.wikimedia.org/wiki/File:Beppu_Kannawa_Panorama_01.jpg', 'Hisagi', 'CC BY-SA 3.0'),
    hours: 'Open long hours, into the evening (check with Beppu City tourism)',
    history: "A small free lookout on the hillside east of Kannawa, looking over the steam landscape that was chosen as a national Important Cultural Landscape in 2012. From here dozens of white columns rise over the rooftops of Kannawa, with the mountains behind. It is also listed as a 'Night View Heritage' of Japan.",
    highlights: ['Dozens of steam columns over Kannawa', 'The mountains behind the town at sunset', 'The steam at dusk and after dark', 'A free, uncrowded stop'],
    tip: "From central Kannawa it is about a 10–15 minute walk uphill to the east; by bus, get off at Kifunejo and walk about 10 minutes downhill. Come at sunset on a cold day.",
    insider: "The steam you see is not decoration: it comes from working spring sources, inn boilers and cooling pipes, which is exactly why it was protected as a cultural landscape rather than a natural one. Cold, still air makes the columns tallest — a winter evening shows twice as much steam as a summer afternoon. Most tour groups never come up here, so you often have it to yourself.",
    season: "Steam is strongest on cold, still winter days; sunsets behind the mountains are best in autumn and winter."
  }, {
    name: '湯けむり展望台', hours: '夜まで開いています（別府市の観光案内で確認を）',
    history: "鉄輪の東の高台にある、無料の小さな展望台です。2012年に国の重要文化的景観に選ばれた湯けむりの風景を見渡せます。鉄輪の屋根の上に何十本もの白い湯けむりが立ち、その後ろに山が連なります。日本夜景遺産にも選ばれています。",
    highlights: ['鉄輪の上に立ちのぼる何十本もの湯けむり', '夕日の中の町と後ろの山並み', '夕暮れから夜の湯けむり', '無料で混まない'],
    tip: "鉄輪の中心から東へ上り坂を歩いて10〜15分ほど。バスなら貴船城で降りて下り坂を約10分。寒い日の夕暮れどきがおすすめです。",
    insider: "見えている湯けむりは飾りではなく、源泉や旅館のボイラー、冷却の管から出ているもの。だからこそ「自然」ではなく「文化的景観」として守られています。冷たく風のない空気ほど湯けむりは高く立つので、夏の昼より冬の夕方のほうがずっと多く見えます。団体客はまず来ないので、ひとりじめできることも多い場所です。",
    season: "寒く風のない冬の日がいちばん湯けむりが立ちます。山に沈む夕日は秋〜冬がきれいです。"
  });

  trip(BEPPU, {
    id: 'fuk_ons_takegawara', name: 'Takegawara Onsen', ja: '竹瓦温泉', gq: '竹瓦温泉', area: 'Beppu',
    cats: ['culture', 'experience'], lat: 33.2775, lng: 131.5060, dur: 60, time: 'evening', cost: '¥', who: ['solo', 'couple', 'budget'], rain: true, early: true, late: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Takegawara_Onsen_20170218.jpg/960px-Takegawara_Onsen_20170218.jpg', 'https://commons.wikimedia.org/wiki/File:Takegawara_Onsen_20170218.jpg', 'Suicasmo', 'CC BY-SA 4.0'),
    hours: 'Bath about 6:30–22:30, sand bath from 8:00 · closed the 3rd Wednesday of each month (next day if a holiday) — check Beppu City’s site',
    history: "A city-run public bath that opened in 1879 and took its name from its first roof of bamboo, later replaced by tiles. The present wooden building, with its curved karahafu gable, was finished in 1938 and is a Registered Tangible Cultural Property. Besides the ordinary baths it has a sand bath, where staff bury you in sand warmed by the spring.",
    highlights: ['The 1938 wooden bathhouse with its curved gable', 'A simple old-style bath, used by locals every day', 'The sand bath (staff cover you in hot sand)', 'Takegawara Koji, an old covered arcade next door'],
    tip: "About 10 minutes' walk from JR Beppu Station's east exit. The ordinary bath is very cheap; bring your own towel and soap — there is no shampoo. The sand bath cannot be booked: you get a time slot at the counter.",
    insider: "This is how Beppu people bathe: in the 'Eight Springs of Beppu' there are many small communal baths, and Takegawara is the easiest one for a visitor. The ordinary bath has no shower — you scoop water from the tub to rinse, so wash outside the bath before getting in and never put your towel in the water. The water is hot; locals simply ask before adding cold water. Next door, Takegawara Koji is described as the oldest surviving covered arcade in Japan — about 60 m of wooden roof over a lane.",
    shops: [
      shop('Ganso Arirang', '元祖アリラン', 'food', 'https://tabelog.com/oita/A4402/A440202/44001587/', "Yakiniku restaurant in Kitahama, a few minutes from Takegawara, serving Beppu reimen — cold noodles in a light beef-and-bonito broth, Beppu's own style. Dinner on weekdays, lunch too at weekends; closed Tuesdays."),
      shop('Tomonaga Panya', '友永パン屋', 'sweets', 'https://tabelog.com/oita/A4402/A440202/44000059/', 'Bakery said to have opened in 1916, a short walk from Takegawara; locals queue for its small bean-paste buns at old-fashioned prices. Usually closed Sundays and holidays — check before going.')
    ]
  }, {
    name: '竹瓦温泉', hours: '普通浴はおよそ6:30〜22:30、砂湯は8:00から · 毎月第3水曜休み（祝日なら翌日）。別府市のサイトで確認を',
    history: "1879年に開いた市営の共同浴場で、初めは竹の屋根だったことからこの名がつき、のちに瓦屋根になりました。いまの木造の建物は1938年の完成で、正面の唐破風が目印。国の登録有形文化財です。普通浴のほか、温泉で温めた砂に係の人が埋めてくれる砂湯があります。",
    highlights: ['唐破風のある1938年の木造の湯屋', '地元の人が毎日入る昔ながらの浴場', '係の人が温かい砂をかけてくれる砂湯', '隣の古いアーケード「竹瓦小路」'],
    tip: "JR別府駅の東口から歩いて約10分。普通浴はとても安く、タオルと石けんは持参（シャンプーはありません）。砂湯は予約できず、受付で時間枠を案内されます。",
    insider: "これが別府の人の温泉の入り方です。「別府八湯」には小さな共同浴場がたくさんあり、竹瓦温泉は旅行者がいちばん入りやすい一つ。普通浴にはシャワーがなく、湯船から湯をくんで体を流します。湯船の外で体を洗ってから入り、タオルは湯につけないこと。湯は熱めで、水でうめたいときは地元の人に一声かけます。隣の竹瓦小路は、現存する日本最古のアーケードともいわれる、長さ約60mの木の屋根の路地です。",
    shopNotes: ["竹瓦温泉から数分、北浜の焼肉店。牛骨とカツオのあっさりしたスープで食べる、別府独自の「別府冷麺」が味わえます。平日は夜のみ、土日は昼も。火曜定休。", "1916年創業といわれる、竹瓦温泉から歩いてすぐのパン屋。昔ながらの値段の小さなあんぱんを目当てに、地元の人が並びます。日曜・祝日は休みのことが多いので確認を。"]
  });

  // ---------- Yufuin ----------
  trip(YUFUIN, {
    id: 'fuk_ons_yufuinsta', name: 'Yufuin Station and the View of Mt Yufu', ja: '由布院駅と由布岳の眺め', gq: '由布院駅', area: 'Yufuin',
    cats: ['view', 'culture'], lat: 33.2626, lng: 131.3551, dur: 30, time: 'morning', cost: 'Free', who: ['couple', 'easy', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Mount_Yufudake_and_Yufumi-dori_Street_in_front_of_Yufuin_Station.jpg/960px-Mount_Yufudake_and_Yufumi-dori_Street_in_front_of_Yufuin_Station.jpg', 'https://commons.wikimedia.org/wiki/File:Mount_Yufudake_and_Yufumi-dori_Street_in_front_of_Yufuin_Station.jpg', 'そらみみ', 'CC BY-SA 4.0'),
    hours: 'Station open during train hours · platform footbath in the daytime (small fee)',
    history: "Yufuin lies in a basin at the foot of Mt Yufu (1,584 m), the double-peaked volcano known as Bungo Fuji. The railway arrived in 1925, and the line was bent into a horseshoe curve so it would enter the town with the mountain in view. The black wooden station building, designed by the Oita-born architect Isozaki Arata and finished in 1990, was inspired by a chapel; its waiting room doubles as an art hall. The town is officially Yufuin-cho written 湯布院 (from a 1955 merger with Yunohira), while the station and the hot spring keep the older spelling 由布院.",
    highlights: ["Isozaki Arata's tall wooden station hall", 'Mt Yufu straight ahead down Yufumi-dori', 'The footbath at the end of platform 1', 'Small exhibitions in the waiting-room art hall'],
    tip: "From Hakata, the JR limited express Yufuin no Mori (or the Yufu running at the same time) takes about 2 hours 10–15 minutes; all seats are reserved and go on sale a month ahead. In 2026 Yufuin no Mori runs on set days and some trips use Yufu carriages — check JR Kyushu. Highway buses from Hakata and Tenjin are the other option.",
    insider: "Step out of the station and look straight ahead: the main street, Yufumi-dori — 'the street for viewing Yufu' — points directly at the mountain's twin peaks. Before leaving, try the footbath at the end of platform 1, sold with its own small ticket and a towel. The station hall is unusually tall for such a small town — the chapel-like design, with the waiting room used as an art hall, makes waiting for a train feel like a visit to a small gallery.",
    season: "On clear, cold winter and autumn mornings the basin fills with fog; the view of Mt Yufu above it is best from the Sagiridai lookout on the road towards Beppu.",
    shops: [
      shop('Hidamari Shokudo', '陽だまり食堂', 'food', 'https://tabelog.com/oita/A4402/A440201/44001054/', "Homely diner inside the JA farm-produce shop, three minutes from the station, serving dango-jiru and toriten set meals with local vegetables. Lunch only (11:00–15:00); closed Tuesdays.")
    ]
  }, {
    name: '由布院駅と由布岳の眺め', hours: '駅は列車の時間帯 · ホームの足湯は日中（少額の料金あり）',
    history: "由布院は、「豊後富士」と呼ばれる二つの頂をもつ由布岳（1,584m）のふもとの盆地にあります。鉄道が通ったのは1925年で、山を見ながら町に入るよう、線路は馬蹄形に大きく曲げられました。黒い木造の駅舎は大分出身の建築家・磯崎新の設計で1990年に完成し、礼拝堂をイメージしたもの。待合室はアートホールを兼ねています。町の正式な名前は「湯布院町」（1955年に湯平村と合併してできた名前）ですが、駅と温泉は昔からの「由布院」の字を使っています。",
    highlights: ['磯崎新による天井の高い木造の駅舎', '駅前の「由布見通り」の正面にそびえる由布岳', '1番ホームの端にある足湯', '待合室のアートホールの小さな展示'],
    tip: "博多からJRの特急ゆふいんの森（または同じ時刻の特急ゆふ）で約2時間10〜15分。全車指定席で、1か月前から発売されます。2026年のゆふいんの森は運転日が決まっていて、ゆふの車両で走る便もあるので、JR九州で確認を。博多・天神からの高速バスもあります。",
    insider: "駅を出たら正面を見てください。駅前の大通り「由布見通り」は、その名のとおり由布岳の二つの頂にまっすぐ向いています。発つ前には、1番ホームの端の足湯へ。専用の券（タオル付き）で入れます。小さな町にしては驚くほど天井の高い駅舎は礼拝堂がモチーフ。待合室がアートホールを兼ねているので、列車を待つ時間が小さな美術館に寄るような時間になります。",
    season: "晴れて冷え込んだ秋〜冬の朝は盆地が霧に包まれます。霧の上の由布岳は、別府へ向かう道沿いの展望所・狭霧台から見るのがいちばんです。",
    shopNotes: ["駅から歩いて3分、JAの農産物直売所の中にある食堂。地元の野菜を使っただんご汁やとり天の定食が食べられます。昼のみ（11:00〜15:00）、火曜定休。"]
  });

  trip(YUFUIN, {
    id: 'fuk_ons_yunotsubo', name: 'Yunotsubo Kaido and the Back Lanes', ja: '湯の坪街道と裏道', gq: '湯の坪街道', area: 'Yufuin',
    cats: ['food', 'culture'], lat: 33.2661, lng: 131.3632, dur: 90, time: 'any', cost: '¥', who: ['couple', 'kids'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Mount_Yufudake_from_Yunotsubo_Street.JPG/960px-Mount_Yufudake_from_Yunotsubo_Street.JPG', 'https://commons.wikimedia.org/wiki/File:Mount_Yufudake_from_Yunotsubo_Street.JPG', 'そらみみ', 'CC BY-SA 4.0'),
    hours: 'Shops roughly 9:00–17:00 (each shop differs)',
    history: "The road from the station towards Lake Kinrin, lined with shops, cafés and small museums. Yufuin chose its quiet style on purpose: in the 1950s residents fought off a dam, and in 1971 three young innkeepers spent 50 days in Europe studying spa towns. After an earthquake in 1975 the town started horse-drawn carriages and a music festival, and a film festival followed in 1976. In 1990 it passed an ordinance to control large developments.",
    highlights: ['Snack shops and sweets along the walk to the lake', 'Mt Yufu above the rooftops', 'Side lanes along small streams and rice fields', 'Croquettes and dorayaki to eat as you walk'],
    tip: "It starts about 10 minutes' walk from the station and runs on to Lake Kinrin (about 1.5 km from the station in all). Walk it before 10:00 or after 16:00 — around midday it is packed with day visitors.",
    insider: "Yunotsubo Kaido is the busiest street in Yufuin, but the Yufuin the town's founders fought for is one block away. Turn off into the lanes beside the small streams, or towards the river and the rice fields, and you hear water instead of shop music, with Mt Yufu over the paddies. The town's leaders studied German spa resorts — quiet green space, small inns, no entertainment districts — and that idea still shows the moment you leave the main road.",
    shops: [
      shop('Kinsho Korokke Honten', '金賞コロッケ 本店', 'food', 'https://tabelog.com/oita/A4402/A440201/44000201/', 'Takeaway croquette shop on Yunotsubo Kaido, about 15 minutes from the station, known for its plain potato croquette and Yufuin menchi-katsu — eat them hot on the walk. 9:00–18:00 (to 17:30 on winter weekdays); irregular closing days.')
    ]
  }, {
    name: '湯の坪街道と裏道', hours: '店はおよそ9:00〜17:00（店ごとに違います）',
    history: "駅から金鱗湖へ向かう道で、店やカフェ、小さな美術館が並びます。由布院の静かな町並みは、住民が選んできたものです。1950年代にはダムの計画を止め、1971年には若い旅館主ら3人が50日かけてヨーロッパの温泉地を見て回りました。1975年の地震のあとには辻馬車と音楽祭を始め、翌1976年には映画祭が生まれます。1990年には大きな開発をおさえる条例もつくりました。",
    highlights: ['湖へ向かう道に並ぶ食べ歩きの店', '屋根の上にそびえる由布岳', '小川や田んぼ沿いの横道', '歩きながら食べるコロッケやどら焼き'],
    tip: "駅から歩いて10分ほどの所から始まり、金鱗湖まで続きます（駅から湖まで全部で約1.5km）。昼前後は日帰り客でいっぱいになるので、10時前か16時以降がおすすめです。",
    insider: "湯の坪街道は由布院でいちばんにぎやかな通りですが、町をつくった人たちが守ろうとした由布院は、一本入った所にあります。小川沿いの路地や、川と田んぼのほうへ曲がると、店の音楽のかわりに水の音が聞こえ、田んぼの向こうに由布岳が見えます。町のリーダーたちが学んだのは、緑の多い静かな空間・小さな宿・歓楽街をつくらないというドイツの温泉保養地の考え方。大通りを一歩外れると、いまもそれが感じられます。",
    shopNotes: ["湯の坪街道沿い、駅から約15分の持ち帰りコロッケの店。名物の金賞コロッケや湯布院メンチを、揚げたてで食べ歩きに。9:00〜18:00（12〜2月の平日は17:30まで）、不定休。"]
  });

  trip(YUFUIN, {
    id: 'fuk_ons_kinrinko', name: 'Lake Kinrin', ja: '金鱗湖', gq: '金鱗湖', area: 'Yufuin',
    cats: ['nature', 'view'], lat: 33.2667, lng: 131.3692, dur: 60, time: 'morning', cost: 'Free', who: ['couple', 'budget', 'solo'], early: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Lake_Kinrin_with_Morning_fog.jpg/960px-Lake_Kinrin_with_Morning_fog.jpg', 'https://commons.wikimedia.org/wiki/File:Lake_Kinrin_with_Morning_fog.jpg', 'Tzu-hsun, Hsu', 'CC BY-SA 4.0'),
    hours: 'Lakeside open at all times',
    history: "A small pond of about 0.8 hectares at the foot of Mt Yufu, once simply called 'the pond below the peak'. It is said that in 1884 the Confucian scholar Mori Kuso saw fish scales flash gold in the evening sun and named it Kinrin-ko, 'lake of golden scales'. Both hot and cold springs rise from its bed, and one of the streams flowing in carries water at about 30°C.",
    highlights: ['Mist rising off the water on cold mornings', 'The torii of Tenso Shrine standing in the lake', 'Shitan-yu, the simple bathhouse on the shore', 'Autumn leaves reflected in the water'],
    tip: "About 1.5 km from Yufuin Station — 20–25 minutes on foot along Yunotsubo Kaido. Come early in the morning, before the shops open and the day visitors arrive.",
    insider: "Because warm spring water meets cold air, the lake steams on cold mornings from autumn to winter — this mist is thought to feed Yufuin's famous morning fog, which lingers because the sun is late to clear Mt Kuraki to the east. Look for the small torii of Tenso Shrine standing in the water on the shore. Shitan-yu, the plain bathhouse on the lakeshore, is one of the few communal baths open to visitors: it is mixed-gender and very simple, so check the current rules and fee locally before you go.",
    season: "Morning mist from about October to February; red maples around the lake in autumn.",
    shops: [
      shop('Sabo Tenjo Sajiki', '茶房 天井棧敷', 'cafe', 'https://tabelog.com/oita/A4402/A440201/44000043/', 'Café in the loft of an old sake brewery building in the grounds of the inn Kamenoi Besso by the lake, known for its cheesecake "Mont Yufu" and coffee; a bar in the evening. 9:00–17:00; irregular closing days.'),
      shop('Koshiki Teuchi Soba Izumi', '古式手打ちそば 泉', 'food', 'https://tabelog.com/oita/A4402/A440201/44000041/', 'Hand-made soba shop on the lakeshore — try the seiro (cold) soba or duck soba. Lunch only, closes when sold out; irregular closing days.')
    ]
  }, {
    name: '金鱗湖', hours: '湖畔はいつでも',
    history: "由布岳のふもとにある約0.8haの小さな池で、昔は「岳下の池」と呼ばれていました。1884年、儒学者の毛利空桑が夕日に光る魚のうろこを見て「金鱗湖」と名づけたと伝わります。湖底からは温泉と冷たい湧き水がわき、流れ込む川の一つは約30℃の温かい水です。",
    highlights: ['冷えた朝に湖面から立ちのぼる霧', '湖の中に立つ天祖神社の鳥居', '湖畔の素朴な共同浴場・下ん湯', '水面に映る紅葉'],
    tip: "由布院駅から約1.5km、湯の坪街道を歩いて20〜25分です。店が開いて日帰り客が来る前の、朝早い時間がおすすめです。",
    insider: "温かい湧き水と冷たい空気がぶつかるので、秋から冬の冷えた朝は湖面から霧が立ちます。この霧が由布院名物の朝霧のもとの一つと考えられていて、東の倉木山にさえぎられて日が差すのが遅いぶん、盆地に長く残ります。湖岸には、水の中に立つ天祖神社の小さな鳥居があります。湖畔の下ん湯は旅行者も入れる数少ない共同浴場ですが、混浴でとても簡素なので、いまの決まりと料金は現地で確かめてから。",
    season: "10〜2月ごろの朝に湖面の霧。秋は湖のまわりの紅葉がきれいです。",
    shopNotes: ["湖のそば、旅館・亀の井別荘の敷地にある古い造り酒屋の建物の屋根裏を使った喫茶室。チーズケーキ「モン・ユフ」とコーヒーで知られ、夜はバーになります。9:00〜17:00、不定休。", "湖畔の手打ちそばの店。せいろそばや鴨せいろを。昼のみで売り切れ次第終了、不定休。"]
  });

  // ---------- Plans ----------
  window.PLANS.push(
    { id: 'fuk_dt_beppu', region: R, group: 'daytrip', icon: '♨️', tags: ['nature', 'culture'], start: 8, stops: ['fuk_ons_chinoike', 'fuk_ons_umijigoku', 'fuk_ons_kannawa', 'fuk_ons_yukemuri', 'fuk_ons_takegawara'] },
    { id: 'fuk_dt_yufuin', region: R, group: 'daytrip', icon: '♨️', tags: ['nature', 'food'], start: 8, stops: ['fuk_ons_yufuinsta', 'fuk_ons_yunotsubo', 'fuk_ons_kinrinko'] }
  );
  Object.assign(TE.plans, {
    fuk_dt_beppu: { title: 'Day trip to Beppu', desc: 'Take an early JR limited express Sonic from Hakata (about 2 hours to Beppu, no change). Ride the bus up to the red Chinoike hell and the Tatsumaki geyser, then the blue Umi Jigoku in Kannawa. Steam your own lunch at Jigoku-mushi Kobo, wander the steaming lanes, watch the town from the Yukemuri Observatory at dusk, and end with a bath at Takegawara Onsen near the station.' },
    fuk_dt_yufuin: { title: 'Day trip to Yufuin', desc: 'Take the morning limited express Yufuin no Mori or Yufu from Hakata (about 2 hours 10–15 minutes; reserve ahead). Look up at Mt Yufu from the station, walk Yunotsubo Kaido and its quiet side lanes to Lake Kinrin, and have soba or cake by the water. Buses also link Yufuin with Beppu if you want to stay overnight in one and see both.' }
  });
  Object.assign(TJ.plans, {
    fuk_dt_beppu: { title: '別府への日帰り旅', desc: '博多から朝早いJRの特急ソニックで（別府まで乗り換えなしで約2時間）。バスで赤い血の池地獄と間欠泉の龍巻地獄へ上がり、鉄輪の青い海地獄へ。地獄蒸し工房で昼ごはんを自分で蒸し、湯けむりの路地を歩いて、夕暮れは湯けむり展望台から町を眺め、最後は駅近くの竹瓦温泉でひと風呂。' },
    fuk_dt_yufuin: { title: '由布院への日帰り旅', desc: '博多から朝の特急ゆふいんの森か特急ゆふで（約2時間10〜15分、指定席は早めに）。駅前で由布岳を見上げ、湯の坪街道と静かな裏道を歩いて金鱗湖へ。湖のそばでそばかケーキを。別府と由布院の間はバスでも結ばれているので、どちらかに泊まれば両方回れます。' }
  });
  Object.assign(TJ.areas, { Beppu: '別府', Yufuin: '由布院' });
})();
