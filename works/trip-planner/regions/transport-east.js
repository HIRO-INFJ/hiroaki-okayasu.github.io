// Transport guide: tokyo, other (day trips from Tokyo), hokkaido. Shown at the top of the Tips tab.
// Checked 2026-12-12. Sources:
// - https://tokyo-haneda.com/en/access/train/index.html
// - https://www.gotokyo.org/en/plan/airport-access/haneda-airport/index.html
// - https://www.gotokyo.org/en/plan/airport-access/narita-airport/index.html
// - https://www.japan.travel/en/plan/airport-access/narita-airport/
// - https://www.narita-airport.jp/en/access/train/
// - https://www.tokyo-monorail.co.jp/english/  /  https://www.tokyo-monorail.co.jp/english/guidance/train_info.html
// - https://www.keisei.co.jp/keisei/tetudou/skyliner/us/
// - https://www.limousinebus.co.jp/en/
// - https://global.jr-central.co.jp/en/goldenroute/shinkansen/  /  https://global.jr-central.co.jp/en/company/about_shinkansen/
// - https://www.westjr.co.jp/global/en/train/shinkansen/hokuriku-shinkansen/
// - https://www.tokyometro.jp/en/index.html  /  https://www.tokyometro.jp/en/ticket/value/travel/index.html
// - https://shinjuku-busterminal.co.jp/en/
// - https://www.japan.travel/en/plan/ic-card/
// - https://www.pasmo.co.jp/visitors/en/
// - https://visit.trip-kamakura.com/access/
// - https://odakyu-global.com/  /  https://odakyu-global.com/passes/hakone-freepass/  /  https://odakyu-global.com/passes/enoshima-kamakura-freepass/
// - https://hakonenavi.jp/international/en/
// - https://www.japan.travel/en/au/plan/yokohama-cruise-port-access/
// - https://www.tobu.co.jp/en/access/kawagoe/  /  https://www.tobu.co.jp/en/access/nikko/
// - https://www.city.soka.saitama.jp/cont/s2105/030/010/010/PAGE000000000000037968.html
// - https://www.japan.travel/en/destinations/kanto/tochigi/nasu-area/
// - https://www.siobara.or.jp/vc/en/traffic.stm
// - https://bus.fujikyu.co.jp/en/column/mtfuji-access.html  /  https://bus.fujikyu.co.jp/en/fujitour/fujikko/
// - https://www.fujikyu-railway.jp/en/
// - https://www.city.fujinomiya.lg.jp/foreigner/p001759.html
// - https://www.tomioka-silk.jp/_tomioka-silk-mill/access/
// - https://www.hokkaido-airports.com/rd_newchitose/en/access/
// - https://www.jrhokkaido.co.jp/global/english/travel/airport.html
// - https://www.jrhokkaido.co.jp/global/english/travel/distance.html
// - https://www.jrhokkaido.co.jp/global/english/ticket/kitaca/index.html
// - https://www.hokkaido-airports.com/en/hakodate/access/bus/
// - https://www.hakodate.travel/en/information/access/  /  https://www.hakodate.travel/en/information/transportation/
// - https://www.sapporo.travel/en/info/about/transportation-sapporo/
// - https://www.city.sapporo.jp/st/s107/77494.html
// - https://www.japan.travel/en/sg/story/what-you-need-know-when-driving-japan-during-winter/
(() => {
  window.REGION_TRANSPORT = window.REGION_TRANSPORT || {};
  Object.assign(window.REGION_TRANSPORT, {
    tokyo: {
      en: [
        { h: '✈️ Arriving by plane', items: [
          'From Haneda, the Keikyu Line reaches Shinagawa in about 11 min (Rapid Express from Terminal 3), and the Tokyo Monorail reaches Hamamatsucho in about 13 min (about ¥520 (Dec 2026)); change to the JR Yamanote Line from either.',
          'The Airport Limousine Bus runs from Haneda to Tokyo Station and Shinjuku Station in about 55 min, and from Narita too; times depend on traffic.',
          ['From Narita, the Keisei Skyliner (all seats reserved) reaches Nippori and Keisei Ueno in about 40 min; the JR Narita Express goes to Tokyo Station in about 60 min and Shinjuku in about 90 min.', 'https://www.narita-airport.jp/en/access/train/'],
          'AIRPORT BUS "TYO-NRT" runs from Narita to Tokyo Station in about 68 min and Ginza in about 81 min (about ¥1,500 (Dec 2026); late night and early morning about ¥3,000).'
        ] },
        { h: '🚄 Shinkansen and limited express', items: [
          ['Tokaido Shinkansen to Kyoto and Osaka leaves from Tokyo and Shinagawa; Tokyo to Shin-Osaka is as fast as 2 hr 21 min. The Japan Rail Pass alone does not cover Nozomi trains.', 'https://global.jr-central.co.jp/en/goldenroute/shinkansen/'],
          'Hokuriku Shinkansen (Kagayaki, Hakutaka) runs to Kanazawa; the fastest Kanazawa–Tokyo trip is 2 hr 28 min.',
          'Tohoku Shinkansen (Hayabusa and others) leaves Tokyo and Ueno for Sendai and northern Japan; check the timetable for times.'
        ] },
        { h: '🚃 Getting around: trains and subway', items: [
          'The JR Yamanote Line loops around central Tokyo (Tokyo, Shinagawa, Shibuya, Shinjuku, Ikebukuro, Ueno); from Shinagawa to Tokyo is about 13 min.',
          'Tokyo Metro has 9 lines (Ginza, Marunouchi, Hibiya, Tozai, Chiyoda, Yurakucho, Hanzomon, Namboku, Fukutoshin), and Toei Subway runs alongside it; IC cards work on both.',
          'A transfer between JR, Tokyo Metro and Toei means passing different ticket gates, so allow time at big stations.'
        ] },
        { h: '🚌 Buses', items: [
          'City buses (Toei Bus and others) are handy where trains do not reach; you can pay with an IC card.',
          ['Highway buses leave from Busta Shinjuku (departures on 4F, arrivals on 3F), including buses to Mt. Fuji and Hakone.', 'https://shinjuku-busterminal.co.jp/en/'],
          'Airport Limousine Bus seats can be booked online: you get a QR ticket and can change the booking up to 5 min before departure.'
        ] },
        { h: '🎫 IC cards and passes', items: [
          'Suica and PASMO work on trains, subways and buses, and at convenience stores; most IC cards need a ¥500 deposit.',
          ['Visitors can get Welcome Suica (also Welcome Suica Mobile for iPhone) or TOURIST PASMO with no deposit. PASMO PASSPORT has ended.', 'https://www.japan.travel/en/plan/ic-card/'],
          ['Tokyo Subway Ticket: unlimited Tokyo Metro and Toei Subway rides for 24/48/72 hours, about ¥1,000/¥1,500/¥2,000 (Dec 2026), for overseas visitors and visitors from outside the Tokyo area.', 'https://www.tokyometro.jp/en/ticket/value/travel/index.html']
        ] }
      ],
      ja: [
        { h: '✈️ 飛行機で着く', items: [
          '羽田空港からは、京急線で品川まで約11分（第3ターミナルから快特）、東京モノレールで浜松町まで約13分（約520円・2026年12月）です。どちらもJR山手線に乗り換えられます。',
          'エアポートリムジンバスは羽田から東京駅・新宿駅まで約55分です。成田発もあります。道路の混み具合で時間が変わります。',
          ['成田空港からは、京成スカイライナー（全席指定）で日暮里・京成上野まで約40分、JR成田エクスプレスで東京駅まで約60分、新宿まで約90分です。', 'https://www.narita-airport.jp/en/access/train/'],
          '成田から東京駅へは「AIRPORT BUS TYO-NRT」で約68分、銀座まで約81分です（約1,500円・2026年12月、深夜・早朝は約3,000円）。'
        ] },
        { h: '🚄 新幹線・特急', items: [
          ['京都・大阪へは東海道新幹線で、東京駅・品川駅から出ます。東京〜新大阪は最速2時間21分です。ジャパン・レール・パスだけでは「のぞみ」に乗れません。', 'https://global.jr-central.co.jp/en/goldenroute/shinkansen/'],
          '金沢へは北陸新幹線（かがやき・はくたか）で、金沢〜東京は最速2時間28分です。',
          '仙台など東北方面へは東北新幹線（はやぶさ など）で、東京駅・上野駅から出ます。時間は時刻表で確かめてください。'
        ] },
        { h: '🚃 街の中の移動（電車・地下鉄）', items: [
          'JR山手線は都心をぐるりと回る線です（東京・品川・渋谷・新宿・池袋・上野）。品川〜東京は約13分です。',
          '東京メトロは9路線（銀座線・丸ノ内線・日比谷線・東西線・千代田線・有楽町線・半蔵門線・南北線・副都心線）で、都営地下鉄も並んで走っています。どちらもICカードで乗れます。',
          'JR・東京メトロ・都営の乗り換えでは改札を出入りすることがあるので、大きな駅では時間に余裕をみてください。'
        ] },
        { h: '🚌 バス', items: [
          '都営バスなどの路線バスは、電車が通らない所へ行くときに便利です。ICカードで払えます。',
          ['高速バスはバスタ新宿から出ます（4階が出発、3階が到着）。富士山・箱根行きもあります。', 'https://shinjuku-busterminal.co.jp/en/'],
          'エアポートリムジンバスはネットで予約でき、QRコードのチケットが届きます。出発5分前まで予約を変えられます。'
        ] },
        { h: '🎫 ICカード・お得なきっぷ', items: [
          'Suica・PASMOは電車・地下鉄・バス・コンビニで使えます。ふつうのICカードは500円のデポジットがいります。',
          ['海外からの旅行者は、デポジットなしの「Welcome Suica」（iPhone用のWelcome Suica Mobileもあり）や「TOURIST PASMO」が使えます。PASMO PASSPORTは終わりました。', 'https://www.japan.travel/en/plan/ic-card/'],
          ['東京サブウェイチケットは、東京メトロと都営地下鉄が24・48・72時間乗り放題で、約1,000円・1,500円・2,000円（2026年12月）です。海外からの旅行者と、東京近郊以外に住む人が対象です。', 'https://www.tokyometro.jp/en/ticket/value/travel/index.html']
        ] }
      ]
    },

    other: {
      en: [
        { h: '🚃 Kamakura and Yokohama', items: [
          ['JR Yokosuka Line to Kamakura: about 60 min from Tokyo Station, about 50 min from Shinagawa, about 25 min from Yokohama.', 'https://visit.trip-kamakura.com/access/'],
          'In Kamakura, the Enoden (Enoshima Electric Railway) and buses are the main way around; the Odakyu Enoshima-Kamakura Freepass (about ¥1,640 (Dec 2026) from Shinjuku) covers Odakyu trains and the Enoden for a day.',
          'For Yokohama, take JR from Tokyo or Shinagawa, or the Tokyu Toyoko Line from Shibuya (check the timetable); from Haneda the Keikyu Line reaches Yokohama Station in about 30 min.',
          'Around Yokohama, the Minatomirai Line runs from Yokohama Station to Minatomirai and Nihon-Odori (about 6 min to Nihon-Odori).'
        ] },
        { h: '♨️ Hakone', items: [
          ['Odakyu Romancecar from Shinjuku to Hakone-Yumoto: about 80 min (reserved seat about ¥1,200 (Dec 2026) on top of the fare).', 'https://odakyu-global.com/passes/hakone-freepass/'],
          'The Hakone Freepass (2 days about ¥7,100, 3 days about ¥7,500 from Shinjuku (Dec 2026)) includes a round trip Shinjuku–Odawara on Odakyu and covers the Hakone Tozan Train, cable car, ropeway, sightseeing cruise and buses in set areas; the Romancecar is extra.',
          ['The Hakone Tozan Train climbs from Hakone-Yumoto toward Gora; the Hakone Ropeway closes for maintenance from time to time, so check operating status before you go.', 'https://hakonenavi.jp/international/en/']
        ] },
        { h: '🏮 Kawagoe and Soka (Saitama)', items: [
          ['Tobu Tojo Line from Ikebukuro to Kawagoe: about 30 min. Tobu also sells the KAWAGOE DISCOUNT PASS.', 'https://www.tobu.co.jp/en/access/kawagoe/'],
          'Kawagoe has local Tobu buses from the station to the old town; check the timetable.',
          'For Soka, take the Tobu Skytree Line (from Asakusa or Kita-Senju). Soka Matsubara is about 5 min on foot from the east exit of Dokkyo-daigakumae <Soka-matsubara> Station.'
        ] },
        { h: '🌲 Nikko, Kinugawa, Nasu and Shiobara (Tochigi)', items: [
          ['Tobu limited express SPACIA from Asakusa: about 1 hr 50 min direct to Tobu-Nikko or Kinugawa-Onsen. A JR–Tobu direct SPACIA also runs from Shinjuku (about 2 hr to Nikko) and Ikebukuro.', 'https://www.tobu.co.jp/en/access/nikko/'],
          'The NIKKO PASS covers Tobu trains and buses around Nikko (not the JR direct train).',
          'For Nasu, the Tohoku Shinkansen from Tokyo reaches Nasushiobara in about 70 min; local buses go on into the Nasu area (check the timetable).',
          ['For Shiobara Onsen, take a bus from Nasushiobara Station (about 45 min to the Shiobara Onsen bus terminal), or the direct "Nasushiobara-Go" bus from Shinjuku (about 3 hr 20 min).', 'https://www.siobara.or.jp/vc/en/traffic.stm']
        ] },
        { h: '🗻 Mt. Fuji: Fujiyoshida, Oshino and Fujinomiya', items: [
          ['Fuji Excursion limited express from Shinjuku to Kawaguchiko: about 1 hr 53 min to 2 hr with no change; highway buses from Busta Shinjuku take about 1 hr 45 min (from about ¥2,200 (Dec 2026)).', 'https://bus.fujikyu.co.jp/en/column/mtfuji-access.html'],
          'The Fujikyu Railway runs from Otsuki to Kawaguchiko; for Fujiyoshida, get off at Shimoyoshida or Mt. Fuji (Fujisan) Station.',
          ['The Fujikko-go-go loop bus runs from Kawaguchiko Station around Fujiyoshida, Oshino Hakkai and Lake Yamanaka 11 times a day (1-day pass about ¥1,800 (Dec 2026)).', 'https://bus.fujikyu.co.jp/en/fujitour/fujikko/'],
          'For Fujinomiya (Shizuoka): Tokaido Shinkansen Tokyo to Mishima about 55 min, Tokaido Line to Fuji about 35 min, Minobu Line to Fujinomiya about 20 min; or the "Yakisoba Express" highway bus from Tokyo Station, about 2 hr 35 min.'
        ] },
        { h: '🏭 Tomioka Silk Mill (Gunma)', items: [
          ['Take the shinkansen to Takasaki, then the Joshin Dentetsu to Joshu-Tomioka (about 40 min); about 95 min from Tokyo in all, not counting transfers.', 'https://www.tomioka-silk.jp/_tomioka-silk-mill/access/'],
          'The silk mill is about 15 min on foot from Joshu-Tomioka Station.'
        ] }
      ],
      ja: [
        { h: '🚃 鎌倉・横浜', items: [
          ['鎌倉へはJR横須賀線で、東京駅から約60分、品川駅から約50分、横浜駅から約25分です。', 'https://visit.trip-kamakura.com/access/'],
          '鎌倉の中は江ノ電とバスが中心です。小田急の「江の島・鎌倉フリーパス」（新宿から約1,640円・2026年12月）で小田急線と江ノ電が1日乗れます。',
          '横浜へは東京・品川からJR、渋谷から東急東横線で行けます（時間は時刻表で確かめてください）。羽田からは京急線で横浜駅まで約30分です。',
          '横浜の中は、みなとみらい線で横浜駅からみなとみらい・日本大通りへ行けます（日本大通りまで約6分）。'
        ] },
        { h: '♨️ 箱根', items: [
          ['小田急ロマンスカーで新宿から箱根湯本まで約80分です（運賃のほかに特急料金約1,200円・2026年12月）。', 'https://odakyu-global.com/passes/hakone-freepass/'],
          '箱根フリーパス（新宿発 2日間約7,100円・3日間約7,500円、2026年12月）は、新宿〜小田原の小田急線往復と、箱根登山電車・ケーブルカー・ロープウェイ・海賊船・決まった区間のバスが乗り放題です。ロマンスカーは別料金です。',
          ['箱根登山電車は箱根湯本から強羅へ上ります。箱根ロープウェイは点検で運休する日があるので、出かける前に運行状況を確かめてください。', 'https://hakonenavi.jp/international/en/']
        ] },
        { h: '🏮 川越・草加（埼玉）', items: [
          ['川越へは池袋から東武東上線で約30分です。東武の「KAWAGOE DISCOUNT PASS」もあります。', 'https://www.tobu.co.jp/en/access/kawagoe/'],
          '川越駅から蔵造りの町並みへは東武バスが出ています。時刻表で確かめてください。',
          '草加へは東武スカイツリーライン（浅草・北千住から）で行きます。草加松原は獨協大学前〈草加松原〉駅の東口から歩いて約5分です。'
        ] },
        { h: '🌲 日光・鬼怒川・那須・塩原（栃木）', items: [
          ['浅草から東武の特急スペーシアで、東武日光・鬼怒川温泉まで直通で約1時間50分です。新宿（日光まで約2時間）・池袋からもJR直通のスペーシアが走っています。', 'https://www.tobu.co.jp/en/access/nikko/'],
          '「NIKKO PASS」で日光周辺の東武の電車とバスに乗れます（JR直通の特急は対象外）。',
          '那須へは東北新幹線で東京から那須塩原まで約70分です。そこから那須方面へ路線バスが出ています（時刻表で確かめてください）。',
          ['塩原温泉へは那須塩原駅からバスで塩原温泉バスターミナルまで約45分です。新宿から直通の「那須塩原号」バスもあります（約3時間20分）。', 'https://www.siobara.or.jp/vc/en/traffic.stm']
        ] },
        { h: '🗻 富士山（富士吉田・忍野・富士宮）', items: [
          ['新宿から河口湖へは特急「富士回遊」で乗り換えなし約1時間53分〜2時間、バスタ新宿からの高速バスで約1時間45分（約2,200円から・2026年12月）です。', 'https://bus.fujikyu.co.jp/en/column/mtfuji-access.html'],
          '富士急行線は大月から河口湖まで走ります。富士吉田へは下吉田駅か富士山駅で降ります。',
          ['河口湖駅から富士吉田・忍野八海・山中湖を回る周遊バス「富士っ湖ゴーゴー」が1日11本走っています（1日フリー乗車券 約1,800円・2026年12月）。', 'https://bus.fujikyu.co.jp/en/fujitour/fujikko/'],
          '富士宮（静岡）へは、東海道新幹線で東京〜三島 約55分、東海道線で富士まで約35分、身延線で富士宮まで約20分です。東京駅から高速バス「やきそばエクスプレス」なら約2時間35分です。'
        ] },
        { h: '🏭 富岡製糸場（群馬）', items: [
          ['新幹線で高崎へ行き、上信電鉄で上州富岡まで約40分です。東京から全部で約95分です（乗り換え時間は含みません）。', 'https://www.tomioka-silk.jp/_tomioka-silk-mill/access/'],
          '富岡製糸場は上州富岡駅から歩いて約15分です。'
        ] }
      ]
    },

    hokkaido: {
      en: [
        { h: '✈️ Arriving by plane', items: [
          ['From New Chitose Airport, JR Airport trains reach Sapporo in 33 min (Special Rapid, fastest), 37 min (Rapid) or 43 min (Semi-Rapid); about six trains an hour in the daytime. Reserved "U seats" are in Car 4.', 'https://www.jrhokkaido.co.jp/global/english/travel/airport.html'],
          ['From Hakodate Airport, the shuttle bus reaches Hakodate Station in about 20 min (about ¥700 (Dec 2026)); local buses Route 8 (about 25 min) and Route 96 (about 33 min) are cheaper.', 'https://www.hokkaido-airports.com/en/hakodate/access/bus/'],
          'Flights: Haneda to Hakodate about 1 hr 20 min; New Chitose to Hakodate about 40 min.'
        ] },
        { h: '🚄 Shinkansen and limited express', items: [
          'Tohoku and Hokkaido Shinkansen Hayabusa from Tokyo to Shin-Hakodate-Hokuto, then the Hakodate Liner to Hakodate Station: about 4 hr 30 min in all.',
          'Limited express Hokuto between Sapporo and Hakodate: about 3 hr 40 min.',
          'Limited express between Sapporo and Asahikawa: about 1 hr 25 min.'
        ] },
        { h: '🚃 Getting around: trains and subway', items: [
          ['Sapporo subway has three lines (Namboku, Tozai, Toho), all meeting at Odori; runs about 6:00–24:00.', 'https://www.sapporo.travel/en/info/about/transportation-sapporo/'],
          'The Sapporo streetcar loops around the southwest of downtown where the subway does not go (about ¥200 a ride (Dec 2026)).',
          'Hakodate streetcars link Hakodate Station, Motomachi, the Bay Area, Goryokaku and Yunokawa; for Goryokaku Park use the streetcar, not JR Goryokaku Station.'
        ] },
        { h: '🚌 Buses', items: [
          'In Sapporo, city buses are run by Hokkaido Chuo Bus, JR Hokkaido Bus and Jotetsu Bus; pay by cash or IC card.',
          ['In Hakodate, shuttle buses go from Hakodate Station to the Mt. Hakodate Ropeway, Goryokaku Tower and more, and a loop bus serves Motomachi and the Bay Area.', 'https://www.hakodate.travel/en/information/transportation/']
        ] },
        { h: '🎫 IC cards and passes', items: [
          ['Kitaca (and Suica, PASMO, ICOCA etc.) works at JR Hokkaido stations only in the Sapporo–Asahikawa area and the Hakodate area, and not for a trip between the two.', 'https://www.jrhokkaido.co.jp/global/english/ticket/kitaca/index.html'],
          'Kitaca, Suica, PASMO and other major IC cards work on the Sapporo subway and streetcar, and on Hakodate streetcars and buses.',
          'Sapporo subway one-day ticket about ¥830, weekend/holiday Donichika Ticket about ¥520, streetcar one-day pass about ¥500; Hakodate streetcar 1-day pass about ¥800 (all adult, Dec 2026).'
        ] },
        { h: '🚗 Rental car', items: [
          'In winter, confirm with the rental company that the car has studless (winter) tires, plus snow chains and a jack.',
          'If snow is forecast for the day or the day before, switching to trains or buses is recommended.'
        ] }
      ],
      ja: [
        { h: '✈️ 飛行機で着く', items: [
          ['新千歳空港からはJRの空港列車で、札幌まで特別快速33分（最速）・快速37分・区間快速43分です。昼間は1時間に約6本です。指定席「uシート」は4号車です。', 'https://www.jrhokkaido.co.jp/global/english/travel/airport.html'],
          ['函館空港からは、シャトルバスで函館駅まで約20分（約700円・2026年12月）です。路線バスの8系統（約25分）・96系統（約33分）はもっと安く乗れます。', 'https://www.hokkaido-airports.com/en/hakodate/access/bus/'],
          '飛行機の所要時間は、羽田〜函館が約1時間20分、新千歳〜函館が約40分です。'
        ] },
        { h: '🚄 新幹線・特急', items: [
          '東京から東北・北海道新幹線「はやぶさ」で新函館北斗へ行き、「はこだてライナー」で函館駅まで、全部で約4時間30分です。',
          '札幌〜函館は特急「北斗」で約3時間40分です。',
          '札幌〜旭川は特急で約1時間25分です。'
        ] },
        { h: '🚃 街の中の移動（電車・地下鉄）', items: [
          ['札幌の地下鉄は南北線・東西線・東豊線の3路線で、どれも大通駅で乗り換えられます。おおむね6時〜24時に走っています。', 'https://www.sapporo.travel/en/info/about/transportation-sapporo/'],
          '札幌の市電は、地下鉄が通らない都心の南西側をぐるりと回ります（1回約200円・2026年12月）。',
          '函館の市電は函館駅・元町・ベイエリア・五稜郭・湯の川を結びます。五稜郭公園へはJR五稜郭駅ではなく市電で行きましょう。'
        ] },
        { h: '🚌 バス', items: [
          '札幌の路線バスは北海道中央バス・ジェイ・アール北海道バス・じょうてつバスです。現金かICカードで払えます。',
          ['函館では、函館駅から函館山ロープウェイ・五稜郭タワーなどへのシャトルバスや、元町・ベイエリアを回るバスが走っています。', 'https://www.hakodate.travel/en/information/transportation/']
        ] },
        { h: '🎫 ICカード・お得なきっぷ', items: [
          ['Kitaca（Suica・PASMO・ICOCAなども）がJR北海道で使えるのは「札幌・旭川エリア」と「函館エリア」の中だけで、2つのエリアをまたぐ乗車には使えません。', 'https://www.jrhokkaido.co.jp/global/english/ticket/kitaca/index.html'],
          'Kitaca・Suica・PASMOなど主なICカードは、札幌の地下鉄・市電、函館の市電・バスでも使えます。',
          '札幌の地下鉄1日乗車券は約830円、土日祝の「ドニチカキップ」は約520円、市電1日乗車券は約500円、函館の市電1日乗車券は約800円です（どれも大人・2026年12月）。'
        ] },
        { h: '🚗 レンタカー', items: [
          '冬は、タイヤがスタッドレスタイヤであることと、チェーンとジャッキが積んであることを、レンタカー会社に前もって確かめてください。',
          '当日や前日に雪の予報なら、電車やバスに切り替えるのがおすすめです。'
        ] }
      ]
    }
  });
})();
