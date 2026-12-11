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

  local({
    id: 'tky_ningyocho', name: 'Ningyocho & Suitengu Shrine', ja: '人形町・水天宮', gq: '水天宮', area: 'Ningyocho',
    cats: ['culture', 'food', 'temple'], lat: 35.6836, lng: 139.7850, dur: 90, time: 'any', cost: '¥', who: ['solo', 'couple', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Tokyo_Suitengu_201604a.jpg/960px-Tokyo_Suitengu_201604a.jpg', 'https://commons.wikimedia.org/wiki/File:Tokyo_Suitengu_201604a.jpg', 'tak1701d', 'CC BY-SA 3.0'),
    hours: 'Shrine grounds open daily (check the official site for times) · shops roughly late morning to early evening',
    history: "Suitengu began in 1818 at the Edo mansion of the Arima lords of Kurume and moved here, to the site of another Arima residence, in 1872. Since the Edo period people have come to pray for safe childbirth and for children. The shrine was rebuilt on a quake-proof base and reopened in April 2016. The neighbouring town of Ningyocho ('puppet town') is said to take its name from the puppeteers who once lived here.",
    highlights: ['Suitengu, the shrine for safe childbirth', 'Old shops along Amazake-yokocho lane', 'Taiyaki and roasted hojicha to eat walking', 'Quiet back streets of old Nihonbashi'],
    tip: "On 'dog days' (inu no hi) in the old calendar, the shrine fills with expectant families; pick another day if you only want to look around.",
    insider: "In the Edo period this was Tokyo's theatre district: the Nakamura-za and Ichimura-za kabuki theatres stood in the blocks just west of Ningyocho-dori until a fire in 1841, after which the shogunate moved them out to Asakusa. The street name Omon-dori is a leftover from the original Yoshiwara pleasure quarter, which was also here before it was moved. At Suitengu, look for the 'kodakara inu' statue of a dog with its puppy, and the kappa statue for safe birth and child-rearing.",
    shops: [
      shop('Yanagiya', '柳屋', 'sweets', 'https://tabelog.com/tokyo/A1302/A130204/13003065/', 'Taiyaki stand counted among the three great taiyaki shops of Tokyo — thin, crisp shells baked one by one. Expect a queue; closed Sundays and Mondays.'),
      shop('Morinoen', '森乃園', 'shop', 'https://tabelog.com/tokyo/A1302/A130204/13041947/', 'Hojicha tea shop on Amazake-yokocho, founded in 1914, that roasts its leaves in the shop — you can smell it from the street. Try the hojicha soft-serve.')
    ]
  }, {
    name: '人形町・水天宮', hours: '境内は毎日（時間は公式サイトで確認） · 店はおよそ昼前〜夕方',
    history: "水天宮は1818年、久留米藩主・有馬家の江戸屋敷で始まり、1872年に有馬家の別の屋敷跡だった今の場所へ移りました。江戸時代から安産・子授けの神様として親しまれています。社殿は免震構造で建て替えられ、2016年4月に再び参拝できるようになりました。となりの人形町は、人形遣いが多く住んでいたことが名前の由来とされています。",
    highlights: ['安産・子授けの水天宮', '甘酒横丁の老舗', '食べ歩きのたい焼きと焙じたてのほうじ茶', '日本橋らしい静かな裏通り'],
    tip: "戌の日は安産祈願の家族でとても混みます。見て回るだけなら別の日がおすすめです。",
    insider: "江戸時代、ここは芝居の町でした。人形町通りのすぐ西の一帯に中村座・市村座の芝居小屋があり、1841年の火事のあと幕府の命で浅草（猿若町）へ移されました。「大門通り」という名は、移転する前の元吉原がこのあたりにあった名残です。水天宮では、子犬を連れた「子宝いぬ」や「安産子育河童」の像を探してみてください。",
    shopNotes: ["東京三大たい焼きの一つに数えられる店。一匹ずつ焼く皮が薄くパリッとしています。行列は覚悟で。日・月曜休み。", "1914年創業、甘酒横丁のほうじ茶専門店。店内で茶葉を焙じていて、通りまで香りが届きます。ほうじ茶ソフトをぜひ。"]
  });

  local({
    id: 'tky_jinbocho', name: 'Jimbocho Book Town', ja: '神保町の古書店街', gq: '神保町駅', area: 'Jimbocho',
    cats: ['culture', 'food'], lat: 35.6959, lng: 139.7577, dur: 120, time: 'any', cost: 'Free', rain: true, who: ['solo', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Used_bookstore_in_Jinb%C5%8Dch%C5%8D_001.jpg/960px-Used_bookstore_in_Jinb%C5%8Dch%C5%8D_001.jpg', 'https://commons.wikimedia.org/wiki/File:Used_bookstore_in_Jinb%C5%8Dch%C5%8D_001.jpg', '007 Tanuki', 'CC BY-SA 2.0'),
    hours: 'Streets always open · bookshops roughly late morning to early evening, many closed Sundays or holidays',
    history: "One of the largest book districts in the world, made up mostly of small new and second-hand bookshops. After a fire in 1913, a teacher named Iwanami Shigeo opened a used bookshop on the burnt-out site — the start of the publisher Iwanami Shoten — and students and scholars followed. Today the area is also famous for its curry restaurants and old coffee houses.",
    highlights: ['Second-hand bookshops by specialist subject', 'Bargain carts outside the shops', 'Old kissaten coffee houses', 'Curry, the unofficial food of the book town'],
    tip: "Many bookshops close on Sundays and holidays, so come on a weekday or Saturday. Each shop specialises — art, film, old maps, foreign books — so look at the signs before going in.",
    insider: "Notice that most bookshops on the south side of Yasukuni-dori face north: it keeps direct sunlight off the books. After browsing, do as the locals do and read your new old book over coffee in a kissaten, then have curry — the area has a dense concentration of curry restaurants and holds its own curry contest.",
    season: "The Kanda Used Book Festival fills Yasukuni-dori with book carts every autumn (in 2026, late October to 1 November).",
    shops: [
      shop('Ladrio', 'ラドリオ', 'cafe', 'https://tabelog.com/tokyo/A1310/A131003/13006555/', 'Coffee house opened in 1949 in a lane off the main street, known as the birthplace of Japan\'s Vienna coffee (coffee topped with cream). Closed Tuesdays.'),
      shop('Kyoeido', 'スマトラカレー 共栄堂', 'food', 'https://visit-chiyoda.tokyo/app/spot/detail/350', 'Basement curry house founded in 1924, said to be the oldest in Jimbocho — a dark, spicy "Sumatra curry" made without flour. Closed Sundays.')
    ]
  }, {
    name: '神保町の古書店街', hours: '通りはいつでも · 書店はおよそ昼前〜夕方、日曜・祝日休みの店が多い',
    history: "世界最大級の書店街で、その多くは小さな新刊書店や古書店です。1913年の大火のあと、教師だった岩波茂雄が焼け跡に古書店を開き、それが岩波書店の始まりになりました。そこへ学生や学者が集まり、町が育ちました。今はカレーの店と昔ながらの喫茶店の町としても知られています。",
    highlights: ['分野ごとに専門のある古書店', '店先の均一本のワゴン', '老舗の喫茶店', '本の町のもう一つの名物、カレー'],
    tip: "日曜・祝日に休む書店が多いので、平日か土曜に。美術・映画・古地図・洋書など店ごとに専門があるので、看板を見てから入りましょう。",
    insider: "靖国通りの南側の古書店は、多くが北向きに店を構えています。本に直射日光が当たって傷むのを防ぐためです。本を買ったら、地元の人のように喫茶店で読み、それからカレーを。このあたりはカレー店が集まっていて、町のカレーグランプリまで開かれています。",
    season: "毎年秋に「神田古本まつり」があり、靖国通りに本のワゴンが並びます（2026年は10月下旬〜11月1日）。",
    shopNotes: ["1949年開店、大通りから入った路地の喫茶店。ウインナーコーヒー（生クリームをのせたコーヒー）発祥の店として知られます。火曜定休。", "1924年創業、神保町で最も古いとされる地下のカレー店。小麦粉を使わない黒くスパイシーな「スマトラカレー」が名物です。日曜定休。"]
  });

  local({
    id: 'tky_koishikawa', name: 'Koishikawa Botanical Garden', ja: '小石川植物園', gq: '小石川植物園', area: 'Koishikawa',
    cats: ['nature', 'culture'], lat: 35.7192, lng: 139.7454, dur: 90, time: 'morning', cost: '¥', who: ['solo', 'couple', 'kids'], yearEnd: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Koishikawa_Botanical_Gardens_20211106.jpg/960px-Koishikawa_Botanical_Gardens_20211106.jpg', 'https://commons.wikimedia.org/wiki/File:Koishikawa_Botanical_Gardens_20211106.jpg', 'Suicasmo', 'CC BY-SA 4.0'),
    hours: '9:00–16:30 · closed days vary — check the official site',
    history: "In 1684 the shogunate moved its herb garden here, to a villa of Tokugawa Tsunayoshi. In 1722 a free clinic for the poor, the Koishikawa Yojosho, was opened inside it — the setting of the story and Kurosawa film Red Beard. Since 1877 it has belonged to the University of Tokyo, and it is now one of the oldest botanical gardens in Japan, about 16 hectares of slopes, woods and a Japanese garden.",
    highlights: ['A large Japanese garden with a pond at the bottom of the slope', "Grafts of 'Newton's apple tree' and 'Mendel's grape'", 'The ginkgo in which plant sperm was discovered', 'The well left from the Edo-period clinic'],
    tip: "The nearest stations are Hakusan (Mita Line) and Myogadani (Marunouchi Line). Wear walking shoes — the garden sits on a slope with unpaved paths.",
    insider: "Look for the well near the old clinic site: it dates from the Yojosho days and was used for drinking water after the 1923 earthquake. Scientists come for the historic trees — a ginkgo where sperm cells were first found in a seed plant, and grafts from Newton's apple tree and Mendel's grape vine. Most visitors stay at the top; walk down to the Japanese garden at the bottom, which is the quietest part.",
    season: "Cherry blossoms in late March, calmer than the big parks; the big ginkgo and maples turn in late November.",
    shops: [
      shop('Ikkoan', '一幸庵', 'sweets', 'https://tabelog.com/tokyo/A1323/A132302/13005076/', 'Wagashi shop opened in 1977 near Myogadani Station, whose master is respected even in the world of Western pastry; famous for warabi-mochi. Open Wednesday to Saturday only.')
    ]
  }, {
    name: '小石川植物園', hours: '9:00〜16:30 · 休園日は公式サイトで確認',
    history: "1684年、幕府の薬草園が徳川綱吉の別邸だったこの地に移されました。1722年には園内に貧しい人のための診療所「小石川養生所」が開かれ、山本周五郎の小説や黒澤明の映画『赤ひげ』の舞台になりました。1877年から東京大学の植物園となり、斜面や林、日本庭園を含む約16ヘクタールの、日本有数の古い植物園です。",
    highlights: ['斜面の下にある池のある日本庭園', '「ニュートンのリンゴ」と「メンデルのブドウ」', '精子発見のイチョウ', '養生所の時代から残る井戸'],
    tip: "最寄りは白山駅（三田線）と茗荷谷駅（丸ノ内線）。斜面に土の道が多いので歩きやすい靴で。",
    insider: "養生所の跡近くにある井戸を探してみてください。養生所の時代のもので、1923年の関東大震災では飲み水として使われました。研究者が見に来るのは歴史のある木々です。種子植物で初めて精子が見つかったイチョウ、ニュートンのリンゴの木やメンデルのブドウを接ぎ木したもの。多くの人は上の方だけで帰りますが、坂を下りた先の日本庭園がいちばん静かです。",
    season: "3月下旬の桜は、大きな公園より落ち着いて見られます。大イチョウやカエデは11月下旬に色づきます。",
    shopNotes: ["1977年創業、茗荷谷駅近くの和菓子店。主人は洋菓子の世界からも注目される職人で、わらび餅が名物です。営業は水〜土曜のみ。"]
  });

  local({
    id: 'tky_tateishi', name: 'Tateishi', ja: '立石', gq: '立石仲見世', area: 'Tateishi',
    cats: ['food', 'night', 'culture'], lat: 35.7383, lng: 139.8486, dur: 120, time: 'any', cost: '¥', who: ['solo', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Tateishi_ekidori_shopping_street_katsushika_2014.jpg/960px-Tateishi_ekidori_shopping_street_katsushika_2014.jpg', 'https://commons.wikimedia.org/wiki/File:Tateishi_ekidori_shopping_street_katsushika_2014.jpg', 'Kentin', 'CC BY-SA 4.0'),
    hours: 'Streets always open · many bars open from mid-afternoon; some close early once sold out',
    history: "A working-class town in Katsushika that grew fast after the war; a covered market, today's Tateishi Nakamise, formed on the south side of Keisei-Tateishi Station. It is known as a 'senbero' town where a few coins buy a drink and snacks. The area around the station is now being redeveloped along with the elevation of the Keisei Oshiage Line, and shops on the north side closed or moved before work began in 2023.",
    highlights: ['The narrow Tateishi Nakamise arcade', 'Motsu-yaki (grilled offal) bars that open in the afternoon', 'Cheap old-style izakaya', 'The little stone that gave the town its name'],
    tip: "The famous bars open in the afternoon and close early — come on a weekday from about 2 p.m. Bring cash.",
    insider: "The name Tateishi ('standing stone') comes from a real stone, Tateishi-sama, kept in a small shrine beside a children's park in Tateishi 8-chome. In the Edo period it stood over 60 cm high; today only a few centimetres show, because people chipped off pieces as charms and the ground has sunk. Because of the redevelopment, the old townscape around the station is changing — this is a place to see while it lasts.",
    shops: [
      shop('Uchida', '宇ち多゛', 'bar', 'https://tabelog.com/tokyo/A1324/A132403/13003087/', 'Legendary motsu-yaki bar in the Nakamise arcade, with its own shorthand for ordering. Weekdays from 14:00, Saturdays only in the morning, closed Sundays and holidays; it ends when sold out.')
    ]
  }, {
    name: '立石', hours: '通りはいつでも · 昼過ぎから開く飲み屋が多く、売り切れで早じまいする店も',
    history: "戦後に人口が急に増えた葛飾区の下町です。京成立石駅の南側にアーケードの市場ができ、今の立石仲見世になりました。少しのお金で飲める「せんべろの町」として知られています。今は京成押上線の高架化とあわせて駅前の大きな再開発が進み、北口の店は2023年の工事開始の前に閉店や移転をしました。",
    highlights: ['狭いアーケードの立石仲見世', '昼過ぎから開くもつ焼きの店', '安い昔ながらの居酒屋', '町の名前になった小さな石'],
    tip: "名店は昼過ぎに開いて早く閉まります。平日の14時ごろからがおすすめ。現金を持って。",
    insider: "「立石」という地名は、立石八丁目の児童遊園の横の小さな祠に祀られた「立石様」という石から来ています。江戸時代には60cm以上あったのに、今は地面から数cmしか出ていません。かけらをお守りに削り取る人が多かったことや、地盤沈下のためです。再開発で駅前の風景は変わりつつあるので、見ておくなら今のうちです。",
    shopNotes: ["仲見世にある伝説的なもつ焼きの店。独特の注文の言い方があります。平日は14時から、土曜は午前のみ、日・祝休み。売り切れたら終わりです。"]
  });

  local({
    id: 'tky_horikiri', name: 'Horikiri Iris Garden', ja: '堀切菖蒲園', gq: '堀切菖蒲園', area: 'Horikiri',
    cats: ['nature', 'culture'], lat: 35.7424, lng: 139.8260, dur: 60, time: 'morning', cost: 'Free', who: ['easy', 'budget', 'couple'], yearEnd: true, early: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Horikiri_Shobuen_20100613.jpg/960px-Horikiri_Shobuen_20100613.jpg', 'https://commons.wikimedia.org/wiki/File:Horikiri_Shobuen_20100613.jpg', 'Tak1701d', 'Public domain'),
    hours: 'About 9:00–17:00, longer in June · closed over New Year (check the official site)',
    history: "Iris growing in Horikiri goes back at least to the Edo period, when the gardens here were drawn by ukiyo-e artists including Utagawa Hiroshige. Before the war there were several iris gardens in the area; Tokyo bought one of them, Horikiri-en, in 1959, and it has been run by Katsushika Ward since 1975. About 200 varieties and 6,000 plants of Japanese iris grow here, including old Edo types.",
    highlights: ['About 200 varieties of Japanese iris', 'Old Edo-type irises', 'The Horikiri Iris Festival in June', 'Free entry'],
    tip: "From Horikiri-Shobuen Station on the Keisei Main Line it is about 10 minutes' walk. In June, come right at opening, before the crowds and the heat.",
    insider: "This is the garden Hiroshige painted in his One Hundred Famous Views of Edo — the irises were already an outing for Edo townspeople. Outside June it is a small, almost empty garden; locals use it as a quiet bench in the neighbourhood, and it is a good start to a walk along the Arakawa embankment nearby.",
    season: "Irises peak in mid-June, during the Horikiri Katsushika Iris Festival (early to about 20 June), when hours are extended."
  }, {
    name: '堀切菖蒲園', hours: 'およそ9:00〜17:00、6月は延長 · 年末年始休み（公式サイトで確認）',
    history: "堀切の花菖蒲づくりは少なくとも江戸時代にさかのぼり、歌川広重ら浮世絵師にも描かれました。戦前には周辺にいくつもの菖蒲園がありましたが、そのうちの「堀切園」を1959年に東京都が買い取って公開し、1975年からは葛飾区が管理しています。江戸系の貴重な品種を含む約200種・6,000株の花菖蒲が植えられています。",
    highlights: ['約200種の花菖蒲', '江戸系の古い品種', '6月の堀切菖蒲まつり', '入園無料'],
    tip: "京成本線・堀切菖蒲園駅から歩いて約10分。6月は混雑と暑さを避けて開園直後に。",
    insider: "広重が『名所江戸百景』に描いたのがこの堀切の花菖蒲で、江戸の町人にとってもすでに行楽の場所でした。6月以外は小さく人の少ない庭園で、地元の人は近所のベンチのように使っています。近くの荒川の土手さんぽの出発点にもちょうどよい場所です。",
    season: "見ごろは6月中旬。6月上旬〜20日ごろの「堀切かつしか菖蒲まつり」の期間は開園時間が延びます。"
  });

  local({
    id: 'tky_kyojima', name: 'Kyojima & Kirakira Tachibana Street', ja: '京島・キラキラ橘商店街', gq: 'キラキラ橘商店街', area: 'Kyojima',
    cats: ['culture', 'food'], lat: 35.7131, lng: 139.8231, dur: 90, time: 'morning', cost: '¥', who: ['solo', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Kirakira_Tachibana_Shopping_street_01.jpg/960px-Kirakira_Tachibana_Shopping_street_01.jpg', 'https://commons.wikimedia.org/wiki/File:Kirakira_Tachibana_Shopping_street_01.jpg', 'Suikotei', 'CC BY-SA 4.0'),
    hours: 'Street always open · shops mostly morning to early evening',
    history: "Kyojima, about 1 km east of Tokyo Skytree, suffered relatively little in the 1923 earthquake and the wartime air raids. As a result, row houses (nagaya) from the Taisho and early Showa eras still stand here, mixed with small workshops along narrow alleys. Its main street is the roughly 400 m Kirakira Tachibana shopping street.",
    highlights: ['Pre-war wooden row houses and alleys', 'An everyday shopping street with old shops', 'A revived Taisho-era bakery', 'New cafés in old shop buildings'],
    tip: "From Keisei-Hikifune or Hikifune Station it is about 10 minutes' walk. Morning is best: the old bakery opens early and some shops close by mid-afternoon.",
    insider: "Step a few metres off the shopping street and you are among the wooden row houses that make Kyojima special — the 2-chome and 3-chome blocks are ranked among the most earthquake-vulnerable in Tokyo exactly because so many old houses survive. These are people's homes, so walk quietly. Sumida Ward and the street run a scheme that turns empty shops into new businesses, which is why old storefronts now hold cafés.",
    shops: [
      shop('Hatoya Bakery', 'ハト屋パン店', 'food', 'https://san-tatsu.jp/spots/91809/', 'Koppe-pan (soft bread roll) bakery dating from the Taisho era, closed in 2017 and reopened in 2020 by a new owner who kept the old wooden shop. Opens early on weekdays; closed Fridays.'),
      shop('Machiyasu', 'ホットケーキ&生パスタ マチヤス', 'cafe', 'https://san-tatsu.jp/spots/131350/', 'Former fruit shop (founded 1924) turned café in 2020 by the founders\' grandchild — thick hotcakes griddled on copper and fruit sherbet. Closed Tuesdays.')
    ]
  }, {
    name: '京島・キラキラ橘商店街', hours: '通りはいつでも · 店はおもに朝〜夕方',
    history: "東京スカイツリーから東へ約1kmの京島は、関東大震災や戦争中の空襲の被害が比較的少なかった町です。そのため大正から昭和はじめの長屋が、細い路地沿いに小さな工場とまじって今も残っています。町の中心は全長約400mの「キラキラ橘商店街」です。",
    highlights: ['戦前の木造長屋と路地', '老舗が残るふだんの商店街', 'よみがえった大正からのパン屋', '古い店を生かした新しいカフェ'],
    tip: "京成曳舟駅・曳舟駅から歩いて約10分。老舗のパン屋は朝早く開き、昼過ぎに閉まる店もあるので午前中がおすすめです。",
    insider: "商店街から数メートル入るだけで、京島らしい木造長屋の路地に出ます。京島二丁目・三丁目は、古い家が多く残るからこそ、都内で建物倒壊の危険度が最も高い地域に数えられています。人の住まいなので静かに歩きましょう。墨田区と商店街が空き店舗を新しい店に貸し出す取り組みをしていて、古い店構えにカフェが入っているのはそのためです。",
    shopNotes: ["大正時代から続いたコッペパンの店。2017年にいったん閉店し、2020年に新しい店主が古い木造の店のまま再開しました。平日は朝早くから。金曜定休。", "1924年創業の果物店を、創業者の孫が2020年にカフェにした店。銅板で焼く厚いホットケーキと果物のシャーベットが名物です。火曜定休。"]
  });

  local({
    id: 'tky_torigoe', name: 'Torigoe Shrine & Okazu Yokocho', ja: '鳥越神社・おかず横丁', gq: '鳥越神社', area: 'Torigoe',
    cats: ['temple', 'food', 'culture'], lat: 35.7019, lng: 139.7856, dur: 60, time: 'any', cost: 'Free', who: ['solo', 'budget', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/%E9%B3%A5%E8%B6%8A%E7%A5%9E%E7%A4%BE%E7%A4%BE%E6%AE%BF20220423-P1350761.jpg/960px-%E9%B3%A5%E8%B6%8A%E7%A5%9E%E7%A4%BE%E7%A4%BE%E6%AE%BF20220423-P1350761.jpg', 'https://commons.wikimedia.org/wiki/File:%E9%B3%A5%E8%B6%8A%E7%A5%9E%E7%A4%BE%E7%A4%BE%E6%AE%BF20220423-P1350761.jpg', 'くろふね', 'CC BY 4.0'),
    hours: 'Shrine grounds always open · shops in the alley roughly morning to evening, many closed Sundays',
    history: "Torigoe Shrine is traditionally dated to 651 and enshrines Yamato Takeru. A later legend says a white bird showed Minamoto no Yoriyoshi and his son a shallow ford here — hence 'Torigoe', 'bird crossing'. A few minutes away, Okazu Yokocho ('side-dish alley') is a 230 m street of food shops that grew up to feed the many small factories of the area.",
    highlights: ['A quiet neighbourhood shrine with a 1,300-year tradition', "Okazu Yokocho, Tokyo's 'side-dish alley'", 'Miso, pickles and simmered dishes sold by weight', 'Walkable from Kuramae and Asakusabashi'],
    tip: "It is about 10 minutes' walk from Kuramae Station — easy to add to a Kuramae walk. Shops in the alley close on Sundays and holidays, so come on a weekday or Saturday.",
    insider: "Okazu Yokocho got its name because families in this district of small workshops bought their dinner side dishes here; at its busiest it is said to have had over a hundred food shops. Today far fewer remain, but the old miso and pickle shops still sell from wooden barrels. If you are here in June, the Torigoe Festival's huge 'Senkan' portable shrine, said to be one of the heaviest in Tokyo, returns to the shrine at 9 p.m. surrounded by tall paper lanterns.",
    season: "Torigoe Matsuri is held on the Saturday and Sunday nearest 9 June; the night-time return of the main mikoshi is the highlight. Tondo-yaki (burning of New Year decorations) on 8 January.",
    shops: [
      shop('Gunji Miso Tsukemono-ten', '郡司味噌漬物店', 'shop', 'https://www.takashimaya.co.jp/store/special/ajihyaku/intro05.html', 'Miso specialist in Okazu Yokocho founded in 1957, selling naturally brewed miso from breweries all over Japan out of wooden barrels; trusted by Japanese restaurant chefs.')
    ]
  }, {
    name: '鳥越神社・おかず横丁', hours: '境内はいつでも · 横丁の店はおよそ朝〜夕方、日曜休みが多い',
    history: "鳥越神社は651年の創建と伝わり、日本武尊を祀ります。のちに源頼義・義家父子が白い鳥に浅瀬を教えられて川を渡ったという言い伝えから「鳥越」の名になったといわれます。歩いて数分の「おかず横丁」は、まわりに多かった町工場で働く人たちの食卓を支えた、延長約230mの食べもの屋の通りです。",
    highlights: ['1300年の言い伝えをもつ町の神社', '東京の「おかず横丁」', '量り売りの味噌・漬物・煮もの', '蔵前・浅草橋から歩ける'],
    tip: "蔵前駅から歩いて約10分。蔵前さんぽに足しやすい場所です。横丁の店は日曜・祝日休みが多いので、平日か土曜に。",
    insider: "おかず横丁の名は、町工場の多いこの地域で、家族がここで夕飯のおかずを買ったことから。最盛期には惣菜の店が100軒を超えたともいわれます。今は店がだいぶ減りましたが、老舗の味噌店や漬物店は今も木の樽から量り売りしています。6月に来たら鳥越祭へ。都内最大級といわれる「千貫神輿」が、夜9時に高張提灯に囲まれて神社に戻ってきます。",
    season: "鳥越祭は6月9日に近い土・日曜。夜の本社神輿の宮入りが見どころです。1月8日にはとんど焼き。",
    shopNotes: ["1957年創業、おかず横丁の味噌専門店。全国の蔵から選んだ天然醸造の味噌を樽で量り売りし、和食の料理人からも信頼されています。"]
  });

  local({
    id: 'tky_jindaiji', name: 'Jindai-ji Temple', ja: '深大寺', gq: '深大寺', area: 'Jindaiji',
    cats: ['temple', 'nature', 'food'], lat: 35.6675, lng: 139.5505, dur: 120, time: 'morning', cost: '¥', who: ['couple', 'kids', 'easy'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Jindai-ji_in_Chofu%2C_Tokyo_002.jpg/960px-Jindai-ji_in_Chofu%2C_Tokyo_002.jpg', 'https://commons.wikimedia.org/wiki/File:Jindai-ji_in_Chofu,_Tokyo_002.jpg', '掬茶', 'CC BY-SA 3.0'),
    hours: 'Temple grounds open in the daytime (check the official site) · soba shops mostly until late afternoon',
    history: "Traditionally founded in 733, Jindai-ji is said to be the oldest temple in Tokyo after Senso-ji. Its name is linked to Jinja Daio, a water god said to have protected the monk Xuanzang, and the site's springs made it sacred before Buddhism arrived. A 7th-century bronze seated Buddha, found here in 1909, was designated a National Treasure in 2017. The spring water is also why the temple town became famous for soba.",
    highlights: ['A National Treasure Buddha from the 7th century', 'Soba shops along the approach', 'Spring water and the Fudo waterfall', 'Jindai Botanical Garden next door'],
    tip: "Buses run from Chofu, Tsutsujigaoka and Mitaka stations. Soba shops get busy at lunchtime and many close in the late afternoon.",
    insider: "Visit the Shaka-do hall to see the National Treasure Buddha — a rare Asuka-period bronze, found in 1909 under the floor of another hall. The temple's Ganzan Daishi is also called the 'demon Daishi', so at the Setsubun bean-throwing here people shout 'fortune in' but never 'demons out'. The Fudo waterfall in the grounds is fed by a spring listed among Tokyo's 57 famous springs.",
    season: "The Daruma Fair on 3–4 March, one of Japan's three big daruma markets, fills the grounds with stalls. Fresh green in May and maples in late November.",
    shops: [
      shop('Ganso Shimadaya', '元祖嶋田家', 'food', 'https://www.guidoor.jp/spots/163', 'Soba restaurant at the temple gate dating from the 1860s, with seats around the Benzaiten pond — known for its wild-plant tempura set. Closed Mondays.')
    ]
  }, {
    name: '深大寺', hours: '境内は日中（公式サイトで確認） · そば店はたいてい夕方まで',
    history: "733年の創建と伝わり、都内では浅草寺に次ぐ古いお寺とされます。寺の名は、玄奘三蔵を守ったという水の神「深沙大王」にちなむといわれ、湧き水のあるこの地は仏教が伝わる前から聖地でした。1909年に境内で見つかった7世紀の銅造釈迦如来倚像は、2017年に国宝に指定されています。湧き水があることが、門前のそばが名物になった理由でもあります。",
    highlights: ['7世紀の国宝の仏像', '参道に並ぶそば店', '湧き水と不動の滝', 'となりの神代植物公園'],
    tip: "調布駅・つつじヶ丘駅・三鷹駅からバスで。そば店はお昼に混み、夕方には閉まる店が多いです。",
    insider: "釈迦堂で国宝の仏像を見てください。1909年に別のお堂の下から見つかった、飛鳥時代の珍しい金銅仏です。この寺の元三大師は「鬼大師」とも呼ばれるため、節分の豆まきでは「福は内」とだけ唱え、「鬼は外」とは言いません。境内の不動の滝は「東京の名湧水57選」に選ばれた湧き水です。",
    season: "3月3・4日のだるま市は日本三大だるま市の一つで、境内に露店が並びます。5月の新緑と11月下旬の紅葉も。",
    shopNotes: ["1860年代（文久年間）創業、山門前のそば店。弁財天池を囲む席があり、野草の天ぷらのセットが人気です。月曜定休。"]
  });

  local({
    id: 'tky_takao', name: 'Mt. Takao (local routes)', ja: '高尾山（地元の歩き方）', gq: '高尾山', area: 'Takao',
    cats: ['nature', 'temple', 'view'], lat: 35.6253, lng: 139.2436, dur: 240, time: 'morning', cost: '¥', who: ['kids', 'couple', 'budget'], early: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Summit_of_Mount_Takao_%2810602293126%29.jpg/960px-Summit_of_Mount_Takao_%2810602293126%29.jpg', 'https://commons.wikimedia.org/wiki/File:Summit_of_Mount_Takao_(10602293126).jpg', 'Guilhem Vellut from Annecy, France', 'CC BY 2.0'),
    hours: 'Trails always open · cable car and chairlift in the daytime (check the official site)',
    history: "A 599 m mountain at the western edge of Tokyo, about an hour from Shinjuku on the Keio Line. Yakuo-in temple is said to have been founded in 744 by the monk Gyoki, and the mountain has long been a centre of tengu and mountain-worship belief. The cable car opened in 1927. With over 2.5 million visitors a year, it is one of the most climbed mountains in the world, and has held three stars in the Michelin Green Guide since 2007.",
    highlights: ['Yakuo-in temple and its tengu statues', 'Trail 6 along a mountain stream', 'Views towards Mt. Fuji from the summit', 'Tororo (grated yam) soba at the foot'],
    tip: "Go up early on a weekday. Most people take Trail 1 or the cable car; for a quieter climb choose Trail 6 up and the Inariyama ridge trail down.",
    insider: "Locals avoid the paved Trail 1: Trail 6 follows a stream past the Biwa waterfall and is cool even in summer, and Trail 4 crosses a suspension bridge through the forest. Most visitors turn back at the crowded summit — walk on through the cedar woods towards Itchodaira and Shiroyama, where it gets much quieter. Over 60 plant species were first discovered on this mountain.",
    season: "Autumn leaves in mid to late November. For several days around the winter solstice the sun sets exactly behind Mt. Fuji — the 'Diamond Fuji' seen from the summit.",
    shops: [
      shop('Takahashiya', '高橋家', 'food', 'https://rurubu.jp/andmore/spot/80012323', 'Soba restaurant near the Kiyotaki cable car station, founded in the late Edo period (Tenpo era) — the place for tororo soba after the climb. Cash only.')
    ]
  }, {
    name: '高尾山（地元の歩き方）', hours: '登山道はいつでも · ケーブルカー・リフトは日中（公式サイトで確認）',
    history: "東京の西の端、新宿から京王線で約1時間の標高599mの山です。薬王院は744年に行基が開いたと伝わり、天狗と山岳信仰の山として古くから信仰されてきました。ケーブルカーは1927年に開業。年間260万人を超える人が登る世界有数の山で、2007年からミシュラン・グリーンガイドで三つ星を得ています。",
    highlights: ['天狗の像が立つ薬王院', '沢沿いを歩く6号路', '山頂から富士山の眺め', 'ふもとのとろろそば'],
    tip: "平日の朝早くに。多くの人は1号路かケーブルカーで登ります。静かに歩くなら、登りは6号路、下りは稲荷山コースがおすすめです。",
    insider: "地元の人は舗装された1号路を避けます。6号路はびわ滝の横を通る沢沿いの道で夏でも涼しく、4号路は吊り橋を渡る森の道です。混んだ山頂で引き返す人がほとんどですが、杉林を抜けて一丁平や城山へ足をのばすと人がぐっと減ります。この山で初めて見つかった植物は60種を超えます。",
    season: "紅葉は11月中旬〜下旬。冬至の前後の数日は、山頂から富士山の頂に夕日が沈む「ダイヤモンド富士」が見られます。",
    shopNotes: ["ケーブルカー清滝駅近くのそば店。江戸後期（天保年間）創業で、山歩きのあとのとろろそばならここ。現金のみ。"]
  });

  local({
    id: 'tky_ikegami', name: 'Ikegami Honmon-ji', ja: '池上本門寺', gq: '池上本門寺', area: 'Ikegami',
    cats: ['temple', 'culture', 'view'], lat: 35.5789, lng: 139.7053, dur: 90, time: 'any', cost: 'Free', who: ['solo', 'couple', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Ikegami_Honmon-ji_precincts.jpg/960px-Ikegami_Honmon-ji_precincts.jpg', 'https://commons.wikimedia.org/wiki/File:Ikegami_Honmon-ji_precincts.jpg', 'ペン太', 'CC BY 2.5'),
    hours: 'Temple grounds always open · halls and shops in the daytime',
    history: "The Buddhist teacher Nichiren died here in 1282, at the house of a follower named Ikegami Munenaka, and a great temple of the Nichiren school grew on the hill. Its five-storey pagoda, built in the early 17th century, survived the wartime air raids and is an Important Cultural Property. In 1868 Saigo Takamori and Katsu Kaishu met in the temple's garden to talk over the handover of Edo Castle.",
    highlights: ['A five-storey pagoda from the early 1600s', 'The 96 stone steps up the hill', 'Kuzumochi shops on the approach', 'Views over south Tokyo from the hilltop'],
    tip: "From Ikegami Station (Tokyu Ikegami Line) it is about 10 minutes' walk. Buy kuzumochi on the approach on the way back down.",
    insider: "Count the stone steps up to the main gate: there are 96, matching the 96 characters of a verse of the Lotus Sutra, and they are said to have been donated by the warlord Kato Kiyomasa. The Shotoen garden where Saigo and Katsu met is normally closed and opens only for limited periods each year — check before you go. The wrestler Rikidozan is buried here, which is why wrestlers often join the Setsubun bean-throwing.",
    season: "Oeshiki, the anniversary of Nichiren's death, is held 11–13 October; on the night of the 12th, processions with flower-decorated lanterns climb the hill.",
    shops: [
      shop('Asanoya Honten', '浅野屋本店', 'sweets', 'https://tabelog.com/tokyo/A1317/A131714/13008272/', 'Kuzumochi shop by Ikegami Station on the temple approach, which says it was founded in 1752 — chewy fermented-wheat cakes with brown sugar syrup and kinako. Closed Mondays and Thursdays.')
    ]
  }, {
    name: '池上本門寺', hours: '境内はいつでも · お堂や店は日中',
    history: "1282年、日蓮は信者の池上宗仲の屋敷で亡くなり、その地の丘に日蓮宗の大寺院が育ちました。17世紀はじめに建てられた五重塔は戦争中の空襲を生きのび、重要文化財に指定されています。1868年には、境内の庭園で西郷隆盛と勝海舟が江戸城の明け渡しについて会見しました。",
    highlights: ['1600年代はじめの五重塔', '丘へ上る96段の石段', '参道のくず餅の店', '丘の上からの城南の眺め'],
    tip: "東急池上線・池上駅から歩いて約10分。帰りに参道でくず餅を。",
    insider: "総門から本堂へ上る石段「此経難持坂」の段数を数えてみてください。法華経の一節の96文字にちなんで96段あり、加藤清正の寄進と伝わります。西郷と勝が会見した松濤園はふだん非公開で、毎年限られた期間だけ公開されるので、行く前に確認を。力道山の墓があり、節分の豆まきにプロレスラーがよく参加するのはそのためです。",
    season: "日蓮の命日にあたるお会式は10月11〜13日。12日の夜には花で飾った万灯の行列が丘を上ります。",
    shopNotes: ["池上駅前、参道のくず餅の店。1752年創業とされます。もちもちのくず餅に黒蜜ときな粉をかけて。月・木曜休み。"]
  });

  local({
    id: 'tky_kuhonbutsu', name: 'Kuhonbutsu Joshin-ji', ja: '九品仏 浄真寺', gq: '九品仏浄真寺', area: 'Kuhonbutsu',
    cats: ['temple', 'nature'], lat: 35.6082, lng: 139.6609, dur: 60, time: 'morning', cost: 'Free', who: ['couple', 'easy', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Joshinji_%28Kuhombutsu%29.jpg/960px-Joshinji_%28Kuhombutsu%29.jpg', 'https://commons.wikimedia.org/wiki/File:Joshinji_(Kuhombutsu).jpg', 'Suikotei', 'CC BY-SA 4.0'),
    hours: 'Temple grounds open in the daytime (check the official site)',
    history: "A Pure Land temple founded in 1678 by the monk Kaseki on the site of Okusawa Castle, a stronghold of the Kira family abandoned after 1590. Its popular name, Kuhonbutsu ('nine Buddhas'), comes from the nine statues of Amida enshrined in three halls facing the main hall, each with a different hand gesture.",
    highlights: ['Nine Amida Buddhas in three halls', 'Old ginkgo trees designated a Tokyo natural monument', 'A long, tree-lined approach', 'Five minutes from Kuhonbutsu Station'],
    tip: "Kuhonbutsu Station on the Tokyu Oimachi Line is right at the start of the approach. Jiyugaoka is a 15-minute walk away — pair the two.",
    insider: "The nine Buddhas stand for the nine grades of rebirth in the Pure Land, from the highest to the lowest — compare their hand positions as you walk past the three halls. The fashionable neighbour Jiyugaoka owes the temple more than it shows: its station was called Kuhonbutsu Station when it first opened. Every three years the temple holds the Omen-kaburi, a ceremony with people wearing bodhisattva masks (most recently in 2024, on 5 May).",
    season: "The ginkgo trees and maples colour the approach in late November and early December.",
    shops: [
      shop('Mont-Blanc', '自由が丘 モンブラン', 'sweets', 'https://rurubu.jp/andmore/article/25633', 'Jiyugaoka cake shop founded in 1933, known as the shop that brought the Mont Blanc chestnut cake to Japan — the yellow Japanese version uses candied Japanese chestnuts. Moved into Jiyugaoka Muse Square in 2026.')
    ]
  }, {
    name: '九品仏 浄真寺', hours: '境内は日中（公式サイトで確認）',
    history: "1678年、珂碩上人が開いた浄土宗の寺院です。場所は、小田原征伐のあと廃城となった世田谷吉良氏の奥沢城の跡地です。「九品仏」という通称は、本堂と向き合う3つのお堂に、手の形（印）の異なる9体の阿弥陀如来が祀られていることから来ています。",
    highlights: ['3つのお堂の9体の阿弥陀如来', '東京都の天然記念物のイチョウ', '木々に囲まれた長い参道', '九品仏駅から5分'],
    tip: "東急大井町線・九品仏駅の目の前が参道の入口です。自由が丘から歩いて15分ほどなので、合わせて回るのがおすすめ。",
    insider: "9体の仏像は、極楽往生の9つの段階（上品上生〜下品下生）を表しています。3つのお堂を順に回りながら手の形を見比べてみてください。おしゃれな町・自由が丘とのつながりも深く、自由が丘駅は開業当時「九品仏駅」という名前でした。3年に一度、菩薩の面をかぶった人々が練り歩く「お面かぶり」（二十五菩薩来迎会）が行われます（直近は2024年の5月5日）。",
    season: "11月下旬〜12月上旬、参道のイチョウとカエデが色づきます。",
    shopNotes: ["1933年創業の自由が丘の洋菓子店。日本にモンブランを広めた店として知られ、和栗の甘露煮を使った黄色いモンブランが元祖の味です。2026年に自由が丘ミューズスクエアへ移りました。"]
  });

  local({
    id: 'tky_yushima', name: 'Yushima Tenmangu', ja: '湯島天満宮（湯島天神）', gq: '湯島天満宮', area: 'Yushima',
    cats: ['temple', 'culture'], lat: 35.7078, lng: 139.7682, dur: 60, time: 'any', cost: 'Free', who: ['solo', 'couple', 'easy', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/YushimaTenmangu.JPG/960px-YushimaTenmangu.JPG', 'https://commons.wikimedia.org/wiki/File:YushimaTenmangu.JPG', 'Dennis Boller', 'CC BY-SA 3.0'),
    hours: 'Grounds open from early morning (check the official site for times)',
    history: "Said to have been founded in 458, the shrine has enshrined the scholar Sugawara no Michizane since 1355, so students come from all over Tokyo to pray before entrance exams. The present main hall was rebuilt in 1995. It is one of the three great Tenjin shrines of the Kanto region, together with Kameido Tenjin and Yaho Tenmangu.",
    highlights: ['Walls of wooden ema prayer plaques for exams', 'Plum blossoms in February and March', 'The lost-child stone from the Edo period', 'A short walk from Ueno and Shinobazu Pond'],
    tip: "From Yushima Station (Chiyoda Line) it is 2 minutes; from Ueno it is an easy walk past Shinobazu Pond.",
    insider: "There are three ways up the hill — Otokozaka (the steep 'men's slope'), Onnazaka (the gentler 'women's slope') and Meotozaka ('couple's slope'). In the grounds, find the Kien Hyojin-seki, a stone used in Edo times to help find lost children, where people put up notes about missing and found children. The bronze torii is a Tokyo-designated cultural property.",
    season: "The Plum Festival runs from early February to early March; the Chrysanthemum Festival from 1 to 23 November. Students fill the shrine before the January–February exam season.",
    shops: [
      shop('Mitsubachi', '甘味処 みつばち 本店', 'sweets', 'https://tabelog.com/tokyo/A1311/A131101/13003590/', 'Sweet shop that began as an ice dealer in 1909 and is known as the birthplace of ogura ice (red-bean ice), made only from azuki, sugar, salt and water.')
    ]
  }, {
    name: '湯島天満宮（湯島天神）', hours: '境内は早朝から（時間は公式サイトで確認）',
    history: "458年の創建と伝わり、1355年から菅原道真を祀っています。そのため受験の前には東京中から学生がお参りに来ます。今の本殿は1995年に建て替えられました。亀戸天神・谷保天満宮と並ぶ「関東三大天神」の一つです。",
    highlights: ['合格祈願の絵馬がびっしり', '2〜3月の梅', '江戸時代の迷子探しの石', '上野・不忍池から歩いてすぐ'],
    tip: "千代田線・湯島駅から2分。上野からなら不忍池を通って歩けます。",
    insider: "境内へは男坂（急な石段）・女坂（ゆるやかな坂）・夫婦坂の3つの坂があります。境内では「奇縁氷人石」を探してみてください。江戸時代に迷子を探す手がかりとして貼り紙がされた「迷子探しの石」です。銅製の鳥居は東京都の文化財です。",
    season: "梅まつりは2月上旬〜3月上旬、菊まつりは11月1〜23日。1〜2月の受験シーズンの前は学生でいっぱいになります。",
    shopNotes: ["1909年に氷屋として創業した甘味処。小豆・砂糖・塩・水だけで作る「小倉アイス」の元祖として知られます。"]
  });

  local({
    id: 'tky_yaho', name: 'Yaho Tenmangu', ja: '谷保天満宮', gq: '谷保天満宮', area: 'Yaho',
    cats: ['temple', 'nature', 'culture'], lat: 35.6802, lng: 139.4437, dur: 60, time: 'any', cost: 'Free', who: ['solo', 'kids', 'budget'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Yaho_Tenmangu.jpg/960px-Yaho_Tenmangu.jpg', 'https://commons.wikimedia.org/wiki/File:Yaho_Tenmangu.jpg', 'Binh Giang', 'Public domain'),
    hours: 'Grounds open daily (check the official site for times)',
    history: "Traditionally founded in 903, when a son of Sugawara no Michizane is said to have made a shrine to his father, it is called the oldest Tenmangu in eastern Japan and is one of the three great Tenjin shrines of Kanto. The grounds are wooded, with a plum grove facing the old Koshu Kaido road.",
    highlights: ['A quiet, wooded Tenjin shrine', 'Plum grove by the old Koshu Kaido', "A memorial of Japan's first 'drive tour' (1908)", 'Five minutes from Yaho Station'],
    tip: "Yaho Station on the JR Nambu Line is a 5-minute walk; buses also run from Kunitachi and Fuchu stations.",
    insider: "On 1 August 1908 Prince Arisugawa Takehito led a convoy of 11 cars along the Koshu Kaido and held a lunch in this plum grove — described as Japan's first drive tour. A memorial stone remains, and the shrine calls itself a birthplace of traffic-safety prayers; a classic car festival is held here in December. A popular story links the word 'yabo' (unrefined) to a comic poem about this 'Yabo Tenjin', though scholars think that connection was added later.",
    season: "The plum festival is held in March. The autumn festival on 25 September (and the nearest weekend) has lanterns and an old-style lion dance.",
    shops: [
      shop('Marushin Chuka Soba', '丸信中華そば', 'food', 'https://tabelog.com/tokyo/A1325/A132503/13091589/', 'Neighbourhood ramen shop founded in Kunitachi in 1965, in an alley a minute from Yaho Station — old-style chuka soba. Closed Tuesdays and Wednesdays.')
    ]
  }, {
    name: '谷保天満宮', hours: '境内は毎日（時間は公式サイトで確認）',
    history: "903年、菅原道真の子が父を祀ったのが始まりと伝わり、「東日本最古の天満宮」とされる関東三大天神の一つです。境内は木々に囲まれ、旧甲州街道側には梅林があります。",
    highlights: ['木立に囲まれた静かな天神さま', '旧甲州街道沿いの梅林', '日本初の「ドライブツアー」（1908年）の記念碑', '谷保駅から歩いて5分'],
    tip: "JR南武線・谷保駅から歩いて5分。国立駅・府中駅からバスでも行けます。",
    insider: "1908年8月1日、有栖川宮威仁親王が11台の自動車を連ねて甲州街道を走り、この梅林で昼食会を開きました。日本初のドライブツアーとされ、記念碑が残っています。神社は「交通安全祈願発祥の地」とされ、12月にはクラシックカーの催しも開かれます。「野暮」という言葉がこの「やぼ天神」をよんだ狂歌から生まれたという話も知られていますが、研究ではあとから結びつけられたものと考えられています。",
    season: "3月に梅まつり。9月25日の例大祭（とその近くの週末）には万灯や古式の獅子舞があります。",
    shopNotes: ["1965年に国立で創業した町の中華そば店。谷保駅から1分の路地にあり、昔ながらの中華そばの店です。火・水曜休み。"]
  });

  // ---------- Plans ----------
  window.PLANS.push(
    { id: 'tky_localDay', region: R, icon: '🏮', tags: ['culture', 'food'], start: 8, stops: ['tky_monnaka', 'tky_kiyosumi', 'tky_kuramae', 'tky_kitasenju'] },
    { id: 'tky_soloChuo', region: R, group: 'who', who: 'solo', icon: '📚', tags: ['pop', 'food'], start: 10, stops: ['inokashira', 'tky_nishiogi', 'tky_koenji'] },
    { id: 'tky_amTodoroki', region: R, group: 'morning', icon: '🍃', tags: ['nature', 'temple'], start: 8, stops: ['tky_todoroki'] },
    { id: 'tky_eastShitamachi', region: R, icon: '🏘️', tags: ['culture', 'food'], start: 9, stops: ['tky_horikiri', 'tky_kyojima', 'tky_tateishi'] },
    { id: 'tky_westGreen', region: R, icon: '⛰️', tags: ['nature', 'temple'], start: 8, stops: ['tky_takao', 'tky_yaho', 'tky_jindaiji'] }
  );
  Object.assign(window.REGION_TEXT.en.plans, {
    tky_localDay: { title: 'Tokyo through local eyes', desc: 'Start with the morning fire ritual in Fukagawa, stroll a Mitsubishi founder\'s garden and the coffee streets of Kiyosumi-Shirakawa, browse the workshops of Kuramae, and end the day in the old post town of Kita-Senju with the locals at an izakaya.' },
    tky_soloChuo: { title: 'Solo along the Chuo Line', desc: 'A morning walk round Inokashira Pond, antiques and a long coffee in Nishi-Ogikubo, then vintage shops and an evening drink in Koenji — three stops on one train line.' },
    tky_amTodoroki: { title: 'Morning in Todoroki Valley', desc: 'A cool forest walk along a stream in the middle of the city, ending with matcha at Todoroki Fudo above the trees.' },
    tky_eastShitamachi: { title: 'East Tokyo along the Keisei Line', desc: 'Irises (or a quiet bench) at Horikiri in the morning, koppe-pan and pre-war alleys in Kyojima before noon, then an afternoon of motsu-yaki in Tateishi — three old downtown towns a few stops apart. Best on a weekday, when the Tateishi bars are open.' },
    tky_westGreen: { title: 'West Tokyo: mountain, shrine and soba', desc: 'Climb Mt. Takao early by the quiet stream trail, stop for old-style ramen and the oldest Tenjin shrine in eastern Japan at Yaho, and end at Jindai-ji with its spring water and soba. Soba shops close in the late afternoon, so keep moving.' }
  });
  Object.assign(TJ.plans, {
    tky_localDay: { title: '地元目線の東京', desc: '朝は深川不動堂の護摩から。三菱の創業者の庭園と清澄白河のコーヒーの町を歩き、蔵前のものづくりの店をのぞいて、夜は宿場町・北千住の居酒屋で地元の人と一杯。' },
    tky_soloChuo: { title: 'ひとりで中央線さんぽ', desc: '朝は井の頭池をひと回り、西荻窪で骨董とゆっくりコーヒー、夕方からは高円寺の古着屋と一杯。中央線の3つの町をめぐります。' },
    tky_amTodoroki: { title: '等々力渓谷の朝さんぽ', desc: '都会の真ん中の渓流沿いを涼しい森の中で歩き、木々を見下ろす等々力不動尊の茶屋で抹茶を。' },
    tky_eastShitamachi: { title: '京成線でめぐる東の下町', desc: '朝は堀切菖蒲園（花の時期以外は静かな庭）、昼前に京島でコッペパンと戦前の路地、午後は立石でもつ焼き。数駅ずつ離れた3つの下町をめぐります。立石の店が開く平日がおすすめ。' },
    tky_westGreen: { title: '西東京の山と天神とそば', desc: '朝早く沢沿いの道で高尾山へ。谷保で昔ながらの中華そばと東日本最古の天満宮に寄り、湧き水とそばの深大寺で締めくくります。そば店は夕方には閉まるので早めの移動を。' }
  });
  Object.assign(TJ.areas, {
    'Kiyosumi-Shirakawa': '清澄白河', Kuramae: '蔵前', Togoshi: '戸越', Todoroki: '等々力', Koenji: '高円寺', 'Nishi-Ogikubo': '西荻窪',
    Sangenjaya: '三軒茶屋', 'Kita-Senju': '北千住', 'Monzen-Nakacho': '門前仲町', Zoshigaya: '雑司が谷', Jujo: '十条', Akabane: '赤羽',
    Ningyocho: '人形町', Jimbocho: '神保町', Koishikawa: '小石川', Tateishi: '立石', Horikiri: '堀切', Kyojima: '京島', Torigoe: '鳥越',
    Jindaiji: '深大寺', Takao: '高尾', Ikegami: '池上', Kuhonbutsu: '九品仏', Yushima: '湯島', Yaho: '谷保'
  });

})();
