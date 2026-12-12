// Tokyo spots for the guide map.
// cost: "Free" / "¥" (~under ¥1,000) / "¥¥" (~¥1,000–3,000) / "¥¥¥" (more)
// time: when it is best — morning / any / evening / night
// photo: Wikimedia Commons image (960px thumbnail), its page, author and license — shown with credit
// dur: suggested minutes on site
// closed: weekdays closed (0 = Sun … 6 = Sat) / few: weekdays many shops close
// yearEnd: "MM-DD/MM-DD" closed over New Year (true = may close Dec 29 – Jan 3, dates vary)
// openDaily: seasons when the weekly closed day is skipped
// Checked 2026-12-10 against official pages (Imperial Household Agency / env.go.jp / tnm.jp /
// ghibli-museum.jp / shijou.metro.tokyo.lg.jp / Tokyo Metropolitan Park pages). Not handled:
// a closed day that falls on a national holiday usually moves to the next weekday.
// book: must = reservation required / rec = popular times sell out / season = only at certain times (sumo tournaments)
// who: travel styles it suits (kids / solo / couple / easy = little walking or stairs / budget = free or cheap)
// rain / early / late: good on a rainy day / open early / open in the evening
window.SPOTS = [
  {
    id: "sensoji", name: "Senso-ji Temple & Nakamise", ja: "浅草寺・仲見世通り", area: "Asakusa", early: true, late: true, who: ["kids", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Sensoji_2023.jpg/960px-Sensoji_2023.jpg", "page": "https://commons.wikimedia.org/wiki/File:Sensoji_2023.jpg", "by": "Akonnchiroll", "lic": "CC0"},
    cats: ["temple", "culture", "food"], lat: 35.7148, lng: 139.7967, dur: 90, time: "morning", cost: "Free",
    hours: "Grounds always open · Main hall about 6:00–17:00",
    history: "Tokyo's oldest temple. Legend says that in 628 two fishermen brothers pulled a small golden statue of Kannon, the goddess of mercy, out of the Sumida River, and the village chief turned his home into a temple to enshrine it. The main hall was destroyed in the 1945 air raids and rebuilt in 1958; the Kaminarimon \"Thunder Gate\" with its giant red lantern was rebuilt in 1960.",
    highlights: ["Kaminarimon gate and its 700 kg red lantern", "Nakamise-dori: about 250 m of snack and souvenir stalls leading to the temple", "Draw an omikuji fortune (¥100) — tie a bad one to the rack and leave it behind", "Five-story pagoda, beautiful when lit up at night"],
    tip: "Come before 9:00 to have the gate almost to yourself. Try ningyo-yaki (little sponge cakes) and age-manju on Nakamise. Many people avoid eating while walking here — stand by the stall."
  },
  {
    id: "kimono", name: "Kimono walk in Asakusa", ja: "浅草で着物レンタル", gq: "浅草駅", area: "Asakusa", who: ["couple"], book: "rec",
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Kimono_rental_shop_Wazen_in_Asakusa%2C_Tokyo_-_Apr_15%2C_2019.jpg/960px-Kimono_rental_shop_Wazen_in_Asakusa%2C_Tokyo_-_Apr_15%2C_2019.jpg", "page": "https://commons.wikimedia.org/wiki/File:Kimono_rental_shop_Wazen_in_Asakusa,_Tokyo_-_Apr_15,_2019.jpg", "by": "shankar s.", "lic": "CC BY 2.0"},
    cats: ["experience", "culture"], lat: 35.7118, lng: 139.7955, dur: 180, time: "morning", cost: "¥¥",
    hours: "Rental shops usually 9:00–18:00 · book online",
    history: "Asakusa was Edo's (old Tokyo's) entertainment district — kabuki theaters, storytellers and teahouses packed the streets behind the temple. Walking its lanes in kimono is a popular way to feel that old atmosphere, and dozens of rental shops around the station will dress you, including hair styling.",
    highlights: ["Staff dress you in 20–30 minutes", "Photo spots: Kaminarimon, the pagoda, Denboin-dori", "Men's and couples' plans are common too"],
    tip: "Book a few days ahead and pick the morning slot so you can visit Senso-ji in kimono. Bring a small bag — kimono have no pockets."
  },
  {
    id: "skytree", name: "Tokyo Skytree", ja: "東京スカイツリー", area: "Oshiage", rain: true, late: true, who: ["kids", "couple", "easy"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Tokyo_Skytree_2014_%E2%85%A2.jpg/960px-Tokyo_Skytree_2014_%E2%85%A2.jpg", "page": "https://commons.wikimedia.org/wiki/File:Tokyo_Skytree_2014_%E2%85%A2.jpg", "by": "Kakidai", "lic": "CC BY-SA 3.0"},
    cats: ["view"], lat: 35.7101, lng: 139.8107, dur: 120, time: "evening", cost: "¥¥¥",
    hours: "About 10:00–21:00",
    history: "Opened in 2012 as a broadcasting tower, it is 634 m tall — the number reads \"mu-sa-shi\", the old name of this region. It is the tallest tower in the world. Its shape quietly changes from a triangle at the base to a circle at the top, mixing modern engineering with the curves of Japanese swords and temple pillars.",
    highlights: ["Tembo Deck at 350 m and the glass spiral Tembo Galleria at 450 m", "On clear winter mornings you can see Mt. Fuji", "Tokyo Solamachi mall below with food and souvenirs"],
    tip: "Buy a timed ticket online to skip the line. Sunset is the best slot — you see day, dusk and night in one visit. It's a 20-minute walk or one stop from Asakusa."
  },
  {
    id: "kappabashi", name: "Kappabashi Kitchen Street", ja: "かっぱ橋道具街", few: [0], area: "Asakusa", who: ["kids", "solo", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Kappabashi-dori_streetcorner_%28Kitchen_town_-_southern_end%29_Tokyo_Japan.jpg/960px-Kappabashi-dori_streetcorner_%28Kitchen_town_-_southern_end%29_Tokyo_Japan.jpg", "page": "https://commons.wikimedia.org/wiki/File:Kappabashi-dori_streetcorner_(Kitchen_town_-_southern_end)_Tokyo_Japan.jpg", "by": "Basile Morin", "lic": "CC BY-SA 4.0"},
    cats: ["pop"], lat: 35.7140, lng: 139.7880, dur: 60, time: "any", cost: "Free",
    hours: "Shops about 9:00–17:00 · many close on Sundays",
    history: "A street of about 170 shops selling everything a restaurant needs — knives, pots, lanterns, chopsticks and the famous plastic food samples you see in restaurant windows. It grew in the early 20th century and became Tokyo's wholesale kitchen town.",
    highlights: ["Plastic food samples (a sushi keychain makes a great gift)", "Japanese kitchen knives with name engraving", "The giant chef's head on top of the Niimi building"],
    tip: "Knife shops will often engrave your name for free and explain care. Easy 10-minute walk from Senso-ji."
  },
  {
    id: "ueno", name: "Ueno Park & Tokyo National Museum", ja: "上野公園・東京国立博物館", museumClosed: [1], yearEnd: true, area: "Ueno", rain: true, who: ["kids", "solo", "easy"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Tokyo_National_Museum%2C_Honkan_2010.jpg/960px-Tokyo_National_Museum%2C_Honkan_2010.jpg", "page": "https://commons.wikimedia.org/wiki/File:Tokyo_National_Museum,_Honkan_2010.jpg", "by": "Wiiii", "lic": "CC BY-SA 3.0"},
    cats: ["culture", "nature"], lat: 35.7188, lng: 139.7765, dur: 150, time: "any", cost: "¥",
    hours: "Park always open · Museum 9:30–17:00, closed Mondays",
    history: "Opened in 1873 as one of Japan's first public parks, on land that once belonged to the huge Kan'ei-ji temple — the scene of a battle in 1868 as the samurai era ended. The Tokyo National Museum, founded in 1872, is Japan's oldest museum and holds the largest collection of Japanese art in the world: samurai armor, swords, kimono and Buddhist statues.",
    highlights: ["Honkan (Japanese Gallery) at the museum — samurai armor and swords", "Shinobazu Pond with its lotus leaves and Bentendo temple", "Statue of Saigo Takamori, the 'last samurai', with his dog", "Hundreds of cherry trees in late March"],
    tip: "If you only have an hour in the museum, do the 2nd floor of the Honkan — it's a walk through Japanese art history in order."
  },
  {
    id: "ameyoko", name: "Ameyoko Market Street", ja: "アメ横", area: "Ueno", who: ["budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Ueno_20241210_133139.jpg/960px-Ueno_20241210_133139.jpg", "page": "https://commons.wikimedia.org/wiki/File:Ueno_20241210_133139.jpg", "by": "Ka23 13", "lic": "CC BY 4.0"},
    cats: ["food", "pop"], lat: 35.7101, lng: 139.7745, dur: 60, time: "any", cost: "¥",
    hours: "Most shops about 10:00–20:00",
    history: "After WWII this was a black market under the railway tracks. The name comes from 'ame' (candy), which was sold here when sugar was scarce — or from 'America', because American army goods were traded here. Today it is about 400 m of loud, cheerful stalls.",
    highlights: ["Fresh fruit on sticks, seafood bowls, kebabs", "Standing bars under the tracks", "Cheap snacks and spices to take home"],
    tip: "Very lively in the late afternoon — combine with a beer at a standing bar before dinner."
  },
  {
    id: "yanaka", name: "Yanaka Old Town", ja: "谷中銀座・谷中霊園", gq: "谷中銀座商店街", area: "Yanaka", early: true, who: ["solo", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Yanaka_Ginza_2.jpg/960px-Yanaka_Ginza_2.jpg", "page": "https://commons.wikimedia.org/wiki/File:Yanaka_Ginza_2.jpg", "by": "Christophe95", "lic": "CC BY-SA 4.0"},
    cats: ["culture", "food"], lat: 35.7276, lng: 139.7660, dur: 120, time: "any", cost: "Free",
    hours: "Shops about 10:00–18:00",
    history: "One of the few parts of Tokyo that survived both the 1923 earthquake and the WWII bombings, so it still feels like old 'shitamachi' (downtown) Tokyo. There are around 70 temples here, narrow lanes, wooden houses and a lot of street cats.",
    highlights: ["Yuyake Dandan steps — famous for sunset views over the shopping street", "Yanaka Ginza: croquettes, menchi-katsu and cat-shaped sweets", "Yanaka Cemetery, a quiet walk under big trees", "Small craft shops and galleries in old houses"],
    tip: "Walk from Nippori Station, see the sunset from Yuyake Dandan, then stroll to Nezu Shrine."
  },
  {
    id: "nezu", name: "Nezu Shrine", ja: "根津神社", area: "Yanaka", early: true, who: ["solo", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Nezu_Shrine_2010.jpg/960px-Nezu_Shrine_2010.jpg", "page": "https://commons.wikimedia.org/wiki/File:Nezu_Shrine_2010.jpg", "by": "Wiiii", "lic": "CC BY-SA 3.0"},
    cats: ["temple", "nature"], lat: 35.7202, lng: 139.7608, dur: 45, time: "any", cost: "Free",
    hours: "About 6:00–17:00",
    history: "Said to have been founded nearly 1,900 years ago. The present buildings were built in 1706 by the shogun Tokugawa Tsunayoshi and survived the war — they are Important Cultural Properties. It's like a small, calm version of Kyoto's Fushimi Inari.",
    highlights: ["A tunnel of small red torii gates on the hillside", "Lacquered gate and shrine buildings from 1706", "Azalea festival with about 3,000 bushes (mid-April to early May)"],
    tip: "Much quieter than the big shrines — a good place to learn how to pray at a shrine (see Tips)."
  },
  {
    id: "akihabara", name: "Akihabara Electric Town", ja: "秋葉原", gq: "秋葉原駅", area: "Akihabara", rain: true, who: ["kids", "solo", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Sotokanda%2C_Akihabara_Electric_Town_at_night_20231114.png/960px-Sotokanda%2C_Akihabara_Electric_Town_at_night_20231114.png", "page": "https://commons.wikimedia.org/wiki/File:Sotokanda,_Akihabara_Electric_Town_at_night_20231114.png", "by": "Phineyes", "lic": "CC0"},
    cats: ["pop"], lat: 35.6984, lng: 139.7731, dur: 150, time: "any", cost: "Free",
    hours: "Shops about 11:00–20:00",
    history: "After the war, a black market for radio parts grew under the tracks here. It became Japan's electronics district in the boom years, then the center of anime, manga and game culture ('otaku culture') from the 1990s.",
    highlights: ["Retro game shops full of old consoles and cartridges", "Multi-floor arcades — try the claw machines and rhythm games", "Anime figures and gacha capsule-toy halls", "Electronics stores with tax-free counters"],
    tip: "Bring your passport for tax-free shopping on purchases over ¥5,000. Sunday afternoons the main street becomes pedestrian-only."
  },
  {
    id: "ryogoku", name: "Ryogoku Sumo Town", ja: "両国（国技館）", gq: "両国国技館", area: "Ryogoku", rain: true, who: ["kids"], book: "season", bookUrl: "https://www.sumo.or.jp/",
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Ryogoku_Kokugikan_-_9637042416.jpg/960px-Ryogoku_Kokugikan_-_9637042416.jpg", "page": "https://commons.wikimedia.org/wiki/File:Ryogoku_Kokugikan_-_9637042416.jpg", "by": "Guilhem Vellut", "lic": "CC BY 2.0"},
    cats: ["culture", "food", "experience"], lat: 35.6969, lng: 139.7934, dur: 120, time: "any", cost: "¥",
    hours: "Tournaments: January, May, September (15 days each)",
    history: "Ryogoku has been the home of sumo since the Edo period. The Kokugikan arena hosts three of the six yearly tournaments, and many sumo 'stables' — where wrestlers live and train together — are in the neighborhood.",
    highlights: ["Watch a tournament at the Kokugikan (cheaper seats in the morning bouts)", "Free Sumo Museum inside the arena on most weekdays", "Chanko-nabe — the hot pot sumo wrestlers eat to gain weight", "You may see wrestlers in yukata walking around the station"],
    tip: "If you visit in January, May or September, try to see a tournament day. Otherwise go for chanko-nabe lunch."
  },
  {
    id: "shibamata", name: "Shibamata Retro Street", ja: "柴又帝釈天", area: "Shibamata", who: ["solo", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Shibamata_Taishakuten_March_11_2021_various_20_44_16_882000.jpeg/960px-Shibamata_Taishakuten_March_11_2021_various_20_44_16_882000.jpeg", "page": "https://commons.wikimedia.org/wiki/File:Shibamata_Taishakuten_March_11_2021_various_20_44_16_882000.jpeg", "by": "Nesnad", "lic": "CC BY 4.0"},
    cats: ["temple", "culture", "food"], lat: 35.7583, lng: 139.8760, dur: 150, time: "any", cost: "¥",
    hours: "Temple about 9:00–16:00",
    history: "A small town on the edge of Tokyo that looks like the Showa era (1926–1989). It's the setting of 'Otoko wa Tsurai yo', a film series with 48 movies — once a Guinness record. Taishakuten temple (founded 1629) is famous for its wall of incredibly detailed wood carvings.",
    highlights: ["Taishakuten's carved wooden panels telling Buddhist stories", "Old-fashioned shopping street with kusa-dango (mugwort rice dumplings)", "Yagiri ferry: a hand-rowed boat across the Edo River (schedule varies by season)"],
    tip: "It's far from the center (about 1 hour), so give it half a day and go slow."
  },
  {
    id: "imperial", name: "Imperial Palace East Gardens", ja: "皇居東御苑", closed: [1, 5], yearEnd: "12-28/01-03", area: "Marunouchi", who: ["solo", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Imperial_Palace_East_Garden_%289515594453%29.jpg/960px-Imperial_Palace_East_Garden_%289515594453%29.jpg", "page": "https://commons.wikimedia.org/wiki/File:Imperial_Palace_East_Garden_(9515594453).jpg", "by": "Guilhem Vellut from Annecy, France", "lic": "CC BY 2.0"},
    cats: ["culture", "nature"], lat: 35.6852, lng: 139.7528, dur: 90, time: "any", cost: "Free",
    hours: "About 9:00–16:00 · closed Mondays & Fridays",
    history: "This was Edo Castle, the base of the Tokugawa shoguns who ruled Japan from 1603 to 1868. Then the Emperor moved here from Kyoto, and Edo was renamed Tokyo ('Eastern Capital'). The castle's main tower burned in 1657 and was never rebuilt — its huge stone base still stands.",
    highlights: ["Giant stone walls and moats of Edo Castle", "Tenshudai — the stone base of the lost castle tower", "Ninomaru Japanese garden with a pond and seasonal flowers", "Nijubashi bridge in front of the palace (outside the gardens)"],
    tip: "Free entry. A 5-minute walk to Tokyo Station, so easy to combine."
  },
  {
    id: "tokyostation", name: "Tokyo Station & Marunouchi", ja: "東京駅丸の内駅舎", gq: "東京駅 丸の内駅舎", area: "Marunouchi", rain: true, late: true, who: ["easy"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Tokyo-STA_Marunouchi-Entrance_2023.jpg/960px-Tokyo-STA_Marunouchi-Entrance_2023.jpg", "page": "https://commons.wikimedia.org/wiki/File:Tokyo-STA_Marunouchi-Entrance_2023.jpg", "by": "MaedaAkihiko", "lic": "CC BY-SA 4.0"},
    cats: ["culture", "pop"], lat: 35.6812, lng: 139.7671, dur: 60, time: "any", cost: "Free",
    hours: "Always open",
    history: "The red-brick Marunouchi building opened in 1914, designed by Tatsuno Kingo. Its domes were destroyed in 1945 and it was restored to the original look in 2012. Over 3,000 trains a day leave from here, including the shinkansen bullet trains.",
    highlights: ["Look up inside the restored domes", "KITTE rooftop garden — free view of the station", "Ramen Street and Character Street in the basement", "Winter illuminations on Marunouchi Naka-dori"],
    tip: "Buy a bento at Ekibenya Matsuri inside the station — over 100 kinds of train lunch boxes from all over Japan."
  },
  {
    id: "ginza", name: "Ginza", ja: "銀座", gq: "銀座四丁目交差点", area: "Ginza", rain: true, who: ["couple", "easy"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Ginza-WAKO_at_night.jpg/960px-Ginza-WAKO_at_night.jpg", "page": "https://commons.wikimedia.org/wiki/File:Ginza-WAKO_at_night.jpg", "by": "Kakidai", "lic": "CC BY-SA 4.0"},
    cats: ["pop", "food"], lat: 35.6717, lng: 139.7650, dur: 120, time: "any", cost: "¥¥",
    hours: "Shops about 11:00–20:00",
    history: "Named after the silver mint ('gin-za') set up here in 1612. After a fire in 1872 it was rebuilt as Japan's first Western-style brick town, and it has been Tokyo's most elegant shopping street ever since. The Wako clock tower (1932) is its symbol.",
    highlights: ["Wako clock tower at the Ginza 4-chome crossing", "Department store food halls (depachika) — free samples!", "Itoya stationery store, 12 floors of paper and pens", "On weekend afternoons Chuo-dori becomes pedestrian-only"],
    tip: "The basement food halls are the best (and cheapest) part of Ginza. Great for sweets to take home."
  },
  {
    id: "tsukiji", name: "Tsukiji Outer Market", ja: "築地場外市場", few: [0, 3], yearEnd: true, area: "Tsukiji", early: true, who: ["solo"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Tsukiji_Outer_Market_2.jpg/960px-Tsukiji_Outer_Market_2.jpg", "page": "https://commons.wikimedia.org/wiki/File:Tsukiji_Outer_Market_2.jpg", "by": "Aw1805", "lic": "CC BY-SA 3.0"},
    cats: ["food"], lat: 35.6655, lng: 139.7707, dur: 90, time: "morning", cost: "¥¥",
    hours: "About 6:00–14:00 · many shops close Sundays & Wednesdays",
    history: "For 83 years the famous Tsukiji fish market was here. In 2018 the wholesale market moved to Toyosu, but the outer market — hundreds of small shops and restaurants for chefs and food lovers — stayed and is as busy as ever.",
    highlights: ["Fresh sushi and seafood bowls for breakfast", "Tamagoyaki (sweet rolled omelette) on a stick", "Grilled scallops, oysters, tuna skewers", "Knife and kitchen shops for chefs"],
    tip: "Go hungry and early (8:00–10:00). Eat at the stall where you buy — don't walk with food."
  },
  {
    id: "hamarikyu", name: "Hamarikyu Gardens & Tea House", ja: "浜離宮恩賜庭園", yearEnd: "12-29/01-01", area: "Shiodome", who: ["kids", "couple", "easy", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Tokio_Hamarikyu-Garten-20091017-RM-142657.jpg/960px-Tokio_Hamarikyu-Garten-20091017-RM-142657.jpg", "page": "https://commons.wikimedia.org/wiki/File:Tokio_Hamarikyu-Garten-20091017-RM-142657.jpg", "by": "Ermell", "lic": "CC BY-SA 4.0"},
    cats: ["nature", "experience", "culture"], lat: 35.6600, lng: 139.7633, dur: 90, time: "any", cost: "¥",
    hours: "9:00–17:00",
    history: "Built in the 17th century as a seaside villa and duck-hunting ground for the shogun's family. Its pond is filled with seawater and rises and falls with the tide. Today skyscrapers stand right behind the old pine trees — old and new Tokyo in one view.",
    highlights: ["Matcha and a seasonal sweet at the Nakajima tea house on the pond", "300-year-old pine tree planted by a shogun", "Flower fields: rapeseed in spring, cosmos in autumn"],
    tip: "A water bus links the garden to Asakusa along the Sumida River — a fun way to travel (check the schedule)."
  },
  {
    id: "tsukishima", name: "Tsukishima Monja Street", ja: "月島もんじゃストリート", gq: "月島もんじゃストリート", area: "Tsukishima", rain: true, late: true, who: ["kids"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Monjayaki_After.JPG/960px-Monjayaki_After.JPG", "page": "https://commons.wikimedia.org/wiki/File:Monjayaki_After.JPG", "by": "Jpatokal", "lic": "CC BY-SA 3.0"},
    cats: ["food", "experience"], lat: 35.6628, lng: 139.7826, dur: 90, time: "any", cost: "¥¥",
    hours: "Most restaurants open from about 11:00 or 17:00",
    history: "Monja-yaki is a runny cousin of okonomiyaki that started as a cheap snack for kids in old downtown Tokyo. Tsukishima, a man-made island from the 1890s, now has around 70 monja restaurants on one street.",
    highlights: ["Cook your own monja on the hot plate at your table", "Mentaiko-mochi-cheese — the classic combo", "Eat it straight off the griddle with tiny spatulas"],
    tip: "Staff are happy to show you how to make the 'dam' of ingredients the first time. Pairs well with beer."
  },
  {
    id: "toyosu", name: "Toyosu Fish Market", ja: "豊洲市場", closed: [0], few: [3], yearEnd: true, area: "Toyosu", rain: true, early: true,
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Toyosu_Market_Tokyo_2.jpg/960px-Toyosu_Market_Tokyo_2.jpg", "page": "https://commons.wikimedia.org/wiki/File:Toyosu_Market_Tokyo_2.jpg", "by": "Arne Müseler", "lic": "CC BY-SA 3.0 de"},
    cats: ["food", "experience"], lat: 35.6452, lng: 139.7839, dur: 90, time: "morning", cost: "¥¥",
    hours: "Tuna auction about 5:30–6:30 · closed Sundays & holidays",
    history: "Opened in 2018 to replace Tsukiji, it is one of the largest fish markets in the world. Huge frozen tunas are auctioned every morning to restaurant buyers who check the meat with a flashlight and a hook.",
    highlights: ["Watch the tuna auction through the windows of the observation deck", "Sushi breakfast at the market restaurants", "Rooftop garden with a view of the bay"],
    tip: "Worth it if you are awake early because of jet lag! Go straight to the auction area, then sushi."
  },
  {
    id: "teamlab", name: "teamLab Planets", ja: "チームラボプラネッツ", area: "Toyosu", rain: true, late: true, who: ["kids", "easy"], book: "rec", bookUrl: "https://www.teamlab.art/e/planets/",
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Teamlab_toyosu.jpg/960px-Teamlab_toyosu.jpg", "page": "https://commons.wikimedia.org/wiki/File:Teamlab_toyosu.jpg", "by": "Syced", "lic": "CC0"},
    cats: ["experience"], lat: 35.6491, lng: 139.7898, dur: 120, time: "any", cost: "¥¥¥",
    hours: "About 9:00–22:00 · timed tickets",
    history: "A digital art museum opened in 2018 by the Tokyo art collective teamLab. You walk barefoot through rooms of light, water and flowers that react to your movement — the art changes with you inside it.",
    highlights: ["Walking through knee-deep water filled with projected koi fish", "The infinity room of hanging lights", "A real garden of floating orchids"],
    tip: "Book a time slot online in advance. Wear shorts or pants you can roll up to the knee."
  },
  {
    id: "odaiba", name: "Odaiba Waterfront", ja: "お台場", gq: "お台場海浜公園", area: "Odaiba", late: true, who: ["kids", "couple", "easy"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Odaiba_close_up_-_2025_Jan_14_01-27PM.jpeg/960px-Odaiba_close_up_-_2025_Jan_14_01-27PM.jpeg", "page": "https://commons.wikimedia.org/wiki/File:Odaiba_close_up_-_2025_Jan_14_01-27PM.jpeg", "by": "Nesnad", "lic": "CC BY 4.0"},
    cats: ["view", "pop"], lat: 35.6251, lng: 139.7756, dur: 150, time: "evening", cost: "Free",
    hours: "Always open · malls about 10:00–21:00",
    history: "'Daiba' means cannon batteries: small fort islands built here in 1853–54 after American ships under Commodore Perry arrived and demanded Japan open its ports. Later the area was filled in and became a futuristic leisure district.",
    highlights: ["Rainbow Bridge night view from the beach", "Life-size Gundam robot statue (about 20 m) in front of DiverCity", "The ride on the driverless Yurikamome train over the bridge"],
    tip: "Sit in the very front of the Yurikamome train from Shimbashi — the view over Rainbow Bridge is the best part."
  },
  {
    id: "tokyotower", name: "Tokyo Tower", ja: "東京タワー", area: "Shiba", late: true, who: ["kids", "couple"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Tokyo_Tower_2023.jpg/960px-Tokyo_Tower_2023.jpg", "page": "https://commons.wikimedia.org/wiki/File:Tokyo_Tower_2023.jpg", "by": "Akonnchiroll", "lic": "CC BY-SA 4.0"},
    cats: ["view"], lat: 35.6586, lng: 139.7454, dur: 75, time: "evening", cost: "¥¥",
    hours: "About 9:00–23:00",
    history: "Built in 1958 as a TV tower and a symbol of Japan's recovery after the war, inspired by the Eiffel Tower. It is 333 m tall and painted orange and white for airplane safety. For Tokyo people it is still 'the' tower.",
    highlights: ["Main Deck at 150 m with glass floor panels", "Top Deck at 250 m (guided tour)", "The tower glowing orange at night — best seen from Zojo-ji or Shiba Park"],
    tip: "The best photo of Tokyo Tower is from outside it — try Shiba Park or the street in front of Zojo-ji."
  },
  {
    id: "zojoji", name: "Zojo-ji Temple", ja: "増上寺", area: "Shiba", early: true, late: true, who: ["budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Z%C5%8Dj%C5%8D-ji_20241021.jpg/960px-Z%C5%8Dj%C5%8D-ji_20241021.jpg", "page": "https://commons.wikimedia.org/wiki/File:Z%C5%8Dj%C5%8D-ji_20241021.jpg", "by": "Supanut Arunoprayote", "lic": "CC BY 4.0"},
    cats: ["temple", "culture"], lat: 35.6573, lng: 139.7483, dur: 45, time: "any", cost: "Free",
    hours: "Grounds always open",
    history: "The family temple of the Tokugawa shoguns; six of the fifteen shoguns are buried here. Founded in 1393 and moved here in 1598. The big red Sangedatsumon gate (1622) is one of the oldest wooden buildings in Tokyo.",
    highlights: ["Sangedatsumon gate — walking through it is said to free you from three passions", "Rows of small Jizo statues with red caps and pinwheels", "Tokyo Tower rising right behind the main hall"],
    tip: "Combine with Tokyo Tower — they are next to each other."
  },
  {
    id: "roppongi", name: "Roppongi Hills & Tokyo City View", ja: "六本木ヒルズ・東京シティビュー", area: "Roppongi", rain: true, late: true, who: ["couple", "easy"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Roppongi_Hills_2013-12-01.jpg/960px-Roppongi_Hills_2013-12-01.jpg", "page": "https://commons.wikimedia.org/wiki/File:Roppongi_Hills_2013-12-01.jpg", "by": "Shampoorobot", "lic": "CC BY-SA 3.0"},
    cats: ["view", "culture", "night"], lat: 35.6605, lng: 139.7292, dur: 120, time: "any", cost: "¥¥",
    hours: "Observation deck about 10:00–22:00",
    history: "A city-within-a-city opened in 2003 on the site of an old residential area. The Mori Tower's 52nd floor has a 360° view of Tokyo, and the Mori Art Museum at the top shows contemporary art.",
    highlights: ["Tokyo Tower straight in front of you from the 52nd floor", "Maman — a giant spider sculpture by Louise Bourgeois", "Keyakizaka street illuminations in winter"],
    tip: "One of the best night views of Tokyo Tower. Roppongi has lots of international bars after dark."
  },
  {
    id: "meiji", name: "Meiji Jingu Shrine", ja: "明治神宮", area: "Harajuku", early: true, who: ["kids", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Meiji_Jingu_2023-3.jpg/960px-Meiji_Jingu_2023-3.jpg", "page": "https://commons.wikimedia.org/wiki/File:Meiji_Jingu_2023-3.jpg", "by": "Akonnchiroll", "lic": "CC BY-SA 4.0"},
    cats: ["temple", "nature", "culture"], lat: 35.6764, lng: 139.6993, dur: 75, time: "morning", cost: "Free",
    hours: "Sunrise to sunset",
    history: "Dedicated in 1920 to Emperor Meiji, who opened Japan to the world, and Empress Shoken. Its forest of about 100,000 trees was planted by volunteers with trees donated from all over Japan — today it feels like an ancient woodland in the middle of the city. The shrine was rebuilt in 1958 after the war.",
    highlights: ["The giant wooden torii gates", "The wall of sake barrels (and French wine barrels opposite)", "You may see a traditional Shinto wedding procession", "Write a wish on an ema wooden plaque"],
    tip: "Go early in the morning when the forest is quiet, then walk to Harajuku for a late breakfast."
  },
  {
    id: "takeshita", name: "Harajuku & Takeshita Street", ja: "原宿・竹下通り", gq: "竹下通り", area: "Harajuku", who: ["kids", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Takeshita_Street_in_December_2018.jpg/960px-Takeshita_Street_in_December_2018.jpg", "page": "https://commons.wikimedia.org/wiki/File:Takeshita_Street_in_December_2018.jpg", "by": "Intforce", "lic": "CC BY-SA 4.0"},
    cats: ["pop", "food"], lat: 35.6716, lng: 139.7030, dur: 90, time: "any", cost: "¥",
    hours: "Shops about 11:00–20:00",
    history: "Harajuku has been the center of Tokyo youth fashion since the 1970s–80s, when teenagers came to show off wild street styles. Takeshita Street is the crowded, colorful 'kawaii' street; Omotesando nearby is the grown-up, luxury side.",
    highlights: ["Rainbow cotton candy and Harajuku-style crepes", "Quirky fashion and accessory shops", "Cat Street — quieter side street of select shops", "Omotesando's famous designer architecture"],
    tip: "Weekdays are much less crowded. Walk Takeshita first, then escape to Cat Street."
  },
  {
    id: "shibuya", name: "Shibuya Crossing & Hachiko", ja: "渋谷スクランブル交差点・ハチ公像", gq: "渋谷スクランブル交差点", area: "Shibuya", late: true, who: ["budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Shibuya_Crossing%2C_Aerial.jpg/960px-Shibuya_Crossing%2C_Aerial.jpg", "page": "https://commons.wikimedia.org/wiki/File:Shibuya_Crossing,_Aerial.jpg", "by": "David Kernan", "lic": "CC BY 4.0"},
    cats: ["pop", "culture"], lat: 35.6595, lng: 139.7005, dur: 60, time: "any", cost: "Free",
    hours: "Always open",
    history: "The famous 'scramble' crossing where all lights turn red at once and up to about 3,000 people cross from every direction. By the station stands Hachiko, an Akita dog who waited here every day for about ten years after his owner, a professor, died in 1925. His statue is Tokyo's favorite meeting point.",
    highlights: ["Cross the scramble yourself — then watch it from above", "Hachiko statue (and the Hachiko story)", "Shibuya Center-gai and Miyashita Park for food and shops"],
    tip: "For a free view from above, try the walkway between Shibuya Station and Shibuya Mark City."
  },
  {
    id: "shibuyasky", name: "Shibuya Sky", ja: "渋谷スカイ", area: "Shibuya", late: true, who: ["couple", "easy"], book: "rec", bookUrl: "https://www.shibuya-scramble-square.com/sky/",
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/SHIBUYA_SCRAMBLE_SQUARE_East_Tower.jpg/960px-SHIBUYA_SCRAMBLE_SQUARE_East_Tower.jpg", "page": "https://commons.wikimedia.org/wiki/File:SHIBUYA_SCRAMBLE_SQUARE_East_Tower.jpg", "by": "Sakura Torch", "lic": "CC BY-SA 4.0"},
    cats: ["view"], lat: 35.6584, lng: 139.7022, dur: 75, time: "evening", cost: "¥¥",
    hours: "About 10:00–22:30 · timed tickets",
    history: "Opened in 2019 on top of Shibuya Scramble Square, about 230 m above the crossing. It is an open-air rooftop — no glass above you — which makes it Tokyo's most popular sunset spot.",
    highlights: ["Open-air rooftop with a 360° view", "Looking straight down at the scramble crossing", "Mt. Fuji on clear days, Tokyo Tower and Skytree at night"],
    tip: "Sunset slots sell out — book on the official site about 2–4 weeks ahead. Hats and big bags must go in lockers."
  },
  {
    id: "nakameguro", name: "Nakameguro Canal", ja: "中目黒・目黒川", gq: "中目黒駅", area: "Nakameguro", early: true, who: ["solo", "couple"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Meguro_River_Spring_2014%282%29.jpg/960px-Meguro_River_Spring_2014%282%29.jpg", "page": "https://commons.wikimedia.org/wiki/File:Meguro_River_Spring_2014(2).jpg", "by": "Aw1805", "lic": "CC BY-SA 3.0"},
    cats: ["nature", "food"], lat: 35.6440, lng: 139.6990, dur: 75, time: "any", cost: "Free",
    hours: "Always open",
    history: "A quiet neighborhood along the Meguro River, lined with around 800 cherry trees. Small cafés, bakeries and select shops have made it one of Tokyo's most stylish areas to walk around.",
    highlights: ["Cherry blossom tunnel over the river (late March – early April)", "Coffee and bakeries along the canal", "Easy walk to Daikanyama's design shops"],
    tip: "During cherry blossom season it gets very crowded at night; go in the morning."
  },
  {
    id: "ebisu", name: "Ebisu Yokocho (izakaya alley)", ja: "恵比寿横丁", area: "Ebisu", rain: true, late: true, who: ["solo", "couple"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Night_in_Ebisu_1-chome_%2832517%29.jpg/960px-Night_in_Ebisu_1-chome_%2832517%29.jpg", "page": "https://commons.wikimedia.org/wiki/File:Night_in_Ebisu_1-chome_(32517).jpg", "by": "Syced", "lic": "CC0"},
    cats: ["food", "night", "experience"], lat: 35.6470, lng: 139.7110, dur: 120, time: "night", cost: "¥¥",
    hours: "About 17:00–late",
    history: "Ebisu is the only Tokyo area named after a beer: the Yebisu brewery opened here in 1890, and the station was built to ship it. Ebisu Yokocho is a covered alley of about 20 tiny izakaya (Japanese pubs) in an old market building — loud, friendly and full of locals.",
    highlights: ["Share small plates: yakitori, sashimi, oden", "Chat with the people next to you — seats are elbow to elbow", "Yebisu Garden Place nearby with winter illuminations"],
    tip: "Come early (17:00–18:00) to get seats. Order one drink per person to start — it's the custom."
  },
  {
    id: "omoide", name: "Omoide Yokocho", ja: "思い出横丁", area: "Shinjuku", late: true, who: ["solo", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Omoide_Yokocho_%2853146846607%29.jpg/960px-Omoide_Yokocho_%2853146846607%29.jpg", "page": "https://commons.wikimedia.org/wiki/File:Omoide_Yokocho_(53146846607).jpg", "by": "Dick Thomas Johnson from Tokyo, Japan", "lic": "CC BY 2.0"},
    cats: ["food", "night"], lat: 35.6929, lng: 139.6996, dur: 75, time: "night", cost: "¥¥",
    hours: "Most bars about 17:00–24:00",
    history: "'Memory Lane' began as a black market right after WWII. Today about 60 tiny yakitori stalls are squeezed into narrow alleys by the tracks, under red lanterns and grill smoke.",
    highlights: ["Yakitori grilled over charcoal", "A beer at a counter for 6–8 people", "Great photos of the lantern-lit alleys"],
    tip: "Some stalls have a small seat charge. If a place is full, just try the next door."
  },
  {
    id: "goldengai", name: "Golden Gai", ja: "ゴールデン街", area: "Shinjuku", rain: true, late: true, who: ["solo"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/2024-10-20_Shinjuku_Golden_Gai_at_night.jpg/960px-2024-10-20_Shinjuku_Golden_Gai_at_night.jpg", "page": "https://commons.wikimedia.org/wiki/File:2024-10-20_Shinjuku_Golden_Gai_at_night.jpg", "by": "Alexkom000", "lic": "CC BY 4.0"},
    cats: ["night", "culture"], lat: 35.6940, lng: 139.7046, dur: 90, time: "night", cost: "¥¥",
    hours: "About 20:00–late",
    history: "About 200 tiny bars packed into six narrow alleys, built after the war. Each bar seats only five to ten people and has its own theme — film, punk, literature, jazz. Writers and artists have drunk here for decades.",
    highlights: ["Bar-hop: one drink each in two or three bars", "Every bar has a unique owner and theme", "Hanazono Shrine right next door"],
    tip: "Many bars have a cover charge (often ¥500–1,000) — it's usually written on the door. Look for 'Welcome' or English menus."
  },
  {
    id: "tmg", name: "Tokyo Metropolitan Government Building", ja: "東京都庁展望室", area: "Shinjuku", rain: true, late: true, who: ["kids", "easy", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Tokyo_Metropolitan_Government_Building_2024.jpg/960px-Tokyo_Metropolitan_Government_Building_2024.jpg", "page": "https://commons.wikimedia.org/wiki/File:Tokyo_Metropolitan_Government_Building_2024.jpg", "by": "Kakidai", "lic": "CC BY-SA 4.0"},
    cats: ["view"], lat: 35.6896, lng: 139.6917, dur: 60, time: "evening", cost: "Free",
    hours: "Observatory about 9:30–22:00",
    history: "Tokyo's city hall, designed by Kenzo Tange and completed in 1991. Its twin towers were inspired by Gothic cathedrals. The 45th-floor observatory at 202 m is completely free.",
    highlights: ["Free night view over Shinjuku's skyscrapers", "Mt. Fuji on clear winter days", "Evening projection-mapping show on the building's wall"],
    tip: "The best free view in Tokyo. Go just after sunset."
  },
  {
    id: "gyoen", name: "Shinjuku Gyoen Garden", ja: "新宿御苑", closed: [1], yearEnd: "12-29/01-03", openDaily: ["03-25/04-24", "11-01/11-15"], area: "Shinjuku", who: ["kids", "couple", "easy"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Shinjuku_Gyoen_National_Garden_-_sakura_3.JPG/960px-Shinjuku_Gyoen_National_Garden_-_sakura_3.JPG", "page": "https://commons.wikimedia.org/wiki/File:Shinjuku_Gyoen_National_Garden_-_sakura_3.JPG", "by": "Kakidai", "lic": "CC BY-SA 3.0"},
    cats: ["nature"], lat: 35.6852, lng: 139.7100, dur: 90, time: "any", cost: "¥",
    hours: "About 9:00–16:00 (longer in summer) · closed Mondays",
    history: "Once the estate of the Naito samurai family in the Edo period, it became an imperial garden in 1906 and opened to the public in 1949. It mixes a French formal garden, an English landscape garden and a traditional Japanese garden.",
    highlights: ["Over 1,000 cherry trees (one of the best sakura spots)", "Japanese garden with a teahouse", "Wide lawns for a picnic break", "Greenhouse with tropical plants"],
    tip: "A peaceful break from Shinjuku's crowds. Alcohol is not allowed inside."
  },
  {
    id: "shimokita", name: "Shimokitazawa", ja: "下北沢", gq: "下北沢駅", area: "Shimokitazawa", who: ["solo", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Shimokitazawa_Street_2015.jpg/960px-Shimokitazawa_Street_2015.jpg", "page": "https://commons.wikimedia.org/wiki/File:Shimokitazawa_Street_2015.jpg", "by": "Aw1805", "lic": "CC BY-SA 4.0"},
    cats: ["pop", "food"], lat: 35.6618, lng: 139.6680, dur: 150, time: "any", cost: "¥",
    hours: "Shops about 12:00–20:00",
    history: "A bohemian neighborhood of small theaters, live music clubs and vintage shops. After the railway was moved underground in 2013, the old track line became a long strip of new shops, cafés and green space.",
    highlights: ["Vintage and used clothing shops (Japan's best)", "Record shops and tiny live houses", "Curry — Shimokita is famous for its curry shops", "Reload and Bonus Track — new shopping areas on the old railway"],
    tip: "Shops open late (around noon). Come for lunch and stay until dinner."
  },
  {
    id: "gotokuji", name: "Gotokuji (Lucky Cat Temple)", ja: "豪徳寺", gq: "豪徳寺", area: "Setagaya", early: true, who: ["solo", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Gotokuji.jpg/960px-Gotokuji.jpg", "page": "https://commons.wikimedia.org/wiki/File:Gotokuji.jpg", "by": "Akonnchiroll", "lic": "CC BY-SA 4.0"},
    cats: ["temple", "culture"], lat: 35.6488, lng: 139.6474, dur: 60, time: "any", cost: "Free",
    hours: "About 6:00–17:00",
    history: "Said to be the birthplace of the maneki-neko, the beckoning cat. In the 17th century a cat at this small temple waved to a passing lord, Ii Naotaka. He came inside just before a thunderstorm hit — and in thanks he made it his family temple. Visitors leave cat figurines to thank the cat for their wishes coming true.",
    highlights: ["Thousands of white maneki-neko figures lined up", "A three-story pagoda with cats carved into it", "Quiet residential streets around it"],
    tip: "Ride the small Tokyu Setagaya Line tram to Miyanosaka station — part of the fun."
  },
  {
    id: "inokashira", name: "Kichijoji & Inokashira Park", ja: "吉祥寺・井の頭公園", gq: "井の頭恩賜公園", area: "Kichijoji", early: true, who: ["kids", "couple", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Inokasirakoen-1.JPG/960px-Inokasirakoen-1.JPG", "page": "https://commons.wikimedia.org/wiki/File:Inokasirakoen-1.JPG", "by": "江戸村のとくぞう (Edomura no Tokuzo)", "lic": "CC BY-SA 3.0"},
    cats: ["nature", "food"], lat: 35.6997, lng: 139.5733, dur: 150, time: "any", cost: "Free",
    hours: "Park always open",
    history: "Opened in 1917, the park surrounds Inokashira Pond, the source of the Kanda River — which supplied drinking water to Edo for centuries. Kichijoji is often voted one of Tokyo's best places to live.",
    highlights: ["Rent a swan boat on the pond", "Harmonica Yokocho — tiny alleys of bars and food stalls by the station", "Benzaiten shrine on the pond"],
    tip: "Combine with the Ghibli Museum at the south end of the park."
  },
  {
    id: "ghibli", name: "Ghibli Museum, Mitaka", ja: "三鷹の森ジブリ美術館", closed: [2], yearEnd: true, gq: "三鷹の森ジブリ美術館", area: "Kichijoji", rain: true, who: ["kids"], book: "must", bookUrl: "https://www.ghibli-museum.jp/",
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Ghibli_Museum_2024.JPG/960px-Ghibli_Museum_2024.JPG", "page": "https://commons.wikimedia.org/wiki/File:Ghibli_Museum_2024.JPG", "by": "Fotointheworld", "lic": "CC BY 4.0"},
    cats: ["pop", "culture"], lat: 35.6962, lng: 139.5704, dur: 120, time: "any", cost: "¥¥",
    hours: "10:00–18:00 · closed Tuesdays · tickets in advance only",
    history: "Designed by animation director Hayao Miyazaki and opened in 2001. It is built like a storybook house with winding stairs and hidden doors, showing how animation is made. There is no fixed route — the museum asks you to get lost.",
    highlights: ["The rooftop garden robot soldier", "A short film shown only at this museum", "Rooms showing the animator's desk and sketches"],
    tip: "Tickets are NOT sold at the door — they go on sale online about a month ahead and sell out fast."
  },
  {
    id: "kagurazaka", name: "Kagurazaka", ja: "神楽坂", gq: "神楽坂", area: "Kagurazaka", late: true, who: ["solo", "couple"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/KagurazakaStreet.JPG/960px-KagurazakaStreet.JPG", "page": "https://commons.wikimedia.org/wiki/File:KagurazakaStreet.JPG", "by": "PHGCOM", "lic": "CC BY-SA 4.0"},
    cats: ["culture", "food"], lat: 35.7020, lng: 139.7405, dur: 90, time: "evening", cost: "¥¥",
    hours: "Shops about 11:00–21:00",
    history: "A hillside district that was a geisha area in the early 20th century. Cobblestone lanes and old restaurants remain hidden behind the main street. Because the French school is nearby, it is also known as Tokyo's 'Little Paris' with many French bistros.",
    highlights: ["Hyogo-yokocho cobblestone lane", "Akagi Shrine, redesigned by architect Kengo Kuma", "Japanese sweets shops and French bakeries"],
    tip: "Good for a calm dinner — the side alleys have small restaurants with set menus."
  },
  {
    id: "rikugien", name: "Rikugien Garden", ja: "六義園", yearEnd: "12-29/01-01", area: "Komagome", who: ["solo", "couple", "easy", "budget"],
    photo: {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Rikugien-10-2009-fujishirotoge02.jpg/960px-Rikugien-10-2009-fujishirotoge02.jpg", "page": "https://commons.wikimedia.org/wiki/File:Rikugien-10-2009-fujishirotoge02.jpg", "by": "Nesnad", "lic": "CC BY-SA 3.0"},
    cats: ["nature", "culture"], lat: 35.7330, lng: 139.7466, dur: 75, time: "any", cost: "¥",
    hours: "9:00–17:00",
    history: "Created in 1702 by Yanagisawa Yoshiyasu, a powerful adviser to the shogun. The garden recreates 88 scenes from famous Japanese poems around a pond — a walk through classical literature.",
    highlights: ["Huge weeping cherry tree (late March)", "Autumn leaves around the pond (late Nov – early Dec)", "Teahouse with matcha and sweets"],
    tip: "One of the most beautiful classic gardens in Tokyo, and usually not crowded."
  }
];

window.CAT_ICONS = {
  temple: "⛩️", culture: "🏯", food: "🍣", view: "🗼",
  nature: "🌸", pop: "🎮", night: "🏮", experience: "✨"
};

// Model plans, in the order you walk them. start = suggested start hour.
// group: day = a full themed day / rain = a full day mostly indoors /
//        morning, night = a short outing you add to the start or end of a day.
// Texts (title / description) live in i18n/<lang>.js
window.PLANS = [
  { id: "classic",  icon: "🗾", tags: ["culture", "view", "pop"], start: 9,  stops: ["sensoji", "tokyostation", "ginza", "shibuya", "shibuyasky"] },
  { id: "temples",  icon: "⛩️", tags: ["temple", "culture"],      start: 11,  stops: ["meiji", "gotokuji", "zojoji", "tokyotower"] },
  { id: "shitamachi", icon: "🏮", tags: ["culture", "temple", "food"], start: 9, stops: ["sensoji", "kappabashi", "ueno", "nezu", "yanaka"] },
  { id: "history",  icon: "🏯", tags: ["culture"],                 start: 9,  stops: ["imperial", "ueno", "ryogoku"] },
  { id: "food",     icon: "🍣", tags: ["food"],                    start: 8,  stops: ["tsukiji", "hamarikyu", "ginza", "ameyoko", "tsukishima"] },
  { id: "pop",      icon: "🎮", tags: ["pop"],                     start: 11, stops: ["akihabara", "takeshita", "shibuya", "shibuyasky"] },
  { id: "architecture", icon: "🏙️", tags: ["view", "culture"],    start: 10, stops: ["tokyostation", "roppongi", "takeshita", "tmg"] },
  { id: "gardens",  icon: "🌸", tags: ["nature"],                  start: 9,  stops: ["rikugien", "imperial", "hamarikyu"] },
  { id: "night",    icon: "🌃", tags: ["night", "food", "view"],   start: 14, stops: ["gyoen", "tmg", "omoide", "goldengai"] },
  { id: "west",     icon: "🌳", tags: ["pop", "nature"],           start: 10, stops: ["ghibli", "inokashira", "shimokita"] },
  { id: "future",   icon: "🌊", tags: ["experience", "view"],      start: 13, stops: ["teamlab", "odaiba"] },
  { id: "local",    icon: "🐈", tags: ["culture", "food", "night"], start: 12, stops: ["gotokuji", "shimokita", "nakameguro", "ebisu"] },
  { id: "rainMuseums", group: "rain", icon: "☔", tags: ["culture", "pop"], start: 10, stops: ["ueno", "akihabara", "tokyostation", "ginza"] },
  { id: "rainArt",     group: "rain", icon: "🌧️", tags: ["experience", "food"], start: 10, stops: ["teamlab", "tsukishima", "roppongi"] },
  { id: "amMeiji",     group: "morning", icon: "🌳", tags: ["temple", "nature"], start: 7, stops: ["meiji"] },
  { id: "amAsakusa",   group: "morning", icon: "🏮", tags: ["temple"], start: 7, stops: ["sensoji"] },
  { id: "amTsukiji",   group: "morning", icon: "🍣", tags: ["food"], start: 7, stops: ["tsukiji"] },
  { id: "amYanaka",    group: "morning", icon: "🐈", tags: ["temple", "culture"], start: 7, stops: ["nezu", "yanaka"] },
  { id: "pmShinjuku",  group: "night", icon: "🏙️", tags: ["view", "night"], start: 18, stops: ["tmg", "omoide"] },
  { id: "pmShibuya",   group: "night", icon: "🌆", tags: ["view", "pop"], start: 18, stops: ["shibuya", "shibuyasky"] },
  { id: "pmTower",     group: "night", icon: "🗼", tags: ["view", "temple"], start: 18, stops: ["zojoji", "tokyotower"] },
  { id: "pmBars",      group: "night", icon: "🍶", tags: ["night", "food"], start: 19, stops: ["omoide", "goldengai"] },
  { id: "trailEdo",      group: "story", icon: "🏯", tags: ["culture"], start: 9,  stops: ["imperial", "hamarikyu", "zojoji"] },
  { id: "trailShitamachi", group: "story", icon: "🏮", tags: ["culture"], start: 9, stops: ["sensoji", "kappabashi", "ryogoku"] },
  { id: "trailMeiji",    group: "story", icon: "🚂", tags: ["culture"], start: 9,  stops: ["ueno", "tokyostation", "ginza"] },
  { id: "trailSea",      group: "story", icon: "🌊", tags: ["culture", "food"], start: 9, stops: ["tsukiji", "tsukishima", "odaiba"] },
  { id: "trailPostwar",  group: "story", icon: "📻", tags: ["night", "pop"], start: 13, stops: ["ameyoko", "akihabara", "omoide", "goldengai"] },
  { id: "kidsUeno",      group: "who", who: "kids", icon: "🦖", tags: ["culture"], start: 9, stops: ["ueno", "ameyoko", "skytree"] },
  { id: "kidsBay",       group: "who", who: "kids", icon: "🌈", tags: ["experience"], start: 10, stops: ["teamlab", "odaiba"] },
  { id: "kidsGhibli",    group: "who", who: "kids", icon: "🛶", tags: ["pop", "nature"], start: 10, stops: ["ghibli", "inokashira"] },
  { id: "soloStroll",    group: "who", who: "solo", icon: "🚶", tags: ["culture"], start: 9, stops: ["nezu", "yanaka", "ueno"] },
  { id: "soloMarket",    group: "who", who: "solo", icon: "🍣", tags: ["food"], start: 8, stops: ["tsukiji", "hamarikyu", "ginza"] },
  { id: "coupleSunset",  group: "who", who: "couple", icon: "🌇", tags: ["view", "nature"], start: 13, stops: ["hamarikyu", "zojoji", "tokyotower"] },
  { id: "coupleCanal",   group: "who", who: "couple", icon: "🍶", tags: ["night", "food"], start: 15, stops: ["nakameguro", "ebisu"] },
  { id: "budgetDay",     group: "who", who: "budget", icon: "💸", tags: ["culture", "pop"], start: 9, stops: ["meiji", "takeshita", "shibuya", "tmg"] },
  { id: "easyDay",       group: "who", who: "easy", icon: "🐢", tags: ["food", "culture"], start: 10, stops: ["tokyostation", "ginza", "hamarikyu"] }
];
