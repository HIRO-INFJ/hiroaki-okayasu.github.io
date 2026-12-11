// Osaka — spots, plans and guide. Facts checked 2026-12-11 (shops: Tabelog pages or official sites in each url, checked for closure/relocation notices;
// coordinates: OpenStreetMap / Tabelog map pins; hours: official pages where noted — Osaka Castle, Konjakukan, Cupnoodles Museum Ikeda, Danjiri Kaikan, Expo Park).
// Left out after checking: 正弁丹吾亭 (closed), 黒門 浜藤 (closed), 末廣堂 住吉 (closed), ATELIER KATO (closed).
(function () {
  const R = 'osaka';
  window.REGIONS = window.REGIONS || {};
  window.REGIONS[R] = { id: R, icon: '🐙', center: [34.6800, 135.5050], zoom: 12, car: false,
    name: { en: 'Osaka', ja: '大阪' } };

  const PH = {
    castle: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Osaka_Castle_03bs3200.jpg/960px-Osaka_Castle_03bs3200.jpg", "page": "https://commons.wikimedia.org/wiki/File:Osaka_Castle_03bs3200.jpg", "by": "663highland", "lic": "CC BY 2.5"},
    dotonbori: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Osaka_Dotonbori_Ebisu_Bridge.jpg/960px-Osaka_Dotonbori_Ebisu_Bridge.jpg", "page": "https://commons.wikimedia.org/wiki/File:Osaka_Dotonbori_Ebisu_Bridge.jpg", "by": "Type specimen", "lic": "CC BY-SA 3.0"},
    hozenji: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Hozen-ji_Temple.jpg/960px-Hozen-ji_Temple.jpg", "page": "https://commons.wikimedia.org/wiki/File:Hozen-ji_Temple.jpg", "by": "Ian G Shingler", "lic": "CC BY-SA 4.0"},
    kuromon: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/%E9%BB%92%E9%96%80%E5%B8%82%E5%A0%B4_2024%281%29.jpg/960px-%E9%BB%92%E9%96%80%E5%B8%82%E5%A0%B4_2024%281%29.jpg", "page": "https://commons.wikimedia.org/wiki/File:%E9%BB%92%E9%96%80%E5%B8%82%E5%A0%B4_2024(1).jpg", "by": "ほっきー", "lic": "CC0"},
    shinsekai: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Shinsekai_and_Tsutenkaku_at_night_2019-04-12.jpg/960px-Shinsekai_and_Tsutenkaku_at_night_2019-04-12.jpg", "page": "https://commons.wikimedia.org/wiki/File:Shinsekai_and_Tsutenkaku_at_night_2019-04-12.jpg", "by": "Dick Thomas Johnson from Tokyo, Japan", "lic": "CC BY 2.0"},
    harukas: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/%E3%81%82%E3%81%B9%E3%81%AE%E3%83%8F%E3%83%AB%E3%82%AB%E3%82%B9.jpg/960px-%E3%81%82%E3%81%B9%E3%81%AE%E3%83%8F%E3%83%AB%E3%82%AB%E3%82%B9.jpg", "page": "https://commons.wikimedia.org/wiki/File:%E3%81%82%E3%81%B9%E3%81%AE%E3%83%8F%E3%83%AB%E3%82%AB%E3%82%B9.jpg", "by": "加茂川の民", "lic": "CC0"},
    shitennoji: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Shitennoji_%26_Abeno_Harukas.jpg/960px-Shitennoji_%26_Abeno_Harukas.jpg", "page": "https://commons.wikimedia.org/wiki/File:Shitennoji_%26_Abeno_Harukas.jpg", "by": "名古屋太郎", "lic": "CC BY-SA 3.0"},
    sumiyoshi: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Sumiyoshi-taisha%2C_keidai-2.jpg/960px-Sumiyoshi-taisha%2C_keidai-2.jpg", "page": "https://commons.wikimedia.org/wiki/File:Sumiyoshi-taisha,_keidai-2.jpg", "by": "Saigen Jiro", "lic": "CC0"},
    kaiyukan: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Kaiy%C5%ABkan.jpg/960px-Kaiy%C5%ABkan.jpg", "page": "https://commons.wikimedia.org/wiki/File:Kaiy%C5%ABkan.jpg", "by": "Sakai Yayoi", "lic": "CC0"},
    usj: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Universal_Studios_in_Japan.jpg/960px-Universal_Studios_in_Japan.jpg", "page": "https://commons.wikimedia.org/wiki/File:Universal_Studios_in_Japan.jpg", "by": "Leeyj0401", "lic": "CC BY-SA 4.0"},
    skybldg: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/2018_Umeda_Sky_Building.jpg/960px-2018_Umeda_Sky_Building.jpg", "page": "https://commons.wikimedia.org/wiki/File:2018_Umeda_Sky_Building.jpg", "by": "Kakidai", "lic": "CC BY-SA 4.0"},
    nakanoshima: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Osaka_City_Central_Public_Hall_main_facade_2026_dllu.jpg/960px-Osaka_City_Central_Public_Hall_main_facade_2026_dllu.jpg", "page": "https://commons.wikimedia.org/wiki/File:Osaka_City_Central_Public_Hall_main_facade_2026_dllu.jpg", "by": "Daniel Lu (User:dllu)", "lic": "CC BY-SA 4.0"},
    tenjin: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Osaka_Tenmangu_Shrine_2026.jpg/960px-Osaka_Tenmangu_Shrine_2026.jpg", "page": "https://commons.wikimedia.org/wiki/File:Osaka_Tenmangu_Shrine_2026.jpg", "by": "Sakai Yayoi", "lic": "CC0"},
    expo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/131116_Expo_Commemoration_Park_Suita_Osaka_pref_Japan01s3.jpg/960px-131116_Expo_Commemoration_Park_Suita_Osaka_pref_Japan01s3.jpg", "page": "https://commons.wikimedia.org/wiki/File:131116_Expo_Commemoration_Park_Suita_Osaka_pref_Japan01s3.jpg", "by": "663highland", "lic": "CC BY 2.5"},
    doguya: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Sennichimae-doguya-suji_in_201408.JPG/960px-Sennichimae-doguya-suji_in_201408.JPG", "page": "https://commons.wikimedia.org/wiki/File:Sennichimae-doguya-suji_in_201408.JPG", "by": "Mc681", "lic": "CC BY-SA 4.0"},
    amemura: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Amerikamura.jpg/960px-Amerikamura.jpg", "page": "https://commons.wikimedia.org/wiki/File:Amerikamura.jpg", "by": "BradBeattie at English Wikipedia", "lic": "CC BY-SA 3.0"},
    nara: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/T%C5%8Ddai-ji_Kon-d%C5%8D.jpg/960px-T%C5%8Ddai-ji_Kon-d%C5%8D.jpg", "page": "https://commons.wikimedia.org/wiki/File:T%C5%8Ddai-ji_Kon-d%C5%8D.jpg", "by": "Wiiii", "lic": "CC BY-SA 3.0"},
    karahori: {"src": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Osaka_Karahori_20110626.jpg", "page": "https://commons.wikimedia.org/wiki/File:Osaka_Karahori_20110626.jpg", "by": "Kyoww", "lic": "CC BY-SA 3.0"},
    tsuruhashi: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Osaka_Ikuno_Korea_Town_001.jpg/960px-Osaka_Ikuno_Korea_Town_001.jpg", "page": "https://commons.wikimedia.org/wiki/File:Osaka_Ikuno_Korea_Town_001.jpg", "by": "Naokijp", "lic": "CC BY-SA 4.0"},
    tenma: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Tenjinbashisuji_shopping_street_-_panoramio.jpg/960px-Tenjinbashisuji_shopping_street_-_panoramio.jpg", "page": "https://commons.wikimedia.org/wiki/File:Tenjinbashisuji_shopping_street_-_panoramio.jpg", "by": "DVMG", "lic": "CC BY 3.0"},
    kitahama: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Kitahama-Retro.jpg/960px-Kitahama-Retro.jpg", "page": "https://commons.wikimedia.org/wiki/File:Kitahama-Retro.jpg", "by": "Bittercup", "lic": "CC BY-SA 3.0"},
    taisho: {"src": "https://upload.wikimedia.org/wikipedia/commons/9/91/%E5%8D%83%E6%9C%AC%E6%9D%BE%E5%A4%A7%E6%A9%8B.jpg", "page": "https://commons.wikimedia.org/wiki/File:%E5%8D%83%E6%9C%AC%E6%9D%BE%E5%A4%A7%E6%A9%8B.jpg", "by": "BJP039", "lic": "CC BY-SA 3.0"},
    sakuranomiya: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Cherry_blossom_borders_of_Okawa_River_in_Osaka%3B_April_2015.jpg/960px-Cherry_blossom_borders_of_Okawa_River_in_Osaka%3B_April_2015.jpg", "page": "https://commons.wikimedia.org/wiki/File:Cherry_blossom_borders_of_Okawa_River_in_Osaka;_April_2015.jpg", "by": "Tatters ✾ from Brisbane, Australia", "lic": "CC BY-SA 2.0"},
    sakai: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Haisho_of_Daisen-Kofun%2C_Mozu_Kofun_Group.jpg/960px-Haisho_of_Daisen-Kofun%2C_Mozu_Kofun_Group.jpg", "page": "https://commons.wikimedia.org/wiki/File:Haisho_of_Daisen-Kofun,_Mozu_Kofun_Group.jpg", "by": "Sakai Yayoi", "lic": "CC0"},
    ikeda: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/240810_Cupnoodles_Museum_Osaka_Ikeda_Ikeda_Osaka_pref_Japan01s3.jpg/960px-240810_Cupnoodles_Museum_Osaka_Ikeda_Ikeda_Osaka_pref_Japan01s3.jpg", "page": "https://commons.wikimedia.org/wiki/File:240810_Cupnoodles_Museum_Osaka_Ikeda_Ikeda_Osaka_pref_Japan01s3.jpg", "by": "663highland", "lic": "CC BY-SA 4.0"},
    kishiwada: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Kishiwada-Danjiri-Matsuri_Osaka_Japan.jpg/960px-Kishiwada-Danjiri-Matsuri_Osaka_Japan.jpg", "page": "https://commons.wikimedia.org/wiki/File:Kishiwada-Danjiri-Matsuri_Osaka_Japan.jpg", "by": "Kounosu", "lic": "CC BY-SA 3.0"},
    hankai: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Hankai_501_at_Abenobasisuji.jpg/960px-Hankai_501_at_Abenobasisuji.jpg", "page": "https://commons.wikimedia.org/wiki/File:Hankai_501_at_Abenobasisuji.jpg", "by": "Mr.ちゅらさん", "lic": "CC BY-SA 4.0"},
    konjakukan: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Museum_of_Housing_and_Living_%28Osaka_Kita-ku%29_hdsr_S5_05.jpg/960px-Museum_of_Housing_and_Living_%28Osaka_Kita-ku%29_hdsr_S5_05.jpg", "page": "https://commons.wikimedia.org/wiki/File:Museum_of_Housing_and_Living_(Osaka_Kita-ku)_hdsr_S5_05.jpg", "by": "Hyppolyte de Saint-Rambert", "lic": "CC BY 4.0"},
  };

  window.SPOTS.push(
    {
      id: 'osa_castle', region: R, name: 'Osaka Castle', ja: '大阪城', gq: '大阪城天守閣', area: 'Osaka Castle', local: false,
      cats: ['culture', 'view', 'nature'], lat: 34.6872, lng: 135.5254, dur: 150, time: 'morning', cost: '¥¥',
      yearEnd: true, early: true, who: ['kids', 'couple'], photo: PH.castle,
      hours: 'Main tower 9:00–18:00 (last entry 17:30; longer in busy seasons) · Park always open',
      history: 'Toyotomi Hideyoshi began the castle in 1583 on the site of the Ishiyama Hongan-ji temple fortress. It fell to the Tokugawa in the 1615 summer siege, and the Tokugawa buried the ruins and built a new, larger castle on top. The present main tower is a 1931 concrete reconstruction paid for by donations from Osaka citizens.',
      highlights: ['The main tower and its museum of the Toyotomi era', 'Giant stones in the walls, such as the Tako-ishi by the Sakuramon gate', 'Toyotomi Ishigaki-kan: a buried Toyotomi-era stone wall, shown in place underground', 'Nishinomaru Garden and the plum grove'],
      tip: 'Walk in from Otemon gate (Tanimachi 4-chome side) to see the moats and gates in the order an Edo-period visitor would. The tower is busiest late morning; the walls and moats are free and best early.',
      insider: 'Almost everything you see — the stone walls, moats, Otemon gate and Sengan-yagura turret — is Tokugawa work from the 1620s, not Hideyoshi\'s. Hideyoshi\'s castle lies buried under it, and since April 2025 the Toyotomi Ishigaki-kan lets you see a section of his rough, natural-stone wall about 6 m high underground (included in the main tower ticket). Compare it with the neat cut stones of the Tokugawa walls above and you can read the two castles in one visit.',
      season: 'Late Feb–Mar: the plum grove east of the tower is in bloom; early April: cherry blossoms in Nishinomaru Garden.',
      shops: [
        { name: 'Izakaya Toyo', ja: '居酒屋 とよ', kind: 'bar', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270107/27002949/',
          what: 'A cult standing bar near Kyobashi station, north-east of the park, where the owner sears tuna cheek with a blowtorch in front of you. It fills soon after opening; open only a few afternoons a week (closed Sun, Mon, Thu and holidays).' }
      ]
    },
    {
      id: 'osa_dotonbori', region: R, name: 'Dotonbori & the Glico Sign', ja: '道頓堀・グリコ看板', gq: '道頓堀', area: 'Namba', local: false,
      cats: ['food', 'night', 'pop'], lat: 34.6687, lng: 135.5013, dur: 120, time: 'evening', cost: 'Free',
      late: true, who: ['kids', 'couple', 'budget'], photo: PH.dotonbori,
      hours: 'Streets always open · Shops roughly 11:00–23:00',
      history: 'The canal was dug in the early 1600s; one of its builders, Yasui Doton, died fighting for the Toyotomi in 1615 and the canal was named after him. In the Edo period its south bank was lined with kabuki and puppet theaters. The running-man Glico sign first went up in 1935; the current LED version is the sixth.',
      highlights: ['The Glico running man seen from Ebisu Bridge', 'Neon signs: the giant crab, the puffer-fish lantern and more', 'Tombori River Walk along the canal', 'Kitsune udon, takoyaki and kushikatsu side by side'],
      tip: 'Take the classic Glico photo from the riverside walkway under Ebisu Bridge, not on the crowded bridge. After dark, the walk east toward Nipponbashi is calmer.',
      insider: 'Ebisu Bridge has long been called 「Hikkake-bashi」, the pick-up bridge, from the people who used to wait there to chat up passers-by. Look past the neon: a few old names survive between the giant signs, like Imai (udon, the plain building with the willow tree in front) and Daikoku (kayaku gohan). The canal is lowest and quietest in the morning, when you can see how narrow this famous strip of water really is.',
      shops: [
        { name: 'Dotonbori Imai Honten', ja: '道頓堀 今井 本店', kind: 'food', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270202/27001289/',
          what: 'The udon house Osaka people name first for kitsune udon — soft noodles in a clear, golden kelp-and-bonito broth. A calm refuge in the middle of the neon.' },
        { name: 'Daikoku', ja: '大黒', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270202/27001293/',
          what: 'A long-running little diner known for kayaku gohan, Osaka-style rice cooked with vegetables and stock, served with simple sides and miso soup.' },
        { name: 'Jun-kissa American', ja: '純喫茶 アメリカン', kind: 'cafe', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270202/27005758/',
          what: 'A grand old-school coffee house with a spiral staircase and chandeliers. Locals come for hot cakes and a sandwich between errands.' }
      ]
    },
    {
      id: 'osa_hozenji', region: R, name: 'Hozen-ji Temple & Yokocho Alley', ja: '法善寺・法善寺横丁', gq: '法善寺', area: 'Namba', local: false,
      cats: ['temple', 'food', 'night'], lat: 34.6680, lng: 135.5025, dur: 45, time: 'evening', cost: 'Free',
      late: true, early: true, who: ['couple', 'solo', 'budget'], photo: PH.hozenji,
      hours: 'Temple grounds open around the clock · Alley restaurants mostly from evening',
      history: 'A small Jodo-shu temple in the middle of Minami. Its statue of Fudo Myo-o, the 「Mizukake Fudo」, has been splashed with water by so many worshippers that it is completely covered in thick green moss. The stone-paved alley beside it, with its old restaurants, was the setting of Oda Sakunosuke\'s 1940 novel 「Meoto Zenzai」.',
      highlights: ['Pour a ladle of water over the moss-covered Fudo statue and make a wish', 'Two stone-paved alleys of small restaurants and bars', 'The alley signs: the west one written by the comic actor Fujiyama Kanbi, the east one by rakugo master Katsura Harudanji III', 'Lanterns at night'],
      tip: 'A minute from the Dotonbori crowds but very quiet. Come after dark when the lanterns are lit, and keep your voice down — people live and work here.',
      insider: 'The alley almost disappeared: a fire in 2002, started by a gas explosion at a demolition site next door, burned much of it, and another fire followed. Building rules would have forced the road to be widened to 4 m, but some 300,000 signatures were gathered and a special exception let the alley keep its width of about 2.7 m, so it was rebuilt as it was. The stone paving and the low wooden fronts you walk past are the result of that local fight.',
      shops: [
        { name: 'Meoto Zenzai', ja: '夫婦善哉', kind: 'sweets', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270202/27015375/',
          what: 'Sweet red-bean soup with mochi, always served as two small bowls per order — the shop the famous novel is named after.' },
        { name: 'Katsudon Hozenji Yokocho', ja: '喝鈍 法善寺横丁店', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270202/27001297/',
          what: 'A tiny counter in the alley for katsudon — a pork cutlet simmered with egg over rice. A quick, filling local meal.' }
      ]
    },
    {
      id: 'osa_kuromon', region: R, name: 'Kuromon Market', ja: '黒門市場', gq: '黒門市場', area: 'Nipponbashi', local: false,
      cats: ['food', 'culture'], lat: 34.6667, lng: 135.5071, dur: 75, time: 'morning', cost: '¥¥',
      rain: true, early: true, who: ['kids', 'solo'], photo: PH.kuromon,
      hours: 'Shops roughly 9:00–18:00 (many close earlier)',
      history: 'A covered market that has fed Osaka since the late Edo period, nicknamed 「Osaka\'s kitchen」. Its name comes from the black gate of Enmyo-ji, a temple that once stood nearby. Restaurant cooks from Minami have long done their shopping here — especially for fugu (puffer fish) in winter.',
      highlights: ['Fish, crab and sea urchin you can eat on the spot', 'Fruit stands, pickles and dried goods', 'Winter fugu displays'],
      tip: 'Arrive around 9–10 when chefs still shop and stalls are fresh. Eat only in the shop or its eating area, not while walking.',
      insider: 'Today the front stalls cater mostly to visitors with skewers and seafood bowls, but the market\'s real job is still wholesale: look for shops with prices written only in Japanese, boxes stacked for restaurants, and fugu sold in winter. One block south, the quieter side streets keep the old rhythm — morning deliveries, shutters down by late afternoon.',
      season: 'Winter (Nov–Feb) is fugu and crab season, and the end-of-year rush in late December is when locals buy New Year food.',
      shops: [
        { name: 'Kuromon Sanpei', ja: '黒門三平', kind: 'food', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270202/27050275/',
          what: 'A large fish shop with roots in Osaka\'s central wholesale market and an eat-in corner where you can have sashimi or a seafood bowl from the counter.' },
        { name: 'Maguroya Kurogin', ja: 'まぐろや黒銀', kind: 'food', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270202/27025397/',
          what: 'A tuna specialist on the market: rice bowls and nigiri from different cuts of tuna, from lean red meat to fatty belly.' }
      ]
    },
    {
      id: 'osa_shinsekai', region: R, name: 'Shinsekai & Tsutenkaku', ja: '新世界・通天閣', gq: '通天閣', area: 'Shinsekai', local: false,
      cats: ['food', 'night', 'view'], lat: 34.6525, lng: 135.5063, dur: 120, time: 'evening', cost: '¥',
      late: true, who: ['solo', 'budget'], photo: PH.shinsekai,
      hours: 'Streets always open · Tsutenkaku observation deck daytime to evening',
      history: 'Shinsekai, 「New World」, was built in 1912 as an amusement district: the southern half was modeled on Coney Island\'s Luna Park and the north on Paris, with the first Tsutenkaku tower in the middle. The original tower was taken down in 1943; today\'s 108 m Tsutenkaku opened in 1956 and is the symbol of old-style, working-class Osaka.',
      highlights: ['Tsutenkaku tower and the lucky Billiken statue on the deck', 'Kushikatsu (fried skewers) everywhere', 'Jan-Jan Yokocho, the narrow arcade of old eateries', 'Neon at night'],
      tip: 'Rule of kushikatsu: never double-dip in the shared sauce pot. Use the free cabbage to scoop sauce if you need more.',
      insider: 'Stand at the base of Tsutenkaku and look at the ceiling: there is a colorful painting under the tower that most people walk past. The street plan still shows the 1912 design — the streets fan out from the tower like a small Paris. For the local side, go into Jan-Jan Yokocho in the afternoon, when old men play shogi in the clubs and the kushikatsu counters are full of regulars.',
      shops: [
        { name: 'Yaekatsu', ja: '八重勝', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270206/27000443/',
          what: 'The kushikatsu counter locals queue for in Jan-Jan Yokocho — crisp skewers and doteyaki (beef sinew stewed in miso). Closed Thursdays.' },
        { name: 'Grill Bon', ja: 'グリル梵', kind: 'food', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270206/27001105/',
          what: 'An old Western-style diner famous for its beef cutlet sandwich, a favorite take-home of Osaka people.' },
        { name: 'Sennariya Coffee', ja: '千成屋珈琲', kind: 'cafe', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270206/27017860/',
          what: 'A retro coffee shop in Jan-Jan Yokocho known for its mixed juice, the banana-and-fruit milk drink Osaka grew up on.' }
      ]
    },
    {
      id: 'osa_harukas', region: R, name: 'Abeno Harukas 300', ja: 'あべのハルカス', gq: 'ハルカス300', area: 'Tennoji', local: false,
      cats: ['view'], lat: 34.6458, lng: 135.5140, dur: 90, time: 'evening', cost: '¥¥',
      rain: true, late: true, who: ['kids', 'couple', 'easy'], photo: PH.harukas,
      hours: 'Harukas 300 observatory 9:00–22:00 (last entry 21:30)',
      history: 'Opened in 2014 above Kintetsu\'s Osaka-Abenobashi terminal, Abeno Harukas is 300 m tall and was Japan\'s tallest building when it opened. The top three floors (58–60F) form the Harukas 300 observatory with glass walls all around.',
      highlights: ['360° view from 58–60F: Osaka Bay, the Ikoma mountains, Kyoto on clear days', 'The open-air courtyard on 58F', 'Sunset and night view'],
      tip: 'Go up about 30 minutes before sunset to see day and night in one visit.',
      insider: 'You don\'t need a ticket to get a good view: the 16th floor, where the observatory tickets are sold, has a garden that is free to enter and looks out over the city. From the top, look south-west — the straight line of the Hankai tram and the big green mound of the kofun area are easy to spot, a map of old Osaka seen from above.',
      shops: [
        { name: 'Meijiya', ja: '明治屋', kind: 'bar', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270203/27056385/',
          what: 'A beloved old Abeno sake bar, now moved into the via Abeno Walk building nearby. Warm sake from the copper kettle and simple, seasonal plates.' }
      ]
    },
    {
      id: 'osa_shitennoji', region: R, name: 'Shitenno-ji Temple', ja: '四天王寺', gq: '四天王寺', area: 'Tennoji', local: false,
      cats: ['temple', 'culture'], lat: 34.6536, lng: 135.5164, dur: 75, time: 'morning', cost: '¥',
      early: true, who: ['solo', 'budget', 'easy'], photo: PH.shitennoji,
      hours: 'Grounds always open · Inner precinct and garden 8:30–16:30 (to 16:00 Oct–Mar)',
      history: 'Founded in 593 by Prince Shotoku, it is one of Japan\'s oldest Buddhist temples. Its layout — gate, pagoda, main hall and lecture hall in one straight line — is so typical of the period that it is called 「Shitenno-ji style」. The buildings have burned and been rebuilt many times; the present ones are post-war concrete reconstructions of the original design.',
      highlights: ['The five-story pagoda and main hall in a straight line', 'The stone torii at the west gate', 'Gokuraku-jodo Garden', 'Monthly fairs on the 21st and 22nd'],
      tip: 'Come on the 21st or 22nd of the month for the temple fair: antiques, old kimono and snacks fill the grounds.',
      insider: 'Stand at the stone torii of the west gate at the spring or autumn equinox: the sun sets straight through it. Since the Heian period people came here to watch that sunset and imagine the Western Paradise — the reason the slope to the west is called Yuhigaoka, 「Sunset Hill」. On normal days, the grounds outside the inner wall are free and full of locals walking dogs and praying for the dead at the bell tower.',
      season: 'Higan (around the spring and autumn equinoxes): sunset through the west-gate torii.',
      shops: [
        { name: 'Akanemaru Honpo Dainagon', ja: '茜丸本舗 大納言', kind: 'sweets', price: '¥', url: 'https://www.akanemaru.co.jp/',
          what: 'A shop of the Osaka bean-paste maker Akanemaru near the temple — dorayaki and sweets filled with its own anko.' },
        { name: 'Shitennoji Chaya', ja: '四天王寺茶屋', kind: 'cafe', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270203/27127159/',
          what: 'A small Japanese café right by the temple\'s west gate. Warm warabi-mochi and tea after a temple walk.' }
      ]
    },
    {
      id: 'osa_sumiyoshi', region: R, name: 'Sumiyoshi Taisha', ja: '住吉大社', gq: '住吉大社', area: 'Sumiyoshi', local: false,
      cats: ['temple', 'culture'], lat: 34.6127, lng: 135.4931, dur: 75, time: 'morning', cost: 'Free',
      early: true, who: ['couple', 'budget'], photo: PH.sumiyoshi,
      hours: '6:00–17:00 (from 6:30 Oct–Mar; outer gates close 16:00)',
      history: 'The head shrine of the Sumiyoshi shrines found all over Japan, dedicated to gods of the sea and safe voyages. Its four main halls, rebuilt in 1810, are National Treasures in the Sumiyoshi-zukuri style — one of the oldest forms of shrine building, from before Buddhist influence. The sea once came almost to its gates.',
      highlights: ['The steep red Sorihashi arched bridge', 'Four main halls in the ancient Sumiyoshi style', 'Rows of stone lanterns given by merchants and shippers'],
      tip: 'Ride the Hankai tram from Tennoji or Ebisucho; it stops right in front of the shrine.',
      insider: 'Behind the main halls, in a small fenced area called Gosho Gozen, people search the gravel for three pebbles marked 「五」「大」「力」 (five, big, power). Keep them as a charm and return them, with three new stones, when your wish comes true. Also look for the stone lanterns — the names carved on them are Edo-period merchants\' guilds from all over Japan, a record of how the sea trade made Osaka rich.',
      season: 'New Year: one of the busiest shrines in western Japan for hatsumode.',
      shops: [
        { name: 'Sumiyoshi Kaan Kikuju', ja: '住吉菓庵 喜久寿', kind: 'sweets', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270404/27015228/',
          what: 'A confectioner by the shrine since 1952, famous for dorayaki — at New Year, worshippers buy them by the bag.' },
        { name: 'Awagen', ja: '粟玄', kind: 'sweets', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270404/27038382/',
          what: 'A maker of iwa-okoshi, Osaka\'s crunchy rice-and-ginger candy, since 1950. A local gift for people who know Osaka.' }
      ]
    },
    {
      id: 'osa_kaiyukan', region: R, name: 'Kaiyukan Aquarium & Tempozan', ja: '海遊館・天保山', gq: '海遊館', area: 'Osaka Bay', local: false,
      cats: ['nature', 'experience'], lat: 34.6552, lng: 135.4294, dur: 180, time: 'any', cost: '¥¥¥',
      rain: true, late: true, who: ['kids', 'couple', 'easy'], book: 'rec', bookUrl: 'https://www.kaiyukan.com/', photo: PH.kaiyukan,
      hours: 'Usually about 10:00–20:00; days and hours vary — check the calendar',
      history: 'Opened in 1990, Kaiyukan is one of the world\'s largest aquariums, built around the Pacific Ring of Fire: you walk down a spiral ramp around a huge central tank that represents the Pacific Ocean, home to whale sharks. Next door, Tempozan is a man-made hill only 4.53 m high, made from soil dredged from the river in the Tenpo era (1830s).',
      highlights: ['Whale sharks in the 「Pacific Ocean」 tank', 'The spiral route from the forest floor down to the deep sea', 'Tempozan Giant Ferris Wheel next door'],
      tip: 'Buy a timed ticket online. The aquarium is quieter after 17:00, when the light in the big tank turns dim and blue.',
      insider: 'For a five-minute local adventure, take the free city ferry from the Tempozan pier across the river to Sakurajima (the USJ side). These small ferries are still everyday transport for residents. Also look for 「Mt. Tempozan」 summit marker in the park — climbing one of Japan\'s lowest mountains takes about a minute.',
      shops: [
        { name: 'Chikko Menkobo', ja: '築港麺工房', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270402/27081824/',
          what: 'A local udon shop near Osakako station, a short walk from the aquarium, popular with workers in the port area.' }
      ]
    },
    {
      id: 'osa_usj', region: R, name: 'Universal Studios Japan', ja: 'ユニバーサル・スタジオ・ジャパン', gq: 'ユニバーサル・スタジオ・ジャパン', area: 'Osaka Bay', local: false,
      cats: ['pop', 'experience'], lat: 34.6654, lng: 135.4323, dur: 480, time: 'any', cost: '¥¥¥',
      late: true, who: ['kids', 'couple'], book: 'must', bookUrl: 'https://www.usj.co.jp/', photo: PH.usj,
      hours: 'Hours change by day — check the official calendar',
      history: 'Opened in 2001 on former industrial land on Osaka Bay. The Wizarding World of Harry Potter opened in 2014 and Super Nintendo World in 2021.',
      highlights: ['Super Nintendo World', 'The Wizarding World of Harry Potter', 'Seasonal shows and night parades'],
      tip: 'Buy your ticket online in advance; for Super Nintendo World you may also need an area timed entry. Express Passes sell out on busy days.',
      insider: 'Osaka people treat USJ as a costume party: many locals come in matching outfits with friends, and the gift shops at Universal CityWalk sell themed clothes for that. Arrive before the official opening time — the gates often open earlier than posted.'
    },
    {
      id: 'osa_skybldg', region: R, name: 'Umeda Sky Building Floating Garden', ja: '梅田スカイビル 空中庭園', gq: '梅田スカイビル 空中庭園展望台', area: 'Umeda', local: false,
      cats: ['view', 'night'], lat: 34.7053, lng: 135.4906, dur: 75, time: 'night', cost: '¥¥',
      rain: true, late: true, who: ['couple', 'easy'], photo: PH.skybldg,
      hours: 'Observatory 9:30–22:30 (last entry 22:00)',
      history: 'Designed by architect Hiroshi Hara and completed in 1993, the 173 m building is two towers joined at the top by the 「Floating Garden」. The top section was built on the ground and lifted into place.',
      highlights: ['The open-air rooftop deck', 'The glass escalator crossing between the two towers', 'Takimi-koji, a Showa-retro food street in the basement'],
      tip: 'Come after dark for the night view and the luminous floor on the roof. It\'s a 10–15 minute walk from Osaka/Umeda station through an underpass.',
      insider: 'Before going up, eat in Takimi-koji on B1: a recreated Showa-era street with okonomiyaki and katsudon shops that office workers use for lunch. On the ground floor behind the building there is a small man-made satoyama forest with a stream — a quiet spot almost nobody visits.',
      shops: [
        { name: 'Okonomiyaki Kiji (Sky Building)', ja: 'お好み焼 きじ 梅田スカイビル店', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270101/27000322/',
          what: 'The branch in the Takimi-koji basement street of a much-loved Umeda okonomiyaki shop. Soft, fluffy okonomiyaki and modan-yaki with noodles.' },
        { name: 'Kushikatsu Matsuba Sohonten', ja: '串かつ専門店 松葉 総本店', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270101/27001927/',
          what: 'A standing kushikatsu bar in Shin-Umeda Shokudogai under the railway tracks — grab skewers from the tray, eat at the counter, pay by counting sticks.' }
      ]
    },
    {
      id: 'osa_nakanoshima', region: R, name: 'Nakanoshima Island', ja: '中之島（中央公会堂・図書館）', gq: '大阪市中央公会堂', area: 'Nakanoshima', local: false,
      cats: ['culture', 'nature', 'view'], lat: 34.6934, lng: 135.5041, dur: 90, time: 'any', cost: 'Free',
      rain: true, who: ['couple', 'budget', 'easy'], photo: PH.nakanoshima,
      hours: 'Island and park always open · Central Public Hall 9:30–21:30, closed 4th Tuesday (next weekday if a holiday) and Dec 28–Jan 4',
      history: 'A long island between two rivers, once lined with the warehouses of feudal domains selling their rice. In the 20th century it became Osaka\'s civic heart: the Prefectural Nakanoshima Library opened in 1904, a gift from the Sumitomo family, and the red-brick Central Public Hall in 1918, paid for by a 1 million yen gift from stockbroker Iwamoto Einosuke.',
      highlights: ['Central Public Hall, red brick and copper domes', 'Nakanoshima Library and its domed hall', 'Nakanoshima Rose Garden by the river', 'Nakanoshima Museum of Art (2022) and the Museum of Oriental Ceramics'],
      tip: 'Walk the island from east (Naniwabashi) to west and finish at the museums. The rose garden is free.',
      insider: 'Iwamoto Einosuke never saw his hall: after losing a fortune in the market he took his own life in 1916, two years before it opened, yet refused to take back the donation. The basement restaurant of the hall is open to anyone, so you can step inside the building without joining a tour. In the library, check the reading room under the dome — it still works as a public library.',
      season: 'May and October: roses bloom in Nakanoshima Rose Garden; December: lights along the river (Osaka Hikari-Renaissance).',
      shops: [
        { name: 'Drawing House of Nakanoshima', ja: 'ドローイングハウスオブナカノシマ', kind: 'food', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270101/27085674/',
          what: 'The restaurant in the basement of the 1918 Central Public Hall — the easiest way to sit inside the building.' },
        { name: 'Kyu Yamu-tei Nakanoshima Yokan', ja: '旧ヤム邸 中之島洋館', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270101/27073991/',
          what: 'The Nakanoshima branch of Osaka\'s famous 「spice curry」 shop, with changing curries full of spices and vegetables.' }
      ]
    },
    {
      id: 'osa_tenjin', region: R, name: 'Osaka Tenmangu & Tenjinbashi-suji', ja: '大阪天満宮・天神橋筋商店街', gq: '大阪天満宮', area: 'Tenma', local: false,
      cats: ['temple', 'food', 'culture'], lat: 34.6957, lng: 135.5125, dur: 120, time: 'any', cost: 'Free',
      rain: true, early: true, who: ['solo', 'budget', 'kids'], photo: PH.tenjin,
      hours: 'Shrine grounds from early morning to evening · Shops roughly 10:00–20:00',
      history: 'Osaka Tenmangu was founded in 949 for Sugawara no Michizane, the scholar later worshipped as the god of learning. Its Tenjin Matsuri every July 24–25 is one of Japan\'s three great festivals, with a river procession of boats and fireworks. North of the shrine runs Tenjinbashi-suji, a covered shopping street about 2.6 km long that grew from the shrine\'s gate-front market.',
      highlights: ['The shrine\'s main hall and the plum trees', 'A long covered shopping street, good on rainy days', 'Croquettes, sushi and standing bars along the way'],
      tip: 'Start at the shrine and walk north on Tenjinbashi-suji — Tenma station is about halfway, Tenjinbashisuji 6-chome at the far end.',
      insider: 'The shrine is the reason this is the city\'s longest shopping street: the street grew as the approach to Tenmangu, and locals still call the whole area 「Tenjin-san」. Next door, Tenma Tenjin Hanjotei is a small theater for rakugo comic storytelling that the shopping street helped build in 2006; there are shows almost every day.',
      season: 'July 24–25: Tenjin Matsuri (boat procession and fireworks on the evening of the 25th); Feb–Mar: plum blossoms.',
      shops: [
        { name: 'Tenjinbashi Nakamuraya', ja: '天神橋 中村屋', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270103/27003769/',
          what: 'A tiny butcher-style shop whose freshly fried potato croquettes draw a line every day. Eat them hot as you walk the street — just step aside first.' },
        { name: 'Tachinomi Nagata', ja: '立ち飲み ナガタ', kind: 'bar', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270103/27128993/',
          what: 'A liquor-shop standing bar (kakuuchi) near the shrine where locals drink a glass straight from the shop\'s stock.' }
      ]
    },
    {
      id: 'osa_expo', region: R, name: 'Expo \'70 Park & Tower of the Sun', ja: '万博記念公園・太陽の塔', gq: '太陽の塔', area: 'Suita', local: false,
      cats: ['culture', 'nature', 'pop'], lat: 34.8095, lng: 135.5324, dur: 180, time: 'any', cost: '¥',
      closed: [3], openDaily: ['04-01/05-02', '10-01/11-30'], yearEnd: true, who: ['kids', 'couple'], book: 'rec', bookUrl: 'https://taiyounotou-expo70.jp/', photo: PH.expo,
      hours: 'Park 9:30–17:00 (last entry 16:30) · closed Wednesdays (next day if a holiday; open daily Apr 1–May 2 and Oct–Nov) · Tower interior 10:00–17:00 by reservation',
      history: 'The site of Expo \'70, the 1970 world\'s fair that drew about 64 million visitors and marked Japan\'s post-war rise. Almost all the pavilions were removed, but Taro Okamoto\'s Tower of the Sun was left standing. In 2025 it was designated an Important Cultural Property.',
      highlights: ['The Tower of the Sun with its three faces (past, present, future)', 'Inside the tower: the 「Tree of Life」 with creatures from single cells to humans', 'Japanese garden and natural woodland', 'National Museum of Ethnology (Minpaku) in the park'],
      tip: 'Reserve the tower interior online in advance. Get there by Osaka Monorail to Banpaku-kinen-koen station.',
      insider: 'Walk around to the back of the tower: there is a third face, the 「Black Sun」, that most visitors never see from the front. The fourth face, from underground from 1970 — the 「Sun of the Underground」 — was lost after the Expo, and a reconstruction sits inside the tower today. The Museum of Ethnology in the same park is one of the best museums in Japan and rarely crowded.',
      season: 'Spring: cherry blossoms across the park; autumn: maple leaves in the Japanese garden.'
    },
    {
      id: 'osa_doguya', region: R, name: 'Sennichimae Doguyasuji', ja: '千日前道具屋筋商店街', gq: '千日前道具屋筋商店街', area: 'Namba', local: false,
      cats: ['pop', 'culture'], lat: 34.6639, lng: 135.5035, dur: 60, time: 'any', cost: 'Free',
      rain: true, who: ['solo', 'kids', 'budget'], photo: PH.doguya,
      hours: 'Shops roughly 10:00–18:00',
      history: 'A short covered street of kitchen-supply shops for restaurants: knives, pots, takoyaki pans, lanterns, plastic food samples and signboards. It grew up to supply the eating houses of Minami and Sennichimae.',
      highlights: ['Japanese knives, many from Sakai', 'Takoyaki pans and picks to make it at home', 'Plastic food samples', 'Red lanterns and noren curtains'],
      tip: 'Knife shops will explain care and can engrave your name. Ask before taking photos inside shops.',
      insider: 'This is where Osaka\'s takoyaki stands buy their gear — a heavy cast-iron takoyaki pan here costs far less than in a souvenir shop and works on a gas stove at home. Many shops are wholesalers first, so they open and close on a working schedule, not a tourist one.',
      shops: [
        { name: 'Sakai Ichimonji Mitsuhide', ja: '堺一文字光秀', kind: 'shop', price: '¥¥¥', url: 'https://www.ichimonji.co.jp/',
          what: 'A knife shop founded in 1953 with a huge range of Sakai knives for professionals and home cooks, with name engraving and care advice.' },
        { name: 'Chitose', ja: '千とせ 本店', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270202/27002763/',
          what: 'Home of nikusui — 「meat soup」, beef udon without the udon — said to have been born when a hungover comedian ordered it that way. Locals eat it with a raw egg on rice.' }
      ]
    },
    {
      id: 'osa_amemura', region: R, name: 'Amerika-mura', ja: 'アメリカ村', gq: 'アメリカ村 三角公園', area: 'Shinsaibashi', local: false,
      cats: ['pop', 'food', 'night'], lat: 34.6722, lng: 135.4985, dur: 75, time: 'any', cost: 'Free',
      late: true, who: ['solo', 'budget'], photo: PH.amemura,
      hours: 'Shops roughly 11:00–20:00',
      history: 'In the 1970s, shops selling used American clothes and records opened in old warehouses west of Shinsaibashi, and the area got the name 「America Village」. It became the center of Osaka youth culture — vintage clothes, street fashion, music and graffiti.',
      highlights: ['Triangle Park (Sankaku Koen), the meeting point', 'Vintage clothing and record shops', 'Street art and the mini Statue of Liberty on a building'],
      tip: 'Walk east to west: from Midosuji into the side streets, then on to quieter Minami-Horie with its cafés and furniture shops.',
      insider: 'The real Amemura is upstairs: many of the best vintage, record and secondhand shops are on the second and third floors of narrow buildings, with only a small sign at street level. Walk a few blocks west to Horie and Orange Street (Tachibana-dori) for furniture and design shops locals prefer.',
      shops: [
        { name: 'Kogaryu Honten', ja: '大阪アメリカ村 甲賀流 本店', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270201/27001436/',
          what: 'The takoyaki stand facing Triangle Park that Amemura grew up with. Order the classic with sauce and mayonnaise.' }
      ]
    },
    {
      id: 'osa_nara', region: R, name: 'Nara Park & Todai-ji (day trip)', ja: '奈良公園・東大寺（日帰り）', gq: '東大寺 大仏殿', area: 'Nara', local: false,
      cats: ['temple', 'nature', 'culture'], lat: 34.6890, lng: 135.8398, dur: 300, time: 'morning', cost: '¥',
      early: true, who: ['kids', 'couple'], photo: PH.nara,
      hours: 'Great Buddha Hall 7:30–17:30 (Apr–Oct), 8:00–17:00 (Nov–Mar)',
      history: 'Nara was Japan\'s capital in the 8th century. Todai-ji\'s Great Buddha, about 15 m tall, was dedicated in 752; the hall that houses it was rebuilt in 1709 and is one of the largest wooden buildings in the world. The deer of Nara Park are considered messengers of the gods and are protected.',
      highlights: ['The Great Buddha in the Daibutsuden', 'Feeding the deer with shika-senbei crackers', 'Nigatsu-do hall and its view over Nara', 'Kasuga Taisha\'s lanterns'],
      tip: 'Kintetsu trains from Osaka-Namba reach Kintetsu-Nara in about 40 minutes. Arrive by 8:00 to see the Buddha before the tour buses.',
      insider: 'Climb the stone steps behind the Great Buddha Hall to Nigatsu-do: its wooden veranda is free, open early to late, and has the best view over the roof of the Daibutsuden toward the city — locals come at sunset. Inside the main hall, a pillar has a hole said to be the size of the Buddha\'s nostril; children crawl through it for luck. Deer bow to you before taking a cracker — bow back.',
      season: 'March 1–14: Omizutori at Nigatsu-do, with giant torches on the veranda at night; autumn leaves in November.',
      shops: [
        { name: 'Nakatanidou', ja: '中谷堂', kind: 'sweets', price: '¥', url: 'https://www.nakatanidou.jp/',
          what: 'Famous for its high-speed mochi pounding show and soft yomogi (mugwort) mochi filled with bean paste.' },
        { name: 'Shizuka Kouen-ten', ja: '志津香 公園店', kind: 'food', price: '¥¥', url: 'https://www.kamameshi-shizuka.jp/',
          what: 'Kamameshi — rice cooked to order in a small iron pot over a flame — near Nara Park. Expect a short wait while your pot cooks.' }
      ]
    },
    {
      id: 'osa_nakazakicho', region: R, name: 'Nakazakicho Back Streets', ja: '中崎町', gq: '中崎町駅', area: 'Umeda', local: true,
      cats: ['culture', 'food'], lat: 34.7068, lng: 135.5045, dur: 90, time: 'any', cost: '¥',
      who: ['solo', 'couple'],
      hours: 'Cafés and shops mostly 11:00–19:00 · many close one or two weekdays',
      history: 'Just one stop from Umeda, this neighborhood largely escaped the 1945 air raids, so its narrow lanes of pre-war wooden row houses (nagaya) survived. From the 2000s young people turned the old houses into cafés, galleries, vintage shops and small studios.',
      highlights: ['Lanes of old nagaya row houses', 'Cafés inside wooden houses', 'Small galleries, vintage and handmade shops'],
      tip: 'Get off at Nakazakicho station (Tanimachi line) and simply wander west and north. Many shops close on Mondays or Tuesdays.',
      insider: 'The skyscrapers of Umeda are visible from the end of almost every lane — few places show so clearly what Osaka looked like before and after the war, side by side. People still live in many of these houses: the potted plants and bicycles in the lanes are their front gardens, so keep quiet and don\'t photograph through windows.',
      shops: [
        { name: 'Taiyo no To (Green West)', ja: '太陽ノ塔 GREEN WEST店', kind: 'cafe', price: '¥', url: 'https://www.taiyounotou.com/',
          what: 'A retro-style café from a small Osaka group that began in Nakazakicho, known for cakes and a cozy, old-fashioned room.' },
        { name: 'Salon de AManTo', ja: 'アマント（天人）', kind: 'cafe', price: '¥', url: 'https://www.amanto.jp/',
          what: 'A café and arts space in an old wooden house, one of the first places that turned Nakazakicho\'s nagaya into a creative neighborhood.' }
      ]
    },
    {
      id: 'osa_karahori', region: R, name: 'Karahori Shopping Street', ja: '空堀商店街・からほり', gq: '空堀商店街', area: 'Tanimachi', local: true,
      cats: ['culture', 'food'], lat: 34.6738, lng: 135.5146, dur: 90, time: 'any', cost: '¥',
      rain: true, who: ['solo', 'couple', 'budget'], photo: PH.karahori,
      hours: 'Shops roughly 10:00–19:00',
      history: 'The name means 「dry moat」: the area sits on the line of an outer moat of Hideyoshi\'s Osaka Castle. The district was spared in the war, so its slopes, stone steps and old houses survived, and a long covered shopping street still serves daily needs.',
      highlights: ['A long, slightly sloping covered shopping street', 'Stone steps and alleys on the hill', 'Old houses turned into cafés and shops'],
      tip: 'Walk the street from Matsuyamachi (west, downhill) to Tanimachi 6-chome (east), and take side alleys to climb the stone steps.',
      insider: 'Karahori is a slope: Osaka sits on the Uemachi plateau here, and the steps down the side streets are the old edge of the plateau that Hideyoshi used as part of his castle\'s defenses. Look for the fish shops, vegetable stands and kelp shops — this is still a neighborhood market, not a tourist street.',
      shops: [
        { name: 'Konbu Doi', ja: 'こんぶ土居', kind: 'shop', price: '¥¥', url: 'https://www.instagram.com/konbu_doi/',
          what: 'A kelp merchant on the shopping street since 1903, supplying many top restaurants. Buy the kelp that is the backbone of Osaka dashi, or ready-made dashi packs.' },
        { name: 'Kyu Yamu-tei Karahori', ja: '旧ヤム邸 空堀店', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270204/27060944/',
          what: 'The original shop of this spice-curry house, inside an old wooden home. Curries change daily.' }
      ]
    },
    {
      id: 'osa_tsuruhashi', region: R, name: 'Tsuruhashi & Ikuno Korea Town', ja: '鶴橋・生野コリアタウン', gq: '鶴橋駅', area: 'Tsuruhashi', local: true,
      cats: ['food', 'culture'], lat: 34.6655, lng: 135.5302, dur: 150, time: 'any', cost: '¥¥',
      who: ['solo', 'budget'], photo: PH.tsuruhashi,
      hours: 'Market roughly 9:00–19:00 · Korea Town shops roughly 10:00–18:00',
      history: 'Ikuno and Tsuruhashi have been home to one of Japan\'s largest Korean communities since the early 20th century, when many people came from the Korean Peninsula — especially Jeju Island — to work in Osaka. After the war, a black market by Tsuruhashi station grew into the maze of shops that is still there.',
      highlights: ['The narrow market alleys beside Tsuruhashi station', 'Yakiniku (grilled meat) restaurants', 'Korea Town (Miyuki-dori), about 15 minutes\' walk', 'Kimchi, Korean side dishes and chima jeogori shops'],
      tip: 'Smoke from the yakiniku grills hits you as soon as you leave the train. Visit the market first, then walk to Korea Town for snacks.',
      insider: 'Behind the station, the market alleys are divided by trade: one corner for kimchi and fish, another for Korean clothing and ceremonial goods for weddings and ancestor rites. That second group tells you this is a living community market, not a food street for visitors. Korea Town is busier with K-pop fans on weekends; on a weekday morning you see the shopkeepers\' daily life.',
      shops: [
        { name: 'Tsuruichi Honten', ja: '鶴一 本店', kind: 'food', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270205/27129586/',
          what: 'One of the yakiniku houses that made Tsuruhashi famous; the main shop recently moved to a new building nearby.' },
        { name: 'Omoni Honten', ja: 'お好み焼 オモニ 本店', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270205/27000560/',
          what: 'Okonomiyaki loved in Ikuno — very thick and filled with ingredients. 「Omoni」 means mother in Korean.' }
      ]
    },
    {
      id: 'osa_tenma', region: R, name: 'Tenma Bar Alleys', ja: '天満の飲み屋街', gq: '天満駅', area: 'Tenma', local: true,
      cats: ['night', 'food'], lat: 34.7048, lng: 135.5121, dur: 120, time: 'night', cost: '¥',
      late: true, who: ['solo', 'budget'], photo: PH.tenma,
      hours: 'Bars mostly from late afternoon; some open in the morning',
      history: 'Around JR Tenma station, the area beside Tenjinbashi-suji and the old Tenma market is packed with tiny izakaya and standing bars. It has long been a place where market workers and office workers drink cheaply side by side.',
      highlights: ['Dozens of standing bars and izakaya around the station', 'Cheap snacks and drinks', 'The market streets east of the station'],
      tip: 'Hop between two or three bars: one drink and one or two dishes each, the local way. Cash is still the norm at many places.',
      insider: 'Some Tenma bars open in the morning, for workers coming off night shifts, so 「day drinking」 here is an old local habit, not a trend. The streets east of the station (the Tenma market side) have the cheapest and oldest places; the lanes west toward Ogimachi are newer and younger.',
      shops: [
        { name: 'Tajimaya', ja: '但馬屋', kind: 'bar', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270103/27009632/',
          what: 'A classic cheap izakaya a minute from the station, with a long menu of small plates — kimchi tempura is a local favorite.' },
        { name: 'Ginzaya Tenma', ja: '銀座屋 天満', kind: 'bar', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270103/27019627/',
          what: 'A Showa-retro standing bar in front of Tenma station where you can have a beer and a plate from the morning.' }
      ]
    },
    {
      id: 'osa_fukushima', region: R, name: 'Fukushima Eating Streets', ja: '福島の飲食街', gq: 'JR福島駅', area: 'Fukushima', local: true,
      cats: ['food', 'night'], lat: 34.6970, lng: 135.4866, dur: 120, time: 'night', cost: '¥¥',
      late: true, who: ['solo', 'couple'],
      hours: 'Restaurants mostly from evening',
      history: 'One station west of Osaka on the JR loop line, Fukushima is a quiet neighborhood packed with small restaurants under and around the tracks. It became Osaka\'s favorite area for eating out among local food lovers, without the crowds of Umeda.',
      highlights: ['Small restaurants along the tracks and side streets', 'Oden, yakitori, seafood and small bistros', 'An easy walk from Umeda'],
      tip: 'Many places are tiny and fill up by 19:00 — come early or book. Walk from Umeda in about 15 minutes.',
      insider: 'Fukushima is where Osaka people take friends who say 「somewhere good, not touristy」. Look for the queues: at the oden shop Hanakujira, people line up even in summer. The area is spread over JR Fukushima, Hanshin Fukushima and Shin-Fukushima stations, which are all within a few minutes of each other.',
      shops: [
        { name: 'Hanakujira Honten', ja: '花くじら 本店', kind: 'food', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270108/27001230/',
          what: 'An oden shop with a famously long queue — light, clear broth and soft daikon. There is a second branch nearby if the line is too long.' }
      ]
    },
    {
      id: 'osa_kitahama', region: R, name: 'Kitahama & Senba Modern Buildings', ja: '北浜・船場の近代建築', gq: '北浜レトロ', area: 'Kitahama', local: true,
      cats: ['culture', 'food', 'view'], lat: 34.6917, lng: 135.5075, dur: 120, time: 'any', cost: 'Free',
      who: ['couple', 'solo', 'easy'], photo: PH.kitahama,
      hours: 'Streets always open · Tekijuku 10:00–16:00, closed Mondays and the day after a holiday',
      history: 'Senba and Kitahama were the merchant core of Edo-period Osaka, the 「Kitchen of Japan」. Kitahama was home to the rice and stock markets, and Ogata Koan\'s school Tekijuku (1838), where Fukuzawa Yukichi studied. In the 1920s–30s, the 「Great Osaka」 years, companies built elegant offices here, and many still stand among modern towers.',
      highlights: ['Tekijuku, the Edo-period school building', 'Osaka Securities Exchange and the statue of Godai Tomoatsu', '1910s–30s office buildings: Kitahama Retro, Aoyama Building, Ikoma Building', 'Riverside terraces along the Tosabori River'],
      tip: 'Do it as a walk from Kitahama station toward Yodoyabashi and Senba. Have tea on a riverside terrace facing Nakanoshima.',
      insider: 'Look at the river side of the buildings on Kitahama: since the 2000s, many have built 「Kitahama terraces」 out over the river, so you can drink coffee hanging above the water with the Central Public Hall in front of you. Inside Tekijuku, look for the 「Doeff room」, where the school\'s one Dutch–Japanese dictionary was kept: students crowded in so constantly that its lamp is said never to have gone out at night.',
      shops: [
        { name: 'Gokan Kitahama Honkan', ja: '五感 北浜本館', kind: 'sweets', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270102/27003404/',
          what: 'An Osaka patisserie in a 1922 former bank building (Arai Building), known for rice-flour cakes and Japanese-style sweets.' },
        { name: 'Kitahama Retro', ja: '北浜レトロ', kind: 'cafe', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270102/27000121/',
          what: 'An English-style tearoom in a small 1912 brick building by the river — scones, cakes and afternoon tea.' }
      ]
    },
    {
      id: 'osa_taisho', region: R, name: 'Taisho: Little Okinawa & Free Ferries', ja: '大正区 リトル沖縄と渡船', gq: 'サンクス平尾', area: 'Taisho', local: true,
      cats: ['food', 'culture', 'experience'], lat: 34.6399, lng: 135.4721, dur: 150, time: 'any', cost: '¥',
      who: ['solo', 'budget'], photo: PH.taisho,
      hours: 'Shopping street roughly 10:00–19:00 · ferries run from early morning to evening',
      history: 'From the 1920s many people from Okinawa moved to Taisho ward to work in its factories and shipyards, and the ward is still home to a large community with Okinawan roots. Surrounded by rivers and canals, the ward is also served by free city-run ferries that carry people and bicycles across the water.',
      highlights: ['Hirao shopping street (Sanks Hirao), with Okinawan food shops', 'Okinawan restaurants and folk-music bars', 'Free municipal ferries across the rivers', 'Views of huge ring-shaped bridges'],
      tip: 'Take a bus from JR Taisho station toward Hirao. Ferries are free and take a few minutes; check the timetable for each route.',
      insider: 'Riding the ferries is the best way to understand Taisho: it is an island ward, and for many residents these small boats are the daily commute. The spiral approach ramps of Chibonmatsu Bridge, built high for ships to pass under, are a local landmark — walk across for a view of the harbor. In the Hirao shopping street, look for shops selling pig\'s feet, Okinawan pork and island vegetables.',
      shops: [
        { name: 'Uruma Goten', ja: 'うるま御殿', kind: 'food', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270401/27000665/',
          what: 'An Okinawan restaurant near the Hirao shopping street with a stage for sanshin music; the owner also runs a sanshin class.' },
        { name: 'Nakasone Meat Shop', ja: '仲宗根精肉店', kind: 'shop', price: '¥', url: 'https://tabelog.com/osaka/A2701/A270406/27117529/',
          what: 'A butcher on the Hirao shopping street selling the pork cuts Okinawan cooking needs, like pig\'s feet and three-layer pork.' }
      ]
    },
    {
      id: 'osa_sakuranomiya', region: R, name: 'Okawa River, Sakuranomiya & the Japan Mint', ja: '大川・桜之宮と造幣局', gq: '造幣局 大阪', area: 'Tenmabashi', local: true,
      cats: ['nature', 'culture'], lat: 34.6952, lng: 135.5210, dur: 90, time: 'any', cost: 'Free',
      early: true, who: ['couple', 'budget', 'easy'], photo: PH.sakuranomiya,
      hours: 'Riverbanks always open',
      history: 'The Okawa, the old main stream of the Yodo River, runs through the middle of Osaka. Its east bank is home to the Japan Mint, founded in 1871 as the start of Japan\'s modern coinage; next to it, Senpukan (1871) is one of Osaka\'s oldest Western-style buildings. The riverside park from Sakuranomiya to Tenmabashi is lined with cherry trees.',
      highlights: ['Several kilometers of cherry-lined riverbank', 'The Japan Mint\'s spring 「Torinuke」 cherry walk', 'Senpukan, the Mint\'s 1871 reception hall', 'Rowing crews and river cruises'],
      tip: 'Walk from Tenmabashi upstream to Sakuranomiya — flat and easy, with benches all along.',
      insider: 'For about a week in mid-April, the Mint opens a 560 m path through its grounds lined with late-blooming cherries of many rare varieties — the 「Sakura no Torinuke」, a tradition since 1883. Because these are late bloomers, they flower after the ordinary cherries have finished, so it is a second chance if you missed the peak. Outside that week, locals use the riverside as a running and rowing course; early morning has the best light on the water.',
      season: 'Early April: cherry blossoms along the river; mid-April: Japan Mint Sakura no Torinuke (dates and entry rules announced each year).'
    },
    {
      id: 'osa_sakai', region: R, name: 'Sakai: Knives, Tea and Giant Tombs', ja: '堺（包丁・利休・古墳）', gq: '宿院', area: 'Sakai', local: true,
      cats: ['culture', 'food'], lat: 34.5764, lng: 135.4719, dur: 240, time: 'any', cost: '¥',
      who: ['solo', 'couple'], photo: PH.sakai,
      hours: 'Shops and museums roughly 9:00–17:00',
      history: 'Sakai was a rich self-governing port in the 15th–16th centuries, trading with China and Europe; the tea master Sen no Rikyu was born here. Its blacksmiths made guns and tobacco knives, then kitchen knives — Sakai knives are still a favorite of professional chefs. Inland lies the Mozu kofun group, including Daisen Kofun, Japan\'s largest keyhole-shaped burial mound, part of a UNESCO World Heritage site since 2019.',
      highlights: ['Knife workshops and shops in the old town', 'Sakai Rishonomori, museum of Sen no Rikyu and the poet Yosano Akiko', 'Daisen Kofun and the Mozu tomb group', 'The free observation lobby on top of Sakai City Hall'],
      tip: 'Ride the Hankai tram from Tennoji or Ebisucho to Shukuin for the old town. For the tombs, go to JR Mozu station.',
      insider: 'The tombs are so big that you can\'t see their keyhole shape from the ground — it just looks like a forest behind a moat. Go up to the free 21st-floor observation lobby of Sakai City Hall (near Sakai-higashi station) to understand the scale. In the old town, Chikuma and Kanbukuro are two shops Sakai people have eaten at for generations.',
      shops: [
        { name: 'Kanbukuro', ja: 'かん袋', kind: 'sweets', price: '¥', url: 'https://tabelog.com/osaka/A2705/A270501/27001078/',
          what: 'A sweet shop said to date back to the end of the Kamakura period, serving kurumi-mochi — mochi wrapped in a green soybean paste. Try it with shaved ice in summer.' },
        { name: 'Chikuma', ja: 'ちく満', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2705/A270501/27003013/',
          what: 'A historic soba house near Shukuin serving steamed soba in a wooden box, dipped in hot sauce with a raw egg.' }
      ]
    },
    {
      id: 'osa_ikeda', region: R, name: 'Cupnoodles Museum Osaka Ikeda', ja: 'カップヌードルミュージアム 大阪池田', gq: 'カップヌードルミュージアム 大阪池田', area: 'Ikeda', local: true,
      cats: ['experience', 'pop'], lat: 34.8181, lng: 135.4267, dur: 90, time: 'any', cost: 'Free',
      yearEnd: true, rain: true, who: ['kids', 'budget', 'easy'], photo: PH.ikeda,
      hours: '9:30–16:30 (last entry 15:30) · check closed days on the official calendar',
      history: 'In 1958, in a small shed behind his house in Ikeda, Momofuku Ando invented Chicken Ramen, the world\'s first instant noodles; Cup Noodle followed in 1971. This museum, near the site, tells the story and shows a recreation of the shed.',
      highlights: ['A recreation of the backyard shed where instant noodles were born', 'A wall of instant noodle packages through the decades', 'My Cup Noodles Factory: design your own cup and choose the soup and toppings'],
      tip: 'Admission is free; the make-your-own Cup Noodles workshop has a small fee. 5 minutes\' walk from Hankyu Ikeda station.',
      insider: 'The Osaka museum is the original (the bigger one is in Yokohama) and much less crowded. Ikeda is a pleasant old town: after the museum, walk to the Ikeda shopping streets and have sasa udon, a local favorite, at Azuma.',
      shops: [
        { name: 'Azuma', ja: '吾妻', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2706/A270603/27005032/',
          what: 'An old udon house in Ikeda, known for 「sasa udon」 with finely sliced fried tofu and green onion.' }
      ]
    },
    {
      id: 'osa_kishiwada', region: R, name: 'Kishiwada Danjiri Kaikan', ja: '岸和田だんじり会館', gq: '岸和田だんじり会館', area: 'Kishiwada', local: true,
      cats: ['culture', 'experience'], lat: 34.4591, lng: 135.3683, dur: 120, time: 'any', cost: '¥',
      closed: [1], yearEnd: true, rain: true, who: ['kids', 'solo'], photo: PH.kishiwada,
      hours: '10:00–17:00 (entry until 16:00) · closed Mondays (open on holidays), Dec 29–Jan 3',
      history: 'The Kishiwada Danjiri Matsuri, held since 1703, is famous for teams pulling huge carved wooden floats (danjiri) through the streets at full speed and swinging them around corners. The museum near Kishiwada Castle shows real danjiri, carvings and festival films.',
      highlights: ['Full-size danjiri floats and their detailed wood carvings', 'Big-screen festival footage', 'Kishiwada Castle a few minutes away'],
      tip: 'Nankai trains from Namba to Kishiwada or Takojizo station take about 30 minutes.',
      insider: 'Look closely at the carvings on the floats: they show scenes from famous battles and stories, and each town competes to have the finest woodwork. Locals plan their whole year around the festival in mid-September; if you go then, stand well back at the corners — the floats turn at running speed.',
      season: 'Mid-September: the main Danjiri Matsuri (check yearly dates).',
      shops: [
        { name: 'Torimi', ja: '鳥美', kind: 'food', price: '¥', url: 'https://tabelog.com/osaka/A2705/A270502/27017821/',
          what: 'A local spot for kashimin-yaki, Kishiwada\'s own okonomiyaki made with chicken and beef fat (kashiwa + minchi). Closed Tuesdays.' },
        { name: 'Kishiwada Fugetsudo', ja: '岸和田 風月堂', kind: 'sweets', price: '¥', url: 'https://tabelog.com/osaka/A2705/A270502/27041090/',
          what: 'A long-established Japanese sweet shop on the old Kishu-kaido road near the castle.' }
      ]
    },
    {
      id: 'osa_hankai', region: R, name: 'Hankai Tram & Tezukayama', ja: '阪堺電車と帝塚山', gq: '帝塚山古墳', area: 'Sumiyoshi', local: true,
      cats: ['experience', 'culture'], lat: 34.6213, lng: 135.4968, dur: 90, time: 'any', cost: '¥',
      who: ['solo', 'budget', 'kids'], photo: PH.hankai,
      hours: 'Trams run from early morning to late evening',
      history: 'The Hankai tramway is the last streetcar line in Osaka, running from Tennoji Ekimae and Ebisucho south to Sakai. Some of its cars date back to the 1920s and still run in regular service. Along the way, Tezukayama is an old upscale residential area with a 5th-century burial mound in the middle of the houses.',
      highlights: ['Old cars rattling down the middle of the street', 'Tezukayama Kofun among quiet residential lanes', 'Easy link between Tennoji, Sumiyoshi Taisha and Sakai'],
      tip: 'Pay a flat fare when you get off. Combine with Sumiyoshi Taisha, a few stops south.',
      insider: 'Watch for the Mo 161 type, built from 1928 and the oldest trams still in service in Japan. Today they run mostly as charters and on special runs such as Golden Week — rail fans check the announcements to catch one. Get off at Tezukayama 3-chome and walk to the kofun: a 5th-century tomb surrounded by some of Osaka\'s most elegant old houses.',
      shops: [
        { name: 'Fukujudo Hidenobu Tezukayama Honten', ja: '福壽堂秀信 帝塚山本店', kind: 'sweets', price: '¥', url: 'https://www.fukujudo-hidenobu.co.jp/',
          what: 'A Japanese confectioner founded in 1948 with its main shop in Tezukayama; its sweet named 「Tezukayama」 is a local gift.' }
      ]
    },
    {
      id: 'osa_konjakukan', region: R, name: 'Osaka Museum of Housing and Living', ja: '大阪くらしの今昔館', gq: '大阪くらしの今昔館', area: 'Tenma', local: true,
      cats: ['culture', 'experience'], lat: 34.7105, lng: 135.5114, dur: 90, time: 'any', cost: '¥',
      closed: [2], yearEnd: true, shut: ['2026-09-01/2027-01-05'], rain: true, who: ['kids', 'couple', 'easy'], photo: PH.konjakukan,
      hours: '10:00–17:00 (last entry 16:30) · closed Tuesdays · closed for renovation Sep 1, 2026 – Jan 5, 2027',
      history: 'A museum on the upper floors of a building above Tenjinbashisuji 6-chome station. Its 9th floor is a full-size recreation of an Osaka street in the late Edo period, with shops and houses you can walk into; the 8th floor shows Osaka homes from the Meiji to the Showa eras in models.',
      highlights: ['A life-size Edo-period Osaka street indoors', 'Light changing from morning to night in the street', 'Models of Meiji–Showa Osaka neighborhoods'],
      tip: 'Reopens January 6, 2027 after renovation. Go straight from the station exit; the museum is in the same building.',
      insider: 'The best view is from the top floor entrance, looking down on the roofs of the Edo street before you go in — notice the fire watchtower and the narrow, deep merchant houses, the typical Osaka shape. Combine it with Tenjinbashi-suji: this museum is at the north end of Japan\'s longest shopping street.',
      shops: [
        { name: 'Harukoma', ja: '春駒', kind: 'food', price: '¥¥', url: 'https://tabelog.com/osaka/A2701/A270103/27002205/',
          what: 'A busy, good-value sushi counter on Tenjinbashi-suji where locals line up for generous nigiri.' }
      ]
    }
  );

  window.PLANS.push(
    { id: 'osa_classic', region: R, icon: '🏯', tags: ['culture', 'food', 'night'], start: 9, stops: ['osa_castle', 'osa_kuromon', 'osa_doguya', 'osa_hozenji', 'osa_dotonbori'] },
    { id: 'osa_south', region: R, icon: '🚋', tags: ['temple', 'culture', 'food'], start: 9, stops: ['osa_sumiyoshi', 'osa_hankai', 'osa_shitennoji', 'osa_shinsekai', 'osa_harukas'] },
    { id: 'osa_kita', region: R, icon: '🏛️', tags: ['culture', 'view'], start: 10, stops: ['osa_tenjin', 'osa_sakuranomiya', 'osa_kitahama', 'osa_nakanoshima', 'osa_skybldg'] },
    { id: 'osa_hidden', region: R, icon: '🏮', tags: ['culture', 'food', 'night'], start: 10, stops: ['osa_karahori', 'osa_tsuruhashi', 'osa_nakazakicho', 'osa_tenma'] },
    { id: 'osa_kidsNorth', region: R, group: 'who', who: 'kids', icon: '🍜', tags: ['experience', 'pop'], start: 9, stops: ['osa_ikeda', 'osa_expo'] },
    { id: 'osa_kidsBay', region: R, group: 'who', who: 'kids', icon: '🦈', tags: ['nature', 'view'], start: 10, stops: ['osa_kaiyukan', 'osa_shinsekai', 'osa_harukas'] },
    { id: 'osa_couple', region: R, group: 'who', who: 'couple', icon: '🌹', tags: ['view', 'culture'], start: 13, stops: ['osa_kitahama', 'osa_nakanoshima', 'osa_fukushima', 'osa_skybldg'] },
    { id: 'osa_rain', region: R, group: 'rain', icon: '☔', tags: ['culture', 'food'], start: 10, stops: ['osa_konjakukan', 'osa_tenjin', 'osa_doguya', 'osa_kuromon'] },
    { id: 'osa_night', region: R, group: 'night', icon: '🌃', tags: ['night', 'food'], start: 18, stops: ['osa_hozenji', 'osa_dotonbori', 'osa_shinsekai'] },
    { id: 'osa_story', region: R, group: 'story', icon: '📜', tags: ['culture', 'temple'], start: 9, stops: ['osa_shitennoji', 'osa_castle', 'osa_kitahama', 'osa_nakanoshima'] },
    { id: 'osa_amMarket', region: R, group: 'morning', icon: '🐟', tags: ['food'], start: 8, stops: ['osa_kuromon'] },
    { id: 'osa_amSumiyoshi', region: R, group: 'morning', icon: '⛩️', tags: ['temple'], start: 7, stops: ['osa_sumiyoshi', 'osa_hankai'] }
  );

  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  for (const l of ['en', 'ja']) for (const k of ['spots', 'plans', 'areas']) window.REGION_TEXT[l][k] = window.REGION_TEXT[l][k] || {};

  Object.assign(window.REGION_TEXT.en.plans, {
    osa_classic: { title: 'Classic Osaka: castle to neon', desc: 'Osaka Castle in the morning, Kuromon Market for lunch, the kitchen-tool street, then Hozen-ji and Dotonbori after dark.' },
    osa_south: { title: 'Old south Osaka by tram', desc: 'Sumiyoshi Taisha early, the Hankai tram north, Japan\'s oldest official temple, kushikatsu in Shinsekai and the night view from Harukas.' },
    osa_kita: { title: 'Rivers and modern Osaka', desc: 'Tenmangu and the long shopping street, the cherry-lined Okawa, Kitahama\'s 1920s buildings and Nakanoshima, ending at the Floating Garden.' },
    osa_hidden: { title: 'Local Osaka: back streets and markets', desc: 'The sloping old shopping street of Karahori, Tsuruhashi\'s market and Korea Town, Nakazakicho\'s row-house cafés and a bar crawl in Tenma.' },
    osa_kidsNorth: { title: 'Kids: make your own Cup Noodles', desc: 'Design a Cup Noodle in Ikeda, then run around Expo \'70 Park and meet the Tower of the Sun (closed Wednesdays).' },
    osa_kidsBay: { title: 'Kids: whale sharks and towers', desc: 'Kaiyukan Aquarium, the free ferry and Tempozan, then Tsutenkaku\'s Billiken and the view from Harukas.' },
    osa_couple: { title: 'Couples: riverside afternoon to night view', desc: 'Tea on a Kitahama river terrace, a stroll across Nakanoshima, dinner in Fukushima and the night view from the Floating Garden.' },
    osa_rain: { title: 'Rainy day under the arcades', desc: 'An Edo street indoors, Japan\'s longest covered shopping street, the kitchen-tool arcade and a covered market.' },
    osa_night: { title: 'Minami after dark', desc: 'The lantern-lit Hozen-ji alley, Dotonbori\'s neon and the glow of Tsutenkaku over Shinsekai.' },
    osa_story: { title: 'History trail: 1,400 years of Osaka', desc: 'From the 593 temple of Prince Shotoku, through Hideyoshi\'s castle and the merchants of Kitahama, to the civic pride of 「Great Osaka」 on Nakanoshima.' },
    osa_amMarket: { title: 'Morning at Kuromon Market', desc: 'See the market while chefs still shop, and have seafood for breakfast.' },
    osa_amSumiyoshi: { title: 'Early shrine and tram', desc: 'The quiet Sumiyoshi Taisha at opening time, then a ride on Osaka\'s last streetcar.' }
  });
  Object.assign(window.REGION_TEXT.ja.plans, {
    osa_classic: { title: '大阪の王道：お城からネオンまで', desc: '朝は大阪城、昼は黒門市場、道具屋筋をのぞいて、暗くなったら法善寺と道頓堀へ。' },
    osa_south: { title: 'チンチン電車でめぐる南大阪', desc: '朝の住吉大社から阪堺電車で北へ。四天王寺、新世界の串カツ、ハルカスの夜景で締めます。' },
    osa_kita: { title: '川と近代の大阪', desc: '天満宮と天神橋筋、桜の大川、北浜の近代建築、中之島を歩き、空中庭園で終わる一日です。' },
    osa_hidden: { title: '地元目線の大阪：路地と市場', desc: '坂の商店街・空堀、鶴橋の市場とコリアタウン、中崎町の長屋カフェ、夜は天満ではしご酒。' },
    osa_kidsNorth: { title: '子ども連れ：カップヌードルを作ろう', desc: '池田でマイカップヌードルを作り、万博記念公園で太陽の塔に会います（水曜休み）。' },
    osa_kidsBay: { title: '子ども連れ：ジンベエザメとタワー', desc: '海遊館と無料の渡船・天保山、そのあと通天閣のビリケンさんとハルカスの眺めへ。' },
    osa_couple: { title: 'ふたりで：川辺の午後から夜景まで', desc: '北浜の川床テラスでお茶、中之島を散歩、福島で夕食、最後は空中庭園の夜景。' },
    osa_rain: { title: '雨の日はアーケードで', desc: '屋内の江戸の町並み、日本一長い商店街、道具屋筋、屋根つきの黒門市場をつなぎます。' },
    osa_night: { title: '夜のミナミ', desc: '提灯の灯る法善寺横丁、道頓堀のネオン、通天閣の光る新世界。' },
    osa_story: { title: '歴史をたどる：大阪1400年', desc: '聖徳太子の四天王寺から、秀吉の大坂城、北浜の商人の町、「大大阪」の中之島まで。' },
    osa_amMarket: { title: '朝の黒門市場', desc: '料理人が仕入れに来る時間に市場を歩き、朝ごはんに海鮮を。' },
    osa_amSumiyoshi: { title: '朝の住吉さんと路面電車', desc: '開門直後の静かな住吉大社と、大阪に残る最後の路面電車。' }
  });
  Object.assign(window.REGION_TEXT.ja.areas, {
    'Osaka Castle': '大阪城', Namba: 'なんば', Nipponbashi: '日本橋', Shinsekai: '新世界', Tennoji: '天王寺', Sumiyoshi: '住吉',
    'Osaka Bay': 'ベイエリア', Umeda: '梅田', Nakanoshima: '中之島', Tenma: '天満', Suita: '吹田', Shinsaibashi: '心斎橋', Nara: '奈良',
    Tanimachi: '谷町', Tsuruhashi: '鶴橋', Fukushima: '福島', Kitahama: '北浜', Taisho: '大正', Tenmabashi: '天満橋', Sakai: '堺',
    Ikeda: '池田', Kishiwada: '岸和田'
  });

  Object.assign(window.REGION_TEXT.ja.spots, {
    osa_castle: { name: '大阪城', hours: '天守閣 9:00〜18:00（入館17:30まで・繁忙期は延長あり）・公園はいつでも',
      history: '1583年、石山本願寺の跡地に豊臣秀吉が築きはじめた城です。1615年の大坂夏の陣で落城し、徳川幕府は豊臣の城を埋めて、その上にさらに大きな城を築きました。いまの天守閣は1931年に市民の寄付で建てられた鉄筋コンクリートの復興天守です。',
      highlights: ['天守閣と豊臣時代の展示', '桜門の蛸石など、石垣の巨石', '豊臣石垣館：地中に埋まった豊臣時代の石垣をその場で見られる', '西の丸庭園と梅林'],
      tip: '谷町四丁目側の大手門から入ると、堀と門を江戸時代の順路どおりに見られます。天守閣は昼前が混むので、無料の石垣と堀は朝のうちに。',
      insider: '目に入る石垣・堀・大手門・千貫櫓は、ほぼすべて1620年代の徳川の仕事で、秀吉の城ではありません。秀吉の城はその下に眠っていて、2025年4月にできた「豊臣石垣館」では、地下で高さ約6mの自然石を積んだ豊臣の石垣を見られます（天守閣の入館券で入れます）。上の徳川の整った切石と見比べると、二つの城を一度に読めます。',
      season: '2月下旬〜3月：天守閣の東の梅林が見ごろ。4月上旬：西の丸庭園の桜。',
      shopNotes: ['公園の北東、京橋駅近くの名物立ち飲み。店主が目の前でマグロのほほ肉をバーナーで炙ります。開店後すぐ満席になり、営業は週に数日の午後だけ（日・月・木・祝休み）。'] },
    osa_dotonbori: { name: '道頓堀・グリコ看板', hours: '通りはいつでも・店はおよそ11:00〜23:00',
      history: '1600年代初めに掘られた運河で、開削者のひとり安井道頓は1615年に豊臣方として戦死し、その名が残りました。江戸時代には南岸に芝居小屋が並びました。グリコの看板は1935年に初代が掲げられ、いまのLED看板は6代目です。',
      highlights: ['戎橋から見るグリコのランナー', 'かに・ふぐ提灯などの巨大看板', '川沿いのとんぼりリバーウォーク', 'きつねうどん・たこ焼き・串カツが並ぶ'],
      tip: 'グリコの記念写真は、混む橋の上より戎橋下の川沿いの遊歩道から。夜は日本橋方向の東側が落ち着いています。',
      insider: '戎橋は昔から「ひっかけ橋」と呼ばれてきました。ナンパ待ちの人が集まったことからです。巨大看板のあいだに、柳の木の前の今井（うどん）や大黒（かやくご飯）など古い店が残っているので、ネオンの奥も見てください。朝の道頓堀は人が少なく、有名な川が実はとても細いことがよく分かります。',
      shopNotes: ['大阪の人がきつねうどんと言えばまず名前を挙げる店。昆布とかつおの澄んだ金色のだしに、やわらかい麺。ネオン街の中の静かな一軒です。', 'かやくご飯（大阪の炊き込みご飯）で知られる長く続く小さな食堂。素朴なおかずとみそ汁で。', 'らせん階段とシャンデリアの、昔ながらの大きな純喫茶。ホットケーキやサンドイッチで一服する地元の人が多い店です。'] },
    osa_hozenji: { name: '法善寺・法善寺横丁', hours: '境内はいつでも・横丁の店は主に夕方から',
      history: 'ミナミの真ん中にある浄土宗の小さなお寺です。不動明王像「水掛不動さん」は、参拝者に水をかけられ続けて全身が緑の苔に覆われています。となりの石畳の横丁は、織田作之助の小説『夫婦善哉』（1940年）の舞台です。',
      highlights: ['苔むした水掛不動に柄杓で水をかけてお参り', '小さな料理屋とバーが並ぶ2本の石畳の路地', '西は藤山寛美、東は三代目桂春団治の筆による横丁の看板', '夜の提灯'],
      tip: '道頓堀の人混みから1分なのに静かです。提灯の灯る暗くなってからがおすすめ。人が暮らし働く場所なので、声は小さめに。',
      insider: 'この横丁は一度消えかけました。2002年、となりの解体工事現場のガス爆発から火が出て多くが焼け、その後も火事に遭いました。建築のルールでは道幅を4mに広げなければなりませんでしたが、約30万人の署名が集まり、特例で約2.7mの幅のまま建て直されました。いま歩く石畳と低い木の店構えは、その地元の踏ん張りの結果です。',
      shopNotes: ['白玉入りのぜんざいが、1人前でも必ず2杯に分けて出てくる店。小説の題名になった店です。', '横丁の小さなカウンターで食べるかつ丼。手早く満腹になる大阪の普段の味です。'] },
    osa_kuromon: { name: '黒門市場', hours: '店はおよそ9:00〜18:00（早く閉まる店も多い）',
      history: '江戸時代後期から大阪の食を支えてきた屋根つきの市場で、「大阪の台所」と呼ばれます。名前は、近くにあった圓明寺の黒い山門から。ミナミの料理人が仕入れに来る市場で、冬のふぐは特に有名です。',
      highlights: ['その場で食べられる魚・かに・うに', '果物屋・漬物・乾物', '冬のふぐの店先'],
      tip: '料理人がまだ仕入れている9〜10時ごろが新鮮でおすすめ。食べ歩きはせず、店の中やイートインで。',
      insider: '表通りの店はいまは観光客向けの串や海鮮丼が中心ですが、市場の本来の仕事はいまも料理店への卸です。日本語だけの値札、料理店向けに積まれた箱、冬のふぐを探してみてください。一本南の静かな通りでは、朝の配達と夕方前に下りるシャッターという昔のリズムが続いています。',
      season: '冬（11〜2月）はふぐとかにの季節。12月下旬は正月用の買い物で地元の人がどっと来ます。',
      shopNotes: ['大阪中央卸売市場の仲卸が始まりの大きな鮮魚店。イートインで刺身や海鮮丼を食べられます。', 'マグロ専門店。赤身から大トロまで、部位ごとの丼や握りを。'] },
    osa_shinsekai: { name: '新世界・通天閣', hours: '通りはいつでも・通天閣展望台は昼から夜',
      history: '新世界は1912年に生まれた娯楽街で、南半分はニューヨークの遊園地ルナパーク、北半分はパリを手本にし、中心に初代通天閣が建ちました。初代は1943年に解体され、いまの高さ108mの通天閣は1956年に再建されたもの。庶民の大阪の象徴です。',
      highlights: ['通天閣と展望台の幸運の神様ビリケンさん', 'どこでも串カツ', '古い店が並ぶ細い路地ジャンジャン横丁', '夜のネオン'],
      tip: '串カツのルールはソースの「二度づけ禁止」。足りないときは無料のキャベツですくいます。',
      insider: '通天閣の足元で上を見上げてください。天井に色あざやかな絵があり、多くの人が気づかず通り過ぎます。街路は今も1912年の設計のまま、塔から放射状にのびる小さなパリの形です。地元の顔を見るなら午後のジャンジャン横丁へ。将棋クラブで年配の人が指し、串カツのカウンターは常連でいっぱいです。',
      shopNotes: ['ジャンジャン横丁で地元の人が並ぶ串カツの店。カリッとした串と、牛すじの味噌煮「どて焼き」を。木曜休み。', 'ビーフカツサンドで有名な老舗の洋食店。大阪の人の手みやげの定番です。', 'ジャンジャン横丁のレトロな喫茶店。大阪の人が育ったバナナと果物の「ミックスジュース」で知られます。'] },
    osa_harukas: { name: 'あべのハルカス（ハルカス300）', hours: '展望台ハルカス300 9:00〜22:00（最終入場21:30）',
      history: '2014年、近鉄大阪阿部野橋駅の上に開業した高さ300mのビルで、開業時は日本一の高さでした。最上部の58〜60階が全面ガラス張りの展望台「ハルカス300」です。',
      highlights: ['58〜60階の360°の眺め：大阪湾、生駒山、晴れた日は京都まで', '58階の吹き抜けの屋外広場', '夕景と夜景'],
      tip: '日没の30分ほど前に上がると、昼と夜の両方を見られます。',
      insider: '入場券がなくても眺めは楽しめます。展望台のチケット売り場がある16階には無料で入れる庭園があり、街を見渡せます。上からは南西を見てください。阪堺電車のまっすぐな線路や、古墳の大きな緑の塊がわかり、昔の大阪の地図を上から見ているようです。',
      shopNotes: ['阿倍野で愛されてきた老舗の酒場で、いまは近くの「ヴィアあべのウォーク」に移っています。銅の燗付け器で温めた酒と、季節の小皿を。'] },
    osa_shitennoji: { name: '四天王寺', hours: '境内はいつでも・中心伽藍と庭園 8:30〜16:30（10〜3月は16:00まで）',
      history: '593年に聖徳太子が建てた、日本で最も古い仏教寺院のひとつです。中門・五重塔・金堂・講堂が一直線に並ぶ配置は「四天王寺式伽藍配置」と呼ばれます。何度も焼けては建て直され、いまの建物は戦後に元の形で再建されたコンクリート造です。',
      highlights: ['一直線に並ぶ五重塔と金堂', '西門の石の鳥居', '極楽浄土の庭', '毎月21日・22日の縁日'],
      tip: '毎月21日（大師会）・22日（太子会）は境内に骨董や古着、屋台が並びます。',
      insider: '春と秋のお彼岸に西門の石鳥居に立つと、夕日が鳥居の真ん中に沈みます。平安時代から人々はここで夕日を見て西方の極楽浄土を思い、西の坂が「夕陽丘」と呼ばれるのはそのためです。ふだんの日も、中心伽藍の外の境内は無料で、犬の散歩の人や、鐘楼で先祖を供養する地元の人の姿が見られます。',
      season: 'お彼岸（春分・秋分のころ）：西門の鳥居に沈む夕日。',
      shopNotes: ['大阪のあんこの老舗・茜丸の寺に近い店。自家製あんのどら焼きなどを。', '西門のすぐ前にある小さな和カフェ。お参りのあとに温かいわらび餅とお茶を。'] },
    osa_sumiyoshi: { name: '住吉大社', hours: '6:00〜17:00（10〜3月は6:30から・外周の門は16:00まで）',
      history: '全国の住吉神社の総本社で、海の神・航海の安全の神をまつります。1810年に建て直された4棟の本殿は国宝で、仏教の影響を受ける前の古い神社建築の形「住吉造」です。昔は海が門前近くまで来ていました。',
      highlights: ['急な赤い反橋（太鼓橋）', '住吉造の4棟の本殿', '商人や廻船問屋が奉納した石灯籠の列'],
      tip: '天王寺や恵美須町から阪堺電車に乗ると、神社の目の前に着きます。',
      insider: '本殿の奥の「五所御前」という小さな囲いの中で、「五」「大」「力」と書かれた小石を3つ探す人がいます。お守りにして、願いがかなったら新しい石3つを添えて返すならわしです。石灯籠に刻まれた名前も見てください。全国の江戸時代の商人の仲間の名で、海の商いが大阪を豊かにした記録です。',
      season: 'お正月：西日本有数の初詣の人出。',
      shopNotes: ['1952年創業の、神社そばの和菓子屋。名物はどら焼きで、正月は参拝の人が袋でまとめ買いします。', '1950年創業の岩おこしの店。大阪のザクザクした米と生姜のお菓子で、大阪を知る人への手みやげに。'] },
    osa_kaiyukan: { name: '海遊館・天保山', hours: 'およそ10:00〜20:00が多い（日によって変わるのでカレンダーを確認）',
      history: '1990年開館の世界最大級の水族館で、テーマは太平洋を囲む「環太平洋火山帯」。中央の巨大な「太平洋」水槽のまわりをらせん状に下りながら見て回り、ジンベエザメが泳ぎます。となりの天保山は、天保年間（1830年代）の川ざらえの土でできた高さ4.53mの山です。',
      highlights: ['「太平洋」水槽のジンベエザメ', '森から深海へ下りるらせんの順路', 'となりの天保山大観覧車'],
      tip: '日時指定券をネットで買っておきましょう。17時以降は大水槽の照明が暗く青くなり、空いてきます。',
      insider: '5分の小さな冒険なら、天保山の乗り場から市営の無料の渡船で川を渡り、桜島（USJ側）へ。住民の毎日の足として今も動いています。公園にある「天保山」の山頂の標識も探してみてください。日本有数の低い山の登山は1分ほどです。',
      shopNotes: ['大阪港駅の近く、水族館から歩ける地元のうどん屋。港で働く人に人気です。'] },
    osa_usj: { name: 'ユニバーサル・スタジオ・ジャパン', hours: '日によって変わるので公式カレンダーを確認',
      history: '2001年、大阪湾の工場跡地に開業。2014年にハリー・ポッターのエリア、2021年にスーパー・ニンテンドー・ワールドができました。',
      highlights: ['スーパー・ニンテンドー・ワールド', 'ウィザーディング・ワールド・オブ・ハリー・ポッター', '季節のショーと夜のパレード'],
      tip: 'チケットは事前にネットで。ニンテンドー・ワールドは入場整理券（エリア入場確約券）が必要な日もあります。混む日はエクスプレス・パスが売り切れます。',
      insider: '大阪の人にとってUSJは仮装パーティーのような場所で、友だちとおそろいの服で来る人がたくさんいます。シティウォークの店にはそのための服も売っています。開園時刻より早めに着くのがおすすめ。案内より早くゲートが開くことがよくあります。' },
    osa_skybldg: { name: '梅田スカイビル 空中庭園', hours: '展望台 9:30〜22:30（最終入場22:00）',
      history: '建築家・原広司の設計で1993年に完成した高さ173mのビル。2棟のタワーを最上部の「空中庭園」がつないでいます。最上部は地上で組み立ててから吊り上げて据え付けました。',
      highlights: ['屋上の屋外展望回廊', '2棟の間を渡るガラスのエスカレーター', '地下の昭和レトロな食堂街「滝見小路」'],
      tip: '暗くなってからが夜景と光る床でおすすめ。大阪・梅田駅から地下道を通って徒歩10〜15分です。',
      insider: '上る前に地下1階の滝見小路で食事を。昭和の町並みを再現した通りに、お好み焼きやかつ丼の店が並び、近くの会社員のお昼の場所です。ビルの裏の地上には小川の流れる「新・里山」という小さな森があり、ほとんど人が来ない静かな場所です。',
      shopNotes: ['梅田で長く愛されるお好み焼き店の、滝見小路の店。ふわっとしたお好み焼きと、麺入りのモダン焼きを。', '高架下の新梅田食道街の立ち飲み串カツ。トレーから串を取ってカウンターで食べ、串の本数で会計します。'] },
    osa_nakanoshima: { name: '中之島（中央公会堂・図書館）', hours: '島と公園はいつでも・中央公会堂 9:30〜21:30（第4火曜休み・祝日なら翌平日、12/28〜1/4休み）',
      history: '二つの川にはさまれた細長い島で、江戸時代は諸藩の蔵屋敷が並び、米を売りさばく場所でした。20世紀には大阪の市民の中心になり、1904年に住友家の寄付で府立中之島図書館が、1918年に株の仲買人・岩本栄之助の100万円の寄付で赤れんがの中央公会堂ができました。',
      highlights: ['赤れんがと銅のドームの中央公会堂', 'ドームのある中之島図書館', '川沿いの中之島バラ園', '中之島美術館（2022年）と東洋陶磁美術館'],
      tip: '東（難波橋）から西へ島を歩き、最後に美術館へ。バラ園は無料です。',
      insider: '岩本栄之助は公会堂の完成を見ていません。相場で大損をして1916年、完成の2年前に自ら命を絶ちましたが、寄付を取り戻すことは拒みました。公会堂の地下のレストランはだれでも入れるので、見学ツアーなしで建物の中に入れます。図書館はドームの下の部屋が今も公共図書館として使われています。',
      season: '5月と10月：中之島バラ園。12月：川沿いのイルミネーション「大阪・光の饗宴」の中之島会場（OSAKA光のルネサンス）。',
      shopNotes: ['1918年の中央公会堂の地下にあるレストラン。建物の中に座れるいちばん手軽な方法です。', '大阪のスパイスカレーを代表する店の中之島店。スパイスと野菜たっぷりの日替わりカレー。'] },
    osa_tenjin: { name: '大阪天満宮・天神橋筋商店街', hours: '境内は朝から夕方・商店街の店はおよそ10:00〜20:00',
      history: '大阪天満宮は949年、のちに学問の神様とされる菅原道真をまつって創建されました。毎年7月24・25日の天神祭は日本三大祭のひとつで、船渡御と花火があります。北にのびる天神橋筋商店街は約2.6kmの屋根つきの商店街で、天満宮の門前の市から育ちました。',
      highlights: ['本殿と梅の木', '雨の日にうれしい長いアーケード', 'コロッケ、寿司、立ち飲みが続く道'],
      tip: '天満宮から北へ歩きましょう。天満駅がほぼ中間、天神橋筋六丁目が北の端です。',
      insider: 'この商店街が日本一長いのは天満宮のおかげです。参道として育った通りで、地元の人は今もこのあたりを「天神さん」と呼びます。となりの天満天神繁昌亭は、商店街も力を合わせて2006年にできた落語の定席で、ほぼ毎日寄席があります。',
      season: '7月24・25日：天神祭（25日夜に船渡御と花火）。2〜3月：梅。',
      shopNotes: ['揚げたてのコロッケに毎日行列ができる小さなお店。熱いうちに食べるなら、通りの端によけてから。', '天満宮近くの酒屋の立ち飲み（角打ち）。店の酒をそのままグラスで一杯飲めます。'] },
    osa_expo: { name: '万博記念公園・太陽の塔', hours: '公園 9:30〜17:00（入園16:30まで）・水曜休み（祝日なら翌日。4/1〜5/2と10〜11月は無休）・太陽の塔の内部は予約制 10:00〜17:00',
      history: '1970年の大阪万博の会場跡で、万博には約6400万人が訪れ、戦後日本の成長を示しました。パビリオンはほぼすべて撤去されましたが、岡本太郎の太陽の塔は残され、2025年に国の重要文化財になりました。',
      highlights: ['三つの顔（過去・現在・未来）をもつ太陽の塔', '塔の内部：単細胞から人類までの「生命の樹」', '日本庭園と自然文化園の森', '園内の国立民族学博物館（みんぱく）'],
      tip: '塔の内部はネットで事前予約を。大阪モノレール「万博記念公園」駅から。',
      insider: '塔の裏側に回ってください。正面からは見えない3つ目の顔「黒い太陽」があります。1970年に地下にあった4つ目の顔「地底の太陽」は万博後に行方不明になり、いまは復元されたものが塔の中にあります。同じ公園の国立民族学博物館は日本屈指の博物館なのに、いつも空いています。',
      season: '春：園内一面の桜。秋：日本庭園の紅葉。' },
    osa_doguya: { name: '千日前道具屋筋商店街', hours: '店はおよそ10:00〜18:00',
      history: '包丁、鍋、たこ焼き器、提灯、食品サンプル、看板など、飲食店の道具の店が並ぶ短いアーケードです。ミナミと千日前の食べ物屋を支えるために育ちました。',
      highlights: ['堺の包丁をはじめとする和包丁', '家でたこ焼きを焼くための鉄板とピック', '食品サンプル', '赤提灯やのれん'],
      tip: '包丁店では手入れの仕方を教えてくれ、名入れもできます。店内の撮影はひと声かけてから。',
      insider: '大阪のたこ焼き屋が道具をそろえるのがここです。重い鋳物のたこ焼き器は、みやげ物屋よりずっと安く、家のガスコンロで使えます。多くの店はまず業者向けの卸なので、観光ではなく仕事の時間で開け閉めします。',
      shopNotes: ['1953年創業の包丁専門店。プロ用から家庭用まで堺の包丁がずらりと並び、名入れや手入れの相談もできます。', '肉吸い（肉うどんのうどん抜き）発祥の店。二日酔いの芸人がそう頼んだのが始まりと言われます。地元の人は卵かけご飯と一緒に。'] },
    osa_amemura: { name: 'アメリカ村', hours: '店はおよそ11:00〜20:00',
      history: '1970年代、心斎橋の西の倉庫街にアメリカの古着やレコードの店ができ、「アメリカ村」と呼ばれるようになりました。古着、ストリートファッション、音楽、グラフィティなど大阪の若者文化の中心です。',
      highlights: ['待ち合わせの三角公園', '古着屋とレコード店', 'ストリートアートとビルの上の小さな自由の女神'],
      tip: '御堂筋から路地へ入り、そのまま西の南堀江へ。カフェや家具の店が並ぶ落ち着いた街です。',
      insider: '本当のアメ村は2階・3階にあります。いい古着屋やレコード店、中古の店の多くは細いビルの上の階で、通りには小さな看板しかありません。さらに数ブロック西の堀江・オレンジストリート（立花通り）は、地元の人が好む家具とデザインの店の通りです。',
      shopNotes: ['三角公園の前、アメ村とともに育ったたこ焼き屋。ソースとマヨネーズの定番を。'] },
    osa_nara: { name: '奈良公園・東大寺（日帰り）', hours: '大仏殿 7:30〜17:30（4〜10月）・8:00〜17:00（11〜3月）',
      history: '奈良は8世紀の日本の都でした。東大寺の大仏（高さ約15m）は752年に開眼し、それを納める大仏殿は1709年に再建された、世界最大級の木造建築です。奈良公園の鹿は神の使いとされ、保護されています。',
      highlights: ['大仏殿の大仏', '鹿せんべいで鹿にえさやり', '二月堂と奈良の町の眺め', '春日大社の灯籠'],
      tip: '大阪難波から近鉄で近鉄奈良まで約40分。8時までに着くと、団体客の前に大仏を見られます。',
      insider: '大仏殿の裏の石段を上がって二月堂へ。木の回廊は無料で朝早くから夜まで上がれ、大仏殿の屋根越しに町を見渡すいちばんの眺めです。地元の人は夕暮れに来ます。大仏殿の中には大仏の鼻の穴と同じ大きさといわれる穴のあいた柱があり、子どもがくぐって無病息災を願います。鹿はおじぎをしてからせんべいをもらうので、こちらもおじぎを。',
      season: '3月1〜14日：二月堂のお水取り（夜、回廊で大きな松明）。11月：紅葉。',
      shopNotes: ['高速の餅つきの実演で有名な店。あんこ入りのやわらかいよもぎ餅を。', '奈良公園近くの釜めしの店。小さな鉄釜で一つずつ直火で炊くので、少し待ちます。'] },
    osa_nakazakicho: { name: '中崎町', hours: 'カフェや店はおよそ11:00〜19:00・平日に1〜2日休む店が多い',
      history: '梅田から地下鉄で1駅。1945年の空襲の被害が比較的少なく、戦前の木造長屋の細い路地が残りました。2000年代から若い人たちが古い家をカフェ、ギャラリー、古着屋、小さな工房に変えてきました。',
      highlights: ['長屋の並ぶ路地', '木造の家のカフェ', '小さなギャラリー、古着、手作りの店'],
      tip: '地下鉄谷町線「中崎町」駅で降りて、西と北へ気ままに歩きましょう。月曜・火曜休みの店が多めです。',
      insider: 'ほとんどの路地の先に梅田の高層ビルが見えます。戦前と戦後の大阪がこれほどはっきり並んで見える場所はあまりありません。多くの家には今も人が住んでいて、路地の鉢植えや自転車はその家の前庭です。静かに歩き、窓越しの撮影はしないでください。',
      shopNotes: ['中崎町から始まった大阪の小さなカフェの店。ケーキと、懐かしい雰囲気の部屋で知られます。', '古い木造の家を使ったカフェとアートの場所。中崎町の長屋をクリエイターの町に変えた最初のころからの店です。'] },
    osa_karahori: { name: '空堀商店街・からほり', hours: '店はおよそ10:00〜19:00',
      history: '「空堀」は水のない堀のこと。このあたりは秀吉の大坂城の外堀の跡にあたります。戦災をまぬがれたため坂や石段、古い家が残り、長い屋根つきの商店街が今も毎日の買い物を支えています。',
      highlights: ['ゆるやかな坂の長いアーケード', '丘の上の石段と路地', '古い家を使ったカフェや店'],
      tip: '西の松屋町（坂の下）から東の谷町六丁目へ歩き、わき道の石段も上ってみましょう。',
      insider: '空堀は坂の町です。ここは上町台地のへりで、わき道の石段はその台地の縁。秀吉はこの地形を城の守りに使いました。魚屋、八百屋、昆布屋を探してみてください。ここは観光の通りではなく、今も町の市場です。',
      shopNotes: ['1903年創業の昆布屋。名店の料理店にも多く卸しています。大阪のだしの土台になる昆布や、だしパックを買えます。', 'スパイスカレーの店の本店。古い木造の家で、カレーは日替わりです。'] },
    osa_tsuruhashi: { name: '鶴橋・生野コリアタウン', hours: '市場 およそ9:00〜19:00・コリアタウンの店 およそ10:00〜18:00',
      history: '生野と鶴橋には、20世紀初めから日本有数の在日コリアンの町があります。朝鮮半島、特に済州島から多くの人が大阪に働きに来ました。戦後、鶴橋駅の横にできた闇市が、今も続く迷路のような市場になりました。',
      highlights: ['鶴橋駅横の細い市場の路地', '焼肉の店', '徒歩15分ほどのコリアタウン（御幸通）', 'キムチ、韓国のおかず、チマチョゴリの店'],
      tip: '電車を降りたとたん焼肉の煙のにおい。先に市場を歩き、そのあとコリアタウンへ歩いて軽食を。',
      insider: '駅の裏の市場は、商いごとに区画が分かれています。キムチや魚の一角と、結婚式や法事（チェサ）のための韓服や道具の一角。後者があることが、観光客向けの食べ物通りではなく、暮らしの市場である証拠です。コリアタウンは週末はK-POPファンでにぎわいますが、平日の朝なら店の人の日常が見られます。',
      shopNotes: ['鶴橋を焼肉の町として有名にした店のひとつ。本店は近くの新しい建物に移りました。', '生野で愛されるお好み焼き。具がたっぷりで分厚いのが特徴です。「オモニ」は韓国語でお母さん。'] },
    osa_tenma: { name: '天満の飲み屋街', hours: '多くは夕方から・朝から開く店もある',
      history: 'JR天満駅のまわり、天神橋筋と昔からの天満市場の一帯は、小さな居酒屋と立ち飲みがひしめく街です。市場で働く人と会社員が、安く肩を並べて飲んできました。',
      highlights: ['駅のまわりに何十軒もの立ち飲みと居酒屋', '安いアテとお酒', '駅の東の市場の通り'],
      tip: '1軒で1杯と1〜2品、それを2〜3軒はしごするのが地元流。現金のみの店もまだ多いです。',
      insider: '天満には朝から開く店もあり、夜勤明けの人が飲む「昼飲み」は流行ではなく昔からの習慣です。駅の東側（天満市場側）に安くて古い店が多く、西の扇町に向かう路地は新しく若い店が多い、という違いがあります。',
      shopNotes: ['駅から1分の昔ながらの安い居酒屋。小皿の品数が多く、キムチ天ぷらが地元の人気です。', '天満駅前の昭和レトロな立ち飲み。朝からビールと一品を楽しめます。'] },
    osa_fukushima: { name: '福島の飲食街', hours: '店は主に夕方から',
      history: 'JR環状線で大阪駅から西へ1駅。線路沿いとそのまわりに小さな飲食店が集まる静かな町で、梅田の人混みなしで食べ歩ける場所として、食べるのが好きな大阪の人に人気になりました。',
      highlights: ['線路沿いと路地の小さな店', 'おでん、焼き鳥、海鮮、小さなビストロ', '梅田から歩ける'],
      tip: '小さな店が多く19時には満席になりがち。早めに行くか予約を。梅田から歩いて15分ほどです。',
      insider: '福島は、大阪の人が「観光地じゃない、ええ店」を頼まれたときに連れて行く町です。行列が目印で、おでんの花くじらには夏でも人が並びます。JR福島、阪神福島、JR新福島の3つの駅が数分の範囲にあり、どこからでも歩けます。',
      shopNotes: ['行列で有名なおでんの店。澄んだやさしいだしと、やわらかい大根。行列が長ければ近くに支店もあります。'] },
    osa_kitahama: { name: '北浜・船場の近代建築', hours: '通りはいつでも・適塾 10:00〜16:00（月曜・祝日の翌日休み）',
      history: '船場と北浜は「天下の台所」と呼ばれた江戸時代の大阪の商いの中心でした。北浜には米や株の取引所があり、緒方洪庵の適塾（1838年）で福沢諭吉が学びました。1920〜30年代の「大大阪」の時代に企業が建てた美しいビルが、今も高層ビルの間に残っています。',
      highlights: ['江戸時代の塾の建物・適塾', '大阪取引所と五代友厚像', '1910〜30年代のビル：北浜レトロ、青山ビル、生駒ビルヂング', '土佐堀川沿いのテラス'],
      tip: '北浜駅から淀屋橋、船場へと歩くコースで。中之島を正面に見る川沿いのテラスでお茶を。',
      insider: '北浜のビルの川側を見てください。2000年代から多くの店が川の上に「北浜テラス」をせり出していて、中央公会堂を正面に、川の上でコーヒーを飲めます。適塾の中では「ヅーフ部屋」を探してみてください。蘭和辞書が置かれた部屋で、塾生がひっきりなしに押しかけ、夜中に灯が消えたことがなかったといいます。',
      shopNotes: ['1922年の元銀行の建物（新井ビル）に入る大阪の洋菓子店。米粉のケーキや和の素材の菓子で知られます。', '川沿いの1912年の小さなれんがの建物にある英国風のティールーム。スコーン、ケーキ、アフタヌーンティーを。'] },
    osa_taisho: { name: '大正区 リトル沖縄と渡船', hours: '商店街 およそ10:00〜19:00・渡船は早朝から夜まで',
      history: '1920年代から多くの沖縄の人が工場や造船所で働くために大正区へ移り住み、今も沖縄にルーツをもつ人が多く暮らしています。川と運河に囲まれた区で、人と自転車を乗せて川を渡る市営の無料の渡船が走っています。',
      highlights: ['沖縄の食材の店がある平尾の商店街（サンクス平尾）', '沖縄料理の店と民謡酒場', '川を渡る無料の市営渡船', '輪のような巨大な橋の眺め'],
      tip: 'JR大正駅から平尾方面へバスで。渡船は無料で数分。航路ごとに時刻表を確認しましょう。',
      insider: '大正区を知るには渡船に乗るのがいちばんです。川に囲まれた島のような区で、多くの住民にとって小さな船は毎日の通勤路です。船を通すために高く造られた千本松大橋のらせんの取り付け道路は地元の名物で、歩いて渡ると港が見渡せます。平尾の商店街では、豚足や沖縄の豚肉、島野菜を売る店を探してみてください。',
      shopNotes: ['平尾の商店街近くの沖縄料理店。三線を弾くステージがあり、店主は三線教室も開いています。', '平尾の商店街の精肉店。豚足や三枚肉など、沖縄料理に欠かせない豚肉がそろいます。'] },
    osa_sakuranomiya: { name: '大川・桜之宮と造幣局', hours: '川岸はいつでも',
      history: '大川は旧淀川の本流で、大阪の真ん中を流れます。東岸には1871年に近代の貨幣づくりの始まりとして造られた造幣局があり、となりの泉布観（1871年）は大阪で最も古い洋風建築のひとつです。桜宮から天満橋までの川沿いの公園は桜並木です。',
      highlights: ['何kmも続く川沿いの桜並木', '春の造幣局「桜の通り抜け」', '造幣局の1871年の迎賓館・泉布観', 'ボートの練習と川のクルーズ'],
      tip: '天満橋から上流の桜ノ宮へ歩くのがおすすめ。平らで歩きやすく、ベンチも続きます。',
      insider: '4月中旬の約1週間、造幣局は構内の約560mの通路を開き、珍しい品種の遅咲きの桜を見せます。1883年から続く「桜の通り抜け」です。遅咲きなので、ふつうの桜が散ったあとに咲き、見ごろを逃した人の二度目のチャンスになります。その時期以外は、地元の人のランニングとボートのコース。朝早くが川面の光がきれいです。',
      season: '4月上旬：川沿いの桜。4月中旬：造幣局の桜の通り抜け（日程と入場方法は毎年発表）。' },
    osa_sakai: { name: '堺（包丁・利休・古墳）', hours: '店や博物館はおよそ9:00〜17:00',
      history: '堺は15〜16世紀、中国やヨーロッパと交易した豊かな自治都市で、茶人・千利休が生まれた町です。鍛冶職人は鉄砲やたばこ包丁、そして料理包丁をつくり、堺の包丁は今もプロの料理人に愛されています。内陸には日本最大の前方後円墳・大仙古墳を含む百舌鳥古墳群があり、2019年に世界遺産になりました。',
      highlights: ['旧市街の包丁の工房と店', '千利休と与謝野晶子の記念館「さかい利晶の杜」', '大仙古墳と百舌鳥古墳群', '堺市役所最上階の無料展望ロビー'],
      tip: '旧市街へは天王寺か恵美須町から阪堺電車で「宿院」へ。古墳はJR「百舌鳥」駅から。',
      insider: '古墳は大きすぎて、地上からは鍵穴の形が見えず、堀の向こうの森にしか見えません。堺東駅近くの堺市役所21階の無料展望ロビーに上ると大きさが分かります。旧市街のちく満とかん袋は、堺の人が何代にもわたって通ってきた2軒です。',
      shopNotes: ['鎌倉時代末期の創業と伝わる店。青大豆の緑のあんで包んだ「くるみ餅」を。夏はかき氷をのせた氷くるみ餅も。', '宿院近くの老舗のそば屋。せいろで蒸したそばを、生卵を落とした熱いつゆにつけて食べます。'] },
    osa_ikeda: { name: 'カップヌードルミュージアム 大阪池田', hours: '9:30〜16:30（入館15:30まで）・休館日は公式カレンダーで確認',
      history: '1958年、池田の自宅の裏庭の小屋で、安藤百福が世界初のインスタントラーメン「チキンラーメン」を発明しました。カップヌードルは1971年。発明の地の近くにあるこのミュージアムは、その物語と小屋の再現を見せています。',
      highlights: ['インスタントラーメンが生まれた裏庭の小屋の再現', '歴代のパッケージが並ぶ壁', 'マイカップヌードルファクトリー：カップをデザインし、スープと具を選ぶ'],
      tip: '入館は無料、マイカップヌードル作りは少額の有料です。阪急池田駅から歩いて5分。',
      insider: '大阪池田がもとの館で（大きいのは横浜）、ずっと空いています。池田は古い町並みも気持ちよく、ミュージアムのあとは商店街を歩いて、吾妻で地元の名物「ささうどん」を。',
      shopNotes: ['池田の古いうどん屋。細く刻んだ油揚げとねぎの「ささうどん」で知られます。'] },
    osa_kishiwada: { name: '岸和田だんじり会館', hours: '10:00〜17:00（入館16:00まで）・月曜休み（祝日は開館）・12/29〜1/3休み',
      history: '1703年から続く岸和田だんじり祭は、大きな木彫りの山車（だんじり）を全速力で引き、角で一気に向きを変える「やりまわし」で有名です。岸和田城近くの会館で、本物のだんじりや彫り物、祭りの映像を見られます。',
      highlights: ['実物大のだんじりと細かな木彫り', '大画面の祭りの映像', '歩いてすぐの岸和田城'],
      tip: '南海でなんばから岸和田駅か蛸地蔵駅まで約30分。',
      insider: 'だんじりの彫り物をよく見てください。名高い合戦や物語の場面で、町ごとに彫りの見事さを競います。地元の人は9月中旬の祭りを中心に一年を過ごします。祭りに行くなら、角では十分に下がって。だんじりは走る速さで曲がります。',
      season: '9月中旬：だんじり祭本番（日程は毎年確認）。',
      shopNotes: ['岸和田のご当地お好み焼き「かしみん焼き」（かしわ＝鶏肉と、牛脂の「ミンチ」入り）の店。火曜休み。', '岸和田城近く、紀州街道沿いの老舗の和菓子屋。'] },
    osa_hankai: { name: '阪堺電車と帝塚山', hours: '電車は早朝から夜まで',
      history: '阪堺電車は大阪に残る最後の路面電車で、天王寺駅前と恵美須町から南の堺へ走ります。1920年代の車両の中には今も定期運行で走るものがあります。沿線の帝塚山は古くからの邸宅街で、住宅の間に5世紀の古墳があります。',
      highlights: ['道の真ん中をガタゴト走る古い車両', '静かな住宅街の帝塚山古墳', '天王寺・住吉大社・堺をつなぐ便利な線'],
      tip: '運賃は降りるときに均一料金を払います。数駅南の住吉大社とセットで。',
      insider: '1928年製の「モ161形」は国内で現役最古の電車です。今は主に貸切用で、ゴールデンウィークなどの臨時運行のときに乗れるので、鉄道ファンは案内を調べて乗りに行きます。「帝塚山三丁目」で降りて古墳へ。5世紀の古墳のまわりに、大阪でも指折りの品のある古い家々が並んでいます。',
      shopNotes: ['1948年創業、帝塚山に本店を置く和菓子屋。銘菓「帝塚山」は地元の手みやげです。'] },
    osa_konjakukan: { name: '大阪くらしの今昔館', hours: '10:00〜17:00（入館16:30まで）・火曜休み・2026年9月1日〜2027年1月5日は改修のため休館',
      history: '天神橋筋六丁目駅の上のビルにある博物館です。9階は江戸時代後期の大坂の町並みを実物大で再現し、店や家の中に入れます。8階は明治から昭和の大阪の住まいを模型で紹介しています。',
      highlights: ['屋内に実物大の江戸の大坂の町並み', '朝から夜へと変わる町並みの照明', '明治〜昭和の大阪の町の模型'],
      tip: '改修を終えて2027年1月6日から再開予定。駅の出口からそのまま同じビルに入れます。',
      insider: 'いちばんの眺めは最上階の入口から、入る前に江戸の町の屋根を見下ろすところ。火の見櫓と、間口が狭く奥に長い商家という大阪らしい形に注目を。日本一長い商店街・天神橋筋の北の端にあるので、商店街歩きとセットにできます。',
      shopNotes: ['天神橋筋で地元の人が並ぶ、お得な寿司のカウンター。大きめの握りが人気です。'] }
  });

  Object.assign(window.REGION_TEXT.en.areas, {});

  window.REGION_GUIDE = window.REGION_GUIDE || {};
  window.REGION_GUIDE[R] = {
    foods: [
      { id: 'osa_takoyaki', icon: '🐙', ja: 'たこ焼き', cost: 1, diet: { fish: 'y', wheat: 'y', veg: 'hard' }, where: ['osa_amemura', 'osa_dotonbori', 'osa_doguya'],
        en: { name: 'Takoyaki', short: 'Octopus balls, Osaka\'s street snack', what: 'Balls of runny dashi batter with a piece of octopus, turned with picks in a cast-iron pan and topped with sauce, mayonnaise, bonito flakes and aonori.', story: 'Takoyaki took shape in Osaka in the 1930s from earlier batter snacks. The shop Aizuya says it first put octopus in them in 1935.', locals: 'Many Osaka homes own a takoyaki pan, and 「tako-pa」 (takoyaki parties) are a normal way to spend an evening with friends.', tip: 'The inside is very hot. Break one open and wait, or bite carefully. Try one plain or with just salt or dashi to taste the batter.' },
        jp: { name: 'たこ焼き', short: '大阪の粉もんの代表', what: 'だしのきいたゆるい生地にたこを入れ、鉄板の上でピックで回して焼く丸い粉もん。ソース、マヨネーズ、かつお節、青のりで。', story: '1930年代、それまでの粉もんのおやつから大阪で形になりました。会津屋は1935年にたこを入れたのが始まりとしています。', locals: '大阪の家には「たこ焼き器」がある家が多く、「たこパ」は友だちと過ごすふつうの夜です。', tip: '中はとても熱いので、割って冷ましてから。ソースなし、塩やだしで食べると生地の味がよく分かります。' } },
      { id: 'osa_okonomiyaki', icon: '🥞', ja: 'お好み焼き', cost: 1, diet: { pork: 'm', fish: 'm', wheat: 'y', veg: 'ask' }, where: ['osa_skybldg', 'osa_tsuruhashi'],
        en: { name: 'Okonomiyaki', short: 'The savory pancake of 「whatever you like」', what: 'Batter mixed with cabbage and your choice of pork, squid or other ingredients, cooked on a hot plate and finished with sauce and mayonnaise. Modan-yaki adds fried noodles.', story: 'The name means 「cook what you like」. In Osaka the ingredients are mixed into the batter, unlike the layered Hiroshima style.', locals: 'Locals eat it with rice as a 「set meal」 — carbs with carbs is normal here. Many families grill it at home on a hot plate.', tip: 'Eat straight from the hot plate with the small spatula (kote), cutting it into squares.' },
        jp: { name: 'お好み焼き', short: '「好きなものを焼く」粉もん', what: 'キャベツを混ぜた生地に、豚やいかなど好みの具を入れて鉄板で焼き、ソースとマヨネーズで。焼きそばを入れるとモダン焼き。', story: '大阪は具を生地に混ぜてから焼く「混ぜ焼き」で、重ねて焼く広島風とは違います。', locals: 'ご飯と一緒に「お好み焼き定食」も大阪ではふつう。家でホットプレートで焼く家庭も多いです。', tip: '鉄板の上から小さなコテで四角く切って、そのまま食べるのが大阪流。' } },
      { id: 'osa_kushikatsu', icon: '🍢', ja: '串カツ', cost: 2, diet: { pork: 'm', beef: 'm', fish: 'm', wheat: 'y', veg: 'ask' }, where: ['osa_shinsekai', 'osa_skybldg'],
        en: { name: 'Kushikatsu', short: 'Fried skewers with a shared sauce pot', what: 'Meat, seafood and vegetables on skewers, breaded and deep-fried, dipped in thin Worcester-style sauce.', story: 'It grew in working-class Shinsekai as cheap, quick food for laborers, and is now the area\'s symbol.', locals: 'Locals drink a beer and order a few sticks at a time; the shop counts your skewers at the end.', tip: 'Never dip twice in the shared sauce. Use the free raw cabbage to scoop extra sauce.' },
        jp: { name: '串カツ', short: '「二度づけ禁止」の揚げ串', what: '肉、魚介、野菜を串に刺し、衣をつけて揚げ、さらっとしたソースにつけて食べます。', story: '新世界で、働く人のための安くて早い食べ物として育ち、今は街の顔になりました。', locals: 'ビールを片手に数本ずつ頼み、最後に串の本数で会計するのが地元流。', tip: '共用のソースは二度づけ禁止。足りなければ無料のキャベツですくいます。' } },
      { id: 'osa_kitsune', icon: '🍜', ja: 'きつねうどん', cost: 1, diet: { fish: 'y', wheat: 'y', veg: 'hard' }, where: ['osa_dotonbori'],
        en: { name: 'Kitsune udon', short: 'Udon with sweet fried tofu', what: 'Soft udon noodles in a clear kelp-and-bonito broth, topped with a large piece of sweet-simmered fried tofu.', story: 'The Osaka udon house Usami-tei Matsubaya says it created kitsune udon in the Meiji era. The fried tofu is called 「kitsune」 (fox) because foxes are said to love it.', locals: 'Osaka people judge udon by the dashi, not the noodles — the broth is light in color but deep in flavor. In Osaka, 「kitsune」 means udon; ask for soba and it changes name.', tip: 'Drink the broth — it is the main event.' },
        jp: { name: 'きつねうどん', short: '甘いお揚げのうどん', what: '昆布とかつおの澄んだだしに、やわらかいうどんと甘辛く煮た大きなお揚げ。', story: '大阪の「うさみ亭マツバヤ」が明治時代に始めたとしています。お揚げを「きつね」と呼ぶのは、きつねの好物とされるから。', locals: '大阪の人はうどんを麺よりだしで選びます。色は薄くても深い味。大阪では「きつね」はうどんで、そばにすると「たぬき」になります。', tip: 'だしは最後まで飲んでください。主役はだしです。' } },
      { id: 'osa_nikusui', icon: '🥣', ja: '肉吸い', cost: 1, diet: { beef: 'y', fish: 'y', veg: 'hard' }, where: ['osa_doguya'],
        en: { name: 'Nikusui', short: 'Beef udon without the udon', what: 'Thin beef, soft-boiled egg and tofu in a rich dashi broth, usually eaten with a small bowl of rice and raw egg.', story: 'Born at Chitose in Sennichimae, said to have started when a hungover comedian asked for beef udon without the noodles.', locals: 'A hangover breakfast and a lunch for the comedians and staff of the nearby Namba theaters.', tip: 'Order the 「tama」 (egg on rice) set the local way.' },
        jp: { name: '肉吸い', short: '肉うどんのうどん抜き', what: '薄切りの牛肉と半熟卵、豆腐を濃いめのだしで。小さな卵かけご飯と一緒に食べるのが定番です。', story: '千日前の千とせで、二日酔いの芸人が「肉うどん、うどん抜きで」と頼んだのが始まりと言われます。', locals: '二日酔いの朝ごはん、なんばの劇場の芸人やスタッフのお昼です。', tip: '「小玉（卵かけご飯）」とのセットで地元流に。' } },
      { id: 'osa_horumon', icon: '🥩', ja: 'ホルモン・焼肉', cost: 2, diet: { beef: 'y', pork: 'm', alcohol: 'm', veg: 'hard' }, where: ['osa_tsuruhashi'],
        en: { name: 'Horumon & yakiniku', short: 'Grilled meat and offal', what: 'Beef and offal grilled over charcoal or gas at the table, eaten with dipping sauce, kimchi and rice.', story: 'Grilled offal spread in Osaka\'s Korean community, especially around Tsuruhashi and Ikuno, and became part of everyday Osaka food.', locals: 'Tsuruhashi is where Osaka people go for yakiniku; offal (horumon) is cheap and loved with beer.', tip: 'Wear clothes you don\'t mind smelling of smoke — many shops lend aprons or bags for coats.' },
        jp: { name: 'ホルモン・焼肉', short: '焼いて食べる肉と内臓', what: '牛肉やホルモンを卓上の炭火やガスで焼き、たれ、キムチ、ご飯で。', story: '鶴橋や生野の在日コリアンの町を中心に広がり、大阪の日常の味になりました。', locals: '大阪の人が焼肉を食べに行くなら鶴橋。ホルモンは安くてビールに合う定番です。', tip: '服に煙のにおいがつきます。エプロンや上着を入れる袋を貸してくれる店が多いです。' } },
      { id: 'osa_ikayaki', icon: '🦑', ja: 'いか焼き', cost: 1, diet: { fish: 'y', wheat: 'y', veg: 'hard' },
        en: { name: 'Ika-yaki', short: 'Squid pressed in a thin batter', what: 'In Osaka, ika-yaki is not a grilled squid on a stick but chopped squid in batter, pressed flat between hot iron plates and brushed with sauce — a soft, chewy crêpe.', story: 'A Kansai snack; the food court of Hanshin Department Store in Umeda made it famous, and office workers line up for it.', locals: 'A quick, cheap snack between errands in Umeda. Add an egg for 「deluxe」.', tip: 'Eat it hot, standing — it is made for that.' },
        jp: { name: 'いか焼き', short: '生地でプレスする大阪のいか焼き', what: '大阪のいか焼きは串に刺した姿焼きではなく、刻んだいかを生地に混ぜ、熱い鉄板で一気にプレスしてソースを塗ったもの。もちっとした薄焼きです。', story: '関西のおやつで、梅田の阪神百貨店のスナックパークが有名にし、会社員が行列します。', locals: '梅田で用事の合間に食べる、安くて手早いおやつ。卵入りは「デラバン」。', tip: '熱いうちに立ったまま食べるのがいちばんです。' } },
      { id: 'osa_butaman', icon: '🥟', ja: '551の豚まん', cost: 1, diet: { pork: 'y', wheat: 'y', veg: 'hard' }, where: ['osa_dotonbori'],
        en: { name: '551 Horai butaman', short: 'The pork bun every Osaka family knows', what: 'Big, soft steamed buns filled with pork and onion from 551 Horai, a Namba shop founded after the war.', story: 'The number 551 is from the shop\'s phone number and is read 「ko-ko-ichi」, here number one. The shops sell only in Kansai, which makes them a classic gift to take home.', locals: 'Coming home with a box of 551 buns is an Osaka tradition. Locals eat them with mustard, and buy the shumai and ice candy too.', tip: 'The Namba main shop on Ebisubashi-suji has a restaurant upstairs. Buns smell strong — on a train, keep the box closed.' },
        jp: { name: '551の豚まん', short: '大阪の家族はみんな知っている豚まん', what: 'なんばに本店がある551蓬莱の、豚肉と玉ねぎのあんが入った大きな蒸し豚まん。', story: '「551」は電話番号から来た数字で、「ここが一番」の意味も。関西にしか店がないので、帰りの手みやげの定番です。', locals: '「551があるとき」の箱を持って帰るのは大阪の習慣。からしをつけて。焼売やアイスキャンデーも人気です。', tip: 'なんば本店（戎橋筋）は上の階がレストラン。においが強いので、電車では箱を閉じたまま。' } },
      { id: 'osa_hakozushi', icon: '🍱', ja: '箱寿司・バッテラ', cost: 2, diet: { fish: 'y', veg: 'hard' },
        en: { name: 'Hakozushi & battera', short: 'Osaka\'s pressed box sushi', what: 'Sushi rice and fish pressed in a wooden box and cut into neat squares. Battera is the mackerel version, topped with a thin sheet of kelp.', story: 'Before Tokyo-style nigiri spread, Osaka\'s sushi was pressed sushi, made to keep and to carry. Yoshino Sushi in Awajimachi still makes it the old way.', locals: 'Pressed sushi is a gift and festival food; battera is common in supermarkets and station shops.', tip: 'Good for a train ride — it travels well.' },
        jp: { name: '箱寿司・バッテラ', short: '大阪の押し寿司', what: '木の箱に酢飯と魚を詰めて押し、四角く切った寿司。バッテラはさばに薄い白板昆布をのせたものです。', story: '江戸前の握りが広まる前、大阪の寿司は日持ちして持ち運べる押し寿司でした。淡路町の吉野寿司は今も昔ながらの箱寿司を作っています。', locals: '押し寿司は手みやげや祭りのごちそう。バッテラはスーパーや駅の店にもある身近な味です。', tip: '持ち運びに強いので、電車のお供にぴったり。' } },
      { id: 'osa_tachinomi', icon: '🍶', ja: '立ち飲み', cost: 1, diet: { alcohol: 'y', veg: 'ask' }, where: ['osa_tenma', 'osa_castle', 'osa_tenjin'],
        en: { name: 'Tachinomi (standing bars)', short: 'Drinking on your feet, Osaka style', what: 'Small bars with a counter and no seats, serving cheap drinks and small dishes. Kakuuchi are liquor shops where you drink by the shelf.', story: 'A merchant and worker city, Osaka has a deep culture of a quick drink on the way home. Tenma and Kyobashi are famous for it.', locals: 'One drink and one dish, then on to the next — bar hopping is normal. Strangers chat across the counter.', tip: 'Pay cash on delivery at many places (put coins in the tray). Keep your space small and leave when you are done.' },
        jp: { name: '立ち飲み', short: '大阪流、立って一杯', what: '席のないカウンターだけの店で、安いお酒と小皿を。酒屋の店先で飲むのが「角打ち」です。', story: '商人と働く人の町・大阪には、帰り道に軽く一杯の文化が根づいています。天満と京橋が有名です。', locals: '1杯と1品で次の店へ、のはしごが当たり前。隣の知らない人とも自然に話します。', tip: '品物と引き換えに現金で払う店も多いです（お金をトレーに）。場所はコンパクトに、飲んだらさっと。' } }
    ],
    eras: [
      { when: '400s', spots: ['osa_sakai', 'osa_hankai'], en: { title: 'Age of the great tombs', text: 'In the 5th century, the rulers of the Kawachi plain built giant keyhole-shaped tombs near the sea at Mozu and Furuichi, including Daisen Kofun in Sakai. Ships arriving in Osaka Bay saw them on the shore — a show of power. They became a UNESCO World Heritage site in 2019.' }, jp: { title: '巨大古墳の時代', text: '5世紀、河内の王たちは海に近い百舌鳥や古市に巨大な前方後円墳を築きました。堺の大仙古墳もそのひとつで、大阪湾に入る船から見える力の誇示でした。2019年に世界遺産になりました。' } },
      { when: '593–744', spots: ['osa_shitennoji', 'osa_sumiyoshi', 'osa_castle'], en: { title: 'Naniwa: gateway and capital', text: 'Naniwa (old Osaka) was the sea gate to the Yamato court. Prince Shotoku founded Shitenno-ji in 593, and after the Taika Reform of 645 the capital moved to Naniwa, where a palace stood just south of today\'s Osaka Castle. Its remains are in Naniwa-no-miya Historical Park.' }, jp: { title: '難波宮：海の玄関と都', text: '難波は大和の朝廷の海の玄関でした。593年に聖徳太子が四天王寺を建て、645年の大化の改新のあと都は難波へ移り、いまの大阪城のすぐ南に宮殿が建ちました。跡地は難波宮跡公園になっています。' } },
      { when: '1496–1615', spots: ['osa_castle', 'osa_karahori', 'osa_dotonbori'], en: { title: 'Ishiyama Hongan-ji and Osaka Castle', text: 'In 1496 the monk Rennyo founded a temple on the Uemachi plateau; it grew into the fortified Ishiyama Hongan-ji, which held out against Oda Nobunaga for ten years until 1580. Toyotomi Hideyoshi built Osaka Castle on the site from 1583 and gathered merchants around it. The Toyotomi fell in the sieges of 1614–15.' }, jp: { title: '石山本願寺と大坂城', text: '1496年、蓮如が上町台地に坊舎を建て、それが要塞のような石山本願寺に育ち、1580年まで約10年、織田信長と戦いました。1583年から豊臣秀吉がその跡に大坂城を築き、商人を城下に集めました。豊臣家は1614〜15年の大坂の陣で滅びました。' } },
      { when: '1615–1868', spots: ['osa_kitahama', 'osa_nakanoshima', 'osa_kuromon', 'osa_sumiyoshi'], en: { title: 'The Kitchen of Japan', text: 'Under the Tokugawa, Osaka became 「the kitchen of the nation」: domains shipped rice and goods to warehouses on Nakanoshima, and merchants in Senba and Kitahama traded them. The Dojima rice market, officially recognized in 1730, is often called the world\'s first organized futures market. Canals like Dotonbori and a merchant culture of theater and learning (Tekijuku, 1838) flourished.' }, jp: { title: '天下の台所', text: '徳川の時代、大坂は「天下の台所」になりました。諸藩は中之島の蔵屋敷へ米や産物を送り、船場や北浜の商人が取引しました。1730年に公認された堂島米市場は、世界初の組織的な先物市場とも言われます。道頓堀などの堀川、芝居、学問（1838年の適塾）といった町人の文化が花開きました。' } },
      { when: '1912–1937', spots: ['osa_nakanoshima', 'osa_shinsekai', 'osa_castle', 'osa_kitahama'], en: { title: '「Great Osaka」', text: 'As an industrial city, Osaka grew so fast that in 1925 it became Japan\'s largest city by population — the era of 「Dai-Osaka」. Shinsekai opened in 1912, the Central Public Hall in 1918, the new Osaka Castle tower in 1931, and the broad Midosuji avenue with Japan\'s first public subway line under it in the 1930s.' }, jp: { title: '大大阪の時代', text: '工業都市として急成長した大阪は、1925年に人口で日本一の都市となり、「大大阪」と呼ばれました。1912年に新世界、1918年に中央公会堂、1931年に大阪城天守閣ができ、1930年代には広い御堂筋とその下を走る日本初の公営地下鉄が開通しました。' } },
      { when: '1945–today', spots: ['osa_expo', 'osa_tsuruhashi', 'osa_taisho', 'osa_shinsekai'], en: { title: 'From ashes to Expo', text: 'Air raids in 1945 burned much of the city. Black markets like Tsuruhashi\'s fed people after the war, and communities from Korea and Okinawa rebuilt their neighborhoods. Expo \'70 in Suita, with about 64 million visitors, announced Osaka\'s comeback; in 2025 Osaka hosted a world expo again, on the island of Yumeshima.' }, jp: { title: '焼け跡から万博へ', text: '1945年の空襲で市街の多くが焼けました。戦後は鶴橋のような闇市が人々の暮らしを支え、朝鮮半島や沖縄にルーツをもつ人々も町を立て直しました。吹田の1970年大阪万博は約6400万人を集めて大阪の復活を示し、2025年には夢洲で再び万博が開かれました。' } }
    ]
  };
})();
