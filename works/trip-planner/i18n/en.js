// English — the base language. Spot texts in English live in spots.js.
window.I18N = window.I18N || {};
window.I18N.en = {
  ui: {
    docTitle: "{r} Trip Planner — pick, plan, go",
    titleHtml: "{r} <span>Trip</span> Planner",
    subtitle: "Pick the places you want to see, or start from a model plan → get a day-by-day plan on the map.",
    tabPick: "Places", tabPlans: "Model plans", tabTrip: "My trip", tabTips: "Transit",
    search: "Search: sushi, temple, ramen…",
    all: "All", count: "{n} places · {p} picked", noMatch: "No places match.",
    add: "+ Add", added: "✓ Added", free: "Free",
    durH: "{h}h", durHM: "{h}h {m}m", durM: "{m}m", min: "{n} min",
    emptyTrip: "Nothing picked yet.<br>Tap <b>+ Add</b> on the places you'd like to visit in <b>Places</b>, or choose a day in <b>Model plans</b>.",
    daysLabel: "Days in {r}", startLabel: "Start time",
    makePlan: "✨ Make my itinerary", replan: "↻ Re-plan automatically",
    share: "🔗 Share link", copyText: "📋 Copy as text",
    tripNote: "{n} places · grouped by area so you don't zig-zag across the city. Times include rough travel.",
    day: "Day {n}", freeDay: "Free day",
    freeDayNote: "Nothing planned — a free day to rest, shop or go back to a favorite. Move places here with the Day menu.",
    route: "Route ↗",
    directions: "Directions ↗", dirFromHere: "Directions from where you are ↗", walk: "walk", train: "train",
    freeTime: "Free time ~{d} — café, shopping or a rest",
    warnMorning: "Best in the morning — try moving it earlier",
    warnEvening: "Best around sunset — try a later start time",
    startDate: "First day",
    dateHint: "Add your travel dates to check which places are closed on which day.",
    closedOn: "Closed that day ({d})",
    fewOpen: "Many shops closed on {d}",
    yearEnd: "May be closed for the New Year holidays — check before going",
    closedNewYear: "Closed for the New Year holidays",
    museumClosed: "The museum is closed on {d} (the park is open)",
    conflictsN: "{n} place(s) fall on a closed day.",
    fixClosed: "↻ Fix by rearranging days",
    fixedT: "Rearranged to avoid closed days",
    autoTitle: "✨ Plan the whole trip for me",
    autoSub: "Choose how many days you have. Each day gets a themed route — no repeats, closed days avoided.",
    autoBtn: "Make my trip",
    autoDone: "Your {n}-day trip is ready",
    welcomeTitle: "Welcome to {r}! 👋",
    welcome1: "Pick the places you like — or let us plan the whole trip.",
    welcome2: "Get a day-by-day route on the map, grouped by area.",
    welcome3: "On the day, tap “Directions” for real train routes in Google Maps.",
    welcomeAuto: "✨ Plan it for me",
    welcomeSelf: "I'll pick myself",
    mapSmall: "Smaller map",
    mapBig: "Bigger map",
    scene_rain: "Rainy day OK",
    scene_early: "Early morning",
    scene_late: "Evening out",
    scene_short: "Under 1 hour",
    rainOk: "rain OK",
    fGoodFor: "Good for",
    g_day: "Full-day plans",
    g_day_sub: "A themed day from morning to evening.",
    g_daytrip: "Day trips",
    g_daytrip_sub: "Out of the city for a day — by train, back by evening.",
    g_rain: "Rainy-day plans",
    g_rain_sub: "Mostly indoors — museums, arcades, food halls.",
    g_morning: "Short morning walks",
    g_morning_sub: "1–2 hours before breakfast or before the day starts. Add one to the start of any day.",
    g_night: "A little evening out",
    g_night_sub: "2–3 hours after dinner time. Add one to the end of any day.",
    addMorning: "+ Add to the morning",
    addEvening: "+ Add to the evening",
    addedToDay: "Added to Day {n}",
    doneAround: "Done around {t}", packed: "a very full day. Consider moving something to another day.",
    earlier: "Earlier", later: "Later", remove: "Remove", moveTip: "Move to another day",
    addedT: "Added {name}", removedT: "Removed {name}", ready: "Itinerary ready",
    linkCopied: "Link copied — send it to your friends", textCopied: "Plan copied as text",
    moved: "Moved to Day {n}", copyPrompt: "Copy this link:",
    tripTextTitle: "{r} trip plan",
    closedWork: "Closed for a period (e.g. renovation) on this date",
    regionTips: "Good to know in {r}",
    transitGuide: "🚃 Getting around {r}: trains, buses, planes", officialSite: "Official site",
    transitNote: "Times are from the operator sites (checked December 2026). Timetables and fares change — check before you go.",
    chooseH: "Where to go? Choosing a region", chooseSub: "Pick where to start by what you want from the trip.", chooseNow: "Now viewing",
    quizStart: "Not sure? Answer 5 quick questions", quizBack: "Back", quizResult: "Our pick for you", quizBest: "We recommend {n}", quizGo: "Explore {n}", quizNext: "Also: {n}", quizAgain: "Start over",
    car: "By car",
    scene_local: "Hidden gems",
    scene_daytrip: "Day trips",
    scene_heritage: "World Heritage",
    scene_onsen: "Hot springs",
    whBadge: "World Heritage",
    whLine: "Part of the World Heritage site “{n}”.",
    tabRead: "Read",
    want: "Want to go",
    readShopsN: "{n} local spots nearby",
    readTitle: "{r}, seen differently",
    readCount: "{n} places · {m} local shops",
    readToday: "Today's story",
    readMore: "Read the story",
    readFamous: "Famous — but did you know?",
    readFamousSub: "The sights everyone sees, and the detail most people walk past.",
    readLocal: "Where locals actually go",
    readLocalSub: "Neighbourhoods and corners that don't make the guidebooks.",
    readExp: "Things to do, not just see",
    readExpSub: "Bathe, watch, make something with your hands.",
    readHeritage: "World Heritage",
    readHeritageSub: "Listed sites — and how to look at them.",
    readOnsen: "Hot springs",
    readOnsenSub: "Towns built around the water.",
    readDaytrip: "A day out of the city",
    readDaytripSub: "By train in the morning, back by night.",
    readShops: "Shops the neighbourhood keeps",
    readShopsSub: "Independent places we checked are still open.",
    nearJitsu: "Nearby stories",
    colophon: "Facts, shops and hours were checked against official pages and current listings; hours change, so check before you go. Photos: Wikimedia Commons.",
    creditsLink: "Photo credits",
    creditsKicker: "Credits",
    creditsTitle: "Photo credits",
    creditsIntro: "All {n} photos come from Wikimedia Commons under free licences (CC BY, CC BY-SA, CC0 or public domain). Each is shown with its author, licence and source page; thumbnails are resized, not otherwise changed.",
    wantOn: "Saved",
    mastSub: "SEEN DIFFERENTLY",
    jpMapLabel: "Map of Japan: where {r} is",
    readIslands: "Ishigaki and the Yaeyama and Miyako islands",
    readIslandsSub: "Islands a flight south of the main island. From Ishigaki, ferries run to Taketomi, Iriomote and Kohama.",
    shopMap: "Map",
    shopNear: "More about {n}",
    kind_food: "Food",
    kind_cafe: "Café",
    kind_sweets: "Sweets",
    kind_bar: "Bar",
    kind_shop: "Shop",
    localBadge: "Local favourite",
    hFind: "Find food nearby", findFood: "All restaurants", findVeg: "Vegetarian", findVegan: "Vegan", findHalal: "Halal", findGluten: "Gluten-free", findNote: "Opens a Google Maps search. What a restaurant offers can change, so check with them before you go.", findSites: "Sites for finding restaurants", siteTabelog: "A major Japanese restaurant guide: reviews and booking", siteHappycow: "Vegetarian and vegan places worldwide", siteHalal: "Halal-friendly restaurants in Japan", siteJnto: "Vegetarian guide by the Japan National Tourism Organization",
    copyManual: "Automatic copying was blocked. Copy the text below: press and hold, or use Ctrl / ⌘ + C.",
    hInsider: "A closer look",
    hSeason: "Best season",
    hShops: "Where locals eat & shop nearby",
    shopInfo: "Shop info",
    foodIntroR: "What {r} is famous for — and what people here really eat day to day.",
    historyIntroR: "How {r} became what it is. Read the story, then walk it in Model plans.",
    hErasR: "{r} through time",
    g_story_subR: "Follow one chapter of {r}'s story on the ground.",
    placeTitle: "Start, stay and end",
    placeSub: "Where you start and end each day. Optional — it only adds “how to get there” links.",
    stayPh: "Hotel name or address",
    arrFrom: "Day 1 starts from",
    depTo: "Last day ends at",
    pl_here: "Where you are now",
    pl_none: "Not set",
    pl_stay: "Where you stay",
    pl_HND: "Haneda Airport",
    pl_NRT: "Narita Airport",
    pl_TYO: "Tokyo Station",
    pl_custom: "Somewhere else (type it)",
    customPh: "Place name or address",
    stayEmpty: "Type where you stay above to get directions from it.",
    calAdd: "Add to calendar", calNeedDate: "Set the start date first — the calendar needs real dates.", calDone: "Calendar file saved — open it to add the plan to your calendar",
    viewList: "List",
    viewGrid: "Timetable",
    undo: "Undo",
    undone: "Undone",
    dayEarlier: "Move this day earlier",
    dayLater: "Move this day later",
    mustTip: "Must-go: kept even when you re-plan or use “Plan it for me”",
    mustOn: "★ Marked as must-go",
    mustOff: "Must-go mark removed",
    dayTotals: "🚃 Travel {m} · 👀 Sightseeing {v}",
    prepTitle: "Book before you go",
    prepSub: "Places in your plan that need a ticket or reservation. Tick them off when booked.",
    prepNone: "Nothing in your plan needs booking ahead.",
    bookSite: "Official site",
    bookMust: "Reservation required",
    bookRec: "Book ahead",
    bookSeason: "Only at certain times",
    fromAir: "From {a}",
    toAir: "To {a}",
    bk_ghibli: "Entry only with a ticket for a set date and time, bought in advance — no tickets at the door. They sell out fast, so book as soon as you know your dates.",
    bk_teamlab: "Tickets are for a time slot. Buy online before you go; weekends and holidays fill up.",
    bk_shibuyasky: "Tickets are for a time slot. Sunset slots sell out first — book a few days ahead.",
    bk_kimono: "Reserve a rental shop a few days ahead, especially on weekends and in cherry-blossom season.",
    bkDefault: "Book ahead on the official site once you know your date — check times and prices there.",
    bk_ryogoku: "Sumo tournaments at the Kokugikan are held only in January, May and September. Check the dates and buy tickets in advance.",
    fArea: "Area", fTime: "Time needed", fBest: "Best time", fCost: "Cost", fHours: "Hours",
    hHistory: "History", hMiss: "Don't miss", hTip: "Local tip",
    addTrip: "+ Add to my trip", removeTrip: "✕ Remove from my trip",
    plansIntro: "Ready-made one-day routes by theme. Tap a plan to see it on the map. <b>Use this plan</b> starts a new trip with it; <b>Add as a day</b> puts it after the days you already have.",
    usePlan: "Use this plan", addDay: "+ Add as a day", stopsN: "{n} stops",
    planUsed: "Plan loaded — see My trip", planAdded: "Added as Day {n}",
    alreadyIn: "{n} already in your trip — skipped", alreadyAll: "All of these places are already in your trip",
    confirmReplace: "Replace your current trip with this plan?"
  },
  cats: {
    temple: "Temples & Shrines", culture: "History & Culture", food: "Food & Markets", view: "City Views",
    nature: "Parks & Gardens", pop: "Pop Culture & Shopping", night: "Nightlife", experience: "Experiences"
  },
  time: { morning: "Morning", any: "Anytime", evening: "Late afternoon / sunset", night: "Night" },
  plans: {
    classic: { title: "First Day in Tokyo", desc: "The greatest hits in one day: Tokyo's oldest temple in the morning, the red-brick station and elegant Ginza at midday, then the Shibuya crossing and a sunset from the open-air rooftop of Shibuya Sky." },
    temples: { title: "Shrines & Temples", desc: "From the forest shrine of Meiji Jingu to the temple of a thousand lucky cats and the shoguns' family temple — ending with Tokyo Tower lit up behind it." },
    shitamachi: { title: "Old Downtown (Shitamachi)", desc: "The Tokyo that survived: Senso-ji and its snack street, the kitchen-tool street, a hillside of red torii at Nezu, and sunset over the old lanes of Yanaka." },
    history: { title: "Samurai & Edo History", desc: "Walk the stone walls of Edo Castle, see samurai armor and swords at Japan's oldest museum, and finish in Ryogoku, the home of sumo, with a hot pot dinner." },
    food: { title: "Tokyo Food Crawl", desc: "Sushi breakfast at Tsukiji, matcha in a tea house on a tidal pond, free samples in Ginza's food halls, street snacks in Ameyoko, and cook-it-yourself monja for dinner." },
    pop: { title: "Anime, Games & Kawaii", desc: "Retro games and figures in Akihabara, kawaii fashion and crepes in Harajuku, then the neon of Shibuya from 230 m up." },
    architecture: { title: "Architecture & Skylines", desc: "A century of buildings: the 1914 brick station, Roppongi's tower with a view of Tokyo Tower, Omotesando's designer stores, and Kenzo Tange's city hall at night — for free." },
    gardens: { title: "Gardens & Tea", desc: "Three classic Japanese gardens: a garden of poems, the grounds of Edo Castle, and a seaside garden where you drink matcha on the water." },
    night: { title: "Tokyo After Dark", desc: "Start with a calm garden, watch the sun go down from the free city-hall observatory, then dive into lantern-lit yakitori alleys and the tiny bars of Golden Gai." },
    west: { title: "Ghibli & Laid-back West Tokyo", desc: "The Ghibli Museum, swan boats in Inokashira Park, and the vintage shops and curry of Shimokitazawa. Book Ghibli tickets a month ahead!" },
    future: { title: "Future Tokyo by the Bay", desc: "Walk barefoot through digital art at teamLab, then ride the driverless train to Odaiba for the giant robot and the Rainbow Bridge at night." },
    local: { title: "Live Like a Local", desc: "The lucky-cat temple, vintage Shimokitazawa, a canal walk in Nakameguro, and an evening elbow-to-elbow with locals in an Ebisu izakaya alley." },
    rainMuseums: { title: "Rainy Day: Museums & Arcades", desc: "Stay dry all day: samurai armor at the National Museum, arcades and retro games in Akihabara, the underground streets of Tokyo Station, and Ginza's food halls." },
    rainArt: { title: "Rainy Day: Digital Art & Monja", desc: "Walk through digital art at teamLab, warm up over a hot plate of monja in Tsukishima, then contemporary art and the view at Roppongi Hills." },
    amMeiji: { title: "Sunrise in the Shrine Forest", desc: "Meiji Jingu opens at sunrise. Walk under 100,000 trees while it's quiet, then have a late breakfast in Harajuku." },
    amAsakusa: { title: "Asakusa Before the Crowds", desc: "At 7 a.m. Senso-ji is calm: the giant lantern with no one around, monks at the main hall, and shops opening their shutters." },
    amTsukiji: { title: "Sushi Breakfast in Tsukiji", desc: "The market is at its best early. Graze on tamagoyaki, grilled scallops and a fresh sushi breakfast." },
    amYanaka: { title: "Quiet Old-Town Stroll", desc: "Red torii at Nezu Shrine, then the sleepy lanes and temples of Yanaka with the street cats — before the shops open." },
    pmShinjuku: { title: "Free Night View + Yakitori", desc: "City lights from the free observatory of the city hall, then yakitori and a beer in the lantern-lit alleys of Omoide Yokocho." },
    pmShibuya: { title: "Shibuya Neon", desc: "Cross the scramble at night, then see it from the open-air rooftop of Shibuya Sky." },
    pmTower: { title: "Tokyo Tower Glow", desc: "The shoguns' temple with the orange tower lit up behind it, then up the tower for the night view." },
    pmBars: { title: "Tiny Bars of Shinjuku", desc: "Yakitori in Memory Lane, then a drink or two in the five-seat bars of Golden Gai." },
    trailEdo: { title: "The Shogun's Edo", desc: "Walk the stone walls of the largest castle in Japan, the shogun family's seaside duck-hunting garden, and the temple where six shoguns are buried." },
    trailShitamachi: { title: "Life in Edo's Lowlands", desc: "Where merchants, craftsmen and entertainers lived: the temple town of Asakusa, the street that still supplies Tokyo's kitchens, and Ryogoku, home of sumo since Edo times." },
    trailMeiji: { title: "Meiji: Japan Meets the West", desc: "How Edo became Tokyo after 1868: Japan's first public park and museum, the red-brick station of 1914, and Ginza, rebuilt as a Western brick town." },
    trailSea: { title: "Built from the Sea", desc: "Much of Tokyo used to be water. Eat at Tsukiji ('built land'), have monja on reclaimed Tsukishima, and finish at Odaiba, named after the island forts built against Perry's ships." },
    trailPostwar: { title: "From Black Markets to Neon", desc: "Postwar Tokyo, still alive: the market under the tracks at Ameyoko, a walk to Akihabara where radio parts were once sold, then the tiny lanes of Omoide Yokocho and Golden Gai." },
    kidsUeno: { title: "Animals, Dinosaurs & the Tallest Tower", desc: "Ueno Park has a zoo, a science museum with dinosaurs and a big pond with boats. Snack along Ameyoko, then an aquarium and the view from Tokyo Skytree." },
    kidsBay: { title: "Splash Through Art", desc: "Wade barefoot through water and light at teamLab Planets, then run around Odaiba's beach and the giant robot statue by the bay." },
    kidsGhibli: { title: "Ghibli & Rowing Boats", desc: "The Ghibli Museum (book far ahead), then rent a rowing or swan boat on Inokashira Pond and have lunch in Kichijoji." },
    soloStroll: { title: "Quiet Old Tokyo, at Your Own Pace", desc: "Perfect alone: a shrine of red torii, the lanes and cats of Yanaka, and a museum to finish. Easy to stop at any café you like." },
    soloMarket: { title: "Market Breakfast & a Garden", desc: "Graze through Tsukiji's stalls in the morning, sit with matcha in a teahouse over a seawater pond, then wander Ginza. Counter seats make eating alone easy." },
    coupleSunset: { title: "Garden, Temple & the Tower at Dusk", desc: "A slow afternoon in a tidal garden, then the shoguns' temple with Tokyo Tower rising behind it — and the tower lighting up as the sun goes down." },
    coupleCanal: { title: "Canal Walk & Izakaya Alley", desc: "Stroll the Meguro River's cafés and shops, then share small plates in the lively Ebisu Yokocho. Beautiful at cherry-blossom time." },
    budgetDay: { title: "Tokyo for (Almost) Free", desc: "A forest shrine, crêpes on Takeshita Street, the Shibuya crossing and a free 45th-floor view from the city hall. You mostly pay for the train and snacks." },
    easyDay: { title: "An Easy-Paced Day", desc: "Little walking and few stairs: the restored Tokyo Station and its food halls, Ginza's department stores with plenty of seats, and a flat garden with a teahouse. Taxis are short and simple here." }
  },
  tips: `
<h3>🚃 Getting around</h3>
<ul>
  <li>Get a <b>Suica</b> or <b>PASMO</b> card (or add Suica to Apple Wallet). Tap in and out on all trains, subways and buses — and pay at convenience stores.</li>
  <li><b>Google Maps</b> works very well for train routes, including which exit to use and which platform.</li>
  <li>Last trains are around <b>midnight</b>. After that, taxis are safe but expensive.</li>
  <li>Big stations (Shinjuku, Tokyo, Shibuya) are huge — follow the yellow exit signs and give yourself 10 extra minutes.</li>
</ul>
<h3>💴 Money</h3>
<ul>
  <li>Cards work in most places, but carry some <b>cash</b> for small restaurants, shrines and market stalls.</li>
  <li>7-Eleven ATMs accept foreign cards.</li>
  <li><b>No tipping</b> — it can even confuse people. Great service is just normal.</li>
  <li>Tax-free shopping: bring your passport for purchases over ¥5,000 in one store.</li>
</ul>
<h3>🙇 Manners</h3>
<ul>
  <li>Be quiet on trains, and no phone calls. Stand on the <b>left</b> side of escalators in Tokyo.</li>
  <li>Trash cans are rare — carry a small bag for your trash.</li>
  <li>Take your shoes off when you see a step up or a row of slippers.</li>
  <li>In many places people don't eat while walking — eat next to the stall.</li>
</ul>
<h3>⛩️ Shrine or temple?</h3>
<ul>
  <li><b>Shrines</b> (jinja, Shinto) have torii gates. To pray: bow twice, clap twice, make your wish, bow once.</li>
  <li><b>Temples</b> (tera, Buddhist) often have incense and a big gate. Put your hands together quietly — <b>no clapping</b>.</li>
  <li>At both: wash your hands at the water basin first (left hand, right hand, rinse mouth from your palm).</li>
</ul>
<h3>💬 Useful words</h3>
<table>
  <tr><td>Sumimasen</td><td>Excuse me / sorry (use it for everything)</td></tr>
  <tr><td>Arigatou gozaimasu</td><td>Thank you very much</td></tr>
  <tr><td>Kore kudasai</td><td>This one, please (point at the menu)</td></tr>
  <tr><td>Okaikei onegaishimasu</td><td>Check, please</td></tr>
  <tr><td>Oishii!</td><td>Delicious!</td></tr>
  <tr><td>Kanpai!</td><td>Cheers!</td></tr>
  <tr><td>Eigo no menyuu wa arimasu ka?</td><td>Do you have an English menu?</td></tr>
</table>
<h3>🆘 Emergency</h3>
<ul>
  <li>Police: <b>110</b> · Ambulance / fire: <b>119</b></li>
  <li>Japan Visitor Hotline (English, 24h): <b>050-3816-2787</b></li>
</ul>
<p style="font-size:12px;color:var(--sub);margin-top:20px">Opening hours and prices change — please check official websites before you go.</p>
`
};
