// Transport guide: kyoto, osaka, fukuoka, okinawa. Shown at the top of the Tips tab.
// Checked 2026-12-12. Sources:
// - https://kyoto.travel/en/info/transportation/index.html (KIX/Itami/Shinkansen to Kyoto times)
// - https://kyoto.travel/en/info/transportation/train/ (subway, Keihan, Hankyu, Randen, JR; Arashiyama, Fushimi Inari, Uji)
// - https://kyoto.travel/en/info/transportation/bus/ (city bus flat fare ¥230, crowding, 1-day pass coverage)
// - https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/ticket/regular_1day_card_comm.html (Subway & Bus 1-day pass ¥1,100)
// - https://www.city.kyoto.lg.jp/kotsu/page/0000284803.html (bus-only 1-day pass ended 2024-03-31)
// - https://ja.kyoto.travel/feature/traffic2.php (Itami bus about 50–55 min, Nozomi Tokyo–Kyoto)
// - https://www.hieizan.or.jp/access/ , https://sakamoto-cable.jp/access/ , https://sakamoto-cable.jp/guide/ (Mt Hiei)
// - https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/ (Haruka stops; fares changed 2026-11-01, so not quoted)
// - https://www.westjr.co.jp/travel-information/en/train-usage-guide/howto/guide/ (Haruka, Kansai Airport Rapid, ICOCA at KIX)
// - https://www.nankai.co.jp/en_railway/access-fromkix (rapi:t fastest 34 min, Airport Express about 45 min)
// - https://www.kate.co.jp/en/ (KIX limousine bus destinations)
// - https://www.osaka-monorail.co.jp/language/zh/route/osaka-airport-route/ (Itami → Umeda / Shin-Osaka via monorail)
// - https://osaka-info.jp/en/information/osaka-faq/ (KIX 40–60 min, Itami about 30 min, Nozomi about 2.5 h)
// - https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php (Enjoy Eco Card ¥820 / ¥620)
// - https://osaka-amazing-pass.com/en/info.html (Osaka Amazing Pass ¥3,500 / ¥5,000, digital only)
// - https://www.visitnara.jp/travel-to-nara/ , https://www.visitnara.jp/getting-around-nara/ (Nara and Horyuji)
// - https://www.fukuoka-airport.jp/en/target/beginner.html , https://gofukuoka.jp/about/directions/ (airport, Shinkansen)
// - https://subway.city.fukuoka.lg.jp/eng/fare/one/ (subway 1-day ¥640, IC cards)
// - https://www.nishitetsu.jp/en/sightseeing/ , https://www.nishitetsu.jp/en/bus/ (Nishitetsu train/bus, nimoca)
// - https://www.dazaifutenmangu.or.jp/en/plan/getting-to-dazaifu-tenmangu/ (Dazaifu routes)
// - https://www.city.munakata.lg.jp/kanko/kiji0032327/index.html , https://www.city.munakata.lg.jp/kanko/kiji0037594/index.html
// - https://www.crossroadfukuoka.jp/transport/15835 (Konominato ferry terminal) , https://www.crossroadfukuoka.jp/spot/11404 (Yahata)
// - https://www.city.omuta.lg.jp/dynamic/faq2/pub/list.aspx?c_id=44&mst=181 (Miyanohara pit bus)
// - https://www.jrkyushu.co.jp/english/train/yufuin_no_mori.html , https://www.visit-oita.jp/access/ (Beppu, Yufuin)
// - https://visitokinawajapan.com/plan-your-trip/getting-around-okinawa/ (+ local-buses, airport-limousine-bus, rental-vehicles pages)
// - https://www.yui-rail.co.jp/ticketinfo-ticket/ticketinfo/1day-pass/ , https://www.yui-rail.co.jp/ticketinfo-ticket/ticketinfo/suica/
// - https://www.naha-airport.co.jp/en/access/bus/ , https://www.naha-airport.co.jp/en/service/info/rental_car/
// - https://okinawabus.com/rb/rb_routelist/ (express 111 / 117) , https://yanbaru-expressbus.com/
// - https://ritohaku.okinawastory.jp/transport/yaeyama_ishigakijima/ , https://ritohaku.okinawastory.jp/transport/miyako_miyakojima/
// - https://yaeyama.or.jp/our-information/faq/ (Ishigaki Airport buses)
// - https://aneikankou.co.jp/timetable (Ishigaki ferries: detail/1 Ohara, /2 Kohama, /3 Taketomi, /5 Uehara)
// Not verified, so left out: Haruka travel times and current fares, Shin-Osaka–Kyoto time, Nankai/JR fares,
// Sonic travel time, highway bus times to Yufuin, Okinawa express bus times, whether national IC cards work on
// Okinawa and Ishigaki buses, Miyako airport buses.
(() => {
  window.REGION_TRANSPORT = window.REGION_TRANSPORT || {};
  Object.assign(window.REGION_TRANSPORT, {
    kyoto: {
      en: [
        { h: '✈️ Arriving by plane', items: [
          ['From Kansai Airport, the JR limited express Haruka runs direct to Kyoto Station in about 80 minutes (buy tickets at the JR ticket machines).', 'https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/'],
          'The Kansai Airport limousine bus goes straight to Kyoto Station in about 100 minutes, handy with big luggage.',
          'From Itami (Osaka) Airport, the airport limousine bus reaches Kyoto Station in about 50–55 minutes; by Osaka Monorail and the Hankyu Kyoto Line it is about 60 minutes to downtown Kyoto.'
        ] },
        { h: '🚄 Shinkansen and limited express', items: [
          ['Tokaido Shinkansen from Tokyo Station to Kyoto Station: about 130 minutes on the Nozomi, about 170 minutes on the Hikari.', 'https://kyoto.travel/en/info/transportation/index.html'],
          'From Nagoya, the Nozomi takes about 34 minutes to Kyoto. From Haneda, take the Keikyu to Shinagawa and board the Shinkansen there.',
          'To Nara: JR rapid from Kyoto Station to Nara Station about 41 minutes, or the Kintetsu limited express from Kyoto Station to Kintetsu-Nara about 34 minutes.'
        ] },
        { h: '🚃 Getting around: trains and subway', items: [
          ['Subway: the Karasuma Line runs north–south through Kyoto Station; the Tozai Line goes east–west (Nijo Castle, Yamashina). Change at Karasuma-Oike.', 'https://kyoto.travel/en/info/transportation/train/'],
          'Fushimi Inari: take the JR Nara Line to Inari, or the Keihan to Fushimi-Inari (Keihan limited expresses do not stop there). Uji: JR, or the Keihan Uji Line from Chushojima.',
          'Arashiyama: the Randen (Arashiyama Main Line) from Shijo-Omiya, the JR Sagano Line, or Hankyu changing at Katsura for the Arashiyama Line.',
          ['Mt Hiei and Enryakuji: JR Kosei Line from Kyoto to Hieizan-Sakamoto (about 13 minutes), bus about 7 minutes (or walk about 25 minutes), then the Sakamoto Cable up (about 11 minutes, every 30 minutes; Dec–Feb runs 8:30–17:00). The Eizan route (Demachiyanagi → Eizan Railway → cable → ropeway) takes about 70 minutes; the shuttle buses on the mountain do not run in winter.', 'https://sakamoto-cable.jp/guide/']
        ] },
        { h: '🚌 Buses', items: [
          'City buses cost about ¥230 (Dec 2026) per ride inside the flat-fare area; pay with an IC card or cash (change is given for coins and ¥1,000 notes).',
          'Buses get very crowded in cherry blossom and autumn leaf season and at rush hour (7:00–9:00, 18:00–19:00). Using the subway or trains for part of the trip is often faster.',
          ['Bus stops for one stop name can be split across several places, so check the stop for your direction.', 'https://kyoto.travel/en/info/transportation/bus/']
        ] },
        { h: '🎫 IC cards and passes', items: [
          'IC cards such as ICOCA and Suica work on the subway, city buses, JR and private railways.',
          ['Subway & Bus 1-day Pass: about ¥1,100 (Dec 2026), valid for one calendar day on all subway lines and city buses (and some Kyoto Bus and Keihan Bus routes). Sold at subway stations, information counters and some convenience stores.', 'https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/ticket/regular_1day_card_comm.html'],
          'The old bus-only 1-day pass ended on 31 March 2024, so the Subway & Bus pass is the one to buy now.'
        ] }
      ],
      ja: [
        { h: '✈️ 飛行機で着く', items: [
          ['関西空港からは JR の特急「はるか」で京都駅まで乗り換えなし、約80分です（JR の券売機で買えます）。', 'https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/'],
          '関西空港のリムジンバスは京都駅まで直行で約100分です。大きな荷物があるときに便利です。',
          '伊丹空港（大阪空港）からはリムジンバスで京都駅まで約50〜55分です。大阪モノレールと阪急京都線を乗り継ぐと、京都の中心部まで約60分です。'
        ] },
        { h: '🚄 新幹線・特急', items: [
          ['東海道新幹線で東京駅から京都駅まで、のぞみで約130分、ひかりで約170分です。', 'https://kyoto.travel/en/info/transportation/index.html'],
          '名古屋からはのぞみで京都まで約34分です。羽田からは京急で品川へ出て、新幹線に乗ります。',
          '奈良へは、京都駅から JR の快速で奈良駅まで約41分、近鉄の特急で近鉄奈良駅まで約34分です。'
        ] },
        { h: '🚃 街の中の移動（電車・地下鉄）', items: [
          ['地下鉄は、烏丸線が京都駅を通って南北に、東西線が東西（二条城・山科）に走ります。乗り換えは烏丸御池駅です。', 'https://kyoto.travel/en/info/transportation/train/'],
          '伏見稲荷へは JR 奈良線の稲荷駅か、京阪の伏見稲荷駅へ（京阪の特急は止まりません）。宇治へは JR か、中書島から京阪宇治線です。',
          '嵐山へは、四条大宮から嵐電（嵐山本線）、JR 嵯峨野線、または阪急で桂駅から嵐山線に乗り換えます。',
          ['比叡山延暦寺へは、京都駅から JR 湖西線で比叡山坂本駅（約13分）、バスで約7分（徒歩なら約25分）、坂本ケーブルで上へ（約11分、30分ごと。12〜2月は8:30〜17:00）。叡山電車・ケーブル・ロープウェイで行く道（出町柳から）は約70分で、山上のシャトルバスは冬は運休です。', 'https://sakamoto-cable.jp/guide/']
        ] },
        { h: '🚌 バス', items: [
          '市バスは均一区間なら1回約230円（2026年12月）です。IC カードか現金で払えます（硬貨と千円札ならおつりが出ます）。',
          '桜と紅葉の季節、通勤時間（7:00〜9:00、18:00〜19:00）はとても混みます。一部を地下鉄や電車にすると早く着くことが多いです。',
          ['同じ名前のバス停が何か所かに分かれていることがあるので、行き先の方向ののりばを確かめてください。', 'https://kyoto.travel/en/info/transportation/bus/']
        ] },
        { h: '🎫 ICカード・お得なきっぷ', items: [
          'ICOCA や Suica などの IC カードは、地下鉄・市バス・JR・私鉄で使えます。',
          ['地下鉄・バス一日券は約1,100円（2026年12月）。地下鉄全線と市バス全線（京都バス・京阪バスの一部も）に、使った日1日乗れます。地下鉄の駅、案内所、一部のコンビニで買えます。', 'https://www2.city.kyoto.lg.jp/kotsu/webguide/ja/ticket/regular_1day_card_comm.html'],
          'バスだけの一日券は2024年3月31日で終わりました。今買うなら地下鉄・バス一日券です。'
        ] }
      ]
    },
    osaka: {
      en: [
        { h: '✈️ Arriving by plane', items: [
          ['Kansai Airport → Namba: Nankai limited express rapi:t, fastest 34 minutes (reserved seat ticket needed), or the Airport Express in about 45 minutes on a normal ticket.', 'https://www.nankai.co.jp/en_railway/access-fromkix'],
          'JR from Kansai Airport: the Kansai Airport Rapid runs direct to Tennoji and Osaka (Umeda); the limited express Haruka stops at Tennoji and Shin-Osaka. Overall, central Osaka is about 40–60 minutes away.',
          'Limousine buses from Kansai Airport go to Osaka Station (Umeda), Uehommachi/Shinsaibashi, USJ and more; buses to Kansai and Itami airports leave from OCAT next to JR Namba.',
          ['Itami (Osaka) Airport → Umeda: Osaka Monorail to Hotarugaike (about 3 minutes), then the Hankyu Takarazuka Line (about 14 minutes). For Shin-Osaka, ride the monorail to Senri-Chuo and change to the Kita-Osaka Kyuko / Midosuji Line. The limousine bus also reaches the centre in about 30 minutes.', 'https://www.osaka-monorail.co.jp/language/zh/route/osaka-airport-route/']
        ] },
        { h: '🚄 Shinkansen and limited express', items: [
          'Shinkansen trains stop at Shin-Osaka, not Osaka Station. From Tokyo the Nozomi takes about two and a half hours.',
          'From Shin-Osaka to Hakata (Fukuoka) on the Sanyo Shinkansen takes about 2 hours 30 minutes.',
          ['To Nara: Kintetsu Express from Osaka-Namba to Kintetsu-Nara about 34 minutes; JR rapid from Tennoji about 36 minutes, from Osaka Station about 52 minutes, from JR Namba about 49 minutes.', 'https://www.visitnara.jp/travel-to-nara/'],
          ['Horyuji: the JR Yamatoji Line runs from Osaka toward Nara via Horyuji Station (check the timetable); from JR Nara Station it is about 10 minutes, then about a 17-minute walk to the temple.', 'https://www.visitnara.jp/getting-around-nara/']
        ] },
        { h: '🚃 Getting around: trains and subway', items: [
          'The Osaka Metro Midosuji Line is the main north–south line: Shin-Osaka, Umeda, Shinsaibashi, Namba and Tennoji.',
          'The JR Osaka Loop Line circles the centre, linking Osaka (Umeda), Osakajokoen (Osaka Castle), Tsuruhashi, Tennoji and Nishikujo (change for USJ).',
          'Umeda and Namba are huge stations with several lines under different names; follow the signs for the line you need and allow extra time to transfer.'
        ] },
        { h: '🚌 Buses', items: [
          'Osaka City Bus covers areas the subway does not reach; it is included in the Enjoy Eco Card.',
          ['In Nara, Nara Kotsu buses run from JR Nara and Kintetsu-Nara stations; a Nara 1-Day Pass is sold.', 'https://www.visitnara.jp/getting-around-nara/']
        ] },
        { h: '🎫 IC cards and passes', items: [
          ['ICOCA can be bought from JR ticket machines at Kansai Airport (cash only, not credit card), or added to Apple Wallet. Suica and other IC cards also work.', 'https://www.westjr.co.jp/travel-information/en/train-usage-guide/howto/guide/'],
          ['Enjoy Eco Card (Osaka Metro and City Bus, 1 day): about ¥820 on weekdays, ¥620 on weekends and holidays (Dec 2026); sold at station ticket machines.', 'https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php'],
          ['Osaka Amazing Pass: about ¥3,500 for 1 day, ¥5,000 for 2 days (Dec 2026), digital only (bought online), with unlimited trains and buses in Osaka city plus free entry to many sights.', 'https://osaka-amazing-pass.com/en/info.html']
        ] }
      ],
      ja: [
        { h: '✈️ 飛行機で着く', items: [
          ['関西空港→なんば：南海の特急ラピートで最速34分（特急券が必要）、空港急行なら普通のきっぷで約45分です。', 'https://www.nankai.co.jp/en_railway/access-fromkix'],
          'JR なら、関空快速が天王寺・大阪（梅田）へ乗り換えなし、特急「はるか」は天王寺・新大阪に止まります。大阪の中心部までは全体で約40〜60分です。',
          '関西空港のリムジンバスは大阪駅（梅田）・上本町/心斎橋・USJ などへ行きます。関空・伊丹行きのバスは JR 難波駅となりの OCAT から出ます。',
          ['伊丹空港（大阪空港）→梅田：大阪モノレールで蛍池へ（約3分）、阪急宝塚線に乗り換え（約14分）。新大阪へは千里中央で北大阪急行・御堂筋線に乗り換えます。リムジンバスでも中心部まで約30分です。', 'https://www.osaka-monorail.co.jp/language/zh/route/osaka-airport-route/']
        ] },
        { h: '🚄 新幹線・特急', items: [
          '新幹線は大阪駅ではなく新大阪駅に止まります。東京からのぞみで約2時間30分です。',
          '新大阪から博多（福岡）へは山陽新幹線で約2時間30分です。',
          ['奈良へは、近鉄の急行で大阪難波から近鉄奈良まで約34分。JR の快速なら天王寺から約36分、大阪駅から約52分、JR 難波から約49分です。', 'https://www.visitnara.jp/travel-to-nara/'],
          ['法隆寺へは、JR 大和路線が大阪から法隆寺駅を通って奈良へ走ります（時刻表で確かめてください）。JR 奈良駅からは約10分、駅からお寺まで歩いて約17分です。', 'https://www.visitnara.jp/getting-around-nara/']
        ] },
        { h: '🚃 街の中の移動（電車・地下鉄）', items: [
          'Osaka Metro 御堂筋線が南北の大動脈です。新大阪・梅田・心斎橋・なんば・天王寺を通ります。',
          'JR 大阪環状線は中心部をぐるっと回り、大阪（梅田）・大阪城公園・鶴橋・天王寺・西九条（USJ への乗り換え）を結びます。',
          '梅田となんばはとても大きく、路線ごとに駅の名前が違います。乗る路線の案内に沿って、乗り換えは時間に余裕をもってください。'
        ] },
        { h: '🚌 バス', items: [
          '大阪シティバスは地下鉄の通らない所をカバーします。エンジョイエコカードでも乗れます。',
          ['奈良では JR 奈良駅・近鉄奈良駅から奈良交通のバスが出ています。奈良の1日乗車券もあります。', 'https://www.visitnara.jp/getting-around-nara/']
        ] },
        { h: '🎫 ICカード・お得なきっぷ', items: [
          ['ICOCA は関西空港駅の JR 券売機で買えます（現金のみ、クレジットカード不可）。Apple Wallet にも入れられます。Suica などほかの IC カードも使えます。', 'https://www.westjr.co.jp/travel-information/en/train-usage-guide/howto/guide/'],
          ['エンジョイエコカード（Osaka Metro とシティバスが1日乗り放題）：平日約820円、土日祝約620円（2026年12月）。駅の券売機で買えます。', 'https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php'],
          ['大阪周遊パス：1日約3,500円、2日約5,000円（2026年12月）。スマホのデジタル券のみ（ネットで購入）で、大阪市内の電車・バスが乗り放題、多くの観光施設に無料で入れます。', 'https://osaka-amazing-pass.com/en/info.html']
        ] }
      ]
    },
    fukuoka: {
      en: [
        { h: '✈️ Arriving by plane', items: [
          ['Fukuoka Airport is very close: the subway from the Domestic Terminal reaches Hakata in about 5 minutes and Tenjin in about 10 minutes.', 'https://www.fukuoka-airport.jp/en/target/beginner.html'],
          'The subway does not reach the International Terminal; take the free shuttle bus to the Domestic Terminal (about 10 minutes).',
          'Nishitetsu buses from outside the International Terminal go to Dazaifu Station in about 25 minutes.'
        ] },
        { h: '🚄 Shinkansen and limited express', items: [
          'Hakata Station is the end of the Sanyo Shinkansen and start of the Kyushu Shinkansen: about 2 hours 30 minutes from Shin-Osaka, about 5 hours from Tokyo, about 1 hour 16 minutes from Kagoshima.',
          ['Yufuin and Beppu: the Yufuin no Mori runs from Hakata to Yufuin (2 round trips a day) and Beppu (1), all seats reserved and often sold out. JR Kyushu suggests going via Kokura and Oita on the Sonic instead (Hakata to Oita about 2 hours). Check the timetable.', 'https://www.jrkyushu.co.jp/english/train/yufuin_no_mori.html'],
          ['Munakata Taisha: JR Kagoshima Line from Hakata to Togo (rapid about 35 minutes), then bus G01 toward Akama about 15 minutes to Munakata Taisha-mae. For Nakatsu-miya on Oshima, take the bus to Konominato Hatoba and the city ferry to Oshima (check the timetable), then walk about 5 minutes.', 'https://www.city.munakata.lg.jp/kanko/kiji0032327/index.html'],
          'Kitakyushu (Yahata): JR Kagoshima Line toward Kokura to Space World Station, then about a 10-minute walk to the Yahata Steel Works viewing space.'
        ] },
        { h: '🚃 Getting around: trains and subway', items: [
          'The subway Kuko (Airport) Line links the airport, Hakata, Tenjin and Ohori Park area.',
          ['Dazaifu: Nishitetsu Tenjin-Omuta Line from Nishitetsu Fukuoka (Tenjin) to Nishitetsu Futsukaichi (limited express about 13 minutes), then the Dazaifu Line; about 30 minutes in total. Nishitetsu Futsukaichi is not the JR station.', 'https://www.dazaifutenmangu.or.jp/en/plan/getting-to-dazaifu-tenmangu/'],
          'Omuta (Miike coal mine): Nishitetsu Tenjin-Omuta Line or JR Kagoshima Line to Omuta (check the timetable), then Nishitetsu bus No. 15 or 21 to Hayakane Meganebashi for Miyanohara pit. Yanagawa is on the same Nishitetsu line, about 45 minutes from Tenjin.'
        ] },
        { h: '🚌 Buses', items: [
          ['Nishitetsu city buses: board at the centre door, take a numbered ticket (or tap your IC card), and pay or tap again when you get off at the front.', 'https://www.nishitetsu.jp/en/bus/'],
          'Buses from Hakata Bus Terminal to Dazaifu take around 40 minutes.',
          'Highway buses leave from Hakata Bus Terminal and the Nishitetsu Tenjin Expressway Bus Terminal; the non-stop bus to Beppu takes about 2 hours 20 minutes. Buses also run to Yufuin (check the timetable).'
        ] },
        { h: '🎫 IC cards and passes', items: [
          ['Fukuoka has three IC cards: Hayakaken (subway), nimoca (Nishitetsu) and SUGOCA (JR Kyushu). Any of them, and Suica or ICOCA, work on the subway, buses and trains.', 'https://subway.city.fukuoka.lg.jp/eng/fare/one/'],
          'nimoca costs about ¥2,000 (Dec 2026), including a ¥500 deposit, at Nishitetsu stations.',
          'Subway 1-day pass: about ¥640 (Dec 2026) from any ticket machine, valid on the day of purchase.'
        ] }
      ],
      ja: [
        { h: '✈️ 飛行機で着く', items: [
          ['福岡空港は街のすぐそばです。国内線ターミナルから地下鉄で博多まで約5分、天神まで約10分です。', 'https://www.fukuoka-airport.jp/en/target/beginner.html'],
          '地下鉄は国際線ターミナルにはつながっていません。無料の連絡バスで国内線ターミナルへ（約10分）。',
          '国際線ターミナル前から西鉄バスで太宰府駅まで約25分です。'
        ] },
        { h: '🚄 新幹線・特急', items: [
          '博多駅は山陽新幹線の終点で九州新幹線の起点です。新大阪から約2時間30分、東京から約5時間、鹿児島から約1時間16分です。',
          ['由布院・別府へは、特急「ゆふいんの森」が博多から由布院へ1日2往復、別府へ1往復。全席指定で満席が多く、JR 九州は小倉・大分経由（ソニック。博多〜大分は約2時間）もすすめています。時刻表で確かめてください。', 'https://www.jrkyushu.co.jp/english/train/yufuin_no_mori.html'],
          ['宗像大社へは、博多から JR 鹿児島本線で東郷駅（快速で約35分）、ふれあいバス G01（赤間駅行）で約15分の宗像大社前へ。大島の中津宮へは、バスで神湊波止場へ行き市営渡船で大島へ（時刻表で確認）、港から歩いて約5分です。', 'https://www.city.munakata.lg.jp/kanko/kiji0032327/index.html'],
          '北九州（八幡）へは、JR 鹿児島本線の小倉方面でスペースワールド駅へ。官営八幡製鐵所の眺望スペースまで歩いて約10分です。'
        ] },
        { h: '🚃 街の中の移動（電車・地下鉄）', items: [
          '地下鉄空港線が空港・博多・天神・大濠公園のあたりを結びます。',
          ['太宰府へは、西鉄福岡（天神）駅から西鉄天神大牟田線で西鉄二日市駅（特急で約13分）、太宰府線に乗り換えて、全体で約30分です。西鉄二日市駅は JR の駅とは別です。', 'https://www.dazaifutenmangu.or.jp/en/plan/getting-to-dazaifu-tenmangu/'],
          '大牟田（三池炭鉱）へは、西鉄天神大牟田線か JR 鹿児島本線で大牟田駅へ（時刻表で確認）。宮原坑へは西鉄バス15番・21番で早鐘眼鏡橋へ。柳川も同じ西鉄線で、天神から約45分です。'
        ] },
        { h: '🚌 バス', items: [
          ['西鉄の路線バスは、中ドアから乗って整理券を取り（IC カードはタッチ）、前のドアで運賃を払う（またはタッチ）して降ります。', 'https://www.nishitetsu.jp/en/bus/'],
          '博多バスターミナルから太宰府へはバスで約40分です。',
          '高速バスは博多バスターミナルと西鉄天神高速バスターミナルから出ます。別府へはノンストップ便で約2時間20分。由布院行きもあります（時刻表で確認）。'
        ] },
        { h: '🎫 ICカード・お得なきっぷ', items: [
          ['福岡の IC カードは、はやかけん（地下鉄）、nimoca（西鉄）、SUGOCA（JR 九州）の3つ。どれでも、Suica や ICOCA でも、地下鉄・バス・電車に乗れます。', 'https://subway.city.fukuoka.lg.jp/eng/fare/one/'],
          'nimoca は約2,000円（2026年12月、デポジット500円込み）で、西鉄の駅などで買えます。',
          '地下鉄1日乗車券は約640円（2026年12月）。券売機で買え、買った日だけ使えます。'
        ] }
      ]
    },
    okinawa: {
      en: [
        { h: '✈️ Arriving by plane', items: [
          'Naha Airport is the gateway. The Yui Rail monorail starts right at the airport, and buses and rental car shuttles leave from the 1st floor arrivals area.',
          ['Flights from Naha: to Ishigaki about 1 hour, to Miyako about 50 minutes (JTA, ANA, RAC and others). RAC also flies between Miyako and Ishigaki.', 'https://ritohaku.okinawastory.jp/transport/yaeyama_ishigakijima/'],
          ['New Ishigaki Airport → town: bus route 10 goes to the Ishigaki Port Island Terminal (ferries) in about 45 minutes; route 4 (about 40 minutes) and the direct bus (about 30 minutes) end at the bus terminal, 1–2 minutes on foot from the ferry terminal.', 'https://yaeyama.or.jp/our-information/faq/']
        ] },
        { h: '🚃 Getting around: Yui Rail monorail', items: [
          ['The Yui Rail runs from Naha Airport through central Naha (Kencho-mae and Makishi for Kokusai Street) to Shuri and Tedako-Uranishi, 19 stations in about 40 minutes.', 'https://www.yui-rail.co.jp/en/'],
          'Okinawa has no other railway, so outside Naha you use buses or a rental car.'
        ] },
        { h: '🚌 Buses', items: [
          ['Express bus 117 runs from Naha Airport to Churaumi Aquarium (Ocean Expo Park) and Orion Motobu Resort; express 111 goes to Nago Bus Terminal. Check the timetable.', 'https://okinawabus.com/rb/rb_routelist/'],
          'The Yanbaru Express bus also runs from Naha via the expressway to Nago, Motobu Port, Churaumi Aquarium and Unten Port; no reservation needed.',
          ['Airport limousine buses link Naha Airport with the big resort hotels in the central and northern areas. Buy tickets in advance (airport counter, Naha Bus Terminal, hotels or online), and allow for traffic delays.', 'https://visitokinawajapan.com/plan-your-trip/getting-around-okinawa/okinawa-by-bus/airport-limousine-bus/']
        ] },
        { h: '🚗 Rental car', items: [
          ['The rental car information counter is on the 1st floor arrivals lobby at Naha Airport; most companies take you to their office by shuttle, so book ahead.', 'https://www.naha-airport.co.jp/en/service/info/rental_car/'],
          ['Naha roads are busy at rush hour. On weekday mornings and evenings, bus lanes are for buses and taxis only (fines apply). Use the Okinawa Expressway to go north.', 'https://visitokinawajapan.com/plan-your-trip/getting-around-okinawa/rental-vehicles-in-okinawa/'],
          'Visitors from abroad need an international driving permit (Geneva Convention), or for some countries an official Japanese translation, plus their home licence and passport.'
        ] },
        { h: '⛴️ Ferries', items: [
          ['From the Ishigaki Port Island Terminal: Taketomi about 15–20 minutes, Kohama about 25–30 minutes, Iriomote Ohara about 40–50 minutes direct, Iriomote Uehara about 45–55 minutes direct.', 'https://aneikankou.co.jp/timetable'],
          'Sailings are cancelled in rough weather; check the operation status page on the morning you go.'
        ] },
        { h: '🎫 IC cards and passes', items: [
          ['On the Yui Rail you can use Suica, ICOCA and other national IC cards (top up with cash at stations). OKICA, the local card, also works on main-island buses; it is sold at bus terminals and Yui Rail stations, cash top-up only.', 'https://www.yui-rail.co.jp/ticketinfo-ticket/ticketinfo/suica/'],
          ['Yui Rail 1-Day Pass about ¥1,000 (24 hours) and 2-Day Pass about ¥1,800 (48 hours) (Dec 2026), sold at every station.', 'https://www.yui-rail.co.jp/ticketinfo-ticket/ticketinfo/1day-pass/'],
          'On buses (main island and Ishigaki), keep cash and ¥1,000 notes handy; check with the bus company whether your IC card works.'
        ] }
      ],
      ja: [
        { h: '✈️ 飛行機で着く', items: [
          '玄関口は那覇空港です。ゆいレールは空港から出ていて、バスとレンタカーの送迎は1階の到着ロビーから出ます。',
          ['那覇からの飛行機は、石垣まで約1時間、宮古まで約50分（JTA・ANA・RAC など）。宮古〜石垣も RAC が飛んでいます。', 'https://ritohaku.okinawastory.jp/transport/yaeyama_ishigakijima/'],
          ['南ぬ島石垣空港から街へは、系統⑩のバスが石垣港離島ターミナル（船のりば）まで約45分。系統④（約40分）と直行便（約30分）はバスターミナル止まりで、離島ターミナルまで歩いて1〜2分です。', 'https://yaeyama.or.jp/our-information/faq/']
        ] },
        { h: '🚃 街の中の移動（ゆいレール）', items: [
          ['ゆいレールは那覇空港から那覇の中心（国際通りへは県庁前・牧志）を通って首里・てだこ浦西まで、19駅を約40分で結びます。', 'https://www.yui-rail.co.jp/en/'],
          '沖縄にはほかに鉄道がないので、那覇の外はバスかレンタカーで動きます。'
        ] },
        { h: '🚌 バス', items: [
          ['高速バス117番は那覇空港から美ら海水族館（海洋博公園）・オリオンモトブリゾートへ、111番は名護バスターミナルへ行きます。時刻表で確かめてください。', 'https://okinawabus.com/rb/rb_routelist/'],
          'やんばる急行バスも、那覇から高速道路で名護・本部港・美ら海水族館・運天港へ走ります。予約はいりません。',
          ['空港リムジンバスは那覇空港と中部・北部の大きなリゾートホテルを結びます。乗車券は前もって買います（空港カウンター・那覇バスターミナル・ホテル・ネット）。渋滞で遅れることがあるので余裕をもって。', 'https://visitokinawajapan.com/plan-your-trip/getting-around-okinawa/okinawa-by-bus/airport-limousine-bus/']
        ] },
        { h: '🚗 レンタカー', items: [
          ['那覇空港1階の到着ロビーにレンタカー案内カウンターがあります。多くの会社は送迎バスで営業所へ案内するので、予約しておきましょう。', 'https://www.naha-airport.co.jp/en/service/info/rental_car/'],
          ['那覇は通勤時間に混みます。平日の朝夕はバスレーンをバス・タクシーしか走れません（違反は罰金）。北部へは沖縄自動車道を使いましょう。', 'https://visitokinawajapan.com/plan-your-trip/getting-around-okinawa/rental-vehicles-in-okinawa/'],
          '海外から来る人は、国際運転免許証（ジュネーブ条約）か、国によっては免許証の公式な日本語翻訳文と、自国の免許証・パスポートが必要です。'
        ] },
        { h: '⛴️ 船', items: [
          ['石垣港離島ターミナルから、竹富島 約15〜20分、小浜島 約25〜30分、西表島の大原 直行約40〜50分、上原 直行約45〜55分です。', 'https://aneikankou.co.jp/timetable'],
          '海が荒れると欠航します。行く日の朝に運航状況のページを確かめてください。'
        ] },
        { h: '🎫 ICカード・お得なきっぷ', items: [
          ['ゆいレールでは Suica・ICOCA など全国の IC カードが使えます（駅で現金チャージ）。沖縄の OKICA は本島のバスでも使え、バスターミナルとゆいレールの駅で買えます（チャージは現金のみ）。', 'https://www.yui-rail.co.jp/ticketinfo-ticket/ticketinfo/suica/'],
          ['ゆいレールの1日乗車券は約1,000円（24時間）、2日乗車券は約1,800円（48時間）（2026年12月）。全駅で買えます。', 'https://www.yui-rail.co.jp/ticketinfo-ticket/ticketinfo/1day-pass/'],
          'バス（本島・石垣島）では、現金と千円札を用意しておくと安心です。手持ちの IC カードが使えるかはバス会社に確かめてください。'
        ] }
      ]
    }
  });
})();
