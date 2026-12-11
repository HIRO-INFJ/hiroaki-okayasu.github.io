// Tokyo day trips (1) — Kamakura, Yokohama, Kawagoe. Loaded after tokyo.js; merges into its globals.
// Facts checked 2026-12-12: Japanese Wikipedia articles for each place, Kotoku-in / Tobu / Sankeien official pages,
// shops on their Tabelog pages (open, no closure notice, founding year and closing days from the page).
// Photos: Wikimedia Commons. Coordinates: Wikipedia / OpenStreetMap.
(function () {
  const R = 'tokyo';
  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TE = window.REGION_TEXT.en, TJ = window.REGION_TEXT.ja;

  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  const trip = (en, ja) => { window.SPOTS.push(Object.assign({ region: R, daytrip: true }, en)); TJ.spots[en.id] = ja; };

  // ---------- Kamakura ----------
  trip({
    id: 'tky_kam_hachimangu', name: 'Tsurugaoka Hachimangu & Komachi-dori', ja: '鶴岡八幡宮・小町通り', gq: '鶴岡八幡宮', area: 'Kamakura',
    cats: ['temple', 'culture', 'food'], lat: 35.3261, lng: 139.5564, dur: 90, time: 'morning', cost: 'Free', who: ['couple', 'budget', 'kids'], early: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/TsurugaokaHachimangu_by_ulysses_powers_in_Kamakura.jpg/960px-TsurugaokaHachimangu_by_ulysses_powers_in_Kamakura.jpg', 'https://commons.wikimedia.org/wiki/File:TsurugaokaHachimangu_by_ulysses_powers_in_Kamakura.jpg', 'ulysses_powers', 'CC BY-SA 2.0'),
    hours: 'Shrine grounds from early morning to evening · Komachi-dori shops mostly late morning to early evening',
    history: "In 1063 Minamoto no Yoriyoshi enshrined the war god Hachiman near the coast at Yui; in 1180 Minamoto no Yoritomo moved the shrine to this hill and built his shogunate's capital around it. The long approach from the sea, Wakamiya-oji, became the spine of medieval Kamakura. Komachi-dori, the lane of shops running parallel to it from Kamakura Station, is where most visitors eat and browse today.",
    highlights: ['Dankazura, the raised walkway up the middle of Wakamiya-oji', 'The Genpei ponds either side of the drum bridge', 'The stone steps to the main hall and the view back to the sea', 'Food and craft shops along Komachi-dori'],
    tip: "From Tokyo Station, the JR Yokosuka Line runs to Kamakura without a change in about an hour. Walk up Dankazura to the shrine first, then come back down through Komachi-dori when the shops have opened.",
    insider: "Dankazura is about 4 m wide near the second torii but only about 3 m at the third — a trick of perspective that makes the approach look longer and the shrine grander. The two ponds dug for Yoritomo are not a matching pair: the Genji (Minamoto) pond has three islands and the Heike pond four, said to stand for san (birth) and shi (death), wishing luck on one clan and ruin on the other. At the foot of the main steps, look for the stump of the great ginkgo that fell in a storm in March 2010; new shoots are growing beside it.",
    season: "Cherry trees line Dankazura in early spring; the lotus in the Genpei ponds bloom in summer.",
    shops: [
      shop('Iwata Coffee', 'イワタコーヒー店', 'cafe', 'https://tabelog.com/kanagawa/A1404/A140402/14002091/', 'Kissaten by the Komachi-dori entrance since 1948, famous for very thick hotcakes that take 20–30 minutes to bake. Closed Tuesdays.'),
      shop('Café Vivement Dimanche', 'カフェ・ヴィヴモン・ディモンシュ', 'cafe', 'https://tabelog.com/kanagawa/A1404/A140402/14002141/', 'Coffee shop off Komachi-dori since 1994, loved for its pudding parfait and fluffy waffles. Closed Wednesdays and Thursdays.')
    ]
  }, {
    name: '鶴岡八幡宮・小町通り', hours: '境内は早朝〜夕方 · 小町通りの店はおもに昼前〜夕方',
    history: "1063年、源頼義が由比の海辺に八幡神を祀ったのが始まりです。1180年に源頼朝が今の丘へ移し、そのまわりに幕府の町をつくりました。海から続く参道・若宮大路は、中世の鎌倉の背骨でした。鎌倉駅から並行して延びる小町通りは、今は食べ歩きと買いものの通りです。",
    highlights: ['若宮大路の中央を一段高く通る「段葛」', '太鼓橋の両側の源平池', '本宮への石段と、振り返って見る海の方角', '小町通りの食の店・工芸の店'],
    tip: "東京駅からJR横須賀線で乗り換えなし、鎌倉駅まで約1時間です。先に段葛を歩いて参拝し、店が開くころに小町通りを戻るのがおすすめです。",
    insider: "段葛は二の鳥居付近で幅約4m、三の鳥居付近では約3mと、奥へ行くほど細くなっています。遠近法で参道を長く、社殿を荘厳に見せる工夫と考えられています。頼朝が掘らせた源平池は、源氏池に島が3つ、平家池に島が4つ。「産（さん）」と「死（し）」を表すと伝わります。本宮の石段の脇には、2010年3月の強風で倒れた大銀杏の跡があり、そばから新しい芽が育っています。",
    season: "春先は段葛が桜並木になります。夏は源平池のハスが咲きます。",
    shopNotes: ["1948年創業、小町通りの入口にある喫茶店。焼き上がりまで20〜30分かかる分厚いホットケーキで知られます。火曜定休。", "1994年から小町通り近くにあるコーヒー店。プリンパフェとふんわりしたワッフルが人気です。水・木曜定休。"]
  });

  trip({
    id: 'tky_kam_daibutsu', name: 'Great Buddha (Kotoku-in) & Hase-dera', ja: '鎌倉大仏（高徳院）・長谷寺', gq: '高徳院', area: 'Hase',
    cats: ['temple', 'culture', 'view'], lat: 35.3167, lng: 139.5361, dur: 120, time: 'morning', cost: '¥', who: ['kids', 'couple'], early: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/230128_Kamakura_Daibutsu_Japan01s3.jpg/960px-230128_Kamakura_Daibutsu_Japan01s3.jpg', 'https://commons.wikimedia.org/wiki/File:230128_Kamakura_Daibutsu_Japan01s3.jpg', '663highland', 'CC BY-SA 4.0'),
    hours: 'Kotoku-in 8:00–17:30 (Apr–Sep), 8:00–17:00 (Oct–Mar); inside the Buddha 8:00–16:30 · Hase-dera in the daytime',
    history: "Casting of the bronze Great Buddha began in 1252 and is thought to have been finished in the early 1260s; it is about 11.4 m tall and weighs about 121 tons. It once sat inside a great hall, but the hall collapsed in storms in the 14th century and was never rebuilt, so the Buddha has sat in the open air for more than 500 years. Nearby Hase-dera enshrines a wooden eleven-faced Kannon about 9.2 m tall, one of the largest wooden statues in Japan.",
    highlights: ['The bronze Amida Buddha, open to the sky', 'Stepping inside the hollow statue', "Hase-dera's giant Kannon and the Benten cave", 'Sea views from the terraces of Hase-dera'],
    tip: "From Kamakura Station take the Enoden to Hase; Hase-dera is a few minutes' walk and the Buddha a little further up the road. Arrive at opening time — tour groups come by mid-morning.",
    insider: "Look at the ground around the statue: 53 large foundation stones of the lost hall are still there, showing how big the building was. Inside the grounds a stone carries Yosano Akiko's famous poem calling the Buddha a handsome Shakyamuni — but the statue is actually Amida, a slip the temple keeps on show. At Hase-dera, temple tradition says the Kannon was carved from the same camphor tree as the Kannon of Hase-dera in Nara, set adrift at sea and washed ashore on the Miura Peninsula.",
    season: "In June the hydrangea path on the hillside of Hase-dera is in full bloom; entry then is by timed ticket.",
    shops: [
      shop('Chikara Mochiya', '力餅家', 'sweets', 'https://tabelog.com/kanagawa/A1404/A140402/14007758/', 'Old sweet shop near Goryo Shrine making Gongoro chikara-mochi — soft rice cakes in sweet bean paste, named after the warrior Kamakura Kagemasa enshrined there. Often sells out by afternoon; closed Wednesdays.')
    ]
  }, {
    name: '鎌倉大仏（高徳院）・長谷寺', hours: '高徳院 8:00〜17:30（4〜9月）、8:00〜17:00（10〜3月）、大仏の胎内は8:00〜16:30 · 長谷寺は日中',
    history: "銅造の大仏は1252年に鋳造が始まり、1260年代前半に完成したと考えられています。高さ約11.4m、重さ約121トン。もとは大仏殿の中にありましたが、14世紀の大風で倒れたあと再建されず、500年以上も露座のままです。近くの長谷寺の本尊は、高さ約9.2mの木造十一面観音で、日本最大級の木彫仏です。",
    highlights: ['青空の下に座る銅造の阿弥陀如来', '中が空洞の大仏の胎内に入る', '長谷寺の大きな観音と弁天窟', '長谷寺の境内から見る海'],
    tip: "鎌倉駅から江ノ電で長谷駅へ。長谷寺は歩いて数分、大仏はさらに少し先です。団体客が来る前の開門直後がおすすめです。",
    insider: "大仏のまわりの地面を見てください。失われた大仏殿の大きな礎石が53個残っていて、建物の大きさが分かります。境内には与謝野晶子の「美男におはす」の歌碑があり、歌では「釈迦牟尼」と詠まれていますが、この大仏は実は阿弥陀如来です。長谷寺の観音は、奈良の長谷寺の観音と同じクスノキから彫られ、海に流されて三浦半島に流れ着いたと寺に伝わります。",
    season: "6月は長谷寺の斜面の「あじさい路」が見頃。この時期は時間指定の整理券制になります。",
    shopNotes: ["御霊神社の近くの老舗和菓子店。御霊神社に祀られる鎌倉景政にちなむ「権五郎力餅」は、やわらかい餅をこしあんで包んだもの。午後には売り切れることが多く、水曜定休です。"]
  });

  trip({
    id: 'tky_kam_kitakamakura', name: 'Kita-Kamakura: Engaku-ji & Meigetsu-in', ja: '北鎌倉 円覚寺・明月院', gq: '円覚寺', area: 'Kita-Kamakura',
    cats: ['temple', 'nature', 'culture'], lat: 35.3377, lng: 139.5475, dur: 120, time: 'morning', cost: '¥', who: ['solo', 'couple'], early: true,
    photo: P('https://upload.wikimedia.org/wikipedia/commons/e/e9/Engakuji_Sanmon_Kamakura.jpg', 'https://commons.wikimedia.org/wiki/File:Engakuji_Sanmon_Kamakura.jpg', 'Kentagon', 'CC BY-SA 4.0'),
    hours: 'Both temples open in the daytime (admission charged)',
    history: "Engaku-ji was founded in 1282 by the regent Hojo Tokimune, who invited the Chinese monk Mugaku Sogen as its first abbot, and it remains one of Kamakura's great Zen temples. The writers Natsume Soseki and Shimazaki Toson came here to practise zazen. A short walk up the valley, Meigetsu-in is the surviving sub-temple of a lost Zen monastery, now famous as the hydrangea temple.",
    highlights: ["Engaku-ji's Sanmon gate and halls in the cedar forest", 'The great bell of 1301, a National Treasure, on the hill', "Meigetsu-in's round 'window of enlightenment'", 'A large medieval rock-cut tomb (yagura) at Meigetsu-in'],
    tip: "Get off the JR Yokosuka Line at Kita-Kamakura, one stop before Kamakura — Engaku-ji is right by the station. From here it is a pleasant walk south to Tsurugaoka Hachimangu.",
    insider: "The railway runs straight through Engaku-ji: when the Yokosuka Line was built in the Meiji era it was pushed through the temple grounds, so the White Heron Pond by the station is actually part of the temple, cut off from it by the tracks. Natsume Soseki's novel The Gate is set in Engaku-ji's sub-temple Kigen-in, where a stone carries his haiku. The garden behind Meigetsu-in's main hall is usually closed and only opens in the iris and autumn-leaf seasons — worth timing a visit for.",
    season: "June brings Meigetsu-in's pale 'Meigetsu-in blue' hydrangeas (very crowded); late November to early December the maples of both temples turn red.",
    shops: [
      shop('Kosen', '光泉', 'food', 'https://tabelog.com/kanagawa/A1404/A140401/14002918/', 'Takeaway shop since 1951 making only inari-zushi and nori rolls, by Kita-Kamakura Station. Sells out and closes early; closed Mondays and Tuesdays.'),
      shop('Hachinoki Shinkan', '鉢の木 新館', 'food', 'https://tabelog.com/kanagawa/A1404/A140401/14001541/', 'Japanese restaurant rooted in Zen vegetarian cooking (shojin ryori), near the temples. Closed Thursdays.')
    ]
  }, {
    name: '北鎌倉 円覚寺・明月院', hours: 'どちらも日中に拝観（有料）',
    history: "円覚寺は1282年、執権・北条時宗が宋の僧・無学祖元を開山に迎えて開いた、鎌倉を代表する禅寺です。夏目漱石や島崎藤村が参禅したことでも知られます。谷を少し歩いた明月院は、廃寺になった禅興寺の塔頭でただ一つ残った寺で、今は「あじさい寺」として有名です。",
    highlights: ['杉木立の中の円覚寺の山門と伽藍', '丘の上の国宝・洪鐘（1301年）', '明月院の丸い「悟りの窓」', '明月院の大きな「やぐら」（中世の横穴墓）'],
    tip: "JR横須賀線で鎌倉の一つ手前、北鎌倉駅で降ります。円覚寺は駅のすぐ前。ここから鶴岡八幡宮まで南へ歩いて行けます。",
    insider: "円覚寺の中を線路が通っています。明治に横須賀線を敷くとき境内を横切らせたため、駅前の白鷺池は線路で切り離された円覚寺の一部です。漱石の小説『門』の舞台は塔頭の帰源院で、境内に漱石の句碑があります。明月院の本堂裏の庭園はふだん非公開で、花菖蒲と紅葉の時期だけ開きます。その時期に合わせて訪ねる価値があります。",
    season: "6月は「明月院ブルー」と呼ばれる淡い青のアジサイ（大変混みます）。11月下旬〜12月上旬は両寺の紅葉が見頃です。",
    shopNotes: ["1951年創業、北鎌倉駅前のいなり寿司と海苔巻きだけの持ち帰りの店。売り切れ次第閉店で、月・火曜定休です。", "精進料理をもとにした日本料理の店。寺めぐりの近くです。木曜定休。"]
  });

  trip({
    id: 'tky_kam_koshigoe', local: true, name: 'Enoden & Koshigoe', ja: '江ノ電と腰越', gq: '満福寺 鎌倉市腰越', area: 'Koshigoe',
    cats: ['view', 'culture', 'food'], lat: 35.3077, lng: 139.4950, dur: 90, time: 'any', cost: '¥', who: ['couple', 'solo', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Kamakura-Koko-Mae_Station.jpg/960px-Kamakura-Koko-Mae_Station.jpg', 'https://commons.wikimedia.org/wiki/File:Kamakura-Koko-Mae_Station.jpg', 'Quercus acuta', 'CC0'),
    hours: 'Streets always open · Manpuku-ji and shops in the daytime',
    history: "The Enoden, opened in 1902, is a 10 km single-track line with 15 stations between Fujisawa and Kamakura, running along the sea for much of the way. Koshigoe is the fishing town at its western end. In 1185 Minamoto no Yoshitsune, barred from entering Kamakura by his brother Yoritomo, waited here and wrote the Koshigoe Letter pleading his case — at the temple Manpuku-ji.",
    highlights: ['The sea-side stretch of the Enoden around Kamakura-Koko-mae', 'The train running down the middle of the street in Koshigoe', 'Manpuku-ji, where Yoshitsune wrote his letter', 'Fresh shirasu (whitebait) from the Koshigoe boats'],
    tip: "The Enoden takes 37 minutes end to end, with trains about every 14 minutes. Ride from Kamakura or Hase and get off at Kamakura-Koko-mae for the sea, then walk on to Koshigoe.",
    insider: "Between Koshigoe and Enoshima stations the Enoden leaves its own track and runs on the road with the cars — one of the few places in the Tokyo area where a train squeezes past shopfronts. Most visitors only photograph the crowded crossing by Kamakura-Koko-mae Station; Manpuku-ji, about 250 m from Koshigoe Station across a level crossing, is usually quiet and displays items linked to Yoshitsune and Benkei.",
    season: "Shirasu fishing is closed from 1 January to about mid-March, so raw shirasu is not served then.",
    shops: [
      shop('Ikedamaru', '池田丸', 'food', 'https://tabelog.com/kanagawa/A1404/A140403/14000281/', 'Restaurant run by fishermen and named after their boat, two minutes from Koshigoe Station, serving shirasu bowls and local fish. Raw shirasu depends on the catch; closed Thursdays.')
    ]
  }, {
    name: '江ノ電と腰越', hours: '町歩きはいつでも · 満福寺と店は日中',
    history: "1902年に開業した江ノ電は、藤沢と鎌倉を結ぶ全長10km・15駅の路線で、多くの区間で海沿いを走ります。腰越はその西のほうの漁師町です。1185年、兄・頼朝に鎌倉入りを許されなかった源義経がこの地にとどまり、心情を訴える「腰越状」を書いたのが満福寺です。",
    highlights: ['鎌倉高校前あたりの海沿いを走る江ノ電', '腰越で道路の真ん中を走る電車', '義経が腰越状を書いた満福寺', '腰越の船があげる新鮮なしらす'],
    tip: "江ノ電は全線37分、約14分おきに走ります。鎌倉や長谷から乗り、鎌倉高校前で降りて海を見てから、腰越まで歩くのがおすすめです。",
    insider: "腰越駅と江ノ島駅のあいだでは、江ノ電が専用の線路を離れ、車と同じ道路を走ります。首都圏で電車が店先すれすれを通る数少ない場所です。多くの人は鎌倉高校前駅そばの混み合う踏切で写真を撮るだけですが、腰越駅から海側へ約250m、踏切を渡った先の満福寺はたいてい静かで、義経・弁慶ゆかりの品が展示されています。",
    season: "しらす漁は1月1日から3月中旬ごろまで禁漁で、その間は生しらすが食べられません。",
    shopNotes: ["漁師さんが営み、漁船の名を店名にした食事処。腰越駅から徒歩2分で、しらす丼や地魚が味わえます。生しらすは水揚げ次第。木曜定休。"]
  });

  // ---------- Yokohama ----------
  trip({
    id: 'tky_yok_chinatown', name: 'Yokohama Chinatown & Motomachi', ja: '横浜中華街・元町', gq: '横浜中華街', area: 'Yokohama Chinatown',
    cats: ['food', 'culture', 'night'], lat: 35.4427, lng: 139.6459, dur: 120, time: 'any', cost: '¥¥', who: ['kids', 'couple'], rain: true, late: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/%E6%A8%AA%E6%B5%9C%E4%B8%AD%E8%8F%AF%E8%A1%97-1.jpg/960px-%E6%A8%AA%E6%B5%9C%E4%B8%AD%E8%8F%AF%E8%A1%97-1.jpg', 'https://commons.wikimedia.org/wiki/File:%E6%A8%AA%E6%B5%9C%E4%B8%AD%E8%8F%AF%E8%A1%97-1.jpg', 'かなえゆうじん', 'CC0'),
    hours: 'Streets always open · restaurants mostly lunch to evening',
    history: "After Yokohama opened as a treaty port, Chinese merchants settled on Yokohama Shinden, land reclaimed in 1796, and the area grew into Japan's largest Chinatown, with over 500 shops in about 0.2 square kilometres. The Kanteibyo temple to Guan Yu burned down in 1986 and was rebuilt; the Masobyo temple to the sea goddess Mazu was completed in 2006. Next door, Motomachi grew as the shopping street for the foreign residents on the Bluff.",
    highlights: ['The colourful Kanteibyo and Masobyo temples', 'Ten gates (paifang) around the district', 'Steamed buns and shumai from old family restaurants', 'Motomachi shopping street below the Bluff'],
    tip: "The Tokyu Toyoko Line from Shibuya runs straight through on the Minatomirai Line to Motomachi-Chukagai Station — no change, about 35–40 minutes on the faster trains. Exit 1 is a minute from Chinatown.",
    insider: "Notice that Chinatown's streets run at an angle to the blocks of Kannai around it — the district kept the layout of the old reclaimed land it was built on. The gates are named for the directions: Choyomon on the east (the side of the rising sun), Enpeimon on the west, Suzakumon on the south and Genbumon on the north. The main street is the busiest; the side lanes and Kanteibyo-dori hold the older family restaurants that locals go to.",
    season: "Chinese New Year (late January or February) brings lion dances and firecrackers to the streets.",
    shops: [
      shop('Seifuro', '清風楼', 'food', 'https://tabelog.com/kanagawa/A1401/A140105/14000501/', 'Old Cantonese restaurant on Kanteibyo-dori, open since 1945 and known for small, dense shumai and its fried rice; locals buy the shumai boxed to take home.'),
      shop('Kikuya', '喜久家洋菓子舗 元町本店', 'sweets', 'https://tabelog.com/kanagawa/A1401/A140105/14002810/', 'Motomachi cake shop since 1924, whose rum balls are a classic Yokohama gift. Closed Mondays.')
    ]
  }, {
    name: '横浜中華街・元町', hours: '街はいつでも · 店はおもに昼〜夜',
    history: "横浜の開港後、1796年に埋め立てられた横浜新田の土地に中国の商人たちが住み、約0.2平方kmに500軒以上の店が集まる日本最大の中華街になりました。関羽を祀る関帝廟は1986年に焼失して再建され、海の女神を祀る媽祖廟は2006年に完成しました。隣の元町は、山手に住む外国人のための商店街として発展しました。",
    highlights: ['色あざやかな関帝廟と媽祖廟', '街を囲む10基の牌楼（門）', '老舗の肉まんや焼売', '山手の下に延びる元町商店街'],
    tip: "渋谷から東急東横線がみなとみらい線に直通し、乗り換えなしで元町・中華街駅へ。速い列車で約35〜40分です。1番出口から中華街まで徒歩1分です。",
    insider: "中華街の道は、まわりの関内の街区に対して斜めに走っています。もとの埋立地の区画をそのまま残しているためです。門は方角ごとに名前があり、東が朝陽門、西が延平門、南が朱雀門、北が玄武門です。人であふれるのは大通りで、地元の人が通う老舗は脇の路地や関帝廟通りに多くあります。",
    season: "春節（1月下旬〜2月ごろ）には獅子舞や爆竹で街がにぎわいます。",
    shopNotes: ["1945年から関帝廟通りにある広東料理の老舗。小ぶりで肉の詰まった焼売と焼きめしで知られ、地元の人は焼売を折詰で買って帰ります。", "1924年創業の元町の洋菓子店。ラムボールは横浜みやげの定番です。月曜定休。"]
  });

  trip({
    id: 'tky_yok_yamate', local: true, name: 'Yamate (the Bluff) Western Houses', ja: '山手西洋館', gq: '港の見える丘公園', area: 'Yamate',
    cats: ['culture', 'view'], lat: 35.4392, lng: 139.6556, dur: 90, time: 'any', cost: 'Free', who: ['couple', 'budget', 'solo'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Yokohama_Igirisukan.jpg/960px-Yokohama_Igirisukan.jpg', 'https://commons.wikimedia.org/wiki/File:Yokohama_Igirisukan.jpg', 'Kakidai', 'CC BY-SA 4.0'),
    hours: 'Houses open in the daytime, free · closing days vary by house',
    history: "The hill above Motomachi, called the Bluff by its foreign residents, was where merchants and diplomats lived after the port opened. Seven Western-style houses are now open free of charge, including the British House Yokohama (1937, the British consul-general's residence), Yamate 111 (1926, a Spanish-style house by J. H. Morgan) and the Diplomat's House (1910), which was moved here from Shibuya.",
    highlights: ["Harbour View Park and the British House", 'Spanish-style Yamate 111 with a café downstairs', "The Diplomat's House, an Important Cultural Property", 'Quiet residential lanes between the houses'],
    tip: "Walk up from Motomachi-Chukagai Station (Minatomirai Line) to Harbour View Park, then follow the houses west along the ridge and come down into Motomachi.",
    insider: "By the entrance of the British House, look for a relief of a crown and 'GR VI 1937' — the mark of George VI, in whose reign it was built. The Diplomat's House, built in 1910 for the diplomat Uchida Sadatsuchi in Shibuya, was given to Yokohama by his grandchild and rebuilt here in 1997. Most visitors stop at the viewpoint; the houses themselves are free and often almost empty.",
    season: "In December each house is decorated for Christmas in the style of a different country ('Christmas Around the World').",
    shops: [
      shop('Enoki-tei', 'えの木てい 本店', 'cafe', 'https://tabelog.com/kanagawa/A1401/A140105/14000096/', 'Café in a 1927 Western house on the Bluff, running since 1979, with cakes and a garden terrace. Cash only.')
    ]
  }, {
    name: '山手西洋館', hours: '各館日中に開館・入館無料 · 休館日は館ごとに異なります',
    history: "元町の上の丘は、開港後に外国人の商人や外交官が住んだ場所で、彼らは「ブラフ（崖）」と呼びました。今は7つの西洋館が無料で公開されています。英国総領事公邸だった横浜市イギリス館（1937年）、J.H.モーガン設計のスパニッシュスタイルの山手111番館（1926年）、渋谷から移された外交官の家（1910年）などです。",
    highlights: ['港の見える丘公園とイギリス館', '地下にカフェのあるスパニッシュスタイルの山手111番館', '重要文化財の外交官の家', '館と館をつなぐ静かな住宅街の坂道'],
    tip: "みなとみらい線の元町・中華街駅から港の見える丘公園へ上り、尾根沿いに西へ館をめぐって元町へ下りる道順がおすすめです。",
    insider: "イギリス館の玄関の左には、王冠と「GR Ⅵ 1937」のレリーフがあります。ジョージ6世の治世に建てられた印です。外交官の家は1910年に外交官・内田定槌の家として渋谷に建てられ、孫にあたる方から横浜市に寄贈されて1997年にここへ移築されました。多くの人は展望台で引き返しますが、館の中は無料で、ほとんど人がいないこともよくあります。",
    season: "12月は各館が国ごとのクリスマスの飾りつけをする「世界のクリスマス」が開かれます。",
    shopNotes: ["1927年築の山手の西洋館で1979年から営むカフェ。ケーキと庭のテラス席が楽しめます。現金のみ。"]
  });

  trip({
    id: 'tky_yok_noge', local: true, name: 'Noge Drinking Streets', ja: '野毛の飲み屋街', gq: '野毛小路', area: 'Noge',
    cats: ['night', 'food'], lat: 35.4484, lng: 139.6303, dur: 120, time: 'evening', cost: '¥¥', who: ['solo', 'budget'], late: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Noge-street-night.JPG/960px-Noge-street-night.JPG', 'https://commons.wikimedia.org/wiki/File:Noge-street-night.JPG', 'Loadambala 2001', 'CC BY-SA 3.0'),
    hours: 'Bars mostly from late afternoon to late evening; some open at midday',
    history: "After the war, Noge, next to Sakuragicho Station, was an area of black markets and food stalls that drew people looking for work and food. It grew into Yokohama's biggest drinking district, with about 600 bars and restaurants packed into small streets. Misora Hibari is said to have made her real debut at the Yokohama Kokusai Gekijo theatre that once stood here.",
    highlights: ['Tiny bars and standing counters in narrow lanes', 'Old-style eateries open since the post-war years', 'Nogeyama Park and zoo on the hill above', 'Five minutes from the Minatomirai waterfront'],
    tip: "Get off at JR Sakuragicho or Keikyu Hinodecho. Come after a day in Minatomirai or Chinatown — Noge is where Yokohama people go for an evening drink. Many bars are small, so go in twos rather than big groups.",
    insider: "Across the station from the towers of Minatomirai, Noge feels like a different city: many bars are tiny, with a handful of seats, and prices are low. Order like a regular — at the standing bar Fukuda Fry you choose between a 'spicy' garlic sauce and a 'normal' one for your skewers. Every spring since 1986 the Noge Daidogei festival fills these streets with street performers.",
    season: "The Noge Daidogei street-performance festival is held in spring (April).",
    shops: [
      shop('Daiichitei', '第一亭', 'food', 'https://tabelog.com/kanagawa/A1401/A140102/14004194/', 'Taiwanese-style eatery open since 1959, near Hinodecho, famous among regulars for patan — garlicky noodles that began as an off-menu staff meal — and for offal dishes. Closed Mondays and Tuesdays.'),
      shop('Fukuda Fry', '福田フライ', 'bar', 'https://tabelog.com/kanagawa/A1401/A140102/14003445/', 'Standing bar since 1948 frying skewers to order, with a fiery garlic-and-chilli sauce. Closed Mondays and holidays; photos are not welcome.')
    ]
  }, {
    name: '野毛の飲み屋街', hours: '店はおもに夕方〜夜、昼から開く店も',
    history: "戦後、桜木町駅のそばの野毛は闇市と屋台が並び、仕事や食べものを求める人が集まる町でした。やがて約600軒の飲食店が細い路地に集まる、横浜最大の飲み屋街になりました。かつてここにあった横浜国際劇場は、美空ひばりが本格デビューを果たした場所とされています。",
    highlights: ['細い路地の小さなバーや立ち飲み', '戦後から続く昔ながらの食堂', '丘の上の野毛山公園と動物園', 'みなとみらいの水辺から歩いて5分'],
    tip: "JR桜木町駅か京急日ノ出町駅で降ります。みなとみらいや中華街を歩いたあとの夜に。野毛は横浜の人が飲みに来る町です。小さな店が多いので大人数より2人くらいで。",
    insider: "駅をはさんでみなとみらいの高層ビルの反対側にある野毛は、まるで別の町です。数席だけの小さな店が多く、値段も安めです。立ち飲みの福田フライでは、串に「辛いの」か「普通」のソースを選ぶのが常連流。毎年春には1986年から続く「野毛大道芸」で、通りが大道芸人でいっぱいになります。",
    season: "春（4月）に大道芸のお祭り「野毛大道芸」が開かれます。",
    shopNotes: ["1959年からある日ノ出町近くの台湾料理の店。まかないから生まれたにんにくの効いた麺「パタン」と、もつ料理で常連に知られます。月・火曜定休。", "1948年創業の揚げ物の立ち飲み。注文ごとに串を揚げ、にんにくと唐辛子の「辛いの」ソースが名物です。月曜・祝日定休、撮影は控えましょう。"]
  });

  trip({
    id: 'tky_yok_sankeien', name: 'Sankeien Garden', ja: '三溪園', gq: '三溪園', area: 'Honmoku',
    cats: ['nature', 'culture', 'temple'], lat: 35.4169, lng: 139.6589, dur: 120, time: 'morning', cost: '¥', who: ['couple', 'easy', 'solo'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Sangkaien_Garden.jpg/960px-Sangkaien_Garden.jpg', 'https://commons.wikimedia.org/wiki/File:Sangkaien_Garden.jpg', 'Arisdp', 'CC BY-SA 3.0'),
    hours: 'Daytime (admission charged) · check the official site for special early openings',
    history: "Sankeien was created by Hara Tomitaro (Sankei), a silk merchant and tea master, who opened it to the public in 1906. Over 17.5 hectares of hills and ponds he gathered 17 historic buildings from Kyoto, Kamakura and elsewhere; ten of them (twelve buildings) are Important Cultural Properties. The three-storey pagoda on the hill was built in 1457 at Tomyo-ji temple in Kyoto and moved here in 1914.",
    highlights: ['The 1457 pagoda above the large pond', 'Rinshunkaku, a 1649 villa of the Kishu Tokugawa family', 'Choshukaku, built in 1623 at Nijo Castle', 'Tea houses and farmhouses along the paths'],
    tip: "From Yokohama Station (east exit) take city bus 8 or 168 to Sankeien-iriguchi, about 40 minutes, then walk about 5 minutes; from Sakuragicho, bus 8 takes about 28 minutes. On weekends and holidays there is also a direct bus from Yokohama Station.",
    insider: "Most visitors circle the big pond and leave, but the finest buildings are in the inner garden: Rinshunkaku, the Kishu Tokugawa villa with Kano-school paintings on its sliding doors, and Choshukaku, a small pavilion first built in 1623 at Nijo Castle in Kyoto on Tokugawa Iemitsu's order. Climb the path to the pagoda for a view over the garden toward the sea.",
    season: "In late July to early August the garden opens early on some days for lotus viewing — the flowers are best around 7–9 a.m.",
    shops: [
      shop('Taishunken', '待春軒', 'food', 'https://tabelog.com/kanagawa/A1401/A140106/14004909/', "Restaurant inside the garden serving Sankei-soba, thin noodles with a soy-simmered topping of bamboo shoot, mushroom and pork, from a recipe credited to Hara Sankei. Closed Wednesdays.")
    ]
  }, {
    name: '三溪園', hours: '日中に開園（有料） · 早朝開園などの特別な日は公式サイトで確認',
    history: "三溪園は、生糸の商人で茶人の原富太郎（三溪）がつくり、1906年に一般に公開した庭園です。17.5haの丘と池に、京都や鎌倉などから17棟の歴史的建造物を移し、そのうち10件12棟が重要文化財です。丘の上の三重塔は、1457年に京都の燈明寺に建てられ、1914年にここへ移されたものです。",
    highlights: ['大池の上にそびえる1457年の三重塔', '紀州徳川家の別荘だった臨春閣（1649年）', '二条城に建てられた聴秋閣（1623年）', '園路沿いの茶室や古民家'],
    tip: "横浜駅東口から市営バス8系統か168系統で「三溪園入口」まで約40分、徒歩約5分。桜木町駅からは8系統で約28分です。土日祝は横浜駅から直行バスもあります。",
    insider: "多くの人は大池をひと回りして帰りますが、見ごたえのある建物は内苑にあります。狩野派の襖絵が残る紀州徳川家の別荘・臨春閣と、1623年に徳川家光の命で京都の二条城に建てられた小さな楼閣・聴秋閣です。三重塔への坂道を上ると、庭園越しに海の方角を見渡せます。",
    season: "7月下旬〜8月上旬は一部の日に早朝開園し、ハスの花は朝7〜9時ごろが見頃です。",
    shopNotes: ["園内の食事処。原三溪が考案したと伝わる「三溪麺」は、細いうどんに筍・椎茸・豚肉を醤油で煮た具をのせた一品です。水曜定休。"]
  });

  // ---------- Kawagoe ----------
  trip({
    id: 'tky_kwg_kurazukuri', name: 'Kawagoe Kurazukuri Street & Toki no Kane', ja: '川越 蔵造りの町並み・時の鐘', gq: '時の鐘 川越', area: 'Kawagoe',
    cats: ['culture', 'food'], lat: 35.9235, lng: 139.4833, dur: 90, time: 'any', cost: 'Free', who: ['kids', 'couple', 'budget'],
    photo: P('https://upload.wikimedia.org/wikipedia/commons/b/b6/KawagoeTowerCommons.jpg', 'https://commons.wikimedia.org/wiki/File:KawagoeTowerCommons.jpg', 'Fg2', 'Public domain'),
    hours: 'Street always open · shops mostly 10:00 to late afternoon',
    history: "On 17 March 1893 a great fire destroyed about 1,300 of Kawagoe's roughly 3,300 houses. A few clay-walled kura (storehouse-style) shops survived, so the merchants rebuilt in the same fire-resistant style, creating the street of black kura shops seen today. The Toki no Kane bell tower was first built by the lord Sakai Tadakatsu in the 1620s–40s; the present 16 m tower, the fourth, went up in 1894, the year after the fire.",
    highlights: ['Black-plastered kura shopfronts along Ichibangai', 'The three-tier Toki no Kane bell tower', 'The Osawa House of 1792, which survived the fire', 'Sweet-potato snacks and old confectioners'],
    tip: "From Ikebukuro, the Tobu Tojo Line reaches Kawagoe in about 30 minutes; from Kawagoe Station it is a long walk or a short bus ride north to the old town. Come on a weekday morning if you can — weekend afternoons are very crowded.",
    insider: "The bell still rings four times a day, at 6:00, 12:00, 15:00 and 18:00, and its sound is one of the 100 Soundscapes of Japan. Walk through the base of the tower: behind it is the small Yakushi shrine, visited by locals praying for healthy eyes. On the main street, look for the Osawa House, built in 1792 — one of the kura that survived the 1893 fire and showed the town how to rebuild.",
    season: "The Kawagoe Festival, listed by UNESCO, fills the street with huge floats on the third Sunday of October and the day before.",
    shops: [
      shop('Kameya Honten', '亀屋 本店', 'sweets', 'https://tabelog.com/saitama/A1103/A110303/11027752/', 'Confectioner founded in 1783 and once purveyor to the Kawagoe domain; its main shop is on the old street. Open every day except New Year\'s Day.'),
      shop('Ogagiku', '小川菊', 'food', 'https://tabelog.com/saitama/A1103/A110303/11000040/', 'Eel restaurant founded in 1807, a few minutes from the kura street and one of Kawagoe\'s best-known eel houses. Expect a queue at lunch; closed Thursdays.')
    ]
  }, {
    name: '川越 蔵造りの町並み・時の鐘', hours: '通りはいつでも · 店はおもに10時〜夕方',
    history: "1893年3月17日の大火で、川越の約3300戸のうち約1300戸が焼けました。焼け残ったのが土蔵造りの店だったため、商人たちは燃えにくい蔵造りで建て直し、今の黒い蔵の町並みができました。時の鐘は寛永年間に藩主・酒井忠勝が建てたのが始まりで、今の高さ16mの鐘楼は4代目。大火の翌年、1894年に再建されたものです。",
    highlights: ['一番街に並ぶ黒漆喰の蔵造りの店', '三層の鐘楼「時の鐘」', '大火で焼け残った1792年の大沢家住宅', 'さつまいものお菓子と老舗の菓子店'],
    tip: "池袋から東武東上線で川越駅まで約30分。旧市街は駅から北へ歩くと遠いので、バスも便利です。週末の午後はとても混むので、できれば平日の午前に。",
    insider: "鐘は今も1日4回、6時・12時・15時・18時に鳴り、「日本の音風景100選」に選ばれています。鐘楼の下をくぐると小さな薬師神社があり、地元の人が目の健康を祈りに訪れます。通りでは1792年築の大沢家住宅を探してみてください。1893年の大火で焼け残り、町が蔵造りで建て直すきっかけになった建物の一つです。",
    season: "10月の第3日曜日とその前日は、ユネスコ無形文化遺産の「川越まつり」で、大きな山車が通りを埋めます。",
    shopNotes: ["1783年創業、旧川越藩御用達の和菓子店。本店は蔵の通りにあります。元日以外は営業しています。", "1807年創業のうなぎ店。蔵の町並みから数分です。川越を代表するうなぎの老舗の一つです。昼は行列ができ、木曜定休です。"]
  });

  trip({
    id: 'tky_kwg_kashiya', name: 'Kashiya Yokocho (Candy Alley)', ja: '菓子屋横丁', gq: '菓子屋横丁', area: 'Kawagoe',
    cats: ['food', 'culture'], lat: 35.9251, lng: 139.4808, dur: 45, time: 'any', cost: '¥', who: ['kids', 'budget', 'easy'],
    photo: P('https://upload.wikimedia.org/wikipedia/commons/b/b8/Kashiya_yokocho.jpg', 'https://commons.wikimedia.org/wiki/File:Kashiya_yokocho.jpg', 'dailytransit', 'CC BY-SA 2.0'),
    hours: 'Shops mostly 10:00 to late afternoon',
    history: "The lane is said to have begun in 1796, when Suzuki Tozaemon started making plain, Edo-style sweets here. After the 1923 Kanto earthquake, when Tokyo could not make enough sweets, Kawagoe supplied them, and by the early Showa era more than 70 shops lined the lane. About twenty remain, selling dagashi (cheap old-style sweets), candy and sweet-potato snacks.",
    highlights: ['Old-fashioned candy and dagashi shops', 'Very long fu-gashi (wheat-gluten sticks)', 'Sweet-potato doughnuts and buns', 'Cobbled lane with low wooden shopfronts'],
    tip: "It is a short walk north-west of the kura street. Bring small change — many shops are cash only.",
    insider: "The lane was chosen by the Ministry of the Environment as one of Japan's 100 Fragrant Landscapes — follow your nose to the shops roasting and frying sweets. Kawagoe is famous for sweet potatoes, so look past the candy for imo (sweet potato) doughnuts and buns, best eaten warm straight from the steamer.",
    shops: [
      shop('Matsuriku Seika', '松陸製菓', 'sweets', 'https://tabelog.com/saitama/A1103/A110303/11024414/', 'Old sweet maker in the lane, known for its very long fu-gashi and other simple Kawagoe sweets. Closed Mondays.'),
      shop('Inabaya Honpo', '稲葉屋本舗', 'sweets', 'https://tabelog.com/saitama/A1103/A110303/11014049/', 'Small confectioner a few steps from the lane, loved for sweet-potato doughnuts and steamed purple-potato buns. Cash only.')
    ]
  }, {
    name: '菓子屋横丁', hours: '店はおもに10時〜夕方',
    history: "1796年に鈴木藤左衛門が、江戸っ子好みの気取らない菓子を作り始めたのが始まりとされます。1923年の関東大震災で東京の菓子づくりが追いつかなくなると川越が代わりに菓子を送り、昭和初期には70軒以上の店が並びました。今も20軒ほどが駄菓子や飴、さつまいものお菓子を売っています。",
    highlights: ['昔ながらの飴や駄菓子の店', 'とても長い麩菓子', 'いもどうなつやおまんじゅう', '石畳と低い木造の店構え'],
    tip: "蔵造りの通りから北西へ少し歩いたところです。現金だけの店が多いので小銭を用意しましょう。",
    insider: "菓子屋横丁は環境省の「かおり風景100選」に選ばれています。お菓子を焼いたり揚げたりする香りをたどって歩いてみてください。川越はさつまいもの町なので、飴だけでなく、蒸したての芋のどうなつやおまんじゅうを温かいうちに。",
    shopNotes: ["横丁の老舗の菓子店。とても長い麩菓子など、素朴な川越の菓子で知られます。月曜定休。", "横丁のすぐそばの小さな菓子店。いもどうなつと、蒸した紫芋まんじゅうが人気です。現金のみ。"]
  });

  trip({
    id: 'tky_kwg_kitain', name: 'Kita-in Temple & the 500 Rakan', ja: '喜多院・五百羅漢', gq: '喜多院', area: 'Kawagoe',
    cats: ['temple', 'culture'], lat: 35.9175, lng: 139.4890, dur: 60, time: 'morning', cost: '¥', who: ['solo', 'couple'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Kawagoe_Kitain_temple_main_hall.jpg/960px-Kawagoe_Kitain_temple_main_hall.jpg', 'https://commons.wikimedia.org/wiki/File:Kawagoe_Kitain_temple_main_hall.jpg', 'Twilight2640 at Japanese Wikipedia', 'CC BY-SA 3.0'),
    hours: 'Grounds open in the daytime · the halls and the rakan garden with admission',
    history: "Kita-in is said to have been founded in 830 by the monk Ennin. In 1599 Tenkai, adviser to the first three Tokugawa shoguns, became its abbot and gave it its present name. After a fire in 1638 destroyed most of the temple, the third shogun Iemitsu had parts of the palace at Edo Castle moved here. These rooms are among the few remains of Edo Castle's palace buildings.",
    highlights: ["Rooms from Edo Castle, including the room where Iemitsu is said to have been born", "Kasuga-no-Tsubone's dressing room", '538 stone rakan (disciples of the Buddha)', 'The quiet garden behind the guest hall'],
    tip: "It is about 15 minutes' walk south-east of the kura street, so start or end your Kawagoe day here. The Seibu Shinjuku Line's Hon-Kawagoe Station is the closest station.",
    insider: "The 538 rakan statues were carved over about 50 years, from 1782 to 1825, and no two faces are alike — they laugh, weep, argue and whisper. Local legend says that if you stroke their heads at night, one will always be warm, and its face will look like your late parent. Inside, the guest hall from Edo Castle still holds the room where Tokugawa Iemitsu is said to have been born.",
    season: "On 3 January the Daruma market fills the grounds with stalls selling daruma dolls.",
    shops: [
      shop('Azumaya', '東屋', 'food', 'https://tabelog.com/saitama/A1103/A110303/11003094/', "Eel restaurant founded in 1868, in an old house between Kita-in and Naritasan; booking is recommended because the eel is limited. Closed Thursdays.")
    ]
  }, {
    name: '喜多院・五百羅漢', hours: '境内は日中 · 本堂・客殿と五百羅漢は有料',
    history: "喜多院は830年に円仁（慈覚大師）が開いたと伝わります。1599年、徳川家康・秀忠・家光に仕えた天海が住職となり、今の名に改めました。1638年の大火でほとんどの堂が焼けると、3代将軍家光は江戸城の御殿の一部をここへ移しました。江戸城の御殿の面影を今に伝える建物です。",
    highlights: ['家光誕生の間など江戸城から移された部屋', '春日局化粧の間', '538体の石の五百羅漢', '客殿の裏の静かな庭'],
    tip: "蔵造りの通りから南東へ歩いて15分ほど。川越の一日の始まりか終わりにどうぞ。最寄りは西武新宿線の本川越駅です。",
    insider: "538体の羅漢は1782年から1825年まで約50年をかけて彫られ、同じ顔は一つもありません。笑う、泣く、言い争う、ひそひそ話すなど表情はさまざまです。夜中にそっと頭をなでると一つだけ必ず温かいものがあり、それが亡くなった親の顔に似ているという言い伝えがあります。客殿には、徳川家光が生まれたとされる「誕生の間」が残っています。",
    season: "1月3日は「だるま市」で、境内にだるまの露店が並びます。",
    shopNotes: ["1868年創業のうなぎ店。喜多院と成田山のあいだの古民家にあります。うなぎの数に限りがあるので予約がおすすめ。木曜定休。"]
  });

  trip({
    id: 'tky_kwg_hikawa', name: 'Kawagoe Hikawa Shrine', ja: '川越氷川神社', gq: '川越氷川神社', area: 'Kawagoe',
    cats: ['temple', 'culture'], lat: 35.9275, lng: 139.4885, dur: 45, time: 'morning', cost: 'Free', who: ['couple', 'budget', 'easy'], early: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Kawagoe_Hikawa_Shrine%2C_Kawagoe_City%3B_December_2019_%2801%29.jpg/960px-Kawagoe_Hikawa_Shrine%2C_Kawagoe_City%3B_December_2019_%2801%29.jpg', 'https://commons.wikimedia.org/wiki/File:Kawagoe_Hikawa_Shrine,_Kawagoe_City;_December_2019_(01).jpg', 'wongwt', 'CC BY-SA 2.0'),
    hours: 'Grounds always open · shrine office in the daytime',
    history: "Shrine tradition dates Hikawa Shrine to 541. It enshrines five deities including two married couples, so it is visited above all for luck in love and marriage. The main hall, built in 1849, is covered in fine Edo-style wood carvings and was the first shrine building in Japan designated an Important Cultural Property. The shrine's autumn festival is the Kawagoe Festival.",
    highlights: ['The great wooden torii of 1991', 'Carvings around the main hall', 'The tunnel of wooden ema prayer plaques', "'Fishing' for sea-bream fortunes (tai-mikuji)"],
    tip: "The shrine is about a 10-minute walk north-east of the kura street. Combine it with the old town on foot rather than going back to the station.",
    insider: "Walk round to the back of the main hall to see its carvings — the detailed Edo-style panels are what made it a cultural property, yet most visitors only look at the front. Every morning from 8 a.m. the shrine gives out 20 small 'en-musubi-dama' — pebbles from its grounds wrapped in hemp net and purified by a priest — free, first come first served; locals queue early.",
    season: "From July to September more than 2,000 Edo wind chimes hang in the grounds for the En-musubi Furin festival; the Kawagoe Festival is in mid-October.",
    shops: [
      shop('Sato Dango', '佐藤だんご店', 'sweets', 'https://tabelog.com/saitama/A1103/A110303/11021979/', 'Tiny shop near the shrine grilling soy-glazed rice dumplings over charcoal. Open only Friday to Sunday, 10:00–14:00, until sold out.')
    ]
  }, {
    name: '川越氷川神社', hours: '境内はいつでも · 社務所は日中',
    history: "社伝では541年の創建とされます。2組の夫婦神を含む5柱の神を祀るため、縁結びの神社として親しまれています。1849年に建てられた本殿は江戸彫りの精巧な彫刻で覆われ、神社建築として日本で初めて重要文化財に指定されたとされます。秋の例祭が「川越まつり」です。",
    highlights: ['1991年に建てられた木造の大鳥居', '本殿をめぐる彫刻', '絵馬のトンネル', '鯛を「釣る」鯛みくじ'],
    tip: "蔵造りの通りから北東へ歩いて10分ほど。駅へ戻らず、旧市街と歩いてつなぐのがおすすめです。",
    insider: "本殿の裏側に回って彫刻を見てください。重要文化財に指定された理由は江戸彫りの細かな彫刻にありますが、多くの人は正面しか見ません。毎朝8時から、境内の小石を麻の網で包み神職がお祓いした「縁結び玉」が先着20体、無料で授けられます。地元の人は早くから並びます。",
    season: "7〜9月は2000個以上の江戸風鈴が境内に吊るされる「縁むすび風鈴」。10月中旬は川越まつりです。",
    shopNotes: ["神社の近くの小さな店。醤油だんごを炭火で焼いています。金〜日曜の10〜14時だけ、売り切れ次第終了です。"]
  });

  // ---------- Plans (group: 'daytrip') ----------
  window.PLANS.push(
    { id: 'tky_dt_kamakura', region: R, group: 'daytrip', icon: '🏯', tags: ['temple', 'culture'], start: 8, stops: ['tky_kam_kitakamakura', 'tky_kam_hachimangu', 'tky_kam_daibutsu', 'tky_kam_koshigoe'] },
    { id: 'tky_dt_yokohama', region: R, group: 'daytrip', icon: '⚓', tags: ['culture', 'food'], start: 9, stops: ['tky_yok_sankeien', 'tky_yok_yamate', 'tky_yok_chinatown', 'tky_yok_noge'] },
    { id: 'tky_dt_kawagoe', region: R, group: 'daytrip', icon: '🔔', tags: ['culture', 'food'], start: 9, stops: ['tky_kwg_kitain', 'tky_kwg_kurazukuri', 'tky_kwg_kashiya', 'tky_kwg_hikawa'] }
  );
  Object.assign(TE.plans, {
    tky_dt_kamakura: { title: 'Day trip: Kamakura', desc: "Take the JR Yokosuka Line from Tokyo Station (about an hour, no change) and get off one stop early at Kita-Kamakura for Zen temples in the morning. Walk down to Tsurugaoka Hachimangu, take the Enoden to the Great Buddha and Hase-dera, then ride along the sea to Koshigoe for shirasu." },
    tky_dt_yokohama: { title: 'Day trip: Yokohama', desc: "A garden morning at Sankeien (bus from Sakuragicho), the free Western houses on the Bluff, dinner in Chinatown, and a last drink in the small bars of Noge. From Shibuya the Tokyu Toyoko Line runs straight through to Motomachi-Chukagai." },
    tky_dt_kawagoe: { title: 'Day trip: Kawagoe', desc: "About 30 minutes from Ikebukuro on the Tobu Tojo Line. Start at Kita-in and its 500 rakan, walk the black kura street under the bell tower, snack your way through Candy Alley, and finish at Hikawa Shrine. Weekday mornings are calmest." }
  });
  Object.assign(TJ.plans, {
    tky_dt_kamakura: { title: '日帰り：鎌倉', desc: "東京駅からJR横須賀線で約1時間、乗り換えなし。一つ手前の北鎌倉で降りて、朝は禅寺へ。歩いて鶴岡八幡宮に参り、江ノ電で大仏と長谷寺へ。最後は海沿いを走って腰越でしらすを。" },
    tky_dt_yokohama: { title: '日帰り：横浜', desc: "朝は三溪園の庭園（桜木町からバス）、昼は山手の無料の西洋館、夕食は中華街、締めは野毛の小さな飲み屋で一杯。渋谷から東急東横線で元町・中華街まで乗り換えなしで行けます。" },
    tky_dt_kawagoe: { title: '日帰り：川越', desc: "池袋から東武東上線で約30分。喜多院の五百羅漢から始めて、時の鐘のある蔵造りの通りを歩き、菓子屋横丁で食べ歩き、氷川神社で締めくくります。平日の午前がいちばん落ち着いています。" }
  });

  Object.assign(TJ.areas, {
    Kamakura: '鎌倉', 'Kita-Kamakura': '北鎌倉', Hase: '長谷', Koshigoe: '腰越',
    'Yokohama Chinatown': '横浜中華街', Yamate: '山手', Noge: '野毛', Honmoku: '本牧', Kawagoe: '川越'
  });
})();
