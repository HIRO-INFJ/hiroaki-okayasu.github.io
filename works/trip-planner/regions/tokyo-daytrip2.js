// Tokyo day trips (2) — Nikko and Hakone. Loaded after tokyo.js and tokyo-daytrip1.js; merges into their globals.
// Facts checked 2026-12-12: Japanese Wikipedia articles for each place, Tobu / Tochigi Prefecture (bus times) /
// Kanagawa Prefecture (Owakudani access, updated 2026-05-27) / Hakone Navi / Amazake-chaya official pages,
// shops on their Tabelog or official pages (open, no closure notice, founding year and closing days from the page).
// Photos: Wikimedia Commons. Coordinates: Wikipedia / OpenStreetMap.
(function () {
  const R = 'tokyo';
  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TE = window.REGION_TEXT.en, TJ = window.REGION_TEXT.ja;

  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  const trip = (en, ja) => { window.SPOTS.push(Object.assign({ region: R, daytrip: true }, en)); TJ.spots[en.id] = ja; };

  // ---------- Nikko ----------
  trip({
    id: 'tky_nik_toshogu', name: 'Nikko Toshogu Shrine', ja: '日光東照宮', gq: '日光東照宮', area: 'Nikko',
    cats: ['temple', 'culture'], lat: 36.7581, lng: 139.5990, dur: 120, time: 'morning', cost: '¥¥', who: ['couple', 'kids'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Nikko_Toshogu_Yomeimon_Gate_2024.jpg/960px-Nikko_Toshogu_Yomeimon_Gate_2024.jpg', 'https://commons.wikimedia.org/wiki/File:Nikko_Toshogu_Yomeimon_Gate_2024.jpg', 'Jpatokal', 'CC BY-SA 4.0'),
    hours: 'About 9:00–17:00 (to 16:00 November–March), last entry 30 minutes before closing — check the official site',
    history: "In 1617 the second shogun Hidetada had the remains of his father Tokugawa Ieyasu moved here and enshrined him as a god. Most of what you see comes from the great rebuilding ordered by the third shogun Iemitsu, finished in 1636 — the Yomeimon gate among it. Together with Futarasan Shrine and Rinno-ji temple next door, it is part of the World Heritage site 'Shrines and Temples of Nikko'.",
    highlights: ['Yomeimon, the gate covered in hundreds of carvings', 'The monkey panels on the sacred stable', 'The Sleeping Cat on the way to the inner shrine', "Ieyasu's bronze tomb pagoda at the top of the stone steps"],
    tip: "From Asakusa, the Tobu limited express to Tobu-Nikko takes about 2 hours; then a Tobu bus of about 10 minutes to Nishi-sando. Take one of the first trains and arrive at opening time — tour groups fill the courtyards by late morning.",
    insider: "The famous 'see no evil, hear no evil, speak no evil' monkeys are just one of eight panels on the sacred stable, which together tell the life of a monkey from childhood to parenthood — follow them in order. Yomeimon, nicknamed the gate you could gaze at until sunset, has one of its twelve pillars carved with the pattern upside down: a 'pillar against evil', left imperfect on purpose because a finished building was believed to start falling apart. Walk round the back of the Sleeping Cat panel to find sparrows in bamboo — often read as a picture of peace: the cat sleeps, so the sparrows are safe. And look up under the roof of the upper storehouse for the 'imagined elephants', carved by someone who had never seen one.",
    season: "The trees of the Nikko shrines usually turn in early to late November, later than up at Lake Chuzenji.",
    shops: [
      shop('Meiji no Yakata', '明治の館', 'food', 'https://tabelog.com/tochigi/A0903/A090301/9000107/', "Western-style restaurant opened in 1977 in a stone villa built in the Meiji era for the American trader F. W. Horn, a registered cultural property a few minutes' walk from the shrines. Known for omelette rice and its cheesecake; no regular closing day.")
    ]
  }, {
    name: '日光東照宮', hours: 'およそ9:00〜17:00（11〜3月は16:00まで）、受付は閉門30分前まで。公式サイトで確認を',
    history: "1617年、2代将軍秀忠が父・徳川家康の遺骸をこの地に移し、神として祀りました。いま目にする社殿の多くは、3代将軍家光が命じた「寛永の大造替」で1636年に完成したもので、陽明門もその一つです。隣の二荒山神社・輪王寺とともに、世界遺産「日光の社寺」を構成しています。",
    highlights: ['数えきれない彫刻で埋めつくされた陽明門', '神厩舎の猿の彫刻', '奥宮へ向かう途中の眠り猫', '石段の上の家康の墓所・奥社宝塔'],
    tip: "浅草から東武の特急で東武日光まで約2時間、そこから東武バスで西参道まで約10分です。始発に近い電車で行き、開門の時間に着くのがおすすめ。昼前には団体客で境内が埋まります。",
    insider: "「見ざる・言わざる・聞かざる」は、神厩舎に8面並ぶ猿の彫刻のうちの1面にすぎません。8面で猿の一生（子ども時代から親になるまで）を描いているので、順番に見てみてください。一日中見ていても飽きないことから「日暮御門」と呼ばれる陽明門には、12本の柱のうち1本だけ文様が逆さに彫られた「魔除けの逆柱」があります。完成したものは崩れ始めるとして、わざと未完成にしたと伝わります。眠り猫の裏側には竹と雀の彫刻があり、猫が眠っているから雀も安心していられる、という見方があります。上神庫の屋根下の「想像の象」は、象を見たことのない人が描いた姿です。",
    season: "日光山内の紅葉は例年11月上旬〜下旬ごろ。中禅寺湖より遅れて色づきます。",
    shopNotes: ["社寺から歩いてすぐ、明治時代にアメリカの貿易商F.W.ホーンの別荘として建てられた石造りの洋館（登録有形文化財）で、1977年に開いた洋食レストラン。オムレツライスとチーズケーキが名物で、定休日はありません。"]
  });

  trip({
    id: 'tky_nik_shinkyo', name: 'Shinkyo Bridge', ja: '神橋', gq: '神橋', area: 'Nikko',
    cats: ['view', 'culture'], lat: 36.7534, lng: 139.6040, dur: 30, time: 'any', cost: '¥', who: ['couple', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Shinkyo_%28Nikko%29_-2.JPG/960px-Shinkyo_%28Nikko%29_-2.JPG', 'https://commons.wikimedia.org/wiki/File:Shinkyo_(Nikko)_-2.JPG', 'Saigen Jiro', 'CC0'),
    hours: 'Crossing the bridge is open in the daytime for a small fee (check the official site) · free to view from the road bridge',
    history: "The red bridge over the Daiya River belongs to Futarasan Shrine. Legend says that in 766 the monk Shodo, who opened Nikko as a holy mountain, could not cross the rapids until the god Jinja-o threw down a red and a blue snake and covered them with sedge — hence its old name, the Sedge Snake Bridge. The present bridge was built in 1904–1907 after a flood washed the old one away in 1902, and is an Important Cultural Property. For centuries only priests and shogun processions could use it; ordinary visitors have been allowed on since 1973.",
    highlights: ['The lacquered arch over the green river', 'The view from the parallel road bridge', 'The legend of the two snakes', 'The start of the walk up to the shrines'],
    tip: "It stands where the main street from the stations reaches the shrines — about 10 minutes by Tobu bus from Tobu-Nikko. Photograph it from the busy road bridge next to it; the angle is best there.",
    insider: "If you pay to walk on it, you cannot carry on to the far bank — you walk to the middle and come back the way you came. Look at how it is built: wooden beams are set deep into the rock of both banks and angled out over the water, with their ends resting on stone piers. Among bridges listed as Important Cultural Properties, this method is found only here. Before 1636 it was a true cantilever bridge, held up only by beams pushed out from the banks.",
    shops: [
      shop('Ebisuya', '恵比寿家', 'food', 'https://tabelog.com/tochigi/A0903/A090301/9002407/', 'Yuba (tofu skin) restaurant on the main street near the bridge, serving small set courses of Nikko yuba in a tatami room — try the deep-fried yuba with yuzu miso. Lunch only; closed Tuesdays.')
    ]
  }, {
    name: '神橋', hours: '橋を渡るのは日中・有料（公式サイトで確認を）· 隣の道路橋からの見物は無料',
    history: "大谷川に架かる朱塗りの橋で、二荒山神社に属しています。766年、日光を開いた勝道上人が急流を渡れずにいると、深沙大王が赤と青の2匹の蛇を投げ、その上に山菅が生えて橋になったと伝わります。「山菅の蛇橋」とも呼ばれるのはこのためです。いまの橋は、1902年の洪水で流されたあと1904〜1907年に架け直されたもので、重要文化財です。長く神事と将軍の社参にしか使われず、一般の人が渡れるようになったのは1973年からです。",
    highlights: ['緑の川に映える朱塗りのアーチ', '並んで架かる道路橋からの眺め', '2匹の蛇の伝説', '社寺へ向かう参道の入口'],
    tip: "駅からの大通りが社寺に突き当たる所にあり、東武日光駅から東武バスで約10分。写真は隣の道路橋から撮るのがいちばんです。",
    insider: "お金を払って渡っても、向こう岸へは抜けられません。橋の中ほどまで進んで、来た道を戻ります。橋のつくりにも注目を。両岸の岩に木の梁を深く差し込んで斜めに張り出し、その先を石の橋脚で支えています。重要文化財の橋でこの方法を使っているのはここだけです。1636年より前は、岸から張り出した桔木だけで支える「刎橋」でした。",
    shopNotes: ["神橋近くの大通り沿いにある湯波（ゆば）料理の店。畳の座敷で、日光ゆばの小さなコースを味わえます。揚巻ゆばの柚子みそ田楽をぜひ。昼のみ、火曜定休。"]
  });

  trip({
    id: 'tky_nik_kanman', name: 'Kanmangafuchi Abyss & the Bake-jizo', ja: '憾満ヶ淵・並び地蔵', gq: '憾満ヶ淵', area: 'Nikko', local: true,
    cats: ['nature', 'temple'], lat: 36.7490, lng: 139.5883, dur: 45, time: 'any', cost: 'Free', who: ['solo', 'couple', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Jizo_alley%2C_Kanmangafuchi_abyss%2C_Nikko_%282483536474%29.jpg/960px-Jizo_alley%2C_Kanmangafuchi_abyss%2C_Nikko_%282483536474%29.jpg', 'https://commons.wikimedia.org/wiki/File:Jizo_alley,_Kanmangafuchi_abyss,_Nikko_(2483536474).jpg', 'KimonBerlin', 'CC BY-SA 2.0'),
    hours: 'Riverside path open at all times (best in daylight)',
    history: "A short gorge on the Daiya River, cut by the water into lava that flowed from Mt. Nantai. The roar of the rapids was said to sound like the chanting of a Fudo Myoo mantra, so the place was named after its last word, kanman. The monk Kokai founded Jiun-ji temple here in 1654, and disciples of Tenkai — the priest behind Toshogu — set a long row of stone jizo along the path in memory of Nikko's monks.",
    highlights: ['About 70 moss-covered jizo in red caps', 'Rapids running over black lava', 'The small Jiun-ji temple', 'A quiet walk 20 minutes from the shrine crowds'],
    tip: "Walk upstream along the Daiya River from Shinkyo and cross the Kanman Bridge, or take the Tobu bus to Sogo-kaikan-mae and walk 15–20 minutes. Combine it with the shrines on the same morning.",
    insider: "The jizo are nicknamed Bake-jizo, the 'ghost jizo', because people say the number never comes out the same twice when you count them. There were once about a hundred; the 1902 flood swept some away, including the large 'parent' jizo at the head of the row — its head was later found in the riverbed and is kept at Joko-ji temple in town. Opposite the Reihikaku pavilion, a Sanskrit 'kanman' is cut into the rock across the river; legend says the great monk Kukai threw his brush to write it, though it was in fact carved from the calligraphy of a Nikko abbot. It is shallow and hard to spot — look for it from the pavilion.",
    season: "Fresh green in May and June, and red maples over the dark water in autumn.",
    shops: [
      shop('Nikko Coffee Goyoutei-dori', '日光珈琲 御用邸通', 'cafe', 'https://tabelog.com/tochigi/A0903/A090301/9013679/', 'Café in an old house on the road towards the Tamozawa villa, with a small courtyard; known for its black curry and, in summer, shaved ice made with natural ice. Closed Mondays.'),
      shop('Watahan', '綿半 本店', 'sweets', 'https://tabelog.com/tochigi/A0903/A090301/9012703/', 'Yokan (sweet bean jelly) maker founded in 1787. Its bite-sized shio-yokan wrapped in bamboo leaf is a classic Nikko souvenir. Closed Wednesdays.')
    ]
  }, {
    name: '憾満ヶ淵・並び地蔵', hours: '川沿いの道はいつでも（明るいうちがおすすめ）',
    history: "男体山から流れ出た溶岩を、大谷川の流れが削ってできた短い渓谷です。水音が不動明王の真言を唱える声に聞こえることから、真言の終わりの語「カンマン」を取って名づけられました。1654年に晃海が慈雲寺を建て、東照宮を築いた天海の弟子たちが、日光山の僧たちを供養するため道沿いに石の地蔵を並べました。",
    highlights: ['赤い帽子をかぶった苔むす約70体の地蔵', '黒い溶岩の上を走る急流', '小さな慈雲寺', '社寺の人混みから徒歩20分ほどの静かな道'],
    tip: "神橋から大谷川沿いに上流へ歩き、含満橋を渡ります。東武バスなら総合会館前で降りて徒歩15〜20分。社寺と同じ午前中に組み合わせるのがおすすめです。",
    insider: "地蔵は「化け地蔵」とも呼ばれます。何度数えても数が合わない、と言われるからです。かつては約100体ありましたが、1902年の洪水で列の先頭の「親地蔵」を含む一部が流されました。親地蔵の頭はのちに川底で見つかり、町の浄光寺に「御首」として安置されています。霊庇閣の対岸の岩には梵字「カンマン」が刻まれています。弘法大師が筆を投げて書いたという言い伝えがありますが、実際は日光山の高僧の書を晃海が刻ませたものです。彫りが浅く見つけにくいので、霊庇閣から探してみてください。",
    season: "5〜6月の新緑と、秋に暗い水面に映る紅葉がきれいです。",
    shopNotes: ["田母沢御用邸へ向かう通りの古民家カフェ。中庭を眺めながら、黒カレーや、夏は天然氷のかき氷を。月曜定休。", "1787年創業の羊羹の店。竹皮に包んだ一口の塩羊羹は日光の定番のおみやげです。水曜定休。"]
  });

  trip({
    id: 'tky_nik_kegon', name: 'Kegon Falls & Lake Chuzenji', ja: '華厳の滝・中禅寺湖', gq: '華厳滝', area: 'Oku-Nikko',
    cats: ['nature', 'view'], lat: 36.7379, lng: 139.5020, dur: 120, time: 'morning', cost: '¥', who: ['couple', 'kids'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Kegon_Taki.jpg/960px-Kegon_Taki.jpg', 'https://commons.wikimedia.org/wiki/File:Kegon_Taki.jpg', 'Jordy Meow', 'CC BY-SA 3.0'),
    hours: 'Lakeside open at all times · falls elevator to the lower viewing platform in the daytime (paid; check the official site)',
    history: "Lake Chuzenji was formed when material from the eruptions of Mt. Nantai dammed a valley. Its only outflow drops 97 m over a cliff as Kegon Falls, counted among Japan's three great waterfalls. From the Meiji era foreign diplomats built summer villas on the lakeshore, and Nikko became an international summer resort.",
    highlights: ['The 97 m fall seen from the lower platform', 'The twelve small falls seeping from the cliff', 'Mt. Nantai above the lake', 'Former embassy villas on the shore'],
    tip: "From Tobu-Nikko Station the Tobu bus to Chuzenji Onsen takes about 40 minutes up the one-way Irohazaka roads, and much longer in autumn traffic. Go up here first thing, then come down to the shrines in the afternoon.",
    insider: "Take the paid elevator down to the lower platform: from the top you only see the water leaving the lake, but from below you see the whole drop and the 'twelve falls' — thin streams of lake water seeping out of the cliff halfway down, which never run dry. The fall has not always been here: erosion of the fragile rock has moved it back, and it once stood about 800 m further downstream. Along the south-east shore, the former Italian and British embassy villas are now small memorial parks open from about April to November — a calm place to sit on the water.",
    season: "Leaves turn around the falls and lake in early to late October, weeks before Tokyo. The embassy villa parks close in winter.",
    shops: [
      shop('Teuchi Soba Katsura', '手打ちそば かつら', 'food', 'https://tabelog.com/tochigi/A0903/A090301/9008795/', 'Hand-made soba shop by Lake Chuzenji with a view over the water — known for soba-gaki (buckwheat dumpling) sets and salt-grilled himemasu, the lake’s own trout. Lunch only.')
    ]
  }, {
    name: '華厳の滝・中禅寺湖', hours: '湖畔はいつでも · 滝つぼ近くの観瀑台へのエレベーターは日中・有料（公式サイトで確認を）',
    history: "中禅寺湖は、男体山の噴出物が谷をせき止めてできた湖です。湖から流れ出る唯一の川が97mの崖を落ちるのが華厳の滝で、日本三名瀑の一つに数えられます。明治時代からは各国の外交官が湖畔に別荘を建て、日光は国際的な避暑地になりました。",
    highlights: ['下の観瀑台から見る落差97mの滝', '崖の途中からしみ出す十二滝', '湖の上にそびえる男体山', '湖畔に残る大使館の別荘'],
    tip: "東武日光駅から東武バスで、上りと下りが別の道になったいろは坂を通って中禅寺温泉まで約40分。秋は渋滞でずっと長くかかります。朝いちばんにこちらへ上がり、午後に社寺へ下りるのがおすすめです。",
    insider: "有料のエレベーターで下の観瀑台へ。上からは湖から流れ出る水しか見えませんが、下からは落差のすべてと、崖の途中から湖の水がしみ出す「十二滝」が見えます。十二滝は一年中涸れません。滝はずっと同じ場所にあったわけではなく、もろい岩が削られて後退してきたもので、昔は約800m下流にあったといいます。湖の南東岸のイタリア大使館・英国大使館の別荘は記念公園になっていて、だいたい4〜11月に開いています。湖を眺めて静かに過ごせる場所です。",
    season: "滝と湖のまわりの紅葉は例年10月上旬〜下旬で、東京より数週間早く色づきます。大使館別荘記念公園は冬は休園です。",
    shopNotes: ["中禅寺湖を見渡せる手打ちそばの店。そばがきのセットと、湖でとれるヒメマスの塩焼きで知られます。昼のみ。"]
  });

  // ---------- Hakone ----------
  trip({
    id: 'tky_hak_yumoto', name: 'Hakone-Yumoto Onsen Town', ja: '箱根湯本の温泉街', gq: '箱根湯本駅', area: 'Hakone-Yumoto',
    cats: ['food', 'culture'], lat: 35.2333, lng: 139.1035, dur: 90, time: 'any', cost: '¥', who: ['couple', 'easy'], late: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/HakoneOnsenStreet01.JPG/960px-HakoneOnsenStreet01.JPG', 'https://commons.wikimedia.org/wiki/File:HakoneOnsenStreet01.JPG', 'Kounoichi', 'CC BY-SA 3.0'),
    hours: 'Shops roughly 9:00–17:00; day-use baths vary (check each one)',
    history: "The hot spring here is said to have been opened in 738. Yumoto is the largest of the 'Seven Springs of Hakone' and grew in the Edo period as the first stop where travellers on the Tokaido road climbed into the mountains. Today it is the gateway to Hakone: the Odakyu line from Shinjuku ends here and the mountain railway begins.",
    highlights: ['The shopping street by the station', 'Day-use hot spring baths', 'Old soba and sweet shops', "Soun-ji, the Hojo clan's family temple"],
    tip: "From Shinjuku, the Odakyu Romancecar to Hakone-Yumoto takes about 1 hour 20–30 minutes. Leave Yumoto for the end of the day: soak in a day-use bath and buy sweets before the train home.",
    insider: "Most visitors never leave the street by the station. Walk a short way uphill to Soun-ji, the temple founded — by tradition in 1521 — on the wishes of Hojo Soun, whose clan ruled the Kanto from nearby Odawara. The graves of all five generations of the Hojo stand in its grounds, and in 1590, during the siege of Odawara, Toyotomi Hideyoshi briefly made his headquarters here.",
    shops: [
      shop('Hatsuhana', 'はつ花 本店', 'food', 'https://tabelog.com/kanagawa/A1410/A141001/14002450/', 'Soba house open since 1934, famous for noodles made with no water at all — only buckwheat, wild yam (jinenjo) and egg. Queues at lunchtime; closed Wednesdays.'),
      shop('Chimoto', 'ちもと 駅前通り店', 'sweets', 'https://tabelog.com/kanagawa/A1410/A141001/14011112/', 'Long-established wagashi shop on the station street, known for yu-mochi — soft rice cake with chopped yokan and a hint of yuzu, wrapped in bamboo leaf. Open daily except New Year’s Day and a few days a year.')
    ]
  }, {
    name: '箱根湯本の温泉街', hours: '店はだいたい9:00〜17:00、日帰り温泉は施設ごとに異なる（各施設で確認を）',
    history: "湯本の温泉は738年に開かれたと伝わります。「箱根七湯」でいちばん大きな温泉場で、江戸時代には東海道の旅人が山へ入る最初の宿場として栄えました。いまは箱根の玄関口で、新宿からの小田急線がここで終わり、登山電車が始まります。",
    highlights: ['駅前の商店街', '日帰り温泉', '老舗のそば屋と和菓子屋', '北条氏の菩提寺・早雲寺'],
    tip: "新宿から小田急ロマンスカーで箱根湯本まで約1時間20〜30分。湯本は一日の最後に回し、日帰り温泉につかって、帰りの電車の前におみやげの和菓子を買うのがおすすめです。",
    insider: "ほとんどの人は駅前の通りから先へ行きません。坂を少し上ると早雲寺があります。小田原を拠点に関東を治めた北条早雲の遺言で、1521年に建てられたと伝わる寺です。境内には北条五代の墓が並び、1590年の小田原攻めでは豊臣秀吉が一時ここに本陣を置きました。",
    shopNotes: ["1934年創業のそば屋。水を一切使わず、そば粉・自然薯・卵だけで打つそばが名物です。昼は行列。水曜定休。", "駅前通りの老舗の和菓子屋。刻んだ羊羹を入れて柚子が香るやわらかな餅を竹皮で包んだ「湯もち」で知られます。元日と年に数日の休みのほかは毎日営業。"]
  });

  trip({
    id: 'tky_hak_tozan', name: 'Hakone Tozan Railway & Gora', ja: '箱根登山鉄道と強羅', gq: '強羅駅', area: 'Gora',
    cats: ['experience', 'view'], lat: 35.2507, lng: 139.0482, dur: 90, time: 'morning', cost: '¥', who: ['kids', 'couple', 'easy'], early: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Tozan_2001_Hydrangea.jpg/960px-Tozan_2001_Hydrangea.jpg', 'https://commons.wikimedia.org/wiki/File:Tozan_2001_Hydrangea.jpg', 'Cassiopeia sweet', 'Public domain'),
    hours: 'Trains from early morning to evening (check the timetable)',
    history: "The mountain railway from Hakone-Yumoto to Gora opened in 1919. To climb the steep valley it uses three switchbacks, where the train stops and reverses direction, and gradients of up to 80 per mille — the steepest on any ordinary adhesion railway in Japan. Typhoon Hagibis badly damaged the line in October 2019; it fully reopened in July 2020.",
    highlights: ['Three switchbacks where the driver changes ends', 'The high iron bridge over the Hayakawa valley', 'Hydrangeas along the tracks in early summer', 'Gora, the hilltop resort at the end of the line'],
    tip: "From Gora, the cable car and the ropeway continue up to Owakudani — the classic Hakone loop. Ride early in the day before the trains fill with day-trippers.",
    insider: "Watch at Ohiradai and the two signal stops: the driver and conductor swap ends of the train and you set off the other way, zig-zagging up the mountain. Soon after leaving Yumoto the train crosses the Hayakawa Bridge, about 43 m above the valley; its steel truss was taken from the Tokaido Main Line's bridge over the Tenryu River and reused here in 1917. The more than 10,000 hydrangeas along the line were first planted to hold the slopes in place.",
    season: "From mid-June to mid-July the hydrangeas bloom along the tracks and the trains are nicknamed 'hydrangea trains'.",
    shops: [
      shop('Tamura Ginkatsu-tei', '田むら銀かつ亭 本店', 'food', 'https://tabelog.com/kanagawa/A1410/A141001/14001492/', 'Restaurant near Gora Station open since 1973, famous for tofu katsu-ni: tofu layered with minced pork, fried and simmered with egg in a hot pot. Expect a queue; closed Wednesdays.')
    ]
  }, {
    name: '箱根登山鉄道と強羅', hours: '早朝から夜まで運行（時刻表で確認を）',
    history: "箱根湯本〜強羅の登山電車は1919年に開業しました。急な谷を上るため、列車が止まって向きを変える「スイッチバック」を3か所に設け、最大80パーミルの勾配を上ります。普通の鉄道（粘着式）としては日本一の急勾配です。2019年10月の台風19号で大きな被害を受け、2020年7月に全線で運転を再開しました。",
    highlights: ['運転士と車掌が入れ替わる3か所のスイッチバック', '早川の谷に架かる高い鉄橋', '初夏の線路沿いのあじさい', '終点・強羅の高原の町'],
    tip: "強羅からはケーブルカーとロープウェイで大涌谷へ上れます。箱根の定番の周遊ルートです。日帰り客で混む前、朝のうちに乗るのがおすすめです。",
    insider: "大平台駅と2つの信号場では、運転士と車掌が列車の前後を入れ替え、反対向きに走り出して山をジグザグに上っていきます。湯本を出てすぐに渡る早川橋梁（出山の鉄橋）は谷底から約43m。その鉄骨は、東海道本線の天竜川の橋で使われていたものを譲り受け、1917年にここに架けたものです。線路沿いの1万株を超えるあじさいは、もとは斜面の土が崩れないように植えられました。",
    season: "6月中旬〜7月中旬は線路沿いにあじさいが咲き、「あじさい電車」と呼ばれます。",
    shopNotes: ["強羅駅近く、1973年創業の店。豆腐に豚ひき肉をはさんで揚げ、土鍋で卵とじにした「豆腐かつ煮」が名物です。行列覚悟で。水曜定休。"]
  });

  trip({
    id: 'tky_hak_owakudani', name: 'Owakudani', ja: '大涌谷', gq: '大涌谷', area: 'Owakudani',
    cats: ['nature', 'view'], lat: 35.2442, lng: 139.0199, dur: 60, time: 'morning', cost: '¥', who: ['kids', 'couple'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Fumaroles_in_%C5%8Cwakudani_2.jpg/960px-Fumaroles_in_%C5%8Cwakudani_2.jpg', 'https://commons.wikimedia.org/wiki/File:Fumaroles_in_%C5%8Cwakudani_2.jpg', 'Christophe95', 'CC BY-SA 4.0'),
    hours: 'Reached by the Hakone Ropeway in the daytime; the road up is open 9:00–17:00 · nature trail by advance online booking only',
    history: "A steaming volcanic valley on the slopes of the Hakone volcano, formed about 3,100 years ago when a steam explosion brought down part of the mountain. In the Edo period it was called Jigoku-dani, 'Hell Valley'; it was renamed Owakudani, 'Great Boiling Valley', for the visit of Emperor Meiji in 1873. After volcanic activity rose in 2015 the area was closed for a time, and parts of it are still a restricted zone.",
    highlights: ['Yellow-white slopes hissing with steam', 'The ropeway ride over the valley', 'Kuro-tamago, eggs boiled black in the hot springs', 'Mt. Fuji on clear days'],
    tip: "Ride the ropeway from Sounzan (above Gora) and continue on it down to Lake Ashi. People with asthma, heart or breathing problems, or a pacemaker are asked not to visit because of the volcanic gas.",
    insider: "The steam is not just for show: since the 1930s it has been used to make hot spring water, which is piped to inns in Gora and Sengokuhara that have no spring of their own — so the bath you sit in later may well have come from here. To get close to the vents, book the guided walk on the nature trail online in advance (there is a cooperation fee of 800 yen); most visitors only see the valley from the ropeway station. The black eggs are said to add seven years to your life for each one you eat.",
    season: "Clear, dry winter mornings give the best chance of seeing Mt. Fuji.",
  }, {
    name: '大涌谷', hours: '箱根ロープウェイで日中に。県道は9:00〜17:00に通行可 · 自然研究路はWEBの事前予約制',
    history: "箱根火山の中腹で噴気を上げる谷です。約3100年前、水蒸気爆発で山が崩れてできました。江戸時代は「地獄谷」「大地獄」と呼ばれ、1873年の明治天皇の行幸に合わせて「大涌谷」と改められました。2015年に火山活動が高まって一時立ち入りが規制され、いまも一部は警戒区域です。",
    highlights: ['噴気が音を立てる黄白色の斜面', '谷の上を渡るロープウェイ', '温泉でゆでて黒くなった「黒たまご」', '晴れた日の富士山'],
    tip: "強羅の上の早雲山からロープウェイで上り、そのまま芦ノ湖へ下りるのが定番です。ぜんそく・気管支・呼吸器・心臓の病気のある人やペースメーカーを使っている人は、火山ガスの危険があるため観光を控えるよう案内されています。",
    insider: "この噴気は見るだけのものではありません。1930年代から噴気を使って温泉を造り、自前の源泉のない強羅や仙石原の宿に送っています。あとでつかる宿のお湯も、ここから来ているかもしれません。噴気のすぐそばまで行くには、自然研究路の引率入場をWEBで事前予約します（協力金800円）。多くの人はロープウェイの駅から谷を眺めるだけで帰ります。黒たまごは「1個食べると7年寿命が延びる」と言われています。",
    season: "空気の澄んだ冬の朝は、富士山が見える可能性がいちばん高い時期です。"
  });

  trip({
    id: 'tky_hak_jinja', name: 'Hakone Shrine & Lake Ashi', ja: '箱根神社・芦ノ湖', gq: '箱根神社', area: 'Moto-Hakone',
    cats: ['temple', 'view', 'nature'], lat: 35.2048, lng: 139.0254, dur: 75, time: 'any', cost: 'Free', who: ['couple', 'budget', 'kids'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Lake_torii_%40_Hakone_Shrine_%2813776519615%29.jpg/960px-Lake_torii_%40_Hakone_Shrine_%2813776519615%29.jpg', 'https://commons.wikimedia.org/wiki/File:Lake_torii_@_Hakone_Shrine_(13776519615).jpg', 'Guilhem Vellut from Annecy, France', 'CC BY 2.0'),
    hours: 'Shrine grounds open daily; offices and treasure hall in the daytime (check the official site)',
    history: "By tradition the monk Mangan rebuilt the shrine on this lakeshore in 757. When Minamoto no Yoritomo fled after losing the battle of Ishibashiyama in 1180, the shrine's priests helped him, and it was honoured by the warrior clans of the Kanto from then on. The red 'Torii of Peace' standing in the lake was built in 1952 to mark the San Francisco Peace Treaty and the investiture of the then Crown Prince.",
    highlights: ['The torii standing in Lake Ashi', 'The cedar-lined stone steps to the main hall', 'Kuzuryu Shrine, the nine-headed dragon god of the lake', 'Sightseeing boats from Togendai'],
    tip: "The queue for a photo at the lake torii can be long — come early or late. Sightseeing boats cross the lake from Togendai, the ropeway's lower station, to Moto-Hakone.",
    insider: "Look up at the plaque on the Torii of Peace: the characters for 'peace' were written by Prime Minister Yoshida Shigeru. The Kuzuryu shrine beside the main hall is only the 'new' branch — the original stands in the forest at Hakone-en on the lakeshore, where a monthly festival is held on the 13th and the lake festival on 31 July. The shrine's inner sanctuary, Hakone Motomiya, sits on top of Mt. Komagatake above the lake.",
    shops: [
      shop('Fukasei Soba', '深生そば', 'food', 'https://tabelog.com/kanagawa/A1410/A141001/14003762/', 'Hand-made soba shop a short walk from the Moto-Hakone boat pier — seiro and tempura seiro, with Hakone wild-yam soba in winter. Lunch only.')
    ]
  }, {
    name: '箱根神社・芦ノ湖', hours: '境内は毎日参拝可。社務所・宝物殿は日中（公式サイトで確認を）',
    history: "757年、万巻上人がこの湖畔に社を再興したと伝わります。1180年、石橋山の戦いに敗れて逃れた源頼朝を神社の別当が助け、以後、関東の武家から厚く信仰されました。湖に立つ朱色の「平和の鳥居」は、サンフランシスコ講和条約の締結と当時の皇太子の立太子礼を記念して1952年に建てられたものです。",
    highlights: ['芦ノ湖に立つ鳥居', '杉木立の中の石段と社殿', '湖の守り神・九頭龍神社', '桃源台からの遊覧船'],
    tip: "湖の鳥居の写真待ちの列は長くなりがち。朝早くか夕方に。遊覧船で、ロープウェイの終点・桃源台から元箱根へ渡れます。",
    insider: "平和の鳥居の扁額を見上げてみてください。「平和」の文字は吉田茂の筆です。拝殿の隣の九頭龍神社は「新宮」で、本宮は湖畔の箱根園にある九頭龍の森の中に立ち、毎月13日に月次祭、7月31日に湖水祭が行われます。神社の奥宮・箱根元宮は、湖を見下ろす駒ヶ岳の山頂にあります。",
    shopNotes: ["元箱根の船着き場から歩いてすぐの手打ちそばの店。せいろや天せいろ、冬は箱根産の自然薯そばも。昼のみ。"]
  });

  trip({
    id: 'tky_hak_kyukaido', name: 'Old Tokaido Stone Road & Amazake Chaya', ja: '旧街道の石畳と甘酒茶屋', gq: '甘酒茶屋', area: 'Hatajuku', local: true,
    cats: ['culture', 'nature', 'food'], lat: 35.2021, lng: 139.0488, dur: 120, time: 'any', cost: '¥', who: ['solo', 'couple', 'budget'], early: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Old_Tokaido_-04.jpg/960px-Old_Tokaido_-04.jpg', 'https://commons.wikimedia.org/wiki/File:Old_Tokaido_-04.jpg', 'Aimaimyi', 'CC BY-SA 3.0'),
    hours: 'Stone road open at all times (walk in daylight) · Amazake Chaya 7:00–17:30, open every day',
    history: "The old Tokaido highway between Edo and Kyoto crossed the Hakone mountains here. The muddy path was paved with stone by the shogunate in 1680, and long stretches of paving and cedar avenue survive as a national historic site. Teahouses stood along the climb for travellers and porters; Amazake Chaya, founded in the early Edo period and now run by the 13th generation, is the only one still in business.",
    highlights: ['Edo-period stone paving through the forest', 'Amazake and grilled chikara-mochi at the thatched teahouse', 'The rebuilt milestone mounds at Hatajuku', 'Hatajuku, birthplace of yosegi marquetry'],
    tip: "The Hakone Tozan bus from Hakone-Yumoto to the Amazake Chaya stop takes about 23 minutes. Wear shoes with grip — the stones are slippery when wet.",
    insider: "The teahouse's amazake is the old kind: made only from rice and koji, with no sugar and no alcohol — the sweetness comes from the rice itself. Down the road, the village of Hatajuku is where yosegi marquetry began, and the yosegi workshop Hamamatsuya says its geometric patterns are said to have been modelled on this very stone paving. Each 14 December the teahouse holds a festival linked to the tale of the 47 ronin, with free amazake in the early morning.",
    season: "Fresh green and cool shade in early summer; frost and fallen leaves make the stones slippery in late autumn and winter.",
    shops: [
      shop('Amazake Chaya', '甘酒茶屋', 'cafe', 'https://www.amasake-chaya.com/', 'Thatched teahouse on the old road, run by the same family for 13 generations: sugar-free rice amazake, hot or cold, and grilled chikara-mochi rice cakes. Open daily from 7:00.'),
      shop('Hamamatsuya', '浜松屋', 'shop', 'http://www.hamamatsuya.co.jp/', 'Yosegi marquetry workshop and shop in Hatajuku run by descendants of Ishikawa Nihei, credited with starting the craft; you can watch craftsmen at work upstairs.')
    ]
  }, {
    name: '旧街道の石畳と甘酒茶屋', hours: '石畳はいつでも（明るいうちに）· 甘酒茶屋は7:00〜17:30、年中無休',
    history: "江戸と京を結ぶ東海道は、ここで箱根の山を越えていました。ぬかるむ道に幕府が石を敷いたのは1680年。石畳と杉並木の残る区間は国の史跡です。上り下りの道沿いには旅人や人足のための茶屋が並び、江戸時代初期に開いて13代続く甘酒茶屋が、いまも営業を続ける唯一の店です。",
    highlights: ['森の中に続く江戸時代の石畳', '茅葺きの茶屋の甘酒と力餅', '畑宿に復元された一里塚', '寄木細工発祥の地・畑宿'],
    tip: "箱根湯本駅から箱根登山バスで「甘酒茶屋」バス停まで約23分。雨の日は石が滑るので、靴底のしっかりした靴で。",
    insider: "茶屋の甘酒は昔ながらの作り方で、米と麹だけ。砂糖もアルコールも入っておらず、甘さは米そのものから生まれます。道を下った畑宿は寄木細工が生まれた村で、工房の浜松屋によると、寄木の幾何学文様の原型はこの石畳だったと言われています。毎年12月14日には、赤穂浪士の物語にちなむ祭りがあり、朝は甘酒が無料でふるまわれます。",
    season: "初夏は新緑の木陰が涼しく、晩秋から冬は霜と落ち葉で石が滑りやすくなります。",
    shopNotes: ["旧街道沿いの茅葺きの茶屋。13代続く家が営み、砂糖を使わない米麹の甘酒（温・冷）と焼いた力餅が味わえます。年中無休で朝7時から。", "寄木細工を始めたとされる石川仁兵衛の子孫が営む畑宿の工房兼店。2階で職人の実演を見学できます。"]
  });

  // ---------- Plans ----------
  window.PLANS.push(
    { id: 'tky_dt_nikko', region: R, group: 'daytrip', icon: '⛩️', tags: ['temple', 'nature'], start: 7, stops: ['tky_nik_kegon', 'tky_nik_toshogu', 'tky_nik_kanman', 'tky_nik_shinkyo'] },
    { id: 'tky_dt_hakone', region: R, group: 'daytrip', icon: '♨️', tags: ['nature', 'view'], start: 7, stops: ['tky_hak_tozan', 'tky_hak_owakudani', 'tky_hak_jinja', 'tky_hak_kyukaido', 'tky_hak_yumoto'] }
  );
  Object.assign(TE.plans, {
    tky_dt_nikko: { title: 'Day trip to Nikko', desc: 'A long day, so take an early Tobu limited express from Asakusa (about 2 hours to Tobu-Nikko). Ride the bus up to Kegon Falls and Lake Chuzenji first (about 40 minutes), then come down to Toshogu, walk the jizo path at Kanmangafuchi and finish at the red Shinkyo bridge with yuba to eat.' },
    tky_dt_hakone: { title: 'Day trip to Hakone', desc: 'A long day, so take an early Odakyu Romancecar from Shinjuku (about 1 hour 20–30 minutes to Hakone-Yumoto). Zig-zag up the mountain railway to Gora, ride the ropeway over Owakudani, cross Lake Ashi to Hakone Shrine, walk the Edo stone road to Amazake Chaya, and end with a hot spring in Yumoto.' }
  });
  Object.assign(TJ.plans, {
    tky_dt_nikko: { title: '日光への日帰り旅', desc: '長い一日になるので、浅草から朝早い東武の特急で（東武日光まで約2時間）。まずバスで華厳の滝・中禅寺湖へ上がり（約40分）、下りてきて東照宮、憾満ヶ淵の地蔵の道を歩き、朱の神橋とゆば料理で締めくくります。' },
    tky_dt_hakone: { title: '箱根への日帰り旅', desc: '長い一日になるので、新宿から朝早いロマンスカーで（箱根湯本まで約1時間20〜30分）。登山電車でジグザグに強羅へ上り、ロープウェイで大涌谷を越え、芦ノ湖を渡って箱根神社へ。江戸の石畳を甘酒茶屋まで歩き、最後は湯本の温泉で。' }
  });
  Object.assign(TJ.areas, {
    Nikko: '日光', 'Oku-Nikko': '奥日光', 'Hakone-Yumoto': '箱根湯本', Gora: '強羅', Owakudani: '大涌谷',
    'Moto-Hakone': '元箱根', Hatajuku: '畑宿'
  });
})();
