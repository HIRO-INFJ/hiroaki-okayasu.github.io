// Tokyo — insider notes and local shops for the 39 base spots, local spots and plans.
// Facts checked 2026-12-11: shops on their Tabelog / official pages (open, no closure notice, founding year
// from the page), facts on Japanese / English Wikipedia and official pages. Photos: Wikimedia Commons.
(function () {
  const R = 'tokyo';
  window.REGIONS = window.REGIONS || {};
  window.REGIONS[R] = { id: R, icon: '🗼', center: [35.69, 139.74], zoom: 12, car: false,
    name: { en: 'Tokyo', ja: '東京' } };

  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TJ = window.REGION_TEXT.ja;

  const S = Object.fromEntries(window.SPOTS.map(s => [s.id, s]));
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  // en: { insider, season?, shops }   ja: { insider, season?, shopNotes }
  const add = (id, en, ja) => {
    Object.assign(S[id], en);
    TJ.spots[id] = Object.assign(TJ.spots[id] || {}, ja);
  };

  // ---------- Asakusa / Ueno / Yanaka ----------
  add('sensoji', {
    insider: "Walk round to the back of the Hozomon gate: two giant straw sandals hang there to scare off evil. They are woven by people from Murayama in Yamagata and replaced about every ten years. On the east side, the Nitenmon gate was built in 1618 and survived the 1945 air raids — a quiet way in from the Sumida River. West of Nakamise, off Denboin-dori, the small Chingodo hall enshrines a tanuki (raccoon dog), and the famous Denboin garden next to it is normally closed to the public.",
    season: "Sanja Matsuri at Asakusa Shrine (next to the main hall) fills the streets with portable shrines on the third weekend of May; the Hagoita-ichi battledore fair is held in mid-December.",
    shops: [
      shop('Umezono', '梅園 浅草本店', 'sweets', 'https://tabelog.com/tokyo/A1311/A131102/13003670/', 'Old-style Asakusa sweet shop known for awa-zenzai (millet cake in warm sweet bean paste) — where locals stop after visiting the temple.'),
      shop('Kamiya Bar', '神谷バー', 'bar', 'https://tabelog.com/tokyo/A1311/A131102/13003664/', 'Historic bar by Asakusa Station, famous for Denki Bran, its own brandy-based cocktail. Crowded with regulars from early afternoon.')
    ]
  }, {
    insider: "宝蔵門の裏側に回ると、魔除けの大きなわらじが吊られています。山形県村山市の人たちが作って奉納しているもので、およそ10年ごとに新しくなります。本堂の東にある二天門は1618年の建物で、1945年の空襲でも焼け残りました。隅田川側からの静かな入口です。仲見世の西、伝法院通りから入る小さな鎮護堂にはタヌキが祀られています。隣の伝法院の庭園はふだんは非公開です。",
    season: "5月第3週末は浅草神社（本堂の隣）の三社祭で、町じゅうを神輿が練り歩きます。12月中旬には羽子板市が開かれます。",
    shopNotes: ["あわぜんざいで知られる浅草の甘味処。お参りのあとに地元の人が立ち寄る店です。", "浅草駅前の老舗バー。名物はブランデーベースの「電気ブラン」。昼過ぎから常連でにぎわいます。"]
  });

  add('kimono', {
    insider: "In kimono, skip the busiest lane and walk the streets north of the main hall, which locals call Kannon-ura (behind Kannon) — quieter blocks with old restaurants. West of Nakamise, Denboin-dori keeps Edo-style shopfronts that make a calmer photo backdrop. Kimono have no pockets and sleeves catch on things, so leave big bags at the rental shop.",
    shops: [
      shop('Yoshikami', 'ヨシカミ 浅草店', 'food', 'https://tabelog.com/tokyo/A1311/A131102/13003654/', 'Lively Western-style (yoshoku) diner with an open counter kitchen — beef stew, omurice and hayashi rice, the food of old downtown Tokyo.'),
      shop('Fruit Parlor Goto', 'フルーツパーラーゴトー', 'cafe', 'https://tabelog.com/tokyo/A1311/A131102/13095672/', 'Small fruit parlour run by a fruit shop, known for seasonal fruit parfaits — a calm break from the crowds.')
    ]
  }, {
    insider: "着物で歩くなら、混んだ仲見世より本堂の北側、地元で「観音裏」と呼ばれる一帯へ。古い料理屋が残る落ち着いた町並みです。仲見世の西の伝法院通りは江戸風の店構えが続き、人の少ない写真を撮りやすい場所です。着物には袂（たもと）があり物を引っかけやすいので、大きな荷物はレンタル店に預けましょう。",
    shopNotes: ["カウンター越しの厨房が見える洋食屋。ビーフシチュー、オムライス、ハヤシライスなど、下町の洋食を味わえます。", "果物屋が営む小さなフルーツパーラー。季節の果物のパフェで知られ、人混みから離れてひと休みできます。"]
  });

  add('skytree', {
    insider: "The tower's night lighting alternates between two patterns: Iki, a pale blue taken from the Sumida River, and Miyabi, an Edo purple. Most people only look up from the foot of the tower; for photos, walk along the Kitajukken River canal — from the Yanagishima footbridge the tower looks perfectly symmetrical. The Mukojima area to the north, by the Sumida River, keeps long-established sweet shops.",
    season: "Late March to early April, the cherry trees of Sumida Park line both banks of the river between Asakusa and Mukojima.",
    shops: [
      shop('Chomeiji Sakura-mochi', '長命寺 桜もち', 'sweets', 'https://tabelog.com/tokyo/A1312/A131203/13002949/', 'Riverside shop selling sakura-mochi wrapped in salted cherry leaves, a Mukojima speciality since the Edo period.'),
      shop('Kototoi Dango', '言問団子', 'sweets', 'https://tabelog.com/tokyo/A1312/A131203/13002945/', 'Three-colour dango (rice dumplings) by Kototoi Bridge — a classic stop on a Sumida River walk.')
    ]
  }, {
    insider: "夜のライティングは、隅田川の水色をイメージした「粋」と江戸紫の「雅」の2種類が日替わりで灯ります。足元から見上げるだけでなく、北十間川沿いを歩いてみましょう。柳島歩道橋からはタワーが左右対称に見えます。北の隅田川沿い・向島には、古くから続く甘味の店が残っています。",
    season: "3月下旬〜4月上旬は、浅草と向島のあいだの隅田公園で両岸に桜が咲きます。",
    shopNotes: ["塩漬けの桜の葉で包んだ桜もちの店。江戸時代からの向島名物です。", "言問橋のたもとにある三色の団子の店。隅田川さんぽの定番の寄り道です。"]
  });

  add('kappabashi', {
    insider: "The street takes its name from Kappaya Kihachi, a local man who spent his own money draining this marshy land in the early 1800s; legend says river kappa (water imps) secretly helped him dig at night. His grave is at Sogen-ji, nicknamed Kappa-dera, on Kappabashi Hon-dori, and kappa statues appear along the street. The south end is quieter, with specialist knife shops.",
    season: "Around 9 October — Tool Day (do-gu, read as 10-9) — the street holds its Kappabashi Dougu Matsuri with bargains in many shops.",
    shops: [
      shop('Pelican', 'パンのペリカン', 'shop', 'https://tabelog.com/tokyo/A1311/A131102/13003662/', 'Bakery that makes almost only two things — loaf bread and bread rolls. Locals reserve ahead because it often sells out.')
    ]
  }, {
    insider: "名前の由来の一つは、湿地だったこの土地の水はけを私財で整えた合羽屋喜八。河童が夜ごとに工事を手伝ったという言い伝えが残ります。喜八の墓は、かっぱ橋本通り沿いの曹源寺（通称かっぱ寺）にあり、通りのあちこちに河童の像があります。南の端のほうは人が少なく、包丁の専門店が並びます。",
    season: "10月9日の「道具の日」前後に「かっぱ橋道具まつり」が開かれ、多くの店で特価品が出ます。",
    shopNotes: ["ほぼ食パンとロールパンだけを焼くパン屋。売り切れることが多く、地元の人は予約して買いに来ます。"]
  });

  add('ueno', {
    insider: "Several Edo-period buildings survived in the park because they belonged to Kan'ei-ji temple: Kiyomizu Kannon-do (1631), built on the slope to look like Kyoto's Kiyomizu temple and facing Shinobazu Pond; the gold-leafed Toshogu shrine (1651); and the old five-storey pagoda (1639), which now stands inside Ueno Zoo. Most visitors walk straight past the Kannon-do's stage on their way to the museums.",
    season: "Cherry trees along the main path bloom in late March; in summer, Shinobazu Pond is covered with lotus leaves.",
    shops: [
      shop('Mihashi', 'みはし 上野本店', 'sweets', 'https://tabelog.com/tokyo/A1311/A131101/13003581/', 'Ueno anmitsu specialist by the park entrance — agar jelly, sweet beans and fruit, a Tokyo comfort dessert.'),
      shop('Kojo', '古城', 'cafe', 'https://tabelog.com/tokyo/A1311/A131101/13016742/', 'Basement kissaten opened in 1963, with chandeliers and stained glass — a time capsule of Showa-era coffee culture.')
    ]
  }, {
    insider: "公園の中には、寛永寺の建物だった江戸時代の建築がいくつも残っています。京都の清水寺にならって崖に建てられ、不忍池を見下ろす清水観音堂（1631年）、金箔の社殿の上野東照宮（1651年）、そして今は上野動物園の中に立つ旧寛永寺五重塔（1639年）。博物館へ急ぐ人の多くは、観音堂の舞台に気づかず通り過ぎます。",
    season: "3月下旬は園内の通りに桜が咲きます。夏の不忍池は一面のハスの葉で覆われます。",
    shopNotes: ["公園の入口近くにあるあんみつの専門店。寒天・豆・果物の、東京の定番の甘味です。", "1963年創業の地下の喫茶店。シャンデリアとステンドグラスの店内に、昭和の喫茶文化がそのまま残っています。"]
  });

  add('ameyoko', {
    insider: "The market runs under and beside the railway between Ueno and Okachimachi stations, and the side lanes are where the cheap standing bars and snack stalls are. In the last days of December the street is packed with Tokyo families buying crab, salmon roe and other food for the New Year — loud, crowded and very local.",
    season: "Around 28–31 December the year-end food shopping crowds are at their peak.",
    shops: [
      shop('Daitoryo Shiten', 'もつ焼き 大統領 支店', 'bar', 'https://tabelog.com/tokyo/A1311/A131101/13124105/', 'Ameyoko institution for motsu-yaki (grilled offal skewers) and stewed offal with a cold beer, open from daytime.'),
      shop('Niku no Oyama', '肉の大山', 'food', 'https://tabelog.com/tokyo/A1311/A131101/13016728/', 'Butcher with a standing counter outside — croquettes and menchi-katsu to eat on the spot.')
    ]
  }, {
    insider: "アメ横は上野駅と御徒町駅のあいだの高架下と脇に続く市場です。安い立ち飲みや屋台風の店は、脇の路地に集まっています。12月の最後の数日は、カニやイクラなど正月の食べものを買う東京の家族で埋まり、にぎやかで地元らしい光景が見られます。",
    season: "12月28〜31日ごろが年末の買い出しのピークです。",
    shopNotes: ["アメ横の名物店。もつ焼きと煮込みを昼から冷えたビールと。", "店先で揚げたてのコロッケやメンチカツを立って食べられる肉屋です。"]
  });

  add('yanaka', {
    insider: "Inside Yanaka Cemetery, halfway along the central path, is the empty site of Tennoji's five-storey pagoda — the model for Koda Rohan's novel The Five-Storied Pagoda, burned down in 1957. The grave of Tokugawa Yoshinobu, the last shogun, sits in a fenced plot beside the cemetery. Look out too for the huge Himalayan cedar of Yanaka, a much-loved local landmark.",
    season: "Late March to early April, the cemetery's central path becomes a tunnel of cherry blossom.",
    shops: [
      shop('Kayaba Coffee', 'カヤバ珈琲', 'cafe', 'https://tabelog.com/tokyo/A1311/A131104/13019585/', 'Corner kissaten in a 1930s wooden house; it closed in 2006 and reopened in 2009.'),
      shop('Isetatsu', 'いせ辰 谷中本店', 'shop', 'https://www.isetatsu.com/', 'Chiyogami (patterned paper) and toy-print publisher founded in 1864; hand-printed paper, fans and small gifts.')
    ]
  }, {
    insider: "谷中霊園の中央園路のなかほどには、幸田露伴の小説『五重塔』のモデルになった天王寺五重塔の跡があります（1957年に焼失）。霊園のそばには、最後の将軍・徳川慶喜の墓所もあります。大きな「谷中のヒマラヤ杉」も、町の人に親しまれている目印です。",
    season: "3月下旬〜4月上旬、霊園の中央園路は桜のトンネルになります。",
    shopNotes: ["1930年代の木造の家を使った角の喫茶店。2006年に一度閉じ、2009年に再開しました。", "1864年創業の江戸千代紙・おもちゃ絵の版元。手摺りの千代紙や扇子、小さな贈りものが買えます。"]
  });

  add('nezu', {
    insider: "The present buildings date from 1706, when the 5th shogun Tsunayoshi had them built after his heir Ienobu, born on this land, moved to Edo Castle; seven of them are Important Cultural Properties. Most visitors photograph the red torii tunnel of Otome Inari on the slope and miss the whole complex, a fine example of the gongen style with the halls joined under one roof. Mori Ogai and later Natsume Soseki both lived in the same house nearby.",
    season: "The Bunkyo Azalea Festival runs from early April to early May, when azaleas cover the slope called Tsutsuji-ga-oka.",
    shops: [
      shop('Imojin', '芋甚', 'sweets', 'https://tabelog.com/tokyo/A1311/A131106/13003559/', 'Neighbourhood sweet shop known for vanilla ice cream monaka and anmitsu; it closes two days a week in the cold months, so check before going.'),
      shop('Hantei', 'はん亭 根津本店', 'food', 'https://tabelog.com/tokyo/A1311/A131106/13003577/', 'Kushiage (deep-fried skewers) served one by one in a three-storey wooden building.')
    ]
  }, {
    insider: "いまの社殿は1706年のもの。この地で生まれた甲府藩主・綱豊（のちの6代将軍家宣）が将軍の跡継ぎとして江戸城に移る際、5代将軍綱吉が造営しました。7棟が重要文化財です。多くの人は乙女稲荷の千本鳥居だけを撮って帰りますが、本殿・幣殿・拝殿を一つにつないだ権現造の傑作として、社殿全体をゆっくり見てください。近くには、森鷗外が住み、のちに夏目漱石も住んだ家がありました。",
    season: "4月上旬〜5月上旬は「文京つつじまつり」。つつじが岡がツツジで埋まります。",
    shopNotes: ["バニラアイスもなかやあんみつで知られる町の甘味処。寒い時期は週2日休むので、出かける前に確認を。", "木造3階建ての建物で、串揚げを一本ずつ出してくれる店です。"]
  });

  add('akihabara', {
    insider: "Five minutes south, the old Manseibashi railway station has been turned into mAAch ecute, a row of shops and cafés inside the red-brick viaduct, with a glass deck right beside the Chuo Line trains. Up the hill to the north-west, Kanda Myojin has watched over Edo for centuries; it is the shrine of Akihabara's shops, and IT companies come here for business blessings. Under the tracks towards Okachimachi, 2k540 Aki-Oka Artisan gathers small craft workshops.",
    season: "The Kanda Matsuri, one of Edo's three great festivals, is held in mid-May in odd-numbered years.",
    shops: [
      shop('Kanda Matsuya', '神田まつや 本店', 'food', 'https://tabelog.com/tokyo/A1310/A131002/13000340/', 'Old soba house in Kanda Sudacho, where office workers drink sake with their noodles at lunchtime.'),
      shop('Takemura', '竹むら', 'sweets', 'https://tabelog.com/tokyo/A1310/A131002/13000342/', 'Wooden sweet shop next door to Matsuya, known for awa-zenzai and fried manju (agemanju).')
    ]
  }, {
    insider: "南へ5分、旧万世橋駅のレンガ高架は「マーチエキュート神田万世橋」として店とカフェに生まれ変わり、ガラス張りのデッキから中央線の電車がすぐそばに見えます。北西の坂の上の神田明神は江戸の総鎮守で、秋葉原の商売の神様。IT企業が商売繁盛を祈りに来ることでも知られます。御徒町方面の高架下「2k540 AKI-OKA ARTISAN」には、小さな工房が集まっています。",
    season: "江戸三大祭りの一つ・神田祭は、奇数年の5月中旬に行われます。",
    shopNotes: ["神田須田町の老舗そば屋。昼からそばと日本酒を楽しむ勤め人の姿が見られます。", "まつやの隣にある木造の甘味処。あわぜんざいと揚げまんじゅうで知られます。"]
  });

  add('ryogoku', {
    insider: "Before the first Kokugikan was built in 1909, Edo's sumo tournaments were held in the grounds of Eko-in temple, a few minutes south — sumo was held there from 1768. Right next to the Kokugikan, the Kyu-Yasuda Garden is a free stroll garden with a pond (closed only over New Year), almost always quiet.",
    season: "Tokyo tournaments are held in January, May and September; outside those months the streets are calm and the chanko restaurants easy to get into.",
    shops: [
      shop('Chanko Kawasaki', 'ちゃんこ 川﨑', 'food', 'https://tabelog.com/tokyo/A1312/A131201/13002979/', 'Long-running chanko-nabe (sumo wrestlers\' hot pot) restaurant in an old wooden house — a chicken-based pot, the classic style.')
    ]
  }, {
    insider: "1909年に最初の国技館ができる前、江戸の相撲は南へ数分の回向院の境内で行われていました（1768年から）。国技館のすぐ隣の旧安田庭園は無料で入れる池泉回遊式の庭園（年末年始のみ休み）。たいてい静かです。",
    season: "東京場所は1月・5月・9月。それ以外の月は町が落ち着いていて、ちゃんこの店にも入りやすくなります。",
    shopNotes: ["古い木造の建物で営む老舗のちゃんこ鍋の店。昔ながらの鶏のスープの鍋です。"]
  });

  add('shibamata', {
    insider: "The plain wooden main hall hides Shibamata's real treasure: the outer walls of the inner sanctuary are covered in carved panels, including ten scenes from the Lotus Sutra carved by ten craftsmen between 1922 and 1934. They are protected behind glass and shown as the Carving Gallery, together with the Suikei-en garden (small entry fee). Walk ten minutes to the Edo River and you can still cross by the hand-rowed Yagiri ferry.",
    season: "The Yagiri ferry runs daily from mid-March to the end of November, and on fewer days in winter.",
    shops: [
      shop('Takagiya Roho', '高木屋老舗', 'sweets', 'https://tabelog.com/tokyo/A1324/A132403/13018079/', 'Kusa-dango (mugwort dumplings with sweet bean paste) shop on the approach to the temple, known from the Tora-san films.'),
      shop('Kawachiya', '川千家', 'food', 'https://tabelog.com/tokyo/A1324/A132403/13018080/', 'Old eel restaurant on the temple approach; grilled eel on rice in a traditional dining room. Closed on Tuesdays.')
    ]
  }, {
    insider: "素朴な木造の帝釈堂の奥に、柴又の本当の宝があります。内殿の外壁一面の彫刻で、なかでも法華経の説話10場面は、1922年から1934年にかけて10人の彫刻師が1面ずつ彫ったもの。ガラスで守られ「彫刻ギャラリー」として、庭園・邃渓園とともに公開されています（有料）。江戸川まで10分歩けば、手こぎの「矢切の渡し」で今も川を渡れます。",
    season: "矢切の渡しは3月中旬〜11月末は毎日運航。冬は運航日が少なくなります。",
    shopNotes: ["参道の草だんごの店。映画『男はつらいよ』でもおなじみです。", "参道の老舗のうなぎ屋。昔ながらの座敷でうな重を。火曜定休です。"]
  });

  // ---------- Marunouchi / Ginza / bay ----------
  add('imperial', {
    insider: "Climb the huge stone base at the north end of the Honmaru: it is the Tenshudai, where Edo Castle's main keep stood until the Great Meireki Fire of 1657. It was never rebuilt; the three-storey Fujimi-yagura (1659) served as a stand-in keep from then on. An orchard of old Japanese fruit varieties in the Honmaru and a corner of the seven autumn flowers in the Ninomaru were planted at the wish of the Emperor.",
    season: "Plum and cherry in Ninomaru in early spring; irises in the Ninomaru garden in June.",
    shops: [
      shop('Sabouru', 'さぼうる', 'cafe', 'https://tabelog.com/tokyo/A1310/A131003/13000609/', 'Jinbocho\'s beloved log-cabin kissaten, opened in 1955, in the second-hand book district about 15 minutes from the Hirakawa gate.'),
      shop('Sasama', '御菓子処 さゝま', 'sweets', 'https://tabelog.com/tokyo/A1310/A131003/13000627/', 'Wagashi maker founded in 1931 that has long made sweets for the tea ceremony; seasonal namagashi to take away.')
    ]
  }, {
    insider: "本丸の北の端にある大きな石垣にのぼってみてください。江戸城の天守が建っていた天守台で、1657年の明暦の大火で焼けたあと、天守は二度と建てられませんでした。それ以後は三重の富士見櫓（1659年再建）が天守の代わりとされました。天皇の発意でつくられた本丸の果樹古品種園や、二の丸の秋の七草のコーナーもあります。",
    season: "早春は二の丸の梅と桜、6月は二の丸庭園のハナショウブ。",
    shopNotes: ["1955年創業、神保町の古書店街にある丸太小屋風の喫茶店。平川門から歩いて15分ほどです。", "1931年創業。茶席菓子を長く作ってきた和菓子店で、季節の生菓子を持ち帰れます。"]
  });

  add('tokyostation', {
    insider: "Stand under one of the domes at the Marunouchi entrances and look up: when the station was restored to its 1914 design in 2012, the ceilings got back their reliefs of zodiac animals and eagles more than 2 m wide. Inside the building, the Tokyo Station Gallery shows art against the original red-brick walls. For the classic front view, go up to the free rooftop garden of KITTE, the former Tokyo Central Post Office across the plaza.",
    season: "In winter, the Marunouchi Naka-dori trees are lit with champagne-gold lights (Marunouchi Illumination).",
    shops: [
      shop('Oak', 'Oak（東京ステーションホテル）', 'bar', 'https://tabelog.com/tokyo/A1302/A130201/13147497/', 'Bar inside the Tokyo Station Hotel, in the station building itself — a quiet drink inside the 1914 red-brick building.'),
      shop('Taimeiken', 'たいめいけん', 'food', 'https://tabelog.com/tokyo/A1302/A130202/13252161/', 'Nihonbashi yoshoku restaurant founded in 1931, known for its omurice that you cut open at the table and its famously cheap coleslaw and borscht.')
    ]
  }, {
    insider: "丸の内口のドームの下に立って見上げてみてください。2012年に1914年当時の姿へ復原されたとき、天井には干支のレリーフや翼を広げた2mを超えるワシの像がよみがえりました。駅舎の中の東京ステーションギャラリーでは、創建時のレンガ壁を背に作品が並びます。正面からの姿を眺めるなら、駅前広場の向かい、旧東京中央郵便局のKITTEの屋上庭園（無料）へ。",
    season: "冬は丸の内仲通りの街路樹がシャンパンゴールドの光で飾られます（丸の内イルミネーション）。",
    shopNotes: ["東京駅の駅舎の中、東京ステーションホテルのバー。1914年のレンガ駅舎の中で静かに一杯。", "1931年創業の日本橋の洋食屋。テーブルで切り開くオムライスと、安いコールスロー・ボルシチで知られます。"]
  });

  add('ginza', {
    insider: "On weekend and holiday afternoons Chuo-dori becomes a pedestrian street, and Tokyo families stroll down the middle of the road — the best time to look at the building facades. Many of the oldest shops have survived by staying small and specialised, tucked into side streets behind the department stores. The Kabukiza theatre has a free rooftop garden, open even if you are not seeing a play.",
    shops: [
      shop('Rengatei', '煉瓦亭', 'food', 'https://tabelog.com/tokyo/A1301/A130101/13002430/', 'Yoshoku restaurant founded in 1895, one of the places credited with creating Japanese-style pork cutlet and omurice; still run in an old-fashioned way.'),
      shop('Kuya', '空也', 'sweets', 'https://tabelog.com/tokyo/A1301/A130101/13002591/', 'Monaka (bean-paste wafer) maker since 1884, tucked in a Ginza side street. Locals reserve days ahead because the monaka sell out.')
    ]
  }, {
    insider: "土日祝の午後、中央通りは歩行者天国になり、東京の家族連れが車道の真ん中を歩きます。建物の正面をゆっくり眺めるならこの時間です。老舗の多くは、百貨店の裏の路地で小さく専門を守り続けています。歌舞伎座の屋上庭園は、観劇しなくても無料で入れます。",
    shopNotes: ["1895年創業の洋食屋。ポークカツレツやオムライスの元祖の一つとされ、今も昔ながらのやり方で営んでいます。", "1884年創業の最中の店。銀座の路地にあり、売り切れるので地元の人は数日前に予約します。"]
  });

  add('tsukiji', {
    insider: "At the edge of the market stands Namiyoke Inari shrine, founded when the land here was being reclaimed: its name means protection from waves. It keeps two giant lion heads, one with blackened teeth, and stone mounds dedicated to sushi, eggs and shrimp by the trades of the market. Across the road, the Indian-style main hall of Tsukiji Hongwanji (1934) was designed by the architect Ito Chuta — a surprise in the middle of Tokyo.",
    shops: [
      shop('Kitsuneya', 'きつねや', 'food', 'https://tabelog.com/tokyo/A1313/A131301/13007656/', 'Market stall running since 1947, famous for horumon-don (simmered offal on rice) eaten standing at the counter.'),
      shop('Marutake', '丸武 本店', 'shop', 'https://tabelog.com/tokyo/A1313/A131301/13020932/', 'Tamagoyaki (sweet rolled omelette) maker; buy a skewer hot from the shop front. Follows the market calendar for closing days.')
    ]
  }, {
    insider: "市場の端には、埋め立て工事のときに波を鎮めたことから名づけられた波除稲荷神社があります。お歯黒の獅子を含む2つの大きな獅子頭や、すし塚・玉子塚・海老塚など、市場の仕事にちなむ塚が並びます。道の向かいの築地本願寺（1934年）は伊東忠太の設計で、古代インド様式の本堂は東京の真ん中の思わぬ景色です。",
    shopNotes: ["1947年から続く市場の店。立ち食いのホルモン丼が名物です。", "卵焼きの店。店先で焼きたてを串で買えます。休みは市場の暦に合わせています。"]
  });

  add('hamarikyu', {
    insider: "Shioiri-no-ike is a pond fed by seawater from Tokyo Bay: a sluice lets the tide in and out, so the water level and the garden's look change through the day. The Three-Hundred-Year Pine near the entrance was planted when the 6th shogun Ienobu remodelled the garden. The water bus that has served the garden since 1953 now only lets passengers off here, so arriving by boat from Asakusa is the stylish way in.",
    season: "Rape blossoms in early spring and cosmos in autumn fill the flower fields beside the skyscrapers.",
    shops: [
      shop('Pont Neuf', 'カフェテラス ポンヌフ', 'cafe', 'https://tabelog.com/tokyo/A1301/A130103/13024964/', 'Shimbashi kissaten opened in 1967, famous for thick spaghetti Napolitan — a salaryman lunch classic.'),
      shop('Musashiya', 'むさしや', 'food', 'https://tabelog.com/tokyo/A1301/A130103/13023938/', 'Tiny counter yoshoku shop in the New Shimbashi Building, tracing its history to 1885; omurice and Napolitan.')
    ]
  }, {
    insider: "潮入の池は、東京湾の海水を水門から出し入れする池です。潮の満ち引きで水位が変わり、一日のうちに庭の表情が変わります。入口近くの「三百年の松」は、6代将軍家宣が庭を改修したときに植えられたものです。1953年から続く水上バスは、今はここでは下船だけ。浅草から船で着くのがしゃれた入り方です。",
    season: "早春は菜の花、秋はコスモスが、高層ビルを背景に花畑を埋めます。",
    shopNotes: ["1967年創業の新橋の喫茶店。太麺のナポリタンが名物の、勤め人の昼の定番です。", "ニュー新橋ビルの小さなカウンターの洋食屋。1885年までさかのぼる歴史を持ち、オムライスやナポリタンが人気です。"]
  });

  add('tsukishima', {
    insider: "Walk five minutes north to Tsukuda, the older island. In the 1640s the shogunate gave this land to fishermen from Tsukuda village near Osaka, who founded Sumiyoshi Shrine in 1646 and invented tsukudani — fish and seaweed simmered in soy and sugar to keep. Narrow alleys with potted plants still run between the houses. Tsukishima itself is reclaimed land from the Meiji era.",
    season: "Every three years in early August, Sumiyoshi Shrine's festival carries a rare octagonal mikoshi, and in some years it goes out on the water.",
    shops: [
      shop('Kishidaya', '岸田屋', 'bar', 'https://tabelog.com/tokyo/A1313/A131302/13002239/', 'Izakaya with a wooden U-shaped counter, said to date from 1900, known for its beef stew (nikomi). Expect a queue before opening.'),
      shop('Ten-yasu', '天安本店', 'shop', 'https://tabelog.com/tokyo/A1313/A131302/13016546/', 'Tsukudani maker founded in 1837, still using its original method — small fish and kelp simmered sweet and salty.')
    ]
  }, {
    insider: "北へ5分歩くと、より古い島・佃です。1640年代、幕府は大坂の佃村の漁師たちにこの土地を与えました。彼らは1646年に住吉神社をまつり、魚や海藻を醤油と砂糖で煮しめて日持ちさせる「佃煮」を生みました。家と家のあいだには鉢植えの並ぶ細い路地が今も残ります。月島は明治の埋め立て地です。",
    season: "3年に一度、8月上旬の住吉神社例祭では、関東では珍しい八角形の神輿が出ます。",
    shopNotes: ["木のコの字カウンターの居酒屋。1900年創業と伝わり、牛にこみが名物。開店前から行列ができます。", "1837年創業の佃煮の店。創業当時からの製法で、小魚や昆布を甘辛く煮ています。"]
  });

  add('toyosu', {
    insider: "Anyone can watch the market floor from the second-floor visitor corridor on market days, but the tuna auction viewing deck right above the floor is by advance lottery: winners gather at 5:30 a.m. and it is free. Apply online well ahead; there is no viewing from 25 December to 5 January.",
    shops: [
      shop('Mosuke Dango', '茂助だんご', 'sweets', 'https://tabelog.com/tokyo/A1313/A131306/13227209/', 'Dango shop that began as a stall at the old Nihonbashi fish market and moved with the market to Tsukiji and then Toyosu.'),
      shop('Senri-ken', 'センリ軒', 'cafe', 'https://tabelog.com/tokyo/A1313/A131307/13227151/', 'Market coffee shop with over a century of history, serving coffee to market workers from early morning.')
    ]
  }, {
    insider: "開場日なら、卸売場は2階の見学者通路から誰でも見られます。マグロのせりを間近で見る見学デッキは事前申し込みの抽選制で、当選者は朝5時30分に集合（無料）。早めにネットで申し込みましょう。12月25日〜1月5日は受け付けていません。",
    shopNotes: ["日本橋の魚河岸の屋台から始まり、市場とともに築地、豊洲へと移ってきた団子の店。", "100年を超える歴史を持つ市場の喫茶店。早朝から市場で働く人にコーヒーを出しています。"]
  });

  add('teamlab', {
    insider: "You walk barefoot through some rooms where the water comes up to your knees, so wear trousers that roll up easily (or shorts). The floors of some rooms are mirrors — skirts are a bad idea. Combine it with the Toyosu market restaurants next door, where the market workers eat.",
    shops: [
      shop('Yajima', 'やじ満', 'food', 'https://tabelog.com/tokyo/A1313/A131307/13227694/', 'Chinese diner that moved from Tsukiji to Toyosu market; market workers queue for its shumai and noodles.'),
      shop('Tonkatsu Yachiyo', 'とんかつ八千代', 'food', 'https://tabelog.com/tokyo/A1313/A131306/13227143/', 'Market canteen opened in 1935, famous for fried prawns and pork cutlet; closed on market holidays.')
    ]
  }, {
    insider: "ひざまで水につかる部屋を裸足で歩くので、まくり上げやすいズボンか短パンで。床が鏡になっている部屋もあるので、スカートは避けましょう。となりの豊洲市場の、市場で働く人が通う食堂と組み合わせるのがおすすめです。",
    shopNotes: ["築地から豊洲へ移った中華料理店。シュウマイと麺を目当てに市場の人が並びます。", "1935年創業の市場の食堂。エビフライやとんかつで知られます。休市日は休みです。"]
  });

  add('odaiba', {
    insider: "The name Odaiba comes from the cannon batteries (daiba) built in the bay after Commodore Perry's ships arrived in 1853. One of them, the Third Daiba, is now Daiba Park: you can walk onto it from the beach and still see the stone walls and the sites of the barracks and the powder magazine. The Sixth Daiba, further out, is off limits and can only be seen from the shore.",
    shops: [
      shop('Caress', 'カレス', 'food', 'https://tabelog.com/tokyo/A1313/A131306/13055814/', 'Small independent Italian restaurant in the residential Daiba 1-chome, running since 2008 — a quiet alternative to the mall chains.')
    ]
  }, {
    insider: "お台場の名前は、1853年のペリー来航のあとに湾内に築かれた砲台（台場）に由来します。そのうちの第三台場はいまの台場公園で、浜から歩いて渡れ、石垣や陣屋跡・火薬庫跡が残っています。沖の第六台場は上陸できず、岸から眺めるだけです。",
    shopNotes: ["住宅の多い台場1丁目の小さな個人経営のイタリアン。2008年から続く店で、モールのチェーン店とは違う落ち着いた選択肢です。"]
  });

  add('tokyotower', {
    insider: "On some days you can climb the outdoor staircase — about 600 steps — to the Main Deck instead of taking the lift (check the official site; it closes in bad weather). For the classic photo of the tower with a temple roof, stand in front of Zojo-ji's main hall next door.",
    season: "Around Children's Day in spring, hundreds of carp streamers fly at the foot of the tower.",
    shops: [
      shop('Naniwaya Sohonten', '浪花家総本店', 'sweets', 'https://tabelog.com/tokyo/A1307/A130702/13002775/', 'Founded in 1909 and known as the birthplace of taiyaki (fish-shaped cakes filled with bean paste), in Azabu-Juban. Closed Tuesdays and Wednesdays.'),
      shop('Sohonke Sarashina Horii', '総本家更科堀井 本店', 'food', 'https://tabelog.com/tokyo/A1307/A130702/13001226/', 'Soba house with about 230 years of history, famous for sarashina — very white, fine noodles made from the core of the buckwheat.')
    ]
  }, {
    insider: "日によっては、エレベーターでなく外階段（約600段）でメインデッキまでのぼれます（公式サイトで確認を。悪天候の日は中止）。お寺の屋根とタワーを一緒に撮るなら、隣の増上寺の大殿の前へ。",
    season: "春のこどもの日のころ、タワーの足元にたくさんの鯉のぼりが泳ぎます。",
    shopNotes: ["1909年創業、たい焼き発祥の店として知られる麻布十番の店。火曜・水曜定休。", "約230年の歴史を持つそば屋。そばの実の中心だけで打つ白く細い「更科」で知られます。"]
  });

  add('zojoji', {
    insider: "The great red Sangedatsumon gate was built in 1622 and is one of the few structures that survived the war — an Important Cultural Property. In the grounds look for rows of small stone Jizo statues in red caps with pinwheels, offered by parents praying for their children. Six Tokugawa shoguns are buried behind the main hall.",
    season: "Cherry trees bloom in the grounds in early April, framing the main hall with Tokyo Tower behind.",
    shops: [
      shop('Shiba Daimon Sarashina Nunoya', '芝大門 更科布屋 本店', 'food', 'https://tabelog.com/tokyo/A1314/A131401/13001522/', 'Soba house founded in 1791 by a former cloth merchant (hence nunoya, cloth shop), at its Shiba Daimon site since 1913. Closed Wednesdays.'),
      shop('Akitaya', '秋田屋', 'bar', 'https://tabelog.com/tokyo/A1314/A131401/13001499/', 'Motsu-yaki (grilled offal) bar founded in 1929 near Hamamatsucho; office workers drink on the pavement tables.')
    ]
  }, {
    insider: "朱色の三解脱門は1622年の建立で、戦災を免れた数少ない建物の一つ（重要文化財）です。境内には、赤い帽子と風車をつけた小さな地蔵がずらりと並びます。子どもの健やかな成長を願って奉納された「千躰子育地蔵尊」です。大殿の裏には徳川家の将軍6人が眠っています。",
    season: "4月上旬は境内の桜が、東京タワーを背にした大殿を彩ります。",
    shopNotes: ["1791年創業。反物商がそば屋に転じたことから「布屋」の名が残ります。芝大門には1913年から。水曜定休。", "1929年創業、浜松町近くのもつ焼きの店。勤め人が店先の席で一杯やる姿が見られます。"]
  });

  add('roppongi', {
    insider: "Below the tower, the Mori Garden is what remains of the Edo residence of the Chofu-Mori clan. In 1703, ten of the 47 ronin — the samurai of the famous revenge story — were made to commit seppuku at this estate. General Nogi Maresuke was also born here. Few of the people on the escalators above know it.",
    season: "The Keyakizaka avenue below the tower is lit up in winter.",
    shops: [
      shop('Mamegen', '豆源 麻布十番本店', 'sweets', 'https://tabelog.com/tokyo/A1307/A130702/13002767/', 'Bean-snack and rice-cracker maker founded in 1865; buy freshly fried okaki in Azabu-Juban, ten minutes downhill.'),
      shop('Abechan', 'あべちゃん 麻布十番店', 'bar', 'https://tabelog.com/tokyo/A1307/A130702/13007199/', 'Old-style yakitori and nikomi (stew) bar in Azabu-Juban, loved for its stew and skewers.')
    ]
  }, {
    insider: "ヒルズの足元の毛利庭園は、長府毛利家の江戸屋敷の名残です。1703年、赤穂浪士のうち10人がこの屋敷で切腹しました。乃木希典の生誕の地でもあります。上のエスカレーターを行き交う人の多くは、それを知りません。",
    season: "冬はヒルズ下のけやき坂通りがイルミネーションで彩られます。",
    shopNotes: ["1865年創業の豆菓子とおかきの店。坂を下って10分の麻布十番で、揚げたてのおかきを。", "麻布十番の昔ながらの焼き鳥と煮込みの店。煮込みと串が人気です。"]
  });

  // ---------- Harajuku / Shibuya / Meguro ----------
  add('meiji', {
    insider: "The 'ancient' forest is man-made: about 100,000 trees were donated from all over Japan around 1915–1920 and planted by volunteers. Fallen leaves are swept back into the woods and the forest is otherwise left alone. The shrine's omikuji fortune slips have no 'good luck / bad luck' — each is a short poem by Emperor Meiji or Empress Shoken with an explanation. Inside the inner garden (small fee) is Kiyomasa's Well, a spring said to have been dug by the warlord Kato Kiyomasa.",
    season: "Irises bloom in the inner garden in June; on New Year's first days the shrine has more visitors than anywhere else in Japan.",
    shops: [
      shop('Yoyogiya', '代々木屋', 'food', 'https://tabelog.com/tokyo/A1318/A131810/13024115/', 'Neighbourhood soba shop near Sangubashi Station, on the quiet west side of the shrine forest.')
    ]
  }, {
    insider: "この深い森は人の手でつくられたものです。1915年から1920年ごろにかけて全国から約10万本の木が献木され、青年団の勤労奉仕で植えられました。掃き集めた落ち葉は森に戻し、それ以外はほとんど手を加えていません。おみくじには吉凶がなく、明治天皇と昭憲皇太后の歌とその解説が書かれています。御苑（有料）の中には、加藤清正が掘ったと伝わる清正井があります。",
    season: "6月は御苑の花菖蒲。正月三が日は日本で一番多くの初詣客が訪れます。",
    shopNotes: ["参宮橋駅近く、森の静かな西側にある町のそば屋です。"]
  });

  add('takeshita', {
    insider: "When the crowds get too much, walk to Cat Street, a few minutes south-east: it runs along the old Shibuya River, now covered over, and is lined with small independent fashion shops. It connects Harajuku with Shibuya on foot, away from the main roads.",
    shops: [
      shop('Mizuho', '瑞穂', 'sweets', 'https://tabelog.com/tokyo/A1306/A130601/13001154/', 'Tiny wagashi shop opened in 1981, known for mame-daifuku (rice cake with whole beans and bean paste); it often sells out.'),
      shop('Harajuku Sakuratei', '原宿 さくら亭', 'food', 'https://tabelog.com/tokyo/A1306/A130601/13007421/', 'Okonomiyaki and monja you cook yourself on a hot plate, in a relaxed spot just off the main street, open since 1996.')
    ]
  }, {
    insider: "人混みに疲れたら、南東へ数分のキャットストリートへ。暗渠になった旧渋谷川の上を通る遊歩道で、小さな個人のファッションの店が並びます。大通りを通らずに原宿と渋谷を歩いて行き来できます。",
    shopNotes: ["1981年創業の小さな和菓子店。豆大福で知られ、売り切れることも多い店です。", "1996年から続く、自分で焼くお好み焼きともんじゃの店。大通りから少し入った落ち着いた場所です。"]
  });

  add('shibuya', {
    insider: "Inside the station, in the passage between the JR and Keio Inokashira lines (Shibuya Mark City), hangs Myth of Tomorrow, Okamoto Taro's 30-metre mural about the atomic bomb and human resilience. It was lost in Mexico for decades, found in 2003 and installed here in 2008. The same passage has windows looking straight down on the scramble crossing — free.",
    shops: [
      shop('Lion', '名曲喫茶ライオン', 'cafe', 'https://tabelog.com/tokyo/A1303/A130301/13001723/', 'Classical-music coffee house opened in 1926; seats face a huge speaker and talking is discouraged — a hush in the middle of Shibuya.'),
      shop('Chatei Hatou', '茶亭 羽當', 'cafe', 'https://tabelog.com/tokyo/A1303/A130301/13001169/', 'Coffee house opened in 1989, famous for hand-dripped coffee served in cups chosen to suit each guest.')
    ]
  }, {
    insider: "駅の中、JRと京王井の頭線を結ぶ渋谷マークシティの連絡通路に、岡本太郎の巨大壁画『明日の神話』があります。原爆の悲惨さと、それを乗り越える人間の力を描いた作品で、メキシコで長く行方不明になったあと2003年に見つかり、2008年からここに飾られています。同じ通路の窓からは、スクランブル交差点を無料で見下ろせます。",
    shopNotes: ["1926年創業の名曲喫茶。大きなスピーカーに向かって座り、おしゃべりは控えめに。渋谷の真ん中の静けさです。", "1989年創業の喫茶店。ハンドドリップのコーヒーを、客ごとに選んだカップで出してくれます。"]
  });

  add('shibuyasky', {
    insider: "Book the slot that starts about half an hour before sunset to see the city in daylight, at dusk and lit up. Hats, bags and anything loose must go in lockers before the open-air roof, so bring only your phone. On cloudy or windy days the rooftop can close and you stay on the indoor floor, so check the forecast before booking.",
    shops: [
      shop('Murugi', 'ムルギー', 'food', 'https://tabelog.com/tokyo/A1303/A130301/13001732/', 'Curry shop opened in 1951 on Dogenzaka, known for its rice shaped like a mountain and its dark, spicy curry.'),
      shop('Kiraku', '中華麺店 喜楽', 'food', 'https://tabelog.com/tokyo/A1303/A130301/13001705/', 'Ramen shop opened in 1952 near Dogenzaka, known for noodles topped with fried shallots and bean sprouts.')
    ]
  }, {
    insider: "日没の30分ほど前に始まる枠を予約すると、昼・夕暮れ・夜景を一度に見られます。屋外の屋上へは帽子やバッグなどを持ち込めず、ロッカーに預けるので、持つのはスマホだけに。曇りや強風の日は屋上が閉まり屋内だけになることがあるので、予約前に天気を確認しましょう。",
    shopNotes: ["1951年創業、道玄坂のカレー店。山のように盛ったご飯と、濃くて辛いカレーで知られます。", "1952年創業、道玄坂近くのラーメン店。揚げねぎともやしをのせた麺で知られます。"]
  });

  add('nakameguro', {
    insider: "Under the Tokyu tracks next to the station, a long strip of shops and restaurants called Nakameguro Koukashita opened in 2016–2017 — good for rainy days and a local favourite for evening drinks. Walk the river upstream towards Ikejiri-Ohashi for quieter stretches with small cafés and design shops.",
    season: "In late March to early April the Meguro River becomes a tunnel of cherry blossom, lit up in the evening.",
    shops: [
      shop('Onibus Coffee', 'オニバスコーヒー 中目黒店', 'cafe', 'https://tabelog.com/tokyo/A1317/A131701/13191293/', 'Tokyo specialty-coffee roaster in a small old house by the tracks; you can watch the trains from the upstairs window.'),
      shop('Toriyoshi', '鳥よし 中目黒本店', 'food', 'https://tabelog.com/tokyo/A1317/A131701/13003200/', 'Yakitori shop opened in 1995 where Nakameguro locals go for chicken skewers and a drink.')
    ]
  }, {
    insider: "駅の横の東急線の高架下には、2016〜2017年に開業した「中目黒高架下」の店が続きます。雨の日にもよく、夜の一杯を楽しむ地元の人に人気です。川を上流の池尻大橋方面へ歩くと、小さなカフェやデザインの店が並ぶ静かな区間になります。",
    season: "3月下旬〜4月上旬、目黒川は桜のトンネルになり、夕方からは明かりがともります。",
    shopNotes: ["東京のスペシャルティコーヒーのロースター。線路脇の小さな古い家の店で、2階の窓から電車が見えます。", "1995年創業、中目黒の人が通う焼き鳥の店です。"]
  });

  add('ebisu', {
    insider: "Ebisu is named after a beer, not the other way round: Yebisu Beer was brewed here, and the station opened in 1901 as a freight station just for shipping it. The name of the beer spread to the station and then the whole district. The brewery site became Yebisu Garden Place, where Sapporo still runs a Yebisu brewery and tasting space.",
    shops: [
      shop('Tatsuya', 'たつや 駅前店', 'bar', 'https://tabelog.com/tokyo/A1303/A130302/13018276/', 'Basement motsu-yaki (grilled offal) bar by the station, crowded with locals and office workers from early evening.'),
      shop('Sakaeya', 'さかえや 恵比寿本店', 'food', 'https://tabelog.com/tokyo/A1303/A130302/13017594/', 'Mizutaki chicken hot pot in a house next to Ebisu Shrine; the rich broth is the reason to come.')
    ]
  }, {
    insider: "恵比寿という地名はビールから生まれました。ここで造られていた「ヱビスビール」を出荷するため、1901年にビール専用の貨物駅として恵比寿駅ができ、その名前が駅から町全体に広がりました。工場の跡地が恵比寿ガーデンプレイスで、今もサッポロビールのヱビスの醸造所と試飲の場があります。",
    shopNotes: ["駅前の地下にあるもつ焼きの店。夕方早くから地元の人や勤め人でいっぱいです。", "恵比寿神社の横の一軒家で食べる水炊きの店。濃厚なスープが目当てです。"]
  });

  add('omoide', {
    insider: "The alley grew out of a black market set up around 1946, when the area was still scarred by the air raids. In November 1999 a fire burned 28 of its roughly 70 shops, and they were rebuilt in the same tiny style. An underpass at the south end leads under the tracks to the east side, the shortcut locals use.",
    shops: [
      shop('Kabuto', 'カブト', 'food', 'https://tabelog.com/tokyo/A1304/A130401/13006700/', 'Eel bar opened in 1948: every part of the eel is grilled on skewers at the counter — liver, fins, head and all.'),
      shop('Beer & Cafe Berg', 'BERG', 'cafe', 'https://tabelog.com/tokyo/A1304/A130401/13004332/', 'Cheap, busy beer-and-coffee stand inside Shinjuku Station, opened in 1990 and loved for its sausages and morning sets.')
    ]
  }, {
    insider: "この横丁のはじまりは、空襲の跡が生々しい1946年ごろにできた闇市です。1999年11月の火災では約70店のうち28店が焼けましたが、同じ小さな造りで建て直されました。南の端の地下道を通ると線路の下をくぐって東口へ出られ、地元の人の近道になっています。",
    shopNotes: ["1948年創業のうなぎ串の店。肝やヒレ、頭まで、うなぎのあらゆる部位をカウンターで串焼きに。", "新宿駅の中の、安くていつも混んでいるビールとコーヒーの店。1990年創業で、ソーセージや朝のセットが人気です。"]
  });

  add('goldengai', {
    insider: "More than 200 tiny bars are packed into a block of low wooden row houses, many seating fewer than ten people. Most charge a seat (cover) charge, so read the sign on the door or ask before sitting down. Hanazono Shrine is just across the lane — the whole block belongs to its parish.",
    season: "In November, Hanazono Shrine's Tori-no-ichi fair fills the grounds with stalls selling decorated bamboo rakes for good business.",
    shops: [
      shop('Donzoko', 'どん底', 'bar', 'https://tabelog.com/tokyo/A1304/A130401/13006803/', 'Bar opened in 1951, once a hangout of actors and writers; try its own Donzoko cocktail. Closed over New Year.'),
      shop('Chirinbo', '池林房', 'food', 'https://tabelog.com/tokyo/A1304/A130401/13012032/', 'Izakaya opened in 1978, long loved by writers and editors in Shinjuku 3-chome.')
    ]
  }, {
    insider: "低い木造の長屋が連なる区画に200軒以上の小さなバーがひしめき、10席に満たない店も多くあります。たいてい席料（チャージ）がかかるので、扉の表示を見るか、座る前に聞きましょう。すぐ向かいが花園神社で、ゴールデン街の区画全体がその氏子地域です。",
    season: "11月の花園神社の酉の市では、商売繁盛の熊手を売る露店が境内を埋めます。",
    shopNotes: ["1951年創業のバー。かつて俳優や作家のたまり場でした。オリジナルの「どん底カクテル」を。年末年始は休み。", "1978年創業の居酒屋。新宿三丁目で作家や編集者に長く愛されてきました。"]
  });

  add('tmg', {
    insider: "Both observatories are free, so locals often go up the North and South towers one after another. After dark, TOKYO Night & Light — projection mapping on the east wall of the main building — runs every evening except in bad weather, watched from the Tomin Plaza in front. Check the official site for show times.",
    shops: [
      shop('Tajimaya Coffee', '但馬屋珈琲店 本店', 'cafe', 'https://tabelog.com/tokyo/A1304/A130401/13000747/', 'Coffee house opened in 1964 at the edge of Omoide Yokocho, with dark wood and a large collection of cups — about 15 minutes\' walk east.')
    ]
  }, {
    insider: "展望室は北と南の両方とも無料なので、地元の人は二つ続けてのぼることも。日が暮れると、第一本庁舎の東側の壁でプロジェクションマッピング「TOKYO Night & Light」が荒天時を除いて毎晩上映され、前の都民広場から見られます。上映時刻は公式サイトで確認を。",
    shopNotes: ["1964年創業、思い出横丁の端にある喫茶店。濃い色の木の内装と、たくさんのカップが並びます。東へ歩いて15分ほど。"]
  });

  add('gyoen', {
    insider: "Look for the Kyu-Goryotei, a Taiwanese-style pavilion built in 1927 to celebrate the wedding of the Crown Prince (later Emperor Showa) — an unexpected bit of southern China on the pond. The garden mixes three styles: a French formal garden with plane-tree avenues, an English landscape lawn and a Japanese garden. Alcohol is not allowed inside, which keeps even cherry-blossom season calm.",
    season: "Many cherry varieties mean blossoms from mid-March to late April; autumn colours peak around late November.",
    shops: [
      shop('Oiwake Dango Honpo', '追分だんご本舗 新宿本店', 'sweets', 'https://tabelog.com/tokyo/A1304/A130401/13000836/', 'Dango shop opened in 1948 near the Shinjuku gate, with an eat-in tea room.'),
      shop('Zuien Bekkan', '随園別館 新宿店', 'food', 'https://tabelog.com/tokyo/A1304/A130402/13000844/', 'Chinese restaurant opened in 1963, near Shinjuku-gyoemmae Station, known for its handmade dumplings.')
    ]
  }, {
    insider: "池のほとりの「旧御涼亭」は、皇太子（のちの昭和天皇）の御成婚を記念して1927年に建てられた台湾風の建物です。庭は、プラタナス並木のフランス式整形庭園、芝生の広がるイギリス風景式庭園、日本庭園の3つの様式を組み合わせています。園内は酒類の持ち込みが禁止で、花見の季節も落ち着いています。",
    season: "品種が多いので、3月中旬から4月下旬まで桜が楽しめます。紅葉は11月下旬ごろが見ごろです。",
    shopNotes: ["1948年創業、新宿門近くの団子の店。店内で甘味も食べられます。", "1963年創業、新宿御苑前駅近くの中華料理店。手づくりの餃子で知られます。"]
  });

  add('shimokita', {
    insider: "When the Odakyu Line was moved underground, the old track bed became a long strip of new buildings called Shimokita Senrogai. Its highlight is BONUS TRACK (2020), a small village of independent shops, a bookshop and food stands between Shimokitazawa and Setagaya-Daita — a calm contrast to the crowded lanes around the station.",
    shops: [
      shop('Nasu Oyaji', '茄子おやじ', 'food', 'https://tabelog.com/tokyo/A1318/A131802/13001385/', 'Small curry shop beloved for its gentle curry with aubergine (nasu).'),
      shop('Ihatobo', 'いーはとーぼ', 'cafe', 'https://tabelog.com/tokyo/A1318/A131802/13012546/', 'Upstairs music kissaten opened in 1977, a Shimokita classic for coffee and records.')
    ]
  }, {
    insider: "小田急線が地下に移ったあと、線路の跡地は「下北線路街」として新しい建物が並ぶ通りになりました。見どころは下北沢と世田谷代田のあいだの「BONUS TRACK」（2020年）。個人の店や本屋、食べものの店が集まる小さな村のような場所で、駅前の混んだ路地とは違う落ち着きがあります。",
    shopNotes: ["ナスの入ったやさしい味のカレーで愛される小さな店です。", "1977年創業、2階にある音楽の流れる喫茶店。コーヒーとレコードの、下北沢の定番です。"]
  });

  add('gotokuji', {
    insider: "Behind the cat shelves is the cemetery of the Ii family, lords of Hikone, a national historic site — including the grave of Ii Naosuke, the chief minister assassinated at Sakuradamon Gate in 1860. The three-storey pagoda, built in 2006, has small cats hidden among its carvings. The temple sells beckoning cats in ten sizes, and the ones left by visitors are ritually burned every few months to make room.",
    shops: [
      shop('Mahorodo Sougetsu', 'まほろ堂 蒼月', 'sweets', 'https://tabelog.com/tokyo/A1317/A131709/13185956/', 'Neighbourhood wagashi shop near Miyanosaka Station, opened in 2015, with an eat-in corner; its beckoning-cat dorayaki is a local favourite.')
    ]
  }, {
    insider: "招き猫の棚の奥には、彦根藩主・井伊家の墓所（国の史跡）があり、1860年に桜田門外で暗殺された大老・井伊直弼の墓もあります。2006年に建てられた三重塔の彫り物には、小さな猫が隠れています。寺では大小10種類の招き猫を授与していて、奉納された猫は数か月ごとにお焚き上げされます。",
    shopNotes: ["宮の坂駅近くの和菓子店（2015年開店）。店内で食べられ、招き猫のどら焼きが地元で人気です。"]
  });

  add('inokashira', {
    insider: "Inokashira Pond is the source of the Kanda River, which flows all the way across central Tokyo to the Sumida River — you can follow it east from the park. On the island at the west end stands Inokashira Benzaiten, a shrine to the goddess of water and music whose founding legend goes back to the Heian period.",
    season: "Late March to early April, the cherry trees around the pond lean over the boats.",
    shops: [
      shop('Iseya Sohonten', 'いせや総本店', 'bar', 'https://tabelog.com/tokyo/A1320/A132001/13005894/', 'Yakitori bar founded in 1928 at the park entrance — smoky skewers and beer from midday, a Kichijoji ritual.'),
      shop('Ozasa', '小ざさ', 'sweets', 'https://tabelog.com/tokyo/A1320/A132001/13005817/', 'Tiny shop opened in 1951 selling only monaka and a famously limited yokan (red-bean jelly); people queue before dawn for the yokan tickets.')
    ]
  }, {
    insider: "井の頭池は神田川の源流で、川は東京の中心を横切って隅田川まで流れています。公園から川沿いに東へたどることもできます。池の西端の島に立つ井の頭弁財天は、平安時代にさかのぼる由来が伝わる水と芸能の神様です。",
    season: "3月下旬〜4月上旬、池のまわりの桜がボートの上に枝を伸ばします。",
    shopNotes: ["1928年創業、公園の入口にある焼き鳥の店。昼から煙の中で串とビール。吉祥寺のお決まりです。", "1951年創業、最中と数量限定の羊羹だけを売る小さな店。羊羹の整理券を求めて夜明け前から人が並びます。"]
  });

  add('ghibli', {
    insider: "Tickets are not sold at the museum: next month's tickets go on sale online (Lawson Ticket) at 10:00 on the 10th of each month, and popular dates sell out fast. Walk to the museum through Inokashira Park from Kichijoji rather than taking the bus from Mitaka — the woods set the mood.",
    shops: [
      shop('Toho Bakery', 'トーホーベーカリー', 'shop', 'https://tabelog.com/tokyo/A1320/A132001/13048977/', 'Neighbourhood bakery in Shimorenjaku since 1951, with a bench outside; closed Sundays and holidays.'),
      shop('Cafe du Lievre Usagikan', 'カフェ・ドゥ・リエーヴル うさぎ館', 'cafe', 'https://tabelog.com/tokyo/A1320/A132001/13028699/', 'Galette and crepe café in the woods of Inokashira Park, a short walk from the museum.')
    ]
  }, {
    insider: "チケットは美術館の窓口では売っていません。毎月10日の10時に、翌月分がローソンチケットのウェブで一斉に発売され、人気の日はすぐ売り切れます。三鷹駅からのバスより、吉祥寺から井の頭公園の森を抜けて歩くと気分が高まります。",
    shopNotes: ["1951年から下連雀にある町のパン屋。店の外にベンチがあります。日曜・祝日は休み。", "井の頭公園の森の中にあるガレットとクレープのカフェ。美術館から歩いてすぐです。"]
  });

  add('kagurazaka', {
    insider: "Kagurazaka's main street has a 'reversing' one-way system: cars go downhill until noon and uphill in the afternoon, and on Sundays and holidays the slope is pedestrian-only from noon to 7 p.m. The real charm is in the stone-paved lanes off it, such as Hyogo Yokocho and Kakurenbo Yokocho, where former geisha houses and ryotei restaurants still stand.",
    shops: [
      shop('Isetou', '伊勢藤', 'bar', 'https://tabelog.com/tokyo/A1309/A130905/13000397/', 'Sake house opened in 1937 in an old wooden building: you sit on tatami around a hearth and drink one brand of sake, warm or cold — no loud voices.'),
      shop('Kinozen', '紀の善 神楽坂', 'sweets', 'https://tabelog.com/tokyo/A1309/A130905/13310633/', 'The long-loved Kagurazaka sweet shop, famous for matcha bavarois; it closed in 2022 and reopened near the station in 2025.')
    ]
  }, {
    insider: "神楽坂通りは「逆転一方通行」。正午までは車が坂を下り、午後は上ります。日曜・祝日は正午から19時まで坂が歩行者専用になります。本当の魅力は脇の石畳の路地で、兵庫横丁やかくれんぼ横丁には、元の置屋や料亭が今も残っています。",
    shopNotes: ["1937年創業、古い木造の建物の酒亭。炉端を囲む座敷で、一つの銘柄の酒を燗か冷やで。大声は控えめに。", "長く愛された神楽坂の甘味処で、抹茶ババロアが名物。2022年に閉店し、2025年に駅近くで再開しました。"]
  });

  add('rikugien', {
    insider: "Climb Fujishiro-toge, the 35-metre artificial hill also called Fujimi-yama, for a view over the whole pond — most visitors stay on the lower path. The garden once marked 88 scenes from classical poetry with stone posts; 33 of them remain, so you can hunt for the names as you walk.",
    season: "The big weeping cherry (late March) and the autumn leaves (late November – early December) are lit up after dark, and the garden stays open late on those days.",
    shops: [
      shop('Nakazato', '中里', 'sweets', 'https://tabelog.com/tokyo/A1323/A132301/13022864/', 'Wagashi shop in Komagome since 1923, famous for age-monaka — a crisp, salty fried wafer with sweet bean paste — which sells out early.'),
      shop('Komatsuan Sohonke', '小松庵総本家 駒込本店', 'food', 'https://tabelog.com/tokyo/A1323/A132301/13012329/', 'Soba house founded in Komagome in 1922, two minutes from the station and the garden.')
    ]
  }, {
    insider: "高さ35mの築山「藤代峠」（富士見山）にのぼると、池全体を見渡せます。多くの人は下の園路だけを歩いて帰ります。かつて庭には和歌にちなむ88の景勝があり、今も33の石柱が残っているので、名前を探しながら歩くのも楽しみ方です。",
    season: "3月下旬のしだれ桜と、11月下旬〜12月上旬の紅葉の時期は、日没後にライトアップされ開園時間が延びます。",
    shopNotes: ["1923年から駒込にある和菓子店。塩気のある皮をパリッと揚げた揚最中が名物で、早く売り切れます。", "1922年に駒込で創業したそば屋。駅からも庭園からも2分ほどです。"]
  });

  // ---------- Local spots (local: true) ----------
  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const local = (en, ja) => { window.SPOTS.push(Object.assign({ region: R, local: true }, en)); TJ.spots[en.id] = ja; };

  local({
    id: 'tky_kiyosumi', name: 'Kiyosumi Garden & Kiyosumi-Shirakawa', ja: '清澄庭園・清澄白河', gq: '清澄庭園', area: 'Kiyosumi-Shirakawa',
    cats: ['nature', 'food', 'culture'], lat: 35.6799, lng: 139.7977, dur: 120, time: 'morning', cost: '¥', who: ['solo', 'couple', 'easy'], yearEnd: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Kiyosumi_Teien_-_Japanese_gardern_1.JPG/960px-Kiyosumi_Teien_-_Japanese_gardern_1.JPG', 'https://commons.wikimedia.org/wiki/File:Kiyosumi_Teien_-_Japanese_gardern_1.JPG', 'Kakidai', 'CC BY-SA 4.0'),
    hours: 'Garden open in the daytime, closed over New Year · cafés mostly from morning',
    history: "In 1878 Iwasaki Yataro, the founder of Mitsubishi, bought this old daimyo estate and turned it into a stroll garden around a large pond, filled with famous stones brought from all over Japan. The family gave part of it to Tokyo City in 1924. Since the 2010s the warehouse district around it has become one of Tokyo's coffee neighbourhoods.",
    highlights: ['Iso-watari: stepping stones along the edge of the pond', 'Rare stones from across Japan placed around the garden', 'Small roasters and cafés in former warehouses', 'Museum of Contemporary Art Tokyo in nearby Kiba Park'],
    tip: "Do the garden first thing in the morning, then a slow coffee crawl. Fukagawa-meshi (clams on rice) is the old local dish here.",
    insider: "Walk the iso-watari stepping stones right at the water's edge — from there the pond, the teahouse and the carp look completely different from the main path. Blue Bottle chose Kiyosumi-Shirakawa for its first shop in Japan, and small roasters such as ARiSE followed into the quiet streets of Hirano and Miyoshi.",
    season: "Azaleas on the garden's Tsutsuji-yama hill in spring; the pond is at its calmest on winter mornings.",
    shops: [
      shop('Fukagawa Kamasho', '深川 釜匠', 'food', 'https://tabelog.com/tokyo/A1313/A131303/13033281/', 'Small restaurant by the station serving fukagawa-meshi — clams simmered with miso over rice, the dish of the old fishing town. Closed Mondays.'),
      shop('ARiSE Coffee Roasters', 'ARiSE（アライズ）', 'cafe', 'https://tabelog.com/tokyo/A1313/A131303/13160545/', 'Tiny neighbourhood roaster opened in 2013, one of the shops that made Kiyosumi-Shirakawa a coffee town.')
    ]
  }, {
    name: '清澄庭園・清澄白河', hours: '庭園は日中に開園、年末年始は休み · カフェはたいてい朝から',
    history: "1878年、三菱の創業者・岩崎弥太郎が大名屋敷の跡地を買い取り、全国から集めた名石を配した池泉回遊式の庭園に整えました。1924年に岩崎家から東京市へ寄贈されています。2010年代からは、まわりの倉庫街が東京有数のコーヒーの町になりました。",
    highlights: ['池の端を歩ける飛び石「磯渡り」', '全国から集められた名石', '倉庫を使った小さなロースターやカフェ', '近くの木場公園の東京都現代美術館'],
    tip: "朝いちばんに庭園へ、そのあとゆっくりコーヒーめぐりを。深川めし（あさりのご飯）はこの土地の昔からの料理です。",
    insider: "池の水際を歩く「磯渡り」の飛び石を渡ってみてください。池や茶屋、鯉の見え方が園路からとはまるで違います。ブルーボトルコーヒーが日本1号店にこの町を選び、アライズのような小さなロースターも平野や三好の静かな通りに続きました。",
    season: "春はつつじ山のツツジ。冬の朝は池がいちばん静かです。",
    shopNotes: ["駅近くの深川めしの店。あさりを味噌で煮てご飯にかける、漁師町の料理です。月曜定休。", "2013年開店の小さな町のロースター。清澄白河をコーヒーの町にした店の一つです。"]
  });

  local({
    id: 'tky_kuramae', name: 'Kuramae', ja: '蔵前', gq: '蔵前駅', area: 'Kuramae',
    cats: ['culture', 'food'], lat: 35.7049, lng: 139.7919, dur: 90, time: 'any', cost: 'Free', who: ['solo', 'couple', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Kuramaejinjya.jpg/960px-Kuramaejinjya.jpg', 'https://commons.wikimedia.org/wiki/File:Kuramaejinjya.jpg', '遠枝', 'CC BY-SA 4.0'),
    hours: 'Streets always open · shops mostly late morning to early evening, many closed one weekday',
    history: "The name means 'in front of the storehouses': the shogunate's great rice warehouses, where rice collected as tax was stored, lined the Sumida River here. Later the area became a district of toy wholesalers and small workshops, and today makers of stationery, leather and coffee have moved into its old buildings.",
    highlights: ['Make-your-own notebook and ink at a stationery shop', 'Toy wholesalers along Edo-dori', 'Kuramae Shrine with a statue from the rakugo story Motoinu', 'Walk along the Sumida River to Asakusa'],
    tip: "Kuramae is 15–20 minutes' walk south of Senso-ji along the river — an easy way to leave the crowds behind.",
    insider: "Look for Kuramae Shrine's small statue of a dog: it comes from the rakugo comic story Motoinu, about a white dog that prayed here to become human. The craft shops are scattered over several blocks, so pick two or three and wander between them rather than looking for a main street.",
    shops: [
      shop('Kakimori', 'カキモリ', 'shop', 'https://www.timeout.jp/tokyo/ja/ショッピング/kakimori-kuramae', 'Stationery shop where you choose covers, paper and rings to bind your own notebook, and mix your own ink. Closed Mondays.'),
      shop('Komagata Dozeu', '駒形どぜう 本店', 'food', 'https://tabelog.com/tokyo/A1311/A131102/13003684/', 'Loach (dojo) hot-pot restaurant founded in 1801, eaten sitting on the floor of a wide tatami room — an Edo taste.')
    ]
  }, {
    name: '蔵前', hours: '通りはいつでも · 店はおもに昼前〜夕方、平日に1日休む店が多い',
    history: "地名は、隅田川沿いに並んでいた江戸幕府の御米蔵（浅草御蔵）の前、という意味です。のちにおもちゃ問屋や小さな工房の町となり、今は古い建物に文具・革・コーヒーなどのものづくりの店が入っています。",
    highlights: ['文具店で自分だけのノートやインクづくり', '江戸通り沿いのおもちゃ問屋', '落語『元犬』にちなむ像のある蔵前神社', '隅田川沿いを浅草まで歩く'],
    tip: "浅草寺から川沿いに南へ歩いて15〜20分。人混みから抜け出すのにちょうどよい距離です。",
    insider: "蔵前神社の小さな犬の像を探してみてください。ここで人間になりたいと願った白い犬の落語『元犬』にちなむものです。ものづくりの店は何ブロックにも散らばっているので、目抜き通りを探すより、2〜3軒を選んで間を歩くのがこの町の楽しみ方です。",
    shopNotes: ["表紙や紙、リングを選んで自分だけのノートを作れ、インクも調合できる文具店。月曜定休。", "1801年創業のどじょう鍋の店。広い座敷に座って味わう江戸の味です。"]
  });

  local({
    id: 'tky_togoshi', name: 'Togoshi Ginza Shopping Street', ja: '戸越銀座商店街', gq: '戸越銀座商店街', area: 'Togoshi',
    cats: ['food', 'culture'], lat: 35.6160, lng: 139.7150, dur: 90, time: 'any', cost: '¥', who: ['kids', 'budget', 'easy'],
    photo: P('https://upload.wikimedia.org/wikipedia/commons/9/99/Togoshi-ginza_street.JPG', 'https://commons.wikimedia.org/wiki/File:Togoshi-ginza_street.JPG', 'パリカール (Japanese Wikipedia)', 'CC BY-SA 3.0'),
    hours: 'Street always open · shops roughly late morning to evening',
    history: "One of the longest shopping streets in the Tokyo area: about 1.3 km and some 400 shops, run by three shopkeepers' associations. After the 1923 earthquake the road here turned to mud in every rain; when Ginza replaced its brick paving, the merchants took the old bricks to pave their own street — and borrowed the name Ginza too.",
    highlights: ['Croquettes and fried snacks to eat walking', 'Old wagashi, tofu and pickle shops', 'Everyday Tokyo shopping, not a tourist market', 'A public bathhouse just off the street'],
    tip: "Get off at Togoshi-Ginza Station (Tokyu Ikegami Line) and walk the whole length. Many shops close one day a week, so weekends are liveliest.",
    insider: "The street is long; walk it slowly from one end to the other and you pass three different associations' sections, each with its own flags. Locals buy dinner side dishes here, so late afternoon is when it feels most like a neighbourhood kitchen.",
    shops: [
      shop('Goto Kamaboko-ten', '後藤蒲鉾店', 'food', 'https://tabelog.com/tokyo/A1317/A131712/13099656/', 'Oden shop with over 50 years on the street; its oden croquette — oden-simmered radish wrapped in a potato croquette — was born from a 2009 street project.'),
      shop('Aoyagi', '和菓子 青柳', 'sweets', 'https://tabelog.com/tokyo/A1317/A131712/13125834/', 'Long-established wagashi shop by the station, where locals buy everyday sweets.')
    ]
  }, {
    name: '戸越銀座商店街', hours: '通りはいつでも · 店はおよそ昼前〜夜',
    history: "全長約1.3km・約400店、3つの商店街からなる関東有数の長い商店街です。関東大震災のあと、この道は雨のたびにぬかるんでいました。そこで、復興で舗装をアスファルトに替えた銀座からレンガのがれきを譲り受けて道に敷き、「銀座」の名ももらったといわれます。",
    highlights: ['食べ歩きのコロッケや揚げもの', '昔ながらの和菓子・豆腐・漬物の店', '観光市場ではない、東京のふだんの買いもの', '通りから少し入った銭湯'],
    tip: "東急池上線の戸越銀座駅で降り、端から端まで歩きましょう。週1日休む店が多く、週末がいちばんにぎやかです。",
    insider: "通りは長く、端から歩くと旗の違う3つの商店街を通り抜けます。地元の人は夕飯のおかずをここで買うので、夕方こそ町の台所らしさを感じられます。",
    shopNotes: ["50年以上続くおでん屋。おでんの大根をコロッケで包んだ「おでんコロッケ」は、2009年の商店街の企画から生まれました。", "駅近くの老舗の和菓子店。地元の人がふだんのお菓子を買いに来ます。"]
  });

  local({
    id: 'tky_todoroki', name: 'Todoroki Valley', ja: '等々力渓谷', gq: '等々力渓谷公園', area: 'Todoroki',
    cats: ['nature', 'temple'], lat: 35.6101, lng: 139.6498, dur: 75, time: 'morning', cost: 'Free', who: ['solo', 'couple', 'budget'], early: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Todoroki_Keikoku_July_4_2020_various_18_29_04_301000.jpeg/960px-Todoroki_Keikoku_July_4_2020_various_18_29_04_301000.jpeg', 'https://commons.wikimedia.org/wiki/File:Todoroki_Keikoku_July_4_2020_various_18_29_04_301000.jpeg', 'Nesnad', 'CC BY 4.0'),
    hours: 'Valley path open in the daytime (no lights after dark)',
    history: "A wooded ravine about 1 km long cut by the Yazawa River — said to be the only natural valley in Tokyo's 23 wards. Its steep sides keep old Musashino woodland, cool even in summer. At the south end, Todoroki Fudo, a branch of Mangan-ji temple, is one of the 36 Fudo temples of the Kanto region; the park also contains a tomb cut into the hillside from ancient times.",
    highlights: ['Forest path along the stream, five minutes from a station', 'Todoroki Fudo temple above the valley', 'An ancient hillside tomb', 'A Japanese garden and a teahouse'],
    tip: "From Todoroki Station (Tokyu Oimachi Line) walk down the steps by the golf bridge. The path is damp — wear shoes with grip.",
    insider: "Walk the valley from north to south so you finish at Todoroki Fudo: climb the steps to the temple and you come out on a quiet terrace with a teahouse looking over the treetops. Early on weekday mornings you may have the path almost to yourself.",
    season: "Fresh green in May and cool shade in summer; the maples turn in late November.",
    shops: [
      shop('Setsugekka', '雪月花', 'sweets', 'https://tabelog.com/tokyo/A1317/A131715/13050154/', 'Teahouse in the grounds of Todoroki Fudo, serving matcha and sweets on a terrace above the valley.'),
      shop('Yabumori', 'やぶ森', 'food', 'https://tabelog.com/tokyo/A1317/A131715/13003095/', 'Soba house founded in 1924 near the entrance to the valley, loved by locals and walkers alike.')
    ]
  }, {
    name: '等々力渓谷', hours: '渓谷の遊歩道は日中に（夜は照明なし）',
    history: "谷沢川が削った長さ約1kmの渓谷で、東京23区で唯一の自然の渓谷とされます。急な崖には武蔵野の雑木林が残り、夏でもひんやりしています。南の端の等々力不動尊は満願寺の別院で、関東三十六不動霊場の一つ。公園の中には古い横穴式の古墳もあります。",
    highlights: ['駅から5分の、渓流沿いの森の道', '渓谷を見下ろす等々力不動尊', '崖に掘られた古墳', '日本庭園と茶屋'],
    tip: "東急大井町線の等々力駅から、ゴルフ橋のわきの階段を下ります。道は湿っているので滑りにくい靴で。",
    insider: "北から南へ歩き、等々力不動尊で終えるのがおすすめです。階段を上がってお寺に出ると、木々を見下ろす茶屋のある静かな場所に着きます。平日の朝早くなら、遊歩道をほぼ独り占めできることも。",
    season: "5月の新緑、夏の涼しい木陰。カエデの紅葉は11月下旬ごろです。",
    shopNotes: ["等々力不動尊の境内の茶屋。渓谷を見下ろす席で抹茶と甘味を。", "1924年創業、渓谷の入口近くのそば屋。地元の人にも散策の人にも愛されています。"]
  });

  local({
    id: 'tky_koenji', name: 'Koenji', ja: '高円寺', gq: '高円寺駅', area: 'Koenji',
    cats: ['pop', 'food', 'night'], lat: 35.7054, lng: 139.6499, dur: 150, time: 'any', cost: '¥', who: ['solo', 'budget'], late: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/2018_K%C5%8Denji.jpg/960px-2018_K%C5%8Denji.jpg', 'https://commons.wikimedia.org/wiki/File:2018_K%C5%8Denji.jpg', 'Kakidai', 'CC BY-SA 4.0'),
    hours: 'Streets always open · second-hand shops from about noon, bars until late',
    history: "A Chuo Line neighbourhood of young people living alone, live-music bars and second-hand clothes. There are few big stores; instead, a web of shopping streets fans out from both sides of the station. Every year at the end of August, the Tokyo Koenji Awa Odori dance festival fills these streets.",
    highlights: ['Dozens of vintage and second-hand clothing shops', 'Old kissaten coffee houses', 'Cheap izakaya in the lanes under the tracks', 'Awa Odori dance festival in late August'],
    tip: "Come after midday — the vintage shops open late — and stay for an evening drink. Koenji is a few stops from Shinjuku on the Chuo Line (rapid trains skip it on weekends and holidays).",
    insider: "The south side (Pal and Look shopping streets) is best for second-hand clothes; the north side and the lanes under the tracks are for food and drink. People here dress however they like, and nobody stares — that is the Koenji spirit.",
    season: "The Tokyo Koenji Awa Odori is held on the last weekend of August.",
    shops: [
      shop('Nanatsumori', '七つ森', 'cafe', 'https://tabelog.com/tokyo/A1319/A131904/13000675/', 'Kissaten opened in 1978 south of the station, a quiet, dim place for an afternoon coffee.'),
      shop('Dachibin', '抱瓶', 'food', 'https://tabelog.com/tokyo/A1319/A131904/13000729/', 'Okinawan izakaya opened in 1978 on the north side — goya champuru, awamori and a lively crowd until late.')
    ]
  }, {
    name: '高円寺', hours: '通りはいつでも · 古着屋は昼ごろから、飲み屋は夜遅くまで',
    history: "ひとり暮らしの若者、ライブハウス、古着の町として知られる中央線の町です。大きな店は少なく、駅の両側から商店街が網の目のように広がっています。毎年8月下旬には「東京高円寺阿波おどり」がこの通りを埋めます。",
    highlights: ['数十軒の古着屋', '昔ながらの喫茶店', '高架下の路地の安い居酒屋', '8月下旬の阿波おどり'],
    tip: "古着屋は開くのが遅いので昼過ぎに来て、夜の一杯まで。新宿から中央線で数駅です（土休日は快速が止まりません）。",
    insider: "古着なら南口（パル商店街・ルック商店街）、食事と飲みは北口と高架下の路地へ。好きな格好で歩いても誰もじろじろ見ない——それが高円寺らしさです。",
    season: "東京高円寺阿波おどりは8月最後の週末に開かれます。",
    shopNotes: ["1978年創業、駅の南の喫茶店。薄暗く落ち着いた店で午後のコーヒーを。", "1978年創業、北口の沖縄料理の居酒屋。ゴーヤーチャンプルーと泡盛で夜遅くまでにぎわいます。"]
  });

  local({
    id: 'tky_nishiogi', name: 'Nishi-Ogikubo', ja: '西荻窪', gq: '西荻窪駅', area: 'Nishi-Ogikubo',
    cats: ['pop', 'food', 'culture'], lat: 35.7038, lng: 139.5994, dur: 120, time: 'any', cost: '¥', who: ['solo', 'couple'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Nishi-Ogikubo_Station_%28north_gate%29.jpg/960px-Nishi-Ogikubo_Station_%28north_gate%29.jpg', 'https://commons.wikimedia.org/wiki/File:Nishi-Ogikubo_Station_(north_gate).jpg', 'Lombroso', 'Public domain'),
    hours: 'Streets always open · antique shops mostly from noon, many closed one weekday',
    history: "A quiet Chuo Line town between Ogikubo and Kichijoji, known for its antique dealers, second-hand bookshops and small independent restaurants. Tokyo Woman's Christian University stands to the north, and the town has an unhurried, residential feel.",
    highlights: ['Antique and old-tool shops scattered around the station', 'Second-hand bookshops', 'Long-running kissaten', 'Yakitori bars by the station'],
    tip: "The antique shops are spread over both sides of the station rather than on one street, so allow time to wander.",
    insider: "There is no single sight here — the pleasure is wandering between antique shops, bookshops and a long coffee. Locals often finish the day with yakitori by the station's south exit.",
    shops: [
      shop('Yakitori Ebisu', 'やきとり 戎 西荻南口店', 'bar', 'https://tabelog.com/tokyo/A1319/A131907/13000711/', 'Yakitori bar opened in 1973 right by the south exit; it grew by taking over the shops next door and is always full of locals.'),
      shop('Monozuki', '物豆奇', 'cafe', 'https://tabelog.com/tokyo/A1319/A131907/13012925/', 'Kissaten opened in 1975 north of the station — a long-time favourite in this antiques town.')
    ]
  }, {
    name: '西荻窪', hours: '通りはいつでも · 骨董店はおもに昼から、平日に1日休む店が多い',
    history: "荻窪と吉祥寺のあいだの静かな中央線の町。骨董店や古書店、小さな個人の飲食店が多いことで知られます。北には東京女子大学があり、落ち着いた住宅地の空気があります。",
    highlights: ['駅のまわりに散らばる骨董・古道具の店', '古書店', '長く続く喫茶店', '駅前の焼き鳥の店'],
    tip: "骨董店は一本の通りに並ぶのではなく駅の両側に散らばっているので、ゆっくり歩き回る時間をとりましょう。",
    insider: "ここには「これを見る」という名所はありません。骨董店や本屋をのぞき、ゆっくりコーヒーを飲むのがこの町の楽しみ方です。地元の人は南口の焼き鳥で一日を締めくくります。",
    shopNotes: ["1973年創業、南口すぐの焼き鳥の店。隣の店を取り込みながら広がり、いつも地元の人でいっぱいです。", "1975年創業、駅の北の喫茶店。骨董の町で長く愛されています。"]
  });

  local({
    id: 'tky_sancha', name: "Sangenjaya's Triangle", ja: '三軒茶屋・三角地帯', gq: '三軒茶屋駅', area: 'Sangenjaya',
    cats: ['food', 'night'], lat: 35.6435, lng: 139.6712, dur: 120, time: 'evening', cost: '¥¥', who: ['solo', 'couple'], late: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Sangenjaya%2C_Setagaya_City_-_panoramio.jpg/960px-Sangenjaya%2C_Setagaya_City_-_panoramio.jpg', 'https://commons.wikimedia.org/wiki/File:Sangenjaya,_Setagaya_City_-_panoramio.jpg', 'Nagono', 'CC BY-SA 3.0'),
    hours: 'Bars and restaurants mostly from evening until late',
    history: "Sangen-jaya means 'three teahouses': in the Edo period three teahouses stood where the road to Mt Oyama forked here. Today the wedge of land between Setagaya-dori and Tamagawa-dori, called the Sankaku Chitai (Triangle), is a maze of narrow lanes packed with small bars and eateries.",
    highlights: ['Tiny bars and izakaya in narrow lanes', 'Old kissaten by the station', 'Carrot Tower next to the station', 'A short ride from Shibuya on the Den-en-toshi Line'],
    tip: "Two stops from Shibuya. Walk the Triangle's lanes once before choosing — the best places have only a few seats.",
    insider: "The lanes of the Triangle are so narrow that two people can barely pass, and many bars hold fewer than ten guests; peek in, and if there is a seat, take it. Locals start with a coffee at an old kissaten and move into the Triangle after dark.",
    shops: [
      shop('Ajitome', '割烹 味とめ', 'food', 'https://tabelog.com/tokyo/A1317/A131706/13028645/', 'Izakaya-style kappo founded in 1968, with a long menu of seasonal fish and home-style dishes; a neighbourhood institution.'),
      shop('Kissa Seven', '喫茶店 セブン', 'cafe', 'https://tabelog.com/tokyo/A1317/A131706/13025723/', 'Kissaten opened in 1963 near the station, keeping its Showa-era interior.')
    ]
  }, {
    name: '三軒茶屋・三角地帯', hours: '飲み屋や食堂はおもに夕方から夜遅くまで',
    history: "三軒茶屋の名は、江戸時代、大山道の分かれ道に3軒の茶屋があったことに由来します。いまは世田谷通りと玉川通りに挟まれた三角形の一帯「三角地帯」に、細い路地と小さな飲み屋がぎっしり集まっています。",
    highlights: ['細い路地の小さなバーや居酒屋', '駅近くの昔ながらの喫茶店', '駅の隣のキャロットタワー', '渋谷から田園都市線ですぐ'],
    tip: "渋谷から2駅。いい店ほど席が少ないので、まず路地をひと回りしてから選びましょう。",
    insider: "三角地帯の路地は、人がすれ違うのがやっとの細さ。10席に満たない店も多いので、のぞいて席が空いていたら入りましょう。地元の人は、古い喫茶店でコーヒーを飲んでから、暗くなって三角地帯へ向かいます。",
    shopNotes: ["1968年創業の割烹居酒屋。季節の魚や家庭的な料理の品書きがずらりと並ぶ、町の名店です。", "1963年創業、駅近くの喫茶店。昭和の内装がそのまま残っています。"]
  });

  local({
    id: 'tky_kitasenju', name: 'Kita-Senju', ja: '北千住', gq: '北千住駅', area: 'Kita-Senju',
    cats: ['food', 'culture', 'night'], lat: 35.7495, lng: 139.8048, dur: 150, time: 'evening', cost: '¥', who: ['solo', 'budget'], late: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Senju_in_the_Musachi_provimce.jpg/960px-Senju_in_the_Musachi_provimce.jpg', 'https://commons.wikimedia.org/wiki/File:Senju_in_the_Musachi_provimce.jpg', 'Katsushika Hokusai', 'Public domain'),
    hours: 'Streets always open · izakaya from late afternoon',
    history: "Senju was the first post town on the Nikko and Oshu highways out of Nihonbashi, one of the four post towns around Edo. In 1689 the poet Matsuo Basho set out from here on the journey he wrote up as The Narrow Road to the Deep North. Today it is a busy rail hub with a famously cheap, cheerful drinking scene.",
    highlights: ['The old post-town street (Shukuba-machi-dori)', 'Izakaya alleys by the west exit', 'Old dango and wagashi shops', 'The Sumida River and its embankment to the south'],
    tip: "Come in the late afternoon: walk the old post-town street north from the station, then settle into an izakaya by the west exit.",
    insider: "Walk the Shukuba-machi-dori to find old shopfronts and markers of the post town between the chain stores, then cross into the lanes by the west exit. Locals drink here early — some of the most famous izakaya fill up soon after opening.",
    shops: [
      shop('Ohashi', '大はし', 'bar', 'https://tabelog.com/tokyo/A1324/A132402/13003767/', 'Izakaya founded in 1877, one of Tokyo\'s classic drinking halls, famous for its beef-and-tofu stew (niku-dofu).'),
      shop('Kadoya', 'かどや', 'sweets', 'https://tabelog.com/tokyo/A1324/A132402/13008735/', 'Dango shop opened in 1952 on the old post-town street, known as Yarikake-dango.')
    ]
  }, {
    name: '北千住', hours: '通りはいつでも · 居酒屋は夕方から',
    history: "千住は日光街道・奥州街道の日本橋から最初の宿場で、江戸四宿の一つでした。1689年、松尾芭蕉はここから『おくのほそ道』の旅に出ています。今はにぎやかな乗り換え駅で、安くて楽しい飲み屋の町として知られます。",
    highlights: ['旧日光街道の宿場町通り', '西口の居酒屋の路地', '老舗の団子や和菓子の店', '南の隅田川と土手'],
    tip: "夕方に来て、駅から北へ宿場町通りを歩き、西口の居酒屋に落ち着くのがおすすめです。",
    insider: "宿場町通りを歩くと、チェーン店のあいだに古い店構えや宿場の名残の碑が見つかります。そのあと西口の路地へ。地元の人は早い時間から飲むので、名店は開店してすぐに埋まります。",
    shopNotes: ["1877年創業。東京を代表する居酒屋の一つで、牛にこみと豆腐の「肉豆腐」が名物です。", "1952年創業、宿場町通りの団子の店。「槍かけだんご」で知られます。"]
  });

  local({
    id: 'tky_monnaka', name: 'Monzen-Nakacho & Fukagawa', ja: '門前仲町・深川', gq: '富岡八幡宮', area: 'Monzen-Nakacho',
    cats: ['temple', 'food', 'culture'], lat: 35.6719, lng: 139.7996, dur: 120, time: 'morning', cost: 'Free', who: ['solo', 'budget', 'easy'], early: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Tomioka_Hachiman_2022_2.jpg/960px-Tomioka_Hachiman_2022_2.jpg', 'https://commons.wikimedia.org/wiki/File:Tomioka_Hachiman_2022_2.jpg', 'Akonnchiroll', 'CC BY-SA 4.0'),
    hours: 'Shrine grounds always open · Fukagawa Fudo-do holds fire rituals several times a day',
    history: "The town grew up 'in front of the gate' of Tomioka Hachimangu, the largest Hachiman shrine of Edo, whose August festival is one of Edo's three great festivals. Sumo tournaments were first held here with official permission in 1684, so the shrine keeps the Yokozuna Monument. Next door, Fukagawa Fudo-do is the Tokyo branch of Naritasan Shinshoji.",
    highlights: ['Goma fire ritual at Fukagawa Fudo-do, with drums and chanting', 'The Yokozuna Monument carved with every grand champion\'s name', 'A temple-approach street of snack and sweet shops', 'Old izakaya with fresh fish at low prices'],
    tip: "Come in the morning for the first goma ritual at Fudo-do (anyone can sit in), then visit the shrine and walk on to Kiyosumi-Shirakawa.",
    insider: "Sit in on a goma ritual at Fukagawa Fudo-do: the monks feed a sacred fire to the sound of great drums, and you can hold your bag up to the flames for blessing. It is held five times a day. At Tomioka Hachimangu, look for the Yokozuna Monument in the grounds, where the name of each new grand champion is carved.",
    season: "The Fukagawa Hachiman Festival in mid-August is famous for spectators throwing water over the mikoshi carriers; the full procession is held every three years.",
    shops: [
      shop('Uosan Sakaba', '魚三酒場 富岡店', 'bar', 'https://tabelog.com/tokyo/A1313/A131303/13003007/', 'Fish izakaya opened in 1954 with a long counter, cheap and very fresh sashimi; queues form before opening.'),
      shop('Fukagawa Iseya', '深川 伊勢屋', 'sweets', 'https://tabelog.com/tokyo/A1313/A131303/13317765/', 'Long-established wagashi and inari-zushi shop; while its main shop is renovated (from 2026) it trades a few dozen metres away by Exit 1 of the station.')
    ]
  }, {
    name: '門前仲町・深川', hours: '神社の境内はいつでも · 深川不動堂の護摩は1日数回',
    history: "江戸最大の八幡宮・富岡八幡宮の門前に広がった町で、8月の深川八幡祭りは江戸三大祭りの一つです。1684年に初めて幕府の許しを得て勧進相撲が行われた地で、境内には横綱力士碑があります。隣の深川不動堂は成田山新勝寺の東京別院です。",
    highlights: ['太鼓と読経の響く深川不動堂の護摩', '歴代横綱の名を刻んだ横綱力士碑', 'おやつや甘味の店が並ぶ参道', '新鮮な魚を安く出す老舗の居酒屋'],
    tip: "朝いちばんの不動堂の護摩に参列し（誰でも入れます）、八幡宮へ。そのまま清澄白河まで歩くのがおすすめです。",
    insider: "深川不動堂の護摩に参列してみてください。大太鼓の響きのなか僧侶が火を焚き、かばんを炎にかざしてご加護をいただけます。護摩は1日5回。富岡八幡宮では境内の横綱力士碑を探してみましょう。新しい横綱が生まれるたびに名前が刻まれます。",
    season: "8月中旬の深川八幡祭りは、神輿の担ぎ手に観客が水をかける「水かけ祭り」として有名です。本祭りは3年に一度です。",
    shopNotes: ["1954年創業、長いカウンターの魚の居酒屋。安くて新鮮な刺身が名物で、開店前から行列ができます。", "老舗の和菓子といなり寿司の店。本店の改装中（2026年〜）は、駅1番出口近くの数十メートル離れた場所で営業しています。"]
  });

  local({
    id: 'tky_zoshigaya', name: 'Zoshigaya & Kishimojin', ja: '雑司が谷・鬼子母神', gq: '雑司ヶ谷鬼子母神堂', area: 'Zoshigaya',
    cats: ['temple', 'culture'], lat: 35.7203, lng: 139.7150, dur: 75, time: 'morning', cost: 'Free', who: ['solo', 'kids', 'budget', 'easy'], early: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Zoshigaya_Kishimojindo.jpg/960px-Zoshigaya_Kishimojindo.jpg', 'https://commons.wikimedia.org/wiki/File:Zoshigaya_Kishimojindo.jpg', 'Suikotei', 'CC BY-SA 4.0'),
    hours: 'Temple grounds open in the daytime',
    history: "Kishimojin-do, a hall of Homyo-ji temple dedicated to Kishimojin, the protector of children and safe childbirth, was built in the 17th century with a donation from the Hiroshima domain and became a national Important Cultural Property in 2016. The approach is lined with zelkova trees, and the old town around it survived as a quiet pocket just south of Ikebukuro.",
    highlights: ['The 17th-century hall with rich carvings', 'A huge old ginkgo tree, a protected natural monument', 'Kamikawaguchiya, a sweet shop in the grounds said to date from 1781', 'Zoshigaya Cemetery, where Natsume Soseki is buried'],
    tip: "Ride the Toden Arakawa Line (Tokyo Sakura Tram), the last remaining Toden streetcar line, to Kishibojin-mae stop, or walk 15 minutes from Ikebukuro.",
    insider: "In the temple grounds, the tiny Kamikawaguchiya is said to have been founded in 1781 — first as a candy shop — making it one of the oldest sweet shops in Japan; it still sells cheap dagashi snacks to local children. Combine the visit with a ride on the one-carriage tram, which runs right past the temple.",
    season: "The Oeshiki festival in October fills the approach with lantern processions and food stalls; the great ginkgo turns yellow in late November.",
    shops: [
      shop('Chiasma Coffee', 'キアズマ珈琲', 'cafe', 'https://tabelog.com/tokyo/A1305/A130502/13098184/', 'Small coffee house opened in 2009 near the tram stop, in a quiet residential corner — a favourite of locals.')
    ]
  }, {
    name: '雑司が谷・鬼子母神', hours: '境内は日中に',
    history: "子育てと安産の神・鬼子母神をまつる法明寺の鬼子母神堂は、17世紀に広島藩の寄進で建てられ、2016年に国の重要文化財に指定されました。参道にはケヤキ並木が続き、池袋のすぐ南にありながら、古い町並みが静かに残っています。",
    highlights: ['彫刻の美しい17世紀のお堂', '都の天然記念物の大イチョウ', '1781年創業と伝わる境内の駄菓子屋・上川口屋', '夏目漱石が眠る雑司ヶ谷霊園'],
    tip: "東京に残る唯一の都電、荒川線（東京さくらトラム）で鬼子母神前へ。池袋から歩いても15分ほどです。",
    insider: "境内の小さな上川口屋は1781年創業と伝わり、はじめは飴屋でした。日本でもっとも古い駄菓子屋の一つで、今も近所の子どもたちに安い駄菓子を売っています。お寺のすぐそばを走る1両の都電に乗る楽しみと組み合わせてください。",
    season: "10月の御会式（おえしき）には、万灯の行列と露店が参道を埋めます。大イチョウは11月下旬に黄葉します。",
    shopNotes: ["2009年開店、都電の停留場近くの小さな喫茶店。静かな住宅街の一角で、地元の人に愛されています。"]
  });

  local({
    id: 'tky_jujo', name: 'Jujo Ginza Shopping Street', ja: '十条銀座商店街', gq: '十条銀座商店街', area: 'Jujo',
    cats: ['food', 'culture'], lat: 35.7603, lng: 139.7222, dur: 75, time: 'any', cost: '¥', who: ['kids', 'budget', 'easy'], rain: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Jujo_Ginza_Shopping_Mall_south_entrance_2024-09-15.jpg/960px-Jujo_Ginza_Shopping_Mall_south_entrance_2024-09-15.jpg', 'https://commons.wikimedia.org/wiki/File:Jujo_Ginza_Shopping_Mall_south_entrance_2024-09-15.jpg', 'Asanagi', 'CC0'),
    hours: 'Arcade always open · shops roughly morning to evening',
    history: "A covered shopping street of about 200 shops running north from Jujo Station, which began to form in the early 20th century. The arcade roof was added in 1977–1979, so it is a good walk even in the rain. It continues into the Jujo Fujimi Ginza street beyond.",
    highlights: ['A covered arcade — fine on rainy days', 'Ready-made side dishes at local prices', 'Old izakaya near the station', 'Everyday north-Tokyo life'],
    tip: "On the JR Saikyo Line, two stops from Ikebukuro. Come around 4–6 p.m., when locals shop for dinner.",
    insider: "Jujo Ginza is where north-Tokyo families buy their dinner, so the side-dish shops are busiest in the late afternoon. Walk to the far end and keep going into Jujo Fujimi Ginza, then come back for a drink at one of the old izakaya by the station.",
    shops: [
      shop('Taishu Sakaba Saito', '大衆酒場 斎藤', 'bar', 'https://tabelog.com/tokyo/A1323/A132304/13003785/', 'Izakaya founded in 1928 near Jujo Station, one of Tokyo\'s best-loved old drinking halls, with cheap home-style dishes.'),
      shop('Souzai Miyahara', '惣菜みやはら 十条銀座店', 'food', 'https://tabelog.com/tokyo/A1323/A132304/13155978/', 'Side-dish shop in the arcade — fried foods and simmered dishes to take away, the everyday food of the street.')
    ]
  }, {
    name: '十条銀座商店街', hours: 'アーケードはいつでも · 店はおよそ朝〜夕方',
    history: "十条駅から北へ延びる、約200軒のアーケード商店街です。20世紀のはじめごろから商店が並びはじめ、1977〜1979年にアーケードが整備されたので、雨の日も歩けます。その先は十条富士見銀座へ続きます。",
    highlights: ['雨でも歩けるアーケード', '地元の値段の惣菜', '駅近くの老舗の居酒屋', '北区のふだんの暮らし'],
    tip: "JR埼京線で池袋から2駅。地元の人が夕飯の買いものをする16〜18時ごろがおすすめです。",
    insider: "十条銀座は北区の家庭の夕飯を支える商店街で、惣菜の店は夕方がいちばんにぎわいます。端まで歩いたら十条富士見銀座へ足をのばし、帰りに駅近くの老舗の居酒屋で一杯を。",
    shopNotes: ["1928年創業、十条駅近くの居酒屋。東京で愛される古い大衆酒場の一つで、安い家庭的な料理がそろいます。", "アーケードの惣菜店。揚げものや煮ものを持ち帰れる、商店街のふだんの味です。"]
  });

  local({
    id: 'tky_akabane', name: 'Akabane', ja: '赤羽', gq: '赤羽一番街商店街', area: 'Akabane',
    cats: ['food', 'night'], lat: 35.7781, lng: 139.7208, dur: 120, time: 'any', cost: '¥', who: ['solo', 'budget'], late: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Akabane_%E8%B5%A4%E7%BE%BD_%2850296700956%29.jpg/960px-Akabane_%E8%B5%A4%E7%BE%BD_%2850296700956%29.jpg', 'https://commons.wikimedia.org/wiki/File:Akabane_%E8%B5%A4%E7%BE%BD_(50296700956).jpg', 'nakashi', 'CC BY-SA 2.0'),
    hours: 'Streets always open · many bars open from daytime',
    history: "Akabane, at Tokyo's northern edge by the Arakawa River, is a big rail junction towards Saitama. Its east side, around the Akabane Ichibangai shopping street, is famous among Tokyoites as the place to drink cheaply from the daytime in old-style bars.",
    highlights: ['Akabane Ichibangai shopping street', 'Standing bars and old izakaya', 'Eel and carp dishes at a famous daytime bar', 'Quick access from Shinjuku and Ikebukuro'],
    tip: "Fast trains on the Saikyo and Shonan-Shinjuku lines reach Akabane quickly from Shinjuku and Ikebukuro. Bring cash — many small bars don't take cards.",
    insider: "Akabane is known as a town where you can start drinking in the daytime, and the counters are busy long before evening. Start at a classic daytime bar, then try one standing bar for a single drink and move on — hopping is the Akabane way.",
    shops: [
      shop('Marumasuya', '鯉とうなぎのまるます家 総本店', 'bar', 'https://tabelog.com/tokyo/A1323/A132305/13003778/', 'Daytime drinking institution opened in 1950, known for eel and carp dishes — try koi no arai (sliced raw carp).'),
      shop('Tachinomi Ikoi', '立飲みいこい 本店', 'bar', 'https://tabelog.com/tokyo/A1323/A132305/13136693/', 'Cheap standing bar by the station where you pay as you order — the classic first stop of an Akabane bar hop.')
    ]
  }, {
    name: '赤羽', hours: '通りはいつでも · 昼から開いている飲み屋が多い',
    history: "東京の北の端、荒川のそばの赤羽は、埼玉方面へ向かう大きな乗り換え駅です。東口の赤羽一番街のあたりは、昔ながらの店で昼から安く飲める町として東京の人に知られています。",
    highlights: ['赤羽一番街商店街', '立ち飲みと老舗の居酒屋', '昼から飲める名店のうなぎと鯉', '新宿・池袋からすぐ'],
    tip: "埼京線や湘南新宿ラインで新宿・池袋からすぐです。小さな店は現金だけのことが多いので、現金を持って。",
    insider: "赤羽は「昼から飲める町」として知られ、夕方よりずっと前からカウンターがにぎわいます。まず昼から開く名店に入り、立ち飲みで1杯ずつ飲んで次の店へ——はしごが赤羽流です。",
    shopNotes: ["1950年創業、昼から飲める名店。うなぎと鯉の料理で知られ、鯉のあらいが名物です。", "駅近くの安い立ち飲み。注文ごとに払うスタイルで、赤羽のはしご酒の最初の1軒に。"]
  });

  // ---------- Plans ----------
  window.PLANS.push(
    { id: 'tky_localDay', region: R, icon: '🏮', tags: ['culture', 'food'], start: 8, stops: ['tky_monnaka', 'tky_kiyosumi', 'tky_kuramae', 'tky_kitasenju'] },
    { id: 'tky_soloChuo', region: R, group: 'who', who: 'solo', icon: '📚', tags: ['pop', 'food'], start: 10, stops: ['inokashira', 'tky_nishiogi', 'tky_koenji'] },
    { id: 'tky_amTodoroki', region: R, group: 'morning', icon: '🍃', tags: ['nature', 'temple'], start: 8, stops: ['tky_todoroki'] }
  );
  Object.assign(window.REGION_TEXT.en.plans, {
    tky_localDay: { title: 'Tokyo through local eyes', desc: 'Start with the morning fire ritual in Fukagawa, stroll a Mitsubishi founder\'s garden and the coffee streets of Kiyosumi-Shirakawa, browse the workshops of Kuramae, and end the day in the old post town of Kita-Senju with the locals at an izakaya.' },
    tky_soloChuo: { title: 'Solo along the Chuo Line', desc: 'A morning walk round Inokashira Pond, antiques and a long coffee in Nishi-Ogikubo, then vintage shops and an evening drink in Koenji — three stops on one train line.' },
    tky_amTodoroki: { title: 'Morning in Todoroki Valley', desc: 'A cool forest walk along a stream in the middle of the city, ending with matcha at Todoroki Fudo above the trees.' }
  });
  Object.assign(TJ.plans, {
    tky_localDay: { title: '地元目線の東京', desc: '朝は深川不動堂の護摩から。三菱の創業者の庭園と清澄白河のコーヒーの町を歩き、蔵前のものづくりの店をのぞいて、夜は宿場町・北千住の居酒屋で地元の人と一杯。' },
    tky_soloChuo: { title: 'ひとりで中央線さんぽ', desc: '朝は井の頭池をひと回り、西荻窪で骨董とゆっくりコーヒー、夕方からは高円寺の古着屋と一杯。中央線の3つの町をめぐります。' },
    tky_amTodoroki: { title: '等々力渓谷の朝さんぽ', desc: '都会の真ん中の渓流沿いを涼しい森の中で歩き、木々を見下ろす等々力不動尊の茶屋で抹茶を。' }
  });
  Object.assign(TJ.areas, {
    'Kiyosumi-Shirakawa': '清澄白河', Kuramae: '蔵前', Togoshi: '戸越', Todoroki: '等々力', Koenji: '高円寺', 'Nishi-Ogikubo': '西荻窪',
    Sangenjaya: '三軒茶屋', 'Kita-Senju': '北千住', 'Monzen-Nakacho': '門前仲町', Zoshigaya: '雑司が谷', Jujo: '十条', Akabane: '赤羽'
  });

})();
