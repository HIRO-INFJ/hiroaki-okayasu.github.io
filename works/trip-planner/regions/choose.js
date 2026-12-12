// "Where should I go?" — one card per region on the Read page, to help pick a first destination by what you want from the trip.
// Character sketches only (no hours, prices or counts).
window.REGION_PICK = {
  tokyo: {
    en: { h: 'The newest and old Edo in one city', who: 'For seeing today\'s Japan, technology and food from all over the world in one trip.', tags: ['Imperial Palace', 'Technology', 'World cuisine'] },
    ja: { h: '最先端と江戸が同じ街に', who: 'いまの日本、テクノロジー、世界中の味を一度に見たい人に。', tags: ['皇居', 'テクノロジー', '世界の料理'] } },
  kyoto: {
    en: { h: 'Temples and gardens of the old capital', who: 'For walking slowly through quiet temples, gardens and old townhouses.', tags: ['Temples & shrines', 'Gardens', 'Matcha & sweets'] },
    ja: { h: '千年の都の寺と庭', who: '静かなお寺や庭、町家の並ぶ通りをゆっくり歩きたい人に。', tags: ['寺と神社', '庭園', '抹茶と和菓子'] } },
  osaka: {
    en: { h: 'Eat, laugh and meet people', who: 'For classic Japanese food and the warmth of easy-going locals.', tags: ['Takoyaki & okonomiyaki', 'Friendly old streets', 'Day trip to Nara'] },
    ja: { h: '食べて、笑って、人に会う', who: '代表的な日本の食べ物と、気さくな人の温かさを感じたい人に。', tags: ['たこ焼き・お好み焼き', '下町の人情', '奈良へ日帰り'] } },
  fukuoka: {
    en: { h: 'Street stalls and ramen, close to the airport', who: 'For a short trip with good food, plus hot springs at Beppu and Yufuin.', tags: ['Yatai stalls', 'Tonkotsu ramen', 'Onsen day trips'] },
    ja: { h: '屋台とラーメン、空港から近い街', who: '短い日程でも、食べ歩きと温泉（別府・由布院）を楽しみたい人に。', tags: ['屋台', '豚骨ラーメン', '温泉へ日帰り'] } },
  okinawa: {
    en: { h: 'Warm islands, a different Japan', who: 'For the sea and the culture of the old Ryukyu Kingdom, a little different from the mainland.', tags: ['Blue sea', 'Ryukyu culture', 'Island hopping'] },
    ja: { h: '暖かい、もうひとつの日本', who: '青い海と、本土とは少しちがう琉球の文化を感じたい人に。', tags: ['青い海', '琉球の文化', '島めぐり'] } },
  hokkaido: {
    en: { h: 'Big nature, vegetables and seafood', who: 'For wide open landscapes and food fresh from the farm and the sea.', tags: ['Seafood & dairy', 'Snow & lakes', 'Open fields'] },
    ja: { h: '大自然と、野菜と海の幸', who: '広い自然の中で、とれたての野菜や海の幸を味わいたい人に。', tags: ['海鮮・乳製品', '雪と湖', '広い畑'] } },
  other: {
    en: { h: 'Day trips from Tokyo', who: 'For staying in Tokyo and heading out to hot springs and World Heritage sites.', tags: ['Nikko', 'Hakone', 'Mt Fuji'] },
    ja: { h: '東京から日帰りで', who: '東京に泊まって、温泉や世界遺産へ足をのばしたい人に。', tags: ['日光', '箱根', '富士山'] } }
};

// A few questions → a recommended region. Each answer adds points to regions; highest total wins (ties: region order).
window.REGION_QUIZ = [
  { en: 'What do you most want to do?', ja: '旅でいちばんしたいことは？', a: [
    { en: 'Eat my way around', ja: '食べ歩き', p: { osaka: 3, fukuoka: 2 } },
    { en: 'Temples and gardens', ja: 'お寺や庭をめぐる', p: { kyoto: 3, other: 1 } },
    { en: 'Be out in nature', ja: '自然の中で過ごす', p: { hokkaido: 3, okinawa: 2, other: 1 } },
    { en: 'City life and the latest things', ja: '都会と最先端', p: { tokyo: 3, osaka: 1 } } ] },
  { en: 'Do you want to take it slow?', ja: 'ゆっくり過ごしたい？', a: [
    { en: 'Yes, slow and easy', ja: 'はい、のんびりしたい', p: { okinawa: 2, hokkaido: 1, kyoto: 1 } },
    { en: 'No, I want to see a lot', ja: 'いいえ、たくさん回りたい', p: { tokyo: 2, osaka: 1, fukuoka: 1 } } ] },
  { en: 'Do you want to feel a different culture?', ja: '異文化を感じてみたい？', a: [
    { en: 'Yes — a Japan unlike the mainland', ja: 'はい、本土とちがう日本を', p: { okinawa: 3, hokkaido: 1 } },
    { en: 'No — classic Japan', ja: 'いいえ、王道の日本がいい', p: { kyoto: 2, tokyo: 1, osaka: 1 } } ] },
  { en: 'What weather do you like?', ja: 'どんな気候がいい？', a: [
    { en: 'Warm', ja: '暖かい所', p: { okinawa: 2, fukuoka: 1 } },
    { en: 'Cool, or snow', ja: '涼しい所・雪', p: { hokkaido: 2 } },
    { en: 'Either is fine', ja: 'どちらでも', p: {} } ] },
  { en: 'How long is your trip?', ja: '日数は？', a: [
    { en: '1–2 days', ja: '1〜2日', p: { fukuoka: 2, tokyo: 1, osaka: 1, other: 1 } },
    { en: '3 days or more', ja: '3日以上', p: { hokkaido: 2, okinawa: 2, kyoto: 1 } } ] }
];
