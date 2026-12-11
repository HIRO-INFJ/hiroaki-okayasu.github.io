// Things that differ by region, shown at the top of the Tips tab (Tokyo uses the main tips only).
// Checked 2026-12-11: Yui Rail accepts Suica and the other national IC cards (since 2020; top-ups at the station
// office, not ticket machines). Whether buses (Okinawa) and trams (Hakodate) take them is left as "check".
window.REGION_TIPS = {
  kyoto: {
    en: ['🚌 City buses reach most sights but get packed and slow toward Kiyomizu-dera and Kinkaku-ji. Mix in the subway and the Keihan, Hankyu and JR lines, and walk short hops — it is often faster.',
      '🌅 Famous temples are calm only early in the morning. Fushimi Inari\'s gates can be walked at any hour.',
      '🙏 In Gion, signs ban walking into private lanes and photographing maiko without permission. Keep to the main streets and let them pass.',
      '🗓️ Cherry blossom (late March – early April) and autumn leaves (mid-November – early December) are the busiest weeks: book rooms early.'],
    ja: ['🚌 市バスは観光地を広く結びますが、清水寺・金閣寺方面は混んで遅れがち。地下鉄・京阪・阪急・JRと組み合わせ、近い所は歩いた方が早いことも多いです。',
      '🌅 有名なお寺が静かなのは朝早くだけ。伏見稲荷の鳥居は時間を問わず歩けます。',
      '🙏 祇園には、私道への立ち入りや舞妓さんの無断撮影を禁じる掲示があります。表通りを歩き、道を譲りましょう。',
      '🗓️ 桜（3月下旬〜4月上旬）と紅葉（11月中旬〜12月上旬）はいちばん混む時期。宿は早めに。'] },
  osaka: {
    en: ['🧍 On escalators many people in Osaka stand on the right — the opposite of Tokyo. Today stations ask everyone to stand still on both sides.',
      '🚇 The Midosuji subway line is the backbone: Umeda (Kita, north) – Namba (Minami, south) – Tennoji. Kita is offices and department stores, Minami is neon and street food.',
      '🍢 At kushikatsu places, never double-dip in the shared sauce. Use the cabbage to scoop more.',
      '🚃 Kyoto, Nara and Kobe are easy day trips by train.'],
    ja: ['🧍 大阪ではエスカレーターの右側に立つ人が多いです（東京と逆）。今はどこでも、両側に立って歩かないよう呼びかけられています。',
      '🚇 地下鉄御堂筋線が背骨。梅田（キタ）〜なんば（ミナミ）〜天王寺を南北に結びます。キタはオフィスと百貨店、ミナミはネオンと食い倒れの街。',
      '🍢 串カツ屋では共用のソースに二度づけしないのが決まり。足りなければキャベツですくいます。',
      '🚃 京都・奈良・神戸へは電車で日帰りできます。'] },
  fukuoka: {
    en: ['✈️ The airport is right next to the city: the subway reaches Hakata Station in two stops and continues to Tenjin.',
      '🏮 Yatai (street stalls) open in the evening. Order a drink and a dish or two, do not linger when people are waiting, and note that stalls have no toilets — use public ones nearby.',
      '🍜 Ramen shops ask how firm you want the noodles (barikata = very firm). When you finish the noodles, order kaedama — a refill — and keep the soup.'],
    ja: ['✈️ 空港が街のすぐそば。地下鉄で博多駅まで2駅、そのまま天神へ行けます。',
      '🏮 屋台は夕方から。飲み物と1〜2品を頼み、待つ人がいたら長居しないのがマナー。屋台にトイレはないので近くの公衆トイレを。',
      '🍜 ラーメン店では麺のかたさを聞かれます（バリカタ＝とても硬め）。麺を食べ終えたら、スープを残して替え玉を。'] },
  okinawa: {
    en: ['🚗 Outside Naha a rental car is the usual way around. In Naha, the Yui Rail monorail takes Suica and the other national IC cards (top up at the station office, not the ticket machines). Check before relying on IC cards on buses — the local card is OKICA.',
      '🌀 Typhoon season is roughly June to October; flights and ferries can stop, so leave some slack in the plan.',
      '🌊 The sun is strong all year. Do not step on coral, and swim at beaches with nets and lifeguards in summer (box jellyfish).',
      '🙏 Utaki are sacred places of prayer. Stay out of roped-off areas and keep your voice down.'],
    ja: ['🚗 那覇の外はレンタカーが基本。那覇市内のゆいレールは Suica など全国の交通系ICで乗れます（入金は窓口などで。券売機では不可）。バスで使えるかは事前に確認を。地元のカードは OKICA です。',
      '🌀 台風はおおむね6〜10月。飛行機やフェリーが止まることもあるので、予定に余裕を。',
      '🌊 一年中日差しが強いです。サンゴを踏まないこと。夏はクラゲよけネットと監視員のいるビーチで泳ぎましょう（ハブクラゲ）。',
      '🙏 御嶽（うたき）は祈りの場です。立入禁止の場所には入らず、静かに。'] },
  hokkaido: {
    en: ['🗺️ Hokkaido is huge. Sapporo to Hakodate takes most of a morning by limited express — plan one city per day and sleep where you end up.',
      '❄️ From about December to March pavements are icy: wear shoes with grip, walk with small steps, and think twice before driving on snow if you are not used to it.',
      '🚗 Biei, Furano and the lakes are much easier by car; trains and buses run, but not often.',
      '🧥 Even in summer, mornings and evenings can be cool — bring a layer.'],
    ja: ['🗺️ 北海道は広いです。札幌〜函館は特急で半日がかり。1日1都市を目安に、その日の終わりに泊まりましょう。',
      '❄️ 12月ごろから3月ごろまでは歩道が凍ります。滑りにくい靴で、小さな歩幅で。雪道の運転に慣れていなければ無理をしないで。',
      '🚗 美瑛・富良野や湖は車がずっと楽です。電車・バスもありますが本数が少なめ。',
      '🧥 夏でも朝晩は冷えることがあります。羽織るものを1枚。'] }
};
