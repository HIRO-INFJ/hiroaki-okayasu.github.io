// Tokyo experiences (2) — make and learn with your hands: craft workshops. Loaded after tokyo-exp1.js; merges into its globals.
// Facts checked 2026-12-12: each workshop's official page (Sumida Edo Kiriko-kan /taiken, Shinohara Maruyoshi Furin /about and
// /workshopContents, Ganso Shokuhin Sample-ya /experience/kappa_menu1 and /shop/kappabashi, Tsugu Tsugu /workshop and /company/access,
// Some no Sato Ochiai /contents/category/trial, Domyo kdomyo.com history and Kagurazaka pages, Ozu Washi /workshop.html, /history.html,
// /archives.html), GO TOKYO workshop listings, Shinjuku City pages on Some no Komichi, Japanese Wikipedia (Edo kiriko), rurubu (wax technique).
// Shops on their Tabelog pages (open, no closure notice, founding year and closing days from the page).
// Photos: Wikimedia Commons (several show the craft, not the workshop itself). Coordinates: GSI address search for each official address.
// Left out after checking: wagashi / tea-ceremony / soba-making / indigo classes (only found on booking-agency pages, no official page
// to confirm), Mataro doll workshop (company just moved; class status unclear).
(function () {
  const R = 'tokyo';
  window.REGION_TEXT = window.REGION_TEXT || {};
  for (const l of ['en', 'ja']) window.REGION_TEXT[l] = window.REGION_TEXT[l] || { spots: {}, plans: {}, areas: {} };
  const TE = window.REGION_TEXT.en, TJ = window.REGION_TEXT.ja;

  const P = (src, page, by, lic) => ({ src, page, by, lic });
  const shop = (name, ja, kind, url, what) => ({ name, ja, kind, url, what });
  const make = (en, ja) => { window.SPOTS.push(Object.assign({ region: R, rain: true, yearEnd: true, book: 'rec' }, en)); TJ.spots[en.id] = ja; };

  // ---------- Glass ----------
  make({
    id: 'tky_m_kiriko', local: true, name: 'Cut your own Edo kiriko glass (Sumida Edo Kiriko-kan)', ja: '江戸切子づくり（すみだ江戸切子館）', gq: 'すみだ江戸切子館', area: 'Kinshicho',
    cats: ['experience', 'culture'], lat: 35.7012, lng: 139.8130, dur: 120, time: 'any', cost: '¥¥', who: ['couple', 'solo'], closed: [0, 1],
    bookUrl: 'https://airrsv.net/edokiriko-workshop/calendar',
    photo: P('https://upload.wikimedia.org/wikipedia/commons/c/c6/Edokiriko.jpg', 'https://commons.wikimedia.org/wiki/File:Edokiriko.jpg', 'TCK-hp', 'CC BY-SA 3.0'),
    hours: 'Shop 10:00–17:00, closed Sundays, Mondays and over New Year · workshops 10:30, 13:00 and 15:00 (90 min, by reservation)',
    history: "Edo kiriko is traditionally dated to 1834, when Kagaya Kyubei, a glass dealer in Edo's Odenmacho, began cutting patterns into glass with emery. After the Meiji era, craftsmen and techniques from Satsuma brought in coloured overlay glass (iro-kise). It became a national traditional craft in 2002, and most makers today work in Koto and Sumida wards — this workshop-shop sits in one of the craft's home districts, a few minutes from Kinshicho Station.",
    highlights: ['Cutting a pattern into your own glass on a real grinding wheel', 'A practice cut before the real one', 'A shop full of finished Edo kiriko to compare patterns', 'Taking your glass home the same day'],
    tip: "Book online on the official reservation calendar (adults and middle-school students: 90 minutes, ¥5,000 plus tax, materials included; up to four people per slot). Children from 4th grade can do a 60-minute version, booked by phone on weekdays. GO TOKYO lists Japanese and English support — mention it when you book.",
    insider: "The session runs machine explanation → choosing a glass → practice cut → real cut, so you are not expected to arrive with skills. Before you start, look at the finished pieces in the shop: classic Edo patterns include yarai (bamboo fence), kiku (chrysanthemum), asa-no-ha (hemp leaf) and nanako (fish roe), and picking one simple motif works better than an ambitious design. Edo kiriko's coloured layer is thin and vivid, so even straight cuts show up crisply as clear lines through the colour.",
    shops: [
      shop('Coffee Tommy', '珈琲専門店 トミィ', 'cafe', 'https://tabelog.com/tokyo/A1312/A131201/13007983/', 'Kissaten north of Kinshicho Station since 1974, known for old-style hotcakes cooked on a copper griddle. Open Tuesday to Friday only.'),
      shop('Sumida Coffee', 'すみだ珈琲', 'cafe', 'https://tabelog.com/tokyo/A1312/A131201/13120781/', 'Neighbourhood coffee shop in Taihei, open since 2010, where your coffee can come in Edo kiriko glassware — a nice follow-up to the workshop. Weekdays only.')
    ]
  }, {
    name: '江戸切子づくり（すみだ江戸切子館）', hours: 'ショップ 10:00〜17:00、日・月曜と年末年始休み · 体験は10:30／13:00／15:00の予約制（90分）',
    history: "江戸切子は1834年、江戸・大伝馬町のガラス問屋、加賀屋久兵衛が金剛砂でガラスに模様を彫ったのが始まりとされます。明治以降、薩摩切子の職人と技法が伝わり、色被せガラスが使われるようになりました。2002年に国の伝統的工芸品に指定。今も江東区・墨田区が産地の中心で、この館は錦糸町駅から歩いて数分の、まさに地元にあります。",
    highlights: ['本物の機械（ダイヤモンドホイール）で自分のグラスに模様を彫る', '本番の前に練習カットがある', '店内の江戸切子を見比べて柄を選べる', '仕上がったグラスはその日に持ち帰り'],
    tip: "公式の予約カレンダーから予約します（中学生以上・90分・5,000円＋税、材料費込み、1枠4名まで）。小学4年生以上の子ども向けに60分の体験もあり、こちらは平日に電話で予約。GO TOKYOでは日本語・英語対応とされているので、英語希望は予約時に伝えてください。",
    insider: "流れは「機械の説明→グラス選び→練習カット→本番カット」。腕に自信がなくても大丈夫です。始める前に店内の完成品をよく見てください。矢来・菊・麻の葉・魚子（ななこ）など江戸の定番柄があり、凝った図案より簡単な柄を一つ選ぶほうがきれいに仕上がります。江戸切子の色ガラスの層は薄くあざやかなので、まっすぐな線を彫るだけでも透明な線がくっきり浮かびます。",
    shopNotes: ["1974年創業、錦糸町駅北口の老舗喫茶。銅板で焼く昔ながらのホットケーキで知られます。営業は火〜金曜のみ。", "2010年から太平にある街の珈琲店。江戸切子のグラスで珈琲が出てくることがあり、体験の後に寄るのにぴったりです。平日のみ営業。"]
  });

  make({
    id: 'tky_m_furin', local: true, name: 'Paint an Edo wind chime (Shinohara Maruyoshi Furin)', ja: '江戸風鈴の絵付け（篠原まるよし風鈴）', gq: '篠原まるよし風鈴', area: 'Shin-Okachimachi',
    cats: ['experience', 'culture'], lat: 35.7067, lng: 139.7812, dur: 60, time: 'any', cost: '¥', who: ['kids', 'couple', 'budget'], closed: [1],
    bookUrl: 'https://www.edo-fuurin.com/workshopContents?name=0',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Edo-Hurin.jpg/960px-Edo-Hurin.jpg', 'https://commons.wikimedia.org/wiki/File:Edo-Hurin.jpg', 'Vindlys', 'CC BY-SA 4.0'),
    hours: 'Reception 10:30–18:00 · closed Mondays and over New Year (also some summer days — see the shop notices)',
    history: "Glass wind chimes were once rare treasures for daimyo and rich merchants and only reached ordinary people in the late Edo period. The Shinohara family has carried the hand-blown technique down the generations; Shinohara Yoshiharu, a leading figure of the craft, gave these chimes the name 'Edo furin'. The family workshop and shop sit inside Satake Shopping Street, a covered shotengai a short walk from Shin-Okachimachi Station.",
    highlights: ['Choosing a chime by its sound', 'Painting the glass from the inside', 'Adding the paper strip (tanzaku) and taking it home boxed', 'Satake Shopping Street around the shop'],
    tip: "Painting is by reservation through the shop's form or by phone (¥2,200 from April 2026; about 30–90 minutes). The form is not a confirmed booking until the shop emails back, which can take until the next day. Glass-blowing sessions are also offered — see the official page. The painting room is upstairs; speak to the shop staff on the ground floor first.",
    insider: "No two Edo furin ring the same, because each is blown freehand in the air without a mould — so the workshop starts by letting you pick the one whose sound you like. Look at the mouth: the rim is left jagged on purpose. It is ground on a whetstone after cooling, and that rough edge is what the striker rubs against to make the sound. You paint on the inside of the glass, which keeps the colours glossy; the shop says good inside-painting takes at least three years to learn, and blowing a good-sounding bell about ten.",
    season: "In summer, wind chimes hang everywhere in old Tokyo; the shop also lists summer closure days, so check before going in August–September.",
    shops: [
      shop('Kabuki', '蕪木', 'cafe', 'https://tabelog.com/tokyo/A1311/A131101/13242617/', 'Quiet coffee-and-chocolate house in Misuji, next to Satake: beans and chocolate on the ground floor, a hushed café upstairs. Groups of three or more cannot be seated; closed Mondays and Tuesdays.')
    ]
  }, {
    name: '江戸風鈴の絵付け（篠原まるよし風鈴）', hours: '受付 10:30〜18:00 · 月曜と年末年始休み（夏にも休業日あり。店のお知らせを確認）',
    history: "ガラスの風鈴は、かつて大名や豪商が珍重した品で、庶民に広まったのは江戸時代後期です。篠原家はその宙吹きの技を代々受け継ぎ、職人の第一人者・篠原儀治さんが「江戸風鈴」と名付けました。工房兼店舗は、新御徒町駅から歩いてすぐ、アーケードの佐竹商店街の中にあります。",
    highlights: ['音を聞いて風鈴を選ぶ', 'ガラスの内側から絵を描く', '短冊を付け、箱に入れて持ち帰る', 'まわりの佐竹商店街'],
    tip: "絵付けは店の予約フォームか電話で予約します（2026年4月から2,200円、所要約30〜90分）。フォームは送っただけでは予約完了ではなく、店からの返信メールで確定します（最短で翌日）。ガラス吹きの体験もあります（公式ページ参照）。絵付けは2階なので、まず1階の店の人に声をかけてください。",
    insider: "江戸風鈴は型を使わない宙吹きなので、同じ音のものは二つとありません。だから体験はまず「気に入った音」の風鈴を選ぶところから始まります。口の部分を見てください。わざとギザギザに残してあり、冷めてから砥石で削ったこのギザギザに舌（ぜつ）の糸がこすれて音が鳴ります。絵は内側から描くので色につやが出ます。店によると、内側の絵付けは最低3年、いい音の玉を吹けるまでは10年ほどかかるそうです。",
    season: "夏は下町じゅうに風鈴が下がる季節。店には夏の休業日もあるので、8〜9月はお知らせを確かめてから行きましょう。",
    shopNotes: ["佐竹商店街のとなり、三筋にある静かな珈琲とチョコレートの店。1階で豆やチョコレートを売り、2階が喫茶。3人以上は入れません。月・火曜定休。"]
  });

  // ---------- Food & repair ----------
  make({
    id: 'tky_m_sample', name: 'Make a wax food sample (Ganso Shokuhin Sample-ya, Kappabashi)', ja: '食品サンプルづくり（元祖食品サンプル屋 合羽橋店）', gq: '元祖食品サンプル屋 合羽橋店', area: 'Asakusa',
    cats: ['experience', 'pop'], lat: 35.7148, lng: 139.7891, dur: 60, time: 'any', cost: '¥¥', who: ['kids', 'couple'],
    bookUrl: 'https://ganso-sample.rsvsys.jp/',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Tempura_de_Cera_%287595735498%29.jpg/960px-Tempura_de_Cera_%287595735498%29.jpg', 'https://commons.wikimedia.org/wiki/File:Tempura_de_Cera_(7595735498).jpg', 'Daniel Rubio', 'CC BY-SA 2.0'),
    hours: 'Shop 10:00–17:30, open every day except New Year · workshop slots 11:00, 11:30 and 14:00–16:30 (every 30 min)',
    history: "The plastic and wax dishes in Japanese restaurant windows began in the late Taisho to early Showa years. Ganso Shokuhin Sample-ya is the shop of Iwasaki, a maker that has produced them for around 90 years, and it opened this branch in the middle of Kappabashi kitchen-tool street — the restaurant-supply district it grew up with. The hands-on class uses the old wax method that food samples started with.",
    highlights: ['Making two pieces of tempura from wax in warm water', 'Pulling a whole head of lettuce out of a sheet of wax', 'Watching staff demonstrate first', 'Shelves of replica food and gifts in the shop'],
    tip: "Book online (1–4 people; by phone for five or more). The standard class is two tempura and a lettuce, about 40 minutes, ¥3,300 per person, from age 6 (1st grade). Arrive 10 minutes early — late arrivals cannot be waited for. The class is in Japanese only; the shop asks for one interpreter per four participants who don't speak Japanese.",
    insider: "There is no mould: you pour yellow wax onto warm water a little at a time and wrap it round a prepared shrimp or vegetable — keep the 'batter' thin so the filling shows through. The lettuce is the surprise: white wax spread on the water, green layered over it twice, then stretched under water until leaf veins appear and rolled up into a head. Your hands go in hot water, so wear sleeves you can push up to the elbow, and remove detailed nail art. Non-participants are limited to two per group and pay ¥500 to watch.",
    shops: [
      shop('Kikumaru', '菊丸', 'sweets', 'https://tabelog.com/tokyo/A1311/A131102/13092157/', 'Amamidokoro (Japanese sweets café) in Nishi-Asakusa, opened in 2007 by a maker trained at two old dessert houses, for anmitsu and shaved ice. Closed Mondays.')
    ]
  }, {
    name: '食品サンプルづくり（元祖食品サンプル屋 合羽橋店）', hours: '店舗 10:00〜17:30、年末年始以外は無休 · 体験は11:00・11:30・14:00〜16:30（30分おき）',
    history: "飲食店の店先に並ぶ食品サンプルは、大正末から昭和初期に生まれました。元祖食品サンプル屋は約90年サンプルを作ってきた岩崎の店で、外食産業とともに歩んだ「道具の街」かっぱ橋道具街の真ん中に店を構えています。体験では、食品サンプルの始まりである昔ながらの蝋（ろう）の製法を使います。",
    highlights: ['お湯に蝋を流して天ぷらを2つ作る', '1枚の蝋からレタスを丸ごと1個作る', '先にスタッフの実演がある', '店内の食品サンプル雑貨'],
    tip: "オンライン予約（1〜4名。5名以上は電話）。常設メニューは天ぷら2品とレタスで、約40分・1人3,300円、小学1年生から。10分前に受付を。遅れると待ってもらえません。体験は日本語のみで、日本語が難しい人4名につき通訳1名の同伴が必要です。",
    insider: "型は使いません。黄色い蝋を少しずつお湯に流し、エビや野菜をさっと包みます。中身が透けるくらい衣を薄くするのがコツです。圧巻はレタス。お湯に白い蝋を広げ、緑を2回重ね、お湯の中で引き伸ばすと葉脈が現れ、くるくる巻くと1玉になります。お湯に手を入れるので肘までまくれる服で、細かいネイルアートは外して行きましょう。見学だけの人は1組2名まで、有料（500円）です。",
    shopNotes: ["2007年開店、西浅草の甘味処。上野・銀座の老舗甘味処で修業した店主のあんみつとかき氷が人気。月曜定休。"]
  });

  make({
    id: 'tky_m_kintsugi', name: 'Kintsugi with real lacquer (Tsugu Tsugu Asakusa)', ja: '金継ぎ体験（金継ぎつぐつぐ 浅草店）', gq: '金継ぎつぐつぐ 浅草店', area: 'Asakusa',
    cats: ['experience', 'culture'], lat: 35.7093, lng: 139.7940, dur: 120, time: 'any', cost: '¥¥', who: ['couple', 'solo'], closed: [3],
    bookUrl: 'https://kintsugi-girl.com/workshop/',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/%E9%87%91%E7%B6%99%E3%81%8E%EF%BC%88%E6%AC%A0%E3%81%91%E7%9B%B4%E3%81%97%EF%BC%89.jpg/960px-%E9%87%91%E7%B6%99%E3%81%8E%EF%BC%88%E6%AC%A0%E3%81%91%E7%9B%B4%E3%81%97%EF%BC%89.jpg', 'https://commons.wikimedia.org/wiki/File:%E9%87%91%E7%B6%99%E3%81%8E%EF%BC%88%E6%AC%A0%E3%81%91%E7%9B%B4%E3%81%97%EF%BC%89.jpg', 'Haragayato', 'CC BY-SA 4.0'),
    hours: '10:00–18:00 · closed Wednesdays and from 29 December to 3 January',
    history: "Kintsugi repairs broken pottery with urushi lacquer and finishes the seams with gold — a technique handed down since the Muromachi period. Tsugu Tsugu is a kintsugi studio and school with shops in Ebisu, Asakusa and Kyoto; the Asakusa shop is on Asakusa-dori near Komagata, a few minutes from Tawaramachi and Asakusa stations. Besides one-day workshops it runs ongoing classes, where repairing your own broken dish takes months.",
    highlights: ['One real middle step of a lacquer repair', 'Mixing red-iron (bengara) lacquer and dusting on pure gold', 'Old Imari pieces with real damage as your dish', 'Learning the history from a working kintsugi artisan'],
    tip: "Book through the workshop page (the 'traditional kintsugi workshop' uses real urushi and pure gold, about 90 minutes, age 12+ — younger children only with a watching adult). Check prices and which sessions are in English on the booking page; English-speaking teachers are available. A 60-minute 'kintsugi-style' accessory class with synthetic materials is also offered for families worried about lacquer rash.",
    insider: "Real kintsugi cannot be done in a day: lacquer needs days to harden between steps, and a full repair in their classes takes 8–10 or more sessions. So the one-day workshop gives you one middle step — gluing, filling a chip, sabi (lacquer putty) or black lacquer, decided on the day — and then the gold finish on a dish their artisan has prepared almost to the end, mostly damaged Imari pieces about 100 years old. Raw urushi can cause a rash on skin. You can carry your piece home in a special drying box, or collect it (or have it shipped) after it has cured in the shop.",
    shops: [
      shop('Kameju', '亀十', 'sweets', 'https://tabelog.com/tokyo/A1311/A131102/13003655/', 'Wagashi shop near Kaminarimon, said to date from the end of the Taisho era, whose fluffy dorayaki are counted among the three great dorayaki of Tokyo. Expect a queue; closed irregularly.'),
      shop('Lemon Pie', 'レモンパイ', 'sweets', 'https://tabelog.com/tokyo/A1311/A131102/13008621/', 'Tiny cake shop in Kotobuki since 1981 that makes, as the name says, lemon meringue pie. Open Tuesday to Saturday, 12:00–15:30 only.')
    ]
  }, {
    name: '金継ぎ体験（金継ぎつぐつぐ 浅草店）', hours: '10:00〜18:00 · 水曜と12月29日〜1月3日休み',
    history: "金継ぎは、割れた器を漆で直し、継ぎ目を金で飾る技法で、室町時代から伝わるといわれます。つぐつぐは恵比寿・浅草・京都に店を持つ金継ぎの工房・教室で、浅草店は駒形近くの浅草通り沿い、田原町駅・浅草駅から数分です。1日完結のワークショップのほか、自分の割れた器を何か月もかけて直す教室も開いています。",
    highlights: ['本物の漆修理の途中工程を一つ体験', '弁柄漆を練り、純金粉を蒔いて仕上げる', '本当に傷のある古い伊万里の器を使う', '現役の金継ぎ師から歴史も学べる'],
    tip: "ワークショップのページから予約します（本漆・純金粉の「伝統金継ぎワークショップ」は約90分、12歳以上。それより下は保護者の付き添いが条件）。料金と英語対応の回は予約ページで確認を。英語を話せる先生がいます。漆かぶれが心配な家族向けに、合成材料の「金継ぎ風アクセサリーづくり」（約60分）もあります。",
    insider: "本物の金継ぎは1日では終わりません。漆は工程ごとに乾くまで数日かかり、教室で1つ直すのに8〜10回以上通います。だから1日の体験では、接着・欠け埋め・錆漆・黒漆のどれか一つ（当日決定）を体験し、後半はプロが仕上げ直前まで直した器に金を蒔きます。器は主に100年ほど前の傷ものの伊万里です。生漆は肌につくとかぶれることがあります。器は専用の漆乾燥ボックスで当日持ち帰るか、店で硬化させてから受け取り・配送もできます。",
    shopNotes: ["雷門近くの和菓子店。大正末期の創業といわれ、ふんわりしたどら焼きは東京三大どら焼きの一つに数えられます。行列覚悟で、不定休です。", "1981年から寿にある小さなケーキ店。店名どおりレモンのメレンゲパイの店です。営業は火〜土曜の12:00〜15:30だけ。"]
  });

  // ---------- Textile ----------
  make({
    id: 'tky_m_somekomon', local: true, name: 'Stencil dyeing in the dyers’ town (Some no Sato Ochiai)', ja: '型染め体験（染の里おちあい）', gq: '染の里おちあい', area: 'Nakai',
    cats: ['experience', 'culture'], lat: 35.7152, lng: 139.6897, dur: 150, time: 'any', cost: '¥¥', who: ['solo', 'couple'], closed: [1],
    bookUrl: 'https://reserva.be/futabayoyaku28',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Some_no_Komichi_2026.jpg/960px-Some_no_Komichi_2026.jpg', 'https://commons.wikimedia.org/wiki/File:Some_no_Komichi_2026.jpg', 'Feedmepaperr', 'CC BY-SA 4.0'),
    hours: 'Tue–Sun 11:00–17:00, closed Mondays · stencil-dyeing class Saturdays 13:00 and Sundays 10:00 (some Wednesdays)',
    history: "From the Taisho era, as the city grew, Tokyo's dyers moved up the Kanda River in search of clean water and set up workshops around Waseda, Takadanobaba and Ochiai; until the 1950s cloth was rinsed in the rivers here. Some no Sato Ochiai began as the dye works Futabaen around 1920 and took its present name at its 100th anniversary. Today it sells dyed kimono and goods such as Tokyo some-komon and teaches dyeing to the public.",
    highlights: ['Dyeing a sarasa-pattern table runner with 14 stencils and 7 colours', 'Being taught by the dye workshop’s craftspeople', 'A working dye house in a residential street', 'The Myoshoji River, where cloth was once rinsed'],
    tip: "Book on the official reservation page by the day before (about 2–2.5 hours, ¥4,840 from June 2026, materials included; children under 4th grade with a guardian). Bring an apron. The class page is in Japanese only — ask about English when you book. About four minutes on foot from Nakai Station (Oedo or Seibu Shinjuku Line).",
    insider: "Stencil dyeing (katazome) is about order and patience rather than drawing: each of the 14 stencils carries one part of the design, and you lay them down one colour at a time so the pattern builds up layer by layer. Come in late February for Some no Komichi, when the neighbourhood hangs long dyed cloths across the Myoshoji River — recreating the old scene of cloth being washed in it — and about 100 shops round Nakai Station put up noren made by dyers and students.",
    season: "Some no Komichi, the dyeing festival on the Myoshoji River, is held for three days in late February (in 2026, 20–22 February).",
    shops: [
      shop('Peizan', '洋食の店 ぺいざん', 'food', 'https://tabelog.com/tokyo/A1321/A132104/13061561/', 'Small counter yoshoku diner by Nakai Station, a Showa-era neighbourhood regular for fried shrimp, hamburg steak and curry.')
    ]
  }, {
    name: '型染め体験（染の里おちあい）', hours: '火〜日 11:00〜17:00、月曜休み · 型染め体験は土曜13:00・日曜10:00（水曜は不定期）',
    history: "大正時代以降、都市化が進むと、染色の職人たちは清流を求めて神田川を上り、早稲田・高田馬場・落合のあたりに工房を構えました。昭和30年代まで、ここでは川で反物を洗っていました。染の里おちあいは1920年ごろ創業の染工場「二葉苑」が前身で、創業100年を機に今の名前になりました。今は東京染小紋などの着物や小物を扱い、一般向けの染色教室も開いています。",
    highlights: ['型紙14枚・7色で更紗のテーブルセンターを染める', '染工房の職人が教えてくれる', '住宅街の中の現役の染め工房', '反物を洗っていた妙正寺川'],
    tip: "公式の予約ページから前日までに予約します（約2〜2.5時間、2026年6月から4,840円、材料費込み。小学4年生未満は保護者同伴）。エプロンを持参。案内ページは日本語のみです。中井駅（大江戸線・西武新宿線）から徒歩約4分。",
    insider: "型染めは、絵を描くというより「順番と根気」の手仕事です。14枚の型紙それぞれに図柄の一部が彫られていて、1色ずつ重ねていくと少しずつ模様が浮かび上がります。2月下旬に来るなら「染の小道」へ。妙正寺川に長い反物を渡して、川で反物を洗っていた昔の風景を再現し、中井駅周辺の約100軒の店先に染色作家や学生ののれんが飾られます。",
    season: "妙正寺川を舞台にした「染の小道」は、毎年2月下旬の3日間（2026年は2月20〜22日）。",
    shopNotes: ["中井駅前のカウンターだけの小さな洋食店。エビフライやハンバーグ、カレーで、昭和から地元の人に通われてきた店です。"]
  });

  make({
    id: 'tky_m_kumihimo', local: true, name: 'Braid silk kumihimo with a 1652 cord maker (Domyo Kagurazaka)', ja: '組紐体験（有職組紐 道明 神楽坂）', gq: 'Kumihimo Experience by DOMYO', area: 'Kagurazaka',
    cats: ['experience', 'culture'], lat: 35.7025, lng: 139.7369, dur: 120, time: 'any', cost: '¥¥', who: ['couple', 'solo'],
    bookUrl: 'https://kdomyo.com/pages/experiences',
    photo: P('https://upload.wikimedia.org/wikipedia/commons/8/8e/Kumihimo_a.jpg', 'https://commons.wikimedia.org/wiki/File:Kumihimo_a.jpg', 'Ccassan', 'Public domain'),
    hours: '10:30–18:30 (check the shop calendar for closed days)',
    history: "Domyo has dealt in silk cord at Ikenohata, Ueno, since 1652. In the Edo period most braided cord went on swords as sageo, and samurai themselves studied braiding; when swords were banned after the Meiji Restoration, cord makers turned to obijime, the cord that holds a kimono obi. In 2023 Domyo opened Kumihimo Experience by DOMYO in upper Kagurazaka, a braiding studio with an archive of the craft.",
    highlights: ['Braiding on the same stands and 100% silk thread the artisans use', 'A strap, bracelet or accessory to take home', 'The small kumihimo museum (included in the first-timer course)', 'Domyo’s cords and accessories in the shop'],
    tip: "Book a course on the official experience page: the first-timer course with the museum visit is about 120 minutes; longer courses for more complex braids start at 150 minutes. Check prices there. English workshops are offered. About five minutes from Ushigome-Kagurazaka (Oedo Line) or Kagurazaka (Tozai Line) stations.",
    insider: "Domyo explains that there are three ways to join threads — weaving, knitting and braiding — and they are different structures: in a braid the bundled threads run diagonally and fold back at the edges, so the cord can grow as long as you like. The craft rewards an even rhythm rather than speed; the makers say an unsettled mind shows in the cord. Domyo dyes every one of its own threads, and today's obijime are almost exactly the size of the Edo sword cords they replaced.",
    shops: [
      shop('Baikatei', '梅花亭 神楽坂本店', 'sweets', 'https://tabelog.com/tokyo/A1309/A130905/13040265/', 'Old wagashi shop on upper Kagurazaka, a short walk from the studio, known for playful monaka and seasonal sweets. Closed Wednesdays.'),
      shop('Isuzu', '五十鈴', 'sweets', 'https://tabelog.com/tokyo/A1309/A130905/13023132/', 'Long-running Kagurazaka sweet shop for brown-sugar dorayaki and the buttery Kagurazaka manju. Closed Sundays and holidays.')
    ]
  }, {
    name: '組紐体験（有職組紐 道明 神楽坂）', hours: '10:30〜18:30（休みは店のカレンダーで確認）',
    history: "道明は1652年から上野・池之端で組紐を商ってきた店です。江戸時代、組紐の主な用途は刀の下緒で、武士自身も組紐を研究しました。明治の廃刀令で需要を失うと、組紐商は着物の帯締に活路を見いだしました。2023年、神楽坂の上のほうに、体験と組紐アーカイブを兼ねた「Kumihimo Experience by DOMYO」を開きました。",
    highlights: ['職人と同じ組台と絹100％の糸で組む', 'ストラップやブレスレットを持ち帰る', '組紐ミュージアムの見学（初めての人向けコースに含む）', '店で道明の組紐や小物を見る'],
    tip: "公式の体験ページからコースを予約します。初めての人向けはミュージアム見学付きで約120分、複雑な組み方や長い紐に挑むコースは150分から。料金はページで確認を。英語のワークショップもあります。牛込神楽坂駅（大江戸線）・神楽坂駅（東西線）から徒歩約5分。",
    insider: "道明によると、糸を合わせる技には「織る・編む・組む」の三つがあり、構造がまったく違います。組紐では束ねた糸が斜めに走り、端で折り返して、どこまでも長く伸びていきます。大事なのは速さより同じリズムと手加減で、雑念は紐の出来に出るそうです。道明は糸をすべて自分の工房で染めています。今の帯締は、江戸の刀の下緒とほぼ同じ寸法です。",
    shopNotes: ["工房から歩いてすぐ、神楽坂の上のほうにある老舗和菓子店。遊び心のある最中や季節の和菓子で知られます。水曜定休。", "神楽坂の老舗和菓子店。黒糖風味のどら焼きと、バターが香る「神楽坂饅頭」が人気。日曜・祝日定休。"]
  });

  // ---------- Paper ----------
  make({
    id: 'tky_m_washi', name: 'Make washi paper at a 1653 paper house (Ozu Washi)', ja: '手漉き和紙体験（小津和紙）', gq: '小津和紙', area: 'Nihonbashi',
    cats: ['experience', 'culture'], lat: 35.6888, lng: 139.7762, dur: 75, time: 'any', cost: '¥', who: ['kids', 'budget', 'easy'], closed: [0, 1],
    bookUrl: 'https://www.ozuwashi.net/workshop.html',
    photo: P('https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Ozu_washi-1.jpg/960px-Ozu_washi-1.jpg', 'https://commons.wikimedia.org/wiki/File:Ozu_washi-1.jpg', '江戸村のとくぞう', 'CC BY-SA 4.0'),
    hours: 'Shop Mon–Sat 10:00–18:00, closed Sundays and over New Year · papermaking studio closed Sundays and Mondays',
    history: "In 1653 Ozu Seizaemon Nagahiro, a merchant from Ise-Matsusaka, opened a paper shop in Odenmacho, Edo's merchant quarter — on the very site where the company's building stands today. Ozu Washi sells handmade paper from all over Japan, runs a gallery and classes, and on the ground floor has a small studio where anyone can make a sheet of washi; the third floor holds a free museum of the house's history.",
    highlights: ['Scooping your own sheet of washi in the ground-floor studio', 'Take-home paper the same day', 'The free Ozu Historical Museum on the 3rd floor', 'Floors of washi from all over Japan'],
    tip: "Book at least three days ahead; for two days to the same day, phone the studio (walk-ins if there is space). Basic washi ¥1,000; lace, watermark and design papers ¥1,200–1,500. While the website's form is under maintenance (late 2026), bookings are taken by email — see the official page. Two minutes from Shin-Nihombashi Station (JR Sobu Line, exit 5), five from Kodenmacho and seven from Mitsukoshimae.",
    insider: "Look at the planting by the entrance before you go in: it holds the shrubs whose bark becomes washi. Upstairs, the museum displays some of about 1,000 Ozu family documents registered as Chuo Ward cultural property, plus the abacuses and a senryo-bako (money chest) used in the Edo branch shop. This block of old Odenmacho is also where Edo kiriko is said to have started in 1834.",
    season: "In January 2027 papermakers from Tosa (6–9 Jan) and Yoshino (26–30 Jan) come to run special papermaking sessions; details and booking on the official page.",
    shops: [
      shop('Izumoya', '日本橋いづもや', 'food', 'https://tabelog.com/tokyo/A1302/A130202/13011198/', 'Eel restaurant in Nihonbashi-Hongokucho since 1946, a few minutes’ walk away, for unaju at lunch. Closed Sundays and holidays.')
    ]
  }, {
    name: '手漉き和紙体験（小津和紙）', hours: '店舗 月〜土 10:00〜18:00、日曜・年末年始休み · 手漉き和紙体験工房は日・月曜休み',
    history: "1653年、伊勢松坂出身の小津清左衛門長弘が、江戸の商業地・大伝馬町に紙商を開きました。その場所が、今の本社ビルの建つ所です。小津和紙は全国の手漉き和紙を扱い、ギャラリーや教室も開いています。1階には誰でも和紙を漉ける体験工房、3階には無料の小津史料館があります。",
    highlights: ['1階の工房で自分の和紙を漉く', 'できた和紙はその日に持ち帰り', '3階の無料の小津史料館', '全国の和紙が並ぶ売り場'],
    tip: "3日前までに予約します。2日前〜当日は工房に電話を（空きがあれば当日も可）。和紙体験1,000円、落水紙・透かし・レース和紙1,200円、デザイン和紙1,500円。ウェブのフォームがメンテナンス中（2026年末）のあいだはメールで受け付けています（公式ページ参照）。JR新日本橋駅5番出口から徒歩2分、小伝馬町駅から5分、三越前駅から7分です。",
    insider: "入口の植え込みを見てから入ってください。和紙の原料になる木が植えてあります。3階の史料館では、中央区の文化財に登録された小津家文書約1,000点の一部や、江戸店で使われた算盤・千両箱などが見られます。江戸切子が1834年に生まれたとされるのも、この大伝馬町です。",
    season: "2027年1月は土佐和紙（6〜9日）・吉野和紙（26〜30日）の職人を迎えた特別な紙すき体験があります。詳細と予約は公式ページで。",
    shopNotes: ["1946年創業、日本橋本石町のうなぎ店。歩いて数分で、昼のうな重が人気です。日曜・祝日定休。"]
  });

  // ---------- Plan ----------
  window.PLANS.push(
    { id: 'tky_m_day', region: R, icon: '🎐', tags: ['experience', 'culture'], start: 10, stops: ['tky_m_kintsugi', 'tky_m_sample', 'tky_m_furin', 'tky_torigoe'] }
  );
  Object.assign(TE.plans, {
    tky_m_day: { title: 'Make it yourself in old Tokyo: gold, wax and glass', desc: "Three workshops within walking distance in Taito ward — book all of them ahead, and avoid Mondays (the wind-chime shop is closed) and Wednesdays (the kintsugi shop is closed). Start with a kintsugi session near Kaminarimon, walk to Kappabashi for an afternoon food-sample slot, then head south to Satake Shopping Street to paint an Edo wind chime. Finish at Torigoe Shrine and the side-dish shops of Okazu Yokocho next door." }
  });
  Object.assign(TJ.plans, {
    tky_m_day: { title: '下町で手を動かす1日：金・蝋・ガラス', desc: "台東区の歩いて回れる3つの工房をめぐる日。どれも事前予約を。月曜（風鈴店が休み）と水曜（金継ぎ店が休み）は避けましょう。朝は雷門近くで金継ぎ、かっぱ橋へ歩いて午後の食品サンプルの回へ。南へ下って佐竹商店街で江戸風鈴の絵付けをし、すぐ隣の鳥越神社とおかず横丁で締めくくります。" }
  });

  Object.assign(TJ.areas, {
    Kinshicho: '錦糸町', 'Shin-Okachimachi': '新御徒町', Asakusa: '浅草', Nakai: '中井', Kagurazaka: '神楽坂', Nihonbashi: '日本橋'
  });
})();
