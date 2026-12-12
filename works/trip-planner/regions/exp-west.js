// West Japan experiences — beer breweries and folk crafts (mingei) in Kyoto, Osaka, Fukuoka and Okinawa.
// Loaded after the region files; merges into their globals. Each spot names its own region.
// Facts checked 2026-12-12: official pages (kanjiro.jp via its search listing — the site's certificate had expired —,
// Kyoto Prefecture industrial-tourism page and suntory.co.jp search listings for the Suntory brewery, asahibeer.co.jp
// Suita museum + reservation page + 2025 renewal release, hakata-dentou-kougeikan.jp + Fukuoka City page, orionbeer.co.jp
// Happy Park page + booking FAQ, ryukyu-glass.co.jp workshop / facilities / access pages), Kyoto City museum page,
// Wikipedia (Kawai Kanjiro, Ryukyu glass), Ryukyu Shimpo (Orion history). Shops on Tabelog (open, no closure notice).
// Photos: Wikimedia Commons. Coordinates: OSM (Nominatim) / the official Google Maps link (Hakata craft center).
// Left out after checking: Asahi Hakata factory (no tour listed on Asahi's brewery page; the factory is planned to move
// to Tosu from 2027), Japan Folk Crafts Museum Osaka (autumn show ends 2026-12-15, then closed until a spring show
// whose dates are not yet published), a bingata workshop (Ryukyu glass chosen instead; bingata already appears at Okinawa World).
(function () {
  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TJ = window.REGION_TEXT.ja;

  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  const exp = (region, en, ja) => { window.SPOTS.push(Object.assign({ region }, en)); TJ.spots[en.id] = ja; };

  // ---------- Kyoto ----------
  exp('kyoto', {
    id: 'kyo_x_kanjiro', local: true, name: "Kawai Kanjiro's House (potter's home and kiln)", ja: '河井寛次郎記念館', gq: '河井寛次郎記念館', area: 'Gojozaka',
    cats: ['experience', 'culture'], lat: 34.9936, lng: 135.7744, dur: 60, time: 'any', cost: '¥', who: ['solo', 'couple'], closed: [1], rain: true,
    shut: ['2026-12-26/2027-01-07'],
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Kawai_Kanjiro%27s_House%2C_Kyoto.jpg/960px-Kawai_Kanjiro%27s_House%2C_Kyoto.jpg', "https://commons.wikimedia.org/wiki/File:Kawai_Kanjiro's_House,_Kyoto.jpg", 'Nicholas & Debra Jewell', 'CC BY 2.0'),
    hours: '10:00–17:00 (last entry 16:30) · closed Mondays (open on holidays, closed the next day) · summer and winter breaks — winter 26 Dec 2026 – 7 Jan 2027 · adults ¥1,000',
    history: "Kawai Kanjiro (1890–1966), born in Yasugi in Shimane, was one of the great potters of the mingei (folk craft) movement, which found beauty in the everyday things made by unknown craftspeople. In 1937 he designed this house in Gojozaka, Kyoto's old pottery quarter, as his home and workplace, with a studio and a climbing kiln behind it. He declined official honours, including the title of Living National Treasure. The house was opened as a museum, run by his family, in 1973.",
    highlights: ['The two-storey hall with its sunken hearth (irori)', 'Chairs, furniture and fittings that Kanjiro designed or collected himself', 'His ceramics, wood carvings and calligraphy, changed a little each season', 'The studio and the climbing kiln (noborigama) at the back'],
    tip: "About 10 minutes on foot from Keihan Kiyomizu-Gojo Station, or a few minutes from the Umamachi city-bus stop. Check the official site for the summer and winter breaks before you go.",
    insider: "This is not a gallery with labels but a house left as it was lived in: almost every chair, table and box was designed, made or chosen by Kanjiro, so look at the furniture as closely as the pots. Walk right through to the back and you reach the long climbing kiln stepping up the slope — the reason a potter chose this street. Gojozaka is still a potters' neighbourhood: a few doors away, Ichikawaya Coffee serves its coffee in a former pottery workshop, in cups made by the owner's potter brother.",
    shops: [
      shop('Ichikawaya Coffee', '市川屋珈琲', 'cafe', 'https://tabelog.com/kyoto/A2601/A260301/26026585/', "Café opened in 2015 in a 200-year-old townhouse in the same block — once the owner's grandfather's pottery workshop. Known for its seasonal fruit sandwich and flannel-drip coffee. 8:00–17:00, no regular closing day; no reservations.")
    ]
  }, {
    name: '河井寛次郎記念館', hours: '10:00〜17:00（入館は16:30まで）· 月曜休館（祝日は開館し翌日休館）· 夏期・冬期休館あり（冬期は2026年12月26日〜2027年1月7日）· 大人1,000円',
    history: "河井寛次郎（1890〜1966）は島根県安来生まれの陶工で、名もない職人の日用品に美を見いだした民藝運動の中心人物のひとりです。1937年、京都の焼き物の町・五条坂に、自ら設計した住まい兼仕事場を建てました。奥には仕事場と登り窯があります。人間国宝などの公的な栄誉は辞退しました。家族の手で1973年に記念館として公開されています。",
    highlights: ['囲炉裏のある吹き抜けの広間', '寛次郎が自らデザインし、集めた椅子や家具', '季節ごとに少しずつ替わる陶器・木彫・書', '奥の仕事場と登り窯'],
    tip: "京阪 清水五条駅から歩いて10分ほど、市バス「馬町」からは数分です。夏期・冬期の休館があるので、出かける前に公式サイトで確かめましょう。",
    insider: "ここは説明札の並ぶ美術館ではなく、暮らしたままの家です。椅子も机も箱も、ほとんどが寛次郎のデザインか、手で作ったもの、選んだもの。焼き物と同じくらい家具をじっくり見てください。いちばん奥まで進むと、斜面を段々に上る長い登り窯に出ます。陶工がこの通りを選んだ理由そのものです。五条坂はいまも焼き物の町で、数軒先の市川屋珈琲は、もと焼き物の工房だった町家で、陶芸家の兄が作った器でコーヒーを出しています。",
    shopNotes: ["同じ町内、築200年の町家を改装して2015年に開いた喫茶。もとは店主の祖父の焼き物の工房でした。季節のフルーツサンドとネルドリップのコーヒーで知られます。8:00〜17:00、定休日なし、予約不可。"]
  });

  exp('kyoto', {
    id: 'kyo_x_suntory', name: 'Suntory Kyoto Brewery tour (Nagaokakyo)', ja: 'サントリー〈天然水のビール工場〉京都（見学ツアー）', gq: 'サントリー 天然水のビール工場 京都', area: 'Nagaokakyo',
    daytrip: true, pref: { en: 'Kyoto', ja: '京都府', town: { en: 'Nagaokakyo', ja: '長岡京' } },
    cats: ['experience', 'food'], lat: 34.9100, lng: 135.6944, dur: 120, time: 'any', cost: '¥', who: ['couple'], yearEnd: true, rain: true,
    book: 'must', bookUrl: 'https://www.suntory.co.jp/factory/kyoto/',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Suntory_Kyoto_Brewery.JPG/960px-Suntory_Kyoto_Brewery.JPG', 'https://commons.wikimedia.org/wiki/File:Suntory_Kyoto_Brewery.JPG', 'Kirakirameister', 'CC BY-SA 3.0'),
    hours: 'Tours by reservation · closed over New Year and on factory holidays — see the official calendar',
    history: "Suntory opened this brewery in Nagaokakyo in 1969 as its second beer plant, in a town southwest of Kyoto known for good natural water. Today it brews The Premium Malt's. In 2025 the tour was renewed and became a paid tour.",
    highlights: ["The Premium Malt's tour: touching the raw ingredients and following the beer from brewing to packaging", 'A tasting at the end', 'Rows of tall silver tanks at the entrance', "A monthly 'dusk' tour for adults only"],
    tip: "Book ahead on the official site or by phone; paid tours close at noon three days before. A free shuttle bus runs from JR Nagaokakyo Station, or walk about 10 minutes from Hankyu Nishiyama-Tennozan Station. The tour is about 90 minutes; the 2025 announcement put it at ¥1,000, free under 20 — check the current price when booking.",
    insider: "This is a working brewery, so come on a weekday and you may see the lines running. Drivers and anyone under 20 get soft drinks instead, which is why most visitors come by the free shuttle. Once a month there is a short evening 'dusk' tour for over-20s only (the next dates are 18 December 2026 and 15 January 2027) — the official site lists the following ones.",
  }, {
    name: 'サントリー〈天然水のビール工場〉京都（見学ツアー）', hours: '見学は予約制 · 年末年始と工場の休業日は休み（公式のカレンダーで確認）',
    history: "サントリーが1969年、ビールの2番目の生産拠点として長岡京市に開いた工場です。京都の南西、良い水に恵まれた土地で、いまは「ザ・プレミアム・モルツ」を造っています。2025年に見学ツアーが新しくなり、有料になりました。",
    highlights: ['「ザ・プレミアム・モルツ」のツアー：原料に触れ、仕込みから缶・瓶詰めまでを見る', '最後の試飲', '入口に並ぶ背の高い銀色のタンク', '月1回、20歳以上限定の「夕暮れ」のツアー'],
    tip: "公式サイトか電話で予約します。有料ツアーの締め切りは3日前の正午です。JR長岡京駅から無料のシャトルバスがあり、阪急 西山天王山駅からは歩いて10分ほど。ツアーは約90分で、2025年の発表では1,000円（20歳未満は無料）。予約のときに最新の料金を確かめてください。",
    insider: "実際に動いている工場なので、平日に行くと製造ラインが動く様子を見られることがあります。車で来た人や20歳未満の人はソフトドリンクになるため、多くの人は無料シャトルバスで来ます。月に1回、20歳以上だけの短い夕方のツアー「夕暮れのビール体験」もあります（次は2026年12月18日と2027年1月15日）。その先の日程は公式サイトで。",
  });

  // ---------- Osaka ----------
  exp('osaka', {
    id: 'osa_x_asahi', name: 'Asahi Beer Museum (Suita brewery tour)', ja: 'アサヒビール ミュージアム（吹田工場の見学）', gq: 'アサヒビール ミュージアム 吹田', area: 'Suita',
    pref: { en: 'Osaka', ja: '大阪府', town: { en: 'Suita', ja: '吹田' } },
    cats: ['experience', 'food'], lat: 34.7641, lng: 135.5220, dur: 90, time: 'any', cost: '¥', who: ['couple'], yearEnd: true, rain: true,
    book: 'must', bookUrl: 'https://factory.asahibeer.co.jp/reservations/add-day?area=suita',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Asahi_Beer_Suita_Factory.JPG/960px-Asahi_Beer_Suita_Factory.JPG', 'https://commons.wikimedia.org/wiki/File:Asahi_Beer_Suita_Factory.JPG', 'Tokumeigakarinoaoshima', 'CC0'),
    hours: 'Tours start between 10:00 and 15:00 · irregular closing days, and closed 26 Dec – 4 Jan (see the booking calendar) · adults (20+) ¥1,000, elementary-school age and up ¥300',
    history: "Osaka Beer Company finished its first brewery here in Suita in 1891, by springs of clean water, and launched 'Asahi Beer' in 1892 — so this plant is where the Asahi brand was born. It is still Asahi's only brewery in the Kansai region and makes Super Dry. The Asahi Beer Museum opened here in 2022 and was renewed in April 2025.",
    highlights: ['A theatre, then a walk through the museum and the brewery', 'Tasting up to two glasses, including Super Dry', "The story of the 1891 brewery where Asahi began"],
    tip: "About 10 minutes on foot from JR Suita Station (JR Kyoto Line) or Hankyu Kishibe Station. Booking is required: online for 1–6 people until noon the day before, otherwise by phone. Do not come by car — drivers cannot taste, and parking is limited.",
    insider: "The tour is about 90 minutes: a short film, the museum and brewery, then tasting — at most two drinks each, with soft drinks for under-20s and drivers. Under-20s may only join with an adult. The official pages do not mention tours in English, so expect Japanese and check when you book. Production lines sometimes stop, so the factory floor may be quiet on your day.",
  }, {
    name: 'アサヒビール ミュージアム（吹田工場の見学）', hours: '見学の開始は10:00〜15:00 · 不定休、12月26日〜1月4日は休館（予約カレンダーで確認）· 20歳以上1,000円、小学生以上300円',
    history: "大阪麦酒会社が1891年、きれいな湧き水のある吹田に最初の工場を完成させ、1892年に「アサヒビール」を発売しました。ここはアサヒのブランドが生まれた工場です。いまも関西で唯一のアサヒビールの工場で、「スーパードライ」を造っています。2022年に「アサヒビール ミュージアム」が開き、2025年4月にリニューアルしました。",
    highlights: ['シアター、ミュージアムと工場の見学', '「スーパードライ」などを2杯まで試飲', 'アサヒが始まった1891年の工場の物語'],
    tip: "JR京都線 吹田駅、阪急 岸辺駅から歩いて10分ほど。予約が必要です。ネットは1〜6名で前日の正午まで、それ以降は電話で。車では来ないでください。運転する人は試飲できず、駐車場も限られます。",
    insider: "ツアーは約90分で、シアター→ミュージアムと工場→試飲の流れ。試飲は1人2杯まで、20歳未満と運転する人はソフトドリンクです。20歳未満だけでは参加できません。公式ページには英語のツアーの案内がないので、日本語での案内と考え、予約のときに確かめましょう。製造ラインが止まっている日もあります。",
  });

  // ---------- Fukuoka ----------
  exp('fukuoka', {
    id: 'fuk_x_craft', local: true, name: 'Hakata Traditional Craft Center (Hakata dolls and Hakata-ori)', ja: 'はかた伝統工芸館（博多人形・博多織）', gq: 'はかた伝統工芸館', area: 'Hakata',
    cats: ['experience', 'culture'], lat: 33.5938, lng: 130.4182, dur: 45, time: 'any', cost: 'Free', who: ['solo', 'budget', 'easy'], closed: [3], yearEnd: true, rain: true,
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/%E7%94%B0%E4%B8%AD%E5%8B%87%E5%8D%9A%E5%A4%9A%E4%BA%BA%E5%BD%A2%EF%BC%88%E9%9B%85%EF%BC%89.jpg/960px-%E7%94%B0%E4%B8%AD%E5%8B%87%E5%8D%9A%E5%A4%9A%E4%BA%BA%E5%BD%A2%EF%BC%88%E9%9B%85%EF%BC%89.jpg', 'https://commons.wikimedia.org/wiki/File:%E7%94%B0%E4%B8%AD%E5%8B%87%E5%8D%9A%E5%A4%9A%E4%BA%BA%E5%BD%A2%EF%BC%88%E9%9B%85%EF%BC%89.jpg', '氏子', 'CC BY-SA 4.0'),
    hours: '10:00–18:00 (last entry 17:30) · closed Wednesdays (next weekday if a holiday) and 29 Dec – 3 Jan · free',
    history: "Fukuoka City's showcase for Hakata's crafts — Hakata dolls (painted unglazed clay figures), Hakata-ori silk weaving, Hakata papier-mâché (hariko) and more. It moved on 2 May 2025 to Shotenji-dori, the street of Jotenji temple. Hakata-ori is said to go back to 1241, when a Hakata merchant returned from Song China with the monk Enni, Jotenji's founder, bringing weaving skills with him.",
    highlights: ['Hakata dolls and Hakata-ori by working craftspeople', 'A small exhibition corner that changes every week or two', 'Sunday workshops: painting a Hakata doll or hariko, or making something from hand-woven Hakata-ori', 'Jotenji temple, just up the street'],
    tip: "About 6 minutes on foot from Hakata Station or from Gion Station (subway). Workshops are paid and held on some Sundays, rotating between Hakata dolls, hariko and Hakata-ori — check the workshop page for the date, price and whether you need to book (call 092-409-5450).",
    insider: "Most visitors pass Hakata dolls in station gift shops; here you see pieces by named craftspeople, and on workshop Sundays you can paint one yourself with a doll maker beside you. Come on the right Sunday and you can make a little purse from hand-woven Hakata-ori. Then walk a minute to Jotenji: its founder Enni is linked by tradition both to Hakata-ori and to the stone that calls Hakata the birthplace of udon and soba.",
  }, {
    name: 'はかた伝統工芸館（博多人形・博多織）', hours: '10:00〜18:00（入館は17:30まで）· 水曜休館（祝日の場合は翌平日）、12月29日〜1月3日休館 · 入館無料',
    history: "博多人形（素焼きに色を付けた人形）、博多織、博多張子など、博多の伝統工芸を見せる福岡市の施設です。2025年5月2日に、承天寺のある承天寺通りへ移りました。博多織は1241年、宋から戻った承天寺の開山・円爾とともに帰国した博多の商人が、織りの技を持ち帰ったのが始まりと伝わります。",
    highlights: ['職人の手による博多人形と博多織', '1〜2週間ごとに替わる企画展示コーナー', '日曜の体験教室：博多人形や張子の絵付け、手織りの博多織の小物づくり', '通りの先の承天寺'],
    tip: "博多駅からも地下鉄 祇園駅からも歩いて6分ほど。体験教室は有料で、日曜のいくつかの日に博多人形・張子・博多織を順に開いています。日にち・料金・予約の要否は体験教室のページで確かめるか、電話（092-409-5450）で。",
    insider: "博多人形は駅の土産物売り場で見かけるだけ、という人がほとんど。ここでは名前のある職人の作品を見られ、体験の日曜には人形師の隣で自分で絵付けもできます。日が合えば、手織りの博多織で小さながま口を作る回も。そのあと1分歩いて承天寺へ。開山の円爾は、博多織の始まりとも、「饂飩蕎麦発祥之地」の碑とも結びつけて語られる人です。",
  });

  // ---------- Okinawa ----------
  exp('okinawa', {
    id: 'oki_x_orion', name: 'Orion Happy Park (Orion Beer Nago brewery tour)', ja: 'オリオンハッピーパーク（オリオンビール名護工場の見学）', gq: 'オリオンハッピーパーク', area: 'Nago',
    cats: ['experience', 'food'], lat: 26.5870, lng: 127.9895, dur: 60, time: 'any', cost: '¥', who: ['couple'], closed: [0, 1], yearEnd: true, rain: true,
    book: 'must', bookUrl: 'https://happypark.orionbeer.co.jp/?lng=en-US',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Orion_Happy_Park_%2834014229165%29.jpg/960px-Orion_Happy_Park_%2834014229165%29.jpg', 'https://commons.wikimedia.org/wiki/File:Orion_Happy_Park_(34014229165).jpg', 'othree', 'CC BY 2.0'),
    hours: 'Guided tours by reservation · closed Sundays, Mondays, New Year and some other days · price: see the booking page',
    history: "Okinawa Beer was founded in 1957 by Gushiken Sosei, who chose Nago for its good water; the name 'Orion' was picked from entries sent in by the public, and the company took that name in 1959. Orion Happy Park is the visitor centre of the Nago brewery, where a guide leads you through the plant before a tasting of freshly made beer.",
    highlights: ['A guided walk through the Nago brewery', 'Freshly made Orion draft at the end', 'The copper mash pan from the early days, shown in the hall', 'Restaurant and shop on site'],
    tip: "From Naha, drive up the Okinawa Expressway to its end (Kyoda IC) and continue on Route 58 for about 10 minutes; express bus 111 from Naha Airport goes to Nago Bus Terminal. There is no shuttle, and parking is limited.",
    insider: "Tours are in Japanese only — guidebooks in English, Korean and Chinese are handed out — and each tour takes at most 30 people, so book: online opens one month ahead and closes at 16:00 the day before (up to 10 people). Drivers get soft drinks, and the brewery asks visitors not to use a designated-driver service, so plan who drives. In the hall, look for the big copper mash pan used from the brewery's first years, a reminder that this Okinawan beer has been brewed in Nago from the start.",
    shops: [
      shop('Miyazato Soba', '宮里そば', 'food', 'https://tabelog.com/okinawa/A4702/A470201/47000154/', "Ticket-machine Okinawa soba diner in Miyazato, Nago, a short drive from the brewery, where locals and travellers share tables; known for soki soba with a strip of kelp on top. Mon–Sat 10:00–16:30, closed Sundays; no reservations.")
    ]
  }, {
    name: 'オリオンハッピーパーク（オリオンビール名護工場の見学）', hours: 'ガイド付きの見学は予約制 · 日・月曜、年末年始ほか指定休業日は休み · 料金は予約ページで',
    history: "1957年、具志堅宗精が沖縄ビールを創業しました。良い水を求めて名護に工場を建てたとされます。「オリオン」の名は県民からの公募で選ばれ、1959年に社名もオリオンビールになりました。オリオンハッピーパークは名護工場の見学施設で、ガイドの案内で工場を回り、最後にできたてのビールを味わいます。",
    highlights: ['ガイドと歩く名護工場', '最後にできたてのオリオン生ビール', 'ホールに置かれた創業当時の銅の仕込釜', '敷地内のレストランとショップ'],
    tip: "那覇からは沖縄自動車道の終点・許田ICで降り、国道58号を北へ10分ほど。バスなら那覇空港から高速バス111番で名護バスターミナルへ。シャトルバスはなく、駐車場も限られます。",
    insider: "見学は日本語のみ（英語・韓国語・中国語のガイドブックあり）で、1回30名まで。予約しましょう。ネット予約は1か月前から前日16時まで（10名まで）。運転する人はソフトドリンクで、工場は運転代行の利用もすすめていないので、誰が運転するか決めてから。ホールでは、創業当時に使われた大きな銅の仕込釜を探してください。この沖縄のビールが最初から名護で造られてきたことを物語ります。",
    shopNotes: ["工場から車ですぐ、名護市宮里の食券式の沖縄そば食堂。地元の人も旅行者も集まり、昆布がのったソーキそばで知られます。月〜土 10:00〜16:30、日曜定休、予約不可。"]
  });

  exp('okinawa', {
    id: 'oki_x_glass', name: 'Ryukyu Glass Village (glassblowing, Itoman)', ja: '琉球ガラス村（吹きガラス体験・糸満）', gq: '琉球ガラス村', area: 'Itoman',
    cats: ['experience', 'culture'], lat: 26.0987, lng: 127.6768, dur: 90, time: 'any', cost: '¥¥', who: ['kids', 'couple'], rain: true,
    book: 'rec', bookUrl: 'https://www.ryukyu-glass.co.jp/workshop',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Ryukyu_Glass_1.jpg/960px-Ryukyu_Glass_1.jpg', 'https://commons.wikimedia.org/wiki/File:Ryukyu_Glass_1.jpg', 'yawning hunter', 'CC BY 2.0'),
    hours: '9:30–17:30, open every day (last workshop entry 16:00; some special days differ) · entry free, workshops paid',
    history: "Ryukyu glass began after the Second World War, when glassmakers short of materials melted down empty cola and beer bottles thrown away at the US bases; the bubbles and thick colours that came from recycling became its character. Ryukyu Glass Village in Itoman, in the south of the island, calls its RGC Factory the largest hand-made glass workshop in Okinawa, with a shop and hands-on workshops around it.",
    highlights: ['Watching glassblowers at the furnace in the RGC Factory (demonstrations about 10:00–16:30)', 'Blowing and shaping your own glass with real tools', 'Walk-in workshops: painting glass, gel candles, photo frames and more', 'The Glass Garden, a little house built of Ryukyu glass and iron'],
    tip: "About 25 minutes by car from Naha Airport along Route 331 (do not drive past Himeyuri Tower). By bus: No. 89 from Naha Bus Terminal to Itoman, then No. 82 or 108 to the 'Ryukyu Glass Village' stop. Set your car navigation by phone number 098-997-4784 — a name search may send you to its other shops.",
    insider: "The glassblowing workshop (from ¥4,400 for a cup) is the one to book — reservations open two weeks ahead, and the session starts 30 minutes before the time shown. Your glass must cool slowly overnight, so you do not take it home: it is checked and posted 2–7 days later, which suits people still travelling in Japan better than a last-day visit. For something to carry away the same day, choose a walk-in painting workshop instead. Before you start, watch the craftsmen in the factory for a few minutes — you will copy exactly their moves.",
  }, {
    name: '琉球ガラス村（吹きガラス体験・糸満）', hours: '9:30〜17:30、年中無休（体験の最終受付16:00、特別営業日は変更あり）· 入館無料、体験は有料',
    history: "琉球ガラスは戦後、資源が足りないなか、アメリカ軍基地で捨てられたコーラやビールの空き瓶を溶かして作ったのが始まりです。再生の過程で入る気泡や厚みのある色が、そのまま持ち味になりました。沖縄本島南部・糸満の琉球ガラス村は、工房「RGCファクトリー」を県内最大の手作りガラス工房とうたい、ショップや体験工房を備えています。",
    highlights: ['RGCファクトリーで、炉の前の職人の吹きガラスを見る（実演はおおむね10:00〜16:30）', '本物の道具で自分のグラスを吹いて形づくる', '予約なしの体験：ガラスの絵付け、ジェルキャンドル、フォトフレームなど', '琉球ガラスと鉄でできた「ガラスの家」（GLASS GARDEN）'],
    tip: "那覇空港から国道331号を車で約25分（ひめゆりの塔まで行くと行き過ぎ）。バスは那覇バスターミナルから89番で糸満へ、82番か108番に乗り換えて「琉球ガラス村」下車。カーナビは電話番号098-997-4784で。名前で探すとほかの店が出ることがあります。",
    insider: "予約したいのは吹きガラス体験（グラスなどで4,400円から）。予約は2週間前から受け付け、体験は表示の時刻の30分前から始まります。ガラスは一晩かけてゆっくり冷ますので持ち帰れず、検品のあと2〜7日で発送されます。旅の最終日より、まだ日本を旅している日に向く体験です。その日に持ち帰りたいなら、予約なしの絵付け体験を。始める前に工房で職人の手元を数分見ておくと、まねる動きがそのまま分かります。",
  });

  Object.assign(TJ.areas, { Gojozaka: '五条坂', Nagaokakyo: '長岡京', Suita: '吹田', Hakata: '博多', Nago: '名護', Itoman: '糸満' });
})();
