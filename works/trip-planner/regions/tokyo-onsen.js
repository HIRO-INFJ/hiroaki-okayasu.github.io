// Tokyo day trips — hot-spring towns: Kinugawa, Nasu and Shiobara (Tochigi) and more of Hakone (Kanagawa).
// Loaded after tokyo.js and tokyo-daytrip2.js; merges into their globals. Facts checked 2026-12-12:
// Japanese Wikipedia (鬼怒川温泉, 龍王峡, 那須温泉郷, 殺生石, 塩原温泉郷, 富士屋ホテル, 強羅公園, 仙石原, 箱根温泉),
// Nikko City official tourism site nikko-kankou.org (鬼怒川温泉, 鬼怒楯岩大吊橋, 鬼怒太の湯, 龍王峡, 鬼怒川公園岩風呂 closed 2024-03-31),
// Shika-no-yu official site (history, kaburi-yu, bath temperatures, admission), Tochigi Prefecture bus access table
// (Kuroiso → Nasu-Yumoto about 35 min, Nasushiobara → Shiobara about 60 min), MLIT multilingual text on the Mikaeri course,
// Yupponosato official site, Kanagawa tourism site (susuki season), shops on their Tabelog pages (open, no closure notice).
// Photos: Wikimedia Commons. Coordinates: OpenStreetMap (Nominatim) / Wikipedia.
(function () {
  const R = 'tokyo';
  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TE = window.REGION_TEXT.en, TJ = window.REGION_TEXT.ja;

  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  const pref = (en, ja, ten, tja) => ({ en, ja, town: { en: ten, ja: tja } });
  const KINU = pref('Tochigi', '栃木県', 'Kinugawa', '鬼怒川'), NASU = pref('Tochigi', '栃木県', 'Nasu', '那須'),
    SHIO = pref('Tochigi', '栃木県', 'Shiobara', '塩原'), HAK = pref('Kanagawa', '神奈川県', 'Hakone', '箱根');
  const trip = (en, ja) => { window.SPOTS.push(Object.assign({ region: R, daytrip: true }, en)); TJ.spots[en.id] = ja; };

  // ---------- Kinugawa ----------
  trip({
    id: 'tky_ons_kinugawa', name: 'Kinugawa Onsen & Kinu-Tateiwa Suspension Bridge', ja: '鬼怒川温泉・鬼怒楯岩大吊橋', gq: '鬼怒楯岩大吊橋', area: 'Kinugawa',
    pref: KINU, onsen: true,
    cats: ['view', 'nature'], lat: 36.8207, lng: 139.7084, dur: 120, time: 'any', cost: 'Free', who: ['couple', 'kids', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Kinu-Tateiwa_%C5%8C-Tsuribashi_bridge.jpg/960px-Kinu-Tateiwa_%C5%8C-Tsuribashi_bridge.jpg', 'https://commons.wikimedia.org/wiki/File:Kinu-Tateiwa_%C5%8C-Tsuribashi_bridge.jpg', '掬茶', 'CC BY-SA 3.0'),
    hours: 'Bridge free to cross · Kinuta-no-yu foot bath at the station 9:00–18:00, free · inn day-bathing varies — check before you go',
    history: "The spring on the right bank of the Kinu River, then called Taki Onsen, is said to have been found in 1691. From 1751 it was controlled by the Nikko magistrate, and only daimyo and monks on their way back from Nikko were allowed to bathe. It was opened to everyone after the Meiji era, and in 1927 it was joined with Fujiwara Onsen on the opposite bank under the name Kinugawa Onsen. The railway that is now the Tobu Kinugawa Line arrived in 1929, and big hotels grew up along the gorge.",
    highlights: ['The 140 m pedestrian suspension bridge, about 37 m above the rapids', 'Tateiwa, a 100 m rock shaped like a shield, with a lookout on top', 'A free foot bath and hand bath in front of Kinugawa-Onsen Station', 'Clear, mild alkaline water that suits sensitive skin'],
    tip: "From Asakusa, the Tobu limited express to Kinugawa-Onsen takes a little over 2 hours. The bridge is about a 10-minute walk from the station. The town's municipal rock bath (Kinugawa Koen Iwaburo) closed for good in March 2024, so for a full soak use an inn that takes day bathers — Nikko City's tourism site publishes a Kinugawa–Kawaji day-bath map.",
    insider: "Most people walk to the middle of the bridge, take a photo and turn back. Keep going: across the bridge, turn right and about 10 minutes of steps bring you to the Tateiwa lookout, with the river, the hotel town and the Takahara mountains below. On the way you pass a hand-dug tunnel and the small Tateiwa Kinuhime Shrine. Turn left instead and in about 5 minutes you reach Kogama Falls, where the stream bed is so clear you can see every stone. The water here was known for burns — an old saying paired 'wounds at Kawaji, burns at Taki', Taki being Kinugawa's old name.",
    season: "The Kinugawa river boat ride runs from mid-April to late November. In autumn the gorge walls turn red and gold around the bridge.",
    shops: [
      shop('Hachiya Baumkuchen Kobo', 'バウムクーヘン工房 はちや', 'sweets', 'https://tabelog.com/tochigi/A0903/A090303/9012402/', "Baumkuchen workshop about a minute from Kinugawa-Onsen Station, made with Nikko eggs and other local ingredients; you can watch the layers being baked through the glass. Certified as a Nikko brand product in 2015. Irregular closing days.")
    ]
  }, {
    name: '鬼怒川温泉・鬼怒楯岩大吊橋', hours: '吊橋は無料で渡れます · 駅前の足湯「鬼怒太の湯」9:00〜18:00・無料 · 旅館の日帰り入浴は宿により異なるので事前に確認を',
    history: "鬼怒川の右岸に湧く湯は「滝温泉」と呼ばれ、1691年に見つかったと伝わります。1751年からは日光奉行の支配下に置かれ、日光詣帰りの大名や僧侶しか入れませんでした。明治以降に一般に開かれ、1927年に対岸の藤原温泉と合わせて「鬼怒川温泉」となりました。1929年にいまの東武鬼怒川線が通り、渓谷沿いに大きなホテルが建ち並ぶ温泉地になりました。",
    highlights: ['急流の約37m上に架かる全長約140mの歩行者専用吊橋', '楯の形をした高さ約100mの岩「楯岩」と頂上の展望台', '鬼怒川温泉駅前の無料の足湯・手湯', '肌にやさしい、くせのないアルカリ性単純温泉'],
    tip: "浅草から東武の特急で鬼怒川温泉まで2時間あまり。吊橋は駅から歩いて約10分です。市営の「鬼怒川公園岩風呂」は2024年3月に閉館したので、しっかり温泉に入るなら日帰り入浴を受け付ける旅館へ。日光市の観光サイトに「鬼怒川・川治日帰り温泉まっぷ」があります。",
    insider: "多くの人は吊橋の真ん中で写真を撮って引き返しますが、ぜひ渡りきってください。渡って右へ階段を約10分上ると楯岩展望台で、眼下に鬼怒川と温泉街、遠くに高原山の山並みが広がります。途中には手彫りのトンネルと小さな楯岩鬼怒姫神社があります。左へ約5分歩けば、沢底の石まで透けて見える古釜の滝。この湯はやけどに効くとされ、「傷は川治、火傷は滝」と言われました。「滝」は鬼怒川温泉の昔の名前です。",
    season: "鬼怒川ライン下りの舟は4月中旬〜11月下旬の運航。秋は吊橋のまわりの渓谷が赤や黄に色づきます。",
    shopNotes: ["鬼怒川温泉駅から歩いて1分ほどのバウムクーヘン工房。日光産の卵など地元の素材を使い、ガラス越しに焼く様子を見られます。2015年に日光ブランドに認定。不定休。"]
  });

  trip({
    id: 'tky_ons_ryuokyo', name: 'Ryuokyo Gorge', ja: '龍王峡', gq: '龍王峡', area: 'Kinugawa',
    pref: KINU,
    cats: ['nature', 'view'], lat: 36.8605, lng: 139.7178, dur: 90, time: 'any', cost: 'Free', who: ['couple', 'solo', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Ryuokyo%2C_Tochigi.jpg/960px-Ryuokyo%2C_Tochigi.jpg', 'https://commons.wikimedia.org/wiki/File:Ryuokyo,_Tochigi.jpg', 'Kanohara', 'Public domain'),
    hours: 'Trail open at all times (daylight recommended)',
    history: "About 22 million years ago, undersea volcanoes laid down the rock here; the Kinu River has since cut it into a gorge about 3 km long between Kawaji and Kinugawa. It was named Ryuokyo, 'Dragon King Gorge', in 1950, because the twisting rocks look like a writhing dragon.",
    highlights: ['Nijimi Falls, about 12 minutes on foot from the station', 'Emerald water between white and grey cliffs', 'Ryuo Shrine on the cliff above the falls', 'A riverside trail all the way to Kawaji Onsen'],
    tip: "Ryuokyo Station is a few stops beyond Kinugawa-Onsen on the line towards Aizu (Yagan Railway Aizu-Kinugawa Line) — check the timetable, as trains are not frequent. Wear proper shoes: sandals are discouraged, and the city warns about leeches in the wet season.",
    insider: "The colours change as you walk because the rock does: the Hakuryu (white dragon) section is rhyolite with many waterfalls, Seiryu (blue dragon) is mostly tuff, and Shiryu (purple dragon) is andesite. Most visitors only go down to Nijimi Falls and back up — walk on a little further for quieter river views. If you have a whole day, the trail continues about 7 km to Kawaji Onsen, mostly level, in roughly 3 to 4 hours.",
    season: "Autumn leaves are the high point, and the gorge is very crowded then — come early in the day.",
    shops: [
      shop('Meshidokoro Ryuo', 'めし処 龍王', 'food', 'https://tabelog.com/tochigi/A0903/A090303/9013649/', "Simple restaurant right by Ryuokyo Station, in business since 1968, serving soba, yuba and set meals, with shaved ice made from natural ice in summer and an open terrace. Open daily 10:00–17:00 (hours change with the season).")
    ]
  }, {
    name: '龍王峡', hours: '遊歩道はいつでも（明るい時間がおすすめ）',
    history: "約2,200万年前の海底火山の活動でできた岩を、鬼怒川が長い時間をかけて削り、川治と鬼怒川の間に約3kmの渓谷をつくりました。岩の姿が龍がのたうつように見えることから、1950年に「龍王峡」と名づけられました。",
    highlights: ['駅から歩いて約12分の虹見の滝', '白や灰色の岩壁の間を流れるエメラルド色の水', '滝の上の崖に立つ龍王神社', '川治温泉まで続く川沿いの遊歩道'],
    tip: "龍王峡駅は鬼怒川温泉から会津方面へ数駅（野岩鉄道会津鬼怒川線）。本数が多くないので時刻表を確かめてから。サンダルは避け、歩きやすい靴で。雨の多い時期はヤマビルにも注意と市が呼びかけています。",
    insider: "歩くにつれて景色の色が変わるのは、岩が変わるから。滝の多い「白竜峡」は流紋岩、「青竜峡」は凝灰岩、「紫竜峡」は安山岩が中心です。多くの人は虹見の滝まで下りて引き返しますが、もう少し先まで歩くと静かな川辺を楽しめます。一日あるなら、遊歩道は川治温泉まで約7km、ほぼ平坦で3〜4時間ほどです。",
    season: "いちばんの見どころは紅葉。そのぶん大変混むので、早い時間に。",
    shopNotes: ["龍王峡駅のすぐそば、1968年から続く食事処。そば、ゆば、定食のほか、夏は天然氷のかき氷も。オープンテラスあり。10:00〜17:00で無休（季節により変更）。"]
  });

  // ---------- Nasu ----------
  trip({
    id: 'tky_ons_nasu', name: 'Nasu-Yumoto Onsen: Shika-no-yu & Sessho-seki', ja: '那須湯本温泉（鹿の湯・殺生石）', gq: '鹿の湯', area: 'Nasu-Yumoto',
    pref: NASU, onsen: true,
    cats: ['culture', 'nature'], lat: 37.0983, lng: 140.0011, dur: 120, time: 'any', cost: '¥', who: ['couple', 'solo', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Sessho-Seki_Park%2C_May_2022.jpg/960px-Sessho-Seki_Park%2C_May_2022.jpg', 'https://commons.wikimedia.org/wiki/File:Sessho-Seki_Park,_May_2022.jpg', 'Miyuki Meinaka', 'CC BY-SA 4.0'),
    hours: 'Shika-no-yu: admission ¥500 for adults (official site) — check the official site for opening hours · Sessho-seki: open-air, free',
    history: "Shika-no-yu, the original bath of Nasu Onsen, is said to have opened in the early 7th century: a hunter named Kano Saburo Yukihiro chased a deer he had wounded deep into the mountains and found it healing itself in hot water — hence 'deer bath'. Nasu Onsen already appears in a Shosoin document of 738. Edo-period lords came here for long cures, and Basho stopped on the Oku no Hosomichi journey. The wooden bathhouse was rebuilt in 1941 and still looks that way. A short walk up the valley, Sessho-seki, the 'killing stone', sits among volcanic vents and is a national Place of Scenic Beauty.",
    highlights: ['Six tubs from 41 to 48 °C in the old wooden bathhouse', 'Kaburi-yu: pouring water over your head before you soak', 'The Sessho-seki stone, found split in two in 2022', 'Rows of stone jizo statues and a volcanic, steaming valley'],
    tip: "From JR Kuroiso Station, the Kanto Bus to Nasu-Yumoto takes about 35 minutes; Shika-no-yu and Sessho-seki are about 5 minutes on foot from the Nasu-Yumoto Onsen stop (the same bus also starts at Nasushiobara Station, on the Tohoku Shinkansen). Bring your own towel or buy one at the bath.",
    insider: "Do the bath the local way. First kaburi-yu: kneel at the edge and pour water over the back of your head with a ladle — the bath asks adults for about 200 scoops, children 100 — said to prevent dizziness. Then pick a tub (the women's side has no 48 °C) and soak in short rounds of about a minute each to the waist, chest and neck, around 15 minutes in all. The water is strongly acidic sulphur, below pH 3. At Sessho-seki, legend says the nine-tailed fox who had bewitched an emperor as Tamamo-no-Mae was killed here and turned into this poisonous stone, until the monk Gen'o broke it in 1385. When it was found split in two in March 2022, people joked the fox had escaped; the town thinks it most likely cracked naturally.",
    shops: [
      shop('Shinsuzu', '新鈴', 'food', 'https://tabelog.com/tochigi/A0905/A090501/9002215/', "Hand-made soba a short walk from Shika-no-yu in Nasu-Yumoto, including 100% buckwheat noodles, tempura and walnut soba. Lunch only (about 11:30–14:00) and it can close early when the noodles run out; closed Thursdays and Fridays.")
    ]
  }, {
    name: '那須湯本温泉（鹿の湯・殺生石）', hours: '鹿の湯：入浴料 大人500円（公式サイト）・営業時間は公式サイトで確認を · 殺生石：屋外・無料',
    history: "那須温泉の元湯「鹿の湯」は、7世紀前半に開かれたといわれます。狩野三郎行広が射損じた鹿を追って山奥に入ると、鹿が温泉で傷を癒していた――それが名の由来と伝わります。738年の正倉院文書にもすでに那須温泉の記録があります。江戸時代には大名が湯治に訪れ、芭蕉も『おくのほそ道』の旅で立ち寄りました。木造の湯小屋は1941年に建て替えられ、いまもその姿のままです。谷を少し上った殺生石は、火山ガスの噴き出す中にある岩で、国の名勝です。",
    highlights: ['木造の湯小屋に並ぶ41〜48度の6つの湯船', '湯に入る前に頭から湯をかぶる「かぶり湯」', '2022年に二つに割れているのが見つかった殺生石', '千体地蔵と湯けむりの上がる火山の谷'],
    tip: "JR黒磯駅から関東バスの那須湯本行きで約35分、「那須湯本温泉」で降りて鹿の湯・殺生石へは歩いて約5分。同じバスは東北新幹線の那須塩原駅からも出ています。タオルは持参するか、湯小屋で買います。",
    insider: "入り方は地元流で。まず「かぶり湯」：湯船のふちにひざを寄せ、ひしゃくで後頭部に湯をかけます。目安は大人約200回、子ども約100回。のぼせを防ぐとされています。それから好きな温度の湯船へ（女湯に48度はありません）。腰まで・胸まで・首までを1分ずつ、全部で15分ほどの短い入浴をくり返すのが作法です。湯はpH3未満の強い酸性の硫黄泉。殺生石には、玉藻前に化けて上皇をたぶらかした九尾の狐が討たれて石になり、毒気で生き物を殺したが、1385年に玄翁和尚が砕いた、という伝説があります。2022年3月に石が割れているのが見つかったときは「狐が逃げた」と話題になりましたが、町は自然に割れた可能性が高いとしています。",
    shopNotes: ["鹿の湯から歩いてすぐ、那須湯本の手打ちそば。十割そば、天ぷら、くるみそばなど。昼のみ（11:30〜14:00ごろ）で、そばがなくなると早じまいすることも。木・金曜定休。"]
  });

  // ---------- Shiobara ----------
  trip({
    id: 'tky_ons_shiobara', name: 'Shiobara Onsen & the Hokigawa Gorge', ja: '塩原温泉郷・箒川の渓谷', gq: '湯っ歩の里', area: 'Shiobara',
    pref: SHIO, onsen: true,
    cats: ['nature', 'view'], lat: 36.9673, lng: 139.8223, dur: 150, time: 'any', cost: '¥', who: ['couple', 'solo', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Hokigawa_river_and_Shiobara_valley_002.jpg/960px-Hokigawa_river_and_Shiobara_valley_002.jpg', 'https://commons.wikimedia.org/wiki/File:Hokigawa_river_and_Shiobara_valley_002.jpg', 'Kanohara', 'Public domain'),
    hours: 'Gorge trails open at all times · Yupponosato foot bath: closing days change by month — check the official site',
    history: "Shiobara Onsen is a string of eleven hot springs, the 'Shiobara Juichi-to', along the Hokigawa river. The oldest, Motoyu, is said to have been found between 806 and 810. The springs are unusually varied — sulphur, sulphate, salt, acidic and simple springs, from about pH 2.6 to 9.2. The novelist Ozaki Koyo worked on 'The Golden Demon' (Konjiki Yasha) at an inn in Hatakeshita Onsen, where his room is still kept.",
    highlights: ['Mikaeri suspension bridge (100 m) and the 55 m Mikaeri Falls', 'Yupponosato, a 60 m walk-through foot bath fed straight from the spring', 'Momijidani suspension bridge, 320 m long over Shiobara Dam', 'Soup yakisoba and tote-yaki, the local snacks'],
    tip: "From Nasushiobara Station (Tohoku Shinkansen), the JR Bus Kanto to Shiobara Onsen Bus Terminal takes about 60 minutes; from Nishi-Nasuno Station about 45. For the Mikaeri bridge, get off at the Mikaeri-bashi stop on the way in.",
    insider: "Mikaeri means 'looking back': travellers leaving the valley were said to always turn round for one last look at the falls. The Mikaeri course of the Shiobara gorge trail runs 3.3 km from Ruishun Falls to Mikaeri Falls — about 2 hours one way, with steep ups and downs, through old forest of fir and asunaro. In winter Ruishun Falls can freeze almost solid for about three months. In town, Yupponosato's foot bath is two 30 m channels lined with six kinds of pressure stones; the source water flows out at around 60 °C and is used without adding heat or water, and there is a fountain where you can drink it.",
    season: "Autumn colour around Momijidani and the gorge is the busiest time; azaleas bloom along the trail ridge in mid-April.",
    shops: [
      shop('Kamahiko', '釜彦', 'food', 'https://tabelog.com/tochigi/A0905/A090501/9011468/', "Shiobara diner often introduced as the home of soup yakisoba — sauce-fried noodles served in a soy-based soup, said to have been worked out by the previous owner in the 1950s–60s. It moved to its present spot in 2011. Lunch only, about 11:00–14:00.")
    ]
  }, {
    name: '塩原温泉郷・箒川の渓谷', hours: '渓谷の遊歩道はいつでも · 足湯「湯っ歩の里」は月ごとに休館日が変わるので公式サイトで確認を',
    history: "塩原温泉郷は、箒川沿いに連なる11の温泉「塩原十一湯」の総称です。いちばん古い元湯は806〜810年に見つかったと伝わります。泉質の幅が広く、硫黄泉・硫酸塩泉・塩化物泉・酸性泉・単純泉など、pHは約2.6〜9.2。作家の尾崎紅葉は畑下温泉の宿で『金色夜叉』を書き、その部屋がいまも残っています。",
    highlights: ['長さ100mの回顧の吊橋と落差55mの回顧の滝', '源泉をそのまま使う長さ60mの歩ける足湯「湯っ歩の里」', '塩原ダムに架かる全長320mのもみじ谷大吊橋', '名物のスープ入り焼きそばととて焼'],
    tip: "東北新幹線の那須塩原駅からJRバス関東で塩原温泉バスターミナルまで約60分、西那須野駅からは約45分。回顧の吊橋へは、途中の「回顧橋」バス停で降ります。",
    insider: "「回顧（みかえり）」は、谷を去る旅人が最後にもう一度滝を見ようと必ず振り返った、という言い習わしから。塩原渓谷遊歩道の回顧コースは留春の滝から回顧の滝まで3.3km、片道約2時間で、起伏の多い中級コース。モミやアスナロの原生林を抜けます。留春の滝は冬から晩春まで約3か月、ほぼ凍りつきます。温泉街の「湯っ歩の里」は、長さ30mの足湯が2本あり、底に6種類の刺激ゾーン。約60度で湧く源泉を加温・加水せずに流していて、飲泉所で飲むこともできます。",
    season: "もみじ谷や渓谷の紅葉の時期がいちばんにぎわいます。4月中旬には遊歩道の尾根でツツジが咲きます。",
    shopNotes: ["スープ入り焼きそばの元祖として紹介されることの多い塩原の食堂。ソース味の麺をしょうゆ味のスープに入れた一杯で、先代が昭和30年代に考えたといわれます。2011年にいまの場所へ移転。昼のみ、11:00〜14:00ごろ。"]
  });

  // ---------- Hakone (more) ----------
  trip({
    id: 'tky_ons_miyanoshita', name: 'Miyanoshita & the Fujiya Hotel', ja: '宮ノ下と富士屋ホテル', gq: '富士屋ホテル', area: 'Miyanoshita',
    pref: HAK, onsen: true,
    cats: ['culture', 'food'], lat: 35.2439, lng: 139.0589, dur: 90, time: 'any', cost: '¥¥', who: ['couple', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/170720_Fujiya_Hotel_Hakone_Japan07n.jpg/960px-170720_Fujiya_Hotel_Hakone_Japan07n.jpg', 'https://commons.wikimedia.org/wiki/File:170720_Fujiya_Hotel_Hakone_Japan07n.jpg', '663highland', 'CC BY-SA 4.0'),
    hours: 'Town at all times · the hotel\'s restaurants, bakery and shop are open to non-guests — check the official site for hours',
    history: "Miyanoshita was one of the 'Seven Springs of Hakone' that drew travellers on the Tokaido in the Edo period. In 1878 Yamaguchi Sennosuke took over an inn here and opened the Fujiya Hotel, one of Japan's first resort hotels for foreign visitors. The main building dates from 1891, the Western wing from 1906 and the temple-like Hanagoten from 1936; many buildings are Registered Tangible Cultural Properties. After a seismic upgrade the hotel reopened in July 2020.",
    highlights: ['The Hanagoten wing, a Western hotel dressed as a temple', 'Watanabe Bakery, open since 1891, and its hot-spring stew bread', 'A foot-bath cafe next to Miyanoshita Station', 'The Hakone Tozan Railway stopping on the steep hillside'],
    tip: "Miyanoshita Station is on the Hakone Tozan Railway, between Hakone-Yumoto and Gora; the hotel is a few minutes' walk down to the main road. Stop here on the way up to Gora.",
    insider: "The founder made no secret of his aim — a line often quoted from him says the goal was to take the money of foreigners — and it worked: Charlie Chaplin stayed in 1932 and Helen Keller in 1937, and John Lennon and Yoko Ono also stayed later. You don't need a room to feel it: have a pastry from the hotel bakery or lunch in the main dining room, and take in the carved and painted details of the old wings. Just down the valley in Sokokura is the Taiko stone bath, said to have been dug on Toyotomi Hideyoshi's orders.",
    shops: [
      shop('Watanabe Bakery', '渡邊ベーカリー', 'shop', 'https://tabelog.com/kanagawa/A1410/A141001/14003548/', "Bakery in Miyanoshita founded in 1891, often called Hakone's oldest; known for its onsen stew bread, a round loaf filled with stew, and umeboshi anpan. Listed in Tabelog's bakery top 100 for 2026. Closed Tuesdays and Wednesdays."),
      shop('NARAYA CAFE', 'NARAYA CAFE', 'cafe', 'https://tabelog.com/kanagawa/A1410/A141001/14013960/', "Cafe right by Miyanoshita Station with a foot bath built into the terrace seats — matcha drinks, soft serve and bean-paste sweets while you warm your feet. Closed Wednesdays.")
    ]
  }, {
    name: '宮ノ下と富士屋ホテル', hours: '町はいつでも · ホテルのレストラン・ベーカリー・ショップは宿泊しなくても利用できます。時間は公式サイトで確認を',
    history: "宮ノ下は、江戸時代に東海道の旅人でにぎわった「箱根七湯」の一つです。1878年、山口仙之助がここの旅館を引き継いで富士屋ホテルを開きました。外国人向けのリゾートホテルとして日本で最も早いものの一つです。本館は1891年、西洋館は1906年、寺院のような花御殿は1936年の建物で、多くが登録有形文化財。耐震工事のあと2020年7月に営業を再開しました。",
    highlights: ['寺院の姿をした洋式ホテル・花御殿', '1891年創業の渡邊ベーカリーと温泉シチューパン', '宮ノ下駅前の足湯カフェ', '急な斜面に停まる箱根登山電車'],
    tip: "宮ノ下駅は箱根登山鉄道の箱根湯本と強羅の間。ホテルは駅から大通りへ下って歩いて数分です。強羅へ上る途中に寄るのがおすすめ。",
    insider: "創業者は「外国人の金を取るをもって目的とす」と言ったと伝わり、そのねらいどおり、1932年にチャップリン、1937年にヘレン・ケラーが泊まり、ジョン・レノンとオノ・ヨーコも訪れています。泊まらなくても雰囲気は味わえます。ホテルのベーカリーでパンを買うか、メインダイニングで昼食をとり、古い棟の彫刻や彩色を眺めてみてください。谷を少し下った底倉には、豊臣秀吉が掘らせたといわれる「太閤石風呂」があります。",
    shopNotes: ["宮ノ下で1891年創業、箱根でいちばん古いパン屋といわれる店。丸いパンにシチューを詰めた「温泉シチューパン」と梅干しあんぱんが名物で、食べログのパン百名店2026に選ばれています。火・水曜定休。", "宮ノ下駅のすぐそば、テラス席に足湯があるカフェ。足を温めながら抹茶ドリンクやソフトクリーム、あんこのスイーツを。水曜定休。"]
  });

  trip({
    id: 'tky_ons_gora', name: 'Hakone Gora Park', ja: '箱根強羅公園', gq: '箱根強羅公園', area: 'Gora',
    pref: HAK,
    cats: ['nature', 'view'], lat: 35.2486, lng: 139.0452, dur: 60, time: 'any', cost: '¥', who: ['couple', 'kids', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/211126_Gora_Park_Hakone_Japan01s3.jpg/960px-211126_Gora_Park_Hakone_Japan01s3.jpg', 'https://commons.wikimedia.org/wiki/File:211126_Gora_Park_Hakone_Japan01s3.jpg', '663highland', 'CC BY-SA 4.0'),
    hours: 'Daytime, admission charged — check the official site',
    history: "Gora Park opened in 1914 as a leisure garden for the aristocracy and other wealthy visitors to the new Gora resort. It calls itself Japan's first French-style formal garden, laid out on the slope with a large fountain in the middle. Its tea house Hakuundo, an early farmhouse-style tea room, became a Registered Tangible Cultural Property in 2001, and the park itself a Registered Monument in 2013.",
    highlights: ['The central fountain with the mountains of Hakone behind', 'A rose garden and tropical greenhouses', 'Hakuundo, an early farmhouse-style tea house'],
    tip: "The park sits between Koen-shimo and Koen-kami stations on the Hakone Tozan Cable Car, a 5-minute walk from Gora Station. Ride the cable car up to Koen-kami and walk down through the garden to save your legs.",
    insider: "Despite the 'French garden' label, historians note it is not really in the classic French style — enjoy it instead as a Taisho-era idea of a Western garden, squeezed onto a mountain slope, which is why it climbs in terraces. Look for Hakuundo too: a rustic farmhouse-style tea room, registered as a cultural property, that many visitors walk straight past on their way to the fountain.",
    shops: [
      shop('Hakone Hanakotoba Gora', '箱根 花詩 強羅店', 'sweets', 'https://tabelog.com/kanagawa/A1410/A141001/14032379/', "Japanese sweet shop a few steps from Gora Station: Hakone shiruko, hand-grilled kintsuba, matcha parfaits and mochi pounded in-house. Closed Wednesdays.")
    ]
  }, {
    name: '箱根強羅公園', hours: '日中・有料。公式サイトで確認を',
    history: "強羅公園は1914年、新しく開かれた避暑地・強羅に、華族などの上流の人々の遊び場として開園しました。斜面に、中央の大きな噴水を軸にした「日本初のフランス式整型庭園」をうたっています。園内の茶室「白雲洞」は初期の田舎家風茶室として2001年に登録有形文化財に、公園そのものも2013年に登録記念物になりました。",
    highlights: ['箱根の山を背にした中央の噴水', 'ローズガーデンと熱帯植物の温室', '初期の田舎家風茶室「白雲洞」'],
    tip: "箱根登山ケーブルカーの公園下駅と公園上駅の間にあり、強羅駅から歩いて約5分。ケーブルカーで公園上まで上り、庭を下りながら見ると楽です。",
    insider: "「フランス式」とうたっていますが、本来のフランス式庭園とは違うと指摘されています。大正時代の人が山の斜面に描いた「西洋の庭」として見るとおもしろいはず。斜面に収めたので段々になっています。茶室「白雲洞」もお見逃しなく。登録有形文化財の田舎家風の茶室ですが、噴水へ向かう人の多くが素通りしてしまいます。",
    shopNotes: ["強羅駅から歩いてすぐの和菓子処。箱根しるこ、手焼きの金つば、抹茶パフェ、自家製の杵つき餅など。水曜定休。"]
  });

  trip({
    id: 'tky_ons_sengokuhara', name: 'Sengokuhara Susuki Grass Field', ja: '仙石原すすき草原', gq: '仙石原すすき草原', area: 'Sengokuhara',
    pref: HAK,
    cats: ['nature', 'view'], lat: 35.2610, lng: 139.0065, dur: 60, time: 'evening', cost: 'Free', who: ['couple', 'solo', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Hakone_sengokuhara_susuki1.jpg/960px-Hakone_sengokuhara_susuki1.jpg', 'https://commons.wikimedia.org/wiki/File:Hakone_sengokuhara_susuki1.jpg', 'Jungle', 'CC BY-SA 3.0'),
    hours: 'Open at all times, free',
    history: "About 16 hectares of silver grass (susuki) cover the floor of Sengokuhara, which was once part of a caldera lake. The marsh plants of the Sengokuhara wetland next to it were made a national Natural Monument in 1934. The grassland exists because people keep it: it is burned every March so that shrubs and trees cannot take over.",
    highlights: ['A single path of about 700 m straight through the grass', 'Silver plumes turning gold as autumn goes on', 'The controlled burn in March', 'Hakone hot-spring inns all around the plain'],
    tip: "Take the Hakone Tozan Bus to the Sengoku Kogen stop — the field is right there (about 30 minutes from Hakone-Yumoto, or a short ride from Gora). Come in the late afternoon, when the low sun shines through the plumes.",
    insider: "The field you see is not wild: the March burn is what stops shrubs from spreading into it, so the black, smoking hillside in early spring is part of the same view. The plain itself is the floor of an old caldera lake, which is why the wetland next door still holds marsh plants protected since 1934. The name Sengokuhara is sometimes explained as a plain that could yield 'a thousand koku' of rice — a story told about Minamoto no Yoritomo.",
    season: "The grass is at its best from late September to early November (Kanagawa tourism); the burn is in March, on a day chosen by the weather.",
    shops: [
      shop('Sengokuhara Chaya', '仙石原茶屋', 'cafe', 'https://tabelog.com/kanagawa/A1410/A141001/14091897/', "Quiet cafe in an old house about 2 minutes from the Sengoku Kogen bus stop, with retro custard pudding, coffee jelly and soft serve. Closed Wednesdays and Thursdays.")
    ]
  }, {
    name: '仙石原すすき草原', hours: 'いつでも・無料',
    history: "かつてカルデラ湖の一部だった仙石原に、約16haのススキが広がります。となりの仙石原湿原の植物群落は、1934年に国の天然記念物になりました。この草原は人の手で守られていて、低木や木が入り込まないよう毎年3月に山焼きが行われます。",
    highlights: ['草原をまっすぐ抜ける約700mの一本道', '秋が深まるにつれ銀から金へ変わる穂', '3月の山焼き', '平地を囲む箱根の温泉宿'],
    tip: "箱根登山バスで「仙石高原」下車すぐ（箱根湯本から約30分、強羅からも近い）。夕方、低い日差しが穂を透かす時間がおすすめです。",
    insider: "目の前の草原は自然のままではありません。低木が入り込まないのは3月の山焼きのおかげで、早春の黒く焼けた斜面も同じ景色の一部です。平地そのものが昔のカルデラ湖の底で、そのためとなりの湿原には1934年から守られている湿地の植物が残っています。「仙石原」の名は、源頼朝が「千石の米がとれる原」と言ったから、という説が伝わります。",
    season: "見頃は9月下旬〜11月上旬（神奈川県の観光サイト）。山焼きは3月、天候を見て日が決まります。",
    shopNotes: ["仙石高原バス停から歩いて約2分、古民家の静かなカフェ。レトロプリン、珈琲ゼリー、ソフトクリームなど。水・木曜定休。"]
  });

  // ---------- Plans ----------
  window.PLANS.push(
    { id: 'tky_dt_ons_kinugawa', region: R, group: 'daytrip', icon: '♨️', tags: ['nature', 'view'], start: 8, stops: ['tky_ons_ryuokyo', 'tky_ons_kinugawa'] },
    { id: 'tky_dt_ons_nasu', region: R, group: 'daytrip', icon: '♨️', tags: ['nature', 'culture'], start: 7, stops: ['tky_ons_nasu', 'tky_ons_shiobara'] },
    { id: 'tky_dt_ons_hakone', region: R, group: 'daytrip', icon: '♨️', tags: ['nature', 'culture'], start: 8, stops: ['tky_ons_miyanoshita', 'tky_ons_gora', 'tky_ons_sengokuhara'] }
  );
  Object.assign(TE.plans, {
    tky_dt_ons_kinugawa: { title: 'Day trip to Kinugawa Onsen', desc: "Take the Tobu limited express from Asakusa to Kinugawa-Onsen (a little over 2 hours) and change for the train towards Aizu to Ryuokyo. Walk down to Nijimi Falls and along the gorge, then come back to Kinugawa: cross the Kinu-Tateiwa bridge to the Tateiwa lookout and Kogama Falls, soak your feet in the free station foot bath, and finish with day-bathing at an inn (check which ones accept visitors that day)." },
    tky_dt_ons_nasu: { title: 'Day trip to Nasu and Shiobara hot springs', desc: "A long day, easiest by car. By public transport take the Tohoku Shinkansen to Nasushiobara: the Kanto Bus goes up to Nasu-Yumoto (about 35 minutes from Kuroiso, on the way). Do the kaburi-yu at the wooden Shika-no-yu and walk to the Sessho-seki stone, then return to Nasushiobara and take the JR bus to Shiobara (about 60 minutes) for the Mikaeri bridge, the 60 m foot bath and soup yakisoba. Check bus times both ways before you set out." },
    tky_dt_ons_hakone: { title: 'Hakone hot-spring day: Miyanoshita, Gora and Sengokuhara', desc: "A different Hakone day from the classic loop. From Hakone-Yumoto ride the mountain railway to Miyanoshita for the 1878 Fujiya Hotel and stew bread from a bakery of 1891, continue up to Gora for the Taisho-era garden of Gora Park, and take the bus to the Sengokuhara grass field for the late-afternoon light. Pick any inn on the way for a hot-spring bath." }
  });
  Object.assign(TJ.plans, {
    tky_dt_ons_kinugawa: { title: '鬼怒川温泉への日帰り旅', desc: "浅草から東武の特急で鬼怒川温泉へ（2時間あまり）。会津方面の電車に乗り継いで龍王峡へ行き、虹見の滝と渓谷を歩きます。鬼怒川に戻ったら鬼怒楯岩大吊橋を渡って楯岩展望台と古釜の滝へ。駅前の無料の足湯で一息つき、最後は日帰り入浴のできる旅館で（その日に受け付けているか確認を）。" },
    tky_dt_ons_nasu: { title: '那須・塩原の温泉へ日帰り旅', desc: "長い一日なので、車がいちばん楽です。電車なら東北新幹線で那須塩原へ。関東バスで那須湯本へ上り（途中の黒磯から約35分）、木造の鹿の湯で「かぶり湯」を体験して殺生石まで歩きます。那須塩原駅に戻り、JRバスで塩原へ（約60分）。回顧の吊橋、長さ60mの足湯、スープ入り焼きそばを。行きも帰りもバスの時刻を先に確かめておいてください。" },
    tky_dt_ons_hakone: { title: '箱根の温泉の一日：宮ノ下・強羅・仙石原', desc: "定番の周遊とは違う箱根の一日。箱根湯本から登山電車で宮ノ下へ行き、1878年創業の富士屋ホテルと1891年創業のパン屋のシチューパンを。強羅へ上って大正時代の庭・強羅公園を歩き、バスで仙石原のすすき草原へ。夕方の光の時間に合わせるのがおすすめです。温泉は途中の好きな宿で。" }
  });
  Object.assign(TJ.areas, {
    Kinugawa: '鬼怒川', 'Nasu-Yumoto': '那須湯本', Shiobara: '塩原', Miyanoshita: '宮ノ下', Gora: '強羅', Sengokuhara: '仙石原'
  });
})();
