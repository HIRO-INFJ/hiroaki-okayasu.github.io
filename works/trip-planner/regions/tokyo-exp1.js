// Tokyo experiences (1) — bathe, watch, eat by doing. Loaded after tokyo-daytrip2.js; merges into its globals.
// Facts checked 2026-12-12: official pages (Kosugiyu, Suehirotei, Zenshoan, Tsurishin, National Noh Theatre, Shochiku makumi page,
// Yakult Swallows company profile), 1010.or.jp (Tokyo Sento Association), Japanese Wikipedia; shops on their Tabelog pages
// (open, no closure notice, founding year and closing days from the page). Photos: Wikimedia Commons. Coordinates: Wikipedia / OSM / official.
// Left out after checking: sumo-stable morning practice (no current open way to watch that could be confirmed),
// kakuuchi in a liquor shop (good shop found — Suzuden, Yotsuya — but no usable Commons photo of the place).
(function () {
  const R = 'tokyo';
  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TE = window.REGION_TEXT.en, TJ = window.REGION_TEXT.ja;

  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  const exp = (en, ja) => { window.SPOTS.push(Object.assign({ region: R }, en)); TJ.spots[en.id] = ja; };

  // ---------- Bathe ----------
  exp({
    id: 'tky_x_inariyu', local: true, name: 'Takinogawa Inari-yu (old public bath)', ja: '滝野川 稲荷湯（銭湯）', gq: '稲荷湯 滝野川', area: 'Takinogawa',
    cats: ['experience', 'culture'], lat: 35.7447, lng: 139.7245, dur: 60, time: 'evening', cost: '¥', who: ['solo', 'budget'], closed: [3], rain: true, late: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/%E6%BB%9D%E9%87%8E%E5%B7%9D%E7%A8%B2%E8%8D%B7%E6%B9%AF_2025.jpg/960px-%E6%BB%9D%E9%87%8E%E5%B7%9D%E7%A8%B2%E8%8D%B7%E6%B9%AF_2025.jpg', 'https://commons.wikimedia.org/wiki/File:%E6%BB%9D%E9%87%8E%E5%B7%9D%E7%A8%B2%E8%8D%B7%E6%B9%AF_2025.jpg', 'Panam', 'CC0'),
    hours: 'About 14:50–25:15 · closed Wednesdays (Tokyo Sento Association listing)',
    history: "Inari-yu was built in 1930 in the temple-like style of old Tokyo bathhouses, with curved gables over the entrance. It became only the second sento in Tokyo to be registered as a national Tangible Cultural Property, after Tsubame-yu in Ueno, and the wooden two-unit row house (nagaya) next door — once the staff's lodgings, older than the bath itself — was registered with it. The row house was repaired and reopened in 2022 by the local group Sento to Machi.",
    highlights: ['The 1930 bathhouse front with its curved gables', 'Three baths at different temperatures, from lukewarm to hot', 'Wooden buckets and a small garden with a carp pond', 'The restored row house next door, used as a café and event space'],
    tip: "Six minutes on foot from Nishi-Sugamo (Toei Mita Line) or Itabashi (JR Saikyo Line). Pay at the front desk; if you have no towel, small ones are usually sold there. Wash your whole body at the taps before getting in.",
    insider: "This is a neighbourhood bath, not a spa: the regulars are local people on their way home. Start in the lukewarm bath and move to the hot one, keep your towel out of the water (people fold it on their heads), and dry off before you step back into the changing room. The row house next door opens mainly on Friday to Sunday evenings as a café — the place to cool down with a drink and see how a 100-year-old Tokyo nagaya was saved.",
    shops: [
      shop('Inariyu Nagaya', '稲荷湯長屋', 'cafe', 'https://tabelog.com/tokyo/A1322/A132201/13281100/', "The bath's restored row house, opened as a café in 2022. Opens mainly Friday to Sunday from 16:00, sometimes irregularly — check its social media.")
    ]
  }, {
    name: '滝野川 稲荷湯（銭湯）', hours: '14:50〜25:15ごろ · 水曜定休（東京都浴場組合の掲載）',
    history: "稲荷湯は1930年に建てられた、唐破風の玄関をもつ東京の宮造り銭湯です。上野の燕湯に続いて、銭湯として都内で2軒目の国の登録有形文化財になりました。隣にある木造の二軒長屋は、もとは従業員の住まいで、銭湯より古い建物です。一緒に登録され、地元の一般社団法人「せんとうとまち」によって修復され、2022年に再び開きました。",
    highlights: ['1930年築、唐破風の銭湯の正面', 'ぬるめから熱めまで、温度の違う3つの湯船', '木の桶と、鯉の泳ぐ小さな庭', '修復された隣の長屋（カフェ・イベントの場）'],
    tip: "都営三田線 西巣鴨駅・JR埼京線 板橋駅から徒歩6分。番台（受付）で料金を払います。タオルがなければ、たいてい受付で小さいものを買えます。湯船に入る前に、洗い場で体を洗いましょう。",
    insider: "ここは温浴施設ではなく町の銭湯で、仕事帰りの近所の人が通います。ぬるい湯から入って熱い湯へ。タオルは湯に入れず、頭にのせるのが常連のやり方です。脱衣所に戻る前に体を拭きます。隣の長屋はおもに金〜日曜の夕方にカフェとして開いていて、湯上がりに一杯飲みながら、築100年を超える東京の長屋がどう残されたかを見られます。",
    shopNotes: ["稲荷湯の隣の長屋を修復して2022年に開いたカフェ。おもに金〜日曜の16時から。不定期のこともあるのでSNSで確認を。"]
  });

  exp({
    id: 'tky_x_kosugiyu', local: true, name: 'Kosugi-yu, Koenji (public bath)', ja: '高円寺 小杉湯（銭湯）', gq: '小杉湯', area: 'Koenji',
    cats: ['experience', 'culture'], lat: 35.7081, lng: 139.6488, dur: 60, time: 'any', cost: '¥', who: ['solo', 'couple', 'budget'], closed: [4], rain: true, late: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Kosugi-yu_2024-10-27.jpg/960px-Kosugi-yu_2024-10-27.jpg', 'https://commons.wikimedia.org/wiki/File:Kosugi-yu_2024-10-27.jpg', 'Asanagi', 'CC0'),
    hours: 'Weekdays 14:00–25:30, weekends and holidays 8:00–25:30 · closed Thursdays · adults ¥600',
    history: "Kosugi-yu opened in 1933 and still uses its original temple-style building with a curved gable over the door; it is registered as a national Tangible Cultural Property. Since the third-generation owner took over in 2016 it has become the best-known example of Tokyo's sento revival, with events, art projects and a shared workspace in the old apartment block next door. A second Kosugi-yu opened in Harajuku in 2024.",
    highlights: ['The milk bath, its signature', 'Alternating hot bath and cold-water bath', "Daily 'special' baths that change through the year", 'The 1933 building with its curved gable'],
    tip: "A short walk north of JR Koenji Station. Adults ¥600. Bring a towel or buy one at the desk.",
    insider: "Regulars come for kotai-yoku, alternating bathing: warm up in the hot bath, step into the cold-water bath for a short while, rest, and repeat a few times — then sit in the changing room until you stop sweating. On weekends and holidays it opens at 8:00, and a morning bath (asa-buro) before the crowds is something even Tokyo people rarely try. This is where many young Tokyoites had their first sento, so do not feel out of place: just wash first and keep your hair and towel out of the water.",
    shops: [
      shop('Tensuke', '天すけ', 'food', 'https://tabelog.com/tokyo/A1319/A131904/13010553/', 'Ten-seat tempura counter two minutes from Koenji Station, known for its egg tempura lunch. Lunch from 12:00; no reservations, so expect a queue. Closed Mondays (Tuesday if Monday is a holiday).')
    ]
  }, {
    name: '高円寺 小杉湯（銭湯）', hours: '平日 14:00〜25:30、土日祝 8:00〜25:30 · 木曜定休 · 大人600円',
    history: "小杉湯は1933年に開き、唐破風の玄関をもつ宮造りの建物を今も使っています。国の登録有形文化財です。2016年に3代目が継いでから、イベントやアートの企画、隣のアパートを生かした「小杉湯となり」などで、東京の銭湯ブームを代表する存在になりました。2024年には原宿にも2軒目ができています。",
    highlights: ['名物のミルク風呂', '熱い湯と水風呂の交互浴', '季節ごとに変わる日替わりの湯', '唐破風のある1933年の建物'],
    tip: "JR高円寺駅の北側、歩いてすぐです。大人600円。タオルは持参するか受付で買えます。",
    insider: "常連の目当ては「交互浴」。熱い湯で温まり、水風呂に少し入って休む、を何度かくり返し、最後は汗がひくまで脱衣所で休みます。土日祝は朝8時から開いていて、混む前の「朝風呂」は東京の人でもめったにしない贅沢です。若い東京の人が「初めての銭湯」に選ぶ場所なので、気後れはいりません。先に体を洗い、髪とタオルを湯につけなければ大丈夫です。",
    shopNotes: ["高円寺駅から徒歩2分、カウンター10席の天ぷら店。玉子天の入る昼の定食で知られます。昼は12時から、予約不可で行列ができます。月曜定休（祝日の場合は翌火曜）。"]
  });

  // ---------- Watch ----------
  exp({
    id: 'tky_x_suehirotei', local: true, name: 'Shinjuku Suehirotei (rakugo hall)', ja: '新宿末廣亭（寄席）', gq: '新宿末廣亭', area: 'Shinjuku',
    cats: ['experience', 'culture'], lat: 35.6912, lng: 139.7058, dur: 180, time: 'any', cost: '¥¥', who: ['solo', 'couple'], rain: true, late: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Shinjuku_Suehirotei-1.jpg/960px-Shinjuku_Suehirotei-1.jpg', 'https://commons.wikimedia.org/wiki/File:Shinjuku_Suehirotei-1.jpg', '江戸村のとくぞう', 'CC BY-SA 4.0'),
    hours: 'Day show 12:00–16:15, evening show 16:45–20:30',
    history: "A yose is a variety hall for rakugo — a lone storyteller on a cushion playing every role with just a fan and a cloth — mixed with magic, paper-cutting and comic duos. Suehirotei began in 1897, became a rakugo hall in 1932, burned in 1945 and was rebuilt in wood in 1946. It is the only wooden building among Tokyo's year-round rakugo halls and was named Shinjuku Ward's first local cultural property in 2011.",
    highlights: ['The wooden front with its lanterns and painted name boards', 'Tatami seats (sajiki) along both sides of the ground floor', 'Many acts in a single show, from storytellers to magicians', "The board over the stage reading 'Waki mando' (a hall full of harmony)"],
    tip: "No booking: buy a ticket at the door (adults ¥3,500 for normal shows) and sit where you like. Shinjuku-sanchome Station is a minute away. Bento are sold only on weekends and holidays.",
    insider: "The line-up changes every ten days (1st–10th, 11th–20th, 21st–30th), and on normal days you can stay from the day show right through the evening show without paying again — locals drift in and out. The side tatami seats are the only ones of their kind in a Tokyo yose; sit there to feel like an Edo audience. Even if you miss the words, the magicians, paper-cutters and the way a storyteller eats noodles with a fan are easy to enjoy. On the last Saturday of the month a late-night show of young storytellers runs after hours at a low price.",
    shops: [
      shop('Funabashiya', '天ぷら 船橋屋 新宿本店', 'food', 'https://tabelog.com/tokyo/A1304/A130401/13012090/', 'Tempura restaurant founded in 1886, a minute from Shinjuku-sanchome Station; sit at the 14-seat counter on the ground floor to watch it fried. Open daily.')
    ]
  }, {
    name: '新宿末廣亭（寄席）', hours: '昼の部 12:00〜16:15、夜の部 16:45〜20:30',
    history: "寄席は、座布団の上の噺家が扇子と手ぬぐいだけで何役も演じる落語に、手品・紙切り・漫才などの色物が交じる演芸場です。末廣亭は1897年に始まり、1932年に落語の定席になりました。1945年に焼失し、1946年に木造で再建。都内の落語定席で唯一の木造建築で、2011年に新宿区の地域文化財の第1号になりました。",
    highlights: ['提灯と看板が並ぶ木造の正面', '1階の両脇の桟敷席（畳の席）', '噺家から手品まで、1回の興行に次々と登場', '高座の上の額「和気満堂」'],
    tip: "予約はなく、木戸で入場券を買って好きな席に座ります（通常興行の一般3,500円）。新宿三丁目駅から徒歩1分。お弁当の販売は土日祝だけです。",
    insider: "番組は10日ごと（上席・中席・下席）に替わり、通常の興行なら昼の部から夜の部まで入れ替えなしで通しで見られます。地元の人は好きな時間にふらりと入り、ふらりと出ていきます。両脇の桟敷席は東京の寄席でここだけ。江戸の客になった気分で座ってみてください。毎月最終土曜には、二ツ目（若手）による安い「深夜寄席」があります。",
    shopNotes: ["1886年創業の天ぷら店。新宿三丁目駅から徒歩1分。1階の14席のカウンターなら揚げる手元が見えます。無休。"]
  });

  exp({
    id: 'tky_x_kabukiza', name: 'Kabuki-za: one act from the 4th floor', ja: '歌舞伎座の幕見席', gq: '歌舞伎座', area: 'Ginza',
    cats: ['experience', 'culture'], lat: 35.6695, lng: 139.7680, dur: 90, time: 'any', cost: '¥¥', who: ['solo', 'couple'], rain: true, late: true,
    book: 'rec', bookUrl: 'https://www.shochiku.co.jp/play/theater/kabukiza/makumi/',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Kabukiza_in_2013_%2811450043635%29.jpg/960px-Kabukiza_in_2013_%2811450043635%29.jpg', 'https://commons.wikimedia.org/wiki/File:Kabukiza_in_2013_(11450043635).jpg', 'urasimaru', 'CC BY-SA 2.0'),
    hours: 'Matinée and evening programmes most days · single-act seats by programme (check the official page)',
    history: "Kabuki-za first opened in 1889 in the old Kobikicho district and has been rebuilt four times, after a fire in 1921 and air raids in 1945; the fifth theatre, designed with Kengo Kuma, opened in 2013 beneath an office tower. It is the only theatre in Japan used solely for kabuki. High on the 4th floor, the makumi-seki let you buy a single act instead of a whole half-day programme.",
    highlights: ['The gabled front with its lanterns and painted signboards', 'Watching one act from the 4th floor', 'The rooftop garden on the tower’s 5th floor', 'Kabuki Inari Shrine at the front of the building'],
    tip: "About 96 single-act seats on the 4th floor, reached by their own entrance on the ground floor. At the time of writing most are sold online in advance and a few at the counter on the day — check the official page for the current rules.",
    insider: "Single-act seats are how regular fans see their favourite scenes again and again, and how Tokyo office workers catch an act after work. Listen for the kakegoe: at a big pose, fans in the upper floors shout an actor's house name, such as 'Naritaya!', right on the beat — leave the shouting to them, but it is part of the show. The stage looks small from up here, so bring opera glasses or rent the earphone guide.",
    shops: [
      shop('Ginnoto', '銀之塔', 'food', 'https://tabelog.com/tokyo/A1301/A130101/13002320/', 'Stew restaurant since 1955 in an old storehouse behind Kabuki-za, serving bubbling stew in a clay pot with rice and pickles. Closed 30 Dec–3 Jan.'),
      shop('Chosiya', 'チョウシ屋', 'shop', 'https://tabelog.com/tokyo/A1301/A130101/13012798/', 'Tiny deli founded in 1927, famous for its croquette sandwiches made to order. Open Tuesday to Friday only, until sold out.')
    ]
  }, {
    name: '歌舞伎座の幕見席', hours: 'ほぼ毎日 昼の部・夜の部 · 幕見席は演目ごと（公式ページで確認）',
    history: "歌舞伎座は1889年に木挽町で開場し、1921年の火災、1945年の空襲などを経て4回建て替えられました。今の5代目は隈研吾の設計で、2013年に高層ビルと一体で開場。日本で唯一の歌舞伎専用劇場です。4階の「一幕見席」では、昼・夜の部を通しでなく、好きな一幕だけを見られます。",
    highlights: ['提灯と絵看板の並ぶ唐破風の正面', '4階から一幕だけ見る', 'タワー5階の屋上庭園', '劇場正面の歌舞伎稲荷神社'],
    tip: "4階に約96席あり、1階の専用入口から入ります。現時点では多くがオンラインの事前販売、一部が当日の窓口販売です。最新の方法は公式ページで確認してください。",
    insider: "幕見席は、ひいきの役者の場面を何度も見に来る常連や、仕事帰りに一幕だけ見る東京の会社員の席です。見得の瞬間、上の階から「成田屋！」などと屋号をかける「大向う」に耳をすませてください。声をかけるのは常連にまかせますが、これも舞台の一部です。4階からは舞台が小さく見えるので、オペラグラスやイヤホンガイドがあると楽しめます。",
    shopNotes: ["1955年創業、歌舞伎座の裏手の蔵を生かしたシチュー専門店。土鍋でぐつぐつのシチューにご飯とお新香が付きます。12月30日〜1月3日休み。", "1927年創業の惣菜パンの店。注文を受けてはさむコロッケパンが名物です。火〜金曜のみ、売り切れ次第終了。"]
  });

  exp({
    id: 'tky_x_noh', local: true, name: 'National Noh Theatre', ja: '国立能楽堂で能・狂言', gq: '国立能楽堂', area: 'Sendagaya',
    cats: ['experience', 'culture'], lat: 35.6803, lng: 139.7081, dur: 180, time: 'any', cost: '¥¥', who: ['solo', 'couple'], rain: true,
    book: 'rec', bookUrl: 'https://ticket.ntj.jac.go.jp/',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/National-Noh-Theater-01.jpg/960px-National-Noh-Theater-01.jpg', 'https://commons.wikimedia.org/wiki/File:National-Noh-Theater-01.jpg', 'Rs1421', 'CC BY-SA 3.0'),
    hours: 'Performance days only (several a month) · see the official schedule',
    history: "Noh, the masked music-drama shaped in the 14th century, and kyogen, the comic plays performed between noh pieces, are the oldest stage arts still performed in Japan. The National Noh Theatre, designed by Hiroshi Oe, opened in 1983 in Sendagaya; it is run by the Japan Arts Council and stages its own regular, introductory and special programmes every month.",
    highlights: ['The cypress-wood stage under its own roof inside the hall', 'The bridgeway (hashigakari) where actors enter', 'A kyogen comedy and a noh play in one programme', 'The agemaku curtain lifted for each entrance'],
    tip: "Five minutes on foot from JR Sendagaya or Kokuritsu-Kyogijo Station (Oedo Line). Book through the theatre's ticket centre; for a first visit choose a fukyu (introductory) performance, which opens with a short talk.",
    insider: "Each seat has a small screen showing the words and what is happening, in Japanese and English at many performances — Tokyo people use it too, since old noh Japanese is hard for everyone. Start with the kyogen: it is funny and easy to follow, and sets you up for the slower noh. The pine painted on the back wall of the stage is not scenery — it stands for the sacred pine through which the gods come down, so it never changes, whatever the play.",
    shops: [
      shop('Hope-ken', 'ラーメンの店 ホープ軒 千駄ヶ谷店', 'food', 'https://tabelog.com/tokyo/A1309/A130901/13021239/', 'Rich pork-and-soy ramen shop near the National Stadium, open 24 hours since 1960. Buy a ticket at the machine and queue; help yourself to the chopped green onions on the table.')
    ]
  }, {
    name: '国立能楽堂で能・狂言', hours: '公演日のみ（月に数回） · 公式の公演スケジュールで確認',
    history: "能は14世紀に形づくられた仮面の音楽劇、狂言は能と能のあいだに演じられる喜劇で、日本で今も演じられている最も古い舞台芸術です。国立能楽堂は大江宏の設計で1983年に千駄ヶ谷に開場。日本芸術文化振興会が運営し、毎月、定例公演・普及公演・特別公演などを主催しています。",
    highlights: ['ホールの中に屋根をもつ檜の舞台', '役者が登場する「橋掛り」', '狂言と能を一度に見られる番組', '役者が出るたびに上がる「揚幕」'],
    tip: "JR千駄ヶ谷駅・都営大江戸線 国立競技場駅から徒歩5分。チケットは国立劇場チケットセンターで予約します。初めてなら、短い解説から始まる「普及公演」がおすすめです。",
    insider: "各座席に小さな字幕画面があり、多くの公演で日本語と英語の字幕が出ます。能の古い言葉は日本人にも難しいので、東京の人も使っています。最初は狂言から。笑えて分かりやすく、そのあとの能にも入りやすくなります。舞台の奥の板に描かれた松は背景ではなく、神が降りてくる神聖な松を表しているので、どの演目でも変わりません。",
    shopNotes: ["国立競技場の近く、1960年から24時間営業のこってりした豚骨醤油ラーメンの店。券売機で食券を買って並びます。卓上の刻みねぎは入れ放題。"]
  });

  exp({
    id: 'tky_x_jingu', name: 'Baseball night at Jingu Stadium', ja: '神宮球場でナイター観戦', gq: '明治神宮野球場', area: 'Jingu Gaien',
    cats: ['experience', 'night', 'pop'], lat: 35.6746, lng: 139.7171, dur: 210, time: 'evening', cost: '¥¥', who: ['kids', 'couple', 'solo'], late: true,
    book: 'rec', bookUrl: 'https://ticket.yakult-swallows.co.jp/', season: "The pro season runs from spring to early autumn, with most games at night; there are no pro games in winter. University league games are played here in spring and autumn.",
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/%E3%83%A4%E3%82%AF%E3%83%AB%E3%83%88%E5%90%8D%E7%89%A9%E5%82%98%E3%82%92%E4%BD%BF%E3%81%A3%E3%81%9F%E5%BF%9C%E6%8F%B4_%2853226201444%29.jpg/960px-%E3%83%A4%E3%82%AF%E3%83%AB%E3%83%88%E5%90%8D%E7%89%A9%E5%82%98%E3%82%92%E4%BD%BF%E3%81%A3%E3%81%9F%E5%BF%9C%E6%8F%B4_%2853226201444%29.jpg', 'https://commons.wikimedia.org/wiki/File:%E3%83%A4%E3%82%AF%E3%83%AB%E3%83%88%E5%90%8D%E7%89%A9%E5%82%98%E3%82%92%E4%BD%BF%E3%81%A3%E3%81%9F%E5%BF%9C%E6%8F%B4_(53226201444).jpg', 'Nori Norisa', 'CC BY 2.0'),
    hours: 'Game days only · night games usually start in the early evening (see the schedule)',
    history: "Meiji Jingu Stadium opened in 1926 for the Tokyo Big6 university league, which still has priority here, and has been the home of the Tokyo Yakult Swallows since 1964. It is one of the few open-air pro ballparks in Tokyo. Under the Jingu Gaien redevelopment a new stadium is planned nearby, with the current one to be demolished after it opens — so this old ground has a limited life.",
    highlights: ["The Swallows fans' umbrella dance to 'Tokyo Ondo'", 'Beer under the open sky with the city lights around', "The 'lucky seven' cheer in the seventh inning", 'An old ballpark built for university baseball in 1926'],
    tip: "Buy tickets on the Swallows' official site. Gaienmae Station (Ginza Line) is about five minutes' walk. Outfield seats behind the home team are where the cheering happens; infield seats are calmer.",
    insider: "Bring a small clear plastic umbrella — it is the Swallows' cheering tool. Since the 1980s fans have opened them and swayed to the folk song 'Tokyo Ondo' each time the team scores and in the lucky seventh, and no one minds if you join in without knowing the words. Unlike in a dome, you feel the evening wind and see the sky darken over the game. For something very local, come to a Big6 university game on a spring or autumn weekend, when school cheer squads and brass bands fill the stands.",
    shops: [
      shop('Gaienmae Masudaya', '外苑前 増田屋', 'food', 'https://tabelog.com/tokyo/A1306/A130603/13049948/', 'Soba restaurant by Gaienmae Station, founded in 1939, for a bowl of noodles on the way to the ballpark. Closed Sundays (sometimes opens for nearby events).')
    ]
  }, {
    name: '神宮球場でナイター観戦', hours: '試合日のみ · ナイターはふつう夕方開始（日程を確認）',
    history: "明治神宮野球場は1926年、東京六大学野球のために開場し、今も大学野球が優先して使っています。1964年からは東京ヤクルトスワローズの本拠地。都内では数少ない屋外のプロ野球場です。神宮外苑の再開発で近くに新しい球場が建てられる計画で、完成後に今の球場は取り壊される予定です。この古い球場で見られるのも、あと何年かです。",
    highlights: ['「東京音頭」に合わせたスワローズファンの傘の応援', '空の下で飲むビールと街の灯り', '7回の「ラッキーセブン」の応援', '1926年に大学野球のために造られた古い球場'],
    tip: "チケットはスワローズの公式サイトで買えます。銀座線 外苑前駅から歩いて5分ほど。応援の中心はホーム側の外野席、内野席は落ち着いて見られます。",
    insider: "小さなビニール傘を持って行きましょう。スワローズの応援道具です。1980年代から、得点のたびとラッキーセブンに、ファンが傘を開いて「東京音頭」に合わせて揺らします。歌詞を知らなくても、一緒に揺らせば大丈夫。ドームと違って夜風を感じ、試合の途中で空が暮れていくのが見られます。もっと地元らしく楽しむなら、春・秋の週末の東京六大学野球へ。応援団とブラスバンドがスタンドを埋めます。",
    season: "プロ野球の公式戦は春から秋のはじめまで、ほとんどがナイターです。冬は試合がありません。大学野球は春と秋に行われます。",
    shopNotes: ["外苑前駅のそば、1939年創業のそば店。球場へ行く前の腹ごしらえに。日曜定休（周辺のイベントで開くこともあります）。"]
  });

  // ---------- Do ----------
  exp({
    id: 'tky_x_yakatabune', name: 'Yakatabune dinner cruise on the Sumida', ja: '隅田川の屋形船', gq: '屋形船 船宿釣新', area: 'Kuramae',
    cats: ['experience', 'food', 'night'], lat: 35.7039, lng: 139.7960, dur: 150, time: 'evening', cost: '¥¥¥', who: ['couple', 'kids'], late: true,
    book: 'rec', bookUrl: 'https://tsurishin.co.jp/',
    season: "In spring the boats pass under the cherry trees along the Sumida; in summer they are booked out for the fireworks.",
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Yakatabune-sumidagawa-may15-2016.jpg/960px-Yakatabune-sumidagawa-may15-2016.jpg', 'https://commons.wikimedia.org/wiki/File:Yakatabune-sumidagawa-may15-2016.jpg', 'Nesnad', 'CC BY-SA 4.0'),
    hours: 'Lunch and evening sailings on set days (see the boathouse calendar)',
    history: "Pleasure boats with a roofed cabin have floated on the Sumida since the Edo period, run by funayado (boathouses) that also served food. In the Meiji era Yanagibashi, where the Kanda River meets the Sumida, was a lively district of restaurants and geisha with boats coming and going. Flood walls and pollution emptied the river in the 1950s; the boats came back from the late 1970s and now sail mainly from boathouses along the Sumida and the bay.",
    highlights: ['Tempura fried on board as you sail', 'Passing under the Sumida bridges and near Skytree', 'Out into Tokyo Bay with the city lights', 'A lantern-lit cabin on the dark river'],
    tip: "Tsurishin sails from Umayabashi pier, two minutes from Kuramae Station (Oedo Line exit A7). Small parties join a shared boat (noriai), possible from two people; groups of 15 or more can charter. Book ahead and check the sailing calendar.",
    insider: "Most Tokyo people only ride a yakatabune for a company year-end party — but a shared boat lets two people do it too. The cabin is for eating; the real moment is stepping outside, when the crew allows, as the boat slows under the bridges or out in the bay. Ask for your tempura as it comes out of the oil: the boatman-cooks fry it on board, which is the old funayado style.",
    shops: [
      shop('Yanagibashi Komatsuya', '柳ばし 小松屋', 'shop', 'https://tabelog.com/tokyo/A1311/A131103/13058636/', 'Tsukudani (soy-simmered fish and seaweed) shop at Yanagibashi, founded in 1881 as a boathouse that took patrons out on the river; about 20 minutes on foot downriver. Closed Sundays and holidays.')
    ]
  }, {
    name: '隅田川の屋形船', hours: '昼・夕方の便を決まった日に運航（船宿のカレンダーで確認）',
    history: "屋根付きの遊覧船は、江戸時代から隅田川に浮かび、料理も出す「船宿」が営んできました。明治の柳橋は、神田川が隅田川に注ぐあたりの料亭と花街で、舟がひっきりなしに行き交いました。1950年代には堤防と汚れで川から舟が消えましたが、1970年代後半から再びにぎわい、今はおもに隅田川沿いと湾岸の船宿から出ています。",
    highlights: ['船の上で揚げる天ぷら', '隅田川の橋をくぐり、スカイツリーのそばを通る', '東京湾に出て街の夜景を見る', '暗い川面に提灯の灯る船室'],
    tip: "船宿 釣新は、都営大江戸線 蔵前駅A7出口から徒歩2分の「うまや橋」乗船場から出ます。少人数は2名からの「乗合」、15名以上なら貸切。早めに予約し、運航カレンダーを確認してください。",
    insider: "東京の人でも屋形船は会社の忘年会で乗るくらいですが、乗合なら2人でも乗れます。船室は食事の場所。いちばんの見どころは、橋の下や湾の上で船がゆっくりになったとき、船の人の案内で外に出て眺める景色です。天ぷらは揚げたてを。船頭さんが船の上で揚げるのが、昔の船宿のやり方です。",
    season: "春は隅田川の桜の下を、夏は花火の日の予約で埋まります。",
    shopNotes: ["柳橋の佃煮店。明治14年（1881年）創業で、もとは客を舟で川へ案内する船宿でした。乗船場から川下へ歩いて20分ほど。日曜・祝日休み。"]
  });

  exp({
    id: 'tky_x_zenshoan', local: true, name: 'Evening zazen at Zensho-an, Yanaka', ja: '谷中 全生庵の坐禅会', gq: '全生庵', area: 'Yanaka',
    cats: ['experience', 'temple', 'culture'], lat: 35.7242, lng: 139.7668, dur: 150, time: 'evening', cost: '¥', who: ['solo', 'budget'],
    book: 'rec', bookUrl: 'https://zenshoan.com/kouza_zazenkai/',
    season: "Every August the temple shows the ghost paintings collected by the storyteller Encho (admission ¥500).",
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Zenshoan_Temple_%40_Nippori_%289281301799%29.jpg/960px-Zenshoan_Temple_%40_Nippori_%289281301799%29.jpg', 'https://commons.wikimedia.org/wiki/File:Zenshoan_Temple_@_Nippori_(9281301799).jpg', 'Guilhem Vellut', 'CC BY 2.0'),
    hours: 'Sunday zazen 18:00–20:00 (some Sundays off — see the temple site); first-timers by 17:30',
    history: "Zensho-an is a Rinzai Zen temple founded in 1883 by the swordsman and statesman Yamaoka Tesshu to pray for those who died on both sides of the Meiji Restoration. Tesshu was the Zen teacher of San'yutei Encho, the great rakugo storyteller, who is buried here. Politicians and business people have sat zazen here for generations.",
    highlights: ['Sitting zazen with the Sunday group', "The graves of Yamaoka Tesshu and the storyteller Encho", "Encho's ghost paintings, shown every August", 'A quiet walk up Sansakizaka slope in Yanaka'],
    tip: "First-timers must book online (ten places, one booking per person), pay ¥1,000 and arrive by 17:30 for instruction; from the second time it is ¥500 and no booking. Sitting is on the floor, not on chairs, so wear loose clothes. A short walk up Sansakizaka slope from Sendagi Station.",
    insider: "Zazen here is the real weekly practice of a Zen temple, not a tourist session — which is exactly why Tokyo people come after a busy week. In the quiet hall the start and end are signalled by sounds, not words; just follow the person next to you. Come in August and the same temple shows Encho's collection of ghost paintings, a summer tradition tied to his ghost stories, and rakugo storytellers gather for a memorial event for him.",
    shops: [
      shop('Kikumi Senbei', '菊見せんべい総本店', 'sweets', 'https://tabelog.com/tokyo/A1311/A131106/13018372/', 'Rice-cracker shop founded in 1875 at the foot of Dangozaka by Sendagi Station, known for its square senbei. Closed Mondays.')
    ]
  }, {
    name: '谷中 全生庵の坐禅会', hours: '日曜坐禅会 18:00〜20:00（休会日あり、寺のサイトで確認） · 初めての人は17:30までに',
    history: "全生庵は、剣と禅の人・山岡鉄舟が、明治維新で敵味方なく亡くなった人を弔うために1883年に建てた臨済宗の寺です。鉄舟は落語の名人・三遊亭円朝の禅の師で、円朝の墓もここにあります。政治家や経営者が代々坐禅に通ってきた寺としても知られます。",
    highlights: ['日曜の坐禅会で坐る', '山岡鉄舟と三遊亭円朝の墓', '毎年8月に公開される円朝ゆかりの幽霊画', '谷中・三崎坂の静かな坂道'],
    tip: "初めての人はサイトから予約が必要です（定員10名、1人ずつ申し込み）。初回は1,000円で、17時30分までに来て坐り方の指導を受けます。2回目からは500円、予約不要。椅子ではなく床に坐るので、ゆったりした服で。千駄木駅から三崎坂を少し上ります。",
    insider: "ここの坐禅は観光向けの体験ではなく、禅寺の毎週の修行そのもの。だからこそ、忙しい1週間の終わりに東京の人が通います。静かな堂内では、始まりと終わりは言葉ではなく音で知らされます。隣の人に合わせれば大丈夫です。8月に来れば、同じ寺で円朝の集めた幽霊画が公開されます。怪談噺で知られた円朝にちなむ夏の行事で、噺家たちが集う円朝ゆかりの催しもあります。",
    season: "毎年8月、円朝が遺した幽霊画を公開します（拝観料500円）。",
    shopNotes: ["1875年創業、千駄木駅すぐの団子坂下にあるせんべい店。四角いせんべいで知られます。月曜定休。"]
  });

  // ---------- Plan ----------
  window.PLANS.push(
    { id: 'tky_x_day', region: R, icon: '♨️', tags: ['experience', 'culture'], start: 8, stops: ['tky_x_kosugiyu', 'tky_x_suehirotei', 'tky_x_jingu'] }
  );
  Object.assign(TE.plans, {
    tky_x_day: { title: 'A Tokyoite’s day off: bath, rakugo, baseball', desc: "Best on a weekend in the baseball season. Start with a morning bath at Kosugi-yu in Koenji (opens 8:00 on weekends and holidays), ride the Chuo Line to Shinjuku and walk into Suehirotei for the noon rakugo show — stay as long as you like. Finish with a night game at Jingu Stadium, umbrella in hand." }
  });
  Object.assign(TJ.plans, {
    tky_x_day: { title: '東京の人の休日：銭湯・寄席・ナイター', desc: "野球シーズンの週末向け。朝は高円寺・小杉湯の朝風呂（土日祝は8時から）。中央線で新宿へ出て、正午からの末廣亭の昼の部にふらりと入り、好きなだけ笑います。締めは神宮球場のナイター。傘を持って行きましょう。" }
  });

  Object.assign(TJ.areas, {
    Takinogawa: '滝野川', Koenji: '高円寺', Shinjuku: '新宿', Ginza: '銀座', Sendagaya: '千駄ヶ谷', 'Jingu Gaien': '神宮外苑', Kuramae: '蔵前', Yanaka: '谷中'
  });
})();
